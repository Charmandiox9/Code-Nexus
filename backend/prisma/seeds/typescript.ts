import { LessonType } from '@prisma/client';
import { SeederFunction, LanguageSeed } from './types';
import { enrichTypescript } from './typescript-curriculum';

export const getTypescriptSeed: SeederFunction = async () => {
  const seed: LanguageSeed = {
    slug: 'typescript',
    name: 'TypeScript',
    version: '7.0',
    sections: [
      {
        concept: { slug: 'initiation', title: 'Primeros pasos con TypeScript', description: 'Muestra información, reconoce tipos básicos y describe datos con anotaciones.', orderIndex: 1 },
        lessons: [
          {
            title: 'Mostrar un valor tipado',
            previousTitle: 'Bienvenido a la Red',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'TypeScript agrega información de tipos a JavaScript y la comprueba antes de ejecutar el programa. Una anotación como `: string` indica que una variable guarda texto.',
              instructions: 'Guarda el texto `TypeScript` en `curso`. Conserva la anotación `string` y ejecuta el programa.',
              initialCode: 'const curso: string = ""; // TODO: Guarda TypeScript\nconsole.log(curso);',
              expectedOutput: 'TypeScript'
            }
          },
          {
            title: 'Números y valores booleanos',
            previousTitle: 'Tipos Básicos: Cadenas de Neón y Enteros de Datos',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'TypeScript tiene tipos básicos como `number` para cantidades y `boolean` para valores `true` o `false`. El compilador puede inferir el tipo a partir del valor asignado.',
              instructions: 'Ejecuta el ejemplo y observa el número de intentos y el estado booleano.',
              initialCode: 'const intentos = 3;\nconst estaActivo = true;\nconsole.log(intentos, estaActivo);',
              expectedOutput: '3 true'
            }
          },
          {
            title: 'Escribir una anotación de tipo',
            previousTitle: 'Anotaciones: Etiquetando los Constructos',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Una anotación se escribe después del nombre de la variable, como `let edad: number`. Sirve para declarar qué tipo de valor esperamos guardar.',
              instructions: 'Cambia el valor inicial de `edad` a 18. La anotación `number` ya indica el tipo que debe tener.',
              initialCode: 'let edad: number = 0;\nconsole.log(edad);',
              expectedOutput: '18'
            }
          },
          {
            title: 'Crear y consultar un arreglo',
            previousTitle: 'Bancos de Memoria: Arreglos',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'Un arreglo guarda varios valores en orden. Puedes indicar el tipo de sus elementos con `number[]` y acceder a una posición usando su índice, que comienza en 0.',
              instructions: 'Cambia el índice para mostrar el primer puerto de la lista. Recuerda que los índices comienzan en 0.',
              initialCode: 'const puertos: number[] = [80, 443, 8080];\nconsole.log(puertos[1]);',
              expectedOutput: '80'
            }
          },
          {
            title: 'Describir un objeto con tipos',
            previousTitle: 'Arregla el Protocolo',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 100,
            content: {
              theory: 'Los objetos agrupan valores relacionados. Puedes describir sus propiedades con un tipo de objeto, indicando el nombre y tipo de cada propiedad.',
              instructions: 'Completa `nivel` con el valor 2. El tipo del objeto indica que `nombre` es texto y `nivel` es un número.',
              initialCode: 'const persona: { nombre: string; nivel: number } = {\n  nombre: "Ada",\n  nivel: 0, // TODO: cambia el nivel a 2\n};\nconsole.log(persona.nombre, persona.nivel);',
              expectedOutput: 'Ada 2'
            }
          },
          {
            previousTitle: 'Defiende el Nodo',
            title: 'Sumar elementos de un arreglo tipado',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Un parámetro puede tener tipo `number[]` para aceptar un arreglo de números. El tipo después de los paréntesis indica qué valor debe devolver la función.',
              instructions: 'Completa `sumar` para devolver la suma de los números del arreglo. La llamada debe mostrar 150.',
              initialCode: 'function sumar(valores: number[]): number {\n  // Recorre y suma los valores\n  return 0;\n}',
              expectedOutput: '150',
              hiddenValidation: {
                sampleHarness: '\nconsole.log(sumar([50, 50, 50]));',
                hiddenHarness: '\nif (sumar([]) !== 0 || sumar([2, 3, 5]) !== 10 || sumar([-1, 1, 4]) !== 4) throw new Error("hidden check failed");\nconsole.log("OK");',
                hiddenExpectedOutput: 'OK'
              }
            }
          }
        ]
      },
      {
        concept: { slug: 'tactical-functions', title: 'Funciones y uniones', description: 'Tipa parámetros y valores de retorno, y combina tipos para modelar entradas flexibles.', orderIndex: 2 },
        lessons: [
          {
            previousTitle: 'Flujos de E/S: Parámetros y Retornos',
            title: 'Tipar parámetros y valores de retorno',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Los parámetros y el tipo de retorno forman parte de la firma de una función. TypeScript comprueba que las llamadas usen los tipos indicados y que la función devuelva el tipo esperado.',
              instructions: 'Ejecuta `ping` con una dirección de ejemplo y observa cómo el parámetro `string` aparece en el texto que devuelve.',
              initialCode: 'function ping(ip: string): string {\n  return "Pong " + ip;\n}\nconsole.log(ping("192.168.1.1"));',
              expectedOutput: 'Pong 192.168.1.1'
            }
          },
          {
            previousTitle: 'Sistemas de Seguridad (Failsafes): Parámetros Opcionales',
            title: 'Aceptar un parámetro opcional',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'Un parámetro marcado con `?` es opcional. Dentro de la función puede tener el valor `undefined`, por lo que conviene comprobar si existe antes de usarlo.',
              instructions: 'Ejecuta `scan()` sin argumentos y observa el valor alternativo que devuelve cuando no recibe un destino.',
              initialCode: 'function scan(target?: string): string {\n  return target ? "Scanning " + target : "Scanning all";\n}\nconsole.log(scan());',
              expectedOutput: 'Scanning all'
            }
          },
          {
            previousTitle: 'Punteros Láser: Funciones Flecha (Arrow Functions)',
            title: 'Tipar una función flecha',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Una función flecha puede declarar tipos en sus parámetros y en su valor de retorno. La expresión después de `=>` es el valor que devuelve.',
              instructions: 'Define `encrypt` como función flecha: recibe un número `key` y devuelve el texto `hash_` seguido de ese número.',
              initialCode: '// TODO: Crea la función flecha encrypt que acepte un número y devuelva un string\n\nconsole.log(encrypt(42));',
              expectedOutput: 'hash_42'
            }
          },
          {
            previousTitle: 'Módulos Híbridos: Tipos de Unión',
            title: 'Representar opciones con tipos de unión',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'Un tipo de unión con `|` permite que un valor pertenezca a uno de varios tipos. Por ejemplo, `string | number` acepta texto o números.',
              instructions: 'Declara `hybrid` con el tipo `string | number`, asígnale 99 y muestra su valor.',
              initialCode: '// TODO: Declara la variable hybrid usando tipos de unión (string o number) e igual a 99\n\nconsole.log(hybrid);',
              expectedOutput: '99'
            }
          },
          {
            previousTitle: 'Anular Seguridad',
            title: 'Declarar y usar un tipo de unión',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 100,
            content: {
              theory: 'El operador `|` forma un tipo de unión que acepta valores de cualquiera de los tipos indicados. Por ejemplo, `string | number` acepta texto o un número.',
              instructions: 'Declara `codigo` como `string | number`, asígnale el número 99 y muéstralo.',
              initialCode: '// Declara codigo con el tipo string | number y asígnale 99\nconsole.log(codigo);',
              expectedOutput: '99'
            }
          },
          {
            previousTitle: 'Calibrar el Motor',
            title: 'Convertir una unión a número',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Al recibir un tipo de unión, puedes comprobar su tipo en tiempo de ejecución y convertirlo si hace falta. `parseInt()` convierte texto numérico a entero.',
              instructions: 'Completa `convertir` para que acepte texto o número y siempre devuelva un número. Convierte las cadenas con `parseInt()`.',
              initialCode: 'function convertir(entrada: string | number): number {\n  // Comprueba el tipo y convierte el texto cuando corresponda\n  return 0;\n}\nconsole.log(convertir("100"));',
              expectedOutput: '100'
            }
          }
        ]
      },
      {
        concept: { slug: 'structural-integrity', title: 'Interfaces, clases y objetos', description: 'Define formas de objetos, extiende contratos y encapsula estado con clases.', orderIndex: 3 },
        lessons: [
          {
            previousTitle: 'Planos: Interfaces',
            title: 'Describir un objeto con una interfaz',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Una interfaz describe las propiedades que debe tener un objeto. Al asignar un objeto a una variable de tipo `Unit`, TypeScript comprueba que incluya esas propiedades con los tipos correctos.',
              instructions: 'Ejecuta el ejemplo y muestra la propiedad `model` del objeto `drone`.',
              initialCode: 'interface Unit {\n  model: string;\n  status: boolean;\n}\nconst drone: Unit = { model: "X-1", status: true };\nconsole.log(drone.model);',
              expectedOutput: 'X-1'
            }
          },
          {
            previousTitle: 'Mejoras Modulares: Extensión (Extending)',
            title: 'Extender una interfaz',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'Una interfaz puede extender otra y añadir propiedades. El nuevo tipo incluye tanto las propiedades heredadas como las que define por sí mismo.',
              instructions: 'Ejecuta el ejemplo y observa que `PlasmaRifle` incluye las propiedades `damage` y `battery`.',
              initialCode: 'interface Weapon { damage: number; }\ninterface PlasmaRifle extends Weapon { battery: number; }\nconst rifle: PlasmaRifle = { damage: 50, battery: 100 };\nconsole.log(rifle.damage);',
              expectedOutput: '50'
            }
          },
          {
            previousTitle: 'Generadores de Escudos: Clases',
            title: 'Encapsular datos en una clase',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Las clases agrupan propiedades y métodos. Un miembro `private` solo se puede usar dentro de la clase; un método público puede ofrecer acceso controlado al dato.',
              instructions: 'Crea una instancia de `Core`, llama a `getTemp()` y muestra la temperatura devuelta.',
              initialCode: 'class Core {\n  private temp = 90;\n  public getTemp() { return this.temp; }\n}\n// TODO: Crea una instancia de Core e imprime su temperatura usando getTemp()\n',
              expectedOutput: '90'
            }
          },
          {
            previousTitle: 'Patrones de Diseño: Alias de Tipos (Type Aliases)',
            title: 'Crear un alias para una tupla',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'Un alias de tipo da un nombre reutilizable a otro tipo. Puede representar tipos primitivos, tuplas, objetos o uniones.',
              instructions: 'Define un alias de tipo de tupla llamado `Coordinate` para dos números. Luego, declara `loc` con ese tipo y asígnale `[45, 90]`. Imprime el primer valor.',
              initialCode: '// TODO: Define el alias de tipo Coordinate para [number, number]\n\n// TODO: Declara loc con el tipo Coordinate y los valores [45, 90]\n\nconsole.log(loc[0]);',
              expectedOutput: '45'
            }
          },
          {
            previousTitle: 'Libros de Registro Inmutables: Solo Lectura (Readonly)',
            title: 'Proteger una propiedad con readonly',
            type: LessonType.INTRO,
            xpReward: 15,
            content: {
              theory: 'La palabra clave `readonly` impide reasignar una propiedad después de crear el objeto. Se puede leer con normalidad.',
              instructions: 'Ejecuta el ejemplo y muestra el identificador `id` de `sys`.',
              initialCode: 'interface Config { readonly id: number; }\nconst sys: Config = { id: 777 };\nconsole.log(sys.id);',
              expectedOutput: '777'
            }
          },
          {
            previousTitle: 'Diseña el Ciber-Dron',
            title: 'Modelar una clase con una propiedad privada',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Una propiedad `private` solo se puede leer desde dentro de su clase. Un método público puede exponer el valor necesario sin permitir modificarlo desde fuera.',
              instructions: 'Completa `Drone` con un `id` privado y haz que `scan()` devuelva el identificador guardado.',
              initialCode: 'class Drone {\n  // TODO: Define la propiedad privada id de tipo string\n\n  constructor(id: string) {\n    // TODO: Inicializa el id\n  }\n\n  public scan() {\n    // TODO: Devuelve el id\n  }\n}\nconst d = new Drone("Alpha");\nconsole.log(d.scan());',
              expectedOutput: 'Alpha'
            }
          }
        ]
      },
      {
        concept: { slug: 'quantum-generics', title: 'Genéricos y tipos de utilidad', description: 'Escribe funciones, interfaces y clases que conservan información de tipos para distintos valores.', orderIndex: 4 },
        lessons: [
          {
            previousTitle: 'Núcleo Polimórfico: Intro a Genéricos',
            title: 'Conservar el tipo con una función genérica',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Un parámetro genérico representa un tipo que se determina al llamar la función. Así, la función puede trabajar con distintos tipos y conservar el tipo del valor que recibe.',
              instructions: 'Ejecuta `identity` con un texto y observa que devuelve el mismo valor.',
              initialCode: 'function identity<T>(arg: T): T {\n  return arg;\n}\nconsole.log(identity<string>("Nexus"));',
              expectedOutput: 'Nexus'
            }
          },
          {
            previousTitle: 'Rutinas Adaptables: Interfaces Genéricas',
            title: 'Describir un contenedor genérico',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'Una interfaz genérica recibe un tipo como parámetro y lo usa en sus propiedades. Al declarar `Payload<number>`, la propiedad `data` debe ser numérica.',
              instructions: 'Ejecuta el ejemplo y muestra el dato numérico guardado en `p.data`.',
              initialCode: 'interface Payload<T> { data: T; }\nconst p: Payload<number> = { data: 404 };\nconsole.log(p.data);',
              expectedOutput: '404'
            }
          },
          {
            previousTitle: 'Límites Seguros: Restricciones Genéricas',
            title: 'Restringir un tipo genérico con extends',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'La restricción `T extends ...` limita los tipos que puede recibir un parámetro genérico. Una forma `{ length: number }` permite acceder a la propiedad `length`.',
              instructions: 'Completa la restricción de `T` para que `logLength` pueda leer la propiedad numérica `length`.',
              initialCode: 'function logLength<T /* TODO: Agrega restricción genérica usando extends para que T tenga { length: number } */ >(arg: T) {\n  console.log(arg.length);\n}\nlogLength("password");',
              expectedOutput: '8'
            }
          },
          {
            previousTitle: 'Contenedores Universales: Clases Genéricas',
            title: 'Crear una clase genérica',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'Una clase genérica puede guardar valores de distintos tipos sin perder la información del tipo. `Storage<string>` limita su propiedad `value` a texto.',
              instructions: 'Crea `s` como `Storage<string>` con el valor `"TypeScript"` y muestra `s.value`.',
              initialCode: 'class Storage<T> {\n  value: T;\n  constructor(val: T) { this.value = val; }\n}\n// TODO: Instancia Storage con tipo string y asígnale "Encrypted" a la variable s\n\nconsole.log(s.value);',
              expectedOutput: 'Encrypted'
            }
          },
          {
            previousTitle: 'Mutadores de Datos: Tipos de Utilidad',
            title: 'Actualizar datos con un tipo de utilidad',
            type: LessonType.INTRO,
            xpReward: 15,
            content: {
              theory: '`Partial<T>` convierte las propiedades de `T` en opcionales. Esto resulta útil cuando una actualización modifica solo algunos campos de un objeto.',
              instructions: 'Ejecuta el ejemplo: `update` contiene solo la edad, aunque `User` también requiere un nombre completo.',
              initialCode: 'interface User { name: string; age: number; }\nconst update: Partial<User> = { age: 30 };\nconsole.log(update.age);',
              expectedOutput: '30'
            }
          },
          {
            previousTitle: 'Descifra el Arreglo Multidimensional',
            title: 'Obtener un elemento con una función genérica',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Una función genérica puede conservar el tipo de los elementos del arreglo en su resultado. El primer elemento tiene tipo `T` si el arreglo es `T[]`.',
              instructions: 'Completa `obtenerPrimero` para devolver el primer elemento del arreglo recibido, sin perder su tipo.',
              initialCode: 'function obtenerPrimero<T>(valores: T[]): T {\n  // Devuelve el primer elemento del arreglo\n  return valores[1];\n}\nconsole.log(obtenerPrimero<number>([7, 8, 9]));',
              expectedOutput: '7'
            }
          }
        ]
      },
      {
        concept: { slug: 'advanced-threats', title: 'Enums, literales y comprobación de tipos', description: 'Modela opciones limitadas y comprueba tipos para trabajar con valores más seguros.', orderIndex: 5 },
        lessons: [
          {
            previousTitle: 'Códigos de Estado: Enums',
            title: 'Representar estados con un enum',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Un `enum` agrupa opciones con nombres. En un enum numérico, los valores comienzan en cero y aumentan automáticamente si no se especifican.',
              instructions: 'Muestra el valor numérico asociado a `State.ACTIVE`.',
              initialCode: 'enum State { IDLE, ACTIVE, OFFLINE }\nconsole.log(State.ACTIVE);',
              expectedOutput: '1'
            }
          },
          {
            previousTitle: 'Orientación de Precisión: Tipos Literales',
            title: 'Restringir valores con tipos literales',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'Un tipo literal limita un valor a opciones específicas. `Direction` acepta exactamente `"North"` o `"South"`, no cualquier cadena.',
              instructions: 'Ejecuta el ejemplo y observa el valor literal asignado a `dir`.',
              initialCode: 'type Direction = "North" | "South";\nlet dir: Direction = "North";\nconsole.log(dir);',
              expectedOutput: 'North'
            }
          },
          {
            previousTitle: 'Escáneres de Seguridad: Protectores de Tipos (Type Guards)',
            title: 'Comprobar una unión con typeof',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Una comprobación como `typeof dato === "string"` reduce los tipos posibles dentro de la rama correspondiente. TypeScript usa esa información para validar el código.',
              instructions: 'Completa `process` con una condición `typeof` para mostrar `String` o `Number` según el argumento.',
              initialCode: 'function process(data: string | number) {\n  // TODO: Usa typeof para verificar si data es "string" e imprime "String". Si no, imprime "Number"\n}\nprocess("Test");',
              expectedOutput: 'String'
            }
          },
          {
            previousTitle: 'El Vacío: Unknown y Never',
            title: 'Comprobar un valor unknown',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: '`unknown` acepta cualquier valor, pero exige comprobar o convertir el tipo antes de usar operaciones específicas. `never` representa valores que no ocurren o funciones que nunca terminan normalmente.',
              instructions: 'Convierte `alien` a `string` con `as` y muéstralo en la consola.',
              initialCode: 'let alien: unknown = "Data";\n// TODO: Imprime la variable alien asumiendo (casteando) que es un string usando el operador "as"\n',
              expectedOutput: 'Data'
            }
          },
          {
            previousTitle: 'Quiz de la Red Neuronal',
            title: 'Crear un perfil parcial con Partial',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 100,
            content: {
              theory: '`Partial<T>` crea un tipo con todas las propiedades de `T` como opcionales. Es útil para representar actualizaciones que cambian solo algunos campos.',
              instructions: 'Usa `Partial<Perfil>` para crear una actualización que cambie solo el nombre y luego muestra ese nombre.',
              initialCode: 'interface Perfil { nombre: string; edad: number; }\nconst actualizacion: Partial<Perfil> = { /* agrega nombre */ };\nconsole.log(actualizacion.nombre);',
              expectedOutput: 'Ada'
            }
          }
        ]
      },
      {
        concept: { slug: 'async-ops', title: 'Promesas y asincronía', description: 'Anota promesas y coordina operaciones con `async`, `await` y `Promise.all`.', orderIndex: 6 },
        lessons: [
          {
            previousTitle: 'Commits del Futuro: Promesas',
            title: 'Anotar el valor de una promesa',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Una `Promise<T>` representa una operación que producirá un valor de tipo `T` más adelante. `Promise.resolve()` crea una promesa ya resuelta con ese valor.',
              instructions: 'Ejecuta la promesa tipada y observa el texto que se muestra cuando se resuelve.',
              initialCode: 'const p: Promise<string> = Promise.resolve("Uplink complete");\np.then(res => console.log(res));',
              expectedOutput: 'Uplink complete'
            }
          },
          {
            previousTitle: 'Sincronizando la Realidad: Async/Await',
            title: 'Usar async y await',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: '`async` permite declarar una función asíncrona y `await` pausa su ejecución hasta que una promesa se resuelve. TypeScript mantiene el tipo del valor resuelto.',
              instructions: 'Ejecuta la función `sync` y observa el valor que entrega su promesa.',
              initialCode: 'async function sync() {\n  return "Synced";\n}\nsync().then(console.log);',
              expectedOutput: 'Synced'
            }
          },
          {
            previousTitle: 'Extracción de Datos: Peticiones (Fetches) Tipadas',
            title: 'Tipar el resultado de una función async',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Una función `async` devuelve una promesa. Se puede anotar como `Promise<{ name: string }>` para describir la forma del objeto que se resuelve.',
              instructions: 'Completa el tipo de retorno de `fetchUser` para indicar que su promesa resuelve un objeto con una propiedad `name` de tipo `string`.',
              initialCode: '// TODO: Especifica el tipo de retorno de la Promesa para que resuelva con un objeto {name: string}\nasync function fetchUser() {\n  return { name: "Neo" };\n}\nfetchUser().then(u => console.log(u.name));',
              expectedOutput: 'Neo'
            }
          },
          {
            previousTitle: 'Hackeo en Paralelo: Promise.all',
            title: 'Coordinar tareas con Promise.all',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: '`Promise.all()` espera a que todas las promesas terminen y devuelve sus resultados en el orden en que se pasaron. TypeScript conserva los tipos de esos resultados.',
              instructions: 'Combina dos promesas resueltas con `Promise.all()` e imprime la cantidad de resultados.',
              initialCode: '// TODO: Usa Promise.all con [Promise.resolve(1), Promise.resolve("two")] e imprime el tamaño (length) del arreglo de resultados\n',
              expectedOutput: '2'
            }
          },
          {
            previousTitle: 'Extrayendo el Núcleo: Awaited',
            title: 'Obtener el tipo resuelto con Awaited',
            type: LessonType.INTRO,
            xpReward: 15,
            content: {
              theory: '`Awaited<T>` obtiene el tipo que resulta al esperar una promesa. Para `Promise<string>`, el tipo resuelto es `string`.',
              instructions: 'Ejecuta el ejemplo y comprueba que `data` puede guardar una cadena porque `Core` es el tipo resuelto.',
              initialCode: 'type Core = Awaited<Promise<string>>;\nconst data: Core = "Extracted Core";\nconsole.log(data);',
              expectedOutput: 'Extracted Core'
            }
          },
          {
            previousTitle: 'Hackea el Mainframe',
            title: 'Crear una función asíncrona tipada',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Una función `async` siempre devuelve una promesa. Puedes anotar su resultado como `Promise<string>` y devolver un texto directamente.',
              instructions: 'Completa `obtenerEstado` para devolver de forma asíncrona `Listo` y muestra el valor resuelto.',
              initialCode: 'async function obtenerEstado(): Promise<string> {\n  // Devuelve el texto "Listo"\n  return "Pendiente";\n}\nobtenerEstado().then(console.log);',
              expectedOutput: 'Listo'
            }
          }
        ]
      },
      {
        concept: { slug: 'system-architecture', title: 'Módulos y tipos avanzados', description: 'Organiza código y transforma tipos con utilidades, acceso opcional y `keyof`.', orderIndex: 7 },
        lessons: [
          {
            previousTitle: 'Enlace (Uplinking): Módulos',
            title: 'Organizar valores y módulos',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Los módulos separan el código en archivos. `export` permite compartir valores entre archivos y `import` permite usarlos desde otro módulo.',
              instructions: 'Ejecuta el ejemplo y observa el valor de `moduleStatus`.',
              initialCode: 'const moduleStatus = "Online";\nconsole.log(moduleStatus);',
              expectedOutput: 'Online'
            }
          },
          {
            previousTitle: 'Enrutamiento de Emergencia (Failsafe): Encadenamiento Opcional (Optional Chaining)',
            title: 'Acceder a propiedades opcionales',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'El operador `?.` detiene el acceso y devuelve `undefined` si un valor anterior es `null` o `undefined`. `??` permite elegir un valor alternativo cuando el resultado es nulo.',
              instructions: 'Ejecuta el ejemplo: como `network.node` no existe, el encadenamiento opcional usa `"Offline"` como alternativa.',
              initialCode: 'const network: any = {};\nconsole.log(network?.node?.ip ?? "Offline");',
              expectedOutput: 'Offline'
            }
          },
          {
            previousTitle: 'Transformación de Datos: Tipos Mapeados (Mapped Types)',
            title: 'Transformar propiedades con un tipo mapeado',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'Un tipo mapeado recorre las claves de otro tipo para crear uno nuevo. Aquí `ReadOnlyMap<T>` conserva las propiedades de `T` y las marca como solo lectura.',
              instructions: 'Declara `m` con tipo `ReadOnlyMap<{ id: number }>` y valor `{ id: 1 }`. Después muestra `m.id`.',
              initialCode: 'type ReadOnlyMap<T> = { readonly [P in keyof T]: T[P] };\n// TODO: Declara m de tipo ReadOnlyMap<{id: number}> y asígnale { id: 1 }\n\nconsole.log(m.id);',
              expectedOutput: '1'
            }
          },
          {
            previousTitle: 'Examen Final: El Operador Keyof',
            title: 'Obtener claves con keyof',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 100,
            content: {
              theory: '`keyof Tipo` crea una unión con los nombres de las propiedades de ese tipo. Se puede usar para restringir una función a claves válidas.',
              instructions: 'Declara una clave de tipo `keyof Persona`, asígnale `nombre` y muestra esa clave.',
              initialCode: 'interface Persona { nombre: string; edad: number; }\nlet clave: keyof Persona = "nombre";\nconsole.log(clave);',
              expectedOutput: 'nombre'
            }
          },
          {
            previousTitle: 'Inicialización del Omni-Sistema',
            title: 'Combinar genéricos y funciones asíncronas',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Los genéricos permiten que una función asíncrona devuelva el mismo tipo de configuración que recibe, envuelto en una promesa.',
              instructions: 'Implementa `initSystem<T>` para devolver la configuración recibida. Muestra el estado del objeto resuelto.',
              initialCode: '// Define la función asíncrona genérica initSystem y devuelve config\n\ninitSystem({ status: "Omni-Active" }).then(c => console.log(c.status));',
              expectedOutput: 'Omni-Active'
            }
          }
        ]
      }
    ]
  };
  return enrichTypescript(seed);
};
