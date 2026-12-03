import hashlib
import hmac
import base64
import http.client
import json
import os
import re
import queue
import shutil
import signal
import subprocess
import sys
import tempfile
import threading
import time
import traceback
from functools import wraps

try:
    import pika
except ImportError:
    pika = None

try:
    import resource
except ImportError:
    resource = None

RABBITMQ_URL = os.environ.pop("RABBITMQ_URL", "")
SANDBOX_RUNNER_PASSWORD = os.environ.pop("SANDBOX_RUNNER_PASSWORD", "")
SANDBOX_DB_HOST = os.environ.get("SANDBOX_DB_HOST", "sandbox-db")
SANDBOX_DB_PORT = os.environ.get("SANDBOX_DB_PORT", "5432")
SANDBOX_DB_NAME = os.environ.get("SANDBOX_DB_NAME", "codenexus_sandbox")

QUEUE_NAME = "execution_jobs_queue_v2"
SANDBOX_UID = 10001
MAX_OUTPUT_BYTES = 1_000_000
MAX_ARTIFACT_BYTES = 16 * 1024 * 1024
MAX_RETURNED_ARTIFACTS = 4
MAX_RETURNED_ARTIFACT_BYTES = 512 * 1024
SCIENTIFIC_ADDRESS_SPACE = 1536 * 1024 * 1024
MAX_TRACE_POINTS = 1000
DEFAULT_ADDRESS_SPACE = 1024 * 1024 * 1024
JAVA_ADDRESS_SPACE = 1536 * 1024 * 1024
# Node 20.15+ disables the trap-handler cage for Express, preserving the normal 1 GiB cap.
NODE_EXPRESS_ADDRESS_SPACE = DEFAULT_ADDRESS_SPACE

SANDBOX_MAX_FILES = 15
SANDBOX_MAX_FILE_CHARS = 20_000
SANDBOX_MAX_TOTAL_BYTES = 102_400
SANDBOX_ALLOWED_EXTENSIONS = frozenset({
    ".py",
    ".js", ".mjs", ".cjs",
    ".ts", ".mts", ".cts",
    ".json",
    ".c", ".h",
    ".cpp", ".cc", ".cxx", ".hpp", ".hh", ".hxx",
    ".java",
    ".rs",
    ".go",
    ".sql",
    ".txt", ".csv", ".md",
})
SANDBOX_PATH_REGEX = re.compile(r"^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,119}$")
SANDBOX_SCHEMA_REGEX = re.compile(r"^sbx_[a-f0-9]{16}$")
JAVA_IDENT_REGEX = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*$")
DB_IDENT_REGEX = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*$")

SANDBOX_SQL_MAX_BYTES = 5 * 1024 * 1024
SANDBOX_SQL_MAX_RELATIONS = 12
SQL_CLEANUP_KEYWORD_REGEX = re.compile(r"\b(DROP|TRUNCATE|DELETE)\b", re.IGNORECASE)

DEFAULT_ENTRY_FILES = {
    "python": "main.py",
    "python-cientifico": "main.py",
    "ciberseguridad-ctf": "main.py",
    "express-node": "main.js",
    "javascript": "main.js",
    "typescript": "main.ts",
    "c": "main.c",
    "cpp": "main.cpp",
    "java": "Main.java",
    "rust": "main.rs",
    "go": "main.go",
    "sql": "main.sql",
}

LANGUAGE_ENTRY_EXTENSIONS = {
    "python": frozenset({".py"}),
    "python-cientifico": frozenset({".py"}),
    "ciberseguridad-ctf": frozenset({".py"}),
    "express-node": frozenset({".js", ".mjs", ".cjs"}),
    "javascript": frozenset({".js", ".mjs", ".cjs"}),
    "typescript": frozenset({".ts", ".mts", ".cts"}),
    "c": frozenset({".c"}),
    "cpp": frozenset({".cpp", ".cc", ".cxx"}),
    "java": frozenset({".java"}),
    "rust": frozenset({".rs"}),
    "go": frozenset({".go"}),
    "sql": frozenset({".sql"}),
}


def _empty_result(status="SUCCESS", stderr=""):
    return {
        "stdout": "",
        "stderr": stderr,
        "status": status,
        "executionTimeMs": 0,
        "memory_trace": [],
    }


def validate_sandbox_path(rel_path):
    """Validate a Contrato A relative file path inside a sandbox workspace."""
    if not isinstance(rel_path, str) or not rel_path:
        raise ValueError("La ruta del archivo debe ser una cadena no vacía.")
    if "\x00" in rel_path or "\\" in rel_path or "//" in rel_path:
        raise ValueError(f"Ruta de archivo inválida: {rel_path!r}")
    if rel_path.endswith("/") or not SANDBOX_PATH_REGEX.fullmatch(rel_path):
        raise ValueError(f"Ruta de archivo inválida: {rel_path!r}")

    segments = rel_path.split("/")
    for seg in segments:
        if not seg or seg in (".", "..") or seg.startswith("."):
            raise ValueError(f"Segmento de ruta no permitido: {rel_path!r}")

    _, ext = os.path.splitext(segments[-1])
    if ext.lower() not in SANDBOX_ALLOWED_EXTENSIONS:
        raise ValueError(f"Extensión de archivo no permitida: {rel_path!r}")
    return rel_path


def _chmod_and_chown_dir_tree(root_dir, target_dir):
    """Apply sandbox group permissions on newly created subdirectories."""
    rel = os.path.relpath(target_dir, root_dir)
    if rel == ".":
        return
    current = root_dir
    for part in rel.split(os.sep):
        current = os.path.join(current, part)
        os.chmod(current, 0o770)
        if hasattr(os, "chown"):
            os.chown(current, -1, SANDBOX_UID)


def validate_and_write_workspace_files(workspace, files, entry_file, language):
    """Validate Contrato A multi-file workspace constraints and write files safely."""
    if isinstance(files, dict):
        items = [{"path": path, "content": content} for path, content in files.items()]
    elif isinstance(files, (list, tuple)):
        items = list(files)
    else:
        raise ValueError("El campo 'files' debe ser una lista de archivos.")

    if not items:
        raise ValueError("El workspace debe incluir al menos un archivo.")
    if len(items) > SANDBOX_MAX_FILES:
        raise ValueError(f"Se permiten como máximo {SANDBOX_MAX_FILES} archivos por ejecución.")

    workspace_real = os.path.realpath(workspace)
    seen_lower = set()
    written_paths = []
    total_bytes = 0

    for item in items:
        if not isinstance(item, dict):
            raise ValueError("Cada archivo debe ser un objeto con 'path' y 'content'.")
        rel_path = validate_sandbox_path(item.get("path"))
        content = item.get("content")
        if not isinstance(content, str):
            raise ValueError(f"El contenido de {rel_path!r} debe ser texto.")
        if len(content) > SANDBOX_MAX_FILE_CHARS:
            raise ValueError(
                f"El archivo {rel_path!r} supera el límite de {SANDBOX_MAX_FILE_CHARS} caracteres."
            )

        encoded = content.encode("utf-8")
        total_bytes += len(encoded)
        if total_bytes > SANDBOX_MAX_TOTAL_BYTES:
            raise ValueError(
                f"El tamaño total del workspace supera el límite de {SANDBOX_MAX_TOTAL_BYTES} bytes."
            )

        lower_path = rel_path.lower()
        if lower_path in seen_lower:
            raise ValueError(f"Ruta duplicada (insensible a mayúsculas): {rel_path!r}")
        seen_lower.add(lower_path)

        target = os.path.realpath(os.path.join(workspace_real, *rel_path.split("/")))
        if not target.startswith(workspace_real + os.sep):
            raise ValueError(f"Ruta fuera del workspace: {rel_path!r}")

        parent_dir = os.path.dirname(target)
        os.makedirs(parent_dir, exist_ok=True)
        _chmod_and_chown_dir_tree(workspace_real, parent_dir)

        with open(target, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(content)
        os.chmod(target, 0o640)
        if hasattr(os, "chown"):
            os.chown(target, -1, SANDBOX_UID)
        written_paths.append(rel_path)

    if entry_file is not None:
        entry_rel_path = validate_sandbox_path(entry_file)
        if entry_rel_path not in written_paths:
            raise ValueError(f"El archivo de entrada {entry_rel_path!r} no existe en el workspace.")
    else:
        default_entry = DEFAULT_ENTRY_FILES.get(language)
        if default_entry and default_entry in written_paths:
            entry_rel_path = default_entry
        elif len(written_paths) == 1:
            entry_rel_path = written_paths[0]
        else:
            raise ValueError("Debe especificarse 'entryFile' cuando hay múltiples archivos.")

    allowed_entry_exts = LANGUAGE_ENTRY_EXTENSIONS.get(language)
    if allowed_entry_exts is not None:
        _, entry_ext = os.path.splitext(entry_rel_path)
        if entry_ext.lower() not in allowed_entry_exts:
            raise ValueError(
                f"La extensión del archivo de entrada {entry_rel_path!r} no corresponde a {language}."
            )

    return entry_rel_path


def java_main_class_from_entry(entry_path):
    """Derive a validated Java FQN main class name from a relative .java path."""
    validated = validate_sandbox_path(entry_path)
    if not validated.endswith(".java"):
        raise ValueError(f"El archivo de entrada de Java debe terminar en .java: {entry_path!r}")
    parts = validated[:-5].split("/")
    if not parts or any(not JAVA_IDENT_REGEX.fullmatch(part) for part in parts):
        raise ValueError(f"Nombre de clase principal Java inválido: {entry_path!r}")
    return ".".join(parts)


def is_valid_sandbox_schema(schema):
    """Return True if schema matches the strict sbx_<16-hex> pattern."""
    return isinstance(schema, str) and bool(SANDBOX_SCHEMA_REGEX.fullmatch(schema))


def _drop_privileges_and_limit(timeout_seconds, address_space):
    if resource is None:
        return
    os.setgroups([])
    os.setgid(SANDBOX_UID)
    os.setuid(SANDBOX_UID)
    cpu_seconds = max(1, int(timeout_seconds))
    resource.setrlimit(resource.RLIMIT_CPU, (cpu_seconds, cpu_seconds + 1))
    resource.setrlimit(resource.RLIMIT_FSIZE, (MAX_ARTIFACT_BYTES, MAX_ARTIFACT_BYTES))
    resource.setrlimit(resource.RLIMIT_CORE, (0, 0))
    resource.setrlimit(resource.RLIMIT_NPROC, (24, 24))
    resource.setrlimit(resource.RLIMIT_AS, (address_space, address_space))


def run_limited(args, timeout, *, address_space=DEFAULT_ADDRESS_SPACE, extra_env=None, **kwargs):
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
        "NODE_PATH": os.environ.get("NODE_PATH", "/usr/lib/node_modules"),
        "OPENBLAS_NUM_THREADS": "1",
        "OMP_NUM_THREADS": "1",
        "NUMEXPR_NUM_THREADS": "1",
        "MKL_NUM_THREADS": "1",
        "MPLBACKEND": "Agg",
        "PYTHONDONTWRITEBYTECODE": "1",
    }
    if os.name == "nt" and "SYSTEMROOT" in os.environ:
        safe_env["SYSTEMROOT"] = os.environ["SYSTEMROOT"]
    if extra_env:
        for key, value in extra_env.items():
            if key != "SANDBOX_RUNNER_PASSWORD":
                safe_env[key] = value

    popen_kwargs = dict(kwargs)
    if resource is not None and hasattr(os, "setuid"):
        popen_kwargs["start_new_session"] = True
        popen_kwargs["preexec_fn"] = lambda: _drop_privileges_and_limit(timeout, address_space)

    with tempfile.TemporaryFile() as stdout_file, tempfile.TemporaryFile() as stderr_file:
        process = subprocess.Popen(
            args,
            stdout=stdout_file,
            stderr=stderr_file,
            env=safe_env,
            **popen_kwargs,
        )
        try:
            process.wait(timeout=timeout)
        except subprocess.TimeoutExpired:
            if hasattr(os, "killpg") and hasattr(signal, "SIGKILL") and popen_kwargs.get("start_new_session"):
                try:
                    os.killpg(process.pid, signal.SIGKILL)
                except ProcessLookupError:
                    pass
            else:
                process.kill()
            process.wait()
            raise
        finally:
            if hasattr(os, "killpg") and hasattr(signal, "SIGKILL") and popen_kwargs.get("start_new_session"):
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
    def run(code_str, timeout_seconds=None, **kwargs):
        workspace = tempfile.mkdtemp(prefix="codenexus-")
        try:
            if hasattr(os, "chown"):
                os.chown(workspace, -1, SANDBOX_UID)
            os.chmod(workspace, 0o770)
            options = dict(kwargs)
            if timeout_seconds is not None:
                options["timeout_seconds"] = timeout_seconds
            return execute(code_str, workspace, **options)
        finally:
            shutil.rmtree(workspace, ignore_errors=True)
    return run


def write_source(workspace, filename, code):
    path = os.path.join(workspace, filename)
    with open(path, "w", encoding="utf-8", newline="\n") as source:
        source.write(code)
    os.chmod(path, 0o640)
    if hasattr(os, "chown"):
        os.chown(path, -1, SANDBOX_UID)
    return path


def _write_python_network_guard(workspace):
    guard = '''import sys\nimport socket\n_LOOPBACK = ("127.0.0.1", "::1", "localhost")\n_original_getaddrinfo = socket.getaddrinfo\ndef _guard_getaddrinfo(host, *args, **kwargs):\n    if host not in _LOOPBACK:\n        raise PermissionError("CTF labs may only resolve loopback")\n    return _original_getaddrinfo(host, *args, **kwargs)\nsocket.getaddrinfo = _guard_getaddrinfo\ndef _guard_network(event, args):\n    if event in {"socket.connect", "socket.bind", "socket.sendto"} and len(args) > 1:\n        address = args[1]\n        host = address[0] if isinstance(address, tuple) and address else ""\n        if host not in _LOOPBACK:\n            raise PermissionError("CTF labs may only use loopback networking")\n    if event == "socket.getaddrinfo" and args and args[0] not in _LOOPBACK:\n        raise PermissionError("CTF labs may only resolve loopback")\n    if event in {"subprocess.Popen", "os.system", "os.fork"} or event.startswith("os.spawn") or event.startswith("os.exec"):\n        raise PermissionError("CTF labs do not permit spawning system tools")\nsys.addaudithook(_guard_network)\n'''
    write_source(workspace, "sitecustomize.py", guard)


@in_workspace
def execute_code(code_str, workspace, timeout_seconds=5, files=None, entry_file=None, ctf_mode=False):
    result = _empty_result()
    try:
        if files is not None:
            entry_rel = validate_and_write_workspace_files(workspace, files, entry_file, "python")
            script_path = os.path.join(workspace, *entry_rel.split("/"))
        else:
            script_path = write_source(workspace, "main.py", code_str)
    except ValueError as exc:
        result["status"] = "ERROR"
        result["stderr"] = str(exc)
        return result

    trace_path = script_path + ".codenexus_trace"
    wrapper_code = f"""
import sys
import json
import traceback

sys.path.insert(0, {repr(workspace)})
trace_data = []

def trace_value(value, depth=0):
    if value is None or isinstance(value, (bool, int, float)):
        return value
    if isinstance(value, str):
        return value[:500]
    if depth >= 5:
        try:
            return repr(value)[:500]
        except Exception:
            return '<unavailable>'
    if isinstance(value, dict):
        result = {{}}
        for key, item in list(value.items())[:50]:
            try:
                safe_key = str(key)[:100]
            except Exception:
                safe_key = '<unavailable-key>'
            result[safe_key] = trace_value(item, depth + 1)
        return result
    if isinstance(value, (list, tuple)):
        return [trace_value(item, depth + 1) for item in value[:50]]
    if isinstance(value, (set, frozenset)):
        return [trace_value(item, depth + 1) for item in list(value)[:50]]
    try:
        return repr(value)[:500]
    except Exception:
        return '<unavailable>'

def trace_calls(frame, event, arg):
    if event == 'line' and frame.f_code.co_filename == {repr(script_path)}:
        locals_copy = {{}}
        for k, v in frame.f_locals.items():
            if not k.startswith('__') and not str(type(v)).startswith("<class 'module'>") and not str(type(v)).startswith("<class 'function'>"):
                locals_copy[k] = trace_value(v)

        if len(trace_data) < {MAX_TRACE_POINTS}:
            trace_data.append({{
                'line': frame.f_lineno,
                'locals': locals_copy
            }})
    return trace_calls

try:
    sys.settrace(trace_calls)
    with open({repr(script_path)}, 'r', encoding='utf-8') as f:
        code = f.read()
    namespace = {{'__name__': '__main__', '__file__': {repr(script_path)}}}
    exec(compile(code, {repr(script_path)}, 'exec'), namespace, namespace)
except Exception:
    sys.stderr.write(traceback.format_exc())
    has_error = True
finally:
    sys.settrace(None)
    with open({repr(trace_path)}, 'w', encoding='utf-8') as f:
        json.dump(trace_data, f, default=repr)
    if 'has_error' in locals() and has_error:
        sys.exit(1)
"""

    wrapper_path = write_source(workspace, ".codenexus_wrapper.py", wrapper_code)
    if ctf_mode:
        _write_python_network_guard(workspace)

    try:
        process = run_limited(
            [sys.executable, "-B", wrapper_path],
            timeout=timeout_seconds,
            cwd=workspace,
            extra_env={"PYTHONPATH": workspace} if ctf_mode else None,
        )
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"

        try:
            with open(trace_path, "r", encoding="utf-8") as f:
                result["memory_trace"] = json.load(f)
            os.remove(trace_path)
        except Exception:
            pass
    except subprocess.TimeoutExpired:
        result["status"] = "TIMEOUT"
        result["stderr"] = "Execution timed out."
    except Exception:
        result["status"] = "ERROR"
        result["stderr"] = traceback.format_exc()
    finally:
        if os.path.exists(wrapper_path):
            os.remove(wrapper_path)

    return result


def execute_ciberseguridad_ctf(code_str, workspace=None, timeout_seconds=12, files=None, entry_file=None):
    """CTF Python execution uses the normal isolated workspace with loopback-only connects."""
    return execute_code(code_str, timeout_seconds=timeout_seconds, files=files, entry_file=entry_file, ctf_mode=True)


def _artifact_relative_path(workspace, full_path):
    """Return a bounded safe relative filename for a regular workspace artifact."""
    workspace_real = os.path.realpath(workspace)
    path_real = os.path.realpath(full_path)
    if os.path.commonpath((workspace_real, path_real)) != workspace_real:
        raise ValueError("Se rechazó un artefacto fuera del workspace.")
    rel_path = os.path.relpath(full_path, workspace_real).replace(os.sep, "/")
    if len(rel_path) > 160 or any(
        not part or part in (".", "..") or part.startswith(".")
        for part in rel_path.split("/")
    ):
        raise ValueError("El nombre del artefacto no es válido.")
    if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._/-]{0,159}", rel_path):
        raise ValueError("El nombre del artefacto contiene caracteres no permitidos.")
    return rel_path


def collect_png_artifacts(workspace):
    """Collect at most four bounded PNGs without following symlinks."""
    artifacts = []
    workspace_real = os.path.realpath(workspace)
    inspected = 0
    for current_dir, dirnames, filenames in os.walk(workspace_real, followlinks=False):
        dirnames[:] = sorted(
            name for name in dirnames
            if not os.path.islink(os.path.join(current_dir, name))
        )
        for filename in sorted(filenames):
            if not filename.lower().endswith(".png"):
                continue
            inspected += 1
            if inspected > 1000:
                raise ValueError("El workspace contiene demasiados archivos gráficos.")
            full_path = os.path.join(current_dir, filename)
            file_stat = os.lstat(full_path)
            if os.path.islink(full_path) or not os.path.isfile(full_path):
                raise ValueError("Se rechazó un artefacto que no es un archivo regular.")
            rel_path = _artifact_relative_path(workspace_real, full_path)
            if file_stat.st_size <= 0:
                raise ValueError(f"El artefacto {rel_path!r} está vacío.")
            if file_stat.st_size > MAX_RETURNED_ARTIFACT_BYTES:
                raise ValueError(f"El artefacto {rel_path!r} supera el límite de 512 KiB.")
            with open(full_path, "rb") as artifact_file:
                data = artifact_file.read(MAX_RETURNED_ARTIFACT_BYTES + 1)
            if len(data) > MAX_RETURNED_ARTIFACT_BYTES:
                raise ValueError(f"El artefacto {rel_path!r} supera el límite de 512 KiB.")
            if not data.startswith(b"\x89PNG\r\n\x1a\n"):
                raise ValueError(f"El artefacto {rel_path!r} no es un PNG válido.")
            if len(artifacts) < MAX_RETURNED_ARTIFACTS:
                artifacts.append({
                    "filename": rel_path,
                    "mimeType": "image/png",
                    "dataBase64": base64.b64encode(data).decode("ascii"),
                })
    return artifacts


def create_mpl_config_dir(workspace):
    """Create Matplotlib's cache directory owned by the unprivileged runner."""
    config_dir = os.path.join(workspace, ".mplconfig")
    os.makedirs(config_dir, mode=0o700)
    # Set permissions while the directory is still owned by the worker process;
    # chown may drop CAP_FOWNER for the next operation in the container.
    os.chmod(config_dir, 0o700)
    if hasattr(os, "chown"):
        os.chown(config_dir, SANDBOX_UID, SANDBOX_UID)
    return config_dir


@in_workspace
def execute_python_scientific(code_str, workspace, timeout_seconds=20, files=None, entry_file=None):
    """Execute scientific Python without tracing large NumPy/Pandas locals."""
    result = _empty_result()
    try:
        if files is not None:
            entry_rel = validate_and_write_workspace_files(
                workspace, files, entry_file, "python-cientifico"
            )
            script_path = os.path.join(workspace, *entry_rel.split("/"))
        else:
            script_path = write_source(workspace, "main.py", code_str)

        mpl_config_dir = create_mpl_config_dir(workspace)
        process = run_limited(
            [sys.executable, "-B", script_path],
            timeout=timeout_seconds,
            address_space=SCIENTIFIC_ADDRESS_SPACE,
            extra_env={"MPLBACKEND": "Agg", "MPLCONFIGDIR": mpl_config_dir},
            cwd=workspace,
        )
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
        result["artifacts"] = collect_png_artifacts(workspace)
    except ValueError as exc:
        result["status"], result["stderr"] = "ERROR", str(exc)
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: Python no encontrado en el contenedor."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Scientific Python execution timed out."
    except Exception:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    return result


@in_workspace
def execute_javascript(code_str, workspace, timeout_seconds=5, files=None, entry_file=None, loopback_only=False):
    result = _empty_result()
    try:
        if files is not None:
            entry_rel = validate_and_write_workspace_files(workspace, files, entry_file, "javascript")
            script_path = os.path.join(workspace, *entry_rel.split("/"))
        else:
            script_path = write_source(workspace, "main.js", code_str)

        extra_env = None
        if loopback_only:
            _write_node_network_guard(workspace)
            extra_env = {"NODE_OPTIONS": f"--v8-pool-size=1 --disable-wasm-trap-handler --require={os.path.join(workspace, '.codenexus-net-guard.cjs')}"}
        process = run_limited(
            ["node", script_path],
            timeout=timeout_seconds,
            address_space=NODE_EXPRESS_ADDRESS_SPACE if loopback_only else DEFAULT_ADDRESS_SPACE,
            cwd=workspace,
            extra_env=extra_env,
        )
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
    except ValueError as exc:
        result["status"], result["stderr"] = "ERROR", str(exc)
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Execution timed out."
    except Exception:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    return result


def validate_http_probe(probe):
    """Validate a bounded relative HTTP request; the destination is never client-controlled."""
    if not isinstance(probe, dict):
        raise ValueError("HTTP probe must be an object.")
    if any(key not in {"method", "path", "headers", "body"} for key in probe):
        raise ValueError("HTTP probe does not accept a host, URL, or configurable destination.")
    method = probe.get("method")
    path = probe.get("path")
    if not isinstance(method, str) or method.upper() not in {"GET", "POST", "PUT", "PATCH", "DELETE"}:
        raise ValueError("HTTP probe method is not allowed.")
    if not isinstance(path, str) or len(path) > 512 or not path.startswith("/") or path.startswith("//"):
        raise ValueError("HTTP probe path must be a relative path.")
    if any(ord(ch) < 32 or ord(ch) == 127 for ch in path) or "\\" in path or "#" in path or re.search(r"%(?:25|2f|5c)", path, re.I):
        raise ValueError("HTTP probe path contains a forbidden character.")
    from urllib.parse import unquote
    decoded = unquote(path)
    if "\\" in decoded or any(part in {".", ".."} for part in re.split(r"[/?]", decoded)):
        raise ValueError("HTTP probe path traversal is not allowed.")
    headers = probe.get("headers", [])
    if not isinstance(headers, list) or len(headers) > 8:
        raise ValueError("HTTP probe allows at most 8 headers.")
    allowed_headers = {"accept", "content-type", "authorization", "cookie"}
    clean_headers = {}
    for header in headers:
        if not isinstance(header, dict) or not isinstance(header.get("name"), str) or not isinstance(header.get("value"), str):
            raise ValueError("HTTP probe header is invalid.")
        name = header["name"].lower()
        value = header["value"]
        if name not in allowed_headers or len(value) > 512 or any(ch in value for ch in "\r\n\x00") or name in clean_headers:
            raise ValueError("HTTP probe header is not allowed.")
        clean_headers[name] = value
    body = probe.get("body", "")
    if not isinstance(body, str) or len(body.encode("utf-8")) > 4096:
        raise ValueError("HTTP probe body exceeds 4096 bytes.")
    if len(path.encode("utf-8")) + sum(len(k) + len(v.encode("utf-8")) for k, v in clean_headers.items()) + len(body.encode("utf-8")) > 6144:
        raise ValueError("HTTP probe exceeds 6144 bytes total.")
    return {"method": method.upper(), "path": path, "headers": clean_headers, "body": body}


def execute_express_node(code_str, timeout_seconds=20, files=None, entry_file=None):
    """The Express course shares the existing JS executor and pinned global runtime."""
    return execute_javascript(code_str, timeout_seconds=timeout_seconds, files=files, entry_file=entry_file, loopback_only=True)


def _write_node_network_guard(workspace):
    guard = '''const net = require("node:net");\nconst isLoopback = host => ["127.0.0.1", "::1", "localhost"].includes(String(host).toLowerCase());\nconst originalConnect = net.Socket.prototype.connect;\nnet.Socket.prototype.connect = function(...args) {\n  const options = args[0];\n  const host = options && typeof options === "object" ? (options.host || options.hostname || "localhost") : (typeof args[1] === "string" ? args[1] : "localhost");\n  if (!isLoopback(host)) throw new Error("Labs may only connect to loopback");\n  return originalConnect.apply(this, args);\n};\nconst originalListen = net.Server.prototype.listen;\nnet.Server.prototype.listen = function(...args) {\n  const options = args[0];\n  const host = options && typeof options === "object" ? options.host : args[1];\n  if (!isLoopback(host)) throw new Error("Lab servers must bind to loopback");\n  return originalListen.apply(this, args);\n};\nconst dns = require("node:dns");\nfor (const name of ["lookup", "resolve", "resolve4", "resolve6", "resolveCname", "resolveMx", "resolveNs", "resolveTxt", "reverse"]) {\n  if (typeof dns[name] !== "function") continue;\n  const original = dns[name];\n  dns[name] = function(host, ...args) { if (!isLoopback(host)) throw new Error("Labs may only resolve loopback"); return original.call(this, host, ...args); };\n}\nconst child = require("node:child_process");\nfor (const name of ["exec", "spawn", "fork", "execFile", "execSync", "spawnSync", "execFileSync"]) child[name] = () => { throw new Error("Labs do not permit spawning system tools"); };\n'''
    write_source(workspace, ".codenexus-net-guard.cjs", guard)


@in_workspace
def execute_ctf_http_probe(code_str, workspace, timeout_seconds=5, files=None, entry_file=None, http_probe=None):
    """Run a student server and probe only its announced ephemeral loopback port."""
    result = _empty_result()
    process = None
    try:
        probe = validate_http_probe(http_probe)
        if files is not None:
            entry_rel = validate_and_write_workspace_files(workspace, files, entry_file, "ciberseguridad-ctf")
        else:
            ext = os.path.splitext(entry_file or "main.py")[1].lower()
            if ext != ".py":
                raise ValueError("CTF probe entry must be a Python file.")
            entry_rel = entry_file or "main.py"
            write_source(workspace, entry_rel, code_str)
        script_path = os.path.join(workspace, *entry_rel.split("/"))
        command = [sys.executable, "-B", script_path]
        _write_python_network_guard(workspace)
        safe_env = {
            "PATH": os.environ.get("PATH", "/usr/local/bin:/usr/bin:/bin"), "HOME": "/tmp", "TMPDIR": "/tmp",
            "LANG": "C.UTF-8", "LC_ALL": "C.UTF-8", "NODE_OPTIONS": "--v8-pool-size=1",
            "NODE_PATH": os.environ.get("NODE_PATH", "/usr/lib/node_modules"),
            "PYTHONDONTWRITEBYTECODE": "1", "PYTHONPATH": workspace,
        }
        if os.name == "nt" and "SYSTEMROOT" in os.environ:
            safe_env["SYSTEMROOT"] = os.environ["SYSTEMROOT"]
        popen_kwargs = {"cwd": workspace, "env": safe_env, "stdout": subprocess.PIPE, "stderr": subprocess.PIPE, "text": True, "bufsize": 1}
        if resource is not None and hasattr(os, "setuid"):
            popen_kwargs["start_new_session"] = True
            popen_kwargs["preexec_fn"] = lambda: _drop_privileges_and_limit(timeout_seconds, DEFAULT_ADDRESS_SPACE)
        process = subprocess.Popen(command, **popen_kwargs)
        lines = queue.Queue()
        def read_stdout():
            for line in process.stdout:
                lines.put(line[:MAX_OUTPUT_BYTES])
        stderr_chunks = []
        def read_stderr():
            stderr_chunks.append(process.stderr.read(MAX_OUTPUT_BYTES))
        threading.Thread(target=read_stdout, daemon=True).start()
        threading.Thread(target=read_stderr, daemon=True).start()
        port = None
        deadline = time.monotonic() + min(max(timeout_seconds, 1), 8)
        output_lines = []
        while time.monotonic() < deadline and process.poll() is None:
            try:
                line = lines.get(timeout=0.1)
            except queue.Empty:
                continue
            output_lines.append(line)
            match = re.search(r"^CNX_HTTP_PORT:(\d{1,5})\s*$", line.strip())
            if match:
                candidate = int(match.group(1))
                if 1 <= candidate <= 65535:
                    port = candidate
                    break
        if port is None:
            details = "".join(output_lines)[-1000:]
            if stderr_chunks:
                details += " " + str(stderr_chunks[0])[-1000:]
            raise RuntimeError("The lab server did not announce an ephemeral loopback port. " + details)
        connection = http.client.HTTPConnection("127.0.0.1", port, timeout=2)
        try:
            connection.request(probe["method"], probe["path"], body=probe["body"] or None, headers=probe["headers"])
            response = connection.getresponse()
            response_body = response.read(8193)
            if len(response_body) > 8192:
                raise ValueError("HTTP probe response exceeds 8192 bytes.")
            result["stdout"] = json.dumps({"status": response.status, "headers": {key.lower(): value for key, value in response.getheaders() if key.lower() in {"content-type", "location"}}, "body": response_body.decode("utf-8", errors="replace")}, ensure_ascii=False)
        finally:
            connection.close()
    except ValueError as exc:
        result["status"], result["stderr"] = "ERROR", str(exc)
    except Exception as exc:
        result["status"], result["stderr"] = "ERROR", str(exc)[:1000]
    finally:
        if process is not None:
            try:
                if process.poll() is None:
                    if hasattr(os, "killpg") and process.pid and os.name != "nt":
                        os.killpg(process.pid, signal.SIGKILL)
                    else:
                        process.kill()
                process.wait(timeout=2)
            except Exception:
                try: process.kill()
                except Exception: pass
            for stream in (process.stdout, process.stderr):
                try:
                    if stream: stream.close()
                except Exception: pass
    return result


@in_workspace
def execute_typescript(code_str, workspace, timeout_seconds=15, files=None, entry_file=None):
    result = _empty_result()
    try:
        if files is not None:
            entry_rel = validate_and_write_workspace_files(workspace, files, entry_file, "typescript")
        else:
            write_source(workspace, "main.ts", code_str)
            entry_rel = "main.ts"

        entry_js = re.sub(
            r"\.(ts|mts|cts)$",
            lambda match: {"ts": ".js", "mts": ".mjs", "cts": ".cjs"}[match.group(1)],
            entry_rel,
            flags=re.IGNORECASE,
        )

        type_roots = [
            path
            for path in ("/usr/lib/node_modules/@types", "/usr/local/lib/node_modules/@types")
            if os.path.isdir(path)
        ]
        compiler_options = {
            "strict": True,
            "skipLibCheck": True,
            "types": ["node"],
            "target": "ES2022",
            "module": "commonjs",
            "moduleDetection": "force",
            "noEmitOnError": True,
            "rootDir": ".",
            "outDir": "./.dist",
        }
        if type_roots:
            compiler_options["typeRoots"] = type_roots
        tsconfig_path = write_source(
            workspace,
            "tsconfig.codenexus.json",
            json.dumps({
                "compilerOptions": compiler_options,
                "include": ["**/*.ts"],
            }),
        )
        compile_result = run_limited(
            ["tsc", "--project", tsconfig_path],
            timeout=timeout_seconds,
            cwd=workspace,
        )
        if compile_result.returncode != 0:
            result["status"] = "ERROR"
            result["stderr"] = compile_result.stdout or compile_result.stderr
            return result
        process = run_limited(["node", f"./.dist/{entry_js}"], timeout=8, cwd=workspace)
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
    except ValueError as exc:
        result["status"], result["stderr"] = "ERROR", str(exc)
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: TypeScript o Node.js no están disponibles en el worker."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Execution timed out."
    except Exception:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    return result


def _collect_c_family_sources(workspace, source_exts, header_exts):
    sources = []
    include_dirs = {"."}
    for dirpath, _, filenames in os.walk(workspace):
        rel_dir = os.path.relpath(dirpath, workspace).replace("\\", "/")
        for name in filenames:
            lower = name.lower()
            rel_file = name if rel_dir == "." else f"{rel_dir}/{name}"
            if any(lower.endswith(ext) for ext in source_exts):
                sources.append(rel_file)
            elif any(lower.endswith(ext) for ext in header_exts):
                include_dirs.add(rel_dir)
    sources.sort()
    include_flags = []
    for inc_dir in sorted(include_dirs, key=lambda d: (d != ".", d)):
        include_flags.extend(["-I", inc_dir])
    return sources, include_flags


@in_workspace
def execute_c(code_str, workspace, timeout_seconds=5, files=None, entry_file=None):
    result = _empty_result()
    out_path = os.path.join(workspace, "main.out")
    try:
        if files is not None:
            validate_and_write_workspace_files(workspace, files, entry_file, "c")
        else:
            write_source(workspace, "main.c", code_str)

        c_files, include_flags = _collect_c_family_sources(workspace, (".c",), (".h",))
        if not c_files:
            result["status"], result["stderr"] = "ERROR", "No se encontraron archivos .c para compilar."
            return result

        comp = run_limited(
            ["gcc", "-std=c11", *include_flags, *c_files, "-lm", "-o", out_path],
            timeout=15,
            cwd=workspace,
        )
        if comp.returncode != 0:
            result["status"], result["stderr"] = "ERROR", comp.stderr or comp.stdout
            return result
        process = run_limited([out_path], timeout=timeout_seconds, cwd=workspace)
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
    except ValueError as exc:
        result["status"], result["stderr"] = "ERROR", str(exc)
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: Compilador 'gcc' no encontrado en el contenedor."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Compilation/execution timed out."
    except Exception:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    finally:
        if os.path.exists(out_path):
            os.remove(out_path)
    return result


@in_workspace
def execute_cpp(code_str, workspace, timeout_seconds=15, files=None, entry_file=None):
    result = _empty_result()
    out_path = os.path.join(workspace, "main.out")
    try:
        if files is not None:
            validate_and_write_workspace_files(workspace, files, entry_file, "cpp")
        else:
            write_source(workspace, "main.cpp", code_str)

        cpp_files, include_flags = _collect_c_family_sources(
            workspace,
            (".cpp", ".cc", ".cxx"),
            (".h", ".hpp", ".hh", ".hxx"),
        )
        if not cpp_files:
            result["status"], result["stderr"] = "ERROR", "No se encontraron archivos C++ para compilar."
            return result

        comp = run_limited(
            ["g++", "-std=c++17", *include_flags, *cpp_files, "-o", out_path],
            timeout=30,
            cwd=workspace,
        )
        if comp.returncode != 0:
            result["status"], result["stderr"] = "ERROR", comp.stderr or comp.stdout
            return result
        process = run_limited([out_path], timeout=timeout_seconds, cwd=workspace)
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
    except ValueError as exc:
        result["status"], result["stderr"] = "ERROR", str(exc)
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: Compilador 'g++' no encontrado en el contenedor."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Execution timed out."
    except Exception:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    finally:
        if os.path.exists(out_path):
            os.remove(out_path)
    return result


@in_workspace
def execute_java(code_str, workspace, timeout_seconds=5, files=None, entry_file=None):
    jvm_options = [
        "-XX:ActiveProcessorCount=1", "-XX:+UseSerialGC", "-Xms16m", "-Xmx128m",
        "-XX:ReservedCodeCacheSize=32m", "-XX:CompressedClassSpaceSize=32m",
        "-XX:MaxMetaspaceSize=128m",
    ]
    result = _empty_result()
    try:
        if files is not None:
            entry_rel = validate_and_write_workspace_files(workspace, files, entry_file, "java")
        else:
            write_source(workspace, "Main.java", code_str)
            entry_rel = "Main.java"

        main_class = java_main_class_from_entry(entry_rel)
        java_files = []
        for dirpath, dirnames, filenames in os.walk(workspace):
            dirnames[:] = [d for d in dirnames if not d.startswith(".")]
            rel_dir = os.path.relpath(dirpath, workspace).replace("\\", "/")
            for name in filenames:
                if name.endswith(".java"):
                    java_files.append(name if rel_dir == "." else f"{rel_dir}/{name}")
        java_files.sort()

        if not java_files:
            result["status"], result["stderr"] = "ERROR", "No se encontraron archivos .java para compilar."
            return result

        classes_dir = os.path.join(workspace, ".classes")
        os.makedirs(classes_dir, exist_ok=True)
        os.chmod(classes_dir, 0o770)
        if hasattr(os, "chown"):
            os.chown(classes_dir, -1, SANDBOX_UID)

        comp = run_limited(
            ["javac", *("-J" + option for option in jvm_options), "-d", classes_dir, *java_files],
            timeout=max(15, timeout_seconds),
            cwd=workspace,
            address_space=JAVA_ADDRESS_SPACE,
        )
        if comp.returncode != 0:
            result["status"], result["stderr"] = "ERROR", comp.stderr or comp.stdout
            return result
        process = run_limited(
            ["java", *jvm_options, "-cp", classes_dir, main_class],
            timeout=max(10, timeout_seconds),
            cwd=workspace,
            address_space=JAVA_ADDRESS_SPACE,
        )
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
    except ValueError as exc:
        result["status"], result["stderr"] = "ERROR", str(exc)
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Execution timed out."
    except Exception:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    return result


@in_workspace
def execute_rust(code_str, workspace, timeout_seconds=15, files=None, entry_file=None):
    result = _empty_result()
    out_path = os.path.join(workspace, "main.out")
    try:
        if files is not None:
            entry_rel = validate_and_write_workspace_files(workspace, files, entry_file, "rust")
            script_path = os.path.join(workspace, *entry_rel.split("/"))
        else:
            script_path = write_source(workspace, "main.rs", code_str)

        # Use the system linker to avoid LLD creating more threads than the runner allows.
        comp = run_limited(
            ["rustc", "-C", "codegen-units=1", "-C", "link-arg=-fuse-ld=bfd", script_path, "-o", out_path],
            timeout=60,
            cwd=workspace,
        )
        if comp.returncode != 0:
            result["status"], result["stderr"] = "ERROR", comp.stderr
            return result
        process = run_limited([out_path], timeout=timeout_seconds, cwd=workspace)
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
    except ValueError as exc:
        result["status"], result["stderr"] = "ERROR", str(exc)
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: Compilador 'rustc' no encontrado en el contenedor."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Compilation/Execution timed out. Rust puede tardar más en compilar la primera vez."
    except Exception:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    finally:
        if os.path.exists(out_path):
            os.remove(out_path)
    return result


@in_workspace
def execute_go(code_str, workspace, timeout_seconds=8, files=None, entry_file=None):
    """Compile and run one Go main package with toolchain downloads disabled."""
    result = _empty_result()
    binary_path = os.path.join(workspace, ".codenexus-go-bin")
    go_env = {
        "GOCACHE": "/tmp/go-cache",
        "GOPATH": "/tmp/go",
        "GOMODCACHE": "/tmp/go/pkg/mod",
        "GOTOOLCHAIN": "local",
        "GOENV": "off",
        "GOWORK": "off",
        "GOFLAGS": "-mod=readonly",
        "CGO_ENABLED": "0",
        "GOPROXY": "off",
        "GOSUMDB": "off",
        "GOMAXPROCS": "1",
    }
    try:
        if files is not None:
            entry_rel = validate_and_write_workspace_files(workspace, files, entry_file, "go")
        else:
            entry_rel = "main.go"
            write_source(workspace, entry_rel, code_str)

        module_path = os.path.join(workspace, "go.mod")
        if not os.path.exists(module_path):
            write_source(workspace, "go.mod", "module codenexus.local/sandbox\n\ngo 1.23\n")

        entry_dir = os.path.dirname(entry_rel).replace("\\", "/")
        source_paths = []
        for current_dir, dirnames, filenames in os.walk(workspace, followlinks=False):
            dirnames[:] = [name for name in dirnames if not os.path.islink(os.path.join(current_dir, name))]
            rel_dir = os.path.relpath(current_dir, workspace).replace("\\", "/")
            if rel_dir == ".":
                rel_dir = ""
            if rel_dir != entry_dir:
                continue
            for name in filenames:
                if name.endswith(".go") and not os.path.islink(os.path.join(current_dir, name)):
                    rel_path = name if not rel_dir else f"{rel_dir}/{name}"
                    _artifact_relative_path(workspace, os.path.join(current_dir, name))
                    source_paths.append(rel_path)
        source_paths.sort()
        if entry_rel not in source_paths:
            result["status"], result["stderr"] = "ERROR", "No se encontró el archivo Go de entrada."
            return result

        compile_result = run_limited(
            ["go", "build", "-buildvcs=false", "-mod=readonly", "-o", binary_path, *source_paths],
            timeout=35,
            address_space=SCIENTIFIC_ADDRESS_SPACE,
            extra_env=go_env,
            cwd=workspace,
        )
        if compile_result.returncode != 0:
            result["status"] = "ERROR"
            result["stderr"] = compile_result.stderr or compile_result.stdout
            return result

        process = run_limited(
            [binary_path],
            timeout=timeout_seconds,
            address_space=SCIENTIFIC_ADDRESS_SPACE,
            extra_env=go_env,
            cwd=workspace,
        )
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
    except ValueError as exc:
        result["status"], result["stderr"] = "ERROR", str(exc)
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: Compilador 'go' no encontrado en el contenedor."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "Go compilation/execution timed out."
    except Exception:
        result["status"], result["stderr"] = "ERROR", traceback.format_exc()
    finally:
        if os.path.exists(binary_path):
            os.remove(binary_path)
    return result


def _derive_schema_password(schema):
    return hmac.new(
        SANDBOX_RUNNER_PASSWORD.encode("utf-8"),
        schema.encode("utf-8"),
        hashlib.sha256,
    ).hexdigest()


def _admin_psql(sql_commands):
    admin_env = {
        "PATH": os.environ.get("PATH", "/usr/local/bin:/usr/bin:/bin"),
        "PGPASSWORD": SANDBOX_RUNNER_PASSWORD,
        "LANG": "C.UTF-8",
        "LC_ALL": "C.UTF-8",
    }
    if os.name == "nt" and "SYSTEMROOT" in os.environ:
        admin_env["SYSTEMROOT"] = os.environ["SYSTEMROOT"]
    return subprocess.run(
        [
            "psql",
            "-h", SANDBOX_DB_HOST,
            "-p", str(SANDBOX_DB_PORT),
            "-U", "codenexus_sandbox_admin",
            "-d", SANDBOX_DB_NAME,
            "-X", "-t", "-A",
            "-v", "ON_ERROR_STOP=1",
            "-c", sql_commands,
        ],
        env=admin_env,
        capture_output=True,
        text=True,
        timeout=10,
    )


def _ensure_sandbox_db_name():
    if not DB_IDENT_REGEX.fullmatch(SANDBOX_DB_NAME):
        raise ValueError("Nombre de base de datos sandbox inválido.")


def _ensure_sandbox_schema(schema, role_password):
    _ensure_sandbox_db_name()
    sql = f"""
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '{schema}') THEN
    CREATE ROLE {schema} LOGIN PASSWORD '{role_password}' NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION CONNECTION LIMIT 4;
  ELSE
    ALTER ROLE {schema} WITH LOGIN PASSWORD '{role_password}' CONNECTION LIMIT 4;
  END IF;
END
$$;
ALTER ROLE {schema} SET search_path = {schema};
ALTER ROLE {schema} SET statement_timeout = '3000ms';
ALTER ROLE {schema} SET lock_timeout = '1000ms';
ALTER ROLE {schema} SET work_mem = '4MB';
GRANT {schema} TO codenexus_sandbox_admin WITH INHERIT TRUE, SET TRUE;
GRANT CONNECT ON DATABASE {SANDBOX_DB_NAME} TO {schema};
CREATE SCHEMA IF NOT EXISTS {schema} AUTHORIZATION {schema};
REVOKE ALL ON SCHEMA {schema} FROM PUBLIC;
INSERT INTO sandbox_meta.schema_activity (schema_name, last_used_at)
VALUES ('{schema}', NOW())
ON CONFLICT (schema_name) DO UPDATE SET last_used_at = EXCLUDED.last_used_at;
"""
    proc = _admin_psql(sql)
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip() or "No se pudo preparar el esquema SQL aislado.")


def _cleanup_stale_schemas(active_schema):
    stale_proc = _admin_psql(
        f"SELECT schema_name FROM sandbox_meta.schema_activity "
        f"WHERE last_used_at < NOW() - INTERVAL '24 hours' AND schema_name <> '{active_schema}';"
    )
    if stale_proc.returncode != 0:
        return
    for raw_line in stale_proc.stdout.splitlines():
        stale_schema = raw_line.strip()
        if not stale_schema or not is_valid_sandbox_schema(stale_schema) or stale_schema == active_schema:
            continue
        _admin_psql(
            f"DROP SCHEMA IF EXISTS {stale_schema} CASCADE;\n"
            f"DROP ROLE IF EXISTS {stale_schema};\n"
            f"DELETE FROM sandbox_meta.schema_activity WHERE schema_name = '{stale_schema}';"
        )


def _get_schema_quota_usage(schema):
    proc = _admin_psql(
        f"SELECT "
        f"COALESCE(SUM(CASE WHEN c.relkind IN ('r', 'p', 'm') THEN pg_total_relation_size(c.oid) ELSE 0 END), 0)::bigint, "
        f"COUNT(*) FILTER (WHERE c.relkind IN ('r', 'p', 'v', 'm', 'S'))::int "
        f"FROM pg_class c "
        f"JOIN pg_namespace n ON n.oid = c.relnamespace "
        f"WHERE n.nspname = '{schema}';"
    )
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip() or "No se pudo verificar la cuota del sandbox SQL.")
    line = next((row.strip() for row in proc.stdout.splitlines() if row.strip()), "0|0")
    parts = line.split("|")
    return int(parts[0]), int(parts[1])


def _execute_sql_sandbox(code_str, timeout_seconds, files, entry_file, sandbox_schema, sandbox_action):
    result = _empty_result()
    if not SANDBOX_RUNNER_PASSWORD:
        return _empty_result("ERROR", "El sandbox SQL aislado no está configurado (SANDBOX_RUNNER_PASSWORD faltante).")
    if not is_valid_sandbox_schema(sandbox_schema):
        return _empty_result("ERROR", "Esquema SQL sandbox inválido.")

    action = "query" if sandbox_action is None else sandbox_action
    if action not in ("query", "reset"):
        return _empty_result("ERROR", "Acción de sandbox SQL no válida.")

    try:
        role_password = _derive_schema_password(sandbox_schema)
        _ensure_sandbox_schema(sandbox_schema, role_password)

        if action == "reset":
            _cleanup_stale_schemas(sandbox_schema)
            reset_proc = _admin_psql(
                f"DROP SCHEMA IF EXISTS {sandbox_schema} CASCADE;\n"
                f"CREATE SCHEMA {sandbox_schema} AUTHORIZATION {sandbox_schema};\n"
                f"REVOKE ALL ON SCHEMA {sandbox_schema} FROM PUBLIC;\n"
                f"INSERT INTO sandbox_meta.schema_activity (schema_name, last_used_at) "
                f"VALUES ('{sandbox_schema}', NOW()) "
                f"ON CONFLICT (schema_name) DO UPDATE SET last_used_at = EXCLUDED.last_used_at;"
            )
            if reset_proc.returncode != 0:
                return _empty_result("ERROR", reset_proc.stderr.strip() or "No se pudo reiniciar el esquema SQL.")
            return {
                "stdout": "Esquema SQL reiniciado.",
                "stderr": "",
                "status": "SUCCESS",
                "executionTimeMs": 0,
                "memory_trace": [],
            }

        workspace = tempfile.mkdtemp(prefix="codenexus-")
        try:
            if hasattr(os, "chown"):
                os.chown(workspace, -1, SANDBOX_UID)
            os.chmod(workspace, 0o770)

            if files is not None:
                entry_rel = validate_and_write_workspace_files(workspace, files, entry_file, "sql")
                sql_file = os.path.join(workspace, *entry_rel.split("/"))
                with open(sql_file, "r", encoding="utf-8") as fh:
                    sql_text = fh.read()
            else:
                sql_text = code_str or ""
                sql_file = write_source(workspace, "query.sql", sql_text)

            is_cleanup = bool(SQL_CLEANUP_KEYWORD_REGEX.search(sql_text))
            used_bytes, rel_count = _get_schema_quota_usage(sandbox_schema)
            if not is_cleanup and (used_bytes > SANDBOX_SQL_MAX_BYTES or rel_count > SANDBOX_SQL_MAX_RELATIONS):
                return _empty_result(
                    "ERROR",
                    "Has superado la cuota de tu esquema SQL aislado (máximo 5 MiB o 12 relaciones). Elimina objetos o reinicia el esquema.",
                )

            process = run_limited(
                [
                    "psql",
                    "-h", SANDBOX_DB_HOST,
                    "-p", str(SANDBOX_DB_PORT),
                    "-U", sandbox_schema,
                    "-d", SANDBOX_DB_NAME,
                    "-X",
                    "--csv",
                    "-v", "ON_ERROR_STOP=1",
                    "-f", sql_file,
                ],
                timeout=timeout_seconds,
                cwd=workspace,
                extra_env={"PGPASSWORD": role_password},
            )
            result["stdout"] = process.stdout
            result["stderr"] = process.stderr
            if process.returncode != 0:
                result["status"] = "ERROR"
                return result

            post_bytes, post_count = _get_schema_quota_usage(sandbox_schema)
            if post_bytes > SANDBOX_SQL_MAX_BYTES or post_count > SANDBOX_SQL_MAX_RELATIONS:
                return _empty_result(
                    "ERROR",
                    "La operación excedió la cuota permitida del sandbox SQL (máximo 5 MiB o 12 relaciones).",
                )
            return result
        finally:
            shutil.rmtree(workspace, ignore_errors=True)
    except ValueError as exc:
        return _empty_result("ERROR", str(exc))
    except FileNotFoundError:
        return _empty_result("ERROR", "Error: 'psql' no encontrado en el contenedor.")
    except subprocess.TimeoutExpired:
        return _empty_result("TIMEOUT", "SQL query timed out.")
    except Exception:
        return _empty_result("ERROR", traceback.format_exc())


def execute_sql(
    code_str,
    timeout_seconds=10,
    files=None,
    entry_file=None,
    sql_scope=None,
    sandbox_schema=None,
    sandbox_action=None,
):
    if sql_scope == "sandbox":
        return _execute_sql_sandbox(
            code_str,
            timeout_seconds,
            files,
            entry_file,
            sandbox_schema,
            sandbox_action,
        )

    result = _empty_result()
    try:
        pagila_url = f"postgresql://codenexus_reader:codenexus_reader@{SANDBOX_DB_HOST}:{SANDBOX_DB_PORT}/pagila"
        if files is not None:
            workspace = tempfile.mkdtemp(prefix="codenexus-")
            try:
                if hasattr(os, "chown"):
                    os.chown(workspace, -1, SANDBOX_UID)
                os.chmod(workspace, 0o770)
                entry_rel = validate_and_write_workspace_files(workspace, files, entry_file, "sql")
                sql_file = os.path.join(workspace, *entry_rel.split("/"))
                process = run_limited(
                    ["psql", pagila_url, "--csv", "-v", "ON_ERROR_STOP=1", "-f", sql_file],
                    timeout=timeout_seconds,
                    cwd=workspace,
                )
            finally:
                shutil.rmtree(workspace, ignore_errors=True)
        else:
            process = run_limited(
                ["psql", pagila_url, "--csv", "-c", code_str],
                timeout=timeout_seconds,
            )
        result["stdout"] = process.stdout
        result["stderr"] = process.stderr
        if process.returncode != 0:
            result["status"] = "ERROR"
    except ValueError as exc:
        result["status"], result["stderr"] = "ERROR", str(exc)
    except FileNotFoundError:
        result["status"], result["stderr"] = "ERROR", "Error: 'psql' no encontrado en el contenedor."
    except subprocess.TimeoutExpired:
        result["status"], result["stderr"] = "TIMEOUT", "SQL query timed out."
    except Exception:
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

    code = request_data.get("code")
    files = request_data.get("files")
    entry_file = request_data.get("entryFile")
    http_probe = request_data.get("httpProbe")
    sql_scope = request_data.get("sqlScope")
    sandbox_schema = request_data.get("sandboxSchema")
    sandbox_action = request_data.get("sandboxAction")

    executors = {
        "python": execute_code,
        "python-cientifico": execute_python_scientific,
        "javascript": execute_javascript,
        "express-node": execute_express_node,
        "ciberseguridad-ctf": execute_ciberseguridad_ctf,
        "typescript": execute_typescript,
        "java": execute_java,
        "c": execute_c,
        "cpp": execute_cpp,
        "rust": execute_rust,
        "go": execute_go,
        "sql": execute_sql,
    }

    is_sql_reset = lang == "sql" and sql_scope == "sandbox" and sandbox_action == "reset"
    has_valid_code = isinstance(code, str) and len(code) <= SANDBOX_MAX_FILE_CHARS

    if not isinstance(lang, str) or lang not in executors or (files is None and not is_sql_reset and not has_valid_code):
        execution_result = _empty_result("ERROR", "El lenguaje o el tamaño del código no está permitido.")
    else:
        try:
            normalized_code = code if isinstance(code, str) else ""
            kwargs = {}
            if files is not None:
                kwargs["files"] = files
                kwargs["entry_file"] = entry_file
            if lang == "express-node":
                kwargs["timeout_seconds"] = 20
            elif lang == "ciberseguridad-ctf":
                kwargs["timeout_seconds"] = 12
            if lang == "ciberseguridad-ctf" and http_probe is not None:
                execution_result = execute_ctf_http_probe(normalized_code, timeout_seconds=10, files=files, entry_file=entry_file, http_probe=http_probe)
            else:
                if lang == "sql":
                    kwargs["sql_scope"] = sql_scope
                    kwargs["sandbox_schema"] = sandbox_schema
                    kwargs["sandbox_action"] = sandbox_action
                execution_result = executors[lang](normalized_code, **kwargs)
        except Exception:
            execution_result = _empty_result("ERROR", "El worker no pudo completar la ejecución.")

    response_payload = json.dumps(execution_result)

    if props.reply_to:
        ch.basic_publish(
            exchange="",
            routing_key=props.reply_to,
            properties=pika.BasicProperties(correlation_id=props.correlation_id),
            body=response_payload,
        )
    ch.basic_ack(delivery_tag=method.delivery_tag)
    print(f"[*] Sent response: {execution_result['status']}")


def main():
    if not RABBITMQ_URL:
        raise RuntimeError("RABBITMQ_URL is required")
    if pika is None:
        raise RuntimeError("pika is required")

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
