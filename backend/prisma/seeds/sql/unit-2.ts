import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

const data = {
  "concept": {
    "slug": "orden-y-filtros-texto",
    "previousSlugs": [
      "sorting-pagination",
      "pattern-matching"
    ],
    "title": "Ordenamiento, paginación y texto/nulos",
    "description": "Ordena, pagina y filtra texto y valores ausentes.",
    "orderIndex": 2
  },
  "lessons": [
    {
      "title": "Ordenamiento determinista y paginación",
      "previousTitle": "Ordenar filas y paginar resultados",
      "previousTitles": [
        "Ordenar filas y paginar resultados",
        "Orden de Operaciones",
        "Ordenar filas con ORDER BY",
        "Ordenando con ORDER BY",
        "Ordenar por varias columnas",
        "Ordenando por Múltiples Columnas",
        "Paginar con LIMIT y OFFSET",
        "Paginación con LIMIT y OFFSET",
        "Ordenar películas por tarifa de alquiler",
        "Misión: Mejores Películas"
      ],
      "xpReward": 25,
      "content": {
        "context": "Garantizar resultados estables mediante `ORDER BY` de múltiples columnas con desempate único y dividir listados largos en páginas con `LIMIT` y `OFFSET`. En APIs y tablas paginadas de interfaz, omitir un criterio de desempate provoca que los elementos empatados cambien de página entre consultas.",
        "theory": "Las tablas relacionales representan conjuntos sin orden físico garantizado. Para obtener una secuencia reproducible debes usar `ORDER BY columna [ASC | DESC]`. Si no especificas dirección, PostgreSQL asume `ASC` (ascendente).\n\nCuando ordenas por una columna con valores repetidos (como `rental_rate` o `length` en `film`), muchas filas empatan. La lista de `ORDER BY` se evalúa de izquierda a derecha: el segundo criterio solo actúa para desempatar filas iguales en el primero. Incluir la clave primaria (`film_id ASC` o `actor_id ASC`) como último criterio vuelve el orden 100 % determinista.\n\nPara paginar resultados se combinan `LIMIT N` (tamaño de página) y `OFFSET M` (cuántas filas ordenadas saltar antes de empezar a devolver resultados). Para una página `P` (empezando en 1) de tamaño `T`, el desplazamiento es `OFFSET (P - 1) * T`.",
        "comparison": "Escribir `ORDER BY first_name, last_name DESC`: `DESC` aplica **solo** a `last_name`, mientras `first_name` queda en `ASC`. Cada columna necesita su propio modificador si quieres ambas descendentes.\nUsar `LIMIT` y `OFFSET` sin `ORDER BY` produce páginas aleatorias o solapadas.\nConfundir `OFFSET` con un filtro por `id`: `OFFSET 3` salta 3 filas del resultado ordenado, sin importar si hubo huecos en los IDs.",
        "instructions": "Muestra `actor_id` y `first_name` de los 3 actores con mayor `actor_id`, ordenados de mayor a menor.",
        "initialCode": "SELECT actor_id, first_name\nFROM actor\nORDER BY ____\nLIMIT 3;",
        "expectedOutput": "actor_id,first_name\n200,THORA\n199,JULIA\n198,MARY",
        "examples": [
          {
            "id": "sql-u2-l1-ejemplo-1",
            "title": "Ordenamiento multi-columna con desempate por clave primaria",
            "explanation": "Ordenamiento multi-columna con desempate por clave primaria",
            "code": "SELECT film_id, title, rental_rate\nFROM film\nORDER BY rental_rate DESC, film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title,rental_rate\n2,ACE GOLDFINGER,4.99\n7,AIRPLANE SIERRA,4.99\n8,AIRPORT POLLOCK,4.99\n10,ALADDIN CALENDAR,4.99"
          },
          {
            "id": "sql-u2-l1-ejemplo-2",
            "title": "Segunda página de 3 actores con `LIMIT` y `OFFSET`",
            "explanation": "Segunda página de 3 actores con `LIMIT` y `OFFSET`",
            "code": "SELECT actor_id, first_name, last_name\nFROM actor\nORDER BY actor_id ASC\nLIMIT 3 OFFSET 3;",
            "expectedOutput": "actor_id,first_name,last_name\n4,JENNIFER,DAVIS\n5,JOHNNY,LOLLOBRIGIDA\n6,BETTE,NICHOLSON"
          }
        ],
        "exercises": [
          {
            "id": "sql-u2-l1-ex1",
            "title": "Últimos actores registrados",
            "prompt": "Muestra `actor_id` y `first_name` de los 3 actores con mayor `actor_id`, ordenados de mayor a menor.",
            "hint": "Usa `ORDER BY actor_id DESC`.",
            "initialCode": "SELECT actor_id, first_name\nFROM actor\nORDER BY ____\nLIMIT 3;",
            "expectedOutput": "actor_id,first_name\n200,THORA\n199,JULIA\n198,MARY",
            "referenceSolution": "SELECT actor_id, first_name\nFROM actor\nORDER BY actor_id DESC\nLIMIT 3;",
            "mustContain": [
              "ORDER BY actor_id DESC",
              "LIMIT 3"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u2-l1-ex2",
            "title": "Orden alfabético inverso en dos columnas",
            "prompt": "Selecciona `actor_id`, `first_name` y `last_name` de `actor`. Ordena por `first_name` descendente, luego `last_name` descendente y finalmente `actor_id` ascendente. Limita a 3 filas.",
            "hint": "Especifica `DESC` explícitamente tras cada columna: `first_name DESC, last_name DESC`.",
            "initialCode": "SELECT actor_id, first_name, last_name\nFROM actor\nORDER BY ____, ____, actor_id ASC\nLIMIT 3;",
            "expectedOutput": "actor_id,first_name,last_name\n11,ZERO,CAGE\n82,WOODY,JOLIE\n28,WOODY,HOFFMAN",
            "referenceSolution": "SELECT actor_id, first_name, last_name\nFROM actor\nORDER BY first_name DESC, last_name DESC, actor_id ASC\nLIMIT 3;",
            "mustContain": [
              "first_name DESC",
              "last_name DESC",
              "actor_id ASC"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u2-l1-ex3",
            "title": "Corregir orden no determinista en empate de duración",
            "prompt": "Hay 10 películas en Pagila con la duración máxima de `185` minutos. La consulta actual solo ordena por `length DESC`, dejando el orden de empate indefinido. Agrega `film_id ASC` como desempate y devuelve las primeras 4 filas.",
            "hint": "Cambia la cláusula a `ORDER BY length DESC, film_id ASC`.",
            "initialCode": "-- Agrega desempate determinista por film_id ASC\nSELECT film_id, title, length\nFROM film\nORDER BY length DESC\nLIMIT 4;",
            "expectedOutput": "film_id,title,length\n141,CHICAGO NORTH,185\n182,CONTROL ANTHEM,185\n212,DARN FORRESTER,185\n349,GANGS PRIDE,185",
            "referenceSolution": "SELECT film_id, title, length\nFROM film\nORDER BY length DESC, film_id ASC\nLIMIT 4;",
            "mustContain": [
              "length DESC",
              "film_id ASC",
              "LIMIT 4"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u2-l1-ex4",
            "title": "Página 3 del catálogo de categorías",
            "prompt": "Ordena la tabla `category` por `name ASC, category_id ASC` en páginas de 3 filas y devuelve únicamente la **página 3** (`category_id`, `name`).",
            "hint": "La página 1 salta 0, la página 2 salta 3 y la página 3 salta `(3 - 1) * 3 = 6`.",
            "initialCode": "SELECT category_id, name\nFROM category\nORDER BY name ASC, category_id ASC\nLIMIT ____ OFFSET ____;",
            "expectedOutput": "category_id,name\n7,Drama\n8,Family\n9,Foreign",
            "referenceSolution": "SELECT category_id, name\nFROM category\nORDER BY name ASC, category_id ASC\nLIMIT 3 OFFSET 6;",
            "mustContain": [
              "LIMIT 3",
              "OFFSET 6",
              "ORDER BY name ASC"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Búsqueda de patrones con `LIKE` e `ILIKE`",
      "previousTitle": "Buscar datos de texto",
      "previousTitles": [
        "Buscar datos de texto",
        "Trabajando con Texto",
        "Filtrar patrones con LIKE",
        "Coincidencia de Patrones con LIKE"
      ],
      "xpReward": 25,
      "content": {
        "context": "Localizar coincidencias parciales en columnas de texto usando `LIKE`, el operador propio de PostgreSQL `ILIKE` y los comodines `%` y `_`. En buscadores de títulos o autocompletado de clientes, los usuarios rara vez escriben el texto exacto o respetan las mayúsculas almacenadas en la base.",
        "theory": "Cuando `=` resulta demasiado rígido para buscar cadenas, SQL ofrece `LIKE`:\n- El comodín `%` coincide con cero, uno o muchos caracteres cualesquiera.\n  - `'AL%'`: empieza por `AL`.\n  - `'%LOVE%'`: contiene `LOVE` en cualquier posición.\n  - `'%MAN'`: termina en `MAN`.\n- El comodín `_` (guion bajo) coincide con exactamente un carácter. Así, `'J___'` exige una `J` seguida de exactamente 3 caracteres (4 letras en total).\n\nEn PostgreSQL, `LIKE` distingue mayúsculas y minúsculas: dado que los títulos y nombres de Pagila están guardados en MAYÚSCULAS (`PENELOPE`, `ACADEMY DINOSAUR`), `WHERE first_name LIKE 'penelope'` no devolverá filas. Para búsquedas insensibles a mayúsculas, PostgreSQL dispone de `ILIKE` (o bien negar ambos operadores con `NOT LIKE` / `NOT ILIKE`).",
        "comparison": "Escribir `WHERE title = 'AL%'`: `=` busca literalmente el símbolo de porcentaje en el título; debes usar `LIKE` o `ILIKE`.\nUsar `LIKE 'penelope'` sobre datos en mayúsculas esperando coincidencia: sin `ILIKE` (o `LOWER()`), devuelve cero filas.\nConfundir `%` con `_`: `LIKE 'A_'` solo admite palabras de 2 letras, no de 2 o más.",
        "instructions": "Selecciona `film_id` y `title` de `film` para todas las películas cuyo título comience por `'AC'`, ordenadas por `film_id ASC`.",
        "initialCode": "SELECT film_id, title\nFROM film\nWHERE title ____\nORDER BY film_id ASC;",
        "expectedOutput": "film_id,title\n1,ACADEMY DINOSAUR\n2,ACE GOLDFINGER",
        "examples": [
          {
            "id": "sql-u2-l2-ejemplo-1",
            "title": "Prefijo con `LIKE` y `%` sobre títulos de `film`",
            "explanation": "Prefijo con `LIKE` y `%` sobre títulos de `film`",
            "code": "SELECT film_id, title\nFROM film\nWHERE title LIKE 'AL%'\nORDER BY title ASC, film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title\n9,ALABAMA DEVIL\n10,ALADDIN CALENDAR\n11,ALAMO VIDEOTAPE\n12,ALASKA PHANTOM"
          },
          {
            "id": "sql-u2-l2-ejemplo-2",
            "title": "Longitud fija con `_` y `ILIKE` insensible a mayúsculas",
            "explanation": "Longitud fija con `_` y `ILIKE` insensible a mayúsculas",
            "code": "SELECT actor_id, first_name, last_name\nFROM actor\nWHERE first_name ILIKE 'a___'\nORDER BY actor_id ASC\nLIMIT 5;",
            "expectedOutput": "actor_id,first_name,last_name\n29,ALEC,WAYNE\n49,ANNE,CRONYN\n71,ADAM,GRANT\n132,ADAM,HOPPER\n173,ALAN,DREYFUSS"
          }
        ],
        "exercises": [
          {
            "id": "sql-u2-l2-ex1",
            "title": "Títulos que comienzan con `'AC'`",
            "prompt": "Selecciona `film_id` y `title` de `film` para todas las películas cuyo título comience por `'AC'`, ordenadas por `film_id ASC`.",
            "hint": "Usa `WHERE title LIKE 'AC%'`.",
            "initialCode": "SELECT film_id, title\nFROM film\nWHERE title ____\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,title\n1,ACADEMY DINOSAUR\n2,ACE GOLDFINGER",
            "referenceSolution": "SELECT film_id, title\nFROM film\nWHERE title WHERE title LIKE 'AC%'\nORDER BY film_id ASC;",
            "mustContain": [
              "LIKE 'AC%'",
              "FROM film",
              "ORDER BY film_id"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u2-l2-ex2",
            "title": "Nombres de cuatro letras iniciados en `J`",
            "prompt": "Encuentra `actor_id`, `first_name` y `last_name` en `actor` donde `first_name` tenga exactamente 4 letras y empiece por `'J'`. Ordena por `actor_id ASC` y limita a 5 resultados.",
            "hint": "Coloca `'J___'` (una `J` seguida de tres guiones bajos `_`).",
            "initialCode": "SELECT actor_id, first_name, last_name\nFROM actor\nWHERE first_name LIKE '____'\nORDER BY actor_id ASC\nLIMIT 5;",
            "expectedOutput": "actor_id,first_name,last_name\n35,JUDY,DEAN\n57,JUDE,CRUISE\n131,JANE,JACKMAN\n142,JADA,RYDER\n180,JEFF,SILVERSTONE",
            "referenceSolution": "SELECT actor_id, first_name, last_name\nFROM actor\nWHERE first_name LIKE 'J___'\nORDER BY actor_id ASC\nLIMIT 5;",
            "mustContain": [
              "LIKE 'J___'",
              "FROM actor",
              "LIMIT 5"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u2-l2-ex3",
            "title": "Reparar búsqueda sensible a mayúsculas con `ILIKE`",
            "prompt": "La búsqueda `first_name LIKE 'penelope'` devuelve 0 filas porque los nombres están en mayúsculas. Reemplaza el operador para buscar sin distinguir mayúsculas ni minúsculas manteniendo el patrón `'penelope'`.",
            "hint": "Cambia `LIKE` por `ILIKE`.",
            "initialCode": "-- Corrige el operador sin cambiar el patrón 'penelope'\nSELECT actor_id, first_name, last_name\nFROM actor\nWHERE first_name LIKE 'penelope'\nORDER BY actor_id ASC;",
            "expectedOutput": "actor_id,first_name,last_name\n1,PENELOPE,GUINESS\n54,PENELOPE,PINKETT\n104,PENELOPE,CRONYN\n120,PENELOPE,MONROE",
            "referenceSolution": "SELECT actor_id, first_name, last_name\nFROM actor\nWHERE first_name ILIKE 'penelope'\nORDER BY actor_id ASC;",
            "mustContain": [
              "ILIKE 'penelope'",
              "ORDER BY actor_id"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u2-l2-ex4",
            "title": "Subcadena en cualquier posición combinada con filtro",
            "prompt": "Busca `film_id`, `title` y `rating` de las películas cuyo título contenga `'love'` (sin importar mayúsculas/minúsculas) y cuyo `rating` sea `'PG'`, ordenadas por `film_id ASC` con `LIMIT 4`.",
            "hint": "Usa `WHERE title ILIKE '%love%' AND rating = 'PG'`.",
            "initialCode": "SELECT film_id, title, rating\nFROM film\nWHERE ____ AND ____\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title,rating\n374,GRAFFITI LOVE,PG\n536,LOVELY JINGLE,PG",
            "referenceSolution": "SELECT film_id, title, rating\nFROM film\nWHERE title ILIKE '%love%' AND rating = 'PG' AND '%love%'\nORDER BY film_id ASC\nLIMIT 4;",
            "mustContain": [
              "ILIKE '%love%'",
              "rating = 'PG'",
              "ORDER BY film_id"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Manejo de nulos reales y `COALESCE`",
      "previousTitle": "Comprobar valores NULL",
      "previousTitles": [
        "Comprobar valores NULL",
        "Manejando Datos Faltantes con IS NULL"
      ],
      "xpReward": 30,
      "content": {
        "context": "Detectar datos ausentes con `IS NULL` / `IS NOT NULL`, comprender la lógica de tres valores de SQL y reemplazar nulos en la salida con `COALESCE`. En Pagila, `rental.return_date` es `NULL` en 183 alquileres aún no devueltos y `film.original_language_id` es `NULL` cuando no difiere del idioma principal.",
        "theory": "En SQL, `NULL` no es cero ni una cadena vacía `''`: significa valor desconocido o ausente. Debido a ello, cualquier comparación ordinaria con `NULL` (`return_date = NULL` o `return_date <> NULL`) no devuelve `TRUE` ni `FALSE`, sino `UNKNOWN` (lógica trivaluada: `TRUE`, `FALSE`, `UNKNOWN`). Como `WHERE` solo conserva filas evaluadas a `TRUE`, `= NULL` siempre devuelve cero filas.\n\nPara comprobar ausencia o presencia de dato debes usar obligatoriamente:\n- `columna IS NULL` (verdadero cuando falta el valor).\n- `columna IS NOT NULL` (verdadero cuando existe un valor, incluida una cadena vacía `''` o un `0`).\n\nCuando quieres mostrar un valor alternativo en lugar de un campo vacío en CSV, utilizas `COALESCE(expr1, expr2, ...)`: devuelve el primer argumento que no sea `NULL` (por ejemplo, `COALESCE(original_language_id, language_id)`). Asimismo, al ordenar columnas que admiten nulos, PostgreSQL permite controlar su posición explícita con `NULLS FIRST` o `NULLS LAST`.",
        "comparison": "Escribir `WHERE return_date = NULL` es un bug silencioso: es sintaxis válida, pero nunca coincide con ninguna fila.\nConfundir `NULL` con cadena vacía `''`: en `address`, 4 filas tienen `address2 IS NULL` y 599 filas tienen `address2 = ''` (no nulo).\nUsar `NOT (col = 1)` pensando que incluye los `NULL`: `NOT (UNKNOWN)` sigue siendo `UNKNOWN`, así que también descarta las filas nulas salvo que agregues `OR col IS NULL`.",
        "instructions": "Lista `rental_id` e `inventory_id` de `rental` para los 4 primeros alquileres cuya fecha de devolución (`return_date`) sea nula, ordenados por `rental_id ASC`.",
        "initialCode": "SELECT rental_id, inventory_id\nFROM rental\nWHERE return_date ____\nORDER BY rental_id ASC\nLIMIT 4;",
        "expectedOutput": "rental_id,inventory_id\n11496,2047\n11541,2026\n11563,1545\n11577,4106",
        "examples": [
          {
            "id": "sql-u2-l3-ejemplo-1",
            "title": "Detectar alquileres pendientes de devolución con `IS NULL`",
            "explanation": "Detectar alquileres pendientes de devolución con `IS NULL`",
            "code": "SELECT rental_id, customer_id, return_date\nFROM rental\nWHERE return_date IS NULL\nORDER BY rental_id ASC\nLIMIT 4;",
            "expectedOutput": "rental_id,customer_id,return_date\n11496,155,\n11541,335,\n11563,83,\n11577,219,"
          },
          {
            "id": "sql-u2-l3-ejemplo-2",
            "title": "Reemplazar valores ausentes en `address.address2` con `COALESCE`",
            "explanation": "Reemplazar valores ausentes en `address.address2` con `COALESCE`",
            "code": "SELECT address_id, address, COALESCE(address2, 'Sin complemento') AS complemento\nFROM address\nWHERE address2 IS NULL\nORDER BY address_id ASC;",
            "expectedOutput": "address_id,address,complemento\n1,47 MySakila Drive,Sin complemento\n2,28 MySQL Boulevard,Sin complemento\n3,23 Workhaven Lane,Sin complemento\n4,1411 Lillydale Drive,Sin complemento"
          }
        ],
        "exercises": [
          {
            "id": "sql-u2-l3-ex1",
            "title": "Inventario aún prestado",
            "prompt": "Lista `rental_id` e `inventory_id` de `rental` para los 4 primeros alquileres cuya fecha de devolución (`return_date`) sea nula, ordenados por `rental_id ASC`.",
            "hint": "Completa el filtro con `return_date IS NULL`.",
            "initialCode": "SELECT rental_id, inventory_id\nFROM rental\nWHERE return_date ____\nORDER BY rental_id ASC\nLIMIT 4;",
            "expectedOutput": "rental_id,inventory_id\n11496,2047\n11541,2026\n11563,1545\n11577,4106",
            "referenceSolution": "SELECT rental_id, inventory_id\nFROM rental\nWHERE return_date IS NULL\nORDER BY rental_id ASC\nLIMIT 4;",
            "mustContain": [
              "return_date IS NULL",
              "FROM rental",
              "LIMIT 4"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u2-l3-ex2",
            "title": "Direcciones con `address2` no nulo",
            "prompt": "Selecciona `address_id`, `address` y `postal_code` de `address` donde `address2` **no** sea nulo y `address_id <= 5`, ordenados por `address_id ASC`.",
            "hint": "Usa `address2 IS NOT NULL`.",
            "initialCode": "SELECT address_id, address, postal_code\nFROM address\nWHERE ____ AND address_id <= 5\nORDER BY address_id ASC;",
            "expectedOutput": "address_id,address,postal_code\n5,1913 Hanoi Way,35200",
            "referenceSolution": "SELECT address_id, address, postal_code\nFROM address\nWHERE address2 IS NOT NULL AND address_id <= 5\nORDER BY address_id ASC;",
            "mustContain": [
              "address2 IS NOT NULL",
              "address_id <= 5"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u2-l3-ex3",
            "title": "Corregir igualdad fallida contra `NULL`",
            "prompt": "La consulta intenta encontrar alquileres recientes (`rental_id > 15000`) sin devolución registrada, pero devuelve 0 filas por usar `= NULL`. Corrígela para obtener los primeros 4 registros ordenados por `rental_id ASC`.",
            "hint": "Sustituye `return_date = NULL` por `return_date IS NULL`.",
            "initialCode": "-- Corrige la comparación de nulidad\nSELECT rental_id, customer_id\nFROM rental\nWHERE return_date = NULL\n  AND rental_id > 15000\nORDER BY rental_id ASC\nLIMIT 4;",
            "expectedOutput": "rental_id,customer_id\n15021,100\n15094,424\n15167,190\n15191,75",
            "referenceSolution": "SELECT rental_id, customer_id\nFROM rental\nWHERE return_date IS NULL\n  AND rental_id > 15000\nORDER BY rental_id ASC\nLIMIT 4;",
            "mustContain": [
              "return_date IS NULL",
              "rental_id > 15000"
            ],
            "mustNotContain": [
              "= NULL"
            ]
          },
          {
            "id": "sql-u2-l3-ex4",
            "title": "Idioma efectivo con `COALESCE`",
            "prompt": "En `film`, la columna `original_language_id` es `NULL`. Muestra `film_id`, `title` y una columna `idioma_efectivo` que tome `original_language_id` si existe o, en su defecto, `language_id`, para las 4 primeras películas ordenadas por `film_id ASC`.",
            "hint": "Escribe `COALESCE(original_language_id, language_id) AS idioma_efectivo`.",
            "initialCode": "SELECT film_id, title, ____ AS idioma_efectivo\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title,idioma_efectivo\n1,ACADEMY DINOSAUR,1\n2,ACE GOLDFINGER,1\n3,ADAPTATION HOLES,2\n4,AFFAIR PREJUDICE,6",
            "referenceSolution": "SELECT film_id, title, COALESCE(original_language_id, language_id) AS idioma_efectivo\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "mustContain": [
              "COALESCE(original_language_id, language_id)",
              "AS idioma_efectivo"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Expresiones regulares en PostgreSQL (`~`, `~*`, `regexp_matches`, `regexp_replace`)",
      "previousTitles": [],
      "xpReward": 30,
      "content": {
        "context": "Validar formatos complejos, buscar palabras completas y limpiar o extraer fragmentos de texto usando expresiones regulares POSIX nativas de PostgreSQL (`~`, `~*`, `!~`, `regexp_matches`, `regexp_replace`). En Pagila, estas herramientas permiten auditar códigos postales en `address`, localizar palabras exactas en `film.title` sin falsos positivos y enmascarar o normalizar nombres en `actor`.",
        "theory": "Cuando los comodines `%` y `_` de `LIKE` / `ILIKE` resultan insuficientes (por ejemplo, para exigir exactamente cinco dígitos o buscar una alternativa entre varias palabras), PostgreSQL ofrece expresiones regulares POSIX mediante cuatro operadores directos:\n- `~`: coincide (sensible a mayúsculas/minúsculas).\n- `~*`: coincide (insensible a mayúsculas/minúsculas).\n- `!~`: no coincide (sensible a mayúsculas/minúsculas).\n- `!~*`: no coincide (insensible a mayúsculas/minúsculas).\n\nDentro del patrón puedes combinar anclas (`^` inicio de cadena, `$` fin de cadena), clases de caracteres (`[0-9]`, `[A-Z]`, `[AEIOU]`), cuantificadores (`+` uno o más, `{5}` exactamente cinco), alternancia (`(GOLD|FIRE)`) y límites de palabra (`\\y` en dialecto POSIX de PostgreSQL).\n\nAdemás de filtrar en `WHERE`, PostgreSQL incluye funciones de extracción y transformación:\n- `regexp_matches(texto, patron [, flags])`: devuelve un conjunto de arreglos `text[]` con los grupos capturados `( ... )` (por ejemplo `{PE}` o `{ACADEMY,DINOSAUR}`). Con la bandera `'g'` emite una fila por cada coincidencia; si no hay coincidencia, no devuelve filas para ese registro (para una sola fila con `NULL` cuando no coincide, existe `regexp_match`).\n- `regexp_replace(texto, patron, reemplazo [, flags])`: sustituye los fragmentos que cumplen el patrón; la bandera `'g'` reemplaza todas las apariciones en lugar de solo la primera, y `'i'` ignora mayúsculas/minúsculas.",
        "comparison": "Usar `\\b` pensando que es límite de palabra: en regex POSIX de PostgreSQL, `\\b` representa el carácter de retroceso (*backspace*), mientras que el límite de palabra real es `\\y`.\nOlvidar las anclas `^` y `$` al validar formatos: `postal_code ~ '[0-9]{5}'` también acepta cadenas de 6 o más dígitos si contienen 5 seguidos; la validación estricta exige `^[0-9]{5}$`.\nOlvidar la bandera `'g'` en `regexp_replace`: sin `'g'`, solo reemplaza la primera coincidencia de la cadena.\nRecordar que `LIKE` usa `%` y `_`, mientras que `~` usa sintaxis POSIX (`.*`, `.`, `[0-9]+`) y busca en cualquier parte del texto salvo que indiques `^` o `$`.",
        "instructions": "Consulta `film` para obtener `film_id` y `title` de las 5 primeras películas cuyo título comience por `'AL'` o `'AR'` usando el operador `~`, ordenadas por `film_id ASC`.",
        "initialCode": "SELECT film_id, title\nFROM film\nWHERE title ~ ____\nORDER BY film_id ASC\nLIMIT 5;",
        "expectedOutput": "film_id,title\n9,ALABAMA DEVIL\n10,ALADDIN CALENDAR\n11,ALAMO VIDEOTAPE\n12,ALASKA PHANTOM\n13,ALI FOREVER",
        "examples": [
          {
            "id": "sql-u2-l4-ejemplo-1",
            "title": "Filtrar títulos que comienzan con `GOLD` o `FIRE` usando `~`",
            "explanation": "Filtrar títulos que comienzan con `GOLD` o `FIRE` usando `~`",
            "code": "SELECT film_id, title\nFROM film\nWHERE title ~ '^(GOLD|FIRE)'\nORDER BY film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,title\n316,FIRE WOLVES\n317,FIREBALL PHILADELPHIA\n318,FIREHOUSE VIETNAM\n365,GOLD RIVER\n366,GOLDFINGER SENSIBILITY"
          },
          {
            "id": "sql-u2-l4-ejemplo-2",
            "title": "Capturar prefijos con `regexp_matches` y enmascarar vocales con `regexp_replace`",
            "explanation": "Capturar prefijos con `regexp_matches` y enmascarar vocales con `regexp_replace`",
            "code": "SELECT actor_id, first_name,\n       regexp_matches(first_name, '^([A-Z]{2})') AS prefijo,\n       regexp_replace(first_name, '[AEIOU]', '*', 'g') AS enmascarado\nFROM actor\nWHERE actor_id <= 4\nORDER BY actor_id ASC;",
            "expectedOutput": "actor_id,first_name,prefijo,enmascarado\n1,PENELOPE,{PE},P*N*L*P*\n2,NICK,{NI},N*CK\n3,ED,{ED},*D\n4,JENNIFER,{JE},J*NN*F*R"
          }
        ],
        "exercises": [
          {
            "id": "sql-u2-l4-ex1",
            "title": "Títulos que inician por `AL` o `AR`",
            "prompt": "Consulta `film` para obtener `film_id` y `title` de las 5 primeras películas cuyo título comience por `'AL'` o `'AR'` usando el operador `~`, ordenadas por `film_id ASC`.",
            "hint": "Escribe el patrón `'^A[LR]'` después del operador `~`.",
            "initialCode": "SELECT film_id, title\nFROM film\nWHERE title ~ ____\nORDER BY film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,title\n9,ALABAMA DEVIL\n10,ALADDIN CALENDAR\n11,ALAMO VIDEOTAPE\n12,ALASKA PHANTOM\n13,ALI FOREVER",
            "referenceSolution": "SELECT film_id, title\nFROM film\nWHERE title ~ '^A[LR]'\nORDER BY film_id ASC\nLIMIT 5;",
            "mustContain": [
              "title ~"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u2-l4-ex2",
            "title": "Detectar códigos postales fuera de formato",
            "prompt": "En `address` (`address_id <= 20`), encuentra las direcciones cuyo `postal_code` **no** esté formado exactamente por 5 dígitos (`'^[0-9]{5}$'`) usando `!~`. Muestra `address_id`, `district` y `postal_code` ordenados por `address_id ASC`.",
            "hint": "Usa el operador de no coincidencia `!~` antes de `'^[0-9]{5}$'`.",
            "initialCode": "SELECT address_id, district, postal_code\nFROM address\nWHERE postal_code ____ '^[0-9]{5}$'\n  AND address_id <= 20\nORDER BY address_id ASC;",
            "expectedOutput": "address_id,district,postal_code\n1,Alberta,\n2,QLD,\n3,Alberta,\n4,QLD,\n15,Kanagawa,1027",
            "referenceSolution": "SELECT address_id, district, postal_code\nFROM address\nWHERE postal_code !~ '^[0-9]{5}$'\n  AND address_id <= 20\nORDER BY address_id ASC;",
            "mustContain": [
              "postal_code !~"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u2-l4-ex3",
            "title": "Depurar búsqueda de palabra completa con `\\y`",
            "prompt": "La consulta actual busca películas con la palabra exacta `'cat'` usando `~*`, pero sin límites de palabra también coincidiría con `CATCH AMISTAD` o `VACATION BOONDOCK`. Rodea `cat` con `\\y` en el patrón para capturar solo la palabra completa, ordenada por `film_id ASC`.",
            "hint": "Cambia `'cat'` por `'\\ycat\\y'` para exigir inicio y fin de palabra en PostgreSQL.",
            "initialCode": "-- Agrega límites de palabra \\y alrededor de cat\nSELECT film_id, title\nFROM film\nWHERE title ~* 'cat'\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,title\n127,CAT CONEHEADS",
            "referenceSolution": "SELECT film_id, title\nFROM film\nWHERE title ~* '\\ycat\\y'\nORDER BY film_id ASC;",
            "mustContain": [
              "~*",
              "\\ycat\\y"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u2-l4-ex4",
            "title": "Extracción con `regexp_matches` y limpieza con `regexp_replace`",
            "prompt": "Para las 4 primeras películas de `film` (`film_id <= 4`, ordenadas por `film_id ASC`), proyecta `film_id`, la segunda palabra del título capturada con `regexp_matches(title, ' ([A-Z]+)$') AS segunda_palabra`, y la clasificación sin guiones mediante `regexp_replace(rating::text, '-', '', 'g') AS rating_limpio`.",
            "hint": "Usa `regexp_matches(title, ' ([A-Z]+)$')` y `regexp_replace(rating::text, '-', '', 'g')`.",
            "initialCode": "SELECT film_id,\n       ____ AS segunda_palabra,\n       ____ AS rating_limpio\nFROM film\nWHERE film_id <= 4\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,segunda_palabra,rating_limpio\n1,{DINOSAUR},PG\n2,{GOLDFINGER},G\n3,{HOLES},NC17\n4,{PREJUDICE},G",
            "referenceSolution": "SELECT film_id,\n       regexp_matches(title, ' ([A-Z]+)$') AS segunda_palabra,\n       regexp_replace(rating::text, '-', '', 'g') AS rating_limpio\nFROM film\nWHERE film_id <= 4\nORDER BY film_id ASC;",
            "mustContain": [
              "regexp_matches(",
              "regexp_replace(",
              "rating::text",
              "AS segunda_palabra",
              "AS rating_limpio"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Ordenamiento, paginación y texto/nulos",
    "description": "Evalúa conceptos y práctica ejecutable de Ordenamiento, paginación y texto/nulos. Aprobarlo otorga XP y desbloquea la unidad siguiente.",
    "xpReward": 55,
    "passingScore": 70,
    "theoryQuestions": [
      {
        "id": "sql-u2-q1",
        "prompt": "En `SELECT film_id, title FROM film ORDER BY rental_rate DESC, film_id ASC LIMIT 10;`, ¿cuándo interviene `film_id ASC`?",
        "options": [
          "Únicamente entre películas que tienen exactamente el mismo `rental_rate`.",
          "Siempre antes que `rental_rate DESC`.",
          "Solo si `LIMIT` es mayor que 100.",
          "Nunca, porque `rental_rate` está primero."
        ],
        "correctIndex": 0,
        "explanation": "Los criterios de `ORDER BY` se aplican jerárquicamente: los criterios posteriores solo desempatan filas con igual valor en los anteriores."
      },
      {
        "id": "sql-u2-q2",
        "prompt": "Si cada página muestra 10 películas, ¿qué cláusula recupera exactamente la página 4?",
        "options": [
          "`LIMIT 4 OFFSET 10`",
          "`LIMIT 10 OFFSET 40`",
          "`LIMIT 10 OFFSET 30`",
          "`LIMIT 30 OFFSET 10`"
        ],
        "correctIndex": 2,
        "explanation": "Las páginas 1, 2 y 3 suman `3 * 10 = 30` filas previas, por lo que la página 4 empieza en `OFFSET 30` con `LIMIT 10`."
      },
      {
        "id": "sql-u2-q3",
        "prompt": "¿Qué diferencia a `title ILIKE '_A%'` de `title LIKE '_A%'` en PostgreSQL?",
        "options": [
          "`ILIKE` acepta que la segunda letra sea `'a'` o `'A'`, mientras `LIKE` solo acepta `'A'` mayúscula.",
          "`ILIKE` invierte el significado de `_` y `%`.",
          "`LIKE` es insensible a mayúsculas por defecto.",
          "`ILIKE` solo funciona con patrones sin `%`."
        ],
        "correctIndex": 0,
        "explanation": "`ILIKE` es la variante insensible a mayúsculas/minúsculas de PostgreSQL; `_` sigue representando un carácter y `%` cero o más."
      },
      {
        "id": "sql-u2-q4",
        "prompt": "¿Qué devuelve `WHERE return_date <> NULL` en la tabla `rental`?",
        "options": [
          "Todas las filas devueltas (`return_date` presente).",
          "Todas las filas sin devolución.",
          "Error de división por cero.",
          "Cero filas, porque comparar con `NULL` usando `<>` evalúa a `UNKNOWN`."
        ],
        "correctIndex": 3,
        "explanation": "Cualquier operador relacional (`=`, `<>`, `<`, `>`) contra `NULL` produce `UNKNOWN`; debe usarse `IS NOT NULL` o `IS NULL`."
      },
      {
        "id": "sql-u2-q5",
        "prompt": "¿Qué resultado produce `COALESCE(NULL, '', 'Alternativa')`?",
        "options": [
          "`NULL`",
          "`''` (cadena vacía), porque una cadena vacía no es `NULL`.",
          "`'Alternativa'`, porque `''` equivale a `NULL` en PostgreSQL.",
          "Error de tipos."
        ],
        "correctIndex": 1,
        "explanation": "`COALESCE` retorna el primer argumento distinto de `NULL`, y en PostgreSQL la cadena vacía `''` es un valor válido no nulo."
      },
      {
        "id": "sql-u2-q6",
        "prompt": "¿Qué patrón y operador en PostgreSQL comprueban de forma **insensible a mayúsculas** que `title` contiene exactamente la palabra `'cat'` (sin aceptar `'CATCH'` ni `'VACATION'`)?",
        "options": [
          "`title ~ 'cat'`",
          "`title LIKE '%cat%'`",
          "`title !~* '\\bcat\\b'`",
          "`title ~* '\\ycat\\y'`"
        ],
        "correctIndex": 3,
        "explanation": "El operador `~*` realiza coincidencia regex insensible a mayúsculas/minúsculas y `\\y` indica límite de palabra en el motor POSIX de PostgreSQL (mientras `\\b` representa retroceso)."
      }
    ],
    "practicalTasks": [
      {
        "id": "sql-u2-p1",
        "title": "Búsqueda paginada de títulos con `GOLD`",
        "prompt": "Busca en `film` las películas cuyo `title` contenga `'gold'` (sin importar mayúsculas/minúsculas). Ordena por `rental_rate DESC, film_id ASC`, salta la primera fila (`OFFSET 1`) y devuelve las siguientes 3 (`film_id`, `title`, `rental_rate`).",
        "hint": "Usa `WHERE title ILIKE '%gold%' ORDER BY rental_rate DESC, film_id ASC LIMIT 3 OFFSET 1`.",
        "initialCode": "SELECT film_id, title, rental_rate\nFROM film\nWHERE ____\nORDER BY ____\nLIMIT ____ OFFSET ____;",
        "expectedOutput": "film_id,title,rental_rate\n95,BREAKFAST GOLDFINGER,4.99\n365,GOLD RIVER,4.99\n798,SILVERADO GOLDFINGER,4.99",
        "referenceSolution": "SELECT film_id, title, rental_rate\nFROM film\nWHERE title ILIKE '%gold%' ORDER BY rental_rate DESC\nORDER BY film_id ASC LIMIT 3 OFFSET 1\nLIMIT 1 OFFSET 1;",
        "mustContain": [
          "ILIKE '%gold%'",
          "rental_rate DESC",
          "film_id ASC",
          "LIMIT 3",
          "OFFSET 1"
        ],
        "mustNotContain": []
      },
      {
        "id": "sql-u2-p2",
        "title": "Reporte legible de alquileres sin devolución",
        "prompt": "Lista `rental_id`, `customer_id` y una columna `fecha_devolucion` usando `COALESCE((return_date AT TIME ZONE 'UTC')::date::text, 'Pendiente')` para los 4 primeros registros de `rental` donde `return_date IS NULL`, ordenados por `rental_id ASC`.",
        "hint": "Completa `'Pendiente'` en `COALESCE` y `return_date IS NULL` en `WHERE`.",
        "initialCode": "SELECT rental_id, customer_id,\n       COALESCE((return_date AT TIME ZONE 'UTC')::date::text, ____) AS fecha_devolucion\nFROM rental\nWHERE ____\nORDER BY rental_id ASC\nLIMIT 4;",
        "expectedOutput": "rental_id,customer_id,fecha_devolucion\n11496,155,Pendiente\n11541,335,Pendiente\n11563,83,Pendiente\n11577,219,Pendiente",
        "referenceSolution": "SELECT rental_id, customer_id,\n       COALESCE((return_date AT TIME ZONE 'UTC')::date::text, 'Pendiente') AS fecha_devolucion\nFROM rental\nWHERE return_date IS NULL\nORDER BY rental_id ASC\nLIMIT 4;",
        "mustContain": [
          "COALESCE(",
          "'Pendiente'",
          "return_date IS NULL",
          "AS fecha_devolucion"
        ],
        "mustNotContain": []
      },
      {
        "id": "sql-u2-p3",
        "title": "Actores con letra repetida y apellido enmascarado con regex",
        "prompt": "Filtra en `actor` los 4 primeros actores cuyo `first_name` contenga dos letras iguales consecutivas (`first_name ~ '(.)\\1'`), ordenados por `actor_id ASC`. Proyecta `actor_id`, `first_name` y `regexp_replace(last_name, '[AEIOU]', '_', 'g') AS apellido_patron`.",
        "hint": "Usa `regexp_replace(last_name, '[AEIOU]', '_', 'g')` en `SELECT` y `'(.)\\1'` tras `first_name ~`.",
        "initialCode": "SELECT actor_id, first_name,\n       ____ AS apellido_patron\nFROM actor\nWHERE first_name ~ ____\nORDER BY actor_id ASC\nLIMIT 4;",
        "expectedOutput": "actor_id,first_name,apellido_patron\n4,JENNIFER,D_V_S\n5,JOHNNY,L_LL_BR_G_D_\n6,BETTE,N_CH_LS_N\n8,MATTHEW,J_H_NSS_N",
        "referenceSolution": "SELECT actor_id, first_name,\n       regexp_replace(last_name, '[AEIOU]', '_', 'g') AS apellido_patron\nFROM actor\nWHERE first_name ~ '(.)\\1'\nORDER BY actor_id ASC\nLIMIT 4;",
        "mustContain": [],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
data.lessons.forEach((lesson, index) => { lesson.type = index === 0 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED; });
export const unit2: SectionSeed = data;
