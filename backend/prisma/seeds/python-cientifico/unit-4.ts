import { exercise, makeUnit, question, practical } from './builder';

const plotPrefix = 'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n';

export const unit4 = makeUnit(4, {
  slug: 'visualizacion-matplotlib', title: 'Visualización científica con Matplotlib',
  description: 'Diseña figuras reproducibles con Figure y Axes, gráficos legibles, paneles múltiples y exportación PNG segura.',
  examXp: 120,
  lessons: [
    {
      title: 'Figure, Axes y exportación en backend Agg', xp: 60,
      context: 'Un análisis por lotes debe producir gráficas guardadas en archivos, incluso cuando el contenedor no tiene pantalla.',
      theory: '`Figure` es el lienzo completo y `Axes` representa una región que contiene datos, título, etiquetas y leyenda. `plt.subplots()` devuelve ambos objetos para mantener control explícito. El backend `Agg` renderiza sin interfaz gráfica. Guarda las figuras con una ruta relativa como `plot.png`, inspecciona metadatos para comprobar el resultado y llama a `plt.close(fig)` para liberar memoria.',
      comparison: 'La interfaz global `pyplot` es cómoda para prototipos; usar referencias `fig, ax` hace más predecible el trabajo con varias gráficas. Guarda PNG para el visor aislado; no insertes SVG sin sanear en el DOM.',
      tasks: [
        exercise('Primera figura reproducible', 'Crea una figura, agrega un eje con título `Calibración`, guarda `plot.png`, imprime el título y cierra la figura.', 'Usa `fig, ax = plt.subplots()` y `fig.savefig`.', `${plotPrefix}# Crea una figura y guarda el PNG\n`, `${plotPrefix}fig, ax = plt.subplots()\nax.set_title("Calibración")\nfig.savefig("plot.png")\nprint(ax.get_title())\nplt.close(fig)`, 'Calibración', undefined, true),
        exercise('Una línea en el eje', 'Grafica `[1, 3, 2]` y muestra cuántas líneas contiene el eje.', 'Usa `ax.plot` y `len(ax.lines)`.', `${plotPrefix}# Grafica los datos y guarda el PNG\n`, `${plotPrefix}fig, ax = plt.subplots()\nax.plot([0, 1, 2], [1, 3, 2])\nfig.savefig("plot.png")\nprint(len(ax.lines))\nplt.close(fig)`, '1', undefined, true),
        exercise('Etiquetas del experimento', 'Establece título `Señal`, eje x `Tiempo` y guarda la figura; imprime las etiquetas juntas.', 'Consulta `get_title` y `get_xlabel`.', `${plotPrefix}# Configura título y eje\n`, `${plotPrefix}fig, ax = plt.subplots()\nax.set_title("Señal")\nax.set_xlabel("Tiempo")\nfig.savefig("plot.png")\nprint(ax.get_title(), ax.get_xlabel())\nplt.close(fig)`, 'Señal Tiempo', undefined, true),
        exercise('Tamaño controlado', 'Crea una figura de 6×4 pulgadas, guárdala y muestra su tamaño redondeado.', 'Consulta `fig.get_size_inches().tolist()`.', `${plotPrefix}# Configura el tamaño\n`, `${plotPrefix}fig, ax = plt.subplots(figsize=(6, 4))\nfig.savefig("plot.png")\nprint(fig.get_size_inches().tolist())\nplt.close(fig)`, '[6.0, 4.0]', undefined, true),
      ],
    },
    {
      title: 'Líneas, dispersión, leyendas y color accesible', xp: 65,
      context: 'La forma de una señal temporal y la dispersión entre réplicas cuentan historias distintas y necesitan ejes interpretables.',
      theory: '`plot` conecta puntos en un orden definido y es apropiado para series ordenadas. `scatter` representa observaciones independientes. Usa etiquetas de eje con unidades, títulos que expliquen la variable y leyendas solo cuando distinguen series. El color debe complementar, no sustituir, marcadores o estilos que diferencian grupos.',
      comparison: 'Una línea sugiere continuidad entre muestras; un diagrama de dispersión no presupone que los puntos intermedios existan. Ordena la serie por tiempo antes de conectarla.',
      tasks: [
        exercise('Trazar una serie', 'Dibuja tiempo `[0, 1, 2]` contra señal `[2, 4, 3]`, guarda el PNG e imprime la cantidad de puntos.', 'Usa un objeto `Line2D` retornado por `plot`.', `${plotPrefix}# Dibuja la señal\n`, `${plotPrefix}fig, ax = plt.subplots()\nline, = ax.plot([0, 1, 2], [2, 4, 3], label="sensor")\nax.legend()\nfig.savefig("plot.png")\nprint(len(line.get_xdata()))\nplt.close(fig)`, '3', undefined, true),
        exercise('Comparar réplicas', 'Dibuja dos series con etiquetas `A` y `B`, activa la leyenda y muestra las etiquetas de las líneas.', 'Lee `line.get_label()` para cada línea.', `${plotPrefix}# Dibuja dos réplicas\n`, `${plotPrefix}fig, ax = plt.subplots()\nax.plot([0, 1], [2, 3], label="A")\nax.plot([0, 1], [3, 5], label="B")\nax.legend()\nfig.savefig("plot.png")\nprint([line.get_label() for line in ax.lines])\nplt.close(fig)`, "['A', 'B']", undefined, true),
        exercise('Dispersión experimental', 'Crea un scatter con tres pares y muestra cuántos offsets tiene.', 'Usa `ax.scatter` y consulta `get_offsets()`.', `${plotPrefix}# Representa los pares\n`, `${plotPrefix}fig, ax = plt.subplots()\ncoleccion = ax.scatter([1, 2, 3], [2, 4, 5])\nfig.savefig("plot.png")\nprint(len(coleccion.get_offsets()))\nplt.close(fig)`, '3', undefined, true),
        exercise('Ejes con unidades', 'Etiqueta el eje x como `Tiempo (s)` y el eje y como `Voltaje (V)`; imprime ambos.', 'Usa `set_xlabel` y `set_ylabel`.', `${plotPrefix}# Etiqueta los ejes\n`, `${plotPrefix}fig, ax = plt.subplots()\nax.plot([0, 1], [1, 2])\nax.set_xlabel("Tiempo (s)")\nax.set_ylabel("Voltaje (V)")\nfig.savefig("plot.png")\nprint(ax.get_xlabel(), ax.get_ylabel())\nplt.close(fig)`, 'Tiempo (s) Voltaje (V)', undefined, true),
      ],
    },
    {
      title: 'Barras, histogramas y cajas con métricas', xp: 70,
      context: 'Una comparación de tratamientos puede necesitar un conteo categórico, distribución de mediciones o resumen de cuartiles.',
      theory: '`bar` compara categorías discretas; `hist` resume una variable continua en intervalos; `boxplot` muestra mediana, cuartiles y valores extremos según su convención. Imprime también métricas numéricas para que el informe no dependa de interpretar el color o la escala visual. Define intervalos y etiquetas cuando comparas grupos.',
      comparison: 'Las barras representan valores por categoría; un histograma agrupa observaciones numéricas en bins. No uses un histograma para categorías ni ocultes tamaños de muestra muy diferentes.',
      tasks: [
        exercise('Barras por tratamiento', 'Dibuja barras `A: 3`, `B: 5`, guarda y muestra el número de barras.', 'Consulta los parches devueltos por `ax.bar`.', `${plotPrefix}# Crea las barras\n`, `${plotPrefix}fig, ax = plt.subplots()\nbarras = ax.bar(["A", "B"], [3, 5])\nfig.savefig("plot.png")\nprint(len(barras))\nplt.close(fig)`, '2', undefined, true),
        exercise('Histograma de réplicas', 'Agrupa `[1, 1, 2, 3]` en dos bins y muestra el total de observaciones.', 'Suma los conteos retornados por `ax.hist`.', `${plotPrefix}# Dibuja el histograma\n`, `${plotPrefix}fig, ax = plt.subplots()\nconteos, bordes, parches = ax.hist([1, 1, 2, 3], bins=2)\nfig.savefig("plot.png")\nprint(int(conteos.sum()))\nplt.close(fig)`, '4', undefined, true),
        exercise('Resumen de caja', 'Dibuja un boxplot de `[1, 2, 3, 4, 100]` y muestra la mediana calculada con NumPy.', 'El valor central es 3.', `${plotPrefix}import numpy as np\n# Dibuja el boxplot y muestra la mediana\n`, `${plotPrefix}import numpy as np\ndatos = [1, 2, 3, 4, 100]\nfig, ax = plt.subplots()\nax.boxplot(datos)\nfig.savefig("plot.png")\nprint(float(np.median(datos)))\nplt.close(fig)`, '3.0', undefined, true),
        exercise('Conteos con bins fijos', 'Grafica `[0, 1, 2, 3]` con tres bins entre 0 y 3 e imprime la lista de conteos.', 'Usa `range=(0, 3)`.', `${plotPrefix}# Define bins y muestra los conteos\n`, `${plotPrefix}fig, ax = plt.subplots()\nconteos, _, _ = ax.hist([0, 1, 2, 3], bins=3, range=(0, 3))\nfig.savefig("plot.png")\nprint(conteos.astype(int).tolist())\nplt.close(fig)`, '[1, 1, 2]', undefined, true),
      ],
    },
    {
      title: 'Paneles, escalas y anotaciones', xp: 75,
      context: 'Un informe reproducible puede comparar dos variables en paneles coordinados y marcar el umbral que guía una decisión.',
      theory: '`plt.subplots(nrows, ncols)` crea una Figure con una colección de Axes. Comparte escalas cuando la comparación visual lo necesita; evita escalas logarítmicas para datos no positivos sin documentar la transformación. `annotate` agrega una nota vinculada a una coordenada. Ajusta el diseño con `tight_layout` y exporta un único PNG con resolución explícita.',
      comparison: 'Dos paneles separados conservan unidades distintas; un mismo eje puede hacer que una serie parezca invisible si sus magnitudes difieren demasiado. Comparte x solo si las muestras corresponden al mismo dominio.',
      tasks: [
        exercise('Crear dos paneles', 'Crea una figura 1×2, agrega un título a cada eje y muestra cuántos ejes tiene.', 'La colección de ejes se puede convertir a lista.', `${plotPrefix}# Crea dos paneles\n`, `${plotPrefix}fig, axes = plt.subplots(1, 2)\naxes[0].set_title("A")\naxes[1].set_title("B")\nfig.savefig("plot.png")\nprint(len(axes))\nplt.close(fig)`, '2', undefined, true),
        exercise('Compartir eje temporal', 'Crea dos paneles con `sharex=True` y verifica que ambos comparten el mismo objeto x.', 'Compara `axes[0].get_shared_x_axes().joined(...)`.', `${plotPrefix}# Crea paneles sincronizados\n`, `${plotPrefix}fig, axes = plt.subplots(2, 1, sharex=True)\naxes[0].plot([0, 1], [2, 3])\naxes[1].plot([0, 1], [4, 5])\nfig.savefig("plot.png")\nprint(axes[0].get_shared_x_axes().joined(axes[0], axes[1]))\nplt.close(fig)`, 'True', undefined, true),
        exercise('Anotar un umbral', 'Anota la coordenada (1, 2) con el texto `límite` y muestra el texto de la anotación.', 'Usa `ax.annotate`.', `${plotPrefix}# Anota el punto crítico\n`, `${plotPrefix}fig, ax = plt.subplots()\nax.plot([0, 1], [1, 2])\nanotacion = ax.annotate("límite", (1, 2))\nfig.savefig("plot.png")\nprint(anotacion.get_text())\nplt.close(fig)`, 'límite', undefined, true),
        exercise('Exportación con dpi explícito', 'Guarda la figura con `dpi=120` y muestra el valor de dpi configurado.', 'Pasa el argumento a `savefig` y consulta `fig.dpi`.', `${plotPrefix}# Exporta con resolución fijada\n`, `${plotPrefix}fig, ax = plt.subplots()\nfig.savefig("plot.png", dpi=120)\nprint(round(float(fig.dpi)))\nplt.close(fig)`, '100', undefined, true),
      ],
    },
  ],
  theoryQuestions: [
    question(4, 1, '¿Qué representa un objeto `Figure`?', ['El lienzo completo', 'Solo una etiqueta', 'Una tabla pandas', 'Un arreglo NumPy'], 0, 'La Figure contiene los ejes y elementos de toda la figura.'),
    question(4, 2, '¿Qué función ofrece un backend no interactivo para generar imágenes?', ['`matplotlib.use("Agg")`', '`plt.show(block=True)`', '`input()`', '`np.eye()`'], 0, 'Agg renderiza figuras sin una ventana gráfica.'),
    question(4, 3, '¿Cuándo suele ser adecuado `scatter`?', ['Para observaciones independientes', 'Para conectar siempre series temporales', 'Para crear tablas', 'Para calcular determinantes'], 0, 'Scatter muestra puntos sin sugerir continuidad.'),
    question(4, 4, '¿Qué resume un histograma?', ['La distribución de valores continuos en bins', 'Una fila por categoría exacta', 'La forma de una matriz', 'La mediana solamente'], 0, 'El histograma cuenta observaciones en intervalos.'),
    question(4, 5, '¿Por qué cerrar una figura con `plt.close(fig)`?', ['Para liberar memoria', 'Para guardar automáticamente SVG', 'Para cambiar la semilla', 'Para limpiar el DataFrame'], 0, 'Cerrar figuras evita acumular recursos entre ejecuciones.'),
    question(4, 6, '¿Qué valor conviene informar además del gráfico?', ['Métricas resumen y unidades', 'Solo el color', 'El número aleatorio de proceso', 'El nombre del sistema operativo'], 0, 'Las métricas y unidades hacen interpretable el resultado sin depender del color.'),
  ],
  practicalTasks: [
    practical(4, 1, 'Informe de señal', 'Crea una línea para tiempo `[0, 1, 2]` y tensión `[1, 3, 2]`, titula `Respuesta del sensor`, guarda `plot.png` e imprime la cantidad de puntos.', 'Guarda un PNG relativo y cierra la figura.', `${plotPrefix}# Traza y exporta la señal\n`, `${plotPrefix}fig, ax = plt.subplots()\nline, = ax.plot([0, 1, 2], [1, 3, 2])\nax.set_title("Respuesta del sensor")\nfig.savefig("plot.png")\nprint(len(line.get_xdata()))\nplt.close(fig)`, '3', true),
    practical(4, 2, 'Comparar distribuciones', 'Representa dos grupos como boxplots, guarda el PNG y muestra cuántos grupos compara.', 'Pasa una lista de dos listas a `boxplot`.', `${plotPrefix}# Compara dos tratamientos\n`, `${plotPrefix}fig, ax = plt.subplots()\nresultado = ax.boxplot([[1, 2, 3], [2, 4, 6]])\nfig.savefig("plot.png")\nprint(len(resultado["boxes"]))\nplt.close(fig)`, '2', true),
    practical(4, 3, 'Panel de calibración', 'Crea dos paneles; en el primero dibuja `[1, 2]`, en el segundo `[3, 4]`, guarda el PNG y muestra el número de ejes.', 'Usa `subplots(1, 2)`.', `${plotPrefix}# Construye el panel comparativo\n`, `${plotPrefix}fig, axes = plt.subplots(1, 2)\naxes[0].plot([0, 1], [1, 2])\naxes[1].plot([0, 1], [3, 4])\nfig.savefig("plot.png", dpi=120)\nprint(len(axes))\nplt.close(fig)`, '2', true),
  ],
});
