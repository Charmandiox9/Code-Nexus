# Curso de SQL — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Lenguaje** | SQL — PostgreSQL (`slug: "sql"`) |
| **Versión objetivo del motor** | PostgreSQL 15 (`psql --csv`) |
| **Base de datos de práctica** | **Pagila** (15 tablas reales: `actor`, `address`, `category`, `city`, `country`, `customer`, `film`, `film_actor`, `film_category`, `inventory`, `language`, `payment`, `rental`, `staff`, `store`) |
| **Modelo de ejecución en sandbox** | `psql postgresql://codenexus_reader:codenexus_reader@sandbox-db:5432/pagila --csv -c "<query>"` (timeout 10 s, usuario `codenexus_reader` estrictamente de **solo lectura**) |
| **Formato de salida evaluado** | CSV estándar generado por `psql --csv`: primera línea con encabezados de columna separados por coma y filas siguientes con valores separados por coma (`NULL` como campo vacío, booleanos como `t`/`f`) |
| **Estructura curricular** | 7 unidades progresivas · 30 lecciones · 120 ejercicios prácticos · 7 exámenes de unidad |
| **XP total estimado** | 1 505 XP (1 045 XP en 30 lecciones de 15 a 50 XP + 460 XP en 7 exámenes de 50 a 85 XP; detalle en Sección 2) |
| **Idioma del contenido** | 100 % español (consultas SQL, palabras clave, nombres reales de tablas/columnas de Pagila y salidas CSV reales en sintaxis nativa) |
| **Propósito de los exámenes** | Validar dominio conceptual y práctico de cada unidad, otorgar XP y desbloquear la unidad siguiente |

### Visión pedagógica

Este currículo convierte el aprendizaje de SQL en una progresión clara, verificable y orientada a datos reales sobre la base relacional **Pagila** (catálogo de películas, actores, inventario de tiendas, clientes, alquileres y pagos de 2022), adaptada al formato interactivo de CodeNexus (`ConceptVisualizer`, `RunnableExample`, `LessonWorkbench` y `UnitExamWorkbench`).

1. **Del dato simple al análisis multidimensional**: el estudiante comienza proyectando columnas y filtrando filas individuales, avanza hacia búsqueda por expresiones regulares POSIX, transformación con expresiones, fechas, arrays nativos y `JSONB`, conecta múltiples tablas con `JOIN`, resume conjuntos con `GROUP BY` / `HAVING` / `FILTER` / `ROLLUP` / `CUBE` / `GROUPING SETS`, compone consultas por etapas y recursivas con subconsultas y CTEs (`WITH RECURSIVE`), y culmina con analítica de ventana (`OVER`, `ROW_NUMBER`, `LAG`, `NTILE`, `FIRST_VALUE`, `LAST_VALUE`) y fundamentos de arquitectura SQL (DDL, DML, índices B-Tree, vistas, vistas materializadas, diagnóstico `EXPLAIN (COSTS OFF)`, normalización y ACID).
2. **Consultas 100 % deterministas sobre esquema real**: toda consulta ejecutable en lecciones, ejemplos y exámenes utiliza exclusivamente las 15 tablas reales de Pagila (`backend/workers/python-sandbox/init-db/01-schema.sql` y `02-data.sql`), con desempates explícitos por clave primaria (`film_id`, `actor_id`, `customer_id`, `payment_id`, etc.) y zonas horarias fijadas con `AT TIME ZONE 'UTC'` cuando se extraen partes de `timestamptz`.
3. **Práctica escalonada sin repetición mecánica**: cada lección incluye exactamente 4 ejercicios distintos y progresivos (`1/4` calentamiento guiado → `2/4` aplicación directa → `3/4` variación, caso límite o depuración → `4/4` mini-integrador accesible).
4. **Respeto estricto del sandbox de solo lectura**: debido a que el rol `codenexus_reader` solo tiene permisos `SELECT`, todas las consultas ejecutables (`RunnableExample`, ejercicios y retos prácticos de examen) son sentencias `SELECT` o `WITH ... SELECT` de solo lectura. Los conceptos de modificación y arquitectura (`CREATE TABLE`, `INSERT`, `UPDATE`, `DELETE`, vistas, vistas materializadas, `EXPLAIN (COSTS OFF)`, índices y transacciones ACID) se abordan en profundidad teórica y evaluación conceptual en la Unidad 7.

### Referencia rápida del esquema Pagila (15 tablas reales)

| Tabla | Clave primaria | Columnas principales y relaciones |
| --- | --- | --- |
| `actor` | `actor_id` | `first_name`, `last_name`, `last_update` (200 filas) |
| `country` | `country_id` | `country`, `last_update` (109 filas) |
| `city` | `city_id` | `city`, `country_id` → `country`, `last_update` (600 filas) |
| `address` | `address_id` | `address`, `address2` (4 nulos / 599 cadenas vacías), `district`, `city_id` → `city`, `postal_code`, `phone` (603 filas) |
| `language` | `language_id` | `name` (`character(20)` con relleno de espacios), `last_update` (6 filas) |
| `category` | `category_id` | `name`, `last_update` (16 filas) |
| `film` | `film_id` | `title`, `description`, `release_year` (2006–2023), `language_id` → `language`, `original_language_id` (NULL), `rental_duration`, `rental_rate`, `length`, `replacement_cost`, `rating` (`G`, `PG`, `PG-13`, `R`, `NC-17`), `special_features`, `fulltext` (1 000 filas) |
| `film_actor` | `(actor_id, film_id)` | Puente N:M entre `actor` y `film` (5 462 filas) |
| `film_category` | `(film_id, category_id)` | Puente N:M entre `film` y `category` (2 367 filas) |
| `store` | `store_id` | `manager_staff_id` → `staff`, `address_id` → `address` (500 filas) |
| `staff` | `staff_id` | `first_name`, `last_name`, `address_id`, `email`, `store_id` → `store`, `active` (`boolean`), `username`, `password`, `picture` (1 500 filas) |
| `customer` | `customer_id` | `store_id` → `store`, `first_name`, `last_name`, `email`, `address_id` → `address`, `activebool` (`boolean`), `create_date`, `active` (`integer`: 0 o 1) (599 filas) |
| `inventory` | `inventory_id` | `film_id` → `film`, `store_id` → `store` (4 581 filas; 42 películas no tienen copias) |
| `rental` | `rental_id` | `rental_date`, `inventory_id` → `inventory`, `customer_id` → `customer`, `return_date` (183 nulos), `staff_id` → `staff` (16 044 filas) |
| `payment` | `(payment_date, payment_id)` | `customer_id`, `staff_id`, `rental_id`, `amount`, `payment_date` (particionada en 2022-01..2022-07; 16 049 filas) |

---

## 2. Mapa de progresión, desbloqueo y migración

### Reglas de progresión y desbloqueo

- **Inicio abierto**: `U1-L01` (`Anatomía de SELECT, FROM y alias`) está disponible desde el primer ingreso, incluido el modo invitado sin persistencia.
- **Desbloqueo secuencial por lección**: dentro de cada unidad, aprobar los 4 ejercicios prácticos de la lección actual desbloquea inmediatamente la lección siguiente.
- **Examen de unidad**: al completar la última lección de la unidad `N`, se habilita el **Examen de la Unidad `N`** (`/aprender/sql/examen/<unitSlug>`). Aprobar tanto la parte teórica como los retos prácticos del examen otorga la recompensa de XP del examen y desbloquea `U<N+1>-L01`.
- **Preservación de progreso histórico**: todos los `concept.slug` heredados y los 44 pares `title` / `previousTitle` presentes en `backend/prisma/seeds/sql.ts` y `sql-curriculum.ts` se reconcilian mediante `previousSlugs` y `previousTitles` para conservar UUIDs y avances previos sin regresiones.

### Tabla A: Reconciliación de unidades / conceptos (`backend/prisma/seeds/sql.ts`)

| Orden | Slug nuevo | Título nuevo | Slug heredado en `sql.ts` | Título heredado en `sql.ts` | Estrategia de migración en Prisma |
| --- | --- | --- | --- | --- | --- |
| 1 | `fundamentos-select` | Fundamentos de consulta | `sql-basics` (`orderIndex: 1`) | Fundamentos de consultas SQL | Migrar `Concept` por `previousSlugs: ["sql-basics"]`; conservar UUID de unidad 1 |
| 2 | `orden-y-filtros-texto` | Ordenamiento, paginación y texto/nulos | `sorting-pagination` (`orderIndex: 2`) y `pattern-matching` (`orderIndex: 3`, parcial) | Orden y paginación / Texto, patrones y valores NULL | Reutilizar UUID de `sorting-pagination` con `previousSlugs: ["sorting-pagination", "pattern-matching"]` |
| 3 | `expresiones-y-funciones` | Transformación de datos y expresiones | `pattern-matching` (parcial) y `subqueries-advanced` (lección `CASE`) | Texto, patrones y valores NULL / Subconsultas y clasificación | Crear `Concept` en `orderIndex: 3` y reasignar lecciones de funciones de cadena y `CASE` |
| 4 | `relaciones-join` | Relaciones y uniones | `joins` (`orderIndex: 4`) | Relaciones entre tablas | Migrar `Concept` por `previousSlugs: ["joins"]`; conservar UUID de unidad 4 |
| 5 | `agregaciones-y-grupos` | Agregaciones y analítica de grupos | `aggregate-functions` (`orderIndex: 5`) y `grouping` (`orderIndex: 6`) | Funciones de Agregación / Agrupar y filtrar resúmenes | Reutilizar UUID de `aggregate-functions` con `previousSlugs: ["aggregate-functions", "grouping"]` |
| 6 | `subconsultas-y-cte` | Subconsultas, CTEs y conjuntos | `subqueries-advanced` (`orderIndex: 7`, parcial) | Subconsultas y clasificación | Migrar `Concept` por `previousSlugs: ["subqueries-advanced"]` hacia `orderIndex: 6` |
| 7 | `sql-analitico-y-arquitectura` | Analítica de ventana y arquitectura SQL | `subqueries-advanced` (lecciones avanzadas de ventana en `sql-curriculum.ts`) | Subconsultas y clasificación | Crear `Concept` en `orderIndex: 7` y reconciliar lecciones heredadas de `ROW_NUMBER`, acumulados y ranking |

### Tabla B: Mapa completo de lecciones (30 lecciones) y reconciliación de `previousTitles` (44 lecciones heredadas)

| Código | Título nuevo | Unidad | XP | Prerequisito | `previousTitles` reconciliados desde `sql.ts` y `sql-curriculum.ts` |
| --- | --- | --- | --- | --- | --- |
| `U1-L01` | Anatomía de `SELECT`, `FROM` y alias (`AS`) | 1 | 15 | Ninguno (abierta) | `"Ejecutar una consulta sencilla"`, `"Introducción a las Bases de Datos"`, `"Leer datos de una tabla"`, `"Tu Primera Consulta"`, `"Escoger columnas específicas"`, `"Seleccionando Columnas Específicas"` |
| `U1-L02` | Eliminación de duplicados con `DISTINCT` | 1 | 20 | `U1-L01` | `"Eliminar duplicados con DISTINCT"`, `"Eliminando Duplicados con DISTINCT"` |
| `U1-L03` | Filtrado preciso con `WHERE` y comparadores | 1 | 20 | `U1-L02` | `"Filtrar filas con WHERE"`, `"Filtrando con WHERE"`, `"Filtrar filas con una condición"`, `"Prueba de Conocimiento: Conceptos Básicos de SQL"` |
| `U1-L04` | Lógica booleana, paréntesis, `IN` y `BETWEEN` | 1 | 25 | `U1-L03` | `"Combinar selección y filtro"`, `"Misión: Obtener Información de un Actor"`, `"Filtrar valores con IN y BETWEEN"`, `"Múltiples Valores con IN y BETWEEN"`, `"Seleccionar filas de una lista con IN"`, `"Misión: Encuentra los Datos Faltantes"` |
| `U2-L01` | Ordenamiento determinista y paginación | 2 | 25 | Examen U1 | `"Ordenar filas y paginar resultados"`, `"Orden de Operaciones"`, `"Ordenar filas con ORDER BY"`, `"Ordenando con ORDER BY"`, `"Ordenar por varias columnas"`, `"Ordenando por Múltiples Columnas"`, `"Paginar con LIMIT y OFFSET"`, `"Paginación con LIMIT y OFFSET"`, `"Ordenar películas por tarifa de alquiler"`, `"Misión: Mejores Películas"` |
| `U2-L02` | Búsqueda de patrones con `LIKE` e `ILIKE` | 2 | 25 | `U2-L01` | `"Buscar datos de texto"`, `"Trabajando con Texto"`, `"Filtrar patrones con LIKE"`, `"Coincidencia de Patrones con LIKE"` |
| `U2-L03` | Manejo de nulos reales y `COALESCE` | 2 | 30 | `U2-L02` | `"Comprobar valores NULL"`, `"Manejando Datos Faltantes con IS NULL"` |
| `U2-L04` | Expresiones regulares en PostgreSQL (`~`, `~*`, `regexp_matches`, `regexp_replace`) | 2 | 30 | `U2-L03` | *Ninguno (lección nueva sobre expresiones regulares POSIX en PostgreSQL)* |
| `U3-L01` | Lógica condicional con `CASE WHEN` | 3 | 30 | Examen U2 | `"Clasificar filas con CASE"`, `"Lógica Condicional con CASE"` |
| `U3-L02` | Funciones numéricas y conversión de tipos | 3 | 30 | `U3-L01` | *Ninguno (lección nueva de conversión numérica y redondeo)* |
| `U3-L03` | Funciones de texto en PostgreSQL | 3 | 30 | `U3-L02` | `"Transformar texto con funciones"`, `"Funciones de Cadena"` |
| `U3-L04` | Fechas, marcas temporales e intervalos | 3 | 35 | `U3-L03` | *Ninguno (lección nueva sobre `EXTRACT`, `DATE_TRUNC` e intervalos)* |
| `U3-L05` | Arrays nativos (`special_features`: `ANY`, `@>`, `unnest`, `array_agg`) y `JSONB` | 3 | 35 | `U3-L04` | *Ninguno (lección nueva sobre arreglos nativos y JSONB en PostgreSQL)* |
| `U4-L01` | Claves e `INNER JOIN` entre tablas | 4 | 30 | Examen U3 | `"Relacionar filas entre tablas"`, `"Introducción a Datos Relacionales"`, `"Combinar tablas con INNER JOIN"`, `"Combinando Datos con INNER JOIN"` |
| `U4-L02` | `LEFT JOIN` y detección de ausencias | 4 | 35 | `U4-L01` | `"Conservar filas con LEFT JOIN"`, `"Incluyendo Registros No Coincidentes con LEFT JOIN"`, `"Conservar filas sin coincidencia con LEFT JOIN"`, `"Prueba de Conocimiento: Uniones"` |
| `U4-L03` | Múltiples `JOIN` encadenados y tablas puente | 4 | 35 | `U4-L02` | `"Encadenar varios JOIN"`, `"Uniendo Múltiples Tablas"`, `"Consultar categorías relacionadas"`, `"Misión: Catálogo de Actores y Películas"` |
| `U4-L04` | `SELF JOIN` y cruce dentro de la misma tabla | 4 | 35 | `U4-L03` | *Ninguno (lección nueva sobre auto-uniones controladas)* |
| `U5-L01` | Funciones de agregación globales | 5 | 35 | Examen U4 | `"Contar resultados con una agregación"`, `"Matemáticas en SQL"`, `"Contar filas con COUNT"`, `"Contando Filas con COUNT"`, `"Calcular totales con SUM y AVG"`, `"Calculando Totales con SUM y AVG"`, `"Encontrar extremos con MIN y MAX"`, `"Extremos con MIN y MAX"`, `"Contar filas que cumplen un filtro"`, `"Misión: Estadísticas de Inventario"`, `"Calcular un promedio con AVG"`, `"Prueba de Conocimiento: Agregaciones"` |
| `U5-L02` | Agrupación con `GROUP BY` | 5 | 35 | `U5-L01` | `"Preparar un resumen por grupo"`, `"Resumen de Datos"`, `"Agrupar filas con GROUP BY"`, `"Organizando Datos con GROUP BY"`, `"Agrupar por varias columnas"`, `"Agrupando por Múltiples Columnas"` |
| `U5-L03` | Filtrado de filas (`WHERE`) vs grupos (`HAVING`) | 5 | 40 | `U5-L02` | `"Filtrar grupos con HAVING"`, `"Filtrando Grupos con HAVING"`, `"Filtrar un resumen con HAVING"`, `"Misión: Rendimiento de la Tienda"` |
| `U5-L04` | Agregación condicional con `FILTER` y `CASE` | 5 | 40 | `U5-L03` | *Ninguno (lección nueva sobre pivotes condicionales en PostgreSQL)* |
| `U5-L05` | Agrupación multidimensional: `ROLLUP`, `CUBE`, `GROUPING SETS` y `GROUPING()` | 5 | 40 | `U5-L04` | *Ninguno (lección nueva sobre subtotales jerárquicos y cubos analíticos)* |
| `U6-L01` | Subconsultas escalares e `IN` dinámico | 6 | 40 | Examen U5 | `"Usar subconsultas para resolver preguntas"`, `"Combinando Consultas"`, `"Filtrar con una subconsulta en WHERE"`, `"Subconsultas en la Cláusula WHERE"`, `"Incluir un valor calculado con una subconsulta"`, `"Subconsultas en la Cláusula SELECT"`, `"Combinar filtros y subconsultas"`, `"Misión: Reportes Complejos"` |
| `U6-L02` | Subconsultas correlacionadas y `EXISTS` | 6 | 45 | `U6-L01` | *Ninguno (lección nueva sobre correlación y anti-join seguro con `NOT EXISTS`)* |
| `U6-L03` | CTEs encadenadas y operaciones de conjuntos | 6 | 45 | `U6-L02` | `"Dividir una consulta en etapas con CTE"` |
| `U6-L04` | CTEs recursivas (`WITH RECURSIVE`) para series, calendarios y conteo sin huecos | 6 | 45 | `U6-L03` | *Ninguno (lección nueva sobre recursividad relacional y generación de series)* |
| `U7-L01` | Funciones de ventana: `OVER ()` y `PARTITION BY` | 7 | 45 | Examen U6 | *Ninguno (lección nueva de analítica sin colapsar filas)* |
| `U7-L02` | Ranking determinista: `ROW_NUMBER`, `RANK`, `DENSE_RANK` | 7 | 50 | `U7-L01` | `"Numerar las filas de cada grupo"`, `"Construir un ranking por equipo"` |
| `U7-L03` | `LAG`, `LEAD`, acumulados y arquitectura SQL | 7 | 50 | `U7-L02` | `"Calcular un acumulado por partición"` |
| `U7-L04` | Ventanas avanzadas (`NTILE`, `FIRST_VALUE`, `LAST_VALUE`), Vistas y diagnóstico `EXPLAIN` | 7 | 50 | `U7-L03` | *Ninguno (lección nueva sobre cuantiles, marcos de ventana, vistas y `EXPLAIN`)* |

### Resumen de recompensas por unidad

| Unidad | Slug | Lecciones | XP Lecciones | XP Examen | XP Total Unidad |
| --- | --- | --- | --- | --- | --- |
| Unidad 1 | `fundamentos-select` | 4 | 80 XP | 50 XP | 130 XP |
| Unidad 2 | `orden-y-filtros-texto` | 4 | 110 XP | 55 XP | 165 XP |
| Unidad 3 | `expresiones-y-funciones` | 5 | 160 XP | 60 XP | 220 XP |
| Unidad 4 | `relaciones-join` | 4 | 135 XP | 65 XP | 200 XP |
| Unidad 5 | `agregaciones-y-grupos` | 5 | 190 XP | 70 XP | 260 XP |
| Unidad 6 | `subconsultas-y-cte` | 4 | 175 XP | 75 XP | 250 XP |
| Unidad 7 | `sql-analitico-y-arquitectura` | 4 | 195 XP | 85 XP | 280 XP |
| **Total** | — | **30** | **1 045 XP** | **460 XP** | **1 505 XP** |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Fundamentos de consulta (`fundamentos-select`)

#### Lección U1-L01: Anatomía de `SELECT`, `FROM` y alias (`AS`)

- **Código**: `U1-L01`
- **Título**: Anatomía de `SELECT`, `FROM` y alias (`AS`)
- **previousTitles**: `["Ejecutar una consulta sencilla", "Introducción a las Bases de Datos", "Leer datos de una tabla", "Tu Primera Consulta", "Escoger columnas específicas", "Seleccionando Columnas Específicas"]`
- **Duración estimada**: 15 min
- **xpReward**: 15
- **Prerequisito**: Ninguno (lección inicial abierta)

**Objetivo pedagógico y Contexto práctico**:
Construir consultas `SELECT` básicas en PostgreSQL leyendo columnas específicas de `film` y `actor` y renombrándolas con alias `AS`. En aplicaciones reales de catálogo o facturación, la API y los reportes CSV esperan nombres de columnas exactos y solo los campos necesarios para reducir transferencia de datos.

**Teoría detallada**:
En SQL declarativo describes **qué** resultado quieres obtener y no **cómo** recorrer el disco. La cláusula `FROM` indica la tabla origen (por ejemplo, `FROM film`), mientras que la lista de `SELECT` define qué columnas o expresiones calculadas formarán la tabla de salida. Incluso puedes ejecutar `SELECT` sin `FROM` para evaluar constantes o expresiones matemáticas simples.

Cada columna o expresión proyectada puede recibir un nombre legible en la salida mediante `AS nombre_alias`. En `psql --csv`, los alias definen exactamente los encabezados de la primera línea CSV, aunque no modifican los nombres reales de la tabla almacenada en la base de datos.

Para asegurar salidas reproducibles en nuestras primeras consultas sobre tablas de Pagila, acompañamos `SELECT ... FROM ...` con `ORDER BY <clave_primaria> ASC` y `LIMIT <n>` para mostrar un subconjunto estable y compacto.

**Comparación / Errores comunes**:
- Usar `SELECT *` en reportes productivos devuelve columnas pesadas innecesarias (como `fulltext` o `description` en `film`) y rompe contratos CSV si el esquema cambia.
- Olvidar la coma entre columnas en `SELECT title AS pelicula rental_rate` provoca que PostgreSQL interprete `rental_rate` como alias de `title` o falle por sintaxis.
- Poner alias con espacios sin comillas dobles (`AS tarifa doble`) produce un error; en SQL estándar se usan nombres en `snake_case` (`tarifa_doble`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Selección de origen (`FROM film`)**: PostgreSQL localiza la relación `film` con sus 1 000 filas en memoria o disco.
2. **Paso 2 — Proyección (`SELECT film_id, title`)**: Se descartan las demás columnas y solo pasan `film_id` y `title` por cada fila.
3. **Paso 3 — Etiquetado (`AS pelicula`)**: La cabecera de salida cambia de `title` a `pelicula` sin alterar la tabla original.
4. **Paso 4 — Orden y recorte (`ORDER BY film_id ASC LIMIT 3`)**: Se estabiliza el orden por clave primaria y se emiten las 3 primeras filas en CSV.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Expresión literal sin tabla y contrato de encabezados*
```sql
SELECT 'Pagila' AS catalogo, 2022 AS anio_datos;
```
- `expectedOutput`:
```text
catalogo,anio_datos
Pagila,2022
```

2. *Proyección con alias sobre `film` ordenada por clave primaria*
```sql
SELECT film_id, title AS pelicula, rental_rate AS tarifa
FROM film
ORDER BY film_id ASC
LIMIT 3;
```
- `expectedOutput`:
```text
film_id,pelicula,tarifa
1,ACADEMY DINOSAUR,0.99
2,ACE GOLDFINGER,4.99
3,ADAPTATION HOLES,2.99
```

**Ejercicios prácticos**:

1. **`sql-u1-l1-ex1` — Consulta directa con alias** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Evaluar literales de texto y número en `SELECT` asignando alias con `AS`.
   - **Enunciado**: Escribe una consulta sin `FROM` que devuelva el texto `'SQL'` bajo el alias `lenguaje` y el número `15` bajo el alias `version`.
   - **initialCode**:
```sql
-- Devuelve 'SQL' como lenguaje y 15 como version
SELECT ____ AS lenguaje, ____ AS version;
```
   - **expectedOutput**:
```text
lenguaje,version
SQL,15
```
   - **Validación**: `mustContain: ["SELECT", "AS lenguaje", "AS version"]`, `mustNotContain: ["FROM"]`.
   - **hint**: Las cadenas de texto en SQL se escriben entre comillas simples `'SQL'`, y los enteros van sin comillas.

2. **`sql-u1-l1-ex2` — Proyección de actores con alias en español** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Proyectar columnas reales de `actor` con alias y límite determinista.
   - **Enunciado**: Consulta la tabla `actor` para mostrar `first_name` como `nombre` y `last_name` como `apellido` de los primeros 3 actores ordenados por `actor_id` ascendente.
   - **initialCode**:
```sql
SELECT ____ AS nombre, ____ AS apellido
FROM actor
ORDER BY actor_id ASC
LIMIT 3;
```
   - **expectedOutput**:
```text
nombre,apellido
PENELOPE,GUINESS
NICK,WAHLBERG
ED,CHASE
```
   - **Validación**: `mustContain: ["first_name", "last_name", "FROM actor", "ORDER BY actor_id"]`.
   - **hint**: Escribe `first_name AS nombre, last_name AS apellido` después de `SELECT`.

3. **`sql-u1-l1-ex3` — Corregir proyección excesiva y encabezados** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reemplazar `SELECT *` por una proyección exacta y respetar los alias del contrato CSV.
   - **Enunciado**: La consulta inicial devuelve todas las columnas de `film` y encabezados incorrectos. Modifícala para devolver únicamente `film_id`, `title` con alias `titulo` y `release_year` con alias `anio`, ordenados por `film_id ASC` con `LIMIT 4`.
   - **initialCode**:
```sql
-- Corrige la proyección para cumplir el contrato film_id,titulo,anio
SELECT *
FROM film
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,titulo,anio
1,ACADEMY DINOSAUR,2012
2,ACE GOLDFINGER,2023
3,ADAPTATION HOLES,2017
4,AFFAIR PREJUDICE,2023
```
   - **Validación**: `mustContain: ["film_id", "title AS titulo", "release_year AS anio", "FROM film"]`, `mustNotContain: ["SELECT *"]`.
   - **hint**: Sustituye `*` por `film_id, title AS titulo, release_year AS anio`.

4. **`sql-u1-l1-ex4` — Expresión aritmética calculada por fila** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar columnas reales y expresiones aritméticas etiquetadas con `AS`.
   - **Enunciado**: Calcula una tarifa promocional doble para las primeras 3 películas de `film` ordenadas por `film_id ASC`: muestra `film_id`, `title` y `rental_rate * 2` bajo el alias `tarifa_doble`.
   - **initialCode**:
```sql
SELECT film_id, title, ____ AS tarifa_doble
FROM film
ORDER BY film_id ASC
LIMIT 3;
```
   - **expectedOutput**:
```text
film_id,title,tarifa_doble
1,ACADEMY DINOSAUR,1.98
2,ACE GOLDFINGER,9.98
3,ADAPTATION HOLES,5.98
```
   - **Validación**: `mustContain: ["rental_rate * 2", "AS tarifa_doble", "FROM film", "LIMIT 3"]`.
   - **hint**: La expresión en `SELECT` es `rental_rate * 2 AS tarifa_doble`.

---

#### Lección U1-L02: Eliminación de duplicados con `DISTINCT`

- **Código**: `U1-L02`
- **Título**: Eliminación de duplicados con `DISTINCT`
- **previousTitles**: `["Eliminar duplicados con DISTINCT", "Eliminando Duplicados con DISTINCT"]`
- **Duración estimada**: 15 min
- **xpReward**: 20
- **Prerequisito**: `U1-L01`

**Objetivo pedagógico y Contexto práctico**:
Extraer valores únicos y combinaciones irrepetibles de columnas mediante `SELECT DISTINCT` sobre `film` y `customer`. Cuando construyes filtros desplegables en una interfaz web (por ejemplo, clasificaciones MPAA o años de lanzamiento disponibles), necesitas el catálogo sin repeticiones.

**Teoría detallada**:
Por defecto, `SELECT` conserva todas las filas de la tabla origen, incluso si dos filas tienen exactamente los mismos valores en las columnas proyectadas. Al colocar `DISTINCT` inmediatamente después de `SELECT`, PostgreSQL compara la **tupla completa de columnas proyectadas** y elimina los duplicados exactos.

Cuando listas una sola columna (`SELECT DISTINCT rating FROM film`), obtienes el dominio único de esa columna. Cuando listas dos o más columnas (`SELECT DISTINCT rental_duration, rating FROM film`), `DISTINCT` elimina únicamente las filas donde **todas** las columnas seleccionadas coinciden simultáneamente.

Recuerda que `DISTINCT` afecta a toda la lista de `SELECT`, no solo a la primera columna, y que conviene acompañarlo de `ORDER BY` sobre las columnas proyectadas para que la lista de opciones aparezca ordenada de forma predecible.

**Comparación / Errores comunes**:
- Incluir una clave primaria como `film_id` junto a `DISTINCT rating` anula la deduplicación porque cada `film_id` es único.
- Escribir `SELECT rating DISTINCT` genera error de sintaxis; `DISTINCT` siempre va justo después de `SELECT`.
- Ordenar por una columna que no aparece en el `SELECT DISTINCT` provoca un error en PostgreSQL (`SELECT DISTINCT expressions must appear in ORDER BY`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Lectura bruta**: `film` aporta 1 000 filas con valores repetidos de `rating` (`PG`, `G`, `NC-17`, `PG-13`, `R`).
2. **Paso 2 — Deduplicación**: `DISTINCT` agrupa valores idénticos y conserva una sola ocurrencia de cada clasificación.
3. **Paso 3 — Ordenamiento**: `ORDER BY rating ASC` ordena las 5 clasificaciones alfabéticamente.
4. **Paso 4 — Salida compacta**: Se emiten exactamente 5 filas en lugar de 1 000.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Dominio único de clasificaciones en `film`*
```sql
SELECT DISTINCT rating
FROM film
ORDER BY rating ASC;
```
- `expectedOutput`:
```text
rating
G
NC-17
PG
PG-13
R
```

2. *Pares únicos de duración de alquiler y clasificación*
```sql
SELECT DISTINCT rental_duration, rating
FROM film
ORDER BY rental_duration ASC, rating ASC
LIMIT 6;
```
- `expectedOutput`:
```text
rental_duration,rating
3,G
3,NC-17
3,PG
3,PG-13
3,R
4,G
```

**Ejercicios prácticos**:

1. **`sql-u1-l2-ex1` — Plazos de alquiler disponibles** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Aplicar `SELECT DISTINCT` sobre una columna entera con orden ascendente.
   - **Enunciado**: Lista los valores distintos de `rental_duration` existentes en `film`, ordenados de menor a mayor.
   - **initialCode**:
```sql
SELECT ____ rental_duration
FROM film
ORDER BY rental_duration ASC;
```
   - **expectedOutput**:
```text
rental_duration
3
4
5
6
7
```
   - **Validación**: `mustContain: ["SELECT DISTINCT", "rental_duration", "ORDER BY rental_duration"]`.
   - **hint**: Coloca `DISTINCT` justo entre `SELECT` y `rental_duration`.

2. **`sql-u1-l2-ex2` — Primeros años de estreno en el catálogo** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Explorar un dominio temporal único combinando `DISTINCT`, `ORDER BY` y `LIMIT`.
   - **Enunciado**: Obtén los primeros 5 valores distintos de `release_year` de la tabla `film`, ordenados ascendentemente.
   - **initialCode**:
```sql
-- Selecciona los 5 primeros años de estreno distintos
SELECT ____
FROM film
ORDER BY release_year ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
release_year
2006
2007
2008
2009
2010
```
   - **Validación**: `mustContain: ["DISTINCT", "release_year", "ORDER BY release_year", "LIMIT 5"]`.
   - **hint**: Escribe `SELECT DISTINCT release_year`.

3. **`sql-u1-l2-ex3` — Eliminar columna que rompe la deduplicación** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Diagnosticar por qué una clave única impide deduplicar tarifas y corregir la proyección.
   - **Enunciado**: La consulta actual incluye `film_id`, haciendo que salgan 1 000 filas en lugar de las tarifas únicas de alquiler. Corrige la consulta para devolver solo las tarifas distintas (`rental_rate`) ordenadas ascendentemente.
   - **initialCode**:
```sql
-- Corrige para obtener solo las tarifas únicas de rental_rate
SELECT DISTINCT film_id, rental_rate
FROM film
ORDER BY rental_rate ASC, film_id ASC;
```
   - **expectedOutput**:
```text
rental_rate
0.99
2.99
4.99
```
   - **Validación**: `mustContain: ["DISTINCT rental_rate", "ORDER BY rental_rate"]`, `mustNotContain: ["film_id"]`.
   - **hint**: Quita `film_id` tanto del `SELECT` como del `ORDER BY`.

4. **`sql-u1-l2-ex4` — Combinaciones activas por tienda** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Deduplicar pares de columnas discretas y ordenar por ambos criterios.
   - **Enunciado**: Muestra todas las combinaciones distintas de `store_id` y `active` presentes en la tabla `customer`, ordenadas por `store_id ASC` y luego por `active ASC`.
   - **initialCode**:
```sql
SELECT DISTINCT ____
FROM customer
ORDER BY ____;
```
   - **expectedOutput**:
```text
store_id,active
1,0
1,1
2,0
2,1
```
   - **Validación**: `mustContain: ["DISTINCT", "store_id", "active", "FROM customer", "ORDER BY"]`.
   - **hint**: Proyecta `store_id, active` y ordena con `ORDER BY store_id ASC, active ASC`.

---

#### Lección U1-L03: Filtrado preciso con `WHERE` y comparadores

- **Código**: `U1-L03`
- **Título**: Filtrado preciso con `WHERE` y comparadores
- **previousTitles**: `["Filtrar filas con WHERE", "Filtrando con WHERE", "Filtrar filas con una condición", "Prueba de Conocimiento: Conceptos Básicos de SQL"]`
- **Duración estimada**: 15 min
- **xpReward**: 20
- **Prerequisito**: `U1-L02`

**Objetivo pedagógico y Contexto práctico**:
Restringir qué filas participan en el resultado mediante la cláusula `WHERE` y los operadores comparativos (`=`, `<>`, `>`, `>=`, `<`, `<=`). En operaciones diarias de soporte o consulta de inventario, casi nunca lees la tabla entera: filtras un identificador, un umbral de duración o un estado específico.

**Teoría detallada**:
La cláusula `WHERE` se ubica después de `FROM` y antes de `ORDER BY`. Para cada fila candidata de la tabla origen, PostgreSQL evalúa el predicado lógico de `WHERE`: solo las filas donde la condición resulta verdadera (`TRUE`) pasan a la etapa de proyección `SELECT`.

Los operadores de comparación estándar en SQL son:
- `=` (igual a) y `<>` o `!=` (distinto de).
- `>` (mayor que), `>=` (mayor o igual que), `<` (menor que) y `<=` (menor o igual que).

Los literales de texto y valores de tipo `mpaa_rating` (`'G'`, `'PG'`, etc.) deben ir entre comillas simples `'...'` y respetan mayúsculas y minúsculas. Los números (`5`, `180`, `0.99`) se escriben sin comillas.

**Comparación / Errores comunes**:
- Confundir `>` con `>=` o `<` con `<=`: `length > 180` excluye las películas de exactamente 180 minutos.
- Usar `==` (estilo JavaScript/Python) en lugar de `=`: en SQL estándar el operador de igualdad es un solo `=`.
- Colocar `WHERE` después de `ORDER BY` provoca un error de sintaxis inmediato.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Lectura de `FROM film`**: Entran las 1 000 filas de `film`.
2. **Paso 2 — Evaluación de `WHERE length > 180`**: Cada fila se prueba contra el umbral; las de `<= 180` se descartan antes de proyectar.
3. **Paso 3 — Proyección (`SELECT film_id, title, length`)**: Solo las filas supervivientes proyectan las 3 columnas pedidas.
4. **Paso 4 — Orden y límite (`ORDER BY film_id ASC LIMIT 4`)**: Las películas largas restantes se ordenan por `film_id`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Búsqueda puntual por clave primaria con `=`*
```sql
SELECT actor_id, first_name, last_name
FROM actor
WHERE actor_id = 5;
```
- `expectedOutput`:
```text
actor_id,first_name,last_name
5,JOHNNY,LOLLOBRIGIDA
```

2. *Filtro por umbral numérico `>` sobre duración*
```sql
SELECT film_id, title, length
FROM film
WHERE length > 180
ORDER BY film_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
film_id,title,length
24,ANALYZE HOOSIERS,181
50,BAKED CLEOPATRA,182
128,CATCH AMISTAD,183
141,CHICAGO NORTH,185
```

**Ejercicios prácticos**:

1. **`sql-u1-l3-ex1` — Ficha puntual de actor** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Filtrar por igualdad exacta de clave primaria entera.
   - **Enunciado**: Selecciona `first_name` y `last_name` de la tabla `actor` para el registro cuyo `actor_id` es `10`.
   - **initialCode**:
```sql
SELECT first_name, last_name
FROM actor
WHERE ____;
```
   - **expectedOutput**:
```text
first_name,last_name
CHRISTIAN,GABLE
```
   - **Validación**: `mustContain: ["WHERE", "actor_id = 10", "FROM actor"]`.
   - **hint**: Completa la condición con `actor_id = 10`.

2. **`sql-u1-l3-ex2` — Filtrado por clasificación de texto** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Comparar valores textuales/enum entre comillas simples con `=`.
   - **Enunciado**: Muestra `film_id`, `title` y `rating` de las primeras 4 películas de `film` cuya clasificación (`rating`) sea `'G'`, ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, title, rating
FROM film
WHERE ____
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,title,rating
2,ACE GOLDFINGER,G
4,AFFAIR PREJUDICE,G
5,AFRICAN EGG,G
11,ALAMO VIDEOTAPE,G
```
   - **Validación**: `mustContain: ["rating = 'G'", "ORDER BY film_id", "LIMIT 4"]`.
   - **hint**: Los valores de clasificación van entre comillas simples: `rating = 'G'`.

3. **`sql-u1-l3-ex3` — Límite inclusivo `<=` frente a `<`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un operador estricto `<` por inclusivo `<=` para incluir el valor frontera.
   - **Enunciado**: La consulta actual usa `rental_duration < 3`, pero `3` es el plazo mínimo de alquiler en Pagila, así que devuelve 0 filas. Corrige el operador para incluir plazos menores o iguales a 3 días en las películas con `film_id <= 10`, ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
-- Corrige el operador para incluir rental_duration igual a 3
SELECT film_id, title, rental_duration
FROM film
WHERE rental_duration < 3 AND film_id <= 10
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,rental_duration
2,ACE GOLDFINGER,3
6,AGENT TRUMAN,3
9,ALABAMA DEVIL,3
```
   - **Validación**: `mustContain: ["rental_duration <= 3", "film_id <= 10"]`.
   - **hint**: Cambia `<` por `<=` en `rental_duration <= 3`.

4. **`sql-u1-l3-ex4` — Exclusión con el operador distinto `<>`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Excluir una categoría concreta usando `<>` combinada con rango por identificador.
   - **Enunciado**: Lista `film_id`, `title` y `rating` de las películas con `film_id <= 6` cuya clasificación sea distinta de `'PG'`, ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, title, rating
FROM film
WHERE ____ AND film_id <= 6
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,rating
2,ACE GOLDFINGER,G
3,ADAPTATION HOLES,NC-17
4,AFFAIR PREJUDICE,G
5,AFRICAN EGG,G
```
   - **Validación**: `mustContain: ["'PG'", "film_id <= 6", "ORDER BY film_id"]`, `mustNotContain: ["rating = 'PG'"]`.
   - **hint**: Usa `rating <> 'PG'` (o `rating != 'PG'`).

---

#### Lección U1-L04: Lógica booleana, paréntesis, `IN` y `BETWEEN`

- **Código**: `U1-L04`
- **Título**: Lógica booleana, paréntesis, `IN` y `BETWEEN`
- **previousTitles**: `["Combinar selección y filtro", "Misión: Obtener Información de un Actor", "Filtrar valores con IN y BETWEEN", "Múltiples Valores con IN y BETWEEN", "Seleccionar filas de una lista con IN", "Misión: Encuentra los Datos Faltantes"]`
- **Duración estimada**: 20 min
- **xpReward**: 25
- **Prerequisito**: `U1-L03`

**Objetivo pedagógico y Contexto práctico**:
Construir filtros compuestos en `WHERE` combinando `AND`, `OR`, `NOT`, paréntesis de precedencia y los atajos expresivos `IN` y `BETWEEN`. En búsquedas de catálogo con múltiples filtros de usuario (por ejemplo, varios ratings permitidos dentro de un rango de duración), dominar la precedencia evita fugas silenciosas de filas no deseadas.

**Teoría detallada**:
Los operadores lógicos combinan múltiples condiciones en una sola cláusula `WHERE`:
- `AND` exige que **ambas** condiciones sean verdaderas.
- `OR` acepta la fila si **al menos una** condición es verdadera.
- `NOT` invierte el resultado booleano de una expresión.

La regla de oro es la **precedencia**: `NOT` se evalúa primero, luego `AND` y al final `OR`. Si mezclas `AND` y `OR` sin paréntesis, `A OR B AND C` se interpreta como `A OR (B AND C)`. Siempre que combines `OR` con `AND`, encierra el bloque `OR` entre paréntesis: `(A OR B) AND C`.

Para hacer tus filtros más limpios:
- `columna IN (val1, val2, ...)` equivale a una cadena de `OR` de igualdad sobre la misma columna.
- `columna BETWEEN min AND max` comprueba un **intervalo cerrado** (`>= min AND <= max`), incluyendo ambos extremos.

**Comparación / Errores comunes**:
- Olvidar los paréntesis en `WHERE rating = 'G' OR rating = 'PG' AND rental_rate = 4.99` deja pasar todas las películas `'G'` sin importar su tarifa.
- Creer que `BETWEEN 50 AND 60` excluye `50` y `60`: en SQL `BETWEEN` siempre incluye ambos límites.
- Confundir `IN (1, 3)` (solo 1 y 3) con `BETWEEN 1 AND 3` (incluye 1, 2 y 3).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Sin paréntesis**: `rating = 'G' OR (rating = 'PG' AND rental_rate = 0.99)` agrupa el `AND` primero y cuela filas `'G'` caras.
2. **Paso 2 — Con paréntesis**: `(rating = 'G' OR rating = 'PG') AND rental_rate = 0.99` evalúa primero la disyunción de clasificaciones.
3. **Paso 3 — Simplificación con `IN`**: `rating IN ('G', 'PG')` expresa exactamente la misma pertenencia con menor riesgo de error.
4. **Paso 4 — Rango cerrado con `BETWEEN`**: `length BETWEEN 46 AND 50` filtra simultáneamente por ambos extremos incluidos.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Precedencia explícita con paréntesis (`OR` + `AND`)*
```sql
SELECT film_id, title, rating, rental_rate
FROM film
WHERE (rating = 'G' OR rating = 'PG')
  AND rental_rate = 0.99
ORDER BY film_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
film_id,title,rating,rental_rate
1,ACADEMY DINOSAUR,PG,0.99
11,ALAMO VIDEOTAPE,G,0.99
12,ALASKA PHANTOM,PG,0.99
19,AMADEUS HOLY,PG,0.99
```

2. *Filtros expresivos con `IN` y `BETWEEN`*
```sql
SELECT film_id, title, length
FROM film
WHERE rating IN ('G', 'PG')
  AND length BETWEEN 46 AND 50
ORDER BY film_id ASC;
```
- `expectedOutput`:
```text
film_id,title,length
2,ACE GOLDFINGER,48
83,BLUES INSTINCT,50
237,DIVORCE SHINING,47
247,DOWNHILL ENOUGH,47
410,HEAVEN FREEDOM,48
430,HOOK CHARIOTS,49
443,HURRICANE AFFAIR,49
469,IRON MOON,46
524,LION UNCUT,50
575,MIDSUMMER GROUNDHOG,48
607,MUPPET MILE,50
670,PELICAN COMFORTS,48
679,PILOT HOOSIERS,50
753,RUSH GOODFELLAS,48
784,SHANGHAI TYCOON,47
869,SUSPECTS QUILLS,47
```

**Ejercicios prácticos**:

1. **`sql-u1-l4-ex1` — Conjunción con `AND`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Combinar dos condiciones de igualdad mediante `AND`.
   - **Enunciado**: Selecciona `film_id` y `title` de `film` para las películas con clasificación `'G'` y tarifa `rental_rate = 0.99`, ordenadas por `film_id ASC` con `LIMIT 4`.
   - **initialCode**:
```sql
SELECT film_id, title
FROM film
WHERE ____ AND ____
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,title
11,ALAMO VIDEOTAPE
26,ANNIE IDENTITY
39,ARMAGEDDON LOST
52,BALLROOM MOCKINGBIRD
```
   - **Validación**: `mustContain: ["rating = 'G'", "AND", "rental_rate = 0.99"]`.
   - **hint**: Escribe `WHERE rating = 'G' AND rental_rate = 0.99`.

2. **`sql-u1-l4-ex2` — Lista de valores con `IN`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Filtrar múltiples valores exactos de texto usando el operador `IN`.
   - **Enunciado**: Consulta la tabla `category` para mostrar `category_id` y `name` de las categorías `'Action'`, `'Comedy'` y `'Drama'`, ordenadas por `category_id ASC`.
   - **initialCode**:
```sql
SELECT category_id, name
FROM category
WHERE name ____ (____)
ORDER BY category_id ASC;
```
   - **expectedOutput**:
```text
category_id,name
1,Action
5,Comedy
7,Drama
```
   - **Validación**: `mustContain: ["IN (", "'Action'", "'Comedy'", "'Drama'", "FROM category"]`.
   - **hint**: Usa `WHERE name IN ('Action', 'Comedy', 'Drama')`.

3. **`sql-u1-l4-ex3` — Reparar error de precedencia entre `OR` y `AND`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar y corregir la precedencia implícita de `AND` sobre `OR` mediante paréntesis.
   - **Enunciado**: La consulta busca películas `'G'` o `'PG'` que cuesten exactamente `4.99` (con `film_id <= 15`), pero por falta de paréntesis devuelve también películas `'G'` más baratas. Agrégales paréntesis donde corresponde.
   - **initialCode**:
```sql
-- Corrige la precedencia booleana usando paréntesis
SELECT film_id, title, rating, rental_rate
FROM film
WHERE rating = 'G' OR rating = 'PG'
  AND rental_rate = 4.99
  AND film_id <= 15
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,rating,rental_rate
2,ACE GOLDFINGER,G,4.99
13,ALI FOREVER,PG,4.99
```
   - **Validación**: `mustContain: ["(", ")", "AND", "OR"]`.
   - **hint**: Envuelve la disyunción: `(rating = 'G' OR rating = 'PG') AND rental_rate = 4.99 AND film_id <= 15`.

4. **`sql-u1-l4-ex4` — Rango cerrado con `BETWEEN` y negación `NOT`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `BETWEEN` para intervalos cerrados y `NOT` para excluir un valor.
   - **Enunciado**: Selecciona `film_id`, `title`, `rating` y `length` de las películas cuya duración esté entre `50` y `60` minutos (ambos inclusive) y cuyo `rating` **no** sea `'NC-17'`. Ordena por `film_id ASC` y limita a 4 filas.
   - **initialCode**:
```sql
SELECT film_id, title, rating, length
FROM film
WHERE length ____ AND NOT (____)
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,title,rating,length
8,AIRPORT POLLOCK,R,54
18,ALTER VICTORY,PG-13,57
83,BLUES INSTINCT,G,50
97,BRIDE INTRIGUE,G,56
```
   - **Validación**: `mustContain: ["BETWEEN 50 AND 60", "NOT", "'NC-17'", "LIMIT 4"]`.
   - **hint**: Usa `WHERE length BETWEEN 50 AND 60 AND NOT (rating = 'NC-17')`.

---

#### Examen de la Unidad 1: Fundamentos de consulta

- **Título**: Examen · Fundamentos de consulta
- **xpReward**: 50
- **Prerequisito**: Completar `U1-L01`..`U1-L04`

##### Parte 1 — Teoría

1. **`sql-u1-q1`** *(Tema: Proyección y alias)*
   - **Enunciado**: Si ejecutas `SELECT title AS titulo, rental_rate * 2 AS doble FROM film;`, ¿qué efecto tiene `AS titulo` sobre la base de datos Pagila?
   - **Opciones**:
     - `A`: Renombra permanentemente la columna `title` en la tabla `film`.
     - `B`: Define el encabezado `titulo` únicamente en el resultado devuelto por la consulta.
     - `C`: Duplica los valores de `title` dentro de la tabla.
     - `D`: Filtra las filas cuyo título no sea válido.
   - **Respuesta correcta**: `B`
   - **Explicación**: Los alias con `AS` solo renombran la columna en la salida de la consulta sin alterar el esquema almacenado.

2. **`sql-u1-q2`** *(Tema: `DISTINCT` con múltiples columnas)*
   - **Enunciado**: ¿Qué hace `SELECT DISTINCT film_id, rating FROM film;` en Pagila?
   - **Opciones**:
     - `A`: Devuelve solo 5 filas, una por cada `rating`.
     - `B`: Lanza un error porque `film_id` es entero.
     - `C`: Devuelve las 1 000 filas porque cada `film_id` es único y hace irrepetible cada par `(film_id, rating)`.
     - `D`: Elimina `film_id` de la salida automáticamente.
   - **Respuesta correcta**: `C`
   - **Explicación**: `DISTINCT` evalúa la combinación completa de columnas proyectadas; si una clave primaria está incluida, ningún par se repite.

3. **`sql-u1-q3`** *(Tema: Operadores comparativos)*
   - **Enunciado**: ¿Cuál de las siguientes condiciones incluye exactamente a las películas de `180` minutos y a las más largas?
   - **Opciones**:
     - `A`: `WHERE length >= 180`
     - `B`: `WHERE length > 180`
     - `C`: `WHERE length <> 180`
     - `D`: `WHERE length < 180`
   - **Respuesta correcta**: `A`
   - **Explicación**: `>=` incluye el límite `180` además de los valores superiores; `>` lo excluiría.

4. **`sql-u1-q4`** *(Tema: Precedencia lógica)*
   - **Enunciado**: ¿Cómo interpreta PostgreSQL la expresión `WHERE rating = 'G' OR rating = 'PG' AND rental_rate = 0.99` sin paréntesis?
   - **Opciones**:
     - `A`: `(rating = 'G' OR rating = 'PG') AND rental_rate = 0.99`
     - `B`: Se evalúa estrictamente de izquierda a derecha.
     - `C`: Lanza error de ambigüedad sintáctica.
     - `D`: `rating = 'G' OR (rating = 'PG' AND rental_rate = 0.99)`
   - **Respuesta correcta**: `D`
   - **Explicación**: `AND` tiene mayor precedencia que `OR`, por lo que se agrupa primero con la condición de la derecha.

5. **`sql-u1-q5`** *(Tema: `IN` vs `BETWEEN`)*
   - **Enunciado**: ¿En qué se diferencian `rental_duration IN (3, 5)` y `rental_duration BETWEEN 3 AND 5`?
   - **Opciones**:
     - `A`: Son exactamente equivalentes.
     - `B`: `IN (3, 5)` excluye los extremos, mientras `BETWEEN` los incluye.
     - `C`: `BETWEEN 3 AND 5` también acepta `rental_duration = 4`, mientras `IN (3, 5)` solo acepta `3` y `5`.
     - `D`: `BETWEEN` solo funciona con fechas.
   - **Respuesta correcta**: `C`
   - **Explicación**: `BETWEEN 3 AND 5` comprueba el intervalo cerrado `[3, 5]`, incluyendo el valor intermedio `4`.

##### Parte 2 — Práctica

1. **`sql-u1-p1` — Películas cortas aptas con alias de contrato**
   - **Habilidad evaluada**: Combinar proyección con alias, `IN`, comparación `<=`, orden por clave primaria y `LIMIT`.
   - **Enunciado**: Consulta `film` para mostrar `film_id`, `title` con alias `titulo` y `rental_rate` con alias `tarifa` de las películas cuya clasificación esté en `('G', 'PG')` y su duración `length` sea menor o igual a `60`. Ordena por `film_id ASC` y limita a 4 filas.
   - **initialCode**:
```sql
-- Selecciona film_id, titulo y tarifa para películas G o PG de hasta 60 minutos
SELECT ____
FROM film
WHERE ____
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,titulo,tarifa
2,ACE GOLDFINGER,4.99
83,BLUES INSTINCT,2.99
97,BRIDE INTRIGUE,0.99
134,CHAMPION FLATLINERS,4.99
```
   - **Validación**: `mustContain: ["AS titulo", "AS tarifa", "IN", "length <= 60", "LIMIT 4"]`.
   - **hint**: Proyecta `film_id, title AS titulo, rental_rate AS tarifa` y filtra `WHERE rating IN ('G', 'PG') AND length <= 60`.

2. **`sql-u1-p2` — Combinaciones únicas de tarifas premium**
   - **Habilidad evaluada**: Combinar `DISTINCT`, filtro de igualdad y desigualdad `<>`, y ordenamiento compuesto.
   - **Enunciado**: Obtén las combinaciones únicas de `rating` y `rental_duration` de `film` donde `rental_rate = 4.99` y `rating <> 'R'`. Ordena por `rating ASC, rental_duration ASC` y limita a 5 filas.
   - **initialCode**:
```sql
SELECT DISTINCT ____
FROM film
WHERE ____
ORDER BY rating ASC, rental_duration ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
rating,rental_duration
G,3
G,4
G,5
G,6
G,7
```
   - **Validación**: `mustContain: ["DISTINCT", "rental_rate = 4.99", "'R'", "LIMIT 5"]`.
   - **hint**: Usa `SELECT DISTINCT rating, rental_duration` y `WHERE rental_rate = 4.99 AND rating <> 'R'`.

---

### Unidad 2: Ordenamiento, paginación y texto/nulos (`orden-y-filtros-texto`)

#### Lección U2-L01: Ordenamiento determinista y paginación

- **Código**: `U2-L01`
- **Título**: Ordenamiento determinista y paginación
- **previousTitles**: `["Ordenar filas y paginar resultados", "Orden de Operaciones", "Ordenar filas con ORDER BY", "Ordenando con ORDER BY", "Ordenar por varias columnas", "Ordenando por Múltiples Columnas", "Paginar con LIMIT y OFFSET", "Paginación con LIMIT y OFFSET", "Ordenar películas por tarifa de alquiler", "Misión: Mejores Películas"]`
- **Duración estimada**: 18 min
- **xpReward**: 25
- **Prerequisito**: Examen de la Unidad 1

**Objetivo pedagógico y Contexto práctico**:
Garantizar resultados estables mediante `ORDER BY` de múltiples columnas con desempate único y dividir listados largos en páginas con `LIMIT` y `OFFSET`. En APIs y tablas paginadas de interfaz, omitir un criterio de desempate provoca que los elementos empatados cambien de página entre consultas.

**Teoría detallada**:
Las tablas relacionales representan conjuntos sin orden físico garantizado. Para obtener una secuencia reproducible debes usar `ORDER BY columna [ASC | DESC]`. Si no especificas dirección, PostgreSQL asume `ASC` (ascendente).

Cuando ordenas por una columna con valores repetidos (como `rental_rate` o `length` en `film`), muchas filas empatan. La lista de `ORDER BY` se evalúa de izquierda a derecha: el segundo criterio solo actúa para desempatar filas iguales en el primero. Incluir la clave primaria (`film_id ASC` o `actor_id ASC`) como último criterio vuelve el orden **100 % determinista**.

Para paginar resultados se combinan `LIMIT N` (tamaño de página) y `OFFSET M` (cuántas filas ordenadas saltar antes de empezar a devolver resultados). Para una página `P` (empezando en 1) de tamaño `T`, el desplazamiento es `OFFSET (P - 1) * T`.

**Comparación / Errores comunes**:
- Escribir `ORDER BY first_name, last_name DESC`: `DESC` aplica **solo** a `last_name`, mientras `first_name` queda en `ASC`. Cada columna necesita su propio modificador si quieres ambas descendentes.
- Usar `LIMIT` y `OFFSET` sin `ORDER BY` produce páginas aleatorias o solapadas.
- Confundir `OFFSET` con un filtro por `id`: `OFFSET 3` salta 3 filas del resultado ordenado, sin importar si hubo huecos en los IDs.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Orden principal (`rental_rate DESC`)**: Las películas de `4.99` suben al principio, empatadas entre sí.
2. **Paso 2 — Desempate único (`film_id ASC`)**: Dentro de `4.99`, se ordenan `2, 7, 8, 10...` de forma inmutable.
3. **Paso 3 — Salto de página (`OFFSET`)**: Si pides la página 2 de 3 elementos (`OFFSET 3`), se descartan las 3 primeras filas ordenadas.
4. **Paso 4 — Recorte (`LIMIT`)**: Se devuelven únicamente las filas solicitadas en esa ventana.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Ordenamiento multi-columna con desempate por clave primaria*
```sql
SELECT film_id, title, rental_rate
FROM film
ORDER BY rental_rate DESC, film_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
film_id,title,rental_rate
2,ACE GOLDFINGER,4.99
7,AIRPLANE SIERRA,4.99
8,AIRPORT POLLOCK,4.99
10,ALADDIN CALENDAR,4.99
```

2. *Segunda página de 3 actores con `LIMIT` y `OFFSET`*
```sql
SELECT actor_id, first_name, last_name
FROM actor
ORDER BY actor_id ASC
LIMIT 3 OFFSET 3;
```
- `expectedOutput`:
```text
actor_id,first_name,last_name
4,JENNIFER,DAVIS
5,JOHNNY,LOLLOBRIGIDA
6,BETTE,NICHOLSON
```

**Ejercicios prácticos**:

1. **`sql-u2-l1-ex1` — Últimos actores registrados** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Ordenar en sentido descendente usando `DESC` y limitar resultados.
   - **Enunciado**: Muestra `actor_id` y `first_name` de los 3 actores con mayor `actor_id`, ordenados de mayor a menor.
   - **initialCode**:
```sql
SELECT actor_id, first_name
FROM actor
ORDER BY ____
LIMIT 3;
```
   - **expectedOutput**:
```text
actor_id,first_name
200,THORA
199,JULIA
198,MARY
```
   - **Validación**: `mustContain: ["ORDER BY actor_id DESC", "LIMIT 3"]`.
   - **hint**: Usa `ORDER BY actor_id DESC`.

2. **`sql-u2-l1-ex2` — Orden alfabético inverso en dos columnas** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Aplicar `DESC` de forma independiente a múltiples columnas y desempatar con clave primaria.
   - **Enunciado**: Selecciona `actor_id`, `first_name` y `last_name` de `actor`. Ordena por `first_name` descendente, luego `last_name` descendente y finalmente `actor_id` ascendente. Limita a 3 filas.
   - **initialCode**:
```sql
SELECT actor_id, first_name, last_name
FROM actor
ORDER BY ____, ____, actor_id ASC
LIMIT 3;
```
   - **expectedOutput**:
```text
actor_id,first_name,last_name
11,ZERO,CAGE
82,WOODY,JOLIE
28,WOODY,HOFFMAN
```
   - **Validación**: `mustContain: ["first_name DESC", "last_name DESC", "actor_id ASC"]`.
   - **hint**: Especifica `DESC` explícitamente tras cada columna: `first_name DESC, last_name DESC`.

3. **`sql-u2-l1-ex3` — Corregir orden no determinista en empate de duración** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Añadir un desempate por clave primaria cuando muchas filas comparten el mismo valor máximo.
   - **Enunciado**: Hay 10 películas en Pagila con la duración máxima de `185` minutos. La consulta actual solo ordena por `length DESC`, dejando el orden de empate indefinido. Agrega `film_id ASC` como desempate y devuelve las primeras 4 filas.
   - **initialCode**:
```sql
-- Agrega desempate determinista por film_id ASC
SELECT film_id, title, length
FROM film
ORDER BY length DESC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,title,length
141,CHICAGO NORTH,185
182,CONTROL ANTHEM,185
212,DARN FORRESTER,185
349,GANGS PRIDE,185
```
   - **Validación**: `mustContain: ["length DESC", "film_id ASC", "LIMIT 4"]`.
   - **hint**: Cambia la cláusula a `ORDER BY length DESC, film_id ASC`.

4. **`sql-u2-l1-ex4` — Página 3 del catálogo de categorías** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Calcular el desplazamiento `OFFSET` exacto para una página dada sobre un orden alfabético estable.
   - **Enunciado**: Ordena la tabla `category` por `name ASC, category_id ASC` en páginas de 3 filas y devuelve únicamente la **página 3** (`category_id`, `name`).
   - **initialCode**:
```sql
SELECT category_id, name
FROM category
ORDER BY name ASC, category_id ASC
LIMIT ____ OFFSET ____;
```
   - **expectedOutput**:
```text
category_id,name
7,Drama
8,Family
9,Foreign
```
   - **Validación**: `mustContain: ["LIMIT 3", "OFFSET 6", "ORDER BY name ASC"]`.
   - **hint**: La página 1 salta 0, la página 2 salta 3 y la página 3 salta `(3 - 1) * 3 = 6`.

---

#### Lección U2-L02: Búsqueda de patrones con `LIKE` e `ILIKE`

- **Código**: `U2-L02`
- **Título**: Búsqueda de patrones con `LIKE` e `ILIKE`
- **previousTitles**: `["Buscar datos de texto", "Trabajando con Texto", "Filtrar patrones con LIKE", "Coincidencia de Patrones con LIKE"]`
- **Duración estimada**: 15 min
- **xpReward**: 25
- **Prerequisito**: `U2-L01`

**Objetivo pedagógico y Contexto práctico**:
Localizar coincidencias parciales en columnas de texto usando `LIKE`, el operador propio de PostgreSQL `ILIKE` y los comodines `%` y `_`. En buscadores de títulos o autocompletado de clientes, los usuarios rara vez escriben el texto exacto o respetan las mayúsculas almacenadas en la base.

**Teoría detallada**:
Cuando `=` resulta demasiado rígido para buscar cadenas, SQL ofrece `LIKE`:
- El comodín `%` coincide con **cero, uno o muchos** caracteres cualesquiera.
  - `'AL%'`: empieza por `AL`.
  - `'%LOVE%'`: contiene `LOVE` en cualquier posición.
  - `'%MAN'`: termina en `MAN`.
- El comodín `_` (guion bajo) coincide con **exactamente un** carácter. Así, `'J___'` exige una `J` seguida de exactamente 3 caracteres (4 letras en total).

En PostgreSQL, `LIKE` **distingue mayúsculas y minúsculas**: dado que los títulos y nombres de Pagila están guardados en MAYÚSCULAS (`PENELOPE`, `ACADEMY DINOSAUR`), `WHERE first_name LIKE 'penelope'` no devolverá filas. Para búsquedas insensibles a mayúsculas, PostgreSQL dispone de `ILIKE` (o bien negar ambos operadores con `NOT LIKE` / `NOT ILIKE`).

**Comparación / Errores comunes**:
- Escribir `WHERE title = 'AL%'`: `=` busca literalmente el símbolo de porcentaje en el título; debes usar `LIKE` o `ILIKE`.
- Usar `LIKE 'penelope'` sobre datos en mayúsculas esperando coincidencia: sin `ILIKE` (o `LOWER()`), devuelve cero filas.
- Confundir `%` con `_`: `LIKE 'A_'` solo admite palabras de 2 letras, no de 2 o más.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Prefijo `'AL%'`**: Acepta `ALABAMA DEVIL` y `ALADDIN CALENDAR`, descartando `ACADEMY DINOSAUR`.
2. **Paso 2 — Longitud fija `'A___'`**: Acepta `ALEC`, `ANNE`, `ADAM`, `ALAN` (4 letras), pero rechaza `AL` (2) y `ANGELINA` (8).
3. **Paso 3 — Sensibilidad a mayúsculas**: `first_name LIKE 'penelope'` falla; `first_name ILIKE 'penelope'` encuentra las 4 actrices llamadas `PENELOPE`.
4. **Paso 4 — Composición con filtros**: Combinar `ILIKE '%love%'` con `rating = 'PG'` acota las coincidencias al segmento deseado.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Prefijo con `LIKE` y `%` sobre títulos de `film`*
```sql
SELECT film_id, title
FROM film
WHERE title LIKE 'AL%'
ORDER BY title ASC, film_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
film_id,title
9,ALABAMA DEVIL
10,ALADDIN CALENDAR
11,ALAMO VIDEOTAPE
12,ALASKA PHANTOM
```

2. *Longitud fija con `_` y `ILIKE` insensible a mayúsculas*
```sql
SELECT actor_id, first_name, last_name
FROM actor
WHERE first_name ILIKE 'a___'
ORDER BY actor_id ASC
LIMIT 5;
```
- `expectedOutput`:
```text
actor_id,first_name,last_name
29,ALEC,WAYNE
49,ANNE,CRONYN
71,ADAM,GRANT
132,ADAM,HOPPER
173,ALAN,DREYFUSS
```

**Ejercicios prácticos**:

1. **`sql-u2-l2-ex1` — Títulos que comienzan con `'AC'`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Construir un patrón de prefijo con `LIKE` y `%`.
   - **Enunciado**: Selecciona `film_id` y `title` de `film` para todas las películas cuyo título comience por `'AC'`, ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, title
FROM film
WHERE title ____
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title
1,ACADEMY DINOSAUR
2,ACE GOLDFINGER
```
   - **Validación**: `mustContain: ["LIKE 'AC%'", "FROM film", "ORDER BY film_id"]`.
   - **hint**: Usa `WHERE title LIKE 'AC%'`.

2. **`sql-u2-l2-ex2` — Nombres de cuatro letras iniciados en `J`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Controlar la longitud exacta del texto mediante el comodín `_`.
   - **Enunciado**: Encuentra `actor_id`, `first_name` y `last_name` en `actor` donde `first_name` tenga exactamente 4 letras y empiece por `'J'`. Ordena por `actor_id ASC` y limita a 5 resultados.
   - **initialCode**:
```sql
SELECT actor_id, first_name, last_name
FROM actor
WHERE first_name LIKE '____'
ORDER BY actor_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
actor_id,first_name,last_name
35,JUDY,DEAN
57,JUDE,CRUISE
131,JANE,JACKMAN
142,JADA,RYDER
180,JEFF,SILVERSTONE
```
   - **Validación**: `mustContain: ["LIKE 'J___'", "FROM actor", "LIMIT 5"]`.
   - **hint**: Coloca `'J___'` (una `J` seguida de tres guiones bajos `_`).

3. **`sql-u2-l2-ex3` — Reparar búsqueda sensible a mayúsculas con `ILIKE`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Resolver búsquedas fallidas por diferencia de capitalización usando `ILIKE`.
   - **Enunciado**: La búsqueda `first_name LIKE 'penelope'` devuelve 0 filas porque los nombres están en mayúsculas. Reemplaza el operador para buscar sin distinguir mayúsculas ni minúsculas manteniendo el patrón `'penelope'`.
   - **initialCode**:
```sql
-- Corrige el operador sin cambiar el patrón 'penelope'
SELECT actor_id, first_name, last_name
FROM actor
WHERE first_name LIKE 'penelope'
ORDER BY actor_id ASC;
```
   - **expectedOutput**:
```text
actor_id,first_name,last_name
1,PENELOPE,GUINESS
54,PENELOPE,PINKETT
104,PENELOPE,CRONYN
120,PENELOPE,MONROE
```
   - **Validación**: `mustContain: ["ILIKE 'penelope'", "ORDER BY actor_id"]`, `mustNotContain: ["LIKE 'penelope'"]`.
   - **hint**: Cambia `LIKE` por `ILIKE`.

4. **`sql-u2-l2-ex4` — Subcadena en cualquier posición combinada con filtro** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar coincidencia parcial con `ILIKE '%...%'` y filtro de clasificación.
   - **Enunciado**: Busca `film_id`, `title` y `rating` de las películas cuyo título contenga `'love'` (sin importar mayúsculas/minúsculas) y cuyo `rating` sea `'PG'`, ordenadas por `film_id ASC` con `LIMIT 4`.
   - **initialCode**:
```sql
SELECT film_id, title, rating
FROM film
WHERE ____ AND ____
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,title,rating
374,GRAFFITI LOVE,PG
536,LOVELY JINGLE,PG
```
   - **Validación**: `mustContain: ["ILIKE '%love%'", "rating = 'PG'", "ORDER BY film_id"]`.
   - **hint**: Usa `WHERE title ILIKE '%love%' AND rating = 'PG'`.

---

#### Lección U2-L03: Manejo de nulos reales y `COALESCE`

- **Código**: `U2-L03`
- **Título**: Manejo de nulos reales y `COALESCE`
- **previousTitles**: `["Comprobar valores NULL", "Manejando Datos Faltantes con IS NULL"]`
- **Duración estimada**: 18 min
- **xpReward**: 30
- **Prerequisito**: `U2-L02`

**Objetivo pedagógico y Contexto práctico**:
Detectar datos ausentes con `IS NULL` / `IS NOT NULL`, comprender la lógica de tres valores de SQL y reemplazar nulos en la salida con `COALESCE`. En Pagila, `rental.return_date` es `NULL` en 183 alquileres aún no devueltos y `film.original_language_id` es `NULL` cuando no difiere del idioma principal.

**Teoría detallada**:
En SQL, `NULL` **no es cero ni una cadena vacía `''`**: significa valor desconocido o ausente. Debido a ello, cualquier comparación ordinaria con `NULL` (`return_date = NULL` o `return_date <> NULL`) no devuelve `TRUE` ni `FALSE`, sino `UNKNOWN` (lógica trivaluada: `TRUE`, `FALSE`, `UNKNOWN`). Como `WHERE` solo conserva filas evaluadas a `TRUE`, `= NULL` siempre devuelve cero filas.

Para comprobar ausencia o presencia de dato debes usar obligatoriamente:
- `columna IS NULL` (verdadero cuando falta el valor).
- `columna IS NOT NULL` (verdadero cuando existe un valor, incluida una cadena vacía `''` o un `0`).

Cuando quieres mostrar un valor alternativo en lugar de un campo vacío en CSV, utilizas `COALESCE(expr1, expr2, ...)`: devuelve el primer argumento que no sea `NULL` (por ejemplo, `COALESCE(original_language_id, language_id)`). Asimismo, al ordenar columnas que admiten nulos, PostgreSQL permite controlar su posición explícita con `NULLS FIRST` o `NULLS LAST`.

**Comparación / Errores comunes**:
- Escribir `WHERE return_date = NULL` es un bug silencioso: es sintaxis válida, pero nunca coincide con ninguna fila.
- Confundir `NULL` con cadena vacía `''`: en `address`, 4 filas tienen `address2 IS NULL` y 599 filas tienen `address2 = ''` (no nulo).
- Usar `NOT (col = 1)` pensando que incluye los `NULL`: `NOT (UNKNOWN)` sigue siendo `UNKNOWN`, así que también descarta las filas nulas salvo que agregues `OR col IS NULL`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Lógica de 3 valores**: Evaluar `NULL = NULL` produce `UNKNOWN`; `WHERE` descarta `UNKNOWN` igual que `FALSE`.
2. **Paso 2 — Operador dedicado (`IS NULL`)**: `return_date IS NULL` evalúa a `TRUE` para los 183 alquileres pendientes de devolución.
3. **Paso 3 — Distinción `NULL` vs `''`**: En `address`, `address2 IS NOT NULL` conserva las filas con texto vacío `''` porque no son nulas.
4. **Paso 4 — Sustitución segura (`COALESCE`)**: `COALESCE(NULL, 'Sin complemento')` devuelve `'Sin complemento'` sin modificar la tabla.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Detectar alquileres pendientes de devolución con `IS NULL`*
```sql
SELECT rental_id, customer_id, return_date
FROM rental
WHERE return_date IS NULL
ORDER BY rental_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
rental_id,customer_id,return_date
11496,155,
11541,335,
11563,83,
11577,219,
```

2. *Reemplazar valores ausentes en `address.address2` con `COALESCE`*
```sql
SELECT address_id, address, COALESCE(address2, 'Sin complemento') AS complemento
FROM address
WHERE address2 IS NULL
ORDER BY address_id ASC;
```
- `expectedOutput`:
```text
address_id,address,complemento
1,47 MySakila Drive,Sin complemento
2,28 MySQL Boulevard,Sin complemento
3,23 Workhaven Lane,Sin complemento
4,1411 Lillydale Drive,Sin complemento
```

**Ejercicios prácticos**:

1. **`sql-u2-l3-ex1` — Inventario aún prestado** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Filtrar filas ausentes con `IS NULL`.
   - **Enunciado**: Lista `rental_id` e `inventory_id` de `rental` para los 4 primeros alquileres cuya fecha de devolución (`return_date`) sea nula, ordenados por `rental_id ASC`.
   - **initialCode**:
```sql
SELECT rental_id, inventory_id
FROM rental
WHERE return_date ____
ORDER BY rental_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
rental_id,inventory_id
11496,2047
11541,2026
11563,1545
11577,4106
```
   - **Validación**: `mustContain: ["return_date IS NULL", "FROM rental", "LIMIT 4"]`.
   - **hint**: Completa el filtro con `return_date IS NULL`.

2. **`sql-u2-l3-ex2` — Direcciones con `address2` no nulo** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Comprobar que `IS NOT NULL` conserva valores presentes (incluido texto vacío `''`).
   - **Enunciado**: Selecciona `address_id`, `address` y `postal_code` de `address` donde `address2` **no** sea nulo y `address_id <= 5`, ordenados por `address_id ASC`.
   - **initialCode**:
```sql
SELECT address_id, address, postal_code
FROM address
WHERE ____ AND address_id <= 5
ORDER BY address_id ASC;
```
   - **expectedOutput**:
```text
address_id,address,postal_code
5,1913 Hanoi Way,35200
```
   - **Validación**: `mustContain: ["address2 IS NOT NULL", "address_id <= 5"]`.
   - **hint**: Usa `address2 IS NOT NULL`.

3. **`sql-u2-l3-ex3` — Corregir igualdad fallida contra `NULL`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar el bug silencioso `= NULL` y corregirlo con `IS NULL`.
   - **Enunciado**: La consulta intenta encontrar alquileres recientes (`rental_id > 15000`) sin devolución registrada, pero devuelve 0 filas por usar `= NULL`. Corrígela para obtener los primeros 4 registros ordenados por `rental_id ASC`.
   - **initialCode**:
```sql
-- Corrige la comparación de nulidad
SELECT rental_id, customer_id
FROM rental
WHERE return_date = NULL
  AND rental_id > 15000
ORDER BY rental_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
rental_id,customer_id
15021,100
15094,424
15167,190
15191,75
```
   - **Validación**: `mustContain: ["return_date IS NULL", "rental_id > 15000"]`, `mustNotContain: ["= NULL"]`.
   - **hint**: Sustituye `return_date = NULL` por `return_date IS NULL`.

4. **`sql-u2-l3-ex4` — Idioma efectivo con `COALESCE`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Usar `COALESCE` para elegir un valor de respaldo cuando una columna de referencia es `NULL`.
   - **Enunciado**: En `film`, la columna `original_language_id` es `NULL`. Muestra `film_id`, `title` y una columna `idioma_efectivo` que tome `original_language_id` si existe o, en su defecto, `language_id`, para las 4 primeras películas ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, title, ____ AS idioma_efectivo
FROM film
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,title,idioma_efectivo
1,ACADEMY DINOSAUR,1
2,ACE GOLDFINGER,1
3,ADAPTATION HOLES,2
4,AFFAIR PREJUDICE,6
```
   - **Validación**: `mustContain: ["COALESCE(original_language_id, language_id)", "AS idioma_efectivo"]`.
   - **hint**: Escribe `COALESCE(original_language_id, language_id) AS idioma_efectivo`.

---

#### Lección U2-L04: Expresiones regulares en PostgreSQL (`~`, `~*`, `regexp_matches`, `regexp_replace`)

- **Código**: `U2-L04`
- **Título**: Expresiones regulares en PostgreSQL (`~`, `~*`, `regexp_matches`, `regexp_replace`)
- **previousTitles**: `[]` *(lección nueva sobre expresiones regulares POSIX en PostgreSQL)*
- **Duración estimada**: 20 min
- **xpReward**: 30
- **Prerequisito**: `U2-L03`

**Objetivo pedagógico y Contexto práctico**:
Validar formatos complejos, buscar palabras completas y limpiar o extraer fragmentos de texto usando expresiones regulares POSIX nativas de PostgreSQL (`~`, `~*`, `!~`, `regexp_matches`, `regexp_replace`). En Pagila, estas herramientas permiten auditar códigos postales en `address`, localizar palabras exactas en `film.title` sin falsos positivos y enmascarar o normalizar nombres en `actor`.

**Teoría detallada**:
Cuando los comodines `%` y `_` de `LIKE` / `ILIKE` resultan insuficientes (por ejemplo, para exigir exactamente cinco dígitos o buscar una alternativa entre varias palabras), PostgreSQL ofrece **expresiones regulares POSIX** mediante cuatro operadores directos:
- `~`: coincide (sensible a mayúsculas/minúsculas).
- `~*`: coincide (insensible a mayúsculas/minúsculas).
- `!~`: **no** coincide (sensible a mayúsculas/minúsculas).
- `!~*`: **no** coincide (insensible a mayúsculas/minúsculas).

Dentro del patrón puedes combinar anclas (`^` inicio de cadena, `$` fin de cadena), clases de caracteres (`[0-9]`, `[A-Z]`, `[AEIOU]`), cuantificadores (`+` uno o más, `{5}` exactamente cinco), alternancia (`(GOLD|FIRE)`) y límites de palabra (`\y` en dialecto POSIX de PostgreSQL).

Además de filtrar en `WHERE`, PostgreSQL incluye funciones de extracción y transformación:
- `regexp_matches(texto, patron [, flags])`: devuelve un conjunto de arreglos `text[]` con los grupos capturados `( ... )` (por ejemplo `{PE}` o `{ACADEMY,DINOSAUR}`). Con la bandera `'g'` emite una fila por cada coincidencia; si no hay coincidencia, no devuelve filas para ese registro (para una sola fila con `NULL` cuando no coincide, existe `regexp_match`).
- `regexp_replace(texto, patron, reemplazo [, flags])`: sustituye los fragmentos que cumplen el patrón; la bandera `'g'` reemplaza todas las apariciones en lugar de solo la primera, y `'i'` ignora mayúsculas/minúsculas.

**Comparación / Errores comunes**:
- Usar `\b` pensando que es límite de palabra: en regex POSIX de PostgreSQL, `\b` representa el carácter de retroceso (*backspace*), mientras que el límite de palabra real es `\y`.
- Olvidar las anclas `^` y `$` al validar formatos: `postal_code ~ '[0-9]{5}'` también acepta cadenas de 6 o más dígitos si contienen 5 seguidos; la validación estricta exige `^[0-9]{5}$`.
- Olvidar la bandera `'g'` en `regexp_replace`: sin `'g'`, solo reemplaza la primera coincidencia de la cadena.
- Recordar que `LIKE` usa `%` y `_`, mientras que `~` usa sintaxis POSIX (`.*`, `.`, `[0-9]+`) y busca en cualquier parte del texto salvo que indiques `^` o `$`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Ancla de inicio (`^`) y alternancia**: El patrón `'^(GOLD|FIRE)'` solo acepta títulos que arrancan por `GOLD` o `FIRE`, descartando `ACE GOLDFINGER`.
2. **Paso 2 — Límite de palabra (`\y`)**: El patrón `'\ycat\y'` con `~*` acepta `CAT CONEHEADS` pero rechaza `CATCH AMISTAD` y `VACATION BOONDOCK`.
3. **Paso 3 — Captura en arreglo (`regexp_matches`)**: `regexp_matches('PENELOPE', '^([A-Z]{2})')` captura las dos primeras letras y emite el arreglo `{PE}`.
4. **Paso 4 — Sustitución global (`regexp_replace(..., 'g')`)**: `regexp_replace('PENELOPE', '[AEIOU]', '*', 'g')` sustituye todas las vocales produciendo `P*N*L*P*`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Filtrar títulos que comienzan con `GOLD` o `FIRE` usando `~`*
```sql
SELECT film_id, title
FROM film
WHERE title ~ '^(GOLD|FIRE)'
ORDER BY film_id ASC
LIMIT 5;
```
- `expectedOutput`:
```text
film_id,title
316,FIRE WOLVES
317,FIREBALL PHILADELPHIA
318,FIREHOUSE VIETNAM
365,GOLD RIVER
366,GOLDFINGER SENSIBILITY
```

2. *Capturar prefijos con `regexp_matches` y enmascarar vocales con `regexp_replace`*
```sql
SELECT actor_id, first_name,
       regexp_matches(first_name, '^([A-Z]{2})') AS prefijo,
       regexp_replace(first_name, '[AEIOU]', '*', 'g') AS enmascarado
FROM actor
WHERE actor_id <= 4
ORDER BY actor_id ASC;
```
- `expectedOutput`:
```text
actor_id,first_name,prefijo,enmascarado
1,PENELOPE,{PE},P*N*L*P*
2,NICK,{NI},N*CK
3,ED,{ED},*D
4,JENNIFER,{JE},J*NN*F*R
```

**Ejercicios prácticos**:

1. **`sql-u2-l4-ex1` — Títulos que inician por `AL` o `AR`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Utilizar el operador POSIX `~` con ancla `^` y clase de caracteres `[LR]`.
   - **Enunciado**: Consulta `film` para obtener `film_id` y `title` de las 5 primeras películas cuyo título comience por `'AL'` o `'AR'` usando el operador `~`, ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, title
FROM film
WHERE title ~ ____
ORDER BY film_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
film_id,title
9,ALABAMA DEVIL
10,ALADDIN CALENDAR
11,ALAMO VIDEOTAPE
12,ALASKA PHANTOM
13,ALI FOREVER
```
   - **Validación**: `mustContain: ["title ~", "^A[LR]", "LIMIT 5"]`.
   - **hint**: Escribe el patrón `'^A[LR]'` después del operador `~`.

2. **`sql-u2-l4-ex2` — Detectar códigos postales fuera de formato** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Aplicar negación POSIX (`!~`) con anclas estrictas `^` y `$` y cuantificador `{5}`.
   - **Enunciado**: En `address` (`address_id <= 20`), encuentra las direcciones cuyo `postal_code` **no** esté formado exactamente por 5 dígitos (`'^[0-9]{5}$'`) usando `!~`. Muestra `address_id`, `district` y `postal_code` ordenados por `address_id ASC`.
   - **initialCode**:
```sql
SELECT address_id, district, postal_code
FROM address
WHERE postal_code ____ '^[0-9]{5}$'
  AND address_id <= 20
ORDER BY address_id ASC;
```
   - **expectedOutput**:
```text
address_id,district,postal_code
1,Alberta,
2,QLD,
3,Alberta,
4,QLD,
15,Kanagawa,1027
```
   - **Validación**: `mustContain: ["postal_code !~", "^[0-9]{5}$", "address_id <= 20"]`.
   - **hint**: Usa el operador de no coincidencia `!~` antes de `'^[0-9]{5}$'`.

3. **`sql-u2-l4-ex3` — Depurar búsqueda de palabra completa con `\y`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Restringir una coincidencia insensible a mayúsculas (`~*`) usando límites de palabra `\y` para evitar falsos positivos.
   - **Enunciado**: La consulta actual busca películas con la palabra exacta `'cat'` usando `~*`, pero sin límites de palabra también coincidiría con `CATCH AMISTAD` o `VACATION BOONDOCK`. Rodea `cat` con `\y` en el patrón para capturar solo la palabra completa, ordenada por `film_id ASC`.
   - **initialCode**:
```sql
-- Agrega límites de palabra \y alrededor de cat
SELECT film_id, title
FROM film
WHERE title ~* 'cat'
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title
127,CAT CONEHEADS
```
   - **Validación**: `mustContain: ["~*", "\\ycat\\y"]`.
   - **hint**: Cambia `'cat'` por `'\ycat\y'` para exigir inicio y fin de palabra en PostgreSQL.

4. **`sql-u2-l4-ex4` — Extracción con `regexp_matches` y limpieza con `regexp_replace`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar captura de grupos en `regexp_matches` con sustitución global en `regexp_replace`.
   - **Enunciado**: Para las 4 primeras películas de `film` (`film_id <= 4`, ordenadas por `film_id ASC`), proyecta `film_id`, la segunda palabra del título capturada con `regexp_matches(title, ' ([A-Z]+)$') AS segunda_palabra`, y la clasificación sin guiones mediante `regexp_replace(rating::text, '-', '', 'g') AS rating_limpio`.
   - **initialCode**:
```sql
SELECT film_id,
       ____ AS segunda_palabra,
       ____ AS rating_limpio
FROM film
WHERE film_id <= 4
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,segunda_palabra,rating_limpio
1,{DINOSAUR},PG
2,{GOLDFINGER},G
3,{HOLES},NC17
4,{PREJUDICE},G
```
   - **Validación**: `mustContain: ["regexp_matches(", "regexp_replace(", "rating::text", "AS segunda_palabra", "AS rating_limpio"]`.
   - **hint**: Usa `regexp_matches(title, ' ([A-Z]+)$')` y `regexp_replace(rating::text, '-', '', 'g')`.

---

#### Examen de la Unidad 2: Ordenamiento, paginación y texto/nulos

- **Título**: Examen · Ordenamiento, paginación y texto/nulos
- **xpReward**: 55
- **Prerequisito**: Completar `U2-L01`..`U2-L04`

##### Parte 1 — Teoría

1. **`sql-u2-q1`** *(Tema: `ORDER BY` con desempate)*
   - **Enunciado**: En `SELECT film_id, title FROM film ORDER BY rental_rate DESC, film_id ASC LIMIT 10;`, ¿cuándo interviene `film_id ASC`?
   - **Opciones**:
     - `A`: Únicamente entre películas que tienen exactamente el mismo `rental_rate`.
     - `B`: Siempre antes que `rental_rate DESC`.
     - `C`: Solo si `LIMIT` es mayor que 100.
     - `D`: Nunca, porque `rental_rate` está primero.
   - **Respuesta correcta**: `A`
   - **Explicación**: Los criterios de `ORDER BY` se aplican jerárquicamente: los criterios posteriores solo desempatan filas con igual valor en los anteriores.

2. **`sql-u2-q2`** *(Tema: Paginación con `LIMIT` y `OFFSET`)*
   - **Enunciado**: Si cada página muestra 10 películas, ¿qué cláusula recupera exactamente la página 4?
   - **Opciones**:
     - `A`: `LIMIT 4 OFFSET 10`
     - `B`: `LIMIT 10 OFFSET 40`
     - `C`: `LIMIT 10 OFFSET 30`
     - `D`: `LIMIT 30 OFFSET 10`
   - **Respuesta correcta**: `C`
   - **Explicación**: Las páginas 1, 2 y 3 suman `3 * 10 = 30` filas previas, por lo que la página 4 empieza en `OFFSET 30` con `LIMIT 10`.

3. **`sql-u2-q3`** *(Tema: Comodines `LIKE` e `ILIKE`)*
   - **Enunciado**: ¿Qué diferencia a `title ILIKE '_A%'` de `title LIKE '_A%'` en PostgreSQL?
   - **Opciones**:
     - `A`: `ILIKE` acepta que la segunda letra sea `'a'` o `'A'`, mientras `LIKE` solo acepta `'A'` mayúscula.
     - `B`: `ILIKE` invierte el significado de `_` y `%`.
     - `C`: `LIKE` es insensible a mayúsculas por defecto.
     - `D`: `ILIKE` solo funciona con patrones sin `%`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `ILIKE` es la variante insensible a mayúsculas/minúsculas de PostgreSQL; `_` sigue representando un carácter y `%` cero o más.

4. **`sql-u2-q4`** *(Tema: Lógica de tres valores)*
   - **Enunciado**: ¿Qué devuelve `WHERE return_date <> NULL` en la tabla `rental`?
   - **Opciones**:
     - `A`: Todas las filas devueltas (`return_date` presente).
     - `B`: Todas las filas sin devolución.
     - `C`: Error de división por cero.
     - `D`: Cero filas, porque comparar con `NULL` usando `<>` evalúa a `UNKNOWN`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Cualquier operador relacional (`=`, `<>`, `<`, `>`) contra `NULL` produce `UNKNOWN`; debe usarse `IS NOT NULL` o `IS NULL`.

5. **`sql-u2-q5`** *(Tema: `COALESCE`)*
   - **Enunciado**: ¿Qué resultado produce `COALESCE(NULL, '', 'Alternativa')`?
   - **Opciones**:
     - `A`: `NULL`
     - `B`: `''` (cadena vacía), porque una cadena vacía no es `NULL`.
     - `C`: `'Alternativa'`, porque `''` equivale a `NULL` en PostgreSQL.
     - `D`: Error de tipos.
   - **Respuesta correcta**: `B`
   - **Explicación**: `COALESCE` retorna el primer argumento distinto de `NULL`, y en PostgreSQL la cadena vacía `''` es un valor válido no nulo.

6. **`sql-u2-q6`** *(Tema: Expresiones regulares POSIX en PostgreSQL)*
   - **Enunciado**: ¿Qué patrón y operador en PostgreSQL comprueban de forma **insensible a mayúsculas** que `title` contiene exactamente la palabra `'cat'` (sin aceptar `'CATCH'` ni `'VACATION'`)?
   - **Opciones**:
     - `A`: `title ~ 'cat'`
     - `B`: `title LIKE '%cat%'`
     - `C`: `title !~* '\bcat\b'`
     - `D`: `title ~* '\ycat\y'`
   - **Respuesta correcta**: `D`
   - **Explicación**: El operador `~*` realiza coincidencia regex insensible a mayúsculas/minúsculas y `\y` indica límite de palabra en el motor POSIX de PostgreSQL (mientras `\b` representa retroceso).

##### Parte 2 — Práctica

1. **`sql-u2-p1` — Búsqueda paginada de títulos con `GOLD`**
   - **Habilidad evaluada**: Combinar `ILIKE`, ordenamiento multi-columna con desempate único y paginación `LIMIT`/`OFFSET`.
   - **Enunciado**: Busca en `film` las películas cuyo `title` contenga `'gold'` (sin importar mayúsculas/minúsculas). Ordena por `rental_rate DESC, film_id ASC`, salta la primera fila (`OFFSET 1`) y devuelve las siguientes 3 (`film_id`, `title`, `rental_rate`).
   - **initialCode**:
```sql
SELECT film_id, title, rental_rate
FROM film
WHERE ____
ORDER BY ____
LIMIT ____ OFFSET ____;
```
   - **expectedOutput**:
```text
film_id,title,rental_rate
95,BREAKFAST GOLDFINGER,4.99
365,GOLD RIVER,4.99
798,SILVERADO GOLDFINGER,4.99
```
   - **Validación**: `mustContain: ["ILIKE '%gold%'", "rental_rate DESC", "film_id ASC", "LIMIT 3", "OFFSET 1"]`.
   - **hint**: Usa `WHERE title ILIKE '%gold%' ORDER BY rental_rate DESC, film_id ASC LIMIT 3 OFFSET 1`.

2. **`sql-u2-p2` — Reporte legible de alquileres sin devolución**
   - **Habilidad evaluada**: Integrar `IS NULL` con `COALESCE` convirtiendo la marca temporal a `date` antes de sustituir el texto de respaldo.
   - **Enunciado**: Lista `rental_id`, `customer_id` y una columna `fecha_devolucion` usando `COALESCE((return_date AT TIME ZONE 'UTC')::date::text, 'Pendiente')` para los 4 primeros registros de `rental` donde `return_date IS NULL`, ordenados por `rental_id ASC`.
   - **initialCode**:
```sql
SELECT rental_id, customer_id,
       COALESCE((return_date AT TIME ZONE 'UTC')::date::text, ____) AS fecha_devolucion
FROM rental
WHERE ____
ORDER BY rental_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
rental_id,customer_id,fecha_devolucion
11496,155,Pendiente
11541,335,Pendiente
11563,83,Pendiente
11577,219,Pendiente
```
   - **Validación**: `mustContain: ["COALESCE(", "'Pendiente'", "return_date IS NULL", "AS fecha_devolucion"]`.
   - **hint**: Completa `'Pendiente'` en `COALESCE` y `return_date IS NULL` en `WHERE`.

3. **`sql-u2-p3` — Actores con letra repetida y apellido enmascarado con regex**
   - **Habilidad evaluada**: Combinar filtrado por expresión regular con retro-referencia `(.)\1` y sustitución global `regexp_replace`.
   - **Enunciado**: Filtra en `actor` los 4 primeros actores cuyo `first_name` contenga dos letras iguales consecutivas (`first_name ~ '(.)\1'`), ordenados por `actor_id ASC`. Proyecta `actor_id`, `first_name` y `regexp_replace(last_name, '[AEIOU]', '_', 'g') AS apellido_patron`.
   - **initialCode**:
```sql
SELECT actor_id, first_name,
       ____ AS apellido_patron
FROM actor
WHERE first_name ~ ____
ORDER BY actor_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
actor_id,first_name,apellido_patron
4,JENNIFER,D_V_S
5,JOHNNY,L_LL_BR_G_D_
6,BETTE,N_CH_LS_N
8,MATTHEW,J_H_NSS_N
```
   - **Validación**: `mustContain: ["regexp_replace(last_name, '[AEIOU]', '_', 'g')", "first_name ~", "(.)\\1", "LIMIT 4"]`.
   - **hint**: Usa `regexp_replace(last_name, '[AEIOU]', '_', 'g')` en `SELECT` y `'(.)\1'` tras `first_name ~`.


---

### Unidad 3: Transformación de datos y expresiones (`expresiones-y-funciones`)

#### Lección U3-L01: Lógica condicional con `CASE WHEN`

- **Código**: `U3-L01`
- **Título**: Lógica condicional con `CASE WHEN`
- **previousTitles**: `["Clasificar filas con CASE", "Lógica Condicional con CASE"]`
- **Duración estimada**: 18 min
- **xpReward**: 30
- **Prerequisito**: Examen de la Unidad 2

**Objetivo pedagógico y Contexto práctico**:
Clasificar y etiquetar filas dinámicamente mediante expresiones condicionales `CASE WHEN ... THEN ... ELSE ... END` sobre `film` y `rental`. En tableros operativos, rara vez basta mostrar números crudos: necesitas segmentar tarifas (`Económica`, `Media`, `Premium`), tramos de duración o estados de devolución directamente en SQL.

**Teoría detallada**:
`CASE` es la expresión condicional estándar de SQL (equivalente a `if / else if / else` en programación imperativa, pero evaluada dentro de una expresión de consulta). Su forma general buscada es:
```sql
CASE
  WHEN condicion_1 THEN resultado_1
  WHEN condicion_2 THEN resultado_2
  ELSE resultado_por_defecto
END
```
PostgreSQL evalúa las ramas `WHEN` **estrictamente de arriba hacia abajo** y se detiene en la **primera** condición que evalúe a `TRUE`. Si ninguna condición se cumple y omites `ELSE`, la expresión devuelve `NULL`. Todas las ramas `THEN` y `ELSE` deben devolver tipos compatibles entre sí (por ejemplo, todas texto o todas número).

Cuando trabajes con columnas que pueden ser `NULL` (como `rental.return_date`), coloca `WHEN columna IS NULL THEN ...` al principio para evitar que una comparación posterior evalúe a `UNKNOWN` y caiga en `ELSE`.

**Comparación / Errores comunes**:
- Escribir las ramas en orden equivocado: si pones `WHEN length >= 60 THEN 'Media'` antes de `WHEN length >= 120 THEN 'Larga'`, una película de 130 min entrará en `'Media'` y nunca llegará a `'Larga'`.
- Olvidar cerrar el bloque con `END` (o olvidar `AS alias` tras `END`, dejando la columna con el nombre genérico `case`).
- Escribir `CASE return_date WHEN NULL THEN ...` (forma simple): compara `return_date = NULL` y falla; para nulos siempre usa la forma buscada `CASE WHEN return_date IS NULL THEN ...`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Entrada (`length = 130`)**: La fila de `AFRICAN EGG` entra al bloque `CASE`.
2. **Paso 2 — Primera condición (`length >= 120`)**: Evalúa a `TRUE` de inmediato, por lo que retorna `'Larga'`.
3. **Paso 3 — Cortocircuito**: Las ramas siguientes (`length >= 60`, `ELSE`) no se evalúan para esa fila.
4. **Paso 4 — Caso nulo (`return_date IS NULL`)**: Al ubicar `IS NULL` en el primer `WHEN`, los alquileres abiertos reciben `'Pendiente'`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Segmentación de películas por duración en tres tramos*
```sql
SELECT film_id, title,
       CASE
         WHEN length < 60 THEN 'Corta'
         WHEN length <= 120 THEN 'Media'
         ELSE 'Larga'
       END AS duracion_cat
FROM film
ORDER BY film_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
film_id,title,duracion_cat
1,ACADEMY DINOSAUR,Media
2,ACE GOLDFINGER,Corta
3,ADAPTATION HOLES,Corta
4,AFFAIR PREJUDICE,Media
```

2. *Manejo seguro de nulos en `rental.return_date` con `CASE`*
```sql
SELECT rental_id,
       CASE
         WHEN return_date IS NULL THEN 'Pendiente'
         ELSE 'Devuelto'
       END AS estado
FROM rental
WHERE rental_id IN (1, 11496)
ORDER BY rental_id ASC;
```
- `expectedOutput`:
```text
rental_id,estado
1,Devuelto
11496,Pendiente
```

**Ejercicios prácticos**:

1. **`sql-u3-l1-ex1` — Etiqueta binaria de duración** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Construir un `CASE` de dos ramas con `ELSE` y alias.
   - **Enunciado**: Selecciona `film_id`, `title` y una columna `categoria_duracion` que devuelva `'Corta'` si `length < 60` y `'Estandar'` en caso contrario, para las primeras 4 películas ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, title,
       CASE
         WHEN ____ THEN 'Corta'
         ELSE 'Estandar'
       END AS categoria_duracion
FROM film
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,title,categoria_duracion
1,ACADEMY DINOSAUR,Estandar
2,ACE GOLDFINGER,Corta
3,ADAPTATION HOLES,Corta
4,AFFAIR PREJUDICE,Estandar
```
   - **Validación**: `mustContain: ["CASE", "WHEN length < 60", "ELSE 'Estandar'", "END AS categoria_duracion"]`.
   - **hint**: Escribe `length < 60` en la condición `WHEN`.

2. **`sql-u3-l1-ex2` — Escala de tarifas en tres niveles** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Encadenar múltiples condiciones `WHEN` ordenadas por umbral ascendente.
   - **Enunciado**: Clasifica las primeras 5 películas de `film` (ordenadas por `film_id ASC`) mostrando `film_id`, `rental_rate` y `nivel_tarifa`: `'Economica'` si `rental_rate <= 0.99`, `'Media'` si `rental_rate <= 2.99` y `'Premium'` en el resto.
   - **initialCode**:
```sql
SELECT film_id, rental_rate,
       CASE
         WHEN rental_rate <= 0.99 THEN 'Economica'
         ____
         ELSE 'Premium'
       END AS nivel_tarifa
FROM film
ORDER BY film_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
film_id,rental_rate,nivel_tarifa
1,0.99,Economica
2,4.99,Premium
3,2.99,Media
4,2.99,Media
5,2.99,Media
```
   - **Validación**: `mustContain: ["WHEN rental_rate <= 2.99 THEN 'Media'", "AS nivel_tarifa"]`.
   - **hint**: Añade `WHEN rental_rate <= 2.99 THEN 'Media'` como segunda rama.

3. **`sql-u3-l1-ex3` — Depurar orden de condiciones solapadas** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar una rama más general que bloquea a una rama más específica y reordenarlas.
   - **Enunciado**: La consulta intenta etiquetar como `'Larga'` toda película con `length >= 120`, `'Media'` si `>= 60` y `'Corta'` en caso contrario, pero el orden actual hace que la película `5` (`130` min) salga como `'Media'`. Reordena las ramas para corregirlo.
   - **initialCode**:
```sql
-- Reordena las ramas WHEN para que length = 130 devuelva 'Larga'
SELECT film_id, length,
       CASE
         WHEN length >= 60 THEN 'Media'
         WHEN length >= 120 THEN 'Larga'
         ELSE 'Corta'
       END AS tramo
FROM film
ORDER BY film_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
film_id,length,tramo
1,86,Media
2,48,Corta
3,50,Corta
4,117,Media
5,130,Larga
```
   - **Validación**: `mustContain: ["WHEN length >= 120 THEN 'Larga'", "WHEN length >= 60 THEN 'Media'"]`.
   - **hint**: Evalúa primero `WHEN length >= 120 THEN 'Larga'` y después `WHEN length >= 60 THEN 'Media'`.

4. **`sql-u3-l1-ex4` — Matriz de riesgo de reposición** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar rangos descendentes sobre `replacement_cost` en un reporte estructurado.
   - **Enunciado**: Muestra `film_id`, `rating`, `replacement_cost` y una columna `riesgo` calculada con `CASE`: `'Alto'` si `replacement_cost >= 25`, `'Medio'` si `replacement_cost >= 15` y `'Bajo'` en caso contrario. Ordena por `film_id ASC` y limita a 5 filas.
   - **initialCode**:
```sql
SELECT film_id, rating, replacement_cost,
       ____ AS riesgo
FROM film
ORDER BY film_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
film_id,rating,replacement_cost,riesgo
1,PG,20.99,Medio
2,G,12.99,Bajo
3,NC-17,18.99,Medio
4,G,26.99,Alto
5,G,22.99,Medio
```
   - **Validación**: `mustContain: ["CASE", "replacement_cost >= 25", "replacement_cost >= 15", "END AS riesgo"]`.
   - **hint**: Escribe `CASE WHEN replacement_cost >= 25 THEN 'Alto' WHEN replacement_cost >= 15 THEN 'Medio' ELSE 'Bajo' END`.

---

#### Lección U3-L02: Funciones numéricas y conversión de tipos

- **Código**: `U3-L02`
- **Título**: Funciones numéricas y conversión de tipos
- **previousTitles**: `[]` *(lección nueva sobre redondeo y conversión numérica)*
- **Duración estimada**: 18 min
- **xpReward**: 30
- **Prerequisito**: `U3-L01`

**Objetivo pedagógico y Contexto práctico**:
Controlar la precisión decimal, el redondeo y la conversión explícita de tipos (`::numeric`, `CAST`, `ROUND`, `CEIL`, `FLOOR`) en PostgreSQL. En finanzas o métricas de negocio, dividir dos columnas enteras por accidente trunca los decimales y distorsiona tarifas diarias, márgenes o porcentajes.

**Teoría detallada**:
En PostgreSQL, los operadores aritméticos dependen estrictamente del **tipo de dato** de sus operandos:
- **División entera**: dividir un `integer` o `smallint` entre otro entero trunca hacia cero (`86 / 60` devuelve `1`, perdiendo los 26 minutos restantes).
- **Conversión explícita (`CAST` y `::`)**: para obtener decimales exactos debes convertir al menos un operando a `numeric` usando el operador idiomático de PostgreSQL `::numeric` (`length::numeric / 60`) o la sintaxis ANSI `CAST(length AS numeric) / 60`.

Las funciones de redondeo más usadas sobre `numeric` son:
- `ROUND(x, n)`: redondea `x` a `n` decimales (mitad alejándose de cero). `ROUND(x)` redondea al entero más cercano.
- `CEIL(x)`: redondea siempre **hacia arriba** al entero siguiente o igual.
- `FLOOR(x)`: redondea siempre **hacia abajo** al entero anterior o igual.

**Comparación / Errores comunes**:
- Escribir `ROUND(length / 60, 2)`: si `length` y `60` son enteros, primero se trunca `86 / 60` a `1` y luego `ROUND(1, 2)` devuelve `1.00`. Convierte antes a `::numeric`.
- Usar `ROUND(double precision, 2)` en PostgreSQL: `ROUND(valor, n)` con dos argumentos exige tipo `numeric`, no `double precision` (`float8`). Convertir con `::numeric` evita errores de firma de función.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — División entera (`86 / 60`)**: Ambos operandos son enteros; PostgreSQL devuelve `1` descartando el resto.
2. **Paso 2 — Conversión (`86::numeric / 60`)**: Al promover el numerador a `numeric`, el cociente exacto es `1.433333...`.
3. **Paso 3 — Precisión (`ROUND(..., 2)`)**: Redondea el resultado exacto a `1.43`.
4. **Paso 4 — Cotas enteras (`CEIL` y `FLOOR`)**: `CEIL` produce `2` (techo) y `FLOOR` produce `1` (piso).

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Tarifa diaria exacta con `::numeric` y `ROUND(..., 2)`*
```sql
SELECT film_id,
       ROUND(rental_rate / rental_duration::numeric, 2) AS tarifa_diaria
FROM film
ORDER BY film_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
film_id,tarifa_diaria
1,0.17
2,1.66
3,0.43
4,0.60
```

2. *Comparación entre `CEIL` y `FLOOR` sobre `replacement_cost`*
```sql
SELECT film_id, replacement_cost,
       CEIL(replacement_cost) AS techo,
       FLOOR(replacement_cost) AS piso
FROM film
ORDER BY film_id ASC
LIMIT 3;
```
- `expectedOutput`:
```text
film_id,replacement_cost,techo,piso
1,20.99,21,20
2,12.99,13,12
3,18.99,19,18
```

**Ejercicios prácticos**:

1. **`sql-u3-l2-ex1` — Redondeo, techo y piso en horas** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Comparar `ROUND`, `CEIL` y `FLOOR` sobre una división decimal.
   - **Enunciado**: Para las 3 primeras películas (`film_id <= 3`), calcula su duración en horas (`length::numeric / 60`) mostrando `film_id`, `length`, `ROUND(length::numeric / 60) AS redondeado`, `CEIL(length::numeric / 60) AS techo` y `FLOOR(length::numeric / 60) AS piso`, ordenado por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, length,
       ____(length::numeric / 60) AS redondeado,
       ____(length::numeric / 60) AS techo,
       ____(length::numeric / 60) AS piso
FROM film
WHERE film_id <= 3
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,length,redondeado,techo,piso
1,86,1,2,1
2,48,1,1,0
3,50,1,1,0
```
   - **Validación**: `mustContain: ["ROUND(", "CEIL(", "FLOOR(", "::numeric"]`.
   - **hint**: Completa los espacios en orden con `ROUND`, `CEIL` y `FLOOR`.

2. **`sql-u3-l2-ex2` — Tarifa diaria por película** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar columnas `numeric` y `smallint` con `ROUND(..., 2)`.
   - **Enunciado**: Muestra `film_id`, `rental_rate`, `rental_duration` y `tarifa_diaria` (`ROUND(rental_rate / rental_duration::numeric, 2)`) de las 4 primeras películas ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, rental_rate, rental_duration,
       ____ AS tarifa_diaria
FROM film
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,rental_rate,rental_duration,tarifa_diaria
1,0.99,6,0.17
2,4.99,3,1.66
3,2.99,7,0.43
4,2.99,5,0.60
```
   - **Validación**: `mustContain: ["ROUND(", "rental_rate", "rental_duration", "AS tarifa_diaria"]`.
   - **hint**: Escribe `ROUND(rental_rate / rental_duration::numeric, 2)`.

3. **`sql-u3-l2-ex3` — Corregir truncamiento de división entera** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Diagnosticar una división `integer / integer` que pierde decimales y repararla con conversión explícita `CAST` o `::numeric`.
   - **Enunciado**: La consulta devuelve `1.00`, `0.00`, `0.00`, `1.00` en `horas` porque `length / 60` se ejecuta como división entera antes de `ROUND`. Corrige el cálculo para obtener las horas reales a 2 decimales.
   - **initialCode**:
```sql
-- Corrige la división entera para conservar los decimales reales
SELECT film_id, length,
       ROUND(length / 60, 2) AS horas
FROM film
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,length,horas
1,86,1.43
2,48,0.80
3,50,0.83
4,117,1.95
```
   - **Validación**: `mustContain: ["ROUND(", "60", "AS horas"]`, `mustNotContain: ["ROUND(length / 60"]`.
   - **hint**: Convierte `length` con `CAST(length AS numeric)` o `length::numeric` antes de dividir por `60`.

4. **`sql-u3-l2-ex4` — Margen y punto de equilibrio con `FLOOR`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar aritmética decimal (`-`, `/`) y `FLOOR` en una métrica de negocio.
   - **Enunciado**: Calcula para las 4 primeras películas ordenadas por `film_id ASC`: `film_id`, `replacement_cost - rental_rate AS margen` y `FLOOR(replacement_cost / rental_rate) AS alquileres_reposicion` (cuántos alquileres completos caben en el costo de reposición).
   - **initialCode**:
```sql
SELECT film_id,
       ____ AS margen,
       ____ AS alquileres_reposicion
FROM film
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,margen,alquileres_reposicion
1,20.00,21
2,8.00,2
3,16.00,6
4,24.00,9
```
   - **Validación**: `mustContain: ["replacement_cost - rental_rate", "FLOOR(replacement_cost / rental_rate)", "AS margen", "AS alquileres_reposicion"]`.
   - **hint**: Ambas columnas ya son `numeric`, así que puedes restar y dividir directamente dentro de `FLOOR(...)`.

---

#### Lección U3-L03: Funciones de texto en PostgreSQL

- **Código**: `U3-L03`
- **Título**: Funciones de texto en PostgreSQL
- **previousTitles**: `["Transformar texto con funciones", "Funciones de Cadena"]`
- **Duración estimada**: 18 min
- **xpReward**: 30
- **Prerequisito**: `U3-L02`

**Objetivo pedagógico y Contexto práctico**:
Normalizar, medir, recortar y ensamblar cadenas mediante `UPPER`, `LOWER`, `LENGTH`, `CONCAT` / `||`, `TRIM` y `SUBSTRING`. En Pagila, `language.name` es de tipo `character(20)` (relleno fijo con espacios al final) y los correos de clientes están en mayúsculas mixtas: estas funciones permiten limpiarlos al instante para exportación.

**Teoría detallada**:
Las funciones de cadena transforman la proyección sin alterar los datos guardados:
- `UPPER(txt)` y `LOWER(txt)` convierten a mayúsculas o minúsculas.
- `LENGTH(txt)` devuelve la cantidad de caracteres de la cadena.
- `TRIM(txt)` elimina espacios en blanco al inicio y al final (indispensable para columnas `char(N)` como `language.name`, que mide 20 caracteres con espacios sobrantes).
- `SUBSTRING(txt FROM inicio FOR largo)` (o `SUBSTRING(txt, inicio, largo)`) extrae una subcadena empezando en la posición `1`.
- Concatenación: `a || ' ' || b` (si alguno es `NULL`, todo el resultado es `NULL`) frente a `CONCAT(a, ' ', b)` (trata `NULL` como cadena vacía).

**Comparación / Errores comunes**:
- Usar `a || b` cuando `b` puede ser `NULL`: anula toda la cadena; `CONCAT(a, b)` evita ese colapso.
- Medir `LENGTH(name)` directamente en `language` devuelve `20` para todos los idiomas debido al tipo `character(20)`. Aplicar `TRIM(name)` antes recupera la longitud real (`7` para `English`).
- Contar posiciones en `SUBSTRING` desde `0`: en SQL las cadenas están indexadas desde `1`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Relleno fijo (`character(20)`)**: `language.name` llega como `'English             '` (20 caracteres).
2. **Paso 2 — Limpieza (`TRIM(name)`)**: Se eliminan los 13 espacios finales dejando `'English'` (7 caracteres).
3. **Paso 3 — Recorte (`SUBSTRING(..., 1, 3)`)**: Toma los primeros 3 caracteres (`'Eng'`).
4. **Paso 4 — Normalización (`UPPER(...)`)**: Convierte a código estándar `'ENG'`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Concatenación y longitud de apellidos en `actor`*
```sql
SELECT actor_id,
       first_name || ' ' || last_name AS nombre_completo,
       LENGTH(last_name) AS largo_apellido
FROM actor
ORDER BY actor_id ASC
LIMIT 3;
```
- `expectedOutput`:
```text
actor_id,nombre_completo,largo_apellido
1,PENELOPE GUINESS,7
2,NICK WAHLBERG,8
3,ED CHASE,5
```

2. *Limpieza de `character(20)` con `TRIM` y códigos con `SUBSTRING`*
```sql
SELECT language_id,
       TRIM(name) AS idioma,
       UPPER(SUBSTRING(TRIM(name), 1, 3)) AS codigo
FROM language
ORDER BY language_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
language_id,idioma,codigo
1,English,ENG
2,Italian,ITA
3,Japanese,JAP
4,Mandarin,MAN
```

**Ejercicios prácticos**:

1. **`sql-u3-l3-ex1` — Normalizar correos electrónicos** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Convertir cadenas a minúsculas con `LOWER` y asignar alias.
   - **Enunciado**: Selecciona `customer_id` y `email` convertido a minúsculas con el alias `correo` para los primeros 3 clientes de `customer`, ordenados por `customer_id ASC`.
   - **initialCode**:
```sql
SELECT customer_id, ____ AS correo
FROM customer
ORDER BY customer_id ASC
LIMIT 3;
```
   - **expectedOutput**:
```text
customer_id,correo
1,mary.smith@sakilacustomer.org
2,patricia.johnson@sakilacustomer.org
3,linda.williams@sakilacustomer.org
```
   - **Validación**: `mustContain: ["LOWER(email)", "AS correo", "FROM customer"]`.
   - **hint**: Usa `LOWER(email) AS correo`.

2. **`sql-u3-l3-ex2` — Nombre completo con `CONCAT` y `LENGTH`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Unir múltiples fragmentos con `CONCAT` y medir la longitud resultante.
   - **Enunciado**: Para los 4 primeros actores de `actor` ordenados por `actor_id ASC`, proyecta `actor_id`, `CONCAT(first_name, ' ', last_name) AS nombre_completo` y la longitud en caracteres de ese nombre completo con alias `largo`.
   - **initialCode**:
```sql
SELECT actor_id,
       CONCAT(first_name, ' ', last_name) AS nombre_completo,
       ____ AS largo
FROM actor
ORDER BY actor_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
actor_id,nombre_completo,largo
1,PENELOPE GUINESS,16
2,NICK WAHLBERG,13
3,ED CHASE,8
4,JENNIFER DAVIS,14
```
   - **Validación**: `mustContain: ["CONCAT(", "LENGTH(", "AS largo"]`.
   - **hint**: Calcula `LENGTH(CONCAT(first_name, ' ', last_name))`.

3. **`sql-u3-l3-ex3` — Eliminar espacios fantasma de `character(20)`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Usar `TRIM` antes de `LENGTH` para medir la longitud real en columnas de ancho fijo.
   - **Enunciado**: La consulta actual muestra `20` en `caracteres` para todos los idiomas de `language` porque `name` es `character(20)`. Aplica `TRIM(name)` tanto en `idioma` como dentro de `LENGTH(...)` para obtener los valores limpios de las 6 filas, ordenadas por `language_id ASC`.
   - **initialCode**:
```sql
-- Limpia los espacios de character(20) en idioma y caracteres
SELECT language_id, name AS idioma, LENGTH(name) AS caracteres
FROM language
ORDER BY language_id ASC;
```
   - **expectedOutput**:
```text
language_id,idioma,caracteres
1,English,7
2,Italian,7
3,Japanese,8
4,Mandarin,8
5,French,6
6,German,6
```
   - **Validación**: `mustContain: ["TRIM(name) AS idioma", "LENGTH(TRIM(name)) AS caracteres"]`.
   - **hint**: Reemplaza `name` por `TRIM(name)` en ambas expresiones.

4. **`sql-u3-l3-ex4` — Generar códigos de categoría con `SUBSTRING`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `UPPER`, `SUBSTRING` y concatenación `||` con un identificador entero.
   - **Enunciado**: Genera un identificador legible `codigo` para las primeras 5 categorías de `category` (ordenadas por `category_id ASC`) uniendo las 3 primeras letras de `name` en mayúsculas, un guion `'-'` y `category_id` (por ejemplo, `ACT-1`).
   - **initialCode**:
```sql
SELECT category_id,
       ____ || '-' || category_id AS codigo
FROM category
ORDER BY category_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
category_id,codigo
1,ACT-1
2,ANI-2
3,CHI-3
4,CLA-4
5,COM-5
```
   - **Validación**: `mustContain: ["UPPER(", "SUBSTRING(", "AS codigo", "FROM category"]`.
   - **hint**: Usa `UPPER(SUBSTRING(name, 1, 3)) || '-' || category_id`.

---

#### Lección U3-L04: Fechas, marcas temporales e intervalos

- **Código**: `U3-L04`
- **Título**: Fechas, marcas temporales e intervalos
- **previousTitles**: `[]` *(lección nueva sobre manejo temporal determinista en PostgreSQL)*
- **Duración estimada**: 20 min
- **xpReward**: 35
- **Prerequisito**: `U3-L03`

**Objetivo pedagógico y Contexto práctico**:
Extraer componentes temporales (`EXTRACT`), agrupar por periodo (`DATE_TRUNC`), fijar zona horaria con `AT TIME ZONE 'UTC'` y calcular diferencias entre marcas temporales en `rental` y `payment`. En reportes mensuales de cobros o control de retrasos, las diferencias de huso horario o el uso de `BETWEEN` con fechas sin hora causan errores críticos de cierre.

**Teoría detallada**:
En Pagila, columnas como `rental.rental_date`, `rental.return_date` y `payment.payment_date` son de tipo `timestamp with time zone` (`timestamptz`). Para que `EXTRACT` y `DATE_TRUNC` produzcan siempre el mismo resultado sin importar la configuración local de `TimeZone` del servidor, convierte primero a UTC con `columna AT TIME ZONE 'UTC'`:
- `EXTRACT(YEAR FROM payment_date AT TIME ZONE 'UTC')::int` y `EXTRACT(MONTH FROM ...)::int` extraen año y mes en UTC.
- `DATE_TRUNC('month', rental_date AT TIME ZONE 'UTC')::date` trunca la marca temporal al primer día del mes (`2022-05-01`).

Al restar dos marcas temporales (`return_date - rental_date`), PostgreSQL devuelve un valor de tipo `interval` (por ejemplo, `1 day 23:11:00`), totalmente independiente del huso horario. Con `EXTRACT(DAY FROM (return_date - rental_date))::int` obtienes los días completos transcurridos.

**Comparación / Errores comunes**:
- Filtrar un mes con `payment_date BETWEEN '2022-02-01' AND '2022-02-28'`: `'2022-02-28'` equivale a `00:00:00`, dejando fuera todo el último día de febrero. Usa rangos semiabiertos: `payment_date >= TIMESTAMPTZ '2022-02-01 00:00:00+00' AND payment_date < TIMESTAMPTZ '2022-03-01 00:00:00+00'`.
- Extraer año/mes de `timestamptz` sin `AT TIME ZONE 'UTC'`: un pago a las `23:30+00` del día 31 cambia de mes si la sesión cambia de zona horaria.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Normalización UTC (`AT TIME ZONE 'UTC'`)**: `2022-06-21 08:41:50+01` pasa a `2022-06-21 07:41:50` UTC sin ambigüedad.
2. **Paso 2 — Extracción (`EXTRACT(MONTH FROM ...)`)**: Obtiene el entero `6`.
3. **Paso 3 — Truncado (`DATE_TRUNC('month', ...)::date`)**: Redondea al inicio de mes `2022-06-01`.
4. **Paso 4 — Diferencia (`return_date - rental_date`)**: Resta dos `timestamptz` obteniendo un `interval` exacto en días y horas.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Extracción de año y mes UTC en `payment`*
```sql
SELECT payment_id,
       EXTRACT(YEAR FROM payment_date AT TIME ZONE 'UTC')::int AS anio,
       EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes
FROM payment
WHERE payment_id IN (16050, 16051, 16053)
ORDER BY payment_id ASC;
```
- `expectedOutput`:
```text
payment_id,anio,mes
16050,2022,6
16051,2022,1
16053,2022,3
```

2. *Truncado mensual y cálculo de días transcurridos en `rental`*
```sql
SELECT rental_id,
       DATE_TRUNC('month', rental_date AT TIME ZONE 'UTC')::date AS mes_inicio,
       EXTRACT(DAY FROM (return_date - rental_date))::int AS dias_uso
FROM rental
WHERE rental_id <= 3
ORDER BY rental_id ASC;
```
- `expectedOutput`:
```text
rental_id,mes_inicio,dias_uso
1,2022-05-01,1
2,2022-05-01,3
3,2022-05-01,7
```

**Ejercicios prácticos**:

1. **`sql-u3-l4-ex1` — Año y mes de los primeros alquileres** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Aplicar `EXTRACT` con `AT TIME ZONE 'UTC'` sobre `rental_date`.
   - **Enunciado**: Para los alquileres con `rental_id <= 3` ordenados por `rental_id ASC`, muestra `rental_id`, el año como `anio` y el mes como `mes` en UTC (`::int`).
   - **initialCode**:
```sql
SELECT rental_id,
       EXTRACT(____ FROM rental_date AT TIME ZONE 'UTC')::int AS anio,
       EXTRACT(____ FROM rental_date AT TIME ZONE 'UTC')::int AS mes
FROM rental
WHERE rental_id <= 3
ORDER BY rental_id ASC;
```
   - **expectedOutput**:
```text
rental_id,anio,mes
1,2022,5
2,2022,5
3,2022,5
```
   - **Validación**: `mustContain: ["EXTRACT(YEAR", "EXTRACT(MONTH", "AT TIME ZONE 'UTC'"]`.
   - **hint**: Usa `YEAR` en el primer `EXTRACT` y `MONTH` en el segundo.

2. **`sql-u3-l4-ex2` — Inicio de mes de pagos con `DATE_TRUNC`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Normalizar fechas individuales al primer día de su mes con `DATE_TRUNC`.
   - **Enunciado**: Selecciona `payment_id` y la fecha de inicio de mes en UTC (`DATE_TRUNC('month', payment_date AT TIME ZONE 'UTC')::date`) bajo el alias `mes_inicio` para los pagos con `payment_id BETWEEN 16050 AND 16053`, ordenados por `payment_id ASC`.
   - **initialCode**:
```sql
SELECT payment_id,
       DATE_TRUNC(____, payment_date AT TIME ZONE 'UTC')::date AS mes_inicio
FROM payment
WHERE payment_id BETWEEN 16050 AND 16053
ORDER BY payment_id ASC;
```
   - **expectedOutput**:
```text
payment_id,mes_inicio
16050,2022-06-01
16051,2022-01-01
16052,2022-06-01
16053,2022-03-01
```
   - **Validación**: `mustContain: ["DATE_TRUNC('month'", "AT TIME ZONE 'UTC'", "::date AS mes_inicio"]`.
   - **hint**: El primer argumento de `DATE_TRUNC` es `'month'`.

3. **`sql-u3-l4-ex3` — Días completos de préstamo con resta de marcas temporales** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Restar dos `timestamptz` excluyendo filas con `return_date IS NULL`.
   - **Enunciado**: Calcula los días completos transcurridos (`EXTRACT(DAY FROM (return_date - rental_date))::int AS dias`) para los alquileres devueltos (`return_date IS NOT NULL`) con `rental_id <= 5`, ordenados por `rental_id ASC`.
   - **initialCode**:
```sql
SELECT rental_id,
       EXTRACT(DAY FROM (____))::int AS dias
FROM rental
WHERE return_date IS NOT NULL AND rental_id <= 5
ORDER BY rental_id ASC;
```
   - **expectedOutput**:
```text
rental_id,dias
1,1
2,3
3,7
4,9
5,8
```
   - **Validación**: `mustContain: ["return_date - rental_date", "return_date IS NOT NULL", "AS dias"]`.
   - **hint**: Resta la fecha de salida a la de devolución: `return_date - rental_date`.

4. **`sql-u3-l4-ex4` — Filtro semiabierto de un mes completo** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Filtrar un rango de fechas con intervalo semiabierto `>= inicio AND < siguiente_mes` sin perder el último día.
   - **Enunciado**: Selecciona `payment_id`, `amount` y `EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes` para los 4 primeros pagos realizados en **febrero de 2022 UTC** (`>= TIMESTAMPTZ '2022-02-01 00:00:00+00'` y `< TIMESTAMPTZ '2022-03-01 00:00:00+00'`), ordenados por `payment_id ASC`.
   - **initialCode**:
```sql
SELECT payment_id, amount,
       EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes
FROM payment
WHERE payment_date >= TIMESTAMPTZ '2022-02-01 00:00:00+00'
  AND payment_date < ____
ORDER BY payment_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
payment_id,amount,mes
16056,1.99,2
16075,4.99,2
16077,0.99,2
16078,4.99,2
```
   - **Validación**: `mustContain: ["2022-03-01", "payment_date <", "LIMIT 4"]`.
   - **hint**: El límite superior estricto es `TIMESTAMPTZ '2022-03-01 00:00:00+00'`.

---

#### Lección U3-L05: Arrays nativos (`special_features`: `ANY`, `@>`, `unnest`, `array_agg`) y `JSONB`

- **Código**: `U3-L05`
- **Título**: Arrays nativos (`special_features`: `ANY`, `@>`, `unnest`, `array_agg`) y `JSONB`
- **previousTitles**: `[]` *(lección nueva sobre arreglos nativos y JSONB en PostgreSQL)*
- **Duración estimada**: 24 min
- **xpReward**: 35
- **Prerequisito**: `U3-L04`

**Objetivo pedagógico y Contexto práctico**:
Consultar y transformar arreglos nativos (`text[]`) y documentos semiestructurados `JSONB` directamente en PostgreSQL. En Pagila, la columna real `film.special_features` almacena listas como `{"Deleted Scenes","Behind the Scenes"}` en un arreglo `text[]`, lo que permite filtrar características adicionales, desanidar elementos para contarlos y empaquetar respuestas en `JSONB` para APIs modernas.

**Teoría detallada**:
PostgreSQL permite almacenar múltiples valores tipados en una sola celda mediante **arreglos nativos** (como `special_features text[]` en `film`):
- `'Trailers' = ANY(special_features)`: devuelve `TRUE` si `'Trailers'` aparece en cualquier posición del arreglo.
- `special_features @> ARRAY['Trailers', 'Deleted Scenes']`: operador de **contención**; es verdadero cuando el arreglo izquierdo contiene todos los elementos del arreglo derecho, sin importar el orden.
- `cardinality(special_features)`: devuelve el total de elementos del arreglo como entero (a diferencia de `array_length(arr, 1)`, retorna `0` en arreglos vacíos en lugar de `NULL`).
- `unnest(special_features)`: función generadora de conjuntos que **expande** cada elemento del arreglo en una fila independiente (ideal junto a `CROSS JOIN LATERAL unnest(...) AS extra`).
- `array_agg(title ORDER BY film_id ASC)`: operación inversa; agrupa múltiples filas en un único arreglo ordenado.

Para interoperar con formatos web, PostgreSQL ofrece el tipo binario **`JSONB`**:
- `jsonb_build_object('clave', valor, ...)` construye un objeto JSONB, y `jsonb_agg(expr ORDER BY ...)` agrupa filas en un arreglo JSONB.
- `->` extrae una clave conservando tipo `jsonb` (con comillas en textos), mientras `->>` extrae el valor como `text` plano.
- `@>` verifica contención de pares clave-valor dentro de un documento `JSONB`.

> **Precisión de formato en `psql --csv`**:
> - Los arreglos con espacios o comillas internas se envuelven en comillas CSV y duplican comillas internas: `"{Trailers,""Deleted Scenes""}"`. Si un arreglo tiene un único elemento simple sin espacios (como `{Trailers}`), `psql --csv` lo imprime sin comillas externas.
> - Los valores `JSONB` en PostgreSQL insertan exactamente un espacio después de `:` y `,` y ordenan internamente las claves por longitud ascendente y luego alfabéticamente; en CSV se ven como `"{""titulo"": ""ACADEMY DINOSAUR""}"`.

**Comparación / Errores comunes**:
- Escribir `special_features = 'Trailers'` o `'Trailers' IN (special_features)`: falla por incompatibilidad entre `text` y `text[]`; debes usar `'Trailers' = ANY(special_features)`.
- Confundir `->` con `->>`: `ficha->'titulo'` devuelve `"ACADEMY DINOSAUR"` (tipo `jsonb` con comillas), mientras `ficha->>'titulo'` devuelve `ACADEMY DINOSAUR` (`text`).
- Usar `array_agg(title)` sin `ORDER BY` interno: el orden de los elementos dentro del arreglo resultante queda indeterminado.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Membresía (`= ANY`)**: `'Trailers' = ANY('{Trailers,"Deleted Scenes"}')` inspecciona cada elemento del arreglo y devuelve `TRUE`.
2. **Paso 2 — Contención (`@>`)**: `special_features @> ARRAY['Trailers', 'Behind the Scenes']` exige que ambos elementos estén presentes.
3. **Paso 3 — Expansión (`unnest`)**: Una película con 3 extras produce 3 filas individuales en `LATERAL unnest(special_features)` listas para `GROUP BY`.
4. **Paso 4 — Empaquetado y lectura `JSONB`**: `jsonb_build_object('titulo', title)` genera `{"titulo": "ACADEMY DINOSAUR"}` y `->>'titulo'` extrae el texto limpio.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Filtrar `special_features` con `= ANY`, `@>` y `cardinality`*
```sql
SELECT film_id, title, special_features,
       cardinality(special_features) AS total_extras
FROM film
WHERE 'Trailers' = ANY(special_features)
  AND special_features @> ARRAY['Deleted Scenes']
ORDER BY film_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
film_id,title,special_features,total_extras
2,ACE GOLDFINGER,"{Trailers,""Deleted Scenes""}",2
3,ADAPTATION HOLES,"{Trailers,""Deleted Scenes""}",2
7,AIRPLANE SIERRA,"{Trailers,""Deleted Scenes""}",2
9,ALABAMA DEVIL,"{Trailers,""Deleted Scenes""}",2
```

2. *Construir un objeto `JSONB` y extraer un campo de texto con `->>`*
```sql
SELECT film_id,
       jsonb_build_object('titulo', title) AS ficha_json,
       jsonb_build_object('titulo', title)->>'titulo' AS titulo_extraido
FROM film
WHERE film_id <= 3
ORDER BY film_id ASC;
```
- `expectedOutput`:
```text
film_id,ficha_json,titulo_extraido
1,"{""titulo"": ""ACADEMY DINOSAUR""}",ACADEMY DINOSAUR
2,"{""titulo"": ""ACE GOLDFINGER""}",ACE GOLDFINGER
3,"{""titulo"": ""ADAPTATION HOLES""}",ADAPTATION HOLES
```

**Ejercicios prácticos**:

1. **`sql-u3-l5-ex1` — Membresía en `special_features` con `= ANY`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Verificar si un elemento pertenece a un arreglo `text[]` con `= ANY(...)` y medir su longitud con `cardinality`.
   - **Enunciado**: Selecciona `film_id`, `title` y `cardinality(special_features) AS extras` de `film` para las películas con `film_id <= 15` que incluyan `'Commentaries'` en `special_features`, ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, title,
       cardinality(special_features) AS extras
FROM film
WHERE ____ = ANY(special_features)
  AND film_id <= 15
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,extras
4,AFFAIR PREJUDICE,2
11,ALAMO VIDEOTAPE,2
12,ALASKA PHANTOM,2
15,ALIEN CENTER,3
```
   - **Validación**: `mustContain: ["'Commentaries' = ANY(special_features)", "cardinality(special_features)", "film_id <= 15"]`.
   - **hint**: Escribe `'Commentaries'` a la izquierda de `= ANY(special_features)`.

2. **`sql-u3-l5-ex2` — Contención múltiple con `@>`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Filtrar arreglos que contienen simultáneamente varios elementos mediante el operador `@>`.
   - **Enunciado**: Lista `film_id`, `title` y `special_features` de `film` donde `film_id <= 20` y `special_features` contenga tanto `'Trailers'` como `'Behind the Scenes'` usando `@>` y `ARRAY[...]`, ordenado por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, title, special_features
FROM film
WHERE special_features @> ____
  AND film_id <= 20
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,special_features
14,ALICE FANTASIA,"{Trailers,""Deleted Scenes"",""Behind the Scenes""}"
15,ALIEN CENTER,"{Trailers,Commentaries,""Behind the Scenes""}"
17,ALONE TRIP,"{Trailers,""Behind the Scenes""}"
18,ALTER VICTORY,"{Trailers,""Behind the Scenes""}"
```
   - **Validación**: `mustContain: ["special_features @>", "ARRAY['Trailers', 'Behind the Scenes']", "film_id <= 20"]`.
   - **hint**: Completa el filtro con `ARRAY['Trailers', 'Behind the Scenes']`.

3. **`sql-u3-l5-ex3` — Expandir características con `unnest` para contarlas** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Desanidar arreglos con `CROSS JOIN LATERAL unnest(...)` para agregar por elemento individual.
   - **Enunciado**: Expande `special_features` en filas individuales usando `CROSS JOIN LATERAL unnest(special_features) AS extra` sobre `film` y cuenta cuántas películas incluyen cada característica (`COUNT(*) AS peliculas`). Ordena por `peliculas DESC, extra ASC`.
   - **initialCode**:
```sql
SELECT extra, COUNT(*) AS peliculas
FROM film
CROSS JOIN LATERAL ____ AS extra
GROUP BY extra
ORDER BY peliculas DESC, extra ASC;
```
   - **expectedOutput**:
```text
extra,peliculas
Commentaries,539
Behind the Scenes,538
Trailers,535
Deleted Scenes,503
```
   - **Validación**: `mustContain: ["unnest(special_features)", "GROUP BY extra", "ORDER BY peliculas DESC"]`.
   - **hint**: Reemplaza el hueco por `unnest(special_features)`.

4. **`sql-u3-l5-ex4` — Empaquetar títulos con `array_agg` y resumen en `JSONB`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `array_agg(col ORDER BY ...)` y `jsonb_build_object` dentro de una consulta agrupada.
   - **Enunciado**: Para las películas con `film_id <= 10`, agrupa por `rating` (ordenado por `rating ASC`) y muestra `rating`, `array_agg(title ORDER BY film_id ASC) AS titulos` y `jsonb_build_object('rating', rating::text, 'peliculas', COUNT(*)) AS resumen`.
   - **initialCode**:
```sql
SELECT rating,
       ____ AS titulos,
       ____ AS resumen
FROM film
WHERE film_id <= 10
GROUP BY rating
ORDER BY rating ASC;
```
   - **expectedOutput**:
```text
rating,titulos,resumen
G,"{""ACE GOLDFINGER"",""AFFAIR PREJUDICE"",""AFRICAN EGG""}","{""rating"": ""G"", ""peliculas"": 3}"
NC-17,"{""ADAPTATION HOLES"",""ALADDIN CALENDAR""}","{""rating"": ""NC-17"", ""peliculas"": 2}"
PG,"{""ACADEMY DINOSAUR"",""AGENT TRUMAN""}","{""rating"": ""PG"", ""peliculas"": 2}"
PG-13,"{""AIRPLANE SIERRA"",""ALABAMA DEVIL""}","{""rating"": ""PG-13"", ""peliculas"": 2}"
R,"{""AIRPORT POLLOCK""}","{""rating"": ""R"", ""peliculas"": 1}"
```
   - **Validación**: `mustContain: ["array_agg(title ORDER BY film_id ASC)", "jsonb_build_object('rating', rating::text, 'peliculas', COUNT(*))", "AS resumen"]`.
   - **hint**: Usa `array_agg(title ORDER BY film_id ASC)` y `jsonb_build_object('rating', rating::text, 'peliculas', COUNT(*))`.

---

#### Examen de la Unidad 3: Transformación de datos y expresiones

- **Título**: Examen · Transformación de datos y expresiones
- **xpReward**: 60
- **Prerequisito**: Completar `U3-L01`..`U3-L05`

##### Parte 1 — Teoría

1. **`sql-u3-q1`** *(Tema: Orden de evaluación en `CASE`)*
   - **Enunciado**: En una expresión `CASE WHEN x >= 10 THEN 'A' WHEN x >= 50 THEN 'B' ELSE 'C' END`, ¿qué devuelve si `x = 80`?
   - **Opciones**:
     - `A`: `'B'`
     - `B`: `'A'`, porque `CASE` devuelve el resultado de la primera rama verdadera.
     - `C`: `'C'`
     - `D`: Error por condiciones solapadas.
   - **Respuesta correcta**: `B`
   - **Explicación**: `CASE` se evalúa secuencialmente de arriba hacia abajo; al cumplirse `80 >= 10`, retorna `'A'` sin revisar la segunda rama.

2. **`sql-u3-q2`** *(Tema: División entera en PostgreSQL)*
   - **Enunciado**: ¿Qué valor devuelve `SELECT 86 / 60 AS horas;` en PostgreSQL?
   - **Opciones**:
     - `A`: `1.433333`
     - `B`: `1.43`
     - `C`: `2`
     - `D`: `1`, porque dividir dos enteros trunca la parte decimal.
   - **Respuesta correcta**: `D`
   - **Explicación**: Cuando ambos operandos son enteros, `/` realiza división entera. Se requiere `86::numeric / 60` o `CAST(86 AS numeric) / 60` para obtener decimales.

3. **`sql-u3-q3`** *(Tema: Columnas `character(N)` y `TRIM`)*
   - **Enunciado**: En Pagila, `language.name` es `character(20)`. Si ejecutas `SELECT LENGTH(name) FROM language WHERE language_id = 1;` (valor `'English'`), ¿qué devuelve?
   - **Opciones**:
     - `A`: `20`, debido al relleno fijo con espacios hasta 20 caracteres; se necesita `TRIM(name)` para obtener `7`.
     - `B`: `7`
     - `C`: `0`
     - `D`: `NULL`
   - **Respuesta correcta**: `A`
   - **Explicación**: El tipo `character(N)` rellena la cadena con espacios hasta longitud `N`; `LENGTH(TRIM(name))` sí devuelve `7`.

4. **`sql-u3-q4`** *(Tema: Concatenación con `NULL`)*
   - **Enunciado**: ¿Cuál es la diferencia práctica entre `address || address2` y `CONCAT(address, address2)` cuando `address2` es `NULL`?
   - **Opciones**:
     - `A`: No hay ninguna diferencia.
     - `B`: `CONCAT` convierte la fila entera en `NULL`.
     - `C`: `address || address2` devuelve `NULL`, mientras que `CONCAT` ignora los argumentos nulos y conserva `address`.
     - `D`: `||` solo funciona con números.
   - **Respuesta correcta**: `C`
   - **Explicación**: En SQL estándar el operador `||` propaga `NULL`, mientras `CONCAT()` trata cualquier argumento `NULL` como cadena vacía.

5. **`sql-u3-q5`** *(Tema: Rango seguro de fechas)*
   - **Enunciado**: ¿Por qué conviene filtrar un mes completo con `payment_date >= '2022-05-01' AND payment_date < '2022-06-01'` en lugar de `BETWEEN '2022-05-01' AND '2022-05-31'`?
   - **Opciones**:
     - `A`: Porque `BETWEEN` no funciona con `timestamptz`.
     - `B`: Porque `'2022-05-31'` representa las `00:00:00`, dejando fuera todos los pagos del día 31 después de medianoche.
     - `C`: Porque `<` es más lento que `BETWEEN`.
     - `D`: Porque `BETWEEN` excluye el día `2022-05-01`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Al convertir una fecha literal sin hora a marca temporal se asume medianoche (`00:00:00`); el límite semiabierto `< '2022-06-01'` incluye todo el 31 de mayo hasta el último microsegundo.

6. **`sql-u3-q6`** *(Tema: Arreglos `text[]` y operadores `JSONB`)*
   - **Enunciado**: En PostgreSQL, ¿qué combinación comprueba si el arreglo `special_features` contiene `'Trailers'` y extrae una clave `JSONB` como `text` sin comillas?
   - **Opciones**:
     - `A`: `'Trailers' = ANY(special_features)` y el operador `->>`.
     - `B`: `special_features = 'Trailers'` y el operador `->`.
     - `C`: `'Trailers' IN (special_features)` y el operador `@>`.
     - `D`: `unnest(special_features) = NULL` y el operador `||`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Para buscar un escalar dentro de un arreglo se usa `'valor' = ANY(arreglo)` (o `@> ARRAY['valor']`), y `->>` extrae un campo `JSONB` como texto plano en lugar de `jsonb`.

##### Parte 2 — Práctica

1. **`sql-u3-p1` — Ficha comercial calculada de películas**
   - **Habilidad evaluada**: Combinar `UPPER`, cálculo numérico con `ROUND(..., 2)` y clasificación con `CASE`.
   - **Enunciado**: Para las 4 primeras películas de `film` (ordenadas por `film_id ASC`), proyecta: `film_id`, `UPPER(title) AS titulo`, `ROUND(rental_rate / rental_duration::numeric, 2) AS tarifa_diaria`, y una columna `gama` con `CASE`: `'Alta'` si `rental_rate >= 4.99` y `'Regular'` en caso contrario.
   - **initialCode**:
```sql
SELECT film_id,
       UPPER(title) AS titulo,
       ____ AS tarifa_diaria,
       ____ AS gama
FROM film
ORDER BY film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,titulo,tarifa_diaria,gama
1,ACADEMY DINOSAUR,0.17,Regular
2,ACE GOLDFINGER,1.66,Alta
3,ADAPTATION HOLES,0.43,Regular
4,AFFAIR PREJUDICE,0.60,Regular
```
   - **Validación**: `mustContain: ["UPPER(title)", "ROUND(", "::numeric", "CASE", "AS gama"]`.
   - **hint**: Usa `ROUND(rental_rate / rental_duration::numeric, 2)` y `CASE WHEN rental_rate >= 4.99 THEN 'Alta' ELSE 'Regular' END`.

2. **`sql-u3-p2` — Duración y mes de inicio de alquileres devueltos**
   - **Habilidad evaluada**: Integrar `DATE_TRUNC`, `AT TIME ZONE 'UTC'`, resta de `timestamptz` y filtro `IS NOT NULL`.
   - **Enunciado**: Para los alquileres con `rental_id BETWEEN 1 AND 4` que tengan `return_date IS NOT NULL`, muestra `rental_id`, `DATE_TRUNC('month', rental_date AT TIME ZONE 'UTC')::date AS mes_inicio` y `EXTRACT(DAY FROM (return_date - rental_date))::int AS dias`, ordenados por `rental_id ASC`.
   - **initialCode**:
```sql
SELECT rental_id,
       ____ AS mes_inicio,
       ____ AS dias
FROM rental
WHERE return_date IS NOT NULL AND rental_id BETWEEN 1 AND 4
ORDER BY rental_id ASC;
```
   - **expectedOutput**:
```text
rental_id,mes_inicio,dias
1,2022-05-01,1
2,2022-05-01,3
3,2022-05-01,7
4,2022-05-01,9
```
   - **Validación**: `mustContain: ["DATE_TRUNC('month'", "AT TIME ZONE 'UTC'", "return_date - rental_date", "AS dias"]`.
   - **hint**: Usa `DATE_TRUNC('month', rental_date AT TIME ZONE 'UTC')::date` y `EXTRACT(DAY FROM (return_date - rental_date))::int`.

3. **`sql-u3-p3` — Contención en `special_features` y ficha `JSONB` extraída**
   - **Habilidad evaluada**: Filtrar arreglos con `@>` sobre `special_features`, construir un documento `JSONB` con dos claves y extraer una de ellas con `->>`.
   - **Enunciado**: Filtra las películas de `film` con `film_id <= 25` cuyo arreglo `special_features` contenga `'Trailers'` y `'Commentaries'` (`@> ARRAY[...]`). Proyecta `film_id`, `jsonb_build_object('id', film_id, 'titulo', title) AS ficha` y `jsonb_build_object('id', film_id, 'titulo', title)->>'titulo' AS titulo`, ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id,
       jsonb_build_object('id', film_id, 'titulo', title) AS ficha,
       ____ AS titulo
FROM film
WHERE special_features @> ____
  AND film_id <= 25
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,ficha,titulo
15,"{""id"": 15, ""titulo"": ""ALIEN CENTER""}",ALIEN CENTER
16,"{""id"": 16, ""titulo"": ""ALLEY EVOLUTION""}",ALLEY EVOLUTION
```
   - **Validación**: `mustContain: ["special_features @>", "ARRAY['Trailers', 'Commentaries']", "jsonb_build_object('id', film_id, 'titulo', title)->>'titulo'"]`.
   - **hint**: Usa `jsonb_build_object('id', film_id, 'titulo', title)->>'titulo'` en el `SELECT` y `ARRAY['Trailers', 'Commentaries']` tras `@>`.

---

### Unidad 4: Relaciones y uniones (`relaciones-join`)

#### Lección U4-L01: Claves e `INNER JOIN` entre tablas

- **Código**: `U4-L01`
- **Título**: Claves e `INNER JOIN` entre tablas
- **previousTitles**: `["Relacionar filas entre tablas", "Introducción a Datos Relacionales", "Combinar tablas con INNER JOIN", "Combinando Datos con INNER JOIN"]`
- **Duración estimada**: 18 min
- **xpReward**: 30
- **Prerequisito**: Examen de la Unidad 3

**Objetivo pedagógico y Contexto práctico**:
Combinar filas relacionadas de dos tablas mediante claves primarias y foráneas con `INNER JOIN` (por ejemplo, `film` ↔ `language` y `city` ↔ `country`). Las bases relacionales normalizadas separan entidades para evitar duplicar textos como nombres de países o idiomas en miles de filas.

**Teoría detallada**:
En Pagila, `film` guarda `language_id` (una **clave foránea** o FK) en lugar de repetir la palabra `'English'` o `'Italian'` mil veces. Esa columna apunta a la **clave primaria** (PK) `language.language_id`.

Para reconstruir la información completa en una consulta se utiliza `INNER JOIN`:
```sql
SELECT f.film_id, f.title, TRIM(l.name) AS idioma
FROM film f
INNER JOIN language l ON f.language_id = l.language_id;
```
`INNER JOIN` devuelve únicamente los pares de filas donde la condición `ON` se cumple en **ambas** tablas. Usar alias cortos de tabla (`f`, `l`, `ci`, `co`) mantiene las consultas legibles y es obligatorio cuando dos tablas comparten un nombre de columna (como `last_update`, `country_id` o `language_id`).

**Comparación / Errores comunes**:
- Omitir la cláusula `ON` (o usar `CROSS JOIN` accidentalmente) genera un producto cartesiano que multiplica todas las filas de una tabla por todas las de la otra.
- Olvidar calificar columnas repetidas con su alias (`SELECT language_id FROM film f JOIN language l ...`) causa el error `column reference "language_id" is ambiguous`.
- Enlazar columnas erróneas que coinciden por azar (por ejemplo, `film.film_id = language.language_id`) produce datos falsos sin error de sintaxis.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Fila izquierda (`film`)**: Toma `film_id = 3` (`ADAPTATION HOLES`) con `language_id = 2`.
2. **Paso 2 — Búsqueda por FK (`ON f.language_id = l.language_id`)**: Localiza la fila `language_id = 2` en `language`.
3. **Paso 3 — Fusión de columnas**: Combina `f.title` con `TRIM(l.name)` (`Italian`) en una sola fila resultante.
4. **Paso 4 — Regla `INNER`**: Solo aparecen filas que encuentran pareja válida en ambos lados.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Unir `film` con `language` limpiando `character(20)`*
```sql
SELECT f.film_id, f.title, TRIM(l.name) AS idioma
FROM film f
INNER JOIN language l ON f.language_id = l.language_id
ORDER BY f.film_id ASC
LIMIT 5;
```
- `expectedOutput`:
```text
film_id,title,idioma
1,ACADEMY DINOSAUR,English
2,ACE GOLDFINGER,English
3,ADAPTATION HOLES,Italian
4,AFFAIR PREJUDICE,German
5,AFRICAN EGG,Mandarin
```

2. *Ciudades de Japón conectando `city` y `country`*
```sql
SELECT ci.city_id, ci.city, co.country
FROM city ci
INNER JOIN country co ON ci.country_id = co.country_id
WHERE co.country = 'Japan'
ORDER BY ci.city_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
city_id,city,country
10,Akishima,Japan
172,Fukuyama,Japan
203,Higashiosaka,Japan
204,Hino,Japan
```

**Ejercicios prácticos**:

1. **`sql-u4-l1-ex1` — Idioma de películas específicas** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir un `INNER JOIN` con condición `ON` sobre clave foránea.
   - **Enunciado**: Une `film` (`f`) con `language` (`l`) para mostrar `f.film_id`, `f.title` y `TRIM(l.name) AS idioma` de las películas con `f.film_id BETWEEN 3 AND 6`, ordenadas por `f.film_id ASC`.
   - **initialCode**:
```sql
SELECT f.film_id, f.title, TRIM(l.name) AS idioma
FROM film f
INNER JOIN language l ON ____
WHERE f.film_id BETWEEN 3 AND 6
ORDER BY f.film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,idioma
3,ADAPTATION HOLES,Italian
4,AFFAIR PREJUDICE,German
5,AFRICAN EGG,Mandarin
6,AGENT TRUMAN,English
```
   - **Validación**: `mustContain: ["INNER JOIN language", "f.language_id = l.language_id", "TRIM(l.name)"]`.
   - **hint**: Relaciona `f.language_id = l.language_id`.

2. **`sql-u4-l1-ex2` — Ciudades de Canadá** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar `INNER JOIN` con un filtro `WHERE` sobre la tabla catálogo.
   - **Enunciado**: Une `city` (`ci`) y `country` (`co`) para listar `ci.city_id`, `ci.city` y `co.country` de todas las ciudades cuyo país sea `'Canada'`, ordenadas por `ci.city_id ASC`.
   - **initialCode**:
```sql
SELECT ci.city_id, ci.city, co.country
FROM city ci
INNER JOIN ____
WHERE co.country = 'Canada'
ORDER BY ci.city_id ASC;
```
   - **expectedOutput**:
```text
city_id,city,country
179,Gatineau,Canada
196,Halifax,Canada
300,Lethbridge,Canada
313,London,Canada
383,Oshawa,Canada
430,Richmond Hill,Canada
565,Vancouver,Canada
```
   - **Validación**: `mustContain: ["INNER JOIN country", "ci.country_id = co.country_id", "'Canada'"]`.
   - **hint**: Escribe `INNER JOIN country co ON ci.country_id = co.country_id`.

3. **`sql-u4-l1-ex3` — Resolver error de referencia ambigua** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Desambiguar columnas presentes en múltiples tablas usando alias de tabla.
   - **Enunciado**: La consulta falla o resulta ambigua al unir `address` (`a`) y `city` (`ci`) porque falta el alias en `city_id` dentro de `ON` y en `city` dentro de `SELECT`. Califica correctamente las columnas con `a.` y `ci.` para las 4 primeras direcciones ordenadas por `a.address_id ASC`.
   - **initialCode**:
```sql
-- Corrige las referencias ambiguas calificando con alias a y ci
SELECT address_id, address, city
FROM address a
INNER JOIN city ci ON city_id = city_id
ORDER BY a.address_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
address_id,address,city
1,47 MySakila Drive,Lethbridge
2,28 MySQL Boulevard,Woodridge
3,23 Workhaven Lane,Lethbridge
4,1411 Lillydale Drive,Woodridge
```
   - **Validación**: `mustContain: ["a.address_id", "a.city_id = ci.city_id", "ci.city"]`.
   - **hint**: Usa `a.address_id, a.address, ci.city` y `ON a.city_id = ci.city_id`.

4. **`sql-u4-l1-ex4` — Pagos elevados con nombre del cliente** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Unir tablas transaccionales (`payment`) con catálogos maestros (`customer`) y filtrar por monto.
   - **Enunciado**: Une `payment` (`p`) con `customer` (`c`) mediante `customer_id` para mostrar `p.payment_id`, `c.first_name`, `c.last_name` y `p.amount` de los 4 primeros pagos con `p.amount >= 11`, ordenados por `p.payment_id ASC`.
   - **initialCode**:
```sql
SELECT p.payment_id, c.first_name, c.last_name, p.amount
FROM payment p
____
WHERE p.amount >= 11
ORDER BY p.payment_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
payment_id,first_name,last_name,amount
17055,ALMA,AUSTIN,11.99
17354,RICHARD,MCCRARY,11.99
20403,NICHOLAS,BARFIELD,11.99
22650,ROSEMARY,SCHMIDT,11.99
```
   - **Validación**: `mustContain: ["INNER JOIN customer", "p.customer_id = c.customer_id", "p.amount >= 11"]`.
   - **hint**: Usa `INNER JOIN customer c ON p.customer_id = c.customer_id`.

---

#### Lección U4-L02: `LEFT JOIN` y detección de ausencias

- **Código**: `U4-L02`
- **Título**: `LEFT JOIN` y detección de ausencias
- **previousTitles**: `["Conservar filas con LEFT JOIN", "Incluyendo Registros No Coincidentes con LEFT JOIN", "Conservar filas sin coincidencia con LEFT JOIN", "Prueba de Conocimiento: Uniones"]`
- **Duración estimada**: 20 min
- **xpReward**: 35
- **Prerequisito**: `U4-L01`

**Objetivo pedagógico y Contexto práctico**:
Conservar todas las filas de la tabla principal aunque no tengan coincidencia mediante `LEFT JOIN`, y detectar registros huérfanos o sin actividad filtrando por `IS NULL` en la tabla derecha. En auditorías de inventario de Pagila, 42 películas no tienen copias físicas en `inventory` y `INNER JOIN` las ocultaría por completo.

**Teoría detallada**:
`LEFT OUTER JOIN` (escrito habitualmente `LEFT JOIN`) garantiza que **todas** las filas de la tabla izquierda aparezcan en el resultado:
- Si existen filas coincidentes en la tabla derecha, se combinan igual que en `INNER JOIN`.
- Si no existe ninguna coincidencia a la derecha, la fila izquierda se conserva y todas las columnas de la tabla derecha se rellenan con `NULL`.

Este comportamiento habilita el patrón clásico de **anti-join** (`LEFT JOIN ... WHERE derecha.pk IS NULL`): después de unir `film` con `inventory`, conservar solo las filas donde `i.inventory_id IS NULL` revela exactamente las películas sin copias en tienda.

Ten especial cuidado al filtrar columnas de la tabla derecha: si pones `WHERE i.store_id = 1`, descartarás todas las filas donde `i.store_id` quedó en `NULL` y convertirás accidentalmente el `LEFT JOIN` en un `INNER JOIN`. Las condiciones opcionales sobre la tabla derecha deben ir dentro de la cláusula `ON`.

**Comparación / Errores comunes**:
- Filtrar la tabla derecha en `WHERE` (`WHERE i.store_id = 1`) destruye las filas no coincidentes que el `LEFT JOIN` debía preservar.
- Comprobar `IS NULL` en una columna derecha que admite nulos por naturaleza puede dar falsos positivos; comprueba siempre la **clave primaria** (o columna `NOT NULL`) de la tabla derecha, como `i.inventory_id IS NULL`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Película con copias (`film_id = 13`)**: `LEFT JOIN inventory` genera 4 filas con `inventory_id` `67..70`.
2. **Paso 2 — Película sin copias (`film_id = 14`, `ALICE FANTASIA`)**: No hay coincidencia en `inventory`; `LEFT JOIN` conserva la película con `i.inventory_id = NULL`.
3. **Paso 3 — Filtro anti-join (`WHERE i.inventory_id IS NULL`)**: Descarta las filas emparejadas y deja únicamente las 42 películas sin inventario.
4. **Paso 4 — Posición del filtro (`ON` vs `WHERE`)**: Mover `i.store_id = 1` al `ON` evalúa la tienda antes de rellenar con `NULL`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Detectar películas sin copias en `inventory` mediante anti-join*
```sql
SELECT f.film_id, f.title, i.inventory_id
FROM film f
LEFT JOIN inventory i ON f.film_id = i.film_id
WHERE i.inventory_id IS NULL
ORDER BY f.film_id ASC
LIMIT 5;
```
- `expectedOutput`:
```text
film_id,title,inventory_id
14,ALICE FANTASIA,
33,APOLLO TEEN,
36,ARGONAUTS TOWN,
38,ARK RIDGEMONT,
41,ARSENIC INDEPENDENCE,
```

2. *`LEFT JOIN` sobre `original_language_id` (nulo en `film`)*
```sql
SELECT f.film_id, f.title, TRIM(l.name) AS idioma_original
FROM film f
LEFT JOIN language l ON f.original_language_id = l.language_id
ORDER BY f.film_id ASC
LIMIT 3;
```
- `expectedOutput`:
```text
film_id,title,idioma_original
1,ACADEMY DINOSAUR,
2,ACE GOLDFINGER,
3,ADAPTATION HOLES,
```

**Ejercicios prácticos**:

1. **`sql-u4-l2-ex1` — Conservar películas con y sin inventario** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Observar en una misma salida filas coincidentes y filas con `NULL` usando `LEFT JOIN`.
   - **Enunciado**: Haz un `LEFT JOIN` de `film` (`f`) hacia `inventory` (`i`) filtrando `f.film_id IN (13, 14)`. Muestra `f.film_id`, `f.title` e `i.inventory_id` ordenados por `f.film_id ASC, i.inventory_id ASC` con `LIMIT 6`.
   - **initialCode**:
```sql
SELECT f.film_id, f.title, i.inventory_id
FROM film f
____ inventory i ON f.film_id = i.film_id
WHERE f.film_id IN (13, 14)
ORDER BY f.film_id ASC, i.inventory_id ASC
LIMIT 6;
```
   - **expectedOutput**:
```text
film_id,title,inventory_id
13,ALI FOREVER,67
13,ALI FOREVER,68
13,ALI FOREVER,69
13,ALI FOREVER,70
14,ALICE FANTASIA,
```
   - **Validación**: `mustContain: ["LEFT JOIN inventory", "f.film_id IN (13, 14)"]`.
   - **hint**: Completa con `LEFT JOIN`.

2. **`sql-u4-l2-ex2` — Primeras 5 películas sin stock** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Implementar el patrón `LEFT JOIN ... WHERE pk_derecha IS NULL`.
   - **Enunciado**: Lista `f.film_id` y `f.title` de las 5 primeras películas que no tienen ninguna copia en `inventory`, ordenadas por `f.film_id ASC`.
   - **initialCode**:
```sql
SELECT f.film_id, f.title
FROM film f
LEFT JOIN inventory i ON f.film_id = i.film_id
WHERE ____
ORDER BY f.film_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
film_id,title
14,ALICE FANTASIA
33,APOLLO TEEN
36,ARGONAUTS TOWN
38,ARK RIDGEMONT
41,ARSENIC INDEPENDENCE
```
   - **Validación**: `mustContain: ["LEFT JOIN", "i.inventory_id IS NULL", "LIMIT 5"]`.
   - **hint**: Filtra con `i.inventory_id IS NULL`.

3. **`sql-u4-l2-ex3` — Corregir condición de tienda que rompe el `LEFT JOIN`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Distinguir cuándo una condición sobre la tabla derecha pertenece al `ON` y no al `WHERE`.
   - **Enunciado**: Queremos comprobar cuál de las películas `1` o `2` no tiene copias en la **tienda 1** (`store_id = 1`). La consulta actual puso `i.store_id = 1` en `WHERE`, eliminando las filas nulas y devolviendo 0 resultados. Mueve `AND i.store_id = 1` al `ON` para conservar la película faltante.
   - **initialCode**:
```sql
-- Mueve la condición de store_id = 1 hacia la cláusula ON
SELECT f.film_id, f.title, i.inventory_id
FROM film f
LEFT JOIN inventory i ON f.film_id = i.film_id
WHERE f.film_id IN (1, 2)
  AND i.store_id = 1
  AND i.inventory_id IS NULL
ORDER BY f.film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,inventory_id
2,ACE GOLDFINGER,
```
   - **Validación**: `mustContain: ["ON f.film_id = i.film_id AND i.store_id = 1", "i.inventory_id IS NULL"]`.
   - **hint**: Pon `ON f.film_id = i.film_id AND i.store_id = 1` y deja en `WHERE` solo `f.film_id IN (1, 2) AND i.inventory_id IS NULL`.

4. **`sql-u4-l2-ex4` — Copias físicas nunca alquiladas** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Auditar integridad y actividad entre tablas operativas (`inventory` → `rental`).
   - **Enunciado**: Encuentra todas las copias físicas en `inventory` (`i`) que nunca aparecen en `rental` (`r`), mostrando `i.inventory_id`, `i.film_id` e `i.store_id` ordenados por `i.inventory_id ASC` (`LIMIT 5`).
   - **initialCode**:
```sql
SELECT i.inventory_id, i.film_id, i.store_id
FROM inventory i
____
WHERE ____
ORDER BY i.inventory_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
inventory_id,film_id,store_id
5,1,2
```
   - **Validación**: `mustContain: ["LEFT JOIN rental", "i.inventory_id = r.inventory_id", "r.rental_id IS NULL"]`.
   - **hint**: Une `LEFT JOIN rental r ON i.inventory_id = r.inventory_id` y filtra `WHERE r.rental_id IS NULL`.

---

#### Lección U4-L03: Múltiples `JOIN` encadenados y tablas puente

- **Código**: `U4-L03`
- **Título**: Múltiples `JOIN` encadenados y tablas puente
- **previousTitles**: `["Encadenar varios JOIN", "Uniendo Múltiples Tablas", "Consultar categorías relacionadas", "Misión: Catálogo de Actores y Películas"]`
- **Duración estimada**: 20 min
- **xpReward**: 35
- **Prerequisito**: `U4-L02`

**Objetivo pedagógico y Contexto práctico**:
Navegar relaciones muchos-a-muchos (N:M) y jerarquías normalizadas encadenando 3 o 4 tablas en una misma consulta (`film` → `film_category` → `category`, `customer` → `address` → `city` → `country`). En esquemas normalizados, los datos de negocio casi siempre viven distribuidos en varias tablas conectadas por tablas puente.

**Teoría detallada**:
Cuando una película puede pertenecer a varias categorías y una categoría agrupa muchas películas, existe una relación **muchos a muchos (N:M)** materializada mediante una **tabla puente** (`film_category`, o `film_actor` para actores y películas). Para ir desde `film` hasta `category` necesitas encadenar dos `JOIN`:
1. `film` se une con `film_category` por `film_id`.
2. `film_category` se une con `category` por `category_id`.

El mismo encadenamiento aplica a jerarquías geográficas: `customer` → `address` (`address_id`) → `city` (`city_id`) → `country` (`country_id`). Cada `JOIN` nuevo puede referenciar cualquier tabla ya introducida antes en la cláusula `FROM`.

**Comparación / Errores comunes**:
- Saltarse la tabla puente (`film` directo a `category`): no existe `category_id` en `film`.
- Invertir o mezclar claves en cadenas largas (por ejemplo, enlazar `address.address_id = city.city_id` en lugar de `address.city_id = city.city_id`): aunque ambas columnas son enteros, la relación es semánticamente falsa.
- Asumir cardinalidad 1:1 en `film_category`: en esta instancia de Pagila, muchas películas tienen 2 o 3 categorías asociadas (por ejemplo, `ACADEMY DINOSAUR` tiene `Games`, `New` y `Travel`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Tabla origen (`film`)**: Parte de `film_id = 1` (`ACADEMY DINOSAUR`).
2. **Paso 2 — Tabla puente (`film_category`)**: `f.film_id = fc.film_id` expande a 3 `category_id` (`10`, `13`, `16`).
3. **Paso 3 — Catálogo destino (`category`)**: `fc.category_id = c.category_id` traduce los IDs a `'Games'`, `'New'` y `'Travel'`.
4. **Paso 4 — Cadena geográfica**: De forma análoga, `customer` salta por `address` y `city` hasta llegar a `country`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Categorías de una película vía tabla puente `film_category`*
```sql
SELECT f.film_id, f.title, c.name AS categoria
FROM film f
INNER JOIN film_category fc ON f.film_id = fc.film_id
INNER JOIN category c ON fc.category_id = c.category_id
WHERE f.film_id = 1
ORDER BY c.category_id ASC;
```
- `expectedOutput`:
```text
film_id,title,categoria
1,ACADEMY DINOSAUR,Games
1,ACADEMY DINOSAUR,New
1,ACADEMY DINOSAUR,Travel
```

2. *Cadena de 4 tablas: cliente, ciudad y país*
```sql
SELECT cu.customer_id, cu.first_name, ci.city, co.country
FROM customer cu
INNER JOIN address a ON cu.address_id = a.address_id
INNER JOIN city ci ON a.city_id = ci.city_id
INNER JOIN country co ON ci.country_id = co.country_id
ORDER BY cu.customer_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
customer_id,first_name,city,country
1,MARY,Sasebo,Japan
2,PATRICIA,San Bernardino,United States
3,LINDA,Athenai,Greece
4,BARBARA,Myingyan,Myanmar
```

**Ejercicios prácticos**:

1. **`sql-u4-l3-ex1` — Filmografía de un actor (`actor` → `film_actor` → `film`)** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Atravesar la tabla puente `film_actor` con dos `INNER JOIN`.
   - **Enunciado**: Une `actor` (`a`), `film_actor` (`fa`) y `film` (`f`) para listar `a.first_name`, `a.last_name` y `f.title` de las primeras 4 películas del actor con `a.actor_id = 1`, ordenadas por `f.film_id ASC`.
   - **initialCode**:
```sql
SELECT a.first_name, a.last_name, f.title
FROM actor a
INNER JOIN film_actor fa ON a.actor_id = fa.actor_id
INNER JOIN ____
WHERE a.actor_id = 1
ORDER BY f.film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
first_name,last_name,title
PENELOPE,GUINESS,ACADEMY DINOSAUR
PENELOPE,GUINESS,ANACONDA CONFESSIONS
PENELOPE,GUINESS,ANGELS LIFE
PENELOPE,GUINESS,BULWORTH COMMANDMENTS
```
   - **Validación**: `mustContain: ["INNER JOIN film", "fa.film_id = f.film_id", "a.actor_id = 1"]`.
   - **hint**: Completa con `INNER JOIN film f ON fa.film_id = f.film_id`.

2. **`sql-u4-l3-ex2` — Categorías de `ACE GOLDFINGER`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Consultar las etiquetas de categoría de un título específico ordenadas por `category_id`.
   - **Enunciado**: Muestra `f.film_id`, `f.title` y `c.name AS categoria` para la película `f.film_id = 2` uniendo `film`, `film_category` y `category`, ordenado por `c.category_id ASC`.
   - **initialCode**:
```sql
SELECT f.film_id, f.title, c.name AS categoria
FROM film f
____
WHERE f.film_id = 2
ORDER BY c.category_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,categoria
2,ACE GOLDFINGER,Action
2,ACE GOLDFINGER,New
2,ACE GOLDFINGER,Sci-Fi
```
   - **Validación**: `mustContain: ["film_category", "category", "f.film_id = 2", "ORDER BY c.category_id"]`.
   - **hint**: Encadena `INNER JOIN film_category fc ON f.film_id = fc.film_id INNER JOIN category c ON fc.category_id = c.category_id`.

3. **`sql-u4-l3-ex3` — Reparar clave foránea cruzada en cadena geográfica** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar un enlace erróneo entre `address_id` y `city_id` en una cadena de 4 tablas.
   - **Enunciado**: La consulta une por error `a.address_id = ci.city_id` en el segundo `JOIN`, devolviendo países incorrectos para los clientes `5` al `8`. Corrige la condición `ON` usando la clave foránea real `a.city_id`.
   - **initialCode**:
```sql
-- Corrige la clave de unión entre address y city
SELECT cu.customer_id, cu.last_name, co.country
FROM customer cu
INNER JOIN address a ON cu.address_id = a.address_id
INNER JOIN city ci ON a.address_id = ci.city_id
INNER JOIN country co ON ci.country_id = co.country_id
WHERE cu.customer_id BETWEEN 5 AND 8
ORDER BY cu.customer_id ASC;
```
   - **expectedOutput**:
```text
customer_id,last_name,country
5,BROWN,Taiwan
6,DAVIS,United States
7,MILLER,Yugoslavia
8,WILSON,New Zealand
```
   - **Validación**: `mustContain: ["a.city_id = ci.city_id", "ci.country_id = co.country_id"]`.
   - **hint**: Cambia `a.address_id = ci.city_id` por `a.city_id = ci.city_id`.

4. **`sql-u4-l3-ex4` — Trazabilidad completa de alquileres** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar 4 tablas operativas (`rental` → `inventory` → `film` y `rental` → `customer`).
   - **Enunciado**: Para los alquileres con `r.rental_id <= 4` (ordenados por `r.rental_id ASC`), muestra `r.rental_id`, `f.title` y `cu.last_name` conectando `rental` (`r`), `inventory` (`i`), `film` (`f`) y `customer` (`cu`).
   - **initialCode**:
```sql
SELECT r.rental_id, f.title, cu.last_name
FROM rental r
INNER JOIN inventory i ON r.inventory_id = i.inventory_id
____
WHERE r.rental_id <= 4
ORDER BY r.rental_id ASC;
```
   - **expectedOutput**:
```text
rental_id,title,last_name
1,BLANKET BEVERLY,HUNTER
2,FREAKY POCUS,COLLAZO
3,GRADUATE LORD,MURRELL
4,LOVE SUICIDES,PURDY
```
   - **Validación**: `mustContain: ["INNER JOIN film", "i.film_id = f.film_id", "INNER JOIN customer", "r.customer_id = cu.customer_id"]`.
   - **hint**: Agrega `INNER JOIN film f ON i.film_id = f.film_id` e `INNER JOIN customer cu ON r.customer_id = cu.customer_id`.

---

#### Lección U4-L04: `SELF JOIN` y cruce dentro de la misma tabla

- **Código**: `U4-L04`
- **Título**: `SELF JOIN` y cruce dentro de la misma tabla
- **previousTitles**: `[]` *(lección nueva sobre auto-uniones controladas)*
- **Duración estimada**: 18 min
- **xpReward**: 35
- **Prerequisito**: `U4-L03`

**Objetivo pedagógico y Contexto práctico**:
Comparar filas entre sí dentro de una misma tabla asignando dos alias distintos (`SELF JOIN`), evitando auto-emparejamientos y pares simétricos duplicados mediante desigualdades estrictas (`<`). Es útil para detectar homónimos en `actor`, emparejar películas con duración equivalente para maratones dobles o comparar tarifas dentro de un mismo `rating`.

**Teoría detallada**:
Un `SELF JOIN` no es una palabra clave nueva, sino el patrón de unir una tabla consigo misma usando dos alias diferentes (por ejemplo, `FROM film f1 INNER JOIN film f2 ON ...`). Como ambas instancias tienen exactamente los mismos nombres de columnas, **es obligatorio** calificar cada columna con `f1.` o `f2.` y usar alias distintos en el `SELECT` (`id_1`, `id_2`).

Si buscas pares de filas distintas que comparten un atributo (como igual `length` o igual `last_name`), ocurren dos trampas si solo escribes `ON f1.length = f2.length`:
1. Cada fila se empareja consigo misma (`(504, 504)`).
2. Usar `f1.film_id <> f2.film_id` evita el auto-emparejamiento, pero genera **dos veces cada par en orden inverso**: `(504, 505)` y `(505, 504)`.

La solución canónica para generar pares únicos sin duplicados espejo es exigir orden estricto por clave primaria: `f1.film_id < f2.film_id`.

**Comparación / Errores comunes**:
- Usar `f1.film_id <> f2.film_id` cuando buscas combinaciones sin orden: duplica la cantidad de filas devueltas (`(A, B)` y `(B, A)`).
- Olvidar poner alias a las columnas proyectadas (`SELECT f1.film_id, f2.film_id`) genera encabezados repetidos `film_id,film_id` ambiguos en CSV.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Dos copias lógicas**: `actor a1` y `actor a2` representan la misma tabla vista desde dos cursores independientes.
2. **Paso 2 — Coincidencia por apellido**: `a1.last_name = a2.last_name` une a todos los actores con apellido `GUINESS` (`1`, `90`, `179`).
3. **Paso 3 — Sin filtro de ID**: Se formarían 9 combinaciones (`(1,1)`, `(1,90)`, `(90,1)`, etc.).
4. **Paso 4 — Desigualdad estricta (`a1.actor_id < a2.actor_id`)**: Reduce el cruce exactamente a los 3 pares únicos: `(1,90)`, `(1,179)` y `(90,179)`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Pares únicos de películas de 46 minutos con mismo `rating`*
```sql
SELECT f1.film_id AS id_1, f1.title AS titulo_1,
       f2.film_id AS id_2, f2.title AS titulo_2,
       f1.length
FROM film f1
INNER JOIN film f2
  ON f1.rating = f2.rating
 AND f1.length = f2.length
 AND f1.film_id < f2.film_id
WHERE f1.length = 46
ORDER BY f1.film_id ASC, f2.film_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
id_1,titulo_1,id_2,titulo_2,length
504,KWAI HOMEWARD,505,LABYRINTH LEAGUE,46
504,KWAI HOMEWARD,730,RIDGEMONT SUBMARINE,46
505,LABYRINTH LEAGUE,730,RIDGEMONT SUBMARINE,46
```

2. *Actores distintos con apellido `GUINESS`*
```sql
SELECT a1.actor_id AS id_1, a2.actor_id AS id_2, a1.last_name
FROM actor a1
INNER JOIN actor a2
  ON a1.last_name = a2.last_name
 AND a1.actor_id < a2.actor_id
WHERE a1.last_name = 'GUINESS'
ORDER BY a1.actor_id ASC, a2.actor_id ASC;
```
- `expectedOutput`:
```text
id_1,id_2,last_name
1,90,GUINESS
1,179,GUINESS
90,179,GUINESS
```

**Ejercicios prácticos**:

1. **`sql-u4-l4-ex1` — Actores homónimos en apellido** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Construir un `SELF JOIN` sobre `actor` evitando auto-emparejamiento y pares repetidos.
   - **Enunciado**: Encuentra los primeros 4 pares únicos de actores distintos con el mismo `last_name`, mostrando `a1.actor_id AS id_1`, `a1.first_name AS first_1`, `a2.actor_id AS id_2`, `a2.first_name AS first_2` y `a1.last_name`, ordenados por `a1.actor_id ASC, a2.actor_id ASC`.
   - **initialCode**:
```sql
SELECT a1.actor_id AS id_1, a1.first_name AS first_1,
       a2.actor_id AS id_2, a2.first_name AS first_2,
       a1.last_name
FROM actor a1
INNER JOIN actor a2
  ON ____
 AND ____
ORDER BY a1.actor_id ASC, a2.actor_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
id_1,first_1,id_2,first_2,last_name
1,PENELOPE,90,SEAN,GUINESS
1,PENELOPE,179,ED,GUINESS
2,NICK,95,DARYL,WAHLBERG
3,ED,176,JON,CHASE
```
   - **Validación**: `mustContain: ["a1.last_name = a2.last_name", "a1.actor_id < a2.actor_id"]`.
   - **hint**: Usa `a1.last_name = a2.last_name` y `a1.actor_id < a2.actor_id`.

2. **`sql-u4-l4-ex2` — Parejas de 46 minutos con igual plazo de alquiler** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Aplicar múltiples criterios de igualdad en un `SELF JOIN` más desigualdad de clave primaria.
   - **Enunciado**: Empareja películas distintas de `film` que tengan exactamente `46` minutos de duración (`f1.length = 46`) y compartan tanto `length` como `rental_duration`. Proyecta `f1.film_id AS id_1`, `f2.film_id AS id_2` y `f1.rental_duration`, ordenado por `f1.film_id ASC, f2.film_id ASC`.
   - **initialCode**:
```sql
SELECT f1.film_id AS id_1, f2.film_id AS id_2, f1.rental_duration
FROM film f1
INNER JOIN film f2
  ON f1.rental_duration = f2.rental_duration
 AND ____
 AND ____
WHERE f1.length = 46
ORDER BY f1.film_id ASC, f2.film_id ASC;
```
   - **expectedOutput**:
```text
id_1,id_2,rental_duration
15,504,5
```
   - **Validación**: `mustContain: ["f1.length = f2.length", "f1.film_id < f2.film_id", "f1.length = 46"]`.
   - **hint**: Añade `f1.length = f2.length` y `f1.film_id < f2.film_id`.

3. **`sql-u4-l4-ex3` — Eliminar pares simétricos duplicados** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir `<>` por `<` para suprimir filas espejo en un `SELF JOIN`.
   - **Enunciado**: La consulta busca pares de películas `'G'` de `48` minutos, pero al usar `f1.film_id <> f2.film_id` devuelve `(2, 575)` y `(575, 2)`. Reemplaza la condición para devolver cada pareja una sola vez.
   - **initialCode**:
```sql
-- Corrige para evitar pares invertidos duplicados
SELECT f1.film_id AS id_1, f2.film_id AS id_2, f1.length
FROM film f1
INNER JOIN film f2
  ON f1.rating = f2.rating
 AND f1.length = f2.length
 AND f1.film_id <> f2.film_id
WHERE f1.rating = 'G' AND f1.length = 48
ORDER BY f1.film_id ASC, f2.film_id ASC;
```
   - **expectedOutput**:
```text
id_1,id_2,length
2,575,48
```
   - **Validación**: `mustContain: ["f1.film_id < f2.film_id"]`, `mustNotContain: ["<>"]`.
   - **hint**: Cambia `f1.film_id <> f2.film_id` por `f1.film_id < f2.film_id`.

4. **`sql-u4-l4-ex4` — Películas con duración doble dentro de la misma clasificación** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Expresar relaciones asimétricas (`f1.length = f2.length * 2`) en un `SELF JOIN`.
   - **Enunciado**: Compara películas dentro de `rating = 'G'` (con `f1.film_id < 100` y `f2.film_id < 100`) donde la primera dure exactamente el doble que la segunda (`f1.length = f2.length * 2`). Muestra `f1.title AS titulo_largo`, `f1.length AS dur_larga`, `f2.title AS titulo_corto` y `f2.length AS dur_corta`, ordenado por `f1.film_id ASC, f2.film_id ASC` (`LIMIT 4`).
   - **initialCode**:
```sql
SELECT f1.title AS titulo_largo, f1.length AS dur_larga,
       f2.title AS titulo_corto, f2.length AS dur_corta
FROM film f1
INNER JOIN film f2
  ON f1.rating = f2.rating
 AND ____
WHERE f1.rating = 'G'
  AND f1.film_id < 100
  AND f2.film_id < 100
ORDER BY f1.film_id ASC, f2.film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
titulo_largo,dur_larga,titulo_corto,dur_corta
AFRICAN EGG,130,BARBARELLA STREETCAR,65
ALAMO VIDEOTAPE,126,BONNIE HOLOCAUST,63
ALAMO VIDEOTAPE,126,BORROWERS BEDAZZLED,63
ATLANTIS CAUSE,170,AMISTAD MIDSUMMER,85
```
   - **Validación**: `mustContain: ["f1.length = f2.length * 2", "f1.rating = f2.rating", "LIMIT 4"]`.
   - **hint**: Aquí no necesitas `f1.film_id < f2.film_id` porque la relación ya es asimétrica (`f1.length = f2.length * 2`).

---

#### Examen de la Unidad 4: Relaciones y uniones

- **Título**: Examen · Relaciones y uniones
- **xpReward**: 65
- **Prerequisito**: Completar `U4-L01`..`U4-L04`

##### Parte 1 — Teoría

1. **`sql-u4-q1`** *(Tema: `INNER JOIN` vs `LEFT JOIN`)*
   - **Enunciado**: Si una película de `film` no tiene ninguna fila correspondiente en `inventory`, ¿qué sucede al consultar `FROM film f INNER JOIN inventory i ON f.film_id = i.film_id`?
   - **Opciones**:
     - `A`: Aparece una vez con `inventory_id` en `NULL`.
     - `B`: Se inserta automáticamente en `inventory`.
     - `C`: La película no aparece en el resultado porque `INNER JOIN` exige coincidencia en ambas tablas.
     - `D`: PostgreSQL lanza un error de clave foránea.
   - **Respuesta correcta**: `C`
   - **Explicación**: `INNER JOIN` descarta cualquier fila que no encuentre al menos una pareja válida en la otra tabla.

2. **`sql-u4-q2`** *(Tema: Trampa de `LEFT JOIN` + `WHERE`)*
   - **Enunciado**: Observa la consulta siguiente. ¿Por qué no devolverá ninguna película sin copias en `inventory`?
   - **codeSnippet**:
```sql
SELECT f.film_id, i.inventory_id
FROM film f
LEFT JOIN inventory i ON f.film_id = i.film_id
WHERE i.store_id = 1;
```
   - **Opciones**:
     - `A`: Porque `WHERE i.store_id = 1` descarta las filas donde las columnas de `inventory` quedaron en `NULL`.
     - `B`: Porque `LEFT JOIN` no admite cláusula `WHERE`.
     - `C`: Porque `store_id` es texto.
     - `D`: Porque `film` no tiene `film_id`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Un filtro de igualdad sobre la tabla derecha en `WHERE` evalúa `NULL = 1` como `UNKNOWN`, anulando el efecto del `LEFT JOIN`.

3. **`sql-u4-q3`** *(Tema: Anti-join)*
   - **Enunciado**: Tras hacer `FROM film f LEFT JOIN inventory i ON f.film_id = i.film_id`, ¿qué condición en `WHERE` detecta las películas sin copias?
   - **Opciones**:
     - `A`: `WHERE f.film_id IS NULL`
     - `B`: `WHERE i.inventory_id IS NULL`
     - `C`: `WHERE i.inventory_id = 0`
     - `D`: `WHERE i.inventory_id IS NOT NULL`
   - **Respuesta correcta**: `B`
   - **Explicación**: La clave primaria derecha (`i.inventory_id`) nunca es nula en filas reales de `inventory`, así que solo es `NULL` cuando no hubo coincidencia.

4. **`sql-u4-q4`** *(Tema: Tablas puente N:M)*
   - **Enunciado**: ¿Qué tabla puente debes atravesar para conocer los actores (`actor`) que participan en una película (`film`)?
   - **Opciones**:
     - `A`: `film_category`
     - `B`: `inventory`
     - `C`: `film_actor`
     - `D`: `rental`
   - **Respuesta correcta**: `C`
   - **Explicación**: `film_actor` contiene los pares `(actor_id, film_id)` que materializan la relación N:M entre `actor` y `film`.

5. **`sql-u4-q5`** *(Tema: Desambiguación de columnas)*
   - **Enunciado**: ¿Por qué falla `SELECT film_id, title FROM film f JOIN inventory i ON f.film_id = i.film_id;`?
   - **Opciones**:
     - `A`: Porque `JOIN` exige usar `USING`.
     - `B`: Porque `film_id` existe en ambas tablas y no tiene prefijo de alias (`f.film_id` o `i.film_id`).
     - `C`: Porque `title` no puede ir junto a `film_id`.
     - `D`: Porque falta `GROUP BY`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Cuando dos tablas unidas comparten el mismo nombre de columna, el `SELECT` debe calificarla explícitamente con un alias de tabla.

6. **`sql-u4-q6`** *(Tema: `SELF JOIN` sin espejo)*
   - **Enunciado**: Al cruzar `actor a1` con `actor a2` buscando apellidos repetidos, ¿qué condición adicional evita tanto `(1, 1)` como los pares duplicados `(1, 90)` y `(90, 1)`?
   - **Opciones**:
     - `A`: `a1.actor_id <> a2.actor_id`
     - `B`: `a1.actor_id = a2.actor_id`
     - `C`: `a1.first_name <> a2.first_name`
     - `D`: `a1.actor_id < a2.actor_id`
   - **Respuesta correcta**: `D`
   - **Explicación**: `<` impone un orden canónico donde el menor `actor_id` siempre va a la izquierda, eliminando auto-pares y simetrías.

##### Parte 2 — Práctica

1. **`sql-u4-p1` — Categorías del primer alquiler de Pagila**
   - **Habilidad evaluada**: Encadenar 5 tablas (`rental` → `inventory` → `film` → `film_category` → `category`).
   - **Enunciado**: Para el alquiler `r.rental_id = 1`, muestra `r.rental_id`, `f.title` y `c.name AS categoria` recorriendo las tablas desde `rental` hasta `category`, ordenado por `c.category_id ASC`.
   - **initialCode**:
```sql
SELECT r.rental_id, f.title, c.name AS categoria
FROM rental r
INNER JOIN inventory i ON r.inventory_id = i.inventory_id
INNER JOIN film f ON i.film_id = f.film_id
____
WHERE r.rental_id = 1
ORDER BY c.category_id ASC;
```
   - **expectedOutput**:
```text
rental_id,title,categoria
1,BLANKET BEVERLY,Comedy
1,BLANKET BEVERLY,New
1,BLANKET BEVERLY,Sci-Fi
```
   - **Validación**: `mustContain: ["film_category", "category", "fc.category_id = c.category_id", "r.rental_id = 1"]`.
   - **hint**: Agrega `INNER JOIN film_category fc ON f.film_id = fc.film_id INNER JOIN category c ON fc.category_id = c.category_id`.

2. **`sql-u4-p2` — Idioma de las películas sin inventario**
   - **Habilidad evaluada**: Combinar `INNER JOIN` (con `language`) y `LEFT JOIN` + `IS NULL` (con `inventory`).
   - **Enunciado**: Lista `f.film_id`, `f.title` y `TRIM(l.name) AS idioma` para las 4 primeras películas que **no** tienen copias en `inventory`, ordenadas por `f.film_id ASC`.
   - **initialCode**:
```sql
SELECT f.film_id, f.title, TRIM(l.name) AS idioma
FROM film f
INNER JOIN language l ON f.language_id = l.language_id
____
WHERE ____
ORDER BY f.film_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
film_id,title,idioma
14,ALICE FANTASIA,Mandarin
33,APOLLO TEEN,German
36,ARGONAUTS TOWN,Japanese
38,ARK RIDGEMONT,English
```
   - **Validación**: `mustContain: ["LEFT JOIN inventory", "i.inventory_id IS NULL", "TRIM(l.name)", "LIMIT 4"]`.
   - **hint**: Haz `LEFT JOIN inventory i ON f.film_id = i.film_id` y filtra `WHERE i.inventory_id IS NULL`.


---

### Unidad 5: Agregaciones y analítica de grupos (`agregaciones-y-grupos`)

#### Lección U5-L01: Funciones de agregación globales

- **Código**: `U5-L01`
- **Título**: Funciones de agregación globales
- **previousTitles**: `["Contar resultados con una agregación", "Matemáticas en SQL", "Contar filas con COUNT", "Contando Filas con COUNT", "Calcular totales con SUM y AVG", "Calculando Totales con SUM y AVG", "Encontrar extremos con MIN y MAX", "Extremos con MIN y MAX", "Contar filas que cumplen un filtro", "Misión: Estadísticas de Inventario", "Calcular un promedio con AVG", "Prueba de Conocimiento: Agregaciones"]`
- **Duración estimada**: 18 min
- **xpReward**: 35
- **Prerequisito**: Examen de la Unidad 4

**Objetivo pedagógico y Contexto práctico**:
Resumir tablas completas o subconjuntos filtrados mediante `COUNT(*)`, `COUNT(col)`, `COUNT(DISTINCT col)`, `SUM`, `AVG`, `MIN` y `MAX`. En reportes ejecutivos de Pagila necesitas saber cuántos alquileres existen, cuántos ya fueron devueltos, cuántos clientes distintos han alquilado y cuál es el ticket promedio de `payment`.

**Teoría detallada**:
Las funciones de agregación colapsan múltiples filas en **un único valor resumen**:
- `COUNT(*)`: cuenta **todas** las filas del conjunto, incluso si contienen `NULL` en alguna columna.
- `COUNT(col)`: cuenta únicamente las filas donde `col` **no es `NULL`** (en `rental`, `COUNT(return_date)` vale `15861`, mientras `COUNT(*)` vale `16044`).
- `COUNT(DISTINCT col)`: cuenta los valores únicos no nulos (por ejemplo, `COUNT(DISTINCT customer_id)` en `rental` da `599`).
- `SUM(col)` y `AVG(col)`: suman y promedian valores no nulos; `AVG` ignora los `NULL` tanto del numerador como del divisor. Conviene envolver `AVG` en `ROUND(AVG(col), 2)` para controlar los decimales.
- `MIN(col)` y `MAX(col)`: devuelven el mínimo y máximo de números, textos o fechas.

Sin `GROUP BY`, toda consulta con agregación devuelve exactamente una fila (o cero si es `GROUP BY` vacío; sin `GROUP BY`, `COUNT(*)` sobre 0 filas devuelve `0`).

**Comparación / Errores comunes**:
- Mezclar columnas no agregadas en `SELECT` junto a agregados sin `GROUP BY` (por ejemplo, `SELECT title, MAX(length) FROM film;`): PostgreSQL lo rechaza porque no sabe qué `title` elegir para la única fila resumen.
- Usar `COUNT(col)` esperando contar todas las filas cuando `col` admite nulos.
- Usar `COUNT(customer_id)` cuando te piden «clientes únicos»: repite cada cliente por cada alquiler; necesitas `COUNT(DISTINCT customer_id)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Conjunto de entrada (`rental`)**: 16 044 filas con 183 `return_date` en `NULL` y múltiples alquileres por cliente.
2. **Paso 2 — `COUNT(*)`**: Cuenta las 16 044 filas completas sin inspeccionar columnas.
3. **Paso 3 — `COUNT(return_date)`**: Omite los 183 nulos y devuelve `15861`.
4. **Paso 4 — `COUNT(DISTINCT customer_id)`**: Deduplica los identificadores de cliente y devuelve `599`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Comparativa entre `COUNT(*)`, `COUNT(col)` y `COUNT(DISTINCT col)` en `rental`*
```sql
SELECT COUNT(*) AS total_alquileres,
       COUNT(return_date) AS devueltos,
       COUNT(DISTINCT customer_id) AS clientes_unicos
FROM rental;
```
- `expectedOutput`:
```text
total_alquileres,devueltos,clientes_unicos
16044,15861,599
```

2. *Resumen estadístico de duración en `film`*
```sql
SELECT COUNT(*) AS total_peliculas,
       ROUND(AVG(length), 2) AS duracion_media,
       MIN(length) AS duracion_min,
       MAX(length) AS duracion_max
FROM film;
```
- `expectedOutput`:
```text
total_peliculas,duracion_media,duracion_min,duracion_max
1000,115.27,46,185
```

**Ejercicios prácticos**:

1. **`sql-u5-l1-ex1` — Conteo global de películas y actores** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Ejecutar `COUNT(*)` para obtener totales exactos de catálogo.
   - **Enunciado**: Devuelve una única fila con el total de películas (`total_peliculas`) y el total de actores (`total_actores`) usando `COUNT(*)` en subconsultas escalares de `SELECT`.
   - **initialCode**:
```sql
SELECT (SELECT ____ FROM film) AS total_peliculas,
       (SELECT ____ FROM actor) AS total_actores;
```
   - **expectedOutput**:
```text
total_peliculas,total_actores
1000,200
```
   - **Validación**: `mustContain: ["COUNT(*)", "FROM film", "FROM actor"]`.
   - **hint**: Escribe `COUNT(*)` en ambos espacios.

2. **`sql-u5-l1-ex2` — Alquileres totales frente a devueltos** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Diferenciar `COUNT(*)` de `COUNT(columna_nullable)`.
   - **Enunciado**: Consulta `rental` para mostrar `COUNT(*) AS total_alquileres` y `COUNT(return_date) AS con_devolucion`.
   - **initialCode**:
```sql
SELECT COUNT(*) AS total_alquileres,
       ____ AS con_devolucion
FROM rental;
```
   - **expectedOutput**:
```text
total_alquileres,con_devolucion
16044,15861
```
   - **Validación**: `mustContain: ["COUNT(*)", "COUNT(return_date)", "FROM rental"]`.
   - **hint**: Usa `COUNT(return_date) AS con_devolucion`.

3. **`sql-u5-l1-ex3` — Contar países únicos representados en `city`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir `COUNT(col)` por `COUNT(DISTINCT col)` para evitar contar duplicados.
   - **Enunciado**: La consulta actual devuelve `600` (una por cada ciudad) en lugar de cuántos países distintos aparecen en la tabla `city`. Corrígela con `DISTINCT` bajo el alias `paises_en_ciudades`.
   - **initialCode**:
```sql
-- Corrige para contar países únicos representados en city
SELECT COUNT(country_id) AS paises_en_ciudades
FROM city;
```
   - **expectedOutput**:
```text
paises_en_ciudades
109
```
   - **Validación**: `mustContain: ["COUNT(DISTINCT country_id)", "FROM city"]`.
   - **hint**: Agrega `DISTINCT` dentro de `COUNT(DISTINCT country_id)`.

4. **`sql-u5-l1-ex4` — Resumen financiero de `payment`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `COUNT(*)`, `SUM`, `ROUND(AVG(...), 2)`, `MIN` y `MAX` en un solo tablero.
   - **Enunciado**: Sobre la tabla `payment`, calcula en una fila: `pagos` (`COUNT(*)`), `total_recaudado` (`SUM(amount)`), `ticket_medio` (`ROUND(AVG(amount), 2)`), `minimo` (`MIN(amount)`) y `maximo` (`MAX(amount)`).
   - **initialCode**:
```sql
SELECT COUNT(*) AS pagos,
       ____ AS total_recaudado,
       ____ AS ticket_medio,
       ____ AS minimo,
       ____ AS maximo
FROM payment;
```
   - **expectedOutput**:
```text
pagos,total_recaudado,ticket_medio,minimo,maximo
16049,67416.51,4.20,0.00,11.99
```
   - **Validación**: `mustContain: ["SUM(amount)", "ROUND(AVG(amount), 2)", "MIN(amount)", "MAX(amount)"]`.
   - **hint**: Usa `SUM(amount)`, `ROUND(AVG(amount), 2)`, `MIN(amount)` y `MAX(amount)`.

---

#### Lección U5-L02: Agrupación con `GROUP BY`

- **Código**: `U5-L02`
- **Título**: Agrupación con `GROUP BY`
- **previousTitles**: `["Preparar un resumen por grupo", "Resumen de Datos", "Agrupar filas con GROUP BY", "Organizando Datos con GROUP BY", "Agrupar por varias columnas", "Agrupando por Múltiples Columnas"]`
- **Duración estimada**: 18 min
- **xpReward**: 35
- **Prerequisito**: `U5-L01`

**Objetivo pedagógico y Contexto práctico**:
Dividir una tabla en subconjuntos lógicos mediante `GROUP BY` para calcular métricas por `rating`, por categoría de película (`category.name`), por tienda/estado o por mes calendario. El nivel de detalle del resultado pasa de una fila por registro a **una fila por grupo**.

**Teoría detallada**:
`GROUP BY col1, col2` agrupa todas las filas que comparten exactamente los mismos valores en `(col1, col2)` y ejecuta las funciones de agregación (`COUNT`, `SUM`, `AVG`, etc.) de forma independiente dentro de cada cubo.

La regla estructural estricta de PostgreSQL indica que **toda columna en `SELECT` que no esté dentro de una función de agregación debe figurar en `GROUP BY`** (salvo que dependa funcionalmente de la clave primaria incluida en `GROUP BY`). Además, cuando ordenas por el resultado agregado (por ejemplo `ORDER BY total DESC`), agrega una columna del `GROUP BY` como desempate (`c.category_id ASC`) para mantener el orden determinista ante empates (como `Drama` y `Music`, ambos con `152` películas).

**Comparación / Errores comunes**:
- Proyectar `c.category_id, c.name, COUNT(*)` y escribir solo `GROUP BY c.name` cuando falta `c.category_id` en el `GROUP BY`: si `category_id` es la clave primaria, inclúyela en `GROUP BY c.category_id, c.name`.
- Agrupar por un identificador único de fila (`GROUP BY film_id`): crea 1 000 grupos de tamaño 1 y anula la agrupación.
- Olvidar desempate al ordenar por conteo o suma (`ORDER BY total DESC`): si dos categorías empatan, el orden queda indefinido sin desempate.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Lectura de `film`**: Entran las 1 000 películas con su columna `rating`.
2. **Paso 2 — Particionado en cubos (`GROUP BY rating`)**: Se forman 5 grupos (`G`, `NC-17`, `PG`, `PG-13`, `R`).
3. **Paso 3 — Agregación por cubo**: Dentro de cada cubo se calcula `COUNT(*)` y `ROUND(AVG(length), 2)`.
4. **Paso 4 — Salida ordenada**: `ORDER BY rating ASC` emite exactamente 5 filas resumen.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Cantidad y duración media por clasificación (`rating`)*
```sql
SELECT rating,
       COUNT(*) AS cantidad,
       ROUND(AVG(length), 2) AS duracion_media
FROM film
GROUP BY rating
ORDER BY rating ASC;
```
- `expectedOutput`:
```text
rating,cantidad,duracion_media
G,178,111.05
NC-17,210,113.23
PG,194,112.01
PG-13,223,120.44
R,195,118.66
```

2. *Top 5 categorías por número de películas asociadas*
```sql
SELECT c.name AS categoria,
       COUNT(fc.film_id) AS peliculas
FROM category c
INNER JOIN film_category fc ON c.category_id = fc.category_id
GROUP BY c.category_id, c.name
ORDER BY peliculas DESC, c.category_id ASC
LIMIT 5;
```
- `expectedOutput`:
```text
categoria,peliculas
Drama,152
Music,152
Travel,151
Children,150
Foreign,150
```

**Ejercicios prácticos**:

1. **`sql-u5-l2-ex1` — Inventario editorial por clasificación** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Agrupar por una columna discreta y contar filas con `COUNT(*)`.
   - **Enunciado**: Cuenta cuántas películas existen en `film` por cada `rating`, mostrando `rating` y `COUNT(*) AS total` ordenados por `rating ASC`.
   - **initialCode**:
```sql
SELECT rating, COUNT(*) AS total
FROM film
GROUP BY ____
ORDER BY rating ASC;
```
   - **expectedOutput**:
```text
rating,total
G,178
NC-17,210
PG,194
PG-13,223
R,195
```
   - **Validación**: `mustContain: ["GROUP BY rating", "COUNT(*) AS total"]`.
   - **hint**: Agrupa por `rating`.

2. **`sql-u5-l2-ex2` — Clientes activos e inactivos por tienda** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Agrupar simultáneamente por dos columnas (`store_id`, `active`) y ordenar por ambas.
   - **Enunciado**: En `customer`, muestra `store_id`, `active` y `COUNT(*) AS clientes` agrupando por `store_id` y `active`, ordenado por `store_id ASC, active ASC`.
   - **initialCode**:
```sql
SELECT store_id, active, COUNT(*) AS clientes
FROM customer
GROUP BY ____
ORDER BY store_id ASC, active ASC;
```
   - **expectedOutput**:
```text
store_id,active,clientes
1,0,8
1,1,318
2,0,7
2,1,266
```
   - **Validación**: `mustContain: ["GROUP BY store_id, active", "ORDER BY store_id ASC, active ASC"]`.
   - **hint**: Lista ambas columnas en `GROUP BY store_id, active`.

3. **`sql-u5-l2-ex3` — Corregir `GROUP BY` incompleto con `JOIN`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reparar el error de columna no agrupada en `SELECT` y añadir desempate determinista.
   - **Enunciado**: La consulta proyecta `c.category_id`, `c.name` y `COUNT(fc.film_id) AS total`, pero falla porque `c.name` falta en `GROUP BY` (o al ordenar sin desempate). Completa el `GROUP BY` con ambas columnas y ordena por `total DESC, c.category_id ASC` (`LIMIT 5`).
   - **initialCode**:
```sql
-- Corrige GROUP BY y añade desempate por c.category_id ASC
SELECT c.category_id, c.name, COUNT(fc.film_id) AS total
FROM category c
INNER JOIN film_category fc ON c.category_id = fc.category_id
GROUP BY c.category_id
ORDER BY total DESC
LIMIT 5;
```
   - **expectedOutput**:
```text
category_id,name,total
7,Drama,152
12,Music,152
16,Travel,151
3,Children,150
9,Foreign,150
```
   - **Validación**: `mustContain: ["GROUP BY c.category_id, c.name", "c.category_id ASC"]`.
   - **hint**: Incluye `c.category_id, c.name` en `GROUP BY` y ordena por `total DESC, c.category_id ASC`.

4. **`sql-u5-l2-ex4` — Serie mensual de pagos en 2022** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Agrupar por una expresión temporal calculada (`EXTRACT(MONTH ...)`) junto a `COUNT(*)` y `SUM(amount)`.
   - **Enunciado**: Resume los pagos de `payment` por mes calendario UTC (`EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes`), mostrando `mes`, `COUNT(*) AS pagos` y `SUM(amount) AS ingresos`, ordenados por `mes ASC`.
   - **initialCode**:
```sql
SELECT EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,
       COUNT(*) AS pagos,
       SUM(amount) AS ingresos
FROM payment
GROUP BY ____
ORDER BY mes ASC;
```
   - **expectedOutput**:
```text
mes,pagos,ingresos
1,723,3094.78
2,2401,10164.97
3,2713,11413.86
4,2547,10759.52
5,2677,11347.28
6,2654,10923.45
7,2334,9712.65
```
   - **Validación**: `mustContain: ["GROUP BY", "EXTRACT(MONTH", "SUM(amount)", "ORDER BY mes ASC"]`.
   - **hint**: En `GROUP BY` puedes repetir la expresión `EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int` (o usar el alias `mes` en PostgreSQL).

---

#### Lección U5-L03: Filtrado de filas (`WHERE`) vs grupos (`HAVING`)

- **Código**: `U5-L03`
- **Título**: Filtrado de filas (`WHERE`) vs grupos (`HAVING`)
- **previousTitles**: `["Filtrar grupos con HAVING", "Filtrando Grupos con HAVING", "Filtrar un resumen con HAVING", "Misión: Rendimiento de la Tienda"]`
- **Duración estimada**: 20 min
- **xpReward**: 40
- **Prerequisito**: `U5-L02`

**Objetivo pedagógico y Contexto práctico**:
Distinguir exactamente qué filtra `WHERE` y qué filtra `HAVING` entendiendo el orden lógico de ejecución en SQL (`FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY` → `LIMIT`). Este modelo mental elimina los errores más frecuentes al construir reportes de clientes frecuentes o categorías de alto rendimiento.

**Teoría detallada**:
En SQL, el orden en que **escribes** las cláusulas (`SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ...`) no es el orden en que el motor las **evalúa**:
1. `FROM` / `JOIN`: arma el conjunto de filas origen.
2. `WHERE`: filtra **filas individuales** antes de formar grupos (aquí aún no existen ni `COUNT(*)` ni alias del `SELECT`).
3. `GROUP BY`: agrupa las filas que sobrevivieron a `WHERE`.
4. `HAVING`: filtra **grupos completos** usando funciones de agregación (`HAVING COUNT(*) > 200`, `HAVING SUM(amount) > 80`).
5. `SELECT`: proyecta columnas y calcula alias finales.
6. `ORDER BY` y `LIMIT`: ordena y recorta la salida.

Por eso nunca puedes escribir `WHERE COUNT(*) > 200` (aún no hay grupos), y tampoco conviene poner en `HAVING` un filtro simple de fila (como `rating = 'G'`) que pertenece a `WHERE` para reducir trabajo antes de agrupar.

**Comparación / Errores comunes**:
- Poner una función agregada en `WHERE` (`WHERE SUM(amount) > 100`) genera error `aggregate functions are not allowed in WHERE`.
- Usar el alias de `SELECT` dentro de `WHERE` o `HAVING` en PostgreSQL (`HAVING total > 200` cuando `total` se definió en `SELECT`) falla porque `SELECT` se evalúa **después** de `HAVING`. Repite la expresión `COUNT(*) > 200`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `FROM film`**: Entran 1 000 filas.
2. **Paso 2 — `WHERE length >= 120`**: Filtra fila a fila dejando solo las 457 películas largas.
3. **Paso 3 — `GROUP BY rating`**: Forma los 5 grupos únicamente con esas 457 películas.
4. **Paso 4 — `HAVING COUNT(*) >= 90`**: Descarta `G` y `PG` (menores a 90) y conserva `PG-13` (122), `NC-17` (97) y `R` (92).

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Clasificaciones con más de 200 películas (`HAVING`)*
```sql
SELECT rating, COUNT(*) AS cantidad
FROM film
GROUP BY rating
HAVING COUNT(*) > 200
ORDER BY rating ASC;
```
- `expectedOutput`:
```text
rating,cantidad
NC-17,210
PG-13,223
```

2. *Combinación de `WHERE` (filas) y `HAVING` (grupos)*
```sql
SELECT rating, COUNT(*) AS cantidad_largas
FROM film
WHERE length >= 120
GROUP BY rating
HAVING COUNT(*) >= 90
ORDER BY cantidad_largas DESC, rating ASC;
```
- `expectedOutput`:
```text
rating,cantidad_largas
PG-13,122
NC-17,97
R,92
```

**Ejercicios prácticos**:

1. **`sql-u5-l3-ex1` — Clasificación con conteo exacto** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Filtrar grupos resultantes con `HAVING COUNT(*) = N`.
   - **Enunciado**: Selecciona `rating` y `COUNT(*) AS total` de `film` agrupando por `rating`, conservando únicamente el grupo que tenga exactamente `178` películas, ordenado por `rating ASC`.
   - **initialCode**:
```sql
SELECT rating, COUNT(*) AS total
FROM film
GROUP BY rating
____
ORDER BY rating ASC;
```
   - **expectedOutput**:
```text
rating,total
G,178
```
   - **Validación**: `mustContain: ["HAVING COUNT(*) = 178", "GROUP BY rating"]`.
   - **hint**: Agrega `HAVING COUNT(*) = 178`.

2. **`sql-u5-l3-ex2` — Clientes más frecuentes** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Filtrar grupos por umbral mínimo de actividad y ordenar con desempate único.
   - **Enunciado**: En `rental`, muestra `customer_id` y `COUNT(*) AS alquileres` para los clientes con `42` o más alquileres, ordenados por `alquileres DESC, customer_id ASC`.
   - **initialCode**:
```sql
SELECT customer_id, COUNT(*) AS alquileres
FROM rental
GROUP BY customer_id
HAVING ____
ORDER BY ____;
```
   - **expectedOutput**:
```text
customer_id,alquileres
148,46
526,45
144,42
236,42
```
   - **Validación**: `mustContain: ["HAVING COUNT(*) >= 42", "alquileres DESC", "customer_id ASC"]`.
   - **hint**: Usa `HAVING COUNT(*) >= 42` y `ORDER BY alquileres DESC, customer_id ASC`.

3. **`sql-u5-l3-ex3` — Mover agregación ilegal desde `WHERE` hacia `HAVING`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Separar condiciones de fila (`WHERE`) de condiciones de grupo (`HAVING`).
   - **Enunciado**: La consulta mezcla `COUNT(*) > 130` dentro del `WHERE` y además usa el alias `total` inválido. Corrige la consulta para filtrar primero `rental_rate >= 2.99` en `WHERE`, agrupar por `rating` y exigir `COUNT(*) > 130` en `HAVING` (`ORDER BY rating ASC`).
   - **initialCode**:
```sql
-- Separa el filtro de filas (WHERE) del filtro de grupos (HAVING)
SELECT rating, COUNT(*) AS total
FROM film
WHERE rental_rate >= 2.99 AND COUNT(*) > 130
GROUP BY rating
ORDER BY rating ASC;
```
   - **expectedOutput**:
```text
rating,total
NC-17,137
PG,132
PG-13,151
```
   - **Validación**: `mustContain: ["WHERE rental_rate >= 2.99", "GROUP BY rating", "HAVING COUNT(*) > 130"]`.
   - **hint**: Deja solo `WHERE rental_rate >= 2.99` arriba y mueve `HAVING COUNT(*) > 130` después de `GROUP BY rating`.

4. **`sql-u5-l3-ex4` — Top clientes por pagos mayores a 5 USD** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Aplicar `WHERE` sobre pagos individuales y `HAVING SUM(...)` sobre el acumulado por cliente.
   - **Enunciado**: Considerando únicamente pagos de `payment` con `amount > 5`, agrupa por `customer_id` y conserva los clientes cuya suma de esos pagos altos supere `80`. Muestra `customer_id`, `COUNT(*) AS pagos_altos` y `SUM(amount) AS total_alto`, ordenados por `total_alto DESC, customer_id ASC` (`LIMIT 5`).
   - **initialCode**:
```sql
SELECT customer_id,
       COUNT(*) AS pagos_altos,
       SUM(amount) AS total_alto
FROM payment
WHERE ____
GROUP BY customer_id
HAVING ____
ORDER BY total_alto DESC, customer_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
customer_id,pagos_altos,total_alto
526,15,117.85
187,14,116.86
144,15,111.85
522,15,108.85
137,15,107.85
```
   - **Validación**: `mustContain: ["WHERE amount > 5", "HAVING SUM(amount) > 80", "ORDER BY total_alto DESC, customer_id ASC"]`.
   - **hint**: Filtra `amount > 5` en `WHERE` y `SUM(amount) > 80` en `HAVING`.

---

#### Lección U5-L04: Agregación condicional con `FILTER` y `CASE`

- **Código**: `U5-L04`
- **Título**: Agregación condicional con `FILTER` y `CASE`
- **previousTitles**: `[]` *(lección nueva sobre métricas condicionales en columnas paralelas)*
- **Duración estimada**: 20 min
- **xpReward**: 40
- **Prerequisito**: `U5-L03`

**Objetivo pedagógico y Contexto práctico**:
Calcular múltiples subtotales o conteos con criterios distintos en **una sola pasada** y en columnas paralelas usando `FILTER (WHERE ...)` (estándar SQL en PostgreSQL) y `SUM(CASE WHEN ... THEN ... ELSE 0 END)`. Es la técnica clave para comparar trimestres, activos frente a inactivos o gamas de precio lado a lado.

**Teoría detallada**:
Si pones una condición en el `WHERE` global, eliminas filas para **todas** las columnas de la consulta. En cambio, si quieres contar en columnas separadas cuántas películas cuestan `0.99` y cuántas cuestan `4.99` en la misma fila, dispones de dos enfoques:
1. **Sintaxis moderna de PostgreSQL (`FILTER`)**:
   ```sql
   COUNT(*) FILTER (WHERE rental_rate = 0.99) AS economicas,
   COUNT(*) FILTER (WHERE rental_rate = 4.99) AS premium
   ```
   `FILTER (WHERE ...)` funciona con cualquier agregado (`COUNT`, `SUM`, `AVG`, etc.) y resulta sumamente legible.
2. **Patrón portable con `CASE` dentro de `SUM`**:
   ```sql
   SUM(CASE WHEN active = 1 THEN 1 ELSE 0 END) AS activos
   ```

Un error muy común al usar `CASE` dentro de `COUNT` es escribir `COUNT(CASE WHEN cond THEN 1 ELSE 0 END)`: como `0` **no es `NULL`**, `COUNT` cuenta tanto los `1` como los `0`, devolviendo siempre el total completo. Con `COUNT(CASE ...)` deberías omitir `ELSE 0` (para que devuelva `NULL`), o usar `SUM(CASE ... THEN 1 ELSE 0 END)`, o preferir directamente `COUNT(*) FILTER (WHERE cond)`.

**Comparación / Errores comunes**:
- Escribir `COUNT(CASE WHEN length < 60 THEN 1 ELSE 0 END)`: cuenta también los `0` y rompe el conteo condicional.
- Usar `FILTER` con `SUM(amount)` sin considerar que, si ninguna fila cumple el filtro dentro de un grupo, `SUM(...) FILTER (...)` devuelve `NULL` (a diferencia de `COUNT(*) FILTER (...)`, que devuelve `0`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Fila de `film` (`rental_rate = 4.99`)**: Entra a ambos agregados de la misma consulta.
2. **Paso 2 — Rama `FILTER (WHERE rental_rate = 0.99)`**: Evalúa a `FALSE`; la fila no aporta al contador `economicas`.
3. **Paso 3 — Rama `FILTER (WHERE rental_rate = 4.99)`**: Evalúa a `TRUE`; suma `+1` al contador `premium`.
4. **Paso 4 — Resultado en una fila**: Emite `total = 1000`, `economicas = 341`, `premium = 336` en una sola exploración.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Conteo paralelo por tarifa en `film` con `FILTER`*
```sql
SELECT COUNT(*) AS total,
       COUNT(*) FILTER (WHERE rental_rate = 0.99) AS economicas,
       COUNT(*) FILTER (WHERE rental_rate = 4.99) AS premium
FROM film;
```
- `expectedOutput`:
```text
total,economicas,premium
1000,341,336
```

2. *Pivote portátil con `SUM(CASE ...)` por tienda en `customer`*
```sql
SELECT store_id,
       SUM(CASE WHEN active = 1 THEN 1 ELSE 0 END) AS activos,
       SUM(CASE WHEN active = 0 THEN 1 ELSE 0 END) AS inactivos
FROM customer
GROUP BY store_id
ORDER BY store_id ASC;
```
- `expectedOutput`:
```text
store_id,activos,inactivos
1,318,8
2,266,7
```

**Ejercicios prácticos**:

1. **`sql-u5-l4-ex1` — Métricas paralelas de tarifas con `FILTER`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `COUNT(*) FILTER (WHERE ...)` en columnas adyacentes.
   - **Enunciado**: En una sola consulta sobre `film`, calcula cuántas películas tienen `rental_rate = 0.99` (`economicas`) y cuántas tienen `rental_rate = 4.99` (`premium`).
   - **initialCode**:
```sql
SELECT COUNT(*) FILTER (WHERE ____) AS economicas,
       COUNT(*) FILTER (WHERE ____) AS premium
FROM film;
```
   - **expectedOutput**:
```text
economicas,premium
341,336
```
   - **Validación**: `mustContain: ["FILTER (WHERE rental_rate = 0.99)", "FILTER (WHERE rental_rate = 4.99)"]`.
   - **hint**: Escribe `rental_rate = 0.99` y `rental_rate = 4.99` dentro de cada `FILTER (WHERE ...)`.

2. **`sql-u5-l4-ex2` — Clientes activos e inactivos por tienda con `FILTER`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar `GROUP BY` con `COUNT(*) FILTER (WHERE ...)`.
   - **Enunciado**: Agrupa `customer` por `store_id` y muestra `store_id`, `activos` (`active = 1`) e `inactivos` (`active = 0`) usando `FILTER (WHERE ...)`, ordenado por `store_id ASC`.
   - **initialCode**:
```sql
SELECT store_id,
       ____ AS activos,
       ____ AS inactivos
FROM customer
GROUP BY store_id
ORDER BY store_id ASC;
```
   - **expectedOutput**:
```text
store_id,activos,inactivos
1,318,8
2,266,7
```
   - **Validación**: `mustContain: ["COUNT(*) FILTER (WHERE active = 1)", "COUNT(*) FILTER (WHERE active = 0)", "GROUP BY store_id"]`.
   - **hint**: Usa `COUNT(*) FILTER (WHERE active = 1)` y `COUNT(*) FILTER (WHERE active = 0)`.

3. **`sql-u5-l4-ex3` — Reparar la trampa de `COUNT(CASE ... ELSE 0 END)`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar por qué `COUNT(... ELSE 0)` cuenta ceros y corregirlo cambiando `COUNT` por `SUM`.
   - **Enunciado**: La consulta actual devuelve el total completo de cada `rating` en ambas columnas porque `COUNT` cuenta también el valor `0`. Cambia `COUNT` por `SUM` en ambas expresiones `CASE` para obtener los conteos reales de películas cortas (`length < 60`) y no cortas (`length >= 60`) por `rating`.
   - **initialCode**:
```sql
-- Corrige COUNT por SUM para evitar contar los ceros del ELSE
SELECT rating,
       COUNT(CASE WHEN length < 60 THEN 1 ELSE 0 END) AS cortas,
       COUNT(CASE WHEN length >= 60 THEN 1 ELSE 0 END) AS no_cortas
FROM film
GROUP BY rating
ORDER BY rating ASC;
```
   - **expectedOutput**:
```text
rating,cortas,no_cortas
G,21,157
NC-17,21,189
PG,22,172
PG-13,21,202
R,11,184
```
   - **Validación**: `mustContain: ["SUM(CASE WHEN length < 60 THEN 1 ELSE 0 END)", "SUM(CASE WHEN length >= 60 THEN 1 ELSE 0 END)"]`.
   - **hint**: Reemplaza `COUNT(` por `SUM(` manteniendo `THEN 1 ELSE 0 END`.

4. **`sql-u5-l4-ex4` — Ingresos comparados Q1 vs Q2 por empleado** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `SUM(amount) FILTER (WHERE ...)` con expresiones temporales UTC sobre `payment`.
   - **Enunciado**: Agrupa `payment` por `staff_id` (ordenado por `staff_id ASC`) y calcula en paralelo `ingresos_q1` (mes UTC entre `1` y `3`) e `ingresos_q2` (mes UTC entre `4` y `6`).
   - **initialCode**:
```sql
SELECT staff_id,
       SUM(amount) FILTER (WHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int ____) AS ingresos_q1,
       SUM(amount) FILTER (WHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int ____) AS ingresos_q2
FROM payment
GROUP BY staff_id
ORDER BY staff_id ASC;
```
   - **expectedOutput**:
```text
staff_id,ingresos_q1,ingresos_q2
1,12293.66,16515.44
2,12379.95,16514.81
```
   - **Validación**: `mustContain: ["BETWEEN 1 AND 3", "BETWEEN 4 AND 6", "SUM(amount) FILTER"]`.
   - **hint**: Completa los filtros con `BETWEEN 1 AND 3` y `BETWEEN 4 AND 6`.

---

#### Lección U5-L05: Agrupación multidimensional: `ROLLUP`, `CUBE`, `GROUPING SETS` y `GROUPING()`

- **Código**: `U5-L05`
- **Título**: Agrupación multidimensional: `ROLLUP`, `CUBE`, `GROUPING SETS` y `GROUPING()`
- **previousTitles**: `[]` *(lección nueva sobre subtotales jerárquicos y cubos analíticos)*
- **Duración estimada**: 24 min
- **xpReward**: 40
- **Prerequisito**: `U5-L04`

**Objetivo pedagógico y Contexto práctico**:
Generar múltiples niveles de subtotales y totales generales en una sola exploración de tabla mediante `ROLLUP`, `CUBE` y `GROUPING SETS`, distinguiendo nulos reales de nulos de subtotal con `GROUPING()`. En reportes ejecutivos de Pagila (como ventas por tienda y estado o por clasificación y tarifa), estas extensiones de `GROUP BY` reemplazan múltiples consultas unidas con `UNION ALL`.

**Teoría detallada**:
Un `GROUP BY a, b` tradicional devuelve únicamente el nivel más detallado `(a, b)`. PostgreSQL ofrece tres cláusulas analíticas dentro de `GROUP BY`:
1. **`ROLLUP(a, b)`**: produce subtotales jerárquicos de izquierda a derecha: `(a, b)`, `(a)` y `()` (total general). Con `N` columnas genera `N + 1` niveles.
2. **`CUBE(a, b)`**: calcula **todas** las combinaciones posibles (`2^N`): `(a, b)`, `(a)`, `(b)` y `()`.
3. **`GROUPING SETS ((a), (b), ())`**: te permite elegir explícitamente qué agrupaciones exactas deseas sin calcular combinaciones que no necesites.

En las filas de subtotal o total general, las columnas omitidas aparecen como `NULL`. Para no confundir un `NULL` sintetizado por la agregación con un `NULL` real presente en los datos (como `rental.return_date IS NULL`), utiliza la función **`GROUPING(col)`**:
- Devuelve `0` cuando la columna forma parte activa de esa fila de agrupación (valor real, incluso si es `NULL`).
- Devuelve `1` cuando la columna fue colapsada para formar un subtotal o total.
- En PostgreSQL puedes pasar múltiples columnas a `GROUPING(a, b)` para obtener una máscara entera equivalente al `GROUPING_ID` de otros motores (`0` detalle, `1` subtotal en `b`, `2` subtotal en `a`, `3` total general).

Para mantener un orden determinista y legible en `psql --csv`, ordena primero por `GROUPING(col) ASC` y luego por `col ASC NULLS LAST`.

**Comparación / Errores comunes**:
- Asumir que todo `NULL` en el resultado de un `ROLLUP` es un subtotal: si la columna agrupada admite `NULL` en la tabla base, solo `GROUPING(col) = 1` garantiza que esa fila sea un subtotal.
- Usar `ORDER BY col ASC` sin `GROUPING(col)` ni `NULLS LAST`: los totales y subtotales pueden mezclarse de forma confusa con los datos reales o variar de posición relativa frente a nulos reales.
- Escribir `GROUPING_ID(a, b)` en PostgreSQL: el nombre estándar y válido en PostgreSQL es `GROUPING(a, b)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Nivel detalle `(store_id, active)`**: `GROUPING(store_id) = 0` y `GROUPING(active) = 0` (ej. tienda `1`, activos `1` → `318`).
2. **Paso 2 — Subtotal jerárquico `(store_id)`**: `ROLLUP` colapsa `active` a `NULL`; `GROUPING(active)` cambia a `1` (tienda `1` → `326`).
3. **Paso 3 — Cruzado adicional de `CUBE`**: Además de `(a)`, `CUBE` calcula `(b)` colapsando `a` (`GROUPING(a) = 1`, `GROUPING(b) = 0`).
4. **Paso 4 — Total general `()`**: Todas las columnas agrupadas quedan colapsadas (`GROUPING = 1` en todas) sumando el conjunto completo (`599`).

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Subtotales jerárquicos de clientes por tienda y estado con `ROLLUP` y `GROUPING()`*
```sql
SELECT store_id, active,
       COUNT(*) AS clientes,
       GROUPING(store_id) AS grp_tienda,
       GROUPING(active) AS grp_estado
FROM customer
GROUP BY ROLLUP(store_id, active)
ORDER BY GROUPING(store_id) ASC, store_id ASC NULLS LAST,
         GROUPING(active) ASC, active ASC NULLS LAST;
```
- `expectedOutput`:
```text
store_id,active,clientes,grp_tienda,grp_estado
1,0,8,0,0
1,1,318,0,0
1,,326,0,1
2,0,7,0,0
2,1,266,0,0
2,,273,0,1
,,599,1,1
```

2. *Cubo completo `CUBE` de películas por `rating` (`G`, `R`) y `rental_rate` (`0.99`, `4.99`)*
```sql
SELECT rating, rental_rate,
       COUNT(*) AS peliculas,
       GROUPING(rating) AS grp_rating,
       GROUPING(rental_rate) AS grp_tarifa
FROM film
WHERE rating IN ('G', 'R') AND rental_rate IN (0.99, 4.99)
GROUP BY CUBE(rating, rental_rate)
ORDER BY GROUPING(rating) ASC, rating ASC NULLS LAST,
         GROUPING(rental_rate) ASC, rental_rate ASC NULLS LAST;
```
- `expectedOutput`:
```text
rating,rental_rate,peliculas,grp_rating,grp_tarifa
G,0.99,64,0,0
G,4.99,55,0,0
G,,119,0,1
R,0.99,70,0,0
R,4.99,65,0,0
R,,135,0,1
,0.99,134,1,0
,4.99,120,1,0
,,254,1,1
```

**Ejercicios prácticos**:

1. **`sql-u5-l5-ex1` — Subtotales por clasificación y tarifa con `ROLLUP`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Construir una jerarquía `ROLLUP(a, b)` con orden determinista `NULLS LAST`.
   - **Enunciado**: Para las películas de `film` con `rating IN ('G', 'PG')`, calcula `rating`, `rental_rate` y `COUNT(*) AS peliculas` usando `ROLLUP(rating, rental_rate)`. Ordena por `GROUPING(rating) ASC, rating ASC NULLS LAST, GROUPING(rental_rate) ASC, rental_rate ASC NULLS LAST`.
   - **initialCode**:
```sql
SELECT rating, rental_rate, COUNT(*) AS peliculas
FROM film
WHERE rating IN ('G', 'PG')
GROUP BY ____
ORDER BY GROUPING(rating) ASC, rating ASC NULLS LAST,
         GROUPING(rental_rate) ASC, rental_rate ASC NULLS LAST;
```
   - **expectedOutput**:
```text
rating,rental_rate,peliculas
G,0.99,64
G,2.99,59
G,4.99,55
G,,178
PG,0.99,62
PG,2.99,64
PG,4.99,68
PG,,194
,,372
```
   - **Validación**: `mustContain: ["ROLLUP(rating, rental_rate)", "NULLS LAST", "rating IN ('G', 'PG')"]`.
   - **hint**: Completa `GROUP BY` con `ROLLUP(rating, rental_rate)`.

2. **`sql-u5-l5-ex2` — Cubo de ingresos por empleado y mes con `CUBE`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Calcular todas las combinaciones de dos dimensiones usando `CUBE` sobre expresiones temporales UTC.
   - **Enunciado**: Considerando solo pagos de `payment` en los meses `1` y `2` UTC (`EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int IN (1, 2)`), agrupa con `CUBE(staff_id, EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int)` para obtener `staff_id`, `mes` y `SUM(amount) AS ingresos`. Ordena con `GROUPING(...)` y `NULLS LAST`.
   - **initialCode**:
```sql
SELECT staff_id,
       EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,
       SUM(amount) AS ingresos
FROM payment
WHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int IN (1, 2)
GROUP BY ____
ORDER BY GROUPING(staff_id) ASC, staff_id ASC NULLS LAST,
         GROUPING(EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int) ASC,
         mes ASC NULLS LAST;
```
   - **expectedOutput**:
```text
staff_id,mes,ingresos
1,1,1547.48
1,2,4880.28
1,,6427.76
2,1,1547.30
2,2,5284.69
2,,6831.99
,1,3094.78
,2,10164.97
,,13259.75
```
   - **Validación**: `mustContain: ["CUBE(staff_id,", "EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int", "SUM(amount) AS ingresos"]`.
   - **hint**: Usa `CUBE(staff_id, EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int)` en `GROUP BY`.

3. **`sql-u5-l5-ex3` — Distinguir `NULL` real de `NULL` de subtotal con `GROUPING()`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Usar `GROUPING(expr)` para diferenciar filas con dato real `NULL` (alquiler sin devolver) de filas de subtotal generadas por `ROLLUP`.
   - **Enunciado**: Para los registros de `rental` con `rental_id IN (1, 2, 11496, 11541)` (donde dos no tienen `return_date`), agrupa con `ROLLUP(staff_id, (return_date AT TIME ZONE 'UTC')::date)`. Proyecta `staff_id`, `(return_date AT TIME ZONE 'UTC')::date AS fecha_devolucion`, `COUNT(*) AS alquileres` y `GROUPING((return_date AT TIME ZONE 'UTC')::date) AS es_subtotal_fecha`. Ordena con `GROUPING(...)` y `NULLS LAST` para ver claramente primero los sin devolver (`0`) y luego el subtotal (`1`).
   - **initialCode**:
```sql
SELECT staff_id,
       (return_date AT TIME ZONE 'UTC')::date AS fecha_devolucion,
       COUNT(*) AS alquileres,
       ____ AS es_subtotal_fecha
FROM rental
WHERE rental_id IN (1, 2, 11496, 11541)
GROUP BY ROLLUP(staff_id, (return_date AT TIME ZONE 'UTC')::date)
ORDER BY GROUPING(staff_id) ASC, staff_id ASC NULLS LAST,
         GROUPING((return_date AT TIME ZONE 'UTC')::date) ASC,
         fecha_devolucion ASC NULLS LAST;
```
   - **expectedOutput**:
```text
staff_id,fecha_devolucion,alquileres,es_subtotal_fecha
1,2022-05-26,1,0
1,2022-05-28,1,0
1,,2,0
1,,4,1
,,4,1
```
   - **Validación**: `mustContain: ["GROUPING((return_date AT TIME ZONE 'UTC')::date)", "AS es_subtotal_fecha", "ROLLUP(staff_id,"]`.
   - **hint**: Completa el alias `es_subtotal_fecha` con `GROUPING((return_date AT TIME ZONE 'UTC')::date)`.

4. **`sql-u5-l5-ex4` — Conjuntos personalizados con `GROUPING SETS`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Declarar `GROUPING SETS` específicos junto con indicadores `GROUPING()` por dimensión.
   - **Enunciado**: En `film`, calcula en una sola consulta los totales por `rating`, los totales por `rental_rate` y el total general `()`, sin mezclar combinaciones `(rating, rental_rate)`, usando `GROUPING SETS ((rating), (rental_rate), ())`. Proyecta `rating`, `rental_rate`, `COUNT(*) AS peliculas`, `GROUPING(rating) AS grp_rating` y `GROUPING(rental_rate) AS grp_tarifa`, ordenados por `grp_rating ASC, rating ASC NULLS LAST, grp_tarifa ASC, rental_rate ASC NULLS LAST`.
   - **initialCode**:
```sql
SELECT rating, rental_rate,
       COUNT(*) AS peliculas,
       GROUPING(rating) AS grp_rating,
       GROUPING(rental_rate) AS grp_tarifa
FROM film
GROUP BY ____
ORDER BY grp_rating ASC, rating ASC NULLS LAST,
         grp_tarifa ASC, rental_rate ASC NULLS LAST;
```
   - **expectedOutput**:
```text
rating,rental_rate,peliculas,grp_rating,grp_tarifa
G,,178,0,1
NC-17,,210,0,1
PG,,194,0,1
PG-13,,223,0,1
R,,195,0,1
,0.99,341,1,0
,2.99,323,1,0
,4.99,336,1,0
,,1000,1,1
```
   - **Validación**: `mustContain: ["GROUPING SETS", "((rating), (rental_rate), ())", "GROUPING(rating)", "GROUPING(rental_rate)"]`.
   - **hint**: Escribe `GROUPING SETS ((rating), (rental_rate), ())` después de `GROUP BY`.

---

#### Examen de la Unidad 5: Agregaciones y analítica de grupos

- **Título**: Examen · Agregaciones y analítica de grupos
- **xpReward**: 70
- **Prerequisito**: Completar `U5-L01`..`U5-L05`

##### Parte 1 — Teoría

1. **`sql-u5-q1`** *(Tema: `COUNT(*)` vs `COUNT(col)`)*
   - **Enunciado**: En una tabla con 5 filas cuyos valores de `return_date` son `'2022-05-01'`, `NULL`, `'2022-05-02'`, `NULL` y `'2022-05-01'`, ¿qué devuelven respectivamente `COUNT(*)`, `COUNT(return_date)` y `COUNT(DISTINCT return_date)`?
   - **Opciones**:
     - `A`: `5`, `3`, `2`
     - `B`: `5`, `5`, `3`
     - `C`: `3`, `3`, `2`
     - `D`: `5`, `2`, `2`
   - **Respuesta correcta**: `A`
   - **Explicación**: `COUNT(*)` cuenta las 5 filas; `COUNT(col)` omite los 2 `NULL` (`3`); `COUNT(DISTINCT col)` cuenta los 2 valores únicos no nulos.

2. **`sql-u5-q2`** *(Tema: Orden lógico de ejecución)*
   - **Enunciado**: ¿En qué orden evalúa PostgreSQL las cláusulas de una consulta de resumen?
   - **Opciones**:
     - `A`: `SELECT` → `FROM` → `WHERE` → `GROUP BY` → `HAVING`
     - `B`: `FROM` → `GROUP BY` → `WHERE` → `HAVING` → `SELECT`
     - `C`: `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY`
     - `D`: `WHERE` → `FROM` → `HAVING` → `GROUP BY` → `SELECT`
   - **Respuesta correcta**: `C`
   - **Explicación**: Primero se leen las tablas (`FROM`), luego se filtran filas (`WHERE`), se agrupa (`GROUP BY`), se filtran grupos (`HAVING`), se proyecta (`SELECT`) y finalmente se ordena (`ORDER BY`).

3. **`sql-u5-q3`** *(Tema: `WHERE` vs `HAVING`)*
   - **Enunciado**: ¿Por qué falla la consulta `SELECT rating, COUNT(*) AS total FROM film GROUP BY rating HAVING total > 200;` en PostgreSQL?
   - **Opciones**:
     - `A`: Porque `HAVING` no admite el operador `>`.
     - `B`: Porque el alias `total` se define en `SELECT`, que se evalúa después de `HAVING`.
     - `C`: Porque falta `WHERE`.
     - `D`: Porque `COUNT(*)` no puede usarse en `HAVING`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Los alias declarados en la lista de `SELECT` aún no existen cuando se evalúa `HAVING`; debe escribirse `HAVING COUNT(*) > 200`.

4. **`sql-u5-q4`** *(Tema: Regla de columnas en `GROUP BY`)*
   - **Enunciado**: Si ejecutas `SELECT store_id, active, COUNT(*) FROM customer GROUP BY store_id;`, ¿qué ocurre?
   - **Opciones**:
     - `A`: PostgreSQL toma automáticamente el primer `active` de cada tienda.
     - `B`: Devuelve `NULL` en la columna `active`.
     - `C`: Devuelve una fila por cliente.
     - `D`: Error: `customer.active` debe aparecer en `GROUP BY` o dentro de una función agregada.
   - **Respuesta correcta**: `D`
   - **Explicación**: Toda columna no agregada del `SELECT` debe pertenecer al `GROUP BY` (o depender funcionalmente de una clave primaria allí incluida).

5. **`sql-u5-q5`** *(Tema: Trampa en agregación condicional)*
   - **Enunciado**: ¿Cuál de estas expresiones cuenta **correctamente** solo las películas con `length < 60`?
   - **Opciones**:
     - `A`: `COUNT(CASE WHEN length < 60 THEN 1 ELSE 0 END)`
     - `B`: `COUNT(*) FILTER (WHERE length < 60)`
     - `C`: `SUM(CASE WHEN length < 60 THEN 1 ELSE 1 END)`
     - `D`: `AVG(length < 60)`
   - **Respuesta correcta**: `B`
   - **Explicación**: `COUNT(*) FILTER (WHERE ...)` solo cuenta las filas donde el predicado es verdadero; `COUNT(CASE ... ELSE 0 END)` contaría también los ceros.

6. **`sql-u5-q6`** *(Tema: `ROLLUP`, `CUBE` y `GROUPING()`)*
   - **Enunciado**: Al usar `GROUP BY ROLLUP(staff_id, fecha_devolucion)`, ¿qué indica exactamente `GROUPING(fecha_devolucion) = 0` en una fila donde `fecha_devolucion` aparece vacía (`NULL`)?
   - **Opciones**:
     - `A`: Que esa fila es el total general de toda la tabla.
     - `B`: Que `ROLLUP` omitió la columna `fecha_devolucion` para generar un subtotal.
     - `C`: Que hubo un error de división por cero.
     - `D`: Que `fecha_devolucion` forma parte del grupo actual y su valor real en los datos es `NULL` (no un subtotal).
   - **Respuesta correcta**: `D`
   - **Explicación**: `GROUPING(col)` devuelve `0` cuando la columna participa activamente en la agrupación (por lo que un `NULL` visible proviene de los datos reales) y `1` cuando `ROLLUP`/`CUBE`/`GROUPING SETS` colapsaron esa columna en un subtotal.

##### Parte 2 — Práctica

1. **`sql-u5-p1` — Clasificaciones con volumen alto de películas de tarifa media/alta**
   - **Habilidad evaluada**: Integrar `WHERE`, `GROUP BY`, `HAVING` y `COUNT(*) FILTER (WHERE ...)` en una misma consulta.
   - **Enunciado**: Considerando solo películas de `film` con `rental_rate >= 2.99`, agrupa por `rating` y quédate con los grupos que tengan al menos `130` películas (`HAVING COUNT(*) >= 130`). Muestra `rating`, `COUNT(*) AS peliculas` y `COUNT(*) FILTER (WHERE length >= 150) AS largas`, ordenados por `rating ASC`.
   - **initialCode**:
```sql
SELECT rating,
       COUNT(*) AS peliculas,
       ____ AS largas
FROM film
WHERE ____
GROUP BY rating
HAVING ____
ORDER BY rating ASC;
```
   - **expectedOutput**:
```text
rating,peliculas,largas
NC-17,137,31
PG,132,33
PG-13,151,49
```
   - **Validación**: `mustContain: ["WHERE rental_rate >= 2.99", "GROUP BY rating", "HAVING COUNT(*) >= 130", "FILTER (WHERE length >= 150)"]`.
   - **hint**: Usa `COUNT(*) FILTER (WHERE length >= 150)` en el `SELECT`, `rental_rate >= 2.99` en `WHERE` y `COUNT(*) >= 130` en `HAVING`.

2. **`sql-u5-p2` — Clientes de mayor gasto histórico**
   - **Habilidad evaluada**: Agrupar `payment` por `customer_id`, filtrar con `HAVING SUM(amount)` y ordenar con desempate único.
   - **Enunciado**: Consulta `payment` agrupando por `customer_id` para obtener `customer_id`, `COUNT(*) AS pagos` y `SUM(amount) AS total_gastado` de los clientes cuyo gasto acumulado sea mayor o igual a `190`, ordenados por `total_gastado DESC, customer_id ASC`.
   - **initialCode**:
```sql
SELECT customer_id, COUNT(*) AS pagos, SUM(amount) AS total_gastado
FROM payment
GROUP BY ____
HAVING ____
ORDER BY ____;
```
   - **expectedOutput**:
```text
customer_id,pagos,total_gastado
526,45,221.55
148,46,216.54
144,42,195.58
137,39,194.61
178,39,194.61
```
   - **Validación**: `mustContain: ["GROUP BY customer_id", "HAVING SUM(amount) >= 190", "total_gastado DESC", "customer_id ASC"]`.
   - **hint**: Agrupa por `customer_id`, filtra `HAVING SUM(amount) >= 190` y ordena por `total_gastado DESC, customer_id ASC`.

3. **`sql-u5-p3` — Resumen de clientes por tienda y estado con `GROUPING SETS`**
   - **Habilidad evaluada**: Combinar `GROUPING SETS` con indicadores `GROUPING()` y ordenamiento determinista `NULLS LAST`.
   - **Enunciado**: Consulta `customer` usando `GROUPING SETS ((store_id), (active), ())` para proyectar `store_id`, `active`, `COUNT(*) AS clientes`, `GROUPING(store_id) AS grp_tienda` y `GROUPING(active) AS grp_estado`. Ordena por `grp_tienda ASC, store_id ASC NULLS LAST, grp_estado ASC, active ASC NULLS LAST`.
   - **initialCode**:
```sql
SELECT store_id, active,
       COUNT(*) AS clientes,
       ____ AS grp_tienda,
       ____ AS grp_estado
FROM customer
GROUP BY ____
ORDER BY grp_tienda ASC, store_id ASC NULLS LAST,
         grp_estado ASC, active ASC NULLS LAST;
```
   - **expectedOutput**:
```text
store_id,active,clientes,grp_tienda,grp_estado
1,,326,0,1
2,,273,0,1
,0,15,1,0
,1,584,1,0
,,599,1,1
```
   - **Validación**: `mustContain: ["GROUPING SETS ((store_id), (active), ())", "GROUPING(store_id)", "GROUPING(active)", "NULLS LAST"]`.
   - **hint**: Usa `GROUPING(store_id)`, `GROUPING(active)` y `GROUPING SETS ((store_id), (active), ())`.

---

### Unidad 6: Subconsultas, CTEs y conjuntos (`subconsultas-y-cte`)

#### Lección U6-L01: Subconsultas escalares e `IN` dinámico

- **Código**: `U6-L01`
- **Título**: Subconsultas escalares e `IN` dinámico
- **previousTitles**: `["Usar subconsultas para resolver preguntas", "Combinando Consultas", "Filtrar con una subconsulta en WHERE", "Subconsultas en la Cláusula WHERE", "Incluir un valor calculado con una subconsulta", "Subconsultas en la Cláusula SELECT", "Combinar filtros y subconsultas", "Misión: Reportes Complejos"]`
- **Duración estimada**: 20 min
- **xpReward**: 40
- **Prerequisito**: Examen de la Unidad 5

**Objetivo pedagógico y Contexto práctico**:
Anidar consultas dentro de `WHERE` y `SELECT` para comparar filas contra métricas dinámicas (máximos, mínimos, promedios) y filtrar pertenencia contra listas calculadas con `IN`. A diferencia de un número fijo escrito a mano, una subconsulta recalcula el umbral automáticamente cuando cambian los datos.

**Teoría detallada**:
Una **subconsulta** es una consulta `SELECT` encerrada entre paréntesis dentro de otra consulta. Según cuántas filas y columnas devuelva, se clasifica en:
- **Subconsulta escalar** (1 fila × 1 columna): puede usarse con operadores de comparación (`=`, `>`, `<`) en `WHERE` o como columna calculada en `SELECT`. Por ejemplo, `WHERE length = (SELECT MAX(length) FROM film)` conserva **todas** las películas que empatan en la duración máxima, algo que `ORDER BY length DESC LIMIT 1` no logra.
- **Subconsulta de columna / lista** (N filas × 1 columna): se combina con `IN` (`WHERE film_id IN (SELECT film_id FROM film_category ...)`).

La subconsulta interna **no correlacionada** se ejecuta de manera independiente y entrega su resultado a la consulta externa.

**Comparación / Errores comunes**:
- Usar `=` con una subconsulta que devuelve más de una fila produce el error en tiempo de ejecución `more than one row returned by a subquery used as an expression`. Usa `IN` para listas.
- Escribir `ORDER BY length DESC LIMIT 1` cuando el requisito pide «todas las películas más largas»: el `LIMIT 1` descarta los empates.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Evaluación interna (`SELECT MAX(length) FROM film`)**: Calcula el escalar `185`.
2. **Paso 2 — Sustitución lógica**: La condición externa pasa a ser `WHERE length = 185`.
3. **Paso 3 — Empates preservados**: Las 10 películas de `185` minutos pasan el filtro (recortadas luego con `LIMIT 5`).
4. **Paso 4 — Subconsulta `IN`**: Cuando la subconsulta interna devuelve múltiples IDs, `IN (...)` comprueba pertenencia contra todo el conjunto.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Conservar todos los empates del máximo con subconsulta escalar*
```sql
SELECT film_id, title, length
FROM film
WHERE length = (SELECT MAX(length) FROM film)
ORDER BY film_id ASC
LIMIT 5;
```
- `expectedOutput`:
```text
film_id,title,length
141,CHICAGO NORTH,185
182,CONTROL ANTHEM,185
212,DARN FORRESTER,185
349,GANGS PRIDE,185
426,HOME PITY,185
```

2. *Subconsultas anidadas con `IN` y `=` para filtrar documentales*
```sql
SELECT film_id, title, rental_rate
FROM film
WHERE film_id IN (
  SELECT film_id
  FROM film_category
  WHERE category_id = (SELECT category_id FROM category WHERE name = 'Documentary')
)
ORDER BY film_id ASC
LIMIT 4;
```
- `expectedOutput`:
```text
film_id,title,rental_rate
4,AFFAIR PREJUDICE,2.99
12,ALASKA PHANTOM,0.99
20,AMELIE HELLFIGHTERS,4.99
23,ANACONDA CONFESSIONS,0.99
```

**Ejercicios prácticos**:

1. **`sql-u6-l1-ex1` — Todas las películas de menor duración** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar una subconsulta escalar `MIN(...)` en `WHERE` para conservar empates.
   - **Enunciado**: Selecciona `film_id`, `title` y `length` de todas las películas cuya duración sea igual al mínimo global de `film`, ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, title, length
FROM film
WHERE length = (____)
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,length
15,ALIEN CENTER,46
469,IRON MOON,46
504,KWAI HOMEWARD,46
505,LABYRINTH LEAGUE,46
730,RIDGEMONT SUBMARINE,46
```
   - **Validación**: `mustContain: ["SELECT MIN(length) FROM film", "WHERE length ="]`.
   - **hint**: Escribe `SELECT MIN(length) FROM film` dentro de los paréntesis.

2. **`sql-u6-l1-ex2` — Películas por encima del costo promedio de reposición** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Comparar cada fila con un promedio dinámico mediante `> (SELECT AVG(...))`.
   - **Enunciado**: Lista `film_id`, `title` y `replacement_cost` de las 5 primeras películas cuyo `replacement_cost` sea estrictamente mayor que el promedio de toda la tabla `film`, ordenadas por `film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, title, replacement_cost
FROM film
WHERE replacement_cost > (____)
ORDER BY film_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
film_id,title,replacement_cost
1,ACADEMY DINOSAUR,20.99
4,AFFAIR PREJUDICE,26.99
5,AFRICAN EGG,22.99
7,AIRPLANE SIERRA,28.99
9,ALABAMA DEVIL,21.99
```
   - **Validación**: `mustContain: ["SELECT AVG(replacement_cost) FROM film", "LIMIT 5"]`.
   - **hint**: La subconsulta escalar es `SELECT AVG(replacement_cost) FROM film`.

3. **`sql-u6-l1-ex3` — Reparar operador `=` ante subconsulta de múltiples filas** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reemplazar `=` por `IN` cuando una subconsulta devuelve varias filas.
   - **Enunciado**: La consulta intenta contar cuántas películas únicas pertenecen a `'Action'` o `'Comedy'`, pero falla porque `category_id = (...)` recibe 2 filas (`1` y `5`). Cambia el operador para aceptar la lista devuelta.
   - **initialCode**:
```sql
-- Corrige el operador para admitir múltiples category_id
SELECT COUNT(DISTINCT film_id) AS peliculas_accion_comedia
FROM film_category
WHERE category_id = (
  SELECT category_id
  FROM category
  WHERE name IN ('Action', 'Comedy')
);
```
   - **expectedOutput**:
```text
peliculas_accion_comedia
280
```
   - **Validación**: `mustContain: ["category_id IN (", "COUNT(DISTINCT film_id)"]`.
   - **hint**: Cambia `category_id = (` por `category_id IN (`.

4. **`sql-u6-l1-ex4` — Desviación respecto al promedio global en `SELECT`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Incluir una subconsulta escalar directamente dentro de una expresión aritmética en `SELECT`.
   - **Enunciado**: Para las películas con `film_id <= 4` ordenadas por `film_id ASC`, muestra `film_id`, `length` y `diff_promedio`: la diferencia entre `length` y el promedio global redondeado a 2 decimales `(SELECT ROUND(AVG(length), 2) FROM film)`.
   - **initialCode**:
```sql
SELECT film_id, length,
       length - (____) AS diff_promedio
FROM film
WHERE film_id <= 4
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,length,diff_promedio
1,86,-29.27
2,48,-67.27
3,50,-65.27
4,117,1.73
```
   - **Validación**: `mustContain: ["SELECT ROUND(AVG(length), 2) FROM film", "AS diff_promedio"]`.
   - **hint**: Pon `SELECT ROUND(AVG(length), 2) FROM film` dentro del paréntesis tras `length -`.

---

#### Lección U6-L02: Subconsultas correlacionadas y `EXISTS`

- **Código**: `U6-L02`
- **Título**: Subconsultas correlacionadas y `EXISTS`
- **previousTitles**: `[]` *(lección nueva sobre correlación por fila y semi-joins seguros)*
- **Duración estimada**: 22 min
- **xpReward**: 45
- **Prerequisito**: `U6-L01`

**Objetivo pedagógico y Contexto práctico**:
Escribir subconsultas correlacionadas que dependen de cada fila externa (por ejemplo, comparar cada película contra el promedio de su propio `rating`) y dominar `EXISTS` / `NOT EXISTS` para comprobar presencia o ausencia sin caer en la trampa de `NOT IN` con valores `NULL`.

**Teoría detallada**:
En una **subconsulta correlacionada**, la consulta interna hace referencia a una columna de la tabla externa:
```sql
SELECT f.film_id, f.title, f.rating, f.length
FROM film f
WHERE f.length > (
  SELECT AVG(f2.length)
  FROM film f2
  WHERE f2.rating = f.rating
);
```
Aquí, `f2.rating = f.rating` calcula un promedio específico para la clasificación de la fila `f` actual.

El operador booleano `EXISTS (subconsulta)` devuelve `TRUE` tan pronto encuentra **al menos una fila** coincidente (haciendo cortocircuito), y `NOT EXISTS` devuelve `TRUE` cuando no hay ninguna coincidencia. A diferencia de `NOT IN`, `NOT EXISTS` es **completamente inmune a valores `NULL`**: si la subconsulta de un `NOT IN` contiene aunque sea un solo `NULL`, `x NOT IN (1, 2, NULL)` evalúa a `UNKNOWN` para todas las filas y devuelve 0 resultados.

**Comparación / Errores comunes**:
- Usar `NOT IN (SELECT ...)` sobre columnas que pueden tener `NULL` (como `film.original_language_id` o `rental.return_date`): silencia toda la consulta devolviendo 0 filas. Usa siempre `NOT EXISTS`.
- Olvidar usar alias distintos (`f` y `f2`) o escribir `f2.rating = f2.rating` en la subconsulta correlacionada: rompe la correlación y compara contra el promedio global.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Fila externa (`f.film_id = 4`, `rating = 'G'`, `length = 117`)**: Pasa `f.rating = 'G'` a la subconsulta interna.
2. **Paso 2 — Correlación interna**: `AVG(f2.length)` solo para `'G'` da `111.05`. Como `117 > 111.05`, la película `4` se conserva.
3. **Paso 3 — Cortocircuito con `EXISTS`**: Al evaluar `NOT EXISTS (SELECT 1 FROM inventory i WHERE i.film_id = f.film_id)`, el motor se detiene en la primera copia hallada.
4. **Paso 4 — Inmunidad a `NULL`**: `NOT EXISTS` evalúa coincidencia de filas, por lo que los `NULL` no contaminan el filtro.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Películas más largas que el promedio de su propia clasificación*
```sql
SELECT f.film_id, f.title, f.rating, f.length
FROM film f
WHERE f.length > (
  SELECT AVG(f2.length)
  FROM film f2
  WHERE f2.rating = f.rating
)
ORDER BY f.film_id ASC
LIMIT 5;
```
- `expectedOutput`:
```text
film_id,title,rating,length
4,AFFAIR PREJUDICE,G,117
5,AFRICAN EGG,G,130
6,AGENT TRUMAN,PG,169
11,ALAMO VIDEOTAPE,G,126
12,ALASKA PHANTOM,PG,136
```

2. *Anti-join seguro con `NOT EXISTS` para películas sin inventario*
```sql
SELECT f.film_id, f.title
FROM film f
WHERE NOT EXISTS (
  SELECT 1
  FROM inventory i
  WHERE i.film_id = f.film_id
)
ORDER BY f.film_id ASC
LIMIT 5;
```
- `expectedOutput`:
```text
film_id,title
14,ALICE FANTASIA
33,APOLLO TEEN
36,ARGONAUTS TOWN
38,ARK RIDGEMONT
41,ARSENIC INDEPENDENCE
```

**Ejercicios prácticos**:

1. **`sql-u6-l2-ex1` — Categorías con presencia de clasificación `'NC-17'`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `EXISTS` correlacionado para evitar filas duplicadas que produciría un `JOIN` sin `DISTINCT`.
   - **Enunciado**: Lista `c.category_id` y `c.name` de las primeras 5 categorías (ordenadas por `c.category_id ASC`) donde exista al menos una película con `rating = 'NC-17'`.
   - **initialCode**:
```sql
SELECT c.category_id, c.name
FROM category c
WHERE ____ (
  SELECT 1
  FROM film_category fc
  INNER JOIN film f ON fc.film_id = f.film_id
  WHERE fc.category_id = c.category_id
    AND f.rating = 'NC-17'
)
ORDER BY c.category_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
category_id,name
1,Action
2,Animation
3,Children
4,Classics
5,Comedy
```
   - **Validación**: `mustContain: ["EXISTS (", "fc.category_id = c.category_id", "f.rating = 'NC-17'"]`.
   - **hint**: Completa con `EXISTS`.

2. **`sql-u6-l2-ex2` — Página 2 de películas sin inventario usando `NOT EXISTS`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar `NOT EXISTS` con `LIMIT`/`OFFSET` determinista.
   - **Enunciado**: Obtén `f.film_id` y `f.title` de las películas sin copias en `inventory`, ordenadas por `f.film_id ASC`, saltando las 5 primeras (`OFFSET 5`) y mostrando las siguientes 5 (`LIMIT 5`).
   - **initialCode**:
```sql
SELECT f.film_id, f.title
FROM film f
WHERE ____ (
  SELECT 1 FROM inventory i WHERE ____
)
ORDER BY f.film_id ASC
LIMIT 5 OFFSET 5;
```
   - **expectedOutput**:
```text
film_id,title
87,BOONDOCK BALLROOM
108,BUTCH PANTHER
128,CATCH AMISTAD
144,CHINATOWN GLADIATOR
148,CHOCOLATE DUCK
```
   - **Validación**: `mustContain: ["NOT EXISTS", "i.film_id = f.film_id", "LIMIT 5 OFFSET 5"]`.
   - **hint**: Usa `NOT EXISTS` y dentro `i.film_id = f.film_id`.

3. **`sql-u6-l2-ex3` — Sustituir `NOT IN` riesgoso por `NOT EXISTS`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reemplazar `NOT IN` vulnerable a nulos por `NOT EXISTS` correlacionado.
   - **Enunciado**: Queremos listar las 5 primeras películas `'PG-13'` que no están en `inventory`. La consulta actual usa `NOT IN (SELECT original_language_id ...)` por error de diseño y devuelve 0 filas debido a los `NULL`. Reescribe el filtro usando `NOT EXISTS` contra `inventory`.
   - **initialCode**:
```sql
-- Reemplaza el NOT IN defectuoso por NOT EXISTS sobre inventory
SELECT f.film_id, f.title
FROM film f
WHERE f.rating = 'PG-13'
  AND f.film_id NOT IN (SELECT original_language_id FROM film)
ORDER BY f.film_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
film_id,title
33,APOLLO TEEN
36,ARGONAUTS TOWN
108,BUTCH PANTHER
325,FLOATS GARDEN
642,ORDER BETRAYED
```
   - **Validación**: `mustContain: ["NOT EXISTS", "FROM inventory", "f.rating = 'PG-13'"]`, `mustNotContain: ["NOT IN"]`.
   - **hint**: Usa `AND NOT EXISTS (SELECT 1 FROM inventory i WHERE i.film_id = f.film_id)`.

4. **`sql-u6-l2-ex4` — Subconsulta correlacionada acotada por ID** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Escribir desde cero una subconsulta correlacionada por `rating` combinada con filtro externo.
   - **Enunciado**: Selecciona `f.film_id`, `f.title`, `f.rating` y `f.length` de las películas con `f.film_id <= 12` cuya duración supere el promedio de duración de todas las películas con su mismo `rating`, ordenadas por `f.film_id ASC`.
   - **initialCode**:
```sql
SELECT f.film_id, f.title, f.rating, f.length
FROM film f
WHERE f.film_id <= 12
  AND f.length > (____)
ORDER BY f.film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,rating,length
4,AFFAIR PREJUDICE,G,117
5,AFRICAN EGG,G,130
6,AGENT TRUMAN,PG,169
11,ALAMO VIDEOTAPE,G,126
12,ALASKA PHANTOM,PG,136
```
   - **Validación**: `mustContain: ["AVG(", "f2.rating = f.rating", "f.film_id <= 12"]`.
   - **hint**: La subconsulta interna es `SELECT AVG(f2.length) FROM film f2 WHERE f2.rating = f.rating`.

---

#### Lección U6-L03: CTEs encadenadas y operaciones de conjuntos

- **Código**: `U6-L03`
- **Título**: CTEs encadenadas y operaciones de conjuntos
- **previousTitles**: `["Dividir una consulta en etapas con CTE"]`
- **Duración estimada**: 22 min
- **xpReward**: 45
- **Prerequisito**: `U6-L02`

**Objetivo pedagógico y Contexto práctico**:
Estructurar consultas complejas por etapas legibles usando Expresiones de Tabla Comunes (`WITH ... AS (...)`) encadenadas y combinar conjuntos completos de resultados mediante `UNION`, `UNION ALL`, `INTERSECT` y `EXCEPT`. En análisis reales, descomponer un reporte en pasos nombrados facilita auditar y mantener la lógica.

**Teoría detallada**:
Una **CTE** (*Common Table Expression*) se define al principio de la consulta con `WITH nombre AS (SELECT ...)` y actúa como una tabla temporal válida únicamente durante esa sentencia. Puedes encadenar varias CTEs separadas por comas:
```sql
WITH paso_1 AS (...),
     paso_2 AS (SELECT ... FROM paso_1 ...)
SELECT ... FROM paso_2;
```
Cada etapa posterior puede consultar a cualquiera de las anteriores, evitando subconsultas profundamente anidadas.

Por otra parte, los **operadores de conjuntos** combinan verticalmente las filas de dos consultas `SELECT` compatibles (mismo número de columnas y tipos compatibles en el mismo orden):
- `UNION`: une ambos resultados y **elimina duplicados**.
- `UNION ALL`: une ambos resultados **conservando duplicados** (más rápido cuando no necesitas deduplicar).
- `INTERSECT`: devuelve solo las filas presentes en **ambos** resultados.
- `EXCEPT`: devuelve las filas del primer conjunto que **no aparecen** en el segundo (por ejemplo, `SELECT film_id FROM film EXCEPT SELECT film_id FROM inventory`).

**Comparación / Errores comunes**:
- Intentar hacer `UNION` entre dos `SELECT` con distinto número de columnas o tipos incompatibles (texto vs entero).
- Poner `ORDER BY` en el primer `SELECT` de un `UNION`/`EXCEPT` sin paréntesis: en operadores de conjuntos, el `ORDER BY` y `LIMIT` finales van al término de toda la combinación y ordenan el conjunto completo.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — CTE `gasto_cliente`**: Resume los pagos por `customer_id` en una tabla temporal lógica.
2. **Paso 2 — CTE `promedio`**: Lee `gasto_cliente` y calcula el promedio único entre clientes.
3. **Paso 3 — Consulta principal**: Cruza `gasto_cliente` contra `promedio` para filtrar quiénes lo superan.
4. **Paso 4 — Operación `EXCEPT`**: Resta el conjunto de `film_id` en `inventory` del conjunto total de `film`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Dos CTEs encadenadas para clientes sobre el gasto promedio*
```sql
WITH gasto_cliente AS (
  SELECT customer_id, SUM(amount) AS total_gastado
  FROM payment
  GROUP BY customer_id
),
promedio AS (
  SELECT AVG(total_gastado) AS media
  FROM gasto_cliente
)
SELECT g.customer_id, g.total_gastado
FROM gasto_cliente g, promedio p
WHERE g.total_gastado > p.media
ORDER BY g.total_gastado DESC, g.customer_id ASC
LIMIT 5;
```
- `expectedOutput`:
```text
customer_id,total_gastado
526,221.55
148,216.54
144,195.58
137,194.61
178,194.61
```

2. *Diferencia de conjuntos con `EXCEPT`*
```sql
SELECT film_id FROM film
EXCEPT
SELECT film_id FROM inventory
ORDER BY film_id ASC
LIMIT 5;
```
- `expectedOutput`:
```text
film_id
14
33
36
38
41
```

**Ejercicios prácticos**:

1. **`sql-u6-l3-ex1` — CTE de películas épicas agrupada por clasificación** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Definir una CTE con `WITH` y resumirla en la consulta principal.
   - **Enunciado**: Define una CTE llamada `peliculas_largas` con `film_id` y `rating` de `film` donde `length >= 180`. Luego consulta esa CTE agrupando por `rating` para mostrar `rating` y `COUNT(*) AS cantidad`, ordenado por `rating ASC`.
   - **initialCode**:
```sql
WITH peliculas_largas AS (
  SELECT film_id, rating
  FROM film
  WHERE ____
)
SELECT rating, COUNT(*) AS cantidad
FROM ____
GROUP BY rating
ORDER BY rating ASC;
```
   - **expectedOutput**:
```text
rating,cantidad
G,10
NC-17,11
PG,4
PG-13,12
R,9
```
   - **Validación**: `mustContain: ["WITH peliculas_largas AS", "length >= 180", "FROM peliculas_largas"]`.
   - **hint**: Pon `length >= 180` dentro de la CTE y `FROM peliculas_largas` en el `SELECT` final.

2. **`sql-u6-l3-ex2` — Películas faltantes en inventario con `EXCEPT` paginado** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `EXCEPT` seguido de `ORDER BY` y `LIMIT`/`OFFSET` sobre el resultado combinado.
   - **Enunciado**: Usa `EXCEPT` entre los `film_id` de `film` y los `film_id` de `inventory`. Ordena por `film_id ASC`, salta las primeras 5 filas (`OFFSET 5`) y devuelve las siguientes 5 (`LIMIT 5`).
   - **initialCode**:
```sql
SELECT film_id FROM film
____
SELECT film_id FROM inventory
ORDER BY film_id ASC
LIMIT 5 OFFSET 5;
```
   - **expectedOutput**:
```text
film_id
87
108
128
144
148
```
   - **Validación**: `mustContain: ["EXCEPT", "ORDER BY film_id ASC", "LIMIT 5 OFFSET 5"]`.
   - **hint**: El operador entre ambas consultas es `EXCEPT`.

3. **`sql-u6-l3-ex3` — Reparar intersección de clientes frecuentes y de alto gasto** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un desajuste de columnas en un operador de conjuntos (`INTERSECT`) para que ambos `SELECT` tengan la misma firma.
   - **Enunciado**: Queremos los `customer_id` que cumplen **ambas** condiciones: tener al menos `42` alquileres en `rental` y haber gastado al menos `190` en `payment`. La consulta actual falla porque la segunda rama proyecta dos columnas en lugar de una. Corrígela para devolver solo `customer_id` ordenado ascendentemente.
   - **initialCode**:
```sql
-- Corrige las columnas para que INTERSECT sea válido
SELECT customer_id FROM rental GROUP BY customer_id HAVING COUNT(*) >= 42
INTERSECT
SELECT customer_id, SUM(amount) FROM payment GROUP BY customer_id HAVING SUM(amount) >= 190
ORDER BY customer_id ASC;
```
   - **expectedOutput**:
```text
customer_id
144
148
526
```
   - **Validación**: `mustContain: ["INTERSECT", "HAVING COUNT(*) >= 42", "HAVING SUM(amount) >= 190"]`.
   - **hint**: Elimina `, SUM(amount)` de la segunda lista `SELECT` para que ambas ramas proyecten únicamente `customer_id`.

4. **`sql-u6-l3-ex4` — Clientes élite con dos CTEs encadenadas** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Encadenar dos CTEs dependientes y cruzarlas con `CROSS JOIN`.
   - **Enunciado**: Crea una primera CTE `gasto` (`customer_id`, `SUM(amount) AS total_gastado` en `payment`) y una segunda CTE `umbral` (`AVG(total_gastado) * 1.8 AS meta` leyendo de `gasto`). En el `SELECT` final, devuelve `g.customer_id` y `g.total_gastado` cuando `g.total_gastado >= u.meta`, ordenados por `g.total_gastado DESC, g.customer_id ASC` (`LIMIT 5`).
   - **initialCode**:
```sql
WITH gasto AS (
  SELECT customer_id, SUM(amount) AS total_gastado
  FROM payment
  GROUP BY customer_id
),
umbral AS (
  SELECT ____ AS meta
  FROM gasto
)
SELECT g.customer_id, g.total_gastado
FROM gasto g
CROSS JOIN umbral u
WHERE ____
ORDER BY g.total_gastado DESC, g.customer_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
customer_id,total_gastado
526,221.55
148,216.54
```
   - **Validación**: `mustContain: ["AVG(total_gastado) * 1.8", "CROSS JOIN umbral", "g.total_gastado >= u.meta"]`.
   - **hint**: Calcula `AVG(total_gastado) * 1.8` en `umbral` y filtra `g.total_gastado >= u.meta`.

---

#### Lección U6-L04: CTEs recursivas (`WITH RECURSIVE`) para series, calendarios y conteo sin huecos

- **Código**: `U6-L04`
- **Título**: CTEs recursivas (`WITH RECURSIVE`) para series, calendarios y conteo sin huecos
- **previousTitles**: `[]` *(lección nueva sobre recursividad relacional y generación de series)*
- **Duración estimada**: 25 min
- **xpReward**: 45
- **Prerequisito**: `U6-L03`

**Objetivo pedagógico y Contexto práctico**:
Construir series numéricas y calendarios continuos mediante `WITH RECURSIVE`, y cruzarlos con `LEFT JOIN` sobre `rental` o `payment` (`AT TIME ZONE 'UTC'`) para reportar días, meses o tramos sin perder los periodos con actividad cero. En Pagila, `rental` carece de alquileres en los meses 1, 3 y 4 y en varios días intermedios de 2022; un `GROUP BY` directo omitiría esos huecos.

**Teoría detallada**:
Una CTE recursiva (`WITH RECURSIVE nombre AS (...)`) permite que una consulta se referencie a sí misma paso a paso y consta siempre de tres piezas obligatorias:
1. **Caso base (término no recursivo)**: genera la primera fila o semilla (por ejemplo, `SELECT 1 AS mes` o `SELECT DATE '2022-01-20' AS fecha`).
2. **Operador `UNION ALL`** (o `UNION` para evitar duplicados): separa el caso base del paso iterativo.
3. **Paso recursivo con cota de parada (`WHERE`)**: lee la propia CTE `nombre`, avanza el valor (`mes + 1` o `fecha + 1`) y detiene la recursión con `WHERE mes < 7` o `WHERE fecha < DATE '2022-01-25'`.

Una vez generada la serie completa, la combinas con `LEFT JOIN` contra la tabla transaccional (`rental`, `payment`, `film`) para conservar todas las fechas o niveles aunque no haya coincidencias:
- Usa `COUNT(r.rental_id)` (nunca `COUNT(*)`) y `COALESCE(SUM(p.amount), 0.00)` para que las filas sin coincidencia muestren `0` en lugar de `1` o `NULL`.
- Coloca cualquier filtro sobre la tabla derecha (como `AND p.customer_id = 2`) dentro de la cláusula `ON`, no en el `WHERE` exterior.
- En PostgreSQL, sumar un entero a un `date` (`fecha + 1`) conserva el tipo `date`, manteniendo compatibilidad exacta con el caso base sin requerir conversión extra.

**Comparación / Errores comunes**:
- Omitir la condición de parada `WHERE` en el paso recursivo: produce recursión infinita hasta agotar el tiempo límite del sandbox.
- Usar `COUNT(*)` sobre un `LEFT JOIN` de calendario: cuenta la fila del calendario incluso cuando no hubo alquileres, reportando `1` en los días vacíos en vez de `0`.
- Sumar `INTERVAL '1 day'` directamente a un `date` en el paso recursivo sin convertir (`::date`): `date + interval` devuelve `timestamp`, generando incompatibilidad de tipos con la semilla `date`.
- Filtrar la tabla derecha en el `WHERE` (`WHERE p.customer_id = 2`): descarta los `NULL` del `LEFT JOIN` y vuelve a eliminar los meses sin pagos.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Semilla (Iteración 0)**: `SELECT DATE '2022-01-20' AS fecha` produce la primera fila del calendario.
2. **Paso 2 — Expansión (`UNION ALL` + `WHERE`)**: Cada iteración genera `fecha + 1` hasta alcanzar `2022-01-25`, momento en que `WHERE fecha < DATE '2022-01-25'` detiene el ciclo.
3. **Paso 3 — `LEFT JOIN` con `payment`**: Los días `20`, `21` y `22` no encuentran filas en `payment` y quedan emparejados con `NULL`.
4. **Paso 4 — Agregación segura**: `COUNT(p.payment_id)` y `COALESCE(SUM(p.amount), 0.00)` convierten esos días vacíos en `0` y `0.00`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Serie mensual `1..7` sin huecos frente a `rental`*
```sql
WITH RECURSIVE meses AS (
  SELECT 1 AS mes
  UNION ALL
  SELECT mes + 1
  FROM meses
  WHERE mes < 7
)
SELECT m.mes, COUNT(r.rental_id) AS alquileres
FROM meses m
LEFT JOIN rental r
  ON EXTRACT(MONTH FROM r.rental_date AT TIME ZONE 'UTC')::int = m.mes
GROUP BY m.mes
ORDER BY m.mes ASC;
```
- `expectedOutput`:
```text
mes,alquileres
1,0
2,182
3,0
4,0
5,1156
6,2311
7,6739
```

2. *Calendario diario continuo en enero de 2022 (`payment` en UTC)*
```sql
WITH RECURSIVE dias AS (
  SELECT DATE '2022-01-20' AS fecha
  UNION ALL
  SELECT fecha + 1
  FROM dias
  WHERE fecha < DATE '2022-01-25'
)
SELECT d.fecha,
       COUNT(p.payment_id) AS pagos,
       COALESCE(SUM(p.amount), 0.00) AS ingresos
FROM dias d
LEFT JOIN payment p
  ON (p.payment_date AT TIME ZONE 'UTC')::date = d.fecha
GROUP BY d.fecha
ORDER BY d.fecha ASC;
```
- `expectedOutput`:
```text
fecha,pagos,ingresos
2022-01-20,0,0.00
2022-01-21,0,0.00
2022-01-22,0,0.00
2022-01-23,40,161.60
2022-01-24,82,366.18
2022-01-25,87,394.13
```

**Ejercicios prácticos**:

1. **`sql-u6-l4-ex1` — Escala completa de duraciones de alquiler (`1..7`)** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Generar una serie entera acotada con `WITH RECURSIVE` y cruzarla con `LEFT JOIN` sobre `film`.
   - **Enunciado**: Aunque ninguna película de `film` tiene `rental_duration` igual a `1` o `2`, genera una serie recursiva `duraciones` con `dias_alquiler` del `1` al `7` y úsala con `LEFT JOIN film f ON f.rental_duration = d.dias_alquiler` para mostrar `d.dias_alquiler` y `COUNT(f.film_id) AS peliculas`, ordenado por `d.dias_alquiler ASC`.
   - **initialCode**:
```sql
WITH RECURSIVE duraciones AS (
  SELECT 1 AS dias_alquiler
  UNION ALL
  SELECT ____
  FROM duraciones
  WHERE ____
)
SELECT d.dias_alquiler, COUNT(f.film_id) AS peliculas
FROM duraciones d
LEFT JOIN film f ON f.rental_duration = d.dias_alquiler
GROUP BY d.dias_alquiler
ORDER BY d.dias_alquiler ASC;
```
   - **expectedOutput**:
```text
dias_alquiler,peliculas
1,0
2,0
3,203
4,203
5,191
6,212
7,191
```
   - **Validación**: `mustContain: ["WITH RECURSIVE duraciones AS", "dias_alquiler + 1", "dias_alquiler < 7", "LEFT JOIN film"]`.
   - **hint**: Escribe `dias_alquiler + 1` en el `SELECT` recursivo y `dias_alquiler < 7` en el `WHERE`.

2. **`sql-u6-l4-ex2` — Calendario de mayo de 2022 sin días perdidos** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Construir una secuencia de fechas con `WITH RECURSIVE` y cruzarla contra `rental` en UTC.
   - **Enunciado**: Genera un calendario recursivo `dias` desde `DATE '2022-05-22'` hasta `DATE '2022-05-26'`. Únelo con `LEFT JOIN rental r ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha` para proyectar `d.fecha` y `COUNT(r.rental_id) AS alquileres`, ordenado por `d.fecha ASC`.
   - **initialCode**:
```sql
WITH RECURSIVE dias AS (
  SELECT DATE '2022-05-22' AS fecha
  UNION ALL
  SELECT fecha + 1
  FROM dias
  WHERE ____
)
SELECT d.fecha, COUNT(r.rental_id) AS alquileres
FROM dias d
LEFT JOIN rental r
  ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha
GROUP BY d.fecha
ORDER BY d.fecha ASC;
```
   - **expectedOutput**:
```text
fecha,alquileres
2022-05-22,0
2022-05-23,0
2022-05-24,16
2022-05-25,138
2022-05-26,168
```
   - **Validación**: `mustContain: ["WITH RECURSIVE dias AS", "fecha < DATE '2022-05-26'", "COUNT(r.rental_id)", "AT TIME ZONE 'UTC'"]`.
   - **hint**: La condición de parada es `fecha < DATE '2022-05-26'`.

3. **`sql-u6-l4-ex3` — Reparar `COUNT(*)` engañoso en calendario `LEFT JOIN`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir `COUNT(*)` por `COUNT(r.rental_id)` para que los días sin actividad reporten `0` en lugar de `1`.
   - **Enunciado**: La consulta intenta contar alquileres diarios entre el `2022-06-12` y el `2022-06-15`, pero reporta `1` en los días `12` y `13` (que tuvieron cero alquileres) porque usa `COUNT(*)`. Corrígela cambiando `COUNT(*)` por `COUNT(r.rental_id)`.
   - **initialCode**:
```sql
-- Corrige COUNT(*) para reflejar 0 en días sin alquileres
WITH RECURSIVE dias AS (
  SELECT DATE '2022-06-12' AS fecha
  UNION ALL
  SELECT fecha + 1
  FROM dias
  WHERE fecha < DATE '2022-06-15'
)
SELECT d.fecha, COUNT(*) AS alquileres
FROM dias d
LEFT JOIN rental r
  ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha
GROUP BY d.fecha
ORDER BY d.fecha ASC;
```
   - **expectedOutput**:
```text
fecha,alquileres
2022-06-12,0
2022-06-13,0
2022-06-14,30
2022-06-15,350
```
   - **Validación**: `mustContain: ["COUNT(r.rental_id) AS alquileres", "LEFT JOIN rental"]`, `mustNotContain: ["COUNT(*)"]`.
   - **hint**: Reemplaza `COUNT(*)` por `COUNT(r.rental_id)`.

4. **`sql-u6-l4-ex4` — Historial mensual completo del cliente 2 sin omitir julio** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `WITH RECURSIVE`, filtro en el `ON` de `LEFT JOIN` y `COALESCE(SUM(...), 0.00)`.
   - **Enunciado**: El cliente `customer_id = 2` no realizó ningún pago en julio (`mes = 7`). Genera la serie `meses` del `1` al `7` con `WITH RECURSIVE`, únelo mediante `LEFT JOIN payment p ON EXTRACT(MONTH FROM p.payment_date AT TIME ZONE 'UTC')::int = m.mes AND p.customer_id = 2` y proyecta `m.mes`, `COUNT(p.payment_id) AS pagos` y `COALESCE(SUM(p.amount), 0.00) AS total_pagado`, ordenado por `m.mes ASC`.
   - **initialCode**:
```sql
WITH RECURSIVE meses AS (
  SELECT 1 AS mes
  UNION ALL
  SELECT mes + 1
  FROM meses
  WHERE mes < 7
)
SELECT m.mes,
       COUNT(p.payment_id) AS pagos,
       ____ AS total_pagado
FROM meses m
LEFT JOIN payment p
  ON EXTRACT(MONTH FROM p.payment_date AT TIME ZONE 'UTC')::int = m.mes
 ____
GROUP BY m.mes
ORDER BY m.mes ASC;
```
   - **expectedOutput**:
```text
mes,pagos,total_pagado
1,3,13.97
2,1,6.99
3,7,29.93
4,4,23.96
5,6,28.94
6,6,24.94
7,0,0.00
```
   - **Validación**: `mustContain: ["COALESCE(SUM(p.amount), 0.00)", "AND p.customer_id = 2", "WITH RECURSIVE meses AS"]`.
   - **hint**: Usa `COALESCE(SUM(p.amount), 0.00)` en `SELECT` y agrega `AND p.customer_id = 2` dentro del `ON` del `LEFT JOIN`.

---

#### Examen de la Unidad 6: Subconsultas, CTEs y conjuntos

- **Título**: Examen · Subconsultas, CTEs y conjuntos
- **xpReward**: 75
- **Prerequisito**: Completar `U6-L01`..`U6-L04`

##### Parte 1 — Teoría

1. **`sql-u6-q1`** *(Tema: Subconsultas escalares vs de lista)*
   - **Enunciado**: ¿Qué error produce `SELECT title FROM film WHERE category_id = (SELECT category_id FROM category);` si la subconsulta devuelve 16 filas?
   - **Opciones**:
     - `A`: Error porque una expresión con `=` solo admite una subconsulta escalar (máximo una fila); para listas se requiere `IN`.
     - `B`: Toma automáticamente la primera fila.
     - `C`: Devuelve las 1 000 películas.
     - `D`: Convierte `=` en `UNION`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Los operadores escalares (`=`, `>`, `<`) fallan si la subconsulta retorna más de una fila.

2. **`sql-u6-q2`** *(Tema: Trampa de `NOT IN` con `NULL`)*
   - **Enunciado**: ¿Por qué `SELECT film_id FROM film WHERE film_id NOT IN (SELECT original_language_id FROM film);` devuelve 0 filas?
   - **Opciones**:
     - `A`: Porque `film_id` es clave primaria.
     - `B`: Porque `original_language_id` contiene `NULL`, haciendo que cada comparación `x <> NULL` evalúe a `UNKNOWN`.
     - `C`: Porque `NOT IN` no puede referenciar la misma tabla.
     - `D`: Porque falta `ORDER BY`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `x NOT IN (a, NULL)` equivale a `x <> a AND x <> NULL`, lo cual nunca es `TRUE`; por eso `NOT EXISTS` es la alternativa segura.

3. **`sql-u6-q3`** *(Tema: Subconsultas correlacionadas)*
   - **Enunciado**: ¿Qué caracteriza a una subconsulta **correlacionada** frente a una subconsulta independiente?
   - **Opciones**:
     - `A`: Solo puede usarse dentro de `FROM`.
     - `B`: Siempre requiere `UNION ALL`.
     - `C`: No puede usar funciones de agregación.
     - `D`: Referencia columnas de la consulta externa, por lo que su resultado depende de cada fila evaluada fuera.
   - **Respuesta correcta**: `D`
   - **Explicación**: La correlación enlaza una columna interna con una externa (por ejemplo, `f2.rating = f.rating`), recalculándose por grupo o fila exterior.

4. **`sql-u6-q4`** *(Tema: `UNION` vs `UNION ALL`)*
   - **Enunciado**: ¿Cuál es la diferencia entre `UNION` y `UNION ALL`?
   - **Opciones**:
     - `A`: `UNION` ordena alfabéticamente de forma obligatoria y `UNION ALL` no funciona con enteros.
     - `B`: `UNION ALL` une columnas horizontalmente como un `JOIN`.
     - `C`: `UNION` elimina filas duplicadas entre ambas consultas; `UNION ALL` conserva todas las filas sin deduplicar.
     - `D`: `UNION` solo admite 2 columnas.
   - **Respuesta correcta**: `C`
   - **Explicación**: `UNION` realiza deduplicación global; `UNION ALL` concatena directamente ambos conjuntos y evita el costo de deduplicar cuando ya sabes que son disjuntos o quieres conservar repeticiones.

5. **`sql-u6-q5`** *(Tema: Ciclo de vida de una CTE)*
   - **Enunciado**: ¿Cuánto tiempo existe la tabla definida por una cláusula `WITH resumen AS (...)`?
   - **Opciones**:
     - `A`: Se guarda permanentemente en el esquema `public`.
     - `B`: Permanece durante toda la sesión del usuario.
     - `C`: Solo durante la ejecución de esa única sentencia SQL.
     - `D`: Se crea un archivo temporal en disco para otras consultas.
   - **Respuesta correcta**: `C`
   - **Explicación**: Una CTE tiene alcance estrictamente local a la sentencia en la que se declara.

6. **`sql-u6-q6`** *(Tema: `WITH RECURSIVE` y conteo sin huecos)*
   - **Enunciado**: Al cruzar un calendario generado con `WITH RECURSIVE` contra `rental` mediante `LEFT JOIN`, ¿qué combinación preserva correctamente los días con cero alquileres?
   - **Opciones**:
     - `A`: Incluir una cota `WHERE fecha < fin` en el paso recursivo, contar con `COUNT(r.rental_id)` y mantener cualquier filtro sobre `r` en la cláusula `ON`.
     - `B`: Usar `COUNT(*)` y filtrar `r.staff_id = 1` en el `WHERE` exterior.
     - `C`: Omitir la cláusula `WHERE` del paso recursivo para que se detenga solo al llegar a `NULL`.
     - `D`: Sustituir `LEFT JOIN` por `INNER JOIN` para acelerar el conteo.
   - **Respuesta correcta**: `A`
   - **Explicación**: La cota `WHERE` evita bucles infinitos, `COUNT(r.rental_id)` ignora los `NULL` del `LEFT JOIN` devolviendo `0` en días vacíos, y filtrar en `ON` evita descartar las filas sin coincidencia.

##### Parte 2 — Práctica

1. **`sql-u6-p1` — Películas sin inventario que superan la media de su clasificación**
   - **Habilidad evaluada**: Combinar una CTE agregada (`GROUP BY rating`) con `NOT EXISTS` sobre `inventory`.
   - **Enunciado**: Define una CTE `promedio_rating` con `rating` y `AVG(length) AS avg_len` de `film`. Únela con `film f` para encontrar las 5 primeras películas (`f.film_id`, `f.title`, `f.length`) cuya duración supere `pr.avg_len` y además **no** existan en `inventory` (`NOT EXISTS`), ordenadas por `f.film_id ASC`.
   - **initialCode**:
```sql
WITH promedio_rating AS (
  SELECT rating, AVG(length) AS avg_len
  FROM film
  GROUP BY rating
)
SELECT f.film_id, f.title, f.length
FROM film f
INNER JOIN promedio_rating pr ON f.rating = pr.rating
WHERE f.length > pr.avg_len
  AND ____
ORDER BY f.film_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
film_id,title,length
33,APOLLO TEEN,153
36,ARGONAUTS TOWN,127
41,ARSENIC INDEPENDENCE,137
128,CATCH AMISTAD,183
148,CHOCOLATE DUCK,132
```
   - **Validación**: `mustContain: ["WITH promedio_rating AS", "NOT EXISTS", "FROM inventory", "LIMIT 5"]`.
   - **hint**: Completa con `NOT EXISTS (SELECT 1 FROM inventory i WHERE i.film_id = f.film_id)`.

2. **`sql-u6-p2` — Unión sin duplicados de clientes destacados**
   - **Habilidad evaluada**: Combinar conjuntos con `UNION` sobre agregaciones independientes de `rental` y `payment`.
   - **Enunciado**: Obtén los `customer_id` únicos que tienen al menos `40` alquileres en `rental` **o** un gasto total mayor o igual a `190` en `payment`, usando `UNION`. Ordena el conjunto combinado por `customer_id ASC` y limita a 6 filas.
   - **initialCode**:
```sql
SELECT customer_id FROM rental GROUP BY customer_id HAVING COUNT(*) >= 40
____
SELECT customer_id FROM payment GROUP BY customer_id HAVING SUM(amount) >= 190
ORDER BY customer_id ASC
LIMIT 6;
```
   - **expectedOutput**:
```text
customer_id
75
137
144
148
178
197
```
   - **Validación**: `mustContain: ["UNION", "HAVING COUNT(*) >= 40", "HAVING SUM(amount) >= 190"]`, `mustNotContain: ["UNION ALL"]`.
   - **hint**: Usa `UNION` (sin `ALL`) para eliminar los clientes que aparecen en ambas listas.

3. **`sql-u6-p3` — Conteo diario sin huecos en julio de 2022 con `WITH RECURSIVE`**
   - **Habilidad evaluada**: Generar un rango de fechas recursivo y cruzarlo con `LEFT JOIN` sobre `rental` en UTC.
   - **Enunciado**: Genera un calendario recursivo `dias` del `DATE '2022-07-24'` al `DATE '2022-07-28'`. Crúzalo con `LEFT JOIN rental r ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha` para proyectar `d.fecha` y `COUNT(r.rental_id) AS alquileres`, ordenado por `d.fecha ASC`.
   - **initialCode**:
```sql
WITH RECURSIVE dias AS (
  SELECT DATE '2022-07-24' AS fecha
  UNION ALL
  SELECT ____
  FROM dias
  WHERE ____
)
SELECT d.fecha, ____ AS alquileres
FROM dias d
LEFT JOIN rental r
  ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha
GROUP BY d.fecha
ORDER BY d.fecha ASC;
```
   - **expectedOutput**:
```text
fecha,alquileres
2022-07-24,0
2022-07-25,0
2022-07-26,64
2022-07-27,641
2022-07-28,626
```
   - **Validación**: `mustContain: ["WITH RECURSIVE dias AS", "fecha + 1", "fecha < DATE '2022-07-28'", "COUNT(r.rental_id)"]`.
   - **hint**: Usa `fecha + 1`, `fecha < DATE '2022-07-28'` y `COUNT(r.rental_id)`.


---

### Unidad 7: Analítica de ventana y arquitectura SQL (`sql-analitico-y-arquitectura`)

#### Lección U7-L01: Funciones de ventana: `OVER ()` y `PARTITION BY`

- **Código**: `U7-L01`
- **Título**: Funciones de ventana: `OVER ()` y `PARTITION BY`
- **previousTitles**: `[]` *(lección nueva sobre analítica de ventana sin colapsar filas)*
- **Duración estimada**: 22 min
- **xpReward**: 45
- **Prerequisito**: Examen de la Unidad 6

**Objetivo pedagógico y Contexto práctico**:
Calcular totales, promedios y participaciones porcentuales junto a cada fila individual sin perder el detalle con `GROUP BY`, utilizando `OVER ()` y `OVER (PARTITION BY ...)`. En analítica de pagos y catálogo, comparar una película contra el promedio de su clasificación o calcular qué porcentaje representa cada pago sobre el gasto total de un cliente exige mantener todas las filas visibles.

**Teoría detallada**:
Mientras `GROUP BY` **colapsa** todas las filas de un grupo en una sola fila resumen, una **función de ventana** (*window function*) calcula un agregado sobre un conjunto de filas relacionadas y devuelve **una fila por cada registro original**.

La sintaxis mínima es `funcion(...) OVER ([PARTITION BY col] [ORDER BY ...])`:
- `OVER ()` (ventana vacía): toma todas las filas que pasaron la cláusula `WHERE` como un único marco global.
- `OVER (PARTITION BY rating)`: divide las filas en particiones por `rating` y reinicia el cálculo dentro de cada partición.

Dos reglas esenciales del orden lógico de ejecución:
1. Las funciones de ventana se evalúan **después** de `WHERE` y `GROUP BY`, pero **antes** de `ORDER BY` y `LIMIT`. Por eso, si quieres calcular el promedio global sobre las 1 000 películas de `film` y luego mostrar solo `film_id <= 4`, debes calcular la ventana dentro de una CTE y filtrar `film_id <= 4` en la consulta exterior.
2. Nunca puedes colocar una función de ventana dentro de `WHERE` o `HAVING`; para filtrar por el resultado de una ventana debes envolverla en una CTE o subconsulta.

**Comparación / Errores comunes**:
- Filtrar `WHERE film_id <= 4` en el mismo `SELECT` que usa `AVG(length) OVER ()` esperando el promedio de las 1 000 películas: `WHERE` recorta primero a 4 filas y la ventana promedia solo esas 4. Usa una CTE si necesitas la población completa.
- Escribir `WHERE SUM(amount) OVER (...) > 10`: falla con `window functions are not allowed in WHERE`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — CTE sin recortar**: Las 1 000 filas de `film` entran intactas a la ventana.
2. **Paso 2 — Partición (`PARTITION BY rating`)**: `PG` (`112.01`), `G` (`111.05`) y `NC-17` (`113.23`) calculan su media sin colapsar filas.
3. **Paso 3 — Anotación por fila**: Cada película recibe su `media_rating` al lado de su propio `length`.
4. **Paso 4 — Filtro exterior (`WHERE film_id <= 5`)**: Conserva las 5 primeras filas ya enriquecidas con el promedio real de todo el catálogo.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Desviación de cada película frente al promedio global de las 1 000 películas*
```sql
WITH calc AS (
  SELECT film_id, title, length,
         ROUND(length - AVG(length) OVER (), 2) AS diff_global
  FROM film
)
SELECT film_id, title, length, diff_global
FROM calc
WHERE film_id <= 4
ORDER BY film_id ASC;
```
- `expectedOutput`:
```text
film_id,title,length,diff_global
1,ACADEMY DINOSAUR,86,-29.27
2,ACE GOLDFINGER,48,-67.27
3,ADAPTATION HOLES,50,-65.27
4,AFFAIR PREJUDICE,117,1.73
```

2. *Promedio por `rating` adjunto a cada fila mediante `PARTITION BY`*
```sql
WITH calc AS (
  SELECT film_id, rating, length,
         ROUND(AVG(length) OVER (PARTITION BY rating), 2) AS media_rating
  FROM film
)
SELECT film_id, rating, length, media_rating
FROM calc
WHERE film_id <= 5
ORDER BY film_id ASC;
```
- `expectedOutput`:
```text
film_id,rating,length,media_rating
1,PG,86,112.01
2,G,48,111.05
3,NC-17,50,113.23
4,G,117,111.05
5,G,130,111.05
```

**Ejercicios prácticos**:

1. **`sql-u7-l1-ex1` — Total de muestra junto a cada pago con `OVER ()`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Aplicar `SUM(amount) OVER ()` sobre un subconjunto filtrado manteniendo todas sus filas.
   - **Enunciado**: Para los pagos de `payment` con `payment_id <= 16053` ordenados por `payment_id ASC`, muestra `payment_id`, `amount` y la suma total de esos 4 pagos como `total_muestra` usando `OVER ()`.
   - **initialCode**:
```sql
SELECT payment_id, amount,
       SUM(amount) OVER (____) AS total_muestra
FROM payment
WHERE payment_id <= 16053
ORDER BY payment_id ASC;
```
   - **expectedOutput**:
```text
payment_id,amount,total_muestra
16050,1.99,10.96
16051,0.99,10.96
16052,6.99,10.96
16053,0.99,10.96
```
   - **Validación**: `mustContain: ["SUM(amount) OVER ()", "AS total_muestra", "payment_id <= 16053"]`.
   - **hint**: Deja los paréntesis de `OVER ()` vacíos para abarcar las 4 filas filtradas.

2. **`sql-u7-l1-ex2` — Máximo dentro de la partición** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Particionar una función de ventana con `PARTITION BY rating`.
   - **Enunciado**: Para las películas con `film_id <= 5` ordenadas por `film_id ASC`, muestra `film_id`, `rating`, `length` y `max_rating`: la duración máxima dentro de su propio `rating` (calculada sobre las 5 filas filtradas por `WHERE`).
   - **initialCode**:
```sql
SELECT film_id, rating, length,
       MAX(length) OVER (____) AS max_rating
FROM film
WHERE film_id <= 5
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,rating,length,max_rating
1,PG,86,86
2,G,48,130
3,NC-17,50,50
4,G,117,130
5,G,130,130
```
   - **Validación**: `mustContain: ["MAX(length) OVER (PARTITION BY rating)", "AS max_rating"]`.
   - **hint**: Escribe `PARTITION BY rating` dentro de `OVER (...)`.

3. **`sql-u7-l1-ex3` — Reparar filtro ilegal sobre función de ventana usando CTE** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Mover un filtro sobre una ventana desde `WHERE` hacia una consulta exterior tras una CTE.
   - **Enunciado**: La consulta intenta mostrar películas (`film_id <= 10`) cuya `length` supere el promedio de su `rating` en todo el catálogo, pero falla al poner `AVG(...) OVER (...)` dentro de `WHERE`. Envuélvelo en una CTE llamada `con_media` y filtra en el `SELECT` exterior (`ORDER BY film_id ASC`).
   - **initialCode**:
```sql
-- Corrige moviendo la función de ventana a una CTE
SELECT film_id, rating, length
FROM film
WHERE film_id <= 10
  AND length > AVG(length) OVER (PARTITION BY rating)
ORDER BY film_id ASC;
```
   - **expectedOutput**:
```text
film_id,rating,length
4,G,117
5,G,130
6,PG,169
```
   - **Validación**: `mustContain: ["WITH ", "OVER (PARTITION BY rating)", "WHERE film_id <= 10"]`.
   - **hint**: Calcula `AVG(length) OVER (PARTITION BY rating) AS media_rating` dentro de la CTE sobre `film` completo y luego filtra `WHERE film_id <= 10 AND length > media_rating`.

4. **`sql-u7-l1-ex4` — Participación porcentual de cada pago del cliente 1** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar aritmética `numeric`, `ROUND(..., 2)` y `SUM(...) OVER (PARTITION BY ...)`.
   - **Enunciado**: Para los primeros 5 pagos del cliente `customer_id = 1` ordenados cronológicamente por `payment_date ASC, payment_id ASC`, muestra `payment_id`, `amount` y el porcentaje que representa cada pago sobre el gasto total del cliente (`pct_cliente`), redondeado a 2 decimales.
   - **initialCode**:
```sql
SELECT payment_id, amount,
       ROUND(amount * 100.0 / ____, 2) AS pct_cliente
FROM payment
WHERE customer_id = 1
ORDER BY payment_date ASC, payment_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
payment_id,amount,pct_cliente
29000,4.99,4.20
28999,4.99,4.20
18501,3.99,3.36
22680,4.99,4.20
22690,5.99,5.05
```
   - **Validación**: `mustContain: ["SUM(amount) OVER (PARTITION BY customer_id)", "ROUND(", "AS pct_cliente"]`.
   - **hint**: El denominador de la división es `SUM(amount) OVER (PARTITION BY customer_id)`.

---

#### Lección U7-L02: Ranking determinista: `ROW_NUMBER`, `RANK`, `DENSE_RANK`

- **Código**: `U7-L02`
- **Título**: Ranking determinista: `ROW_NUMBER`, `RANK`, `DENSE_RANK`
- **previousTitles**: `["Numerar las filas de cada grupo", "Construir un ranking por equipo"]`
- **Duración estimada**: 22 min
- **xpReward**: 50
- **Prerequisito**: `U7-L01`

**Objetivo pedagógico y Contexto práctico**:
Generar numeraciones y rankings por grupo con `ROW_NUMBER()`, `RANK()` y `DENSE_RANK()`, comprendiendo cómo trata cada una los empates y aplicando desempates únicos (`film_id ASC`) para resolver consultas Top-N por categoría o clasificación.

**Teoría detallada**:
PostgreSQL ofrece tres funciones de ranking de ventana que reciben el orden dentro de `OVER ([PARTITION BY ...] ORDER BY ...)`:
- `ROW_NUMBER()`: asigna un entero estrictamente único y consecutivo (`1, 2, 3, 4...`), incluso cuando hay empates. Para que el resultado sea reproducible en caso de empate, **siempre** incluye la clave primaria como último criterio de `ORDER BY` dentro de la ventana (`ORDER BY length DESC, film_id ASC`).
- `RANK()`: asigna el **mismo** número a las filas empatadas y **deja huecos** en la secuencia (`1, 1, 1, 1, 1, 6, 6...`).
- `DENSE_RANK()`: asigna el **mismo** número a los empates, pero **sin dejar huecos** (`1, 1, 1, 1, 1, 2, 2...`).

Para obtener el **Top-N por grupo** (por ejemplo, las 2 películas más caras de cada `rating`), la receta estándar es:
1. Calcular `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY metric DESC, film_id ASC) AS puesto` dentro de una CTE.
2. Filtrar `WHERE puesto <= N` en la consulta exterior.

**Comparación / Errores comunes**:
- Usar `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC)` sin `film_id ASC`: si dos películas empatan en `185` minutos, el motor puede devolver cualquiera de ellas en `puesto = 1`.
- Usar `LIMIT 2` cuando te piden «las 2 mejores de **cada** clasificación»: `LIMIT 2` recorta toda la tabla a 2 filas totales, no a 2 por partición.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Empate de 5 filas (`length = 46`)**: Las 5 películas reciben posición inicial `1`.
2. **Paso 2 — Siguiente valor (`length = 47`, fila 6)**: `ROW_NUMBER` sigue en `6`; `RANK` salta al `6` (dejando hueco 2..5); `DENSE_RANK` avanza al `2` sin huecos.
3. **Paso 3 — Reinicio por partición (`PARTITION BY rating`)**: Cada `rating` arranca su propio `puesto = 1`.
4. **Paso 4 — Corte Top-N exterior**: `WHERE puesto <= 2` selecciona exactamente 2 filas por cada clasificación.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Comparativa `ROW_NUMBER`, `RANK` y `DENSE_RANK` ante empates reales*
```sql
SELECT film_id, length,
       ROW_NUMBER() OVER (ORDER BY length ASC, film_id ASC) AS rn,
       RANK() OVER (ORDER BY length ASC) AS rk,
       DENSE_RANK() OVER (ORDER BY length ASC) AS drk
FROM film
WHERE length <= 47
ORDER BY length ASC, film_id ASC
LIMIT 7;
```
- `expectedOutput`:
```text
film_id,length,rn,rk,drk
15,46,1,1,1
469,46,2,1,1
504,46,3,1,1
505,46,4,1,1
730,46,5,1,1
237,47,6,6,2
247,47,7,6,2
```

2. *Película más larga por cada clasificación (`Top-1 por grupo`)*
```sql
WITH ranking AS (
  SELECT rating, film_id, title, length,
         ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC) AS puesto
  FROM film
)
SELECT rating, film_id, title, length
FROM ranking
WHERE puesto = 1
ORDER BY rating ASC;
```
- `expectedOutput`:
```text
rating,film_id,title,length
G,182,CONTROL ANTHEM,185
NC-17,198,CRYSTAL BREAKING,184
PG,991,WORST BANGER,185
PG-13,141,CHICAGO NORTH,185
R,426,HOME PITY,185
```

**Ejercicios prácticos**:

1. **`sql-u7-l2-ex1` — Top 5 global numerado determinísticamente** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Numerar filas con `ROW_NUMBER()` y desempate explícito por `film_id ASC`.
   - **Enunciado**: Numera las 5 películas más largas de `film` mostrando `film_id`, `title`, `length` y `ROW_NUMBER() OVER (ORDER BY length DESC, film_id ASC) AS fila`, ordenadas por `fila ASC` (`LIMIT 5`).
   - **initialCode**:
```sql
SELECT film_id, title, length,
       ____ OVER (ORDER BY length DESC, film_id ASC) AS fila
FROM film
ORDER BY fila ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
film_id,title,length,fila
141,CHICAGO NORTH,185,1
182,CONTROL ANTHEM,185,2
212,DARN FORRESTER,185,3
349,GANGS PRIDE,185,4
426,HOME PITY,185,5
```
   - **Validación**: `mustContain: ["ROW_NUMBER() OVER (ORDER BY length DESC, film_id ASC)", "AS fila"]`.
   - **hint**: Escribe `ROW_NUMBER()` antes de `OVER`.

2. **`sql-u7-l2-ex2` — Comparar `RANK` y `DENSE_RANK` en duraciones cortas** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Observar cómo `RANK` salta posiciones y `DENSE_RANK` permanece continuo.
   - **Enunciado**: Para las películas con `length BETWEEN 46 AND 47`, muestra `film_id`, `length`, `RANK() OVER (ORDER BY length ASC) AS rango` y `DENSE_RANK() OVER (ORDER BY length ASC) AS rango_denso`, ordenadas por `length ASC, film_id ASC` (`LIMIT 8`).
   - **initialCode**:
```sql
SELECT film_id, length,
       ____ AS rango,
       ____ AS rango_denso
FROM film
WHERE length BETWEEN 46 AND 47
ORDER BY length ASC, film_id ASC
LIMIT 8;
```
   - **expectedOutput**:
```text
film_id,length,rango,rango_denso
15,46,1,1
469,46,1,1
504,46,1,1
505,46,1,1
730,46,1,1
237,47,6,2
247,47,6,2
393,47,6,2
```
   - **Validación**: `mustContain: ["RANK() OVER (ORDER BY length ASC)", "DENSE_RANK() OVER (ORDER BY length ASC)"]`.
   - **hint**: Usa `RANK() OVER (ORDER BY length ASC)` y `DENSE_RANK() OVER (ORDER BY length ASC)`.

3. **`sql-u7-l2-ex3` — Agregar desempate único en ranking particionado** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Hacer determinista un ranking Top-1 por `rating` añadiendo `film_id ASC` en `OVER`.
   - **Enunciado**: La consulta busca la película más corta de cada `rating`, pero `ORDER BY length ASC` dentro de `ROW_NUMBER()` no desempata cuando varias duran `46` minutos. Agrega `, film_id ASC` dentro de la ventana y ordena la salida por `rating ASC`.
   - **initialCode**:
```sql
-- Agrega desempate por film_id ASC en la ventana para estabilizar el Top-1
WITH top_corto AS (
  SELECT rating, film_id, title, length,
         ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length ASC) AS puesto
  FROM film
)
SELECT rating, film_id, title, length
FROM top_corto
WHERE puesto = 1
ORDER BY rating ASC;
```
   - **expectedOutput**:
```text
rating,film_id,title,length
G,237,DIVORCE SHINING,47
NC-17,15,ALIEN CENTER,46
PG,469,IRON MOON,46
PG-13,504,KWAI HOMEWARD,46
R,384,GROSSE WONDERFUL,49
```
   - **Validación**: `mustContain: ["PARTITION BY rating ORDER BY length ASC, film_id ASC", "WHERE puesto = 1"]`.
   - **hint**: Cambia el `ORDER BY` de la ventana a `ORDER BY length ASC, film_id ASC`.

4. **`sql-u7-l2-ex4` — Top-2 por costo de reposición en `G` y `PG`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Implementar el patrón completo CTE + `ROW_NUMBER() OVER (PARTITION BY ...)` + `WHERE puesto <= 2`.
   - **Enunciado**: De las películas con `rating IN ('G', 'PG')`, obtén las 2 con mayor `replacement_cost` (desempatando por `film_id ASC`) dentro de cada `rating`. Muestra `rating`, `puesto`, `film_id`, `title` y `replacement_cost`, ordenados por `rating ASC, puesto ASC`.
   - **initialCode**:
```sql
WITH ranked AS (
  SELECT rating, film_id, title, replacement_cost,
         ____ AS puesto
  FROM film
  WHERE rating IN ('G', 'PG')
)
SELECT rating, puesto, film_id, title, replacement_cost
FROM ranked
WHERE ____
ORDER BY rating ASC, puesto ASC;
```
   - **expectedOutput**:
```text
rating,puesto,film_id,title,replacement_cost
G,1,52,BALLROOM MOCKINGBIRD,29.99
G,2,85,BONNIE HOLOCAUST,29.99
PG,1,290,EVERYONE CRAFT,29.99
PG,2,374,GRAFFITI LOVE,29.99
```
   - **Validación**: `mustContain: ["ROW_NUMBER() OVER (PARTITION BY rating ORDER BY replacement_cost DESC, film_id ASC)", "puesto <= 2"]`.
   - **hint**: Calcula `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY replacement_cost DESC, film_id ASC)` y filtra `puesto <= 2`.

---

#### Lección U7-L03: `LAG`, `LEAD`, acumulados y arquitectura SQL

- **Código**: `U7-L03`
- **Título**: `LAG`, `LEAD`, acumulados y arquitectura SQL
- **previousTitles**: `["Calcular un acumulado por partición"]`
- **Duración estimada**: 25 min
- **xpReward**: 50
- **Prerequisito**: `U7-L02`

**Objetivo pedagógico y Contexto práctico**:
Comparar cada fila contra su predecesora o sucesora con `LAG` y `LEAD`, calcular acumulados corridos con `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, y consolidar los pilares de arquitectura de bases relacionales (DDL, DML, índices B-Tree, normalización y transacciones ACID) comprendiendo la frontera entre consultas de solo lectura y operaciones de escritura.

**Teoría detallada**:

##### 1. Navegación entre filas (`LAG` / `LEAD`) y acumulados corridos
En series temporales (como los cobros de `payment` por mes o por cliente) necesitas comparar una fila contra la anterior o sumar de forma progresiva:
- `LAG(expr)` accede al valor de la **fila anterior** según el `ORDER BY` de la ventana (devuelve `NULL` en la primera fila).
- `LEAD(expr)` accede al valor de la **fila siguiente** (devuelve `NULL` en la última fila).
- **Acumulados corridos**: `SUM(expr) OVER (ORDER BY ... ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`. Especificar explícitamente `ROWS BETWEEN ...` garantiza suma fila a fila, evitando que el marco por defecto (`RANGE`) sume de golpe todas las filas empatadas en el criterio de orden.

##### 2. Arquitectura SQL: DDL, DML, índices, normalización y transacciones ACID
> **Nota importante sobre el sandbox**: El entorno interactivo de CodeNexus se conecta con el usuario `codenexus_reader`, que tiene privilegios estrictamente de **solo lectura** (`SELECT` y `WITH ... SELECT`). Por seguridad de la instancia compartida de Pagila, las sentencias DDL y DML no se ejecutan en el editor; se estudian aquí a nivel conceptual y se evalúan en la parte teórica del Examen 7.

- **DDL (*Data Definition Language*)**: Define la estructura y las reglas de integridad del esquema con `CREATE TABLE`, `ALTER TABLE` y `DROP TABLE`. Las restricciones clave garantizan calidad de datos desde el motor: `PRIMARY KEY` (identidad única no nula), `FOREIGN KEY` (integridad referencial entre tablas, como `film.language_id` → `language.language_id`), `NOT NULL`, `UNIQUE` y `CHECK`.
- **DML (*Data Manipulation Language*)**: Modifica datos mediante `INSERT INTO ... VALUES ...`, `UPDATE ... SET ... WHERE ...` y `DELETE FROM ... WHERE ...` (siempre protegiendo `UPDATE` y `DELETE` con un `WHERE` preciso).
- **Índices B-Tree**: Estructuras de árbol balanceado (como `idx_actor_last_name` o `idx_title` en Pagila) que aceleran búsquedas por igualdad, rangos y prefijos `LIKE 'AL%'` evitando escaneos secuenciales completos, a cambio de un ligero costo extra en escrituras e espacio.
- **Normalización (1FN, 2FN, 3FN)**:
  - **1FN**: valores atómicos en cada celda, sin listas repetidas en una columna.
  - **2FN**: todo atributo no clave depende de la clave primaria completa (sin dependencias parciales en claves compuestas).
  - **3FN**: sin dependencias transitivas entre columnas no clave (por ejemplo, el nombre del país vive en `country`, no repetido en `address`).
- **Transacciones ACID**: Agrupan varias sentencias con `BEGIN; ... COMMIT;` (o `ROLLBACK;` ante fallo) garantizando **Atomicidad** (todo o nada), **Consistencia** (respeta restricciones), **Aislamiento** (operaciones concurrentes no se corrompen) y **Durabilidad** (lo confirmado sobrevive a reinicios).

**Comparación / Errores comunes**:
- Omitir `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` en acumulados cuando hay empates en el `ORDER BY` de la ventana: `RANGE` (el defecto de SQL) agrupa todos los empates en el mismo valor acumulado en lugar de ir sumando fila por fila.
- Olvidar que `LAG` devuelve `NULL` en la primera fila de cada partición (por tanto, `amount - LAG(amount)` también es `NULL` en esa primera fila salvo que pases un tercer argumento por defecto o uses `COALESCE`).
- Ejecutar `UPDATE` o `DELETE` sin `WHERE` en producción: modifica o borra todas las filas de la tabla.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Ventana ordenada del cliente 1**: Los pagos se ordenan cronológicamente (`29000` → `28999` → `18501`...).
2. **Paso 2 — `LAG(amount)`**: En la fila `29000` (primera) devuelve `NULL`; en la fila `28999` mira hacia atrás y lee `4.99` (variación `0.00`).
3. **Paso 3 — Marco `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`**: En cada mes de 2022 acumula progresivamente `3094.78` → `13259.75` → `24673.61`...
4. **Paso 4 — Frontera solo lectura vs ACID**: El sandbox valida `SELECT`/`WITH` con `codenexus_reader`, mientras que `BEGIN/COMMIT` protege escrituras DDL/DML en bases productivas.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Variación entre pagos consecutivos de `customer_id = 1` con `LAG`*
```sql
SELECT payment_id, amount,
       LAG(amount) OVER (ORDER BY payment_date ASC, payment_id ASC) AS pago_anterior,
       amount - LAG(amount) OVER (ORDER BY payment_date ASC, payment_id ASC) AS variacion
FROM payment
WHERE customer_id = 1
ORDER BY payment_date ASC, payment_id ASC
LIMIT 5;
```
- `expectedOutput`:
```text
payment_id,amount,pago_anterior,variacion
29000,4.99,,
28999,4.99,4.99,0.00
18501,3.99,4.99,-1.00
22680,4.99,3.99,1.00
22690,5.99,4.99,1.00
```

2. *Ingresos mensuales y acumulado corrido de 2022*
```sql
WITH mensual AS (
  SELECT EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,
         SUM(amount) AS ingresos
  FROM payment
  GROUP BY EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int
)
SELECT mes, ingresos,
       SUM(ingresos) OVER (
         ORDER BY mes ASC
         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS acumulado
FROM mensual
ORDER BY mes ASC;
```
- `expectedOutput`:
```text
mes,ingresos,acumulado
1,3094.78,3094.78
2,10164.97,13259.75
3,11413.86,24673.61
4,10759.52,35433.13
5,11347.28,46780.41
6,10923.45,57703.86
7,9712.65,67416.51
```

**Ejercicios prácticos**:

1. **`sql-u7-l3-ex1` — Mirar el pago inmediatamente anterior con `LAG`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `LAG(amount)` con orden cronológico determinista.
   - **Enunciado**: Para los primeros 4 pagos del cliente `customer_id = 1` ordenados por `payment_date ASC, payment_id ASC`, muestra `payment_id`, `amount` y el monto del pago anterior bajo el alias `pago_anterior`.
   - **initialCode**:
```sql
SELECT payment_id, amount,
       ____ OVER (ORDER BY payment_date ASC, payment_id ASC) AS pago_anterior
FROM payment
WHERE customer_id = 1
ORDER BY payment_date ASC, payment_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
payment_id,amount,pago_anterior
29000,4.99,
28999,4.99,4.99
18501,3.99,4.99
22680,4.99,3.99
```
   - **Validación**: `mustContain: ["LAG(amount)", "OVER (ORDER BY payment_date ASC, payment_id ASC)", "AS pago_anterior"]`.
   - **hint**: Escribe `LAG(amount)` antes de `OVER`.

2. **`sql-u7-l3-ex2` — Anticipar el pago siguiente con `LEAD`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Consultar la fila posterior de la ventana mediante `LEAD`.
   - **Enunciado**: Para los primeros 4 pagos del cliente `customer_id = 2` ordenados por `payment_date ASC, payment_id ASC`, proyecta `payment_id`, `amount` y `LEAD(amount) OVER (ORDER BY payment_date ASC, payment_id ASC) AS siguiente_pago`.
   - **initialCode**:
```sql
SELECT payment_id, amount,
       ____ AS siguiente_pago
FROM payment
WHERE customer_id = 2
ORDER BY payment_date ASC, payment_id ASC
LIMIT 4;
```
   - **expectedOutput**:
```text
payment_id,amount,siguiente_pago
29012,5.99,4.99
22701,4.99,2.99
29018,2.99,6.99
29016,6.99,4.99
```
   - **Validación**: `mustContain: ["LEAD(amount)", "OVER (ORDER BY payment_date ASC, payment_id ASC)", "customer_id = 2"]`.
   - **hint**: Completa con `LEAD(amount) OVER (ORDER BY payment_date ASC, payment_id ASC)`.

3. **`sql-u7-l3-ex3` — Acumulado progresivo de pagos del cliente 1** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Declarar explícitamente el marco `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` en una suma acumulada.
   - **Enunciado**: La consulta calcula el acumulado de los primeros 5 pagos de `customer_id = 1`, pero falta especificar el marco `ROWS` dentro de `OVER (...)` para asegurar acumulación estricta fila por fila. Completa la cláusula de marco explícita.
   - **initialCode**:
```sql
SELECT payment_id, amount,
       SUM(amount) OVER (
         ORDER BY payment_date ASC, payment_id ASC
         ____
       ) AS acumulado
FROM payment
WHERE customer_id = 1
ORDER BY payment_date ASC, payment_id ASC
LIMIT 5;
```
   - **expectedOutput**:
```text
payment_id,amount,acumulado
29000,4.99,4.99
28999,4.99,9.98
18501,3.99,13.97
22680,4.99,18.96
22690,5.99,24.95
```
   - **Validación**: `mustContain: ["ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW", "AS acumulado"]`.
   - **hint**: Añade `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` dentro de `OVER (...)`.

4. **`sql-u7-l3-ex4` — Tablero mensual integrado con CTE, `LAG` y acumulado** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar CTE mensual en UTC con `LAG` y `SUM(...) OVER` con marco `ROWS`.
   - **Enunciado**: A partir de una CTE `mensual` que sume `amount` por mes UTC en `payment`, muestra `mes`, `ingresos`, `mes_anterior` (usando `LAG(ingresos)`) y `acumulado` (usando `SUM(ingresos) OVER (ORDER BY mes ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`), ordenado por `mes ASC`.
   - **initialCode**:
```sql
WITH mensual AS (
  SELECT EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,
         SUM(amount) AS ingresos
  FROM payment
  GROUP BY EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int
)
SELECT mes, ingresos,
       ____ AS mes_anterior,
       ____ AS acumulado
FROM mensual
ORDER BY mes ASC;
```
   - **expectedOutput**:
```text
mes,ingresos,mes_anterior,acumulado
1,3094.78,,3094.78
2,10164.97,3094.78,13259.75
3,11413.86,10164.97,24673.61
4,10759.52,11413.86,35433.13
5,11347.28,10759.52,46780.41
6,10923.45,11347.28,57703.86
7,9712.65,10923.45,67416.51
```
   - **Validación**: `mustContain: ["LAG(ingresos) OVER (ORDER BY mes ASC)", "ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW", "FROM mensual"]`.
   - **hint**: Usa `LAG(ingresos) OVER (ORDER BY mes ASC)` y `SUM(ingresos) OVER (ORDER BY mes ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`.

---

#### Lección U7-L04: Ventanas avanzadas (`NTILE`, `FIRST_VALUE`, `LAST_VALUE`), Vistas y diagnóstico `EXPLAIN`

- **Código**: `U7-L04`
- **Título**: Ventanas avanzadas (`NTILE`, `FIRST_VALUE`, `LAST_VALUE`), Vistas y diagnóstico `EXPLAIN`
- **previousTitles**: `[]` *(lección nueva sobre cuantiles, marcos de ventana, vistas y `EXPLAIN`)*
- **Duración estimada**: 26 min
- **xpReward**: 50
- **Prerequisito**: `U7-L03`

**Objetivo pedagógico y Contexto práctico**:
Segmentar conjuntos ordenados en cubetas con `NTILE(n)`, extraer extremos de partición con `FIRST_VALUE` y `LAST_VALUE` controlando el marco completo de ventana (`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`), y comprender la arquitectura de vistas (`VIEW` vs `MATERIALIZED VIEW`) junto con la lectura de planes `EXPLAIN (COSTS OFF)` para diagnosticar rendimiento sobre índices reales de Pagila.

**Teoría detallada**:

##### 1. Segmentación por cuantiles (`NTILE`) y extremos de ventana (`FIRST_VALUE` / `LAST_VALUE`)
- **`NTILE(n) OVER (ORDER BY ...)`**: reparte las filas ordenadas en `n` grupos o cuantiles lo más equilibrados posible (por ejemplo, `NTILE(4)` para cuartiles o `NTILE(3)` para terciles). Si el número de filas no es múltiplo de `n`, los primeros grupos reciben una fila adicional; por ello, el criterio `ORDER BY` debe incluir siempre un desempate único (`film_id`, `customer_id`).
- **`FIRST_VALUE(expr) OVER (...)`**: devuelve el valor de `expr` en la primera fila del marco actual de la ventana.
- **`LAST_VALUE(expr) OVER (...)` y la trampa del marco por defecto**: cuando una ventana incluye `ORDER BY` sin cláusula de marco explícita, el estándar SQL y PostgreSQL aplican por defecto **`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`**, lo que detiene la ventana en la fila actual (y sus empates) en vez de llegar al final de la partición. Como resultado, `LAST_VALUE` devuelve casi siempre la propia fila actual salvo que declares explícitamente:
  ```sql
  ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
  ```

##### 2. Vistas (`VIEW` vs `MATERIALIZED VIEW`) y diagnóstico `EXPLAIN (COSTS OFF)` *(sección teórica)*
> **Nota técnica sobre el sandbox**: El usuario `codenexus_reader` posee privilegios estrictamente de solo lectura (`SELECT` y `WITH ... SELECT`), por lo que `CREATE VIEW`, `CREATE MATERIALIZED VIEW` y `REFRESH` no se ejecutan en el editor. Asimismo, en la fase de worker del sandbox se evaluará habilitar el prefijo `EXPLAIN (COSTS OFF)` para consultas de solo lectura; entretanto, dado que el validador actual acepta únicamente `SELECT` y `WITH ... SELECT`, ambos bloques se estudian en profundidad teórica y se evalúan conceptualmente en el Examen de la Unidad 7.

- **Vista estándar (`CREATE VIEW`)**: guarda una consulta `SELECT` con nombre (en Pagila existen `customer_list`, `film_list` y `sales_by_film_category`). No duplica filas en disco y siempre devuelve datos actualizados al consultarla, ejecutando la consulta subyacente cada vez.
- **Vista materializada (`CREATE MATERIALIZED VIEW`)**: almacena físicamente el resultado en disco (en Pagila existe `rental_by_category` junto a su índice único `rental_category`). Acelera reportes costosos, pero sus datos quedan congelados hasta ejecutar `REFRESH MATERIALIZED VIEW nombre;` (o `CONCURRENTLY` si posee índice único).
- **Lectura de planes con `EXPLAIN (COSTS OFF) SELECT ...`**: muestra la estrategia elegida por el planificador sin mostrar estimaciones numéricas de costo:
  - `Seq Scan on film`: recorre toda la tabla secuencialmente (óptimo en tablas pequeñas o filtros amplios).
  - `Index Scan` / `Index Only Scan`: aprovecha un índice B-Tree existente en Pagila —como `idx_title` en `film(title)`, `idx_actor_last_name` en `actor(last_name)`, `idx_store_id_film_id` en `inventory(store_id, film_id)` o `film_pkey` en `film(film_id)`— para ir directo a las filas buscadas.

**Comparación / Errores comunes**:
- Usar `LAST_VALUE(title) OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC)` sin `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`: el marco por defecto termina en `CURRENT ROW`, haciendo que cada película sea «su propia última película».
- Usar `NTILE(4)` sin desempate único en `ORDER BY`: filas con igual duración o tarifa pueden caer en cuartiles distintos entre ejecuciones.
- Esperar que una `MATERIALIZED VIEW` refleje inserciones recientes sin ejecutar `REFRESH MATERIALIZED VIEW`.
- Crear un índice esperando que acelere `WHERE title LIKE '%GOLD%'`: un comodín inicial `%` impide usar el índice B-Tree `idx_title` y obliga a un `Seq Scan`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Reparto `NTILE(4)`**: Sobre 8 películas `'G'` ordenadas por duración, asigna cuartiles `1, 1, 2, 2, 3, 3, 4, 4` de forma determinista.
2. **Paso 2 — Trampa por defecto en `LAST_VALUE`**: Sin marco explícito, la ventana solo ve desde el inicio hasta la fila actual (`CURRENT ROW`), devolviendo un valor incorrecto para el extremo final.
3. **Paso 3 — Marco completo `UNBOUNDED FOLLOWING`**: Al fijar `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`, todas las filas de la partición ven la última fila real (`ACE GOLDFINGER` en `'G'`).
4. **Paso 4 — Vistas y plan `EXPLAIN (COSTS OFF)`**: Una `VIEW` recalcula en vivo, una `MATERIALIZED VIEW` cachea y requiere `REFRESH`, y `EXPLAIN` revela si `WHERE last_name = 'DAVIS'` usa `Index Scan using idx_actor_last_name` o `Seq Scan`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Segmentación en cuartiles con `NTILE(4)` sobre películas `'G'` (`film_id <= 40`)*
```sql
SELECT film_id, title, length,
       NTILE(4) OVER (ORDER BY length ASC, film_id ASC) AS cuartil
FROM film
WHERE rating = 'G' AND film_id <= 40
ORDER BY length ASC, film_id ASC;
```
- `expectedOutput`:
```text
film_id,title,length,cuartil
2,ACE GOLDFINGER,48,1
25,ANGELS LIFE,74,1
22,AMISTAD MIDSUMMER,85,2
26,ANNIE IDENTITY,86,2
39,ARMAGEDDON LOST,99,3
4,AFFAIR PREJUDICE,117,3
11,ALAMO VIDEOTAPE,126,4
5,AFRICAN EGG,130,4
```

2. *`FIRST_VALUE` y `LAST_VALUE` con marco explícito hasta `UNBOUNDED FOLLOWING`*
```sql
SELECT rating, film_id, title, length,
       FIRST_VALUE(title) OVER (
         PARTITION BY rating
         ORDER BY length DESC, film_id ASC
       ) AS mas_larga,
       LAST_VALUE(title) OVER (
         PARTITION BY rating
         ORDER BY length DESC, film_id ASC
         ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
       ) AS mas_corta
FROM film
WHERE rating IN ('G', 'R') AND film_id <= 20
ORDER BY rating ASC, length DESC, film_id ASC;
```
- `expectedOutput`:
```text
rating,film_id,title,length,mas_larga,mas_corta
G,5,AFRICAN EGG,130,AFRICAN EGG,ACE GOLDFINGER
G,11,ALAMO VIDEOTAPE,126,AFRICAN EGG,ACE GOLDFINGER
G,4,AFFAIR PREJUDICE,117,AFRICAN EGG,ACE GOLDFINGER
G,2,ACE GOLDFINGER,48,AFRICAN EGG,ACE GOLDFINGER
R,17,ALONE TRIP,82,ALONE TRIP,AIRPORT POLLOCK
R,20,AMELIE HELLFIGHTERS,79,ALONE TRIP,AIRPORT POLLOCK
R,8,AIRPORT POLLOCK,54,ALONE TRIP,AIRPORT POLLOCK
```

**Ejercicios prácticos**:

1. **`sql-u7-l4-ex1` — Cuartiles deterministas con `NTILE(4)` en `'NC-17'`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Dividir una muestra ordenada en 4 cubetas equilibradas usando `NTILE(4)` con desempate único.
   - **Enunciado**: Clasifica en 4 cuartiles (`cuartil`) las películas de `film` con `rating = 'NC-17'` y `film_id <= 35` usando `NTILE(4) OVER (ORDER BY length ASC, film_id ASC)`. Muestra `film_id`, `title`, `length` y `cuartil`, ordenados por `length ASC, film_id ASC`.
   - **initialCode**:
```sql
SELECT film_id, title, length,
       ____ OVER (ORDER BY length ASC, film_id ASC) AS cuartil
FROM film
WHERE rating = 'NC-17' AND film_id <= 35
ORDER BY length ASC, film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,length,cuartil
15,ALIEN CENTER,46,1
3,ADAPTATION HOLES,50,1
34,ARABIA DOGMA,62,1
10,ALADDIN CALENDAR,63,2
31,APACHE DIVINE,92,2
14,ALICE FANTASIA,94,3
29,ANTITRUST TOMATOES,168,3
27,ANONYMOUS HUMAN,179,4
16,ALLEY EVOLUTION,180,4
```
   - **Validación**: `mustContain: ["NTILE(4)", "OVER (ORDER BY length ASC, film_id ASC)", "AS cuartil"]`.
   - **hint**: Completa con `NTILE(4)` antes de `OVER`.

2. **`sql-u7-l4-ex2` — Película más económica de cada `rating` con `FIRST_VALUE`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `FIRST_VALUE` particionado por categoría para proyectar el título de menor tarifa junto a cada fila.
   - **Enunciado**: Para las películas con `film_id <= 10`, proyecta `rating`, `film_id`, `title`, `rental_rate` y `FIRST_VALUE(title) OVER (PARTITION BY rating ORDER BY rental_rate ASC, film_id ASC) AS mas_economica`. Ordena la salida por `rating ASC, rental_rate ASC, film_id ASC`.
   - **initialCode**:
```sql
SELECT rating, film_id, title, rental_rate,
       ____ AS mas_economica
FROM film
WHERE film_id <= 10
ORDER BY rating ASC, rental_rate ASC, film_id ASC;
```
   - **expectedOutput**:
```text
rating,film_id,title,rental_rate,mas_economica
G,4,AFFAIR PREJUDICE,2.99,AFFAIR PREJUDICE
G,5,AFRICAN EGG,2.99,AFFAIR PREJUDICE
G,2,ACE GOLDFINGER,4.99,AFFAIR PREJUDICE
NC-17,3,ADAPTATION HOLES,2.99,ADAPTATION HOLES
NC-17,10,ALADDIN CALENDAR,4.99,ADAPTATION HOLES
PG,1,ACADEMY DINOSAUR,0.99,ACADEMY DINOSAUR
PG,6,AGENT TRUMAN,2.99,ACADEMY DINOSAUR
PG-13,9,ALABAMA DEVIL,2.99,ALABAMA DEVIL
PG-13,7,AIRPLANE SIERRA,4.99,ALABAMA DEVIL
R,8,AIRPORT POLLOCK,4.99,AIRPORT POLLOCK
```
   - **Validación**: `mustContain: ["FIRST_VALUE(title)", "PARTITION BY rating", "ORDER BY rental_rate ASC, film_id ASC", "AS mas_economica"]`.
   - **hint**: Escribe `FIRST_VALUE(title) OVER (PARTITION BY rating ORDER BY rental_rate ASC, film_id ASC)`.

3. **`sql-u7-l4-ex3` — Corregir la trampa de `LAST_VALUE` con marco completo** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Resolver el truncamiento por defecto de `LAST_VALUE` agregando `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`.
   - **Enunciado**: La consulta busca mostrar en todas las filas el título más largo (`AGENT TRUMAN`) dentro de las películas `'PG'` con `film_id <= 25`, pero al faltar el marco completo devuelve el título de cada fila actual. Añade la cláusula `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` dentro de `OVER (...)`.
   - **initialCode**:
```sql
-- Agrega el marco completo para que LAST_VALUE alcance la última fila
SELECT film_id, title, length,
       LAST_VALUE(title) OVER (
         ORDER BY length ASC, film_id ASC
         ____
       ) AS titulo_mas_largo
FROM film
WHERE rating = 'PG' AND film_id <= 25
ORDER BY length ASC, film_id ASC;
```
   - **expectedOutput**:
```text
film_id,title,length,titulo_mas_largo
1,ACADEMY DINOSAUR,86,AGENT TRUMAN
19,AMADEUS HOLY,113,AGENT TRUMAN
12,ALASKA PHANTOM,136,AGENT TRUMAN
13,ALI FOREVER,150,AGENT TRUMAN
6,AGENT TRUMAN,169,AGENT TRUMAN
```
   - **Validación**: `mustContain: ["LAST_VALUE(title)", "ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING", "AS titulo_mas_largo"]`.
   - **hint**: Añade `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` debajo de `ORDER BY length ASC, film_id ASC`.

4. **`sql-u7-l4-ex4` — Cuartiles de gasto y líder de clientes con CTE, `NTILE` y `FIRST_VALUE`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar una CTE agregada sobre `payment` con `NTILE(4)` y `FIRST_VALUE`.
   - **Enunciado**: En una CTE `gasto_clientes`, suma `amount` como `total_gastado` para los clientes con `customer_id <= 8` en `payment`. En la consulta principal proyecta `customer_id`, `total_gastado`, `NTILE(4) OVER (ORDER BY total_gastado DESC, customer_id ASC) AS cuartil` y `FIRST_VALUE(total_gastado) OVER (ORDER BY total_gastado DESC, customer_id ASC) AS mayor_gasto`, ordenados por `total_gastado DESC, customer_id ASC`.
   - **initialCode**:
```sql
WITH gasto_clientes AS (
  SELECT customer_id, SUM(amount) AS total_gastado
  FROM payment
  WHERE customer_id <= 8
  GROUP BY customer_id
)
SELECT customer_id, total_gastado,
       ____ AS cuartil,
       ____ AS mayor_gasto
FROM gasto_clientes
ORDER BY total_gastado DESC, customer_id ASC;
```
   - **expectedOutput**:
```text
customer_id,total_gastado,cuartil,mayor_gasto
7,151.67,1,151.67
5,144.62,1,151.67
3,135.74,2,151.67
2,128.73,2,151.67
1,118.68,3,151.67
6,93.72,3,151.67
8,92.76,4,151.67
4,81.78,4,151.67
```
   - **Validación**: `mustContain: ["NTILE(4) OVER (ORDER BY total_gastado DESC, customer_id ASC)", "FIRST_VALUE(total_gastado) OVER (ORDER BY total_gastado DESC, customer_id ASC)", "FROM gasto_clientes"]`.
   - **hint**: Usa `NTILE(4) OVER (ORDER BY total_gastado DESC, customer_id ASC)` para `cuartil` y `FIRST_VALUE(total_gastado) OVER (ORDER BY total_gastado DESC, customer_id ASC)` para `mayor_gasto`.

---

#### Examen de la Unidad 7: Analítica de ventana y arquitectura SQL

- **Título**: Examen · Analítica de ventana y arquitectura SQL
- **xpReward**: 85
- **Prerequisito**: Completar `U7-L01`..`U7-L04`

##### Parte 1 — Teoría

1. **`sql-u7-q1`** *(Tema: `OVER` y `PARTITION BY`)*
   - **Enunciado**: ¿Qué diferencia fundamental existe entre `GROUP BY rating` y `AVG(length) OVER (PARTITION BY rating)`?
   - **Opciones**:
     - `A`: `GROUP BY` colapsa las filas devolviendo una fila por `rating`; la función de ventana conserva todas las filas individuales añadiendo el promedio de su grupo.
     - `B`: `PARTITION BY` solo funciona con `COUNT(*)`.
     - `C`: `OVER` elimina automáticamente las filas con `NULL`.
     - `D`: `GROUP BY` no admite funciones numéricas.
   - **Respuesta correcta**: `A`
   - **Explicación**: Las funciones de ventana evalúan cálculos sobre particiones sin reducir la granularidad ni colapsar las filas originales.

2. **`sql-u7-q2`** *(Tema: `ROW_NUMBER`, `RANK`, `DENSE_RANK`)*
   - **Enunciado**: Si las 3 primeras películas ordenadas por duración empatan en `185` minutos y la cuarta dura `184`, ¿qué valores devuelve `DENSE_RANK() OVER (ORDER BY length DESC)` para esas 4 filas?
   - **Opciones**:
     - `A`: `1, 2, 3, 4`
     - `B`: `1, 1, 1, 4`
     - `C`: `1, 1, 1, 2`
     - `D`: `1, 2, 2, 3`
   - **Respuesta correcta**: `C`
   - **Explicación**: `DENSE_RANK()` asigna igual rango a los empates (`1`) y continúa en el entero consecutivo inmediato (`2`) sin saltos.

3. **`sql-u7-q3`** *(Tema: `LAG` y marco `ROWS`)*
   - **Enunciado**: Al usar `LAG(ingresos) OVER (ORDER BY mes ASC)` en una serie mensual de enero a julio, ¿qué devuelve para el mes 1?
   - **Opciones**:
     - `A`: `0` automáticamente.
     - `B`: El ingreso del mes 7 (circular).
     - `C`: Un error por fila fuera de rango.
     - `D`: `NULL`, porque no existe una fila anterior en la partición (salvo que se indique un valor por defecto).
   - **Respuesta correcta**: `D`
   - **Explicación**: Cuando no hay fila precedente dentro de la ventana, `LAG` retorna `NULL` por defecto.

4. **`sql-u7-q4`** *(Tema: DDL y restricciones de integridad)*
   - **Enunciado**: ¿Qué propósito cumple una restricción `FOREIGN KEY` en una sentencia `CREATE TABLE` (DDL)?
   - **Opciones**:
     - `A`: Acelerar automáticamente cualquier consulta `LIKE '%texto%'`.
     - `B`: Garantizar integridad referencial exigiendo que cada valor no nulo exista previamente en la clave primaria/única referenciada.
     - `C`: Convertir la tabla en de solo lectura.
     - `D`: Eliminar duplicados en consultas `SELECT`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Una `FOREIGN KEY` impide registros huérfanos verificando que la referencia exista en la tabla padre.

5. **`sql-u7-q5`** *(Tema: Índices B-Tree y normalización 3FN)*
   - **Enunciado**: En Pagila, ¿por qué existe un índice B-Tree en `actor(last_name)` y por qué el nombre del país se guarda en `country` en lugar de repetirse en cada fila de `address`?
   - **Opciones**:
     - `A`: El índice B-Tree acelera búsquedas y rangos ordenados sobre `last_name`, y separar `country` evita redundancia y anomalías de actualización (3FN).
     - `B`: Porque PostgreSQL prohíbe más de 4 columnas en `address`.
     - `C`: Porque los índices B-Tree reemplazan a `PRIMARY KEY`.
     - `D`: Para permitir que `address` tenga valores `NULL` en `city_id`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Los índices B-Tree optimizan búsquedas/ordenamientos y la Tercera Forma Normal (3FN) elimina dependencias transitivas evitando inconsistencias al actualizar nombres de países.

6. **`sql-u7-q6`** *(Tema: Transacciones ACID y DML)*
   - **Enunciado**: Si dentro de una transacción (`BEGIN; ...`) ejecutas un `UPDATE` en una cuenta y falla la segunda sentencia `INSERT` antes de confirmar, ¿qué propiedad ACID garantiza que `ROLLBACK;` deje la base intacta como al inicio?
   - **Opciones**:
     - `A`: Aislamiento (*Isolation*).
     - `B`: Durabilidad (*Durability*).
     - `C`: Atomicidad (*Atomicity*).
     - `D`: Indexación (*Indexing*).
   - **Respuesta correcta**: `C`
   - **Explicación**: La atomicidad asegura el principio «todo o nada»: si la transacción no se confirma con `COMMIT`, todos sus cambios parciales se revierten.

7. **`sql-u7-q7`** *(Tema: `VIEW` vs `MATERIALIZED VIEW`)*
   - **Enunciado**: En Pagila coexisten vistas estándar (como `film_list`) y la vista materializada `rental_by_category`. ¿Qué distingue a una `MATERIALIZED VIEW` de una `VIEW` tradicional?
   - **Opciones**:
     - `A`: La `VIEW` tradicional ocupa más espacio en disco porque copia todas las filas.
     - `B`: La `MATERIALIZED VIEW` persiste los resultados en disco para lecturas rápidas y requiere `REFRESH MATERIALIZED VIEW` para actualizarse cuando cambian las tablas base.
     - `C`: La `MATERIALIZED VIEW` no admite funciones de agregación como `SUM`.
     - `D`: Una `VIEW` tradicional impide hacer `SELECT` sobre ella.
   - **Respuesta correcta**: `B`
   - **Explicación**: Una vista normal evalúa su consulta al vuelo sin almacenar filas; una vista materializada guarda el resultado calculado y debe refrescarse explícitamente para reflejar datos nuevos.

8. **`sql-u7-q8`** *(Tema: Diagnóstico de planes con `EXPLAIN (COSTS OFF)`)*
   - **Enunciado**: Al inspeccionar `EXPLAIN (COSTS OFF) SELECT actor_id, first_name FROM actor WHERE last_name = 'DAVIS';` en Pagila (donde existe el índice B-Tree `idx_actor_last_name`), ¿qué indica un nodo `Index Scan using idx_actor_last_name` frente a `Seq Scan on actor`?
   - **Opciones**:
     - `A`: Que la consulta eliminó el índice después de ejecutarse.
     - `B`: Que PostgreSQL ignoró la cláusula `WHERE`.
     - `C`: Que la consulta modificó la tabla `actor` en disco.
     - `D`: Que el planificador utilizó el índice B-Tree `idx_actor_last_name` para localizar las filas sin escanear secuencialmente toda la tabla.
   - **Respuesta correcta**: `D`
   - **Explicación**: `Index Scan` indica acceso dirigido mediante el índice B-Tree existente, a diferencia de `Seq Scan`, que recorre todas las páginas de la tabla de principio a fin.

##### Parte 2 — Práctica

1. **`sql-u7-p1` — Top-2 películas más largas en `'G'` y `'R'`**
   - **Habilidad evaluada**: Combinar CTE, `ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ..., film_id ASC)` y corte `puesto <= 2`.
   - **Enunciado**: De las películas de `film` con `rating IN ('G', 'R')`, calcula `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC) AS puesto` dentro de una CTE `top_pelis`. En la consulta exterior selecciona `rating`, `puesto`, `film_id`, `title` y `length` para `puesto <= 2`, ordenados por `rating ASC, puesto ASC`.
   - **initialCode**:
```sql
WITH top_pelis AS (
  SELECT rating, film_id, title, length,
         ____ AS puesto
  FROM film
  WHERE rating IN ('G', 'R')
)
SELECT rating, puesto, film_id, title, length
FROM top_pelis
WHERE ____
ORDER BY rating ASC, puesto ASC;
```
   - **expectedOutput**:
```text
rating,puesto,film_id,title,length
G,1,182,CONTROL ANTHEM,185
G,2,212,DARN FORRESTER,185
R,1,426,HOME PITY,185
R,2,817,SOLDIERS EVOLUTION,185
```
   - **Validación**: `mustContain: ["ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC)", "puesto <= 2"]`.
   - **hint**: Usa `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC)` y filtra `WHERE puesto <= 2`.

2. **`sql-u7-p2` — Variación mensual y acumulado del primer cuatrimestre de 2022**
   - **Habilidad evaluada**: Integrar agregación temporal UTC, `LAG`, aritmética de variación y suma acumulada con `ROWS BETWEEN`.
   - **Enunciado**: En una CTE `mensual`, agrupa `payment` por mes UTC (`EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes`) restringiendo a los 4 primeros meses (`<= 4`) y suma `amount` como `ingresos`. Luego muestra `mes`, `ingresos`, `ingresos - LAG(ingresos) OVER (ORDER BY mes ASC) AS delta_mes` y `acumulado` (`SUM(ingresos) OVER (ORDER BY mes ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`), ordenado por `mes ASC`.
   - **initialCode**:
```sql
WITH mensual AS (
  SELECT EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,
         SUM(amount) AS ingresos
  FROM payment
  WHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int <= 4
  GROUP BY EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int
)
SELECT mes, ingresos,
       ____ AS delta_mes,
       ____ AS acumulado
FROM mensual
ORDER BY mes ASC;
```
   - **expectedOutput**:
```text
mes,ingresos,delta_mes,acumulado
1,3094.78,,3094.78
2,10164.97,7070.19,13259.75
3,11413.86,1248.89,24673.61
4,10759.52,-654.34,35433.13
```
   - **Validación**: `mustContain: ["LAG(ingresos) OVER (ORDER BY mes ASC)", "ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW", "AS delta_mes", "AS acumulado"]`.
   - **hint**: Escribe `ingresos - LAG(ingresos) OVER (ORDER BY mes ASC)` para `delta_mes` y `SUM(ingresos) OVER (ORDER BY mes ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` para `acumulado`.

3. **`sql-u7-p3` — Terciles y película más larga por `rating` con `NTILE` y `LAST_VALUE`**
   - **Habilidad evaluada**: Combinar `NTILE(3)` particionado por `rating` con `LAST_VALUE` y marco explícito completo `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`.
   - **Enunciado**: Para las películas de `film` con `rating IN ('G', 'PG')` y `film_id <= 30`, proyecta `rating`, `film_id`, `title`, `length`, el tercil dentro de su `rating` (`NTILE(3) OVER (PARTITION BY rating ORDER BY length ASC, film_id ASC) AS tercil`) y la película más larga de su `rating` usando `LAST_VALUE(title)` con marco completo `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` (`AS mas_larga`). Ordena por `rating ASC, length ASC, film_id ASC`.
   - **initialCode**:
```sql
SELECT rating, film_id, title, length,
       ____ AS tercil,
       LAST_VALUE(title) OVER (
         PARTITION BY rating
         ORDER BY length ASC, film_id ASC
         ____
       ) AS mas_larga
FROM film
WHERE rating IN ('G', 'PG') AND film_id <= 30
ORDER BY rating ASC, length ASC, film_id ASC;
```
   - **expectedOutput**:
```text
rating,film_id,title,length,tercil,mas_larga
G,2,ACE GOLDFINGER,48,1,AFRICAN EGG
G,25,ANGELS LIFE,74,1,AFRICAN EGG
G,22,AMISTAD MIDSUMMER,85,1,AFRICAN EGG
G,26,ANNIE IDENTITY,86,2,AFRICAN EGG
G,4,AFFAIR PREJUDICE,117,2,AFRICAN EGG
G,11,ALAMO VIDEOTAPE,126,3,AFRICAN EGG
G,5,AFRICAN EGG,130,3,AFRICAN EGG
PG,1,ACADEMY DINOSAUR,86,1,AGENT TRUMAN
PG,19,AMADEUS HOLY,113,1,AGENT TRUMAN
PG,12,ALASKA PHANTOM,136,2,AGENT TRUMAN
PG,13,ALI FOREVER,150,2,AGENT TRUMAN
PG,6,AGENT TRUMAN,169,3,AGENT TRUMAN
```
   - **Validación**: `mustContain: ["NTILE(3) OVER (PARTITION BY rating ORDER BY length ASC, film_id ASC)", "LAST_VALUE(title) OVER", "ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING", "AS mas_larga"]`.
   - **hint**: Usa `NTILE(3) OVER (PARTITION BY rating ORDER BY length ASC, film_id ASC)` para `tercil` y `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` dentro del `OVER` de `LAST_VALUE`.

---

## 4. Checklist de compatibilidad sandbox y validación

### Verificación técnica frente al sandbox SQL (PostgreSQL 15 / Pagila) en CodeNexus

| Requisito técnico | Estado / Regla aplicada en este currículo |
| --- | --- |
| **Motor y modo de ejecución** | Todas las consultas ejecutables están diseñadas para `psql postgresql://codenexus_reader:codenexus_reader@sandbox-db:5432/pagila --csv -c "<query>"` con límite de 10 s. |
| **Privilegios estrictos de solo lectura** | Los 60 `RunnableExample`, 120 ejercicios prácticos (`sql-u1-l1-ex1`..`sql-u7-l4-ex4`) y 19 retos prácticos de examen son exclusivamente sentencias `SELECT` o `WITH ... SELECT` de solo lectura; DDL, DML, vistas (`CREATE VIEW` / `CREATE MATERIALIZED VIEW`), transacciones ACID y el diagnóstico `EXPLAIN (COSTS OFF)` (cuya habilitación en el worker se evaluará en fases posteriores) se cubren en teoría y examen teórico de la Unidad 7. |
| **Esquema real de las 15 tablas de Pagila** | Toda consulta utiliza únicamente tablas y columnas reales verificadas en `backend/workers/python-sandbox/init-db/01-schema.sql` y `02-data.sql` (`actor`, `address`, `category`, `city`, `country`, `customer`, `film`, `film_actor`, `film_category`, `inventory`, `language`, `payment`, `rental`, `staff`, `store`), incluyendo arreglos reales `film.special_features` (`text[]`) e índices reales (`idx_title`, `idx_actor_last_name`, `idx_store_id_film_id`). |
| **Formato real de salida CSV (`psql --csv`)** | Todos los `expectedOutput` incluyen la línea de encabezados exacta en la primera fila, campos `NULL` representados como vacío entre comas, arreglos `text[]` con comillas CSV duplicadas cuando contienen espacios o comas (`"{Trailers,""Deleted Scenes""}"`), objetos `JSONB` con espacio tras `:` y `,` (`"{""titulo"": ""ACADEMY DINOSAUR""}"`) y precisión decimal consistente (`ROUND(..., 2)` sobre `::numeric` cuando hay divisiones). |
| **Determinismo absoluto de filas y fechas** | Toda consulta sin orden único implícito incluye `ORDER BY` con desempate único por clave primaria (`film_id`, `actor_id`, `customer_id`, `category_id`, `payment_id`, `rental_id`) y `NULLS LAST` en agrupaciones multidimensionales (`ROLLUP`, `CUBE`, `GROUPING SETS`), y las extracciones sobre `timestamptz` fijan explícitamente `AT TIME ZONE 'UTC'`. |
| **Limpieza de `character(20)` en `language.name`** | Se emplea `TRIM(l.name)` siempre que se proyecta `language.name` para evitar espacios de relleno en el CSV y enseñar el tratamiento real de tipos `char(N)`. |
| **Cero palabras prohibidas sobre acreditaciones** | Documento 100 % libre de términos de acreditación externa; los 7 exámenes (`43` preguntas teóricas + `19` retos prácticos) validan dominio, otorgan XP (`1 505 XP` totales) y desbloquean progresivamente las unidades. |
| **Reconciliación integral de base de datos** | Los 7 slugs heredados (`sql-basics`, `sorting-pagination`, `pattern-matching`, `joins`, `aggregate-functions`, `grouping`, `subqueries-advanced`) y los 44 pares `title` / `previousTitle` de `backend/prisma/seeds/sql.ts` y `sql-curriculum.ts` están reconciliados en la Sección 2 y en `previousTitles`. |
