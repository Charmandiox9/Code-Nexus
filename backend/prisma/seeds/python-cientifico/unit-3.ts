import { exercise, makeUnit, question, practical } from './builder';

export const unit3 = makeUnit(3, {
  slug: 'analisis-con-pandas', title: 'Análisis tabular con Pandas',
  description: 'Construye tablas científicas, filtra y limpia datos, agrega grupos y combina mediciones.',
  examXp: 120,
  lessons: [
    {
      title: 'Series, DataFrame e índices', xp: 55,
      context: 'Un registro experimental reúne identificadores, temperaturas y unidades; DataFrame mantiene esas columnas alineadas.',
      theory: 'Una `Series` es una columna etiquetada y un `DataFrame` organiza columnas con un índice compartido. `.loc` selecciona por etiquetas; `.iloc` selecciona por posición. `shape`, `dtypes` y `describe()` permiten revisar dimensiones, tipos y distribución antes de calcular. Conviene fijar el índice cuando una columna identifica cada observación.',
      comparison: 'Las listas y diccionarios sirven para colecciones pequeñas, pero pandas alinea por etiquetas y facilita operaciones tabulares. No confundas el nombre de una etiqueta con su posición numérica.',
      tasks: [
        exercise('Crear una Serie', 'Crea una Serie con `[2, 4, 6]` y muestra su suma.', 'Usa `pd.Series` y `.sum()`.', 'import pandas as pd\n# Crea y resume la serie\n', 'import pandas as pd\ns = pd.Series([2, 4, 6])\nprint(int(s.sum()))', '12'),
        exercise('Inspeccionar forma', 'Crea un DataFrame con temperaturas `[18, 20, 22]` y estaciones `A`, `B`, `C`; muestra su forma.', 'Pasa un diccionario a `pd.DataFrame`.', 'import pandas as pd\n# Construye la tabla\n', 'import pandas as pd\ndf = pd.DataFrame({"estacion": ["A", "B", "C"], "temperatura": [18, 20, 22]})\nprint(df.shape)', '(3, 2)'),
        exercise('Seleccionar por etiqueta', 'Con índices `sur` y `norte` y valores `[12, 25]`, muestra el valor de `norte` usando `.loc`.', 'Indica el índice al construir la Serie.', 'import pandas as pd\ns = pd.Series([12, 25], index=["sur", "norte"])\n# Selecciona por etiqueta\n', 'import pandas as pd\ns = pd.Series([12, 25], index=["sur", "norte"])\nprint(int(s.loc["norte"]))', '25'),
        exercise('Seleccionar por posición', 'Crea una tabla de dos filas y muestra la segunda fila usando `.iloc` como lista.', 'Selecciona `iloc[1]` y convierte el escalar NumPy a `int` nativo.', 'import pandas as pd\ndf = pd.DataFrame({"sensor": ["A", "B"], "valor": [3, 7]})\n# Selecciona la fila por posición\n', 'import pandas as pd\ndf = pd.DataFrame({"sensor": ["A", "B"], "valor": [3, 7]})\nfila = df.iloc[1]\nprint([fila["sensor"], int(fila["valor"])])', "['B', 7]"),
      ],
    },
    {
      title: 'Filtros, columnas calculadas y ordenamiento', xp: 60,
      context: 'Un informe operativo debe conservar las mediciones que cumplen límites y ordenar los resultados con una regla reproducible.',
      theory: 'Los filtros booleanos de pandas devuelven filas completas que satisfacen la condición. Para combinar condiciones usa `&` o `|` con paréntesis. Una columna calculada puede combinar columnas existentes de forma vectorizada; `sort_values` ordena explícitamente por columna y dirección. Usa `reset_index` solo cuando necesites convertir la etiqueta del índice en una columna normal.',
      comparison: 'Ordenar por el índice no equivale a ordenar por una columna de mediciones. Si los valores empatan, agrega una segunda clave para que la salida tenga un orden determinista.',
      tasks: [
        exercise('Filtrar mediciones válidas', 'Con lecturas `[8, 15, 22]`, muestra solo las que superan 10.', 'Usa la máscara `df[ df["lectura"] > 10 ]`.', 'import pandas as pd\ndf = pd.DataFrame({"lectura": [8, 15, 22]})\n# Filtra las lecturas\n', 'import pandas as pd\ndf = pd.DataFrame({"lectura": [8, 15, 22]})\nprint(df.loc[df["lectura"] > 10, "lectura"].tolist())', '[15, 22]'),
        exercise('Combinar límites', 'Selecciona valores entre 5 y 12, inclusive, de `[3, 5, 9, 12, 16]`.', 'Combina máscaras con paréntesis.', 'import pandas as pd\ndf = pd.DataFrame({"valor": [3, 5, 9, 12, 16]})\n# Filtra el rango inclusivo\n', 'import pandas as pd\ndf = pd.DataFrame({"valor": [3, 5, 9, 12, 16]})\nm = (df["valor"] >= 5) & (df["valor"] <= 12)\nprint(df.loc[m, "valor"].tolist())', '[5, 9, 12]'),
        exercise('Calcular una columna', 'Convierte milímetros `[10, 20]` a centímetros en una columna `cm` y muestra la lista.', 'Divide por 10.', 'import pandas as pd\ndf = pd.DataFrame({"mm": [10, 20]})\n# Calcula centímetros\n', 'import pandas as pd\ndf = pd.DataFrame({"mm": [10, 20]})\ndf["cm"] = df["mm"] / 10\nprint(df["cm"].tolist())', '[1.0, 2.0]'),
        exercise('Ordenar una tabla', 'Ordena sensores `B`, `A` con valores `[2, 1]` por `sensor` y muestra la columna ordenada.', 'Usa `sort_values("sensor")`.', 'import pandas as pd\ndf = pd.DataFrame({"sensor": ["B", "A"], "valor": [2, 1]})\n# Ordena por etiqueta\n', 'import pandas as pd\ndf = pd.DataFrame({"sensor": ["B", "A"], "valor": [2, 1]})\nprint(df.sort_values("sensor")["sensor"].tolist())', "['A', 'B']"),
      ],
    },
    {
      title: 'Limpieza: nulos, tipos y duplicados', xp: 65,
      context: 'Los datos de laboratorio pueden incluir lecturas faltantes, textos numéricos y filas repetidas que sesgan un resumen.',
      theory: '`isna()` localiza valores faltantes, `fillna()` aplica una política de imputación y `dropna()` elimina filas o columnas según el análisis. `astype` convierte tipos cuando la entrada está validada. `drop_duplicates` conserva una sola observación repetida; define `subset` si la unicidad depende de columnas concretas. Documenta la decisión para no ocultar datos inválidos.',
      comparison: 'Rellenar con cero no es equivalente a ignorar un dato: puede cambiar medias y modelos. Convierte primero con reglas explícitas y compara la cantidad de filas antes y después de limpiar.',
      tasks: [
        exercise('Contar faltantes', 'Cuenta los valores faltantes en `resultado` de `[1.0, None, 3.0]`.', 'Usa `isna().sum()`.', 'import pandas as pd\ndf = pd.DataFrame({"resultado": [1.0, None, 3.0]})\n# Cuenta faltantes\n', 'import pandas as pd\ndf = pd.DataFrame({"resultado": [1.0, None, 3.0]})\nprint(int(df["resultado"].isna().sum()))', '1'),
        exercise('Imputar una lectura', 'Rellena con la mediana el valor ausente de `[2.0, None, 6.0]` y muestra la lista.', 'La mediana de los valores disponibles es 4.', 'import pandas as pd\ns = pd.Series([2.0, None, 6.0])\n# Imputa la mediana\n', 'import pandas as pd\ns = pd.Series([2.0, None, 6.0])\ns = s.fillna(s.median())\nprint(s.tolist())', '[2.0, 4.0, 6.0]'),
        exercise('Convertir unidades numéricas', 'Convierte `"12"` y `"15"` a enteros y muestra su suma.', 'Usa `.astype(int)`.', 'import pandas as pd\ns = pd.Series(["12", "15"])\n# Convierte y suma\n', 'import pandas as pd\ns = pd.Series(["12", "15"])\nprint(int(s.astype(int).sum()))', '27'),
        exercise('Eliminar filas repetidas', 'De `["A", "A", "B"]`, elimina duplicados y muestra las etiquetas únicas.', 'Usa `drop_duplicates()`.', 'import pandas as pd\ns = pd.Series(["A", "A", "B"])\n# Quita duplicados\n', 'import pandas as pd\ns = pd.Series(["A", "A", "B"])\nprint(s.drop_duplicates().tolist())', "['A', 'B']"),
      ],
    },
    {
      title: 'Agrupaciones, pivotes y combinación de tablas', xp: 70,
      context: 'Los informes experimentales comparan promedios por tratamiento y unen metadatos con mediciones usando claves verificables.',
      theory: '`groupby` divide filas por una o varias claves y permite agregar con `agg` o una reducción. `pivot_table` convierte categorías en columnas y requiere definir explícitamente el agregador. `merge` combina tablas mediante claves, mientras `concat` apila observaciones con columnas compatibles. Verifica claves duplicadas y el tipo de unión para evitar multiplicar filas de manera inesperada.',
      comparison: '`merge` cruza registros por una clave; `concat` añade filas o columnas por etiquetas. Una agrupación con orden explícito hace que las salidas de informes sean repetibles.',
      tasks: [
        exercise('Promedio por grupo', 'Calcula el promedio de `valor` por `zona` para norte `[2, 4]` y sur `[6]`.', 'Usa `groupby("zona")["valor"].mean()` y ordena el índice.', 'import pandas as pd\ndf = pd.DataFrame({"zona": ["norte", "norte", "sur"], "valor": [2, 4, 6]})\n# Agrupa y muestra como diccionario\n', 'import pandas as pd\ndf = pd.DataFrame({"zona": ["norte", "norte", "sur"], "valor": [2, 4, 6]})\nprint(df.groupby("zona")["valor"].mean().to_dict())', "{'norte': 3.0, 'sur': 6.0}"),
        exercise('Agregar varias métricas', 'Para `[2, 4, 6]`, muestra conteo y máximo de una columna `lectura`.', 'Usa `.agg(["count", "max"])`.', 'import pandas as pd\ns = pd.Series([2, 4, 6], name="lectura")\n# Agrega métricas\n', 'import pandas as pd\ns = pd.Series([2, 4, 6], name="lectura")\nprint(s.agg(["count", "max"]).tolist())', '[3, 6]'),
        exercise('Unir metadatos', 'Une mediciones de sensores `A`, `B` con áreas `A: norte`, `B: sur`; muestra las áreas.', 'Usa `merge` con la columna `sensor`.', 'import pandas as pd\nmediciones = pd.DataFrame({"sensor": ["A", "B"], "valor": [3, 7]})\nareas = pd.DataFrame({"sensor": ["A", "B"], "area": ["norte", "sur"]})\n# Combina las tablas\n', 'import pandas as pd\nmediciones = pd.DataFrame({"sensor": ["A", "B"], "valor": [3, 7]})\nareas = pd.DataFrame({"sensor": ["A", "B"], "area": ["norte", "sur"]})\nprint(mediciones.merge(areas, on="sensor")["area"].tolist())', "['norte', 'sur']"),
        exercise('Crear una tabla pivote', 'Calcula el total por estación para `A: 2, 3` y `B: 4` con `pivot_table`.', 'Define `index`, `values` y `aggfunc="sum"`.', 'import pandas as pd\ndf = pd.DataFrame({"estacion": ["A", "A", "B"], "valor": [2, 3, 4]})\n# Crea la tabla pivote\n', 'import pandas as pd\ndf = pd.DataFrame({"estacion": ["A", "A", "B"], "valor": [2, 3, 4]})\np = df.pivot_table(index="estacion", values="valor", aggfunc="sum")\nprint(p["valor"].to_dict())', "{'A': 5, 'B': 4}"),
      ],
    },
  ],
  theoryQuestions: [
    question(3, 1, '¿Qué selecciona `.loc`?', ['Por etiquetas', 'Solo por posición entera', 'Por tipo de dato', 'Por valor máximo'], 0, '`.loc` selecciona usando etiquetas del índice o nombres de columna.'),
    question(3, 2, '¿Qué operador combina máscaras booleanas de pandas?', ['`and`', '`&` con condiciones agrupadas', '`&&`', '`xor` siempre'], 1, 'Las máscaras se combinan con operadores bit a bit y paréntesis.'),
    question(3, 3, '¿Qué hace `dropna()` por defecto en un DataFrame?', ['Elimina filas con datos faltantes', 'Reemplaza faltantes por cero', 'Duplica las filas', 'Cambia texto a números'], 0, 'La operación elimina filas con valores ausentes por defecto.'),
    question(3, 4, '¿Qué diferencia principal hay entre `merge` y `concat`?', ['`merge` cruza por claves; `concat` apila ejes', 'Son exactamente iguales', '`concat` solo agrupa números', '`merge` ordena columnas'], 0, '`merge` combina mediante claves; `concat` concatena por filas o columnas.'),
    question(3, 5, '¿Qué debe definirse en un `pivot_table` para resumir datos?', ['Una agregación', 'Un compilador', 'Una ruta de archivo', 'Un índice aleatorio'], 0, 'Una tabla pivote necesita una función agregadora para los valores.'),
    question(3, 6, '¿Por qué se revisan claves duplicadas antes de un `merge`?', ['Pueden multiplicar filas del resultado', 'Cambian automáticamente el dtype', 'Eliminan columnas', 'Impiden crear DataFrames'], 0, 'Una clave repetida puede producir combinaciones múltiples.'),
  ],
  practicalTasks: [
    practical(3, 1, 'Resumen de estaciones', 'Con estaciones `B, A, A` y lecturas `8, 2, 4`, calcula el promedio ordenado por estación y muéstralo como diccionario.', 'Usa `groupby` y `.mean()`.', 'import pandas as pd\ndf = pd.DataFrame({"estacion": ["B", "A", "A"], "lectura": [8, 2, 4]})\n# Resume por estación\n', 'import pandas as pd\ndf = pd.DataFrame({"estacion": ["B", "A", "A"], "lectura": [8, 2, 4]})\nprint(df.groupby("estacion")["lectura"].mean().sort_index().to_dict())', "{'A': 3.0, 'B': 8.0}"),
    practical(3, 2, 'Limpiar y unir muestras', 'Elimina el valor faltante de `[2, None, 6]`, crea índices `A, B`, une metadatos `A:norte, B:sur` y muestra el número de filas limpias.', 'Aplica `dropna` antes de combinar.', 'import pandas as pd\n# Prepara las tablas y cuenta registros\n', 'import pandas as pd\nmed = pd.DataFrame({"sensor": ["A", "B"], "valor": [2.0, None]})\nmed = med.dropna()\nmeta = pd.DataFrame({"sensor": ["A", "B"], "zona": ["norte", "sur"]})\nprint(len(med.merge(meta, on="sensor")))', '1'),
  ],
});
