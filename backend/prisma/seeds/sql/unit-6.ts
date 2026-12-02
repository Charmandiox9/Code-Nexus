import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

const data = {
  "concept": {
    "slug": "subconsultas-y-cte",
    "previousSlugs": [
      "subqueries-advanced"
    ],
    "title": "Subconsultas, CTEs y conjuntos",
    "description": "Descompón consultas con subconsultas, CTEs y recursividad.",
    "orderIndex": 6
  },
  "lessons": [
    {
      "title": "Subconsultas escalares e `IN` dinámico",
      "previousTitle": "Usar subconsultas para resolver preguntas",
      "previousTitles": [
        "Usar subconsultas para resolver preguntas",
        "Combinando Consultas",
        "Filtrar con una subconsulta en WHERE",
        "Subconsultas en la Cláusula WHERE",
        "Incluir un valor calculado con una subconsulta",
        "Subconsultas en la Cláusula SELECT",
        "Combinar filtros y subconsultas",
        "Misión: Reportes Complejos"
      ],
      "xpReward": 40,
      "content": {
        "context": "Anidar consultas dentro de `WHERE` y `SELECT` para comparar filas contra métricas dinámicas (máximos, mínimos, promedios) y filtrar pertenencia contra listas calculadas con `IN`. A diferencia de un número fijo escrito a mano, una subconsulta recalcula el umbral automáticamente cuando cambian los datos.",
        "theory": "Una subconsulta es una consulta `SELECT` encerrada entre paréntesis dentro de otra consulta. Según cuántas filas y columnas devuelva, se clasifica en:\n- Subconsulta escalar (1 fila × 1 columna): puede usarse con operadores de comparación (`=`, `>`, `<`) en `WHERE` o como columna calculada en `SELECT`. Por ejemplo, `WHERE length = (SELECT MAX(length) FROM film)` conserva todas las películas que empatan en la duración máxima, algo que `ORDER BY length DESC LIMIT 1` no logra.\n- Subconsulta de columna / lista (N filas × 1 columna): se combina con `IN` (`WHERE film_id IN (SELECT film_id FROM film_category ...)`).\n\nLa subconsulta interna no correlacionada se ejecuta de manera independiente y entrega su resultado a la consulta externa.",
        "comparison": "Usar `=` con una subconsulta que devuelve más de una fila produce el error en tiempo de ejecución `more than one row returned by a subquery used as an expression`. Usa `IN` para listas.\nEscribir `ORDER BY length DESC LIMIT 1` cuando el requisito pide «todas las películas más largas»: el `LIMIT 1` descarta los empates.",
        "instructions": "Selecciona `film_id`, `title` y `length` de todas las películas cuya duración sea igual al mínimo global de `film`, ordenadas por `film_id ASC`.",
        "initialCode": "SELECT film_id, title, length\nFROM film\nWHERE length = (____)\nORDER BY film_id ASC;",
        "expectedOutput": "film_id,title,length\n15,ALIEN CENTER,46\n469,IRON MOON,46\n504,KWAI HOMEWARD,46\n505,LABYRINTH LEAGUE,46\n730,RIDGEMONT SUBMARINE,46",
        "examples": [
          {
            "id": "sql-u6-l1-ejemplo-1",
            "title": "Conservar todos los empates del máximo con subconsulta escalar",
            "explanation": "Conservar todos los empates del máximo con subconsulta escalar",
            "code": "SELECT film_id, title, length\nFROM film\nWHERE length = (SELECT MAX(length) FROM film)\nORDER BY film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,title,length\n141,CHICAGO NORTH,185\n182,CONTROL ANTHEM,185\n212,DARN FORRESTER,185\n349,GANGS PRIDE,185\n426,HOME PITY,185"
          },
          {
            "id": "sql-u6-l1-ejemplo-2",
            "title": "Subconsultas anidadas con `IN` y `=` para filtrar documentales",
            "explanation": "Subconsultas anidadas con `IN` y `=` para filtrar documentales",
            "code": "SELECT film_id, title, rental_rate\nFROM film\nWHERE film_id IN (\n  SELECT film_id\n  FROM film_category\n  WHERE category_id = (SELECT category_id FROM category WHERE name = 'Documentary')\n)\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title,rental_rate\n4,AFFAIR PREJUDICE,2.99\n12,ALASKA PHANTOM,0.99\n20,AMELIE HELLFIGHTERS,4.99\n23,ANACONDA CONFESSIONS,0.99"
          }
        ],
        "exercises": [
          {
            "id": "sql-u6-l1-ex1",
            "title": "Todas las películas de menor duración",
            "prompt": "Selecciona `film_id`, `title` y `length` de todas las películas cuya duración sea igual al mínimo global de `film`, ordenadas por `film_id ASC`.",
            "hint": "Escribe `SELECT MIN(length) FROM film` dentro de los paréntesis.",
            "initialCode": "SELECT film_id, title, length\nFROM film\nWHERE length = (____)\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,title,length\n15,ALIEN CENTER,46\n469,IRON MOON,46\n504,KWAI HOMEWARD,46\n505,LABYRINTH LEAGUE,46\n730,RIDGEMONT SUBMARINE,46",
            "referenceSolution": "SELECT film_id, title, length\nFROM film\nWHERE length = (SELECT MIN(length) FROM film)\nORDER BY film_id ASC;",
            "mustContain": [
              "SELECT MIN(length) FROM film",
              "WHERE length ="
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u6-l1-ex2",
            "title": "Películas por encima del costo promedio de reposición",
            "prompt": "Lista `film_id`, `title` y `replacement_cost` de las 5 primeras películas cuyo `replacement_cost` sea estrictamente mayor que el promedio de toda la tabla `film`, ordenadas por `film_id ASC`.",
            "hint": "La subconsulta escalar es `SELECT AVG(replacement_cost) FROM film`.",
            "initialCode": "SELECT film_id, title, replacement_cost\nFROM film\nWHERE replacement_cost > (____)\nORDER BY film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,title,replacement_cost\n1,ACADEMY DINOSAUR,20.99\n4,AFFAIR PREJUDICE,26.99\n5,AFRICAN EGG,22.99\n7,AIRPLANE SIERRA,28.99\n9,ALABAMA DEVIL,21.99",
            "referenceSolution": "SELECT film_id, title, replacement_cost\nFROM film\nWHERE replacement_cost > (SELECT AVG(replacement_cost) FROM film)\nORDER BY film_id ASC\nLIMIT 5;",
            "mustContain": [
              "SELECT AVG(replacement_cost) FROM film",
              "LIMIT 5"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u6-l1-ex3",
            "title": "Reparar operador `=` ante subconsulta de múltiples filas",
            "prompt": "La consulta intenta contar cuántas películas únicas pertenecen a `'Action'` o `'Comedy'`, pero falla porque `category_id = (...)` recibe 2 filas (`1` y `5`). Cambia el operador para aceptar la lista devuelta.",
            "hint": "Cambia `category_id = (` por `category_id IN (`.",
            "initialCode": "-- Corrige el operador para admitir múltiples category_id\nSELECT COUNT(DISTINCT film_id) AS peliculas_accion_comedia\nFROM film_category\nWHERE category_id = (\n  SELECT category_id\n  FROM category\n  WHERE name IN ('Action', 'Comedy')\n);",
            "expectedOutput": "peliculas_accion_comedia\n280",
            "referenceSolution": "SELECT COUNT(DISTINCT film_id) AS peliculas_accion_comedia\nFROM film_category\nWHERE category_id IN (\n  SELECT category_id\n  FROM category\n  WHERE name IN ('Action', 'Comedy')\n);",
            "mustContain": [
              "category_id IN (",
              "COUNT(DISTINCT film_id)"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u6-l1-ex4",
            "title": "Desviación respecto al promedio global en `SELECT`",
            "prompt": "Para las películas con `film_id <= 4` ordenadas por `film_id ASC`, muestra `film_id`, `length` y `diff_promedio`: la diferencia entre `length` y el promedio global redondeado a 2 decimales `(SELECT ROUND(AVG(length), 2) FROM film)`.",
            "hint": "Pon `SELECT ROUND(AVG(length), 2) FROM film` dentro del paréntesis tras `length -`.",
            "initialCode": "SELECT film_id, length,\n       length - (____) AS diff_promedio\nFROM film\nWHERE film_id <= 4\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,length,diff_promedio\n1,86,-29.27\n2,48,-67.27\n3,50,-65.27\n4,117,1.73",
            "referenceSolution": "SELECT film_id, length,\n       length - (SELECT ROUND(AVG(length), 2) FROM film) AS diff_promedio\nFROM film\nWHERE film_id <= 4\nORDER BY film_id ASC;",
            "mustContain": [
              "SELECT ROUND(AVG(length), 2) FROM film",
              "AS diff_promedio"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Subconsultas correlacionadas y `EXISTS`",
      "previousTitles": [],
      "xpReward": 45,
      "content": {
        "context": "Escribir subconsultas correlacionadas que dependen de cada fila externa (por ejemplo, comparar cada película contra el promedio de su propio `rating`) y dominar `EXISTS` / `NOT EXISTS` para comprobar presencia o ausencia sin caer en la trampa de `NOT IN` con valores `NULL`.",
        "theory": "En una subconsulta correlacionada, la consulta interna hace referencia a una columna de la tabla externa:\n```sql\nSELECT f.film_id, f.title, f.rating, f.length\nFROM film f\nWHERE f.length > (\n  SELECT AVG(f2.length)\n  FROM film f2\n  WHERE f2.rating = f.rating\n);\n```\nAquí, `f2.rating = f.rating` calcula un promedio específico para la clasificación de la fila `f` actual.\n\nEl operador booleano `EXISTS (subconsulta)` devuelve `TRUE` tan pronto encuentra al menos una fila coincidente (haciendo cortocircuito), y `NOT EXISTS` devuelve `TRUE` cuando no hay ninguna coincidencia. A diferencia de `NOT IN`, `NOT EXISTS` es completamente inmune a valores `NULL`: si la subconsulta de un `NOT IN` contiene aunque sea un solo `NULL`, `x NOT IN (1, 2, NULL)` evalúa a `UNKNOWN` para todas las filas y devuelve 0 resultados.",
        "comparison": "Usar `NOT IN (SELECT ...)` sobre columnas que pueden tener `NULL` (como `film.original_language_id` o `rental.return_date`): silencia toda la consulta devolviendo 0 filas. Usa siempre `NOT EXISTS`.\nOlvidar usar alias distintos (`f` y `f2`) o escribir `f2.rating = f2.rating` en la subconsulta correlacionada: rompe la correlación y compara contra el promedio global.",
        "instructions": "Lista `c.category_id` y `c.name` de las primeras 5 categorías (ordenadas por `c.category_id ASC`) donde exista al menos una película con `rating = 'NC-17'`.",
        "initialCode": "SELECT c.category_id, c.name\nFROM category c\nWHERE ____ (\n  SELECT 1\n  FROM film_category fc\n  INNER JOIN film f ON fc.film_id = f.film_id\n  WHERE fc.category_id = c.category_id\n    AND f.rating = 'NC-17'\n)\nORDER BY c.category_id ASC\nLIMIT 5;",
        "expectedOutput": "category_id,name\n1,Action\n2,Animation\n3,Children\n4,Classics\n5,Comedy",
        "examples": [
          {
            "id": "sql-u6-l2-ejemplo-1",
            "title": "Películas más largas que el promedio de su propia clasificación",
            "explanation": "Películas más largas que el promedio de su propia clasificación",
            "code": "SELECT f.film_id, f.title, f.rating, f.length\nFROM film f\nWHERE f.length > (\n  SELECT AVG(f2.length)\n  FROM film f2\n  WHERE f2.rating = f.rating\n)\nORDER BY f.film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,title,rating,length\n4,AFFAIR PREJUDICE,G,117\n5,AFRICAN EGG,G,130\n6,AGENT TRUMAN,PG,169\n11,ALAMO VIDEOTAPE,G,126\n12,ALASKA PHANTOM,PG,136"
          },
          {
            "id": "sql-u6-l2-ejemplo-2",
            "title": "Anti-join seguro con `NOT EXISTS` para películas sin inventario",
            "explanation": "Anti-join seguro con `NOT EXISTS` para películas sin inventario",
            "code": "SELECT f.film_id, f.title\nFROM film f\nWHERE NOT EXISTS (\n  SELECT 1\n  FROM inventory i\n  WHERE i.film_id = f.film_id\n)\nORDER BY f.film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,title\n14,ALICE FANTASIA\n33,APOLLO TEEN\n36,ARGONAUTS TOWN\n38,ARK RIDGEMONT\n41,ARSENIC INDEPENDENCE"
          }
        ],
        "exercises": [
          {
            "id": "sql-u6-l2-ex1",
            "title": "Categorías con presencia de clasificación `'NC-17'`",
            "prompt": "Lista `c.category_id` y `c.name` de las primeras 5 categorías (ordenadas por `c.category_id ASC`) donde exista al menos una película con `rating = 'NC-17'`.",
            "hint": "Completa con `EXISTS`.",
            "initialCode": "SELECT c.category_id, c.name\nFROM category c\nWHERE ____ (\n  SELECT 1\n  FROM film_category fc\n  INNER JOIN film f ON fc.film_id = f.film_id\n  WHERE fc.category_id = c.category_id\n    AND f.rating = 'NC-17'\n)\nORDER BY c.category_id ASC\nLIMIT 5;",
            "expectedOutput": "category_id,name\n1,Action\n2,Animation\n3,Children\n4,Classics\n5,Comedy",
            "referenceSolution": "SELECT c.category_id, c.name\nFROM category c\nWHERE EXISTS (\n  SELECT 1\n  FROM film_category fc\n  INNER JOIN film f ON fc.film_id = f.film_id\n  WHERE fc.category_id = c.category_id\n    AND f.rating = 'NC-17'\n)\nORDER BY c.category_id ASC\nLIMIT 5;",
            "mustContain": [
              "EXISTS (",
              "fc.category_id = c.category_id",
              "f.rating = 'NC-17'"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u6-l2-ex2",
            "title": "Página 2 de películas sin inventario usando `NOT EXISTS`",
            "prompt": "Obtén `f.film_id` y `f.title` de las películas sin copias en `inventory`, ordenadas por `f.film_id ASC`, saltando las 5 primeras (`OFFSET 5`) y mostrando las siguientes 5 (`LIMIT 5`).",
            "hint": "Usa `NOT EXISTS` y dentro `i.film_id = f.film_id`.",
            "initialCode": "SELECT f.film_id, f.title\nFROM film f\nWHERE ____ (\n  SELECT 1 FROM inventory i WHERE ____\n)\nORDER BY f.film_id ASC\nLIMIT 5 OFFSET 5;",
            "expectedOutput": "film_id,title\n87,BOONDOCK BALLROOM\n108,BUTCH PANTHER\n128,CATCH AMISTAD\n144,CHINATOWN GLADIATOR\n148,CHOCOLATE DUCK",
            "referenceSolution": "SELECT f.film_id, f.title\nFROM film f\nWHERE NOT EXISTS (\n  SELECT 1 FROM inventory i WHERE i.film_id = f.film_id\n)\nORDER BY f.film_id ASC\nLIMIT 5 OFFSET 5;",
            "mustContain": [
              "NOT EXISTS",
              "i.film_id = f.film_id",
              "LIMIT 5 OFFSET 5"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u6-l2-ex3",
            "title": "Sustituir `NOT IN` riesgoso por `NOT EXISTS`",
            "prompt": "Queremos listar las 5 primeras películas `'PG-13'` que no están en `inventory`. La consulta actual usa `NOT IN (SELECT original_language_id ...)` por error de diseño y devuelve 0 filas debido a los `NULL`. Reescribe el filtro usando `NOT EXISTS` contra `inventory`.",
            "hint": "Usa `AND NOT EXISTS (SELECT 1 FROM inventory i WHERE i.film_id = f.film_id)`.",
            "initialCode": "-- Reemplaza el NOT IN defectuoso por NOT EXISTS sobre inventory\nSELECT f.film_id, f.title\nFROM film f\nWHERE f.rating = 'PG-13'\n  AND f.film_id NOT IN (SELECT original_language_id FROM film)\nORDER BY f.film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,title\n33,APOLLO TEEN\n36,ARGONAUTS TOWN\n108,BUTCH PANTHER\n325,FLOATS GARDEN\n642,ORDER BETRAYED",
            "referenceSolution": "SELECT f.film_id, f.title\nFROM film f\nWHERE f.rating = 'PG-13'\n  AND NOT EXISTS (SELECT 1 FROM inventory i WHERE i.film_id = f.film_id)\nORDER BY f.film_id ASC\nLIMIT 5;",
            "mustContain": [
              "NOT EXISTS",
              "FROM inventory",
              "f.rating = 'PG-13'"
            ],
            "mustNotContain": [
              "NOT IN"
            ]
          },
          {
            "id": "sql-u6-l2-ex4",
            "title": "Subconsulta correlacionada acotada por ID",
            "prompt": "Selecciona `f.film_id`, `f.title`, `f.rating` y `f.length` de las películas con `f.film_id <= 12` cuya duración supere el promedio de duración de todas las películas con su mismo `rating`, ordenadas por `f.film_id ASC`.",
            "hint": "La subconsulta interna es `SELECT AVG(f2.length) FROM film f2 WHERE f2.rating = f.rating`.",
            "initialCode": "SELECT f.film_id, f.title, f.rating, f.length\nFROM film f\nWHERE f.film_id <= 12\n  AND f.length > (____)\nORDER BY f.film_id ASC;",
            "expectedOutput": "film_id,title,rating,length\n4,AFFAIR PREJUDICE,G,117\n5,AFRICAN EGG,G,130\n6,AGENT TRUMAN,PG,169\n11,ALAMO VIDEOTAPE,G,126\n12,ALASKA PHANTOM,PG,136",
            "referenceSolution": "SELECT f.film_id, f.title, f.rating, f.length\nFROM film f\nWHERE f.film_id <= 12\n  AND f.length > (SELECT AVG(f2.length) FROM film f2 WHERE f2.rating = f.rating)\nORDER BY f.film_id ASC;",
            "mustContain": [
              "AVG(",
              "f2.rating = f.rating",
              "f.film_id <= 12"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "CTEs encadenadas y operaciones de conjuntos",
      "previousTitle": "Dividir una consulta en etapas con CTE",
      "previousTitles": [
        "Dividir una consulta en etapas con CTE"
      ],
      "xpReward": 45,
      "content": {
        "context": "Estructurar consultas complejas por etapas legibles usando Expresiones de Tabla Comunes (`WITH ... AS (...)`) encadenadas y combinar conjuntos completos de resultados mediante `UNION`, `UNION ALL`, `INTERSECT` y `EXCEPT`. En análisis reales, descomponer un reporte en pasos nombrados facilita auditar y mantener la lógica.",
        "theory": "Una CTE (*Common Table Expression*) se define al principio de la consulta con `WITH nombre AS (SELECT ...)` y actúa como una tabla temporal válida únicamente durante esa sentencia. Puedes encadenar varias CTEs separadas por comas:\n```sql\nWITH paso_1 AS (...),\n     paso_2 AS (SELECT ... FROM paso_1 ...)\nSELECT ... FROM paso_2;\n```\nCada etapa posterior puede consultar a cualquiera de las anteriores, evitando subconsultas profundamente anidadas.\n\nPor otra parte, los operadores de conjuntos combinan verticalmente las filas de dos consultas `SELECT` compatibles (mismo número de columnas y tipos compatibles en el mismo orden):\n- `UNION`: une ambos resultados y elimina duplicados.\n- `UNION ALL`: une ambos resultados conservando duplicados (más rápido cuando no necesitas deduplicar).\n- `INTERSECT`: devuelve solo las filas presentes en ambos resultados.\n- `EXCEPT`: devuelve las filas del primer conjunto que no aparecen en el segundo (por ejemplo, `SELECT film_id FROM film EXCEPT SELECT film_id FROM inventory`).",
        "comparison": "Intentar hacer `UNION` entre dos `SELECT` con distinto número de columnas o tipos incompatibles (texto vs entero).\nPoner `ORDER BY` en el primer `SELECT` de un `UNION`/`EXCEPT` sin paréntesis: en operadores de conjuntos, el `ORDER BY` y `LIMIT` finales van al término de toda la combinación y ordenan el conjunto completo.",
        "instructions": "Define una CTE llamada `peliculas_largas` con `film_id` y `rating` de `film` donde `length >= 180`. Luego consulta esa CTE agrupando por `rating` para mostrar `rating` y `COUNT(*) AS cantidad`, ordenado por `rating ASC`.",
        "initialCode": "WITH peliculas_largas AS (\n  SELECT film_id, rating\n  FROM film\n  WHERE ____\n)\nSELECT rating, COUNT(*) AS cantidad\nFROM ____\nGROUP BY rating\nORDER BY rating ASC;",
        "expectedOutput": "rating,cantidad\nG,10\nNC-17,11\nPG,4\nPG-13,12\nR,9",
        "examples": [
          {
            "id": "sql-u6-l3-ejemplo-1",
            "title": "Dos CTEs encadenadas para clientes sobre el gasto promedio",
            "explanation": "Dos CTEs encadenadas para clientes sobre el gasto promedio",
            "code": "WITH gasto_cliente AS (\n  SELECT customer_id, SUM(amount) AS total_gastado\n  FROM payment\n  GROUP BY customer_id\n),\npromedio AS (\n  SELECT AVG(total_gastado) AS media\n  FROM gasto_cliente\n)\nSELECT g.customer_id, g.total_gastado\nFROM gasto_cliente g, promedio p\nWHERE g.total_gastado > p.media\nORDER BY g.total_gastado DESC, g.customer_id ASC\nLIMIT 5;",
            "expectedOutput": "customer_id,total_gastado\n526,221.55\n148,216.54\n144,195.58\n137,194.61\n178,194.61"
          },
          {
            "id": "sql-u6-l3-ejemplo-2",
            "title": "Diferencia de conjuntos con `EXCEPT`",
            "explanation": "Diferencia de conjuntos con `EXCEPT`",
            "code": "SELECT film_id FROM film\nEXCEPT\nSELECT film_id FROM inventory\nORDER BY film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id\n14\n33\n36\n38\n41"
          }
        ],
        "exercises": [
          {
            "id": "sql-u6-l3-ex1",
            "title": "CTE de películas épicas agrupada por clasificación",
            "prompt": "Define una CTE llamada `peliculas_largas` con `film_id` y `rating` de `film` donde `length >= 180`. Luego consulta esa CTE agrupando por `rating` para mostrar `rating` y `COUNT(*) AS cantidad`, ordenado por `rating ASC`.",
            "hint": "Pon `length >= 180` dentro de la CTE y `FROM peliculas_largas` en el `SELECT` final.",
            "initialCode": "WITH peliculas_largas AS (\n  SELECT film_id, rating\n  FROM film\n  WHERE ____\n)\nSELECT rating, COUNT(*) AS cantidad\nFROM ____\nGROUP BY rating\nORDER BY rating ASC;",
            "expectedOutput": "rating,cantidad\nG,10\nNC-17,11\nPG,4\nPG-13,12\nR,9",
            "referenceSolution": "WITH peliculas_largas AS (\n  SELECT film_id, rating\n  FROM film\n  WHERE length >= 180\n)\nSELECT rating, COUNT(*) AS cantidad\nFROM peliculas_largas\nGROUP BY rating\nORDER BY rating ASC;",
            "mustContain": [
              "WITH peliculas_largas AS",
              "length >= 180",
              "FROM peliculas_largas"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u6-l3-ex2",
            "title": "Películas faltantes en inventario con `EXCEPT` paginado",
            "prompt": "Usa `EXCEPT` entre los `film_id` de `film` y los `film_id` de `inventory`. Ordena por `film_id ASC`, salta las primeras 5 filas (`OFFSET 5`) y devuelve las siguientes 5 (`LIMIT 5`).",
            "hint": "El operador entre ambas consultas es `EXCEPT`.",
            "initialCode": "SELECT film_id FROM film\n____\nSELECT film_id FROM inventory\nORDER BY film_id ASC\nLIMIT 5 OFFSET 5;",
            "expectedOutput": "film_id\n87\n108\n128\n144\n148",
            "referenceSolution": "SELECT film_id FROM film\nEXCEPT\nSELECT film_id FROM inventory\nORDER BY film_id ASC\nLIMIT 5 OFFSET 5;",
            "mustContain": [
              "EXCEPT",
              "ORDER BY film_id ASC",
              "LIMIT 5 OFFSET 5"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u6-l3-ex3",
            "title": "Reparar intersección de clientes frecuentes y de alto gasto",
            "prompt": "Queremos los `customer_id` que cumplen **ambas** condiciones: tener al menos `42` alquileres en `rental` y haber gastado al menos `190` en `payment`. La consulta actual falla porque la segunda rama proyecta dos columnas en lugar de una. Corrígela para devolver solo `customer_id` ordenado ascendentemente.",
            "hint": "Elimina `, SUM(amount)` de la segunda lista `SELECT` para que ambas ramas proyecten únicamente `customer_id`.",
            "initialCode": "-- Corrige las columnas para que INTERSECT sea válido\nSELECT customer_id FROM rental GROUP BY customer_id HAVING COUNT(*) >= 42\nINTERSECT\nSELECT customer_id, SUM(amount) FROM payment GROUP BY customer_id HAVING SUM(amount) >= 190\nORDER BY customer_id ASC;",
            "expectedOutput": "customer_id\n144\n148\n526",
            "referenceSolution": "SELECT customer_id FROM rental GROUP BY customer_id HAVING COUNT(*) >= 42\nINTERSECT\nSELECT customer_id, SUM(amount) FROM payment GROUP BY customer_id HAVING SUM(amount) >= 190\nORDER BY customer_id ASC;",
            "mustContain": [
              "INTERSECT",
              "HAVING COUNT(*) >= 42",
              "HAVING SUM(amount) >= 190"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u6-l3-ex4",
            "title": "Clientes élite con dos CTEs encadenadas",
            "prompt": "Crea una primera CTE `gasto` (`customer_id`, `SUM(amount) AS total_gastado` en `payment`) y una segunda CTE `umbral` (`AVG(total_gastado) * 1.8 AS meta` leyendo de `gasto`). En el `SELECT` final, devuelve `g.customer_id` y `g.total_gastado` cuando `g.total_gastado >= u.meta`, ordenados por `g.total_gastado DESC, g.customer_id ASC` (`LIMIT 5`).",
            "hint": "Calcula `AVG(total_gastado) * 1.8` en `umbral` y filtra `g.total_gastado >= u.meta`.",
            "initialCode": "WITH gasto AS (\n  SELECT customer_id, SUM(amount) AS total_gastado\n  FROM payment\n  GROUP BY customer_id\n),\numbral AS (\n  SELECT ____ AS meta\n  FROM gasto\n)\nSELECT g.customer_id, g.total_gastado\nFROM gasto g\nCROSS JOIN umbral u\nWHERE ____\nORDER BY g.total_gastado DESC, g.customer_id ASC\nLIMIT 5;",
            "expectedOutput": "customer_id,total_gastado\n526,221.55\n148,216.54",
            "referenceSolution": "WITH gasto AS (\n  SELECT customer_id, SUM(amount) AS total_gastado\n  FROM payment\n  GROUP BY customer_id\n),\numbral AS (\n  SELECT AVG(total_gastado) * 1.8 AS meta\n  FROM gasto\n)\nSELECT g.customer_id, g.total_gastado\nFROM gasto g\nCROSS JOIN umbral u\nWHERE g.total_gastado >= u.meta\nORDER BY g.total_gastado DESC, g.customer_id ASC\nLIMIT 5;",
            "mustContain": [
              "AVG(total_gastado) * 1.8",
              "CROSS JOIN umbral",
              "g.total_gastado >= u.meta"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "CTEs recursivas (`WITH RECURSIVE`) para series, calendarios y conteo sin huecos",
      "previousTitles": [],
      "xpReward": 45,
      "content": {
        "context": "Construir series numéricas y calendarios continuos mediante `WITH RECURSIVE`, y cruzarlos con `LEFT JOIN` sobre `rental` o `payment` (`AT TIME ZONE 'UTC'`) para reportar días, meses o tramos sin perder los periodos con actividad cero. En Pagila, `rental` carece de alquileres en los meses 1, 3 y 4 y en varios días intermedios de 2022; un `GROUP BY` directo omitiría esos huecos.",
        "theory": "Una CTE recursiva (`WITH RECURSIVE nombre AS (...)`) permite que una consulta se referencie a sí misma paso a paso y consta siempre de tres piezas obligatorias:\n1. Caso base (término no recursivo): genera la primera fila o semilla (por ejemplo, `SELECT 1 AS mes` o `SELECT DATE '2022-01-20' AS fecha`).\n2. Operador `UNION ALL` (o `UNION` para evitar duplicados): separa el caso base del paso iterativo.\n3. Paso recursivo con cota de parada (`WHERE`): lee la propia CTE `nombre`, avanza el valor (`mes + 1` o `fecha + 1`) y detiene la recursión con `WHERE mes < 7` o `WHERE fecha < DATE '2022-01-25'`.\n\nUna vez generada la serie completa, la combinas con `LEFT JOIN` contra la tabla transaccional (`rental`, `payment`, `film`) para conservar todas las fechas o niveles aunque no haya coincidencias:\n- Usa `COUNT(r.rental_id)` (nunca `COUNT(*)`) y `COALESCE(SUM(p.amount), 0.00)` para que las filas sin coincidencia muestren `0` en lugar de `1` o `NULL`.\n- Coloca cualquier filtro sobre la tabla derecha (como `AND p.customer_id = 2`) dentro de la cláusula `ON`, no en el `WHERE` exterior.\n- En PostgreSQL, sumar un entero a un `date` (`fecha + 1`) conserva el tipo `date`, manteniendo compatibilidad exacta con el caso base sin requerir conversión extra.",
        "comparison": "Omitir la condición de parada `WHERE` en el paso recursivo: produce recursión infinita hasta agotar el tiempo límite del sandbox.\nUsar `COUNT(*)` sobre un `LEFT JOIN` de calendario: cuenta la fila del calendario incluso cuando no hubo alquileres, reportando `1` en los días vacíos en vez de `0`.\nSumar `INTERVAL '1 day'` directamente a un `date` en el paso recursivo sin convertir (`::date`): `date + interval` devuelve `timestamp`, generando incompatibilidad de tipos con la semilla `date`.\nFiltrar la tabla derecha en el `WHERE` (`WHERE p.customer_id = 2`): descarta los `NULL` del `LEFT JOIN` y vuelve a eliminar los meses sin pagos.",
        "instructions": "Aunque ninguna película de `film` tiene `rental_duration` igual a `1` o `2`, genera una serie recursiva `duraciones` con `dias_alquiler` del `1` al `7` y úsala con `LEFT JOIN film f ON f.rental_duration = d.dias_alquiler` para mostrar `d.dias_alquiler` y `COUNT(f.film_id) AS peliculas`, ordenado por `d.dias_alquiler ASC`.",
        "initialCode": "WITH RECURSIVE duraciones AS (\n  SELECT 1 AS dias_alquiler\n  UNION ALL\n  SELECT ____\n  FROM duraciones\n  WHERE ____\n)\nSELECT d.dias_alquiler, COUNT(f.film_id) AS peliculas\nFROM duraciones d\nLEFT JOIN film f ON f.rental_duration = d.dias_alquiler\nGROUP BY d.dias_alquiler\nORDER BY d.dias_alquiler ASC;",
        "expectedOutput": "dias_alquiler,peliculas\n1,0\n2,0\n3,203\n4,203\n5,191\n6,212\n7,191",
        "examples": [
          {
            "id": "sql-u6-l4-ejemplo-1",
            "title": "Serie mensual `1..7` sin huecos frente a `rental`",
            "explanation": "Serie mensual `1..7` sin huecos frente a `rental`",
            "code": "WITH RECURSIVE meses AS (\n  SELECT 1 AS mes\n  UNION ALL\n  SELECT mes + 1\n  FROM meses\n  WHERE mes < 7\n)\nSELECT m.mes, COUNT(r.rental_id) AS alquileres\nFROM meses m\nLEFT JOIN rental r\n  ON EXTRACT(MONTH FROM r.rental_date AT TIME ZONE 'UTC')::int = m.mes\nGROUP BY m.mes\nORDER BY m.mes ASC;",
            "expectedOutput": "mes,alquileres\n1,0\n2,182\n3,0\n4,0\n5,1156\n6,2311\n7,6739"
          },
          {
            "id": "sql-u6-l4-ejemplo-2",
            "title": "Calendario diario continuo en enero de 2022 (`payment` en UTC)",
            "explanation": "Calendario diario continuo en enero de 2022 (`payment` en UTC)",
            "code": "WITH RECURSIVE dias AS (\n  SELECT DATE '2022-01-20' AS fecha\n  UNION ALL\n  SELECT fecha + 1\n  FROM dias\n  WHERE fecha < DATE '2022-01-25'\n)\nSELECT d.fecha,\n       COUNT(p.payment_id) AS pagos,\n       COALESCE(SUM(p.amount), 0.00) AS ingresos\nFROM dias d\nLEFT JOIN payment p\n  ON (p.payment_date AT TIME ZONE 'UTC')::date = d.fecha\nGROUP BY d.fecha\nORDER BY d.fecha ASC;",
            "expectedOutput": "fecha,pagos,ingresos\n2022-01-20,0,0.00\n2022-01-21,0,0.00\n2022-01-22,0,0.00\n2022-01-23,40,161.60\n2022-01-24,82,366.18\n2022-01-25,87,394.13"
          }
        ],
        "exercises": [
          {
            "id": "sql-u6-l4-ex1",
            "title": "Escala completa de duraciones de alquiler (`1..7`)",
            "prompt": "Aunque ninguna película de `film` tiene `rental_duration` igual a `1` o `2`, genera una serie recursiva `duraciones` con `dias_alquiler` del `1` al `7` y úsala con `LEFT JOIN film f ON f.rental_duration = d.dias_alquiler` para mostrar `d.dias_alquiler` y `COUNT(f.film_id) AS peliculas`, ordenado por `d.dias_alquiler ASC`.",
            "hint": "Escribe `dias_alquiler + 1` en el `SELECT` recursivo y `dias_alquiler < 7` en el `WHERE`.",
            "initialCode": "WITH RECURSIVE duraciones AS (\n  SELECT 1 AS dias_alquiler\n  UNION ALL\n  SELECT ____\n  FROM duraciones\n  WHERE ____\n)\nSELECT d.dias_alquiler, COUNT(f.film_id) AS peliculas\nFROM duraciones d\nLEFT JOIN film f ON f.rental_duration = d.dias_alquiler\nGROUP BY d.dias_alquiler\nORDER BY d.dias_alquiler ASC;",
            "expectedOutput": "dias_alquiler,peliculas\n1,0\n2,0\n3,203\n4,203\n5,191\n6,212\n7,191",
            "referenceSolution": "WITH RECURSIVE duraciones AS (\n  SELECT 1 AS dias_alquiler\n  UNION ALL\n  SELECT dias_alquiler + 1\n  FROM duraciones\n  WHERE dias_alquiler < 7\n)\nSELECT d.dias_alquiler, COUNT(f.film_id) AS peliculas\nFROM duraciones d\nLEFT JOIN film f ON f.rental_duration = d.dias_alquiler\nGROUP BY d.dias_alquiler\nORDER BY d.dias_alquiler ASC;",
            "mustContain": [
              "WITH RECURSIVE duraciones AS",
              "dias_alquiler + 1",
              "dias_alquiler < 7",
              "LEFT JOIN film"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u6-l4-ex2",
            "title": "Calendario de mayo de 2022 sin días perdidos",
            "prompt": "Genera un calendario recursivo `dias` desde `DATE '2022-05-22'` hasta `DATE '2022-05-26'`. Únelo con `LEFT JOIN rental r ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha` para proyectar `d.fecha` y `COUNT(r.rental_id) AS alquileres`, ordenado por `d.fecha ASC`.",
            "hint": "La condición de parada es `fecha < DATE '2022-05-26'`.",
            "initialCode": "WITH RECURSIVE dias AS (\n  SELECT DATE '2022-05-22' AS fecha\n  UNION ALL\n  SELECT fecha + 1\n  FROM dias\n  WHERE ____\n)\nSELECT d.fecha, COUNT(r.rental_id) AS alquileres\nFROM dias d\nLEFT JOIN rental r\n  ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha\nGROUP BY d.fecha\nORDER BY d.fecha ASC;",
            "expectedOutput": "fecha,alquileres\n2022-05-22,0\n2022-05-23,0\n2022-05-24,16\n2022-05-25,138\n2022-05-26,168",
            "referenceSolution": "WITH RECURSIVE dias AS (\n  SELECT DATE '2022-05-22' AS fecha\n  UNION ALL\n  SELECT fecha + 1\n  FROM dias\n  WHERE fecha < DATE '2022-05-26'\n)\nSELECT d.fecha, COUNT(r.rental_id) AS alquileres\nFROM dias d\nLEFT JOIN rental r\n  ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha\nGROUP BY d.fecha\nORDER BY d.fecha ASC;",
            "mustContain": [
              "WITH RECURSIVE dias AS",
              "fecha < DATE '2022-05-26'",
              "COUNT(r.rental_id)",
              "AT TIME ZONE 'UTC'"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u6-l4-ex3",
            "title": "Ejercicio 3",
            "prompt": "La consulta intenta contar alquileres diarios entre el `2022-06-12` y el `2022-06-15`, pero reporta `1` en los días `12` y `13` (que tuvieron cero alquileres) porque usa `COUNT(*)`. Corrígela cambiando `COUNT(*)` por `COUNT(r.rental_id)`.",
            "hint": "Reemplaza `COUNT(*)` por `COUNT(r.rental_id)`.",
            "initialCode": "-- Corrige COUNT(*) para reflejar 0 en días sin alquileres\nWITH RECURSIVE dias AS (\n  SELECT DATE '2022-06-12' AS fecha\n  UNION ALL\n  SELECT fecha + 1\n  FROM dias\n  WHERE fecha < DATE '2022-06-15'\n)\nSELECT d.fecha, COUNT(*) AS alquileres\nFROM dias d\nLEFT JOIN rental r\n  ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha\nGROUP BY d.fecha\nORDER BY d.fecha ASC;",
            "expectedOutput": "fecha,alquileres\n2022-06-12,0\n2022-06-13,0\n2022-06-14,30\n2022-06-15,350",
            "referenceSolution": "WITH RECURSIVE dias AS (\n  SELECT DATE '2022-06-12' AS fecha\n  UNION ALL\n  SELECT fecha + 1 FROM dias WHERE fecha < DATE '2022-06-15'\n)\nSELECT d.fecha, COUNT(r.rental_id) AS alquileres\nFROM dias d\nLEFT JOIN rental r ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha\nGROUP BY d.fecha\nORDER BY d.fecha ASC;",
            "mustContain": [
              "COUNT(r.rental_id) AS alquileres",
              "LEFT JOIN rental"
            ],
            "mustNotContain": [
              "COUNT(*)"
            ]
          },
          {
            "id": "sql-u6-l4-ex4",
            "title": "Historial mensual completo del cliente 2 sin omitir julio",
            "prompt": "El cliente `customer_id = 2` no realizó ningún pago en julio (`mes = 7`). Genera la serie `meses` del `1` al `7` con `WITH RECURSIVE`, únelo mediante `LEFT JOIN payment p ON EXTRACT(MONTH FROM p.payment_date AT TIME ZONE 'UTC')::int = m.mes AND p.customer_id = 2` y proyecta `m.mes`, `COUNT(p.payment_id) AS pagos` y `COALESCE(SUM(p.amount), 0.00) AS total_pagado`, ordenado por `m.mes ASC`.",
            "hint": "Usa `COALESCE(SUM(p.amount), 0.00)` en `SELECT` y agrega `AND p.customer_id = 2` dentro del `ON` del `LEFT JOIN`.",
            "initialCode": "WITH RECURSIVE meses AS (\n  SELECT 1 AS mes\n  UNION ALL\n  SELECT mes + 1\n  FROM meses\n  WHERE mes < 7\n)\nSELECT m.mes,\n       COUNT(p.payment_id) AS pagos,\n       ____ AS total_pagado\nFROM meses m\nLEFT JOIN payment p\n  ON EXTRACT(MONTH FROM p.payment_date AT TIME ZONE 'UTC')::int = m.mes\n ____\nGROUP BY m.mes\nORDER BY m.mes ASC;",
            "expectedOutput": "mes,pagos,total_pagado\n1,3,13.97\n2,1,6.99\n3,7,29.93\n4,4,23.96\n5,6,28.94\n6,6,24.94\n7,0,0.00",
            "referenceSolution": "WITH RECURSIVE meses AS (\n  SELECT 1 AS mes\n  UNION ALL\n  SELECT mes + 1\n  FROM meses\n  WHERE mes < 7\n)\nSELECT m.mes,\n       COUNT(p.payment_id) AS pagos,\n       COALESCE(SUM(p.amount), 0.00) AS total_pagado\nFROM meses m\nLEFT JOIN payment p\n  ON EXTRACT(MONTH FROM p.payment_date AT TIME ZONE 'UTC')::int = m.mes\n AND p.customer_id = 2\nGROUP BY m.mes\nORDER BY m.mes ASC;",
            "mustContain": [
              "COALESCE(SUM(p.amount), 0.00)",
              "AND p.customer_id = 2",
              "WITH RECURSIVE meses AS"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Subconsultas, CTEs y conjuntos",
    "description": "Evalúa conceptos y práctica ejecutable de Subconsultas, CTEs y conjuntos. Aprobarlo otorga XP y desbloquea la unidad siguiente.",
    "xpReward": 75,
    "passingScore": 70,
    "theoryQuestions": [
      {
        "id": "sql-u6-q1",
        "prompt": "¿Qué error produce `SELECT title FROM film WHERE category_id = (SELECT category_id FROM category);` si la subconsulta devuelve 16 filas?",
        "options": [
          "Error porque una expresión con `=` solo admite una subconsulta escalar (máximo una fila); para listas se requiere `IN`.",
          "Toma automáticamente la primera fila.",
          "Devuelve las 1 000 películas.",
          "Convierte `=` en `UNION`."
        ],
        "correctIndex": 0,
        "explanation": "Los operadores escalares (`=`, `>`, `<`) fallan si la subconsulta retorna más de una fila."
      },
      {
        "id": "sql-u6-q2",
        "prompt": "¿Por qué `SELECT film_id FROM film WHERE film_id NOT IN (SELECT original_language_id FROM film);` devuelve 0 filas?",
        "options": [
          "Porque `film_id` es clave primaria.",
          "Porque `original_language_id` contiene `NULL`, haciendo que cada comparación `x <> NULL` evalúe a `UNKNOWN`.",
          "Porque `NOT IN` no puede referenciar la misma tabla.",
          "Porque falta `ORDER BY`."
        ],
        "correctIndex": 1,
        "explanation": "`x NOT IN (a, NULL)` equivale a `x <> a AND x <> NULL`, lo cual nunca es `TRUE`; por eso `NOT EXISTS` es la alternativa segura."
      },
      {
        "id": "sql-u6-q3",
        "prompt": "¿Qué caracteriza a una subconsulta **correlacionada** frente a una subconsulta independiente?",
        "options": [
          "Solo puede usarse dentro de `FROM`.",
          "Siempre requiere `UNION ALL`.",
          "No puede usar funciones de agregación.",
          "Referencia columnas de la consulta externa, por lo que su resultado depende de cada fila evaluada fuera."
        ],
        "correctIndex": 3,
        "explanation": "La correlación enlaza una columna interna con una externa (por ejemplo, `f2.rating = f.rating`), recalculándose por grupo o fila exterior."
      },
      {
        "id": "sql-u6-q4",
        "prompt": "¿Cuál es la diferencia entre `UNION` y `UNION ALL`?",
        "options": [
          "`UNION` ordena alfabéticamente de forma obligatoria y `UNION ALL` no funciona con enteros.",
          "`UNION ALL` une columnas horizontalmente como un `JOIN`.",
          "`UNION` elimina filas duplicadas entre ambas consultas; `UNION ALL` conserva todas las filas sin deduplicar.",
          "`UNION` solo admite 2 columnas."
        ],
        "correctIndex": 2,
        "explanation": "`UNION` realiza deduplicación global; `UNION ALL` concatena directamente ambos conjuntos y evita el costo de deduplicar cuando ya sabes que son disjuntos o quieres conservar repeticiones."
      },
      {
        "id": "sql-u6-q5",
        "prompt": "¿Cuánto tiempo existe la tabla definida por una cláusula `WITH resumen AS (...)`?",
        "options": [
          "Se guarda permanentemente en el esquema `public`.",
          "Permanece durante toda la sesión del usuario.",
          "Solo durante la ejecución de esa única sentencia SQL.",
          "Se crea un archivo temporal en disco para otras consultas."
        ],
        "correctIndex": 2,
        "explanation": "Una CTE tiene alcance estrictamente local a la sentencia en la que se declara."
      },
      {
        "id": "sql-u6-q6",
        "prompt": "Al cruzar un calendario generado con `WITH RECURSIVE` contra `rental` mediante `LEFT JOIN`, ¿qué combinación preserva correctamente los días con cero alquileres?",
        "options": [
          "Incluir una cota `WHERE fecha < fin` en el paso recursivo, contar con `COUNT(r.rental_id)` y mantener cualquier filtro sobre `r` en la cláusula `ON`.",
          "Usar `COUNT(*)` y filtrar `r.staff_id = 1` en el `WHERE` exterior.",
          "Omitir la cláusula `WHERE` del paso recursivo para que se detenga solo al llegar a `NULL`.",
          "Sustituir `LEFT JOIN` por `INNER JOIN` para acelerar el conteo."
        ],
        "correctIndex": 0,
        "explanation": "La cota `WHERE` evita bucles infinitos, `COUNT(r.rental_id)` ignora los `NULL` del `LEFT JOIN` devolviendo `0` en días vacíos, y filtrar en `ON` evita descartar las filas sin coincidencia."
      }
    ],
    "practicalTasks": [
      {
        "id": "sql-u6-p1",
        "title": "Películas sin inventario que superan la media de su clasificación",
        "prompt": "Define una CTE `promedio_rating` con `rating` y `AVG(length) AS avg_len` de `film`. Únela con `film f` para encontrar las 5 primeras películas (`f.film_id`, `f.title`, `f.length`) cuya duración supere `pr.avg_len` y además **no** existan en `inventory` (`NOT EXISTS`), ordenadas por `f.film_id ASC`.",
        "hint": "Completa con `NOT EXISTS (SELECT 1 FROM inventory i WHERE i.film_id = f.film_id)`.",
        "initialCode": "WITH promedio_rating AS (\n  SELECT rating, AVG(length) AS avg_len\n  FROM film\n  GROUP BY rating\n)\nSELECT f.film_id, f.title, f.length\nFROM film f\nINNER JOIN promedio_rating pr ON f.rating = pr.rating\nWHERE f.length > pr.avg_len\n  AND ____\nORDER BY f.film_id ASC\nLIMIT 5;",
        "expectedOutput": "film_id,title,length\n33,APOLLO TEEN,153\n36,ARGONAUTS TOWN,127\n41,ARSENIC INDEPENDENCE,137\n128,CATCH AMISTAD,183\n148,CHOCOLATE DUCK,132",
        "referenceSolution": "WITH promedio_rating AS (\n  SELECT rating, AVG(length) AS avg_len\n  FROM film\n  GROUP BY rating\n)\nSELECT f.film_id, f.title, f.length\nFROM film f\nINNER JOIN promedio_rating pr ON f.rating = pr.rating\nWHERE f.length > pr.avg_len\n  AND NOT EXISTS (SELECT 1 FROM inventory i WHERE i.film_id = f.film_id)\nORDER BY f.film_id ASC\nLIMIT 5;",
        "mustContain": [
          "WITH promedio_rating AS",
          "NOT EXISTS",
          "FROM inventory",
          "LIMIT 5"
        ],
        "mustNotContain": []
      },
      {
        "id": "sql-u6-p2",
        "title": "Unión sin duplicados de clientes destacados",
        "prompt": "Obtén los `customer_id` únicos que tienen al menos `40` alquileres en `rental` **o** un gasto total mayor o igual a `190` en `payment`, usando `UNION`. Ordena el conjunto combinado por `customer_id ASC` y limita a 6 filas.",
        "hint": "Usa `UNION` (sin `ALL`) para eliminar los clientes que aparecen en ambas listas.",
        "initialCode": "SELECT customer_id FROM rental GROUP BY customer_id HAVING COUNT(*) >= 40\n____\nSELECT customer_id FROM payment GROUP BY customer_id HAVING SUM(amount) >= 190\nORDER BY customer_id ASC\nLIMIT 6;",
        "expectedOutput": "customer_id\n75\n137\n144\n148\n178\n197",
        "referenceSolution": "SELECT customer_id FROM rental GROUP BY customer_id HAVING COUNT(*) >= 40\nUNION\nSELECT customer_id FROM payment GROUP BY customer_id HAVING SUM(amount) >= 190\nORDER BY customer_id ASC\nLIMIT 6;",
        "mustContain": [
          "UNION",
          "HAVING COUNT(*) >= 40",
          "HAVING SUM(amount) >= 190"
        ],
        "mustNotContain": [
          "UNION ALL"
        ]
      },
      {
        "id": "sql-u6-p3",
        "title": "Conteo diario sin huecos en julio de 2022 con `WITH RECURSIVE`",
        "prompt": "Genera un calendario recursivo `dias` del `DATE '2022-07-24'` al `DATE '2022-07-28'`. Crúzalo con `LEFT JOIN rental r ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha` para proyectar `d.fecha` y `COUNT(r.rental_id) AS alquileres`, ordenado por `d.fecha ASC`.",
        "hint": "Usa `fecha + 1`, `fecha < DATE '2022-07-28'` y `COUNT(r.rental_id)`.",
        "initialCode": "WITH RECURSIVE dias AS (\n  SELECT DATE '2022-07-24' AS fecha\n  UNION ALL\n  SELECT ____\n  FROM dias\n  WHERE ____\n)\nSELECT d.fecha, ____ AS alquileres\nFROM dias d\nLEFT JOIN rental r\n  ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha\nGROUP BY d.fecha\nORDER BY d.fecha ASC;",
        "expectedOutput": "fecha,alquileres\n2022-07-24,0\n2022-07-25,0\n2022-07-26,64\n2022-07-27,641\n2022-07-28,626",
        "referenceSolution": "WITH RECURSIVE dias AS (\n  SELECT DATE '2022-07-24' AS fecha\n  UNION ALL\n  SELECT fecha + 1\n  FROM dias\n  WHERE fecha < DATE '2022-07-28'\n)\nSELECT d.fecha, COUNT(r.rental_id) AS alquileres\nFROM dias d\nLEFT JOIN rental r\n  ON (r.rental_date AT TIME ZONE 'UTC')::date = d.fecha\nGROUP BY d.fecha\nORDER BY d.fecha ASC;",
        "mustContain": [
          "WITH RECURSIVE dias AS",
          "fecha + 1",
          "fecha < DATE '2022-07-28'",
          "COUNT(r.rental_id)"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
data.lessons.forEach((lesson, index) => { lesson.type = index === 0 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED; });
export const unit6: SectionSeed = data;
