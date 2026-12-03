import { exercise, makeUnit, question, practical } from './builder';

const plotPrefix = 'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n';

export const unit7 = makeUnit(7, {
  slug: 'flujo-cientifico-reproducible', title: 'Flujo científico reproducible',
  description: 'Lee y escribe archivos controlados, analiza series temporales y presenta conclusiones reproducibles con un modelo y una figura.',
  examXp: 160,
  lessons: [
    {
      title: 'Lectura y escritura CSV/JSON en el workspace', xp: 85,
      context: 'Los resultados del análisis deben poder guardarse y volver a leerse usando rutas relativas en el entorno temporal.',
      theory: 'Pandas escribe CSV con `to_csv` y lee con `read_csv`; define `index=False` para no exportar una columna de índice accidental. JSON conserva estructuras anidadas y puede generarse con la biblioteca estándar. En el sandbox usa nombres de archivo relativos y datos de tamaño acotado: el worker crea el directorio efímero y lo elimina al terminar. Revisa tipos después de cargar los datos.',
      comparison: 'CSV es tabular e interoperable, pero no conserva tipos complejos ni metadatos; JSON admite listas y objetos, aunque requiere un esquema acordado. Nunca construyas rutas de salida desde entradas absolutas del usuario.',
      tasks: [
        exercise('Guardar una tabla CSV', 'Escribe una tabla con sensores A y B y valores 2 y 5 en `datos.csv` sin índice; lee el archivo e imprime el total.', 'Usa `to_csv` y `read_csv`.', 'import pandas as pd\ndf = pd.DataFrame({"sensor": ["A", "B"], "valor": [2, 5]})\n# Guarda y vuelve a leer la tabla\n', 'import pandas as pd\ndf = pd.DataFrame({"sensor": ["A", "B"], "valor": [2, 5]})\ndf.to_csv("datos.csv", index=False)\nprint(int(pd.read_csv("datos.csv")["valor"].sum()))', '7'),
        exercise('Serializar un resumen JSON', 'Guarda `{"muestras": 3, "unidad": "C"}` en `resumen.json`, léelo y muestra la unidad.', 'Usa `json.dump` y `json.load`.', 'import json\ndatos = {"muestras": 3, "unidad": "C"}\n# Guarda, carga e imprime la unidad\n', 'import json\ndatos = {"muestras": 3, "unidad": "C"}\nwith open("resumen.json", "w", encoding="utf-8") as archivo:\n    json.dump(datos, archivo)\nwith open("resumen.json", encoding="utf-8") as archivo:\n    print(json.load(archivo)["unidad"])', 'C'),
        exercise('Exportar sin columna índice', 'Escribe y carga una tabla de dos columnas; muestra los nombres de columna en una lista.', 'Usa `index=False` en `to_csv`.', 'import pandas as pd\ndf = pd.DataFrame({"dia": [1], "lluvia": [4.5]})\n# Exporta y carga de nuevo\n', 'import pandas as pd\ndf = pd.DataFrame({"dia": [1], "lluvia": [4.5]})\ndf.to_csv("lluvia.csv", index=False)\nprint(pd.read_csv("lluvia.csv").columns.tolist())', "['dia', 'lluvia']"),
        exercise('Guardar valores numéricos', 'Escribe `[1, 2, 3]` en `valores.csv`, vuelve a cargar el archivo y muestra la media.', 'Crea un DataFrame y usa `read_csv`.', 'import pandas as pd\n# Persiste y resume los valores\n', 'import pandas as pd\npd.DataFrame({"valor": [1, 2, 3]}).to_csv("valores.csv", index=False)\ndf = pd.read_csv("valores.csv")\nprint(float(df["valor"].mean()))', '2.0'),
      ],
    },
    {
      title: 'Series temporales, ventanas móviles y variaciones', xp: 90,
      context: 'Una secuencia diaria de lecturas permite suavizar ruido corto y detectar cambios porcentuales.',
      theory: '`to_datetime` convierte textos a timestamps y permite ordenar observaciones temporalmente. `rolling(window=n)` calcula estadísticas móviles usando una ventana; por defecto, la ventana solo produce resultado cuando tiene suficientes observaciones. `pct_change(fill_method=None)` calcula cambio relativo entre períodos consecutivos. Asegura orden temporal y decide explícitamente cómo presentar el primer valor, que no tiene período previo.',
      comparison: 'Una media acumulada incorpora todos los valores anteriores; una ventana móvil usa solo los últimos `n`. El cambio porcentual es relativo y puede ser indefinido si el valor anterior es cero.',
      tasks: [
        exercise('Convertir fechas', 'Convierte dos fechas ISO a datetime y muestra el año-mes de cada una.', 'Aplica `.dt.strftime("%Y-%m")`.', 'import pandas as pd\ndf = pd.DataFrame({"fecha": ["2026-01-02", "2026-02-03"]})\n# Convierte y formatea las fechas\n', 'import pandas as pd\ndf = pd.DataFrame({"fecha": ["2026-01-02", "2026-02-03"]})\ndf["fecha"] = pd.to_datetime(df["fecha"])\nprint(df["fecha"].dt.strftime("%Y-%m").tolist())', "['2026-01', '2026-02']"),
        exercise('Media móvil de dos días', 'Para `[2, 4, 6]`, calcula la media móvil de ventana 2 y rellena el primer resultado con cero.', 'Usa `rolling(2).mean().fillna(0)`.', 'import pandas as pd\ns = pd.Series([2.0, 4.0, 6.0])\n# Calcula y muestra la media móvil\n', 'import pandas as pd\ns = pd.Series([2.0, 4.0, 6.0])\nprint(s.rolling(2).mean().fillna(0).tolist())', '[0.0, 3.0, 5.0]'),
        exercise('Cambio porcentual', 'Calcula el cambio porcentual de `[10, 15, 30]`, reemplaza el primer NaN por cero y muestra porcentajes.', 'Multiplica por 100 y usa `fillna(0)`.', 'import pandas as pd\ns = pd.Series([10.0, 15.0, 30.0])\n# Calcula variaciones porcentuales\n', 'import pandas as pd\ns = pd.Series([10.0, 15.0, 30.0])\nprint((s.pct_change(fill_method=None).fillna(0) * 100).tolist())', '[0.0, 50.0, 100.0]'),
        exercise('Orden temporal antes del cálculo', 'Ordena fechas `2026-02-01`, `2026-01-01` y muestra los meses en orden cronológico.', 'Convierte a datetime y usa `sort_values`.', 'import pandas as pd\ndf = pd.DataFrame({"fecha": ["2026-02-01", "2026-01-01"]})\n# Ordena cronológicamente\n', 'import pandas as pd\ndf = pd.DataFrame({"fecha": ["2026-02-01", "2026-01-01"]})\ndf["fecha"] = pd.to_datetime(df["fecha"])\nprint(df.sort_values("fecha")["fecha"].dt.strftime("%Y-%m").tolist())', "['2026-01', '2026-02']"),
      ],
    },
    {
      title: 'Proyecto integrador: limpiar, modelar y comunicar', xp: 110,
      context: 'Un flujo reproducible combina limpieza, ajuste de modelo, evaluación numérica y una visualización legible en un informe guardado.',
      theory: 'Un pipeline debe preservar una secuencia auditable: cargar datos, validar tipos, tratar faltantes, estimar parámetros, calcular métricas y guardar resultados. Fija semillas antes de generar datos sintéticos y registra transformaciones. Separa preparación, modelo y evaluación para poder comparar resultados. Genera la figura con `Agg`, guarda el PNG en el workspace y cierra cada objeto gráfico.',
      comparison: 'Un notebook exploratorio puede mantener estado oculto; un script reproducible declara entradas, semilla y salidas. No reportes solo un gráfico: agrega una métrica cuantitativa y conserva la procedencia de los datos.',
      tasks: [
        exercise('Limpiar antes de ajustar', 'Elimina la fila faltante de `[1, None, 3]` y muestra la media limpia.', 'Usa `dropna()`.', 'import pandas as pd\ns = pd.Series([1.0, None, 3.0])\n# Limpia y resume\n', 'import pandas as pd\ns = pd.Series([1.0, None, 3.0])\nprint(float(s.dropna().mean()))', '2.0'),
        exercise('Ajustar una recta', 'Ajusta una recta a `[1, 3, 5]` frente a `[2, 6, 10]` y muestra pendiente e intercepto.', 'Usa `curve_fit` con modelo `a*x+b`.', 'import numpy as np\nfrom scipy.optimize import curve_fit\n# Estima los parámetros del modelo\n', 'import numpy as np\nfrom scipy.optimize import curve_fit\nf = lambda x, a, b: a * x + b\np, _ = curve_fit(f, [1, 3, 5], [2, 6, 10])\nprint([round(float(v), 2) for v in p])', '[2.0, 0.0]'),
        exercise('Graficar el ajuste', 'Grafica observaciones `[1,3,5]` con valores `[2,6,10]` junto con la recta `y=2x`, guarda `plot.png` e imprime el número de series dibujadas.', 'Usa scatter para puntos y plot para la recta.', `${plotPrefix}import numpy as np\nx = np.array([1, 3, 5])\ny = np.array([2, 6, 10])\n# Dibuja y exporta\n`, `${plotPrefix}import numpy as np\nx = np.array([1, 3, 5])\ny = np.array([2, 6, 10])\nfig, ax = plt.subplots()\nax.scatter(x, y, label="observaciones")\nax.plot(x, 2 * x, label="ajuste")\nax.legend()\nfig.savefig("plot.png")\nprint(len(ax.lines))\nplt.close(fig)`, '1', undefined, true),
        exercise('Guardar un resumen científico', 'Guarda un diccionario con pendiente 2.0 y `n=3` en JSON; vuelve a leerlo y muestra `n`.', 'Usa `json.dump` y `json.load`.', 'import json\nresumen = {"pendiente": 2.0, "n": 3}\n# Persiste el resumen\n', 'import json\nresumen = {"pendiente": 2.0, "n": 3}\nwith open("informe.json", "w", encoding="utf-8") as f:\n    json.dump(resumen, f)\nwith open("informe.json", encoding="utf-8") as f:\n    print(json.load(f)["n"])', '3'),
      ],
    },
  ],
  theoryQuestions: [
    question(7, 1, '¿Por qué se suele usar `index=False` al exportar CSV?', ['Para evitar una columna de índice no deseada', 'Para borrar el DataFrame', 'Para ordenar filas', 'Para convertir texto a JSON'], 0, 'El índice solo debe exportarse cuando forma parte del formato esperado.'),
    question(7, 2, '¿Qué devuelve `pd.to_datetime`?', ['Valores temporales interpretables por pandas', 'Una imagen', 'Una matriz inversa', 'Una semilla aleatoria'], 0, 'La conversión permite ordenar fechas y extraer partes del calendario.'),
    question(7, 3, '¿Cuándo aparece el primer NaN de una ventana rolling?', ['Antes de acumular el tamaño de ventana requerido', 'Siempre al final', 'En todas las filas', 'Nunca'], 0, 'Una ventana completa no está disponible hasta reunir suficientes observaciones.'),
    question(7, 4, '¿Qué compara `pct_change`?', ['Cada valor con el periodo anterior', 'Cada fecha con el año cero', 'Solo los máximos', 'Las etiquetas de columna'], 0, 'El cambio porcentual usa el valor previo como referencia.'),
    question(7, 5, '¿Qué aporta fijar la semilla de un flujo científico?', ['Resultados de simulación reproducibles', 'Que los datos sean verdaderos', 'Evitar todos los errores', 'Aumentar la precisión del sensor'], 0, 'La semilla fija el flujo pseudoaleatorio para repetir el experimento computacional.'),
    question(7, 6, '¿Qué prácticas ayudan a reproducir una visualización?', ['Backend Agg, ruta relativa, metadatos y cerrar figuras', 'Usar una ruta absoluta arbitraria', 'Dejar figuras abiertas', 'Depender de un display'], 0, 'Agg y salidas del workspace evitan dependencia de GUI y permiten verificar el artefacto.'),
  ],
  practicalTasks: [
    practical(7, 1, 'Reproducir un ajuste de calibración', 'Ajusta `y=3x+1` para x `[0,1,2]`, guarda una figura de observaciones y modelo en `plot.png`, e imprime los coeficientes redondeados.', 'Usa `polyfit`, `plot` y `savefig` con ruta relativa.', `${plotPrefix}import numpy as np\nx = np.array([0, 1, 2])\ny = np.array([1, 4, 7])\n# Ajusta y exporta\n`, `${plotPrefix}import numpy as np\nx = np.array([0, 1, 2])\ny = np.array([1, 4, 7])\nc = np.polyfit(x, y, 1)\nfig, ax = plt.subplots()\nax.scatter(x, y)\nax.plot(x, np.polyval(c, x))\nfig.savefig("plot.png")\nprint([round(float(v), 2) for v in c])\nplt.close(fig)`, '[3.0, 1.0]', true),
    practical(7, 2, 'Exportar una serie temporal', 'Ordena fechas `2026-03-01`, `2026-01-01`, `2026-02-01`, calcula promedio móvil de ventana 2 para valores `[6,2,4]`, y muestra los valores en orden temporal, con primer NaN reemplazado por cero.', 'Ordena las filas antes de aplicar `rolling(2).mean()`.', 'import pandas as pd\n# Organiza las fechas y calcula la ventana\n', 'import pandas as pd\ndf = pd.DataFrame({"fecha": ["2026-03-01", "2026-01-01", "2026-02-01"], "valor": [6.0, 2.0, 4.0]})\ndf["fecha"] = pd.to_datetime(df["fecha"])\ndf = df.sort_values("fecha")\nprint(df["valor"].rolling(2).mean().fillna(0).tolist())', '[0.0, 3.0, 5.0]'),
  ],
});
