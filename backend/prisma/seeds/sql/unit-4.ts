import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

const data = {
  "concept": {
    "slug": "relaciones-join",
    "previousSlugs": [
      "joins"
    ],
    "title": "Relaciones y uniones",
    "description": "Relaciona tablas reales de Pagila con claves y uniones.",
    "orderIndex": 4
  },
  "lessons": [
    {
      "title": "Claves e `INNER JOIN` entre tablas",
      "previousTitle": "Relacionar filas entre tablas",
      "previousTitles": [
        "Relacionar filas entre tablas",
        "Introducción a Datos Relacionales",
        "Combinar tablas con INNER JOIN",
        "Combinando Datos con INNER JOIN"
      ],
      "xpReward": 30,
      "content": {
        "context": "Combinar filas relacionadas de dos tablas mediante claves primarias y foráneas con `INNER JOIN` (por ejemplo, `film` ↔ `language` y `city` ↔ `country`). Las bases relacionales normalizadas separan entidades para evitar duplicar textos como nombres de países o idiomas en miles de filas.",
        "theory": "En Pagila, `film` guarda `language_id` (una clave foránea o FK) en lugar de repetir la palabra `'English'` o `'Italian'` mil veces. Esa columna apunta a la clave primaria (PK) `language.language_id`.\n\nPara reconstruir la información completa en una consulta se utiliza `INNER JOIN`:\n```sql\nSELECT f.film_id, f.title, TRIM(l.name) AS idioma\nFROM film f\nINNER JOIN language l ON f.language_id = l.language_id;\n```\n`INNER JOIN` devuelve únicamente los pares de filas donde la condición `ON` se cumple en ambas tablas. Usar alias cortos de tabla (`f`, `l`, `ci`, `co`) mantiene las consultas legibles y es obligatorio cuando dos tablas comparten un nombre de columna (como `last_update`, `country_id` o `language_id`).",
        "comparison": "Omitir la cláusula `ON` (o usar `CROSS JOIN` accidentalmente) genera un producto cartesiano que multiplica todas las filas de una tabla por todas las de la otra.\nOlvidar calificar columnas repetidas con su alias (`SELECT language_id FROM film f JOIN language l ...`) causa el error `column reference \"language_id\" is ambiguous`.\nEnlazar columnas erróneas que coinciden por azar (por ejemplo, `film.film_id = language.language_id`) produce datos falsos sin error de sintaxis.",
        "instructions": "Une `film` (`f`) con `language` (`l`) para mostrar `f.film_id`, `f.title` y `TRIM(l.name) AS idioma` de las películas con `f.film_id BETWEEN 3 AND 6`, ordenadas por `f.film_id ASC`.",
        "initialCode": "SELECT f.film_id, f.title, TRIM(l.name) AS idioma\nFROM film f\nINNER JOIN language l ON ____\nWHERE f.film_id BETWEEN 3 AND 6\nORDER BY f.film_id ASC;",
        "expectedOutput": "film_id,title,idioma\n3,ADAPTATION HOLES,Italian\n4,AFFAIR PREJUDICE,German\n5,AFRICAN EGG,Mandarin\n6,AGENT TRUMAN,English",
        "examples": [
          {
            "id": "sql-u4-l1-ejemplo-1",
            "title": "Unir `film` con `language` limpiando `character(20)`",
            "explanation": "Unir `film` con `language` limpiando `character(20)`",
            "code": "SELECT f.film_id, f.title, TRIM(l.name) AS idioma\nFROM film f\nINNER JOIN language l ON f.language_id = l.language_id\nORDER BY f.film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,title,idioma\n1,ACADEMY DINOSAUR,English\n2,ACE GOLDFINGER,English\n3,ADAPTATION HOLES,Italian\n4,AFFAIR PREJUDICE,German\n5,AFRICAN EGG,Mandarin"
          },
          {
            "id": "sql-u4-l1-ejemplo-2",
            "title": "Ciudades de Japón conectando `city` y `country`",
            "explanation": "Ciudades de Japón conectando `city` y `country`",
            "code": "SELECT ci.city_id, ci.city, co.country\nFROM city ci\nINNER JOIN country co ON ci.country_id = co.country_id\nWHERE co.country = 'Japan'\nORDER BY ci.city_id ASC\nLIMIT 4;",
            "expectedOutput": "city_id,city,country\n10,Akishima,Japan\n172,Fukuyama,Japan\n203,Higashiosaka,Japan\n204,Hino,Japan"
          }
        ],
        "exercises": [
          {
            "id": "sql-u4-l1-ex1",
            "title": "Idioma de películas específicas",
            "prompt": "Une `film` (`f`) con `language` (`l`) para mostrar `f.film_id`, `f.title` y `TRIM(l.name) AS idioma` de las películas con `f.film_id BETWEEN 3 AND 6`, ordenadas por `f.film_id ASC`.",
            "hint": "Relaciona `f.language_id = l.language_id`.",
            "initialCode": "SELECT f.film_id, f.title, TRIM(l.name) AS idioma\nFROM film f\nINNER JOIN language l ON ____\nWHERE f.film_id BETWEEN 3 AND 6\nORDER BY f.film_id ASC;",
            "expectedOutput": "film_id,title,idioma\n3,ADAPTATION HOLES,Italian\n4,AFFAIR PREJUDICE,German\n5,AFRICAN EGG,Mandarin\n6,AGENT TRUMAN,English",
            "referenceSolution": "SELECT f.film_id, f.title, TRIM(l.name) AS idioma\nFROM film f\nINNER JOIN language l ON f.language_id = l.language_id\nWHERE f.film_id BETWEEN 3 AND 6\nORDER BY f.film_id ASC;",
            "mustContain": [
              "INNER JOIN language",
              "f.language_id = l.language_id",
              "TRIM(l.name)"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u4-l1-ex2",
            "title": "Ciudades de Canadá",
            "prompt": "Une `city` (`ci`) y `country` (`co`) para listar `ci.city_id`, `ci.city` y `co.country` de todas las ciudades cuyo país sea `'Canada'`, ordenadas por `ci.city_id ASC`.",
            "hint": "Escribe `INNER JOIN country co ON ci.country_id = co.country_id`.",
            "initialCode": "SELECT ci.city_id, ci.city, co.country\nFROM city ci\nINNER JOIN ____\nWHERE co.country = 'Canada'\nORDER BY ci.city_id ASC;",
            "expectedOutput": "city_id,city,country\n179,Gatineau,Canada\n196,Halifax,Canada\n300,Lethbridge,Canada\n313,London,Canada\n383,Oshawa,Canada\n430,Richmond Hill,Canada\n565,Vancouver,Canada",
            "referenceSolution": "SELECT ci.city_id, ci.city, co.country\nFROM city ci\nINNER JOIN country co ON ci.country_id = co.country_id\nWHERE co.country = 'Canada'\nORDER BY ci.city_id ASC;",
            "mustContain": [
              "INNER JOIN country",
              "ci.country_id = co.country_id",
              "'Canada'"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u4-l1-ex3",
            "title": "Resolver error de referencia ambigua",
            "prompt": "La consulta falla o resulta ambigua al unir `address` (`a`) y `city` (`ci`) porque falta el alias en `city_id` dentro de `ON` y en `city` dentro de `SELECT`. Califica correctamente las columnas con `a.` y `ci.` para las 4 primeras direcciones ordenadas por `a.address_id ASC`.",
            "hint": "Usa `a.address_id, a.address, ci.city` y `ON a.city_id = ci.city_id`.",
            "initialCode": "-- Corrige las referencias ambiguas calificando con alias a y ci\nSELECT address_id, address, city\nFROM address a\nINNER JOIN city ci ON city_id = city_id\nORDER BY a.address_id ASC\nLIMIT 4;",
            "expectedOutput": "address_id,address,city\n1,47 MySakila Drive,Lethbridge\n2,28 MySQL Boulevard,Woodridge\n3,23 Workhaven Lane,Lethbridge\n4,1411 Lillydale Drive,Woodridge",
            "referenceSolution": "SELECT a.address_id, a.address, ci.city\nFROM address a\nINNER JOIN city ci ON a.city_id = ci.city_id\nORDER BY a.address_id ASC\nLIMIT 4;",
            "mustContain": [
              "a.address_id",
              "a.city_id = ci.city_id",
              "ci.city"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u4-l1-ex4",
            "title": "Pagos elevados con nombre del cliente",
            "prompt": "Une `payment` (`p`) con `customer` (`c`) mediante `customer_id` para mostrar `p.payment_id`, `c.first_name`, `c.last_name` y `p.amount` de los 4 primeros pagos con `p.amount >= 11`, ordenados por `p.payment_id ASC`.",
            "hint": "Usa `INNER JOIN customer c ON p.customer_id = c.customer_id`.",
            "initialCode": "SELECT p.payment_id, c.first_name, c.last_name, p.amount\nFROM payment p\n____\nWHERE p.amount >= 11\nORDER BY p.payment_id ASC\nLIMIT 4;",
            "expectedOutput": "payment_id,first_name,last_name,amount\n17055,ALMA,AUSTIN,11.99\n17354,RICHARD,MCCRARY,11.99\n20403,NICHOLAS,BARFIELD,11.99\n22650,ROSEMARY,SCHMIDT,11.99",
            "referenceSolution": "SELECT p.payment_id, c.first_name, c.last_name, p.amount\nFROM payment p\nINNER JOIN customer c ON p.customer_id = c.customer_id\nWHERE p.amount >= 11\nORDER BY p.payment_id ASC\nLIMIT 4;",
            "mustContain": [
              "INNER JOIN customer",
              "p.customer_id = c.customer_id",
              "p.amount >= 11"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "`LEFT JOIN` y detección de ausencias",
      "previousTitle": "Conservar filas con LEFT JOIN",
      "previousTitles": [
        "Conservar filas con LEFT JOIN",
        "Incluyendo Registros No Coincidentes con LEFT JOIN",
        "Conservar filas sin coincidencia con LEFT JOIN",
        "Prueba de Conocimiento: Uniones"
      ],
      "xpReward": 35,
      "content": {
        "context": "Conservar todas las filas de la tabla principal aunque no tengan coincidencia mediante `LEFT JOIN`, y detectar registros huérfanos o sin actividad filtrando por `IS NULL` en la tabla derecha. En auditorías de inventario de Pagila, 42 películas no tienen copias físicas en `inventory` y `INNER JOIN` las ocultaría por completo.",
        "theory": "`LEFT OUTER JOIN` (escrito habitualmente `LEFT JOIN`) garantiza que todas las filas de la tabla izquierda aparezcan en el resultado:\n- Si existen filas coincidentes en la tabla derecha, se combinan igual que en `INNER JOIN`.\n- Si no existe ninguna coincidencia a la derecha, la fila izquierda se conserva y todas las columnas de la tabla derecha se rellenan con `NULL`.\n\nEste comportamiento habilita el patrón clásico de anti-join (`LEFT JOIN ... WHERE derecha.pk IS NULL`): después de unir `film` con `inventory`, conservar solo las filas donde `i.inventory_id IS NULL` revela exactamente las películas sin copias en tienda.\n\nTen especial cuidado al filtrar columnas de la tabla derecha: si pones `WHERE i.store_id = 1`, descartarás todas las filas donde `i.store_id` quedó en `NULL` y convertirás accidentalmente el `LEFT JOIN` en un `INNER JOIN`. Las condiciones opcionales sobre la tabla derecha deben ir dentro de la cláusula `ON`.",
        "comparison": "Filtrar la tabla derecha en `WHERE` (`WHERE i.store_id = 1`) destruye las filas no coincidentes que el `LEFT JOIN` debía preservar.\nComprobar `IS NULL` en una columna derecha que admite nulos por naturaleza puede dar falsos positivos; comprueba siempre la **clave primaria** (o columna `NOT NULL`) de la tabla derecha, como `i.inventory_id IS NULL`.",
        "instructions": "Haz un `LEFT JOIN` de `film` (`f`) hacia `inventory` (`i`) filtrando `f.film_id IN (13, 14)`. Muestra `f.film_id`, `f.title` e `i.inventory_id` ordenados por `f.film_id ASC, i.inventory_id ASC` con `LIMIT 6`.",
        "initialCode": "SELECT f.film_id, f.title, i.inventory_id\nFROM film f\n____ inventory i ON f.film_id = i.film_id\nWHERE f.film_id IN (13, 14)\nORDER BY f.film_id ASC, i.inventory_id ASC\nLIMIT 6;",
        "expectedOutput": "film_id,title,inventory_id\n13,ALI FOREVER,67\n13,ALI FOREVER,68\n13,ALI FOREVER,69\n13,ALI FOREVER,70\n14,ALICE FANTASIA,",
        "examples": [
          {
            "id": "sql-u4-l2-ejemplo-1",
            "title": "Detectar películas sin copias en `inventory` mediante anti-join",
            "explanation": "Detectar películas sin copias en `inventory` mediante anti-join",
            "code": "SELECT f.film_id, f.title, i.inventory_id\nFROM film f\nLEFT JOIN inventory i ON f.film_id = i.film_id\nWHERE i.inventory_id IS NULL\nORDER BY f.film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,title,inventory_id\n14,ALICE FANTASIA,\n33,APOLLO TEEN,\n36,ARGONAUTS TOWN,\n38,ARK RIDGEMONT,\n41,ARSENIC INDEPENDENCE,"
          },
          {
            "id": "sql-u4-l2-ejemplo-2",
            "title": "`LEFT JOIN` sobre `original_language_id` (nulo en `film`)",
            "explanation": "`LEFT JOIN` sobre `original_language_id` (nulo en `film`)",
            "code": "SELECT f.film_id, f.title, TRIM(l.name) AS idioma_original\nFROM film f\nLEFT JOIN language l ON f.original_language_id = l.language_id\nORDER BY f.film_id ASC\nLIMIT 3;",
            "expectedOutput": "film_id,title,idioma_original\n1,ACADEMY DINOSAUR,\n2,ACE GOLDFINGER,\n3,ADAPTATION HOLES,"
          }
        ],
        "exercises": [
          {
            "id": "sql-u4-l2-ex1",
            "title": "Conservar películas con y sin inventario",
            "prompt": "Haz un `LEFT JOIN` de `film` (`f`) hacia `inventory` (`i`) filtrando `f.film_id IN (13, 14)`. Muestra `f.film_id`, `f.title` e `i.inventory_id` ordenados por `f.film_id ASC, i.inventory_id ASC` con `LIMIT 6`.",
            "hint": "Completa con `LEFT JOIN`.",
            "initialCode": "SELECT f.film_id, f.title, i.inventory_id\nFROM film f\n____ inventory i ON f.film_id = i.film_id\nWHERE f.film_id IN (13, 14)\nORDER BY f.film_id ASC, i.inventory_id ASC\nLIMIT 6;",
            "expectedOutput": "film_id,title,inventory_id\n13,ALI FOREVER,67\n13,ALI FOREVER,68\n13,ALI FOREVER,69\n13,ALI FOREVER,70\n14,ALICE FANTASIA,",
            "referenceSolution": "SELECT f.film_id, f.title, i.inventory_id\nFROM film f\nLEFT JOIN inventory i ON f.film_id = i.film_id\nWHERE f.film_id IN (13, 14)\nORDER BY f.film_id ASC, i.inventory_id ASC\nLIMIT 6;",
            "mustContain": [
              "LEFT JOIN inventory",
              "f.film_id IN (13, 14)"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u4-l2-ex2",
            "title": "Primeras 5 películas sin stock",
            "prompt": "Lista `f.film_id` y `f.title` de las 5 primeras películas que no tienen ninguna copia en `inventory`, ordenadas por `f.film_id ASC`.",
            "hint": "Filtra con `i.inventory_id IS NULL`.",
            "initialCode": "SELECT f.film_id, f.title\nFROM film f\nLEFT JOIN inventory i ON f.film_id = i.film_id\nWHERE ____\nORDER BY f.film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,title\n14,ALICE FANTASIA\n33,APOLLO TEEN\n36,ARGONAUTS TOWN\n38,ARK RIDGEMONT\n41,ARSENIC INDEPENDENCE",
            "referenceSolution": "SELECT f.film_id, f.title\nFROM film f\nLEFT JOIN inventory i ON f.film_id = i.film_id\nWHERE i.inventory_id IS NULL\nORDER BY f.film_id ASC\nLIMIT 5;",
            "mustContain": [
              "LEFT JOIN",
              "i.inventory_id IS NULL",
              "LIMIT 5"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u4-l2-ex3",
            "title": "Corregir condición de tienda que rompe el `LEFT JOIN`",
            "prompt": "Queremos comprobar cuál de las películas `1` o `2` no tiene copias en la **tienda 1** (`store_id = 1`). La consulta actual puso `i.store_id = 1` en `WHERE`, eliminando las filas nulas y devolviendo 0 resultados. Mueve `AND i.store_id = 1` al `ON` para conservar la película faltante.",
            "hint": "Pon `ON f.film_id = i.film_id AND i.store_id = 1` y deja en `WHERE` solo `f.film_id IN (1, 2) AND i.inventory_id IS NULL`.",
            "initialCode": "-- Mueve la condición de store_id = 1 hacia la cláusula ON\nSELECT f.film_id, f.title, i.inventory_id\nFROM film f\nLEFT JOIN inventory i ON f.film_id = i.film_id\nWHERE f.film_id IN (1, 2)\n  AND i.store_id = 1\n  AND i.inventory_id IS NULL\nORDER BY f.film_id ASC;",
            "expectedOutput": "film_id,title,inventory_id\n2,ACE GOLDFINGER,",
            "referenceSolution": "SELECT f.film_id, f.title, i.inventory_id\nFROM film f\nLEFT JOIN inventory i ON f.film_id = i.film_id AND i.store_id = 1\nWHERE f.film_id IN (1, 2)\n  AND i.store_id = 1\n  AND i.inventory_id IS NULL\nORDER BY f.film_id ASC;",
            "mustContain": [
              "ON f.film_id = i.film_id AND i.store_id = 1",
              "i.inventory_id IS NULL"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u4-l2-ex4",
            "title": "Copias físicas nunca alquiladas",
            "prompt": "Encuentra todas las copias físicas en `inventory` (`i`) que nunca aparecen en `rental` (`r`), mostrando `i.inventory_id`, `i.film_id` e `i.store_id` ordenados por `i.inventory_id ASC` (`LIMIT 5`).",
            "hint": "Une `LEFT JOIN rental r ON i.inventory_id = r.inventory_id` y filtra `WHERE r.rental_id IS NULL`.",
            "initialCode": "SELECT i.inventory_id, i.film_id, i.store_id\nFROM inventory i\n____\nWHERE ____\nORDER BY i.inventory_id ASC\nLIMIT 5;",
            "expectedOutput": "inventory_id,film_id,store_id\n5,1,2",
            "referenceSolution": "SELECT i.inventory_id, i.film_id, i.store_id\nFROM inventory i\nLEFT JOIN rental r ON i.inventory_id = r.inventory_id\nWHERE r.rental_id IS NULL\nORDER BY i.inventory_id ASC\nLIMIT 5;",
            "mustContain": [
              "LEFT JOIN rental",
              "i.inventory_id = r.inventory_id",
              "r.rental_id IS NULL"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Múltiples `JOIN` encadenados y tablas puente",
      "previousTitle": "Encadenar varios JOIN",
      "previousTitles": [
        "Encadenar varios JOIN",
        "Uniendo Múltiples Tablas",
        "Consultar categorías relacionadas",
        "Misión: Catálogo de Actores y Películas"
      ],
      "xpReward": 35,
      "content": {
        "context": "Navegar relaciones muchos-a-muchos (N:M) y jerarquías normalizadas encadenando 3 o 4 tablas en una misma consulta (`film` → `film_category` → `category`, `customer` → `address` → `city` → `country`). En esquemas normalizados, los datos de negocio casi siempre viven distribuidos en varias tablas conectadas por tablas puente.",
        "theory": "Cuando una película puede pertenecer a varias categorías y una categoría agrupa muchas películas, existe una relación muchos a muchos (N:M) materializada mediante una tabla puente (`film_category`, o `film_actor` para actores y películas). Para ir desde `film` hasta `category` necesitas encadenar dos `JOIN`:\n1. `film` se une con `film_category` por `film_id`.\n2. `film_category` se une con `category` por `category_id`.\n\nEl mismo encadenamiento aplica a jerarquías geográficas: `customer` → `address` (`address_id`) → `city` (`city_id`) → `country` (`country_id`). Cada `JOIN` nuevo puede referenciar cualquier tabla ya introducida antes en la cláusula `FROM`.",
        "comparison": "Saltarse la tabla puente (`film` directo a `category`): no existe `category_id` en `film`.\nInvertir o mezclar claves en cadenas largas (por ejemplo, enlazar `address.address_id = city.city_id` en lugar de `address.city_id = city.city_id`): aunque ambas columnas son enteros, la relación es semánticamente falsa.\nAsumir cardinalidad 1:1 en `film_category`: en esta instancia de Pagila, muchas películas tienen 2 o 3 categorías asociadas (por ejemplo, `ACADEMY DINOSAUR` tiene `Games`, `New` y `Travel`).",
        "instructions": "Une `actor` (`a`), `film_actor` (`fa`) y `film` (`f`) para listar `a.first_name`, `a.last_name` y `f.title` de las primeras 4 películas del actor con `a.actor_id = 1`, ordenadas por `f.film_id ASC`.",
        "initialCode": "SELECT a.first_name, a.last_name, f.title\nFROM actor a\nINNER JOIN film_actor fa ON a.actor_id = fa.actor_id\nINNER JOIN ____\nWHERE a.actor_id = 1\nORDER BY f.film_id ASC\nLIMIT 4;",
        "expectedOutput": "first_name,last_name,title\nPENELOPE,GUINESS,ACADEMY DINOSAUR\nPENELOPE,GUINESS,ANACONDA CONFESSIONS\nPENELOPE,GUINESS,ANGELS LIFE\nPENELOPE,GUINESS,BULWORTH COMMANDMENTS",
        "examples": [
          {
            "id": "sql-u4-l3-ejemplo-1",
            "title": "Categorías de una película vía tabla puente `film_category`",
            "explanation": "Categorías de una película vía tabla puente `film_category`",
            "code": "SELECT f.film_id, f.title, c.name AS categoria\nFROM film f\nINNER JOIN film_category fc ON f.film_id = fc.film_id\nINNER JOIN category c ON fc.category_id = c.category_id\nWHERE f.film_id = 1\nORDER BY c.category_id ASC;",
            "expectedOutput": "film_id,title,categoria\n1,ACADEMY DINOSAUR,Games\n1,ACADEMY DINOSAUR,New\n1,ACADEMY DINOSAUR,Travel"
          },
          {
            "id": "sql-u4-l3-ejemplo-2",
            "title": "Cadena de 4 tablas: cliente, ciudad y país",
            "explanation": "Cadena de 4 tablas: cliente, ciudad y país",
            "code": "SELECT cu.customer_id, cu.first_name, ci.city, co.country\nFROM customer cu\nINNER JOIN address a ON cu.address_id = a.address_id\nINNER JOIN city ci ON a.city_id = ci.city_id\nINNER JOIN country co ON ci.country_id = co.country_id\nORDER BY cu.customer_id ASC\nLIMIT 4;",
            "expectedOutput": "customer_id,first_name,city,country\n1,MARY,Sasebo,Japan\n2,PATRICIA,San Bernardino,United States\n3,LINDA,Athenai,Greece\n4,BARBARA,Myingyan,Myanmar"
          }
        ],
        "exercises": [
          {
            "id": "sql-u4-l3-ex1",
            "title": "Filmografía de un actor (`actor` → `film_actor` → `film`)",
            "prompt": "Une `actor` (`a`), `film_actor` (`fa`) y `film` (`f`) para listar `a.first_name`, `a.last_name` y `f.title` de las primeras 4 películas del actor con `a.actor_id = 1`, ordenadas por `f.film_id ASC`.",
            "hint": "Completa con `INNER JOIN film f ON fa.film_id = f.film_id`.",
            "initialCode": "SELECT a.first_name, a.last_name, f.title\nFROM actor a\nINNER JOIN film_actor fa ON a.actor_id = fa.actor_id\nINNER JOIN ____\nWHERE a.actor_id = 1\nORDER BY f.film_id ASC\nLIMIT 4;",
            "expectedOutput": "first_name,last_name,title\nPENELOPE,GUINESS,ACADEMY DINOSAUR\nPENELOPE,GUINESS,ANACONDA CONFESSIONS\nPENELOPE,GUINESS,ANGELS LIFE\nPENELOPE,GUINESS,BULWORTH COMMANDMENTS",
            "referenceSolution": "SELECT a.first_name, a.last_name, f.title\nFROM actor a\nINNER JOIN film_actor fa ON a.actor_id = fa.actor_id\nINNER JOIN film f ON fa.film_id = f.film_id\nWHERE a.actor_id = 1\nORDER BY f.film_id ASC\nLIMIT 4;",
            "mustContain": [
              "INNER JOIN film",
              "fa.film_id = f.film_id",
              "a.actor_id = 1"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u4-l3-ex2",
            "title": "Categorías de `ACE GOLDFINGER`",
            "prompt": "Muestra `f.film_id`, `f.title` y `c.name AS categoria` para la película `f.film_id = 2` uniendo `film`, `film_category` y `category`, ordenado por `c.category_id ASC`.",
            "hint": "Encadena `INNER JOIN film_category fc ON f.film_id = fc.film_id INNER JOIN category c ON fc.category_id = c.category_id`.",
            "initialCode": "SELECT f.film_id, f.title, c.name AS categoria\nFROM film f\n____\nWHERE f.film_id = 2\nORDER BY c.category_id ASC;",
            "expectedOutput": "film_id,title,categoria\n2,ACE GOLDFINGER,Action\n2,ACE GOLDFINGER,New\n2,ACE GOLDFINGER,Sci-Fi",
            "referenceSolution": "SELECT f.film_id, f.title, c.name AS categoria\nFROM film f\nINNER JOIN film_category fc ON f.film_id = fc.film_id INNER JOIN category c ON fc.category_id = c.category_id\nWHERE f.film_id = 2\nORDER BY c.category_id ASC;",
            "mustContain": [
              "film_category",
              "category",
              "f.film_id = 2",
              "ORDER BY c.category_id"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u4-l3-ex3",
            "title": "Reparar clave foránea cruzada en cadena geográfica",
            "prompt": "La consulta une por error `a.address_id = ci.city_id` en el segundo `JOIN`, devolviendo países incorrectos para los clientes `5` al `8`. Corrige la condición `ON` usando la clave foránea real `a.city_id`.",
            "hint": "Cambia `a.address_id = ci.city_id` por `a.city_id = ci.city_id`.",
            "initialCode": "-- Corrige la clave de unión entre address y city\nSELECT cu.customer_id, cu.last_name, co.country\nFROM customer cu\nINNER JOIN address a ON cu.address_id = a.address_id\nINNER JOIN city ci ON a.address_id = ci.city_id\nINNER JOIN country co ON ci.country_id = co.country_id\nWHERE cu.customer_id BETWEEN 5 AND 8\nORDER BY cu.customer_id ASC;",
            "expectedOutput": "customer_id,last_name,country\n5,BROWN,Taiwan\n6,DAVIS,United States\n7,MILLER,Yugoslavia\n8,WILSON,New Zealand",
            "referenceSolution": "SELECT cu.customer_id, cu.first_name, a.address, ci.city, co.country\nFROM customer cu\nINNER JOIN address a ON cu.address_id = a.address_id\nINNER JOIN city ci ON a.city_id = ci.city_id\nINNER JOIN country co ON ci.country_id = co.country_id\nWHERE cu.customer_id BETWEEN 5 AND 8\nORDER BY cu.customer_id ASC;",
            "mustContain": [
              "a.city_id = ci.city_id",
              "ci.country_id = co.country_id"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u4-l3-ex4",
            "title": "Trazabilidad completa de alquileres",
            "prompt": "Para los alquileres con `r.rental_id <= 4` (ordenados por `r.rental_id ASC`), muestra `r.rental_id`, `f.title` y `cu.last_name` conectando `rental` (`r`), `inventory` (`i`), `film` (`f`) y `customer` (`cu`).",
            "hint": "Agrega `INNER JOIN film f ON i.film_id = f.film_id` e `INNER JOIN customer cu ON r.customer_id = cu.customer_id`.",
            "initialCode": "SELECT r.rental_id, f.title, cu.last_name\nFROM rental r\nINNER JOIN inventory i ON r.inventory_id = i.inventory_id\n____\nWHERE r.rental_id <= 4\nORDER BY r.rental_id ASC;",
            "expectedOutput": "rental_id,title,last_name\n1,BLANKET BEVERLY,HUNTER\n2,FREAKY POCUS,COLLAZO\n3,GRADUATE LORD,MURRELL\n4,LOVE SUICIDES,PURDY",
            "referenceSolution": "SELECT r.rental_id, cu.customer_id, cu.first_name, f.title\nFROM rental r\nINNER JOIN customer cu ON r.customer_id = cu.customer_id\nINNER JOIN inventory i ON r.inventory_id = i.inventory_id\nINNER JOIN film f ON i.film_id = f.film_id\nWHERE r.customer_id <= 3\nORDER BY r.rental_id ASC\nLIMIT 5;",
            "mustContain": [
              "INNER JOIN film",
              "i.film_id = f.film_id",
              "INNER JOIN customer",
              "r.customer_id = cu.customer_id"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "`SELF JOIN` y cruce dentro de la misma tabla",
      "previousTitles": [],
      "xpReward": 35,
      "content": {
        "context": "Comparar filas entre sí dentro de una misma tabla asignando dos alias distintos (`SELF JOIN`), evitando auto-emparejamientos y pares simétricos duplicados mediante desigualdades estrictas (`<`). Es útil para detectar homónimos en `actor`, emparejar películas con duración equivalente para maratones dobles o comparar tarifas dentro de un mismo `rating`.",
        "theory": "Un `SELF JOIN` no es una palabra clave nueva, sino el patrón de unir una tabla consigo misma usando dos alias diferentes (por ejemplo, `FROM film f1 INNER JOIN film f2 ON ...`). Como ambas instancias tienen exactamente los mismos nombres de columnas, es obligatorio calificar cada columna con `f1.` o `f2.` y usar alias distintos en el `SELECT` (`id_1`, `id_2`).\n\nSi buscas pares de filas distintas que comparten un atributo (como igual `length` o igual `last_name`), ocurren dos trampas si solo escribes `ON f1.length = f2.length`:\n1. Cada fila se empareja consigo misma (`(504, 504)`).\n2. Usar `f1.film_id <> f2.film_id` evita el auto-emparejamiento, pero genera dos veces cada par en orden inverso: `(504, 505)` y `(505, 504)`.\n\nLa solución canónica para generar pares únicos sin duplicados espejo es exigir orden estricto por clave primaria: `f1.film_id < f2.film_id`.",
        "comparison": "Usar `f1.film_id <> f2.film_id` cuando buscas combinaciones sin orden: duplica la cantidad de filas devueltas (`(A, B)` y `(B, A)`).\nOlvidar poner alias a las columnas proyectadas (`SELECT f1.film_id, f2.film_id`) genera encabezados repetidos `film_id,film_id` ambiguos en CSV.",
        "instructions": "Encuentra los primeros 4 pares únicos de actores distintos con el mismo `last_name`, mostrando `a1.actor_id AS id_1`, `a1.first_name AS first_1`, `a2.actor_id AS id_2`, `a2.first_name AS first_2` y `a1.last_name`, ordenados por `a1.actor_id ASC, a2.actor_id ASC`.",
        "initialCode": "SELECT a1.actor_id AS id_1, a1.first_name AS first_1,\n       a2.actor_id AS id_2, a2.first_name AS first_2,\n       a1.last_name\nFROM actor a1\nINNER JOIN actor a2\n  ON ____\n AND ____\nORDER BY a1.actor_id ASC, a2.actor_id ASC\nLIMIT 4;",
        "expectedOutput": "id_1,first_1,id_2,first_2,last_name\n1,PENELOPE,90,SEAN,GUINESS\n1,PENELOPE,179,ED,GUINESS\n2,NICK,95,DARYL,WAHLBERG\n3,ED,176,JON,CHASE",
        "examples": [
          {
            "id": "sql-u4-l4-ejemplo-1",
            "title": "Pares únicos de películas de 46 minutos con mismo `rating`",
            "explanation": "Pares únicos de películas de 46 minutos con mismo `rating`",
            "code": "SELECT f1.film_id AS id_1, f1.title AS titulo_1,\n       f2.film_id AS id_2, f2.title AS titulo_2,\n       f1.length\nFROM film f1\nINNER JOIN film f2\n  ON f1.rating = f2.rating\n AND f1.length = f2.length\n AND f1.film_id < f2.film_id\nWHERE f1.length = 46\nORDER BY f1.film_id ASC, f2.film_id ASC\nLIMIT 4;",
            "expectedOutput": "id_1,titulo_1,id_2,titulo_2,length\n504,KWAI HOMEWARD,505,LABYRINTH LEAGUE,46\n504,KWAI HOMEWARD,730,RIDGEMONT SUBMARINE,46\n505,LABYRINTH LEAGUE,730,RIDGEMONT SUBMARINE,46"
          },
          {
            "id": "sql-u4-l4-ejemplo-2",
            "title": "Actores distintos con apellido `GUINESS`",
            "explanation": "Actores distintos con apellido `GUINESS`",
            "code": "SELECT a1.actor_id AS id_1, a2.actor_id AS id_2, a1.last_name\nFROM actor a1\nINNER JOIN actor a2\n  ON a1.last_name = a2.last_name\n AND a1.actor_id < a2.actor_id\nWHERE a1.last_name = 'GUINESS'\nORDER BY a1.actor_id ASC, a2.actor_id ASC;",
            "expectedOutput": "id_1,id_2,last_name\n1,90,GUINESS\n1,179,GUINESS\n90,179,GUINESS"
          }
        ],
        "exercises": [
          {
            "id": "sql-u4-l4-ex1",
            "title": "Actores homónimos en apellido",
            "prompt": "Encuentra los primeros 4 pares únicos de actores distintos con el mismo `last_name`, mostrando `a1.actor_id AS id_1`, `a1.first_name AS first_1`, `a2.actor_id AS id_2`, `a2.first_name AS first_2` y `a1.last_name`, ordenados por `a1.actor_id ASC, a2.actor_id ASC`.",
            "hint": "Usa `a1.last_name = a2.last_name` y `a1.actor_id < a2.actor_id`.",
            "initialCode": "SELECT a1.actor_id AS id_1, a1.first_name AS first_1,\n       a2.actor_id AS id_2, a2.first_name AS first_2,\n       a1.last_name\nFROM actor a1\nINNER JOIN actor a2\n  ON ____\n AND ____\nORDER BY a1.actor_id ASC, a2.actor_id ASC\nLIMIT 4;",
            "expectedOutput": "id_1,first_1,id_2,first_2,last_name\n1,PENELOPE,90,SEAN,GUINESS\n1,PENELOPE,179,ED,GUINESS\n2,NICK,95,DARYL,WAHLBERG\n3,ED,176,JON,CHASE",
            "referenceSolution": "SELECT a1.actor_id AS id_1, a1.first_name AS first_1,\n       a2.actor_id AS id_2, a2.first_name AS first_2,\n       a1.last_name\nFROM actor a1\nINNER JOIN actor a2\n  ON a1.last_name = a2.last_name\n AND a1.actor_id < a2.actor_id\nORDER BY a1.actor_id ASC, a2.actor_id ASC\nLIMIT 4;",
            "mustContain": [
              "a1.last_name = a2.last_name",
              "a1.actor_id < a2.actor_id"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u4-l4-ex2",
            "title": "Parejas de 46 minutos con igual plazo de alquiler",
            "prompt": "Empareja películas distintas de `film` que tengan exactamente `46` minutos de duración (`f1.length = 46`) y compartan tanto `length` como `rental_duration`. Proyecta `f1.film_id AS id_1`, `f2.film_id AS id_2` y `f1.rental_duration`, ordenado por `f1.film_id ASC, f2.film_id ASC`.",
            "hint": "Añade `f1.length = f2.length` y `f1.film_id < f2.film_id`.",
            "initialCode": "SELECT f1.film_id AS id_1, f2.film_id AS id_2, f1.rental_duration\nFROM film f1\nINNER JOIN film f2\n  ON f1.rental_duration = f2.rental_duration\n AND ____\n AND ____\nWHERE f1.length = 46\nORDER BY f1.film_id ASC, f2.film_id ASC;",
            "expectedOutput": "id_1,id_2,rental_duration\n15,504,5",
            "referenceSolution": "SELECT f1.film_id AS id_1, f2.film_id AS id_2, f1.rental_duration\nFROM film f1\nINNER JOIN film f2\n  ON f1.rental_duration = f2.rental_duration\n AND f1.length = f2.length\n AND f1.film_id < f2.film_id\nWHERE f1.length = 46\nORDER BY f1.film_id ASC, f2.film_id ASC;",
            "mustContain": [
              "f1.length = f2.length",
              "f1.film_id < f2.film_id",
              "f1.length = 46"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u4-l4-ex3",
            "title": "Eliminar pares simétricos duplicados",
            "prompt": "La consulta busca pares de películas `'G'` de `48` minutos, pero al usar `f1.film_id <> f2.film_id` devuelve `(2, 575)` y `(575, 2)`. Reemplaza la condición para devolver cada pareja una sola vez.",
            "hint": "Cambia `f1.film_id <> f2.film_id` por `f1.film_id < f2.film_id`.",
            "initialCode": "-- Corrige para evitar pares invertidos duplicados\nSELECT f1.film_id AS id_1, f2.film_id AS id_2, f1.length\nFROM film f1\nINNER JOIN film f2\n  ON f1.rating = f2.rating\n AND f1.length = f2.length\n AND f1.film_id <> f2.film_id\nWHERE f1.rating = 'G' AND f1.length = 48\nORDER BY f1.film_id ASC, f2.film_id ASC;",
            "expectedOutput": "id_1,id_2,length\n2,575,48",
            "referenceSolution": "SELECT f1.film_id AS id_1, f2.film_id AS id_2, f1.length\nFROM film f1\nINNER JOIN film f2\n  ON f1.rating = f2.rating\n AND f1.length = f2.length\n AND f1.film_id < f2.film_id> f2.film_id\nWHERE f1.rating = 'G' AND f1.length = 48\nORDER BY f1.film_id ASC, f2.film_id ASC;",
            "mustContain": [
              "f1.film_id < f2.film_id"
            ],
            "mustNotContain": [
              "<>"
            ]
          },
          {
            "id": "sql-u4-l4-ex4",
            "title": "Películas con duración doble dentro de la misma clasificación",
            "prompt": "Compara películas dentro de `rating = 'G'` (con `f1.film_id < 100` y `f2.film_id < 100`) donde la primera dure exactamente el doble que la segunda (`f1.length = f2.length * 2`). Muestra `f1.title AS titulo_largo`, `f1.length AS dur_larga`, `f2.title AS titulo_corto` y `f2.length AS dur_corta`, ordenado por `f1.film_id ASC, f2.film_id ASC` (`LIMIT 4`).",
            "hint": "Aquí no necesitas `f1.film_id < f2.film_id` porque la relación ya es asimétrica (`f1.length = f2.length * 2`).",
            "initialCode": "SELECT f1.title AS titulo_largo, f1.length AS dur_larga,\n       f2.title AS titulo_corto, f2.length AS dur_corta\nFROM film f1\nINNER JOIN film f2\n  ON f1.rating = f2.rating\n AND ____\nWHERE f1.rating = 'G'\n  AND f1.film_id < 100\n  AND f2.film_id < 100\nORDER BY f1.film_id ASC, f2.film_id ASC\nLIMIT 4;",
            "expectedOutput": "titulo_largo,dur_larga,titulo_corto,dur_corta\nAFRICAN EGG,130,BARBARELLA STREETCAR,65\nALAMO VIDEOTAPE,126,BONNIE HOLOCAUST,63\nALAMO VIDEOTAPE,126,BORROWERS BEDAZZLED,63\nATLANTIS CAUSE,170,AMISTAD MIDSUMMER,85",
            "referenceSolution": "SELECT f1.title AS titulo_largo, f1.length AS dur_larga,\n       f2.title AS titulo_corto, f2.length AS dur_corta\nFROM film f1\nINNER JOIN film f2\n  ON f1.rating = f2.rating\n AND f1.length = f2.length * 2\nWHERE f1.rating = 'G'\n  AND f1.film_id < 100\n  AND f2.film_id < 100\nORDER BY f1.film_id ASC, f2.film_id ASC\nLIMIT 4;",
            "mustContain": [
              "f1.length = f2.length * 2",
              "f1.rating = f2.rating",
              "LIMIT 4"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Relaciones y uniones",
    "description": "Evalúa conceptos y práctica ejecutable de Relaciones y uniones. Aprobarlo otorga XP y desbloquea la unidad siguiente.",
    "xpReward": 65,
    "passingScore": 70,
    "theoryQuestions": [
      {
        "id": "sql-u4-q1",
        "prompt": "Si una película de `film` no tiene ninguna fila correspondiente en `inventory`, ¿qué sucede al consultar `FROM film f INNER JOIN inventory i ON f.film_id = i.film_id`?",
        "options": [
          "Aparece una vez con `inventory_id` en `NULL`.",
          "Se inserta automáticamente en `inventory`.",
          "La película no aparece en el resultado porque `INNER JOIN` exige coincidencia en ambas tablas.",
          "PostgreSQL lanza un error de clave foránea."
        ],
        "correctIndex": 2,
        "explanation": "`INNER JOIN` descarta cualquier fila que no encuentre al menos una pareja válida en la otra tabla."
      },
      {
        "id": "sql-u4-q2",
        "prompt": "Observa la consulta siguiente. ¿Por qué no devolverá ninguna película sin copias en `inventory`?",
        "options": [
          "Porque `WHERE i.store_id = 1` descarta las filas donde las columnas de `inventory` quedaron en `NULL`.",
          "Porque `LEFT JOIN` no admite cláusula `WHERE`.",
          "Porque `store_id` es texto.",
          "Porque `film` no tiene `film_id`."
        ],
        "correctIndex": 0,
        "explanation": "Un filtro de igualdad sobre la tabla derecha en `WHERE` evalúa `NULL = 1` como `UNKNOWN`, anulando el efecto del `LEFT JOIN`."
      },
      {
        "id": "sql-u4-q3",
        "prompt": "Tras hacer `FROM film f LEFT JOIN inventory i ON f.film_id = i.film_id`, ¿qué condición en `WHERE` detecta las películas sin copias?",
        "options": [
          "`WHERE f.film_id IS NULL`",
          "`WHERE i.inventory_id IS NULL`",
          "`WHERE i.inventory_id = 0`",
          "`WHERE i.inventory_id IS NOT NULL`"
        ],
        "correctIndex": 1,
        "explanation": "La clave primaria derecha (`i.inventory_id`) nunca es nula en filas reales de `inventory`, así que solo es `NULL` cuando no hubo coincidencia."
      },
      {
        "id": "sql-u4-q4",
        "prompt": "¿Qué tabla puente debes atravesar para conocer los actores (`actor`) que participan en una película (`film`)?",
        "options": [
          "`film_category`",
          "`inventory`",
          "`film_actor`",
          "`rental`"
        ],
        "correctIndex": 2,
        "explanation": "`film_actor` contiene los pares `(actor_id, film_id)` que materializan la relación N:M entre `actor` y `film`."
      },
      {
        "id": "sql-u4-q5",
        "prompt": "¿Por qué falla `SELECT film_id, title FROM film f JOIN inventory i ON f.film_id = i.film_id;`?",
        "options": [
          "Porque `JOIN` exige usar `USING`.",
          "Porque `film_id` existe en ambas tablas y no tiene prefijo de alias (`f.film_id` o `i.film_id`).",
          "Porque `title` no puede ir junto a `film_id`.",
          "Porque falta `GROUP BY`."
        ],
        "correctIndex": 1,
        "explanation": "Cuando dos tablas unidas comparten el mismo nombre de columna, el `SELECT` debe calificarla explícitamente con un alias de tabla."
      },
      {
        "id": "sql-u4-q6",
        "prompt": "Al cruzar `actor a1` con `actor a2` buscando apellidos repetidos, ¿qué condición adicional evita tanto `(1, 1)` como los pares duplicados `(1, 90)` y `(90, 1)`?",
        "options": [
          "`a1.actor_id <> a2.actor_id`",
          "`a1.actor_id = a2.actor_id`",
          "`a1.first_name <> a2.first_name`",
          "`a1.actor_id < a2.actor_id`"
        ],
        "correctIndex": 3,
        "explanation": "`<` impone un orden canónico donde el menor `actor_id` siempre va a la izquierda, eliminando auto-pares y simetrías."
      }
    ],
    "practicalTasks": [
      {
        "id": "sql-u4-p1",
        "title": "Categorías del primer alquiler de Pagila",
        "prompt": "Para el alquiler `r.rental_id = 1`, muestra `r.rental_id`, `f.title` y `c.name AS categoria` recorriendo las tablas desde `rental` hasta `category`, ordenado por `c.category_id ASC`.",
        "hint": "Agrega `INNER JOIN film_category fc ON f.film_id = fc.film_id INNER JOIN category c ON fc.category_id = c.category_id`.",
        "initialCode": "SELECT r.rental_id, f.title, c.name AS categoria\nFROM rental r\nINNER JOIN inventory i ON r.inventory_id = i.inventory_id\nINNER JOIN film f ON i.film_id = f.film_id\n____\nWHERE r.rental_id = 1\nORDER BY c.category_id ASC;",
        "expectedOutput": "rental_id,title,categoria\n1,BLANKET BEVERLY,Comedy\n1,BLANKET BEVERLY,New\n1,BLANKET BEVERLY,Sci-Fi",
        "referenceSolution": "SELECT r.rental_id, f.title, c.name AS categoria\nFROM rental r\nINNER JOIN inventory i ON r.inventory_id = i.inventory_id\nINNER JOIN film f ON i.film_id = f.film_id\nINNER JOIN film_category fc ON f.film_id = fc.film_id INNER JOIN category c ON fc.category_id = c.category_id\nWHERE r.rental_id = 1\nORDER BY c.category_id ASC;",
        "mustContain": [
          "film_category",
          "category",
          "fc.category_id = c.category_id",
          "r.rental_id = 1"
        ],
        "mustNotContain": []
      },
      {
        "id": "sql-u4-p2",
        "title": "Idioma de las películas sin inventario",
        "prompt": "Lista `f.film_id`, `f.title` y `TRIM(l.name) AS idioma` para las 4 primeras películas que **no** tienen copias en `inventory`, ordenadas por `f.film_id ASC`.",
        "hint": "Haz `LEFT JOIN inventory i ON f.film_id = i.film_id` y filtra `WHERE i.inventory_id IS NULL`.",
        "initialCode": "SELECT f.film_id, f.title, TRIM(l.name) AS idioma\nFROM film f\nINNER JOIN language l ON f.language_id = l.language_id\n____\nWHERE ____\nORDER BY f.film_id ASC\nLIMIT 4;",
        "expectedOutput": "film_id,title,idioma\n14,ALICE FANTASIA,Mandarin\n33,APOLLO TEEN,German\n36,ARGONAUTS TOWN,Japanese\n38,ARK RIDGEMONT,English",
        "referenceSolution": "SELECT f.film_id, f.title, TRIM(l.name) AS idioma\nFROM film f\nINNER JOIN language l ON f.language_id = l.language_id\nLEFT JOIN inventory i ON f.film_id = i.film_id\nWHERE i.inventory_id IS NULL\nORDER BY f.film_id ASC\nLIMIT 4;",
        "mustContain": [
          "LEFT JOIN inventory",
          "i.inventory_id IS NULL",
          "TRIM(l.name)",
          "LIMIT 4"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
data.lessons.forEach((lesson, index) => { lesson.type = index === 0 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED; });
export const unit4: SectionSeed = data;
