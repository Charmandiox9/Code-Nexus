import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit6: SectionSeed = {
  "concept": {
    "slug": "poo-y-clases-js",
    "previousSlugs": [
      "advanced"
    ],
    "title": "`this`, prototipos, clases e iteración avanzada",
    "description": "`this`, prototipos, clases e iteración avanzada",
    "orderIndex": 6
  },
  "lessons": [
    {
      "title": "Contexto `this`, `.bind()`, `.call()`, `.apply()` y comportamiento en arrow functions",
      "previousTitles": [
        "Definir métodos que usan this",
        "Invocaciones de Métodos",
        "Vincular el valor de this",
        "La Palabra Clave 'this'",
        "Llamar una declaración de función antes",
        "Mecánicas de Hoisting"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "Cuando pasas un método de objeto (`usuario.saludar`) como callback a otra función o temporizador, el método se desvincula del objeto y `this` se vuelve `undefined`. Entender `this` y `.bind()` evita errores silenciosos en controladores y manejadores de eventos.",
        "theory": "En una función tradicional (`function`), **`this` no depende de dónde se definió la función, sino de cómo se la llama**:\n1. **Llamada como método (`obj.fn()`)**: `this` apunta al objeto a la izquierda del punto (`obj`).\n2. **Llamada suelta (`const ref = obj.fn; ref()`)**: sin receptor a la izquierda, `this` es `undefined` (en modo estricto) o el objeto global.\n3. **Enlace explícito**:\n   - **`fn.call(receptor, arg1, arg2)`**: invoca inmediatamente `fn` con `this === receptor` pasando argumentos sueltos.\n   - **`fn.apply(receptor, [arg1, arg2])`**: idéntico a `.call()`, pero recibe los argumentos en un **arreglo**.\n   - **`fn.bind(receptor)`**: **no ejecuta** la función; devuelve una **nueva función** con `this` permanentemente ligado a `receptor`.\n4. **Arrow functions (`=>`)**: **no tienen su propio `this`**; capturan el `this` del ámbito léxico donde fueron creadas (por eso son ideales dentro de métodos para callbacks como `.map()` o `setTimeout()`, pero inadecuadas como métodos directos de un objeto literal).",
        "comparison": "- **Confundir `.bind()` con `.call()`**: `obj.fn.bind(otro)` devuelve una función sin ejecutarla aún; `obj.fn.call(otro)` la ejecuta de inmediato.\n- **Usar arrow function como método de un objeto literal**: `const user = { nombre: \"Ada\", decir: () => this.nombre };` lee `this` del módulo exterior (`undefined`), no de `user`.\n- **Extraer un método sin `.bind()`**: `const fn = cuenta.leer; fn();` pierde el enlace con `cuenta` y falla al leer `this`.",
        "instructions": "Dada la función `etiqueta(area)` y `empleado = { nombre: \"Sofía\" }`, usa `.call()` para imprimir `Sofía [Backend]`.",
        "initialCode": "function etiqueta(area) {\n  return `${this.nombre} [${area}]`;\n}\nconst empleado = { nombre: \"Sofía\" };\n// Usa .call() para imprimir \"Sofía [Backend]\"",
        "expectedOutput": "Sofía [Backend]",
        "examples": [
          {
            "id": "js-u6-l1-example-1",
            "title": "`.call()`, `.apply()` y `.bind()` en acción",
            "explanation": "**Ejemplo 1 (`js-u6-l1-example-1`) — `.call()`, `.apply()` y `.bind()` en acción**\nCompartimos una función de saludo entre objetos distintos y fijamos un método extraído.",
            "code": "function presentar(saludo, signo) {\n  return `${saludo}, ${this.nombre}${signo}`;\n}\n\nconst ada = { nombre: \"Ada\" };\nconst lin = { nombre: \"Lin\" };\n\nconsole.log(presentar.call(ada, \"Hola\", \"!\"));\nconsole.log(presentar.apply(lin, [\"Buenas\", \".\"]));\n\nconst saludarAda = presentar.bind(ada, \"Bienvenida\");\nconsole.log(saludarAda(\"!\"));",
            "expectedOutput": "Hola, Ada!\nBuenas, Lin.\nBienvenida, Ada!"
          },
          {
            "id": "js-u6-l1-example-2",
            "title": "Arrow function heredando `this` léxico dentro de un método",
            "explanation": "**Ejemplo 2 (`js-u6-l1-example-2`) — Arrow function heredando `this` léxico dentro de un método**\nUna arrow function dentro de `.map()` conserva el `this` del método `formatearTodos()`.",
            "code": "const equipo = {\n  prefijo: \"DEV\",\n  miembros: [\"Ana\", \"Leo\"],\n  formatearTodos() {\n    return this.miembros.map(m => `${this.prefijo}:${m}`);\n  },\n};\n\nconsole.log(equipo.formatearTodos().join(\" \"));",
            "expectedOutput": "DEV:Ana DEV:Leo"
          }
        ],
        "exercises": [
          {
            "id": "js-u6-l1-ex1",
            "title": "Invocar con `.call()` pasando receptor y argumentos",
            "prompt": "Dada la función `etiqueta(area)` y `empleado = { nombre: \"Sofía\" }`, usa `.call()` para imprimir `Sofía [Backend]`.",
            "hint": "`console.log(etiqueta.call(empleado, \"Backend\"));`.",
            "initialCode": "function etiqueta(area) {\n  return `${this.nombre} [${area}]`;\n}\nconst empleado = { nombre: \"Sofía\" };\n// Usa .call() para imprimir \"Sofía [Backend]\"",
            "expectedOutput": "Sofía [Backend]",
            "referenceSolution": "function etiqueta(area) {\n  return `${this.nombre} [${area}]`;\n}\nconst empleado = { nombre: \"Sofía\" };\nconsole.log(etiqueta.call(empleado, \"Backend\"));",
            "mustContain": [
              ".call("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u6-l1-ex2",
            "title": "Reutilizar una función con `.apply()`",
            "prompt": "Tienes `sumarConBase(a, b) { return this.base + a + b; }`, `config = { base: 100 }` y `extras = [15, 25]`. Calcula e imprime el resultado usando `.apply()`.",
            "hint": "`console.log(sumarConBase.apply(config, extras));`.",
            "initialCode": "function sumarConBase(a, b) {\n  return this.base + a + b;\n}\nconst config = { base: 100 };\nconst extras = [15, 25];\n// Invoca sumarConBase usando .apply()",
            "expectedOutput": "140",
            "referenceSolution": "function sumarConBase(a, b) {\n  return this.base + a + b;\n}\nconst config = { base: 100 };\nconst extras = [15, 25];\n// Invoca sumarConBase usando .apply()\nconsole.log(sumarConBase.apply(config, extras));",
            "mustContain": [
              ".apply("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u6-l1-ex3",
            "title": "Reparar método desvinculado y arrow function mal ubicada",
            "prompt": "`reloj.leer` fue escrito como arrow function (por lo que `this.zona` es `undefined`) y además se pasó suelto a `ejecutar`. Conviértelo en método tradicional `leer()` y vincúlalo con `.bind(reloj)` al pasarlo a `ejecutar` para imprimir `UTC`.",
            "hint": "Define `leer() { return this.zona; }` y llama `ejecutar(reloj.leer.bind(reloj))`.",
            "initialCode": "const reloj = {\n  zona: \"UTC\",\n  leer: () => this?.zona,\n};\n\nfunction ejecutar(fn) {\n  return fn();\n}\n\nconsole.log(ejecutar(reloj.leer));",
            "expectedOutput": "UTC",
            "referenceSolution": "const reloj={zona:\"UTC\",leer(){return this.zona;}};function ejecutar(fn){return fn();}console.log(ejecutar(reloj.leer.bind(reloj)));",
            "mustContain": [
              ".bind("
            ],
            "mustNotContain": [
              "=>"
            ]
          },
          {
            "id": "js-u6-l1-ex4",
            "title": "Formateador de método con arrow interna y `.bind()`",
            "prompt": "Completa `carpeta.listar()` para que devuelva `this.archivos.map(a => \\`${this.ruta}/${a}\\`)` unido por `\", \"`. Luego vincula `carpeta.listar` con `.bind(carpeta)` dentro de `imprimir(fn)` para mostrar `/app/a.js, /app/b.js`.",
            "hint": "`return this.archivos.map(a => \\`${this.ruta}/${a}\\`).join(\", \");` y `imprimir(carpeta.listar.bind(carpeta));`.",
            "initialCode": "const carpeta = {\n  ruta: \"/app\",\n  archivos: [\"a.js\", \"b.js\"],\n  listar() {\n    // Usa .map() con arrow function leyendo this.ruta\n  },\n};\n\nfunction imprimir(fn) {\n  console.log(fn());\n}\n\n// Llama a imprimir pasando carpeta.listar vinculado con .bind()",
            "expectedOutput": "/app/a.js, /app/b.js",
            "referenceSolution": "const carpeta={ruta:\"/app\",archivos:[\"a.js\",\"b.js\"],listar(){return this.archivos.map(a=>`${this.ruta}/${a}`).join(\", \");}};function imprimir(fn){console.log(fn());}imprimir(carpeta.listar.bind(carpeta));",
            "mustContain": [
              ".map(",
              "=>",
              ".bind("
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Prototipos y clases ES2022 (`class`, `constructor`, `extends`, `super`, getters/setters, campos privados `#`)",
      "previousTitles": [
        "Consultar propiedades en la cadena de prototipos",
        "Prototipos"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 250,
      "content": {
        "context": "Al modelar cuentas bancarias, entidades de dominio o clientes de servicios, necesitas garantizar invariantes (por ejemplo, que un saldo no quede negativo o que un campo interno no se altere desde fuera) combinando reutilización por herencia y encapsulación estricta.",
        "theory": "Bajo el capó, JavaScript es un lenguaje basado en **prototipos**: cada objeto tiene un enlace interno hacia otro objeto (su prototipo). Si buscas una propiedad que no existe en la instancia, el motor sube por la **cadena de prototipos** hasta encontrarla o llegar a `null`.\n\nLa sintaxis **`class`** (y sus extensiones ES2022 en Node 20) ofrece una interfaz clara sobre este mecanismo:\n- **`constructor(...)`**: inicializa el estado propio de cada instancia creada con `new MiClase(...)`.\n- **Métodos de instancia**: viven en `MiClase.prototype` y se comparten entre todas las instancias sin duplicar funciones en memoria.\n- **Campos privados (`#campo`)**: declarados arriba en el cuerpo de la clase; solo son accesibles desde **dentro** de la clase. Intentar leer `instancia.#campo` desde fuera lanza `SyntaxError`.\n- **`get` y `set`**: permiten exponer lecturas calculadas o validaciones al asignar como si fueran propiedades (`obj.saldo`, `obj.nivel = 5`).\n- **`extends` y `super`**: una subclase hereda métodos del padre; en su `constructor`, debe llamar a **`super(...)`** antes de usar `this`.",
        "comparison": "- **Usar `this` antes de `super()` en una subclase**: lanza `ReferenceError: Must call super constructor in derived class`.\n- **Declarar propiedad `_saldo` creyendo que es privada**: el guion bajo `_` es solo una convención; `#saldo` sí impone privacidad real en el motor JS.\n- **Recursión infinita en un `setter`**: escribir `set edad(v) { this.edad = v; }` vuelve a invocar el mismo `setter` hasta agotar la pila. El valor real debe guardarse en `#edad` (o `_edad`).",
        "instructions": "Crea la clase `Producto` con `constructor(nombre, precio)` que guarde `this.nombre` y `this.precio`, y un método `etiqueta()` que devuelva `${this.nombre}: $${this.precio}`. Instancia `new Producto(\"SSD\", 80)` e imprime `etiqueta()`.",
        "initialCode": "// Define class Producto e imprime new Producto(\"SSD\", 80).etiqueta()",
        "expectedOutput": "SSD: $80",
        "examples": [
          {
            "id": "js-u6-l2-example-1",
            "title": "Clase ES2022 con campo privado `#`, `get` y `set`",
            "explanation": "**Ejemplo 1 (`js-u6-l2-example-1`) — Clase ES2022 con campo privado `#`, `get` y `set`**\nProtegemos el progreso con un campo privado y validamos el rango en el `setter`.",
            "code": "class Progreso {\n  #porcentaje = 0;\n\n  constructor(inicial = 0) {\n    this.porcentaje = inicial;\n  }\n\n  get porcentaje() {\n    return `${this.#porcentaje}%`;\n  }\n\n  set porcentaje(valor) {\n    if (valor >= 0 && valor <= 100) {\n      this.#porcentaje = valor;\n    }\n  }\n}\n\nconst p = new Progreso(40);\np.porcentaje = 150; // ignorado por validación\nconsole.log(p.porcentaje);",
            "expectedOutput": "40%"
          },
          {
            "id": "js-u6-l2-example-2",
            "title": "Herencia con `extends`, `super` y cadena de prototipos",
            "explanation": "**Ejemplo 2 (`js-u6-l2-example-2`) — Herencia con `extends`, `super` y cadena de prototipos**\nUna subclase amplía el constructor y el método del padre mediante `super`.",
            "code": "class Vehiculo {\n  constructor(marca) {\n    this.marca = marca;\n  }\n  describir() {\n    return `Vehículo ${this.marca}`;\n  }\n}\n\nclass Electrico extends Vehiculo {\n  constructor(marca, bateria) {\n    super(marca);\n    this.bateria = bateria;\n  }\n  describir() {\n    return `${super.describir()} (${this.bateria} kWh)`;\n  }\n}\n\nconst auto = new Electrico(\"Nexo\", 75);\nconsole.log(auto.describir(), \"| Prototipo heredado:\", auto instanceof Vehiculo);",
            "expectedOutput": "Vehículo Nexo (75 kWh) | Prototipo heredado: true"
          }
        ],
        "exercises": [
          {
            "id": "js-u6-l2-ex1",
            "title": "Clase `Producto` con constructor y método",
            "prompt": "Crea la clase `Producto` con `constructor(nombre, precio)` que guarde `this.nombre` y `this.precio`, y un método `etiqueta()` que devuelva `${this.nombre}: $${this.precio}`. Instancia `new Producto(\"SSD\", 80)` e imprime `etiqueta()`.",
            "hint": "`etiqueta() { return \\`${this.nombre}: $${this.precio}\\`; }`.",
            "initialCode": "// Define class Producto e imprime new Producto(\"SSD\", 80).etiqueta()",
            "expectedOutput": "SSD: $80",
            "referenceSolution": "class Producto{constructor(nombre,precio){this.nombre=nombre;this.precio=precio;}etiqueta(){return `${this.nombre}: $${this.precio}`;}}console.log(new Producto(\"SSD\",80).etiqueta());",
            "mustContain": [
              "class Producto",
              "constructor(",
              "new Producto("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u6-l2-ex2",
            "title": "Encapsulación real con campo privado `#` y `get`",
            "prompt": "Crea la clase `CajaFuerte` con `#codigo` inicializado en el `constructor(codigo)` y un método `verificar(intento)` que retorne `intento === this.#codigo`, además de un getter `get longitud()` que retorne `this.#codigo.length`. Imprime `caja.longitud` y `caja.verificar(\"1234\")` para `new CajaFuerte(\"1234\")`.",
            "hint": "Declara `#codigo;` al inicio de la clase y asígnalo en `constructor(codigo) { this.#codigo = codigo; }`.",
            "initialCode": "// Implementa class CajaFuerte con campo privado #codigo",
            "expectedOutput": "4 true",
            "referenceSolution": "class CajaFuerte{#codigo;constructor(codigo){this.#codigo=codigo;}verificar(intento){return intento===this.#codigo;}get longitud(){return this.#codigo.length;}}const caja=new CajaFuerte(\"1234\");console.log(caja.longitud,caja.verificar(\"1234\"));",
            "mustContain": [
              "#codigo",
              "get longitud()"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u6-l2-ex3",
            "title": "Reparar `super()` y recursión infinita en `setter`",
            "prompt": "El código falla por usar `this` antes de `super()` en `UsuarioVip` y por una recursión infinita en `set puntos`. Corrígelo usando `#puntos` y llamando a `super(nombre)` primero para imprimir `Ada: 50`.",
            "hint": "Mueve `super(nombre);` a la primera línea del constructor y asigna `this.#puntos = v;` dentro del setter.",
            "initialCode": "class Usuario {\n  constructor(nombre) {\n    this.nombre = nombre;\n  }\n}\n\nclass UsuarioVip extends Usuario {\n  #puntos = 0;\n  constructor(nombre, puntos) {\n    this.puntos = puntos;\n    super(nombre);\n  }\n  get puntos() { return this.#puntos; }\n  set puntos(v) { this.puntos = v; }\n}\n\nconst u = new UsuarioVip(\"Ada\", 50);\nconsole.log(`${u.nombre}: ${u.puntos}`);",
            "expectedOutput": "Ada: 50",
            "referenceSolution": "class Usuario{constructor(nombre){this.nombre=nombre;}}class UsuarioVip extends Usuario{#puntos=0;constructor(nombre,puntos){super(nombre);this.puntos=puntos;}get puntos(){return this.#puntos;}set puntos(v){this.#puntos = v;}}const u=new UsuarioVip(\"Ada\",50);console.log(`${u.nombre}: ${u.puntos}`);",
            "mustContain": [
              "super(nombre)",
              "this.#puntos = v"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u6-l2-ex4",
            "title": "Jerarquía de notificaciones con `extends` y `super.enviar()`",
            "prompt": "Crea `Notificacion` con `constructor(canal)` y `enviar(texto)` que devuelva `[${this.canal}] ${texto}`. Crea `NotificacionUrgente extends Notificacion` que reciba `(canal, prioridad)` en su constructor (guardando `prioridad` en `#prioridad`) y sobrescriba `enviar(texto)` llamando a `super.enviar(texto)` para retornar `(${this.#prioridad}) ${super.enviar(texto)}`. Imprime el resultado de `new NotificacionUrgente(\"SMS\", \"ALTA\").enviar(\"Caída\")`.",
            "hint": "`super(canal); this.#prioridad = prioridad;` y en `enviar(texto)` retorna `` `(${this.#prioridad}) ${super.enviar(texto)}` ``.",
            "initialCode": "// Implementa Notificacion y NotificacionUrgente",
            "expectedOutput": "(ALTA) [SMS] Caída",
            "referenceSolution": "class Notificacion{constructor(canal){this.canal=canal;}enviar(texto){return `[${this.canal}] ${texto}`;}}class NotificacionUrgente extends Notificacion{#prioridad;constructor(canal,prioridad){super(canal);this.#prioridad=prioridad;}enviar(texto){return `(${this.#prioridad}) ${super.enviar(texto)}`;}}console.log(new NotificacionUrgente(\"SMS\",\"ALTA\").enviar(\"Ca\\u00edda\"));",
            "mustContain": [
              "extends Notificacion",
              "super(",
              "super.enviar(",
              "#prioridad"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Símbolos, iteradores y funciones generadoras",
      "previousTitles": [],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 250,
      "content": {
        "context": "Cuando procesas rangos numéricos enormes o paginaciones por lotes, construir un arreglo completo de golpe desperdicia memoria. Los generadores e iteradores personalizados producen cada elemento **bajo demanda**, integrándose de forma nativa con `for...of` y desestructuración.",
        "theory": "1. **`Symbol`**: tipo primitivo que crea un identificador **garantizadamente único** (`Symbol(\"id\") !== Symbol(\"id\")`). Es útil para añadir metadatos sin chocar con propiedades existentes. Además, JavaScript define **símbolos bien conocidos** (*well-known symbols*) como **`Symbol.iterator`** para conectar objetos propios con la sintaxis del lenguaje.\n2. **Protocolo iterable**: cualquier objeto que defina un método `[Symbol.iterator]()` que devuelva un iterador (un objeto con `.next()` que retorna `{ value, done }`) puede recorrerse con `for (const x of miObjeto)` y expandirse con `[...miObjeto]`.\n3. **Funciones generadoras (`function*`)**: simplifican enormemente la creación de iteradores.\n   - Al llamarla, **no ejecuta su cuerpo de inmediato**, sino que devuelve un objeto generador (que es tanto iterador como iterable).\n   - Cada llamada a `.next()` avanza hasta el siguiente **`yield valor`**, pausa la ejecución conservando sus variables locales y entrega `{ value: valor, done: false }`. Al terminar la función, entrega `{ value: undefined, done: true }`.",
        "comparison": "- **Esperar que `Symbol(\"x\") === Symbol(\"x\")`**: cada llamada a `Symbol()` crea un símbolo único distinto; la cadena `\"x\"` es solo una descripción para depuración.\n- **Confundir `return` con `yield` en un generador**: `yield` pausa y entrega un elemento de la secuencia; `return` termina inmediatamente el generador marcando `done: true` (por lo que `for...of` **no incluye** el valor de `return`).\n- **Reutilizar un generador agotado**: una vez que un generador llega al final (`done: true`), volver a iterarlo con `for...of` no produce elementos; debes invocar la función generadora otra vez.",
        "instructions": "Escribe `function* semaforo()` que ceda en orden `\"rojo\"`, `\"amarillo\"` y `\"verde\"` con `yield`. Recorre `semaforo()` usando `[...semaforo()]` e imprime la unión por `\" -> \"`.",
        "initialCode": "// Define function* semaforo() e imprime \"rojo -> amarillo -> verde\"",
        "expectedOutput": "rojo -> amarillo -> verde",
        "examples": [
          {
            "id": "js-u6-l3-example-1",
            "title": "`Symbol` único y generador simple con `yield`",
            "explanation": "**Ejemplo 1 (`js-u6-l3-example-1`) — `Symbol` único y generador simple con `yield`**\nComprobamos la unicidad de `Symbol` y avanzamos manualmente un generador paso a paso con `.next()`.",
            "code": "const idA = Symbol(\"etiqueta\");\nconst idB = Symbol(\"etiqueta\");\n\nfunction* pasos() {\n  yield \"Preparar\";\n  yield \"Ejecutar\";\n}\n\nconst it = pasos();\nconsole.log(idA === idB);\nconsole.log(it.next().value, \"->\", it.next().value, \"->\", it.next().done);",
            "expectedOutput": "false\nPreparar -> Ejecutar -> true"
          },
          {
            "id": "js-u6-l3-example-2",
            "title": "Clase iterable personalizada con `[Symbol.iterator]` y `function*`",
            "explanation": "**Ejemplo 2 (`js-u6-l3-example-2`) — Clase iterable personalizada con `[Symbol.iterator]` y `function*`**\nImplementamos un rango iterable aprovechando `* [Symbol.iterator]()` para usar `for...of` y `[...rango]` directamente.",
            "code": "class Rango {\n  constructor(inicio, fin) {\n    this.inicio = inicio;\n    this.fin = fin;\n  }\n\n  *[Symbol.iterator]() {\n    for (let n = this.inicio; n <= this.fin; n++) {\n      yield n;\n    }\n  }\n}\n\nconst r = new Rango(3, 6);\nconsole.log([...r].join(\"-\"));",
            "expectedOutput": "3-4-5-6"
          }
        ],
        "exercises": [
          {
            "id": "js-u6-l3-ex1",
            "title": "Generador básico de tres estados",
            "prompt": "Escribe `function* semaforo()` que ceda en orden `\"rojo\"`, `\"amarillo\"` y `\"verde\"` con `yield`. Recorre `semaforo()` usando `[...semaforo()]` e imprime la unión por `\" -> \"`.",
            "hint": "`function* semaforo() { yield \"rojo\"; yield \"amarillo\"; yield \"verde\"; }`.",
            "initialCode": "// Define function* semaforo() e imprime \"rojo -> amarillo -> verde\"",
            "expectedOutput": "rojo -> amarillo -> verde",
            "referenceSolution": "function* semaforo(){yield \"rojo\";yield \"amarillo\";yield \"verde\";}console.log([...semaforo()].join(\" -> \"));",
            "mustContain": [
              "function*",
              "yield"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u6-l3-ex2",
            "title": "Generador infinito controlado de pares",
            "prompt": "Crea `function* pares()` con un `while (true)` que emita `0, 2, 4, 6...` bajo demanda. Llama `const g = pares();` y toma los 4 primeros valores con `.next().value` para imprimir `0 2 4 6`.",
            "hint": "Declara `let n = 0;` y dentro de `while (true)` haz `yield n; n += 2;`.",
            "initialCode": "function* pares() {\n  // Emite 0, 2, 4... de manera perezosa\n}\n\nconst g = pares();\nconsole.log(g.next().value, g.next().value, g.next().value, g.next().value);",
            "expectedOutput": "0 2 4 6",
            "referenceSolution": "function* pares(){let n=0;while(true){yield n;n+=2;}}const g=pares();console.log(g.next().value,g.next().value,g.next().value,g.next().value);",
            "mustContain": [
              "function*",
              "yield",
              ".next()"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u6-l3-ex3",
            "title": "Reparar `Symbol` repetido y `return` en lugar de `yield`",
            "prompt": "El generador `lotes()` devuelve vacío en `[...lotes()]` porque usó `return` en lugar de `yield`, y además `clave1` y `clave2` son cadenas iguales en vez de símbolos únicos. Corrígelo para imprimir `false | L1,L2`.",
            "hint": "Usa `Symbol(\"meta\")` para `clave1` y `clave2`, y cambia `return` por `yield` en `lotes()`.",
            "initialCode": "const clave1 = \"meta\";\nconst clave2 = \"meta\";\n\nfunction* lotes() {\n  return \"L1\";\n  return \"L2\";\n}\n\nconsole.log(`${clave1 === clave2} | ${[...lotes()].join(\",\")}`);",
            "expectedOutput": "false | L1,L2",
            "referenceSolution": "const clave1=Symbol(\"meta\"),clave2=Symbol(\"meta\");function* lotes(){yield \"L1\";yield \"L2\";}console.log(`${clave1===clave2} | ${[...lotes()].join(\",\")}`);",
            "mustContain": [
              "Symbol(",
              "yield"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u6-l3-ex4",
            "title": "Colección de páginas iterable con `[Symbol.iterator]`",
            "prompt": "Crea la clase `CuentaRegresiva` que reciba `inicio` en su constructor e implemente `*[Symbol.iterator]()` para ceder desde `this.inicio` hasta `1` (descendiendo de 1 en 1). Recorre `new CuentaRegresiva(4)` con `for...of` para acumular e imprimir `4-3-2-1`.",
            "hint": "Dentro de `*[Symbol.iterator]()`, escribe `for (let n = this.inicio; n >= 1; n--) yield n;`.",
            "initialCode": "class CuentaRegresiva {\n  // Implementa constructor y *[Symbol.iterator]()\n}\n\nconst salida = [];\nfor (const n of new CuentaRegresiva(4)) {\n  salida.push(n);\n}\nconsole.log(salida.join(\"-\"));",
            "expectedOutput": "4-3-2-1",
            "referenceSolution": "class CuentaRegresiva{constructor(inicio){this.inicio=inicio;}*[Symbol.iterator](){for(let n=this.inicio;n>=1;n--)yield n;}}const salida=[];for(const n of new CuentaRegresiva(4))salida.push(n);console.log(salida.join(\"-\"));",
            "mustContain": [
              "Symbol.iterator",
              "yield",
              "for"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Errores personalizados y manejo síncrono estructurado",
      "previousTitles": [],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 250,
      "content": {
        "context": "En servicios backend o librerías reutilizables, devolver `null` o `-1` ante una entrada inválida oculta la raíz del problema. Modelar errores de dominio específicos (con código, nombre propio y causa original adjunta) permite manejar fallos esperados sin silenciar errores inesperados de programación.",
        "theory": "JavaScript incluye una jerarquía estándar de errores para comunicar fallos de forma explícita:\n- **`Error`**: clase base para fallos generales (`new Error(\"Mensaje\")`).\n- **`TypeError`**: cuando un argumento o valor no tiene el tipo esperado (ej. recibir texto donde se esperaba número).\n- **`RangeError`**: cuando un valor numérico está fuera del rango permitido (ej. divisor `0` o edad negativa).\n\nFlujo de control con **`try / catch / finally`**:\n- **`try`**: envuelve el código susceptible de fallar mediante `throw`.\n- **`catch (err)`**: intercepta la excepción lanzada; es buena práctica inspeccionar `err instanceof MiError` y **relanzar** (`throw err`) cualquier error desconocido para no ocultar bugs reales.\n- **`finally`**: se ejecuta **siempre**, haya habido error o no (incluso si hay `return`), ideal para liberar recursos o cerrar registros.\n\n**Errores personalizados ES2022 (`extends Error` + `{ cause }`)**:\n```javascript\nclass DominioError extends Error {\n  constructor(mensaje, opciones) {\n    super(mensaje, opciones);\n    this.name = \"DominioError\";\n  }\n}\n```\nPasar `{ cause: origen }` a `super(mensaje, { cause })` conserva el error técnico original en `err.cause` mientras expones un mensaje claro de dominio.",
        "comparison": "- **Lanzar cadenas o números (`throw \"fallo\"`)**: pierde la traza (`stack`), `.name`, `.message` y rompe comprobaciones con `instanceof Error`. Lanza siempre instancias de `Error` o subclases.\n- **Olvidar asignar `this.name = \"MiError\"` en la subclase**: sin esa asignación explícita, `err.name` sigue siendo `\"Error\"` aunque herede de `Error`.\n- **Tragarse todos los errores en `catch`**: capturar sin verificar `instanceof` oculta `ReferenceError` o `TypeError` accidentales; filtra el tipo que sabes manejar y relanza el resto.",
        "instructions": "Completa `dividir(a, b)` para lanzar `new TypeError(\"Los operandos deben ser números\")` si `typeof a !== \"number\" || typeof b !== \"number\"`, y `new RangeError(\"No se puede dividir entre cero\")` si `b === 0`. Ejecuta el bucle incluido para imprimir los tres casos.",
        "initialCode": "function dividir(a, b) {\n  // Lanza TypeError o RangeError según corresponda y retorna a / b\n}\n\nfor (const par of [[10, \"2\"], [10, 0], [10, 2]]) {\n  try {\n    console.log(\"Resultado:\", dividir(par[0], par[1]));\n  } catch (e) {\n    console.log(e.name + \":\", e.message);\n  }\n}",
        "expectedOutput": "TypeError: Los operandos deben ser números\nRangeError: No se puede dividir entre cero\nResultado: 5",
        "examples": [
          {
            "id": "js-u6-l4-example-1",
            "title": "`TypeError`, `RangeError` y `try / catch / finally`",
            "explanation": "**Ejemplo 1 (`js-u6-l4-example-1`) — `TypeError`, `RangeError` y `try / catch / finally`**\nValidamos entradas con tipos nativos de error y procesamos cada intento en un bloque estructurado.",
            "code": "function asignarEdad(valor) {\n  if (typeof valor !== \"number\" || Number.isNaN(valor)) {\n    throw new TypeError(\"La edad debe ser numérica\");\n  }\n  if (valor < 0 || valor > 120) {\n    throw new RangeError(\"Edad fuera de rango (0-120)\");\n  }\n  return valor;\n}\n\nfor (const entrada of [\"20\", 150, 28]) {\n  try {\n    console.log(\"OK:\", asignarEdad(entrada));\n  } catch (err) {\n    console.log(err.name + \":\", err.message);\n  } finally {\n    // Limpieza garantizada tras cada intento\n  }\n}",
            "expectedOutput": "TypeError: La edad debe ser numérica\nRangeError: Edad fuera de rango (0-120)\nOK: 28"
          },
          {
            "id": "js-u6-l4-example-2",
            "title": "`CustomError extends Error`, `this.name`, `instanceof` y `{ cause }`",
            "explanation": "**Ejemplo 2 (`js-u6-l4-example-2`) — `CustomError extends Error`, `this.name`, `instanceof` y `{ cause }`**\nDefinimos un error de dominio con campo adicional y encadenamos la causa original de `JSON.parse`.",
            "code": "class ConfigError extends Error {\n  constructor(mensaje, campo, opciones) {\n    super(mensaje, opciones);\n    this.name = \"ConfigError\";\n    this.campo = campo;\n  }\n}\n\ntry {\n  try {\n    JSON.parse(\"{invalido\");\n  } catch (origen) {\n    throw new ConfigError(\"Archivo de configuración corrupto\", \"puerto\", { cause: origen });\n  }\n} catch (err) {\n  console.log(err instanceof ConfigError, err.name, err.campo);\n  console.log(\"Causa:\", err.cause.name);\n}",
            "expectedOutput": "true ConfigError puerto\nCausa: SyntaxError"
          }
        ],
        "exercises": [
          {
            "id": "js-u6-l4-ex1",
            "title": "Validar operandos con `TypeError` y `RangeError`",
            "prompt": "Completa `dividir(a, b)` para lanzar `new TypeError(\"Los operandos deben ser números\")` si `typeof a !== \"number\" || typeof b !== \"number\"`, y `new RangeError(\"No se puede dividir entre cero\")` si `b === 0`. Ejecuta el bucle incluido para imprimir los tres casos.",
            "hint": "Primero valida `typeof` con `TypeError`, luego `b === 0` con `RangeError` y al final `return a / b;`.",
            "initialCode": "function dividir(a, b) {\n  // Lanza TypeError o RangeError según corresponda y retorna a / b\n}\n\nfor (const par of [[10, \"2\"], [10, 0], [10, 2]]) {\n  try {\n    console.log(\"Resultado:\", dividir(par[0], par[1]));\n  } catch (e) {\n    console.log(e.name + \":\", e.message);\n  }\n}",
            "expectedOutput": "TypeError: Los operandos deben ser números\nRangeError: No se puede dividir entre cero\nResultado: 5",
            "referenceSolution": "function dividir(a, b) {\n  if (typeof a !== \"number\" || typeof b !== \"number\") throw new TypeError(\"Los operandos deben ser n\\u00fameros\");\n  if (b === 0) throw new RangeError(\"No se puede dividir entre cero\");\n  return a / b;\n}\nfor (const par of [[10, \"2\"], [10, 0], [10, 2]]) {\n  try { console.log(\"Resultado:\", dividir(par[0], par[1])); }\n  catch (e) { console.log(e.name + \":\", e.message); }\n}",
            "mustContain": [
              "throw new TypeError(",
              "throw new RangeError("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u6-l4-ex2",
            "title": "Crear `SaldoInsuficienteError extends Error`",
            "prompt": "Declara `class SaldoInsuficienteError extends Error` cuyo constructor reciba `faltante`, llame a `super(\\`Faltan ${faltante} créditos\\`)`, asigne `this.name = \"SaldoInsuficienteError\"` y `this.faltante = faltante`. Luego lánzalo con `25` dentro de `try/catch` e imprime `true | SaldoInsuficienteError | faltante=25`.",
            "hint": "En `catch (err)` imprime `` `${err instanceof SaldoInsuficienteError} | ${err.name} | faltante=${err.faltante}` ``.",
            "initialCode": "// Define SaldoInsuficienteError extends Error e imprime la verificación en catch",
            "expectedOutput": "true | SaldoInsuficienteError | faltante=25",
            "referenceSolution": "class SaldoInsuficienteError extends Error {\n  constructor(faltante) {\n    super(`Faltan ${faltante} cr\\u00e9ditos`);\n    this.name = \"SaldoInsuficienteError\";\n    this.faltante = faltante;\n  }\n}\ntry { throw new SaldoInsuficienteError(25); }\ncatch (err) { console.log(`${err instanceof SaldoInsuficienteError} | ${err.name} | faltante=${err.faltante}`); }",
            "mustContain": [
              "extends Error",
              "super(",
              "this.name =",
              "instanceof SaldoInsuficienteError"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u6-l4-ex3",
            "title": "Corregir `this.name` omitido y relanzamiento selectivo",
            "prompt": "`PermisoError` muestra `\"Error\"` como `name` porque olvidó asignar `this.name`, y además el `catch` interno captura todos los errores en vez de relanzar los que no son `PermisoError`. Corrígelo para imprimir `Controlado: PermisoError - Acceso denegado` y `Relanzado: TypeError`.",
            "hint": "Añade `this.name = \"PermisoError\";` en el constructor y usa `if (e instanceof PermisoError) { ... } else { throw e; }`.",
            "initialCode": "class PermisoError extends Error {\n  constructor(mensaje) {\n    super(mensaje);\n  }\n}\n\nfunction probar(tipo) {\n  if (tipo === \"permiso\") throw new PermisoError(\"Acceso denegado\");\n  throw new TypeError(\"Tipo inesperado\");\n}\n\nfor (const caso of [\"permiso\", \"otro\"]) {\n  try {\n    try {\n      probar(caso);\n    } catch (e) {\n      console.log(`Controlado: ${e.name} - ${e.message}`);\n    }\n  } catch (externo) {\n    console.log(`Relanzado: ${externo.name}`);\n  }\n}",
            "expectedOutput": "Controlado: PermisoError - Acceso denegado\nRelanzado: TypeError",
            "referenceSolution": "class PermisoError extends Error{constructor(mensaje){super(mensaje);this.name = \"PermisoError\";}}function probar(tipo){if(tipo===\"permiso\")throw new PermisoError(\"Acceso denegado\");throw new TypeError(\"Tipo inesperado\");}for(const caso of [\"permiso\",\"otro\"]){try{try{probar(caso);}catch(e){if(e instanceof PermisoError)console.log(`Controlado: ${e.name} - ${e.message}`);else throw e;}}catch(externo){console.log(`Relanzado: ${externo.name}`);}}",
            "mustContain": [
              "this.name = \"PermisoError\"",
              "instanceof PermisoError",
              "throw e"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u6-l4-ex4",
            "title": "Encadenar causa raíz con `super(mensaje, { cause })`",
            "prompt": "Crea `class PedidoError extends Error` que pase `(mensaje, opciones)` a `super` y fije `this.name = \"PedidoError\"`. En `cargarPedido(raw)`, envuelve `JSON.parse(raw)` y la validación `if (data.cantidad <= 0) throw new RangeError(\"Cantidad debe ser > 0\")` dentro de `try/catch`, relanzando `new PedidoError(\"Pedido inválido\", { cause: origen })`. Imprime `PedidoError -> causa: SyntaxError` y `PedidoError -> causa: RangeError`.",
            "hint": "Dentro de `cargarPedido`, en el `catch (origen)` ejecuta `throw new PedidoError(\"Pedido inválido\", { cause: origen });`.",
            "initialCode": "class PedidoError extends Error {\n  // Pasa (mensaje, opciones) a super y asigna this.name\n}\n\nfunction cargarPedido(raw) {\n  // Parsea JSON, valida cantidad > 0 y envuelve fallos en PedidoError con { cause }\n}\n\nfor (const entrada of [\"{mal\", '{\"cantidad\":0}']) {\n  try {\n    cargarPedido(entrada);\n  } catch (err) {\n    console.log(`${err.name} -> causa: ${err.cause.name}`);\n  }\n}",
            "expectedOutput": "PedidoError -> causa: SyntaxError\nPedidoError -> causa: RangeError",
            "referenceSolution": "class PedidoError extends Error{constructor(mensaje, opciones){super(mensaje, opciones);this.name=\"PedidoError\";}}function cargarPedido(raw){try{const data=JSON.parse(raw);if(data.cantidad<=0)throw new RangeError(\"Cantidad debe ser > 0\");return data;}catch(origen){throw new PedidoError(\"Pedido inv?lido\", { cause: origen });}}for(const entrada of [\"{mal\",JSON.stringify({cantidad:0})]){try{cargarPedido(entrada);}catch(err){console.log(`${err.name} -> causa: ${err.cause.name}`);}}",
            "mustContain": [
              "super(mensaje, opciones)",
              "{ cause:",
              "err.cause.name"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluaci?n U6",
    "description": "Examen de unidad 6",
    "passingScore": 70,
    "xpReward": 300,
    "theoryQuestions": [
      {
        "id": "js-u6-q1",
        "prompt": "¿Cómo determina su valor de `this` una *arrow function*?",
        "options": [
          "Según el objeto a la izquierda del punto al invocarla.",
          "Siempre apunta a `null`.",
          "Lo hereda léxicamente del ámbito donde fue definida.",
          "Lo recibe únicamente mediante `.call()`."
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u6-q2",
        "prompt": "¿Cuál de estos métodos **no ejecuta** la función inmediatamente, sino que retorna una función nueva con `this` fijado?",
        "options": [
          "`.call()`",
          "`.bind()`",
          "`.apply()`",
          "`.super()`"
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u6-q3",
        "prompt": "Si una clase declara `#saldo = 0;`, ¿qué ocurre si intentas leer `cuenta.#saldo` desde fuera de la clase?",
        "options": [
          "Devuelve `undefined`.",
          "Devuelve `0` con una advertencia.",
          "Lanza `SyntaxError` porque los campos `#` son estrictamente privados al cuerpo de la clase.",
          "Convierte el campo en público."
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u6-q4",
        "prompt": "En el constructor de una clase hija (`class Hija extends Padre`), ¿qué regla es obligatoria antes de usar `this`?",
        "options": [
          "Llamar a `super(...)`.",
          "Definir un `getter`.",
          "Retornar un objeto literal vacío.",
          "Usar `.bind(this)`."
        ],
        "correctIndex": 0,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u6-q5",
        "prompt": "¿Qué evalúa `Symbol(\"id\") === Symbol(\"id\")`?",
        "options": [
          "`true`",
          "`undefined`",
          "Lanza `TypeError`",
          "`false`"
        ],
        "correctIndex": 3,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u6-q6",
        "prompt": "¿Qué ocurre con el valor de `return \"fin\"` dentro de una función generadora al recorrerla con `for...of`?",
        "options": [
          "Se imprime como último elemento de `for...of`.",
          "Lanza `SyntaxError`.",
          "Marca `done: true` y el bucle `for...of` **no** incluye `\"fin\"` en sus iteraciones.",
          "Reinicia el generador al inicio."
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u6-q7",
        "prompt": "Si defines `class AuthError extends Error { constructor(m) { super(m); } }` sin asignar `this.name`, ¿qué devuelve `new AuthError(\"x\").name`?",
        "options": [
          "`\"AuthError\"`",
          "`\"Error\"`",
          "`undefined`",
          "`null`"
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u6-q8",
        "prompt": "¿Para qué sirve el segundo argumento `{ cause: origen }` al llamar `super(mensaje, { cause: origen })` en una subclase de `Error`?",
        "options": [
          "Para impedir que el bloque `catch` capture el error.",
          "Para convertir automáticamente el error en una `Promise` rechazada.",
          "Para ocultar el mensaje original en consola.",
          "Para adjuntar el error subyacente en `err.cause` sin perder el contexto técnico original."
        ],
        "correctIndex": 3,
        "explanation": "Revisa la regla del lenguaje."
      }
    ],
    "practicalTasks": [
      {
        "id": "js-u6-p1",
        "title": "Enlace explícito de método con `.bind()` y `.call()`",
        "prompt": "Tienes `servicio = { nombre: \"Pagos\", estado(codigo) { return \\`${this.nombre}:${codigo}\\`; } }` y `otro = { nombre: \"Envíos\" }`. Crea `estadoPagos = servicio.estado.bind(servicio)` e imprime `${estadoPagos(200)} | ${servicio.estado.call(otro, 201)}`.",
        "hint": "`const estadoPagos = servicio.estado.bind(servicio);`.",
        "initialCode": "const servicio = {\n  nombre: \"Pagos\",\n  estado(codigo) {\n    return `${this.nombre}:${codigo}`;\n  },\n};\nconst otro = { nombre: \"Envíos\" };\n// Usa .bind() y .call() para imprimir \"Pagos:200 | Envíos:201\"",
        "expectedOutput": "Pagos:200 | Envíos:201",
        "referenceSolution": "const servicio={nombre:\"Pagos\",estado(codigo){return `${this.nombre}:${codigo}`;}};const otro={nombre:\"Env\\u00edos\"};const estadoPagos=servicio.estado.bind(servicio);console.log(`${estadoPagos(200)} | ${servicio.estado.call(otro,201)}`);",
        "mustContain": [
          ".bind(",
          ".call("
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u6-p2",
        "title": "Subclase con campo privado `#` y `super`",
        "prompt": "Crea `Cuenta(titular)` y `CuentaLimite extends Cuenta` que reciba `(titular, tope)` (guardando `#tope`), con `get tope() { return this.#tope; }` y `resumen()` que devuelva `${this.titular} (máx ${this.tope})`. Imprime `new CuentaLimite(\"Eva\", 500).resumen()`.",
        "hint": "En `CuentaLimite`, declara `#tope;` arriba, llama `super(titular)` y asigna `this.#tope = tope;`.",
        "initialCode": "// Define Cuenta y CuentaLimite extends Cuenta con #tope y super(titular)",
        "expectedOutput": "Eva (máx 500)",
        "referenceSolution": "class Cuenta{constructor(titular){this.titular=titular;}}class CuentaLimite extends Cuenta{#tope;constructor(titular,tope){super(titular);this.#tope=tope;}get tope(){return this.#tope;}resumen(){return `${this.titular} (m\\u00e1x ${this.tope})`;}}console.log(new CuentaLimite(\"Eva\",500).resumen());",
        "mustContain": [
          "extends Cuenta",
          "super(",
          "#tope",
          "get tope()"
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u6-p3",
        "title": "Generador iterable en objeto con `[Symbol.iterator]`",
        "prompt": "Completa `lista = { items: [\"uno\", \"dos\", \"tres\"], *[Symbol.iterator]() { ... } }` para que ceda únicamente los elementos en mayúsculas usando `yield`. Imprime `[...lista].join(\"-\")`.",
        "hint": "`for (const item of this.items) yield item.toUpperCase();`.",
        "initialCode": "const lista = {\n  items: [\"uno\", \"dos\", \"tres\"],\n  // Implementa *[Symbol.iterator]()\n};\n\nconsole.log([...lista].join(\"-\"));",
        "expectedOutput": "UNO-DOS-TRES",
        "referenceSolution": "const lista={items:[\"uno\",\"dos\",\"tres\"],*[Symbol.iterator](){for(const item of this.items)yield item.toUpperCase();}};console.log([...lista].join(\"-\"));",
        "mustContain": [
          "Symbol.iterator",
          "yield"
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u6-p4",
        "title": "Error personalizado de dominio con `codigo`, `cause` y `finally`",
        "prompt": "Define `class DominioError extends Error` que acepte `(mensaje, codigo, opciones)`, llame a `super(mensaje, opciones)` y asigne `this.name = \"DominioError\"` y `this.codigo = codigo`. En `validarCupo(n)`, si `n > 10` lanza `RangeError(\"Cupo excedido\")`, captúralo y relanza `new DominioError(\"Fallo de reserva\", \"E_CUPO\", { cause })`. Ejecuta `validarCupo(15)` en `try/catch/finally` imprimiendo `true | DominioError | E_CUPO | RangeError` y `Auditoría cerrada`.",
        "hint": "En `catch (err)` imprime `` `${err instanceof DominioError} | ${err.name} | ${err.codigo} | ${err.cause.name}` `` y en `finally` imprime `\"Auditoría cerrada\"`.",
        "initialCode": "// Define DominioError extends Error, validarCupo(n) y el bloque try/catch/finally",
        "expectedOutput": "true | DominioError | E_CUPO | RangeError\nAuditoría cerrada",
        "referenceSolution": "class DominioError extends Error{constructor(mensaje,codigo,opciones){super(mensaje,opciones);this.name=\"DominioError\";this.codigo=codigo;}}function validarCupo(n){try{if(n>10)throw new RangeError(\"Cupo excedido\");}catch(cause){throw new DominioError(\"Fallo de reserva\",\"E_CUPO\",{cause});}}try{validarCupo(15);}catch(err){console.log(`${err instanceof DominioError} | ${err.name} | ${err.codigo} | ${err.cause.name}`);}finally{console.log(\"Auditor\\u00eda cerrada\");}",
        "mustContain": [
          "extends Error",
          "super(",
          "this.name",
          "RangeError",
          "finally"
        ],
        "mustNotContain": []
      }
    ]
  }
};
