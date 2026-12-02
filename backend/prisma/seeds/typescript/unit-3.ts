import { buildTypescriptUnit } from './build-unit';
import type { UnitExerciseSpec, UnitLessonSpec, UnitQuestionSpec } from './build-unit';
import type { ExamPracticalTaskSeed } from '../types';

const lessons: UnitLessonSpec[] = [
  {
    title: 'Interfaces, propiedades opcionales/`readonly`, extensión y diferencias prácticas con `type`',
    previousTitles: ['Describir un objeto con una interfaz', 'Planos: Interfaces', 'Extender una interfaz', 'Mejoras Modulares: Extensión (Extending)', 'Describir un objeto con tipos', 'Arregla el Protocolo', 'Proteger una propiedad con readonly', 'Libros de Registro Inmutables: Solo Lectura (Readonly)'],
    topic: 'interfaces, propiedades readonly y extensión de contratos',
    theory: 'Una interfaz describe la forma pública de un objeto. `?` marca una propiedad opcional y `readonly` impide reasignarla en código TypeScript. Una interfaz puede extender otra para reutilizar propiedades. Los alias `type` también modelan objetos y además permiten uniones e intersecciones; la elección depende de la composición necesaria.',
    template: 'interface Base { readonly id: number; etiqueta?: string }\ninterface Registro extends Base { activo: boolean }\nconst registro: Registro = __INPUT__;\nconsole.log(registro.id + " " + (registro.etiqueta ?? "sin-etiqueta") + " " + registro.activo);',
    inputs: ['{ id: 1, etiqueta: "api", activo: true }', '{ id: 2, activo: false }', '{ id: 3, etiqueta: "worker", activo: true }', '{ id: 4, activo: true }'],
    outputs: ['1 api true', '2 sin-etiqueta false', '3 worker true', '4 sin-etiqueta true'],
    hint: 'Declara la interfaz base y extiéndela; resuelve la propiedad opcional con `??`.',
  },
  {
    title: 'Firmas de índice, `Record<K, V>` e interfaces para funciones y callbacks',
    topic: 'firmas de índice, Record y contratos de callback',
    theory: 'Una firma de índice declara el tipo de claves y valores dinámicos. `Record<K, V>` crea un objeto con claves de K y valores de V. Una firma de función expresa los argumentos y retorno que debe respetar una función asignada o recibida como callback.',
    template: 'type Estado = "listo" | "pausado";\ntype Contadores = Record<Estado, number>;\nconst datos: Contadores = __INPUT__;\nconst formato: (n: number) => string = (n) => "total=" + n;\nconsole.log(formato(datos.listo + datos.pausado));',
    inputs: ['{ listo: 2, pausado: 3 }', '{ listo: 0, pausado: 4 }', '{ listo: 7, pausado: 1 }', '{ listo: 5, pausado: 5 }'],
    outputs: ['total=5', 'total=4', 'total=8', 'total=10'],
    hint: 'Restringe las claves a la unión Estado y anota la firma del callback.',
  },
  {
    title: 'Clases en TypeScript: modificadores (`public`, `private`, `protected`, `readonly`) y constructor abreviado',
    previousTitles: ['Encapsular datos en una clase', 'Generadores de Escudos: Clases', 'Modelar una clase con una propiedad privada', 'Diseña el Ciber-Dron'],
    topic: 'encapsulación de clases y constructor abreviado',
    theory: 'Los modificadores controlan el acceso estático: `private` restringe el uso a la clase, `protected` permite subclases y `public` es el acceso por defecto. El constructor abreviado declara propiedades al anteponerles modificadores. `readonly` permite asignar durante la inicialización, pero evita cambios posteriores.',
    template: 'class Sensor {\n  constructor(private lectura: number, public readonly unidad: string) {}\n  leer(): string { return this.lectura + " " + this.unidad; }\n}\nconst sensor = new Sensor(__INPUT__, "C");\nconsole.log(sensor.leer());',
    inputs: ['23', '-4', '0', '18'],
    outputs: ['23 C', '-4 C', '0 C', '18 C'],
    hint: 'Declara los campos en los parámetros del constructor y expón una operación pública para leer el dato privado.',
  },
  {
    title: 'Clases abstractas, `implements` múltiple y polimorfismo verificado',
    topic: 'clases abstractas e implementación de múltiples interfaces',
    theory: 'Una clase abstracta puede compartir estado y métodos, además de exigir métodos abstractos. Una clase concreta puede implementar varias interfaces con `implements A, B`; debe cumplir todos sus miembros. El polimorfismo permite llamar a una operación común mediante la interfaz.',
    template: 'interface Nombrable { nombre(): string }\ninterface Medible { valor(): number }\nabstract class Base { constructor(protected id: number) {} }\nclass Medicion extends Base implements Nombrable, Medible {\n  nombre(): string { return "m-" + this.id; }\n  valor(): number { return this.id * 2; }\n}\nconst item: Nombrable & Medible = new Medicion(__INPUT__);\nconsole.log(item.nombre() + "=" + item.valor());',
    inputs: ['3', '0', '8', '11'],
    outputs: ['m-3=6', 'm-0=0', 'm-8=16', 'm-11=22'],
    hint: 'Implementa todos los métodos requeridos y consume el objeto a través de las interfaces.',
  },
  {
    title: 'Módulos (`import type` / `.d.ts`), `declare`, `namespace` y *declaration merging*',
    topic: 'declaraciones solo de tipos, namespaces y merging',
    theory: '`import type` y las interfaces desaparecen del JavaScript emitido. Un archivo `.d.ts` describe contratos de una biblioteca externa; `declare` informa de valores que existen fuera del archivo sin generarlos. Los namespaces agrupan nombres y las interfaces del mismo nombre pueden fusionar sus miembros. En un archivo único de práctica, el namespace permite demostrar agrupación sin dependencias externas.',
    template: 'namespace Catalogo {\n  export interface Ficha { id: number }\n  export interface Ficha { nombre: string }\n  export function etiqueta(ficha: Ficha): string { return ficha.id + ":" + ficha.nombre; }\n}\nconst ficha: Catalogo.Ficha = __INPUT__;\nconsole.log(Catalogo.etiqueta(ficha));',
    inputs: ['{ id: 1, nombre: "api" }', '{ id: 2, nombre: "db" }', '{ id: 3, nombre: "cache" }', '{ id: 4, nombre: "worker" }'],
    outputs: ['1:api', '2:db', '3:cache', '4:worker'],
    hint: 'Las declaraciones fusionadas aportan ambos campos al mismo contrato; el namespace crea un espacio de nombres en runtime.',
  },
];

const ex = (title: string, prompt: string, hint: string, initialCode: string, expectedOutput: string, referenceSolution: string): UnitExerciseSpec => ({ title, prompt, hint, initialCode, expectedOutput, referenceSolution, mustNotContain: [': any'] });

lessons[0].exercises = [
  ex('Interfaz mínima de cuenta', 'Define Cuenta con id numérico y muestra el alias.', 'Declara los dos campos usados.', 'interface Cuenta { ____ }\nconst c: Cuenta = { id: 7, alias: "Ada" };\nconsole.log(c.id, c.alias);', '7 Ada', 'interface Cuenta { id: number; alias: string }\nconst c: Cuenta = { id: 7, alias: "Ada" };\nconsole.log(c.id, c.alias);'),
  ex('Extender contrato con campo opcional readonly', 'Extiende BaseRegistro y conserva id inmutable y etiqueta opcional.', 'Usa `extends`, `readonly` y `?`.', 'interface BaseRegistro { id: number }\ninterface Registro ____ { readonly id: number; etiqueta____: string; }\nconst r: Registro = { id: 2 };\nconsole.log(r.etiqueta ?? "sin-etiqueta");', 'sin-etiqueta', 'interface BaseRegistro { id: number }\ninterface Registro extends BaseRegistro { readonly id: number; etiqueta?: string; }\nconst r: Registro = { id: 2 };\nconsole.log(r.etiqueta ?? "sin-etiqueta");'),
  ex('Reparar extensión incompatible', 'Mantén puerto numérico al extender Servidor y corrige el objeto literal.', 'Quita la redeclaración string.', 'interface Servidor { host: string; puerto: number }\ninterface Prod extends Servidor { puerto: string; dominio: string }\nconst p: Prod = { host: "10.0.0.5", puerto: "443", dominio: "app.nexus.dev" };\nconsole.log(`${p.dominio} -> ${p.host}:${p.puerto}`);', 'app.nexus.dev -> 10.0.0.5:443', 'interface Servidor { host: string; puerto: number }\ninterface Prod extends Servidor { dominio: string }\nconst p: Prod = { host: "10.0.0.5", puerto: 443, dominio: "app.nexus.dev" };\nconsole.log(`${p.dominio} -> ${p.host}:${p.puerto}`);'),
  ex('Ticket con unión literal e interfaz', 'Completa Prioridad y Ticket para imprimir la persona asignada o Sin asignar.', 'Usa unión literal y propiedad opcional.', 'type Prioridad = ____;\ninterface Ticket { readonly codigo: string; titulo: string; prioridad: Prioridad; asignadoA____: string }\nconst t: Ticket = { codigo: "T-4", titulo: "Falla", prioridad: "alta" };\nconsole.log(`${t.codigo} ${t.asignadoA ?? "Sin asignar"}`);', 'T-4 Sin asignar', 'type Prioridad = "baja" | "alta";\ninterface Ticket { readonly codigo: string; titulo: string; prioridad: Prioridad; asignadoA?: string }\nconst t: Ticket = { codigo: "T-4", titulo: "Falla", prioridad: "alta" };\nconsole.log(`${t.codigo} ${t.asignadoA ?? "Sin asignar"}`);'),
];

lessons[1].exercises = [
  ex('Catálogo exhaustivo con Record', 'Tipa tarifas para todos los niveles e imprime avanzado.', 'Record usa la unión como conjunto obligatorio de claves.', 'type Nivel = "basico" | "intermedio" | "avanzado";\nconst tarifas: ____ = { basico: 0, intermedio: 15, avanzado: 30 };\nconsole.log("Tarifa:", tarifas.avanzado);', 'Tarifa: 30', 'type Nivel = "basico" | "intermedio" | "avanzado";\nconst tarifas: Record<Nivel, number> = { basico: 0, intermedio: 15, avanzado: 30 };\nconsole.log("Tarifa:", tarifas.avanzado);'),
  ex('Firma de índice para puntuaciones', 'Define un diccionario de puntuaciones numéricas y suma dos claves.', 'La firma debe aceptar claves string y valores number.', 'interface Puntuaciones { ____ }\nconst p: Puntuaciones = { ada: 8, lin: 9 };\nconsole.log(p.ada + p.lin);', '17', 'interface Puntuaciones { [nombre: string]: number }\nconst p: Puntuaciones = { ada: 8, lin: 9 };\nconsole.log(p.ada + p.lin);'),
  ex('Corregir clave faltante en Record', 'Asegura que el catálogo incluya es y en y devuelve la etiqueta inglesa.', 'Record<Idioma, string> exige todas las claves.', 'type Idioma = "es" | "en";\nconst etiquetas: Record<Idioma, string> = { es: "Guardar" };\nconsole.log(etiquetas.en);', 'Save', 'type Idioma = "es" | "en";\nconst etiquetas: Record<Idioma, string> = { es: "Guardar", en: "Save" };\nconsole.log(etiquetas.en);'),
  ex('Callback con contrato explícito', 'Tipa transformar como callback numérico a texto y aplica formato.', 'Expresa la firma `(n: number) => string`.', 'const transformar: ____ = n => `#${n}`;\nconsole.log([3, 6].map(transformar).join(","));', '#3,#6', 'const transformar: (n: number) => string = n => `#${n}`;\nconsole.log([3, 6].map(transformar).join(","));'),
];

lessons[2].exercises = [
  ex('Propiedad privada en constructor abreviado', 'Crea Sensor con lectura privada y método público leer.', 'Declara `private lectura` en el constructor.', 'class Sensor {\n  constructor(____) {}\n  leer(): number { return this.lectura; }\n}\nconsole.log(new Sensor(23).leer());', '23', 'class Sensor {\n  constructor(private lectura: number) {}\n  leer(): number { return this.lectura; }\n}\nconsole.log(new Sensor(23).leer());'),
  ex('Proteger estado heredado', 'Permite que subclases consulten id y expón una etiqueta.', 'protected es visible en subclases, pero no desde fuera.', 'class Base { constructor(____ id: number) {} }\nclass Ficha extends Base { etiqueta(): string { return `F-${this.id}`; } }\nconsole.log(new Ficha(8).etiqueta());', 'F-8', 'class Base { constructor(protected id: number) {} }\nclass Ficha extends Base { etiqueta(): string { return `F-${this.id}`; } }\nconsole.log(new Ficha(8).etiqueta());'),
  ex('Inmutabilidad con readonly', 'Haz que codigo no pueda reasignarse después del constructor.', 'Aplica readonly al parámetro propiedad.', 'class Orden { constructor(public ____ codigo: string) {} }\nconst o = new Orden("A-9");\nconsole.log(o.codigo);', 'A-9', 'class Orden { constructor(public readonly codigo: string) {} }\nconst o = new Orden("A-9");\nconsole.log(o.codigo);'),
  ex('Visibilidad y contador de clase', 'Mantén contador privado y entrega su valor por un getter público.', 'Incrementa el campo privado en el constructor.', 'class Sesion { private total = 0; constructor() { ____ } cantidad(): number { return this.total; } }\nconst s = new Sesion();\nconsole.log(s.cantidad());', '1', 'class Sesion { private total = 0; constructor() { this.total += 1; } cantidad(): number { return this.total; } }\nconst s = new Sesion();\nconsole.log(s.cantidad());'),
];

lessons[3].exercises = [
  ex('Implementar contrato de impresión', 'Implementa imprimible y devuelve el nombre del reporte.', 'La clase debe declarar `implements Imprimible`.', 'interface Imprimible { imprimir(): string }\nclass Reporte ____ Imprimible { imprimir(): string { return "Reporte listo"; } }\nconsole.log(new Reporte().imprimir());', 'Reporte listo', 'interface Imprimible { imprimir(): string }\nclass Reporte implements Imprimible { imprimir(): string { return "Reporte listo"; } }\nconsole.log(new Reporte().imprimir());'),
  ex('Completar clase abstracta', 'Define area abstracta y calcula el área del rectángulo.', 'Una clase concreta implementa el método abstracto.', 'abstract class Figura { abstract area(): number }\nclass Rectangulo implements ____ { constructor(private ancho: number, private alto: number) {} area(): number { return this.ancho * this.alto; } }\nconsole.log(new Rectangulo(4, 3).area());', '12', 'abstract class Figura { abstract area(): number }\nclass Rectangulo extends Figura { constructor(private ancho: number, private alto: number) { super(); } area(): number { return this.ancho * this.alto; } }\nconsole.log(new Rectangulo(4, 3).area());'),
  ex('Reparar cumplimiento de dos interfaces', 'Implementa nombre y valor y consume la instancia con ambos contratos.', 'Declara `implements Nombrable, Medible`.', 'interface Nombrable { nombre(): string }\ninterface Medible { valor(): number }\nclass Item ____ { nombre(): string { return "m-3"; } valor(): number { return 6; } }\nconst x: Nombrable & Medible = new Item();\nconsole.log(x.nombre() + "=" + x.valor());', 'm-3=6', 'interface Nombrable { nombre(): string }\ninterface Medible { valor(): number }\nclass Item implements Nombrable, Medible { nombre(): string { return "m-3"; } valor(): number { return 6; } }\nconst x: Nombrable & Medible = new Item();\nconsole.log(x.nombre() + "=" + x.valor());'),
  ex('Polimorfismo sobre interfaz', 'Procesa dos formas con la operación común etiqueta.', 'Usa una referencia de interfaz para ambas clases.', 'interface Etiquetable { etiqueta(): string }\nclass Cola implements Etiquetable { etiqueta(): string { return ____; } }\nclass Pila implements Etiquetable { etiqueta(): string { return ____; } }\nfunction listar(xs: readonly Etiquetable[]): string { return xs.map(x => x.etiqueta()).join(","); }\nconsole.log(listar([new Cola(), new Pila()]));', 'cola,pila', 'interface Etiquetable { etiqueta(): string }\nclass Cola implements Etiquetable { etiqueta(): string { return "cola"; } }\nclass Pila implements Etiquetable { etiqueta(): string { return "pila"; } }\nfunction listar(xs: readonly Etiquetable[]): string { return xs.map(x => x.etiqueta()).join(","); }\nconsole.log(listar([new Cola(), new Pila()]));'),
];

lessons[4].exercises = [
  ex('Combinar interfaces mediante declaration merging', 'Agrega version a las dos declaraciones Compat y muestra ambas propiedades.', 'TypeScript fusiona interfaces del mismo nombre.', 'interface Compat { nombre: string }\ninterface Compat { version: number }\nconst c: Compat = { nombre: "core", version: ____ };\nconsole.log(`${c.nombre}@${c.version}`);', 'core@2', 'interface Compat { nombre: string }\ninterface Compat { version: number }\nconst c: Compat = { nombre: "core", version: 2 };\nconsole.log(`${c.nombre}@${c.version}`);'),
  ex('Agrupar API en namespace', 'Exporta una interfaz y una función desde Catalogo.', 'Usa export dentro del namespace.', 'namespace Catalogo { export interface Ficha { id: number; nombre: string }\n  export function etiqueta(f: Ficha): string { return `${f.id}:${f.nombre}`; } }\nconst f: Catalogo.Ficha = { id: 4, nombre: ____ };\nconsole.log(Catalogo.etiqueta(f));', '4:api', 'namespace Catalogo { export interface Ficha { id: number; nombre: string }\n  export function etiqueta(f: Ficha): string { return `${f.id}:${f.nombre}`; } }\nconst f: Catalogo.Ficha = { id: 4, nombre: "api" };\nconsole.log(Catalogo.etiqueta(f));'),
  ex('Declarar tipo de valor externo', 'Usa declare para describir una variable global existente sin implementarla.', 'declare solo informa al compilador.', 'declare const entorno: { nombre: string };\nfunction mostrar(e: typeof entorno): string { return ____; }\nconsole.log(mostrar({ nombre: "test" }));', 'test', 'declare const entorno: { nombre: string };\nfunction mostrar(e: typeof entorno): string { return e.nombre; }\nconsole.log(mostrar({ nombre: "test" }));'),
  ex('Importación de tipo sin dependencia runtime', 'Declara una función que recibe Usuario sin crear un import runtime.', 'En archivo modular se usa import type; en este ejemplo expresa el contrato local.', 'interface Usuario { id: number; nombre: string }\ntype Vista = Pick<Usuario, "id" | "nombre">;\nfunction etiqueta(u: Vista): string { return `${u.id}:${u.nombre}`; }\nconsole.log(etiqueta({ id: 5, nombre: ____ }));', '5:Sol', 'interface Usuario { id: number; nombre: string }\ntype Vista = Pick<Usuario, "id" | "nombre">;\nfunction etiqueta(u: Vista): string { return `${u.id}:${u.nombre}`; }\nconsole.log(etiqueta({ id: 5, nombre: "Sol" }));'),
];

const questions: UnitQuestionSpec[] = [
  { prompt: '¿Qué indica `readonly` en una propiedad?', options: ['No se puede reasignar desde TypeScript', 'Siempre es opcional', 'Se elimina del objeto', 'Su tipo es unknown'], correctIndex: 0, explanation: 'readonly previene asignaciones posteriores en el chequeo estático.' },
  { prompt: '¿Qué modela `Record<Estado, number>`?', options: ['Un objeto con claves Estado y valores number', 'Una lista de estados', 'Una unión de números', 'Una clase abstracta'], correctIndex: 0, explanation: 'Record construye un tipo de objeto a partir de claves y valores.' },
  { prompt: '¿Qué hace `private` en una propiedad de clase?', options: ['Restringe su acceso a la clase', 'La vuelve global', 'La serializa', 'La hace opcional'], correctIndex: 0, explanation: 'private limita el acceso según el sistema de tipos.' },
  { prompt: '¿Qué debe hacer una clase que implementa dos interfaces?', options: ['Cumplir los miembros de ambas', 'Extender ambas clases', 'Declarar todos sus campos como any', 'Usar solo una interfaz'], correctIndex: 0, explanation: 'implements verifica el cumplimiento de todos los contratos indicados.' },
  { prompt: '¿Qué aporta un archivo `.d.ts`?', options: ['Descripciones de tipos sin implementación runtime', 'Un ejecutable de Node', 'Una base de datos', 'Un archivo de estilos'], correctIndex: 0, explanation: 'Las declaraciones describen APIs externas para el compilador.' },
  { prompt: '¿Qué significa fusionar dos interfaces del mismo nombre?', options: ['Sus miembros se combinan', 'La segunda borra la primera', 'Se convierten en una clase', 'Se ejecutan dos veces'], correctIndex: 0, explanation: 'Declaration merging suma las declaraciones de interfaz compatibles.' },
  { prompt: '¿Qué forma abreviada crea una propiedad del constructor?', options: ['Parámetro con modificador como `private id: number`', 'Una variable global', 'Un tipo `never`', 'Un getter obligatorio'], correctIndex: 0, explanation: 'Los parámetros con modificadores declaran y asignan propiedades.' },
  { prompt: '¿Qué permite una clase abstracta?', options: ['Compartir implementación y exigir miembros abstractos', 'Instanciarse siempre directamente', 'Evitar todos los métodos', 'Desactivar la herencia'], correctIndex: 0, explanation: 'Una subclase concreta completa los miembros abstractos.' },
];

const examPracticalTasks: ExamPracticalTaskSeed[] = [
  { id: 'ts-u3-p1', title: 'Catálogo exhaustivo de mensajes', prompt: 'Modela todas las claves de Idioma con Record y entrega el mensaje en inglés.', hint: 'Record<Idioma, string> requiere ambas entradas.', initialCode: 'type Idioma = "es" | "en";\nconst mensajes: Record<Idioma, string> = { es: "Listo" };\nconsole.log(mensajes.en);', expectedOutput: 'Ready', referenceSolution: 'type Idioma = "es" | "en";\nconst mensajes: Record<Idioma, string> = { es: "Listo", en: "Ready" };\nconsole.log(mensajes.en);', mustContain: ['Record<Idioma, string>'], mustNotContain: [': any'] },
  { id: 'ts-u3-p2', title: 'Clase con estado encapsulado', prompt: 'Completa una clase con id protegido y nombre privado; el método etiqueta debe exponer la forma pública.', hint: 'Los modificadores del constructor declaran propiedades de instancia.', initialCode: 'class Usuario {\n  constructor(protected id: number, private nombre: string) {}\n  etiqueta(): string { return ____; }\n}\nconsole.log(new Usuario(7, "Nadia").etiqueta());', expectedOutput: '#7 Nadia', referenceSolution: 'class Usuario {\n  constructor(protected id: number, private nombre: string) {}\n  etiqueta(): string { return `#${this.id} ${this.nombre}`; }\n}\nconsole.log(new Usuario(7, "Nadia").etiqueta());', mustContain: ['protected id', 'private nombre'], mustNotContain: [': any'] },
  { id: 'ts-u3-p3', title: 'Polimorfismo con dos contratos', prompt: 'Implementa los contratos Nombrable y Medible y calcula la suma de sus valores.', hint: 'Una clase concreta puede usar implements A, B.', initialCode: 'interface Nombrable { nombre(): string }\ninterface Medible { valor(): number }\nclass Item ____ { nombre(): string { return "sensor"; } valor(): number { return 12; } }\nconst x: Nombrable & Medible = new Item();\nconsole.log(`${x.nombre()}=${x.valor()}`);', expectedOutput: 'sensor=12', referenceSolution: 'interface Nombrable { nombre(): string }\ninterface Medible { valor(): number }\nclass Item implements Nombrable, Medible { nombre(): string { return "sensor"; } valor(): number { return 12; } }\nconst x: Nombrable & Medible = new Item();\nconsole.log(`${x.nombre()}=${x.valor()}`);', mustContain: ['implements Nombrable, Medible'], mustNotContain: [': any'] },
  { id: 'ts-u3-p4', title: 'Contrato fusionado y namespace', prompt: 'Combina dos interfaces Ficha mediante merging y agrupa su formateador en un namespace.', hint: 'Las propiedades combinadas deben estar presentes al construir la ficha.', initialCode: 'interface Ficha { id: number }\ninterface Ficha { nombre: string }\nnamespace Catalogo { export function etiqueta(f: Ficha): string { return `${f.id}:${f.nombre}`; } }\nconst f: Ficha = { id: 3 };\nconsole.log(Catalogo.etiqueta(f));', expectedOutput: '3:api', referenceSolution: 'interface Ficha { id: number }\ninterface Ficha { nombre: string }\nnamespace Catalogo { export function etiqueta(f: Ficha): string { return `${f.id}:${f.nombre}`; } }\nconst f: Ficha = { id: 3, nombre: "api" };\nconsole.log(Catalogo.etiqueta(f));', mustContain: ['interface Ficha', 'namespace Catalogo'], mustNotContain: [': any'] },
];

export const unit3 = buildTypescriptUnit({
  number: 3,
  lessonXpRewards: [25, 30, 30, 35, 35],
  examXpReward: 100,
  slug: 'interfaces-y-clases-ts',
  previousSlugs: ['structural-integrity'],
  title: 'Interfaces, contratos y POO tipada',
  description: 'Modela contratos, clases, callbacks y declaraciones de tipos con TypeScript.',
  lessons,
  questions,
  examPracticalTasks,
});
