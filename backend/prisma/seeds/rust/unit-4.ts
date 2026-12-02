import { LessonType } from '@prisma/client';
import type { SectionSeed, LessonSeed, LessonExerciseSeed, ExamTheoryQuestionSeed, ExamPracticalTaskSeed } from '../types';

type Task = [string, string, string, string, string];
function lesson(unit: number, n: number, title: string, xp: number, theory: string, tasks: Task[], previousTitles: string[] = []): LessonSeed {
  const exercises: LessonExerciseSeed[] = tasks.map(([name, prompt, hint, code, output], i) => ({
    id: `rust-u${unit}-l${n}-ex${i + 1}`, title: name, prompt, hint,
    initialCode: `// Reto ${i + 1}: ${prompt}\nfn main() {\n    println!("pendiente");\n}`,
    expectedOutput: output, referenceSolution: code,
  }));
  return {
    title, previousTitles, type: n === 1 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED, xpReward: xp,
    content: {
      context: `En esta lección practicarás ${title.toLowerCase()} con programas pequeños, reproducibles y compilables con rustc y la biblioteca estándar.`,
      theory: `${theory} Practica primero el caso habitual y después prueba una entrada vacía, ausente o repetida. Observa qué informa el compilador y qué valor produce cada rama; esta revisión ayuda a elegir operaciones seguras y a mantener una salida reproducible.`, comparison: 'Compara el resultado directo con la alternativa segura que hace explícitos los tipos, la propiedad de los datos y los posibles errores.',
      instructions: exercises[0].prompt, initialCode: exercises[0].initialCode, expectedOutput: exercises[0].expectedOutput,
      examples: tasks.slice(0, 2).map(([name, prompt, hint, code, output], i) => ({ id: `rust-u${unit}-l${n}-example-${i + 1}`, title: name, explanation: hint, code, expectedOutput: output })),
      exercises,
    },
  };
}
function question(id: string, prompt: string, correct: string, wrong: [string, string, string]): ExamTheoryQuestionSeed {
  const options = [...wrong, correct];
  const correctIndex = Number(id.replace(/\D/g, '').slice(-1)) % 4;
  const answer = options.pop()!; options.splice(correctIndex, 0, answer);
  return { id, prompt, options, correctIndex, explanation: 'La biblioteca estándar ofrece esta abstracción con reglas explícitas de ownership y tipos.' };
}
function exam(unit: number, title: string, questions: ExamTheoryQuestionSeed[], tasks: ExamPracticalTaskSeed[]): SectionSeed['exam'] {
  return { title: `Examen de la Unidad ${unit}: ${title}`, description: 'Evalúa los conceptos y resuelve los retos prácticos para desbloquear la unidad siguiente.', xpReward: 60, passingScore: 70, theoryQuestions: questions, practicalTasks: tasks };
}
function examTask(id: string, title: string, prompt: string, hint: string, code: string, output: string): ExamPracticalTaskSeed {
  return { id, title, prompt, hint, initialCode: 'fn main() {\n    // Implementa el reto\n}', expectedOutput: output, referenceSolution: code };
}

const u4Tasks: Task[][] = [
  [
    ['Crear y recorrer un vector', 'Guarda 3 y 5 en un Vec e imprime la suma.', 'Vec::new y push agregan elementos.', 'fn main() { let mut v = Vec::new(); v.push(3); v.push(5); println!("{}", v.iter().sum::<i32>()); }', '8'],
    ['Consultar una posición', 'Lee el segundo elemento con get y muestra 7 si no existe.', 'get devuelve Option<&T>.', 'fn main() { let v = vec![4, 7]; println!("{}", v.get(1).copied().unwrap_or(0)); }', '7'],
    ['Filtrar valores positivos', 'Conserva los positivos de una lista y muestra cuántos hay.', 'filter produce un iterador perezoso.', 'fn main() { let v = [-1, 2, 0, 4]; println!("{}", v.iter().filter(|&&n| n > 0).count()); }', '2'],
    ['Integrar un inventario', 'Suma los elementos del inventario y muestra el total.', 'La suma consume el iterador, no el vector.', 'fn main() { let inventario = vec![2, 4, 6]; let total: i32 = inventario.iter().sum(); println!("inventario={total}"); }', 'inventario=12'],
  ],
  [
    ['Crear una cadena propia', 'Construye una String y agrega un sufijo.', 'push_str recibe una referencia a str.', 'fn main() { let mut s = String::from("Rust"); s.push_str(" seguro"); println!("{s}"); }', 'Rust seguro'],
    ['Medir bytes UTF-8', 'Muestra los bytes de la cadena "sol".', 'len cuenta bytes UTF-8, no caracteres visibles.', 'fn main() { let s = String::from("sol"); println!("{}", s.len()); }', '3'],
    ['Unir texto con formato', 'Combina usuario y estado en un mensaje.', 'format! produce String sin imprimir.', 'fn main() { let usuario = "Ada"; let estado = "activa"; let s = format!("{usuario}: {estado}"); println!("{s}"); }', 'Ada: activa'],
    ['Recorrer caracteres', 'Cuenta los caracteres de "café".', 'chars recorre valores Unicode.', 'fn main() { let s = "café"; println!("{}", s.chars().count()); }', '4'],
  ],
  [
    ['Insertar en HashMap', 'Asocia "cpu" con 8 y consulta el valor.', 'insert guarda y get devuelve Option.', 'use std::collections::HashMap; fn main() { let mut m = HashMap::new(); m.insert("cpu", 8); println!("{}", m.get("cpu").unwrap()); }', '8'],
    ['Acumular conteos', 'Cuenta dos apariciones de "ok" en un mapa.', 'entry permite actualizar la entrada.', 'use std::collections::HashMap; fn main() { let mut m = HashMap::new(); *m.entry("ok").or_insert(0) += 1; *m.entry("ok").or_insert(0) += 1; println!("{}", m["ok"]); }', '2'],
    ['Ordenar claves para mostrar', 'Muestra las claves de un mapa en orden alfabético.', 'HashMap no garantiza el orden; ordenar las claves vuelve determinista la salida.', 'use std::collections::HashMap; fn main() { let m = HashMap::from([("b", 2), ("a", 1)]); let mut k: Vec<_> = m.keys().copied().collect(); k.sort(); println!("{} {}", k[0], k[1]); }', 'a b'],
    ['Resolver una clave ausente', 'Muestra 0 cuando no existe la clave "memoria".', 'unwrap_or gestiona la ausencia sin panic.', 'use std::collections::HashMap; fn main() { let m: HashMap<&str, i32> = HashMap::new(); println!("{}", m.get("memoria").copied().unwrap_or(0)); }', '0'],
  ],
  [
    ['Representar éxito y error', 'Devuelve Ok con el resultado de 20 entre 4.', 'Result separa éxito y error recuperable.', 'fn dividir(a: i32, b: i32) -> Result<i32, &\'static str> { if b == 0 { Err("cero") } else { Ok(a / b) } } fn main() { println!("{:?}", dividir(20, 4)); }', 'Ok(5)'],
    ['Propagar el error de parseo', 'Convierte "42" a entero mediante una función con ?.', '? retorna temprano si el parseo falla.', 'fn leer(s: &str) -> Result<i32, std::num::ParseIntError> { Ok(s.parse()?) } fn main() { println!("{}", leer("42").unwrap()); }', '42'],
    ['Combinar Option y Result', 'Convierte un valor opcional a texto o usa una reserva.', 'map transforma Some y unwrap_or cubre None.', 'fn main() { let n = Some(9); println!("{}", n.map(|x| x * 2).unwrap_or(0)); }', '18'],
    ['Manejar el caso límite', 'La división debe informar el divisor cero sin hacer panic.', 'El tipo de retorno hace visible el fallo.', 'fn dividir(a: i32, b: i32) -> Result<i32, &\'static str> { if b == 0 { Err("divisor cero") } else { Ok(a / b) } } fn main() { println!("{}", dividir(3, 0).unwrap_err()); }', 'divisor cero'],
  ],
  [
    ['Ordenar con BTreeMap', 'Guarda dos pares y muestra primero la clave ordenada.', 'BTreeMap itera en orden de clave.', 'use std::collections::BTreeMap; fn main() { let mut m = BTreeMap::new(); m.insert(2, "b"); m.insert(1, "a"); println!("{}", m.keys().next().unwrap()); }', '1'],
    ['Eliminar duplicados con HashSet', 'Inserta el mismo elemento dos veces y muestra el tamaño.', 'HashSet conserva solo valores únicos.', 'use std::collections::HashSet; fn main() { let mut s = HashSet::new(); s.insert("a"); s.insert("a"); println!("{}", s.len()); }', '1'],
    ['Obtener mínimo con BTreeSet', 'Inserta 8 y 3 y muestra el menor.', 'BTreeSet mantiene valores ordenados.', 'use std::collections::BTreeSet; fn main() { let s = BTreeSet::from([8, 3]); println!("{}", s.first().unwrap()); }', '3'],
    ['Procesar una cola VecDeque', 'Agrega dos trabajos y atiende el primero.', 'push_back encola y pop_front atiende FIFO.', 'use std::collections::VecDeque; fn main() { let mut q = VecDeque::new(); q.push_back("A"); q.push_back("B"); println!("{}", q.pop_front().unwrap()); }', 'A'],
  ],
  [
    ['Escribir y leer un archivo', 'Guarda texto en un archivo temporal y vuelve a leerlo.', 'std::fs usa rutas relativas al workspace de ejecución.', 'fn main() { std::fs::write("datos.txt", "Rust").unwrap(); println!("{}", std::fs::read_to_string("datos.txt").unwrap()); }', 'Rust'],
    ['Leer líneas con BufReader', 'Cuenta las líneas de un archivo con BufReader.', 'BufRead::lines entrega cada línea como Result.', 'use std::io::{BufRead, BufReader}; fn main() { std::fs::write("lineas.txt", "uno\\ndos\\n").unwrap(); let f = std::fs::File::open("lineas.txt").unwrap(); println!("{}", BufReader::new(f).lines().count()); }', '2'],
    ['Anexar contenido', 'Escribe una línea y luego agrega otra al archivo.', 'OpenOptions configura el modo append.', 'use std::io::Write; fn main() { std::fs::write("log.txt", "inicio\\n").unwrap(); let mut f = std::fs::OpenOptions::new().append(true).open("log.txt").unwrap(); writeln!(f, "fin").unwrap(); println!("{}", std::fs::read_to_string("log.txt").unwrap().lines().count()); }', '2'],
    ['Tratar un archivo ausente', 'Muestra un mensaje si no se puede leer un archivo.', 'Result permite responder al error sin panic.', 'fn main() { let texto = std::fs::read_to_string("inexistente.txt").unwrap_or_else(|_| String::from("no disponible")); println!("{texto}"); }', 'no disponible'],
  ],
];

const titles = ['Vectores dinámicos', '`String` en profundidad', '`HashMap`: pares clave-valor', 'Manejo de errores: `Result<T, E>` y `?`', 'Colecciones ordenadas, conjuntos y colas: `BTreeMap`, `HashSet`, `BTreeSet` y `VecDeque`', 'Lectura y escritura de archivos con `std::fs` y `BufReader`'];
const theories = [
  'Vec<T> almacena una cantidad dinámica de elementos del mismo tipo. push agrega, get consulta de forma segura mediante Option e iter permite recorrer sin transferir ownership.',
  'String es una cadena UTF-8 propia y mutable; &str es una vista prestada. len cuenta bytes y chars recorre escalares Unicode, por lo que sus resultados pueden diferir.',
  'HashMap<K, V> relaciona claves y valores. La iteración no tiene orden garantizado; entry simplifica conteos y get representa la ausencia con Option.',
  'Result<T, E> representa éxito o error recuperable. match y el operador ? permiten tratar o propagar errores sin ocultarlos con panic.',
  'BTreeMap y BTreeSet mantienen orden; HashSet elimina duplicados sin orden estable. VecDeque permite operaciones eficientes en ambos extremos y modela una cola FIFO.',
  'std::fs lee y escribe rutas relativas. File y BufReader permiten recorrer archivos por líneas; toda operación de E/S devuelve Result y debe gestionarse.',
];
const legacy: string[][] = [[], [], [], ['Representar fallos con Result', 'Nodo ERRORS-21: Asimilación', 'Propagar errores con el operador ?', 'Nodo ERRORS-22: Asimilación', 'Distinguir éxito y error con match', 'Nodo ERRORS-23: Asimilación', 'Convertir texto y tratar el resultado', 'Nodo ERRORS-25: Asimilación', 'Combinar Result y Option', 'MISIÓN 8: Brecha del Centinela'], [], []];
const qs = [
  [['¿Qué tipo almacena una secuencia de longitud variable?', 'Vec<T>', 'HashMap<K, V>', 'Option<T>', 'Result<T, E>'], ['¿Qué devuelve get(index)?', 'Option<&T>', 'T siempre', 'Result<T, E>', 'Una copia obligatoria'], ['¿Qué cuenta String::len?', 'Bytes UTF-8', 'Grafemas visibles', 'Palabras', 'Líneas'], ['¿Qué ocurre con la iteración de HashMap?', 'No garantiza orden', 'Siempre ordena claves', 'Ordena por valor', 'Es aleatoria por llamada'], ['¿Qué representa Err en Result?', 'Un fallo recuperable', 'Un valor ausente', 'Un panic', 'Una referencia'], ['¿Qué estructura mantiene claves ordenadas?', 'BTreeMap', 'HashMap', 'VecDeque', 'HashSet'], ['¿Qué operación atiende una cola VecDeque?', 'pop_front', 'push_front', 'insert', 'sort'] ],
  [['¿Para qué sirve std::fs::read_to_string?', 'Leer un archivo como texto', 'Crear un hilo', 'Ordenar un mapa', 'Convertir bytes en HashMap'], ['¿Qué devuelve una operación de archivo?', 'Result', 'VecDeque', 'BTreeSet', 'String siempre'], ['¿Qué trait ofrece lines()?', 'BufRead', 'Display', 'Iterator<Item = u8> exclusivo', 'Write solamente'], ['¿Qué modo agrega datos al final?', 'append(true)', 'truncate(true)', 'read(true)', 'create_new(false)'], ['¿Qué estructura elimina duplicados?', 'HashSet', 'Vec', 'VecDeque', 'String'], ['¿Cómo se mantiene salida determinista desde HashMap?', 'Ordenar las claves', 'Confiar en el orden', 'Usar println del mapa', 'Cambiar el hasher'], ['¿Qué representa None al consultar un mapa?', 'La clave no está presente', 'La operación tuvo éxito', 'Un error de compilación', 'Un archivo vacío'] ],
];
const practicals: ExamPracticalTaskSeed[][] = [
  [examTask('rust-u4-task-1', 'Cola de trabajos', 'Procesa el primer elemento de una cola FIFO.', 'Usa VecDeque y pop_front.', 'use std::collections::VecDeque; fn main() { let mut q = VecDeque::from(["compilar", "probar"]); println!("{}", q.pop_front().unwrap()); }', 'compilar'), examTask('rust-u4-task-2', 'Archivo tolerante a fallos', 'Lee un archivo o muestra una reserva si no existe.', 'Usa read_to_string y unwrap_or.', 'fn main() { println!("{}", std::fs::read_to_string("falta.txt").unwrap_or(String::from("sin archivo"))); }', 'sin archivo'), examTask('rust-u4-task-3', 'Conteo de inventario', 'Cuenta valores positivos de un Vec.', 'Usa iter y filter.', 'fn main() { let v = [-2, 4, 0, 7]; println!("{}", v.iter().filter(|&&n| n > 0).count()); }', '2')],
  [examTask('rust-u4-task-4', 'Contador ordenado', 'Cuenta dos elementos con BTreeMap y muestra el total.', 'Usa entry para incrementar.', 'use std::collections::BTreeMap; fn main() { let mut m = BTreeMap::new(); *m.entry("ok").or_insert(0) += 1; *m.entry("ok").or_insert(0) += 1; println!("{}", m["ok"]); }', '2'), examTask('rust-u4-task-5', 'Guardar resumen', 'Escribe y lee un resumen en el workspace.', 'Combina fs::write y read_to_string.', 'fn main() { std::fs::write("resumen.txt", "3 tareas").unwrap(); println!("{}", std::fs::read_to_string("resumen.txt").unwrap()); }', '3 tareas'), examTask('rust-u4-task-6', 'Validar división', 'Devuelve un error visible al dividir por cero.', 'Devuelve Result.', 'fn main() { let r: Result<i32, &str> = Err("divisor cero"); println!("{}", r.unwrap_err()); }', 'divisor cero'), examTask('rust-u4-task-7', 'Colección sin duplicados', 'Inserta valores repetidos y muestra cuántos únicos quedan.', 'Usa HashSet.', 'use std::collections::HashSet; fn main() { let s = HashSet::from([2, 2, 5]); println!("{}", s.len()); }', '2')],
  ];

const questions = qs[0].map((v, i) => question(`rust-u4-q${i + 1}`, v[0], v[1], [v[2], v[3], v[4]]));
questions.push(...[
  question('rust-u4-q8', '¿Qué método agrega al final de VecDeque?', 'push_back', ['push_front', 'pop_front', 'remove']),
  question('rust-u4-q9', '¿Qué alternativa representa una clave ausente?', 'None', ['Err', 'panic!', 'Default obligatorio']),
]);
export const unit4: SectionSeed = {
  concept: { slug: 'colecciones-y-errores', previousSlugs: ['errors'], title: 'Colecciones y errores', description: 'Usa colecciones estándar, gestiona errores y trabaja con archivos.', orderIndex: 4 },
  lessons: titles.map((title, i) => lesson(4, i + 1, title, [30, 30, 35, 35, 35, 40][i], theories[i], u4Tasks[i], legacy[i])),
  exam: exam(4, 'Colecciones estándar y errores recuperables', questions, practicals[0]),
};
