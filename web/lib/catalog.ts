export type Language = {
  slug: string;
  name: string;
  mark: string;
  color: string;
  summary: string;
};

export const languages: Language[] = [
  { slug: "python", name: "Python", mark: "Py", color: "#3776ab", summary: "Empieza con una sintaxis clara y resuelve problemas paso a paso." },
  { slug: "javascript", name: "JavaScript", mark: "JS", color: "#a57b00", summary: "Aprende el lenguaje que da vida a la web." },
  { slug: "typescript", name: "TypeScript", mark: "TS", color: "#3178c6", summary: "Escribe JavaScript con tipos que te ayudan a pensar." },
  { slug: "java", name: "Java", mark: "Jv", color: "#b45b32", summary: "Construye programas sólidos con clases y objetos." },
  { slug: "c", name: "C", mark: "C", color: "#566e9e", summary: "Entiende memoria, funciones y los fundamentos de bajo nivel." },
  { slug: "cpp", name: "C++", mark: "C+", color: "#435ca8", summary: "Combina control preciso con herramientas modernas." },
  { slug: "rust", name: "Rust", mark: "Rs", color: "#aa6038", summary: "Aprende seguridad de memoria desde el primer ejercicio." },
  { slug: "sql", name: "SQL", mark: "SQL", color: "#287f8b", summary: "Haz preguntas a los datos y encuentra respuestas." },
];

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
  };
  return summaries[slug] ?? "Learn programming through practical lessons.";
}
