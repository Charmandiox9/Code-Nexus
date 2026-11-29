import type { Locale } from "./i18n";

const guides: Record<string, [string, string]> = {
  python: ["Lee cada expresión de derecha a izquierda en una asignación: primero se calcula el valor y luego se vincula al nombre. Comprueba la forma de ese valor antes de usarlo en otra línea.", "In an assignment, evaluate the expression first, then bind its result to the name. Check what kind of value you have before using it on the next line."],
  javascript: ["Distingue qué parte del programa calcula un valor y cuál lo muestra. La consola te permite hacer visible el resultado de una transformación antes de encadenarla con otras.", "Separate the expression that computes a value from the code that displays it. The console lets you inspect one transformation before chaining it with others."],
  typescript: ["Lee las anotaciones como un contrato: indican qué forma deben tener los datos. El compilador comprueba ese contrato; el programa sigue necesitando lógica para validar datos externos al ejecutarse.", "Read annotations as contracts for the shape of your data. The compiler checks those contracts; the running program still needs logic to validate external input."],
  java: ["Identifica la clase y el método que inicia la ejecución. Cuando el programa crece, piensa qué datos necesita cada método y qué resultado debe entregar a quien lo llama.", "Find the class and the method where execution begins. As the program grows, consider what data each method needs and what result it gives back to its caller."],
  c: ["Al leer el ejemplo, identifica el tipo de cada dato y dónde se almacena. Si recorres un arreglo, comprueba cuántos elementos tiene antes de acceder a una posición.", "Identify each value's type and where it is stored. When walking an array, check its length before accessing a position."],
  cpp: ["Fíjate en el tipo que representa cada dato. Por ejemplo, los contenedores de la biblioteca estándar gestionan el almacenamiento de sus elementos y ofrecen operaciones que pueden evitar cálculos manuales.", "Notice which type represents each piece of data. Standard library containers manage storage for their elements and provide operations that can replace manual calculations."],
  rust: ["Al seguir un valor por el programa, anota quién lo posee y dónde solo se necesita consultarlo. Esta distinción será importante al pasar valores o referencias entre funciones.", "As a value moves through a program, note who owns it and where it only needs to be read. This distinction matters when passing values or references between functions."],
  sql: ["Predice primero qué filas deben aparecer y qué columnas debe devolver la consulta. Si el ejercicio requiere un orden, escríbelo de forma explícita con `ORDER BY`.", "Predict which rows should appear and which columns the query should return. If the exercise requires an order, specify it explicitly with `ORDER BY`."],
};

export function lessonContext(slug: string, locale: Locale) {
  return guides[slug]?.[locale === "es" ? 0 : 1];
}
