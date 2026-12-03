import { exercise, makeUnit, question, practical } from './builder';

export const unit1 = makeUnit(1, {
  slug: 'numpy-cientifico',
  title: 'NumPy científico y cálculo vectorizado',
  description: 'Construye arreglos homogéneos, filtra mediciones, aplica operaciones vectorizadas y resume señales por eje.',
  examXp: 100,
  lessons: [
    {
      title: 'Creación de arreglos científicos y tipos NumPy', xp: 40,
      context: 'Una señal de temperatura y una matriz de calibración necesitan dimensiones y tipos explícitos antes de iniciar el análisis.',
      theory: 'Un `ndarray` almacena valores homogéneos y expone su forma (`shape`) y tipo (`dtype`). `linspace` crea una cantidad exacta de puntos e incluye el extremo final; `arange` avanza por pasos y normalmente excluye ese extremo. `zeros`, `ones` y `eye` inicializan matrices útiles para acumuladores, máscaras y transformaciones. Convierte arreglos con `.tolist()` y escalares con `int` o `float` al producir salidas estables.',
      comparison: '`linspace(0, 1, 5)` produce cinco puntos con paso uniforme; `arange(0, 1, .25)` también produce cuatro intervalos, pero la cantidad depende del paso. No uses listas cuando necesitas operaciones numéricas por lote.',
      tasks: [
        exercise('Malla de calibración', 'Genera cinco puntos entre 0 y 1 e imprime la lista Python.', 'Usa `np.linspace` y `.tolist()`.', 'import numpy as np\n# Genera e imprime la malla\n', 'import numpy as np\nprint(np.linspace(0, 1, 5).tolist())', '[0.0, 0.25, 0.5, 0.75, 1.0]'),
        exercise('Contador discreto', 'Crea los valores enteros 2, 4, 6 y 8 con `arange` y muestra la lista.', 'El límite superior de `arange` no se incluye.', 'import numpy as np\n# Construye el contador\n', 'import numpy as np\nprint(np.arange(2, 10, 2).tolist())', '[2, 4, 6, 8]'),
        exercise('Matriz de identidad', 'Crea una identidad 3×3 de enteros e imprime su segunda fila.', 'Usa `np.eye(3, dtype=int)` e indexa la fila 1.', 'import numpy as np\n# Crea la matriz y selecciona una fila\n', 'import numpy as np\nmatriz = np.eye(3, dtype=int)\nprint(matriz[1].tolist())', '[0, 1, 0]'),
        exercise('Tipos y forma', 'Construye una matriz de ceros 2×3 como `float64` y muestra su tipo y forma.', 'Consulta `.dtype` y `.shape`.', 'import numpy as np\n# Crea la matriz y muestra tipo y forma\n', 'import numpy as np\na = np.zeros((2, 3), dtype=np.float64)\nprint(a.dtype, a.shape)', 'float64 (2, 3)'),
      ],
    },
    {
      title: 'Indexación booleana, máscaras y `np.where`', xp: 45,
      context: 'En un lote de lecturas, las mediciones fuera del rango de operación deben identificarse sin recorrer una por una.',
      theory: 'Una comparación vectorizada como `temperaturas > 20` produce una máscara booleana de la misma forma. Al indexar el arreglo con ella, NumPy devuelve únicamente las posiciones verdaderas. `np.where(condición, a, b)` conserva la forma y elige un valor por elemento. Para combinar condiciones usa `&` o `|` y agrupa cada comparación con paréntesis; `and` y `or` esperan un solo booleano y no funcionan con arreglos.',
      comparison: 'La indexación booleana filtra y cambia la cantidad de elementos; `where` transforma cada posición manteniendo la forma. Incluye los límites del intervalo de manera explícita cuando el dominio exige `>=` o `<=`.',
      tasks: [
        exercise('Filtrar sobre el umbral', 'Con `[12, 18, 25, 31]`, muestra las lecturas mayores que 20.', 'Convierte la lista con `np.array` y usa una comparación booleana.', 'import numpy as np\nlecturas = np.array([12, 18, 25, 31])\n# Filtra y muestra la lista\n', 'import numpy as np\nlecturas = np.array([12, 18, 25, 31])\nprint(lecturas[lecturas > 20].tolist())', '[25, 31]'),
        exercise('Combinar rangos', 'Selecciona valores entre 10 y 25, incluidos ambos extremos, de `[8, 10, 17, 25, 30]`.', 'Combina las condiciones entre paréntesis con `&`.', 'import numpy as np\nx = np.array([8, 10, 17, 25, 30])\n# Selecciona el intervalo\n', 'import numpy as np\nx = np.array([8, 10, 17, 25, 30])\nprint(x[(x >= 10) & (x <= 25)].tolist())', '[10, 17, 25]'),
        exercise('Clasificar con `where`', 'Clasifica `[4, 9, 12]` como `"alto"` desde 10 y `"normal"` en otro caso.', 'Usa `np.where(x >= 10, ..., ...)`.', 'import numpy as np\nx = np.array([4, 9, 12])\n# Crea e imprime las etiquetas\n', 'import numpy as np\nx = np.array([4, 9, 12])\nprint(np.where(x >= 10, "alto", "normal").tolist())', "['normal', 'normal', 'alto']"),
        exercise('Contar anomalías', 'En `[1, 2, 9, 3, 8]`, cuenta cuántas lecturas son al menos 8.', 'Suma la máscara booleana y conviértela a `int`.', 'import numpy as np\nx = np.array([1, 2, 9, 3, 8])\n# Cuenta lecturas anómalas\n', 'import numpy as np\nx = np.array([1, 2, 9, 3, 8])\nprint(int((x >= 8).sum()))', '2'),
      ],
    },
    {
      title: 'Broadcasting y funciones universales', xp: 50,
      context: 'Las mediciones de varios sensores pueden corregirse con un desplazamiento distinto para cada canal en una sola operación vectorizada.',
      theory: 'El broadcasting alinea dimensiones desde la derecha: dos dimensiones son compatibles si coinciden o si una de ellas vale 1. Así, una matriz de muestras `(n, canales)` puede combinarse con un vector de calibración `(canales,)`. Las funciones universales (`ufunc`) como `sin`, `exp`, `log` y `sqrt` aplican operaciones elemento a elemento en código optimizado. Revisa unidades y dominio, sobre todo antes de aplicar `log` o dividir.',
      comparison: 'Un bucle Python puede calcular cada canal individualmente, pero el broadcasting expresa la operación sobre toda la matriz y reduce errores de índices. `np.vectorize` solo adapta una función Python; no convierte automáticamente su ejecución en una ufunc rápida.',
      tasks: [
        exercise('Aplicar offset por canal', 'Suma `[1, 2]` a las filas de `[[10, 20], [30, 40]]` e imprime la matriz.', 'Un vector con largo igual al número de columnas se transmite por filas.', 'import numpy as np\nmuestras = np.array([[10, 20], [30, 40]])\noffset = np.array([1, 2])\n# Aplica la calibración\n', 'import numpy as np\nmuestras = np.array([[10, 20], [30, 40]])\noffset = np.array([1, 2])\nprint((muestras + offset).tolist())', '[[11, 22], [31, 42]]'),
        exercise('Normalizar columnas', 'Divide `[[2, 4], [6, 8]]` por `[2, 4]` usando broadcasting.', 'El vector divisor coincide con las columnas.', 'import numpy as np\na = np.array([[2, 4], [6, 8]])\nescala = np.array([2, 4])\n# Normaliza\n', 'import numpy as np\na = np.array([[2, 4], [6, 8]])\nescala = np.array([2, 4])\nprint((a / escala).tolist())', '[[1.0, 1.0], [3.0, 2.0]]'),
        exercise('Evaluar una exponencial', 'Calcula `exp(0)` y `exp(1)`, redondea a tres decimales y muestra una lista.', 'Aplica `np.exp` y luego `round(float(valor), 3)`.', 'import numpy as np\nx = np.array([0.0, 1.0])\n# Calcula la exponencial\n', 'import numpy as np\nx = np.array([0.0, 1.0])\nprint([round(float(v), 3) for v in np.exp(x)])', '[1.0, 2.718]'),
        exercise('Usar una ufunc trigonométrica', 'Calcula el seno de `[0, π/2]` y muestra valores redondeados a dos decimales.', 'Usa `np.sin` y convierte cada escalar a `float`.', 'import numpy as np\nx = np.array([0, np.pi / 2])\n# Calcula el seno\n', 'import numpy as np\nx = np.array([0, np.pi / 2])\nprint([round(float(v), 2) for v in np.sin(x)])', '[0.0, 1.0]'),
      ],
    },
    {
      title: '`reshape`, apilamiento y estadística descriptiva', xp: 55,
      context: 'Una serie plana de doce muestras se organiza por sensor antes de comparar promedios y percentiles.',
      theory: '`reshape` cambia la forma sin alterar el orden de los datos y requiere conservar el mismo número de elementos. `vstack` apila filas y `hstack` concatena columnas. Las reducciones como `mean`, `std`, `median` y `percentile` aceptan `axis`: en matrices, `axis=0` resume columnas y `axis=1` resume filas. Usa `ddof=0` de forma explícita si necesitas la desviación estándar poblacional.',
      comparison: 'Un reshape no reordena observaciones; solo cambia cómo se interpretan las dimensiones. `axis` describe la dirección que desaparece en la reducción, por eso conviene verificar con una matriz pequeña antes de procesar datos grandes.',
      tasks: [
        exercise('Reorganizar mediciones', 'Convierte `[1, 2, 3, 4, 5, 6]` en una matriz 2×3 y muéstrala como listas.', 'Usa `.reshape(2, 3)` y `.tolist()`.', 'import numpy as np\nx = np.array([1, 2, 3, 4, 5, 6])\n# Reorganiza las mediciones\n', 'import numpy as np\nx = np.array([1, 2, 3, 4, 5, 6])\nprint(x.reshape(2, 3).tolist())', '[[1, 2, 3], [4, 5, 6]]'),
        exercise('Promedio por sensor', 'Calcula los promedios por columna de `[[2, 4], [6, 8]]` y redondea a un decimal.', 'Usa `mean(axis=0)`.', 'import numpy as np\na = np.array([[2, 4], [6, 8]])\n# Calcula promedios por columna\n', 'import numpy as np\na = np.array([[2, 4], [6, 8]])\nprint(a.mean(axis=0).tolist())', '[4.0, 6.0]'),
        exercise('Percentil de una señal', 'Calcula la mediana de `[3, 7, 9, 11, 20]` como `float`.', 'La mediana equivale al percentil 50.', 'import numpy as np\nx = np.array([3, 7, 9, 11, 20])\n# Calcula la mediana\n', 'import numpy as np\nx = np.array([3, 7, 9, 11, 20])\nprint(float(np.percentile(x, 50)))', '9.0'),
        exercise('Combinar réplicas', 'Apila verticalmente `[1, 2]` y `[3, 4]`, y muestra la forma.', 'Convierte ambas filas a arreglos 2D antes de `vstack`.', 'import numpy as np\na = np.array([[1, 2]])\nb = np.array([[3, 4]])\n# Apila las réplicas\n', 'import numpy as np\na = np.array([[1, 2]])\nb = np.array([[3, 4]])\nprint(np.vstack((a, b)).shape)', '(2, 2)'),
      ],
    },
  ],
  theoryQuestions: [
    question(1, 1, '¿Qué propiedad conserva `np.linspace(0, 1, 5)`?', ['Cinco puntos incluyendo 1', 'Cinco puntos excluyendo 1', 'Un paso de tamaño 5', 'Una matriz identidad'], 0, '`linspace` crea una cantidad exacta de puntos e incluye el extremo final por defecto.'),
    question(1, 2, '¿Qué produce `x[x > 10]`?', ['Una máscara de igual tamaño', 'Los elementos que cumplen la condición', 'Una matriz identidad', 'El índice del máximo'], 1, 'La indexación booleana selecciona solo las posiciones verdaderas.'),
    question(1, 3, '¿Cómo se combinan dos comparaciones elemento a elemento en NumPy?', ['Con `and` sin paréntesis', 'Con `&` y cada comparación entre paréntesis', 'Con `&&`', 'Con `||`'], 1, 'NumPy requiere operadores vectorizados `&` o `|` con condiciones agrupadas.'),
    question(1, 4, '¿Qué condición permite el broadcasting entre dimensiones?', ['Que siempre sean iguales', 'Que coincidan o una dimensión sea 1', 'Que ambas sean potencias de dos', 'Que la matriz sea cuadrada'], 1, 'Las dimensiones son compatibles cuando coinciden o una de ellas vale uno.'),
    question(1, 5, '¿Qué describe `axis=0` al calcular una reducción en una matriz?', ['Resume cada fila', 'Resume cada columna', 'No reduce nada', 'Ordena la matriz'], 1, 'Al reducir axis 0, se combinan filas y queda un resultado por columna.'),
    question(1, 6, '¿Qué debe cumplirse para que `reshape(2, 3)` funcione?', ['Que el arreglo tenga 5 valores', 'Que tenga 6 valores', 'Que todos sean float', 'Que sea simétrico'], 1, 'El número de elementos debe permanecer constante: 2×3 requiere seis valores.'),
  ],
  practicalTasks: [
    practical(1, 1, 'Informe de sensores', 'Crea la matriz `[[10, 15], [20, 25], [30, 35]]`, suma el offset `[1, -1]` por columna y muestra el promedio de cada columna redondeado a un decimal.', 'Usa broadcasting y después `mean(axis=0)`.', 'import numpy as np\n# Calibra y resume las columnas\n', 'import numpy as np\na = np.array([[10, 15], [20, 25], [30, 35]])\ncalibrada = a + np.array([1, -1])\nprint(calibrada.mean(axis=0).tolist())', '[21.0, 24.0]'),
    practical(1, 2, 'Detector de umbrales', 'En `[4, 8, 12, 16, 20]`, cuenta las lecturas dentro del intervalo inclusivo 8 a 16 y clasifica las demás como `"fuera"`.', 'Combina máscaras con `&` y usa `np.where` para clasificar.', 'import numpy as np\nx = np.array([4, 8, 12, 16, 20])\n# Filtra y etiqueta\n', 'import numpy as np\nx = np.array([4, 8, 12, 16, 20])\nmascara = (x >= 8) & (x <= 16)\nprint(int(mascara.sum()))\nprint(np.where(mascara, "dentro", "fuera").tolist())', "3\n['fuera', 'dentro', 'dentro', 'dentro', 'fuera']"),
    practical(1, 3, 'Resumen de experimento', 'Reorganiza `[2, 4, 6, 8, 10, 12]` en 3×2 e imprime la mediana por columna y la forma.', 'Aplica `reshape`, `np.median(axis=0)` y `shape`.', 'import numpy as np\nx = np.array([2, 4, 6, 8, 10, 12])\n# Resume el experimento\n', 'import numpy as np\nx = np.array([2, 4, 6, 8, 10, 12])\na = x.reshape(3, 2)\nprint(np.median(a, axis=0).tolist())\nprint(a.shape)', '[6.0, 8.0]\n(3, 2)'),
  ],
});
