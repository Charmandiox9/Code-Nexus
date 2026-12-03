import os
import base64
import importlib.util
import shutil
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import worker


class WorkerSandboxHelpersTest(unittest.TestCase):
    def test_express_alias_uses_javascript_executor_with_requested_timeout(self):
        with patch.object(worker, "execute_javascript", return_value={"status": "SUCCESS"}) as run:
            result = worker.execute_express_node("console.log('ok')", timeout_seconds=25, files=[{"path": "main.js", "content": "console.log('ok')"}], entry_file="main.js")
        self.assertEqual(result["status"], "SUCCESS")
        run.assert_called_once_with("console.log('ok')", timeout_seconds=25, files=[{"path": "main.js", "content": "console.log('ok')"}], entry_file="main.js", loopback_only=True)

    def test_express_uses_wasm_no_trap_handler_under_existing_memory_cap(self):
        completed = worker.subprocess.CompletedProcess([], 0, "ok", "")
        with patch.object(worker, "run_limited", return_value=completed) as run:
            worker.execute_express_node("console.log('ok')")
            worker.execute_javascript("console.log('ok')")
        calls = run.call_args_list
        self.assertEqual(calls[0].kwargs["address_space"], worker.DEFAULT_ADDRESS_SPACE)
        self.assertIn("--disable-wasm-trap-handler", calls[0].kwargs["extra_env"]["NODE_OPTIONS"])
        self.assertEqual(calls[1].kwargs["address_space"], worker.DEFAULT_ADDRESS_SPACE)

    def test_http_probe_rejects_urls_hosts_and_traversal(self):
        for probe in (
            {"method": "GET", "path": "https://example.com/"},
            {"method": "GET", "path": "//backend:3000/"},
            {"method": "GET", "path": "/", "host": "backend"},
            {"method": "GET", "path": "/%2e%2e/admin"},
        ):
            with self.subTest(probe=probe), self.assertRaises(ValueError):
                worker.validate_http_probe(probe)

    def test_http_probe_enforces_method_header_and_body_limits(self):
        with self.assertRaises(ValueError):
            worker.validate_http_probe({"method": "TRACE", "path": "/"})
        with self.assertRaises(ValueError):
            worker.validate_http_probe({"method": "GET", "path": "/", "headers": [{"name": "Host", "value": "localhost"}]})
        with self.assertRaises(ValueError):
            worker.validate_http_probe({"method": "POST", "path": "/", "body": "x" * 4097})

    def test_ctf_http_probe_stays_on_ephemeral_loopback_and_returns_bounded_response(self):
        source = '''from http.server import BaseHTTPRequestHandler, HTTPServer
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        body = b"offline"
        self.send_response(200)
        self.send_header("Content-Type", "text/plain")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def log_message(self, fmt, *args): pass
server = HTTPServer(("127.0.0.1", 0), Handler)
print(f"CNX_HTTP_PORT:{server.server_address[1]}", flush=True)
server.handle_request()
server.server_close()
'''
        result = worker.execute_ctf_http_probe(source, http_probe={"method": "GET", "path": "/health"})
        self.assertEqual(result["status"], "SUCCESS", result["stderr"])
        self.assertIn('"status": 200', result["stdout"])
        self.assertIn('"body": "offline"', result["stdout"])

    def test_ctf_python_executor_blocks_non_loopback_socket_connects(self):
        result = worker.execute_ciberseguridad_ctf(
            'import socket\ns = socket.socket()\ns.connect(("203.0.113.7", 80))\n'
        )
        self.assertEqual(result["status"], "ERROR")
        self.assertIn("loopback", result["stderr"])

    def test_ctf_worker_alias_exists_for_isolated_python(self):
        self.assertTrue(callable(worker.execute_ciberseguridad_ctf))
        self.assertEqual(worker.DEFAULT_ENTRY_FILES["express-node"], "main.js")
        self.assertIn(".js", worker.LANGUAGE_ENTRY_EXTENSIONS["express-node"])

    def test_validate_sandbox_path_accepts_valid_paths(self):
        for rel_path in (
            "main.py",
            "src/utils/math_1.py",
            "com/app/Runner.java",
            "include/calc.hpp",
            "queries/01_init.sql",
            "data.json",
        ):
            self.assertEqual(worker.validate_sandbox_path(rel_path), rel_path)

    def test_validate_sandbox_path_rejects_traversal_and_unsafe_paths(self):
        invalid_paths = [
            "",
            None,
            ".",
            "..",
            "../secret.py",
            "src/../../secret.py",
            "/abs/main.py",
            "a\\b.py",
            "a//b.py",
            ".env",
            ".git",
            "src/.env",
            "main.py\x00.txt",
            "src/",
            "run.sh",
            "payload.exe",
            "a" * 118 + ".py",  # 121 chars > 120
        ]
        for bad in invalid_paths:
            with self.subTest(path=bad):
                with self.assertRaises(ValueError):
                    worker.validate_sandbox_path(bad)

    def test_validate_and_write_workspace_files_success(self):
        with tempfile.TemporaryDirectory() as workspace:
            files = [
                {"path": "main.py", "content": "from pkg.helper import greet\nprint(greet())\n"},
                {"path": "pkg/helper.py", "content": "def greet():\n    return 'hola'\n"},
                {"path": "README.md", "content": "# Notes\nCompanion doc.\n"},
                {"path": "notes/sample.go", "content": "package main\nfunc main() {}\n"},
            ]
            entry = worker.validate_and_write_workspace_files(workspace, files, None, "python")
            self.assertEqual(entry, "main.py")

            ws_real = os.path.realpath(workspace)
            for item in files:
                target = os.path.realpath(os.path.join(ws_real, *item["path"].split("/")))
                self.assertTrue(target.startswith(ws_real + os.sep))
                with open(target, "r", encoding="utf-8") as fh:
                    self.assertEqual(fh.read(), item["content"])

    def test_validate_and_write_workspace_files_enforces_limits(self):
        with tempfile.TemporaryDirectory() as workspace:
            # Too many files (> 15)
            too_many = [{"path": f"f{i}.py", "content": "x = 1"} for i in range(16)]
            with self.assertRaises(ValueError):
                worker.validate_and_write_workspace_files(workspace, too_many, "f0.py", "python")

            # Single file > 20_000 chars
            too_long = [{"path": "main.py", "content": "a" * 20_001}]
            with self.assertRaises(ValueError):
                worker.validate_and_write_workspace_files(workspace, too_long, "main.py", "python")

            # Total UTF-8 bytes > 102_400 even when each file <= 20_000 chars
            # 6 files * 18_000 bytes = 108_000 bytes > 102_400
            too_heavy = [{"path": f"m{i}.py", "content": "a" * 18_000} for i in range(6)]
            with self.assertRaises(ValueError):
                worker.validate_and_write_workspace_files(workspace, too_heavy, "m0.py", "python")

            # Case-insensitive duplicate paths
            dups = [
                {"path": "src/Util.py", "content": "a = 1"},
                {"path": "src/util.py", "content": "a = 2"},
            ]
            with self.assertRaises(ValueError):
                worker.validate_and_write_workspace_files(workspace, dups, "src/Util.py", "python")

            # Disallowed extension
            bad_ext = [{"path": "script.sh", "content": "echo hi"}]
            with self.assertRaises(ValueError):
                worker.validate_and_write_workspace_files(workspace, bad_ext, "script.sh", "python")

    def test_java_main_class_from_entry(self):
        self.assertEqual(worker.java_main_class_from_entry("Main.java"), "Main")
        self.assertEqual(worker.java_main_class_from_entry("com/app/Runner.java"), "com.app.Runner")

        for bad in ("com/1bad/Runner.java", "Main.py", "../Main.java", "com/my-pkg/Runner.java"):
            with self.subTest(entry=bad):
                with self.assertRaises(ValueError):
                    worker.java_main_class_from_entry(bad)

    def test_is_valid_sandbox_schema(self):
        self.assertTrue(worker.is_valid_sandbox_schema("sbx_0123456789abcdef"))
        self.assertTrue(worker.is_valid_sandbox_schema("sbx_fedcba9876543210"))

        for bad in (
            None,
            "",
            "public",
            "sbx_0123456789ABCDEF",
            "sbx_0123456789abcde",
            "sbx_0123456789abcdef0",
            "sbx_0123456789abcdeg",
            "sbx_0123456789abcdef\n",
            "sbx_0123456789abcdef; DROP SCHEMA public;",
        ):
            with self.subTest(schema=bad):
                self.assertFalse(worker.is_valid_sandbox_schema(bad))

    def test_execute_code_multifile_and_singlefile(self):
        single = worker.execute_code("print('single_ok')")
        self.assertEqual(single["status"], "SUCCESS")
        self.assertIn("single_ok", single["stdout"])

        multi = worker.execute_code(
            "",
            files=[
                {"path": "pkg/math_ops.py", "content": "def add(a, b):\n    return a + b\n"},
                {"path": "app.py", "content": "from pkg.math_ops import add\nprint(add(20, 22))\n"},
            ],
            entry_file="app.py",
        )
        self.assertEqual(multi["status"], "SUCCESS")
        self.assertEqual(multi["stdout"].strip(), "42")

    @unittest.skipUnless(shutil.which("go"), "Go toolchain is installed in the sandbox image")
    def test_execute_go_singlefile_and_multifile(self):
        single = worker.execute_go(
            'package main\nimport "fmt"\nfunc main() { fmt.Println("go-single") }'
        )
        self.assertEqual(single["status"], "SUCCESS", single["stderr"])
        self.assertEqual(single["stdout"].strip(), "go-single")

        multi = worker.execute_go(
            "",
            files=[
                {
                    "path": "main.go",
                    "content": 'package main\nimport ("fmt"; "codenexus.local/sandbox/pkg/greeting")\nfunc main() { fmt.Println(greeting.Text()) }',
                },
                {"path": "helper.go", "content": "package main\nfunc localValue() int { return 42 }\n"},
                {"path": "pkg/greeting/greeting.go", "content": 'package greeting\nfunc Text() string { return "go-multifile" }\n'},
            ],
            entry_file="main.go",
        )
        self.assertEqual(multi["status"], "SUCCESS", multi["stderr"])
        self.assertEqual(multi["stdout"].strip(), "go-multifile")

        cgo = worker.execute_go(
            'package main\nimport "C"\nfunc main() {}'
        )
        self.assertEqual(cgo["status"], "ERROR")

        external = worker.execute_go(
            'package main\nimport "github.com/example/unavailable"\nfunc main() { _ = unavailable.Value }'
        )
        self.assertEqual(external["status"], "ERROR")
        self.assertTrue(external["stderr"])

    def test_collect_png_artifacts_caps_count_and_payload_size(self):
        png = b"\x89PNG\r\n\x1a\n" + b"fake-png-data"
        with tempfile.TemporaryDirectory() as workspace:
            for index in range(5):
                with open(os.path.join(workspace, f"plot-{index}.png"), "wb") as artifact:
                    artifact.write(png)
            artifacts = worker.collect_png_artifacts(workspace)
            self.assertEqual(len(artifacts), 4)
            self.assertTrue(all(item["mimeType"] == "image/png" for item in artifacts))
            self.assertEqual(base64.b64decode(artifacts[0]["dataBase64"]), png)

            with open(os.path.join(workspace, "too-large.png"), "wb") as artifact:
                artifact.write(b"\x89PNG\r\n\x1a\n" + b"x" * worker.MAX_RETURNED_ARTIFACT_BYTES)
            with self.assertRaisesRegex(ValueError, "512 KiB"):
                worker.collect_png_artifacts(workspace)

    def test_collect_png_artifacts_rejects_symlinks(self):
        with tempfile.TemporaryDirectory() as workspace, tempfile.TemporaryDirectory() as outside:
            outside_png = os.path.join(outside, "outside.png")
            with open(outside_png, "wb") as artifact:
                artifact.write(b"\x89PNG\r\n\x1a\nexternal")
            link_path = os.path.join(workspace, "linked.png")
            try:
                os.symlink(outside_png, link_path)
            except (OSError, NotImplementedError):
                self.skipTest("Symlink creation is unavailable on this host")
            with self.assertRaisesRegex(ValueError, "archivo regular"):
                worker.collect_png_artifacts(workspace)

    def test_mpl_config_dir_is_workspace_scoped_and_owned_by_sandbox_user(self):
        with tempfile.TemporaryDirectory() as workspace:
            operations = []
            with patch("worker.os.chown", create=True, side_effect=lambda *args: operations.append(("chown", *args))) as chown, patch(
                "worker.os.chmod", side_effect=lambda *args: operations.append(("chmod", *args))
            ) as chmod:
                config_dir = worker.create_mpl_config_dir(workspace)

            self.assertEqual(config_dir, os.path.join(workspace, ".mplconfig"))
            chmod.assert_called_once_with(config_dir, 0o700)
            self.assertEqual(
                operations,
                [
                    ("chmod", config_dir, 0o700),
                    ("chown", config_dir, worker.SANDBOX_UID, worker.SANDBOX_UID),
                ],
            )

    @unittest.skipUnless(
        all(importlib.util.find_spec(name) for name in ("numpy", "pandas", "scipy", "matplotlib")),
        "Scientific Python dependencies are installed in the sandbox image",
    )
    def test_execute_python_scientific_imports_and_collects_png(self):
        result = worker.execute_python_scientific(
            """
import numpy as np
import pandas as pd
from scipy import stats
import matplotlib.pyplot as plt

values = np.array([1.0, 2.0, 3.0])
frame = pd.DataFrame({"value": values})
print(f"mean={frame['value'].mean():.1f}; normal={stats.norm.cdf(0):.1f}")
fig, ax = plt.subplots()
ax.plot(values, values * 2)
fig.savefig("plots/science.png")
plt.close(fig)
"""
        )
        self.assertEqual(result["status"], "SUCCESS", result["stderr"])
        self.assertIn("mean=2.0; normal=0.5", result["stdout"])
        self.assertEqual(len(result["artifacts"]), 1)
        self.assertEqual(result["artifacts"][0]["filename"], "plots/science.png")
        self.assertEqual(result["artifacts"][0]["mimeType"], "image/png")
        self.assertTrue(base64.b64decode(result["artifacts"][0]["dataBase64"]).startswith(b"\x89PNG\r\n\x1a\n"))

    def test_run_limited_never_exposes_sandbox_runner_password(self):
        proc = worker.run_limited(
            [sys.executable, "-c", "import os; print(os.environ.get('SANDBOX_RUNNER_PASSWORD', 'MISSING'))"],
            timeout=5,
            extra_env={"SANDBOX_RUNNER_PASSWORD": "should-never-leak"},
        )
        self.assertEqual(proc.returncode, 0)
        self.assertEqual(proc.stdout.strip(), "MISSING")

    def test_derive_schema_password_and_sql_scope_validation(self):
        old_secret = worker.SANDBOX_RUNNER_PASSWORD
        try:
            worker.SANDBOX_RUNNER_PASSWORD = "a" * 64
            p1 = worker._derive_schema_password("sbx_0123456789abcdef")
            p2 = worker._derive_schema_password("sbx_0123456789abcdef")
            p3 = worker._derive_schema_password("sbx_fedcba9876543210")
            self.assertEqual(p1, p2)
            self.assertNotEqual(p1, p3)
            self.assertEqual(len(p1), 64)

            bad_schema = worker.execute_sql(
                "SELECT 1;",
                sql_scope="sandbox",
                sandbox_schema="public",
                sandbox_action="query",
            )
            self.assertEqual(bad_schema["status"], "ERROR")
        finally:
            worker.SANDBOX_RUNNER_PASSWORD = old_secret


if __name__ == "__main__":
    unittest.main()
