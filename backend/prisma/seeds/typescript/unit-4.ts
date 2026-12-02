import { buildTypescriptUnit } from './build-unit';
import type { UnitExerciseSpec, UnitLessonSpec, UnitQuestionSpec } from './build-unit';
import type { ExamPracticalTaskSeed } from '../types';

const lessons: UnitLessonSpec[] = [
  {
    title: 'Funciones genéricas `<T>` e inferencia automática de tipo en invocaciones',
    previousTitles: ['Conservar el tipo con una función genérica', 'Núcleo Polimórfico: Intro a Genéricos', 'Obtener un elemento con una función genérica', 'Descifra el Arreglo Multidimensional'],
    topic: 'funciones genéricas e inferencia del parámetro de tipo',
    theory: 'Un parámetro genérico como `<T>` conserva la relación entre los tipos de entrada y salida. El compilador suele inferir T desde los argumentos; el llamador puede especificarlo explícitamente cuando la inferencia no basta. Una función genérica es reusable sin recurrir a `any`.',
    template: 'function primero<T>(valores: readonly T[]): T | undefined { return valores[0]; }\nconst resultado = primero(__INPUT__);\nconsole.log(resultado ?? "vacio");',
    inputs: ['["rojo", "azul"]', '[4, 9]', '[] as number[]', '["TS"]'],
    outputs: ['rojo', '4', 'vacio', 'TS'],
    hint: 'Conserva T en el parámetro y en el retorno; usa `undefined` para representar una lista vacía.',
  },
  {
    title: 'Interfaces y clases genéricas (`Box<T>`, `Repositorio<T>`, parámetros por defecto `<T = string>`)',
    previousTitles: ['Describir un contenedor genérico', 'Rutinas Adaptables: Interfaces Genéricas', 'Crear una clase genérica', 'Contenedores Universales: Clases Genéricas'],
    topic: 'contenedores genéricos e interfaces con parámetros por defecto',
    theory: 'Una interfaz o clase genérica guarda un tipo de elemento y lo propaga a sus propiedades y métodos. Un valor predeterminado, como `<T = string>`, permite omitir el argumento de tipo cuando ese caso común es apropiado. El tipo de contenido sigue disponible al recuperar el dato.',
    template: 'class Caja<T = string> {\n  constructor(public valor: T) {}\n  obtener(): T { return this.valor; }\n}\nconst caja = new Caja(__INPUT__);\nconsole.log(caja.obtener());',
    inputs: ['"libro"', '12', '"cache"', 'true'],
    outputs: ['libro', '12', 'cache', 'true'],
    hint: 'Mantén el mismo T en la propiedad y en el método; el constructor permite inferirlo.',
  },
  {
    title: 'Restricciones con `extends` y contratos estructurales (`<T extends { id: string }>`)',
    previousTitles: ['Restringir un tipo genérico con extends', 'Límites Seguros: Restricciones Genéricas'],
    topic: 'restricciones genéricas y contratos estructurales',
    theory: 'Una restricción `T extends { id: string }` permite acceder a `id` porque todos los tipos aceptados deben cumplir ese contrato. TypeScript usa compatibilidad estructural: no exige una clase nominal específica, solo la forma requerida. Las propiedades adicionales se conservan en T.',
    template: 'function identificar<T extends { id: string }>(valor: T): string { return valor.id; }\nconsole.log(identificar(__INPUT__));',
    inputs: ['{ id: "A-1", activo: true }', '{ id: "B-2", nivel: 3 }', '{ id: "C-3", nombre: "Sol" }', '{ id: "D-4" }'],
    outputs: ['A-1', 'B-2', 'C-3', 'D-4'],
    hint: 'Restringe T al objeto mínimo que necesitas y conserva las propiedades específicas de cada entrada.',
  },
  {
    title: 'Operador `keyof`, acceso indexado seguro `<T, K extends keyof T>` y extracción de propiedades',
    previousTitles: ['Obtener claves con keyof', 'Examen Final: El Operador Keyof'],
    topic: '`keyof`, claves genéricas y acceso indexado',
    theory: '`keyof T` forma una unión con las claves conocidas de T. Al restringir `K extends keyof T`, una función acepta solo claves válidas y el acceso `objeto[clave]` conserva el tipo correspondiente. Evita usar una cadena libre que podría no existir en el objeto.',
    template: 'function leer<T, K extends keyof T>(objeto: T, clave: K): T[K] { return objeto[clave]; }\nconst perfil = __INPUT__;\nconsole.log(leer(perfil, "alias"));',
    inputs: ['{ alias: "Ada", nivel: 4 }', '{ alias: "Lin", nivel: 2 }', '{ alias: "Sol", nivel: 8 }', '{ alias: "Kim", nivel: 1 }'],
    outputs: ['Ada', 'Lin', 'Sol', 'Kim'],
    hint: 'Relaciona la clave K con las claves reales del objeto mediante `K extends keyof T`.',
  },
];

const ex = (title: string, prompt: string, hint: string, initialCode: string, expectedOutput: string, referenceSolution: string): UnitExerciseSpec => ({ title, prompt, hint, initialCode, expectedOutput, referenceSolution, mustNotContain: [': any'] });

lessons[0].exercises = [
  ex('Conservar tipo con identidad genérica', 'Completa identidad para devolver el mismo tipo recibido.', 'Usa el parámetro T tanto en entrada como salida.', 'function identidad____(valor: T): T { return valor; }\nconst n: number = identidad(12);\nconsole.log(n);', '12', 'function identidad<T>(valor: T): T { return valor; }\nconst n: number = identidad(12);\nconsole.log(n);'),
  ex('Inferir tipo en búsqueda genérica', 'Devuelve el primer elemento sin perder el tipo del arreglo.', 'El retorno debe ser T | undefined.', 'function primero<T>(xs: readonly T[]): ____ { return xs[0]; }\nconst nombre: string | undefined = primero(["Ada", "Lin"]);\nconsole.log(nombre ?? "vacio");', 'Ada', 'function primero<T>(xs: readonly T[]): T | undefined { return xs[0]; }\nconst nombre: string | undefined = primero(["Ada", "Lin"]);\nconsole.log(nombre ?? "vacio");'),
  ex('Reparar any por genérico', 'Haz que envolver conserve el tipo booleano del argumento.', 'No uses any; retorna T[].', 'function envolver(valor: any): any[] { return [valor]; }\nconst xs: boolean[] = envolver(false);\nconsole.log(xs[0]);', 'false', 'function envolver<T>(valor: T): T[] { return [valor]; }\nconst xs: boolean[] = envolver(false);\nconsole.log(xs[0]);'),
  ex('Inferencia explícita para arreglo vacío', 'Indica el tipo al llamar primero con un arreglo vacío.', 'La inferencia no puede deducir T de [].', 'function primero<T>(xs: readonly T[]): T | undefined { return xs[0]; }\nconst resultado = primero(____);\nconsole.log(resultado ?? "vacio");', 'vacio', 'function primero<T>(xs: readonly T[]): T | undefined { return xs[0]; }\nconst resultado = primero<number>([]);\nconsole.log(resultado ?? "vacio");'),
];

lessons[1].exercises = [
  ex('Caja genérica que conserva contenido', 'Completa Caja<T> para guardar y recuperar un string.', 'Usa T en el constructor y obtener.', 'class Caja<T> { constructor(public valor: T) {} obtener(): T { return this.valor; } }\nconsole.log(new Caja(____).obtener());', 'libro', 'class Caja<T> { constructor(public valor: T) {} obtener(): T { return this.valor; } }\nconsole.log(new Caja<string>("libro").obtener());'),
  ex('Repositorio tipado', 'Implementa guardar y leer el elemento genérico.', 'El campo privado debe ser T | undefined.', 'class Repositorio<T> { private dato: T | undefined; guardar(x: T): void { ____ } leer(): T | undefined { return ____; } }\nconst r = new Repositorio<number>(); r.guardar(42); console.log(r.leer());', '42', 'class Repositorio<T> { private dato: T | undefined; guardar(x: T): void { this.dato = x; } leer(): T | undefined { return this.dato; } }\nconst r = new Repositorio<number>(); r.guardar(42); console.log(r.leer());'),
  ex('Tipo genérico predeterminado', 'Permite construir Caja sin indicar tipo y recuperar una cadena.', 'Declara T = string.', 'class Caja<T = ____> { constructor(public valor: T) {} obtener(): T { return this.valor; } }\nconsole.log(new Caja("cache").obtener());', 'cache', 'class Caja<T = string> { constructor(public valor: T) {} obtener(): T { return this.valor; } }\nconsole.log(new Caja("cache").obtener());'),
  ex('Corregir contenedor que pierde tipo', 'Anota el genérico explícito al crear una bolsa vacía.', 'Sin valor constructor, el argumento <number> documenta T.', 'class Bolsa<T> { private items: T[] = []; meter(x: T): void { this.items.push(x); } }\nconst b = new Bolsa(); b.meter(7);\nconsole.log(b);', '7', 'class Bolsa<T> { private items: T[] = []; meter(x: T): void { this.items.push(x); } listar(): readonly T[] { return this.items; } }\nconst b = new Bolsa<number>(); b.meter(7);\nconsole.log(b.listar()[0]);'),
];

lessons[2].exercises = [
  ex('Restricción estructural por id', 'Completa identificar para aceptar cualquier objeto que tenga id string.', 'Restringe T con `{ id: string }`.', 'function identificar<T ____ { id: string }>(x: T): string { return x.id; }\nconsole.log(identificar({ id: "A-1", activo: true }));', 'A-1', 'function identificar<T extends { id: string }>(x: T): string { return x.id; }\nconsole.log(identificar({ id: "A-1", activo: true }));'),
  ex('Preservar campos extra', 'Devuelve el objeto completo marcado para conservar activo.', 'El retorno debe ser el mismo T.', 'function marcar<T extends { id: string }>(x: T): { id: string } { return { id: x.id }; }\nconst r = marcar({ id: "B-2", activo: true });\nconsole.log(r.id, r.activo);', 'B-2 true', 'function marcar<T extends { id: string }>(x: T): T { return x; }\nconst r = marcar({ id: "B-2", activo: true });\nconsole.log(r.id, r.activo);'),
  ex('Validar restricción de clave numérica', 'Restringe la función para recibir elementos con puntaje numérico.', 'Usa T extends { puntaje: number }.', 'function puntaje<T>(x: T): number { return x.puntaje; }\nconsole.log(puntaje({ puntaje: 8, alias: "Sol" }));', '8', 'function puntaje<T extends { puntaje: number }>(x: T): number { return x.puntaje; }\nconsole.log(puntaje({ puntaje: 8, alias: "Sol" }));'),
  ex('Garantizar estructura mínima de producto', 'Usa T restringido al contrato de sku y etiqueta sin perder costo.', 'Mantén el tipo concreto en el retorno.', 'function conservar<T>(x: T): T { return x; }\nconst p = conservar({ sku: "X1", etiqueta: "Cable", costo: 5 });\nconsole.log(p.sku, p.costo);', 'X1 5', 'function conservar<T extends { sku: string; etiqueta: string }>(x: T): T { return x; }\nconst p = conservar({ sku: "X1", etiqueta: "Cable", costo: 5 });\nconsole.log(p.sku, p.costo);'),
];

lessons[3].exercises = [
  ex('Obtener clave segura', 'Completa leer para aceptar solo claves presentes en el objeto.', 'K debe extender keyof T.', 'function leer<T, K>(obj: T, clave: K): T[K] { return obj[clave]; }\nconsole.log(leer({ alias: "Ada", nivel: 4 }, "alias"));', 'Ada', 'function leer<T, K extends keyof T>(obj: T, clave: K): T[K] { return obj[clave]; }\nconsole.log(leer({ alias: "Ada", nivel: 4 }, "alias"));'),
  ex('Tipo indexado específico', 'Usa keyof para que leer retorne el tipo exacto de la clave.', 'El retorno T[K] relaciona clave y valor.', 'function leer<T, K extends keyof T>(obj: T, clave: K): ____ { return obj[clave]; }\nconst ssl: boolean = leer({ puerto: 443, ssl: true }, "ssl");\nconsole.log(ssl);', 'true', 'function leer<T, K extends keyof T>(obj: T, clave: K): T[K] { return obj[clave]; }\nconst ssl: boolean = leer({ puerto: 443, ssl: true }, "ssl");\nconsole.log(ssl);'),
  ex('Corregir clave libre', 'Evita acceder con una cadena no validada por keyof.', 'Restringe clave al conjunto keyof T.', 'function valor<T>(obj: T, clave: string): unknown { return obj[clave]; }\nconsole.log(valor({ nombre: "Lin" }, "nombre"));', 'Lin', 'function valor<T, K extends keyof T>(obj: T, clave: K): T[K] { return obj[clave]; }\nconsole.log(valor({ nombre: "Lin" }, "nombre"));'),
  ex('Derivar clave de catálogo as const', 'Obtén la unión de claves de COLORES y tipa una función consulta.', 'Combina keyof con typeof.', 'const COLORES = { rojo: "#f00", azul: "#00f" } as const;\ntype Color = keyof COLORES;\nfunction hex(c: Color): string { return COLORES[c]; }\nconsole.log(hex("azul"));', '#00f', 'const COLORES = { rojo: "#f00", azul: "#00f" } as const;\ntype Color = keyof typeof COLORES;\nfunction hex(c: Color): string { return COLORES[c]; }\nconsole.log(hex("azul"));'),
];

const questions: UnitQuestionSpec[] = [
  { prompt: '¿Qué conserva un parámetro genérico T?', options: ['La relación entre tipos de entrada y salida', 'Solo valores string', 'Un valor en runtime', 'Una excepción'], correctIndex: 0, explanation: 'T permite expresar que el resultado conserva el tipo recibido.' },
  { prompt: '¿Qué hace `T = string` en un parámetro genérico?', options: ['Define un tipo predeterminado', 'Prohíbe strings', 'Convierte T en any', 'Obliga a pasar un argumento'], correctIndex: 0, explanation: 'El valor predeterminado se usa cuando no se especifica T.' },
  { prompt: '¿Qué garantiza `T extends { id: string }`?', options: ['Todo T tiene una propiedad id de tipo string', 'T solo puede tener una propiedad', 'T hereda una clase', 'id es opcional'], correctIndex: 0, explanation: 'La restricción garantiza la forma mínima requerida.' },
  { prompt: '¿Qué produce `keyof Perfil`?', options: ['Una unión con las claves de Perfil', 'Un arreglo de valores', 'Una instancia', 'El tipo de retorno de Perfil'], correctIndex: 0, explanation: 'keyof obtiene los nombres de propiedades disponibles.' },
  { prompt: '¿Qué expresa `T[K]`?', options: ['El tipo de la propiedad K de T', 'Una matriz de T', 'Una clave de texto cualquiera', 'Una clase abstracta'], correctIndex: 0, explanation: 'El acceso indexado obtiene el tipo asociado a esa clave.' },
  { prompt: '¿Qué significa que TypeScript sea estructural?', options: ['La compatibilidad depende de la forma del valor', 'Todos los tipos requieren una clase base', 'Los tipos se validan solo en runtime', 'Los nombres deben coincidir exactamente'], correctIndex: 0, explanation: 'La forma compatible satisface el contrato aunque el nombre difiera.' },
];

const examPracticalTasks: ExamPracticalTaskSeed[] = [
  { id: 'ts-u4-p1', title: 'Almacén genérico por clave', prompt: 'Implementa set y get sobre Map para conservar claves y valores tipados.', hint: 'Usa K extends string | number; obtener devuelve V | undefined.', initialCode: 'class Almacen<K extends string | number, V> {\n  private mapa = new Map<K, V>();\n  establecer(k: K, v: V): void { ____ }\n  obtener(k: K): V | undefined { return ____; }\n}\nconst c = new Almacen<"tema" | "idioma", string>(); c.establecer("tema", "oscuro");\nconsole.log(c.obtener("tema") ?? "default");', expectedOutput: 'oscuro', referenceSolution: 'class Almacen<K extends string | number, V> {\n  private mapa = new Map<K, V>();\n  establecer(k: K, v: V): void { this.mapa.set(k, v); }\n  obtener(k: K): V | undefined { return this.mapa.get(k); }\n}\nconst c = new Almacen<"tema" | "idioma", string>(); c.establecer("tema", "oscuro");\nconsole.log(c.obtener("tema") ?? "default");', mustContain: ['K extends string | number', 'new Map<K, V>()'], mustNotContain: [': any'] },
  { id: 'ts-u4-p2', title: 'Elemento máximo por clave numérica', prompt: 'Implementa mayorPor para devolver el elemento con mayor valor en la clave indicada.', hint: 'Restringe T a Record<K, number> y contempla arreglo vacío.', initialCode: 'function mayorPor<K extends string, T extends Record<K, number>>(items: readonly T[], clave: K): T | undefined {\n  if (!items.length) return undefined;\n  let max = items[0]!;\n  for (const x of items) if (____) max = x;\n  return max;\n}\nconst xs = [{ nombre: "srv-a", carga: 35 }, { nombre: "srv-b", carga: 82 }];\nconsole.log(mayorPor(xs, "carga")?.nombre ?? "vacio");', expectedOutput: 'srv-b', referenceSolution: 'function mayorPor<K extends string, T extends Record<K, number>>(items: readonly T[], clave: K): T | undefined {\n  if (!items.length) return undefined;\n  let max = items[0]!;\n  for (const x of items) if (x[clave] > max[clave]) max = x;\n  return max;\n}\nconst xs = [{ nombre: "srv-a", carga: 35 }, { nombre: "srv-b", carga: 82 }];\nconsole.log(mayorPor(xs, "carga")?.nombre ?? "vacio");', mustContain: ['T extends Record<K, number>', 'x[clave]'], mustNotContain: [': any'] },
  { id: 'ts-u4-p3', title: 'Lectura segura con keyof', prompt: 'Implementa leer para aceptar claves reales y conservar el tipo exacto T[K].', hint: 'Restringe K con keyof T.', initialCode: 'function leer<T, K>(obj: T, clave: K): unknown { return obj[clave]; }\nconst ssl: boolean = leer({ puerto: 443, ssl: true }, "ssl");\nconsole.log(ssl);', expectedOutput: 'true', referenceSolution: 'function leer<T, K extends keyof T>(obj: T, clave: K): T[K] { return obj[clave]; }\nconst ssl: boolean = leer({ puerto: 443, ssl: true }, "ssl");\nconsole.log(ssl);', mustContain: ['K extends keyof T', 'T[K]'], mustNotContain: [': any'] },
];

export const unit4 = buildTypescriptUnit({ number: 4, lessonXpRewards: [30, 30, 35, 35], examXpReward: 100, slug: 'genericos-ts', previousSlugs: ['quantum-generics'], title: 'Genéricos y restricciones de tipos', description: 'Crea abstracciones genéricas que conservan relaciones y restringen operaciones seguras.', lessons, questions, practicalCount: 3, examPracticalTasks });
