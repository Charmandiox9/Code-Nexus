import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit5: SectionSeed = {
  "concept": {
    "slug": "objetos-y-colecciones",
    "previousSlugs": [
      "objects"
    ],
    "title": "Objetos, desestructuración y colecciones",
    "description": "Objetos, desestructuración y colecciones",
    "orderIndex": 5
  },
  "lessons": [
    {
      "title": "Objetos literales, propiedades calculadas, `Object.keys`/`values`/`entries` y `Object.fromEntries`",
      "previousTitles": [
        "Crear un objeto con propiedades",
        "Estructuras de Datos",
        "Actualizar una propiedad de un objeto",
        "Cuestionario de Mutación de Objetos"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "Las respuestas de APIs, configuraciones de aplicación y diccionarios de precios llegan como objetos JSON. A menudo necesitas filtrar claves nulas, transformar todos los precios de un catálogo o construir propiedades cuyo nombre viene en una variable.",
        "theory": "Un **objeto literal** agrupa pares `clave: valor`:\n- **Atajo de propiedad** (*shorthand*): si la variable se llama igual que la clave (`const nombre = \"Ada\";`), puedes escribir `{ nombre }` en lugar de `{ nombre: nombre }`.\n- **Propiedades calculadas**: entre corchetes `[expresion]` dentro de `{ ... }`, puedes usar el valor de una variable como nombre de propiedad: `const campo = \"rol\"; const u = { [campo]: \"admin\" };` produce `{ rol: \"admin\" }`.\n- **Lectura dinámica**: `u.rol` usa notación de punto cuando conoces la clave; `u[campo]` usa corchetes cuando la clave está guardada en una variable.\n\nComo los objetos no tienen `.map()` ni `.filter()` propios, JavaScript provee métodos estáticos en `Object` para convertirlos a arreglos y viceversa:\n- **`Object.keys(obj)`**: arreglo con todas las claves propias enumerables.\n- **`Object.values(obj)`**: arreglo con todos los valores.\n- **`Object.entries(obj)`**: arreglo de pares `[clave, valor]`.\n- **`Object.fromEntries(pares)`**: operación inversa; convierte un arreglo (o `Map`) de pares `[clave, valor]` de vuelta en un objeto.",
        "comparison": "- **Usar punto con una variable clave**: `obj.campo` busca literalmente la propiedad `\"campo\"`, no el valor guardado dentro de la variable `campo`. Usa `obj[campo]`.\n- **Olvidar los corchetes al crear una propiedad dinámica**: `{ clave: 1 }` crea la clave literal `\"clave\"`, mientras que `{ [clave]: 1 }` evalúa la variable `clave`.\n- **Intentar llamar `obj.map(...)`**: los objetos planos no heredan de `Array.prototype`; conviértelos primero con `Object.entries(obj).map(...)` y reconstruye con `Object.fromEntries(...)`.",
        "instructions": "Con `id = 42` y `campo = \"nivel\"`, crea `ficha` usando shorthand para `id` y propiedad calculada para `[campo]: \"avanzado\"`. Imprime `${ficha.id}: ${ficha.nivel}`.",
        "initialCode": "const id = 42;\nconst campo = \"nivel\";\n// Crea ficha con id y [campo]: \"avanzado\"",
        "expectedOutput": "42: avanzado",
        "examples": [
          {
            "id": "js-u5-l1-example-1",
            "title": "Shorthand, propiedad calculada y lectura dinámica",
            "explanation": "**Ejemplo 1 (`js-u5-l1-example-1`) — Shorthand, propiedad calculada y lectura dinámica**\nConstruimos un objeto combinando propiedades fijas, abreviadas y calculadas.",
            "code": "const nombre = \"Nora\";\nconst campoExtra = \"ciudad\";\nconst perfil = {\n  nombre,\n  activo: true,\n  [campoExtra]: \"Quito\",\n};\n\nconsole.log(perfil.nombre, perfil[campoExtra], Object.keys(perfil).join(\",\"));",
            "expectedOutput": "Nora Quito nombre,activo,ciudad"
          },
          {
            "id": "js-u5-l1-example-2",
            "title": "Transformar un objeto con `Object.entries()` y `Object.fromEntries()`",
            "explanation": "**Ejemplo 2 (`js-u5-l1-example-2`) — Transformar un objeto con `Object.entries()` y `Object.fromEntries()`**\nFiltramos y actualizamos precios de un catálogo sin mutar el objeto original.",
            "code": "const tarifas = { basico: 10, pro: 25, gratis: 0 };\n\nconst soloDePago = Object.fromEntries(\n  Object.entries(tarifas)\n    .filter(([, precio]) => precio > 0)\n    .map(([plan, precio]) => [plan, precio + 5])\n);\n\nconsole.log(soloDePago.basico, soloDePago.pro, \"gratis\" in soloDePago);",
            "expectedOutput": "15 30 false"
          }
        ],
        "exercises": [
          {
            "id": "js-u5-l1-ex1",
            "title": "Propiedad abreviada y calculada",
            "prompt": "Con `id = 42` y `campo = \"nivel\"`, crea `ficha` usando shorthand para `id` y propiedad calculada para `[campo]: \"avanzado\"`. Imprime `${ficha.id}: ${ficha.nivel}`.",
            "hint": "`const ficha = { id, [campo]: \"avanzado\" };`.",
            "initialCode": "const id = 42;\nconst campo = \"nivel\";\n// Crea ficha con id y [campo]: \"avanzado\"",
            "expectedOutput": "42: avanzado",
            "referenceSolution": "const id=42,campo=\"nivel\";const ficha={id,[campo]:\"avanzado\"};console.log(`${ficha.id}: ${ficha.nivel}`);",
            "mustContain": [],
            "mustNotContain": []
          },
          {
            "id": "js-u5-l1-ex2",
            "title": "Sumar valores de un objeto con `Object.values()`",
            "prompt": "Dado `gastos = { comida: 45, transporte: 20, internet: 35 }`, usa `Object.values()` y `.reduce()` para sumar todos los gastos e imprime el total.",
            "hint": "`const total = Object.values(gastos).reduce((acc, v) => acc + v, 0);`.",
            "initialCode": "const gastos = { comida: 45, transporte: 20, internet: 35 };\n// Suma los valores con Object.values(gastos)",
            "expectedOutput": "100",
            "referenceSolution": "const gastos={comida:45,transporte:20,internet:35};const total=Object.values(gastos).reduce((acc,v)=>acc+v,0);console.log(total);",
            "mustContain": [
              "Object.values(",
              ".reduce("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u5-l1-ex3",
            "title": "Corregir acceso con punto sobre clave variable",
            "prompt": "La función `leerAjuste` siempre busca la propiedad literal `\"clave\"` y devuelve `undefined`. Corrígela con notación de corchetes y `??` para que imprima `oscuro | 14`.",
            "hint": "Cambia `obj.clave` por `obj[clave]`.",
            "initialCode": "const config = { tema: \"oscuro\", fuente: 14 };\nfunction leerAjuste(obj, clave) {\n  return obj.clave ?? \"desconocido\";\n}\nconsole.log(leerAjuste(config, \"tema\"), \"|\", leerAjuste(config, \"fuente\"));",
            "expectedOutput": "oscuro | 14",
            "referenceSolution": "const config={tema:\"oscuro\",fuente:14};function leerAjuste(obj,clave){return obj[clave]??\"desconocido\";}console.log(leerAjuste(config,\"tema\"),\"|\",leerAjuste(config,\"fuente\"));",
            "mustContain": [],
            "mustNotContain": [
              "obj.clave"
            ]
          },
          {
            "id": "js-u5-l1-ex4",
            "title": "Limpiar valores vacíos con `entries` y `fromEntries`",
            "prompt": "Dado `formulario = { nombre: \"Lia\", apodo: null, pais: \"PE\", bio: undefined }`, crea `limpio` conservando únicamente las entradas cuyo valor no sea `null` ni `undefined` (`v != null` o `v !== null && v !== undefined`). Imprime las claves de `limpio` unidas por `\",\"` y `limpio.pais` separados por `\" -> \"`.",
            "hint": "`const limpio = Object.fromEntries(Object.entries(formulario).filter(([, v]) => v !== null && v !== undefined));`.",
            "initialCode": "const formulario = { nombre: \"Lia\", apodo: null, pais: \"PE\", bio: undefined };\n// Filtra entradas con Object.entries y reconstruye con Object.fromEntries",
            "expectedOutput": "nombre,pais -> PE",
            "referenceSolution": "const formulario={nombre:\"Lia\",apodo:null,pais:\"PE\",bio:undefined};const limpio=Object.fromEntries(Object.entries(formulario).filter(([,v])=>v!==null&&v!==undefined));console.log(`${Object.keys(limpio).join(\",\")} -> ${limpio.pais}`);",
            "mustContain": [
              "Object.entries(",
              "Object.fromEntries(",
              "Object.keys("
            ],
            "mustNotContain": [
              "delete "
            ]
          }
        ]
      }
    },
    {
      "title": "Desestructuración de objetos/arreglos, alias, valores por defecto y spread/rest (`{ ...obj }`)",
      "previousTitles": [
        "Extraer propiedades con desestructuración",
        "Acceso por Desestructuración",
        "Combinar objetos con spread",
        "Operador de Propagación"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "Al recibir un payload de usuario con campos opcionales o sensibles (como `passwordHash`), necesitas extraer solo lo que usará la función, renombrar claves en conflicto y devolver una copia pública sin la propiedad confidencial.",
        "theory": "La **desestructuración** desempaqueta propiedades o posiciones en variables locales en una sola línea:\n- **Objetos (por nombre de clave)**: `const { host, puerto = 3000 } = config;` asigna `3000` si `config.puerto === undefined`.\n- **Alias**: `const { nombre: nombreUsuario } = usuario;` lee `usuario.nombre` y lo guarda en la variable `nombreUsuario`.\n- **Arreglos (por posición)**: `const [primero, , tercero] = lista;` permite saltar posiciones dejando huecos entre comas.\n- **Spread en objetos (`{ ...a, ...b }`)**: realiza una **copia superficial** combinando propiedades; si una clave aparece en ambos, prevalece la que va **más a la derecha**.\n- **Rest en desestructuración (`const { secreto, ...publico } = cuenta;`)**: separa `secreto` y reúne todas las demás propiedades en un objeto nuevo `publico` sin mutar `cuenta`.",
        "comparison": "- **Confundir alias con tipo o asignación**: en `const { id: userId } = obj`, la variable creada es `userId` (la de la derecha); `id` no existe como variable.\n- **Desestructurar `null` o `undefined`**: `const { a } = null;` lanza `TypeError`. Si el objeto puede faltar, usa respaldo: `const { a } = posibleObj ?? {};`.\n- **Poner `{ ...sobreescritura, ...base }` en orden invertido**: si colocas `...base` al final, sobrescribirá tus cambios nuevos. Pon primero la base y al final las sobrescrituras.",
        "instructions": "Usa desestructuración de arreglos sobre `cola = [\"urgente\", \"media\", \"baja\"]` para guardar el primero en `principal` y los restantes en `pendientes`. Imprime `${principal} (${pendientes.length})`.",
        "initialCode": "const cola = [\"urgente\", \"media\", \"baja\"];\n// Desestructura en principal y ...pendientes",
        "expectedOutput": "urgente (2)",
        "examples": [
          {
            "id": "js-u5-l2-example-1",
            "title": "Alias, valores por defecto y desestructuración de parámetros",
            "explanation": "**Ejemplo 1 (`js-u5-l2-example-1`) — Alias, valores por defecto y desestructuración de parámetros**\nDesempaquetamos opciones directamente en la firma de una función con respaldo seguro `{}`.",
            "code": "function iniciar({ host: servidor = \"127.0.0.1\", puerto = 8080 } = {}) {\n  return `${servidor}:${puerto}`;\n}\n\nconsole.log(iniciar({ host: \"api.local\" }));\nconsole.log(iniciar());",
            "expectedOutput": "api.local:8080\n127.0.0.1:8080"
          },
          {
            "id": "js-u5-l2-example-2",
            "title": "Rest para omitir propiedad y spread para fusionar",
            "explanation": "**Ejemplo 2 (`js-u5-l2-example-2`) — Rest para omitir propiedad y spread para fusionar**\nQuitamos una propiedad sensible de forma inmutable y combinamos preferencias.",
            "code": "const cuenta = { id: 7, correo: \"ada@dev.io\", hash: \"xyz999\" };\nconst { hash, ...cuentaPublica } = cuenta;\nconst actualizada = { ...cuentaPublica, plan: \"pro\" };\n\nconsole.log(\"Tiene hash:\", \"hash\" in actualizada, \"|\", actualizada.correo, actualizada.plan);",
            "expectedOutput": "Tiene hash: false | ada@dev.io pro"
          }
        ],
        "exercises": [
          {
            "id": "js-u5-l2-ex1",
            "title": "Desestructurar arreglo con resto",
            "prompt": "Usa desestructuración de arreglos sobre `cola = [\"urgente\", \"media\", \"baja\"]` para guardar el primero en `principal` y los restantes en `pendientes`. Imprime `${principal} (${pendientes.length})`.",
            "hint": "`const [principal, ...pendientes] = cola;`.",
            "initialCode": "const cola = [\"urgente\", \"media\", \"baja\"];\n// Desestructura en principal y ...pendientes",
            "expectedOutput": "urgente (2)",
            "referenceSolution": "const cola=[\"urgente\",\"media\",\"baja\"];const [principal,...pendientes]=cola;console.log(`${principal} (${pendientes.length})`);",
            "mustContain": [
              "...pendientes",
              "["
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u5-l2-ex2",
            "title": "Alias y valor por defecto al leer un objeto",
            "prompt": "De `respuesta = { status: 200 }`, desestructura `status` con el alias `codigo` y `mensaje` con valor por defecto `\"OK\"`. Imprime `${codigo}: ${mensaje}`.",
            "hint": "`const { status: codigo, mensaje = \"OK\" } = respuesta;`.",
            "initialCode": "const respuesta = { status: 200 };\n// Extrae status como codigo y mensaje con defecto \"OK\"",
            "expectedOutput": "200: OK",
            "referenceSolution": "const respuesta={status:200};const { status: codigo, mensaje = \"OK\" }=respuesta;console.log(`${codigo}: ${mensaje}`);",
            "mustContain": [
              "status: codigo",
              "mensaje ="
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u5-l2-ex3",
            "title": "Reparar orden de spread y desestructuración de `undefined`",
            "prompt": "`mezcla` pone `base` al final y anula el cambio de `tema`, y `leerRol(undefined)` lanza `TypeError`. Corrige ambos fallos para imprimir `oscuro | invitado`.",
            "hint": "Cambia el orden a `{ ...base, ...usuario }` y usa `(perfil ?? {})` o parámetro por defecto `perfil = {}`.",
            "initialCode": "const base = { tema: \"claro\", sonido: true };\nconst usuario = { tema: \"oscuro\" };\nconst mezcla = { ...usuario, ...base };\n\nfunction leerRol(perfil) {\n  const { rol = \"invitado\" } = perfil;\n  return rol;\n}\n\nconsole.log(`${mezcla.tema} | ${leerRol(undefined)}`);",
            "expectedOutput": "oscuro | invitado",
            "referenceSolution": "const base={tema:\"claro\",sonido:true},usuario={tema:\"oscuro\"};const mezcla={...base, ...usuario};function leerRol(perfil={}){const {rol=\"invitado\"}=perfil;return rol;}console.log(`${mezcla.tema} | ${leerRol(undefined)}`);",
            "mustContain": [
              "...base, ...usuario"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u5-l2-ex4",
            "title": "Sanitizar registro y actualizar campos con rest/spread",
            "prompt": "Implementa `publicarUsuario(registro, nuevoEstado)` que excluya `token` usando *rest* y devuelva un nuevo objeto con todas las demás propiedades más `estado: nuevoEstado`. Pruébala con `usr = { nombre: \"Sol\", token: \"sec\", estado: \"pendiente\" }` y `\"activo\"`. Imprime `${res.nombre} | ${res.estado} | ${\"token\" in res}`.",
            "hint": "`const { token, ...resto } = registro; return { ...resto, estado: nuevoEstado };`.",
            "initialCode": "function publicarUsuario(registro, nuevoEstado) {\n  // Excluye token con rest y retorna copia con estado actualizado\n}\n\nconst usr = { nombre: \"Sol\", token: \"sec\", estado: \"pendiente\" };\nconst res = publicarUsuario(usr, \"activo\");\nconsole.log(`${res.nombre} | ${res.estado} | ${\"token\" in res}`);",
            "expectedOutput": "Sol | activo | false",
            "referenceSolution": "function publicarUsuario(registro, nuevoEstado) {\nconst { token, ...resto } = registro; return { ...resto, estado: nuevoEstado };\n}\n\nconst usr = { nombre: \"Sol\", token: \"sec\", estado: \"pendiente\" };\nconst res = publicarUsuario(usr, \"activo\");\nconsole.log(`${res.nombre} | ${res.estado} | ${\"token\" in res}`);",
            "mustContain": [
              "..."
            ],
            "mustNotContain": [
              "delete "
            ]
          }
        ]
      }
    },
    {
      "title": "`Map` y `Set` modernos",
      "previousTitles": [],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "Deduplicar listas de etiquetas repetidas, comprobar en tiempo constante si un ID ya fue procesado o contar frecuencias de eventos sin colisionar con propiedades heredadas del prototipo (`toString`, `constructor`) son tareas diarias que `Set` y `Map` resuelven de forma limpia y segura.",
        "theory": "Aunque los arreglos y objetos literales cubren muchos casos, ES6 introdujo dos colecciones especializadas:\n1. **`Set`**: colección de **valores únicos** que conserva el orden de inserción.\n   - `new Set(iterable)`: crea el conjunto eliminando duplicados automáticamente.\n   - `.add(v)`, `.has(v)`, `.delete(v)`, `.size` (ojo: propiedad `.size`, no `.length`).\n   - Convertir de vuelta a arreglo: `[...new Set(lista)]`.\n2. **`Map`**: diccionario clave-valor donde **las claves pueden ser de cualquier tipo** (números, objetos, cadenas) sin convertirse a `string`, y sin heredar claves de `Object.prototype`.\n   - `.set(k, v)`, `.get(k)`, `.has(k)`, `.delete(k)`, `.size`.\n   - Itera en el orden de inserción con `for (const [k, v] of mapa)`.",
        "comparison": "- **Leer `.length` en `Set` o `Map`**: ambos usan **`.size`**, por lo que `.length` devuelve `undefined`.\n- **Acceder a un `Map` con corchetes `mapa[\"clave\"]`**: los corchetes fijan una propiedad normal en el objeto JS y no entran en la estructura del `Map` (`.size` seguirá en `0` y `.get()` no lo encontrará). Usa siempre `.set()` y `.get()`.\n- **Usar `{}` para conteos de palabras arbitrarias**: si una palabra es `\"constructor\"` o `\"toString\"`, un objeto plano sin `Object.create(null)` choca con su prototipo; `Map` no tiene ese problema.",
        "instructions": "Dado `codigos = [101, 102, 101, 103, 102]`, obtén los códigos únicos manteniendo el orden usando `Set` e imprime `[...unicos].join(\"-\")` y `unicos.size` separados por `\" | \"`.",
        "initialCode": "const codigos = [101, 102, 101, 103, 102];\n// Deduplica con Set e imprime \"101-102-103 | 3\"",
        "expectedOutput": "101-102-103 | 3",
        "examples": [
          {
            "id": "js-u5-l3-example-1",
            "title": "Deduplicación limpia con `Set`",
            "explanation": "**Ejemplo 1 (`js-u5-l3-example-1`) — Deduplicación limpia con `Set`**\nEliminamos duplicados preservando el orden y consultamos membresía con `.has()`.",
            "code": "const etiquetas = [\"node\", \"js\", \"node\", \"api\", \"js\"];\nconst unicas = new Set(etiquetas);\nunicas.add(\"sql\");\n\nconsole.log(unicas.size, unicas.has(\"api\"), [...unicas].join(\",\"));",
            "expectedOutput": "4 true node,js,api,sql"
          },
          {
            "id": "js-u5-l3-example-2",
            "title": "Conteo de frecuencias seguro con `Map`",
            "explanation": "**Ejemplo 2 (`js-u5-l3-example-2`) — Conteo de frecuencias seguro con `Map`**\nContamos ocurrencias de palabras —incluida `\"toString\"`— sin riesgo de colisión de prototipos.",
            "code": "const eventos = [\"click\", \"toString\", \"click\", \"envio\"];\nconst conteo = new Map();\n\nfor (const ev of eventos) {\n  conteo.set(ev, (conteo.get(ev) ?? 0) + 1);\n}\n\nconst resumen = [...conteo.entries()].map(([k, v]) => `${k}:${v}`);\nconsole.log(resumen.join(\" | \"));",
            "expectedOutput": "click:2 | toString:1 | envio:1"
          }
        ],
        "exercises": [
          {
            "id": "js-u5-l3-ex1",
            "title": "Eliminar duplicados con `Set`",
            "prompt": "Dado `codigos = [101, 102, 101, 103, 102]`, obtén los códigos únicos manteniendo el orden usando `Set` e imprime `[...unicos].join(\"-\")` y `unicos.size` separados por `\" | \"`.",
            "hint": "`const unicos = new Set(codigos);`.",
            "initialCode": "const codigos = [101, 102, 101, 103, 102];\n// Deduplica con Set e imprime \"101-102-103 | 3\"",
            "expectedOutput": "101-102-103 | 3",
            "referenceSolution": "const codigos=[101,102,101,103,102];const unicos=new Set(codigos);console.log([...unicos].join(\"-\"),\"|\",unicos.size);",
            "mustContain": [
              "new Set(",
              ".size"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u5-l3-ex2",
            "title": "Diccionario de rutas con `Map`",
            "prompt": "Crea `const rutas = new Map()`, registra `\"/inicio\"` → `\"Home\"` y `\"/perfil\"` → `\"Usuario\"`. Luego verifica con `.has(\"/admin\")` si existe esa ruta e imprime `${rutas.get(\"/perfil\")} | ${rutas.has(\"/admin\")} | ${rutas.size}`.",
            "hint": "`rutas.set(\"/inicio\", \"Home\"); rutas.set(\"/perfil\", \"Usuario\");`.",
            "initialCode": "const rutas = new Map();\n// Usa .set() para registrar \"/inicio\" y \"/perfil\", luego imprime el resumen",
            "expectedOutput": "Usuario | false | 2",
            "referenceSolution": "const rutas=new Map();rutas.set(\"/inicio\",\"Home\");rutas.set(\"/perfil\",\"Usuario\");console.log(`${rutas.get(\"/perfil\")} | ${rutas.has(\"/admin\")} | ${rutas.size}`);",
            "mustContain": [
              ".set(",
              ".get(",
              ".has(",
              ".size"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u5-l3-ex3",
            "title": "Reparar uso erróneo de `.length` y corchetes en `Map` y `Set`",
            "prompt": "Este fragmento imprime `undefined` y `0` porque usa `cache[\"es\"]` en lugar de `.set()`/`.get()`, y `.length` en lugar de `.size`. Corrígelo para que muestre `Español | 2`.",
            "hint": "Reemplaza `cache[\"es\"] = \"Español\"` por `cache.set(\"es\", \"Español\")` y `etiquetas.length` por `etiquetas.size`.",
            "initialCode": "const cache = new Map();\ncache[\"es\"] = \"Español\";\nconst etiquetas = new Set([\"a\", \"b\", \"a\"]);\nconsole.log(`${cache.get(\"es\")} | ${etiquetas.length}`);",
            "expectedOutput": "Español | 2",
            "referenceSolution": "const cache=new Map();cache.set(\"es\",\"Espa\\u00f1ol\");const etiquetas=new Set([\"a\",\"b\",\"a\"]);console.log(`${cache.get(\"es\")} | ${etiquetas.size}`);",
            "mustContain": [
              ".set(",
              ".get(",
              ".size"
            ],
            "mustNotContain": [
              ".length",
              "cache["
            ]
          },
          {
            "id": "js-u5-l3-ex4",
            "title": "Contador de votos válidos con `Set` y `Map`",
            "prompt": "Tienes `validos = new Set([\"js\", \"rust\"])` y `votos = [\"js\", \"php\", \"rust\", \"js\", \"go\"]`. Recorre `votos` con `for...of`, ignora los que no estén en `validos` y cuenta los válidos en un `Map`. Imprime `js=${conteo.get(\"js\")}, rust=${conteo.get(\"rust\")}`.",
            "hint": "`if (validos.has(v)) conteo.set(v, (conteo.get(v) ?? 0) + 1);`.",
            "initialCode": "const validos = new Set([\"js\", \"rust\"]);\nconst votos = [\"js\", \"php\", \"rust\", \"js\", \"go\"];\nconst conteo = new Map();\n// Cuenta solo los votos presentes en validos",
            "expectedOutput": "js=2, rust=1",
            "referenceSolution": "const validos=new Set([\"js\",\"rust\"]),votos=[\"js\",\"php\",\"rust\",\"js\",\"go\"],conteo=new Map();for(const v of votos){if(validos.has(v))conteo.set(v,(conteo.get(v)??0)+1);}console.log(`js=${conteo.get(\"js\")}, rust=${conteo.get(\"rust\")}`);",
            "mustContain": [
              ".has(",
              ".set(",
              ".get("
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Serialización con JSON y copia profunda",
      "previousTitles": [],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "Al guardar un borrador de pedido en base de datos, leer una respuesta HTTP en texto plano o clonar un árbol de configuración antes de editar sus subobjetos en pruebas, necesitas serializar correctamente y evitar mutaciones compartidas en niveles profundos.",
        "theory": "**JSON** (*JavaScript Object Notation*) es el formato estándar de intercambio de datos en texto:\n- **`JSON.stringify(valor)`**: convierte objetos, arreglos, números, cadenas, booleanos y `null` a una cadena JSON. **Omite** propiedades con valor `undefined` o funciones, y convierte `Date` en texto ISO.\n- **`JSON.parse(texto)`**: transforma una cadena JSON válida en estructuras de JavaScript. Si el texto tiene sintaxis inválida (comillas simples, comas colgantes o texto truncado), lanza **`SyntaxError`**, por lo que siempre conviene envolver entradas externas en **`try/catch`**.\n\n**Copia superficial vs copia profunda**:\n- `{ ...obj }` y `[...arr]` copian solo el **primer nivel**: si `obj.perfil` es otro objeto, la copia y el original siguen compartiendo el mismo `perfil` en memoria.\n- **`structuredClone(valor)`** (nativo en Node 20): realiza una **copia profunda** real de objetos y arreglos anidados, e incluso preserva tipos como `Date`, `Map` y `Set` (aunque no puede clonar funciones).",
        "comparison": "- **Usar `{ ...obj }` esperando aislar subobjetos**: `copia.meta.activo = false` también modifica `original.meta.activo`. Usa `structuredClone(obj)`.\n- **Llamar `JSON.parse()` sin `try/catch` sobre texto no confiable**: cualquier carácter mal formado detiene todo el programa.\n- **Usar `JSON.parse(JSON.stringify(obj))` cuando hay `Map`, `Set` o `Date`**: `JSON.stringify` convierte `Set`/`Map` en `{}` vacío y `Date` en string; `structuredClone()` sí los conserva.",
        "instructions": "Convierte `texto = '{\"modo\":\"claro\",\"nivel\":1}'` en objeto, cambia `nivel` a `2` y muestra la nueva cadena JSON resultante con `JSON.stringify()`.",
        "initialCode": "const texto = '{\"modo\":\"claro\",\"nivel\":1}';\n// Parsea, actualiza nivel a 2 y serializa de nuevo",
        "expectedOutput": "{\"modo\":\"claro\",\"nivel\":2}",
        "examples": [
          {
            "id": "js-u5-l4-example-1",
            "title": "`JSON.stringify` y `JSON.parse` seguro con `try/catch`",
            "explanation": "**Ejemplo 1 (`js-u5-l4-example-1`) — `JSON.stringify` y `JSON.parse` seguro con `try/catch`**\nSerializamos un objeto observando qué ocurre con `undefined` y capturamos un JSON inválido.",
            "code": "const payload = { servicio: \"auth\", puerto: 3000, secreto: undefined };\nconst json = JSON.stringify(payload);\nconst leido = JSON.parse(json);\n\nlet estadoParseo = \"ok\";\ntry {\n  JSON.parse(\"{mal}\");\n} catch {\n  estadoParseo = \"error_controlado\";\n}\n\nconsole.log(json);\nconsole.log(leido.puerto, estadoParseo);",
            "expectedOutput": "{\"servicio\":\"auth\",\"puerto\":3000}\n3000 error_controlado"
          },
          {
            "id": "js-u5-l4-example-2",
            "title": "Copia profunda con `structuredClone()`",
            "explanation": "**Ejemplo 2 (`js-u5-l4-example-2`) — Copia profunda con `structuredClone()`**\nEditamos un arreglo y un `Set` anidados dentro del clon sin afectar el estado original.",
            "code": "const original = {\n  nombre: \"Base\",\n  ajustes: { reintentos: 3, etiquetas: new Set([\"prod\"]) },\n};\n\nconst clon = structuredClone(original);\nclon.ajustes.reintentos = 5;\nclon.ajustes.etiquetas.add(\"canary\");\n\nconsole.log(\"Original:\", original.ajustes.reintentos, original.ajustes.etiquetas.size);\nconsole.log(\"Clon:\", clon.ajustes.reintentos, clon.ajustes.etiquetas.size);",
            "expectedOutput": "Original: 3 1\nClon: 5 2"
          }
        ],
        "exercises": [
          {
            "id": "js-u5-l4-ex1",
            "title": "Leer y actualizar datos desde JSON",
            "prompt": "Convierte `texto = '{\"modo\":\"claro\",\"nivel\":1}'` en objeto, cambia `nivel` a `2` y muestra la nueva cadena JSON resultante con `JSON.stringify()`.",
            "hint": "`const obj = JSON.parse(texto); obj.nivel = 2; console.log(JSON.stringify(obj));`.",
            "initialCode": "const texto = '{\"modo\":\"claro\",\"nivel\":1}';\n// Parsea, actualiza nivel a 2 y serializa de nuevo",
            "expectedOutput": "{\"modo\":\"claro\",\"nivel\":2}",
            "referenceSolution": "const texto = '{\"modo\":\"claro\",\"nivel\":1}';\n// Parsea, actualiza nivel a 2 y serializa de nuevo\nconst obj = JSON.parse(texto); obj.nivel = 2; console.log(JSON.stringify(obj));",
            "mustContain": [
              "JSON.parse(",
              "JSON.stringify("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u5-l4-ex2",
            "title": "Parser JSON tolerante a fallos",
            "prompt": "Implementa `parsearSeguro(texto, respaldo)` usando `try/catch` para retornar el objeto parseado si es válido o `respaldo` si falla. Pruébala con `'{\"ok\":true}'` y con `'{invalido'` (respaldo `{ ok: false }`). Imprime ambos `.ok` separados por espacio.",
            "hint": "`try { return JSON.parse(texto); } catch { return respaldo; }`.",
            "initialCode": "function parsearSeguro(texto, respaldo) {\n  // Usa try/catch con JSON.parse\n}\n\nconst a = parsearSeguro('{\"ok\":true}', { ok: false });\nconst b = parsearSeguro('{invalido', { ok: false });\nconsole.log(a.ok, b.ok);",
            "expectedOutput": "true false",
            "referenceSolution": "function parsearSeguro(texto, respaldo) {\ntry { return JSON.parse(texto); } catch { return respaldo; }\n}\n\nconst a = parsearSeguro('{\"ok\":true}', { ok: false });\nconst b = parsearSeguro('{invalido', { ok: false });\nconsole.log(a.ok, b.ok);",
            "mustContain": [
              "try",
              "catch",
              "JSON.parse("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u5-l4-ex3",
            "title": "Corregir mutación anidada en copia superficial",
            "prompt": "Al cambiar `copia.limites.max`, también cambia `plantilla.limites.max` porque `{ ...plantilla }` solo copió el primer nivel. Reemplaza la copia por `structuredClone()` para imprimir `Original: 10 | Copia: 50`.",
            "hint": "Cambia `{ ...plantilla }` por `structuredClone(plantilla)`.",
            "initialCode": "const plantilla = { nombre: \"Plan\", limites: { max: 10 } };\nconst copia = { ...plantilla };\ncopia.limites.max = 50;\nconsole.log(`Original: ${plantilla.limites.max} | Copia: ${copia.limites.max}`);",
            "expectedOutput": "Original: 10 | Copia: 50",
            "referenceSolution": "const plantilla={nombre:\"Plan\",limites:{max:10}};const copia=structuredClone(plantilla);copia.limites.max=50;console.log(`Original: ${plantilla.limites.max} | Copia: ${copia.limites.max}`);",
            "mustContain": [
              "structuredClone("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u5-l4-ex4",
            "title": "Clonar estado complejo y exportar snapshot JSON",
            "prompt": "Clona profundamente `sesion` con `structuredClone()`, añade `4` al arreglo `clon.pasos` y convierte el `Set` `clon.permisos` a arreglo (`[...clon.permisos]`) en un objeto resumen `{ pasos: clon.pasos, permisos: [...clon.permisos] }`. Imprime en dos líneas `Original pasos: 2` y el `JSON.stringify` del resumen.",
            "hint": "`const clon = structuredClone(sesion); clon.pasos.push(4);`.",
            "initialCode": "const sesion = {\n  pasos: [1, 2],\n  permisos: new Set([\"leer\"]),\n};\n// Clona con structuredClone, añade 4 a clon.pasos y serializa el resumen",
            "expectedOutput": "Original pasos: 2\n{\"pasos\":[1,2,4],\"permisos\":[\"leer\"]}",
            "referenceSolution": "const sesion={pasos:[1,2],permisos:new Set([\"leer\"])};const clon=structuredClone(sesion);clon.pasos.push(4);const resumen={pasos:clon.pasos,permisos:[...clon.permisos]};console.log(`Original pasos: ${sesion.pasos.length}`);console.log(JSON.stringify(resumen));",
            "mustContain": [
              "structuredClone(",
              "JSON.stringify("
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Fechas en UTC (`Date` ISO-8601) e internacionalización (`Intl`)",
      "previousTitles": [],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "En sistemas de facturación, agendas o registros de auditoría distribuidos entre países, interpretar una fecha según la zona horaria del servidor o imprimir un mes desplazado produce errores difíciles de reproducir. Trabajar en UTC y fijar *locale* + `timeZone: \"UTC\"` en `Intl` garantiza salidas idénticas en cualquier máquina.",
        "theory": "Un objeto **`Date`** en JavaScript almacena internamente un instante único en **milisegundos desde el Epoch Unix** (`1970-01-01T00:00:00.000Z`). Para que tus cálculos y pruebas sean **100 % deterministas**:\n- **Construye desde ISO-8601 con sufijo `Z`**: `new Date(\"2026-03-15T14:30:00Z\")` fija explícitamente UTC (`Z`). También puedes usar `new Date(Date.UTC(2026, 2, 15, 14, 30))`. Evita `new Date()` sin argumentos en ejercicios reproducibles porque depende del reloj del sistema.\n- **Lee componentes con métodos `UTC`**:\n  - `fecha.getUTCFullYear()` → año de 4 dígitos (ej. `2026`).\n  - `fecha.getUTCMonth()` → mes en **base `0`** (`0` = enero, `11` = diciembre), por lo que para mostrar el mes humano debes sumar `+ 1`.\n  - `fecha.getUTCDate()` → día del mes (`1`–`31`).\n  - `fecha.getUTCHours()` / `getUTCMinutes()` → hora y minutos en UTC.\n  - `fecha.getTime()` → milisegundos desde Epoch; restar dos `.getTime()` y dividir entre `86400000` (`1000 * 60 * 60 * 24`) calcula días exactos.\n- **Formateo determinista con `Intl`**:\n  - `new Intl.DateTimeFormat(\"es-ES\", { year: \"numeric\", month: \"2-digit\", day: \"2-digit\", timeZone: \"UTC\" }).format(fecha)`\n  - `new Intl.NumberFormat(\"en-US\", { style: \"currency\", currency: \"USD\" }).format(1250.5)`",
        "comparison": "- **Confundir `getUTCMonth()` con base `1`**: `new Date(\"2026-01-15T00:00:00Z\").getUTCMonth()` devuelve `0`, no `1`; recuerda sumar `+ 1` al imprimir o formatear manualmente.\n- **Omitir el sufijo `Z` en cadenas ISO con hora**: `new Date(\"2026-03-15T14:30:00\")` se interpreta en la **zona horaria local** del equipo, cambiando según dónde corra el servidor; añade siempre `Z` (`\"2026-03-15T14:30:00Z\"`).\n- **Usar `Intl.DateTimeFormat` sin *locale* explícito ni `timeZone: \"UTC\"`**: dependerá de la configuración regional del sistema operativo y una hora como `23:30Z` puede saltar al día siguiente en otra zona horaria.",
        "instructions": "Crea `const f = new Date(\"2026-08-05T09:15:00Z\");` y usa `getUTCFullYear()`, `getUTCMonth() + 1` y `getUTCDate()` para imprimir exactamente `Año: 2026 | Mes: 8 | Día: 5`.",
        "initialCode": "const f = new Date(\"2026-08-05T09:15:00Z\");\n// Imprime \"Año: 2026 | Mes: 8 | Día: 5\" usando métodos getUTC*",
        "expectedOutput": "Año: 2026 | Mes: 8 | Día: 5",
        "examples": [
          {
            "id": "js-u5-l5-example-1",
            "title": "Parseo ISO-8601 UTC y diferencia en días",
            "explanation": "**Ejemplo 1 (`js-u5-l5-example-1`) — Parseo ISO-8601 UTC y diferencia en días**\nLeemos año, mes (`+ 1`) y día en UTC y calculamos días transcurridos entre dos fechas con `.getTime()`.",
            "code": "const inicio = new Date(\"2026-03-01T10:00:00Z\");\nconst fin = new Date(\"2026-03-04T10:00:00Z\");\nconst anio = inicio.getUTCFullYear();\nconst mes = inicio.getUTCMonth() + 1;\nconst dia = inicio.getUTCDate();\nconst dias = (fin.getTime() - inicio.getTime()) / (1000 * 60 * 60 * 24);\n\nconsole.log(`${anio}-${String(mes).padStart(2, \"0\")}-${String(dia).padStart(2, \"0\")}`);\nconsole.log(\"Días:\", dias);",
            "expectedOutput": "2026-03-01\nDías: 3"
          },
          {
            "id": "js-u5-l5-example-2",
            "title": "Formateo determinista con `Intl.DateTimeFormat` e `Intl.NumberFormat`",
            "explanation": "**Ejemplo 2 (`js-u5-l5-example-2`) — Formateo determinista con `Intl.DateTimeFormat` e `Intl.NumberFormat`**\nFijamos explícitamente *locale*, `timeZone: \"UTC\"` y moneda para obtener una salida reproducible.",
            "code": "const fecha = new Date(\"2026-11-09T18:45:00Z\");\nconst fmtFecha = new Intl.DateTimeFormat(\"es-ES\", {\n  year: \"numeric\",\n  month: \"2-digit\",\n  day: \"2-digit\",\n  hour: \"2-digit\",\n  minute: \"2-digit\",\n  hour12: false,\n  timeZone: \"UTC\",\n});\nconst fmtUsd = new Intl.NumberFormat(\"en-US\", {\n  style: \"currency\",\n  currency: \"USD\",\n});\n\nconsole.log(fmtFecha.format(fecha));\nconsole.log(fmtUsd.format(1250.5));",
            "expectedOutput": "09/11/2026, 18:45\n$1,250.50"
          }
        ],
        "exercises": [
          {
            "id": "js-u5-l5-ex1",
            "title": "Extraer año, mes humano y día en UTC",
            "prompt": "Crea `const f = new Date(\"2026-08-05T09:15:00Z\");` y usa `getUTCFullYear()`, `getUTCMonth() + 1` y `getUTCDate()` para imprimir exactamente `Año: 2026 | Mes: 8 | Día: 5`.",
            "hint": "`console.log(\\`Año: ${f.getUTCFullYear()} | Mes: ${f.getUTCMonth() + 1} | Día: ${f.getUTCDate()}\\`);`.",
            "initialCode": "const f = new Date(\"2026-08-05T09:15:00Z\");\n// Imprime \"Año: 2026 | Mes: 8 | Día: 5\" usando métodos getUTC*",
            "expectedOutput": "Año: 2026 | Mes: 8 | Día: 5",
            "referenceSolution": "const f = new Date(\"2026-08-05T09:15:00Z\");\nconsole.log(`A\\u00f1o: ${f.getUTCFullYear()} | Mes: ${f.getUTCMonth() + 1} | D\\u00eda: ${f.getUTCDate()}`);",
            "mustContain": [
              "getUTCFullYear()",
              "getUTCMonth()",
              "getUTCDate()"
            ],
            "mustNotContain": [
              "getMonth(",
              "getDate("
            ]
          },
          {
            "id": "js-u5-l5-ex2",
            "title": "Formatear fecha UTC y precio en dólares con `Intl`",
            "prompt": "Dada `fecha = new Date(\"2026-04-20T00:00:00Z\")`, formatéala con `Intl.DateTimeFormat(\"es-ES\", { year: \"numeric\", month: \"2-digit\", day: \"2-digit\", timeZone: \"UTC\" })` y formatea `49.9` con `Intl.NumberFormat(\"en-US\", { style: \"currency\", currency: \"USD\" })`. Imprime `20/04/2026 -> $49.90`.",
            "hint": "`fmtF.format(fecha)` genera `\"20/04/2026\"` y `fmtP.format(49.9)` genera `\"$49.90\"`.",
            "initialCode": "const fecha = new Date(\"2026-04-20T00:00:00Z\");\n// Configura fmtF (es-ES, UTC) y fmtP (en-US, USD) e imprime \"20/04/2026 -> $49.90\"",
            "expectedOutput": "20/04/2026 -> $49.90",
            "referenceSolution": "const fecha = new Date(\"2026-04-20T00:00:00Z\");\nconst fmtF = new Intl.DateTimeFormat(\"es-ES\", { year: \"numeric\", month: \"2-digit\", day: \"2-digit\", timeZone: \"UTC\" });\nconst fmtP = new Intl.NumberFormat(\"en-US\", { style: \"currency\", currency: \"USD\" });\nconsole.log(`${fmtF.format(fecha)} -> ${fmtP.format(49.9)}`);",
            "mustContain": [
              "Intl.DateTimeFormat(",
              "Intl.NumberFormat(",
              "UTC",
              "USD"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u5-l5-ex3",
            "title": "Corregir sesgo de zona horaria local y mes base 0",
            "prompt": "El código omitió `Z` en la fecha, usó `getMonth()` sin `+ 1` ni `UTC`, y olvidó `timeZone: \"UTC\"` en `Intl` (lo que hace que `\"23:30\"` salte al día `16` en zonas horarias positivas). Corrígelo para imprimir siempre `Mes: 1 | Fecha: 15/01/2026`.",
            "hint": "Añade `Z` al final del string ISO, agrega `timeZone: \"UTC\"` en las opciones y cambia `entrega.getMonth()` por `entrega.getUTCMonth() + 1`.",
            "initialCode": "const entrega = new Date(\"2026-01-15T23:30:00\");\nconst fmt = new Intl.DateTimeFormat(\"es-ES\", {\n  year: \"numeric\",\n  month: \"2-digit\",\n  day: \"2-digit\",\n});\nconsole.log(`Mes: ${entrega.getMonth()} | Fecha: ${fmt.format(entrega)}`);",
            "expectedOutput": "Mes: 1 | Fecha: 15/01/2026",
            "referenceSolution": "const entrega = new Date(\"2026-01-15T23:30:00Z\");\nconst fmt = new Intl.DateTimeFormat(\"es-ES\", { year: \"numeric\", month: \"2-digit\", day: \"2-digit\", timeZone: \"UTC\" });\nconsole.log(`Mes: ${entrega.getUTCMonth() + 1} | Fecha: ${fmt.format(entrega)}`);",
            "mustContain": [
              "2026-01-15T23:30:00Z",
              "getUTCMonth()",
              "timeZone: \"UTC\""
            ],
            "mustNotContain": [
              "getMonth("
            ]
          },
          {
            "id": "js-u5-l5-ex4",
            "title": "Resumen de cobro con diferencia de días e `Intl`",
            "prompt": "Dadas `alta = new Date(\"2026-05-01T00:00:00Z\")` y `cobro = new Date(\"2026-05-06T00:00:00Z\")`, calcula `dias` restando `.getTime()` y dividiendo entre `86400000`. Formatea `cobro` (`es-ES`, UTC) y `320` (`en-US`, USD) para imprimir `Cobro 06/05/2026 (+5d): $320.00`.",
            "hint": "`const dias = (cobro.getTime() - alta.getTime()) / 86400000;`.",
            "initialCode": "const alta = new Date(\"2026-05-01T00:00:00Z\");\nconst cobro = new Date(\"2026-05-06T00:00:00Z\");\n// Calcula dias con .getTime(), formatea cobro y 320 e imprime \"Cobro 06/05/2026 (+5d): $320.00\"",
            "expectedOutput": "Cobro 06/05/2026 (+5d): $320.00",
            "referenceSolution": "const alta=new Date(\"2026-05-01T00:00:00Z\"),cobro=new Date(\"2026-05-06T00:00:00Z\");const dias=(cobro.getTime()-alta.getTime())/86400000;const fecha=new Intl.DateTimeFormat(\"es-ES\",{year:\"numeric\",month:\"2-digit\",day:\"2-digit\",timeZone:\"UTC\"}).format(cobro);const precio=new Intl.NumberFormat(\"en-US\",{style:\"currency\",currency:\"USD\"}).format(320);console.log(`Cobro ${fecha} (+${dias}d): ${precio}`);",
            "mustContain": [
              ".getTime()",
              "Intl.DateTimeFormat(",
              "Intl.NumberFormat(",
              "UTC"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluaci?n U5",
    "description": "Examen de unidad 5",
    "passingScore": 70,
    "xpReward": 250,
    "theoryQuestions": [
      {
        "id": "js-u5-q1",
        "prompt": "Dado `const key = \"rol\"; const user = { [key]: \"admin\" };`, ¿qué valor tiene `user.rol`?",
        "options": [
          "`undefined`",
          "`\"admin\"`",
          "`[\"admin\"]`",
          "`\"key\"`"
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u5-q2",
        "prompt": "¿Qué método reconstruye un objeto plano a partir de un arreglo de pares `[[\"a\", 1], [\"b\", 2]]`?",
        "options": [
          "`Object.keys()`",
          "`Object.assign()`",
          "`Object.values()`",
          "`Object.fromEntries()`"
        ],
        "correctIndex": 3,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u5-q3",
        "prompt": "Después de ejecutar `const { a: x, ...resto } = { a: 1, b: 2, c: 3 };`, ¿qué variables existen y qué valen?",
        "options": [
          "`x === 1` y `resto` es `{ b: 2, c: 3 }`",
          "`a === 1` y `x` es `undefined`",
          "`x === 1` y `resto` es `[2, 3]`",
          "`a === 1` y `resto` es `{ a: 1, b: 2, c: 3 }`"
        ],
        "correctIndex": 0,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u5-q4",
        "prompt": "¿Cuál es la propiedad correcta para saber cuántos elementos únicos hay en un `Set` o pares en un `Map`?",
        "options": [
          "`.length`",
          "`.count()`",
          "`.size`",
          "`.total`"
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u5-q5",
        "prompt": "¿Qué hace `JSON.stringify({ a: 1, b: undefined, c: null })`?",
        "options": [
          "`'{\"a\":1,\"b\":undefined,\"c\":null}'`",
          "`'{\"a\":1,\"c\":null}'`",
          "`'{\"a\":1}'`",
          "Lanza `TypeError` por el `undefined`."
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u5-q6",
        "prompt": "¿Por qué `{ ...obj }` no basta para aislar un objeto que contiene otro objeto anidado?",
        "options": [
          "Porque `{ ...obj }` no funciona con números.",
          "Porque `{ ...obj }` solo copia el primer nivel y los objetos anidados siguen compartiendo referencia.",
          "Porque `{ ...obj }` elimina las propiedades anidadas.",
          "Porque `{ ...obj }` convierte los valores a texto JSON."
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u5-q7",
        "prompt": "¿Qué valor devuelve `new Date(\"2026-12-01T00:00:00Z\").getUTCMonth()`?",
        "options": [
          "`11`",
          "`12`",
          "`1`",
          "`\"12\"`"
        ],
        "correctIndex": 0,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u5-q8",
        "prompt": "¿Cuál combinación garantiza que una fecha ISO-8601 formateada con `Intl.DateTimeFormat` produzca exactamente la misma cadena en cualquier servidor?",
        "options": [
          "Omitir `Z` en la cadena ISO y omitir el *locale* en `Intl.DateTimeFormat`.",
          "Usar `getHours()` local y confiar en la zona horaria del sistema operativo.",
          "Usar sufijo `Z` en la cadena ISO-8601 y pasar *locale* explícito más `timeZone: \"UTC\"` en las opciones de `Intl.DateTimeFormat`.",
          "Llamar `new Date().toLocaleString()` sin argumentos."
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      }
    ],
    "practicalTasks": [
      {
        "id": "js-u5-p1",
        "title": "Transformador de inventario con `entries` y `fromEntries`",
        "prompt": "Dado `stock = { cable: 3, monitor: 0, teclado: 5 }`, filtra las entradas con cantidad `> 0`, duplica cada cantidad y reconstruye `reabastecido` con `Object.fromEntries()`. Imprime `cable=${reabastecido.cable}, totalClaves=${Object.keys(reabastecido).length}`.",
        "hint": "`.filter(([, n]) => n > 0).map(([k, n]) => [k, n * 2])`.",
        "initialCode": "const stock = { cable: 3, monitor: 0, teclado: 5 };\n// Filtra > 0, duplica valores y reconstruye con Object.fromEntries",
        "expectedOutput": "cable=6, totalClaves=2",
        "referenceSolution": "const stock={cable:3,monitor:0,teclado:5};const reabastecido=Object.fromEntries(Object.entries(stock).filter(([,n])=>n>0).map(([k,n])=>[k,n*2]));console.log(`cable=${reabastecido.cable}, totalClaves=${Object.keys(reabastecido).length}`);",
        "mustContain": [
          "Object.entries(",
          "Object.fromEntries("
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u5-p2",
        "title": "Frecuencias únicas con `Set` y `Map`",
        "prompt": "Dada `lista = [\"api\", \"db\", \"api\", \"cache\", \"db\"]`, calcula en `unicos` un `Set` y en `frecuencias` un `Map` con el conteo de cada palabra. Imprime `Únicos: ${unicos.size} | api=${frecuencias.get(\"api\")}`.",
        "hint": "`frecuencias.set(el, (frecuencias.get(el) ?? 0) + 1);`.",
        "initialCode": "const lista = [\"api\", \"db\", \"api\", \"cache\", \"db\"];\n// Crea Set unicos y Map frecuencias",
        "expectedOutput": "Únicos: 3 | api=2",
        "referenceSolution": "const lista=[\"api\",\"db\",\"api\",\"cache\",\"db\"],unicos=new Set(lista),frecuencias=new Map();for(const el of lista)frecuencias.set(el,(frecuencias.get(el)??0)+1);console.log(`\\u00danicos: ${unicos.size} | api=${frecuencias.get(\"api\")}`);",
        "mustContain": [
          "new Set(",
          "new Map(",
          ".set(",
          ".get("
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u5-p3",
        "title": "Desestructuración segura y clonado profundo de JSON",
        "prompt": "Parsea `raw = '{\"id\":9,\"meta\":{\"activo\":true}}'`, clona el resultado con `structuredClone()`, cambia `clon.meta.activo = false` y desestructura `{ id, meta: { activo } }` desde el objeto original parseado para comprobar que no cambió. Imprime `orig=${activo}, clon=${clon.meta.activo}, id=${id}`.",
        "hint": "`const orig = JSON.parse(raw); const clon = structuredClone(orig); clon.meta.activo = false; const { id, meta: { activo } } = orig;`.",
        "initialCode": "const raw = '{\"id\":9,\"meta\":{\"activo\":true}}';\n// Parsea, clona profundamente, modifica el clon y desestructura el original",
        "expectedOutput": "orig=true, clon=false, id=9",
        "referenceSolution": "const raw=JSON.stringify({id:9,meta:{activo:true}});const orig=JSON.parse(raw);const clon=structuredClone(orig);clon.meta.activo=false;const {id,meta:{activo}}=orig;console.log(`orig=${activo}, clon=${clon.meta.activo}, id=${id}`);",
        "mustContain": [
          "JSON.parse(",
          "structuredClone("
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u5-p4",
        "title": "Reporte financiero UTC desde JSON con `Date` e `Intl`",
        "prompt": "Parsea `raw = '{\"fecha\":\"2026-09-10T12:00:00Z\",\"monto\":85.5}'` con `JSON.parse()`, construye un `Date`, formatea la fecha en `\"es-ES\"` con `timeZone: \"UTC\"` (`year: \"numeric\", month: \"2-digit\", day: \"2-digit\"`) y el monto en `\"en-US\"` (`USD`). Imprime `10/09/2026 | $85.50 | MesUTC=9`.",
        "hint": "`d.getUTCMonth() + 1` devuelve `9` para septiembre.",
        "initialCode": "const raw = '{\"fecha\":\"2026-09-10T12:00:00Z\",\"monto\":85.5}';\n// Parsea, crea Date, formatea con Intl y muestra también getUTCMonth() + 1",
        "expectedOutput": "10/09/2026 | $85.50 | MesUTC=9",
        "referenceSolution": "const raw=JSON.stringify({fecha:\"2026-09-10T12:00:00Z\",monto:85.5});const data=JSON.parse(raw),fecha=new Date(data.fecha);const fechaFmt=new Intl.DateTimeFormat(\"es-ES\",{year:\"numeric\",month:\"2-digit\",day:\"2-digit\",timeZone:\"UTC\"}).format(fecha);const precio=new Intl.NumberFormat(\"en-US\",{style:\"currency\",currency:\"USD\"}).format(data.monto);console.log(`${fechaFmt} | ${precio} | MesUTC=${fecha.getUTCMonth()+1}`);",
        "mustContain": [
          "JSON.parse(",
          "new Date(",
          "Intl.DateTimeFormat(",
          "Intl.NumberFormat(",
          "getUTCMonth()"
        ],
        "mustNotContain": []
      }
    ]
  }
};
