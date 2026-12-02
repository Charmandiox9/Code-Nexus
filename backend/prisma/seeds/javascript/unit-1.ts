import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit1: SectionSeed = {
  "concept": {
    "slug": "fundamentos-js",
    "previousSlugs": [
      "basics"
    ],
    "title": "Fundamentos de JavaScript moderno",
    "description": "Fundamentos de JavaScript moderno",
    "orderIndex": 1
  },
  "lessons": [
    {
      "title": "Tu primer programa en Node",
      "previousTitles": [
        "Mostrar un mensaje",
        "Protocolo de Inicialización"
      ],
      type: LessonType.INTRO,
      "xpReward": 100,
      "content": {
        "context": "Cuando arrancas un servidor, procesas un pedido o depuras una regla de negocio, tu primera herramienta de diagnóstico es registrar qué ocurrió y en qué orden exacto sucedieron las instrucciones.",
        "theory": "Un programa en JavaScript es una secuencia de **sentencias** (instrucciones) que el motor V8 dentro de Node.js evalúa de **arriba hacia abajo**, una tras otra. Para mostrar texto o resultados en la terminal estándar utilizamos la función integrada `console.log(...)`. Puedes pasarle una cadena de texto entre comillas (`\"...\"` o `'...'`), un número o varios valores separados por comas (que `console.log` imprime separados por un espacio).\n\nLas sentencias suelen cerrarse con punto y coma (`;`), una práctica recomendada por claridad para evitar ambigüedades al analizar líneas consecutivas. Además, puedes dejar notas para humanos mediante **comentarios**:\n- Comentario de una línea: empieza con `//` y el motor ignora todo hasta el final de esa línea.\n- Comentario multilínea: empieza con `/*` y termina con `*/`, útil para explicaciones extensas o desactivar temporalmente un bloque.",
        "comparison": "- **Confundir comentarios con código ejecutable**: cualquier `console.log()` escrito después de `//` o dentro de `/* ... */` no se ejecutará.\n- **Olvidar cerrar comillas o paréntesis**: produce un `SyntaxError` antes de que se ejecute siquiera la primera línea del archivo.\n- **Usar `console.log` con mayúscula (`Console.log`)**: JavaScript distingue entre mayúsculas y minúsculas (*case-sensitive*); `console` siempre va en minúsculas.",
        "instructions": "Escribe una instrucción con `console.log()` que muestre exactamente `Hola, Node.js` en la consola.",
        "initialCode": "// Muestra \"Hola, Node.js\" en la consola",
        "expectedOutput": "Hola, Node.js",
        "examples": [
          {
            "id": "js-u1-l1-example-1",
            "title": "Orden secuencial y comentarios",
            "explanation": "**Ejemplo 1 (`js-u1-l1-example-1`) — Orden secuencial y comentarios**\nUn programa imprime únicamente las sentencias activas en el orden exacto en que aparecen.",
            "code": "// Paso 1: registrar el arranque\nconsole.log(\"Sistema listo\");\n/* Este mensaje queda desactivado\nconsole.log(\"Mensaje oculto\");\n*/\nconsole.log(\"Cargando módulos\");",
            "expectedOutput": "Sistema listo\nCargando módulos"
          },
          {
            "id": "js-u1-l1-example-2",
            "title": "Múltiples argumentos en `console.log`",
            "explanation": "**Ejemplo 2 (`js-u1-l1-example-2`) — Múltiples argumentos en `console.log`**\nPasar varios valores separados por coma imprime cada uno en la misma línea separado por un espacio.",
            "code": "console.log(\"Puerto:\", 3000);\nconsole.log(\"Estado:\", \"activo\", 200);",
            "expectedOutput": "Puerto: 3000\nEstado: activo 200"
          }
        ],
        "exercises": [
          {
            "id": "js-u1-l1-ex1",
            "title": "Saludo inicial en consola",
            "prompt": "Escribe una instrucción con `console.log()` que muestre exactamente `Hola, Node.js` en la consola.",
            "hint": "Recuerda rodear el texto con comillas dobles o simples dentro de los paréntesis de `console.log(...)`.",
            "initialCode": "// Muestra \"Hola, Node.js\" en la consola",
            "expectedOutput": "Hola, Node.js",
            "referenceSolution": "console.log(\"Hola, Node.js\");",
            "mustContain": [
              "console.log"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u1-l1-ex2",
            "title": "Registro de pasos en orden",
            "prompt": "Imprime tres líneas de bitácora en este orden exacto: `1. Leer archivo`, `2. Validar datos` y `3. Guardar resultado`.",
            "hint": "Cada llamada separada a `console.log()` genera una nueva línea en consola.",
            "initialCode": "console.log(\"1. Leer archivo\");\n// Agrega los dos pasos siguientes en orden",
            "expectedOutput": "1. Leer archivo\n2. Validar datos\n3. Guardar resultado",
            "referenceSolution": "console.log(\"1. Leer archivo\");\nconsole.log(\"2. Validar datos\");\nconsole.log(\"3. Guardar resultado\");",
            "mustContain": [
              "console.log"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u1-l1-ex3",
            "title": "Depurar un comentario accidental",
            "prompt": "El archivo tiene un comentario que oculta el mensaje válido y dejó activo un mensaje de prueba. Corrige los comentarios para que únicamente se imprima `Conexión verificada`.",
            "hint": "Comenta la primera línea con `//` y quita el `//` de la segunda línea.",
            "initialCode": "console.log(\"Prueba temporal\");\n// console.log(\"Conexión verificada\");",
            "expectedOutput": "Conexión verificada",
            "referenceSolution": "// Conexión verificada\nconsole.log(\"Conexi\\u00f3n verificada\");",
            "mustContain": [
              "console.log",
              "Conexión verificada"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u1-l1-ex4",
            "title": "Ficha compacta de servicio",
            "prompt": "Imprime dos líneas: la primera debe mostrar `Servicio: pagos` usando dos argumentos separados por coma (`\"Servicio:\"` y `\"pagos\"`), y la segunda debe mostrar `Reintentos: 3` pasando `\"Reintentos:\"` y el número `3`.",
            "hint": "Usa `console.log(\"Servicio:\", \"pagos\");` y en la línea siguiente pasa `\"Reintentos:\"` y `3` separados por coma.",
            "initialCode": "/* Completa el resumen del servicio usando console.log con múltiples argumentos */",
            "expectedOutput": "Servicio: pagos\nReintentos: 3",
            "referenceSolution": "console.log(\"Servicio:\", \"pagos\");\nconsole.log(\"Reintentos:\", 3);",
            "mustContain": [
              "console.log",
              "3"
            ],
            "mustNotContain": [
              "\"3\""
            ]
          }
        ]
      }
    },
    {
      "title": "`let`, `const` y alcance de bloque",
      "previousTitles": [
        "Calcular con variables",
        "Reasignación de Memoria"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 100,
      "content": {
        "context": "En sistemas reales, gran parte de los errores silenciosos ocurren cuando una variable cambia de valor sin querer o se filtra fuera de un bloque `if`. Elegir bien entre `const` y `let` comunica intención y protege el estado de tu programa.",
        "theory": "Una variable es un **nombre enlazado a un valor** en memoria. En JavaScript moderno existen dos palabras clave recomendadas:\n- **`const`**: crea un enlace que **no puede reasignarse** a otro valor después de su inicialización (y obliga a inicializarlo al declararlo). Debe ser tu opción por defecto.\n- **`let`**: crea un enlace que **sí puede reasignarse** más adelante (por ejemplo, un acumulador o contador).\n\nTanto `let` como `const` tienen **alcance de bloque** (*block scope*): viven únicamente dentro del par de llaves `{ ... }` donde se declaran (un `if`, un bucle o un bloque suelto). En contraste, la antigua palabra clave `var` ignora los bloques y se eleva (*hoisting*) a toda la función o al ámbito global, causando colisiones inesperadas.\n\nUn matiz fundamental: `const` congela **el enlace**, no el contenido interno de estructuras compuestas. Si declaras `const lista = [1, 2]`, no puedes hacer `lista = [3]`, pero sí puedes modificar sus elementos (`lista.push(3)`).",
        "comparison": "- **Reasignar un `const`**: intentar `tasa = 0.21` sobre `const tasa = 0.16` lanza `TypeError: Assignment to constant variable`.\n- **Usar una variable `let`/`const` antes de declararla**: genera `ReferenceError` por la Zona Muerta Temporal (TDZ), mientras que `var` devolvería `undefined` ocultando el error.\n- **Confundir `const` con inmutabilidad profunda**: `const usuario = { activo: false }; usuario.activo = true;` es válido en JavaScript.",
        "instructions": "Declara `const suscripcion = 12` y `const meses = 6`. Calcula el costo total en `const costoTotal` y muéstralo en consola.",
        "initialCode": "const suscripcion = 12;\nconst meses = 6;\n// Calcula costoTotal e imprímelo",
        "expectedOutput": "72",
        "examples": [
          {
            "id": "js-u1-l2-example-1",
            "title": "`const` por defecto y `let` para acumular",
            "explanation": "**Ejemplo 1 (`js-u1-l2-example-1`) — `const` por defecto y `let` para acumular**\n`const` protege valores fijos de configuración y `let` permite actualizar un total paso a paso.",
            "code": "const tarifaHora = 25;\nconst horas = 4;\nlet total = tarifaHora * horas;\ntotal = total + 10; // bono fijo\nconsole.log(total);",
            "expectedOutput": "110"
          },
          {
            "id": "js-u1-l2-example-2",
            "title": "Alcance de bloque y mutación sin reasignación",
            "explanation": "**Ejemplo 2 (`js-u1-l2-example-2`) — Alcance de bloque y mutación sin reasignación**\nUna variable interna con el mismo nombre no altera la externa, y un arreglo `const` puede recibir nuevos elementos.",
            "code": "const etiqueta = \"general\";\n{\n  const etiqueta = \"interna\";\n  console.log(etiqueta);\n}\nconsole.log(etiqueta);\n\nconst pasos = [\"inicio\"];\npasos.push(\"fin\");\nconsole.log(pasos.join(\" -> \"));",
            "expectedOutput": "interna\ngeneral\ninicio -> fin"
          }
        ],
        "exercises": [
          {
            "id": "js-u1-l2-ex1",
            "title": "Calcular presupuesto mensual",
            "prompt": "Declara `const suscripcion = 12` y `const meses = 6`. Calcula el costo total en `const costoTotal` y muéstralo en consola.",
            "hint": "Multiplica `suscripcion * meses` y pasa `costoTotal` a `console.log()`.",
            "initialCode": "const suscripcion = 12;\nconst meses = 6;\n// Calcula costoTotal e imprímelo",
            "expectedOutput": "72",
            "referenceSolution": "const suscripcion = 12;\nconst meses = 6;\nconst costoTotal = suscripcion * meses;\nconsole.log(costoTotal);",
            "mustContain": [
              "const",
              "costoTotal"
            ],
            "mustNotContain": [
              "var"
            ]
          },
          {
            "id": "js-u1-l2-ex2",
            "title": "Actualizar saldo con `let`",
            "prompt": "Parte con `saldo` en `50`, suma un depósito de `30` y luego resta un retiro de `15`. Muestra el saldo final.",
            "hint": "Puedes escribir `saldo = saldo + 30;` (o `saldo += 30;`) y luego `saldo -= 15;`.",
            "initialCode": "let saldo = 50;\n// Suma 30 y luego resta 15 a saldo\nconsole.log(saldo);",
            "expectedOutput": "65",
            "referenceSolution": "let saldo = 50;\nsaldo += 30;\nsaldo -= 15;\nconsole.log(saldo);",
            "mustContain": [
              "let saldo"
            ],
            "mustNotContain": [
              "var"
            ]
          },
          {
            "id": "js-u1-l2-ex3",
            "title": "Reparar fuga de alcance y `const` mal usado",
            "prompt": "El código siguiente falla al intentar reasignar `impuesto` y sobrescribe `estado` usando `var` dentro de un bloque. Cámbialo para que `impuesto` permita actualizarse de `8` a `10`, `estado` externo siga siendo `\"activo\"` y el bloque interno tenga su propio `estado = \"revision\"`. Imprime el `estado` interno, el `estado` externo y el `impuesto` final.",
            "hint": "Cambia `const impuesto` a `let impuesto` y ambos `var estado` a `const estado`.",
            "initialCode": "const impuesto = 8;\nvar estado = \"activo\";\n{\n  var estado = \"revision\";\n  console.log(estado);\n}\nimpuesto = 10;\nconsole.log(estado, impuesto);",
            "expectedOutput": "revision\nactivo 10",
            "referenceSolution": "let impuesto = 8;\nconst estado = \"activo\";\n{\n  const estado = \"revision\";\n  console.log(estado);\n}\nimpuesto = 10;\nconsole.log(estado, impuesto);",
            "mustContain": [
              "let impuesto"
            ],
            "mustNotContain": [
              "var"
            ]
          },
          {
            "id": "js-u1-l2-ex4",
            "title": "Lista de tareas con `const` y contador `let`",
            "prompt": "Crea `const cola = [\"leer\"]` y `let completadas = 0`. Agrega `\"validar\"` a `cola` usando `.push()`, incrementa `completadas` en `1` y muestra en consola la cantidad de elementos en `cola` (`cola.length`), el segundo elemento y `completadas` separados por `\" | \"`.",
            "hint": "Usa `cola.push(\"validar\");`, `completadas += 1;` y `console.log(cola.length, \"|\", cola[1], \"|\", completadas);`.",
            "initialCode": "const cola = [\"leer\"];\nlet completadas = 0;\n// Agrega \"validar\", actualiza completadas e imprime \"2 | validar | 1\"",
            "expectedOutput": "2 | validar | 1",
            "referenceSolution": "const cola = [\"leer\"];\nlet completadas = 0;\ncola.push(\"validar\");\ncompletadas += 1;\nconsole.log(cola.length, \"|\", cola[1], \"|\", completadas);",
            "mustContain": [
              "const cola",
              "let completadas",
              ".push("
            ],
            "mustNotContain": [
              "var"
            ]
          }
        ]
      }
    },
    {
      "title": "Primitivos, `typeof` y coerción segura",
      "previousTitles": [
        "Reconocer algunos tipos básicos",
        "Nodos Primitivos",
        "Comparar valores",
        "El Fallo de la Variable",
        "Reconocer los tipos primitivos",
        "Cortafuegos de la Matriz Principal"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 150,
      "content": {
        "context": "Al leer datos de formularios, archivos CSV o parámetros de configuración, los números suelen llegar como texto (`\"42\"`). Si sumas `\"42\" + 8` sin convertir primero, JavaScript concatena `\"428\"` en lugar de calcular `50`.",
        "theory": "JavaScript maneja siete tipos primitivos (valores inmutables que no son objetos); los cinco más frecuentes en el día a día son:\n1. **`string`**: texto entre comillas (`\"hola\"`, `'JS'`).\n2. **`number`**: enteros y decimales (`42`, `3.14`), además de valores especiales como `NaN` (*Not-a-Number*) e `Infinity`.\n3. **`boolean`**: únicamente `true` o `false`.\n4. **`undefined`**: ausencia no inicializada (una variable declarada con `let x;` sin valor).\n5. **`null`**: ausencia intencional asignada por quien programa (`let cache = null;`).\n\nEl operador unario **`typeof valor`** devuelve una cadena con el tipo: `\"string\"`, `\"number\"`, `\"boolean\"`, `\"undefined\"`. Atención a dos particularidades famosas del lenguaje:\n- `typeof null` devuelve `\"object\"` (un error histórico desde 1995 que se mantiene por compatibilidad). Para comprobar `null`, usa `valor === null`.\n- `typeof NaN` devuelve `\"number\"`. Para validar si una conversión numérica falló, usa `Number.isNaN(valor)`.\n\nPara convertir tipos de forma **segura y explícita**, evita trucos implícitos (`+texto` o `==`) y utiliza `Number(\"18\")` → `18`, `String(200)` → `\"200\"`, y `===` / `!==`, que comparan **valor y tipo** sin conversiones automáticas sorprendentes.",
        "comparison": "- **Igualdad laxa (`==`) vs estricta (`===`)**: `\"5\" == 5` evalúa a `true` y `\"\" == 0` evalúa a `true`, mientras que `\"5\" === 5` es `false`. Usa siempre `===` y `!==`.\n- **Concatenación accidental con `+`**: `\"10\" + 5` produce `\"105\"` porque `+` prioriza texto cuando alguno de los operandos es `string`. Convierte antes con `Number(\"10\") + 5`.\n- **`typeof null === \"null\"`**: siempre es `false` porque `typeof null` retorna `\"object\"`.",
        "instructions": "Imprime en una sola línea, separados por espacios, el resultado de `typeof` para `nombre`, `edad`, `activo` y `nota`.",
        "initialCode": "const nombre = \"Lia\";\nconst edad = 28;\nconst activo = false;\nlet nota;\n// Muestra los cuatro typeof en una línea",
        "expectedOutput": "string number boolean undefined",
        "examples": [
          {
            "id": "js-u1-l3-example-1",
            "title": "Inspeccionar tipos primitivos y `null`",
            "explanation": "**Ejemplo 1 (`js-u1-l3-example-1`) — Inspeccionar tipos primitivos y `null`**\nComprobamos `typeof` sobre distintos valores y verificamos explícitamente `null`.",
            "code": "let sinAsignar;\nconst vacio = null;\nconst puntos = 95;\nconst activo = true;\n\nconsole.log(typeof sinAsignar, typeof vacio, vacio === null);\nconsole.log(typeof puntos, typeof activo);",
            "expectedOutput": "undefined object true\nnumber boolean"
          },
          {
            "id": "js-u1-l3-example-2",
            "title": "Conversión explícita y comparación estricta",
            "explanation": "**Ejemplo 2 (`js-u1-l3-example-2`) — Conversión explícita y comparación estricta**\nConvertimos una entrada de texto antes de operar aritméticamente y validamos si la conversión produjo `NaN`.",
            "code": "const entrada = \"19.5\";\nconst monto = Number(entrada);\nconst invalida = Number(\"abc\");\n\nconsole.log(monto + 0.5, monto === 19.5);\nconsole.log(Number.isNaN(invalida), \"19.5\" === 19.5);",
            "expectedOutput": "20 true\ntrue false"
          }
        ],
        "exercises": [
          {
            "id": "js-u1-l3-ex1",
            "title": "Detector de tipos básicos",
            "prompt": "Imprime en una sola línea, separados por espacios, el resultado de `typeof` para `nombre`, `edad`, `activo` y `nota`.",
            "hint": "Pasa las cuatro expresiones `typeof ...` separadas por comas dentro de `console.log(...)`.",
            "initialCode": "const nombre = \"Lia\";\nconst edad = 28;\nconst activo = false;\nlet nota;\n// Muestra los cuatro typeof en una línea",
            "expectedOutput": "string number boolean undefined",
            "referenceSolution": "const nombre = \"Lia\";\nconst edad = 28;\nconst activo = false;\nlet nota;\nconsole.log(typeof nombre, typeof edad, typeof activo, typeof nota);",
            "mustContain": [
              "typeof nombre",
              "typeof edad",
              "typeof activo",
              "typeof nota"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u1-l3-ex2",
            "title": "Sumar entradas de texto de forma segura",
            "prompt": "Tienes `precioTexto = \"45\"` y `envioTexto = \"15\"`. Conviértelos con `Number()` para calcular la suma numérica real y mostrar `60` en consola.",
            "hint": "`const total = Number(precioTexto) + Number(envioTexto);`.",
            "initialCode": "const precioTexto = \"45\";\nconst envioTexto = \"15\";\n// Convierte ambos con Number() e imprime la suma numérica",
            "expectedOutput": "60",
            "referenceSolution": "const precioTexto = \"45\";\nconst envioTexto = \"15\";\nconst total = Number(precioTexto) + Number(envioTexto);\nconsole.log(total);",
            "mustContain": [
              "Number("
            ],
            "mustNotContain": [
              "== "
            ]
          },
          {
            "id": "js-u1-l3-ex3",
            "title": "Corregir trampa de `==` y `typeof null`",
            "prompt": "El código intenta validar si `codigoTexto` es estrictamente el número `0` y si `token` es `null`. Corrige las comparaciones usando `===` y la comprobación directa de `null` para que muestre `false true`.",
            "hint": "Reemplaza `==` por `===` y cambia `typeof token === \"null\"` por `token === null`.",
            "initialCode": "const codigoTexto = \"0\";\nconst token = null;\nconst esCeroNumerico = codigoTexto == 0;\nconst esNulo = typeof token === \"null\";\nconsole.log(esCeroNumerico, esNulo);",
            "expectedOutput": "false true",
            "referenceSolution": "const codigoTexto = \"0\";\nconst token = null;\nconst esCeroNumerico = codigoTexto === 0;\nconst esNulo = token === null;\nconsole.log(esCeroNumerico, esNulo);",
            "mustContain": [
              "==="
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u1-l3-ex4",
            "title": "Validador de puerto de red",
            "prompt": "Convierte `puertoCrudo = \"8080\"` a número en `puerto`. Verifica en `esNumeroValido` que `!Number.isNaN(puerto)` sea verdadero, y en `esPuertoSeguro` que `puerto === 8080`. Imprime `puerto`, `esNumeroValido` y `esPuertoSeguro` en consola.",
            "hint": "Usa `const puerto = Number(puertoCrudo);` y luego `!Number.isNaN(puerto)` junto con `puerto === 8080`.",
            "initialCode": "const puertoCrudo = \"8080\";\n// Convierte y valida el puerto",
            "expectedOutput": "8080 true true",
            "referenceSolution": "const puertoCrudo = \"8080\";\nconst puerto = Number(puertoCrudo);\nconst esNumeroValido = !Number.isNaN(puerto);\nconst esPuertoSeguro = puerto === 8080;\nconsole.log(puerto, esNumeroValido, esPuertoSeguro);",
            "mustContain": [
              "Number(",
              "Number.isNaN",
              "==="
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Template literals y métodos esenciales de `String`",
      "previousTitles": [
        "Insertar valores en un texto",
        "Interpolación de Cadenas"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 150,
      "content": {
        "context": "Los correos electrónicos ingresados por usuarios llegan con espacios extra o mayúsculas mezcladas (`\"  Ada@Mail.COM \"` ), y los registros CSV o rutas de URL necesitan dividirse por separadores antes de procesarse.",
        "theory": "Un **template literal** se delimita con comillas invertidas (`` ` ``). Permite:\n- **Interpolar cualquier expresión** dentro de `${...}`, como `${nombre}`, `${precio * 2}` o llamadas a métodos.\n- **Soportar saltos de línea reales** sin recurrir a concatenaciones con `\\n`.\n\nAdemás, toda cadena en JavaScript es **inmutable**: sus métodos nunca modifican el texto original, sino que **devuelven una nueva cadena** (o un booleano/arreglo):\n- **`.trim()`**: elimina espacios y saltos de línea al inicio y al final.\n- **`.toLowerCase()` / `.toUpperCase()`**: normaliza mayúsculas y minúsculas.\n- **`.includes(subcadena)`**: devuelve `true` o `false` según exista la subcadena.\n- **`.slice(inicio, fin)`**: extrae una porción desde `inicio` (incluido) hasta `fin` (excluido); admite índices negativos desde el final.\n- **`.split(separador)`**: divide la cadena en un arreglo de partes usando el separador indicado.",
        "comparison": "- **Usar comillas simples o dobles con `${...}`**: `\"Hola ${nombre}\"` imprime literalmente `${nombre}`; solo funciona con comillas invertidas `` ` ``.\n- **Olvidar capturar el retorno de `.trim()`**: escribir `texto.trim();` sin reasignarlo o usarlo en otra variable descarta la cadena limpia porque las cadenas son inmutables.\n- **Confundir los argumentos de `.slice(inicio, fin)`**: el índice `fin` es exclusivo; `\"JavaScript\".slice(0, 4)` devuelve `\"Java\"` (índices 0, 1, 2 y 3).",
        "instructions": "Usando `nombre` y `nivel`, construye `mensaje` con un template literal para imprimir exactamente `Estudiante: Mateo (Nivel 3)`.",
        "initialCode": "const nombre = \"Mateo\";\nconst nivel = 2;\n// Imprime \"Estudiante: Mateo (Nivel 3)\" sumando 1 a nivel dentro de ${...}",
        "expectedOutput": "Estudiante: Mateo (Nivel 3)",
        "examples": [
          {
            "id": "js-u1-l4-example-1",
            "title": "Limpieza, normalización e interpolación",
            "explanation": "**Ejemplo 1 (`js-u1-l4-example-1`) — Limpieza, normalización e interpolación**\nEncadenamos `.trim()` y `.toLowerCase()` sobre un correo y verificamos su dominio con `.includes()`.",
            "code": "const correoCrudo = \"  Usuario@CodeNexus.DEV  \";\nconst correo = correoCrudo.trim().toLowerCase();\nconst esDev = correo.includes(\".dev\");\n\nconsole.log(`Correo: ${correo}`);\nconsole.log(`Dominio .dev: ${esDev}`);",
            "expectedOutput": "Correo: usuario@codenexus.dev\nDominio .dev: true"
          },
          {
            "id": "js-u1-l4-example-2",
            "title": "Extraer prefijos con `.slice()` y dividir con `.split()`",
            "explanation": "**Ejemplo 2 (`js-u1-l4-example-2`) — Extraer prefijos con `.slice()` y dividir con `.split()`**\nCombinamos extracción por posición y separación por delimitador.",
            "code": "const ticket = \"DEV-2026-alta\";\nconst area = ticket.slice(0, 3);\nconst partes = ticket.split(\"-\");\n\nconsole.log(`Área: ${area} | Prioridad: ${partes[2].toUpperCase()}`);",
            "expectedOutput": "Área: DEV | Prioridad: ALTA"
          }
        ],
        "exercises": [
          {
            "id": "js-u1-l4-ex1",
            "title": "Etiqueta de perfil con template literal",
            "prompt": "Usando `nombre` y `nivel`, construye `mensaje` con un template literal para imprimir exactamente `Estudiante: Mateo (Nivel 3)`.",
            "hint": "Dentro de `` `Estudiante: ${nombre} (Nivel ${nivel + 1})` `` puedes evaluar `nivel + 1`.",
            "initialCode": "const nombre = \"Mateo\";\nconst nivel = 2;\n// Imprime \"Estudiante: Mateo (Nivel 3)\" sumando 1 a nivel dentro de ${...}",
            "expectedOutput": "Estudiante: Mateo (Nivel 3)",
            "referenceSolution": "const nombre = \"Mateo\";\nconst nivel = 2;\nconsole.log(`Estudiante: ${nombre} (Nivel ${nivel + 1})`);",
            "mustContain": [
              "`",
              "${"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u1-l4-ex2",
            "title": "Normalizar usuario y validar palabra clave",
            "prompt": "Limpia `asunto` quitando espacios externos y pasando todo a minúsculas en `limpio`. Luego imprime `limpio` y si contiene `\"urgente\"` en una misma línea separados por `\" -> \"`.",
            "hint": "`const limpio = asunto.trim().toLowerCase();` y luego `limpio.includes(\"urgente\")`.",
            "initialCode": "const asunto = \"  Factura URGENTE de marzo  \";\n// Limpia asunto, verifica si incluye \"urgente\" e imprime \"factura urgente de marzo -> true\"",
            "expectedOutput": "factura urgente de marzo -> true",
            "referenceSolution": "const asunto = \"  Factura URGENTE de marzo  \";\nconst limpio = asunto.trim().toLowerCase();\nconsole.log(`${limpio} -> ${limpio.includes(\"urgente\")}`);",
            "mustContain": [
              ".trim()",
              ".toLowerCase()",
              ".includes("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u1-l4-ex3",
            "title": "Corregir inmutabilidad olvidada y `.slice()`",
            "prompt": "El código pretende limpiar `codigo` y extraer solo las 3 letras iniciales `\"JSN\"`, pero imprime espacios y recorta mal. Corrígelo para mostrar exactamente `JSN`.",
            "hint": "Guarda el resultado en `const limpio = codigo.trim();` y usa `.slice(0, 3)`.",
            "initialCode": "const codigo = \"  JSN-908  \";\ncodigo.trim();\nconst prefijo = codigo.slice(0, 2);\nconsole.log(prefijo);",
            "expectedOutput": "JSN",
            "referenceSolution": "const codigo = \"  JSN-908  \";\nconst limpio = codigo.trim();\nconst prefijo = limpio.slice(0, 3);\nconsole.log(prefijo);",
            "mustContain": [
              ".trim()",
              ".slice("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u1-l4-ex4",
            "title": "Parsear línea CSV de inventario",
            "prompt": "Tienes la línea `\"  teclado,12,disponible  \"`. Limpia los espacios externos, divide por `\",\"` en un arreglo `campos` e imprime con un template literal: `Producto: teclado | Stock: 12 | Estado: DISPONIBLE`.",
            "hint": "`const campos = registro.trim().split(\",\");` te da `campos[0]`, `campos[1]` y `campos[2]`.",
            "initialCode": "const registro = \"  teclado,12,disponible  \";\n// Limpia, divide con split(\",\") e imprime el resumen formateado",
            "expectedOutput": "Producto: teclado | Stock: 12 | Estado: DISPONIBLE",
            "referenceSolution": "const registro = \"  teclado,12,disponible  \";\nconst campos = registro.trim().split(\",\");\nconsole.log(`Producto: ${campos[0]} | Stock: ${campos[1]} | Estado: ${campos[2].toUpperCase()}`);",
            "mustContain": [
              ".trim()",
              ".split(",
              ".toUpperCase()",
              "${"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Expresiones regulares (`RegExp`) para validación y transformación",
      "previousTitles": [],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 150,
      "content": {
        "context": "Cuando validas formatos de códigos de inventario (`SKU-2048`), extraes métricas incrustadas en logs (`cpu:45, mem:80`) o censuras números sensibles dentro de reportes de soporte, las búsquedas literales con `.includes()` no bastan: necesitas patrones declarativos precisos.",
        "theory": "Una **expresión regular (`RegExp`)** describe un patrón de texto mediante literales `/patron/banderas` (recomendado cuando el patrón es fijo) o `new RegExp(patron, banderas)` (útil cuando se construye dinámicamente desde una variable).\n\nBloques fundamentales:\n- **Anclas**: `^` exige coincidencia al inicio de la cadena y `$` al final; imprescindibles para validar formatos completos.\n- **Clases y cuantificadores**: `\\d` (dígito), `\\w` (alfanumérico o `_`), `\\s` (espacio en blanco), `[a-z]` (rango). Cuantificadores: `+` (1 o más), `*` (0 o más), `?` (0 o 1), `{n}` / `{n,m}` (cantidad exacta o rango).\n- **Escapes con `\\`**: caracteres especiales como `.`, `+`, `*`, `?`, `(`, `)`, `[`, `]` o `\\` deben escaparse (`\\.` representa un punto literal; `.` sin escape coincide con casi cualquier carácter).\n- **Grupos de captura `(...)`**: aíslan subpartes del patrón (`m[1]`, `m[2]`) para extraerlas limpiamente.\n- **Banderas clave**:\n  - `i`: ignora diferencias entre mayúsculas y minúsculas (*case-insensitive*).\n  - `g`: búsqueda global de todas las coincidencias (obligatoria en `.matchAll()` y `.replaceAll()`).\n  - `u`: modo Unicode real; trata correctamente emojis y pares sustitutos UTF-16 y habilita propiedades Unicode como `\\p{L}` (cualquier letra, incluidas tildes y `ñ`).\n\nMétodos principales:\n- `regex.test(texto)`: devuelve `true` o `false`.\n- `texto.match(regex)`: devuelve el arreglo de coincidencias (con `g`) o detalles del primer hallazgo con sus grupos (sin `g`), o `null` si no hay coincidencia.\n- `[...texto.matchAll(regex)]`: requiere bandera `g` y devuelve un iterador con cada coincidencia completa y sus grupos de captura.\n- `texto.replaceAll(regex, reemplazo)`: requiere bandera `g` y sustituye todas las apariciones.",
        "comparison": "- **Trampa de `lastIndex` con bandera `g` + `.test()`**: una `RegExp` con bandera `g` guarda la posición donde terminó la última coincidencia en `regex.lastIndex`. Si llamas `regex.test(cadena)` dos veces seguidas, la segunda búsqueda empieza desde `lastIndex` y puede devolver `false` aunque la cadena coincida. **Regla**: nunca pongas bandera `g` en expresiones usadas para validar con `.test()`.\n- **Olvidar escapar el punto (`\\.`)**: `/^[a-z]+@[a-z]+.com$/` acepta `\"ana@mailXcom\"` porque `.` coincide con `X`; usa `\\.` para exigir un punto real.\n- **Llamar `.matchAll()` o `.replaceAll()` sin bandera `g`**: en Node 20 ambos lanzan `TypeError` si el argumento es una `RegExp` sin la bandera `g`.",
        "instructions": "Implementa la función flecha `esValido(codigo)` que retorne `true` únicamente si `codigo` coincide exactamente con `\"SKU-\"` seguido de 4 dígitos (por ejemplo `\"SKU-2048\"`). Imprime `esValido(\"SKU-2048\")` y `esValido(\"SKU-99\")` separados por espacio.",
        "initialCode": "const esValido = (codigo) => {\n  // Valida el formato exacto SKU-0000 usando RegExp y .test()\n};\n\nconsole.log(esValido(\"SKU-2048\"), esValido(\"SKU-99\"));",
        "expectedOutput": "true false",
        "examples": [
          {
            "id": "js-u1-l5-example-1",
            "title": "Validación con `.test()`, bandera `u` y trampa de `lastIndex`",
            "explanation": "**Ejemplo 1 (`js-u1-l5-example-1`) — Validación con `.test()`, bandera `u` y trampa de `lastIndex`**\nComprobamos formatos con anclas, comparamos el conteo de caracteres Unicode con `u` y observamos cómo `g` altera `lastIndex` en `.test()`.",
            "code": "const patronCodigo = /^[a-z]{3}-\\d{3}$/i;\nconsole.log(patronCodigo.test(\"JSN-402\"), patronCodigo.test(\"js-40\"));\nconsole.log(\"Sin u:\", /^.$/.test(\"🚀\"), \"Con u:\", /^.$/u.test(\"🚀\"));\n\nconst globalBug = /\\d+/g;\nconsole.log(\"Con g #1:\", globalBug.test(\"ID 12\"), \"lastIndex:\", globalBug.lastIndex);\nconsole.log(\"Con g #2:\", globalBug.test(\"ID 12\"), \"lastIndex:\", globalBug.lastIndex);",
            "expectedOutput": "true false\nSin u: false Con u: true\nCon g #1: true lastIndex: 5\nCon g #2: false lastIndex: 0"
          },
          {
            "id": "js-u1-l5-example-2",
            "title": "`.match()`, `.matchAll()` con grupos de captura y `.replaceAll()`",
            "explanation": "**Ejemplo 2 (`js-u1-l5-example-2`) — `.match()`, `.matchAll()` con grupos de captura y `.replaceAll()`**\nExtraemos etiquetas Unicode con `.match()`, procesamos pares clave-valor mediante `.matchAll()` y ocultamos cifras con `.replaceAll()`.",
            "code": "const registro = \"cpu:45, mem:80 #Producción #Rápido\";\nconst tags = registro.match(/#\\p{L}+/gu);\nconst coincidencias = [...registro.matchAll(/([a-z]+):(\\d+)/g)];\nconst resumen = coincidencias.map(([, clave, valor]) => `${clave.toUpperCase()}=${valor}`).join(\" | \");\nconst oculto = registro.replaceAll(/\\d+/g, \"##\");\n\nconsole.log(tags.join(\",\"));\nconsole.log(resumen);\nconsole.log(oculto);",
            "expectedOutput": "#Producción,#Rápido\nCPU=45 | MEM=80\ncpu:##, mem:## #Producción #Rápido"
          }
        ],
        "exercises": [
          {
            "id": "js-u1-l5-ex1",
            "title": "Validador estricto de códigos SKU",
            "prompt": "Implementa la función flecha `esValido(codigo)` que retorne `true` únicamente si `codigo` coincide exactamente con `\"SKU-\"` seguido de 4 dígitos (por ejemplo `\"SKU-2048\"`). Imprime `esValido(\"SKU-2048\")` y `esValido(\"SKU-99\")` separados por espacio.",
            "hint": "Retorna `/^SKU-\\d{4}$/.test(codigo);`.",
            "initialCode": "const esValido = (codigo) => {\n  // Valida el formato exacto SKU-0000 usando RegExp y .test()\n};\n\nconsole.log(esValido(\"SKU-2048\"), esValido(\"SKU-99\"));",
            "expectedOutput": "true false",
            "referenceSolution": "const esValido = (codigo) => /^SKU-\\d{4}$/.test(codigo);\nconsole.log(esValido(\"SKU-2048\"), esValido(\"SKU-99\"));",
            "mustContain": [
              "/^SKU-\\d{4}$/",
              ".test("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u1-l5-ex2",
            "title": "Extraer etiquetas con `.match()` y censurar números con `.replaceAll()`",
            "prompt": "De `\"Revisar #Alerta y #urgente\"`, extrae en `etiquetas` todas las palabras que empiezan por `#` sin distinguir mayúsculas/minúsculas usando `.match(/#[a-z]+/gi)`. Luego reemplaza todos los bloques de dígitos en `texto` por `\"#\"` con `.replaceAll()`. Imprime las etiquetas unidas con `\",\"` y la cadena censurada en dos líneas.",
            "hint": "Usa `\"Revisar #Alerta y #urgente\".match(/#[a-z]+/gi)` y `texto.replaceAll(/\\d+/g, \"#\")`.",
            "initialCode": "const texto = \"Error 404 en ruta /api; reintento 2\";\n// Extrae etiquetas de \"Revisar #Alerta y #urgente\" y reemplaza dígitos en texto",
            "expectedOutput": "#Alerta,#urgente\nError # en ruta /api; reintento #",
            "referenceSolution": "const texto = \"Error 404 en ruta /api; reintento 2\";\nconst etiquetas = \"Revisar #Alerta y #urgente\".match(/#[a-z]+/gi) || [];\nconsole.log(etiquetas.join(\",\"));\nconsole.log(texto.replaceAll(/\\d+/g, \"#\"));",
            "mustContain": [
              ".match(",
              ".replaceAll(",
              "/\\d+/g"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u1-l5-ex3",
            "title": "Depurar trampa de `lastIndex` y punto sin escapar",
            "prompt": "El validador de correo falla en la segunda llamada sobre `\"ana@mail.com\"` por culpa de la bandera `g` (`lastIndex`), y además acepta `\"ana@mailXcom\"` porque `.` no está escapado. Corrige la expresión regular para imprimir `true`, `true` y `false` en líneas separadas.",
            "hint": "Cambia `.com$/g` por `\\.com$/`.",
            "initialCode": "const correoValido = /^[a-z]+@[a-z]+.com$/g;\nconsole.log(correoValido.test(\"ana@mail.com\"));\nconsole.log(correoValido.test(\"ana@mail.com\"));\nconsole.log(correoValido.test(\"ana@mailXcom\"));",
            "expectedOutput": "true\ntrue\nfalse",
            "referenceSolution": "const correoValido = /^[a-z]+@[a-z]+\\.com$/;\nconsole.log(correoValido.test(\"ana@mail.com\"));\nconsole.log(correoValido.test(\"ana@mail.com\"));\nconsole.log(correoValido.test(\"ana@mailXcom\"));",
            "mustContain": [
              "\\.com$/"
            ],
            "mustNotContain": [
              "/g"
            ]
          },
          {
            "id": "js-u1-l5-ex4",
            "title": "Parsear lotes con `.matchAll()` y grupos de captura",
            "prompt": "Limpia los espacios externos de `entrada` y recorre sus coincidencias con `.matchAll(/Lote ([a-z]\\d+): (\\d+) uds/gi)`. Guarda cada código de lote en mayúsculas en `lotes` y suma las unidades en `total`. Imprime `Lotes: A12,B45 | Total: 45`.",
            "hint": "En `for (const m of entrada.trim().matchAll(...))`, `m[1]` es el código y `Number(m[2])` la cantidad.",
            "initialCode": "const entrada = \"  Lote a12: 30 uds | Lote b45: 15 uds  \";\n// Usa .trim() y .matchAll() con grupos de captura para construir lotes y total",
            "expectedOutput": "Lotes: A12,B45 | Total: 45",
            "referenceSolution": "const entrada = \"  Lote a12: 30 uds | Lote b45: 15 uds  \";\nconst lotes = [];\nlet total = 0;\nfor (const [, codigo, unidades] of entrada.trim().matchAll(/Lote ([a-z]\\d+): (\\d+) uds/gi)) {\n  lotes.push(codigo.toUpperCase());\n  total += Number(unidades);\n}\nconsole.log(`Lotes: ${lotes.join(\",\")} | Total: ${total}`);",
            "mustContain": [
              ".matchAll(",
              "Number(",
              ".toUpperCase()"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluaci?n U1",
    "description": "Examen de unidad 1",
    "passingScore": 70,
    "xpReward": 200,
    "theoryQuestions": [
      {
        "id": "js-u1-q1",
        "prompt": "¿Qué ocurre al ejecutar el siguiente fragmento en Node.js?",
        "options": [
          "Imprime `4` en consola.",
          "Imprime `3` ignorando la segunda línea.",
          "Lanza un `TypeError` porque `const` no permite reasignar el enlace.",
          "Cambia automáticamente `const` por `let` en modo no estricto."
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje.",
        "codeSnippet": "const intentos = 3;\nintentos = 4;\nconsole.log(intentos);"
      },
      {
        "id": "js-u1-q2",
        "prompt": "¿Cuál es la salida exacta de `console.log(typeof null, typeof \"42\")`?",
        "options": [
          "`object string`",
          "`null string`",
          "`undefined number`",
          "`object number`"
        ],
        "correctIndex": 0,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u1-q3",
        "prompt": "¿Qué expresión devuelve `false`?",
        "options": [
          "`\"10\" == 10`",
          "`Number(\"10\") === 10`",
          "`Number.isNaN(Number(\"hola\"))`",
          "`\"10\" === 10`"
        ],
        "correctIndex": 3,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u1-q4",
        "prompt": "¿Qué imprime este bloque con `const`?",
        "options": [
          "`editor`",
          "`invitado`",
          "`undefined`",
          "Lanza `SyntaxError` por nombre duplicado."
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje.",
        "codeSnippet": "const rol = \"invitado\";\n{\n  const rol = \"editor\";\n}\nconsole.log(rol);"
      },
      {
        "id": "js-u1-q5",
        "prompt": "Si `const texto = \"  hola  \";` y ejecutamos `texto.trim();`, ¿qué contiene `texto` después?",
        "options": [
          "`\"hola\"` sin espacios.",
          "`undefined` porque `.trim()` vacía la cadena.",
          "`\"  hola  \"` porque las cadenas son inmutables y `.trim()` devuelve una copia nueva.",
          "Un arreglo `[\"hola\"]`."
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u1-q6",
        "prompt": "¿Qué devuelve `\"A-B-C\".split(\"-\")[1]`?",
        "options": [
          "`\"A\"`",
          "`\"B\"`",
          "`\"C\"`",
          "`\"-\"`"
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u1-q7",
        "prompt": "Si defines `const re = /\\d+/g;` y llamas `re.test(\"v1\")` dos veces seguidas, ¿por qué la segunda devuelve `false`?",
        "options": [
          "Porque la bandera `g` hace que `re.lastIndex` avance tras la primera coincidencia y la segunda empiece después del final de `\"v1\"`.",
          "Porque `.test()` destruye la expresión regular al primer uso.",
          "Porque `\\d+` solo funciona en modo `i`.",
          "Porque `\"v1\"` es inmutable y cambia de tipo tras el primer `.test()`."
        ],
        "correctIndex": 0,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u1-q8",
        "prompt": "¿Qué expresión regular exige un punto literal antes de `\"txt\"` y cuenta correctamente caracteres Unicode fuera del BMP?",
        "options": [
          "`/^.+.txt$/`",
          "`/^.+\\.txt$/g`",
          "`/^[a-z]+.txt$/i`",
          "`/^.+\\.txt$/u`"
        ],
        "correctIndex": 3,
        "explanation": "Revisa la regla del lenguaje."
      }
    ],
    "practicalTasks": [
      {
        "id": "js-u1-p1",
        "title": "Limpiador de código de pedido",
        "prompt": "Recibes `crudo = \"  ord-408-ok  \"`. Quita los espacios externos, pasa el texto a mayúsculas, separa por `\"-\"` y muestra el número de orden y el estado usando un template literal: `Orden 408: OK`.",
        "hint": "`const partes = crudo.trim().toUpperCase().split(\"-\");` coloca `\"408\"` en `partes[1]` y `\"OK\"` en `partes[2]`.",
        "initialCode": "const crudo = \"  ord-408-ok  \";\n// Normaliza, divide y muestra \"Orden 408: OK\"",
        "expectedOutput": "Orden 408: OK",
        "referenceSolution": "const crudo = \"  ord-408-ok  \";\nconst partes = crudo.trim().toUpperCase().split(\"-\");\nconsole.log(`Orden ${partes[1]}: ${partes[2]}`);",
        "mustContain": [
          ".trim()",
          ".toUpperCase()",
          ".split(",
          "${"
        ],
        "mustNotContain": [
          "var"
        ]
      },
      {
        "id": "js-u1-p2",
        "title": "Conversión segura de tarifa y recargo",
        "prompt": "Tienes `baseTexto = \"120\"` y `recargoTexto = \"15\"`. Convierte ambos con `Number()`, calcula el total en `let total`, súmale un ajuste fijo de `5` y verifica si `total === 140`. Imprime `total` y la comparación booleana separados por un espacio.",
        "hint": "`let total = Number(baseTexto) + Number(recargoTexto); total += 5;`.",
        "initialCode": "const baseTexto = \"120\";\nconst recargoTexto = \"15\";\n// Convierte, suma, ajusta +5 y valida con ===",
        "expectedOutput": "140 true",
        "referenceSolution": "const baseTexto = \"120\";\nconst recargoTexto = \"15\";\nlet total = Number(baseTexto) + Number(recargoTexto);\ntotal += 5;\nconsole.log(total, total === 140);",
        "mustContain": [
          "Number(",
          "let total",
          "==="
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u1-p3",
        "title": "Registro de acceso con alcance aislado",
        "prompt": "Declara `const usuario = \"Nora\"` en el ámbito principal. Dentro de un bloque `{ ... }`, declara `const rol = \"admin\"` y muestra `[admin] Nora`. Fuera del bloque, muestra `Sesión finalizada: Nora`.",
        "hint": "Dentro de `{ ... }` usa `const rol = \"admin\"; console.log(\\`[${rol}] ${usuario}\\`);`.",
        "initialCode": "const usuario = \"Nora\";\n{\n  // Declara rol aquí y muestra \"[admin] Nora\"\n}\n// Muestra \"Sesión finalizada: Nora\"",
        "expectedOutput": "[admin] Nora\nSesión finalizada: Nora",
        "referenceSolution": "const usuario = \"Nora\";\n{\n  const rol = \"admin\";\n  console.log(`[${rol}] ${usuario}`);\n}\nconsole.log(`Sesi\\u00f3n finalizada: ${usuario}`);",
        "mustContain": [
          "const usuario",
          "const rol",
          "${"
        ],
        "mustNotContain": [
          "var"
        ]
      },
      {
        "id": "js-u1-p4",
        "title": "Extractor de ticket y estado con `RegExp`",
        "prompt": "Dada `linea = \"  ticket=INC-709 estado=abierto  \"`, limpia espacios externos con `.trim()`, aplica `.match(/ticket=([A-Z]+-\\d+)\\s+estado=([a-z]+)/i)` para capturar el código y el estado, e imprime `INC-709 -> ABIERTO`.",
        "hint": "`const m = linea.trim().match(/ticket=([A-Z]+-\\d+)\\s+estado=([a-z]+)/i);` deja `\"INC-709\"` en `m[1]` y `\"abierto\"` en `m[2]`.",
        "initialCode": "const linea = \"  ticket=INC-709 estado=abierto  \";\n// Usa .trim(), .match() con grupos de captura y .toUpperCase()",
        "expectedOutput": "INC-709 -> ABIERTO",
        "referenceSolution": "const linea = \"  ticket=INC-709 estado=abierto  \";\nconst m = linea.trim().match(/ticket=([A-Z]+-\\d+)\\s+estado=([a-z]+)/i);\nconsole.log(`${m[1]} -> ${m[2].toUpperCase()}`);",
        "mustContain": [
          ".trim()",
          ".match(",
          ".toUpperCase()",
          "${"
        ],
        "mustNotContain": [
          "var"
        ]
      }
    ]
  }
};
