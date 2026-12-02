# Curso de Rust — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Lenguaje** | Rust (`slug: "rust"`) |
| **Versión objetivo del compilador** | Rust estable (`rustc` 1.77+, compatible con edición 2021 y superiores) |
| **Biblioteca disponible en sandbox** | Exclusivamente biblioteca estándar (`std`); prohibidos crates externos (`serde`, `tokio`, `rand`, etc.) |
| **Modelo de ejecución en sandbox** | Archivo único `main.rs` compilado con `rustc` y ejecutado sin `stdin` interactivo ni red; las prácticas de `std::fs` operan exclusivamente sobre rutas relativas dentro del `workspace` temporal de cada ejecución |
| **Estructura curricular** | 7 unidades progresivas · 30 lecciones · 120 ejercicios prácticos · 7 exámenes de unidad (41 preguntas teóricas y 17 retos prácticos) |
| **XP total estimado** | 1 410 XP (`990 XP` en 30 lecciones de 15 a 50 XP + `420 XP` en 7 exámenes de unidad de 60 XP c/u; detalle en Sección 2) |
| **Idioma del contenido** | 100 % español (código fuente, palabras clave, identificadores de Rust y salidas reales de consola en sintaxis nativa) |
| **Propósito de los exámenes** | Validar dominio conceptual y práctico de cada unidad, otorgar XP y desbloquear la unidad siguiente |

### Visión pedagógica

Este currículo transforma el aprendizaje de Rust en una progresión clara, táctil y sin saltos abruptos, inspirada en el enfoque práctico de `aprenderust.dev` y adaptada al formato interactivo de CodeNexus (`ConceptVisualizer`, `RunnableExample`, `LessonWorkbench` y `UnitExamWorkbench`).

1. **Primero el modelo mental, después la abstracción**: el estudiante domina expresiones, tipos y control de flujo antes de enfrentarse al *borrow checker*, y comprende ownership y préstamos antes de escribir structs, enums o genéricos.
2. **El compilador como aliado, no como muro**: cada lección explica *qué* regla verifica `rustc` en tiempo de compilación, *por qué* evita errores reales de memoria o concurrencia, y cómo leer la intención detrás de la sintaxis.
3. **Práctica escalonada sin repetición mecánica**: cada lección incluye exactamente 4 ejercicios únicos con dificultad progresiva (`1/4` calentamiento guiado → `2/4` aplicación directa → `3/4` variación, caso límite o depuración → `4/4` mini-integrador accesible).
4. **Determinismo y verificabilidad en archivo único**: todo ejemplo y ejercicio compila en un único `main.rs` usando solo `std`, sin entrada por teclado y con salida `stdout` 100 % predecible (incluso en `HashMap` y `HashSet`, iterando claves ordenadas, convirtiendo a `BTreeMap`/`BTreeSet` o consultando claves específicas; operando en rutas relativas efímeras dentro del `workspace` temporal para `std::fs`; y en concurrencia sincronizando hilos con `.join()`).

---

## 2. Mapa de progresión, desbloqueo y migración

### Reglas de progresión y desbloqueo

- **Inicio abierto**: `U1-L01` (`Hola, Rust: tu primer programa`) está disponible desde el primer ingreso, incluido el modo invitado sin persistencia de cuenta.
- **Desbloqueo secuencial por lección**: dentro de cada unidad, completar los 4 ejercicios prácticos de la lección actual desbloquea inmediatamente la lección siguiente.
- **Examen de unidad**: al completar la última lección de una unidad `N`, se habilita el **Examen de la Unidad `N`** (`/aprender/rust/examen/<unitSlug>`). Aprobar tanto la parte teórica como los retos prácticos del examen otorga la recompensa de XP del examen y desbloquea `U<N+1>-L01`.
- **Preservación de progreso histórico**: todo estudiante que haya completado lecciones heredadas conserva su historial mediante el arreglo `previousTitles` en el seeder de Prisma y el mapeo de conceptos por `slug` / `previousSlugs`, evitando rupturas de UUID o regresiones de progreso.

### Tabla A: Reconciliación de unidades / conceptos (`backend/prisma/seeds/rust.ts`)

| Orden | Slug nuevo | Título nuevo | Slug heredado en `rust.ts` | Título heredado en `rust.ts` | Estrategia de migración en Prisma |
| --- | --- | --- | --- | --- | --- |
| 1 | `primeros-pasos` | Primeros pasos | `basics` (`orderIndex: 1`) | Primeros pasos con Rust | Migrar `Concept` por `previousSlugs: ["basics"]`; conservar UUID de unidad 1 |
| 2 | `ownership-y-prestamos` | Ownership y préstamos | `ownership` (`orderIndex: 2`) | Ownership y préstamos | Migrar `Concept` por `previousSlugs: ["ownership"]`; conservar UUID de unidad 2 |
| 3 | `structs-enums-y-patrones` | Structs, enums y patrones | `structs` (`orderIndex: 3`) y `enums` (`orderIndex: 4`) | Estructuras y traits / Enums y pattern matching | Reutilizar UUID de `structs` con `previousSlugs: ["structs", "enums"]`; reasignar lecciones de `enums` |
| 4 | `colecciones-y-errores` | Colecciones y errores | `errors` (`orderIndex: 5`) | Errores recuperables | Migrar `Concept` por `previousSlugs: ["errors"]` hacia `orderIndex: 4` |
| 5 | `genericos-traits-y-modulos` | Genéricos, traits, lifetimes y módulos | `advanced` (`orderIndex: 7`, parcial) | Abstracciones y Rust avanzado | Crear o migrar `Concept` con `orderIndex: 5` y reconciliar lecciones de genéricos/traits/lifetimes/módulos |
| 6 | `rust-funcional` | Rust funcional y punteros inteligentes | `advanced` (`orderIndex: 7`, parcial) | Abstracciones y Rust avanzado | Nuevo `Concept` (`orderIndex: 6`) que absorbe la lección heredada de iteradores |
| 7 | `concurrencia-y-ecosistema` | Concurrencia, pruebas y dominio del ecosistema | `concurrency` (`orderIndex: 6`) | Concurrencia con la biblioteca estándar | Migrar `Concept` por `previousSlugs: ["concurrency"]` hacia `orderIndex: 7` |

### Tabla B: Mapa completo de lecciones (30 lecciones) y reconciliación de `previousTitles` (46 lecciones heredadas)

| Código | Título nuevo | Unidad | XP | Prerequisito | `previousTitles` reconciliados desde `backend/prisma/seeds/rust.ts` |
| --- | --- | --- | --- | --- | --- |
| `U1-L01` | Hola, Rust: tu primer programa | 1 | 15 | Ninguno (abierta) | `"Escribir y ejecutar un programa"`, `"Nodo BASICS-1: Asimilación"` |
| `U1-L02` | Variables, mutabilidad y shadowing | 1 | 20 | `U1-L01` | `"Guardar un valor en una variable"`, `"Nodo BASICS-2: Asimilación"`, `"Hacer mutable una variable"`, `"Nodo BASICS-3: Asimilación"` |
| `U1-L03` | Tipos de datos escalares y compuestos | 1 | 20 | `U1-L02` | `"Especificar el tipo de un valor"`, `"Nodo BASICS-4: Asimilación"`, `"Realizar operaciones aritméticas"`, `"Nodo BASICS-5: Asimilación"` |
| `U1-L04` | Funciones y expresiones | 1 | 25 | `U1-L03` | *Ninguno (lección nueva de consolidación sobre funciones y expresiones)* |
| `U1-L05` | Control de flujo | 1 | 25 | `U1-L04` | `"Aplicar fundamentos en un programa"`, `"MISIÓN 1: Brecha del Centinela"` |
| `U2-L01` | Ownership: quién es dueño de cada valor | 2 | 25 | Examen U1 | `"Crear una cadena en el heap"`, `"Nodo OWNERSHIP-6: Asimilación"`, `"Transferir ownership al pasar un valor"`, `"Nodo OWNERSHIP-7: Asimilación"`, `"Elegir entre mover o clonar"`, `"MISIÓN 2: Brecha del Centinela"` |
| `U2-L02` | Referencias y préstamos | 2 | 30 | `U2-L01` | `"Compartir una referencia inmutable"`, `"Nodo OWNERSHIP-8: Asimilación"`, `"Modificar un valor mediante préstamo mutable"`, `"Nodo OWNERSHIP-9: Asimilación"`, `"Practicar ownership y referencias"`, `"MISIÓN 3: Autorización de Seguridad"` |
| `U2-L03` | Slices y el tipo `&str` | 2 | 30 | `U2-L02` | `"Tomar una porción de texto"`, `"Nodo OWNERSHIP-10: Asimilación"` |
| `U3-L01` | Structs: agrupa tus datos | 3 | 25 | Examen U2 | `"Definir una estructura"`, `"Nodo STRUCTS-11: Asimilación"`, `"Inicializar campos de una estructura"`, `"Nodo STRUCTS-12: Asimilación"` |
| `U3-L02` | Métodos con `impl` | 3 | 30 | `U3-L01` | `"Definir métodos con impl"`, `"Nodo STRUCTS-13: Asimilación"`, `"Crear funciones asociadas"`, `"Nodo STRUCTS-14: Asimilación"`, `"Practicar structs y métodos"`, `"MISIÓN 4: Brecha del Centinela"` |
| `U3-L03` | Enums y pattern matching | 3 | 30 | `U3-L02` | `"Definir un enum"`, `"Nodo ENUMS-16: Asimilación"`, `"Asociar datos a variantes"`, `"Nodo ENUMS-17: Asimilación"`, `"Cubrir casos con match"`, `"Nodo ENUMS-18: Asimilación"`, `"Simplificar una comprobación con if let"`, `"Nodo ENUMS-20: Asimilación"`, `"Usar enums en una decisión"`, `"MISIÓN 6: Autorización de Seguridad"` |
| `U3-L04` | `Option<T>`: adiós a `null` | 3 | 35 | `U3-L03` | `"Representar valores opcionales con Option"`, `"Nodo ENUMS-19: Asimilación"`, `"Modelar una respuesta opcional"`, `"MISIÓN 7: Brecha del Centinela"`, `"Evitar panic con valores opcionales"`, `"Nodo ERRORS-24: Asimilación"` |
| `U4-L01` | Vectores dinámicos | 4 | 30 | Examen U3 | *Ninguno (lección nueva sobre `Vec<T>`)* |
| `U4-L02` | `String` en profundidad | 4 | 30 | `U4-L01` | *Ninguno (lección nueva sobre UTF-8, `String` y `&str`)* |
| `U4-L03` | `HashMap`: pares clave-valor | 4 | 35 | `U4-L02` | *Ninguno (lección nueva sobre `HashMap<K, V>` determinista)* |
| `U4-L04` | Manejo de errores: `Result<T, E>` y `?` | 4 | 35 | `U4-L03` | `"Representar fallos con Result"`, `"Nodo ERRORS-21: Asimilación"`, `"Propagar errores con el operador ?"`, `"Nodo ERRORS-22: Asimilación"`, `"Distinguir éxito y error con match"`, `"Nodo ERRORS-23: Asimilación"`, `"Convertir texto y tratar el resultado"`, `"Nodo ERRORS-25: Asimilación"`, `"Combinar Result y Option"`, `"MISIÓN 8: Brecha del Centinela"` |
| `U4-L05` | Colecciones ordenadas, conjuntos y colas: `BTreeMap`, `HashSet`, `BTreeSet` y `VecDeque` | 4 | 35 | `U4-L04` | *Ninguno (lección nueva sobre colecciones ordenadas, conjuntos y colas FIFO)* |
| `U4-L06` | Lectura y escritura de archivos con `std::fs` y `BufReader` | 4 | 40 | `U4-L05` | *Ninguno (lección nueva sobre archivos en `workspace` temporal con `std::fs`)* |
| `U5-L01` | Tipos genéricos | 5 | 30 | Examen U4 | `"Crear funciones genéricas"`, `"Rust: genéricos avanzados"` |
| `U5-L02` | Traits: comportamiento compartido | 5 | 35 | `U5-L01` | `"Compartir comportamiento con traits"`, `"Nodo STRUCTS-15: Asimilación"`, `"Usar un trait como tipo de retorno"`, `"MISIÓN 5: Brecha del Centinela"`, `"Implementar un trait para un tipo propio"`, `"Rust: traits personalizados"`, `"Expresar restricciones con where"`, `"Rust: límites where"` |
| `U5-L03` | Lifetimes: tiempos de vida | 5 | 40 | `U5-L02` | `"Conectar lifetimes de referencias"`, `"Rust: anotaciones de lifetime"` |
| `U5-L04` | Módulos, visibilidad y organización estilo Cargo | 5 | 35 | `U5-L03` | `"Probar una abstracción con módulos"`, `"Rust: pruebas y módulos"` |
| `U5-L05` | Traits estándar y derivaciones clave: `Display`, `From`/`Into`, `TryFrom`, `Default` y `#[derive]` | 5 | 40 | `U5-L04` | *Ninguno (lección nueva sobre traits estándar de conversión, formato y derivación)* |
| `U6-L01` | Closures | 6 | 35 | Examen U5 | *Ninguno (lección nueva sobre closures y `Fn`/`FnMut`/`FnOnce`)* |
| `U6-L02` | Iteradores perezosos y adaptadores | 6 | 40 | `U6-L01` | `"Usar iteradores sin asignaciones intermedias"`, `"Rust: iteradores y adaptadores"` |
| `U6-L03` | Smart pointers | 6 | 40 | `U6-L02` | *Ninguno (lección nueva sobre `Box<T>`, `Rc<T>` y `RefCell<T>`)* |
| `U6-L04` | Polimorfismo dinámico con `dyn Trait` y `Box<dyn Trait>` | 6 | 45 | `U6-L03` | *Ninguno (lección nueva sobre despacho dinámico y trait objects)* |
| `U7-L01` | Concurrencia sin miedo | 7 | 45 | Examen U6 | `"Iniciar un hilo de trabajo"`, `"Nodo CONCURRENCY-26: Asimilación"`, `"Esperar el resultado de un hilo"`, `"Nodo CONCURRENCY-27: Asimilación"`, `"Transferir ownership a un hilo con move"`, `"Nodo CONCURRENCY-28: Asimilación"`, `"Enviar mensajes entre hilos"`, `"Nodo CONCURRENCY-29: Asimilación"`, `"Compartir estado protegido con Mutex"`, `"Nodo CONCURRENCY-30: Asimilación"`, `"Practicar comunicación entre hilos"`, `"MISIÓN 9: Autorización de Seguridad"`, `"Integrar concurrencia con ownership"`, `"MISIÓN 10: Brecha del Centinela"` |
| `U7-L02` | Pruebas y aserciones confiables | 7 | 40 | `U7-L01` | *Ninguno (lección nueva sobre aserciones, Arrange-Act-Assert y `cargo test`)* |
| `U7-L03` | Ecosistema profesional y mini-pipeline final idiomático | 7 | 50 | `U7-L02` | *Ninguno (lección integradora de cierre)* |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Primeros pasos (`primeros-pasos`)

#### Lección U1-L01: Hola, Rust: tu primer programa

- **Código**: `U1-L01`
- **Título**: Hola, Rust: tu primer programa
- **previousTitles**: `["Escribir y ejecutar un programa", "Nodo BASICS-1: Asimilación"]`
- **Duración estimada**: 15 min
- **xpReward**: 15
- **Prerequisito**: Ninguno (lección inicial abierta)

**Objetivo pedagógico y Contexto práctico**:
Escribir, comentar y ejecutar un programa mínimo en Rust comprendiendo la anatomía de `fn main()` y el uso de la macro `println!`. En servicios de línea de comandos, herramientas de sistema o pruebas rápidas en `rustc`, toda ejecución binaria comienza en un punto de entrada único (`main`) que emite resultados trazables hacia la salida estándar.

**Teoría detallada**:
Un programa ejecutable en Rust necesita exactamente una función llamada `main`, declarada con la sintaxis `fn main() { ... }`. Al compilar con `rustc`, el sistema operativo arranca la ejecución en la primera instrucción dentro de sus llaves `{}`.

Para mostrar texto en consola se utiliza la macro `println!`. El signo de exclamación `!` distingue a una **macro** de una función normal: antes de generar código máquina, el compilador expande `println!` y verifica en tiempo de compilación que el número de marcadores `{}` coincida con los argumentos entregados. Esto evita errores clásicos de formato que en otros lenguajes solo aparecen al ejecutarse.

Además, Rust permite documentar el código con comentarios de línea (`// texto`) o comentarios de bloque (`/* texto */`), los cuales el compilador ignora por completo. Cada sentencia que realiza una acción independiente, como llamar a `println!`, termina con punto y coma `;`.

**Comparación / Errores comunes**:
- Olvidar el `!` en `println` provoca un error de compilación porque `println` sin `!` busca una función inexistente en lugar de la macro.
- Omitir el `;` entre dos llamadas seguidas a `println!` genera un error de sintaxis.
- Escribir texto fuera de comillas dobles (`"..."`) hace que Rust intente interpretarlo como un identificador o variable.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Punto de entrada**: El compilador ubica `fn main()` como inicio obligatorio del binario.
2. **Paso 2 — Expansión de macro**: `println!("Hola, {}", "Rust")` valida en compilación que haya un `{}` para `"Rust"`.
3. **Paso 3 — Emisión y salto de línea**: `println!` escribe los caracteres en `stdout` y añade un salto de línea al final.
4. **Paso 4 — Comentarios ignorados**: Todo texto tras `//` se descarta antes de generar el ejecutable final.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Anatomía mínima con comentario y saludo*
```rust
fn main() {
    // Punto de entrada del programa Rust
    println!("Hola, Rust!");
}
```
- `expectedOutput`:
```text
Hola, Rust!
```

2. *Interpolación de varios valores con `{}`*
```rust
fn main() {
    println!("Unidad {} - Lección {}", 1, 1);
    println!("Estado: {}", "compilado");
}
```
- `expectedOutput`:
```text
Unidad 1 - Lección 1
Estado: compilado
```

**Ejercicios prácticos**:

1. **`rust-u1-l1-ex1` — Tu primer saludo en Rust** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir una llamada válida a `println!` dentro de `fn main()`.
   - **Enunciado**: Completa la función `main` para imprimir exactamente `Hola, mundo` en consola.
   - **initialCode**:
```rust
fn main() {
    // Muestra Hola, mundo usando println!
}
```
   - **expectedOutput**: `Hola, mundo`
   - **Validación**: `mustContain: ["fn main()", "println!", "Hola, mundo"]`, `mustNotContain: ["print!("]` (para asegurar salto de línea limpio).
   - **hint**: Escribe `println!("Hola, mundo");` dentro de las llaves de `main`.

2. **`rust-u1-l1-ex2` — Ficha en dos líneas** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar múltiples sentencias `println!` terminadas en `;` e interpolación simple con `{}`.
   - **Enunciado**: Imprime dos líneas: la primera debe decir `Lenguaje: Rust` usando un marcador `{}` para `"Rust"`, y la segunda debe decir `Compilación: exitosa`.
   - **initialCode**:
```rust
fn main() {
    // Imprime las dos líneas solicitadas
}
```
   - **expectedOutput**:
```text
Lenguaje: Rust
Compilación: exitosa
```
   - **Validación**: `mustContain: ["println!", "{}"]`, nota `hiddenValidation`: verificar que aparezcan dos llamadas a `println!` o dos saltos exactos produciendo ambas líneas.
   - **hint**: Usa `println!("Lenguaje: {}", "Rust");` en la primera línea y `println!("Compilación: exitosa");` en la segunda.

3. **`rust-u1-l1-ex3` — Reparar la macro y el punto y coma** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar y corregir errores de sintaxis frecuentes al iniciar con Rust (`!` de macro y `;`).
   - **Enunciado**: El siguiente programa no compila porque faltan el signo de macro en `println` y un punto y coma. Corrígelo para que imprima exactamente las dos líneas esperadas.
   - **initialCode**:
```rust
fn main() {
    println("Paso 1: listo")
    println!("Paso 2: verificado");
}
```
   - **expectedOutput**:
```text
Paso 1: listo
Paso 2: verificado
```
   - **Validación**: `mustContain: ["println!(\"Paso 1: listo\");", "println!(\"Paso 2: verificado\");"]`.
   - **hint**: Agrega `!` después de `println` y `;` al final de la primera sentencia.

4. **`rust-u1-l1-ex4` — Banner de arranque formateado** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar comentarios, múltiples marcadores `{}` y orden estricto de argumentos en `println!`.
   - **Enunciado**: Escribe un programa con un comentario inicial que documente el bloque y muestra exactamente tres líneas usando `println!` con marcadores `{}` para los números `1`, `2026` y el texto `"activo"`:
     `[CodeNexus] Curso: Rust`
     `Edición: 2026 | Módulos: 7`
     `Estado del entorno: activo`
   - **initialCode**:
```rust
fn main() {
    // Documenta el arranque e imprime las 3 líneas con marcadores {}
}
```
   - **expectedOutput**:
```text
[CodeNexus] Curso: Rust
Edición: 2026 | Módulos: 7
Estado del entorno: activo
```
   - **Validación**: `mustContain: ["//", "println!", "{}"]`, nota `hiddenValidation`: confirmar uso de `{}` al menos en la segunda y tercera línea.
   - **hint**: Puedes pasar varios argumentos separados por coma: `println!("Edición: {} | Módulos: {}", 2026, 7);`.

---

#### Lección U1-L02: Variables, mutabilidad y shadowing

- **Código**: `U1-L02`
- **Título**: Variables, mutabilidad y shadowing
- **previousTitles**: `["Guardar un valor en una variable", "Nodo BASICS-2: Asimilación", "Hacer mutable una variable", "Nodo BASICS-3: Asimilación"]`
- **Duración estimada**: 20 min
- **xpReward**: 20
- **Prerequisito**: `U1-L01`

**Objetivo pedagógico y Contexto práctico**:
Controlar cuándo un dato permanece fijo y cuándo puede cambiar explícitamente mediante `let`, `let mut`, shadowing y `const`. En programas reales (configuraciones de servidor, contadores de reintentos o parseo de entradas), hacer visible qué valores mutan y cuáles solo se transforman en nuevas variables reduce efectos secundarios inesperados.

**Teoría detallada**:
En Rust, las variables declaradas con `let` son **inmutables por defecto**. Si intentas reasignar `x = 10;` sobre un enlace creado con `let x = 5;`, el compilador rechazará el código. Esta decisión obliga a declarar de forma explícita cuándo un estado cambia.

Para permitir cambios sobre la misma variable se usa `let mut`. A diferencia de la mutabilidad, el **shadowing** consiste en volver a declarar `let` con el mismo nombre (`let x = x + 1;` o incluso cambiando el tipo, por ejemplo de `&str` a `usize` con `let dato = dato.len();`). Cada `let` crea un nuevo enlace inmutable sin necesidad de inventar nombres como `dato_str` y `dato_len`.

Por último, las constantes (`const`) llevan tipo obligatorio y nombre en `MAYUSCULAS_CON_GUIONES`, no admiten `mut` y deben conocerse en tiempo de compilación (por ejemplo `const MAX_INTENTOS: u32 = 3;`).

**Comparación / Errores comunes**:
- **`let mut` vs shadowing**: `let mut` cambia el valor manteniendo el mismo tipo; shadowing crea una variable nueva (puede cambiar de tipo y seguir siendo inmutable).
- **Error común**: intentar mutar el tipo de una variable `let mut` (por ejemplo, asignar un entero donde había texto); Rust solo permite cambiar el valor al mismo tipo cuando usas `mut`.
- **Error común**: declarar `const` sin anotar su tipo explícito (`const LIMITE = 10;` falla; debe ser `const LIMITE: i32 = 10;`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Enlace inmutable (`let`)**: `let vidas = 3;` fija el valor `3`; cualquier reasignación directa falla al compilar.
2. **Paso 2 — Enlace mutable (`let mut`)**: `let mut puntos = 10; puntos += 5;` modifica el contenido de la misma caja manteniendo su tipo entero.
3. **Paso 3 — Shadowing (`let` repetido)**: `let entrada = "Rust"; let entrada = entrada.len();` oculta el nombre anterior y permite cambiar el tipo de `&str` a `usize`.
4. **Paso 4 — Constante (`const`)**: `const TOPE: i32 = 100;` se evalúa en compilación y está disponible en todo su ámbito sin poder mutar.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Inmutabilidad, `let mut` y `const` en acción*
```rust
const MAX_SESIONES: i32 = 5;

fn main() {
    let curso = "Rust";
    let mut completadas = 1;
    completadas += 2;
    println!("{}: {}/{}", curso, completadas, MAX_SESIONES);
}
```
- `expectedOutput`:
```text
Rust: 3/5
```

2. *Shadowing transformando valor y tipo*
```rust
fn main() {
    let codigo = "A102";
    let codigo = codigo.len();
    println!("Longitud del código: {}", codigo);
}
```
- `expectedOutput`:
```text
Longitud del código: 4
```

**Ejercicios prácticos**:

1. **`rust-u1-l2-ex1` — Declarar constante y variable inmutable** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `const` con tipo explícito y `let` para almacenar un valor fijo.
   - **Enunciado**: Declara una constante `LIMITE: u32 = 10;` y una variable inmutable `etiqueta` con valor `"Nivel"`. Imprime `Nivel máximo: 10`.
   - **initialCode**:
```rust
// Declara const LIMITE aquí

fn main() {
    let etiqueta = "Nivel";
    // Imprime Nivel máximo: 10
}
```
   - **expectedOutput**: `Nivel máximo: 10`
   - **Validación**: `mustContain: ["const LIMITE: u32 = 10;", "let etiqueta"]`, `mustNotContain: ["let mut"]`.
   - **hint**: Recuerda que `const` exige el tipo `: u32` antes del `=`.

2. **`rust-u1-l2-ex2` — Actualizar un contador mutable** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Declarar una variable mutable con `let mut` y actualizarla secuencialmente.
   - **Enunciado**: Crea una variable mutable `bateria` que comience en `80`, réstale `25` por uso y súmale `10` por recarga rápida. Imprime `Batería actual: 65%`.
   - **initialCode**:
```rust
fn main() {
    // Declara bateria con let mut, actualiza y muestra el resultado
}
```
   - **expectedOutput**: `Batería actual: 65%`
   - **Validación**: `mustContain: ["let mut bateria"]`.
   - **hint**: Usa `bateria -= 25;` y `bateria += 10;` antes del `println!`.

3. **`rust-u1-l2-ex3` — Cambiar tipo con shadowing en lugar de `mut`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Diferenciar cuándo corresponde usar shadowing frente a `let mut` al cambiar el tipo de una variable.
   - **Enunciado**: El siguiente código falla porque intenta guardar la longitud (`usize`) dentro de una variable `mut` que contenía `&str`. Corrige el código usando shadowing (`let`) para que imprima `Caracteres: 9`.
   - **initialCode**:
```rust
fn main() {
    let mut palabra = "compilado";
    palabra = palabra.len();
    println!("Caracteres: {}", palabra);
}
```
   - **expectedOutput**: `Caracteres: 9`
   - **Validación**: `mustContain: ["let palabra = palabra.len();"]`, `mustNotContain: ["let mut palabra"]`.
   - **hint**: Cambia `let mut palabra` por `let palabra` y antepón `let` en la segunda línea.

4. **`rust-u1-l2-ex4` — Ámbito interno con shadowing temporal** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Comprender que el shadowing dentro de un bloque `{ ... }` no altera la variable externa.
   - **Enunciado**: Declara `let tarifa = 20;` en `main`. Dentro de un bloque `{ ... }`, haz shadowing con `let tarifa = tarifa + 5;` e imprime `Tarifa temporal: 25`. Fuera del bloque, imprime `Tarifa base: 20`.
   - **initialCode**:
```rust
fn main() {
    let tarifa = 20;
    {
        // Haz shadowing de tarifa dentro de este bloque e imprime Tarifa temporal: 25
    }
    // Imprime Tarifa base: 20
}
```
   - **expectedOutput**:
```text
Tarifa temporal: 25
Tarifa base: 20
```
   - **Validación**: `mustContain: ["let tarifa = 20;", "let tarifa = tarifa + 5;"]`, `mustNotContain: ["let mut tarifa"]`.
   - **hint**: Al cerrarse la llave `}`, la variable `tarifa` sombreada desaparece y vuelve a ser visible la original.

---

#### Lección U1-L03: Tipos de datos escalares y compuestos

- **Código**: `U1-L03`
- **Título**: Tipos de datos escalares y compuestos
- **previousTitles**: `["Especificar el tipo de un valor", "Nodo BASICS-4: Asimilación", "Realizar operaciones aritméticas", "Nodo BASICS-5: Asimilación"]`
- **Duración estimada**: 25 min
- **xpReward**: 20
- **Prerequisito**: `U1-L02`

**Objetivo pedagógico y Contexto práctico**:
Seleccionar tipos escalares (`i32`, `u32`, `f64`, `bool`, `char`) y tipos compuestos de tamaño fijo (tuplas y arreglos) realizando operaciones aritméticas sin errores de tipo. En telemetría, inventarios o coordenadas 2D, elegir el tipo exacto previene desbordamientos silenciosos y mezcla accidental de enteros con decimales.

**Teoría detallada**:
Rust es un lenguaje de **tipado estático**: todo valor tiene un tipo conocido al compilar. Los cuatro tipos escalares fundamentales son:
- **Enteros**: con signo (`i8`, `i16`, `i32`, `i64`, `isize`) y sin signo (`u8`, `u16`, `u32`, `u64`, `usize`). Por defecto un literal entero se infiere como `i32`. La división entera (`9 / 2`) trunca a `4` y `%` entrega el resto (`9 % 2 == 1`).
- **Flotantes**: `f64` (por defecto) y `f32`. Rust **no** convierte automáticamente `i32` a `f64`; si necesitas operar ambos, convierte explícitamente con `as f64`.
- **Booleanos (`bool`)**: `true` o `false`.
- **Caracteres (`char`)**: un valor escalar Unicode de 4 bytes entre comillas simples (`'R'`, `'ñ'`, `'✓'`).

Los **tipos compuestos** agrupan múltiples valores:
- **Tuplas**: longitud fija con tipos potencialmente distintos, por ejemplo `let punto: (i32, f64, bool) = (4, 2.5, true);`. Se accede por índice (`punto.0`) o desestructuración (`let (x, y, activo) = punto;`).
- **Arreglos fijos**: longitud fija e idéntico tipo `[T; N]`, por ejemplo `let notas: [i32; 3] = [8, 9, 10];`. Se accede con `notas[0]` y si el índice es constante fuera de rango, Rust falla al compilar.

**Comparación / Errores comunes**:
- **Tupla vs arreglo**: usa tupla cuando cada posición representa un campo distinto de distinto tipo; usa arreglo `[T; N]` cuando todos los elementos comparten tipo y representan una colección fija.
- **Error común**: mezclar `i32` con `f64` en `2 + 1.5` produce error de tipos; debes escribir `2.0 + 1.5` o `(2 as f64) + 1.5`.
- **Error común**: usar comillas dobles `"A"` esperando un `char` (`"A"` es `&str`; `'A'` es `char`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Escalares en memoria**: `let edad: u8 = 24;` ocupa 1 byte sin signo; `let ratio: f64 = 1.5;` ocupa 8 bytes IEEE-754; `let icono: char = '★';` ocupa 4 bytes Unicode.
2. **Paso 2 — Aritmética estricta**: `17 / 5` da `3` (entero); `17.0 / 5.0` da `3.4` (`f64`).
3. **Paso 3 — Tupla heterogénea**: `let registro = ("Ana", 95_u32, true);` empaqueta 3 tipos distintos y permite `let (nombre, puntos, ok) = registro;`.
4. **Paso 4 — Arreglo fijo**: `let trimestres: [i32; 4] = [10, 12, 15, 13];` almacena 4 `i32` contiguos en el stack.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Escalares, conversión explícita y aritmética*
```rust
fn main() {
    let piezas: u32 = 17;
    let cajas: u32 = 5;
    let completas = piezas / cajas;
    let sueltas = piezas % cajas;
    let promedio = (piezas as f64) / (cajas as f64);
    println!("Cajas: {}, sueltas: {}, promedio: {:.1}", completas, sueltas, promedio);
}
```
- `expectedOutput`:
```text
Cajas: 3, sueltas: 2, promedio: 3.4
```

2. *Tupla desestructurada y arreglo fijo*
```rust
fn main() {
    let sensor: (&str, f64, bool) = ("Norte", 23.5, true);
    let (zona, temp, activo) = sensor;
    let lecturas: [i32; 3] = [12, 18, 15];
    println!("Zona {} ({}°C, activo={}): primera={}", zona, temp, activo, lecturas[0]);
}
```
- `expectedOutput`:
```text
Zona Norte (23.5°C, activo=true): primera=12
```

**Ejercicios prácticos**:

1. **`rust-u1-l3-ex1` — Inventario con tipos escalares explícitos** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Anotar explícitamente `u32`, `f64`, `char` y `bool`.
   - **Enunciado**: Declara `unidades` (`u32` = `14`), `peso_kg` (`f64` = `2.5`), `pasillo` (`char` = `'C'`) y `disponible` (`bool` = `true`). Imprime `Pasillo C: 14 uds (2.5 kg) - disponible: true`.
   - **initialCode**:
```rust
fn main() {
    // Declara las cuatro variables con sus tipos explícitos
}
```
   - **expectedOutput**: `Pasillo C: 14 uds (2.5 kg) - disponible: true`
   - **Validación**: `mustContain: [": u32", ": f64", ": char", ": bool", "'C'"]`.
   - **hint**: Recuerda usar comillas simples `'C'` para el `char`.

2. **`rust-u1-l3-ex2` — Reparto entero y promedio decimal** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar división entera `/`, módulo `%` y conversión `as f64`.
   - **Enunciado**: Con `total_paginas: u32 = 29` y `dias: u32 = 4`, calcula cuántas páginas completas corresponden por día (`/`), cuántas sobran (`%`), y el promedio exacto en `f64` con 2 decimales (`{:.2}`). Imprime `7 por día, sobran 1 (media 7.25)`.
   - **initialCode**:
```rust
fn main() {
    let total_paginas: u32 = 29;
    let dias: u32 = 4;
    // Calcula enteras, resto y promedio
}
```
   - **expectedOutput**: `7 por día, sobran 1 (media 7.25)`
   - **Validación**: `mustContain: ["/", "%", "as f64", "{:.2}"]`.
   - **hint**: Convierte ambos operandos: `(total_paginas as f64) / (dias as f64)`.

3. **`rust-u1-l3-ex3` — Corregir desajuste de tipos en tupla y suma** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar incompatibilidad entre `i32` y `f64` y acceder correctamente a campos de tupla.
   - **Enunciado**: El código siguiente mezcla tipos al sumar el campo entero y decimal de la tupla `factura` e indexa la tupla como si fuera un arreglo. Corrígelo para que imprima `Cliente: Luz | Total: 45.5`.
   - **initialCode**:
```rust
fn main() {
    let factura: (&str, u32, f64) = ("Luz", 40, 5.5);
    let total = factura[1] + factura[2];
    println!("Cliente: {} | Total: {}", factura[0], total);
}
```
   - **expectedOutput**: `Cliente: Luz | Total: 45.5`
   - **Validación**: `mustContain: ["factura.0", "factura.1", "factura.2", "as f64"]`, `mustNotContain: ["factura[0]"]`.
   - **hint**: Las tuplas usan punto (`factura.0`, `factura.1 as f64 + factura.2`), no corchetes.

4. **`rust-u1-l3-ex4` — Resumen semanal con arreglo fijo y tupla** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar arreglo `[i32; 4]`, indexación y empaquetado de resultado en tupla desestructurada.
   - **Enunciado**: Dado el arreglo `horas: [i32; 4] = [3, 4, 2, 5]`, suma sus 4 elementos en `total`, guarda el par `(total, horas[3])` en una tupla `resumen`, desestructúrala en `(acumulado, ultima)` e imprime `Total: 14h (última sesión: 5h)`.
   - **initialCode**:
```rust
fn main() {
    let horas: [i32; 4] = [3, 4, 2, 5];
    // Calcula total, crea la tupla resumen, desestructúrala e imprime
}
```
   - **expectedOutput**: `Total: 14h (última sesión: 5h)`
   - **Validación**: `mustContain: ["[i32; 4]", "let (acumulado, ultima)"]`.
   - **hint**: Puedes sumar los 4 índices `horas[0] + horas[1] + horas[2] + horas[3]` y construir `let resumen = (total, horas[3]);`.

---

#### Lección U1-L04: Funciones y expresiones

- **Código**: `U1-L04`
- **Título**: Funciones y expresiones
- **previousTitles**: `[]` *(lección nueva de consolidación sobre funciones y expresiones)*
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: `U1-L03`

**Objetivo pedagógico y Contexto práctico**:
Diseñar funciones reutilizables con parámetros tipados, retorno explícito `->` y distinción precisa entre sentencias (`;`) y expresiones en Rust. En cualquier base de código real, dividir cálculos en funciones puras pequeñas facilita leer, probar y componer lógica sin efectos ocultos.

**Teoría detallada**:
Las funciones en Rust se definen con `fn nombre(param: Tipo) -> TipoRetorno { ... }`. A diferencia de las variables locales, **los parámetros de una función siempre exigen anotación de tipo explícita**, lo que convierte la firma en un contrato claro y legible.

Una característica central de Rust es que es un lenguaje **orientado a expresiones**:
- Una **sentencia** realiza una acción y termina en `;`, devolviendo el tipo unidad `()` (tupla vacía).
- Una **expresión** evalúa a un valor. Un bloque `{ ... }` también es una expresión cuyo valor es el de su **última expresión sin punto y coma** al final.

Por ello, en Rust idiomático el retorno implícito al final de una función se escribe simplemente como la última línea **sin `;`** (por ejemplo `a + b`), reservando la palabra clave `return` para salidas anticipadas antes del final de la función. Si colocas por error un `;` al final de la última línea cuando la función espera devolver `i32`, el bloque devolverá `()` y el compilador te avisará del desajuste de tipos.

**Comparación / Errores comunes**:
- **Expresión final vs `return`**: `a * b` al final de la función es idiomático; `return a * b;` es útil únicamente para retornar antes en una rama condicional.
- **Error común**: añadir `;` al final de la expresión de retorno (`fn doble(n: i32) -> i32 { n * 2; }`) hace que la función devuelva `()` en lugar de `i32`.
- **Error común**: omitir el tipo de un parámetro (`fn sumar(a, b)` es inválido).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Firma tipada**: `fn area(base: u32, altura: u32) -> u32` exige dos `u32` de entrada y promete un `u32` de salida.
2. **Paso 2 — Bloque expresión**: `{ let doble = n * 2; doble + 1 }` ejecuta la sentencia `let` y devuelve `doble + 1` porque carece de `;`.
3. **Paso 3 — El `;` cambia el tipo**: añadir `;` convierte `doble + 1;` en sentencia de tipo `()`, provocando error frente a `-> i32`.
4. **Paso 4 — Composición de llamadas**: `main()` invoca funciones auxiliares y usa su valor directamente dentro de otra expresión o de `println!`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Función pura con retorno implícito sin `;`*
```rust
fn calcular_descuento(precio: f64, porcentaje: f64) -> f64 {
    let rebaja = precio * (porcentaje / 100.0);
    precio - rebaja
}

fn main() {
    let final_precio = calcular_descuento(80.0, 15.0);
    println!("Precio final: {:.2}", final_precio);
}
```
- `expectedOutput`:
```text
Precio final: 68.00
```

2. *Bloque como expresión dentro de `main`*
```rust
fn ajustar(valor: i32) -> i32 {
    valor * 2
}

fn main() {
    let resultado = {
        let base = 5;
        ajustar(base) + 3
    };
    println!("Resultado del bloque: {}", resultado);
}
```
- `expectedOutput`:
```text
Resultado del bloque: 13
```

**Ejercicios prácticos**:

1. **`rust-u1-l4-ex1` — Función `triple` con retorno por expresión** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Definir una función con parámetro tipado, `-> i32` y expresión final sin `;`.
   - **Enunciado**: Implementa la función `triple(n: i32) -> i32` para devolver `n * 3` sin usar `return` ni `;` en la expresión final. Llama a `triple(7)` desde `main` e imprime `21`.
   - **initialCode**:
```rust
// Define fn triple(n: i32) -> i32 aquí

fn main() {
    println!("{}", triple(7));
}
```
   - **expectedOutput**: `21`
   - **Validación**: `mustContain: ["fn triple(n: i32) -> i32"]`, `mustNotContain: ["return"]`.
   - **hint**: El cuerpo de `triple` es simplemente `n * 3`.

2. **`rust-u1-l4-ex2` — Perímetro de un rectángulo** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Escribir una función con dos parámetros `u32` y usar una variable intermedia antes de la expresión de retorno.
   - **Enunciado**: Define `perimetro(ancho: u32, alto: u32) -> u32` que calcule `2 * (ancho + alto)`. Desde `main`, evalúala con `6` y `4` e imprime `Perímetro: 20`.
   - **initialCode**:
```rust
// Implementa perimetro

fn main() {
    let p = perimetro(6, 4);
    println!("Perímetro: {}", p);
}
```
   - **expectedOutput**: `Perímetro: 20`
   - **Validación**: `mustContain: ["fn perimetro(ancho: u32, alto: u32) -> u32"]`.
   - **hint**: Calcula `let suma = ancho + alto;` y termina el bloque con `suma * 2` sin punto y coma.

3. **`rust-u1-l4-ex3` — Reparar punto y coma y bloque expresión** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar cómo un `;` sobrante rompe el retorno de una función y de un bloque expresión.
   - **Enunciado**: Corrige los errores de retorno por `;` en la función `normalizar` y en el bloque `ajuste` dentro de `main` para que el programa imprima `Valor: 18`.
   - **initialCode**:
```rust
fn normalizar(x: i32) -> i32 {
    let limitado = if x < 0 { 0 } else { x };
    limitado * 2;
}

fn main() {
    let ajuste = {
        let base = 4;
        base + 5;
    };
    println!("Valor: {}", normalizar(ajuste));
}
```
   - **expectedOutput**: `Valor: 18`
   - **Validación**: `mustContain: ["limitado * 2", "base + 5"]`, `mustNotContain: ["limitado * 2;", "base + 5;"]`.
   - **hint**: Quita el `;` final de `limitado * 2;` y de `base + 5;`.

4. **`rust-u1-l4-ex4` — Composición de funciones para factura simple** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Encadenar funciones auxiliares tipadas desde `main` y una función de resumen que retorne `()`.
   - **Enunciado**: Crea `subtotal(precio: f64, cantidad: u32) -> f64` que multiplique `precio * (cantidad as f64)`, y `con_impuesto(monto: f64) -> f64` que sume el 10 % (`monto * 1.10`). Desde `main`, calcula el total de `3` artículos de `12.0` e imprime `Total con impuesto: 39.60`.
   - **initialCode**:
```rust
// Define subtotal y con_impuesto

fn main() {
    // Calcula usando ambas funciones e imprime con {:.2}
}
```
   - **expectedOutput**: `Total con impuesto: 39.60`
   - **Validación**: `mustContain: ["fn subtotal(", "fn con_impuesto(", "as f64", "{:.2}"]`.
   - **hint**: `let total = con_impuesto(subtotal(12.0, 3));` y luego `println!("Total con impuesto: {:.2}", total);`.

---

#### Lección U1-L05: Control de flujo

- **Código**: `U1-L05`
- **Título**: Control de flujo
- **previousTitles**: `["Aplicar fundamentos en un programa", "MISIÓN 1: Brecha del Centinela"]`
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: `U1-L04`

**Objetivo pedagógico y Contexto práctico**:
Tomar decisiones con `if`/`else` como expresión y repetir tareas con `loop` (incluyendo retorno con `break valor`), `while` y `for` sobre rangos e iterables. En algoritmos de validación, reintentos acotados o recorridos de series numéricas, elegir el bucle correcto elimina errores de índice fuera de rango.

**Teoría detallada**:
En Rust, las condiciones de `if` deben ser estrictamente de tipo `bool` (no existe conversión implícita de enteros como `0` o `1` a booleano) y no requieren paréntesis alrededor de la condición. Además, `if ... else ...` es una **expresión**, por lo que puedes asignarlo directamente a una variable (`let estado = if ok { "activo" } else { "pausa" };`) siempre que ambas ramas devuelvan el mismo tipo.

Rust ofrece tres construcciones de bucle:
1. **`loop`**: repite indefinidamente hasta encontrar `break`. Incluso puede devolver un valor con `break resultado;`, útil para cálculos iterativos hasta cumplir una condición.
2. **`while condicion`**: repite mientras la condición booleana sea `true`.
3. **`for elemento in origen`**: el bucle más idiomático y seguro para recorrer rangos o arreglos sin índices manuales. Los rangos usan `1..5` (semiabierto: `1, 2, 3, 4`) o `1..=5` (inclusivo: `1, 2, 3, 4, 5`). También admite `.rev()` para recorrer en orden inverso.

**Comparación / Errores comunes**:
- **`for` vs `while` sobre índices**: usar `for n in arreglo` evita errores de límite (`off-by-one`) y elimina comprobaciones repetidas de rango en tiempo de ejecución.
- **Error común**: escribir `if numero { ... }` esperando que distinto de cero sea verdadero; Rust exige `if numero != 0`.
- **Error común**: devolver `&str` en la rama `if` y un entero en `else` al asignar `let x = if ...`; todas las ramas deben coincidir en tipo.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `if` como expresión**: `let etiqueta = if temp > 30 { "alta" } else { "normal" };` evalúa la rama verdadera y asigna `"normal"` si `temp` es `22`.
2. **Paso 2 — `loop` con `break valor`**: un contador sube hasta `total >= 10` y ejecuta `break total;`, entregando `10` a `let alcanzado`.
3. **Paso 3 — `while` condicional**: evalúa `restantes > 0` antes de cada vuelta; cuando llega a `0`, termina limpiamente.
4. **Paso 4 — `for` con rango `1..=4`**: produce `1`, `2`, `3`, `4` incluyendo el extremo `4` gracias al `=`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`if` como expresión y `loop` con retorno*
```rust
fn main() {
    let carga = 85;
    let nivel = if carga >= 80 { "alto" } else { "medio" };

    let mut intentos = 0;
    let acumulado = loop {
        intentos += 1;
        if intentos == 3 {
            break intentos * 10;
        }
    };
    println!("Nivel: {}, acumulado: {}", nivel, acumulado);
}
```
- `expectedOutput`:
```text
Nivel: alto, acumulado: 30
```

2. *`for` con rango inclusivo y `while` descendente*
```rust
fn main() {
    let mut suma = 0;
    for n in 1..=5 {
        suma += n;
    }

    let mut cuenta = 3;
    while cuenta > 0 {
        println!("T-{}", cuenta);
        cuenta -= 1;
    }
    println!("Suma 1..=5: {}", suma);
}
```
- `expectedOutput`:
```text
T-3
T-2
T-1
Suma 1..=5: 15
```

**Ejercicios prácticos**:

1. **`rust-u1-l5-ex1` — Clasificar temperatura con `if` expresión** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `if / else if / else` asignado a una variable `let`.
   - **Enunciado**: Dada `let temp = 18;`, usa un `if` como expresión para asignar `"frío"` si `temp < 15`, `"templado"` si `temp <= 25`, y `"caluroso"` en otro caso. Imprime `Clima: templado`.
   - **initialCode**:
```rust
fn main() {
    let temp = 18;
    // Asigna estado usando if como expresión
}
```
   - **expectedOutput**: `Clima: templado`
   - **Validación**: `mustContain: ["= if temp"]`.
   - **hint**: Ambas ramas y el `else` final deben producir literales `&str` y terminar con `;` después de la última llave.

2. **`rust-u1-l5-ex2` — Sumar pares en rango inclusivo `1..=10`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Iterar con `for` sobre `1..=10` y filtrar con `% 2 == 0`.
   - **Enunciado**: Usa un bucle `for` con rango inclusivo `1..=10` para sumar únicamente los números pares. Imprime `Suma de pares: 30`.
   - **initialCode**:
```rust
fn main() {
    let mut suma = 0;
    // Recorre 1..=10 y suma solo pares
    println!("Suma de pares: {}", suma);
}
```
   - **expectedOutput**: `Suma de pares: 30`
   - **Validación**: `mustContain: ["for ", "1..=10"]`.
   - **hint**: Dentro del `for`, comprueba `if n % 2 == 0 { suma += n; }`.

3. **`rust-u1-l5-ex3` — Corregir tipos incompatibles y rango excluyente** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir ramas de `if` con tipos distintos y el error clásico `1..5` vs `1..=5`.
   - **Enunciado**: El siguiente programa quiere calcular el producto `1 * 2 * 3 * 4 * 5` (120) y etiquetarlo como `"exacto"` si da `120` o `"otro"` si no. Repara el rango y los tipos de la expresión `if` para imprimir `Resultado: exacto (120)`.
   - **initialCode**:
```rust
fn main() {
    let mut prod = 1;
    for n in 1..5 {
        prod *= n;
    }
    let etiqueta = if prod == 120 { "exacto" } else { 0 };
    println!("Resultado: {} ({})", etiqueta, prod);
}
```
   - **expectedOutput**: `Resultado: exacto (120)`
   - **Validación**: `mustContain: ["1..=5", "\"otro\""]`.
   - **hint**: Cambia `1..5` por `1..=5` y `0` en el `else` por `"otro"`.

4. **`rust-u1-l5-ex4` — Simular ahorro con `loop` y `break valor`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `loop` con retorno mediante `break`, acumulador mutable y función auxiliar.
   - **Enunciado**: Define `meta_meses(ahorro_mensual: u32, meta: u32) -> u32` que use un `loop` incrementando `meses` y `total` cada vuelta hasta que `total >= meta`, devolviendo `meses` mediante `break meses;`. Con `ahorro_mensual = 35` y `meta = 100`, imprime `Meses necesarios: 3`.
   - **initialCode**:
```rust
fn meta_meses(ahorro_mensual: u32, meta: u32) -> u32 {
    let mut meses = 0;
    let mut total = 0;
    // Usa loop y break meses cuando total >= meta
    0
}

fn main() {
    println!("Meses necesarios: {}", meta_meses(35, 100));
}
```
   - **expectedOutput**: `Meses necesarios: 3`
   - **Validación**: `mustContain: ["loop {", "break meses;"]`.
   - **hint**: En cada iteración haz `meses += 1; total += ahorro_mensual; if total >= meta { break meses; }` y deja el `loop { ... }` como expresión final sin `;`.

---

#### Examen de la Unidad 1: Fundamentos de Rust

- **ID del examen**: `rust-u1-exam`
- **Título**: Examen de la Unidad 1: Primeros pasos (`primeros-pasos`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 2 (`ownership-y-prestamos`)

##### Parte 1 — Teoría

1. **`rust-u1-q1`** *(Tema: `println!` y macros)*
   - **Enunciado**: ¿Qué indica el signo `!` en `println!("Hola");` y qué ventaja aporta en tiempo de compilación?
   - **Opciones**:
     - `A`: Indica que es una función asíncrona que imprime en segundo plano.
     - `B`: Indica que es una macro que valida en compilación la coincidencia entre `{}` y sus argumentos.
     - `C`: Indica que la línea no necesita terminar con punto y coma.
     - `D`: Indica que el texto se guarda automáticamente en una constante global.
   - **Respuesta correcta**: `B`
   - **Explicación**: El `!` identifica a una macro en Rust; `println!` expande el formato al compilar y detecta marcadores faltantes o sobrantes antes de ejecutar.

2. **`rust-u1-q2`** *(Tema: Inmutabilidad, `mut` y shadowing)*
   - **Enunciado**: ¿Cuál es una diferencia real entre `let mut` y el *shadowing* con `let`?
   - **codeSnippet**:
```rust
let dato = "Rust";
let dato = dato.len();
```
   - **Opciones**:
     - `A`: El shadowing permite reutilizar el nombre cambiando el tipo del valor y manteniendo la inmutabilidad.
     - `B`: `let mut` permite cambiar el tipo de la variable libremente en tiempo de ejecución.
     - `C`: El shadowing solo funciona con constantes `const`.
     - `D`: `let mut` crea una copia en un nuevo ámbito y oculta la anterior.
   - **Respuesta correcta**: `A`
   - **Explicación**: Con `let mut` solo puedes reasignar valores del mismo tipo; con shadowing (`let`), creas un nuevo enlace inmutable que incluso puede tener otro tipo (`&str` a `usize`).

3. **`rust-u1-q3`** *(Tema: Tipos escalares y compuestos)*
   - **Enunciado**: ¿Por qué falla al compilar `let suma = 5_i32 + 2.5_f64;` en Rust?
   - **Opciones**:
     - `A`: Porque `5_i32` es demasiado pequeño para un número decimal.
     - `B`: Porque los literales numéricos no pueden usar guiones bajos.
     - `C`: Porque Rust no realiza conversiones implícitas entre enteros (`i32`) y flotantes (`f64`).
     - `D`: Porque el operador `+` solo acepta variables `mut`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Rust exige coincidencia explícita de tipos en operaciones aritméticas; para sumarlos debes convertir explícitamente con `as f64`.

4. **`rust-u1-q4`** *(Tema: Funciones y expresiones)*
   - **Enunciado**: ¿Qué ocurre si añades un punto y coma `;` al final de la última línea de esta función?
   - **codeSnippet**:
```rust
fn doble(x: i32) -> i32 {
    x * 2;
}
```
   - **Opciones**:
     - `A`: El compilador lo ignora y devuelve `x * 2` normalmente.
     - `B`: La función devuelve `0` por defecto.
     - `C`: El programa entra en un bucle infinito al ejecutar `doble`.
     - `D`: La función pasa a devolver `()` y falla la compilación porque la firma promete `i32`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Añadir `;` transforma una expresión en una sentencia de tipo unidad `()`, lo que contradice el retorno `-> i32`.

5. **`rust-u1-q5`** *(Tema: Control de flujo y rangos)*
   - **Enunciado**: ¿Qué valores produce el rango `for i in 1..4` en Rust?
   - **Opciones**:
     - `A`: `1, 2, 3` (excluye el extremo superior `4`).
     - `B`: `1, 2, 3, 4` (incluye ambos extremos).
     - `C`: `0, 1, 2, 3`.
     - `D`: `4, 3, 2, 1`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `a..b` es un rango semiabierto `[a, b)`; para incluir `4` se debe escribir `1..=4`.

##### Parte 2 — Práctica

1. **`rust-u1-p1` — Calculadora de consumo eléctrico**
   - **Habilidad evaluada**: Combinar constantes, tipos numéricos (`u32`, `f64`), conversión `as f64` y una función con retorno por expresión.
   - **Enunciado**: Declara `const TARIFA_KWH: f64 = 0.20;`. Define una función `costo_total(kwh: u32) -> f64` que devuelva `(kwh as f64) * TARIFA_KWH`. En `main`, calcula el costo para `125` kWh e imprime `Factura: 25.00 EUR`.
   - **initialCode**:
```rust
// Declara const TARIFA_KWH y fn costo_total

fn main() {
    // Calcula e imprime para 125 kWh
}
```
   - **expectedOutput**: `Factura: 25.00 EUR`
   - **Validación**: `mustContain: ["const TARIFA_KWH: f64", "fn costo_total(", "as f64", "{:.2}"]`.
   - **hint**: Multiplica `kwh as f64` por `TARIFA_KWH` sin punto y coma final en `costo_total`.

2. **`rust-u1-p2` — Evaluador de progreso semanal**
   - **Habilidad evaluada**: Integrar arreglo fijo `[i32; 5]`, bucle `for`, acumulación mutable y expresión `if`.
   - **Enunciado**: Dado el arreglo `puntos: [i32; 5] = [10, 15, 20, 10, 25]`, súmalos usando un bucle `for` en una variable mutable `total`. Luego usa `if` como expresión para asignar `"Aprobado"` si `total >= 70` o `"Repaso"` en caso contrario. Imprime `Total: 80 | Estado: Aprobado`.
   - **initialCode**:
```rust
fn main() {
    let puntos: [i32; 5] = [10, 15, 20, 10, 25];
    // Suma con for, evalúa estado con if y muestra el resultado
}
```
   - **expectedOutput**: `Total: 80 | Estado: Aprobado`
   - **Validación**: `mustContain: ["for ", "= if total"]`.
   - **hint**: Recorre con `for p in puntos { total += p; }` y luego `let estado = if total >= 70 { "Aprobado" } else { "Repaso" };`.

---

### Unidad 2: Ownership y préstamos (`ownership-y-prestamos`)

#### Lección U2-L01: Ownership: quién es dueño de cada valor

- **Código**: `U2-L01`
- **Título**: Ownership: quién es dueño de cada valor
- **previousTitles**: `["Crear una cadena en el heap", "Nodo OWNERSHIP-6: Asimilación", "Transferir ownership al pasar un valor", "Nodo OWNERSHIP-7: Asimilación", "Elegir entre mover o clonar", "MISIÓN 2: Brecha del Centinela"]`
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: Examen de la Unidad 1

**Objetivo pedagógico y Contexto práctico**:
Comprender las tres reglas del ownership, la diferencia entre stack y heap, cuándo ocurre un movimiento (`move`) y cuándo un tipo implementa `Copy` o requiere `.clone()`. En sistemas críticos sin recolector de basura, este modelo garantiza liberar exactamente una vez la memoria del heap al salir de ámbito, sin fugas ni doble liberación.

**Teoría detallada**:
Cada valor en Rust sigue tres reglas estrictas verificadas al compilar:
1. Todo valor tiene una única variable dueña (*owner*).
2. Solo puede haber un dueño a la vez.
3. Cuando el dueño sale de su ámbito (`}`), Rust ejecuta automáticamente `drop` y libera su memoria.

Los tipos de tamaño fijo conocidos al compilar (como `i32`, `f64`, `bool`, `char` y tuplas de tipos `Copy`) viven en el **stack** y se copian bit a bit al asignarse (`let b = a;`). En cambio, tipos con búfer dinámico en el **heap** como `String` (creada con `String::from("Rust")`) almacenan en el stack un puntero, longitud y capacidad. Si `let s2 = s1;` copiara el puntero manteniendo ambos activos, al salir de ámbito ambos intentarían liberar el mismo bloque del heap (*double free*).

Para evitarlo, Rust **mueve** (*move*) la propiedad: `s2` pasa a ser el único dueño y `s1` queda invalidada. Lo mismo ocurre al pasar una `String` por valor a una función. Si realmente necesitas conservar dos copias independientes en el heap, debes pedirlo de forma explícita con `s1.clone()`.

**Comparación / Errores comunes**:
- **`Copy` vs `move` vs `Clone`**: `i32` se copia automáticamente (`Copy`); `String` se mueve por defecto (`move`) y solo se duplica explícitamente con `.clone()`.
- **Error común**: usar una `String` después de asignarla a otra variable o pasarla por valor a una función (`borrow of moved value`).
- **Error común**: abusar de `.clone()` cuando bastaría devolver el valor o prestarlo con una referencia (tema de la siguiente lección).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Stack (`Copy`)**: `let x = 10; let y = x;` duplica el entero en el stack; tanto `x` como `y` siguen válidos.
2. **Paso 2 — Heap (`String`)**: `let s1 = String::from("Rust");` coloca metadatos en stack apuntando al texto `"Rust"` en el heap.
3. **Paso 3 — Movimiento (`move`)**: `let s2 = s1;` transfiere el puntero a `s2` y marca `s1` como no utilizable en el compilador.
4. **Paso 4 — Clonación (`.clone()`)**: `let s3 = s2.clone();` reserva otro bloque en el heap para que `s2` y `s3` sean dueños independientes.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`Copy` en enteros vs `move` al pasar `String` a una función*
```rust
fn imprimir_consumiendo(texto: String) {
    println!("Recibido: {}", texto);
}

fn main() {
    let numero = 7;
    let copia_numero = numero;
    println!("Stack válido: {} y {}", numero, copia_numero);

    let mensaje = String::from("ownership");
    imprimir_consumiendo(mensaje);
    // aquí `mensaje` ya fue movido y no puede usarse
}
```
- `expectedOutput`:
```text
Stack válido: 7 y 7
Recibido: ownership
```

2. *Devolver ownership o usar `.clone()` explícitamente*
```rust
fn decorar(mut texto: String) -> String {
    texto.push('!');
    texto
}

fn main() {
    let original = String::from("Rust");
    let respaldo = original.clone();
    let decorado = decorar(original);
    println!("Respaldo: {} | Decorado: {}", respaldo, decorado);
}
```
- `expectedOutput`:
```text
Respaldo: Rust | Decorado: Rust!
```

**Ejercicios prácticos**:

1. **`rust-u2-l1-ex1` — Crear una `String` en el heap y medir bytes** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Construir una `String` con `String::from` y consultar su longitud `.len()`.
   - **Enunciado**: Crea una variable `lenguaje` de tipo `String` con el contenido `"Rust"` usando `String::from` e imprime `Lenguaje: Rust (4 bytes)`.
   - **initialCode**:
```rust
fn main() {
    // Crea lenguaje con String::from e imprime su contenido y len()
}
```
   - **expectedOutput**: `Lenguaje: Rust (4 bytes)`
   - **Validación**: `mustContain: ["String::from(\"Rust\")", ".len()"]`.
   - **hint**: `println!("Lenguaje: {} ({} bytes)", lenguaje, lenguaje.len());`.

2. **`rust-u2-l1-ex2` — Conservar el valor con `.clone()`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Duplicar datos del heap con `.clone()` para reutilizar ambos valores de forma independiente.
   - **Enunciado**: Clona `etiqueta` en `copia`, añade `" v2"` a `copia` con `.push_str(" v2")` e imprime `Original: núcleo | Copia: núcleo v2`.
   - **initialCode**:
```rust
fn main() {
    let etiqueta = String::from("núcleo");
    // Clona etiqueta en una variable mutable copia, modifícala e imprime ambas
}
```
   - **expectedOutput**: `Original: núcleo | Copia: núcleo v2`
   - **Validación**: `mustContain: [".clone()", "push_str(\" v2\")"]`.
   - **hint**: Declara `let mut copia = etiqueta.clone();`.

3. **`rust-u2-l1-ex3` — Reparar uso después de `move`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Resolver un error *use of moved value* devolviendo el ownership desde una función.
   - **Enunciado**: El siguiente programa intenta imprimir `nombre` después de haberlo movido a `anunciar`. Haz que `anunciar` devuelva el `String` recibido (`-> String`) y reasigna su retorno en `main` para imprimir:
     `Procesando: Ada`
     `Disponible de nuevo: Ada`
   - **initialCode**:
```rust
fn anunciar(nombre: String) {
    println!("Procesando: {}", nombre);
}

fn main() {
    let nombre = String::from("Ada");
    anunciar(nombre);
    println!("Disponible de nuevo: {}", nombre);
}
```
   - **expectedOutput**:
```text
Procesando: Ada
Disponible de nuevo: Ada
```
   - **Validación**: `mustContain: ["-> String"]`, `mustNotContain: [".clone()"]`.
   - **hint**: Cambia `anunciar` para retornar `nombre` sin `;` al final, y en `main` captura `let nombre = anunciar(nombre);`.

4. **`rust-u2-l1-ex4` — Cadena de transformación devolviendo ownership** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Encadenar funciones que toman y devuelven ownership sin copias innecesarias.
   - **Enunciado**: Crea `agregar_prefijo(texto: String) -> String` que devuelva `format!("[LOG] {}", texto)` y `agregar_cierre(mut texto: String) -> String` que agregue `" [OK]"` con `push_str`. En `main`, pasa `String::from("inicio")` por ambas funciones e imprime `[LOG] inicio [OK]`.
   - **initialCode**:
```rust
// Define agregar_prefijo y agregar_cierre

fn main() {
    let evento = String::from("inicio");
    // Pasa evento por ambas funciones e imprime el resultado
}
```
   - **expectedOutput**: `[LOG] inicio [OK]`
   - **Validación**: `mustContain: ["fn agregar_prefijo(", "fn agregar_cierre("]`.
   - **hint**: `let paso1 = agregar_prefijo(evento); let paso2 = agregar_cierre(paso1);`.

---

#### Lección U2-L02: Referencias y préstamos

- **Código**: `U2-L02`
- **Título**: Referencias y préstamos
- **previousTitles**: `["Compartir una referencia inmutable", "Nodo OWNERSHIP-8: Asimilación", "Modificar un valor mediante préstamo mutable", "Nodo OWNERSHIP-9: Asimilación", "Practicar ownership y referencias", "MISIÓN 3: Autorización de Seguridad"]`
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: `U2-L01`

**Objetivo pedagógico y Contexto práctico**:
Permitir que funciones y bloques lean o modifiquen datos sin transferir ownership mediante referencias inmutables (`&T`) y mutables (`&mut T`), respetando las reglas del *borrow checker*. Evitar mover grandes estructuras de datos mejora el rendimiento y garantiza en compilación la ausencia de carreras de datos y referencias colgantes.

**Teoría detallada**:
En lugar de ceder la propiedad de una `String` o estructura y luego tener que devolverla, podemos crear un **préstamo** (*borrowing*) mediante una referencia:
- **Referencia inmutable (`&T`)**: permite leer el valor sin poseerlo ni modificarlo. Se crea con `&variable`.
- **Referencia mutable (`&mut T`)**: permite modificar el valor prestado sin tomar su ownership. Requiere que la variable original sea `let mut` y que la referencia se cree con `&mut variable`.

El **borrow checker** hace cumplir dos reglas de oro en cualquier punto del código:
1. En un mismo instante puedes tener **muchas referencias inmutables (`&T`)** **O** **una única referencia mutable (`&mut T`)**, nunca ambas conviviendo mientras las lecturas sigan usándose.
2. Toda referencia debe ser siempre válida (no puede sobrevivir al dueño original, evitando *dangling pointers*).

Gracias a *Non-Lexical Lifetimes (NLL)*, el préstamo termina inmediatamente después de su último uso, permitiendo crear un préstamo mutable después de haber terminado de usar referencias inmutables previas.

**Comparación / Errores comunes**:
- **`&T` vs `&mut T`**: múltiples lectores simultáneos (`&T`) son seguros porque nadie escribe; un escritor (`&mut T`) necesita exclusividad para evitar lecturas inconsistentes.
- **Error común**: usar una referencia inmutable `r1` *después* de haber tomado `&mut x` sobre la misma variable (`cannot borrow x as mutable because it is also borrowed as immutable`).
- **Error común**: olvidar `let mut` en la variable original al intentar pasar `&mut variable`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Múltiples lectores (`&T`)**: `r1 = &texto` y `r2 = &texto` coexisten leyendo sin conflicto porque ninguna puede mutar.
2. **Paso 2 — Fin del último uso (NLL)**: tras `println!("{} {}", r1, r2);`, los préstamos inmutables concluyen su vida útil.
3. **Paso 3 — Escritor exclusivo (`&mut T`)**: `let r3 = &mut texto;` modifica `texto.push('!')` en exclusividad absoluta.
4. **Paso 4 — Dueño intacto**: `texto` nunca perdió su ownership y se libera una única vez al finalizar `main`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Préstamo de solo lectura vs préstamo mutable*
```rust
fn longitud(s: &String) -> usize {
    s.len()
}

fn enfatizar(s: &mut String) {
    s.push_str(" seguro");
}

fn main() {
    let mut frase = String::from("Rust");
    let tam_inicial = longitud(&frase);
    enfatizar(&mut frase);
    println!("Inicial: {} bytes -> Final: {}", tam_inicial, frase);
}
```
- `expectedOutput`:
```text
Inicial: 4 bytes -> Final: Rust seguro
```

2. *Uso secuencial seguro gracias a NLL (múltiples `&T`, luego `&mut T`)*
```rust
fn main() {
    let mut dato = String::from("v1");
    let vista1 = &dato;
    let vista2 = &dato;
    println!("Lecturas: {} y {}", vista1, vista2);

    let editor = &mut dato;
    editor.push_str(".2");
    println!("Editado: {}", dato);
}
```
- `expectedOutput`:
```text
Lecturas: v1 y v1
Editado: v1.2
```

**Ejercicios prácticos**:

1. **`rust-u2-l2-ex1` — Consultar longitud sin mover** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Pasar una referencia inmutable `&String` a una función.
   - **Enunciado**: Completa `contar_caracteres(s: &String) -> usize` para devolver `s.chars().count()` y úsala en `main` sin perder el ownership de `titulo`, imprimiendo `"Aprender Rust" tiene 13 caracteres`.
   - **initialCode**:
```rust
fn contar_caracteres(s: &String) -> usize {
    // Devuelve la cantidad de caracteres
    0
}

fn main() {
    let titulo = String::from("Aprender Rust");
    let total = contar_caracteres(/* pasa la referencia */);
    println!("\"{}\" tiene {} caracteres", titulo, total);
}
```
   - **expectedOutput**: `"Aprender Rust" tiene 13 caracteres`
   - **Validación**: `mustContain: ["&titulo", "s.chars().count()"]`.
   - **hint**: Pasa `&titulo` a `contar_caracteres` y devuelve `s.chars().count()` sin `;`.

2. **`rust-u2-l2-ex2` — Incrementar puntaje mediante `&mut`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Desreferenciar/modificar un valor a través de `&mut i32` usando `*`.
   - **Enunciado**: Implementa `sumar_bono(puntos: &mut i32, bono: i32)` usando `*puntos += bono;`. En `main`, inicia `let mut marcador = 40;`, llama a `sumar_bono(&mut marcador, 15)` e imprime `Marcador: 55`.
   - **initialCode**:
```rust
fn sumar_bono(puntos: &mut i32, bono: i32) {
    // Modifica el valor apuntado por puntos
}

fn main() {
    let mut marcador = 40;
    // Llama a sumar_bono e imprime Marcador: 55
}
```
   - **expectedOutput**: `Marcador: 55`
   - **Validación**: `mustContain: ["*puntos += bono", "&mut marcador"]`.
   - **hint**: Para modificar el número detrás de una referencia mutable usa `*puntos += bono;`.

3. **`rust-u2-l2-ex3` — Resolver conflicto de aliasing en el borrow checker** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reordenar el último uso de una referencia inmutable para evitar conflicto con `&mut`.
   - **Enunciado**: El código siguiente no compila porque `lectura` sigue viva cuando se crea `escritura = &mut nota`. Reordena las sentencias para imprimir primero la lectura y luego aplicar el préstamo mutable, produciendo:
     `Antes: Borrador`
     `Después: Borrador final`
   - **initialCode**:
```rust
fn main() {
    let mut nota = String::from("Borrador");
    let lectura = &nota;
    let escritura = &mut nota;
    escritura.push_str(" final");
    println!("Antes: {}", lectura);
    println!("Después: {}", nota);
}
```
   - **expectedOutput**:
```text
Antes: Borrador
Después: Borrador final
```
   - **Validación**: `mustContain: ["let lectura = &nota;", "let escritura = &mut nota;"]`.
   - **hint**: Imprime `println!("Antes: {}", lectura);` antes de crear `let escritura = &mut nota;`.

4. **`rust-u2-l2-ex4` — Normalizar y resumir texto con préstamos** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar una función mutadora (`&mut String`) y una función consultora (`&String`) sobre la misma variable en `main`.
   - **Enunciado**: Crea `agregar_etiqueta(s: &mut String)` que añada `" [OK]"` y `resumen(s: &String) -> String` que devuelva `format!("{} ({} bytes)", s, s.len())`. Sobre `let mut estado = String::from("Sistema");`, aplica ambas funciones e imprime `Sistema [OK] (12 bytes)`.
   - **initialCode**:
```rust
// Define agregar_etiqueta y resumen

fn main() {
    let mut estado = String::from("Sistema");
    // Invoca ambas funciones e imprime el resumen
}
```
   - **expectedOutput**: `Sistema [OK] (12 bytes)`
   - **Validación**: `mustContain: ["&mut String", "&String", "&mut estado", "&estado"]`.
   - **hint**: Llama primero `agregar_etiqueta(&mut estado);` y después `println!("{}", resumen(&estado));`.

---

#### Lección U2-L03: Slices y el tipo `&str`

- **Código**: `U2-L03`
- **Título**: Slices y el tipo `&str`
- **previousTitles**: `["Tomar una porción de texto", "Nodo OWNERSHIP-10: Asimilación"]`
- **Duración estimada**: 25 min
- **xpReward**: 30
- **Prerequisito**: `U2-L02`

**Objetivo pedagógico y Contexto práctico**:
Trabajar con vistas prestadas de secuencias contiguas (`&str` para texto y `&[T]` para arreglos o vectores) sin copiar memoria ni perder seguridad de límites. Al aceptar `&str` o `&[i32]` en lugar de `&String` o `&Vec<i32>`, tus funciones sirven tanto para datos dinámicos del heap como para literales y arreglos fijos del stack.

**Teoría detallada**:
Un **slice** es una referencia a una porción contigua de una colección, por lo que nunca posee la memoria: solo guarda un puntero al primer elemento de la ventana y su longitud.

- **Slices de cadena (`&str`)**: se obtienen indexando rangos sobre una `String` (`&texto[0..4]`, `&texto[..4]`, `&texto[5..]`, `&texto[..]`). Además, cualquier literal entre comillas como `"Hola"` tiene tipo `&'static str`, es decir, ya es un slice inmutable. Por eso, escribir funciones que reciban `s: &str` permite pasarles tanto `&mi_string` (por coerción *deref*) como un literal `"texto"` o un subslice `&mi_string[..3]`.
- **Slices de datos (`&[T]`)**: se crean tomando rangos de un arreglo o vector (`&numeros[1..3]` o `&numeros[..]`). Al igual que con `&str`, aceptar `&[i32]` hace la función mucho más versátil que exigir `&[i32; 5]`.

Nota importante de UTF-8: en `&str`, los índices de rango cuentan **bytes**, no caracteres; cortar en medio de un carácter multibyte (como una vocal acentuada `'á'`) provoca un `panic` en tiempo de ejecución.

**Comparación / Errores comunes**:
- **`&str` vs `&String`**: prefiere `fn procesar(s: &str)` en firmas de función; acepta `&String`, `&str` y slices parciales sin copia.
- **Error común**: cortar un slice de cadena con índices arbitrarios sobre texto con acentos o emojis (por ejemplo `&"café"[0..4]` falla porque `'é'` ocupa 2 bytes, del índice 3 al 5).
- **Error común**: olvidar el `&` al crear un slice (`let parte = arr[0..2];` intenta mover un tamaño desconocido en compilación; debe ser `&arr[0..2]`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Cadena dueña vs slice**: `let s = String::from("Rust 1.77");` posee el búfer completo; `let palabra = &s[..4];` solo apunta a los primeros 4 bytes (`len = 4`).
2. **Paso 2 — Bloqueo de mutación**: mientras `palabra` siga usándose, `s.clear()` es rechazado por el borrow checker porque invalidaría la vista.
3. **Paso 3 — Slice numérico**: `let datos = [10, 20, 30, 40]; let centro: &[i32] = &datos[1..3];` referencia exactamente `[20, 30]` sin copiar.
4. **Paso 4 — Flexibilidad de firma**: `fn sumar(slice: &[i32])` acepta `&datos`, `&datos[..2]` o `&vec`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Slices de texto con sintaxis abreviada y función que acepta `&str`*
```rust
fn primera_palabra(texto: &str) -> &str {
    let bytes = texto.as_bytes();
    for (i, &b) in bytes.iter().enumerate() {
        if b == b' ' {
            return &texto[..i];
        }
    }
    texto
}

fn main() {
    let frase = String::from("Rust seguro y veloz");
    let inicio = primera_palabra(&frase);
    let literal = primera_palabra("Codigo");
    println!("{} | {}", inicio, literal);
}
```
- `expectedOutput`:
```text
Rust | Codigo
```

2. *Slices de arreglos (`&[i32]`)*
```rust
fn suma_slice(valores: &[i32]) -> i32 {
    let mut total = 0;
    for &v in valores {
        total += v;
    }
    total
}

fn main() {
    let serie = [5, 10, 15, 20, 25];
    let ventana = &serie[1..4];
    println!("Ventana: {:?} | Suma: {}", ventana, suma_slice(ventana));
}
```
- `expectedOutput`:
```text
Ventana: [10, 15, 20] | Suma: 45
```

**Ejercicios prácticos**:

1. **`rust-u2-l3-ex1` — Extraer prefijo y sufijo con `&str`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar rangos abreviados `[..n]` y `[n..]` sobre una `String` ASCII.
   - **Enunciado**: Dada `let codigo = String::from("RUST-2026");`, crea `prefijo` con los primeros 4 bytes (`&codigo[..4]`) y `anio` con los últimos 4 (`&codigo[5..]`). Imprime `Prefijo: RUST | Año: 2026`.
   - **initialCode**:
```rust
fn main() {
    let codigo = String::from("RUST-2026");
    // Extrae prefijo y anio como slices &str
}
```
   - **expectedOutput**: `Prefijo: RUST | Año: 2026`
   - **Validación**: `mustContain: ["&codigo[..4]", "&codigo[5..]"]`.
   - **hint**: Recuerda que el índice `4` corresponde al guion `'-'`, así que el año comienza en el índice `5`.

2. **`rust-u2-l3-ex2` — Función genérica en vistas `&[i32]`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Escribir una función que reciba `&[i32]` y procese una ventana parcial de un arreglo.
   - **Enunciado**: Implementa `maximo_slice(nums: &[i32]) -> i32` recorriendo `nums` para encontrar el mayor valor (asume al menos 1 elemento). En `main`, pásale el slice `&datos[1..4]` de `[3, 18, 9, 27, 4]` e imprime `Máximo en ventana: 27`.
   - **initialCode**:
```rust
fn maximo_slice(nums: &[i32]) -> i32 {
    // Encuentra el mayor elemento del slice
    0
}

fn main() {
    let datos = [3, 18, 9, 27, 4];
    // Llama a maximo_slice con &datos[1..4]
}
```
   - **expectedOutput**: `Máximo en ventana: 27`
   - **Validación**: `mustContain: ["&[i32]", "&datos[1..4]"]`.
   - **hint**: Inicia `let mut max = nums[0];` y recorre `for &n in nums { if n > max { max = n; } }`.

3. **`rust-u2-l3-ex3` — Corregir límite UTF-8 y tipo `&str`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Evitar cortes en mitad de caracteres multibyte UTF-8 y preferir `&str` en parámetros.
   - **Enunciado**: El código siguiente falla al cortar `"café"` en `[0..4]` porque `'é'` ocupa 2 bytes (bytes 3 y 4), y además pide `&String` impidiendo pasar literales. Cambia el parámetro a `&str` y ajusta el rango a `[0..5]` (la palabra completa en UTF-8) para imprimir `Palabra: café`.
   - **initialCode**:
```rust
fn tomar_inicio(s: &String) -> &str {
    &s[0..4]
}

fn main() {
    let bebida = String::from("café y té");
    println!("Palabra: {}", tomar_inicio(&bebida));
}
```
   - **expectedOutput**: `Palabra: café`
   - **Validación**: `mustContain: ["s: &str", "&s[0..5]"]`.
   - **hint**: `'c'`, `'a'`, `'f'` son 1 byte cada uno (índices 0, 1, 2) y `'é'` ocupa los índices 3 y 4; por eso `[0..5]` termina justo después de `'é'`.

4. **`rust-u2-l3-ex4` — Dividir clave y valor con `split_once` o slice** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `find(':')`, rangos de slice y retorno de tupla `(&str, &str)`.
   - **Enunciado**: Implementa `separar_par(linea: &str) -> (&str, &str)` buscando el índice de `':'` (con `linea.find(':').unwrap()`) para devolver `(&linea[..pos], &linea[pos + 1..])`. Pruébala con `String::from("puerto:8080")` e imprime `Clave=puerto, Valor=8080`.
   - **initialCode**:
```rust
fn separar_par(linea: &str) -> (&str, &str) {
    // Encuentra ':' y devuelve ambos slices
    ("", "")
}

fn main() {
    let config = String::from("puerto:8080");
    let (clave, valor) = separar_par(&config);
    println!("Clave={}, Valor={}", clave, valor);
}
```
   - **expectedOutput**: `Clave=puerto, Valor=8080`
   - **Validación**: `mustContain: ["(&str, &str)", "&linea[..pos]", "&linea[pos + 1..]"]`.
   - **hint**: `let pos = linea.find(':').unwrap(); (&linea[..pos], &linea[pos + 1..])`.

---

#### Examen de la Unidad 2: Ownership, préstamos y slices

- **ID del examen**: `rust-u2-exam`
- **Título**: Examen de la Unidad 2: Ownership y préstamos (`ownership-y-prestamos`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 3 (`structs-enums-y-patrones`)

##### Parte 1 — Teoría

1. **`rust-u2-q1`** *(Tema: Reglas del ownership y `move`)*
   - **Enunciado**: ¿Qué sucede al ejecutar `let b = a;` cuando `a` es de tipo `String`?
   - **Opciones**:
     - `A`: Rust duplica automáticamente la cadena en el heap para `b`.
     - `B`: Ambos `a` y `b` comparten la propiedad hasta que alguno mute.
     - `C`: La propiedad se transfiere (*move*) a `b` y `a` deja de ser utilizable en el compilador.
     - `D`: El programa lanza un error en tiempo de ejecución.
   - **Respuesta correcta**: `C`
   - **Explicación**: `String` no implementa `Copy`; mover su propiedad garantiza que solo una variable liberará el bloque en el heap al salir de ámbito.

2. **`rust-u2-q2`** *(Tema: `Copy` vs `Clone`)*
   - **Enunciado**: ¿Cuál de estos tipos implementa `Copy` por defecto y NO se mueve al pasarlo a una función?
   - **Opciones**:
     - `A`: `String`
     - `B`: `(i32, bool)`
     - `C`: `Vec<i32>`
     - `D`: `(i32, String)`
   - **Respuesta correcta**: `B`
   - **Explicación**: Una tupla implementa `Copy` únicamente si todos sus elementos implementan `Copy`, como `(i32, bool)`. Si contiene un `String`, la tupla se mueve.

3. **`rust-u2-q3`** *(Tema: Reglas de aliasing)*
   - **Enunciado**: ¿Por qué el borrow checker rechaza este fragmento?
   - **codeSnippet**:
```rust
let mut s = String::from("Rust");
let r1 = &s;
let r2 = &mut s;
println!("{} {}", r1, r2);
```
   - **Opciones**:
     - `A`: Porque `r1` debe declararse con `mut`.
     - `B`: Porque `s` no puede tener más de 10 bytes si se presta.
     - `C`: Porque `println!` no acepta referencias.
     - `D`: Porque conviven una referencia inmutable (`r1`) y una mutable (`r2`) activas al mismo tiempo.
   - **Respuesta correcta**: `D`
   - **Explicación**: Mientras una referencia inmutable siga viva hasta su último uso (`println!`), no puede existir una referencia mutable activa sobre el mismo dato.

4. **`rust-u2-q4`** *(Tema: Coerción a `&str`)*
   - **Enunciado**: ¿Por qué suele preferirse `fn analizar(texto: &str)` frente a `fn analizar(texto: &String)`?
   - **Opciones**:
     - `A`: Porque `&str` acepta tanto `&String` como literales `"abc"` y subslices `&s[..2]` sin copiar datos.
     - `B`: Porque `&String` no permite leer la longitud en bytes.
     - `C`: Porque `&str` convierte automáticamente UTF-8 a ASCII.
     - `D`: Porque `&str` transfiere ownership al llamador.
   - **Respuesta correcta**: `A`
   - **Explicación**: Gracias a la coerción *deref*, cualquier `&String` se convierte en `&str`, haciendo la función mucho más reutilizable.

5. **`rust-u2-q5`** *(Tema: Seguridad de slices UTF-8)*
   - **Enunciado**: ¿Qué ocurre si intentas crear `&s[0..1]` cuando el primer carácter de `s` ocupa 3 bytes en UTF-8?
   - **Opciones**:
     - `A`: Rust trunca silenciosamente el carácter a ASCII.
     - `B`: El programa entra en `panic` porque el índice no cae en una frontera válida de carácter UTF-8.
     - `C`: Devuelve una cadena vacía `""`.
     - `D`: Añade un carácter de reemplazo `'?'` sin error.
   - **Respuesta correcta**: `B`
   - **Explicación**: Los slices `&str` exigen fronteras válidas de código UTF-8; cortar a mitad de un carácter multibyte detiene la ejecución con `panic`.

##### Parte 2 — Práctica

1. **`rust-u2-p1` — Editor y analizador sin perder ownership**
   - **Habilidad evaluada**: Combinar préstamo mutable (`&mut String`), préstamo inmutable (`&str`) y devolución de un subslice.
   - **Enunciado**: Define `anexar_modulo(ruta: &mut String, modulo: &str)` que añada `"/"` y `modulo` a `ruta`. Define también `nombre_raiz(ruta: &str) -> &str` que devuelva el slice hasta el primer `'/'` (usando `ruta.find('/').unwrap()`). En `main`, inicia `let mut ruta = String::from("curso");`, añade `"ownership"` con `anexar_modulo` e imprime `Raíz: curso | Ruta: curso/ownership`.
   - **initialCode**:
```rust
// Define anexar_modulo y nombre_raiz

fn main() {
    let mut ruta = String::from("curso");
    // Aplica anexar_modulo e imprime el resultado
}
```
   - **expectedOutput**: `Raíz: curso | Ruta: curso/ownership`
   - **Validación**: `mustContain: ["&mut String", "&str", "&mut ruta"]`.
   - **hint**: `ruta.push('/'); ruta.push_str(modulo);` dentro de `anexar_modulo`, y `&ruta[..pos]` en `nombre_raiz`.

2. **`rust-u2-p2` — Promedio móvil sobre slice de arreglo**
   - **Habilidad evaluada**: Trabajar con slices `&[i32]` sin copiar el arreglo original.
   - **Enunciado**: Implementa `promedio_entero(ventana: &[i32]) -> i32` que sume todos los elementos del slice y divida entre `ventana.len() as i32`. Dado `let registros = [10, 20, 30, 40, 50];`, calcula el promedio de `&registros[1..4]` (elementos 20, 30, 40) y de `&registros[..2]` (10, 20). Imprime `Centro: 30 | Inicio: 15`.
   - **initialCode**:
```rust
fn promedio_entero(ventana: &[i32]) -> i32 {
    // Suma los elementos y divide por ventana.len() as i32
    0
}

fn main() {
    let registros = [10, 20, 30, 40, 50];
    // Calcula ambos promedios e imprime Centro: 30 | Inicio: 15
}
```
   - **expectedOutput**: `Centro: 30 | Inicio: 15`
   - **Validación**: `mustContain: ["&[i32]", "&registros[1..4]", "&registros[..2]"]`.
   - **hint**: Recorre `for &x in ventana { suma += x; }` y devuelve `suma / (ventana.len() as i32)`.

---

### Unidad 3: Structs, enums y patrones (`structs-enums-y-patrones`)

#### Lección U3-L01: Structs: agrupa tus datos

- **Código**: `U3-L01`
- **Título**: Structs: agrupa tus datos
- **previousTitles**: `["Definir una estructura", "Nodo STRUCTS-11: Asimilación", "Inicializar campos de una estructura", "Nodo STRUCTS-12: Asimilación"]`
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: Examen de la Unidad 2

**Objetivo pedagógico y Contexto práctico**:
Modelar entidades del dominio mediante `struct` nombradas, *tuple structs*, sintaxis de actualización `..base` y derivación de `#[derive(Debug)]`. En APIs, configuraciones y registros de estado, agrupar campos heterogéneos bajo un tipo con nombre da significado semántico y evita errores de orden en tuplas largas.

**Teoría detallada**:
Una **struct** agrupa múltiples valores relacionados bajo un nombre de tipo propio. En una *struct clásica*, cada campo tiene nombre y tipo explícito (`struct Usuario { nombre: String, activo: bool, nivel: u8 }`). Al instanciarla debes proporcionar todos los campos; si una variable local tiene exactamente el mismo nombre que el campo, puedes usar la abreviación *field init shorthand* (`Usuario { nombre, activo: true, nivel: 1 }`).

Rust también ofrece dos formas adicionales:
- **Tuple structs**: útiles cuando quieres un tipo distinto con campos posicionales sin nombre (`struct Color(u8, u8, u8);`).
- **Struct update syntax (`..base`)**: crea una nueva instancia copiando los campos no especificados desde otra (`let u2 = Usuario { nombre: String::from("Luz"), ..u1 };`). Cuidado con el ownership: si `..u1` mueve algún campo que no es `Copy` (como `String`), `u1` queda parcialmente movido; si solo se reutilizan campos `Copy` (como `u8` o `bool`), `u1` sigue utilizable salvo por el campo movido.

Para inspeccionar cualquier struct durante el aprendizaje o depuración, basta colocar el atributo `#[derive(Debug)]` justo encima de su definición y luego imprimirla con `{:?}` o `{:#?}`.

**Comparación / Errores comunes**:
- **Struct nombrada vs tuple struct**: usa campos nombrados cuando haya 2 o más datos para evitar confusiones; reserva *tuple structs* para envoltorios breves como `struct Metros(f64);` o `struct Rgb(u8, u8, u8);`.
- **Error común**: intentar imprimir una struct con `{}` o `{:?}` sin haber añadido `#[derive(Debug)]`.
- **Error común**: usar `..base` pensando que hace una copia profunda; en realidad aplica `move` a los campos no `Copy` que toma de `base`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Definición de plano**: `#[derive(Debug)] struct Ficha { id: u32, rol: String }` define el molde y habilita `{:?}`.
2. **Paso 2 — Instanciación abreviada**: `let rol = String::from("admin"); let f1 = Ficha { id: 1, rol };` mueve `rol` dentro de `f1`.
3. **Paso 3 — Actualización `..f1`**: `let f2 = Ficha { id: 2, ..f1 };` toma `rol` desde `f1`, invalidando `f1.rol` pero manteniendo válido `f1.id` (`u32` es `Copy`).
4. **Paso 4 — Tuple struct**: `struct Puerto(u16);` distingue un puerto de un entero cualquiera `u16`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Struct nombrada con `#[derive(Debug)]` y abreviación de campo*
```rust
#[derive(Debug)]
struct Libro {
    titulo: String,
    paginas: u32,
}

fn main() {
    let titulo = String::from("El lenguaje Rust");
    let libro = Libro { titulo, paginas: 240 };
    println!("{} ({} págs) -> {:?}", libro.titulo, libro.paginas, libro);
}
```
- `expectedOutput`:
```text
El lenguaje Rust (240 págs) -> Libro { titulo: "El lenguaje Rust", paginas: 240 }
```

2. *Tuple struct y actualización `..base`*
```rust
struct Rgb(u8, u8, u8);

#[derive(Debug)]
struct Config {
    modo: &'static str,
    reintentos: u8,
    timeout_ms: u32,
}

fn main() {
    let acento = Rgb(234, 88, 12);
    let base = Config { modo: "prod", reintentos: 3, timeout_ms: 500 };
    let pruebas = Config { modo: "test", ..base };
    println!("RGB({}, {}, {}) | {:?}", acento.0, acento.1, acento.2, pruebas);
}
```
- `expectedOutput`:
```text
RGB(234, 88, 12) | Config { modo: "test", reintentos: 3, timeout_ms: 500 }
```

**Ejercicios prácticos**:

1. **`rust-u3-l1-ex1` — Instanciar una `struct` con abreviación de campo** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Definir una `struct` y construirla usando *field init shorthand*.
   - **Enunciado**: Define `struct Curso { nombre: String, unidades: u8 }` y, en `main`, crea la variable `nombre` con `String::from("Rust")` e instancia `Curso` usando la sintaxis abreviada para `nombre` y `7` para `unidades`. Imprime `Rust: 7 unidades`.
   - **initialCode**:
```rust
// Define struct Curso

fn main() {
    let nombre = String::from("Rust");
    // Instancia Curso e imprime Rust: 7 unidades
}
```
   - **expectedOutput**: `Rust: 7 unidades`
   - **Validación**: `mustContain: ["struct Curso", "Curso { nombre,"]`.
   - **hint**: Escribe `let curso = Curso { nombre, unidades: 7 };` sin repetir `nombre: nombre`.

2. **`rust-u3-l1-ex2` — Tuple struct y actualización `..base`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar una *tuple struct* y derivar una copia parcial con `..base`.
   - **Enunciado**: Define `struct Punto(i32, i32);` y `#[derive(Debug)] struct Perfil { alias: &'static str, nivel: u8, activo: bool }`. Crea `p1` con `alias: "Ada"`, `nivel: 1`, `activo: true`, y crea `p2` sobrescribiendo solo `nivel: 4` mediante `..p1`. También crea `origen = Punto(3, 9)`. Imprime `Punto(3, 9) | Perfil { alias: "Ada", nivel: 4, activo: true }`.
   - **initialCode**:
```rust
// Define Punto y Perfil

fn main() {
    // Crea origen, p1 y p2 con ..p1
}
```
   - **expectedOutput**: `Punto(3, 9) | Perfil { alias: "Ada", nivel: 4, activo: true }`
   - **Validación**: `mustContain: ["#[derive(Debug)]", "..p1", "struct Punto(i32, i32)"]`.
   - **hint**: `println!("Punto({}, {}) | {:?}", origen.0, origen.1, p2);`.

3. **`rust-u3-l1-ex3` — Corregir `Debug` y movimiento parcial en `..base`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar cuándo `..base` mueve un `String` y añadir `#[derive(Debug)]`.
   - **Enunciado**: El código siguiente falla por dos razones: falta `#[derive(Debug)]` en `Ticket` y `..t1` mueve `titulo: String` de `t1`, impidiendo imprimir `t1.titulo` al final. Añade `#[derive(Debug)]` y asigna un nuevo `titulo: String::from("Revisar PR")` en `t2` para que `t1` siga completo. Salida esperada:
     `t1=Revisar logs | t2=Ticket { id: 2, titulo: "Revisar PR" }`
   - **initialCode**:
```rust
struct Ticket {
    id: u32,
    titulo: String,
}

fn main() {
    let t1 = Ticket { id: 1, titulo: String::from("Revisar logs") };
    let t2 = Ticket { id: 2, ..t1 };
    println!("t1={} | t2={:?}", t1.titulo, t2);
}
```
   - **expectedOutput**: `t1=Revisar logs | t2=Ticket { id: 2, titulo: "Revisar PR" }`
   - **Validación**: `mustContain: ["#[derive(Debug)]", "titulo: String::from(\"Revisar PR\")", "..t1"]`.
   - **hint**: Al especificar `titulo` explícitamente en `t2`, `..t1` ya no necesita mover `t1.titulo`.

4. **`rust-u3-l1-ex4` — Modificar campo de una struct mutable** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Declarar una instancia mutable, actualizar uno de sus campos y pasar una referencia `&Struct` a una función auxiliar.
   - **Enunciado**: Define `struct Servidor { host: String, puerto: u16, en_linea: bool }` y una función `estado(s: &Servidor)` que imprima `"{}:{} -> activo={}"`. En `main`, crea `let mut srv` con `"127.0.0.1"`, `8080`, `false`, cambia `srv.en_linea = true;` y `srv.puerto = 9000;`, y llama a `estado(&srv)`.
   - **initialCode**:
```rust
// Define struct Servidor y fn estado(s: &Servidor)

fn main() {
    // Crea srv mutable, actualiza campos y llama a estado(&srv)
}
```
   - **expectedOutput**: `127.0.0.1:9000 -> activo=true`
   - **Validación**: `mustContain: ["let mut srv", "fn estado(s: &Servidor)"]`.
   - **hint**: En Rust, la mutabilidad se declara en la variable completa (`let mut srv`), lo que habilita mutar cualquiera de sus campos.

---

#### Lección U3-L02: Métodos con `impl`

- **Código**: `U3-L02`
- **Título**: Métodos con `impl`
- **previousTitles**: `["Definir métodos con impl", "Nodo STRUCTS-13: Asimilación", "Crear funciones asociadas", "Nodo STRUCTS-14: Asimilación", "Practicar structs y métodos", "MISIÓN 4: Brecha del Centinela"]`
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: `U3-L01`

**Objetivo pedagógico y Contexto práctico**:
Asociar comportamiento directamente a las estructuras mediante bloques `impl`, diferenciando receptores `&self`, `&mut self`, `self` y funciones asociadas constructoras como `Self::new`. Encapsular invariantes junto a los datos permite construir APIs ergonómicas y encadenables como las de la biblioteca estándar de Rust.

**Teoría detallada**:
Un bloque `impl Tipo { ... }` agrupa las funciones ligadas a una estructura. Existen dos categorías dentro de `impl`:
1. **Métodos**: su primer parámetro es una variante de `self` y se invocan con sintaxis de punto (`instancia.metodo()`), donde Rust aplica *automatic referencing* sin obligar al llamador a escribir `(&instancia).metodo()`.
   - `&self`: préstamo inmutable para leer campos sin mover ni modificar la instancia.
   - `&mut self`: préstamo mutable para modificar campos internos en sitio.
   - `self`: toma ownership y **consume** la instancia (ideal para constructores *builder* o transformaciones finales como `.into_texto()`).
2. **Funciones asociadas**: no reciben `self` como primer parámetro y se invocan con `::`, como `Tipo::new(...)`. Dentro de `impl`, la palabra clave `Self` (con mayúscula) es un alias del propio tipo que se está implementando, evitando repetir su nombre.

**Comparación / Errores comunes**:
- **`&self` vs `&mut self` vs `self`**: usa `&self` por defecto para consultas, `&mut self` solo si mutas estado interno y `self` cuando el método deba consumir o transformar definitivamente el valor.
- **Error común**: llamar a un método `&mut self` sobre una variable declarada sin `mut`.
- **Error común**: intentar usar un valor después de invocar un método que toma `self` por valor (propiedad consumida).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Función asociada (`Self::new`)**: `Contador::new(10)` no parte de una instancia previa; devuelve `Self { valor: 10 }`.
2. **Paso 2 — Lectura (`&self`)**: `c.actual()` toma prestado `&c` temporalmente y devuelve `10`.
3. **Paso 3 — Mutación (`&mut self`)**: `c.incrementar(5)` requiere `let mut c` y actualiza `self.valor` a `15`.
4. **Paso 4 — Consumo (`self`)**: `c.finalizar()` mueve `c`, devuelve un resumen `String` y deja `c` fuera de uso.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Constructor `Self::new`, lectura `&self` y mutación `&mut self`*
```rust
struct Rectangulo {
    ancho: u32,
    alto: u32,
}

impl Rectangulo {
    fn new(ancho: u32, alto: u32) -> Self {
        Self { ancho, alto }
    }

    fn area(&self) -> u32 {
        self.ancho * self.alto
    }

    fn escalar(&mut self, factor: u32) {
        self.ancho *= factor;
        self.alto *= factor;
    }
}

fn main() {
    let mut r = Rectangulo::new(3, 4);
    println!("Inicial: {}", r.area());
    r.escalar(2);
    println!("Escalada: {}", r.area());
}
```
- `expectedOutput`:
```text
Inicial: 12
Escalada: 48
```

2. *Método consumidor (`self`) frente a lector (`&self`)*
```rust
struct Mensaje {
    texto: String,
}

impl Mensaje {
    fn longitud(&self) -> usize {
        self.texto.len()
    }

    fn sellar(self) -> String {
        format!("[SELLADO] {}", self.texto)
    }
}

fn main() {
    let m = Mensaje { texto: String::from("ok") };
    println!("Bytes: {}", m.longitud());
    let salida = m.sellar();
    println!("{}", salida);
}
```
- `expectedOutput`:
```text
Bytes: 2
[SELLADO] ok
```

**Ejercicios prácticos**:

1. **`rust-u3-l2-ex1` — Constructor `new` y lector `&self`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Implementar una función asociada constructora con `Self` y un método de consulta `&self`.
   - **Enunciado**: Completa `impl Cuenta` con `fn new(titular: &str, saldo: i32) -> Self` (convirtiendo `titular` con `String::from(titular)`) y `fn resumen(&self) -> String` que devuelva `format!("{}: {} EUR", self.titular, self.saldo)`. En `main`, imprime `Cuenta::new("Luz", 150).resumen()`.
   - **initialCode**:
```rust
struct Cuenta {
    titular: String,
    saldo: i32,
}

impl Cuenta {
    // Implementa new y resumen
}

fn main() {
    let c = Cuenta::new("Luz", 150);
    println!("{}", c.resumen());
}
```
   - **expectedOutput**: `Luz: 150 EUR`
   - **Validación**: `mustContain: ["fn new(", "-> Self", "fn resumen(&self)"]`.
   - **hint**: `Self { titular: String::from(titular), saldo }`.

2. **`rust-u3-l2-ex2` — Método mutador `&mut self` con regla de dominio** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Modificar estado interno con `&mut self` respetando un límite máximo.
   - **Enunciado**: Para `struct Bateria { carga: u8 }`, implementa `fn consumir(&mut self, cantidad: u8)` que reste `cantidad` (o deje `0` si `cantidad >= self.carga`) y `fn nivel(&self) -> u8`. En `main`, inicia con `70`, consume `30`, vuelve a consumir `50` e imprime `Nivel restante: 0%`.
   - **initialCode**:
```rust
struct Bateria {
    carga: u8,
}

impl Bateria {
    // Implementa consumir(&mut self, cantidad: u8) y nivel(&self) -> u8
}

fn main() {
    let mut b = Bateria { carga: 70 };
    b.consumir(30);
    b.consumir(50);
    println!("Nivel restante: {}%", b.nivel());
}
```
   - **expectedOutput**: `Nivel restante: 0%`
   - **Validación**: `mustContain: ["&mut self", "&self"]`.
   - **hint**: Puedes usar `if cantidad >= self.carga { self.carga = 0; } else { self.carga -= cantidad; }` o `self.carga = self.carga.saturating_sub(cantidad);`.

3. **`rust-u3-l2-ex3` — Elegir `&self` en lugar de consumir `self`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar por qué un receptor `self` por valor impide volver a usar la instancia y corregirlo a `&self`.
   - **Enunciado**: El código siguiente falla al compilar porque `etiqueta(self)` consume `tarea` en el primer `println!`. Cambia `etiqueta` para que reciba `&self` (y ajuste `let estado = ...`) sin clonar la struct, imprimiendo:
     `[ ] Repasar impl`
     `Estado final: pendiente`
   - **initialCode**:
```rust
struct Tarea {
    titulo: String,
    hecha: bool,
}

impl Tarea {
    fn etiqueta(self) -> String {
        let marca = if self.hecha { "x" } else { " " };
        format!("[{}] {}", marca, self.titulo)
    }

    fn estado_texto(&self) -> &str {
        if self.hecha { "lista" } else { "pendiente" }
    }
}

fn main() {
    let tarea = Tarea { titulo: String::from("Repasar impl"), hecha: false };
    println!("{}", tarea.etiqueta());
    println!("Estado final: {}", tarea.estado_texto());
}
```
   - **expectedOutput**:
```text
[ ] Repasar impl
Estado final: pendiente
```
   - **Validación**: `mustContain: ["fn etiqueta(&self)"]`, `mustNotContain: ["fn etiqueta(self)"]`.
   - **hint**: Solo necesitas añadir `&` antes de `self` en `fn etiqueta(&self)`.

4. **`rust-u3-l2-ex4` — Método consumidor para cierre de sesión** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar constructor `Self::new`, método `&mut self` y método consumidor `self` en un flujo completo.
   - **Enunciado**: Define `struct Sesion { usuario: String, acciones: u32 }`. Implementa `new(usuario: &str) -> Self` (con `acciones: 0`), `registrar(&mut self)` (suma `1` a `acciones`) y `cerrar(self) -> String` que consuma la sesión y devuelva `format!("{} cerró con {} acciones", self.usuario, self.acciones)`. En `main`, crea sesión para `"Ada"`, registra 2 acciones, ciérrala e imprime el mensaje.
   - **initialCode**:
```rust
// Define struct Sesion e impl Sesion

fn main() {
    // Crea la sesión, registra 2 acciones y muestra cerrar()
}
```
   - **expectedOutput**: `Ada cerró con 2 acciones`
   - **Validación**: `mustContain: ["fn new(", "fn registrar(&mut self)", "fn cerrar(self)"]`.
   - **hint**: Usa `let mut s = Sesion::new("Ada"); s.registrar(); s.registrar(); println!("{}", s.cerrar());`.

---

#### Lección U3-L03: Enums y pattern matching

- **Código**: `U3-L03`
- **Título**: Enums y pattern matching
- **previousTitles**: `["Definir un enum", "Nodo ENUMS-16: Asimilación", "Asociar datos a variantes", "Nodo ENUMS-17: Asimilación", "Cubrir casos con match", "Nodo ENUMS-18: Asimilación", "Simplificar una comprobación con if let", "Nodo ENUMS-20: Asimilación", "Usar enums en una decisión", "MISIÓN 6: Autorización de Seguridad"]`
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: `U3-L02`

**Objetivo pedagógico y Contexto práctico**:
Modelar estados excluyentes y variantes con datos asociados mediante `enum`, y procesarlos de forma segura con `match` exhaustivo, rangos, guardas `if` y `if let`. En protocolos, máquinas de estado o eventos de interfaz, un `enum` evita estados imposibles (como tener a la vez un código de éxito y un mensaje de error).

**Teoría detallada**:
Un **`enum`** define un tipo que puede tomar exactamente una de varias **variantes** posibles en un instante dado. A diferencia de otros lenguajes donde los enums son simples constantes numéricas, cada variante de un enum en Rust puede almacenar datos distintos:
- Variante unitaria: `Salir`
- Variante tipo tupla: `Mover(i32, i32)`
- Variante tipo struct: `Mensaje { autor: String, texto: String }`

Para inspeccionar un enum se utiliza **`match`**, que es una expresión y exige **exhaustividad**: el compilador garantiza que todas las variantes posibles estén cubiertas (explícitamente o mediante el comodín `_`). Además, los brazos de `match` aceptan:
- **Desestructuración** directa de los datos asociados (`Evento::Click { x, y } => ...`).
- **Patrones múltiples y rangos** (`1..=5 => ...`, `'a' | 'e' => ...`).
- **Guardas `if`** (`Some(n) if n > 10 => ...`) para refinar una coincidencia con una condición booleana.

Cuando solo te interesa actuar ante **una sola variante** y descartar el resto, `if let Patron = valor { ... }` ofrece una sintaxis más compacta que un `match` con `_ => ()`.

**Comparación / Errores comunes**:
- **`match` vs `if let`**: prefiere `match` cuando debas manejar todos los casos explícitamente (si agregas una nueva variante al enum en el futuro, el compilador te avisará dónde falta tratarla); usa `if let` cuando solo importe un caso puntual.
- **Error común**: olvidar una variante en `match` sin incluir `_` (`non-exhaustive patterns`).
- **Error común**: escribir `if let x = Enum::Variante` al revés; el patrón siempre va a la izquierda (`if let Enum::Variante = valor`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Variantes heterogéneas**: `enum Accion { Pausa, Avanzar(u32), Renombrar { nuevo: String } }` representa 3 formas distintas bajo un mismo tipo `Accion`.
2. **Paso 2 — Desestructuración en `match`**: al evaluar `Accion::Avanzar(12)`, el brazo `Accion::Avanzar(pasos)` enlaza `pasos = 12`.
3. **Paso 3 — Guarda `if`**: `Accion::Avanzar(p) if p > 10 => "salto largo"` evalúa primero la forma y luego la condición extra.
4. **Paso 4 — `if let` conciso**: `if let Accion::Pausa = a { ... }` evita escribir brazos vacíos para el resto de variantes.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Enum con datos asociados y `match` exhaustivo con guardas*
```rust
enum Comando {
    Detener,
    Mover(i32, i32),
    Alerta { nivel: u8, texto: String },
}

fn ejecutar(cmd: Comando) {
    match cmd {
        Comando::Detener => println!("Sistema detenido"),
        Comando::Mover(x, y) => println!("Moviendo a ({}, {})", x, y),
        Comando::Alerta { nivel, texto } if nivel >= 3 => {
            println!("CRÍTICO [{}]: {}", nivel, texto);
        }
        Comando::Alerta { nivel, texto } => {
            println!("Aviso [{}]: {}", nivel, texto);
        }
    }
}

fn main() {
    ejecutar(Comando::Mover(4, -2));
    ejecutar(Comando::Alerta { nivel: 4, texto: String::from("Disco lleno") });
    ejecutar(Comando::Detener);
}
```
- `expectedOutput`:
```text
Moviendo a (4, -2)
CRÍTICO [4]: Disco lleno
Sistema detenido
```

2. *Rangos en `match` e `if let`*
```rust
enum Estado {
    Pendiente,
    Codigo(u16),
}

fn main() {
    let estado = Estado::Codigo(204);
    let etiqueta = match estado {
        Estado::Codigo(200..=299) => "Éxito HTTP",
        Estado::Codigo(_) => "Otro código",
        Estado::Pendiente => "En espera",
    };
    println!("{}", etiqueta);

    let segundo = Estado::Codigo(404);
    if let Estado::Codigo(c) = segundo {
        println!("Código capturado: {}", c);
    }
}
```
- `expectedOutput`:
```text
Éxito HTTP
Código capturado: 404
```

**Ejercicios prácticos**:

1. **`rust-u3-l3-ex1` — Semáforo exhaustivo con `match`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Definir un `enum` unitario y devolver `&'static str` con `match` como expresión.
   - **Enunciado**: Define `enum Semaforo { Rojo, Amarillo, Verde }` y una función `accion(s: Semaforo) -> &'static str` que devuelva `"Detener"`, `"Precaución"` o `"Avanzar"`. En `main`, imprime el resultado para `Semaforo::Amarillo`.
   - **initialCode**:
```rust
enum Semaforo { Rojo, Amarillo, Verde }

fn accion(s: Semaforo) -> &'static str {
    // Completa el match exhaustivo
    ""
}

fn main() {
    println!("{}", accion(Semaforo::Amarillo));
}
```
   - **expectedOutput**: `Precaución`
   - **Validación**: `mustContain: ["match s", "Semaforo::Rojo", "Semaforo::Amarillo", "Semaforo::Verde"]`.
   - **hint**: Cada brazo del `match` devuelve una cadena literal sin `;` final.

2. **`rust-u3-l3-ex2` — Variantes con datos y desestructuración** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Asociar datos a variantes de un `enum` y calcular un valor mediante `match`.
   - **Enunciado**: Crea `enum Figura { Cuadrado(u32), Rectangulo(u32, u32) }` y un método `fn area(&self) -> u32` dentro de `impl Figura` que devuelva `lado * lado` o `ancho * alto`. Imprime las áreas de `Cuadrado(5)` y `Rectangulo(3, 8)` como `25 y 24`.
   - **initialCode**:
```rust
enum Figura {
    Cuadrado(u32),
    Rectangulo(u32, u32),
}

// Implementa fn area(&self) -> u32 en impl Figura

fn main() {
    let f1 = Figura::Cuadrado(5);
    let f2 = Figura::Rectangulo(3, 8);
    println!("{} y {}", f1.area(), f2.area());
}
```
   - **expectedOutput**: `25 y 24`
   - **Validación**: `mustContain: ["impl Figura", "Figura::Cuadrado(lado)", "Figura::Rectangulo(ancho, alto)"]`.
   - **hint**: Haz `match self { Figura::Cuadrado(lado) => lado * lado, Figura::Rectangulo(ancho, alto) => ancho * alto }`.

3. **`rust-u3-l3-ex3` — Reparar patrón no exhaustivo y orden de guardas** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un brazo comodín demasiado amplio colocado antes de una guarda específica y cubrir la variante faltante.
   - **Enunciado**: El siguiente `match` tiene dos fallos: omite `Evento::Cierre` y coloca el brazo general `Evento::Metricas(v)` antes de la guarda `if v >= 90`, ocultando la alerta. Corrige el orden de los brazos y añade `Evento::Cierre => println!("Sesión cerrada")` para imprimir `Alerta alta: 95%`.
   - **initialCode**:
```rust
enum Evento {
    Metricas(u8),
    Cierre,
}

fn procesar(e: Evento) {
    match e {
        Evento::Metricas(v) => println!("Normal: {}%", v),
        Evento::Metricas(v) if v >= 90 => println!("Alerta alta: {}%", v),
    }
}

fn main() {
    procesar(Evento::Metricas(95));
}
```
   - **expectedOutput**: `Alerta alta: 95%`
   - **Validación**: `mustContain: ["Evento::Metricas(v) if v >= 90", "Evento::Cierre =>"]`.
   - **hint**: Pon primero la variante con guarda `if v >= 90`, después la variante general `Evento::Metricas(v)`, y agrega el brazo para `Evento::Cierre`.

4. **`rust-u3-l3-ex4` — Filtrar un evento puntual con `if let` y rango** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar rangos en `match` con `if let` sobre un arreglo de enums.
   - **Enunciado**: Define `enum Respuesta { Ok(u16), Error(String) }`. Recorre un arreglo con `[Respuesta::Error(String::from("timeout")), Respuesta::Ok(201), Respuesta::Ok(500)]`. Para `Respuesta::Ok(c @ 200..=299)` (o `Respuesta::Ok(c)` con `if c <= 299`) mediante `if let`, imprime `Aceptado: 201`. Ignora el resto sin imprimir nada más.
   - **initialCode**:
```rust
enum Respuesta {
    Ok(u16),
    Error(String),
}

fn main() {
    let lote = [
        Respuesta::Error(String::from("timeout")),
        Respuesta::Ok(201),
        Respuesta::Ok(500),
    ];
    // Recorre lote y usa if let para imprimir solo códigos Ok entre 200 y 299
}
```
   - **expectedOutput**: `Aceptado: 201`
   - **Validación**: `mustContain: ["if let Respuesta::Ok("]`.
   - **hint**: `for item in &lote { if let Respuesta::Ok(codigo) = item { if (200..=299).contains(codigo) { println!("Aceptado: {}", codigo); } } }`.

---

#### Lección U3-L04: `Option<T>`: adiós a `null`

- **Código**: `U3-L04`
- **Título**: `Option<T>`: adiós a `null`
- **previousTitles**: `["Representar valores opcionales con Option", "Nodo ENUMS-19: Asimilación", "Modelar una respuesta opcional", "MISIÓN 7: Brecha del Centinela", "Evitar panic con valores opcionales", "Nodo ERRORS-24: Asimilación"]`
- **Duración estimada**: 30 min
- **xpReward**: 35
- **Prerequisito**: `U3-L03`

**Objetivo pedagógico y Contexto práctico**:
Representar explícitamente la ausencia de un valor mediante `Option<T>` (`Some(T)` y `None`) y extraerlo o transformarlo de forma segura con `match`, `if let Some(...)`, `unwrap_or` y `map`. Al eliminar `null` del sistema de tipos, Rust obliga a contemplar los casos vacíos antes de compilar.

**Teoría detallada**:
Rust no tiene el valor `null`. En su lugar, la biblioteca estándar incluye en el preludio el enum genérico:
```rust
enum Option<T> {
    Some(T),
    None,
}
```
Como `Option<i32>` y `i32` son tipos **distintos**, no puedes sumar un `Option<i32>` directamente con un `i32` ni asumir que un dato opcional siempre está presente: el compilador te obliga a desenvolverlo explícitamente.

Formas seguras e idiomáticas de trabajar con `Option<T>`:
- **`match`**: maneja ambos casos (`Some(valor)` y `None`) con total claridad.
- **`if let Some(valor) = opcional`**: ideal cuando solo quieres actuar si existe valor.
- **`.unwrap_or(respaldo)`**: devuelve el valor contenido si es `Some`, o el valor por defecto `respaldo` si es `None`, evitando el peligroso `.unwrap()` que provoca `panic` ante `None`.
- **`.map(|v| ...)`**: transforma el valor interior solo si es `Some`, dejando intacto `None` sin necesidad de desempacar todavía.

**Comparación / Errores comunes**:
- **`.unwrap_or(...)` vs `.unwrap()`**: `.unwrap()` detiene el programa con `panic` si recibe `None`; usa `.unwrap_or` o `match` en código productivo.
- **Error común**: intentar usar un `Option<&str>` donde se espera `&str` sin extraerlo previamente.
- **Error común**: olvidar anotar el tipo cuando escribes `let vacio = None;` sin contexto suficiente (`let vacio: Option<i32> = None;`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Tipos incompatibles**: `Some(10)` tiene tipo `Option<i32>`, no `i32`; el compilador impide usarlo sin desempaquetar.
2. **Paso 2 — Cadena con `.map()`**: `Some(4).map(|x| x * 2)` produce `Some(8)`; `None.map(|x| x * 2)` sigue siendo `None`.
3. **Paso 3 — Valor de respaldo**: `None.unwrap_or(0)` entrega `0` de forma segura sin `panic`.
4. **Paso 4 — Decisión con `match`**: obliga a declarar tanto `Some(v)` como `None`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`match`, `unwrap_or` y `if let Some(...)` sobre búsquedas*
```rust
fn buscar_descuento(cupon: &str) -> Option<u32> {
    match cupon {
        "RUST10" => Some(10),
        "RUST25" => Some(25),
        _ => None,
    }
}

fn main() {
    let d1 = buscar_descuento("RUST25").unwrap_or(0);
    let d2 = buscar_descuento("EXPIRADO").unwrap_or(0);
    println!("Aplicados: {}% y {}%", d1, d2);

    if let Some(pct) = buscar_descuento("RUST10") {
        println!("Cupón válido: {}%", pct);
    }
}
```
- `expectedOutput`:
```text
Aplicados: 25% y 0%
Cupón válido: 10%
```

2. *Transformación perezosa con `.map()` antes de `.unwrap_or()`*
```rust
fn main() {
    let entrada: Option<&str> = Some("rustacean");
    let longitud = entrada.map(|s| s.len()).unwrap_or(0);

    let vacio: Option<&str> = None;
    let longitud_vacia = vacio.map(|s| s.len()).unwrap_or(0);

    println!("Longitudes: {} y {}", longitud, longitud_vacia);
}
```
- `expectedOutput`:
```text
Longitudes: 9 y 0
```

**Ejercicios prácticos**:

1. **`rust-u3-l4-ex1` — Saludo seguro con `match` sobre `Option`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Implementar una función que reciba `Option<&str>` y maneje `Some` y `None` con `match`.
   - **Enunciado**: Implementa `nombre_visible(nombre: Option<&str>) -> &str` devolviendo el texto interior cuando sea `Some` y `"Anónimo"` cuando sea `None`. En `main`, muestra los resultados para `Some("Ada")` y `None` en formato `Ada | Anónimo`.
   - **initialCode**:
```rust
fn nombre_visible(nombre: Option<&str>) -> &str {
    // Maneja Some y None con match
    ""
}

fn main() {
    println!("{} | {}", nombre_visible(Some("Ada")), nombre_visible(None));
}
```
   - **expectedOutput**: `Ada | Anónimo`
   - **Validación**: `mustContain: ["match nombre", "Some(", "None =>"]`.
   - **hint**: `match nombre { Some(n) => n, None => "Anónimo" }`.

2. **`rust-u3-l4-ex2` — Transformar con `.map()` y respaldar con `.unwrap_or()`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Encadenar `.map()` y `.unwrap_or()` sobre `Option<i32>` sin usar `match` explícito.
   - **Enunciado**: Escribe `duplicar_o_cero(dato: Option<i32>) -> i32` usando `.map(|n| n * 2).unwrap_or(0)`. Evalúa `Some(7)` y `None` desde `main` e imprime `14 y 0`.
   - **initialCode**:
```rust
fn duplicar_o_cero(dato: Option<i32>) -> i32 {
    // Usa .map(...) y .unwrap_or(0)
    0
}

fn main() {
    println!("{} y {}", duplicar_o_cero(Some(7)), duplicar_o_cero(None));
}
```
   - **expectedOutput**: `14 y 0`
   - **Validación**: `mustContain: [".map(", ".unwrap_or(0)"]`, `mustNotContain: [".unwrap()"]`.
   - **hint**: `dato.map(|n| n * 2).unwrap_or(0)`.

3. **`rust-u3-l4-ex3` — Eliminar `.unwrap()` peligroso ante `None`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reemplazar `.unwrap()` por manejo seguro para evitar `panic` cuando un divisor es cero.
   - **Enunciado**: El código siguiente llama a `.unwrap()` sobre `dividir_seguro(10, 0)` y provoca `panic`. Corrige `main` usando `if let Some(...)` o `match` para imprimir `Resultado: 5` en el primer caso y `División inválida` en el segundo, sin eliminar `dividir_seguro`.
   - **initialCode**:
```rust
fn dividir_seguro(a: i32, b: i32) -> Option<i32> {
    if b == 0 { None } else { Some(a / b) }
}

fn main() {
    println!("Resultado: {}", dividir_seguro(10, 2).unwrap());
    println!("Resultado: {}", dividir_seguro(10, 0).unwrap());
}
```
   - **expectedOutput**:
```text
Resultado: 5
División inválida
```
   - **Validación**: `mustNotContain: [".unwrap()"]`, `mustContain: ["dividir_seguro(10, 0)"]`.
   - **hint**: Usa `match dividir_seguro(10, 0) { Some(v) => println!("Resultado: {}", v), None => println!("División inválida") }`.

4. **`rust-u3-l4-ex4` — Buscar primer elemento par y formatearlo** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Devolver `Option<i32>` desde una función de búsqueda sobre `&[i32]` y combinarla con `if let Some`.
   - **Enunciado**: Escribe `primer_par(nums: &[i32]) -> Option<i32>` que recorra `nums` y devuelva `Some(n)` ante el primer `n % 2 == 0`, o `None` si no hay ninguno. En `main`, pruébala con `[3, 7, 12, 9]` usando `if let Some(p)` para imprimir `Primer par: 12`, y con `[1, 5, 9]` usando `.unwrap_or(-1)` para imprimir `Sin pares: -1`.
   - **initialCode**:
```rust
fn primer_par(nums: &[i32]) -> Option<i32> {
    // Busca el primer número par o devuelve None
    None
}

fn main() {
    // Prueba ambos arreglos e imprime las dos líneas
}
```
   - **expectedOutput**:
```text
Primer par: 12
Sin pares: -1
```
   - **Validación**: `mustContain: ["-> Option<i32>", "if let Some(", ".unwrap_or(-1)"]`.
   - **hint**: Dentro del `for &n in nums`, cuando `n % 2 == 0`, usa `return Some(n);`; al salir del bucle devuelve `None`.

---

#### Examen de la Unidad 3: Structs, enums y `Option<T>`

- **ID del examen**: `rust-u3-exam`
- **Título**: Examen de la Unidad 3: Structs, enums y patrones (`structs-enums-y-patrones`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 4 (`colecciones-y-errores`)

##### Parte 1 — Teoría

1. **`rust-u3-q1`** *(Tema: `..base` en structs)*
   - **Enunciado**: Si creas `let u2 = Usuario { id: 2, ..u1 };` y `Usuario` tiene un campo `nombre: String` no sobrescrito en `u2`, ¿qué ocurre con `u1`?
   - **Opciones**:
     - `A`: `u1.nombre` se clona automáticamente y `u1` permanece intacto.
     - `B`: El campo `nombre` se mueve a `u2`, por lo que `u1.nombre` (y `u1` completo) ya no puede usarse después.
     - `C`: La sintaxis `..u1` solo está permitida si todos los campos son numéricos.
     - `D`: `u2.nombre` pasa a ser una referencia prestada `&u1.nombre`.
   - **Respuesta correcta**: `B`
   - **Explicación**: La sintaxis de actualización de struct mueve los campos no `Copy` que toma de `u1`; si solo tomara campos `Copy`, `u1` seguiría siendo válido.

2. **`rust-u3-q2`** *(Tema: Receptores en `impl`)*
   - **Enunciado**: ¿Qué firma de método en `impl` debes elegir si el método solo necesita leer campos de la struct sin consumirla ni alterarla?
   - **Opciones**:
     - `A`: `fn leer(self)`
     - `B`: `fn leer()`
     - `C`: `fn leer(&self)`
     - `D`: `fn leer(&mut self)`
   - **Respuesta correcta**: `C`
   - **Explicación**: `&self` toma una referencia inmutable de la instancia; `self` la consume, `&mut self` exige mutabilidad y sin `self` es una función asociada.

3. **`rust-u3-q3`** *(Tema: Exhaustividad de `match`)*
   - **Enunciado**: ¿Qué ventaja principal aporta la exhaustividad de `match` cuando mantienes un proyecto en Rust?
   - **Opciones**:
     - `A`: Evita tener que escribir tipos en los enums.
     - `B`: Convierte automáticamente cualquier enum en `String`.
     - `C`: Permite omitir casos poco probables sin error alguno.
     - `D`: Si añades una nueva variante al `enum`, el compilador señala cada `match` que deba contemplarla.
   - **Respuesta correcta**: `D`
   - **Explicación**: Al exigir cubrir todas las variantes, `rustc` garantiza que ningún estado nuevo quede olvidado en silencio.

4. **`rust-u3-q4`** *(Tema: `if let` vs `match`)*
   - **Enunciado**: ¿Cuándo resulta idiomático usar `if let` en lugar de `match`?
   - **Opciones**:
     - `A`: Cuando solo necesitas ejecutar lógica para una variante específica e ignorar todas las demás.
     - `B`: Cuando quieres validar que no falte ninguna variante del enum.
     - `C`: Cuando el enum tiene más de cinco variantes con datos.
     - `D`: Cuando necesitas usar rangos numéricos en todos los casos.
   - **Respuesta correcta**: `A`
   - **Explicación**: `if let` reduce código repetitivo (`_ => ()`) cuando solo interesa un patrón concreto, aunque renuncia a la comprobación exhaustiva de variantes nuevas.

5. **`rust-u3-q5`** *(Tema: `Option<T>` y transformaciones)*
   - **Enunciado**: ¿Qué devuelve `let x: Option<i32> = None; let y = x.map(|n| n + 1).unwrap_or(10);`?
   - **Opciones**:
     - `A`: `1`
     - `B`: `10`
     - `C`: `Some(10)`
     - `D`: Provoca un `panic` en tiempo de ejecución.
   - **Respuesta correcta**: `B`
   - **Explicación**: `.map` sobre `None` no ejecuta el cierre y mantiene `None`; luego `.unwrap_or(10)` extrae el valor de respaldo `10`.

##### Parte 2 — Práctica

1. **`rust-u3-p1` — Carrito mínimo con struct, `impl` y actualización**
   - **Habilidad evaluada**: Combinar `struct`, `Self::new`, `&mut self`, `&self` y `#[derive(Debug)]`.
   - **Enunciado**: Define `#[derive(Debug)] struct Pedido { cliente: String, items: u32, pagado: bool }`. Implementa `new(cliente: &str) -> Self` (`items: 0, pagado: false`), `agregar_items(&mut self, n: u32)`, `pagar(&mut self)` y `resumen(&self) -> String` que devuelva `format!("{} | items={} | pagado={}", self.cliente, self.items, self.pagado)`. En `main`, crea el pedido para `"Clara"`, agrega `3` items, márcalo pagado e imprime su `resumen()`.
   - **initialCode**:
```rust
// Define struct Pedido e impl Pedido

fn main() {
    // Crea pedido, agrega 3 items, paga e imprime resumen
}
```
   - **expectedOutput**: `Clara | items=3 | pagado=true`
   - **Validación**: `mustContain: ["impl Pedido", "fn new(", "&mut self", "&self"]`.
   - **hint**: `let mut p = Pedido::new("Clara"); p.agregar_items(3); p.pagar(); println!("{}", p.resumen());`.

2. **`rust-u3-p2` — Evaluador de comandos con `enum` y `Option`**
   - **Habilidad evaluada**: Integrar variantes de `enum` con datos, `match` y retorno `Option<i32>`.
   - **Enunciado**: Define `enum Operacion { Sumar(i32, i32), Dividir(i32, i32) }` y un método `ejecutar(&self) -> Option<i32>` que devuelva `Some(a + b)` en `Sumar`, `None` si `b == 0` en `Dividir`, y `Some(a / b)` en otro caso. En `main`, evalúa `Sumar(8, 4)` y `Dividir(10, 0)` usando `.unwrap_or(-1)` e imprime `12 | -1`.
   - **initialCode**:
```rust
enum Operacion {
    Sumar(i32, i32),
    Dividir(i32, i32),
}

// Implementa ejecutar(&self) -> Option<i32>

fn main() {
    let op1 = Operacion::Sumar(8, 4);
    let op2 = Operacion::Dividir(10, 0);
    println!("{} | {}", op1.ejecutar().unwrap_or(-1), op2.ejecutar().unwrap_or(-1));
}
```
   - **expectedOutput**: `12 | -1`
   - **Validación**: `mustContain: ["impl Operacion", "-> Option<i32>", "match self"]`.
   - **hint**: En `Operacion::Dividir(a, b)`, usa una guarda `if *b == 0 => None` (o `if b == 0 { None } else { Some(a / b) }`).

---

### Unidad 4: Colecciones y errores (`colecciones-y-errores`)

#### Lección U4-L01: Vectores dinámicos

- **Código**: `U4-L01`
- **Título**: Vectores dinámicos
- **previousTitles**: `[]` *(lección nueva sobre `Vec<T>`)*
- **Duración estimada**: 25 min
- **xpReward**: 30
- **Prerequisito**: Examen de la Unidad 3

**Objetivo pedagógico y Contexto práctico**:
Almacenar listas de tamaño variable en el heap mediante `Vec<T>`, añadir elementos con `push`, consultar índices de forma segura con `.get()` y mutar elementos en sitio iterando con `&mut`. En procesamiento de lotes, colas de tareas o series de lecturas, `Vec<T>` es la colección secuencial fundamental de Rust.

**Teoría detallada**:
Mientras un arreglo `[T; N]` tiene tamaño fijo en compilación, **`Vec<T>`** (vector) es una secuencia contigua en el heap capaz de crecer o encogerse dinámicamente. Se crea vacío con `Vec::new()` (cuando el compilador puede inferir `T` por un `push` posterior o anotación `Vec<i32>`) o inicializado con la macro `vec![1, 2, 3]`.

Para añadir al final se usa `.push(valor)` sobre un vector `mut`, y para extraer el último elemento se usa `.pop()`, que devuelve `Option<T>`. Al leer por índice existen dos vías muy distintas:
- `v[i]`: rápido, pero provoca **`panic`** si `i` está fuera de rango.
- `v.get(i)`: devuelve **`Option<&T>`** (`Some(&elem)` o `None`), permitiendo manejar índices inciertos sin caídas del programa.

Al recorrer un vector con `for`:
- `for x in &v`: presta cada elemento inmutablemente (`&T`).
- `for x in &mut v`: permite modificar cada elemento en sitio usando `*x += 1;`.
- `for x in v`: **consume** (mueve) el vector y sus elementos.

**Comparación / Errores comunes**:
- **`v[i]` vs `v.get(i)`**: usa `v.get(i)` cuando el índice provenga de cálculos o entradas variables; reserva `v[i]` solo cuando la longitud esté garantizada de antemano.
- **Error común**: olvidar el `*` al mutar un elemento en `for x in &mut v { *x *= 2; }` (porque `x` es `&mut i32`).
- **Error común**: hacer `v.push(...)` dentro de un bucle `for elem in &v` (el borrow checker lo prohíbe porque crecer el vector podría realojar la memoria del heap e invalidar la referencia `elem`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Creación en heap**: `let mut v = vec![10, 20];` guarda puntero, `len=2` y `cap>=2` en stack apuntando al heap.
2. **Paso 2 — Crecimiento (`push`)**: `v.push(30);` coloca `30` al final; si falta capacidad, realoja automáticamente.
3. **Paso 3 — Lectura segura (`.get`)**: `v.get(5)` devuelve `None` en lugar de abortar el programa.
4. **Paso 4 — Mutación in-place (`&mut v`)**: `for x in &mut v { *x += 5; }` transforma `[10, 20, 30]` en `[15, 25, 35]` sin crear un nuevo vector.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Creación, `push`, `pop` y lectura segura con `.get()`*
```rust
fn main() {
    let mut notas = vec![7, 9];
    notas.push(10);
    let ultima = notas.pop();
    let fuera = notas.get(4);
    println!("Vector: {:?} | Extraído: {:?} | Índice 4: {:?}", notas, ultima, fuera);
}
```
- `expectedOutput`:
```text
Vector: [7, 9] | Extraído: Some(10) | Índice 4: None
```

2. *Iteración inmutable vs iteración mutable con `&mut`*
```rust
fn main() {
    let mut precios = vec![100, 200, 300];
    for p in &mut precios {
        *p += 20;
    }

    let mut suma = 0;
    for p in &precios {
        suma += *p;
    }
    println!("Precios actualizados: {:?} | Total: {}", precios, suma);
}
```
- `expectedOutput`:
```text
Precios actualizados: [120, 220, 320] | Total: 660
```

**Ejercicios prácticos**:

1. **`rust-u4-l1-ex1` — Construir un vector con `Vec::new` y `push`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Crear un vector mutable vacío, agregar elementos con `push` y consultar su longitud.
   - **Enunciado**: Crea un vector mutable vacío `let mut cola: Vec<&str> = Vec::new();`, añade `"uno"`, `"dos"` y `"tres"` con `.push(...)`, e imprime `Elementos (3): ["uno", "dos", "tres"]`.
   - **initialCode**:
```rust
fn main() {
    let mut cola: Vec<&str> = Vec::new();
    // Agrega los tres elementos e imprime usando len() y {:?}
}
```
   - **expectedOutput**: `Elementos (3): ["uno", "dos", "tres"]`
   - **Validación**: `mustContain: ["Vec::new()", ".push(", ".len()"]`.
   - **hint**: `println!("Elementos ({}): {:?}", cola.len(), cola);`.

2. **`rust-u4-l1-ex2` — Lectura segura con `.get()` y respaldo** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Evitar pánicos de indexación usando `.get()` y manejando `Option<&i32>`.
   - **Enunciado**: Define `leer_o_cero(datos: &[i32], idx: usize) -> i32` que use `datos.get(idx).copied().unwrap_or(0)` (o `match datos.get(idx)`). Con `let nums = vec![12, 24, 36];`, imprime los resultados para índices `1` y `9` como `24 | 0`.
   - **initialCode**:
```rust
fn leer_o_cero(datos: &[i32], idx: usize) -> i32 {
    // Devuelve el valor en idx o 0 si no existe
    0
}

fn main() {
    let nums = vec![12, 24, 36];
    println!("{} | {}", leer_o_cero(&nums, 1), leer_o_cero(&nums, 9));
}
```
   - **expectedOutput**: `24 | 0`
   - **Validación**: `mustContain: [".get(idx)"]`.
   - **hint**: `match datos.get(idx) { Some(&v) => v, None => 0 }` o `datos.get(idx).copied().unwrap_or(0)`.

3. **`rust-u4-l1-ex3` — Reparar mutación dentro de iteración prestada** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Resolver el conflicto de *aliasing* cuando se intenta hacer `push` mientras se itera sobre `&v`, y usar `&mut v` para modificar elementos.
   - **Enunciado**: El código siguiente falla al compilar por intentar `push` mientras toma `&valores` y por olvidar `*` en un bucle mutable. Arregla el bucle duplicando cada elemento en sitio (`for x in &mut valores`) y agrega `99` *después* de terminar el bucle para imprimir `[4, 8, 12, 99]`.
   - **initialCode**:
```rust
fn main() {
    let mut valores = vec![2, 4, 6];
    for x in &valores {
        x = x * 2;
        valores.push(99);
    }
    println!("{:?}", valores);
}
```
   - **expectedOutput**: `[4, 8, 12, 99]`
   - **Validación**: `mustContain: ["for x in &mut valores", "*x *= 2", "valores.push(99);"]`.
   - **hint**: Primero recorre `for x in &mut valores { *x *= 2; }` y fuera del bucle ejecuta `valores.push(99);`.

4. **`rust-u4-l1-ex4` — Filtrar y acumular en un vector de resultados** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Crear un nuevo `Vec<i32>` filtrado desde una función que recibe `&[i32]`.
   - **Enunciado**: Implementa `solo_positivos(entrada: &[i32]) -> Vec<i32>` que cree un `Vec::new()`, agregue solo los elementos `> 0` y lo devuelva. Con `vec![-3, 5, 0, 8, -1, 12]`, imprime `Positivos: [5, 8, 12]`.
   - **initialCode**:
```rust
fn solo_positivos(entrada: &[i32]) -> Vec<i32> {
    // Construye y devuelve el vector filtrado
    Vec::new()
}

fn main() {
    let muestra = vec![-3, 5, 0, 8, -1, 12];
    let filtrados = solo_positivos(&muestra);
    println!("Positivos: {:?}", filtrados);
}
```
   - **expectedOutput**: `Positivos: [5, 8, 12]`
   - **Validación**: `mustContain: ["-> Vec<i32>", "Vec::new()", ".push("]`.
   - **hint**: Recorre `for &n in entrada { if n > 0 { salida.push(n); } }` y devuelve `salida`.

---

#### Lección U4-L02: `String` en profundidad

- **Código**: `U4-L02`
- **Título**: `String` en profundidad
- **previousTitles**: `[]` *(lección nueva sobre UTF-8, `String` y `&str`)*
- **Duración estimada**: 25 min
- **xpReward**: 30
- **Prerequisito**: `U4-L01`

**Objetivo pedagógico y Contexto práctico**:
Manipular texto UTF-8 real con `String`, `String::from`, `push_str`, `format!` e iteración por caracteres (`.chars()`) frente a bytes (`.bytes()`), distinguiendo cuándo usar `String` y cuándo `&str`. En aplicaciones multilingües con acentos, símbolos o emojis, entender UTF-8 evita errores de truncamiento y pánicos de indexación.

**Teoría detallada**:
En Rust, tanto `String` (dueño en el heap) como `&str` (slice prestado) garantizan siempre contener **UTF-8 válido**. Un carácter Unicode (`char`) puede ocupar entre **1 y 4 bytes** en UTF-8: las letras ASCII como `'R'` ocupan 1 byte, `'ñ'` o `'á'` ocupan 2 bytes, y símbolos como `'🦀'` ocupan 4 bytes.

Por esa razón, Rust **prohíbe** indexar una cadena como `texto[0]`: no sería claro si esperas el primer byte, el primer valor escalar `char` o el primer grafema, además de no poder hacerse en tiempo constante $O(1)$. En su lugar:
- `.len()` devuelve la longitud en **bytes**.
- `.chars().count()` cuenta los **caracteres escalares (`char`)**.
- `.chars()` permite recorrer carácter por carácter de forma segura.

Para construir o ampliar cadenas existen tres herramientas principales:
- `s.push('!')` añade un único `char` y `s.push_str(" texto")` añade un `&str` sin tomar ownership.
- `format!("{}-{}", a, b)` crea una nueva `String` formateada **sin mover** sus argumentos (a diferencia del operador `+`, que consume el operando izquierdo).

**Comparación / Errores comunes**:
- **`format!` vs `+`**: `s1 + &s2` mueve `s1` y resulta incómodo al unir varias piezas; `format!("{}{}", s1, s2)` solo toma préstamos y deja intactos `s1` y `s2`.
- **Error común**: intentar escribir `mi_string[0]` esperando obtener el primer carácter.
- **Error común**: confundir `.len()` (bytes) con número de caracteres visibles en palabras acentuadas como `"canción"` (`8` bytes, `7` `char`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Memoria UTF-8**: `String::from("ñandú")` almacena 7 bytes (`ñ`=2, `a`=1, `n`=1, `d`=1, `ú`=2) aunque tenga 5 `char`.
2. **Paso 2 — `.len()` vs `.chars().count()`**: `.len()` devuelve `7`; `.chars().count()` devuelve `5`.
3. **Paso 3 — Construcción segura**: `s.push_str("!")` muta en sitio; `format!("[{}]", s)` produce una nueva `String` sin mover `s`.
4. **Paso 4 — Acceso por `.chars()`**: `s.chars().nth(0)` devuelve `Some('ñ')` de forma segura como `Option<char>`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Bytes vs caracteres UTF-8 y recorrido con `.chars()`*
```rust
fn main() {
    let palabra = String::from("árbol");
    println!("Bytes: {} | Chars: {}", palabra.len(), palabra.chars().count());
    if let Some(primera) = palabra.chars().next() {
        println!("Primer carácter: {}", primera);
    }
}
```
- `expectedOutput`:
```text
Bytes: 6 | Chars: 5
Primer carácter: á
```

2. *Mutación con `push_str`/`push` vs composición con `format!`*
```rust
fn main() {
    let mut prefijo = String::from("Rust");
    prefijo.push_str(" 2026");
    prefijo.push('!');

    let estado = "estable";
    let completo = format!("{} -> {}", prefijo, estado);
    println!("{} (sigue vivo: {})", completo, prefijo);
}
```
- `expectedOutput`:
```text
Rust 2026! -> estable (sigue vivo: Rust 2026!)
```

**Ejercicios prácticos**:

1. **`rust-u4-l2-ex1` — Medir bytes y caracteres reales** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Distinguir `.len()` y `.chars().count()` en texto en español con acentos.
   - **Enunciado**: Dada `let frase = String::from("corazón");`, imprime sus bytes y caracteres exactos con el formato `corazón -> 8 bytes, 7 chars`.
   - **initialCode**:
```rust
fn main() {
    let frase = String::from("corazón");
    // Imprime bytes y chars
}
```
   - **expectedOutput**: `corazón -> 8 bytes, 7 chars`
   - **Validación**: `mustContain: [".len()", ".chars().count()"]`.
   - **hint**: `println!("{} -> {} bytes, {} chars", frase, frase.len(), frase.chars().count());`.

2. **`rust-u4-l2-ex2` — Construir etiqueta con `push_str` y `format!`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar mutación con `push_str` y composición no destructiva con `format!`.
   - **Enunciado**: Parte de `let mut base = String::from("Módulo");`, añádele `" 4"` con `push_str` y el símbolo `':'` con `push`. Luego usa `format!` junto a `let tema = "Colecciones";` para crear `linea` e imprimir `Módulo 4: Colecciones`.
   - **initialCode**:
```rust
fn main() {
    let mut base = String::from("Módulo");
    let tema = "Colecciones";
    // Modifica base y compón linea con format!
}
```
   - **expectedOutput**: `Módulo 4: Colecciones`
   - **Validación**: `mustContain: [".push_str(", ".push(':", "format!("]`.
   - **hint**: `base.push_str(" 4"); base.push(':'); let linea = format!("{} {}", base, tema);`.

3. **`rust-u4-l2-ex3` — Reemplazar indexación directa por `.chars()`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir el intento inválido de indexar `texto[0]` y evitar `move` por `+`.
   - **Enunciado**: El siguiente programa intenta obtener el primer carácter de `"ñame"` con `texto[0]` y luego concatenar usando `+` consumiendo `texto` antes de imprimirlo. Cámbialo para usar `.chars().next().unwrap_or('?')` y `format!` de modo que `texto` siga disponible, imprimiendo `Inicial: ñ | Original: ñame | Etiqueta: [ñame]`.
   - **initialCode**:
```rust
fn main() {
    let texto = String::from("ñame");
    let inicial = texto[0];
    let etiqueta = "[" + &texto + "]";
    println!("Inicial: {} | Original: {} | Etiqueta: {}", inicial, texto, etiqueta);
}
```
   - **expectedOutput**: `Inicial: ñ | Original: ñame | Etiqueta: [ñame]`
   - **Validación**: `mustContain: [".chars().next()", "format!"]`, `mustNotContain: ["texto[0]"]`.
   - **hint**: `let inicial = texto.chars().next().unwrap_or('?');` y `let etiqueta = format!("[{}]", texto);`.

4. **`rust-u4-l2-ex4` — Contador de vocales acentuadas y normales** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Iterar sobre `.chars()` de un `&str` y devolver un `String` formateado.
   - **Enunciado**: Implementa `contar_vocales(texto: &str) -> usize` recorriendo `texto.chars()` y contando `'a' | 'e' | 'i' | 'o' | 'u' | 'á' | 'é' | 'í' | 'ó' | 'ú'`. En `main`, analiza `"programación"` e imprime `"programación" tiene 5 vocales`.
   - **initialCode**:
```rust
fn contar_vocales(texto: &str) -> usize {
    // Recorre texto.chars() y cuenta las vocales
    0
}

fn main() {
    let palabra = "programación";
    println!("\"{}\" tiene {} vocales", palabra, contar_vocales(palabra));
}
```
   - **expectedOutput**: `"programación" tiene 5 vocales`
   - **Validación**: `mustContain: [".chars()", "match c"]`.
   - **hint**: Dentro de `for c in texto.chars()`, usa `if matches!(c, 'a' | 'e' | 'i' | 'o' | 'u' | 'á' | 'é' | 'í' | 'ó' | 'ú') { total += 1; }` o un `match c`.

---

#### Lección U4-L03: `HashMap`: pares clave-valor

- **Código**: `U4-L03`
- **Título**: `HashMap`: pares clave-valor
- **previousTitles**: `[]` *(lección nueva sobre `HashMap<K, V>` determinista)*
- **Duración estimada**: 30 min
- **xpReward**: 35
- **Prerequisito**: `U4-L02`

**Objetivo pedagógico y Contexto práctico**:
Indexar y actualizar diccionarios clave-valor mediante `std::collections::HashMap` usando `insert`, `get` y el patrón idiomático `entry().or_insert()`, garantizando salidas deterministas al consultar claves específicas u ordenarlas antes de imprimir. En conteos de frecuencia, índices de configuración o cachés en memoria, `HashMap` ofrece búsquedas en tiempo promedio constante $O(1)$.

**Teoría detallada**:
`HashMap<K, V>` no forma parte del preludio automático, por lo que debe importarse con `use std::collections::HashMap;`. Almacena pares clave-valor en el heap donde las claves son únicas y deben implementar `Eq + Hash` (como `&str`, `String` o enteros).

Operaciones esenciales:
- **`insert(clave, valor)`**: inserta la clave o sobrescribe su valor anterior si ya existía. Si la clave o el valor no implementan `Copy` (como `String`), el mapa toma su **ownership**.
- **`get(&clave)`**: devuelve `Option<&V>` sin consumir nada (`Some(&valor)` o `None`).
- **`entry(clave).or_insert(por_defecto)`**: inserta `por_defecto` únicamente si la clave no existe y devuelve una referencia mutable `&mut V` al valor almacenado. Es el patrón estándar para contadores (`*conteo.entry(palabra).or_insert(0) += 1;`).

**Regla crítica de determinismo**: `HashMap` usa un algoritmo de *hashing* aleatorizado por seguridad (SipHash), por lo que **el orden de iteración sobre un `HashMap` no es determinista entre ejecuciones**. Para imprimir resultados reproducibles, consulta claves concretas con `.get()` o recolecta las claves en un `Vec`, ordénalas con `.sort()`, y recién entonces imprime.

**Comparación / Errores comunes**:
- **`insert` vs `entry().or_insert()`**: `insert` reemplaza sin preguntar; `entry().or_insert()` respeta valores existentes y te entrega `&mut V` para incrementarlos o modificarlos.
- **Error común**: iterar directamente `for (k, v) in &mapa { println!(...) }` esperando un orden fijo de inserción o alfabético.
- **Error común**: olvidar el `&` al buscar con `mapa.get(&clave)` (espera una referencia a la clave, no su ownership).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Inserción y propiedad**: `scores.insert(String::from("Ada"), 10)` mueve el `String` dentro del mapa.
2. **Paso 2 — Búsqueda segura**: `scores.get("Ada")` devuelve `Some(&10)`; `scores.get("Bob")` devuelve `None`.
3. **Paso 3 — `entry().or_insert(0)`**: si `"Ada"` existe, devuelve `&mut 10`; si no existe, inserta `0` y devuelve `&mut 0`.
4. **Paso 4 — Salida determinista**: antes de listar todas las entradas, las claves se copian a un `Vec`, se ordenan con `.sort()` y luego se consultan.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Conteo de frecuencias con `entry().or_insert()` y salida ordenada determinista*
```rust
use std::collections::HashMap;

fn main() {
    let eventos = ["login", "click", "login", "save", "click", "login"];
    let mut conteo: HashMap<&str, u32> = HashMap::new();

    for ev in eventos {
        *conteo.entry(ev).or_insert(0) += 1;
    }

    let mut claves: Vec<&&str> = conteo.keys().collect();
    claves.sort();
    for k in claves {
        println!("{}: {}", k, conteo[k]);
    }
}
```
- `expectedOutput`:
```text
click: 2
login: 3
save: 1
```

2. *Consulta segura con `.get()` y `.copied().unwrap_or()`*
```rust
use std::collections::HashMap;

fn main() {
    let mut stock = HashMap::new();
    stock.insert("teclado", 12);
    stock.insert("ratón", 5);

    let teclados = stock.get("teclado").copied().unwrap_or(0);
    let monitores = stock.get("monitor").copied().unwrap_or(0);
    println!("Teclados: {} | Monitores: {}", teclados, monitores);
}
```
- `expectedOutput`:
```text
Teclados: 12 | Monitores: 0
```

**Ejercicios prácticos**:

1. **`rust-u4-l3-ex1` — Insertar y consultar puntajes** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Importar `HashMap`, insertar pares con `.insert()` y leer una clave específica con `.get()`.
   - **Enunciado**: Crea un `HashMap<&str, i32>`, inserta `("Ada", 90)` y `("Linus", 85)`. Consulta `"Ada"` con `.get()` y `"Grace"` con `.get().copied().unwrap_or(0)`, e imprime `Ada: 90 | Grace: 0`.
   - **initialCode**:
```rust
use std::collections::HashMap;

fn main() {
    let mut puntos = HashMap::new();
    // Inserta Ada y Linus, y consulta Ada y Grace
}
```
   - **expectedOutput**: `Ada: 90 | Grace: 0`
   - **Validación**: `mustContain: ["HashMap::new()", ".insert(", ".get("]`.
   - **hint**: `let ada = puntos.get("Ada").copied().unwrap_or(0);`.

2. **`rust-u4-l3-ex2` — Acumular votos con `entry().or_insert()`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `*mapa.entry(k).or_insert(0) += 1` para contar ocurrencias sin sobrescribir.
   - **Enunciado**: Dado `let votos = ["rust", "sql", "rust", "rust", "sql"];`, cuenta las apariciones usando `entry(v).or_insert(0)` y luego imprime de forma determinista consultando primero `"rust"` y luego `"sql"`: `rust=3, sql=2`.
   - **initialCode**:
```rust
use std::collections::HashMap;

fn main() {
    let votos = ["rust", "sql", "rust", "rust", "sql"];
    let mut conteo: HashMap<&str, u32> = HashMap::new();
    // Cuenta votos con entry().or_insert(0) e imprime rust=3, sql=2
}
```
   - **expectedOutput**: `rust=3, sql=2`
   - **Validación**: `mustContain: [".entry(", ".or_insert(0)"]`.
   - **hint**: `*conteo.entry(v).or_insert(0) += 1;` dentro del bucle `for v in votos`.

3. **`rust-u4-l3-ex3` — Reparar orden no determinista y valor movido** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Evitar imprimir directamente un `HashMap` desordenado ordenando sus claves y corregir `get` con referencia.
   - **Enunciado**: El código siguiente imprime en orden impredecible al iterar `&mapa` directamente y falla al pasar `String` por valor a `.get()`. Corrígelo recopilando las claves en un `Vec`, ordenándolas con `.sort()` e imprimiendo cada par en orden alfabético (`alpha: 1`, `beta: 2`, `gamma: 3`). Finalmente imprime `Consulta beta: 2` usando `.get(&clave)`.
   - **initialCode**:
```rust
use std::collections::HashMap;

fn main() {
    let mut mapa = HashMap::new();
    mapa.insert(String::from("gamma"), 3);
    mapa.insert(String::from("alpha"), 1);
    mapa.insert(String::from("beta"), 2);

    for (k, v) in &mapa {
        println!("{}: {}", k, v);
    }
    let clave = String::from("beta");
    println!("Consulta beta: {}", mapa.get(clave).unwrap());
}
```
   - **expectedOutput**:
```text
alpha: 1
beta: 2
gamma: 3
Consulta beta: 2
```
   - **Validación**: `mustContain: [".sort()", "mapa.get(&clave)"]`.
   - **hint**: Recolecta `let mut claves: Vec<&String> = mapa.keys().collect(); claves.sort();` y en `get` pasa `&clave`.

4. **`rust-u4-l3-ex4` — Inventario con suma de cantidades por producto** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Actualizar valores existentes en un `HashMap` desde un arreglo de tuplas y emitir reporte ordenado.
   - **Enunciado**: Dado `let entregas = [("manzana", 4), ("pera", 3), ("manzana", 6), ("uva", 2)];`, acumula el stock total por fruta usando `entry(fruta).or_insert(0)` y sumando `cantidad`. Ordena las claves alfabéticamente e imprime cada línea `fruta -> total`.
   - **initialCode**:
```rust
use std::collections::HashMap;

fn main() {
    let entregas = [("manzana", 4), ("pera", 3), ("manzana", 6), ("uva", 2)];
    let mut stock: HashMap<&str, u32> = HashMap::new();
    // Acumula entregas y muestra en orden alfabético
}
```
   - **expectedOutput**:
```text
manzana -> 10
pera -> 3
uva -> 2
```
   - **Validación**: `mustContain: [".entry(", ".or_insert(0)", ".sort()"]`.
   - **hint**: `for (fruta, cant) in entregas { *stock.entry(fruta).or_insert(0) += cant; }`, luego ordena `stock.keys().collect::<Vec<_>>()`.

---

#### Lección U4-L04: Manejo de errores: `Result<T, E>` y `?`

- **Código**: `U4-L04`
- **Título**: Manejo de errores: `Result<T, E>` y `?`
- **previousTitles**: `["Representar fallos con Result", "Nodo ERRORS-21: Asimilación", "Propagar errores con el operador ?", "Nodo ERRORS-22: Asimilación", "Distinguir éxito y error con match", "Nodo ERRORS-23: Asimilación", "Convertir texto y tratar el resultado", "Nodo ERRORS-25: Asimilación", "Combinar Result y Option", "MISIÓN 8: Brecha del Centinela"]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U4-L03`

**Objetivo pedagógico y Contexto práctico**:
Modelar errores recuperables con `Result<T, E>`, propagarlos limpiamente mediante el operador `?`, unificar distintos tipos de error con `.map_err(...)` hacia `String` y distinguir cuándo evitar `panic!`. En análisis de entradas, validación de reglas de negocio o lectura de archivos, `Result` convierte los fallos esperables en parte explícita del contrato de la función.

**Teoría detallada**:
Rust distingue dos clases de errores:
- **Irrecuperables (`panic!`)**: detienen la ejecución (o el hilo) ante un bug o violación grave de invariantes. No deben usarse para errores esperables como texto mal formado o división por cero.
- **Recuperables (`Result<T, E>`)**: definidos como:
```rust
enum Result<T, E> {
    Ok(T),
    Err(E),
}
```
Cuando una función devuelve `Result<T, E>`, quien la llama decide cómo reaccionar usando `match`, `if let Ok(...)` o métodos como `.unwrap_or(...)`.

Para evitar anidar `match` repetitivos al encadenar varias operaciones que pueden fallar, Rust ofrece el **operador `?`**: colocado al final de una expresión que devuelve `Result` (dentro de otra función que también retorna `Result` u `Option` compatible), extrae el valor de `Ok(v)` y sigue adelante, o retorna inmediatamente `Err(e)` al llamador. Si los tipos de error no coinciden (por ejemplo `ParseIntError` cuando tu función devuelve `Result<i32, String>`), puedes convertir el error limpiamente con `.map_err(|e| format!("Error: {}", e))?`.

**Comparación / Errores comunes**:
- **`unwrap()` / `expect()` vs `?` / `match`**: `unwrap()` provoca `panic` ante `Err`; `?` delega el error al nivel superior donde sí puede gestionarse o mostrarse al usuario.
- **Error común**: usar `?` dentro de `fn main()` cuando su firma sigue siendo `fn main()` (retorna `()`, no `Result`).
- **Error común**: intentar propagar un `ParseIntError` con `?` dentro de una función cuya firma devuelve `Result<_, String>` sin convertirlo antes con `.map_err(...)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Dos caminos explícitos**: `parse::<i32>()` devuelve `Ok(42)` si el texto es numérico o `Err(ParseIntError)` si no lo es.
2. **Paso 2 — Operador `?` en `Ok`**: si `a.parse::<i32>()?` tiene éxito, extrae el `i32` y continúa a la siguiente línea.
3. **Paso 3 — Cortocircuito en `Err`**: si falla, `?` interrumpe la función actual y retorna el `Err(...)` inmediatamente.
4. **Paso 4 — Conversión con `map_err`**: `.map_err(|_| String::from("número inválido"))?` unifica errores heterogéneos bajo `Result<T, String>`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`Result<T, E>` con `match` y prevención de `panic!`*
```rust
fn dividir(a: i32, b: i32) -> Result<i32, &'static str> {
    if b == 0 {
        Err("divisor cero")
    } else {
        Ok(a / b)
    }
}

fn main() {
    for (x, y) in [(12, 3), (10, 0)] {
        match dividir(x, y) {
            Ok(res) => println!("{}/{} = {}", x, y, res),
            Err(msg) => println!("Fallo en {}/{}: {}", x, y, msg),
        }
    }
}
```
- `expectedOutput`:
```text
12/3 = 4
Fallo en 10/0: divisor cero
```

2. *Propagación con `?` y unificación de errores mediante `map_err`*
```rust
fn sumar_textos(a: &str, b: &str) -> Result<i32, String> {
    let n1 = a.parse::<i32>().map_err(|_| format!("'{}' no es entero", a))?;
    let n2 = b.parse::<i32>().map_err(|_| format!("'{}' no es entero", b))?;
    Ok(n1 + n2)
}

fn main() {
    println!("{:?}", sumar_textos("15", "27"));
    println!("{:?}", sumar_textos("15", "xyz"));
}
```
- `expectedOutput`:
```text
Ok(42)
Err("'xyz' no es entero")
```

**Ejercicios prácticos**:

1. **`rust-u4-l4-ex1` — Validar edad mínima con `Result`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Construir y devolver `Ok` y `Err` en una función de validación.
   - **Enunciado**: Implementa `validar_edad(edad: i32) -> Result<i32, &'static str>`: si `edad < 0`, devuelve `Err("edad negativa")`; en otro caso, `Ok(edad)`. Imprime los resultados para `21` y `-5` usando `{:?}` en formato `Ok(21) | Err("edad negativa")`.
   - **initialCode**:
```rust
fn validar_edad(edad: i32) -> Result<i32, &'static str> {
    // Devuelve Err o Ok según corresponda
    Ok(edad)
}

fn main() {
    println!("{:?} | {:?}", validar_edad(21), validar_edad(-5));
}
```
   - **expectedOutput**: `Ok(21) | Err("edad negativa")`
   - **Validación**: `mustContain: ["Result<i32, &'static str>", "Err(\"edad negativa\")", "Ok(edad)"]`.
   - **hint**: `if edad < 0 { Err("edad negativa") } else { Ok(edad) }`.

2. **`rust-u4-l4-ex2` — Propagación limpia con `?`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar el operador `?` para encadenar parseo numérico en `Result<i32, std::num::ParseIntError>`.
   - **Enunciado**: Implementa `doble_texto(s: &str) -> Result<i32, std::num::ParseIntError>` usando `let n = s.parse::<i32>()?;` y devolviendo `Ok(n * 2)`. Desde `main`, usa `match` para `"21"` y `"abc"`, imprimiendo:
     `Resultado: 42`
     `Entrada inválida`
   - **initialCode**:
```rust
fn doble_texto(s: &str) -> Result<i32, std::num::ParseIntError> {
    // Parsea con ? y devuelve Ok(n * 2)
    Ok(0)
}

fn main() {
    for entrada in ["21", "abc"] {
        match doble_texto(entrada) {
            Ok(v) => println!("Resultado: {}", v),
            Err(_) => println!("Entrada inválida"),
        }
    }
}
```
   - **expectedOutput**:
```text
Resultado: 42
Entrada inválida
```
   - **Validación**: `mustContain: ["parse::<i32>()?"]`.
   - **hint**: `let n = s.parse::<i32>()?; Ok(n * 2)`.

3. **`rust-u4-l4-ex3` — Reparar error incompatible en `?` con `map_err`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Unificar `ParseIntError` con un error `String` mediante `.map_err(...)` y evitar `.unwrap()`.
   - **Enunciado**: El código siguiente falla al compilar porque `s.parse::<u32>()?` produce `ParseIntError`, no `String`. Añade `.map_err(|_| String::from("puerto no numérico"))?` y verifica que `puerto > 0` (si es `0`, devuelve `Err(String::from("puerto cero no válido"))`). Imprime los resultados para `"8080"`, `"0"` y `"http"`.
   - **initialCode**:
```rust
fn analizar_puerto(s: &str) -> Result<u32, String> {
    let p = s.parse::<u32>()?;
    Ok(p)
}

fn main() {
    for caso in ["8080", "0", "http"] {
        match analizar_puerto(caso) {
            Ok(p) => println!("Puerto {}", p),
            Err(e) => println!("Error: {}", e),
        }
    }
}
```
   - **expectedOutput**:
```text
Puerto 8080
Error: puerto cero no válido
Error: puerto no numérico
```
   - **Validación**: `mustContain: [".map_err(", "puerto cero no válido"]`, `mustNotContain: [".unwrap()"]`.
   - **hint**: Después de `let p = s.parse::<u32>().map_err(|_| String::from("puerto no numérico"))?;`, comprueba `if p == 0 { return Err(String::from("puerto cero no válido")); }`.

4. **`rust-u4-l4-ex4` — Combinar `Option` (`ok_or`) y `Result` en una validación** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Convertir un `Option` a `Result` con `.ok_or(...)` o `match` y combinarlo con `?` en un pequeño parser de `"clave=valor"`.
   - **Enunciado**: Implementa `leer_puerto_config(linea: &str) -> Result<u16, String>` que divida `linea` por `'='` usando `linea.split_once('=').ok_or_else(|| String::from("falta '='"))?`, y luego parsee la parte derecha a `u16` usando `.map_err(|_| String::from("valor no válido"))?`. Pruébala con `"port=443"`, `"sin_igual"` y `"port=abc"` imprimiendo cada línea con `{:?}`.
   - **initialCode**:
```rust
fn leer_puerto_config(linea: &str) -> Result<u16, String> {
    // Divide con split_once('='), convierte Option a Result y parsea u16
    Ok(0)
}

fn main() {
    for linea in ["port=443", "sin_igual", "port=abc"] {
        println!("{:?}", leer_puerto_config(linea));
    }
}
```
   - **expectedOutput**:
```text
Ok(443)
Err("falta '='")
Err("valor no válido")
```
   - **Validación**: `mustContain: ["split_once", ".ok_or", ".map_err", "?"]`.
   - **hint**: `let (_, val) = linea.split_once('=').ok_or_else(|| String::from("falta '='"))?; let num = val.parse::<u16>().map_err(|_| String::from("valor no válido"))?; Ok(num)`.

---

#### Lección U4-L05: Colecciones ordenadas, conjuntos y colas: `BTreeMap`, `HashSet`, `BTreeSet` y `VecDeque`

- **Código**: `U4-L05`
- **Título**: Colecciones ordenadas, conjuntos y colas: `BTreeMap`, `HashSet`, `BTreeSet` y `VecDeque`
- **previousTitles**: `[]` *(lección nueva sobre colecciones ordenadas, conjuntos y colas FIFO)*
- **Duración estimada**: 30 min
- **xpReward**: 35
- **Prerequisito**: `U4-L04`

**Objetivo pedagógico y Contexto práctico**:
Elegir la estructura adecuada dentro de `std::collections` más allá de `Vec` y `HashMap`: `BTreeMap` para diccionarios siempre ordenados por clave, `HashSet` y `BTreeSet` para eliminar duplicados y operar conjuntos (`union`, `intersection`, `difference`), y `VecDeque` para colas FIFO eficientes. En motores de tareas, índices alfabéticos o deduplicación de registros, seleccionar la colección exacta evita ordenamientos innecesarios y copias costosas al frente de un vector.

**Teoría detallada**:
Aunque `Vec` y `HashMap` cubren la mayoría de los casos cotidianos, `std::collections` incluye estructuras especializadas con garantías distintas:

1. **`BTreeMap<K, V>`**: mapa basado en árbol B donde las claves deben implementar `Ord`. A diferencia de `HashMap`, **mantiene todas sus claves ordenadas de forma determinista** en cada inserción, con búsquedas e inserciones en $O(\log n)$ y recorridos ordenados listos para imprimir o consultar rangos (`range`).
2. **`HashSet<T>` y `BTreeSet<T>`**: conjuntos de valores únicos (equivalentes a mapas sin valor). `.insert(x)` devuelve `true` si el elemento era nuevo y `false` si ya existía. Soportan operaciones conjuntistas mediante iteradores perezosos: `.union(&otro)`, `.intersection(&otro)` y `.difference(&otro)`. Como `HashSet` usa hashing aleatorizado, su orden de iteración tampoco es determinista; para imprimir un `HashSet`, recolecta sus elementos en un `BTreeSet` o en un `Vec` y ordénalo con `.sort()`.
3. **`VecDeque<T>`**: búfer circular de doble extremo (*double-ended queue*). Mientras `vec.remove(0)` desplaza todos los elementos en $O(n)$, `VecDeque` inserta y extrae por ambos extremos en $O(1)$ amortizado: `.push_back()` / `.pop_front()` para colas FIFO (*First-In, First-Out*) y `.push_front()` / `.front()` para prioridades urgentes.

**Comparación / Errores comunes**:
- **`HashMap` vs `BTreeMap`**: `HashMap` ofrece $O(1)$ promedio sin orden; `BTreeMap` ofrece $O(\log n)$ con orden determinista garantizado por clave.
- **`Vec` vs `VecDeque`**: usar `Vec::remove(0)` en un bucle de cola degrada el rendimiento a $O(n^2)$; `VecDeque::pop_front()` mantiene cada extracción en $O(1)$.
- **Error común**: imprimir directamente `println!("{:?}", mi_hash_set)` esperando siempre el mismo orden en consola (en su lugar, conviértelo a `BTreeSet` o a un `Vec` ordenado).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Árbol ordenado (`BTreeMap`)**: insertar `"monitor"`, `"cable"`, `"teclado"` coloca `"cable"` primero automáticamente según `Ord`.
2. **Paso 2 — Unicidad en conjuntos (`HashSet` / `BTreeSet`)**: `vistos.insert("api")` devuelve `true` la primera vez y `false` en duplicados.
3. **Paso 3 — Operaciones conjuntistas**: `a.intersection(&b)` produce los elementos compartidos; recolectarlos en `BTreeSet` fija el orden de salida.
4. **Paso 4 — Cola circular (`VecDeque`)**: `push_back` añade al final, `push_front` inserta delante y `pop_front` consume por la cabeza en $O(1)$.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`BTreeMap` ordenado y operaciones conjuntistas deterministas con `HashSet` y `BTreeSet`*
```rust
use std::collections::{BTreeMap, BTreeSet, HashSet};

fn main() {
    let mut precios = BTreeMap::new();
    precios.insert("monitor", 220);
    precios.insert("cable", 12);
    precios.insert("teclado", 45);

    for (producto, precio) in &precios {
        println!("{}: ${}", producto, precio);
    }

    let grupo_a: HashSet<&str> = ["rust", "sql", "c", "rust"].into_iter().collect();
    let grupo_b: HashSet<&str> = ["python", "rust", "sql"].into_iter().collect();

    let comunes: BTreeSet<&&str> = grupo_a.intersection(&grupo_b).collect();
    let todos: BTreeSet<&&str> = grupo_a.union(&grupo_b).collect();
    println!("Comunes: {:?}", comunes);
    println!("Unión: {:?}", todos);
}
```
- `expectedOutput`:
```text
cable: $12
monitor: $220
teclado: $45
Comunes: {"rust", "sql"}
Unión: {"c", "python", "rust", "sql"}
```

2. *Cola FIFO y prioridad frontal en $O(1)$ con `VecDeque`*
```rust
use std::collections::VecDeque;

fn main() {
    let mut cola = VecDeque::new();
    cola.push_back("tarea-1");
    cola.push_back("tarea-2");
    cola.push_back("tarea-3");
    cola.push_front("urgente-0");

    println!("Siguiente: {:?}", cola.front());
    while let Some(tarea) = cola.pop_front() {
        println!("Procesando: {}", tarea);
    }
    println!("Cola vacía: {}", cola.is_empty());
}
```
- `expectedOutput`:
```text
Siguiente: Some("urgente-0")
Procesando: urgente-0
Procesando: tarea-1
Procesando: tarea-2
Procesando: tarea-3
Cola vacía: true
```

**Ejercicios prácticos**:

1. **`rust-u4-l5-ex1` — Boletín ordenado automáticamente con `BTreeMap`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Insertar pares clave-valor en `BTreeMap` y recorrerlos en orden alfabético determinista sin usar `.sort()`.
   - **Enunciado**: Crea un `BTreeMap<&str, u32>`, inserta `("Química", 85)`, `("Arte", 92)` y `("Física", 88)`. Recorre `&notas` con un bucle `for (materia, nota)` e imprime cada línea como `materia: nota`.
   - **initialCode**:
```rust
use std::collections::BTreeMap;

fn main() {
    let mut notas = BTreeMap::new();
    // Inserta Química, Arte y Física e imprime en orden
}
```
   - **expectedOutput**:
```text
Arte: 92
Física: 88
Química: 85
```
   - **Validación**: `mustContain: ["BTreeMap::new()", ".insert("]`, `mustNotContain: [".sort("]`.
   - **hint**: `for (materia, nota) in &notas { println!("{}: {}", materia, nota); }` ya imprime ordenado porque `BTreeMap` ordena las claves al insertarlas.

2. **`rust-u4-l5-ex2` — Deduplicación con `HashSet` y salida ordenada en `BTreeSet`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Eliminar repetidos con `HashSet` y transferir a `BTreeSet` para emitir una salida reproducible.
   - **Enunciado**: Dado `let entradas = ["api", "web", "api", "cli", "web", "db"];`, recopila los valores únicos en un `HashSet<&str>` y pásalos a un `BTreeSet<&str>` llamado `ordenados`. Imprime `Total únicos: 4` seguido de una línea `- etiqueta` por cada elemento en orden alfabético.
   - **initialCode**:
```rust
use std::collections::{BTreeSet, HashSet};

fn main() {
    let entradas = ["api", "web", "api", "cli", "web", "db"];
    // Deduplica con HashSet, ordena en BTreeSet e imprime el reporte
}
```
   - **expectedOutput**:
```text
Total únicos: 4
- api
- cli
- db
- web
```
   - **Validación**: `mustContain: ["HashSet", "BTreeSet", ".len()"]`.
   - **hint**: `let unicos: HashSet<&str> = entradas.into_iter().collect(); let ordenados: BTreeSet<&str> = unicos.into_iter().collect();`.

3. **`rust-u4-l5-ex3` — Depurar `HashSet` no determinista con intersección y diferencia** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir impresiones no deterministas de conjuntos y combinar `.intersection()` con `.difference()`.
   - **Enunciado**: El código siguiente imprime un `HashSet` directamente en orden impredecible. Corrígelo recolectando la intersección en un `Vec<i32>` ordenado con `.sort()` e imprimiéndola como `Comunes: [101, 108]`. Después calcula la diferencia `equipo_a.difference(&equipo_b)` en un `BTreeSet<i32>` e imprime `Solo A: {104}`.
   - **initialCode**:
```rust
use std::collections::{BTreeSet, HashSet};

fn main() {
    let equipo_a: HashSet<i32> = [104, 101, 108].into_iter().collect();
    let equipo_b: HashSet<i32> = [108, 102, 101].into_iter().collect();

    let comunes: HashSet<i32> = equipo_a.intersection(&equipo_b).copied().collect();
    println!("Comunes: {:?}", comunes);
    // Calcula solo_a en un BTreeSet<i32> e imprime Solo A: ...
}
```
   - **expectedOutput**:
```text
Comunes: [101, 108]
Solo A: {104}
```
   - **Validación**: `mustContain: [".intersection(", ".difference(", ".sort()", "BTreeSet"]`.
   - **hint**: Cambia `comunes` a `Vec<i32>`, llama `comunes.sort();`, y usa `let solo_a: BTreeSet<i32> = equipo_a.difference(&equipo_b).copied().collect();`.

4. **`rust-u4-l5-ex4` — Cola de impresión FIFO sin duplicados (`VecDeque` + `HashSet`)** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `HashSet::insert` como filtro de unicidad y `VecDeque` como cola FIFO determinista.
   - **Enunciado**: Dado `let llegadas = ["doc-1", "doc-2", "doc-1", "doc-3", "doc-2"];`, recorre `llegadas` y usa `if vistos.insert(doc)` para encolar con `cola.push_back(doc)` solo la primera aparición de cada documento. Luego procesa toda la cola con `while let Some(doc) = cola.pop_front()` imprimiendo `Imprimiendo: <doc>`.
   - **initialCode**:
```rust
use std::collections::{HashSet, VecDeque};

fn main() {
    let llegadas = ["doc-1", "doc-2", "doc-1", "doc-3", "doc-2"];
    let mut cola = VecDeque::new();
    let mut vistos = HashSet::new();
    // Encola documentos únicos respetando su orden de llegada y procésalos con pop_front()
}
```
   - **expectedOutput**:
```text
Imprimiendo: doc-1
Imprimiendo: doc-2
Imprimiendo: doc-3
```
   - **Validación**: `mustContain: ["vistos.insert(", "push_back(", "pop_front()"]`.
   - **hint**: `vistos.insert(doc)` devuelve `true` únicamente cuando `doc` no estaba en el conjunto todavía.

---

#### Lección U4-L06: Lectura y escritura de archivos con `std::fs` y `BufReader`

- **Código**: `U4-L06`
- **Título**: Lectura y escritura de archivos con `std::fs` y `BufReader`
- **previousTitles**: `[]` *(lección nueva sobre archivos en `workspace` temporal con `std::fs`)*
- **Duración estimada**: 35 min
- **xpReward**: 40
- **Prerequisito**: `U4-L05`

**Objetivo pedagógico y Contexto práctico**:
Leer y escribir archivos de texto usando `std::fs`, `std::io::BufReader`, `BufWriter` y `OpenOptions`, propagando `std::io::Error` de manera segura mediante `Result<T, io::Error>` y el operador `?` vistos en `U4-L04`. En utilidades de consola, procesamiento de bitácoras y carga de configuraciones locales, combinar buffers y manejo explícito de errores evita cargar archivos enormes en memoria y previene fallos silenciosos.

**Teoría detallada**:
La biblioteca estándar ofrece dos niveles complementarios de acceso a archivos dentro del `workspace` local (usando siempre rutas relativas como `"notas.txt"`):

1. **Lectura y escritura directa para archivos pequeños (`std::fs`)**:
   - `fs::write("ruta.txt", contenido)?`: crea el archivo (o sobrescribe su contenido si ya existía) y escribe todos los bytes de una vez.
   - `fs::read_to_string("ruta.txt")?`: lee todo el archivo como UTF-8 válido y devuelve `io::Result<String>` (alias de `Result<String, std::io::Error>`).
2. **Lectura y escritura con búfer línea a línea (`BufReader` y `BufWriter`)**:
   - `File::open("ruta.txt")?` abre para lectura y `File::create("ruta.txt")?` crea/trunca para escritura.
   - Envolver el `File` en `BufReader::new(archivo)` permite iterar línea por línea sin almacenar todo el archivo en un único `String` gracias al trait `std::io::BufRead` (`lector.lines()`). Cada iteración produce `io::Result<String>`, por lo que se combina de forma natural con `?`.
   - `BufWriter::new(archivo)` agrupa múltiples `writeln!(escritor, ...)` en memoria antes de escribir en disco, reduciendo llamadas al sistema. Conviene invocar `escritor.flush()?` (o cerrar su ámbito) antes de reabrir el archivo para leerlo.
3. **Opciones finas con `OpenOptions`**: permite abrir en modo añadido (`OpenOptions::new().append(true).open(ruta)?`) o crear solo si no existe, y `err.kind() == std::io::ErrorKind::NotFound` distingue un archivo ausente de otros errores de permisos o disco.

**Comparación / Errores comunes**:
- **`fs::read_to_string` vs `BufReader::lines()`**: `read_to_string` es conciso para archivos pequeños que caben enteros en RAM; `BufReader::lines()` procesa línea a línea de forma escalable.
- **Error común**: escribir con `BufWriter` e inmediatamente abrir el archivo para leer antes de que `BufWriter` haga `flush()` o salga de ámbito (la lectura vería datos incompletos en el búfer).
- **Error común**: usar `.unwrap()` al abrir un archivo cuya existencia no está garantizada en lugar de comprobar `ErrorKind::NotFound` o propagar con `?`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Escritura atómica simple**: `fs::write("notas.txt", "...")?` crea o reemplaza el archivo completo devolviendo `io::Result<()>`.
2. **Paso 2 — Búfer de escritura (`BufWriter`)**: `writeln!(w, ...)` acumula líneas en memoria y `w.flush()?` las vacía al archivo.
3. **Paso 3 — Lectura en streaming (`BufReader`)**: `BufReader::new(f).lines()` entrega un `io::Result<String>` por cada línea sin cargar todo el archivo.
4. **Paso 4 — Control de errores de E/S**: `?` propaga `io::Error` y `match e.kind()` recupera casos esperables como `ErrorKind::NotFound`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Escritura y lectura rápida con `std::fs::write`, `read_to_string` y `?`*
```rust
use std::fs;
use std::io;

fn guardar_y_leer(ruta: &str, contenido: &str) -> io::Result<String> {
    fs::write(ruta, contenido)?;
    let texto = fs::read_to_string(ruta)?;
    Ok(texto)
}

fn main() {
    match guardar_y_leer("notas_ej1.txt", "línea 1\nlínea 2") {
        Ok(leido) => {
            println!("Archivo leído ({} bytes):", leido.len());
            println!("{}", leido);
        }
        Err(e) => println!("Error de E/S: {}", e),
    }
}
```
- `expectedOutput`:
```text
Archivo leído (17 bytes):
línea 1
línea 2
```

2. *`BufWriter`, `OpenOptions` (`append`) y lectura línea a línea con `BufReader`*
```rust
use std::fs::{File, OpenOptions};
use std::io::{self, BufRead, BufReader, BufWriter, Write};

fn procesar_bitacora(ruta: &str) -> io::Result<()> {
    {
        let archivo = File::create(ruta)?;
        let mut escritor = BufWriter::new(archivo);
        writeln!(escritor, "inicio")?;
        writeln!(escritor, "carga_ok")?;
        escritor.flush()?;
    }

    {
        let mut archivo_append = OpenOptions::new().append(true).open(ruta)?;
        writeln!(archivo_append, "cierre")?;
    }

    let lector = BufReader::new(File::open(ruta)?);
    for (idx, linea) in lector.lines().enumerate() {
        let texto = linea?;
        println!("{}: {}", idx + 1, texto);
    }
    Ok(())
}

fn main() {
    if let Err(e) = procesar_bitacora("bitacora_ej2.log") {
        println!("Error: {}", e);
    }
}
```
- `expectedOutput`:
```text
1: inicio
2: carga_ok
3: cierre
```

**Ejercicios prácticos**:

1. **`rust-u4-l6-ex1` — Guardar y leer un archivo con `std::fs` y `?`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `fs::write` y `fs::read_to_string` propagando `io::Result<String>` con `?`.
   - **Enunciado**: Completa `copiar_saludo() -> io::Result<String>` para que escriba `"Hola desde std::fs"` en `"saludo_ex1.txt"` mediante `fs::write`, luego lea ese archivo con `fs::read_to_string` y devuelva `Ok(contenido)`. En `main`, imprime `Contenido: Hola desde std::fs`.
   - **initialCode**:
```rust
use std::fs;
use std::io;

fn copiar_saludo() -> io::Result<String> {
    // Escribe en "saludo_ex1.txt", lee el contenido con ? y devuélvelo
    Ok(String::new())
}

fn main() {
    match copiar_saludo() {
        Ok(txt) => println!("Contenido: {}", txt),
        Err(e) => println!("Error: {}", e),
    }
}
```
   - **expectedOutput**: `Contenido: Hola desde std::fs`
   - **Validación**: `mustContain: ["fs::write(", "fs::read_to_string(", "?"]`.
   - **hint**: `fs::write("saludo_ex1.txt", "Hola desde std::fs")?; let contenido = fs::read_to_string("saludo_ex1.txt")?; Ok(contenido)`.

2. **`rust-u4-l6-ex2` — Escribir con `BufWriter` y contar líneas con `BufReader`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar `File::create` + `BufWriter` (`writeln!`, `flush`) y `BufReader::lines()`.
   - **Enunciado**: Completa `escribir_y_contar(ruta: &str) -> io::Result<usize>`: abre `File::create(ruta)?` con `BufWriter`, escribe las líneas `"compilar"`, `"probar"` y `"desplegar"`, llama a `w.flush()?`, y luego lee el archivo con `BufReader::new(File::open(ruta)?).lines()` imprimiendo `Tarea: <linea>` por cada una y devolviendo el total de líneas (`3`).
   - **initialCode**:
```rust
use std::fs::File;
use std::io::{self, BufRead, BufReader, BufWriter, Write};

fn escribir_y_contar(ruta: &str) -> io::Result<usize> {
    // Escribe 3 líneas con BufWriter, haz flush y léelas con BufReader::lines()
    Ok(0)
}

fn main() {
    match escribir_y_contar("tareas_ex2.txt") {
        Ok(n) => println!("Total líneas: {}", n),
        Err(e) => println!("Error: {}", e),
    }
}
```
   - **expectedOutput**:
```text
Tarea: compilar
Tarea: probar
Tarea: desplegar
Total líneas: 3
```
   - **Validación**: `mustContain: ["BufWriter::new(", "BufReader::new(", ".lines()", ".flush()?"]`.
   - **hint**: Encierra el `BufWriter` en un bloque `{ ... }` o asegúrate de llamar `w.flush()?` antes de abrir el archivo con `File::open(ruta)?`.

3. **`rust-u4-l6-ex3` — Recuperar `ErrorKind::NotFound` sin `panic!` y añadir línea con `OpenOptions`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Distinguir `io::ErrorKind::NotFound` en lugar de usar `.unwrap()`, y anexar texto con `OpenOptions`.
   - **Enunciado**: En el código siguiente, `leer_o_defecto` hace `panic!` si el archivo `"no_existe_ex3.txt"` no existe porque usa `.unwrap()`. Reemplázalo con un `match` sobre `fs::read_to_string(ruta)` que devuelva `Ok(String::from("sin datos"))` cuando `e.kind() == ErrorKind::NotFound`. Además, usa `OpenOptions::new().append(true).open("eventos_ex3.txt")?` para añadir la línea `"dos"` después de `"uno\n"`.
   - **initialCode**:
```rust
use std::fs::{self, OpenOptions};
use std::io::{self, ErrorKind, Write};

fn leer_o_defecto(ruta: &str) -> io::Result<String> {
    Ok(fs::read_to_string(ruta).unwrap())
}

fn main() -> io::Result<()> {
    println!("Ausente: {}", leer_o_defecto("no_existe_ex3.txt")?);

    fs::write("eventos_ex3.txt", "uno\n")?;
    // Abre "eventos_ex3.txt" en modo append y escribe "dos" con writeln!

    let final_txt = fs::read_to_string("eventos_ex3.txt")?;
    print!("Archivo:\n{}", final_txt);
    Ok(())
}
```
   - **expectedOutput**:
```text
Ausente: sin datos
Archivo:
uno
dos
```
   - **Validación**: `mustContain: ["ErrorKind::NotFound", "OpenOptions::new()", ".append(true)"], mustNotContain: [".unwrap()"]`.
   - **hint**: En `match fs::read_to_string(ruta)`, usa el brazo `Err(e) if e.kind() == ErrorKind::NotFound => Ok(String::from("sin datos"))`.

4. **`rust-u4-l6-ex4` — Sumar métricas desde archivo filtrando comentarios y líneas vacías** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `BufReader::lines()`, filtrado de texto y unificación de errores (`io::Error` y `ParseIntError`) en `Result<u32, String>`.
   - **Enunciado**: Implementa `sumar_metricas(ruta: &str) -> Result<u32, String>`: abre `ruta` con `File::open` y `BufReader`, recorre `.lines()`, recorta espacios con `.trim()`, ignora líneas vacías o que comiencen con `'#'`, parsea cada número a `u32` (convirtiendo errores con `.map_err(...)`) y devuelve la suma total. En `main`, el archivo `"metricas_ex4.txt"` contiene `"# métricas\n10\n\n25\n15\n"` e imprime `Suma válida: 50`.
   - **initialCode**:
```rust
use std::fs::{self, File};
use std::io::{BufRead, BufReader};

fn sumar_metricas(ruta: &str) -> Result<u32, String> {
    // Lee línea a línea con BufReader, ignora vacías o '#', parsea u32 y suma
    Ok(0)
}

fn main() {
    let contenido = "# métricas\n10\n\n25\n15\n";
    fs::write("metricas_ex4.txt", contenido).unwrap();
    match sumar_metricas("metricas_ex4.txt") {
        Ok(total) => println!("Suma válida: {}", total),
        Err(e) => println!("Error: {}", e),
    }
}
```
   - **expectedOutput**: `Suma válida: 50`
   - **Validación**: `mustContain: ["BufReader::new(", ".lines()", "starts_with('#')", ".map_err("]`.
   - **hint**: Usa `let limpia = l.trim(); if limpia.is_empty() || limpia.starts_with('#') { continue; }` y `limpia.parse::<u32>().map_err(|_| ...)?`.

---

#### Examen de la Unidad 4: Colecciones estándar y errores recuperables

- **ID del examen**: `rust-u4-exam`
- **Prerequisito**: `U4-L06`
- **Título**: Examen de la Unidad 4: Colecciones y errores (`colecciones-y-errores`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 5 (`genericos-traits-y-modulos`)

##### Parte 1 — Teoría

1. **`rust-u4-q1`** *(Tema: `Vec<T>` y acceso seguro)*
   - **Enunciado**: ¿Qué diferencia existe entre `datos[10]` y `datos.get(10)` cuando `datos` es un `Vec<i32>` de 3 elementos?
   - **Opciones**:
     - `A`: `datos[10]` provoca `panic` en ejecución; `datos.get(10)` devuelve `None` de tipo `Option<&i32>`.
     - `B`: `datos[10]` devuelve `0` y `datos.get(10)` falla al compilar.
     - `C`: Ambos devuelven `Option<&i32>`.
     - `D`: `datos.get(10)` agrega ceros hasta llegar al índice 10.
   - **Respuesta correcta**: `A`
   - **Explicación**: La indexación directa `[]` aborta con `panic` ante índices inválidos, mientras que `.get()` retorna `Option<&T>` para manejar límites de forma segura.

2. **`rust-u4-q2`** *(Tema: `String` y UTF-8)*
   - **Enunciado**: ¿Por qué Rust no permite hacer `s[0]` sobre una `String`?
   - **Opciones**:
     - `A`: Porque `String` es siempre inmutable.
     - `B`: Porque en UTF-8 los caracteres tienen ancho variable (1 a 4 bytes) y un índice de byte podría caer en medio de un carácter.
     - `C`: Porque `String` vive en el stack y no tiene índices.
     - `D`: Porque `String` solo almacena caracteres ASCII.
   - **Respuesta correcta**: `B`
   - **Explicación**: Indexar por byte en tiempo constante no corresponde al n-ésimo carácter Unicode; por eso Rust ofrece `.chars()` y `.bytes()`.

3. **`rust-u4-q3`** *(Tema: `HashMap` y determinismo)*
   - **Enunciado**: Si necesitas imprimir todas las claves y valores de un `HashMap` siempre en el mismo orden, ¿qué debes hacer?
   - **Opciones**:
     - `A`: Iterar directamente `for (k, v) in &mapa` porque respeta el orden de inserción.
     - `B`: Declarar el `HashMap` con `let mut`.
     - `C`: Recolectar las claves en un `Vec`, ordenarlas con `.sort()` e iterar sobre ese vector ordenado.
     - `D`: Usar `.entry()` en lugar de `.insert()`.
   - **Respuesta correcta**: `C`
   - **Explicación**: `HashMap` no garantiza orden alguno debido a su función hash aleatorizada; ordenar las claves antes de imprimir garantiza salidas deterministas.

4. **`rust-u4-q4`** *(Tema: `entry().or_insert()`)*
   - **Enunciado**: ¿Qué devuelve la expresión `mapa.entry("clicks").or_insert(0)`?
   - **Opciones**:
     - `A`: Una copia `i32` del valor actual.
     - `B`: `Option<&i32>`.
     - `C`: Un `Result<(), &str>`.
     - `D`: Una referencia mutable `&mut V` al valor asociado a `"clicks"`, insertando `0` solo si no existía.
   - **Respuesta correcta**: `D`
   - **Explicación**: Al devolver `&mut V`, permite actualizar el valor inmediatamente con `*mapa.entry("clicks").or_insert(0) += 1;`.

5. **`rust-u4-q5`** *(Tema: Operador `?` y `map_err`)*
   - **Enunciado**: ¿Cuándo necesitas combinar `.map_err(...)` con el operador `?`?
   - **Opciones**:
     - `A`: Cuando el tipo de error devuelto por la expresión no coincide con el tipo `E` declarado en `Result<T, E>` de la función actual.
     - `B`: Cuando quieres convertir un `Result` en un `panic!`.
     - `C`: Siempre que la expresión devuelva `Ok`.
     - `D`: Cuando usas `println!` dentro de `main`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `map_err` transforma el valor de `Err(E1)` en `Err(E2)` para que `?` pueda retornarlo según la firma de la función.

6. **`rust-u4-q6`** *(Tema: `BTreeMap`, `HashSet` y `VecDeque`)*
   - **Enunciado**: ¿Cuál es la ventaja principal de elegir `VecDeque<T>` en lugar de `Vec<T>` cuando implementas una cola FIFO que extrae elementos por el inicio?
   - **Opciones**:
     - `A`: `VecDeque` ordena alfabéticamente todos sus elementos automáticamente.
     - `B`: `VecDeque::pop_front()` extrae el primer elemento en tiempo $O(1)$ amortizado sin desplazar el resto en memoria, mientras `Vec::remove(0)` cuesta $O(n)$.
     - `C`: `VecDeque` elimina elementos duplicados automáticamente como un `HashSet`.
     - `D`: `VecDeque` permite almacenar claves y valores como un `BTreeMap`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `VecDeque` utiliza un búfer circular de doble extremo, evitando mover en memoria todos los elementos restantes al retirar de la cabeza.

7. **`rust-u4-q7`** *(Tema: `std::fs` y `BufReader`)*
   - **Enunciado**: ¿Por qué suele preferirse `BufReader::new(file).lines()` frente a `fs::read_to_string()` cuando procesas archivos de registro grandes?
   - **Opciones**:
     - `A`: Porque `fs::read_to_string()` no devuelve `Result`.
     - `B`: Porque `BufReader` ignora automáticamente los errores de E/S sin usar `?`.
     - `C`: Porque `BufReader` lee en fragmentos amortiguados y entrega una línea por vez sin cargar todo el archivo simultáneamente en memoria.
     - `D`: Porque `BufReader` crea el archivo si no existe.
   - **Respuesta correcta**: `C`
   - **Explicación**: `BufReader` reduce llamadas al sistema mediante un búfer interno y permite iterar línea por línea con bajo consumo de RAM.

##### Parte 2 — Práctica

1. **`rust-u4-p1` — Analizador de líneas clave-valor con `HashMap` y `Result`**
   - **Habilidad evaluada**: Combinar `Vec`, `String`/`&str`, `HashMap` ordenado y `Result<T, String>` con `?`.
   - **Enunciado**: Implementa `contar_etiquetas(entradas: &[&str]) -> Result<Vec<(String, u32)>, String>`: cada cadena debe tener formato `"area:cantidad"`; divídela con `split_once(':')` (si falta `':'`, devuelve `Err(String::from("formato inválido"))`) y parsea `cantidad` como `u32` (si falla, `Err(String::from("cantidad inválida"))`). Acumula en un `HashMap<String, u32>`, ordena las claves alfabéticamente y devuelve el `Vec<(String, u32)>`. En `main`, prueba `&["web:2", "api:3", "web:4"]` e imprime `[("api", 3), ("web", 6)]`, y luego prueba `&["mal"]` imprimiendo `Err("formato inválido")`.
   - **initialCode**:
```rust
use std::collections::HashMap;

fn contar_etiquetas(entradas: &[&str]) -> Result<Vec<(String, u32)>, String> {
    // Parsea entradas, acumula en HashMap y devuelve pares ordenados por clave
    Ok(Vec::new())
}

fn main() {
    println!("{:?}", contar_etiquetas(&["web:2", "api:3", "web:4"]).unwrap());
    println!("{:?}", contar_etiquetas(&["mal"]));
}
```
   - **expectedOutput**:
```text
[("api", 3), ("web", 6)]
Err("formato inválido")
```
   - **Validación**: `mustContain: ["HashMap", ".entry(", ".sort()", "split_once(':')"]`.
   - **hint**: Usa `claves.sort()` sobre `let mut claves: Vec<String> = mapa.keys().cloned().collect();` y construye el `Vec<(String, u32)>` final.

2. **`rust-u4-p2` — Normalizador de nombres UTF-8**
   - **Habilidad evaluada**: Trabajar con `Vec<String>`, `.chars().count()` y `Option`/`Result` sin `panic!`.
   - **Enunciado**: Implementa `filtrar_cortos(palabras: &[&str], max_chars: usize) -> Vec<String>` que conserve las palabras con `.chars().count() <= max_chars` convertidas a `String`. En `main`, filtra `&["árbol", "programación", "café", "ñu"]` con `max_chars = 5` e imprime `["árbol", "café", "ñu"]`.
   - **initialCode**:
```rust
fn filtrar_cortos(palabras: &[&str], max_chars: usize) -> Vec<String> {
    // Filtra por cantidad de caracteres UTF-8 y devuelve Vec<String>
    Vec::new()
}

fn main() {
    let lista = ["árbol", "programación", "café", "ñu"];
    println!("{:?}", filtrar_cortos(&lista, 5));
}
```
   - **expectedOutput**: `["árbol", "café", "ñu"]`
   - **Validación**: `mustContain: [".chars().count()", "String::from"]`.
   - **hint**: `for &p in palabras { if p.chars().count() <= max_chars { res.push(String::from(p)); } }`.

3. **`rust-u4-p3` — Cola FIFO deduplicada desde archivo con `BufReader`, `VecDeque` y `BTreeSet`**
   - **Habilidad evaluada**: Integrar lectura de archivo línea por línea (`std::fs` + `BufReader`), control de errores con `Result`, deduplicación con `BTreeSet` y consumo FIFO con `VecDeque`.
   - **Enunciado**: Implementa `procesar_archivo_cola(ruta: &str) -> Result<(Vec<String>, BTreeSet<String>), String>`: abre `ruta` con `File::open` y `BufReader`, lee línea a línea, recorta espacios con `.trim()` e ignora líneas vacías. Si `unicos.insert(limpia.to_string())` es `true`, encola en `VecDeque` con `push_back`. Luego vacía la cola con `pop_front` hacia `orden_atencion` y devuelve `(orden_atencion, unicos)`. En `main`, escribe `"job-b\njob-a\njob-b\n\njob-c\n"` en `"cola_exam_u4.txt"` y muestra ambas colecciones.
   - **initialCode**:
```rust
use std::collections::{BTreeSet, VecDeque};
use std::fs::{self, File};
use std::io::{BufRead, BufReader};

fn procesar_archivo_cola(ruta: &str) -> Result<(Vec<String>, BTreeSet<String>), String> {
    // Lee ruta con BufReader, deduplica con BTreeSet, encola en VecDeque y procesa FIFO
    Ok((Vec::new(), BTreeSet::new()))
}

fn main() {
    fs::write("cola_exam_u4.txt", "job-b\njob-a\njob-b\n\njob-c\n").unwrap();
    let (atendidos, unicos) = procesar_archivo_cola("cola_exam_u4.txt").unwrap();
    println!("FIFO: {:?}", atendidos);
    println!("Ordenados: {:?}", unicos);
}
```
   - **expectedOutput**:
```text
FIFO: ["job-b", "job-a", "job-c"]
Ordenados: {"job-a", "job-b", "job-c"}
```
   - **Validación**: `mustContain: ["BufReader::new(", "VecDeque::new()", "BTreeSet::new()", "pop_front()"]`.
   - **hint**: Cada línea devuelta por `lector.lines()` se mapea con `.map_err(|e| format!("Lectura: {}", e))?`; usa `if unicos.insert(limpia.to_string())` para preservar el orden de primera aparición en la cola.

---

### Unidad 5: Genéricos, traits, lifetimes y módulos (`genericos-traits-y-modulos`)

#### Lección U5-L01: Tipos genéricos

- **Código**: `U5-L01`
- **Título**: Tipos genéricos
- **previousTitles**: `["Crear funciones genéricas", "Rust: genéricos avanzados"]`
- **Duración estimada**: 25 min
- **xpReward**: 30
- **Prerequisito**: Examen de la Unidad 4

**Objetivo pedagógico y Contexto práctico**:
Parametrizar funciones, structs, enums y bloques `impl` con tipos genéricos (`<T>`, `<T, U>`) comprendiendo la monomorfización en compilación (*zero-cost abstraction*). En contenedores, respuestas de API o algoritmos reutilizables, los genéricos eliminan código duplicado sin penalización en tiempo de ejecución.

**Teoría detallada**:
Un **parámetro de tipo genérico** (`<T>`) actúa como un marcador para cualquier tipo concreto elegido al usar la función o estructura. Por ejemplo:
- En funciones: `fn primero<T>(lista: &[T]) -> Option<&T>` funciona igual para `&[i32]`, `&[&str]` o `&[Punto]`.
- En structs y enums: `struct Caja<T> { valor: T }` o `struct Par<T, U> { primero: T, segundo: U }`, y enums como los ya conocidos `Option<T>` y `Result<T, E>`.
- En métodos: `impl<T> Caja<T> { fn obtener(&self) -> &T { &self.valor } }` define métodos para cualquier `T`, mientras que `impl Caja<f64>` define métodos exclusivos cuando `T` es `f64`.

A diferencia de lenguajes con *boxing* automático o *type erasure*, Rust aplica **monomorfización**: durante la compilación genera una versión especializada para cada tipo concreto usado (`Caja<i32>`, `Caja<String>`), por lo que la abstracción genérica resulta tan rápida como escribir cada versión a mano. Cuando necesites usar operadores o capacidades sobre `T` (como `>` o `{:?}`), deberás declararlo explícitamente con límites (*bounds*) como `<T: PartialOrd>`.

**Comparación / Errores comunes**:
- **Genéricos en Rust vs `Object`/`any`**: en Rust no hay pérdida de tipo ni sobrecarga de memoria en tiempo de ejecución gracias a la monomorfización.
- **Error común**: olvidar `<T>` inmediatamente después de `impl` en `impl<T> MiTipo<T>` (sin el primer `<T>`, Rust busca un tipo concreto llamado `T`).
- **Error común**: intentar comparar `a > b` o imprimir `{}` sobre un `<T>` sin restricción (`T: PartialOrd` o `T: Display`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Plantilla genérica**: `struct Envoltorio<T> { dato: T }` define un molde único sin decidir aún el tipo.
2. **Paso 2 — Instanciación concreta**: `Envoltorio { dato: 42 }` fija `T = i32`; `Envoltorio { dato: "ok" }` fija `T = &str`.
3. **Paso 3 — Monomorfización**: `rustc` genera internamente código especializado para `i32` y `&str`, sin indirección en el heap.
4. **Paso 4 — Restricción mínima**: agregar `T: PartialOrd` habilita `>` en `mayor<T: PartialOrd>(a: T, b: T) -> T`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Struct genérica con `impl<T>` e `impl` especializado*
```rust
struct Contenedor<T> {
    valor: T,
}

impl<T> Contenedor<T> {
    fn new(valor: T) -> Self {
        Self { valor }
    }

    fn ver(&self) -> &T {
        &self.valor
    }
}

impl Contenedor<i32> {
    fn es_positivo(&self) -> bool {
        self.valor > 0
    }
}

fn main() {
    let entero = Contenedor::new(15);
    let texto = Contenedor::new("Rust");
    println!("{} (positivo={}) | {}", entero.ver(), entero.es_positivo(), texto.ver());
}
```
- `expectedOutput`:
```text
15 (positivo=true) | Rust
```

2. *Función genérica con múltiples tipos `<T, U>` y mezcla en métodos*
```rust
#[derive(Debug)]
struct Par<T, U> {
    clave: T,
    valor: U,
}

impl<T, U> Par<T, U> {
    fn intercambiar<V, W>(self, otro: Par<V, W>) -> Par<T, W> {
        Par { clave: self.clave, valor: otro.valor }
    }
}

fn main() {
    let p1 = Par { clave: "id", valor: 10 };
    let p2 = Par { clave: 99, valor: true };
    let combinado = p1.intercambiar(p2);
    println!("{:?}", combinado);
}
```
- `expectedOutput`:
```text
Par { clave: "id", valor: true }
```

**Ejercicios prácticos**:

1. **`rust-u5-l1-ex1` — Función genérica `ultimo` sobre slices** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir una función genérica `<T>` que opere sobre `&[T]` y devuelva `Option<&T>`.
   - **Enunciado**: Implementa `ultimo<T>(items: &[T]) -> Option<&T>` usando `items.last()`. En `main`, pruébala con `[10, 20, 30]` y con `["uno", "dos"]`, imprimiendo `Some(30) | Some("dos")`.
   - **initialCode**:
```rust
fn ultimo<T>(items: &[T]) -> Option<&T> {
    // Devuelve una referencia al último elemento
    None
}

fn main() {
    let nums = [10, 20, 30];
    let palabras = ["uno", "dos"];
    println!("{:?} | {:?}", ultimo(&nums), ultimo(&palabras));
}
```
   - **expectedOutput**: `Some(30) | Some("dos")`
   - **Validación**: `mustContain: ["fn ultimo<T>(items: &[T]) -> Option<&T>"]`.
   - **hint**: `items.last()` ya devuelve `Option<&T>`.

2. **`rust-u5-l1-ex2` — Enum genérico `Respuesta<T>`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Definir un `enum` genérico y procesarlo con `match`.
   - **Enunciado**: Define `enum Estado<T> { Listo(T), Pendiente }` e implementa un método `impl<T> Estado<T>` llamado `esta_listo(&self) -> bool`. Crea `Estado::Listo(200)` y `let espera: Estado<i32> = Estado::Pendiente;` en `main`, e imprime `true | false`.
   - **initialCode**:
```rust
// Define enum Estado<T> e impl<T> Estado<T>

fn main() {
    let ok = Estado::Listo(200);
    let espera: Estado<i32> = Estado::Pendiente;
    println!("{} | {}", ok.esta_listo(), espera.esta_listo());
}
```
   - **expectedOutput**: `true | false`
   - **Validación**: `mustContain: ["enum Estado<T>", "impl<T> Estado<T>"]`.
   - **hint**: `match self { Estado::Listo(_) => true, Estado::Pendiente => false }`.

3. **`rust-u5-l1-ex3` — Reparar `impl<T>` y bound `PartialOrd`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir el encabezado `impl<T>` faltante y añadir el bound mínimo para comparar valores genéricos.
   - **Enunciado**: El código siguiente falla por dos motivos: `impl Caja<T>` omite `<T>` tras `impl`, y `mayor` intenta comparar `a > b` sin declarar `PartialOrd`. Corrígelo para imprimir `Mayor: 24 | Caja: Rust`.
   - **initialCode**:
```rust
struct Caja<T> {
    dato: T,
}

impl Caja<T> {
    fn abrir(&self) -> &T {
        &self.dato
    }
}

fn mayor<T>(a: T, b: T) -> T {
    if a > b { a } else { b }
}

fn main() {
    let c = Caja { dato: "Rust" };
    println!("Mayor: {} | Caja: {}", mayor(18, 24), c.abrir());
}
```
   - **expectedOutput**: `Mayor: 24 | Caja: Rust`
   - **Validación**: `mustContain: ["impl<T> Caja<T>", "T: PartialOrd"]`.
   - **hint**: Cambia `impl Caja<T>` a `impl<T> Caja<T>` y `fn mayor<T>` a `fn mayor<T: PartialOrd>`.

4. **`rust-u5-l1-ex4` — Par genérico con intercambio y especialización** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar struct genérica de dos parámetros `<A, B>` con un método genérico y un método especializado para `<i32, i32>`.
   - **Enunciado**: Define `#[derive(Debug)] struct Par<A, B> { x: A, y: B }`. En `impl<A, B> Par<A, B>`, añade `fn invertir(self) -> Par<B, A>` que devuelva `Par { x: self.y, y: self.x }`. En `impl Par<i32, i32>`, añade `fn suma(&self) -> i32`. En `main`, muestra la suma de `Par { x: 4, y: 9 }` y el resultado de invertir `Par { x: "A", y: 1 }` como `Suma: 13 | Invertido: Par { x: 1, y: "A" }`.
   - **initialCode**:
```rust
// Define Par<A, B>, impl<A, B> con invertir e impl Par<i32, i32> con suma

fn main() {
    let nums = Par { x: 4, y: 9 };
    let mix = Par { x: "A", y: 1 };
    println!("Suma: {} | Invertido: {:?}", nums.suma(), mix.invertir());
}
```
   - **expectedOutput**: `Suma: 13 | Invertido: Par { x: 1, y: "A" }`
   - **Validación**: `mustContain: ["impl<A, B> Par<A, B>", "impl Par<i32, i32>", "fn invertir(self) -> Par<B, A>"]`.
   - **hint**: En `impl Par<i32, i32>` no pongas `<i32, i32>` después de `impl` porque ya son tipos concretos.

---

#### Lección U5-L02: Traits: comportamiento compartido

- **Código**: `U5-L02`
- **Título**: Traits: comportamiento compartido
- **previousTitles**: `["Compartir comportamiento con traits", "Nodo STRUCTS-15: Asimilación", "Usar un trait como tipo de retorno", "MISIÓN 5: Brecha del Centinela", "Implementar un trait para un tipo propio", "Rust: traits personalizados", "Expresar restricciones con where", "Rust: límites where"]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U5-L01`

**Objetivo pedagógico y Contexto práctico**:
Definir contratos de comportamiento compartido mediante `trait` e implementarlos con `impl Trait for Tipo`, aprovechando métodos por defecto, parámetros `impl Trait`, *trait bounds* (`T: Trait`) y cláusulas `where`. Los traits son el equivalente idiomático a las interfaces en Rust y sustentan todo el ecosistema estándar (`Display`, `Debug`, `Clone`, `Iterator`).

**Teoría detallada**:
Un **`trait`** especifica un conjunto de métodos que cualquier tipo puede implementar para declarar una capacidad común. Por ejemplo:
```rust
trait Resumible {
    fn titulo(&self) -> &str;
    fn resumen(&self) -> String {
        format!("[Resumen] {}", self.titulo())
    }
}
```
Observa que `resumen` tiene una **implementación por defecto** que puede reutilizarse tal cual o sobrescribirse en `impl Resumible for Articulo { ... }`.

Para escribir funciones genéricas que acepten cualquier tipo que cumpla un trait existen tres sintaxis equivalentes en potencia:
1. **`impl Trait` en parámetro**: `fn imprimir(item: &impl Resumible)` (concisa para un solo parámetro).
2. **Trait bound en genérico**: `fn imprimir<T: Resumible>(item: &T)` (útil cuando varios parámetros deben compartir el mismo tipo `T` o combinar bounds con `+`, como `T: Resumible + Debug`).
3. **Cláusula `where`**: `fn comparar<T, U>(a: &T, b: &U) where T: Resumible + Clone, U: Display` (mantiene limpia la firma cuando hay múltiples restricciones).

También puedes devolver `-> impl Trait` cuando la función retorna un único tipo concreto que implementa el trait sin exponer su tipo exacto en la firma. Regla clave de coherencia (*orphan rule*): puedes implementar un trait para un tipo si al menos uno de los dos (el trait o el tipo) pertenece a tu propio código.

**Comparación / Errores comunes**:
- **`impl Trait` vs `T: Trait`**: `fn f(a: &impl T, b: &impl T)` permite que `a` y `b` tengan tipos concretos distintos; `fn f<T: Trait>(a: &T, b: &T)` exige que ambos sean exactamente del mismo tipo `T`.
- **Error común**: olvidar incluir el método requerido dentro de `impl MiTrait for MiTipo` o cambiar su firma respecto al trait.
- **Error común**: devolver dos tipos concretos distintos desde un `if/else` en una función declarada como `-> impl MiTrait` (solo puede retornar un único tipo concreto).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Contrato `trait`**: `trait Etiqueta { fn etiqueta(&self) -> String; }` declara qué debe saber hacer un tipo.
2. **Paso 2 — Implementaciones locales**: `Usuario` y `Curso` implementan `Etiqueta` cada uno con sus propios campos.
3. **Paso 3 — Función polimórfica**: `fn mostrar<T: Etiqueta>(x: &T)` o `where T: Etiqueta` acepta ambos tipos sin duplicar código.
4. **Paso 4 — Retorno `-> impl Etiqueta`**: oculta el tipo concreto al llamador y permite despacho estático sin costo.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Trait con método por defecto e implementación en dos structs distintas*
```rust
trait Describible {
    fn clave(&self) -> &str;
    fn describir(&self) -> String {
        format!("Elemento: {}", self.clave())
    }
}

struct Curso {
    nombre: String,
}

struct Herramienta {
    nombre: String,
    version: u8,
}

impl Describible for Curso {
    fn clave(&self) -> &str {
        &self.nombre
    }
}

impl Describible for Herramienta {
    fn clave(&self) -> &str {
        &self.nombre
    }
    fn describir(&self) -> String {
        format!("{} v{}", self.nombre, self.version)
    }
}

fn anunciar(item: &impl Describible) {
    println!("{}", item.describir());
}

fn main() {
    let c = Curso { nombre: String::from("Rust") };
    let h = Herramienta { nombre: String::from("rustc"), version: 1 };
    anunciar(&c);
    anunciar(&h);
}
```
- `expectedOutput`:
```text
Elemento: Rust
rustc v1
```

2. *Bounds múltiples con `where` y retorno `-> impl Trait`*
```rust
use std::fmt::Display;

trait Medible {
    fn puntaje(&self) -> u32;
}

struct Modulo {
    nombre: &'static str,
    xp: u32,
}

impl Medible for Modulo {
    fn puntaje(&self) -> u32 {
        self.xp
    }
}

fn crear_modulo() -> impl Medible {
    Modulo { nombre: "Traits", xp: 35 }
}

fn reportar<T, U>(etiqueta: T, item: &U)
where
    T: Display,
    U: Medible,
{
    println!("{}: {} XP", etiqueta, item.puntaje());
}

fn main() {
    let m = crear_modulo();
    reportar("Módulo activo", &m);
}
```
- `expectedOutput`:
```text
Módulo activo: 35 XP
```

**Ejercicios prácticos**:

1. **`rust-u5-l2-ex1` — Implementar trait `Describir` para `Punto`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Implementar un trait propio mediante `impl Trait for Struct`.
   - **Enunciado**: Dado `trait Describir { fn texto(&self) -> String; }` y `struct Punto { x: i32, y: i32 }`, implementa `Describir` para `Punto` devolviendo `format!("({}, {})", self.x, self.y)`. Imprime `Punto { x: 4, y: 7 }.texto()`.
   - **initialCode**:
```rust
trait Describir {
    fn texto(&self) -> String;
}

struct Punto { x: i32, y: i32 }

// Implementa Describir for Punto

fn main() {
    let p = Punto { x: 4, y: 7 };
    println!("{}", p.texto());
}
```
   - **expectedOutput**: `(4, 7)`
   - **Validación**: `mustContain: ["impl Describir for Punto", "fn texto(&self) -> String"]`.
   - **hint**: `impl Describir for Punto { fn texto(&self) -> String { format!("({}, {})", self.x, self.y) } }`.

2. **`rust-u5-l2-ex2` — Método por defecto y función con `where`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar un método por defecto en un trait con una función restringida mediante `where`.
   - **Enunciado**: Define `trait Etiquetado { fn nombre(&self) -> &str; fn banner(&self) -> String { format!("[{}]", self.nombre()) } }`. Impleméntalo para `struct Servicio(&'static str)` devolviendo `self.0` en `nombre`. Crea `fn mostrar_banner<T>(x: &T) where T: Etiquetado` que imprima `x.banner()`, y pruébala con `Servicio("auth")`.
   - **initialCode**:
```rust
// Define trait Etiquetado, struct Servicio, impl y fn mostrar_banner con where

fn main() {
    let s = Servicio("auth");
    mostrar_banner(&s);
}
```
   - **expectedOutput**: `[auth]`
   - **Validación**: `mustContain: ["trait Etiquetado", "where", "T: Etiquetado"]`.
   - **hint**: Como `banner` ya tiene implementación por defecto, en `impl Etiquetado for Servicio` solo necesitas definir `fn nombre(&self) -> &str { self.0 }`.

3. **`rust-u5-l2-ex3` — Corregir bound faltante y retorno `impl Trait`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Resolver el error de retorno heterogéneo en `-> impl Trait` y añadir el bound `Display` faltante.
   - **Enunciado**: El siguiente código falla porque `emitir` usa `println!("{}", valor)` sin exigir `Display` en `where`, y `construir` intenta devolver dos tipos distintos (`Texto` y `Numero`) bajo `-> impl Etiqueta`. Arregla `emitir` añadiendo `Display` en `where` y simplifica `construir` para devolver siempre `Texto("listo")` (manteniendo el tipo `-> impl Etiqueta`) para imprimir `[Texto] listo`.
   - **initialCode**:
```rust
use std::fmt::Display;

trait Etiqueta {
    fn valor(&self) -> String;
}

struct Texto(&'static str);
impl Etiqueta for Texto {
    fn valor(&self) -> String { format!("[Texto] {}", self.0) }
}

struct Numero(i32);
impl Etiqueta for Numero {
    fn valor(&self) -> String { format!("[Num] {}", self.0) }
}

fn construir(usar_texto: bool) -> impl Etiqueta {
    if usar_texto { Texto("listo") } else { Numero(1) }
}

fn emitir<T>(x: T) {
    println!("{}", x);
}

fn main() {
    let e = construir(true);
    emitir(e.valor());
}
```
   - **expectedOutput**: `[Texto] listo`
   - **Validación**: `mustContain: ["where", "T: Display", "-> impl Etiqueta"]`.
   - **hint**: Cambia `fn emitir<T>(x: T) where T: Display` y haz que `construir` devuelva siempre `Texto("listo")` (o un mismo tipo `Texto`).

4. **`rust-u5-l2-ex4` — Sumador genérico con `std::ops::Add` y `Copy`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar múltiples trait bounds con `+` en cláusula `where` sobre una función genérica reutilizable.
   - **Enunciado**: Implementa `sumar_par<T>(a: T, b: T) -> T where T: std::ops::Add<Output = T> + Copy` que devuelva `a + b`. Pruébala en `main` con enteros `(8, 12)` y decimales `(1.5, 2.5)` imprimiendo `Enteros: 20 | Decimales: 4.0`.
   - **initialCode**:
```rust
use std::ops::Add;

// Implementa sumar_par con where T: Add<Output = T> + Copy

fn main() {
    println!("Enteros: {} | Decimales: {:.1}", sumar_par(8, 12), sumar_par(1.5, 2.5));
}
```
   - **expectedOutput**: `Enteros: 20 | Decimales: 4.0`
   - **Validación**: `mustContain: ["where", "Add<Output = T>"]`.
   - **hint**: El cuerpo de `sumar_par` es simplemente `a + b`.

---

#### Lección U5-L03: Lifetimes: tiempos de vida

- **Código**: `U5-L03`
- **Título**: Lifetimes: tiempos de vida
- **previousTitles**: `["Conectar lifetimes de referencias", "Rust: anotaciones de lifetime"]`
- **Duración estimada**: 35 min
- **xpReward**: 40
- **Prerequisito**: `U5-L02`

**Objetivo pedagógico y Contexto práctico**:
Expresar relaciones de validez entre referencias mediante anotaciones de *lifetime* (`'a`) en funciones y structs, reconocer cuándo el compilador aplica las reglas de elisión y distinguir `'static`. Comprender lifetimes elimina el mito de que `'a` cambia cuánto vive un dato: solo describe contratos que el *borrow checker* verifica para evitar referencias colgantes.

**Teoría detallada**:
Cada referencia en Rust tiene un **lifetime** (ámbito durante el cual es válida). La mayoría de las veces se infieren automáticamente mediante tres **reglas de elisión**:
1. Cada parámetro referencia recibe su propio lifetime distinto.
2. Si hay exactamente un parámetro referencia de entrada, su lifetime se asigna a todas las referencias de salida (por ejemplo `fn primera(s: &str) -> &str`).
3. Si hay `&self` o `&mut self` en un método, el lifetime de `self` se asigna a las referencias de salida.

Cuando una función recibe **dos o más referencias** y devuelve una referencia que podría provenir de cualquiera de ellas (como `fn mas_larga<'a>(a: &'a str, b: &'a str) -> &'a str`), el compilador no puede adivinar de cuál depende el retorno y exige anotar `'a`. Esto **no alarga** la vida de `a` ni de `b`; indica que la referencia devuelta seguirá siendo válida al menos mientras *ambas* entradas sigan vivas (la intersección de sus vidas).

Las **structs también pueden guardar referencias** si declaran un lifetime: `struct Fragmento<'a> { texto: &'a str }`, garantizando que la struct no sobreviva al texto prestado. Finalmente, **`'static`** indica que la referencia vive durante toda la ejecución del programa (como los literales `&'static str` incrustados en el binario).

**Comparación / Errores comunes**:
- **Lifetimes nombrados `'a` vs `'static`**: usa `'a` en firmas genéricas para vincular entradas con salidas; no abuses de `'static` como solución rápida si en realidad recibes datos temporales de una función.
- **Error común**: intentar devolver una referencia a una variable local creada dentro de la función (`returns a reference to data owned by the current function`); en ese caso debes devolver un tipo con ownership como `String`.
- **Error común**: usar una referencia retornada por `mas_larga(&s1, &s2)` después de que `s2` haya salido de su ámbito `{ ... }`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Elisión automática**: `fn inicio(s: &str) -> &str` tiene 1 entrada prestada, así que `rustc` deduce `'a` sin escribirlo.
2. **Paso 2 — Ambigüedad en dos entradas**: `mas_larga<'a>(a: &'a str, b: &'a str) -> &'a str` enlaza salida con el menor alcance de `a` y `b`.
3. **Paso 3 — Rechazo de referencia colgante**: si `b` muere al cerrar `{ ... }`, el resultado no puede usarse fuera del bloque.
4. **Paso 4 — Struct con préstamo**: `struct Vista<'a> { parte: &'a str }` queda atada a la vida de la `String` original.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Función con anotación `'a` entre dos referencias*
```rust
fn mas_larga<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let primera = String::from("ownership");
    {
        let segunda = String::from("Rust");
        let ganadora = mas_larga(&primera, &segunda);
        println!("Más larga: {}", ganadora);
    }
}
```
- `expectedOutput`:
```text
Más larga: ownership
```

2. *Struct que almacena un slice prestado con `'a` y constante `'static`*
```rust
const VERSION_TEXTO: &'static str = "v1.77";

struct Encabezado<'a> {
    titulo: &'a str,
}

impl<'a> Encabezado<'a> {
    fn mostrar(&self) {
        println!("[{}] {}", VERSION_TEXTO, self.titulo);
    }
}

fn main() {
    let doc = String::from("Guía de Lifetimes");
    let enc = Encabezado { titulo: &doc[..5] };
    enc.mostrar();
}
```
- `expectedOutput`:
```text
[v1.77] Guía
```

**Ejercicios prácticos**:

1. **`rust-u5-l3-ex1` — Anotar `'a` en selector de cadena** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Añadir el parámetro de lifetime `<'a>` en una función con dos referencias `&str`.
   - **Enunciado**: Completa la firma de `elegir_no_vacia` con `<'a>` para que devuelva `a` si `!a.is_empty()` o `b` en caso contrario. Pruébala en `main` con `("", "respaldo")` e imprime `Elegida: respaldo`.
   - **initialCode**:
```rust
fn elegir_no_vacia(a: &str, b: &str) -> &str {
    if !a.is_empty() { a } else { b }
}

fn main() {
    println!("Elegida: {}", elegir_no_vacia("", "respaldo"));
}
```
   - **expectedOutput**: `Elegida: respaldo`
   - **Validación**: `mustContain: ["<'a>", "&'a str"]`.
   - **hint**: Escribe `fn elegir_no_vacia<'a>(a: &'a str, b: &'a str) -> &'a str`.

2. **`rust-u5-l3-ex2` — Struct `Cita<'a>` con método prestado** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Declarar una struct con `<'a>` y su bloque `impl<'a>`.
   - **Enunciado**: Define `struct Cita<'a> { autor: &'a str, texto: &'a str }` e implementa en `impl<'a> Cita<'a>` el método `fn formatear(&self) -> String` devolviendo `format!("{} dijo: {}", self.autor, self.texto)`. En `main`, crea una `Cita` con `"Ada"` y `"Rust compila seguro"` e imprímela.
   - **initialCode**:
```rust
// Define struct Cita<'a> e impl<'a> Cita<'a>

fn main() {
    let frase = String::from("Rust compila seguro");
    let cita = Cita { autor: "Ada", texto: &frase };
    println!("{}", cita.formatear());
}
```
   - **expectedOutput**: `Ada dijo: Rust compila seguro`
   - **Validación**: `mustContain: ["struct Cita<'a>", "impl<'a> Cita<'a>"]`.
   - **hint**: Recuerda poner `<'a>` tanto después de `struct Cita` como después de `impl` y tras `Cita`.

3. **`rust-u5-l3-ex3` — Resolver referencia colgante y lifetime inválido** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar cuándo una referencia prestada moriría antes de su uso y corregir el ámbito o devolver ownership.
   - **Enunciado**: El código siguiente falla al compilar porque `corta` vive solo dentro del bloque interno `{ ... }` mientras `resultado` intenta imprimirse fuera, y `etiqueta` intenta devolver una referencia a un `String` local. Corrige `etiqueta` para devolver `String` y mueve el `println!` de `resultado` dentro del bloque interno (o declara `corta` fuera) para imprimir:
     `Más larga: seguridad`
     `Etiqueta: [OK]`
   - **initialCode**:
```rust
fn mas_larga<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn etiqueta(s: &str) -> &str {
    let creada = format!("[{}]", s);
    &creada
}

fn main() {
    let larga = String::from("seguridad");
    let resultado;
    {
        let corta = String::from("ok");
        resultado = mas_larga(&larga, &corta);
    }
    println!("Más larga: {}", resultado);
    println!("Etiqueta: {}", etiqueta("OK"));
}
```
   - **expectedOutput**:
```text
Más larga: seguridad
Etiqueta: [OK]
```
   - **Validación**: `mustContain: ["fn etiqueta(s: &str) -> String"]`.
   - **hint**: `etiqueta` debe devolver `String` (`format!("[{}]", s)`) y `println!("Más larga: {}", resultado);` debe ejecutarse mientras `corta` siga viva dentro del `{ ... }`.

4. **`rust-u5-l3-ex4` — Dos lifetimes independientes `'a` y `'b`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Separar lifetimes distintos cuando el valor devuelto solo depende de una de las dos entradas.
   - **Enunciado**: Implementa `anunciar_y_devolver<'a, 'b>(principal: &'a str, nota: &'b str) -> &'a str` que imprima `"Nota: {}"` con `nota` y devuelva `principal`. Gracias a usar `'a` y `'b` separados, en `main` podrás pasar una `nota` de un bloque interno más corto y seguir usando el retorno `referencia` fuera del bloque. Imprime:
     `Nota: temporal`
     `Principal vigente: núcleo`
   - **initialCode**:
```rust
fn anunciar_y_devolver<'a, 'b>(principal: &'a str, nota: &'b str) -> &'a str {
    // Imprime Nota: ... y devuelve principal
    ""
}

fn main() {
    let base = String::from("núcleo");
    let referencia;
    {
        let aviso = String::from("temporal");
        referencia = anunciar_y_devolver(&base, &aviso);
    }
    println!("Principal vigente: {}", referencia);
}
```
   - **expectedOutput**:
```text
Nota: temporal
Principal vigente: núcleo
```
   - **Validación**: `mustContain: ["<'a, 'b>", "-> &'a str"]`.
   - **hint**: Si ambas entradas tuvieran `'a`, el compilador rechazaría usar `referencia` fuera del bloque; al separar `'a` y `'b`, `referencia` solo queda ligada a `base`.

---

#### Lección U5-L04: Módulos, visibilidad y organización estilo Cargo

- **Código**: `U5-L04`
- **Título**: Módulos, visibilidad y organización estilo Cargo
- **previousTitles**: `["Probar una abstracción con módulos", "Rust: pruebas y módulos"]`
- **Duración estimada**: 25 min
- **xpReward**: 35
- **Prerequisito**: `U5-L03`

**Objetivo pedagógico y Contexto práctico**:
Organizar código en módulos con `mod`, controlar la encapsulación mediante `pub` (privado por defecto) e importar rutas limpias con `use` y `super::`. En proyectos reales de Cargo cada módulo suele vivir en su propio archivo (`src/red.rs`, `src/modelos/usuario.rs`), pero Rust permite exactamente la misma jerarquía mediante módulos anidados *inline* `mod foo { ... }` dentro de un único archivo `main.rs`.

**Teoría detallada**:
En Rust, el sistema de módulos sigue una regla estricta: **todo es privado por defecto** (funciones, structs, métodos y hasta los campos individuales de una `struct`). Un módulo padre no puede acceder a elementos privados de un módulo hijo, pero un módulo hijo sí puede acceder a su padre usando `super::`.

Para exponer una API controlada desde `mod nombre { ... }` se utiliza `pub`:
- `pub mod submodulo { ... }`: hace visible el módulo hacia el exterior.
- `pub fn calcular() { ... }`: hace pública la función.
- `pub struct Cuenta { pub titular: String, saldo: i32 }`: una `struct` pública puede tener algunos campos `pub` y mantener otros privados (`saldo`), obligando a modificarlos solo a través de métodos o constructores públicos (`pub fn new`).
- `pub enum Estado { Activo, Inactivo }`: a diferencia de las structs, si un `enum` es `pub`, **todas sus variantes** pasan a ser públicas automáticamente.

Con `use ruta::elemento;` creas un atajo local para evitar escribir rutas largas repetidas veces. En proyectos multi-archivo con Cargo, `mod red;` en `src/main.rs` simplemente carga el contenido de `src/red.rs` dentro del mismo árbol de módulos que aquí practicamos *inline*.

**Comparación / Errores comunes**:
- **`pub struct` vs `pub enum`**: hacer `pub` una struct no hace `pub` a sus campos; hacer `pub` un enum sí hace `pub` a todas sus variantes.
- **Error común**: intentar construir `Modulo::MiStruct { campo: 1 }` directamente cuando algún campo es privado (se necesita un constructor público `pub fn new(...)`).
- **Error común**: olvidar `pub` en un módulo intermedio al exportar algo dentro de un submódulo anidado.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Frontera de privacidad**: `mod caja { fn secreto() {} pub fn abrir() {} }` oculta `secreto` y expone `abrir`.
2. **Paso 2 — Campos encapsulados**: `pub struct Saldo { valor: i32 }` impide `s.valor = -99` desde fuera; solo `Saldo::new` y `s.ver()` controlan invariantes.
3. **Paso 3 — Submódulos y `super::`**: `mod padre { fn base() {} pub mod hijo { pub fn usar() { super::base(); } } }` conecta niveles.
4. **Paso 4 — Atajos con `use`**: `use inventario::Producto;` importa el identificador al ámbito actual.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Módulo con struct encapsulada y constructor público*
```rust
mod billetera {
    pub struct Monedero {
        pub moneda: &'static str,
        centavos: u32,
    }

    impl Monedero {
        pub fn new(moneda: &'static str, centavos: u32) -> Self {
            Self { moneda, centavos }
        }

        pub fn saldo_texto(&self) -> String {
            format!("{} centavos en {}", self.centavos, self.moneda)
        }
    }
}

use billetera::Monedero;

fn main() {
    let m = Monedero::new("EUR", 450);
    println!("Moneda: {} | {}", m.moneda, m.saldo_texto());
}
```
- `expectedOutput`:
```text
Moneda: EUR | 450 centavos en EUR
```

2. *Submódulos anidados, `pub enum` y `super::`*
```rust
mod sistema {
    fn prefijo() -> &'static str {
        "[SYS]"
    }

    pub mod estado {
        pub enum Nivel {
            Ok,
            Alerta,
        }

        pub fn reportar(n: Nivel) {
            let tag = super::prefijo();
            match n {
                Nivel::Ok => println!("{} Todo en orden", tag),
                Nivel::Alerta => println!("{} Revisar", tag),
            }
        }
    }
}

use sistema::estado::{reportar, Nivel};

fn main() {
    reportar(Nivel::Ok);
}
```
- `expectedOutput`:
```text
[SYS] Todo en orden
```

**Ejercicios prácticos**:

1. **`rust-u5-l4-ex1` — Exponer función e importar con `use`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar `mod`, marcar una función con `pub` e importarla con `use`.
   - **Enunciado**: Dentro de `mod util { ... }`, define una función pública `pub fn saludar(nombre: &str) -> String` que devuelva `format!("Hola, {}", nombre)`. Impórtala en el ámbito principal con `use util::saludar;` e imprime `Hola, Rust`.
   - **initialCode**:
```rust
mod util {
    // Define pub fn saludar
}

// Importa saludar con use

fn main() {
    println!("{}", saludar("Rust"));
}
```
   - **expectedOutput**: `Hola, Rust`
   - **Validación**: `mustContain: ["pub fn saludar", "use util::saludar;"]`.
   - **hint**: `pub fn saludar(nombre: &str) -> String { format!("Hola, {}", nombre) }`.

2. **`rust-u5-l4-ex2` — Encapsular campos privados en `pub struct`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Proteger un campo privado mediante constructor `pub fn new` y método lector `pub fn leer`.
   - **Enunciado**: En `mod seguridad`, define `pub struct Token { valor: String }` (campo privado), `pub fn new(v: &str) -> Self` y `pub fn longitud(&self) -> usize`. Desde `main`, crea `seguridad::Token::new("abc123")` e imprime `Longitud token: 6`.
   - **initialCode**:
```rust
mod seguridad {
    pub struct Token {
        valor: String,
    }
    // Implementa pub fn new y pub fn longitud
}

fn main() {
    let t = seguridad::Token::new("abc123");
    println!("Longitud token: {}", t.longitud());
}
```
   - **expectedOutput**: `Longitud token: 6`
   - **Validación**: `mustContain: ["pub fn new", "pub fn longitud"]`, `mustNotContain: ["pub valor"]`.
   - **hint**: `impl Token { pub fn new(v: &str) -> Self { Self { valor: String::from(v) } } pub fn longitud(&self) -> usize { self.valor.len() } }`.

3. **`rust-u5-l4-ex3` — Corregir visibilidad en submódulo y constructor** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar errores de privacidad en submódulos anidados y en campos de `pub struct`.
   - **Enunciado**: El código siguiente falla al compilar porque `mod v1` no es `pub`, `Puerto::new` es privada y `p.numero` es privado aunque `Puerto` sea `pub`. Añade los `pub` mínimos necesarios para que `main` acceda a `red::v1::Puerto::new(8080)` y lea `p.numero`, imprimiendo `Puerto abierto: 8080`.
   - **initialCode**:
```rust
mod red {
    mod v1 {
        pub struct Puerto {
            numero: u16,
        }

        impl Puerto {
            fn new(numero: u16) -> Self {
                Self { numero }
            }
        }
    }
}

fn main() {
    let p = red::v1::Puerto::new(8080);
    println!("Puerto abierto: {}", p.numero);
}
```
   - **expectedOutput**: `Puerto abierto: 8080`
   - **Validación**: `mustContain: ["pub mod v1", "pub numero: u16", "pub fn new"]`.
   - **hint**: Marca como `pub` el submódulo `v1`, el campo `numero` y el constructor `new`.

4. **`rust-u5-l4-ex4` — Submódulo con `super::` y `pub enum`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar función privada en módulo padre, `super::`, `pub enum` y `use` alias (`as`).
   - **Enunciado**: Completa `mod tienda` con una función privada `fn moneda() -> &'static str { "EUR" }` y un submódulo `pub mod catalogo` que tenga `pub enum Tipo { Digital, Fisico }` y `pub fn precio_texto(t: Tipo) -> String` (usando `super::moneda()`, devolviendo `"15 EUR"` para `Digital` y `"25 EUR"` para `Fisico`). En `main`, importa `use tienda::catalogo::{precio_texto, Tipo};` e imprime `Digital: 15 EUR | Físico: 25 EUR`.
   - **initialCode**:
```rust
mod tienda {
    fn moneda() -> &'static str { "EUR" }

    pub mod catalogo {
        // Define pub enum Tipo y pub fn precio_texto usando super::moneda()
    }
}

use tienda::catalogo::{precio_texto, Tipo};

fn main() {
    println!("Digital: {} | Físico: {}", precio_texto(Tipo::Digital), precio_texto(Tipo::Fisico));
}
```
   - **expectedOutput**: `Digital: 15 EUR | Físico: 25 EUR`
   - **Validación**: `mustContain: ["pub enum Tipo", "pub fn precio_texto", "super::moneda()"]`.
   - **hint**: Como `Tipo` es `pub enum`, sus variantes `Digital` y `Fisico` son públicas automáticamente.

---

#### Lección U5-L05: Traits estándar y derivaciones clave: `Display`, `From`/`Into`, `TryFrom`, `Default` y `#[derive]`

- **Código**: `U5-L05`
- **Título**: Traits estándar y derivaciones clave: `Display`, `From`/`Into`, `TryFrom`, `Default` y `#[derive]`
- **previousTitles**: `[]` *(lección nueva sobre traits estándar de conversión, formato y derivación)*
- **Duración estimada**: 35 min
- **xpReward**: 40
- **Prerequisito**: `U5-L04`

**Objetivo pedagógico y Contexto práctico**:
Implementar e integrar los traits más usados de la biblioteca estándar: `std::fmt::Display` frente a `Debug`, conversiones infalibles (`From`/`Into`) y falibles (`TryFrom`/`TryInto`), valores iniciales con `Default`, y derivaciones automáticas con `#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]`. En modelos de dominio, configuraciones y APIs idiomáticas, estos traits permiten usar `{}` en salidas legibles, comparar con `==`/`<`, ordenar colecciones y propagar conversiones con `?`.

**Teoría detallada**:
En `U5-L02` aprendiste a crear tus propios traits; ahora conectarás tus tipos con el lenguaje común de `std`:

1. **`Debug` vs `std::fmt::Display`**:
   - `#[derive(Debug)]` genera automáticamente el formato técnico `{:?}` para depuración.
   - `std::fmt::Display` controla el formato legible para el usuario final (`{}` y `.to_string()`) y debe implementarse manualmente con `write!(f, ...)`.
2. **`From<T>` / `Into<U>` y `TryFrom<T>`**:
   - Cuando implementas `impl From<Origen> for Destino`, Rust genera automáticamente `Into<Destino> for Origen` (nunca implementes ambos manualmente). Además, el operador `?` convierte errores automáticamente usando `From`!
   - Cuando una conversión puede fallar (como validar un rango), implementa `std::convert::TryFrom<Origen>`, que define `type Error;` y `fn try_from(v: Origen) -> Result<Self, Self::Error>`.
3. **`Default` y `#[derive(...)]`**:
   - `impl Default` (o `#[derive(Default)]` si todos los campos tienen `Default`) habilita `MiStruct::default()` y la sintaxis de actualización parcial `Config { puerto: 9090, ..Config::default() }`.
   - `#[derive(Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]` evita código repetitivo: `Eq` completa la igualdad total tras `PartialEq`; `PartialOrd + Ord` permiten usar `<`, `.sort()` y usar el tipo como clave en `BTreeMap`/`BTreeSet`.

**Comparación / Errores comunes**:
- **`Debug` vs `Display`**: `Debug` se deriva en una línea para inspección interna; `Display` se implementa a mano para mensajes claros al usuario.
- **`From` vs `TryFrom`**: usa `From` únicamente cuando toda entrada válida de origen tiene una conversión sin fallo; si hay validación o rangos, usa `TryFrom`.
- **Error común**: derivar `Copy` en una struct que contiene un `String` o `Vec` (los tipos con heap no son `Copy`, solo `Clone`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Derivación múltiple (`#[derive]`)**: el compilador sintetiza `Debug`, `PartialEq` y `Ord` campo por campo respetando su orden de declaración.
2. **Paso 2 — `Display` vs `Debug`**: `println!("{} | {:?}", v, v)` invoca `Display::fmt` para `{}` y `Debug::fmt` para `{:?}`.
3. **Paso 3 — Puente automático `From` → `Into`**: implementar `From<u16> for Puerto` habilita `fn abrir(p: impl Into<Puerto>)` sin código extra.
4. **Paso 4 — Conversión falible y `Default`**: `TryFrom::try_from` devuelve `Result`, mientras `..Config::default()` rellena campos omitidos.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`Display`, `Default` y derivaciones de igualdad y orden en `Version`*
```rust
use std::fmt;

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
struct Version {
    mayor: u8,
    menor: u8,
}

impl Default for Version {
    fn default() -> Self {
        Self { mayor: 1, menor: 0 }
    }
}

impl fmt::Display for Version {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "v{}.{}", self.mayor, self.menor)
    }
}

fn main() {
    let v1 = Version::default();
    let v2 = Version { mayor: 1, menor: 2 };
    let v3 = v1;

    println!("Display: {} | Debug: {:?}", v1, v1);
    println!("Iguales v1==v3: {} | Orden v1<v2: {}", v1 == v3, v1 < v2);
}
```
- `expectedOutput`:
```text
Display: v1.0 | Debug: Version { mayor: 1, menor: 0 }
Iguales v1==v3: true | Orden v1<v2: true
```

2. *Conversiones infalibles (`From`/`Into`) y falibles (`TryFrom`)*
```rust
use std::convert::TryFrom;

#[derive(Debug)]
struct Puerto(u16);

impl From<u16> for Puerto {
    fn from(valor: u16) -> Self {
        Self(valor)
    }
}

#[derive(Debug)]
struct Porcentaje(u8);

impl TryFrom<i32> for Porcentaje {
    type Error = &'static str;

    fn try_from(valor: i32) -> Result<Self, Self::Error> {
        if (0..=100).contains(&valor) {
            Ok(Self(valor as u8))
        } else {
            Err("fuera de rango 0..=100")
        }
    }
}

fn abrir(p: impl Into<Puerto>) {
    let puerto = p.into();
    println!("Abriendo puerto {}", puerto.0);
}

fn main() {
    abrir(8080u16);
    match Porcentaje::try_from(75) {
        Ok(p) => println!("Válido: {}%", p.0),
        Err(e) => println!("Error: {}", e),
    }
    println!("{:?}", Porcentaje::try_from(150));
}
```
- `expectedOutput`:
```text
Abriendo puerto 8080
Válido: 75%
Err("fuera de rango 0..=100")
```

**Ejercicios prácticos**:

1. **`rust-u5-l5-ex1` — Implementar `Display` junto a `#[derive(Debug)]`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Implementar `std::fmt::Display` usando `write!(f, ...)` conservando `Debug`.
   - **Enunciado**: Dada `#[derive(Debug)] struct Coordenada { x: i32, y: i32 }`, implementa `std::fmt::Display` para formatearla como `(x, y)`. En `main`, `Coordenada { x: 3, y: -2 }` debe imprimir `Visible: (3, -2) | Depuración: Coordenada { x: 3, y: -2 }`.
   - **initialCode**:
```rust
use std::fmt;

#[derive(Debug)]
struct Coordenada {
    x: i32,
    y: i32,
}

// Implementa fmt::Display for Coordenada

fn main() {
    let c = Coordenada { x: 3, y: -2 };
    println!("Visible: {} | Depuración: {:?}", c, c);
}
```
   - **expectedOutput**: `Visible: (3, -2) | Depuración: Coordenada { x: 3, y: -2 }`
   - **Validación**: `mustContain: ["impl fmt::Display for Coordenada", "write!(f,"]`.
   - **hint**: `impl fmt::Display for Coordenada { fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result { write!(f, "({}, {})", self.x, self.y) } }`.

2. **`rust-u5-l5-ex2` — Conversión automática `From` e `Into`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Implementar `From<(&str, u8)>` y verificar que `.into()` funciona sin implementación extra.
   - **Enunciado**: Dada `struct Usuario { nombre: String, nivel: u8 }`, implementa `From<(&str, u8)> for Usuario` convirtiendo el primer elemento con `String::from`. En `main` ya se invocan `Usuario::from(("Ada", 3))` y `("Linus", 5).into()` para imprimir `Ada (nv 3) | Linus (nv 5)`.
   - **initialCode**:
```rust
struct Usuario {
    nombre: String,
    nivel: u8,
}

// Implementa From<(&str, u8)> for Usuario

fn main() {
    let u1 = Usuario::from(("Ada", 3));
    let u2: Usuario = ("Linus", 5).into();
    println!("{} (nv {}) | {} (nv {})", u1.nombre, u1.nivel, u2.nombre, u2.nivel);
}
```
   - **expectedOutput**: `Ada (nv 3) | Linus (nv 5)`
   - **Validación**: `mustContain: ["impl From<(&str, u8)> for Usuario", "fn from("]`.
   - **hint**: `fn from((nombre, nivel): (&str, u8)) -> Self { Self { nombre: String::from(nombre), nivel } }`.

3. **`rust-u5-l5-ex3` — Corregir validación de límites en `TryFrom<i32>`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar conversiones silenciosas con `as u8` y proteger casos límite con `TryFrom`.
   - **Enunciado**: El código siguiente acepta cualquier `i32` haciendo `valor as u8`, lo que corrompe `-1` (`255`) y deja pasar `121`. Corrige `TryFrom<i32>` para `EdadValida` validando que `(0..=120).contains(&valor)` y devolviendo `Err("edad fuera de rango")` fuera de ese intervalo.
   - **initialCode**:
```rust
use std::convert::TryFrom;

#[derive(Debug, PartialEq)]
struct EdadValida(u8);

impl TryFrom<i32> for EdadValida {
    type Error = &'static str;

    fn try_from(valor: i32) -> Result<Self, Self::Error> {
        // Valida que valor esté entre 0 y 120 inclusive
        Ok(Self(valor as u8))
    }
}

fn main() {
    for caso in [0, 35, -1, 121] {
        println!("{} -> {:?}", caso, EdadValida::try_from(caso));
    }
}
```
   - **expectedOutput**:
```text
0 -> Ok(EdadValida(0))
35 -> Ok(EdadValida(35))
-1 -> Err("edad fuera de rango")
121 -> Err("edad fuera de rango")
```
   - **Validación**: `mustContain: ["(0..=120).contains(&valor)", "Err(\"edad fuera de rango\")"]`.
   - **hint**: Usa `if (0..=120).contains(&valor) { Ok(Self(valor as u8)) } else { Err("edad fuera de rango") }`.

4. **`rust-u5-l5-ex4` — `Default`, `#[derive(PartialEq)]` y `Display` en `Config`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `#[derive(Debug, Clone, PartialEq, Eq)]`, `impl Default` con actualización parcial `..Config::default()` y `impl fmt::Display`.
   - **Enunciado**: Completa `Config { host: String, puerto: u16, reintentos: u8 }` con `#[derive(Debug, Clone, PartialEq, Eq)]`, `impl Default` (`"localhost"`, `8080`, `3`) e `impl fmt::Display` (`"{}:{} (reintentos={})"`). En `main`, crea `base = Config::default()` y `custom = Config { puerto: 9090, ..Config::default() }` para imprimir ambas líneas y confirmar `base != custom`.
   - **initialCode**:
```rust
use std::fmt;

#[derive(Debug, Clone, PartialEq, Eq)]
struct Config {
    host: String,
    puerto: u16,
    reintentos: u8,
}

// Implementa Default y fmt::Display para Config

fn main() {
    let base = Config::default();
    let custom = Config {
        puerto: 9090,
        ..Config::default()
    };
    println!("Base: {}", base);
    println!("Custom: {} | Distintas: {}", custom, base != custom);
}
```
   - **expectedOutput**:
```text
Base: localhost:8080 (reintentos=3)
Custom: localhost:9090 (reintentos=3) | Distintas: true
```
   - **Validación**: `mustContain: ["impl Default for Config", "impl fmt::Display for Config", "write!(f,"]`.
   - **hint**: En `Default::default()`, usa `String::from("localhost")` para `host`, `8080` para `puerto` y `3` para `reintentos`.

---

#### Examen de la Unidad 5: Genéricos, traits, lifetimes y módulos

- **ID del examen**: `rust-u5-exam`
- **Prerequisito**: `U5-L05`
- **Título**: Examen de la Unidad 5: Genéricos, traits, lifetimes y módulos (`genericos-traits-y-modulos`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 6 (`rust-funcional`)

##### Parte 1 — Teoría

1. **`rust-u5-q1`** *(Tema: Monomorfización de genéricos)*
   - **Enunciado**: ¿Qué hace el compilador de Rust cuando utilizas una función genérica `fn identidad<T>(x: T) -> T` con `i32` y con `String`?
   - **Opciones**:
     - `A`: Envuelve ambos valores en un puntero dinámico en tiempo de ejecución.
     - `B`: Convierte `i32` en `String` automáticamente.
     - `C`: Genera mediante monomorfización una versión especializada para `i32` y otra para `String` al compilar.
     - `D`: Rechaza usar la función con más de un tipo distinto en el mismo programa.
   - **Respuesta correcta**: `C`
   - **Explicación**: La monomorfización expande cada uso concreto en compilación, logrando abstracción sin coste en tiempo de ejecución.

2. **`rust-u5-q2`** *(Tema: `impl Trait` vs bounds genéricos)*
   - **Enunciado**: ¿Qué diferencia clave hay entre `fn f(a: &impl Mostrar, b: &impl Mostrar)` y `fn f<T: Mostrar>(a: &T, b: &T)`?
   - **Opciones**:
     - `A`: La segunda forma obliga a que `a` y `b` tengan exactamente el mismo tipo concreto `T`; la primera permite tipos concretos distintos.
     - `B`: La primera forma solo funciona con traits de la biblioteca estándar.
     - `C`: La segunda forma desactiva la verificación de tipos.
     - `D`: No existe ninguna diferencia semántica entre ambas firmas.
   - **Respuesta correcta**: `A`
   - **Explicación**: Con `<T: Mostrar>(a: &T, b: &T)`, ambos parámetros comparten el mismo parámetro `T`.

3. **`rust-u5-q3`** *(Tema: Significado real de `'a`)*
   - **Enunciado**: ¿Qué efecto tiene añadir `'a` en `fn elegir<'a>(a: &'a str, b: &'a str) -> &'a str`?
   - **Opciones**:
     - `A`: Extiende la vida de ambas cadenas hasta el final de `main`.
     - `B`: Fuerza que `a` y `b` se clonen en el heap.
     - `C`: Convierte las referencias en `'static`.
     - `D`: Declara que la referencia devuelta es válida al menos mientras sigan vivas ambas referencias de entrada.
   - **Respuesta correcta**: `D`
   - **Explicación**: Los lifetimes no modifican cuánto vive un dato; comunican relaciones entre referencias al *borrow checker*.

4. **`rust-u5-q4`** *(Tema: Reglas de visibilidad)*
   - **Enunciado**: Si declaras `pub struct Usuario { nombre: String, pub rol: String }` dentro de un módulo `auth`, ¿qué puede hacer el código externo a `auth`?
   - **Opciones**:
     - `A`: Construir `Usuario { nombre: ..., rol: ... }` directamente porque `struct` es `pub`.
     - `B`: Leer `u.rol`, pero no leer ni construir `nombre` directamente sin un constructor público.
     - `C`: Modificar `nombre` si la variable `u` es `let mut`.
     - `D`: Acceder a todos los campos usando `super::`.
   - **Respuesta correcta**: `B`
   - **Explicación**: En Rust los campos de una `struct` son privados por defecto aunque la `struct` sea `pub`.

5. **`rust-u5-q5`** *(Tema: Cláusula `where`)*
   - **Enunciado**: ¿Para qué sirve principalmente la cláusula `where` en funciones o `impl` genéricos?
   - **Opciones**:
     - `A`: Para filtrar elementos de un `Vec` en tiempo de ejecución.
     - `B`: Para ocultar errores de compilación en traits.
     - `C`: Para expresar múltiples *trait bounds* de manera legible fuera de la lista de parámetros.
     - `D`: Para importar módulos de Cargo automáticamente.
   - **Respuesta correcta**: `C`
   - **Explicación**: `where` tiene la misma semántica que los bounds junto a `<T>`, pero mejora notablemente la legibilidad en firmas complejas.

6. **`rust-u5-q6`** *(Tema: `Display` vs `Debug` y `From`/`Into`)*
   - **Enunciado**: Si implementas `impl From<u16> for Puerto`, ¿qué ocurre respecto al trait `Into<Puerto>` para `u16`?
   - **Opciones**:
     - `A`: Debes implementar manualmente `Into<Puerto> for u16` para que compile `.into()`.
     - `B`: `From` solo sirve para convertir a `String`.
     - `C`: `Into` reemplaza la necesidad de usar `TryFrom` en conversiones falibles.
     - `D`: La biblioteca estándar provee automáticamente la implementación recíproca de `Into<Puerto> for u16`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Rust incluye una implementación genérica (*blanket impl*) de `Into<U> for T` siempre que exista `From<T> for U`.

7. **`rust-u5-q7`** *(Tema: `TryFrom`, `Default` y `#[derive]`)*
   - **Enunciado**: ¿Qué requisito impide derivar `#[derive(Copy)]` sobre una `struct` que contiene un campo de tipo `String`?
   - **Opciones**:
     - `A`: `String` gestiona memoria en el heap y solo implementa `Clone`, no `Copy`, por lo que sus campos no permiten copia bit a bit.
     - `B`: `Copy` solo puede derivarse en `enum` sin variantes.
     - `C`: `Copy` es incompatible con `PartialEq` y `Debug`.
     - `D`: `Default` desactiva `Copy` automáticamente.
   - **Respuesta correcta**: `A`
   - **Explicación**: Una `struct` solo puede derivar `Copy` si todos sus campos implementan `Copy`; los recursos con propiedad en heap como `String` o `Vec` requieren `Clone`.

##### Parte 2 — Práctica

1. **`rust-u5-p1` — Registro genérico con trait y `where`**
   - **Habilidad evaluada**: Integrar struct genérica, trait propio, `impl<T>` con restricción `where` y encapsulación en un `mod`.
   - **Enunciado**: Crea `mod reporte` con `pub trait Formateable { fn linea(&self) -> String; }` y `pub struct Ficha<T> { item: T }` con `pub fn new(item: T) -> Self` y `pub fn emitir(&self) where T: Formateable` que imprima `self.item.linea()`. Fuera del módulo, define `struct Evento(&'static str, u32)` implementando `reporte::Formateable` para producir `format!("{}: {}ms", self.0, self.1)`. En `main`, crea `reporte::Ficha::new(Evento("ping", 14))` y llama a `.emitir()`.
   - **initialCode**:
```rust
// Define mod reporte con Formateable y Ficha<T>

struct Evento(&'static str, u32);
// Implementa Formateable para Evento

fn main() {
    let f = reporte::Ficha::new(Evento("ping", 14));
    f.emitir();
}
```
   - **expectedOutput**: `ping: 14ms`
   - **Validación**: `mustContain: ["mod reporte", "pub trait Formateable", "pub struct Ficha<T>", "where"]`.
   - **hint**: Recuerda marcar `pub` tanto el trait, la struct `Ficha`, `new` y `emitir`.

2. **`rust-u5-p2` — Buscador de sufijo con lifetimes**
   - **Habilidad evaluada**: Combinar lifetimes `'a` en función que relaciona slice prestado con umbral y devuelve `&'a str`.
   - **Enunciado**: Implementa `escoger_prefijo<'a>(primero: &'a str, segundo: &'a str, min_len: usize) -> &'a str`: si `primero.len() >= min_len`, devuelve `primero`; si no, devuelve `segundo`. En `main`, pruébala con `("ok", "predeterminado", 5)` e imprime `Resultado: predeterminado`.
   - **initialCode**:
```rust
// Implementa escoger_prefijo con lifetime 'a

fn main() {
    let a = String::from("ok");
    let b = String::from("predeterminado");
    println!("Resultado: {}", escoger_prefijo(&a, &b, 5));
}
```
   - **expectedOutput**: `Resultado: predeterminado`
   - **Validación**: `mustContain: ["<'a>", "&'a str", "-> &'a str"]`.
   - **hint**: `if primero.len() >= min_len { primero } else { segundo }`.

3. **`rust-u5-p3` — Priorización de tickets con `Display`, `Default`, `TryFrom` y `Ord`**
   - **Habilidad evaluada**: Integrar `#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]`, `impl Default`, `impl fmt::Display` e `impl TryFrom<(&str, u8)>` con validación de rango.
   - **Enunciado**: Completa `Ticket` (`#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]`) implementando: `Default` (`prioridad: 3`, `titulo: String::from("General")`), `fmt::Display` (`"[P{}] {}"`), y `TryFrom<(&str, u8)>` (acepta prioridades `1..=5`; en otro caso devuelve `Err("prioridad debe estar entre 1 y 5")`). En `main`, ordena el vector con `.sort()`, imprime cada ticket con `{}` y luego muestra el resultado de `Ticket::try_from(("Inválido", 9))`.
   - **initialCode**:
```rust
use std::convert::TryFrom;
use std::fmt;

#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]
struct Ticket {
    prioridad: u8,
    titulo: String,
}

// Implementa Default, fmt::Display y TryFrom<(&str, u8)> para Ticket

fn main() {
    let mut lista = vec![
        Ticket::default(),
        Ticket::try_from(("Caída API", 1)).unwrap(),
        Ticket::try_from(("Ajuste UI", 2)).unwrap(),
    ];
    lista.sort();
    for t in &lista {
        println!("{}", t);
    }
    println!("{:?}", Ticket::try_from(("Inválido", 9)));
}
```
   - **expectedOutput**:
```text
[P1] Caída API
[P2] Ajuste UI
[P3] General
Err("prioridad debe estar entre 1 y 5")
```
   - **Validación**: `mustContain: ["impl Default for Ticket", "impl fmt::Display for Ticket", "impl TryFrom<(&str, u8)> for Ticket", "lista.sort()"]`.
   - **hint**: Como `prioridad` es el primer campo declarado en `Ticket`, la derivación de `Ord` ordena primero por `prioridad` ascendente (`1`, `2`, `3`).

---

### Unidad 6: Rust funcional y punteros inteligentes (`rust-funcional`)

#### Lección U6-L01: Closures

- **Código**: `U6-L01`
- **Título**: Closures
- **previousTitles**: `[]` *(lección nueva sobre closures y `Fn`/`FnMut`/`FnOnce`)*
- **Duración estimada**: 30 min
- **xpReward**: 35
- **Prerequisito**: Examen de la Unidad 5

**Objetivo pedagógico y Contexto práctico**:
Escribir funciones anónimas (*closures*) que capturan variables de su entorno por referencia inmutable, mutable o transferencia (`move`), y aceptarlas como parámetros usando los rasgos `Fn`, `FnMut` y `FnOnce`. En callbacks, comparadores personalizados y configuración diferida, los closures permiten pasar comportamiento como argumento sin código repetitivo.

**Teoría detallada**:
Un **closure** en Rust es una función anónima que se escribe entre barras verticales: `|x| x + 1` o `|a, b| { a * b }`. A diferencia de `fn`, los closures suelen inferir automáticamente los tipos de sus parámetros y retorno según su primer uso, y además **pueden capturar variables del ámbito que los rodea**.

El compilador elige automáticamente el modo de captura menos restrictivo según lo que haga el cuerpo del closure:
1. **Préstamo inmutable (`&T`)**: solo lee la variable capturada; implementa **`Fn`** (puede llamarse muchas veces).
2. **Préstamo mutable (`&mut T`)**: modifica la variable capturada; exige `let mut cierre` y no permite lecturas externas mientras el closure siga usándose; implementa **`FnMut`**.
3. **Transferencia (`move` / consumo)**: si el cuerpo consume un valor (por ejemplo moviéndolo o retornando un `String` capturado), o si antepones **`move |...| ...`** (imprescindible al enviar closures a hilos), toma ownership e implementa al menos **`FnOnce`** (solo garantizado para ejecutarse una vez si consume el dato).

La jerarquía es inclusiva: todo `Fn` implementa también `FnMut` y `FnOnce`, y todo `FnMut` implementa `FnOnce`.

**Comparación / Errores comunes**:
- **`fn` vs closure**: `fn` no puede capturar variables del entorno y exige anotar tipos; un closure captura contexto e infiere tipos.
- **Error común**: olvidar `mut` en la variable que guarda un closure que muta su entorno (`let mut contar = || { n += 1; };`).
- **Error común**: intentar leer una variable mientras un closure `FnMut` mantiene un préstamo mutable activo sobre ella.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Captura `&T` (`Fn`)**: `let factor = 3; let mult = |x| x * factor;` presta `&factor`; `factor` sigue legible fuera.
2. **Paso 2 — Captura `&mut T` (`FnMut`)**: `let mut total = 0; let mut sumar = |x| total += x;` toma `&mut total` hasta la última llamada a `sumar`.
3. **Paso 3 — Captura `move` (`FnOnce` / dueño)**: `let s = String::from("ok"); let tomar = move || println!("{}", s);` mueve `s` dentro del closure.
4. **Paso 4 — Parámetro genérico**: `fn aplicar<F: Fn(i32) -> i32>(f: F, v: i32) -> i32` recibe cualquier closure o función compatible.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Los tres modos de captura (`&T`, `&mut T` y `move`)*
```rust
fn main() {
    let prefijo = String::from("LOG");
    let formatear = |msg: &str| println!("[{}] {}", prefijo, msg);
    formatear("inicio");
    println!("Prefijo intacto: {}", prefijo);

    let mut contador = 0;
    let mut incrementar = || {
        contador += 1;
    };
    incrementar();
    incrementar();
    println!("Contador: {}", contador);

    let clave = String::from("secreto");
    let consumir = move || clave;
    println!("Consumido: {}", consumir());
}
```
- `expectedOutput`:
```text
[LOG] inicio
Prefijo intacto: LOG
Contador: 2
Consumido: secreto
```

2. *Funciones de orden superior con `Fn` y `FnMut`*
```rust
fn aplicar_dos_veces<F>(valor: i32, mut f: F) -> i32
where
    F: FnMut(i32) -> i32,
{
    let paso = f(valor);
    f(paso)
}

fn main() {
    let incremento = 5;
    let res = aplicar_dos_veces(10, |x| x + incremento);
    println!("Resultado: {}", res);
}
```
- `expectedOutput`:
```text
Resultado: 20
```

**Ejercicios prácticos**:

1. **`rust-u6-l1-ex1` — Closure que captura una constante local (`Fn`)** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Definir un closure que capture una variable inmutable del entorno y llamarlo varias veces.
   - **Enunciado**: Declara `let impuesto = 1.21;` y crea un closure `con_iva` que reciba un `f64` y devuelva `precio * impuesto`. Imprime el resultado para `100.0` y `200.0` con `{:.1}` como `121.0 | 242.0`.
   - **initialCode**:
```rust
fn main() {
    let impuesto = 1.21;
    // Define el closure con_iva
    println!("{:.1} | {:.1}", con_iva(100.0), con_iva(200.0));
}
```
   - **expectedOutput**: `121.0 | 242.0`
   - **Validación**: `mustContain: ["let con_iva = |"]`.
   - **hint**: `let con_iva = |precio: f64| precio * impuesto;`.

2. **`rust-u6-l1-ex2` — Acumulador con captura mutable (`FnMut`)** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Declarar un closure `mut` que modifique una variable externa capturada por `&mut`.
   - **Enunciado**: Inicia `let mut suma = 0;` y crea un closure mutable `let mut acumular = |n: i32| suma += n;`. Llámalo con `4`, `7` y `9`. Después de su última llamada, imprime `Suma acumulada: 20`.
   - **initialCode**:
```rust
fn main() {
    let mut suma = 0;
    // Crea acumular, llámalo con 4, 7 y 9 e imprime suma
}
```
   - **expectedOutput**: `Suma acumulada: 20`
   - **Validación**: `mustContain: ["let mut acumular", "|n: i32|"]`.
   - **hint**: Una vez termina la última llamada `acumular(9);`, el préstamo mutable sobre `suma` finaliza y ya puedes imprimir `suma`.

3. **`rust-u6-l1-ex3` — Corregir préstamo mutable y `FnOnce` vs `Fn`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Entender por qué un closure que muta necesita `FnMut` en lugar de `Fn`, y por qué no se puede leer la variable capturada mientras el closure siga vivo.
   - **Enunciado**: El código siguiente falla por dos motivos: `ejecutar_tres_veces` pide `F: Fn()` cuando el closure muta `pasos` (necesita `FnMut()`), y el `println!` intermedio intenta leer `pasos` antes de la última ejecución del closure. Cambia el bound a `FnMut()` y mueve la lectura de `pasos` después de `ejecutar_tres_veces` para imprimir `Pasos finales: 3`.
   - **initialCode**:
```rust
fn ejecutar_tres_veces<F: Fn()>(mut f: F) {
    f();
    f();
    f();
}

fn main() {
    let mut pasos = 0;
    let mut avanzar = || pasos += 1;
    avanzar();
    println!("Parcial: {}", pasos);
    ejecutar_tres_veces(avanzar);
}
```
   - **expectedOutput**: `Pasos finales: 3`
   - **Validación**: `mustContain: ["F: FnMut()", "Pasos finales:"]`.
   - **hint**: Cambia `F: Fn()` por `F: FnMut()`, quita `avanzar();` y el `println!` intermedio, y tras `ejecutar_tres_veces(avanzar);` imprime `println!("Pasos finales: {}", pasos);`.

4. **`rust-u6-l1-ex4` — Transformador configurable con `move` y `Fn`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Devolver un closure `impl Fn(&str) -> String` desde una función usando `move` para transferir el prefijo capturado.
   - **Enunciado**: Implementa `crear_etiquetador(prefijo: String) -> impl Fn(&str) -> String` que devuelva `move |texto| format!("[{}] {}", prefijo, texto)`. En `main`, crea `let etiquetar = crear_etiquetador(String::from("API"));` e imprime dos llamadas:
     `[API] conectado`
     `[API] listo`
   - **initialCode**:
```rust
fn crear_etiquetador(prefijo: String) -> impl Fn(&str) -> String {
    // Devuelve un closure move que capture prefijo
    move |texto| String::from(texto)
}

fn main() {
    let etiquetar = crear_etiquetador(String::from("API"));
    println!("{}", etiquetar("conectado"));
    println!("{}", etiquetar("listo"));
}
```
   - **expectedOutput**:
```text
[API] conectado
[API] listo
```
   - **Validación**: `mustContain: ["-> impl Fn(&str) -> String", "move |"]`.
   - **hint**: Como `prefijo` vive dentro de `crear_etiquetador`, sin `move` el closure no podría sobrevivir al retorno de la función.

---

#### Lección U6-L02: Iteradores perezosos y adaptadores

- **Código**: `U6-L02`
- **Título**: Iteradores perezosos y adaptadores
- **previousTitles**: `["Usar iteradores sin asignaciones intermedias", "Rust: iteradores y adaptadores"]`
- **Duración estimada**: 35 min
- **xpReward**: 40
- **Prerequisito**: `U6-L01`

**Objetivo pedagógico y Contexto práctico**:
Construir tuberías declarativas de procesamiento de datos sin colecciones temporales usando `.iter()`, `.into_iter()`, adaptadores perezosos (`map`, `filter`, `enumerate`, `zip`) y consumidores (`collect`, `fold`, `sum`). En análisis de logs, limpieza de datos y cálculos agregados, los iteradores combinan expresividad funcional con el mismo rendimiento que un bucle manual escrito a mano.

**Teoría detallada**:
En Rust, un **iterador** implementa el trait `Iterator`, cuyo método central es `next(&mut self) -> Option<Self::Item>`. Su propiedad más importante es que son **perezosos (*lazy*)**: encadenar adaptadores como `.filter(...)` o `.map(...)` **no ejecuta nada** hasta que invocas un método **consumidor** (`.collect()`, `.sum()`, `.count()`, `.fold()`, `.find()` o un bucle `for`).

Distingue siempre las tres formas de obtener un iterador sobre una colección `v`:
- `v.iter()`: produce referencias inmutables `&T` (no consume `v`).
- `v.iter_mut()`: produce referencias mutables `&mut T`.
- `v.into_iter()`: toma ownership y produce valores `T` (consume `v`).

Entre los adaptadores y consumidores más útiles destacan:
- `.map(|x| ...)`: transforma cada elemento.
- `.filter(|x| ...)`: conserva solo los elementos que cumplen la condición (recibe `&&T` cuando viene de `.iter()`, por lo que a menudo verás `**x` o desestructuración `|&x|`).
- `.enumerate()`: entrega pares `(indice, elemento)`.
- `.zip(otro_iter)`: empareja elementos de dos iteradores hasta que el más corto termine.
- `.fold(inicial, |acc, x| ...)`: reduce toda la secuencia a un único valor acumulado.
- `.collect()`: materializa el resultado en un `Vec`, `String` o `HashMap` (normalmente anotando el tipo destino en `let salida: Vec<_> = ...`).

**Comparación / Errores comunes**:
- **`.iter()` vs `.into_iter()`**: usa `.iter()` cuando necesites conservar la colección original; usa `.into_iter()` cuando quieras transferir sus elementos sin clonarlos.
- **Error común**: escribir `v.iter().map(|x| x * 2);` esperando que ocurra algo sin llamar a un consumidor al final (el compilador advierte *iterators are lazy and do nothing unless consumed*).
- **Error común**: olvidar anotar el tipo destino al usar `.collect()` (`let res: Vec<i32> = ...` o `.collect::<Vec<i32>>()`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Origen perezoso**: `[1, 2, 3, 4].iter()` crea la tubería sin asignar memoria adicional.
2. **Paso 2 — Filtro**: `.filter(|&&n| n % 2 == 0)` deja pasar únicamente `&2` y `&4`.
3. **Paso 3 — Transformación**: `.map(|&n| n * n)` proyecta `4` y `16` elemento a elemento.
4. **Paso 4 — Consumidor `.sum()`**: tira de la cadena y acumula `20` en un solo recorrido.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Cadena `filter` + `map` + `collect` vs `fold`*
```rust
fn main() {
    let nums = [1, 2, 3, 4, 5, 6];
    let pares_dobles: Vec<i32> = nums.iter()
        .filter(|&&n| n % 2 == 0)
        .map(|&n| n * 2)
        .collect();

    let producto = [2, 3, 4].iter().fold(1, |acc, &x| acc * x);
    println!("Pares dobles: {:?} | Producto: {}", pares_dobles, producto);
}
```
- `expectedOutput`:
```text
Pares dobles: [4, 8, 12] | Producto: 24
```

2. *`enumerate()` y `zip()` emparejando secuencias*
```rust
fn main() {
    let nombres = ["Ana", "Luis", "Eva"];
    let notas = [9, 7, 10];

    for (i, (nombre, nota)) in nombres.iter().zip(notas.iter()).enumerate() {
        println!("#{} {} -> {}", i + 1, nombre, nota);
    }
}
```
- `expectedOutput`:
```text
#1 Ana -> 9
#2 Luis -> 7
#3 Eva -> 10
```

**Ejercicios prácticos**:

1. **`rust-u6-l2-ex1` — Filtrar y sumar con `filter`, `map` y `sum`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Encadenar `.iter()`, `.filter()`, `.map()` y `.sum()`.
   - **Enunciado**: Dado `let valores = [1, 2, 3, 4, 5];`, calcula la suma de los cuadrados de los números impares (`1^2 + 3^2 + 5^2 = 35`) usando iteradores sin bucle `for`, e imprime `Suma impares^2: 35`.
   - **initialCode**:
```rust
fn main() {
    let valores = [1, 2, 3, 4, 5];
    let total: i32 = 0; // Reemplaza con la cadena de iteradores
    println!("Suma impares^2: {}", total);
}
```
   - **expectedOutput**: `Suma impares^2: 35`
   - **Validación**: `mustContain: [".iter()", ".filter(", ".map(", ".sum()"]`, `mustNotContain: ["for "]`.
   - **hint**: `valores.iter().filter(|&&n| n % 2 != 0).map(|&n| n * n).sum()`.

2. **`rust-u6-l2-ex2` — Combinar `zip` y `collect`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Emparejar dos arreglos con `.zip()`, formatearlos con `.map()` y recogerlos en `Vec<String>`.
   - **Enunciado**: Empareja `claves = ["host", "port"]` y `valores = ["localhost", "8080"]` usando `.zip()`, transfórmalos con `.map(|(k, v)| format!("{}={}", k, v))` y recógelos con `.collect()` en `Vec<String>`. Imprime `["host=localhost", "port=8080"]`.
   - **initialCode**:
```rust
fn main() {
    let claves = ["host", "port"];
    let valores = ["localhost", "8080"];
    // Usa zip, map y collect
}
```
   - **expectedOutput**: `["host=localhost", "port=8080"]`
   - **Validación**: `mustContain: [".zip(", ".map(", ".collect()"]`.
   - **hint**: `let pares: Vec<String> = claves.iter().zip(valores.iter()).map(|(k, v)| format!("{}={}", k, v)).collect();`.

3. **`rust-u6-l2-ex3` — Reparar iterador perezoso, `collect` sin tipo y `into_iter`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un `collect()` sin anotación de tipo y cambiar `.into_iter()` por `.iter()` cuando la colección original aún se necesita después.
   - **Enunciado**: El código siguiente falla porque `into_iter()` mueve `palabras` impidiendo usar `palabras.len()` después, y `collect()` no tiene tipo inferido. Cambia `into_iter()` a `iter()`, anota `Vec<String>` en `mayus` e imprime `Total originales: 2 -> ["RUST", "CORE"]`.
   - **initialCode**:
```rust
fn main() {
    let palabras = vec![String::from("rust"), String::from("core")];
    let mayus = palabras.into_iter().map(|s| s.to_uppercase()).collect();
    println!("Total originales: {} -> {:?}", palabras.len(), mayus);
}
```
   - **expectedOutput**: `Total originales: 2 -> ["RUST", "CORE"]`
   - **Validación**: `mustContain: [".iter()", "Vec<String>"]`, `mustNotContain: [".into_iter()"]`.
   - **hint**: `let mayus: Vec<String> = palabras.iter().map(|s| s.to_uppercase()).collect();`.

4. **`rust-u6-l2-ex4` — Acumular con `fold` y `enumerate`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `.iter().enumerate()` con `.fold()` para construir un resumen ponderado.
   - **Enunciado**: Dado `let puntos = [10, 20, 30];`, usa `.iter().enumerate().fold(0, |acc, (i, &p)| acc + ((i as i32 + 1) * p))` para calcular `1*10 + 2*20 + 3*30 = 140`. Imprime `Puntuación ponderada: 140`.
   - **initialCode**:
```rust
fn main() {
    let puntos = [10, 20, 30];
    // Calcula el total ponderado usando enumerate() y fold()
}
```
   - **expectedOutput**: `Puntuación ponderada: 140`
   - **Validación**: `mustContain: [".enumerate()", ".fold("]`.
   - **hint**: Recuerda convertir el índice `usize` con `i as i32 + 1` antes de multiplicarlo por `p`.

---

#### Lección U6-L03: Smart pointers

- **Código**: `U6-L03`
- **Título**: Smart pointers
- **previousTitles**: `[]` *(lección nueva sobre `Box<T>`, `Rc<T>` y `RefCell<T>`)*
- **Duración estimada**: 35 min
- **xpReward**: 40
- **Prerequisito**: `U6-L02`

**Objetivo pedagógico y Contexto práctico**:
Superar las restricciones de tamaño recursivo, propiedad única y mutabilidad estática en un solo hilo usando punteros inteligentes de `std`: `Box<T>`, `Rc<T>`, `RefCell<T>` y su combinación `Rc<RefCell<T>>`. En árboles, grafos, cachés locales o patrones observador sin hilos, estas herramientas mantienen la seguridad de memoria cuando el grafo de propiedad no es estrictamente jerárquico.

**Teoría detallada**:
Un *smart pointer* es una estructura que actúa como un puntero pero posee metadatos y capacidades adicionales (como liberar recursos vía `Drop` o permitir acceso vía `Deref`). Los tres pilares para un solo hilo son:

1. **`Box<T>`**: asigna un valor `T` en el **heap** manteniendo un único dueño en el stack. Su tamaño siempre es conocido (el de un puntero), lo que permite definir **tipos recursivos** como una lista enlazada o un árbol (`enum Lista { Nodo(i32, Box<Lista>), Fin }`), imposibles de calcular en tamaño sin indirección.
2. **`Rc<T>` (*Reference Counted*)**: permite **múltiples dueños compartidos** de un dato inmutable en un mismo hilo (`use std::rc::Rc;`). Al llamar a `Rc::clone(&a)` solo incrementa un contador de referencias (`Rc::strong_count`), sin copiar el dato; el valor se libera cuando el contador cae a `0`.
3. **`RefCell<T>` (mutabilidad interior)**: aplica las reglas de préstamo (*borrowing*) en **tiempo de ejecución** en lugar de compilación (`use std::cell::RefCell;`). Con `.borrow()` obtienes múltiples lecturas inmutables y con `.borrow_mut()` una escritura exclusiva; si violas las reglas en ejecución, hace `panic!`.

Combinando ambos en **`Rc<RefCell<T>>`**, múltiples dueños pueden compartir y modificar el mismo estado dentro de un único hilo.

**Comparación / Errores comunes**:
- **`Box<T>` vs `Rc<T>` vs `RefCell<T>`**: `Box` = dueño único en heap; `Rc` = múltiples dueños inmutables; `RefCell` = mutabilidad interior verificada en ejecución.
- **Error común**: definir un `enum` recursivo sin `Box` (`recursive type has infinite size`).
- **Error común**: mantener vivo un `borrow()` y pedir `borrow_mut()` simultáneamente sobre la misma `RefCell` (provoca `panic: already borrowed`).
- **Nota importante**: `Rc` y `RefCell` no son seguros entre hilos (para hilos usarás `Arc` y `Mutex` en la Unidad 7).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Indirección con `Box<T>`**: `Nodo(1, Box::new(Nodo(2, Box::new(Fin))))` tiene tamaño fijo en stack porque `Box` es solo un puntero al heap.
2. **Paso 2 — Conteo con `Rc<T>`**: `let b = Rc::clone(&a);` sube `strong_count` de `1` a `2`; al caer `b`, baja a `1`.
3. **Paso 3 — Préstamo dinámico en `RefCell<T>`**: `.borrow_mut()` marca temporalmente un estado de escritura y se libera al cerrar su ámbito `{ ... }`.
4. **Paso 4 — Composición `Rc<RefCell<T>>`**: dos variables `p1` y `p2` apuntan al mismo vector mutable compartido.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Lista recursiva con `Box<T>` y conteo compartido con `Rc<T>`*
```rust
use std::rc::Rc;

enum Lista {
    Nodo(i32, Box<Lista>),
    Fin,
}

fn sumar(l: &Lista) -> i32 {
    match l {
        Lista::Nodo(v, sig) => v + sumar(sig),
        Lista::Fin => 0,
    }
}

fn main() {
    let lista = Lista::Nodo(10, Box::new(Lista::Nodo(20, Box::new(Lista::Fin))));
    println!("Suma lista: {}", sumar(&lista));

    let a = Rc::new(String::from("compartido"));
    let b = Rc::clone(&a);
    println!("Rc texto='{}', cuentas={}", b, Rc::strong_count(&a));
}
```
- `expectedOutput`:
```text
Suma lista: 30
Rc texto='compartido', cuentas=2
```

2. *Mutabilidad compartida en un hilo con `Rc<RefCell<T>>`*
```rust
use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let registro = Rc::new(RefCell::new(vec![1, 2]));
    let copia_a = Rc::clone(&registro);
    let copia_b = Rc::clone(&registro);

    copia_a.borrow_mut().push(3);
    copia_b.borrow_mut().push(4);

    println!("Contenido compartido: {:?}", registro.borrow());
}
```
- `expectedOutput`:
```text
Contenido compartido: [1, 2, 3, 4]
```

**Ejercicios prácticos**:

1. **`rust-u6-l3-ex1` — Alojar en heap con `Box<T>` y árbol binario mínimo** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `Box::new` para romper recursión infinita en un `enum`.
   - **Enunciado**: Completa `enum Expr { Valor(i32), Doble(Box<Expr>) }` y la función `evaluar(e: &Expr) -> i32` (`Valor(n) => *n`, `Doble(inner) => 2 * evaluar(inner)`). Evalúa `Expr::Doble(Box::new(Expr::Valor(21)))` e imprime `Resultado: 42`.
   - **initialCode**:
```rust
enum Expr {
    Valor(i32),
    Doble(Box<Expr>),
}

fn evaluar(e: &Expr) -> i32 {
    // Evalúa Expr recursivamente
    0
}

fn main() {
    let e = Expr::Doble(Box::new(Expr::Valor(21)));
    println!("Resultado: {}", evaluar(&e));
}
```
   - **expectedOutput**: `Resultado: 42`
   - **Validación**: `mustContain: ["Box<Expr>", "Box::new(", "match e"]`.
   - **hint**: `match e { Expr::Valor(n) => *n, Expr::Doble(sub) => 2 * evaluar(sub) }`.

2. **`rust-u6-l3-ex2` — Observar el ciclo de vida de `Rc::strong_count`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Compartir ownership con `Rc::clone` y observar cómo sube y baja `strong_count`.
   - **Enunciado**: Crea `let base = Rc::new(String::from("núcleo"));`. Imprime `Inicial: 1`. Luego crea `let c1 = Rc::clone(&base);` e imprime `Con c1: 2`. Dentro de un bloque `{ let c2 = Rc::clone(&base); ... }`, imprime `Dentro bloque: 3`. Al salir del bloque, imprime `Tras bloque: 2`.
   - **initialCode**:
```rust
use std::rc::Rc;

fn main() {
    let base = Rc::new(String::from("núcleo"));
    // Crea los clones y muestra Rc::strong_count(&base) en cada etapa
}
```
   - **expectedOutput**:
```text
Inicial: 1
Con c1: 2
Dentro bloque: 3
Tras bloque: 2
```
   - **Validación**: `mustContain: ["Rc::new(", "Rc::clone(&base)", "Rc::strong_count(&base)"]`.
   - **hint**: Al cerrarse `{ ... }`, `c2` ejecuta `drop` automáticamente y reduce el contador de 3 a 2.

3. **`rust-u6-l3-ex3` — Reparar doble préstamo activo en `RefCell<T>`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Evitar `panic` de *already borrowed* limitando el alcance de un `borrow()` antes de llamar a `borrow_mut()`.
   - **Enunciado**: El siguiente programa compila, pero entra en `panic` al ejecutar porque `lectura` (`caja.borrow()`) sigue viva cuando se solicita `caja.borrow_mut()`. Limita `lectura` dentro de un bloque `{ ... }` (o usa `*caja.borrow()` directamente antes) para que el préstamo inmutable termine antes de mutar, imprimiendo:
     `Antes: 10`
     `Después: 25`
   - **initialCode**:
```rust
use std::cell::RefCell;

fn main() {
    let caja = RefCell::new(10);
    let lectura = caja.borrow();
    println!("Antes: {}", *lectura);
    *caja.borrow_mut() += 15;
    println!("Después: {}", *caja.borrow());
}
```
   - **expectedOutput**:
```text
Antes: 10
Después: 25
```
   - **Validación**: `mustContain: ["RefCell::new(10)", ".borrow_mut()"]`.
   - **hint**: Puedes encerrar `let lectura = caja.borrow(); println!("Antes: {}", *lectura);` entre llaves `{ ... }` o llamar `drop(lectura);` antes de `borrow_mut()`.

4. **`rust-u6-l3-ex4` — Contador compartido con `Rc<RefCell<u32>>`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `Rc<RefCell<T>>` con una `struct` cuyos dos componentes actualizan un mismo contador compartido.
   - **Enunciado**: Define `struct Trabajador { visitas: Rc<RefCell<u32>> }` con `fn registrar(&self) { *self.visitas.borrow_mut() += 1; }`. En `main`, crea `let total = Rc::new(RefCell::new(0));` y dos trabajadores `t1` y `t2` clonando el `Rc`. Llama `t1.registrar()`, `t2.registrar()`, `t1.registrar()` e imprime `Visitas totales: 3`.
   - **initialCode**:
```rust
use std::cell::RefCell;
use std::rc::Rc;

struct Trabajador {
    visitas: Rc<RefCell<u32>>,
}

// Implementa registrar(&self)

fn main() {
    let total = Rc::new(RefCell::new(0));
    // Crea t1 y t2 compartiendo total, registra 3 visitas en total e imprime
}
```
   - **expectedOutput**: `Visitas totales: 3`
   - **Validación**: `mustContain: ["Rc<RefCell<u32>>", "borrow_mut()", "Rc::clone(&total)"]`.
   - **hint**: `t1` y `t2` reciben `Rc::clone(&total)`, y al final lees `*total.borrow()`.

---

#### Lección U6-L04: Polimorfismo dinámico con `dyn Trait` y `Box<dyn Trait>`

- **Código**: `U6-L04`
- **Título**: Polimorfismo dinámico con `dyn Trait` y `Box<dyn Trait>`
- **previousTitles**: `[]` *(lección nueva sobre despacho dinámico y trait objects)*
- **Duración estimada**: 35 min
- **xpReward**: 45
- **Prerequisito**: `U6-L03`

**Objetivo pedagógico y Contexto práctico**:
Modelar colecciones heterogéneas y puntos de extensión en tiempo de ejecución usando *trait objects* (`&dyn Trait` y `Box<dyn Trait>`), comprendiendo la diferencia entre despacho estático y despacho dinámico y las reglas esenciales de *object safety* (*dyn compatibility*). En sistemas de plugins, canales de notificación, reglas de validación o tuberías de transformación configurables, `Vec<Box<dyn Trait>>` permite almacenar tipos distintos bajo un mismo contrato uniforme.

**Teoría detallada**:
En la Unidad 5 viste genéricos (`<T: MiTrait>`) y `impl MiTrait`, que resuelven el tipo concreto en tiempo de compilación (**despacho estático** o monomorfización). Sin embargo, un `Vec<T>` exige que todos sus elementos tengan exactamente el mismo tamaño y tipo concreto. ¿Cómo guardas un `Email` y un `Sms` en el mismo vector?

Con **objetos de trait (*trait objects*)** mediante la palabra clave `dyn`:
1. **`&dyn MiTrait`**: referencia prestada (*fat pointer*) compuesta por dos punteros: uno hacia los datos del objeto concreto y otro hacia su **vtable** (tabla virtual de métodos en tiempo de ejecución). No requiere asignación en heap ni conoce el tamaño concreto en compilación (`!Sized`).
2. **`Box<dyn MiTrait>`**: puntero propietario en el heap que permite devolver distintos tipos concretos desde un `if`/`match` o construir colecciones heterogéneas como `Vec<Box<dyn Notificador>>`.

Para que un trait pueda usarse como `dyn MiTrait` debe ser ***object safe*** (*dyn-compatible*):
- Sus métodos no pueden devolver `Self` (porque el compilador desconoce el tamaño de `Self` detrás de `dyn`).
- Sus métodos no pueden tener parámetros de tipo genérico propios (como `fn procesar<T>(&self, x: T)`), ya que una `vtable` tiene un número fijo de entradas.
- Todos los métodos invocables deben recibir `self` mediante referencia o puntero (`&self`, `&mut self`, `Box<Self>`).

**Comparación / Errores comunes**:
- **Despacho estático (`<T: Trait>`, `impl Trait`) vs Despacho dinámico (`&dyn Trait`, `Box<dyn Trait>`)**: el estático evita indirecciones y permite optimización *inline*, pero impide mezclar tipos distintos en un mismo `Vec` o devolver dos structs distintas desde una misma función; el dinámico aporta heterogeneidad con el pequeño coste de una consulta en `vtable`.
- **Error común**: intentar devolver dos tipos distintos (`StructA` y `StructB`) bajo `-> impl MiTrait` (solución: `-> Box<dyn MiTrait>`).
- **Error común**: escribir `Vec<dyn MiTrait>` directamente sin envolverlo en `&dyn MiTrait` o `Box<dyn MiTrait>` (`dyn MiTrait` no tiene tamaño conocido en compilación).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Fat pointer (`&dyn Trait`)**: guarda `[puntero a datos | puntero a vtable]`, permitiendo llamar `canal.enviar(...)` sin conocer la struct concreta.
2. **Paso 2 — Colección heterogénea (`Vec<Box<dyn Trait>>`)**: cada elemento del `Vec` mide igual (un *fat pointer* en stack/vec) mientras los datos reales viven en el heap.
3. **Paso 3 — Retorno polimórfico**: `if condicion { Box::new(TipoA) } else { Box::new(TipoB) }` resuelve el tipo en ejecución.
4. **Paso 4 — Regla *object safety***: devolver `-> Self` o usar `<U>` en un método del trait impide construir una `vtable` fija para `dyn Trait`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Colección heterogénea con `Vec<Box<dyn Notificador>>`*
```rust
trait Notificador {
    fn enviar(&self, mensaje: &str);
}

struct Email {
    destino: String,
}

impl Notificador for Email {
    fn enviar(&self, mensaje: &str) {
        println!("[Email -> {}] {}", self.destino, mensaje);
    }
}

struct Sms {
    numero: String,
}

impl Notificador for Sms {
    fn enviar(&self, mensaje: &str) {
        println!("[SMS -> {}] {}", self.numero, mensaje);
    }
}

fn main() {
    let canales: Vec<Box<dyn Notificador>> = vec![
        Box::new(Email { destino: String::from("ana@dev.io") }),
        Box::new(Sms { numero: String::from("+5491100") }),
    ];

    for canal in &canales {
        canal.enviar("Despliegue completado");
    }
}
```
- `expectedOutput`:
```text
[Email -> ana@dev.io] Despliegue completado
[SMS -> +5491100] Despliegue completado
```

2. *Retorno dinámico `Result<Box<dyn Operacion>, ...>` y préstamo `&dyn Operacion`*
```rust
trait Operacion {
    fn nombre(&self) -> &str;
    fn aplicar(&self, x: i32) -> i32;
}

struct Sumar(i32);
impl Operacion for Sumar {
    fn nombre(&self) -> &str { "sumar" }
    fn aplicar(&self, x: i32) -> i32 { x + self.0 }
}

struct Multiplicar(i32);
impl Operacion for Multiplicar {
    fn nombre(&self) -> &str { "multiplicar" }
    fn aplicar(&self, x: i32) -> i32 { x * self.0 }
}

fn elegir_operacion(codigo: &str) -> Result<Box<dyn Operacion>, &'static str> {
    match codigo {
        "inc" => Ok(Box::new(Sumar(5))),
        "doble" => Ok(Box::new(Multiplicar(2))),
        _ => Err("operación desconocida"),
    }
}

fn ejecutar_con_ref(op: &dyn Operacion, valor: i32) {
    println!("{}({}) = {}", op.nombre(), valor, op.aplicar(valor));
}

fn main() {
    for cod in ["inc", "doble"] {
        let op = elegir_operacion(cod).unwrap();
        ejecutar_con_ref(op.as_ref(), 10);
    }
}
```
- `expectedOutput`:
```text
sumar(10) = 15
multiplicar(10) = 20
```

**Ejercicios prácticos**:

1. **`rust-u6-l4-ex1` — Función polimórfica con `&dyn Alerta`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar un parámetro `&dyn Trait` y pasarlo desde dos tipos concretos sin alojar en heap.
   - **Enunciado**: Dado el trait `Alerta` y las structs `ErrorRed` y `AvisoDisco`, implementa `fn imprimir_alerta(a: &dyn Alerta)` para que imprima `ALERTA: <mensaje>`. En `main`, invócala con `&e` y `&d`.
   - **initialCode**:
```rust
trait Alerta {
    fn mensaje(&self) -> String;
}

struct ErrorRed(u16);
impl Alerta for ErrorRed {
    fn mensaje(&self) -> String {
        format!("Red HTTP {}", self.0)
    }
}

struct AvisoDisco(u8);
impl Alerta for AvisoDisco {
    fn mensaje(&self) -> String {
        format!("Disco al {}%", self.0)
    }
}

// Implementa fn imprimir_alerta(a: &dyn Alerta)

fn main() {
    let e = ErrorRed(503);
    let d = AvisoDisco(92);
    imprimir_alerta(&e);
    imprimir_alerta(&d);
}
```
   - **expectedOutput**:
```text
ALERTA: Red HTTP 503
ALERTA: Disco al 92%
```
   - **Validación**: `mustContain: ["&dyn Alerta", "a.mensaje()"]`.
   - **hint**: `fn imprimir_alerta(a: &dyn Alerta) { println!("ALERTA: {}", a.mensaje()); }`.

2. **`rust-u6-l4-ex2` — Sumar áreas en `Vec<Box<dyn Figura>>`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Construir un `Vec<Box<dyn Trait>>` heterogéneo e iterar sus elementos con `.iter().map(...).sum()`.
   - **Enunciado**: Dado `trait Figura { fn area(&self) -> f64; }` junto a `Cuadrado(f64)` y `Rectangulo(f64, f64)`, crea `figuras: Vec<Box<dyn Figura>>` con `Cuadrado(3.0)`, `Rectangulo(4.0, 2.5)` y `Cuadrado(2.0)`. Calcula la suma total de áreas usando `.iter().map(|f| f.area()).sum()` e imprime `Área total: 23.0`.
   - **initialCode**:
```rust
trait Figura {
    fn area(&self) -> f64;
}

struct Cuadrado(f64);
impl Figura for Cuadrado {
    fn area(&self) -> f64 { self.0 * self.0 }
}

struct Rectangulo(f64, f64);
impl Figura for Rectangulo {
    fn area(&self) -> f64 { self.0 * self.1 }
}

fn main() {
    // Crea figuras: Vec<Box<dyn Figura>>, suma sus áreas e imprime "Área total: {:.1}"
}
```
   - **expectedOutput**: `Área total: 23.0`
   - **Validación**: `mustContain: ["Vec<Box<dyn Figura>>", "Box::new(", ".area()"]`.
   - **hint**: `let figuras: Vec<Box<dyn Figura>> = vec![Box::new(Cuadrado(3.0)), Box::new(Rectangulo(4.0, 2.5)), Box::new(Cuadrado(2.0))];`.

3. **`rust-u6-l4-ex3` — Corregir retorno heterogéneo cambiando `impl Trait` por `Box<dyn Trait>`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Diagnosticar por qué `-> impl Filtro` rechaza dos tipos distintos en `if/else` y migrar a `-> Box<dyn Filtro>`.
   - **Enunciado**: El código siguiente no compila porque `crear_filtro` devuelve `-> impl Filtro` pero sus dos ramas retornan tipos diferentes (`Prefijo` y `MinLongitud`). Cambia el retorno a `-> Box<dyn Filtro>` y envuelve cada valor en `Box::new(...)` para imprimir `f1=true | f2=false`.
   - **initialCode**:
```rust
trait Filtro {
    fn cumple(&self, texto: &str) -> bool;
}

struct Prefijo(&'static str);
impl Filtro for Prefijo {
    fn cumple(&self, texto: &str) -> bool {
        texto.starts_with(self.0)
    }
}

struct MinLongitud(usize);
impl Filtro for MinLongitud {
    fn cumple(&self, texto: &str) -> bool {
        texto.len() >= self.0
    }
}

fn crear_filtro(tipo: &str) -> impl Filtro {
    if tipo == "prefijo" {
        Prefijo("rust")
    } else {
        MinLongitud(6)
    }
}

fn main() {
    let f1 = crear_filtro("prefijo");
    let f2 = crear_filtro("largo");
    println!("f1={} | f2={}", f1.cumple("rustacean"), f2.cumple("hola"));
}
```
   - **expectedOutput**: `f1=true | f2=false`
   - **Validación**: `mustContain: ["-> Box<dyn Filtro>", "Box::new(Prefijo", "Box::new(MinLongitud"]`.
   - **hint**: En la firma usa `-> Box<dyn Filtro>` y devuelve `Box::new(Prefijo("rust"))` en la rama `if` y `Box::new(MinLongitud(6))` en `else`.

4. **`rust-u6-l4-ex4` — Tubería dinámica de pasos de texto (`Vec<Box<dyn PasoTexto>>`)** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Encadenar transformaciones heterogéneas en tiempo de ejecución mediante trait objects.
   - **Enunciado**: Define `trait PasoTexto { fn transformar(&self, entrada: String) -> String; }` con dos implementaciones: `Recortar` (elimina espacios con `.trim().to_string()`) y `Prefijo(&'static str)` (antepone `self.0` con `format!("{}{}", self.0, entrada)`). En `main`, construye `pasos: Vec<Box<dyn PasoTexto>>` con `[Recortar, Prefijo("[OK] ")]`, aplícalos secuencialmente sobre `String::from("  compilado  ")` e imprime `[OK] compilado`.
   - **initialCode**:
```rust
trait PasoTexto {
    fn transformar(&self, entrada: String) -> String;
}

// Define Recortar y Prefijo e implementa PasoTexto para ambos

fn main() {
    let pasos: Vec<Box<dyn PasoTexto>> = vec![
        Box::new(Recortar),
        Box::new(Prefijo("[OK] ")),
    ];

    let mut texto = String::from("  compilado  ");
    for paso in &pasos {
        texto = paso.transformar(texto);
    }
    println!("{}", texto);
}
```
   - **expectedOutput**: `[OK] compilado`
   - **Validación**: `mustContain: ["struct Recortar", "struct Prefijo", "impl PasoTexto for Recortar", "impl PasoTexto for Prefijo"]`.
   - **hint**: `Recortar` es una *unit struct* (`struct Recortar;`) y su método devuelve `entrada.trim().to_string()`.

---

#### Examen de la Unidad 6: Closures, iteradores y smart pointers

- **ID del examen**: `rust-u6-exam`
- **Prerequisito**: `U6-L04`
- **Título**: Examen de la Unidad 6: Rust funcional y punteros inteligentes (`rust-funcional`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 7 (`concurrencia-y-ecosistema`)

##### Parte 1 — Teoría

1. **`rust-u6-q1`** *(Tema: Rasgos `Fn`, `FnMut`, `FnOnce`)*
   - **Enunciado**: Si una función de orden superior requiere que el closure pueda ejecutarse varias veces modificando una variable capturada del entorno, ¿qué rasgo debe pedir?
   - **Opciones**:
     - `A`: `Fn`
     - `B`: `FnOnce`
     - `C`: `Copy`
     - `D`: `FnMut`
   - **Respuesta correcta**: `D`
   - **Explicación**: `FnMut` permite múltiples llamadas mutando el estado capturado; `Fn` solo lee y `FnOnce` solo garantiza una invocación.

2. **`rust-u6-q2`** *(Tema: Pereza de iteradores)*
   - **Enunciado**: ¿Qué ocurre si escribes `vec![1, 2, 3].iter().map(|x| println!("{}", x));` sin nada más?
   - **Opciones**:
     - `A`: Se imprimen 1, 2 y 3 en orden inverso.
     - `B`: Se crea un vector nuevo con las impresiones.
     - `C`: No se imprime nada porque los iteradores en Rust son perezosos hasta que un consumidor los recorre.
     - `D`: El programa entra en `panic`.
   - **Respuesta correcta**: `C`
   - **Explicación**: `map` devuelve un adaptador perezoso; sin un consumidor como `.for_each(...)`, `.count()` o un bucle `for`, nunca avanza.

3. **`rust-u6-q3`** *(Tema: `.iter()` vs `.into_iter()`)*
   - **Enunciado**: ¿Qué diferencia produce usar `datos.into_iter()` frente a `datos.iter()` sobre un `Vec<String>`?
   - **Opciones**:
     - `A`: `into_iter()` consume `datos` y entrega `String` por valor; `iter()` presta `&String` dejando `datos` disponible.
     - `B`: `into_iter()` devuelve referencias mutables `&mut String`.
     - `C`: `iter()` clona cada `String` automáticamente.
     - `D`: No hay diferencia cuando `T` es `String`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `into_iter()` transfiere ownership de los elementos fuera del vector, mientras `iter()` solo presta referencias.

4. **`rust-u6-q4`** *(Tema: `Box<T>` y tipos recursivos)*
   - **Enunciado**: ¿Por qué `enum Nodo { Valor(i32, Nodo), Fin }` no compila sin envolver el campo recursivo en `Box<Nodo>`?
   - **Opciones**:
     - `A`: Porque `enum` no puede tener más de una variante.
     - `B`: Porque el compilador necesita conocer el tamaño exacto en bytes del tipo en compilación, y una recursión directa tendría tamaño infinito.
     - `C`: Porque los enteros `i32` requieren heap.
     - `D`: Porque `Box` habilita la clonación automática.
   - **Respuesta correcta**: `B`
   - **Explicación**: `Box<Nodo>` tiene el tamaño fijo de un puntero independientemente de cuán profunda sea la estructura en el heap.

5. **`rust-u6-q5`** *(Tema: `Rc<T>` y `RefCell<T>`)*
   - **Enunciado**: ¿Qué verifica `RefCell<T>` en tiempo de ejecución en lugar de compilación?
   - **Opciones**:
     - `A`: Que nunca existan préstamos mutables simultáneos ni un préstamo mutable conviviendo con lecturas activas.
     - `B`: Que el código pueda ejecutarse en múltiples hilos sin `Mutex`.
     - `C`: Que los índices de un arreglo sean positivos.
     - `D`: Que un closure implemente `FnOnce`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `RefCell` traslada las reglas de préstamo del *borrow checker* a tiempo de ejecución en un solo hilo.

6. **`rust-u6-q6`** *(Tema: Despacho estático vs dinámico con `dyn Trait`)*
   - **Enunciado**: ¿Cuándo necesitas usar `Vec<Box<dyn Notificador>>` en lugar de un genérico `Vec<T>` con `T: Notificador`?
   - **Opciones**:
     - `A`: Cuando todos los elementos del vector tienen el mismo tipo concreto.
     - `B`: Cuando quieres evitar usar referencias o punteros en tu programa.
     - `C`: Cuando el mismo vector debe almacenar simultáneamente distintos tipos concretos que implementan `Notificador`.
     - `D`: Cuando `Notificador` requiere hilos paralelos con `Mutex`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Un `Vec<T>` homogéneo solo acepta un único tipo `T`; `Box<dyn Notificador>` encapsula tipos concretos distintos detrás de un puntero de tamaño uniforme.

7. **`rust-u6-q7`** *(Tema: Object safety en `dyn Trait`)*
   - **Enunciado**: ¿Cuál de estas firmas dentro de `trait MiTrait` impide usarlo como objeto de trait `dyn MiTrait`?
   - **Opciones**:
     - `A`: `fn nombre(&self) -> &str;`
     - `B`: `fn procesar(&mut self, valor: i32);`
     - `C`: `fn activo(&self) -> bool { true }`
     - `D`: `fn duplicar(&self) -> Self;`
   - **Respuesta correcta**: `D`
   - **Explicación**: Devolver `Self` por valor requiere conocer su tamaño en compilación, lo cual viola la regla de *object safety* cuando el tipo concreto queda oculto tras `dyn`.

##### Parte 2 — Práctica

1. **`rust-u6-p1` — Tubería funcional sin asignaciones intermedias**
   - **Habilidad evaluada**: Combinar closure, `.iter()`, `.filter()`, `.map()` y `.fold()` sobre un slice.
   - **Enunciado**: Define `procesar_lote(datos: &[i32], umbral: i32) -> i32` usando iteradores: quédate con los valores `>= umbral`, multiplícalos por `2` y súmalos usando `.fold(0, |acc, x| acc + x)` (o `.sum()`). En `main`, evalúa `&[3, 10, 5, 12, 8]` con `umbral = 8` e imprime `Total procesado: 60`.
   - **initialCode**:
```rust
fn procesar_lote(datos: &[i32], umbral: i32) -> i32 {
    // Usa iter(), filter(), map() y fold() o sum()
    0
}

fn main() {
    let muestra = [3, 10, 5, 12, 8];
    println!("Total procesado: {}", procesar_lote(&muestra, 8));
}
```
   - **expectedOutput**: `Total procesado: 60`
   - **Validación**: `mustContain: [".iter()", ".filter(", ".map("]`.
   - **hint**: Los elementos `>= 8` son `10, 12, 8`; duplicados dan `20 + 24 + 16 = 60`.

2. **`rust-u6-p2` — Lista compartida mutable con `Rc<RefCell<Vec<&str>>>`**
   - **Habilidad evaluada**: Integrar `Rc<RefCell<T>>` entre dos dueños en un mismo hilo y recorrer el resultado.
   - **Enunciado**: Crea `let log = Rc::new(RefCell::new(Vec::<&str>::new()));`. Clona el `Rc` en `modulo_a` y `modulo_b`. Haz que `modulo_a` inserte `"inicio"` y `"carga"`, y `modulo_b` inserte `"fin"`. Imprime el vector completo desde `log.borrow()` como `["inicio", "carga", "fin"]`.
   - **initialCode**:
```rust
use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let log = Rc::new(RefCell::new(Vec::<&str>::new()));
    // Crea modulo_a y modulo_b con Rc::clone, agrega entradas e imprime log.borrow()
}
```
   - **expectedOutput**: `["inicio", "carga", "fin"]`
   - **Validación**: `mustContain: ["Rc::clone(&log)", ".borrow_mut().push(", ".borrow()"]`.
   - **hint**: `{ modulo_a.borrow_mut().push("inicio"); modulo_a.borrow_mut().push("carga"); }` y luego `modulo_b.borrow_mut().push("fin");`.

3. **`rust-u6-p3` — Evaluador de reglas heterogéneas con `Vec<Box<dyn Regla>>` e iteradores**
   - **Habilidad evaluada**: Combinar polimorfismo dinámico (`Vec<Box<dyn Trait>>`), closures e iteradores (`.iter().filter(...).count()`).
   - **Enunciado**: Define `trait Regla { fn evaluar(&self, valor: i32) -> bool; }` con tres implementaciones: `Minimo(i32)` (`valor >= self.0`), `EsPar` (`valor % 2 == 0`) y `MenorQue(i32)` (`valor < self.0`). Implementa `contar_aprobadas(reglas: &[Box<dyn Regla>], valor: i32) -> usize` usando `.iter().filter(|r| r.evaluar(valor)).count()`. En `main`, evalúa `24` y `7` sobre `[Minimo(10), EsPar, MenorQue(50)]`.
   - **initialCode**:
```rust
trait Regla {
    fn evaluar(&self, valor: i32) -> bool;
}

// Define Minimo, EsPar y MenorQue e implementa Regla para cada uno

fn contar_aprobadas(reglas: &[Box<dyn Regla>], valor: i32) -> usize {
    // Usa .iter().filter(...).count()
    0
}

fn main() {
    let reglas: Vec<Box<dyn Regla>> = vec![
        Box::new(Minimo(10)),
        Box::new(EsPar),
        Box::new(MenorQue(50)),
    ];
    println!("24 aprueba: {}/{}", contar_aprobadas(&reglas, 24), reglas.len());
    println!("7 aprueba: {}/{}", contar_aprobadas(&reglas, 7), reglas.len());
}
```
   - **expectedOutput**:
```text
24 aprueba: 3/3
7 aprueba: 1/3
```
   - **Validación**: `mustContain: ["&[Box<dyn Regla>]", ".iter()", ".filter(", ".count()"]`.
   - **hint**: `reglas.iter().filter(|r| r.evaluar(valor)).count()` recorre cada `Box<dyn Regla>` mediante deref automático al método `evaluar`.

---

### Unidad 7: Concurrencia, pruebas y dominio del ecosistema (`concurrencia-y-ecosistema`)

#### Lección U7-L01: Concurrencia sin miedo

- **Código**: `U7-L01`
- **Título**: Concurrencia sin miedo
- **previousTitles**: `["Iniciar un hilo de trabajo", "Nodo CONCURRENCY-26: Asimilación", "Esperar el resultado de un hilo", "Nodo CONCURRENCY-27: Asimilación", "Transferir ownership a un hilo con move", "Nodo CONCURRENCY-28: Asimilación", "Enviar mensajes entre hilos", "Nodo CONCURRENCY-29: Asimilación", "Compartir estado protegido con Mutex", "Nodo CONCURRENCY-30: Asimilación", "Practicar comunicación entre hilos", "MISIÓN 9: Autorización de Seguridad", "Integrar concurrencia con ownership", "MISIÓN 10: Brecha del Centinela"]`
- **Duración estimada**: 40 min
- **xpReward**: 45
- **Prerequisito**: Examen de la Unidad 6

**Objetivo pedagógico y Contexto práctico**:
Ejecutar trabajo paralelo seguro mediante `std::thread::spawn`, transferencia con `move`, sincronización determinista con `.join()`, paso de mensajes por canales (`std::sync::mpsc`) y estado compartido protegido con `Arc<Mutex<T>>`. En Rust, el sistema de tipos (`Send` y `Sync`) previene en compilación las carreras de datos antes de ejecutar un solo hilo.

**Teoría detallada**:
El compilador de Rust garantiza la llamada **concurrencia sin miedo** (*fearless concurrency*): si compartes referencias entre hilos de forma insegura, el código ni siquiera compila.

Las tres herramientas fundamentales de la biblioteca estándar para hilos son:
1. **`std::thread::spawn` y `.join()`**: inicia un hilo del sistema operativo con un closure `move || { ... }`. El `move` es obligatorio cuando el hilo utiliza variables locales porque el hilo podría sobrevivir al ámbito donde nació. Llamar a `handle.join().unwrap()` espera a que el hilo finalice y devuelve el valor retornado por su closure.
2. **Canales (`std::sync::mpsc`)**: implementan el modelo *múltiples productores, único consumidor*. `mpsc::channel()` devuelve `(tx, rx)`: el transmisor (`tx`, clonable con `tx.clone()`) envía valores con `.send(val)` y el receptor (`rx`) los recibe con `.recv()`.
3. **Estado compartido (`Arc<Mutex<T>>`)**: `Arc<T>` (*Atomic Reference Counted*) permite múltiples dueños seguros entre hilos (a diferencia de `Rc`, que no es atómico), y `Mutex<T>` garantiza exclusión mutua: un hilo llama a `.lock().unwrap()` para obtener acceso exclusivo mediante un *guard* que libera el candado automáticamente al salir de ámbito.

**Regla de sandbox y determinismo**: mantén un número reducido de hilos (2 a 4 hilos como máximo; límite del sandbox `RLIMIT_NPROC=24`) y espera siempre con `.join()` antes de imprimir resultados agregados para asegurar una salida 100 % determinista.

**Comparación / Errores comunes**:
- **`Rc<RefCell<T>>` vs `Arc<Mutex<T>>`**: `Rc`/`RefCell` son exclusivamente para un hilo; entre hilos debes usar `Arc`/`Mutex`.
- **Error común**: olvidar `move` en `thread::spawn(|| ...)` cuando el closure captura una variable local.
- **Error común**: olvidar llamar a `.join()` en el hilo principal, provocando que `main` termine antes de que el hilo secundario concluya su trabajo, o imprimir directamente dentro de múltiples hilos en orden no determinista.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `spawn(move || ...)`**: el hilo principal transfiere ownership de los datos capturados al nuevo hilo.
2. **Paso 2 — Canal `mpsc`**: el transmisor `tx` envía el resultado calculado hacia `rx` transfiriendo su ownership sin memoria compartida.
3. **Paso 3 — `Arc<Mutex<T>>`**: cada hilo recibe `Arc::clone(&estado)`, adquiere `.lock()`, actualiza el dato y suelta el candado al cerrar el bloque.
4. **Paso 4 — Sincronización con `.join()`**: `main` espera a que los 2–4 hilos trabajadores concluyan y recién entonces lee e imprime el total determinista.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Hilo con `move`, cálculo devuelto por `.join()` y canal `mpsc`*
```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let tarea = thread::spawn(|| 18 + 24);
    let suma = tarea.join().unwrap();

    let (tx, rx) = mpsc::channel();
    let mensaje = String::from("hilo completado");
    let productor = thread::spawn(move || {
        tx.send(mensaje).unwrap();
    });

    productor.join().unwrap();
    println!("Suma: {} | Canal: {}", suma, rx.recv().unwrap());
}
```
- `expectedOutput`:
```text
Suma: 42 | Canal: hilo completado
```

2. *Contador compartido determinista con `Arc<Mutex<i32>>` y 3 hilos*
```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let contador = Arc::new(Mutex::new(0));
    let mut hilos = Vec::new();

    for _ in 0..3 {
        let compartido = Arc::clone(&contador);
        hilos.push(thread::spawn(move || {
            let mut num = compartido.lock().unwrap();
            *num += 10;
        }));
    }

    for h in hilos {
        h.join().unwrap();
    }

    println!("Total acumulado: {}", *contador.lock().unwrap());
}
```
- `expectedOutput`:
```text
Total acumulado: 30
```

**Ejercicios prácticos**:

1. **`rust-u7-l1-ex1` — Recuperar valor calculado desde un hilo con `.join()`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Lanzar un hilo con `thread::spawn` y esperar su valor de retorno mediante `.join()`.
   - **Enunciado**: Crea un hilo que calcule el cuadrado de `9` (`9 * 9`), espera el resultado en `main` con `.join().unwrap()` e imprime `Resultado del hilo: 81`.
   - **initialCode**:
```rust
use std::thread;

fn main() {
    // Lanza un hilo que devuelva 9 * 9, haz join e imprime
}
```
   - **expectedOutput**: `Resultado del hilo: 81`
   - **Validación**: `mustContain: ["thread::spawn", ".join()"]`.
   - **hint**: `let h = thread::spawn(|| 9 * 9); println!("Resultado del hilo: {}", h.join().unwrap());`.

2. **`rust-u7-l1-ex2` — Enviar datos de 2 productores por canal `mpsc`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Clonar un transmisor `tx` para que 2 hilos envíen números y sumar lo recibido de forma determinista en `main`.
   - **Enunciado**: Crea un canal `mpsc::channel()`, clona `tx` en `tx2`, lanza un hilo que envíe `15` por `tx` y otro que envíe `25` por `tx2`. Espera ambos hilos con `.join().unwrap()`, suma los dos valores recibidos de `rx.recv().unwrap()` e imprime `Suma por canal: 40`.
   - **initialCode**:
```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    let tx2 = tx.clone();
    // Lanza dos hilos que envíen 15 y 25, espera con join y suma ambos mensajes
}
```
   - **expectedOutput**: `Suma por canal: 40`
   - **Validación**: `mustContain: ["mpsc::channel()", "tx.clone()", ".join()", "rx.recv()"]`.
   - **hint**: Aunque los dos mensajes lleguen en cualquier orden (`15` primero o `25` primero), sumarlos tras recibir ambos produce siempre `40`.

3. **`rust-u7-l1-ex3` — Reparar captura sin `move` y sincronización faltante** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir el error de lifetime en `thread::spawn` añadiendo `move`, y añadir `.join()` para evitar que `main` lea `total` antes de tiempo.
   - **Enunciado**: El código siguiente falla al compilar porque los hilos capturan `copia` sin `move`, y además imprime `total` antes de esperar a los 2 hilos. Añade `move` y guarda los handles para hacer `.join().unwrap()` antes de imprimir `Total final: 12`.
   - **initialCode**:
```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let total = Arc::new(Mutex::new(10));
    for _ in 0..2 {
        let copia = Arc::clone(&total);
        thread::spawn(|| {
            *copia.lock().unwrap() += 1;
        });
    }
    println!("Total final: {}", *total.lock().unwrap());
}
```
   - **expectedOutput**: `Total final: 12`
   - **Validación**: `mustContain: ["spawn(move ||", ".join()"]`.
   - **hint**: Guarda cada `JoinHandle` en `let mut hilos = Vec::new();` y recórrelo con `for h in hilos { h.join().unwrap(); }` antes del `println!`.

4. **`rust-u7-l1-ex4` — Dividir carga entre 2 hilos con `Arc<Mutex<i32>>`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Procesar dos mitades de un arreglo estático en 2 hilos con `move` y acumular de manera segura en `Arc<Mutex<i32>>`.
   - **Enunciado**: Dado `let datos = [2, 4, 6, 8];`, crea `let suma_total = Arc::new(Mutex::new(0));`. Lanza 2 hilos (uno con `vec![2, 4]` o los dos primeros elementos, y otro con los dos últimos `[6, 8]`, movidos dentro del closure) para que cada hilo sume su parte y la agregue al `Mutex`. Haz `.join()` de ambos hilos e imprime `Suma paralela: 20`.
   - **initialCode**:
```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let parte1 = vec![2, 4];
    let parte2 = vec![6, 8];
    let suma_total = Arc::new(Mutex::new(0));
    // Lanza 2 hilos moviendo parte1 y parte2, suma en suma_total, haz join e imprime
}
```
   - **expectedOutput**: `Suma paralela: 20`
   - **Validación**: `mustContain: ["Arc::new(Mutex::new(0))", "Arc::clone(&suma_total)", "spawn(move ||", ".join()"]`.
   - **hint**: En cada hilo calcula `let parcial: i32 = parte.iter().sum(); *guard.lock().unwrap() += parcial;`.

---

#### Lección U7-L02: Pruebas y aserciones confiables

- **Código**: `U7-L02`
- **Título**: Pruebas y aserciones confiables
- **previousTitles**: `[]` *(lección nueva sobre aserciones, Arrange-Act-Assert y `cargo test`)*
- **Duración estimada**: 30 min
- **xpReward**: 40
- **Prerequisito**: `U7-L01`

**Objetivo pedagógico y Contexto práctico**:
Verificar contratos de funciones puras y casos límite mediante `assert!`, `assert_eq!` y `assert_ne!` aplicando el patrón *Arrange-Act-Assert* en funciones verificadoras invocadas desde `main()`, comprendiendo cómo se trasladan directamente a `#[test]` y `cargo test` en un proyecto Cargo. Las pruebas automatizadas protegen refactorizaciones y detectan regresiones al instante.

**Teoría detallada**:
En un proyecto real gestionado con Cargo, las pruebas unitarias se escriben en un submódulo decorado con `#[cfg(test)]` y funciones marcadas con `#[test]`, ejecutándose mediante `cargo test`. Dentro de cada prueba se verifica el comportamiento esperado usando tres macros estándar de aserción:
- **`assert!(condicion)`**: exige que la expresión booleana sea `true`; si es `false`, detiene la prueba con `panic!`.
- **`assert_eq!(izquierda, derecha)`**: verifica igualdad (`==`) e imprime ambos valores si fallan (requiere `Debug + PartialEq`).
- **`assert_ne!(izquierda, derecha)`**: verifica desigualdad (`!=`).

Las pruebas claras siguen el patrón **Arrange-Act-Assert (AAA)**:
1. **Arrange (Preparar)**: construir entradas de prueba y condiciones iniciales.
2. **Act (Actuar)**: invocar la función bajo prueba.
3. **Assert (Afirmar)**: validar el resultado normal y los casos límite (cero, vacío, error).

*Nota de entorno sandbox*: dado que nuestro sandbox compila y ejecuta un binario único vía `fn main()`, en esta plataforma escribimos funciones verificadoras (`fn probar_...()`) con `assert!`, `assert_eq!` y `assert_ne!` llamadas directamente desde `main()`, imprimiendo una confirmación limpia cuando todas pasan. En un proyecto Cargo local, basta añadir `#[test]` encima de esas mismas funciones verificadoras para ejecutarlas con `cargo test`.

**Comparación / Errores comunes**:
- **`assert_eq!(a, b)` vs `assert!(a == b)`**: `assert_eq!` muestra automáticamente el valor real y el esperado al fallar, facilitando el diagnóstico.
- **Error común**: probar únicamente el "camino feliz" y olvidar casos límite (`0`, cadenas vacías `""`, divisiones por cero o errores `Err`).
- **Error común**: no incluir mensajes claros o dejar aserciones sin invocar desde `main()` en ejecutables de archivo único.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Arrange**: `let entrada = "rust";` prepara un caso conocido y reproducible.
2. **Paso 2 — Act**: `let salida = capitalizar(entrada);` ejecuta exactamente una unidad lógica pura.
3. **Paso 3 — Assert**: `assert_eq!(salida, "RUST");` y `assert_ne!(salida, "");` detienen todo si falla el contrato.
4. **Paso 4 — Escala a `cargo test`**: la misma función verificadora, anotada con `#[test]`, se integra en suites `cargo test`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Patrón Arrange-Act-Assert con `assert_eq!`, `assert_ne!` y `assert!`*
```rust
fn es_par(n: i32) -> bool {
    n % 2 == 0
}

fn probar_es_par() {
    // Arrange
    let par = 8;
    let impar = 7;

    // Act y Assert
    assert!(es_par(par));
    assert!(!es_par(impar));
    assert_eq!(es_par(0), true);
    assert_ne!(es_par(par), es_par(impar));
}

fn main() {
    probar_es_par();
    println!("Pruebas de es_par: OK");
}
```
- `expectedOutput`:
```text
Pruebas de es_par: OK
```

2. *Verificación de casos límite y `Result` en pruebas*
```rust
fn dividir(a: i32, b: i32) -> Result<i32, &'static str> {
    if b == 0 { Err("cero") } else { Ok(a / b) }
}

fn probar_dividir() {
    assert_eq!(dividir(20, 4), Ok(5));
    assert_eq!(dividir(20, 0), Err("cero"));
    assert!(dividir(-9, 3).is_ok());
}

fn main() {
    probar_dividir();
    println!("Pruebas de dividir: OK");
}
```
- `expectedOutput`:
```text
Pruebas de dividir: OK
```

**Ejercicios prácticos**:

1. **`rust-u7-l2-ex1` — Aserción básica con `assert_eq!` y `assert_ne!`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir una función verificadora usando `assert_eq!` y `assert_ne!` invocada desde `main`.
   - **Enunciado**: Dada `fn cuadrado(n: i32) -> i32 { n * n }`, completa `probar_cuadrado()` comprobando que `cuadrado(5)` sea igual a `25`, `cuadrado(-3)` sea igual a `9` y `cuadrado(2)` sea distinto de `5` (`assert_ne!`). Imprime `Aserciones básicas: OK`.
   - **initialCode**:
```rust
fn cuadrado(n: i32) -> i32 {
    n * n
}

fn probar_cuadrado() {
    // Añade assert_eq! y assert_ne! aquí
}

fn main() {
    probar_cuadrado();
    println!("Aserciones básicas: OK");
}
```
   - **expectedOutput**: `Aserciones básicas: OK`
   - **Validación**: `mustContain: ["assert_eq!", "assert_ne!", "probar_cuadrado()"]`.
   - **hint**: `assert_eq!(cuadrado(5), 25); assert_eq!(cuadrado(-3), 9); assert_ne!(cuadrado(2), 5);`.

2. **`rust-u7-l2-ex2` — Probar casos normales y límite con `assert!`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Validar límites de entrada (`0`, vacío, rango) siguiendo Arrange-Act-Assert.
   - **Enunciado**: Implementa `fn es_contrasena_valida(s: &str) -> bool` que devuelva `true` solo si `s.chars().count() >= 6` y `!s.contains(' ')`. Luego implementa `probar_contrasenas()` usando `assert!` para verificar que `"segura1"` es válida, y que `"corta"`, `""` y `"con espacio"` son inválidas. En `main`, llama a `probar_contrasenas()` e imprime `Validación de contraseñas: OK`.
   - **initialCode**:
```rust
fn es_contrasena_valida(s: &str) -> bool {
    // Longitud >= 6 caracteres y sin espacios
    false
}

fn probar_contrasenas() {
    // Comprueba caso válido y los tres casos límite/inválidos con assert!
}

fn main() {
    probar_contrasenas();
    println!("Validación de contraseñas: OK");
}
```
   - **expectedOutput**: `Validación de contraseñas: OK`
   - **Validación**: `mustContain: ["assert!(es_contrasena_valida(", "assert!(!es_contrasena_valida("]`.
   - **hint**: `s.chars().count() >= 6 && !s.contains(' ')`.

3. **`rust-u7-l2-ex3` — Detectar bug en función mediante aserción fallida** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Usar una suite de aserciones para descubrir y corregir un error de límite (`off-by-one`) en la función bajo prueba.
   - **Enunciado**: Al ejecutar este programa, `probar_acotar()` falla con `panic` porque `acotar(15, 0, 10)` devuelve `10` bien pero `acotar(10, 0, 10)` falla o `acotar(-2, 0, 10)` devuelve `-2` debido a un error en la condición `if valor < min`. Corrige la lógica de `acotar` (NO modifiques las aserciones de `probar_acotar`) para que todas las aserciones pasen e imprima `Pruebas de acotar: OK`.
   - **initialCode**:
```rust
fn acotar(valor: i32, min: i32, max: i32) -> i32 {
    if valor > min {
        min
    } else if valor > max {
        max
    } else {
        valor
    }
}

fn probar_acotar() {
    assert_eq!(acotar(-5, 0, 10), 0);
    assert_eq!(acotar(5, 0, 10), 5);
    assert_eq!(acotar(15, 0, 10), 10);
    assert_eq!(acotar(0, 0, 10), 0);
}

fn main() {
    probar_acotar();
    println!("Pruebas de acotar: OK");
}
```
   - **expectedOutput**: `Pruebas de acotar: OK`
   - **Validación**: `mustContain: ["if valor < min"]`.
   - **hint**: La primera condición tenía `>` en lugar de `<` (`if valor < min { min }`).

4. **`rust-u7-l2-ex4` — Verificar struct con métodos y `Option` usando AAA** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Escribir pruebas unitarias estilo Arrange-Act-Assert sobre métodos de una `struct` que devuelve `Option`.
   - **Enunciado**: Para `#[derive(Debug, PartialEq)] struct Cola { items: Vec<i32> }` con `new()`, `encolar(&mut self, v: i32)` y `desencolar(&mut self) -> Option<i32>` (eliminando el primer elemento si existe con `self.items.remove(0)` cuando no está vacía, o `None`), escribe `probar_cola()` verificando:
     1) una cola nueva devuelve `None` al desencolar;
     2) tras encolar `10` y `20`, desencolar devuelve `Some(10)` y luego `Some(20)`, y después `None`.
     Ejecuta `probar_cola()` desde `main` e imprime `Suite Cola: 4/4 aserciones OK`.
   - **initialCode**:
```rust
#[derive(Debug, PartialEq)]
struct Cola {
    items: Vec<i32>,
}

impl Cola {
    fn new() -> Self { Self { items: Vec::new() } }
    fn encolar(&mut self, v: i32) { self.items.push(v); }
    fn desencolar(&mut self) -> Option<i32> {
        if self.items.is_empty() { None } else { Some(self.items.remove(0)) }
    }
}

fn probar_cola() {
    // Arrange, Act, Assert sobre Cola
}

fn main() {
    probar_cola();
    println!("Suite Cola: 4/4 aserciones OK");
}
```
   - **expectedOutput**: `Suite Cola: 4/4 aserciones OK`
   - **Validación**: `mustContain: ["assert_eq!(", "Cola::new()", ".encolar(", ".desencolar()"]`.
   - **hint**: Usa `let mut c = Cola::new(); assert_eq!(c.desencolar(), None); c.encolar(10); c.encolar(20); assert_eq!(c.desencolar(), Some(10)); ...`.

---

#### Lección U7-L03: Ecosistema profesional y mini-pipeline final idiomático

- **Código**: `U7-L03`
- **Título**: Ecosistema profesional y mini-pipeline final idiomático
- **previousTitles**: `[]` *(lección integradora de cierre)*
- **Duración estimada**: 35 min
- **xpReward**: 50
- **Prerequisito**: `U7-L02`

**Objetivo pedagógico y Contexto práctico**:
Integrar todo lo aprendido en Rust (módulos, tipos propios, `Result`, iteradores y aserciones) aplicando las convenciones profesionales de estilo, documentación (`///`) y limpieza que verifican herramientas de Cargo como `cargo fmt`, `cargo clippy` y `cargo doc`. En equipos reales, escribir Rust idiomático significa producir código legible, bien documentado y libre de advertencias antes de cualquier revisión.

**Teoría detallada**:
El ecosistema oficial de Rust acompaña al compilador con tres herramientas esenciales dentro de Cargo:
1. **`cargo fmt`** (*rustfmt*): formatea automáticamente indentación (4 espacios), saltos de línea, espacios en llaves y orden de imports para que todo código Rust comparta un estilo uniforme sin debates de formato.
2. **`cargo clippy`**: analizador estático (*linter*) con cientos de reglas idiomáticas. Detecta construcciones ineficientes o poco claras, por ejemplo usar `.len() == 0` en lugar de `.is_empty()`, hacer `.clone()` innecesario en tipos `Copy`, o usar `return x;` al final cuando basta la expresión `x`.
3. **`cargo doc`**: genera documentación HTML navegable a partir de comentarios **`///`** (doc-comments sobre funciones, structs o módulos) y **`//!`** (sobre el módulo raíz), incluyendo ejemplos ejecutables que `cargo test` también comprueba.

Cuando combinas estas prácticas con tipos de dominio claros (`struct`, `enum`), manejo explícito de fallos (`Result<T, E>` + `?`), iteradores perezosos y módulos encapsulados (`mod` + `pub`), obtienes un mini-pipeline sólido, legible y verificable en un único binario.

**Comparación / Errores comunes**:
- **Comentarios `//` vs `///`**: `//` es una nota interna del código; `///` documenta la API pública para `cargo doc` y editores con autocompletado.
- **Anti-patrón detectado por Clippy**: escribir `if lista.len() == 0` en vez de `if lista.is_empty()`, o `match opt { Some(v) => Some(f(v)), None => None }` en vez de `opt.map(f)`.
- **Error común**: usar `.unwrap()` dentro de librerías o parsers de datos externos en lugar de propagar `Result<T, String>`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Documentación `///`**: describe contratos públicos de `mod dominio` antes de exponer funciones.
2. **Paso 2 — Parsing seguro (`Result` + `?`)**: transforma texto crudo en una struct `Registro` validada o devuelve error tipado.
3. **Paso 3 — Pipeline funcional**: `.iter().filter(...).map(...)` agrega métricas sin colecciones temporales.
4. **Paso 4 — Calidad y verificación**: estilo limpio (`fmt`), sin anti-patrones (`clippy`) y aserciones verificadoras en `main`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Código idiomático documentado con `///` y libre de anti-patrones de Clippy*
```rust
/// Representa una métrica de latencia validada en milisegundos.
#[derive(Debug, PartialEq)]
struct Latencia {
    servicio: String,
    ms: u32,
}

impl Latencia {
    /// Parsea una línea `"servicio:ms"` devolviendo error descriptivo si falla.
    fn parsear(linea: &str) -> Result<Self, String> {
        let (srv, raw) = linea.split_once(':').ok_or_else(|| String::from("falta ':'"))?;
        if srv.is_empty() {
            return Err(String::from("servicio vacío"));
        }
        let ms = raw.parse::<u32>().map_err(|_| String::from("ms inválidos"))?;
        Ok(Self { servicio: String::from(srv), ms })
    }
}

fn main() {
    let ok = Latencia::parsear("auth:24");
    assert!(ok.is_ok());
    println!("{:?}", ok.unwrap());
}
```
- `expectedOutput`:
```text
Latencia { servicio: "auth", ms: 24 }
```

2. *Mini-pipeline completo: módulo + `Result` + iteradores + aserciones*
```rust
mod analitica {
    /// Calcula la suma de valores válidos que superan `minimo`.
    pub fn sumar_validos(entradas: &[&str], minimo: i32) -> Result<i32, String> {
        let mut total = 0;
        for &raw in entradas {
            let n = raw.parse::<i32>().map_err(|_| format!("inválido: {}", raw))?;
            if n >= minimo {
                total += n;
            }
        }
        Ok(total)
    }
}

fn main() {
    let res = analitica::sumar_validos(&["5", "12", "3", "20"], 10).unwrap();
    assert_eq!(res, 32);
    println!("Pipeline verificado: {}", res);
}
```
- `expectedOutput`:
```text
Pipeline verificado: 32
```

**Ejercicios prácticos**:

1. **`rust-u7-l3-ex1` — Documentar y refinar estilo estilo Clippy** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Añadir comentarios `///` y reemplazar comprobación manual `.len() == 0` y `return` redundante por Rust idiomático.
   - **Enunciado**: Refactoriza la función `resumir` para añadir un comentario `///` encima, reemplazar `items.len() == 0` por `items.is_empty()`, y eliminar el `return` redundante al final. Imprime `Vacio | 3 elementos`.
   - **initialCode**:
```rust
fn resumir(items: &[&str]) -> String {
    if items.len() == 0 {
        return String::from("Vacio");
    }
    return format!("{} elementos", items.len());
}

fn main() {
    println!("{} | {}", resumir(&[]), resumir(&["a", "b", "c"]));
}
```
   - **expectedOutput**: `Vacio | 3 elementos`
   - **Validación**: `mustContain: ["///", ".is_empty()"]`, `mustNotContain: [".len() == 0"]`.
   - **hint**: Cambia `items.len() == 0` por `items.is_empty()` y deja `format!("{} elementos", items.len())` como última expresión sin `return` ni `;`.

2. **`rust-u7-l3-ex2` — Reemplazar `match` verboso sobre `Option` por `.map()`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Aplicar simplificación idiomática recomendada por `cargo clippy` (`Option::map`).
   - **Enunciado**: Simplifica `formatear_codigo` eliminando el `match` y usando `.map(|n| format!("ERR-{}", n)).unwrap_or_else(|| String::from("OK"))`. Pruébala con `Some(404)` y `None` imprimiendo `ERR-404 | OK`.
   - **initialCode**:
```rust
fn formatear_codigo(codigo: Option<u16>) -> String {
    match codigo {
        Some(n) => format!("ERR-{}", n),
        None => String::from("OK"),
    }
}

fn main() {
    println!("{} | {}", formatear_codigo(Some(404)), formatear_codigo(None));
}
```
   - **expectedOutput**: `ERR-404 | OK`
   - **Validación**: `mustContain: [".map(", ".unwrap_or_else("]`, `mustNotContain: ["match codigo"]`.
   - **hint**: `codigo.map(|n| format!("ERR-{}", n)).unwrap_or_else(|| String::from("OK"))`.

3. **`rust-u7-l3-ex3` — Corregir parser con `Result` eliminando `panic!` silencioso** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Convertir un parser frágil con `.unwrap()` en una función segura con `Result` y aserción de prueba.
   - **Enunciado**: El siguiente código provoca `panic` al recibir `"producto_sin_precio"`. Reemplaza los `.unwrap()` dentro de `parsear_precio` por `?`, `.ok_or_else(...)` y `.map_err(...)` devolviendo `Result<u32, String>`, y valida en `main` con `assert_eq!` tanto el caso `"libro:18"` (`Ok(18)`) como el caso inválido `"roto"` (`is_err()`), imprimiendo `Parser seguro: OK`.
   - **initialCode**:
```rust
fn parsear_precio(linea: &str) -> Result<u32, String> {
    let (_, monto) = linea.split_once(':').unwrap();
    let valor = monto.parse::<u32>().unwrap();
    Ok(valor)
}

fn main() {
    assert_eq!(parsear_precio("libro:18"), Ok(18));
    assert!(parsear_precio("roto").is_err());
    println!("Parser seguro: OK");
}
```
   - **expectedOutput**: `Parser seguro: OK`
   - **Validación**: `mustContain: [".ok_or", ".map_err(", "?", "assert_eq!"]`, `mustNotContain: [".unwrap()"]`.
   - **hint**: `let (_, monto) = linea.split_once(':').ok_or_else(|| String::from("formato"))?; let valor = monto.parse::<u32>().map_err(|_| String::from("número"))?; Ok(valor)`.

4. **`rust-u7-l3-ex4` — Mini-pipeline final: módulo + struct + `Result` + iteradores + aserciones** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar arquitectura limpia de Rust en un módulo encapsulado, parseo seguro, transformación funcional y verificación en `main`.
   - **Enunciado**: Completa `mod inventario` con:
     - `#[derive(Debug, PartialEq)] pub struct Item { pub nombre: String, pub cantidad: u32 }`
     - `pub fn cargar_items(lineas: &[&str]) -> Result<Vec<Item>, String>` que parsee `"nombre:cantidad"` (devolviendo `Err` si falta `':'` o la cantidad no es `u32`).
     - `pub fn total_unidades(items: &[Item]) -> u32` usando `.iter().map(|i| i.cantidad).sum()`.
     En `main`, carga `&["teclado:4", "monitor:2", "cable:5"]`, verifica con `assert_eq!(total, 11)` y verifica que `&["mal"]` devuelve `Err`, imprimiendo `Inventario validado: 11 unidades`.
   - **initialCode**:
```rust
mod inventario {
    #[derive(Debug, PartialEq)]
    pub struct Item {
        pub nombre: String,
        pub cantidad: u32,
    }

    pub fn cargar_items(lineas: &[&str]) -> Result<Vec<Item>, String> {
        // Parsea cada línea "nombre:cantidad" usando split_once y parse::<u32>()
        Ok(Vec::new())
    }

    pub fn total_unidades(items: &[Item]) -> u32 {
        // Suma todas las cantidades con iter().map(...).sum()
        0
    }
}

fn main() {
    let items = inventario::cargar_items(&["teclado:4", "monitor:2", "cable:5"]).unwrap();
    let total = inventario::total_unidades(&items);
    assert_eq!(total, 11);
    assert!(inventario::cargar_items(&["mal"]).is_err());
    println!("Inventario validado: {} unidades", total);
}
```
   - **expectedOutput**: `Inventario validado: 11 unidades`
   - **Validación**: `mustContain: ["split_once(':')", ".parse::<u32>()", ".iter().map(", ".sum()", "assert_eq!"]`.
   - **hint**: Recorre `for &l in lineas`, usa `let (n, c) = l.split_once(':').ok_or_else(|| String::from("formato"))?;`, parsea `c` con `?` y haz `salida.push(Item { nombre: String::from(n), cantidad })`.

---

#### Examen de la Unidad 7: Concurrencia, pruebas y dominio del ecosistema

- **ID del examen**: `rust-u7-exam`
- **Título**: Examen de la Unidad 7: Concurrencia, pruebas y ecosistema (`concurrencia-y-ecosistema`)
- **Recompensa**: `60 XP` y validación de dominio completo del curso de Rust

##### Parte 1 — Teoría

1. **`rust-u7-q1`** *(Tema: `move` en `thread::spawn`)*
   - **Enunciado**: ¿Por qué normalmente necesitas escribir `thread::spawn(move || ...)` cuando un hilo usa una variable local?
   - **Opciones**:
     - `A`: Para ejecutar el hilo en paralelo dentro del mismo stack.
     - `B`: Porque el nuevo hilo puede seguir ejecutándose después de que el ámbito creador termine, así que debe tomar ownership de los datos capturados.
     - `C`: Porque `move` convierte automáticamente cualquier tipo en `Copy`.
     - `D`: Para evitar tener que llamar a `.join()`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Sin `move`, el closure intentaría tomar referencias prestadas que podrían quedar colgando si la función creadora concluye antes.

2. **`rust-u7-q2`** *(Tema: `Arc<Mutex<T>>` vs `Rc<RefCell<T>>`)*
   - **Enunciado**: ¿Qué ocurre si intentas compartir un `Rc<RefCell<i32>>` entre dos hilos creados con `thread::spawn`?
   - **Opciones**:
     - `A`: El compilador lo rechaza porque `Rc` y `RefCell` no implementan los traits de seguridad entre hilos (`Send`/`Sync`).
     - `B`: Funciona igual que `Arc<Mutex<i32>>` pero más rápido.
     - `C`: `rustc` lo convierte automáticamente en `Arc<Mutex<i32>>`.
     - `D`: Compila sin errores pero produce corrupción silenciosa en memoria.
   - **Respuesta correcta**: `A`
   - **Explicación**: Rust detecta en tiempo de compilación que el conteo no atómico de `Rc` y la mutabilidad de `RefCell` no son seguros entre hilos.

3. **`rust-u7-q3`** *(Tema: Canales `mpsc`)*
   - **Enunciado**: En `let (tx, rx) = std::sync::mpsc::channel();`, ¿qué significado tienen `tx` y `rx`?
   - **Opciones**:
     - `A`: Dos receptores sincronizados con `Mutex`.
     - `B`: Un candado de lectura y otro de escritura.
     - `C`: El extremo transmisor (`tx`, clonable para múltiples productores) y el extremo receptor único (`rx`).
     - `D`: Dos hilos del sistema operativo preasignados.
   - **Respuesta correcta**: `C`
   - **Explicación**: `mpsc` significa *multiple producer, single consumer*: varios `tx.clone()` pueden enviar mensajes hacia un único `rx`.

4. **`rust-u7-q4`** *(Tema: Pruebas y aserciones)*
   - **Enunciado**: ¿Qué ventaja práctica tiene `assert_eq!(obtenido, esperado)` frente a `assert!(obtenido == esperado)`?
   - **Opciones**:
     - `A`: Ejecuta la función dos veces para confirmar determinismo.
     - `B`: Solo funciona dentro de `fn main()`.
     - `C`: Permite comparar tipos que no implementan `PartialEq`.
     - `D`: Cuando la aserción falla, imprime ambos valores (`left` y `right`) facilitando identificar la diferencia exacta.
   - **Respuesta correcta**: `D`
   - **Explicación**: `assert_eq!` requiere `Debug + PartialEq` precisamente para poder mostrar qué valor se obtuvo y cuál se esperaba al fallar.

5. **`rust-u7-q5`** *(Tema: Herramientas de Cargo)*
   - **Enunciado**: ¿Cuál es la combinación correcta de herramientas del ecosistema Cargo para formato automático, análisis de código idiomático y documentación?
   - **Opciones**:
     - `A`: `cargo fmt`, `cargo clippy` y `cargo doc`.
     - `B`: `cargo run`, `cargo clean` y `cargo new`.
     - `C`: `cargo check`, `cargo update` y `cargo build`.
     - `D`: `rustc --test`, `rustup` y `cargo publish`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `cargo fmt` uniformiza estilo, `cargo clippy` detecta anti-patrones e ineficiencias y `cargo doc` compila los comentarios `///` en documentación HTML.

##### Parte 2 — Práctica

1. **`rust-u7-p1` — Suma paralela sincronizada con `mpsc` y `.join()`**
   - **Habilidad evaluada**: Combinar `thread::spawn`, `move`, múltiples productores `mpsc`, `.join()` y aserción de verificación en `main`.
   - **Enunciado**: Crea un canal `mpsc::channel()` y clona `tx` en `tx_b`. Lanza 2 hilos: el primero procesa `vec![10, 20, 30]` enviando su suma (`60`) por `tx`; el segundo procesa `vec![5, 15]` enviando su suma (`20`) por `tx_b`. Espera ambos hilos con `.join().unwrap()`, suma ambos mensajes recibidos de `rx.recv().unwrap()`, comprueba con `assert_eq!(total, 80)` e imprime `Total paralelo verificado: 80`.
   - **initialCode**:
```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    let tx_b = tx.clone();
    let lote_a = vec![10, 20, 30];
    let lote_b = vec![5, 15];
    // Lanza ambos hilos con move, haz join, suma los 2 mensajes y verifica con assert_eq!
}
```
   - **expectedOutput**: `Total paralelo verificado: 80`
   - **Validación**: `mustContain: ["mpsc::channel()", "spawn(move ||", ".join()", "assert_eq!"]`.
   - **hint**: Cada hilo calcula `lote.into_iter().sum::<i32>()` y lo envía con `.send(...)`. Tras ambos `.join()`, haz `let total = rx.recv().unwrap() + rx.recv().unwrap();`.

2. **`rust-u7-p2` — Módulo documentado, `Result`, iteradores y suite de aserciones**
   - **Habilidad evaluada**: Integrar diseño modular (`mod`), documentación `///`, `Result<T, String>`, iteradores y pruebas Arrange-Act-Assert en un programa completo.
   - **Enunciado**: Define `mod calificaciones` con una función documentada (`///`) llamada `pub fn promedio_aprobados(notas: &[i32]) -> Result<i32, String>`: filtra las notas `>= 6` usando iteradores; si no hay ninguna aprobada, devuelve `Err(String::from("sin aprobados"))`; en otro caso devuelve `Ok(suma / cuenta)`. Escribe `fn probar_calificaciones()` con `assert_eq!` verificando `&[4, 8, 10, 5]` (`Ok(9)`) y `&[2, 3]` (`Err(String::from("sin aprobados"))`). Llámala en `main` e imprime `Suite final: OK`.
   - **initialCode**:
```rust
mod calificaciones {
    /// Calcula el promedio entero de las notas aprobadas (>= 6).
    pub fn promedio_aprobados(notas: &[i32]) -> Result<i32, String> {
        // Filtra >= 6 con iteradores y maneja el caso vacío con Err
        Ok(0)
    }
}

fn probar_calificaciones() {
    // Verifica ambos casos con assert_eq!
}

fn main() {
    probar_calificaciones();
    println!("Suite final: OK");
}
```
   - **expectedOutput**: `Suite final: OK`
   - **Validación**: `mustContain: ["///", "mod calificaciones", ".iter()", ".filter(", "assert_eq!"]`.
   - **hint**: `let aprobados: Vec<i32> = notas.iter().copied().filter(|&n| n >= 6).collect(); if aprobados.is_empty() { return Err(String::from("sin aprobados")); } let suma: i32 = aprobados.iter().sum(); Ok(suma / (aprobados.len() as i32))`.

---

## 4. Checklist de compatibilidad sandbox y validación

### Verificación técnica frente al sandbox de Rust en CodeNexus

| Requisito técnico | Estado / Regla aplicada en este currículo |
| --- | --- |
| **Compilación en archivo único `main.rs`** | Las 30 lecciones, 60 `RunnableExample`, 120 ejercicios, 41 preguntas teóricas y 17 retos prácticos de examen compilan de forma autónoma en un único archivo `main.rs` con `rustc` estable (`1.77+`). |
| **Cero dependencias externas (`std` únicamente)** | Prohibidos `serde`, `tokio`, `rand` u otros crates externos; todo el currículo usa exclusivamente el preludio y módulos de `std` (`std::collections::{BTreeMap, BTreeSet, HashMap, HashSet, VecDeque}`, `std::fs`, `std::io`, `std::convert::TryFrom`, `std::fmt`, `std::ops::Add`, `std::rc::Rc`, `std::cell::RefCell`, `std::sync::{Arc, Mutex, mpsc}`, `std::thread`). |
| **Cero `stdin` interactivo y cero red** | Ningún ejemplo, ejercicio o examen solicita entrada por teclado ni realiza peticiones de red; las prácticas de `std::fs` en `U4-L06` y Examen 4 leen y escriben únicamente archivos relativos dentro del `workspace` temporal de cada ejecución. |
| **Determinismo absoluto de `stdout`** | En `U4-L03`, `U4-L05` y exámenes asociados nunca se itera un `HashMap` ni un `HashSet` directamente para imprimir: siempre se ordenan las claves/elementos con `.sort()`, se convierte a `BTreeMap`/`BTreeSet` o se consultan claves concretas. En `U7-L01` y examen 7 siempre se sincroniza con `.join()` antes de imprimir y se evitan impresiones entrelazadas entre hilos. |
| **Límite de procesos e hilos (`RLIMIT_NPROC=24`)** | Todos los ejercicios y ejemplos concurrentes de `U7-L01` y Examen 7 crean entre 1 y 3 hilos trabajadores como máximo. |
| **Pruebas compatibles con ejecución `fn main()`** | En `U7-L02`, `U7-L03` y Examen 7 se explica la sintaxis `#[test]` y `cargo test` en teoría, mientras los fragmentos ejecutables invocan funciones verificadoras con `assert!`, `assert_eq!` y `assert_ne!` directamente desde `main()`. |
| **Módulos estilo Cargo en archivo único** | En `U5-L04`, `U7-L03` y exámenes se utilizan módulos *inline* `mod nombre { ... }` con control real de privacidad (`pub`, `super::`, `use`) equivalentes al árbol de archivos de Cargo. |
| **Cero palabras prohibidas sobre acreditaciones** | Documento 100 % libre de términos de acreditación externa; los 7 exámenes validan dominio, otorgan XP y desbloquean progresivamente las unidades. |
| **Reconciliación integral de base de datos** | Los 7 slugs heredados (`basics`, `ownership`, `structs`, `enums`, `errors`, `concurrency`, `advanced`) y los 46 pares `title` / `previousTitle` de `backend/prisma/seeds/rust.ts` están reconciliados en la Sección 2 y en `previousTitles` de las lecciones correspondientes. |
