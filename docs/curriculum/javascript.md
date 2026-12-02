# Curso de JavaScript — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Lenguaje** | JavaScript (`slug`: `javascript`) |
| **Runtime objetivo** | Node.js 20.20 (ECMAScript 2022/2023, modo estricto compatible, sin DOM ni red) |
| **Estructura curricular** | 7 unidades progresivas · 29 lecciones · 58 ejemplos ejecutables · 116 ejercicios prácticos · 7 exámenes de unidad (50 preguntas teóricas y 25 retos prácticos integradores) |
| **XP total estimado** | 5 550 XP en lecciones + 1 800 XP en exámenes de unidad (7 350 XP totales) |
| **Público objetivo** | Estudiantes desde nivel cero absoluto hasta dominio sólido de JavaScript moderno en backend/lógica |
| **Modelo de ejecución** | Sandbox aislado Node 20 (límite 5 s por ejecución en `TemporaryDirectory` de `worker.py`, soporte de `node:fs` sobre rutas relativas, sin paquetes externos ni entrada por `stdin`) |
| **Propósito de evaluación** | Validar dominio práctico y teórico, otorgar XP y desbloquear la siguiente unidad de aprendizaje |

### Visión pedagógica

El curso de JavaScript de CodeNexus adopta una progresión **de lo concreto y observable hacia las abstracciones del lenguaje**, evitando la memorización de trucos históricos de navegador (como `var`, manipulaciones de `document` o coerción implícita opaca) y centrándose desde el día uno en **JavaScript moderno ejecutado en Node.js 20**:

1. **Modelo mental claro antes que magia sintáctica**: cada lección conecta una idea cotidiana (etiquetas de envío, carritos, permisos, colas de tareas) con su representación exacta en memoria, flujo de ejecución y salida verificable por consola.
2. **Inmutabilidad práctica y seguridad por defecto**: se enseña `const` antes que `let`, `===` antes que `==`, métodos no destructivos (`.map()`, `.filter()`, `.toSorted()`, `structuredClone()`) y manejo explícito de valores ausentes (`??`, `?.`).
3. **Práctica escalonada en cuatro niveles reales**: cada lección concluye con cuatro retos distintos dentro de `LessonWorkbench` que avanzan suavemente desde un calentamiento guiado (`1/4`) hasta un mini-integrador autocontenido (`4/4`), complementados con visualizaciones paso a paso (`ConceptVisualizer`) y ejemplos interactivos de lectura (`RunnableExample`).
4. **Cierre por unidad mediante dominio comprobable**: cada unidad finaliza con un examen único teórico-práctico que consolida las lecciones previas y habilita la unidad siguiente al superarse.

---

## 2. Mapa de progresión, desbloqueo y migración

### Reglas de progresión y desbloqueo

- **Acceso inicial**: la lección `U1-L01` (*Tu primer programa en Node*) permanece abierta por defecto, incluso en modo invitado (sin persistencia de XP).
- **Desbloqueo secuencial de lecciones**: una lección `U<N>-L<M>` se desbloquea cuando el estudiante completa correctamente los 4 ejercicios prácticos de la lección inmediatamente anterior.
- **Desbloqueo del examen de unidad**: el examen `Examen de la Unidad <N>` (`/aprender/javascript/examen/<unitSlug>`) se habilita al completar todas las lecciones de esa unidad.
- **Desbloqueo entre unidades**: aprobar el examen de la Unidad `N` otorga su recompensa de XP y desbloquea la primera lección de la Unidad `N + 1`. Los registros históricos de estudiantes provenientes de versiones anteriores del seed conservan su progreso ya desbloqueado.

### Tabla de reconciliación de unidades (`Concept`)

En `backend/prisma/seed.ts`, la clave única en PostgreSQL se construye como `${langData.slug}-${section.concept.slug}`. La tabla siguiente mapea los slugs actuales de `backend/prisma/seeds/javascript.ts` con la nueva arquitectura curricular de 7 unidades para preservar los UUID de `Concept` y `UnitExam`:

| Orden | Slug actual en seed (`Concept.slug`) | Título actual en seed | Slug curricular objetivo | Nuevo título de unidad | Estrategia de migración en seed |
| --- | --- | --- | --- | --- | --- |
| 1 | `basics` (`javascript-basics`) | Primeros pasos con JavaScript | `fundamentos-js` | Fundamentos de JavaScript moderno | Actualizar `title` y `description`; migrar o aliasar `javascript-basics` → `javascript-fundamentos-js` antes del `upsert` para conservar UUID y progreso |
| 2 | `control-flow` (`javascript-control-flow`) | Condiciones y bucles | `control-de-flujo-js` | Control de flujo y operadores modernos | Actualizar `title` y `description`; migrar o aliasar `javascript-control-flow` → `javascript-control-de-flujo-js` |
| 3 | `functions` (`javascript-functions`) | Funciones y alcance | `funciones-y-closures` | Funciones, closures y orden superior | Actualizar `title` y `description`; migrar o aliasar `javascript-functions` → `javascript-funciones-y-closures` |
| 4 | `arrays` (`javascript-arrays`) | Arreglos y colecciones | `arreglos-funcionales` | Arreglos y programación declarativa | Actualizar `title` y `description`; migrar o aliasar `javascript-arrays` → `javascript-arreglos-funcionales` |
| 5 | `objects` (`javascript-objects`) | Objetos y propiedades | `objetos-y-colecciones` | Objetos, desestructuración y colecciones | Actualizar `title` y `description`; migrar o aliasar `javascript-objects` → `javascript-objetos-y-colecciones` |
| 6 | `advanced` (`javascript-advanced`) | Alcance, this y prototipos | `poo-y-clases-js` | `this`, prototipos, clases e iteración avanzada | Actualizar `title` y `description`; migrar o aliasar `javascript-advanced` → `javascript-poo-y-clases-js` |
| 7 | `async` (`javascript-async`) | JavaScript asíncrono | `asincronia-y-promesas` | Asincronía, Promesas y concurrencia en Event Loop | Actualizar `title` y `description`; migrar o aliasar `javascript-async` → `javascript-asincronia-y-promesas` |

### Tabla de reconciliación de lecciones (`previousTitles`)

El seeder `findExistingLesson()` busca primero por `title` y después por `previousTitle` / `previousTitles` dentro de `languageId`, permitiendo reubicar o fusionar lecciones sin romper `UserProgress`:

| Código | Nuevo título | Prerequisito | `previousTitles` para reconciliación en Prisma | Lecciones heredadas absorbidas / archivadas (`isArchived: true`) |
| --- | --- | --- | --- | --- |
| `U1-L01` | Tu primer programa en Node | Ninguno | `["Mostrar un mensaje", "Protocolo de Inicialización"]` | — |
| `U1-L02` | `let`, `const` y alcance de bloque | `U1-L01` | `["Calcular con variables", "Reasignación de Memoria"]` | — |
| `U1-L03` | Primitivos, `typeof` y coerción segura | `U1-L02` | `["Reconocer algunos tipos básicos", "Nodos Primitivos", "Comparar valores", "El Fallo de la Variable", "Reconocer los tipos primitivos", "Cortafuegos de la Matriz Principal"]` | Consolida 3 lecciones de tipos y comparación de U1 |
| `U1-L04` | Template literals y métodos esenciales de `String` | `U1-L03` | `["Insertar valores en un texto", "Interpolación de Cadenas"]` | — |
| `U1-L05` | Expresiones regulares (`RegExp`) para validación y transformación | `U1-L04` | `[]` (lección nueva en U1) | — |
| `U2-L01` | Condicionales `if`/`else if`/`else`, `switch` y operador ternario | `U1-L05` (+ Examen U1) | `["Tomar decisiones con if", "Rutas de Ramificación", "Elegir entre opciones con switch", "El Cuadro de Distribución"]` | Consolida `if` y `switch` en una lección integral |
| `U2-L02` | Truthy/Falsy, corto circuito (`&&`, `||`), nullish coalescing (`??`) y optional chaining (`?.`) | `U2-L01` | `["Combinar condiciones y paridad", "Omisión de Seguridad"]` | Amplía la lógica condicional con operadores modernos |
| `U2-L03` | Bucles clásicos y modernos (`for`, `while`, `for...of`, `break` y `continue`) | `U2-L02` | `["Repetir instrucciones con for", "Ciclos de Bucle", "Repetir mientras una condición sea verdadera", "Evitar el Bucle Infinito", "Salir de un bucle con break", "Cuestionario de Puerta Lógica"]` | Unifica los 3 bucles de la U2 previa |
| `U3-L01` | Declaración, expresión y parámetros por defecto / rest (`...args`) | `U2-L03` (+ Examen U2) | `["Definir y llamar una función", "Subrutinas", "Asignar un valor por defecto a un parámetro", "Parámetros por Defecto"]` | Absorbe la lección de parámetros por defecto |
| `U3-L02` | Arrow functions y retorno implícito | `U3-L01` | `["Escribir una función flecha", "Sintaxis de Flecha", "Devolver un valor desde una función flecha", "Anulación de Subrutina"]` | Unifica las dos lecciones de flecha previas |
| `U3-L03` | Alcance léxico y closures | `U3-L02` | `["Leer una variable del ámbito externo", "Infiltración de Ámbito", "Conservar estado con una clausura", "Clausuras (Closures)", "Usar alcance de bloque en un bucle", "Trampa del Closure"]` | Integra alcance léxico, clausuras y trampa en bucles |
| `U3-L04` | Callbacks y funciones de orden superior | `U3-L03` | `["Resolver un problema con recursión", "Cifrado de Protocolo", "Seguir el orden de ejecución", "Contexto de Ejecución"]` | Reemplaza recursión aislada por HOF y callbacks |
| `U4-L01` | Arreglos básicos, inmutabilidad práctica y copias superficiales | `U3-L04` (+ Examen U3) | `["Crear y consultar un arreglo", "Bloques de Memoria", "Recorrer un arreglo con forEach", "Iteración de Arreglos"]` | Unifica creación, lectura y recorrido básico |
| `U4-L02` | Transformación y filtrado: `map()` y `filter()` en pipelines limpios | `U4-L01` | `["Transformar elementos con map", "Mapear la Red", "Seleccionar elementos con filter", "Filtrar el Ruido"]` | Combina `map` y `filter` en pipelines |
| `U4-L03` | Búsqueda y validación: `find()`, `findIndex()`, `some()`, `every()` e `includes()` | `U4-L02` | `[]` (lección nueva en U4) | — |
| `U4-L04` | Reducción y aplanamiento: `reduce()`, `flat()`, `flatMap()` y ordenamiento seguro | `U4-L03` | `["Acumular valores con reduce", "Reducir la Carga Útil", "Ordenar números con sort", "Anomalía de Ordenamiento de Arreglos"]` | Reúne reducción, aplanamiento y ordenamiento inmutable |
| `U5-L01` | Objetos literales, propiedades calculadas, `Object.keys`/`values`/`entries` y `Object.fromEntries` | `U4-L04` (+ Examen U4) | `["Crear un objeto con propiedades", "Estructuras de Datos", "Actualizar una propiedad de un objeto", "Cuestionario de Mutación de Objetos"]` | Amplía creación y actualización de propiedades |
| `U5-L02` | Desestructuración de objetos/arreglos, alias, valores por defecto y spread/rest | `U5-L01` | `["Extraer propiedades con desestructuración", "Acceso por Desestructuración", "Combinar objetos con spread", "Operador de Propagación"]` | Unifica desestructuración y spread |
| `U5-L03` | `Map` y `Set` modernos | `U5-L02` | `[]` (lección nueva en U5) | — |
| `U5-L04` | Serialización con JSON y copia profunda | `U5-L03` | `[]` (lección nueva en U5) | — |
| `U5-L05` | Fechas en UTC (`Date` ISO-8601) e internacionalización (`Intl`) | `U5-L04` | `[]` (lección nueva en U5) | — |
| `U6-L01` | Contexto `this`, `.bind()`, `.call()`, `.apply()` y comportamiento en arrow functions | `U5-L05` (+ Examen U5) | `["Definir métodos que usan this", "Invocaciones de Métodos", "Vincular el valor de this", "La Palabra Clave 'this'", "Llamar una declaración de función antes", "Mecánicas de Hoisting"]` | Consolida `this` y su enlace explícito |
| `U6-L02` | Prototipos y clases ES2022 | `U6-L01` | `["Consultar propiedades en la cadena de prototipos", "Prototipos"]` | Evoluciona prototipos hacia `class`, `extends` y campos `#` |
| `U6-L03` | Símbolos, iteradores y funciones generadoras | `U6-L02` | `[]` (lección nueva en U6) | — |
| `U6-L04` | Errores personalizados y manejo síncrono estructurado | `U6-L03` | `[]` (lección nueva en U6) | — |
| `U7-L01` | Event Loop, call stack, microtasks vs macrotasks y callbacks asíncronos | `U6-L04` (+ Examen U6) | `["Observar el orden del event loop", "El Bucle de Eventos (Event Loop)"]` | — |
| `U7-L02` | Promesas (`new Promise`, `.then()`, `.catch()`, `.finally()`, `Promise.resolve`/`reject`) | `U7-L01` | `["Encadenar transformaciones con then", "Cadenas de Promesas"]` | — |
| `U7-L03` | `async` / `await`, `try/catch` asíncrono y combinadores | `U7-L02` | `["Esperar una promesa con async y await", "Sintaxis Async/Await", "Capturar errores con try y catch", "Manejo de Errores", "Esperar varias promesas con Promise.all", "La Brecha Asíncrona"]` | Unifica `async/await`, manejo de errores y combinadores |
| `U7-L04` | Sistema de archivos con `node:fs` (`fs` / `fs/promises`) y diseño modular ESM | `U7-L03` | `[]` (lección nueva en U7) | — |

> **Nota de archivo seguro**: las lecciones legadas de `javascript.ts` cuyos títulos se incluyen en `previousTitles` se consolidan sin perder progreso; si alguna fila antigua no es emparejada en una segunda pasada, `seed.ts` la marca con `isArchived: true` preservando su historial en `UserProgress`.

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Fundamentos de JavaScript moderno (`fundamentos-js`)

#### Lección U1-L01: Tu primer programa en Node

- **Código**: `U1-L01`
- **Título**: Tu primer programa en Node
- **previousTitles**: `["Mostrar un mensaje", "Protocolo de Inicialización"]`
- **Duración estimada**: 12 min
- **xpReward**: 100
- **Prerequisito**: Ninguno (lección inicial abierta)

##### Objetivo pedagógico
Comprender cómo Node.js lee y ejecuta un archivo JavaScript línea por línea de arriba hacia abajo, emitir mensajes claros con `console.log()` y documentar código mediante comentarios de una o varias líneas.

##### Contexto práctico
Cuando arrancas un servidor, procesas un pedido o depuras una regla de negocio, tu primera herramienta de diagnóstico es registrar qué ocurrió y en qué orden exacto sucedieron las instrucciones.

##### Teoría detallada
Un programa en JavaScript es una secuencia de **sentencias** (instrucciones) que el motor V8 dentro de Node.js evalúa de **arriba hacia abajo**, una tras otra. Para mostrar texto o resultados en la terminal estándar utilizamos la función integrada `console.log(...)`. Puedes pasarle una cadena de texto entre comillas (`"..."` o `'...'`), un número o varios valores separados por comas (que `console.log` imprime separados por un espacio).

Las sentencias suelen cerrarse con punto y coma (`;`), una práctica recomendada por claridad para evitar ambigüedades al analizar líneas consecutivas. Además, puedes dejar notas para humanos mediante **comentarios**:
- Comentario de una línea: empieza con `//` y el motor ignora todo hasta el final de esa línea.
- Comentario multilínea: empieza con `/*` y termina con `*/`, útil para explicaciones extensas o desactivar temporalmente un bloque.

##### Comparación / Errores comunes (`comparison`)
- **Confundir comentarios con código ejecutable**: cualquier `console.log()` escrito después de `//` o dentro de `/* ... */` no se ejecutará.
- **Olvidar cerrar comillas o paréntesis**: produce un `SyntaxError` antes de que se ejecute siquiera la primera línea del archivo.
- **Usar `console.log` con mayúscula (`Console.log`)**: JavaScript distingue entre mayúsculas y minúsculas (*case-sensitive*); `console` siempre va en minúsculas.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Lectura de archivo**: Node.js analiza la sintaxis completa del archivo antes de ejecutar la primera línea.
2. **Descarte de comentarios**: las líneas que comienzan con `//` y bloques `/* ... */` se ignoran durante la ejecución.
3. **Ejecución secuencial**: la línea 1 llama a `console.log("Inicio")` y escribe `Inicio` en la salida estándar.
4. **Siguiente sentencia**: el puntero avanza a la línea siguiente y ejecuta `console.log("Fin")`, garantizando el orden `Inicio` seguido de `Fin`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u1-l1-example-1`) — Orden secuencial y comentarios**
Un programa imprime únicamente las sentencias activas en el orden exacto en que aparecen.
```javascript
// Paso 1: registrar el arranque
console.log("Sistema listo");
/* Este mensaje queda desactivado
console.log("Mensaje oculto");
*/
console.log("Cargando módulos");
```
`expectedOutput`:
```text
Sistema listo
Cargando módulos
```

**Ejemplo 2 (`js-u1-l1-example-2`) — Múltiples argumentos en `console.log`**
Pasar varios valores separados por coma imprime cada uno en la misma línea separado por un espacio.
```javascript
console.log("Puerto:", 3000);
console.log("Estado:", "activo", 200);
```
`expectedOutput`:
```text
Puerto: 3000
Estado: activo 200
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u1-l1-ex1` — Saludo inicial en consola**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Llamar a `console.log()` con una cadena literal exacta.
   - **Enunciado**: Escribe una instrucción con `console.log()` que muestre exactamente `Hola, Node.js` en la consola.
   - **initialCode**:
```javascript
// Muestra "Hola, Node.js" en la consola
```
   - **expectedOutput**:
```text
Hola, Node.js
```
   - **Validación**: `mustContain`: `["console.log"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que la salida estándar coincida exactamente tras `trim()`.
   - **hint**: Recuerda rodear el texto con comillas dobles o simples dentro de los paréntesis de `console.log(...)`.

2. **`js-u1-l1-ex2` — Registro de pasos en orden**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Encadenar varias sentencias `console.log()` respetando el flujo de arriba hacia abajo.
   - **Enunciado**: Imprime tres líneas de bitácora en este orden exacto: `1. Leer archivo`, `2. Validar datos` y `3. Guardar resultado`.
   - **initialCode**:
```javascript
console.log("1. Leer archivo");
// Agrega los dos pasos siguientes en orden
```
   - **expectedOutput**:
```text
1. Leer archivo
2. Validar datos
3. Guardar resultado
```
   - **Validación**: `mustContain`: `["console.log"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba tres líneas en orden estricto.
   - **hint**: Cada llamada separada a `console.log()` genera una nueva línea en consola.

3. **`js-u1-l1-ex3` — Depurar un comentario accidental**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Identificar comentarios que bloquean código necesario y desactivar líneas sobrantes.
   - **Enunciado**: El archivo tiene un comentario que oculta el mensaje válido y dejó activo un mensaje de prueba. Corrige los comentarios para que únicamente se imprima `Conexión verificada`.
   - **initialCode**:
```javascript
console.log("Prueba temporal");
// console.log("Conexión verificada");
```
   - **expectedOutput**:
```text
Conexión verificada
```
   - **Validación**: `mustContain`: `["console.log", "Conexión verificada"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `"Prueba temporal"` no aparezca en la salida.
   - **hint**: Comenta la primera línea con `//` y quita el `//` de la segunda línea.

4. **`js-u1-l1-ex4` — Ficha compacta de servicio**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar texto, números y múltiples argumentos en varias salidas ordenadas.
   - **Enunciado**: Imprime dos líneas: la primera debe mostrar `Servicio: pagos` usando dos argumentos separados por coma (`"Servicio:"` y `"pagos"`), y la segunda debe mostrar `Reintentos: 3` pasando `"Reintentos:"` y el número `3`.
   - **initialCode**:
```javascript
/* Completa el resumen del servicio usando console.log con múltiples argumentos */
```
   - **expectedOutput**:
```text
Servicio: pagos
Reintentos: 3
```
   - **Validación**: `mustContain`: `["console.log", "3"]` | `mustNotContain`: `["\"3\""]` | `hiddenValidation`: confirma que `3` se pasa como literal numérico y no dentro de una sola cadena fija.
   - **hint**: Usa `console.log("Servicio:", "pagos");` y en la línea siguiente pasa `"Reintentos:"` y `3` separados por coma.

---

#### Lección U1-L02: `let`, `const` y alcance de bloque

- **Código**: `U1-L02`
- **Título**: `let`, `const` y alcance de bloque
- **previousTitles**: `["Calcular con variables", "Reasignación de Memoria"]`
- **Duración estimada**: 14 min
- **xpReward**: 100
- **Prerequisito**: `U1-L01`

##### Objetivo pedagógico
Distinguir cuándo declarar enlaces inmutables con `const` y cuándo permitir reasignación con `let`, comprendiendo el alcance de bloque `{ ... }`, por qué evitar `var` y la diferencia entre reasignar una variable y mutar un arreglo u objeto referenciado.

##### Contexto práctico
En sistemas reales, gran parte de los errores silenciosos ocurren cuando una variable cambia de valor sin querer o se filtra fuera de un bloque `if`. Elegir bien entre `const` y `let` comunica intención y protege el estado de tu programa.

##### Teoría detallada
Una variable es un **nombre enlazado a un valor** en memoria. En JavaScript moderno existen dos palabras clave recomendadas:
- **`const`**: crea un enlace que **no puede reasignarse** a otro valor después de su inicialización (y obliga a inicializarlo al declararlo). Debe ser tu opción por defecto.
- **`let`**: crea un enlace que **sí puede reasignarse** más adelante (por ejemplo, un acumulador o contador).

Tanto `let` como `const` tienen **alcance de bloque** (*block scope*): viven únicamente dentro del par de llaves `{ ... }` donde se declaran (un `if`, un bucle o un bloque suelto). En contraste, la antigua palabra clave `var` ignora los bloques y se eleva (*hoisting*) a toda la función o al ámbito global, causando colisiones inesperadas.

Un matiz fundamental: `const` congela **el enlace**, no el contenido interno de estructuras compuestas. Si declaras `const lista = [1, 2]`, no puedes hacer `lista = [3]`, pero sí puedes modificar sus elementos (`lista.push(3)`).

##### Comparación / Errores comunes (`comparison`)
- **Reasignar un `const`**: intentar `tasa = 0.21` sobre `const tasa = 0.16` lanza `TypeError: Assignment to constant variable`.
- **Usar una variable `let`/`const` antes de declararla**: genera `ReferenceError` por la Zona Muerta Temporal (TDZ), mientras que `var` devolvería `undefined` ocultando el error.
- **Confundir `const` con inmutabilidad profunda**: `const usuario = { activo: false }; usuario.activo = true;` es válido en JavaScript.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Enlace con `const`**: la etiqueta `precioBase` apunta al valor `100`; intentar reasignar `precioBase = 120` es rechazado inmediatamente.
2. **Reasignación con `let`**: la etiqueta `total` apunta primero a `100` y luego se redirige a `115` tras sumar el envío.
3. **Bloque `{ ... }`**: una variable `let descuento = 10` creada dentro de un bloque existe solo ahí; al cerrarse `}`, desaparece sin contaminar el exterior.
4. **Mutabilidad de referencia**: `const carrito = ["libro"]` fija la flecha hacia ese arreglo, aunque `carrito.push("lápiz")` añada un elemento dentro del mismo arreglo.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u1-l2-example-1`) — `const` por defecto y `let` para acumular**
`const` protege valores fijos de configuración y `let` permite actualizar un total paso a paso.
```javascript
const tarifaHora = 25;
const horas = 4;
let total = tarifaHora * horas;
total = total + 10; // bono fijo
console.log(total);
```
`expectedOutput`:
```text
110
```

**Ejemplo 2 (`js-u1-l2-example-2`) — Alcance de bloque y mutación sin reasignación**
Una variable interna con el mismo nombre no altera la externa, y un arreglo `const` puede recibir nuevos elementos.
```javascript
const etiqueta = "general";
{
  const etiqueta = "interna";
  console.log(etiqueta);
}
console.log(etiqueta);

const pasos = ["inicio"];
pasos.push("fin");
console.log(pasos.join(" -> "));
```
`expectedOutput`:
```text
interna
general
inicio -> fin
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u1-l2-ex1` — Calcular presupuesto mensual**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Declarar constantes y usarlas en una operación aritmética básica.
   - **Enunciado**: Declara `const suscripcion = 12` y `const meses = 6`. Calcula el costo total en `const costoTotal` y muéstralo en consola.
   - **initialCode**:
```javascript
const suscripcion = 12;
const meses = 6;
// Calcula costoTotal e imprímelo
```
   - **expectedOutput**:
```text
72
```
   - **Validación**: `mustContain`: `["const", "costoTotal"]` | `mustNotContain`: `["var"]` | `hiddenValidation`: verifica que el cálculo dependa de `suscripcion * meses`.
   - **hint**: Multiplica `suscripcion * meses` y pasa `costoTotal` a `console.log()`.

2. **`js-u1-l2-ex2` — Actualizar saldo con `let`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Distinguir cuándo una variable debe declararse con `let` para reasignarla en pasos sucesivos.
   - **Enunciado**: Parte con `saldo` en `50`, suma un depósito de `30` y luego resta un retiro de `15`. Muestra el saldo final.
   - **initialCode**:
```javascript
let saldo = 50;
// Suma 30 y luego resta 15 a saldo
console.log(saldo);
```
   - **expectedOutput**:
```text
65
```
   - **Validación**: `mustContain`: `["let saldo"]` | `mustNotContain`: `["var"]` | `hiddenValidation`: comprueba que `saldo` se actualiza y no se imprime `65` literal.
   - **hint**: Puedes escribir `saldo = saldo + 30;` (o `saldo += 30;`) y luego `saldo -= 15;`.

3. **`js-u1-l2-ex3` — Reparar fuga de alcance y `const` mal usado**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un intento de reasignación sobre `const` y reemplazar `var` por alcance de bloque correcto.
   - **Enunciado**: El código siguiente falla al intentar reasignar `impuesto` y sobrescribe `estado` usando `var` dentro de un bloque. Cámbialo para que `impuesto` permita actualizarse de `8` a `10`, `estado` externo siga siendo `"activo"` y el bloque interno tenga su propio `estado = "revision"`. Imprime el `estado` interno, el `estado` externo y el `impuesto` final.
   - **initialCode**:
```javascript
const impuesto = 8;
var estado = "activo";
{
  var estado = "revision";
  console.log(estado);
}
impuesto = 10;
console.log(estado, impuesto);
```
   - **expectedOutput**:
```text
revision
activo 10
```
   - **Validación**: `mustContain`: `["let impuesto"]` | `mustNotContain`: `["var"]` | `hiddenValidation`: exige ausencia total de `var`.
   - **hint**: Cambia `const impuesto` a `let impuesto` y ambos `var estado` a `const estado`.

4. **`js-u1-l2-ex4` — Lista de tareas con `const` y contador `let`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar una referencia constante mutable (`.push()`) con un contador reasignable.
   - **Enunciado**: Crea `const cola = ["leer"]` y `let completadas = 0`. Agrega `"validar"` a `cola` usando `.push()`, incrementa `completadas` en `1` y muestra en consola la cantidad de elementos en `cola` (`cola.length`), el segundo elemento y `completadas` separados por `" | "`.
   - **initialCode**:
```javascript
const cola = ["leer"];
let completadas = 0;
// Agrega "validar", actualiza completadas e imprime "2 | validar | 1"
```
   - **expectedOutput**:
```text
2 | validar | 1
```
   - **Validación**: `mustContain`: `["const cola", "let completadas", ".push("]` | `mustNotContain`: `["var"]` | `hiddenValidation`: verifica que no se reasigne `cola = ...` y que se use `.push()`.
   - **hint**: Usa `cola.push("validar");`, `completadas += 1;` y `console.log(cola.length, "|", cola[1], "|", completadas);`.

---

#### Lección U1-L03: Primitivos, `typeof` y coerción segura

- **Código**: `U1-L03`
- **Título**: Primitivos, `typeof` y coerción segura
- **previousTitles**: `["Reconocer algunos tipos básicos", "Nodos Primitivos", "Comparar valores", "El Fallo de la Variable", "Reconocer los tipos primitivos", "Cortafuegos de la Matriz Principal"]`
- **Duración estimada**: 15 min
- **xpReward**: 150
- **Prerequisito**: `U1-L02`

##### Objetivo pedagógico
Identificar los tipos primitivos fundamentales (`string`, `number`, `boolean`, `null`, `undefined`), inspeccionar valores con `typeof` (conociendo sus peculiaridades históricas), convertir entradas explícitamente con `Number()`, `String()` y `Boolean()`, y preferir siempre la igualdad estricta (`===`) sobre la laxa (`==`).

##### Contexto práctico
Al leer datos de formularios, archivos CSV o parámetros de configuración, los números suelen llegar como texto (`"42"`). Si sumas `"42" + 8` sin convertir primero, JavaScript concatena `"428"` en lugar de calcular `50`.

##### Teoría detallada
JavaScript maneja siete tipos primitivos (valores inmutables que no son objetos); los cinco más frecuentes en el día a día son:
1. **`string`**: texto entre comillas (`"hola"`, `'JS'`).
2. **`number`**: enteros y decimales (`42`, `3.14`), además de valores especiales como `NaN` (*Not-a-Number*) e `Infinity`.
3. **`boolean`**: únicamente `true` o `false`.
4. **`undefined`**: ausencia no inicializada (una variable declarada con `let x;` sin valor).
5. **`null`**: ausencia intencional asignada por quien programa (`let cache = null;`).

El operador unario **`typeof valor`** devuelve una cadena con el tipo: `"string"`, `"number"`, `"boolean"`, `"undefined"`. Atención a dos particularidades famosas del lenguaje:
- `typeof null` devuelve `"object"` (un error histórico desde 1995 que se mantiene por compatibilidad). Para comprobar `null`, usa `valor === null`.
- `typeof NaN` devuelve `"number"`. Para validar si una conversión numérica falló, usa `Number.isNaN(valor)`.

Para convertir tipos de forma **segura y explícita**, evita trucos implícitos (`+texto` o `==`) y utiliza `Number("18")` → `18`, `String(200)` → `"200"`, y `===` / `!==`, que comparan **valor y tipo** sin conversiones automáticas sorprendentes.

##### Comparación / Errores comunes (`comparison`)
- **Igualdad laxa (`==`) vs estricta (`===`)**: `"5" == 5` evalúa a `true` y `"" == 0` evalúa a `true`, mientras que `"5" === 5` es `false`. Usa siempre `===` y `!==`.
- **Concatenación accidental con `+`**: `"10" + 5` produce `"105"` porque `+` prioriza texto cuando alguno de los operandos es `string`. Convierte antes con `Number("10") + 5`.
- **`typeof null === "null"`**: siempre es `false` porque `typeof null` retorna `"object"`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Inspección**: `typeof "42"` → `"string"`; `typeof 42` → `"number"`; `typeof null` → `"object"` (excepción histórica).
2. **Coerción implícita peligrosa**: `"42" + 8` transforma `8` en `"8"` y concatena `"428"`.
3. **Coerción explícita segura**: `Number("42")` genera el número `42`; luego `42 + 8` suma `50`.
4. **Comparación estricta**: `50 === "50"` compara tipos (`number` vs `string`) y devuelve `false` sin adivinar intenciones.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u1-l3-example-1`) — Inspeccionar tipos primitivos y `null`**
Comprobamos `typeof` sobre distintos valores y verificamos explícitamente `null`.
```javascript
let sinAsignar;
const vacio = null;
const puntos = 95;
const activo = true;

console.log(typeof sinAsignar, typeof vacio, vacio === null);
console.log(typeof puntos, typeof activo);
```
`expectedOutput`:
```text
undefined object true
number boolean
```

**Ejemplo 2 (`js-u1-l3-example-2`) — Conversión explícita y comparación estricta**
Convertimos una entrada de texto antes de operar aritméticamente y validamos si la conversión produjo `NaN`.
```javascript
const entrada = "19.5";
const monto = Number(entrada);
const invalida = Number("abc");

console.log(monto + 0.5, monto === 19.5);
console.log(Number.isNaN(invalida), "19.5" === 19.5);
```
`expectedOutput`:
```text
20 true
true false
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u1-l3-ex1` — Detector de tipos básicos**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `typeof` sobre `string`, `number`, `boolean` y `undefined`.
   - **Enunciado**: Imprime en una sola línea, separados por espacios, el resultado de `typeof` para `nombre`, `edad`, `activo` y `nota`.
   - **initialCode**:
```javascript
const nombre = "Lia";
const edad = 28;
const activo = false;
let nota;
// Muestra los cuatro typeof en una línea
```
   - **expectedOutput**:
```text
string number boolean undefined
```
   - **Validación**: `mustContain`: `["typeof nombre", "typeof edad", "typeof activo", "typeof nota"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que se llame a `typeof` para las 4 variables.
   - **hint**: Pasa las cuatro expresiones `typeof ...` separadas por comas dentro de `console.log(...)`.

2. **`js-u1-l3-ex2` — Sumar entradas de texto de forma segura**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Convertir cadenas numéricas con `Number()` antes de realizar operaciones aritméticas.
   - **Enunciado**: Tienes `precioTexto = "45"` y `envioTexto = "15"`. Conviértelos con `Number()` para calcular la suma numérica real y mostrar `60` en consola.
   - **initialCode**:
```javascript
const precioTexto = "45";
const envioTexto = "15";
// Convierte ambos con Number() e imprime la suma numérica
```
   - **expectedOutput**:
```text
60
```
   - **Validación**: `mustContain`: `["Number("]` | `mustNotContain`: `["== "]` | `hiddenValidation`: garantiza que el cálculo sume los números y no concatene `"4515"`.
   - **hint**: `const total = Number(precioTexto) + Number(envioTexto);`.

3. **`js-u1-l3-ex3` — Corregir trampa de `==` y `typeof null`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar casos límite donde `==` y `typeof null` engañan al código.
   - **Enunciado**: El código intenta validar si `codigoTexto` es estrictamente el número `0` y si `token` es `null`. Corrige las comparaciones usando `===` y la comprobación directa de `null` para que muestre `false true`.
   - **initialCode**:
```javascript
const codigoTexto = "0";
const token = null;
const esCeroNumerico = codigoTexto == 0;
const esNulo = typeof token === "null";
console.log(esCeroNumerico, esNulo);
```
   - **expectedOutput**:
```text
false true
```
   - **Validación**: `mustContain`: `["==="]` | `mustNotContain`: `["=="]` (fuera de `===`) | `hiddenValidation`: verifica igualdad estricta con `0` y `token === null`.
   - **hint**: Reemplaza `==` por `===` y cambia `typeof token === "null"` por `token === null`.

4. **`js-u1-l3-ex4` — Validador de puerto de red**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `Number()`, `Number.isNaN()` y comparación numérica estricta.
   - **Enunciado**: Convierte `puertoCrudo = "8080"` a número en `puerto`. Verifica en `esNumeroValido` que `!Number.isNaN(puerto)` sea verdadero, y en `esPuertoSeguro` que `puerto === 8080`. Imprime `puerto`, `esNumeroValido` y `esPuertoSeguro` en consola.
   - **initialCode**:
```javascript
const puertoCrudo = "8080";
// Convierte y valida el puerto
```
   - **expectedOutput**:
```text
8080 true true
```
   - **Validación**: `mustContain`: `["Number(", "Number.isNaN", "==="]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el uso de conversión explícita y validación `NaN`.
   - **hint**: Usa `const puerto = Number(puertoCrudo);` y luego `!Number.isNaN(puerto)` junto con `puerto === 8080`.

---

#### Lección U1-L04: Template literals y métodos esenciales de `String`

- **Código**: `U1-L04`
- **Título**: Template literals y métodos esenciales de `String`
- **previousTitles**: `["Insertar valores en un texto", "Interpolación de Cadenas"]`
- **Duración estimada**: 14 min
- **xpReward**: 150
- **Prerequisito**: `U1-L03`

##### Objetivo pedagógico
Construir cadenas dinámicas y multilínea limpias usando *template literals* (`` `...${expr}...` ``) y normalizar, inspeccionar o fragmentar textos mediante `.trim()`, `.toLowerCase()`, `.toUpperCase()`, `.includes()`, `.slice()` y `.split()`.

##### Contexto práctico
Los correos electrónicos ingresados por usuarios llegan con espacios extra o mayúsculas mezcladas (`"  Ada@Mail.COM "` ), y los registros CSV o rutas de URL necesitan dividirse por separadores antes de procesarse.

##### Teoría detallada
Un **template literal** se delimita con comillas invertidas (`` ` ``). Permite:
- **Interpolar cualquier expresión** dentro de `${...}`, como `${nombre}`, `${precio * 2}` o llamadas a métodos.
- **Soportar saltos de línea reales** sin recurrir a concatenaciones con `\n`.

Además, toda cadena en JavaScript es **inmutable**: sus métodos nunca modifican el texto original, sino que **devuelven una nueva cadena** (o un booleano/arreglo):
- **`.trim()`**: elimina espacios y saltos de línea al inicio y al final.
- **`.toLowerCase()` / `.toUpperCase()`**: normaliza mayúsculas y minúsculas.
- **`.includes(subcadena)`**: devuelve `true` o `false` según exista la subcadena.
- **`.slice(inicio, fin)`**: extrae una porción desde `inicio` (incluido) hasta `fin` (excluido); admite índices negativos desde el final.
- **`.split(separador)`**: divide la cadena en un arreglo de partes usando el separador indicado.

##### Comparación / Errores comunes (`comparison`)
- **Usar comillas simples o dobles con `${...}`**: `"Hola ${nombre}"` imprime literalmente `${nombre}`; solo funciona con comillas invertidas `` ` ``.
- **Olvidar capturar el retorno de `.trim()`**: escribir `texto.trim();` sin reasignarlo o usarlo en otra variable descarta la cadena limpia porque las cadenas son inmutables.
- **Confundir los argumentos de `.slice(inicio, fin)`**: el índice `fin` es exclusivo; `"JavaScript".slice(0, 4)` devuelve `"Java"` (índices 0, 1, 2 y 3).

##### Visualización interactiva (`ConceptVisualizer`)
1. **Cadena original**: `"  A-104:Teclado  "` conserva espacios al inicio y al final.
2. **Limpieza**: `.trim()` produce `"A-104:Teclado"` sin alterar la variable original.
3. **Partición**: `.split(":")` separa en `["A-104", "Teclado"]` usando `:` como delimitador.
4. **Interpolación**: `` `Código ${codigo} -> ${producto.toUpperCase()}` `` ensambla `"Código A-104 -> TECLADO"`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u1-l4-example-1`) — Limpieza, normalización e interpolación**
Encadenamos `.trim()` y `.toLowerCase()` sobre un correo y verificamos su dominio con `.includes()`.
```javascript
const correoCrudo = "  Usuario@CodeNexus.DEV  ";
const correo = correoCrudo.trim().toLowerCase();
const esDev = correo.includes(".dev");

console.log(`Correo: ${correo}`);
console.log(`Dominio .dev: ${esDev}`);
```
`expectedOutput`:
```text
Correo: usuario@codenexus.dev
Dominio .dev: true
```

**Ejemplo 2 (`js-u1-l4-example-2`) — Extraer prefijos con `.slice()` y dividir con `.split()`**
Combinamos extracción por posición y separación por delimitador.
```javascript
const ticket = "DEV-2026-alta";
const area = ticket.slice(0, 3);
const partes = ticket.split("-");

console.log(`Área: ${area} | Prioridad: ${partes[2].toUpperCase()}`);
```
`expectedOutput`:
```text
Área: DEV | Prioridad: ALTA
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u1-l4-ex1` — Etiqueta de perfil con template literal**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Interpolar variables y expresiones simples dentro de comillas invertidas.
   - **Enunciado**: Usando `nombre` y `nivel`, construye `mensaje` con un template literal para imprimir exactamente `Estudiante: Mateo (Nivel 3)`.
   - **initialCode**:
```javascript
const nombre = "Mateo";
const nivel = 2;
// Imprime "Estudiante: Mateo (Nivel 3)" sumando 1 a nivel dentro de ${...}
```
   - **expectedOutput**:
```text
Estudiante: Mateo (Nivel 3)
```
   - **Validación**: `mustContain`: ["`", "${"] | `mustNotContain`: `["+"]` | `hiddenValidation`: confirma interpolación mediante template literal.
   - **hint**: Dentro de `` `Estudiante: ${nombre} (Nivel ${nivel + 1})` `` puedes evaluar `nivel + 1`.

2. **`js-u1-l4-ex2` — Normalizar usuario y validar palabra clave**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `.trim()`, `.toLowerCase()` e `.includes()`.
   - **Enunciado**: Limpia `asunto` quitando espacios externos y pasando todo a minúsculas en `limpio`. Luego imprime `limpio` y si contiene `"urgente"` en una misma línea separados por `" -> "`.
   - **initialCode**:
```javascript
const asunto = "  Factura URGENTE de marzo  ";
// Limpia asunto, verifica si incluye "urgente" e imprime "factura urgente de marzo -> true"
```
   - **expectedOutput**:
```text
factura urgente de marzo -> true
```
   - **Validación**: `mustContain`: `[".trim()", ".toLowerCase()", ".includes("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el uso encadenado de normalización y búsqueda.
   - **hint**: `const limpio = asunto.trim().toLowerCase();` y luego `limpio.includes("urgente")`.

3. **`js-u1-l4-ex3` — Corregir inmutabilidad olvidada y `.slice()`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Recordar que los métodos de `String` devuelven un nuevo valor y ajustar índices de `.slice()`.
   - **Enunciado**: El código pretende limpiar `codigo` y extraer solo las 3 letras iniciales `"JSN"`, pero imprime espacios y recorta mal. Corrígelo para mostrar exactamente `JSN`.
   - **initialCode**:
```javascript
const codigo = "  JSN-908  ";
codigo.trim();
const prefijo = codigo.slice(0, 2);
console.log(prefijo);
```
   - **expectedOutput**:
```text
JSN
```
   - **Validación**: `mustContain`: `[".trim()", ".slice("]` | `mustNotContain`: `[]` | `hiddenValidation`: valida que no se imprima `"JSN"` fijo sino resultado de `.trim()` y `.slice()`.
   - **hint**: Guarda el resultado en `const limpio = codigo.trim();` y usa `.slice(0, 3)`.

4. **`js-u1-l4-ex4` — Parsear línea CSV de inventario**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `.trim()`, `.split()`, acceso por índice y template literal.
   - **Enunciado**: Tienes la línea `"  teclado,12,disponible  "`. Limpia los espacios externos, divide por `","` en un arreglo `campos` e imprime con un template literal: `Producto: teclado | Stock: 12 | Estado: DISPONIBLE`.
   - **initialCode**:
```javascript
const registro = "  teclado,12,disponible  ";
// Limpia, divide con split(",") e imprime el resumen formateado
```
   - **expectedOutput**:
```text
Producto: teclado | Stock: 12 | Estado: DISPONIBLE
```
   - **Validación**: `mustContain`: `[".trim()", ".split(", ".toUpperCase()", "${"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica extracción dinámica desde `registro`.
   - **hint**: `const campos = registro.trim().split(",");` te da `campos[0]`, `campos[1]` y `campos[2]`.

---

#### Lección U1-L05: Expresiones regulares (`RegExp`) para validación y transformación

- **Código**: `U1-L05`
- **Título**: Expresiones regulares (`RegExp`) para validación y transformación
- **previousTitles**: `[]` (lección nueva)
- **Duración estimada**: 16 min
- **xpReward**: 150
- **Prerequisito**: `U1-L04`

##### Objetivo pedagógico
Construir patrones con expresiones regulares (`RegExp`) usando anclas, cuantificadores, clases de caracteres, escapes con `\` y grupos de captura, aplicar correctamente las banderas `g`, `i` y `u`, y manipular cadenas con `.test()`, `.match()`, `.matchAll()` y `.replaceAll()`.

##### Contexto práctico
Cuando validas formatos de códigos de inventario (`SKU-2048`), extraes métricas incrustadas en logs (`cpu:45, mem:80`) o censuras números sensibles dentro de reportes de soporte, las búsquedas literales con `.includes()` no bastan: necesitas patrones declarativos precisos.

##### Teoría detallada
Una **expresión regular (`RegExp`)** describe un patrón de texto mediante literales `/patron/banderas` (recomendado cuando el patrón es fijo) o `new RegExp(patron, banderas)` (útil cuando se construye dinámicamente desde una variable).

Bloques fundamentales:
- **Anclas**: `^` exige coincidencia al inicio de la cadena y `$` al final; imprescindibles para validar formatos completos.
- **Clases y cuantificadores**: `\d` (dígito), `\w` (alfanumérico o `_`), `\s` (espacio en blanco), `[a-z]` (rango). Cuantificadores: `+` (1 o más), `*` (0 o más), `?` (0 o 1), `{n}` / `{n,m}` (cantidad exacta o rango).
- **Escapes con `\`**: caracteres especiales como `.`, `+`, `*`, `?`, `(`, `)`, `[`, `]` o `\` deben escaparse (`\.` representa un punto literal; `.` sin escape coincide con casi cualquier carácter).
- **Grupos de captura `(...)`**: aíslan subpartes del patrón (`m[1]`, `m[2]`) para extraerlas limpiamente.
- **Banderas clave**:
  - `i`: ignora diferencias entre mayúsculas y minúsculas (*case-insensitive*).
  - `g`: búsqueda global de todas las coincidencias (obligatoria en `.matchAll()` y `.replaceAll()`).
  - `u`: modo Unicode real; trata correctamente emojis y pares sustitutos UTF-16 y habilita propiedades Unicode como `\p{L}` (cualquier letra, incluidas tildes y `ñ`).

Métodos principales:
- `regex.test(texto)`: devuelve `true` o `false`.
- `texto.match(regex)`: devuelve el arreglo de coincidencias (con `g`) o detalles del primer hallazgo con sus grupos (sin `g`), o `null` si no hay coincidencia.
- `[...texto.matchAll(regex)]`: requiere bandera `g` y devuelve un iterador con cada coincidencia completa y sus grupos de captura.
- `texto.replaceAll(regex, reemplazo)`: requiere bandera `g` y sustituye todas las apariciones.

##### Comparación / Errores comunes (`comparison`)
- **Trampa de `lastIndex` con bandera `g` + `.test()`**: una `RegExp` con bandera `g` guarda la posición donde terminó la última coincidencia en `regex.lastIndex`. Si llamas `regex.test(cadena)` dos veces seguidas, la segunda búsqueda empieza desde `lastIndex` y puede devolver `false` aunque la cadena coincida. **Regla**: nunca pongas bandera `g` en expresiones usadas para validar con `.test()`.
- **Olvidar escapar el punto (`\.`)**: `/^[a-z]+@[a-z]+.com$/` acepta `"ana@mailXcom"` porque `.` coincide con `X`; usa `\.` para exigir un punto real.
- **Llamar `.matchAll()` o `.replaceAll()` sin bandera `g`**: en Node 20 ambos lanzan `TypeError` si el argumento es una `RegExp` sin la bandera `g`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Patrón con anclas**: `/^[a-z]{3}-\d{3}$/i` fija inicio `^`, 3 letras `[a-z]{3}`, guion literal `-`, 3 dígitos `\d{3}` y fin `$`.
2. **Evaluación Unicode (`u`)**: `/^.$/u.test("🚀")` cuenta 1 punto de código Unicode (`true`), mientras `/^.$/.test("🚀")` ve 2 unidades UTF-16 (`false`).
3. **Estado de `lastIndex`**: con `/\d+/g`, la primera llamada `.test("ID 12")` avanza `lastIndex` a `5`; la segunda comienza en el índice `5` y devuelve `false`.
4. **Grupos de captura con `.matchAll()`**: `/([a-z]+):(\d+)/g` sobre `"cpu:45, mem:80"` entrega `m[1]="cpu", m[2]="45"` y luego `m[1]="mem", m[2]="80"`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u1-l5-example-1`) — Validación con `.test()`, bandera `u` y trampa de `lastIndex`**
Comprobamos formatos con anclas, comparamos el conteo de caracteres Unicode con `u` y observamos cómo `g` altera `lastIndex` en `.test()`.
```javascript
const patronCodigo = /^[a-z]{3}-\d{3}$/i;
console.log(patronCodigo.test("JSN-402"), patronCodigo.test("js-40"));
console.log("Sin u:", /^.$/.test("🚀"), "Con u:", /^.$/u.test("🚀"));

const globalBug = /\d+/g;
console.log("Con g #1:", globalBug.test("ID 12"), "lastIndex:", globalBug.lastIndex);
console.log("Con g #2:", globalBug.test("ID 12"), "lastIndex:", globalBug.lastIndex);
```
`expectedOutput`:
```text
true false
Sin u: false Con u: true
Con g #1: true lastIndex: 5
Con g #2: false lastIndex: 0
```

**Ejemplo 2 (`js-u1-l5-example-2`) — `.match()`, `.matchAll()` con grupos de captura y `.replaceAll()`**
Extraemos etiquetas Unicode con `.match()`, procesamos pares clave-valor mediante `.matchAll()` y ocultamos cifras con `.replaceAll()`.
```javascript
const registro = "cpu:45, mem:80 #Producción #Rápido";
const tags = registro.match(/#\p{L}+/gu);
const coincidencias = [...registro.matchAll(/([a-z]+):(\d+)/g)];
const resumen = coincidencias.map(([, clave, valor]) => `${clave.toUpperCase()}=${valor}`).join(" | ");
const oculto = registro.replaceAll(/\d+/g, "##");

console.log(tags.join(","));
console.log(resumen);
console.log(oculto);
```
`expectedOutput`:
```text
#Producción,#Rápido
CPU=45 | MEM=80
cpu:##, mem:## #Producción #Rápido
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u1-l5-ex1` — Validador estricto de códigos SKU**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar anclas `^`/`$`, cuantificador `{4}` y `.test()` sin bandera `g`.
   - **Enunciado**: Implementa la función flecha `esValido(codigo)` que retorne `true` únicamente si `codigo` coincide exactamente con `"SKU-"` seguido de 4 dígitos (por ejemplo `"SKU-2048"`). Imprime `esValido("SKU-2048")` y `esValido("SKU-99")` separados por espacio.
   - **initialCode**:
```javascript
const esValido = (codigo) => {
  // Valida el formato exacto SKU-0000 usando RegExp y .test()
};

console.log(esValido("SKU-2048"), esValido("SKU-99"));
```
   - **expectedOutput**:
```text
true false
```
   - **Validación**: `mustContain`: `["/^SKU-\\d{4}$/", ".test("]` | `mustNotContain`: `["g"]` | `hiddenValidation`: verifica que rechace prefijos parciales como `"XSKU-1234"`.
   - **hint**: Retorna `/^SKU-\d{4}$/.test(codigo);`.

2. **`js-u1-l5-ex2` — Extraer etiquetas con `.match()` y censurar números con `.replaceAll()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar banderas `g` e `i` en `.match()` y `.replaceAll()`.
   - **Enunciado**: De `"Revisar #Alerta y #urgente"`, extrae en `etiquetas` todas las palabras que empiezan por `#` sin distinguir mayúsculas/minúsculas usando `.match(/#[a-z]+/gi)`. Luego reemplaza todos los bloques de dígitos en `texto` por `"#"` con `.replaceAll()`. Imprime las etiquetas unidas con `","` y la cadena censurada en dos líneas.
   - **initialCode**:
```javascript
const texto = "Error 404 en ruta /api; reintento 2";
// Extrae etiquetas de "Revisar #Alerta y #urgente" y reemplaza dígitos en texto
```
   - **expectedOutput**:
```text
#Alerta,#urgente
Error # en ruta /api; reintento #
```
   - **Validación**: `mustContain`: `[".match(", ".replaceAll(", "/\\d+/g"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma extracción case-insensitive y reemplazo global.
   - **hint**: Usa `"Revisar #Alerta y #urgente".match(/#[a-z]+/gi)` y `texto.replaceAll(/\d+/g, "#")`.

3. **`js-u1-l5-ex3` — Depurar trampa de `lastIndex` y punto sin escapar**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Eliminar la bandera `g` en validaciones repetidas con `.test()` y escapar el punto literal `\.`.
   - **Enunciado**: El validador de correo falla en la segunda llamada sobre `"ana@mail.com"` por culpa de la bandera `g` (`lastIndex`), y además acepta `"ana@mailXcom"` porque `.` no está escapado. Corrige la expresión regular para imprimir `true`, `true` y `false` en líneas separadas.
   - **initialCode**:
```javascript
const correoValido = /^[a-z]+@[a-z]+.com$/g;
console.log(correoValido.test("ana@mail.com"));
console.log(correoValido.test("ana@mail.com"));
console.log(correoValido.test("ana@mailXcom"));
```
   - **expectedOutput**:
```text
true
true
false
```
   - **Validación**: `mustContain`: `["\\.com$/"]` | `mustNotContain`: `["/g"]` | `hiddenValidation`: confirma que el patrón escapa el punto y carece de bandera `g`.
   - **hint**: Cambia `.com$/g` por `\.com$/`.

4. **`js-u1-l5-ex4` — Parsear lotes con `.matchAll()` y grupos de captura**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Iterar coincidencias con `.matchAll()`, leer grupos de captura `m[1]` y `m[2]` y acumular totales.
   - **Enunciado**: Limpia los espacios externos de `entrada` y recorre sus coincidencias con `.matchAll(/Lote ([a-z]\d+): (\d+) uds/gi)`. Guarda cada código de lote en mayúsculas en `lotes` y suma las unidades en `total`. Imprime `Lotes: A12,B45 | Total: 45`.
   - **initialCode**:
```javascript
const entrada = "  Lote a12: 30 uds | Lote b45: 15 uds  ";
// Usa .trim() y .matchAll() con grupos de captura para construir lotes y total
```
   - **expectedOutput**:
```text
Lotes: A12,B45 | Total: 45
```
   - **Validación**: `mustContain`: `[".matchAll(", "Number(", ".toUpperCase()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica lectura dinámica desde los grupos de captura.
   - **hint**: En `for (const m of entrada.trim().matchAll(...))`, `m[1]` es el código y `Number(m[2])` la cantidad.

---

#### Examen de la Unidad 1: Fundamentos de JavaScript moderno

- **Título**: Evaluación: Fundamentos de JavaScript moderno
- **Descripción**: Valida el dominio de ejecución secuencial, `const`/`let`, alcance de bloque, tipos primitivos, coerción segura, manipulación de cadenas y expresiones regulares (`RegExp`).
- **passingScore**: 70
- **xpReward**: 200
- **Prerequisito**: `U1-L05`

##### Parte 1 — Teoría (8 preguntas)

1. **`js-u1-q1`** *(Tema: Variables y reasignación)*
   - **Enunciado**: ¿Qué ocurre al ejecutar el siguiente fragmento en Node.js?
   - **codeSnippet**:
```javascript
const intentos = 3;
intentos = 4;
console.log(intentos);
```
   - **Opciones**:
     - `A`: Imprime `4` en consola.
     - `B`: Imprime `3` ignorando la segunda línea.
     - `C`: Lanza un `TypeError` porque `const` no permite reasignar el enlace.
     - `D`: Cambia automáticamente `const` por `let` en modo no estricto.
   - **Respuesta correcta**: `C`
   - **Explicación**: `const` crea un enlace constante que no puede reasignarse; intentar asignar otro valor provoca un `TypeError` en tiempo de ejecución.

2. **`js-u1-q2`** *(Tema: `typeof` y primitivos)*
   - **Enunciado**: ¿Cuál es la salida exacta de `console.log(typeof null, typeof "42")`?
   - **Opciones**:
     - `A`: `object string`
     - `B`: `null string`
     - `C`: `undefined number`
     - `D`: `object number`
   - **Respuesta correcta**: `A`
   - **Explicación**: Por un error histórico mantenido por compatibilidad, `typeof null` devuelve `"object"`, mientras que cualquier literal entre comillas es `"string"`.

3. **`js-u1-q3`** *(Tema: Coerción y comparación estricta)*
   - **Enunciado**: ¿Qué expresión devuelve `false`?
   - **Opciones**:
     - `A`: `"10" == 10`
     - `B`: `Number("10") === 10`
     - `C`: `Number.isNaN(Number("hola"))`
     - `D`: `"10" === 10`
   - **Respuesta correcta**: `D`
   - **Explicación**: El operador `===` compara tanto tipo como valor sin coerción implícita, por lo que `"10"` (`string`) no es estrictamente igual a `10` (`number`).

4. **`js-u1-q4`** *(Tema: Alcance de bloque)*
   - **Enunciado**: ¿Qué imprime este bloque con `const`?
   - **codeSnippet**:
```javascript
const rol = "invitado";
{
  const rol = "editor";
}
console.log(rol);
```
   - **Opciones**:
     - `A`: `editor`
     - `B`: `invitado`
     - `C`: `undefined`
     - `D`: Lanza `SyntaxError` por nombre duplicado.
   - **Respuesta correcta**: `B`
   - **Explicación**: Cada bloque `{ ... }` crea un ámbito propio para `let` y `const`; el `rol` interno no sobrescribe al externo.

5. **`js-u1-q5`** *(Tema: Inmutabilidad de `String`)*
   - **Enunciado**: Si `const texto = "  hola  ";` y ejecutamos `texto.trim();`, ¿qué contiene `texto` después?
   - **Opciones**:
     - `A`: `"hola"` sin espacios.
     - `B`: `undefined` porque `.trim()` vacía la cadena.
     - `C`: `"  hola  "` porque las cadenas son inmutables y `.trim()` devuelve una copia nueva.
     - `D`: Un arreglo `["hola"]`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Los valores primitivos como `string` son inmutables; debes guardar el valor retornado por `.trim()` en una variable o usarlo directamente.

6. **`js-u1-q6`** *(Tema: Métodos de cadena)*
   - **Enunciado**: ¿Qué devuelve `"A-B-C".split("-")[1]`?
   - **Opciones**:
     - `A`: `"A"`
     - `B`: `"B"`
     - `C`: `"C"`
     - `D`: `"-"`
   - **Respuesta correcta**: `B`
   - **Explicación**: `.split("-")` genera `["A", "B", "C"]`, cuyo índice `1` corresponde al segundo elemento (`"B"`).

7. **`js-u1-q7`** *(Tema: Trampa de `lastIndex` con bandera `g`)*
   - **Enunciado**: Si defines `const re = /\d+/g;` y llamas `re.test("v1")` dos veces seguidas, ¿por qué la segunda devuelve `false`?
   - **Opciones**:
     - `A`: Porque la bandera `g` hace que `re.lastIndex` avance tras la primera coincidencia y la segunda empiece después del final de `"v1"`.
     - `B`: Porque `.test()` destruye la expresión regular al primer uso.
     - `C`: Porque `\d+` solo funciona en modo `i`.
     - `D`: Porque `"v1"` es inmutable y cambia de tipo tras el primer `.test()`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Las `RegExp` con bandera `g` (o `y`) mantienen estado en `lastIndex`; para validaciones repetidas con `.test()`, omite la bandera `g`.

8. **`js-u1-q8`** *(Tema: Escapes y banderas en `RegExp`)*
   - **Enunciado**: ¿Qué expresión regular exige un punto literal antes de `"txt"` y cuenta correctamente caracteres Unicode fuera del BMP?
   - **Opciones**:
     - `A`: `/^.+.txt$/`
     - `B`: `/^.+\.txt$/g`
     - `C`: `/^[a-z]+.txt$/i`
     - `D`: `/^.+\.txt$/u`
   - **Respuesta correcta**: `D`
   - **Explicación**: `\.` escapa el punto para que no coincida con cualquier carácter, y la bandera `u` activa la semántica Unicode completa en `.` y rangos.

##### Parte 2 — Práctica (4 retos integradores)

1. **`js-u1-p1` — Limpiador de código de pedido**
   - **Enunciado**: Recibes `crudo = "  ord-408-ok  "`. Quita los espacios externos, pasa el texto a mayúsculas, separa por `"-"` y muestra el número de orden y el estado usando un template literal: `Orden 408: OK`.
   - **initialCode**:
```javascript
const crudo = "  ord-408-ok  ";
// Normaliza, divide y muestra "Orden 408: OK"
```
   - **expectedOutput**:
```text
Orden 408: OK
```
   - **Validación**: `mustContain`: `[".trim()", ".toUpperCase()", ".split(", "${"]` | `mustNotContain`: `["var"]` | `hiddenValidation`: verifica que no sea una cadena estática literal.
   - **hint**: `const partes = crudo.trim().toUpperCase().split("-");` coloca `"408"` en `partes[1]` y `"OK"` en `partes[2]`.

2. **`js-u1-p2` — Conversión segura de tarifa y recargo**
   - **Enunciado**: Tienes `baseTexto = "120"` y `recargoTexto = "15"`. Convierte ambos con `Number()`, calcula el total en `let total`, súmale un ajuste fijo de `5` y verifica si `total === 140`. Imprime `total` y la comparación booleana separados por un espacio.
   - **initialCode**:
```javascript
const baseTexto = "120";
const recargoTexto = "15";
// Convierte, suma, ajusta +5 y valida con ===
```
   - **expectedOutput**:
```text
140 true
```
   - **Validación**: `mustContain`: `["Number(", "let total", "==="]` | `mustNotContain`: `["var", "=="]` | `hiddenValidation`: asegura cálculo numérico real.
   - **hint**: `let total = Number(baseTexto) + Number(recargoTexto); total += 5;`.

3. **`js-u1-p3` — Registro de acceso con alcance aislado**
   - **Enunciado**: Declara `const usuario = "Nora"` en el ámbito principal. Dentro de un bloque `{ ... }`, declara `const rol = "admin"` y muestra `[admin] Nora`. Fuera del bloque, muestra `Sesión finalizada: Nora`.
   - **initialCode**:
```javascript
const usuario = "Nora";
{
  // Declara rol aquí y muestra "[admin] Nora"
}
// Muestra "Sesión finalizada: Nora"
```
   - **expectedOutput**:
```text
[admin] Nora
Sesión finalizada: Nora
```
   - **Validación**: `mustContain`: `["const usuario", "const rol", "${"]` | `mustNotContain`: `["var"]` | `hiddenValidation`: comprueba que `rol` esté declarado dentro del bloque `{ ... }`.
   - **hint**: Dentro de `{ ... }` usa `const rol = "admin"; console.log(\`[${rol}] ${usuario}\`);`.

4. **`js-u1-p4` — Extractor de ticket y estado con `RegExp`**
   - **Enunciado**: Dada `linea = "  ticket=INC-709 estado=abierto  "`, limpia espacios externos con `.trim()`, aplica `.match(/ticket=([A-Z]+-\d+)\s+estado=([a-z]+)/i)` para capturar el código y el estado, e imprime `INC-709 -> ABIERTO`.
   - **initialCode**:
```javascript
const linea = "  ticket=INC-709 estado=abierto  ";
// Usa .trim(), .match() con grupos de captura y .toUpperCase()
```
   - **expectedOutput**:
```text
INC-709 -> ABIERTO
```
   - **Validación**: `mustContain`: `[".trim()", ".match(", ".toUpperCase()", "${"]` | `mustNotContain`: `["var"]` | `hiddenValidation`: comprueba extracción desde grupos `m[1]` y `m[2]`.
   - **hint**: `const m = linea.trim().match(/ticket=([A-Z]+-\d+)\s+estado=([a-z]+)/i);` deja `"INC-709"` en `m[1]` y `"abierto"` en `m[2]`.

---

### Unidad 2: Control de flujo y operadores modernos (`control-de-flujo-js`)

#### Lección U2-L01: Condicionales `if`/`else if`/`else`, `switch` y operador ternario

- **Código**: `U2-L01`
- **Título**: Condicionales `if`/`else if`/`else`, `switch` y operador ternario
- **previousTitles**: `["Tomar decisiones con if", "Rutas de Ramificación", "Elegir entre opciones con switch", "El Cuadro de Distribución"]`
- **Duración estimada**: 15 min
- **xpReward**: 150
- **Prerequisito**: `U1-L05`

##### Objetivo pedagógico
Dirigir el flujo del programa entre múltiples ramas exclusivas usando `if`/`else if`/`else`, evaluar casos discretos legibles con `switch` (incluyendo `break` y `default`), y expresar asignaciones simples binarias mediante el operador ternario (`condición ? a : b`).

##### Contexto práctico
Las reglas de negocio rara vez son lineales: calcular el costo de envío según rangos de compra, despachar comandos de una CLI según su código o etiquetar si un usuario está activo o suspendido.

##### Teoría detallada
Para decidir qué bloque ejecutar:
- **`if / else if / else`**: evalúa condiciones booleanas en orden estricto de arriba abajo y ejecuta **solo el primer bloque** cuya condición resulte verdadera. `else` actúa como respaldo final si ninguna condición anterior coincidió. Resulta ideal para **rangos** (`edad >= 18`, `puntaje >= 90`) o condiciones combinadas.
- **`switch (expresion)`**: compara `expresion` con cada `case valor:` usando **igualdad estricta (`===`)**. Es fundamental incluir `break;` al final de cada caso para evitar el *fall-through* (seguir ejecutando los casos inferiores por accidente). `default:` maneja cualquier valor no previsto.
- **Operador ternario (`condicion ? valorSi : valorNo`)**: es una **expresión** (no una sentencia) que devuelve uno de dos valores. Úsalo para asignaciones cortas y legibles; si necesitas varias líneas o más de dos ramas, prefiere `if/else` para no sacrificar claridad.

##### Comparación / Errores comunes (`comparison`)
- **Olvidar `break` en `switch`**: provoca que tras coincidir `case "A"`, también se ejecute el cuerpo de `case "B"` y `default` hasta encontrar un `break`.
- **Orden invertido en `else if` de rangos**: comprobar `nota >= 60` antes que `nota >= 90` atrapa un `95` en la primera rama y nunca alcanza la segunda. Ordena los rangos de mayor a menor (o de menor a mayor de forma excluyente).
- **Anidar ternarios en cadena**: `a ? b : c ? d : e` reduce drásticamente la legibilidad frente a `if/else if/else`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Evaluación de rangos (`if/else if`)**: con `peso = 12`, `peso <= 5` es `false`, avanza a `peso <= 15` (`true`), asigna `"Estándar"` y salta el resto de ramas.
2. **Despacho discreto (`switch`)**: `comando = "P"` salta directo a `case "P"`, asigna `"Pausado"` y `break` sale inmediatamente del `switch`.
3. **Sin `break` (*fall-through*)**: si falta `break` en `case "P"`, la ejecución cae en `default` y sobrescribe `"Pausado"`.
4. **Ternario como expresión**: `const etiqueta = stock > 0 ? "Disponible" : "Agotado";` evalúa la condición y entrega un valor directo.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u2-l1-example-1`) — Clasificación de rangos con `if/else if/else` y ternario**
Evaluamos un puntaje de mayor a menor y usamos un ternario para mostrar el estado de aprobación.
```javascript
const puntaje = 84;
let categoria;

if (puntaje >= 90) {
  categoria = "Sobresaliente";
} else if (puntaje >= 70) {
  categoria = "Aprobado";
} else {
  categoria = "En progreso";
}

const insignia = puntaje >= 70 ? "SI" : "NO";
console.log(`${categoria} | Avanza: ${insignia}`);
```
`expectedOutput`:
```text
Aprobado | Avanza: SI
```

**Ejemplo 2 (`js-u2-l1-example-2`) — Enrutamiento de acciones con `switch`**
Mapeamos códigos de operación de una API interna con un caso por defecto seguro.
```javascript
const metodo = "POST";
let permiso;

switch (metodo) {
  case "GET":
    permiso = "lectura";
    break;
  case "POST":
  case "PUT":
    permiso = "escritura";
    break;
  default:
    permiso = "desconocido";
}

console.log(`Permiso requerido: ${permiso}`);
```
`expectedOutput`:
```text
Permiso requerido: escritura
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u2-l1-ex1` — Etiqueta de envío con operador ternario**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir una asignación directa con el operador ternario `? :`.
   - **Enunciado**: Si `totalCompra` es mayor o igual a `50`, `envio` debe valer `"gratis"`; de lo contrario, `"5 USD"`. Usa el operador ternario e imprime `envio`.
   - **initialCode**:
```javascript
const totalCompra = 65;
const envio = ""; // Usa el operador ternario
console.log(envio);
```
   - **expectedOutput**:
```text
gratis
```
   - **Validación**: `mustContain`: `["?", ":"]` | `mustNotContain`: `["if"]` | `hiddenValidation`: verifica el uso del operador ternario con el umbral `50`.
   - **hint**: `const envio = totalCompra >= 50 ? "gratis" : "5 USD";`.

2. **`js-u2-l1-ex2` — Traductor de códigos HTTP con `switch`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Implementar `switch` con múltiples `case`, `break` y `default`.
   - **Enunciado**: Evalúa `codigo` con `switch`: para `200` asigna `"OK"`, para `404` asigna `"No encontrado"`, para `500` asigna `"Error interno"`, y en `default` asigna `"Otro"`. Imprime `mensaje` para `codigo = 404`.
   - **initialCode**:
```javascript
const codigo = 404;
let mensaje = "";
// Implementa el switch sobre codigo
console.log(mensaje);
```
   - **expectedOutput**:
```text
No encontrado
```
   - **Validación**: `mustContain`: `["switch", "case", "break", "default"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el manejo de `200`, `404`, `500` y `default`.
   - **hint**: No olvides colocar `break;` al final de cada `case` para evitar que caiga en `default`.

3. **`js-u2-l1-ex3` — Reparar orden de rangos y `break` faltante**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un `else if` mal ordenado y un `switch` sin `break`.
   - **Enunciado**: Con `temperatura = 35` debería imprimirse `"Alta"` y con `zona = "B"` debería imprimirse `"Bodega B"`, pero el código tiene dos fallos clásicos. Corrígelos para obtener `Alta - Bodega B`.
   - **initialCode**:
```javascript
const temperatura = 35;
let alerta;
if (temperatura >= 20) {
  alerta = "Media";
} else if (temperatura >= 30) {
  alerta = "Alta";
} else {
  alerta = "Baja";
}

const zona = "B";
let ubicacion;
switch (zona) {
  case "A":
    ubicacion = "Bodega A";
  case "B":
    ubicacion = "Bodega B";
  default:
    ubicacion = "Sin asignar";
}

console.log(`${alerta} - ${ubicacion}`);
```
   - **expectedOutput**:
```text
Alta - Bodega B
```
   - **Validación**: `mustContain`: `["if", "switch", "break"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que tanto `temperatura >= 30` vaya primero como que `switch` incluya `break`.
   - **hint**: Evalúa `temperatura >= 30` antes que `temperatura >= 20`, y agrega `break;` en `case "A"` y `case "B"`.

4. **`js-u2-l1-ex4` — Calculadora de tarifa por edad y plan**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `switch` para categorías discretas con `if/else` y ternario para reglas de negocio.
   - **Enunciado**: Para `plan = "pro"` y `edad = 16`: primero usa `switch` sobre `plan` para fijar `base` (`"basico"` → `10`, `"pro"` → `20`, `default` → `0`). Luego aplica descuento con un ternario: si `edad < 18`, `final = base - 5`, si no, `final = base`. Imprime `Plan pro: 15 USD`.
   - **initialCode**:
```javascript
const plan = "pro";
const edad = 16;
let base = 0;
// Usa switch para base, luego ternario para final e imprime el resultado
```
   - **expectedOutput**:
```text
Plan pro: 15 USD
```
   - **Validación**: `mustContain`: `["switch", "break", "?", ":"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma cálculo dinámico basado en `plan` y `edad`.
   - **hint**: `const final = edad < 18 ? base - 5 : base;` y luego `console.log(\`Plan ${plan}: ${final} USD\`);`.

---

#### Lección U2-L02: Truthy/Falsy, corto circuito (`&&`, `||`), nullish coalescing (`??`) y optional chaining (`?.`)

- **Código**: `U2-L02`
- **Título**: Truthy/Falsy, corto circuito (`&&`, `||`), nullish coalescing (`??`) y optional chaining (`?.`)
- **previousTitles**: `["Combinar condiciones y paridad", "Omisión de Seguridad"]`
- **Duración estimada**: 16 min
- **xpReward**: 150
- **Prerequisito**: `U2-L01`

##### Objetivo pedagógico
Comprender los seis valores *falsy* de JavaScript, aplicar evaluación en cortocircuito con `&&` y `||`, elegir `??` cuando `0`, `""` o `false` son datos válidos, y acceder de forma segura a propiedades o métodos anidados con `?.`.

##### Contexto práctico
Cuando recibes configuraciones parciales desde una API (`{ limite: 0, perfil: null }`), usar `config.limite || 10` sobrescribe erróneamente el `0` por `10`, y leer `usuario.direccion.ciudad` cuando `direccion` falta hace caer todo el proceso con un `TypeError`.

##### Teoría detallada
En contextos booleanos (`if`, `!`, `&&`, `||`), JavaScript evalúa cualquier valor como verdadero (*truthy*) salvo exactamente **6 valores *falsy*** principales (más `-0`/`0n`):
- `false`, `0`, `""` (cadena vacía), `null`, `undefined` y `NaN`.
Todo lo demás —incluidos `"0"`, `"false"`, `[]` y `{}`— es **truthy**.

Los operadores lógicos funcionan por **cortocircuito** (dejan de evaluar en cuanto conocen el resultado) y devuelven uno de los operandos reales:
- **`a && b`**: si `a` es *falsy*, devuelve `a` sin evaluar `b`; si `a` es *truthy*, devuelve `b`.
- **`a || b`**: si `a` es *truthy*, devuelve `a`; si es *falsy*, devuelve `b`.
- **Nullish coalescing (`a ?? b`)**: solo recurre a `b` cuando `a` es **`null` o `undefined`**, preservando `0`, `""` y `false` como valores legítimos.
- **Optional chaining (`obj?.prop`)**: si `obj` es `null` o `undefined`, detiene la cadena y devuelve `undefined` en lugar de lanzar `TypeError`. Se combina naturalmente con `??`: `usuario?.ciudad ?? "Sin ciudad"`.

##### Comparación / Errores comunes (`comparison`)
- **`||` frente a `??` con el número `0` o cadena `""`**: `0 || 10` devuelve `10`, mientras que `0 ?? 10` conserva `0`. Usa `??` para valores por defecto numéricos o booleanos.
- **Asumir que `[]` o `{}` son *falsy***: en JavaScript `Boolean([])` es `true`. Para saber si un arreglo está vacío comprueba `arr.length === 0`.
- **Abusar de `?.` en la raíz no declarada**: `noExiste?.prop` lanza `ReferenceError` si la variable ni siquiera fue declarada; `?.` protege valores que existen como `null` o `undefined`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Clasificación truthy/falsy**: `0` y `""` son *falsy*; `"0"` y `[]` son *truthy*.
2. **Trampa con `||`**: `intentos = 0` → `intentos || 3` descarta el `0` porque es *falsy* y devuelve `3`.
3. **Rescate con `??`**: `intentos ?? 3` comprueba si `0` es `null`/`undefined` (no lo es) y devuelve `0`.
4. **Cadena segura `?.` + `??`**: `pedido.envio?.ciudad ?? "Local"` detecta `envio === null`, corta la lectura devolviendo `undefined`, y `??` entrega `"Local"`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u2-l2-example-1`) — Diferencia práctica entre `||` y `??`**
Observa cómo `??` respeta `0` y `false`, mientras que `||` los reemplaza por el respaldo.
```javascript
const reintentos = 0;
const silencio = false;
const alias = undefined;

console.log(reintentos || 5, reintentos ?? 5);
console.log(silencio || true, silencio ?? true);
console.log(alias ?? "anónimo");
```
`expectedOutput`:
```text
5 0
true false
anónimo
```

**Ejemplo 2 (`js-u2-l2-example-2`) — Optional chaining `?.` con respaldo `??` y `&&`**
Leemos datos opcionales sin riesgo de `TypeError` y verificamos dos condiciones con `&&`.
```javascript
const perfil = { nombre: "Elena", ajustes: null };
const ciudad = perfil.ajustes?.ciudad ?? "No definida";
const puedeEntrar = Boolean(perfil.nombre) && perfil.ajustes === null;

console.log(`${perfil.nombre} | ${ciudad} | ${puedeEntrar}`);
```
`expectedOutput`:
```text
Elena | No definida | true
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u2-l2-ex1` — Identificar truthy y falsy con `Boolean()`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Predecir la evaluación booleana de valores límite (`0`, `"0"`, `""`, `[]`).
   - **Enunciado**: Imprime en una línea separados por espacios el resultado de `Boolean()` para `0`, `"0"`, `""` y `[]`.
   - **initialCode**:
```javascript
// Imprime Boolean(0), Boolean("0"), Boolean("") y Boolean([])
```
   - **expectedOutput**:
```text
false true false true
```
   - **Validación**: `mustContain`: `["Boolean("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que se evalúen los cuatro valores con `Boolean()`.
   - **hint**: Una cadena no vacía como `"0"` y un arreglo vacío `[]` siempre son *truthy*.

2. **`js-u2-l2-ex2` — Preservar `0` y `""` con `??`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Elegir `??` sobre `||` para valores por defecto cuando `0` o `""` son válidos.
   - **Enunciado**: Tienes `descuento = 0`, `nota = ""` y `cupon = null`. Asigna los valores efectivos usando `??` con respaldos `10`, `"sin nota"` y `"BIENVENIDA"`, e imprímelos separados por `" | "`.
   - **initialCode**:
```javascript
const descuento = 0;
const nota = "";
const cupon = null;
// Aplica ?? a cada variable e imprime "0 | sin nota | BIENVENIDA"
```
   - **expectedOutput**:
```text
0 | sin nota | BIENVENIDA
```
   - **Validación**: `mustContain`: `["??"]` | `mustNotContain`: `["||"]` | `hiddenValidation`: exige usar `??` y no `||` ni literales fijos.
   - **hint**: `const descFinal = descuento ?? 10;` mantiene `0` intacto.

3. **`js-u2-l2-ex3` — Evitar `TypeError` en objeto anidado ausente**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Refactorizar accesos inseguros mediante `?.` y `??`.
   - **Enunciado**: La línea `const correo = cuenta.contacto.correo;` falla porque `contacto` es `undefined`. Corrígela usando `?.` y `??` para mostrar `"Sin correo"` si falta.
   - **initialCode**:
```javascript
const cuenta = { id: 12 };
const correo = cuenta.contacto.correo;
console.log(correo);
```
   - **expectedOutput**:
```text
Sin correo
```
   - **Validación**: `mustContain`: `["?.", "??"]` | `mustNotContain`: `[]` | `hiddenValidation`: valida lectura encadenada segura sobre `cuenta`.
   - **hint**: Escribe `cuenta.contacto?.correo ?? "Sin correo"`.

4. **`js-u2-l2-ex4` — Regla de acceso por cortocircuito y respaldo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `&&`, `?.` y `??` en una verificación realista de sesión.
   - **Enunciado**: Dado `sesion = { activa: true, limites: { maxPeticiones: 0 }, rol: undefined }`: calcula `permitido = sesion.activa && (sesion.limites?.maxPeticiones ?? 5) === 0` y `rolFinal = sesion.rol ?? "lector"`. Imprime `${permitido} - ${rolFinal}`.
   - **initialCode**:
```javascript
const sesion = { activa: true, limites: { maxPeticiones: 0 }, rol: undefined };
// Calcula permitido y rolFinal e imprime "true - lector"
```
   - **expectedOutput**:
```text
true - lector
```
   - **Validación**: `mustContain`: `["&&", "?.", "??"]` | `mustNotContain`: `["||"]` | `hiddenValidation`: confirma que el cálculo evalúe `sesion.limites?.maxPeticiones` con `??`.
   - **hint**: Rodea `(sesion.limites?.maxPeticiones ?? 5)` con paréntesis antes de comparar `=== 0`.

---

#### Lección U2-L03: Bucles clásicos y modernos (`for`, `while`, `for...of`, `break` y `continue`)

- **Código**: `U2-L03`
- **Título**: Bucles clásicos y modernos (`for`, `while`, `for...of`, `break` y `continue`)
- **previousTitles**: `["Repetir instrucciones con for", "Ciclos de Bucle", "Repetir mientras una condición sea verdadera", "Evitar el Bucle Infinito", "Salir de un bucle con break", "Cuestionario de Puerta Lógica"]`
- **Duración estimada**: 16 min
- **xpReward**: 150
- **Prerequisito**: `U2-L02`

##### Objetivo pedagógico
Elegir el bucle adecuado según el problema: `for` clásico para rangos numéricos o índices, `while` cuando depende de una condición variable, y `for...of` para recorrer arreglos o cadenas limpiamente; además de controlar iteraciones con `break` y `continue`.

##### Contexto práctico
Procesar lotes de pedidos, buscar la primera alarma crítica en un historial de sensores o calcular totales omitiendo registros cancelados requiere repetir pasos con límites claros y salidas controladas.

##### Teoría detallada
JavaScript ofrece tres estructuras principales de repetición:
1. **`for (inicialización; condición; actualización)`**: concentra el contador en la cabecera. Ideal cuando sabes cuántas veces iterar o necesitas el índice numérico (`for (let i = 0; i < 5; i++)`).
2. **`while (condición)`**: repite el bloque mientras la condición siga siendo verdadera. Útil cuando el número de pasos no es fijo de antemano (por ejemplo, dividir un monto o consumir intentos hasta cumplir una meta). Debes asegurarte de modificar la variable de control dentro del cuerpo para evitar un bucle infinito.
3. **`for (const elemento of iterable)`**: forma moderna y legible de recorrer directamente los valores de un arreglo o caracteres de un `string` sin manejar índices manuales.

Para controlar el flujo interno de cualquier bucle:
- **`continue`**: salta el resto de la iteración actual y pasa inmediatamente a la siguiente vuelta.
- **`break`**: interrumpe por completo el bucle actual y continúa tras la llave de cierre.

##### Comparación / Errores comunes (`comparison`)
- **Bucle `while` infinito**: olvidar actualizar el contador o hacerlo en dirección contraria (`intentos++` cuando la condición es `intentos > 0`) bloquea el programa hasta agotar el tiempo límite.
- **Error *off-by-one* (`<=` vs `<`)**: recorrer un arreglo de longitud `n` con `i <= arr.length` intenta leer `arr[n]`, que es `undefined`. Para índices válidos usa `i < arr.length` o prefiere `for...of`.
- **Usar `for...in` en arreglos**: `for...in` recorre claves enumerables como texto (incluidas propiedades extra), mientras que `for...of` recorre los valores en orden.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Cabecera `for`**: `let i = 1` inicia → evalúa `i <= 4` → ejecuta el cuerpo → ejecuta `i++` al final de cada vuelta.
2. **Salto con `continue`**: si `i === 2`, `continue` omite el `console.log(i)` y salta directo a `i++` (`i` pasa a `3`).
3. **Parada con `break`**: si `i === 4`, `break` termina el bucle antes de imprimir `4`.
4. **Recorrido `for...of`**: en `for (const letra of "JS")`, `letra` toma `"J"` y luego `"S"` sin índices manuales.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u2-l3-example-1`) — `for...of` filtrando y deteniendo con `continue` y `break`**
Omitimos lecturas inválidas (`null`) y detenemos la búsqueda al detectar `"STOP"`.
```javascript
const eventos = ["OK", null, "WARN", "STOP", "OK"];
const registrados = [];

for (const evento of eventos) {
  if (evento === null) continue;
  if (evento === "STOP") break;
  registrados.push(evento);
}

console.log(registrados.join(", "));
```
`expectedOutput`:
```text
OK, WARN
```

**Ejemplo 2 (`js-u2-l3-example-2`) — `for` clásico y `while` con convergencia**
Sumamos múltiplos con `for` y contamos pasos de reducción a la mitad con `while`.
```javascript
let suma = 0;
for (let n = 2; n <= 6; n += 2) {
  suma += n;
}

let energia = 16;
let pasos = 0;
while (energia > 2) {
  energia /= 2;
  pasos++;
}

console.log(`Suma: ${suma} | Pasos: ${pasos}`);
```
`expectedOutput`:
```text
Suma: 12 | Pasos: 3
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u2-l3-ex1` — Suma acumulada con `for`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir un bucle `for` con inicio, límite inclusivo y acumulador.
   - **Enunciado**: Usa un bucle `for` del `1` al `5` (ambos incluidos) para sumar todos los números en `total` e imprime el resultado.
   - **initialCode**:
```javascript
let total = 0;
// Suma del 1 al 5 con for
console.log(total);
```
   - **expectedOutput**:
```text
15
```
   - **Validación**: `mustContain`: `["for"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el acumulador sume mediante bucle.
   - **hint**: `for (let i = 1; i <= 5; i++) { total += i; }`.

2. **`js-u2-l3-ex2` — Contar vocales con `for...of`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Iterar caracteres de una cadena con `for...of`.
   - **Enunciado**: Recorre `palabra = "codenexus"` con `for...of` y cuenta cuántas vocales (`"aeiou".includes(letra)`) contiene. Imprime la cantidad total.
   - **initialCode**:
```javascript
const palabra = "codenexus";
let vocales = 0;
// Recorre palabra con for...of y cuenta las vocales
console.log(vocales);
```
   - **expectedOutput**:
```text
4
```
   - **Validación**: `mustContain`: `["for", "of"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica recorrido `for...of` sobre `palabra`.
   - **hint**: En cada iteración comprueba `if ("aeiou".includes(letra)) vocales++;`.

3. **`js-u2-l3-ex3` — Reparar bucle `while` sin avance y `continue` mal puesto**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Evitar bucles infinitos al usar `continue` dentro de `while`.
   - **Enunciado**: Este `while` quiere imprimir los números del `1` al `5` saltando el `3`, pero si `n === 3` ejecuta `continue` **antes** de incrementar `n`, quedando atrapado infinitamente. Corrige el orden para evitar el bucle infinito y mostrar `1 2 4 5` en una línea.
   - **initialCode**:
```javascript
let n = 0;
const salida = [];
while (n < 5) {
  if (n === 3) {
    continue;
  }
  n++;
  salida.push(n);
}
console.log(salida.join(" "));
```
   - **expectedOutput**:
```text
1 2 4 5
```
   - **Validación**: `mustContain`: `["while", "continue"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma que el bucle `while` termine rápidamente y genere `1 2 4 5`.
   - **hint**: Mueve `n++;` antes del `if (n === 3)` para que el contador siempre avance antes de saltar.

4. **`js-u2-l3-ex4` — Buscador de umbral con `break` y `continue`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `for...of`, filtrado con `continue` y detención temprana con `break`.
   - **Enunciado**: Recorre `lotes = [10, -5, 25, 40, 15]` acumulando en `suma`: ignora números negativos con `continue` y detén el bucle con `break` en cuanto `suma` sea mayor o igual a `50` (después de sumar el elemento que alcanzó el umbral). Imprime `${suma} en ${contados} lotes`.
   - **initialCode**:
```javascript
const lotes = [10, -5, 25, 40, 15];
let suma = 0;
let contados = 0;
// Recorre con for...of, ignora negativos, detén al llegar a >= 50
console.log(`${suma} en ${contados} lotes`);
```
   - **expectedOutput**:
```text
75 en 3 lotes
```
   - **Validación**: `mustContain`: `["for", "of", "continue", "break"]` | `mustNotContain`: `[]` | `hiddenValidation`: valida uso real de `continue` y `break` dentro del recorrido.
   - **hint**: Primero verifica `if (lote < 0) continue;`, luego suma y cuenta, y al final verifica `if (suma >= 50) break;`.

---

#### Examen de la Unidad 2: Control de flujo y operadores modernos

- **Título**: Evaluación: Control de flujo y operadores modernos
- **Descripción**: Evalúa la selección correcta de condicionales (`if`, `switch`, ternario), operadores modernos (`??`, `?.`, cortocircuito) y bucles controlados.
- **passingScore**: 70
- **xpReward**: 250

##### Parte 1 — Teoría (6 preguntas)

1. **`js-u2-q1`** *(Tema: `switch` y `break`)*
   - **Enunciado**: ¿Qué imprime el siguiente bloque `switch` al faltar un `break`?
   - **codeSnippet**:
```javascript
const nivel = 2;
let etiqueta = "";
switch (nivel) {
  case 1: etiqueta += "A";
  case 2: etiqueta += "B";
  case 3: etiqueta += "C"; break;
  default: etiqueta += "D";
}
console.log(etiqueta);
```
   - **Opciones**:
     - `A`: `B`
     - `B`: `BC`
     - `C`: `BCD`
     - `D`: `ABC`
   - **Respuesta correcta**: `B`
   - **Explicación**: Coincide con `case 2`, concatena `"B"`, cae en `case 3` por ausencia de `break`, concatena `"C"` y ahí se detiene por el `break`.

2. **`js-u2-q2`** *(Tema: Nullish coalescing `??` vs `||`)*
   - **Enunciado**: Si `const stock = 0;`, ¿qué devuelven `stock || 5` y `stock ?? 5` respectivamente?
   - **Opciones**:
     - `A`: `0` y `5`
     - `B`: `0` y `0`
     - `C`: `5` y `5`
     - `D`: `5` y `0`
   - **Respuesta correcta**: `D`
   - **Explicación**: `0` es *falsy*, por lo que `||` toma el respaldo `5`. En cambio, `??` solo sustituye `null` o `undefined`, manteniendo `0`.

3. **`js-u2-q3`** *(Tema: Truthy y falsy)*
   - **Enunciado**: ¿Cuál de los siguientes valores se evalúa como **truthy** en un `if`?
   - **Opciones**:
     - `A`: `"false"`
     - `B`: `NaN`
     - `C`: `""`
     - `D`: `0`
   - **Respuesta correcta**: `A`
   - **Explicación**: Cualquier cadena no vacía —incluso `"false"` o `"0"`— es *truthy* en JavaScript.

4. **`js-u2-q4`** *(Tema: Optional chaining `?.`)*
   - **Enunciado**: ¿Qué produce `const obj = { a: null }; console.log(obj.a?.b ?? "vacío");`?
   - **Opciones**:
     - `A`: Lanza `TypeError`
     - `B`: `undefined`
     - `C`: `"vacío"`
     - `D`: `null`
   - **Respuesta correcta**: `C`
   - **Explicación**: `obj.a?.b` se corta limpiamente devolviendo `undefined` porque `obj.a` es `null`, y `??` entrega `"vacío"`.

5. **`js-u2-q5`** *(Tema: `continue` vs `break`)*
   - **Enunciado**: ¿Cuál es la diferencia exacta entre `continue` y `break` dentro de un bucle `for`?
   - **Opciones**:
     - `A`: Ambos terminan el bucle por completo.
     - `B`: `continue` reinicia el contador a `0` y `break` pausa el bucle.
     - `C`: `continue` salta a la siguiente iteración (ejecutando la actualización) y `break` sale del bucle inmediatamente.
     - `D`: `continue` solo funciona en `while` y `break` solo en `switch`.
   - **Respuesta correcta**: `C`
   - **Explicación**: `continue` omite el resto del cuerpo en la vuelta actual y evalúa la siguiente iteración; `break` aborta todo el bucle.

6. **`js-u2-q6`** *(Tema: `for...of`)*
   - **Enunciado**: ¿Qué recorre `for (const item of ["x", "y"])` en cada iteración?
   - **Opciones**:
     - `A`: Los índices `"0"` y `"1"` como cadenas.
     - `B`: Los valores `"x"` y `"y"` directamente.
     - `C`: Pares `[0, "x"]` y `[1, "y"]`.
     - `D`: La longitud del arreglo.
   - **Respuesta correcta**: `B`
   - **Explicación**: `for...of` itera directamente sobre los valores de cualquier objeto iterable, como arreglos o cadenas.

##### Parte 2 — Práctica (3 retos integradores)

1. **`js-u2-p1` — Clasificador de alertas con `switch` y ternario**
   - **Enunciado**: Dado `codigo = "W"` y `silenciada = false`: usa `switch` para mapear `"E"` → `"Error"`, `"W"` → `"Advertencia"`, `"I"` → `"Info"`, `default` → `"Desconocida"`. Luego usa un ternario sobre `silenciada` para imprimir `"[SILENCIADA] ..."` o `"[ACTIVA] ..."`.
   - **initialCode**:
```javascript
const codigo = "W";
const silenciada = false;
// Traduce el código con switch, aplica el ternario e imprime "[ACTIVA] Advertencia"
```
   - **expectedOutput**:
```text
[ACTIVA] Advertencia
```
   - **Validación**: `mustContain`: `["switch", "break", "?", ":"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica derivación dinámica de `codigo` y `silenciada`.
   - **hint**: Construye el prefijo con `const estado = silenciada ? "SILENCIADA" : "ACTIVA";`.

2. **`js-u2-p2` — Lector seguro de configuración de red**
   - **Enunciado**: Recibes `cfg = { servidor: { puerto: 0, host: undefined } }`. Obtén `puerto` usando `?.` y `??` con respaldo `3000`, y `host` con respaldo `"localhost"`. Calcula `listo = puerto >= 0 && Boolean(host)`. Imprime `${host}:${puerto} (${listo})`.
   - **initialCode**:
```javascript
const cfg = { servidor: { puerto: 0, host: undefined } };
// Extrae puerto y host con ?. y ??, valida con && e imprime "localhost:0 (true)"
```
   - **expectedOutput**:
```text
localhost:0 (true)
```
   - **Validación**: `mustContain`: `["?.", "??", "&&"]` | `mustNotContain`: `["||"]` | `hiddenValidation`: asegura que `puerto: 0` no sea reemplazado por `3000`.
   - **hint**: `const puerto = cfg.servidor?.puerto ?? 3000;`.

3. **`js-u2-p3` — Auditoría de lecturas con `for...of`**
   - **Enunciado**: Recorre `lecturas = [12, 0, -3, 18, 999, 20]` con `for...of`: omite valores `<= 0` usando `continue`, detente con `break` si encuentras `999` (centinela de fin), y suma los valores válidos. Imprime `Total válido: 30`.
   - **initialCode**:
```javascript
const lecturas = [12, 0, -3, 18, 999, 20];
let total = 0;
// Procesa lecturas con for...of, continue y break
console.log(`Total válido: ${total}`);
```
   - **expectedOutput**:
```text
Total válido: 30
```
   - **Validación**: `mustContain`: `["for", "of", "continue", "break"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba que `999` interrumpe antes de sumar `20`.
   - **hint**: Comprueba `if (valor === 999) break;` antes o después de filtrar `if (valor <= 0) continue;`.

---

### Unidad 3: Funciones, closures y orden superior (`funciones-y-closures`)

#### Lección U3-L01: Declaración, expresión y parámetros por defecto / rest (`...args`)

- **Código**: `U3-L01`
- **Título**: Declaración, expresión y parámetros por defecto / rest (`...args`)
- **previousTitles**: `["Definir y llamar una función", "Subrutinas", "Asignar un valor por defecto a un parámetro", "Parámetros por Defecto"]`
- **Duración estimada**: 15 min
- **xpReward**: 150
- **Prerequisito**: `U2-L03`

##### Objetivo pedagógico
Definir funciones reutilizables mediante declaración (`function nombre()`) y expresión (`const fn = function()`), retornar resultados con `return`, asignar valores por defecto a parámetros opcionales y agrupar argumentos variables con parámetros *rest* (`...args`).

##### Contexto práctico
Un servicio de facturación necesita calcular totales tanto para dos artículos como para diez, aplicando una tasa de impuesto predeterminada cuando el cliente no especifica una región especial.

##### Teoría detallada
Una **función** encapsula una tarea reutilizable: recibe entradas (**parámetros**), procesa lógica y entrega un resultado mediante **`return`**. Sin `return` explícito, la función devuelve `undefined`.

Existen dos formas clásicas de definirlas:
- **Declaración de función**: `function calcularTotal(a, b) { return a + b; }`. Se eleva (*hoisting*) dentro de su ámbito, por lo que puede invocarse antes o después de su línea en el archivo.
- **Expresión de función**: `const calcularTotal = function (a, b) { return a + b; };`. Se comporta como un valor asignado a una constante: solo está disponible a partir de la línea donde se inicializa, haciendo explícito el flujo de dependencias.

Para firmas flexibles:
- **Parámetros por defecto**: `function saludar(nombre = "equipo")` usa `"equipo"` únicamente si no se pasa argumento o si se pasa `undefined` (no si se pasa `null`, `""` o `0`).
- **Parámetro rest (`...args`)**: colocado **siempre al final** de la lista de parámetros, recopila cualquier cantidad de argumentos sobrantes en un **arreglo real** (`Array`), permitiendo usar `.length` o `for...of`.

##### Comparación / Errores comunes (`comparison`)
- **Imprimir dentro de la función en lugar de retornar**: una función que solo hace `console.log()` devuelve `undefined` y no puede reutilizarse en cálculos posteriores (`doble(3) + 1` produciría `NaN`).
- **Colocar código después de `return`**: `return` termina inmediatamente la ejecución de la función; cualquier línea debajo en ese mismo bloque es inalcanzable.
- **Poner el parámetro rest antes del final**: `function f(...inicio, ultimo)` lanza `SyntaxError: Rest parameter must be last formal parameter`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Invocación con retorno**: `aplicarIva(100)` entra con `precio = 100` y `tasa = 0.21` (por defecto), devuelve `121` al punto de llamada.
2. **Paso de `undefined` vs `0`**: `descontar(50, undefined)` activa el valor por defecto; `descontar(50, 0)` respeta `0`.
3. **Agrupación con `...args`**: `sumar("IVA", 10, 20, 5)` asigna `"IVA"` al primer parámetro y empaqueta `[10, 20, 5]` en `args`.
4. **Orden de `const` vs `function`**: la declaración `function` está disponible desde el inicio del bloque, mientras la expresión `const` exige definirse antes de llamarla.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u3-l1-example-1`) — Declaración, expresión y parámetro por defecto**
Comparamos una función declarada con valor por defecto frente a una expresión de función que consume su retorno.
```javascript
function calcularPrecio(base, impuesto = 0.1) {
  return base + base * impuesto;
}

const formatear = function (etiqueta, monto) {
  return `${etiqueta}: ${monto}`;
};

console.log(formatear("Estándar", calcularPrecio(100)));
console.log(formatear("Reducido", calcularPrecio(100, 0)));
```
`expectedOutput`:
```text
Estándar: 110
Reducido: 100
```

**Ejemplo 2 (`js-u3-l1-example-2`) — Parámetro rest (`...valores`) para promedio variable**
Agrupamos cualquier cantidad de calificaciones en un arreglo real y recorremos sus valores.
```javascript
function promedio(etiqueta, ...notas) {
  if (notas.length === 0) return `${etiqueta}: sin datos`;
  let suma = 0;
  for (const nota of notas) suma += nota;
  return `${etiqueta}: ${suma / notas.length}`;
}

console.log(promedio("Grupo A", 8, 9, 10));
console.log(promedio("Grupo B"));
```
`expectedOutput`:
```text
Grupo A: 9
Grupo B: sin datos
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u3-l1-ex1` — Función rectángulo con `return`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Definir una declaración de función y devolver un valor calculado.
   - **Enunciado**: Define la función `areaRectangulo(ancho, alto)` que devuelva `ancho * alto`. Llámala con `6` y `4` y muestra el resultado en consola.
   - **initialCode**:
```javascript
// Define areaRectangulo(ancho, alto) y muestra areaRectangulo(6, 4)
```
   - **expectedOutput**:
```text
24
```
   - **Validación**: `mustContain`: `["function areaRectangulo", "return"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `areaRectangulo(3, 5)` devuelva `15`.
   - **hint**: Escribe `function areaRectangulo(ancho, alto) { return ancho * alto; }` y luego `console.log(areaRectangulo(6, 4));`.

2. **`js-u3-l1-ex2` — Expresión de función con parámetro por defecto**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar una expresión de función (`const`) con un parámetro predeterminado.
   - **Enunciado**: Crea la expresión de función `const crearTicket = function (titulo, prioridad = "normal") { ... }` que devuelva `"[prioridad] titulo"`. Imprime `crearTicket("Revisar logs")` y `crearTicket("Caída API", "alta")` en líneas separadas.
   - **initialCode**:
```javascript
// Crea crearTicket como expresión de función con prioridad por defecto "normal"
```
   - **expectedOutput**:
```text
[normal] Revisar logs
[alta] Caída API
```
   - **Validación**: `mustContain`: `["const crearTicket", "function", "="]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el valor por defecto cuando se omite el segundo argumento.
   - **hint**: `return \`[${prioridad}] ${titulo}\`;`.

3. **`js-u3-l1-ex3` — Reparar retorno faltante y parámetro rest mal ubicado**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el orden de `...args` en la firma y agregar el `return` faltante.
   - **Enunciado**: El código pretende unir un prefijo con cualquier número de etiquetas usando `...etiquetas`, pero tiene el parámetro rest al inicio y olvida devolver el texto final. Corrígelo para mostrar `DEV: js, node, api`.
   - **initialCode**:
```javascript
function etiquetar(...etiquetas, prefijo) {
  const resultado = `${prefijo}: ${etiquetas.join(", ")}`;
}

console.log(etiquetar("DEV", "js", "node", "api"));
```
   - **expectedOutput**:
```text
DEV: js, node, api
```
   - **Validación**: `mustContain`: `["...etiquetas", "return"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `prefijo` sea el primer parámetro y `...etiquetas` el último.
   - **hint**: Cambia la firma a `function etiquetar(prefijo, ...etiquetas)` y añade `return resultado;`.

4. **`js-u3-l1-ex4` — Calculadora de pedido con envío y rest**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar parámetros por defecto, parámetro rest y bucle `for...of` dentro de una función pura.
   - **Enunciado**: Implementa `totalPedido(envio = 5, ...precios)` que sume todos los `precios` y les añada `envio` (si no hay precios, devuelve `0` sin cobrar envío). Imprime `totalPedido(0, 20, 30)` y `totalPedido(undefined, 15, 10)` en dos líneas.
   - **initialCode**:
```javascript
// Define totalPedido(envio = 5, ...precios)
```
   - **expectedOutput**:
```text
50
30
```
   - **Validación**: `mustContain`: `["...precios", "return", "for"]` | `mustNotContain`: `[]` | `hiddenValidation`: prueba también el caso límite `totalPedido()` === `0`.
   - **hint**: Si `precios.length === 0`, retorna `0`; si no, acumula con `for (const p of precios)` y retorna `suma + envio`.

---

#### Lección U3-L02: Arrow functions y retorno implícito

- **Código**: `U3-L02`
- **Título**: Arrow functions y retorno implícito
- **previousTitles**: `["Escribir una función flecha", "Sintaxis de Flecha", "Devolver un valor desde una función flecha", "Anulación de Subrutina"]`
- **Duración estimada**: 14 min
- **xpReward**: 150
- **Prerequisito**: `U3-L01`

##### Objetivo pedagógico
Escribir funciones flecha (`=>`) concisas aprovechando el retorno implícito de expresiones, evitar la trampa sintáctica al devolver objetos literales, y reconocer cuándo conviene una función flecha frente a una función tradicional.

##### Contexto práctico
En transformaciones de datos, filtros o manejadores breves de eventos, las funciones flecha eliminan código repetitivo (`function` y `return`) haciendo que la intención de cada transformación salte a la vista.

##### Teoría detallada
Las **arrow functions** (funciones flecha) introducidas en ES6 ofrecen una sintaxis compacta para expresiones de función:
- **Forma completa con llaves**: `(a, b) => { const s = a + b; return s; }`. Cuando usas `{ ... }`, el `return` sigue siendo **obligatorio** si quieres devolver un valor.
- **Retorno implícito sin llaves**: `(a, b) => a + b`. Si el cuerpo es una única expresión sin llaves, JavaScript devuelve automáticamente su resultado.
- **Paréntesis en parámetros**: con un único parámetro sin valor por defecto, los paréntesis son opcionales (`n => n * 2`). Con cero parámetros (`() => ...`), múltiples parámetros (`(a, b) => ...`), valores por defecto o desestructuración, los paréntesis son obligatorios.
- **Caso especial — devolver un objeto literal**: `x => { valor: x }` interpreta `{ ... }` como bloque de función y devuelve `undefined` (o falla). Para devolver un objeto implícitamente debes rodearlo con paréntesis: **`x => ({ valor: x })`**.

**¿Cuándo usar flecha vs función normal?**
- Usa **arrow functions** para transformaciones breves, callbacks y funciones puras que heredan el `this` externo.
- Prefiere **`function` normal** (o sintaxis de método `saludar() {}`) para funciones de nivel superior extensas que aprovechan *hoisting* o métodos de objetos/clases que necesitan su propio `this` dinámico.

##### Comparación / Errores comunes (`comparison`)
- **Llaves sin `return`**: `const doble = n => { n * 2; };` devuelve `undefined`. Quita las llaves (`n => n * 2`) o añade `return`.
- **Devolver objeto sin paréntesis**: `const crear = id => { id: id };` no devuelve un objeto (`id:` se interpreta como etiqueta de sentencia); escribe `id => ({ id })`.
- **Usar arrow function como método que lee `this`**: en un objeto literal, `presentar: () => this.nombre` no apunta al objeto sino al ámbito léxico externo.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Expresión clásica vs flecha**: `function (n) { return n * 2; }` se reduce a `n => n * 2` manteniendo la misma entrada y salida.
2. **Presencia de llaves `{ ... }`**: al abrir llaves, JavaScript espera sentencias y exige `return` explícito.
3. **Ambigüedad de objeto literal**: `{ clave: 1 }` tras `=>` abre un bloque; `({ clave: 1 })` fuerza a evaluarlo como expresión de objeto.
4. **Cero o múltiples parámetros**: `() => "listo"` y `(a, b = 1) => a + b` requieren paréntesis antes de `=>`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u3-l2-example-1`) — Retorno implícito vs cuerpo con llaves**
Observa cómo ambas formas producen un resultado cuando el cuerpo con llaves incluye `return`.
```javascript
const triple = n => n * 3;
const clasificar = n => {
  if (n >= 10) return "alto";
  return "bajo";
};

console.log(triple(4), clasificar(12), clasificar(5));
```
`expectedOutput`:
```text
12 alto bajo
```

**Ejemplo 2 (`js-u3-l2-example-2`) — Devolver un objeto literal de forma implícita**
Los paréntesis alrededor de `{ ... }` permiten construir objetos limpios en una línea.
```javascript
const crearPunto = (x, y = 0) => ({ x, y, etiqueta: `(${x},${y})` });

const p = crearPunto(3, 7);
console.log(p.etiqueta, p.x + p.y);
```
`expectedOutput`:
```text
(3,7) 10
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u3-l2-ex1` — Conversor a segundos con retorno implícito**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir una arrow function de un parámetro con retorno implícito.
   - **Enunciado**: Declara `const aSegundos = ...` como arrow function sin llaves que convierta `minutos` en segundos (`minutos * 60`). Imprime `aSegundos(4)`.
   - **initialCode**:
```javascript
// Define aSegundos con retorno implícito e imprime aSegundos(4)
```
   - **expectedOutput**:
```text
240
```
   - **Validación**: `mustContain`: `["=>"]` | `mustNotContain`: `["function", "return"]` | `hiddenValidation`: verifica que `aSegundos(1)` devuelva `60` y `aSegundos(0)` devuelva `0`.
   - **hint**: `const aSegundos = minutos => minutos * 60;`.

2. **`js-u3-l2-ex2` — Función flecha con múltiples parámetros y cuerpo condicional**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar llaves y `return` explícito en una arrow function de dos parámetros.
   - **Enunciado**: Escribe la arrow function `calcularEnvio = (total, vip = false) => { ... }` que devuelva `0` si `vip` es `true` o `total >= 100`, y `8` en caso contrario. Imprime `calcularEnvio(40, true)` y `calcularEnvio(40)` separados por espacio.
   - **initialCode**:
```javascript
// Implementa calcularEnvio con arrow function
```
   - **expectedOutput**:
```text
0 8
```
   - **Validación**: `mustContain`: `["=>", "return"]` | `mustNotContain`: `["function"]` | `hiddenValidation`: prueba también `calcularEnvio(120, false) === 0`.
   - **hint**: Dentro de `{ ... }`, usa `if (vip || total >= 100) return 0; return 8;`.

3. **`js-u3-l2-ex3` — Reparar retorno de objeto literal y llaves vacías**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el fallo de `=> { ... }` al devolver un objeto y una flecha con llaves sin `return`.
   - **Enunciado**: `crearUsuario` devuelve `undefined` y `duplicar` también devuelve `undefined` por errores de sintaxis en arrow functions. Corrígelas para imprimir `Ada: 20`.
   - **initialCode**:
```javascript
const duplicar = n => { n * 2; };
const crearUsuario = (nombre, puntos) => { nombre: nombre, puntos: puntos };

const u = crearUsuario("Ada", duplicar(10));
console.log(`${u.nombre}: ${u.puntos}`);
```
   - **expectedOutput**:
```text
Ada: 20
```
   - **Validación**: `mustContain`: `["=>"]` | `mustNotContain`: `["function"]` | `hiddenValidation`: verifica que `crearUsuario` siga usando retorno implícito con paréntesis `({ ... })`.
   - **hint**: Quita las llaves en `duplicar` (`n => n * 2`) y envuelve el objeto de `crearUsuario` entre paréntesis `({ nombre, puntos })`.

4. **`js-u3-l2-ex4` — Fábrica de resúmenes con flechas combinadas**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Componer dos arrow functions pequeñas (una con retorno implícito de objeto y otra de texto).
   - **Enunciado**: Crea `const crearItem = (nombre, precio) => ({ nombre, subtotal: precio * 2 });` y `const formatear = item => \`${item.nombre} -> $${item.subtotal}\`;`. Imprime el resultado de formatear `crearItem("Cable", 7)`.
   - **initialCode**:
```javascript
// Define crearItem y formatear como arrow functions e imprime el resultado
```
   - **expectedOutput**:
```text
Cable -> $14
```
   - **Validación**: `mustContain`: `["=>", "({", "crearItem", "formatear"]` | `mustNotContain`: `["function"]` | `hiddenValidation`: comprueba el objeto devuelto por `crearItem("USB", 5)`.
   - **hint**: Llama `console.log(formatear(crearItem("Cable", 7)));`.

---

#### Lección U3-L03: Alcance léxico y closures

- **Código**: `U3-L03`
- **Título**: Alcance léxico y closures
- **previousTitles**: `["Leer una variable del ámbito externo", "Infiltración de Ámbito", "Conservar estado con una clausura", "Clausuras (Closures)", "Usar alcance de bloque en un bucle", "Trampa del Closure"]`
- **Duración estimada**: 16 min
- **xpReward**: 200
- **Prerequisito**: `U3-L02`

##### Objetivo pedagógico
Comprender cómo el alcance léxico determina qué variables ve una función según dónde fue definida, cómo una clausura (*closure*) conserva estado privado entre llamadas sucesivas y cómo crear fábricas de funciones independientes sin contaminar el ámbito global.

##### Contexto práctico
Contadores de peticiones por usuario, generadores de IDs incrementales, funciones configuradas con tasas de descuento o limitadores de intentos necesitan recordar su propio estado privado sin exponer variables manipulables desde fuera.

##### Teoría detallada
El **alcance léxico** (*lexical scope*) significa que la visibilidad de las variables se determina por la posición física donde se **escribe** la función en el código fuente, no por el lugar desde donde se la llama. Una función interna puede leer y actualizar variables declaradas en su función contenedora, pero el exterior no puede ver las variables internas.

Un **closure** (clausura) nace cuando una función recuerda y conserva acceso a su entorno léxico **incluso después de que la función exterior haya terminado de ejecutarse**. Por ejemplo, si `crearContador()` declara `let cuenta = 0;` y devuelve `() => ++cuenta`, cada vez que invoques la función devuelta seguirá accediendo a esa misma `cuenta` privada, mientras otra llamada a `crearContador()` creará un entorno independiente con su propia `cuenta`.

En bucles asíncronos o que guardan callbacks en arreglos, usar `let` en lugar de `var` crea una vinculación distinta por cada iteración del bucle, evitando el famoso fallo clásico donde todas las funciones compartían el valor final del índice.

##### Comparación / Errores comunes (`comparison`)
- **Creer que dos instancias comparten el mismo closure**: llamar dos veces a una fábrica (`const c1 = crear(); const c2 = crear();`) crea dos cajas de memoria separadas.
- **Usar `var` en bucles que crean callbacks**: `for (var i = 0; i < 3; i++) fns.push(() => i)` hace que todas las funciones impriman `3`; usar `let i` soluciona el problema creando un enlace léxico por vuelta.
- **Exponer mutación accidental**: si devuelves directamente un arreglo u objeto interno sin protegerlo, el exterior podrá alterarlo saltándose el closure.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Creación de entorno**: `const a = crearContador(10)` reserva una celda privada `valor = 10` y retorna la función interna.
2. **Primera invocación**: `a()` lee `valor` (`10`), lo incrementa a `11` y lo devuelve. La función `crearContador` ya terminó, pero `valor` sigue vivo.
3. **Segunda instancia independiente**: `const b = crearContador(0)` crea una segunda celda privada `valor = 0` totalmente aislada de `a`.
4. **Aislamiento en bucles con `let`**: cada iteración de `for (let i = 0; i < 3; i++)` captura su propio `i` en su propio entorno de bloque.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u3-l3-example-1`) — Fábrica de multiplicadores y contadores independientes**
Mostramos cómo el parámetro de configuración y una variable local sobreviven en el closure.
```javascript
function crearAcumulador(inicial = 0) {
  let total = inicial;
  return paso => {
    total += paso;
    return total;
  };
}

const cajaA = crearAcumulador(10);
const cajaB = crearAcumulador(100);

console.log(cajaA(5), cajaA(3));
console.log(cajaB(20));
```
`expectedOutput`:
```text
15 18
120
```

**Ejemplo 2 (`js-u3-l3-example-2`) — Alcance léxico por iteración con `let`**
Cada función almacenada en el arreglo recuerda el índice exacto de su iteración.
```javascript
const acciones = [];
for (let i = 1; i <= 3; i++) {
  acciones.push(() => `Paso ${i}`);
}

console.log(acciones[0](), "|", acciones[2]());
```
`expectedOutput`:
```text
Paso 1 | Paso 3
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u3-l3-ex1` — Fábrica de prefijos léxicos**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Capturar un parámetro del ámbito exterior en una función devuelta.
   - **Enunciado**: Implementa `crearEtiquetador(modulo)` que devuelva una arrow function `mensaje => \`[${modulo}] ${mensaje}\``. Crea `const logAuth = crearEtiquetador("AUTH");` e imprime `logAuth("Inicio")`.
   - **initialCode**:
```javascript
// Define crearEtiquetador(modulo) y úsalo con "AUTH" y "Inicio"
```
   - **expectedOutput**:
```text
[AUTH] Inicio
```
   - **Validación**: `mustContain`: `["crearEtiquetador", "return", "=>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que dos etiquetadores distintos (`"AUTH"`, `"DB"`) no interfieran entre sí.
   - **hint**: `function crearEtiquetador(modulo) { return mensaje => \`[${modulo}] ${mensaje}\`; }`.

2. **`js-u3-l3-ex2` — Generador privado de folios consecutivos**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Mantener un contador privado encapsulado mediante closure.
   - **Enunciado**: Crea `crearGeneradorId(prefijo)` con un contador interno que inicie en `0`. Cada llamada a la función devuelta incrementa el contador en `1` y retorna `${prefijo}-${contador}`. Crea `const gen = crearGeneradorId("ORD");` e imprime tres llamadas separadas por espacio.
   - **initialCode**:
```javascript
// Implementa crearGeneradorId(prefijo) e imprime 3 IDs consecutivos
```
   - **expectedOutput**:
```text
ORD-1 ORD-2 ORD-3
```
   - **Validación**: `mustContain`: `["let", "return"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba aislamiento creando un segundo generador `"USR"`.
   - **hint**: Declara `let contador = 0;` dentro de `crearGeneradorId` y dentro de la función retornada haz `contador += 1; return \`${prefijo}-${contador}\`;`.

3. **`js-u3-l3-ex3` — Corregir la trampa clásica del closure en bucle**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar la fuga de `var` en un bucle con callbacks y reemplazarla por alcance de bloque `let`.
   - **Enunciado**: Este fragmento imprime `3 3 3` porque `var` comparte la misma variable `i` entre todos los callbacks. Corrígelo cambiando el mínimo necesario para que imprima `0 1 2`.
   - **initialCode**:
```javascript
const lectores = [];
for (var i = 0; i < 3; i++) {
  lectores.push(() => i);
}
console.log(lectores[0](), lectores[1](), lectores[2]());
```
   - **expectedOutput**:
```text
0 1 2
```
   - **Validación**: `mustContain`: `["for (let i"]` | `mustNotContain`: `["var"]` | `hiddenValidation`: exige el uso de `let` en el bucle sin hardcodear los números.
   - **hint**: Reemplaza `var i` por `let i` para crear un enlace nuevo en cada iteración.

4. **`js-u3-l3-ex4` — Billetera con saldo privado y límite de retiro**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Encapsular estado y validar reglas antes de mutar una variable dentro de un closure.
   - **Enunciado**: Implementa `crearCuenta(saldoInicial)` que devuelva un objeto con dos métodos: `depositar(monto)` (suma al saldo y lo retorna) y `retirar(monto)` (si `monto <= saldo`, resta y retorna el nuevo saldo; si no alcanza, retorna `"Fondos insuficientes"` sin modificar `saldo`). Ejecuta `depositar(50)`, `retirar(30)` y `retirar(200)` sobre una cuenta que inicia en `100` e imprime los tres resultados separados por `" | "`.
   - **initialCode**:
```javascript
function crearCuenta(saldoInicial) {
  // Guarda saldo privado y retorna { depositar, retirar }
}

const cuenta = crearCuenta(100);
console.log(cuenta.depositar(50), "|", cuenta.retirar(30), "|", cuenta.retirar(200));
```
   - **expectedOutput**:
```text
150 | 120 | Fondos insuficientes
```
   - **Validación**: `mustContain`: `["let saldo", "depositar", "retirar"]` | `mustNotContain`: `["this.saldo"]` | `hiddenValidation`: verifica que el saldo no sea accesible como propiedad pública y mantenga `120` tras el retiro fallido.
   - **hint**: Declara `let saldo = saldoInicial;` y retorna `{ depositar(monto) { ... }, retirar(monto) { ... } }`.

---

#### Lección U3-L04: Callbacks y funciones de orden superior

- **Código**: `U3-L04`
- **Título**: Callbacks y funciones de orden superior
- **previousTitles**: `["Resolver un problema con recursión", "Cifrado de Protocolo", "Seguir el orden de ejecución", "Contexto de Ejecución"]`
- **Duración estimada**: 16 min
- **xpReward**: 200
- **Prerequisito**: `U3-L03`

##### Objetivo pedagógico
Entender las funciones como ciudadanos de primera clase en JavaScript, diseñar funciones de orden superior (HOF) que reciben *callbacks* o devuelven nuevas funciones, y construir composición sencilla de funciones reutilizables.

##### Contexto práctico
Las APIs modernas de JavaScript —desde `.map()` y `.filter()` hasta middlewares de servidores o validadores de formularios— funcionan pasando funciones como argumentos para separar la estructura de control del comportamiento específico.

##### Teoría detallada
En JavaScript, las funciones son **valores de primera clase**: pueden guardarse en variables, pasarse como argumentos y devolverse desde otras funciones.
Una **función de orden superior** (*Higher-Order Function*, HOF) es aquella que cumple al menos una de estas condiciones:
1. **Recibe una o más funciones como argumento** (llamadas **callbacks**). Por ejemplo, `aplicarDosVeces(valor, fn)` ejecuta `fn(fn(valor))` sin importarle qué operación concreta haga `fn`.
2. **Devuelve una nueva función** como resultado, permitiendo configurar comportamientos o componer tuberías (*pipelines*).

La **composición sencilla** consiste en conectar funciones pequeñas: `componer(f, g)` produce una nueva función `x => f(g(x))`, aplicando primero `g` y pasando su resultado a `f`.

##### Comparación / Errores comunes (`comparison`)
- **Invocar el callback al pasarlo**: escribir `ejecutar(saludar())` en lugar de `ejecutar(saludar)` ejecuta `saludar` inmediatamente y pasa su valor de retorno (por ejemplo `undefined`) en lugar de la función misma.
- **Olvidar pasar el argumento al callback dentro de la HOF**: definir `function transformar(valor, fn) { return fn(); }` ignora `valor`; debes invocar `fn(valor)`.
- **Confundir orden en composición `f(g(x))`**: `g` se ejecuta primero (adentro) y `f` recibe el resultado de `g` (afuera).

##### Visualización interactiva (`ConceptVisualizer`)
1. **Referencia vs ejecución**: `doble` señala la función en memoria; `doble(5)` la ejecuta y produce `10`.
2. **Paso de callback**: `procesar(5, doble)` entrega el valor `5` y la referencia `doble`.
3. **Ejecución delegada**: dentro de `procesar`, se invoca `fn(5)` → `doble(5)` → `10`.
4. **Composición `f(g(x))`**: `componer(sumarUno, doble)(4)` evalúa primero `doble(4)` = `8` y luego `sumarUno(8)` = `9`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u3-l4-example-1`) — Función de orden superior que recibe un callback**
Separamos el recorrido de transformación del criterio concreto enviado por quien llama.
```javascript
function transformarLista(lista, callback) {
  const resultado = [];
  for (const item of lista) {
    resultado.push(callback(item));
  }
  return resultado;
}

const precios = [10, 20, 30];
const conDescuento = transformarLista(precios, p => p - 2);
console.log(conDescuento.join(" "));
```
`expectedOutput`:
```text
8 18 28
```

**Ejemplo 2 (`js-u3-l4-example-2`) — HOF que devuelve una función compuesta**
`componer` une dos transformaciones puras en una nueva función reutilizable.
```javascript
const componer = (f, g) => x => f(g(x));
const limpiar = s => s.trim();
const mayus = s => s.toUpperCase();

const normalizar = componer(mayus, limpiar);
console.log(normalizar("  codenexus  "));
```
`expectedOutput`:
```text
CODENEXUS
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u3-l4-ex1` — Aplicar una operación con callback**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Pasar una función sin invocarla a una HOF y ejecutarla dentro.
   - **Enunciado**: Implementa `aplicar(valor, operacion)` para que devuelva `operacion(valor)`. Pásale `7` y una arrow function que sume `3`, e imprime el resultado.
   - **initialCode**:
```javascript
// Define aplicar(valor, operacion) y pruébala con 7 y x => x + 3
```
   - **expectedOutput**:
```text
10
```
   - **Validación**: `mustContain`: `["aplicar", "=>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `aplicar(5, n => n * 4)` devuelva `20`.
   - **hint**: `function aplicar(valor, operacion) { return operacion(valor); }`.

2. **`js-u3-l4-ex2` — Filtrador manual con predicado callback**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar un callback booleano (predicado) dentro de una función de orden superior.
   - **Enunciado**: Implementa `filtrarManual(lista, cumple)` que devuelva un arreglo nuevo solo con los elementos para los que `cumple(elemento)` retorne `true`. Úsala con `[3, 8, 12, 5]` y el predicado `n => n >= 8`, e imprime los valores unidos por `", "`.
   - **initialCode**:
```javascript
function filtrarManual(lista, cumple) {
  // Recorre lista y conserva los elementos donde cumple(el) sea true
}

const mayores = filtrarManual([3, 8, 12, 5], n => n >= 8);
console.log(mayores.join(", "));
```
   - **expectedOutput**:
```text
8, 12
```
   - **Validación**: `mustContain`: `["cumple(", "for", ".push("]` | `mustNotContain`: `[".filter("]` | `hiddenValidation`: comprueba implementación manual con `for...of` y callback.
   - **hint**: Crea `const salida = [];` y dentro del bucle escribe `if (cumple(item)) salida.push(item);`.

3. **`js-u3-l4-ex3` — Corregir callback invocado por adelantado**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Distinguir entre pasar la referencia de una función y ejecutarla accidentalmente antes de tiempo.
   - **Enunciado**: El código lanza `TypeError: fn is not a function` porque se ejecutó `cuadrado()` al pasarlo como argumento y además `ejecutarDosVeces` ignoró `valor`. Corrige ambos fallos para imprimir `81`.
   - **initialCode**:
```javascript
function ejecutarDosVeces(valor, fn) {
  const primero = fn();
  return fn(primero);
}

const cuadrado = n => n * n;
console.log(ejecutarDosVeces(3, cuadrado()));
```
   - **expectedOutput**:
```text
81
```
   - **Validación**: `mustContain`: `["fn(valor)", "cuadrado)"]` | `mustNotContain`: `["cuadrado()"]` | `hiddenValidation`: verifica que `ejecutarDosVeces(2, n => n + 5)` devuelva `12`.
   - **hint**: Pasa `cuadrado` sin paréntesis y llama `fn(valor)` en `const primero`.

4. **`js-u3-l4-ex4` — Compositor de tubería de tres pasos**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Construir una HOF que devuelve una función combinando múltiples callbacks en orden secuencial.
   - **Enunciado**: Implementa `tuberia(...pasos)` que devuelva una función `valorInicial => ...` encargada de aplicar cada función de `pasos` en orden de izquierda a derecha sobre el resultado anterior. Úsala con `n => n + 2`, `n => n * 3` y `n => \`Total: ${n}\`` pasando `4`, e imprime el resultado.
   - **initialCode**:
```javascript
function tuberia(...pasos) {
  // Devuelve una función que aplique cada paso en secuencia
}

const procesar = tuberia(n => n + 2, n => n * 3, n => `Total: ${n}`);
console.log(procesar(4));
```
   - **expectedOutput**:
```text
Total: 18
```
   - **Validación**: `mustContain`: `["...pasos", "return", "for"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica funcionamiento dinámico para cualquier cantidad de pasos.
   - **hint**: Retorna `valor => { let actual = valor; for (const paso of pasos) actual = paso(actual); return actual; }`.

---

#### Examen de la Unidad 3: Funciones, closures y orden superior

- **Título**: Evaluación: Funciones, closures y orden superior
- **Descripción**: Comprueba el dominio de firmas de función, parámetros por defecto y rest, funciones flecha, clausuras, alcance léxico y callbacks.
- **passingScore**: 70
- **xpReward**: 250

##### Parte 1 — Teoría (6 preguntas)

1. **`js-u3-q1`** *(Tema: Parámetros por defecto)*
   - **Enunciado**: ¿Qué imprime `saludar(null)` si la firma es `function saludar(nombre = "invitado") { return nombre; }`?
   - **Opciones**:
     - `A`: `"invitado"`
     - `B`: `null`
     - `C`: `undefined`
     - `D`: Lanza `TypeError`
   - **Respuesta correcta**: `B`
   - **Explicación**: Los valores por defecto solo se activan cuando el argumento falta o es exactamente `undefined`; `null` se conserva tal cual.

2. **`js-u3-q2`** *(Tema: Parámetro rest)*
   - **Enunciado**: ¿Qué regla sintáctica es obligatoria al usar un parámetro *rest* (`...args`)?
   - **Opciones**:
     - `A`: Debe ser siempre el último parámetro de la función.
     - `B`: Solo puede usarse en funciones flecha sin llaves.
     - `C`: Devuelve un objeto literal con claves numéricas en lugar de un arreglo.
     - `D`: Requiere declarar `arguments` manualmente.
   - **Respuesta correcta**: `A`
   - **Explicación**: El parámetro *rest* captura todos los argumentos restantes en un `Array` y por sintaxis debe ubicarse al final de la lista de parámetros.

3. **`js-u3-q3`** *(Tema: Retorno implícito de objetos en arrow functions)*
   - **Enunciado**: ¿Cuál es la forma correcta de devolver un objeto literal con retorno implícito en una arrow function?
   - **Opciones**:
     - `A`: `id => { id: id }`
     - `B`: `id => return { id }`
     - `C`: `id => ({ id })`
     - `D`: `id -> ({ id })`
   - **Respuesta correcta**: `C`
   - **Explicación**: Los paréntesis alrededor de `{ id }` indican al analizador sintáctico que se trata de una expresión de objeto y no de un bloque de sentencias.

4. **`js-u3-q4`** *(Tema: Alcance léxico y closures)*
   - **Enunciado**: ¿Qué salida produce este código con dos instancias independientes?
   - **codeSnippet**:
```javascript
function crearPaso(inicio) {
  let n = inicio;
  return () => ++n;
}
const p1 = crearPaso(0);
const p2 = crearPaso(10);
console.log(p1(), p1(), p2());
```
   - **Opciones**:
     - `A`: `1 2 3`
     - `B`: `0 1 10`
     - `C`: `1 1 11`
     - `D`: `1 2 11`
   - **Respuesta correcta**: `D`
   - **Explicación**: Cada llamada a `crearPaso` genera su propio entorno léxico privado: `p1` incrementa desde `0` (`1`, `2`) y `p2` desde `10` (`11`).

5. **`js-u3-q5`** *(Tema: Callbacks)*
   - **Enunciado**: Si tienes `function ejecutar(fn) { return fn(5); }`, ¿cómo debes pasar la función `doble`?
   - **Opciones**:
     - `A`: `ejecutar(doble())`
     - `B`: `ejecutar(doble)`
     - `C`: `ejecutar("doble")`
     - `D`: `ejecutar(&doble)`
   - **Respuesta correcta**: `B`
   - **Explicación**: Al pasar `doble` sin paréntesis entregas la referencia de la función para que `ejecutar` la invoque pasando `5`.

6. **`js-u3-q6`** *(Tema: Trampa de `var` en bucles)*
   - **Enunciado**: ¿Por qué usar `let` en lugar de `var` dentro de un bucle `for` soluciona el fallo de closures en callbacks?
   - **Opciones**:
     - `A`: Porque `let` crea una vinculación de bloque independiente en cada iteración del bucle.
     - `B`: Porque `let` congela el valor para impedir que el bucle sume `1`.
     - `C`: Porque `let` convierte el callback en una función síncrona.
     - `D`: Porque `var` no funciona dentro de funciones.
   - **Respuesta correcta**: `A`
   - **Explicación**: `let` en la cabecera del `for` crea un nuevo ámbito léxico por cada iteración, haciendo que cada callback capture su propio valor.

##### Parte 2 — Práctica (3 retos integradores)

1. **`js-u3-p1` — Función variádica con parámetro por defecto y rest**
   - **Enunciado**: Define `resumen(moneda = "USD", ...montos)` que sume todos los `montos` y retorne `${total} ${moneda}`. Imprime `resumen("EUR", 12, 8)` y `resumen(undefined, 5, 10)` en dos líneas.
   - **initialCode**:
```javascript
// Implementa resumen(moneda = "USD", ...montos)
```
   - **expectedOutput**:
```text
20 EUR
15 USD
```
   - **Validación**: `mustContain`: `["...montos", "return"]` | `mustNotContain`: `[]` | `hiddenValidation`: prueba también cuando no se pasan montos (`0 USD`).
   - **hint**: Inicializa `let total = 0;`, suma con `for (const m of montos)` y retorna `` `${total} ${moneda}` ``.

2. **`js-u3-p2` — Limitador de intentos con closure**
   - **Enunciado**: Crea `crearLimitador(maxIntentos)` que mantenga `usados = 0` en un closure y devuelva una función `() => ...`: cada llamada incrementa `usados` mientras `usados <= maxIntentos` y retorna `"OK 1"`, `"OK 2"`, etc.; una vez superado `maxIntentos`, retorna `"Bloqueado"`. Con `maxIntentos = 2`, imprime 3 llamadas seguidas separadas por `" | "`.
   - **initialCode**:
```javascript
function crearLimitador(maxIntentos) {
  // Implementa el estado privado y la función devuelta
}

const intentar = crearLimitador(2);
console.log(intentar(), "|", intentar(), "|", intentar());
```
   - **expectedOutput**:
```text
OK 1 | OK 2 | Bloqueado
```
   - **Validación**: `mustContain`: `["let", "return"]` | `mustNotContain`: `[]` | `hiddenValidation`: valida múltiples llamadas posteriores devolviendo `"Bloqueado"`.
   - **hint**: Si `usados < maxIntentos`, incrementa `usados++` y devuelve `` `OK ${usados}` ``; si no, devuelve `"Bloqueado"`.

3. **`js-u3-p3` — Composición de arrow functions con objeto**
   - **Enunciado**: Escribe `const aplicarImpuesto = (monto, tasa) => monto * (1 + tasa);` y `const empaquetar = (id, total) => ({ id, total });`. Usa ambas para imprimir `A1 -> 120` tras llamar `aplicarImpuesto(100, 0.2)` dentro de `empaquetar("A1", ...)`.
   - **initialCode**:
```javascript
// Define aplicarImpuesto y empaquetar como arrow functions con retorno implícito
```
   - **expectedOutput**:
```text
A1 -> 120
```
   - **Validación**: `mustContain`: `["=>", "({"]` | `mustNotContain`: `["function"]` | `hiddenValidation`: verifica la estructura `{ id, total }` devuelta por `empaquetar`.
   - **hint**: `const res = empaquetar("A1", aplicarImpuesto(100, 0.2)); console.log(\`${res.id} -> ${res.total}\`);`.

---

### Unidad 4: Arreglos y programación declarativa (`arreglos-funcionales`)

#### Lección U4-L01: Arreglos básicos, inmutabilidad práctica y copias superficiales

- **Código**: `U4-L01`
- **Título**: Arreglos básicos, inmutabilidad práctica y copias superficiales
- **previousTitles**: `["Crear y consultar un arreglo", "Bloques de Memoria", "Recorrer un arreglo con forEach", "Iteración de Arreglos"]`
- **Duración estimada**: 14 min
- **xpReward**: 150
- **Prerequisito**: `U3-L04`

##### Objetivo pedagógico
Crear y consultar arreglos por índice (incluido `.at()`), distinguir métodos mutadores (`.push()`, `.pop()`, `.splice()`) de enfoques no destructivos, y generar copias superficiales seguras mediante el operador *spread* (`[...arr]`) y `.slice()`.

##### Contexto práctico
Cuando dos vistas o reglas comparten una lista de tareas o ítems de carrito, mutar directamente el arreglo recibido genera efectos secundarios difíciles de rastrear; copiar primero mantiene predecible el estado original.

##### Teoría detallada
Un **arreglo** (`Array`) almacena elementos ordenados accesibles por un índice entero que comienza en `0`. Para leer el último elemento sin escribir `arr[arr.length - 1]`, JavaScript moderno ofrece **`.at(-1)`** (los índices negativos cuentan desde el final).

Muchos métodos clásicos **mutan el arreglo original** en su lugar:
- `.push(x)` / `.pop()` añaden o quitan al final.
- `.unshift(x)` / `.shift()` añaden o quitan al inicio.
- `.splice(indice, borrar, ...nuevos)` inserta o elimina elementos modificando el arreglo original.

En programación declarativa preferimos **no mutar las entradas**. Para crear un nuevo arreglo sin alterar el original:
- **Copia superficial (*shallow copy*)**: `const copia = [...original];` o `original.slice()`.
- **Agregar sin mutar**: `const ampliado = [...original, "nuevo"];`.
- **Extraer subrango sin mutar**: `original.slice(1, 3)` devuelve un nuevo arreglo con los índices `1` y `2` sin tocar `original`.

Nota importante: una copia superficial crea un arreglo nuevo de nivel superior, pero si sus elementos son objetos, ambos arreglos siguen apuntando a los mismos objetos internos.

##### Comparación / Errores comunes (`comparison`)
- **Confundir `.slice()` con `.splice()`**: `.slice()` **no muta** y devuelve una porción; `.splice()` **sí muta** el arreglo original y devuelve los elementos eliminados.
- **Asignar `const b = a` creyendo que copia**: `b` y `a` apuntan al mismo arreglo en memoria; hacer `b.push(9)` también cambia `a`. Usa `[...a]`.
- **Leer `arr[-1]` directamente**: los corchetes `[-1]` buscan la propiedad literal `"-1"` (`undefined`); usa `arr.at(-1)`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Referencia compartida**: `const b = a` → dos nombres apuntando a la misma lista `[10, 20]`.
2. **Copia superficial**: `const c = [...a, 30]` crea una lista nueva `[10, 20, 30]` dejando `a` intacto en `[10, 20]`.
3. **Lectura desde el final**: `c.at(-1)` devuelve `30` y `c.at(0)` devuelve `10`.
4. **Corte no destructivo**: `c.slice(0, 2)` entrega `[10, 20]` sin modificar `c`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u4-l1-example-1`) — Lectura con `.at()` y copia sin mutar con spread**
Añadimos un elemento en una copia y comprobamos que el arreglo original conserva su longitud.
```javascript
const base = ["rojo", "verde"];
const paleta = [...base, "azul"];

console.log("Original:", base.length, "Último nuevo:", paleta.at(-1));
console.log(paleta.join(" | "));
```
`expectedOutput`:
```text
Original: 2 Último nuevo: azul
rojo | verde | azul
```

**Ejemplo 2 (`js-u4-l1-example-2`) — `.slice()` no destructivo frente a actualización por índice**
Extraemos una ventana de elementos sin alterar el arreglo fuente.
```javascript
const cola = ["t1", "t2", "t3", "t4"];
const siguientes = cola.slice(1, 3);

console.log("Ventana:", siguientes.join(","));
console.log("Cola intacta:", cola.length);
```
`expectedOutput`:
```text
Ventana: t2,t3
Cola intacta: 4
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u4-l1-ex1` — Consultar extremos con `.at()`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Leer el primer y último elemento de un arreglo usando índices y `.at(-1)`.
   - **Enunciado**: Dado `versiones = ["v1", "v2", "v3", "v4"]`, imprime el primer elemento y el último (usando `.at(-1)`) separados por `" -> "`.
   - **initialCode**:
```javascript
const versiones = ["v1", "v2", "v3", "v4"];
// Imprime "v1 -> v4" usando .at(-1)
```
   - **expectedOutput**:
```text
v1 -> v4
```
   - **Validación**: `mustContain`: `[".at(-1)"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que se lea dinámicamente desde `versiones`.
   - **hint**: `console.log(`${versiones[0]} -> ${versiones.at(-1)}`);`.

2. **`js-u4-l1-ex2` — Agregar elementos sin mutar el original**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Construir un nuevo arreglo con el operador spread `[...arr, x]`.
   - **Enunciado**: Crea `function agregarPaso(lista, paso)` que devuelva un **nuevo** arreglo con `paso` al final sin modificar `lista`. Pruébala con `const inicial = ["abrir", "leer"];`, guarda el retorno en `completa` e imprime `inicial.length` y `completa.join("-")` en dos líneas.
   - **initialCode**:
```javascript
function agregarPaso(lista, paso) {
  // Devuelve una copia con paso añadido al final
}

const inicial = ["abrir", "leer"];
const completa = agregarPaso(inicial, "cerrar");
console.log(inicial.length);
console.log(completa.join("-"));
```
   - **expectedOutput**:
```text
2
abrir-leer-cerrar
```
   - **Validación**: `mustContain`: `["..."]` | `mustNotContain`: `[".push("]` | `hiddenValidation`: confirma que `inicial` conserve exactamente longitud `2`.
   - **hint**: `return [...lista, paso];`.

3. **`js-u4-l1-ex3` — Corregir mutación accidental por referencia y `.splice()`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Reemplazar una asignación por referencia + `.splice()` destructivo por `.slice()` inmutable.
   - **Enunciado**: El código intenta obtener los dos elementos centrales en `resumen` sin dañar `dias`, pero terminó modificando `dias`. Corrígelo usando `.slice()` para imprimir `mar,mie` y `5`.
   - **initialCode**:
```javascript
const dias = ["lun", "mar", "mie", "jue", "vie"];
const copia = dias;
const resumen = copia.splice(1, 2);
console.log(resumen.join(","));
console.log(dias.length);
```
   - **expectedOutput**:
```text
mar,mie
5
```
   - **Validación**: `mustContain`: `[".slice("]` | `mustNotContain`: `[".splice("]` | `hiddenValidation`: verifica que `dias` mantenga sus 5 elementos intactos.
   - **hint**: Usa `const resumen = dias.slice(1, 3);` directamente sobre `dias` (recuerda que el segundo argumento de `.slice` es el índice final exclusivo).

4. **`js-u4-l1-ex4` — Eliminar por índice de forma inmutable**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `.slice()` y spread `[...izq, ...der]` para omitir un elemento sin mutar la entrada.
   - **Enunciado**: Implementa `quitarIndice(arr, idx)` que retorne un nuevo arreglo sin el elemento en `idx`, combinando `arr.slice(0, idx)` y `arr.slice(idx + 1)` con spread. Pruébala quitando el índice `1` de `["uno", "dos", "tres", "cuatro"]` e imprime tanto el arreglo original como el nuevo separados por `" | "`.
   - **initialCode**:
```javascript
function quitarIndice(arr, idx) {
  // Combina dos slice con spread sin mutar arr
}

const original = ["uno", "dos", "tres", "cuatro"];
const sinSegundo = quitarIndice(original, 1);
console.log(original.join(","), "|", sinSegundo.join(","));
```
   - **expectedOutput**:
```text
uno,dos,tres,cuatro | uno,tres,cuatro
```
   - **Validación**: `mustContain`: `[".slice(", "..."]` | `mustNotContain`: `[".splice("]` | `hiddenValidation`: comprueba comportamiento en índices extremos (`0` y último).
   - **hint**: `return [...arr.slice(0, idx), ...arr.slice(idx + 1)];`.

---

#### Lección U4-L02: Transformación y filtrado: `map()` y `filter()` en pipelines limpios

- **Código**: `U4-L02`
- **Título**: Transformación y filtrado: `map()` y `filter()` en pipelines limpios
- **previousTitles**: `["Transformar elementos con map", "Mapear la Red", "Seleccionar elementos con filter", "Filtrar el Ruido"]`
- **Duración estimada**: 16 min
- **xpReward**: 200
- **Prerequisito**: `U4-L01`

##### Objetivo pedagógico
Transformar colecciones uno a uno con `.map()`, seleccionar subconjuntos por predicado con `.filter()`, y encadenar ambos en *pipelines* declarativos legibles sin mutar los arreglos originales.

##### Contexto práctico
En el procesamiento de listas de usuarios, facturas o productos de catálogo, casi siempre necesitas primero descartar registros inactivos (`.filter()`) y luego proyectar solo el campo o cálculo que necesita la interfaz o el reporte (`.map()`).

##### Teoría detallada
Los métodos funcionales de transformación más importantes de `Array` comparten tres propiedades: **no mutan** el arreglo original, reciben un **callback** `(elemento, indice, arreglo)` y devuelven un **arreglo nuevo**.
- **`.map(fn)`**: aplica `fn` a cada elemento y construye un arreglo de **exactamente la misma longitud** con los valores retornados. Sirve para transformar o extraer campos (`usuarios.map(u => u.nombre)`).
- **`.filter(predicado)`**: evalúa `predicado` para cada elemento y conserva en el arreglo resultante únicamente aquellos donde el retorno sea *truthy*. Su longitud puede ser igual o menor que la del original.

Al encadenarlos (**pipeline**): `datos.filter(...).map(...)`, **filtra primero y transforma después** cuando sea posible, así evitas ejecutar transformaciones costosas sobre elementos que luego vas a descartar.

##### Comparación / Errores comunes (`comparison`)
- **Usar `.map()` esperando filtrar elementos**: si olvidas un `return` en una rama dentro de `.map()`, obtendrás `[2, undefined, 6]` en lugar de eliminar elementos; usa `.filter()` para descartar.
- **Usar `.forEach()` cuando buscas un arreglo nuevo**: `.forEach()` siempre devuelve `undefined`; si necesitas un arreglo transformado, usa `.map()`.
- **Olvidar el `return` dentro de llaves `{ ... }`**: `arr.map(x => { x * 2 })` genera un arreglo lleno de `undefined`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Entrada**: `[{ n: "Ana", ok: true }, { n: "Luis", ok: false }, { n: "Sol", ok: true }]`.
2. **Paso 1 — `.filter(u => u.ok)`**: descarta a `"Luis"`, dejando 2 objetos: `Ana` y `Sol`.
3. **Paso 2 — `.map(u => u.n.toUpperCase())`**: transforma cada objeto sobreviviente en texto: `["ANA", "SOL"]`.
4. **Inmutabilidad**: el arreglo original de 3 objetos permanece intacto para otros cálculos.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u4-l2-example-1`) — Transformación pura con `.map()` usando elemento e índice**
Numeramos dinámicamente una lista de pasos usando el segundo parámetro del callback.
```javascript
const pasos = ["instalar", "probar", "desplegar"];
const numerados = pasos.map((paso, idx) => `${idx + 1}. ${paso}`);

console.log(numerados.join(" | "));
```
`expectedOutput`:
```text
1. instalar | 2. probar | 3. desplegar
```

**Ejemplo 2 (`js-u4-l2-example-2`) — Pipeline `.filter()` seguido de `.map()`**
Filtramos pedidos pagados y calculamos su total con envío antes de formatearlos.
```javascript
const pedidos = [
  { id: 1, total: 40, pagado: true },
  { id: 2, total: 90, pagado: false },
  { id: 3, total: 25, pagado: true },
];

const resumen = pedidos
  .filter(p => p.pagado)
  .map(p => `#${p.id}:${p.total + 5}`);

console.log(resumen.join(" "));
```
`expectedOutput`:
```text
#1:45 #3:30
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u4-l2-ex1` — Aplicar IVA con `.map()`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Transformar un arreglo numérico elemento por elemento con `.map()`.
   - **Enunciado**: Dado `precios = [10, 20, 50]`, usa `.map()` para multiplicarlos por `1.1` (es decir, `Math.round(p * 1.1)` para enteros exactos) e imprime los valores unidos por `"-"`.
   - **initialCode**:
```javascript
const precios = [10, 20, 50];
// Transforma con .map() e imprime "11-22-55"
```
   - **expectedOutput**:
```text
11-22-55
```
   - **Validación**: `mustContain`: `[".map("]` | `mustNotContain`: `["for"]` | `hiddenValidation`: verifica que el arreglo `precios` no sea mutado.
   - **hint**: `const conIva = precios.map(p => Math.round(p * 1.1));`.

2. **`js-u4-l2-ex2` — Seleccionar alertas críticas con `.filter()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Filtrar un arreglo de objetos mediante múltiples condiciones en `.filter()`.
   - **Enunciado**: Filtra `servidores` para conservar solo aquellos donde `activo === true` y `cpu >= 80`. Imprime cuántos servidores cumplen esa condición (`.length`).
   - **initialCode**:
```javascript
const servidores = [
  { nombre: "api-1", activo: true, cpu: 85 },
  { nombre: "api-2", activo: false, cpu: 92 },
  { nombre: "db-1", activo: true, cpu: 60 },
  { nombre: "cache-1", activo: true, cpu: 88 },
];
// Filtra e imprime la cantidad resultante
```
   - **expectedOutput**:
```text
2
```
   - **Validación**: `mustContain`: `[".filter("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba condición compuesta `activo` y `cpu >= 80`.
   - **hint**: `servidores.filter(s => s.activo && s.cpu >= 80).length`.

3. **`js-u4-l2-ex3` — Reparar `.map()` que dejaba `undefined` en lugar de filtrar**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el error frecuente de usar `.map()` para filtrar en lugar de `.filter().map()`.
   - **Enunciado**: El código pretendía tomar solo las palabras de 4 o más letras y pasarlas a mayúsculas, pero imprime comas vacías por los `undefined`. Refactoriza usando `.filter()` y `.map()` para obtener `NODE,RUST`.
   - **initialCode**:
```javascript
const langs = ["js", "node", "c", "rust"];
const salida = langs.map(l => {
  if (l.length >= 4) return l.toUpperCase();
});
console.log(salida.join(","));
```
   - **expectedOutput**:
```text
NODE,RUST
```
   - **Validación**: `mustContain`: `[".filter(", ".map("]` | `mustNotContain`: `[]` | `hiddenValidation`: exige el pipeline `.filter(...).map(...)`.
   - **hint**: Primero `langs.filter(l => l.length >= 4)` y encadena `.map(l => l.toUpperCase())`.

4. **`js-u4-l2-ex4` — Pipeline de nombres limpios y aprobados**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Encadenar `.filter()` y `.map()` combinando limpieza de cadenas y formato final.
   - **Enunciado**: Dado `alumnos`, filtra quienes tengan `nota >= 70` y transforma cada uno en una cadena con el nombre limpio (`.trim()`) seguido de su nota entre paréntesis, por ejemplo `"Ana (85)"`. Imprime los resultados separados por `" | "`.
   - **initialCode**:
```javascript
const alumnos = [
  { nombre: "  Ana ", nota: 85 },
  { nombre: " Beto", nota: 64 },
  { nombre: "Carla  ", nota: 92 },
];
// Filtra aprobados y mapea a "Nombre (nota)"
```
   - **expectedOutput**:
```text
Ana (85) | Carla (92)
```
   - **Validación**: `mustContain`: `[".filter(", ".map(", ".trim()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el filtrado ocurra sobre `nota >= 70` y la limpieza en `.map()`.
   - **hint**: `.filter(a => a.nota >= 70).map(a => \`${a.nombre.trim()} (${a.nota})\`)`.

---

#### Lección U4-L03: Búsqueda y validación: `find()`, `findIndex()`, `some()`, `every()` e `includes()`

- **Código**: `U4-L03`
- **Título**: Búsqueda y validación: `find()`, `findIndex()`, `some()`, `every()` e `includes()`
- **previousTitles**: `[]` (lección nueva)
- **Duración estimada**: 15 min
- **xpReward**: 200
- **Prerequisito**: `U4-L02`

##### Objetivo pedagógico
Elegir entre `.find()`, `.findIndex()`, `.some()`, `.every()` e `.includes()` según se busque un elemento, su posición, la existencia de al menos una coincidencia o el cumplimiento universal de una regla, aprovechando su evaluación en cortocircuito.

##### Contexto práctico
Antes de procesar un envío necesitas validar si **todos** los productos tienen stock (`.every()`), si **algún** artículo requiere refrigeración (`.some()`), localizar el primer cupón aplicable (`.find()`) o comprobar si un rol está en la lista permitida (`.includes()`).

##### Teoría detallada
No siempre quieres construir un nuevo arreglo con `.filter()`. Estos cinco métodos especializados responden preguntas concretas y **se detienen en cuanto encuentran la respuesta** (cortocircuito):
- **`.includes(valor)`**: comprueba si un valor primitivo existe en el arreglo (`true`/`false`), sin necesidad de callback.
- **`.find(predicado)`**: devuelve el **primer elemento** que cumple el predicado, o **`undefined`** si ninguno coincide.
- **`.findIndex(predicado)`**: devuelve el **índice** del primer elemento coincidente, o **`-1`** si no existe.
- **`.some(predicado)`**: devuelve `true` si **al menos un** elemento cumple la condición (en un arreglo vacío devuelve `false`).
- **`.every(predicado)`**: devuelve `true` si **todos** los elementos cumplen la condición (en un arreglo vacío devuelve `true` por vacuidad).

##### Comparación / Errores comunes (`comparison`)
- **Usar `.filter(p)[0]` en lugar de `.find(p)`**: `.filter()` recorre el arreglo completo innecesariamente, mientras `.find()` se detiene en la primera coincidencia.
- **Olvidar que `.find()` puede devolver `undefined`**: acceder directo a `usuario.find(...).nombre` lanza `TypeError` si no hay coincidencia; combínalo con `?.` y `??`.
- **Tratar `-1` de `.findIndex()` como *falsy***: en JavaScript `-1` es **truthy**. Siempre valida `idx !== -1` (o `idx >= 0`), nunca `if (idx)`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **`.find(x => x > 15)` sobre `[5, 12, 18, 25]`**: revisa `5` (no), `12` (no), `18` (sí) → se detiene y devuelve `18` sin visitar `25`.
2. **`.findIndex(x => x === 99)`**: recorre todos y al no hallar `99` devuelve `-1`.
3. **`.some(x => x > 20)`**: se detiene en `25` y retorna `true`.
4. **`.every(x => x > 10)`**: falla en el primer elemento (`5`), corta de inmediato y retorna `false`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u4-l3-example-1`) — Búsqueda segura con `.find()`, `?.` y `.findIndex()`**
Buscamos un elemento existente y uno ausente manejando `undefined` y `-1` de forma segura.
```javascript
const tareas = [
  { id: 10, nombre: "Diseñar" },
  { id: 20, nombre: "Codificar" },
];

const t20 = tareas.find(t => t.id === 20);
const t99Nombre = tareas.find(t => t.id === 99)?.nombre ?? "No encontrada";
const pos99 = tareas.findIndex(t => t.id === 99);

console.log(t20.nombre, "|", t99Nombre, "|", pos99);
```
`expectedOutput`:
```text
Codificar | No encontrada | -1
```

**Ejemplo 2 (`js-u4-l3-example-2`) — Validación colectiva con `.some()`, `.every()` e `.includes()`**
Verificamos permisos y reglas de carrito con respuestas booleanas directas.
```javascript
const roles = ["lector", "editor"];
const carrito = [
  { nombre: "Monitor", stock: 4, fragil: true },
  { nombre: "Cable", stock: 12, fragil: false },
];

const puedeEditar = roles.includes("editor");
const todoConStock = carrito.every(item => item.stock > 0);
const hayFragil = carrito.some(item => item.fragil);

console.log(puedeEditar, todoConStock, hayFragil);
```
`expectedOutput`:
```text
true true true
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u4-l3-ex1` — Verificar membresía y todo positivo**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `.includes()` en primitivos y `.every()` para validar todos los elementos.
   - **Enunciado**: Dado `permitidos = ["GET", "POST"]` y `tiempos = [12, 18, 25]`, imprime si `"POST"` está en `permitidos` y si todos los `tiempos` son menores que `30` (separados por espacio).
   - **initialCode**:
```javascript
const permitidos = ["GET", "POST"];
const tiempos = [12, 18, 25];
// Imprime el resultado de .includes() y .every()
```
   - **expectedOutput**:
```text
true true
```
   - **Validación**: `mustContain`: `[".includes(", ".every("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica uso de ambos métodos.
   - **hint**: `console.log(permitidos.includes("POST"), tiempos.every(t => t < 30));`.

2. **`js-u4-l3-ex2` — Localizar primer error con `.find()` y alerta con `.some()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `.some()` para detección rápida y `.find()` para recuperar el primer objeto coincidente.
   - **Enunciado**: En `registros`, verifica con `.some()` si existe algún elemento con `nivel === "ERROR"`, y obtén con `.find()` el campo `mensaje` de ese primer error. Imprime `${hayError}: ${primerMensaje}`.
   - **initialCode**:
```javascript
const registros = [
  { nivel: "INFO", mensaje: "Inicio" },
  { nivel: "ERROR", mensaje: "Puerto ocupado" },
  { nivel: "ERROR", mensaje: "Tiempo agotado" },
];
// Usa .some() y .find() para imprimir "true: Puerto ocupado"
```
   - **expectedOutput**:
```text
true: Puerto ocupado
```
   - **Validación**: `mustContain`: `[".some(", ".find("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba que `.find()` devuelva el primer registro de error.
   - **hint**: `const hayError = registros.some(r => r.nivel === "ERROR");` y `const primer = registros.find(r => r.nivel === "ERROR");`.

3. **`js-u4-l3-ex3` — Reparar validación de `-1` y `undefined` en búsquedas fallidas**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Manejar correctamente `-1` en `.findIndex()` y `undefined` en `.find()`.
   - **Enunciado**: El código falla porque trata `-1` como falso (`if (!idx)` es `false` cuando `idx === -1`) y lee `.precio` sobre `undefined`. Corrígelo usando `idx === -1` y `?.` + `??` para imprimir `Sin índice | 0`.
   - **initialCode**:
```javascript
const catalogo = [{ codigo: "A1", precio: 50 }];
const idx = catalogo.findIndex(p => p.codigo === "Z9");
const etiquetaIdx = idx ? `Pos ${idx}` : "Sin índice";
const precio = catalogo.find(p => p.codigo === "Z9").precio;
console.log(`${etiquetaIdx} | ${precio}`);
```
   - **expectedOutput**:
```text
Sin índice | 0
```
   - **Validación**: `mustContain`: `[".findIndex(", ".find(", "?.", "??"]` | `mustNotContain`: `[]` | `hiddenValidation`: prueba también cuando `idx === 0` (el primer elemento existe).
   - **hint**: Cambia la condición a `idx !== -1` (o `idx >= 0`) y usa `catalogo.find(...)?.precio ?? 0`.

4. **`js-u4-l3-ex4` — Validador integral de lote de producción**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Orquestar `.every()`, `.some()`, `.findIndex()` y `.includes()` en un chequeo de calidad.
   - **Enunciado**: Para `lote` y `estadosValidos = ["ok", "revisar"]`: comprueba con `.every()` si todos tienen `estado` dentro de `estadosValidos` (`.includes()`), con `.some()` si alguno requiere `"revisar"`, y con `.findIndex()` la posición del primero en `"revisar"`. Imprime `Válidos: true | Revisar: true (idx 1)`.
   - **initialCode**:
```javascript
const estadosValidos = ["ok", "revisar"];
const lote = [
  { id: 1, estado: "ok" },
  { id: 2, estado: "revisar" },
  { id: 3, estado: "ok" },
];
// Calcula todosValidos, hayRevision e idxRevision e imprime el resumen
```
   - **expectedOutput**:
```text
Válidos: true | Revisar: true (idx 1)
```
   - **Validación**: `mustContain`: `[".every(", ".includes(", ".some(", ".findIndex("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica la combinación de los cuatro métodos.
   - **hint**: `lote.every(item => estadosValidos.includes(item.estado))` combina `.every()` e `.includes()`.

---

#### Lección U4-L04: Reducción y aplanamiento: `reduce()`, `flat()`, `flatMap()` y ordenamiento seguro

- **Código**: `U4-L04`
- **Título**: Reducción y aplanamiento: `reduce()`, `flat()`, `flatMap()` y ordenamiento seguro
- **previousTitles**: `["Acumular valores con reduce", "Reducir la Carga Útil", "Ordenar números con sort", "Anomalía de Ordenamiento de Arreglos"]`
- **Duración estimada**: 18 min
- **xpReward**: 200
- **Prerequisito**: `U4-L03`

##### Objetivo pedagógico
Consolidar colecciones en un único resultado (número, texto u objeto) mediante `.reduce()` con valor inicial explícito, normalizar arreglos anidados con `.flat()` y `.flatMap()`, y ordenar números o textos de forma **inmutable** usando `.toSorted()` (ES2023 / Node 20) o `[...arr].sort()`.

##### Contexto práctico
Generar el total de una factura, contar cuántas veces aparece cada etiqueta, reunir todas las etiquetas de múltiples artículos en una sola lista y presentar un ranking de puntajes sin alterar el orden original de entrada.

##### Teoría detallada
1. **`.reduce((acumulador, elemento) => nuevoAcumulador, valorInicial)`**: recorre el arreglo actualizando `acumulador` paso a paso hasta retornar un solo valor final. Proporcionar **siempre `valorInicial`** (como `0`, `[]` o `{}`) evita errores en arreglos vacíos y deja claro el tipo de salida.
2. **`.flat(profundidad = 1)`**: aplana un arreglo de arreglos en un único nivel (`[[1, 2], [3]].flat()` → `[1, 2, 3]`).
3. **`.flatMap(fn)`**: equivale a ejecutar `.map(fn)` seguido de `.flat(1)` en una sola pasada eficiente; ideal cuando cada elemento produce cero, uno o varios resultados.
4. **Ordenamiento seguro**: el clásico `.sort()` **muta** el arreglo original y además convierte los elementos a texto al comparar si no pasas un comparador (`[10, 2].sort()` produce `[10, 2]` porque `"10" < "2"`). Para ordenar números correctamente y **sin mutar**:
   - Usa **`arr.toSorted((a, b) => a - b)`** (disponible nativamente en Node 20), o `[...arr].sort((a, b) => a - b)`.
   - Para texto sensible al idioma, usa `(a, b) => a.localeCompare(b)`.

##### Comparación / Errores comunes (`comparison`)
- **Olvidar `return` en `.reduce()`**: si en una iteración no retornas el acumulador, en la siguiente vuelta `acc` vale `undefined` y produce `NaN` o `TypeError`.
- **Usar `.sort()` sin comparador en números**: `[100, 20, 3].sort()` ordena alfabéticamente como `[100, 20, 3]`. Pasa `(a, b) => a - b` para ascendente o `(a, b) => b - a` para descendente.
- **Llamar `.sort()` directo sobre una entrada compartida**: muta el arreglo original; prefiere `.toSorted(...)`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **`.reduce((acc, n) => acc + n, 0)` sobre `[4, 6, 10]`**: `acc=0` → `+4` = `4` → `+6` = `10` → `+10` = `20`.
2. **`.flat()`**: `[["a", "b"], ["c"]]` colapsa un nivel produciendo `["a", "b", "c"]`.
3. **`.flatMap(u => u.tags)`**: mapea cada usuario a su arreglo de etiquetas y las fusiona en una lista plana en un solo paso.
4. **`.toSorted((a, b) => a - b)`**: `[30, 5, 12]` genera un nuevo arreglo `[5, 12, 30]` dejando `[30, 5, 12]` intacto.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u4-l4-example-1`) — `.reduce()` numérico y agrupación en objeto**
Calculamos un total ponderado y contamos frecuencias en una sola pasada cada uno.
```javascript
const carrito = [
  { nombre: "Libro", precio: 15, cant: 2 },
  { nombre: "Lápiz", precio: 3, cant: 4 },
];

const total = carrito.reduce((acc, item) => acc + item.precio * item.cant, 0);
const conteoPorTipo = ["ok", "err", "ok", "ok"].reduce((acc, estado) => {
  acc[estado] = (acc[estado] ?? 0) + 1;
  return acc;
}, {});

console.log(`Total: ${total} | ok=${conteoPorTipo.ok}, err=${conteoPorTipo.err}`);
```
`expectedOutput`:
```text
Total: 42 | ok=3, err=1
```

**Ejemplo 2 (`js-u4-l4-example-2`) — `.flatMap()` y `.toSorted()` inmutable**
Aplanamos etiquetas de varios cursos y ordenamos puntajes sin mutar el arreglo original.
```javascript
const cursos = [
  { nombre: "JS", tags: ["web", "node"] },
  { nombre: "SQL", tags: ["datos"] },
];
const todasTags = cursos.flatMap(c => c.tags);

const puntajes = [100, 9, 42];
const ordenados = puntajes.toSorted((a, b) => a - b);

console.log(todasTags.join(","));
console.log("Original:", puntajes.join("-"), "| Ordenado:", ordenados.join("-"));
```
`expectedOutput`:
```text
web,node,datos
Original: 100-9-42 | Ordenado: 9-42-100
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u4-l4-ex1` — Sumar duración total con `.reduce()`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Acumular un arreglo numérico con `.reduce()` usando `0` como valor inicial.
   - **Enunciado**: Dado `minutos = [12, 18, 25, 5]`, usa `.reduce()` con valor inicial `0` para calcular la suma total e imprímela.
   - **initialCode**:
```javascript
const minutos = [12, 18, 25, 5];
// Suma con .reduce() e imprime 60
```
   - **expectedOutput**:
```text
60
```
   - **Validación**: `mustContain`: `[".reduce("]` | `mustNotContain`: `["for"]` | `hiddenValidation`: verifica valor inicial explícito `0`.
   - **hint**: `const total = minutos.reduce((acc, m) => acc + m, 0);`.

2. **`js-u4-l4-ex2` — Aplanar etiquetas con `.flatMap()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar mapeo y aplanamiento en un paso con `.flatMap()`.
   - **Enunciado**: Tienes un arreglo de artículos, cada uno con `etiquetas`. Usa `.flatMap()` para obtener una sola lista plana con todas las etiquetas e imprímelas unidas por `" | "`.
   - **initialCode**:
```javascript
const articulos = [
  { titulo: "A", etiquetas: ["js", "es2022"] },
  { titulo: "B", etiquetas: ["node"] },
  { titulo: "C", etiquetas: ["async", "promesas"] },
];
// Usa .flatMap() e imprime "js | es2022 | node | async | promesas"
```
   - **expectedOutput**:
```text
js | es2022 | node | async | promesas
```
   - **Validación**: `mustContain`: `[".flatMap("]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma el uso directo de `.flatMap()`.
   - **hint**: `articulos.flatMap(a => a.etiquetas).join(" | ")`.

3. **`js-u4-l4-ex3` — Reparar `.sort()` lexicográfico y mutación de entrada**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un ordenamiento numérico que ordenaba como cadenas y mutaba el arreglo original.
   - **Enunciado**: El código imprime `100,25,8` en ambos arreglos porque `.sort()` ordena alfabéticamente y muta `tiempos`. Corrígelo usando `.toSorted()` con comparador numérico ascendente para mostrar `Original: 25,8,100 | Ordenado: 8,25,100`.
   - **initialCode**:
```javascript
const tiempos = [25, 8, 100];
const ordenados = tiempos.sort();
console.log(`Original: ${tiempos.join(",")} | Ordenado: ${ordenados.join(",")}`);
```
   - **expectedOutput**:
```text
Original: 25,8,100 | Ordenado: 8,25,100
```
   - **Validación**: `mustContain`: `[".toSorted("]` | `mustNotContain`: `[".sort("]` | `hiddenValidation`: garantiza que `tiempos` permanezca intacto y el orden sea numérico.
   - **hint**: Cambia `.sort()` por `.toSorted((a, b) => a - b)`.

4. **`js-u4-l4-ex4` — Resumen estadístico de puntuaciones**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `.flat()`, `.toSorted()` descendente y `.reduce()` sobre datos anidados.
   - **Enunciado**: Tienes `rondas = [[10, 40], [5, 25]]`. Aplana las rondas con `.flat()`, ordénalas de mayor a menor sin mutar usando `.toSorted((a, b) => b - a)`, y suma todas con `.reduce()`. Imprime `Top: 40 | Suma: 80`.
   - **initialCode**:
```javascript
const rondas = [[10, 40], [5, 25]];
// Aplana con .flat(), ordena descendente con .toSorted() y suma con .reduce()
```
   - **expectedOutput**:
```text
Top: 40 | Suma: 80
```
   - **Validación**: `mustContain`: `[".flat(", ".toSorted(", ".reduce("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el máximo salga de `descendentes[0]` y la suma de `.reduce()`.
   - **hint**: `const planas = rondas.flat(); const desc = planas.toSorted((a, b) => b - a); const suma = planas.reduce((acc, n) => acc + n, 0);`.

---

#### Examen de la Unidad 4: Arreglos y programación declarativa

- **Título**: Evaluación: Arreglos y programación declarativa
- **Descripción**: Valida el manejo de inmutabilidad en arreglos, copias superficiales, pipelines con `map`/`filter`, métodos de búsqueda/validación y reducción/ordenamiento seguro.
- **passingScore**: 70
- **xpReward**: 250

##### Parte 1 — Teoría (6 preguntas)

1. **`js-u4-q1`** *(Tema: Inmutabilidad y `.slice()` vs `.splice()`)*
   - **Enunciado**: ¿Cuál de estas operaciones **no muta** el arreglo `lista`?
   - **Opciones**:
     - `A`: `lista.splice(1, 2)`
     - `B`: `lista.sort()`
     - `C`: `lista.slice(1, 3)`
     - `D`: `lista.push("nuevo")`
   - **Respuesta correcta**: `C`
   - **Explicación**: `.slice()` devuelve un nuevo arreglo con el subrango indicado sin alterar `lista`; los otros tres modifican el arreglo original.

2. **`js-u4-q2`** *(Tema: `map()` vs `filter()`)*
   - **Enunciado**: ¿Qué ocurre si ejecutas `[1, 2, 3].map(n => { if (n > 1) return n * 10; })`?
   - **Opciones**:
     - `A`: Devuelve `[20, 30]`.
     - `B`: Devuelve `[undefined, 20, 30]` porque `.map()` siempre conserva la misma longitud.
     - `C`: Lanza `TypeError`.
     - `D`: Devuelve `[1, 20, 30]`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `.map()` transforma cada elemento uno a uno; cuando una rama no ejecuta `return`, el valor para esa posición es `undefined`. Para descartar elementos debes usar `.filter()`.

3. **`js-u4-q3`** *(Tema: `.find()` vs `.findIndex()`)*
   - **Enunciado**: ¿Qué devuelven `.find()` y `.findIndex()` respectivamente cuando ningún elemento cumple el predicado?
   - **Opciones**:
     - `A`: `null` y `0`
     - `B`: `false` y `-1`
     - `C`: `undefined` y `-1`
     - `D`: `[]` y `undefined`
   - **Respuesta correcta**: `C`
   - **Explicación**: `.find()` retorna `undefined` al no hallar coincidencia, mientras que `.findIndex()` retorna `-1`.

4. **`js-u4-q4`** *(Tema: `.some()` y `.every()`)*
   - **Enunciado**: En `[4, 8, 12]`, ¿qué producen `arr.every(n => n > 5)` y `arr.some(n => n > 10)`?
   - **Opciones**:
     - `A`: `false` y `true`
     - `B`: `true` y `true`
     - `C`: `false` y `false`
     - `D`: `true` y `false`
   - **Respuesta correcta**: `A`
   - **Explicación**: `4` no es mayor que `5`, así que `.every()` devuelve `false`; `12` es mayor que `10`, así que `.some()` devuelve `true`.

5. **`js-u4-q5`** *(Tema: `.reduce()`)*
   - **Enunciado**: ¿Para qué sirve el segundo argumento de `arr.reduce(fn, valorInicial)`?
   - **Opciones**:
     - `A`: Indica el índice desde donde empezar a contar.
     - `B`: Define el número máximo de iteraciones.
     - `C`: Fija el valor inicial del acumulador y evita errores si el arreglo está vacío.
     - `D`: Ordena el arreglo antes de reducirlo.
   - **Respuesta correcta**: `C`
   - **Explicación**: El segundo argumento inicializa el acumulador desde la primera vuelta y garantiza un retorno seguro en arreglos vacíos.

6. **`js-u4-q6`** *(Tema: Ordenamiento seguro)*
   - **Enunciado**: ¿Qué resultado produce `[10, 2, 30].toSorted((a, b) => b - a)`?
   - **Opciones**:
     - `A`: `[2, 10, 30]` mutando el original.
     - `B`: `[30, 10, 2]` en un arreglo nuevo sin mutar el original.
     - `C`: `[30, 2, 10]` en un arreglo nuevo.
     - `D`: `["30", "2", "10"]`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `.toSorted()` no muta el arreglo original y el comparador `b - a` ordena numéricamente de mayor a menor.

##### Parte 2 — Práctica (3 retos integradores)

1. **`js-u4-p1` — Pipeline de facturación con `.filter()`, `.map()` y `.reduce()`**
   - **Enunciado**: Dado `movimientos`, filtra los de `tipo === "venta"`, obtén sus montos con descuento (`monto - 5`) usando `.map()` y súmalos con `.reduce()`. Imprime `Ingreso neto: 95`.
   - **initialCode**:
```javascript
const movimientos = [
  { tipo: "venta", monto: 50 },
  { tipo: "reembolso", monto: 20 },
  { tipo: "venta", monto: 55 },
];
// Filtra ventas, resta 5 a cada una y suma el total
```
   - **expectedOutput**:
```text
Ingreso neto: 95
```
   - **Validación**: `mustContain`: `[".filter(", ".map(", ".reduce("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el pipeline procese dinámicamente `movimientos`.
   - **hint**: `.filter(m => m.tipo === "venta").map(m => m.monto - 5).reduce((acc, n) => acc + n, 0)`.

2. **`js-u4-p2` — Validación y búsqueda en catálogo**
   - **Enunciado**: En `items`, comprueba con `.every()` si todos tienen `precio > 0`, busca con `.find()` el ítem con `sku === "B2"` y muestra `${todosPositivos} | ${encontrado?.nombre ?? "N/A"}`.
   - **initialCode**:
```javascript
const items = [
  { sku: "A1", nombre: "Mouse", precio: 25 },
  { sku: "B2", nombre: "Teclado", precio: 60 },
];
// Valida con .every() y busca con .find()
```
   - **expectedOutput**:
```text
true | Teclado
```
   - **Validación**: `mustContain`: `[".every(", ".find("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba manejo seguro si no existiera el SKU.
   - **hint**: `const encontrado = items.find(i => i.sku === "B2");`.

3. **`js-u4-p3` — Ranking inmutable de puntuaciones anidadas**
   - **Enunciado**: Recibes `salas = [[12, 45], [8, 30]]`. Aplana con `.flat()`, ordena de menor a mayor sin mutar usando `.toSorted((a, b) => a - b)` y extrae el máximo con `.at(-1)`. Imprime `Lista: 8,12,30,45 | Máximo: 45`.
   - **initialCode**:
```javascript
const salas = [[12, 45], [8, 30]];
// Aplana, ordena ascendente sin mutar y obtén el último elemento con .at(-1)
```
   - **expectedOutput**:
```text
Lista: 8,12,30,45 | Máximo: 45
```
   - **Validación**: `mustContain`: `[".flat(", ".toSorted(", ".at(-1)"]` | `mustNotContain`: `[".sort("]` | `hiddenValidation`: verifica que `salas` mantenga su estructura original intacta.
   - **hint**: `const ordenadas = salas.flat().toSorted((a, b) => a - b);`.

---

### Unidad 5: Objetos, desestructuración y colecciones (`objetos-y-colecciones`)

#### Lección U5-L01: Objetos literales, propiedades calculadas, `Object.keys`/`values`/`entries` y `Object.fromEntries`

- **Código**: `U5-L01`
- **Título**: Objetos literales, propiedades calculadas, `Object.keys`/`values`/`entries` y `Object.fromEntries`
- **previousTitles**: `["Crear un objeto con propiedades", "Estructuras de Datos", "Actualizar una propiedad de un objeto", "Cuestionario de Mutación de Objetos"]`
- **Duración estimada**: 16 min
- **xpReward**: 200
- **Prerequisito**: `U4-L04`

##### Objetivo pedagógico
Modelar entidades mediante objetos literales y propiedades abreviadas o calculadas (`[claveDinamica]`), inspeccionar y transformar sus pares clave-valor con `Object.keys()`, `Object.values()`, `Object.entries()` y reconstruir objetos limpios con `Object.fromEntries()`.

##### Contexto práctico
Las respuestas de APIs, configuraciones de aplicación y diccionarios de precios llegan como objetos JSON. A menudo necesitas filtrar claves nulas, transformar todos los precios de un catálogo o construir propiedades cuyo nombre viene en una variable.

##### Teoría detallada
Un **objeto literal** agrupa pares `clave: valor`:
- **Atajo de propiedad** (*shorthand*): si la variable se llama igual que la clave (`const nombre = "Ada";`), puedes escribir `{ nombre }` en lugar de `{ nombre: nombre }`.
- **Propiedades calculadas**: entre corchetes `[expresion]` dentro de `{ ... }`, puedes usar el valor de una variable como nombre de propiedad: `const campo = "rol"; const u = { [campo]: "admin" };` produce `{ rol: "admin" }`.
- **Lectura dinámica**: `u.rol` usa notación de punto cuando conoces la clave; `u[campo]` usa corchetes cuando la clave está guardada en una variable.

Como los objetos no tienen `.map()` ni `.filter()` propios, JavaScript provee métodos estáticos en `Object` para convertirlos a arreglos y viceversa:
- **`Object.keys(obj)`**: arreglo con todas las claves propias enumerables.
- **`Object.values(obj)`**: arreglo con todos los valores.
- **`Object.entries(obj)`**: arreglo de pares `[clave, valor]`.
- **`Object.fromEntries(pares)`**: operación inversa; convierte un arreglo (o `Map`) de pares `[clave, valor]` de vuelta en un objeto.

##### Comparación / Errores comunes (`comparison`)
- **Usar punto con una variable clave**: `obj.campo` busca literalmente la propiedad `"campo"`, no el valor guardado dentro de la variable `campo`. Usa `obj[campo]`.
- **Olvidar los corchetes al crear una propiedad dinámica**: `{ clave: 1 }` crea la clave literal `"clave"`, mientras que `{ [clave]: 1 }` evalúa la variable `clave`.
- **Intentar llamar `obj.map(...)`**: los objetos planos no heredan de `Array.prototype`; conviértelos primero con `Object.entries(obj).map(...)` y reconstruye con `Object.fromEntries(...)`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Propiedad calculada**: `clave = "puerto"` → `{ [clave]: 8080 }` crea `{ puerto: 8080 }`.
2. **Descomposición con `Object.entries()`**: `{ a: 10, b: 20 }` pasa a `[["a", 10], ["b", 20]]`.
3. **Transformación como arreglo**: `.map(([k, v]) => [k, v * 2])` produce `[["a", 20], ["b", 40]]`.
4. **Reconstrucción**: `Object.fromEntries(...)` vuelve a ensamblar `{ a: 20, b: 40 }`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u5-l1-example-1`) — Shorthand, propiedad calculada y lectura dinámica**
Construimos un objeto combinando propiedades fijas, abreviadas y calculadas.
```javascript
const nombre = "Nora";
const campoExtra = "ciudad";
const perfil = {
  nombre,
  activo: true,
  [campoExtra]: "Quito",
};

console.log(perfil.nombre, perfil[campoExtra], Object.keys(perfil).join(","));
```
`expectedOutput`:
```text
Nora Quito nombre,activo,ciudad
```

**Ejemplo 2 (`js-u5-l1-example-2`) — Transformar un objeto con `Object.entries()` y `Object.fromEntries()`**
Filtramos y actualizamos precios de un catálogo sin mutar el objeto original.
```javascript
const tarifas = { basico: 10, pro: 25, gratis: 0 };

const soloDePago = Object.fromEntries(
  Object.entries(tarifas)
    .filter(([, precio]) => precio > 0)
    .map(([plan, precio]) => [plan, precio + 5])
);

console.log(soloDePago.basico, soloDePago.pro, "gratis" in soloDePago);
```
`expectedOutput`:
```text
15 30 false
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u5-l1-ex1` — Propiedad abreviada y calculada**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Declarar un objeto usando shorthand y una clave dinámica `[clave]`.
   - **Enunciado**: Con `id = 42` y `campo = "nivel"`, crea `ficha` usando shorthand para `id` y propiedad calculada para `[campo]: "avanzado"`. Imprime `${ficha.id}: ${ficha.nivel}`.
   - **initialCode**:
```javascript
const id = 42;
const campo = "nivel";
// Crea ficha con id y [campo]: "avanzado"
```
   - **expectedOutput**:
```text
42: avanzado
```
   - **Validación**: `mustContain`: `["[campo]"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba que no se escriba `nivel:` literal.
   - **hint**: `const ficha = { id, [campo]: "avanzado" };`.

2. **`js-u5-l1-ex2` — Sumar valores de un objeto con `Object.values()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Extraer los valores de un objeto diccionario y acumularlos con `.reduce()`.
   - **Enunciado**: Dado `gastos = { comida: 45, transporte: 20, internet: 35 }`, usa `Object.values()` y `.reduce()` para sumar todos los gastos e imprime el total.
   - **initialCode**:
```javascript
const gastos = { comida: 45, transporte: 20, internet: 35 };
// Suma los valores con Object.values(gastos)
```
   - **expectedOutput**:
```text
100
```
   - **Validación**: `mustContain`: `["Object.values(", ".reduce("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica el cálculo dinámico desde `Object.values(gastos)`.
   - **hint**: `const total = Object.values(gastos).reduce((acc, v) => acc + v, 0);`.

3. **`js-u5-l1-ex3` — Corregir acceso con punto sobre clave variable**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Distinguir entre notación de punto y notación de corchetes para claves dinámicas.
   - **Enunciado**: La función `leerAjuste` siempre busca la propiedad literal `"clave"` y devuelve `undefined`. Corrígela con notación de corchetes y `??` para que imprima `oscuro | 14`.
   - **initialCode**:
```javascript
const config = { tema: "oscuro", fuente: 14 };
function leerAjuste(obj, clave) {
  return obj.clave ?? "desconocido";
}
console.log(leerAjuste(config, "tema"), "|", leerAjuste(config, "fuente"));
```
   - **expectedOutput**:
```text
oscuro | 14
```
   - **Validación**: `mustContain`: `["obj[clave]"]` | `mustNotContain`: `["obj.clave"]` | `hiddenValidation`: verifica también una clave ausente devolviendo `"desconocido"`.
   - **hint**: Cambia `obj.clave` por `obj[clave]`.

4. **`js-u5-l1-ex4` — Limpiar valores vacíos con `entries` y `fromEntries`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Transformar un objeto mediante el ciclo `Object.entries()` → `.filter()` → `Object.fromEntries()`.
   - **Enunciado**: Dado `formulario = { nombre: "Lia", apodo: null, pais: "PE", bio: undefined }`, crea `limpio` conservando únicamente las entradas cuyo valor no sea `null` ni `undefined` (`v != null` o `v !== null && v !== undefined`). Imprime las claves de `limpio` unidas por `","` y `limpio.pais` separados por `" -> "`.
   - **initialCode**:
```javascript
const formulario = { nombre: "Lia", apodo: null, pais: "PE", bio: undefined };
// Filtra entradas con Object.entries y reconstruye con Object.fromEntries
```
   - **expectedOutput**:
```text
nombre,pais -> PE
```
   - **Validación**: `mustContain`: `["Object.entries(", "Object.fromEntries(", "Object.keys("]` | `mustNotContain`: `["delete "]` | `hiddenValidation`: verifica que `formulario` original no sea mutado.
   - **hint**: `const limpio = Object.fromEntries(Object.entries(formulario).filter(([, v]) => v !== null && v !== undefined));`.

---

#### Lección U5-L02: Desestructuración de objetos/arreglos, alias, valores por defecto y spread/rest (`{ ...obj }`)

- **Código**: `U5-L02`
- **Título**: Desestructuración de objetos/arreglos, alias, valores por defecto y spread/rest (`{ ...obj }`)
- **previousTitles**: `["Extraer propiedades con desestructuración", "Acceso por Desestructuración", "Combinar objetos con spread", "Operador de Propagación"]`
- **Duración estimada**: 16 min
- **xpReward**: 200
- **Prerequisito**: `U5-L01`

##### Objetivo pedagógico
Extraer valores de objetos y arreglos de forma declarativa mediante desestructuración con alias (`{ nombre: n }`), valores por defecto (`= "valor"`), anidamiento controlado, y clonar, fusionar o excluir propiedades usando *spread* y *rest* (`{ ...obj }`, `{ omitida, ...resto }`).

##### Contexto práctico
Al recibir un payload de usuario con campos opcionales o sensibles (como `passwordHash`), necesitas extraer solo lo que usará la función, renombrar claves en conflicto y devolver una copia pública sin la propiedad confidencial.

##### Teoría detallada
La **desestructuración** desempaqueta propiedades o posiciones en variables locales en una sola línea:
- **Objetos (por nombre de clave)**: `const { host, puerto = 3000 } = config;` asigna `3000` si `config.puerto === undefined`.
- **Alias**: `const { nombre: nombreUsuario } = usuario;` lee `usuario.nombre` y lo guarda en la variable `nombreUsuario`.
- **Arreglos (por posición)**: `const [primero, , tercero] = lista;` permite saltar posiciones dejando huecos entre comas.
- **Spread en objetos (`{ ...a, ...b }`)**: realiza una **copia superficial** combinando propiedades; si una clave aparece en ambos, prevalece la que va **más a la derecha**.
- **Rest en desestructuración (`const { secreto, ...publico } = cuenta;`)**: separa `secreto` y reúne todas las demás propiedades en un objeto nuevo `publico` sin mutar `cuenta`.

##### Comparación / Errores comunes (`comparison`)
- **Confundir alias con tipo o asignación**: en `const { id: userId } = obj`, la variable creada es `userId` (la de la derecha); `id` no existe como variable.
- **Desestructurar `null` o `undefined`**: `const { a } = null;` lanza `TypeError`. Si el objeto puede faltar, usa respaldo: `const { a } = posibleObj ?? {};`.
- **Poner `{ ...sobreescritura, ...base }` en orden invertido**: si colocas `...base` al final, sobrescribirá tus cambios nuevos. Pon primero la base y al final las sobrescrituras.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Alias + defecto**: `{ titulo: t = "Sin título" }` lee `.titulo`; si es `undefined`, usa `"Sin título"` y lo guarda en `t`.
2. **Rest exclusion**: `const { clave, ...seguro } = { user: "ana", clave: "123", rol: "dev" }` separa `"123"` y produce `seguro = { user: "ana", rol: "dev" }`.
3. **Spread con prioridad derecha**: `{ ...{ tema: "claro", lang: "es" }, ...{ tema: "oscuro" } }` resuelve `tema: "oscuro"`.
4. **Desestructuración de arreglo**: `[x, ...cola] = [10, 20, 30]` asigna `x = 10` y `cola = [20, 30]`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u5-l2-example-1`) — Alias, valores por defecto y desestructuración de parámetros**
Desempaquetamos opciones directamente en la firma de una función con respaldo seguro `{}`.
```javascript
function iniciar({ host: servidor = "127.0.0.1", puerto = 8080 } = {}) {
  return `${servidor}:${puerto}`;
}

console.log(iniciar({ host: "api.local" }));
console.log(iniciar());
```
`expectedOutput`:
```text
api.local:8080
127.0.0.1:8080
```

**Ejemplo 2 (`js-u5-l2-example-2`) — Rest para omitir propiedad y spread para fusionar**
Quitamos una propiedad sensible de forma inmutable y combinamos preferencias.
```javascript
const cuenta = { id: 7, correo: "ada@dev.io", hash: "xyz999" };
const { hash, ...cuentaPublica } = cuenta;
const actualizada = { ...cuentaPublica, plan: "pro" };

console.log("Tiene hash:", "hash" in actualizada, "|", actualizada.correo, actualizada.plan);
```
`expectedOutput`:
```text
Tiene hash: false | ada@dev.io pro
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u5-l2-ex1` — Desestructurar arreglo con resto**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Extraer el primer elemento y el resto de un arreglo en una línea.
   - **Enunciado**: Usa desestructuración de arreglos sobre `cola = ["urgente", "media", "baja"]` para guardar el primero en `principal` y los restantes en `pendientes`. Imprime `${principal} (${pendientes.length})`.
   - **initialCode**:
```javascript
const cola = ["urgente", "media", "baja"];
// Desestructura en principal y ...pendientes
```
   - **expectedOutput**:
```text
urgente (2)
```
   - **Validación**: `mustContain`: `["...pendientes", "["]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica uso de desestructuración de arreglo.
   - **hint**: `const [principal, ...pendientes] = cola;`.

2. **`js-u5-l2-ex2` — Alias y valor por defecto al leer un objeto**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Renombrar propiedades extraídas con `prop: alias` y asignar valores por defecto.
   - **Enunciado**: De `respuesta = { status: 200 }`, desestructura `status` con el alias `codigo` y `mensaje` con valor por defecto `"OK"`. Imprime `${codigo}: ${mensaje}`.
   - **initialCode**:
```javascript
const respuesta = { status: 200 };
// Extrae status como codigo y mensaje con defecto "OK"
```
   - **expectedOutput**:
```text
200: OK
```
   - **Validación**: `mustContain`: `["status: codigo", "mensaje ="]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba lectura cuando `mensaje` sí viene en `respuesta`.
   - **hint**: `const { status: codigo, mensaje = "OK" } = respuesta;`.

3. **`js-u5-l2-ex3` — Reparar orden de spread y desestructuración de `undefined`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el orden de fusión en `{ ... }` y proteger una desestructuración frente a `undefined`.
   - **Enunciado**: `mezcla` pone `base` al final y anula el cambio de `tema`, y `leerRol(undefined)` lanza `TypeError`. Corrige ambos fallos para imprimir `oscuro | invitado`.
   - **initialCode**:
```javascript
const base = { tema: "claro", sonido: true };
const usuario = { tema: "oscuro" };
const mezcla = { ...usuario, ...base };

function leerRol(perfil) {
  const { rol = "invitado" } = perfil;
  return rol;
}

console.log(`${mezcla.tema} | ${leerRol(undefined)}`);
```
   - **expectedOutput**:
```text
oscuro | invitado
```
   - **Validación**: `mustContain`: `["...base, ...usuario"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica también `leerRol({ rol: "admin" }) === "admin"`.
   - **hint**: Cambia el orden a `{ ...base, ...usuario }` y usa `(perfil ?? {})` o parámetro por defecto `perfil = {}`.

4. **`js-u5-l2-ex4` — Sanitizar registro y actualizar campos con rest/spread**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar desestructuración con *rest* para excluir propiedades y *spread* para añadir o actualizar campos sin mutar.
   - **Enunciado**: Implementa `publicarUsuario(registro, nuevoEstado)` que excluya `token` usando *rest* y devuelva un nuevo objeto con todas las demás propiedades más `estado: nuevoEstado`. Pruébala con `usr = { nombre: "Sol", token: "sec", estado: "pendiente" }` y `"activo"`. Imprime `${res.nombre} | ${res.estado} | ${"token" in res}`.
   - **initialCode**:
```javascript
function publicarUsuario(registro, nuevoEstado) {
  // Excluye token con rest y retorna copia con estado actualizado
}

const usr = { nombre: "Sol", token: "sec", estado: "pendiente" };
const res = publicarUsuario(usr, "activo");
console.log(`${res.nombre} | ${res.estado} | ${"token" in res}`);
```
   - **expectedOutput**:
```text
Sol | activo | false
```
   - **Validación**: `mustContain`: `["..."]` | `mustNotContain`: `["delete "]` | `hiddenValidation`: verifica que `usr.token` siga existiendo en el objeto original.
   - **hint**: `const { token, ...resto } = registro; return { ...resto, estado: nuevoEstado };`.

---

#### Lección U5-L03: `Map` y `Set` modernos

- **Código**: `U5-L03`
- **Título**: `Map` y `Set` modernos
- **previousTitles**: `[]` (lección nueva)
- **Duración estimada**: 16 min
- **xpReward**: 200
- **Prerequisito**: `U5-L02`

##### Objetivo pedagógico
Utilizar `Set` para garantizar unicidad de valores y operaciones rápidas de pertenencia, y `Map` para diccionarios clave-valor con cualquier tipo de clave y conteo determinista, distinguiendo sus ventajas frente a arreglos y objetos literales.

##### Contexto práctico
Deduplicar listas de etiquetas repetidas, comprobar en tiempo constante si un ID ya fue procesado o contar frecuencias de eventos sin colisionar con propiedades heredadas del prototipo (`toString`, `constructor`) son tareas diarias que `Set` y `Map` resuelven de forma limpia y segura.

##### Teoría detallada
Aunque los arreglos y objetos literales cubren muchos casos, ES6 introdujo dos colecciones especializadas:
1. **`Set`**: colección de **valores únicos** que conserva el orden de inserción.
   - `new Set(iterable)`: crea el conjunto eliminando duplicados automáticamente.
   - `.add(v)`, `.has(v)`, `.delete(v)`, `.size` (ojo: propiedad `.size`, no `.length`).
   - Convertir de vuelta a arreglo: `[...new Set(lista)]`.
2. **`Map`**: diccionario clave-valor donde **las claves pueden ser de cualquier tipo** (números, objetos, cadenas) sin convertirse a `string`, y sin heredar claves de `Object.prototype`.
   - `.set(k, v)`, `.get(k)`, `.has(k)`, `.delete(k)`, `.size`.
   - Itera en el orden de inserción con `for (const [k, v] of mapa)`.

##### Comparación / Errores comunes (`comparison`)
- **Leer `.length` en `Set` o `Map`**: ambos usan **`.size`**, por lo que `.length` devuelve `undefined`.
- **Acceder a un `Map` con corchetes `mapa["clave"]`**: los corchetes fijan una propiedad normal en el objeto JS y no entran en la estructura del `Map` (`.size` seguirá en `0` y `.get()` no lo encontrará). Usa siempre `.set()` y `.get()`.
- **Usar `{}` para conteos de palabras arbitrarias**: si una palabra es `"constructor"` o `"toString"`, un objeto plano sin `Object.create(null)` choca con su prototipo; `Map` no tiene ese problema.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Deduplicación con `Set`**: `new Set(["a", "b", "a"])` inserta `"a"`, `"b"` y descarta el segundo `"a"` → `.size === 2`.
2. **Búsqueda rápida**: `conjunto.has("b")` devuelve `true` sin recorrer toda una lista.
3. **Diferencia en `Map`**: `mapa.set(1, "uno")` y `mapa.set("1", "texto")` conviven como dos claves distintas (`1 !== "1"`).
4. **Frecuencia determinista**: `mapa.set(k, (mapa.get(k) ?? 0) + 1)` acumula conteos exactos preservando el orden de primera aparición.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u5-l3-example-1`) — Deduplicación limpia con `Set`**
Eliminamos duplicados preservando el orden y consultamos membresía con `.has()`.
```javascript
const etiquetas = ["node", "js", "node", "api", "js"];
const unicas = new Set(etiquetas);
unicas.add("sql");

console.log(unicas.size, unicas.has("api"), [...unicas].join(","));
```
`expectedOutput`:
```text
4 true node,js,api,sql
```

**Ejemplo 2 (`js-u5-l3-example-2`) — Conteo de frecuencias seguro con `Map`**
Contamos ocurrencias de palabras —incluida `"toString"`— sin riesgo de colisión de prototipos.
```javascript
const eventos = ["click", "toString", "click", "envio"];
const conteo = new Map();

for (const ev of eventos) {
  conteo.set(ev, (conteo.get(ev) ?? 0) + 1);
}

const resumen = [...conteo.entries()].map(([k, v]) => `${k}:${v}`);
console.log(resumen.join(" | "));
```
`expectedOutput`:
```text
click:2 | toString:1 | envio:1
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u5-l3-ex1` — Eliminar duplicados con `Set`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Crear un `Set` a partir de un arreglo y convertirlo nuevamente a arreglo con spread.
   - **Enunciado**: Dado `codigos = [101, 102, 101, 103, 102]`, obtén los códigos únicos manteniendo el orden usando `Set` e imprime `[...unicos].join("-")` y `unicos.size` separados por `" | "`.
   - **initialCode**:
```javascript
const codigos = [101, 102, 101, 103, 102];
// Deduplica con Set e imprime "101-102-103 | 3"
```
   - **expectedOutput**:
```text
101-102-103 | 3
```
   - **Validación**: `mustContain`: `["new Set(", ".size"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el uso de `Set` y `.size`.
   - **hint**: `const unicos = new Set(codigos);`.

2. **`js-u5-l3-ex2` — Diccionario de rutas con `Map`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Insertar, consultar y verificar existencia de claves en un `Map`.
   - **Enunciado**: Crea `const rutas = new Map()`, registra `"/inicio"` → `"Home"` y `"/perfil"` → `"Usuario"`. Luego verifica con `.has("/admin")` si existe esa ruta e imprime `${rutas.get("/perfil")} | ${rutas.has("/admin")} | ${rutas.size}`.
   - **initialCode**:
```javascript
const rutas = new Map();
// Usa .set() para registrar "/inicio" y "/perfil", luego imprime el resumen
```
   - **expectedOutput**:
```text
Usuario | false | 2
```
   - **Validación**: `mustContain`: `[".set(", ".get(", ".has(", ".size"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que se usen los métodos de `Map` y no corchetes.
   - **hint**: `rutas.set("/inicio", "Home"); rutas.set("/perfil", "Usuario");`.

3. **`js-u5-l3-ex3` — Reparar uso erróneo de `.length` y corchetes en `Map` y `Set`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir errores típicos al confundir la API de `Map`/`Set` con `Array`/`Object`.
   - **Enunciado**: Este fragmento imprime `undefined` y `0` porque usa `cache["es"]` en lugar de `.set()`/`.get()`, y `.length` en lugar de `.size`. Corrígelo para que muestre `Español | 2`.
   - **initialCode**:
```javascript
const cache = new Map();
cache["es"] = "Español";
const etiquetas = new Set(["a", "b", "a"]);
console.log(`${cache.get("es")} | ${etiquetas.length}`);
```
   - **expectedOutput**:
```text
Español | 2
```
   - **Validación**: `mustContain`: `[".set(", ".get(", ".size"]` | `mustNotContain`: `[".length", "cache["]` | `hiddenValidation`: asegura el uso correcto de métodos de `Map` y propiedad `.size`.
   - **hint**: Reemplaza `cache["es"] = "Español"` por `cache.set("es", "Español")` y `etiquetas.length` por `etiquetas.size`.

4. **`js-u5-l3-ex4` — Contador de votos válidos con `Set` y `Map`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `Set` (lista blanca de opciones válidas) y `Map` (acumulación de frecuencias).
   - **Enunciado**: Tienes `validos = new Set(["js", "rust"])` y `votos = ["js", "php", "rust", "js", "go"]`. Recorre `votos` con `for...of`, ignora los que no estén en `validos` y cuenta los válidos en un `Map`. Imprime `js=${conteo.get("js")}, rust=${conteo.get("rust")}`.
   - **initialCode**:
```javascript
const validos = new Set(["js", "rust"]);
const votos = ["js", "php", "rust", "js", "go"];
const conteo = new Map();
// Cuenta solo los votos presentes en validos
```
   - **expectedOutput**:
```text
js=2, rust=1
```
   - **Validación**: `mustContain`: `[".has(", ".set(", ".get("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `"php"` y `"go"` no existan en `conteo`.
   - **hint**: `if (validos.has(v)) conteo.set(v, (conteo.get(v) ?? 0) + 1);`.

---

#### Lección U5-L04: Serialización con JSON y copia profunda

- **Código**: `U5-L04`
- **Título**: Serialización con JSON y copia profunda
- **previousTitles**: `[]` (lección nueva)
- **Duración estimada**: 15 min
- **xpReward**: 200
- **Prerequisito**: `U5-L03`

##### Objetivo pedagógico
Convertir estructuras de datos a texto JSON y viceversa con `JSON.stringify()` y `JSON.parse()` manejando errores de formato con `try/catch`, comprender las limitaciones de la copia superficial frente a objetos anidados y realizar copias profundas seguras con `structuredClone()` en Node 20.

##### Contexto práctico
Al guardar un borrador de pedido en base de datos, leer una respuesta HTTP en texto plano o clonar un árbol de configuración antes de editar sus subobjetos en pruebas, necesitas serializar correctamente y evitar mutaciones compartidas en niveles profundos.

##### Teoría detallada
**JSON** (*JavaScript Object Notation*) es el formato estándar de intercambio de datos en texto:
- **`JSON.stringify(valor)`**: convierte objetos, arreglos, números, cadenas, booleanos y `null` a una cadena JSON. **Omite** propiedades con valor `undefined` o funciones, y convierte `Date` en texto ISO.
- **`JSON.parse(texto)`**: transforma una cadena JSON válida en estructuras de JavaScript. Si el texto tiene sintaxis inválida (comillas simples, comas colgantes o texto truncado), lanza **`SyntaxError`**, por lo que siempre conviene envolver entradas externas en **`try/catch`**.

**Copia superficial vs copia profunda**:
- `{ ...obj }` y `[...arr]` copian solo el **primer nivel**: si `obj.perfil` es otro objeto, la copia y el original siguen compartiendo el mismo `perfil` en memoria.
- **`structuredClone(valor)`** (nativo en Node 20): realiza una **copia profunda** real de objetos y arreglos anidados, e incluso preserva tipos como `Date`, `Map` y `Set` (aunque no puede clonar funciones).

##### Comparación / Errores comunes (`comparison`)
- **Usar `{ ...obj }` esperando aislar subobjetos**: `copia.meta.activo = false` también modifica `original.meta.activo`. Usa `structuredClone(obj)`.
- **Llamar `JSON.parse()` sin `try/catch` sobre texto no confiable**: cualquier carácter mal formado detiene todo el programa.
- **Usar `JSON.parse(JSON.stringify(obj))` cuando hay `Map`, `Set` o `Date`**: `JSON.stringify` convierte `Set`/`Map` en `{}` vacío y `Date` en string; `structuredClone()` sí los conserva.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Copia superficial `{ ...a }`**: el objeto raíz es nuevo, pero `copia.config` apunta a la misma caja que `a.config`.
2. **Copia profunda `structuredClone(a)`**: duplica tanto el objeto raíz como `config` de forma independiente.
3. **Serialización `JSON.stringify()`**: `{ id: 1, tmp: undefined, ok: true }` se transforma en `'{"id":1,"ok":true}'` (descarta `undefined`).
4. **Deserialización segura**: `try { JSON.parse(raw) } catch { ... }` intercepta un `SyntaxError` sin derribar el proceso.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u5-l4-example-1`) — `JSON.stringify` y `JSON.parse` seguro con `try/catch`**
Serializamos un objeto observando qué ocurre con `undefined` y capturamos un JSON inválido.
```javascript
const payload = { servicio: "auth", puerto: 3000, secreto: undefined };
const json = JSON.stringify(payload);
const leido = JSON.parse(json);

let estadoParseo = "ok";
try {
  JSON.parse("{mal}");
} catch {
  estadoParseo = "error_controlado";
}

console.log(json);
console.log(leido.puerto, estadoParseo);
```
`expectedOutput`:
```text
{"servicio":"auth","puerto":3000}
3000 error_controlado
```

**Ejemplo 2 (`js-u5-l4-example-2`) — Copia profunda con `structuredClone()`**
Editamos un arreglo y un `Set` anidados dentro del clon sin afectar el estado original.
```javascript
const original = {
  nombre: "Base",
  ajustes: { reintentos: 3, etiquetas: new Set(["prod"]) },
};

const clon = structuredClone(original);
clon.ajustes.reintentos = 5;
clon.ajustes.etiquetas.add("canary");

console.log("Original:", original.ajustes.reintentos, original.ajustes.etiquetas.size);
console.log("Clon:", clon.ajustes.reintentos, clon.ajustes.etiquetas.size);
```
`expectedOutput`:
```text
Original: 3 1
Clon: 5 2
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u5-l4-ex1` — Leer y actualizar datos desde JSON**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Convertir una cadena JSON en objeto con `JSON.parse()` y volver a serializarla con `JSON.stringify()`.
   - **Enunciado**: Convierte `texto = '{"modo":"claro","nivel":1}'` en objeto, cambia `nivel` a `2` y muestra la nueva cadena JSON resultante con `JSON.stringify()`.
   - **initialCode**:
```javascript
const texto = '{"modo":"claro","nivel":1}';
// Parsea, actualiza nivel a 2 y serializa de nuevo
```
   - **expectedOutput**:
```text
{"modo":"claro","nivel":2}
```
   - **Validación**: `mustContain`: `["JSON.parse(", "JSON.stringify("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica transformación de objeto y re-serialización.
   - **hint**: `const obj = JSON.parse(texto); obj.nivel = 2; console.log(JSON.stringify(obj));`.

2. **`js-u5-l4-ex2` — Parser JSON tolerante a fallos**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Envolver `JSON.parse()` en `try/catch` para devolver un valor de respaldo ante cadenas corruptas.
   - **Enunciado**: Implementa `parsearSeguro(texto, respaldo)` usando `try/catch` para retornar el objeto parseado si es válido o `respaldo` si falla. Pruébala con `'{"ok":true}'` y con `'{invalido'` (respaldo `{ ok: false }`). Imprime ambos `.ok` separados por espacio.
   - **initialCode**:
```javascript
function parsearSeguro(texto, respaldo) {
  // Usa try/catch con JSON.parse
}

const a = parsearSeguro('{"ok":true}', { ok: false });
const b = parsearSeguro('{invalido', { ok: false });
console.log(a.ok, b.ok);
```
   - **expectedOutput**:
```text
true false
```
   - **Validación**: `mustContain`: `["try", "catch", "JSON.parse("]` | `mustNotContain`: `[]` | `hiddenValidation`: prueba también una cadena vacía `""`.
   - **hint**: `try { return JSON.parse(texto); } catch { return respaldo; }`.

3. **`js-u5-l4-ex3` — Corregir mutación anidada en copia superficial**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar por qué `{ ...plantilla }` comparte subobjetos y reemplazarlo por `structuredClone()`.
   - **Enunciado**: Al cambiar `copia.limites.max`, también cambia `plantilla.limites.max` porque `{ ...plantilla }` solo copió el primer nivel. Reemplaza la copia por `structuredClone()` para imprimir `Original: 10 | Copia: 50`.
   - **initialCode**:
```javascript
const plantilla = { nombre: "Plan", limites: { max: 10 } };
const copia = { ...plantilla };
copia.limites.max = 50;
console.log(`Original: ${plantilla.limites.max} | Copia: ${copia.limites.max}`);
```
   - **expectedOutput**:
```text
Original: 10 | Copia: 50
```
   - **Validación**: `mustContain`: `["structuredClone("]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma independencia completa de `limites`.
   - **hint**: Cambia `{ ...plantilla }` por `structuredClone(plantilla)`.

4. **`js-u5-l4-ex4` — Clonar estado complejo y exportar snapshot JSON**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `structuredClone()` (con arreglo anidado y `Set`) y `JSON.stringify()`.
   - **Enunciado**: Clona profundamente `sesion` con `structuredClone()`, añade `4` al arreglo `clon.pasos` y convierte el `Set` `clon.permisos` a arreglo (`[...clon.permisos]`) en un objeto resumen `{ pasos: clon.pasos, permisos: [...clon.permisos] }`. Imprime en dos líneas `Original pasos: 2` y el `JSON.stringify` del resumen.
   - **initialCode**:
```javascript
const sesion = {
  pasos: [1, 2],
  permisos: new Set(["leer"]),
};
// Clona con structuredClone, añade 4 a clon.pasos y serializa el resumen
```
   - **expectedOutput**:
```text
Original pasos: 2
{"pasos":[1,2,4],"permisos":["leer"]}
```
   - **Validación**: `mustContain`: `["structuredClone(", "JSON.stringify("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `sesion.pasos` conserve 2 elementos.
   - **hint**: `const clon = structuredClone(sesion); clon.pasos.push(4);`.

---

#### Lección U5-L05: Fechas en UTC (`Date` ISO-8601) e internacionalización (`Intl`)

- **Código**: `U5-L05`
- **Título**: Fechas en UTC (`Date` ISO-8601) e internacionalización (`Intl`)
- **previousTitles**: `[]` (lección nueva)
- **Duración estimada**: 16 min
- **xpReward**: 200
- **Prerequisito**: `U5-L04`

##### Objetivo pedagógico
Construir fechas deterministas en UTC mediante cadenas ISO-8601 con sufijo `Z` o `Date.UTC()`, extraer componentes sin sesgo horario usando métodos `getUTC*` (recordando que `getUTCMonth()` es base `0`), calcular diferencias de tiempo con `.getTime()`, y formatear fechas y monedas de manera reproducible con `Intl.DateTimeFormat` e `Intl.NumberFormat`.

##### Contexto práctico
En sistemas de facturación, agendas o registros de auditoría distribuidos entre países, interpretar una fecha según la zona horaria del servidor o imprimir un mes desplazado produce errores difíciles de reproducir. Trabajar en UTC y fijar *locale* + `timeZone: "UTC"` en `Intl` garantiza salidas idénticas en cualquier máquina.

##### Teoría detallada
Un objeto **`Date`** en JavaScript almacena internamente un instante único en **milisegundos desde el Epoch Unix** (`1970-01-01T00:00:00.000Z`). Para que tus cálculos y pruebas sean **100 % deterministas**:
- **Construye desde ISO-8601 con sufijo `Z`**: `new Date("2026-03-15T14:30:00Z")` fija explícitamente UTC (`Z`). También puedes usar `new Date(Date.UTC(2026, 2, 15, 14, 30))`. Evita `new Date()` sin argumentos en ejercicios reproducibles porque depende del reloj del sistema.
- **Lee componentes con métodos `UTC`**:
  - `fecha.getUTCFullYear()` → año de 4 dígitos (ej. `2026`).
  - `fecha.getUTCMonth()` → mes en **base `0`** (`0` = enero, `11` = diciembre), por lo que para mostrar el mes humano debes sumar `+ 1`.
  - `fecha.getUTCDate()` → día del mes (`1`–`31`).
  - `fecha.getUTCHours()` / `getUTCMinutes()` → hora y minutos en UTC.
  - `fecha.getTime()` → milisegundos desde Epoch; restar dos `.getTime()` y dividir entre `86400000` (`1000 * 60 * 60 * 24`) calcula días exactos.
- **Formateo determinista con `Intl`**:
  - `new Intl.DateTimeFormat("es-ES", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "UTC" }).format(fecha)`
  - `new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(1250.5)`

##### Comparación / Errores comunes (`comparison`)
- **Confundir `getUTCMonth()` con base `1`**: `new Date("2026-01-15T00:00:00Z").getUTCMonth()` devuelve `0`, no `1`; recuerda sumar `+ 1` al imprimir o formatear manualmente.
- **Omitir el sufijo `Z` en cadenas ISO con hora**: `new Date("2026-03-15T14:30:00")` se interpreta en la **zona horaria local** del equipo, cambiando según dónde corra el servidor; añade siempre `Z` (`"2026-03-15T14:30:00Z"`).
- **Usar `Intl.DateTimeFormat` sin *locale* explícito ni `timeZone: "UTC"`**: dependerá de la configuración regional del sistema operativo y una hora como `23:30Z` puede saltar al día siguiente en otra zona horaria.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Cadena ISO-8601 con `Z`**: `"2026-03-01T10:00:00Z"` se convierte en un instante UTC exacto independiente del país del servidor.
2. **Lectura UTC base 0**: `.getUTCFullYear()` entrega `2026`, `.getUTCMonth()` entrega `2` (marzo → `+ 1` = `3`), `.getUTCDate()` entrega `1`.
3. **Aritmética de Epoch**: `(fin.getTime() - inicio.getTime()) / 86400000` obtiene la diferencia exacta en días sin verse afectada por cambios de horario de verano.
4. **Proyección `Intl` fijada**: `Intl.DateTimeFormat("es-ES", { ..., timeZone: "UTC" })` e `Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })` producen salidas idénticas en cualquier entorno.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u5-l5-example-1`) — Parseo ISO-8601 UTC y diferencia en días**
Leemos año, mes (`+ 1`) y día en UTC y calculamos días transcurridos entre dos fechas con `.getTime()`.
```javascript
const inicio = new Date("2026-03-01T10:00:00Z");
const fin = new Date("2026-03-04T10:00:00Z");
const anio = inicio.getUTCFullYear();
const mes = inicio.getUTCMonth() + 1;
const dia = inicio.getUTCDate();
const dias = (fin.getTime() - inicio.getTime()) / (1000 * 60 * 60 * 24);

console.log(`${anio}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`);
console.log("Días:", dias);
```
`expectedOutput`:
```text
2026-03-01
Días: 3
```

**Ejemplo 2 (`js-u5-l5-example-2`) — Formateo determinista con `Intl.DateTimeFormat` e `Intl.NumberFormat`**
Fijamos explícitamente *locale*, `timeZone: "UTC"` y moneda para obtener una salida reproducible.
```javascript
const fecha = new Date("2026-11-09T18:45:00Z");
const fmtFecha = new Intl.DateTimeFormat("es-ES", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "UTC",
});
const fmtUsd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

console.log(fmtFecha.format(fecha));
console.log(fmtUsd.format(1250.5));
```
`expectedOutput`:
```text
09/11/2026, 18:45
$1,250.50
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u5-l5-ex1` — Extraer año, mes humano y día en UTC**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Construir un `Date` desde ISO-8601 con `Z` y ajustar `getUTCMonth() + 1`.
   - **Enunciado**: Crea `const f = new Date("2026-08-05T09:15:00Z");` y usa `getUTCFullYear()`, `getUTCMonth() + 1` y `getUTCDate()` para imprimir exactamente `Año: 2026 | Mes: 8 | Día: 5`.
   - **initialCode**:
```javascript
const f = new Date("2026-08-05T09:15:00Z");
// Imprime "Año: 2026 | Mes: 8 | Día: 5" usando métodos getUTC*
```
   - **expectedOutput**:
```text
Año: 2026 | Mes: 8 | Día: 5
```
   - **Validación**: `mustContain`: `["getUTCFullYear()", "getUTCMonth()", "getUTCDate()"]` | `mustNotContain`: `["getMonth(", "getDate("]` | `hiddenValidation`: confirma ajuste `+ 1` en el mes UTC.
   - **hint**: `console.log(\`Año: ${f.getUTCFullYear()} | Mes: ${f.getUTCMonth() + 1} | Día: ${f.getUTCDate()}\`);`.

2. **`js-u5-l5-ex2` — Formatear fecha UTC y precio en dólares con `Intl`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Configurar `Intl.DateTimeFormat` con `timeZone: "UTC"` e `Intl.NumberFormat` con `style: "currency"`.
   - **Enunciado**: Dada `fecha = new Date("2026-04-20T00:00:00Z")`, formatéala con `Intl.DateTimeFormat("es-ES", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "UTC" })` y formatea `49.9` con `Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })`. Imprime `20/04/2026 -> $49.90`.
   - **initialCode**:
```javascript
const fecha = new Date("2026-04-20T00:00:00Z");
// Configura fmtF (es-ES, UTC) y fmtP (en-US, USD) e imprime "20/04/2026 -> $49.90"
```
   - **expectedOutput**:
```text
20/04/2026 -> $49.90
```
   - **Validación**: `mustContain`: `["Intl.DateTimeFormat(", "Intl.NumberFormat(", "UTC", "USD"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica uso de `timeZone: "UTC"` y formateo de moneda.
   - **hint**: `fmtF.format(fecha)` genera `"20/04/2026"` y `fmtP.format(49.9)` genera `"$49.90"`.

3. **`js-u5-l5-ex3` — Corregir sesgo de zona horaria local y mes base 0**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Añadir sufijo `Z`, usar `getUTCMonth() + 1` y especificar `timeZone: "UTC"` en `Intl.DateTimeFormat`.
   - **Enunciado**: El código omitió `Z` en la fecha, usó `getMonth()` sin `+ 1` ni `UTC`, y olvidó `timeZone: "UTC"` en `Intl` (lo que hace que `"23:30"` salte al día `16` en zonas horarias positivas). Corrígelo para imprimir siempre `Mes: 1 | Fecha: 15/01/2026`.
   - **initialCode**:
```javascript
const entrega = new Date("2026-01-15T23:30:00");
const fmt = new Intl.DateTimeFormat("es-ES", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
console.log(`Mes: ${entrega.getMonth()} | Fecha: ${fmt.format(entrega)}`);
```
   - **expectedOutput**:
```text
Mes: 1 | Fecha: 15/01/2026
```
   - **Validación**: `mustContain`: `["2026-01-15T23:30:00Z", "getUTCMonth()", "timeZone: \"UTC\""]` | `mustNotContain`: `["getMonth("]` | `hiddenValidation`: garantiza determinismo absoluto en cualquier zona horaria.
   - **hint**: Añade `Z` al final del string ISO, agrega `timeZone: "UTC"` en las opciones y cambia `entrega.getMonth()` por `entrega.getUTCMonth() + 1`.

4. **`js-u5-l5-ex4` — Resumen de cobro con diferencia de días e `Intl`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar aritmética de fechas UTC con `.getTime()` y formateo `Intl` de fecha y moneda.
   - **Enunciado**: Dadas `alta = new Date("2026-05-01T00:00:00Z")` y `cobro = new Date("2026-05-06T00:00:00Z")`, calcula `dias` restando `.getTime()` y dividiendo entre `86400000`. Formatea `cobro` (`es-ES`, UTC) y `320` (`en-US`, USD) para imprimir `Cobro 06/05/2026 (+5d): $320.00`.
   - **initialCode**:
```javascript
const alta = new Date("2026-05-01T00:00:00Z");
const cobro = new Date("2026-05-06T00:00:00Z");
// Calcula dias con .getTime(), formatea cobro y 320 e imprime "Cobro 06/05/2026 (+5d): $320.00"
```
   - **expectedOutput**:
```text
Cobro 06/05/2026 (+5d): $320.00
```
   - **Validación**: `mustContain`: `[".getTime()", "Intl.DateTimeFormat(", "Intl.NumberFormat(", "UTC"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica cálculo dinámico de diferencia en días y formato monetario.
   - **hint**: `const dias = (cobro.getTime() - alta.getTime()) / 86400000;`.

---

#### Examen de la Unidad 5: Objetos, desestructuración y colecciones

- **Título**: Evaluación: Objetos, desestructuración y colecciones
- **Descripción**: Evalúa manipulación de objetos y propiedades dinámicas, desestructuración con alias/rest/spread, colecciones `Map` y `Set`, JSON, copia profunda, fechas UTC (`Date`) e internacionalización (`Intl`).
- **passingScore**: 70
- **xpReward**: 250
- **Prerequisito**: `U5-L05`

##### Parte 1 — Teoría (8 preguntas)

1. **`js-u5-q1`** *(Tema: Propiedades calculadas)*
   - **Enunciado**: Dado `const key = "rol"; const user = { [key]: "admin" };`, ¿qué valor tiene `user.rol`?
   - **Opciones**:
     - `A`: `undefined`
     - `B`: `"admin"`
     - `C`: `["admin"]`
     - `D`: `"key"`
   - **Respuesta correcta**: `B`
   - **Explicación**: Los corchetes `[key]` evalúan la variable `key` creando la propiedad `"rol"` con valor `"admin"`.

2. **`js-u5-q2`** *(Tema: `Object.entries` y `Object.fromEntries`)*
   - **Enunciado**: ¿Qué método reconstruye un objeto plano a partir de un arreglo de pares `[["a", 1], ["b", 2]]`?
   - **Opciones**:
     - `A`: `Object.keys()`
     - `B`: `Object.assign()`
     - `C`: `Object.values()`
     - `D`: `Object.fromEntries()`
   - **Respuesta correcta**: `D`
   - **Explicación**: `Object.fromEntries()` es el inverso directo de `Object.entries()` y convierte una secuencia de pares `[clave, valor]` en objeto.

3. **`js-u5-q3`** *(Tema: Desestructuración con alias y resto)*
   - **Enunciado**: Después de ejecutar `const { a: x, ...resto } = { a: 1, b: 2, c: 3 };`, ¿qué variables existen y qué valen?
   - **Opciones**:
     - `A`: `x === 1` y `resto` es `{ b: 2, c: 3 }`
     - `B`: `a === 1` y `x` es `undefined`
     - `C`: `x === 1` y `resto` es `[2, 3]`
     - `D`: `a === 1` y `resto` es `{ a: 1, b: 2, c: 3 }`
   - **Respuesta correcta**: `A`
   - **Explicación**: `a: x` asigna el valor de `a` a la variable `x` (no crea variable `a`), y `...resto` agrupa las propiedades sobrantes en un nuevo objeto.

4. **`js-u5-q4`** *(Tema: `Map` y `Set`)*
   - **Enunciado**: ¿Cuál es la propiedad correcta para saber cuántos elementos únicos hay en un `Set` o pares en un `Map`?
   - **Opciones**:
     - `A`: `.length`
     - `B`: `.count()`
     - `C`: `.size`
     - `D`: `.total`
   - **Respuesta correcta**: `C`
   - **Explicación**: Tanto `Set` como `Map` exponen su cantidad de elementos mediante la propiedad de solo lectura `.size`.

5. **`js-u5-q5`** *(Tema: Serialización JSON)*
   - **Enunciado**: ¿Qué hace `JSON.stringify({ a: 1, b: undefined, c: null })`?
   - **Opciones**:
     - `A`: `'{"a":1,"b":undefined,"c":null}'`
     - `B`: `'{"a":1,"c":null}'`
     - `C`: `'{"a":1}'`
     - `D`: Lanza `TypeError` por el `undefined`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `JSON.stringify()` omite propiedades cuyo valor es `undefined` (o funciones), pero conserva `null` porque es un valor válido de JSON.

6. **`js-u5-q6`** *(Tema: Copia superficial vs profunda)*
   - **Enunciado**: ¿Por qué `{ ...obj }` no basta para aislar un objeto que contiene otro objeto anidado?
   - **Opciones**:
     - `A`: Porque `{ ...obj }` no funciona con números.
     - `B`: Porque `{ ...obj }` solo copia el primer nivel y los objetos anidados siguen compartiendo referencia.
     - `C`: Porque `{ ...obj }` elimina las propiedades anidadas.
     - `D`: Porque `{ ...obj }` convierte los valores a texto JSON.
   - **Respuesta correcta**: `B`
   - **Explicación**: El operador *spread* realiza una copia superficial (*shallow copy*); para clonar niveles anidados de forma independiente se usa `structuredClone(obj)`.

7. **`js-u5-q7`** *(Tema: `getUTCMonth()` base 0)*
   - **Enunciado**: ¿Qué valor devuelve `new Date("2026-12-01T00:00:00Z").getUTCMonth()`?
   - **Opciones**:
     - `A`: `11`
     - `B`: `12`
     - `C`: `1`
     - `D`: `"12"`
   - **Respuesta correcta**: `A`
   - **Explicación**: En JavaScript los meses en `Date` están indexados desde `0` (`0` = enero, `11` = diciembre), por lo que diciembre devuelve `11`.

8. **`js-u5-q8`** *(Tema: Determinismo en `Date` e `Intl`)*
   - **Enunciado**: ¿Cuál combinación garantiza que una fecha ISO-8601 formateada con `Intl.DateTimeFormat` produzca exactamente la misma cadena en cualquier servidor?
   - **Opciones**:
     - `A`: Omitir `Z` en la cadena ISO y omitir el *locale* en `Intl.DateTimeFormat`.
     - `B`: Usar `getHours()` local y confiar en la zona horaria del sistema operativo.
     - `C`: Usar sufijo `Z` en la cadena ISO-8601 y pasar *locale* explícito más `timeZone: "UTC"` en las opciones de `Intl.DateTimeFormat`.
     - `D`: Llamar `new Date().toLocaleString()` sin argumentos.
   - **Respuesta correcta**: `C`
   - **Explicación**: El sufijo `Z` fija el instante en UTC al parsear y `timeZone: "UTC"` + *locale* explícito evitan variaciones dependientes del entorno donde corre Node.

##### Parte 2 — Práctica (4 retos integradores)

1. **`js-u5-p1` — Transformador de inventario con `entries` y `fromEntries`**
   - **Enunciado**: Dado `stock = { cable: 3, monitor: 0, teclado: 5 }`, filtra las entradas con cantidad `> 0`, duplica cada cantidad y reconstruye `reabastecido` con `Object.fromEntries()`. Imprime `cable=${reabastecido.cable}, totalClaves=${Object.keys(reabastecido).length}`.
   - **initialCode**:
```javascript
const stock = { cable: 3, monitor: 0, teclado: 5 };
// Filtra > 0, duplica valores y reconstruye con Object.fromEntries
```
   - **expectedOutput**:
```text
cable=6, totalClaves=2
```
   - **Validación**: `mustContain`: `["Object.entries(", "Object.fromEntries("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `"monitor"` no exista en `reabastecido`.
   - **hint**: `.filter(([, n]) => n > 0).map(([k, n]) => [k, n * 2])`.

2. **`js-u5-p2` — Frecuencias únicas con `Set` y `Map`**
   - **Enunciado**: Dada `lista = ["api", "db", "api", "cache", "db"]`, calcula en `unicos` un `Set` y en `frecuencias` un `Map` con el conteo de cada palabra. Imprime `Únicos: ${unicos.size} | api=${frecuencias.get("api")}`.
   - **initialCode**:
```javascript
const lista = ["api", "db", "api", "cache", "db"];
// Crea Set unicos y Map frecuencias
```
   - **expectedOutput**:
```text
Únicos: 3 | api=2
```
   - **Validación**: `mustContain`: `["new Set(", "new Map(", ".set(", ".get("]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma cálculo con `Set` y `Map`.
   - **hint**: `frecuencias.set(el, (frecuencias.get(el) ?? 0) + 1);`.

3. **`js-u5-p3` — Desestructuración segura y clonado profundo de JSON**
   - **Enunciado**: Parsea `raw = '{"id":9,"meta":{"activo":true}}'`, clona el resultado con `structuredClone()`, cambia `clon.meta.activo = false` y desestructura `{ id, meta: { activo } }` desde el objeto original parseado para comprobar que no cambió. Imprime `orig=${activo}, clon=${clon.meta.activo}, id=${id}`.
   - **initialCode**:
```javascript
const raw = '{"id":9,"meta":{"activo":true}}';
// Parsea, clona profundamente, modifica el clon y desestructura el original
```
   - **expectedOutput**:
```text
orig=true, clon=false, id=9
```
   - **Validación**: `mustContain`: `["JSON.parse(", "structuredClone("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba aislamiento entre original y clon.
   - **hint**: `const orig = JSON.parse(raw); const clon = structuredClone(orig); clon.meta.activo = false; const { id, meta: { activo } } = orig;`.

4. **`js-u5-p4` — Reporte financiero UTC desde JSON con `Date` e `Intl`**
   - **Enunciado**: Parsea `raw = '{"fecha":"2026-09-10T12:00:00Z","monto":85.5}'` con `JSON.parse()`, construye un `Date`, formatea la fecha en `"es-ES"` con `timeZone: "UTC"` (`year: "numeric", month: "2-digit", day: "2-digit"`) y el monto en `"en-US"` (`USD`). Imprime `10/09/2026 | $85.50 | MesUTC=9`.
   - **initialCode**:
```javascript
const raw = '{"fecha":"2026-09-10T12:00:00Z","monto":85.5}';
// Parsea, crea Date, formatea con Intl y muestra también getUTCMonth() + 1
```
   - **expectedOutput**:
```text
10/09/2026 | $85.50 | MesUTC=9
```
   - **Validación**: `mustContain`: `["JSON.parse(", "new Date(", "Intl.DateTimeFormat(", "Intl.NumberFormat(", "getUTCMonth()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica uso de `timeZone: "UTC"` y ajuste `+ 1` en mes UTC.
   - **hint**: `d.getUTCMonth() + 1` devuelve `9` para septiembre.

---

### Unidad 6: `this`, prototipos, clases e iteración avanzada (`poo-y-clases-js`)

#### Lección U6-L01: Contexto `this`, `.bind()`, `.call()`, `.apply()` y comportamiento en arrow functions

- **Código**: `U6-L01`
- **Título**: Contexto `this`, `.bind()`, `.call()`, `.apply()` y comportamiento en arrow functions
- **previousTitles**: `["Definir métodos que usan this", "Invocaciones de Métodos", "Vincular el valor de this", "La Palabra Clave 'this'", "Llamar una declaración de función antes", "Mecánicas de Hoisting"]`
- **Duración estimada**: 16 min
- **xpReward**: 200
- **Prerequisito**: `U5-L05`

##### Objetivo pedagógico
Determinar el valor dinámico de `this` según la forma de invocación de una función normal, fijar explícitamente el receptor mediante `.bind()`, `.call()` y `.apply()`, y comprender por qué las *arrow functions* heredan `this` léxicamente desde su entorno contenedor.

##### Contexto práctico
Cuando pasas un método de objeto (`usuario.saludar`) como callback a otra función o temporizador, el método se desvincula del objeto y `this` se vuelve `undefined`. Entender `this` y `.bind()` evita errores silenciosos en controladores y manejadores de eventos.

##### Teoría detallada
En una función tradicional (`function`), **`this` no depende de dónde se definió la función, sino de cómo se la llama**:
1. **Llamada como método (`obj.fn()`)**: `this` apunta al objeto a la izquierda del punto (`obj`).
2. **Llamada suelta (`const ref = obj.fn; ref()`)**: sin receptor a la izquierda, `this` es `undefined` (en modo estricto) o el objeto global.
3. **Enlace explícito**:
   - **`fn.call(receptor, arg1, arg2)`**: invoca inmediatamente `fn` con `this === receptor` pasando argumentos sueltos.
   - **`fn.apply(receptor, [arg1, arg2])`**: idéntico a `.call()`, pero recibe los argumentos en un **arreglo**.
   - **`fn.bind(receptor)`**: **no ejecuta** la función; devuelve una **nueva función** con `this` permanentemente ligado a `receptor`.
4. **Arrow functions (`=>`)**: **no tienen su propio `this`**; capturan el `this` del ámbito léxico donde fueron creadas (por eso son ideales dentro de métodos para callbacks como `.map()` o `setTimeout()`, pero inadecuadas como métodos directos de un objeto literal).

##### Comparación / Errores comunes (`comparison`)
- **Confundir `.bind()` con `.call()`**: `obj.fn.bind(otro)` devuelve una función sin ejecutarla aún; `obj.fn.call(otro)` la ejecuta de inmediato.
- **Usar arrow function como método de un objeto literal**: `const user = { nombre: "Ada", decir: () => this.nombre };` lee `this` del módulo exterior (`undefined`), no de `user`.
- **Extraer un método sin `.bind()`**: `const fn = cuenta.leer; fn();` pierde el enlace con `cuenta` y falla al leer `this`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Invocación de método**: `caja.obtener()` → `this` señala a `caja`.
2. **Desvinculación**: `const suelta = caja.obtener; suelta()` → no hay objeto antes del punto → `this` es `undefined`.
3. **Enlace con `.bind()`**: `const fija = caja.obtener.bind(caja); fija()` → conserva `this === caja` sin importar dónde se llame.
4. **Arrow interna en método**: dentro de `metodo() { return () => this.id; }`, la flecha hereda el `this` que recibió `metodo()`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u6-l1-example-1`) — `.call()`, `.apply()` y `.bind()` en acción**
Compartimos una función de saludo entre objetos distintos y fijamos un método extraído.
```javascript
function presentar(saludo, signo) {
  return `${saludo}, ${this.nombre}${signo}`;
}

const ada = { nombre: "Ada" };
const lin = { nombre: "Lin" };

console.log(presentar.call(ada, "Hola", "!"));
console.log(presentar.apply(lin, ["Buenas", "."]));

const saludarAda = presentar.bind(ada, "Bienvenida");
console.log(saludarAda("!"));
```
`expectedOutput`:
```text
Hola, Ada!
Buenas, Lin.
Bienvenida, Ada!
```

**Ejemplo 2 (`js-u6-l1-example-2`) — Arrow function heredando `this` léxico dentro de un método**
Una arrow function dentro de `.map()` conserva el `this` del método `formatearTodos()`.
```javascript
const equipo = {
  prefijo: "DEV",
  miembros: ["Ana", "Leo"],
  formatearTodos() {
    return this.miembros.map(m => `${this.prefijo}:${m}`);
  },
};

console.log(equipo.formatearTodos().join(" "));
```
`expectedOutput`:
```text
DEV:Ana DEV:Leo
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u6-l1-ex1` — Invocar con `.call()` pasando receptor y argumentos**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `.call(obj, ...args)` para ejecutar una función con un `this` específico.
   - **Enunciado**: Dada la función `etiqueta(area)` y `empleado = { nombre: "Sofía" }`, usa `.call()` para imprimir `Sofía [Backend]`.
   - **initialCode**:
```javascript
function etiqueta(area) {
  return `${this.nombre} [${area}]`;
}
const empleado = { nombre: "Sofía" };
// Usa .call() para imprimir "Sofía [Backend]"
```
   - **expectedOutput**:
```text
Sofía [Backend]
```
   - **Validación**: `mustContain`: `[".call("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que no se modifique la función `etiqueta`.
   - **hint**: `console.log(etiqueta.call(empleado, "Backend"));`.

2. **`js-u6-l1-ex2` — Reutilizar una función con `.apply()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar `.apply(obj, argsArray)` pasando parámetros dentro de un arreglo.
   - **Enunciado**: Tienes `sumarConBase(a, b) { return this.base + a + b; }`, `config = { base: 100 }` y `extras = [15, 25]`. Calcula e imprime el resultado usando `.apply()`.
   - **initialCode**:
```javascript
function sumarConBase(a, b) {
  return this.base + a + b;
}
const config = { base: 100 };
const extras = [15, 25];
// Invoca sumarConBase usando .apply()
```
   - **expectedOutput**:
```text
140
```
   - **Validación**: `mustContain`: `[".apply("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba que `extras` se pase directamente como arreglo a `.apply()`.
   - **hint**: `console.log(sumarConBase.apply(config, extras));`.

3. **`js-u6-l1-ex3` — Reparar método desvinculado y arrow function mal ubicada**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar una arrow function usada como método directo y un método pasado como callback sin `.bind()`.
   - **Enunciado**: `reloj.leer` fue escrito como arrow function (por lo que `this.zona` es `undefined`) y además se pasó suelto a `ejecutar`. Conviértelo en método tradicional `leer()` y vincúlalo con `.bind(reloj)` al pasarlo a `ejecutar` para imprimir `UTC`.
   - **initialCode**:
```javascript
const reloj = {
  zona: "UTC",
  leer: () => this?.zona,
};

function ejecutar(fn) {
  return fn();
}

console.log(ejecutar(reloj.leer));
```
   - **expectedOutput**:
```text
UTC
```
   - **Validación**: `mustContain`: `[".bind("]` | `mustNotContain`: `["=>"]` | `hiddenValidation`: exige método tradicional en `reloj` y `.bind(reloj)` en la llamada.
   - **hint**: Define `leer() { return this.zona; }` y llama `ejecutar(reloj.leer.bind(reloj))`.

4. **`js-u6-l1-ex4` — Formateador de método con arrow interna y `.bind()`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar método tradicional, arrow function interna heredando `this` y `.bind()` al pasar el método como callback.
   - **Enunciado**: Completa `carpeta.listar()` para que devuelva `this.archivos.map(a => \`${this.ruta}/${a}\`)` unido por `", "`. Luego vincula `carpeta.listar` con `.bind(carpeta)` dentro de `imprimir(fn)` para mostrar `/app/a.js, /app/b.js`.
   - **initialCode**:
```javascript
const carpeta = {
  ruta: "/app",
  archivos: ["a.js", "b.js"],
  listar() {
    // Usa .map() con arrow function leyendo this.ruta
  },
};

function imprimir(fn) {
  console.log(fn());
}

// Llama a imprimir pasando carpeta.listar vinculado con .bind()
```
   - **expectedOutput**:
```text
/app/a.js, /app/b.js
```
   - **Validación**: `mustContain`: `[".map(", "=>", ".bind("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que al pasarse a `imprimir`, `fn()` conserve `this === carpeta`.
   - **hint**: `return this.archivos.map(a => \`${this.ruta}/${a}\`).join(", ");` y `imprimir(carpeta.listar.bind(carpeta));`.

---

#### Lección U6-L02: Prototipos y clases ES2022 (`class`, `constructor`, `extends`, `super`, getters/setters, campos privados `#`)

- **Código**: `U6-L02`
- **Título**: Prototipos y clases ES2022
- **previousTitles**: `["Consultar propiedades en la cadena de prototipos", "Prototipos"]`
- **Duración estimada**: 18 min
- **xpReward**: 250
- **Prerequisito**: `U6-L01`

##### Objetivo pedagógico
Comprender cómo la cadena de prototipos respalda la herencia en JavaScript y construir jerarquías limpias con sintaxis `class` moderna: `constructor`, métodos compartidos en prototipo, herencia con `extends` y `super`, *getters/setters* y encapsulación real con campos privados `#`.

##### Contexto práctico
Al modelar cuentas bancarias, entidades de dominio o clientes de servicios, necesitas garantizar invariantes (por ejemplo, que un saldo no quede negativo o que un campo interno no se altere desde fuera) combinando reutilización por herencia y encapsulación estricta.

##### Teoría detallada
Bajo el capó, JavaScript es un lenguaje basado en **prototipos**: cada objeto tiene un enlace interno hacia otro objeto (su prototipo). Si buscas una propiedad que no existe en la instancia, el motor sube por la **cadena de prototipos** hasta encontrarla o llegar a `null`.

La sintaxis **`class`** (y sus extensiones ES2022 en Node 20) ofrece una interfaz clara sobre este mecanismo:
- **`constructor(...)`**: inicializa el estado propio de cada instancia creada con `new MiClase(...)`.
- **Métodos de instancia**: viven en `MiClase.prototype` y se comparten entre todas las instancias sin duplicar funciones en memoria.
- **Campos privados (`#campo`)**: declarados arriba en el cuerpo de la clase; solo son accesibles desde **dentro** de la clase. Intentar leer `instancia.#campo` desde fuera lanza `SyntaxError`.
- **`get` y `set`**: permiten exponer lecturas calculadas o validaciones al asignar como si fueran propiedades (`obj.saldo`, `obj.nivel = 5`).
- **`extends` y `super`**: una subclase hereda métodos del padre; en su `constructor`, debe llamar a **`super(...)`** antes de usar `this`.

##### Comparación / Errores comunes (`comparison`)
- **Usar `this` antes de `super()` en una subclase**: lanza `ReferenceError: Must call super constructor in derived class`.
- **Declarar propiedad `_saldo` creyendo que es privada**: el guion bajo `_` es solo una convención; `#saldo` sí impone privacidad real en el motor JS.
- **Recursión infinita en un `setter`**: escribir `set edad(v) { this.edad = v; }` vuelve a invocar el mismo `setter` hasta agotar la pila. El valor real debe guardarse en `#edad` (o `_edad`).

##### Visualización interactiva (`ConceptVisualizer`)
1. **Instancia y prototipo**: `const u = new Admin("Ada")` guarda `nombre: "Ada"` en `u`, mientras `saludar()` vive en `Usuario.prototype`.
2. **Búsqueda en cadena**: `u.saludar()` no está en `u` → sube a `Admin.prototype` → sube a `Usuario.prototype` → ejecuta con `this === u`.
3. **Encapsulación `#`**: `#clave` dentro de `Usuario` solo puede leerse por métodos internos; desde fuera produce error de sintaxis.
4. **Getter/Setter**: `u.nivel = -1` intercepta la asignación en `set nivel(v)` y valida antes de guardar en `#nivel`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u6-l2-example-1`) — Clase ES2022 con campo privado `#`, `get` y `set`**
Protegemos el progreso con un campo privado y validamos el rango en el `setter`.
```javascript
class Progreso {
  #porcentaje = 0;

  constructor(inicial = 0) {
    this.porcentaje = inicial;
  }

  get porcentaje() {
    return `${this.#porcentaje}%`;
  }

  set porcentaje(valor) {
    if (valor >= 0 && valor <= 100) {
      this.#porcentaje = valor;
    }
  }
}

const p = new Progreso(40);
p.porcentaje = 150; // ignorado por validación
console.log(p.porcentaje);
```
`expectedOutput`:
```text
40%
```

**Ejemplo 2 (`js-u6-l2-example-2`) — Herencia con `extends`, `super` y cadena de prototipos**
Una subclase amplía el constructor y el método del padre mediante `super`.
```javascript
class Vehiculo {
  constructor(marca) {
    this.marca = marca;
  }
  describir() {
    return `Vehículo ${this.marca}`;
  }
}

class Electrico extends Vehiculo {
  constructor(marca, bateria) {
    super(marca);
    this.bateria = bateria;
  }
  describir() {
    return `${super.describir()} (${this.bateria} kWh)`;
  }
}

const auto = new Electrico("Nexo", 75);
console.log(auto.describir(), "| Prototipo heredado:", auto instanceof Vehiculo);
```
`expectedOutput`:
```text
Vehículo Nexo (75 kWh) | Prototipo heredado: true
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u6-l2-ex1` — Clase `Producto` con constructor y método**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Definir una `class` básica con `constructor` y un método de instancia.
   - **Enunciado**: Crea la clase `Producto` con `constructor(nombre, precio)` que guarde `this.nombre` y `this.precio`, y un método `etiqueta()` que devuelva `${this.nombre}: $${this.precio}`. Instancia `new Producto("SSD", 80)` e imprime `etiqueta()`.
   - **initialCode**:
```javascript
// Define class Producto e imprime new Producto("SSD", 80).etiqueta()
```
   - **expectedOutput**:
```text
SSD: $80
```
   - **Validación**: `mustContain`: `["class Producto", "constructor(", "new Producto("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el método esté en el prototipo de `Producto`.
   - **hint**: `etiqueta() { return \`${this.nombre}: $${this.precio}\`; }`.

2. **`js-u6-l2-ex2` — Encapsulación real con campo privado `#` y `get`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Declarar campos privados `#` y exponer un `getter` controlado.
   - **Enunciado**: Crea la clase `CajaFuerte` con `#codigo` inicializado en el `constructor(codigo)` y un método `verificar(intento)` que retorne `intento === this.#codigo`, además de un getter `get longitud()` que retorne `this.#codigo.length`. Imprime `caja.longitud` y `caja.verificar("1234")` para `new CajaFuerte("1234")`.
   - **initialCode**:
```javascript
// Implementa class CajaFuerte con campo privado #codigo
```
   - **expectedOutput**:
```text
4 true
```
   - **Validación**: `mustContain`: `["#codigo", "get longitud()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica `caja.verificar("0000") === false` y que `caja.codigo` sea `undefined`.
   - **hint**: Declara `#codigo;` al inicio de la clase y asígnalo en `constructor(codigo) { this.#codigo = codigo; }`.

3. **`js-u6-l2-ex3` — Reparar `super()` y recursión infinita en `setter`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el orden de `super()` en una subclase y un `setter` recursivo que agota la pila.
   - **Enunciado**: El código falla por usar `this` antes de `super()` en `UsuarioVip` y por una recursión infinita en `set puntos`. Corrígelo usando `#puntos` y llamando a `super(nombre)` primero para imprimir `Ada: 50`.
   - **initialCode**:
```javascript
class Usuario {
  constructor(nombre) {
    this.nombre = nombre;
  }
}

class UsuarioVip extends Usuario {
  #puntos = 0;
  constructor(nombre, puntos) {
    this.puntos = puntos;
    super(nombre);
  }
  get puntos() { return this.#puntos; }
  set puntos(v) { this.puntos = v; }
}

const u = new UsuarioVip("Ada", 50);
console.log(`${u.nombre}: ${u.puntos}`);
```
   - **expectedOutput**:
```text
Ada: 50
```
   - **Validación**: `mustContain`: `["super(nombre)", "this.#puntos = v"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica `u instanceof Usuario === true`.
   - **hint**: Mueve `super(nombre);` a la primera línea del constructor y asigna `this.#puntos = v;` dentro del setter.

4. **`js-u6-l2-ex4` — Jerarquía de notificaciones con `extends` y `super.enviar()`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar herencia, sobrescritura de métodos con `super`, y campo privado.
   - **Enunciado**: Crea `Notificacion` con `constructor(canal)` y `enviar(texto)` que devuelva `[${this.canal}] ${texto}`. Crea `NotificacionUrgente extends Notificacion` que reciba `(canal, prioridad)` en su constructor (guardando `prioridad` en `#prioridad`) y sobrescriba `enviar(texto)` llamando a `super.enviar(texto)` para retornar `(${this.#prioridad}) ${super.enviar(texto)}`. Imprime el resultado de `new NotificacionUrgente("SMS", "ALTA").enviar("Caída")`.
   - **initialCode**:
```javascript
// Implementa Notificacion y NotificacionUrgente
```
   - **expectedOutput**:
```text
(ALTA) [SMS] Caída
```
   - **Validación**: `mustContain`: `["extends Notificacion", "super(", "super.enviar(", "#prioridad"]` | `mustNotContain`: `[]` | `hiddenValidation`: valida herencia real y encapsulación de `#prioridad`.
   - **hint**: `super(canal); this.#prioridad = prioridad;` y en `enviar(texto)` retorna `` `(${this.#prioridad}) ${super.enviar(texto)}` ``.

---

#### Lección U6-L03: Símbolos, iteradores y funciones generadoras

- **Código**: `U6-L03`
- **Título**: Símbolos, iteradores y funciones generadoras
- **previousTitles**: `[]` (lección nueva)
- **Duración estimada**: 17 min
- **xpReward**: 250
- **Prerequisito**: `U6-L02`

##### Objetivo pedagógico
Comprender `Symbol` para crear claves únicas sin colisiones, implementar el protocolo iterable (`[Symbol.iterator]`) en objetos o clases propias para que funcionen con `for...of` y el operador *spread* (`[...obj]`), y producir secuencias perezosas mediante funciones generadoras (`function*` y `yield`).

##### Contexto práctico
Cuando procesas rangos numéricos enormes o paginaciones por lotes, construir un arreglo completo de golpe desperdicia memoria. Los generadores e iteradores personalizados producen cada elemento **bajo demanda**, integrándose de forma nativa con `for...of` y desestructuración.

##### Teoría detallada
1. **`Symbol`**: tipo primitivo que crea un identificador **garantizadamente único** (`Symbol("id") !== Symbol("id")`). Es útil para añadir metadatos sin chocar con propiedades existentes. Además, JavaScript define **símbolos bien conocidos** (*well-known symbols*) como **`Symbol.iterator`** para conectar objetos propios con la sintaxis del lenguaje.
2. **Protocolo iterable**: cualquier objeto que defina un método `[Symbol.iterator]()` que devuelva un iterador (un objeto con `.next()` que retorna `{ value, done }`) puede recorrerse con `for (const x of miObjeto)` y expandirse con `[...miObjeto]`.
3. **Funciones generadoras (`function*`)**: simplifican enormemente la creación de iteradores.
   - Al llamarla, **no ejecuta su cuerpo de inmediato**, sino que devuelve un objeto generador (que es tanto iterador como iterable).
   - Cada llamada a `.next()` avanza hasta el siguiente **`yield valor`**, pausa la ejecución conservando sus variables locales y entrega `{ value: valor, done: false }`. Al terminar la función, entrega `{ value: undefined, done: true }`.

##### Comparación / Errores comunes (`comparison`)
- **Esperar que `Symbol("x") === Symbol("x")`**: cada llamada a `Symbol()` crea un símbolo único distinto; la cadena `"x"` es solo una descripción para depuración.
- **Confundir `return` con `yield` en un generador**: `yield` pausa y entrega un elemento de la secuencia; `return` termina inmediatamente el generador marcando `done: true` (por lo que `for...of` **no incluye** el valor de `return`).
- **Reutilizar un generador agotado**: una vez que un generador llega al final (`done: true`), volver a iterarlo con `for...of` no produce elementos; debes invocar la función generadora otra vez.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Unicidad de `Symbol`**: `s1 = Symbol("tag")`, `s2 = Symbol("tag")` → `s1 === s2` es `false`; cada símbolo apunta a una identidad distinta.
2. **Llamada a `function* rango()`**: devuelve un generador pausado en la línea `0` antes del primer `yield`.
3. **Primer `.next()` / paso `for...of`**: avanza hasta `yield 1`, entrega `{ value: 1, done: false }` y congela su estado local.
4. **Fin del generador**: tras el último `yield`, la siguiente llamada entrega `{ value: undefined, done: true }` cerrando el bucle `for...of`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u6-l3-example-1`) — `Symbol` único y generador simple con `yield`**
Comprobamos la unicidad de `Symbol` y avanzamos manualmente un generador paso a paso con `.next()`.
```javascript
const idA = Symbol("etiqueta");
const idB = Symbol("etiqueta");

function* pasos() {
  yield "Preparar";
  yield "Ejecutar";
}

const it = pasos();
console.log(idA === idB);
console.log(it.next().value, "->", it.next().value, "->", it.next().done);
```
`expectedOutput`:
```text
false
Preparar -> Ejecutar -> true
```

**Ejemplo 2 (`js-u6-l3-example-2`) — Clase iterable personalizada con `[Symbol.iterator]` y `function*`**
Implementamos un rango iterable aprovechando `* [Symbol.iterator]()` para usar `for...of` y `[...rango]` directamente.
```javascript
class Rango {
  constructor(inicio, fin) {
    this.inicio = inicio;
    this.fin = fin;
  }

  *[Symbol.iterator]() {
    for (let n = this.inicio; n <= this.fin; n++) {
      yield n;
    }
  }
}

const r = new Rango(3, 6);
console.log([...r].join("-"));
```
`expectedOutput`:
```text
3-4-5-6
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u6-l3-ex1` — Generador básico de tres estados**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Declarar una función generadora con `function*` y emitir valores con `yield`.
   - **Enunciado**: Escribe `function* semaforo()` que ceda en orden `"rojo"`, `"amarillo"` y `"verde"` con `yield`. Recorre `semaforo()` usando `[...semaforo()]` e imprime la unión por `" -> "`.
   - **initialCode**:
```javascript
// Define function* semaforo() e imprime "rojo -> amarillo -> verde"
```
   - **expectedOutput**:
```text
rojo -> amarillo -> verde
```
   - **Validación**: `mustContain`: `["function*", "yield"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que los tres valores provengan de `yield`.
   - **hint**: `function* semaforo() { yield "rojo"; yield "amarillo"; yield "verde"; }`.

2. **`js-u6-l3-ex2` — Generador infinito controlado de pares**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aprovechar la evaluación perezosa de un generador para pedir solo los `N` primeros elementos.
   - **Enunciado**: Crea `function* pares()` con un `while (true)` que emita `0, 2, 4, 6...` bajo demanda. Llama `const g = pares();` y toma los 4 primeros valores con `.next().value` para imprimir `0 2 4 6`.
   - **initialCode**:
```javascript
function* pares() {
  // Emite 0, 2, 4... de manera perezosa
}

const g = pares();
console.log(g.next().value, g.next().value, g.next().value, g.next().value);
```
   - **expectedOutput**:
```text
0 2 4 6
```
   - **Validación**: `mustContain`: `["function*", "yield", ".next()"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma generación perezosa sin crear arreglo infinito.
   - **hint**: Declara `let n = 0;` y dentro de `while (true)` haz `yield n; n += 2;`.

3. **`js-u6-l3-ex3` — Reparar `Symbol` repetido y `return` en lugar de `yield`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un generador que usaba `return` (ocultando el valor en `for...of`) y un objeto que intentaba iterarse sin `[Symbol.iterator]`.
   - **Enunciado**: El generador `lotes()` devuelve vacío en `[...lotes()]` porque usó `return` en lugar de `yield`, y además `clave1` y `clave2` son cadenas iguales en vez de símbolos únicos. Corrígelo para imprimir `false | L1,L2`.
   - **initialCode**:
```javascript
const clave1 = "meta";
const clave2 = "meta";

function* lotes() {
  return "L1";
  return "L2";
}

console.log(`${clave1 === clave2} | ${[...lotes()].join(",")}`);
```
   - **expectedOutput**:
```text
false | L1,L2
```
   - **Validación**: `mustContain`: `["Symbol(", "yield"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica unicidad de símbolos y emisión por `yield`.
   - **hint**: Usa `Symbol("meta")` para `clave1` y `clave2`, y cambia `return` por `yield` en `lotes()`.

4. **`js-u6-l3-ex4` — Colección de páginas iterable con `[Symbol.iterator]`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `class`, protocolo `[Symbol.iterator]()` y generador `yield` para habilitar `for...of`.
   - **Enunciado**: Crea la clase `CuentaRegresiva` que reciba `inicio` en su constructor e implemente `*[Symbol.iterator]()` para ceder desde `this.inicio` hasta `1` (descendiendo de 1 en 1). Recorre `new CuentaRegresiva(4)` con `for...of` para acumular e imprimir `4-3-2-1`.
   - **initialCode**:
```javascript
class CuentaRegresiva {
  // Implementa constructor y *[Symbol.iterator]()
}

const salida = [];
for (const n of new CuentaRegresiva(4)) {
  salida.push(n);
}
console.log(salida.join("-"));
```
   - **expectedOutput**:
```text
4-3-2-1
```
   - **Validación**: `mustContain`: `["Symbol.iterator", "yield", "for"]` | `mustNotContain`: `[]` | `hiddenValidation`: prueba también `[...new CuentaRegresiva(2)]` devolviendo `[2, 1]`.
   - **hint**: Dentro de `*[Symbol.iterator]()`, escribe `for (let n = this.inicio; n >= 1; n--) yield n;`.

---

#### Lección U6-L04: Errores personalizados y manejo síncrono estructurado

- **Código**: `U6-L04`
- **Título**: Errores personalizados y manejo síncrono estructurado
- **previousTitles**: `[]` (lección nueva)
- **Duración estimada**: 17 min
- **xpReward**: 250
- **Prerequisito**: `U6-L03`

##### Objetivo pedagógico
Distinguir las clases nativas de error (`Error`, `TypeError`, `RangeError`), lanzar excepciones controladas con `throw`, estructurar bloques `try / catch / finally`, diseñar jerarquías propias con `class CustomError extends Error` preservando `this.name` y encadenando causas mediante `super(mensaje, { cause })`, y discriminar fallos con `instanceof`.

##### Contexto práctico
En servicios backend o librerías reutilizables, devolver `null` o `-1` ante una entrada inválida oculta la raíz del problema. Modelar errores de dominio específicos (con código, nombre propio y causa original adjunta) permite manejar fallos esperados sin silenciar errores inesperados de programación.

##### Teoría detallada
JavaScript incluye una jerarquía estándar de errores para comunicar fallos de forma explícita:
- **`Error`**: clase base para fallos generales (`new Error("Mensaje")`).
- **`TypeError`**: cuando un argumento o valor no tiene el tipo esperado (ej. recibir texto donde se esperaba número).
- **`RangeError`**: cuando un valor numérico está fuera del rango permitido (ej. divisor `0` o edad negativa).

Flujo de control con **`try / catch / finally`**:
- **`try`**: envuelve el código susceptible de fallar mediante `throw`.
- **`catch (err)`**: intercepta la excepción lanzada; es buena práctica inspeccionar `err instanceof MiError` y **relanzar** (`throw err`) cualquier error desconocido para no ocultar bugs reales.
- **`finally`**: se ejecuta **siempre**, haya habido error o no (incluso si hay `return`), ideal para liberar recursos o cerrar registros.

**Errores personalizados ES2022 (`extends Error` + `{ cause }`)**:
```javascript
class DominioError extends Error {
  constructor(mensaje, opciones) {
    super(mensaje, opciones);
    this.name = "DominioError";
  }
}
```
Pasar `{ cause: origen }` a `super(mensaje, { cause })` conserva el error técnico original en `err.cause` mientras expones un mensaje claro de dominio.

##### Comparación / Errores comunes (`comparison`)
- **Lanzar cadenas o números (`throw "fallo"`)**: pierde la traza (`stack`), `.name`, `.message` y rompe comprobaciones con `instanceof Error`. Lanza siempre instancias de `Error` o subclases.
- **Olvidar asignar `this.name = "MiError"` en la subclase**: sin esa asignación explícita, `err.name` sigue siendo `"Error"` aunque herede de `Error`.
- **Tragarse todos los errores en `catch`**: capturar sin verificar `instanceof` oculta `ReferenceError` o `TypeError` accidentales; filtra el tipo que sabes manejar y relanza el resto.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Validación preventiva**: `asignarEdad("20")` detecta tipo incorrecto y ejecuta `throw new TypeError(...)`, interrumpiendo el flujo normal.
2. **Desenrollado de pila**: el motor busca el bloque `try / catch` activo más cercano en la pila de llamadas.
3. **Encadenamiento con `cause`**: `catch (origen)` envuelve un `SyntaxError` dentro de `new ConfigError(..., { cause: origen })` sin perder la causa raíz.
4. **Cierre en `finally`**: tras manejar o relanzar el error, `finally` ejecuta su bloque de limpieza garantizada.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u6-l4-example-1`) — `TypeError`, `RangeError` y `try / catch / finally`**
Validamos entradas con tipos nativos de error y procesamos cada intento en un bloque estructurado.
```javascript
function asignarEdad(valor) {
  if (typeof valor !== "number" || Number.isNaN(valor)) {
    throw new TypeError("La edad debe ser numérica");
  }
  if (valor < 0 || valor > 120) {
    throw new RangeError("Edad fuera de rango (0-120)");
  }
  return valor;
}

for (const entrada of ["20", 150, 28]) {
  try {
    console.log("OK:", asignarEdad(entrada));
  } catch (err) {
    console.log(err.name + ":", err.message);
  } finally {
    // Limpieza garantizada tras cada intento
  }
}
```
`expectedOutput`:
```text
TypeError: La edad debe ser numérica
RangeError: Edad fuera de rango (0-120)
OK: 28
```

**Ejemplo 2 (`js-u6-l4-example-2`) — `CustomError extends Error`, `this.name`, `instanceof` y `{ cause }`**
Definimos un error de dominio con campo adicional y encadenamos la causa original de `JSON.parse`.
```javascript
class ConfigError extends Error {
  constructor(mensaje, campo, opciones) {
    super(mensaje, opciones);
    this.name = "ConfigError";
    this.campo = campo;
  }
}

try {
  try {
    JSON.parse("{invalido");
  } catch (origen) {
    throw new ConfigError("Archivo de configuración corrupto", "puerto", { cause: origen });
  }
} catch (err) {
  console.log(err instanceof ConfigError, err.name, err.campo);
  console.log("Causa:", err.cause.name);
}
```
`expectedOutput`:
```text
true ConfigError puerto
Causa: SyntaxError
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u6-l4-ex1` — Validar operandos con `TypeError` y `RangeError`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Lanzar errores nativos apropiados (`TypeError` para tipos y `RangeError` para valores inválidos) y capturarlos con `try/catch`.
   - **Enunciado**: Completa `dividir(a, b)` para lanzar `new TypeError("Los operandos deben ser números")` si `typeof a !== "number" || typeof b !== "number"`, y `new RangeError("No se puede dividir entre cero")` si `b === 0`. Ejecuta el bucle incluido para imprimir los tres casos.
   - **initialCode**:
```javascript
function dividir(a, b) {
  // Lanza TypeError o RangeError según corresponda y retorna a / b
}

for (const par of [[10, "2"], [10, 0], [10, 2]]) {
  try {
    console.log("Resultado:", dividir(par[0], par[1]));
  } catch (e) {
    console.log(e.name + ":", e.message);
  }
}
```
   - **expectedOutput**:
```text
TypeError: Los operandos deben ser números
RangeError: No se puede dividir entre cero
Resultado: 5
```
   - **Validación**: `mustContain`: `["throw new TypeError(", "throw new RangeError("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que ambos errores usen las clases nativas correctas.
   - **hint**: Primero valida `typeof` con `TypeError`, luego `b === 0` con `RangeError` y al final `return a / b;`.

2. **`js-u6-l4-ex2` — Crear `SaldoInsuficienteError extends Error`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Implementar una subclase de `Error` fijando `this.name` y propiedades propias de dominio.
   - **Enunciado**: Declara `class SaldoInsuficienteError extends Error` cuyo constructor reciba `faltante`, llame a `super(\`Faltan ${faltante} créditos\`)`, asigne `this.name = "SaldoInsuficienteError"` y `this.faltante = faltante`. Luego lánzalo con `25` dentro de `try/catch` e imprime `true | SaldoInsuficienteError | faltante=25`.
   - **initialCode**:
```javascript
// Define SaldoInsuficienteError extends Error e imprime la verificación en catch
```
   - **expectedOutput**:
```text
true | SaldoInsuficienteError | faltante=25
```
   - **Validación**: `mustContain`: `["extends Error", "super(", "this.name =", "instanceof SaldoInsuficienteError"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma herencia real de `Error`, asignación de `this.name` y propiedad `faltante`.
   - **hint**: En `catch (err)` imprime `` `${err instanceof SaldoInsuficienteError} | ${err.name} | faltante=${err.faltante}` ``.

3. **`js-u6-l4-ex3` — Corregir `this.name` omitido y relanzamiento selectivo**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Asignar `this.name` en subclases de `Error` y discriminar con `instanceof` antes de relanzar (`throw e`).
   - **Enunciado**: `PermisoError` muestra `"Error"` como `name` porque olvidó asignar `this.name`, y además el `catch` interno captura todos los errores en vez de relanzar los que no son `PermisoError`. Corrígelo para imprimir `Controlado: PermisoError - Acceso denegado` y `Relanzado: TypeError`.
   - **initialCode**:
```javascript
class PermisoError extends Error {
  constructor(mensaje) {
    super(mensaje);
  }
}

function probar(tipo) {
  if (tipo === "permiso") throw new PermisoError("Acceso denegado");
  throw new TypeError("Tipo inesperado");
}

for (const caso of ["permiso", "otro"]) {
  try {
    try {
      probar(caso);
    } catch (e) {
      console.log(`Controlado: ${e.name} - ${e.message}`);
    }
  } catch (externo) {
    console.log(`Relanzado: ${externo.name}`);
  }
}
```
   - **expectedOutput**:
```text
Controlado: PermisoError - Acceso denegado
Relanzado: TypeError
```
   - **Validación**: `mustContain`: `["this.name = \"PermisoError\"", "instanceof PermisoError", "throw e"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que los `TypeError` se propaguen al `catch` externo.
   - **hint**: Añade `this.name = "PermisoError";` en el constructor y usa `if (e instanceof PermisoError) { ... } else { throw e; }`.

4. **`js-u6-l4-ex4` — Encadenar causa raíz con `super(mensaje, { cause })`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Preservar errores subyacentes (`SyntaxError`, `RangeError`) dentro de un error de dominio usando `{ cause }`.
   - **Enunciado**: Crea `class PedidoError extends Error` que pase `(mensaje, opciones)` a `super` y fije `this.name = "PedidoError"`. En `cargarPedido(raw)`, envuelve `JSON.parse(raw)` y la validación `if (data.cantidad <= 0) throw new RangeError("Cantidad debe ser > 0")` dentro de `try/catch`, relanzando `new PedidoError("Pedido inválido", { cause: origen })`. Imprime `PedidoError -> causa: SyntaxError` y `PedidoError -> causa: RangeError`.
   - **initialCode**:
```javascript
class PedidoError extends Error {
  // Pasa (mensaje, opciones) a super y asigna this.name
}

function cargarPedido(raw) {
  // Parsea JSON, valida cantidad > 0 y envuelve fallos en PedidoError con { cause }
}

for (const entrada of ["{mal", '{"cantidad":0}']) {
  try {
    cargarPedido(entrada);
  } catch (err) {
    console.log(`${err.name} -> causa: ${err.cause.name}`);
  }
}
```
   - **expectedOutput**:
```text
PedidoError -> causa: SyntaxError
PedidoError -> causa: RangeError
```
   - **Validación**: `mustContain`: `["super(mensaje, opciones)", "{ cause:", "err.cause.name"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma preservación de la cadena `cause`.
   - **hint**: Dentro de `cargarPedido`, en el `catch (origen)` ejecuta `throw new PedidoError("Pedido inválido", { cause: origen });`.

---

#### Examen de la Unidad 6: `this`, prototipos, clases e iteración avanzada

- **Título**: Evaluación: `this`, prototipos, clases e iteración avanzada
- **Descripción**: Comprueba el dominio del enlace de `this`, métodos `.bind`/`.call`/`.apply`, clases ES2022 con campos privados `#` y herencia, símbolos, iteradores, generadores y errores personalizados (`extends Error`, `cause`).
- **passingScore**: 70
- **xpReward**: 300
- **Prerequisito**: `U6-L04`

##### Parte 1 — Teoría (8 preguntas)

1. **`js-u6-q1`** *(Tema: `this` en funciones normales vs arrow)*
   - **Enunciado**: ¿Cómo determina su valor de `this` una *arrow function*?
   - **Opciones**:
     - `A`: Según el objeto a la izquierda del punto al invocarla.
     - `B`: Siempre apunta a `null`.
     - `C`: Lo hereda léxicamente del ámbito donde fue definida.
     - `D`: Lo recibe únicamente mediante `.call()`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Las arrow functions no vinculan su propio `this`; capturan el `this` del contexto léxico que las rodea al crearse.

2. **`js-u6-q2`** *(Tema: `.bind()` vs `.call()` vs `.apply()`)*
   - **Enunciado**: ¿Cuál de estos métodos **no ejecuta** la función inmediatamente, sino que retorna una función nueva con `this` fijado?
   - **Opciones**:
     - `A`: `.call()`
     - `B`: `.bind()`
     - `C`: `.apply()`
     - `D`: `.super()`
   - **Respuesta correcta**: `B`
   - **Explicación**: `.bind(receptor)` crea y devuelve una nueva función enlazada para invocarse más tarde; `.call()` y `.apply()` la ejecutan de inmediato.

3. **`js-u6-q3`** *(Tema: Campos privados `#` en ES2022)*
   - **Enunciado**: Si una clase declara `#saldo = 0;`, ¿qué ocurre si intentas leer `cuenta.#saldo` desde fuera de la clase?
   - **Opciones**:
     - `A`: Devuelve `undefined`.
     - `B`: Devuelve `0` con una advertencia.
     - `C`: Lanza `SyntaxError` porque los campos `#` son estrictamente privados al cuerpo de la clase.
     - `D`: Convierte el campo en público.
   - **Respuesta correcta**: `C`
   - **Explicación**: Los campos privados con `#` se validan a nivel de sintaxis y no son accesibles ni siquiera por inspección externa.

4. **`js-u6-q4`** *(Tema: `extends` y `super`)*
   - **Enunciado**: En el constructor de una clase hija (`class Hija extends Padre`), ¿qué regla es obligatoria antes de usar `this`?
   - **Opciones**:
     - `A`: Llamar a `super(...)`.
     - `B`: Definir un `getter`.
     - `C`: Retornar un objeto literal vacío.
     - `D`: Usar `.bind(this)`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `super(...)` inicializa la parte heredada de `this` desde la clase padre; acceder a `this` antes lanza `ReferenceError`.

5. **`js-u6-q5`** *(Tema: `Symbol`)*
   - **Enunciado**: ¿Qué evalúa `Symbol("id") === Symbol("id")`?
   - **Opciones**:
     - `A`: `true`
     - `B`: `undefined`
     - `C`: Lanza `TypeError`
     - `D`: `false`
   - **Respuesta correcta**: `D`
   - **Explicación**: Cada invocación de `Symbol(...)` genera un identificador completamente único; el texto pasado es solo una etiqueta descriptiva.

6. **`js-u6-q6`** *(Tema: Generadores `function*` y `yield`)*
   - **Enunciado**: ¿Qué ocurre con el valor de `return "fin"` dentro de una función generadora al recorrerla con `for...of`?
   - **Opciones**:
     - `A`: Se imprime como último elemento de `for...of`.
     - `B`: Lanza `SyntaxError`.
     - `C`: Marca `done: true` y el bucle `for...of` **no** incluye `"fin"` en sus iteraciones.
     - `D`: Reinicia el generador al inicio.
   - **Respuesta correcta**: `C`
   - **Explicación**: `for...of` solo consume valores entregados por `yield` (`done: false`); al encontrar `return` (con `done: true`), el bucle termina sin emitir ese valor.

7. **`js-u6-q7`** *(Tema: `this.name` en subclases de `Error`)*
   - **Enunciado**: Si defines `class AuthError extends Error { constructor(m) { super(m); } }` sin asignar `this.name`, ¿qué devuelve `new AuthError("x").name`?
   - **Opciones**:
     - `A`: `"AuthError"`
     - `B`: `"Error"`
     - `C`: `undefined`
     - `D`: `null`
   - **Respuesta correcta**: `B`
   - **Explicación**: La propiedad `name` se hereda del prototipo de `Error` (`"Error"`), por lo que las subclases deben asignar explícitamente `this.name = "AuthError"`.

8. **`js-u6-q8`** *(Tema: Encadenamiento de errores con `cause`)*
   - **Enunciado**: ¿Para qué sirve el segundo argumento `{ cause: origen }` al llamar `super(mensaje, { cause: origen })` en una subclase de `Error`?
   - **Opciones**:
     - `A`: Para impedir que el bloque `catch` capture el error.
     - `B`: Para convertir automáticamente el error en una `Promise` rechazada.
     - `C`: Para ocultar el mensaje original en consola.
     - `D`: Para adjuntar el error subyacente en `err.cause` sin perder el contexto técnico original.
   - **Respuesta correcta**: `D`
   - **Explicación**: La opción estándar `cause` (ES2022) guarda el error original en `err.cause`, facilitando depurar fallos envueltos entre capas.

##### Parte 2 — Práctica (4 retos integradores)

1. **`js-u6-p1` — Enlace explícito de método con `.bind()` y `.call()`**
   - **Enunciado**: Tienes `servicio = { nombre: "Pagos", estado(codigo) { return \`${this.nombre}:${codigo}\`; } }` y `otro = { nombre: "Envíos" }`. Crea `estadoPagos = servicio.estado.bind(servicio)` e imprime `${estadoPagos(200)} | ${servicio.estado.call(otro, 201)}`.
   - **initialCode**:
```javascript
const servicio = {
  nombre: "Pagos",
  estado(codigo) {
    return `${this.nombre}:${codigo}`;
  },
};
const otro = { nombre: "Envíos" };
// Usa .bind() y .call() para imprimir "Pagos:200 | Envíos:201"
```
   - **expectedOutput**:
```text
Pagos:200 | Envíos:201
```
   - **Validación**: `mustContain`: `[".bind(", ".call("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que ambos contextos resuelvan `this.nombre` correctamente.
   - **hint**: `const estadoPagos = servicio.estado.bind(servicio);`.

2. **`js-u6-p2` — Subclase con campo privado `#` y `super`**
   - **Enunciado**: Crea `Cuenta(titular)` y `CuentaLimite extends Cuenta` que reciba `(titular, tope)` (guardando `#tope`), con `get tope() { return this.#tope; }` y `resumen()` que devuelva `${this.titular} (máx ${this.tope})`. Imprime `new CuentaLimite("Eva", 500).resumen()`.
   - **initialCode**:
```javascript
// Define Cuenta y CuentaLimite extends Cuenta con #tope y super(titular)
```
   - **expectedOutput**:
```text
Eva (máx 500)
```
   - **Validación**: `mustContain`: `["extends Cuenta", "super(", "#tope", "get tope()"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma encapsulación de `#tope` y herencia de `Cuenta`.
   - **hint**: En `CuentaLimite`, declara `#tope;` arriba, llama `super(titular)` y asigna `this.#tope = tope;`.

3. **`js-u6-p3` — Generador iterable en objeto con `[Symbol.iterator]`**
   - **Enunciado**: Completa `lista = { items: ["uno", "dos", "tres"], *[Symbol.iterator]() { ... } }` para que ceda únicamente los elementos en mayúsculas usando `yield`. Imprime `[...lista].join("-")`.
   - **initialCode**:
```javascript
const lista = {
  items: ["uno", "dos", "tres"],
  // Implementa *[Symbol.iterator]()
};

console.log([...lista].join("-"));
```
   - **expectedOutput**:
```text
UNO-DOS-TRES
```
   - **Validación**: `mustContain`: `["Symbol.iterator", "yield"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica iteración con `for...of` y spread.
   - **hint**: `for (const item of this.items) yield item.toUpperCase();`.

4. **`js-u6-p4` — Error personalizado de dominio con `codigo`, `cause` y `finally`**
   - **Enunciado**: Define `class DominioError extends Error` que acepte `(mensaje, codigo, opciones)`, llame a `super(mensaje, opciones)` y asigne `this.name = "DominioError"` y `this.codigo = codigo`. En `validarCupo(n)`, si `n > 10` lanza `RangeError("Cupo excedido")`, captúralo y relanza `new DominioError("Fallo de reserva", "E_CUPO", { cause })`. Ejecuta `validarCupo(15)` en `try/catch/finally` imprimiendo `true | DominioError | E_CUPO | RangeError` y `Auditoría cerrada`.
   - **initialCode**:
```javascript
// Define DominioError extends Error, validarCupo(n) y el bloque try/catch/finally
```
   - **expectedOutput**:
```text
true | DominioError | E_CUPO | RangeError
Auditoría cerrada
```
   - **Validación**: `mustContain`: `["extends Error", "super(", "this.name", "RangeError", "finally"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica `err instanceof DominioError` y `err.cause.name`.
   - **hint**: En `catch (err)` imprime `` `${err instanceof DominioError} | ${err.name} | ${err.codigo} | ${err.cause.name}` `` y en `finally` imprime `"Auditoría cerrada"`.

---

### Unidad 7: Asincronía, Promesas y concurrencia en Event Loop (`asincronia-y-promesas`)

#### Lección U7-L01: Event Loop, call stack, microtasks vs macrotasks y callbacks asíncronos

- **Código**: `U7-L01`
- **Título**: Event Loop, call stack, microtasks vs macrotasks y callbacks asíncronos
- **previousTitles**: `["Observar el orden del event loop", "El Bucle de Eventos (Event Loop)"]`
- **Duración estimada**: 16 min
- **xpReward**: 200
- **Prerequisito**: `U6-L04`

##### Objetivo pedagógico
Comprender cómo el hilo único de JavaScript coordina la pila de llamadas (*call stack*), la cola de **microtasks** (`queueMicrotask`, callbacks de Promesas) y la cola de **macrotasks** (`setTimeout`), para predecir con exactitud el orden determinista de ejecución de tareas síncronas y callbacks asíncronos.

##### Contexto práctico
En Node.js, leer archivos, consultar bases de datos o programar temporizadores ocurre de forma no bloqueante. Entender por qué un `setTimeout(..., 0)` nunca interrumpe el código síncrono actual —y por qué una microtarea se ejecuta antes que un temporizador— evita errores sutiles de sincronización y condiciones de carrera.

##### Teoría detallada
JavaScript ejecuta el código de tu archivo en un **único hilo principal** mediante la **pila de llamadas (*Call Stack*)**. Mientras haya sentencias síncronas ejecutándose, ninguna tarea asíncrona puede interrumpirlas.

Cuando programas trabajo diferido, el **Event Loop** de Node.js organiza dos colas con prioridad distinta una vez que el *Call Stack* queda vacío:
1. **Cola de Microtasks (prioridad alta)**: aquí entran los callbacks registrados con **`queueMicrotask(fn)`** y las continuaciones de Promesas (`.then()`, `await`). El Event Loop **vacía por completo** toda la cola de microtasks antes de avanzar a la siguiente fase.
2. **Cola de Macrotasks / Timers (prioridad posterior)**: aquí entran los callbacks programados con **`setTimeout(fn, ms)`**. Incluso si el retraso es `0` o `5` ms, un temporizador espera a que termine todo el código síncrono **y** todas las microtasks pendientes.

**Callbacks asíncronos**: históricamente (y en APIs clásicas de Node), las operaciones diferidas reciben una función callback —a menudo con convención `(error, resultado) => ...`— que se invoca cuando el trabajo finaliza.

##### Comparación / Errores comunes (`comparison`)
- **Creer que `setTimeout(fn, 0)` se ejecuta inmediatamente**: `0` ms significa "como mínimo 0 ms después de vaciar el Call Stack y las microtasks", nunca antes de las líneas síncronas siguientes.
- **Asumir que un `setTimeout` se ejecuta antes que `queueMicrotask` o `Promise.then`**: las microtasks **siempre** tienen prioridad sobre los temporizadores en el Event Loop.
- **Intentar `return` desde un callback de `setTimeout` hacia la función exterior**: cuando el callback corre más tarde, la función exterior ya retornó; debes procesar el resultado dentro del callback (o usar Promesas/`async`).

##### Visualización interactiva (`ConceptVisualizer`)
1. **Call Stack síncrono**: ejecuta `console.log("1. Inicio")` → programa `setTimeout(..., 5)` (va a *Macrotasks*) → programa `queueMicrotask(...)` (va a *Microtasks*) → ejecuta `console.log("2. Fin síncrono")`.
2. **Call Stack vacío**: el código síncrono terminó; el Event Loop revisa primero la cola de *Microtasks*.
3. **Drenaje de Microtasks**: ejecuta `queueMicrotask`, imprimiendo `"3. Microtask"` (y cualquier nueva microtask encolada en cadena).
4. **Turno de Macrotasks**: recién ahora el Event Loop toma el callback de `setTimeout` e imprime `"4. Macrotask"`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u7-l1-example-1`) — Prioridad exacta: Síncrono → Microtask → Macrotask**
Comprobamos el orden determinista entre código síncrono, `queueMicrotask` y `setTimeout` breve.
```javascript
console.log("1. Síncrono A");

setTimeout(() => {
  console.log("4. Macrotask (timer)");
}, 5);

queueMicrotask(() => {
  console.log("3. Microtask");
});

console.log("2. Síncrono B");
```
`expectedOutput`:
```text
1. Síncrono A
2. Síncrono B
3. Microtask
4. Macrotask (timer)
```

**Ejemplo 2 (`js-u7-l1-example-2`) — Callback asíncrono simulado con convención `(error, dato)`**
Simulamos una consulta rápida de usuario mediante callback sin bloquear el hilo principal.
```javascript
function buscarUsuario(id, callback) {
  queueMicrotask(() => {
    if (id <= 0) {
      callback(new Error("ID inválido"), null);
    } else {
      callback(null, { id, nombre: "Ada" });
    }
  });
}

buscarUsuario(1, (err, user) => {
  if (err) {
    console.log("Error:", err.message);
  } else {
    console.log("Usuario:", user.nombre);
  }
});
console.log("Consulta en curso...");
```
`expectedOutput`:
```text
Consulta en curso...
Usuario: Ada
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u7-l1-ex1` — Ordenar ejecución síncrona y temporizador**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Verificar que todas las instrucciones síncronas preceden a un `setTimeout` breve.
   - **Enunciado**: Imprime `"Inicio"`, programa con `setTimeout(..., 5)` la impresión de `"Diferido"`, y luego imprime `"Sigue síncrono"`. La salida debe reflejar el orden real del Event Loop.
   - **initialCode**:
```javascript
console.log("Inicio");
// Programa "Diferido" con setTimeout(..., 5)
console.log("Sigue síncrono");
```
   - **expectedOutput**:
```text
Inicio
Sigue síncrono
Diferido
```
   - **Validación**: `mustContain`: `["setTimeout("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el uso de `setTimeout` y el orden de salida.
   - **hint**: `setTimeout(() => console.log("Diferido"), 5);`.

2. **`js-u7-l1-ex2` — Prioridad de `queueMicrotask` frente a `setTimeout`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar una microtask y una macrotask para observar la precedencia de colas.
   - **Enunciado**: Añade un `setTimeout(..., 5)` que imprima `"Timer"`, una `queueMicrotask(...)` que imprima `"Microtask"` y un `console.log("Síncrono")` al final. Observa e imprime el orden natural `Síncrono` → `Microtask` → `Timer`.
   - **initialCode**:
```javascript
// Programa Timer con setTimeout, Microtask con queueMicrotask e imprime Síncrono
```
   - **expectedOutput**:
```text
Síncrono
Microtask
Timer
```
   - **Validación**: `mustContain`: `["setTimeout(", "queueMicrotask("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que ambos mecanismos asíncronos estén presentes.
   - **hint**: Aunque `setTimeout` se registre antes en el código, `queueMicrotask` siempre se ejecuta antes cuando termina el código síncrono.

3. **`js-u7-l1-ex3` — Corregir `return` perdido dentro de callback asíncrono**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Comprender por qué una función asíncrona no puede devolver el resultado diferido con `return` directo, usando callback.
   - **Enunciado**: `obtenerToken()` intenta retornar `"TOK-9"` desde dentro de `queueMicrotask`, por lo que imprime `undefined`. Refactoriza `obtenerToken(cb)` para entregar `"TOK-9"` al callback `cb` e imprimir `Token: TOK-9`.
   - **initialCode**:
```javascript
function obtenerToken() {
  queueMicrotask(() => {
    return "TOK-9";
  });
}

console.log("Token:", obtenerToken());
```
   - **expectedOutput**:
```text
Token: TOK-9
```
   - **Validación**: `mustContain`: `["queueMicrotask(", "cb("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica entrega asíncrona mediante callback sin hacerlo síncrono.
   - **hint**: Cambia la firma a `function obtenerToken(cb) { queueMicrotask(() => cb("TOK-9")); }` y llama `obtenerToken(tok => console.log("Token:", tok));`.

4. **`js-u7-l1-ex4` — Procesador de tarea con callback error-first**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Implementar el patrón clásico `(error, resultado)` usando `setTimeout` breve de forma determinista.
   - **Enunciado**: Implementa `validarEdad(edad, cb)` que mediante `setTimeout(..., 5)` llame a `cb(null, "Acceso permitido")` si `edad >= 18`, o `cb(new Error("Menor de edad"), null)` si no. Llama a `validarEdad(15, ...)` e imprime `"Error: Menor de edad"`, y también `validarEdad(21, ...)` en el callback interno o en dos llamadas separadas mostrando primero `Verificando...`.
   - **initialCode**:
```javascript
function validarEdad(edad, cb) {
  setTimeout(() => {
    // Invoca cb con (error, resultado)
  }, 5);
}

console.log("Verificando...");
validarEdad(15, (err, res) => {
  if (err) {
    console.log("Error:", err.message);
    validarEdad(21, (err2, res2) => {
      if (!err2) console.log(res2);
    });
  }
});
```
   - **expectedOutput**:
```text
Verificando...
Error: Menor de edad
Acceso permitido
```
   - **Validación**: `mustContain`: `["setTimeout(", "new Error(", "cb("]` | `mustNotContain`: `[]` | `hiddenValidation`: garantiza manejo de ambas ramas (`err` y `res`) de forma determinista.
   - **hint**: `if (edad >= 18) cb(null, "Acceso permitido"); else cb(new Error("Menor de edad"), null);`.

---

#### Lección U7-L02: Promesas (`new Promise`, `.then()`, `.catch()`, `.finally()`, `Promise.resolve`/`reject`)

- **Código**: `U7-L02`
- **Título**: Promesas (`new Promise`, `.then()`, `.catch()`, `.finally()`, `Promise.resolve`/`reject`)
- **previousTitles**: `["Encadenar transformaciones con then", "Cadenas de Promesas"]`
- **Duración estimada**: 17 min
- **xpReward**: 250
- **Prerequisito**: `U7-L01`

##### Objetivo pedagógico
Representar operaciones asíncronas futuras con `Promise` (estados *pending*, *fulfilled* y *rejected*), construir cadenas planas de transformación con `.then()`, capturar errores centralizadamente con `.catch()`, ejecutar limpieza garantizada con `.finally()`, y crear promesas ya resueltas o rechazadas con `Promise.resolve()` / `Promise.reject()`.

##### Contexto práctico
Encadenar callbacks dentro de callbacks (*callback hell*) vuelve ilegible el manejo de errores. Las Promesas permiten describir flujos secuenciales —leer pedido → aplicar descuento → registrar bitácora— con un único punto de captura de fallos al final.

##### Teoría detallada
Una **`Promise`** es un objeto que representa el resultado futuro de una operación asíncrona. Tiene tres estados posibles (y una vez que sale de *pending*, es inmutable):
1. **Pending**: aún en curso.
2. **Fulfilled (resuelta)**: completada con éxito con un valor (`resolve(valor)`).
3. **Rejected (rechazada)**: fallida con un motivo o error (`reject(new Error(...))`).

Para construir y consumir Promesas:
- **`new Promise((resolve, reject) => { ... })`**: envuelve una operación asíncrona (por ejemplo un `setTimeout` de 5 ms).
- **`Promise.resolve(v)` / `Promise.reject(err)`**: crean atajos ya resueltos o rechazados (sus reacciones `.then`/`.catch` igualmente corren en la cola de microtasks).
- **`.then(fn)`**: transforma el valor resuelto y **devuelve una nueva Promesa** (si `fn` retorna otra Promesa, la cadena espera a que se resuelva antes de pasar al siguiente `.then()`).
- **`.catch(fn)`**: captura cualquier rechazo producido en la promesa original o en cualquiera de los `.then()` anteriores. Si `.catch()` retorna un valor normal, **recupera** la cadena.
- **`.finally(fn)`**: se ejecuta siempre (haya éxito o error), ideal para tareas de limpieza; no recibe argumentos y deja pasar el valor o error original.

##### Comparación / Errores comunes (`comparison`)
- **Anidar `.then()` dentro de otro `.then()`**: reproduce el anidamiento de callbacks; en su lugar **retorna** la promesa interna y encadena otro `.then()` al mismo nivel.
- **Olvidar `return` dentro de `.then()`**: `p.then(x => { x * 2; }).then(y => ...)` pasa `undefined` al siguiente `.then()`.
- **Asumir que `.finally(v => ...)` modifica el valor resuelto**: `.finally()` no recibe el valor y su retorno normal se ignora; el valor anterior continúa hacia el siguiente `.then()`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Estado inicial**: `new Promise(...)` nace en estado *pending*.
2. **Transición única**: al invocar `resolve(10)`, pasa a *fulfilled* con `10` (llamadas posteriores a `reject` se ignoran).
3. **Cadena plana**: `.then(x => x * 2)` genera una nueva promesa con `20`; si lanza `throw new Error("fallo")`, salta los `.then()` siguientes.
4. **Rescate y cierre**: `.catch(err => ...)` maneja el error y `.finally(() => ...)` corre siempre al terminar la cadena.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u7-l2-example-1`) — Encadenamiento plano con `.then()` y `.finally()`**
Transformamos valores en pasos sucesivos y confirmamos la limpieza final.
```javascript
Promise.resolve(5)
  .then(n => n * 3)
  .then(n => n + 1)
  .then(total => {
    console.log("Resultado:", total);
    return total;
  })
  .finally(() => {
    console.log("Limpieza completada");
  });
```
`expectedOutput`:
```text
Resultado: 16
Limpieza completada
```

**Ejemplo 2 (`js-u7-l2-example-2`) — `new Promise` con `setTimeout` breve, `.catch()` y recuperación**
Un rechazo en el primer paso salta al `.catch()`, que devuelve un respaldo para que el último `.then()` continúe.
```javascript
function cargarPerfil(existe) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (existe) resolve("Ada");
      else reject(new Error("Perfil no encontrado"));
    }, 5);
  });
}

cargarPerfil(false)
  .then(nombre => `Hola ${nombre}`)
  .catch(err => `Invitado (${err.message})`)
  .then(saludo => console.log(saludo));
```
`expectedOutput`:
```text
Invitado (Perfil no encontrado)
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u7-l2-ex1` — Cadena de transformación con `Promise.resolve` y `.then()`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Encadenar dos `.then()` retornando un valor transformado en el primero.
   - **Enunciado**: Parte de `Promise.resolve("  codenexus  ")`, limpia los espacios con `.trim()` en el primer `.then()`, pasa a mayúsculas en el segundo `.then()` e imprime el resultado en el tercero.
   - **initialCode**:
```javascript
Promise.resolve("  codenexus  ")
  // Encadena .then() para limpiar, pasar a mayúsculas e imprimir
```
   - **expectedOutput**:
```text
CODENEXUS
```
   - **Validación**: `mustContain`: `["Promise.resolve(", ".then("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica al menos dos pasos `.then()`.
   - **hint**: `.then(s => s.trim()).then(s => s.toUpperCase()).then(console.log);`.

2. **`js-u7-l2-ex2` — Construir `new Promise` y manejar `.catch()` y `.finally()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Crear una Promesa con `new Promise((resolve, reject) => ...)` y consumir rechazo + limpieza.
   - **Enunciado**: Implementa `conectar(ok)` devolviendo `new Promise` que tras `setTimeout(..., 5)` resuelva `"Conectado"` si `ok` es `true`, o rechace con `new Error("Sin servicio")` si es `false`. Llama `conectar(false)`, captura el error en `.catch()` imprimiendo `Fallo: ${err.message}` y en `.finally()` imprime `"Cierre"`.
   - **initialCode**:
```javascript
function conectar(ok) {
  // Devuelve new Promise con setTimeout de 5ms
}

conectar(false)
  .then(msg => console.log(msg))
  .catch(err => console.log("Fallo:", err.message))
  .finally(() => console.log("Cierre"));
```
   - **expectedOutput**:
```text
Fallo: Sin servicio
Cierre
```
   - **Validación**: `mustContain`: `["new Promise(", "resolve", "reject", ".catch(", ".finally("]` | `mustNotContain`: `[]` | `hiddenValidation`: valida también `conectar(true)` resolviendo `"Conectado"`.
   - **hint**: `return new Promise((resolve, reject) => setTimeout(() => ok ? resolve("Conectado") : reject(new Error("Sin servicio")), 5));`.

3. **`js-u7-l2-ex3` — Reparar `return` olvidado y `.catch()` mal ubicado**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar un `.then()` con llaves sin `return` y un `.catch()` que no cubre un fallo posterior o rechaza sin manejo.
   - **Enunciado**: El primer `.then()` usa llaves sin `return` (enviando `undefined` al paso siguiente) y el `.finally()` intenta leer un parámetro que no recibe. Corrige el `return` y mueve el respaldo a `.catch()` para imprimir `Monto: 50` seguido de `Fin`.
   - **initialCode**:
```javascript
Promise.resolve(25)
  .then(n => {
    n * 2;
  })
  .then(doble => {
    if (!doble) throw new Error("Valor vacío");
    return `Monto: ${doble}`;
  })
  .catch(err => `Error: ${err.message}`)
  .then(msg => console.log(msg))
  .finally(ultimo => console.log(ultimo ?? "Fin"));
```
   - **expectedOutput**:
```text
Monto: 50
Fin
```
   - **Validación**: `mustContain`: `["return n * 2"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el `.then()` devuelva `50` y no caiga en `.catch()`.
   - **hint**: Añade `return n * 2;` en el primer `.then()` y deja `() => console.log("Fin")` en `.finally()`.

4. **`js-u7-l2-ex4` — Flujo de pedido encadenado sin anidamiento**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Encadenar funciones que devuelven Promesas manteniendo una cadena plana y manejo unificado de error.
   - **Enunciado**: Tienes `obtenerPrecio(id)` y `aplicarCupon(precio)` que devuelven Promesas. Encadénalas de forma plana para `id = 1` (`obtenerPrecio(1).then(aplicarCupon)...`), imprime `Total final: 40` y en `.finally()` imprime `Transacción terminada`.
   - **initialCode**:
```javascript
const obtenerPrecio = id =>
  id > 0 ? Promise.resolve(50) : Promise.reject(new Error("ID inválido"));
const aplicarCupon = precio => Promise.resolve(precio - 10);

// Encadena obtenerPrecio(1) -> aplicarCupon -> console.log y .finally()
```
   - **expectedOutput**:
```text
Total final: 40
Transacción terminada
```
   - **Validación**: `mustContain`: `[".then(", ".catch(", ".finally("]` | `mustNotContain`: `[]` | `hiddenValidation`: prueba también `obtenerPrecio(0)` capturando `"ID inválido"` sin rechazo no manejado.
   - **hint**: `obtenerPrecio(1).then(aplicarCupon).then(total => console.log("Total final:", total)).catch(err => console.log(err.message)).finally(() => console.log("Transacción terminada"));`.

---

#### Lección U7-L03: `async` / `await`, `try/catch` asíncrono y combinadores (`Promise.all`, `Promise.allSettled`, `Promise.race`)

- **Código**: `U7-L03`
- **Título**: `async` / `await`, `try/catch` asíncrono y combinadores
- **previousTitles**: `["Esperar una promesa con async y await", "Sintaxis Async/Await", "Capturar errores con try y catch", "Manejo de Errores", "Esperar varias promesas con Promise.all", "La Brecha Asíncrona"]`
- **Duración estimada**: 18 min
- **xpReward**: 300
- **Prerequisito**: `U7-L02`

##### Objetivo pedagógico
Escribir lógica asíncrona legible con funciones `async` y la expresión `await`, manejar rechazos de promesas mediante `try/catch/finally`, evitar ejecuciones secuenciales innecesarias lanzando tareas en paralelo, y elegir el combinador correcto entre `Promise.all()`, `Promise.allSettled()` y `Promise.race()`.

##### Contexto práctico
Al cargar el panel de un usuario debes consultar su perfil, sus permisos y sus notificaciones recientes. Esperar uno tras otro triplica la latencia sin necesidad; usar combinadores de Promesas permite ejecutarlos en paralelo controlando qué ocurre si alguno falla.

##### Teoría detallada
**`async` / `await`** es azúcar sintáctico sobre Promesas:
- Toda función marcada con **`async`** devuelve automáticamente una **`Promise`** (si retorna un valor, se envuelve en `Promise.resolve(valor)`; si lanza una excepción, en `Promise.reject(err)`).
- Dentro de una función `async`, **`await promesa`** suspende únicamente la ejecución de esa función (sin bloquear el hilo de Node) hasta que la promesa se resuelve, entregando su valor. Si la promesa se rechaza, `await` lanza el error para que puedas capturarlo con **`try / catch / finally`** tradicional.

Para coordinar **múltiples promesas en paralelo**:
1. **`Promise.all([p1, p2, ...])`**: resuelve con un arreglo de resultados en el **mismo orden de entrada** cuando **todas** tienen éxito; si **una sola falla**, rechaza inmediatamente (*fail-fast*).
2. **`Promise.allSettled([p1, p2, ...])`**: espera a que **todas terminen** sin rechazar nunca; devuelve objetos `{ status: "fulfilled", value }` o `{ status: "rejected", reason }`. Ideal cuando quieres reportes parciales aunque alguna falle.
3. **`Promise.race([p1, p2, ...])`**: adopta el resultado (éxito o error) de la **primera** promesa en liquidarse. Muy útil para implementar *timeouts* de seguridad.

##### Comparación / Errores comunes (`comparison`)
- **Ejecutar `await a(); await b();` cuando `b` no depende de `a`**: serializa innecesariamente ambas tareas; lánzalas juntas con `await Promise.all([a(), b()])`.
- **Olvidar `await` dentro de `try/catch`**: `try { return promesaQueFalla(); } catch ...` (sin `await`) retorna la promesa pendiente y el `catch` síncrono **no** captura su rechazo futuro. Usa `return await promesaQueFalla();` dentro de `try`.
- **Elegir `Promise.all` cuando toleras fallos individuales**: un único rechazo en `Promise.all` descarta los resultados de las demás promesas; usa `Promise.allSettled` si necesitas inspeccionar cada resultado.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Función `async`**: pausa en `await p1` cediendo el turno al Event Loop y reanuda en la línea siguiente con el valor resuelto.
2. **`Promise.all([p1, p2])`**: ambas promesas corren concurrentemente; si ambas cumplen, entrega `[v1, v2]`; si `p2` falla, aborta con el error de `p2`.
3. **`Promise.allSettled([ok, fail])`**: espera ambas y entrega `[{ status: "fulfilled", value: ... }, { status: "rejected", reason: ... }]`.
4. **`Promise.race([rapida, lenta])`**: `rapida` termina primero y decide el resultado final sin esperar a `lenta`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u7-l3-example-1`) — `async`/`await` con `try/catch/finally` y `Promise.all`**
Cargamos dos recursos en paralelo y capturamos un fallo controlado.
```javascript
async function cargarPanel() {
  try {
    const [perfil, alertas] = await Promise.all([
      Promise.resolve("Ada"),
      Promise.resolve(3),
    ]);
    console.log(`${perfil} tiene ${alertas} alertas`);
    await Promise.reject(new Error("Caché expirada"));
  } catch (err) {
    console.log("Aviso:", err.message);
  } finally {
    console.log("Panel cerrado");
  }
}

cargarPanel();
```
`expectedOutput`:
```text
Ada tiene 3 alertas
Aviso: Caché expirada
Panel cerrado
```

**Ejemplo 2 (`js-u7-l3-example-2`) — `Promise.allSettled` y `Promise.race` deterministas**
Inspeccionamos resultados mixtos sin perder los exitosos y resolvemos la promesa más rápida.
```javascript
async function comprobarServicios() {
  const resultados = await Promise.allSettled([
    Promise.resolve("Auth OK"),
    Promise.reject(new Error("Pagos caído")),
  ]);

  const estados = resultados.map(r => r.status).join(", ");
  const ganadora = await Promise.race([
    Promise.resolve("Nodo primario"),
    new Promise(resolve => setTimeout(() => resolve("Nodo respaldo"), 10)),
  ]);

  console.log(estados);
  console.log("Ganadora:", ganadora);
}

comprobarServicios();
```
`expectedOutput`:
```text
fulfilled, rejected
Ganadora: Nodo primario
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u7-l3-ex1` — Esperar y transformar con `async` / `await`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Declarar una función `async` y consumir una Promesa con `await`.
   - **Enunciado**: Define `async function obtenerTotal()` que espere `Promise.resolve(40)` en `base`, le sume `10` y devuelva `50`. Llámala usando `.then(console.log)` o dentro de otra función `async` para imprimir `50`.
   - **initialCode**:
```javascript
async function obtenerTotal() {
  // Usa await sobre Promise.resolve(40) y retorna base + 10
}

obtenerTotal().then(console.log);
```
   - **expectedOutput**:
```text
50
```
   - **Validación**: `mustContain`: `["async", "await"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `obtenerTotal()` devuelva una `Promise` resuelta en `50`.
   - **hint**: `const base = await Promise.resolve(40); return base + 10;`.

2. **`js-u7-l3-ex2` — Cargar recursos en paralelo con `Promise.all`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Coordinar múltiples promesas independientes mediante `await Promise.all([...])`.
   - **Enunciado**: Implementa `async function cargarResumen()` que espere en paralelo con `Promise.all` a `obtenerUsuario()` (resuelve `"Nora"`) y `obtenerRol()` (resuelve `"editor"`). Imprime `Nora - editor`.
   - **initialCode**:
```javascript
const obtenerUsuario = () => Promise.resolve("Nora");
const obtenerRol = () => new Promise(r => setTimeout(() => r("editor"), 5));

async function cargarResumen() {
  // Usa await Promise.all([...]) e imprime "Nora - editor"
}

cargarResumen();
```
   - **expectedOutput**:
```text
Nora - editor
```
   - **Validación**: `mustContain`: `["Promise.all(", "await"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica ejecución paralela con `Promise.all` y desestructuración.
   - **hint**: `const [usuario, rol] = await Promise.all([obtenerUsuario(), obtenerRol()]);`.

3. **`js-u7-l3-ex3` — Reparar `catch` omitido por falta de `await` y cambio a `Promise.allSettled`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar por qué `try/catch` no atrapa una promesa retornada sin `await` y sustituir `Promise.all` cuando se esperan resultados parciales.
   - **Enunciado**: `ejecutar()` usa `Promise.all` y por eso pierde el resultado `"OK"`, y además `probar()` olvidó `await` dentro de `try/catch`. Corrige `ejecutar()` usando `Promise.allSettled()` para contar cuántos tuvieron `status === "fulfilled"`, y agrega `await` dentro de `try` en `probar()` para imprimir `Cumplidas: 1 | Error: Fallo`.
   - **initialCode**:
```javascript
async function probar() {
  try {
    return Promise.reject(new Error("Fallo"));
  } catch (e) {
    return `Error: ${e.message}`;
  }
}

async function ejecutar() {
  const tareas = [Promise.resolve("OK"), Promise.reject(new Error("X"))];
  const res = await Promise.all(tareas).catch(() => []);
  const cumplidas = res.filter(r => r.status === "fulfilled").length;
  const msg = await probar();
  console.log(`Cumplidas: ${cumplidas} | ${msg}`);
}

ejecutar();
```
   - **expectedOutput**:
```text
Cumplidas: 1 | Error: Fallo
```
   - **Validación**: `mustContain`: `["return await", "Promise.allSettled("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica captura real dentro de `probar()` y uso de `Promise.allSettled`.
   - **hint**: Cambia `return Promise.reject(...)` por `return await Promise.reject(...)` y usa `await Promise.allSettled(tareas)`.

4. **`js-u7-l3-ex4` — Carrera de tiempo límite con `Promise.race` y `try/catch`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `async/await`, `try/catch` y `Promise.race` para aplicar un *timeout* determinista.
   - **Enunciado**: Crea `conTimeout(promesa, ms)` usando `Promise.race` entre `promesa` y una promesa que tras `setTimeout(..., ms)` rechace con `new Error("Tiempo agotado")`. Dentro de `async function correr()`, espera con `try/catch` a `conTimeout(new Promise(r => setTimeout(() => r("OK"), 25)), 5)` e imprime `"Timeout: Tiempo agotado"`, y luego espera `conTimeout(Promise.resolve("Listo"), 20)` imprimiendo `"Dato: Listo"`.
   - **initialCode**:
```javascript
function conTimeout(promesa, ms) {
  const limite = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Tiempo agotado")), ms)
  );
  // Usa Promise.race
}

async function correr() {
  try {
    await conTimeout(new Promise(r => setTimeout(() => r("OK"), 25)), 5);
  } catch (err) {
    console.log("Timeout:", err.message);
  }
  const dato = await conTimeout(Promise.resolve("Listo"), 20);
  console.log("Dato:", dato);
}

correr();
```
   - **expectedOutput**:
```text
Timeout: Tiempo agotado
Dato: Listo
```
   - **Validación**: `mustContain`: `["Promise.race(", "async", "await", "try", "catch"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que tanto el caso de timeout como el de éxito rápido sean 100% deterministas.
   - **hint**: En `conTimeout` solo necesitas `return Promise.race([promesa, limite]);`.

---

#### Lección U7-L04: Sistema de archivos con `node:fs` (`fs` / `fs/promises`) y diseño modular ESM

- **Código**: `U7-L04`
- **Título**: Sistema de archivos con `node:fs` (`fs` / `fs/promises`) y diseño modular ESM
- **previousTitles**: `[]` (lección nueva)
- **Duración estimada**: 18 min
- **xpReward**: 300
- **Prerequisito**: `U7-L03`

##### Objetivo pedagógico
Leer, escribir y anexar archivos de texto y JSON dentro del directorio de trabajo temporal usando la API síncrona (`require("node:fs")`) y la API basada en promesas (`require("node:fs/promises")` con `async`/`await`), evitar condiciones de carrera mediante operaciones secuenciales, capturar errores de sistema (`ENOENT`), y comprender el diseño modular moderno con ESM (`import`/`export`) frente a la ejecución CommonJS (`main.js`) del sandbox.

##### Contexto práctico
Los scripts de automatización, utilidades CLI y servicios en Node.js persisten configuraciones en JSON, escriben bitácoras y procesan archivos locales. Saber cuándo usar `node:fs/promises` para no bloquear el Event Loop, cómo evitar escrituras concurrentes corruptas sobre el mismo archivo y cómo estructurar módulos reutilizables en ESM te prepara para proyectos reales.

##### Teoría detallada
Node.js expone el módulo nativo del sistema de archivos mediante el prefijo explícito **`node:`**:
1. **API síncrona (`const fs = require("node:fs")`)**:
   - `fs.writeFileSync("archivo.txt", contenido, "utf8")`: crea o sobrescribe un archivo.
   - `fs.appendFileSync("archivo.txt", extra, "utf8")`: añade texto al final sin borrar lo anterior.
   - `fs.readFileSync("archivo.txt", "utf8")`: lee el archivo como cadena (`"utf8"` es imprescindible; sin codificación devuelve un `Buffer` binario).
   - `fs.existsSync("archivo.txt")`: comprueba si existe la ruta.
2. **API asíncrona con Promesas (`const fsp = require("node:fs/promises")`)**:
   - `await fsp.writeFile(...)`, `await fsp.appendFile(...)`, `await fsp.readFile(..., "utf8")`.
   - No bloquea el hilo principal mientras espera al disco y permite manejar errores como archivo inexistente (`err.code === "ENOENT"`) con `try / catch`.
   - **Prevención de condiciones de carrera**: nunca lances varias escrituras simultáneas (`Promise.all`) sobre el **mismo archivo**, ya que el orden de escritura en disco sería impredecible; encadénalas secuencialmente con `await`.
3. **Diseño modular ESM vs CommonJS en el sandbox**:
   - En proyectos modernos de Node.js (configurados con `"type": "module"` en `package.json` o archivos `.mjs`) se utiliza **ECMAScript Modules (ESM)**: `import fsp from "node:fs/promises";` y `export async function guardar() { ... }`, separando responsabilidades en archivos pequeños y cohesivos.
   - En el sandbox de CodeNexus, `worker.py` escribe tu código en un único archivo `main.js` dentro de un `TemporaryDirectory` aislado (`cwd = workspace`) sin `package.json`. Por ello Node ejecuta `main.js` en modo **CommonJS** (`require("node:fs")` y `require("node:fs/promises")`), y toda ruta relativa (`"notas.txt"`, `"datos.json"`) vive de forma segura dentro de ese directorio temporal efímero.

##### Comparación / Errores comunes (`comparison`)
- **Omitir `"utf8"` en `readFile` / `readFileSync`**: `fs.readFileSync("a.txt")` devuelve un `Buffer` (`<Buffer 48 6f ...>`), no un `string`; pasa siempre `"utf8"`.
- **Escribir al mismo archivo en `Promise.all`**: lanzar `Promise.all([fsp.appendFile("log.txt", "A"), fsp.appendFile("log.txt", "B")])` provoca intercalado o pérdida de orden; usa `await` secuencial sobre el mismo archivo.
- **Usar `import` de ESM en `main.js` sin `"type": "module"`**: dentro del runner CommonJS produce `SyntaxError: Cannot use import statement outside a module`; usa `require("node:fs")` / `require("node:fs/promises")` en `main.js` y reserva `import`/`export` para tus proyectos ESM.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Workspace aislado (`worker.py`)**: se crea un `TemporaryDirectory` temporal donde `main.js` corre con `cwd` apuntando a esa carpeta vacía.
2. **Escritura/lectura síncrona (`node:fs`)**: `writeFileSync("bitacora.txt", ..., "utf8")` persiste en disco local temporal y `readFileSync(..., "utf8")` devuelve `string`.
3. **Secuencialidad en `node:fs/promises`**: cada `await fsp.appendFile(...)` espera confirmación del disco antes de iniciar la siguiente escritura, eliminando carreras.
4. **Manejo de `ENOENT`**: intentar `await fsp.readFile("no-existe.json", "utf8")` rechaza la promesa con `err.code === "ENOENT"`, capturado limpiamente por `try/catch`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`js-u7-l4-example-1`) — Escritura, anexo y lectura síncrona en workspace temporal (`node:fs`)**
Creamos un archivo relativo en el `TemporaryDirectory`, anexamos una segunda línea y verificamos su contenido como texto UTF-8.
```javascript
const fs = require("node:fs");

fs.writeFileSync("bitacora.txt", "Línea 1\n", "utf8");
fs.appendFileSync("bitacora.txt", "Línea 2", "utf8");
const contenido = fs.readFileSync("bitacora.txt", "utf8");

console.log(fs.existsSync("bitacora.txt"));
console.log(contenido);
```
`expectedOutput`:
```text
true
Línea 1
Línea 2
```

**Ejemplo 2 (`js-u7-l4-example-2`) — Persistencia JSON asíncrona con `node:fs/promises` y captura de `ENOENT`**
Guardamos y leemos JSON de forma secuencial con `await` y capturamos la lectura de un archivo ausente.
```javascript
const fsp = require("node:fs/promises");

async function guardarYLeer() {
  const ruta = "config-demo.json";
  await fsp.writeFile(ruta, JSON.stringify({ modo: "produccion", puerto: 8080 }), "utf8");
  const texto = await fsp.readFile(ruta, "utf8");
  const datos = JSON.parse(texto);
  console.log(`Puerto: ${datos.puerto} | Modo: ${datos.modo}`);

  try {
    await fsp.readFile("no-existe.json", "utf8");
  } catch (err) {
    console.log("Error esperado:", err.code);
  }
}

guardarYLeer();
```
`expectedOutput`:
```text
Puerto: 8080 | Modo: produccion
Error esperado: ENOENT
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`js-u7-l4-ex1` — Escribir y leer archivo de texto con `node:fs`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `require("node:fs")`, `writeFileSync` y `readFileSync` con `"utf8"` sobre una ruta relativa.
   - **Enunciado**: Importa `node:fs`, guarda el texto `"Hola FS"` en `"nota.txt"` usando `writeFileSync`, léelo en `texto` con `readFileSync("nota.txt", "utf8")` e imprímelo.
   - **initialCode**:
```javascript
const fs = require("node:fs");
// Escribe "Hola FS" en "nota.txt", léelo con "utf8" e imprímelo
```
   - **expectedOutput**:
```text
Hola FS
```
   - **Validación**: `mustContain`: `["require(\"node:fs\")", "writeFileSync(", "readFileSync(", "\"utf8\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica lectura real desde disco en el workspace temporal.
   - **hint**: `fs.writeFileSync("nota.txt", "Hola FS", "utf8"); const texto = fs.readFileSync("nota.txt", "utf8"); console.log(texto);`.

2. **`js-u7-l4-ex2` — Guardar y recuperar estado JSON con `node:fs/promises`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `require("node:fs/promises")`, `async`/`await`, `JSON.stringify` y `JSON.parse`.
   - **Enunciado**: Dentro de `async function main()`, guarda `estado = { servicio: "cola", activo: true }` como JSON en `"estado.json"` con `await fsp.writeFile(...)`, léelo con `await fsp.readFile(..., "utf8")`, parséalo e imprime `cola: true`.
   - **initialCode**:
```javascript
const fsp = require("node:fs/promises");

async function main() {
  const estado = { servicio: "cola", activo: true };
  // Guarda en "estado.json", lee, parsea e imprime "cola: true"
}

main();
```
   - **expectedOutput**:
```text
cola: true
```
   - **Validación**: `mustContain`: `["node:fs/promises", "writeFile(", "readFile(", "JSON.stringify(", "JSON.parse("]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma persistencia y lectura asíncrona en `"estado.json"`.
   - **hint**: `const leido = JSON.parse(await fsp.readFile("estado.json", "utf8"));`.

3. **`js-u7-l4-ex3` — Corregir `Buffer` sin `"utf8"` y condición de carrera con `Promise.all`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Eliminar escrituras paralelas sobre un mismo archivo reemplazando `Promise.all` por `await` secuencial y añadir codificación `"utf8"`.
   - **Enunciado**: El código lanza `appendFile` en paralelo con `Promise.all` (generando una condición de carrera en `"eventos.txt"`) y lee sin `"utf8"` (produciendo un `Buffer`). Corrige la función para escribir secuencialmente `"A-"`, `"B-"` y `"C"`, leer como cadena `"utf8"` e imprimir `string A-B-C`.
   - **initialCode**:
```javascript
const fsp = require("node:fs/promises");

async function registrar() {
  await fsp.writeFile("eventos.txt", "A-", "utf8");
  await Promise.all([
    fsp.appendFile("eventos.txt", "B-", "utf8"),
    fsp.appendFile("eventos.txt", "C", "utf8"),
  ]);
  const salida = await fsp.readFile("eventos.txt");
  console.log(typeof salida, salida);
}

registrar();
```
   - **expectedOutput**:
```text
string A-B-C
```
   - **Validación**: `mustContain`: `["await fsp.appendFile(", "\"utf8\""]` | `mustNotContain`: `["Promise.all"]` | `hiddenValidation`: verifica orden secuencial determinista y tipo `string`.
   - **hint**: Reemplaza `Promise.all([...])` por dos líneas `await fsp.appendFile(...)` consecutivas y añade `"utf8"` a `fsp.readFile("eventos.txt", "utf8")`.

4. **`js-u7-l4-ex4` — Repositorio modular encapsulado con manejo de `ENOENT`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Organizar funciones cohesivas de persistencia (patrón equivalente a un módulo ESM exportable) junto con manejo de `err.code === "ENOENT"`.
   - **Enunciado**: Completa `repositorioTareas` con `async guardar(archivo, lista)` y `async cargar(archivo)` usando `fsp.writeFile`/`fsp.readFile`. Guarda `["build", "test"]` en `"tareas.json"`, cárgalo e intenta cargar `"ausente.json"` dentro de `try/catch` para capturar `err.code` en `faltante`. Imprime `Tareas: 2 | Faltante: ENOENT`.
   - **initialCode**:
```javascript
const fsp = require("node:fs/promises");

// Equivalente ESM en proyecto: export async function guardar(...) / cargar(...)
const repositorioTareas = {
  async guardar(archivo, lista) {
    // Escribe JSON en archivo
  },
  async cargar(archivo) {
    // Lee UTF-8 y parsea JSON
  },
};

async function ejecutar() {
  await repositorioTareas.guardar("tareas.json", ["build", "test"]);
  const tareas = await repositorioTareas.cargar("tareas.json");
  let faltante = "ok";
  try {
    await repositorioTareas.cargar("ausente.json");
  } catch (err) {
    faltante = err.code;
  }
  console.log(`Tareas: ${tareas.length} | Faltante: ${faltante}`);
}

ejecutar();
```
   - **expectedOutput**:
```text
Tareas: 2 | Faltante: ENOENT
```
   - **Validación**: `mustContain`: `["fsp.writeFile(", "fsp.readFile(", "JSON.parse(", "err.code"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba encapsulación del repositorio y captura real de `ENOENT`.
   - **hint**: En `guardar` usa `await fsp.writeFile(archivo, JSON.stringify(lista), "utf8");` y en `cargar` retorna `JSON.parse(await fsp.readFile(archivo, "utf8"));`.

---

#### Examen de la Unidad 7: Asincronía, Promesas y concurrencia en Event Loop

- **Título**: Evaluación: Asincronía, Promesas y concurrencia en Event Loop
- **Descripción**: Valida el dominio del Event Loop (microtasks vs macrotasks), ciclo de vida de Promesas, `async/await`, manejo de errores, combinadores paralelos, sistema de archivos con `node:fs` (`fs`/`fs/promises`) y diseño modular ESM vs CommonJS.
- **passingScore**: 70
- **xpReward**: 300
- **Prerequisito**: `U7-L04`

##### Parte 1 — Teoría (8 preguntas)

1. **`js-u7-q1`** *(Tema: Microtasks vs Macrotasks)*
   - **Enunciado**: ¿En qué orden se imprimen los mensajes al ejecutar este script?
   - **codeSnippet**:
```javascript
setTimeout(() => console.log("A"), 0);
Promise.resolve().then(() => console.log("B"));
console.log("C");
```
   - **Opciones**:
     - `A`: `A`, `B`, `C`
     - `B`: `C`, `A`, `B`
     - `C`: `C`, `B`, `A`
     - `D`: `B`, `C`, `A`
   - **Respuesta correcta**: `C`
   - **Explicación**: Primero corre el código síncrono (`C`), luego se vacía la cola de microtasks (`B`) y por último se atiende el temporizador en macrotasks (`A`).

2. **`js-u7-q2`** *(Tema: Estados de una Promesa)*
   - **Enunciado**: ¿Qué ocurre si dentro de `new Promise((resolve, reject) => { resolve("ok"); reject(new Error("no")); })` llamas a ambos?
   - **Opciones**:
     - `A`: La promesa cambia de resuelta a rechazada.
     - `B`: La promesa queda resuelta con `"ok"` y la segunda llamada es ignorada.
     - `C`: Lanza una excepción síncrona inmediata.
     - `D`: Queda en estado *pending* para siempre.
   - **Respuesta correcta**: `B`
   - **Explicación**: Una promesa solo puede liquidarse una vez; en cuanto pasa de *pending* a *fulfilled* (o *rejected*), su estado queda sellado.

3. **`js-u7-q3`** *(Tema: `.finally()`)*
   - **Enunciado**: ¿Cuándo se ejecuta el callback pasado a `.finally()` en una cadena de promesas?
   - **Opciones**:
     - `A`: Solo si la promesa fue resuelta con éxito.
     - `B`: Solo si ocurrió un error capturado por `.catch()`.
     - `C`: Siempre que la promesa termine, tanto si se resolvió como si se rechazó.
     - `D`: Antes de empezar la promesa.
   - **Respuesta correcta**: `C`
   - **Explicación**: `.finally()` garantiza la ejecución de limpieza al finalizar la cadena sin importar si el resultado fue éxito o rechazo.

4. **`js-u7-q4`** *(Tema: Retorno de una función `async`)*
   - **Enunciado**: Si declaras `async function f() { return 42; }`, ¿qué devuelve exactamente `f()`?
   - **Opciones**:
     - `A`: El número `42` directamente.
     - `B`: Una `Promise` que se resuelve con `42`.
     - `C`: `undefined` hasta llamar `.next()`.
     - `D`: Un iterador de generador.
   - **Respuesta correcta**: `B`
   - **Explicación**: Toda función `async` siempre envuelve su valor de retorno en una `Promise` resuelta (y cualquier `throw` en una `Promise` rechazada).

5. **`js-u7-q5`** *(Tema: `Promise.all` vs `Promise.allSettled`)*
   - **Enunciado**: ¿Qué combinador debes elegir si quieres esperar 3 peticiones independientes y recibir el estado individual de las 3 aunque una falle?
   - **Opciones**:
     - `A`: `Promise.allSettled()`
     - `B`: `Promise.all()`
     - `C`: `Promise.race()`
     - `D`: `Promise.resolve()`
   - **Respuesta correcta**: `A`
   - **Explicación**: `Promise.all()` rechaza en cuanto falla una sola; `Promise.allSettled()` espera a todas y entrega `{ status, value | reason }` por cada una.

6. **`js-u7-q6`** *(Tema: `return await` dentro de `try/catch`)*
   - **Enunciado**: ¿Por qué conviene escribir `return await tareaAsync();` dentro de un bloque `try { ... } catch (e) { ... }`?
   - **Opciones**:
     - `A`: Porque `return` sin `await` provoca un `SyntaxError`.
     - `B`: Porque sin `await`, la función retorna la promesa antes de que se rechace y el `catch` local nunca la interceptará.
     - `C`: Porque `await` convierte el código en síncrono bloqueante.
     - `D`: Porque acelera el tiempo del `setTimeout`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Si devuelves la promesa sin `await`, sales del `try/catch` inmediatamente y quien reciba la promesa verá el rechazo en lugar del `catch` interno.

7. **`js-u7-q7`** *(Tema: Lectura UTF-8 y carreras en `node:fs/promises`)*
   - **Enunciado**: ¿Por qué es un error omitir `"utf8"` en `fsp.readFile("datos.txt")` y lanzar dos `fsp.appendFile("datos.txt", ...)` dentro de `Promise.all`?
   - **Opciones**:
     - `A`: Porque `fsp.readFile` lanza `ENOENT` si falta `"utf8"`.
     - `B`: Porque `Promise.all` no acepta promesas de `node:fs/promises`.
     - `C`: Porque `node:fs/promises` solo funciona con archivos `.json`.
     - `D`: Porque sin `"utf8"` devuelve un `Buffer` binario en vez de `string`, y `Promise.all` sobre el mismo archivo crea una condición de carrera sin orden garantizado.
   - **Respuesta correcta**: `D`
   - **Explicación**: Para obtener texto se debe indicar `"utf8"`, y las escrituras sobre un mismo archivo deben encadenarse secuencialmente con `await`.

8. **`js-u7-q8`** *(Tema: ESM vs CommonJS en el sandbox)*
   - **Enunciado**: En el sandbox de CodeNexus (`main.js` dentro de un `TemporaryDirectory` sin `package.json`), ¿qué sintaxis funciona directamente para cargar `node:fs/promises` y cuál usarías en un proyecto Node moderno con `"type": "module"`?
   - **Opciones**:
     - `A`: `require("node:fs/promises")` en `main.js` (CommonJS), e `import fsp from "node:fs/promises"` con `export` en un proyecto ESM.
     - `B`: `import` en `main.js` y `require` únicamente en proyectos ESM.
     - `C`: Ninguna, `node:fs/promises` requiere instalar un paquete externo de npm.
     - `D`: `require` y `import` son ilegales dentro de funciones `async`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Sin `"type": "module"` ni extensión `.mjs`, Node ejecuta `main.js` como CommonJS (`require`), mientras que los proyectos ESM modernos emplean `import` y `export`.

##### Parte 2 — Práctica (4 retos integradores)

1. **`js-u7-p1` — Traza exacta del Event Loop**
   - **Enunciado**: Escribe un bloque que registre primero `"1. Base"`, programe `"3. Timer"` con `setTimeout(..., 5)`, programe `"2. Micro"` con `Promise.resolve().then(...)` y muestre la salida en orden `1. Base` → `2. Micro` → `3. Timer`.
   - **initialCode**:
```javascript
// Programa Timer y Microtask y muestra primero "1. Base"
```
   - **expectedOutput**:
```text
1. Base
2. Micro
3. Timer
```
   - **Validación**: `mustContain`: `["setTimeout(", "Promise.resolve(", ".then("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica la coexistencia real de macrotask y microtask.
   - **hint**: `setTimeout(() => console.log("3. Timer"), 5); Promise.resolve().then(() => console.log("2. Micro")); console.log("1. Base");`.

2. **`js-u7-p2` — Cadena de Promesas con `.catch()` y `.finally()`**
   - **Enunciado**: Implementa `verificarStock(cantidad)` que devuelva `Promise.resolve("Reservado")` si `cantidad > 0`, o `Promise.reject(new Error("Sin stock"))` si no. Ejecuta `verificarStock(0)` encadenando `.catch()` para imprimir `Aviso: Sin stock` y `.finally()` para imprimir `Fin de chequeo`.
   - **initialCode**:
```javascript
function verificarStock(cantidad) {
  // Devuelve Promise.resolve o Promise.reject
}

verificarStock(0)
  .then(res => console.log(res))
  .catch(err => console.log("Aviso:", err.message))
  .finally(() => console.log("Fin de chequeo"));
```
   - **expectedOutput**:
```text
Aviso: Sin stock
Fin de chequeo
```
   - **Validación**: `mustContain`: `["Promise.resolve(", "Promise.reject(", ".catch(", ".finally("]` | `mustNotContain`: `[]` | `hiddenValidation`: prueba también `verificarStock(3)` resolviendo `"Reservado"`.
   - **hint**: Usa un operador ternario: `return cantidad > 0 ? Promise.resolve("Reservado") : Promise.reject(new Error("Sin stock"));`.

3. **`js-u7-p3` — Coordinación con `Promise.allSettled` y `async/await`**
   - **Enunciado**: Dentro de `async function auditar()`, ejecuta `await Promise.allSettled([Promise.resolve(10), Promise.reject(new Error("Fallo")), Promise.resolve(20)])`. Suma solo los `value` cuyo `status === "fulfilled"` e imprime `Suma exitosa: 30 | Fallos: 1`.
   - **initialCode**:
```javascript
async function auditar() {
  // Usa Promise.allSettled y calcula suma de cumplidas y cantidad de rechazadas
}

auditar();
```
   - **expectedOutput**:
```text
Suma exitosa: 30 | Fallos: 1
```
   - **Validación**: `mustContain`: `["async", "await", "Promise.allSettled("]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma cálculo dinámico desde los objetos `{ status, value }`.
   - **hint**: Filtra por `r.status === "fulfilled"` para sumar `r.value` y por `r.status === "rejected"` para contar fallos.

4. **`js-u7-p4` — Pipeline de persistencia JSON y resumen con `node:fs/promises`**
   - **Enunciado**: En `async function flujoArchivo()`, escribe `{ items: [10, 20, 30] }` en `"reporte.json"` con `fsp.writeFile`, léelo con `fsp.readFile(..., "utf8")`, calcula la suma de `items`, escribe `Total=60` en `"resumen.txt"` y vuelve a leer `"resumen.txt"` para imprimir su contenido.
   - **initialCode**:
```javascript
const fsp = require("node:fs/promises");

async function flujoArchivo() {
  // Escribe "reporte.json", léelo, suma items, escribe "resumen.txt" y lee su contenido
}

flujoArchivo();
```
   - **expectedOutput**:
```text
Total=60
```
   - **Validación**: `mustContain`: `["node:fs/promises", "writeFile(", "readFile(", "\"utf8\"", ".reduce("]` | `mustNotContain`: `["Promise.all"]` | `hiddenValidation`: comprueba escritura/lectura secuencial real sobre archivos relativos.
   - **hint**: Encadena cada `await fsp.writeFile` y `await fsp.readFile` secuencialmente para garantizar determinismo.

---

## 4. Checklist de compatibilidad sandbox y validación

### Límites y garantías del entorno de ejecución (Node.js 20.20)

- [x] **Versión de runtime verificada**: todo el código utiliza únicamente sintaxis y APIs estándar hasta ECMAScript 2023 soportadas nativamente en Node.js 20 (incluyendo `.at()`, `.toSorted()`, `.replaceAll()`, `.matchAll()`, `Error(..., { cause })`, `Object.fromEntries()`, `structuredClone()`, campos privados `#`, `Intl`, `queueMicrotask`, `Promise.allSettled` y módulos nativos `node:fs` / `node:fs/promises`).
- [x] **Cero dependencias externas**: ningún ejemplo, ejercicio o reto práctico importa paquetes npm ni módulos remotos.
- [x] **Cero APIs de navegador**: no se utilizan `window`, `document`, `localStorage`, `alert` ni `prompt`.
- [x] **Cero entrada interactiva ni red**: no se depende de `process.stdin`, `readline`, `fetch` ni sockets externos.
- [x] **Aislamiento de `node:fs` en `TemporaryDirectory` (`worker.py`)**: `execute_javascript` escribe `main.js` dentro de un `TemporaryDirectory` efímero con `cwd` en ese `workspace` y lo ejecuta en CommonJS (`require("node:fs")` / `require("node:fs/promises")`). Todos los ejemplos y ejercicios de `U7-L04` operan exclusivamente sobre rutas relativas locales (como `"nota.txt"` o `"reporte.json"`) y realizan operaciones secuenciales con `await`, sin condiciones de carrera ni residuos en disco tras finalizar.
- [x] **Determinismo total en `Date` e `Intl`**: todas las fechas en `U5-L05` y su examen usan cadenas ISO-8601 con sufijo `Z`, métodos `getUTC*` (ajustando `getUTCMonth() + 1`) y configuraciones explícitas de *locale* + `timeZone: "UTC"` en `Intl.DateTimeFormat` e `Intl.NumberFormat`, garantizando salidas idénticas en cualquier zona horaria o reloj del sistema.
- [x] **Ejecución determinista bajo límite de 5 segundos**: todas las simulaciones asíncronas de la Unidad 7 emplean `Promise.resolve`/`reject`, `queueMicrotask`, `node:fs/promises` local o `setTimeout` breves (`5–25 ms`) con orden garantizado por la especificación del Event Loop.
- [x] **Totales curriculares exactos**: 7 unidades, **29 lecciones**, **58 ejemplos ejecutables** (`2` por lección), **116 ejercicios prácticos** (`4` por lección, `js-u<N>-l<M>-ex1`..`ex4`) y **7 exámenes de unidad** (`50` preguntas teóricas únicas y `25` retos prácticos integradores inéditos), sumando exactamente **5 550 XP en lecciones + 1 800 XP en exámenes = 7 350 XP totales**.
- [x] **Integridad de exámenes sin acreditaciones externas**: los 7 exámenes (`js-u1` a `js-u7`) tienen opciones correctas equilibradas entre `A`, `B`, `C` y `D` y sirven exclusivamente para validar dominio, otorgar XP y desbloquear la unidad siguiente.
- [x] **Reconciliación segura en Prisma**: los `previousTitles` de las 29 lecciones (incluyendo `[]` en `U1-L05`, `U5-L05`, `U6-L04` y `U7-L04`) y el mapeo de `Concept.slug` en la Sección 2 preservan los UUID existentes y el historial de `UserProgress` sin pérdidas.
