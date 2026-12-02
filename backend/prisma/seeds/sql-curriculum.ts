import { LessonType } from '@prisma/client';
import { practical, question } from './curriculum';
import { sqlOutputs } from './sql-outputs';
import type { LanguageSeed, LessonSeed, SectionSeed } from './types';

// Each lesson isolates one operation. The omitted clause changes with the topic.
type Topic = [goal: string, concept: string, pitfall: string, query: string, focus: string];

const topics: Topic[][] = [
  [
    ['Devuelve el doble de cada `importe` en una columna `doble`.', 'Una expresión de `SELECT` se evalúa para cada fila. Un alias con `AS` da nombre a la columna calculada y define su encabezado en la salida.', 'El alias cambia el encabezado del resultado. El nombre y los valores de la tabla original permanecen disponibles para otras consultas.', 'SELECT importe * 2 AS doble FROM datos ORDER BY id', 'importe * 2 AS doble'],
    ['Lista `id` y `nombre` en el orden de sus identificadores.', '`FROM` elige la relación de entrada. La lista de `SELECT` define las columnas devueltas, así que se puede consultar una tabla sin mostrar todos sus datos.', 'Las filas de una tabla no tienen orden inherente. Pide el orden con `ORDER BY` cuando el informe lo requiere.', 'SELECT id, nombre FROM datos ORDER BY id', 'FROM datos'],
    ['Proyecta solo `nombre` y `equipo`, ordenando por `id`.', 'Proyectar es elegir qué columnas aparecen en un resultado. PostgreSQL puede ordenar por una columna de entrada aunque esa columna no se devuelva.', '`SELECT *` también devolvería el importe y el estado. Un listado destinado a presentación necesita declarar su contrato de columnas.', 'SELECT nombre, equipo FROM datos ORDER BY id', 'nombre, equipo'],
    ['Muestra el `id` y el `importe` de las filas cuyo importe supera 20.', '`WHERE` conserva las filas para las que la condición es verdadera. Compara el importe con el límite antes de formar las columnas de salida.', '`>` excluye el límite exacto. Si el requisito dice «al menos», hay que elegir `>=`.', 'SELECT id, importe FROM datos WHERE importe > 20 ORDER BY id', 'WHERE importe > 20'],
    ['Muestra los nombres activos y el importe con un recargo fijo de 5 como `total`.', '`WHERE` decide qué filas se conservan y `SELECT` calcula los valores que se muestran. Se pueden combinar ambas operaciones en una consulta.', 'Filtra con el valor de origen `activo`, disponible en la relación. Los alias de la proyección suelen quedar fuera del alcance de `WHERE`.', 'SELECT nombre, importe + 5 AS total FROM datos WHERE activo ORDER BY id', 'importe + 5 AS total'],
    ['Selecciona `id` y `nombre` del equipo 1 solo cuando la fila esté activa.', '`AND` exige que ambas condiciones sean verdaderas para conservar una fila. Separar cada condición permite comprobarla por partes con un conjunto de casos.', '`OR` aceptaría también filas inactivas del equipo 1 y filas activas de otros equipos.', 'SELECT id, nombre FROM datos WHERE equipo = 1 AND activo ORDER BY id', 'equipo = 1 AND activo'],
  ],
  [
    ['Muestra los dos identificadores más pequeños.', '`ORDER BY` organiza las filas antes de que `LIMIT` recorte el resultado. Un identificador único produce un orden estable para un listado.', 'Sin un orden explícito, dos ejecuciones pueden escoger subconjuntos distintos de la tabla.', 'SELECT id FROM datos ORDER BY id LIMIT 2', 'ORDER BY id LIMIT 2'],
    ['Ordena `id` e `importe` en orden descendente, con los importes ausentes al comienzo y desempate por `id` ascendente.', '`DESC` invierte el orden de una expresión. En PostgreSQL, los nulos aparecen primero con el orden descendente por defecto. Un segundo criterio resuelve los empates.', '`DESC` solo se aplica a la expresión que lo precede. Si los nulos deben quedar al final, indícalo con `NULLS LAST`.', 'SELECT id, importe FROM datos ORDER BY importe DESC, id', 'importe DESC, id'],
    ['Devuelve la lista de equipos presentes, ordenada y sin duplicados.', '`DISTINCT` elimina filas de salida repetidas. Si la proyección contiene una sola columna, dos filas con el mismo valor cuentan como duplicadas.', 'Si proyectas también `id`, cada par queda distinto y la lista deja de representar equipos únicos.', 'SELECT DISTINCT equipo FROM datos ORDER BY equipo', 'DISTINCT equipo'],
    ['Ordena por equipo ascendente y, dentro de cada equipo, por importe descendente e identificador ascendente.', 'La lista de `ORDER BY` se aplica de izquierda a derecha. Cada criterio posterior participa solo cuando los valores anteriores empatan.', 'Ordenar primero por importe mezclaría equipos. Agrega un identificador al final para resolver cualquier empate restante.', 'SELECT id, equipo, importe FROM datos ORDER BY equipo, importe DESC, id', 'equipo, importe DESC, id'],
    ['Devuelve la segunda página de dos filas de la lista de identificadores.', '`OFFSET` indica cuántas filas ordenadas se saltan. Para páginas de dos filas, la segunda empieza justo después de las dos primeras.', 'El desplazamiento cuenta filas y no identificadores. Puede haber huecos entre los valores de `id`.', 'SELECT id FROM datos ORDER BY id LIMIT 2 OFFSET 2', 'LIMIT 2 OFFSET 2'],
    ['Devuelve el nombre y el importe de los tres primeros registros activos al ordenar por importe descendente, con los datos ausentes primero.', 'El filtro de actividad define los candidatos. Ordena esos candidatos y aplica un límite con un desempate explícito por identificador. El orden elegido destaca los importes pendientes de revisión.', 'Para buscar los importes conocidos más altos, descarta los nulos o indica `NULLS LAST`. Para el listado de revisión, conserva esas filas.', 'SELECT nombre, importe FROM datos WHERE activo ORDER BY importe DESC, id LIMIT 3', 'WHERE activo ORDER BY importe DESC, id LIMIT 3'],
  ],
  [
    ['Devuelve `id` y los nombres que terminan en `a`.', '`LIKE` compara texto con un patrón. El comodín `%` representa cualquier cantidad de caracteres, incluso cero.', 'El `%` se coloca antes de la `a` para buscar un sufijo. Al colocarlo después, la misma expresión buscaría un prefijo.', "SELECT id, nombre FROM datos WHERE nombre LIKE '%a' ORDER BY id", "LIKE '%a'"],
    ['Devuelve los nombres de tres letras que comienzan con `A`.', 'En un patrón `LIKE`, cada `_` admite un solo carácter. Dos guiones bajos y un prefijo fijo exigen exactamente tres caracteres.', 'El comodín `%` permitiría nombres de cualquier longitud. En PostgreSQL, `LIKE` también distingue mayúsculas y minúsculas bajo las configuraciones habituales.', "SELECT nombre FROM datos WHERE nombre LIKE 'A__' ORDER BY id", "LIKE 'A__'"],
    ['Muestra cada `nombre` en minúsculas con el alias `etiqueta`.', 'Las funciones de texto transforman valores sin editar las filas de origen. `LOWER` genera una representación útil para normalizar búsquedas y listados.', 'Normalizar un nombre y buscarlo son acciones diferentes. En esta consulta se transforma la proyección de todas las filas.', 'SELECT LOWER(nombre) AS etiqueta FROM datos ORDER BY id', 'LOWER(nombre) AS etiqueta'],
    ['Identifica las filas sin importe y muestra sus identificadores.', '`NULL` representa un dato ausente. `IS NULL` reconoce la ausencia de un valor cuando la igualdad ordinaria produce un resultado desconocido.', 'Ni un importe de cero ni un texto vacío equivalen a `NULL`. Conviene incluir ambos casos al revisar una consulta de calidad de datos.', 'SELECT id FROM datos WHERE importe IS NULL ORDER BY id', 'importe IS NULL'],
    ['Lista `id` e `importe` de valores entre 10 y 30, incluidos ambos límites.', '`BETWEEN` comprueba un intervalo cerrado. Cuando los datos de entrada incluyen un valor desconocido, el predicado tampoco pasa el filtro.', 'Si los extremos se necesitan excluir, usa dos comparaciones estrictas. Cambiar de un intervalo cerrado a uno abierto cambia las filas de borde.', 'SELECT id, importe FROM datos WHERE importe BETWEEN 10 AND 30 ORDER BY id', 'importe BETWEEN 10 AND 30'],
    ['Muestra los identificadores de los registros asignados a los equipos 1 o 3.', '`IN` compara una expresión con varios valores posibles. El filtro se puede leer como una pertenencia a un conjunto de equipos permitidos.', '`IN (1, 3)` acepta esas dos opciones. Un intervalo `BETWEEN 1 AND 3` aceptaría también el equipo 2.', 'SELECT id FROM datos WHERE equipo IN (1, 3) ORDER BY id', 'equipo IN (1, 3)'],
  ],
  [
    ['Combina `id` y `nombre` del registro con el nombre de su equipo como `area`.', 'Una clave almacena la relación entre datos y equipos. El `JOIN` compara `equipo` con `equipos.id` para traer el nombre descriptivo asociado a cada registro.', 'Emparejar por nombre puede mezclar equipos con etiquetas parecidas. La clave ofrece un criterio de relación estable.', 'SELECT d.id, d.nombre, e.area FROM datos d JOIN equipos e ON d.equipo = e.id ORDER BY d.id', 'd.equipo = e.id'],
    ['Muestra `id` y `area` de registros activos que tienen un equipo en el catálogo.', '`INNER JOIN` devuelve pares que cumplen la condición de enlace. `WHERE` aplica una condición adicional a los pares antes de proyectar el resultado.', 'El equipo 9 puede existir en los datos sin aparecer en el catálogo. No genera una fila en esta consulta, aunque el registro esté activo.', 'SELECT d.id, e.area FROM datos d INNER JOIN equipos e ON d.equipo = e.id WHERE d.activo ORDER BY d.id', 'INNER JOIN equipos e ON d.equipo = e.id'],
    ['Muestra `id` y `area` de todos los registros, incluso si el equipo no figura en el catálogo.', '`LEFT JOIN` conserva cada fila del lado izquierdo. Cuando falta una coincidencia, las columnas de la relación derecha quedan en `NULL`.', 'Un filtro posterior sobre `e.area` puede descartar las filas que el `LEFT JOIN` acaba de conservar.', 'SELECT d.id, e.area FROM datos d LEFT JOIN equipos e ON d.equipo = e.id ORDER BY d.id', 'LEFT JOIN equipos e'],
    ['Devuelve `id`, `area` y `region` de los registros que tienen un equipo y una región en el catálogo.', 'Una cadena de joins puede pasar por una tabla intermedia. Primero se resuelve el equipo y luego se usa su referencia para buscar una región.', 'Identificadores de tablas distintas pueden coincidir por casualidad. Usa `region_id` como clave del enlace con `regiones`.', 'SELECT d.id, e.area, r.region FROM datos d JOIN equipos e ON d.equipo = e.id JOIN regiones r ON e.region_id = r.id ORDER BY d.id', 'JOIN regiones r ON e.region_id = r.id'],
    ['Lista el `nombre` de los registros relacionados con equipos de la región 1.', 'Un filtro sobre la tabla relacionada responde preguntas que el registro no puede contestar por sí solo. El catálogo contiene la región a la que pertenece cada equipo.', 'La región se toma de `e.region_id`. Comparar directamente el número de equipo con la región produciría coincidencias accidentales.', 'SELECT d.nombre FROM datos d JOIN equipos e ON d.equipo = e.id WHERE e.region_id = 1 ORDER BY d.id', 'WHERE e.region_id = 1'],
    ['Encuentra los identificadores de los registros sin correspondencia en `equipos`.', 'Combinar `LEFT JOIN` con `IS NULL` sobre la clave derecha permite detectar relaciones huérfanas. La comprobación se realiza después de crear las filas sin coincidencia.', 'Comprueba una clave derecha que nunca sea nula en el catálogo. Un atributo descriptivo que admita nulos no distingue bien las filas sin correspondencia.', 'SELECT d.id FROM datos d LEFT JOIN equipos e ON d.equipo = e.id WHERE e.id IS NULL ORDER BY d.id', 'WHERE e.id IS NULL'],
  ],
  [
    ['Calcula la cantidad de importes conocidos con el alias `conocidos`.', '`COUNT(columna)` solo cuenta los valores presentes de esa columna. El resultado describe la cobertura de datos de un lote completo.', 'Para saber cuántos registros existen incluyendo los que tienen `NULL`, utiliza `COUNT(*)`.', 'SELECT COUNT(importe) AS conocidos FROM datos', 'COUNT(importe)'],
    ['Cuenta todos los registros como `filas`, incluso si su importe está ausente.', '`COUNT(*)` agrega filas independientemente de los nulos que puedan contener. Sin `GROUP BY`, la consulta devuelve un resumen para todo el conjunto.', 'Contar `importe` produciría una cifra menor cuando alguna fila no tenga un importe registrado.', 'SELECT COUNT(*) AS filas FROM datos', 'COUNT(*)'],
    ['Calcula el importe total como `total` y el importe medio redondeado a entero como `promedio`.', '`SUM` acumula los valores conocidos y `AVG` divide la suma entre el número de valores conocidos. `ROUND` permite presentar el resultado con una precisión definida.', 'Un importe `NULL` no cuenta en el denominador de `AVG`. Para tratar la ausencia como cero se necesita indicar esa regla del negocio.', 'SELECT SUM(importe) AS total, ROUND(AVG(importe)) AS promedio FROM datos', 'SUM(importe) AS total, ROUND(AVG(importe)) AS promedio'],
    ['Muestra el menor y el mayor importe, con alias `menor` y `mayor`.', '`MIN` y `MAX` comparan los valores disponibles sin necesidad de ordenar la salida. Ambas funciones pueden resumir la misma columna en una sola fila.', 'Estas funciones no indican qué registro tiene el mínimo o máximo. Para recuperar la fila completa, ordena o enlaza contra un resumen.', 'SELECT MIN(importe) AS menor, MAX(importe) AS mayor FROM datos', 'MIN(importe) AS menor, MAX(importe) AS mayor'],
    ['Cuenta cuántos registros activos superan el importe 20 como `cantidad`.', 'El filtro `WHERE` se aplica antes de la agregación. El total representa a aquellos registros para los que se cumplen ambas condiciones.', 'Contar todos los valores de `activo` con `COUNT(activo)` incluiría también los valores `false` cuando no son nulos.', 'SELECT COUNT(*) AS cantidad FROM datos WHERE activo AND importe > 20', 'WHERE activo AND importe > 20'],
    ['Calcula el importe medio redondeado de los registros del equipo 1, bajo el alias `promedio`.', 'Un promedio con filtro usa solo los valores conocidos de las filas seleccionadas. El redondeo se aplica después de calcular el promedio completo.', 'Redondear cada importe antes de promediar puede alterar un informe que maneje decimales. Mantén la precisión hasta terminar el cálculo.', 'SELECT ROUND(AVG(importe)) AS promedio FROM datos WHERE equipo = 1', 'ROUND(AVG(importe)) AS promedio'],
  ],
  [
    ['Devuelve el importe total por equipo, con el alias `total` y orden por equipo.', '`GROUP BY` crea un grupo por cada valor de equipo antes de calcular la suma. El resultado pasa a tener el nivel de detalle «un equipo por fila».', 'Agrupar también por `id` dividiría el resumen en una fila por registro y perdería el total por equipo.', 'SELECT equipo, SUM(importe) AS total FROM datos GROUP BY equipo ORDER BY equipo', 'GROUP BY equipo'],
    ['Cuenta las filas de cada equipo como `cantidad`, ordenando por equipo.', 'La clave de la agrupación identifica cada fila del resumen. `COUNT(*)` cuenta las filas de cada grupo, incluidos los registros con importes ausentes.', 'Para contar importes conocidos por equipo, usa `COUNT(importe)`. Es otra pregunta sobre los mismos grupos.', 'SELECT equipo, COUNT(*) AS cantidad FROM datos GROUP BY equipo ORDER BY equipo', 'COUNT(*) AS cantidad'],
    ['Cuenta las filas de cada par `equipo`, `activo` como `cantidad`.', 'Agrupar por dos columnas crea un grupo por cada combinación presente. Un equipo puede generar dos filas si tiene registros activos e inactivos.', 'Ordena también por ambas columnas para que el orden entre estados de un mismo equipo sea reproducible.', 'SELECT equipo, activo, COUNT(*) AS cantidad FROM datos GROUP BY equipo, activo ORDER BY equipo, activo', 'GROUP BY equipo, activo'],
    ['Muestra solo equipos con dos registros o más y devuelve su `cantidad`.', '`HAVING` verifica una condición tras formar los grupos, cuando el conteo ya existe. El resultado tiene una fila por grupo que supera el umbral.', 'Un `WHERE` con `COUNT(*)` no sirve para este filtro porque todavía no se han formado los grupos.', 'SELECT equipo, COUNT(*) AS cantidad FROM datos GROUP BY equipo HAVING COUNT(*) >= 2 ORDER BY equipo', 'HAVING COUNT(*) >= 2'],
    ['Devuelve `equipo` y `total` para equipos cuyos registros activos suman más de 35.', 'Una consulta puede combinar `WHERE` para elegir filas de entrada y `HAVING` para filtrar los grupos resultantes. Cada condición trabaja en un nivel de detalle distinto.', 'Si se aplica primero el umbral a importes individuales, se excluyen aportes pequeños que deberían sumar en el total del equipo.', 'SELECT equipo, SUM(importe) AS total FROM datos WHERE activo GROUP BY equipo HAVING SUM(importe) > 35 ORDER BY equipo', 'HAVING SUM(importe) > 35'],
  ],
  [
    ['Selecciona `id` e `importe` de todos los registros que empatan en el importe máximo.', 'Una subconsulta escalar produce un único valor que se puede usar en una comparación. Calcular el máximo sobre los datos hace que el criterio cambie con el lote.', '`ORDER BY importe DESC LIMIT 1` devolvería una sola fila. La igualdad con el máximo puede conservar todos los empates.', 'SELECT id, importe FROM datos WHERE importe = (SELECT MAX(importe) FROM datos) ORDER BY id', '(SELECT MAX(importe) FROM datos)'],
    ['Selecciona los registros con importe por encima del promedio general.', 'Un agregado en una subconsulta puede convertirse en umbral para filtrar filas de la consulta externa. El promedio se calcula sobre todos los importes conocidos.', 'El promedio general es un único valor. Para comparar contra el promedio de cada equipo se necesitaría restringir el conjunto de entrada.', 'SELECT id, importe FROM datos WHERE importe > (SELECT AVG(importe) FROM datos) ORDER BY id', '(SELECT AVG(importe) FROM datos)'],
    ['Añade a cada registro su `id` y la cantidad de registros de su equipo como `integrantes`.', 'Una subconsulta correlacionada usa un valor de la fila externa. El alias `d` permite contar únicamente las filas de `x` que pertenecen al equipo de esa fila.', 'Si ambas referencias al equipo apuntan por error a la tabla interna, cada fila mostrará el total general.', 'SELECT d.id, (SELECT COUNT(*) FROM datos x WHERE x.equipo = d.equipo) AS integrantes FROM datos d ORDER BY d.id', 'x.equipo = d.equipo'],
    ['Clasifica cada registro como `sin dato`, `alto` si el importe es 30 o más, o `normal` en los demás casos.', '`CASE` evalúa condiciones en orden y devuelve el valor de la primera rama verdadera. La rama `ELSE` ofrece una clasificación para el resto.', 'La comparación con 30 no reconoce un `NULL`. Comprueba primero la ausencia para que tenga una clasificación propia.', "SELECT id, CASE WHEN importe IS NULL THEN 'sin dato' WHEN importe >= 30 THEN 'alto' ELSE 'normal' END AS nivel FROM datos ORDER BY id", "WHEN importe IS NULL THEN 'sin dato'"],
    ['Devuelve los identificadores activos cuyo equipo tiene al menos un registro inactivo.', '`EXISTS` comprueba si una subconsulta produce al menos una fila. Una condición correlacionada busca un estado diferente dentro del equipo de cada registro exterior.', 'Un join directo podría repetir la fila activa si su equipo tiene varios registros inactivos. `EXISTS` mantiene un resultado por fila exterior.', 'SELECT d.id FROM datos d WHERE d.activo AND EXISTS (SELECT 1 FROM datos x WHERE x.equipo = d.equipo AND NOT x.activo) ORDER BY d.id', 'EXISTS (SELECT 1 FROM datos x WHERE x.equipo = d.equipo AND NOT x.activo)'],
  ],
];

const advanced: { title: string; topic: Topic }[] = [
  { title: 'Dividir una consulta en etapas con CTE', topic: ['Resume los importes de los registros activos por equipo usando una CTE llamada `activos`.', 'Una expresión de tabla común, o CTE, nombra un conjunto intermedio que la consulta exterior puede leer como si fuera una relación. Aquí la primera etapa aplica el filtro y la segunda agrupa sus filas.', 'Una CTE solo vive durante la consulta. Nombrar sus columnas y su propósito permite revisar cada etapa antes de ensamblar el informe.', 'WITH activos AS (SELECT equipo, importe FROM datos WHERE activo) SELECT equipo, SUM(importe) AS total FROM activos GROUP BY equipo ORDER BY equipo', 'SELECT equipo, importe FROM datos WHERE activo'] },
  { title: 'Numerar las filas de cada grupo', topic: ['Numera los registros dentro de cada equipo en orden de `id`, con el alias `puesto`.', '`ROW_NUMBER()` numera las filas sin agruparlas. `PARTITION BY` reinicia la numeración por equipo, y el `ORDER BY` de la ventana decide la posición de cada registro.', 'El orden interno de la ventana y el orden final de la salida tienen funciones distintas. Especifica ambos cuando el informe necesite un resultado estable.', 'SELECT id, equipo, ROW_NUMBER() OVER (PARTITION BY equipo ORDER BY id) AS puesto FROM datos ORDER BY equipo, id', 'PARTITION BY equipo ORDER BY id'] },
  { title: 'Calcular un acumulado por partición', topic: ['Calcula el importe acumulado por equipo recorriendo sus identificadores en orden.', 'Una suma de ventana mantiene una salida por registro. El marco `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` toma las filas de esa partición desde el comienzo hasta la fila actual.', 'Un importe nulo se omite dentro de la suma. Si todavía no aparece ningún importe conocido, el acumulado de esa fila puede ser `NULL`.', 'SELECT id, equipo, SUM(importe) OVER (PARTITION BY equipo ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado FROM datos ORDER BY equipo, id', 'ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW'] },
  { title: 'Construir un ranking por equipo', topic: ['Escoge el registro activo de mayor importe de cada equipo y desempata por menor `id`.', 'Primero se preparan los candidatos y se calcula su posición por equipo. Una consulta exterior puede usar esa posición para escoger la primera fila de cada partición.', 'La función de ventana se evalúa después de `WHERE`. El filtro `puesto = 1` necesita una consulta exterior que reciba el resultado de la ventana.', 'WITH ranking AS (SELECT id, equipo, importe, ROW_NUMBER() OVER (PARTITION BY equipo ORDER BY importe DESC, id) AS puesto FROM datos WHERE activo AND importe IS NOT NULL) SELECT equipo, id, importe FROM ranking WHERE puesto = 1 ORDER BY equipo', 'PARTITION BY equipo ORDER BY importe DESC, id'] },
];

topics[6].push(...advanced.map(({ topic }) => topic));

type DataRow = [id: number, nombre: string, equipo: number, importe: number | null, activo: boolean];

const fixtures: DataRow[][] = [
  [[1, 'Ana', 1, 10, true], [2, 'Ivo', 2, 40, true], [3, 'Lia', 1, 30, false], [4, 'Sol', 9, null, true]],
  [[1, 'Mara', 1, 35, true], [2, 'Ada', 2, 10, false], [3, 'Paz', 9, null, true], [5, 'Nico', 3, 25, true], [6, 'Ava', 3, 25, false]],
  [[2, 'Ana', 1, 30, true], [4, 'Eva', 1, 30, false], [6, 'Luis', 2, 20, true], [8, 'Mia', 3, 10, true], [9, 'Uma', 9, null, true]],
  [[1, 'Ada', 1, 20, true], [3, 'Iris', 1, 45, true], [4, 'Lea', 3, 30, false], [7, 'Ari', 2, null, false], [9, 'Luz', 9, 50, true], [10, 'Max', 9, 10, false]],
  [[2, 'Ali', 1, 26, false], [5, 'Ema', 2, 20, true], [7, 'Noa', 2, 35, true], [8, 'Eli', 3, 10, true], [11, 'Ora', 9, null, true], [13, 'Ada', 9, 30, false]],
  [[1, 'Ana', 1, 0, false], [3, 'Ivo', 1, 45, true], [4, 'Ama', 2, 45, true], [8, 'Lia', 2, 30, false], [9, 'Ari', 3, 10, true], [11, 'Ona', 9, null, true], [14, 'Rio', 9, 20, true]],
  [[3, 'Ada', 1, 15, true], [5, 'Ema', 1, 25, true], [8, 'Nia', 2, null, false], [9, 'Aran', 3, 30, true], [15, 'Cora', 3, 25, true], [17, 'Paz', 9, 0, false]],
  [[2, 'Ana', 1, 30, true], [6, 'Ava', 2, null, true], [7, 'Ines', 2, 50, false], [8, 'Ali', 2, 50, true], [9, 'Eva', 3, 20, true], [12, 'Rui', 9, 50, true], [21, 'Mia', 9, 10, false]],
];

function fixtureTables(index: number, renamed = false): string {
  const rows = fixtures[index].map(([id, nombre, equipo, importe, activo]) =>
    `(${id}, '${nombre}', ${equipo}, ${importe ?? 'NULL'}, ${activo})`,
  ).join(',\n  ');
  const tables = `datos(id, nombre, equipo, importe, activo) AS (VALUES\n  ${rows}\n),\nequipos(id, area, region_id) AS (VALUES (1, 'Operaciones', 1), (2, 'Ventas', 1), (3, 'Soporte', 2)),\nregiones(id, region) AS (VALUES (1, 'Norte'), (2, 'Sur'))`;
  return renamed ? renameInput(tables) : tables;
}

const exampleName: Record<string, string> = {
  datos: 'pedidos', id: 'folio', nombre: 'cliente', equipo: 'sucursal', importe: 'monto', activo: 'vigente',
  equipos: 'sucursales', area: 'local', regiones: 'zonas', region_id: 'zona_id', region: 'zona',
};

function renameInput(value: string): string {
  return value.replace(/\b\w+\b/g, (word) => exampleName[word] ?? word);
}

function exampleQuery(topic: Topic, index: number): string {
  const renamed = index === 0;
  const query = renamed ? renameInput(topic[3]) : topic[3];
  return `WITH RECURSIVE ${fixtureTables(index, renamed)},\nresultado AS (\n${query}\n)\nSELECT * FROM resultado;`;
}

function harness(index: number): string {
  return `),\n${fixtureTables(index)}\nSELECT * FROM resultado;`;
}

const practicePrefix = 'WITH RECURSIVE resultado AS (';

function output(key: string): string {
  const value = sqlOutputs[key];
  if (value === undefined) throw new Error(`Missing expected SQL output for ${key}`);
  return value;
}

type Stage = { title: string; directions: string; edit: 'focus' | 'select' | 'all' };
const stages: Stage[] = [
  { title: 'Completa la operación', directions: 'Sustituye `____` por la parte que falta en la consulta.', edit: 'focus' },
  { title: 'Reconstruye la proyección', directions: 'Reemplaza `____` por las columnas y expresiones de salida requeridas. Comprueba también las filas que conserva el resto de la consulta.', edit: 'select' },
  { title: 'Resuelve un lote nuevo', directions: 'Escribe una consulta completa que funcione con estos registros y con otros lotes de la misma estructura.', edit: 'all' },
  { title: 'Comprueba los casos límite', directions: 'Implementa la consulta completa y revisa qué ocurre si aparecen empates, estados distintos o importes ausentes.', edit: 'all' },
];

function task(key: string, topic: Topic, index: number, stage: Stage, outputKey = key) {
  const [goal, concept, pitfall, query, focus] = topic;
  const projection = query.match(/\bSELECT (.+?) FROM (?:datos\b|activos\b|ranking\b)/)?.[1] ?? focus;
  const slot = stage.edit === 'all' ? query : stage.edit === 'focus' ? focus : projection;
  const sampleRows = fixtures[index].map((row) => row.map((cell) => cell ?? 'NULL').join(' | '));
  const joins = query.includes('equipos')
    ? '\n\n`equipos(id, area, region_id)` contiene Operaciones (1, Norte), Ventas (2, Norte) y Soporte (3, Sur). El equipo 9 no figura en el catálogo. `regiones` tiene columnas `id, region`.'
    : '';
  const result = practical(
    key,
    stage.title,
    `${goal} ${stage.directions} Escribe la consulta sin punto y coma final.\n\nFilas de \`datos(id, nombre, equipo, importe, activo)\` en este lote:\n\n${sampleRows.map((row) => `\`${row}\``).join('\n\n')}${joins}`,
    stage.edit === 'focus' ? concept : pitfall,
    stage.edit === 'all' ? '__ANSWER__' : query.replace(slot, '__ANSWER__'),
    slot,
    output(`${outputKey}-muestra`),
  );
  return {
    ...result,
    initialCode: stage.edit === 'all' ? '-- Escribe tu consulta aquí\nSELECT ____ FROM datos' : result.initialCode,
    hiddenValidation: {
      prefixCode: practicePrefix,
      sampleHarness: harness(index),
      hiddenHarness: harness(7),
      hiddenExpectedOutput: output(`${outputKey}-oculto`),
    },
  };
}

function examples(key: string, topic: Topic) {
  if (key === 'u1-l1') {
    return [
      { id: 'ejemplo-1', title: 'Tu primera consulta', explanation: 'Una consulta puede devolver un valor sin leer una tabla. AS pone nombre a la columna.', code: 'SELECT 1 AS resultado;', expectedOutput: 'resultado\n1' },
      { id: 'ejemplo-2', title: 'Calcula un valor', explanation: 'SELECT también evalúa expresiones. Multiplica ambos números y devuelve el resultado bajo el alias total.', code: 'SELECT 2 * 3 AS total;', expectedOutput: 'total\n6' },
    ];
  }
  return [0, 1].map((index) => ({
    id: `ejemplo-${index + 1}`,
    title: index === 0 ? 'Consulta de pedidos' : 'Comprueba con otro lote',
    explanation: index === 0 ? topic[1] : topic[2],
    code: exampleQuery(topic, index),
    expectedOutput: output(`${key}-ejemplo-${index + 1}`),
  }));
}

function enrichLesson(lesson: LessonSeed, unit: SectionSeed, unitIndex: number, lessonIndex: number): LessonSeed {
  const topic = topics[unitIndex][lessonIndex];
  const key = lessonKey(unitIndex, lessonIndex);
  const reviewIndex = lessonIndex === 0 ? 1 : lessonIndex - 1;
  const [goal, explanation, pitfall] = topic;
  const exercises = stages.map((stage, index) => {
    const id = `${key}-p${index + 1}`;
    if (index !== 3) return task(id, topic, index + 2, stage);
    return task(id, topics[unitIndex][reviewIndex], index + 2, {
      ...stage,
      title: 'Aplica lo aprendido a otro informe',
    }, `${lessonKey(unitIndex, reviewIndex)}-p4`);
  });
  return {
    ...lesson,
    content: {
      theory: `${explanation}\n\n${pitfall}\n\nAntes de ejecutar el ejemplo, intenta anticipar las columnas y decide si el resultado tendrá una fila por registro, una fila por grupo o un único total.`,
      context: `${unit.concept.description} En esta lección usarás un lote reproducible para resolver una consulta concreta. ${goal}`,
      comparison: pitfall,
      instructions: exercises[0].prompt,
      initialCode: exercises[0].initialCode,
      expectedOutput: exercises[0].expectedOutput,
      examples: examples(key, topic),
      exercises,
    },
  };
}

type Theory = [prompt: string, correct: string, wrong1: string, wrong2: string, wrong3: string, explanation: string];

const theory: Theory[][] = [
  [
    ['¿Qué devuelve `SELECT importe * 2 AS doble FROM datos`?', 'Una columna calculada por cada fila.', 'Una actualización de la tabla.', 'Un total de todo el lote.', 'Una columna con los importes pares.', 'Una expresión en la proyección se evalúa en cada fila de entrada.'],
    ['¿Qué cláusula elige la relación de origen?', '`FROM`', '`AS`', '`ORDER BY`', '`WHERE`', '`FROM` identifica las tablas o relaciones de entrada.'],
    ['Un reporte solo necesita `nombre` y `equipo`. ¿Qué proyección cumple ese contrato?', '`SELECT nombre, equipo`', '`SELECT *`', '`SELECT equipo`', '`SELECT nombre, importe`', 'La lista de selección controla cuántas columnas salen y en qué orden aparecen.'],
    ['¿Cuál de estos predicados incluye el importe exactamente igual a 20?', '`importe >= 20`', '`importe > 20`', '`importe < 20`', '`importe <> 20`', '`>=` conserva valores mayores o iguales al límite.'],
    ['¿Qué filas selecciona `WHERE equipo = 1 AND activo`?', 'Las filas activas del equipo 1.', 'Todas las filas del equipo 1.', 'Todas las filas activas.', 'Las filas activas o del equipo 1.', 'Con `AND`, las dos condiciones deben ser verdaderas a la vez.'],
  ],
  [
    ['¿Qué cambia al agregar `ORDER BY id` antes de `LIMIT 2`?', 'Se especifica qué dos filas se devolverán.', 'Se fuerzan dos filas si hay una sola.', 'Se modifican los identificadores.', 'Se eliminan identificadores repetidos.', 'El orden garantiza que el recorte empieza por los identificadores más bajos.'],
    ['¿Cómo se desempata con `ORDER BY importe DESC, id ASC`?', 'Entre importes iguales, gana el menor identificador.', 'Entre importes iguales, gana el mayor identificador.', 'El primer criterio se ignora.', 'Los importes repetidos se eliminan.', 'El segundo criterio participa únicamente cuando el primero empata.'],
    ['¿Qué devuelve `SELECT DISTINCT equipo FROM datos`?', 'Una fila por valor distinto de equipo.', 'Un registro completo por equipo.', 'Una fila por registro original.', 'El número total de equipos.', '`DISTINCT` compara la proyección completa. Aquí solo se proyecta `equipo`.'],
    ['¿Cuántas filas salta `LIMIT 2 OFFSET 4`?', 'Cuatro.', 'Dos.', 'Seis.', 'Una.', '`OFFSET` indica cuántas filas se omiten antes de aplicar el tamaño de página.'],
    ['Para obtener el mayor importe activo, ¿en qué paso se descartan las filas inactivas?', 'En `WHERE`, antes de ordenar y limitar.', 'Después de aplicar `LIMIT`.', 'Mediante `ORDER BY` solamente.', 'Durante la proyección de `nombre`.', 'El ranking debe operar sobre los candidatos que ya pasaron el filtro.'],
  ],
  [
    ['¿Qué patrón selecciona nombres que terminan en `a`?', "`LIKE '%a'`", "`LIKE 'a%'`", "`LIKE '%a%'`", "`LIKE 'a_'`", 'El comodín al comienzo absorbe los caracteres que preceden a la última `a`.'],
    ['¿Qué longitud acepta `LIKE \'A__\'`?', 'Exactamente tres caracteres.', 'Uno o más caracteres.', 'Al menos tres caracteres.', 'Exactamente dos caracteres.', 'Cada `_` ocupa una posición, además de la `A` literal.'],
    ['¿Qué cambia `LOWER(nombre)` dentro de `SELECT`?', 'La representación del nombre en la salida.', 'El nombre guardado de cada registro.', 'La cantidad de filas.', 'La tabla seleccionada.', 'Las funciones en la proyección calculan resultados sin editar el origen.'],
    ['¿Qué comparación comprueba si falta un importe?', '`importe IS NULL`', '`importe = NULL`', '`importe = 0`', '`importe IN (NULL)`', 'La ausencia se comprueba con `IS NULL`. La igualdad con un nulo da un valor desconocido.'],
    ['¿Cuál es la diferencia entre `equipo IN (1, 3)` y `equipo BETWEEN 1 AND 3`?', 'Solo el intervalo también admite el equipo 2.', 'Solo `IN` también admite el equipo 2.', 'Los dos descartan el equipo 3.', 'Los dos admiten únicamente el equipo 2.', 'La lista contiene dos valores y el intervalo contiene todos los que quedan entre sus extremos incluidos.'],
  ],
  [
    ['Para obtener el nombre del equipo, ¿qué valores se deben comparar en el enlace?', '`datos.equipo` y `equipos.id`.', '`datos.id` y `equipos.id`.', '`datos.nombre` y `equipos.area`.', '`datos.importe` y `equipos.id`.', 'El número de equipo de la fila referencia el identificador del catálogo.'],
    ['¿Qué hace un `INNER JOIN` cuando falta el equipo en el catálogo?', 'Omite el registro sin coincidencia.', 'Devuelve el registro con un área nula.', 'Agrega automáticamente el equipo.', 'Devuelve todas las áreas.', 'La combinación interna solo devuelve pares que satisfacen el enlace.'],
    ['¿Qué área tiene una fila sin coincidencia en un `LEFT JOIN`?', '`NULL`', 'Una cadena vacía.', 'El primer nombre de área.', 'El número cero.', 'Las columnas del lado derecho quedan nulas cuando no se encuentra una fila.'],
    ['¿Qué clave relaciona `equipos` con `regiones`?', '`equipos.region_id = regiones.id`', '`equipos.id = regiones.id`', '`equipos.area = regiones.region`', '`datos.id = regiones.id`', '`region_id` es la referencia del equipo al catálogo de regiones.'],
    ['Después de un `LEFT JOIN`, ¿qué condición detecta registros sin equipo válido?', '`equipos.id IS NULL`', '`datos.id IS NULL`', '`equipos.id IS NOT NULL`', '`datos.equipo = 0`', 'Un id del lado derecho nulo indica que no se encontró una fila de catálogo.'],
  ],
  [
    ['Con importes `10, NULL, 0`, ¿cuánto devuelve `COUNT(importe)`?', '2', '3', '1', '10', 'Se cuentan valores conocidos. Cero es un valor conocido.'],
    ['Con importes `10, NULL, 0`, ¿cuánto devuelve `COUNT(*)`?', '3', '2', '1', '10', 'El asterisco cuenta filas sin revisar si las columnas son nulas.'],
    ['Con importes `10, NULL, 30`, ¿cuánto vale `AVG(importe)`?', '20', '13', '40', '30', 'Se promedian los dos importes conocidos, con una suma de 40 y un divisor de 2.'],
    ['¿Qué hace `MAX(importe)` por sí sola?', 'Devuelve el valor máximo.', 'Devuelve todas las filas con el máximo.', 'Devuelve el id de la primera fila.', 'Ordena todas las filas de mayor a menor.', 'El agregado produce un valor. Para obtener las filas completas se necesita otra operación.'],
    ['¿Cómo cuentas solo registros activos con importe superior a 20?', '`COUNT(*)` sobre filas filtradas por las dos condiciones.', '`COUNT(activo)` sin `WHERE`.', '`SUM(importe)` con `WHERE activo`.', '`COUNT(importe)` agrupado por `id` sin filtro.', 'Primero el filtro deja los registros que interesan. Después el agregado cuenta esas filas.'],
  ],
  [
    ['¿Qué representa cada fila tras `GROUP BY equipo`?', 'Un resumen de un equipo.', 'Un registro original.', 'Un estado de actividad.', 'Una relación sin duplicados de todos los campos.', 'El nivel de detalle del resultado coincide con la clave de grupo.'],
    ['¿Cuándo puede salir un equipo en dos filas al agrupar?', 'Si se agrupa por equipo y estado, y hay dos estados para ese equipo.', 'Si se usa `COUNT(*)` en lugar de `COUNT(importe)`.', 'Si dos equipos tienen el mismo total.', 'Si se ordena por equipo ascendente.', 'Cada par de equipo y estado constituye un grupo distinto.'],
    ['¿Qué cláusula conserva equipos con al menos dos registros?', '`HAVING COUNT(*) >= 2`', '`WHERE COUNT(*) >= 2`', '`LIMIT 2`', '`OFFSET 2`', 'La condición usa el conteo de cada grupo, que está disponible una vez agrupado.'],
    ['¿Dónde se excluyen los registros inactivos para obtener el total por equipo de los activos?', 'En `WHERE activo`, antes de `GROUP BY`.', 'En `ORDER BY activo`.', 'En `LIMIT`.', 'En la lista de alias de `SELECT`.', '`WHERE` cambia qué filas aportan importe al grupo.'],
    ['Un equipo tiene importes 18 y 22. ¿Pasa `HAVING SUM(importe) > 35`?', 'Sí, el total es 40.', 'No, ninguno de los importes supera 35.', 'No, porque 35 es el máximo permitido.', 'Sí, porque tiene exactamente dos filas.', 'El filtro compara el total del grupo, independientemente de los importes individuales.'],
  ],
  [
    ['¿Por qué usar `importe = (SELECT MAX(importe) FROM datos)`?', 'Para conservar todas las filas que empatan en el máximo.', 'Para conservar solo la primera fila.', 'Para actualizar los valores máximos.', 'Para agrupar los importes nulos.', 'Cada fila se compara con el máximo del conjunto, así que los empates satisfacen la condición.'],
    ['¿Qué importa al ordenar las ramas de `CASE`?', 'Se devuelve el resultado de la primera condición verdadera.', 'Se combinan los resultados de todas las ramas.', 'Solo se evalúa la última condición escrita.', 'El motor elige la rama que devuelve el valor mayor.', 'El orden resuelve casos que coinciden con más de una condición.'],
    ['¿Para qué sirve `PARTITION BY equipo` en `ROW_NUMBER()`?', 'Para reiniciar la numeración dentro de cada equipo.', 'Para sumar los importes de cada equipo.', 'Para reducir el resultado a una fila por equipo.', 'Para cambiar el orden final de toda la consulta.', 'La ventana calcula posiciones de forma independiente dentro de cada partición.'],
    ['¿Dónde puede filtrarse `puesto = 1` si `puesto` se calculó con una ventana?', 'En la consulta exterior que lee el resultado de la ventana.', 'En el `WHERE` de la misma proyección que define `puesto`.', 'En la cláusula `PARTITION BY` como filtro de filas.', 'En un `LIMIT 1` global.', 'El `WHERE` interior se evalúa antes de la ventana. La consulta exterior puede leer la posición ya calculada.'],
    ['¿Qué filas cubre `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`?', 'Las filas desde el inicio de la partición hasta la actual.', 'Todas las filas de todas las particiones.', 'Solo la fila siguiente.', 'La fila actual y las posteriores.', 'Con el orden de ventana, ese marco permite calcular un acumulado por fila.'],
  ],
];

function lessonKey(unitIndex: number, lessonIndex: number): string {
  return `u${unitIndex + 1}-l${lessonIndex + 1}`;
}

const examTopics: [number, number][] = [[3, 5], [4, 5], [3, 4], [3, 5], [2, 4], [2, 4], [7, 8]];

export function enrichSqlCurriculum(seed: LanguageSeed): LanguageSeed {
  seed.sections[6].concept.description = 'Combina subconsultas, CTE y funciones de ventana para construir informes con rankings y acumulados.';
  seed.sections[6].lessons.push(...advanced.map(({ title }) => ({
    title,
    type: LessonType.EXERCISE_FREE,
    xpReward: 35,
    content: { instructions: '', initialCode: '' },
  })));
  seed.sections.forEach((unit, unitIndex) => {
    if (unit.lessons.length !== topics[unitIndex].length) {
      throw new Error(`SQL unit ${unitIndex + 1} has a mismatched lesson list`);
    }
    unit.lessons = unit.lessons.map((lesson, index) => enrichLesson(lesson, unit, unitIndex, index));
    unit.exam = {
      title: `Examen · ${unit.concept.title}`,
      description: 'Interpreta resultados de consultas y construye dos informes que también se comprueban con datos nuevos.',
      theoryQuestions: theory[unitIndex].map(([prompt, answer, a, b, c, explanation], index) =>
        question(`pregunta-${index + 1}`, prompt, answer, [a, b, c], explanation),
      ),
      practicalTasks: examTopics[unitIndex].map((lessonIndex, index) => task(
        `u${unitIndex + 1}-examen-${index + 1}`,
        topics[unitIndex][lessonIndex],
        6 - index,
        { ...stages[2], title: index === 0 ? 'Construye el informe' : 'Verifica las filas del informe' },
      )),
    };
  });
  return seed;
}
