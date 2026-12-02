import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

const data = {
  "concept": {
    "slug": "sql-analitico-y-arquitectura",
    "previousSlugs": [
      "subqueries-advanced"
    ],
    "title": "Analítica de ventana y arquitectura SQL",
    "description": "Analiza filas sin perder granularidad con ventanas y estudia la arquitectura SQL.",
    "orderIndex": 7
  },
  "lessons": [
    {
      "title": "Funciones de ventana: `OVER ()` y `PARTITION BY`",
      "previousTitles": [],
      "xpReward": 45,
      "content": {
        "context": "Calcular totales, promedios y participaciones porcentuales junto a cada fila individual sin perder el detalle con `GROUP BY`, utilizando `OVER ()` y `OVER (PARTITION BY ...)`. En analítica de pagos y catálogo, comparar una película contra el promedio de su clasificación o calcular qué porcentaje representa cada pago sobre el gasto total de un cliente exige mantener todas las filas visibles.",
        "theory": "Mientras `GROUP BY` colapsa todas las filas de un grupo en una sola fila resumen, una función de ventana (*window function*) calcula un agregado sobre un conjunto de filas relacionadas y devuelve una fila por cada registro original.\n\nLa sintaxis mínima es `funcion(...) OVER ([PARTITION BY col] [ORDER BY ...])`:\n- `OVER ()` (ventana vacía): toma todas las filas que pasaron la cláusula `WHERE` como un único marco global.\n- `OVER (PARTITION BY rating)`: divide las filas en particiones por `rating` y reinicia el cálculo dentro de cada partición.\n\nDos reglas esenciales del orden lógico de ejecución:\n1. Las funciones de ventana se evalúan después de `WHERE` y `GROUP BY`, pero antes de `ORDER BY` y `LIMIT`. Por eso, si quieres calcular el promedio global sobre las 1 000 películas de `film` y luego mostrar solo `film_id <= 4`, debes calcular la ventana dentro de una CTE y filtrar `film_id <= 4` en la consulta exterior.\n2. Nunca puedes colocar una función de ventana dentro de `WHERE` o `HAVING`; para filtrar por el resultado de una ventana debes envolverla en una CTE o subconsulta.",
        "comparison": "Filtrar `WHERE film_id <= 4` en el mismo `SELECT` que usa `AVG(length) OVER ()` esperando el promedio de las 1 000 películas: `WHERE` recorta primero a 4 filas y la ventana promedia solo esas 4. Usa una CTE si necesitas la población completa.\nEscribir `WHERE SUM(amount) OVER (...) > 10`: falla con `window functions are not allowed in WHERE`.",
        "instructions": "Para los pagos de `payment` con `payment_id <= 16053` ordenados por `payment_id ASC`, muestra `payment_id`, `amount` y la suma total de esos 4 pagos como `total_muestra` usando `OVER ()`.",
        "initialCode": "SELECT payment_id, amount,\n       SUM(amount) OVER (____) AS total_muestra\nFROM payment\nWHERE payment_id <= 16053\nORDER BY payment_id ASC;",
        "expectedOutput": "payment_id,amount,total_muestra\n16050,1.99,10.96\n16051,0.99,10.96\n16052,6.99,10.96\n16053,0.99,10.96",
        "examples": [
          {
            "id": "sql-u7-l1-ejemplo-1",
            "title": "Desviación de cada película frente al promedio global de las 1 000 películas",
            "explanation": "Desviación de cada película frente al promedio global de las 1 000 películas",
            "code": "WITH calc AS (\n  SELECT film_id, title, length,\n         ROUND(length - AVG(length) OVER (), 2) AS diff_global\n  FROM film\n)\nSELECT film_id, title, length, diff_global\nFROM calc\nWHERE film_id <= 4\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,title,length,diff_global\n1,ACADEMY DINOSAUR,86,-29.27\n2,ACE GOLDFINGER,48,-67.27\n3,ADAPTATION HOLES,50,-65.27\n4,AFFAIR PREJUDICE,117,1.73"
          },
          {
            "id": "sql-u7-l1-ejemplo-2",
            "title": "Promedio por `rating` adjunto a cada fila mediante `PARTITION BY`",
            "explanation": "Promedio por `rating` adjunto a cada fila mediante `PARTITION BY`",
            "code": "WITH calc AS (\n  SELECT film_id, rating, length,\n         ROUND(AVG(length) OVER (PARTITION BY rating), 2) AS media_rating\n  FROM film\n)\nSELECT film_id, rating, length, media_rating\nFROM calc\nWHERE film_id <= 5\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,rating,length,media_rating\n1,PG,86,112.01\n2,G,48,111.05\n3,NC-17,50,113.23\n4,G,117,111.05\n5,G,130,111.05"
          }
        ],
        "exercises": [
          {
            "id": "sql-u7-l1-ex1",
            "title": "Total de muestra junto a cada pago con `OVER ()`",
            "prompt": "Para los pagos de `payment` con `payment_id <= 16053` ordenados por `payment_id ASC`, muestra `payment_id`, `amount` y la suma total de esos 4 pagos como `total_muestra` usando `OVER ()`.",
            "hint": "Deja los paréntesis de `OVER ()` vacíos para abarcar las 4 filas filtradas.",
            "initialCode": "SELECT payment_id, amount,\n       SUM(amount) OVER (____) AS total_muestra\nFROM payment\nWHERE payment_id <= 16053\nORDER BY payment_id ASC;",
            "expectedOutput": "payment_id,amount,total_muestra\n16050,1.99,10.96\n16051,0.99,10.96\n16052,6.99,10.96\n16053,0.99,10.96",
            "referenceSolution": "SELECT payment_id, amount,\n       SUM(amount) OVER () (OVER ()) AS total_muestra\nFROM payment\nWHERE payment_id <= 16053\nORDER BY payment_id ASC;",
            "mustContain": [
              "SUM(amount) OVER ()",
              "AS total_muestra",
              "payment_id <= 16053"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l1-ex2",
            "title": "Máximo dentro de la partición",
            "prompt": "Para las películas con `film_id <= 5` ordenadas por `film_id ASC`, muestra `film_id`, `rating`, `length` y `max_rating`: la duración máxima dentro de su propio `rating` (calculada sobre las 5 filas filtradas por `WHERE`).",
            "hint": "Escribe `PARTITION BY rating` dentro de `OVER (...)`.",
            "initialCode": "SELECT film_id, rating, length,\n       MAX(length) OVER (____) AS max_rating\nFROM film\nWHERE film_id <= 5\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,rating,length,max_rating\n1,PG,86,86\n2,G,48,130\n3,NC-17,50,50\n4,G,117,130\n5,G,130,130",
            "referenceSolution": "SELECT film_id, rating, length,\n       MAX(length) OVER (PARTITION BY rating) (OVER (...)) AS max_rating\nFROM film\nWHERE film_id <= 5\nORDER BY film_id ASC;",
            "mustContain": [
              "MAX(length) OVER (PARTITION BY rating)",
              "AS max_rating"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l1-ex3",
            "title": "Reparar filtro ilegal sobre función de ventana usando CTE",
            "prompt": "La consulta intenta mostrar películas (`film_id <= 10`) cuya `length` supere el promedio de su `rating` en todo el catálogo, pero falla al poner `AVG(...) OVER (...)` dentro de `WHERE`. Envuélvelo en una CTE llamada `con_media` y filtra en el `SELECT` exterior (`ORDER BY film_id ASC`).",
            "hint": "Calcula `AVG(length) OVER (PARTITION BY rating) AS media_rating` dentro de la CTE sobre `film` completo y luego filtra `WHERE film_id <= 10 AND length > media_rating`.",
            "initialCode": "-- Corrige moviendo la función de ventana a una CTE\nSELECT film_id, rating, length\nFROM film\nWHERE film_id <= 10\n  AND length > AVG(length) OVER (PARTITION BY rating)\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,rating,length\n4,G,117\n5,G,130\n6,PG,169",
            "referenceSolution": "WITH con_media AS (\n  SELECT film_id, rating, length, AVG(length) OVER (PARTITION BY rating) AS media_rating\n  FROM film\n)\nSELECT film_id, rating, length\nFROM con_media\nWHERE film_id <= 10 AND length > media_rating\nORDER BY film_id ASC;",
            "mustContain": [
              "WITH ",
              "OVER (PARTITION BY rating)",
              "WHERE film_id <= 10"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l1-ex4",
            "title": "Participación porcentual de cada pago del cliente 1",
            "prompt": "Para los primeros 5 pagos del cliente `customer_id = 1` ordenados cronológicamente por `payment_date ASC, payment_id ASC`, muestra `payment_id`, `amount` y el porcentaje que representa cada pago sobre el gasto total del cliente (`pct_cliente`), redondeado a 2 decimales.",
            "hint": "El denominador de la división es `SUM(amount) OVER (PARTITION BY customer_id)`.",
            "initialCode": "SELECT payment_id, amount,\n       ROUND(amount * 100.0 / ____, 2) AS pct_cliente\nFROM payment\nWHERE customer_id = 1\nORDER BY payment_date ASC, payment_id ASC\nLIMIT 5;",
            "expectedOutput": "payment_id,amount,pct_cliente\n29000,4.99,4.20\n28999,4.99,4.20\n18501,3.99,3.36\n22680,4.99,4.20\n22690,5.99,5.05",
            "referenceSolution": "SELECT payment_id, amount,\n       ROUND(amount * 100.0 / SUM(amount) OVER (PARTITION BY customer_id), 2) AS pct_cliente\nFROM payment\nWHERE customer_id = 1\nORDER BY payment_date ASC, payment_id ASC\nLIMIT 5;",
            "mustContain": [
              "SUM(amount) OVER (PARTITION BY customer_id)",
              "ROUND(",
              "AS pct_cliente"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Ranking determinista: `ROW_NUMBER`, `RANK`, `DENSE_RANK`",
      "previousTitle": "Numerar las filas de cada grupo",
      "previousTitles": [
        "Numerar las filas de cada grupo",
        "Construir un ranking por equipo"
      ],
      "xpReward": 50,
      "content": {
        "context": "Generar numeraciones y rankings por grupo con `ROW_NUMBER()`, `RANK()` y `DENSE_RANK()`, comprendiendo cómo trata cada una los empates y aplicando desempates únicos (`film_id ASC`) para resolver consultas Top-N por categoría o clasificación.",
        "theory": "PostgreSQL ofrece tres funciones de ranking de ventana que reciben el orden dentro de `OVER ([PARTITION BY ...] ORDER BY ...)`:\n- `ROW_NUMBER()`: asigna un entero estrictamente único y consecutivo (`1, 2, 3, 4...`), incluso cuando hay empates. Para que el resultado sea reproducible en caso de empate, siempre incluye la clave primaria como último criterio de `ORDER BY` dentro de la ventana (`ORDER BY length DESC, film_id ASC`).\n- `RANK()`: asigna el mismo número a las filas empatadas y deja huecos en la secuencia (`1, 1, 1, 1, 1, 6, 6...`).\n- `DENSE_RANK()`: asigna el mismo número a los empates, pero sin dejar huecos (`1, 1, 1, 1, 1, 2, 2...`).\n\nPara obtener el Top-N por grupo (por ejemplo, las 2 películas más caras de cada `rating`), la receta estándar es:\n1. Calcular `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY metric DESC, film_id ASC) AS puesto` dentro de una CTE.\n2. Filtrar `WHERE puesto <= N` en la consulta exterior.",
        "comparison": "Usar `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC)` sin `film_id ASC`: si dos películas empatan en `185` minutos, el motor puede devolver cualquiera de ellas en `puesto = 1`.\nUsar `LIMIT 2` cuando te piden «las 2 mejores de **cada** clasificación»: `LIMIT 2` recorta toda la tabla a 2 filas totales, no a 2 por partición.",
        "instructions": "Numera las 5 películas más largas de `film` mostrando `film_id`, `title`, `length` y `ROW_NUMBER() OVER (ORDER BY length DESC, film_id ASC) AS fila`, ordenadas por `fila ASC` (`LIMIT 5`).",
        "initialCode": "SELECT film_id, title, length,\n       ____ OVER (ORDER BY length DESC, film_id ASC) AS fila\nFROM film\nORDER BY fila ASC\nLIMIT 5;",
        "expectedOutput": "film_id,title,length,fila\n141,CHICAGO NORTH,185,1\n182,CONTROL ANTHEM,185,2\n212,DARN FORRESTER,185,3\n349,GANGS PRIDE,185,4\n426,HOME PITY,185,5",
        "examples": [
          {
            "id": "sql-u7-l2-ejemplo-1",
            "title": "Comparativa `ROW_NUMBER`, `RANK` y `DENSE_RANK` ante empates reales",
            "explanation": "Comparativa `ROW_NUMBER`, `RANK` y `DENSE_RANK` ante empates reales",
            "code": "SELECT film_id, length,\n       ROW_NUMBER() OVER (ORDER BY length ASC, film_id ASC) AS rn,\n       RANK() OVER (ORDER BY length ASC) AS rk,\n       DENSE_RANK() OVER (ORDER BY length ASC) AS drk\nFROM film\nWHERE length <= 47\nORDER BY length ASC, film_id ASC\nLIMIT 7;",
            "expectedOutput": "film_id,length,rn,rk,drk\n15,46,1,1,1\n469,46,2,1,1\n504,46,3,1,1\n505,46,4,1,1\n730,46,5,1,1\n237,47,6,6,2\n247,47,7,6,2"
          },
          {
            "id": "sql-u7-l2-ejemplo-2",
            "title": "Película más larga por cada clasificación (`Top-1 por grupo`)",
            "explanation": "Película más larga por cada clasificación (`Top-1 por grupo`)",
            "code": "WITH ranking AS (\n  SELECT rating, film_id, title, length,\n         ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC) AS puesto\n  FROM film\n)\nSELECT rating, film_id, title, length\nFROM ranking\nWHERE puesto = 1\nORDER BY rating ASC;",
            "expectedOutput": "rating,film_id,title,length\nG,182,CONTROL ANTHEM,185\nNC-17,198,CRYSTAL BREAKING,184\nPG,991,WORST BANGER,185\nPG-13,141,CHICAGO NORTH,185\nR,426,HOME PITY,185"
          }
        ],
        "exercises": [
          {
            "id": "sql-u7-l2-ex1",
            "title": "Top 5 global numerado determinísticamente",
            "prompt": "Numera las 5 películas más largas de `film` mostrando `film_id`, `title`, `length` y `ROW_NUMBER() OVER (ORDER BY length DESC, film_id ASC) AS fila`, ordenadas por `fila ASC` (`LIMIT 5`).",
            "hint": "Escribe `ROW_NUMBER()` antes de `OVER`.",
            "initialCode": "SELECT film_id, title, length,\n       ____ OVER (ORDER BY length DESC, film_id ASC) AS fila\nFROM film\nORDER BY fila ASC\nLIMIT 5;",
            "expectedOutput": "film_id,title,length,fila\n141,CHICAGO NORTH,185,1\n182,CONTROL ANTHEM,185,2\n212,DARN FORRESTER,185,3\n349,GANGS PRIDE,185,4\n426,HOME PITY,185,5",
            "referenceSolution": "SELECT film_id, title, length,\n       ROW_NUMBER() OVER (ORDER BY length DESC, film_id ASC) AS fila\nFROM film\nORDER BY fila ASC\nLIMIT 5;",
            "mustContain": [
              "ROW_NUMBER() OVER (ORDER BY length DESC, film_id ASC)",
              "AS fila"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l2-ex2",
            "title": "Comparar `RANK` y `DENSE_RANK` en duraciones cortas",
            "prompt": "Para las películas con `length BETWEEN 46 AND 47`, muestra `film_id`, `length`, `RANK() OVER (ORDER BY length ASC) AS rango` y `DENSE_RANK() OVER (ORDER BY length ASC) AS rango_denso`, ordenadas por `length ASC, film_id ASC` (`LIMIT 8`).",
            "hint": "Usa `RANK() OVER (ORDER BY length ASC)` y `DENSE_RANK() OVER (ORDER BY length ASC)`.",
            "initialCode": "SELECT film_id, length,\n       ____ AS rango,\n       ____ AS rango_denso\nFROM film\nWHERE length BETWEEN 46 AND 47\nORDER BY length ASC, film_id ASC\nLIMIT 8;",
            "expectedOutput": "film_id,length,rango,rango_denso\n15,46,1,1\n469,46,1,1\n504,46,1,1\n505,46,1,1\n730,46,1,1\n237,47,6,2\n247,47,6,2\n393,47,6,2",
            "referenceSolution": "SELECT film_id, length,\n       RANK() OVER (ORDER BY length ASC) AS rango,\n       DENSE_RANK() OVER (ORDER BY length ASC) AS rango_denso\nFROM film\nWHERE length BETWEEN 46 AND 47\nORDER BY length ASC, film_id ASC\nLIMIT 8;",
            "mustContain": [
              "RANK() OVER (ORDER BY length ASC)",
              "DENSE_RANK() OVER (ORDER BY length ASC)"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l2-ex3",
            "title": "Agregar desempate único en ranking particionado",
            "prompt": "La consulta busca la película más corta de cada `rating`, pero `ORDER BY length ASC` dentro de `ROW_NUMBER()` no desempata cuando varias duran `46` minutos. Agrega `, film_id ASC` dentro de la ventana y ordena la salida por `rating ASC`.",
            "hint": "Cambia el `ORDER BY` de la ventana a `ORDER BY length ASC, film_id ASC`.",
            "initialCode": "-- Agrega desempate por film_id ASC en la ventana para estabilizar el Top-1\nWITH top_corto AS (\n  SELECT rating, film_id, title, length,\n         ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length ASC) AS puesto\n  FROM film\n)\nSELECT rating, film_id, title, length\nFROM top_corto\nWHERE puesto = 1\nORDER BY rating ASC;",
            "expectedOutput": "rating,film_id,title,length\nG,237,DIVORCE SHINING,47\nNC-17,15,ALIEN CENTER,46\nPG,469,IRON MOON,46\nPG-13,504,KWAI HOMEWARD,46\nR,384,GROSSE WONDERFUL,49",
            "referenceSolution": "WITH top_corto AS (\n  SELECT rating, film_id, title, length,\n         ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length ASC, film_id ASC ASC) AS puesto\n  FROM film\n)\nSELECT rating, film_id, title, length\nFROM top_corto\nWHERE puesto = 1\nORDER BY rating ASC;",
            "mustContain": [
              "PARTITION BY rating ORDER BY length ASC, film_id ASC",
              "WHERE puesto = 1"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l2-ex4",
            "title": "Top-2 por costo de reposición en `G` y `PG`",
            "prompt": "De las películas con `rating IN ('G', 'PG')`, obtén las 2 con mayor `replacement_cost` (desempatando por `film_id ASC`) dentro de cada `rating`. Muestra `rating`, `puesto`, `film_id`, `title` y `replacement_cost`, ordenados por `rating ASC, puesto ASC`.",
            "hint": "Calcula `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY replacement_cost DESC, film_id ASC)` y filtra `puesto <= 2`.",
            "initialCode": "WITH ranked AS (\n  SELECT rating, film_id, title, replacement_cost,\n         ____ AS puesto\n  FROM film\n  WHERE rating IN ('G', 'PG')\n)\nSELECT rating, puesto, film_id, title, replacement_cost\nFROM ranked\nWHERE ____\nORDER BY rating ASC, puesto ASC;",
            "expectedOutput": "rating,puesto,film_id,title,replacement_cost\nG,1,52,BALLROOM MOCKINGBIRD,29.99\nG,2,85,BONNIE HOLOCAUST,29.99\nPG,1,290,EVERYONE CRAFT,29.99\nPG,2,374,GRAFFITI LOVE,29.99",
            "referenceSolution": "WITH ranked AS (\n  SELECT rating, film_id, title, replacement_cost,\n         ROW_NUMBER() OVER (PARTITION BY rating ORDER BY replacement_cost DESC, film_id ASC) AS puesto\n  FROM film\n  WHERE rating IN ('G', 'PG')\n)\nSELECT rating, puesto, film_id, title, replacement_cost\nFROM ranked\nWHERE puesto <= 2\nORDER BY rating ASC, puesto ASC;",
            "mustContain": [
              "ROW_NUMBER() OVER (PARTITION BY rating ORDER BY replacement_cost DESC, film_id ASC)",
              "puesto <= 2"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "`LAG`, `LEAD`, acumulados y arquitectura SQL",
      "previousTitle": "Calcular un acumulado por partición",
      "previousTitles": [
        "Calcular un acumulado por partición"
      ],
      "xpReward": 50,
      "content": {
        "context": "Comparar cada fila contra su predecesora o sucesora con `LAG` y `LEAD`, calcular acumulados corridos con `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, y consolidar los pilares de arquitectura de bases relacionales (DDL, DML, índices B-Tree, normalización y transacciones ACID) comprendiendo la frontera entre consultas de solo lectura y operaciones de escritura.",
        "theory": "##### 1. Navegación entre filas (`LAG` / `LEAD`) y acumulados corridos\nEn series temporales (como los cobros de `payment` por mes o por cliente) necesitas comparar una fila contra la anterior o sumar de forma progresiva:\n- `LAG(expr)` accede al valor de la fila anterior según el `ORDER BY` de la ventana (devuelve `NULL` en la primera fila).\n- `LEAD(expr)` accede al valor de la fila siguiente (devuelve `NULL` en la última fila).\n- Acumulados corridos: `SUM(expr) OVER (ORDER BY ... ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`. Especificar explícitamente `ROWS BETWEEN ...` garantiza suma fila a fila, evitando que el marco por defecto (`RANGE`) sume de golpe todas las filas empatadas en el criterio de orden.\n\n##### 2. Arquitectura SQL: DDL, DML, índices, normalización y transacciones ACID\n> Nota importante sobre el sandbox: El entorno interactivo de CodeNexus se conecta con el usuario `codenexus_reader`, que tiene privilegios estrictamente de solo lectura (`SELECT` y `WITH ... SELECT`). Por seguridad de la instancia compartida de Pagila, las sentencias DDL y DML no se ejecutan en el editor; se estudian aquí a nivel conceptual y se evalúan en la parte teórica del Examen 7.\n\n- DDL (*Data Definition Language*): Define la estructura y las reglas de integridad del esquema con `CREATE TABLE`, `ALTER TABLE` y `DROP TABLE`. Las restricciones clave garantizan calidad de datos desde el motor: `PRIMARY KEY` (identidad única no nula), `FOREIGN KEY` (integridad referencial entre tablas, como `film.language_id` → `language.language_id`), `NOT NULL`, `UNIQUE` y `CHECK`.\n- DML (*Data Manipulation Language*): Modifica datos mediante `INSERT INTO ... VALUES ...`, `UPDATE ... SET ... WHERE ...` y `DELETE FROM ... WHERE ...` (siempre protegiendo `UPDATE` y `DELETE` con un `WHERE` preciso).\n- Índices B-Tree: Estructuras de árbol balanceado (como `idx_actor_last_name` o `idx_title` en Pagila) que aceleran búsquedas por igualdad, rangos y prefijos `LIKE 'AL%'` evitando escaneos secuenciales completos, a cambio de un ligero costo extra en escrituras e espacio.\n- Normalización (1FN, 2FN, 3FN):\n  - 1FN: valores atómicos en cada celda, sin listas repetidas en una columna.\n  - 2FN: todo atributo no clave depende de la clave primaria completa (sin dependencias parciales en claves compuestas).\n  - 3FN: sin dependencias transitivas entre columnas no clave (por ejemplo, el nombre del país vive en `country`, no repetido en `address`).\n- Transacciones ACID: Agrupan varias sentencias con `BEGIN; ... COMMIT;` (o `ROLLBACK;` ante fallo) garantizando Atomicidad (todo o nada), Consistencia (respeta restricciones), Aislamiento (operaciones concurrentes no se corrompen) y Durabilidad (lo confirmado sobrevive a reinicios).",
        "comparison": "Omitir `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` en acumulados cuando hay empates en el `ORDER BY` de la ventana: `RANGE` (el defecto de SQL) agrupa todos los empates en el mismo valor acumulado en lugar de ir sumando fila por fila.\nOlvidar que `LAG` devuelve `NULL` en la primera fila de cada partición (por tanto, `amount - LAG(amount)` también es `NULL` en esa primera fila salvo que pases un tercer argumento por defecto o uses `COALESCE`).\nEjecutar `UPDATE` o `DELETE` sin `WHERE` en producción: modifica o borra todas las filas de la tabla.",
        "instructions": "Para los primeros 4 pagos del cliente `customer_id = 1` ordenados por `payment_date ASC, payment_id ASC`, muestra `payment_id`, `amount` y el monto del pago anterior bajo el alias `pago_anterior`.",
        "initialCode": "SELECT payment_id, amount,\n       ____ OVER (ORDER BY payment_date ASC, payment_id ASC) AS pago_anterior\nFROM payment\nWHERE customer_id = 1\nORDER BY payment_date ASC, payment_id ASC\nLIMIT 4;",
        "expectedOutput": "payment_id,amount,pago_anterior\n29000,4.99,\n28999,4.99,4.99\n18501,3.99,4.99\n22680,4.99,3.99",
        "examples": [
          {
            "id": "sql-u7-l3-ejemplo-1",
            "title": "Variación entre pagos consecutivos de `customer_id = 1` con `LAG`",
            "explanation": "Variación entre pagos consecutivos de `customer_id = 1` con `LAG`",
            "code": "SELECT payment_id, amount,\n       LAG(amount) OVER (ORDER BY payment_date ASC, payment_id ASC) AS pago_anterior,\n       amount - LAG(amount) OVER (ORDER BY payment_date ASC, payment_id ASC) AS variacion\nFROM payment\nWHERE customer_id = 1\nORDER BY payment_date ASC, payment_id ASC\nLIMIT 5;",
            "expectedOutput": "payment_id,amount,pago_anterior,variacion\n29000,4.99,,\n28999,4.99,4.99,0.00\n18501,3.99,4.99,-1.00\n22680,4.99,3.99,1.00\n22690,5.99,4.99,1.00"
          },
          {
            "id": "sql-u7-l3-ejemplo-2",
            "title": "Ingresos mensuales y acumulado corrido de 2022",
            "explanation": "Ingresos mensuales y acumulado corrido de 2022",
            "code": "WITH mensual AS (\n  SELECT EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,\n         SUM(amount) AS ingresos\n  FROM payment\n  GROUP BY EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int\n)\nSELECT mes, ingresos,\n       SUM(ingresos) OVER (\n         ORDER BY mes ASC\n         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n       ) AS acumulado\nFROM mensual\nORDER BY mes ASC;",
            "expectedOutput": "mes,ingresos,acumulado\n1,3094.78,3094.78\n2,10164.97,13259.75\n3,11413.86,24673.61\n4,10759.52,35433.13\n5,11347.28,46780.41\n6,10923.45,57703.86\n7,9712.65,67416.51"
          }
        ],
        "exercises": [
          {
            "id": "sql-u7-l3-ex1",
            "title": "Mirar el pago inmediatamente anterior con `LAG`",
            "prompt": "Para los primeros 4 pagos del cliente `customer_id = 1` ordenados por `payment_date ASC, payment_id ASC`, muestra `payment_id`, `amount` y el monto del pago anterior bajo el alias `pago_anterior`.",
            "hint": "Escribe `LAG(amount)` antes de `OVER`.",
            "initialCode": "SELECT payment_id, amount,\n       ____ OVER (ORDER BY payment_date ASC, payment_id ASC) AS pago_anterior\nFROM payment\nWHERE customer_id = 1\nORDER BY payment_date ASC, payment_id ASC\nLIMIT 4;",
            "expectedOutput": "payment_id,amount,pago_anterior\n29000,4.99,\n28999,4.99,4.99\n18501,3.99,4.99\n22680,4.99,3.99",
            "referenceSolution": "SELECT payment_id, amount,\n       LAG(amount) OVER (ORDER BY payment_date ASC, payment_id ASC) AS pago_anterior\nFROM payment\nWHERE customer_id = 1\nORDER BY payment_date ASC, payment_id ASC\nLIMIT 4;",
            "mustContain": [
              "LAG(amount)",
              "OVER (ORDER BY payment_date ASC, payment_id ASC)",
              "AS pago_anterior"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l3-ex2",
            "title": "Anticipar el pago siguiente con `LEAD`",
            "prompt": "Para los primeros 4 pagos del cliente `customer_id = 2` ordenados por `payment_date ASC, payment_id ASC`, proyecta `payment_id`, `amount` y `LEAD(amount) OVER (ORDER BY payment_date ASC, payment_id ASC) AS siguiente_pago`.",
            "hint": "Completa con `LEAD(amount) OVER (ORDER BY payment_date ASC, payment_id ASC)`.",
            "initialCode": "SELECT payment_id, amount,\n       ____ AS siguiente_pago\nFROM payment\nWHERE customer_id = 2\nORDER BY payment_date ASC, payment_id ASC\nLIMIT 4;",
            "expectedOutput": "payment_id,amount,siguiente_pago\n29012,5.99,4.99\n22701,4.99,2.99\n29018,2.99,6.99\n29016,6.99,4.99",
            "referenceSolution": "SELECT payment_id, amount,\n       LEAD(amount) OVER (ORDER BY payment_date ASC, payment_id ASC) AS siguiente_pago\nFROM payment\nWHERE customer_id = 2\nORDER BY payment_date ASC, payment_id ASC\nLIMIT 4;",
            "mustContain": [
              "LEAD(amount)",
              "OVER (ORDER BY payment_date ASC, payment_id ASC)",
              "customer_id = 2"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l3-ex3",
            "title": "Acumulado progresivo de pagos del cliente 1",
            "prompt": "La consulta calcula el acumulado de los primeros 5 pagos de `customer_id = 1`, pero falta especificar el marco `ROWS` dentro de `OVER (...)` para asegurar acumulación estricta fila por fila. Completa la cláusula de marco explícita.",
            "hint": "Añade `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` dentro de `OVER (...)`.",
            "initialCode": "SELECT payment_id, amount,\n       SUM(amount) OVER (\n         ORDER BY payment_date ASC, payment_id ASC\n         ____\n       ) AS acumulado\nFROM payment\nWHERE customer_id = 1\nORDER BY payment_date ASC, payment_id ASC\nLIMIT 5;",
            "expectedOutput": "payment_id,amount,acumulado\n29000,4.99,4.99\n28999,4.99,9.98\n18501,3.99,13.97\n22680,4.99,18.96\n22690,5.99,24.95",
            "referenceSolution": "SELECT payment_id, amount,\n       SUM(amount) OVER (\n         ORDER BY payment_date ASC, payment_id ASC\n         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n       ) AS acumulado\nFROM payment\nWHERE customer_id = 1\nORDER BY payment_date ASC, payment_id ASC\nLIMIT 5;",
            "mustContain": [
              "ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW",
              "AS acumulado"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l3-ex4",
            "title": "Tablero mensual integrado con CTE, `LAG` y acumulado",
            "prompt": "A partir de una CTE `mensual` que sume `amount` por mes UTC en `payment`, muestra `mes`, `ingresos`, `mes_anterior` (usando `LAG(ingresos)`) y `acumulado` (usando `SUM(ingresos) OVER (ORDER BY mes ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`), ordenado por `mes ASC`.",
            "hint": "Usa `LAG(ingresos) OVER (ORDER BY mes ASC)` y `SUM(ingresos) OVER (ORDER BY mes ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`.",
            "initialCode": "WITH mensual AS (\n  SELECT EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,\n         SUM(amount) AS ingresos\n  FROM payment\n  GROUP BY EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int\n)\nSELECT mes, ingresos,\n       ____ AS mes_anterior,\n       ____ AS acumulado\nFROM mensual\nORDER BY mes ASC;",
            "expectedOutput": "mes,ingresos,mes_anterior,acumulado\n1,3094.78,,3094.78\n2,10164.97,3094.78,13259.75\n3,11413.86,10164.97,24673.61\n4,10759.52,11413.86,35433.13\n5,11347.28,10759.52,46780.41\n6,10923.45,11347.28,57703.86\n7,9712.65,10923.45,67416.51",
            "referenceSolution": "WITH mensual AS (\n  SELECT EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,\n         SUM(amount) AS ingresos\n  FROM payment\n  GROUP BY EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int\n)\nSELECT mes, ingresos,\n       LAG(ingresos) OVER (ORDER BY mes ASC) AS mes_anterior,\n       SUM(ingresos) OVER (ORDER BY mes ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado\nFROM mensual\nORDER BY mes ASC;",
            "mustContain": [
              "LAG(ingresos) OVER (ORDER BY mes ASC)",
              "ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW",
              "FROM mensual"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Ventanas avanzadas (`NTILE`, `FIRST_VALUE`, `LAST_VALUE`), Vistas y diagnóstico `EXPLAIN`",
      "previousTitles": [],
      "xpReward": 50,
      "content": {
        "context": "Segmentar conjuntos ordenados en cubetas con `NTILE(n)`, extraer extremos de partición con `FIRST_VALUE` y `LAST_VALUE` controlando el marco completo de ventana (`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`), y comprender la arquitectura de vistas (`VIEW` vs `MATERIALIZED VIEW`) junto con la lectura de planes `EXPLAIN (COSTS OFF)` para diagnosticar rendimiento sobre índices reales de Pagila.",
        "theory": "##### 1. Segmentación por cuantiles (`NTILE`) y extremos de ventana (`FIRST_VALUE` / `LAST_VALUE`)\n- `NTILE(n) OVER (ORDER BY ...)`: reparte las filas ordenadas en `n` grupos o cuantiles lo más equilibrados posible (por ejemplo, `NTILE(4)` para cuartiles o `NTILE(3)` para terciles). Si el número de filas no es múltiplo de `n`, los primeros grupos reciben una fila adicional; por ello, el criterio `ORDER BY` debe incluir siempre un desempate único (`film_id`, `customer_id`).\n- `FIRST_VALUE(expr) OVER (...)`: devuelve el valor de `expr` en la primera fila del marco actual de la ventana.\n- `LAST_VALUE(expr) OVER (...)` y la trampa del marco por defecto: cuando una ventana incluye `ORDER BY` sin cláusula de marco explícita, el estándar SQL y PostgreSQL aplican por defecto `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, lo que detiene la ventana en la fila actual (y sus empates) en vez de llegar al final de la partición. Como resultado, `LAST_VALUE` devuelve casi siempre la propia fila actual salvo que declares explícitamente:\n  ```sql\n  ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING\n  ```\n\n##### 2. Vistas (`VIEW` vs `MATERIALIZED VIEW`) y diagnóstico `EXPLAIN (COSTS OFF)` *(sección teórica)*\n> Nota técnica sobre el sandbox: El usuario `codenexus_reader` posee privilegios estrictamente de solo lectura (`SELECT` y `WITH ... SELECT`), por lo que `CREATE VIEW`, `CREATE MATERIALIZED VIEW` y `REFRESH` no se ejecutan en el editor. Asimismo, en la fase de worker del sandbox se evaluará habilitar el prefijo `EXPLAIN (COSTS OFF)` para consultas de solo lectura; entretanto, dado que el validador actual acepta únicamente `SELECT` y `WITH ... SELECT`, ambos bloques se estudian en profundidad teórica y se evalúan conceptualmente en el Examen de la Unidad 7.\n\n- Vista estándar (`CREATE VIEW`): guarda una consulta `SELECT` con nombre (en Pagila existen `customer_list`, `film_list` y `sales_by_film_category`). No duplica filas en disco y siempre devuelve datos actualizados al consultarla, ejecutando la consulta subyacente cada vez.\n- Vista materializada (`CREATE MATERIALIZED VIEW`): almacena físicamente el resultado en disco (en Pagila existe `rental_by_category` junto a su índice único `rental_category`). Acelera reportes costosos, pero sus datos quedan congelados hasta ejecutar `REFRESH MATERIALIZED VIEW nombre;` (o `CONCURRENTLY` si posee índice único).\n- Lectura de planes con `EXPLAIN (COSTS OFF) SELECT ...`: muestra la estrategia elegida por el planificador sin mostrar estimaciones numéricas de costo:\n  - `Seq Scan on film`: recorre toda la tabla secuencialmente (óptimo en tablas pequeñas o filtros amplios).\n  - `Index Scan` / `Index Only Scan`: aprovecha un índice B-Tree existente en Pagila —como `idx_title` en `film(title)`, `idx_actor_last_name` en `actor(last_name)`, `idx_store_id_film_id` en `inventory(store_id, film_id)` o `film_pkey` en `film(film_id)`— para ir directo a las filas buscadas.",
        "comparison": "Usar `LAST_VALUE(title) OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC)` sin `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`: el marco por defecto termina en `CURRENT ROW`, haciendo que cada película sea «su propia última película».\nUsar `NTILE(4)` sin desempate único en `ORDER BY`: filas con igual duración o tarifa pueden caer en cuartiles distintos entre ejecuciones.\nEsperar que una `MATERIALIZED VIEW` refleje inserciones recientes sin ejecutar `REFRESH MATERIALIZED VIEW`.\nCrear un índice esperando que acelere `WHERE title LIKE '%GOLD%'`: un comodín inicial `%` impide usar el índice B-Tree `idx_title` y obliga a un `Seq Scan`.",
        "instructions": "Clasifica en 4 cuartiles (`cuartil`) las películas de `film` con `rating = 'NC-17'` y `film_id <= 35` usando `NTILE(4) OVER (ORDER BY length ASC, film_id ASC)`. Muestra `film_id`, `title`, `length` y `cuartil`, ordenados por `length ASC, film_id ASC`.",
        "initialCode": "SELECT film_id, title, length,\n       ____ OVER (ORDER BY length ASC, film_id ASC) AS cuartil\nFROM film\nWHERE rating = 'NC-17' AND film_id <= 35\nORDER BY length ASC, film_id ASC;",
        "expectedOutput": "film_id,title,length,cuartil\n15,ALIEN CENTER,46,1\n3,ADAPTATION HOLES,50,1\n34,ARABIA DOGMA,62,1\n10,ALADDIN CALENDAR,63,2\n31,APACHE DIVINE,92,2\n14,ALICE FANTASIA,94,3\n29,ANTITRUST TOMATOES,168,3\n27,ANONYMOUS HUMAN,179,4\n16,ALLEY EVOLUTION,180,4",
        "examples": [
          {
            "id": "sql-u7-l4-ejemplo-1",
            "title": "Segmentación en cuartiles con `NTILE(4)` sobre películas `'G'` (`film_id <= 40`)",
            "explanation": "Segmentación en cuartiles con `NTILE(4)` sobre películas `'G'` (`film_id <= 40`)",
            "code": "SELECT film_id, title, length,\n       NTILE(4) OVER (ORDER BY length ASC, film_id ASC) AS cuartil\nFROM film\nWHERE rating = 'G' AND film_id <= 40\nORDER BY length ASC, film_id ASC;",
            "expectedOutput": "film_id,title,length,cuartil\n2,ACE GOLDFINGER,48,1\n25,ANGELS LIFE,74,1\n22,AMISTAD MIDSUMMER,85,2\n26,ANNIE IDENTITY,86,2\n39,ARMAGEDDON LOST,99,3\n4,AFFAIR PREJUDICE,117,3\n11,ALAMO VIDEOTAPE,126,4\n5,AFRICAN EGG,130,4"
          },
          {
            "id": "sql-u7-l4-ejemplo-2",
            "title": "`FIRST_VALUE` y `LAST_VALUE` con marco explícito hasta `UNBOUNDED FOLLOWING`",
            "explanation": "`FIRST_VALUE` y `LAST_VALUE` con marco explícito hasta `UNBOUNDED FOLLOWING`",
            "code": "SELECT rating, film_id, title, length,\n       FIRST_VALUE(title) OVER (\n         PARTITION BY rating\n         ORDER BY length DESC, film_id ASC\n       ) AS mas_larga,\n       LAST_VALUE(title) OVER (\n         PARTITION BY rating\n         ORDER BY length DESC, film_id ASC\n         ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING\n       ) AS mas_corta\nFROM film\nWHERE rating IN ('G', 'R') AND film_id <= 20\nORDER BY rating ASC, length DESC, film_id ASC;",
            "expectedOutput": "rating,film_id,title,length,mas_larga,mas_corta\nG,5,AFRICAN EGG,130,AFRICAN EGG,ACE GOLDFINGER\nG,11,ALAMO VIDEOTAPE,126,AFRICAN EGG,ACE GOLDFINGER\nG,4,AFFAIR PREJUDICE,117,AFRICAN EGG,ACE GOLDFINGER\nG,2,ACE GOLDFINGER,48,AFRICAN EGG,ACE GOLDFINGER\nR,17,ALONE TRIP,82,ALONE TRIP,AIRPORT POLLOCK\nR,20,AMELIE HELLFIGHTERS,79,ALONE TRIP,AIRPORT POLLOCK\nR,8,AIRPORT POLLOCK,54,ALONE TRIP,AIRPORT POLLOCK"
          }
        ],
        "exercises": [
          {
            "id": "sql-u7-l4-ex1",
            "title": "Cuartiles deterministas con `NTILE(4)` en `'NC-17'`",
            "prompt": "Clasifica en 4 cuartiles (`cuartil`) las películas de `film` con `rating = 'NC-17'` y `film_id <= 35` usando `NTILE(4) OVER (ORDER BY length ASC, film_id ASC)`. Muestra `film_id`, `title`, `length` y `cuartil`, ordenados por `length ASC, film_id ASC`.",
            "hint": "Completa con `NTILE(4)` antes de `OVER`.",
            "initialCode": "SELECT film_id, title, length,\n       ____ OVER (ORDER BY length ASC, film_id ASC) AS cuartil\nFROM film\nWHERE rating = 'NC-17' AND film_id <= 35\nORDER BY length ASC, film_id ASC;",
            "expectedOutput": "film_id,title,length,cuartil\n15,ALIEN CENTER,46,1\n3,ADAPTATION HOLES,50,1\n34,ARABIA DOGMA,62,1\n10,ALADDIN CALENDAR,63,2\n31,APACHE DIVINE,92,2\n14,ALICE FANTASIA,94,3\n29,ANTITRUST TOMATOES,168,3\n27,ANONYMOUS HUMAN,179,4\n16,ALLEY EVOLUTION,180,4",
            "referenceSolution": "SELECT film_id, title, length,\n       NTILE(4) OVER (ORDER BY length ASC, film_id ASC) AS cuartil\nFROM film\nWHERE rating = 'NC-17' AND film_id <= 35\nORDER BY length ASC, film_id ASC;",
            "mustContain": [
              "NTILE(4)",
              "OVER (ORDER BY length ASC, film_id ASC)",
              "AS cuartil"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l4-ex2",
            "title": "Película más económica de cada `rating` con `FIRST_VALUE`",
            "prompt": "Para las películas con `film_id <= 10`, proyecta `rating`, `film_id`, `title`, `rental_rate` y `FIRST_VALUE(title) OVER (PARTITION BY rating ORDER BY rental_rate ASC, film_id ASC) AS mas_economica`. Ordena la salida por `rating ASC, rental_rate ASC, film_id ASC`.",
            "hint": "Escribe `FIRST_VALUE(title) OVER (PARTITION BY rating ORDER BY rental_rate ASC, film_id ASC)`.",
            "initialCode": "SELECT rating, film_id, title, rental_rate,\n       ____ AS mas_economica\nFROM film\nWHERE film_id <= 10\nORDER BY rating ASC, rental_rate ASC, film_id ASC;",
            "expectedOutput": "rating,film_id,title,rental_rate,mas_economica\nG,4,AFFAIR PREJUDICE,2.99,AFFAIR PREJUDICE\nG,5,AFRICAN EGG,2.99,AFFAIR PREJUDICE\nG,2,ACE GOLDFINGER,4.99,AFFAIR PREJUDICE\nNC-17,3,ADAPTATION HOLES,2.99,ADAPTATION HOLES\nNC-17,10,ALADDIN CALENDAR,4.99,ADAPTATION HOLES\nPG,1,ACADEMY DINOSAUR,0.99,ACADEMY DINOSAUR\nPG,6,AGENT TRUMAN,2.99,ACADEMY DINOSAUR\nPG-13,9,ALABAMA DEVIL,2.99,ALABAMA DEVIL\nPG-13,7,AIRPLANE SIERRA,4.99,ALABAMA DEVIL\nR,8,AIRPORT POLLOCK,4.99,AIRPORT POLLOCK",
            "referenceSolution": "SELECT rating, film_id, title, rental_rate,\n       FIRST_VALUE(title) OVER (PARTITION BY rating ORDER BY rental_rate ASC, film_id ASC) AS mas_economica\nFROM film\nWHERE film_id <= 10\nORDER BY rating ASC, rental_rate ASC, film_id ASC;",
            "mustContain": [
              "FIRST_VALUE(title)",
              "PARTITION BY rating",
              "ORDER BY rental_rate ASC, film_id ASC",
              "AS mas_economica"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l4-ex3",
            "title": "Corregir la trampa de `LAST_VALUE` con marco completo",
            "prompt": "La consulta busca mostrar en todas las filas el título más largo (`AGENT TRUMAN`) dentro de las películas `'PG'` con `film_id <= 25`, pero al faltar el marco completo devuelve el título de cada fila actual. Añade la cláusula `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` dentro de `OVER (...)`.",
            "hint": "Añade `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` debajo de `ORDER BY length ASC, film_id ASC`.",
            "initialCode": "-- Agrega el marco completo para que LAST_VALUE alcance la última fila\nSELECT film_id, title, length,\n       LAST_VALUE(title) OVER (\n         ORDER BY length ASC, film_id ASC\n         ____\n       ) AS titulo_mas_largo\nFROM film\nWHERE rating = 'PG' AND film_id <= 25\nORDER BY length ASC, film_id ASC;",
            "expectedOutput": "film_id,title,length,titulo_mas_largo\n1,ACADEMY DINOSAUR,86,AGENT TRUMAN\n19,AMADEUS HOLY,113,AGENT TRUMAN\n12,ALASKA PHANTOM,136,AGENT TRUMAN\n13,ALI FOREVER,150,AGENT TRUMAN\n6,AGENT TRUMAN,169,AGENT TRUMAN",
            "referenceSolution": "SELECT film_id, title, length,\n       LAST_VALUE(title) OVER (\n         ORDER BY length ASC, film_id ASC\n         ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING\n       ) AS titulo_mas_largo\nFROM film\nWHERE rating = 'PG' AND film_id <= 25\nORDER BY length ASC, film_id ASC;",
            "mustContain": [
              "LAST_VALUE(title)",
              "ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING",
              "AS titulo_mas_largo"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u7-l4-ex4",
            "title": "Cuartiles de gasto y líder de clientes con CTE, `NTILE` y `FIRST_VALUE`",
            "prompt": "En una CTE `gasto_clientes`, suma `amount` como `total_gastado` para los clientes con `customer_id <= 8` en `payment`. En la consulta principal proyecta `customer_id`, `total_gastado`, `NTILE(4) OVER (ORDER BY total_gastado DESC, customer_id ASC) AS cuartil` y `FIRST_VALUE(total_gastado) OVER (ORDER BY total_gastado DESC, customer_id ASC) AS mayor_gasto`, ordenados por `total_gastado DESC, customer_id ASC`.",
            "hint": "Usa `NTILE(4) OVER (ORDER BY total_gastado DESC, customer_id ASC)` para `cuartil` y `FIRST_VALUE(total_gastado) OVER (ORDER BY total_gastado DESC, customer_id ASC)` para `mayor_gasto`.",
            "initialCode": "WITH gasto_clientes AS (\n  SELECT customer_id, SUM(amount) AS total_gastado\n  FROM payment\n  WHERE customer_id <= 8\n  GROUP BY customer_id\n)\nSELECT customer_id, total_gastado,\n       ____ AS cuartil,\n       ____ AS mayor_gasto\nFROM gasto_clientes\nORDER BY total_gastado DESC, customer_id ASC;",
            "expectedOutput": "customer_id,total_gastado,cuartil,mayor_gasto\n7,151.67,1,151.67\n5,144.62,1,151.67\n3,135.74,2,151.67\n2,128.73,2,151.67\n1,118.68,3,151.67\n6,93.72,3,151.67\n8,92.76,4,151.67\n4,81.78,4,151.67",
            "referenceSolution": "WITH gasto_clientes AS (\n  SELECT customer_id, SUM(amount) AS total_gastado\n  FROM payment\n  WHERE customer_id <= 8\n  GROUP BY customer_id\n)\nSELECT customer_id, total_gastado,\n       NTILE(4) OVER (ORDER BY total_gastado DESC, customer_id ASC) AS cuartil,\n       FIRST_VALUE(total_gastado) OVER (ORDER BY total_gastado DESC, customer_id ASC) AS mayor_gasto\nFROM gasto_clientes\nORDER BY total_gastado DESC, customer_id ASC;",
            "mustContain": [
              "NTILE(4) OVER (ORDER BY total_gastado DESC, customer_id ASC)",
              "FIRST_VALUE(total_gastado) OVER (ORDER BY total_gastado DESC, customer_id ASC)",
              "FROM gasto_clientes"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Analítica de ventana y arquitectura SQL",
    "description": "Evalúa conceptos y práctica ejecutable de Analítica de ventana y arquitectura SQL. Aprobarlo otorga XP y desbloquea la unidad siguiente.",
    "xpReward": 85,
    "passingScore": 70,
    "theoryQuestions": [
      {
        "id": "sql-u7-q1",
        "prompt": "¿Qué diferencia fundamental existe entre `GROUP BY rating` y `AVG(length) OVER (PARTITION BY rating)`?",
        "options": [
          "`GROUP BY` colapsa las filas devolviendo una fila por `rating`; la función de ventana conserva todas las filas individuales añadiendo el promedio de su grupo.",
          "`PARTITION BY` solo funciona con `COUNT(*)`.",
          "`OVER` elimina automáticamente las filas con `NULL`.",
          "`GROUP BY` no admite funciones numéricas."
        ],
        "correctIndex": 0,
        "explanation": "Las funciones de ventana evalúan cálculos sobre particiones sin reducir la granularidad ni colapsar las filas originales."
      },
      {
        "id": "sql-u7-q2",
        "prompt": "Si las 3 primeras películas ordenadas por duración empatan en `185` minutos y la cuarta dura `184`, ¿qué valores devuelve `DENSE_RANK() OVER (ORDER BY length DESC)` para esas 4 filas?",
        "options": [
          "`1, 2, 3, 4`",
          "`1, 1, 1, 4`",
          "`1, 1, 1, 2`",
          "`1, 2, 2, 3`"
        ],
        "correctIndex": 2,
        "explanation": "`DENSE_RANK()` asigna igual rango a los empates (`1`) y continúa en el entero consecutivo inmediato (`2`) sin saltos."
      },
      {
        "id": "sql-u7-q3",
        "prompt": "Al usar `LAG(ingresos) OVER (ORDER BY mes ASC)` en una serie mensual de enero a julio, ¿qué devuelve para el mes 1?",
        "options": [
          "`0` automáticamente.",
          "El ingreso del mes 7 (circular).",
          "Un error por fila fuera de rango.",
          "`NULL`, porque no existe una fila anterior en la partición (salvo que se indique un valor por defecto)."
        ],
        "correctIndex": 3,
        "explanation": "Cuando no hay fila precedente dentro de la ventana, `LAG` retorna `NULL` por defecto."
      },
      {
        "id": "sql-u7-q4",
        "prompt": "¿Qué propósito cumple una restricción `FOREIGN KEY` en una sentencia `CREATE TABLE` (DDL)?",
        "options": [
          "Acelerar automáticamente cualquier consulta `LIKE '%texto%'`.",
          "Garantizar integridad referencial exigiendo que cada valor no nulo exista previamente en la clave primaria/única referenciada.",
          "Convertir la tabla en de solo lectura.",
          "Eliminar duplicados en consultas `SELECT`."
        ],
        "correctIndex": 1,
        "explanation": "Una `FOREIGN KEY` impide registros huérfanos verificando que la referencia exista en la tabla padre."
      },
      {
        "id": "sql-u7-q5",
        "prompt": "En Pagila, ¿por qué existe un índice B-Tree en `actor(last_name)` y por qué el nombre del país se guarda en `country` en lugar de repetirse en cada fila de `address`?",
        "options": [
          "El índice B-Tree acelera búsquedas y rangos ordenados sobre `last_name`, y separar `country` evita redundancia y anomalías de actualización (3FN).",
          "Porque PostgreSQL prohíbe más de 4 columnas en `address`.",
          "Porque los índices B-Tree reemplazan a `PRIMARY KEY`.",
          "Para permitir que `address` tenga valores `NULL` en `city_id`."
        ],
        "correctIndex": 0,
        "explanation": "Los índices B-Tree optimizan búsquedas/ordenamientos y la Tercera Forma Normal (3FN) elimina dependencias transitivas evitando inconsistencias al actualizar nombres de países."
      },
      {
        "id": "sql-u7-q6",
        "prompt": "Si dentro de una transacción (`BEGIN; ...`) ejecutas un `UPDATE` en una cuenta y falla la segunda sentencia `INSERT` antes de confirmar, ¿qué propiedad ACID garantiza que `ROLLBACK;` deje la base intacta como al inicio?",
        "options": [
          "Aislamiento (*Isolation*).",
          "Durabilidad (*Durability*).",
          "Atomicidad (*Atomicity*).",
          "Indexación (*Indexing*)."
        ],
        "correctIndex": 2,
        "explanation": "La atomicidad asegura el principio «todo o nada»: si la transacción no se confirma con `COMMIT`, todos sus cambios parciales se revierten."
      },
      {
        "id": "sql-u7-q7",
        "prompt": "En Pagila coexisten vistas estándar (como `film_list`) y la vista materializada `rental_by_category`. ¿Qué distingue a una `MATERIALIZED VIEW` de una `VIEW` tradicional?",
        "options": [
          "La `VIEW` tradicional ocupa más espacio en disco porque copia todas las filas.",
          "La `MATERIALIZED VIEW` persiste los resultados en disco para lecturas rápidas y requiere `REFRESH MATERIALIZED VIEW` para actualizarse cuando cambian las tablas base.",
          "La `MATERIALIZED VIEW` no admite funciones de agregación como `SUM`.",
          "Una `VIEW` tradicional impide hacer `SELECT` sobre ella."
        ],
        "correctIndex": 1,
        "explanation": "Una vista normal evalúa su consulta al vuelo sin almacenar filas; una vista materializada guarda el resultado calculado y debe refrescarse explícitamente para reflejar datos nuevos."
      },
      {
        "id": "sql-u7-q8",
        "prompt": "Al inspeccionar `EXPLAIN (COSTS OFF) SELECT actor_id, first_name FROM actor WHERE last_name = 'DAVIS';` en Pagila (donde existe el índice B-Tree `idx_actor_last_name`), ¿qué indica un nodo `Index Scan using idx_actor_last_name` frente a `Seq Scan on actor`?",
        "options": [
          "Que la consulta eliminó el índice después de ejecutarse.",
          "Que PostgreSQL ignoró la cláusula `WHERE`.",
          "Que la consulta modificó la tabla `actor` en disco.",
          "Que el planificador utilizó el índice B-Tree `idx_actor_last_name` para localizar las filas sin escanear secuencialmente toda la tabla."
        ],
        "correctIndex": 3,
        "explanation": "`Index Scan` indica acceso dirigido mediante el índice B-Tree existente, a diferencia de `Seq Scan`, que recorre todas las páginas de la tabla de principio a fin."
      }
    ],
    "practicalTasks": [
      {
        "id": "sql-u7-p1",
        "title": "Top-2 películas más largas en `'G'` y `'R'`",
        "prompt": "De las películas de `film` con `rating IN ('G', 'R')`, calcula `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC) AS puesto` dentro de una CTE `top_pelis`. En la consulta exterior selecciona `rating`, `puesto`, `film_id`, `title` y `length` para `puesto <= 2`, ordenados por `rating ASC, puesto ASC`.",
        "hint": "Usa `ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC)` y filtra `WHERE puesto <= 2`.",
        "initialCode": "WITH top_pelis AS (\n  SELECT rating, film_id, title, length,\n         ____ AS puesto\n  FROM film\n  WHERE rating IN ('G', 'R')\n)\nSELECT rating, puesto, film_id, title, length\nFROM top_pelis\nWHERE ____\nORDER BY rating ASC, puesto ASC;",
        "expectedOutput": "rating,puesto,film_id,title,length\nG,1,182,CONTROL ANTHEM,185\nG,2,212,DARN FORRESTER,185\nR,1,426,HOME PITY,185\nR,2,817,SOLDIERS EVOLUTION,185",
        "referenceSolution": "WITH top_pelis AS (\n  SELECT rating, film_id, title, length,\n         ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC) AS puesto\n  FROM film\n  WHERE rating IN ('G', 'R')\n)\nSELECT rating, puesto, film_id, title, length\nFROM top_pelis\nWHERE puesto <= 2\nORDER BY rating ASC, puesto ASC;",
        "mustContain": [
          "ROW_NUMBER() OVER (PARTITION BY rating ORDER BY length DESC, film_id ASC)",
          "puesto <= 2"
        ],
        "mustNotContain": []
      },
      {
        "id": "sql-u7-p2",
        "title": "Variación mensual y acumulado del primer cuatrimestre de 2022",
        "prompt": "En una CTE `mensual`, agrupa `payment` por mes UTC (`EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes`) restringiendo a los 4 primeros meses (`<= 4`) y suma `amount` como `ingresos`. Luego muestra `mes`, `ingresos`, `ingresos - LAG(ingresos) OVER (ORDER BY mes ASC) AS delta_mes` y `acumulado` (`SUM(ingresos) OVER (ORDER BY mes ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`), ordenado por `mes ASC`.",
        "hint": "Escribe `ingresos - LAG(ingresos) OVER (ORDER BY mes ASC)` para `delta_mes` y `SUM(ingresos) OVER (ORDER BY mes ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` para `acumulado`.",
        "initialCode": "WITH mensual AS (\n  SELECT EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,\n         SUM(amount) AS ingresos\n  FROM payment\n  WHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int <= 4\n  GROUP BY EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int\n)\nSELECT mes, ingresos,\n       ____ AS delta_mes,\n       ____ AS acumulado\nFROM mensual\nORDER BY mes ASC;",
        "expectedOutput": "mes,ingresos,delta_mes,acumulado\n1,3094.78,,3094.78\n2,10164.97,7070.19,13259.75\n3,11413.86,1248.89,24673.61\n4,10759.52,-654.34,35433.13",
        "referenceSolution": "WITH mensual AS (\n  SELECT EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes,\n         SUM(amount) AS ingresos\n  FROM payment\n  WHERE EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int <= 4\n  GROUP BY EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int\n)\nSELECT mes, ingresos,\n       ingresos - LAG(ingresos) OVER (ORDER BY mes ASC) AS delta_mes,\n       SUM(ingresos) OVER (ORDER BY mes ASC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado\nFROM mensual\nORDER BY mes ASC;",
        "mustContain": [
          "LAG(ingresos) OVER (ORDER BY mes ASC)",
          "ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW",
          "AS delta_mes",
          "AS acumulado"
        ],
        "mustNotContain": []
      },
      {
        "id": "sql-u7-p3",
        "title": "Terciles y película más larga por `rating` con `NTILE` y `LAST_VALUE`",
        "prompt": "Para las películas de `film` con `rating IN ('G', 'PG')` y `film_id <= 30`, proyecta `rating`, `film_id`, `title`, `length`, el tercil dentro de su `rating` (`NTILE(3) OVER (PARTITION BY rating ORDER BY length ASC, film_id ASC) AS tercil`) y la película más larga de su `rating` usando `LAST_VALUE(title)` con marco completo `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` (`AS mas_larga`). Ordena por `rating ASC, length ASC, film_id ASC`.",
        "hint": "Usa `NTILE(3) OVER (PARTITION BY rating ORDER BY length ASC, film_id ASC)` para `tercil` y `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` dentro del `OVER` de `LAST_VALUE`.",
        "initialCode": "SELECT rating, film_id, title, length,\n       ____ AS tercil,\n       LAST_VALUE(title) OVER (\n         PARTITION BY rating\n         ORDER BY length ASC, film_id ASC\n         ____\n       ) AS mas_larga\nFROM film\nWHERE rating IN ('G', 'PG') AND film_id <= 30\nORDER BY rating ASC, length ASC, film_id ASC;",
        "expectedOutput": "rating,film_id,title,length,tercil,mas_larga\nG,2,ACE GOLDFINGER,48,1,AFRICAN EGG\nG,25,ANGELS LIFE,74,1,AFRICAN EGG\nG,22,AMISTAD MIDSUMMER,85,1,AFRICAN EGG\nG,26,ANNIE IDENTITY,86,2,AFRICAN EGG\nG,4,AFFAIR PREJUDICE,117,2,AFRICAN EGG\nG,11,ALAMO VIDEOTAPE,126,3,AFRICAN EGG\nG,5,AFRICAN EGG,130,3,AFRICAN EGG\nPG,1,ACADEMY DINOSAUR,86,1,AGENT TRUMAN\nPG,19,AMADEUS HOLY,113,1,AGENT TRUMAN\nPG,12,ALASKA PHANTOM,136,2,AGENT TRUMAN\nPG,13,ALI FOREVER,150,2,AGENT TRUMAN\nPG,6,AGENT TRUMAN,169,3,AGENT TRUMAN",
        "referenceSolution": "SELECT rating, film_id, title, length,\n       NTILE(3) OVER (PARTITION BY rating ORDER BY length ASC, film_id ASC) AS tercil,\n       LAST_VALUE(title) OVER (\n         PARTITION BY rating\n         ORDER BY length ASC, film_id ASC\n         ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING\n       ) AS mas_larga\nFROM film\nWHERE rating IN ('G', 'PG') AND film_id <= 30\nORDER BY rating ASC, length ASC, film_id ASC;",
        "mustContain": [
          "NTILE(3) OVER (PARTITION BY rating ORDER BY length ASC, film_id ASC)",
          "LAST_VALUE(title) OVER",
          "ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING",
          "AS mas_larga"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
data.lessons.forEach((lesson, index) => { lesson.type = index === 0 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED; });
export const unit7: SectionSeed = data;
