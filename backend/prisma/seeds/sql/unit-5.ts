import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

const data = {
  "concept": {
    "slug": "agregaciones-y-grupos",
    "previousSlugs": [
      "aggregate-functions",
      "grouping"
    ],
    "title": "Agregaciones y analítica de grupos",
    "description": "Resume filas con agregaciones, filtros y agrupaciones multidimensionales.",
    "orderIndex": 5
  },
  "lessons": [
    {
      "title": "Funciones de agregación globales",
      "previousTitle": "Contar resultados con una agregación",
      "previousTitles": [
        "Contar resultados con una agregación",
        "Matemáticas en SQL",
        "Contar filas con COUNT",
        "Contando Filas con COUNT",
        "Calcular totales con SUM y AVG",
        "Calculando Totales con SUM y AVG",
        "Encontrar extremos con MIN y MAX",
        "Extremos con MIN y MAX",
        "Contar filas que cumplen un filtro",
        "Misión: Estadísticas de Inventario",
        "Calcular un promedio con AVG",
        "Prueba de Conocimiento: Agregaciones"
      ],
      "xpReward": 35,
      "content": {
        "context": "Resumir tablas completas o subconjuntos filtrados mediante `COUNT(*)`, `COUNT(col)`, `COUNT(DISTINCT col)`, `SUM`, `AVG`, `MIN` y `MAX`. En reportes ejecutivos de Pagila necesitas saber cuántos alquileres existen, cuántos ya fueron devueltos, cuántos clientes distintos han alquilado y cuál es el ticket promedio de `payment`.",
        "theory": "Las funciones de agregación colapsan múltiples filas en un único valor resumen:\n- `COUNT(*)`: cuenta todas las filas del conjunto, incluso si contienen `NULL` en alguna columna.\n- `COUNT(col)`: cuenta únicamente las filas donde `col` no es `NULL` (en `rental`, `COUNT(return_date)` vale `15861`, mientras `COUNT(*)` vale `16044`).\n- `COUNT(DISTINCT col)`: cuenta los valores únicos no nulos (por ejemplo, `COUNT(DISTINCT customer_id)` en `rental` da `599`).\n- `SUM(col)` y `AVG(col)`: suman y promedian valores no nulos; `AVG` ignora los `NULL` tanto del numerador como del divisor. Conviene envolver `AVG` en `ROUND(AVG(col), 2)` para controlar los decimales.\n- `MIN(col)` y `MAX(col)`: devuelven el mínimo y máximo de números, textos o fechas.\n\nSin `GROUP BY`, toda consulta con agregación devuelve exactamente una fila (o cero si es `GROUP BY` vacío; sin `GROUP BY`, `COUNT(*)` sobre 0 filas devuelve `0`).",
        "comparison": "Mezclar columnas no agregadas en `SELECT` junto a agregados sin `GROUP BY` (por ejemplo, `SELECT title, MAX(length) FROM film;`): PostgreSQL lo rechaza porque no sabe qué `title` elegir para la única fila resumen.\nUsar `COUNT(col)` esperando contar todas las filas cuando `col` admite nulos.\nUsar `COUNT(customer_id)` cuando te piden «clientes únicos»: repite cada cliente por cada alquiler; necesitas `COUNT(DISTINCT customer_id)`.",
        "instructions": "Devuelve una única fila con el total de películas (`total_peliculas`) y el total de actores (`total_actores`) usando `COUNT(*)` en subconsultas escalares de `SELECT`.",
        "initialCode": "SELECT (SELECT ____ FROM film) AS total_peliculas,\n       (SELECT ____ FROM actor) AS total_actores;",
        "expectedOutput": "total_peliculas,total_actores\n1000,200",
        "examples": [
          {
            "id": "sql-u5-l1-ejemplo-1",
            "title": "Comparativa entre `COUNT(",
            "explanation": "Comparativa entre `COUNT(",
            "code": "SELECT COUNT(*) AS total_alquileres,\n       COUNT(return_date) AS devueltos,\n       COUNT(DISTINCT customer_id) AS clientes_unicos\nFROM rental;",
            "expectedOutput": "total_alquileres,devueltos,clientes_unicos\n16044,15861,599"
          },
          {
            "id": "sql-u5-l1-ejemplo-2",
            "title": "Resumen estadístico de duración en `film`",
            "explanation": "Resumen estadístico de duración en `film`",
            "code": "SELECT COUNT(*) AS total_peliculas,\n       ROUND(AVG(length), 2) AS duracion_media,\n       MIN(length) AS duracion_min,\n       MAX(length) AS duracion_max\nFROM film;",
            "expectedOutput": "total_peliculas,duracion_media,duracion_min,duracion_max\n1000,115.27,46,185"
          }
        ],
        "exercises": [
          {
            "id": "sql-u5-l1-ex1",
            "title": "Conteo global de películas y actores",
            "prompt": "Devuelve una única fila con el total de películas (`total_peliculas`) y el total de actores (`total_actores`) usando `COUNT(*)` en subconsultas escalares de `SELECT`.",
            "hint": "Escribe `COUNT(*)` en ambos espacios.",
            "initialCode": "SELECT (SELECT ____ FROM film) AS total_peliculas,\n       (SELECT ____ FROM actor) AS total_actores;",
            "expectedOutput": "total_peliculas,total_actores\n1000,200",
            "referenceSolution": "SELECT (SELECT COUNT(*) FROM film) AS total_peliculas,\n       (SELECT COUNT(*) FROM actor) AS total_actores;",
            "mustContain": [
              "COUNT(*)",
              "FROM film",
              "FROM actor"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l1-ex2",
            "title": "Alquileres totales frente a devueltos",
            "prompt": "Consulta `rental` para mostrar `COUNT(*) AS total_alquileres` y `COUNT(return_date) AS con_devolucion`.",
            "hint": "Usa `COUNT(return_date) AS con_devolucion`.",
            "initialCode": "SELECT COUNT(*) AS total_alquileres,\n       ____ AS con_devolucion\nFROM rental;",
            "expectedOutput": "total_alquileres,con_devolucion\n16044,15861",
            "referenceSolution": "SELECT COUNT(*) AS total_alquileres,\n       COUNT(return_date) AS con_devolucion\nFROM rental;",
            "mustContain": [
              "COUNT(*)",
              "COUNT(return_date)",
              "FROM rental"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l1-ex3",
            "title": "Contar países únicos representados en `city`",
            "prompt": "La consulta actual devuelve `600` (una por cada ciudad) en lugar de cuántos países distintos aparecen en la tabla `city`. Corrígela con `DISTINCT` bajo el alias `paises_en_ciudades`.",
            "hint": "Agrega `DISTINCT` dentro de `COUNT(DISTINCT country_id)`.",
            "initialCode": "-- Corrige para contar países únicos representados en city\nSELECT COUNT(country_id) AS paises_en_ciudades\nFROM city;",
            "expectedOutput": "paises_en_ciudades\n109",
            "referenceSolution": "SELECT COUNT(DISTINCT country_id) AS paises_en_ciudades\nFROM city;",
            "mustContain": [
              "COUNT(DISTINCT country_id)",
              "FROM city"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l1-ex4",
            "title": "Resumen financiero de `payment`",
            "prompt": "Sobre la tabla `payment`, calcula en una fila: `pagos` (`COUNT(*)`), `total_recaudado` (`SUM(amount)`), `ticket_medio` (`ROUND(AVG(amount), 2)`), `minimo` (`MIN(amount)`) y `maximo` (`MAX(amount)`).",
            "hint": "Usa `SUM(amount)`, `ROUND(AVG(amount), 2)`, `MIN(amount)` y `MAX(amount)`.",
            "initialCode": "SELECT COUNT(*) AS pagos,\n       ____ AS total_recaudado,\n       ____ AS ticket_medio,\n       ____ AS minimo,\n       ____ AS maximo\nFROM payment;",
            "expectedOutput": "pagos,total_recaudado,ticket_medio,minimo,maximo\n16049,67416.51,4.20,0.00,11.99",
            "referenceSolution": "SELECT COUNT(*) AS pagos,\n       SUM(amount) AS total_recaudado,\n       ROUND(AVG(amount), 2) AS ticket_medio,\n       MIN(amount) AS minimo,\n       MAX(amount) AS maximo\nFROM payment;",
            "mustContain": [
              "SUM(amount)",
              "ROUND(AVG(amount), 2)",
              "MIN(amount)",
              "MAX(amount)"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Agrupación con `GROUP BY`",
      "previousTitle": "Preparar un resumen por grupo",
      "previousTitles": [
        "Preparar un resumen por grupo",
        "Resumen de Datos",
        "Agrupar filas con GROUP BY",
        "Organizando Datos con GROUP BY",
        "Agrupar por varias columnas",
        "Agrupando por Múltiples Columnas"
      ],
      "xpReward": 35,
      "content": {
        "context": "Dividir una tabla en subconjuntos lógicos mediante `GROUP BY` para calcular métricas por `rating`, por categoría de película (`category.name`), por tienda/estado o por mes calendario. El nivel de detalle del resultado pasa de una fila por registro a una fila por grupo.",
        "theory": "`GROUP BY col1, col2` agrupa todas las filas que comparten exactamente los mismos valores en `(col1, col2)` y ejecuta las funciones de agregación (`COUNT`, `SUM`, `AVG`, etc.) de forma independiente dentro de cada cubo.\n\nLa regla estructural estricta de PostgreSQL indica que toda columna en `SELECT` que no esté dentro de una función de agregación debe figurar en `GROUP BY` (salvo que dependa funcionalmente de la clave primaria incluida en `GROUP BY`). Además, cuando ordenas por el resultado agregado (por ejemplo `ORDER BY total DESC`), agrega una columna del `GROUP BY` como desempate (`c.category_id ASC`) para mantener el orden determinista ante empates (como `Drama` y `Music`, ambos con `152` películas).",
        "comparison": "Proyectar `c.category_id, c.name, COUNT(*)` y escribir solo `GROUP BY c.name` cuando falta `c.category_id` en el `GROUP BY`: si `category_id` es la clave primaria, inclúyela en `GROUP BY c.category_id, c.name`.\nAgrupar por un identificador único de fila (`GROUP BY film_id`): crea 1 000 grupos de tamaño 1 y anula la agrupación.\nOlvidar desempate al ordenar por conteo o suma (`ORDER BY total DESC`): si dos categorías empatan, el orden queda indefinido sin desempate.",
        "instructions": "Cuenta cuántas películas existen en `film` por cada `rating`, mostrando `rating` y `COUNT(*) AS total` ordenados por `rating ASC`.",
        "initialCode": "SELECT rating, COUNT(*) AS total\nFROM film\nGROUP BY ____\nORDER BY rating ASC;",
        "expectedOutput": "rating,total\nG,178\nNC-17,210\nPG,194\nPG-13,223\nR,195",
        "examples": [
          {
            "id": "sql-u5-l2-ejemplo-1",
            "title": "Cantidad y duración media por clasificación (`rating`)",
            "explanation": "Cantidad y duración media por clasificación (`rating`)",
            "code": "SELECT rating,\n       COUNT(*) AS cantidad,\n       ROUND(AVG(length), 2) AS duracion_media\nFROM film\nGROUP BY rating\nORDER BY rating::text ASC;",
            "expectedOutput": "rating,cantidad,duracion_media\nG,178,111.05\nNC-17,210,113.23\nPG,194,112.01\nPG-13,223,120.44\nR,195,118.66"
          },
          {
            "id": "sql-u5-l2-ejemplo-2",
            "title": "Top 5 categorías por número de películas asociadas",
            "explanation": "Top 5 categorías por número de películas asociadas",
            "code": "SELECT c.name AS categoria,\n       COUNT(fc.film_id) AS peliculas\nFROM category c\nINNER JOIN film_category fc ON c.category_id = fc.category_id\nGROUP BY c.category_id, c.name\nORDER BY peliculas DESC, c.category_id ASC\nLIMIT 5;",
            "expectedOutput": "categoria,peliculas\nDrama,152\nMusic,152\nTravel,151\nChildren,150\nForeign,150"
          }
        ],
        "exercises": [
          {
            "id": "sql-u5-l2-ex1",
            "title": "Inventario editorial por clasificación",
            "prompt": "Cuenta cuántas películas existen en `film` por cada `rating`, mostrando `rating` y `COUNT(*) AS total` ordenados por `rating ASC`.",
            "hint": "Agrupa por `rating`.",
            "initialCode": "SELECT rating, COUNT(*) AS total\nFROM film\nGROUP BY ____\nORDER BY rating ASC;",
            "expectedOutput": "rating,total\nG,178\nNC-17,210\nPG,194\nPG-13,223\nR,195",
            "referenceSolution": "SELECT rating, COUNT(*) AS total\nFROM film\nGROUP BY rating\nORDER BY rating::text ASC;",
            "mustContain": [
              "GROUP BY rating",
              "COUNT(*) AS total"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l2-ex2",
            "title": "Clientes activos e inactivos por tienda",
            "prompt": "En `customer`, muestra `store_id`, `active` y `COUNT(*) AS clientes` agrupando por `store_id` y `active`, ordenado por `store_id ASC, active ASC`.",
            "hint": "Lista ambas columnas en `GROUP BY store_id, active`.",
            "initialCode": "SELECT store_id, active, COUNT(*) AS clientes\nFROM customer\nGROUP BY ____\nORDER BY store_id ASC, active ASC;",
            "expectedOutput": "store_id,active,clientes\n1,0,8\n1,1,318\n2,0,7\n2,1,266",
            "referenceSolution": "SELECT store_id, active, COUNT(*) AS clientes\nFROM customer\nGROUP BY store_id, active\nORDER BY store_id ASC, active ASC;",
            "mustContain": [
              "GROUP BY store_id, active",
              "ORDER BY store_id ASC, active ASC"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l2-ex3",
            "title": "Corregir `GROUP BY` incompleto con `JOIN`",
            "prompt": "La consulta proyecta `c.category_id`, `c.name` y `COUNT(fc.film_id) AS total`, pero falla porque `c.name` falta en `GROUP BY` (o al ordenar sin desempate). Completa el `GROUP BY` con ambas columnas y ordena por `total DESC, c.category_id ASC` (`LIMIT 5`).",
            "hint": "Incluye `c.category_id, c.name` en `GROUP BY` y ordena por `total DESC, c.category_id ASC`.",
            "initialCode": "-- Corrige GROUP BY y añade desempate por c.category_id ASC\nSELECT c.category_id, c.name, COUNT(fc.film_id) AS total\nFROM category c\nINNER JOIN film_category fc ON c.category_id = fc.category_id\nGROUP BY c.category_id\nORDER BY total DESC\nLIMIT 5;",
            "expectedOutput": "category_id,name,total\n7,Drama,152\n12,Music,152\n16,Travel,151\n3,Children,150\n9,Foreign,150",
            "referenceSolution": "SELECT c.category_id, c.name, COUNT(fc.film_id) AS total\nFROM category c\nINNER JOIN film_category fc ON c.category_id = fc.category_id\nGROUP BY c.category_id, c.name\nORDER BY total DESC, c.category_id ASC\nLIMIT 5;",
            "mustContain": [
              "GROUP BY c.category_id, c.name",
              "c.category_id ASC"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l2-ex4",
            "title": "Serie mensual de pagos en 2022",
            "prompt": "Resume los pagos de `payment` por mes calendario UTC (`EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes`), mostrando `mes`, `COUNT(*) AS pagos` y `SUM(amount) AS ingresos`, ordenados por `mes ASC`.",
            "hint": "En `GROUP BY` puedes repetir la expresión `EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int` (o usar el alias `mes` en PostgreSQL).",
            "initialCode": "SELECT EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,\n       COUNT(*) AS pagos,\n       SUM(amount) AS ingresos\nFROM payment\nGROUP BY ____\nORDER BY mes ASC;",
            "expectedOutput": "mes,pagos,ingresos\n1,723,3094.78\n2,2401,10164.97\n3,2713,11413.86\n4,2547,10759.52\n5,2677,11347.28\n6,2654,10923.45\n7,2334,9712.65",
            "referenceSolution": "SELECT EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,\n       COUNT(*) AS pagos,\n       SUM(amount) AS ingresos\nFROM payment\nGROUP BY 1\nORDER BY mes ASC;",
            "mustContain": [
              "GROUP BY",
              "EXTRACT(MONTH",
              "SUM(amount)",
              "ORDER BY mes ASC"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Filtrado de filas (`WHERE`) vs grupos (`HAVING`)",
      "previousTitle": "Filtrar grupos con HAVING",
      "previousTitles": [
        "Filtrar grupos con HAVING",
        "Filtrando Grupos con HAVING",
        "Filtrar un resumen con HAVING",
        "Misión: Rendimiento de la Tienda"
      ],
      "xpReward": 40,
      "content": {
        "context": "Distinguir exactamente qué filtra `WHERE` y qué filtra `HAVING` entendiendo el orden lógico de ejecución en SQL (`FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY` → `LIMIT`). Este modelo mental elimina los errores más frecuentes al construir reportes de clientes frecuentes o categorías de alto rendimiento.",
        "theory": "En SQL, el orden en que escribes las cláusulas (`SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ...`) no es el orden en que el motor las evalúa:\n1. `FROM` / `JOIN`: arma el conjunto de filas origen.\n2. `WHERE`: filtra filas individuales antes de formar grupos (aquí aún no existen ni `COUNT(*)` ni alias del `SELECT`).\n3. `GROUP BY`: agrupa las filas que sobrevivieron a `WHERE`.\n4. `HAVING`: filtra grupos completos usando funciones de agregación (`HAVING COUNT(*) > 200`, `HAVING SUM(amount) > 80`).\n5. `SELECT`: proyecta columnas y calcula alias finales.\n6. `ORDER BY` y `LIMIT`: ordena y recorta la salida.\n\nPor eso nunca puedes escribir `WHERE COUNT(*) > 200` (aún no hay grupos), y tampoco conviene poner en `HAVING` un filtro simple de fila (como `rating = 'G'`) que pertenece a `WHERE` para reducir trabajo antes de agrupar.",
        "comparison": "Poner una función agregada en `WHERE` (`WHERE SUM(amount) > 100`) genera error `aggregate functions are not allowed in WHERE`.\nUsar el alias de `SELECT` dentro de `WHERE` o `HAVING` en PostgreSQL (`HAVING total > 200` cuando `total` se definió en `SELECT`) falla porque `SELECT` se evalúa **después** de `HAVING`. Repite la expresión `COUNT(*) > 200`.",
        "instructions": "Selecciona `rating` y `COUNT(*) AS total` de `film` agrupando por `rating`, conservando únicamente el grupo que tenga exactamente `178` películas, ordenado por `rating ASC`.",
        "initialCode": "SELECT rating, COUNT(*) AS total\nFROM film\nGROUP BY rating\n____\nORDER BY rating ASC;",
        "expectedOutput": "rating,total\nG,178",
        "examples": [
          {
            "id": "sql-u5-l3-ejemplo-1",
            "title": "Clasificaciones con más de 200 películas (`HAVING`)",
            "explanation": "Clasificaciones con más de 200 películas (`HAVING`)",
            "code": "SELECT rating, COUNT(*) AS cantidad\nFROM film\nGROUP BY rating\nHAVING COUNT(*) > 200\nORDER BY rating::text ASC;",
            "expectedOutput": "rating,cantidad\nNC-17,210\nPG-13,223"
          },
          {
            "id": "sql-u5-l3-ejemplo-2",
            "title": "Combinación de `WHERE` (filas) y `HAVING` (grupos)",
            "explanation": "Combinación de `WHERE` (filas) y `HAVING` (grupos)",
            "code": "SELECT rating, COUNT(*) AS cantidad_largas\nFROM film\nWHERE length >= 120\nGROUP BY rating\nHAVING COUNT(*) >= 90\nORDER BY cantidad_largas DESC, rating ASC;",
            "expectedOutput": "rating,cantidad_largas\nPG-13,122\nNC-17,97\nR,92"
          }
        ],
        "exercises": [
          {
            "id": "sql-u5-l3-ex1",
            "title": "Clasificación con conteo exacto",
            "prompt": "Selecciona `rating` y `COUNT(*) AS total` de `film` agrupando por `rating`, conservando únicamente el grupo que tenga exactamente `178` películas, ordenado por `rating ASC`.",
            "hint": "Agrega `HAVING COUNT(*) = 178`.",
            "initialCode": "SELECT rating, COUNT(*) AS total\nFROM film\nGROUP BY rating\n____\nORDER BY rating ASC;",
            "expectedOutput": "rating,total\nG,178",
            "referenceSolution": "SELECT rating, COUNT(*) AS total\nFROM film\nGROUP BY rating\nHAVING COUNT(*) = 178\nORDER BY rating ASC;",
            "mustContain": [
              "HAVING COUNT(*) = 178",
              "GROUP BY rating"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l3-ex2",
            "title": "Clientes más frecuentes",
            "prompt": "En `rental`, muestra `customer_id` y `COUNT(*) AS alquileres` para los clientes con `42` o más alquileres, ordenados por `alquileres DESC, customer_id ASC`.",
            "hint": "Usa `HAVING COUNT(*) >= 42` y `ORDER BY alquileres DESC, customer_id ASC`.",
            "initialCode": "SELECT customer_id, COUNT(*) AS alquileres\nFROM rental\nGROUP BY customer_id\nHAVING ____\nORDER BY ____;",
            "expectedOutput": "customer_id,alquileres\n148,46\n526,45\n144,42\n236,42",
            "referenceSolution": "SELECT customer_id, COUNT(*) AS alquileres\nFROM rental\nGROUP BY customer_id\nHAVING COUNT(*) >= 42\nORDER BY alquileres DESC, customer_id ASC;",
            "mustContain": [
              "HAVING COUNT(*) >= 42",
              "alquileres DESC",
              "customer_id ASC"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l3-ex3",
            "title": "Mover agregación ilegal desde `WHERE` hacia `HAVING`",
            "prompt": "La consulta mezcla `COUNT(*) > 130` dentro del `WHERE` y además usa el alias `total` inválido. Corrige la consulta para filtrar primero `rental_rate >= 2.99` en `WHERE`, agrupar por `rating` y exigir `COUNT(*) > 130` en `HAVING` (`ORDER BY rating ASC`).",
            "hint": "Deja solo `WHERE rental_rate >= 2.99` arriba y mueve `HAVING COUNT(*) > 130` después de `GROUP BY rating`.",
            "initialCode": "-- Separa el filtro de filas (WHERE) del filtro de grupos (HAVING)\nSELECT rating, COUNT(*) AS total\nFROM film\nWHERE rental_rate >= 2.99 AND COUNT(*) > 130\nGROUP BY rating\nORDER BY rating ASC;",
            "expectedOutput": "rating,total\nNC-17,137\nPG,132\nPG-13,151",
            "referenceSolution": "SELECT rating, COUNT(*) AS total\nFROM film\nWHERE rental_rate >= 2.99\nGROUP BY rating\nHAVING COUNT(*) > 130\nORDER BY rating::text ASC;",
            "mustContain": [
              "WHERE rental_rate >= 2.99",
              "GROUP BY rating",
              "HAVING COUNT(*) > 130"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l3-ex4",
            "title": "Top clientes por pagos mayores a 5 USD",
            "prompt": "Considerando únicamente pagos de `payment` con `amount > 5`, agrupa por `customer_id` y conserva los clientes cuya suma de esos pagos altos supere `80`. Muestra `customer_id`, `COUNT(*) AS pagos_altos` y `SUM(amount) AS total_alto`, ordenados por `total_alto DESC, customer_id ASC` (`LIMIT 5`).",
            "hint": "Filtra `amount > 5` en `WHERE` y `SUM(amount) > 80` en `HAVING`.",
            "initialCode": "SELECT customer_id,\n       COUNT(*) AS pagos_altos,\n       SUM(amount) AS total_alto\nFROM payment\nWHERE ____\nGROUP BY customer_id\nHAVING ____\nORDER BY total_alto DESC, customer_id ASC\nLIMIT 5;",
            "expectedOutput": "customer_id,pagos_altos,total_alto\n526,15,117.85\n187,14,116.86\n144,15,111.85\n522,15,108.85\n137,15,107.85",
            "referenceSolution": "SELECT customer_id,\n       COUNT(*) AS pagos_altos,\n       SUM(amount) AS total_alto\nFROM payment\nWHERE amount > 5\nGROUP BY customer_id\nHAVING SUM(amount) > 80\nORDER BY total_alto DESC, customer_id ASC\nLIMIT 5;",
            "mustContain": [
              "WHERE amount > 5",
              "HAVING SUM(amount) > 80",
              "ORDER BY total_alto DESC, customer_id ASC"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Agregación condicional con `FILTER` y `CASE`",
      "previousTitles": [],
      "xpReward": 40,
      "content": {
        "context": "Calcular múltiples subtotales o conteos con criterios distintos en una sola pasada y en columnas paralelas usando `FILTER (WHERE ...)` (estándar SQL en PostgreSQL) y `SUM(CASE WHEN ... THEN ... ELSE 0 END)`. Es la técnica clave para comparar trimestres, activos frente a inactivos o gamas de precio lado a lado.",
        "theory": "Si pones una condición en el `WHERE` global, eliminas filas para todas las columnas de la consulta. En cambio, si quieres contar en columnas separadas cuántas películas cuestan `0.99` y cuántas cuestan `4.99` en la misma fila, dispones de dos enfoques:\n1. Sintaxis moderna de PostgreSQL (`FILTER`):\n   ```sql\n   COUNT(*) FILTER (WHERE rental_rate = 0.99) AS economicas,\n   COUNT(*) FILTER (WHERE rental_rate = 4.99) AS premium\n   ```\n   `FILTER (WHERE ...)` funciona con cualquier agregado (`COUNT`, `SUM`, `AVG`, etc.) y resulta sumamente legible.\n2. Patrón portable con `CASE` dentro de `SUM`:\n   ```sql\n   SUM(CASE WHEN active = 1 THEN 1 ELSE 0 END) AS activos\n   ```\n\nUn error muy común al usar `CASE` dentro de `COUNT` es escribir `COUNT(CASE WHEN cond THEN 1 ELSE 0 END)`: como `0` no es `NULL`, `COUNT` cuenta tanto los `1` como los `0`, devolviendo siempre el total completo. Con `COUNT(CASE ...)` deberías omitir `ELSE 0` (para que devuelva `NULL`), o usar `SUM(CASE ... THEN 1 ELSE 0 END)`, o preferir directamente `COUNT(*) FILTER (WHERE cond)`.",
        "comparison": "Escribir `COUNT(CASE WHEN length < 60 THEN 1 ELSE 0 END)`: cuenta también los `0` y rompe el conteo condicional.\nUsar `FILTER` con `SUM(amount)` sin considerar que, si ninguna fila cumple el filtro dentro de un grupo, `SUM(...) FILTER (...)` devuelve `NULL` (a diferencia de `COUNT(*) FILTER (...)`, que devuelve `0`).",
        "instructions": "En una sola consulta sobre `film`, calcula cuántas películas tienen `rental_rate = 0.99` (`economicas`) y cuántas tienen `rental_rate = 4.99` (`premium`).",
        "initialCode": "SELECT COUNT(*) FILTER (WHERE ____) AS economicas,\n       COUNT(*) FILTER (WHERE ____) AS premium\nFROM film;",
        "expectedOutput": "economicas,premium\n341,336",
        "examples": [
          {
            "id": "sql-u5-l4-ejemplo-1",
            "title": "Conteo paralelo por tarifa en `film` con `FILTER`",
            "explanation": "Conteo paralelo por tarifa en `film` con `FILTER`",
            "code": "SELECT COUNT(*) AS total,\n       COUNT(*) FILTER (WHERE rental_rate = 0.99) AS economicas,\n       COUNT(*) FILTER (WHERE rental_rate = 4.99) AS premium\nFROM film;",
            "expectedOutput": "total,economicas,premium\n1000,341,336"
          },
          {
            "id": "sql-u5-l4-ejemplo-2",
            "title": "Pivote portátil con `SUM(CASE ...)` por tienda en `customer`",
            "explanation": "Pivote portátil con `SUM(CASE ...)` por tienda en `customer`",
            "code": "SELECT store_id,\n       SUM(CASE WHEN active = 1 THEN 1 ELSE 0 END) AS activos,\n       SUM(CASE WHEN active = 0 THEN 1 ELSE 0 END) AS inactivos\nFROM customer\nGROUP BY store_id\nORDER BY store_id ASC;",
            "expectedOutput": "store_id,activos,inactivos\n1,318,8\n2,266,7"
          }
        ],
        "exercises": [
          {
            "id": "sql-u5-l4-ex1",
            "title": "Métricas paralelas de tarifas con `FILTER`",
            "prompt": "En una sola consulta sobre `film`, calcula cuántas películas tienen `rental_rate = 0.99` (`economicas`) y cuántas tienen `rental_rate = 4.99` (`premium`).",
            "hint": "Escribe `rental_rate = 0.99` y `rental_rate = 4.99` dentro de cada `FILTER (WHERE ...)`.",
            "initialCode": "SELECT COUNT(*) FILTER (WHERE ____) AS economicas,\n       COUNT(*) FILTER (WHERE ____) AS premium\nFROM film;",
            "expectedOutput": "economicas,premium\n341,336",
            "referenceSolution": "SELECT COUNT(*) FILTER (WHERE rental_rate = 0.99) AS economicas,\n       COUNT(*) FILTER (WHERE rental_rate = 4.99) AS premium\nFROM film;",
            "mustContain": [
              "FILTER (WHERE rental_rate = 0.99)",
              "FILTER (WHERE rental_rate = 4.99)"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l4-ex2",
            "title": "Clientes activos e inactivos por tienda con `FILTER`",
            "prompt": "Agrupa `customer` por `store_id` y muestra `store_id`, `activos` (`active = 1`) e `inactivos` (`active = 0`) usando `FILTER (WHERE ...)`, ordenado por `store_id ASC`.",
            "hint": "Usa `COUNT(*) FILTER (WHERE active = 1)` y `COUNT(*) FILTER (WHERE active = 0)`.",
            "initialCode": "SELECT store_id,\n       ____ AS activos,\n       ____ AS inactivos\nFROM customer\nGROUP BY store_id\nORDER BY store_id ASC;",
            "expectedOutput": "store_id,activos,inactivos\n1,318,8\n2,266,7",
            "referenceSolution": "SELECT store_id,\n       COUNT(*) FILTER (WHERE active = 1) AS activos,\n       COUNT(*) FILTER (WHERE active = 0) AS inactivos\nFROM customer\nGROUP BY store_id\nORDER BY store_id ASC;",
            "mustContain": [
              "COUNT(*) FILTER (WHERE active = 1)",
              "COUNT(*) FILTER (WHERE active = 0)",
              "GROUP BY store_id"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l4-ex3",
            "title": "Reparar la trampa de `COUNT(CASE ... ELSE 0 END)`",
            "prompt": "La consulta actual devuelve el total completo de cada `rating` en ambas columnas porque `COUNT` cuenta también el valor `0`. Cambia `COUNT` por `SUM` en ambas expresiones `CASE` para obtener los conteos reales de películas cortas (`length < 60`) y no cortas (`length >= 60`) por `rating`.",
            "hint": "Reemplaza `COUNT(` por `SUM(` manteniendo `THEN 1 ELSE 0 END`.",
            "initialCode": "-- Corrige COUNT por SUM para evitar contar los ceros del ELSE\nSELECT rating,\n       COUNT(CASE WHEN length < 60 THEN 1 ELSE 0 END) AS cortas,\n       COUNT(CASE WHEN length >= 60 THEN 1 ELSE 0 END) AS no_cortas\nFROM film\nGROUP BY rating\nORDER BY rating ASC;",
            "expectedOutput": "rating,cortas,no_cortas\nG,21,157\nNC-17,21,189\nPG,22,172\nPG-13,21,202\nR,11,184",
            "referenceSolution": "SELECT rating,\n       SUM(CASE WHEN length < 60 THEN 1 ELSE 0 END) AS cortas,\n       SUM(CASE WHEN length >= 60 THEN 1 ELSE 0 END) AS no_cortas\nFROM film\nGROUP BY rating\nORDER BY rating::text ASC;",
            "mustContain": [
              "SUM(CASE WHEN length < 60 THEN 1 ELSE 0 END)",
              "SUM(CASE WHEN length >= 60 THEN 1 ELSE 0 END)"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l4-ex4",
            "title": "Ingresos comparados Q1 vs Q2 por empleado",
            "prompt": "Agrupa `payment` por `staff_id` (ordenado por `staff_id ASC`) y calcula en paralelo `ingresos_q1` (mes UTC entre `1` y `3`) e `ingresos_q2` (mes UTC entre `4` y `6`).",
            "hint": "Completa los filtros con `BETWEEN 1 AND 3` y `BETWEEN 4 AND 6`.",
            "initialCode": "SELECT staff_id,\n       SUM(amount) FILTER (WHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int ____) AS ingresos_q1,\n       SUM(amount) FILTER (WHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int ____) AS ingresos_q2\nFROM payment\nGROUP BY staff_id\nORDER BY staff_id ASC;",
            "expectedOutput": "staff_id,ingresos_q1,ingresos_q2\n1,12293.66,16515.44\n2,12379.95,16514.81",
            "referenceSolution": "SELECT staff_id,\n       SUM(amount) FILTER (WHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int BETWEEN 1 AND 3) AS ingresos_q1,\n       SUM(amount) FILTER (WHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int BETWEEN 4 AND 6) AS ingresos_q2\nFROM payment\nGROUP BY staff_id\nORDER BY staff_id ASC;",
            "mustContain": [
              "BETWEEN 1 AND 3",
              "BETWEEN 4 AND 6",
              "SUM(amount) FILTER"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Agrupación multidimensional: `ROLLUP`, `CUBE`, `GROUPING SETS` y `GROUPING()`",
      "previousTitles": [],
      "xpReward": 40,
      "content": {
        "context": "Generar múltiples niveles de subtotales y totales generales en una sola exploración de tabla mediante `ROLLUP`, `CUBE` y `GROUPING SETS`, distinguiendo nulos reales de nulos de subtotal con `GROUPING()`. En reportes ejecutivos de Pagila (como ventas por tienda y estado o por clasificación y tarifa), estas extensiones de `GROUP BY` reemplazan múltiples consultas unidas con `UNION ALL`.",
        "theory": "Un `GROUP BY a, b` tradicional devuelve únicamente el nivel más detallado `(a, b)`. PostgreSQL ofrece tres cláusulas analíticas dentro de `GROUP BY`:\n1. `ROLLUP(a, b)`: produce subtotales jerárquicos de izquierda a derecha: `(a, b)`, `(a)` y `()` (total general). Con `N` columnas genera `N + 1` niveles.\n2. `CUBE(a, b)`: calcula todas las combinaciones posibles (`2^N`): `(a, b)`, `(a)`, `(b)` y `()`.\n3. `GROUPING SETS ((a), (b), ())`: te permite elegir explícitamente qué agrupaciones exactas deseas sin calcular combinaciones que no necesites.\n\nEn las filas de subtotal o total general, las columnas omitidas aparecen como `NULL`. Para no confundir un `NULL` sintetizado por la agregación con un `NULL` real presente en los datos (como `rental.return_date IS NULL`), utiliza la función `GROUPING(col)`:\n- Devuelve `0` cuando la columna forma parte activa de esa fila de agrupación (valor real, incluso si es `NULL`).\n- Devuelve `1` cuando la columna fue colapsada para formar un subtotal o total.\n- En PostgreSQL puedes pasar múltiples columnas a `GROUPING(a, b)` para obtener una máscara entera equivalente al `GROUPING_ID` de otros motores (`0` detalle, `1` subtotal en `b`, `2` subtotal en `a`, `3` total general).\n\nPara mantener un orden determinista y legible en `psql --csv`, ordena primero por `GROUPING(col) ASC` y luego por `col ASC NULLS LAST`.",
        "comparison": "Asumir que todo `NULL` en el resultado de un `ROLLUP` es un subtotal: si la columna agrupada admite `NULL` en la tabla base, solo `GROUPING(col) = 1` garantiza que esa fila sea un subtotal.\nUsar `ORDER BY col ASC` sin `GROUPING(col)` ni `NULLS LAST`: los totales y subtotales pueden mezclarse de forma confusa con los datos reales o variar de posición relativa frente a nulos reales.\nEscribir `GROUPING_ID(a, b)` en PostgreSQL: el nombre estándar y válido en PostgreSQL es `GROUPING(a, b)`.",
        "instructions": "Para las películas de `film` con `rating IN ('G', 'PG')`, calcula `rating`, `rental_rate` y `COUNT(*) AS peliculas` usando `ROLLUP(rating, rental_rate)`. Ordena por `GROUPING(rating) ASC, rating ASC NULLS LAST, GROUPING(rental_rate) ASC, rental_rate ASC NULLS LAST`.",
        "initialCode": "SELECT rating, rental_rate, COUNT(*) AS peliculas\nFROM film\nWHERE rating IN ('G', 'PG')\nGROUP BY ____\nORDER BY GROUPING(rating) ASC, rating ASC NULLS LAST,\n         GROUPING(rental_rate) ASC, rental_rate ASC NULLS LAST;",
        "expectedOutput": "rating,rental_rate,peliculas\nG,0.99,64\nG,2.99,59\nG,4.99,55\nG,,178\nPG,0.99,62\nPG,2.99,64\nPG,4.99,68\nPG,,194\n,,372",
        "examples": [
          {
            "id": "sql-u5-l5-ejemplo-1",
            "title": "Subtotales jerárquicos de clientes por tienda y estado con `ROLLUP` y `GROUPING()`",
            "explanation": "Subtotales jerárquicos de clientes por tienda y estado con `ROLLUP` y `GROUPING()`",
            "code": "SELECT store_id, active,\n       COUNT(*) AS clientes,\n       GROUPING(store_id) AS grp_tienda,\n       GROUPING(active) AS grp_estado\nFROM customer\nGROUP BY ROLLUP(store_id, active)\nORDER BY GROUPING(store_id) ASC, store_id ASC NULLS LAST,\n         GROUPING(active) ASC, active ASC NULLS LAST;",
            "expectedOutput": "store_id,active,clientes,grp_tienda,grp_estado\n1,0,8,0,0\n1,1,318,0,0\n1,,326,0,1\n2,0,7,0,0\n2,1,266,0,0\n2,,273,0,1\n,,599,1,1"
          },
          {
            "id": "sql-u5-l5-ejemplo-2",
            "title": "Cubo completo `CUBE` de películas por `rating` (`G`, `R`) y `rental_rate` (`0.99`, `4.99`)",
            "explanation": "Cubo completo `CUBE` de películas por `rating` (`G`, `R`) y `rental_rate` (`0.99`, `4.99`)",
            "code": "SELECT rating, rental_rate,\n       COUNT(*) AS peliculas,\n       GROUPING(rating) AS grp_rating,\n       GROUPING(rental_rate) AS grp_tarifa\nFROM film\nWHERE rating IN ('G', 'R') AND rental_rate IN (0.99, 4.99)\nGROUP BY CUBE(rating, rental_rate)\nORDER BY GROUPING(rating) ASC, rating ASC NULLS LAST,\n         GROUPING(rental_rate) ASC, rental_rate ASC NULLS LAST;",
            "expectedOutput": "rating,rental_rate,peliculas,grp_rating,grp_tarifa\nG,0.99,64,0,0\nG,4.99,55,0,0\nG,,119,0,1\nR,0.99,70,0,0\nR,4.99,65,0,0\nR,,135,0,1\n,0.99,134,1,0\n,4.99,120,1,0\n,,254,1,1"
          }
        ],
        "exercises": [
          {
            "id": "sql-u5-l5-ex1",
            "title": "Subtotales por clasificación y tarifa con `ROLLUP`",
            "prompt": "Para las películas de `film` con `rating IN ('G', 'PG')`, calcula `rating`, `rental_rate` y `COUNT(*) AS peliculas` usando `ROLLUP(rating, rental_rate)`. Ordena por `GROUPING(rating) ASC, rating ASC NULLS LAST, GROUPING(rental_rate) ASC, rental_rate ASC NULLS LAST`.",
            "hint": "Completa `GROUP BY` con `ROLLUP(rating, rental_rate)`.",
            "initialCode": "SELECT rating, rental_rate, COUNT(*) AS peliculas\nFROM film\nWHERE rating IN ('G', 'PG')\nGROUP BY ____\nORDER BY GROUPING(rating) ASC, rating ASC NULLS LAST,\n         GROUPING(rental_rate) ASC, rental_rate ASC NULLS LAST;",
            "expectedOutput": "rating,rental_rate,peliculas\nG,0.99,64\nG,2.99,59\nG,4.99,55\nG,,178\nPG,0.99,62\nPG,2.99,64\nPG,4.99,68\nPG,,194\n,,372",
            "referenceSolution": "SELECT rating, rental_rate, COUNT(*) AS peliculas\nFROM film\nWHERE rating IN ('G', 'PG')\nGROUP BY ROLLUP(rating, rental_rate)\nORDER BY GROUPING(rating) ASC, rating ASC NULLS LAST,\n         GROUPING(rental_rate) ASC, rental_rate ASC NULLS LAST;",
            "mustContain": [
              "ROLLUP(rating, rental_rate)",
              "NULLS LAST",
              "rating IN ('G', 'PG')"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l5-ex2",
            "title": "Cubo de ingresos por empleado y mes con `CUBE`",
            "prompt": "Considerando solo pagos de `payment` en los meses `1` y `2` UTC (`EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int IN (1, 2)`), agrupa con `CUBE(staff_id, EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int)` para obtener `staff_id`, `mes` y `SUM(amount) AS ingresos`. Ordena con `GROUPING(...)` y `NULLS LAST`.",
            "hint": "Usa `CUBE(staff_id, EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int)` en `GROUP BY`.",
            "initialCode": "SELECT staff_id,\n       EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,\n       SUM(amount) AS ingresos\nFROM payment\nWHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int IN (1, 2)\nGROUP BY ____\nORDER BY GROUPING(staff_id) ASC, staff_id ASC NULLS LAST,\n         GROUPING(EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int) ASC,\n         mes ASC NULLS LAST;",
            "expectedOutput": "staff_id,mes,ingresos\n1,1,1547.48\n1,2,4880.28\n1,,6427.76\n2,1,1547.30\n2,2,5284.69\n2,,6831.99\n,1,3094.78\n,2,10164.97\n,,13259.75",
            "referenceSolution": "SELECT staff_id,\n       EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,\n       SUM(amount) AS ingresos\nFROM payment\nWHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int IN (1, 2)\nGROUP BY CUBE(staff_id, EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int)\nORDER BY GROUPING(staff_id) ASC, staff_id ASC NULLS LAST,\n         GROUPING(EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int) ASC,\n         mes ASC NULLS LAST;",
            "mustContain": [
              "CUBE(staff_id,",
              "EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int",
              "SUM(amount) AS ingresos"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l5-ex3",
            "title": "Distinguir `NULL` real de `NULL` de subtotal con `GROUPING()`",
            "prompt": "Para los registros de `rental` con `rental_id IN (1, 2, 11496, 11541)` (donde dos no tienen `return_date`), agrupa con `ROLLUP(staff_id, (return_date AT TIME ZONE 'UTC')::date)`. Proyecta `staff_id`, `(return_date AT TIME ZONE 'UTC')::date AS fecha_devolucion`, `COUNT(*) AS alquileres` y `GROUPING((return_date AT TIME ZONE 'UTC')::date) AS es_subtotal_fecha`. Ordena con `GROUPING(...)` y `NULLS LAST` para ver claramente primero los sin devolver (`0`) y luego el subtotal (`1`).",
            "hint": "Completa el alias `es_subtotal_fecha` con `GROUPING((return_date AT TIME ZONE 'UTC')::date)`.",
            "initialCode": "SELECT staff_id,\n       (return_date AT TIME ZONE 'UTC')::date AS fecha_devolucion,\n       COUNT(*) AS alquileres,\n       ____ AS es_subtotal_fecha\nFROM rental\nWHERE rental_id IN (1, 2, 11496, 11541)\nGROUP BY ROLLUP(staff_id, (return_date AT TIME ZONE 'UTC')::date)\nORDER BY GROUPING(staff_id) ASC, staff_id ASC NULLS LAST,\n         GROUPING((return_date AT TIME ZONE 'UTC')::date) ASC,\n         fecha_devolucion ASC NULLS LAST;",
            "expectedOutput": "staff_id,fecha_devolucion,alquileres,es_subtotal_fecha\n1,2022-05-26,1,0\n1,2022-05-28,1,0\n1,,2,0\n1,,4,1\n,,4,1",
            "referenceSolution": "SELECT staff_id,\n       (return_date AT TIME ZONE 'UTC')::date AS fecha_devolucion,\n       COUNT(*) AS alquileres,\n       GROUPING((return_date AT TIME ZONE 'UTC')::date) AS es_subtotal_fecha\nFROM rental\nWHERE rental_id IN (1, 2, 11496, 11541)\nGROUP BY ROLLUP(staff_id, (return_date AT TIME ZONE 'UTC')::date)\nORDER BY GROUPING(staff_id) ASC, staff_id ASC NULLS LAST,\n         GROUPING((return_date AT TIME ZONE 'UTC')::date) ASC,\n         fecha_devolucion ASC NULLS LAST;",
            "mustContain": [
              "GROUPING((return_date AT TIME ZONE 'UTC')::date)",
              "AS es_subtotal_fecha",
              "ROLLUP(staff_id,"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u5-l5-ex4",
            "title": "Conjuntos personalizados con `GROUPING SETS`",
            "prompt": "En `film`, calcula en una sola consulta los totales por `rating`, los totales por `rental_rate` y el total general `()`, sin mezclar combinaciones `(rating, rental_rate)`, usando `GROUPING SETS ((rating), (rental_rate), ())`. Proyecta `rating`, `rental_rate`, `COUNT(*) AS peliculas`, `GROUPING(rating) AS grp_rating` y `GROUPING(rental_rate) AS grp_tarifa`, ordenados por `grp_rating ASC, rating ASC NULLS LAST, grp_tarifa ASC, rental_rate ASC NULLS LAST`.",
            "hint": "Escribe `GROUPING SETS ((rating), (rental_rate), ())` después de `GROUP BY`.",
            "initialCode": "SELECT rating, rental_rate,\n       COUNT(*) AS peliculas,\n       GROUPING(rating) AS grp_rating,\n       GROUPING(rental_rate) AS grp_tarifa\nFROM film\nGROUP BY ____\nORDER BY grp_rating ASC, rating ASC NULLS LAST,\n         grp_tarifa ASC, rental_rate ASC NULLS LAST;",
            "expectedOutput": "rating,rental_rate,peliculas,grp_rating,grp_tarifa\nG,,178,0,1\nNC-17,,210,0,1\nPG,,194,0,1\nPG-13,,223,0,1\nR,,195,0,1\n,0.99,341,1,0\n,2.99,323,1,0\n,4.99,336,1,0\n,,1000,1,1",
            "referenceSolution": "SELECT rating, rental_rate,\n       COUNT(*) AS peliculas,\n       GROUPING(rating) AS grp_rating,\n       GROUPING(rental_rate) AS grp_tarifa\nFROM film\nGROUP BY GROUPING SETS ((rating), (rental_rate), ())\nORDER BY grp_rating ASC, rating::text ASC NULLS LAST,\n         grp_tarifa ASC, rental_rate ASC NULLS LAST;",
            "mustContain": [
              "GROUPING SETS",
              "((rating), (rental_rate), ())",
              "GROUPING(rating)",
              "GROUPING(rental_rate)"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Agregaciones y analítica de grupos",
    "description": "Evalúa conceptos y práctica ejecutable de Agregaciones y analítica de grupos. Aprobarlo otorga XP y desbloquea la unidad siguiente.",
    "xpReward": 70,
    "passingScore": 70,
    "theoryQuestions": [
      {
        "id": "sql-u5-q1",
        "prompt": "En una tabla con 5 filas cuyos valores de `return_date` son `'2022-05-01'`, `NULL`, `'2022-05-02'`, `NULL` y `'2022-05-01'`, ¿qué devuelven respectivamente `COUNT(*)`, `COUNT(return_date)` y `COUNT(DISTINCT return_date)`?",
        "options": [
          "`5`, `3`, `2`",
          "`5`, `5`, `3`",
          "`3`, `3`, `2`",
          "`5`, `2`, `2`"
        ],
        "correctIndex": 0,
        "explanation": "`COUNT(*)` cuenta las 5 filas; `COUNT(col)` omite los 2 `NULL` (`3`); `COUNT(DISTINCT col)` cuenta los 2 valores únicos no nulos."
      },
      {
        "id": "sql-u5-q2",
        "prompt": "¿En qué orden evalúa PostgreSQL las cláusulas de una consulta de resumen?",
        "options": [
          "`SELECT` → `FROM` → `WHERE` → `GROUP BY` → `HAVING`",
          "`FROM` → `GROUP BY` → `WHERE` → `HAVING` → `SELECT`",
          "`FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY`",
          "`WHERE` → `FROM` → `HAVING` → `GROUP BY` → `SELECT`"
        ],
        "correctIndex": 2,
        "explanation": "Primero se leen las tablas (`FROM`), luego se filtran filas (`WHERE`), se agrupa (`GROUP BY`), se filtran grupos (`HAVING`), se proyecta (`SELECT`) y finalmente se ordena (`ORDER BY`)."
      },
      {
        "id": "sql-u5-q3",
        "prompt": "¿Por qué falla la consulta `SELECT rating, COUNT(*) AS total FROM film GROUP BY rating HAVING total > 200;` en PostgreSQL?",
        "options": [
          "Porque `HAVING` no admite el operador `>`.",
          "Porque el alias `total` se define en `SELECT`, que se evalúa después de `HAVING`.",
          "Porque falta `WHERE`.",
          "Porque `COUNT(*)` no puede usarse en `HAVING`."
        ],
        "correctIndex": 1,
        "explanation": "Los alias declarados en la lista de `SELECT` aún no existen cuando se evalúa `HAVING`; debe escribirse `HAVING COUNT(*) > 200`."
      },
      {
        "id": "sql-u5-q4",
        "prompt": "Si ejecutas `SELECT store_id, active, COUNT(*) FROM customer GROUP BY store_id;`, ¿qué ocurre?",
        "options": [
          "PostgreSQL toma automáticamente el primer `active` de cada tienda.",
          "Devuelve `NULL` en la columna `active`.",
          "Devuelve una fila por cliente.",
          "Error: `customer.active` debe aparecer en `GROUP BY` o dentro de una función agregada."
        ],
        "correctIndex": 3,
        "explanation": "Toda columna no agregada del `SELECT` debe pertenecer al `GROUP BY` (o depender funcionalmente de una clave primaria allí incluida)."
      },
      {
        "id": "sql-u5-q5",
        "prompt": "¿Cuál de estas expresiones cuenta **correctamente** solo las películas con `length < 60`?",
        "options": [
          "`COUNT(CASE WHEN length < 60 THEN 1 ELSE 0 END)`",
          "`COUNT(*) FILTER (WHERE length < 60)`",
          "`SUM(CASE WHEN length < 60 THEN 1 ELSE 1 END)`",
          "`AVG(length < 60)`"
        ],
        "correctIndex": 1,
        "explanation": "`COUNT(*) FILTER (WHERE ...)` solo cuenta las filas donde el predicado es verdadero; `COUNT(CASE ... ELSE 0 END)` contaría también los ceros."
      },
      {
        "id": "sql-u5-q6",
        "prompt": "Al usar `GROUP BY ROLLUP(staff_id, fecha_devolucion)`, ¿qué indica exactamente `GROUPING(fecha_devolucion) = 0` en una fila donde `fecha_devolucion` aparece vacía (`NULL`)?",
        "options": [
          "Que esa fila es el total general de toda la tabla.",
          "Que `ROLLUP` omitió la columna `fecha_devolucion` para generar un subtotal.",
          "Que hubo un error de división por cero.",
          "Que `fecha_devolucion` forma parte del grupo actual y su valor real en los datos es `NULL` (no un subtotal)."
        ],
        "correctIndex": 3,
        "explanation": "`GROUPING(col)` devuelve `0` cuando la columna participa activamente en la agrupación (por lo que un `NULL` visible proviene de los datos reales) y `1` cuando `ROLLUP`/`CUBE`/`GROUPING SETS` colapsaron esa columna en un subtotal."
      }
    ],
    "practicalTasks": [
      {
        "id": "sql-u5-p1",
        "title": "Clasificaciones con volumen alto de películas de tarifa media/alta",
        "prompt": "Considerando solo películas de `film` con `rental_rate >= 2.99`, agrupa por `rating` y quédate con los grupos que tengan al menos `130` películas (`HAVING COUNT(*) >= 130`). Muestra `rating`, `COUNT(*) AS peliculas` y `COUNT(*) FILTER (WHERE length >= 150) AS largas`, ordenados por `rating ASC`.",
        "hint": "Usa `COUNT(*) FILTER (WHERE length >= 150)` en el `SELECT`, `rental_rate >= 2.99` en `WHERE` y `COUNT(*) >= 130` en `HAVING`.",
        "initialCode": "SELECT rating,\n       COUNT(*) AS peliculas,\n       ____ AS largas\nFROM film\nWHERE ____\nGROUP BY rating\nHAVING ____\nORDER BY rating ASC;",
        "expectedOutput": "rating,peliculas,largas\nNC-17,137,31\nPG,132,33\nPG-13,151,49",
        "referenceSolution": "SELECT rating,\n       COUNT(*) AS peliculas,\n       COUNT(*) FILTER (WHERE length >= 150) AS largas\nFROM film\nWHERE rental_rate >= 2.99\nGROUP BY rating\nHAVING COUNT(*) >= 130\nORDER BY rating::text ASC;",
        "mustContain": [
          "WHERE rental_rate >= 2.99",
          "GROUP BY rating",
          "HAVING COUNT(*) >= 130",
          "FILTER (WHERE length >= 150)"
        ],
        "mustNotContain": []
      },
      {
        "id": "sql-u5-p2",
        "title": "Clientes de mayor gasto histórico",
        "prompt": "Consulta `payment` agrupando por `customer_id` para obtener `customer_id`, `COUNT(*) AS pagos` y `SUM(amount) AS total_gastado` de los clientes cuyo gasto acumulado sea mayor o igual a `190`, ordenados por `total_gastado DESC, customer_id ASC`.",
        "hint": "Agrupa por `customer_id`, filtra `HAVING SUM(amount) >= 190` y ordena por `total_gastado DESC, customer_id ASC`.",
        "initialCode": "SELECT customer_id, COUNT(*) AS pagos, SUM(amount) AS total_gastado\nFROM payment\nGROUP BY ____\nHAVING ____\nORDER BY ____;",
        "expectedOutput": "customer_id,pagos,total_gastado\n526,45,221.55\n148,46,216.54\n144,42,195.58\n137,39,194.61\n178,39,194.61",
        "referenceSolution": "SELECT customer_id, COUNT(*) AS pagos, SUM(amount) AS total_gastado\nFROM payment\nGROUP BY customer_id\nHAVING SUM(amount) >= 190\nORDER BY total_gastado DESC, customer_id ASC\nLIMIT 5;",
        "mustContain": [
          "GROUP BY customer_id",
          "HAVING SUM(amount) >= 190",
          "total_gastado DESC",
          "customer_id ASC"
        ],
        "mustNotContain": []
      },
      {
        "id": "sql-u5-p3",
        "title": "Resumen de clientes por tienda y estado con `GROUPING SETS`",
        "prompt": "Consulta `customer` usando `GROUPING SETS ((store_id), (active), ())` para proyectar `store_id`, `active`, `COUNT(*) AS clientes`, `GROUPING(store_id) AS grp_tienda` y `GROUPING(active) AS grp_estado`. Ordena por `grp_tienda ASC, store_id ASC NULLS LAST, grp_estado ASC, active ASC NULLS LAST`.",
        "hint": "Usa `GROUPING(store_id)`, `GROUPING(active)` y `GROUPING SETS ((store_id), (active), ())`.",
        "initialCode": "SELECT store_id, active,\n       COUNT(*) AS clientes,\n       ____ AS grp_tienda,\n       ____ AS grp_estado\nFROM customer\nGROUP BY ____\nORDER BY grp_tienda ASC, store_id ASC NULLS LAST,\n         grp_estado ASC, active ASC NULLS LAST;",
        "expectedOutput": "store_id,active,clientes,grp_tienda,grp_estado\n1,,326,0,1\n2,,273,0,1\n,0,15,1,0\n,1,584,1,0\n,,599,1,1",
        "referenceSolution": "SELECT store_id, active,\n       COUNT(*) AS clientes,\n       GROUPING(store_id) AS grp_tienda,\n       GROUPING(active) AS grp_estado\nFROM customer\nGROUP BY GROUPING SETS ((store_id), (active), ())\nORDER BY grp_tienda ASC, store_id ASC NULLS LAST,\n         grp_estado ASC, active ASC NULLS LAST;",
        "mustContain": [
          "GROUPING SETS ((store_id), (active), ())",
          "GROUPING(store_id)",
          "GROUPING(active)",
          "NULLS LAST"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
data.lessons.forEach((lesson, index) => { lesson.type = index === 0 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED; });
export const unit5: SectionSeed = data;
