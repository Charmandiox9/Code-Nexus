import type { Lesson } from "./backend";
import type { Locale } from "./i18n";
import { examples, exampleWalkthroughs } from "./language-examples";
import { localizeLesson } from "./lesson-localization";

type Bilingual = [string, string];
type Example = { id: string; title: string; explanation: string; code: string; expected?: string; previewHtml?: string | null };

const rustMethods: { id: string; title: Bilingual; explanation: Bilingual; code: string; expected: string }[] = [
  {
    id: "read-method",
    title: ["Leer una instancia con &self", "Read an instance with &self"],
    explanation: ["`&self` presta la instancia al método. Como solo se lee el campo, puedes volver a usar `jar` al terminar la llamada.", "`&self` borrows the instance. The method only reads a field, so you can still use `jar` after the call."],
    code: "struct Jar { coins: u32 }\n\nimpl Jar {\n    fn is_empty(&self) -> bool {\n        self.coins == 0\n    }\n}\n\nfn main() {\n    let jar = Jar { coins: 3 };\n    println!(\"Empty: {}\", jar.is_empty());\n    println!(\"Coins: {}\", jar.coins);\n}",
    expected: "Empty: false\nCoins: 3",
  },
  {
    id: "write-method",
    title: ["Cambiar un campo con &mut self", "Change a field with &mut self"],
    explanation: ["El método necesita un préstamo mutable porque actualiza `coins`. En `main`, la variable también debe declararse con `mut`.", "The method needs a mutable borrow because it updates `coins`. The binding in `main` must also be declared with `mut`."],
    code: "struct Jar { coins: u32 }\n\nimpl Jar {\n    fn deposit(&mut self, amount: u32) {\n        self.coins += amount;\n    }\n}\n\nfn main() {\n    let mut jar = Jar { coins: 2 };\n    jar.deposit(5);\n    println!(\"Coins: {}\", jar.coins);\n}",
    expected: "Coins: 7",
  },
  {
    id: "associated-function",
    title: ["Crear un valor con una función asociada", "Create a value with an associated function"],
    explanation: ["`empty` no recibe una instancia. Se llama con `Jar::empty()` y devuelve un valor nuevo, mientras que `jar.is_empty()` consulta un valor que ya existe.", "`empty` takes no receiver. Call `Jar::empty()` to create a value, and use `jar.is_empty()` to inspect an existing value."],
    code: "struct Jar { coins: u32 }\n\nimpl Jar {\n    fn empty() -> Self { Self { coins: 0 } }\n    fn is_empty(&self) -> bool { self.coins == 0 }\n}\n\nfn main() {\n    let jar = Jar::empty();\n    println!(\"Empty: {}\", jar.is_empty());\n}",
    expected: "Empty: true",
  },
];

export function getLessonExamples(slug: string, lesson: Lesson, unitLessons: Lesson[], locale: Locale): Example[] {
  if (lesson.content?.examples?.length) {
    return lesson.content.examples.map((ex) => ({
      id: ex.id,
      title: ex.title,
      explanation: ex.explanation,
      code: ex.code,
      expected: ex.expectedOutput,
      previewHtml: ex.previewHtml,
    }));
  }
  const language = slug as keyof typeof examples;
  const index = locale === "es" ? 0 : 1;
  if (slug === "rust" && lesson.title === "Definir métodos con impl") {
    return rustMethods.map((example) => ({
      ...example, title: example.title[index], explanation: example.explanation[index],
    }));
  }
  const demos = unitLessons.filter((candidate) =>
    candidate.id !== lesson.id && candidate.language?.slug === slug && candidate.type === "DEMO" &&
    candidate.content?.initialCode && candidate.content?.expectedOutput,
  ).sort((a, b) => a.orderIndex - b.orderIndex);
  if (demos.length) {
    return demos.map((source) => {
      const example = localizeLesson(locale, slug, source);
      return {
        id: example.id,
        title: example.title,
        code: example.content!.initialCode!,
        explanation: example.content?.theory ?? "",
        expected: example.content?.expectedOutput ?? undefined,
        previewHtml: example.content?.previewHtml,
      };
    });
  }
  const fallback = examples[language];
  return fallback ? [{
    id: "language-example",
    title: fallback.file,
    code: fallback.code,
    explanation: exampleWalkthroughs[language][index],
    expected: language === "sql" ? "name,points\nGrace,12" : fallback.output,
  }] : [];
}

export function getLessonNotes(slug: string, lesson: Lesson, locale: Locale) {
  if (slug !== "rust" || lesson.title !== "Definir métodos con impl") return null;
  return locale === "es" ? [
    "| Receptor | Cuándo elegirlo |",
    "| --- | --- |",
    "| `&self` | Consultar un campo y dejar la instancia disponible. |",
    "| `&mut self` | Modificar campos y devolver el control al llamador. |",
    "| `self` | Tomar propiedad de la instancia, por ejemplo para convertirla en otro valor. |",
    "",
    "> Usa el receptor menos restrictivo que cumpla el propósito del método. Si solo lees datos, elige `&self`.",
  ].join("\n") : [
    "| Receiver | When to choose it |",
    "| --- | --- |",
    "| `&self` | Read a field and leave the instance available. |",
    "| `&mut self` | Update fields before returning control to the caller. |",
    "| `self` | Take ownership, for example to convert the instance into another value. |",
    "",
    "> Choose the least restrictive receiver that fits the method. If you only read data, use `&self`.",
  ].join("\n");
}
