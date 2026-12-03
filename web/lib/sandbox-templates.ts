export const SANDBOX_MAX_FILES = 15;
export const SANDBOX_MAX_FILE_CHARS = 20_000;
export const SANDBOX_MAX_TOTAL_BYTES = 102_400;

export const SANDBOX_ALLOWED_EXTENSIONS = [
  ".py",
  ".js",
  ".ts",
  ".java",
  ".c",
  ".h",
  ".cpp",
  ".hpp",
  ".rs",
  ".go",
  ".sql",
  ".json",
  ".md",
  ".txt",
  ".csv",
  ".html",
  ".css",
] as const;

export const SANDBOX_PATH_REGEX = /^[A-Za-z0-9][A-Za-z0-9._/-]*$/;

export type SandboxFile = {
  path: string;
  content: string;
};

export type SandboxSqlMode = "pagila" | "sandbox";

export type SandboxTemplate = {
  entryFile: string;
  files: SandboxFile[];
};

const EXECUTABLE_EXTENSIONS_BY_LANGUAGE: Record<string, readonly string[]> = {
  python: [".py"],
  "python-cientifico": [".py"],
  "ciberseguridad-ctf": [".py"],
  go: [".go"],
  javascript: [".js"],
  "express-node": [".js"],
  typescript: [".ts"],
  java: [".java"],
  c: [".c"],
  cpp: [".cpp"],
  rust: [".rs"],
  sql: [".sql"],
  html: [".html"],
  css: [".css"],
};

const ALLOWED_EXTENSION_SET = new Set<string>(SANDBOX_ALLOWED_EXTENSIONS);
const utf8Encoder = new TextEncoder();

export function getFileExtension(path: string): string {
  const slashIndex = path.lastIndexOf("/");
  const baseName = slashIndex >= 0 ? path.slice(slashIndex + 1) : path;
  const dotIndex = baseName.lastIndexOf(".");
  if (dotIndex <= 0) return "";
  return baseName.slice(dotIndex).toLowerCase();
}

export function executableExtensionsForLanguage(language: string): readonly string[] {
  return EXECUTABLE_EXTENSIONS_BY_LANGUAGE[language] ?? [];
}

export function isExecutableEntryFile(path: string, language: string): boolean {
  const ext = getFileExtension(path);
  return executableExtensionsForLanguage(language).includes(ext);
}

export type SandboxPathValidation =
  | { valid: true }
  | { valid: false; code: "PATH_INVALID"; message: string };

export function validateSandboxPath(path: string): SandboxPathValidation {
  if (typeof path !== "string" || path.length === 0 || path.length > 120) {
    return {
      valid: false,
      code: "PATH_INVALID",
      message: "La ruta del archivo debe tener entre 1 y 120 caracteres.",
    };
  }
  if (
    path.includes("\\") ||
    path.includes("//") ||
    path.includes("\0") ||
    path.startsWith("/") ||
    path.endsWith("/")
  ) {
    return {
      valid: false,
      code: "PATH_INVALID",
      message: "La ruta contiene separadores o caracteres no permitidos.",
    };
  }
  if (!SANDBOX_PATH_REGEX.test(path)) {
    return {
      valid: false,
      code: "PATH_INVALID",
      message: "Usa solo letras, números, guiones, guiones bajos, puntos y `/`.",
    };
  }
  const segments = path.split("/");
  for (const segment of segments) {
    if (!segment || segment === "." || segment === ".." || segment.startsWith(".")) {
      return {
        valid: false,
        code: "PATH_INVALID",
        message: "No se permiten rutas relativas (`.` / `..`) ni archivos ocultos.",
      };
    }
  }
  const ext = getFileExtension(path);
  if (!ALLOWED_EXTENSION_SET.has(ext)) {
    return {
      valid: false,
      code: "PATH_INVALID",
      message: `Extensión no permitida. Usa: ${SANDBOX_ALLOWED_EXTENSIONS.join(", ")}.`,
    };
  }
  return { valid: true };
}

export type SandboxFilesValidation =
  | { valid: true; files: SandboxFile[]; entryFile: string; totalBytes: number }
  | {
      valid: false;
      code: "FILE_LIMIT" | "PATH_INVALID" | "BINARY_CONTENT" | "DUPLICATE_FILE" | "ENTRY_INVALID";
      message: string;
    };

export function validateSandboxFiles(
  files: unknown,
  entryFile: unknown,
  language: string,
): SandboxFilesValidation {
  if (!Array.isArray(files) || files.length === 0) {
    return {
      valid: false,
      code: "FILE_LIMIT",
      message: "Debes incluir al menos un archivo para ejecutar en el sandbox.",
    };
  }
  if (files.length > SANDBOX_MAX_FILES) {
    return {
      valid: false,
      code: "FILE_LIMIT",
      message: `Máximo ${SANDBOX_MAX_FILES} archivos por proyecto.`,
    };
  }

  const seenPaths = new Set<string>();
  const validatedFiles: SandboxFile[] = [];
  let totalBytes = 0;

  for (const rawFile of files) {
    if (!rawFile || typeof rawFile !== "object") {
      return {
        valid: false,
        code: "PATH_INVALID",
        message: "Cada archivo debe incluir ruta y contenido válidos.",
      };
    }
    const candidate = rawFile as { path?: unknown; content?: unknown };
    if (typeof candidate.path !== "string" || typeof candidate.content !== "string") {
      return {
        valid: false,
        code: "PATH_INVALID",
        message: "Cada archivo debe incluir ruta y contenido de texto.",
      };
    }

    const pathResult = validateSandboxPath(candidate.path);
    if (!pathResult.valid) return pathResult;

    const normalizedKey = candidate.path.toLowerCase();
    if (seenPaths.has(normalizedKey)) {
      return {
        valid: false,
        code: "DUPLICATE_FILE",
        message: `Ya existe un archivo con la ruta ${candidate.path}.`,
      };
    }
    seenPaths.add(normalizedKey);

    if (candidate.content.includes("\0")) {
      return {
        valid: false,
        code: "BINARY_CONTENT",
        message: `El archivo ${candidate.path} contiene bytes binarios o NUL y no puede importarse.`,
      };
    }
    if (candidate.content.length > SANDBOX_MAX_FILE_CHARS) {
      return {
        valid: false,
        code: "FILE_LIMIT",
        message: `El archivo ${candidate.path} supera el límite de ${SANDBOX_MAX_FILE_CHARS} caracteres.`,
      };
    }

    totalBytes += utf8Encoder.encode(candidate.content).length;
    if (totalBytes > SANDBOX_MAX_TOTAL_BYTES) {
      return {
        valid: false,
        code: "FILE_LIMIT",
        message: "El proyecto completo supera el límite de 100 KB.",
      };
    }

    validatedFiles.push({ path: candidate.path, content: candidate.content });
  }

  if (typeof entryFile !== "string" || !validatedFiles.some((file) => file.path === entryFile)) {
    return {
      valid: false,
      code: "ENTRY_INVALID",
      message: "El archivo de entrada debe existir dentro del proyecto.",
    };
  }
  if (!isExecutableEntryFile(entryFile, language)) {
    const allowed = executableExtensionsForLanguage(language).join(", ");
    return {
      valid: false,
      code: "ENTRY_INVALID",
      message: `El archivo de entrada para ${language} debe terminar en ${allowed}.`,
    };
  }

  return {
    valid: true,
    files: validatedFiles,
    entryFile,
    totalBytes,
  };
}

export function editorLanguageForFile(path: string, fallback: string): string {
  switch (getFileExtension(path)) {
    case ".html":
      return "html";
    case ".css":
      return "css";
    case ".py":
      return "python";
    case ".js":
    case ".json":
      return "javascript";
    case ".md":
    case ".txt":
    case ".csv":
      return "text";
    case ".go":
      return "go";
    case ".ts":
      return "typescript";
    case ".java":
      return "java";
    case ".c":
    case ".h":
      return "c";
    case ".cpp":
    case ".hpp":
      return "cpp";
    case ".rs":
      return "rust";
    case ".sql":
      return "sql";
    default:
      return fallback;
  }
}

export function getSandboxTemplate(
  language: string,
  sqlMode: SandboxSqlMode = "pagila",
): SandboxTemplate {
  switch (language) {
    case "ciberseguridad-ctf":
      return getSandboxTemplate("python", sqlMode);
    case "express-node":
      return {
        entryFile: "server.js",
        files: [
          {
            path: "server.js",
            content: [
              'const express = require("express");',
              'const registerRoutes = require("./routes");',
              "const app = express();",
              "registerRoutes(app);",
              'const server = app.listen(0, "127.0.0.1", () => {',
              '  console.log("Express sandbox ready");',
              "  server.close();",
              "});",
              "",
            ].join("\n"),
          },
          {
            path: "routes.js",
            content: [
              "module.exports = function registerRoutes(app) {",
              '  app.get("/health", (_req, res) => res.json({ status: "ok" }));',
              "};",
              "",
            ].join("\n"),
          },
        ],
      };
    case "html":
      return {
        entryFile: "index.html",
        files: [{
          path: "index.html",
          content: `<!doctype html>\n<html lang="es">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Mi página</title>\n</head>\n<body>\n  <header><h1>Mi primera página</h1></header>\n  <main><p>Estoy aprendiendo HTML semántico.</p><a href="#contenido">Leer más</a></main>\n</body>\n</html>\n`,
        }],
      };
    case "css":
      return {
        entryFile: "styles.css",
        files: [
          {
            path: "index.html",
            content: `<main class="card">\n  <p class="eyebrow">DISEÑO WEB</p>\n  <h1>Una idea clara</h1>\n  <p>Prueba tus estilos sobre este contenido de referencia.</p>\n  <button type="button">Explorar</button>\n</main>\n`,
          },
          {
            path: "styles.css",
            content: `:root { color-scheme: light; font-family: system-ui, sans-serif; }\nbody { margin: 0; padding: 2rem; background: #f4f1eb; }\n.card { max-width: 34rem; padding: 2rem; border-radius: 1rem; background: white; }\nbutton { min-height: 44px; padding-inline: 1rem; }\n`,
          },
        ],
      };
    case "python":
      return {
        entryFile: "main.py",
        files: [
          {
            path: "main.py",
            content: [
              "from helpers import format_greeting, summarize_scores",
              "",
              'name = "CodeNexus"',
              "scores = [84, 92, 78, 96]",
              "",
              "print(format_greeting(name))",
              "print(summarize_scores(scores))",
              "",
            ].join("\n"),
          },
          {
            path: "helpers.py",
            content: [
              "def format_greeting(name: str) -> str:",
              '    return f"Hola desde Python Sandbox, {name}!"',
              "",
              "def summarize_scores(values: list[int]) -> str:",
              "    average = sum(values) / len(values)",
              '    return f"Total: {len(values)} | Promedio: {average:.1f}"',
              "",
            ].join("\n"),
          },
        ],
      };
    case "python-cientifico":
      return getSandboxTemplate("python", sqlMode);
    case "go":
      return {
        entryFile: "main.go",
        files: [{
          path: "main.go",
          content: `package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Hola, Go")\n}\n`,
        }],
      };
    case "javascript":
      return {
        entryFile: "main.js",
        files: [
          {
            path: "main.js",
            content: [
              'const { formatBanner, average } = require("./utils");',
              "",
              "const metrics = [18, 24, 30, 12];",
              'console.log(formatBanner("JavaScript Sandbox"));',
              "console.log(`Promedio: ${average(metrics)}`);",
              "",
            ].join("\n"),
          },
          {
            path: "utils.js",
            content: [
              "function formatBanner(title) {",
              "  return `[${title}] Entorno multi-archivo listo`;",
              "}",
              "",
              "function average(numbers) {",
              "  const total = numbers.reduce((acc, value) => acc + value, 0);",
              "  return (total / numbers.length).toFixed(1);",
              "}",
              "",
              "module.exports = { formatBanner, average };",
              "",
            ].join("\n"),
          },
        ],
      };
    case "typescript":
      return {
        entryFile: "main.ts",
        files: [
          {
            path: "main.ts",
            content: [
              'import { TaskItem, summarizeTasks } from "./models";',
              "",
              "const tasks: TaskItem[] = [",
              '  { title: "Leer entrada", done: true },',
              '  { title: "Probar tipos", done: true },',
              '  { title: "Ejecutar sandbox", done: false },',
              "];",
              "",
              "console.log(summarizeTasks(tasks));",
              "",
            ].join("\n"),
          },
          {
            path: "models.ts",
            content: [
              "export interface TaskItem {",
              "  title: string;",
              "  done: boolean;",
              "}",
              "",
              "export function summarizeTasks(items: TaskItem[]): string {",
              "  const completed = items.filter((item) => item.done).length;",
              "  return `Tareas completadas: ${completed}/${items.length}`;",
              "}",
              "",
            ].join("\n"),
          },
        ],
      };
    case "java":
      return {
        entryFile: "Main.java",
        files: [
          {
            path: "Main.java",
            content: [
              "public class Main {",
              "    public static void main(String[] args) {",
              '        Greeter greeter = new Greeter("Java Sandbox");',
              '        System.out.println(greeter.greet("CodeNexus"));',
              '        System.out.println("Suma 1..5 = " + greeter.sumRange(1, 5));',
              "    }",
              "}",
              "",
            ].join("\n"),
          },
          {
            path: "Greeter.java",
            content: [
              "public class Greeter {",
              "    private final String context;",
              "",
              "    public Greeter(String context) {",
              "        this.context = context;",
              "    }",
              "",
              "    public String greet(String name) {",
              '        return "[" + context + "] Hola, " + name + "!";',
              "    }",
              "",
              "    public int sumRange(int start, int end) {",
              "        int total = 0;",
              "        for (int i = start; i <= end; i++) {",
              "            total += i;",
              "        }",
              "        return total;",
              "    }",
              "}",
              "",
            ].join("\n"),
          },
        ],
      };
    case "c":
      return {
        entryFile: "main.c",
        files: [
          {
            path: "main.c",
            content: [
              "#include <stdio.h>",
              '#include "math_utils.h"',
              "",
              "int main(void) {",
              "    int values[] = {4, 8, 15, 16, 23, 42};",
              "    int count = (int)(sizeof(values) / sizeof(values[0]));",
              "",
              '    printf("Suma: %d\\n", sum_array(values, count));',
              '    printf("Maximo: %d\\n", max_array(values, count));',
              "    return 0;",
              "}",
              "",
            ].join("\n"),
          },
          {
            path: "math_utils.h",
            content: [
              "#ifndef MATH_UTILS_H",
              "#define MATH_UTILS_H",
              "",
              "int sum_array(const int *values, int count);",
              "int max_array(const int *values, int count);",
              "",
              "#endif",
              "",
            ].join("\n"),
          },
          {
            path: "math_utils.c",
            content: [
              '#include "math_utils.h"',
              "",
              "int sum_array(const int *values, int count) {",
              "    int total = 0;",
              "    for (int i = 0; i < count; i++) {",
              "        total += values[i];",
              "    }",
              "    return total;",
              "}",
              "",
              "int max_array(const int *values, int count) {",
              "    int current = count > 0 ? values[0] : 0;",
              "    for (int i = 1; i < count; i++) {",
              "        if (values[i] > current) {",
              "            current = values[i];",
              "        }",
              "    }",
              "    return current;",
              "}",
              "",
            ].join("\n"),
          },
        ],
      };
    case "cpp":
      return {
        entryFile: "main.cpp",
        files: [
          {
            path: "main.cpp",
            content: [
              "#include <iostream>",
              "#include <vector>",
              '#include "stats.hpp"',
              "",
              "int main() {",
              "    std::vector<int> values = {10, 20, 35, 15};",
              '    std::cout << "Total: " << sum_values(values) << "\\n";',
              '    std::cout << "Promedio: " << average_value(values) << "\\n";',
              "    return 0;",
              "}",
              "",
            ].join("\n"),
          },
          {
            path: "stats.hpp",
            content: [
              "#ifndef STATS_HPP",
              "#define STATS_HPP",
              "",
              "#include <vector>",
              "",
              "int sum_values(const std::vector<int>& values);",
              "double average_value(const std::vector<int>& values);",
              "",
              "#endif",
              "",
            ].join("\n"),
          },
          {
            path: "stats.cpp",
            content: [
              '#include "stats.hpp"',
              "",
              "int sum_values(const std::vector<int>& values) {",
              "    int total = 0;",
              "    for (int v : values) {",
              "        total += v;",
              "    }",
              "    return total;",
              "}",
              "",
              "double average_value(const std::vector<int>& values) {",
              "    if (values.empty()) return 0.0;",
              "    return static_cast<double>(sum_values(values)) / static_cast<double>(values.size());",
              "}",
              "",
            ].join("\n"),
          },
        ],
      };
    case "rust":
      return {
        entryFile: "main.rs",
        files: [
          {
            path: "main.rs",
            content: [
              "mod calc;",
              "",
              "fn main() {",
              "    let values = [3, 6, 9, 12];",
              '    println!("Suma: {}", calc::sum(&values));',
              '    println!("Maximo: {}", calc::max_or_zero(&values));',
              "}",
              "",
            ].join("\n"),
          },
          {
            path: "calc.rs",
            content: [
              "pub fn sum(values: &[i32]) -> i32 {",
              "    values.iter().sum()",
              "}",
              "",
              "pub fn max_or_zero(values: &[i32]) -> i32 {",
              "    values.iter().copied().max().unwrap_or(0)",
              "}",
              "",
            ].join("\n"),
          },
        ],
      };
    case "sql":
      if (sqlMode === "sandbox") {
        return {
          entryFile: "mi_base.sql",
          files: [
            {
              path: "mi_base.sql",
              content: [
                "CREATE TABLE IF NOT EXISTS notas (",
                "  id SERIAL PRIMARY KEY,",
                "  titulo TEXT NOT NULL,",
                "  categoria TEXT NOT NULL,",
                "  completada BOOLEAN NOT NULL DEFAULT FALSE",
                ");",
                "",
                "INSERT INTO notas (titulo, categoria, completada)",
                "VALUES",
                "  ('Configurar tabla local', 'sql', TRUE),",
                "  ('Probar consulta filtrada', 'sql', FALSE);",
                "",
                "SELECT id, titulo, categoria, completada",
                "FROM notas",
                "ORDER BY id DESC",
                "LIMIT 10;",
                "",
              ].join("\n"),
            },
          ],
        };
      }
      return {
        entryFile: "consulta.sql",
        files: [
          {
            path: "consulta.sql",
            content: [
              "SELECT",
              "  a.actor_id,",
              "  a.first_name,",
              "  a.last_name,",
              "  COUNT(fa.film_id) AS total_films",
              "FROM actor a",
              "JOIN film_actor fa ON fa.actor_id = a.actor_id",
              "GROUP BY a.actor_id, a.first_name, a.last_name",
              "ORDER BY total_films DESC, a.actor_id ASC",
              "LIMIT 10;",
              "",
            ].join("\n"),
          },
        ],
      };
    default:
      return getSandboxTemplate("python", sqlMode);
  }
}
