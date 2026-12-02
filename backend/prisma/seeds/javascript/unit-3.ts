import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit3: SectionSeed = {
  "concept": {
    "slug": "funciones-y-closures",
    "previousSlugs": [
      "functions"
    ],
    "title": "Funciones, closures y orden superior",
    "description": "Funciones, closures y orden superior",
    "orderIndex": 3
  },
  "lessons": [
    {
      "title": "Declaración, expresión y parámetros por defecto / rest (`...args`)",
      "previousTitles": [
        "Definir y llamar una función",
        "Subrutinas",
        "Asignar un valor por defecto a un parámetro",
        "Parámetros por Defecto"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 150,
      "content": {
        "context": "Un servicio de facturación necesita calcular totales tanto para dos artículos como para diez, aplicando una tasa de impuesto predeterminada cuando el cliente no especifica una región especial.",
        "theory": "Una **función** encapsula una tarea reutilizable: recibe entradas (**parámetros**), procesa lógica y entrega un resultado mediante **`return`**. Sin `return` explícito, la función devuelve `undefined`.\n\nExisten dos formas clásicas de definirlas:\n- **Declaración de función**: `function calcularTotal(a, b) { return a + b; }`. Se eleva (*hoisting*) dentro de su ámbito, por lo que puede invocarse antes o después de su línea en el archivo.\n- **Expresión de función**: `const calcularTotal = function (a, b) { return a + b; };`. Se comporta como un valor asignado a una constante: solo está disponible a partir de la línea donde se inicializa, haciendo explícito el flujo de dependencias.\n\nPara firmas flexibles:\n- **Parámetros por defecto**: `function saludar(nombre = \"equipo\")` usa `\"equipo\"` únicamente si no se pasa argumento o si se pasa `undefined` (no si se pasa `null`, `\"\"` o `0`).\n- **Parámetro rest (`...args`)**: colocado **siempre al final** de la lista de parámetros, recopila cualquier cantidad de argumentos sobrantes en un **arreglo real** (`Array`), permitiendo usar `.length` o `for...of`.",
        "comparison": "- **Imprimir dentro de la función en lugar de retornar**: una función que solo hace `console.log()` devuelve `undefined` y no puede reutilizarse en cálculos posteriores (`doble(3) + 1` produciría `NaN`).\n- **Colocar código después de `return`**: `return` termina inmediatamente la ejecución de la función; cualquier línea debajo en ese mismo bloque es inalcanzable.\n- **Poner el parámetro rest antes del final**: `function f(...inicio, ultimo)` lanza `SyntaxError: Rest parameter must be last formal parameter`.",
        "instructions": "Define la función `areaRectangulo(ancho, alto)` que devuelva `ancho * alto`. Llámala con `6` y `4` y muestra el resultado en consola.",
        "initialCode": "// Define areaRectangulo(ancho, alto) y muestra areaRectangulo(6, 4)",
        "expectedOutput": "24",
        "examples": [
          {
            "id": "js-u3-l1-example-1",
            "title": "Declaración, expresión y parámetro por defecto",
            "explanation": "**Ejemplo 1 (`js-u3-l1-example-1`) — Declaración, expresión y parámetro por defecto**\nComparamos una función declarada con valor por defecto frente a una expresión de función que consume su retorno.",
            "code": "function calcularPrecio(base, impuesto = 0.1) {\n  return base + base * impuesto;\n}\n\nconst formatear = function (etiqueta, monto) {\n  return `${etiqueta}: ${monto}`;\n};\n\nconsole.log(formatear(\"Estándar\", calcularPrecio(100)));\nconsole.log(formatear(\"Reducido\", calcularPrecio(100, 0)));",
            "expectedOutput": "Estándar: 110\nReducido: 100"
          },
          {
            "id": "js-u3-l1-example-2",
            "title": "Parámetro rest (`...valores`) para promedio variable",
            "explanation": "**Ejemplo 2 (`js-u3-l1-example-2`) — Parámetro rest (`...valores`) para promedio variable**\nAgrupamos cualquier cantidad de calificaciones en un arreglo real y recorremos sus valores.",
            "code": "function promedio(etiqueta, ...notas) {\n  if (notas.length === 0) return `${etiqueta}: sin datos`;\n  let suma = 0;\n  for (const nota of notas) suma += nota;\n  return `${etiqueta}: ${suma / notas.length}`;\n}\n\nconsole.log(promedio(\"Grupo A\", 8, 9, 10));\nconsole.log(promedio(\"Grupo B\"));",
            "expectedOutput": "Grupo A: 9\nGrupo B: sin datos"
          }
        ],
        "exercises": [
          {
            "id": "js-u3-l1-ex1",
            "title": "Función rectángulo con `return`",
            "prompt": "Define la función `areaRectangulo(ancho, alto)` que devuelva `ancho * alto`. Llámala con `6` y `4` y muestra el resultado en consola.",
            "hint": "Escribe `function areaRectangulo(ancho, alto) { return ancho * alto; }` y luego `console.log(areaRectangulo(6, 4));`.",
            "initialCode": "// Define areaRectangulo(ancho, alto) y muestra areaRectangulo(6, 4)",
            "expectedOutput": "24",
            "referenceSolution": "function areaRectangulo(ancho, alto) { return ancho * alto; }\nconsole.log(areaRectangulo(6, 4));",
            "mustContain": [
              "function areaRectangulo",
              "return"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u3-l1-ex2",
            "title": "Expresión de función con parámetro por defecto",
            "prompt": "Crea la expresión de función `const crearTicket = function (titulo, prioridad = \"normal\") { ... }` que devuelva `\"[prioridad] titulo\"`. Imprime `crearTicket(\"Revisar logs\")` y `crearTicket(\"Caída API\", \"alta\")` en líneas separadas.",
            "hint": "`return \\`[${prioridad}] ${titulo}\\`;`.",
            "initialCode": "// Crea crearTicket como expresión de función con prioridad por defecto \"normal\"",
            "expectedOutput": "[normal] Revisar logs\n[alta] Caída API",
            "referenceSolution": "const crearTicket = function (titulo, prioridad = \"normal\") { return `[${prioridad}] ${titulo}`; };\nconsole.log(crearTicket(\"Revisar logs\"));\nconsole.log(crearTicket(\"Ca\\u00edda API\", \"alta\"));",
            "mustContain": [
              "const crearTicket",
              "function",
              "="
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u3-l1-ex3",
            "title": "Reparar retorno faltante y parámetro rest mal ubicado",
            "prompt": "El código pretende unir un prefijo con cualquier número de etiquetas usando `...etiquetas`, pero tiene el parámetro rest al inicio y olvida devolver el texto final. Corrígelo para mostrar `DEV: js, node, api`.",
            "hint": "Cambia la firma a `function etiquetar(prefijo, ...etiquetas)` y añade `return resultado;`.",
            "initialCode": "function etiquetar(...etiquetas, prefijo) {\n  const resultado = `${prefijo}: ${etiquetas.join(\", \")}`;\n}\n\nconsole.log(etiquetar(\"DEV\", \"js\", \"node\", \"api\"));",
            "expectedOutput": "DEV: js, node, api",
            "referenceSolution": "function etiquetar(prefijo, ...etiquetas) { const resultado = `${prefijo}: ${etiquetas.join(\", \")}`; return resultado; }\nconsole.log(etiquetar(\"DEV\", \"js\", \"node\", \"api\"));",
            "mustContain": [
              "...etiquetas",
              "return"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u3-l1-ex4",
            "title": "Calculadora de pedido con envío y rest",
            "prompt": "Implementa `totalPedido(envio = 5, ...precios)` que sume todos los `precios` y les añada `envio` (si no hay precios, devuelve `0` sin cobrar envío). Imprime `totalPedido(0, 20, 30)` y `totalPedido(undefined, 15, 10)` en dos líneas.",
            "hint": "Si `precios.length === 0`, retorna `0`; si no, acumula con `for (const p of precios)` y retorna `suma + envio`.",
            "initialCode": "// Define totalPedido(envio = 5, ...precios)",
            "expectedOutput": "50\n30",
            "referenceSolution": "function totalPedido(envio = 5, ...precios) { if (precios.length === 0) return 0; let suma = 0; for (const p of precios) suma += p; return suma + envio; }\nconsole.log(totalPedido(0, 20, 30));\nconsole.log(totalPedido(undefined, 15, 10));",
            "mustContain": [
              "...precios",
              "return",
              "for"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Arrow functions y retorno implícito",
      "previousTitles": [
        "Escribir una función flecha",
        "Sintaxis de Flecha",
        "Devolver un valor desde una función flecha",
        "Anulación de Subrutina"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 150,
      "content": {
        "context": "En transformaciones de datos, filtros o manejadores breves de eventos, las funciones flecha eliminan código repetitivo (`function` y `return`) haciendo que la intención de cada transformación salte a la vista.",
        "theory": "Las **arrow functions** (funciones flecha) introducidas en ES6 ofrecen una sintaxis compacta para expresiones de función:\n- **Forma completa con llaves**: `(a, b) => { const s = a + b; return s; }`. Cuando usas `{ ... }`, el `return` sigue siendo **obligatorio** si quieres devolver un valor.\n- **Retorno implícito sin llaves**: `(a, b) => a + b`. Si el cuerpo es una única expresión sin llaves, JavaScript devuelve automáticamente su resultado.\n- **Paréntesis en parámetros**: con un único parámetro sin valor por defecto, los paréntesis son opcionales (`n => n * 2`). Con cero parámetros (`() => ...`), múltiples parámetros (`(a, b) => ...`), valores por defecto o desestructuración, los paréntesis son obligatorios.\n- **Caso especial — devolver un objeto literal**: `x => { valor: x }` interpreta `{ ... }` como bloque de función y devuelve `undefined` (o falla). Para devolver un objeto implícitamente debes rodearlo con paréntesis: **`x => ({ valor: x })`**.\n\n**¿Cuándo usar flecha vs función normal?**\n- Usa **arrow functions** para transformaciones breves, callbacks y funciones puras que heredan el `this` externo.\n- Prefiere **`function` normal** (o sintaxis de método `saludar() {}`) para funciones de nivel superior extensas que aprovechan *hoisting* o métodos de objetos/clases que necesitan su propio `this` dinámico.",
        "comparison": "- **Llaves sin `return`**: `const doble = n => { n * 2; };` devuelve `undefined`. Quita las llaves (`n => n * 2`) o añade `return`.\n- **Devolver objeto sin paréntesis**: `const crear = id => { id: id };` no devuelve un objeto (`id:` se interpreta como etiqueta de sentencia); escribe `id => ({ id })`.\n- **Usar arrow function como método que lee `this`**: en un objeto literal, `presentar: () => this.nombre` no apunta al objeto sino al ámbito léxico externo.",
        "instructions": "Declara `const aSegundos = ...` como arrow function sin llaves que convierta `minutos` en segundos (`minutos * 60`). Imprime `aSegundos(4)`.",
        "initialCode": "// Define aSegundos con retorno implícito e imprime aSegundos(4)",
        "expectedOutput": "240",
        "examples": [
          {
            "id": "js-u3-l2-example-1",
            "title": "Retorno implícito vs cuerpo con llaves",
            "explanation": "**Ejemplo 1 (`js-u3-l2-example-1`) — Retorno implícito vs cuerpo con llaves**\nObserva cómo ambas formas producen un resultado cuando el cuerpo con llaves incluye `return`.",
            "code": "const triple = n => n * 3;\nconst clasificar = n => {\n  if (n >= 10) return \"alto\";\n  return \"bajo\";\n};\n\nconsole.log(triple(4), clasificar(12), clasificar(5));",
            "expectedOutput": "12 alto bajo"
          },
          {
            "id": "js-u3-l2-example-2",
            "title": "Devolver un objeto literal de forma implícita",
            "explanation": "**Ejemplo 2 (`js-u3-l2-example-2`) — Devolver un objeto literal de forma implícita**\nLos paréntesis alrededor de `{ ... }` permiten construir objetos limpios en una línea.",
            "code": "const crearPunto = (x, y = 0) => ({ x, y, etiqueta: `(${x},${y})` });\n\nconst p = crearPunto(3, 7);\nconsole.log(p.etiqueta, p.x + p.y);",
            "expectedOutput": "(3,7) 10"
          }
        ],
        "exercises": [
          {
            "id": "js-u3-l2-ex1",
            "title": "Conversor a segundos con retorno implícito",
            "prompt": "Declara `const aSegundos = ...` como arrow function sin llaves que convierta `minutos` en segundos (`minutos * 60`). Imprime `aSegundos(4)`.",
            "hint": "`const aSegundos = minutos => minutos * 60;`.",
            "initialCode": "// Define aSegundos con retorno implícito e imprime aSegundos(4)",
            "expectedOutput": "240",
            "referenceSolution": "const aSegundos = minutos => minutos * 60;\nconsole.log(aSegundos(4));",
            "mustContain": [
              "=>"
            ],
            "mustNotContain": [
              "function",
              "return"
            ]
          },
          {
            "id": "js-u3-l2-ex2",
            "title": "Función flecha con múltiples parámetros y cuerpo condicional",
            "prompt": "Escribe la arrow function `calcularEnvio = (total, vip = false) => { ... }` que devuelva `0` si `vip` es `true` o `total >= 100`, y `8` en caso contrario. Imprime `calcularEnvio(40, true)` y `calcularEnvio(40)` separados por espacio.",
            "hint": "Dentro de `{ ... }`, usa `if (vip || total >= 100) return 0; return 8;`.",
            "initialCode": "// Implementa calcularEnvio con arrow function",
            "expectedOutput": "0 8",
            "referenceSolution": "const calcularEnvio = (total, vip = false) => { if (vip || total >= 100) return 0; return 8; };\nconsole.log(calcularEnvio(40, true), calcularEnvio(40));",
            "mustContain": [
              "=>",
              "return"
            ],
            "mustNotContain": [
              "function"
            ]
          },
          {
            "id": "js-u3-l2-ex3",
            "title": "Reparar retorno de objeto literal y llaves vacías",
            "prompt": "`crearUsuario` devuelve `undefined` y `duplicar` también devuelve `undefined` por errores de sintaxis en arrow functions. Corrígelas para imprimir `Ada: 20`.",
            "hint": "Quita las llaves en `duplicar` (`n => n * 2`) y envuelve el objeto de `crearUsuario` entre paréntesis `({ nombre, puntos })`.",
            "initialCode": "const duplicar = n => { n * 2; };\nconst crearUsuario = (nombre, puntos) => { nombre: nombre, puntos: puntos };\n\nconst u = crearUsuario(\"Ada\", duplicar(10));\nconsole.log(`${u.nombre}: ${u.puntos}`);",
            "expectedOutput": "Ada: 20",
            "referenceSolution": "const duplicar = n => n * 2;\nconst crearUsuario = (nombre, puntos) => ({ nombre, puntos });\nconst u = crearUsuario(\"Ada\", duplicar(10));\nconsole.log(`${u.nombre}: ${u.puntos}`);",
            "mustContain": [
              "=>"
            ],
            "mustNotContain": [
              "function"
            ]
          },
          {
            "id": "js-u3-l2-ex4",
            "title": "Fábrica de resúmenes con flechas combinadas",
            "prompt": "Crea `const crearItem = (nombre, precio) => ({ nombre, subtotal: precio * 2 });` y `const formatear = item => \\`${item.nombre} -> $${item.subtotal}\\`;`. Imprime el resultado de formatear `crearItem(\"Cable\", 7)`.",
            "hint": "Llama `console.log(formatear(crearItem(\"Cable\", 7)));`.",
            "initialCode": "// Define crearItem y formatear como arrow functions e imprime el resultado",
            "expectedOutput": "Cable -> $14",
            "referenceSolution": "const crearItem = (nombre, precio) => ({ nombre, subtotal: precio * 2 });\nconst formatear = item => `${item.nombre} -> $${item.subtotal}`;\nconsole.log(formatear(crearItem(\"Cable\", 7)));",
            "mustContain": [
              "=>",
              "({",
              "crearItem",
              "formatear"
            ],
            "mustNotContain": [
              "function"
            ]
          }
        ]
      }
    },
    {
      "title": "Alcance léxico y closures",
      "previousTitles": [
        "Leer una variable del ámbito externo",
        "Infiltración de Ámbito",
        "Conservar estado con una clausura",
        "Clausuras (Closures)",
        "Usar alcance de bloque en un bucle",
        "Trampa del Closure"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "Contadores de peticiones por usuario, generadores de IDs incrementales, funciones configuradas con tasas de descuento o limitadores de intentos necesitan recordar su propio estado privado sin exponer variables manipulables desde fuera.",
        "theory": "El **alcance léxico** (*lexical scope*) significa que la visibilidad de las variables se determina por la posición física donde se **escribe** la función en el código fuente, no por el lugar desde donde se la llama. Una función interna puede leer y actualizar variables declaradas en su función contenedora, pero el exterior no puede ver las variables internas.\n\nUn **closure** (clausura) nace cuando una función recuerda y conserva acceso a su entorno léxico **incluso después de que la función exterior haya terminado de ejecutarse**. Por ejemplo, si `crearContador()` declara `let cuenta = 0;` y devuelve `() => ++cuenta`, cada vez que invoques la función devuelta seguirá accediendo a esa misma `cuenta` privada, mientras otra llamada a `crearContador()` creará un entorno independiente con su propia `cuenta`.\n\nEn bucles asíncronos o que guardan callbacks en arreglos, usar `let` en lugar de `var` crea una vinculación distinta por cada iteración del bucle, evitando el famoso fallo clásico donde todas las funciones compartían el valor final del índice.",
        "comparison": "- **Creer que dos instancias comparten el mismo closure**: llamar dos veces a una fábrica (`const c1 = crear(); const c2 = crear();`) crea dos cajas de memoria separadas.\n- **Usar `var` en bucles que crean callbacks**: `for (var i = 0; i < 3; i++) fns.push(() => i)` hace que todas las funciones impriman `3`; usar `let i` soluciona el problema creando un enlace léxico por vuelta.\n- **Exponer mutación accidental**: si devuelves directamente un arreglo u objeto interno sin protegerlo, el exterior podrá alterarlo saltándose el closure.",
        "instructions": "Implementa `crearEtiquetador(modulo)` que devuelva una arrow function `mensaje => \\`[${modulo}] ${mensaje}\\``. Crea `const logAuth = crearEtiquetador(\"AUTH\");` e imprime `logAuth(\"Inicio\")`.",
        "initialCode": "// Define crearEtiquetador(modulo) y úsalo con \"AUTH\" y \"Inicio\"",
        "expectedOutput": "[AUTH] Inicio",
        "examples": [
          {
            "id": "js-u3-l3-example-1",
            "title": "Fábrica de multiplicadores y contadores independientes",
            "explanation": "**Ejemplo 1 (`js-u3-l3-example-1`) — Fábrica de multiplicadores y contadores independientes**\nMostramos cómo el parámetro de configuración y una variable local sobreviven en el closure.",
            "code": "function crearAcumulador(inicial = 0) {\n  let total = inicial;\n  return paso => {\n    total += paso;\n    return total;\n  };\n}\n\nconst cajaA = crearAcumulador(10);\nconst cajaB = crearAcumulador(100);\n\nconsole.log(cajaA(5), cajaA(3));\nconsole.log(cajaB(20));",
            "expectedOutput": "15 18\n120"
          },
          {
            "id": "js-u3-l3-example-2",
            "title": "Alcance léxico por iteración con `let`",
            "explanation": "**Ejemplo 2 (`js-u3-l3-example-2`) — Alcance léxico por iteración con `let`**\nCada función almacenada en el arreglo recuerda el índice exacto de su iteración.",
            "code": "const acciones = [];\nfor (let i = 1; i <= 3; i++) {\n  acciones.push(() => `Paso ${i}`);\n}\n\nconsole.log(acciones[0](), \"|\", acciones[2]());",
            "expectedOutput": "Paso 1 | Paso 3"
          }
        ],
        "exercises": [
          {
            "id": "js-u3-l3-ex1",
            "title": "Fábrica de prefijos léxicos",
            "prompt": "Implementa `crearEtiquetador(modulo)` que devuelva una arrow function `mensaje => \\`[${modulo}] ${mensaje}\\``. Crea `const logAuth = crearEtiquetador(\"AUTH\");` e imprime `logAuth(\"Inicio\")`.",
            "hint": "`function crearEtiquetador(modulo) { return mensaje => \\`[${modulo}] ${mensaje}\\`; }`.",
            "initialCode": "// Define crearEtiquetador(modulo) y úsalo con \"AUTH\" y \"Inicio\"",
            "expectedOutput": "[AUTH] Inicio",
            "referenceSolution": "function crearEtiquetador(modulo) { return mensaje => `[${modulo}] ${mensaje}`; }\nconst logAuth = crearEtiquetador(\"AUTH\");\nconsole.log(logAuth(\"Inicio\"));",
            "mustContain": [
              "crearEtiquetador",
              "return",
              "=>"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u3-l3-ex2",
            "title": "Generador privado de folios consecutivos",
            "prompt": "Crea `crearGeneradorId(prefijo)` con un contador interno que inicie en `0`. Cada llamada a la función devuelta incrementa el contador en `1` y retorna `${prefijo}-${contador}`. Crea `const gen = crearGeneradorId(\"ORD\");` e imprime tres llamadas separadas por espacio.",
            "hint": "Declara `let contador = 0;` dentro de `crearGeneradorId` y dentro de la función retornada haz `contador += 1; return \\`${prefijo}-${contador}\\`;`.",
            "initialCode": "// Implementa crearGeneradorId(prefijo) e imprime 3 IDs consecutivos",
            "expectedOutput": "ORD-1 ORD-2 ORD-3",
            "referenceSolution": "function crearGeneradorId(prefijo) { let contador = 0; return () => { contador += 1; return `${prefijo}-${contador}`; }; }\nconst gen = crearGeneradorId(\"ORD\");\nconsole.log(gen(), gen(), gen());",
            "mustContain": [
              "let",
              "return"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u3-l3-ex3",
            "title": "Corregir la trampa clásica del closure en bucle",
            "prompt": "Este fragmento imprime `3 3 3` porque `var` comparte la misma variable `i` entre todos los callbacks. Corrígelo cambiando el mínimo necesario para que imprima `0 1 2`.",
            "hint": "Reemplaza `var i` por `let i` para crear un enlace nuevo en cada iteración.",
            "initialCode": "const lectores = [];\nfor (var i = 0; i < 3; i++) {\n  lectores.push(() => i);\n}\nconsole.log(lectores[0](), lectores[1](), lectores[2]());",
            "expectedOutput": "0 1 2",
            "referenceSolution": "const lectores = [];\nfor (let i = 0; i < 3; i++) lectores.push(() => i);\nconsole.log(lectores[0](), lectores[1](), lectores[2]());",
            "mustContain": [
              "for (let i"
            ],
            "mustNotContain": [
              "var"
            ]
          },
          {
            "id": "js-u3-l3-ex4",
            "title": "Billetera con saldo privado y límite de retiro",
            "prompt": "Implementa `crearCuenta(saldoInicial)` que devuelva un objeto con dos métodos: `depositar(monto)` (suma al saldo y lo retorna) y `retirar(monto)` (si `monto <= saldo`, resta y retorna el nuevo saldo; si no alcanza, retorna `\"Fondos insuficientes\"` sin modificar `saldo`). Ejecuta `depositar(50)`, `retirar(30)` y `retirar(200)` sobre una cuenta que inicia en `100` e imprime los tres resultados separados por `\" | \"`.",
            "hint": "Declara `let saldo = saldoInicial;` y retorna `{ depositar(monto) { ... }, retirar(monto) { ... } }`.",
            "initialCode": "function crearCuenta(saldoInicial) {\n  // Guarda saldo privado y retorna { depositar, retirar }\n}\n\nconst cuenta = crearCuenta(100);\nconsole.log(cuenta.depositar(50), \"|\", cuenta.retirar(30), \"|\", cuenta.retirar(200));",
            "expectedOutput": "150 | 120 | Fondos insuficientes",
            "referenceSolution": "function crearCuenta(saldoInicial) { let saldo = saldoInicial; return { depositar(monto) { saldo += monto; return saldo; }, retirar(monto) { if (monto <= saldo) { saldo -= monto; return saldo; } return \"Fondos insuficientes\"; } }; }\nconst cuenta = crearCuenta(100);\nconsole.log(cuenta.depositar(50), \"|\", cuenta.retirar(30), \"|\", cuenta.retirar(200));",
            "mustContain": [
              "let saldo",
              "depositar",
              "retirar"
            ],
            "mustNotContain": [
              "this.saldo"
            ]
          }
        ]
      }
    },
    {
      "title": "Callbacks y funciones de orden superior",
      "previousTitles": [
        "Resolver un problema con recursión",
        "Cifrado de Protocolo",
        "Seguir el orden de ejecución",
        "Contexto de Ejecución"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "Las APIs modernas de JavaScript —desde `.map()` y `.filter()` hasta middlewares de servidores o validadores de formularios— funcionan pasando funciones como argumentos para separar la estructura de control del comportamiento específico.",
        "theory": "En JavaScript, las funciones son **valores de primera clase**: pueden guardarse en variables, pasarse como argumentos y devolverse desde otras funciones.\nUna **función de orden superior** (*Higher-Order Function*, HOF) es aquella que cumple al menos una de estas condiciones:\n1. **Recibe una o más funciones como argumento** (llamadas **callbacks**). Por ejemplo, `aplicarDosVeces(valor, fn)` ejecuta `fn(fn(valor))` sin importarle qué operación concreta haga `fn`.\n2. **Devuelve una nueva función** como resultado, permitiendo configurar comportamientos o componer tuberías (*pipelines*).\n\nLa **composición sencilla** consiste en conectar funciones pequeñas: `componer(f, g)` produce una nueva función `x => f(g(x))`, aplicando primero `g` y pasando su resultado a `f`.",
        "comparison": "- **Invocar el callback al pasarlo**: escribir `ejecutar(saludar())` en lugar de `ejecutar(saludar)` ejecuta `saludar` inmediatamente y pasa su valor de retorno (por ejemplo `undefined`) en lugar de la función misma.\n- **Olvidar pasar el argumento al callback dentro de la HOF**: definir `function transformar(valor, fn) { return fn(); }` ignora `valor`; debes invocar `fn(valor)`.\n- **Confundir orden en composición `f(g(x))`**: `g` se ejecuta primero (adentro) y `f` recibe el resultado de `g` (afuera).",
        "instructions": "Implementa `aplicar(valor, operacion)` para que devuelva `operacion(valor)`. Pásale `7` y una arrow function que sume `3`, e imprime el resultado.",
        "initialCode": "// Define aplicar(valor, operacion) y pruébala con 7 y x => x + 3",
        "expectedOutput": "10",
        "examples": [
          {
            "id": "js-u3-l4-example-1",
            "title": "Función de orden superior que recibe un callback",
            "explanation": "**Ejemplo 1 (`js-u3-l4-example-1`) — Función de orden superior que recibe un callback**\nSeparamos el recorrido de transformación del criterio concreto enviado por quien llama.",
            "code": "function transformarLista(lista, callback) {\n  const resultado = [];\n  for (const item of lista) {\n    resultado.push(callback(item));\n  }\n  return resultado;\n}\n\nconst precios = [10, 20, 30];\nconst conDescuento = transformarLista(precios, p => p - 2);\nconsole.log(conDescuento.join(\" \"));",
            "expectedOutput": "8 18 28"
          },
          {
            "id": "js-u3-l4-example-2",
            "title": "HOF que devuelve una función compuesta",
            "explanation": "**Ejemplo 2 (`js-u3-l4-example-2`) — HOF que devuelve una función compuesta**\n`componer` une dos transformaciones puras en una nueva función reutilizable.",
            "code": "const componer = (f, g) => x => f(g(x));\nconst limpiar = s => s.trim();\nconst mayus = s => s.toUpperCase();\n\nconst normalizar = componer(mayus, limpiar);\nconsole.log(normalizar(\"  codenexus  \"));",
            "expectedOutput": "CODENEXUS"
          }
        ],
        "exercises": [
          {
            "id": "js-u3-l4-ex1",
            "title": "Aplicar una operación con callback",
            "prompt": "Implementa `aplicar(valor, operacion)` para que devuelva `operacion(valor)`. Pásale `7` y una arrow function que sume `3`, e imprime el resultado.",
            "hint": "`function aplicar(valor, operacion) { return operacion(valor); }`.",
            "initialCode": "// Define aplicar(valor, operacion) y pruébala con 7 y x => x + 3",
            "expectedOutput": "10",
            "referenceSolution": "function aplicar(valor, operacion) { return operacion(valor); }\nconsole.log(aplicar(7, x => x + 3));",
            "mustContain": [
              "aplicar",
              "=>"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u3-l4-ex2",
            "title": "Filtrador manual con predicado callback",
            "prompt": "Implementa `filtrarManual(lista, cumple)` que devuelva un arreglo nuevo solo con los elementos para los que `cumple(elemento)` retorne `true`. Úsala con `[3, 8, 12, 5]` y el predicado `n => n >= 8`, e imprime los valores unidos por `\", \"`.",
            "hint": "Crea `const salida = [];` y dentro del bucle escribe `if (cumple(item)) salida.push(item);`.",
            "initialCode": "function filtrarManual(lista, cumple) {\n  // Recorre lista y conserva los elementos donde cumple(el) sea true\n}\n\nconst mayores = filtrarManual([3, 8, 12, 5], n => n >= 8);\nconsole.log(mayores.join(\", \"));",
            "expectedOutput": "8, 12",
            "referenceSolution": "function filtrarManual(lista, cumple) { const salida = []; for (const item of lista) if (cumple(item)) salida.push(item); return salida; }\nconst mayores = filtrarManual([3, 8, 12, 5], n => n >= 8);\nconsole.log(mayores.join(\", \"));",
            "mustContain": [
              "cumple(",
              "for",
              ".push("
            ],
            "mustNotContain": [
              ".filter("
            ]
          },
          {
            "id": "js-u3-l4-ex3",
            "title": "Corregir callback invocado por adelantado",
            "prompt": "El código lanza `TypeError: fn is not a function` porque se ejecutó `cuadrado()` al pasarlo como argumento y además `ejecutarDosVeces` ignoró `valor`. Corrige ambos fallos para imprimir `81`.",
            "hint": "Pasa `cuadrado` sin paréntesis y llama `fn(valor)` en `const primero`.",
            "initialCode": "function ejecutarDosVeces(valor, fn) {\n  const primero = fn();\n  return fn(primero);\n}\n\nconst cuadrado = n => n * n;\nconsole.log(ejecutarDosVeces(3, cuadrado()));",
            "expectedOutput": "81",
            "referenceSolution": "function ejecutarDosVeces(valor, fn) { const primero = fn(valor); return fn(primero); }\nconst cuadrado = n => n * n;\nconsole.log(ejecutarDosVeces(3, cuadrado));",
            "mustContain": [
              "fn(valor)",
              "cuadrado)"
            ],
            "mustNotContain": [
              "cuadrado()"
            ]
          },
          {
            "id": "js-u3-l4-ex4",
            "title": "Compositor de tubería de tres pasos",
            "prompt": "Implementa `tuberia(...pasos)` que devuelva una función `valorInicial => ...` encargada de aplicar cada función de `pasos` en orden de izquierda a derecha sobre el resultado anterior. Úsala con `n => n + 2`, `n => n * 3` y `n => \\`Total: ${n}\\`` pasando `4`, e imprime el resultado.",
            "hint": "Retorna `valor => { let actual = valor; for (const paso of pasos) actual = paso(actual); return actual; }`.",
            "initialCode": "function tuberia(...pasos) {\n  // Devuelve una función que aplique cada paso en secuencia\n}\n\nconst procesar = tuberia(n => n + 2, n => n * 3, n => `Total: ${n}`);\nconsole.log(procesar(4));",
            "expectedOutput": "Total: 18",
            "referenceSolution": "function tuberia(...pasos) { return valorInicial => { let actual = valorInicial; for (const paso of pasos) actual = paso(actual); return actual; }; }\nconst procesar = tuberia(n => n + 2, n => n * 3, n => `Total: ${n}`);\nconsole.log(procesar(4));",
            "mustContain": [
              "...pasos",
              "return",
              "for"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluaci?n U3",
    "description": "Examen de unidad 3",
    "passingScore": 70,
    "xpReward": 250,
    "theoryQuestions": [
      {
        "id": "js-u3-q1",
        "prompt": "¿Qué imprime `saludar(null)` si la firma es `function saludar(nombre = \"invitado\") { return nombre; }`?",
        "options": [
          "`\"invitado\"`",
          "`null`",
          "`undefined`",
          "Lanza `TypeError`"
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u3-q2",
        "prompt": "¿Qué regla sintáctica es obligatoria al usar un parámetro *rest* (`...args`)?",
        "options": [
          "Debe ser siempre el último parámetro de la función.",
          "Solo puede usarse en funciones flecha sin llaves.",
          "Devuelve un objeto literal con claves numéricas en lugar de un arreglo.",
          "Requiere declarar `arguments` manualmente."
        ],
        "correctIndex": 0,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u3-q3",
        "prompt": "¿Cuál es la forma correcta de devolver un objeto literal con retorno implícito en una arrow function?",
        "options": [
          "`id => { id: id }`",
          "`id => return { id }`",
          "`id => ({ id })`",
          "`id -> ({ id })`"
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u3-q4",
        "prompt": "¿Qué salida produce este código con dos instancias independientes?",
        "options": [
          "`1 2 3`",
          "`0 1 10`",
          "`1 1 11`",
          "`1 2 11`"
        ],
        "correctIndex": 3,
        "explanation": "Revisa la regla del lenguaje.",
        "codeSnippet": "function crearPaso(inicio) {\n  let n = inicio;\n  return () => ++n;\n}\nconst p1 = crearPaso(0);\nconst p2 = crearPaso(10);\nconsole.log(p1(), p1(), p2());"
      },
      {
        "id": "js-u3-q5",
        "prompt": "Si tienes `function ejecutar(fn) { return fn(5); }`, ¿cómo debes pasar la función `doble`?",
        "options": [
          "`ejecutar(doble())`",
          "`ejecutar(doble)`",
          "`ejecutar(\"doble\")`",
          "`ejecutar(&doble)`"
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u3-q6",
        "prompt": "¿Por qué usar `let` en lugar de `var` dentro de un bucle `for` soluciona el fallo de closures en callbacks?",
        "options": [
          "Porque `let` crea una vinculación de bloque independiente en cada iteración del bucle.",
          "Porque `let` congela el valor para impedir que el bucle sume `1`.",
          "Porque `let` convierte el callback en una función síncrona.",
          "Porque `var` no funciona dentro de funciones."
        ],
        "correctIndex": 0,
        "explanation": "Revisa la regla del lenguaje."
      }
    ],
    "practicalTasks": [
      {
        "id": "js-u3-p1",
        "title": "Función variádica con parámetro por defecto y rest",
        "prompt": "Define `resumen(moneda = \"USD\", ...montos)` que sume todos los `montos` y retorne `${total} ${moneda}`. Imprime `resumen(\"EUR\", 12, 8)` y `resumen(undefined, 5, 10)` en dos líneas.",
        "hint": "Inicializa `let total = 0;`, suma con `for (const m of montos)` y retorna `` `${total} ${moneda}` ``.",
        "initialCode": "// Implementa resumen(moneda = \"USD\", ...montos)",
        "expectedOutput": "20 EUR\n15 USD",
        "referenceSolution": "function resumen(moneda = \"USD\", ...montos) { let total = 0; for (const m of montos) total += m; return `${total} ${moneda}`; }\nconsole.log(resumen(\"EUR\", 12, 8));\nconsole.log(resumen(undefined, 5, 10));",
        "mustContain": [
          "...montos",
          "return"
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u3-p2",
        "title": "Limitador de intentos con closure",
        "prompt": "Crea `crearLimitador(maxIntentos)` que mantenga `usados = 0` en un closure y devuelva una función `() => ...`: cada llamada incrementa `usados` mientras `usados <= maxIntentos` y retorna `\"OK 1\"`, `\"OK 2\"`, etc.; una vez superado `maxIntentos`, retorna `\"Bloqueado\"`. Con `maxIntentos = 2`, imprime 3 llamadas seguidas separadas por `\" | \"`.",
        "hint": "Si `usados < maxIntentos`, incrementa `usados++` y devuelve `` `OK ${usados}` ``; si no, devuelve `\"Bloqueado\"`.",
        "initialCode": "function crearLimitador(maxIntentos) {\n  // Implementa el estado privado y la función devuelta\n}\n\nconst intentar = crearLimitador(2);\nconsole.log(intentar(), \"|\", intentar(), \"|\", intentar());",
        "expectedOutput": "OK 1 | OK 2 | Bloqueado",
        "referenceSolution": "function crearLimitador(maxIntentos) { let usados = 0; return () => { if (usados < maxIntentos) { usados++; return `OK ${usados}`; } return \"Bloqueado\"; }; }\nconst intentar = crearLimitador(2);\nconsole.log(intentar(), \"|\", intentar(), \"|\", intentar());",
        "mustContain": [
          "let",
          "return"
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u3-p3",
        "title": "Composición de arrow functions con objeto",
        "prompt": "Escribe `const aplicarImpuesto = (monto, tasa) => monto * (1 + tasa);` y `const empaquetar = (id, total) => ({ id, total });`. Usa ambas para imprimir `A1 -> 120` tras llamar `aplicarImpuesto(100, 0.2)` dentro de `empaquetar(\"A1\", ...)`.",
        "hint": "`const res = empaquetar(\"A1\", aplicarImpuesto(100, 0.2)); console.log(\\`${res.id} -> ${res.total}\\`);`.",
        "initialCode": "// Define aplicarImpuesto y empaquetar como arrow functions con retorno implícito",
        "expectedOutput": "A1 -> 120",
        "referenceSolution": "const aplicarImpuesto = (monto, tasa) => monto * (1 + tasa);\nconst empaquetar = (id, total) => ({ id, total });\nconst res = empaquetar(\"A1\", aplicarImpuesto(100, 0.2));\nconsole.log(`${res.id} -> ${res.total}`);",
        "mustContain": [
          "=>",
          "({"
        ],
        "mustNotContain": [
          "function"
        ]
      }
    ]
  }
};
