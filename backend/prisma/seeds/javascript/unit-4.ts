import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit4: SectionSeed = {
  "concept": {
    "slug": "arreglos-funcionales",
    "previousSlugs": [
      "arrays"
    ],
    "title": "Arreglos y programación declarativa",
    "description": "Arreglos y programación declarativa",
    "orderIndex": 4
  },
  "lessons": [
    {
      "title": "Arreglos básicos, inmutabilidad práctica y copias superficiales",
      "previousTitles": [
        "Crear y consultar un arreglo",
        "Bloques de Memoria",
        "Recorrer un arreglo con forEach",
        "Iteración de Arreglos"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 150,
      "content": {
        "context": "Cuando dos vistas o reglas comparten una lista de tareas o ítems de carrito, mutar directamente el arreglo recibido genera efectos secundarios difíciles de rastrear; copiar primero mantiene predecible el estado original.",
        "theory": "Un **arreglo** (`Array`) almacena elementos ordenados accesibles por un índice entero que comienza en `0`. Para leer el último elemento sin escribir `arr[arr.length - 1]`, JavaScript moderno ofrece **`.at(-1)`** (los índices negativos cuentan desde el final).\n\nMuchos métodos clásicos **mutan el arreglo original** en su lugar:\n- `.push(x)` / `.pop()` añaden o quitan al final.\n- `.unshift(x)` / `.shift()` añaden o quitan al inicio.\n- `.splice(indice, borrar, ...nuevos)` inserta o elimina elementos modificando el arreglo original.\n\nEn programación declarativa preferimos **no mutar las entradas**. Para crear un nuevo arreglo sin alterar el original:\n- **Copia superficial (*shallow copy*)**: `const copia = [...original];` o `original.slice()`.\n- **Agregar sin mutar**: `const ampliado = [...original, \"nuevo\"];`.\n- **Extraer subrango sin mutar**: `original.slice(1, 3)` devuelve un nuevo arreglo con los índices `1` y `2` sin tocar `original`.\n\nNota importante: una copia superficial crea un arreglo nuevo de nivel superior, pero si sus elementos son objetos, ambos arreglos siguen apuntando a los mismos objetos internos.",
        "comparison": "- **Confundir `.slice()` con `.splice()`**: `.slice()` **no muta** y devuelve una porción; `.splice()` **sí muta** el arreglo original y devuelve los elementos eliminados.\n- **Asignar `const b = a` creyendo que copia**: `b` y `a` apuntan al mismo arreglo en memoria; hacer `b.push(9)` también cambia `a`. Usa `[...a]`.\n- **Leer `arr[-1]` directamente**: los corchetes `[-1]` buscan la propiedad literal `\"-1\"` (`undefined`); usa `arr.at(-1)`.",
        "instructions": "Dado `versiones = [\"v1\", \"v2\", \"v3\", \"v4\"]`, imprime el primer elemento y el último (usando `.at(-1)`) separados por `\" -> \"`.",
        "initialCode": "const versiones = [\"v1\", \"v2\", \"v3\", \"v4\"];\n// Imprime \"v1 -> v4\" usando .at(-1)",
        "expectedOutput": "v1 -> v4",
        "examples": [
          {
            "id": "js-u4-l1-example-1",
            "title": "Lectura con `.at()` y copia sin mutar con spread",
            "explanation": "**Ejemplo 1 (`js-u4-l1-example-1`) — Lectura con `.at()` y copia sin mutar con spread**\nAñadimos un elemento en una copia y comprobamos que el arreglo original conserva su longitud.",
            "code": "const base = [\"rojo\", \"verde\"];\nconst paleta = [...base, \"azul\"];\n\nconsole.log(\"Original:\", base.length, \"Último nuevo:\", paleta.at(-1));\nconsole.log(paleta.join(\" | \"));",
            "expectedOutput": "Original: 2 Último nuevo: azul\nrojo | verde | azul"
          },
          {
            "id": "js-u4-l1-example-2",
            "title": "`.slice()` no destructivo frente a actualización por índice",
            "explanation": "**Ejemplo 2 (`js-u4-l1-example-2`) — `.slice()` no destructivo frente a actualización por índice**\nExtraemos una ventana de elementos sin alterar el arreglo fuente.",
            "code": "const cola = [\"t1\", \"t2\", \"t3\", \"t4\"];\nconst siguientes = cola.slice(1, 3);\n\nconsole.log(\"Ventana:\", siguientes.join(\",\"));\nconsole.log(\"Cola intacta:\", cola.length);",
            "expectedOutput": "Ventana: t2,t3\nCola intacta: 4"
          }
        ],
        "exercises": [
          {
            "id": "js-u4-l1-ex1",
            "title": "Consultar extremos con `.at()`",
            "prompt": "Dado `versiones = [\"v1\", \"v2\", \"v3\", \"v4\"]`, imprime el primer elemento y el último (usando `.at(-1)`) separados por `\" -> \"`.",
            "hint": "`console.log(`${versiones[0]} -> ${versiones.at(-1)}`);`.",
            "initialCode": "const versiones = [\"v1\", \"v2\", \"v3\", \"v4\"];\n// Imprime \"v1 -> v4\" usando .at(-1)",
            "expectedOutput": "v1 -> v4",
            "referenceSolution": "const versiones=[\"v1\",\"v2\",\"v3\",\"v4\"];console.log(`${versiones[0]} -> ${versiones.at(-1)}`);",
            "mustContain": [
              ".at(-1)"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u4-l1-ex2",
            "title": "Agregar elementos sin mutar el original",
            "prompt": "Crea `function agregarPaso(lista, paso)` que devuelva un **nuevo** arreglo con `paso` al final sin modificar `lista`. Pruébala con `const inicial = [\"abrir\", \"leer\"];`, guarda el retorno en `completa` e imprime `inicial.length` y `completa.join(\"-\")` en dos líneas.",
            "hint": "`return [...lista, paso];`.",
            "initialCode": "function agregarPaso(lista, paso) {\n  // Devuelve una copia con paso añadido al final\n}\n\nconst inicial = [\"abrir\", \"leer\"];\nconst completa = agregarPaso(inicial, \"cerrar\");\nconsole.log(inicial.length);\nconsole.log(completa.join(\"-\"));",
            "expectedOutput": "2\nabrir-leer-cerrar",
            "referenceSolution": "function agregarPaso(lista, paso) {\nreturn [...lista, paso];\n}\n\nconst inicial = [\"abrir\", \"leer\"];\nconst completa = agregarPaso(inicial, \"cerrar\");\nconsole.log(inicial.length);\nconsole.log(completa.join(\"-\"));",
            "mustContain": [
              "..."
            ],
            "mustNotContain": [
              ".push("
            ]
          },
          {
            "id": "js-u4-l1-ex3",
            "title": "Corregir mutación accidental por referencia y `.splice()`",
            "prompt": "El código intenta obtener los dos elementos centrales en `resumen` sin dañar `dias`, pero terminó modificando `dias`. Corrígelo usando `.slice()` para imprimir `mar,mie` y `5`.",
            "hint": "Usa `const resumen = dias.slice(1, 3);` directamente sobre `dias` (recuerda que el segundo argumento de `.slice` es el índice final exclusivo).",
            "initialCode": "const dias = [\"lun\", \"mar\", \"mie\", \"jue\", \"vie\"];\nconst copia = dias;\nconst resumen = copia.splice(1, 2);\nconsole.log(resumen.join(\",\"));\nconsole.log(dias.length);",
            "expectedOutput": "mar,mie\n5",
            "referenceSolution": "const dias=[\"lun\",\"mar\",\"mie\",\"jue\",\"vie\"];const resumen=dias.slice(1,3);console.log(resumen.join(\",\"));console.log(dias.length);",
            "mustContain": [
              ".slice("
            ],
            "mustNotContain": [
              ".splice("
            ]
          },
          {
            "id": "js-u4-l1-ex4",
            "title": "Eliminar por índice de forma inmutable",
            "prompt": "Implementa `quitarIndice(arr, idx)` que retorne un nuevo arreglo sin el elemento en `idx`, combinando `arr.slice(0, idx)` y `arr.slice(idx + 1)` con spread. Pruébala quitando el índice `1` de `[\"uno\", \"dos\", \"tres\", \"cuatro\"]` e imprime tanto el arreglo original como el nuevo separados por `\" | \"`.",
            "hint": "`return [...arr.slice(0, idx), ...arr.slice(idx + 1)];`.",
            "initialCode": "function quitarIndice(arr, idx) {\n  // Combina dos slice con spread sin mutar arr\n}\n\nconst original = [\"uno\", \"dos\", \"tres\", \"cuatro\"];\nconst sinSegundo = quitarIndice(original, 1);\nconsole.log(original.join(\",\"), \"|\", sinSegundo.join(\",\"));",
            "expectedOutput": "uno,dos,tres,cuatro | uno,tres,cuatro",
            "referenceSolution": "function quitarIndice(arr, idx) {\nreturn [...arr.slice(0, idx), ...arr.slice(idx + 1)];\n}\n\nconst original = [\"uno\", \"dos\", \"tres\", \"cuatro\"];\nconst sinSegundo = quitarIndice(original, 1);\nconsole.log(original.join(\",\"), \"|\", sinSegundo.join(\",\"));",
            "mustContain": [
              ".slice(",
              "..."
            ],
            "mustNotContain": [
              ".splice("
            ]
          }
        ]
      }
    },
    {
      "title": "Transformación y filtrado: `map()` y `filter()` en pipelines limpios",
      "previousTitles": [
        "Transformar elementos con map",
        "Mapear la Red",
        "Seleccionar elementos con filter",
        "Filtrar el Ruido"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "En el procesamiento de listas de usuarios, facturas o productos de catálogo, casi siempre necesitas primero descartar registros inactivos (`.filter()`) y luego proyectar solo el campo o cálculo que necesita la interfaz o el reporte (`.map()`).",
        "theory": "Los métodos funcionales de transformación más importantes de `Array` comparten tres propiedades: **no mutan** el arreglo original, reciben un **callback** `(elemento, indice, arreglo)` y devuelven un **arreglo nuevo**.\n- **`.map(fn)`**: aplica `fn` a cada elemento y construye un arreglo de **exactamente la misma longitud** con los valores retornados. Sirve para transformar o extraer campos (`usuarios.map(u => u.nombre)`).\n- **`.filter(predicado)`**: evalúa `predicado` para cada elemento y conserva en el arreglo resultante únicamente aquellos donde el retorno sea *truthy*. Su longitud puede ser igual o menor que la del original.\n\nAl encadenarlos (**pipeline**): `datos.filter(...).map(...)`, **filtra primero y transforma después** cuando sea posible, así evitas ejecutar transformaciones costosas sobre elementos que luego vas a descartar.",
        "comparison": "- **Usar `.map()` esperando filtrar elementos**: si olvidas un `return` en una rama dentro de `.map()`, obtendrás `[2, undefined, 6]` en lugar de eliminar elementos; usa `.filter()` para descartar.\n- **Usar `.forEach()` cuando buscas un arreglo nuevo**: `.forEach()` siempre devuelve `undefined`; si necesitas un arreglo transformado, usa `.map()`.\n- **Olvidar el `return` dentro de llaves `{ ... }`**: `arr.map(x => { x * 2 })` genera un arreglo lleno de `undefined`.",
        "instructions": "Dado `precios = [10, 20, 50]`, usa `.map()` para multiplicarlos por `1.1` (es decir, `Math.round(p * 1.1)` para enteros exactos) e imprime los valores unidos por `\"-\"`.",
        "initialCode": "const precios = [10, 20, 50];\n// Transforma con .map() e imprime \"11-22-55\"",
        "expectedOutput": "11-22-55",
        "examples": [
          {
            "id": "js-u4-l2-example-1",
            "title": "Transformación pura con `.map()` usando elemento e índice",
            "explanation": "**Ejemplo 1 (`js-u4-l2-example-1`) — Transformación pura con `.map()` usando elemento e índice**\nNumeramos dinámicamente una lista de pasos usando el segundo parámetro del callback.",
            "code": "const pasos = [\"instalar\", \"probar\", \"desplegar\"];\nconst numerados = pasos.map((paso, idx) => `${idx + 1}. ${paso}`);\n\nconsole.log(numerados.join(\" | \"));",
            "expectedOutput": "1. instalar | 2. probar | 3. desplegar"
          },
          {
            "id": "js-u4-l2-example-2",
            "title": "Pipeline `.filter()` seguido de `.map()`",
            "explanation": "**Ejemplo 2 (`js-u4-l2-example-2`) — Pipeline `.filter()` seguido de `.map()`**\nFiltramos pedidos pagados y calculamos su total con envío antes de formatearlos.",
            "code": "const pedidos = [\n  { id: 1, total: 40, pagado: true },\n  { id: 2, total: 90, pagado: false },\n  { id: 3, total: 25, pagado: true },\n];\n\nconst resumen = pedidos\n  .filter(p => p.pagado)\n  .map(p => `#${p.id}:${p.total + 5}`);\n\nconsole.log(resumen.join(\" \"));",
            "expectedOutput": "#1:45 #3:30"
          }
        ],
        "exercises": [
          {
            "id": "js-u4-l2-ex1",
            "title": "Aplicar IVA con `.map()`",
            "prompt": "Dado `precios = [10, 20, 50]`, usa `.map()` para multiplicarlos por `1.1` (es decir, `Math.round(p * 1.1)` para enteros exactos) e imprime los valores unidos por `\"-\"`.",
            "hint": "`const conIva = precios.map(p => Math.round(p * 1.1));`.",
            "initialCode": "const precios = [10, 20, 50];\n// Transforma con .map() e imprime \"11-22-55\"",
            "expectedOutput": "11-22-55",
            "referenceSolution": "const precios=[10,20,50];const conIva=precios.map(p=>Math.round(p*1.1));console.log(conIva.join(\"-\"));",
            "mustContain": [
              ".map("
            ],
            "mustNotContain": [
              "for"
            ]
          },
          {
            "id": "js-u4-l2-ex2",
            "title": "Seleccionar alertas críticas con `.filter()`",
            "prompt": "Filtra `servidores` para conservar solo aquellos donde `activo === true` y `cpu >= 80`. Imprime cuántos servidores cumplen esa condición (`.length`).",
            "hint": "`servidores.filter(s => s.activo && s.cpu >= 80).length`.",
            "initialCode": "const servidores = [\n  { nombre: \"api-1\", activo: true, cpu: 85 },\n  { nombre: \"api-2\", activo: false, cpu: 92 },\n  { nombre: \"db-1\", activo: true, cpu: 60 },\n  { nombre: \"cache-1\", activo: true, cpu: 88 },\n];\n// Filtra e imprime la cantidad resultante",
            "expectedOutput": "2",
            "referenceSolution": "const servidores=[{nombre:\"api-1\",activo:true,cpu:85},{nombre:\"api-2\",activo:false,cpu:92},{nombre:\"db-1\",activo:true,cpu:60},{nombre:\"cache-1\",activo:true,cpu:88}];console.log(servidores.filter(s=>s.activo&&s.cpu>=80).length);",
            "mustContain": [
              ".filter("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u4-l2-ex3",
            "title": "Reparar `.map()` que dejaba `undefined` en lugar de filtrar",
            "prompt": "El código pretendía tomar solo las palabras de 4 o más letras y pasarlas a mayúsculas, pero imprime comas vacías por los `undefined`. Refactoriza usando `.filter()` y `.map()` para obtener `NODE,RUST`.",
            "hint": "Primero `langs.filter(l => l.length >= 4)` y encadena `.map(l => l.toUpperCase())`.",
            "initialCode": "const langs = [\"js\", \"node\", \"c\", \"rust\"];\nconst salida = langs.map(l => {\n  if (l.length >= 4) return l.toUpperCase();\n});\nconsole.log(salida.join(\",\"));",
            "expectedOutput": "NODE,RUST",
            "referenceSolution": "const langs=[\"js\",\"node\",\"c\",\"rust\"];const salida=langs.filter(l=>l.length>=4).map(l=>l.toUpperCase());console.log(salida.join(\",\"));",
            "mustContain": [
              ".filter(",
              ".map("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u4-l2-ex4",
            "title": "Pipeline de nombres limpios y aprobados",
            "prompt": "Dado `alumnos`, filtra quienes tengan `nota >= 70` y transforma cada uno en una cadena con el nombre limpio (`.trim()`) seguido de su nota entre paréntesis, por ejemplo `\"Ana (85)\"`. Imprime los resultados separados por `\" | \"`.",
            "hint": "`.filter(a => a.nota >= 70).map(a => \\`${a.nombre.trim()} (${a.nota})\\`)`.",
            "initialCode": "const alumnos = [\n  { nombre: \"  Ana \", nota: 85 },\n  { nombre: \" Beto\", nota: 64 },\n  { nombre: \"Carla  \", nota: 92 },\n];\n// Filtra aprobados y mapea a \"Nombre (nota)\"",
            "expectedOutput": "Ana (85) | Carla (92)",
            "referenceSolution": "const alumnos=[{nombre:\"  Ana \",nota:85},{nombre:\" Beto\",nota:64},{nombre:\"Carla  \",nota:92}];const salida=alumnos.filter(a=>a.nota>=70).map(a=>`${a.nombre.trim()} (${a.nota})`);console.log(salida.join(\" | \"));",
            "mustContain": [
              ".filter(",
              ".map(",
              ".trim()"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Búsqueda y validación: `find()`, `findIndex()`, `some()`, `every()` e `includes()`",
      "previousTitles": [],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "Antes de procesar un envío necesitas validar si **todos** los productos tienen stock (`.every()`), si **algún** artículo requiere refrigeración (`.some()`), localizar el primer cupón aplicable (`.find()`) o comprobar si un rol está en la lista permitida (`.includes()`).",
        "theory": "No siempre quieres construir un nuevo arreglo con `.filter()`. Estos cinco métodos especializados responden preguntas concretas y **se detienen en cuanto encuentran la respuesta** (cortocircuito):\n- **`.includes(valor)`**: comprueba si un valor primitivo existe en el arreglo (`true`/`false`), sin necesidad de callback.\n- **`.find(predicado)`**: devuelve el **primer elemento** que cumple el predicado, o **`undefined`** si ninguno coincide.\n- **`.findIndex(predicado)`**: devuelve el **índice** del primer elemento coincidente, o **`-1`** si no existe.\n- **`.some(predicado)`**: devuelve `true` si **al menos un** elemento cumple la condición (en un arreglo vacío devuelve `false`).\n- **`.every(predicado)`**: devuelve `true` si **todos** los elementos cumplen la condición (en un arreglo vacío devuelve `true` por vacuidad).",
        "comparison": "- **Usar `.filter(p)[0]` en lugar de `.find(p)`**: `.filter()` recorre el arreglo completo innecesariamente, mientras `.find()` se detiene en la primera coincidencia.\n- **Olvidar que `.find()` puede devolver `undefined`**: acceder directo a `usuario.find(...).nombre` lanza `TypeError` si no hay coincidencia; combínalo con `?.` y `??`.\n- **Tratar `-1` de `.findIndex()` como *falsy***: en JavaScript `-1` es **truthy**. Siempre valida `idx !== -1` (o `idx >= 0`), nunca `if (idx)`.",
        "instructions": "Dado `permitidos = [\"GET\", \"POST\"]` y `tiempos = [12, 18, 25]`, imprime si `\"POST\"` está en `permitidos` y si todos los `tiempos` son menores que `30` (separados por espacio).",
        "initialCode": "const permitidos = [\"GET\", \"POST\"];\nconst tiempos = [12, 18, 25];\n// Imprime el resultado de .includes() y .every()",
        "expectedOutput": "true true",
        "examples": [
          {
            "id": "js-u4-l3-example-1",
            "title": "Búsqueda segura con `.find()`, `?.` y `.findIndex()`",
            "explanation": "**Ejemplo 1 (`js-u4-l3-example-1`) — Búsqueda segura con `.find()`, `?.` y `.findIndex()`**\nBuscamos un elemento existente y uno ausente manejando `undefined` y `-1` de forma segura.",
            "code": "const tareas = [\n  { id: 10, nombre: \"Diseñar\" },\n  { id: 20, nombre: \"Codificar\" },\n];\n\nconst t20 = tareas.find(t => t.id === 20);\nconst t99Nombre = tareas.find(t => t.id === 99)?.nombre ?? \"No encontrada\";\nconst pos99 = tareas.findIndex(t => t.id === 99);\n\nconsole.log(t20.nombre, \"|\", t99Nombre, \"|\", pos99);",
            "expectedOutput": "Codificar | No encontrada | -1"
          },
          {
            "id": "js-u4-l3-example-2",
            "title": "Validación colectiva con `.some()`, `.every()` e `.includes()`",
            "explanation": "**Ejemplo 2 (`js-u4-l3-example-2`) — Validación colectiva con `.some()`, `.every()` e `.includes()`**\nVerificamos permisos y reglas de carrito con respuestas booleanas directas.",
            "code": "const roles = [\"lector\", \"editor\"];\nconst carrito = [\n  { nombre: \"Monitor\", stock: 4, fragil: true },\n  { nombre: \"Cable\", stock: 12, fragil: false },\n];\n\nconst puedeEditar = roles.includes(\"editor\");\nconst todoConStock = carrito.every(item => item.stock > 0);\nconst hayFragil = carrito.some(item => item.fragil);\n\nconsole.log(puedeEditar, todoConStock, hayFragil);",
            "expectedOutput": "true true true"
          }
        ],
        "exercises": [
          {
            "id": "js-u4-l3-ex1",
            "title": "Verificar membresía y todo positivo",
            "prompt": "Dado `permitidos = [\"GET\", \"POST\"]` y `tiempos = [12, 18, 25]`, imprime si `\"POST\"` está en `permitidos` y si todos los `tiempos` son menores que `30` (separados por espacio).",
            "hint": "`console.log(permitidos.includes(\"POST\"), tiempos.every(t => t < 30));`.",
            "initialCode": "const permitidos = [\"GET\", \"POST\"];\nconst tiempos = [12, 18, 25];\n// Imprime el resultado de .includes() y .every()",
            "expectedOutput": "true true",
            "referenceSolution": "const permitidos = [\"GET\", \"POST\"];\nconst tiempos = [12, 18, 25];\nconsole.log(permitidos.includes(\"POST\"), tiempos.every(t => t < 30));",
            "mustContain": [
              ".includes(",
              ".every("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u4-l3-ex2",
            "title": "Localizar primer error con `.find()` y alerta con `.some()`",
            "prompt": "En `registros`, verifica con `.some()` si existe algún elemento con `nivel === \"ERROR\"`, y obtén con `.find()` el campo `mensaje` de ese primer error. Imprime `${hayError}: ${primerMensaje}`.",
            "hint": "`const hayError = registros.some(r => r.nivel === \"ERROR\");` y `const primer = registros.find(r => r.nivel === \"ERROR\");`.",
            "initialCode": "const registros = [\n  { nivel: \"INFO\", mensaje: \"Inicio\" },\n  { nivel: \"ERROR\", mensaje: \"Puerto ocupado\" },\n  { nivel: \"ERROR\", mensaje: \"Tiempo agotado\" },\n];\n// Usa .some() y .find() para imprimir \"true: Puerto ocupado\"",
            "expectedOutput": "true: Puerto ocupado",
            "referenceSolution": "const registros=[{nivel:\"INFO\",mensaje:\"Inicio\"},{nivel:\"ERROR\",mensaje:\"Puerto ocupado\"},{nivel:\"ERROR\",mensaje:\"Tiempo agotado\"}];const hayError=registros.some(r=>r.nivel===\"ERROR\");const primer=registros.find(r=>r.nivel===\"ERROR\");console.log(`${hayError}: ${primer.mensaje}`);",
            "mustContain": [
              ".some(",
              ".find("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u4-l3-ex3",
            "title": "Reparar validación de `-1` y `undefined` en búsquedas fallidas",
            "prompt": "El código falla porque trata `-1` como falso (`if (!idx)` es `false` cuando `idx === -1`) y lee `.precio` sobre `undefined`. Corrígelo usando `idx === -1` y `?.` + `??` para imprimir `Sin índice | 0`.",
            "hint": "Cambia la condición a `idx !== -1` (o `idx >= 0`) y usa `catalogo.find(...)?.precio ?? 0`.",
            "initialCode": "const catalogo = [{ codigo: \"A1\", precio: 50 }];\nconst idx = catalogo.findIndex(p => p.codigo === \"Z9\");\nconst etiquetaIdx = idx ? `Pos ${idx}` : \"Sin índice\";\nconst precio = catalogo.find(p => p.codigo === \"Z9\").precio;\nconsole.log(`${etiquetaIdx} | ${precio}`);",
            "expectedOutput": "Sin índice | 0",
            "referenceSolution": "const catalogo=[{codigo:\"A1\",precio:50}];const idx=catalogo.findIndex(p=>p.codigo===\"Z9\");const etiquetaIdx=idx!==-1?`Pos ${idx}`:\"Sin \\u00edndice\";const precio=catalogo.find(p=>p.codigo===\"Z9\")?.precio??0;console.log(`${etiquetaIdx} | ${precio}`);",
            "mustContain": [
              ".findIndex(",
              ".find(",
              "?.",
              "??"
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u4-l3-ex4",
            "title": "Validador integral de lote de producción",
            "prompt": "Para `lote` y `estadosValidos = [\"ok\", \"revisar\"]`: comprueba con `.every()` si todos tienen `estado` dentro de `estadosValidos` (`.includes()`), con `.some()` si alguno requiere `\"revisar\"`, y con `.findIndex()` la posición del primero en `\"revisar\"`. Imprime `Válidos: true | Revisar: true (idx 1)`.",
            "hint": "`lote.every(item => estadosValidos.includes(item.estado))` combina `.every()` e `.includes()`.",
            "initialCode": "const estadosValidos = [\"ok\", \"revisar\"];\nconst lote = [\n  { id: 1, estado: \"ok\" },\n  { id: 2, estado: \"revisar\" },\n  { id: 3, estado: \"ok\" },\n];\n// Calcula todosValidos, hayRevision e idxRevision e imprime el resumen",
            "expectedOutput": "Válidos: true | Revisar: true (idx 1)",
            "referenceSolution": "const estadosValidos=[\"ok\",\"revisar\"];const lote=[{id:1,estado:\"ok\"},{id:2,estado:\"revisar\"},{id:3,estado:\"ok\"}];const todosValidos=lote.every(item=>estadosValidos.includes(item.estado));const hayRevision=lote.some(item=>item.estado===\"revisar\");const idxRevision=lote.findIndex(item=>item.estado===\"revisar\");console.log(`V\\u00e1lidos: ${todosValidos} | Revisar: ${hayRevision} (idx ${idxRevision})`);",
            "mustContain": [
              ".every(",
              ".includes(",
              ".some(",
              ".findIndex("
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Reducción y aplanamiento: `reduce()`, `flat()`, `flatMap()` y ordenamiento seguro",
      "previousTitles": [
        "Acumular valores con reduce",
        "Reducir la Carga Útil",
        "Ordenar números con sort",
        "Anomalía de Ordenamiento de Arreglos"
      ],
      type: LessonType.EXERCISE_GUIDED,
      "xpReward": 200,
      "content": {
        "context": "Generar el total de una factura, contar cuántas veces aparece cada etiqueta, reunir todas las etiquetas de múltiples artículos en una sola lista y presentar un ranking de puntajes sin alterar el orden original de entrada.",
        "theory": "1. **`.reduce((acumulador, elemento) => nuevoAcumulador, valorInicial)`**: recorre el arreglo actualizando `acumulador` paso a paso hasta retornar un solo valor final. Proporcionar **siempre `valorInicial`** (como `0`, `[]` o `{}`) evita errores en arreglos vacíos y deja claro el tipo de salida.\n2. **`.flat(profundidad = 1)`**: aplana un arreglo de arreglos en un único nivel (`[[1, 2], [3]].flat()` → `[1, 2, 3]`).\n3. **`.flatMap(fn)`**: equivale a ejecutar `.map(fn)` seguido de `.flat(1)` en una sola pasada eficiente; ideal cuando cada elemento produce cero, uno o varios resultados.\n4. **Ordenamiento seguro**: el clásico `.sort()` **muta** el arreglo original y además convierte los elementos a texto al comparar si no pasas un comparador (`[10, 2].sort()` produce `[10, 2]` porque `\"10\" < \"2\"`). Para ordenar números correctamente y **sin mutar**:\n   - Usa **`arr.toSorted((a, b) => a - b)`** (disponible nativamente en Node 20), o `[...arr].sort((a, b) => a - b)`.\n   - Para texto sensible al idioma, usa `(a, b) => a.localeCompare(b)`.",
        "comparison": "- **Olvidar `return` en `.reduce()`**: si en una iteración no retornas el acumulador, en la siguiente vuelta `acc` vale `undefined` y produce `NaN` o `TypeError`.\n- **Usar `.sort()` sin comparador en números**: `[100, 20, 3].sort()` ordena alfabéticamente como `[100, 20, 3]`. Pasa `(a, b) => a - b` para ascendente o `(a, b) => b - a` para descendente.\n- **Llamar `.sort()` directo sobre una entrada compartida**: muta el arreglo original; prefiere `.toSorted(...)`.",
        "instructions": "Dado `minutos = [12, 18, 25, 5]`, usa `.reduce()` con valor inicial `0` para calcular la suma total e imprímela.",
        "initialCode": "const minutos = [12, 18, 25, 5];\n// Suma con .reduce() e imprime 60",
        "expectedOutput": "60",
        "examples": [
          {
            "id": "js-u4-l4-example-1",
            "title": "`.reduce()` numérico y agrupación en objeto",
            "explanation": "**Ejemplo 1 (`js-u4-l4-example-1`) — `.reduce()` numérico y agrupación en objeto**\nCalculamos un total ponderado y contamos frecuencias en una sola pasada cada uno.",
            "code": "const carrito = [\n  { nombre: \"Libro\", precio: 15, cant: 2 },\n  { nombre: \"Lápiz\", precio: 3, cant: 4 },\n];\n\nconst total = carrito.reduce((acc, item) => acc + item.precio * item.cant, 0);\nconst conteoPorTipo = [\"ok\", \"err\", \"ok\", \"ok\"].reduce((acc, estado) => {\n  acc[estado] = (acc[estado] ?? 0) + 1;\n  return acc;\n}, {});\n\nconsole.log(`Total: ${total} | ok=${conteoPorTipo.ok}, err=${conteoPorTipo.err}`);",
            "expectedOutput": "Total: 42 | ok=3, err=1"
          },
          {
            "id": "js-u4-l4-example-2",
            "title": "`.flatMap()` y `.toSorted()` inmutable",
            "explanation": "**Ejemplo 2 (`js-u4-l4-example-2`) — `.flatMap()` y `.toSorted()` inmutable**\nAplanamos etiquetas de varios cursos y ordenamos puntajes sin mutar el arreglo original.",
            "code": "const cursos = [\n  { nombre: \"JS\", tags: [\"web\", \"node\"] },\n  { nombre: \"SQL\", tags: [\"datos\"] },\n];\nconst todasTags = cursos.flatMap(c => c.tags);\n\nconst puntajes = [100, 9, 42];\nconst ordenados = puntajes.toSorted((a, b) => a - b);\n\nconsole.log(todasTags.join(\",\"));\nconsole.log(\"Original:\", puntajes.join(\"-\"), \"| Ordenado:\", ordenados.join(\"-\"));",
            "expectedOutput": "web,node,datos\nOriginal: 100-9-42 | Ordenado: 9-42-100"
          }
        ],
        "exercises": [
          {
            "id": "js-u4-l4-ex1",
            "title": "Sumar duración total con `.reduce()`",
            "prompt": "Dado `minutos = [12, 18, 25, 5]`, usa `.reduce()` con valor inicial `0` para calcular la suma total e imprímela.",
            "hint": "`const total = minutos.reduce((acc, m) => acc + m, 0);`.",
            "initialCode": "const minutos = [12, 18, 25, 5];\n// Suma con .reduce() e imprime 60",
            "expectedOutput": "60",
            "referenceSolution": "const minutos=[12,18,25,5];const total=minutos.reduce((acc,m)=>acc+m,0);console.log(total);",
            "mustContain": [
              ".reduce("
            ],
            "mustNotContain": [
              "for"
            ]
          },
          {
            "id": "js-u4-l4-ex2",
            "title": "Aplanar etiquetas con `.flatMap()`",
            "prompt": "Tienes un arreglo de artículos, cada uno con `etiquetas`. Usa `.flatMap()` para obtener una sola lista plana con todas las etiquetas e imprímelas unidas por `\" | \"`.",
            "hint": "`articulos.flatMap(a => a.etiquetas).join(\" | \")`.",
            "initialCode": "const articulos = [\n  { titulo: \"A\", etiquetas: [\"js\", \"es2022\"] },\n  { titulo: \"B\", etiquetas: [\"node\"] },\n  { titulo: \"C\", etiquetas: [\"async\", \"promesas\"] },\n];\n// Usa .flatMap() e imprime \"js | es2022 | node | async | promesas\"",
            "expectedOutput": "js | es2022 | node | async | promesas",
            "referenceSolution": "const articulos=[{titulo:\"A\",etiquetas:[\"js\",\"es2022\"]},{titulo:\"B\",etiquetas:[\"node\"]},{titulo:\"C\",etiquetas:[\"async\",\"promesas\"]}];console.log(articulos.flatMap(a=>a.etiquetas).join(\" | \"));",
            "mustContain": [
              ".flatMap("
            ],
            "mustNotContain": []
          },
          {
            "id": "js-u4-l4-ex3",
            "title": "Reparar `.sort()` lexicográfico y mutación de entrada",
            "prompt": "El código imprime `100,25,8` en ambos arreglos porque `.sort()` ordena alfabéticamente y muta `tiempos`. Corrígelo usando `.toSorted()` con comparador numérico ascendente para mostrar `Original: 25,8,100 | Ordenado: 8,25,100`.",
            "hint": "Cambia `.sort()` por `.toSorted((a, b) => a - b)`.",
            "initialCode": "const tiempos = [25, 8, 100];\nconst ordenados = tiempos.sort();\nconsole.log(`Original: ${tiempos.join(\",\")} | Ordenado: ${ordenados.join(\",\")}`);",
            "expectedOutput": "Original: 25,8,100 | Ordenado: 8,25,100",
            "referenceSolution": "const tiempos=[25,8,100];const ordenados=tiempos.toSorted((a,b)=>a-b);console.log(`Original: ${tiempos.join(\",\")} | Ordenado: ${ordenados.join(\",\")}`);",
            "mustContain": [
              ".toSorted("
            ],
            "mustNotContain": [
              ".sort("
            ]
          },
          {
            "id": "js-u4-l4-ex4",
            "title": "Resumen estadístico de puntuaciones",
            "prompt": "Tienes `rondas = [[10, 40], [5, 25]]`. Aplana las rondas con `.flat()`, ordénalas de mayor a menor sin mutar usando `.toSorted((a, b) => b - a)`, y suma todas con `.reduce()`. Imprime `Top: 40 | Suma: 80`.",
            "hint": "`const planas = rondas.flat(); const desc = planas.toSorted((a, b) => b - a); const suma = planas.reduce((acc, n) => acc + n, 0);`.",
            "initialCode": "const rondas = [[10, 40], [5, 25]];\n// Aplana con .flat(), ordena descendente con .toSorted() y suma con .reduce()",
            "expectedOutput": "Top: 40 | Suma: 80",
            "referenceSolution": "const rondas=[[10,40],[5,25]];const planas=rondas.flat();const desc=planas.toSorted((a,b)=>b-a);const suma=planas.reduce((acc,n)=>acc+n,0);console.log(`Top: ${desc[0]} | Suma: ${suma}`);",
            "mustContain": [
              ".flat(",
              ".toSorted(",
              ".reduce("
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluaci?n U4",
    "description": "Examen de unidad 4",
    "passingScore": 70,
    "xpReward": 250,
    "theoryQuestions": [
      {
        "id": "js-u4-q1",
        "prompt": "¿Cuál de estas operaciones **no muta** el arreglo `lista`?",
        "options": [
          "`lista.splice(1, 2)`",
          "`lista.sort()`",
          "`lista.slice(1, 3)`",
          "`lista.push(\"nuevo\")`"
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u4-q2",
        "prompt": "¿Qué ocurre si ejecutas `[1, 2, 3].map(n => { if (n > 1) return n * 10; })`?",
        "options": [
          "Devuelve `[20, 30]`.",
          "Devuelve `[undefined, 20, 30]` porque `.map()` siempre conserva la misma longitud.",
          "Lanza `TypeError`.",
          "Devuelve `[1, 20, 30]`."
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u4-q3",
        "prompt": "¿Qué devuelven `.find()` y `.findIndex()` respectivamente cuando ningún elemento cumple el predicado?",
        "options": [
          "`null` y `0`",
          "`false` y `-1`",
          "`undefined` y `-1`",
          "`[]` y `undefined`"
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u4-q4",
        "prompt": "En `[4, 8, 12]`, ¿qué producen `arr.every(n => n > 5)` y `arr.some(n => n > 10)`?",
        "options": [
          "`false` y `true`",
          "`true` y `true`",
          "`false` y `false`",
          "`true` y `false`"
        ],
        "correctIndex": 0,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u4-q5",
        "prompt": "¿Para qué sirve el segundo argumento de `arr.reduce(fn, valorInicial)`?",
        "options": [
          "Indica el índice desde donde empezar a contar.",
          "Define el número máximo de iteraciones.",
          "Fija el valor inicial del acumulador y evita errores si el arreglo está vacío.",
          "Ordena el arreglo antes de reducirlo."
        ],
        "correctIndex": 2,
        "explanation": "Revisa la regla del lenguaje."
      },
      {
        "id": "js-u4-q6",
        "prompt": "¿Qué resultado produce `[10, 2, 30].toSorted((a, b) => b - a)`?",
        "options": [
          "`[2, 10, 30]` mutando el original.",
          "`[30, 10, 2]` en un arreglo nuevo sin mutar el original.",
          "`[30, 2, 10]` en un arreglo nuevo.",
          "`[\"30\", \"2\", \"10\"]`."
        ],
        "correctIndex": 1,
        "explanation": "Revisa la regla del lenguaje."
      }
    ],
    "practicalTasks": [
      {
        "id": "js-u4-p1",
        "title": "Pipeline de facturación con `.filter()`, `.map()` y `.reduce()`",
        "prompt": "Dado `movimientos`, filtra los de `tipo === \"venta\"`, obtén sus montos con descuento (`monto - 5`) usando `.map()` y súmalos con `.reduce()`. Imprime `Ingreso neto: 95`.",
        "hint": "`.filter(m => m.tipo === \"venta\").map(m => m.monto - 5).reduce((acc, n) => acc + n, 0)`.",
        "initialCode": "const movimientos = [\n  { tipo: \"venta\", monto: 50 },\n  { tipo: \"reembolso\", monto: 20 },\n  { tipo: \"venta\", monto: 55 },\n];\n// Filtra ventas, resta 5 a cada una y suma el total",
        "expectedOutput": "Ingreso neto: 95",
        "referenceSolution": "const movimientos=[{tipo:\"venta\",monto:50},{tipo:\"reembolso\",monto:20},{tipo:\"venta\",monto:55}];const ingreso=movimientos.filter(m=>m.tipo===\"venta\").map(m=>m.monto-5).reduce((acc,n)=>acc+n,0);console.log(`Ingreso neto: ${ingreso}`);",
        "mustContain": [
          ".filter(",
          ".map(",
          ".reduce("
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u4-p2",
        "title": "Validación y búsqueda en catálogo",
        "prompt": "En `items`, comprueba con `.every()` si todos tienen `precio > 0`, busca con `.find()` el ítem con `sku === \"B2\"` y muestra `${todosPositivos} | ${encontrado?.nombre ?? \"N/A\"}`.",
        "hint": "`const encontrado = items.find(i => i.sku === \"B2\");`.",
        "initialCode": "const items = [\n  { sku: \"A1\", nombre: \"Mouse\", precio: 25 },\n  { sku: \"B2\", nombre: \"Teclado\", precio: 60 },\n];\n// Valida con .every() y busca con .find()",
        "expectedOutput": "true | Teclado",
        "referenceSolution": "const items=[{sku:\"A1\",nombre:\"Mouse\",precio:25},{sku:\"B2\",nombre:\"Teclado\",precio:60}];const todosPositivos=items.every(i=>i.precio>0);const encontrado=items.find(i=>i.sku===\"B2\");console.log(`${todosPositivos} | ${encontrado?.nombre??\"N/A\"}`);",
        "mustContain": [
          ".every(",
          ".find("
        ],
        "mustNotContain": []
      },
      {
        "id": "js-u4-p3",
        "title": "Ranking inmutable de puntuaciones anidadas",
        "prompt": "Recibes `salas = [[12, 45], [8, 30]]`. Aplana con `.flat()`, ordena de menor a mayor sin mutar usando `.toSorted((a, b) => a - b)` y extrae el máximo con `.at(-1)`. Imprime `Lista: 8,12,30,45 | Máximo: 45`.",
        "hint": "`const ordenadas = salas.flat().toSorted((a, b) => a - b);`.",
        "initialCode": "const salas = [[12, 45], [8, 30]];\n// Aplana, ordena ascendente sin mutar y obtén el último elemento con .at(-1)",
        "expectedOutput": "Lista: 8,12,30,45 | Máximo: 45",
        "referenceSolution": "const salas=[[12,45],[8,30]];const ordenadas=salas.flat().toSorted((a,b)=>a-b);const maximo=ordenadas.at(-1);console.log(`Lista: ${ordenadas.join(\",\")} | M\\u00e1ximo: ${maximo}`);",
        "mustContain": [
          ".flat(",
          ".toSorted(",
          ".at(-1)"
        ],
        "mustNotContain": [
          ".sort("
        ]
      }
    ]
  }
};
