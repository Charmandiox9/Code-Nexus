import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit7: SectionSeed = {
  "concept": {
    "slug": "asincronia-y-promesas",
    "previousSlugs": [
      "async"
    ],
    "title": "Asincronía, Promesas y concurrencia en Event Loop",
    "description": "Asincronía, Promesas y concurrencia en Event Loop",
    "orderIndex": 7
  },
  "lessons": [
    {
      "title": "Event Loop, call stack, microtasks vs macrotasks y callbacks asíncronos",
      "previousTitles": [
        "Observar el orden del event loop",
        "El Bucle de Eventos (Event Loop)"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "En Node.js, leer archivos, consultar bases de datos o programar temporizadores ocurre de forma no bloqueante. Entender por qué un `setTimeout(..., 0)` nunca interrumpe el código síncrono actual —y por qué una microtarea se ejecuta antes que un temporizador— evita errores sutiles de sincronización y condiciones de carrera.",
        "theory": "JavaScript ejecuta el código de tu archivo en un **único hilo principal** mediante la **pila de llamadas (*Call Stack*)**. Mientras haya sentencias síncronas ejecutándose, ninguna tarea asíncrona puede interrumpirlas.\n\nCuando programas trabajo diferido, el **Event Loop** de Node.js organiza dos colas con prioridad distinta una vez que el *Call Stack* queda vacío:\n1. **Cola de Microtasks (prioridad alta)**: aquí entran los callbacks registrados con **`queueMicrotask(fn)`** y las continuaciones de Promesas (`.then()`, `await`). El Event Loop **vacía por completo** toda la cola de microtasks antes de avanzar a la siguiente fase.\n2. **Cola de Macrotasks / Timers (prioridad posterior)**: aquí entran los callbacks programados con **`setTimeout(fn, ms)`**. Incluso si el retraso es `0` o `5` ms, un temporizador espera a que termine todo el código síncrono **y** todas las microtasks pendientes.\n\n**Callbacks asíncronos**: históricamente (y en APIs clásicas de Node), las operaciones diferidas reciben una función callback —a menudo con convención `(error, resultado) => ...`— que se invoca cuando el trabajo finaliza.",
        "comparison": "- **Creer que `setTimeout(fn, 0)` se ejecuta inmediatamente**: `0` ms significa \"como mínimo 0 ms después de vaciar el Call Stack y las microtasks\", nunca antes de las líneas síncronas siguientes.\n- **Asumir que un `setTimeout` se ejecuta antes que `queueMicrotask` o `Promise.then`**: las microtasks **siempre** tienen prioridad sobre los temporizadores en el Event Loop.\n- **Intentar `return` desde un callback de `setTimeout` hacia la función exterior**: cuando el callback corre más tarde, la función exterior ya retornó; debes procesar el resultado dentro del callback (o usar Promesas/`async`).",
        "instructions": "Imprime `\"Inicio\"`, programa con `setTimeout(..., 5)` la impresión de `\"Diferido\"`, y luego imprime `\"Sigue síncrono\"`. La salida debe reflejar el orden real del Event Loop.",
        "initialCode": "console.log(\"Inicio\");\n// Programa \"Diferido\" con setTimeout(..., 5)\nconsole.log(\"Sigue síncrono\");",
        "expectedOutput": "Inicio\nSigue síncrono\nDiferido",
        "examples": [
          {
            "id": "js-u7-l1-example-1",
            "title": "Prioridad exacta: Síncrono → Microtask → Macrotask",
            "explanation": "**Ejemplo 1 (`js-u7-l1-example-1`) — Prioridad exacta: Síncrono → Microtask → Macrotask**\nComprobamos el orden determinista entre código síncrono, `queueMicrotask` y `setTimeout` breve.",
            "code": "console.log(\"1. Síncrono A\");\n\nsetTimeout(() => {\n  console.log(\"4. Macrotask (timer)\");\n}, 5);\n\nqueueMicrotask(() => {\n  console.log(\"3. Microtask\");\n});\n\nconsole.log(\"2. Síncrono B\");",
            "expectedOutput": "1. Síncrono A\n2. Síncrono B\n3. Microtask\n4. Macrotask (timer)"
          },
          {
            "id": "js-u7-l1-example-2",
            "title": "Callback asíncrono simulado con convención `(error, dato)`",
            "explanation": "**Ejemplo 2 (`js-u7-l1-example-2`) — Callback asíncrono simulado con convención `(error, dato)`**\nSimulamos una consulta rápida de usuario mediante callback sin bloquear el hilo principal.",
            "code": "function buscarUsuario(id, callback) {\n  queueMicrotask(() => {\n    if (id <= 0) {\n      callback(new Error(\"ID inválido\"), null);\n    } else {\n      callback(null, { id, nombre: \"Ada\" });\n    }\n  });\n}\n\nbuscarUsuario(1, (err, user) => {\n  if (err) {\n    console.log(\"Error:\", err.message);\n  } else {\n    console.log(\"Usuario:\", user.nombre);\n  }\n});\nconsole.log(\"Consulta en curso...\");",
            "expectedOutput": "Consulta en curso...\nUsuario: Ada"
          }
        ],
        "exercises": [
          {
            "id": "js-u7-l1-ex1",
            "title": "Ordenar ejecución síncrona y temporizador",
            "prompt": "Imprime `\"Inicio\"`, programa con `setTimeout(..., 5)` la impresión de `\"Diferido\"`, y luego imprime `\"Sigue síncrono\"`. La salida debe reflejar el orden real del Event Loop.",
            "hint": "`setTimeout(() => console.log(\"Diferido\"), 5);`.",
            "initialCode": "console.log(\"Inicio\");\n// Programa \"Diferido\" con setTimeout(..., 5)\nconsole.log(\"Sigue síncrono\");",
            "expectedOutput": "Inicio\nSigue síncrono\nDiferido",
            "referenceSolution": "setTimeout(() => console.log(\"Diferido\"), 5);\nconsole.log(\"Inicio\");\n// Programa \"Diferido\" con setTimeout(..., 5)\nconsole.log(\"Sigue síncrono\");",
            "mustContain": [
              "setTimeout("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u7-l1-ex2",
            "title": "Prioridad de `queueMicrotask` frente a `setTimeout`",
            "prompt": "Añade un `setTimeout(..., 5)` que imprima `\"Timer\"`, una `queueMicrotask(...)` que imprima `\"Microtask\"` y un `console.log(\"Síncrono\")` al final. Observa e imprime el orden natural `Síncrono` → `Microtask` → `Timer`.",
            "hint": "Aunque `setTimeout` se registre antes en el código, `queueMicrotask` siempre se ejecuta antes cuando termina el código síncrono.",
            "initialCode": "// Programa Timer con setTimeout, Microtask con queueMicrotask e imprime Síncrono",
            "expectedOutput": "Síncrono\nMicrotask\nTimer",
            "referenceSolution": "setTimeout(()=>console.log(\"Timer\"),5);queueMicrotask(()=>console.log(\"Microtask\"));console.log(\"S\\u00edncrono\");",
            "mustContain": [
              "setTimeout(",
              "queueMicrotask("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u7-l1-ex3",
            "title": "Corregir `return` perdido dentro de callback asíncrono",
            "prompt": "`obtenerToken()` intenta retornar `\"TOK-9\"` desde dentro de `queueMicrotask`, por lo que imprime `undefined`. Refactoriza `obtenerToken(cb)` para entregar `\"TOK-9\"` al callback `cb` e imprimir `Token: TOK-9`.",
            "hint": "Cambia la firma a `function obtenerToken(cb) { queueMicrotask(() => cb(\"TOK-9\")); }` y llama `obtenerToken(tok => console.log(\"Token:\", tok));`.",
            "initialCode": "function obtenerToken() {\n  queueMicrotask(() => {\n    return \"TOK-9\";\n  });\n}\n\nconsole.log(\"Token:\", obtenerToken());",
            "expectedOutput": "Token: TOK-9",
            "referenceSolution": "function obtenerToken(cb){queueMicrotask(()=>cb(\"TOK-9\"));}obtenerToken(tok=>console.log(\"Token:\",tok));",
            "mustContain": [
              "queueMicrotask(",
              "cb("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u7-l1-ex4",
            "title": "Procesador de tarea con callback error-first",
            "prompt": "Implementa `validarEdad(edad, cb)` que mediante `setTimeout(..., 5)` llame a `cb(null, \"Acceso permitido\")` si `edad >= 18`, o `cb(new Error(\"Menor de edad\"), null)` si no. Llama a `validarEdad(15, ...)` e imprime `\"Error: Menor de edad\"`, y también `validarEdad(21, ...)` en el callback interno o en dos llamadas separadas mostrando primero `Verificando...`.",
            "hint": "`if (edad >= 18) cb(null, \"Acceso permitido\"); else cb(new Error(\"Menor de edad\"), null);`.",
            "initialCode": "function validarEdad(edad, cb) {\n  setTimeout(() => {\n    // Invoca cb con (error, resultado)\n  }, 5);\n}\n\nconsole.log(\"Verificando...\");\nvalidarEdad(15, (err, res) => {\n  if (err) {\n    console.log(\"Error:\", err.message);\n    validarEdad(21, (err2, res2) => {\n      if (!err2) console.log(res2);\n    });\n  }\n});",
            "expectedOutput": "Verificando...\nError: Menor de edad\nAcceso permitido",
            "referenceSolution": "function validarEdad(edad, cb) {\n  setTimeout(() => {\nif (edad >= 18) cb(null, \"Acceso permitido\"); else cb(new Error(\"Menor de edad\"), null);\n  }, 5);\n}\n\nconsole.log(\"Verificando...\");\nvalidarEdad(15, (err, res) => {\n  if (err) {\n    console.log(\"Error:\", err.message);\n    validarEdad(21, (err2, res2) => {\n      if (!err2) console.log(res2);\n    });\n  }\n});",
            "mustContain": [
              "setTimeout(",
              "new Error(",
              "cb("
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Promesas (`new Promise`, `.then()`, `.catch()`, `.finally()`, `Promise.resolve`/`reject`)",
      "previousTitles": [
        "Encadenar transformaciones con then",
        "Cadenas de Promesas"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 250,
      "content": {
        "context": "Encadenar callbacks dentro de callbacks (*callback hell*) vuelve ilegible el manejo de errores. Las Promesas permiten describir flujos secuenciales —leer pedido → aplicar descuento → registrar bitácora— con un único punto de captura de fallos al final.",
        "theory": "Una **`Promise`** es un objeto que representa el resultado futuro de una operación asíncrona. Tiene tres estados posibles (y una vez que sale de *pending*, es inmutable):\n1. **Pending**: aún en curso.\n2. **Fulfilled (resuelta)**: completada con éxito con un valor (`resolve(valor)`).\n3. **Rejected (rechazada)**: fallida con un motivo o error (`reject(new Error(...))`).\n\nPara construir y consumir Promesas:\n- **`new Promise((resolve, reject) => { ... })`**: envuelve una operación asíncrona (por ejemplo un `setTimeout` de 5 ms).\n- **`Promise.resolve(v)` / `Promise.reject(err)`**: crean atajos ya resueltos o rechazados (sus reacciones `.then`/`.catch` igualmente corren en la cola de microtasks).\n- **`.then(fn)`**: transforma el valor resuelto y **devuelve una nueva Promesa** (si `fn` retorna otra Promesa, la cadena espera a que se resuelva antes de pasar al siguiente `.then()`).\n- **`.catch(fn)`**: captura cualquier rechazo producido en la promesa original o en cualquiera de los `.then()` anteriores. Si `.catch()` retorna un valor normal, **recupera** la cadena.\n- **`.finally(fn)`**: se ejecuta siempre (haya éxito o error), ideal para tareas de limpieza; no recibe argumentos y deja pasar el valor o error original.",
        "comparison": "- **Anidar `.then()` dentro de otro `.then()`**: reproduce el anidamiento de callbacks; en su lugar **retorna** la promesa interna y encadena otro `.then()` al mismo nivel.\n- **Olvidar `return` dentro de `.then()`**: `p.then(x => { x * 2; }).then(y => ...)` pasa `undefined` al siguiente `.then()`.\n- **Asumir que `.finally(v => ...)` modifica el valor resuelto**: `.finally()` no recibe el valor y su retorno normal se ignora; el valor anterior continúa hacia el siguiente `.then()`.",
        "instructions": "Parte de `Promise.resolve(\"  codenexus  \")`, limpia los espacios con `.trim()` en el primer `.then()`, pasa a mayúsculas en el segundo `.then()` e imprime el resultado en el tercero.",
        "initialCode": "Promise.resolve(\"  codenexus  \")\n  // Encadena .then() para limpiar, pasar a mayúsculas e imprimir",
        "expectedOutput": "CODENEXUS",
        "examples": [
          {
            "id": "js-u7-l2-example-1",
            "title": "Encadenamiento plano con `.then()` y `.finally()`",
            "explanation": "**Ejemplo 1 (`js-u7-l2-example-1`) — Encadenamiento plano con `.then()` y `.finally()`**\nTransformamos valores en pasos sucesivos y confirmamos la limpieza final.",
            "code": "Promise.resolve(5)\n  .then(n => n * 3)\n  .then(n => n + 1)\n  .then(total => {\n    console.log(\"Resultado:\", total);\n    return total;\n  })\n  .finally(() => {\n    console.log(\"Limpieza completada\");\n  });",
            "expectedOutput": "Resultado: 16\nLimpieza completada"
          },
          {
            "id": "js-u7-l2-example-2",
            "title": "`new Promise` con `setTimeout` breve, `.catch()` y recuperación",
            "explanation": "**Ejemplo 2 (`js-u7-l2-example-2`) — `new Promise` con `setTimeout` breve, `.catch()` y recuperación**\nUn rechazo en el primer paso salta al `.catch()`, que devuelve un respaldo para que el último `.then()` continúe.",
            "code": "function cargarPerfil(existe) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      if (existe) resolve(\"Ada\");\n      else reject(new Error(\"Perfil no encontrado\"));\n    }, 5);\n  });\n}\n\ncargarPerfil(false)\n  .then(nombre => `Hola ${nombre}`)\n  .catch(err => `Invitado (${err.message})`)\n  .then(saludo => console.log(saludo));",
            "expectedOutput": "Invitado (Perfil no encontrado)"
          }
        ],
        "exercises": [
          {
            "id": "js-u7-l2-ex1",
            "title": "Cadena de transformación con `Promise.resolve` y `.then()`",
            "prompt": "Parte de `Promise.resolve(\"  codenexus  \")`, limpia los espacios con `.trim()` en el primer `.then()`, pasa a mayúsculas en el segundo `.then()` e imprime el resultado en el tercero.",
            "hint": "`.then(s => s.trim()).then(s => s.toUpperCase()).then(console.log);`.",
            "initialCode": "Promise.resolve(\"  codenexus  \")\n  // Encadena .then() para limpiar, pasar a mayúsculas e imprimir",
            "expectedOutput": "CODENEXUS",
            "referenceSolution": "Promise.resolve(\"  codenexus  \")\n.then(s => s.trim()).then(s => s.toUpperCase()).then(console.log);",
            "mustContain": [
              "Promise.resolve(",
              ".then("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u7-l2-ex2",
            "title": "Construir `new Promise` y manejar `.catch()` y `.finally()`",
            "prompt": "Implementa `conectar(ok)` devolviendo `new Promise` que tras `setTimeout(..., 5)` resuelva `\"Conectado\"` si `ok` es `true`, o rechace con `new Error(\"Sin servicio\")` si es `false`. Llama `conectar(false)`, captura el error en `.catch()` imprimiendo `Fallo: ${err.message}` y en `.finally()` imprime `\"Cierre\"`.",
            "hint": "`return new Promise((resolve, reject) => setTimeout(() => ok ? resolve(\"Conectado\") : reject(new Error(\"Sin servicio\")), 5));`.",
            "initialCode": "function conectar(ok) {\n  // Devuelve new Promise con setTimeout de 5ms\n}\n\nconectar(false)\n  .then(msg => console.log(msg))\n  .catch(err => console.log(\"Fallo:\", err.message))\n  .finally(() => console.log(\"Cierre\"));",
            "expectedOutput": "Fallo: Sin servicio\nCierre",
            "referenceSolution": "function conectar(ok) {\nreturn new Promise((resolve, reject) => setTimeout(() => ok ? resolve(\"Conectado\") : reject(new Error(\"Sin servicio\")), 5));\n}\n\nconectar(false)\n  .then(msg => console.log(msg))\n  .catch(err => console.log(\"Fallo:\", err.message))\n  .finally(() => console.log(\"Cierre\"));",
            "mustContain": [
              "new Promise(",
              "resolve",
              "reject",
              ".catch(",
              ".finally("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u7-l2-ex3",
            "title": "Reparar `return` olvidado y `.catch()` mal ubicado",
            "prompt": "El primer `.then()` usa llaves sin `return` (enviando `undefined` al paso siguiente) y el `.finally()` intenta leer un parámetro que no recibe. Corrige el `return` y mueve el respaldo a `.catch()` para imprimir `Monto: 50` seguido de `Fin`.",
            "hint": "Añade `return n * 2;` en el primer `.then()` y deja `() => console.log(\"Fin\")` en `.finally()`.",
            "initialCode": "Promise.resolve(25)\n  .then(n => {\n    n * 2;\n  })\n  .then(doble => {\n    if (!doble) throw new Error(\"Valor vacío\");\n    return `Monto: ${doble}`;\n  })\n  .catch(err => `Error: ${err.message}`)\n  .then(msg => console.log(msg))\n  .finally(ultimo => console.log(ultimo ?? \"Fin\"));",
            "expectedOutput": "Monto: 50\nFin",
            "referenceSolution": "Promise.resolve(25).then(n=>{return n * 2;}).then(doble=>{if(!doble)throw new Error(\"Valor vac?o\");return `Monto: ${doble}`;}).catch(err=>`Error: ${err.message}`).then(msg=>console.log(msg)).finally(()=>console.log(\"Fin\"));",
            "mustContain": [
              "return n * 2"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u7-l2-ex4",
            "title": "Flujo de pedido encadenado sin anidamiento",
            "prompt": "Tienes `obtenerPrecio(id)` y `aplicarCupon(precio)` que devuelven Promesas. Encadénalas de forma plana para `id = 1` (`obtenerPrecio(1).then(aplicarCupon)...`), imprime `Total final: 40` y en `.finally()` imprime `Transacción terminada`.",
            "hint": "`obtenerPrecio(1).then(aplicarCupon).then(total => console.log(\"Total final:\", total)).catch(err => console.log(err.message)).finally(() => console.log(\"Transacción terminada\"));`.",
            "initialCode": "const obtenerPrecio = id =>\n  id > 0 ? Promise.resolve(50) : Promise.reject(new Error(\"ID inválido\"));\nconst aplicarCupon = precio => Promise.resolve(precio - 10);\n\n// Encadena obtenerPrecio(1) -> aplicarCupon -> console.log y .finally()",
            "expectedOutput": "Total final: 40\nTransacción terminada",
            "referenceSolution": "const obtenerPrecio = id =>\n  id > 0 ? Promise.resolve(50) : Promise.reject(new Error(\"ID inválido\"));\nconst aplicarCupon = precio => Promise.resolve(precio - 10);\n\nobtenerPrecio(1).then(aplicarCupon).then(total => console.log(\"Total final:\", total)).catch(err => console.log(err.message)).finally(() => console.log(\"Transacción terminada\"));",
            "mustContain": [
              ".then(",
              ".catch(",
              ".finally("
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "`async` / `await`, `try/catch` asíncrono y combinadores (`Promise.all`, `Promise.allSettled`, `Promise.race`)",
      "previousTitles": [
        "Esperar una promesa con async y await",
        "Sintaxis Async/Await",
        "Capturar errores con try y catch",
        "Manejo de Errores",
        "Esperar varias promesas con Promise.all",
        "La Brecha Asíncrona"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 300,
      "content": {
        "context": "Al cargar el panel de un usuario debes consultar su perfil, sus permisos y sus notificaciones recientes. Esperar uno tras otro triplica la latencia sin necesidad; usar combinadores de Promesas permite ejecutarlos en paralelo controlando qué ocurre si alguno falla.",
        "theory": "**`async` / `await`** es azúcar sintáctico sobre Promesas:\n- Toda función marcada con **`async`** devuelve automáticamente una **`Promise`** (si retorna un valor, se envuelve en `Promise.resolve(valor)`; si lanza una excepción, en `Promise.reject(err)`).\n- Dentro de una función `async`, **`await promesa`** suspende únicamente la ejecución de esa función (sin bloquear el hilo de Node) hasta que la promesa se resuelve, entregando su valor. Si la promesa se rechaza, `await` lanza el error para que puedas capturarlo con **`try / catch / finally`** tradicional.\n\nPara coordinar **múltiples promesas en paralelo**:\n1. **`Promise.all([p1, p2, ...])`**: resuelve con un arreglo de resultados en el **mismo orden de entrada** cuando **todas** tienen éxito; si **una sola falla**, rechaza inmediatamente (*fail-fast*).\n2. **`Promise.allSettled([p1, p2, ...])`**: espera a que **todas terminen** sin rechazar nunca; devuelve objetos `{ status: \"fulfilled\", value }` o `{ status: \"rejected\", reason }`. Ideal cuando quieres reportes parciales aunque alguna falle.\n3. **`Promise.race([p1, p2, ...])`**: adopta el resultado (éxito o error) de la **primera** promesa en liquidarse. Muy útil para implementar *timeouts* de seguridad.",
        "comparison": "- **Ejecutar `await a(); await b();` cuando `b` no depende de `a`**: serializa innecesariamente ambas tareas; lánzalas juntas con `await Promise.all([a(), b()])`.\n- **Olvidar `await` dentro de `try/catch`**: `try { return promesaQueFalla(); } catch ...` (sin `await`) retorna la promesa pendiente y el `catch` síncrono **no** captura su rechazo futuro. Usa `return await promesaQueFalla();` dentro de `try`.\n- **Elegir `Promise.all` cuando toleras fallos individuales**: un único rechazo en `Promise.all` descarta los resultados de las demás promesas; usa `Promise.allSettled` si necesitas inspeccionar cada resultado.",
        "instructions": "Define `async function obtenerTotal()` que espere `Promise.resolve(40)` en `base`, le sume `10` y devuelva `50`. Llámala usando `.then(console.log)` o dentro de otra función `async` para imprimir `50`.",
        "initialCode": "async function obtenerTotal() {\n  // Usa await sobre Promise.resolve(40) y retorna base + 10\n}\n\nobtenerTotal().then(console.log);",
        "expectedOutput": "50",
        "examples": [
          {
            "id": "js-u7-l3-example-1",
            "title": "`async`/`await` con `try/catch/finally` y `Promise.all`",
            "explanation": "**Ejemplo 1 (`js-u7-l3-example-1`) — `async`/`await` con `try/catch/finally` y `Promise.all`**\nCargamos dos recursos en paralelo y capturamos un fallo controlado.",
            "code": "async function cargarPanel() {\n  try {\n    const [perfil, alertas] = await Promise.all([\n      Promise.resolve(\"Ada\"),\n      Promise.resolve(3),\n    ]);\n    console.log(`${perfil} tiene ${alertas} alertas`);\n    await Promise.reject(new Error(\"Caché expirada\"));\n  } catch (err) {\n    console.log(\"Aviso:\", err.message);\n  } finally {\n    console.log(\"Panel cerrado\");\n  }\n}\n\ncargarPanel();",
            "expectedOutput": "Ada tiene 3 alertas\nAviso: Caché expirada\nPanel cerrado"
          },
          {
            "id": "js-u7-l3-example-2",
            "title": "`Promise.allSettled` y `Promise.race` deterministas",
            "explanation": "**Ejemplo 2 (`js-u7-l3-example-2`) — `Promise.allSettled` y `Promise.race` deterministas**\nInspeccionamos resultados mixtos sin perder los exitosos y resolvemos la promesa más rápida.",
            "code": "async function comprobarServicios() {\n  const resultados = await Promise.allSettled([\n    Promise.resolve(\"Auth OK\"),\n    Promise.reject(new Error(\"Pagos caído\")),\n  ]);\n\n  const estados = resultados.map(r => r.status).join(\", \");\n  const ganadora = await Promise.race([\n    Promise.resolve(\"Nodo primario\"),\n    new Promise(resolve => setTimeout(() => resolve(\"Nodo respaldo\"), 10)),\n  ]);\n\n  console.log(estados);\n  console.log(\"Ganadora:\", ganadora);\n}\n\ncomprobarServicios();",
            "expectedOutput": "fulfilled, rejected\nGanadora: Nodo primario"
          }
        ],
        "exercises": [
          {
            "id": "js-u7-l3-ex1",
            "title": "Esperar y transformar con `async` / `await`",
            "prompt": "Define `async function obtenerTotal()` que espere `Promise.resolve(40)` en `base`, le sume `10` y devuelva `50`. Llámala usando `.then(console.log)` o dentro de otra función `async` para imprimir `50`.",
            "hint": "`const base = await Promise.resolve(40); return base + 10;`.",
            "initialCode": "async function obtenerTotal() {\n  // Usa await sobre Promise.resolve(40) y retorna base + 10\n}\n\nobtenerTotal().then(console.log);",
            "expectedOutput": "50",
            "referenceSolution": "async function obtenerTotal() {\nconst base = await Promise.resolve(40); return base + 10;\n}\n\nobtenerTotal().then(console.log);",
            "mustContain": [
              "async",
              "await"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u7-l3-ex2",
            "title": "Cargar recursos en paralelo con `Promise.all`",
            "prompt": "Implementa `async function cargarResumen()` que espere en paralelo con `Promise.all` a `obtenerUsuario()` (resuelve `\"Nora\"`) y `obtenerRol()` (resuelve `\"editor\"`). Imprime `Nora - editor`.",
            "hint": "`const [usuario, rol] = await Promise.all([obtenerUsuario(), obtenerRol()]);`.",
            "initialCode": "const obtenerUsuario = () => Promise.resolve(\"Nora\");\nconst obtenerRol = () => new Promise(r => setTimeout(() => r(\"editor\"), 5));\n\nasync function cargarResumen() {\n  // Usa await Promise.all([...]) e imprime \"Nora - editor\"\n}\n\ncargarResumen();",
            "expectedOutput": "Nora - editor",
            "referenceSolution": "const obtenerUsuario=()=>Promise.resolve(\"Nora\"),obtenerRol=()=>new Promise(r=>setTimeout(()=>r(\"editor\"),5));async function cargarResumen(){const [usuario,rol]=await Promise.all([obtenerUsuario(),obtenerRol()]);console.log(`${usuario} - ${rol}`);}cargarResumen();",
            "mustContain": [
              "Promise.all(",
              "await"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u7-l3-ex3",
            "title": "Reparar `catch` omitido por falta de `await` y cambio a `Promise.allSettled`",
            "prompt": "`ejecutar()` usa `Promise.all` y por eso pierde el resultado `\"OK\"`, y además `probar()` olvidó `await` dentro de `try/catch`. Corrige `ejecutar()` usando `Promise.allSettled()` para contar cuántos tuvieron `status === \"fulfilled\"`, y agrega `await` dentro de `try` en `probar()` para imprimir `Cumplidas: 1 | Error: Fallo`.",
            "hint": "Cambia `return Promise.reject(...)` por `return await Promise.reject(...)` y usa `await Promise.allSettled(tareas)`.",
            "initialCode": "async function probar() {\n  try {\n    return Promise.reject(new Error(\"Fallo\"));\n  } catch (e) {\n    return `Error: ${e.message}`;\n  }\n}\n\nasync function ejecutar() {\n  const tareas = [Promise.resolve(\"OK\"), Promise.reject(new Error(\"X\"))];\n  const res = await Promise.all(tareas).catch(() => []);\n  const cumplidas = res.filter(r => r.status === \"fulfilled\").length;\n  const msg = await probar();\n  console.log(`Cumplidas: ${cumplidas} | ${msg}`);\n}\n\nejecutar();",
            "expectedOutput": "Cumplidas: 1 | Error: Fallo",
            "referenceSolution": "async function probar(){try{return await Promise.reject(new Error(\"Fallo\"));}catch(e){return `Error: ${e.message}`;}}async function ejecutar(){const tareas=[Promise.resolve(\"OK\"),Promise.reject(new Error(\"X\"))];const res=await Promise.allSettled(tareas);const cumplidas=res.filter(r=>r.status===\"fulfilled\").length;const msg=await probar();console.log(`Cumplidas: ${cumplidas} | ${msg}`);}ejecutar();",
            "mustContain": [
              "return await",
              "Promise.allSettled("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u7-l3-ex4",
            "title": "Carrera de tiempo límite con `Promise.race` y `try/catch`",
            "prompt": "Crea `conTimeout(promesa, ms)` usando `Promise.race` entre `promesa` y una promesa que tras `setTimeout(..., ms)` rechace con `new Error(\"Tiempo agotado\")`. Dentro de `async function correr()`, espera con `try/catch` a `conTimeout(new Promise(r => setTimeout(() => r(\"OK\"), 25)), 5)` e imprime `\"Timeout: Tiempo agotado\"`, y luego espera `conTimeout(Promise.resolve(\"Listo\"), 20)` imprimiendo `\"Dato: Listo\"`.",
            "hint": "En `conTimeout` solo necesitas `return Promise.race([promesa, limite]);`.",
            "initialCode": "function conTimeout(promesa, ms) {\n  const limite = new Promise((_, reject) =>\n    setTimeout(() => reject(new Error(\"Tiempo agotado\")), ms)\n  );\n  // Usa Promise.race\n}\n\nasync function correr() {\n  try {\n    await conTimeout(new Promise(r => setTimeout(() => r(\"OK\"), 25)), 5);\n  } catch (err) {\n    console.log(\"Timeout:\", err.message);\n  }\n  const dato = await conTimeout(Promise.resolve(\"Listo\"), 20);\n  console.log(\"Dato:\", dato);\n}\n\ncorrer();",
            "expectedOutput": "Timeout: Tiempo agotado\nDato: Listo",
            "referenceSolution": "function conTimeout(promesa, ms) {\n  const limite = new Promise((_, reject) =>\n    setTimeout(() => reject(new Error(\"Tiempo agotado\")), ms)\n  );\nreturn Promise.race([promesa, limite]);\n}\n\nasync function correr() {\n  try {\n    await conTimeout(new Promise(r => setTimeout(() => r(\"OK\"), 25)), 5);\n  } catch (err) {\n    console.log(\"Timeout:\", err.message);\n  }\n  const dato = await conTimeout(Promise.resolve(\"Listo\"), 20);\n  console.log(\"Dato:\", dato);\n}\n\ncorrer();",
            "mustContain": [
              "Promise.race(",
              "async",
              "await",
              "try",
              "catch"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Sistema de archivos con `node:fs` (`fs` / `fs/promises`) y diseño modular ESM",
      "previousTitles": [],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 300,
      "content": {
        "context": "Los scripts de automatización, utilidades CLI y servicios en Node.js persisten configuraciones en JSON, escriben bitácoras y procesan archivos locales. Saber cuándo usar `node:fs/promises` para no bloquear el Event Loop, cómo evitar escrituras concurrentes corruptas sobre el mismo archivo y cómo estructurar módulos reutilizables en ESM te prepara para proyectos reales.",
        "theory": "Node.js expone el módulo nativo del sistema de archivos mediante el prefijo explícito **`node:`**:\n1. **API síncrona (`const fs = require(\"node:fs\")`)**:\n   - `fs.writeFileSync(\"archivo.txt\", contenido, \"utf8\")`: crea o sobrescribe un archivo.\n   - `fs.appendFileSync(\"archivo.txt\", extra, \"utf8\")`: añade texto al final sin borrar lo anterior.\n   - `fs.readFileSync(\"archivo.txt\", \"utf8\")`: lee el archivo como cadena (`\"utf8\"` es imprescindible; sin codificación devuelve un `Buffer` binario).\n   - `fs.existsSync(\"archivo.txt\")`: comprueba si existe la ruta.\n2. **API asíncrona con Promesas (`const fsp = require(\"node:fs/promises\")`)**:\n   - `await fsp.writeFile(...)`, `await fsp.appendFile(...)`, `await fsp.readFile(..., \"utf8\")`.\n   - No bloquea el hilo principal mientras espera al disco y permite manejar errores como archivo inexistente (`err.code === \"ENOENT\"`) con `try / catch`.\n   - **Prevención de condiciones de carrera**: nunca lances varias escrituras simultáneas (`Promise.all`) sobre el **mismo archivo**, ya que el orden de escritura en disco sería impredecible; encadénalas secuencialmente con `await`.\n3. **Diseño modular ESM vs CommonJS en el sandbox**:\n   - En proyectos modernos de Node.js (configurados con `\"type\": \"module\"` en `package.json` o archivos `.mjs`) se utiliza **ECMAScript Modules (ESM)**: `import fsp from \"node:fs/promises\";` y `export async function guardar() { ... }`, separando responsabilidades en archivos pequeños y cohesivos.\n   - En el sandbox de CodeNexus, `worker.py` escribe tu código en un único archivo `main.js` dentro de un `TemporaryDirectory` aislado (`cwd = workspace`) sin `package.json`. Por ello Node ejecuta `main.js` en modo **CommonJS** (`require(\"node:fs\")` y `require(\"node:fs/promises\")`), y toda ruta relativa (`\"notas.txt\"`, `\"datos.json\"`) vive de forma segura dentro de ese directorio temporal efímero.",
        "comparison": "- **Omitir `\"utf8\"` en `readFile` / `readFileSync`**: `fs.readFileSync(\"a.txt\")` devuelve un `Buffer` (`<Buffer 48 6f ...>`), no un `string`; pasa siempre `\"utf8\"`.\n- **Escribir al mismo archivo en `Promise.all`**: lanzar `Promise.all([fsp.appendFile(\"log.txt\", \"A\"), fsp.appendFile(\"log.txt\", \"B\")])` provoca intercalado o pérdida de orden; usa `await` secuencial sobre el mismo archivo.\n- **Usar `import` de ESM en `main.js` sin `\"type\": \"module\"`**: dentro del runner CommonJS produce `SyntaxError: Cannot use import statement outside a module`; usa `require(\"node:fs\")` / `require(\"node:fs/promises\")` en `main.js` y reserva `import`/`export` para tus proyectos ESM.",
        "instructions": "Importa `node:fs`, guarda el texto `\"Hola FS\"` en `\"nota.txt\"` usando `writeFileSync`, léelo en `texto` con `readFileSync(\"nota.txt\", \"utf8\")` e imprímelo.",
        "initialCode": "const fs = require(\"node:fs\");\n// Escribe \"Hola FS\" en \"nota.txt\", léelo con \"utf8\" e imprímelo",
        "expectedOutput": "Hola FS",
        "examples": [
          {
            "id": "js-u7-l4-example-1",
            "title": "Escritura, anexo y lectura síncrona en workspace temporal (`node:fs`)",
            "explanation": "**Ejemplo 1 (`js-u7-l4-example-1`) — Escritura, anexo y lectura síncrona en workspace temporal (`node:fs`)**\nCreamos un archivo relativo en el `TemporaryDirectory`, anexamos una segunda línea y verificamos su contenido como texto UTF-8.",
            "code": "const fs = require(\"node:fs\");\n\nfs.writeFileSync(\"bitacora.txt\", \"Línea 1\\n\", \"utf8\");\nfs.appendFileSync(\"bitacora.txt\", \"Línea 2\", \"utf8\");\nconst contenido = fs.readFileSync(\"bitacora.txt\", \"utf8\");\n\nconsole.log(fs.existsSync(\"bitacora.txt\"));\nconsole.log(contenido);",
            "expectedOutput": "true\nLínea 1\nLínea 2"
          },
          {
            "id": "js-u7-l4-example-2",
            "title": "Persistencia JSON asíncrona con `node:fs/promises` y captura de `ENOENT`",
            "explanation": "**Ejemplo 2 (`js-u7-l4-example-2`) — Persistencia JSON asíncrona con `node:fs/promises` y captura de `ENOENT`**\nGuardamos y leemos JSON de forma secuencial con `await` y capturamos la lectura de un archivo ausente.",
            "code": "const fsp = require(\"node:fs/promises\");\n\nasync function guardarYLeer() {\n  const ruta = \"config-demo.json\";\n  await fsp.writeFile(ruta, JSON.stringify({ modo: \"produccion\", puerto: 8080 }), \"utf8\");\n  const texto = await fsp.readFile(ruta, \"utf8\");\n  const datos = JSON.parse(texto);\n  console.log(`Puerto: ${datos.puerto} | Modo: ${datos.modo}`);\n\n  try {\n    await fsp.readFile(\"no-existe.json\", \"utf8\");\n  } catch (err) {\n    console.log(\"Error esperado:\", err.code);\n  }\n}\n\nguardarYLeer();",
            "expectedOutput": "Puerto: 8080 | Modo: produccion\nError esperado: ENOENT"
          }
        ],
        "exercises": [
          {
            "id": "js-u7-l4-ex1",
            "title": "Escribir y leer archivo de texto con `node:fs`",
            "prompt": "Importa `node:fs`, guarda el texto `\"Hola FS\"` en `\"nota.txt\"` usando `writeFileSync`, léelo en `texto` con `readFileSync(\"nota.txt\", \"utf8\")` e imprímelo.",
            "hint": "`fs.writeFileSync(\"nota.txt\", \"Hola FS\", \"utf8\"); const texto = fs.readFileSync(\"nota.txt\", \"utf8\"); console.log(texto);`.",
            "initialCode": "const fs = require(\"node:fs\");\n// Escribe \"Hola FS\" en \"nota.txt\", léelo con \"utf8\" e imprímelo",
            "expectedOutput": "Hola FS",
            "referenceSolution": "const fs = require(\"node:fs\");\nfs.writeFileSync(\"nota.txt\", \"Hola FS\", \"utf8\"); const texto = fs.readFileSync(\"nota.txt\", \"utf8\"); console.log(texto);",
            "mustContain": [
              "require(\"node:fs\")",
              "writeFileSync(",
              "readFileSync(",
              "\"utf8\""
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u7-l4-ex2",
            "title": "Guardar y recuperar estado JSON con `node:fs/promises`",
            "prompt": "Dentro de `async function main()`, guarda `estado = { servicio: \"cola\", activo: true }` como JSON en `\"estado.json\"` con `await fsp.writeFile(...)`, léelo con `await fsp.readFile(..., \"utf8\")`, parséalo e imprime `cola: true`.",
            "hint": "`const leido = JSON.parse(await fsp.readFile(\"estado.json\", \"utf8\"));`.",
            "initialCode": "const fsp = require(\"node:fs/promises\");\n\nasync function main() {\n  const estado = { servicio: \"cola\", activo: true };\n  // Guarda en \"estado.json\", lee, parsea e imprime \"cola: true\"\n}\n\nmain();",
            "expectedOutput": "cola: true",
            "referenceSolution": "const fsp = require(\"node:fs/promises\");\nasync function main() {\n  const estado = { servicio: \"cola\", activo: true };\n  await fsp.writeFile(\"estado.json\", JSON.stringify(estado), \"utf8\");\n  const leido = JSON.parse(await fsp.readFile(\"estado.json\", \"utf8\"));\n  console.log(`${leido.servicio}: ${leido.activo}`);\n}\nmain();",
            "mustContain": [
              "node:fs/promises",
              "writeFile(",
              "readFile(",
              "JSON.stringify(",
              "JSON.parse("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u7-l4-ex3",
            "title": "Corregir `Buffer` sin `\"utf8\"` y condición de carrera con `Promise.all`",
            "prompt": "El código lanza `appendFile` en paralelo con `Promise.all` (generando una condición de carrera en `\"eventos.txt\"`) y lee sin `\"utf8\"` (produciendo un `Buffer`). Corrige la función para escribir secuencialmente `\"A-\"`, `\"B-\"` y `\"C\"`, leer como cadena `\"utf8\"` e imprimir `string A-B-C`.",
            "hint": "Reemplaza `Promise.all([...])` por dos líneas `await fsp.appendFile(...)` consecutivas y añade `\"utf8\"` a `fsp.readFile(\"eventos.txt\", \"utf8\")`.",
            "initialCode": "const fsp = require(\"node:fs/promises\");\n\nasync function registrar() {\n  await fsp.writeFile(\"eventos.txt\", \"A-\", \"utf8\");\n  await Promise.all([\n    fsp.appendFile(\"eventos.txt\", \"B-\", \"utf8\"),\n    fsp.appendFile(\"eventos.txt\", \"C\", \"utf8\"),\n  ]);\n  const salida = await fsp.readFile(\"eventos.txt\");\n  console.log(typeof salida, salida);\n}\n\nregistrar();",
            "expectedOutput": "string A-B-C",
            "referenceSolution": "const fsp = require(\"node:fs/promises\");\nasync function registrar() {\n  await fsp.writeFile(\"eventos.txt\", \"A-\", \"utf8\");\n  await fsp.appendFile(\"eventos.txt\", \"B-\", \"utf8\");\n  await fsp.appendFile(\"eventos.txt\", \"C\", \"utf8\");\n  const salida = await fsp.readFile(\"eventos.txt\", \"utf8\");\n  console.log(typeof salida, salida);\n}\nregistrar();",
            "mustContain": [
              "await fsp.appendFile(",
              "\"utf8\""
            ],
            "mustNotContain": [
              "Promise.all"
            ]
          },
          {
            "id": "js-u7-l4-ex4",
            "title": "Repositorio modular encapsulado con manejo de `ENOENT`",
            "prompt": "Completa `repositorioTareas` con `async guardar(archivo, lista)` y `async cargar(archivo)` usando `fsp.writeFile`/`fsp.readFile`. Guarda `[\"build\", \"test\"]` en `\"tareas.json\"`, cárgalo e intenta cargar `\"ausente.json\"` dentro de `try/catch` para capturar `err.code` en `faltante`. Imprime `Tareas: 2 | Faltante: ENOENT`.",
            "hint": "En `guardar` usa `await fsp.writeFile(archivo, JSON.stringify(lista), \"utf8\");` y en `cargar` retorna `JSON.parse(await fsp.readFile(archivo, \"utf8\"));`.",
            "initialCode": "const fsp = require(\"node:fs/promises\");\n\n// Equivalente ESM en proyecto: export async function guardar(...) / cargar(...)\nconst repositorioTareas = {\n  async guardar(archivo, lista) {\n    // Escribe JSON en archivo\n  },\n  async cargar(archivo) {\n    // Lee UTF-8 y parsea JSON\n  },\n};\n\nasync function ejecutar() {\n  await repositorioTareas.guardar(\"tareas.json\", [\"build\", \"test\"]);\n  const tareas = await repositorioTareas.cargar(\"tareas.json\");\n  let faltante = \"ok\";\n  try {\n    await repositorioTareas.cargar(\"ausente.json\");\n  } catch (err) {\n    faltante = err.code;\n  }\n  console.log(`Tareas: ${tareas.length} | Faltante: ${faltante}`);\n}\n\nejecutar();",
            "expectedOutput": "Tareas: 2 | Faltante: ENOENT",
            "referenceSolution": "const fsp=require(\"node:fs/promises\");const repositorioTareas={async guardar(archivo,lista){await fsp.writeFile(archivo,JSON.stringify(lista),\"utf8\");},async cargar(archivo){return JSON.parse(await fsp.readFile(archivo,\"utf8\"));}};async function ejecutar(){await repositorioTareas.guardar(\"tareas.json\",[\"build\",\"test\"]);const tareas=await repositorioTareas.cargar(\"tareas.json\");let faltante=\"ok\";try{await repositorioTareas.cargar(\"ausente.json\");}catch(err){faltante=err.code;}console.log(`Tareas: ${tareas.length} | Faltante: ${faltante}`);}ejecutar();",
            "mustContain": [
              "fsp.writeFile(",
              "fsp.readFile(",
              "JSON.parse(",
              "err.code"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluaci?n U7",
    "description": "Examen de unidad 7",
    "passingScore": 70,
    "xpReward": 300,
    "theoryQuestions": [
      {
        "id": "js-u7-q1",
        "prompt": "¿En qué orden se imprimen los mensajes al ejecutar este script?",
        "options": [
          "`A`, `B`, `C`",
          "`C`, `A`, `B`",
          "`C`, `B`, `A`",
          "`B`, `C`, `A`"
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje.",
        "codeSnippet": "setTimeout(() => console.log(\"A\"), 0);\nPromise.resolve().then(() => console.log(\"B\"));\nconsole.log(\"C\");"
      },
      {
        "id": "js-u7-q2",
        "prompt": "¿Qué ocurre si dentro de `new Promise((resolve, reject) => { resolve(\"ok\"); reject(new Error(\"no\")); })` llamas a ambos?",
        "options": [
          "La promesa cambia de resuelta a rechazada.",
          "La promesa queda resuelta con `\"ok\"` y la segunda llamada es ignorada.",
          "Lanza una excepción síncrona inmediata.",
          "Queda en estado *pending* para siempre."
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u7-q3",
        "prompt": "¿Cuándo se ejecuta el callback pasado a `.finally()` en una cadena de promesas?",
        "options": [
          "Solo si la promesa fue resuelta con éxito.",
          "Solo si ocurrió un error capturado por `.catch()`.",
          "Siempre que la promesa termine, tanto si se resolvió como si se rechazó.",
          "Antes de empezar la promesa."
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u7-q4",
        "prompt": "Si declaras `async function f() { return 42; }`, ¿qué devuelve exactamente `f()`?",
        "options": [
          "El número `42` directamente.",
          "Una `Promise` que se resuelve con `42`.",
          "`undefined` hasta llamar `.next()`.",
          "Un iterador de generador."
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u7-q5",
        "prompt": "¿Qué combinador debes elegir si quieres esperar 3 peticiones independientes y recibir el estado individual de las 3 aunque una falle?",
        "options": [
          "`Promise.allSettled()`",
          "`Promise.all()`",
          "`Promise.race()`",
          "`Promise.resolve()`"
        ],
        "correctIndex": 0,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u7-q6",
        "prompt": "¿Por qué conviene escribir `return await tareaAsync();` dentro de un bloque `try { ... } catch (e) { ... }`?",
        "options": [
          "Porque `return` sin `await` provoca un `SyntaxError`.",
          "Porque sin `await`, la función retorna la promesa antes de que se rechace y el `catch` local nunca la interceptará.",
          "Porque `await` convierte el código en síncrono bloqueante.",
          "Porque acelera el tiempo del `setTimeout`."
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u7-q7",
        "prompt": "¿Por qué es un error omitir `\"utf8\"` en `fsp.readFile(\"datos.txt\")` y lanzar dos `fsp.appendFile(\"datos.txt\", ...)` dentro de `Promise.all`?",
        "options": [
          "Porque `fsp.readFile` lanza `ENOENT` si falta `\"utf8\"`.",
          "Porque `Promise.all` no acepta promesas de `node:fs/promises`.",
          "Porque `node:fs/promises` solo funciona con archivos `.json`.",
          "Porque sin `\"utf8\"` devuelve un `Buffer` binario en vez de `string`, y `Promise.all` sobre el mismo archivo crea una condición de carrera sin orden garantizado."
        ],
        "correctIndex": 3,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u7-q8",
        "prompt": "En el sandbox de CodeNexus (`main.js` dentro de un `TemporaryDirectory` sin `package.json`), ¿qué sintaxis funciona directamente para cargar `node:fs/promises` y cuál usarías en un proyecto Node moderno con `\"type\": \"module\"`?",
        "options": [
          "`require(\"node:fs/promises\")` en `main.js` (CommonJS), e `import fsp from \"node:fs/promises\"` con `export` en un proyecto ESM.",
          "`import` en `main.js` y `require` únicamente en proyectos ESM.",
          "Ninguna, `node:fs/promises` requiere instalar un paquete externo de npm.",
          "`require` y `import` son ilegales dentro de funciones `async`."
        ],
        "correctIndex": 0,
        "explanation": "Revisa la regla del lenguaje."
      }
    ],
    "practicalTasks": [
      {
        "id": "js-u7-p1",
        "title": "Traza exacta del Event Loop",
        "prompt": "Escribe un bloque que registre primero `\"1. Base\"`, programe `\"3. Timer\"` con `setTimeout(..., 5)`, programe `\"2. Micro\"` con `Promise.resolve().then(...)` y muestre la salida en orden `1. Base` → `2. Micro` → `3. Timer`.",
        "hint": "`setTimeout(() => console.log(\"3. Timer\"), 5); Promise.resolve().then(() => console.log(\"2. Micro\")); console.log(\"1. Base\");`.",
        "initialCode": "// Programa Timer y Microtask y muestra primero \"1. Base\"",
        "expectedOutput": "1. Base\n2. Micro\n3. Timer",
        "referenceSolution": "setTimeout(()=>console.log(\"3. Timer\"),5);Promise.resolve().then(()=>console.log(\"2. Micro\"));console.log(\"1. Base\");",
        "mustContain": [
          "setTimeout(",
          "Promise.resolve(",
          ".then("
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u7-p2",
        "title": "Cadena de Promesas con `.catch()` y `.finally()`",
        "prompt": "Implementa `verificarStock(cantidad)` que devuelva `Promise.resolve(\"Reservado\")` si `cantidad > 0`, o `Promise.reject(new Error(\"Sin stock\"))` si no. Ejecuta `verificarStock(0)` encadenando `.catch()` para imprimir `Aviso: Sin stock` y `.finally()` para imprimir `Fin de chequeo`.",
        "hint": "Usa un operador ternario: `return cantidad > 0 ? Promise.resolve(\"Reservado\") : Promise.reject(new Error(\"Sin stock\"));`.",
        "initialCode": "function verificarStock(cantidad) {\n  // Devuelve Promise.resolve o Promise.reject\n}\n\nverificarStock(0)\n  .then(res => console.log(res))\n  .catch(err => console.log(\"Aviso:\", err.message))\n  .finally(() => console.log(\"Fin de chequeo\"));",
        "expectedOutput": "Aviso: Sin stock\nFin de chequeo",
        "referenceSolution": "function verificarStock(cantidad){return cantidad>0?Promise.resolve(\"Reservado\"):Promise.reject(new Error(\"Sin stock\"));}verificarStock(0).then(res=>console.log(res)).catch(err=>console.log(\"Aviso:\",err.message)).finally(()=>console.log(\"Fin de chequeo\"));",
        "mustContain": [
          "Promise.resolve(",
          "Promise.reject(",
          ".catch(",
          ".finally("
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u7-p3",
        "title": "Coordinación con `Promise.allSettled` y `async/await`",
        "prompt": "Dentro de `async function auditar()`, ejecuta `await Promise.allSettled([Promise.resolve(10), Promise.reject(new Error(\"Fallo\")), Promise.resolve(20)])`. Suma solo los `value` cuyo `status === \"fulfilled\"` e imprime `Suma exitosa: 30 | Fallos: 1`.",
        "hint": "Filtra por `r.status === \"fulfilled\"` para sumar `r.value` y por `r.status === \"rejected\"` para contar fallos.",
        "initialCode": "async function auditar() {\n  // Usa Promise.allSettled y calcula suma de cumplidas y cantidad de rechazadas\n}\n\nauditar();",
        "expectedOutput": "Suma exitosa: 30 | Fallos: 1",
        "referenceSolution": "async function auditar(){const resultados=await Promise.allSettled([Promise.resolve(10),Promise.reject(new Error(\"Fallo\")),Promise.resolve(20)]);const suma=resultados.filter(r=>r.status===\"fulfilled\").reduce((acc,r)=>acc+r.value,0);const fallos=resultados.filter(r=>r.status===\"rejected\").length;console.log(`Suma exitosa: ${suma} | Fallos: ${fallos}`);}auditar();",
        "mustContain": [
          "async",
          "await",
          "Promise.allSettled("
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u7-p4",
        "title": "Pipeline de persistencia JSON y resumen con `node:fs/promises`",
        "prompt": "En `async function flujoArchivo()`, escribe `{ items: [10, 20, 30] }` en `\"reporte.json\"` con `fsp.writeFile`, léelo con `fsp.readFile(..., \"utf8\")`, calcula la suma de `items`, escribe `Total=60` en `\"resumen.txt\"` y vuelve a leer `\"resumen.txt\"` para imprimir su contenido.",
        "hint": "Encadena cada `await fsp.writeFile` y `await fsp.readFile` secuencialmente para garantizar determinismo.",
        "initialCode": "const fsp = require(\"node:fs/promises\");\n\nasync function flujoArchivo() {\n  // Escribe \"reporte.json\", léelo, suma items, escribe \"resumen.txt\" y lee su contenido\n}\n\nflujoArchivo();",
        "expectedOutput": "Total=60",
        "referenceSolution": "const fsp=require(\"node:fs/promises\");async function flujoArchivo(){await fsp.writeFile(\"reporte.json\",JSON.stringify({items:[10,20,30]}),\"utf8\");const datos=JSON.parse(await fsp.readFile(\"reporte.json\",\"utf8\"));const total=datos.items.reduce((acc,n)=>acc+n,0);await fsp.writeFile(\"resumen.txt\",`Total=${total}`,\"utf8\");console.log(await fsp.readFile(\"resumen.txt\",\"utf8\"));}flujoArchivo();",
        "mustContain": [
          "node:fs/promises",
          "writeFile(",
          "readFile(",
          "\"utf8\"",
          ".reduce("
        ],
        "mustNotContain": [
          "Promise.all"
        ]
      }
    ]
  }
};
