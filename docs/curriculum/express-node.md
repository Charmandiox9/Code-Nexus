# Curso de Express y Node.js — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Curso / Track** | Express y Node.js (`slug`: `express-node`) |
| **Runtime objetivo** | Node.js 20.x (`worker.py` en Fase 5 de expansión) con `express@4` preinstalado vía `NODE_PATH` (CommonJS, sin `npm install` en runtime ni red externa) |
| **Estructura curricular** | 7 unidades progresivas · 25 lecciones · 50 ejemplos ejecutables (`RunnableExample`) · 100 ejercicios prácticos (`LessonWorkbench`) · 7 exámenes de unidad (`40` preguntas teóricas y `15` retos prácticos integradores) |
| **XP total estimado** | 4 600 XP en lecciones + 1 850 XP en exámenes de unidad (6 450 XP totales) |
| **Público objetivo** | Desarrolladores con bases de JavaScript que desean construir APIs REST robustas, seguras, modulares y probables en Node.js y Express |
| **Modelo de ejecución** | Sandbox aislado Node.js 20 (`TemporaryDirectory` en `worker.py`, rutas relativas en workspace efímero, pruebas HTTP loopback deterministas sobre `127.0.0.1:0` con `fetch` y cierre obligatorio `server.close()`) |
| **Propósito de evaluación** | Evaluación formativa para validar dominio práctico y teórico, otorgar XP y desbloquear la siguiente unidad de aprendizaje |

### Visión pedagógica

El curso de **Express y Node.js** (`express-node`) de CodeNexus forma ingenieros capaces de diseñar servicios backend reales desde los cimientos del runtime hasta una API REST completa, segura y observable:

1. **Del runtime nativo al framework**: en la Unidad 1 el estudiante domina el Event Loop de Node.js 20, `process`, `EventEmitter`, `Buffer`, streams con `pipeline`, `node:fs/promises` y `node:http` antes de introducir `express@4` en la Unidad 2. Así entiende exactamente qué abstrae Express sobre `IncomingMessage` y `ServerResponse`.
2. **Pruebas HTTP reales y deterministas sin colgar el sandbox**: todo servidor HTTP o Express se levanta en modo efímero sobre `"127.0.0.1"` y puerto `0` (`server.listen(0, "127.0.0.1", ...)`), se ejercita mediante `fetch("http://127.0.0.1:" + port + ...)` dentro de un bloque `try { ... } finally { server.close(); }` y termina en pocos milisegundos sin puertos ocupados ni procesos huérfanos.
3. **Arquitectura por capas, validación sin magia y seguridad por defecto**: se enseña Express 4 explícito (incluyendo propagación manual o envuelta de errores `async` hacia `next(err)`), separación en routers, controladores, servicios y repositorios, persistencia segura en archivos y consultas parametrizadas anti-inyección, hashing con `scryptSync` + `timingSafeEqual`, tokens HMAC-SHA256 y control de acceso RBAC.
4. **Progresión escalonada en cuatro niveles y cierre evaluativo por unidad**: cada lección incluye teoría aplicada, errores comunes, visualización interactiva en 4 pasos, 2 ejemplos ejecutables aislados y 4 ejercicios únicos (`Nivel 1/4` a `Nivel 4/4`), culminando cada unidad con un examen teórico-práctico que desbloquea el siguiente bloque.

---

## 2. Mapa de progresión, desbloqueo y entorno de ejecución

### Reglas de progresión y desbloqueo

- **Acceso inicial**: la lección `U1-L01` (*Arquitectura asíncrona de Node 20, `process` y `EventEmitter`*) está abierta desde el primer ingreso, incluso en modo invitado (sin persistencia de XP).
- **Desbloqueo secuencial de lecciones**: una lección `U<N>-L<M>` se desbloquea cuando todos los ejercicios prácticos (`1/4` a `4/4`) de la lección inmediatamente anterior han superado la validación.
- **Desbloqueo del examen de unidad**: el examen `Examen de la Unidad <N>` (`/aprender/express-node/examen/<unitSlug>`) se habilita al completar todas las lecciones de esa unidad.
- **Desbloqueo entre unidades**: aprobar el examen de la Unidad `N` (`passingScore: 70`) otorga su `xpReward` y desbloquea la primera lección de la Unidad `N + 1`. Los exámenes funcionan exclusivamente como evaluación formativa y control de avance, sin emitir acreditaciones externas.

### Tabla de las 7 unidades progresivas (`Concept`)

| Orden | Slug de unidad (`Concept.slug`) | Título de la unidad | Lecciones | XP Lecciones | XP Examen |
| ---: | --- | --- | ---: | ---: | ---: |
| 1 | `fundamentos-node-backend` | Fundamentos de Node.js en backend | 4 (`U1-L01`..`U1-L04`) | 480 | 200 |
| 2 | `primeros-pasos-express` | Primeros pasos con Express | 4 (`U2-L01`..`U2-L04`) | 580 | 220 |
| 3 | `middlewares-y-errores` | Middlewares y manejo de errores | 3 (`U3-L01`..`U3-L03`) | 500 | 240 |
| 4 | `arquitectura-modular-rest` | Arquitectura modular REST | 4 (`U4-L01`..`U4-L04`) | 740 | 260 |
| 5 | `persistencia-y-datos` | Persistencia y manejo de datos | 3 (`U5-L01`..`U5-L03`) | 620 | 280 |
| 6 | `seguridad-y-autenticacion-express` | Seguridad y autenticación en Express | 4 (`U6-L01`..`U6-L04`) | 920 | 300 |
| 7 | `pruebas-y-proyecto-api` | Pruebas, observabilidad y proyecto API | 3 (`U7-L01`..`U7-L03`) | 760 | 350 |
| **Total** | **7 unidades** | — | **25 lecciones** | **4 600** | **1 850** |

### Tabla completa de las 25 lecciones

| Código | Título | Unidad (`slug`) | XP | Prerequisito |
| --- | --- | --- | ---: | --- |
| `U1-L01` | Arquitectura asíncrona de Node 20, `process` y `EventEmitter` | `fundamentos-node-backend` | 100 | Ninguno |
| `U1-L02` | Buffers y streams en memoria (`Buffer`, `Readable`, `Writable`, `pipeline` con `stream/promises`) | `fundamentos-node-backend` | 120 | `U1-L01` |
| `U1-L03` | Sistema de archivos asíncrono (`node:fs/promises`) con rutas relativas en workspace temporal | `fundamentos-node-backend` | 120 | `U1-L02` |
| `U1-L04` | Servidor HTTP nativo con `node:http` y prueba loopback controlada (`listen(0, "127.0.0.1")` + `fetch` + `server.close()`) | `fundamentos-node-backend` | 140 | `U1-L03` |
| `U2-L01` | Aplicación `express()`, rutas `GET`/`POST`/`PUT`/`DELETE` y respuesta JSON | `primeros-pasos-express` | 140 | `U1-L04` (+ Examen U1) |
| `U2-L02` | Parámetros de ruta (`req.params`) y parámetros de consulta (`req.query`) | `primeros-pasos-express` | 140 | `U2-L01` |
| `U2-L03` | Códigos de estado HTTP semánticos (`200`, `201`, `204`, `400`, `404`, `409`) y cabeceras (`req.get`, `res.set`) | `primeros-pasos-express` | 150 | `U2-L02` |
| `U2-L04` | Lectura de cuerpos JSON con `express.json()` y diseño limpio de contratos REST | `primeros-pasos-express` | 150 | `U2-L03` |
| `U3-L01` | Anatomía de un middleware `(req, res, next)`, cadena secuencial y trazabilidad de peticiones | `middlewares-y-errores` | 160 | `U2-L04` (+ Examen U2) |
| `U3-L02` | Middlewares selectivos por ruta, validación previa y compartición de contexto con `res.locals` | `middlewares-y-errores` | 160 | `U3-L01` |
| `U3-L03` | Manejador centralizado de errores `(err, req, res, next)` y errores HTTP personalizados en handlers `async` | `middlewares-y-errores` | 180 | `U3-L02` |
| `U4-L01` | Enrutadores modulares con `express.Router()` y versionado `/api/v1/...` | `arquitectura-modular-rest` | 180 | `U3-L03` (+ Examen U3) |
| `U4-L02` | Separación por capas (rutas → controladores → servicios → repositorios) en módulos encapsulados | `arquitectura-modular-rest` | 180 | `U4-L01` |
| `U4-L03` | Validación estricta de payloads y parámetros sin dependencias externas | `arquitectura-modular-rest` | 180 | `U4-L02` |
| `U4-L04` | Filtrado, ordenamiento determinista y paginación en colecciones REST | `arquitectura-modular-rest` | 200 | `U4-L03` |
| `U5-L01` | Repositorio CRUD completo en memoria con invariantes e idempotencia (`Map` con salida ordenada) | `persistencia-y-datos` | 200 | `U4-L04` (+ Examen U4) |
| `U5-L02` | Persistencia en archivos JSON con `node:fs/promises` en workspace temporal (escritura segura) | `persistencia-y-datos` | 200 | `U5-L01` |
| `U5-L03` | Persistencia relacional ligera y consultas parametrizadas seguras | `persistencia-y-datos` | 220 | `U5-L02` |
| `U6-L01` | Cabeceras defensivas, límites de body (`express.json({ limit })`) y prevención de exposición de stack traces | `seguridad-y-autenticacion-express` | 220 | `U5-L03` (+ Examen U5) |
| `U6-L02` | Hashing seguro de contraseñas con `node:crypto` (`scryptSync`, `randomBytes` y `timingSafeEqual`) | `seguridad-y-autenticacion-express` | 220 | `U6-L01` |
| `U6-L03` | Tokens firmados estilo JWT con `node:crypto` (`createHmac('sha256', ...)`) y middleware `Bearer` | `seguridad-y-autenticacion-express` | 240 | `U6-L02` |
| `U6-L04` | Autorización por roles (RBAC) y *rate limiting* determinista en memoria por identificador | `seguridad-y-autenticacion-express` | 240 | `U6-L03` |
| `U7-L01` | Pruebas automatizadas de endpoints Express con `node:assert/strict` sobre servidor efímero en `127.0.0.1:0` | `pruebas-y-proyecto-api` | 240 | `U6-L04` (+ Examen U6) |
| `U7-L02` | Observabilidad básica: logs JSON estructurados, `X-Request-Id` y endpoint `/health` | `pruebas-y-proyecto-api` | 240 | `U7-L01` |
| `U7-L03` | Proyecto integrador — Mini API REST completa | `pruebas-y-proyecto-api` | 280 | `U7-L02` |

### Especificación del entorno de ejecución (`worker.py` + Node 20)

- **Runtime y dependencias**: el servicio sandbox `worker.py` (Fase 5 de expansión) ejecuta `main.js` bajo **Node.js 20.x** en modo CommonJS dentro de un `TemporaryDirectory` efímero. Únicamente se encuentran disponibles los módulos nativos de Node 20 (`node:http`, `node:fs/promises`, `node:path`, `node:crypto`, `node:events`, `node:stream`, `node:stream/promises`, `node:assert/strict`) y el paquete **`express@4`** preinstalado e inyectado mediante `NODE_PATH`.
- **Prohibición de red externa y `npm install`**: no existe acceso a Internet ni instalación dinámica de paquetes (`cors`, `helmet`, `zod`, `jsonwebtoken`, `better-sqlite3`, `pg` o `prisma` no están instalados en el worker). Todas las capacidades de validación, cabeceras defensivas, autenticación HMAC y almacenamiento estructurado se construyen con Node 20 + Express 4 puro, explicando en teoría su equivalencia con bibliotecas del ecosistema de producción.
- **Patrón loopback obligatorio anti-cuelgue**: cualquier fragmento que inicie un servidor (`http.createServer` o `app.listen`) debe enlazar a `0` en `"127.0.0.1"` (`server.listen(0, "127.0.0.1", ...)`), ejecutar peticiones locales con `fetch("http://127.0.0.1:" + port + ...)` dentro de `try { ... } finally { server.close(); }` para liberar el socket inmediatamente.

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Fundamentos de Node.js en backend (`fundamentos-node-backend`)

#### Lección U1-L01: Arquitectura asíncrona de Node 20, `process` y `EventEmitter`

- **Código**: `U1-L01`
- **Título**: Arquitectura asíncrona de Node 20, `process` y `EventEmitter`
- **previousTitles**: `[]`
- **Duración estimada**: 14 min
- **xpReward**: 100
- **Prerequisito**: Ninguno (lección inicial abierta)

##### Objetivo pedagógico
Comprender cómo el Event Loop de Node.js 20 coordina código síncrono, microtareas (`process.nextTick` y `Promise`) y temporizadores, inspeccionar la configuración de ejecución con el objeto global `process` y desacoplar eventos internos mediante `EventEmitter`.

##### Contexto práctico
Un servidor backend recibe peticiones concurrentes sin bloquear un hilo por usuario: cuando llega un pedido, emite un evento de auditoría, lee configuración desde `process.env` y delega tareas asíncronas mientras atiende la siguiente solicitud.

##### Teoría detallada
Node.js ejecuta tu código JavaScript en un **hilo principal único** apoyado por **libuv** para operaciones de E/S no bloqueantes. El orden en que se ejecutan las devoluciones de llamada (*callbacks*) sigue una jerarquía estricta del **Event Loop**:
1. **Código síncrono** del Call Stack actual.
2. **Cola `process.nextTick`**: se vacía por completo justo al terminar la fase actual, antes que las promesas.
3. **Microtareas (`Promise.then` / `await`)**: se vacían inmediatamente después de `nextTick` y antes de pasar a la siguiente macrotarea.
4. **Fases de macrotareas**: temporizadores (`setTimeout`, `setInterval`), callbacks de E/S y `setImmediate`.

El objeto global **`process`** expone el entorno del proceso actual: `process.env` contiene variables de configuración (como `PORT` o `NODE_ENV`), `process.argv` lista los argumentos de arranque y `process.exitCode` permite indicar salida limpia (`0`) o error (`1`) sin cortar bruscamente flujos pendientes como hace `process.exit()`.

Por su parte, **`EventEmitter`** (importado desde `node:events`) implementa el patrón Publicador/Suscriptor: un emisor registra oyentes con `.on(evento, fn)` o de un solo uso con `.once(evento, fn)`, y dispara notificaciones síncronas a todos los suscriptores al invocar `.emit(evento, payload)`.

##### Comparación / Errores comunes
- **Bloquear el Event Loop con cómputo largo o APIs `*Sync` en rutas activas**: congela todas las peticiones concurrentes porque el hilo único no puede avanzar hacia las siguientes fases.
- **No registrar oyente `"error"` en un `EventEmitter`**: emitir `emitter.emit("error", err)` sin un `.on("error", ...)` registrado lanza una excepción no capturada que derriba el proceso Node.
- **Abusar de `process.nextTick()` recursivo**: puede provocar inanición (*starvation*) del Event Loop e impedir que avancen promesas o temporizadores.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Call Stack síncrono**: Node ejecuta las instrucciones de nivel superior y encola callbacks en `nextTick`, `Promise` y `setTimeout`.
2. **Vaciado de `nextTick` y microtareas**: antes de ceder el turno a los temporizadores, se ejecuta `process.nextTick` y luego `.then()` de promesas resueltas.
3. **Despacho en `EventEmitter`**: al llamar `bus.emit("pedido:creado", dato)`, todos los oyentes suscritos con `.on` se ejecutan en el orden de registro.
4. **Turno de temporizadores**: finalmente el Event Loop entra en la fase *Timers* y ejecuta el callback de `setTimeout(..., 0)`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u1-l1-example-1`) — Prioridad de Event Loop en Node 20**
Observa el orden determinista entre código síncrono, `process.nextTick`, `Promise.resolve().then` y `setTimeout`.
```javascript
console.log("1: sincrono");

setTimeout(() => {
  console.log("4: setTimeout");
}, 0);

Promise.resolve().then(() => {
  console.log("3: promesa");
});

process.nextTick(() => {
  console.log("2: nextTick");
});

console.log("1b: fin sincrono");
```
`expectedOutput`:
```text
1: sincrono
1b: fin sincrono
2: nextTick
3: promesa
4: setTimeout
```

**Ejemplo 2 (`exp-u1-l1-example-2`) — `EventEmitter` con `.on`, `.once` y `process.env`**
Combina lectura segura de configuración en `process.env` con suscripciones persistentes y de un solo disparo en `EventEmitter`.
```javascript
const { EventEmitter } = require("node:events");

process.env.APP_ENV = "staging";
const bus = new EventEmitter();

bus.once("arranque", (entorno) => {
  console.log(`Sistema iniciado en ${entorno}`);
});

bus.on("peticion", (ruta) => {
  console.log(`Auditado: ${ruta}`);
});

bus.emit("arranque", process.env.APP_ENV);
bus.emit("arranque", "ignorado");
bus.emit("peticion", "/salud");
bus.emit("peticion", "/usuarios");
```
`expectedOutput`:
```text
Sistema iniciado en staging
Auditado: /salud
Auditado: /usuarios
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u1-l1-ex1` — Configuración segura desde `process.env`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Leer variables de entorno en `process.env` aplicando valores por defecto con `??`.
   - **Enunciado**: Escribe una función `leerConfig()` que devuelva un objeto con `puerto` (`Number(process.env.API_PORT ?? 3000)`) y `modo` (`process.env.API_MODE ?? "desarrollo"`). Establece `process.env.API_PORT = "8080"` antes de llamarla e imprime `8080 desarrollo`.
   - **initialCode**:
```javascript
process.env.API_PORT = "8080";
delete process.env.API_MODE;

function leerConfig() {
  // Devuelve { puerto, modo } usando process.env y ??
}

const cfg = leerConfig();
console.log(cfg.puerto, cfg.modo);
```
   - **expectedOutput**:
```text
8080 desarrollo
```
   - **Validación**: `mustContain`: `["process.env.API_PORT", "process.env.API_MODE", "??"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `cfg.puerto` sea de tipo `number` (`8080`) y `cfg.modo` sea `"desarrollo"`.
   - **hint**: Convierte `process.env.API_PORT ?? 3000` con `Number(...)` y usa `process.env.API_MODE ?? "desarrollo"`.

2. **`exp-u1-l1-ex2` — Emisor de eventos de dominio**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Instanciar `EventEmitter`, registrar un manejador con `.on()` y emitir eventos con datos estructurados.
   - **Enunciado**: Crea una instancia de `EventEmitter` llamada `cola`, suscríbete al evento `"trabajo"` imprimiendo `Procesando #<id>: <tipo>` y emite dos eventos para `{ id: 101, tipo: "correo" }` y `{ id: 102, tipo: "factura" }`.
   - **initialCode**:
```javascript
const { EventEmitter } = require("node:events");
const cola = new EventEmitter();

// Registra el oyente "trabajo" y emite los dos eventos
```
   - **expectedOutput**:
```text
Procesando #101: correo
Procesando #102: factura
```
   - **Validación**: `mustContain`: `["EventEmitter", ".on(", ".emit("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el uso de `"trabajo"` como nombre de evento con desestructuración o acceso a propiedades.
   - **hint**: Usa `cola.on("trabajo", ({ id, tipo }) => console.log(...))` y luego llama dos veces a `cola.emit("trabajo", ...)`.

3. **`exp-u1-l1-ex3` — Reparar orden de ejecución y manejo de error en `EventEmitter`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Registrar el oyente `"error"` antes de emitir fallos y respetar el orden entre microtarea y temporizador.
   - **Enunciado**: El código siguiente falla con una excepción no capturada porque emite `"error"` sin oyente registrado. Agrega el oyente `"error"` para imprimir `Fallo controlado: <mensaje>` y garantiza que `"Listo"` se imprima antes de `"Cierre diferido"` usando `Promise.resolve().then(...)` frente a `setTimeout(..., 0)`.
   - **initialCode**:
```javascript
const { EventEmitter } = require("node:events");
const servicio = new EventEmitter();

// Falta registrar el oyente "error" antes de emitir
servicio.emit("error", new Error("tiempo agotado"));

setTimeout(() => console.log("Cierre diferido"), 0);
Promise.resolve().then(() => console.log("Listo"));
```
   - **expectedOutput**:
```text
Fallo controlado: tiempo agotado
Listo
Cierre diferido
```
   - **Validación**: `mustContain`: `[".on(\"error\"", "Promise.resolve()", "setTimeout"]` | `mustNotContain`: `["process.exit("]` | `hiddenValidation`: confirma que no lanza excepción no controlada.
   - **hint**: Coloca `servicio.on("error", (err) => { console.log(\`Fallo controlado: ${err.message}\`); });` antes de `servicio.emit("error", ...)`.

4. **`exp-u1-l1-ex4` — Monitor de ciclo de vida de tarea asíncrona**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `EventEmitter`, programación en microtareas y transición de estados en orden determinista.
   - **Enunciado**: Implementa `ejecutarTarea(nombre)` que use un `EventEmitter` para emitir `"inicio"` de forma síncrona, agende una microtarea con `queueMicrotask` que emita `"progreso"` con `50`, y finalmente use `Promise.resolve().then(...)` para emitir `"fin"`. Suscríbete a los tres eventos e imprime `<evento>:<valor>`.
   - **initialCode**:
```javascript
const { EventEmitter } = require("node:events");

function ejecutarTarea(nombre) {
  const emisor = new EventEmitter();
  emisor.on("inicio", (v) => console.log(`inicio:${v}`));
  emisor.on("progreso", (v) => console.log(`progreso:${v}`));
  emisor.on("fin", (v) => console.log(`fin:${v}`));

  // Emite "inicio" con nombre, luego "progreso" con 50 y "fin" con "ok"
}

ejecutarTarea("backup");
```
   - **expectedOutput**:
```text
inicio:backup
progreso:50
fin:ok
```
   - **Validación**: `mustContain`: `["queueMicrotask", "Promise.resolve", ".emit(\"inicio\"", ".emit(\"progreso\"", ".emit(\"fin\""]` | `mustNotContain`: `[]` | `hiddenValidation`: valida la secuencia exacta de tres líneas emitidas en orden FIFO de microtareas.
   - **hint**: Llama `emisor.emit("inicio", nombre)` primero, luego programa `queueMicrotask(() => emisor.emit("progreso", 50))` y después `Promise.resolve().then(() => emisor.emit("fin", "ok"))`.

---

#### Lección U1-L02: Buffers y streams en memoria (`Buffer`, `Readable`, `Writable`, `pipeline` con `stream/promises`)

- **Código**: `U1-L02`
- **Título**: Buffers y streams en memoria (`Buffer`, `Readable`, `Writable`, `pipeline` con `stream/promises`)
- **previousTitles**: `[]`
- **Duración estimada**: 16 min
- **xpReward**: 120
- **Prerequisito**: `U1-L01`

##### Objetivo pedagógico
Manipular datos binarios con `Buffer`, procesar flujos por fragmentos sin cargar todo en memoria mediante `Readable`, `Transform` y `Writable`, y encadenarlos de forma segura con `pipeline` de `node:stream/promises`.

##### Contexto práctico
Cuando una API recibe archivos CSV, payloads JSON grandes o genera exportaciones al vuelo, leer todo de golpe dispara el consumo de RAM; los streams permiten procesar bloque a bloque con contrapresión automática (*backpressure*).

##### Teoría detallada
Un **`Buffer`** representa una región fija de bytes en memoria cruda fuera del recolector de basura tradicional de cadenas V8. Puedes crear uno desde texto UTF-8 con `Buffer.from("hola", "utf8")`, conocer su tamaño exacto en bytes mediante `.length` (ojo: caracteres como `"ñ"` o emojis ocupan más de 1 byte en UTF-8) y convertirlo a formatos de transporte con `.toString("hex")` o `.toString("base64")`.

Para manejar grandes volúmenes sin saturar la memoria, Node ofrece **Streams**:
- **`Readable`**: produce fragmentos (*chunks*). Con `Readable.from(["a", "b"])` creas un stream legible desde un iterable en memoria.
- **`Transform`**: lee chunks, los transforma y los empuja hacia adelante (`push`).
- **`Writable`**: consume chunks al final del flujo (por ejemplo, acumulándolos en un arreglo o escribiendo a disco).

La función **`pipeline`** de `node:stream/promises` conecta varios streams en serie (`await pipeline(origen, transformador, destino)`), gestiona automáticamente la contrapresión y cierra o destruye todos los eslabones si alguno falla con error, evitando fugas de memoria.

##### Comparación / Errores comunes
- **Confundir `cadena.length` con `Buffer.byteLength(cadena)`**: `"á".length` es `1` carácter UTF-16, pero en UTF-8 ocupa `2` bytes; las cabeceras HTTP `Content-Length` exigen bytes, no caracteres.
- **Usar `.pipe()` clásico sin capturar errores por eslabón**: `.pipe()` no propaga errores ni destruye streams anteriores si el destino falla; prefiere siempre `await pipeline(...)` de `node:stream/promises`.
- **Olvidar llamar `callback()` en `_transform` o `_write`**: congela indefinidamente el stream porque el productor queda esperando confirmación.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Codificación a `Buffer`**: la cadena `"API"` se convierte en 3 bytes (`0x41 0x50 0x49`) dentro de un `Buffer`.
2. **Emisión en `Readable`**: `Readable.from` entrega un fragmento cada vez en lugar de materializar todo el resultado junto.
3. **Paso por `Transform`**: cada chunk pasa por `_transform(chunk, _, cb)`, se transforma a mayúsculas y se empuja con `this.push(...)`.
4. **Cierre limpio con `pipeline`**: `Writable` confirma cada chunk con `cb()`, y la promesa de `pipeline` se resuelve al drenar el último fragmento.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u1-l2-example-1`) — `Buffer`, longitud en bytes y codificaciones**
Muestra la diferencia entre longitud de caracteres y bytes UTF-8, junto con concatenación binaria y Base64.
```javascript
const saludo = Buffer.from("Café", "utf8");
console.log("Caracteres:", "Café".length);
console.log("Bytes UTF-8:", saludo.length);
console.log("Base64:", saludo.toString("base64"));

const unido = Buffer.concat([Buffer.from("ID:"), Buffer.from("42")]);
console.log("Unido:", unido.toString("utf8"));
```
`expectedOutput`:
```text
Caracteres: 4
Bytes UTF-8: 5
Base64: Q2Fmw6k=
Unido: ID:42
```

**Ejemplo 2 (`exp-u1-l2-example-2`) — `pipeline` con `Readable`, `Transform` y `Writable`**
Procesa líneas en memoria bloque a bloque y acumula el resultado final mediante `stream/promises`.
```javascript
const { Readable, Transform, Writable } = require("node:stream");
const { pipeline } = require("node:stream/promises");

async function main() {
  const salida = [];
  const fuente = Readable.from(["uno\n", "dos\n", "tres\n"]);

  const mayusculas = new Transform({
    transform(chunk, _enc, cb) {
      this.push(chunk.toString("utf8").toUpperCase());
      cb();
    },
  });

  const destino = new Writable({
    write(chunk, _enc, cb) {
      salida.push(chunk.toString("utf8").trim());
      cb();
    },
  });

  await pipeline(fuente, mayusculas, destino);
  console.log(salida.join("|"));
}

main();
```
`expectedOutput`:
```text
UNO|DOS|TRES
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u1-l2-ex1` — Medir bytes reales y codificar en hexadecimal**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Crear un `Buffer` UTF-8, obtener su tamaño en bytes y serializarlo a `"hex"`.
   - **Enunciado**: Crea un `Buffer` a partir del texto `"Node20"` en UTF-8 e imprime en dos líneas: `Bytes: <cantidad>` y `Hex: <hexadecimal>`.
   - **initialCode**:
```javascript
const texto = "Node20";
// Crea el Buffer e imprime Bytes y Hex
```
   - **expectedOutput**:
```text
Bytes: 6
Hex: 4e6f64653230
```
   - **Validación**: `mustContain`: `["Buffer.from", ".length", ".toString(\"hex\")"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica el conteo exacto en bytes y la salida hexadecimal en minúsculas.
   - **hint**: Usa `const buf = Buffer.from(texto, "utf8");` y luego `buf.length` y `buf.toString("hex")`.

2. **`exp-u1-l2-ex2` — Decodificar payload Base64 y combinar encabezados binarios**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Decodificar cadenas Base64 a texto legible y concatenar múltiples `Buffer`.
   - **Enunciado**: Recibes el token Base64 `"dXN1YXJpbzphZG1pbg=="`. Decodifícalo a UTF-8, antepón el prefijo `"auth:"` usando `Buffer.concat` e imprime el resultado final.
   - **initialCode**:
```javascript
const codificado = "dXN1YXJpbzphZG1pbg==";
// Decodifica desde base64 y concatena con Buffer.from("auth:")
```
   - **expectedOutput**:
```text
auth:usuario:admin
```
   - **Validación**: `mustContain`: `["Buffer.from", "\"base64\"", "Buffer.concat"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma que el prefijo y el contenido decodificado se unen mediante `Buffer.concat`.
   - **hint**: Primero decodifica con `Buffer.from(codificado, "base64")` y pásalo dentro del arreglo de `Buffer.concat([Buffer.from("auth:"), cuerpo])`.

3. **`exp-u1-l2-ex3` — Corregir `Transform` bloqueado sin `callback`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar un stream `Transform` atascado por omitir `cb()` y filtrar chunks vacíos.
   - **Enunciado**: El `Transform` siguiente nunca termina porque falta llamar a `cb()`, y además deja pasar cadenas vacías. Corrígelo para que ignore chunks vacíos (tras `.trim()`) y emita solo los valores válidos con prefijo `"OK:"`, cerrando con `pipeline`.
   - **initialCode**:
```javascript
const { Readable, Transform, Writable } = require("node:stream");
const { pipeline } = require("node:stream/promises");

async function main() {
  const resultados = [];
  const filtro = new Transform({
    objectMode: true,
    transform(chunk, _enc, cb) {
      const limpio = String(chunk).trim();
      if (limpio.length > 0) {
        this.push(`OK:${limpio}`);
      }
      // Bug: falta notificar finalización del chunk
    },
  });

  const destino = new Writable({
    objectMode: true,
    write(chunk, _enc, cb) {
      resultados.push(chunk);
      cb();
    },
  });

  await pipeline(Readable.from(["alpha", "  ", "beta", ""]), filtro, destino);
  console.log(resultados.join(","));
}

main();
```
   - **expectedOutput**:
```text
OK:alpha,OK:beta
```
   - **Validación**: `mustContain`: `["cb()", "pipeline("]` | `mustNotContain`: `[".pipe("]` | `hiddenValidation`: verifica que el stream completa sin colgarse y filtra elementos en blanco.
   - **hint**: Agrega `cb();` al final de `transform(...)` fuera del `if` para que los chunks descartados también liberen el flujo.

4. **`exp-u1-l2-ex4` — Agregador streaming de métricas CSV en memoria**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Encadenar `Readable`, `Transform` en `objectMode` y `Writable` con `pipeline` para calcular totales.
   - **Enunciado**: Tienes un arreglo de líneas CSV `["api,120", "db,80", "cache,40"]`. Construye un `pipeline` que parsee cada línea en `{ servicio, ms }`, sume los milisegundos en el `Writable` e imprima `Servicios: 3 | Total ms: 240`.
   - **initialCode**:
```javascript
const { Readable, Transform, Writable } = require("node:stream");
const { pipeline } = require("node:stream/promises");

async function main() {
  const filas = ["api,120", "db,80", "cache,40"];
  let conteo = 0;
  let totalMs = 0;

  // Define parseador (Transform) y acumulador (Writable) con objectMode: true
  // Ejecuta await pipeline(...) e imprime el resumen
}

main();
```
   - **expectedOutput**:
```text
Servicios: 3 | Total ms: 240
```
   - **Validación**: `mustContain`: `["Readable.from", "new Transform", "new Writable", "await pipeline("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el parseo por streaming y la suma exacta de `conteo` y `totalMs`.
   - **hint**: Usa `objectMode: true` en ambos streams; en `Transform` divide por `","`, convierte con `Number(ms)` y haz `this.push({ servicio, ms: Number(ms) })`.

---

#### Lección U1-L03: Sistema de archivos asíncrono (`node:fs/promises`) con rutas relativas en workspace temporal

- **Código**: `U1-L03`
- **Título**: Sistema de archivos asíncrono (`node:fs/promises`) con rutas relativas en workspace temporal
- **previousTitles**: `[]`
- **Duración estimada**: 15 min
- **xpReward**: 120
- **Prerequisito**: `U1-L02`

##### Objetivo pedagógico
Realizar operaciones no bloqueantes de lectura, escritura, creación de directorios y listado mediante `node:fs/promises` y `node:path`, restringiendo siempre los accesos a rutas relativas seguras dentro del directorio de trabajo temporal.

##### Contexto práctico
Un servicio backend necesita leer archivos de configuración, almacenar reportes temporales o registrar artefactos de exportación sin bloquear el Event Loop ni exponer rutas fuera de su carpeta de trabajo (*path traversal*).

##### Teoría detallada
El módulo **`node:fs/promises`** ofrece la versión basada en promesas del sistema de archivos para trabajar limpiamente con `async/await`:
- `await fs.mkdir("datos", { recursive: true })`: crea directorios anidados sin fallar si ya existen.
- `await fs.writeFile(ruta, contenido, "utf8")`: escribe o sobrescribe un archivo de texto.
- `await fs.readFile(ruta, "utf8")`: devuelve el contenido decodificado como `string`.
- `await fs.readdir("datos")`: lista nombres de archivos y subcarpetas ordenables deterministamente con `.sort()`.
- `await fs.rm(ruta, { recursive: true, force: true })`: limpia archivos o carpetas temporales.

Para construir rutas multiplataforma sin errores de separadores (`/` vs `\`), emplea **`node:path`** (`path.join("datos", "items.json")`). En entornos sandbox como `worker.py`, el programa corre dentro de un `TemporaryDirectory` aislado: usar **rutas relativas** garantiza portabilidad y evita tocar archivos del sistema operativo anfitrión. Además, cuando combinas entrada externa con nombres de archivo, debes comprobar que la ruta resuelta permanece dentro del directorio base (`path.resolve`) para prevenir *path traversal* (`../`).

##### Comparación / Errores comunes
- **Usar `fs.readFileSync` dentro de un flujo servidor**: bloquea todo el proceso Node mientras el disco responde; en backend usa `node:fs/promises`.
- **Concatenar rutas manualmente con `"datos/" + archivo`**: puede romperse ante barras duplicadas o intentos de `../`; usa `path.join` y valida la ruta resuelta.
- **No pasar `{ recursive: true }` en `mkdir` o `"utf8"` en `readFile`**: sin `"utf8"`, `readFile` devuelve un `Buffer` en lugar de un `string`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Resolución relativa**: `path.join("logs", "evento.txt")` construye una ruta relativa válida dentro del workspace efímero.
2. **Creación de carpeta**: `await fs.mkdir("logs", { recursive: true })` asegura que el directorio exista antes de escribir.
3. **Escritura no bloqueante**: `await fs.writeFile(...)` delega la operación a libuv y reanuda la función `async` al terminar.
4. **Lectura y verificación**: `await fs.readFile(..., "utf8")` recupera el texto y confirma integridad sin residuos fuera del directorio temporal.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u1-l3-example-1`) — Crear carpeta, escribir JSON y leerlo con `node:fs/promises`**
Ejecuta un ciclo completo de directorio, escritura y lectura con rutas relativas limpias.
```javascript
const fs = require("node:fs/promises");
const path = require("node:path");

async function main() {
  const carpeta = "estado_app";
  const archivo = path.join(carpeta, "config.json");

  await fs.mkdir(carpeta, { recursive: true });
  await fs.writeFile(archivo, JSON.stringify({ servicio: "pagos", activo: true }), "utf8");

  const crudo = await fs.readFile(archivo, "utf8");
  const datos = JSON.parse(crudo);
  console.log(`${datos.servicio}:${datos.activo}`);
}

main();
```
`expectedOutput`:
```text
pagos:true
```

**Ejemplo 2 (`exp-u1-l3-example-2`) — Listar archivos y manejar `ENOENT` explícitamente**
Lista entradas ordenadas en una subcarpeta y captura el error cuando un archivo opcional no existe.
```javascript
const fs = require("node:fs/promises");
const path = require("node:path");

async function main() {
  await fs.mkdir("reportes", { recursive: true });
  await fs.writeFile(path.join("reportes", "b.txt"), "B", "utf8");
  await fs.writeFile(path.join("reportes", "a.txt"), "A", "utf8");

  const lista = (await fs.readdir("reportes")).sort();
  console.log("Archivos:", lista.join(","));

  try {
    await fs.readFile(path.join("reportes", "inexistente.txt"), "utf8");
  } catch (err) {
    console.log("Codigo error:", err.code);
  }
}

main();
```
`expectedOutput`:
```text
Archivos: a.txt,b.txt
Codigo error: ENOENT
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u1-l3-ex1` — Escritura y lectura simple en ruta relativa**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir un archivo de texto con `fs.writeFile` y leerlo como cadena UTF-8.
   - **Enunciado**: Escribe `"API lista v1"` en el archivo relativo `"banner.txt"`, léelo inmediatamente con `fs.readFile` usando `"utf8"` e imprime su contenido en consola.
   - **initialCode**:
```javascript
const fs = require("node:fs/promises");

async function main() {
  // Escribe "banner.txt", léelo como "utf8" e imprímelo
}

main();
```
   - **expectedOutput**:
```text
API lista v1
```
   - **Validación**: `mustContain`: `["node:fs/promises", "writeFile", "readFile", "\"utf8\""]` | `mustNotContain`: `["readFileSync", "writeFileSync"]` | `hiddenValidation`: verifica que el archivo se crea y se lee de forma asíncrona.
   - **hint**: Encadena `await fs.writeFile("banner.txt", "API lista v1", "utf8");` y luego `const texto = await fs.readFile("banner.txt", "utf8");`.

2. **`exp-u1-l3-ex2` — Añadir entradas en directorio anidado**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Crear directorios con `{ recursive: true }`, usar `path.join` y anexar líneas con `fs.appendFile`.
   - **Enunciado**: Crea la carpeta `"tmp/auditoria"`, escribe `"inicio\n"` en `"tmp/auditoria/log.txt"`, agrega `"fin\n"` con `fs.appendFile` y muestra las líneas no vacías unidas por `" -> "`.
   - **initialCode**:
```javascript
const fs = require("node:fs/promises");
const path = require("node:path");

async function main() {
  const dir = path.join("tmp", "auditoria");
  const ruta = path.join(dir, "log.txt");
  // Crea el directorio, escribe "inicio\n", anexa "fin\n" y lee el resultado
}

main();
```
   - **expectedOutput**:
```text
inicio -> fin
```
   - **Validación**: `mustContain`: `["mkdir(", "recursive: true", "appendFile(", "readFile("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el uso de `appendFile` y formato final exacto.
   - **hint**: Después de leer `contenido`, usa `contenido.trim().split("\n").join(" -> ")`.

3. **`exp-u1-l3-ex3` — Validar ruta segura contra *path traversal***
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Resolver rutas relativas respecto a un directorio base y rechazar escapes con `..`.
   - **Enunciado**: Completa `resolverSeguro(baseRelativa, nombreArchivo)` para devolver la ruta relativa válida si permanece dentro de `baseRelativa`, o lanzar un error `"Ruta no permitida"` si intenta salir (por ejemplo `"../../secreto.txt"`). Prueba con `"perfil.json"` y `"../fuera.txt"`.
   - **initialCode**:
```javascript
const path = require("node:path");

function resolverSeguro(baseRelativa, nombreArchivo) {
  const baseAbs = path.resolve(baseRelativa);
  const destinoAbs = path.resolve(baseAbs, nombreArchivo);
  // Verifica que destinoAbs inicie con baseAbs + path.sep
  // Si es válido devuelve path.join(baseRelativa, nombreArchivo); si no, lanza Error("Ruta no permitida")
}

for (const entrada of ["perfil.json", "../fuera.txt"]) {
  try {
    console.log("OK:", resolverSeguro("publico", entrada).replaceAll("\\", "/"));
  } catch (err) {
    console.log("ERR:", err.message);
  }
}
```
   - **expectedOutput**:
```text
OK: publico/perfil.json
ERR: Ruta no permitida
```
   - **Validación**: `mustContain`: `["path.resolve", "path.sep", "startsWith("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica rechazo estricto de `../fuera.txt` y también de prefijos engañosos como `"../publico-privado/x.txt"`.
   - **hint**: Comprueba `if (!destinoAbs.startsWith(baseAbs + path.sep)) { throw new Error("Ruta no permitida"); }`.

4. **`exp-u1-l3-ex4` — Lector tolerante de configuración JSON con respaldo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Manejar ausencia de archivo (`ENOENT`), crear valores iniciales persistidos y actualizar un campo JSON en disco.
   - **Enunciado**: Implementa `cargarOCrear(ruta, defecto)`: si el archivo no existe (`err.code === "ENOENT"`), lo escribe con `defecto` serializado y lo devuelve; si existe, lo lee y parsea. Luego úsala sobre `"estado/contador.json"` (con `{ visitas: 0 }`), incrementa `visitas` en `1`, guarda de nuevo, vuelve a leer e imprime `Visitas: 1`.
   - **initialCode**:
```javascript
const fs = require("node:fs/promises");
const path = require("node:path");

async function cargarOCrear(ruta, defecto) {
  // Lee ruta; ante ENOENT crea la carpeta padre, escribe defecto y devuélvelo
}

async function main() {
  const ruta = path.join("estado", "contador.json");
  const datos = await cargarOCrear(ruta, { visitas: 0 });
  datos.visitas += 1;
  await fs.writeFile(ruta, JSON.stringify(datos), "utf8");
  const final = JSON.parse(await fs.readFile(ruta, "utf8"));
  console.log(`Visitas: ${final.visitas}`);
}

main();
```
   - **expectedOutput**:
```text
Visitas: 1
```
   - **Validación**: `mustContain`: `["ENOENT", "JSON.parse", "JSON.stringify", "path.dirname"]` | `mustNotContain`: `[]` | `hiddenValidation`: valida creación inicial cuando falta el archivo y persistencia de la actualización.
   - **hint**: En el `catch (err)`, si `err.code !== "ENOENT"` relanza `err`; de lo contrario crea `path.dirname(ruta)` con `recursive: true`, escribe `JSON.stringify(defecto)` y retorna `{ ...defecto }`.

---

#### Lección U1-L04: Servidor HTTP nativo con `node:http` y prueba loopback controlada (`listen(0, "127.0.0.1")` + `fetch` + `server.close()`)

- **Código**: `U1-L04`
- **Título**: Servidor HTTP nativo con `node:http` y prueba loopback controlada (`listen(0, "127.0.0.1")` + `fetch` + `server.close()`)
- **previousTitles**: `[]`
- **Duración estimada**: 16 min
- **xpReward**: 140
- **Prerequisito**: `U1-L03`

##### Objetivo pedagógico
Construir un servidor HTTP sin frameworks usando `node:http`, inspeccionar método, URL y cabeceras de `IncomingMessage`, emitir respuestas JSON o de error con `ServerResponse` y verificarlo deterministamente en loopback local cerrando el servidor al finalizar.

##### Contexto práctico
Express se apoya directamente sobre `http.createServer`. Dominar las piezas nativas te permite depurar cabeceras, cuerpos que llegan como streams y entender por qué un servidor debe cerrarse limpiamente en pruebas automatizadas.

##### Teoría detallada
El módulo **`node:http`** proporciona `http.createServer((req, res) => { ... })`. Por cada petición entrante:
- **`req` (`IncomingMessage`)** es un stream legible que expone `req.method` (`"GET"`, `"POST"`, etc.), `req.url` (`"/items?activo=true"`) y `req.headers`. Para separar ruta y parámetros de consulta sin errores, se usa `new URL(req.url, "http://127.0.0.1")`.
- **`res` (`ServerResponse`)** es un stream escribible donde configuras el código y cabeceras con `res.writeHead(200, { "content-type": "application/json; charset=utf-8" })` y envías la respuesta final con `res.end(JSON.stringify(datos))`.

Para leer un cuerpo enviado por `POST` en HTTP nativo, debes recolectar los chunks de `req` (`for await (const chunk of req)`) porque el body viaja en streaming.

En pruebas automatizadas dentro de un entorno efímero:
1. Enlaza el servidor al puerto `0` sobre `"127.0.0.1"`: el sistema operativo asigna un puerto libre al instante sin colisiones.
2. Obtén ese puerto con `const { port } = server.address()`.
3. Envía peticiones con `fetch("http://127.0.0.1:" + port + "/...")` dentro de un bloque `try { ... }`.
4. Cierra siempre el socket en `finally { server.close(); }` para que Node termine de inmediato sin quedar colgado esperando conexiones.

##### Comparación / Errores comunes
- **Usar un puerto fijo como `3000` en pruebas concurrentes**: provoca `EADDRINUSE` si otro proceso o test usa ese puerto; el puerto `0` en `"127.0.0.1"` evita colisiones.
- **Olvidar `server.close()` o llamarlo fuera de `finally`**: si ocurre un error en el `fetch`, el servidor queda escuchando y el proceso excede el límite de tiempo del sandbox.
- **No llamar `res.end()` en todas las ramas**: deja al cliente HTTP colgado esperando el cierre de la respuesta hasta agotar el timeout.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Enlace efímero**: `server.listen(0, "127.0.0.1", resolve)` reserva un puerto libre de loopback y expone `server.address().port`.
2. **Petición `fetch`**: el cliente envía `GET /estado` al servidor local y suspende con `await` hasta recibir cabeceras.
3. **Despacho en `createServer`**: el handler inspecciona `req.method` y `url.pathname`, escribe estado `200` y cierra con `res.end(...)`.
4. **Limpieza en `finally`**: `server.close()` libera el descriptor de socket y permite que el Event Loop termine limpiamente.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u1-l4-example-1`) — Servidor HTTP nativo con enrutado básico y loopback**
Crea un servidor con rutas `/salud` y `404`, lo prueba con `fetch` en `127.0.0.1:0` y lo cierra en `finally`.
```javascript
const http = require("node:http");

async function main() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/salud") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true, ruta: url.pathname }));
      return;
    }
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "No encontrado" }));
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/salud`);
    console.log(r1.status, await r1.json());
    const r2 = await fetch(`http://127.0.0.1:${port}/otro`);
    console.log(r2.status, await r2.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
200 { ok: true, ruta: '/salud' }
404 { error: 'No encontrado' }
```

**Ejemplo 2 (`exp-u1-l4-example-2`) — Leer cuerpo JSON en streaming con `for await (const chunk of req)`**
Consume los fragmentos del cuerpo de una petición `POST`, los parsea y responde con estado `201`.
```javascript
const http = require("node:http");

async function leerJson(req) {
  const partes = [];
  for await (const chunk of req) {
    partes.push(chunk);
  }
  return JSON.parse(Buffer.concat(partes).toString("utf8"));
}

async function main() {
  const server = http.createServer(async (req, res) => {
    if (req.method === "POST" && req.url === "/eco") {
      const cuerpo = await leerJson(req);
      res.writeHead(201, { "content-type": "application/json" });
      res.end(JSON.stringify({ recibido: cuerpo.nombre.toUpperCase() }));
      return;
    }
    res.writeHead(405).end();
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const resp = await fetch(`http://127.0.0.1:${port}/eco`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ nombre: "express" }),
    });
    console.log(resp.status, await resp.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
201 { recibido: 'EXPRESS' }
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u1-l4-ex1` — Endpoint `/version` en `node:http` con loopback**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Responder JSON con `res.writeHead` y ejecutar una petición `fetch` sobre `127.0.0.1:0` cerrando con `server.close()`.
   - **Enunciado**: Crea un servidor HTTP que responda `200` y `{ servicio: "inventario", version: 2 }` ante `GET /version`. Enlázalo en `0, "127.0.0.1"`, consúltalo con `fetch` dentro de `try { ... } finally { server.close(); }` e imprime `status` y `servicio`.
   - **initialCode**:
```javascript
const http = require("node:http");

async function main() {
  const server = http.createServer((req, res) => {
    // Responde JSON 200 en GET /version
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/version`);
    const data = await res.json();
    console.log(res.status, data.servicio, data.version);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 inventario 2
```
   - **Validación**: `mustContain`: `["http.createServer", "listen(0, \"127.0.0.1\"", "server.close()", "fetch("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica respuesta JSON real con cabecera `application/json` y cierre limpio.
   - **hint**: Comprueba `req.method === "GET" && req.url === "/version"`, llama `res.writeHead(200, { "content-type": "application/json" })` y `res.end(JSON.stringify({ servicio: "inventario", version: 2 }))`.

2. **`exp-u1-l4-ex2` — Query string con `new URL()` en HTTP nativo**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Extraer `searchParams` de `req.url` usando `new URL(...)`.
   - **Enunciado**: Implementa la ruta `GET /saludo?nombre=Ana` en `node:http`. Debe extraer `nombre` con `url.searchParams.get("nombre") ?? "invitado"` y responder `{ mensaje: "Hola, <nombre>" }`. Pruébalo con `/saludo?nombre=Luis` y `/saludo`.
   - **initialCode**:
```javascript
const http = require("node:http");

async function main() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://127.0.0.1");
    // Atiende pathname === "/saludo"
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    for (const ruta of ["/saludo?nombre=Luis", "/saludo"]) {
      const r = await fetch(`http://127.0.0.1:${port}${ruta}`);
      console.log((await r.json()).mensaje);
    }
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
Hola, Luis
Hola, invitado
```
   - **Validación**: `mustContain`: `["new URL(", "searchParams.get(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica el manejo del parámetro ausente con valor por defecto.
   - **hint**: Dentro de `if (url.pathname === "/saludo")`, obtén `const nombre = url.searchParams.get("nombre") ?? "invitado";`.

3. **`exp-u1-l4-ex3` — Corregir cuerpo vacío y método HTTP no permitido (`405`)**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Manejar cuerpos JSON inválidos o vacíos (`400`) y métodos no soportados (`405`) sin colgar la respuesta.
   - **Enunciado**: El servidor siguiente tiene dos fallos: acepta cualquier método en `/notas` sin devolver `405` y se rompe si el cuerpo JSON es inválido. Corrígelo para responder `405` con `{ error: "Metodo no permitido" }` si `req.method !== "POST"`, y `400` con `{ error: "JSON invalido" }` si `JSON.parse` falla; si es válido, devuelve `201` con `{ ok: true }`.
   - **initialCode**:
```javascript
const http = require("node:http");

async function main() {
  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    res.writeHead(201, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: Boolean(data.texto) }));
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/notas`);
    console.log(r1.status, (await r1.json()).error);
    const r2 = await fetch(`http://127.0.0.1:${port}/notas`, { method: "POST", body: "{mal" });
    console.log(r2.status, (await r2.json()).error);
    const r3 = await fetch(`http://127.0.0.1:${port}/notas`, { method: "POST", body: "{\"texto\":\"hola\"}" });
    console.log(r3.status, (await r3.json()).ok);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
405 Metodo no permitido
400 JSON invalido
201 true
```
   - **Validación**: `mustContain`: `["405", "400", "try", "catch", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica los tres códigos de estado y ausencia de excepción no capturada.
   - **hint**: Valida `if (req.method !== "POST")` antes de leer el cuerpo y envuelve `JSON.parse(...)` en `try { ... } catch { ... }`.

4. **`exp-u1-l4-ex4` — Mini endpoint CRUD en memoria sobre `node:http`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar lectura de body en streaming, enrutado por método y consulta de estado en memoria en `node:http`.
   - **Enunciado**: Implementa un servidor con un arreglo `tareas = []`: `POST /tareas` agrega `{ id: tareas.length + 1, titulo }` y responde `201`; `GET /tareas` responde `200` con `{ total: tareas.length, items: tareas }`. Ejecuta un `POST` con `{ titulo: "Desplegar" }` seguido de un `GET /tareas` e imprime el estado y contenido.
   - **initialCode**:
```javascript
const http = require("node:http");

async function main() {
  const tareas = [];
  const server = http.createServer(async (req, res) => {
    // Implementa POST /tareas y GET /tareas
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const post = await fetch(`http://127.0.0.1:${port}/tareas`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ titulo: "Desplegar" }),
    });
    console.log("POST:", post.status, (await post.json()).id);

    const get = await fetch(`http://127.0.0.1:${port}/tareas`);
    const body = await get.json();
    console.log("GET:", get.status, body.total, body.items[0].titulo);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
POST: 201 1
GET: 200 1 Desplegar
```
   - **Validación**: `mustContain`: `["http.createServer", "listen(0, \"127.0.0.1\"", "server.close()", "JSON.stringify"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica persistencia en memoria durante la vida del servidor y cierre limpio en `finally`.
   - **hint**: Para `POST`, acumula los chunks de `req`, parsea con `JSON.parse`, crea `const nueva = { id: tareas.length + 1, titulo: datos.titulo };`, guárdala y responde `201`.

---

#### Examen de la Unidad 1: Fundamentos de Node.js en backend

- **Título**: Evaluación: Fundamentos de Node.js en backend
- **Descripción**: Valida el dominio del Event Loop de Node 20, `process`, `EventEmitter`, manipulación de `Buffer` y streams con `pipeline`, operaciones con `node:fs/promises` en rutas relativas y servidores `node:http` con prueba loopback controlada.
- **passingScore**: 70
- **xpReward**: 200
- **Prerequisito**: `U1-L04`

##### Parte 1 — Teoría (6 preguntas)

1. **`exp-u1-q1`** *(Tema: Orden del Event Loop)*
   - **Enunciado**: ¿En qué orden exacto imprime Node.js 20 los siguientes mensajes?
   - **codeSnippet**:
```javascript
setTimeout(() => console.log("A"), 0);
Promise.resolve().then(() => console.log("B"));
process.nextTick(() => console.log("C"));
console.log("D");
```
   - **Opciones**:
     - `A`: `D`, `B`, `C`, `A`
     - `B`: `D`, `C`, `B`, `A`
     - `C`: `C`, `D`, `B`, `A`
     - `D`: `A`, `B`, `C`, `D`
   - **Respuesta correcta**: `B`
   - **Explicación**: Primero corre el código síncrono (`D`), después se vacía la cola `process.nextTick` (`C`), luego las microtareas de `Promise` (`B`) y finalmente los temporizadores (`A`).

2. **`exp-u1-q2`** *(Tema: Seguridad en `EventEmitter`)*
   - **Enunciado**: ¿Qué ocurre si un `EventEmitter` ejecuta `bus.emit("error", new Error("fallo"))` y no existe ningún oyente registrado para `"error"`?
   - **Opciones**:
     - `A`: Node ignora silenciosamente el evento para no interrumpir el servidor.
     - `B`: Se guarda en `process.env.LAST_ERROR`.
     - `C`: Se lanza una excepción no capturada que puede terminar el proceso.
     - `D`: Se convierte automáticamente en un evento `"warning"`.
   - **Respuesta correcta**: `C`
   - **Explicación**: `"error"` es un evento especial en `EventEmitter`; si nadie escucha `"error"`, Node lanza el error directamente como excepción no capturada.

3. **`exp-u1-q3`** *(Tema: `Buffer` vs cadenas UTF-16)*
   - **Enunciado**: ¿Cuál es la diferencia entre `"€".length` y `Buffer.from("€", "utf8").length` en Node.js?
   - **Opciones**:
     - `A`: Ambos valen `1` porque `"€"` es un solo símbolo.
     - `B`: `"€".length` es `3` y el `Buffer` mide `1`.
     - `C`: Ambos valen `2` por codificación ASCII extendida.
     - `D`: `"€".length` es `1` carácter, pero `Buffer.from("€", "utf8").length` es `3` bytes.
   - **Respuesta correcta**: `D`
   - **Explicación**: En UTF-8 el símbolo del euro ocupa 3 bytes (`e2 82 ac`), mientras que `String.prototype.length` cuenta unidades de código UTF-16 (`1`).

4. **`exp-u1-q4`** *(Tema: `pipeline` de `node:stream/promises`)*
   - **Enunciado**: ¿Por qué se recomienda `await pipeline(src, tr, dst)` frente a `src.pipe(tr).pipe(dst)`?
   - **Opciones**:
     - `A`: `pipeline` propaga errores mediante promesas y destruye todos los streams si algún eslabón falla.
     - `B`: `.pipe()` solo funciona con archivos de texto y no con `Buffer`.
     - `C`: `pipeline` ejecuta cada stream en un hilo separado de sistema operativo.
     - `D`: `pipeline` carga primero todo el stream completo en memoria antes de enviarlo al destino.
   - **Respuesta correcta**: `A`
   - **Explicación**: `.pipe()` no reenvía errores ni limpia streams intermedios automáticamente ante un fallo; `pipeline` sí gestiona cierre limpio y rechazo de promesa.

5. **`exp-u1-q5`** *(Tema: `node:fs/promises` y rutas)*
   - **Enunciado**: ¿Qué ventaja aporta `await fs.mkdir(dir, { recursive: true })` antes de escribir un archivo?
   - **Opciones**:
     - `A`: Cifra el contenido del archivo con UTF-8.
     - `B`: Crea la jerarquía de carpetas necesaria y evita el error `EEXIST` si el directorio ya existía.
     - `C`: Ejecuta la escritura de forma síncrona bloqueante.
     - `D`: Permite escapar fuera del directorio de trabajo usando `../`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `{ recursive: true }` hace idempotente la creación del directorio y sus carpetas padre.

6. **`exp-u1-q6`** *(Tema: Loopback efímero en `node:http`)*
   - **Enunciado**: ¿Por qué las pruebas automatizadas enlazan `server.listen(0, "127.0.0.1")` y llaman `server.close()` dentro de `finally`?
   - **Opciones**:
     - `A`: El puerto `0` solicita un puerto libre sin colisiones y `finally` garantiza liberar el socket incluso si falla una petición.
     - `B`: El puerto `0` desactiva HTTP y abre un WebSocket local.
     - `C`: `"127.0.0.1"` expone el servidor a Internet pública para las pruebas.
     - `D`: `server.close()` reinicia automáticamente el proceso de Node.
   - **Respuesta correcta**: `A`
   - **Explicación**: Usar el puerto `0` evita `EADDRINUSE`, restringir a `"127.0.0.1"` mantiene tráfico local y `finally { server.close(); }` asegura el cierre del servidor.

##### Parte 2 — Práctica (2 retos integradores)

1. **`exp-u1-p1`** — *Pipeline streaming hacia archivo en `node:fs/promises`*
   - **Habilidad evaluada**: Combinar `Readable`, `Transform` y `fs.writeFile` sobre rutas relativas.
   - **Enunciado**: Procesa el arreglo `["  hola ", "", " mundo  "]` usando `pipeline` con un `Transform` que recorte espacios, descarte cadenas vacías y convierta a mayúsculas. Guarda las líneas resultantes en `"resultado.txt"` separadas por `"\n"`, léelo con `fs.readFile` e imprime el contenido final.
   - **initialCode**:
```javascript
const fs = require("node:fs/promises");
const { Readable, Transform, Writable } = require("node:stream");
const { pipeline } = require("node:stream/promises");

async function main() {
  const lineas = [];
  // Procesa ["  hola ", "", " mundo  "] con pipeline y guarda en "resultado.txt"
}

main();
```
   - **expectedOutput**:
```text
HOLA
MUNDO
```
   - **Validación**: `mustContain`: `["pipeline(", "new Transform", "writeFile", "readFile"]` | `mustNotContain`: `["readFileSync"]` | `hiddenValidation`: verifica escritura real en `"resultado.txt"` y contenido sin líneas vacías.
   - **hint**: En `Transform`, limpia con `chunk.trim()`, verifica `if (limpio)` para hacer `this.push(limpio.toUpperCase())` y siempre llama `cb()`.

2. **`exp-u1-p2`** — *Servidor `node:http` respaldado por JSON en disco y prueba loopback*
   - **Habilidad evaluada**: Integrar `node:http`, `node:fs/promises`, `EventEmitter` y cierre limpio en `127.0.0.1:0`.
   - **Enunciado**: Escribe primero `"catalogo.json"` con `[{ "sku": "A1", "stock": 5 }]`. Crea un servidor `node:http` que en `GET /stock` lea `"catalogo.json"` con `fs.readFile`, emita el evento `"consulta"` en un `EventEmitter` y devuelva `200` con el JSON. Pruébalo con `fetch` en `127.0.0.1:0`, cierra el servidor en `finally` e imprime el evento y el stock recibido.
   - **initialCode**:
```javascript
const http = require("node:http");
const fs = require("node:fs/promises");
const { EventEmitter } = require("node:events");

async function main() {
  const bus = new EventEmitter();
  bus.on("consulta", (ruta) => console.log(`Evento:${ruta}`));

  await fs.writeFile("catalogo.json", JSON.stringify([{ sku: "A1", stock: 5 }]), "utf8");

  const server = http.createServer(async (req, res) => {
    // Atiende GET /stock leyendo "catalogo.json" y emitiendo "consulta"
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/stock`);
    const items = await r.json();
    console.log(r.status, items[0].sku, items[0].stock);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
Evento:/stock
200 A1 5
```
   - **Validación**: `mustContain`: `["http.createServer", "fs.readFile", ".emit(\"consulta\"", "listen(0, \"127.0.0.1\"", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica lectura asíncrona del archivo y cierre del socket.
   - **hint**: Si `req.method === "GET" && req.url === "/stock"`, ejecuta `bus.emit("consulta", req.url);`, lee el archivo con `await fs.readFile("catalogo.json", "utf8")` y envíalo en `res.end(contenido)`.

---

### Unidad 2: Primeros pasos con Express (`primeros-pasos-express`)

#### Lección U2-L01: Aplicación `express()`, rutas `GET`/`POST`/`PUT`/`DELETE` y respuesta JSON

- **Código**: `U2-L01`
- **Título**: Aplicación `express()`, rutas `GET`/`POST`/`PUT`/`DELETE` y respuesta JSON
- **previousTitles**: `[]`
- **Duración estimada**: 14 min
- **xpReward**: 140
- **Prerequisito**: `U1-L04` (+ Examen U1)

##### Objetivo pedagógico
Crear una instancia de aplicación con `express()`, registrar manejadores para los métodos HTTP principales (`GET`, `POST`, `PUT`, `DELETE`) y devolver respuestas JSON limpias con `res.json()`, validando todo en servidor loopback efímero.

##### Contexto práctico
En `node:http` tenías que escribir manualmente `if (req.method === ...)` y serializar `JSON.stringify` en cada rama. Express organiza cada combinación de método y ruta en manejadores declarativos claros y legibles.

##### Teoría detallada
Al invocar `const app = express();`, obtienes una función compatible con `http.createServer` enriquecida con métodos de enrutamiento HTTP:
- `app.get("/ruta", handler)` — consultar recursos (seguro e idempotente).
- `app.post("/ruta", handler)` — crear recursos nuevos o disparar acciones.
- `app.put("/ruta", handler)` — reemplazar o actualizar completamente un recurso existente.
- `app.delete("/ruta", handler)` — eliminar un recurso.

Dentro de cada manejador `(req, res) => { ... }`, Express extiende `res` con **`res.json(objeto)`**, que serializa el objeto a JSON, configura automáticamente la cabecera `Content-Type: application/json; charset=utf-8` y finaliza la respuesta (`end`). Además, `app.listen(0, "127.0.0.1", callback)` devuelve el `http.Server` subyacente, sobre el cual podemos consultar `server.address().port` y ejecutar `server.close()` en `finally`.

##### Comparación / Errores comunes
- **Enviar dos respuestas en el mismo handler**: llamar a `res.json(...)` y luego olvidar `return` provoca `Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client`.
- **Usar `app.use("/ruta", ...)` esperando coincidencia exacta de método y ruta**: `app.use` coincide por prefijo y acepta todos los métodos HTTP; para rutas puntuales usa `app.get`, `app.post`, `app.put` o `app.delete`.
- **Omitir `server.close()` tras `app.listen(0, "127.0.0.1")`**: mantiene el bucle de eventos vivo indefinidamente.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Instanciación**: `const app = express()` crea la tabla de rutas vacía.
2. **Registro por verbo**: `app.get("/libros", ...)` y `app.post("/libros", ...)` añaden entradas filtradas por método + ruta.
3. **Emparejamiento (*matching*)**: al llegar `POST /libros`, Express recorre la tabla en orden hasta encontrar verbo y ruta coincidentes.
4. **Serialización JSON**: `res.json(payload)` establece `content-type`, convierte a JSON y cierra la respuesta HTTP.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u2-l1-example-1`) — Rutas `GET` y `POST` en Express 4 con `res.json()`**
Levanta una app Express mínima en `127.0.0.1:0` y verifica dos verbos distintos con `fetch`.
```javascript
const express = require("express");

async function main() {
  const app = express();

  app.get("/ping", (_req, res) => {
    res.json({ ok: true, metodo: "GET" });
  });

  app.post("/ping", (_req, res) => {
    res.status(201).json({ ok: true, metodo: "POST" });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/ping`);
    console.log(r1.status, await r1.json());
    const r2 = await fetch(`http://127.0.0.1:${port}/ping`, { method: "POST" });
    console.log(r2.status, await r2.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
200 { ok: true, metodo: 'GET' }
201 { ok: true, metodo: 'POST' }
```

**Ejemplo 2 (`exp-u2-l1-example-2`) — Verbos `PUT` y `DELETE` sobre un recurso de estado**
Demuestra los cuatro verbos principales actuando sobre un estado simple en memoria.
```javascript
const express = require("express");

async function main() {
  const app = express();
  let estado = { activo: false };

  app.get("/modo", (_req, res) => res.json(estado));
  app.put("/modo", (_req, res) => {
    estado = { activo: true };
    res.json(estado);
  });
  app.delete("/modo", (_req, res) => {
    estado = { activo: false };
    res.json({ reiniciado: true });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const put = await fetch(`http://127.0.0.1:${port}/modo`, { method: "PUT" });
    console.log("PUT:", await put.json());
    const del = await fetch(`http://127.0.0.1:${port}/modo`, { method: "DELETE" });
    console.log("DELETE:", await del.json());
    const get = await fetch(`http://127.0.0.1:${port}/modo`);
    console.log("GET:", await get.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
PUT: { activo: true }
DELETE: { reiniciado: true }
GET: { activo: false }
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u2-l1-ex1` — Ruta `GET /info` con `res.json`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Definir una ruta `GET` en Express y devolver JSON estructurado.
   - **Enunciado**: Registra `GET /info` en `app` devolviendo `{ framework: "express", version: 4 }`. Pruébala en `127.0.0.1:0` e imprime `framework` y `version`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  // Registra app.get("/info", ...)

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/info`);
    const body = await r.json();
    console.log(r.status, body.framework, body.version);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 express 4
```
   - **Validación**: `mustContain`: `["app.get(\"/info\"", "res.json(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica estado `200` y propiedades exactas.
   - **hint**: Usa `app.get("/info", (_req, res) => { res.json({ framework: "express", version: 4 }); });`.

2. **`exp-u2-l1-ex2` — Contador con `GET`, `POST` y `DELETE`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Asociar verbos HTTP distintos a una misma ruta `/contador`.
   - **Enunciado**: Sobre `/contador`, implementa `POST` (incrementa `valor` en `1` y devuelve `{ valor }`), `GET` (devuelve `{ valor }`) y `DELETE` (reinicia `valor` a `0` y devuelve `{ valor }`). Ejecuta `POST`, `POST`, `GET`, `DELETE`, `GET`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  let valor = 0;

  // Define POST, GET y DELETE en "/contador"

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const base = `http://127.0.0.1:${port}/contador`;
    await fetch(base, { method: "POST" });
    const p2 = await (await fetch(base, { method: "POST" })).json();
    const g1 = await (await fetch(base)).json();
    await fetch(base, { method: "DELETE" });
    const g2 = await (await fetch(base)).json();
    console.log(p2.valor, g1.valor, g2.valor);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
2 2 0
```
   - **Validación**: `mustContain`: `["app.post(\"/contador\"", "app.get(\"/contador\"", "app.delete(\"/contador\"", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba mutación correcta según verbo HTTP.
   - **hint**: Cada verbo tiene su propio método en `app`: `app.post`, `app.get` y `app.delete`.

3. **`exp-u2-l1-ex3` — Reparar doble respuesta (`ERR_HTTP_HEADERS_SENT`)**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Evitar el envío múltiple de respuestas usando `return` tras `res.json()`.
   - **Enunciado**: La ruta `PUT /perfil` intenta responder en modo mantenimiento y luego vuelve a llamar `res.json()`, provocando un error en Express. Corrige la ruta agregando `return` temprano para que cuando `mantenimiento === true` devuelva estado `503` y `{ error: "En mantenimiento" }`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const mantenimiento = true;

  app.put("/perfil", (_req, res) => {
    if (mantenimiento) {
      res.status(503).json({ error: "En mantenimiento" });
    }
    res.json({ actualizado: true });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/perfil`, { method: "PUT" });
    console.log(r.status, (await r.json()).error);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
503 En mantenimiento
```
   - **Validación**: `mustContain`: `["return res.status(503)", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que no se ejecute el segundo `res.json` ni aparezca `ERR_HTTP_HEADERS_SENT` en stderr.
   - **hint**: Coloca `return` delante de `res.status(503).json(...)` o justo en la línea siguiente dentro del `if`.

4. **`exp-u2-l1-ex4` — Tabla de rutas CRUD de catálogo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `GET`, `POST`, `PUT`, `DELETE` y respuesta `404` final en una mini app Express.
   - **Enunciado**: Crea una app con un arreglo `productos = ["Teclado"]`: `GET /productos` devuelve `{ total, items }`; `POST /productos` agrega `"Mouse"` y responde `201`; `PUT /productos` reemplaza el primer elemento por `"Monitor"` y responde `{ primero }`; `DELETE /productos` vacía el arreglo y responde `{ total: 0 }`. Ejecuta la secuencia `POST`, `PUT`, `GET`, `DELETE`, `GET`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  let productos = ["Teclado"];

  // Registra GET, POST, PUT y DELETE en "/productos"

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/productos`;
    const p = await fetch(url, { method: "POST" });
    await fetch(url, { method: "PUT" });
    const g1 = await (await fetch(url)).json();
    await fetch(url, { method: "DELETE" });
    const g2 = await (await fetch(url)).json();
    console.log(p.status, g1.items.join(","), g2.total);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
201 Monitor,Mouse 0
```
   - **Validación**: `mustContain`: `["app.get", "app.post", "app.put", "app.delete", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: valida estado `201` en `POST` y mutaciones en orden exacto.
   - **hint**: En `POST` usa `productos.push("Mouse")` con `res.status(201).json(...)`; en `PUT` asigna `productos[0] = "Monitor"`; en `DELETE` asigna `productos = []`.

---

#### Lección U2-L02: Parámetros de ruta (`req.params`) y parámetros de consulta (`req.query`)

- **Código**: `U2-L02`
- **Título**: Parámetros de ruta (`req.params`) y parámetros de consulta (`req.query`)
- **previousTitles**: `[]`
- **Duración estimada**: 14 min
- **xpReward**: 140
- **Prerequisito**: `U2-L01`

##### Objetivo pedagógico
Capturar segmentos dinámicos de la URL mediante `req.params`, interpretar filtros opcionales en `req.query` con tipos seguros y respetar el orden de declaración entre rutas estáticas y parametrizadas.

##### Contexto práctico
En una API REST, la identidad de un recurso viaja en la ruta (`/usuarios/42/pedidos/7`) mientras que los modificadores de búsqueda o formato viajan en la consulta (`/pedidos?estado=pendiente&limite=10`).

##### Teoría detallada
Express analiza automáticamente las rutas con segmentos prefijados por dos puntos (`:`):
- **Parámetros de ruta (`req.params`)**: en `app.get("/usuarios/:userId/libros/:bookId", ...)`, una petición a `/usuarios/9/libros/12` llena `req.params` con `{ userId: "9", bookId: "12" }`. Observa que **todos los valores llegan como `string`**, por lo que debes convertir explícitamente a número (`Number(req.params.userId)`) y validar `Number.isInteger(...)` cuando representen IDs numéricos.
- **Parámetros de consulta (`req.query`)**: en `/buscar?texto=node&pagina=2`, Express rellena `req.query` con `{ texto: "node", pagina: "2" }`. Si un parámetro se repite (`?tag=a&tag=b`), Express lo entrega como arreglo `["a", "b"]`, por lo que conviene normalizarlo antes de usarlo.

Un aspecto crítico en Express es el **orden de registro de rutas**: si defines `app.get("/productos/:id", ...)` *antes* de `app.get("/productos/destacados", ...)`, la ruta `/productos/destacados` será capturada como `id = "destacados"`. Las rutas estáticas específicas siempre deben ir **antes** de las dinámicas.

##### Comparación / Errores comunes
- **Declarar `/recurso/:id` antes de `/recurso/resumen`**: Express evalúa rutas en orden de registro y tratará `"resumen"` como un `:id`.
- **Asumir que `req.query.pagina` es un número o un `string` garantizado**: puede ser `undefined` o incluso un arreglo si el cliente repite la clave (`?pagina=1&pagina=2`).
- **Comparar `req.params.id === 42` sin convertir**: `"42" === 42` siempre es `false`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Ruta estática primero**: Express comprueba `/items/activos` antes de intentar coincidir con `/items/:id`.
2. **Captura de `params`**: para `/items/15?moneda=USD`, Express extrae `{ id: "15" }` en `req.params`.
3. **Extracción de `query`**: la cadena posterior a `?` se parsea en `req.query` como `{ moneda: "USD" }`.
4. **Normalización segura**: el handler convierte `id` con `Number()` y aplica `?? "EUR"` sobre `moneda`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u2-l2-example-1`) — Múltiples `req.params` y orden frente a rutas estáticas**
Muestra cómo una ruta estática antecede a una dinámica con dos parámetros.
```javascript
const express = require("express");

async function main() {
  const app = express();

  app.get("/tiendas/resumen", (_req, res) => {
    res.json({ tipo: "resumen-global" });
  });

  app.get("/tiendas/:tiendaId/cajas/:cajaId", (req, res) => {
    const tiendaId = Number(req.params.tiendaId);
    const cajaId = Number(req.params.cajaId);
    res.json({ tiendaId, cajaId });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/tiendas/resumen`);
    console.log(await r1.json());
    const r2 = await fetch(`http://127.0.0.1:${port}/tiendas/3/cajas/8`);
    console.log(await r2.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
{ tipo: 'resumen-global' }
{ tiendaId: 3, cajaId: 8 }
```

**Ejemplo 2 (`exp-u2-l2-example-2`) — Parámetros de consulta `req.query` con valores por defecto y listas**
Normaliza parámetros opcionales y repetidos en una consulta de búsqueda.
```javascript
const express = require("express");

async function main() {
  const app = express();

  app.get("/buscar", (req, res) => {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const limite = Math.min(Number(req.query.limite ?? 5), 20);
    const tags = Array.isArray(req.query.tag)
      ? req.query.tag
      : req.query.tag
      ? [req.query.tag]
      : [];
    res.json({ q, limite, tags });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/buscar?q=api&tag=rest&tag=node`);
    console.log(await r1.json());
    const r2 = await fetch(`http://127.0.0.1:${port}/buscar?limite=100`);
    console.log(await r2.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
{ q: 'api', limite: 5, tags: [ 'rest', 'node' ] }
{ q: '', limite: 20, tags: [] }
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u2-l2-ex1` — Extraer `:categoria` y `:codigo` en ruta**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Leer dos parámetros de `req.params` en una ruta Express.
   - **Enunciado**: Implementa `GET /catalogo/:categoria/:codigo` devolviendo `{ clave: "<categoria>-<codigo>" }` en mayúsculas. Pruébalo con `/catalogo/audio/a10`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  // Registra GET /catalogo/:categoria/:codigo

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/catalogo/audio/a10`);
    console.log((await r.json()).clave);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
AUDIO-A10
```
   - **Validación**: `mustContain`: `[":categoria", ":codigo", "req.params", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica concatenación y conversión a mayúsculas.
   - **hint**: Desestructura `const { categoria, codigo } = req.params;` y aplica `.toUpperCase()`.

2. **`exp-u2-l2-ex2` — Conversión de precios con `req.query`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `req.params` con parámetros opcionales de `req.query`.
   - **Enunciado**: Implementa `GET /productos/:id/precio` que tome un mapa base `{ "1": 100, "2": 250 }` y aplique `req.query.descuento` (porcentaje entero opcional, por defecto `0`). Devuelve `{ id: Number(id), final }`. Prueba `/productos/1/precio?descuento=20` y `/productos/2/precio`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const precios = { "1": 100, "2": 250 };

  // Implementa GET /productos/:id/precio

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/productos/1/precio?descuento=20`);
    const r2 = await fetch(`http://127.0.0.1:${port}/productos/2/precio`);
    console.log(await r1.json());
    console.log(await r2.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
{ id: 1, final: 80 }
{ id: 2, final: 250 }
```
   - **Validación**: `mustContain`: `["req.params", "req.query", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica cálculo exacto cuando `descuento` está presente o ausente.
   - **hint**: Calcula `const desc = Number(req.query.descuento ?? 0);` y `const final = precios[req.params.id] * (1 - desc / 100);`.

3. **`exp-u2-l2-ex3` — Arreglar colisión entre ruta estática y `:id`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Ordenar rutas específicas antes de rutas parametrizadas y validar ID numérico.
   - **Enunciado**: En el código siguiente, `GET /usuarios/activos` cae erróneamente en `/usuarios/:id`. Reordena las rutas para que `/usuarios/activos` responda `{ activos: 3 }` y `/usuarios/:id` responda `400` si `:id` no es un entero positivo, o `{ id }` si es válido.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();

  app.get("/usuarios/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "ID invalido" });
    }
    res.json({ id });
  });

  app.get("/usuarios/activos", (_req, res) => {
    res.json({ activos: 3 });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/usuarios/activos`);
    console.log(r1.status, await r1.json());
    const r2 = await fetch(`http://127.0.0.1:${port}/usuarios/abc`);
    console.log(r2.status, await r2.json());
    const r3 = await fetch(`http://127.0.0.1:${port}/usuarios/9`);
    console.log(r3.status, await r3.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 { activos: 3 }
400 { error: 'ID invalido' }
200 { id: 9 }
```
   - **Validación**: `mustContain`: `["/usuarios/activos", "/usuarios/:id", "Number.isInteger", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que la ruta estática esté registrada antes de la ruta dinámica.
   - **hint**: Mueve el bloque `app.get("/usuarios/activos", ...)` encima de `app.get("/usuarios/:id", ...)`.

4. **`exp-u2-l2-ex4` — Endpoint de filtrado combinado por ruta y consulta**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `:categoria` en `req.params` con múltiples filtros opcionales en `req.query` (`activo`, `min`).
   - **Enunciado**: Dado un catálogo en memoria de cursos, implementa `GET /cursos/:categoria` que filtre por `req.params.categoria` (insensible a mayúsculas). Si `req.query.activo === "true"`, filtra solo activos; si existe `req.query.min`, exige `horas >= Number(req.query.min)`. Devuelve los títulos separados por coma en `{ titulos }`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const cursos = [
    { categoria: "backend", titulo: "Node Basico", horas: 10, activo: true },
    { categoria: "backend", titulo: "Express Pro", horas: 20, activo: true },
    { categoria: "backend", titulo: "Legacy CGI", horas: 30, activo: false },
    { categoria: "datos", titulo: "SQL Inicial", horas: 12, activo: true },
  ];

  // Registra GET /cursos/:categoria

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/cursos/Backend?activo=true&min=15`);
    console.log("Filtro 1:", await r1.json());
    const r2 = await fetch(`http://127.0.0.1:${port}/cursos/datos`);
    console.log("Filtro 2:", await r2.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
Filtro 1: { titulos: [ 'Express Pro' ] }
Filtro 2: { titulos: [ 'SQL Inicial' ] }
```
   - **Validación**: `mustContain`: `["req.params.categoria", "req.query", ".filter(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el encadenamiento de filtros opcionales sin mutar el arreglo original.
   - **hint**: Empieza filtrando por `c.categoria.toLowerCase() === req.params.categoria.toLowerCase()` y aplica `if (req.query.activo === "true")` y `if (req.query.min !== undefined)`.

---

#### Lección U2-L03: Códigos de estado HTTP semánticos (`200`, `201`, `204`, `400`, `404`, `409`) y cabeceras (`req.get`, `res.set`)

- **Código**: `U2-L03`
- **Título**: Códigos de estado HTTP semánticos (`200`, `201`, `204`, `400`, `404`, `409`) y cabeceras (`req.get`, `res.set`)
- **previousTitles**: `[]`
- **Duración estimada**: 15 min
- **xpReward**: 150
- **Prerequisito**: `U2-L02`

##### Objetivo pedagógico
Seleccionar códigos de estado HTTP semánticamente correctos (`200`, `201`, `204`, `400`, `404`, `409`), leer cabeceras entrantes sin sensibilidad a mayúsculas con `req.get()` y emitir metadatos salientes con `res.set()` y `res.status().end()`.

##### Contexto práctico
Los clientes web, proxies y cachés deciden reintentar, cachear o mostrar errores basándose en el código de estado y las cabeceras HTTP (`Location`, `Cache-Control`, `X-Api-Version`), no leyendo textos libres en español dentro de un JSON con `200 OK`.

##### Teoría detallada
Cada familia de códigos HTTP comunica un contrato preciso:
- **`200 OK`**: lectura o actualización exitosa con cuerpo de respuesta.
- **`201 Created`**: nuevo recurso creado con éxito; buena práctica es incluir la cabecera `Location` apuntando a su URI.
- **`204 No Content`**: operación exitosa sin cuerpo alguno (`res.status(204).end()`, típico en `DELETE`).
- **`400 Bad Request`**: sintaxis o validación de entrada inválida por parte del cliente.
- **`404 Not Found`**: el recurso solicitado no existe.
- **`409 Conflict`**: la petición es válida sintácticamente, pero choca con el estado actual (por ejemplo, email o SKU duplicado).

Para trabajar con cabeceras en Express:
- **`req.get("X-Client-Id")`**: lee cabeceras entrantes de forma **insensible a mayúsculas/minúsculas** (equivalente a `req.headers["x-client-id"]`, pero más expresivo).
- **`res.set("Cache-Control", "no-store")`** o `res.set({ ... })`: asigna una o varias cabeceras en la respuesta antes de enviar el cuerpo.

##### Comparación / Errores comunes
- **Devolver `204 No Content` con `res.status(204).json({ ok: true })`**: por especificación HTTP, `204` prohíbe cuerpo; Express descarta el cuerpo, así que usa siempre `res.status(204).end()`.
- **Responder `200 OK` con `{ ok: false, error: "No existe" }`**: rompe integraciones estándar y cachés HTTP; cuando falta un recurso responde `404`.
- **Acceder a `req.headers["X-Token"]` con mayúsculas**: Node normaliza las claves de `req.headers` a minúsculas; usa `req.get("X-Token")` para evitar `undefined`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Inspección de cabecera**: `req.get("x-origen")` lee `"movil"` sin importar si el cliente envió `"X-Origen"`.
2. **Regla de negocio / conflicto**: si el código ya existe, el endpoint retorna `409` sin crear duplicados.
3. **Creación exitosa**: si es único, asigna `res.set("Location", "/items/2")` y responde `201` con el recurso.
4. **Borrado sin cuerpo**: `DELETE` elimina el registro y cierra la conexión con `res.status(204).end()`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u2-l3-example-1`) — `201 Created`, `Location`, `409 Conflict` y `204 No Content`**
Demuestra respuestas HTTP semánticas completas ante creación, duplicado y eliminación.
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  const codigos = new Set();

  app.post("/cupones", (req, res) => {
    const codigo = req.body?.codigo;
    if (!codigo) return res.status(400).json({ error: "Falta codigo" });
    if (codigos.has(codigo)) return res.status(409).json({ error: "Duplicado" });
    codigos.add(codigo);
    res.set("Location", `/cupones/${codigo}`);
    return res.status(201).json({ codigo });
  });

  app.delete("/cupones/:codigo", (req, res) => {
    if (!codigos.delete(req.params.codigo)) {
      return res.status(404).json({ error: "No existe" });
    }
    return res.status(204).end();
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/cupones`;
    const r1 = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ codigo: "PROMO10" }),
    });
    console.log(r1.status, r1.headers.get("location"));
    const r2 = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ codigo: "PROMO10" }),
    });
    console.log(r2.status, (await r2.json()).error);
    const r3 = await fetch(`${url}/PROMO10`, { method: "DELETE" });
    console.log(r3.status, await r3.text());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
201 /cupones/PROMO10
409 Duplicado
204 
```

**Ejemplo 2 (`exp-u2-l3-example-2`) — Lectura con `req.get()` y cabeceras salientes con `res.set()`**
Lee una cabecera personalizada independientemente de sus mayúsculas y responde metadatos de versión y caché.
```javascript
const express = require("express");

async function main() {
  const app = express();

  app.get("/sesion", (req, res) => {
    const cliente = req.get("X-Client-App") ?? "anonimo";
    res.set({
      "X-Api-Version": "1.2",
      "Cache-Control": "no-store",
    });
    res.status(200).json({ cliente });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/sesion`, {
      headers: { "x-client-app": "web-portal" },
    });
    console.log(r.headers.get("x-api-version"), r.headers.get("cache-control"), await r.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
1.2 no-store { cliente: 'web-portal' }
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u2-l3-ex1` — Respuesta `204 No Content` en `DELETE`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Emitir `204` sin cuerpo cuando existe el recurso y `404` cuando falta.
   - **Enunciado**: Dada una colección `sesiones = new Set(["s1"])`, implementa `DELETE /sesiones/:id`: si el ID existe, elimínalo y responde `204` con `.end()`; si no existe, responde `404` con `{ error: "Sesion no encontrada" }`. Prueba eliminar `"s1"` y luego `"s1"` otra vez.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const sesiones = new Set(["s1"]);

  // Implementa DELETE /sesiones/:id

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/sesiones/s1`, { method: "DELETE" });
    const r2 = await fetch(`http://127.0.0.1:${port}/sesiones/s1`, { method: "DELETE" });
    console.log(r1.status, r2.status, (await r2.json()).error);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
204 404 Sesion no encontrada
```
   - **Validación**: `mustContain`: `["res.status(204).end()", "res.status(404)", "server.close()"]` | `mustNotContain`: `["status(204).json"]` | `hiddenValidation`: comprueba el primer `204` y segundo `404`.
   - **hint**: `sesiones.delete(req.params.id)` devuelve `true` si existía y lo eliminó, o `false` si no estaba.

2. **`exp-u2-l3-ex2` — Negociar idioma con `req.get` y cabecera `Content-Language`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Leer cabeceras entrantes con `req.get()` y devolver cabeceras de respuesta con `res.set()`.
   - **Enunciado**: En `GET /saludo`, lee `req.get("Accept-Language")`. Si empieza por `"en"`, responde `Content-Language: en` y `{ texto: "Hello" }`; en otro caso responde `Content-Language: es` y `{ texto: "Hola" }`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  // Implementa GET /saludo usando req.get y res.set

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/saludo`, { headers: { "accept-language": "en-US" } });
    console.log(r1.headers.get("content-language"), (await r1.json()).texto);
    const r2 = await fetch(`http://127.0.0.1:${port}/saludo`);
    console.log(r2.headers.get("content-language"), (await r2.json()).texto);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
en Hello
es Hola
```
   - **Validación**: `mustContain`: `["req.get(", "res.set(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica lectura insensible a mayúsculas y cabecera `Content-Language`.
   - **hint**: Usa `(req.get("Accept-Language") ?? "").toLowerCase().startsWith("en")`.

3. **`exp-u2-l3-ex3` — Corregir lectura case-sensitive de cabeceras y código `409`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Sustituir accesos frágiles a `req.headers` con mayúsculas por `req.get()` y usar `409` en duplicados.
   - **Enunciado**: El endpoint `POST /etiquetas` falla al leer `"X-Autor"` desde `req.headers["X-Autor"]` (devuelve `undefined`) y responde `200` ante duplicados. Corrígelo usando `req.get("X-Autor")` (si falta, responde `400`), devuelve `409` si la etiqueta ya existe, o `201` con `{ nombre, autor }` en caso contrario.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  const usadas = new Set(["v1"]);

  app.post("/etiquetas", (req, res) => {
    const autor = req.headers["X-Autor"];
    if (!autor) return res.status(400).json({ error: "Falta X-Autor" });
    const nombre = req.body?.nombre;
    if (usadas.has(nombre)) return res.status(200).json({ error: "Ya existe" });
    usadas.add(nombre);
    return res.status(201).json({ nombre, autor });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/etiquetas`;
    const r1 = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", "X-Autor": "marta" },
      body: JSON.stringify({ nombre: "v1" }),
    });
    console.log(r1.status, (await r1.json()).error);
    const r2 = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", "X-Autor": "marta" },
      body: JSON.stringify({ nombre: "v2" }),
    });
    console.log(r2.status, await r2.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
409 Ya existe
201 { nombre: 'v2', autor: 'marta' }
```
   - **Validación**: `mustContain`: `["req.get(", "409", "server.close()"]` | `mustNotContain`: `["req.headers[\"X-Autor\"]"]` | `hiddenValidation`: verifica que `"X-Autor"` funcione en cualquier capitalización y el duplicado retorne `409`.
   - **hint**: Reemplaza `req.headers["X-Autor"]` por `req.get("X-Autor")` y cambia `res.status(200)` en el conflicto por `res.status(409)`.

4. **`exp-u2-l3-ex4` — Máquina de estados HTTP para reservas**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `400`, `404`, `409`, `201`, `200`, `204` y `Location` en un mismo recurso.
   - **Enunciado**: Implementa `/reservas` sobre un `Map`:
     - `POST /reservas`: exige `codigo` string no vacío (`400` si falta), `409` si ya existe; si es nuevo lo guarda con `{ codigo }` y responde `201` con cabecera `Location: /reservas/<codigo>`.
     - `GET /reservas/:codigo`: `404` si no existe, `200` si existe.
     - `DELETE /reservas/:codigo`: `404` si no existe, `204` sin cuerpo si existía.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  const reservas = new Map();

  // Define POST /reservas, GET /reservas/:codigo y DELETE /reservas/:codigo

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const base = `http://127.0.0.1:${port}/reservas`;
    const rBad = await fetch(base, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
    const rOk = await fetch(base, { method: "POST", headers: { "content-type": "application/json" }, body: "{\"codigo\":\"R1\"}" });
    const rDup = await fetch(base, { method: "POST", headers: { "content-type": "application/json" }, body: "{\"codigo\":\"R1\"}" });
    const rGet = await fetch(`${base}/R1`);
    const rDel = await fetch(`${base}/R1`, { method: "DELETE" });
    const rMiss = await fetch(`${base}/R1`);
    console.log(rBad.status, rOk.status, rOk.headers.get("location"), rDup.status, rGet.status, rDel.status, rMiss.status);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 201 /reservas/R1 409 200 204 404
```
   - **Validación**: `mustContain`: `["res.set(\"Location\"", "status(400)", "status(201)", "status(409)", "status(204).end()", "status(404)"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica los seis códigos HTTP y cabecera `Location`.
   - **hint**: Comprueba `typeof req.body?.codigo !== "string" || !req.body.codigo.trim()` para el `400`.

---

#### Lección U2-L04: Lectura de cuerpos JSON con `express.json()` y diseño limpio de contratos REST

- **Código**: `U2-L04`
- **Título**: Lectura de cuerpos JSON con `express.json()` y diseño limpio de contratos REST
- **previousTitles**: `[]`
- **Duración estimada**: 15 min
- **xpReward**: 150
- **Prerequisito**: `U2-L03`

##### Objetivo pedagógico
Configurar `express.json()` para poblar `req.body`, evitar la asignación masiva (*mass assignment*) filtrando explícitamente campos permitidos y diseñar contratos REST uniformes para recursos, respuestas y errores.

##### Contexto práctico
En Express 4 `req.body` es `undefined` por defecto hasta que montas `express.json()`. Además, copiar directamente `req.body` a la base de datos permite que un usuario malicioso inyecte propiedades como `rol: "admin"` o `saldo: 99999`.

##### Teoría detallada
`express.json()` es un middleware integrado que inspecciona si la cabecera `Content-Type` corresponde a `application/json`, lee el stream del cuerpo, lo parsea con `JSON.parse` y guarda el resultado en `req.body`. Si el JSON está mal formado, `express.json()` genera automáticamente un error de sintaxis (`status: 400`).

Al diseñar un contrato REST limpio:
1. **Usa sustantivos en plural para colecciones**: `/pedidos`, `/clientes/:id`, nunca verbos como `/crearPedido` o `/borrarCliente`.
2. **Lista blanca (*whitelist*) de campos**: extrae explícitamente `{ nombre, email } = req.body ?? {}` en lugar de hacer `{ ...req.body }` sobre tus entidades internas.
3. **Diferencia `PUT` (reemplazo total) de `PATCH` (actualización parcial)**: `PUT` exige la representación completa del recurso; `PATCH` solo actualiza los campos presentes y validados.
4. **Envoltura uniforme de errores**: devuelve siempre una estructura predecible como `{ error: { code, message } }` para que cualquier cliente consumidor sepa cómo leer fallos.

##### Comparación / Errores comunes
- **Olvidar `app.use(express.json())` o colocarlo después de las rutas**: `req.body` llegará como `undefined` en los manejadores registrados antes del middleware.
- **Usar `{ ...req.body }` directamente para crear registros**: vulnerabilidad de *mass assignment* que permite sobreescribir campos internos (`id`, `role`, `createdAt`).
- **Enviar `Content-Type: text/plain` con texto JSON**: `express.json()` solo parsea cuando `Content-Type` coincide con JSON, dejando `req.body` vacío (`{}`) o `undefined`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Entrada con `Content-Type: application/json`**: el middleware `express.json()` intercepta la petición antes del handler de ruta.
2. **Parseo a `req.body`**: los bytes del stream se convierten en un objeto JavaScript accesible en `req.body`.
3. **Filtrado por lista blanca**: el handler extrae únicamente `titulo` y `prioridad`, ignorando cualquier campo extra como `admin: true`.
4. **Contrato de salida uniforme**: la respuesta incluye la representación limpia del recurso creado con su `id` generado en servidor.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u2-l4-example-1`) — Prevención de *mass assignment* con lista blanca de campos**
Ignora campos no autorizados (`role`, `id`) enviados en el payload JSON.
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  let seq = 1;

  app.post("/cuentas", (req, res) => {
    const { nombre, correo } = req.body ?? {};
    if (typeof nombre !== "string" || typeof correo !== "string") {
      return res.status(400).json({ error: { code: "INVALID_INPUT", message: "Nombre y correo requeridos" } });
    }
    const cuenta = { id: seq++, nombre: nombre.trim(), correo: correo.trim(), role: "user" };
    return res.status(201).json({ data: cuenta });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/cuentas`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: 999, nombre: " Clara ", correo: "clara@dev.io", role: "admin" }),
    });
    console.log(r.status, await r.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
201 {
  data: { id: 1, nombre: 'Clara', correo: 'clara@dev.io', role: 'user' }
}
```

**Ejemplo 2 (`exp-u2-l4-example-2`) — Contrato `PATCH` parcial vs validación de campos**
Actualiza únicamente los campos permitidos enviados en el cuerpo `PATCH`, conservando los no enviados.
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  const tarea = { id: 1, titulo: "Escribir tests", completada: false };

  app.patch("/tareas/1", (req, res) => {
    const { titulo, completada } = req.body ?? {};
    if (titulo !== undefined) {
      if (typeof titulo !== "string" || !titulo.trim()) {
        return res.status(400).json({ error: { code: "BAD_TITLE", message: "Titulo invalido" } });
      }
      tarea.titulo = titulo.trim();
    }
    if (completada !== undefined) {
      if (typeof completada !== "boolean") {
        return res.status(400).json({ error: { code: "BAD_FLAG", message: "completada debe ser boolean" } });
      }
      tarea.completada = completada;
    }
    return res.status(200).json({ data: tarea });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/tareas/1`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ completada: true }),
    });
    console.log(r.status, await r.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
200 { data: { id: 1, titulo: 'Escribir tests', completada: true } }
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u2-l4-ex1` — Montar `express.json()` y validar campo obligatorio**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Configurar `express.json()` y leer propiedades de `req.body`.
   - **Enunciado**: Monta `app.use(express.json())` y crea `POST /notas` que extraiga `titulo` de `req.body`. Si `titulo` está vacío o falta, responde `400` con `{ error: "Titulo requerido" }`; si es válido, responde `201` con `{ titulo }`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  // Monta express.json() y define POST /notas

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/notas`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ titulo: "" }),
    });
    const r2 = await fetch(`http://127.0.0.1:${port}/notas`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ titulo: "Comprar cafe" }),
    });
    console.log(r1.status, (await r1.json()).error);
    console.log(r2.status, (await r2.json()).titulo);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 Titulo requerido
201 Comprar cafe
```
   - **Validación**: `mustContain`: `["app.use(express.json())", "req.body", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica ambos casos (`400` y `201`).
   - **hint**: Valida `typeof req.body?.titulo !== "string" || !req.body.titulo.trim()`.

2. **`exp-u2-l4-ex2` — Lista blanca frente a propiedades inyectadas**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Proteger campos internos (`activo`, `verificado`, `id`) frente a *mass assignment*.
   - **Enunciado**: En `POST /miembros`, el cliente intenta enviar `{ nombre: "Leo", plan: "basico", verificado: true, id: 500 }`. Acepta solo `nombre` y `plan` (validando que `plan` sea `"basico"` o `"pro"`), asigna siempre `id: 1` y `verificado: false` y devuelve `201` con el objeto creado.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  // Implementa POST /miembros con whitelist de campos

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/miembros`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: 500, nombre: "Leo", plan: "basico", verificado: true }),
    });
    console.log(r.status, await r.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
201 { id: 1, nombre: 'Leo', plan: 'basico', verificado: false }
```
   - **Validación**: `mustContain`: `["req.body", "verificado: false", "server.close()"]` | `mustNotContain`: `["...req.body"]` | `hiddenValidation`: asegura que `id` sea `1` y `verificado` sea `false` a pesar del body entrante.
   - **hint**: Construye el objeto resultado manualmente enumerando `id: 1, nombre, plan, verificado: false`.

3. **`exp-u2-l4-ex3` — Arreglar orden de montaje de `express.json()`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Comprender que los middlewares se ejecutan en orden de registro y diagnosticar `req.body === undefined`.
   - **Enunciado**: El endpoint `POST /facturas` recibe siempre `req.body === undefined` porque `express.json()` fue montado debajo de la ruta. Corrige la posición de `express.json()` y además rechaza con `400` si `monto` no es un número finito mayor a `0`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();

  app.post("/facturas", (req, res) => {
    const monto = req.body?.monto;
    if (typeof monto !== "number" || !Number.isFinite(monto) || monto <= 0) {
      return res.status(400).json({ error: "Monto invalido" });
    }
    return res.status(201).json({ total: monto });
  });

  app.use(express.json());

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/facturas`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ monto: 150 }),
    });
    const r2 = await fetch(`http://127.0.0.1:${port}/facturas`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ monto: -10 }),
    });
    console.log(r1.status, (await r1.json()).total, r2.status, (await r2.json()).error);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
201 150 400 Monto invalido
```
   - **Validación**: `mustContain`: `["app.use(express.json())", "Number.isFinite", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `express.json()` aparezca antes de `app.post("/facturas")`.
   - **hint**: Mueve `app.use(express.json());` arriba de `app.post("/facturas", ...)`.

4. **`exp-u2-l4-ex4` — Contrato REST uniforme `PUT` vs `PATCH` sobre `/articulos/:id`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Implementar reemplazo completo (`PUT`) y actualización parcial (`PATCH`) con respuestas uniformes `{ data }` / `{ error }`.
   - **Enunciado**: Mantén un artículo `{ id: 1, titulo: "Guia", publicado: false }`:
     - `PUT /articulos/1`: exige ambos campos (`titulo` string no vacío y `publicado` boolean), o devuelve `400` con `{ error: { code: "VALIDATION" } }`.
     - `PATCH /articulos/1`: permite enviar solo uno de ellos manteniendo el otro intacto.
     Prueba primero un `PUT` incompleto (`400`), luego un `PATCH` de `publicado: true` (`200`) y finalmente un `PUT` completo (`200`).
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  let articulo = { id: 1, titulo: "Guia", publicado: false };

  // Implementa PUT /articulos/1 y PATCH /articulos/1

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/articulos/1`;
    const rBad = await fetch(url, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ titulo: "Solo" }) });
    const rPatch = await fetch(url, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ publicado: true }) });
    const rPut = await fetch(url, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ titulo: "Manual", publicado: false }) });
    console.log(rBad.status, (await rBad.json()).error.code);
    console.log(rPatch.status, (await rPatch.json()).data);
    console.log(rPut.status, (await rPut.json()).data);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 VALIDATION
200 { id: 1, titulo: 'Guia', publicado: true }
200 { id: 1, titulo: 'Manual', publicado: false }
```
   - **Validación**: `mustContain`: `["app.put(\"/articulos/1\"", "app.patch(\"/articulos/1\"", "VALIDATION", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica la diferencia semántica entre reemplazo total (`PUT`) y parcial (`PATCH`).
   - **hint**: En `PUT` exige `typeof titulo === "string" && titulo.trim() && typeof publicado === "boolean"`; en `PATCH` actualiza solo las propiedades que no sean `undefined`.

---

#### Examen de la Unidad 2: Primeros pasos con Express

- **Título**: Evaluación: Primeros pasos con Express
- **Descripción**: Evalúa la construcción de rutas Express (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), el manejo seguro de `req.params` y `req.query`, el uso correcto de códigos HTTP y cabeceras, y la lectura de payloads con `express.json()`.
- **passingScore**: 70
- **xpReward**: 220
- **Prerequisito**: `U2-L04`

##### Parte 1 — Teoría (6 preguntas)

1. **`exp-u2-q1`** *(Tema: Orden de rutas en Express)*
   - **Enunciado**: Si registras `app.get("/ordenes/:id", h1)` y debajo `app.get("/ordenes/pendientes", h2)`, ¿qué ocurre al consultar `GET /ordenes/pendientes`?
   - **Opciones**:
     - `A`: Express prioriza las rutas sin parámetros y ejecuta `h2`.
     - `B`: Express ejecuta `h1` con `req.params.id === "pendientes"`.
     - `C`: Express responde `409 Conflict` al arrancar.
     - `D`: Express ejecuta ambos manejadores en paralelo.
   - **Respuesta correcta**: `B`
   - **Explicación**: Express evalúa la tabla de rutas estrictamente en el orden en que fueron registradas; las rutas estáticas deben declararse antes de las parametrizadas.

2. **`exp-u2-q2`** *(Tema: `req.params` y tipos)*
   - **Enunciado**: Ante la ruta `/clientes/:id` y una petición a `/clientes/07`, ¿qué valor y tipo tiene `req.params.id`?
   - **Opciones**:
     - `A`: El número `7`.
     - `B`: Un arreglo `["07"]`.
     - `C`: La cadena `"07"`.
     - `D`: `undefined` porque empieza por cero.
   - **Respuesta correcta**: `C`
   - **Explicación**: Todos los segmentos capturados en `req.params` llegan como cadenas de texto (`string`), por lo que deben convertirse explícitamente si se esperan números.

3. **`exp-u2-q3`** *(Tema: Código `204 No Content`)*
   - **Enunciado**: ¿Cuál es la forma correcta de responder `204 No Content` tras borrar un recurso en Express?
   - **Opciones**:
     - `A`: `res.status(204).end();`
     - `B`: `res.status(204).json({ eliminado: true });`
     - `C`: `res.send(204, "OK");`
     - `D`: `res.status(200).end();`
   - **Respuesta correcta**: `A`
   - **Explicación**: El estado `204` indica éxito sin cuerpo de respuesta; `.end()` cierra el stream limpiamente sin intentar serializar payload.

4. **`exp-u2-q4`** *(Tema: Lectura de cabeceras HTTP)*
   - **Enunciado**: Si un cliente envía la cabecera `"x-request-id": "req-99"`, ¿qué devuelve `req.get("X-Request-Id")`?
   - **Opciones**:
     - `A`: `undefined` porque no coinciden las mayúsculas.
     - `B`: Un `Buffer` binario.
     - `C`: `"req-99"`, ya que `req.get()` ignora mayúsculas y minúsculas.
     - `D`: Lanza `TypeError`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Los nombres de cabeceras HTTP son insensibles a mayúsculas/minúsculas y `req.get()` realiza la búsqueda normalizada.

5. **`exp-u2-q5`** *(Tema: Middleware `express.json()`)*
   - **Enunciado**: ¿Qué sucede si una ruta `POST /pagos` intenta leer `req.body.monto` sin haber montado `express.json()` previamente?
   - **Opciones**:
     - `A`: Express lo parsea automáticamente en modo JSON estricto.
     - `B`: `req.body` es `undefined`, provocando un `TypeError` al acceder a `.monto`.
     - `C`: `req.body` contiene un `Buffer` crudo.
     - `D`: Express responde `415 Unsupported Media Type`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Express no parsea el stream del cuerpo por defecto; necesitas montar `app.use(express.json())` antes de las rutas que consumen `req.body`.

6. **`exp-u2-q6`** *(Tema: Códigos `400` vs `409` y seguridad de payload)*
   - **Enunciado**: Un cliente envía un registro válido `{ sku: "LIB-1", precio: 25, role: "admin" }`, pero `"LIB-1"` ya existe en el catálogo. ¿Qué debes responder y qué precaución aplicar en la creación?
   - **Opciones**:
     - `A`: Responder `404` y usar `{ ...req.body }`.
     - `B`: Responder `200` con `{ error: "duplicado" }`.
     - `C`: Responder `500` y reintentar la inserción.
     - `D`: Responder `409 Conflict` ante el duplicado, y filtrar siempre los campos permitidos por lista blanca para evitar *mass assignment*.
   - **Respuesta correcta**: `D`
   - **Explicación**: El código semántico para colisión de unicidad con entrada válida es `409 Conflict`, y la lista blanca impide que campos internos como `role` sean inyectados desde `req.body`.

##### Parte 2 — Práctica (2 retos integradores)

1. **`exp-u2-p1`** — *Mini API REST de inventario con contratos semánticos*
   - **Habilidad evaluada**: Combinar `express.json()`, rutas estáticas/dinámicas, códigos `201`/`400`/`404`/`409`/`204` y `Location`.
   - **Enunciado**: Construye una app sobre `items = new Map()`:
     - `GET /items/resumen` → `200` `{ total: items.size }`
     - `POST /items` → valida `sku` (string no vacío) y `stock` (entero `>= 0`), o `400`; si `sku` existe responde `409`; si es nuevo guarda `{ sku, stock }`, fija `Location: /items/<sku>` y responde `201`.
     - `GET /items/:sku` → `200` con el ítem o `404`.
     - `DELETE /items/:sku` → `204` si existía, `404` si no.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  const items = new Map();

  // Registra /items/resumen, POST /items, GET /items/:sku y DELETE /items/:sku

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const base = `http://127.0.0.1:${port}/items`;
    const c1 = await fetch(base, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sku: "K1", stock: 4 }) });
    const cDup = await fetch(base, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sku: "K1", stock: 1 }) });
    const res = await fetch(`${base}/resumen`);
    const g1 = await fetch(`${base}/K1`);
    const d1 = await fetch(`${base}/K1`, { method: "DELETE" });
    const gMiss = await fetch(`${base}/K1`);
    console.log(c1.status, c1.headers.get("location"), cDup.status, (await res.json()).total, g1.status, d1.status, gMiss.status);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
201 /items/K1 409 1 200 204 404
```
   - **Validación**: `mustContain`: `["/items/resumen", "status(201)", "status(409)", "status(204).end()", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `/items/resumen` esté antes de `/items/:sku`.
   - **hint**: Declara `app.get("/items/resumen", ...)` antes de `app.get("/items/:sku", ...)`.

2. **`exp-u2-p2`** — *Búsqueda con `req.query`, `req.get` y respuesta controlada*
   - **Habilidad evaluada**: Integrar filtros de consulta, lectura insensible a mayúsculas de cabeceras y actualización parcial `PATCH`.
   - **Enunciado**: Dada la lista `usuarios = [{ id: 1, nombre: "Ana", activo: true }, { id: 2, nombre: "Beto", activo: false }]`:
     - `GET /usuarios`: soporta `?activo=true|false` y devuelve `{ cliente: req.get("X-App") ?? "web", total, nombres }`.
     - `PATCH /usuarios/:id`: valida `id` entero (`400` si no) y existencia (`404` si falta), actualiza `activo` si es boolean y responde `200` con el usuario.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  const usuarios = [
    { id: 1, nombre: "Ana", activo: true },
    { id: 2, nombre: "Beto", activo: false },
  ];

  // Implementa GET /usuarios y PATCH /usuarios/:id

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const base = `http://127.0.0.1:${port}/usuarios`;
    const r1 = await fetch(`${base}?activo=true`, { headers: { "x-app": "cli" } });
    console.log(await r1.json());
    const r2 = await fetch(`${base}/2`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ activo: true }),
    });
    console.log(r2.status, await r2.json());
    const r3 = await fetch(`${base}?activo=true`);
    console.log((await r3.json()).nombres.join(","));
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
{ cliente: 'cli', total: 1, nombres: [ 'Ana' ] }
200 { id: 2, nombre: 'Beto', activo: true }
Ana,Beto
```
   - **Validación**: `mustContain`: `["req.get(\"X-App\")", "req.query.activo", "app.patch(\"/usuarios/:id\"", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica filtrado booleano correcto y mutación en `PATCH`.
   - **hint**: Convierte `req.query.activo` comparando con `"true"` o `"false"` únicamente cuando `req.query.activo !== undefined`.

---

### Unidad 3: Middlewares y manejo de errores (`middlewares-y-errores`)

#### Lección U3-L01: Anatomía de un middleware `(req, res, next)`, cadena secuencial y trazabilidad de peticiones

- **Código**: `U3-L01`
- **Título**: Anatomía de un middleware `(req, res, next)`, cadena secuencial y trazabilidad de peticiones
- **previousTitles**: `[]`
- **Duración estimada**: 14 min
- **xpReward**: 160
- **Prerequisito**: `U2-L04` (+ Examen U2)

##### Objetivo pedagógico
Comprender el ciclo de ejecución de un middleware en Express `(req, res, next)`, controlar cuándo delegar al siguiente eslabón con `next()` y cuándo cortar la cadena respondiendo al cliente, e implementar trazabilidad secuencial con encabezados de petición.

##### Contexto práctico
En una aplicación real no duplicas código de logging, medición de tiempos o asignación de identificadores en cada endpoint; los middlewares forman una línea de ensamblaje por donde atraviesa toda petición HTTP antes y después de llegar a su ruta.

##### Teoría detallada
Un **middleware** en Express es una función con firma `(req, res, next)` que tiene acceso al objeto de solicitud (`req`), al objeto de respuesta (`res`) y al disparador `next` para ceder el control al siguiente middleware o ruta coincidente.

Al procesar una solicitud, cada middleware puede tomar una de tres decisiones:
1. **Ejecutar lógica y pasar el turno**: llama a `next()` para continuar la cadena en orden estricto de registro (`app.use(...)`).
2. **Finalizar el ciclo petición-respuesta**: invoca `res.status(...).json(...)` o `res.end()` sin llamar a `next()`, deteniendo la cadena.
3. **Delegar un fallo**: llama a `next(error)` (con un argumento distinto de `"route"`), saltando directamente los middlewares normales hasta el manejador de errores.

Además, puedes registrar un listener `res.on("finish", () => { ... })` al inicio de la cadena para ejecutar código de auditoría una vez que la respuesta ya salió hacia el cliente, manteniendo intacto el orden de trazabilidad.

##### Comparación / Errores comunes
- **Olvidar llamar a `next()` cuando no se envía respuesta**: el cliente queda esperando indefinidamente hasta agotar el timeout porque Express no sabe si el middleware terminó.
- **Llamar a `next()` después de `res.json()`**: provoca que la siguiente ruta intente escribir cabeceras nuevamente (`ERR_HTTP_HEADERS_SENT`).
- **Registrar `app.use(logger)` debajo de las rutas**: Express ya habrá respondido antes de alcanzar el logger, por lo que nunca se ejecutará para esas rutas.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Entrada en Middleware 1 (Traza)**: asigna `req.traza = "T1"`, registra `"-> GET /ruta"` y llama a `next()`.
2. **Entrada en Middleware 2 (Filtro)**: verifica un requisito; si falla responde `403`, si pasa llama a `next()`.
3. **Handler de ruta**: lee `req.traza` y envía `res.status(200).json(...)`.
4. **Evento `"finish"`**: al cerrarse la respuesta, el primer middleware dispara su callback de cierre con `res.statusCode`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u3-l1-example-1`) — Cadena secuencial y evento `finish` en middlewares**
Muestra el orden exacto de entrada, paso por ruta y cierre tras enviar la respuesta.
```javascript
const express = require("express");

async function main() {
  const app = express();
  const eventos = [];

  app.use((req, res, next) => {
    eventos.push(`in:${req.method}:${req.path}`);
    res.on("finish", () => {
      eventos.push(`out:${res.statusCode}`);
    });
    next();
  });

  app.use((req, _res, next) => {
    req.marca = "M1";
    eventos.push("mid:marca");
    next();
  });

  app.get("/ping", (req, res) => {
    eventos.push(`handler:${req.marca}`);
    res.json({ ok: true });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    await fetch(`http://127.0.0.1:${port}/ping`);
    console.log(eventos.join(" -> "));
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
in:GET:/ping -> mid:marca -> handler:M1 -> out:200
```

**Ejemplo 2 (`exp-u3-l1-example-2`) — Cortocircuito en middleware y retorno anticipado**
Detiene la petición antes de llegar a la ruta cuando falta una cabecera obligatoria.
```javascript
const express = require("express");

async function main() {
  const app = express();

  app.use((req, res, next) => {
    if (!req.get("X-Client")) {
      return res.status(400).json({ error: "Cabecera X-Client requerida" });
    }
    next();
  });

  app.get("/datos", (_req, res) => {
    res.json({ acceso: "concedido" });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/datos`);
    console.log(r1.status, (await r1.json()).error);
    const r2 = await fetch(`http://127.0.0.1:${port}/datos`, { headers: { "x-client": "app" } });
    console.log(r2.status, (await r2.json()).acceso);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
400 Cabecera X-Client requerida
200 concedido
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u3-l1-ex1` — Middleware de bitácora ordenado**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir un middleware global `(req, res, next)` que registre peticiones y llame a `next()`.
   - **Enunciado**: Registra un middleware que agregue `"<METODO> <RUTA>"` a un arreglo `bitacora` y ceda el control con `next()`. Agrega una ruta `GET /estado` que devuelva `{ bitacora }`. Ejecuta `GET /estado` e imprime la primera entrada.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const bitacora = [];

  // Registra el middleware global y luego GET /estado

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/estado`);
    console.log((await r.json()).bitacora.join(","));
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
GET /estado
```
   - **Validación**: `mustContain`: `["app.use(", "next()", "app.get(\"/estado\"", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba que el middleware corra antes del handler.
   - **hint**: En `app.use((req, _res, next) => { bitacora.push(\`${req.method} ${req.path}\`); next(); });`, asegúrate de ubicarlo antes de `app.get`.

2. **`exp-u3-l1-ex2` — Trazabilidad con contador secuencial y cabecera `X-Trace-Id`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Enriquecer tanto `req` como las cabeceras de `res` dentro de un middleware compartido.
   - **Enunciado**: Crea un middleware que incremente un contador `seq` desde `1`, asigne `req.traceId = "trace-" + seq`, configure la cabecera de respuesta `X-Trace-Id` con ese valor y llame a `next()`. En `GET /saludo`, devuelve `{ traceId: req.traceId }`. Realiza dos peticiones consecutivas.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  let seq = 0;

  // Define middleware de trazabilidad y GET /saludo

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    for (let i = 0; i < 2; i++) {
      const r = await fetch(`http://127.0.0.1:${port}/saludo`);
      console.log(r.headers.get("x-trace-id"), (await r.json()).traceId);
    }
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
trace-1 trace-1
trace-2 trace-2
```
   - **Validación**: `mustContain`: `["res.set(\"X-Trace-Id\"", "req.traceId", "next()", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica incremento determinista de `trace-1` a `trace-2`.
   - **hint**: Incrementa `seq += 1` dentro del callback de `app.use`, guarda `req.traceId = \`trace-${seq}\``, llama `res.set("X-Trace-Id", req.traceId)` y luego `next()`.

3. **`exp-u3-l1-ex3` — Reparar cadena bloqueada y doble llamada a `next()`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un middleware que olvida `next()` en una rama y otro que llama a `next()` después de responder.
   - **Enunciado**: El código siguiente se queda bloqueado si `req.get("X-Modo") === "rapido"` (falta `next()`) y lanza advertencia si `req.query.cortar === "1"` (llama `next()` tras `res.status(400).json(...)`). Corrige ambos fallos manteniendo `return` al responder `400`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const pasos = [];

  app.use((req, _res, next) => {
    pasos.push("m1");
    if (req.get("X-Modo") === "rapido") {
      pasos.push("rapido");
      // Falta next()
      return;
    }
    next();
  });

  app.use((req, res, next) => {
    pasos.push("m2");
    if (req.query.cortar === "1") {
      res.status(400).json({ error: "Cortado" });
    }
    next();
  });

  app.get("/test", (_req, res) => {
    pasos.push("fin");
    res.json({ ok: true });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/test`, { headers: { "x-modo": "rapido" } });
    console.log("R1:", r1.status, pasos.join(","));
    pasos.length = 0;
    const r2 = await fetch(`http://127.0.0.1:${port}/test?cortar=1`);
    console.log("R2:", r2.status, pasos.join(","));
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
R1: 200 m1,rapido,m2,fin
R2: 400 m1,m2
```
   - **Validación**: `mustContain`: `["return next()", "return res.status(400)", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma que `R2` no ejecuta `fin` ni genera error de cabeceras enviadas.
   - **hint**: Cambia el `return;` tras `pasos.push("rapido")` por `return next();` y añade `return` delante de `res.status(400).json(...)`.

4. **`exp-u3-l1-ex4` — Pipeline de trazabilidad y captura de rutas no encontradas (`404`)**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar middleware de inicio (`finish`), rutas activas y middleware final de `404` al final de la cadena.
   - **Enunciado**: Monta un middleware inicial que registre `"<METODO> <PATH> -> <STATUS>"` al evento `res.on("finish")`, una ruta `GET /activo` (`200`), y un middleware al final (después de todas las rutas) que capture rutas desconocidas devolviendo `404` con `{ error: "Ruta no encontrada" }`. Ejecuta `GET /activo` y `GET /fantasma` e imprime las trazas recogidas.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const trazas = [];

  // 1. Middleware inicial con res.on("finish")
  // 2. Ruta GET /activo
  // 3. Middleware final 404

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    await fetch(`http://127.0.0.1:${port}/activo`);
    const r404 = await fetch(`http://127.0.0.1:${port}/fantasma`);
    console.log((await r404.json()).error);
    console.log(trazas.join(" | "));
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
Ruta no encontrada
GET /activo -> 200 | GET /fantasma -> 404
```
   - **Validación**: `mustContain`: `["res.on(\"finish\"", "status(404)", "next()", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el middleware `404` esté al final de las rutas y dispare el evento `finish`.
   - **hint**: El middleware `404` va después de `app.get("/activo", ...)` con firma `(_req, res) => res.status(404).json({ error: "Ruta no encontrada" })`.

---

#### Lección U3-L02: Middlewares selectivos por ruta, validación previa y compartición de contexto con `res.locals`

- **Código**: `U3-L02`
- **Título**: Middlewares selectivos por ruta, validación previa y compartición de contexto con `res.locals`
- **previousTitles**: `[]`
- **Duración estimada**: 15 min
- **xpReward**: 160
- **Prerequisito**: `U3-L01`

##### Objetivo pedagógico
Aplicar middlewares únicamente a prefijos o rutas específicas (`app.use("/admin", ...)` y cadenas `app.get(ruta, mw1, mw2, handler)`), reutilizar validadores previos y pasar datos tipados de forma segura entre eslabones mediante `res.locals`.

##### Contexto práctico
No todas las rutas requieren autenticación o validación de cuerpo: las rutas públicas como `/salud` deben permanecer ligeras, mientras que `/admin/*` o `POST /ordenes` exigen verificaciones previas reutilizables y compartición limpia de contexto.

##### Teoría detallada
Express permite aplicar middlewares con tres niveles de granularidad:
1. **Global**: `app.use(mw)` se ejecuta para todas las peticiones.
2. **Por prefijo de ruta**: `app.use("/interno", soloInternos)` solo intercepta rutas que comiencen por `/interno` (como `/interno/metricas`).
3. **Por endpoint específico**: puedes pasar múltiples funciones en una ruta, como `app.post("/pagos", validarClave, validarMonto, crearPago)`. Express las ejecuta en orden siempre que cada una invoque `next()`.

Para compartir datos derivados durante el ciclo de **una única petición** (como el usuario autenticado, permisos o un payload normalizado), Express proporciona **`res.locals`**: un objeto nuevo y aislado creado por cada respuesta HTTP. A diferencia de variables globales del módulo (que mezclarían peticiones concurrentes) o propiedades ad-hoc en `req`, `res.locals` es la convención oficial de Express para transportar estado por petición sin colisiones.

##### Comparación / Errores comunes
- **Guardar datos de la petición en una variable global del módulo (`let usuarioActual`)**: cuando dos peticiones concurrentes se intercalan en un `await`, una sobrescribe los datos de la otra. Usa siempre `res.locals`.
- **Escribir `app.use("/admin", ...)` creyendo que solo protege `GET /admin`**: protege *todo* método y subruta bajo `/admin` (`/admin/users`, `POST /admin/config`), lo cual suele ser deseado, pero puede sorprender si querías excluir `/admin/login`.
- **Olvidar `return` en un middleware validador selectivo**: si el validador llama a `res.status(400).json(...)` sin `return` y continúa al `next()`, el controlador final igualmente se ejecutará.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Filtro por prefijo**: `GET /publico` omite `app.use("/privado", ...)` y responde directo.
2. **Cadena por endpoint**: `POST /envios` ejecuta primero `exigirApiKey`, luego `normalizarEnvio` y finalmente el handler.
3. **Almacenamiento aislado en `res.locals`**: `exigirApiKey` guarda `res.locals.tenant = "acme"` exclusivo para esa petición.
4. **Consumo en el handler**: la función final lee `res.locals.tenant` con garantías de aislamiento entre solicitudes.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u3-l2-example-1`) — Middleware por prefijo y `res.locals`**
Aplica verificación de clave solo bajo `/privado`, guardando el identificador resuelto en `res.locals`.
```javascript
const express = require("express");

async function main() {
  const app = express();

  function guardiaApiKey(req, res, next) {
    const clave = req.get("X-Api-Key");
    if (clave !== "secreto-1") {
      return res.status(401).json({ error: "No autorizado" });
    }
    res.locals.origen = "partner-verificado";
    next();
  }

  app.get("/publico", (_req, res) => res.json({ acceso: "libre" }));
  app.use("/privado", guardiaApiKey);
  app.get("/privado/reporte", (_req, res) => {
    res.json({ origen: res.locals.origen });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rPub = await fetch(`http://127.0.0.1:${port}/publico`);
    const rNo = await fetch(`http://127.0.0.1:${port}/privado/reporte`);
    const rSi = await fetch(`http://127.0.0.1:${port}/privado/reporte`, { headers: { "x-api-key": "secreto-1" } });
    console.log(rPub.status, (await rPub.json()).acceso);
    console.log(rNo.status, (await rNo.json()).error);
    console.log(rSi.status, (await rSi.json()).origen);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
200 libre
401 No autorizado
200 partner-verificado
```

**Ejemplo 2 (`exp-u3-l2-example-2`) — Fábrica de middlewares validadores por endpoint**
Crea una función generadora de middlewares `exigirCampos(lista)` reutilizable en distintas rutas.
```javascript
const express = require("express");

function exigirCampos(campos) {
  return (req, res, next) => {
    const body = req.body ?? {};
    const faltantes = campos.filter((c) => body[c] === undefined || body[c] === "");
    if (faltantes.length > 0) {
      return res.status(400).json({ error: `Faltan: ${faltantes.join(",")}` });
    }
    res.locals.payload = body;
    next();
  };
}

async function main() {
  const app = express();
  app.use(express.json());

  app.post("/clientes", exigirCampos(["nombre", "pais"]), (_req, res) => {
    const { nombre, pais } = res.locals.payload;
    res.status(201).json({ cliente: `${nombre} (${pais})` });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/clientes`;
    const r1 = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ nombre: "Sofia" }) });
    const r2 = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ nombre: "Sofia", pais: "CL" }) });
    console.log(r1.status, (await r1.json()).error);
    console.log(r2.status, (await r2.json()).cliente);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
400 Faltan: pais
201 Sofia (CL)
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u3-l2-ex1` — Guardia selectivo sobre `/admin`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Montar un middleware en un prefijo de ruta con `app.use("/admin", ...)`.
   - **Enunciado**: Protege únicamente las rutas bajo `/admin` exigiendo la cabecera `X-Admin-Pin === "9090"`; si no coincide, responde `403` con `{ error: "Acceso denegado" }`. Deja `GET /salud` abierta (`200`).
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();

  app.get("/salud", (_req, res) => res.json({ ok: true }));
  // Protege "/admin" y define GET /admin/panel

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/salud`);
    const r2 = await fetch(`http://127.0.0.1:${port}/admin/panel`);
    const r3 = await fetch(`http://127.0.0.1:${port}/admin/panel`, { headers: { "x-admin-pin": "9090" } });
    console.log(r1.status, r2.status, r3.status, (await r3.json()).panel);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 403 200 activo
```
   - **Validación**: `mustContain`: `["app.use(\"/admin\"", "403", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `/salud` siga libre y `/admin/panel` devuelva `{ panel: "activo" }` con PIN correcto.
   - **hint**: Registra `app.use("/admin", (req, res, next) => { ... })` antes de `app.get("/admin/panel", (_req, res) => res.json({ panel: "activo" }))`.

2. **`exp-u3-l2-ex2` — Normalizar parámetro `:id` en middleware de ruta con `res.locals`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Encadenar `(req, res, next)` directamente en un endpoint y guardar valores validados en `res.locals`.
   - **Enunciado**: Escribe un middleware `validarIdPositivo` que convierta `req.params.id` a número; si no es entero `> 0`, devuelve `400` `{ error: "Id invalido" }`, y si es válido guarda `res.locals.id = id` y llama a `next()`. Úsalo en `GET /pedidos/:id` para responder `{ pedidoId: res.locals.id }`.
   - **initialCode**:
```javascript
const express = require("express");

function validarIdPositivo(req, res, next) {
  // Valida req.params.id y guarda res.locals.id
}

async function main() {
  const app = express();
  app.get("/pedidos/:id", validarIdPositivo, (_req, res) => {
    res.json({ pedidoId: res.locals.id });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rBad = await fetch(`http://127.0.0.1:${port}/pedidos/0`);
    const rOk = await fetch(`http://127.0.0.1:${port}/pedidos/42`);
    console.log(rBad.status, (await rBad.json()).error);
    console.log(rOk.status, (await rOk.json()).pedidoId);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 Id invalido
200 42
```
   - **Validación**: `mustContain`: `["res.locals.id", "Number.isInteger", "next()", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba rechazo de `0` y aceptación de `42`.
   - **hint**: Haz `const id = Number(req.params.id); if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: "Id invalido" });`.

3. **`exp-u3-l2-ex3` — Corregir fuga de estado entre peticiones usando `res.locals`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Eliminar estado compartido mutable de módulo reemplazándolo por `res.locals` aislado por solicitud.
   - **Enunciado**: El middleware siguiente usa una variable compartida `usuarioGlobal` y al intercalar dos peticiones asíncronas concurrentes (`Promise.all`), la segunda petición sobrescribe a la primera antes de responder. Migra ese dato a `res.locals.usuario` para que cada petición concurrente responda su propio usuario.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  let usuarioGlobal = "";

  app.use((req, _res, next) => {
    usuarioGlobal = req.get("X-User") ?? "anon";
    next();
  });

  app.get("/yo", async (_req, res) => {
    await new Promise((r) => setTimeout(r, 15));
    res.json({ usuario: usuarioGlobal });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const [r1, r2] = await Promise.all([
      fetch(`http://127.0.0.1:${port}/yo`, { headers: { "x-user": "ana" } }).then((r) => r.json()),
      fetch(`http://127.0.0.1:${port}/yo`, { headers: { "x-user": "luis" } }).then((r) => r.json()),
    ]);
    console.log(r1.usuario, r2.usuario);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
ana luis
```
   - **Validación**: `mustContain`: `["res.locals.usuario", "server.close()"]` | `mustNotContain`: `["usuarioGlobal"]` | `hiddenValidation`: verifica aislamiento bajo `Promise.all` concurrente.
   - **hint**: Elimina `let usuarioGlobal`, asigna `res.locals.usuario = req.get("X-User") ?? "anon";` y lee `res.locals.usuario` dentro de `/yo`.

4. **`exp-u3-l2-ex4` — Fábrica de middleware de permisos por rol con `res.locals`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Componer dos middlewares en secuencia (`autenticar` + `exigirRol(rol)`) comunicados vía `res.locals`.
   - **Enunciado**: Implementa `autenticar` (lee `X-Role`, exige que exista o responde `401`, y guarda `res.locals.rol`) y `exigirRol(rolPermitido)` (si `res.locals.rol !== rolPermitido`, responde `403`). Úsalos en `POST /config` exigiendo rol `"admin"`. Prueba sin cabecera (`401`), con `"editor"` (`403`) y con `"admin"` (`200`).
   - **initialCode**:
```javascript
const express = require("express");

// Define autenticar y exigirRol(rolPermitido)

async function main() {
  const app = express();
  app.post("/config", autenticar, exigirRol("admin"), (_req, res) => {
    res.json({ guardadoPor: res.locals.rol });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/config`;
    const r1 = await fetch(url, { method: "POST" });
    const r2 = await fetch(url, { method: "POST", headers: { "x-role": "editor" } });
    const r3 = await fetch(url, { method: "POST", headers: { "x-role": "admin" } });
    console.log(r1.status, r2.status, r3.status, (await r3.json()).guardadoPor);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
401 403 200 admin
```
   - **Validación**: `mustContain`: `["res.locals.rol", "status(401)", "status(403)", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica composición de ambos middlewares y códigos exactos `401`, `403`, `200`.
   - **hint**: `exigirRol` debe devolver una función `(req, res, next) => { ... }` que compare `res.locals.rol !== rolPermitido`.

---

#### Lección U3-L03: Manejador centralizado de errores `(err, req, res, next)` y errores HTTP personalizados en handlers `async`

- **Código**: `U3-L03`
- **Título**: Manejador centralizado de errores `(err, req, res, next)` y errores HTTP personalizados en handlers `async`
- **previousTitles**: `[]`
- **Duración estimada**: 16 min
- **xpReward**: 180
- **Prerequisito**: `U3-L02`

##### Objetivo pedagógico
Centralizar la transformación de excepciones en respuestas HTTP limpias usando un middleware de error de cuatro parámetros `(err, req, res, next)`, modelar errores de dominio con `AppError` y propagar rechazos `async` de forma segura en Express 4.

##### Contexto práctico
En Express 4, una promesa rechazada dentro de una ruta `async` **no** llega automáticamente al manejador de errores. Sin un envoltorio `asyncHandler` y un manejador centralizado, las rutas duplican bloques `try/catch` o dejan colgadas las peticiones ante errores inesperados.

##### Teoría detallada
Express reconoce un **middleware de manejo de errores** únicamente cuando la función declara exactamente **cuatro parámetros**: `(err, req, res, next)`. Debe montarse **al final** de todas las rutas y middlewares normales. Cuando cualquier ruta o middleware invoca `next(err)`, Express salta todos los middlewares de 3 parámetros hasta alcanzar el manejador de 4 parámetros.

Para distinguir errores operacionales esperados (como `404` o `409`) de fallos imprevistos (`500`), se crea una subclase de `Error`:
```javascript
class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}
```
Un detalle fundamental de **Express 4**: si declaras `app.get("/ruta", async (req, res, next) => { throw new AppError(...); })`, Express 4 ignora la promesa devuelta y se produce un *UnhandledPromiseRejection*. La solución idiomática es envolver cada handler asíncrono con un helper **`asyncHandler`**:
```javascript
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
```
Así cualquier `throw` dentro de un handler `async` se redirige automáticamente a `next(err)` y termina en el manejador centralizado.

##### Comparación / Errores comunes
- **Escribir `(err, req, res)` con 3 parámetros**: Express lo trata como un middleware normal, donde el primer argumento será `req` en lugar del error, y nunca atrapará `next(err)`.
- **Montar el middleware de errores *antes* de las rutas**: Express solo invoca los manejadores de error registrados *después* de la ruta donde ocurrió `next(err)`.
- **Olvidar `asyncHandler` o `try/catch` en rutas `async` en Express 4**: la promesa rechazada no llama a `next(err)` y la petición queda colgada.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Excepción en handler `async`**: la ruta lanza `new AppError(404, "NOT_FOUND", "Item no existe")`.
2. **Captura por `asyncHandler`**: `.catch(next)` intercepta el rechazo de la promesa y llama `next(err)`.
3. **Salto en la cadena**: Express omite middlewares intermedios de 3 argumentos buscando la firma `(err, req, res, next)`.
4. **Respuesta uniforme**: el manejador centralizado inspecciona `err instanceof AppError` y responde `res.status(err.status).json({ error: { code: err.code, message: err.message } })`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u3-l3-example-1`) — `AppError`, `asyncHandler` y manejador centralizado `(err, req, res, next)`**
Centraliza errores operacionales (`404`) y fallos inesperados (`500`) desde rutas `async` en Express 4.
```javascript
const express = require("express");

class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

async function main() {
  const app = express();

  app.get("/usuarios/:id", asyncHandler(async (req, res) => {
    if (req.params.id === "0") {
      throw new AppError(404, "USER_NOT_FOUND", "Usuario inexistente");
    }
    if (req.params.id === "boom") {
      throw new Error("Fallo interno de conexion");
    }
    res.json({ id: req.params.id });
  }));

  app.use((err, _req, res, _next) => {
    if (err instanceof AppError) {
      return res.status(err.status).json({ error: { code: err.code, message: err.message } });
    }
    return res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Error interno" } });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    for (const id of ["7", "0", "boom"]) {
      const r = await fetch(`http://127.0.0.1:${port}/usuarios/${id}`);
      console.log(r.status, await r.json());
    }
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
200 { id: '7' }
404 { error: { code: 'USER_NOT_FOUND', message: 'Usuario inexistente' } }
500 { error: { code: 'INTERNAL_ERROR', message: 'Error interno' } }
```

**Ejemplo 2 (`exp-u3-l3-example-2`) — Manejo de JSON malformado proveniente de `express.json()`**
Intercepta el `SyntaxError` emitido por `express.json()` dentro del manejador centralizado de errores.
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());

  app.post("/datos", (req, res) => {
    res.status(201).json({ ok: true, dato: req.body.dato });
  });

  app.use((err, _req, res, _next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
      return res.status(400).json({ error: "JSON mal formado" });
    }
    return res.status(500).json({ error: "Fallo inesperado" });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/datos`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{invalido",
    });
    console.log(r.status, (await r.json()).error);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
400 JSON mal formado
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u3-l3-ex1` — Manejador de errores de cuatro parámetros**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Declarar `(err, req, res, next)` al final de la app y recibir errores enviados con `next(err)`.
   - **Enunciado**: Registra una ruta `GET /fallo` que invoque `next(new Error("Recurso bloqueado"))` y un manejador de errores `(err, _req, res, _next)` que responda `500` con `{ error: err.message }`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();

  app.get("/fallo", (_req, _res, next) => {
    next(new Error("Recurso bloqueado"));
  });

  // Registra el middleware de error con 4 parámetros

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/fallo`);
    console.log(r.status, (await r.json()).error);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
500 Recurso bloqueado
```
   - **Validación**: `mustContain`: `["app.use((err,", "res.status(500)", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el manejador tenga exactamente 4 argumentos.
   - **hint**: La firma exacta debe tener 4 parámetros: `app.use((err, _req, res, _next) => { ... });`.

2. **`exp-u3-l3-ex2` — Clase `AppError` con códigos HTTP personalizados**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Crear una clase `AppError` que extienda `Error` con `status` y usarla en el manejador central.
   - **Enunciado**: Define `class AppError extends Error` con `(status, message)`. En `GET /cuentas/:id`, si `req.params.id === "99"` llama `next(new AppError(404, "Cuenta no encontrada"))`; en el manejador central usa `err.status ?? 500`.
   - **initialCode**:
```javascript
const express = require("express");

// Define class AppError extends Error

async function main() {
  const app = express();

  app.get("/cuentas/:id", (req, res, next) => {
    if (req.params.id === "99") {
      return next(new AppError(404, "Cuenta no encontrada"));
    }
    res.json({ id: req.params.id });
  });

  app.use((err, _req, res, _next) => {
    const status = err instanceof AppError ? err.status : 500;
    res.status(status).json({ error: err.message });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/cuentas/99`);
    console.log(r.status, (await r.json()).error);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
404 Cuenta no encontrada
```
   - **Validación**: `mustContain`: `["class AppError extends Error", "super(message)", "this.status", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica herencia de `Error` (`err instanceof AppError`).
   - **hint**: Dentro de `constructor(status, message)` llama `super(message);` antes de asignar `this.status = status;`.

3. **`exp-u3-l3-ex3` — Reparar manejador mal ubicado y handler `async` sin `asyncHandler`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar dos errores clásicos en Express 4: manejador montado antes de las rutas y handler `async` sin `.catch(next)`.
   - **Enunciado**: El código siguiente tiene dos bugs: (1) el middleware de errores fue colocado arriba de la ruta `GET /tarea` y nunca captura el error, y (2) la ruta `async` lanza un error sin `asyncHandler`. Corrígelo envolviendo el handler con `asyncHandler` y moviendo el middleware de error al final.
   - **initialCode**:
```javascript
const express = require("express");

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

async function main() {
  const app = express();

  app.use((err, _req, res, _next) => {
    res.status(err.status ?? 500).json({ error: err.message });
  });

  app.get("/tarea", async (_req, _res) => {
    await Promise.resolve();
    const err = new Error("Archivo corrupto");
    err.status = 422;
    throw err;
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/tarea`);
    console.log(r.status, (await r.json()).error);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
422 Archivo corrupto
```
   - **Validación**: `mustContain`: `["asyncHandler(", "app.use((err,", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma captura del error `async` con estado `422`.
   - **hint**: Envuelve la función de `app.get("/tarea", asyncHandler(async ...))` y mueve `app.use((err, _req, res, _next) => ...)` debajo de todas las rutas.

4. **`exp-u3-l3-ex4` — Flujo completo: `404` como `AppError` + `asyncHandler` + formateador central**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar rutas asíncronas, middleware `404` que delega a `next(new AppError(...))` y manejador único de salida JSON.
   - **Enunciado**: Implementa una mini API con:
     - `GET /libros/:id` usando `asyncHandler`: devuelve `{ id: 1, titulo: "Express 4" }` si `id === "1"`, o lanza `AppError(404, "BOOK_NOT_FOUND", "Libro no existe")`.
     - Middleware final para rutas desconocidas que llame `next(new AppError(404, "ROUTE_NOT_FOUND", "Ruta desconocida"))`.
     - Manejador central `(err, _req, res, _next)` que devuelva `{ error: { code, message } }`.
   - **initialCode**:
```javascript
const express = require("express");

class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

async function main() {
  const app = express();

  // Implementa GET /libros/:id, middleware 404 y manejador central de errores

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rOk = await fetch(`http://127.0.0.1:${port}/libros/1`);
    const rMiss = await fetch(`http://127.0.0.1:${port}/libros/9`);
    const rRoute = await fetch(`http://127.0.0.1:${port}/nada`);
    console.log(rOk.status, (await rOk.json()).titulo);
    console.log(rMiss.status, (await rMiss.json()).error.code);
    console.log(rRoute.status, (await rRoute.json()).error.code);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 Express 4
404 BOOK_NOT_FOUND
404 ROUTE_NOT_FOUND
```
   - **Validación**: `mustContain`: `["asyncHandler(", "BOOK_NOT_FOUND", "ROUTE_NOT_FOUND", "app.use((err,", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que tanto `BOOK_NOT_FOUND` como `ROUTE_NOT_FOUND` pasen por el manejador único de errores.
   - **hint**: El middleware `404` tiene firma `(_req, _res, next) => next(new AppError(404, "ROUTE_NOT_FOUND", "Ruta desconocida"))` y va justo encima de `app.use((err, ...))`.

---

#### Examen de la Unidad 3: Middlewares y manejo de errores

- **Título**: Evaluación: Middlewares y manejo de errores
- **Descripción**: Evalúa la construcción de cadenas de middlewares `(req, res, next)`, el aislamiento de contexto por petición en `res.locals`, la aplicación selectiva por ruta y el manejo centralizado de errores síncronos y `async` en Express 4.
- **passingScore**: 70
- **xpReward**: 240
- **Prerequisito**: `U3-L03`

##### Parte 1 — Teoría (5 preguntas)

1. **`exp-u3-q1`** *(Tema: Firma del middleware de errores)*
   - **Enunciado**: ¿Qué diferencia a un manejador de errores de Express de un middleware normal?
   - **Opciones**:
     - `A`: El nombre de la función debe ser `errorHandler`.
     - `B`: Debe declararse con `app.error(...)`.
     - `C`: Debe aceptar exactamente cuatro parámetros `(err, req, res, next)`.
     - `D`: Debe retornar una promesa rechazada.
   - **Respuesta correcta**: `C`
   - **Explicación**: Express inspecciona `fn.length` (la aridad de la función): solo las funciones con 4 parámetros reciben errores propagados vía `next(err)`.

2. **`exp-u3-q2`** *(Tema: Aislamiento de estado con `res.locals`)*
   - **Enunciado**: ¿Por qué conviene guardar el usuario autenticado en `res.locals.user` en lugar de una variable global `let currentUser` en el módulo?
   - **Opciones**:
     - `A`: Porque `res.locals` cifra automáticamente los campos sensibles.
     - `B`: Porque `res.locals` pertenece a una única respuesta HTTP y evita que peticiones concurrentes se sobrescriban entre sí.
     - `C`: Porque Express borra todas las variables globales en cada ruta.
     - `D`: Porque `res.locals` persiste en disco entre reinicios del servidor.
   - **Respuesta correcta**: `B`
   - **Explicación**: Cada petición crea su propio objeto `res` con su propio `res.locals`, eliminando condiciones de carrera entre solicitudes concurrentes.

3. **`exp-u3-q3`** *(Tema: Errores en handlers `async` en Express 4)*
   - **Enunciado**: En Express 4, si una ruta `app.get("/x", async (req, res) => { throw new Error("fallo"); })` lanza un error sin `try/catch` ni `asyncHandler`, ¿qué sucede?
   - **Opciones**:
     - `A`: Express 4 captura la promesa rechazada y la envía automáticamente al middleware de 4 parámetros.
     - `B`: Express responde `400 Bad Request` automáticamente.
     - `C`: La promesa rechazada no llama a `next(err)`, causando un rechazo no manejado y dejando la petición sin respuesta.
     - `D`: Express convierte el error en `204 No Content`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Express 4 no captura promesas devueltas por handlers `async`; necesitas envolverlas con `asyncHandler` o usar `try/catch` llamando `next(err)`.

4. **`exp-u3-q4`** *(Tema: Orden de middlewares y evento `finish`)*
   - **Enunciado**: ¿Dónde debe montarse el manejador de errores `(err, req, res, next)` dentro de la configuración de `app`?
   - **Opciones**:
     - `A`: Antes de `express.json()`.
     - `B`: Justo encima de las rutas protegidas.
     - `C`: Dentro de cada ruta usando `app.get(..., errorMw)`.
     - `D`: Al final, después de todas las rutas y del middleware `404`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Express solo invoca los manejadores de error registrados después de la ruta o middleware que llamó a `next(err)`.

5. **`exp-u3-q5`** *(Tema: Cortocircuito en cadena de middlewares)*
   - **Enunciado**: Un middleware de validación responde `res.status(400).json({ error: "dato invalido" })` pero olvida el `return` y ejecuta `next()` en la línea siguiente. ¿Cuál es el resultado?
   - **Opciones**:
     - `A`: Continúa a la siguiente ruta y provoca `ERR_HTTP_HEADERS_SENT` al intentar responder por segunda vez.
     - `B`: Express ignora el `next()` automáticamente.
     - `C`: El cliente recibe los dos cuerpos JSON concatenados.
     - `D`: Express convierte el `400` en `200`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Una vez enviadas las cabeceras y cerrado el cuerpo con `res.json()`, ejecutar otro handler que intente responder lanzará `ERR_HTTP_HEADERS_SENT`.

##### Parte 2 — Práctica (2 retos integradores)

1. **`exp-u3-p1`** — *Cadena de trazabilidad, autenticación en `res.locals` y `404` unificado*
   - **Habilidad evaluada**: Combinar middleware global de auditoría, middleware selectivo con `res.locals`, `404` y error handler centralizado.
   - **Enunciado**: Implementa una app con:
     - Middleware inicial que asigne `res.locals.reqId = "R-" + (++seq)` y añada cabecera `X-Req-Id`.
     - Middleware selectivo para `/seguro` que exija `X-Token === "ok"` (si falla, llama `next(new AppError(401, "NO_AUTH", "Token invalido"))`) y guarde `res.locals.actor = "operador"`.
     - `GET /seguro/estado` → `200` `{ reqId: res.locals.reqId, actor: res.locals.actor }`.
     - Manejador de errores central `(err, _req, res, _next)` que devuelva `{ error: err.code ?? "ERR", reqId: res.locals.reqId }`.
   - **initialCode**:
```javascript
const express = require("express");

class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function main() {
  const app = express();
  let seq = 0;

  // Configura middleware global de reqId, guardia /seguro, GET /seguro/estado y error handler

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/seguro/estado`);
    console.log(r1.status, r1.headers.get("x-req-id"), await r1.json());
    const r2 = await fetch(`http://127.0.0.1:${port}/seguro/estado`, { headers: { "x-token": "ok" } });
    console.log(r2.status, r2.headers.get("x-req-id"), await r2.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
401 R-1 { error: 'NO_AUTH', reqId: 'R-1' }
200 R-2 { reqId: 'R-2', actor: 'operador' }
```
   - **Validación**: `mustContain`: `["res.locals.reqId", "res.locals.actor", "app.use(\"/seguro\"", "app.use((err,", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica propagación de `reqId` incluso en respuestas de error `401`.
   - **hint**: Si el middleware de `reqId` va primero, `res.locals.reqId` ya existe cuando el manejador de errores recibe `err`.

2. **`exp-u3-p2`** — *Envoltorio `asyncHandler` y manejo de errores operacionales vs inesperados*
   - **Habilidad evaluada**: Envolver rutas `async` en Express 4 y diferenciar errores conocidos de fallos internos `500`.
   - **Enunciado**: Implementa `POST /transferencias` con `express.json()` y `asyncHandler`:
     - Si `monto <= 0` o no es número, lanza `AppError(400, "MONTO_INVALIDO")`.
     - Si `monto > 1000`, simula un error inesperado `new Error("Fallo de pasarela")` (el manejador central debe ocultarlo respondiendo `500` `{ code: "ERROR_INTERNO" }`).
     - Si es válido (`1..1000`), responde `201` `{ aprobado: true, monto }`.
   - **initialCode**:
```javascript
const express = require("express");

class AppError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

async function main() {
  const app = express();
  app.use(express.json());

  // Implementa POST /transferencias y el manejador central de errores

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/transferencias`;
    for (const monto of [-5, 2500, 200]) {
      const r = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ monto }),
      });
      console.log(r.status, await r.json());
    }
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 { code: 'MONTO_INVALIDO' }
500 { code: 'ERROR_INTERNO' }
201 { aprobado: true, monto: 200 }
```
   - **Validación**: `mustContain`: `["asyncHandler(", "instanceof AppError", "ERROR_INTERNO", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: asegura que el mensaje `"Fallo de pasarela"` no se filtre al cliente en el `500`.
   - **hint**: En el manejador central comprueba `if (err instanceof AppError) return res.status(err.status).json({ code: err.code });` y para cualquier otro error responde `500` con `{ code: "ERROR_INTERNO" }`.

---

### Unidad 4: Arquitectura modular REST (`arquitectura-modular-rest`)

#### Lección U4-L01: Enrutadores modulares con `express.Router()` y versionado `/api/v1/...`

- **Código**: `U4-L01`
- **Título**: Enrutadores modulares con `express.Router()` y versionado `/api/v1/...`
- **previousTitles**: `[]`
- **Duración estimada**: 14 min
- **xpReward**: 180
- **Prerequisito**: `U3-L03` (+ Examen U3)

##### Objetivo pedagógico
Agrupar endpoints por dominio mediante `express.Router()`, montar múltiples sub-routers bajo prefijos versionados como `/api/v1` y `/api/v2`, y utilizar `{ mergeParams: true }` cuando un router se anida bajo otro con parámetros dinámicos.

##### Contexto práctico
Colocar cincuenta rutas en `app.js` vuelve inmantenible un proyecto. `express.Router()` actúa como una mini-aplicación aislada por recurso (`/usuarios`, `/facturas`) que se monta limpiamente bajo un prefijo versionado (`/api/v1`) para evolucionar contratos sin romper clientes antiguos.

##### Teoría detallada
`const router = express.Router();` crea un enrutador modular capaz de declarar sus propios middlewares (`router.use(...)`) y rutas (`router.get("/", ...)`). Posteriormente, la aplicación principal lo monta en una ruta base:
```javascript
app.use("/api/v1/clientes", clientesRouter);
```
Dentro de `clientesRouter`, la ruta `"/"` equivale a `/api/v1/clientes` y `"/:id"` equivale a `/api/v1/clientes/:id`.

Un patrón indispensable en recursos anidados (por ejemplo `/api/v1/proyectos/:proyectoId/tareas`) es pasar la opción **`{ mergeParams: true }`** al router hijo:
```javascript
const tareasRouter = express.Router({ mergeParams: true });
```
Sin `mergeParams: true`, `tareasRouter` no podría leer `req.params.proyectoId` definido en el router padre.

Finalmente, agrupar los routers de dominio dentro de un `v1Router` montado en `app.use("/api/v1", v1Router)` permite exponer versiones paralelas (`/api/v1` y `/api/v2`) manteniendo la compatibilidad hacia atrás.

##### Comparación / Errores comunes
- **Olvidar `{ mergeParams: true }` en routers anidados**: `req.params.proyectoId` resulta `undefined` dentro del router hijo.
- **Repetir el prefijo completo dentro del router**: si montas `app.use("/api/v1/items", itemsRouter)` y dentro pones `router.get("/items", ...)`, la ruta real será `/api/v1/items/items`.
- **Mezclar rutas de `v1` y `v2` en el mismo router**: dificulta deprecar o retirar versiones sin efectos colaterales.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Despacho en `app`**: entra `GET /api/v1/equipos/7/miembros` y coincide con el prefijo `/api/v1`.
2. **Router `v1`**: recorta `/api/v1` y delega `/equipos/7/miembros` hacia `equiposRouter`.
3. **Router padre a hijo**: `equiposRouter` captura `:equipoId = "7"` y reenvía `/:equipoId/miembros` a `miembrosRouter`.
4. **Fusión con `mergeParams`**: gracias a `{ mergeParams: true }`, el handler final accede tanto a `equipoId` como a sus propios parámetros.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u4-l1-example-1`) — Routers por recurso bajo `/api/v1` y `/api/v2`**
Monta dos versiones paralelas de un recurso compartiendo una app Express limpia.
```javascript
const express = require("express");

function crearV1Router() {
  const router = express.Router();
  router.get("/estado", (_req, res) => res.json({ version: "v1", estado: "estable" }));
  return router;
}

function crearV2Router() {
  const router = express.Router();
  router.get("/estado", (_req, res) => res.json({ version: "v2", estado: "estable", detalle: true }));
  return router;
}

async function main() {
  const app = express();
  app.use("/api/v1", crearV1Router());
  app.use("/api/v2", crearV2Router());

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/api/v1/estado`);
    const r2 = await fetch(`http://127.0.0.1:${port}/api/v2/estado`);
    console.log(await r1.json());
    console.log(await r2.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
{ version: 'v1', estado: 'estable' }
{ version: 'v2', estado: 'estable', detalle: true }
```

**Ejemplo 2 (`exp-u4-l1-example-2`) — Routers anidados con `{ mergeParams: true }`**
Anida `comentariosRouter` dentro de `postsRouter` conservando `req.params.postId`.
```javascript
const express = require("express");

async function main() {
  const app = express();
  const postsRouter = express.Router();
  const comentariosRouter = express.Router({ mergeParams: true });

  comentariosRouter.get("/:comentarioId", (req, res) => {
    res.json({ postId: req.params.postId, comentarioId: req.params.comentarioId });
  });

  postsRouter.use("/:postId/comentarios", comentariosRouter);
  app.use("/api/v1/posts", postsRouter);

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/api/v1/posts/14/comentarios/3`);
    console.log(await r.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
{ postId: '14', comentarioId: '3' }
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u4-l1-ex1` — Crear y montar `productosRouter` en `/api/v1/productos`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Instanciar `express.Router()` y montarlo con `app.use`.
   - **Enunciado**: Crea un `productosRouter = express.Router()` con rutas `GET /` (responde `["Teclado", "Monitor"]`) y `GET /:id` (responde `{ id: req.params.id }`). Móntalo en `/api/v1/productos` y consulta ambas rutas.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  // Crea productosRouter y móntalo en "/api/v1/productos"

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/api/v1/productos`);
    const r2 = await fetch(`http://127.0.0.1:${port}/api/v1/productos/8`);
    console.log(await r1.json(), await r2.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
[ 'Teclado', 'Monitor' ] { id: '8' }
```
   - **Validación**: `mustContain`: `["express.Router()", "app.use(\"/api/v1/productos\"", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica rutas relativas dentro del router (`"/"` y `"/:id"`).
   - **hint**: Usa `productosRouter.get("/", ...)` y `productosRouter.get("/:id", ...)`, luego `app.use("/api/v1/productos", productosRouter)`.

2. **`exp-u4-l1-ex2` — Middleware local al router versionado**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aislar un middleware dentro de un `Router` para añadir cabeceras específicas de versión.
   - **Enunciado**: Crea `v1Router` con un `v1Router.use(...)` que añada `res.set("X-Api-Version", "1")` y exponga `GET /salud`. Crea también `GET /raiz` directo en `app` sin pasar por `v1Router`, verificando que `/raiz` no incluya la cabecera `X-Api-Version`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  // Define GET /raiz en app y v1Router montado en /api/v1 con middleware de cabecera

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rRaiz = await fetch(`http://127.0.0.1:${port}/raiz`);
    const rV1 = await fetch(`http://127.0.0.1:${port}/api/v1/salud`);
    console.log(rRaiz.headers.get("x-api-version"), rV1.headers.get("x-api-version"), (await rV1.json()).ok);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
null 1 true
```
   - **Validación**: `mustContain`: `["express.Router()", ".use(", "X-Api-Version", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el middleware solo afecte a `/api/v1/*`.
   - **hint**: Registra `v1Router.use((_req, res, next) => { res.set("X-Api-Version", "1"); next(); });` antes de `v1Router.get("/salud", ...)`.

3. **`exp-u4-l1-ex3` — Corregir router anidado sin `{ mergeParams: true }`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar `req.params` vacíos en routers hijos y activar `{ mergeParams: true }` junto con rutas sin duplicar prefijos.
   - **Enunciado**: El endpoint `GET /api/v1/cursos/5/modulos/2` devuelve `cursoId: undefined` porque `modulosRouter` no fusiona parámetros del padre y además fue montado con ruta duplicada. Corrige ambos problemas.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const cursosRouter = express.Router();
  const modulosRouter = express.Router();

  modulosRouter.get("/modulos/:moduloId", (req, res) => {
    res.json({ cursoId: req.params.cursoId, moduloId: req.params.moduloId });
  });

  cursosRouter.use("/:cursoId/modulos", modulosRouter);
  app.use("/api/v1/cursos", cursosRouter);

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/api/v1/cursos/5/modulos/2`);
    console.log(r.status, await r.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 { cursoId: '5', moduloId: '2' }
```
   - **Validación**: `mustContain`: `["mergeParams: true", "\"/:moduloId\"", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `cursoId` sea `'5'` y `moduloId` sea `'2'`.
   - **hint**: Cambia `express.Router()` a `express.Router({ mergeParams: true })` en `modulosRouter` y su ruta a `"/:moduloId"`.

4. **`exp-u4-l1-ex4` — Compositor multi-módulo `/api/v1` (usuarios + facturas anidadas)**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Encapsular fábricas de routers (`crearApiV1()`) combinando recurso principal y subrecurso anidado.
   - **Enunciado**: Construye `crearApiV1()` que retorne un router con `/usuarios` (`GET /:usuarioId` → `{ usuarioId }`) y subrecurso anidado `/:usuarioId/facturas` (`GET /:facturaId` → `{ usuarioId, facturaId }`), montado en `/api/v1`. Prueba ambos endpoints.
   - **initialCode**:
```javascript
const express = require("express");

function crearApiV1() {
  // Crea apiRouter, usuariosRouter y facturasRouter con mergeParams: true
}

async function main() {
  const app = express();
  app.use("/api/v1", crearApiV1());

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/api/v1/usuarios/10`);
    const r2 = await fetch(`http://127.0.0.1:${port}/api/v1/usuarios/10/facturas/F9`);
    console.log(await r1.json());
    console.log(await r2.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
{ usuarioId: '10' }
{ usuarioId: '10', facturaId: 'F9' }
```
   - **Validación**: `mustContain`: `["express.Router", "mergeParams: true", "\"/usuarios\"", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el montaje jerárquico `app -> apiV1 -> usuarios -> facturas`.
   - **hint**: Monta `usuariosRouter.use("/:usuarioId/facturas", facturasRouter)` y `apiRouter.use("/usuarios", usuariosRouter)`.

---

#### Lección U4-L02: Separación por capas (rutas → controladores → servicios → repositorios) en módulos encapsulados

- **Código**: `U4-L02`
- **Título**: Separación por capas (rutas → controladores → servicios → repositorios) en módulos encapsulados
- **previousTitles**: `[]`
- **Duración estimada**: 16 min
- **xpReward**: 180
- **Prerequisito**: `U4-L01`

##### Objetivo pedagógico
Estructurar una API Express separando responsabilidades estrictas en cuatro capas —rutas, controladores, servicios y repositorios— mediante inyección de dependencias ligera sin acoplar la lógica de negocio a `req` ni `res`.

##### Contexto práctico
Si mezclas reglas de negocio, consultas de datos y manejo de `req`/`res` dentro de un único callback de ruta, no puedes reutilizar esa lógica desde tareas programadas ni probar las reglas de dominio sin levantar un servidor HTTP.

##### Teoría detallada
La arquitectura en **4 capas** asigna una única responsabilidad a cada módulo:
1. **Rutas (`Router`)**: asocian método + URL con un controlador y aplican middlewares de ruta. No contienen lógica de negocio.
2. **Controladores (`Controller`)**: traducen HTTP ↔ dominio. Extraen `req.params`, `req.query` y `req.body`, invocan al servicio y emiten `res.status(...).json(...)`. Nunca acceden directamente a la base de datos.
3. **Servicios (`Service`)**: implementan las reglas de negocio e invariantes (por ejemplo, impedir duplicados o calcular totales) y lanzan errores de dominio (`AppError`) sin saber qué es `req` o `res`.
4. **Repositorios (`Repository`)**: encapsulan el acceso a datos (en memoria, archivo o SQL) exponiendo métodos claros como `findById`, `findByEmail` y `save`.

Al conectar estas capas mediante **inyección por constructor o función fábrica** (`crearServicio(repo)`, `crearControlador(servicio)`), puedes intercambiar el repositorio en memoria por otro en disco o PostgreSQL sin tocar una sola línea del controlador ni del servicio.

##### Comparación / Errores comunes
- **Pasar `req` y `res` hacia la capa de Servicio**: acopla la lógica de negocio al protocolo HTTP y complica las pruebas unitarias.
- **Llamar al Repositorio directamente desde el Router**: salta las reglas de negocio e invariantes del Servicio.
- **Colocar `res.status(404)` dentro del Servicio**: el Servicio debe lanzar `new AppError(404, ...)` y dejar la traducción HTTP al controlador o al manejador central de errores.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Capa Ruta**: `POST /api/v1/autores` dirige la petición al método `controlador.crear`.
2. **Capa Controlador**: extrae `{ nombre, email }` de `req.body`, llama `await servicio.registrar({ nombre, email })` y responde `201`.
3. **Capa Servicio**: consulta `repo.findByEmail(email)`; si existe lanza `AppError(409)`, si no llama `repo.create(...)`.
4. **Capa Repositorio**: almacena el registro en su `Map` interno y devuelve una copia limpia al Servicio.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u4-l2-example-1`) — Flujo completo Ruta → Controlador → Servicio → Repositorio**
Implementa las cuatro capas encapsuladas en funciones fábrica e inyectadas en `main()`.
```javascript
const express = require("express");

class AppError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function crearProductoRepo() {
  const store = new Map();
  let seq = 1;
  return {
    findBySku(sku) { return store.get(sku) ?? null; },
    save({ sku, nombre }) {
      const item = { id: seq++, sku, nombre };
      store.set(sku, item);
      return item;
    },
  };
}

function crearProductoService(repo) {
  return {
    crear({ sku, nombre }) {
      if (repo.findBySku(sku)) throw new AppError(409, "SKU duplicado");
      return repo.save({ sku, nombre });
    },
  };
}

function crearProductoController(service) {
  return {
    crear(req, res) {
      const creado = service.crear({ sku: req.body.sku, nombre: req.body.nombre });
      res.status(201).json(creado);
    },
  };
}

async function main() {
  const app = express();
  app.use(express.json());
  const controller = crearProductoController(crearProductoService(crearProductoRepo()));
  const router = express.Router();
  router.post("/", controller.crear);
  app.use("/api/v1/productos", router);
  app.use((err, _req, res, _next) => res.status(err.status ?? 500).json({ error: err.message }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/api/v1/productos`;
    const r1 = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sku: "S1", nombre: "Cable" }) });
    const r2 = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sku: "S1", nombre: "Otro" }) });
    console.log(r1.status, await r1.json());
    console.log(r2.status, await r2.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
201 { id: 1, sku: 'S1', nombre: 'Cable' }
409 { error: 'SKU duplicado' }
```

**Ejemplo 2 (`exp-u4-l2-example-2`) — Reutilizar el Servicio fuera de Express sin `req`/`res`**
Demuestra que al desacoplar la capa de servicio del transporte HTTP, el servicio puede probarse directamente.
```javascript
function crearCuponService(repo) {
  return {
    aplicar(codigo, total) {
      const pct = repo.obtenerDescuento(codigo);
      if (pct === null) throw new Error("Cupon inexistente");
      return Number((total * (1 - pct / 100)).toFixed(2));
    },
  };
}

const repoMock = {
  obtenerDescuento(c) { return c === "DEV20" ? 20 : null; },
};

const service = crearCuponService(repoMock);
console.log("Final:", service.aplicar("DEV20", 150));
try {
  service.aplicar("NULO", 150);
} catch (e) {
  console.log("Error dominio:", e.message);
}
```
`expectedOutput`:
```text
Final: 120
Error dominio: Cupon inexistente
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u4-l2-ex1` — Extraer lógica desde ruta hacia capa `Service`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Mover reglas de negocio fuera del callback Express hacia un objeto de servicio independiente de `req`/`res`.
   - **Enunciado**: Implementa `crearSaludoService()` con `generar(nombre)` (si `nombre` está vacío devuelve `"Hola, invitado"`, si no `"Hola, <nombre>"`) y conéctalo en el controlador de `GET /saludar`.
   - **initialCode**:
```javascript
const express = require("express");

function crearSaludoService() {
  // Implementa generar(nombre) sin usar req ni res
}

async function main() {
  const app = express();
  const service = crearSaludoService();

  app.get("/saludar", (req, res) => {
    res.json({ mensaje: service.generar(req.query.nombre) });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/saludar?nombre=Elena`);
    const r2 = await fetch(`http://127.0.0.1:${port}/saludar`);
    console.log((await r1.json()).mensaje, "|", (await r2.json()).mensaje);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
Hola, Elena | Hola, invitado
```
   - **Validación**: `mustContain`: `["generar(", "service.generar", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el servicio no referencia `req` ni `res`.
   - **hint**: En `generar(nombre)`, usa `const limpio = typeof nombre === "string" ? nombre.trim() : ""; return \`Hola, ${limpio || "invitado"}\`;`.

2. **`exp-u4-l2-ex2` — Inyectar `repo` en `service` y `service` en `controller`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Ensamblar capas `Repository -> Service -> Controller -> Router`.
   - **Enunciado**: Completa `crearNotaService(repo)` y `crearNotaController(service)`: el repositorio guarda notas con `agregar(texto)` y `listar()`; el servicio valida que `texto` no esté vacío (lanza error `400` si falla); el controlador atiende `POST /` (`201`) y `GET /` (`200`).
   - **initialCode**:
```javascript
const express = require("express");

function crearNotaRepo() {
  const notas = [];
  return {
    agregar(texto) { const n = { id: notas.length + 1, texto }; notas.push(n); return n; },
    listar() { return [...notas]; },
  };
}

// Implementa crearNotaService(repo) y crearNotaController(service)

async function main() {
  const app = express();
  app.use(express.json());
  const ctrl = crearNotaController(crearNotaService(crearNotaRepo()));
  const router = express.Router();
  router.post("/", ctrl.crear);
  router.get("/", ctrl.listar);
  app.use("/api/v1/notas", router);
  app.use((err, _req, res, _next) => res.status(err.status ?? 500).json({ error: err.message }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const base = `http://127.0.0.1:${port}/api/v1/notas`;
    const rBad = await fetch(base, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ texto: "  " }) });
    const rOk = await fetch(base, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ texto: "Aprender capas" }) });
    const rList = await fetch(base);
    console.log(rBad.status, rOk.status, (await rList.json()).length);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 201 1
```
   - **Validación**: `mustContain`: `["crearNotaService", "crearNotaController", "repo.agregar", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica flujo en 4 capas y rechazo `400` en texto en blanco.
   - **hint**: En el servicio, si `typeof texto !== "string" || !texto.trim()`, crea un `Error("Texto vacio")` con `.status = 400` y lánzalo.

3. **`exp-u4-l2-ex3` — Desacoplar controlador y corregir pérdida de contexto `this`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Evitar pérdida de `this` al pasar métodos de clase como callbacks de Express (`router.get(..., ctrl.obtener.bind(ctrl))` o arrow methods).
   - **Enunciado**: La clase `UsuarioController` siguiente falla con `TypeError: Cannot read properties of undefined (reading 'service')` cuando Express llama a `ctrl.obtener` sin contexto `this`. Corrige el enlace y asegúrate de que el servicio retorne `404` mediante `AppError` si falta el usuario.
   - **initialCode**:
```javascript
const express = require("express");

class UsuarioController {
  constructor(service) {
    this.service = service;
  }
  obtener(req, res) {
    const user = this.service.buscarPorId(req.params.id);
    res.json(user);
  }
}

async function main() {
  const app = express();
  const service = {
    buscarPorId(id) {
      if (id !== "1") {
        const err = new Error("No encontrado");
        err.status = 404;
        throw err;
      }
      return { id: "1", nombre: "Marco" };
    },
  };

  const ctrl = new UsuarioController(service);
  app.get("/usuarios/:id", ctrl.obtener);
  app.use((err, _req, res, _next) => res.status(err.status ?? 500).json({ error: err.message }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/usuarios/1`);
    const r2 = await fetch(`http://127.0.0.1:${port}/usuarios/9`);
    console.log(r1.status, (await r1.json()).nombre, r2.status, (await r2.json()).error);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 Marco 404 No encontrado
```
   - **Validación**: `mustContain`: `[".bind(ctrl)", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba enlace correcto de `this` en Express y captura de `404`.
   - **hint**: Pasa `ctrl.obtener.bind(ctrl)` (o envuélvelo como `(req, res) => ctrl.obtener(req, res)`) al registrar la ruta.

4. **`exp-u4-l2-ex4` — Módulo encapsulado `crearModuloTareas` con regla de dominio**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Empaquetar repositorio + servicio + controlador + router en una sola función módulo desacoplada.
   - **Enunciado**: Implementa `crearModuloTareas()` que devuelva un `Router` con:
     - `POST /`: crea `{ id, titulo, estado: "abierta" }` (`201`).
     - `PATCH /:id/cerrar`: cambia `estado` a `"cerrada"`, pero el Servicio debe impedir cerrar una tarea ya cerrada lanzando error `409` `"Ya estaba cerrada"` (o `404` si el `id` no existe).
     Móntalo en `/api/v1/tareas` y verifica creación, primer cierre (`200`) y segundo cierre (`409`).
   - **initialCode**:
```javascript
const express = require("express");

function crearModuloTareas() {
  // Encapsula repo, service, controller y devuelve express.Router()
}

async function main() {
  const app = express();
  app.use(express.json());
  app.use("/api/v1/tareas", crearModuloTareas());
  app.use((err, _req, res, _next) => res.status(err.status ?? 500).json({ error: err.message }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const base = `http://127.0.0.1:${port}/api/v1/tareas`;
    const rC = await fetch(base, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ titulo: "Auditar" }) });
    const creada = await rC.json();
    const rOk = await fetch(`${base}/${creada.id}/cerrar`, { method: "PATCH" });
    const rDup = await fetch(`${base}/${creada.id}/cerrar`, { method: "PATCH" });
    console.log(rC.status, rOk.status, (await rOk.json()).estado, rDup.status, (await rDup.json()).error);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
201 200 cerrada 409 Ya estaba cerrada
```
   - **Validación**: `mustContain`: `["express.Router()", "estado: \"abierta\"", "409", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica transición de estado en servicio y error `409` en doble cierre.
   - **hint**: Separa internamente `repo`, `service` (con método `cerrar(id)`) y `controller`; el router solo enlaza `/` y `/:id/cerrar`.

---

#### Lección U4-L03: Validación estricta de payloads y parámetros sin dependencias externas

- **Código**: `U4-L03`
- **Título**: Validación estricta de payloads y parámetros sin dependencias externas
- **previousTitles**: `[]`
- **Duración estimada**: 15 min
- **xpReward**: 180
- **Prerequisito**: `U4-L02`

##### Objetivo pedagógico
Construir validadores declarativos y middlewares reutilizables en JavaScript puro para validar tipos, rangos, formatos (`RegExp`), enumeraciones y campos permitidos, acumulando errores detallados por campo sin depender de librerías externas.

##### Contexto práctico
En proyectos con paquetes externos suelen usarse validadores de esquema (como Zod o Joi), pero en el núcleo de Node 20 sin dependencias debes saber construir contratos estrictos que rechacen `NaN`, tipos coercidos (`"10"` en vez de `10`), nulos inesperados o propiedades no declaradas.

##### Teoría detallada
Validar entrada HTTP con rigor implica comprobar **forma, tipo y dominio**:
1. **Verificar objeto plano**: `typeof body === "object" && body !== null && !Array.isArray(body)`. Un arreglo JSON `[]` tiene `typeof === "object"` y engañaría una comprobación ingenua.
2. **Validación por campo con acumulación de errores**: en lugar de abortar en el primer fallo, recolectar `{ campo, mensaje }` en un arreglo `errores` ofrece al cliente una respuesta `400` completa (`{ error: { code: "VALIDATION_ERROR", details: errores } }`).
3. **Números finitos y enteros**: `typeof val === "number" && Number.isFinite(val)` descarta `NaN`, `Infinity` y cadenas numéricas.
4. **Cadenas normalizadas y enumeraciones**: comprueba `typeof val === "string"`, aplica `.trim()`, valida longitud mínima/máxima o patrón `RegExp` (por ejemplo `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) y usa un `Set` de valores permitidos para *enums*.
5. **Rechazo de propiedades desconocidas (modo estricto)**: verifica `Object.keys(body)` contra un `Set` de claves permitidas cuando el contrato prohíba campos extra.

##### Comparación / Errores comunes
- **Aceptar `Array.isArray(req.body)` como objeto de campos**: `typeof [] === "object"` es `true`; valida siempre `!Array.isArray(body)`.
- **Validar números con `!isNaN(x)`**: `isNaN("   ")` es `false` y `Number("")` es `0`, aceptando cadenas vacías como ceros válidos. Usa `typeof x === "number" && Number.isFinite(x)`.
- **Usar `RegExp` con bandera `g` en `.test()`**: recuerda que `g` muta `lastIndex` y falla en llamadas alternadas; omite `g` en validaciones.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Verificación estructural**: el middleware comprueba que `req.body` es un objeto plano no nulo ni arreglo.
2. **Inspección regla a regla**: evalúa `nombre`, `edad` y `rol` acumulando cada error en `details`.
3. **Decisión temprana**: si `details.length > 0`, responde `400` con la lista completa de fallos sin tocar la base de datos.
4. **Paso sanitizado**: si no hay errores, guarda el objeto limpio (con `.trim()` aplicado) en `res.locals.validated` y llama a `next()`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u4-l3-example-1`) — Middleware validador acumulativo de esquema en JS puro**
Valida múltiples reglas simultáneamente, sanea cadenas y coloca el resultado en `res.locals.input`.
```javascript
const express = require("express");

function validarUsuario(req, res, next) {
  const b = req.body;
  if (typeof b !== "object" || b === null || Array.isArray(b)) {
    return res.status(400).json({ error: "Se esperaba un objeto JSON" });
  }

  const errores = [];
  const nombre = typeof b.nombre === "string" ? b.nombre.trim() : "";
  if (nombre.length < 2) errores.push({ campo: "nombre", msg: "min 2 chars" });

  if (!Number.isInteger(b.edad) || b.edad < 18 || b.edad > 120) {
    errores.push({ campo: "edad", msg: "entero 18..120" });
  }

  const roles = new Set(["user", "editor"]);
  if (!roles.has(b.rol)) errores.push({ campo: "rol", msg: "rol invalido" });

  if (errores.length > 0) {
    return res.status(400).json({ code: "VALIDATION_ERROR", details: errores });
  }

  res.locals.input = { nombre, edad: b.edad, rol: b.rol };
  next();
}

async function main() {
  const app = express();
  app.use(express.json());
  app.post("/usuarios", validarUsuario, (_req, res) => res.status(201).json(res.locals.input));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/usuarios`;
    const r1 = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ nombre: "A", edad: "20", rol: "root" }) });
    const r2 = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ nombre: "  Nora ", edad: 25, rol: "editor" }) });
    console.log(r1.status, (await r1.json()).details.map((d) => d.campo).join(","));
    console.log(r2.status, await r2.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
400 nombre,edad,rol
201 { nombre: 'Nora', edad: 25, rol: 'editor' }
```

**Ejemplo 2 (`exp-u4-l3-example-2`) — Rechazo estricto de campos desconocidos y validación de `params`**
Bloquea propiedades fuera de contrato y valida formato de identificador `:slug`.
```javascript
const express = require("express");

function exigirSinExtras(permitidos) {
  const set = new Set(permitidos);
  return (req, res, next) => {
    const extras = Object.keys(req.body ?? {}).filter((k) => !set.has(k));
    if (extras.length > 0) {
      return res.status(400).json({ error: `Campos no permitidos: ${extras.join(",")}` });
    }
    next();
  };
}

async function main() {
  const app = express();
  app.use(express.json());

  app.put("/categorias/:slug", exigirSinExtras(["titulo"]), (req, res) => {
    if (!/^[a-z0-9-]+$/.test(req.params.slug)) {
      return res.status(400).json({ error: "Slug invalido" });
    }
    res.json({ slug: req.params.slug, titulo: req.body.titulo });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/categorias/BAD_SLUG`, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ titulo: "X" }) });
    const r2 = await fetch(`http://127.0.0.1:${port}/categorias/tech-pro`, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ titulo: "Tech", admin: true }) });
    console.log(r1.status, (await r1.json()).error);
    console.log(r2.status, (await r2.json()).error);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
400 Slug invalido
400 Campos no permitidos: admin
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u4-l3-ex1` — Validar objeto plano y rechazar arreglos**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Distinguir entre un objeto JSON válido y un arreglo `[]` en `req.body`.
   - **Enunciado**: Implementa `POST /eventos` que rechace con `400` `{ error: "Cuerpo debe ser objeto" }` si `req.body` es un arreglo o nulo, y responda `201` `{ ok: true }` cuando sea un objeto plano con `tipo` string.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());

  app.post("/eventos", (req, res) => {
    // Valida que req.body sea objeto no nulo y !Array.isArray
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/eventos`;
    const rArr = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: "[]" });
    const rOk = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: "{\"tipo\":\"login\"}" });
    console.log(rArr.status, (await rArr.json()).error, "|", rOk.status, (await rOk.json()).ok);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 Cuerpo debe ser objeto | 201 true
```
   - **Validación**: `mustContain`: `["Array.isArray(", "status(400)", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica rechazo de `[]` con `400`.
   - **hint**: Comprueba `if (typeof req.body !== "object" || req.body === null || Array.isArray(req.body))`.

2. **`exp-u4-l3-ex2` — Validador estricto de número finito, correo y enumeración**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Validar varios campos de tipos distintos sin coerción implícita.
   - **Enunciado**: En `POST /suscripciones`, valida: `email` (string que cumpla `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), `meses` (entero entre `1` y `12`) y `plan` (`"mensual"` o `"anual"`). Si algo falla devuelve `400` con `{ errores }` (lista ordenada de nombres de campo inválidos); si todo es válido responde `201` `{ ok: true }`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());

  // Implementa POST /suscripciones con acumulación en arreglo errores

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/suscripciones`;
    const r1 = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "mal", meses: "6", plan: "vip" }) });
    const r2 = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "ana@dev.io", meses: 6, plan: "mensual" }) });
    console.log(r1.status, (await r1.json()).errores.join(","));
    console.log(r2.status, (await r2.json()).ok);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 email,meses,plan
201 true
```
   - **Validación**: `mustContain`: `["Number.isInteger(", "new Set(", ".test(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba rechazo de `"6"` como string y reporte completo de campos inválidos.
   - **hint**: Acumula `"email"`, `"meses"` y `"plan"` en `const errores = []` antes de comprobar `if (errores.length > 0)`.

3. **`exp-u4-l3-ex3` — Depurar trampa de `RegExp` con bandera `g` y coerción de `Number()`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Eliminar bandera `g` en validaciones repetidas con `.test()` y evitar `Number("") === 0`.
   - **Enunciado**: El endpoint `POST /codigos` tiene dos bugs: (1) `CODIGO_RE` lleva bandera `g` y falla en la segunda petición válida consecutiva, y (2) `Number(req.body.cantidad)` convierte `""` en `0` aceptando cadenas vacías. Corrígelo para validar estrictamente `typeof cantidad === "number" && Number.isInteger(cantidad) && cantidad >= 0` y código `/^[A-Z]{2}-\d{3}$/`.
   - **initialCode**:
```javascript
const express = require("express");

const CODIGO_RE = /^[A-Z]{2}-\d{3}$/g;

async function main() {
  const app = express();
  app.use(express.json());

  app.post("/codigos", (req, res) => {
    const { codigo, cantidad } = req.body ?? {};
    if (typeof codigo !== "string" || !CODIGO_RE.test(codigo)) {
      return res.status(400).json({ error: "Codigo invalido" });
    }
    const n = Number(cantidad);
    if (Number.isNaN(n) || n < 0) {
      return res.status(400).json({ error: "Cantidad invalida" });
    }
    res.status(201).json({ codigo, cantidad: n });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/codigos`;
    const r1 = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ codigo: "AB-123", cantidad: 2 }) });
    const r2 = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ codigo: "CD-456", cantidad: 4 }) });
    const r3 = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ codigo: "EF-789", cantidad: "" }) });
    console.log(r1.status, r2.status, r3.status);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
201 201 400
```
   - **Validación**: `mustContain`: `["Number.isInteger(", "typeof cantidad === \"number\"", "server.close()"]` | `mustNotContain`: `["/g;"]` | `hiddenValidation`: verifica que dos llamadas seguidas con código válido retornen `201` y `""` retorne `400`.
   - **hint**: Quita la `g` de `CODIGO_RE` y exige `typeof cantidad === "number" && Number.isInteger(cantidad) && cantidad >= 0`.

4. **`exp-u4-l3-ex4` — Motor declarativo `validarEsquema(reglas)` con modo estricto**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Construir una fábrica reutilizable de validación por esquema declarativo con rechazo de campos extra.
   - **Enunciado**: Implementa `validarEsquema(reglas)` donde `reglas` define tipos `"string"` o `"number"` (por ejemplo `{ titulo: "string", precio: "number" }`). Debe: rechazar campos no declarados en `reglas`, validar que cada campo exista con su `typeof` correcto (`Number.isFinite` para `"number"` y `.trim().length > 0` para `"string"`), guardar el objeto limpio en `res.locals.dto` o responder `400` `{ error: "DTO_INVALIDO" }`.
   - **initialCode**:
```javascript
const express = require("express");

function validarEsquema(reglas) {
  // Devuelve middleware (req, res, next) estricto
}

async function main() {
  const app = express();
  app.use(express.json());

  app.post("/libros", validarEsquema({ titulo: "string", precio: "number" }), (_req, res) => {
    res.status(201).json(res.locals.dto);
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/libros`;
    const rExtra = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ titulo: "Node", precio: 30, extra: 1 }) });
    const rBad = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ titulo: "   ", precio: 30 }) });
    const rOk = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ titulo: "  Express  ", precio: 45 }) });
    console.log(rExtra.status, rBad.status, rOk.status, await rOk.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 400 201 { titulo: 'Express', precio: 45 }
```
   - **Validación**: `mustContain`: `["Object.keys(", "Number.isFinite(", "res.locals.dto", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica rechazo por campo extra, cadena en blanco y saneamiento con `.trim()`.
   - **hint**: Recorre `Object.keys(body)` para comprobar que todas las claves estén en `reglas`, luego recorre `Object.entries(reglas)` construyendo `dto`.

---

#### Lección U4-L04: Filtrado, ordenamiento determinista y paginación en colecciones REST

- **Código**: `U4-L04`
- **Título**: Filtrado, ordenamiento determinista y paginación en colecciones REST
- **previousTitles**: `[]`
- **Duración estimada**: 16 min
- **xpReward**: 200
- **Prerequisito**: `U4-L03`

##### Objetivo pedagógico
Diseñar endpoints de colección (`GET /recurso`) que soporten filtrado múltiple por `req.query`, ordenamiento determinista sobre copias inmutables con desempate estable por `id`, y paginación `page`/`limit` con metadatos completos (`total`, `totalPages`).

##### Contexto práctico
Devolver diez mil registros sin paginar colapsa la red y la memoria; además, si dos registros empatan en precio y el ordenamiento no desempata por `id`, la página 2 puede repetir o saltar elementos entre peticiones.

##### Teoría detallada
Un endpoint de listado profesional combina tres etapas en orden estricto:
1. **Filtrado**: reduce el conjunto inicial según `req.query` (por ejemplo `categoria` y `activo`). Debe ejecutarse sobre todos los datos *antes* de paginar para conocer el `total` real coincidente.
2. **Ordenamiento determinista sin mutar**: nunca llames `.sort()` directamente sobre el arreglo maestro del repositorio porque lo mutarías en memoria. Usa `[...filtrados].sort(...)` o `.toSorted(...)`, restringe los campos ordenables mediante una lista blanca (`new Set(["precio", "nombre", "id"])`) y agrega siempre un **desempate por `id`** cuando dos valores empaten (`if (cmp !== 0) return cmp; return a.id - b.id;`).
3. **Paginación con límites acotados**: normaliza `page = Math.max(1, parseInt(...) || 1)` y `limit = Math.min(50, Math.max(1, parseInt(...) || 10))`. Calcula `offset = (page - 1) * limit`, recorta con `.slice(offset, offset + limit)` y devuelve:
```json
{
  "data": [...],
  "meta": { "page": 1, "limit": 2, "total": 5, "totalPages": 3 }
}
```

##### Comparación / Errores comunes
- **Paginar *antes* de filtrar**: si tomas los primeros 10 elementos y luego filtras por `activo=true`, puedes devolver 2 elementos diciendo que la página está incompleta.
- **Aplicar `.sort()` directo sobre el arreglo del repositorio**: muta el orden almacenado y contamina futuras consultas sin parámetro `sort`.
- **Permitir `limit=999999` o `page=-3`**: sin cotas seguras (`Math.min` / `Math.max`), un cliente puede forzar una respuesta gigante o índices negativos en `.slice()`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Filtrado previo**: de 6 ítems, `?categoria=red` selecciona 4 elementos y fija `total = 4`.
2. **Ordenamiento + desempate**: ordena por `precio` ascendente; dos ítems de precio `20` quedan desempatados deterministamente por `id`.
3. **Cálculo de ventana**: con `page=2` y `limit=2`, `offset = (2 - 1) * 2 = 2`.
4. **Respuesta paginada**: `.slice(2, 4)` extrae la página exacta acompañada de `meta: { page: 2, limit: 2, total: 4, totalPages: 2 }`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u4-l4-example-1`) — Filtrado, `.toSorted()` con desempate por `id` y paginación**
Implementa una colección REST determinista sin mutar el arreglo original.
```javascript
const express = require("express");

const CATALOGO = [
  { id: 3, nombre: "Hub", categoria: "red", precio: 25 },
  { id: 1, nombre: "Cable", categoria: "red", precio: 10 },
  { id: 2, nombre: "Switch", categoria: "red", precio: 25 },
  { id: 4, nombre: "Mouse", categoria: "periferico", precio: 15 },
];

async function main() {
  const app = express();

  app.get("/api/v1/items", (req, res) => {
    const { categoria, sort = "id", order = "asc" } = req.query;
    const page = Math.max(1, Number.parseInt(req.query.page ?? "1", 10) || 1);
    const limit = Math.min(20, Math.max(1, Number.parseInt(req.query.limit ?? "2", 10) || 2));

    let lista = CATALOGO;
    if (categoria) {
      lista = lista.filter((x) => x.categoria === categoria);
    }

    const dir = order === "desc" ? -1 : 1;
    const ordenados = lista.toSorted((a, b) => {
      let cmp = 0;
      if (sort === "precio") cmp = (a.precio - b.precio) * dir;
      else if (sort === "nombre") cmp = a.nombre.localeCompare(b.nombre) * dir;
      return cmp !== 0 ? cmp : a.id - b.id;
    });

    const total = ordenados.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const data = ordenados.slice((page - 1) * limit, page * limit);
    res.json({ data, meta: { page, limit, total, totalPages } });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/api/v1/items?categoria=red&sort=precio&order=asc&page=2&limit=2`);
    const json = await r.json();
    console.log(json.data.map((x) => `${x.id}:${x.nombre}`).join(","), json.meta);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
3:Hub { page: 2, limit: 2, total: 3, totalPages: 2 }
```

**Ejemplo 2 (`exp-u4-l4-example-2`) — Validación de `sort` con lista blanca**
Rechaza con `400` criterios de ordenamiento desconocidos en lugar de fallar en silencio o exponer claves internas.
```javascript
const express = require("express");

const CAMPOS_ORDEN = new Set(["id", "titulo", "prioridad"]);

async function main() {
  const app = express();
  const tareas = [
    { id: 1, titulo: "A", prioridad: 2 },
    { id: 2, titulo: "B", prioridad: 1 },
  ];

  app.get("/tareas", (req, res) => {
    const sort = req.query.sort ?? "id";
    if (!CAMPOS_ORDEN.has(sort)) {
      return res.status(400).json({ error: "Campo sort no permitido" });
    }
    const data = tareas.toSorted((a, b) =>
      typeof a[sort] === "string" ? a[sort].localeCompare(b[sort]) : a[sort] - b[sort]
    );
    res.json({ data });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rBad = await fetch(`http://127.0.0.1:${port}/tareas?sort=secreto`);
    const rOk = await fetch(`http://127.0.0.1:${port}/tareas?sort=prioridad`);
    console.log(rBad.status, (await rBad.json()).error);
    console.log(rOk.status, (await rOk.json()).data.map((t) => t.id).join(","));
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
400 Campo sort no permitido
200 2,1
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u4-l4-ex1` — Paginación básica con `.slice()` y `meta`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Calcular `offset`, recortar por página y retornar metadatos `{ page, limit, total, totalPages }`.
   - **Enunciado**: Implementa `GET /numeros` sobre `[10, 20, 30, 40, 50]` aceptando `?page` (defecto `1`) y `?limit` (defecto `2`, máximo `10`). Consulta `?page=2&limit=2` e imprime `data` y `meta.totalPages`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const numeros = [10, 20, 30, 40, 50];

  // Implementa GET /numeros con page y limit

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/numeros?page=2&limit=2`);
    const body = await r.json();
    console.log(body.data.join(","), body.meta.total, body.meta.totalPages);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
30,40 5 3
```
   - **Validación**: `mustContain`: `[".slice(", "Math.ceil(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica cálculo exacto de ventana para página 2 con límite 2.
   - **hint**: Usa `const offset = (page - 1) * limit; const data = numeros.slice(offset, offset + limit);` y `Math.ceil(numeros.length / limit)`.

2. **`exp-u4-l4-ex2` — Ordenamiento con desempate estable por `id`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Ordenar por una propiedad numérica sin mutar el arreglo original y desempatar por `id` ascendente.
   - **Enunciado**: Dada una lista de puntajes donde dos jugadores empatan con `100`, implementa `GET /ranking` que ordene de mayor a menor `puntos` y desempate por `id` ascendente usando `.toSorted()`. Verifica que el arreglo original no cambie.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const jugadores = [
    { id: 5, nombre: "Leo", puntos: 100 },
    { id: 2, nombre: "Ana", puntos: 100 },
    { id: 3, nombre: "Sol", puntos: 150 },
  ];

  // Implementa GET /ranking usando .toSorted(...)

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/ranking`);
    const body = await r.json();
    console.log("Ranking:", body.map((j) => `${j.id}:${j.nombre}`).join(","));
    console.log("Original:", jugadores[0].id);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
Ranking: 3:Sol,2:Ana,5:Leo
Original: 5
```
   - **Validación**: `mustContain`: `[".toSorted(", "a.id - b.id", "server.close()"]` | `mustNotContain`: `["jugadores.sort("]` | `hiddenValidation`: confirma inmutabilidad del arreglo `jugadores` y orden exacto ante empate.
   - **hint**: Calcula `const diff = b.puntos - a.puntos; return diff !== 0 ? diff : a.id - b.id;`.

3. **`exp-u4-l4-ex3` — Reparar orden erróneo de paginación antes de filtrar y límite sin cota**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el orden de etapas (`filtrar -> ordenar -> paginar`) y acotar `page >= 1` y `limit <= 10`.
   - **Enunciado**: El endpoint siguiente pagina *antes* de filtrar por `estado`, haciendo que `total` sea incorrecto y la página salga vacía; además acepta `page=0` generando índices negativos en `.slice()`. Corrige ambos fallos.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const ordenes = [
    { id: 1, estado: "cerrada" },
    { id: 2, estado: "cerrada" },
    { id: 3, estado: "abierta" },
    { id: 4, estado: "abierta" },
  ];

  app.get("/ordenes", (req, res) => {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 2);
    let resultado = ordenes.slice((page - 1) * limit, page * limit);
    if (req.query.estado) {
      resultado = resultado.filter((o) => o.estado === req.query.estado);
    }
    res.json({ total: ordenes.length, ids: resultado.map((o) => o.id) });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/ordenes?estado=abierta&page=0&limit=50`);
    console.log(await r.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
{ total: 2, ids: [ 3, 4 ] }
```
   - **Validación**: `mustContain`: `["Math.max(1,", "Math.min(", ".filter(", ".slice(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba filtrado previo a `.slice()` y normalización de `page=0` a `1` y `limit=50` a `<= 10`.
   - **hint**: Primero filtra `ordenes` según `req.query.estado`, calcula `total = filtradas.length`, acota `page = Math.max(1, ...)` y `limit = Math.min(10, Math.max(1, ...))` y al final aplica `.slice(...)`.

4. **`exp-u4-l4-ex4` — Buscador completo con texto, rango, orden y paginación**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar filtro por subcadena (`q`), límite numérico (`maxPrecio`), ordenamiento con desempate y paginación.
   - **Enunciado**: Implementa `GET /api/v1/cursos` sobre una colección de 5 cursos con soporte opcional para: `?q` (subcadena insensible a mayúsculas en `titulo`), `?maxPrecio`, `?sort=precio|titulo` (cualquier otro valor devuelve `400`), `?page` y `?limit`. Devuelve `{ ids, meta: { page, limit, total } }`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const cursos = [
    { id: 1, titulo: "Node Basico", precio: 20 },
    { id: 2, titulo: "Express API", precio: 35 },
    { id: 3, titulo: "Node Streams", precio: 20 },
    { id: 4, titulo: "SQL Avanzado", precio: 40 },
    { id: 5, titulo: "Node Seguridad", precio: 50 },
  ];

  // Implementa GET /api/v1/cursos

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/api/v1/cursos?q=node&maxPrecio=40&sort=precio&page=1&limit=2`);
    console.log(await r.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
{ ids: [ 1, 3 ], meta: { page: 1, limit: 2, total: 2 } }
```
   - **Validación**: `mustContain`: `[".toLowerCase().includes(", ".toSorted(", ".slice(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica coincidencia parcial, tope de precio, desempate por `id` (`1` antes de `3`) y metadato `total: 2`.
   - **hint**: Filtra primero por `q` y `maxPrecio`, valida `sort` contra `new Set(["id", "precio", "titulo"])`, ordena desempatando con `a.id - b.id` y pagina al final.

---

#### Examen de la Unidad 4: Arquitectura modular REST

- **Título**: Evaluación: Arquitectura modular REST
- **Descripción**: Evalúa la modularización mediante `express.Router()` y `{ mergeParams: true }`, el diseño desacoplado en capas (rutas, controladores, servicios y repositorios), la validación estricta sin dependencias externas y el listado determinista paginado.
- **passingScore**: 70
- **xpReward**: 260
- **Prerequisito**: `U4-L04`

##### Parte 1 — Teoría (6 preguntas)

1. **`exp-u4-q1`** *(Tema: `express.Router()` anidado)*
   - **Enunciado**: Montas `proyectosRouter.use("/:proyectoId/tareas", tareasRouter)`, pero dentro de `tareasRouter` el valor `req.params.proyectoId` llega como `undefined`. ¿Cómo se resuelve?
   - **Opciones**:
     - `A`: Instanciando `express.Router({ mergeParams: true })` en `tareasRouter`.
     - `B`: Cambiando `router.use` por `app.param`.
     - `C`: Leyendo `req.query.proyectoId`.
     - `D`: Añadiendo `express.json({ strict: false })`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Por defecto un `Router` aísla sus parámetros de los del router padre; `{ mergeParams: true }` hereda `req.params` del padre.

2. **`exp-u4-q2`** *(Tema: Responsabilidades de capas)*
   - **Enunciado**: En una arquitectura de 4 capas (Rutas → Controladores → Servicios → Repositorios), ¿qué capa debe contener la regla "no permitir dos cuentas con el mismo correo"?
   - **Opciones**:
     - `A`: El Router mediante `router.param`.
     - `B`: El Servicio, consultando al Repositorio y lanzando un error de dominio si ya existe.
     - `C`: El middleware `express.json()`.
     - `D`: El listener `res.on("finish")`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Las reglas de negocio e invariantes pertenecen a la capa de Servicio, independiente del protocolo HTTP.

3. **`exp-u4-q3`** *(Tema: Validación de objetos JSON)*
   - **Enunciado**: ¿Por qué `typeof req.body === "object" && req.body !== null` no basta para asegurar un objeto clave-valor en JavaScript?
   - **Opciones**:
     - `A`: Porque `typeof "texto"` es `"object"`.
     - `B`: Porque los números devuelven `"object"`.
     - `C`: Porque un arreglo JSON `[]` también cumple ambas condiciones y requiere descartarse con `!Array.isArray(req.body)`.
     - `D`: Porque `express.json()` convierte objetos en `Map`.
   - **Respuesta correcta**: `C`
   - **Explicación**: En JavaScript `typeof [] === "object"`; sin `!Array.isArray(req.body)` un payload `[]` superaría la verificación.

4. **`exp-u4-q4`** *(Tema: Validación numérica estricta)*
   - **Enunciado**: ¿Cuál validación rechaza correctamente `""`, `"10"`, `NaN` e `Infinity`, aceptando únicamente enteros válidos?
   - **Opciones**:
     - `A`: `!isNaN(valor)`
     - `B`: `typeof valor === "number" && Number.isInteger(valor)`
     - `C`: `Number(valor) >= 0`
     - `D`: `Boolean(valor)`
   - **Respuesta correcta**: `B`
   - **Explicación**: `Number.isInteger` devuelve `false` para `NaN`, `Infinity`, decimales y cadenas, y exigir `typeof === "number"` evita cualquier coerción.

5. **`exp-u4-q5`** *(Tema: Orden de etapas en colecciones REST)*
   - **Enunciado**: ¿Cuál es la secuencia correcta al servir `GET /productos?categoria=audio&sort=precio&page=2&limit=5`?
   - **Opciones**:
     - `A`: Paginar → Filtrar → Ordenar.
     - `B`: Ordenar → Paginar → Filtrar.
     - `C`: Filtrar → Ordenar con desempate estable → Paginar.
     - `D`: Mutar el arreglo del repositorio con `.sort()` y devolver todo.
   - **Respuesta correcta**: `C`
   - **Explicación**: Solo filtrando y ordenando primero sobre el conjunto completo se obtienen `total` exacto y páginas consistentes sin saltos ni mutaciones.

6. **`exp-u4-q6`** *(Tema: Versionado de rutas)*
   - **Enunciado**: ¿Cuál es el principal beneficio de agrupar routers bajo `app.use("/api/v1", v1Router)`?
   - **Opciones**:
     - `A`: Duplica la velocidad de `JSON.parse`.
     - `B`: Permite introducir cambios incompatibles en `/api/v2` sin romper a los clientes que consumen `/api/v1`.
     - `C`: Evita tener que validar `req.body`.
     - `D`: Desactiva `server.close()` en producción.
   - **Respuesta correcta**: `B`
   - **Explicación**: El versionado explícito por prefijo aísla contratos de distintas generaciones de API.

##### Parte 2 — Práctica (2 retos integradores)

1. **`exp-u4-p1`** — *Módulo versionado en 4 capas con validación DTO estricta*
   - **Habilidad evaluada**: Integrar `Router` en `/api/v1`, validación sin dependencias, `Controller`, `Service` y `Repository`.
   - **Enunciado**: Implementa `crearModuloMiembros()`:
     - Validador estricto para `POST /`: exige objeto plano sin propiedades extra fuera de `["email", "rol"]`, `email` válido con `@` y `rol` en `["lector", "editor"]` (si falla, `400`).
     - Servicio: rechaza `email` duplicado con `AppError(409, "EMAIL_DUPLICADO")`.
     - Controlador + Router: `POST /` responde `201` con `{ id, email, rol }`.
     Móntalo en `/api/v1/miembros` y verifica `400`, `201` y `409`.
   - **initialCode**:
```javascript
const express = require("express");

class AppError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

// Implementa crearModuloMiembros() con validador, repo, service, controller y router

async function main() {
  const app = express();
  app.use(express.json());
  app.use("/api/v1/miembros", crearModuloMiembros());
  app.use((err, _req, res, _next) => res.status(err.status ?? 500).json({ code: err.code ?? "ERR" }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/api/v1/miembros`;
    const rBad = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "a@b.cl", rol: "lector", extra: 1 }) });
    const rOk = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "a@b.cl", rol: "lector" }) });
    const rDup = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "a@b.cl", rol: "editor" }) });
    console.log(rBad.status, rOk.status, (await rOk.json()).id, rDup.status, (await rDup.json()).code);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 201 1 409 EMAIL_DUPLICADO
```
   - **Validación**: `mustContain`: `["express.Router()", "EMAIL_DUPLICADO", "Object.keys(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica rechazo de campos extra y unicidad de `email` en el servicio.
   - **hint**: En el middleware validador comprueba `!Array.isArray(req.body)`, claves permitidas `new Set(["email", "rol"])` y luego delega al controlador.

2. **`exp-u4-p2`** — *Subrecurso anidado con `mergeParams`, filtrado y paginación determinista*
   - **Habilidad evaluada**: Combinar routers anidados `{ mergeParams: true }` con filtrado y paginación estable por `id`.
   - **Enunciado**: Implementa `GET /api/v1/proyectos/:proyectoId/tareas` usando `proyectosRouter` y `tareasRouter({ mergeParams: true })`. Filtra las tareas del `proyectoId` solicitado, soporta `?estado=abierta|hecha`, ordena por `id` ascendente y pagina con `?page` y `?limit` (defecto `1` y `2`), devolviendo `{ proyectoId, ids, total }`.
   - **initialCode**:
```javascript
const express = require("express");

const TAREAS = [
  { id: 4, proyectoId: "p1", estado: "abierta" },
  { id: 1, proyectoId: "p1", estado: "abierta" },
  { id: 2, proyectoId: "p2", estado: "abierta" },
  { id: 3, proyectoId: "p1", estado: "hecha" },
  { id: 5, proyectoId: "p1", estado: "abierta" },
];

async function main() {
  const app = express();
  // Crea proyectosRouter y tareasRouter({ mergeParams: true }) y móntalos en /api/v1/proyectos

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/api/v1/proyectos/p1/tareas?estado=abierta&page=2&limit=2`);
    console.log(await r.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
{ proyectoId: 'p1', ids: [ 5 ], total: 3 }
```
   - **Validación**: `mustContain`: `["mergeParams: true", ".filter(", ".toSorted(", ".slice(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba lectura de `req.params.proyectoId`, orden determinista `[1, 4, 5]` y página 2 `[5]`.
   - **hint**: Filtra primero por `t.proyectoId === req.params.proyectoId` y `estado`, ordena con `.toSorted((a, b) => a.id - b.id)` y corta con `.slice(...)`.

---

### Unidad 5: Persistencia y manejo de datos (`persistencia-y-datos`)

#### Lección U5-L01: Repositorio CRUD completo en memoria con invariantes e idempotencia (`Map` con salida ordenada)

- **Código**: `U5-L01`
- **Título**: Repositorio CRUD completo en memoria con invariantes e idempotencia (`Map` con salida ordenada)
- **previousTitles**: `[]`
- **Duración estimada**: 15 min
- **xpReward**: 200
- **Prerequisito**: `U4-L04` (+ Examen U4)

##### Objetivo pedagógico
Implementar un repositorio CRUD completo respaldado por `Map`, garantizando invariantes de dominio (claves únicas, copias defensivas para evitar mutación externa), salida ordenada determinista y soporte de idempotencia en operaciones de escritura.

##### Contexto práctico
Antes de conectar una base de datos externa, el patrón Repositorio en memoria permite probar contratos completos en milisegundos y exige respetar las mismas garantías que un motor relacional: unicidad, aislamiento de referencias e idempotencia ante reintentos de red.

##### Teoría detallada
Un **repositorio basado en `Map`** ofrece búsqueda, inserción y borrado en tiempo `O(1)` por clave primaria, evitando recorridos lineales sobre arreglos. Sin embargo, para que se comporte como una capa de datos confiable debe cumplir cuatro reglas:
1. **Copias defensivas (`structuredClone` o copia plana)**: nunca devuelvas la referencia directa almacenada dentro del `Map`. Si el llamador modifica `registro.nombre = "X"` sin pasar por `update()`, corrompería el estado interno sin validar invariantes.
2. **Salida ordenada determinista**: aunque `Map` recuerda el orden de inserción, las listas devueltas por `findAll()` deben ordenarse explícitamente por `id` (`[...this.#datos.values()].sort((a, b) => a.id - b.id)`) para garantizar respuestas reproducibles.
3. **Invariantes explícitas**: antes de confirmar un cambio, el repositorio valida restricciones estructurales (por ejemplo, impedir saldo negativo o email duplicado usando un índice secundario `Map<email, id>`).
4. **Idempotencia mediante `Idempotency-Key`**: si un cliente reintenta `POST /pagos` por un corte de red enviando la misma cabecera `Idempotency-Key`, el servidor devuelve el resultado previamente guardado en lugar de crear un cargo duplicado.

##### Comparación / Errores comunes
- **Devolver referencias internas del `Map` sin clonar**: permite que un controlador o middleware mute los datos persistidos por accidente.
- **Reutilizar IDs eliminados (`size + 1`) tras un `DELETE`**: si hay 3 elementos, borras el `#2` (`size` pasa a `2`) y creas otro con `size + 1`, sobrescribes el `#3`. Usa un contador monotónico `nextId++`.
- **Implementar `PUT` sin conservar la clave primaria ni validar existencia**: `PUT` debe validar o crear deterministamente sin corromper índices secundarios.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Índice primario + secundario**: `registros` (`Map<id, entidad>`) y `porEmail` (`Map<email, id>`) se mantienen sincronizados.
2. **Clonación defensiva**: al leer o guardar, `structuredClone` aísla el objeto en memoria del exterior.
3. **Llave de idempotencia**: `POST` revisa `idempotencyCache.get(clave)`; si existe, retorna inmediatamente el mismo recurso con el mismo `id`.
4. **Lectura ordenada**: `findAll()` extrae los valores, los clona y los ordena por `id` ascendente.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u5-l1-example-1`) — Repositorio CRUD con `Map`, contador monotónico y copias defensivas**
Demuestra creación, lectura aislada (inmune a mutaciones externas), actualización, borrado seguro sin colisión de IDs y listado ordenado.
```javascript
class RepositorioNotas {
  #items = new Map();
  #nextId = 1;

  create({ titulo }) {
    const item = { id: this.#nextId++, titulo };
    this.#items.set(item.id, structuredClone(item));
    return structuredClone(item);
  }

  findById(id) {
    const encontrado = this.#items.get(id);
    return encontrado ? structuredClone(encontrado) : null;
  }

  findAll() {
    return [...this.#items.values()]
      .sort((a, b) => a.id - b.id)
      .map((x) => structuredClone(x));
  }

  delete(id) {
    return this.#items.delete(id);
  }
}

const repo = new RepositorioNotas();
const n1 = repo.create({ titulo: "Uno" });
const n2 = repo.create({ titulo: "Dos" });
n1.titulo = "MUTADO_FUERA";
repo.delete(1);
const n3 = repo.create({ titulo: "Tres" });

console.log("n1 en repo:", repo.findById(1));
console.log("n2 intacto:", repo.findById(2));
console.log("n3 id monotónico:", n3.id);
console.log("Lista:", repo.findAll().map((x) => `${x.id}:${x.titulo}`).join(","));
```
`expectedOutput`:
```text
n1 en repo: null
n2 intacto: { id: 2, titulo: 'Dos' }
n3 id monotónico: 3
Lista: 2:Dos,3:Tres
```

**Ejemplo 2 (`exp-u5-l1-example-2`) — Endpoint `POST` idempotente con `Idempotency-Key`**
Evita duplicar cobros cuando un cliente repite la misma solicitud con idéntica clave de idempotencia.
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  const pagos = new Map();
  const llaves = new Map();
  let seq = 1;

  app.post("/pagos", (req, res) => {
    const key = req.get("Idempotency-Key");
    if (!key) return res.status(400).json({ error: "Falta Idempotency-Key" });
    if (llaves.has(key)) {
      return res.status(200).json({ repetido: true, pago: structuredClone(llaves.get(key)) });
    }
    const pago = { id: seq++, monto: req.body.monto };
    pagos.set(pago.id, pago);
    llaves.set(key, pago);
    return res.status(201).json({ repetido: false, pago: structuredClone(pago) });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/pagos`;
    const r1 = await fetch(url, { method: "POST", headers: { "content-type": "application/json", "idempotency-key": "k-10" }, body: JSON.stringify({ monto: 50 }) });
    const r2 = await fetch(url, { method: "POST", headers: { "content-type": "application/json", "idempotency-key": "k-10" }, body: JSON.stringify({ monto: 50 }) });
    console.log(r1.status, await r1.json());
    console.log(r2.status, await r2.json());
    console.log("Total almacenados:", pagos.size);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
201 { repetido: false, pago: { id: 1, monto: 50 } }
200 { repetido: true, pago: { id: 1, monto: 50 } }
Total almacenados: 1
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u5-l1-ex1` — Contador monotónico tras eliminaciones en `Map`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Generar claves primarias secuenciales sin colisionar después de eliminar elementos.
   - **Enunciado**: Completa `RepoBasico` usando un `Map` y un contador `nextId = 1` para `crear(nombre)` y `borrar(id)`. Inserta `"A"` y `"B"`, borra el `id: 1`, inserta `"C"` e imprime los IDs restantes ordenados.
   - **initialCode**:
```javascript
class RepoBasico {
  constructor() {
    this.datos = new Map();
    this.nextId = 1;
  }
  crear(nombre) {
    // Inserta con this.nextId++ y devuelve copia
  }
  borrar(id) {
    return this.datos.delete(id);
  }
  listarIds() {
    return [...this.datos.keys()].sort((a, b) => a - b);
  }
}

const r = new RepoBasico();
const a = r.crear("A");
r.crear("B");
r.borrar(a.id);
const c = r.crear("C");
console.log("Creado C id:", c.id, "| Activos:", r.listarIds().join(","));
```
   - **expectedOutput**:
```text
Creado C id: 3 | Activos: 2,3
```
   - **Validación**: `mustContain`: `["new Map()", "this.nextId++", ".set("]` | `mustNotContain`: `["size + 1"]` | `hiddenValidation`: verifica que el tercer registro reciba `id: 3` sin sobrescribir `2`.
   - **hint**: Haz `const item = { id: this.nextId++, nombre }; this.datos.set(item.id, item); return { ...item };`.

2. **`exp-u5-l1-ex2` — Índice secundario único por `slug` e invariante de actualización**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Mantener un índice secundario (`Map<slug, id>`) consistente al insertar y eliminar.
   - **Enunciado**: Implementa `RepoCategorias` con `crear({ slug, nombre })` (lanza error si `slug` ya existe) y `borrarPorSlug(slug)`. Crea `"js"`, intenta crear `"js"` de nuevo (captura el error), borra `"js"`, vuelve a crear `"js"` e imprime su nuevo `id`.
   - **initialCode**:
```javascript
class RepoCategorias {
  #porId = new Map();
  #porSlug = new Map();
  #seq = 1;

  crear({ slug, nombre }) {
    // Valida unicidad de slug y guarda en ambos Map
  }

  borrarPorSlug(slug) {
    // Elimina de #porId y #porSlug
  }
}

const repo = new RepoCategorias();
console.log("1:", repo.crear({ slug: "js", nombre: "JavaScript" }).id);
try {
  repo.crear({ slug: "js", nombre: "Duplicado" });
} catch (e) {
  console.log("Err:", e.message);
}
repo.borrarPorSlug("js");
console.log("2:", repo.crear({ slug: "js", nombre: "JS Renovado" }).id);
```
   - **expectedOutput**:
```text
1: 1
Err: Slug duplicado
2: 2
```
   - **Validación**: `mustContain`: `["#porId", "#porSlug", "Slug duplicado"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba liberación del índice secundario al borrar.
   - **hint**: En `borrarPorSlug(slug)`, busca `const id = this.#porSlug.get(slug);`, y si existe borra `this.#porId.delete(id)` y `this.#porSlug.delete(slug)`.

3. **`exp-u5-l1-ex3` — Proteger invariante contra mutación externa de referencias**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar fugas de referencia mutable desde un repositorio `Map` y sellarlas con `structuredClone`.
   - **Enunciado**: El repositorio `RepoCuentas` devuelve directamente el objeto interno en `obtener(id)` y guarda la referencia externa en `crear()`, permitiendo cambiar el `saldo` a `-500` desde fuera sin pasar por `depositar()`. Sella tanto `crear`, `obtener` como `depositar` usando `structuredClone` y lanza `"Saldo insuficiente"` si el monto resultante fuera negativo.
   - **initialCode**:
```javascript
class RepoCuentas {
  #cuentas = new Map();

  crear(cuenta) {
    this.#cuentas.set(cuenta.id, cuenta);
    return cuenta;
  }

  obtener(id) {
    return this.#cuentas.get(id) ?? null;
  }

  depositar(id, delta) {
    const c = this.#cuentas.get(id);
    c.saldo += delta;
    return c;
  }
}

const repo = new RepoCuentas();
const ext = repo.crear({ id: 1, saldo: 100 });
ext.saldo = -500;
const leida = repo.obtener(1);
leida.saldo = -999;
console.log("Protegido:", repo.obtener(1).saldo);
try {
  repo.depositar(1, -200);
} catch (e) {
  console.log("Invariante:", e.message);
}
```
   - **expectedOutput**:
```text
Protegido: 100
Invariante: Saldo insuficiente
```
   - **Validación**: `mustContain`: `["structuredClone(", "Saldo insuficiente"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que mutar objetos recibidos o retornados nunca altera el estado interno del `Map`.
   - **hint**: Guarda `structuredClone(cuenta)` en `crear`, devuelve `structuredClone(c)` en `obtener` y en `depositar` verifica `if (c.saldo + delta < 0) throw new Error("Saldo insuficiente");` antes de mutar.

4. **`exp-u5-l1-ex4` — Endpoint CRUD completo con idempotencia en `POST` y orden determinista**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar repositorio `Map` con `POST` idempotente, `GET` ordenado, `PUT` y `DELETE` sobre Express.
   - **Enunciado**: Implementa `/api/v1/ordenes` usando un `Map` interno y un registro de `Idempotency-Key`:
     - `POST /`: exige `Idempotency-Key` (`400` si falta); si la clave ya se usó, responde `200` con la orden original; si es nueva crea `{ id, item }` (`201`).
     - `GET /`: devuelve los `id` ordenados ascendentemente en `{ ids }`.
     - `DELETE /:id`: borra por `Number(id)` (`204` o `404`).
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  // Implementa repositorio + rutas en /api/v1/ordenes

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const base = `http://127.0.0.1:${port}/api/v1/ordenes`;
    const r1 = await fetch(base, { method: "POST", headers: { "content-type": "application/json", "idempotency-key": "tx-1" }, body: JSON.stringify({ item: "Monitor" }) });
    const r2 = await fetch(base, { method: "POST", headers: { "content-type": "application/json", "idempotency-key": "tx-1" }, body: JSON.stringify({ item: "Monitor" }) });
    const r3 = await fetch(base, { method: "POST", headers: { "content-type": "application/json", "idempotency-key": "tx-2" }, body: JSON.stringify({ item: "Teclado" }) });
    const rDel = await fetch(`${base}/1`, { method: "DELETE" });
    const rList = await fetch(base);
    console.log(r1.status, r2.status, r3.status, rDel.status, (await rList.json()).ids.join(","));
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
201 200 201 204 2
```
   - **Validación**: `mustContain`: `["new Map()", "Idempotency-Key", "status(204).end()", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica idempotencia (`201` luego `200`) y borrado limpio dejando únicamente `id: 2`.
   - **hint**: Convierte `Number(req.params.id)` en `DELETE /:id` para hacer `ordenes.delete(id)`.

---

#### Lección U5-L02: Persistencia en archivos JSON con `node:fs/promises` en workspace temporal (escritura segura)

- **Código**: `U5-L02`
- **Título**: Persistencia en archivos JSON con `node:fs/promises` en workspace temporal (escritura segura)
- **previousTitles**: `[]`
- **Duración estimada**: 16 min
- **xpReward**: 200
- **Prerequisito**: `U5-L01`

##### Objetivo pedagógico
Persistir colecciones de una API Express en archivos JSON locales usando `node:fs/promises`, aplicando escritura atómica mediante archivo temporal + `rename()`, serialización serializada con cola de promesas para evitar carreras y rutas relativas seguras en el workspace temporal.

##### Contexto práctico
Escribir directamente sobre `datos.json` mientras otra petición lee o el proceso se interrumpe puede dejar el archivo truncado a medio escribir y corrupto para `JSON.parse`. Un patrón de escritura segura protege la integridad de los datos sin necesidad de un motor externo.

##### Teoría detallada
Al persistir estado en archivos JSON dentro del directorio temporal de trabajo, debes resolver tres riesgos clásicos:
1. **Archivo inexistente al primer arranque**: al leer `datos.json`, captura `err.code === "ENOENT"` y devuelve un estado inicial vacío (por ejemplo `[]`) sin fallar.
2. **Corrupción por escritura truncada (escritura atómica)**: en lugar de sobreescribir directamente `datos.json`, escribe primero en un archivo temporal hermano (`datos.json.tmp`), y luego reemplaza atómicamente el destino con `await fs.rename("datos.json.tmp", "datos.json")`.
3. **Condiciones de carrera (*race conditions*) ante peticiones concurrentes**: si dos `POST` leen `[1]` al mismo tiempo, añaden `2` y `3` por separado y escriben ambos, uno sobrescribe al otro (*lost update*). Encadenar las mutaciones sobre una cola de promesas (`this.cola = this.cola.then(() => tarea())`) garantiza ejecución secuencial ordenada en memoria y disco.

##### Comparación / Errores comunes
- **Sobreescribir directo con `fs.writeFile("db.json", ...)` sin archivo temporal**: si falla a mitad de escritura, el JSON queda cortado e ilegible.
- **Lanzar dos mutaciones en archivo simultáneas con `Promise.all` sin cola**: provoca pérdidas de actualizaciones (*lost updates*) porque la segunda lectura ocurre antes de que termine la primera escritura.
- **Usar rutas absolutas fuera del workspace**: viola el aislamiento del sandbox `worker.py` y rompe la portabilidad.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Cola secuencial**: dos peticiones `POST` entran en `cola = cola.then(...)` para ejecutarse una tras otra.
2. **Lectura tolerante**: si `db.json` arroja `ENOENT`, se inicializa `{ nextId: 1, items: [] }`.
3. **Escritura temporal**: la nueva versión serializada se guarda primero en `db.json.tmp`.
4. **Intercambio atómico**: `await fs.rename("db.json.tmp", "db.json")` reemplaza el archivo final en un solo paso del sistema de archivos.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u5-l2-example-1`) — Repositorio JSON con escritura segura (`tmp` + `rename`) y cola secuencial**
Evita corrupción y *lost updates* incluso ante múltiples escrituras simultáneas con `Promise.all`.
```javascript
const fs = require("node:fs/promises");
const path = require("node:path");

class JsonStore {
  #ruta;
  #cola = Promise.resolve();

  constructor(rutaRelativa) {
    this.#ruta = rutaRelativa;
  }

  async #cargar() {
    try {
      const texto = await fs.readFile(this.#ruta, "utf8");
      return JSON.parse(texto);
    } catch (err) {
      if (err.code === "ENOENT") return { nextId: 1, items: [] };
      throw err;
    }
  }

  async #guardarSeguro(estado) {
    await fs.mkdir(path.dirname(this.#ruta), { recursive: true });
    const tmp = `${this.#ruta}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(estado, null, 2), "utf8");
    await fs.rename(tmp, this.#ruta);
  }

  agregar(titulo) {
    const operacion = this.#cola.then(async () => {
      const estado = await this.#cargar();
      const nuevo = { id: estado.nextId++, titulo };
      estado.items.push(nuevo);
      await this.#guardarSeguro(estado);
      return nuevo;
    });
    this.#cola = operacion.catch(() => {});
    return operacion;
  }

  async listar() {
    await this.#cola;
    return (await this.#cargar()).items;
  }
}

async function main() {
  const store = new JsonStore(path.join("datos", "tareas.json"));
  await Promise.all([store.agregar("Uno"), store.agregar("Dos"), store.agregar("Tres")]);
  const todas = await store.listar();
  console.log(todas.map((t) => `${t.id}:${t.titulo}`).join(","));
}

main();
```
`expectedOutput`:
```text
1:Uno,2:Dos,3:Tres
```

**Ejemplo 2 (`exp-u5-l2-example-2`) — Integración de Express con persistencia JSON en disco**
Conecta un endpoint Express `POST` y `GET` sobre `JsonStore`, verificando persistencia real tras recargar el store.
```javascript
const express = require("express");
const fs = require("node:fs/promises");
const path = require("node:path");

async function leerDb(ruta) {
  try {
    return JSON.parse(await fs.readFile(ruta, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function escribirDb(ruta, lista) {
  const tmp = `${ruta}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(lista), "utf8");
  await fs.rename(tmp, ruta);
}

async function main() {
  const app = express();
  app.use(express.json());
  const ruta = path.join(".", "notas_api.json");

  app.post("/notas", async (req, res, next) => {
    try {
      const lista = await leerDb(ruta);
      const item = { id: lista.length + 1, texto: req.body.texto };
      lista.push(item);
      await escribirDb(ruta, lista);
      res.status(201).json(item);
    } catch (e) {
      next(e);
    }
  });

  app.get("/notas", async (_req, res, next) => {
    try {
      res.json(await leerDb(ruta));
    } catch (e) {
      next(e);
    }
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    await fetch(`http://127.0.0.1:${port}/notas`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ texto: "Guardado" }) });
    const r = await fetch(`http://127.0.0.1:${port}/notas`);
    console.log("En disco:", await r.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
En disco: [ { id: 1, texto: 'Guardado' } ]
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u5-l2-ex1` — Escritura atómica con archivo `.tmp` y `fs.rename`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir JSON en un archivo temporal y moverlo sobre el archivo destino con `fs.rename`.
   - **Enunciado**: Completa `guardarAtomico(ruta, datos)` para escribir `JSON.stringify(datos)` en `${ruta}.tmp` y renombrarlo a `ruta`. Úsala sobre `"estado.json"` con `{ version: 1, ok: true }`, léelo después e imprime `version` y `ok`.
   - **initialCode**:
```javascript
const fs = require("node:fs/promises");

async function guardarAtomico(ruta, datos) {
  // Escribe en `${ruta}.tmp` y aplica fs.rename
}

async function main() {
  await guardarAtomico("estado.json", { version: 1, ok: true });
  const leido = JSON.parse(await fs.readFile("estado.json", "utf8"));
  console.log(leido.version, leido.ok);
}

main();
```
   - **expectedOutput**:
```text
1 true
```
   - **Validación**: `mustContain`: `[".tmp", "fs.writeFile(", "fs.rename("]` | `mustNotContain`: `["writeFileSync"]` | `hiddenValidation`: comprueba uso de archivo temporal y `rename`.
   - **hint**: Escribe `const tmp = \`${ruta}.tmp\`; await fs.writeFile(tmp, JSON.stringify(datos), "utf8"); await fs.rename(tmp, ruta);`.

2. **`exp-u5-l2-ex2` — Lectura tolerante ante `ENOENT` e inicialización**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Recuperar `[]` cuando un archivo JSON aún no existe sin propagar `ENOENT`.
   - **Enunciado**: Implementa `agregarRegistro(ruta, registro)` que lea `ruta` (si da `ENOENT`, parte de `[]`), añada `registro`, guarde de forma segura con `.tmp` + `rename` y devuelva la longitud total. Agrega dos registros seguidos en `"eventos/lista.json"`.
   - **initialCode**:
```javascript
const fs = require("node:fs/promises");
const path = require("node:path");

async function agregarRegistro(ruta, registro) {
  // Crea carpeta si falta, lee con manejo ENOENT, agrega registro y guarda con .tmp + rename
}

async function main() {
  const ruta = path.join("eventos", "lista.json");
  console.log("Total 1:", await agregarRegistro(ruta, { tipo: "inicio" }));
  console.log("Total 2:", await agregarRegistro(ruta, { tipo: "fin" }));
}

main();
```
   - **expectedOutput**:
```text
Total 1: 1
Total 2: 2
```
   - **Validación**: `mustContain`: `["ENOENT", "mkdir(", "recursive: true", "fs.rename("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica creación automática de subcarpeta y acumulación en disco.
   - **hint**: Haz `await fs.mkdir(path.dirname(ruta), { recursive: true });` antes de escribir el `.tmp`.

3. **`exp-u5-l2-ex3` — Reparar *lost update* con cola secuencial de promesas**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Serializar operaciones concurrentes de lectura-modificación-escritura sobre un mismo archivo JSON.
   - **Enunciado**: Al ejecutar `Promise.all([incrementar(), incrementar(), incrementar()])` contra `"contador.json"`, las lecturas simultáneas leen `0` y terminan guardando `1` en vez de `3`. Añade una cola `cola = cola.then(...)` en `incrementarSeguro` para serializar las tres operaciones y lograr `3`.
   - **initialCode**:
```javascript
const fs = require("node:fs/promises");

let cola = Promise.resolve();

async function incrementar() {
  let actual = 0;
  try {
    actual = JSON.parse(await fs.readFile("contador.json", "utf8")).valor;
  } catch (e) {
    if (e.code !== "ENOENT") throw e;
  }
  const nuevo = actual + 1;
  await fs.writeFile("contador.json", JSON.stringify({ valor: nuevo }), "utf8");
  return nuevo;
}

function incrementarSeguro() {
  // Serializa las llamadas sobre `cola`
  return incrementar();
}

async function main() {
  await Promise.all([incrementarSeguro(), incrementarSeguro(), incrementarSeguro()]);
  const final = JSON.parse(await fs.readFile("contador.json", "utf8"));
  console.log("Final:", final.valor);
}

main();
```
   - **expectedOutput**:
```text
Final: 3
```
   - **Validación**: `mustContain`: `["cola = cola.then(", "incrementar()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que los 3 incrementos concurrentes se ejecuten en serie y resulten en `3`.
   - **hint**: Usa `const p = cola.then(() => incrementar()); cola = p.catch(() => {}); return p;`.

4. **`exp-u5-l2-ex4` — Endpoint Express respaldado por archivo JSON y recuperación tras reinicio**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar rutas Express (`POST` y `GET`), cola segura de escritura atómica y verificación entre dos instancias de `app`.
   - **Enunciado**: Crea `crearAppTareas(rutaArchivo)` que devuelva una app Express con `POST /tareas` (`201`) y `GET /tareas` (`200`) persistiendo en `rutaArchivo` con escritura atómica. Levanta una primera instancia en `127.0.0.1:0`, crea `"Deploy"`, ciérrala, levanta una segunda instancia leyendo el mismo archivo y comprueba que `"Deploy"` sigue persistido.
   - **initialCode**:
```javascript
const express = require("express");
const fs = require("node:fs/promises");

function crearAppTareas(rutaArchivo) {
  const app = express();
  app.use(express.json());
  // Implementa lectura/escritura segura con cola y rutas POST /tareas y GET /tareas
  return app;
}

async function conServidor(app, fn) {
  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();
  try {
    return await fn(`http://127.0.0.1:${port}`);
  } finally {
    server.close();
  }
}

async function main() {
  const archivo = "tareas_persistentes.json";
  await conServidor(crearAppTareas(archivo), async (base) => {
    await fetch(`${base}/tareas`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ titulo: "Deploy" }),
    });
  });

  await conServidor(crearAppTareas(archivo), async (base) => {
    const r = await fetch(`${base}/tareas`);
    const lista = await r.json();
    console.log("Tras reinicio:", lista.length, lista[0].titulo);
  });
}

main();
```
   - **expectedOutput**:
```text
Tras reinicio: 1 Deploy
```
   - **Validación**: `mustContain`: `["fs.rename(", ".tmp", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica persistencia real en archivo entre el cierre de la primera app y el arranque de la segunda.
   - **hint**: Cada `POST /tareas` encola la lectura/escritura atómica con `.tmp` + `fs.rename` y responde `201` con `{ id, titulo }`.

---

#### Lección U5-L03: Persistencia relacional ligera y consultas parametrizadas seguras

- **Código**: `U5-L03`
- **Título**: Persistencia relacional ligera y consultas parametrizadas seguras
- **previousTitles**: `[]`
- **Duración estimada**: 16 min
- **xpReward**: 220
- **Prerequisito**: `U5-L02`

##### Objetivo pedagógico
Comprender cómo prevenir la inyección SQL separando la plantilla de consulta de los valores mediante parámetros posicionales (`$1`, `$2`), diseñar un motor de repositorio tabular parametrizado ejecutable en Node 20 puro y entender su equivalencia directa con `node-postgres` (`pg`) y Prisma ORM.

##### Contexto práctico
En el sandbox de Node 20 no están instalados drivers nativos ni motores externos (`pg`, `better-sqlite3` o Prisma), pero el principio de seguridad es idéntico: **nunca concatenes entrada del usuario dentro de una consulta**; pasa siempre valores en un arreglo de parámetros vinculados (*prepared bindings*) y valida cualquier nombre de columna contra una lista blanca.

##### Teoría detallada
La **inyección SQL** ocurre cuando el código construye una consulta mezclando datos de usuario como texto ejecutable:
```javascript
// PELIGROSO: si email es "' OR '1'='1", altera la lógica de la consulta
const sql = `SELECT * FROM usuarios WHERE email = '${email}'`;
```
En producción con PostgreSQL (`node-postgres`) o SQLite, el motor compila primero la estructura de la consulta usando marcadores de posición (`$1`, `$2` en PostgreSQL; `?` en SQLite/MySQL) y recibe los valores por separado como datos literales inertes:
```javascript
// SEGURO en pg / node-postgres:
await pool.query("SELECT id, rol FROM usuarios WHERE email = $1 AND activo = $2", [email, true]);
// SEGURO en Prisma ORM (genera consultas parametrizadas automáticamente):
await prisma.usuario.findFirst({ where: { email, activo: true } });
```
Además, las cláusulas que no admiten parámetros en SQL (como nombres de columnas en `ORDER BY ${campo}`) deben protegerse estrictamente mediante una **lista blanca** (`Set` de columnas permitidas).

En esta lección modelamos ese contrato exacto mediante un **almacén tabular parametrizado en Node 20 puro** (`TablaRelacional`) que analiza plantillas con marcadores `$1, $2`, rechaza consultas con concatenación insegura o falta de coincidencia en la aridad de parámetros, aplica restricciones de clave primaria/única y se conecta a Express sin dependencias nativas faltantes.

##### Comparación / Errores comunes
- **Usar template literals `` `... WHERE id = ${req.params.id}` ``**: aunque el driver soporte parámetros, interpolar variables en la plantilla reabre la puerta a inyección SQL.
- **Interpolar el parámetro `sort` del cliente directamente en `ORDER BY`**: los motores SQL no permiten usar `$1` para identificadores de columna; debes validar `sort` contra un `Set` de columnas permitidas.
- **No validar la cantidad de parámetros (`placeholders !== params.length`)**: provoca errores de enlace en tiempo de ejecución o lecturas inconsistentes.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Plantilla estática**: el repositorio define `"SELECT * FROM usuarios WHERE email = $1 AND activo = $2"` con marcadores fijos.
2. **Arreglo de bindings**: los valores `[req.query.email, true]` viajan aparte como literales puros (nunca se interpretan como sintaxis SQL).
3. **Validación estructural**: el adaptador verifica que la plantilla no contenga comillas concatenadas y que `params.length === 2`.
4. **Ejecución segura**: aunque `email` contenga `"' OR '1'='1"`, se compara literalmente como texto y devuelve cero filas falsas.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u5-l3-example-1`) — Motor de consultas parametrizadas `$1, $2` resistente a inyección**
Modela un almacén tabular en Node 20 con vinculación estricta de parámetros posicionales.
```javascript
class AlmacenTabular {
  #filas = [];

  insertar(fila) {
    if (this.#filas.some((f) => f.email === fila.email)) {
      throw new Error("UNIQUE_VIOLATION: email");
    }
    this.#filas.push(structuredClone(fila));
  }

  query(sqlTemplate, params = []) {
    const placeholders = sqlTemplate.match(/\$\d+/g) ?? [];
    if (placeholders.length !== params.length) {
      throw new Error("PARAM_COUNT_MISMATCH");
    }
    if (sqlTemplate === "SELECT id, email, rol FROM usuarios WHERE email = $1 AND activo = $2") {
      const [email, activo] = params;
      return this.#filas
        .filter((f) => f.email === email && f.activo === activo)
        .map(({ id, email: e, rol }) => ({ id, email: e, rol }));
    }
    throw new Error("UNSUPPORTED_PREPARED_STATEMENT");
  }
}

const db = new AlmacenTabular();
db.insertar({ id: 1, email: "ada@dev.io", rol: "admin", activo: true });

const intentoInyeccion = "' OR '1'='1";
const rMal = db.query("SELECT id, email, rol FROM usuarios WHERE email = $1 AND activo = $2", [intentoInyeccion, true]);
const rOk = db.query("SELECT id, email, rol FROM usuarios WHERE email = $1 AND activo = $2", ["ada@dev.io", true]);
console.log("Inyeccion filas:", rMal.length);
console.log("Valido:", rOk);
```
`expectedOutput`:
```text
Inyeccion filas: 0
Valido: [ { id: 1, email: 'ada@dev.io', rol: 'admin' } ]
```

**Ejemplo 2 (`exp-u5-l3-example-2`) — Repositorio parametrizado conectado a Express con lista blanca de ordenamiento**
Combina validación de identificadores de columna (`ORDER BY` seguro) y parámetros vinculados en `GET /api/v1/clientes`.
```javascript
const express = require("express");

const COLUMNAS_SEGURAS = new Set(["id", "nombre"]);

function crearClienteRepo() {
  const tabla = [
    { id: 2, nombre: "Zoe", pais: "AR" },
    { id: 1, nombre: "Ana", pais: "CL" },
    { id: 3, nombre: "Mia", pais: "CL" },
  ];

  return {
    buscarPorPais({ pais, orderBy = "id" }) {
      if (!COLUMNAS_SEGURAS.has(orderBy)) {
        const err = new Error("Columna de orden no permitida");
        err.status = 400;
        throw err;
      }
      // Equivalente en pg: SELECT id, nombre, pais FROM clientes WHERE pais = $1 ORDER BY <whitelist> ASC
      return tabla
        .filter((r) => r.pais === pais)
        .toSorted((a, b) => (orderBy === "nombre" ? a.nombre.localeCompare(b.nombre) : a.id - b.id));
    },
  };
}

async function main() {
  const app = express();
  const repo = crearClienteRepo();

  app.get("/api/v1/clientes", (req, res, next) => {
    try {
      const filas = repo.buscarPorPais({
        pais: req.query.pais ?? "CL",
        orderBy: req.query.sort ?? "id",
      });
      res.json({ filas });
    } catch (e) {
      next(e);
    }
  });

  app.use((err, _req, res, _next) => res.status(err.status ?? 500).json({ error: err.message }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rBad = await fetch(`http://127.0.0.1:${port}/api/v1/clientes?pais=CL&sort=id;DROP`);
    const rOk = await fetch(`http://127.0.0.1:${port}/api/v1/clientes?pais=CL&sort=nombre`);
    console.log(rBad.status, (await rBad.json()).error);
    console.log(rOk.status, (await rOk.json()).filas.map((f) => f.nombre).join(","));
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
400 Columna de orden no permitida
200 Ana,Mia
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u5-l3-ex1` — Validar aridad de marcadores `$1, $2` antes de consultar**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Comprobar que la cantidad de placeholders `$n` coincida exactamente con `params.length`.
   - **Enunciado**: Completa `prepararConsulta(sql, params)` para que cuente los marcadores únicos `/\$\d+/g` en `sql`; si no coincide con `params.length`, lanza `Error("Aridad invalida")`, y si coincide devuelve `{ sql, params }`.
   - **initialCode**:
```javascript
function prepararConsulta(sql, params) {
  // Verifica que el número de placeholders $n en sql coincida con params.length
}

try {
  prepararConsulta("SELECT * FROM usuarios WHERE id = $1 AND rol = $2", [5]);
} catch (e) {
  console.log("Error:", e.message);
}
const ok = prepararConsulta("SELECT * FROM usuarios WHERE id = $1 AND rol = $2", [5, "admin"]);
console.log("OK:", ok.params.join(":"));
```
   - **expectedOutput**:
```text
Error: Aridad invalida
OK: 5:admin
```
   - **Validación**: `mustContain`: `["match(", "params.length", "Aridad invalida"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica conteo correcto de marcadores y lanzamiento de error ante desajuste.
   - **hint**: Usa `const marcas = new Set(sql.match(/\$\d+/g) ?? []);` y compara `marcas.size !== params.length`.

2. **`exp-u5-l3-ex2` — Lista blanca de identificadores para `ORDER BY` seguro**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Proteger cláusulas de columna/dirección que no admiten parámetros SQL posicionales.
   - **Enunciado**: Implementa `construirOrdenSeguro(columna, direccion)` aceptando solo columnas en `["id", "precio", "creado_en"]` y direcciones en `["ASC", "DESC"]` (insensible a minúsculas en dirección, normalizada a mayúsculas). Si algo no está permitido lanza `Error("Orden no permitido")`.
   - **initialCode**:
```javascript
function construirOrdenSeguro(columna, direccion = "asc") {
  // Valida columna y direccion contra Sets permitidos
}

console.log(construirOrdenSeguro("precio", "desc"));
try {
  construirOrdenSeguro("precio; DELETE FROM items", "ASC");
} catch (e) {
  console.log("Bloqueado:", e.message);
}
```
   - **expectedOutput**:
```text
ORDER BY precio DESC
Bloqueado: Orden no permitido
```
   - **Validación**: `mustContain`: `["new Set(", "Orden no permitido", "ORDER BY"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica bloqueo de intento de inyección en nombre de columna.
   - **hint**: Normaliza `const dir = String(direccion).toUpperCase();` y valida ambos conjuntos con `.has(...)`.

3. **`exp-u5-l3-ex3` — Migrar consulta concatenada vulnerable a consulta parametrizada**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar una vulnerabilidad de concatenación de cadenas en consulta y reemplazarla por plantilla `$1` + arreglo de bindings.
   - **Enunciado**: El endpoint `GET /buscar-usuario` concatena `req.query.email` directamente en la consulta y el adaptador `db.ejecutarSeguro` la rechaza por insegura. Corrige el handler para llamar `db.ejecutarSeguro("SELECT id, nombre FROM usuarios WHERE email = $1", [email])`.
   - **initialCode**:
```javascript
const express = require("express");

const db = {
  filas: [{ id: 1, nombre: "Elena", email: "elena@dev.io" }],
  ejecutarSeguro(sql, params = []) {
    if (sql !== "SELECT id, nombre FROM usuarios WHERE email = $1" || params.length !== 1) {
      throw new Error("Consulta no parametrizada o insegura");
    }
    return this.filas.filter((f) => f.email === params[0]);
  },
};

async function main() {
  const app = express();

  app.get("/buscar-usuario", (req, res) => {
    const email = req.query.email ?? "";
    // Bug: concatenación insegura
    const sql = `SELECT id, nombre FROM usuarios WHERE email = '${email}'`;
    const rows = db.ejecutarSeguro(sql);
    res.json({ rows });
  });

  app.use((err, _req, res, _next) => res.status(500).json({ error: err.message }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rMal = await fetch(`http://127.0.0.1:${port}/buscar-usuario?email=${encodeURIComponent("' OR '1'='1")}`);
    const rOk = await fetch(`http://127.0.0.1:${port}/buscar-usuario?email=elena@dev.io`);
    console.log(rMal.status, (await rMal.json()).rows.length);
    console.log(rOk.status, (await rOk.json()).rows[0].nombre);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 0
200 Elena
```
   - **Validación**: `mustContain`: `["WHERE email = $1", "[email]", "server.close()"]` | `mustNotContain`: `["'${email}'"]` | `hiddenValidation`: verifica que el intento `' OR '1'='1` devuelva `0` filas en `200` sin lanzar error de consulta insegura.
   - **hint**: Reemplaza el template literal por `db.ejecutarSeguro("SELECT id, nombre FROM usuarios WHERE email = $1", [email])`.

4. **`exp-u5-l3-ex4` — Repositorio relacional con integridad referencial (`autores` ↔ `libros`)**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Modelar claves foráneas, consultas parametrizadas por relación y rechazo de inserciones huérfanas desde Express.
   - **Enunciado**: Implementa un almacén ligero con `autores` (`Map<id, autor>`) y `libros` (`Map<id, libro>`):
     - `POST /libros`: recibe `{ titulo, autorId }`, verifica con consulta parametrizada si existe `autorId` en `autores` (si no existe responde `400` `{ error: "FK_AUTOR_INEXISTENTE" }`), inserta y responde `201`.
     - `GET /autores/:id/libros`: devuelve los libros del autor ordenados por `id` en `{ libros }`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json());
  const autores = new Map([[1, { id: 1, nombre: "Martin" }]]);
  const libros = new Map();
  let seq = 1;

  // Implementa POST /libros (validando FK autorId) y GET /autores/:id/libros

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rBad = await fetch(`http://127.0.0.1:${port}/libros`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ titulo: "Huerfano", autorId: 99 }),
    });
    const rOk = await fetch(`http://127.0.0.1:${port}/libros`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ titulo: "Clean API", autorId: 1 }),
    });
    const rList = await fetch(`http://127.0.0.1:${port}/autores/1/libros`);
    console.log(rBad.status, (await rBad.json()).error);
    console.log(rOk.status, (await rList.json()).libros.map((l) => l.titulo).join(","));
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 FK_AUTOR_INEXISTENTE
201 Clean API
```
   - **Validación**: `mustContain`: `["autores.has(", "FK_AUTOR_INEXISTENTE", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica restricción de integridad referencial antes de insertar el libro.
   - **hint**: Convierte `autorId` con `Number`, comprueba `if (!autores.has(autorId)) return res.status(400).json({ error: "FK_AUTOR_INEXISTENTE" });`.

---

#### Examen de la Unidad 5: Persistencia y manejo de datos

- **Título**: Evaluación: Persistencia y manejo de datos
- **Descripción**: Evalúa el diseño de repositorios `Map` con copias defensivas e idempotencia, persistencia segura en archivos JSON mediante escritura atómica y cola secuencial, y consultas parametrizadas resistentes a inyección SQL.
- **passingScore**: 70
- **xpReward**: 280
- **Prerequisito**: `U5-L03`

##### Parte 1 — Teoría (5 preguntas)

1. **`exp-u5-q1`** *(Tema: Copias defensivas en repositorios)*
   - **Enunciado**: ¿Qué riesgo evitas al devolver `structuredClone(registro)` desde `repo.findById(id)` en memoria?
   - **Opciones**:
     - `A`: Que el código llamador mute directamente propiedades del objeto guardado dentro del `Map` saltándose las reglas del servicio.
     - `B`: Que `JSON.stringify` lance `SyntaxError`.
     - `C`: Que `Map.prototype.get` devuelva un arreglo.
     - `D`: Que el Event Loop bloquee las promesas.
   - **Respuesta correcta**: `A`
   - **Explicación**: Los objetos en JavaScript se pasan por referencia; clonar al entrar y al salir mantiene encapsulada la fuente de verdad en el repositorio.

2. **`exp-u5-q2`** *(Tema: Escritura atómica en `node:fs/promises`)*
   - **Enunciado**: ¿Por qué se escribe primero en `db.json.tmp` y luego se ejecuta `await fs.rename("db.json.tmp", "db.json")`?
   - **Opciones**:
     - `A`: Porque `fs.writeFile` no soporta cadenas JSON.
     - `B`: Para comprimir el archivo automáticamente en formato gzip.
     - `C`: Para evitar que un fallo a mitad de escritura deje corrupto o truncado el archivo principal `db.json`.
     - `D`: Porque `fs.rename` ejecuta consultas SQL en segundo plano.
   - **Respuesta correcta**: `C`
   - **Explicación**: Si el proceso cae mientras escribe el archivo temporal, `db.json` permanece intacto; `rename` reemplaza la referencia de forma atómica una vez completado el volcado.

3. **`exp-u5-q3`** *(Tema: Concurrencia en archivos JSON)*
   - **Enunciado**: Dos peticiones `POST` llegan simultáneamente, ambas leen `items.json` con `2` elementos, cada una añade un elemento y ambas escriben el archivo. ¿Qué sucede si no usas una cola secuencial?
   - **Opciones**:
     - `A`: Node fusiona ambos arreglos JSON automáticamente.
     - `B`: La segunda escritura sobrescribe la primera y se pierde uno de los registros (*lost update*).
     - `C`: Se lanza automáticamente un código HTTP `409`.
     - `D`: `fs.readFile` espera a que termine el primer `writeFile`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Sin serialización mediante una cola de promesas, operaciones intercaladas de lectura-modificación-escritura producen condiciones de carrera.

4. **`exp-u5-q4`** *(Tema: Consultas parametrizadas vs concatenación)*
   - **Enunciado**: ¿Por qué `pool.query("SELECT * FROM users WHERE email = $1", [email])` previene la inyección SQL?
   - **Opciones**:
     - `A`: Porque elimina automáticamente todos los símbolos `@` y comillas del `email`.
     - `B`: Porque ejecuta la consulta en el navegador del cliente.
     - `C`: Porque separa la estructura compilada de la consulta de los datos literales en `$1`, impidiendo que el valor altere la sintaxis SQL.
     - `D`: Porque cifra la tabla entera con SHA-256.
   - **Respuesta correcta**: `C`
   - **Explicación**: Los parámetros posicionales se envían fuera de banda respecto a la gramática SQL y nunca se interpretan como comandos o operadores lógicos.

5. **`exp-u5-q5`** *(Tema: Idempotencia en `POST`)*
   - **Enunciado**: Si un cliente reintenta un `POST /pagos` enviando la misma cabecera `Idempotency-Key` que ya fue procesada con éxito, ¿qué debe hacer el endpoint?
   - **Opciones**:
     - `A`: Crear un segundo pago idéntico con un nuevo `id`.
     - `B`: Devolver la respuesta almacenada para esa clave sin duplicar la transacción.
     - `C`: Borrar el pago anterior y fallar con `500`.
     - `D`: Ignorar la cabecera y responder `204`.
   - **Respuesta correcta**: `B`
   - **Explicación**: La clave de idempotencia permite que reintentos seguros ante cortes de red devuelvan el mismo resultado sin duplicar efectos secundarios.

##### Parte 2 — Práctica (2 retos integradores)

1. **`exp-u5-p1`** — *Repositorio persistente JSON con cola segura e idempotencia*
   - **Habilidad evaluada**: Combinar escritura atómica en archivo JSON, cola secuencial e idempotencia por `Idempotency-Key` en Express.
   - **Enunciado**: Construye `POST /api/v1/recibos` respaldado por `"recibos.json"`:
     - Exige cabecera `Idempotency-Key` (`400` si falta) y `monto` numérico `> 0`.
     - Si la clave ya existe en disco, responde `200` con el recibo existente; si es nueva, asigna `id` incremental, persiste con `.tmp` + `fs.rename` dentro de una cola secuencial y responde `201`.
     Envía dos peticiones simultáneas con claves `"r-1"` y `"r-2"` más un reintento de `"r-1"`, e imprime el contenido final leído desde `"recibos.json"`.
   - **initialCode**:
```javascript
const express = require("express");
const fs = require("node:fs/promises");

async function main() {
  const app = express();
  app.use(express.json());
  const archivo = "recibos.json";
  let cola = Promise.resolve();

  // Implementa POST /api/v1/recibos con cola, lectura ENOENT y escritura .tmp + rename

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/api/v1/recibos`;
    const [a, b] = await Promise.all([
      fetch(url, { method: "POST", headers: { "content-type": "application/json", "idempotency-key": "r-1" }, body: JSON.stringify({ monto: 30 }) }),
      fetch(url, { method: "POST", headers: { "content-type": "application/json", "idempotency-key": "r-2" }, body: JSON.stringify({ monto: 45 }) }),
    ]);
    const c = await fetch(url, { method: "POST", headers: { "content-type": "application/json", "idempotency-key": "r-1" }, body: JSON.stringify({ monto: 30 }) });
    const disco = JSON.parse(await fs.readFile(archivo, "utf8"));
    console.log(a.status, b.status, c.status, disco.length);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
201 201 200 2
```
   - **Validación**: `mustContain`: `["Idempotency-Key", "fs.rename(", ".tmp", "cola =", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica ausencia de pérdida de datos bajo `Promise.all` y respuesta `200` en el reintento.
   - **hint**: Encadena cada escritura en `cola` usando `const p = cola.then(async () => { ... }); cola = p.catch(() => {});` y verifica `lista.find((x) => x.key === key)` dentro de la sección serializada.

2. **`exp-u5-p2`** — *Adaptador de consultas parametrizadas con lista blanca y validación*
   - **Habilidad evaluada**: Integrar consultas parametrizadas `$1, $2`, lista blanca de columnas para `ORDER BY` y endpoint de consulta seguro.
   - **Enunciado**: Implementa `consultarProductos({ categoria, maxPrecio, sortBy })` sobre un almacén tabular que verifique plantilla fija con 2 marcadores (`$1, $2`), restrinja `sortBy` a `["id", "precio"]` (`400` si no), filtre por `categoria` y `precio <= maxPrecio`, y ordene deterministamente. Conéctalo a `GET /api/v1/productos`.
   - **initialCode**:
```javascript
const express = require("express");

const PRODUCTOS = [
  { id: 3, categoria: "red", precio: 25 },
  { id: 1, categoria: "red", precio: 10 },
  { id: 2, categoria: "red", precio: 60 },
  { id: 4, categoria: "pc", precio: 20 },
];

// Implementa consultarProductos({ categoria, maxPrecio, sortBy })

async function main() {
  const app = express();
  app.get("/api/v1/productos", (req, res, next) => {
    try {
      const filas = consultarProductos({
        categoria: req.query.categoria ?? "red",
        maxPrecio: Number(req.query.maxPrecio ?? 100),
        sortBy: req.query.sortBy ?? "id",
      });
      res.json({ ids: filas.map((f) => f.id) });
    } catch (e) {
      next(e);
    }
  });
  app.use((err, _req, res, _next) => res.status(err.status ?? 500).json({ error: err.message }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rBad = await fetch(`http://127.0.0.1:${port}/api/v1/productos?sortBy=drop`);
    const rOk = await fetch(`http://127.0.0.1:${port}/api/v1/productos?categoria=red&maxPrecio=30&sortBy=precio`);
    console.log(rBad.status, rOk.status, (await rOk.json()).ids.join(","));
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 200 1,3
```
   - **Validación**: `mustContain`: `["new Set(", "$1", "$2", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica rechazo `400` ante columna no permitida y orden por `precio` correcto (`10` antes de `25`).
   - **hint**: Valida `sortBy` contra `new Set(["id", "precio"])`, lanza error con `.status = 400` si falla y verifica aridad de `$1, $2` en tu función ejecutora interna.

---

### Unidad 6: Seguridad y autenticación en Express (`seguridad-y-autenticacion-express`)

#### Lección U6-L01: Cabeceras defensivas, límites de body (`express.json({ limit })`) y prevención de exposición de stack traces

- **Código**: `U6-L01`
- **Título**: Cabeceras defensivas, límites de body (`express.json({ limit })`) y prevención de exposición de stack traces
- **previousTitles**: `[]`
- **Duración estimada**: 14 min
- **xpReward**: 220
- **Prerequisito**: `U5-L03` (+ Examen U5)

##### Objetivo pedagógico
Endurecer una aplicación Express 4 sin dependencias externas desactivando la cabecera `X-Powered-By`, añadiendo cabeceras HTTP defensivas estándar, acotando el tamaño máximo de payload JSON con `express.json({ limit })` y ocultando detalles internos o *stack traces* en respuestas de error.

##### Contexto práctico
Por defecto Express revela su firma en `X-Powered-By: Express`, acepta JSON de tamaño elevado y, en modo desarrollo, su manejador por defecto imprime *stack traces* completos al cliente exponiendo rutas de archivos y versiones de librerías.

##### Teoría detallada
Endurecer (*hardening*) un servidor Express requiere cuatro medidas inmediatas:
1. **Ocultar huella tecnológica**: `app.disable("x-powered-by");` evita anunciar al mundo que usas Express.
2. **Cabeceras de seguridad equivalentes al núcleo de Helmet**: mediante un middleware inicial con `res.set(...)` enviamos:
   - `X-Content-Type-Options: nosniff` (impide al navegador adivinar tipos MIME).
   - `X-Frame-Options: DENY` (bloquea *clickjacking* dentro de `<iframe>`).
   - `Referrer-Policy: no-referrer` (evita filtrar URLs internas en cabeceras `Referer`).
3. **Límite estricto de cuerpo JSON**: `app.use(express.json({ limit: "1kb" }))` protege la memoria frente a payloads gigantes; si el cliente supera el límite, Express genera un error con `err.type === "entity.too.large"` y `status === 413` (*Payload Too Large*).
4. **Sanitización de errores `500`**: el manejador de errores nunca debe incluir `err.stack` ni mensajes de sistema en la respuesta JSON de producción; registra el error internamente y responde únicamente un código genérico (`{ error: "Error interno del servidor" }`).

##### Comparación / Errores comunes
- **Confiar en el manejador de errores integrado de Express en producción**: si `NODE_ENV` no es `"production"`, Express devuelve HTML con el `stack` completo. Define siempre tu propio manejador `(err, req, res, next)`.
- **Dejar `express.json()` sin parámetro `limit` en endpoints públicos**: permite ataques de agotamiento de memoria enviando JSON masivos.
- **Capturar errores de `express.json()` y convertir `413` en `500`**: inspecciona `err.status === 413 || err.type === "entity.too.large"` para responder `413`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Desactivación de firma**: `app.disable("x-powered-by")` elimina `X-Powered-By` de todas las respuestas.
2. **Inyección de cabeceras defensivas**: el middleware inicial fija `X-Content-Type-Options`, `X-Frame-Options` y `Referrer-Policy`.
3. **Guardia de tamaño**: `express.json({ limit: "256b" })` corta la lectura si el cuerpo excede 256 bytes y pasa error `413` a `next(err)`.
4. **Salida sanitizada**: ante cualquier error no controlado, el manejador final omite `err.stack` y devuelve `{ code: "INTERNAL_ERROR" }`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u6-l1-example-1`) — `app.disable("x-powered-by")` y cabeceras defensivas**
Verifica que `x-powered-by` desaparezca y que las cabeceras de seguridad estén presentes en cada respuesta.
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.disable("x-powered-by");

  app.use((_req, res, next) => {
    res.set({
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "no-referrer",
    });
    next();
  });

  app.get("/salud", (_req, res) => res.json({ ok: true }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/salud`);
    console.log("x-powered-by:", r.headers.get("x-powered-by"));
    console.log("nosniff:", r.headers.get("x-content-type-options"));
    console.log("frame:", r.headers.get("x-frame-options"));
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
x-powered-by: null
nosniff: nosniff
frame: DENY
```

**Ejemplo 2 (`exp-u6-l1-example-2`) — Límite `express.json({ limit })` (`413`) y ocultación de *stack trace***
Rechaza cuerpos sobredimensionados con `413` y evita filtrar `err.stack` al cliente ante un fallo interno.
```javascript
const express = require("express");

async function main() {
  const app = express();
  app.use(express.json({ limit: "100b" }));

  app.post("/eco", (req, res) => res.json({ bytes: JSON.stringify(req.body).length }));
  app.get("/fallo", () => {
    throw new Error("Secreto DB password=123 en /srv/app.js");
  });

  app.use((err, _req, res, _next) => {
    if (err.type === "entity.too.large" || err.status === 413) {
      return res.status(413).json({ error: "Payload demasiado grande" });
    }
    return res.status(500).json({ error: "Error interno del servidor" });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rGrande = await fetch(`http://127.0.0.1:${port}/eco`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ texto: "x".repeat(200) }),
    });
    const rFallo = await fetch(`http://127.0.0.1:${port}/fallo`);
    console.log(rGrande.status, (await rGrande.json()).error);
    console.log(rFallo.status, await rFallo.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
413 Payload demasiado grande
500 { error: 'Error interno del servidor' }
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u6-l1-ex1` — Desactivar `X-Powered-By` y fijar cabeceras seguras**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Configurar `app.disable("x-powered-by")` y aplicar cabeceras defensivas globales.
   - **Enunciado**: Configura `app` para ocultar `X-Powered-By` y enviar `X-Content-Type-Options: nosniff` y `X-Frame-Options: DENY` en `GET /ping`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  // Desactiva x-powered-by y añade middleware de cabeceras defensivas

  app.get("/ping", (_req, res) => res.json({ ok: true }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/ping`);
    console.log(r.headers.get("x-powered-by"), r.headers.get("x-content-type-options"), r.headers.get("x-frame-options"));
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
null nosniff DENY
```
   - **Validación**: `mustContain`: `["app.disable(\"x-powered-by\")", "nosniff", "DENY", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba ausencia de `x-powered-by` y presencia de cabeceras defensivas.
   - **hint**: Llama `app.disable("x-powered-by");` y usa `app.use((_req, res, next) => { res.set(...); next(); });`.

2. **`exp-u6-l1-ex2` — Limitar tamaño JSON a `64b` y responder `413`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Configurar `express.json({ limit })` y capturar `entity.too.large` en el error handler.
   - **Enunciado**: Monta `express.json({ limit: "64b" })` en `POST /comentarios`. Si el cuerpo cabe, responde `201` `{ ok: true }`; si supera el límite, el manejador de errores debe responder `413` `{ code: "PAYLOAD_TOO_LARGE" }`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  // Configura express.json({ limit: "64b" }), ruta POST /comentarios y manejador 413

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/comentarios`;
    const rOk = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: "{\"t\":\"hola\"}" });
    const rBig = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ t: "a".repeat(120) }) });
    console.log(rOk.status, rBig.status, (await rBig.json()).code);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
201 413 PAYLOAD_TOO_LARGE
```
   - **Validación**: `mustContain`: `["limit: \"64b\"", "entity.too.large", "413", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica aceptación de payloads pequeños y código `413` en payloads grandes.
   - **hint**: En el manejador `(err, _req, res, _next)`, verifica `if (err.type === "entity.too.large" || err.status === 413)`.

3. **`exp-u6-l1-ex3` — Eliminar fuga de `stack` y rutas internas en manejador de errores**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Auditar un manejador de errores que filtra `err.stack` y reemplazarlo por respuesta sanitizada.
   - **Enunciado**: El endpoint `GET /reporte` falla internamente con un mensaje sensible y el manejador de errores está enviando `stack: err.stack` y `detalle: err.message` al cliente. Corrígelo para ocultar `stack` y mensajes internos en errores `500`, respondiendo únicamente `{ error: "INTERNAL_ERROR" }` (manteniendo intactos los códigos `4xx` explícitos con `err.expose === true`).
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();

  app.get("/reporte", (req, _res, next) => {
    if (req.query.bad === "1") {
      const err = new Error("Parametro invalido");
      err.status = 400;
      err.expose = true;
      return next(err);
    }
    next(new Error("ECONNREFUSED 10.0.0.5:5432"));
  });

  app.use((err, _req, res, _next) => {
    res.status(err.status ?? 500).json({
      error: err.message,
      stack: err.stack,
    });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r400 = await fetch(`http://127.0.0.1:${port}/reporte?bad=1`);
    const r500 = await fetch(`http://127.0.0.1:${port}/reporte`);
    const b500 = await r500.json();
    console.log(r400.status, (await r400.json()).error);
    console.log(r500.status, b500.error, "stack" in b500);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
400 Parametro invalido
500 INTERNAL_ERROR false
```
   - **Validación**: `mustContain`: `["err.expose", "INTERNAL_ERROR", "server.close()"]` | `mustNotContain`: `["stack: err.stack"]` | `hiddenValidation`: verifica que ni `stack` ni `10.0.0.5` aparezcan en la respuesta `500`.
   - **hint**: Si `err.expose && err.status && err.status < 500` responde `res.status(err.status).json({ error: err.message })`; de lo contrario responde `res.status(500).json({ error: "INTERNAL_ERROR" })`.

4. **`exp-u6-l1-ex4` — Política CORS controlada por lista blanca de orígenes + hardening completo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Implementar middleware CORS estricto por lista blanca sin wildcard `*` junto con cabeceras defensivas y límite de body.
   - **Enunciado**: Implementa una app con `app.disable("x-powered-by")`, `express.json({ limit: "1kb" })`, cabeceras `nosniff` + `DENY`, y un middleware CORS que solo añada `Access-Control-Allow-Origin` cuando la cabecera `Origin` de la petición esté en `new Set(["https://app.codenexus.dev"])` (nunca `*`). Si el origen no está permitido, no incluyas esa cabecera.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const origenesPermitidos = new Set(["https://app.codenexus.dev"]);
  // Configura hardening completo + middleware CORS por lista blanca

  app.get("/api/estado", (_req, res) => res.json({ activo: true }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rOk = await fetch(`http://127.0.0.1:${port}/api/estado`, { headers: { origin: "https://app.codenexus.dev" } });
    const rEvil = await fetch(`http://127.0.0.1:${port}/api/estado`, { headers: { origin: "https://evil.example" } });
    console.log(rOk.headers.get("access-control-allow-origin"), rEvil.headers.get("access-control-allow-origin"), rOk.headers.get("x-powered-by"));
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
https://app.codenexus.dev null null
```
   - **Validación**: `mustContain`: `["app.disable(\"x-powered-by\")", "Access-Control-Allow-Origin", "origenesPermitidos.has(", "server.close()"]` | `mustNotContain`: `["\"*\""]` | `hiddenValidation`: verifica lista blanca estricta sin emitir wildcard `*`.
   - **hint**: Lee `const origin = req.get("Origin"); if (origin && origenesPermitidos.has(origin)) { res.set("Access-Control-Allow-Origin", origin); res.set("Vary", "Origin"); }`.

---

#### Lección U6-L02: Hashing seguro de contraseñas con `node:crypto` (`scryptSync`, `randomBytes` y `timingSafeEqual`)

- **Código**: `U6-L02`
- **Título**: Hashing seguro de contraseñas con `node:crypto` (`scryptSync`, `randomBytes` y `timingSafeEqual`)
- **previousTitles**: `[]`
- **Duración estimada**: 16 min
- **xpReward**: 220
- **Prerequisito**: `U6-L01`

##### Objetivo pedagógico
Almacenar contraseñas de forma irreversible y resistente a ataques de diccionario o fuerza bruta usando `crypto.scryptSync` con salt único por usuario (`randomBytes`), y verificar credenciales en tiempo constante mediante `crypto.timingSafeEqual`.

##### Contexto práctico
Guardar contraseñas en texto plano o con `SHA-256` rápido permite que un atacante descifre millones de claves por segundo ante una filtración. `scrypt` es una función de derivación de claves costosa en CPU y memoria disponible nativamente en `node:crypto`.

##### Teoría detallada
Un esquema seguro de contraseñas con **`node:crypto`** sigue dos operaciones exactas:
1. **Registro (`hashPassword`)**:
   - Genera un **salt aleatorio único** de 16 bytes (`crypto.randomBytes(16).toString("hex")`) para que dos usuarios con la misma contraseña produzcan hashes completamente distintos (bloqueando *rainbow tables*).
   - Deriva una clave de 64 bytes con `crypto.scryptSync(password, salt, 64)`.
   - Almacena juntos el salt y el hash en formato `"${salt}:${hashHex}"`.
2. **Verificación (`verifyPassword`)**:
   - Separa `salt` y `hashHex` guardado.
   - Recalcula `derivado = crypto.scryptSync(candidata, salt, 64)`.
   - Convierte `hashHex` a `Buffer.from(hashHex, "hex")`.
   - Compara ambos buffers con **`crypto.timingSafeEqual(bufA, bufB)`**, comprobando antes que `bufA.length === bufB.length` (si difieren en tamaño, `timingSafeEqual` lanza `RangeError`). Usar `timingSafeEqual` evita ataques de canal lateral (*timing attacks*) que deducirían bytes comparando carácter a carácter con `===`.

Además, las respuestas de API **nunca** deben incluir el campo `passwordHash` al serializar un usuario.

##### Comparación / Errores comunes
- **Usar `createHash("sha256")` directo para contraseñas**: `SHA-256` está diseñado para ser rapidísimo, no para resistir fuerza bruta sobre contraseñas; usa `scryptSync` (o versión asíncrona `scrypt`).
- **Comparar hashes con `===`**: filtra cuánto tardó en fallar la comparación; usa `crypto.timingSafeEqual` sobre `Buffer` de igual longitud.
- **Llamar `timingSafeEqual` sin comprobar longitud previa**: si el hash almacenado está corrupto o vacío, lanza `RangeError`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Generación de salt**: `randomBytes(16)` produce 16 bytes únicos por cuenta.
2. **Derivación lenta (`scryptSync`)**: combina contraseña + salt para producir 64 bytes derivados.
3. **Persistencia segura**: guarda `"salt:hash"` en el usuario y omite esa propiedad en respuestas JSON públicas.
4. **Verificación constante**: `timingSafeEqual` compara byte a byte en tiempo fijo devolviendo `true` o `false`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u6-l2-example-1`) — `scryptSync`, `randomBytes` y `timingSafeEqual`**
Hashea una contraseña, verifica que dos ejecuciones con `randomBytes` producen hashes distintos y valida correcta e incorrecta.
```javascript
const crypto = require("node:crypto");

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, hashHex] = stored.split(":");
  if (!salt || !hashHex) return false;
  const esperado = Buffer.from(hashHex, "hex");
  const actual = crypto.scryptSync(password, salt, 64);
  if (esperado.length !== actual.length) return false;
  return crypto.timingSafeEqual(esperado, actual);
}

const h1 = hashPassword("ClaveSegura!20");
const h2 = hashPassword("ClaveSegura!20");
console.log("Hashes distintos:", h1 !== h2);
console.log("Correcta:", verifyPassword("ClaveSegura!20", h1));
console.log("Incorrecta:", verifyPassword("otra", h1));
```
`expectedOutput`:
```text
Hashes distintos: true
Correcta: true
Incorrecta: false
```

**Ejemplo 2 (`exp-u6-l2-example-2`) — Registro y login en Express sin exponer `passwordHash`**
Implementa `/auth/register` y `/auth/login` omitiendo el hash de toda respuesta JSON.
```javascript
const express = require("express");
const crypto = require("node:crypto");

function hashPassword(pwd, salt = crypto.randomBytes(16).toString("hex")) {
  return `${salt}:${crypto.scryptSync(pwd, salt, 64).toString("hex")}`;
}

function verifyPassword(pwd, stored) {
  const [salt, hex] = stored.split(":");
  const a = Buffer.from(hex, "hex");
  const b = crypto.scryptSync(pwd, salt, 64);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function main() {
  const app = express();
  app.use(express.json());
  const users = new Map();

  app.post("/auth/register", (req, res) => {
    const { email, password } = req.body;
    const user = { id: users.size + 1, email, passwordHash: hashPassword(password) };
    users.set(email, user);
    res.status(201).json({ id: user.id, email: user.email });
  });

  app.post("/auth/login", (req, res) => {
    const user = users.get(req.body.email);
    if (!user || !verifyPassword(req.body.password, user.passwordHash)) {
      return res.status(401).json({ error: "Credenciales invalidas" });
    }
    res.json({ autenticado: true, id: user.id });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const base = `http://127.0.0.1:${port}/auth`;
    const rReg = await fetch(`${base}/register`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "a@b.io", password: "secret" }) });
    const regJson = await rReg.json();
    const rBad = await fetch(`${base}/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "a@b.io", password: "mal" }) });
    const rOk = await fetch(`${base}/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "a@b.io", password: "secret" }) });
    console.log(rReg.status, "passwordHash" in regJson);
    console.log(rBad.status, rOk.status, (await rOk.json()).autenticado);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
201 false
401 200 true
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u6-l2-ex1` — Derivar clave con `scryptSync` y verificar con `timingSafeEqual`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Generar hash `scrypt` de 64 bytes y compararlo de forma segura en tiempo constante.
   - **Enunciado**: Completa `derivar(pass, salt)` usando `crypto.scryptSync(pass, salt, 64)` y `comparar(bufA, bufB)` usando `crypto.timingSafeEqual`. Prueba con `"clave123"` frente a `"clave123"` y `"clave999"` usando un salt fijo `"sal-test"` para validar determinismo.
   - **initialCode**:
```javascript
const crypto = require("node:crypto");

function derivar(pass, salt) {
  // Devuelve Buffer de 64 bytes usando scryptSync
}

function comparar(a, b) {
  // Valida misma longitud y usa timingSafeEqual
}

const h = derivar("clave123", "sal-test");
console.log("Longitud:", h.length);
console.log("Iguales:", comparar(h, derivar("clave123", "sal-test")));
console.log("Distintas:", comparar(h, derivar("clave999", "sal-test")));
```
   - **expectedOutput**:
```text
Longitud: 64
Iguales: true
Distintas: false
```
   - **Validación**: `mustContain`: `["scryptSync(", "timingSafeEqual(", ".length"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica tamaño `64` bytes y resultados booleanos exactos.
   - **hint**: En `comparar(a, b)` comprueba `if (a.length !== b.length) return false; return crypto.timingSafeEqual(a, b);`.

2. **`exp-u6-l2-ex2` — Empaquetar `"salt:hash"` con `randomBytes(16)`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar salt aleatorio por contraseña, formato `"salt:hash"` y verificación independiente.
   - **Enunciado**: Implementa `crearCredencial(pwd)` usando `crypto.randomBytes(16).toString("hex")` y `verificarCredencial(pwd, almacenado)`. Comprueba que dos llamadas con `"secreto"` producen cadenas distintas y ambas pasan la verificación.
   - **initialCode**:
```javascript
const crypto = require("node:crypto");

function crearCredencial(pwd) {
  // Retorna `${salt}:${hashHex}`
}

function verificarCredencial(pwd, almacenado) {
  // Separa salt y hashHex y compara con timingSafeEqual
}

const c1 = crearCredencial("secreto");
const c2 = crearCredencial("secreto");
console.log("Salts unicos:", c1 !== c2);
console.log("Verifica c1:", verificarCredencial("secreto", c1));
console.log("Verifica c2:", verificarCredencial("secreto", c2));
console.log("Rechaza mala:", verificarCredencial("otro", c1));
```
   - **expectedOutput**:
```text
Salts unicos: true
Verifica c1: true
Verifica c2: true
Rechaza mala: false
```
   - **Validación**: `mustContain`: `["randomBytes(16)", "scryptSync(", "timingSafeEqual("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba uso de salt aleatorio único por credencial.
   - **hint**: Separa con `const [salt, hashHex] = almacenado.split(":");` y reconstruye `Buffer.from(hashHex, "hex")`.

3. **`exp-u6-l2-ex3` — Corregir `RangeError` en `timingSafeEqual` y fuga de `passwordHash` en JSON**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Prevenir excepciones cuando un hash guardado es inválido/truncado y proyectar DTO público sin secretos.
   - **Enunciado**: El endpoint `POST /login` falla con `RangeError` cuando el formato almacenado está incompleto y el endpoint `GET /perfil` devuelve el objeto usuario entero filtrando `passwordHash`. Corrige ambos fallos devolviendo `401` ante hash inválido y proyectando solo `{ id, email }`.
   - **initialCode**:
```javascript
const express = require("express");
const crypto = require("node:crypto");

async function main() {
  const app = express();
  app.use(express.json());
  const user = { id: 1, email: "u@dev.io", passwordHash: "corrupto_sin_hash" };

  app.post("/login", (req, res) => {
    const [salt = "", hex = ""] = user.passwordHash.split(":");
    const a = Buffer.from(hex, "hex");
    const b = crypto.scryptSync(req.body.password ?? "", salt, 64);
    if (!crypto.timingSafeEqual(a, b)) {
      return res.status(401).json({ error: "Invalido" });
    }
    res.json({ ok: true });
  });

  app.get("/perfil", (_req, res) => {
    res.json(user);
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rLog = await fetch(`http://127.0.0.1:${port}/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password: "123" }) });
    const rPer = await fetch(`http://127.0.0.1:${port}/perfil`);
    const perfil = await rPer.json();
    console.log(rLog.status, "passwordHash" in perfil, perfil.email);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
401 false u@dev.io
```
   - **Validación**: `mustContain`: `["a.length !== b.length", "timingSafeEqual(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que no lance `RangeError` ni exponga `passwordHash`.
   - **hint**: Comprueba `if (!salt || !hex) return res.status(401)...` y `if (a.length !== b.length) ...` antes de `timingSafeEqual(a, b)`; en `/perfil` responde `{ id: user.id, email: user.email }`.

4. **`exp-u6-l2-ex4` — Flujo completo de registro, cambio de contraseña y login seguro**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Implementar ciclo completo de credenciales con `scryptSync` y rotación de hash al cambiar contraseña.
   - **Enunciado**: Implementa una app con:
     - `POST /registro`: valida `password.length >= 6` (`400` si no), guarda `{ email, passwordHash }` y responde `201` `{ email }`.
     - `PUT /password`: verifica `actual` con `timingSafeEqual` (`401` si falla), genera nuevo hash para `nueva` y responde `200` `{ actualizada: true }`.
     - `POST /login`: verifica la nueva contraseña (`200` `{ ok: true }`) y rechaza la vieja (`401`).
   - **initialCode**:
```javascript
const express = require("express");
const crypto = require("node:crypto");

// Implementa helpers hashPassword y verifyPassword

async function main() {
  const app = express();
  app.use(express.json());
  const cuentas = new Map();

  // Registra POST /registro, PUT /password y POST /login

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const base = `http://127.0.0.1:${port}`;
    const r1 = await fetch(`${base}/registro`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "dev@io", password: "clave1" }) });
    const r2 = await fetch(`${base}/password`, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "dev@io", actual: "clave1", nueva: "clave2" }) });
    const rVieja = await fetch(`${base}/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "dev@io", password: "clave1" }) });
    const rNueva = await fetch(`${base}/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "dev@io", password: "clave2" }) });
    console.log(r1.status, r2.status, rVieja.status, rNueva.status);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
201 200 401 200
```
   - **Validación**: `mustContain`: `["scryptSync(", "randomBytes(", "timingSafeEqual(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba invalidación de la contraseña anterior tras `PUT /password`.
   - **hint**: Al actualizar en `PUT /password`, reemplaza `cuenta.passwordHash = hashPassword(nueva);` solo después de validar `verifyPassword(actual, cuenta.passwordHash)`.

---

#### Lección U6-L03: Tokens firmados estilo JWT con `node:crypto` (`createHmac('sha256', ...)`) y middleware `Bearer`

- **Código**: `U6-L03`
- **Título**: Tokens firmados estilo JWT con `node:crypto` (`createHmac('sha256', ...)`) y middleware `Bearer`
- **previousTitles**: `[]`
- **Duración estimada**: 16 min
- **xpReward**: 240
- **Prerequisito**: `U6-L02`

##### Objetivo pedagógico
Firmar y verificar tokens *stateless* estilo JWT (`header.payload.signature` en Base64URL) usando `crypto.createHmac("sha256", secret)` y `timingSafeEqual`, validar fecha de expiración `exp` y construir un middleware `Authorization: Bearer <token>` que pueble `res.locals.auth`.

##### Contexto práctico
Un token JWT no está cifrado: cualquiera puede decodificar su payload Base64URL. Su seguridad reside en la **firma HMAC**: si un atacante altera `role: "user"` a `"admin"`, la firma deja de coincidir y el servidor rechaza el token inmediatamente sin consultar la base de datos.

##### Teoría detallada
Un JWT firmado con HS256 consta de tres segmentos Base64URL separados por punto (`.`):
1. **Header**: `{ "alg": "HS256", "typ": "JWT" }` codificado con `Buffer.from(...).toString("base64url")`.
2. **Payload**: datos de identidad y expiración `{ sub: 1, role: "user", exp: 1700000300 }` codificados en `base64url`.
3. **Firma**: `crypto.createHmac("sha256", secret).update(headerB64 + "." + payloadB64).digest("base64url")`.

Al verificar un token recibido en `Authorization: Bearer <token>`:
1. Comprueba que la cabecera empiece exactamente por `"Bearer "` y que el token tenga **3 partes** separadas por `"."`.
2. Recalcula la firma esperada con el secreto del servidor y compárala contra la recibida usando **`crypto.timingSafeEqual`** (previniendo fugas por tiempo).
3. Decodifica el payload con `JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"))` y valida `payload.exp > ahoraEnSegundos`.
4. Guarda los claims autenticados en `res.locals.auth` y llama `next()`.

##### Comparación / Errores comunes
- **Usar `base64` estándar en lugar de `base64url`**: `base64` incluye `+`, `/` y `=` que rompen URLs y cabeceras; Node 20 soporta `"base64url"` nativamente.
- **Decodificar y confiar en el payload *antes* de verificar la firma HMAC**: un atacante puede forjar `{ "alg": "none" }` o payloads corruptos; verifica siempre la firma primero.
- **No validar `exp` ni aceptar un reloj inyectable en pruebas**: si no verificas `exp`, un token robado sirve para siempre.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Emisión (`signToken`)**: serializa `header` y `payload` en `base64url` y firma `h.p` con `createHmac("sha256", secret)`.
2. **Extracción `Bearer`**: el middleware separa `"Bearer "` de la cabecera `Authorization`.
3. **Verificación de firma**: recalcula el HMAC y compara ambos digests con `timingSafeEqual` antes de leer `payload`.
4. **Control de expiración**: comprueba `payload.exp > nowSec` y guarda `{ sub, role }` en `res.locals.auth`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u6-l3-example-1`) — Firmar, verificar y detectar manipulación o expiración de JWT HS256**
Implementa `firmarJwt` y `verificarJwt` con `base64url`, `createHmac` y `timingSafeEqual`.
```javascript
const crypto = require("node:crypto");

const toB64Url = (obj) => Buffer.from(JSON.stringify(obj), "utf8").toString("base64url");

function firmarJwt(payload, secret, { nowSec, ttlSec }) {
  const header = toB64Url({ alg: "HS256", typ: "JWT" });
  const body = toB64Url({ ...payload, iat: nowSec, exp: nowSec + ttlSec });
  const firma = crypto.createHmac("sha256", secret).update(`${header}.${body}`).digest("base64url");
  return `${header}.${body}.${firma}`;
}

function verificarJwt(token, secret, nowSec) {
  const partes = token.split(".");
  if (partes.length !== 3) throw new Error("FORMATO_INVALIDO");
  const [h, b, sig] = partes;
  const esperada = crypto.createHmac("sha256", secret).update(`${h}.${b}`).digest();
  const recibida = Buffer.from(sig, "base64url");
  if (esperada.length !== recibida.length || !crypto.timingSafeEqual(esperada, recibida)) {
    throw new Error("FIRMA_INVALIDA");
  }
  const data = JSON.parse(Buffer.from(b, "base64url").toString("utf8"));
  if (typeof data.exp !== "number" || data.exp <= nowSec) {
    throw new Error("TOKEN_EXPIRADO");
  }
  return data;
}

const SECRET = "clave-super-secreta";
const tk = firmarJwt({ sub: "u1", role: "editor" }, SECRET, { nowSec: 1000, ttlSec: 60 });
console.log("Valido:", verificarJwt(tk, SECRET, 1010).sub);

const [h, , s] = tk.split(".");
const alterado = `${h}.${toB64Url({ sub: "u1", role: "admin", iat: 1000, exp: 1060 })}.${s}`;
for (const caso of [() => verificarJwt(alterado, SECRET, 1010), () => verificarJwt(tk, SECRET, 1060)]) {
  try { caso(); } catch (e) { console.log("Rechazado:", e.message); }
}
```
`expectedOutput`:
```text
Valido: u1
Rechazado: FIRMA_INVALIDA
Rechazado: TOKEN_EXPIRADO
```

**Ejemplo 2 (`exp-u6-l3-example-2`) — Middleware `Authorization: Bearer` en Express**
Protege `/api/v1/perfil` verificando el token HMAC y leyendo `res.locals.auth`.
```javascript
const express = require("express");
const crypto = require("node:crypto");

const b64u = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
function sign(p, sec) {
  const hp = `${b64u({ alg: "HS256", typ: "JWT" })}.${b64u(p)}`;
  return `${hp}.${crypto.createHmac("sha256", sec).update(hp).digest("base64url")}`;
}
function verify(tk, sec, now) {
  const [h, p, s] = tk.split(".");
  if (!h || !p || !s) return null;
  const a = crypto.createHmac("sha256", sec).update(`${h}.${p}`).digest();
  const b = Buffer.from(s, "base64url");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const data = JSON.parse(Buffer.from(p, "base64url").toString("utf8"));
  return data.exp > now ? data : null;
}

async function main() {
  const app = express();
  const SECRET = "jwt-secret";
  const NOW = 2000;

  function requireBearer(req, res, next) {
    const auth = req.get("Authorization") ?? "";
    if (!auth.startsWith("Bearer ")) return res.status(401).json({ error: "Falta Bearer" });
    const claims = verify(auth.slice(7), SECRET, NOW);
    if (!claims) return res.status(401).json({ error: "Token invalido" });
    res.locals.auth = claims;
    next();
  }

  app.get("/api/v1/perfil", requireBearer, (_req, res) => {
    res.json({ sub: res.locals.auth.sub, role: res.locals.auth.role });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const token = sign({ sub: "42", role: "member", exp: NOW + 120 }, SECRET);
    const rNo = await fetch(`http://127.0.0.1:${port}/api/v1/perfil`);
    const rSi = await fetch(`http://127.0.0.1:${port}/api/v1/perfil`, { headers: { authorization: `Bearer ${token}` } });
    console.log(rNo.status, rSi.status, await rSi.json());
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
401 200 { sub: '42', role: 'member' }
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u6-l3-ex1` — Construir firma HMAC-SHA256 en Base64URL**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Generar los tres segmentos `header.payload.signature` usando `"base64url"` y `createHmac("sha256", ...)`.
   - **Enunciado**: Completa `firmar(payload, secret)` devolviendo el token `h.p.s` en `"base64url"`. Imprime el número de partes al dividir por `"."` y verifica el header decodificado.
   - **initialCode**:
```javascript
const crypto = require("node:crypto");

function firmar(payload, secret) {
  // Codifica header { alg: "HS256", typ: "JWT" } y payload en base64url y firma con HMAC-SHA256
}

const tk = firmar({ sub: "10", exp: 9999 }, "sec-1");
const partes = tk.split(".");
const header = JSON.parse(Buffer.from(partes[0], "base64url").toString("utf8"));
console.log(partes.length, header.alg, header.typ);
```
   - **expectedOutput**:
```text
3 HS256 JWT
```
   - **Validación**: `mustContain`: `["createHmac(\"sha256\"", "\"base64url\"", ".update("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba formato estándar de 3 segmentos Base64URL válidos.
   - **hint**: Usa `Buffer.from(JSON.stringify(obj)).toString("base64url")` y `crypto.createHmac("sha256", secret).update(\`${h}.${p}\`).digest("base64url")`.

2. **`exp-u6-l3-ex2` — Middleware extractor de cabecera `Authorization: Bearer`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Validar el prefijo `"Bearer "` y rechazar esquemas distintos (`Basic`, vacío) con `401`.
   - **Enunciado**: Implementa `requireBearer(verificar)` en Express: exige `Authorization` con prefijo `"Bearer "`, valida el token mediante `verificar(token)` y guarda el resultado en `res.locals.auth`, o responde `401` `{ error: "UNAUTHORIZED" }`.
   - **initialCode**:
```javascript
const express = require("express");

function requireBearer(verificar) {
  // Lee Authorization, valida prefijo "Bearer ", ejecuta verificar(token) y asigna res.locals.auth
}

async function main() {
  const app = express();
  const verificar = (t) => (t === "tk-valido" ? { sub: "ana" } : null);

  app.get("/privado", requireBearer(verificar), (_req, res) => res.json(res.locals.auth));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/privado`, { headers: { authorization: "Basic abc" } });
    const r2 = await fetch(`http://127.0.0.1:${port}/privado`, { headers: { authorization: "Bearer malo" } });
    const r3 = await fetch(`http://127.0.0.1:${port}/privado`, { headers: { authorization: "Bearer tk-valido" } });
    console.log(r1.status, r2.status, r3.status, (await r3.json()).sub);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
401 401 200 ana
```
   - **Validación**: `mustContain`: `["startsWith(\"Bearer \")", "res.locals.auth", "status(401)", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica rechazo de `Basic` y tokens rechazados por el verificador.
   - **hint**: Extrae el token con `const token = header.slice("Bearer ".length).trim();`.

3. **`exp-u6-l3-ex3` — Reparar verificación que confía en el payload antes de validar firma y omite `exp`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un verificador vulnerable que decodifica antes de comprobar firma HMAC y olvida verificar expiración `exp`.
   - **Enunciado**: La función `verificarInseguro` acepta tokens con JSON alterado cuando `alg === "none"` y no comprueba si `exp <= nowSec`. Corrígela para rechazar cualquier algoritmo distinto de `"HS256"`, verificar primero la firma HMAC con `timingSafeEqual` y exigir `payload.exp > nowSec`.
   - **initialCode**:
```javascript
const crypto = require("node:crypto");
const b64u = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");

function verificarToken(token, secret, nowSec) {
  const [h, p, s = ""] = token.split(".");
  const header = JSON.parse(Buffer.from(h, "base64url").toString("utf8"));
  const payload = JSON.parse(Buffer.from(p, "base64url").toString("utf8"));
  if (header.alg === "none") return payload;
  const sigOk = crypto.createHmac("sha256", secret).update(`${h}.${p}`).digest("base64url") === s;
  return sigOk ? payload : null;
}

const sec = "mi-secreto";
const tokenAlgNone = `${b64u({ alg: "none" })}.${b64u({ sub: "hacker", exp: 9999 })}.`;
const firmaExp = crypto.createHmac("sha256", sec).update(`${b64u({ alg: "HS256" })}.${b64u({ sub: "u1", exp: 500 })}`).digest("base64url");
const tokenExpirado = `${b64u({ alg: "HS256" })}.${b64u({ sub: "u1", exp: 500 })}.${firmaExp}`;
const firmaOk = crypto.createHmac("sha256", sec).update(`${b64u({ alg: "HS256" })}.${b64u({ sub: "u1", exp: 2000 })}`).digest("base64url");
const tokenOk = `${b64u({ alg: "HS256" })}.${b64u({ sub: "u1", exp: 2000 })}.${firmaOk}`;

console.log("alg=none:", verificarToken(tokenAlgNone, sec, 1000));
console.log("expirado:", verificarToken(tokenExpirado, sec, 1000));
console.log("valido:", verificarToken(tokenOk, sec, 1000)?.sub);
```
   - **expectedOutput**:
```text
alg=none: null
expirado: null
valido: u1
```
   - **Validación**: `mustContain`: `["timingSafeEqual(", "\"HS256\"", "exp <= nowSec"]` | `mustNotContain`: `["header.alg === \"none\""]` | `hiddenValidation`: verifica rechazo de `alg: "none"` y expiración con reloj `nowSec`.
   - **hint**: Primero valida firma con `timingSafeEqual`, luego exige `header.alg === "HS256"` y finalmente `if (typeof payload.exp !== "number" || payload.exp <= nowSec) return null;`.

4. **`exp-u6-l3-ex4` — Endpoint `POST /auth/token` + ruta protegida `GET /api/v1/yo`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar emisión de token HMAC al iniciar sesión y verificación en middleware `Bearer`.
   - **Enunciado**: Implementa:
     - `POST /auth/token`: valida `username === "nora"` y `pin === "4321"` (`401` si falla); si coincide, firma un token HS256 con `{ sub: "nora", role: "admin", exp: 5000 }` y responde `200` `{ token }`.
     - `GET /api/v1/yo`: protegido con middleware `Bearer` (usando `nowSec = 1000`), responde `{ usuario: res.locals.auth.sub, role: res.locals.auth.role }`.
   - **initialCode**:
```javascript
const express = require("express");
const crypto = require("node:crypto");

async function main() {
  const app = express();
  app.use(express.json());
  const SECRET = "llave-api";
  const NOW = 1000;

  // Implementa firmarJwt, verificarJwt, POST /auth/token y GET /api/v1/yo

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const base = `http://127.0.0.1:${port}`;
    const rLog = await fetch(`${base}/auth/token`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username: "nora", pin: "4321" }),
    });
    const { token } = await rLog.json();
    const rYo = await fetch(`${base}/api/v1/yo`, { headers: { authorization: `Bearer ${token}` } });
    console.log(rLog.status, rYo.status, await rYo.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 200 { usuario: 'nora', role: 'admin' }
```
   - **Validación**: `mustContain`: `["createHmac(\"sha256\"", "timingSafeEqual(", "Bearer ", "res.locals.auth", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica flujo completo emisión → envío en cabecera `Authorization` → verificación HMAC.
   - **hint**: Reutiliza las funciones `firmarJwt` y `verificarJwt` con `SECRET` y `NOW = 1000`.

---

#### Lección U6-L04: Autorización por roles (RBAC) y *rate limiting* determinista en memoria por identificador

- **Código**: `U6-L04`
- **Título**: Autorización por roles (RBAC) y *rate limiting* determinista en memoria por identificador
- **previousTitles**: `[]`
- **Duración estimada**: 16 min
- **xpReward**: 240
- **Prerequisito**: `U6-L03`

##### Objetivo pedagógico
Separar autenticación (`401`) de autorización por roles RBAC (`403`) y propiedad de recursos, e implementar un middleware *rate limiter* determinista en memoria por identificador usando ventanas fijas e inyección de reloj para pruebas reproducibles.

##### Contexto práctico
Saber quién es el usuario (*autenticación*) no basta: un usuario `"viewer"` autenticado no debe borrar facturas (`403 Forbidden`), y un cliente abusivo no debe saturar `/login` con miles de intentos por minuto (`429 Too Many Requests`).

##### Teoría detallada
1. **RBAC (*Role-Based Access Control*)**:
   - **Autenticación (`401 Unauthorized`)**: ocurre cuando falta el token o es inválido.
   - **Autorización (`403 Forbidden`)**: el usuario sí está autenticado (`res.locals.auth`), pero su rol (`role`) no pertenece al conjunto permitido (`requireRoles("admin", "editor")`) o intenta modificar un recurso cuyo `ownerId !== auth.sub`.
2. **Rate Limiting determinista por ventana fija**:
   - Mantiene un `Map<clave, { count, resetAt }>` indexado por identificador (por ejemplo IP o `res.locals.auth.sub`).
   - Recibe `{ maxRequests, windowMs, now = () => Date.now() }`: si la ventana actual expiró (`now() >= entry.resetAt`), reinicia `count = 1` y `resetAt = now() + windowMs`.
   - Emite cabeceras informativas `X-RateLimit-Limit` y `X-RateLimit-Remaining`.
   - Cuando `count > maxRequests`, responde **`429 Too Many Requests`** con cabecera `Retry-After`.
   - Inyectar `now` en el constructor permite probar en milisegundos el reinicio de ventana sin esperar minutos reales.

##### Comparación / Errores comunes
- **Responder `401` cuando un usuario autenticado carece de permisos**: `401` significa identidad ausente/inválida; permisos insuficientes deben responder `403`.
- **Confiar en `X-Forwarded-For` sin validar proxies de confianza**: un atacante puede falsificar `X-Forwarded-For` en cada petición para evadir el *rate limiter*; cuando hay usuario autenticado, limita por `sub` o por la IP real de socket (`req.ip`).
- **Depender de `Date.now()` fijo sin inyección de reloj**: vuelve lentas o aleatorias las pruebas automatizadas de expiración de ventana.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Capa 1 — Autenticación (`401`)**: verifica el usuario y rellena `res.locals.auth`.
2. **Capa 2 — Rate Limiter (`429`)**: consulta el contador del identificador en la ventana actual y decrementa `X-RateLimit-Remaining`.
3. **Capa 3 — RBAC (`403`)**: valida `rolesPermitidos.has(res.locals.auth.role)`.
4. **Controlador**: solo ejecuta la acción si superó identidad, cuota y permiso.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u6-l4-example-1`) — Middleware RBAC y verificación de propiedad (`401` vs `403`)**
Distingue roles permitidos y validación de dueño de recurso.
```javascript
const express = require("express");

function requireAuth(req, res, next) {
  const sub = req.get("X-User");
  const role = req.get("X-Role");
  if (!sub || !role) return res.status(401).json({ error: "No autenticado" });
  res.locals.auth = { sub, role };
  next();
}

function requireRole(...roles) {
  const permitidos = new Set(roles);
  return (_req, res, next) => {
    if (!permitidos.has(res.locals.auth.role)) {
      return res.status(403).json({ error: "Permisos insuficientes" });
    }
    next();
  };
}

async function main() {
  const app = express();
  const docs = new Map([["d1", { id: "d1", owner: "ana" }]]);

  app.delete("/docs/:id", requireAuth, requireRole("admin", "editor"), (req, res) => {
    const doc = docs.get(req.params.id);
    if (!doc) return res.status(404).end();
    if (res.locals.auth.role !== "admin" && doc.owner !== res.locals.auth.sub) {
      return res.status(403).json({ error: "No eres propietario" });
    }
    res.status(204).end();
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/docs/d1`;
    const r401 = await fetch(url, { method: "DELETE" });
    const rViewer = await fetch(url, { method: "DELETE", headers: { "x-user": "ana", "x-role": "viewer" } });
    const rAjeno = await fetch(url, { method: "DELETE", headers: { "x-user": "luis", "x-role": "editor" } });
    const rOwner = await fetch(url, { method: "DELETE", headers: { "x-user": "ana", "x-role": "editor" } });
    console.log(r401.status, rViewer.status, rAjeno.status, rOwner.status);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
401 403 403 204
```

**Ejemplo 2 (`exp-u6-l4-example-2`) — *Rate limiter* determinista en memoria con reloj inyectable**
Limita a 2 peticiones por ventana de `1000 ms`, devolviendo `429` y reiniciando al avanzar el reloj simulado.
```javascript
const express = require("express");

function createRateLimiter({ max, windowMs, now = () => Date.now() }) {
  const buckets = new Map();
  return (req, res, next) => {
    const key = req.get("X-Client-Id") ?? req.ip ?? "anon";
    const t = now();
    let entry = buckets.get(key);
    if (!entry || t >= entry.resetAt) {
      entry = { count: 0, resetAt: t + windowMs };
      buckets.set(key, entry);
    }
    entry.count += 1;
    res.set("X-RateLimit-Limit", String(max));
    res.set("X-RateLimit-Remaining", String(Math.max(0, max - entry.count)));
    if (entry.count > max) {
      res.set("Retry-After", String(Math.ceil((entry.resetAt - t) / 1000)));
      return res.status(429).json({ error: "Demasiadas peticiones" });
    }
    next();
  };
}

async function main() {
  const app = express();
  let reloj = 10000;
  app.use(createRateLimiter({ max: 2, windowMs: 1000, now: () => reloj }));
  app.get("/api", (_req, res) => res.json({ ok: true }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const hdr = { "x-client-id": "c1" };
    const r1 = await fetch(`http://127.0.0.1:${port}/api`, { headers: hdr });
    const r2 = await fetch(`http://127.0.0.1:${port}/api`, { headers: hdr });
    const r3 = await fetch(`http://127.0.0.1:${port}/api`, { headers: hdr });
    reloj += 1000;
    const r4 = await fetch(`http://127.0.0.1:${port}/api`, { headers: hdr });
    console.log(r1.status, r1.headers.get("x-ratelimit-remaining"), r2.status, r3.status, r4.status);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
200 1 200 429 200
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u6-l4-ex1` — Fábrica RBAC `requireRole(...roles)`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Restringir rutas según `res.locals.auth.role` respondiendo `403`.
   - **Enunciado**: Implementa `requireRole(...roles)` leyendo `res.locals.auth?.role`. Móntala en `GET /admin/metricas` permitiendo solo `"admin"`. Prueba con rol `"user"` (`403`) y `"admin"` (`200`).
   - **initialCode**:
```javascript
const express = require("express");

function requireRole(...roles) {
  // Devuelve middleware (req, res, next) que valide res.locals.auth.role
}

async function main() {
  const app = express();
  app.use((req, res, next) => {
    res.locals.auth = { role: req.get("X-Role") ?? "guest" };
    next();
  });

  app.get("/admin/metricas", requireRole("admin"), (_req, res) => res.json({ ok: true }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/admin/metricas`, { headers: { "x-role": "user" } });
    const r2 = await fetch(`http://127.0.0.1:${port}/admin/metricas`, { headers: { "x-role": "admin" } });
    console.log(r1.status, r2.status);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
403 200
```
   - **Validación**: `mustContain`: `["new Set(roles)", "status(403)", "res.locals.auth", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica respuesta `403` para roles no autorizados.
   - **hint**: Guarda `const permitidos = new Set(roles);` y en el middleware comprueba `if (!permitidos.has(res.locals.auth?.role)) return res.status(403).json({ error: "Forbidden" });`.

2. **`exp-u6-l4-ex2` — *Rate limiter* por identificador con `429`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Implementar contadores independientes por clave de cliente en un `Map`.
   - **Enunciado**: Completa `limitarTasa(max, windowMs, nowFn)` agrupando por `req.get("X-Api-Key") ?? "anon"`. Permite `max = 2` por ventana, devuelve `429` cuando se supera e incluye `X-RateLimit-Remaining`. Comprueba que `"k1"` bloqueado en su 3ª petición no bloquea a `"k2"`.
   - **initialCode**:
```javascript
const express = require("express");

function limitarTasa(max, windowMs, nowFn) {
  const mapa = new Map();
  // Implementa límite por X-Api-Key con reset por ventana
}

async function main() {
  const app = express();
  const reloj = () => 5000;
  app.get("/datos", limitarTasa(2, 1000, reloj), (_req, res) => res.json({ ok: true }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const u = `http://127.0.0.1:${port}/datos`;
    const k1a = await fetch(u, { headers: { "x-api-key": "k1" } });
    const k1b = await fetch(u, { headers: { "x-api-key": "k1" } });
    const k1c = await fetch(u, { headers: { "x-api-key": "k1" } });
    const k2a = await fetch(u, { headers: { "x-api-key": "k2" } });
    console.log(k1a.status, k1b.status, k1c.status, k2a.status);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 200 429 200
```
   - **Validación**: `mustContain`: `["new Map()", "X-RateLimit-Remaining", "status(429)", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica aislamiento por clave (`k1` vs `k2`).
   - **hint**: Usa `const key = req.get("X-Api-Key") ?? "anon";` y reinicia `{ count: 0, resetAt: t + windowMs }` cuando `!entry || t >= entry.resetAt`.

3. **`exp-u6-l4-ex3` — Reparar confusión `401` vs `403` y evasión por cabecera falsa**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el código HTTP `401` frente a `403` y limitar por identidad autenticada en vez de cabecera manipulable.
   - **Enunciado**: El endpoint `POST /publicar` devuelve `401` cuando un usuario `"lector"` autenticado intenta publicar (debe ser `403`) y además su *rate limiter* lee `X-Forwarded-For` permitiendo que el cliente cambie la IP en cada llamada para evadir el límite. Corrígelo usando `res.locals.auth.sub` como clave del limiter y devolviendo `403` en RBAC.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const buckets = new Map();

  function auth(req, res, next) {
    const sub = req.get("X-User");
    const role = req.get("X-Role");
    if (!sub || !role) return res.status(401).json({ error: "No auth" });
    res.locals.auth = { sub, role };
    next();
  }

  function limit(req, res, next) {
    const key = req.get("X-Forwarded-For") ?? "anon";
    const c = (buckets.get(key) ?? 0) + 1;
    buckets.set(key, c);
    if (c > 1) return res.status(429).json({ error: "Limite" });
    next();
  }

  function soloEditor(_req, res, next) {
    if (res.locals.auth.role !== "editor") {
      return res.status(401).json({ error: "Rol invalido" });
    }
    next();
  }

  app.post("/publicar", auth, limit, soloEditor, (_req, res) => res.status(201).json({ ok: true }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const u = `http://127.0.0.1:${port}/publicar`;
    const rLector = await fetch(u, { method: "POST", headers: { "x-user": "u1", "x-role": "lector" } });
    const rEd1 = await fetch(u, { method: "POST", headers: { "x-user": "u2", "x-role": "editor", "x-forwarded-for": "1.1.1.1" } });
    const rEd2 = await fetch(u, { method: "POST", headers: { "x-user": "u2", "x-role": "editor", "x-forwarded-for": "2.2.2.2" } });
    console.log(rLector.status, rEd1.status, rEd2.status);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
403 201 429
```
   - **Validación**: `mustContain`: `["res.locals.auth.sub", "status(403)", "server.close()"]` | `mustNotContain`: `["X-Forwarded-For"]` | `hiddenValidation`: verifica que cambiar `X-Forwarded-For` no evade el límite del usuario `u2`.
   - **hint**: Cambia `key` en `limit` a `res.locals.auth.sub` y en `soloEditor` cambia `res.status(401)` a `res.status(403)`.

4. **`exp-u6-l4-ex4` — Pipeline completo: JWT HS256 + Rate Limit + RBAC + Propiedad**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar autenticación HMAC, rate limit por usuario autenticado y autorización por rol/propiedad.
   - **Enunciado**: Protege `PATCH /api/v1/notas/:id` con: (1) verificación HMAC Bearer (`401`), (2) límite máximo de `2` peticiones por `res.locals.auth.sub` (`429`), y (3) solo permite editar si `auth.role === "admin"` o `nota.owner === auth.sub` (`403`). Prueba acceso sin token (`401`), editor ajeno (`403`), editor dueño (`200`), admin (`200`) y 3ª petición del mismo editor (`429`).
   - **initialCode**:
```javascript
const express = require("express");
const crypto = require("node:crypto");

const b64u = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
function sign(p, sec) {
  const hp = `${b64u({ alg: "HS256", typ: "JWT" })}.${b64u(p)}`;
  return `${hp}.${crypto.createHmac("sha256", sec).update(hp).digest("base64url")}`;
}

async function main() {
  const app = express();
  const SECRET = "sec-u6";
  const nota = { id: "1", owner: "ana", texto: "v1" };

  // Implementa authBearer, rateLimitPorSub(max=2) y PATCH /api/v1/notas/:id

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const u = `http://127.0.0.1:${port}/api/v1/notas/1`;
    const tkAna = sign({ sub: "ana", role: "editor", exp: 9999 }, SECRET);
    const tkLeo = sign({ sub: "leo", role: "editor", exp: 9999 }, SECRET);
    const tkAdm = sign({ sub: "root", role: "admin", exp: 9999 }, SECRET);

    const r1 = await fetch(u, { method: "PATCH" });
    const r2 = await fetch(u, { method: "PATCH", headers: { authorization: `Bearer ${tkLeo}` } });
    const r3 = await fetch(u, { method: "PATCH", headers: { authorization: `Bearer ${tkAna}` } });
    const r4 = await fetch(u, { method: "PATCH", headers: { authorization: `Bearer ${tkAdm}` } });
    await fetch(u, { method: "PATCH", headers: { authorization: `Bearer ${tkAna}` } });
    const r5 = await fetch(u, { method: "PATCH", headers: { authorization: `Bearer ${tkAna}` } });
    console.log(r1.status, r2.status, r3.status, r4.status, r5.status);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
401 403 200 200 429
```
   - **Validación**: `mustContain`: `["createHmac(\"sha256\"", "timingSafeEqual(", "status(403)", "status(429)", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica la secuencia exacta `401 403 200 200 429`.
   - **hint**: Comprueba `if (auth.role !== "admin" && nota.owner !== auth.sub) return res.status(403)...` después del rate limiter por `res.locals.auth.sub`.

---

#### Examen de la Unidad 6: Seguridad y autenticación en Express

- **Título**: Evaluación: Seguridad y autenticación en Express
- **Descripción**: Evalúa el endurecimiento HTTP de Express 4 (cabeceras defensivas, límites de payload y ocultación de stack traces), hashing de contraseñas con `scryptSync` + `timingSafeEqual`, tokens HMAC-SHA256 estilo JWT, RBAC y *rate limiting* determinista.
- **passingScore**: 70
- **xpReward**: 300
- **Prerequisito**: `U6-L04`

##### Parte 1 — Teoría (6 preguntas)

1. **`exp-u6-q1`** *(Tema: `X-Powered-By` y cabeceras defensivas)*
   - **Enunciado**: ¿Para qué sirve ejecutar `app.disable("x-powered-by")` y enviar `X-Content-Type-Options: nosniff`?
   - **Opciones**:
     - `A`: Para activar compresión gzip automática.
     - `B`: Para ocultar la firma del framework Express en respuestas y evitar que el navegador reinterprete tipos MIME declarados.
     - `C`: Para habilitar CORS con origen `*`.
     - `D`: Para aumentar el límite de `express.json()` a 100 MB.
   - **Respuesta correcta**: `B`
   - **Explicación**: Reducir la exposición de huella tecnológica y bloquear *MIME sniffing* son prácticas básicas de endurecimiento HTTP.

2. **`exp-u6-q2`** *(Tema: Límite de cuerpo JSON)*
   - **Enunciado**: Si configuras `app.use(express.json({ limit: "1kb" }))` y un cliente envía un JSON de 5 KB, ¿qué código de estado HTTP corresponde?
   - **Opciones**:
     - `A`: `413 Payload Too Large`
     - `B`: `204 No Content`
     - `C`: `301 Moved Permanently`
     - `D`: `409 Conflict`
   - **Respuesta correcta**: `A`
   - **Explicación**: `express.json()` corta la lectura al exceder `limit` y pasa un error con `status: 413` (`entity.too.large`).

3. **`exp-u6-q3`** *(Tema: `scryptSync` + `timingSafeEqual`)*
   - **Enunciado**: ¿Por qué se combina un `salt` único generado con `randomBytes` junto con `scryptSync` y `timingSafeEqual`?
   - **Opciones**:
     - `A`: Porque `scryptSync` permite descifrar la contraseña original cuando el usuario la olvida.
     - `B`: Porque `randomBytes` evita hashes iguales para contraseñas idénticas, `scrypt` encarece la fuerza bruta y `timingSafeEqual` evita fugas por tiempo de comparación.
     - `C`: Porque `timingSafeEqual` convierte cadenas a Base64URL.
     - `D`: Porque `SHA-256` es demasiado lento en Node 20.
   - **Respuesta correcta**: `B`
   - **Explicación**: Cada componente cubre una amenaza distinta: *rainbow tables* (salt), ataques offline paralelos (*key stretching* con `scrypt`) y ataques de tiempo (`timingSafeEqual`).

4. **`exp-u6-q4`** *(Tema: Seguridad en JWT HS256)*
   - **Enunciado**: ¿Qué ocurre si verificas el contenido de `payload.role` *antes* de comprobar la firma HMAC y aceptarás `alg: "none"`?
   - **Opciones**:
     - `A`: Node cifra el payload automáticamente.
     - `B`: Un atacante puede fabricar un token sin firma válida declarando `role: "admin"` y `alg: "none"`.
     - `C`: `express.json()` rechaza el token en la capa de red.
     - `D`: La cabecera `Authorization` se convierte en `res.locals`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Siempre debes exigir algoritmo esperado (`"HS256"`), verificar firma HMAC con `timingSafeEqual` primero y solo entonces leer el payload y validar `exp`.

5. **`exp-u6-q5`** *(Tema: `401` vs `403`)*
   - **Enunciado**: Un usuario con token válido y rol `"viewer"` intenta ejecutar `DELETE /usuarios/5`, reservado para `"admin"`. ¿Qué código HTTP es correcto?
   - **Opciones**:
     - `A`: `401 Unauthorized`
     - `B`: `404 Not Found`
     - `C`: `403 Forbidden`
     - `D`: `429 Too Many Requests`
   - **Respuesta correcta**: `C`
   - **Explicación**: El usuario sí está autenticado (`401` sería incorrecto), pero carece de autorización para esa operación (`403`).

6. **`exp-u6-q6`** *(Tema: Rate Limiting seguro)*
   - **Enunciado**: ¿Cuál es la falla al usar exclusivamente `req.get("X-Forwarded-For")` como clave del *rate limiter* cuando la app escucha directamente sin proxy confiable?
   - **Opciones**:
     - `A`: Que `req.get()` devuelve un `Buffer`.
     - `B`: Que `Map` no acepta cadenas con puntos.
     - `C`: Que la cabecera es insensible a mayúsculas.
     - `D`: Que cualquier cliente puede falsificar un valor distinto de `X-Forwarded-For` en cada petición y evadir el límite.
   - **Respuesta correcta**: `D`
   - **Explicación**: Las cabeceras enviadas por el cliente no son confiables sin un proxy intermedio validado; limita por identidad autenticada (`sub`) o IP real del socket.

##### Parte 2 — Práctica (2 retos integradores)

1. **`exp-u6-p1`** — *Login `scrypt` + Emisión de token HMAC-SHA256*
   - **Habilidad evaluada**: Integrar verificación de contraseña con `scryptSync` + `timingSafeEqual` y emisión de token JWT HS256 con expiración.
   - **Enunciado**: Construye `POST /auth/login` con `app.disable("x-powered-by")` y `express.json({ limit: "1kb" })`:
     - Almacena un usuario `"clara@dev.io"` con contraseña `"Clave#2026"` hasheada con `scryptSync` y salt aleatorio.
     - Ante credenciales inválidas devuelve `401`; si coinciden, firma un token HS256 `{ sub: "1", role: "editor", exp: 5000 }` y devuelve `200` `{ token }`.
     - Verifica además el token resultante con `verificarJwt(..., 1000)`.
   - **initialCode**:
```javascript
const express = require("express");
const crypto = require("node:crypto");

// Implementa hashPassword, verifyPassword, firmarJwt y verificarJwt

async function main() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "1kb" }));
  const SECRET = "clave-examen-6";

  const usuarios = new Map([
    ["clara@dev.io", { id: "1", role: "editor", passwordHash: hashPassword("Clave#2026") }],
  ]);

  // Registra POST /auth/login

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const url = `http://127.0.0.1:${port}/auth/login`;
    const rBad = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "clara@dev.io", password: "mal" }) });
    const rOk = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "clara@dev.io", password: "Clave#2026" }) });
    const { token } = await rOk.json();
    const claims = verificarJwt(token, SECRET, 1000);
    console.log(rBad.status, rOk.status, rOk.headers.get("x-powered-by"), claims.sub, claims.role);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
401 200 null 1 editor
```
   - **Validación**: `mustContain`: `["scryptSync(", "createHmac(\"sha256\"", "timingSafeEqual(", "app.disable(\"x-powered-by\")", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica autenticación real y firma verificable del token emitido.
   - **hint**: Recuerda comprobar longitudes de `Buffer` antes de `crypto.timingSafeEqual` tanto en `verifyPassword` como en `verificarJwt`.

2. **`exp-u6-p2`** — *Ruta protegida con Bearer, RBAC y Rate Limiter por ventana*
   - **Habilidad evaluada**: Componer middleware Bearer HMAC, control de rol (`403`) y limitador de tasa (`429`) con reloj determinista.
   - **Enunciado**: Protege `POST /api/v1/despliegues` con:
     1. Middleware `Bearer` que valide tokens HS256 (`nowSec = 1000`).
     2. Middleware RBAC que exija `role === "ops"` (`403` para otros roles).
     3. Rate limiter de `1` petición cada `1000 ms` por `res.locals.auth.sub`.
     Prueba: sin token (`401`), rol `"dev"` (`403`), `"ops"` 1ª llamada (`201`), `"ops"` 2ª llamada en misma ventana (`429`), y `"ops"` tras avanzar reloj `+1000 ms` (`201`).
   - **initialCode**:
```javascript
const express = require("express");
const crypto = require("node:crypto");

const b64u = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
function sign(p, sec) {
  const hp = `${b64u({ alg: "HS256", typ: "JWT" })}.${b64u(p)}`;
  return `${hp}.${crypto.createHmac("sha256", sec).update(hp).digest("base64url")}`;
}

async function main() {
  const app = express();
  const SECRET = "ops-secret";
  let relojMs = 1000000;

  // Configura middleware Bearer, RBAC ("ops"), Rate Limiter y POST /api/v1/despliegues

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const u = `http://127.0.0.1:${port}/api/v1/despliegues`;
    const tkDev = sign({ sub: "u1", role: "dev", exp: 2000 }, SECRET);
    const tkOps = sign({ sub: "u2", role: "ops", exp: 2000 }, SECRET);
    const r1 = await fetch(u, { method: "POST" });
    const r2 = await fetch(u, { method: "POST", headers: { authorization: `Bearer ${tkDev}` } });
    const r3 = await fetch(u, { method: "POST", headers: { authorization: `Bearer ${tkOps}` } });
    const r4 = await fetch(u, { method: "POST", headers: { authorization: `Bearer ${tkOps}` } });
    relojMs += 1000;
    const r5 = await fetch(u, { method: "POST", headers: { authorization: `Bearer ${tkOps}` } });
    console.log(r1.status, r2.status, r3.status, r4.status, r5.status);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
401 403 201 429 201
```
   - **Validación**: `mustContain`: `["Bearer ", "status(403)", "status(429)", "res.locals.auth.sub", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica orden `auth -> rbac -> rateLimit` (para que un usuario `"dev"` rechazado con `403` no consuma cuota o viceversa según secuencia pedida) y reinicio al avanzar `relojMs`.
   - **hint**: Usa `Math.floor(relojMs / 1000)` como `nowSec` para verificar `exp` y `relojMs` en milisegundos para `resetAt = relojMs + 1000`.

---

### Unidad 7: Pruebas, observabilidad y proyecto API (`pruebas-y-proyecto-api`)

#### Lección U7-L01: Pruebas automatizadas de endpoints Express con `node:assert/strict` sobre servidor efímero en `127.0.0.1:0`

- **Código**: `U7-L01`
- **Título**: Pruebas automatizadas de endpoints Express con `node:assert/strict` sobre servidor efímero en `127.0.0.1:0`
- **previousTitles**: `[]`
- **Duración estimada**: 15 min
- **xpReward**: 240
- **Prerequisito**: `U6-L04` (+ Examen U6)

##### Objetivo pedagógico
Construir suites de pruebas de integración deterministas para aplicaciones Express usando únicamente `node:assert/strict`, el patrón fábrica `createApp()` para aislar estado por prueba y un helper `withTestServer(app, fn)` en `127.0.0.1:0` con cierre garantizado `server.close()`.

##### Contexto práctico
Para verificar que tus rutas, middlewares y códigos HTTP realmente funcionan juntos, necesitas pruebas de integración reales sobre HTTP sin depender de puertos fijos ni dejar estado compartido entre casos de prueba.

##### Teoría detallada
Probar una API Express de forma fiable sin librerías externas se apoya en tres pilares:
1. **Separar `createApp()` de `app.listen()`**: si tu aplicación se crea mediante una función fábrica `createApp(deps)` que inicializa un estado limpio en cada llamada, cada prueba obtiene una instancia aislada sin contaminación de datos de la prueba anterior.
2. **Helper `withTestServer(app, fn)`**: levanta `app.listen(0, "127.0.0.1", ...)` para recibir un puerto efímero libre, construye `baseUrl = \`http://127.0.0.1:${port}\``, ejecuta `await fn(baseUrl)` dentro de `try` y ejecuta `server.close()` en `finally`.
3. **Aserciones estrictas con `node:assert/strict`**:
   - `assert.equal(res.status, 201)` (usa igualdad estricta `===`, no coerción `==` del `assert` clásico).
   - `assert.deepEqual(json, esperado)` para comparar objetos y arreglos completos por estructura.
   - `assert.match(header, /application\/json/)` para comprobar cabeceras.
   - `await assert.rejects(...)` para validar que funciones asíncronas fallen cuando corresponde.

##### Comparación / Errores comunes
- **Compartir una única instancia global de `app` entre múltiples pruebas**: las filas creadas en el test 1 rompen el conteo esperado en el test 2.
- **Usar `require("node:assert")` en lugar de `require("node:assert/strict")`**: `assert.equal("200", 200)` pasaría silenciosamente en modo no estricto; usa siempre `node:assert/strict`.
- **Olvidar `server.close()` si falla un `assert`**: un `assert.equal` fallido lanza `AssertionError`; si `server.close()` no está dentro de `finally`, el proceso queda bloqueado con el socket abierto.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Fábrica aislada**: cada caso de prueba invoca `createApp()` obteniendo un repositorio nuevo vacío.
2. **Arranque efímero**: `withTestServer` enlaza en `127.0.0.1:0` y obtiene el puerto asignado por el sistema.
3. **Peticiones + `assert/strict`**: el test envía `fetch` reales y valida estado, cabeceras y cuerpo JSON con `assert.equal` / `assert.deepEqual`.
4. **Limpieza garantizada**: incluso ante un fallo de aserción, el bloque `finally` ejecuta `server.close()`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u7-l1-example-1`) — Helper `withTestServer` + `createApp()` + `node:assert/strict`**
Ejecuta dos pruebas de integración independientes garantizando aislamiento total entre ambas.
```javascript
const express = require("express");
const assert = require("node:assert/strict");

function createApp() {
  const app = express();
  app.use(express.json());
  const items = [];
  app.post("/items", (req, res) => {
    const item = { id: items.length + 1, nombre: req.body.nombre };
    items.push(item);
    res.status(201).json(item);
  });
  app.get("/items", (_req, res) => res.json({ total: items.length, items }));
  return app;
}

async function withTestServer(app, fn) {
  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();
  try {
    return await fn(`http://127.0.0.1:${port}`);
  } finally {
    server.close();
  }
}

async function main() {
  await withTestServer(createApp(), async (base) => {
    const r = await fetch(`${base}/items`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ nombre: "Lapiz" }),
    });
    assert.equal(r.status, 201);
    assert.deepEqual(await r.json(), { id: 1, nombre: "Lapiz" });
  });

  await withTestServer(createApp(), async (base) => {
    const r = await fetch(`${base}/items`);
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { total: 0, items: [] });
  });

  console.log("2 pruebas pasaron con aislamiento");
}

main();
```
`expectedOutput`:
```text
2 pruebas pasaron con aislamiento
```

**Ejemplo 2 (`exp-u7-l1-example-2`) — Mini corredor secuencial de pruebas con reporte determinista**
Organiza un pequeño runner `runSuite(casos)` que imprime el estado `[PASS]` de cada caso de prueba Express.
```javascript
const express = require("express");
const assert = require("node:assert/strict");

function createApp() {
  const app = express();
  app.get("/estado", (_req, res) => res.json({ activo: true }));
  app.use((_req, res) => res.status(404).json({ error: "No existe" }));
  return app;
}

async function runTest(nombre, fn) {
  const server = await new Promise((resolve) => {
    const s = createApp().listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();
  try {
    await fn(`http://127.0.0.1:${port}`);
    console.log(`PASS: ${nombre}`);
  } finally {
    server.close();
  }
}

async function main() {
  await runTest("GET /estado responde 200", async (base) => {
    const r = await fetch(`${base}/estado`);
    assert.equal(r.status, 200);
    assert.match(r.headers.get("content-type"), /application\/json/);
    assert.deepEqual(await r.json(), { activo: true });
  });

  await runTest("Ruta inexistente responde 404", async (base) => {
    const r = await fetch(`${base}/desconocida`);
    assert.equal(r.status, 404);
    assert.deepEqual(await r.json(), { error: "No existe" });
  });
}

main();
```
`expectedOutput`:
```text
PASS: GET /estado responde 200
PASS: Ruta inexistente responde 404
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u7-l1-ex1` — Verificar código, cabecera y cuerpo con `node:assert/strict`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir aserciones estrictas `assert.equal`, `assert.match` y `assert.deepEqual` contra un servidor Express efímero.
   - **Enunciado**: Completa la prueba de `GET /version` usando `node:assert/strict` para afirmar que el estado es `200`, `content-type` coincide con `/application\/json/` y el JSON es `{ version: "1.0" }`, cerrando con `server.close()`.
   - **initialCode**:
```javascript
const express = require("express");
const assert = require("node:assert/strict");

async function main() {
  const app = express();
  app.get("/version", (_req, res) => res.json({ version: "1.0" }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r = await fetch(`http://127.0.0.1:${port}/version`);
    // Agrega assert.equal, assert.match y assert.deepEqual
    console.log("Prueba OK");
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
Prueba OK
```
   - **Validación**: `mustContain`: `["node:assert/strict", "assert.equal(", "assert.match(", "assert.deepEqual(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que todas las aserciones se ejecuten realmente sobre la respuesta HTTP.
   - **hint**: Lee `const body = await r.json();` y ejecuta `assert.equal(r.status, 200); assert.match(r.headers.get("content-type"), /application\/json/); assert.deepEqual(body, { version: "1.0" });`.

2. **`exp-u7-l1-ex2` — Construir helper `withServer(createApp, fn)` reutilizable**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Encapsular el ciclo `listen(0, "127.0.0.1") -> callback -> finally { server.close() }` para aislar casos de prueba.
   - **Enunciado**: Implementa `withServer(createApp, fn)` para que en cada llamada instancie un nuevo servidor desde `createApp()`, le pase `baseUrl` a `fn` y cierre en `finally`. Ejecuta dos pruebas comprobando que el arreglo `lista` inicia vacío en ambas.
   - **initialCode**:
```javascript
const express = require("express");
const assert = require("node:assert/strict");

function createApp() {
  const app = express();
  app.use(express.json());
  const lista = [];
  app.post("/items", (req, res) => { lista.push(req.body.nombre); res.status(201).json({ total: lista.length }); });
  app.get("/items", (_req, res) => res.json({ total: lista.length }));
  return app;
}

async function withServer(factory, fn) {
  // Levanta factory() en 127.0.0.1:0, ejecuta await fn(baseUrl) y cierra en finally
}

async function main() {
  await withServer(createApp, async (base) => {
    const r = await fetch(`${base}/items`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ nombre: "A" }) });
    assert.equal((await r.json()).total, 1);
  });
  await withServer(createApp, async (base) => {
    const r = await fetch(`${base}/items`);
    assert.equal((await r.json()).total, 0);
  });
  console.log("Aislamiento verificado");
}

main();
```
   - **expectedOutput**:
```text
Aislamiento verificado
```
   - **Validación**: `mustContain`: `["listen(0, \"127.0.0.1\"", "finally", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica aislamiento de memoria entre invocaciones.
   - **hint**: Crea `const server = await new Promise((resolve) => { const s = factory().listen(0, "127.0.0.1", () => resolve(s)); });`.

3. **`exp-u7-l1-ex3` — Reparar fuga de socket y aserción no estricta en suite de pruebas**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar falsos positivos de `assert` clásico (`"200" == 200`) y garantizar `server.close()` cuando una prueba falla y se captura.
   - **Enunciado**: La suite siguiente importa `node:assert` no estricto (dejando pasar `"200" == 200`) y coloca `server.close()` fuera de `finally`, dejando el servidor abierto si el test 1 falla. Migra a `node:assert/strict`, mueve `server.close()` a `finally` y corrige la expectativa en el test 1 (`400` en lugar de `"200"`).
   - **initialCode**:
```javascript
const express = require("express");
const assert = require("node:assert");

async function main() {
  const app = express();
  app.get("/edad/:n", (req, res) => {
    const n = Number(req.params.n);
    if (!Number.isInteger(n) || n < 0) return res.status(400).json({ error: "Invalido" });
    res.json({ n });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  const r1 = await fetch(`http://127.0.0.1:${port}/edad/abc`);
  assert.equal(r1.status, 400);
  const r2 = await fetch(`http://127.0.0.1:${port}/edad/18`);
  assert.equal(r2.status, "200");
  server.close();
  console.log("Suite estricta OK");
}

main();
```
   - **expectedOutput**:
```text
Suite estricta OK
```
   - **Validación**: `mustContain`: `["node:assert/strict", "assert.equal(r2.status, 200)", "try {", "finally {", "server.close()"]` | `mustNotContain`: `["\"200\""]` | `hiddenValidation`: verifica igualdad numérica estricta `200` y protección `try/finally`.
   - **hint**: Cambia el import a `require("node:assert/strict")`, cambia `"200"` a `200` y envuelve los `fetch`/`assert` en `try { ... } finally { server.close(); }`.

4. **`exp-u7-l1-ex4` — Suite completa de 3 casos (camino feliz, validación `400` y `404`)**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Diseñar una batería de pruebas automatizadas sobre una API CRUD pequeña verificando todos sus contratos.
   - **Enunciado**: Escribe `ejecutarSuite(createApp)` con 3 pruebas independientes que verifiquen:
     1. `POST /tareas` con `{ titulo: "Test" }` retorna `201` y `GET /tareas/1` retorna `{ id: 1, titulo: "Test" }`.
     2. `POST /tareas` sin `titulo` retorna `400`.
     3. `GET /tareas/999` retorna `404`.
     Imprime `Suite: 3/3 OK` al finalizar.
   - **initialCode**:
```javascript
const express = require("express");
const assert = require("node:assert/strict");

function createApp() {
  const app = express();
  app.use(express.json());
  const map = new Map();
  let seq = 1;
  app.post("/tareas", (req, res) => {
    const t = req.body?.titulo;
    if (typeof t !== "string" || !t.trim()) return res.status(400).json({ error: "Titulo requerido" });
    const item = { id: seq++, titulo: t.trim() };
    map.set(item.id, item);
    res.status(201).json(item);
  });
  app.get("/tareas/:id", (req, res) => {
    const item = map.get(Number(req.params.id));
    if (!item) return res.status(404).json({ error: "No existe" });
    res.json(item);
  });
  return app;
}

async function main() {
  // Implementa el helper loopback y los 3 casos con node:assert/strict
}

main();
```
   - **expectedOutput**:
```text
Suite: 3/3 OK
```
   - **Validación**: `mustContain`: `["node:assert/strict", "assert.equal(", "assert.deepEqual(", "listen(0, \"127.0.0.1\"", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba ejecución real de los tres escenarios contra servidores efímeros.
   - **hint**: Crea `async function probar(fn)` que levante `createApp()` en `0, "127.0.0.1"`, pase `base` a `fn` y llame `server.close()` en `finally`.

---

#### Lección U7-L02: Observabilidad básica: logs JSON estructurados, `X-Request-Id` y endpoint `/health`

- **Código**: `U7-L02`
- **Título**: Observabilidad básica: logs JSON estructurados, `X-Request-Id` y endpoint `/health`
- **previousTitles**: `[]`
- **Duración estimada**: 15 min
- **xpReward**: 240
- **Prerequisito**: `U7-L01`

##### Objetivo pedagógico
Instrumentar un servicio Express con correlación mediante `X-Request-Id`, emisión de logs JSON estructurados en `res.on("finish")` redactando datos sensibles, y un endpoint de salud `/health` con verificación de dependencias internas (`200` vs `503`).

##### Contexto práctico
Cuando ocurre un fallo en producción, líneas de texto sueltas como `console.log("error en pago")` son imposibles de filtrar. Los logs JSON estructurados vinculados a un `requestId` y un `/health` preciso permiten a los balanceadores y sistemas de monitoreo detectar degradaciones al instante.

##### Teoría detallada
La observabilidad práctica en Express se compone de tres piezas ligeras:
1. **Correlación con `X-Request-Id`**: un middleware inicial lee `req.get("X-Request-Id")`; si el cliente o proxy ya envió uno válido, lo reutiliza; si no, genera uno (`crypto.randomUUID()` o generador inyectable en pruebas), lo guarda en `res.locals.requestId` y lo devuelve siempre en la cabecera de respuesta `res.set("X-Request-Id", requestId)`.
2. **Logs JSON estructurados en `"finish"`**: al completarse la respuesta (`res.on("finish", ...)`), se escribe una línea JSON (`JSON.stringify({ level, requestId, method, path, status, durationMs })`) usando un `logger` inyectable (`(entry) => ...`). Nunca se registran cabeceras `Authorization`, cookies ni contraseñas.
3. **Health checks (`/health` y `/ready`)**:
   - `/health` (liveness): confirma rápidamente que el proceso Express responde (`200 { status: "ok" }`).
   - `/ready` (readiness): ejecuta comprobaciones de dependencias críticas (por ejemplo un almacenamiento o caché); si todas responden bien devuelve `200 { status: "ready", checks }`, y si alguna falla devuelve **`503 Service Unavailable`** (`{ status: "degraded", checks }`) para que el balanceador deje de enviarle tráfico.

##### Comparación / Errores comunes
- **Registrar `req.headers` o `req.body` completo en el log**: expone tokens `Bearer`, claves API y contraseñas en texto claro en los archivos de log.
- **Devolver `200 OK` en `/ready` cuando la base de datos está caída**: engaña al orquestador, que seguirá enrutando usuarios hacia una instancia rota; devuelve `503`.
- **Generar logs sin `requestId`**: impide agrupar todas las líneas producidas por una misma petición fallida.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Asignación de `X-Request-Id`**: si la petición no trae ID, el middleware genera uno y lo adjunta a `res.locals` y a la cabecera de respuesta.
2. **Medición determinista**: guarda el instante inicial antes de llamar a `next()`.
3. **Comprobación de salud**: `/ready` evalúa cada check de dependencia y decide entre `200` (`ready`) y `503` (`degraded`).
4. **Emisión en `finish`**: al salir la respuesta, el logger emite exactamente un objeto JSON estructurado con `requestId`, `method`, `path` y `status`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u7-l2-example-1`) — Middleware de `X-Request-Id` y logs JSON estructurados**
Preserva el `X-Request-Id` entrante o genera uno determinista, y emite logs JSON limpios al terminar la respuesta.
```javascript
const express = require("express");

function createObservability({ nextId, onLog }) {
  return (req, res, next) => {
    const requestId = req.get("X-Request-Id") || nextId();
    res.locals.requestId = requestId;
    res.set("X-Request-Id", requestId);

    res.on("finish", () => {
      onLog(JSON.stringify({
        level: res.statusCode >= 500 ? "error" : "info",
        requestId,
        method: req.method,
        path: req.path,
        status: res.statusCode,
      }));
    });
    next();
  };
}

async function main() {
  const app = express();
  let seq = 1;
  const logs = [];

  app.use(createObservability({ nextId: () => `req-${seq++}`, onLog: (line) => logs.push(line) }));
  app.get("/orden", (_req, res) => res.json({ id: res.locals.requestId }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    await fetch(`http://127.0.0.1:${port}/orden`);
    await fetch(`http://127.0.0.1:${port}/orden`, { headers: { "x-request-id": "ext-99" } });
    for (const l of logs) console.log(l);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
{"level":"info","requestId":"req-1","method":"GET","path":"/orden","status":200}
{"level":"info","requestId":"ext-99","method":"GET","path":"/orden","status":200}
```

**Ejemplo 2 (`exp-u7-l2-example-2`) — Endpoint `/health` y `/ready` (`200` vs `503`)**
Evalúa un estado de dependencia simulada para responder `200` cuando está lista o `503` cuando está degradada.
```javascript
const express = require("express");

async function main() {
  const app = express();
  let dbLista = true;

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.get("/ready", async (_req, res) => {
    const ok = dbLista;
    res.status(ok ? 200 : 503).json({
      status: ok ? "ready" : "degraded",
      checks: { store: ok ? "up" : "down" },
    });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const h = await fetch(`http://127.0.0.1:${port}/health`);
    const rUp = await fetch(`http://127.0.0.1:${port}/ready`);
    dbLista = false;
    const rDown = await fetch(`http://127.0.0.1:${port}/ready`);
    console.log(h.status, (await h.json()).status);
    console.log(rUp.status, (await rUp.json()).status);
    console.log(rDown.status, (await rDown.json()).status);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
200 ok
200 ready
503 degraded
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u7-l2-ex1` — Propagar o generar `X-Request-Id`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Leer `X-Request-Id` entrante, generar respaldo determinista si falta y devolverlo en cabecera y `res.locals`.
   - **Enunciado**: Escribe un middleware que tome `req.get("X-Request-Id")` o genere `"gen-" + (++n)`, lo guarde en `res.locals.requestId` y lo devuelva en la cabecera `X-Request-Id`. Verifica ambas ramas en `GET /ping`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  let n = 0;

  // Registra middleware X-Request-Id y GET /ping

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/ping`);
    const r2 = await fetch(`http://127.0.0.1:${port}/ping`, { headers: { "x-request-id": "cli-7" } });
    console.log(r1.headers.get("x-request-id"), (await r1.json()).requestId);
    console.log(r2.headers.get("x-request-id"), (await r2.json()).requestId);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
gen-1 gen-1
cli-7 cli-7
```
   - **Validación**: `mustContain`: `["req.get(\"X-Request-Id\")", "res.set(\"X-Request-Id\"", "res.locals.requestId", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba preservación del ID entrante y generación cuando falta.
   - **hint**: Usa `const id = req.get("X-Request-Id") || \`gen-${++n}\`; res.locals.requestId = id; res.set("X-Request-Id", id); next();`.

2. **`exp-u7-l2-ex2` — Endpoint `/ready` con múltiples checks y código `503`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Evaluar chequeos asíncronos de dependencias y retornar `200` o `503` según el resultado agregado.
   - **Enunciado**: Implementa `GET /ready` ejecutando `checks = { storage: () => true, cache: () => cacheOk }`. Si todos devuelven `true`, responde `200` `{ status: "ready" }`; si alguno falla, responde `503` `{ status: "degraded", fallos }`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  let cacheOk = true;
  const checks = {
    storage: async () => true,
    cache: async () => cacheOk,
  };

  // Implementa GET /ready evaluando checks

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/ready`);
    cacheOk = false;
    const r2 = await fetch(`http://127.0.0.1:${port}/ready`);
    console.log(r1.status, (await r1.json()).status);
    console.log(r2.status, await r2.json());
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 ready
503 { status: 'degraded', fallos: [ 'cache' ] }
```
   - **Validación**: `mustContain`: `["503", "degraded", "Object.entries(checks)", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica transición de `200 ready` a `503 degraded` indicando la dependencia caída.
   - **hint**: Recorre `for (const [nombre, fn] of Object.entries(checks))` y si `!(await fn())` agrega `nombre` a `fallos`.

3. **`exp-u7-l2-ex3` — Redactar cabeceras sensibles en logger JSON estructurado**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar filtración de credenciales en logs de auditoría y redactarlas antes de serializar JSON.
   - **Enunciado**: El logger siguiente imprime literalmente la cabecera `authorization` en el JSON de salida, filtrando tokens secretos. Corrígelo redactando cualquier valor de `authorization` (o `x-api-key`) como `"[REDACTED]"` cuando esté presente, y manteniendo `level`, `method`, `path` y `status`.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const logs = [];

  app.use((req, res, next) => {
    res.on("finish", () => {
      logs.push(JSON.stringify({
        level: "info",
        method: req.method,
        path: req.path,
        status: res.statusCode,
        auth: req.get("Authorization") ?? null,
      }));
    });
    next();
  });

  app.get("/seguro", (_req, res) => res.json({ ok: true }));

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    await fetch(`http://127.0.0.1:${port}/seguro`, { headers: { authorization: "Bearer secreto-real-123" } });
    console.log(logs[0]);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
{"level":"info","method":"GET","path":"/seguro","status":200,"auth":"[REDACTED]"}
```
   - **Validación**: `mustContain`: `["[REDACTED]", "JSON.stringify(", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `"secreto-real-123"` jamás aparezca en `logs`.
   - **hint**: Reemplaza `req.get("Authorization") ?? null` por `req.get("Authorization") ? "[REDACTED]" : null`.

4. **`exp-u7-l2-ex4` — Instrumentación completa: `X-Request-Id` + nivel por código HTTP + `/health`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar trazabilidad de IDs, clasificación de nivel (`info` / `warn` / `error`) según código HTTP y endpoint `/health` silencioso o auditado.
   - **Enunciado**: Implementa una app con middleware de observabilidad que asigne `X-Request-Id` (`id-1`, `id-2`, `id-3`) y registre en `logs` objetos JSON con `{ requestId, status, level }` donde `level` sea `"error"` si `status >= 500`, `"warn"` si `status >= 400` y `"info"` en otro caso. Registra `/health` (`200`), `/bad` (`400`) y `/boom` (lanza error capturado como `500`).
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const logs = [];
  let seq = 0;

  // 1. Middleware de requestId + res.on("finish")
  // 2. Rutas /health, /bad y /boom
  // 3. Error handler 500

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    await fetch(`http://127.0.0.1:${port}/health`);
    await fetch(`http://127.0.0.1:${port}/bad`);
    await fetch(`http://127.0.0.1:${port}/boom`);
    for (const l of logs) console.log(l);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
{"requestId":"id-1","status":200,"level":"info"}
{"requestId":"id-2","status":400,"level":"warn"}
{"requestId":"id-3","status":500,"level":"error"}
```
   - **Validación**: `mustContain`: `["res.on(\"finish\"", "JSON.stringify(", "\"warn\"", "\"error\"", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica clasificación exacta de niveles y presencia de `requestId` en los tres casos.
   - **hint**: Calcula `const level = res.statusCode >= 500 ? "error" : res.statusCode >= 400 ? "warn" : "info";` dentro de `res.on("finish", ...)`.

---

#### Lección U7-L03: Proyecto integrador — Mini API REST completa

- **Código**: `U7-L03`
- **Título**: Proyecto integrador — Mini API REST completa
- **previousTitles**: `[]`
- **Duración estimada**: 20 min
- **xpReward**: 280
- **Prerequisito**: `U7-L02`

##### Objetivo pedagógico
Integrar todas las disciplinas del curso en una Mini API REST modular completa sobre Node 20 + Express 4: endurecimiento HTTP, observabilidad (`X-Request-Id` + `/health`), autenticación HMAC Bearer, RBAC por rol/propiedad, CRUD en repositorio por capas, manejador centralizado de errores y suite de pruebas automatizadas con `node:assert/strict`.

##### Contexto práctico
Un servicio real en producción no funciona por piezas sueltas: el router de negocio depende de la autenticación, la autenticación alimenta los logs y el RBAC, el repositorio garantiza invariantes y la suite de pruebas valida de extremo a extremo cada cambio antes del despliegue.

##### Teoría detallada
Al ensamblar una aplicación Express completa conviene seguir una **arquitectura de composición (`createApiApp`)** ordenada de arriba hacia abajo:
1. **Endurecimiento y parseo**: `app.disable("x-powered-by")`, cabeceras defensivas (`nosniff`, `DENY`) y `app.use(express.json({ limit: "8kb" }))`.
2. **Observabilidad temprana**: middleware `X-Request-Id` + logger estructurado en `finish` y ruta pública `GET /health`.
3. **Autenticación y routers versionados (`/api/v1`)**:
   - Sub-router `/auth` (`POST /login` con verificación `scryptSync` + `timingSafeEqual` y emisión de token HS256).
   - Sub-router de dominio `/api/v1/tickets` protegido con middleware `Bearer`, RBAC por rol y validación DTO estricta sin dependencias externas.
4. **Cierre uniforme de errores**: middleware `404` (`ROUTE_NOT_FOUND`) seguido del manejador `(err, req, res, next)` que traduce `AppError` y oculta trazas en `500`, incluyendo `requestId` en todas las respuestas de fallo.
5. **Verificación de extremo a extremo**: función `runTests()` que levanta `createApiApp()` en `127.0.0.1:0`, ejecuta el ciclo completo con `fetch` + `node:assert/strict` y cierra el servidor en `finally`.

##### Comparación / Errores comunes
- **Registrar `/health` debajo de `app.use(requireBearer)`**: impide que balanceadores de carga consulten la salud sin credenciales.
- **No inyectar reloj o logger en `createApiApp(deps)`**: dificulta comprobar expiración de tokens o verificar logs en pruebas sin acoplarse a `console.log` global.
- **Olvidar envolver handlers `async` con `asyncHandler`**: en Express 4 cualquier fallo asíncrono quedaría sin llegar al manejador central de errores.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Capa Base**: `createApiApp()` monta `disable("x-powered-by")`, cabeceras seguras, `express.json({ limit })` y `X-Request-Id`.
2. **Capa Pública**: `/health` y `/api/v1/auth/login` atienden tráfico sin exigir Bearer previo.
3. **Capa Protegida**: `/api/v1/tickets` encadena `requireBearer -> validarDto -> controlador -> servicio -> repositorio Map`.
4. **Capa de Cierre y Tests**: `404` + error handler uniformizan fallos, mientras la suite `assert/strict` verifica cada contrato en `127.0.0.1:0`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`exp-u7-l3-example-1`) — Ensamblado completo de `createApiApp` (Auth + Router + RBAC + CRUD)**
Muestra la estructura completa y limpia de una Mini API REST modular en Node 20 + Express 4.
```javascript
const express = require("express");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");

class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const b64u = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
function signJwt(payload, secret) {
  const hp = `${b64u({ alg: "HS256", typ: "JWT" })}.${b64u(payload)}`;
  return `${hp}.${crypto.createHmac("sha256", secret).update(hp).digest("base64url")}`;
}
function verifyJwt(token, secret, nowSec) {
  const [h, p, s] = token.split(".");
  if (!h || !p || !s) return null;
  const a = crypto.createHmac("sha256", secret).update(`${h}.${p}`).digest();
  const b = Buffer.from(s, "base64url");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const data = JSON.parse(Buffer.from(p, "base64url").toString("utf8"));
  return data.exp > nowSec ? data : null;
}

function createApiApp({ secret = "api-secret", nowSec = () => 1000 } = {}) {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "4kb" }));

  let reqSeq = 0;
  app.use((req, res, next) => {
    const id = req.get("X-Request-Id") || `req-${++reqSeq}`;
    res.locals.requestId = id;
    res.set("X-Request-Id", id);
    next();
  });

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  const requireAuth = (req, res, next) => {
    const auth = req.get("Authorization") ?? "";
    if (!auth.startsWith("Bearer ")) return next(new AppError(401, "NO_AUTH", "Token requerido"));
    const claims = verifyJwt(auth.slice(7), secret, nowSec());
    if (!claims) return next(new AppError(401, "BAD_TOKEN", "Token invalido"));
    res.locals.auth = claims;
    next();
  };

  const tickets = new Map();
  let ticketSeq = 1;
  const router = express.Router();
  router.use(requireAuth);
  router.post("/", (req, res, next) => {
    const titulo = req.body?.titulo;
    if (typeof titulo !== "string" || !titulo.trim()) {
      return next(new AppError(400, "INVALID_TITLE", "Titulo requerido"));
    }
    const item = { id: ticketSeq++, titulo: titulo.trim(), owner: res.locals.auth.sub };
    tickets.set(item.id, item);
    res.status(201).json(item);
  });
  router.get("/", (_req, res) => {
    res.json({ items: [...tickets.values()].sort((a, b) => a.id - b.id) });
  });

  app.use("/api/v1/tickets", router);
  app.use((_req, _res, next) => next(new AppError(404, "NOT_FOUND", "Ruta no encontrada")));
  app.use((err, _req, res, _next) => {
    if (err instanceof AppError) {
      return res.status(err.status).json({ error: { code: err.code, requestId: res.locals.requestId } });
    }
    return res.status(500).json({ error: { code: "INTERNAL_ERROR", requestId: res.locals.requestId } });
  });
  return app;
}

async function main() {
  const app = createApiApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const base = `http://127.0.0.1:${port}`;
    const tk = signJwt({ sub: "ana", role: "user", exp: 5000 }, "api-secret");
    const rH = await fetch(`${base}/health`);
    assert.equal(rH.status, 200);
    const rC = await fetch(`${base}/api/v1/tickets`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${tk}` },
      body: JSON.stringify({ titulo: "Corregir timeout" }),
    });
    assert.equal(rC.status, 201);
    const creado = await rC.json();
    console.log("Creado:", creado.id, creado.owner, rC.headers.get("x-request-id"));
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
Creado: 1 ana req-2
```

**Ejemplo 2 (`exp-u7-l3-example-2`) — Servicio con capa de repositorio en archivo JSON + `asyncHandler` integrados**
Muestra cómo conectar el router final con persistencia atómica en `node:fs/promises` y propagación limpia de errores `async`.
```javascript
const express = require("express");
const fs = require("node:fs/promises");

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

function crearAppPersistente(archivo) {
  const app = express();
  app.use(express.json());
  let cola = Promise.resolve();

  async function leer() {
    try { return JSON.parse(await fs.readFile(archivo, "utf8")); }
    catch (e) { if (e.code === "ENOENT") return []; throw e; }
  }

  app.post("/api/v1/notas", asyncHandler(async (req, res) => {
    const p = cola.then(async () => {
      const lista = await leer();
      const nota = { id: lista.length + 1, texto: req.body.texto };
      lista.push(nota);
      await fs.writeFile(`${archivo}.tmp`, JSON.stringify(lista), "utf8");
      await fs.rename(`${archivo}.tmp`, archivo);
      return nota;
    });
    cola = p.catch(() => {});
    res.status(201).json(await p);
  }));

  app.get("/api/v1/notas", asyncHandler(async (_req, res) => {
    await cola;
    res.json(await leer());
  }));

  return app;
}

async function main() {
  const server = await new Promise((resolve) => {
    const s = crearAppPersistente("proyecto_notas.json").listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const u = `http://127.0.0.1:${port}/api/v1/notas`;
    await fetch(u, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ texto: "Final" }) });
    const lista = await (await fetch(u)).json();
    console.log("Notas:", lista.length, lista[0].texto);
  } finally {
    server.close();
  }
}

main();
```
`expectedOutput`:
```text
Notas: 1 Final
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`exp-u7-l3-ex1` — Montar `/health` público antes de router protegido**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Ordenar endpoints públicos de observabilidad por delante de middlewares de autenticación.
   - **Enunciado**: En `createApp()`, coloca `GET /health` (`200 { ok: true }`) antes de montar el router protegido `/api/v1` (que exige `X-Token === "ok"`, o responde `401`). Verifica que `/health` devuelva `200` sin token y `/api/v1/datos` devuelva `401` sin token.
   - **initialCode**:
```javascript
const express = require("express");

function createApp() {
  const app = express();
  const api = express.Router();
  api.use((req, res, next) => {
    if (req.get("X-Token") !== "ok") return res.status(401).json({ error: "No auth" });
    next();
  });
  api.get("/datos", (_req, res) => res.json({ datos: 1 }));

  // Registra GET /health antes de montar /api/v1
  app.use("/api/v1", api);
  return app;
}

async function main() {
  const server = await new Promise((resolve) => {
    const s = createApp().listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rH = await fetch(`http://127.0.0.1:${port}/health`);
    const rA = await fetch(`http://127.0.0.1:${port}/api/v1/datos`);
    console.log(rH.status, rA.status);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
200 401
```
   - **Validación**: `mustContain`: `["app.get(\"/health\"", "app.use(\"/api/v1\"", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba accesibilidad pública de `/health` y bloqueo `401` en `/api/v1/datos`.
   - **hint**: Añade `app.get("/health", (_req, res) => res.json({ ok: true }));` arriba de `app.use("/api/v1", api);`.

2. **`exp-u7-l3-ex2` — Integrar autenticación `scrypt` + emisión HMAC en `/api/v1/auth/login`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Unir verificación segura de contraseñas y firma de token Bearer en un módulo de autenticación.
   - **Enunciado**: Completa `POST /api/v1/auth/login`: busca el usuario por `email`, valida la contraseña con `verifyPassword(password, user.passwordHash)`, si falla devuelve `401`, y si pasa firma un token HS256 `{ sub: user.id, role: user.role, exp: 9999 }` y devuelve `200` `{ token }`.
   - **initialCode**:
```javascript
const express = require("express");
const crypto = require("node:crypto");

const b64u = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
function hashPassword(pwd) {
  const salt = crypto.randomBytes(16).toString("hex");
  return `${salt}:${crypto.scryptSync(pwd, salt, 64).toString("hex")}`;
}
function verifyPassword(pwd, stored) {
  const [salt, hex] = stored.split(":");
  const a = Buffer.from(hex, "hex");
  const b = crypto.scryptSync(pwd, salt, 64);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function main() {
  const app = express();
  app.use(express.json());
  const SECRET = "proy-secret";
  const users = new Map([["dev@api.io", { id: "u1", role: "editor", passwordHash: hashPassword("pass123") }]]);

  // Implementa POST /api/v1/auth/login

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const u = `http://127.0.0.1:${port}/api/v1/auth/login`;
    const rBad = await fetch(u, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "dev@api.io", password: "mal" }) });
    const rOk = await fetch(u, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "dev@api.io", password: "pass123" }) });
    const { token } = await rOk.json();
    console.log(rBad.status, rOk.status, token.split(".").length);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
401 200 3
```
   - **Validación**: `mustContain`: `["verifyPassword(", "createHmac(\"sha256\"", "\"base64url\"", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica emisión de JWT HS256 de 3 partes únicamente con credenciales correctas.
   - **hint**: Construye `const hp = \`${b64u({ alg: "HS256", typ: "JWT" })}.${b64u({ sub: user.id, role: user.role, exp: 9999 })}\`;` y firma con `createHmac("sha256", SECRET)`.

3. **`exp-u7-l3-ex3` — Depurar fuga de stack, ruta `404` faltante y propiededad en `DELETE`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Auditar una Mini API casi terminada corrigiendo tres fallos de seguridad y contrato HTTP.
   - **Enunciado**: La API siguiente tiene tres fallos: (1) permite a `"ana"` borrar un recurso de `"luis"` sin validar `owner === auth.sub` (`403`), (2) falta el middleware `404` antes del manejador de errores, y (3) el error handler filtra `err.stack`. Corrige los tres fallos.
   - **initialCode**:
```javascript
const express = require("express");

async function main() {
  const app = express();
  const notas = new Map([["1", { id: "1", owner: "luis" }]]);

  app.use((req, res, next) => {
    res.locals.auth = { sub: req.get("X-User") ?? "ana", role: "user" };
    next();
  });

  app.delete("/api/v1/notas/:id", (req, res) => {
    const nota = notas.get(req.params.id);
    if (!nota) return res.status(404).json({ error: "No existe" });
    notas.delete(req.params.id);
    res.status(204).end();
  });

  app.get("/api/v1/boom", () => { throw new Error("DB password"); });

  app.use((err, _req, res, _next) => {
    res.status(500).json({ error: err.message, stack: err.stack });
  });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const rForb = await fetch(`http://127.0.0.1:${port}/api/v1/notas/1`, { method: "DELETE", headers: { "x-user": "ana" } });
    const r404 = await fetch(`http://127.0.0.1:${port}/api/v1/inexistente`);
    const r500 = await fetch(`http://127.0.0.1:${port}/api/v1/boom`);
    const b500 = await r500.json();
    console.log(rForb.status, r404.status, r500.status, b500.error, "stack" in b500);
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
403 404 500 INTERNAL_ERROR false
```
   - **Validación**: `mustContain`: `["nota.owner !== res.locals.auth.sub", "status(403)", "status(404)", "INTERNAL_ERROR", "server.close()"]` | `mustNotContain`: `["stack: err.stack"]` | `hiddenValidation`: verifica protección de propiedad, `404` JSON y ocultación de secretos en `500`.
   - **hint**: Valida propiedad en `DELETE`, agrega `app.use((_req, res) => res.status(404).json({ error: "NOT_FOUND" }))` arriba del error handler, y responde `{ error: "INTERNAL_ERROR" }` en `500`.

4. **`exp-u7-l3-ex4` — Proyecto integrador completo con suite `node:assert/strict`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Construir de principio a fin una Mini API REST completa y validarla mediante una suite determinista en `127.0.0.1:0`.
   - **Enunciado**: Completa `createProjectApi()` con:
     - `app.disable("x-powered-by")`, `express.json({ limit: "2kb" })`, `X-Request-Id` y `GET /health` (`200`).
     - `POST /api/v1/auth/token`: recibe `{ user, role }` y emite JWT HS256 con `exp: 5000`.
     - Router `/api/v1/proyectos` protegido con Bearer HMAC (`nowSec = 1000`): `POST /` (valida `nombre` no vacío o `400`, solo roles `"editor"` o `"admin"` o `403`, crea `{ id, nombre, owner }` y responde `201`), `GET /` (lista ordenada por `id`), y `DELETE /:id` (`204` o `404`).
     - Manejador `404` y error handler central.
     Ejecuta todas las aserciones de la suite provista e imprime `Proyecto API: 5/5 pruebas OK`.
   - **initialCode**:
```javascript
const express = require("express");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");

function createProjectApi() {
  // Implementa la Mini API REST completa según el enunciado
}

async function main() {
  const server = await new Promise((resolve) => {
    const s = createProjectApi().listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    // 1. /health sin x-powered-by y con x-request-id
    const rH = await fetch(`${base}/health`);
    assert.equal(rH.status, 200);
    assert.equal(rH.headers.get("x-powered-by"), null);
    assert.ok(rH.headers.get("x-request-id"));

    // 2. Sin token -> 401
    const r401 = await fetch(`${base}/api/v1/proyectos`);
    assert.equal(r401.status, 401);

    // 3. Emitir tokens viewer y editor
    const tkViewer = (await (await fetch(`${base}/api/v1/auth/token`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ user: "v1", role: "viewer" }) })).json()).token;
    const tkEditor = (await (await fetch(`${base}/api/v1/auth/token`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ user: "e1", role: "editor" }) })).json()).token;

    // 4. viewer no puede crear (403); editor crea (201) y lista (200)
    const r403 = await fetch(`${base}/api/v1/proyectos`, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${tkViewer}` }, body: JSON.stringify({ nombre: "Demo" }) });
    assert.equal(r403.status, 403);

    const r201 = await fetch(`${base}/api/v1/proyectos`, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${tkEditor}` }, body: JSON.stringify({ nombre: "Core" }) });
    assert.equal(r201.status, 201);
    const creado = await r201.json();
    assert.equal(creado.owner, "e1");

    // 5. DELETE -> 204 y ruta desconocida -> 404
    const r204 = await fetch(`${base}/api/v1/proyectos/${creado.id}`, { method: "DELETE", headers: { authorization: `Bearer ${tkEditor}` } });
    assert.equal(r204.status, 204);
    const r404 = await fetch(`${base}/no-existe`);
    assert.equal(r404.status, 404);

    console.log("Proyecto API: 5/5 pruebas OK");
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
Proyecto API: 5/5 pruebas OK
```
   - **Validación**: `mustContain`: `["app.disable(\"x-powered-by\")", "createHmac(\"sha256\"", "timingSafeEqual(", "express.Router()", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que todas las 5 pruebas de integración pasen contra `createProjectApi()`.
   - **hint**: Monta `/health` y `/api/v1/auth/token` antes de proteger `/api/v1/proyectos` con `requireBearer`; aplica RBAC `"editor"|"admin"` en `POST` y `DELETE`.

---

#### Examen de la Unidad 7: Pruebas, observabilidad y proyecto API

- **Título**: Evaluación: Pruebas, observabilidad y proyecto API
- **Descripción**: Consolida el dominio integral del curso: pruebas automatizadas aisladas con `node:assert/strict` en `127.0.0.1:0`, observabilidad (`X-Request-Id`, logs JSON redactados, `/health` y `/ready`), y arquitectura REST completa con Express 4 y Node.js 20.
- **passingScore**: 70
- **xpReward**: 350
- **Prerequisito**: `U7-L03`

##### Parte 1 — Teoría (6 preguntas)

1. **`exp-u7-q1`** *(Tema: Aislamiento de pruebas HTTP)*
   - **Enunciado**: ¿Por qué conviene exportar `createApp()` sin llamar a `app.listen()` dentro del mismo módulo?
   - **Opciones**:
     - `A`: Porque `express()` no funciona si hay más de un archivo.
     - `B`: Porque permite que cada prueba levante una instancia limpia en `127.0.0.1:0` y la cierre con `server.close()`, evitando contaminación de estado y colisiones de puertos.
     - `C`: Porque `node:assert/strict` prohíbe importar archivos con `listen`.
     - `D`: Porque `fetch` solo funciona si `createApp()` es asíncrona.
   - **Respuesta correcta**: `B`
   - **Explicación**: Separar la creación de la aplicación del arranque de red habilita pruebas paralelas o secuenciales totalmente aisladas.

2. **`exp-u7-q2`** *(Tema: `node:assert/strict`)*
   - **Enunciado**: ¿Qué diferencia práctica tiene `require("node:assert/strict")` frente a `require("node:assert")`?
   - **Opciones**:
     - `A`: `assert/strict` usa comparación estricta (`===`) en `equal` y `deepEqual`, evitando falsos positivos como `"200" == 200`.
     - `B`: `assert/strict` inicia automáticamente un servidor HTTP.
     - `C`: `assert/strict` desactiva `try/finally`.
     - `D`: `assert/strict` solo soporta cadenas de texto y no objetos.
   - **Respuesta correcta**: `A`
   - **Explicación**: El modo no estricto de `assert.equal` realiza coerción de tipos (`==`), mientras `assert/strict` aplica equivalencia estricta.

3. **`exp-u7-q3`** *(Tema: Correlación con `X-Request-Id`)*
   - **Enunciado**: ¿Cuál es la utilidad principal de propagar y devolver `X-Request-Id` en todas las respuestas, incluidos los errores `4xx`/`5xx`?
   - **Opciones**:
     - `A`: Reemplaza la necesidad de tokens HMAC-SHA256.
     - `B`: Permite rastrear exactamente qué petición del cliente corresponde a cada registro JSON del servidor al investigar incidentes.
     - `C`: Comprime las cabeceras HTTP automáticamente.
     - `D`: Evita usar `res.on("finish")`.
   - **Respuesta correcta**: `B`
   - **Explicación**: El identificador de correlación une la experiencia reportada por el cliente con la traza exacta en los logs del servidor.

4. **`exp-u7-q4`** *(Tema: Logs estructurados seguros)*
   - **Enunciado**: ¿Qué información nunca debe quedar registrada en texto plano dentro de un log JSON estructurado?
   - **Opciones**:
     - `A`: El método HTTP (`req.method`).
     - `B`: El código de estado (`res.statusCode`).
     - `C`: El `requestId` generado.
     - `D`: Tokens `Authorization: Bearer`, contraseñas o llaves API en claro.
   - **Respuesta correcta**: `D`
   - **Explicación**: Los logs suelen enviarse a agregadores compartidos; credenciales y tokens deben redactarse o excluirse siempre.

5. **`exp-u7-q5`** *(Tema: `/health` vs `/ready`)*
   - **Enunciado**: Un servicio Express responde rápido, pero su almacenamiento crítico está temporalmente inaccesible. ¿Qué debe responder `/ready`?
   - **Opciones**:
     - `A`: `200 OK` con `{ status: "warning" }`.
     - `B`: `503 Service Unavailable` para que el balanceador retire la instancia de la rotación hasta recuperarse.
     - `C`: `404 Not Found`.
     - `D`: `204 No Content`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `503` señala indisponibilidad temporal de dependencias críticas en pruebas de *readiness*.

6. **`exp-u7-q6`** *(Tema: Orden de montaje en arquitectura completa)*
   - **Enunciado**: En Express 4, ¿qué orden garantiza que un error lanzado dentro de un handler `async` llegue con su `X-Request-Id` al manejador de errores sin filtrar su stack?
   - **Opciones**:
     - `A`: Error handler primero → rutas → `express.json()` → `X-Request-Id`.
     - `B`: `X-Request-Id` y `express.json()` → rutas envueltas con `asyncHandler` → middleware `404` → manejador `(err, req, res, next)`.
     - `C`: Rutas → `X-Request-Id` → `express.json()`.
     - `D`: `asyncHandler` sin manejador de 4 parámetros.
   - **Respuesta correcta**: `B`
   - **Explicación**: `X-Request-Id` debe correr al principio para poblar `res.locals.requestId`, `asyncHandler` captura promesas rechazadas hacia `next(err)` y el error handler de 4 parámetros cierra la cadena al final.

##### Parte 2 — Práctica (3 retos integradores)

1. **`exp-u7-p1`** — *Observabilidad + Health/Ready + Suite `node:assert/strict`*
   - **Habilidad evaluada**: Combinar `X-Request-Id`, logs JSON redactados, `/ready` (`200`/`503`) y verificación automatizada con `assert/strict`.
   - **Enunciado**: Implementa `createService()` que reciba `{ isReady, onLog }`:
     - Asigne `X-Request-Id` (`req.get("X-Request-Id") || "srv-1"`).
     - En `res.on("finish")`, llame `onLog` con JSON `{ requestId, status, hasAuth: Boolean(req.get("Authorization")) }` (sin registrar el valor del token).
     - Exponga `GET /ready` devolviendo `200` `{ status: "ready" }` si `isReady()` es `true`, o `503` `{ status: "degraded" }` si es `false`.
     Valida ambos estados y los logs generados usando `node:assert/strict`.
   - **initialCode**:
```javascript
const express = require("express");
const assert = require("node:assert/strict");

function createService({ isReady, onLog }) {
  // Implementa middleware X-Request-Id + log JSON seguro + GET /ready
}

async function main() {
  let listo = true;
  const logs = [];
  const server = await new Promise((resolve) => {
    const s = createService({ isReady: () => listo, onLog: (l) => logs.push(JSON.parse(l)) }).listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();

  try {
    const r1 = await fetch(`http://127.0.0.1:${port}/ready`, { headers: { authorization: "Bearer secreto" } });
    assert.equal(r1.status, 200);
    assert.equal(r1.headers.get("x-request-id"), "srv-1");
    listo = false;
    const r2 = await fetch(`http://127.0.0.1:${port}/ready`, { headers: { "x-request-id": "probe-2" } });
    assert.equal(r2.status, 503);
    assert.deepEqual(logs, [
      { requestId: "srv-1", status: 200, hasAuth: true },
      { requestId: "probe-2", status: 503, hasAuth: false },
    ]);
    console.log("Observabilidad OK");
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
Observabilidad OK
```
   - **Validación**: `mustContain`: `["X-Request-Id", "res.on(\"finish\"", "JSON.stringify(", "503", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica coincidencia exacta del arreglo de logs y estados `200`/`503`.
   - **hint**: Emite `onLog(JSON.stringify({ requestId, status: res.statusCode, hasAuth: Boolean(req.get("Authorization")) }))`.

2. **`exp-u7-p2`** — *API persistente en JSON con validación estricta, `asyncHandler` y pruebas aisladas*
   - **Habilidad evaluada**: Integrar persistencia atómica con `node:fs/promises`, validación estricta, manejo `async` de errores y suite `assert/strict`.
   - **Enunciado**: Construye `createNotesApi(filePath)` con:
     - `POST /api/v1/notes`: valida `title` string no vacío (`400` con `AppError` si falla), persiste en `filePath` usando `.tmp` + `fs.rename` en cola secuencial y responde `201`.
     - `GET /api/v1/notes`: lee `filePath` (manejando `ENOENT` como `[]`) y responde `200` `{ notes }`.
     - Error handler central `(err, _req, res, _next)`.
     Prueba creación inválida (`400`), creación válida (`201`) y lectura posterior (`200`) con `assert/strict`.
   - **initialCode**:
```javascript
const express = require("express");
const fs = require("node:fs/promises");
const assert = require("node:assert/strict");

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

function createNotesApi(filePath) {
  // Implementa cola secuencial, escritura .tmp + rename, rutas y error handler
}

async function main() {
  const archivo = "exam7_notes.json";
  const server = await new Promise((resolve) => {
    const s = createNotesApi(archivo).listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}/api/v1/notes`;

  try {
    const rBad = await fetch(base, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: "" }) });
    assert.equal(rBad.status, 400);
    const rOk = await fetch(base, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: "Nota final" }) });
    assert.equal(rOk.status, 201);
    const rGet = await fetch(base);
    assert.equal(rGet.status, 200);
    assert.deepEqual(await rGet.json(), { notes: [{ id: 1, title: "Nota final" }] });
    console.log("Persistencia API OK");
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
Persistencia API OK
```
   - **Validación**: `mustContain`: `["asyncHandler(", "fs.rename(", ".tmp", "ENOENT", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica archivo en disco y manejo de error `400` vía error handler.
   - **hint**: Lanza un error con `.status = 400` dentro de `asyncHandler` si `title` está vacío; encadena las escrituras en una cola `Promise.resolve()`.

3. **`exp-u7-p3`** — *End-to-end completo: Hardening + Auth HMAC + RBAC + Rate Limit + Suite*
   - **Habilidad evaluada**: Combinar seguridad defensiva, tokens HMAC-SHA256, RBAC, *rate limiting* por identificador y verificación `assert/strict`.
   - **Enunciado**: Implementa `createSecureGateway({ secret, nowMs })`:
     - `app.disable("x-powered-by")`, `express.json({ limit: "1kb" })`, cabecera `X-Content-Type-Options: nosniff`.
     - `POST /api/v1/items`: requiere Bearer HS256 válido (`401`), rol `"admin"` (`403`), máximo `2` peticiones por `sub` en ventana de `1000 ms` (`429`), y responde `201` `{ ok: true }`.
     Ejecuta las aserciones completas de la suite final.
   - **initialCode**:
```javascript
const express = require("express");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");

const b64u = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
function signJwt(payload, secret) {
  const hp = `${b64u({ alg: "HS256", typ: "JWT" })}.${b64u(payload)}`;
  return `${hp}.${crypto.createHmac("sha256", secret).update(hp).digest("base64url")}`;
}

function createSecureGateway({ secret, nowMs }) {
  // Implementa hardening, Bearer HMAC, RBAC ("admin") y rate limiter (max=2, windowMs=1000)
}

async function main() {
  let t = 100000;
  const secret = "gateway-sec";
  const server = await new Promise((resolve) => {
    const s = createSecureGateway({ secret, nowMs: () => t }).listen(0, "127.0.0.1", () => resolve(s));
  });
  const { port } = server.address();
  const url = `http://127.0.0.1:${port}/api/v1/items`;

  try {
    const tkUser = signJwt({ sub: "u1", role: "user", exp: 200 }, secret);
    const tkAdmin = signJwt({ sub: "a1", role: "admin", exp: 200 }, secret);

    const r401 = await fetch(url, { method: "POST" });
    assert.equal(r401.status, 401);
    assert.equal(r401.headers.get("x-powered-by"), null);
    assert.equal(r401.headers.get("x-content-type-options"), "nosniff");

    const r403 = await fetch(url, { method: "POST", headers: { authorization: `Bearer ${tkUser}` } });
    assert.equal(r403.status, 403);

    const r1 = await fetch(url, { method: "POST", headers: { authorization: `Bearer ${tkAdmin}` } });
    const r2 = await fetch(url, { method: "POST", headers: { authorization: `Bearer ${tkAdmin}` } });
    const r3 = await fetch(url, { method: "POST", headers: { authorization: `Bearer ${tkAdmin}` } });
    assert.equal(r1.status, 201);
    assert.equal(r2.status, 201);
    assert.equal(r3.status, 429);

    t += 1000;
    const r4 = await fetch(url, { method: "POST", headers: { authorization: `Bearer ${tkAdmin}` } });
    assert.equal(r4.status, 201);

    console.log("Gateway seguro: 100% verificado");
  } finally {
    server.close();
  }
}

main();
```
   - **expectedOutput**:
```text
Gateway seguro: 100% verificado
```
   - **Validación**: `mustContain`: `["app.disable(\"x-powered-by\")", "nosniff", "createHmac(\"sha256\"", "timingSafeEqual(", "status(403)", "status(429)", "server.close()"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica toda la secuencia `401 -> 403 -> 201 -> 201 -> 429 -> 201`.
   - **hint**: Convierte `nowMs()` a segundos (`Math.floor(nowMs() / 1000)`) para validar `exp`, y usa `nowMs()` en milisegundos para la ventana del *rate limiter*.

---

## 4. Checklist de compatibilidad de entorno y validación

- [x] **Runtime objetivo Node.js 20.x (`worker.py` en Fase 5)**: todo el código utiliza CommonJS (`require(...)`) y APIs nativas estándar de Node.js 20 (`node:events`, `node:stream`, `node:stream/promises`, `node:fs/promises`, `node:path`, `node:http`, `node:crypto`, `node:assert/strict`, `structuredClone`, `Array.prototype.toSorted`, `fetch` global).
- [x] **Dependencia única preinstalada (`express@4`)**: únicamente se importa `express` (v4, inyectado vía `NODE_PATH` en el contenedor de `worker.py`). No se asume `npm install` en tiempo de ejecución ni paquetes externos adicionales (`cors`, `helmet`, `zod`, `jsonwebtoken`, `pg`, `better-sqlite3` o `prisma`), y en Express 4 todo manejo de errores `async` se propaga explícitamente mediante `try/catch` o `asyncHandler`.
- [x] **Aislamiento total de red externa y regla anti-cuelgue loopback**: cero llamadas salientes a Internet; todo servidor (`http.createServer` o `express()`) se enlaza exclusivamente a `"127.0.0.1"` en puerto efímero `0` (`listen(0, "127.0.0.1", ...)`), ejecuta peticiones locales deterministas con `fetch("http://127.0.0.1:" + port + ...)` dentro de `try { ... } finally { server.close(); }` y libera el socket inmediatamente al terminar.
- [x] **Aislamiento de sistema de archivos en workspace temporal**: todas las operaciones con `node:fs/promises` (`U1-L03`, `U5-L02`, `U7-L03`) emplean rutas relativas dentro del `TemporaryDirectory` efímero de `worker.py`, escritura atómica `.tmp` + `fs.rename`, cola secuencial de promesas y manejo explícito de `ENOENT`.
- [x] **Determinismo de salidas**: ninguna salida depende de `Date.now()` vivo, puertos fijos, sistema operativo anfitrión ni parche de versión; las pruebas de expiración HMAC y *rate limiting* emplean relojes inyectables o constantes deterministas.
- [x] **Conteos y suma XP verificados**: **7 unidades progresivas**, **25 lecciones**, **50 `RunnableExample`**, **100 ejercicios únicos** (`exp-u<N>-l<M>-ex1`..`ex4`), **7 exámenes únicos** (**40 preguntas teóricas** equilibradas entre `A`–`D` y **15 retos prácticos integradores**), sumando exactamente **4 600 XP en lecciones + 1 850 XP en exámenes = 6 450 XP totales**.
- [x] **Alcance formativo sin acreditaciones externas**: los 7 exámenes validan dominio práctico y teórico para otorgar XP y desbloquear la unidad siguiente, sin mención ni emisión de acreditaciones externas prohibidas.
