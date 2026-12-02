import { question, practical } from './curriculum';
import type { LanguageSeed, LessonExerciseSeed } from './types';

type Case = [input: string, output: string];
type Topic = [goal: string, note: string, template: string, answer: string, sample: Case, edge: Case, extension: Case];

const topics: Topic[][] = [
  [
    ['Guarda el texto de entrada en una constante de tipo string y muéstralo.', 'La anotación describe el valor admitido por la variable. Un texto conserva sus espacios y su capitalización; el contenido no cambia al declararlo.', 'const curso: string = __ANSWER__;\nconsole.log(curso);', 'entrada', ['"TypeScript"', 'TypeScript'], ['"curso web"', 'curso web'], ['"ES"', 'ES']],
    ['Declara una cantidad y una bandera y muestra ambas en la misma línea.', 'Los números permiten operaciones aritméticas y los booleanos representan dos estados. La inferencia distingue 0 de false aunque ambos sean falsos en una condición.', 'const [cantidad, activo] = entrada;\nconsole.log(__ANSWER__);', 'cantidad, activo', ['[3, true] as const', '3 true'], ['[0, false] as const', '0 false'], ['[1, false] as const', '1 false']],
    ['Anota el total como number y guarda la suma de la entrada más cinco.', 'La anotación del resultado permite detectar una concatenación accidental. El valor que se imprime debe salir de una expresión y reaccionar a los cambios de entrada.', 'const total: number = __ANSWER__;\nconsole.log(total);', 'entrada + 5', ['13', '18'], ['0', '5'], ['-2', '3']],
    ['Muestra el puerto de la primera posición del arreglo tipado.', 'Los índices comienzan en cero. Una lista con el tipo number[] almacena números, pero esa anotación no garantiza que exista un valor en cada índice.', 'const puertos: number[] = entrada;\nconsole.log(__ANSWER__);', 'puertos[0]', ['[80, 443, 8080]', '80'], ['[443]', '443'], ['[3000, 3001]', '3000']],
    ['Construye una persona con el nombre de entrada y nivel 2. Muestra nombre y nivel.', 'El tipo del objeto exige propiedades con nombres y tipos concretos. En el resultado, el nivel va como número y el nombre conserva el valor de entrada.', 'const persona: { nombre: string; nivel: number } = __ANSWER__;\nconsole.log(persona.nombre, persona.nivel);', '{ nombre: entrada, nivel: 2 }', ['"Ada"', 'Ada 2'], ['"Sol"', 'Sol 2'], ['"Grace Hopper"', 'Grace Hopper 2']],
    ['Suma todos los elementos del arreglo. El arreglo vacío debe producir cero.', 'Un acumulador conserva el total de los elementos visitados. Iniciarlo en cero también fija el resultado del caso vacío, sin depender del primer elemento.', 'function sumar(valores: number[]): number {\n  return __ANSWER__;\n}\nconsole.log(sumar(entrada));', 'valores.reduce((total, valor) => total + valor, 0)', ['[2, 3, 7]', '12'], ['[] as number[]', '0'], ['[-2, 0, 3]', '1']],
  ],
  [
    ['Implementa una función que forme un saludo con el nombre recibido.', 'El tipo del parámetro especifica cómo llamar la función y el retorno determina cómo usar su valor. Una función que imprime internamente tendría un contrato diferente.', 'function saludar(nombre: string): string {\n  return __ANSWER__;\n}\nconsole.log(saludar(entrada));', '"Hola, " + nombre', ['"Ada"', 'Hola, Ada'], ['"Lee"', 'Hola, Lee'], ['"Ana María"', 'Hola, Ana María']],
    ['Si hay nombre, devuelve un saludo con ese nombre. Si falta, devuelve Hola, visitante.', 'Un parámetro opcional puede tener valor undefined. Comprueba específicamente undefined si un valor presente pero vacío también pertenece al contrato.', 'function saludo(nombre?: string): string {\n  return __ANSWER__;\n}\nconsole.log(saludo(entrada));', 'nombre === undefined ? "Hola, visitante" : "Hola, " + nombre', ['"Ada"', 'Hola, Ada'], ['undefined', 'Hola, visitante'], ['"Ivo"', 'Hola, Ivo']],
    ['Crea una función flecha que genere la etiqueta pedido- seguida de un número.', 'En una función flecha de expresión, el valor a la derecha de la flecha es el retorno. Si se introducen llaves para tener un bloque, se necesita return.', 'const etiqueta: (id: number) => string = __ANSWER__;\nconsole.log(etiqueta(entrada));', '(id) => "pedido-" + id', ['42', 'pedido-42'], ['0', 'pedido-0'], ['106', 'pedido-106']],
    ['Acepta texto o número e indica si el valor representa un nombre o una cantidad.', 'La unión permite uno de los tipos de la lista. typeof prueba qué alternativa se recibió y permite aplicar reglas separadas a cada una.', 'function clasificar(valor: string | number): string {\n  return __ANSWER__;\n}\nconsole.log(clasificar(entrada));', 'typeof valor === "string" ? "nombre" : "cantidad"', ['"99"', 'nombre'], ['99', 'cantidad'], ['""', 'nombre']],
    ['Forma un comprobante con el código recibido, ya sea texto o número.', 'Un alias tiene un nombre reutilizable para describir la unión. Una interpolación o conversión explícita puede aceptar las dos variantes sin descartar ninguna.', 'type Codigo = string | number;\nfunction comprobante(codigo: Codigo): string {\n  return __ANSWER__;\n}\nconsole.log(comprobante(entrada));', '"codigo=" + codigo', ['"A-12"', 'codigo=A-12'], ['0', 'codigo=0'], ['"001"', 'codigo=001']],
    ['Convierte el texto de un importe a número. Si ya es numérico, conserva el valor.', 'La comprobación con typeof reduce la unión a un tipo en cada rama. Number convierte la cadena completa; una cadena inválida daría NaN y necesitaría una regla adicional.', 'function importe(valor: string | number): number {\n  return __ANSWER__;\n}\nconsole.log(importe(entrada));', 'typeof valor === "number" ? valor : Number(valor)', ['"12.5"', '12.5'], ['3', '3'], ['"0"', '0']],
  ],
  [
    ['Extrae el alias de una persona definida por la interfaz Perfil.', 'La interfaz describe las propiedades necesarias para usar un objeto. La compatibilidad es estructural, por lo que el objeto puede venir de otra parte si cumple ese contrato.', 'interface Perfil { alias: string; activo: boolean }\nfunction nombre(perfil: Perfil): string {\n  return __ANSWER__;\n}\nconsole.log(nombre(entrada));', 'perfil.alias', ['{ alias: "Ada", activo: true }', 'Ada'], ['{ alias: "Sol", activo: false }', 'Sol'], ['{ alias: "R", activo: true }', 'R']],
    ['Calcula el total de un envío sumando los puntos de su ficha base y el extra de envío.', 'Al extender una interfaz, el nuevo contrato incluye las propiedades de la base. Una instancia del contrato nuevo puede usarse donde solo se necesita la base.', 'interface Base { puntos: number }\ninterface Envio extends Base { extra: number }\nfunction total(envio: Envio): number {\n  return __ANSWER__;\n}\nconsole.log(total(entrada));', 'envio.puntos + envio.extra', ['{ puntos: 10, extra: 2 }', '12'], ['{ puntos: 9, extra: 0 }', '9'], ['{ puntos: 0, extra: 7 }', '7']],
    ['Recupera la temperatura usando el método público de la instancia.', 'Una propiedad private forma parte de los detalles internos de la clase. Un método público puede exponer una lectura o aplicar reglas antes de devolver el dato.', 'class Sensor {\n  constructor(private temperatura: number) {}\n  leer(): number { return this.temperatura; }\n}\nconst sensor = new Sensor(entrada);\nconsole.log(__ANSWER__);', 'sensor.leer()', ['23', '23'], ['-4', '-4'], ['0', '0']],
    ['Devuelve el segundo componente de la coordenada tipada.', 'Una tupla conoce el tipo y la posición de cada componente. Un arreglo normal solo declara el tipo de los elementos y admite una longitud variable.', 'type Coordenada = readonly [number, number];\nfunction vertical(punto: Coordenada): number {\n  return __ANSWER__;\n}\nconsole.log(vertical(entrada));', 'punto[1]', ['[5, 12] as const', '12'], ['[4, -1] as const', '-1'], ['[8, 0] as const', '0']],
    ['Construye una configuración de solo lectura y muestra su identificador.', 'readonly permite inicializar una propiedad y evita reasignaciones desde ese contrato. La protección de TypeScript no congela el objeto de JavaScript durante la ejecución.', 'interface Config { readonly id: number }\nconst config: Config = __ANSWER__;\nconsole.log(config.id);', '{ id: entrada }', ['777', '777'], ['0', '0'], ['43', '43']],
    ['Completa el retorno del método para que muestre el identificador de cada sesión.', 'El constructor inicializa los campos de la instancia. Un campo private se puede leer desde sus propios métodos, incluso si otro objeto no puede acceder a él.', 'class Sesion {\n  constructor(private id: string) {}\n  leerId(): string { return __ANSWER__; }\n}\nconsole.log(new Sesion(entrada).leerId());', 'this.id', ['"alpha"', 'alpha'], ['"beta"', 'beta'], ['"alpha-2"', 'alpha-2']],
  ],
  [
    ['Devuelve el argumento intacto, conservando su tipo en el retorno genérico.', 'El parámetro T representa el tipo concreto de cada llamada. La misma firma puede conservar una cadena, un número o un objeto sin reducirlos a un tipo universal.', 'function identidad<T>(valor: T): T {\n  return __ANSWER__;\n}\nconsole.log(JSON.stringify(identidad(entrada)));', 'valor', ['"Nexo"', '"Nexo"'], ['0', '0'], ['{ id: 4 }', '{"id":4}']],
    ['Coloca la entrada en un contenedor genérico y lee su valor.', 'El parámetro de tipo se usa en la propiedad del contenedor. TypeScript puede inferirlo a partir del argumento, conservando su tipo cuando se vuelve a leer.', 'interface Caja<T> { valor: T }\nfunction guardar<T>(valor: T): Caja<T> {\n  return __ANSWER__;\n}\nconsole.log(JSON.stringify(guardar(entrada).valor));', '{ valor }', ['12', '12'], ['false', 'false'], ['[1, 2]', '[1,2]']],
    ['Devuelve la longitud del argumento, que puede ser texto o un arreglo.', 'Una restricción extends solo impone lo que el cuerpo necesita usar. La propiedad length es suficiente para compartir la lógica entre entradas de distinta estructura.', 'function largo<T extends { length: number }>(valor: T): number {\n  return __ANSWER__;\n}\nconsole.log(largo(entrada));', 'valor.length', ['"casa"', '4'], ['[] as number[]', '0'], ['[1, 2, 3]', '3']],
    ['Inicializa un almacén genérico con la entrada y recupera el dato.', 'Un parámetro de tipo en la clase vincula constructor, campos y métodos. Dos objetos de la misma clase pueden almacenar tipos distintos sin perder esa información.', 'class Almacen<T> {\n  constructor(private dato: T) {}\n  leer(): T { return this.dato; }\n}\nconst almacen = __ANSWER__;\nconsole.log(JSON.stringify(almacen.leer()));', 'new Almacen(entrada)', ['"texto"', '"texto"'], ['true', 'true'], ['{ id: 1 }', '{"id":1}']],
    ['Aplica la actualización parcial al perfil original y devuelve el perfil completo.', 'Partial convierte las propiedades en opcionales en la actualización. Al combinar objetos, el último valor definido para una propiedad reemplaza al anterior.', 'interface Perfil { nombre: string; nivel: number }\nconst base: Perfil = { nombre: "Lia", nivel: 1 };\nconst cambio: Partial<Perfil> = entrada;\nconst actualizado: Perfil = __ANSWER__;\nconsole.log(actualizado.nombre, actualizado.nivel);', '{ ...base, ...cambio }', ['{ nivel: 3 }', 'Lia 3'], ['{}', 'Lia 1'], ['{ nombre: "Ada" }', 'Ada 1']],
    ['Recupera el primer elemento sin restringir el tipo del arreglo. Si está vacío, devuelve undefined.', 'La función vincula el tipo de los elementos con el tipo de retorno. Cuando la entrada está vacía, declarar undefined en el retorno informa al código que llama qué caso debe contemplar.', 'function primero<T>(datos: T[]): T | undefined {\n  return __ANSWER__;\n}\nconsole.log(primero(entrada));', 'datos[0]', ['[8, 9]', '8'], ['[] as number[]', 'undefined'], ['["uno", "dos"]', 'uno']],
  ],
  [
    ['Devuelve el nombre en español del estado que recibe la función.', 'Un enum ofrece miembros con nombres y valores que existen durante la ejecución. Comparar por el miembro evita depender de su número o texto interno.', 'enum Estado { Disponible, Pausado }\nfunction describir(estado: Estado): string {\n  return __ANSWER__;\n}\nconsole.log(describir(Estado[entrada]));', 'estado === Estado.Disponible ? "disponible" : "pausado"', ['"Disponible" as const', 'disponible'], ['"Pausado" as const', 'pausado'], ['"Disponible" as const', 'disponible']],
    ['Devuelve 1 para avanzar y -1 para retroceder.', 'Una unión de literales restringe la entrada a valores concretos. El compilador puede detectar un valor que no pertenece a la lista antes de ejecutar la función.', 'type Movimiento = "avanzar" | "retroceder";\nfunction paso(sentido: Movimiento): number {\n  return __ANSWER__;\n}\nconsole.log(paso(entrada));', 'sentido === "avanzar" ? 1 : -1', ['"avanzar" as const', '1'], ['"retroceder" as const', '-1'], ['"avanzar" as const', '1']],
    ['Devuelve la longitud para texto y el valor absoluto para un número.', 'typeof permite elegir operaciones compatibles con la alternativa actual. Leer length sin estrechar la unión sería inseguro porque los números no tienen esa propiedad.', 'function medida(valor: string | number): number {\n  return __ANSWER__;\n}\nconsole.log(medida(entrada));', 'typeof valor === "string" ? valor.length : Math.abs(valor)', ['"hola"', '4'], ['-7', '7'], ['0', '0']],
    ['Acepta un valor desconocido y muestra su versión en mayúsculas solo cuando sea texto.', 'unknown requiere una comprobación antes de usar métodos propios de un tipo. Una aserción no convierte ni valida lo que llega durante la ejecución.', 'function normalizar(valor: unknown): string {\n  return __ANSWER__;\n}\nconsole.log(normalizar(entrada));', 'typeof valor === "string" ? valor.toUpperCase() : "sin texto"', ['"lima"', 'LIMA'], ['42', 'sin texto'], ['null', 'sin texto']],
    ['Lee la edad de un perfil parcial y devuelve desconocida cuando el dato no está presente.', 'Partial admite objetos que solo contienen parte del contrato. El operador ?? conserva una edad de cero y usa el valor de respaldo únicamente para null o undefined.', 'interface Perfil { nombre: string; edad: number }\nfunction edad(perfil: Partial<Perfil>): number | string {\n  return __ANSWER__;\n}\nconsole.log(edad(entrada));', 'perfil.edad ?? "desconocida"', ['{ edad: 0 }', '0'], ['{ nombre: "Ada" }', 'desconocida'], ['{ edad: 18 }', '18']],
  ],
  [
    ['Crea una promesa de texto que se cumpla con la entrada.', 'Promise<string> describe el valor que se obtendrá al completarse la tarea. No describe el instante en que estará disponible ni permite leerlo como una cadena directamente.', 'const pendiente: Promise<string> = __ANSWER__;\npendiente.then(console.log);', 'Promise.resolve(entrada)', ['"listo"', 'listo'], ['"sin novedades"', 'sin novedades'], ['"en línea"', 'en línea']],
    ['Espera la promesa de entrada y añade el prefijo estado: al valor resuelto.', 'await obtiene el valor resuelto dentro de una función async. Tras la espera, el código maneja una cadena, mientras la función exterior sigue devolviendo una promesa.', 'async function mostrar(pendiente: Promise<string>): Promise<string> {\n  return __ANSWER__;\n}\nmostrar(Promise.resolve(entrada)).then(console.log);', '"estado:" + await pendiente', ['"ok"', 'estado:ok'], ['""', 'estado:'], ['"tarde"', 'estado:tarde']],
    ['Devuelve un objeto con el identificador de entrada desde la función asíncrona.', 'Al tipar Promise<Objeto>, TypeScript comprueba la estructura que se devuelve. Si el consumidor necesita una propiedad, el contrato debe nombrarla y asignarle su tipo.', 'async function cargar(id: number): Promise<{ id: number }> {\n  return __ANSWER__;\n}\ncargar(entrada).then((dato) => console.log(dato.id));', '{ id }', ['11', '11'], ['0', '0'], ['105', '105']],
    ['Resuelve ambas promesas juntas y muestra sus resultados en el orden de entrada.', 'Promise.all conserva las posiciones originales aunque los trabajos terminen en otro orden. Si una promesa se rechaza, el resultado combinado también se rechaza.', 'async function mostrar(datos: readonly [number, string]) {\n  const resultados = await __ANSWER__;\n  console.log(resultados[0], resultados[1]);\n}\nmostrar(entrada);', 'Promise.all([Promise.resolve(datos[0]), Promise.resolve(datos[1])])', ['[2, "dos"] as const', '2 dos'], ['[0, "cero"] as const', '0 cero'], ['[3, "tres"] as const', '3 tres']],
    ['Usa Awaited para asignar el resultado resuelto al tipo correcto y muéstralo.', 'Awaited toma el tipo que se obtiene tras resolver una promesa. Permite reutilizar el contrato de retorno asíncrono para anotar datos ya resueltos.', 'const cargar = (): Promise<number> => Promise.resolve(entrada);\ntype Datos = __ANSWER__;\ncargar().then((valor: Datos) => console.log(valor));', 'Awaited<ReturnType<typeof cargar>>', ['5', '5'], ['0', '0'], ['-2', '-2']],
    ['Devuelve Listo para una entrada verdadera y Pendiente para una falsa desde una función async.', 'Una función async envuelve automáticamente el valor devuelto en una promesa. El tipo explícito del retorno ayuda a mantener estable lo que consume el resto del programa.', 'async function estado(activo: boolean): Promise<string> {\n  return __ANSWER__;\n}\nestado(entrada).then(console.log);', 'activo ? "Listo" : "Pendiente"', ['true', 'Listo'], ['false', 'Pendiente'], ['true', 'Listo']],
  ],
  [
    ['Exporta una constante de configuración a nivel de módulo y muestra el valor.', 'Una declaración export hace que el símbolo esté disponible para otros módulos. Un módulo puede exponer su configuración conservando otros nombres privados a ese archivo.', '__ANSWER__ const estado: string = entrada;\nconsole.log(estado);', 'export', ['"conectado"', 'conectado'], ['"en pausa"', 'en pausa'], ['"local"', 'local']],
    ['Lee la IP de la configuración. Devuelve sin IP si falta el nodo o su IP.', 'El encadenamiento opcional detiene el acceso cuando un objeto intermedio es nulo o indefinido. El operador ?? permite decidir qué texto mostrar cuando falta el dato.', 'interface Red { nodo?: { ip?: string } }\nfunction ip(red: Red): string {\n  return __ANSWER__;\n}\nconsole.log(ip(entrada));', 'red.nodo?.ip ?? "sin IP"', ['{ nodo: { ip: "127.0.0.1" } }', '127.0.0.1'], ['{}', 'sin IP'], ['{ nodo: {} }', 'sin IP']],
    ['Define un tipo mapeado que haga de solo lectura cada propiedad del objeto.', 'Un tipo mapeado recorre las claves del tipo original y reutiliza la anotación de cada propiedad. El modificador readonly cambia cómo se puede escribir por ese contrato.', 'type SoloLectura<T> = { __ANSWER__ };\nconst config: SoloLectura<{ id: number }> = { id: entrada };\nconsole.log(config.id);', 'readonly [K in keyof T]: T[K]', ['5', '5'], ['0', '0'], ['102', '102']],
    ['Limita la clave a propiedades reales de Perfil y devuelve su valor.', 'keyof convierte las claves de un tipo en una unión. Junto con acceso por índice tipado, permite devolver precisamente el valor asociado a la clave solicitada.', 'interface Perfil { nombre: string; edad: number }\nfunction leer<K extends __ANSWER__>(perfil: Perfil, clave: K): Perfil[K] {\n  return perfil[clave];\n}\nconsole.log(leer({ nombre: "Ada", edad: 24 }, entrada));', 'keyof Perfil', ['"nombre" as const', 'Ada'], ['"edad" as const', '24'], ['"nombre" as const', 'Ada']],
    ['Espera el valor que entrega la operación y devuélvelo conservando su tipo.', 'Una función asíncrona genérica puede recibir una operación que produce Promise<T>. Al devolver Promise<T>, conserva el tipo resuelto para cada llamada sin recurrir a any.', 'async function obtener<T>(operacion: () => Promise<T>): Promise<T> {\n  return __ANSWER__;\n}\nobtener(() => Promise.resolve(entrada)).then((valor) => console.log(JSON.stringify(valor)));', 'await operacion()', ['{ id: 3 }', '{"id":3}'], ['false', 'false'], ['"listo"', '"listo"']],
  ],
];

type Quiz = [string, string, string, string, string];
const quizzes: Quiz[][] = [
  [
    ['¿Qué comprueba la anotación string?', 'Que el valor asignado sea texto.', 'Que el texto esté en mayúsculas.', 'Que el valor se convierta al ejecutarse.', 'Que la constante pueda reasignarse.'],
    ['¿Qué tipo infiere TypeScript para let activo = false?', 'boolean', 'number', 'string', 'undefined'],
    ['¿Qué operación tiene resultado numérico?', '3 + 5', '"3" + "5"', '"3" + 5', '3 === 5'],
    ['¿Cómo se lee el primer elemento de puertos: number[]?', 'puertos[0]', 'puertos[1]', 'puertos.length', 'puertos[-1]'],
    ['¿Cuál es el total inicial para sumar un arreglo vacío?', '0', '1', 'undefined', 'El primer elemento.'],
  ],
  [
    ['¿Qué expresa el : string al final de una firma?', 'El tipo de retorno.', 'El nombre del argumento.', 'Un caso opcional.', 'El nombre de la función.'],
    ['¿Qué valor recibe un parámetro opcional que se omite?', 'undefined', 'null', 'false', 'Una cadena vacía.'],
    ['¿Qué devuelve la flecha (n: number) => n + 1 al recibir 4?', '5', '4', 'undefined', 'La cadena n + 1.'],
    ['¿Qué prueba distingue string de number dentro de una unión?', 'typeof valor === "string"', 'valor === "string"', 'Array.isArray(valor)', 'valor instanceof String'],
    ['¿Cuándo es útil un alias de tipo para una unión?', 'Al reutilizar el mismo conjunto de alternativas.', 'Al convertir un número a texto en ejecución.', 'Al ejecutar todas las ramas.', 'Al validar datos externos sin escribir comprobaciones.'],
  ],
  [
    ['¿Qué debe cumplir un objeto para usarse como Perfil?', 'La estructura declarada por Perfil.', 'El mismo nombre que la interfaz.', 'Un constructor vacío.', 'Las propiedades del módulo.'],
    ['¿Qué propiedades tiene una interfaz que extiende otra?', 'Las heredadas y las que añade.', 'Solo las propiedades nuevas.', 'Solo las heredadas.', 'Solo las propiedades opcionales.'],
    ['¿Cómo se puede leer un campo privado desde fuera de la clase?', 'Con un método público que lo exponga.', 'Con la instancia directamente.', 'Reasignando el prototipo.', 'Agregando readonly a la variable local.'],
    ['¿Qué describe [number, string]?', 'Dos posiciones con tipos establecidos.', 'Una lista de longitud arbitraria.', 'Un objeto con claves number y string.', 'Una unión de número y texto.'],
    ['¿Qué hace readonly en el contrato de una propiedad?', 'Impide reasignarla por ese contrato.', 'Impide inicializarla.', 'Congela automáticamente el objeto.', 'Impide leerla desde un método.'],
  ],
  [
    ['¿Qué conserva identidad<T>(valor: T): T?', 'El tipo del argumento aparece en el retorno.', 'Siempre retorna texto.', 'Los argumentos se convierten a unknown.', 'Siempre retorna void.'],
    ['¿Qué tipo tiene la propiedad valor en Caja<number>?', 'number', 'string', 'any', 'Caja<number>'],
    ['¿Qué exige T extends { length: number }?', 'La existencia de un length numérico.', 'Que la entrada sea únicamente un arreglo.', 'Que todas las entradas tengan la misma longitud.', 'Que se use la clase String.'],
    ['¿Qué hace Partial<Perfil>?', 'Vuelve opcionales las propiedades de Perfil.', 'Elimina las propiedades de Perfil.', 'Convierte el objeto en texto.', 'Solo vuelve opcionales las propiedades numéricas.'],
    ['Si primero acepta una lista vacía, ¿qué retorno hace visible ese caso?', 'T | undefined', 'T', 'never', 'string'],
  ],
  [
    ['¿Qué declaración tiene valores disponibles en ejecución?', 'enum Estado { Activo, Pausado }', 'type Estado = "Activo" | "Pausado"', 'interface Estado { activo: boolean }', 'type Estado = keyof Perfil'],
    ['¿Qué entrada es válida para "abrir" | "cerrar"?', '"abrir"', '"ABRIR"', '"abrir ahora"', '42'],
    ['¿Qué tipo tiene valor dentro de la rama typeof valor === "number"?', 'number', 'string', 'boolean', 'unknown'],
    ['¿Qué se debe hacer antes de llamar a toUpperCase sobre un unknown?', 'Comprobar que es string.', 'Llamar al método directamente.', 'Añadir un comentario que diga string.', 'Quitarle espacios.'],
    ['¿Qué devuelve 0 ?? 18?', '0', '18', 'null', 'false'],
  ],
  [
    ['¿Qué significa Promise<string>?', 'La promesa se cumple con un valor de texto.', 'El texto ya está disponible.', 'La promesa solo puede rechazarse con texto.', 'La duración es una cadena.'],
    ['¿Qué valor entrega await Promise.resolve(7)?', '7', 'Una promesa pendiente.', 'undefined', '"7"'],
    ['¿Qué devuelve una función async que hace return { id: 1 }?', 'Una promesa que se cumple con ese objeto.', 'El objeto directamente.', 'Siempre undefined.', 'Una promesa que se cumple con 1.'],
    ['Si dos trabajos de Promise.all acaban en orden inverso, ¿cómo se devuelven?', 'En el orden de entrada.', 'En el orden de finalización.', 'Por duración estimada.', 'Solo devuelve el primero que acabó.'],
    ['¿Qué representa Awaited<Promise<number>>?', 'number', 'Promise<number>', 'Promise<Promise<number>>', 'unknown'],
  ],
  [
    ['¿Qué hace export en el nivel superior de un módulo?', 'Expone una declaración a otros módulos.', 'Copia el valor a todas las variables globales.', 'Ejecuta la declaración dos veces.', 'Convierte la declaración a JSON.'],
    ['Si red.nodo no está definido, ¿qué devuelve red.nodo?.ip?', 'undefined', 'null', 'Una IP vacía.', 'Un error de acceso.'],
    ['¿Qué recorre [K in keyof T] en un tipo mapeado?', 'Las claves del tipo T.', 'Todos los objetos que cumplen T.', 'Los índices de una lista en ejecución.', 'Los nombres de los módulos importados.'],
    ['¿Para qué se usa Perfil[K] con K extends keyof Perfil?', 'Para obtener el tipo asociado a esa clave.', 'Para devolver siempre texto.', 'Para añadir K como propiedad.', 'Para convertir el perfil en un arreglo.'],
    ['¿Qué retorna async function f<T>(op: () => Promise<T>): Promise<T>?', 'Una promesa que conserva el tipo resuelto por op.', 'El argumento op convertido a texto.', 'La duración del trabajo.', 'Una promesa de tipo void.'],
  ],
];

const stages = [
  ['Completa el código', 'Sustituye el marcador dentro de la función.'],
  ['Adapta la implementación', 'Aplica la regla a una entrada distinta.'],
  ['Reconstruye el programa', 'Escribe la implementación completa en el cuerpo de la función.'],
  ['Combina con el paso anterior', 'Comprueba también el contrato que acabas de practicar.'],
] as const;

function withInput(code: string, [input]: Case): string {
  return 'const entrada = ' + input + ';\n' + code;
}

function wrap(code: string): string {
  const body = code.split('\n').map((line) => '  ' + line).join('\n');
  return 'function ejecutar(entrada: typeof caso): void {\n' + body + '\n}';
}

function runCase([input]: Case): string {
  return 'const caso = ' + input + ';\nejecutar(caso);';
}

function task(topic: Topic, id: string, stage: number, title?: string): LessonExerciseSeed {
  const [goal, note, code, answer, ...cases] = topic;
  const sample = cases[stage % cases.length];
  const hidden = cases.find((entry) => entry[1] !== sample[1]) ?? cases[(stage + 1) % cases.length];
  const [label, direction] = stages[stage];
  const prompt = goal + ' ' + direction + '\n\nEntrada de muestra: ' + sample[0] + '.';
  if (code.startsWith('__ANSWER__ const')) {
    return {
      ...practical(id, title ?? label, goal, note, withInput(code, sample), answer, sample[1]),
      mustContain: ['export '],
    };
  }
  const built = practical(id, title ?? label, prompt, note, wrap(code), answer, sample[1]);
  return {
    ...built,
    ...(stage === 2 ? { initialCode: wrap('// Escribe aquí la implementación usando entrada.') } : {}),
    hiddenValidation: {
      sampleHarness: runCase(sample),
      hiddenHarness: runCase(hidden),
      hiddenExpectedOutput: hidden[1],
    },
  };
}

export function enrichTypescript(seed: LanguageSeed): LanguageSeed {
  seed.sections.forEach((unit, unitIndex) => {
    if (unit.lessons.length !== topics[unitIndex].length) {
      throw new Error('TypeScript unit and practice count differ');
    }
    unit.lessons.forEach((lesson, lessonIndex) => {
      const topic = topics[unitIndex][lessonIndex];
      const [goal, note, code, solution, first, edge] = topic;
      const previous = topics[unitIndex][Math.max(0, lessonIndex - 1)];
      const key = 'ts-u' + (unitIndex + 1) + '-l' + (lessonIndex + 1);
      const practice = stages.map((_, index) =>
        task(index === 3 ? previous : topic, key + '-p' + (index + 1), index),
      );
      lesson.content = {
        theory: lesson.content.theory + '\n\n' + note + '\n\n' + goal + ' Predice el tipo de los datos y comprueba la salida del programa al cambiar la entrada.',
        context: unit.concept.description + ' ' + goal + ' Los ejemplos usan dos entradas para mostrar qué se conserva al cambiar los datos.',
        comparison: note,
        instructions: practice[0].prompt,
        initialCode: practice[0].initialCode,
        expectedOutput: practice[0].expectedOutput,
        examples: [first, edge].map((input, index) => ({
          id: 'ejemplo-' + (index + 1),
          title: index === 0 ? 'Caso directo' : 'Comprueba otra entrada',
          explanation: index === 0 ? goal : note,
          code: withInput(code.replace('__ANSWER__', solution), input),
          expectedOutput: input[1],
        })),
        exercises: practice,
      };
    });
    unit.exam = {
      title: 'Examen · ' + unit.concept.title,
      description: 'Interpreta contratos de TypeScript e implementa dos soluciones con entradas distintas.',
      theoryQuestions: quizzes[unitIndex].map(([prompt, answer, a, b, c], index) =>
        question('pregunta-' + (index + 1), prompt, answer, [a, b, c], 'La respuesta es «' + answer + '».')),
      practicalTasks: topics[unitIndex].slice(-2).map((topic, index) =>
        task(topic, 'practica-' + (index + 1), 2, index === 0 ? 'Implementa el contrato' : 'Resuelve el caso de integración')),
    };
  });
  return seed;
}
