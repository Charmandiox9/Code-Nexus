import { PrismaClient, LessonType } from '@prisma/client';
import { SeederFunction, LanguageSeed } from './types';
import { enrichSqlCurriculum } from './sql-curriculum';

export const getSqlSeed: SeederFunction = async () => {
  const seed: LanguageSeed = {
    slug: 'sql',
    name: 'SQL',
    version: '15',
    sections: [
      {
        concept: {
          slug: 'sql-basics',
          title: 'Fundamentos de consultas SQL',
          description: 'Lee datos, escoge columnas y filtra filas de una base de datos relacional.',
          orderIndex: 1,
        },
        lessons: [
          {
          title: 'Ejecutar una consulta sencilla',
          previousTitle: 'Introducción a las Bases de Datos',
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: 'SQL es un lenguaje para consultar y modificar datos en bases relacionales. Una consulta puede devolver un valor directo, sin leer una tabla.',
              instructions: 'Ejecuta `SELECT 1 AS result;` y observa el nombre de la columna y el valor que devuelve.',
              initialCode: 'SELECT 1 AS result;',
              expectedOutput: 'result\n1'
            }
          },
          {
          title: 'Leer datos de una tabla',
          previousTitle: 'Tu Primera Consulta',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'La cláusula `SELECT` indica qué columnas quieres ver y `FROM` indica de qué tabla vienen. `ORDER BY` organiza las filas; `LIMIT` limita cuántas devuelve la consulta.',
              instructions: 'Ejecuta la consulta para mostrar el nombre y apellido de los dos primeros actores, ordenados por `actor_id`.',
              initialCode: 'SELECT first_name, last_name FROM actor ORDER BY actor_id ASC LIMIT 2;',
              expectedOutput: 'first_name,last_name\nPENELOPE,GUINESS\nNICK,WAHLBERG'
            }
          },
          {
          title: 'Escoger columnas específicas',
          previousTitle: 'Seleccionando Columnas Específicas',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Especificar columnas hace que la consulta devuelva solo los datos que necesitas. En este ejercicio usarás `SELECT`, `FROM`, `ORDER BY` y `LIMIT`.',
              instructions: 'Completa la consulta para mostrar `title` y `release_year` de `film`, ordenados por `film_id` ascendente, con un máximo de dos filas.',
              initialCode: '-- Sustituye la consulta para devolver title y release_year de film, ordenados por title.\nSELECT title FROM film ORDER BY title ASC LIMIT 2;\n',
              expectedOutput: 'title,release_year\nACADEMY DINOSAUR,2006\nACE GOLDFINGER,2006'
            }
          },
          {
          title: 'Filtrar filas con WHERE',
          previousTitle: 'Filtrando con WHERE',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: '`WHERE` conserva solo las filas que cumplen una condición. En este caso, la condición compara el identificador del actor con un número.',
              instructions: 'Completa la condición para mostrar el `first_name` del actor cuyo `actor_id` es 5.',
              initialCode: '-- Añade un filtro WHERE para seleccionar el actor indicado.\nSELECT first_name FROM actor ORDER BY actor_id ASC LIMIT 2;\n',
              expectedOutput: 'first_name\nJOHNNY'
            }
          },
          {
            title: 'Combinar selección y filtro',
            previousTitle: 'Misión: Obtener Información de un Actor',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'Puedes seleccionar más de una columna y filtrar las filas en la misma consulta.',
              instructions: 'Completa la consulta para mostrar `first_name` y `last_name` del actor cuyo `actor_id` es 10.',
              initialCode: '-- TODO: Encuentra el first_name y last_name del actor cuyo actor_id es 10\nSELECT first_name, last_name FROM actor WHERE actor_id = 1;\n',
              expectedOutput: 'first_name,last_name\nCHRISTIAN,GABLE'
            }
          },
          {
            title: 'Filtrar filas con una condición',
            previousTitle: 'Prueba de Conocimiento: Conceptos Básicos de SQL',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 15,
            content: {
              theory: '`WHERE` evalúa una condición para decidir qué filas incluir en el resultado. La condición se aplica antes de ordenar o limitar las filas.',
              instructions: 'Completa la consulta para mostrar el nombre del actor con `actor_id` igual a 2.',
              initialCode: '-- Corrige el filtro para seleccionar el actor con actor_id = 2.\nSELECT first_name FROM actor WHERE actor_id = 1;\n',
              expectedOutput: 'first_name\nNICK'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'sorting-pagination',
          title: 'Orden y paginación',
          description: 'Define un orden estable, elimina duplicados y limita resultados con LIMIT y OFFSET.',
          orderIndex: 2,
        },
        lessons: [
          {
            title: 'Ordenar filas y paginar resultados',
            previousTitle: 'Orden de Operaciones',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: '`ORDER BY` define un orden explícito para las filas y `LIMIT` controla cuántos resultados se muestran. Sin `ORDER BY`, el orden no está garantizado.',
              instructions: 'Ordena los actores por `actor_id` ascendente y muestra los dos primeros identificadores.',
              initialCode: 'SELECT actor_id FROM actor ORDER BY actor_id ASC LIMIT 2;',
              expectedOutput: 'actor_id\n1\n2'
            }
          },
          {
            title: 'Ordenar filas con ORDER BY',
            previousTitle: 'Ordenando con ORDER BY',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'La palabra clave `ORDER BY` se utiliza para ordenar el conjunto de resultados en orden ascendente (`ASC`) o descendente (`DESC`).',
              instructions: 'Ejecuta esta consulta para ver cómo la base de datos ordena los nombres de forma descendente.',
              initialCode: 'SELECT actor_id, first_name FROM actor ORDER BY actor_id DESC LIMIT 2;',
              expectedOutput: 'actor_id,first_name\n200,THORA\n199,JULIA'
            }
          },
          {
            title: 'Eliminar duplicados con DISTINCT',
            previousTitle: 'Eliminando Duplicados con DISTINCT',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'La sentencia `SELECT DISTINCT` se usa para devolver solo valores distintos (diferentes).',
              instructions: 'Escribe una consulta para seleccionar todos los valores distintos de `release_year` de la tabla `film`.',
              initialCode: '-- TODO: Selecciona valores distintos de release_year\nSELECT ____ release_year FROM film;\n',
              expectedOutput: 'release_year\n2006'
            }
          },
          {
            title: 'Ordenar por varias columnas',
            previousTitle: 'Ordenando por Múltiples Columnas',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Puedes ordenar por múltiples columnas. La base de datos ordena por la primera columna, y si hay un empate, ordena por la segunda.',
              instructions: 'Selecciona `first_name` y `last_name` de `actor`. Ordena por `first_name` de forma descendente, y `last_name` de forma descendente. Limita a 2 resultados.',
              initialCode: '-- TODO: Ordena por first_name DESC y last_name DESC\nSELECT first_name, last_name FROM actor ORDER BY ____ DESC, ____ DESC LIMIT 2;\n',
              expectedOutput: 'first_name,last_name\nZERO,SUVARI\nZERO,CAGE'
            }
          },
          {
            title: 'Paginar con LIMIT y OFFSET',
            previousTitle: 'Paginación con LIMIT y OFFSET',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: '`LIMIT` restringe el número de filas devueltas. `OFFSET` omite un número especificado de filas antes de comenzar a devolver filas.',
              instructions: 'Selecciona `actor_id` de `actor` ordenado por `actor_id` de forma ascendente. Limita a 2 filas, y omite las primeras 2 filas (Offset 2).',
              initialCode: '-- TODO: Usa LIMIT 2 y OFFSET 2\nSELECT actor_id FROM actor ORDER BY actor_id ASC LIMIT ____ OFFSET ____;\n',
              expectedOutput: 'actor_id\n3\n4'
            }
          },
          {
            title: 'Ordenar películas por tarifa de alquiler',
            previousTitle: 'Misión: Mejores Películas',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'El gerente de la tienda necesita saber qué películas son las más caras de alquilar.',
              instructions: 'Selecciona el `title` y `rental_rate` de la tabla `film`. Ordénalos por `rental_rate` de forma descendente, luego por `title` de forma ascendente. Limita a 3 resultados.',
              initialCode: '-- TODO: Encuentra los alquileres más altos\nSELECT title, rental_rate FROM film ORDER BY ____ DESC, ____ ASC LIMIT 3;\n',
              expectedOutput: 'title,rental_rate\nACE GOLDFINGER,4.99\nAFFAIR PREJUDICE,4.99\nAFRICAN EGG,4.99'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'pattern-matching',
          title: 'Texto, patrones y valores NULL',
          description: 'Busca texto, usa funciones de cadena y filtra valores ausentes o dentro de conjuntos y rangos.',
          orderIndex: 3,
        },
        lessons: [
          {
            title: 'Buscar datos de texto',
            previousTitle: 'Trabajando con Texto',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Las columnas de texto se pueden buscar con patrones y transformar con funciones como `LOWER()` y `LENGTH()`.',
              instructions: 'Convierte el nombre del actor con `actor_id` 1 a minúsculas y muestra el resultado.',
              initialCode: 'SELECT LOWER(first_name) AS nombre FROM actor WHERE actor_id = 1;',
              expectedOutput: 'nombre\npenelope'
            }
          },
          {
            title: 'Filtrar patrones con LIKE',
            previousTitle: 'Coincidencia de Patrones con LIKE',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'El operador `LIKE` se usa en una cláusula `WHERE` para buscar un patrón específico en una columna. El símbolo `%` representa cero, uno o múltiples caracteres.',
              instructions: 'El patrón `AL%` selecciona títulos que empiezan por `AL`; ejecuta la consulta para ver las dos primeras coincidencias.',
              initialCode: "SELECT title FROM film WHERE title LIKE 'AL%' ORDER BY title ASC LIMIT 2;",
              expectedOutput: 'title\nALABAMA DEVIL\nALADDIN CALENDAR'
            }
          },
          {
            title: 'Transformar texto con funciones',
            previousTitle: 'Funciones de Cadena',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Funciones como `UPPER()`, `LOWER()` y `LENGTH()` pueden manipular datos de cadena directamente en tu consulta.',
              instructions: 'Selecciona el `first_name` en minúsculas utilizando la función `LOWER()` de la tabla `actor` donde el `actor_id` es 1.',
              initialCode: '-- TODO: Usa LOWER() para el first_name\nSELECT ____(first_name) FROM actor WHERE actor_id = 1;\n',
              expectedOutput: 'lower\npenelope'
            }
          },
          {
            title: 'Comprobar valores NULL',
            previousTitle: 'Manejando Datos Faltantes con IS NULL',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Un campo con un valor NULL es un campo sin valor. Usa `IS NULL` o `IS NOT NULL` para comprobarlo.',
              instructions: 'Escribe una consulta que seleccione `1 AS result` donde `NULL IS NULL`.',
              initialCode: '-- TODO: Comprueba si NULL es nulo\nSELECT 1 AS result WHERE NULL IS ____;',
              expectedOutput: 'result\n1'
            }
          },
          {
            title: 'Filtrar valores con IN y BETWEEN',
            previousTitle: 'Múltiples Valores con IN y BETWEEN',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'El operador `IN` te permite especificar múltiples valores en una cláusula `WHERE`. `BETWEEN` selecciona valores dentro de un rango dado.',
              instructions: 'Selecciona `actor_id` de `actor` donde el `actor_id` esté entre 10 y 11. Ordena por `actor_id` de forma ascendente.',
              initialCode: '-- TODO: Usa BETWEEN para el rango 10 y 11\nSELECT actor_id FROM actor WHERE actor_id ____ 10 AND 11 ORDER BY actor_id ASC;\n',
              expectedOutput: 'actor_id\n10\n11'
            }
          },
          {
            title: 'Seleccionar filas de una lista con IN',
            previousTitle: 'Misión: Encuentra los Datos Faltantes',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'Se te ha encomendado auditar la base de datos para rangos específicos.',
              instructions: 'Selecciona `film_id` de `film` donde `film_id` esté IN (1, 3). Ordena por `film_id` de forma ascendente.',
              initialCode: '-- TODO: Usa IN para buscar 1 y 3\nSELECT film_id FROM film WHERE film_id ____ (1, 3) ORDER BY film_id ASC;\n',
              expectedOutput: 'film_id\n1\n3'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'joins',
          title: 'Relaciones entre tablas',
          description: 'Combina filas relacionadas con INNER JOIN y LEFT JOIN y conecta varias tablas.',
          orderIndex: 4,
        },
        lessons: [
          {
            title: 'Relacionar filas entre tablas',
            previousTitle: 'Introducción a Datos Relacionales',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Una clave relaciona filas entre tablas. Un `JOIN` combina esas filas para consultar datos que se guardan por separado.',
              instructions: 'Ejecuta una consulta que relaciona actores con sus participaciones en películas.',
              initialCode: 'SELECT a.actor_id, f.film_id FROM actor a JOIN film_actor f ON a.actor_id = f.actor_id ORDER BY a.actor_id, f.film_id LIMIT 2;',
              expectedOutput: 'actor_id,film_id\n1,1\n1,23'
            }
          },
          {
            title: 'Combinar tablas con INNER JOIN',
            previousTitle: 'Combinando Datos con INNER JOIN',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'La palabra clave `INNER JOIN` selecciona registros que tienen valores coincidentes en ambas tablas.',
              instructions: 'Observa cómo la columna `actor_id` relaciona la tabla `actor` con `film_actor`.',
              initialCode: 'SELECT a.actor_id, a.first_name, fa.film_id FROM actor a INNER JOIN film_actor fa ON a.actor_id = fa.actor_id ORDER BY a.actor_id ASC, fa.film_id ASC LIMIT 2;',
              expectedOutput: 'actor_id,first_name,film_id\n1,PENELOPE,1\n1,PENELOPE,23'
            }
          },
          {
            title: 'Conservar filas con LEFT JOIN',
            previousTitle: 'Incluyendo Registros No Coincidentes con LEFT JOIN',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'La palabra clave `LEFT JOIN` devuelve todos los registros de la tabla izquierda, y los registros coincidentes de la tabla derecha. Los registros del lado derecho sin coincidencia serán NULL.',
              instructions: 'Selecciona `c.customer_id` y `r.rental_id` usando un LEFT JOIN de `customer c` a `rental r`. Ordena por `c.customer_id` ASC y `r.rental_id` ASC. Limita a 1 resultado.',
              initialCode: '-- TODO: Haz un LEFT JOIN con rental\nSELECT c.customer_id, r.rental_id FROM customer c ____ ____ rental r ON c.customer_id = r.customer_id ORDER BY c.customer_id ASC, r.rental_id ASC LIMIT 1;\n',
              expectedOutput: 'customer_id,rental_id\n1,76'
            }
          },
          {
            title: 'Encadenar varios JOIN',
            previousTitle: 'Uniendo Múltiples Tablas',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'Puedes encadenar múltiples uniones en una sola consulta para conectar datos a través de muchas tablas.',
              instructions: 'Une `actor`, `film_actor` y `film` para encontrar el `title` de las películas donde actúa el `actor_id` = 1. Selecciona `a.first_name` y `f.title`. Ordena por `f.title` ASC y limita a 2.',
              initialCode: '-- TODO: Encuentra el título de las películas para actor_id 1 usando joins\nSELECT a.first_name, f.title FROM actor a INNER JOIN film_actor fa ON a.actor_id = fa.actor_id ____ ____ film f ON ____ = ____ WHERE a.actor_id = 1 ORDER BY f.title ASC LIMIT 2;\n',
              expectedOutput: 'first_name,title\nPENELOPE,ACADEMY DINOSAUR\nPENELOPE,ANACONDA CONFESSIONS'
            }
          },
          {
            title: 'Consultar categorías relacionadas',
            previousTitle: 'Misión: Catálogo de Actores y Películas',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'El gerente quiere saber a qué categoría pertenece la película "ACADEMY DINOSAUR" (film_id = 1).',
              instructions: 'Une las tablas `category` y `film_category` para encontrar el nombre (`name`) de la categoría para el `film_id` 1.',
              initialCode: '-- TODO: Une category y film_category\nSELECT c.name FROM category c INNER JOIN film_category fc ON ____ = ____ WHERE fc.film_id = 1;\n',
              expectedOutput: 'name\nDocumentary'
            }
          },
          {
            title: 'Conservar filas sin coincidencia con LEFT JOIN',
            previousTitle: 'Prueba de Conocimiento: Uniones',
            type: LessonType.EXERCISE_FREE,
            xpReward: 20,
            content: {
              theory: '`LEFT JOIN` conserva cada fila de la tabla izquierda. Cuando no hay una fila relacionada a la derecha, las columnas derechas aparecen como `NULL`.',
              instructions: 'Une `customer` con `rental` mediante `LEFT JOIN` y muestra el identificador de cliente y alquiler para el cliente 1.',
              initialCode: '-- Conserva el cliente aunque no tenga alquileres\nSELECT c.customer_id, r.rental_id FROM customer c LEFT JOIN rental r ON c.customer_id = r.customer_id WHERE c.customer_id = 1 ORDER BY r.rental_id ASC LIMIT 1;\n',
              expectedOutput: 'customer_id,rental_id\n1,76'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'aggregate-functions',
          title: 'Funciones de Agregación',
          description: 'Realiza cálculos sobre grupos de filas para encontrar totales, promedios y extremos.',
          orderIndex: 5,
        },
        lessons: [
          {
            title: 'Contar resultados con una agregación',
            previousTitle: 'Matemáticas en SQL',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Una función de agregación calcula un resumen a partir de varias filas y devuelve un solo resultado. `COUNT(*)` cuenta las filas.',
              instructions: 'Cuenta las películas de la tabla y observa el resultado de la agregación.',
              initialCode: 'SELECT COUNT(*) AS cantidad FROM film;',
              expectedOutput: 'cantidad\n1000'
            }
          },
          {
            title: 'Contar filas con COUNT',
            previousTitle: 'Contando Filas con COUNT',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'La función `COUNT()` devuelve el número de filas que coinciden con un criterio especificado.',
              instructions: 'Ejecuta esta consulta para contar el número total de actores en la base de datos.',
              initialCode: 'SELECT COUNT(*) FROM actor;',
              expectedOutput: 'count\n200'
            }
          },
          {
            title: 'Calcular totales con SUM y AVG',
            previousTitle: 'Calculando Totales con SUM y AVG',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: '`SUM()` calcula la suma total de una columna numérica. `AVG()` calcula el valor promedio.',
              instructions: 'Calcula la suma de `film_id` para películas donde `film_id` es menor o igual a 3. Da un alias al resultado como `sum`.',
              initialCode: '-- TODO: Usa SUM() y asígnale el alias sum\nSELECT ____(film_id) AS sum FROM film WHERE film_id <= 3;\n',
              expectedOutput: 'sum\n6'
            }
          },
          {
            title: 'Encontrar extremos con MIN y MAX',
            previousTitle: 'Extremos con MIN y MAX',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: '`MIN()` y `MAX()` devuelven el valor más pequeño y más grande de la columna seleccionada, respectivamente.',
              instructions: 'Selecciona el `film_id` mínimo (alias como `min_id`) y el `film_id` máximo (alias como `max_id`) de la tabla `film`.',
              initialCode: '-- TODO: Usa MIN() y MAX()\nSELECT ____(film_id) AS min_id, ____(film_id) AS max_id FROM film;\n',
              expectedOutput: 'min_id,max_id\n1,1000'
            }
          },
          {
            title: 'Contar filas que cumplen un filtro',
            previousTitle: 'Misión: Estadísticas de Inventario',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'Es necesario revisar los niveles de inventario.',
              instructions: 'Usa `COUNT(*)` para encontrar el número total de artículos de inventario disponibles para el `film_id` 1.',
              initialCode: '-- TODO: Usa COUNT(*) para el film_id 1\nSELECT ____(*) FROM inventory WHERE film_id = ____;\n',
              expectedOutput: 'count\n8'
            }
          },
          {
            title: 'Calcular un promedio con AVG',
            previousTitle: 'Prueba de Conocimiento: Agregaciones',
            type: LessonType.EXERCISE_FREE,
            xpReward: 20,
            content: {
              theory: '`AVG()` calcula el promedio de los valores de una columna numérica. Se puede combinar con `WHERE` para elegir qué filas participan.',
              instructions: 'Calcula el promedio redondeado de los `actor_id` 1 y 3 y asígnale el alias `promedio`.',
              initialCode: '-- Calcula el promedio de los actor_id 1 y 3\nSELECT ROUND(AVG(actor_id)) AS promedio FROM actor WHERE actor_id IN (1, 3);\n',
              expectedOutput: 'promedio\n2'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'grouping',
          title: 'Agrupar y filtrar resúmenes',
          description: 'Resume filas con GROUP BY y filtra los grupos resultantes con HAVING.',
          orderIndex: 6,
        },
        lessons: [
          {
            title: 'Preparar un resumen por grupo',
            previousTitle: 'Resumen de Datos',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: '`GROUP BY` reúne las filas con el mismo valor para calcular un resumen por grupo. Se combina con agregaciones como `COUNT()`.',
              instructions: 'Ejecuta el resumen que cuenta cuántos alquileres corresponden a cada cliente.',
              initialCode: 'SELECT customer_id, COUNT(*) AS cantidad FROM rental GROUP BY customer_id ORDER BY customer_id LIMIT 2;',
              expectedOutput: 'customer_id,cantidad\n1,32\n2,27'
            }
          },
          {
            title: 'Agrupar filas con GROUP BY',
            previousTitle: 'Organizando Datos con GROUP BY',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'La declaración `GROUP BY` agrupa las filas que tienen los mismos valores en filas de resumen, como "encontrar el número de clientes en cada tienda".',
              instructions: 'Ejecuta esta consulta para ver cuántos alquileres ha realizado cada cliente (mostrando los 2 primeros).',
              initialCode: 'SELECT customer_id, COUNT(*) FROM rental GROUP BY customer_id ORDER BY customer_id ASC LIMIT 2;',
              expectedOutput: 'customer_id,count\n1,32\n2,27'
            }
          },
          {
            title: 'Agrupar por varias columnas',
            previousTitle: 'Agrupando por Múltiples Columnas',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Puedes agrupar por múltiples columnas para crear resúmenes más detallados.',
              instructions: 'Selecciona `store_id`, `active` y `COUNT(*)` de `customer`. Agrupa por `store_id` y `active`. Ordena por `store_id` ASC y `active` ASC. Limita a 2 resultados.',
              initialCode: '-- TODO: Usa GROUP BY para store_id y active\nSELECT store_id, active, COUNT(*) FROM customer GROUP BY ____, ____ ORDER BY store_id ASC, active ASC LIMIT 2;\n',
              expectedOutput: 'store_id,active,count\n1,0,8\n1,1,318'
            }
          },
          {
            title: 'Filtrar grupos con HAVING',
            previousTitle: 'Filtrando Grupos con HAVING',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'La cláusula `HAVING` se añadió a SQL porque la palabra clave `WHERE` no se puede utilizar con funciones de agregación.',
              instructions: 'Selecciona la clasificación (`rating`) de la tabla `film`. Agrupa por `rating` y filtra los grupos `HAVING COUNT(*) > 200`. Ordena por `rating` ASC. Limita a 1.',
              initialCode: '-- TODO: Filtra los grupos usando HAVING\nSELECT rating FROM film GROUP BY rating ____ ____ > 200 ORDER BY rating ASC LIMIT 1;\n',
              expectedOutput: 'rating\nPG-13'
            }
          },
          {
            title: 'Filtrar un resumen con HAVING',
            previousTitle: 'Misión: Rendimiento de la Tienda',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'Necesitamos analizar las categorías de películas basándonos en recuentos exactos.',
              instructions: 'Selecciona la clasificación (`rating`) de `film` agrupada por `rating` que tenga exactamente 178 películas.',
              initialCode: '-- TODO: Encuentra el rating con COUNT(*) igual a 178\nSELECT rating FROM film GROUP BY rating ____ COUNT(*) = ____;\n',
              expectedOutput: 'rating\nG'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'subqueries-advanced',
          title: 'Subconsultas y clasificación',
          description: 'Anida consultas para filtrar o calcular valores y clasifica filas con CASE.',
          orderIndex: 7,
        },
        lessons: [
          {
            title: 'Usar subconsultas para resolver preguntas',
            previousTitle: 'Combinando Consultas',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Una subconsulta es una consulta anidada dentro de otra consulta. Pueden usarse en las sentencias SELECT, INSERT, UPDATE o DELETE.',
              instructions: 'Ejecuta la consulta que usa un resultado calculado por otra consulta para elegir una película.',
              initialCode: 'SELECT title FROM film WHERE film_id = (SELECT MIN(film_id) FROM film);',
              expectedOutput: 'title\nACADEMY DINOSAUR'
            }
          },
          {
            title: 'Filtrar con una subconsulta en WHERE',
            previousTitle: 'Subconsultas en la Cláusula WHERE',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'Puedes usar una subconsulta en una cláusula `WHERE` para filtrar dinámicamente según los resultados de otra consulta.',
              instructions: 'Ejecuta esta consulta para encontrar el título de la película con el mínimo `film_id`.',
              initialCode: 'SELECT title FROM film WHERE film_id = (SELECT MIN(film_id) FROM film);',
              expectedOutput: 'title\nACADEMY DINOSAUR'
            }
          },
          {
            title: 'Incluir un valor calculado con una subconsulta',
            previousTitle: 'Subconsultas en la Cláusula SELECT',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Las subconsultas también pueden usarse directamente en la cláusula `SELECT` para obtener un valor escalar (único) por cada fila.',
              instructions: 'Selecciona `title` y una subconsulta `(SELECT MAX(rental_duration) FROM film)` con el alias `max_dur` de `film`. Ordena por `film_id` ASC y limita a 1.',
              initialCode: '-- TODO: Agrega la subconsulta para obtener max_dur\nSELECT title, (SELECT ____(rental_duration) FROM film) AS max_dur FROM film ORDER BY film_id ASC LIMIT 1;\n',
              expectedOutput: 'title,max_dur\nACADEMY DINOSAUR,7'
            }
          },
          {
            title: 'Clasificar filas con CASE',
            previousTitle: 'Lógica Condicional con CASE',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'La declaración `CASE` evalúa condiciones y devuelve un valor cuando se cumple la primera condición, como una declaración if-then-else.',
              instructions: 'Selecciona `film_id` y una sentencia CASE que devuelva "Short" si `length < 50` y "Long" en caso contrario, con el alias `length_cat`, de la tabla `film` ordenado por `film_id` ASC límite 2.',
              initialCode: '-- TODO: Completa la declaración CASE\nSELECT film_id, CASE WHEN length < 50 THEN \'Short\' ____ \'Long\' END AS length_cat FROM film ORDER BY film_id ASC LIMIT 2;\n',
              expectedOutput: 'film_id,length_cat\n1,Long\n2,Short'
            }
          },
          {
            title: 'Combinar filtros y subconsultas',
            previousTitle: 'Misión: Reportes Complejos',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'Un reporte complejo requiere lógica anidada.',
              instructions: 'Selecciona el `title` de `film` donde el `film_id` sea igual al `actor_id` del actor con el `first_name` "PENELOPE" y el `last_name` "GUINESS".',
              initialCode: '-- TODO: Escribe la subconsulta completa\nSELECT title FROM film WHERE film_id = (SELECT ____ FROM actor WHERE first_name = \'____\' AND last_name = \'____\');\n',
              expectedOutput: 'title\nACADEMY DINOSAUR'
            }
          }
        ]
      }
    ]
  };
  return enrichSqlCurriculum(seed);
};
