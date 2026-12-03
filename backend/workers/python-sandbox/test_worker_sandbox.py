import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import worker


class WorkerSandboxHelpersTest(unittest.TestCase):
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
