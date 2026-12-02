import { buildTypescriptUnit } from './build-unit';
import type { UnitExerciseSpec, UnitLessonSpec, UnitQuestionSpec } from './build-unit';
import type { ExamPracticalTaskSeed } from '../types';

const lessons: UnitLessonSpec[] = [
  {
    title: '`Promise<T>`, `async`/`await` estricto y preservación del tipo de retorno resuelto',
    previousTitles: ['Anotar el valor de una promesa', 'Commits del Futuro: Promesas', 'Usar async y await', 'Sincronizando la Realidad: Async/Await', 'Tipar el resultado de una función async', 'Extracción de Datos: Peticiones (Fetches) Tipadas', 'Crear una función asíncrona tipada', 'Hackea el Mainframe', 'Obtener el tipo resuelto con Awaited', 'Extrayendo el Núcleo: Awaited'],
    topic: 'promesas tipadas, async/await y valor resuelto',
    theory: 'Una promesa `Promise<T>` representa un valor futuro de tipo T. Una función `async` devuelve una promesa, y `await` obtiene su valor resuelto manteniendo el tipo. `Awaited<T>` extrae estáticamente el tipo que resulta al esperar una promesa anidada.',
    template: 'async function cargar(): Promise<string> { return "estado:" + __INPUT__; }\nasync function main(): Promise<void> { console.log(await cargar()); }\nvoid main();',
    inputs: ['"listo"', '"activo"', '"pausado"', '"cerrado"'],
    outputs: ['estado:listo', 'estado:activo', 'estado:pausado', 'estado:cerrado'],
    hint: 'Anota `Promise<string>` en el retorno async y espera la promesa antes de mostrar el valor.',
  },
  {
    title: 'Tipado de errores en `catch (err: unknown)` y validación de datos externos',
    topic: 'errores desconocidos y validación de datos externos',
    theory: 'En modo estricto, un error capturado debe tratarse como `unknown`: no se puede leer `.message` hasta comprobar su forma. También los datos externos deben empezar como `unknown`; una función guard valida el contrato antes de usarlos.',
    template: 'function mensajeError(err: unknown): string {\n  return err instanceof Error ? err.message : "error desconocido";\n}\ntry { throw new Error(__INPUT__); } catch (err: unknown) { console.log(mensajeError(err)); }',
    inputs: ['"sin red"', '"timeout"', '"dato invalido"', '"fallo"'],
    outputs: ['sin red', 'timeout', 'dato invalido', 'fallo'],
    hint: 'Comprueba `err instanceof Error` antes de acceder a `message`.',
  },
  {
    title: 'Composición concurrente tipada (`Promise.all` con tuplas tipadas y `Promise.allSettled` con narrowing por `status`)',
    previousTitles: ['Coordinar tareas con Promise.all', 'Hackeo en Paralelo: Promise.all', 'Combinar genéricos y funciones asíncronas', 'Inicialización del Omni-Sistema'],
    topic: 'Promise.all y Promise.allSettled con resultados tipados',
    theory: '`Promise.all` conserva la posición y los tipos de una tupla de promesas y falla si una promesa rechaza. `Promise.allSettled` siempre devuelve resultados individuales; `status` discrimina entre fulfilled y rejected para acceder de forma segura a `value` o `reason`.',
    template: 'async function main(): Promise<void> {\n  const resultados = await Promise.all([Promise.resolve(__INPUT__), Promise.resolve("ok")] as const);\n  console.log(resultados[0] + " " + resultados[1]);\n}\nvoid main();',
    inputs: ['1', '2', '3', '4'],
    outputs: ['1 ok', '2 ok', '3 ok', '4 ok'],
    hint: 'Mantén la tupla con `as const` para que TypeScript conserve los tipos de cada posición.',
  },
  {
    title: 'Sistema de archivos tipado con `node:fs` y `fs/promises`',
    topic: 'lectura y escritura tipada de archivos relativos',
    theory: 'Los módulos `node:fs` y `node:fs/promises` ofrecen operaciones síncronas y asíncronas de archivos. Las rutas relativas se resuelven desde el directorio de trabajo aislado del sandbox. Lee y escribe solo archivos que crea el propio ejercicio, y maneja errores como `unknown` antes de consultar sus propiedades.',
    template: 'import { writeFile, readFile } from "node:fs/promises";\nasync function main(): Promise<void> {\n  const contenido: string = __INPUT__;\n  await writeFile("nota.txt", contenido, "utf8");\n  const lectura: string = await readFile("nota.txt", "utf8");\n  console.log(lectura.toUpperCase());\n}\nvoid main().catch((err: unknown) => { console.log(err instanceof Error ? err.message : "error desconocido"); });',
    inputs: ['"archivo listo"', '"TypeScript"', '"codenexus"', '"fs local"'],
    outputs: ['ARCHIVO LISTO', 'TYPESCRIPT', 'CODENEXUS', 'FS LOCAL'],
    hint: 'Usa `writeFile` y `readFile` de `node:fs/promises` con ruta relativa y codificación `utf8`.',
  },
];

const ex = (title: string, prompt: string, hint: string, initialCode: string, expectedOutput: string, referenceSolution: string, mustContain: string[] = []): UnitExerciseSpec => ({ title, prompt, hint, initialCode, expectedOutput, referenceSolution, mustContain });

lessons[0].exercises = [
  ex('Devolver una promesa tipada', 'Completa una función async que resuelva un nombre de servicio como Promise<string>.', 'La anotación de retorno de una función async incluye Promise.', 'async function nombre(): Promise<string> { return ____; }\nnombre().then((v) => console.log(v));', 'api', 'async function nombre(): Promise<string> { return "api"; }\nnombre().then((v) => console.log(v));', ['Promise<string>']),
  ex('Esperar el valor resuelto', 'Usa await dentro de main para imprimir el número que entrega obtenerTotal.', 'await espera el valor contenido en Promise<number>.', 'async function obtenerTotal(): Promise<number> { return 6; }\nasync function main(): Promise<void> { const total: number = ____; console.log(total * 2); }\nvoid main();', '12', 'async function obtenerTotal(): Promise<number> { return 6; }\nasync function main(): Promise<void> { const total: number = await obtenerTotal(); console.log(total * 2); }\nvoid main();', ['await obtenerTotal()']),
  ex('Extraer con Awaited', 'Declara un alias que obtenga el tipo resuelto de Promise<{ activo: boolean }>.', 'Awaited<T> elimina la capa Promise del tipo.', 'type Respuesta = ____;\nconst dato: Respuesta = { activo: true };\nconsole.log(dato.activo);', 'true', 'type Respuesta = Awaited<Promise<{ activo: boolean }>>;\nconst dato: Respuesta = { activo: true };\nconsole.log(dato.activo);', ['Awaited<Promise<']),
  ex('Integrar carga asíncrona', 'Combina el resultado Awaited de una función async con un retorno explícito Promise<void>.', 'La función async devuelve una promesa aunque su cuerpo use un valor resuelto.', 'async function leer(): Promise<string> { return "listo"; }\ntype Estado = Awaited<ReturnType<typeof leer>>;\nasync function main(): Promise<void> { const estado: Estado = await leer(); console.log("estado=" + ____); }\nvoid main();', 'estado=listo', 'async function leer(): Promise<string> { return "listo"; }\ntype Estado = Awaited<ReturnType<typeof leer>>;\nasync function main(): Promise<void> { const estado: Estado = await leer(); console.log("estado=" + estado); }\nvoid main();', ['Awaited<ReturnType', 'Promise<void>']),
];

lessons[1].exercises = [
  ex('Narrowing de un error capturado', 'Devuelve message solo si el valor desconocido capturado es una instancia Error.', 'Comprueba `instanceof Error` antes de leer message.', 'function mensaje(err: unknown): string { return ____; }\nconsole.log(mensaje(new Error("timeout")));', 'timeout', 'function mensaje(err: unknown): string { return err instanceof Error ? err.message : "desconocido"; }\nconsole.log(mensaje(new Error("timeout")));', ['err instanceof Error']),
  ex('Validar un objeto externo', 'Escribe un type guard que acepte un objeto con id numérico y rechace cualquier otro unknown.', 'Primero confirma object y no null; luego usa `in` y typeof.', 'type Usuario = { id: number };\nfunction esUsuario(v: unknown): v is Usuario { return typeof v === "object" && v !== null && "id" in v && ____; }\nconsole.log(esUsuario({ id: 8 }));', 'true', 'type Usuario = { id: number };\nfunction esUsuario(v: unknown): v is Usuario { return typeof v === "object" && v !== null && "id" in v && typeof v.id === "number"; }\nconsole.log(esUsuario({ id: 8 }));', ['v is Usuario', 'typeof v.id']),
  ex('Parsear JSON con resultado seguro', 'Interpreta JSON.parse como unknown y solo lee nombre después de validar su tipo.', 'El type guard debe estrechar el valor a { nombre: string }.', 'type Perfil = { nombre: string };\nfunction esPerfil(v: unknown): v is Perfil { return typeof v === "object" && v !== null && "nombre" in v && typeof v.nombre === "string"; }\nconst v: unknown = JSON.parse("{\\"nombre\\":\\"Ada\\"}");\nconsole.log(esPerfil(v) ? ____ : "INVALIDO");', 'Ada', 'type Perfil = { nombre: string };\nfunction esPerfil(v: unknown): v is Perfil { return typeof v === "object" && v !== null && "nombre" in v && typeof v.nombre === "string"; }\nconst v: unknown = JSON.parse("{\\"nombre\\":\\"Ada\\"}");\nconsole.log(esPerfil(v) ? v.nombre : "INVALIDO");', ['const v: unknown', 'v is Perfil']),
  ex('Manejar JSON inválido', 'Captura un error como unknown y devuelve un texto seguro para Error u otros valores.', 'No accedas a err.message hasta comprobar la instancia.', 'function parsear(s: string): string { try { JSON.parse(s); return "OK"; } catch (err: unknown) { return ____; } }\nconsole.log(parsear("{"));', 'ERROR', 'function parsear(s: string): string { try { JSON.parse(s); return "OK"; } catch (err: unknown) { return err instanceof Error ? "ERROR" : "ERROR"; } }\nconsole.log(parsear("{"));', ['catch (err: unknown)', 'instanceof Error']),
];

lessons[2].exercises = [
  ex('Conservar la tupla de Promise.all', 'Combina una promesa numérica y otra de texto y conserva sus posiciones al desestructurar.', 'Usa `as const` en el arreglo de promesas.', 'async function main(): Promise<void> { const [id, estado] = await Promise.all([Promise.resolve(7), Promise.resolve("ok")] as const); console.log(____ + " " + estado); }\nvoid main();', '7 ok', 'async function main(): Promise<void> { const [id, estado] = await Promise.all([Promise.resolve(7), Promise.resolve("ok")] as const); console.log(id + " " + estado); }\nvoid main();', ['Promise.all', 'as const']),
  ex('Unir resultados de tareas', 'Implementa una función async que reciba dos promesas numéricas y devuelva su suma.', 'Promise.all espera ambas y conserva el orden del arreglo.', 'async function sumar(a: Promise<number>, b: Promise<number>): Promise<number> { const [x, y] = await Promise.all([a, b] as const); return ____; }\nsumar(Promise.resolve(2), Promise.resolve(5)).then(console.log);', '7', 'async function sumar(a: Promise<number>, b: Promise<number>): Promise<number> { const [x, y] = await Promise.all([a, b] as const); return x + y; }\nsumar(Promise.resolve(2), Promise.resolve(5)).then(console.log);', ['Promise.all', 'Promise<number>']),
  ex('Narrowing de allSettled', 'Resume fulfilled y rejected sin asumir que todos los resultados fueron exitosos.', 'La etiqueta status permite acceder a value o reason.', 'async function main(): Promise<void> { const [r] = await Promise.allSettled([Promise.resolve(9)] as const); console.log(r.status === "fulfilled" ? ____ : "fallo"); }\nvoid main();', '9', 'async function main(): Promise<void> { const [r] = await Promise.allSettled([Promise.resolve(9)] as const); console.log(r.status === "fulfilled" ? String(r.value) : "fallo"); }\nvoid main();', ['Promise.allSettled', 'r.status']),
  ex('Auditar un lote parcialmente fallido', 'Mapea promesas con allSettled y devuelve el valor o un mensaje de error por cada resultado.', 'Usa status y estrecha reason como Error antes de leer message.', 'async function auditar(ps: Promise<number>[]): Promise<string[]> { const rs = await Promise.allSettled(ps); return rs.map((r) => r.status === "fulfilled" ? String(r.value) : r.reason instanceof Error ? r.reason.message : "error"); }\nauditar([Promise.resolve(3), Promise.reject(new Error("offline"))]).then((xs) => console.log(xs.join(____)));', '3,offline', 'async function auditar(ps: Promise<number>[]): Promise<string[]> { const rs = await Promise.allSettled(ps); return rs.map((r) => r.status === "fulfilled" ? String(r.value) : r.reason instanceof Error ? r.reason.message : "error"); }\nauditar([Promise.resolve(3), Promise.reject(new Error("offline"))]).then((xs) => console.log(xs.join(",")));', ['Promise.allSettled', 'r.status === "fulfilled"']),
];

lessons[3].exercises = [
  ex('Escribir un archivo UTF-8', 'Escribe texto en una ruta relativa con node:fs/promises y confirma cuántos caracteres guardaste.', 'writeFile acepta ruta, texto y codificación.', 'import { writeFile } from "node:fs/promises";\nasync function main(): Promise<void> { const texto = "hola"; await writeFile("salida.txt", ____, "utf8"); console.log(texto.length); }\nvoid main();', '4', 'import { writeFile } from "node:fs/promises";\nasync function main(): Promise<void> { const texto = "hola"; await writeFile("salida.txt", texto, "utf8"); console.log(texto.length); }\nvoid main();', ['node:fs/promises', 'writeFile']),
  ex('Leer el archivo creado', 'Escribe y luego lee el mismo archivo relativo, mostrando su contenido en mayúsculas.', 'readFile con utf8 devuelve string.', 'import { writeFile, readFile } from "node:fs/promises";\nasync function main(): Promise<void> { await writeFile("nota.txt", "datos", "utf8"); const s: string = await readFile("nota.txt", "utf8"); console.log(____); }\nvoid main();', 'DATOS', 'import { writeFile, readFile } from "node:fs/promises";\nasync function main(): Promise<void> { await writeFile("nota.txt", "datos", "utf8"); const s: string = await readFile("nota.txt", "utf8"); console.log(s.toUpperCase()); }\nvoid main();', ['readFile', '"utf8"']),
  ex('Contar líneas leídas', 'Persiste tres líneas, lee el contenido y calcula cuántas líneas contiene.', 'Divide por salto de línea después de leer el archivo.', 'import { writeFile, readFile } from "node:fs/promises";\nasync function main(): Promise<void> { await writeFile("lineas.txt", "a\\nb\\nc", "utf8"); const s = await readFile("lineas.txt", "utf8"); console.log(____); }\nvoid main();', '3', 'import { writeFile, readFile } from "node:fs/promises";\nasync function main(): Promise<void> { await writeFile("lineas.txt", "a\\nb\\nc", "utf8"); const s = await readFile("lineas.txt", "utf8"); console.log(s.split("\\n").length); }\nvoid main();', ['writeFile', 'readFile']),
  ex('Limpiar el archivo temporal', 'Después de escribir y leer un archivo, elimínalo con unlink y muestra el contenido leído.', 'Espera unlink para completar la operación dentro de main.', 'import { writeFile, readFile, unlink } from "node:fs/promises";\nasync function main(): Promise<void> { await writeFile("tmp.txt", "ok", "utf8"); const s = await readFile("tmp.txt", "utf8"); await unlink("tmp.txt"); console.log(____); }\nvoid main();', 'ok', 'import { writeFile, readFile, unlink } from "node:fs/promises";\nasync function main(): Promise<void> { await writeFile("tmp.txt", "ok", "utf8"); const s = await readFile("tmp.txt", "utf8"); await unlink("tmp.txt"); console.log(s); }\nvoid main();', ['node:fs/promises', 'unlink']),
];

const questions: UnitQuestionSpec[] = [
  { prompt: '¿Qué expresa `Promise<T>`?', options: ['Una operación futura que resuelve un T', 'Un arreglo de T', 'Un error de compilación', 'Un tipo que solo existe en JS'], correctIndex: 0, explanation: 'La promesa representa un valor que estará disponible posteriormente.' },
  { prompt: '¿Qué devuelve una función `async`?', options: ['Una Promise', 'Siempre void', 'Un tipo never', 'Un archivo'], correctIndex: 0, explanation: 'El resultado de una función async se envuelve en una promesa.' },
  { prompt: '¿Por qué `catch (err: unknown)` requiere narrowing?', options: ['No se conoce la forma del error', 'Todos los errores son strings', 'unknown es una clase', 'El compilador ya lo convirtió'], correctIndex: 0, explanation: 'unknown obliga a comprobar el valor antes de leer sus propiedades.' },
  { prompt: '¿Qué garantiza `Promise.all` respecto al orden?', options: ['Conserva el orden de la entrada', 'Ordena por tiempo de finalización', 'Devuelve solo el primero', 'No conserva tipos'], correctIndex: 0, explanation: 'Los resultados mantienen las posiciones de las promesas de entrada.' },
  { prompt: '¿Qué propiedad discrimina PromiseSettledResult?', options: ['status', 'kindof', 'error', 'thenable'], correctIndex: 0, explanation: 'status distingue fulfilled de rejected.' },
  { prompt: '¿Qué módulo importa operaciones basadas en promesas para archivos?', options: ['node:fs/promises', 'node:child_process', 'node:assert', 'node:events'], correctIndex: 0, explanation: 'node:fs/promises expone versiones asíncronas de operaciones de archivo.' },
  { prompt: '¿Qué significa usar `"utf8"` en readFile?', options: ['Solicita el contenido decodificado como texto', 'Convierte el archivo a JSON', 'Cambia el directorio', 'Hace la lectura síncrona'], correctIndex: 0, explanation: 'La codificación permite que readFile entregue una cadena.' },
];


const examPracticalTasks: ExamPracticalTaskSeed[] = [
  {
    id: 'ts-u6-p1', title: 'Cargador paralelo tipado',
    prompt: 'Implementa cargarPanel para combinar en paralelo un título y métricas, y conserva el tipo resuelto con Awaited.',
    hint: 'Usa Promise.all con la tupla de promesas y espera el resultado antes de imprimir.',
    initialCode: 'async function obtenerTitulo(): Promise<string> { return "Estado"; }\\nasync function obtenerMetricas(): Promise<{ activos: number }> { return { activos: 3 }; }\\nasync function cargarPanel() { return ____; }\\ntype PanelData = Awaited<ReturnType<typeof cargarPanel>>;\\nasync function main(): Promise<void> { const p: PanelData = await cargarPanel(); console.log(p.titulo + " " + p.metricas.activos); }\\nvoid main();',
    expectedOutput: 'Estado 3',
    referenceSolution: 'async function obtenerTitulo(): Promise<string> { return "Estado"; }\\nasync function obtenerMetricas(): Promise<{ activos: number }> { return { activos: 3 }; }\\nasync function cargarPanel() { const [titulo, metricas] = await Promise.all([obtenerTitulo(), obtenerMetricas()] as const); return { titulo, metricas }; }\\ntype PanelData = Awaited<ReturnType<typeof cargarPanel>>;\\nasync function main(): Promise<void> { const p: PanelData = await cargarPanel(); console.log(p.titulo + " " + p.metricas.activos); }\\nvoid main();',
    mustContain: ['Promise.all', 'Awaited<ReturnType'],
  },
  {
    id: 'ts-u6-p2', title: 'Decodificador seguro de evento',
    prompt: 'Parsea JSON como unknown, valida id y tipo y captura JSON inválido sin leer propiedades inseguras.',
    hint: 'Valida el objeto tras parsearlo; en catch estrecha el error con instanceof Error.',
    initialCode: 'type Evento = { id: number; tipo: "login" | "logout" };\\nfunction esEvento(v: unknown): v is Evento { return typeof v === "object" && v !== null && "id" in v && typeof v.id === "number" && "tipo" in v && (v.tipo === "login" || v.tipo === "logout"); }\\nfunction decodificar(json: string): string { try { const v: unknown = JSON.parse(json); return esEvento(v) ? "OK:" + v.id + ":" + v.tipo : ____; } catch (err: unknown) { return err instanceof Error ? "ERR:" + err.message : "ERR:desconocido"; } }\\nconsole.log(decodificar("{\\"id\\":4,\\"tipo\\":\\"login\\"}"));',
    expectedOutput: 'OK:4:login',
    referenceSolution: 'type Evento = { id: number; tipo: "login" | "logout" };\\nfunction esEvento(v: unknown): v is Evento { return typeof v === "object" && v !== null && "id" in v && typeof v.id === "number" && "tipo" in v && (v.tipo === "login" || v.tipo === "logout"); }\\nfunction decodificar(json: string): string { try { const v: unknown = JSON.parse(json); return esEvento(v) ? "OK:" + v.id + ":" + v.tipo : "ERR:esquema"; } catch (err: unknown) { return err instanceof Error ? "ERR:" + err.message : "ERR:desconocido"; } }\\nconsole.log(decodificar("{\\"id\\":4,\\"tipo\\":\\"login\\"}"));',
    mustContain: ['const v: unknown', 'err instanceof Error'],
  },
  {
    id: 'ts-u6-p3', title: 'Auditor tolerante a fallos',
    prompt: 'Usa Promise.allSettled para producir una línea por nodo, incluso si una promesa se rechaza.',
    hint: 'Inspecciona status y convierte reason a texto de forma segura.',
    initialCode: 'type Nodo = readonly [string, Promise<number>];\\nasync function auditar(nodos: readonly Nodo[]): Promise<string[]> { const res = await Promise.allSettled(nodos.map((n) => n[1])); return res.map((r, i) => ____); }\\nasync function main(): Promise<void> { console.log((await auditar([["api", Promise.resolve(200)], ["db", Promise.reject(new Error("timeout"))]])).join("\\n")); }\\nvoid main();',
    expectedOutput: 'api:OK(200)' + String.fromCharCode(10) + 'db:FALLO(timeout)',
    referenceSolution: 'type Nodo = readonly [string, Promise<number>];\\nasync function auditar(nodos: readonly Nodo[]): Promise<string[]> { const res = await Promise.allSettled(nodos.map((n) => n[1])); return res.map((r, i) => r.status === "fulfilled" ? nodos[i][0] + ":OK(" + r.value + ")" : nodos[i][0] + ":FALLO(" + (r.reason instanceof Error ? r.reason.message : String(r.reason)) + ")"); }\\nasync function main(): Promise<void> { console.log((await auditar([["api", Promise.resolve(200)], ["db", Promise.reject(new Error("timeout"))]])).join("\\n")); }\\nvoid main();',
    mustContain: ['Promise.allSettled', 'r.status === "fulfilled"'],
  },
  {
    id: 'ts-u6-p4', title: 'Persistir y contar lineas de una bitacora',
    prompt: 'Escribe lineas en un archivo relativo, leelas con utf8, elimina el archivo y devuelve la cantidad de lineas.',
    hint: 'Usa fs/promises y asegura que la función main espere la lectura y borrado.',
    initialCode: 'import { writeFile, readFile, unlink } from "node:fs/promises";\\nasync function escribirYContar(ruta: string, lineas: string[]): Promise<number> { await writeFile(ruta, lineas.join("\\n"), "utf8"); const txt = await readFile(ruta, "utf8"); await unlink(ruta); return ____; }\\nasync function main(): Promise<void> { console.log(await escribirYContar("bitacora.txt", ["uno", "dos", "tres"])); }\\nvoid main();',
    expectedOutput: '3',
    referenceSolution: 'import { writeFile, readFile, unlink } from "node:fs/promises";\\nasync function escribirYContar(ruta: string, lineas: string[]): Promise<number> { await writeFile(ruta, lineas.join("\\n"), "utf8"); const txt = await readFile(ruta, "utf8"); await unlink(ruta); return txt.length === 0 ? 0 : txt.split("\\n").length; }\\nasync function main(): Promise<void> { console.log(await escribirYContar("bitacora.txt", ["uno", "dos", "tres"])); }\\nvoid main();',
    mustContain: ['node:fs/promises', 'readFile', 'unlink'],
  },
];

const multilineCode = (code: string): string => code.replace(/\\n(?=(?:async |type |function |const |void |console\.log|import ))/g, '\n');
for (const task of examPracticalTasks) {
  task.initialCode = multilineCode(task.initialCode);
  task.referenceSolution = multilineCode(task.referenceSolution);
}

export const unit6 = buildTypescriptUnit({ number: 6, lessonXpRewards: [30, 35, 40, 40], examXpReward: 100, slug: 'asincronia-tipada-ts', previousSlugs: ['async-ops'], title: 'Asincronía y contratos externos', description: 'Coordina promesas tipadas, valida datos externos y trabaja con archivos en Node.', lessons, questions, examPracticalTasks });
