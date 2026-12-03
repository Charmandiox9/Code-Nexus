import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

const data = {
  "concept": {
    "slug": "expresiones-y-funciones",
    "previousSlugs": [
      "pattern-matching",
      "subqueries-advanced"
    ],
    "title": "Transformación de datos y expresiones",
    "description": "Transforma datos con expresiones, funciones y tipos de PostgreSQL.",
    "orderIndex": 3
  },
  "lessons": [
    {
      "title": "Lógica condicional con `CASE WHEN`",
      "previousTitle": "Clasificar filas con CASE",
      "previousTitles": [
        "Clasificar filas con CASE",
        "Lógica Condicional con CASE"
      ],
      "xpReward": 30,
      "content": {
        "context": "Clasificar y etiquetar filas dinámicamente mediante expresiones condicionales `CASE WHEN ... THEN ... ELSE ... END` sobre `film` y `rental`. En tableros operativos, rara vez basta mostrar números crudos: necesitas segmentar tarifas (`Económica`, `Media`, `Premium`), tramos de duración o estados de devolución directamente en SQL.",
        "theory": "`CASE` es la expresión condicional estándar de SQL (equivalente a `if / else if / else` en programación imperativa, pero evaluada dentro de una expresión de consulta). Su forma general buscada es:\n```sql\nCASE\n  WHEN condicion_1 THEN resultado_1\n  WHEN condicion_2 THEN resultado_2\n  ELSE resultado_por_defecto\nEND\n```\nPostgreSQL evalúa las ramas `WHEN` estrictamente de arriba hacia abajo y se detiene en la primera condición que evalúe a `TRUE`. Si ninguna condición se cumple y omites `ELSE`, la expresión devuelve `NULL`. Todas las ramas `THEN` y `ELSE` deben devolver tipos compatibles entre sí (por ejemplo, todas texto o todas número).\n\nCuando trabajes con columnas que pueden ser `NULL` (como `rental.return_date`), coloca `WHEN columna IS NULL THEN ...` al principio para evitar que una comparación posterior evalúe a `UNKNOWN` y caiga en `ELSE`.",
        "comparison": "Escribir las ramas en orden equivocado: si pones `WHEN length >= 60 THEN 'Media'` antes de `WHEN length >= 120 THEN 'Larga'`, una película de 130 min entrará en `'Media'` y nunca llegará a `'Larga'`.\nOlvidar cerrar el bloque con `END` (o olvidar `AS alias` tras `END`, dejando la columna con el nombre genérico `case`).\nEscribir `CASE return_date WHEN NULL THEN ...` (forma simple): compara `return_date = NULL` y falla; para nulos siempre usa la forma buscada `CASE WHEN return_date IS NULL THEN ...`.",
        "instructions": "Selecciona `film_id`, `title` y una columna `categoria_duracion` que devuelva `'Corta'` si `length < 60` y `'Estandar'` en caso contrario, para las primeras 4 películas ordenadas por `film_id ASC`.",
        "initialCode": "SELECT film_id, title,\n       CASE\n         WHEN ____ THEN 'Corta'\n         ELSE 'Estandar'\n       END AS categoria_duracion\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
        "expectedOutput": "film_id,title,categoria_duracion\n1,ACADEMY DINOSAUR,Estandar\n2,ACE GOLDFINGER,Corta\n3,ADAPTATION HOLES,Corta\n4,AFFAIR PREJUDICE,Estandar",
        "examples": [
          {
            "id": "sql-u3-l1-ejemplo-1",
            "title": "Segmentación de películas por duración en tres tramos",
            "explanation": "Segmentación de películas por duración en tres tramos",
            "code": "SELECT film_id, title,\n       CASE\n         WHEN length < 60 THEN 'Corta'\n         WHEN length <= 120 THEN 'Media'\n         ELSE 'Larga'\n       END AS duracion_cat\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title,duracion_cat\n1,ACADEMY DINOSAUR,Media\n2,ACE GOLDFINGER,Corta\n3,ADAPTATION HOLES,Corta\n4,AFFAIR PREJUDICE,Media"
          },
          {
            "id": "sql-u3-l1-ejemplo-2",
            "title": "Manejo seguro de nulos en `rental.return_date` con `CASE`",
            "explanation": "Manejo seguro de nulos en `rental.return_date` con `CASE`",
            "code": "SELECT rental_id,\n       CASE\n         WHEN return_date IS NULL THEN 'Pendiente'\n         ELSE 'Devuelto'\n       END AS estado\nFROM rental\nWHERE rental_id IN (1, 11496)\nORDER BY rental_id ASC;",
            "expectedOutput": "rental_id,estado\n1,Devuelto\n11496,Pendiente"
          }
        ],
        "exercises": [
          {
            "id": "sql-u3-l1-ex1",
            "title": "Etiqueta binaria de duración",
            "prompt": "Selecciona `film_id`, `title` y una columna `categoria_duracion` que devuelva `'Corta'` si `length < 60` y `'Estandar'` en caso contrario, para las primeras 4 películas ordenadas por `film_id ASC`.",
            "hint": "Escribe `length < 60` en la condición `WHEN`.",
            "initialCode": "SELECT film_id, title,\n       CASE\n         WHEN ____ THEN 'Corta'\n         ELSE 'Estandar'\n       END AS categoria_duracion\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title,categoria_duracion\n1,ACADEMY DINOSAUR,Estandar\n2,ACE GOLDFINGER,Corta\n3,ADAPTATION HOLES,Corta\n4,AFFAIR PREJUDICE,Estandar",
            "referenceSolution": "SELECT film_id, title,\n       CASE\n         WHEN length < 60 THEN 'Corta'\n         ELSE 'Estandar'\n       END AS categoria_duracion\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "mustContain": [
              "CASE",
              "WHEN length < 60",
              "ELSE 'Estandar'",
              "END AS categoria_duracion"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l1-ex2",
            "title": "Escala de tarifas en tres niveles",
            "prompt": "Clasifica las primeras 5 películas de `film` (ordenadas por `film_id ASC`) mostrando `film_id`, `rental_rate` y `nivel_tarifa`: `'Economica'` si `rental_rate <= 0.99`, `'Media'` si `rental_rate <= 2.99` y `'Premium'` en el resto.",
            "hint": "Añade `WHEN rental_rate <= 2.99 THEN 'Media'` como segunda rama.",
            "initialCode": "SELECT film_id, rental_rate,\n       CASE\n         WHEN rental_rate <= 0.99 THEN 'Economica'\n         ____\n         ELSE 'Premium'\n       END AS nivel_tarifa\nFROM film\nORDER BY film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,rental_rate,nivel_tarifa\n1,0.99,Economica\n2,4.99,Premium\n3,2.99,Media\n4,2.99,Media\n5,2.99,Media",
            "referenceSolution": "SELECT film_id, rental_rate,\n       CASE\n         WHEN rental_rate <= 0.99 THEN 'Economica'\n         WHEN rental_rate <= 2.99 THEN 'Media'\n         ELSE 'Premium'\n       END AS nivel_tarifa\nFROM film\nORDER BY film_id ASC\nLIMIT 5;",
            "mustContain": [
              "WHEN rental_rate <= 2.99 THEN 'Media'",
              "AS nivel_tarifa"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l1-ex3",
            "title": "Depurar orden de condiciones solapadas",
            "prompt": "La consulta intenta etiquetar como `'Larga'` toda película con `length >= 120`, `'Media'` si `>= 60` y `'Corta'` en caso contrario, pero el orden actual hace que la película `5` (`130` min) salga como `'Media'`. Reordena las ramas para corregirlo.",
            "hint": "Evalúa primero `WHEN length >= 120 THEN 'Larga'` y después `WHEN length >= 60 THEN 'Media'`.",
            "initialCode": "-- Reordena las ramas WHEN para que length = 130 devuelva 'Larga'\nSELECT film_id, length,\n       CASE\n         WHEN length >= 60 THEN 'Media'\n         WHEN length >= 120 THEN 'Larga'\n         ELSE 'Corta'\n       END AS tramo\nFROM film\nORDER BY film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,length,tramo\n1,86,Media\n2,48,Corta\n3,50,Corta\n4,117,Media\n5,130,Larga",
            "referenceSolution": "SELECT film_id, length,\n       CASE\n         WHEN length >= 120 THEN 'Larga'\n         WHEN length >= 60 THEN 'Media'\n         ELSE 'Corta'\n       END AS tramo\nFROM film\nORDER BY film_id ASC\nLIMIT 5;",
            "mustContain": [
              "WHEN length >= 120 THEN 'Larga'",
              "WHEN length >= 60 THEN 'Media'"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l1-ex4",
            "title": "Matriz de riesgo de reposición",
            "prompt": "Muestra `film_id`, `rating`, `replacement_cost` y una columna `riesgo` calculada con `CASE`: `'Alto'` si `replacement_cost >= 25`, `'Medio'` si `replacement_cost >= 15` y `'Bajo'` en caso contrario. Ordena por `film_id ASC` y limita a 5 filas.",
            "hint": "Escribe `CASE WHEN replacement_cost >= 25 THEN 'Alto' WHEN replacement_cost >= 15 THEN 'Medio' ELSE 'Bajo' END`.",
            "initialCode": "SELECT film_id, rating, replacement_cost,\n       ____ AS riesgo\nFROM film\nORDER BY film_id ASC\nLIMIT 5;",
            "expectedOutput": "film_id,rating,replacement_cost,riesgo\n1,PG,20.99,Medio\n2,G,12.99,Bajo\n3,NC-17,18.99,Medio\n4,G,26.99,Alto\n5,G,22.99,Medio",
            "referenceSolution": "SELECT film_id, rating, replacement_cost,\n       CASE WHEN replacement_cost >= 25 THEN 'Alto' WHEN replacement_cost >= 15 THEN 'Medio' ELSE 'Bajo' END AS riesgo\nFROM film\nORDER BY film_id ASC\nLIMIT 5;",
            "mustContain": [
              "CASE",
              "replacement_cost >= 25",
              "replacement_cost >= 15",
              "END AS riesgo"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Funciones numéricas y conversión de tipos",
      "previousTitles": [],
      "xpReward": 30,
      "content": {
        "context": "Controlar la precisión decimal, el redondeo y la conversión explícita de tipos (`::numeric`, `CAST`, `ROUND`, `CEIL`, `FLOOR`) en PostgreSQL. En finanzas o métricas de negocio, dividir dos columnas enteras por accidente trunca los decimales y distorsiona tarifas diarias, márgenes o porcentajes.",
        "theory": "En PostgreSQL, los operadores aritméticos dependen estrictamente del tipo de dato de sus operandos:\n- División entera: dividir un `integer` o `smallint` entre otro entero trunca hacia cero (`86 / 60` devuelve `1`, perdiendo los 26 minutos restantes).\n- Conversión explícita (`CAST` y `::`): para obtener decimales exactos debes convertir al menos un operando a `numeric` usando el operador idiomático de PostgreSQL `::numeric` (`length::numeric / 60`) o la sintaxis ANSI `CAST(length AS numeric) / 60`.\n\nLas funciones de redondeo más usadas sobre `numeric` son:\n- `ROUND(x, n)`: redondea `x` a `n` decimales (mitad alejándose de cero). `ROUND(x)` redondea al entero más cercano.\n- `CEIL(x)`: redondea siempre hacia arriba al entero siguiente o igual.\n- `FLOOR(x)`: redondea siempre hacia abajo al entero anterior o igual.",
        "comparison": "Escribir `ROUND(length / 60, 2)`: si `length` y `60` son enteros, primero se trunca `86 / 60` a `1` y luego `ROUND(1, 2)` devuelve `1.00`. Convierte antes a `::numeric`.\nUsar `ROUND(double precision, 2)` en PostgreSQL: `ROUND(valor, n)` con dos argumentos exige tipo `numeric`, no `double precision` (`float8`). Convertir con `::numeric` evita errores de firma de función.",
        "instructions": "Para las 3 primeras películas (`film_id <= 3`), calcula su duración en horas (`length::numeric / 60`) mostrando `film_id`, `length`, `ROUND(length::numeric / 60) AS redondeado`, `CEIL(length::numeric / 60) AS techo` y `FLOOR(length::numeric / 60) AS piso`, ordenado por `film_id ASC`.",
        "initialCode": "SELECT film_id, length,\n       ____(length::numeric / 60) AS redondeado,\n       ____(length::numeric / 60) AS techo,\n       ____(length::numeric / 60) AS piso\nFROM film\nWHERE film_id <= 3\nORDER BY film_id ASC;",
        "expectedOutput": "film_id,length,redondeado,techo,piso\n1,86,1,2,1\n2,48,1,1,0\n3,50,1,1,0",
        "examples": [
          {
            "id": "sql-u3-l2-ejemplo-1",
            "title": "Tarifa diaria exacta con `::numeric` y `ROUND(..., 2)`",
            "explanation": "Tarifa diaria exacta con `::numeric` y `ROUND(..., 2)`",
            "code": "SELECT film_id,\n       ROUND(rental_rate / rental_duration::numeric, 2) AS tarifa_diaria\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,tarifa_diaria\n1,0.17\n2,1.66\n3,0.43\n4,0.60"
          },
          {
            "id": "sql-u3-l2-ejemplo-2",
            "title": "Comparación entre `CEIL` y `FLOOR` sobre `replacement_cost`",
            "explanation": "Comparación entre `CEIL` y `FLOOR` sobre `replacement_cost`",
            "code": "SELECT film_id, replacement_cost,\n       CEIL(replacement_cost) AS techo,\n       FLOOR(replacement_cost) AS piso\nFROM film\nORDER BY film_id ASC\nLIMIT 3;",
            "expectedOutput": "film_id,replacement_cost,techo,piso\n1,20.99,21,20\n2,12.99,13,12\n3,18.99,19,18"
          }
        ],
        "exercises": [
          {
            "id": "sql-u3-l2-ex1",
            "title": "Redondeo, techo y piso en horas",
            "prompt": "Para las 3 primeras películas (`film_id <= 3`), calcula su duración en horas (`length::numeric / 60`) mostrando `film_id`, `length`, `ROUND(length::numeric / 60) AS redondeado`, `CEIL(length::numeric / 60) AS techo` y `FLOOR(length::numeric / 60) AS piso`, ordenado por `film_id ASC`.",
            "hint": "Completa los espacios en orden con `ROUND`, `CEIL` y `FLOOR`.",
            "initialCode": "SELECT film_id, length,\n       ____(length::numeric / 60) AS redondeado,\n       ____(length::numeric / 60) AS techo,\n       ____(length::numeric / 60) AS piso\nFROM film\nWHERE film_id <= 3\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,length,redondeado,techo,piso\n1,86,1,2,1\n2,48,1,1,0\n3,50,1,1,0",
            "referenceSolution": "SELECT film_id, length,\n       ROUND(length::numeric / 60) AS redondeado,\n       CEIL(length::numeric / 60) AS techo,\n       FLOOR(length::numeric / 60) AS piso\nFROM film\nWHERE film_id <= 3\nORDER BY film_id ASC;",
            "mustContain": [
              "ROUND(",
              "CEIL(",
              "FLOOR(",
              "::numeric"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l2-ex2",
            "title": "Tarifa diaria por película",
            "prompt": "Muestra `film_id`, `rental_rate`, `rental_duration` y `tarifa_diaria` (`ROUND(rental_rate / rental_duration::numeric, 2)`) de las 4 primeras películas ordenadas por `film_id ASC`.",
            "hint": "Escribe `ROUND(rental_rate / rental_duration::numeric, 2)`.",
            "initialCode": "SELECT film_id, rental_rate, rental_duration,\n       ____ AS tarifa_diaria\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,rental_rate,rental_duration,tarifa_diaria\n1,0.99,6,0.17\n2,4.99,3,1.66\n3,2.99,7,0.43\n4,2.99,5,0.60",
            "referenceSolution": "SELECT film_id, rental_rate, rental_duration,\n       ROUND(rental_rate / rental_duration::numeric, 2) AS tarifa_diaria\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "mustContain": [
              "ROUND(",
              "rental_rate",
              "rental_duration",
              "AS tarifa_diaria"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l2-ex3",
            "title": "Corregir truncamiento de división entera",
            "prompt": "La consulta devuelve `1.00`, `0.00`, `0.00`, `1.00` en `horas` porque `length / 60` se ejecuta como división entera antes de `ROUND`. Corrige el cálculo para obtener las horas reales a 2 decimales.",
            "hint": "Convierte `length` con `CAST(length AS numeric)` o `length::numeric` antes de dividir por `60`.",
            "initialCode": "-- Corrige la división entera para conservar los decimales reales\nSELECT film_id, length,\n       ROUND(length / 60, 2) AS horas\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,length,horas\n1,86,1.43\n2,48,0.80\n3,50,0.83\n4,117,1.95",
            "referenceSolution": "SELECT film_id, length,\n       ROUND(length::numeric / 60, 2) AS horas\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "mustContain": [
              "ROUND(",
              "60",
              "AS horas"
            ],
            "mustNotContain": [
              "ROUND(length / 60"
            ]
          },
          {
            "id": "sql-u3-l2-ex4",
            "title": "Margen y punto de equilibrio con `FLOOR`",
            "prompt": "Calcula para las 4 primeras películas ordenadas por `film_id ASC`: `film_id`, `replacement_cost - rental_rate AS margen` y `FLOOR(replacement_cost / rental_rate) AS alquileres_reposicion` (cuántos alquileres completos caben en el costo de reposición).",
            "hint": "Ambas columnas ya son `numeric`, así que puedes restar y dividir directamente dentro de `FLOOR(...)`.",
            "initialCode": "SELECT film_id,\n       ____ AS margen,\n       ____ AS alquileres_reposicion\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,margen,alquileres_reposicion\n1,20.00,21\n2,8.00,2\n3,16.00,6\n4,24.00,9",
            "referenceSolution": "SELECT film_id,\n       replacement_cost - rental_rate AS margen,\n       FLOOR(replacement_cost / rental_rate) AS alquileres_reposicion\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
            "mustContain": [
              "replacement_cost - rental_rate",
              "FLOOR(replacement_cost / rental_rate)",
              "AS margen",
              "AS alquileres_reposicion"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Funciones de texto en PostgreSQL",
      "previousTitle": "Transformar texto con funciones",
      "previousTitles": [
        "Transformar texto con funciones",
        "Funciones de Cadena"
      ],
      "xpReward": 30,
      "content": {
        "context": "Normalizar, medir, recortar y ensamblar cadenas mediante `UPPER`, `LOWER`, `LENGTH`, `CONCAT` / `||`, `TRIM` y `SUBSTRING`. En Pagila, `language.name` es de tipo `character(20)` (relleno fijo con espacios al final) y los correos de clientes están en mayúsculas mixtas: estas funciones permiten limpiarlos al instante para exportación.",
        "theory": "Las funciones de cadena transforman la proyección sin alterar los datos guardados:\n- `UPPER(txt)` y `LOWER(txt)` convierten a mayúsculas o minúsculas.\n- `LENGTH(txt)` devuelve la cantidad de caracteres de la cadena.\n- `TRIM(txt)` elimina espacios en blanco al inicio y al final (indispensable para columnas `char(N)` como `language.name`, que mide 20 caracteres con espacios sobrantes).\n- `SUBSTRING(txt FROM inicio FOR largo)` (o `SUBSTRING(txt, inicio, largo)`) extrae una subcadena empezando en la posición `1`.\n- Concatenación: `a || ' ' || b` (si alguno es `NULL`, todo el resultado es `NULL`) frente a `CONCAT(a, ' ', b)` (trata `NULL` como cadena vacía).",
        "comparison": "Usar `a || b` cuando `b` puede ser `NULL`: anula toda la cadena; `CONCAT(a, b)` evita ese colapso.\nMedir `LENGTH(name)` directamente en `language` devuelve `20` para todos los idiomas debido al tipo `character(20)`. Aplicar `TRIM(name)` antes recupera la longitud real (`7` para `English`).\nContar posiciones en `SUBSTRING` desde `0`: en SQL las cadenas están indexadas desde `1`.",
        "instructions": "Selecciona `customer_id` y `email` convertido a minúsculas con el alias `correo` para los primeros 3 clientes de `customer`, ordenados por `customer_id ASC`.",
        "initialCode": "SELECT customer_id, ____ AS correo\nFROM customer\nORDER BY customer_id ASC\nLIMIT 3;",
        "expectedOutput": "customer_id,correo\n1,mary.smith@sakilacustomer.org\n2,patricia.johnson@sakilacustomer.org\n3,linda.williams@sakilacustomer.org",
        "examples": [
          {
            "id": "sql-u3-l3-ejemplo-1",
            "title": "Concatenación y longitud de apellidos en `actor`",
            "explanation": "Concatenación y longitud de apellidos en `actor`",
            "code": "SELECT actor_id,\n       first_name || ' ' || last_name AS nombre_completo,\n       LENGTH(last_name) AS largo_apellido\nFROM actor\nORDER BY actor_id ASC\nLIMIT 3;",
            "expectedOutput": "actor_id,nombre_completo,largo_apellido\n1,PENELOPE GUINESS,7\n2,NICK WAHLBERG,8\n3,ED CHASE,5"
          },
          {
            "id": "sql-u3-l3-ejemplo-2",
            "title": "Limpieza de `character(20)` con `TRIM` y códigos con `SUBSTRING`",
            "explanation": "Limpieza de `character(20)` con `TRIM` y códigos con `SUBSTRING`",
            "code": "SELECT language_id,\n       TRIM(name) AS idioma,\n       UPPER(SUBSTRING(TRIM(name), 1, 3)) AS codigo\nFROM language\nORDER BY language_id ASC\nLIMIT 4;",
            "expectedOutput": "language_id,idioma,codigo\n1,English,ENG\n2,Italian,ITA\n3,Japanese,JAP\n4,Mandarin,MAN"
          }
        ],
        "exercises": [
          {
            "id": "sql-u3-l3-ex1",
            "title": "Normalizar correos electrónicos",
            "prompt": "Selecciona `customer_id` y `email` convertido a minúsculas con el alias `correo` para los primeros 3 clientes de `customer`, ordenados por `customer_id ASC`.",
            "hint": "Usa `LOWER(email) AS correo`.",
            "initialCode": "SELECT customer_id, ____ AS correo\nFROM customer\nORDER BY customer_id ASC\nLIMIT 3;",
            "expectedOutput": "customer_id,correo\n1,mary.smith@sakilacustomer.org\n2,patricia.johnson@sakilacustomer.org\n3,linda.williams@sakilacustomer.org",
            "referenceSolution": "SELECT customer_id, LOWER(email) AS correo\nFROM customer\nORDER BY customer_id ASC\nLIMIT 3;",
            "mustContain": [
              "LOWER(email)",
              "AS correo",
              "FROM customer"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l3-ex2",
            "title": "Nombre completo con `CONCAT` y `LENGTH`",
            "prompt": "Para los 4 primeros actores de `actor` ordenados por `actor_id ASC`, proyecta `actor_id`, `CONCAT(first_name, ' ', last_name) AS nombre_completo` y la longitud en caracteres de ese nombre completo con alias `largo`.",
            "hint": "Calcula `LENGTH(CONCAT(first_name, ' ', last_name))`.",
            "initialCode": "SELECT actor_id,\n       CONCAT(first_name, ' ', last_name) AS nombre_completo,\n       ____ AS largo\nFROM actor\nORDER BY actor_id ASC\nLIMIT 4;",
            "expectedOutput": "actor_id,nombre_completo,largo\n1,PENELOPE GUINESS,16\n2,NICK WAHLBERG,13\n3,ED CHASE,8\n4,JENNIFER DAVIS,14",
            "referenceSolution": "SELECT actor_id,\n       CONCAT(first_name, ' ', last_name) AS nombre_completo,\n       LENGTH(CONCAT(first_name, ' ', last_name)) AS largo\nFROM actor\nORDER BY actor_id ASC\nLIMIT 4;",
            "mustContain": [
              "CONCAT(",
              "LENGTH(",
              "AS largo"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l3-ex3",
            "title": "Eliminar espacios fantasma de `character(20)`",
            "prompt": "La consulta actual muestra `20` en `caracteres` para todos los idiomas de `language` porque `name` es `character(20)`. Aplica `TRIM(name)` tanto en `idioma` como dentro de `LENGTH(...)` para obtener los valores limpios de las 6 filas, ordenadas por `language_id ASC`.",
            "hint": "Reemplaza `name` por `TRIM(name)` en ambas expresiones.",
            "initialCode": "-- Limpia los espacios de character(20) en idioma y caracteres\nSELECT language_id, name AS idioma, LENGTH(name) AS caracteres\nFROM language\nORDER BY language_id ASC;",
            "expectedOutput": "language_id,idioma,caracteres\n1,English,7\n2,Italian,7\n3,Japanese,8\n4,Mandarin,8\n5,French,6\n6,German,6",
            "referenceSolution": "SELECT language_id, TRIM(name) AS idioma, LENGTH(TRIM(name)) AS caracteres\nFROM language\nORDER BY language_id ASC;",
            "mustContain": [
              "TRIM(name) AS idioma",
              "LENGTH(TRIM(name)) AS caracteres"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l3-ex4",
            "title": "Generar códigos de categoría con `SUBSTRING`",
            "prompt": "Genera un identificador legible `codigo` para las primeras 5 categorías de `category` (ordenadas por `category_id ASC`) uniendo las 3 primeras letras de `name` en mayúsculas, un guion `'-'` y `category_id` (por ejemplo, `ACT-1`).",
            "hint": "Usa `UPPER(SUBSTRING(name, 1, 3)) || '-' || category_id`.",
            "initialCode": "SELECT category_id,\n       ____ || '-' || category_id AS codigo\nFROM category\nORDER BY category_id ASC\nLIMIT 5;",
            "expectedOutput": "category_id,codigo\n1,ACT-1\n2,ANI-2\n3,CHI-3\n4,CLA-4\n5,COM-5",
            "referenceSolution": "SELECT category_id,\n       UPPER(SUBSTRING(name, 1, 3)) || '-' || category_id AS codigo\nFROM category\nORDER BY category_id ASC\nLIMIT 5;",
            "mustContain": [
              "UPPER(",
              "SUBSTRING(",
              "AS codigo",
              "FROM category"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Fechas, marcas temporales e intervalos",
      "previousTitles": [],
      "xpReward": 35,
      "content": {
        "context": "Extraer componentes temporales (`EXTRACT`), agrupar por periodo (`DATE_TRUNC`), fijar zona horaria con `AT TIME ZONE 'UTC'` y calcular diferencias entre marcas temporales en `rental` y `payment`. En reportes mensuales de cobros o control de retrasos, las diferencias de huso horario o el uso de `BETWEEN` con fechas sin hora causan errores críticos de cierre.",
        "theory": "En Pagila, columnas como `rental.rental_date`, `rental.return_date` y `payment.payment_date` son de tipo `timestamp with time zone` (`timestamptz`). Para que `EXTRACT` y `DATE_TRUNC` produzcan siempre el mismo resultado sin importar la configuración local de `TimeZone` del servidor, convierte primero a UTC con `columna AT TIME ZONE 'UTC'`:\n- `EXTRACT(YEAR FROM payment_date AT TIME ZONE 'UTC')::int` y `EXTRACT(MONTH FROM ...)::int` extraen año y mes en UTC.\n- `DATE_TRUNC('month', rental_date AT TIME ZONE 'UTC')::date` trunca la marca temporal al primer día del mes (`2022-05-01`).\n\nAl restar dos marcas temporales (`return_date - rental_date`), PostgreSQL devuelve un valor de tipo `interval` (por ejemplo, `1 day 23:11:00`), totalmente independiente del huso horario. Con `EXTRACT(DAY FROM (return_date - rental_date))::int` obtienes los días completos transcurridos.",
        "comparison": "Filtrar un mes con `payment_date BETWEEN '2022-02-01' AND '2022-02-28'`: `'2022-02-28'` equivale a `00:00:00`, dejando fuera todo el último día de febrero. Usa rangos semiabiertos: `payment_date >= TIMESTAMPTZ '2022-02-01 00:00:00+00' AND payment_date < TIMESTAMPTZ '2022-03-01 00:00:00+00'`.\nExtraer año/mes de `timestamptz` sin `AT TIME ZONE 'UTC'`: un pago a las `23:30+00` del día 31 cambia de mes si la sesión cambia de zona horaria.",
        "instructions": "Para los alquileres con `rental_id <= 3` ordenados por `rental_id ASC`, muestra `rental_id`, el año como `anio` y el mes como `mes` en UTC (`::int`).",
        "initialCode": "SELECT rental_id,\n       EXTRACT(____ FROM rental_date AT TIME ZONE 'UTC')::int AS anio,\n       EXTRACT(____ FROM rental_date AT TIME ZONE 'UTC')::int AS mes\nFROM rental\nWHERE rental_id <= 3\nORDER BY rental_id ASC;",
        "expectedOutput": "rental_id,anio,mes\n1,2022,5\n2,2022,5\n3,2022,5",
        "examples": [
          {
            "id": "sql-u3-l4-ejemplo-1",
            "title": "Extracción de año y mes UTC en `payment`",
            "explanation": "Extracción de año y mes UTC en `payment`",
            "code": "SELECT payment_id,\n       EXTRACT(YEAR FROM payment_date AT TIME ZONE 'UTC')::int AS anio,\n       EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes\nFROM payment\nWHERE payment_id IN (16050, 16051, 16053)\nORDER BY payment_id ASC;",
            "expectedOutput": "payment_id,anio,mes\n16050,2022,6\n16051,2022,1\n16053,2022,3"
          },
          {
            "id": "sql-u3-l4-ejemplo-2",
            "title": "Truncado mensual y cálculo de días transcurridos en `rental`",
            "explanation": "Truncado mensual y cálculo de días transcurridos en `rental`",
            "code": "SELECT rental_id,\n       DATE_TRUNC('month', rental_date AT TIME ZONE 'UTC')::date AS mes_inicio,\n       EXTRACT(DAY FROM (return_date - rental_date))::int AS dias_uso\nFROM rental\nWHERE rental_id <= 3\nORDER BY rental_id ASC;",
            "expectedOutput": "rental_id,mes_inicio,dias_uso\n1,2022-05-01,1\n2,2022-05-01,3\n3,2022-05-01,7"
          }
        ],
        "exercises": [
          {
            "id": "sql-u3-l4-ex1",
            "title": "Año y mes de los primeros alquileres",
            "prompt": "Para los alquileres con `rental_id <= 3` ordenados por `rental_id ASC`, muestra `rental_id`, el año como `anio` y el mes como `mes` en UTC (`::int`).",
            "hint": "Usa `YEAR` en el primer `EXTRACT` y `MONTH` en el segundo.",
            "initialCode": "SELECT rental_id,\n       EXTRACT(____ FROM rental_date AT TIME ZONE 'UTC')::int AS anio,\n       EXTRACT(____ FROM rental_date AT TIME ZONE 'UTC')::int AS mes\nFROM rental\nWHERE rental_id <= 3\nORDER BY rental_id ASC;",
            "expectedOutput": "rental_id,anio,mes\n1,2022,5\n2,2022,5\n3,2022,5",
            "referenceSolution": "SELECT rental_id,\n       EXTRACT(YEAR FROM rental_date AT TIME ZONE 'UTC')::int AS anio,\n       EXTRACT(MONTH FROM rental_date AT TIME ZONE 'UTC')::int AS mes\nFROM rental\nWHERE rental_id <= 3\nORDER BY rental_id ASC;",
            "mustContain": [
              "EXTRACT(YEAR",
              "EXTRACT(MONTH",
              "AT TIME ZONE 'UTC'"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l4-ex2",
            "title": "Inicio de mes de pagos con `DATE_TRUNC`",
            "prompt": "Selecciona `payment_id` y la fecha de inicio de mes en UTC (`DATE_TRUNC('month', payment_date AT TIME ZONE 'UTC')::date`) bajo el alias `mes_inicio` para los pagos con `payment_id BETWEEN 16050 AND 16053`, ordenados por `payment_id ASC`.",
            "hint": "El primer argumento de `DATE_TRUNC` es `'month'`.",
            "initialCode": "SELECT payment_id,\n       DATE_TRUNC(____, payment_date AT TIME ZONE 'UTC')::date AS mes_inicio\nFROM payment\nWHERE payment_id BETWEEN 16050 AND 16053\nORDER BY payment_id ASC;",
            "expectedOutput": "payment_id,mes_inicio\n16050,2022-06-01\n16051,2022-01-01\n16052,2022-06-01\n16053,2022-03-01",
            "referenceSolution": "SELECT payment_id,\n       DATE_TRUNC('month', payment_date AT TIME ZONE 'UTC')::date AS mes_inicio\nFROM payment\nWHERE payment_id BETWEEN 16050 AND 16053\nORDER BY payment_id ASC;",
            "mustContain": [
              "DATE_TRUNC('month'",
              "AT TIME ZONE 'UTC'",
              "::date AS mes_inicio"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l4-ex3",
            "title": "Días completos de préstamo con resta de marcas temporales",
            "prompt": "Calcula los días completos transcurridos (`EXTRACT(DAY FROM (return_date - rental_date))::int AS dias`) para los alquileres devueltos (`return_date IS NOT NULL`) con `rental_id <= 5`, ordenados por `rental_id ASC`.",
            "hint": "Resta la fecha de salida a la de devolución: `return_date - rental_date`.",
            "initialCode": "SELECT rental_id,\n       EXTRACT(DAY FROM (____))::int AS dias\nFROM rental\nWHERE return_date IS NOT NULL AND rental_id <= 5\nORDER BY rental_id ASC;",
            "expectedOutput": "rental_id,dias\n1,1\n2,3\n3,7\n4,9\n5,8",
            "referenceSolution": "SELECT rental_id,\n       EXTRACT(DAY FROM (return_date - rental_date))::int AS dias\nFROM rental\nWHERE return_date IS NOT NULL AND rental_id <= 5\nORDER BY rental_id ASC;",
            "mustContain": [
              "return_date - rental_date",
              "return_date IS NOT NULL",
              "AS dias"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l4-ex4",
            "title": "Filtro semiabierto de un mes completo",
            "prompt": "Selecciona `payment_id`, `amount` y `EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes` para los 4 primeros pagos realizados en **febrero de 2022 UTC** (`>= TIMESTAMPTZ '2022-02-01 00:00:00+00'` y `< TIMESTAMPTZ '2022-03-01 00:00:00+00'`), ordenados por `payment_id ASC`.",
            "hint": "El límite superior estricto es `TIMESTAMPTZ '2022-03-01 00:00:00+00'`.",
            "initialCode": "SELECT payment_id, amount,\n       EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes\nFROM payment\nWHERE payment_date >= TIMESTAMPTZ '2022-02-01 00:00:00+00'\n  AND payment_date < ____\nORDER BY payment_id ASC\nLIMIT 4;",
            "expectedOutput": "payment_id,amount,mes\n16056,1.99,2\n16075,4.99,2\n16077,0.99,2\n16078,4.99,2",
            "referenceSolution": "SELECT payment_id, amount,\n       EXTRACT(MONTH FROM payment_date AT TIME ZONE 'UTC')::int AS mes\nFROM payment\nWHERE payment_date >= TIMESTAMPTZ '2022-02-01 00:00:00+00'\n  AND payment_date < TIMESTAMPTZ '2022-03-01 00:00:00+00'\nORDER BY payment_id ASC\nLIMIT 4;",
            "mustContain": [
              "2022-03-01",
              "payment_date <",
              "LIMIT 4"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Arrays nativos (`special_features`: `ANY`, `@>`, `unnest`, `array_agg`) y `JSONB`",
      "previousTitles": [],
      "xpReward": 35,
      "content": {
        "context": "Consultar y transformar arreglos nativos (`text[]`) y documentos semiestructurados `JSONB` directamente en PostgreSQL. En Pagila, la columna real `film.special_features` almacena listas como `{\"Deleted Scenes\",\"Behind the Scenes\"}` en un arreglo `text[]`, lo que permite filtrar características adicionales, desanidar elementos para contarlos y empaquetar respuestas en `JSONB` para APIs modernas.",
        "theory": "PostgreSQL permite almacenar múltiples valores tipados en una sola celda mediante arreglos nativos (como `special_features text[]` en `film`):\n- `'Trailers' = ANY(special_features)`: devuelve `TRUE` si `'Trailers'` aparece en cualquier posición del arreglo.\n- `special_features @> ARRAY['Trailers', 'Deleted Scenes']`: operador de contención; es verdadero cuando el arreglo izquierdo contiene todos los elementos del arreglo derecho, sin importar el orden.\n- `cardinality(special_features)`: devuelve el total de elementos del arreglo como entero (a diferencia de `array_length(arr, 1)`, retorna `0` en arreglos vacíos en lugar de `NULL`).\n- `unnest(special_features)`: función generadora de conjuntos que expande cada elemento del arreglo en una fila independiente (ideal junto a `CROSS JOIN LATERAL unnest(...) AS extra`).\n- `array_agg(title ORDER BY film_id ASC)`: operación inversa; agrupa múltiples filas en un único arreglo ordenado.\n\nPara interoperar con formatos web, PostgreSQL ofrece el tipo binario `JSONB`:\n- `jsonb_build_object('clave', valor, ...)` construye un objeto JSONB, y `jsonb_agg(expr ORDER BY ...)` agrupa filas en un arreglo JSONB.\n- `->` extrae una clave conservando tipo `jsonb` (con comillas en textos), mientras `->>` extrae el valor como `text` plano.\n- `@>` verifica contención de pares clave-valor dentro de un documento `JSONB`.\n\n> Precisión de formato en `psql --csv`:\n> - Los arreglos con espacios o comillas internas se envuelven en comillas CSV y duplican comillas internas: `\"{Trailers,\"\"Deleted Scenes\"\"}\"`. Si un arreglo tiene un único elemento simple sin espacios (como `{Trailers}`), `psql --csv` lo imprime sin comillas externas.\n> - Los valores `JSONB` en PostgreSQL insertan exactamente un espacio después de `:` y `,` y ordenan internamente las claves por longitud ascendente y luego alfabéticamente; en CSV se ven como `\"{\"\"titulo\"\": \"\"ACADEMY DINOSAUR\"\"}\"`.",
        "comparison": "Escribir `special_features = 'Trailers'` o `'Trailers' IN (special_features)`: falla por incompatibilidad entre `text` y `text[]`; debes usar `'Trailers' = ANY(special_features)`.\nConfundir `->` con `->>`: `ficha->'titulo'` devuelve `\"ACADEMY DINOSAUR\"` (tipo `jsonb` con comillas), mientras `ficha->>'titulo'` devuelve `ACADEMY DINOSAUR` (`text`).\nUsar `array_agg(title)` sin `ORDER BY` interno: el orden de los elementos dentro del arreglo resultante queda indeterminado.",
        "instructions": "Selecciona `film_id`, `title` y `cardinality(special_features) AS extras` de `film` para las películas con `film_id <= 15` que incluyan `'Commentaries'` en `special_features`, ordenadas por `film_id ASC`.",
        "initialCode": "SELECT film_id, title,\n       cardinality(special_features) AS extras\nFROM film\nWHERE ____ = ANY(special_features)\n  AND film_id <= 15\nORDER BY film_id ASC;",
        "expectedOutput": "film_id,title,extras\n4,AFFAIR PREJUDICE,2\n11,ALAMO VIDEOTAPE,2\n12,ALASKA PHANTOM,2\n15,ALIEN CENTER,3",
        "examples": [
          {
            "id": "sql-u3-l5-ejemplo-1",
            "title": "Filtrar `special_features` con `= ANY`, `@>` y `cardinality`",
            "explanation": "Filtrar `special_features` con `= ANY`, `@>` y `cardinality`",
            "code": "SELECT film_id, title, special_features,\n       cardinality(special_features) AS total_extras\nFROM film\nWHERE 'Trailers' = ANY(special_features)\n  AND special_features @> ARRAY['Deleted Scenes']\nORDER BY film_id ASC\nLIMIT 4;",
            "expectedOutput": "film_id,title,special_features,total_extras\n2,ACE GOLDFINGER,\"{Trailers,\"\"Deleted Scenes\"\"}\",2\n3,ADAPTATION HOLES,\"{Trailers,\"\"Deleted Scenes\"\"}\",2\n7,AIRPLANE SIERRA,\"{Trailers,\"\"Deleted Scenes\"\"}\",2\n9,ALABAMA DEVIL,\"{Trailers,\"\"Deleted Scenes\"\"}\",2"
          },
          {
            "id": "sql-u3-l5-ejemplo-2",
            "title": "Construir un objeto `JSONB` y extraer un campo de texto con `->>`",
            "explanation": "Construir un objeto `JSONB` y extraer un campo de texto con `->>`",
            "code": "SELECT film_id,\n       jsonb_build_object('titulo', title) AS ficha_json,\n       jsonb_build_object('titulo', title)->>'titulo' AS titulo_extraido\nFROM film\nWHERE film_id <= 3\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,ficha_json,titulo_extraido\n1,\"{\"\"titulo\"\": \"\"ACADEMY DINOSAUR\"\"}\",ACADEMY DINOSAUR\n2,\"{\"\"titulo\"\": \"\"ACE GOLDFINGER\"\"}\",ACE GOLDFINGER\n3,\"{\"\"titulo\"\": \"\"ADAPTATION HOLES\"\"}\",ADAPTATION HOLES"
          }
        ],
        "exercises": [
          {
            "id": "sql-u3-l5-ex1",
            "title": "Membresía en `special_features` con `= ANY`",
            "prompt": "Selecciona `film_id`, `title` y `cardinality(special_features) AS extras` de `film` para las películas con `film_id <= 15` que incluyan `'Commentaries'` en `special_features`, ordenadas por `film_id ASC`.",
            "hint": "Escribe `'Commentaries'` a la izquierda de `= ANY(special_features)`.",
            "initialCode": "SELECT film_id, title,\n       cardinality(special_features) AS extras\nFROM film\nWHERE ____ = ANY(special_features)\n  AND film_id <= 15\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,title,extras\n4,AFFAIR PREJUDICE,2\n11,ALAMO VIDEOTAPE,2\n12,ALASKA PHANTOM,2\n15,ALIEN CENTER,3",
            "referenceSolution": "SELECT film_id, title,\n       cardinality(special_features) AS extras\nFROM film\nWHERE 'Commentaries' = ANY(special_features)\n  AND film_id <= 15\nORDER BY film_id ASC;",
            "mustContain": [
              "'Commentaries' = ANY(special_features)",
              "cardinality(special_features)",
              "film_id <= 15"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l5-ex2",
            "title": "Contención múltiple con `@>`",
            "prompt": "Lista `film_id`, `title` y `special_features` de `film` donde `film_id <= 20` y `special_features` contenga tanto `'Trailers'` como `'Behind the Scenes'` usando `@>` y `ARRAY[...]`, ordenado por `film_id ASC`.",
            "hint": "Completa el filtro con `ARRAY['Trailers', 'Behind the Scenes']`.",
            "initialCode": "SELECT film_id, title, special_features\nFROM film\nWHERE special_features @> ____\n  AND film_id <= 20\nORDER BY film_id ASC;",
            "expectedOutput": "film_id,title,special_features\n14,ALICE FANTASIA,\"{Trailers,\"\"Deleted Scenes\"\",\"\"Behind the Scenes\"\"}\"\n15,ALIEN CENTER,\"{Trailers,Commentaries,\"\"Behind the Scenes\"\"}\"\n17,ALONE TRIP,\"{Trailers,\"\"Behind the Scenes\"\"}\"\n18,ALTER VICTORY,\"{Trailers,\"\"Behind the Scenes\"\"}\"",
            "referenceSolution": "SELECT film_id, title, special_features\nFROM film\nWHERE special_features @> ARRAY['Trailers', 'Behind the Scenes']\n  AND film_id <= 20\nORDER BY film_id ASC;",
            "mustContain": [
              "special_features @>"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l5-ex3",
            "title": "Expandir características con `unnest` para contarlas",
            "prompt": "Expande `special_features` en filas individuales usando `CROSS JOIN LATERAL unnest(special_features) AS extra` sobre `film` y cuenta cuántas películas incluyen cada característica (`COUNT(*) AS peliculas`). Ordena por `peliculas DESC, extra ASC`.",
            "hint": "Reemplaza el hueco por `unnest(special_features)`.",
            "initialCode": "SELECT extra, COUNT(*) AS peliculas\nFROM film\nCROSS JOIN LATERAL ____ AS extra\nGROUP BY extra\nORDER BY peliculas DESC, extra ASC;",
            "expectedOutput": "extra,peliculas\nCommentaries,539\nBehind the Scenes,538\nTrailers,535\nDeleted Scenes,503",
            "referenceSolution": "SELECT extra, COUNT(*) AS peliculas\nFROM film\nCROSS JOIN LATERAL unnest(special_features) AS extra\nGROUP BY extra\nORDER BY peliculas DESC, extra ASC;",
            "mustContain": [
              "unnest(special_features)",
              "GROUP BY extra",
              "ORDER BY peliculas DESC"
            ],
            "mustNotContain": []
          },
          {
            "id": "sql-u3-l5-ex4",
            "title": "Empaquetar títulos con `array_agg` y resumen en `JSONB`",
            "prompt": "Para las películas con `film_id <= 10`, agrupa por `rating` (ordenado por `rating ASC`) y muestra `rating`, `array_agg(title ORDER BY film_id ASC) AS titulos` y `jsonb_build_object('rating', rating::text, 'peliculas', COUNT(*)) AS resumen`.",
            "hint": "Usa `array_agg(title ORDER BY film_id ASC)` y `jsonb_build_object('rating', rating::text, 'peliculas', COUNT(*))`.",
            "initialCode": "SELECT rating,\n       ____ AS titulos,\n       ____ AS resumen\nFROM film\nWHERE film_id <= 10\nGROUP BY rating\nORDER BY rating ASC;",
            "expectedOutput": "rating,titulos,resumen\nG,\"{\"\"ACE GOLDFINGER\"\",\"\"AFFAIR PREJUDICE\"\",\"\"AFRICAN EGG\"\"}\",\"{\"\"rating\"\": \"\"G\"\", \"\"peliculas\"\": 3}\"\nNC-17,\"{\"\"ADAPTATION HOLES\"\",\"\"ALADDIN CALENDAR\"\"}\",\"{\"\"rating\"\": \"\"NC-17\"\", \"\"peliculas\"\": 2}\"\nPG,\"{\"\"ACADEMY DINOSAUR\"\",\"\"AGENT TRUMAN\"\"}\",\"{\"\"rating\"\": \"\"PG\"\", \"\"peliculas\"\": 2}\"\nPG-13,\"{\"\"AIRPLANE SIERRA\"\",\"\"ALABAMA DEVIL\"\"}\",\"{\"\"rating\"\": \"\"PG-13\"\", \"\"peliculas\"\": 2}\"\nR,\"{\"\"AIRPORT POLLOCK\"\"}\",\"{\"\"rating\"\": \"\"R\"\", \"\"peliculas\"\": 1}\"",
            "referenceSolution": "SELECT rating,\n       array_agg(title ORDER BY film_id ASC) AS titulos,\n       jsonb_build_object('rating', rating::text, 'peliculas', COUNT(*)) AS resumen\nFROM film\nWHERE film_id <= 10\nGROUP BY rating\nORDER BY rating::text ASC;",
            "mustContain": [
              "array_agg(title ORDER BY film_id ASC)",
              "jsonb_build_object('rating', rating::text, 'peliculas', COUNT(*))",
              "AS resumen"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Transformación de datos y expresiones",
    "description": "Evalúa conceptos y práctica ejecutable de Transformación de datos y expresiones. Aprobarlo otorga XP y desbloquea la unidad siguiente.",
    "xpReward": 60,
    "passingScore": 70,
    "theoryQuestions": [
      {
        "id": "sql-u3-q1",
        "prompt": "En una expresión `CASE WHEN x >= 10 THEN 'A' WHEN x >= 50 THEN 'B' ELSE 'C' END`, ¿qué devuelve si `x = 80`?",
        "options": [
          "`'B'`",
          "`'A'`, porque `CASE` devuelve el resultado de la primera rama verdadera.",
          "`'C'`",
          "Error por condiciones solapadas."
        ],
        "correctIndex": 1,
        "explanation": "`CASE` se evalúa secuencialmente de arriba hacia abajo; al cumplirse `80 >= 10`, retorna `'A'` sin revisar la segunda rama."
      },
      {
        "id": "sql-u3-q2",
        "prompt": "¿Qué valor devuelve `SELECT 86 / 60 AS horas;` en PostgreSQL?",
        "options": [
          "`1.433333`",
          "`1.43`",
          "`2`",
          "`1`, porque dividir dos enteros trunca la parte decimal."
        ],
        "correctIndex": 3,
        "explanation": "Cuando ambos operandos son enteros, `/` realiza división entera. Se requiere `86::numeric / 60` o `CAST(86 AS numeric) / 60` para obtener decimales."
      },
      {
        "id": "sql-u3-q3",
        "prompt": "En Pagila, `language.name` es `character(20)`. Si ejecutas `SELECT LENGTH(name) FROM language WHERE language_id = 1;` (valor `'English'`), ¿qué devuelve?",
        "options": [
          "`20`, debido al relleno fijo con espacios hasta 20 caracteres; se necesita `TRIM(name)` para obtener `7`.",
          "`7`",
          "`0`",
          "`NULL`"
        ],
        "correctIndex": 0,
        "explanation": "El tipo `character(N)` rellena la cadena con espacios hasta longitud `N`; `LENGTH(TRIM(name))` sí devuelve `7`."
      },
      {
        "id": "sql-u3-q4",
        "prompt": "¿Cuál es la diferencia práctica entre `address || address2` y `CONCAT(address, address2)` cuando `address2` es `NULL`?",
        "options": [
          "No hay ninguna diferencia.",
          "`CONCAT` convierte la fila entera en `NULL`.",
          "`address || address2` devuelve `NULL`, mientras que `CONCAT` ignora los argumentos nulos y conserva `address`.",
          "`||` solo funciona con números."
        ],
        "correctIndex": 2,
        "explanation": "En SQL estándar el operador `||` propaga `NULL`, mientras `CONCAT()` trata cualquier argumento `NULL` como cadena vacía."
      },
      {
        "id": "sql-u3-q5",
        "prompt": "¿Por qué conviene filtrar un mes completo con `payment_date >= '2022-05-01' AND payment_date < '2022-06-01'` en lugar de `BETWEEN '2022-05-01' AND '2022-05-31'`?",
        "options": [
          "Porque `BETWEEN` no funciona con `timestamptz`.",
          "Porque `'2022-05-31'` representa las `00:00:00`, dejando fuera todos los pagos del día 31 después de medianoche.",
          "Porque `<` es más lento que `BETWEEN`.",
          "Porque `BETWEEN` excluye el día `2022-05-01`."
        ],
        "correctIndex": 1,
        "explanation": "Al convertir una fecha literal sin hora a marca temporal se asume medianoche (`00:00:00`); el límite semiabierto `< '2022-06-01'` incluye todo el 31 de mayo hasta el último microsegundo."
      },
      {
        "id": "sql-u3-q6",
        "prompt": "En PostgreSQL, ¿qué combinación comprueba si el arreglo `special_features` contiene `'Trailers'` y extrae una clave `JSONB` como `text` sin comillas?",
        "options": [
          "`'Trailers' = ANY(special_features)` y el operador `->>`.",
          "`special_features = 'Trailers'` y el operador `->`.",
          "`'Trailers' IN (special_features)` y el operador `@>`.",
          "`unnest(special_features) = NULL` y el operador `||`."
        ],
        "correctIndex": 0,
        "explanation": "Para buscar un escalar dentro de un arreglo se usa `'valor' = ANY(arreglo)` (o `@> ARRAY['valor']`), y `->>` extrae un campo `JSONB` como texto plano en lugar de `jsonb`."
      }
    ],
    "practicalTasks": [
      {
        "id": "sql-u3-p1",
        "title": "Ficha comercial calculada de películas",
        "prompt": "Para las 4 primeras películas de `film` (ordenadas por `film_id ASC`), proyecta: `film_id`, `UPPER(title) AS titulo`, `ROUND(rental_rate / rental_duration::numeric, 2) AS tarifa_diaria`, y una columna `gama` con `CASE`: `'Alta'` si `rental_rate >= 4.99` y `'Regular'` en caso contrario.",
        "hint": "Usa `ROUND(rental_rate / rental_duration::numeric, 2)` y `CASE WHEN rental_rate >= 4.99 THEN 'Alta' ELSE 'Regular' END`.",
        "initialCode": "SELECT film_id,\n       UPPER(title) AS titulo,\n       ____ AS tarifa_diaria,\n       ____ AS gama\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
        "expectedOutput": "film_id,titulo,tarifa_diaria,gama\n1,ACADEMY DINOSAUR,0.17,Regular\n2,ACE GOLDFINGER,1.66,Alta\n3,ADAPTATION HOLES,0.43,Regular\n4,AFFAIR PREJUDICE,0.60,Regular",
        "referenceSolution": "SELECT film_id,\n       UPPER(title) AS titulo,\n       ROUND(rental_rate / rental_duration::numeric, 2) AS tarifa_diaria,\n       CASE WHEN rental_rate >= 4.99 THEN 'Alta' ELSE 'Regular' END AS gama\nFROM film\nORDER BY film_id ASC\nLIMIT 4;",
        "mustContain": [
          "UPPER(title)",
          "ROUND(",
          "::numeric",
          "CASE",
          "AS gama"
        ],
        "mustNotContain": []
      },
      {
        "id": "sql-u3-p2",
        "title": "Duración y mes de inicio de alquileres devueltos",
        "prompt": "Para los alquileres con `rental_id BETWEEN 1 AND 4` que tengan `return_date IS NOT NULL`, muestra `rental_id`, `DATE_TRUNC('month', rental_date AT TIME ZONE 'UTC')::date AS mes_inicio` y `EXTRACT(DAY FROM (return_date - rental_date))::int AS dias`, ordenados por `rental_id ASC`.",
        "hint": "Usa `DATE_TRUNC('month', rental_date AT TIME ZONE 'UTC')::date` y `EXTRACT(DAY FROM (return_date - rental_date))::int`.",
        "initialCode": "SELECT rental_id,\n       ____ AS mes_inicio,\n       ____ AS dias\nFROM rental\nWHERE return_date IS NOT NULL AND rental_id BETWEEN 1 AND 4\nORDER BY rental_id ASC;",
        "expectedOutput": "rental_id,mes_inicio,dias\n1,2022-05-01,1\n2,2022-05-01,3\n3,2022-05-01,7\n4,2022-05-01,9",
        "referenceSolution": "SELECT rental_id,\n       DATE_TRUNC('month', rental_date AT TIME ZONE 'UTC')::date AS mes_inicio,\n       EXTRACT(DAY FROM (return_date - rental_date))::int AS dias\nFROM rental\nWHERE return_date IS NOT NULL AND rental_id BETWEEN 1 AND 4\nORDER BY rental_id ASC;",
        "mustContain": [
          "DATE_TRUNC('month'",
          "AT TIME ZONE 'UTC'",
          "return_date - rental_date",
          "AS dias"
        ],
        "mustNotContain": []
      },
      {
        "id": "sql-u3-p3",
        "title": "Contención en `special_features` y ficha `JSONB` extraída",
        "prompt": "Filtra las películas de `film` con `film_id <= 25` cuyo arreglo `special_features` contenga `'Trailers'` y `'Commentaries'` (`@> ARRAY[...]`). Proyecta `film_id`, `jsonb_build_object('id', film_id, 'titulo', title) AS ficha` y `jsonb_build_object('id', film_id, 'titulo', title)->>'titulo' AS titulo`, ordenadas por `film_id ASC`.",
        "hint": "Usa `jsonb_build_object('id', film_id, 'titulo', title)->>'titulo'` en el `SELECT` y `ARRAY['Trailers', 'Commentaries']` tras `@>`.",
        "initialCode": "SELECT film_id,\n       jsonb_build_object('id', film_id, 'titulo', title) AS ficha,\n       ____ AS titulo\nFROM film\nWHERE special_features @> ____\n  AND film_id <= 25\nORDER BY film_id ASC;",
        "expectedOutput": "film_id,ficha,titulo\n15,\"{\"\"id\"\": 15, \"\"titulo\"\": \"\"ALIEN CENTER\"\"}\",ALIEN CENTER\n16,\"{\"\"id\"\": 16, \"\"titulo\"\": \"\"ALLEY EVOLUTION\"\"}\",ALLEY EVOLUTION",
        "referenceSolution": "SELECT film_id,\n       jsonb_build_object('id', film_id, 'titulo', title) AS ficha,\n       jsonb_build_object('id', film_id, 'titulo', title)->>'titulo' AS titulo\nFROM film\nWHERE special_features @> ARRAY['Trailers', 'Commentaries']\n  AND film_id <= 25\nORDER BY film_id ASC;",
        "mustContain": [
          "special_features @>"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
data.lessons.forEach((lesson, index) => { lesson.type = index === 0 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED; });
export const unit3: SectionSeed = data;
