import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

const data = {
  "concept": {
    "slug": "fundamentos-select",
    "previousSlugs": [
      "sql-basics"
    ],
    "title": "Fundamentos de consulta",
    "description": "Fundamentos de consulta SQL",
    "orderIndex": 1
  },
  "lessons": [
    {
      "title": "Anatomía de `SELECT`, `FROM` y alias (`AS`)",
      "previousTitle": "Ejecutar una consulta sencilla",
      "previousTitles": [
        "Ejecutar una consulta sencilla",
        "Introducción a las Bases de Datos",
        "Leer datos de una tabla",
        "Tu Primera Consulta",
        "Escoger columnas específicas",
        "Seleccionando Columnas Específicas"
      ],
      "xpReward": 15,
      "content": {
        "context": "Construir consultas `SELECT` básicas en PostgreSQL leyendo columnas específicas de `film` y `actor` y renombrándolas con alias `AS`. En aplicaciones reales de catálogo o facturación, la API y los reportes CSV esperan nombres de columnas exactos y solo los campos necesarios para reducir transferencia de datos.",
        "theory": "En SQL declarativo describes qué resultado quieres obtener y no cómo recorrer el disco. La cláusula `FROM` indica la tabla origen (por ejemplo, `FROM film`), mientras que la lista de `SELECT` define qué columnas o expresiones calculadas formarán la tabla de salida. Incluso puedes ejecutar `SELECT` sin `FROM` para evaluar constantes o expresiones matemáticas simples.\n\nCada columna o expresión proyectada puede recibir un nombre legible en la salida mediante `AS nombre_alias`. En `psql --csv`, los alias definen exactamente los encabezados de la primera línea CSV, aunque no modifican los nombres reales de la tabla almacenada en la base de datos.\n\nPara asegurar salidas reproducibles en nuestras primeras consultas sobre tablas de Pagila, acompañamos `SELECT ... FROM ...` con `ORDER BY <clave_primaria> ASC` y `LIMIT <n>` para mostrar un subconjunto estable y compacto.",
        "comparison": "Usar `SELECT *` en reportes productivos devuelve columnas pesadas innecesarias (como `fulltext` o `description` en `film`) y rompe contratos CSV si el esquema cambia.\nOlvidar la coma entre columnas en `SELECT title AS pelicula rental_rate` provoca que PostgreSQL interprete `rental_rate` como alias de `title` o falle por sintaxis.\nPoner alias con espacios sin comillas dobles (`AS tarifa doble`) produce un error; en SQL estándar se usan nombres en `snake_case` (`tarifa_doble`).",
        "instructions": "Escribe una consulta sin `FROM` que devuelva el texto `'SQL'` bajo el alias `lenguaje` y el número `15` bajo el alias `version`.",
        "initialCode": "-- Devuelve 'SQL' como lenguaje y 15 como version\nSELECT ____ AS lenguaje, ____ AS version;",
        "expectedOutput": "lenguaje,version\nSQL,15",
        "examples": [
          {
            "id": "sql-u1-l1-ejemplo-1",
            "title": "Expresión literal sin tabla y contrato de encabezados",
            "explanation": "Expresión literal sin tabla y contrato de encabezados",
            "code": "SELECT 'Pagila' AS catalogo, 2022 AS anio_datos;",
            "expectedOutput": "catalogo,anio_datos\nPagila,2022"
          },
          {
            "id": "sql-u1-l1-ejemplo-2",
            "title": "Proyección con alias sobre `film` ordenada por clave primaria",
            "explanation": "Proyección con alias sobre `film` ordenada por clave primaria",
            "code": "SELECT film_id, title AS pelicula, rental_rate AS tarifa\nFROM film\nORDER BY film_id ASC\nLIMIT 3;",
            "expectedOutput": "film_id,pelicula,tarifa\n1,ACADEMY DINOSAUR,0.99\n2,ACE GOLDFINGER,4.99\n3,ADAPTATION HOLES,2.99"
          }
        ],
        "exercises": [
          {
            "id": "sql-u1-l1-ex1",
            "title": "Consulta directa con alias",
            "prompt": "Escribe una consulta sin `FROM` que devuelva el texto `'SQL'` bajo el alias `lenguaje` y el número `15` bajo el alias `version`.",
            "hint": "Las cadenas de texto en SQL se escriben entre comillas simples `'SQL'`, y los enteros van sin comillas.",
            "initialCode": "-- Devuelve 'SQL' como lenguaje y 15 como version\nSELECT ____ AS lenguaje, ____ AS version;",
            "expectedOutput": "lenguaje,version\nSQL,15",
            "referenceSolution": "SELECT 'SQL' AS lenguaje, 15 AS version;",
            "mustContain": [
              "SELECT",
              "AS lenguaje",
              "AS version"
            ],
            "mustNotContain": [
              "FROM"
            ]
          },
          {
            "id": "sql-u1-l1-ex2",
            "title": "Proyección de actores con alias en español",
            "prompt": "Consulta la tabla `actor` para mostrar `first_name` como `nombre` y `last_name` como `apellido` de los primeros 3 actores ordenados por `actor_id` ascendente.",
            "hint": "Escribe `first_name AS nombre, last_name AS apellido` después de `SELECT`.",
            "initialCode": "SELECT ____ AS nombre, ____ AS apellido\nFROM actor\nORDER BY actor_id ASC\nLIMIT 3;",
            "expectedOutput": "nombre,apellido\nPENELOPE,GUINESS\nNICK,WAHLBERG\nED,CHASE",
            "referenceSolution": "SELECT first_name AS nombre, last_name AS apellido\nFROM actor\nORDER BY actor_id ASC\nLIMIT 3;",
            "mustContain": [
              "first_name",
              "last_name",
              "FROM actor",
              "ORDER BY actor_id"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u1-l1-ex3",
            "title": "Corregir proyección excesiva y encabezados",
            "prompt": "La consulta inicial devuelve todas las columnas de `film` y encabezados incorrectos. Modifícala para devolver únicamente `film_id`, `title` con alias `titulo` y `release_year` con alias `anio`, ordenados por `film_id ASC` con `LIMIT 4`.",
            "hint": "Sustituye `*` por `film_id, title AS titulo, release_year AS anio`.",
            "initialCode": "-- Corrige la proyección para cumplir el contrato film_id,titulo,anio\nSELECT *\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,titulo,anio\n1,ACADEMY DINOSAUR,2012\n2,ACE GOLDFINGER,2023\n3,ADAPTATION HOLES,2017\n4,AFFAIR PREJUDICE,2023",
            "referenceSolution": "SELECT film_id, title AS titulo, release_year AS anio\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "mustContain": [
              "film_id",
              "title AS titulo",
              "release_year AS anio",
              "FROM film"
            ],
            "mustNotContain": [
              "SELECT *"
            ]
          },
          {
            "id": "sql-u1-l1-ex4",
            "title": "Expresión aritmética calculada por fila",
            "prompt": "Calcula una tarifa promocional doble para las primeras 3 películas de `film` ordenadas por `film_id ASC`: muestra `film_id`, `title` y `rental_rate * 2` bajo el alias `tarifa_doble`.",
            "hint": "La expresión en `SELECT` es `rental_rate * 2 AS tarifa_doble`.",
            "initialCode": "SELECT film_id, title, ____ AS tarifa_doble\nFROM film\nORDER BY film_id ASC\nLIMIT 3;",
            "expectedOutput": "film_id,title,tarifa_doble\n1,ACADEMY DINOSAUR,1.98\n2,ACE GOLDFINGER,9.98\n3,ADAPTATION HOLES,5.98",
            "referenceSolution": "SELECT film_id, title, rental_rate * 2 AS tarifa_doble\nFROM film\nORDER BY film_id ASC\nLIMIT 3;",
            "mustContain": [
              "rental_rate * 2",
              "AS tarifa_doble",
              "FROM film",
              "LIMIT 3"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Eliminación de duplicados con `DISTINCT`",
      "previousTitle": "Eliminar duplicados con DISTINCT",
      "previousTitles": [
        "Eliminar duplicados con DISTINCT",
        "Eliminando Duplicados con DISTINCT"
      ],
      "xpReward": 20,
      "content": {
        "context": "Extraer valores únicos y combinaciones irrepetibles de columnas mediante `SELECT DISTINCT` sobre `film` y `customer`. Cuando construyes filtros desplegables en una interfaz web (por ejemplo, clasificaciones MPAA o años de lanzamiento disponibles), necesitas el catálogo sin repeticiones.",
        "theory": "Por defecto, `SELECT` conserva todas las filas de la tabla origen, incluso si dos filas tienen exactamente los mismos valores en las columnas proyectadas. Al colocar `DISTINCT` inmediatamente después de `SELECT`, PostgreSQL compara la tupla completa de columnas proyectadas y elimina los duplicados exactos.\n\nCuando listas una sola columna (`SELECT DISTINCT rating FROM film`), obtienes el dominio único de esa columna. Cuando listas dos o más columnas (`SELECT DISTINCT rental_duration, rating FROM film`), `DISTINCT` elimina únicamente las filas donde todas las columnas seleccionadas coinciden simultáneamente.\n\nRecuerda que `DISTINCT` afecta a toda la lista de `SELECT`, no solo a la primera columna, y que conviene acompañarlo de `ORDER BY` sobre las columnas proyectadas para que la lista de opciones aparezca ordenada de forma predecible.",
        "comparison": "Incluir una clave primaria como `film_id` junto a `DISTINCT rating` anula la deduplicación porque cada `film_id` es único.\nEscribir `SELECT rating DISTINCT` genera error de sintaxis; `DISTINCT` siempre va justo después de `SELECT`.\nOrdenar por una columna que no aparece en el `SELECT DISTINCT` provoca un error en PostgreSQL (`SELECT DISTINCT expressions must appear in ORDER BY`).",
        "instructions": "Lista los valores distintos de `rental_duration` existentes en `film`, ordenados de menor a mayor.",
        "initialCode": "SELECT ____ rental_duration\nFROM film\nORDER BY rental_duration ASC;",
        "expectedOutput": "rental_duration\n3\n4\n5\n6\n7",
        "examples": [
          {
            "id": "sql-u1-l2-ejemplo-1",
            "title": "Dominio único de clasificaciones en `film`",
            "explanation": "Dominio único de clasificaciones en `film`",
            "code": "SELECT DISTINCT rating\nFROM film\nORDER BY rating ASC;",
            "expectedOutput": "rating\nG\nNC-17\nPG\nPG-13\nR"
          },
          {
            "id": "sql-u1-l2-ejemplo-2",
            "title": "Pares únicos de duración de alquiler y clasificación",
            "explanation": "Pares únicos de duración de alquiler y clasificación",
            "code": "SELECT DISTINCT rental_duration, rating\nFROM film\nORDER BY rental_duration ASC, rating ASC\nLIMIT 6;",
            "expectedOutput": "rental_duration,rating\n3,G\n3,NC-17\n3,PG\n3,PG-13\n3,R\n4,G"
          }
        ],
        "exercises": [
          {
            "id": "sql-u1-l2-ex1",
            "title": "Plazos de alquiler disponibles",
            "prompt": "Lista los valores distintos de `rental_duration` existentes en `film`, ordenados de menor a mayor.",
            "hint": "Coloca `DISTINCT` justo entre `SELECT` y `rental_duration`.",
            "initialCode": "SELECT ____ rental_duration\nFROM film\nORDER BY rental_duration ASC;",
            "expectedOutput": "rental_duration\n3\n4\n5\n6\n7",
            "referenceSolution": "SELECT DISTINCT rental_duration\nFROM film\nORDER BY rental_duration ASC;",
            "mustContain": [
              "SELECT DISTINCT",
              "rental_duration",
              "ORDER BY rental_duration"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u1-l2-ex2",
            "title": "Primeros años de estreno en el catálogo",
            "prompt": "Obtén los primeros 5 valores distintos de `release_year` de la tabla `film`, ordenados ascendentemente.",
            "hint": "Escribe `SELECT DISTINCT release_year`.",
            "initialCode": "-- Selecciona los 5 primeros años de estreno distintos\nSELECT ____\nFROM film\nORDER BY release_year ASC\nLIMIT 5;",
            "expectedOutput": "release_year\n2006\n2007\n2008\n2009\n2010",
            "referenceSolution": "SELECT DISTINCT release_year\nFROM film\nORDER BY release_year ASC\nLIMIT 5;",
            "mustContain": [
              "DISTINCT",
              "release_year",
              "ORDER BY release_year",
              "LIMIT 5"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u1-l2-ex3",
            "title": "Eliminar columna que rompe la deduplicación",
            "prompt": "La consulta actual incluye `film_id`, haciendo que salgan 1 000 filas en lugar de las tarifas únicas de alquiler. Corrige la consulta para devolver solo las tarifas distintas (`rental_rate`) ordenadas ascendentemente.",
            "hint": "Quita `film_id` tanto del `SELECT` como del `ORDER BY`.",
            "initialCode": "-- Corrige para obtener solo las tarifas únicas de rental_rate\nSELECT DISTINCT film_id, rental_rate\nFROM film\nORDER BY rental_rate ASC, film_id ASC;",
            "expectedOutput": "rental_rate\n0.99\n2.99\n4.99",
            "referenceSolution": "SELECT DISTINCT rental_rate\nFROM film\nORDER BY rental_rate ASC;",
            "mustContain": [
              "DISTINCT rental_rate",
              "ORDER BY rental_rate"
            ],
            "mustNotContain": [
              "film_id"
            ]
          },
          {
            "id": "sql-u1-l2-ex4",
            "title": "Combinaciones activas por tienda",
            "prompt": "Muestra todas las combinaciones distintas de `store_id` y `active` presentes en la tabla `customer`, ordenadas por `store_id ASC` y luego por `active ASC`.",
            "hint": "Proyecta `store_id, active` y ordena con `ORDER BY store_id ASC, active ASC`.",
            "initialCode": "SELECT DISTINCT ____\nFROM customer\nORDER BY ____;",
            "expectedOutput": "store_id,active\n1,0\n1,1\n2,0\n2,1",
            "referenceSolution": "SELECT DISTINCT store_id\nFROM customer\nORDER BY active;",
            "mustContain": [
              "DISTINCT",
              "store_id",
              "active",
              "FROM customer",
              "ORDER BY"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Filtrado preciso con `WHERE` y comparadores",
      "previousTitle": "Filtrar filas con WHERE",
      "previousTitles": [
        "Filtrar filas con WHERE",
        "Filtrando con WHERE",
        "Filtrar filas con una condición",
        "Prueba de Conocimiento: Conceptos Básicos de SQL"
      ],
      "xpReward": 20,
      "content": {
        "context": "Restringir qué filas participan en el resultado mediante la cláusula `WHERE` y los operadores comparativos (`=`, `<>`, `>`, `>=`, `<`, `<=`). En operaciones diarias de soporte o consulta de inventario, casi nunca lees la tabla entera: filtras un identificador, un umbral de duración o un estado específico.",
        "theory": "La cláusula `WHERE` se ubica después de `FROM` y antes de `ORDER BY`. Para cada fila candidata de la tabla origen, PostgreSQL evalúa el predicado lógico de `WHERE`: solo las filas donde la condición resulta verdadera (`TRUE`) pasan a la etapa de proyección `SELECT`.\n\nLos operadores de comparación estándar en SQL son:\n- `=` (igual a) y `<>` o `!=` (distinto de).\n- `>` (mayor que), `>=` (mayor o igual que), `<` (menor que) y `<=` (menor o igual que).\n\nLos literales de texto y valores de tipo `mpaa_rating` (`'G'`, `'PG'`, etc.) deben ir entre comillas simples `'...'` y respetan mayúsculas y minúsculas. Los números (`5`, `180`, `0.99`) se escriben sin comillas.",
        "comparison": "Confundir `>` con `>=` o `<` con `<=`: `length > 180` excluye las películas de exactamente 180 minutos.\nUsar `==` (estilo JavaScript/Python) en lugar de `=`: en SQL estándar el operador de igualdad es un solo `=`.\nColocar `WHERE` después de `ORDER BY` provoca un error de sintaxis inmediato.",
        "instructions": "Selecciona `first_name` y `last_name` de la tabla `actor` para el registro cuyo `actor_id` es `10`.",
        "initialCode": "SELECT first_name, last_name\nFROM actor\nWHERE ____;",
        "expectedOutput": "first_name,last_name\nCHRISTIAN,GABLE",
        "examples": [
          {
            "id": "sql-u1-l3-ejemplo-1",
            "title": "Búsqueda puntual por clave primaria con `=`",
            "explanation": "Búsqueda puntual por clave primaria con `=`",
            "code": "SELECT actor_id, first_name, last_name\nFROM actor\nWHERE actor_id = 5;",
            "expectedOutput": "actor_id,first_name,last_name\n5,JOHNNY,LOLLOBRIGIDA"
          },
          {
            "id": "sql-u1-l3-ejemplo-2",
            "title": "Filtro por umbral numérico `>` sobre duración",
            "explanation": "Filtro por umbral numérico `>` sobre duración",
            "code": "SELECT film_id, title, length\nFROM film\nWHERE length > 180\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title,length\n24,ANALYZE HOOSIERS,181\n50,BAKED CLEOPATRA,182\n128,CATCH AMISTAD,183\n141,CHICAGO NORTH,185"
          }
        ],
        "exercises": [
          {
            "id": "sql-u1-l3-ex1",
            "title": "Ficha puntual de actor",
            "prompt": "Selecciona `first_name` y `last_name` de la tabla `actor` para el registro cuyo `actor_id` es `10`.",
            "hint": "Completa la condición con `actor_id = 10`.",
            "initialCode": "SELECT first_name, last_name\nFROM actor\nWHERE ____;",
            "expectedOutput": "first_name,last_name\nCHRISTIAN,GABLE",
            "referenceSolution": "SELECT first_name, last_name\nFROM actor\nWHERE actor_id = 10;",
            "mustContain": [
              "WHERE",
              "actor_id = 10",
              "FROM actor"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u1-l3-ex2",
            "title": "Filtrado por clasificación de texto",
            "prompt": "Muestra `film_id`, `title` y `rating` de las primeras 4 películas de `film` cuya clasificación (`rating`) sea `'G'`, ordenadas por `film_id ASC`.",
            "hint": "Los valores de clasificación van entre comillas simples: `rating = 'G'`.",
            "initialCode": "SELECT film_id, title, rating\nFROM film\nWHERE ____\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title,rating\n2,ACE GOLDFINGER,G\n4,AFFAIR PREJUDICE,G\n5,AFRICAN EGG,G\n11,ALAMO VIDEOTAPE,G",
            "referenceSolution": "SELECT film_id, title, rating\nFROM film\nWHERE rating = 'G'\nORDER BY film_id ASC\nLIMIT 4;",
            "mustContain": [
              "rating = 'G'",
              "ORDER BY film_id",
              "LIMIT 4"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u1-l3-ex3",
            "title": "Límite inclusivo `<=` frente a `<`",
            "prompt": "La consulta actual usa `rental_duration < 3`, pero `3` es el plazo mínimo de alquiler en Pagila, así que devuelve 0 filas. Corrige el operador para incluir plazos menores o iguales a 3 días en las películas con `film_id <= 10`, ordenadas por `film_id ASC`.",
            "hint": "Cambia `<` por `<=` en `rental_duration <= 3`.",
            "initialCode": "-- Corrige el operador para incluir rental_duration igual a 3\nSELECT film_id, title, rental_duration\nFROM film\nWHERE rental_duration < 3 AND film_id <= 10\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,title,rental_duration\n2,ACE GOLDFINGER,3\n6,AGENT TRUMAN,3\n9,ALABAMA DEVIL,3",
            "referenceSolution": "SELECT film_id, title, rental_duration\nFROM film\nWHERE rental_duration <= 3 AND film_id <= 10\nORDER BY film_id ASC;",
            "mustContain": [
              "rental_duration <= 3",
              "film_id <= 10"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u1-l3-ex4",
            "title": "Exclusión con el operador distinto `<>`",
            "prompt": "Lista `film_id`, `title` y `rating` de las películas con `film_id <= 6` cuya clasificación sea distinta de `'PG'`, ordenadas por `film_id ASC`.",
            "hint": "Usa `rating <> 'PG'` (o `rating != 'PG'`).",
            "initialCode": "SELECT film_id, title, rating\nFROM film\nWHERE ____ AND film_id <= 6\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,title,rating\n2,ACE GOLDFINGER,G\n3,ADAPTATION HOLES,NC-17\n4,AFFAIR PREJUDICE,G\n5,AFRICAN EGG,G",
            "referenceSolution": "SELECT film_id, title, rating\nFROM film\nWHERE rating <> 'PG' AND film_id <= 6\nORDER BY film_id ASC;",
            "mustContain": [
              "'PG'",
              "film_id <= 6",
              "ORDER BY film_id"
            ],
            "mustNotContain": [
              "rating = 'PG'"
            ]
          }
        ]
      }
    },
    {
      "title": "Lógica booleana, paréntesis, `IN` y `BETWEEN`",
      "previousTitle": "Combinar selección y filtro",
      "previousTitles": [
        "Combinar selección y filtro",
        "Misión: Obtener Información de un Actor",
        "Filtrar valores con IN y BETWEEN",
        "Múltiples Valores con IN y BETWEEN",
        "Seleccionar filas de una lista con IN",
        "Misión: Encuentra los Datos Faltantes"
      ],
      "xpReward": 25,
      "content": {
        "context": "Construir filtros compuestos en `WHERE` combinando `AND`, `OR`, `NOT`, paréntesis de precedencia y los atajos expresivos `IN` y `BETWEEN`. En búsquedas de catálogo con múltiples filtros de usuario (por ejemplo, varios ratings permitidos dentro de un rango de duración), dominar la precedencia evita fugas silenciosas de filas no deseadas.",
        "theory": "Los operadores lógicos combinan múltiples condiciones en una sola cláusula `WHERE`:\n- `AND` exige que ambas condiciones sean verdaderas.\n- `OR` acepta la fila si al menos una condición es verdadera.\n- `NOT` invierte el resultado booleano de una expresión.\n\nLa regla de oro es la precedencia: `NOT` se evalúa primero, luego `AND` y al final `OR`. Si mezclas `AND` y `OR` sin paréntesis, `A OR B AND C` se interpreta como `A OR (B AND C)`. Siempre que combines `OR` con `AND`, encierra el bloque `OR` entre paréntesis: `(A OR B) AND C`.\n\nPara hacer tus filtros más limpios:\n- `columna IN (val1, val2, ...)` equivale a una cadena de `OR` de igualdad sobre la misma columna.\n- `columna BETWEEN min AND max` comprueba un intervalo cerrado (`>= min AND <= max`), incluyendo ambos extremos.",
        "comparison": "Olvidar los paréntesis en `WHERE rating = 'G' OR rating = 'PG' AND rental_rate = 4.99` deja pasar todas las películas `'G'` sin importar su tarifa.\nCreer que `BETWEEN 50 AND 60` excluye `50` y `60`: en SQL `BETWEEN` siempre incluye ambos límites.\nConfundir `IN (1, 3)` (solo 1 y 3) con `BETWEEN 1 AND 3` (incluye 1, 2 y 3).",
        "instructions": "Selecciona `film_id` y `title` de `film` para las películas con clasificación `'G'` y tarifa `rental_rate = 0.99`, ordenadas por `film_id ASC` con `LIMIT 4`.",
        "initialCode": "SELECT film_id, title\nFROM film\nWHERE ____ AND ____\nORDER BY film_id ASC\nLIMIT 4;",
        "expectedOutput": "film_id,title\n11,ALAMO VIDEOTAPE\n26,ANNIE IDENTITY\n39,ARMAGEDDON LOST\n52,BALLROOM MOCKINGBIRD",
        "examples": [
          {
            "id": "sql-u1-l4-ejemplo-1",
            "title": "Precedencia explícita con paréntesis (`OR` + `AND`)",
            "explanation": "Precedencia explícita con paréntesis (`OR` + `AND`)",
            "code": "SELECT film_id, title, rating, rental_rate\nFROM film\nWHERE (rating = 'G' OR rating = 'PG')\n  AND rental_rate = 0.99\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title,rating,rental_rate\n1,ACADEMY DINOSAUR,PG,0.99\n11,ALAMO VIDEOTAPE,G,0.99\n12,ALASKA PHANTOM,PG,0.99\n19,AMADEUS HOLY,PG,0.99"
          },
          {
            "id": "sql-u1-l4-ejemplo-2",
            "title": "Filtros expresivos con `IN` y `BETWEEN`",
            "explanation": "Filtros expresivos con `IN` y `BETWEEN`",
            "code": "SELECT film_id, title, length\nFROM film\nWHERE rating IN ('G', 'PG')\n  AND length BETWEEN 46 AND 50\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,title,length\n2,ACE GOLDFINGER,48\n83,BLUES INSTINCT,50\n237,DIVORCE SHINING,47\n247,DOWNHILL ENOUGH,47\n410,HEAVEN FREEDOM,48\n430,HOOK CHARIOTS,49\n443,HURRICANE AFFAIR,49\n469,IRON MOON,46\n524,LION UNCUT,50\n575,MIDSUMMER GROUNDHOG,48\n607,MUPPET MILE,50\n670,PELICAN COMFORTS,48\n679,PILOT HOOSIERS,50\n753,RUSH GOODFELLAS,48\n784,SHANGHAI TYCOON,47\n869,SUSPECTS QUILLS,47"
          }
        ],
        "exercises": [
          {
            "id": "sql-u1-l4-ex1",
            "title": "Conjunción con `AND`",
            "prompt": "Selecciona `film_id` y `title` de `film` para las películas con clasificación `'G'` y tarifa `rental_rate = 0.99`, ordenadas por `film_id ASC` con `LIMIT 4`.",
            "hint": "Escribe `WHERE rating = 'G' AND rental_rate = 0.99`.",
            "initialCode": "SELECT film_id, title\nFROM film\nWHERE ____ AND ____\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title\n11,ALAMO VIDEOTAPE\n26,ANNIE IDENTITY\n39,ARMAGEDDON LOST\n52,BALLROOM MOCKINGBIRD",
            "referenceSolution": "SELECT film_id, title\nFROM film\nWHERE rating = 'G' AND rental_rate = 0.99 AND 'G'\nORDER BY film_id ASC\nLIMIT 4;",
            "mustContain": [
              "rating = 'G'",
              "AND",
              "rental_rate = 0.99"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u1-l4-ex2",
            "title": "Lista de valores con `IN`",
            "prompt": "Consulta la tabla `category` para mostrar `category_id` y `name` de las categorías `'Action'`, `'Comedy'` y `'Drama'`, ordenadas por `category_id ASC`.",
            "hint": "Usa `WHERE name IN ('Action', 'Comedy', 'Drama')`.",
            "initialCode": "SELECT category_id, name\nFROM category\nWHERE name ____ (____)\nORDER BY category_id ASC;",
            "expectedOutput": "category_id,name\n1,Action\n5,Comedy\n7,Drama",
            "referenceSolution": "SELECT category_id, name\nFROM category\nWHERE name WHERE name IN ('Action', 'Comedy', 'Drama') ('Action')\nORDER BY category_id ASC;",
            "mustContain": [
              "IN (",
              "'Action'",
              "'Comedy'",
              "'Drama'",
              "FROM category"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u1-l4-ex3",
            "title": "Reparar error de precedencia entre `OR` y `AND`",
            "prompt": "La consulta busca películas `'G'` o `'PG'` que cuesten exactamente `4.99` (con `film_id <= 15`), pero por falta de paréntesis devuelve también películas `'G'` más baratas. Agrégales paréntesis donde corresponde.",
            "hint": "Envuelve la disyunción: `(rating = 'G' OR rating = 'PG') AND rental_rate = 4.99 AND film_id <= 15`.",
            "initialCode": "-- Corrige la precedencia booleana usando paréntesis\nSELECT film_id, title, rating, rental_rate\nFROM film\nWHERE rating = 'G' OR rating = 'PG'\n  AND rental_rate = 4.99\n  AND film_id <= 15\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,title,rating,rental_rate\n2,ACE GOLDFINGER,G,4.99\n13,ALI FOREVER,PG,4.99",
            "referenceSolution": "SELECT film_id, title, rating, rental_rate\nFROM film\nWHERE (rating = 'G' OR rating = 'PG')\n  AND rental_rate = 4.99\n  AND film_id <= 15\nORDER BY film_id ASC;",
            "mustContain": [
              "(",
              ")",
              "AND",
              "OR"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u1-l4-ex4",
            "title": "Rango cerrado con `BETWEEN` y negación `NOT`",
            "prompt": "Selecciona `film_id`, `title`, `rating` y `length` de las películas cuya duración esté entre `50` y `60` minutos (ambos inclusive) y cuyo `rating` **no** sea `'NC-17'`. Ordena por `film_id ASC` y limita a 4 filas.",
            "hint": "Usa `WHERE length BETWEEN 50 AND 60 AND NOT (rating = 'NC-17')`.",
            "initialCode": "SELECT film_id, title, rating, length\nFROM film\nWHERE length ____ AND NOT (____)\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title,rating,length\n8,AIRPORT POLLOCK,R,54\n18,ALTER VICTORY,PG-13,57\n83,BLUES INSTINCT,G,50\n97,BRIDE INTRIGUE,G,56",
            "referenceSolution": "SELECT film_id, title, rating, length\nFROM film\nWHERE length WHERE length BETWEEN 50 AND 60 AND NOT (rating = 'NC-17') AND NOT ('NC-17')\nORDER BY film_id ASC\nLIMIT 4;",
            "mustContain": [
              "BETWEEN 50 AND 60",
              "NOT",
              "'NC-17'",
              "LIMIT 4"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Fundamentos de consulta",
    "description": "Evalúa conceptos y práctica ejecutable de Fundamentos de consulta. Aprobarlo otorga XP y desbloquea la unidad siguiente.",
    "xpReward": 50,
    "passingScore": 70,
    "theoryQuestions": [
      {
        "id": "sql-u1-q1",
        "prompt": "Si ejecutas `SELECT title AS titulo, rental_rate * 2 AS doble FROM film;`, ¿qué efecto tiene `AS titulo` sobre la base de datos Pagila?",
        "options": [
          "Renombra permanentemente la columna `title` en la tabla `film`.",
          "Define el encabezado `titulo` únicamente en el resultado devuelto por la consulta.",
          "Duplica los valores de `title` dentro de la tabla.",
          "Filtra las filas cuyo título no sea válido."
        ],
        "correctIndex": 1,
        "explanation": "Los alias con `AS` solo renombran la columna en la salida de la consulta sin alterar el esquema almacenado."
      },
      {
        "id": "sql-u1-q2",
        "prompt": "¿Qué hace `SELECT DISTINCT film_id, rating FROM film;` en Pagila?",
        "options": [
          "Devuelve solo 5 filas, una por cada `rating`.",
          "Lanza un error porque `film_id` es entero.",
          "Devuelve las 1 000 filas porque cada `film_id` es único y hace irrepetible cada par `(film_id, rating)`.",
          "Elimina `film_id` de la salida automáticamente."
        ],
        "correctIndex": 2,
        "explanation": "`DISTINCT` evalúa la combinación completa de columnas proyectadas; si una clave primaria está incluida, ningún par se repite."
      },
      {
        "id": "sql-u1-q3",
        "prompt": "¿Cuál de las siguientes condiciones incluye exactamente a las películas de `180` minutos y a las más largas?",
        "options": [
          "`WHERE length >= 180`",
          "`WHERE length > 180`",
          "`WHERE length <> 180`",
          "`WHERE length < 180`"
        ],
        "correctIndex": 0,
        "explanation": "`>=` incluye el límite `180` además de los valores superiores; `>` lo excluiría."
      },
      {
        "id": "sql-u1-q4",
        "prompt": "¿Cómo interpreta PostgreSQL la expresión `WHERE rating = 'G' OR rating = 'PG' AND rental_rate = 0.99` sin paréntesis?",
        "options": [
          "`(rating = 'G' OR rating = 'PG') AND rental_rate = 0.99`",
          "Se evalúa estrictamente de izquierda a derecha.",
          "Lanza error de ambigüedad sintáctica.",
          "`rating = 'G' OR (rating = 'PG' AND rental_rate = 0.99)`"
        ],
        "correctIndex": 3,
        "explanation": "`AND` tiene mayor precedencia que `OR`, por lo que se agrupa primero con la condición de la derecha."
      },
      {
        "id": "sql-u1-q5",
        "prompt": "¿En qué se diferencian `rental_duration IN (3, 5)` y `rental_duration BETWEEN 3 AND 5`?",
        "options": [
          "Son exactamente equivalentes.",
          "`IN (3, 5)` excluye los extremos, mientras `BETWEEN` los incluye.",
          "`BETWEEN 3 AND 5` también acepta `rental_duration = 4`, mientras `IN (3, 5)` solo acepta `3` y `5`.",
          "`BETWEEN` solo funciona con fechas."
        ],
        "correctIndex": 2,
        "explanation": "`BETWEEN 3 AND 5` comprueba el intervalo cerrado `[3, 5]`, incluyendo el valor intermedio `4`."
      }
    ],
    "practicalTasks": [
      {
        "id": "sql-u1-p1",
        "title": "Películas cortas aptas con alias de contrato",
        "prompt": "Consulta `film` para mostrar `film_id`, `title` con alias `titulo` y `rental_rate` con alias `tarifa` de las películas cuya clasificación esté en `('G', 'PG')` y su duración `length` sea menor o igual a `60`. Ordena por `film_id ASC` y limita a 4 filas.",
        "hint": "Proyecta `film_id, title AS titulo, rental_rate AS tarifa` y filtra `WHERE rating IN ('G', 'PG') AND length <= 60`.",
        "initialCode": "-- Selecciona film_id, titulo y tarifa para películas G o PG de hasta 60 minutos\nSELECT ____\nFROM film\nWHERE ____\nORDER BY film_id ASC\nLIMIT 4;",
        "expectedOutput": "film_id,titulo,tarifa\n2,ACE GOLDFINGER,4.99\n83,BLUES INSTINCT,2.99\n97,BRIDE INTRIGUE,0.99\n134,CHAMPION FLATLINERS,4.99",
        "referenceSolution": "SELECT film_id, title AS titulo, rental_rate AS tarifa\nFROM film\nWHERE rating IN ('G', 'PG') AND length <= 60\nORDER BY film_id ASC\nLIMIT 4;",
        "mustContain": [
          "AS titulo",
          "AS tarifa",
          "IN",
          "length <= 60",
          "LIMIT 4"
        ],
        "mustNotContain": []
      },
      {
        "id": "sql-u1-p2",
        "title": "Combinaciones únicas de tarifas premium",
        "prompt": "Obtén las combinaciones únicas de `rating` y `rental_duration` de `film` donde `rental_rate = 4.99` y `rating <> 'R'`. Ordena por `rating ASC, rental_duration ASC` y limita a 5 filas.",
        "hint": "Usa `SELECT DISTINCT rating, rental_duration` y `WHERE rental_rate = 4.99 AND rating <> 'R'`.",
        "initialCode": "SELECT DISTINCT ____\nFROM film\nWHERE ____\nORDER BY rating ASC, rental_duration ASC\nLIMIT 5;",
        "expectedOutput": "rating,rental_duration\nG,3\nG,4\nG,5\nG,6\nG,7",
        "referenceSolution": "SELECT DISTINCT rating, rental_duration\nFROM film\nWHERE rental_rate = 4.99 AND rating <> 'R'\nORDER BY rating ASC, rental_duration ASC\nLIMIT 5;",
        "mustContain": [
          "DISTINCT",
          "rental_rate = 4.99",
          "'R'",
          "LIMIT 5"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
data.lessons.forEach((lesson, index) => { lesson.type = index === 0 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED; });
export const unit1: SectionSeed = data;
