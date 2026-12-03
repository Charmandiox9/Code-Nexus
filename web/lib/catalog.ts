export type LanguageCategory = "web" | "systems" | "data";

export type Language = {
  slug: string;
  name: string;
  color: string;
  accentDark: string;
  category: LanguageCategory;
  runtime: string;
  extension: string;
  summary: string;
};

export const languages: Language[] = [
  { slug: "python", name: "Python", color: "#2f6ea5", accentDark: "#5ca4e6", category: "data", runtime: "python3", extension: "py", summary: "Empieza con una sintaxis clara y resuelve problemas paso a paso." },
  { slug: "javascript", name: "JavaScript", color: "#a87600", accentDark: "#f5c542", category: "web", runtime: "node", extension: "js", summary: "Aprende el lenguaje que da vida a la web." },
  { slug: "typescript", name: "TypeScript", color: "#2968b3", accentDark: "#5ea1f2", category: "web", runtime: "tsc + node", extension: "ts", summary: "Escribe JavaScript con tipos que te ayudan a pensar." },
  { slug: "java", name: "Java", color: "#b94c24", accentDark: "#f07c51", category: "systems", runtime: "javac", extension: "java", summary: "Construye programas sólidos con clases y objetos." },
  { slug: "c", name: "C", color: "#4c6594", accentDark: "#82a0d9", category: "systems", runtime: "gcc", extension: "c", summary: "Entiende memoria, funciones y los fundamentos de bajo nivel." },
  { slug: "cpp", name: "C++", color: "#3e54a3", accentDark: "#7b93eb", category: "systems", runtime: "g++", extension: "cpp", summary: "Combina control preciso con herramientas modernas." },
  { slug: "rust", name: "Rust", color: "#d4440c", accentDark: "#ff7847", category: "systems", runtime: "rustc", extension: "rs", summary: "Aprende seguridad de memoria desde el primer ejercicio." },
  { slug: "sql", name: "SQL", color: "#1c7985", accentDark: "#43c1d1", category: "data", runtime: "psql", extension: "sql", summary: "Haz preguntas a los datos y encuentra respuestas." },
  { slug: "html", name: "HTML", color: "#c2410c", accentDark: "#fb923c", category: "web", runtime: "browser-dom", extension: "html", summary: "Estructura documentos accesibles con HTML semántico." },
  { slug: "css", name: "CSS", color: "#1d4ed8", accentDark: "#60a5fa", category: "web", runtime: "browser-css", extension: "css", summary: "Diseña interfaces adaptables con CSS moderno." },
  { slug: "go", name: "Go", color: "#007d9c", accentDark: "#38bdf8", category: "systems", runtime: "go", extension: "go", summary: "Construye software concurrente con tipado estático y una biblioteca estándar sencilla." },
  { slug: "python-cientifico", name: "Python Científico", color: "#2f6ea5", accentDark: "#5ca4e6", category: "data", runtime: "Python + NumPy/SciPy", extension: "py", summary: "Analiza datos, resuelve problemas numéricos y crea visualizaciones reproducibles." },
  { slug: "express-node", name: "Express y Node.js", color: "#3c5967", accentDark: "#8dc4d8", category: "web", runtime: "Node.js + Express", extension: "js", summary: "Construye APIs y servicios web pequeños con rutas, middleware y pruebas HTTP." },
  { slug: "ciberseguridad-ctf", name: "Ciberseguridad y Hacking Ético", color: "#137545", accentDark: "#39ff88", category: "systems", runtime: "Python aislado · labs CTF", extension: "py", summary: "Investiga pistas sintéticas y practica defensa en laboratorios seguros y controlados." },
];

// CTF labs are curricular activities and are intentionally unavailable in the free sandbox.
export const sandboxLanguages = languages.filter((language) => language.slug !== "ciberseguridad-ctf");

export function getLanguage(slug: string) {
  return languages.find((language) => language.slug === slug);
}

export function englishLanguageSummary(slug: string) {
  const summaries: Record<string, string> = {
    python: "Start with clear syntax and solve problems step by step.",
    javascript: "Learn the language that brings the web to life.",
    typescript: "Write JavaScript with types that help you think.",
    java: "Build reliable programs with classes and objects.",
    c: "Understand memory, functions, and low-level fundamentals.",
    cpp: "Combine precise control with modern tools.",
    rust: "Learn memory safety from your first exercise.",
    sql: "Ask questions of data and find answers.",
    html: "Structure accessible documents with semantic HTML.",
    css: "Design responsive interfaces with modern CSS.",
    go: "Build concurrent software with static typing and a straightforward standard library.",
    "python-cientifico": "Analyze data, solve numerical problems, and create reproducible visualizations.",
    "express-node": "Build small web APIs and services with routes, middleware, and HTTP tests.",
    "ciberseguridad-ctf": "Investigate synthetic clues and practice defense in safe, controlled labs.",
  };
  return summaries[slug] ?? "Learn programming through practical lessons.";
}

export function getLanguageCategoryLabel(category: LanguageCategory, locale: "es" | "en"): string {
  if (category === "web") return "Web";
  if (category === "systems") return locale === "es" ? "Sistemas" : "Systems";
  return locale === "es" ? "Datos" : "Data";
}
