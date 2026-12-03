# Guía Maestra e Índice Curricular de CodeNexus

> Especificación de arquitectura curricular para los 8 lenguajes de CodeNexus (**Rust**, **Python**, **JavaScript**, **TypeScript**, **Java**, **C**, **C++** y **SQL**). Consolida el inventario real de los documentos curriculares, el estándar pedagógico y de progresión, la matriz técnica del sandbox de ejecución y el contrato de migración hacia los seeds modulares de Prisma.

---

## 1. Índice maestro y tabla comparativa de los 8 cursos

Cada curso se organiza en **7 unidades progresivas** (`concept.slug` estable), con lecciones teóricas-prácticas (`U<N>-L<MM>`) y un **examen de unidad** al cierre de cada unidad (`/aprender/[language]/examen/[unitSlug]`).

### Tabla comparativa de inventario verificado

| Lenguaje | Documento | Unidades | Lecciones | Ejemplos (`RunnableExample`) | Ejercicios (`LessonWorkbench`) | Preguntas teóricas (Examen) | Retos prácticos (Examen) | XP total (Lecciones + Exámenes) | Líneas |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Rust** | [`./rust.md`](./rust.md) | 7 | 30 | 60 | 120 | 41 | 17 | 1 410 (`990 + 420`) | 6 245 |
| **Python** | [`./python.md`](./python.md) | 7 | 27 | 54 | 108 | 41 | 16 | 3 410 (`2 260 + 1 150`) | 5 375 |
| **JavaScript** | [`./javascript.md`](./javascript.md) | 7 | 29 | 58 | 116 | 50 | 25 | 7 350 (`5 550 + 1 800`) | 5 798 |
| **TypeScript** | [`./typescript.md`](./typescript.md) | 7 | 30 | 60 | 120 | 50 | 26 | 1 745 (`995 + 750`) | 8 472 |
| **Java** | [`./java.md`](./java.md) | 7 | 28 | 56 | 112 | 44 | 18 | 1 370 (`950 + 420`) | 6 978 |
| **C** | [`./c.md`](./c.md) | 7 | 28 | 56 | 112 | 38 | 16 | 1 385 (`965 + 420`) | 6 093 |
| **C++** | [`./cpp.md`](./cpp.md) | 7 | 26 | 52 | 104 | 37 | 15 | 1 280 (`860 + 420`) | 6 397 |
| **SQL** | [`./sql.md`](./sql.md) | 7 | 30 | 60 | 120 | 43 | 19 | 1 505 (`1 045 + 460`) | 6 281 |
| **Totales globales** | **8 cursos** | **56** | **228** | **456** | **912** | **344** | **152** | **19 455 (`13 615 + 5 840`)** | **51 639** |

> **Nota sobre totales XP**: Los valores de la columna XP corresponden a la suma exacta de los `xpReward` declarados en cada lección y cada examen dentro de los documentos curriculares individuales.

---

### Mapa resumido del arco de 7 unidades por lenguaje

En la plataforma web, cada curso se sirve en `/aprender/[language]`, y cada examen de unidad en `/aprender/[language]/examen/[unitSlug]`, donde `[unitSlug]` corresponde al `concept.slug` sin el prefijo `<language>-` (por ejemplo, `primeros-pasos` para `rust-primeros-pasos`, resuelto por `toUnitExamSlug` en `web/lib/progression.ts`).

#### Rust ([`./rust.md`](./rust.md))
Sigue fielmente el recorrido progresivo de **`aprenderust.dev`** adaptado al sandbox de archivo único de CodeNexus (sin entrada interactiva y con pruebas deterministas en `main()`):
1. `primeros-pasos` — Primeros pasos (`U1-L01`..`U1-L05`): `println!`, variables/`mut`/shadowing, tipos escalares y compuestos, funciones y expresiones, y control de flujo (`if`, `loop`, `while`, `for`).
2. `ownership-y-prestamos` — Ownership y préstamos (`U2-L01`..`U2-L03`): reglas de propiedad y `move`, referencias compartidas/mutables (`&T`, `&mut T`), y slices (`&[T]`, `&str`).
3. `structs-enums-y-patrones` — Structs, enums y patrones (`U3-L01`..`U3-L04`): structs, métodos `impl`, enums con `match`/`if let`, y `Option<T>`.
4. `colecciones-y-errores` — Colecciones y errores (`U4-L01`..`U4-L06`): `Vec<T>`, `String` UTF-8 en profundidad, `HashMap<K, V>` determinista, `Result<T, E>` con el operador `?`, colecciones ordenadas/conjuntos/colas (`BTreeMap`, `HashSet`, `BTreeSet`, `VecDeque`), y lectura/escritura de archivos con `std::fs` y `BufReader`.
5. `genericos-traits-y-modulos` — Genéricos, traits, lifetimes y módulos (`U5-L01`..`U5-L05`): tipos genéricos, traits/`where`, lifetimes (`'a`), módulos inline `mod` con visibilidad `pub`, y traits estándar con derivaciones clave (`Display`, `From`/`Into`, `TryFrom`, `Default`, `#[derive]`).
6. `rust-funcional` — Rust funcional y punteros inteligentes (`U6-L01`..`U6-L04`): closures (`Fn`, `FnMut`, `FnOnce`), iteradores perezosos y adaptadores, smart pointers (`Box`, `Rc`, `RefCell`), y polimorfismo dinámico con `dyn Trait` y `Box<dyn Trait>`.
7. `concurrencia-y-ecosistema` — Concurrencia, pruebas y dominio del ecosistema (`U7-L01`..`U7-L03`): hilos con `std::thread::spawn` + `mpsc` + `Arc<Mutex<T>>`, aserciones y tests deterministas (`assert_eq!` desde `main()`), y ecosistema profesional (`fmt`, `clippy`, `doc`) con mini-pipeline final.

#### Python ([`./python.md`](./python.md))
1. `primeros-pasos-python` — Fundamentos y datos básicos (`U1-L01`..`U1-L04`): `print()`, variables y tipos numéricos, cadenas y f-strings, booleanos, `None` y conversiones seguras.
2. `control-de-flujo` — Decisiones y lógica de flujo (`U2-L01`..`U2-L03`): `if`/`elif`/`else`, operadores lógicos/cortocircuito/ternarios y coincidencia estructural `match / case`.
3. `bucles-e-iteracion` — Bucles, iteración y comprensiones (`U3-L01`..`U3-L04`): `for` y `range()`, `while`/`break`/`continue`, `enumerate`/`zip`/`any`/`all` y comprensiones.
4. `funciones-y-alcance` — Funciones, alcance y composición (`U4-L01`..`U4-L04`): `return` y múltiples retornos, parámetros por defecto/`*args`/`**kwargs`, alcance LEGB/lambdas/closures, y recursividad con orden superior.
5. `estructuras-de-datos` — Estructuras de datos, `collections` y `numpy` (`U5-L01`..`U5-L05`): listas y tuplas, conjuntos (`set`), diccionarios en profundidad, `Counter`/`defaultdict`/`deque`, y vectores 1D y matrices 2D con `numpy`.
6. `poo-en-python` — Programación Orientada a Objetos idiomática (`U6-L01`..`U6-L03`): clases y `@property`, herencia/`super()`/duck typing, y métodos dunder con `@dataclass`.
7. `python-avanzado` — Python profesional: errores, contexto y generadores (`U7-L01`..`U7-L04`): excepciones (`raise ... from`), gestores de contexto (`with`/`@contextmanager`), generadores (`yield`) con decoradores (`@wraps`), y lectura/escritura de archivos con `open()`, `with open(...)` y `pathlib.Path`.

#### JavaScript ([`./javascript.md`](./javascript.md))
1. `fundamentos-js` — Fundamentos de JavaScript moderno (`U1-L01`..`U1-L05`): consola en Node, `let`/`const` y alcance de bloque, primitivos/`typeof`/coerción segura, template literals con `String`, y expresiones regulares (`RegExp`) para validación y transformación.
2. `control-de-flujo-js` — Control de flujo y operadores modernos (`U2-L01`..`U2-L03`): `if`/`else`/`switch`/ternario, truthy/falsy/`??`/`?.`, y bucles `for`, `while`, `for...of`.
3. `funciones-y-closures` — Funciones, closures y orden superior (`U3-L01`..`U3-L04`): declaración/parámetros rest/default, arrow functions, alcance léxico y closures, y callbacks/orden superior.
4. `arreglos-funcionales` — Arreglos y programación declarativa (`U4-L01`..`U4-L04`): inmutabilidad y spread, `map`/`filter`, `find`/`some`/`every`/`includes`, y `reduce`/`flatMap`/ordenamiento seguro.
5. `objetos-y-colecciones` — Objetos, desestructuración y colecciones (`U5-L01`..`U5-L05`): `Object.keys`/`values`/`entries`/`fromEntries`, destructuring/spread/rest, `Map`/`Set`, JSON con copia profunda, y fechas en UTC (`Date` ISO-8601) con internacionalización (`Intl`).
6. `poo-y-clases-js` — `this`, prototipos, clases e iteración avanzada (`U6-L01`..`U6-L04`): contexto `this` (`bind`/`call`/`apply`), prototipos/clases ES2022/campos `#privados`, símbolos/iteradores/generadores (`function*`), y errores personalizados con manejo síncrono estructurado.
7. `asincronia-y-promesas` — Asincronía, Promesas y concurrencia en Event Loop (`U7-L01`..`U7-L04`): Event Loop y microtareas, `Promise` (`.then`/`.catch`/`.finally`), `async`/`await` con combinadores (`Promise.all`/`allSettled`/`race`), y sistema de archivos con `node:fs` (`fs` / `fs/promises`) y diseño modular ESM.

#### TypeScript ([`./typescript.md`](./typescript.md))
1. `fundamentos-ts` — Fundamentos del sistema de tipos (`U1-L01`..`U1-L05`): tipado explícito e inferencia estricta, arreglos/tuplas/`readonly`, `any`/`unknown`/`never`, tipos literales/`as const`, y el operador `satisfies` con preservación de inferencia exacta.
2. `funciones-y-narrowing` — Funciones, uniones y narrowing (`U2-L01`..`U2-L05`): funciones tipadas y sobrecargas, uniones/intersecciones/`type`, narrowing integrado (`typeof`, `in`, `instanceof`), predicados `val is Tipo` / `asserts`, y tipado estricto de `RegExp` (`groups`) y `Date` en UTC.
3. `interfaces-y-clases-ts` — Interfaces, contratos y POO tipada (`U3-L01`..`U3-L05`): interfaces vs `type`, firmas de índice/`Record`, clases con modificadores (`private`, `protected`, `readonly`), clases abstractas/`implements`, y módulos (`import type`/`.d.ts`), `declare`, `namespace` y *declaration merging*.
4. `genericos-ts` — Genéricos y restricciones de tipos (`U4-L01`..`U4-L04`): funciones genéricas, interfaces/clases genéricas (`Box<T>`), restricciones `extends`, y operador `keyof`.
5. `modelado-seguro-ts` — Modelado de dominio seguro (`U5-L01`..`U5-L03`): uniones discriminadas, verificación exhaustiva con `never`, y manejo funcional con patrón `Result<T, E>`.
6. `asincronia-tipada-ts` — Asincronía y contratos externos (`U6-L01`..`U6-L04`): `Promise<T>` y `async`/`await` estricto, errores `catch (err: unknown)` y validación externa, composición concurrente tipada (`Promise.all`/`allSettled`), y sistema de archivos tipado con `node:fs` y `fs/promises`.
7. `tipos-avanzados-ts` — Programación a nivel de tipos (`U7-L01`..`U7-L04`): Utility Types (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `ReturnType`), Mapped Types con modificadores, Conditional Types (`infer`) + Template Literal Types, y validación composicional de esquemas en runtime con inferencia estática.

#### Java ([`./java.md`](./java.md))
1. `primeros-pasos-java` — Primeros pasos en Java (`U1-L01`..`U1-L04`): anatomía de `Main.java` y `System.out.println`, primitivos y casting, operadores y expresiones, y `String`/`StringBuilder`.
2. `control-de-flujo-java` — Control de flujo moderno (`U2-L01`..`U2-L03`): `if`/`else`/ternario, `switch` moderno con flechas (`->`) y `yield`, y bucles `for`/`while`/`do-while`/`for-each`.
3. `metodos-y-arreglos` — Métodos, arreglos y recursividad (`U3-L01`..`U3-L04`): métodos estáticos y paso por valor, sobrecarga y `varargs`, arreglos 1D/matrices 2D, y recursividad limpia.
4. `poo-en-java` — Programación Orientada a Objetos sólida (`U4-L01`..`U4-L05`): clases y encapsulación, `static`/`final`/composición, herencia/`super`/`@Override`, polimorfismo/`abstract`/`interface`, y contratos explícitos, múltiples interfaces y documentación Javadoc.
5. `genericos-y-colecciones` — Genéricos y Collections Framework (`U5-L01`..`U5-L05`): genéricos `<T>`, `List`/`ArrayList`, `Set`/`Map` deterministas, ordenamiento con `Comparable`/`Comparator`, y `LinkedList`/`Queue`/`Deque` comparados con `Vector` y `ArrayList`.
6. `excepciones-enums-records` — Excepciones, Enums y Records (`U6-L01`..`U6-L04`): excepciones checked/unchecked/personalizadas, `try-with-resources`/`AutoCloseable`, `enum` con métodos/`record`, y lectura/escritura de archivos con `FileWriter`, `FileReader`, `BufferedReader` y `Scanner`.
7. `java-funcional-streams` — Java funcional y Streams (`U7-L01`..`U7-L03`): expresiones lambda e interfaces funcionales, `Optional<T>`, y pipelines con `Stream`.

#### C ([`./c.md`](./c.md))
1. `fundamentos-c` — Fundamentos y representación en C (`U1-L01`..`U1-L04`): anatomía C11 y `printf`, `<stdint.h>`/`sizeof`/límites, operadores y casting explícito, y operadores bit a bit con máscaras.
2. `control-de-flujo-c` — Control de flujo estructurado (`U2-L01`..`U2-L03`): condicionales y lógica, `switch`/`break`, y bucles `for`/`while`/`do-while`.
3. `funciones-y-alcance-c` — Funciones, alcance y preprocesador (`U3-L01`..`U3-L04`): prototipos y definición, variables `static` y almacenamiento, recursividad, y `#define`/macros seguras/guardas `#ifndef`.
4. `punteros-en-c` — Punteros y aritmética de direcciones (`U4-L01`..`U4-L04`): `&`/`*`/`NULL`, paso por puntero, `const` y aritmética de punteros, y punteros a función (`qsort`/callbacks).
5. `arreglos-y-cadenas-c` — Arreglos y cadenas terminadas en `\0` (`U5-L01`..`U5-L05`): arreglos con `size_t n`, cadenas en C (`<ctype.h>`), `<string.h>`/`snprintf`, matrices bidimensionales, y memoria cruda (`memcpy`, `memmove`, `memset`) con punteros genéricos `void*`.
6. `estructuras-y-tipos-c` — Estructuras, uniones y enumeraciones (`U6-L01`..`U6-L03`): `struct`/`typedef`/inicialización designada, punteros `->` y `const struct*`, y `enum`/`union` etiquetada.
7. `memoria-dinamica-c` — Memoria dinámica y estructuras enlazadas (`U7-L01`..`U7-L05`): `malloc`/`calloc`/`free` sin punteros colgantes, `realloc` con puntero temporal seguro, listas enlazadas dinámicas, pilas (LIFO)/colas circulares (FIFO)/búsqueda binaria (`bsearch`), y manejo de archivos con `FILE*` (`fopen`, `fgets`, `fprintf`, `fclose`).

#### C++ ([`./cpp.md`](./cpp.md))
1. `fundamentos-cpp` — C++17 moderno desde cero (`U1-L01`..`U1-L04`): programa base y `std::cout`, `auto`/`const`/`constexpr`, `std::string`, y operadores/`static_cast`.
2. `flujo-y-funciones-cpp` — Control de flujo, funciones y referencias (`U2-L01`..`U2-L03`): `if` con inicializador/`switch`/ternario, bucles y `range-based for`, y funciones/sobrecarga/paso por `&` y `const&`.
3. `stl-contenedores-y-algoritmos` — Contenedores y algoritmos STL (`U3-L01`..`U3-L04`): `std::vector` y `std::array`, `std::map`/`unordered_map`/`set`, `<algorithm>`/`<numeric>`, y transformación declarativa/erase-remove.
4. `memoria-y-raii-cpp` — Gestión moderna de memoria y RAII (`U4-L01`..`U4-L04`): punteros crudos vs referencias, RAII y destructores deterministas, `std::unique_ptr`, y `std::shared_ptr`/`weak_ptr`.
5. `poo-en-cpp` — Programación Orientada a Objetos en C++ (`U5-L01`..`U5-L04`): clases/encapsulación/listas de inicialización, sobrecarga de operadores/`const`, herencia/`virtual`/`override`, y clases abstractas (`= 0`) con `unique_ptr<Base>`.
6. `plantillas-y-lambdas-cpp` — Programación genérica y funcional (`U6-L01`..`U6-L03`): plantillas de función, plantillas de clase, y lambdas/capturas/`std::function`.
7. `cpp17-avanzado` — C++17 avanzado y código robusto (`U7-L01`..`U7-L04`): semántica de movimiento (`std::move`), `std::optional`/`std::variant`/`std::visit`/structured bindings, excepciones con RAII, y lectura/escritura de archivos con `<fstream>` y parseo con `<sstream>`.

#### SQL ([`./sql.md`](./sql.md))
Todo el curso opera de forma 100 % determinista sobre las **15 tablas reales de Pagila**:
1. `fundamentos-select` — Fundamentos de consulta (`U1-L01`..`U1-L04`): `SELECT`/`FROM`/`AS`, `DISTINCT`, filtrado `WHERE`, y lógica booleana/`IN`/`BETWEEN`.
2. `orden-y-filtros-texto` — Ordenamiento, paginación y texto/nulos (`U2-L01`..`U2-L04`): `ORDER BY` determinista y `LIMIT`/`OFFSET`, patrones `LIKE`/`ILIKE`, `IS NULL` con `COALESCE`, y expresiones regulares en PostgreSQL (`~`, `~*`, `regexp_matches`, `regexp_replace`).
3. `expresiones-y-funciones` — Transformación de datos y expresiones (`U3-L01`..`U3-L05`): `CASE WHEN`, numéricas/`ROUND`/`CAST`, funciones de texto, fechas/intervalos (`EXTRACT`, `DATE_TRUNC`), y arrays nativos (`special_features`: `ANY`, `@>`, `unnest`, `array_agg`) junto con `JSONB`.
4. `relaciones-join` — Relaciones y uniones (`U4-L01`..`U4-L04`): `INNER JOIN`, `LEFT JOIN` para ausencias, múltiples `JOIN` encadenados, y `SELF JOIN`.
5. `agregaciones-y-grupos` — Agregaciones y analítica de grupos (`U5-L01`..`U5-L05`): agregación global (`COUNT`/`SUM`/`AVG`/`MIN`/`MAX`), `GROUP BY`, `WHERE` vs `HAVING`, agregación condicional con `FILTER`/`CASE`, y agrupación multidimensional (`ROLLUP`, `CUBE`, `GROUPING SETS`, `GROUPING()`).
6. `subconsultas-y-cte` — Subconsultas, CTEs y conjuntos (`U6-L01`..`U6-L04`): subconsultas escalares e `IN`, subconsultas correlacionadas y `EXISTS`, CTEs (`WITH`) + `UNION`/`INTERSECT`/`EXCEPT`, y CTEs recursivas (`WITH RECURSIVE`) para series, calendarios y conteo sin huecos.
7. `sql-analitico-y-arquitectura` — Analítica de ventana y arquitectura SQL (`U7-L01`..`U7-L04`): `OVER ()` y `PARTITION BY`, ranking (`ROW_NUMBER`, `RANK`, `DENSE_RANK`), `LAG`/`LEAD`/acumulados con teoría de arquitectura SQL (DDL, DML, índices B-Tree, normalización y ACID), y ventanas avanzadas (`NTILE`, `FIRST_VALUE`, `LAST_VALUE`), Vistas y diagnóstico `EXPLAIN`.

---

## 2. Estándar pedagógico y modelo de progresión (Reglas de producto)

### Anatomía uniforme de cada unidad y cada lección

Cada unidad (`SectionSeed`) contiene un concepto (`ConceptSeed`), entre 3 y 6 lecciones secuenciales (`LessonSeed`) y exactamente un examen de cierre (`UnitExamSeed`). Cada lección cumple obligatoriamente esta estructura:

1. **Metadatos**: `Código` (`U<N>-L<MM>`), `Título`, `previousTitles` (para migración sin pérdida de progreso), `Duración estimada` (~5–15 min en documentación; la UI muestra aproximación uniforme), `xpReward` y `Prerequisito`.
2. **Objetivo pedagógico y contexto práctico** (`content.context`, mínimo **`>= 60` caracteres** reales): explica *para qué* sirve el concepto en un escenario real de ingeniería de software, evitando metáforas desconectadas del dominio.
3. **Teoría detallada** (`content.theory`, mínimo **`>= 220` caracteres** reales): presenta primero el modelo mental, luego la sintaxis exacta y finalmente el flujo paso a paso.
4. **Comparación y errores comunes** (`content.comparison`): contrasta alternativas idiomáticas y advierte sobre fallos típicos de compilación, lógica o bordes del lenguaje.
5. **Visualización interactiva** (`ConceptVisualizer`): recorrido guiado en 3–4 pasos (**Código → Runtime / Memoria → Salida**) para comprender el estado antes de editar.
6. **Ejemplos ejecutables aislados** (`RunnableExample`, **mínimo 2** por lección): bloques completos con `expectedOutput` exacto. Se ejecutan en sandbox de manera aislada y **no modifican XP, racha ni estado de avance**.
7. **Práctica guiada progresiva** (`LessonWorkbench`, **exactamente 4 ejercicios** por lección): editor CodeMirror con salida esperada, pista desplegable (`hint`) y validación automática por ejercicio.

---

### Escalera de dificultad de 4 niveles por lección

Los 4 ejercicios de cada lección (`<lang>-u<N>-l<M>-ex1`..`ex4`) siguen siempre una progresión gradual:

| Nivel | Rol pedagógico | Qué evalúa |
| --- | --- | --- |
| **Nivel 1 (`1/4`) — Calentamiento guiado** | Fijar la sintaxis central | Micro-tarea directa con andamiaje claro en `initialCode` y un único objetivo inmediato. |
| **Nivel 2 (`2/4`) — Aplicación directa** | Transferir a otro contexto | Escenario cotidiano distinto que ejerce otra faceta del concepto visto en la lección. |
| **Nivel 3 (`3/4`) — Variación, caso límite o depuración** | Pensamiento crítico y robustez | Corregir un bug típico, cubrir un caso borde sencillo o adaptar una variante no trivial. |
| **Nivel 4 (`4/4`) — Mini-integrador accesible** | Síntesis de la lección | Pequeño problema autocontenido que combina las ideas de la lección sin saltar fuera de su alcance. |

**Regla estricta anti-repetición**: está prohibido reciclar ejercicios entre lecciones de una misma unidad o plantear la misma función cambiando únicamente cuatro entradas de prueba. Cada ejercicio debe trabajar una habilidad diferenciada y verificable.

---

### Progresión y desbloqueo secuencial

El flujo de desbloqueo está implementado de forma simétrica en el backend (`LearningService` en `backend/src/modules/learning/learning.service.ts`) y en el frontend (`computeCourseProgression` en `web/lib/progression.ts`):

1. **Inicio abierto (`U1-L01`)**: la primera lección de la Unidad 1 está desbloqueada desde el primer momento para cualquier visitante, incluido el **modo invitado** con ejecución real en sandbox (sin `userId` ni persistencia en base de datos).
2. **Validación por ejercicio (`correct` vs. `status`)**:
   - `ExecutionService` (`backend/src/modules/execution/execution.service.ts`) evalúa la ejecución en tres capas: `status === 'SUCCESS'`, coincidencia de salida (`outputsMatch`) más restricciones léxicas (`mustContain` / `mustNotContain`), y —cuando existe— la batería oculta `hiddenValidation` (`prefixCode` + código del estudiante + `hiddenHarness` vs. `hiddenExpectedOutput`).
   - El campo booleano `correct` representa el resultado del intento actual de forma independiente a `status` y al historial previo; solo un intento validado con `correct === true` registra el ejercicio en `UserLessonProgress.completedExercises`.
3. **Desbloqueo lección a lección**: una lección queda `COMPLETED` y otorga su `xpReward` únicamente cuando se aprueban todos los ejercicios definidos en `content.exercises` (4+ ejercicios). En ese instante se desbloquea inmediatamente la lección siguiente de la unidad.
4. **Desbloqueo del Examen de Unidad**: al completar todas las lecciones de la Unidad `N`, se habilita el examen `/aprender/[language]/examen/[unitSlug]`. Cualquier acceso anticipado a lecciones o exámenes bloqueados muestra `LockedGate` con enlace al requisito pendiente.
5. **Aprobación del Examen de Unidad**:
   - **Parte 1 — Teoría**: 5–6 preguntas de opción múltiple (4 opciones cada una). Requiere alcanzar al menos **`passingScore >= 70%`** (`submitUnitExamTheory`).
   - **Parte 2 — Práctica**: 2–3 retos integradores ejecutables en sandbox (`recordExamPracticalPass`). Requiere el **`100%`** de los retos prácticos aprobados.
   - Al aprobar ambas partes (en cualquier orden), el backend marca `passed = true` de forma atómica, acredita el `xpReward` del examen una sola vez y desbloquea `U<N+1>-L01`.
6. **Preservación de progreso histórico**: tanto `LearningService` como `computeCourseProgression` mantienen desbloqueadas todas las lecciones y exámenes anteriores cuando un estudiante ya posee alguna lección o examen aprobado en unidades o posiciones posteriores, garantizando cero regresiones tras actualizaciones curriculares.

---

### Política estricta de evaluación exclusivamente formativa

CodeNexus está diseñado estrictamente como una plataforma de aprendizaje guiado y práctica verificable. Las evaluaciones de cierre de unidad cumplen únicamente tres funciones dentro del producto:

1. **Consolidar el dominio** teórico y práctico de los conceptos de la unidad.
2. **Otorgar experiencia (`XP`)** para la progresión de nivel y racha del estudiante.
3. **Desbloquear la unidad siguiente** del recorrido curricular.

En ningún componente, ruta, esquema de base de datos ni documento curricular de CodeNexus se emiten acreditaciones externas, credenciales académicas ni documentos descargables al aprobar un curso o un examen de unidad. El escaneo automatizado de seeds y documentación exige **0 coincidencias** con términos relacionados con acreditación externa o emisión de documentos oficiales.

---

## 3. Matriz técnica de compatibilidad del sandbox (`worker.py` y Pagila)

El servicio de ejecución (`backend/workers/python-sandbox/worker.py` y `Dockerfile` basado en `python:3.11-slim`) ejecuta el código enviado desde el navegador bajo el usuario sin privilegios `sandboxuser` (`UID 10001`), sin acceso a red externa y con límites estrictos del kernel (`resource.setrlimit`):

### Límites globales del entorno de ejecución

| Parámetro | Valor exacto en `worker.py` / `api/execute` | Implicación curricular |
| --- | --- | --- |
| **Longitud máxima de código** | `20_000` caracteres (`len(code) > 20_000`) | Ejemplos, `initialCode`, soluciones y harnesses combinados deben mantenerse muy por debajo de 20 KB. |
| **Tamaño máximo de salida** | `MAX_OUTPUT_BYTES = 1_000_000` bytes (~1 MB) | Salidas concisas; evita bucles infinitos o impresiones masivas que disparen `\n[output truncated]`. |
| **Tamaño máximo de artefacto** | `RLIMIT_FSIZE = 16 MiB` (`16 * 1024 * 1024`) | El binario compilado y archivos temporales no pueden exceder 16 MiB. |
| **Límite de procesos/hilos** | `RLIMIT_NPROC = (24, 24)` | Se fijan `TOKIO_WORKER_THREADS=1`, `GOMAXPROCS=1`, `NODE_OPTIONS=--v8-pool-size=1`, `ActiveProcessorCount=1` y linker `bfd` en Rust. |
| **Memoria virtual (`RLIMIT_AS`)** | `1 GiB` por defecto · `1.5 GiB` en Java | Evitar reservas gigantescas de heap o estructuras recursivas sin cota. |
| **Core dumps** | `RLIMIT_CORE = (0, 0)` | Sin volcado de memoria ante fallos. |
| **Entrada estándar (`stdin`)** | No interactiva (sin flujo de entrada) | **Prohibido** usar `input()`, `Scanner(System.in)`, `std::cin`, `scanf()`, `std::io::stdin()` o `readline`. |
| **Directorio de trabajo efímero** | `tempfile.TemporaryDirectory(prefix="codenexus-")` en `/tmp` (`in_workspace`, `0o770`, `SANDBOX_UID`) | **Ya permite crear, escribir y leer archivos con rutas relativas** dentro del directorio de trabajo efímero por ejecución (Python `open()`/`pathlib.Path`, Java `FileWriter`/`FileReader`/`BufferedReader`/`Scanner(new File(...))`, C++ `<fstream>`, C `FILE*`, Rust `std::fs`, JS/TS `node:fs` y `fs/promises`). Siguen prohibidos la red, las rutas absolutas externas y la lectura interactiva por `stdin`. |
| **Trazado Python** | `MAX_TRACE_POINTS = 1000` (`sys.settrace`) | El trazado de variables locales en Python registra hasta 1 000 líneas ejecutadas. |

---

### Matriz de los 8 runtimes reales

| Lenguaje | Runtime / Compilador (`Dockerfile` + `worker.py`) | Flags y comando exacto en `worker.py` | Timeouts y memoria | Bibliotecas permitidas | Restricciones críticas para currículo y validación |
| --- | --- | --- | --- | --- | --- |
| **Python** | `python:3.11-slim` (wrapper `sys.settrace` sobre `main.py`) | `python wrapper.py` ejecutando `compile(code, 'main.py', 'exec')` | Ejecución: `5 s` · AS: `1 GiB` | Biblioteca estándar de Python 3.11 (`open()`, `pathlib.Path` sobre rutas relativas) + `numpy` en `U5-L05` (requiere ajuste previo en worker) | Sin paquetes de red ni otros terceros no incluidos (`pandas`, `requests`). Para `numpy` (`U5-L05`) ver ajustes previos del worker. Salida determinista; ordenar conjuntos/diccionarios si el orden importa y no depender de reloj real. |
| **JavaScript** | Node.js 20.x | `node main.js` (`NODE_OPTIONS=--v8-pool-size=1`) | Ejecución: `5 s` · AS: `1 GiB` | APIs estándar de Node 20 (ECMAScript moderno, `Promise`, `Map`, `Set`, `Intl`, `RegExp`, `node:fs` / `fs/promises` en rutas relativas) | Sin `npm install` ni módulos externos. Evitar `setTimeout` con retardos largos (mantener en `0`–`20 ms`) y garantizar orden determinista en salidas asíncronas y de archivos en el workspace efímero (`U7-L04`). |
| **TypeScript** | `typescript` global (`tsc`) + Node.js 20.x | `tsc --project .` con `tsconfig.json` (`strict: true`, `skipLibCheck: true`, `target: ES2022`, `module: commonjs`, `moduleDetection: force`, `noEmitOnError: true`) + `node main.js` | Compilación `tsc`: `15 s` · Ejecución `node`: `8 s` · AS: `1 GiB` | Lib estándar ES2022 + Node runtime (`node:fs` y `fs/promises` en `U6-L04` requieren `@types/node` en el worker) | Todo código debe compilar sin errores ni advertencias bajo `--strict` (`noImplicitAny`, `strictNullChecks`, etc.). `moduleDetection: force` trata cada archivo como módulo aislado (sin colisiones globales). Ver ajuste previo de `@types/node` para `U6-L04`. |
| **Java** | `default-jdk` (`javac` + `java`) | `javac` y `java -cp . Main` con `-XX:ActiveProcessorCount=1 -XX:+UseSerialGC -Xms16m -Xmx128m -XX:ReservedCodeCacheSize=32m -XX:CompressedClassSpaceSize=32m -XX:MaxMetaspaceSize=128m` | Compilación: `15 s` · Ejecución: `10 s` · AS: `1.5 GiB` | `java.lang`, `java.util`, `java.util.stream`, `java.io` (`FileWriter`, `FileReader`, `BufferedReader`, `File`, `Scanner`) del JDK | Archivo único `Main.java`: la clase principal debe llamarse `public class Main` (o `class Main`) con `public static void main(String[] args)`. Evitar clases `public` adicionales en el mismo archivo; usar `LinkedHashMap`/`TreeSet` para salidas ordenadas y rutas relativas para archivos (`U6-L04`). |
| **C** | `gcc` (C11) | `gcc -std=c11 main.c -o main.c.out` y luego `./main.c.out` | Compilación: `15 s` · Ejecución: `5 s` · AS: `1 GiB` | Cabeceras estándar C11 (`<stdio.h>` con `FILE*`, `<stdlib.h>`, `<stdint.h>`, `<stdbool.h>`, `<string.h>`, `<limits.h>`, `<ctype.h>`) | **No enlaza `-lm`**: evitar funciones de `<math.h>` que requieran librería matemática enlazada. **Prohibido imprimir `%p`** (direcciones de memoria aleatorias por ASLR rompen la comparación de `stdout`). En `U7-L05` usar rutas relativas en el workspace efímero. |
| **C++** | `g++` (C++17) | `g++ -std=c++17 main.cpp -o main.cpp.out` y luego `./main.cpp.out` | Compilación: `30 s` · Ejecución: `15 s` · AS: `1 GiB` | Biblioteca estándar y STL de C++17 (`<iostream>`, `<fstream>`, `<sstream>`, `<vector>`, `<map>`, `<algorithm>`, `<memory>`, `<optional>`, `<variant>`, etc.) | Archivo único `main.cpp`. Sin `std::cin`, sin imprimir punteros crudos/direcciones hexadecimales volátiles y usando contenedores ordenados (`std::map`, `std::set`) o `std::sort` antes de imprimir. En `U7-L04` usar rutas relativas con `<fstream>` y `<sstream>`. |
| **Rust** | `rustup` toolchain `stable` (`rustc`) | `rustc -C codegen-units=1 -C link-arg=-fuse-ld=bfd main.rs -o main` y luego `./main` | Compilación: `60 s` · Ejecución: `15 s` · AS: `1 GiB` | Exclusivamente `std` (`std::collections`, `std::fs`, `std::io::BufReader`, `std::thread`, `std::sync`, etc.) | **Sin `Cargo.toml` ni crates externos**. Todo compila en un único `main.rs` (usando módulos internos `mod ... {}` cuando se enseñan módulos). Las pruebas de Unidad 7 se ejecutan desde `fn main()` con `assert!` / `assert_eq!` y mensajes verificables. Iterar `HashMap` ordenando claves antes de imprimir y usar rutas relativas en `std::fs` (`U4-L06`). |
| **SQL** | `postgresql-client` (`psql`) contra PostgreSQL **Pagila** | `psql postgresql://codenexus_reader:codenexus_reader@sandbox-db:5432/pagila --csv -c <query>` | Consulta: `10 s` · AS: `1 GiB` | SQL estándar PostgreSQL de solo lectura | Rol `codenexus_reader` con permiso exclusivo `SELECT` sobre esquema `public` (03-runner-readonly.sql). Toda consulta ejecutable actual debe ser `SELECT` o `WITH ... SELECT` determinista (`ORDER BY` con desempate por PK, `AT TIME ZONE 'UTC'` en `timestamptz`). Para `EXPLAIN (COSTS OFF)` (`U7-L04`), ver ajustes previos del worker. |

---

### Ajustes previos en el Docker worker para la fase de implementación

El directorio efímero `TemporaryDirectory` en `/tmp` gestionado por `in_workspace` en `backend/workers/python-sandbox/worker.py` ya habilita la lectura y escritura de archivos con rutas relativas en los 7 lenguajes compilados/interpretados sin cambios de permisos. Sin embargo, para cubrir el 100 % de los temas añadidos al pasar de documentación a `backend/prisma/seeds/` y `validate-seeds.ts`, deberán aplicarse tres ajustes concretos en el worker:

1. **Python (`numpy` en `U5-L05`)**: añadir `numpy` a `backend/workers/python-sandbox/requirements.txt` y fijar `OPENBLAS_NUM_THREADS=1` y `OMP_NUM_THREADS=1` dentro de `safe_env` en `backend/workers/python-sandbox/worker.py` para respetar el límite estricto `RLIMIT_NPROC = (24, 24)`.
2. **TypeScript (`node:fs` en `U6-L04`)**: instalar `@types/node` (accesible globalmente o resuelto vía `typeRoots` en el `Dockerfile` del worker) para que `tsc --strict` compile `import * as fs from "node:fs"` y `node:fs/promises` sin errores de tipos faltantes.
3. **SQL (`EXPLAIN (COSTS OFF)` en `U7-L04`)**: documentar que actualmente el rol `codenexus_reader` ejecuta consultas `SELECT` / `WITH` vía `psql --csv`, por lo que en la fase de implementación se evaluará si el validador del worker admite `EXPLAIN (COSTS OFF)` sobre consultas de solo lectura o si dicho diagnóstico se mantiene exclusivamente en evaluación teórica.

---

### Detalle del esquema Pagila y comparación CSV en SQL

Las consultas ejecutables de SQL operan exclusivamente sobre las **15 tablas base reales** definidas en `backend/workers/python-sandbox/init-db/01-schema.sql`:

- **Catálogo y reparto**: `actor` (200 filas), `category` (16), `language` (6), `film` (1 000), `film_actor` (5 462), `film_category` (2 367).
- **Geografía y operación**: `country` (109), `city` (600), `address` (603), `store` (500), `staff` (1 500), `inventory` (4 581).
- **Clientes y transacciones**: `customer` (599), `rental` (16 044), `payment` (16 049 filas particionadas en `payment_p2022_01` .. `payment_p2022_07`).

La validación en `ExecutionService.outputsMatch` y `validate-seeds.ts` compara la salida `--csv` de `psql` celda por celda mediante `parseCsv`:
- La primera fila corresponde a los **encabezados exactos** (por lo que los alias `AS` deben respetarse al pie de la letra).
- Se distingue estrictamente entre `NULL` (campo vacío sin comillas → `null`) y cadena vacía `""` (campo entrecomillado `""` → `""`).
- Un `ORDER BY` sin desempate único puede alterar el orden entre ejecuciones; por contrato, toda consulta ordenada incluye una clave primaria o columna única al final del `ORDER BY`.

---

## 4. Contrato de implementación futura en seeds y checklist de calidad (`validate-seeds.ts`)

Esta especificación documental sirve como fuente de verdad previa a la actualización de los archivos TypeScript en `backend/prisma/seeds/`.

### Estructuras de datos (`backend/prisma/seeds/types.ts`)

| Interfaz | Campos clave | Notas de contrato |
| --- | --- | --- |
| `LanguageSeed` | `slug`, `name`, `version`, `sections` | `sections` debe contener exactamente **7** `SectionSeed` ordenadas. |
| `SectionSeed` | `concept`, `lessons`, `exam?` | Cada unidad define `concept`, su arreglo de `lessons` y su `exam` (`UnitExamSeed`). |
| `ConceptSeed` | `slug`, `title`, `description`, `orderIndex` | `seed.ts` persiste `slug` como `${langData.slug}-${section.concept.slug}` y `orderIndex` en `1..7`. |
| `LessonSeed` | `title`, `previousTitle?`, `previousTitles?`, `type`, `xpReward`, `content` | `type` pertenece al enum `LessonType` (`INTRO`, `DEMO`, `EXERCISE_GUIDED`, `EXERCISE_FREE`, `PROJECT`, `BOSS`). |
| `LessonContent` | `theory`, `context`, `comparison?`, `instructions`, `initialCode`, `expectedOutput?`, `examples`, `exercises`, `hiddenValidation?` | Mínimo 2 `LessonExample` y 4 `LessonExerciseSeed`. `ConceptVisualizer` consume el flujo de teoría/ejemplos/pasos definido por lección. |
| `LessonExerciseSeed` / `ExamPracticalTaskSeed` | `id`, `title`, `prompt`, `hint`, `initialCode`, `expectedOutput`, `referenceSolution`, `mustContain?`, `mustNotContain?`, `hiddenValidation?` | `referenceSolution` se valida en `validate-seeds.ts` y se elimina antes de guardar en BD; `hiddenValidation` se guarda en JSON pero nunca sale por GraphQL. |
| `UnitExamSeed` | `title`, `description`, `passingScore?`, `xpReward?`, `theoryQuestions`, `practicalTasks` | `passingScore` por defecto `70`. Mínimo 5 `ExamTheoryQuestionSeed` (4 opciones, `correctIndex` en `0..3`, `explanation`) y 2 `ExamPracticalTaskSeed`. |
| `HiddenValidation` | `prefixCode?`, `sampleHarness?`, `hiddenHarness`, `hiddenExpectedOutput` | Permite evaluar funciones y casos ocultos combinando `[prefixCode, studentCode, hiddenHarness]`. |

---

### Reconciliación segura de BD y aislamiento de soluciones (`seed.ts` y `LearningService`)

1. **Preservación de UUIDs de conceptos y lecciones**:
   - En `backend/prisma/seed.ts`, cada `Concept` se reconcilia por `slug` (`${langData.slug}-${section.concept.slug}`) mediante `upsert`. Al migrar los nuevos slugs unificados de los `.md`, el seeder deberá resolver los slugs heredados (mapeo `previousSlugs` → nuevo slug) antes del `upsert` para conservar el mismo `concept.id` y la relación `UnitExam.conceptId`.
   - Cada `Lesson` se busca mediante `findExistingLesson` comparando `title`, `previousTitle` y `previousTitles[]` (en el concepto actual y luego en el lenguaje), actualizando la fila existente para no perder `lesson.id` ni `UserLessonProgress`.
   - Las lecciones y conceptos antiguos que ya no formen parte de las 7 unidades consolidadas se marcan con `isArchived: true` sin eliminar filas ni historial de usuario.
2. **Saneamiento estricto hacia cliente**:
   - `seed.ts` ejecuta `sanitizePracticalItem` y `sanitizeLessonContent`, eliminando `referenceSolution` antes de persistir en PostgreSQL.
   - `LearningService` (`sanitizeLessonContent` y `sanitizeUnitExam`) vuelve a filtrar los campos internos y **omite deliberadamente** `hiddenValidation`, `referenceSolution`, `mustContain`, `mustNotContain`, `correctOptionIndex`, `correctIndex` y `explanation` en las respuestas GraphQL previas al envío.

---

### Checklist de validación automatizada (`validate-seeds.ts`)

Cuando la especificación pase a fase de implementación modular (siguiendo la organización en `backend/prisma/seeds/rust/`, `curriculum.ts` y un módulo por unidad/lenguaje), cada seeder deberá superar **ambos modos** de `backend/prisma/seeds/validate-seeds.ts`:

- **Validación estructural (`--structural-only`)**:
  - [ ] Exactamente **7 unidades** por lenguaje (`orderIndex` `1..7`), con `concept.slug` únicos y `totalLessons >= minLessons` (26 a 30 según lenguaje).
  - [ ] Toda lección tiene `xpReward > 0`, `theory.trim().length >= 220` y `context.trim().length >= 60`.
  - [ ] Toda lección tiene `examples.length >= 2` (IDs únicos, `title`, `explanation`, `code` y `expectedOutput` no vacíos).
  - [ ] Toda lección tiene `exercises.length >= 4` con IDs únicos globales en su ámbito, `referenceSolution.trim() !== initialCode.trim()`, y todos los tokens de `mustContain` presentes y `mustNotContain` ausentes en `referenceSolution`.
  - [ ] Todo `UnitExam` tiene `theoryQuestions.length >= 5` (exactamente 4 opciones no vacías, `correctIndex` entero en `0..3`, `explanation` no vacía) y `practicalTasks.length >= 2`.
  - [ ] Todo `hiddenValidation` declarado posee `hiddenHarness` y `hiddenExpectedOutput` no vacíos.
  - [ ] **0 coincidencias** del filtro `PROHIBITED_WORDS_REGEX` en títulos, descripciones, teoría, contexto, comparativas, ejemplos, ejercicios, preguntas y explicaciones.
- **Validación integral en sandbox (Docker `python-sandbox`)**:
  - [ ] Ejecución de `ts-node prisma/seeds/validate-seeds.ts --lang=<lang>` con **100 % de éxito** en todos los `RunnableExample` (456 globales).
  - [ ] Ejecución de todas las `referenceSolution` de `exercises` (912 globales), tanto con `sampleHarness` (`expectedOutput`) como con `hiddenHarness` (`hiddenExpectedOutput`).
  - [ ] Ejecución de todas las `referenceSolution` de `practicalTasks` de examen (152 globales), tanto caso de muestra como caso oculto.
  - [ ] Ejecución idempotente de `npx prisma db seed` (con `SEED_LANGS=<lang>`) verificando que no se rompan UUIDs ni progreso previo de estudiantes.

---

## 5. Cursos de expansión planificados (Fases 2–6)

La hoja de ruta definida en el plan maestro [`../PLAN_EXPANSION_CODENEXUS.md`](../PLAN_EXPANSION_CODENEXUS.md) amplía CodeNexus desde los **8 lenguajes base** implementados en seeds hacia una plataforma de **14 rutas formativas**, apoyándose en dos cimientos previos:

- **Fase 0 (Rachas en zona horaria local, CI y estabilización base)**: consolidación de `currentStreak` en la zona horaria IANA del estudiante (`GamificationService`), badge de racha visible en cabecera/inicio, controles automáticos de CI y validación integral Docker de los 8 cursos base.
- **Fase 1 (Sandbox Libre tipo OnlineGDB en `/[locale]/sandbox`)**: entorno multi-archivo (`files[]`, `entryFile`, importación local segura sin *path traversal*) usable por invitados y usuarios autenticados sin alterar XP ni progreso curricular, junto con una mini base de datos PostgreSQL aislada por usuario/sesión (`codenexus_sandbox` con esquemas `sbx_<hash16>`, soporte DDL/DML completo y reinicio en 1 clic).

Sobre esa base, las **Fases 2–6** incorporan **6 nuevos cursos de 7 unidades progresivas** cada uno, manteniendo el estándar pedagógico de CodeNexus (`ConceptVisualizer`, mínimo 2 `RunnableExample`, exactamente 4 ejercicios escalonados `1/4`–`4/4` en `LessonWorkbench` y examen teórico-práctico por unidad de carácter exclusivamente formativo, sin acreditaciones externas).

### Tabla comparativa de inventario verificado (6 cursos de expansión)

| Curso | Documento | Unidades | Lecciones | Ejemplos (`RunnableExample`) | Ejercicios (`LessonWorkbench`) | Preguntas teóricas (Examen) | Retos prácticos (Examen) | XP total (Lecciones + Exámenes) | Líneas |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **HTML** | [`./html.md`](./html.md) | 7 | 25 | 50 | 100 | 42 | 21 | 6 050 (`4 200 + 1 850`) | 5 500 |
| **CSS** | [`./css.md`](./css.md) | 7 | 25 | 50 | 100 | 40 | 19 | 6 650 (`4 800 + 1 850`) | 5 258 |
| **Go** | [`./go.md`](./go.md) | 7 | 26 | 52 | 104 | 39 | 16 | 1 285 (`865 + 420`) | 6 195 |
| **Programación Científica con Python** | [`./python-cientifico.md`](./python-cientifico.md) | 7 | 25 | 50 | 100 | 40 | 16 | 2 610 (`1 730 + 880`) | 4 801 |
| **Express y Node.js** | [`./express-node.md`](./express-node.md) | 7 | 25 | 50 | 100 | 40 | 15 | 6 450 (`4 600 + 1 850`) | 8 974 |
| **Ciberseguridad y Hacking Ético CTF** | [`./ciberseguridad-ctf.md`](./ciberseguridad-ctf.md) | 7 | 25 | 50 | 100 | 42 | 15 | 3 415 (`1 995 + 1 420`) | 5 663 |
| **Subtotal expansión (6 cursos)** | **6 cursos** | **42** | **151** | **302** | **604** | **243** | **102** | **26 460 (`18 190 + 8 270`)** | **36 391** |
| **Total plataforma proyectado (14 cursos)** | **14 cursos** | **98** | **379** | **758** | **1 516** | **587** | **254** | **45 915 (`31 805 + 14 110`)** | **88 030** |

> **Nota de inventario**: Todos los conteos de la tabla anterior han sido verificados directamente contra las secciones de desarrollo y exámenes de los 6 documentos en `docs/curriculum/`, usando el mismo criterio de suma exacta de `xpReward` y conteo de líneas que los 8 cursos base.

---

### Mapa resumido de las 7 unidades y requisitos técnicos por curso

#### HTML ([`./html.md`](./html.md)) — Fase 2
- **Motor y validación técnica**: motor **`browser-preview`** en cliente (`BrowserPreview` con `<iframe sandbox>` sin `allow-scripts` ni `allow-same-origin` y CSP `default-src 'none'`) combinado con validación determinista de árbol DOM en servidor (`parse5`, aserciones estructurales de etiquetas, atributos y jerarquía) sin consumir slots de `worker.py`.
1. `fundamentos-html` — Fundamentos de HTML5 (`U1-L01`..`U1-L04`): anatomía de documento HTML5, jerarquía `h1`–`h6`/párrafos/énfasis semántico, enlaces relativos/anclas e imágenes accesibles con `alt` y `<figure>`.
2. `estructura-y-listas` — Estructura semántica y listas (`U2-L01`..`U2-L03`): listas ordenadas/desordenadas/de descripción, regiones semánticas (`header`, `nav`, `main`, `article`, `aside`, `footer`) y citas/código/fechas/`abbr`.
3. `tablas-y-datos` — Tablas de datos accesibles (`U3-L01`..`U3-L03`): anatomía básica (`table`, `caption`, `tr`, `th`, `td`), secciones `thead`/`tbody`/`tfoot` con `scope` y celdas combinadas (`colspan`/`rowspan`) accesibles.
4. `formularios-modernos` — Formularios modernos y validación nativa (`U4-L01`..`U4-L04`): `form`/`label for`/controles base, inputs tipados (`email`, `number`, `date`), `select`/`textarea`/`datalist` y `fieldset`/`legend` con validación declarativa.
5. `multimedia-y-embed` — Multimedia e incrustación segura (`U5-L01`..`U5-L03`): `<audio>` y `<video>` nativos con `<track kind="captions">`, imágenes responsivas (`picture`/`srcset`) con carga diferida y marcos seguros/SVG semántico inline.
6. `accesibilidad-y-seo-html` — Accesibilidad web y SEO técnico (`U6-L01`..`U6-L04`): landmarks/skip-link/orden lógico de foco, fundamentos prácticos de WAI-ARIA, metadatos SEO/canonical/tarjetas sociales y datos estructurados JSON-LD.
7. `html-interactivo-y-arquitectura` — HTML moderno, interacción nativa y arquitectura (`U7-L01`..`U7-L04`): `<details>`/`<summary>`/`<dialog>`, `<template>`/`data-*`, hints de rendimiento en `<head>` y proyecto integrador de landing documental semántica y accesible.

#### CSS ([`./css.md`](./css.md)) — Fase 2
- **Motor y validación técnica**: motor **`browser-preview`** en cliente (`BrowserPreview` con `<iframe sandbox>` sobre fixture HTML de solo lectura `previewHtml`) más validación determinista de reglas, selectores, propiedades y estilos computados/AST en servidor (`css-tree`), 100 % CSS puro sin Tailwind ni frameworks externos.
1. `fundamentos-y-cascada` — Fundamentos y cascada (`U1-L01`..`U1-L04`): selectores básicos, combinadores (` `, `>`, `+`, `~`) y atributos, pseudoclases/pseudoelementos (`:hover`, `:focus-visible`, `:nth-child`, `::before`/`::after`), y cascada/herencia/especificidad (`:where()`, `:is()`).
2. `modelo-de-caja-y-unidades` — Modelo de caja, unidades y flujo (`U2-L01`..`U2-L03`): *box model* y `box-sizing: border-box`, unidades relativas (`rem`, `em`, `ch`, `dvh`) con `clamp()`, y modos `display` con control de `overflow`.
3. `color-tipografia-y-temas` — Color, tipografía y temas visuales (`U3-L01`..`U3-L04`): `hex`/`rgb`/`hsl`/`oklch` y contraste WCAG, ritmo tipográfico (`line-height`, `text-wrap: balance`), `--custom-properties` y temas claro/oscuro (`color-scheme`, `prefers-color-scheme`, `light-dark()`).
4. `flexbox-moderno` — Maquetación unidimensional con Flexbox (`U4-L01`..`U4-L03`): ejes principal/cruzado y `gap`, control de hijos (`flex-wrap`, `flex-grow`/`shrink`/`basis`, `order`) y patrones reales responsivos.
5. `css-grid-y-layouts` — Maquetación bidimensional con CSS Grid (`U5-L01`..`U5-L04`): retículas `fr`/`repeat()`/`minmax()`, líneas y `grid-template-areas`, grillas automáticas (`auto-fit` vs `auto-fill`) y combinación Grid + Flexbox.
6. `posicionamiento-responsive-y-movimiento` — Posicionamiento, responsive y movimiento (`U6-L01`..`U6-L04`): `relative`/`absolute`/`fixed`/`sticky` y *stacking context*, `@media` + Container Queries (`@container`), transiciones/transformaciones 2D y `@keyframes` con `prefers-reduced-motion`.
7. `arquitectura-css-avanzada` — Arquitectura CSS moderna sin frameworks (`U7-L01`..`U7-L03`): capas `@layer` y selector `:has()`, estados accesibles (`:focus-visible`, `44px`, `forced-colors`, propiedades lógicas) y proyecto integrador de mini sistema de diseño CSS puro.

#### Go ([`./go.md`](./go.md)) — Fase 3
- **Motor y validación técnica**: distribución oficial de **Go 1.23+** instalada desde tarball verificado por SHA-256 en el contenedor `python-sandbox`, ejecutando un único `main.go` bajo `GOMAXPROCS=1`, `CGO_ENABLED=0`, `GOPROXY=off`, `GOSUMDB=off` y `GOCACHE=/tmp/go-cache`, usando exclusivamente la biblioteca estándar (`std`), sin `fmt.Scan` ni acceso a red.
1. `primeros-pasos-go` — Primeros pasos en Go (`U1-L01`..`U1-L04`): `package main` y `fmt`, variables (`var`, `:=`)/valores cero/`iota`, tipos básicos/`rune`/conversiones explícitas y utilidades de `strings`.
2. `control-de-flujo-y-funciones` — Control de flujo y funciones (`U2-L01`..`U2-L04`): `if` con sentencia corta y `switch`, bucle único `for` (clásico, condición y `range`), múltiples retornos/variádicos y `defer` LIFO con closures.
3. `colecciones-en-go` — Colecciones y manejo eficiente de datos (`U3-L01`..`U3-L04`): arreglos fijos vs `slices` (`len`, `cap`, `append`, `make`), `copy` y paquete `slices`, `map[K]V` con *comma ok* e iteración ordenada, y `rune` vs `byte` con `strings.Builder`.
4. `structs-punteros-y-metodos` — Structs, punteros y métodos (`U4-L01`..`U4-L04`): `struct` y *embedding*, punteros seguros (`&`, `*`, `nil`), métodos por valor/puntero con constructores `New...` y encapsulación por visibilidad.
5. `interfaces-y-errores` — Interfaces y manejo idiomático de errores (`U5-L01`..`U5-L04`): interfaces implícitas (`fmt.Stringer`, `io.Reader`/`Writer`), errores como valores (`errors.New`, `fmt.Errorf` con `%w`), `errors.Is`/`errors.As` y *type switch* con `panic`/`recover` acotado.
6. `genericos-y-stdlib` — Genéricos y biblioteca estándar práctica (`U6-L01`..`U6-L03`): genéricos `[T any]`/`cmp.Ordered`, lectura/escritura de archivos en workspace temporal (`os`, `bufio.Scanner`, `filepath`) y `encoding/json` + `regexp`.
7. `concurrencia-y-pruebas-go` — Concurrencia, sincronización y pruebas en Go (`U7-L01`..`U7-L03`): goroutines, `sync.WaitGroup` y `sync.Mutex`, canales con búfer/`select`/*worker pool* acotado, y `context.WithTimeout` con pruebas deterministas en `main()`.

#### Programación Científica con Python ([`./python-cientifico.md`](./python-cientifico.md)) — Fase 4
- **Motor y validación técnica**: runtime Python 3.11+ en `worker.py` ampliado con **`numpy`, `pandas`, `scipy` y `matplotlib`**, fijando **`MPLBACKEND=Agg`** y limitando hilos BLAS/OMP a `1` (`OPENBLAS_NUM_THREADS=1`, `OMP_NUM_THREADS=1`, `MKL_NUM_THREADS=1`, `NUMEXPR_NUM_THREADS=1`) para cumplir `RLIMIT_NPROC=24`; soporta captura y visor inline de artefactos `.png`/`.svg` generados en el `TemporaryDirectory` (bloqueando enlaces simbólicos y limitando tamaño/cantidad).
1. `numpy-cientifico` — NumPy científico y cálculo vectorizado (`U1-L01`..`U1-L04`): creación de arreglos (`linspace`, `arange`, `zeros`/`eye`), máscaras booleanas/`np.where`, *broadcasting* con `ufunc` y `reshape`/apilamiento/estadística descriptiva.
2. `algebra-lineal-numerica` — Álgebra lineal numérica (`U2-L01`..`U2-L03`): vectores, normas y similitud coseno, matrices 2D (`@`, `.T`, `det`, `inv`, rango) y sistemas lineales `solve`/`eig`/`svd`.
3. `analisis-con-pandas` — Análisis tabular con Pandas (`U3-L01`..`U3-L04`): `Series` y `DataFrame` (`.loc`/`.iloc`), filtrado compuesto y `sort_values` determinista, limpieza (`isna`, `fillna`, `dropna`, `.astype`) y `groupby`/`pivot_table`/`merge`.
4. `visualizacion-matplotlib` — Visualización científica con Matplotlib (`U4-L01`..`U4-L04`): `Figure`/`Axes` en backend `Agg` con exportación PNG/SVG, líneas/dispersión accesibles, barras/histogramas/cajas y paneles `plt.subplots` reproducibles.
5. `probabilidad-y-estadistica` — Probabilidad, simulación y estadística (`U5-L01`..`U5-L03`): `np.random.default_rng(semilla)` y Monte Carlo determinista, distribuciones en `scipy.stats` (`norm`, `binom`, `poisson`) y correlación/contrastes (`pearsonr`, `ttest_ind`, `chi2_contingency`).
6. `metodos-numericos-scipy` — Métodos numéricos con SciPy (`U6-L01`..`U6-L04`): interpolación 1D (`interp`, `interp1d`), ajuste polinomial y `curve_fit`, raíces y optimización (`root_scalar`, `minimize`) e integración/EDOs (`quad`, `solve_ivp`).
7. `flujo-cientifico-reproducible` — Flujo científico reproducible (`U7-L01`..`U7-L03`): lectura/escritura CSV/JSON en workspace temporal, series temporales (`to_datetime`, `rolling`) y proyecto integrador científico con exportación numérica y gráfica verificable.

#### Express y Node.js ([`./express-node.md`](./express-node.md)) — Fase 5
- **Motor y validación técnica**: Node.js 20.x con **`express` (`express@4`) preinstalado** en el contenedor `python-sandbox` y resuelto vía `NODE_PATH` (sin `npm install` ni salida a Internet); toda prueba de servidor HTTP o Express se ejecuta de forma determinista sobre loopback efímero **`127.0.0.1:0` + `fetch` local + `server.close()`** dentro de `try { ... } finally { ... }`.
1. `fundamentos-node-backend` — Fundamentos de Node.js en backend (`U1-L01`..`U1-L04`): Event Loop/`process`/`EventEmitter`, `Buffer`/streams/`pipeline`, `node:fs/promises` en workspace temporal y `node:http` con prueba loopback controlada.
2. `primeros-pasos-express` — Primeros pasos con Express (`U2-L01`..`U2-L04`): `express()` y métodos HTTP, `req.params`/`req.query`, códigos de estado semánticos con cabeceras y `express.json()` para contratos REST.
3. `middlewares-y-errores` — Middlewares y manejo de errores (`U3-L01`..`U3-L03`): cadena `(req, res, next)`, middlewares selectivos/`res.locals` y manejador centralizado de errores `(err, req, res, next)` en handlers `async`.
4. `arquitectura-modular-rest` — Arquitectura modular REST (`U4-L01`..`U4-L04`): `express.Router()` y versionado `/api/v1`, capas ruta→controlador→servicio→repositorio, validación estricta sin dependencias externas y filtrado/ordenamiento/paginación determinista.
5. `persistencia-y-datos` — Persistencia y manejo de datos (`U5-L01`..`U5-L03`): repositorio CRUD en `Map` con idempotencia, persistencia JSON segura con `node:fs/promises` y consultas relacionales parametrizadas en laboratorio.
6. `seguridad-y-autenticacion-express` — Seguridad y autenticación en Express (`U6-L01`..`U6-L04`): cabeceras defensivas y límites de body, hashing con `node:crypto` (`scryptSync` + `timingSafeEqual`), tokens HMAC-SHA256 `Bearer` y RBAC con *rate limiting* determinista.
7. `pruebas-y-proyecto-api` — Pruebas, observabilidad y proyecto API (`U7-L01`..`U7-L03`): pruebas con `node:assert/strict` sobre `127.0.0.1:0`, logs JSON estructurados/`X-Request-Id`/`/health` y proyecto integrador de mini API REST completa.

#### Ciberseguridad y Hacking Ético CTF ([`./ciberseguridad-ctf.md`](./ciberseguridad-ctf.md)) — Fase 6
- **Motor, tema visual y Toolkit integrado**: laboratorios **100 % offline** en Python 3.11 biblioteca estándar + `sqlite3` en memoria/efímero (cero red externa, cero escaneos reales y salidas deterministas); activa en `CourseShell` el tema visual dedicado **`data-course-theme="ctf-terminal"`** estilo Terminal/Kali en Pure CSS (paleta verde fósforo/cian con paridad claro/oscuro) y el **Toolkit integrado H1–H6**:
  - **H1 — Inspector & Constructor HTTP Local**: envía peticiones simuladas (`GET`/`POST`, cabeceras, cookies) contra manejadores locales en memoria o loopback del ejercicio, sin salida a Internet.
  - **H2 — Decodificador / Transformador Multi-formato**: convierte Base64, Base64URL, Hex, URL encoding, ASCII/XOR y descompone tokens JWT.
  - **H3 — Analizador de Hashes & Cripto educativo**: verifica `MD5`/`SHA-256`/`HMAC`, auditorías acotadas de diccionario en laboratorio y análisis de frecuencias.
  - **H4 — Explorador de Archivos y Logs (`grep` controlado)**: inspecciona el `TemporaryDirectory` efímero, archivos `.ocultos` y bitácoras HTTP/Auth.
  - **H5 — Cliente SQL del Laboratorio**: ejecuta y contrasta SQLi frente a consultas parametrizadas (`?`) sobre `sqlite3` aislado en memoria.
  - **H6 — Validador `FLAG{...}` y Parcheo Dual**: verifica tanto la captura controlada de `FLAG{...}` como la batería defensiva de remediación (flujo legítimo + bloqueo de payloads de ataque).
1. `fundamentos-terminal-y-recon` — Fundamentos, ética, terminal y reconocimiento (`U1-L01`..`U1-L04`): ética profesional/tríada CIA/`FLAG{...}`, reconocimiento en `workspace` (`pathlib`, `.ocultos`), codificaciones encadenadas (ASCII/Hex/Base64/URL) y análisis HTTP local simulado.
2. `criptografia-y-hashing` — Criptografía clásica, hashing y aleatoriedad (`U2-L01`..`U2-L04`): César/XOR por análisis controlado, `MD5` vs `SHA-256` con *salt*, integridad con `HMAC-SHA256` (`hmac.compare_digest`) y `random.seed` predecible frente a `secrets`.
3. `inyecciones-sql-y-comandos` — Inyecciones SQL y de comandos en laboratorio (`U3-L01`..`U3-L04`): SQLi en `sqlite3` en memoria, extracción `UNION SELECT` sobre `sqlite_master`, remediación con consultas parametrizadas (`?`) e inyección de comandos simulada con defensa sin shell.
4. `vulnerabilidades-web-y-acceso` — Vulnerabilidades web comunes y control de acceso (`U4-L01`..`U4-L03`): *Path Traversal* acotado y defensa con `Path.resolve()`/`is_relative_to()`, IDOR/control de acceso roto y XSS reflejado con `html.escape` + CSP.
5. `autenticacion-sesiones-y-jwt` — Autenticación, sesiones y JWT (`U5-L01`..`U5-L03`): anatomía JWT y fallos `alg: none`/secreto débil, cookies `HttpOnly`/`Secure`/`SameSite` contra fijación de sesión y endurecimiento completo de validadores `HS256`.
6. `forense-logs-y-codigo-seguro` — Forense de bitácoras, lógica de negocio y código seguro (`U6-L01`..`U6-L04`): caza de secretos con regex, análisis forense de logs HTTP/Auth, fallos de lógica de negocio y lectura defensiva con cotas estrictas de entrada.
7. `retos-ctf-integradores` — Retos CTF integradores Red + Blue Team (`U7-L01`..`U7-L03`): Misión 1 (Web + SQLi + JWT), Misión 2 (Forense + Cripto XOR/Base64 + Path Traversal) y Misión 3 (auditoría integral de 3 vulnerabilidades encadenadas con captura de `FLAG{...}` y remediación verificada).
