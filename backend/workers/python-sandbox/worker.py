import pika
import json
import subprocess
import os
import sys
import traceback
import tempfile
import signal
import resource
from functools import wraps

RABBITMQ_URL = os.environ.pop("RABBITMQ_URL", None)
if not RABBITMQ_URL:
    raise RuntimeError("RABBITMQ_URL is required")
QUEUE_NAME = "execution_jobs_queue_v2"
SANDBOX_UID = 10001
MAX_OUTPUT_BYTES = 1_000_000
MAX_ARTIFACT_BYTES = 16 * 1024 * 1024
MAX_TRACE_POINTS = 1000
DEFAULT_ADDRESS_SPACE = 1024 * 1024 * 1024
JAVA_ADDRESS_SPACE = 1536 * 1024 * 1024

def _drop_privileges_and_limit(timeout_seconds, address_space):
    os.setgroups([])
    os.setgid(SANDBOX_UID)
    os.setuid(SANDBOX_UID)
    cpu_seconds = max(1, int(timeout_seconds))
    resource.setrlimit(resource.RLIMIT_CPU, (cpu_seconds, cpu_seconds + 1))
    resource.setrlimit(resource.RLIMIT_FSIZE, (MAX_ARTIFACT_BYTES, MAX_ARTIFACT_BYTES))
    resource.setrlimit(resource.RLIMIT_CORE, (0, 0))
    resource.setrlimit(resource.RLIMIT_NPROC, (24, 24))
    resource.setrlimit(resource.RLIMIT_AS, (address_space, address_space))

def run_limited(args, timeout, *, address_space=DEFAULT_ADDRESS_SPACE, **kwargs):
    """Run untrusted compiler/runtime code with bounded files, time, memory and output."""
    safe_env = {
        "PATH": os.environ.get("PATH", "/usr/local/bin:/usr/bin:/bin"),
        "HOME": "/tmp",
        "TMPDIR": "/tmp",
        "LANG": "C.UTF-8",
        "LC_ALL": "C.UTF-8",
        "RUSTUP_HOME": "/usr/local/rustup",
        "CARGO_HOME": "/usr/local/cargo",
        "TOKIO_WORKER_THREADS": "1",
        "GOMAXPROCS": "1",
        "NODE_OPTIONS": "--v8-pool-size=1",
        "OPENBLAS_NUM_THREADS": "1",
        "OMP_NUM_THREADS": "1",
        "NUMEXPR_NUM_THREADS": "1",
        "MKL_NUM_THREADS": "1",
    }
    with tempfile.TemporaryFile() as stdout_file, tempfile.TemporaryFile() as stderr_file:
        process = subprocess.Popen(
            args,
            stdout=stdout_file,
            stderr=stderr_file,
            env=safe_env,
            start_new_session=True,
            preexec_fn=lambda: _drop_privileges_and_limit(timeout, address_space),
            **kwargs,
        )
        try:
            process.wait(timeout=timeout)
        except subprocess.TimeoutExpired:
            try:
                os.killpg(process.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
            process.wait()
            raise
        finally:
            try:
                os.killpg(process.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
        stdout_file.seek(0)
        stderr_file.seek(0)
        stdout = stdout_file.read(MAX_OUTPUT_BYTES + 1)
        stderr = stderr_file.read(MAX_OUTPUT_BYTES + 1)
        suffix = b"\n[output truncated]"
        if len(stdout) > MAX_OUTPUT_BYTES:
            stdout = stdout[:MAX_OUTPUT_BYTES] + suffix
        if len(stderr) > MAX_OUTPUT_BYTES:
            stderr = stderr[:MAX_OUTPUT_BYTES] + suffix
        return subprocess.CompletedProcess(
            args,
            process.returncode,
            stdout.decode("utf-8", errors="replace"),
            stderr.decode("utf-8", errors="replace"),
        )

def in_workspace(execute):
    @wraps(execute)
    def run(code_str, timeout_seconds=None):
        with tempfile.TemporaryDirectory(prefix="codenexus-") as workspace:
            os.chown(workspace, -1, SANDBOX_UID)
            os.chmod(workspace, 0o770)
            options = {} if timeout_seconds is None else {"timeout_seconds": timeout_seconds}
            return execute(code_str, workspace, **options)
    return run


def write_source(workspace, filename, code):
    path = os.path.join(workspace, filename)
    with open(path, "w", encoding="utf-8") as source:
        source.write(code)
    os.chmod(path, 0o640)
    os.chown(path, -1, SANDBOX_UID)
    return path


@in_workspace
def execute_code(code_str, workspace, timeout_seconds=5):
    # Crear un archivo temporal para ejecutar el código
    script_path = write_source(workspace, "main.py", code_str)

    result = {
        "stdout": "",
        "stderr": "",
        "status": "SUCCESS",
        "executionTimeMs": 0,
        "memory_trace": []
    }

    # Wrapper script para inyectar sys.settrace
    wrapper_code = f"""
import sys
import json
import traceback

trace_data = []

def trace_calls(frame, event, arg):
    if event == 'line' and frame.f_code.co_filename == {repr(script_path)}:
        # Extraer variables locales (simplificado para tipos básicos)
        locals_copy = {{}}
        for k, v in frame.f_locals.items():
            if not k.startswith('__') and not str(type(v)).startswith("<class 'module'>") and not str(type(v)).startswith("<class 'function'>"):
                try:
                    # Intentar serializar o tomar repr
                    json.dumps(v)
                    locals_copy[k] = v
                except:
                    locals_copy[k] = repr(v)
                    
        if len(trace_data) < {MAX_TRACE_POINTS}:
          trace_data.append({{
            'line': frame.f_lineno,
            'locals': {{k: (v[:500] if isinstance(v, str) else v) for k, v in locals_copy.items()}}
          }})
    return trace_calls

try:
    sys.settrace(trace_calls)
    with open({repr(script_path)}, 'r') as f:
        code = f.read()
    namespace = {{}}
    exec(compile(code, {repr(script_path)}, 'exec'), namespace, namespace)
except Exception as e:
    sys.stderr.write(traceback.format_exc())
    has_error = True
finally:
    sys.settrace(None)
    # Output the trace data via a specific file or stdout marker
    with open({repr(script_path + '.trace')}, 'w') as f:
        json.dump(trace_data, f)
    if 'has_error' in locals() and has_error:
        sys.exit(1)
"""
    
    wrapper_path = write_source(workspace, "wrapper.py", wrapper_code)

    try:
        # Ejecutar en el subproceso usando el wrapper
        process = run_limited(
            [sys.executable, wrapper_path],
            timeout=timeout_seconds, cwd=workspace
        )
        
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
            
        # Leer el trace_data
        try:
            with open(script_path + '.trace', 'r') as f:
                result["memory_trace"] = json.load(f)
            os.remove(script_path + '.trace')
        except:
            pass

    except subprocess.TimeoutExpired:
        result["status"] = "TIMEOUT"
        result["stderr"] = "Execution timed out."
    except Exception as e:
        result["status"] = "ERROR"
        result["stderr"] = traceback.format_exc()
    finally:
        if os.path.exists(script_path):
            os.remove(script_path)
        if os.path.exists(wrapper_path):
            os.remove(wrapper_path)

    return result

@in_workspace
def execute_javascript(code_str, workspace, timeout_seconds=5):
    script_path = write_source(workspace, "main.js", code_str)

    result = {"stdout": "", "stderr": "", "status": "SUCCESS", "executionTimeMs": 0, "memory_trace": []}
    try:
        process = run_limited(['node', script_path], timeout=timeout_seconds, cwd=workspace)
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0: result["status"] = "ERROR"
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Execution timed out."
    except Exception as e:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    finally:
        os.remove(script_path)
    return result

@in_workspace
def execute_typescript(code_str, workspace, timeout_seconds=15):
    write_source(workspace, "main.ts", code_str)

    result = {"stdout": "", "stderr": "", "status": "SUCCESS", "executionTimeMs": 0, "memory_trace": []}
    try:
        type_roots = [
            path
            for path in ("/usr/lib/node_modules/@types", "/usr/local/lib/node_modules/@types")
            if os.path.isdir(path)
        ]
        compiler_options = {
            "strict": True,
            "skipLibCheck": True,
            "target": "ES2022",
            "module": "commonjs",
            "moduleDetection": "force",
            "noEmitOnError": True,
        }
        if type_roots:
            compiler_options["typeRoots"] = type_roots
        write_source(workspace, "tsconfig.json", json.dumps({
            "compilerOptions": compiler_options,
            "files": ["main.ts"],
        }))
        compile_result = run_limited(
            ["tsc", "--project", workspace],
            timeout=timeout_seconds, cwd=workspace,
        )
        if compile_result.returncode != 0:
            result["status"] = "ERROR"
            result["stderr"] = compile_result.stdout or compile_result.stderr
            return result
        process = run_limited(["node", "main.js"], timeout=8, cwd=workspace)
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0: result["status"] = "ERROR"
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: TypeScript o Node.js no están disponibles en el worker."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Execution timed out."
    except Exception as e:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    return result

@in_workspace
def execute_c(code_str, workspace, timeout_seconds=5):
    script_path = write_source(workspace, "main.c", code_str)
    out_path = script_path + '.out'

    result = {"stdout": "", "stderr": "", "status": "SUCCESS", "executionTimeMs": 0, "memory_trace": []}
    try:
        comp = run_limited(['gcc', '-std=c11', script_path, '-o', out_path], timeout=15, cwd=workspace)
        if comp.returncode != 0:
            result["status"], result["stderr"] = "ERROR", comp.stderr or comp.stdout
            return result
        process = run_limited([out_path], timeout=timeout_seconds, cwd=workspace)
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: Compilador 'gcc' no encontrado en el contenedor."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Compilation/execution timed out."
    except Exception:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    finally:
        if os.path.exists(script_path): os.remove(script_path)
        if os.path.exists(out_path): os.remove(out_path)
    return result

@in_workspace
def execute_cpp(code_str, workspace, timeout_seconds=15):
    script_path = write_source(workspace, "main.cpp", code_str)
    out_path = script_path + ".out"

    result = {"stdout": "", "stderr": "", "status": "SUCCESS", "executionTimeMs": 0, "memory_trace": []}
    try:
        comp = run_limited(['g++', '-std=c++17', script_path, '-o', out_path], timeout=30, cwd=workspace)
        if comp.returncode != 0:
            result["status"], result["stderr"] = "ERROR", comp.stderr
            return result
        process = run_limited([out_path], timeout=timeout_seconds, cwd=workspace)
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0: result["status"] = "ERROR"
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: Compilador 'g++' no encontrado en el contenedor."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Execution timed out."
    except Exception as e:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    finally:
        if os.path.exists(script_path): os.remove(script_path)
        if os.path.exists(out_path): os.remove(out_path)
    return result

@in_workspace
def execute_java(code_str, workspace, timeout_seconds=5):
    script_path = write_source(workspace, "Main.java", code_str)
    jvm_options = [
        "-XX:ActiveProcessorCount=1", "-XX:+UseSerialGC", "-Xms16m", "-Xmx128m",
        "-XX:ReservedCodeCacheSize=32m", "-XX:CompressedClassSpaceSize=32m",
        "-XX:MaxMetaspaceSize=128m",
    ]

    result = {"stdout": "", "stderr": "", "status": "SUCCESS", "executionTimeMs": 0, "memory_trace": []}
    try:
        comp = run_limited(
            ["javac", *("-J" + option for option in jvm_options), script_path],
            timeout=max(15, timeout_seconds), cwd=workspace, address_space=JAVA_ADDRESS_SPACE,
        )
        if comp.returncode != 0:
            result["status"], result["stderr"] = "ERROR", comp.stderr or comp.stdout
            return result
        process = run_limited(
            ["java", *jvm_options, "-cp", workspace, "Main"],
            timeout=max(10, timeout_seconds), cwd=workspace, address_space=JAVA_ADDRESS_SPACE,
        )
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0: result["status"] = "ERROR"
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Execution timed out."
    except Exception as e:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    return result

@in_workspace
def execute_rust(code_str, workspace, timeout_seconds=15):
    script_path = write_source(workspace, "main.rs", code_str)
    out_path = script_path[:-3]  # Remover .rs

    result = {"stdout": "", "stderr": "", "status": "SUCCESS", "executionTimeMs": 0, "memory_trace": []}
    try:
        # Use the system linker to avoid LLD creating more threads than the runner allows.
        comp = run_limited(
            ["rustc", "-C", "codegen-units=1", "-C", "link-arg=-fuse-ld=bfd", script_path, "-o", out_path],
            timeout=60, cwd=workspace,
        )
        if comp.returncode != 0:
            result["status"], result["stderr"] = "ERROR", comp.stderr
            return result
        process = run_limited([out_path], timeout=timeout_seconds, cwd=workspace)
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0: result["status"] = "ERROR"
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: Compilador 'rustc' no encontrado en el contenedor."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Compilation/Execution timed out. Rust puede tardar más en compilar la primera vez."
    except Exception as e:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    finally:
        if os.path.exists(script_path): os.remove(script_path)
        if os.path.exists(out_path): os.remove(out_path)
    return result

def execute_sql(code_str, timeout_seconds=10):
    result = {"stdout": "", "stderr": "", "status": "SUCCESS", "executionTimeMs": 0, "memory_trace": []}
    try:
        # Usamos --csv para que la salida sea CSV fácil de comparar
        # -A: unaligned, -F '|': separador |, -t: sin encabezados de conteo
        process = run_limited(
            ['psql', 'postgresql://codenexus_reader:codenexus_reader@sandbox-db:5432/pagila',
             '--csv', '-c', code_str],
            timeout=timeout_seconds
        )
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: 'psql' no encontrado en el contenedor."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "SQL query timed out."
    except Exception as e:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    return result


def on_request(ch, method, props, body):
    try:
        payload = json.loads(body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        payload = {}
    request_data = payload.get("data", {}) if isinstance(payload, dict) else {}
    if not isinstance(request_data, dict):
        request_data = {}
    lang = request_data.get("language")
    print(f"[*] Received execution request in {lang}")

    # TODO: Integrar el Visual Debugger hook aquí
    code = request_data.get("code")
    executors = {
        "python": execute_code,
        "javascript": execute_javascript,
        "typescript": execute_typescript,
        "java": execute_java,
        "c": execute_c,
        "cpp": execute_cpp,
        "rust": execute_rust,
        "sql": execute_sql,
    }
    if not isinstance(lang, str) or lang not in executors or not isinstance(code, str) or len(code) > 20_000:
        execution_result = {
            "stdout": "",
            "stderr": "El lenguaje o el tamaño del código no está permitido.",
            "status": "ERROR",
            "executionTimeMs": 0,
            "memory_trace": [],
        }
    else:
        try:
            execution_result = executors[lang](code)
        except Exception:
            execution_result = {
                "stdout": "",
                "stderr": "El worker no pudo completar la ejecución.",
                "status": "ERROR",
                "executionTimeMs": 0,
                "memory_trace": [],
            }

    response_payload = json.dumps(execution_result)
    
    if props.reply_to:
        ch.basic_publish(
            exchange="",
            routing_key=props.reply_to,
            properties=pika.BasicProperties(correlation_id=props.correlation_id),
            body=response_payload
        )
    ch.basic_ack(delivery_tag=method.delivery_tag)
    print(f"[*] Sent response: {execution_result['status']}")

def main():
    connection = pika.BlockingConnection(pika.URLParameters(RABBITMQ_URL))
    channel = connection.channel()
    
    channel.queue_declare(
        queue=QUEUE_NAME,
        durable=True,
        arguments={"x-max-length": 200, "x-message-ttl": 120000},
    )
    channel.basic_qos(prefetch_count=1)
    channel.basic_consume(queue=QUEUE_NAME, on_message_callback=on_request)

    print(f"[*] Awaiting RPC requests on {QUEUE_NAME}...")
    channel.start_consuming()

if __name__ == "__main__":
    main()
