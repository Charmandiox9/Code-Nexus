# Curso de Programación Científica con Python — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Curso y slug** | Programación Científica con Python (`slug: python-cientifico`) |
| **Prefijo de identificadores** | `pysci` (`pysci-u<N>-l<M>-ex1`..`ex4`, `pysci-u<N>-q1`.., `pysci-u<N>-p1`..) |
| **Versión objetivo de currículo y sandbox** | Python 3.11+ en `backend/workers/python-sandbox/worker.py` (Fase 4 de expansión científica) |
| **Estructura total** | **7 unidades**, **25 lecciones**, **50 ejemplos ejecutables (`RunnableExample`)**, **100 ejercicios prácticos** (4 por lección) y **7 exámenes de unidad** (**40 preguntas teóricas** y **16 retos prácticos**; **XP total estimado: 2610 XP** = `1730` de lecciones + `880` de exámenes) |
| **Idioma del contenido** | 100 % español (código, palabras clave, identificadores del lenguaje, nombres de API y salidas literales en sintaxis nativa) |
| **Entorno de ejecución científico** | Worker aislado `worker.py` con `numpy`, `pandas`, `scipy` y `matplotlib`; `MPLBACKEND="Agg"`, hilos BLAS/OMP fijados a `1` (`OPENBLAS_NUM_THREADS=1`, `OMP_NUM_THREADS=1`, `MKL_NUM_THREADS=1`, `NUMEXPR_NUM_THREADS=1`) bajo `RLIMIT_NPROC=24`, sin acceso a red, sin `input()` interactivo y guardando archivos o gráficas únicamente en rutas relativas dentro del `workspace` temporal (`/tmp/...`) |
| **Determinismo y compatibilidad NumPy 1.x / 2.x** | Semillas fijas (`np.random.default_rng(42)`), redondeos explícitos (`round(val, 4)` o `f"{val:.4f}"`), conversiones explícitas a tipos nativos de Python (`float(...)`, `int(...)`, `.tolist()`) para evitar variaciones de representación `np.float64(...)` entre NumPy 1.x y 2.x, y verificación de gráficas mediante metadatos deterministas del `Figure`/`Axes` más existencia del PNG/SVG generado |
| **Propósito de las evaluaciones** | Validación formativa de dominio conceptual y práctico, otorgar **XP** y desbloquear la unidad siguiente |

### Visión pedagógica

El curso de **Programación Científica con Python** guía al estudiante desde el cálculo vectorizado elemental hasta flujos reproducibles de análisis de datos, simulación estadística, modelado numérico y visualización científica. Cada lección evita ejercicios repetitivos y sigue una secuencia estructurada de **intuición visual (`ConceptVisualizer`) → ejemplos aislados ejecutables (`RunnableExample`) → cuatro retos prácticos progresivos (`LessonWorkbench`)**:

1. **Nivel 1/4 — Calentamiento guiado**: consolida la API o transformación fundamental en una micro-tarea directa y predecible.
2. **Nivel 2/4 — Aplicación directa**: traslada el concepto a un contexto experimental o de laboratorio distinto (sensores, matrices de diseño, series experimentales, tablas clínicas, gráficas de calibración o ajuste de curvas).
3. **Nivel 3/4 — Variación, caso límite o depuración**: entrena el diagnóstico numérico corrigiendo errores frecuentes (ejes invertidos, divisiones entre cero, datos faltantes, singularidad, orden de filtrado o sesgos de inicialización).
4. **Nivel 4/4 — Mini-integrador accesible**: combina dos o más herramientas de la lección en un flujo científico breve, verificable y 100 % determinista.

---

## 2. Mapa de progresión, desbloqueo y entorno de ejecución

### Reglas de desbloqueo y XP

- **Unidad 1, Lección 1 (`U1-L01`)**: abierta desde el inicio para cualquier estudiante o visitante en modo invitado (ejecución aislada sin persistencia hasta iniciar sesión).
- **Desbloqueo secuencial de lecciones**: una lección `U<N>-L<M>` se desbloquea al aprobar los **4 ejercicios** de la lección inmediatamente anterior (`U<N>-L<M-1>`).
- **Desbloqueo de examen de unidad**: el `Examen de la Unidad <N>` (`passingScore: 70`) se habilita cuando se completan todas las lecciones de la Unidad `N`.
- **Desbloqueo de la unidad siguiente**: aprobar el `Examen de la Unidad <N>` otorga su `xpReward` y desbloquea `U<N+1>-L01`.
- **Aislamiento de lectura vs práctica**: ejecutar bloques `ConceptVisualizer` o `RunnableExample` no altera XP, racha ni avance; únicamente las entregas verificadas en `LessonWorkbench` y `UnitExamWorkbench` actualizan el progreso.
- **Restricciones del sandbox científico (`worker.py`, Fase 4)**:
  - Ejecución en `TemporaryDirectory` efímero (`/tmp/...`); toda lectura/escritura de CSV, JSON, PNG o SVG usa **rutas relativas** (`"salida.png"`, `"datos.csv"`).
  - Backend gráfico no interactivo `MPLBACKEND="Agg"` (sin ventanas GUI; toda figura se cierra con `plt.close(fig)` tras guardarla).
  - Hilos BLAS/OpenMP fijados a `1` para respetar el límite de procesos (`RLIMIT_NPROC=24`) y evitar contención.
  - Cero acceso a red ni `input()`.

### Tabla de las 7 unidades

| Orden | `slug` de unidad | Título de unidad | Lecciones | XP Lecciones | XP Examen | XP Unidad |
| ---: | --- | --- | ---: | ---: | ---: | ---: |
| 1 | `numpy-cientifico` | NumPy científico y cálculo vectorizado | 4 (`U1-L01`..`U1-L04`) | 190 | 100 | 290 |
| 2 | `algebra-lineal-numerica` | Álgebra lineal numérica | 3 (`U2-L01`..`U2-L03`) | 180 | 110 | 290 |
| 3 | `analisis-con-pandas` | Análisis tabular con Pandas | 4 (`U3-L01`..`U3-L04`) | 250 | 120 | 370 |
| 4 | `visualizacion-matplotlib` | Visualización científica con Matplotlib | 4 (`U4-L01`..`U4-L04`) | 270 | 120 | 390 |
| 5 | `probabilidad-y-estadistica` | Probabilidad, simulación y estadística | 3 (`U5-L01`..`U5-L03`) | 225 | 130 | 355 |
| 6 | `metodos-numericos-scipy` | Métodos numéricos con SciPy | 4 (`U6-L01`..`U6-L04`) | 330 | 140 | 470 |
| 7 | `flujo-cientifico-reproducible` | Flujo científico reproducible | 3 (`U7-L01`..`U7-L03`) | 285 | 160 | 445 |
| **Total** | **7 unidades** | — | **25 lecciones** | **1730** | **880** | **2610** |

### Tabla completa de las 25 lecciones

| Unidad | Código | Título de la lección | XP | Duración | Prerequisito |
| --- | --- | --- | ---: | --- | --- |
| U1 | `U1-L01` | Creación de arreglos científicos (`np.linspace`, `np.arange`, `np.zeros`, `np.ones`, `np.eye`) y tipos `float64`/`int64` | 40 | 20 min | Ninguno (abierta en modo invitado) |
| U1 | `U1-L02` | Indexación booleana, máscaras condicionales y `np.where` | 45 | 20 min | `U1-L01` |
| U1 | `U1-L03` | Broadcasting científico y funciones universales (`ufunc`: `np.sin`, `np.exp`, `np.log`, vectorización sin bucles) | 50 | 25 min | `U1-L02` |
| U1 | `U1-L04` | `reshape`, apilamiento (`vstack`/`hstack`) y estadística descriptiva (`mean`, `std`, `median`, `percentile`) | 55 | 25 min | `U1-L03` |
| U2 | `U2-L01` | Vectores, normas (`np.linalg.norm`), producto punto y similitud coseno | 55 | 20 min | `Examen de la Unidad 1` |
| U2 | `U2-L02` | Matrices 2D, transpuesta (`.T`), multiplicación `@`, determinante (`det`), inversa (`inv`) y rango | 60 | 25 min | `U2-L01` |
| U2 | `U2-L03` | Sistemas de ecuaciones lineales (`np.linalg.solve`), autovalores (`eig`) y SVD básica (`svd`) | 65 | 25 min | `U2-L02` |
| U3 | `U3-L01` | `Series` y `DataFrame` (creación, índices, `.loc`/`.iloc`, `.shape` y `.describe`) | 55 | 20 min | `Examen de la Unidad 2` |
| U3 | `U3-L02` | Filtrado booleano compuesto, columnas calculadas y ordenamiento determinista (`sort_values`) | 60 | 25 min | `U3-L01` |
| U3 | `U3-L03` | Limpieza de datos (`isna`, `fillna`, `dropna`, conversión de tipos `.astype`, `drop_duplicates`) | 65 | 25 min | `U3-L02` |
| U3 | `U3-L04` | Agrupaciones (`groupby`, `agg`), `pivot_table` y unión de tablas (`merge`/`concat`) | 70 | 25 min | `U3-L03` |
| U4 | `U4-L01` | Arquitectura `Figure`/`Axes` en backend `Agg` (`matplotlib.use("Agg")`), guardado PNG/SVG en workspace temporal y verificación de ejes/datos | 60 | 20 min | `Examen de la Unidad 3` |
| U4 | `U4-L02` | Gráficos de líneas, dispersión (`scatter`), títulos, leyendas, grillas y formatos de color accesibles | 65 | 25 min | `U4-L01` |
| U4 | `U4-L03` | Gráficos de barras, histogramas y diagramas de caja (`boxplot`) con métricas resumen impresas | 70 | 25 min | `U4-L02` |
| U4 | `U4-L04` | Paneles múltiples (`plt.subplots`), escalas, anotaciones clave y exportación reproducible | 75 | 25 min | `U4-L03` |
| U5 | `U5-L01` | Números pseudoaleatorios reproducibles (`np.random.default_rng(semilla)`) y simulación Monte Carlo determinista | 70 | 25 min | `Examen de la Unidad 4` |
| U5 | `U5-L02` | Distribuciones clásicas con `scipy.stats` (`norm`, `binom`, `poisson`: `pmf`/`pdf`, `cdf`, `ppf`) | 75 | 25 min | `U5-L01` |
| U5 | `U5-L03` | Correlación (`pearsonr`, `spearmanr`), intervalos y contrastes de hipótesis (`ttest_ind`, `chi2_contingency`) | 80 | 30 min | `U5-L02` |
| U6 | `U6-L01` | Interpolación 1D (`np.interp` y `scipy.interpolate.interp1d`) | 75 | 25 min | `Examen de la Unidad 5` |
| U6 | `U6-L02` | Ajuste polinomial (`np.polyfit`/`np.polyval`) y ajuste no lineal por mínimos cuadrados (`scipy.optimize.curve_fit`) | 80 | 25 min | `U6-L01` |
| U6 | `U6-L03` | Búsqueda de raíces (`root_scalar`) y minimización de funciones (`minimize_scalar`, `minimize`) | 85 | 30 min | `U6-L02` |
| U6 | `U6-L04` | Integración numérica (`trapezoid`, `scipy.integrate.quad`) y EDOs básicas (`solve_ivp`) | 90 | 30 min | `U6-L03` |
| U7 | `U7-L01` | Lectura y escritura científica CSV/JSON con `pandas` en workspace temporal (`/tmp` con rutas relativas) | 85 | 25 min | `Examen de la Unidad 6` |
| U7 | `U7-L02` | Series temporales científicas: `to_datetime`, ventanas móviles (`rolling`) y variaciones porcentuales | 90 | 30 min | `U7-L01` |
| U7 | `U7-L03` | Proyecto integrador científico — limpiar datos, ajustar modelo, contrastar métricas numéricas y exportar gráfica reproducible | 110 | 35 min | `U7-L02` |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: NumPy científico y cálculo vectorizado (`numpy-cientifico`)

**Descripción de la unidad**: Domina el contenedor numérico fundamental de la computación científica en Python (`ndarray`), creando mallas, filtrando datos con máscaras booleanas, aplicando operaciones vectorizadas mediante broadcasting y calculando estadísticas descriptivas por eje.

#### Lección U1-L01: Creación de arreglos científicos (`np.linspace`, `np.arange`, `np.zeros`, `np.ones`, `np.eye`) y tipos `float64`/`int64`

- **Código**: `U1-L01`
- **Título**: Creación de arreglos científicos (`np.linspace`, `np.arange`, `np.zeros`, `np.ones`, `np.eye`) y tipos `float64`/`int64`
- **Duración estimada**: `20 min`
- **xpReward**: `40`
- **Prerequisito**: `Ninguno (abierta en modo invitado)`

**Objetivo pedagógico**: Construir arreglos `ndarray` unidimensionales y bidimensionales con precisión controlada (`float64` e `int64`) utilizando constructores científicos nativos de NumPy en lugar de listas de Python.

**Contexto práctico**: Antes de simular una señal física, evaluar una curva de calibración o inicializar una matriz de pesos, necesitas generar mallas de tiempo uniformes, contadores discretos o matrices de ceros, unos e identidad con tipo numérico homogéneo.

**Teoría detallada**:
Un `ndarray` de NumPy almacena elementos del **mismo tipo** (`dtype`) en un bloque contiguo de memoria, lo que permite operaciones matemáticas compiladas en C mucho más rápidas que las listas dinámicas de Python. Para cálculos continuos se prefiere `np.float64` (precisión doble de 64 bits), mientras que para índices, conteos y pasos discretos se emplea `np.int64`.

NumPy ofrece cinco constructores esenciales:
- `np.linspace(inicio, fin, num)`: genera exactamente `num` puntos igualmente espaciados incluyendo ambos extremos (`fin` incluido por defecto). Es ideal para dominios continuos.
- `np.arange(inicio, fin, paso, dtype=...)`: genera valores desde `inicio` hasta antes de `fin` con incremento fijo `paso` (similar a `range()`, pero devuelve un `ndarray`).
- `np.zeros(forma, dtype=...)` y `np.ones(forma, dtype=...)`: crean arreglos rellenos de `0` o `1` con la tupla de dimensiones `forma` (por ejemplo `(2, 3)`).
- `np.eye(n, dtype=...)`: crea la matriz identidad cuadrada `n × n` con unos en la diagonal principal y ceros fuera de ella.

Para garantizar salidas idénticas entre NumPy 1.x y 2.x al imprimir resultados, conviene convertir escalares con `float(...)` o `int(...)` y arreglos con `.tolist()` junto con `round(..., N)`.

**Comparación y errores comunes**:
- `np.linspace(0, 1, 5)` incluye el `1.0` final (`5` elementos), mientras que `np.arange(0, 1, 0.25)` excluye el `1.0` (`4` elementos) y puede sufrir imprecisiones de punto flotante con pasos decimales como `0.1`.
- Olvidar los paréntesis internos en `np.zeros((2, 3))` y escribir `np.zeros(2, 3)` lanza `TypeError`, ya que el segundo argumento posicional espera un `dtype`, no otra dimensión.
- Imprimir un escalar de NumPy dentro de una tupla en NumPy 2.x muestra `np.float64(...)`; envolver con `float(...)` o `.tolist()` mantiene la salida limpia y portable.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Malla continua (`linspace`)**: `np.linspace(0.0, 2.0, 5)` divide el intervalo `[0.0, 2.0]` en 4 tramos iguales y produce 5 nodos `float64`.
2. **Paso 2 — Secuencia discreta (`arange`)**: `np.arange(0, 10, 2, dtype=np.int64)` avanza de 2 en 2 deteniéndose antes de `10`.
3. **Paso 3 — Tensores base (`zeros` / `ones`)**: `np.zeros((2, 3))` reserva 6 celdas contiguas organizadas en 2 filas y 3 columnas.
4. **Paso 4 — Matriz identidad (`eye`)**: `np.eye(3, dtype=np.int64)` coloca `1` únicamente cuando el índice de fila coincide con el índice de columna.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u1-l1-ejemplo-1` — Malla temporal con `linspace` y pasos enteros con `arange`**:
  Construye una malla de tiempo continuo y un vector de pasos discretos verificando su `dtype`.
```python
import numpy as np

tiempo = np.linspace(0.0, 2.0, 5)
pasos = np.arange(0, 10, 2, dtype=np.int64)

print("Tiempo:", [round(float(x), 2) for x in tiempo])
print("Pasos:", pasos.tolist(), str(pasos.dtype))
```
  **`expectedOutput`**:
```text
Tiempo: [0.0, 0.5, 1.0, 1.5, 2.0]
Pasos: [0, 2, 4, 6, 8] int64
```

- **`pysci-u1-l1-ejemplo-2` — Inicialización con `zeros`, `ones` y `eye`**:
  Genera arreglos constantes y una matriz identidad 3×3 lista para álgebra matricial.
```python
import numpy as np

ceros = np.zeros((2, 3), dtype=np.float64)
unos = np.ones(4, dtype=np.float64)
identidad = np.eye(3, dtype=np.int64)

print("Ceros:", ceros.shape, ceros.tolist())
print("Unos:", unos.tolist())
print("Identidad:", identidad.tolist())
```
  **`expectedOutput`**:
```text
Ceros: (2, 3) [[0.0, 0.0, 0.0], [0.0, 0.0, 0.0]]
Unos: [1.0, 1.0, 1.0, 1.0]
Identidad: [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u1-l1-ex1` — Malla normalizada de cinco nodos**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Generar un intervalo cerrado equidistante con `np.linspace` y comprobar su `dtype`.
   - **Enunciado**: Crea `grilla` con `np.linspace(0.0, 1.0, 5)` e imprime en una línea la lista redondeada a 2 decimales (`[round(float(v), 2) for v in grilla]`) seguida de `str(grilla.dtype)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

# Genera grilla de 0.0 a 1.0 con 5 puntos e imprime valores y dtype
```
   - **Salida esperada (`expectedOutput`)**:
```text
[0.0, 0.25, 0.5, 0.75, 1.0] float64
```
   - **Validación**: `mustContain: ["np.linspace", ".dtype"]`, `mustNotContain: ["0.25, 0.5, 0.75"]`.
   - **Pista (`hint`)**: Usa `grilla = np.linspace(0.0, 1.0, 5)` y luego `print([round(float(v), 2) for v in grilla], str(grilla.dtype))`.

2. **`pysci-u1-l1-ex2` — Serie discreta de tiempos de muestreo**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Construir una secuencia entera con paso fijo usando `np.arange` y `dtype=np.int64`.
   - **Enunciado**: Un registrador toma mediciones cada `5` segundos desde el segundo `10` hasta el `30` inclusive. Crea `muestras` usando `np.arange` con `dtype=np.int64` e imprime `muestras.tolist()` y `str(muestras.dtype)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

# Define muestras con np.arange para [10, 15, 20, 25, 30]
```
   - **Salida esperada (`expectedOutput`)**:
```text
[10, 15, 20, 25, 30] int64
```
   - **Validación**: `mustContain: ["np.arange", "int64", ".tolist()"]`, `mustNotContain: ["[10, 15"]`.
   - **Pista (`hint`)**: Como `np.arange` excluye el límite superior, pasa `35` como segundo argumento: `np.arange(10, 35, 5, dtype=np.int64)`.

3. **`pysci-u1-l1-ex3` — Corregir tipo de datos en vector de pesos unitarios**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar y corregir un `dtype` entero involuntario al inicializar un vector continuo.
   - **Enunciado**: El código inicial crea 4 pesos unitarios con `dtype=np.int64`, lo que impediría almacenar fracciones luego. Cambia el tipo a `np.float64` e imprime `unos_f.tolist()` junto con `str(unos_f.dtype)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

unos_f = np.ones(4, dtype=np.int64)
print(unos_f.tolist(), str(unos_f.dtype))
```
   - **Salida esperada (`expectedOutput`)**:
```text
[1.0, 1.0, 1.0, 1.0] float64
```
   - **Validación**: `mustContain: ["np.ones", "float64"]`, `mustNotContain: ["int64"]`.
   - **Pista (`hint`)**: Sustituye `dtype=np.int64` por `dtype=np.float64`.

4. **`pysci-u1-l1-ex4` — Matriz diagonal escalada y bloque de ceros**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `np.eye` y `np.zeros` con forma 2D `(3, 3)` en `float64`.
   - **Enunciado**: Construye `m = np.eye(3, dtype=np.float64) * 5.0` y `b = np.zeros((3, 3), dtype=np.float64)`. Suma `res = m + b` e imprime `res.shape` y `res.tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

# Construye m y b de tamaño (3, 3), súmalas e imprime forma y lista
```
   - **Salida esperada (`expectedOutput`)**:
```text
(3, 3) [[5.0, 0.0, 0.0], [0.0, 5.0, 0.0], [0.0, 0.0, 5.0]]
```
   - **Validación**: `mustContain: ["np.eye", "np.zeros", "(3, 3)", ".tolist()"]`, `mustNotContain: ["[[5.0"]`.
   - **Pista (`hint`)**: Recuerda las dobles llaves/paréntesis en `np.zeros((3, 3), dtype=np.float64)`.

---

#### Lección U1-L02: Indexación booleana, máscaras condicionales y `np.where`

- **Código**: `U1-L02`
- **Título**: Indexación booleana, máscaras condicionales y `np.where`
- **Duración estimada**: `20 min`
- **xpReward**: `45`
- **Prerequisito**: `U1-L01`

**Objetivo pedagógico**: Filtrar subconjuntos de datos experimentales mediante máscaras booleanas simples y compuestas (`&`, `|`, `~`) y realizar reemplazos condicionales vectorizados con `np.where`.

**Contexto práctico**: Los sensores ambientales, instrumentos médicos y registros financieros suelen incluir valores atípicos, códigos de fallo (como `-999.0`) o mediciones fuera de rango que deben aislarse o sustituirse sin recorrer elemento por elemento en un bucle lento.

**Teoría detallada**:
Al comparar un `ndarray` contra un escalar (por ejemplo `temps >= 24.0`), NumPy devuelve un arreglo booleano de la misma forma llamado **máscara**. Si pasas esa máscara dentro de corchetes `temps[mascara]`, obtienes un nuevo arreglo que contiene únicamente las posiciones donde la máscara es `True`.

Cuando necesitas combinar múltiples condiciones en NumPy, **no debes usar `and`, `or` ni `not`** (ya que esperan un único booleano escalar y lanzan `ValueError: The truth value of an array... is ambiguous`). En su lugar debes usar los operadores bit a bit vectorizados `&` (AND), `|` (OR) y `~` (NOT), **siempre rodeando cada comparación entre paréntesis** debido a la precedencia de operadores en Python: `(x >= 10) & (x <= 20)`.

Por otro lado, `np.where(condicion, valor_si_true, valor_si_false)` funciona como un condicional vectorizado elemento a elemento: conserva la forma original del arreglo y elige entre dos expresiones o valores para cada celda.

**Comparación y errores comunes**:
- Escribir `(x >= 10) and (x <= 20)` sobre arreglos NumPy falla con `ValueError`; siempre usa `&`, `|` y `~`.
- Omitir paréntesis en `x >= 10 & x <= 20` hace que Python intente evaluar primero `10 & x`, causando `TypeError` en flotantes o resultados erróneos en enteros.
- La indexación booleana `arr[mask]` reduce la longitud al número de `True`, mientras que `np.where(mask, a, b)` mantiene intacto el tamaño original del arreglo.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Comparación vectorizada**: `temps >= 24.0` evalúa cada elemento en paralelo y produce `[False, True, True, False, True]`.
2. **Paso 2 — Filtrado por máscara**: `temps[alta]` selecciona solo las posiciones `1, 2, 4`, devolviendo `[24.0, 31.2, 29.8]`.
3. **Paso 3 — Combinación con paréntesis**: `(a >= lo) & (a <= hi)` realiza la intersección lógica elemento por elemento.
4. **Paso 4 — Reemplazo con `np.where`**: `np.where(lecturas < 0.0, 0.0, lecturas)` sustituye únicamente los negativos conservando el resto.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u1-l2-ejemplo-1` — Máscara booleana sobre temperaturas**:
  Genera una máscara booleana y extrae únicamente las lecturas iguales o superiores a `24.0`.
```python
import numpy as np

temps = np.array([18.5, 24.0, 31.2, 15.0, 29.8])
alta = temps >= 24.0

print("Mascara:", alta.tolist())
print("Altas:", [float(x) for x in temps[alta]])
```
  **`expectedOutput`**:
```text
Mascara: [False, True, True, False, True]
Altas: [24.0, 31.2, 29.8]
```

- **`pysci-u1-l2-ejemplo-2` — Sanitización y etiquetado con `np.where`**:
  Recorta valores negativos a `0.0` y clasifica cada lectura en `"ALTO"` o `"NORMAL"`.
```python
import numpy as np

lecturas = np.array([-2.0, 4.5, -0.5, 9.0, 12.5])
limpias = np.where(lecturas < 0.0, 0.0, lecturas)
etiquetas = np.where(limpias >= 5.0, "ALTO", "NORMAL")

print("Limpias:", limpias.tolist())
print("Etiquetas:", etiquetas.tolist())
```
  **`expectedOutput`**:
```text
Limpias: [0.0, 4.5, 0.0, 9.0, 12.5]
Etiquetas: ['NORMAL', 'NORMAL', 'NORMAL', 'ALTO', 'ALTO']
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u1-l2-ex1` — Filtro de voltajes operativos**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Construir una máscara booleana simple y filtrar un `ndarray`.
   - **Enunciado**: Dado `voltajes = np.array([3.1, 4.8, 5.2, 2.9, 5.0])`, filtra los voltajes mayores o iguales a `4.5` e imprime `[float(v) for v in validos]`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

voltajes = np.array([3.1, 4.8, 5.2, 2.9, 5.0])
# Filtra los valores >= 4.5 e imprímelos como lista de floats
```
   - **Salida esperada (`expectedOutput`)**:
```text
[4.8, 5.2, 5.0]
```
   - **Validación**: `mustContain: ["voltajes[", ">=", "4.5"]`, `mustNotContain: ["4.8, 5.2"]`.
   - **Pista (`hint`)**: Escribe `validos = voltajes[voltajes >= 4.5]`.

2. **`pysci-u1-l2-ex2` — Selección de presiones dentro de banda segura**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar dos desigualdades con `&` y paréntesis obligatorios.
   - **Enunciado**: Dado `presiones = np.array([98.0, 105.5, 112.0, 99.5, 120.0])`, extrae los valores entre `100.0` y `115.0` inclusive usando `&` e imprime `[float(p) for p in rango]`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

presiones = np.array([98.0, 105.5, 112.0, 99.5, 120.0])
# Selecciona presiones en [100.0, 115.0] usando &
```
   - **Salida esperada (`expectedOutput`)**:
```text
[105.5, 112.0]
```
   - **Validación**: `mustContain: ["&", "100.0", "115.0"]`, `mustNotContain: ["and"]`.
   - **Pista (`hint`)**: Rodea cada condición: `(presiones >= 100.0) & (presiones <= 115.0)`.

3. **`pysci-u1-l2-ex3` — Reparar reemplazo de código centinela `-999.0`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un filtro que elimina longitud en lugar de reemplazar con `np.where`.
   - **Enunciado**: El código actual usa indexación booleana y descarta los elementos `-999.0`, cambiando el tamaño del arreglo. Modifícalo usando `np.where` para sustituir `-999.0` por `0.0` manteniendo las 5 posiciones e imprime `corregidos.tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

sensores = np.array([10.0, -999.0, 14.5, -999.0, 18.0])
corregidos = sensores[sensores != -999.0]
print(corregidos.tolist())
```
   - **Salida esperada (`expectedOutput`)**:
```text
[10.0, 0.0, 14.5, 0.0, 18.0]
```
   - **Validación**: `mustContain: ["np.where", "-999.0", "0.0"]`, `mustNotContain: ["!= -999.0]"]`.
   - **Pista (`hint`)**: Usa `corregidos = np.where(sensores == -999.0, 0.0, sensores)`.

4. **`pysci-u1-l2-ex4` — Clasificador y contador de pH neutro**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar condición compuesta `&`, `np.where` y conteo booleano con `np.sum`.
   - **Enunciado**: Dado `ph = np.array([5.8, 7.0, 8.2, 6.9, 4.5])`, clasifica con `np.where` cada muestra como `"NEUTRO"` si está entre `6.5` y `7.5` inclusive o `"FUERA"` en caso contrario. Calcula además `conteo = int(np.sum(mascara))` e imprime `estado.tolist()` y `conteo` en la misma línea.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

ph = np.array([5.8, 7.0, 8.2, 6.9, 4.5])
# Crea mascara para [6.5, 7.5], clasifica con np.where y cuenta muestras neutras
```
   - **Salida esperada (`expectedOutput`)**:
```text
['FUERA', 'NEUTRO', 'FUERA', 'NEUTRO', 'FUERA'] 2
```
   - **Validación**: `mustContain: ["np.where", "np.sum", "&"]`, `mustNotContain: ["'NEUTRO', 'FUERA'"]`.
   - **Pista (`hint`)**: Guarda `mascara = (ph >= 6.5) & (ph <= 7.5)` y reutilízala tanto en `np.where(mascara, ...)` como en `int(np.sum(mascara))`.

---

#### Lección U1-L03: Broadcasting científico y funciones universales (`ufunc`: `np.sin`, `np.exp`, `np.log`, vectorización sin bucles)

- **Código**: `U1-L03`
- **Título**: Broadcasting científico y funciones universales (`ufunc`: `np.sin`, `np.exp`, `np.log`, vectorización sin bucles)
- **Duración estimada**: `25 min`
- **xpReward**: `50`
- **Prerequisito**: `U1-L02`

**Objetivo pedagógico**: Aplicar reglas de *broadcasting* entre escalares, vectores 1D y matrices 2D junto con funciones universales (`ufunc`) como `np.sin`, `np.exp`, `np.log` y `np.log10` para eliminar bucles `for` innecesarios.

**Contexto práctico**: Normalizar columnas de un conjunto de datos restando su media, convertir temperaturas a Kelvin o evaluar leyes exponenciales de decaimiento sobre miles de muestras requiere operar arreglos de distintas formas sin duplicar memoria manualmente.

**Teoría detallada**:
Las **funciones universales (`ufunc`)** de NumPy (`np.sin`, `np.cos`, `np.exp`, `np.log`, `np.log10`, `np.sqrt`) actúan elemento a elemento sobre cualquier `ndarray` en código nativo C, evitando bucles de Python.

El **broadcasting** es el mecanismo mediante el cual NumPy alinea arreglos de dimensiones diferentes al compararlos desde la **última dimensión hacia la izquierda**:
1. Si dos arreglos tienen distinto número de dimensiones, se anteponen `1` en la forma del más pequeño hasta igualar rangos.
2. En cada eje, las dimensiones son compatibles si son **iguales** o si **una de ellas vale `1`** (en cuyo caso se estira virtualmente sin copiar datos reales).

Por ejemplo, una matriz de forma `(2, 3)` puede sumarse con un vector `(3,)` —tratado como `(1, 3)`— sumando cada elemento del vector a su columna correspondiente, o con un escalar tratado como `(1, 1)`.

**Comparación y errores comunes**:
- Usar `math.sin(arr)` o `math.exp(arr)` sobre un arreglo NumPy lanza `TypeError: only length-1 arrays can be converted to Python scalars`; siempre usa `np.sin` o `np.exp`.
- Intentar operar una matriz `(3, 2)` con un vector `(3,)` falla con `ValueError: operands could not be broadcast together with shapes (3,2) (3,)`: al alinear por la derecha, `2 != 3`. Para operar por filas convierte el vector en columna `(3, 1)` mediante `.reshape(-1, 1)`.
- Confundir `np.log` (logaritmo natural base $e$) con `np.log10` (base 10) altera órdenes de magnitud en escalas de pH o decibelios.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Alineación por la derecha**: La matriz `(2, 3)` y el vector `(3,)` se alinean como `(2, 3)` y `(1, 3)`.
2. **Paso 2 — Expansión virtual**: La fila única `(1, 3)` se proyecta sobre las 2 filas sin asignar memoria adicional.
3. **Paso 3 — Evaluación `ufunc`**: `np.sin(x)` o `np.exp(-0.5 * t)` aplica la función matemática en paralelo sobre cada celda.
4. **Paso 4 — Resultado vectorizado**: Se obtiene un nuevo `ndarray` con la misma forma `(2, 3)` en una sola expresión legible.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u1-l3-ejemplo-1` — Broadcasting de matriz 2D con vector por columnas**:
  Suma un vector de sesgo `(3,)` a cada fila de una matriz `(2, 3)`.
```python
import numpy as np

matriz = np.array([[10.0, 20.0, 30.0], [40.0, 50.0, 60.0]])
ajuste = np.array([1.0, 2.0, 3.0])
escalada = matriz + ajuste

print(escalada.tolist())
```
  **`expectedOutput`**:
```text
[[11.0, 22.0, 33.0], [41.0, 52.0, 63.0]]
```

- **`pysci-u1-l3-ejemplo-2` — Funciones universales `np.sin` y `np.exp`**:
  Evalúa funciones trigonométricas y exponenciales vectorizadas redondeando a 4 decimales.
```python
import numpy as np

x = np.array([0.0, np.pi / 2.0, np.pi])
s = np.round(np.sin(x), 4)
e = np.round(np.exp(np.array([0.0, 1.0])), 4)

print("sin:", s.tolist())
print("exp:", e.tolist())
```
  **`expectedOutput`**:
```text
sin: [0.0, 1.0, 0.0]
exp: [1.0, 2.7183]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u1-l3-ex1` — Conversión vectorizada de Celsius a Kelvin**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Aplicar broadcasting escalar sobre un vector 1D sin bucles.
   - **Enunciado**: Dado `celsius = np.array([0.0, 20.0, 37.0, 100.0])`, calcula `kelvin = celsius + 273.15` e imprime `[round(float(k), 2) for k in kelvin]`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

celsius = np.array([0.0, 20.0, 37.0, 100.0])
# Calcula kelvin mediante broadcasting e imprime redondeado a 2 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
[273.15, 293.15, 310.15, 373.15]
```
   - **Validación**: `mustContain: ["celsius + 273.15"]`, `mustNotContain: ["for ", "293.15"]`.
   - **Pista (`hint`)**: Una suma directa `celsius + 273.15` aplica el escalar sobre todos los elementos a la vez.

2. **`pysci-u1-l3-ex2` — Centrado de columnas por media**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `datos.mean(axis=0)` con broadcasting `(3, 2) - (2,)`.
   - **Enunciado**: Dada la matriz `datos = np.array([[2.0, 4.0], [6.0, 8.0], [10.0, 12.0]])`, calcula la media de cada columna (`axis=0`), réstala a `datos` mediante broadcasting e imprime `centrados.tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

datos = np.array([[2.0, 4.0], [6.0, 8.0], [10.0, 12.0]])
# Resta a cada columna su media usando axis=0
```
   - **Salida esperada (`expectedOutput`)**:
```text
[[-4.0, -4.0], [0.0, 0.0], [4.0, 4.0]]
```
   - **Validación**: `mustContain: [".mean(axis=0)", "datos -"]`, `mustNotContain: ["for ", "-4.0"]`.
   - **Pista (`hint`)**: `medias = datos.mean(axis=0)` tiene forma `(2,)`, compatible para restarse de `(3, 2)`.

3. **`pysci-u1-l3-ex3` — Corregir `ufunc` logarítmica en escala decimal**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Sustituir `math.log10` (incompatible con `ndarray`) por `np.log10`.
   - **Enunciado**: El código intenta calcular el logaritmo base 10 de cuatro concentraciones usando `math.log10`, lo que produce `TypeError`. Reemplázalo con `np.log10`, redondea a 2 decimales con `np.round(..., 2)` e imprime `logs.tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import math
import numpy as np

concs = np.array([1.0, 10.0, 100.0, 1000.0])
logs = np.round(math.log10(concs), 2)
print(logs.tolist())
```
   - **Salida esperada (`expectedOutput`)**:
```text
[0.0, 1.0, 2.0, 3.0]
```
   - **Validación**: `mustContain: ["np.log10("]`, `mustNotContain: ["math.log10"]`.
   - **Pista (`hint`)**: Elimina la dependencia de `math` en el cálculo y llama a `np.log10(concs)`.

4. **`pysci-u1-l3-ex4` — Curva de decaimiento exponencial vectorizada**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Encadenar broadcasting escalar y `np.exp` sobre un vector temporal.
   - **Enunciado**: La actividad de un trazador sigue $A(t) = 100 \cdot e^{-0.5 t}$. Para `t = np.array([0.0, 1.0, 2.0])`, evalúa el modelo sin bucles usando `np.exp`, redondea a 3 decimales con `np.round(..., 3)` e imprime `.tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

t = np.array([0.0, 1.0, 2.0])
# Evalúa 100.0 * np.exp(-0.5 * t) redondeado a 3 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
[100.0, 60.653, 36.788]
```
   - **Validación**: `mustContain: ["np.exp", "np.round"]`, `mustNotContain: ["for ", "60.653"]`.
   - **Pista (`hint`)**: Escribe `decaimiento = np.round(100.0 * np.exp(-0.5 * t), 3)`.

---

#### Lección U1-L04: `reshape`, apilamiento (`vstack`/`hstack`) y estadística descriptiva (`mean`, `std`, `median`, `percentile`)

- **Código**: `U1-L04`
- **Título**: `reshape`, apilamiento (`vstack`/`hstack`) y estadística descriptiva (`mean`, `std`, `median`, `percentile`)
- **Duración estimada**: `25 min`
- **xpReward**: `55`
- **Prerequisito**: `U1-L03`

**Objetivo pedagógico**: Reorganizar las dimensiones de un arreglo mediante `reshape`, combinar bloques por filas o columnas con `np.vstack`/`np.hstack` y resumir distribuciones numéricas con `mean`, `std`, `median` y `percentile` a lo largo de ejes específicos.

**Contexto práctico**: Los datos capturados de un instrumento llegan a menudo como un flujo lineal 1D que debe reestructurarse en una tabla de ensayos por muestras, combinarse con nuevos lotes y resumirse mediante promedio, mediana, dispersión y percentiles.

**Teoría detallada**:
El método `.reshape(filas, columnas)` reinterpreta los mismos datos en memoria bajo nuevas dimensiones siempre que el **producto total de elementos coincida** (por ejemplo, `12` elementos pueden convertirse en `(3, 4)` o `(2, 6)`, y `-1` permite que NumPy deduzca automáticamente un eje).

Para concatenar arreglos existentes se usan:
- `np.vstack([a, b])`: apila verticalmente (añade filas; requiere igual número de columnas).
- `np.hstack([a, b])`: apila horizontalmente (añade columnas; requiere igual número de filas).

En estadística descriptiva, NumPy proporciona `np.mean`, `np.std` (desviación estándar poblacional por defecto, `ddof=0`), `np.median` y `np.percentile(arr, q)`. Casi todas las reducciones aceptan `axis=0` (reduce colapsando filas, devuelve una métrica por **columna**) o `axis=1` (reduce colapsando columnas, devuelve una métrica por **fila**).

**Comparación y errores comunes**:
- Pasar a `reshape` una forma cuyo producto difiere del tamaño total (`arr.size`) lanza `ValueError: cannot reshape array`.
- Confundir `axis=0` y `axis=1`: recuerda que `axis` indica **qué eje desaparece** al resumir (`axis=0` colapsa las filas y entrega un resultado por cada columna).
- En `np.std`, NumPy usa `ddof=0` por defecto (desviación poblacional), mientras que Pandas usa `ddof=1` (muestral). Especifica explícitamente si comparas ambos.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Cambio de vista (`reshape`)**: El vector `[1, 2, 3, 4, 5, 6]` pasa a una matriz `2 × 3` conservando el orden fila por fila.
2. **Paso 2 — Apilamiento (`vstack` / `hstack`)**: Dos bloques `2 × 2` unidos con `vstack` dan `4 × 2`; unidos con `hstack` dan `2 × 4`.
3. **Paso 3 — Reducción por eje**: `tabla.mean(axis=0)` promedia verticalmente (`[2.5, 3.5, 4.5]`); `axis=1` promedia horizontalmente (`[2.0, 5.0]`).
4. **Paso 4 — Cuantiles (`median`, `percentile`)**: Ordena internamente los valores para obtener el percentil 50 (mediana) o 75 sin alterar el arreglo original.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u1-l4-ejemplo-1` — Reestructuración con `reshape` y medias por eje**:
  Convierte una secuencia 1D en tabla `2 × 3` y compara `axis=0` frente a `axis=1`.
```python
import numpy as np

crudo = np.arange(1, 7, dtype=np.float64)
tabla = crudo.reshape(2, 3)

print("Tabla:", tabla.tolist())
print("Media eje 0:", tabla.mean(axis=0).tolist())
print("Media eje 1:", tabla.mean(axis=1).tolist())
```
  **`expectedOutput`**:
```text
Tabla: [[1.0, 2.0, 3.0], [4.0, 5.0, 6.0]]
Media eje 0: [2.5, 3.5, 4.5]
Media eje 1: [2.0, 5.0]
```

- **`pysci-u1-l4-ejemplo-2` — Apilamiento vertical y horizontal de bloques**:
  Combina dos matrices `2 × 2` con `np.vstack` y `np.hstack`.
```python
import numpy as np

a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6], [7, 8]])

print("vstack:", np.vstack([a, b]).tolist())
print("hstack:", np.hstack([a, b]).tolist())
```
  **`expectedOutput`**:
```text
vstack: [[1, 2], [3, 4], [5, 6], [7, 8]]
hstack: [[1, 2, 5, 6], [3, 4, 7, 8]]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u1-l4-ex1` — Convertir flujo 1D en matriz de 3 filas**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `.reshape(3, 4)` sobre un vector generado con `np.arange`.
   - **Enunciado**: Crea `v = np.arange(1, 13, dtype=np.int64)`, transfórmalo en una matriz `m` de `3` filas y `4` columnas con `.reshape(3, 4)` e imprime `m.shape` y `m.tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

v = np.arange(1, 13, dtype=np.int64)
# Reorganiza v en forma (3, 4) e imprime shape y tolist()
```
   - **Salida esperada (`expectedOutput`)**:
```text
(3, 4) [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
```
   - **Validación**: `mustContain: [".reshape(", ".shape", ".tolist()"]`, `mustNotContain: ["[1, 2, 3, 4]"]`.
   - **Pista (`hint`)**: `m = v.reshape(3, 4)` conserva los 12 elementos en 3 filas de 4 columnas.

2. **`pysci-u1-l4-ex2` — Unir lotes experimentales por filas**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar matrices compatibles verticalmente con `np.vstack`.
   - **Enunciado**: Tienes `lote1 = np.array([[10, 20], [30, 40]])` y `lote2 = np.array([[50, 60]])`. Únelos verticalmente en `unido` usando `np.vstack` e imprime `unido.shape` y `unido.tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

lote1 = np.array([[10, 20], [30, 40]])
lote2 = np.array([[50, 60]])
# Apila lote1 y lote2 verticalmente
```
   - **Salida esperada (`expectedOutput`)**:
```text
(3, 2) [[10, 20], [30, 40], [50, 60]]
```
   - **Validación**: `mustContain: ["np.vstack("]`, `mustNotContain: ["[[10, 20]"]`.
   - **Pista (`hint`)**: Pasa una lista o tupla con ambos arreglos: `np.vstack([lote1, lote2])`.

3. **`pysci-u1-l4-ex3` — Resumen robusto de muestra con media, mediana y desviación**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Calcular `np.mean`, `np.median` y `np.std` convirtiendo a `float` nativo redondeado.
   - **Enunciado**: Dada `muestra = np.array([12.0, 15.0, 18.0, 22.0, 33.0])`, calcula la media, la mediana y la desviación estándar (`ddof=0`) redondeadas a 2 decimales con `round(float(...), 2)` e imprímelas en una sola línea separadas por espacio.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

muestra = np.array([12.0, 15.0, 18.0, 22.0, 33.0])
# Calcula media, mediana y std (ddof=0) redondeadas a 2 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
20.0 18.0 7.29
```
   - **Validación**: `mustContain: ["np.mean", "np.median", "np.std"]`, `mustNotContain: ["7.29"]`.
   - **Pista (`hint`)**: `round(float(np.mean(muestra)), 2)` y aplica lo mismo a `np.median` y `np.std`.

4. **`pysci-u1-l4-ex4` — Estadísticas por fila y percentil 75 global**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar reducción por `axis=1` con `np.percentile` global.
   - **Enunciado**: Dada la matriz de ensayos `ensayos = np.array([[10.0, 12.0, 14.0], [20.0, 24.0, 26.0]])`, calcula las medias por fila (`axis=1`) en una lista redondeada a 2 decimales y el percentil `75` global (`np.percentile(ensayos, 75)`), imprimiendo ambos en la misma línea.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

ensayos = np.array([[10.0, 12.0, 14.0], [20.0, 24.0, 26.0]])
# Calcula medias por fila (axis=1) y percentil 75 global
```
   - **Salida esperada (`expectedOutput`)**:
```text
[12.0, 23.33] 23.0
```
   - **Validación**: `mustContain: ["axis=1", "np.percentile"]`, `mustNotContain: ["23.33", "23.0"]`.
   - **Pista (`hint`)**: Usa `med = ensayos.mean(axis=1)` y `p75 = float(np.percentile(ensayos, 75))`.

---

#### Examen de la Unidad 1: NumPy científico y cálculo vectorizado

- **Código**: `EXAM-U1`
- **passingScore**: `70`
- **xpReward**: `100`
- **Prerequisito**: `U1-L04`

**Parte 1 — Teoría (`pysci-u1-q1` a `pysci-u1-q6`)**

1. **`pysci-u1-q1`** *(Tema: Constructores de arreglos)*
   - **Enunciado**: ¿Qué diferencia principal existe entre `np.linspace(0.0, 1.0, 5)` y `np.arange(0.0, 1.0, 0.25)`?
   - **Opciones**:
     - `A`: `np.linspace` solo genera enteros y `np.arange` solo flotantes
     - `B`: `np.linspace(0.0, 1.0, 5)` incluye `1.0` produciendo 5 puntos, mientras que `np.arange(0.0, 1.0, 0.25)` excluye el extremo `1.0` produciendo 4 puntos
     - `C`: `np.arange` siempre devuelve una lista nativa de Python
     - `D`: Ambos generan exactamente los mismos 5 valores
   - **Respuesta correcta**: `B`
   - **Explicación**: `np.linspace` controla la cantidad exacta de nodos e incluye `stop` por defecto; `np.arange` usa un paso y excluye el límite superior.

2. **`pysci-u1-q2`** *(Tema: Máscaras booleanas)*
   - **Enunciado**: ¿Cuál es la forma correcta en NumPy de seleccionar los elementos de `arr` que están entre `10` y `20` inclusive?
   - **Opciones**:
     - `A`: `arr[(arr >= 10) & (arr <= 20)]`
     - `B`: `arr[arr >= 10 and arr <= 20]`
     - `C`: `arr[10 <= arr <= 20]`
     - `D`: `arr[arr >= 10 & arr <= 20]`
   - **Respuesta correcta**: `A`
   - **Explicación**: NumPy exige el operador bit a bit `&` y paréntesis alrededor de cada comparación; `and` o comparaciones encadenadas lanzan `ValueError` por ambigüedad booleana.

3. **`pysci-u1-q3`** *(Tema: `np.where`)*
   - **Enunciado**: ¿Qué hace la expresión `np.where(x < 0, 0, x)` sobre un arreglo `x`?
   - **Opciones**:
     - `A`: Elimina los elementos negativos acortando la longitud de `x`
     - `B`: Ordena `x` de menor a mayor
     - `C`: Devuelve un arreglo de la misma forma que `x` reemplazando los negativos por `0` y manteniendo los demás
     - `D`: Devuelve únicamente los índices donde `x < 0` sin valores
   - **Respuesta correcta**: `C`
   - **Explicación**: Cuando recibe tres argumentos, `np.where(cond, a, b)` evalúa la condición elemento a elemento seleccionando de `a` o de `b` y conservando la forma original.

4. **`pysci-u1-q4`** *(Tema: Broadcasting)*
   - **Enunciado**: Una matriz `M` tiene forma `(4, 3)`. ¿Cuál de los siguientes arreglos es compatible para sumarse directamente con `M` mediante *broadcasting*?
   - **Opciones**:
     - `A`: Un vector de forma `(4,)`
     - `B`: Un arreglo de forma `(2, 3)`
     - `C`: Un arreglo de forma `(3, 4)`
     - `D`: Un vector de forma `(3,)` o `(4, 1)`
   - **Respuesta correcta**: `D`
   - **Explicación**: Al alinear por la derecha, `(3,)` pasa a `(1, 3)` (compatible con `(4, 3)`) y `(4, 1)` estira el eje `1` hasta `3`; en cambio `(4,)` se alinea como `(1, 4)`, incompatible con `3`.

5. **`pysci-u1-q5`** *(Tema: `reshape` y apilamiento)*
   - **Enunciado**: Si `a` tiene forma `(2, 3)` y `b` tiene forma `(1, 3)`, ¿qué llamada combina ambos bloques correctamente?
   - **Opciones**:
     - `A`: `np.hstack([a, b])`
     - `B`: `np.vstack([a, b])`, obteniendo forma `(3, 3)`
     - `C`: `a.reshape(1, 3)`
     - `D`: `np.eye([a, b])`
   - **Respuesta correcta**: `B`
   - **Explicación**: `np.vstack` apila por filas, por lo que requiere coincidencia en el número de columnas (`3`), generando una matriz `(2 + 1, 3) = (3, 3)`.

6. **`pysci-u1-q6`** *(Tema: Estadística por eje)*
   - **Enunciado**: En una matriz 2D `datos` de forma `(5, 3)`, ¿qué devuelve `datos.mean(axis=0)`?
   - **Opciones**:
     - `A`: Un único escalar con la media de los 15 elementos
     - `B`: Un vector de 5 elementos (una media por fila)
     - `C`: Un vector de 3 elementos (la media de cada columna)
     - `D`: Una matriz transpuesta `(3, 5)`
   - **Respuesta correcta**: `C`
   - **Explicación**: `axis=0` colapsa el eje de las filas, produciendo un promedio por cada una de las 3 columnas.

**Parte 2 — Práctica (`pysci-u1-p1` a `pysci-u1-p2`)**

1. **`pysci-u1-p1` — Malla temporal y sanitización de velocidades**
   - **Enunciado**: Crea `tiempos = np.linspace(0.0, 4.0, 5)` y parte de `velocidades = np.array([10.0, -5.0, 14.0, 18.0, -2.0])`. Reemplaza los valores negativos por `0.0` usando `np.where`, calcula la media de las velocidades válidas redondeada a 2 decimales y muestra tres líneas con `Tiempos:`, `Validas:` y `Media:`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

velocidades = np.array([10.0, -5.0, 14.0, 18.0, -2.0])
# 1) Crea tiempos con np.linspace(0.0, 4.0, 5)
# 2) Reemplaza negativos con np.where
# 3) Imprime Tiempos, Validas y Media redondeada a 2 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
Tiempos: [0.0, 1.0, 2.0, 3.0, 4.0]
Validas: [10.0, 0.0, 14.0, 18.0, 0.0]
Media: 8.4
```
   - **Validación**: `mustContain: ["np.linspace", "np.where", "np.mean"]`, `mustNotContain: ["8.4"]`.
   - **Pista (`hint`)**: Convierte los elementos con `[round(float(t), 1) for t in tiempos]` y `validas.tolist()`.

2. **`pysci-u1-p2` — Reestructuración, escalado por broadcasting y mediana**
   - **Enunciado**: Crea `matriz = np.arange(1, 7, dtype=np.float64).reshape(2, 3)` y multiplícala por `factor = np.array([2.0, 0.5, 1.0])` usando broadcasting. Imprime en la primera línea `res.shape` y `res.tolist()`, y en la segunda línea `P50:` seguido del percentil 50 (`np.percentile(res, 50)`) redondeado a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

factor = np.array([2.0, 0.5, 1.0])
# Crea matriz 2x3 con arange y reshape, multiplica por factor e imprime forma, lista y P50
```
   - **Salida esperada (`expectedOutput`)**:
```text
(2, 3) [[2.0, 1.0, 3.0], [8.0, 2.5, 6.0]]
P50: 2.75
```
   - **Validación**: `mustContain: ["np.arange", ".reshape(2, 3)", "np.percentile"]`, `mustNotContain: ["2.75"]`.
   - **Pista (`hint`)**: El resultado `res = matriz * factor` aplica broadcasting `(2, 3) * (3,)` columna por columna.

---

### Unidad 2: Álgebra lineal numérica (`algebra-lineal-numerica`)

**Descripción de la unidad**: Aplica álgebra lineal computacional con `numpy.linalg`: cálculo de normas y similitud coseno en espacios vectoriales, operaciones matriciales con transpuesta, `@`, determinante, inversa y rango, y resolución de sistemas lineales junto con descomposición espectral y SVD.

#### Lección U2-L01: Vectores, normas (`np.linalg.norm`), producto punto y similitud coseno

- **Código**: `U2-L01`
- **Título**: Vectores, normas (`np.linalg.norm`), producto punto y similitud coseno
- **Duración estimada**: `20 min`
- **xpReward**: `55`
- **Prerequisito**: `Examen de la Unidad 1`

**Objetivo pedagógico**: Calcular magnitudes vectoriales mediante normas euclidianas, evaluar productos internos (`np.dot` / `@`) y medir proximidad direccional mediante similitud coseno protegiendo contra vectores nulos.

**Contexto práctico**: En recuperación de información, sistemas de recomendación y física computacional, cada documento, estado o fuerza se representa como un vector numérico; comparar su longitud y el ángulo entre dos vectores permite medir semejanza o trabajo mecánico.

**Teoría detallada**:
Un vector $u \in \mathbb{R}^n$ se representa como un `ndarray` 1D. Su **norma euclidiana** (norma $L_2$) mide su longitud geométrica y se calcula con `np.linalg.norm(u)`:
$$\|u\|_2 = \sqrt{\sum_{i=1}^n u_i^2}$$
La distancia euclidiana entre dos vectores $a$ y $b$ equivale simplemente a `np.linalg.norm(a - b)`.

El **producto punto** (`np.dot(u, v)` o `u @ v`) combina componentes paralelas: $\sum u_i v_i = \|u\| \|v\| \cos\theta$. Despejando $\cos\theta$ obtenemos la **similitud coseno**, acotada entre `-1.0` (direcciones opuestas) y `1.0` (misma dirección), pasando por `0.0` (vectores ortogonales):
$$\text{sim\_cos}(u, v) = \frac{u \cdot v}{\|u\|_2 \, \|v\|_2}$$
Normalizar un vector (`u / np.linalg.norm(u)`) produce un vector unitario de longitud `1.0` con la misma dirección.

**Comparación y errores comunes**:
- Multiplicar `u * v` realiza un producto elemento a elemento y devuelve otro vector, mientras que `np.dot(u, v)` o `u @ v` devuelve la suma de los productos (un escalar).
- Dividir por `norm_u * norm_v` cuando alguno de los vectores es el vector cero `[0.0, 0.0]` genera `ZeroDivisionError` o `nan` (`RuntimeWarning`); siempre valida que el denominador sea positivo antes de dividir.
- La distancia euclidiana es sensible a la escala de magnitud, mientras que la similitud coseno depende únicamente del ángulo entre vectores.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Longitud (`norm`)**: Para `u = [3.0, 4.0]`, `np.linalg.norm(u)` suma $3^2 + 4^2 = 25$ y toma $\sqrt{25} = 5.0$.
2. **Paso 2 — Producto punto (`dot`)**: `u @ v` multiplica componente a componente y acumula en un escalar único.
3. **Paso 3 — Vector unitario**: Dividir `u / 5.0` escala las coordenadas a `[0.6, 0.8]` con norma `1.0`.
4. **Paso 4 — Similitud coseno**: El cociente entre producto punto y el producto de normas entrega `1.0` para vectores colineales positivos.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u2-l1-ejemplo-1` — Norma euclidiana, producto punto y similitud coseno**:
  Compara dos vectores colineales calculando su norma, producto interno y coseno del ángulo.
```python
import numpy as np

u = np.array([3.0, 4.0])
v = np.array([6.0, 8.0])

norm_u = float(np.linalg.norm(u))
norm_v = float(np.linalg.norm(v))
cos_sim = float(np.dot(u, v) / (norm_u * norm_v))

print("Norma u:", round(norm_u, 4))
print("Producto punto:", round(float(np.dot(u, v)), 4))
print("Similitud coseno:", round(cos_sim, 4))
```
  **`expectedOutput`**:
```text
Norma u: 5.0
Producto punto: 50.0
Similitud coseno: 1.0
```

- **`pysci-u2-l1-ejemplo-2` — Distancia euclidiana frente a similitud coseno**:
  Evalúa separación geométrica y ángulo entre dos vectores unitarios parciales.
```python
import numpy as np

a = np.array([1.0, 0.0, 1.0])
b = np.array([0.0, 1.0, 1.0])

dist = float(np.linalg.norm(a - b))
sim = float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))

print("Distancia:", round(dist, 4))
print("Coseno:", round(sim, 4))
```
  **`expectedOutput`**:
```text
Distancia: 1.4142
Coseno: 0.5
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u2-l1-ex1` — Magnitud de un vector de fuerza**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Calcular la norma $L_2$ con `np.linalg.norm` y convertir a `float`.
   - **Enunciado**: Dado `vec = np.array([5.0, 12.0])`, calcula su norma euclidiana e imprímela redondeada a 2 decimales (`round(float(...), 2)`).
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

vec = np.array([5.0, 12.0])
# Calcula e imprime la norma euclidiana de vec
```
   - **Salida esperada (`expectedOutput`)**:
```text
13.0
```
   - **Validación**: `mustContain: ["np.linalg.norm"]`, `mustNotContain: ["13.0"]`.
   - **Pista (`hint`)**: Llama a `np.linalg.norm(vec)` y envuélvelo en `round(float(...), 2)`.

2. **`pysci-u2-l1-ex2` — Producto punto entre dos señales**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Evaluar el producto interno usando `np.dot` o `@`.
   - **Enunciado**: Dados `p = np.array([2.0, -1.0, 4.0])` y `q = np.array([3.0, 5.0, 1.0])`, calcula su producto punto e imprímelo redondeado a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

p = np.array([2.0, -1.0, 4.0])
q = np.array([3.0, 5.0, 1.0])
# Calcula el producto punto de p y q
```
   - **Salida esperada (`expectedOutput`)**:
```text
5.0
```
   - **Validación**: `mustContain: ["np.dot"]`, `mustNotContain: ["5.0"]`.
   - **Pista (`hint`)**: `round(float(np.dot(p, q)), 2)` evalúa $2\cdot 3 + (-1)\cdot 5 + 4\cdot 1 = 5.0$.

3. **`pysci-u2-l1-ex3` — Proteger similitud coseno ante vector nulo**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Evitar `nan` o división por cero cuando uno de los vectores tiene norma cero.
   - **Enunciado**: El código actual divide entre el producto de normas aunque `cero = [0.0, 0.0]`, generando `nan`. Agrega una comprobación para que si el denominador es `0.0`, devuelva `0.0` e imprima `round(coseno, 4)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

cero = np.array([0.0, 0.0])
w = np.array([1.0, 2.0])
denom = float(np.linalg.norm(cero) * np.linalg.norm(w))
coseno = float(np.dot(cero, w) / denom)
print(round(coseno, 4))
```
   - **Salida esperada (`expectedOutput`)**:
```text
0.0
```
   - **Validación**: `mustContain: ["denom == 0", "np.linalg.norm"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Usa una expresión condicional: `coseno = 0.0 if denom == 0.0 else float(np.dot(cero, w) / denom)`.

4. **`pysci-u2-l1-ex4` — Normalización unitaria y similitud entre documentos**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Normalizar un vector y calcular similitud coseno en un único flujo.
   - **Enunciado**: Dados `doc1 = np.array([1.0, 2.0, 0.0])` y `doc2 = np.array([2.0, 1.0, 2.0])`, calcula el vector unitario `unit1 = doc1 / np.linalg.norm(doc1)` y la similitud coseno `sim12` entre `doc1` y `doc2`. Imprime en la misma línea la lista de `unit1` redondeada a 4 decimales y `round(sim12, 4)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

doc1 = np.array([1.0, 2.0, 0.0])
doc2 = np.array([2.0, 1.0, 2.0])
# Calcula unit1 y sim12 e imprime ambos redondeados a 4 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
[0.4472, 0.8944, 0.0] 0.5963
```
   - **Validación**: `mustContain: ["np.linalg.norm", "np.dot"]`, `mustNotContain: ["0.4472", "0.5963"]`.
   - **Pista (`hint`)**: `unit1` se imprime como `[round(float(x), 4) for x in unit1]` seguido de `round(sim12, 4)`.

---

#### Lección U2-L02: Matrices 2D, transpuesta (`.T`), multiplicación `@`, determinante (`det`), inversa (`inv`) y rango

- **Código**: `U2-L02`
- **Título**: Matrices 2D, transpuesta (`.T`), multiplicación `@`, determinante (`det`), inversa (`inv`) y rango
- **Duración estimada**: `25 min`
- **xpReward**: `60`
- **Prerequisito**: `U2-L01`

**Objetivo pedagógico**: Transformar matrices 2D mediante transposición, multiplicación matricial `@`, cálculo de determinante, obtención de inversa y verificación de rango lineal para diagnosticar invertibilidad.

**Contexto práctico**: Las transformaciones geométricas, las matrices de covarianza y los modelos de regresión múltiple exigen multiplicar matrices con dimensiones compatibles y comprobar antes si una matriz es singular (`det == 0`) o de rango completo.

**Teoría detallada**:
En NumPy, la propiedad `.T` devuelve la **transpuesta** de una matriz, intercambiando filas por columnas (una matriz `m × n` pasa a `n × m`). Para multiplicar dos matrices según el álgebra lineal ($C = A B$) se utiliza el operador `@` (o `np.matmul(A, B)`), que exige que el número de columnas de `A` coincida con el número de filas de `B`: $(m \times k) @ (k \times n) \to (m \times n)$.

Para matrices cuadradas $n \times n$, el submódulo `numpy.linalg` provee:
- `np.linalg.det(M)`: calcula el **determinante**. Si `abs(det) < 1e-9` (prácticamente cero), la matriz es **singular** y no tiene inversa.
- `np.linalg.inv(M)`: calcula la inversa $M^{-1}$ tal que $M @ M^{-1} = I$ (solo si es invertible).
- `np.linalg.matrix_rank(M)`: calcula el **rango** (número máximo de filas o columnas linealmente independientes). Una matriz cuadrada $n \times n$ es invertible si y solo si su rango es igual a $n$.

**Comparación y errores comunes**:
- Escribir `A * B` calcula el producto elemento a elemento (*Hadamard*), **no** la multiplicación matricial `A @ B`.
- Invertir una matriz singular con `np.linalg.inv` lanza `LinAlgError: Singular matrix` o produce números enormes por ruido de punto flotante; revisa `matrix_rank` o `abs(det)` antes de invertir.
- En matrices con filas muy grandes o mal condicionadas, `matrix_rank` es numéricamente más fiable que `det` para detectar dependencia lineal.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Transposición (`.T`)**: La fila 0 de `X` `(2, 3)` pasa a ser la columna 0 de `X.T` `(3, 2)`.
2. **Paso 2 — Producto matricial (`@`)**: Cada entrada `(i, j)` de `A @ B` es el producto punto entre la fila `i` de `A` y la columna `j` de `B`.
3. **Paso 3 — Diagnóstico (`det` y `matrix_rank`)**: Si las filas son proporcionales, el área/volumen colapsa (`det = 0.0`) y el rango baja de `2` a `1`.
4. **Paso 4 — Verificación de inversa**: Multiplicar `K @ np.linalg.inv(K)` recupera la matriz identidad `[[1.0, 0.0], [0.0, 1.0]]`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u2-l2-ejemplo-1` — Transpuesta y producto matricial `@`**:
  Calcula la transpuesta de `A` y el producto matricial `A @ B`.
```python
import numpy as np

A = np.array([[1.0, 2.0], [3.0, 4.0]])
B = np.array([[2.0, 0.0], [1.0, 2.0]])

print("AT:", A.T.tolist())
print("A@B:", (A @ B).tolist())
```
  **`expectedOutput`**:
```text
AT: [[1.0, 3.0], [2.0, 4.0]]
A@B: [[4.0, 4.0], [10.0, 8.0]]
```

- **`pysci-u2-l2-ejemplo-2` — Determinante, rango e inversa**:
  Inspecciona propiedades espectrales básicas de una matriz invertible `2 × 2`.
```python
import numpy as np

M = np.array([[4.0, 7.0], [2.0, 6.0]])
det_m = float(np.linalg.det(M))
inv_m = np.round(np.linalg.inv(M), 4)
rango = int(np.linalg.matrix_rank(M))

print("Det:", round(det_m, 2), "Rango:", rango)
print("Inv:", inv_m.tolist())
```
  **`expectedOutput`**:
```text
Det: 10.0 Rango: 2
Inv: [[0.6, -0.7], [-0.2, 0.4]]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u2-l2-ex1` — Transposición de matriz rectangular**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `.T` sobre una matriz rectangular y verificar su nueva forma.
   - **Enunciado**: Dada `X = np.array([[1.0, 2.0, 3.0], [4.0, 5.0, 6.0]])`, imprime en una línea `X.T.shape` y `X.T.tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

X = np.array([[1.0, 2.0, 3.0], [4.0, 5.0, 6.0]])
# Imprime la forma y los datos de la transpuesta de X
```
   - **Salida esperada (`expectedOutput`)**:
```text
(3, 2) [[1.0, 4.0], [2.0, 5.0], [3.0, 6.0]]
```
   - **Validación**: `mustContain: [".T.shape", ".T.tolist()"]`, `mustNotContain: ["(3, 2)"]`.
   - **Pista (`hint`)**: `X.T` invierte las dimensiones `(2, 3)` a `(3, 2)`.

2. **`pysci-u2-l2-ex2` — Corregir multiplicación matricial `@`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Distinguir `@` (producto matricial) de `*` (elemento a elemento).
   - **Enunciado**: El código actual multiplica `P` y `Q` elemento a elemento con `*`. Cambia la operación al producto matricial verdadero con `@` e imprime el resultado `.tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

P = np.array([[2.0, 1.0], [0.0, 3.0]])
Q = np.array([[1.0, 4.0], [2.0, 5.0]])
print((P * Q).tolist())
```
   - **Salida esperada (`expectedOutput`)**:
```text
[[4.0, 13.0], [6.0, 15.0]]
```
   - **Validación**: `mustContain: ["P @ Q"]`, `mustNotContain: ["P * Q"]`.
   - **Pista (`hint`)**: Reemplaza `P * Q` por `P @ Q`.

3. **`pysci-u2-l2-ex3` — Diagnóstico de matriz singular**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar dependencia lineal mediante `det` y `matrix_rank` sin invocar `inv`.
   - **Enunciado**: Para `S = np.array([[2.0, 4.0], [1.0, 2.0]])`, calcula `det_s = round(float(np.linalg.det(S)), 4)` y `rk_s = int(np.linalg.matrix_rank(S))`. Imprime ambos seguidos de `"SINGULAR"` si `abs(det_s) < 1e-9` o `"INVERTIBLE"` en caso contrario.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

S = np.array([[2.0, 4.0], [1.0, 2.0]])
# Calcula determinante y rango sin llamar a inv(), e imprime el diagnóstico
```
   - **Salida esperada (`expectedOutput`)**:
```text
0.0 1 SINGULAR
```
   - **Validación**: `mustContain: ["np.linalg.det", "np.linalg.matrix_rank"]`, `mustNotContain: ["np.linalg.inv"]`.
   - **Pista (`hint`)**: La primera fila es exactamente el doble de la segunda, así que el determinante es `0.0` y el rango es `1`.

4. **`pysci-u2-l2-ex4` — Comprobación numérica de la matriz inversa**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `det`, `inv` y `@` para validar $K K^{-1} = I$.
   - **Enunciado**: Para `K = np.array([[3.0, 1.0], [2.0, 4.0]])`, calcula su determinante redondeado a 2 decimales, su inversa `K_inv = np.linalg.inv(K)` y el producto `ident = np.round(K @ K_inv, 4)`. Imprime en la misma línea el determinante y `ident.tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

K = np.array([[3.0, 1.0], [2.0, 4.0]])
# Calcula determinante, inversa y verifica K @ K_inv
```
   - **Salida esperada (`expectedOutput`)**:
```text
10.0 [[1.0, 0.0], [0.0, 1.0]]
```
   - **Validación**: `mustContain: ["np.linalg.det", "np.linalg.inv", "@"]`, `mustNotContain: ["10.0"]`.
   - **Pista (`hint`)**: `ident = np.round(K @ K_inv, 4)` limpia errores de redondeo del orden de `1e-16`.

---

#### Lección U2-L03: Sistemas de ecuaciones lineales (`np.linalg.solve`), autovalores (`eig`) y SVD básica (`svd`)

- **Código**: `U2-L03`
- **Título**: Sistemas de ecuaciones lineales (`np.linalg.solve`), autovalores (`eig`) y SVD básica (`svd`)
- **Duración estimada**: `25 min`
- **xpReward**: `65`
- **Prerequisito**: `U2-L02`

**Objetivo pedagógico**: Resolver sistemas lineales $Ax = b$ con `np.linalg.solve`, extraer valores propios de matrices cuadradas con `eig`/`eigvalsh` y descomponer matrices arbitrarias mediante SVD (`np.linalg.svd`).

**Contexto práctico**: Desde equilibrar corrientes en un circuito eléctrico hasta comprimir imágenes o calcular componentes principales (PCA), las descomposiciones matriciales y los resolvedores directos permiten modelar sistemas acoplados con estabilidad numérica.

**Teoría detallada**:
Para resolver un sistema de ecuaciones lineales $A x = b$ (donde $A$ es cuadrada invertible), **no debes calcular `np.linalg.inv(A) @ b`**. El método `np.linalg.solve(A, b)` utiliza factorización LU optimizada, es más rápido y evita errores numéricos de inversión explícita. El residuo $\|Ax - b\|_2$ permite comprobar la precisión de la solución.

Las descomposiciones matriciales clave en `numpy.linalg` son:
- `vals, vecs = np.linalg.eig(C)`: obtiene los autovalores (`vals`) y autovectores por columna (`vecs`) de una matriz cuadrada $C$ tales que $C v = \lambda v$. Si la matriz es simétrica real ($C = C^T$), `np.linalg.eigvalsh(C)` o `eigh(C)` garantiza autovalores reales ordenados sin partes imaginarias espurias.
- `U, S, Vt = np.linalg.svd(M, full_matrices=False)`: la **Descomposición en Valores Singulares (SVD)** funciona para **cualquier** matriz rectangular $m \times n$, factorizándola en $M = U \, \operatorname{diag}(S) \, V^T$, donde los valores singulares `S` son no negativos y decrecientes.

**Comparación y errores comunes**:
- Usar `np.linalg.inv(A) @ b` en sistemas mal condicionados pierde dígitos significativos frente a `np.linalg.solve(A, b)`.
- En `np.linalg.eig`, los autovalores no siempre llegan ordenados y pueden incluir tipo `complex` por redondeo en matrices casi simétricas; para matrices simétricas reales prefiere `eigvalsh`/`eigh`.
- En `np.linalg.svd`, el tercer valor retornado ya viene transpuesto (`Vt`, es decir $V^T$), por lo que la reconstrucción correcta es `U @ np.diag(S) @ Vt` (no `Vt.T`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Sistema lineal (`solve`)**: `A_sys @ x = b_sys` encuentra la intersección única de las rectas en `[1.0, 3.0]`.
2. **Paso 2 — Verificación de residuo**: `np.linalg.norm(A_sys @ sol - b_sys)` confirma que el error residual es `0.0`.
3. **Paso 3 — Autovalores (`eig`)**: Para la diagonal `[[2, 0], [0, 5]]`, los factores de estiramiento en ejes propios son `2.0` y `5.0`.
4. **Paso 4 — Reconstrucción SVD**: `U @ np.diag(S) @ Vt` recompone exactamente la matriz original a partir de sus valores singulares.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u2-l3-ejemplo-1` — Resolución directa de sistema lineal y residuo**:
  Resuelve $2x + y = 5$, $x + 3y = 10$ con `np.linalg.solve` y verifica la norma del residuo.
```python
import numpy as np

A_sys = np.array([[2.0, 1.0], [1.0, 3.0]])
b_sys = np.array([5.0, 10.0])
sol = np.linalg.solve(A_sys, b_sys)

print("Solucion:", [round(float(x), 4) for x in sol])
print("Residuo:", round(float(np.linalg.norm(A_sys @ sol - b_sys)), 6))
```
  **`expectedOutput`**:
```text
Solucion: [1.0, 3.0]
Residuo: 0.0
```

- **`pysci-u2-l3-ejemplo-2` — Autovalores con `eig` y valores singulares con `svd`**:
  Extrae autovalores y valores singulares de una matriz diagonal escalada.
```python
import numpy as np

C = np.array([[2.0, 0.0], [0.0, 5.0]])
vals, vecs = np.linalg.eig(C)
U, S_svd, Vt = np.linalg.svd(C)

print("Autovalores:", sorted([round(float(v.real), 4) for v in vals]))
print("Singulares:", [round(float(s), 4) for s in S_svd])
```
  **`expectedOutput`**:
```text
Autovalores: [2.0, 5.0]
Singulares: [5.0, 2.0]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u2-l3-ex1` — Resolver sistema `2 × 2` con `np.linalg.solve`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Invocar `np.linalg.solve(A, b)` sobre un sistema lineal estándar.
   - **Enunciado**: Resuelve $x + y = 6$ y $2x - y = 0$ definiendo `A1 = np.array([[1.0, 1.0], [2.0, -1.0]])` y `b1 = np.array([6.0, 0.0])`. Imprime `[round(float(v), 2) for v in x1]`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

A1 = np.array([[1.0, 1.0], [2.0, -1.0]])
b1 = np.array([6.0, 0.0])
# Resuelve A1 x = b1 usando np.linalg.solve
```
   - **Salida esperada (`expectedOutput`)**:
```text
[2.0, 4.0]
```
   - **Validación**: `mustContain: ["np.linalg.solve"]`, `mustNotContain: ["np.linalg.inv", "2.0, 4.0"]`.
   - **Pista (`hint`)**: `x1 = np.linalg.solve(A1, b1)`.

2. **`pysci-u2-l3-ex2` — Autovalores reales de matriz simétrica**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Extraer autovalores reales ordenados con `np.linalg.eigvalsh`.
   - **Enunciado**: Dada la matriz simétrica `D = np.array([[4.0, 1.0], [1.0, 4.0]])`, calcula sus autovalores usando `np.linalg.eigvalsh(D)` e imprime la lista redondeada a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

D = np.array([[4.0, 1.0], [1.0, 4.0]])
# Calcula los autovalores reales de D con eigvalsh
```
   - **Salida esperada (`expectedOutput`)**:
```text
[3.0, 5.0]
```
   - **Validación**: `mustContain: ["np.linalg.eigvalsh"]`, `mustNotContain: ["3.0, 5.0"]`.
   - **Pista (`hint`)**: `eigvalsh` devuelve directamente los autovalores reales ordenados de menor a mayor.

3. **`pysci-u2-l3-ex3` — Reparar reconstrucción de matriz rectangular con SVD**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el error típico de transponer `Vt` al reconstruir una matriz desde SVD.
   - **Enunciado**: El código intenta reconstruir `M_svd` `(3, 2)` desde su SVD económica (`full_matrices=False`), pero transpuesta erróneamente `Vt.T` provoca fallo de forma. Corrige la reconstrucción para usar `Vt` directamente e imprime los valores singulares redondeados a 2 decimales y la norma del error de reconstrucción.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

M_svd = np.array([[3.0, 0.0], [0.0, 1.0], [0.0, 0.0]])
U_m, S_m, Vt_m = np.linalg.svd(M_svd, full_matrices=False)
recons = U_m @ np.diag(S_m) @ Vt_m.T
print([round(float(s), 2) for s in S_m], round(float(np.linalg.norm(M_svd - recons)), 6))
```
   - **Salida esperada (`expectedOutput`)**:
```text
[3.0, 1.0] 0.0
```
   - **Validación**: `mustContain: ["np.linalg.svd", "np.diag("]`, `mustNotContain: ["Vt_m.T"]`.
   - **Pista (`hint`)**: `np.linalg.svd` ya devuelve $V^T$ en `Vt_m`, así que basta con `U_m @ np.diag(S_m) @ Vt_m`.

4. **`pysci-u2-l3-ex4` — Sistema `3 × 3` y validación de residuo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Resolver un sistema `3 × 3` completo y validar su exactitud residual.
   - **Enunciado**: Resuelve `R x = rhs` para `R = np.array([[3.0, 2.0, -1.0], [2.0, -2.0, 4.0], [-1.0, 0.5, -1.0]])` y `rhs = np.array([1.0, -2.0, 0.0])`. Calcula `err = float(np.linalg.norm(R @ sol3 - rhs))` e imprime `[round(float(v), 3) for v in sol3]` junto con `round(err, 6)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

R = np.array([[3.0, 2.0, -1.0], [2.0, -2.0, 4.0], [-1.0, 0.5, -1.0]])
rhs = np.array([1.0, -2.0, 0.0])
# Resuelve el sistema y calcula la norma del residuo
```
   - **Salida esperada (`expectedOutput`)**:
```text
[1.0, -2.0, -2.0] 0.0
```
   - **Validación**: `mustContain: ["np.linalg.solve", "np.linalg.norm"]`, `mustNotContain: ["-2.0, -2.0"]`.
   - **Pista (`hint`)**: Usa `sol3 = np.linalg.solve(R, rhs)` y luego evalúa `R @ sol3 - rhs`.

---

#### Examen de la Unidad 2: Álgebra lineal numérica

- **Código**: `EXAM-U2`
- **passingScore**: `70`
- **xpReward**: `110`
- **Prerequisito**: `U2-L03`

**Parte 1 — Teoría (`pysci-u2-q1` a `pysci-u2-q5`)**

1. **`pysci-u2-q1`** *(Tema: Similitud coseno)*
   - **Enunciado**: Si dos vectores no nulos `u` y `v` son ortogonales (perpendiculares), ¿cuál es su similitud coseno?
   - **Opciones**:
     - `A`: `1.0`
     - `B`: `-1.0`
     - `C`: `0.0`
     - `D`: Igual a la norma de `u - v`
   - **Respuesta correcta**: `C`
   - **Explicación**: Cuando dos vectores forman un ángulo de $90^\circ$, su producto punto es $0$, por lo que $\cos(90^\circ) = 0.0$.

2. **`pysci-u2-q2`** *(Tema: Operador `@` vs `*`)*
   - **Enunciado**: Para matrices `A` de forma `(2, 3)` y `B` de forma `(3, 4)`, ¿qué operación realiza el producto matricial estándar?
   - **Opciones**:
     - `A`: `A @ B`, produciendo forma `(2, 4)`
     - `B`: `A * B`, produciendo forma `(2, 4)`
     - `C`: `A.T @ B`, produciendo forma `(3, 4)`
     - `D`: `np.dot(B, A)`
   - **Respuesta correcta**: `A`
   - **Explicación**: El operador `@` (equivalente a `np.matmul`) realiza la multiplicación matricial $(2\times 3)(3\times 4) \to (2\times 4)$; `*` fallaría por formas incompatibles en broadcasting.

3. **`pysci-u2-q3`** *(Tema: Determinante y rango)*
   - **Enunciado**: Una matriz cuadrada `M` de tamaño `3 × 3` tiene `np.linalg.matrix_rank(M) == 2`. ¿Qué afirmación es verdadera?
   - **Opciones**:
     - `A`: Su determinante es positivo y distinto de cero
     - `B`: Tiene inversa exacta única mediante `np.linalg.inv(M)`
     - `C`: Sus columnas son linealmente independientes
     - `D`: Es singular (determinante cero) y no tiene inversa
   - **Respuesta correcta**: `D`
   - **Explicación**: Una matriz $3 \times 3$ con rango $2 < 3$ posee dependencia lineal entre sus filas/columnas, por lo que su determinante es cero y no es invertible.

4. **`pysci-u2-q4`** *(Tema: `np.linalg.solve`)*
   - **Enunciado**: ¿Por qué se recomienda `np.linalg.solve(A, b)` sobre `np.linalg.inv(A) @ b` para resolver $Ax = b$?
   - **Opciones**:
     - `A`: Porque `solve` solo funciona con matrices rectangulares
     - `B`: Porque `solve` usa factorización directa más rápida y numéricamente más estable que invertir explícitamente `A`
     - `C`: Porque `inv` siempre devuelve enteros
     - `D`: Porque `@` no funciona con vectores 1D
   - **Respuesta correcta**: `B`
   - **Explicación**: Calcular la inversa completa multiplica el costo computacional y amplifica errores de redondeo en comparación con la resolución directa por factorización LU.

5. **`pysci-u2-q5`** *(Tema: SVD)*
   - **Enunciado**: ¿Qué ventaja clave tiene `np.linalg.svd` frente a `np.linalg.eig`?
   - **Opciones**:
     - `A`: Solo acepta matrices `2 × 2`
     - `B`: Devuelve siempre un único vector 1D
     - `C`: Se aplica únicamente a matrices simétricas
     - `D`: Permite descomponer cualquier matriz rectangular $m \times n$, no solo matrices cuadradas
   - **Respuesta correcta**: `D`
   - **Explicación**: Los autovalores clásicos (`eig`) solo se definen para matrices cuadradas, mientras que SVD existe para toda matriz real o compleja de cualquier forma $m \times n$.

**Parte 2 — Práctica (`pysci-u2-p1` a `pysci-u2-p2`)**

1. **`pysci-u2-p1` — Diagnóstico de invertibilidad y solución de sistema lineal**
   - **Enunciado**: Para `A_e = np.array([[2.0, 3.0], [1.0, -1.0]])` y `b_e = np.array([8.0, -1.0])`, calcula el determinante de `A_e` redondeado a 2 decimales y resuelve `A_e x = b_e` con `np.linalg.solve`. Imprime `Det:` y `Sol:` en dos líneas.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

A_e = np.array([[2.0, 3.0], [1.0, -1.0]])
b_e = np.array([8.0, -1.0])
# Calcula determinante y resuelve el sistema lineal
```
   - **Salida esperada (`expectedOutput`)**:
```text
Det: -5.0
Sol: [1.0, 2.0]
```
   - **Validación**: `mustContain: ["np.linalg.det", "np.linalg.solve"]`, `mustNotContain: ["-5.0", "1.0, 2.0"]`.
   - **Pista (`hint`)**: Imprime `"Det:", round(float(np.linalg.det(A_e)), 2)` y `"Sol:", [round(float(v), 2) for v in x_e]`.

2. **`pysci-u2-p2` — Similitud coseno, rango y valores singulares de un par de vectores**
   - **Enunciado**: Dados `v1 = np.array([1.0, 2.0, 2.0])` y `v2 = np.array([2.0, 1.0, 2.0])`, calcula su similitud coseno redondeada a 4 decimales, apílalos verticalmente en `M_e = np.vstack([v1, v2])`, obtén el rango de `M_e` y sus valores singulares mediante `np.linalg.svd(M_e, full_matrices=False)` redondeados a 4 decimales. Imprime `Coseno:`, `Rango:` y `Singulares:` en tres líneas.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

v1 = np.array([1.0, 2.0, 2.0])
v2 = np.array([2.0, 1.0, 2.0])
# Calcula similitud coseno, apila con vstack, calcula rango y SVD
```
   - **Salida esperada (`expectedOutput`)**:
```text
Coseno: 0.8889
Rango: 2
Singulares: [4.1231, 1.0]
```
   - **Validación**: `mustContain: ["np.linalg.norm", "np.vstack", "np.linalg.matrix_rank", "np.linalg.svd"]`, `mustNotContain: ["0.8889", "4.1231"]`.
   - **Pista (`hint`)**: `_, s_e, _ = np.linalg.svd(M_e, full_matrices=False)` extrae directamente el vector de valores singulares.

---
### Unidad 3: Análisis tabular con Pandas (`analisis-con-pandas`)

**Descripción de la unidad**: Manipula conjuntos de datos tabulares heterogéneos con `pandas`: indexación explícita y posicional en `Series` y `DataFrame`, filtrado booleano determinista, limpieza de valores faltantes/duplicados, agrupaciones (`groupby`/`pivot_table`) y fusión de tablas (`merge`/`concat`).

#### Lección U3-L01: `Series` y `DataFrame` (creación, índices, `.loc`/`.iloc`, `.shape` y `.describe`)

- **Código**: `U3-L01`
- **Título**: `Series` y `DataFrame` (creación, índices, `.loc`/`.iloc`, `.shape` y `.describe`)
- **Duración estimada**: `20 min`
- **xpReward**: `55`
- **Prerequisito**: `Examen de la Unidad 2`

**Objetivo pedagógico**: Construir estructuras tabulares `Series` y `DataFrame` con índices personalizados, distinguir la indexación por etiqueta (`.loc`) de la indexación entera posicional (`.iloc`) e inspeccionar dimensiones y estadísticas con `.shape` y `.describe()`.

**Contexto práctico**: A diferencia de las matrices homogéneas de NumPy, los registros experimentales combinan texto, fechas, categorías y mediciones numéricas con nombres de columna e identificadores de muestra que facilitan la trazabilidad.

**Teoría detallada**:
Una `pd.Series` es un arreglo unidimensional etiquetado (valores + índice), mientras que un `pd.DataFrame` es una tabla bidimensional cuyas columnas son `Series` que comparten un índice de filas. Puedes construir un `DataFrame` a partir de un diccionario donde cada clave es el nombre de columna y cada valor una lista o arreglo.

Para acceder a filas y columnas sin ambigüedad existen dos selectores fundamentales:
- `.loc[etiqueta_fila, etiqueta_col]`: selecciona por **nombre/etiqueta** del índice (en rangos `a:b`, ambos extremos son inclusivos).
- `.iloc[pos_fila, pos_col]`: selecciona por **posición entera** basada en `0` (en rangos `0:2`, el extremo final es exclusivo, igual que en listas).

Además, `df.shape` devuelve `(num_filas, num_columnas)` y `df["col"].describe()` genera un resumen con conteo (`count`), media (`mean`), desviación (`std`), mínimo, cuartiles (`25%`, `50%`, `75%`) y máximo.

**Comparación y errores comunes**:
- Cuando el índice de un `DataFrame` usa enteros personalizados como `[101, 102, 103]`, `df.loc[101]` busca la etiqueta `101`, mientras que `df.iloc[0]` busca la primera fila física; escribir `df.loc[0]` lanzaría `KeyError`.
- Usar `df[0]` para pedir una fila lanza `KeyError`, porque los corchetes simples sobre un `DataFrame` indexan nombres de columna (`df["masa"]`), no filas.
- En Pandas, `.std()` dentro de `.describe()` usa `ddof=1` (desviación muestral), a diferencia de `np.std()` que usa `ddof=0` por defecto.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Estructura `Series`**: `[21.5, 22.0, 20.8]` queda emparejado con las etiquetas `["L1", "L2", "L3"]`.
2. **Paso 2 — Tabla `DataFrame`**: Un diccionario de 3 claves con 3 elementos crea una tabla de `.shape == (3, 3)`.
3. **Paso 3 — `.loc` vs `.iloc`**: `.loc["C2", "ciudad"]` resuelve por nombre de fila y columna; `.iloc[2, 1]` resuelve por coordenadas numéricas `(2, 1)`.
4. **Paso 4 — Resumen `.describe()`**: Resume la columna numérica devolviendo una `Series` indexada por `"count"`, `"mean"`, `"50%"` y `"max"`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u3-l1-ejemplo-1` — Indexación por etiqueta y posición en `Series`**:
  Crea una serie etiquetada de temperaturas y consulta valores con `.loc` y `.iloc`.
```python
import pandas as pd

s = pd.Series([21.5, 22.0, 20.8], index=["L1", "L2", "L3"])

print("Media:", round(float(s.mean()), 2))
print("L2:", float(s.loc["L2"]), "Pos0:", float(s.iloc[0]))
```
  **`expectedOutput`**:
```text
Media: 21.43
L2: 22.0 Pos0: 21.5
```

- **`pysci-u3-l1-ejemplo-2` — Creación de `DataFrame`, `.shape` y `.describe()`**:
  Construye una tabla de laboratorio y extrae métricas concretas desde `.describe()`.
```python
import pandas as pd

df = pd.DataFrame({
    "muestra": ["A", "B", "C"],
    "masa": [10.0, 15.0, 20.0],
    "pH": [6.8, 7.0, 7.2]
})
desc = df["masa"].describe()

print("Shape:", df.shape)
print("Count:", int(desc["count"]), "Mean:", round(float(desc["mean"]), 2), "Max:", round(float(desc["max"]), 2))
```
  **`expectedOutput`**:
```text
Shape: (3, 3)
Count: 3 Mean: 15.0 Max: 20.0
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u3-l1-ex1` — Serie etiquetada de lecturas de sensor**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Crear una `pd.Series` con índice personalizado y consultar con `.loc`.
   - **Enunciado**: Crea `serie = pd.Series([12.0, 18.0, 15.0], index=["S1", "S2", "S3"])`. Imprime en una línea el valor de `"S2"` usando `.loc["S2"]` y la media de la serie redondeada a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

# Crea la Series con etiquetas S1, S2, S3 e imprime S2 y la media
```
   - **Salida esperada (`expectedOutput`)**:
```text
18.0 15.0
```
   - **Validación**: `mustContain: ["pd.Series", ".loc[\"S2\"]", ".mean()"]`, `mustNotContain: ["18.0 15.0"]`.
   - **Pista (`hint`)**: Convierte a `float(...)` para imprimir escalares nativos limpios.

2. **`pysci-u3-l1-ex2` — Consulta mixta con `.shape`, `.loc` y `.iloc` en `DataFrame`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Construir un `DataFrame` con índice explícito y leer celdas por etiqueta y por posición.
   - **Enunciado**: Crea `tabla = pd.DataFrame({"ciudad": ["Norte", "Sur", "Centro"], "lluvia": [14.0, 28.0, 19.0]}, index=["C1", "C2", "C3"])`. Imprime en una línea `tabla.shape`, `str(tabla.loc["C2", "ciudad"])` y `float(tabla.iloc[2, 1])`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

# Construye tabla e imprime shape, ciudad de C2 vía .loc y lluvia en posición [2, 1] vía .iloc
```
   - **Salida esperada (`expectedOutput`)**:
```text
(3, 2) Sur 19.0
```
   - **Validación**: `mustContain: ["pd.DataFrame", ".shape", ".loc[", ".iloc["]`, `mustNotContain: ["Sur"]`.
   - **Pista (`hint`)**: `tabla.iloc[2, 1]` accede a la tercera fila (`index 2`) y segunda columna (`lluvia`, `index 1`).

3. **`pysci-u3-l1-ex3` — Depurar índice entero frente a posición en `.loc`/`.iloc`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Distinguir etiquetas numéricas de fila (`101`, `102`, `103`) de posiciones enteras (`0`, `1`, `2`).
   - **Enunciado**: El código falla porque usa `.loc[0, "temp"]` sobre un índice etiquetado `[101, 102, 103]` y `.iloc[102, 0]` fuera de rango. Corrígelo para obtener la temperatura de la fila etiquetada `101` con `.loc` y la temperatura de la segunda fila física (posición `1`) con `.iloc`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

med = pd.DataFrame({"temp": [10.0, 20.0, 30.0]}, index=[101, 102, 103])
print(float(med.loc[0, "temp"]), float(med.iloc[102, 0]))
```
   - **Salida esperada (`expectedOutput`)**:
```text
10.0 20.0
```
   - **Validación**: `mustContain: [".loc[101", ".iloc[1"]`, `mustNotContain: [".loc[0", ".iloc[102"]`.
   - **Pista (`hint`)**: `.loc` busca etiquetas del índice (`101`), mientras que `.iloc` siempre cuenta desde `0` (`1`).

4. **`pysci-u3-l1-ex4` — Perfil estadístico de dosis-respuesta con `.describe()`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Extraer forma estructural y métricas seleccionadas de `.describe()`.
   - **Enunciado**: Dado `ensayo = pd.DataFrame({"dosis": [5.0, 10.0, 15.0, 20.0], "respuesta": [2.0, 4.0, 6.0, 8.0]})`, calcula `res_desc = ensayo["respuesta"].describe()` e imprime en una línea `ensayo.shape`, la media (`res_desc["mean"]`) y la mediana (`res_desc["50%"]`) redondeadas a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

ensayo = pd.DataFrame({"dosis": [5.0, 10.0, 15.0, 20.0], "respuesta": [2.0, 4.0, 6.0, 8.0]})
# Obtén describe() de respuesta e imprime shape, media y 50%
```
   - **Salida esperada (`expectedOutput`)**:
```text
(4, 2) 5.0 5.0
```
   - **Validación**: `mustContain: [".describe()", "[\"mean\"]", "[\"50%\"]"]`, `mustNotContain: ["(4, 2) 5.0"]`.
   - **Pista (`hint`)**: El percentil 50 se almacena bajo la clave `"50%"` en la Serie devuelta por `.describe()`.

---

#### Lección U3-L02: Filtrado booleano compuesto, columnas calculadas y ordenamiento determinista (`sort_values`)

- **Código**: `U3-L02`
- **Título**: Filtrado booleano compuesto, columnas calculadas y ordenamiento determinista (`sort_values`)
- **Duración estimada**: `25 min`
- **xpReward**: `60`
- **Prerequisito**: `U3-L01`

**Objetivo pedagógico**: Filtrar filas de un `DataFrame` combinando condiciones booleanas con `&` y `|`, derivar nuevas columnas mediante operaciones vectorizadas y ordenar resultados de forma determinista con `sort_values` y desempates explícitos.

**Contexto práctico**: En cualquier análisis experimental necesitas descartar mediciones con bandera de error, calcular magnitudes derivadas (como densidad o tasa de acierto) y presentar los registros ordenados sin ambigüedades ante empates.

**Teoría detallada**:
El filtrado de filas en Pandas sigue la misma sintaxis vectorizada que NumPy: cada condición sobre una columna genera una `Series` booleana, y se combinan con `&` (Y), `|` (O) y `~` (NO) rodeadas por paréntesis:
```python
df[(df["temp"] >= 20.0) & (df["estado"] == "OK")]
```
Para añadir o derivar una columna nueva basta con asignarla vectorialmente: `df["densidad"] = df["masa"] / df["vol"]`, evitando iterar fila por fila.

Para ordenar un `DataFrame` de forma **determinista** incluso cuando existen valores repetidos en la métrica principal, se pasa una lista de columnas y otra de sentidos en `sort_values(by=["densidad", "id"], ascending=[False, True])`: primero ordena por densidad descendente y desempata alfabéticamente por `id` ascendente.

**Comparación y errores comunes**:
- Usar `and`/`or` en filtros de `DataFrame` lanza `ValueError: The truth value of a Series is ambiguous`.
- Ordenar por una única columna cuando hay empates puede depender del orden de entrada; especificar una columna clave de desempate en `by=[...]` garantiza reproducibilidad.
- Modificar una columna sobre un subconjunto filtrado sin `.copy()` puede disparar `SettingWithCopyWarning`; calcula columnas antes de filtrar o usa `.copy()` explícito.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Máscaras compuestas**: `(temp >= 20.0)` y `(estado == "OK")` generan dos columnas booleanas que se cruzan con `&`.
2. **Paso 2 — Columna derivada**: `lab["masa"] / lab["vol"]` divide vectorialmente ambos vectores y agrega `"densidad"`.
3. **Paso 3 — Orden primario**: `sort_values` agrupa primero los valores más altos de `"densidad"` (`5.0` antes que `3.0`).
4. **Paso 4 — Desempate determinista**: Entre `M2` y `M1` (ambos con `5.0`), el criterio secundario `"id"` ascendente ubica a `M1` primero.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u3-l2-ejemplo-1` — Filtro booleano compuesto y ordenamiento con desempate**:
  Filtra sensores activos dentro de rango y los ordena por temperatura descendente y nombre ascendente.
```python
import pandas as pd

df2 = pd.DataFrame({
    "sensor": ["S1", "S2", "S3", "S4"],
    "temp": [22.0, 31.0, 28.0, 19.0],
    "estado": ["OK", "OK", "FAIL", "OK"]
})
filtro = df2[(df2["temp"] >= 20.0) & (df2["estado"] == "OK")].sort_values(
    by=["temp", "sensor"], ascending=[False, True]
)
print(filtro["sensor"].tolist())
```
  **`expectedOutput`**:
```text
['S2', 'S1']
```

- **`pysci-u3-l2-ejemplo-2` — Columna calculada de densidad y desempate por `id`**:
  Calcula una columna derivada y ordena de forma totalmente reproducible.
```python
import pandas as pd

lab = pd.DataFrame({
    "id": ["M2", "M1", "M3"],
    "masa": [10.0, 20.0, 15.0],
    "vol": [2.0, 4.0, 5.0]
})
lab["densidad"] = lab["masa"] / lab["vol"]
ordenado = lab.sort_values(by=["densidad", "id"], ascending=[False, True])

print(list(zip(ordenado["id"].tolist(), [round(float(d), 2) for d in ordenado["densidad"]])))
```
  **`expectedOutput`**:
```text
[('M1', 5.0), ('M2', 5.0), ('M3', 3.0)]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u3-l2-ex1` — Selección simple de registros por umbral**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Filtrar un `DataFrame` con una condición booleana simple.
   - **Enunciado**: Dado `inv = pd.DataFrame({"codigo": ["A", "B", "C", "D"], "valor": [45, 80, 60, 30]})`, filtra las filas con `valor >= 50` e imprime `altos["codigo"].tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

inv = pd.DataFrame({"codigo": ["A", "B", "C", "D"], "valor": [45, 80, 60, 30]})
# Filtra valor >= 50 e imprime la lista de códigos
```
   - **Salida esperada (`expectedOutput`)**:
```text
['B', 'C']
```
   - **Validación**: `mustContain: ["inv[", ">= 50", ".tolist()"]`, `mustNotContain: ["['B', 'C']"]`.
   - **Pista (`hint`)**: `altos = inv[inv["valor"] >= 50]`.

2. **`pysci-u3-l2-ex2` — Columna calculada de masa pura**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Crear una nueva columna multiplicando dos columnas existentes sin bucles.
   - **Enunciado**: Dado `exp = pd.DataFrame({"reactivo": ["R1", "R2", "R3"], "masa_g": [10.0, 25.0, 15.0], "pureza": [0.9, 0.8, 1.0]})`, crea la columna `exp["masa_pura"] = exp["masa_g"] * exp["pureza"]` e imprime `[round(float(x), 2) for x in exp["masa_pura"]]`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

exp = pd.DataFrame({"reactivo": ["R1", "R2", "R3"], "masa_g": [10.0, 25.0, 15.0], "pureza": [0.9, 0.8, 1.0]})
# Calcula masa_pura vectorialmente e imprime redondeado a 2 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
[9.0, 20.0, 15.0]
```
   - **Validación**: `mustContain: ["exp[\"masa_pura\"]"]`, `mustNotContain: ["for ", "9.0, 20.0"]`.
   - **Pista (`hint`)**: Multiplica `exp["masa_g"] * exp["pureza"]`.

3. **`pysci-u3-l2-ex3` — Depurar filtro compuesto con `&` y ordenamiento**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el error de `and` y falta de paréntesis en un filtro de Pandas.
   - **Enunciado**: El código falla con `ValueError` porque usa `and` en vez de `&` y omite paréntesis alrededor de cada comparación. Corrígelo para seleccionar estaciones con `ppm >= 90` y `activo == True`, ordenadas ascendentemente por `"zona"`, e imprime `sel["zona"].tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

est = pd.DataFrame({"zona": ["Z2", "Z1", "Z3"], "ppm": [120, 95, 150], "activo": [True, True, False]})
sel = est[est["ppm"] >= 90 and est["activo"]].sort_values(by="zona", ascending=True)
print(sel["zona"].tolist())
```
   - **Salida esperada (`expectedOutput`)**:
```text
['Z1', 'Z2']
```
   - **Validación**: `mustContain: ["&", ".sort_values("]`, `mustNotContain: [" and "]`.
   - **Pista (`hint`)**: Escribe `(est["ppm"] >= 90) & (est["activo"])`.

4. **`pysci-u3-l2-ex4` — Ranking determinista de lotes por tasa de acierto**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar columna derivada, filtro booleano y `sort_values` multicolumna.
   - **Enunciado**: Dado `lotes`, calcula `lotes["tasa"] = lotes["aciertos"] / lotes["total"]`, filtra aquellos con `tasa >= 0.85` y ordénalos por `tasa` descendente y `lote` ascendente. Imprime `top["lote"].tolist()` y las tasas redondeadas a 2 decimales en la misma línea.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

lotes = pd.DataFrame({
    "lote": ["L2", "L1", "L3", "L4"],
    "aciertos": [18, 24, 24, 15],
    "total": [20, 30, 25, 20]
})
# Calcula tasa, filtra >= 0.85, ordena por tasa desc y lote asc
```
   - **Salida esperada (`expectedOutput`)**:
```text
['L3', 'L2'] [0.96, 0.9]
```
   - **Validación**: `mustContain: ["sort_values", "ascending=[False, True]"]`, `mustNotContain: ["0.96"]`.
   - **Pista (`hint`)**: `by=["tasa", "lote"]` con `ascending=[False, True]` desempata deterministamente si dos lotes empatan.

---

#### Lección U3-L03: Limpieza de datos (`isna`, `fillna`, `dropna`, conversión de tipos `.astype`, `drop_duplicates`)

- **Código**: `U3-L03`
- **Título**: Limpieza de datos (`isna`, `fillna`, `dropna`, conversión de tipos `.astype`, `drop_duplicates`)
- **Duración estimada**: `25 min`
- **xpReward**: `65`
- **Prerequisito**: `U3-L02`

**Objetivo pedagógico**: Auditar valores ausentes con `isna()`, imputarlos o descartarlos con `fillna`/`dropna`, eliminar registros repetidos mediante `drop_duplicates` y convertir columnas de texto a tipos numéricos con `.astype`.

**Contexto práctico**: Los archivos exportados de instrumentos y encuestas rara vez llegan listos para modelar: suelen contener celdas vacías (`NaN`/`None`), duplicados por reenvío de paquetes y números almacenados como cadenas (`object`).

**Teoría detallada**:
Antes de calcular promedios o ajustar modelos en Pandas conviene ejecutar un protocolo de higiene de datos:
1. **Detectar nulos**: `df["col"].isna()` devuelve una máscara booleana de `True` donde falta el dato (`NaN` o `None`); `.isna().sum()` cuenta cuántos hay.
2. **Imputar o eliminar nulos**: `df.fillna({"col": valor})` (o `df["col"].fillna(valor)`) rellena faltantes con un valor seguro o estadístico como la media; `df.dropna(subset=["col"])` descarta las filas donde falten columnas críticas.
3. **Eliminar duplicados**: `df.drop_duplicates(subset=["id"])` conserva la primera aparición de cada identificador y descarta repeticiones.
4. **Convertir tipos**: tras limpiar nulos o texto, `df["col"].astype(float)` o `.astype(int)` convierte columnas de tipo cadena (`str`/`object`) al tipo numérico adecuado para operar matemáticamente.

**Comparación y errores comunes**:
- Llamar a `.astype(int)` sobre una columna que todavía contiene `None` o `NaN` falla con `ValueError`/`IntCastingNaNError`; siempre limpia o imputa nulos **antes** de convertir a `int`.
- Olvidar reasignar el resultado (`df.dropna()` sin `df = df.dropna()`) deja el `DataFrame` original sin cambios; evita `inplace=True` por ser desaconsejado en Pandas moderno y usa reasignación explícita (y `.copy()` tras filtrar).
- Usar `fillna` con un diccionario `df.fillna({"col": val})` es más seguro en Pandas 2.x que encadenar asignaciones sobre vistas parciales.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Detección (`isna`)**: El registro `["A", "B", "C"]` marca `True` en la posición `"B"` donde falta `"valor"`.
2. **Paso 2 — Deduplicación (`drop_duplicates`)**: Dos filas con `"id" == "1"` se colapsan en una sola entrada única.
3. **Paso 3 — Imputación o descarte (`fillna` / `dropna`)**: Se sustituye `NaN` por `20.0` (media) o se descarta la fila incompleta antes de tipar.
4. **Paso 4 — Conversión (`.astype`)**: Las cadenas `"10.5"` y `"20.0"` pasan a `float64`, habilitando sumas y promedios reales.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u3-l3-ejemplo-1` — Conteo e imputación por media con `isna` y `fillna`**:
  Cuenta valores faltantes y rellena la columna usando su promedio observado.
```python
import numpy as np
import pandas as pd

sucio = pd.DataFrame({"id": ["A", "B", "C"], "valor": [10.0, np.nan, 30.0]})
print("Nulos:", int(sucio["valor"].isna().sum()))

relleno = sucio.fillna({"valor": float(sucio["valor"].mean())})
print("Relleno:", [round(float(v), 2) for v in relleno["valor"]])
```
  **`expectedOutput`**:
```text
Nulos: 1
Relleno: [10.0, 20.0, 30.0]
```

- **`pysci-u3-l3-ejemplo-2` — Deduplicación, `dropna` y conversión `.astype`**:
  Elimina duplicados por `id`, descarta precios nulos y convierte tipos a `int` y `float`.
```python
import pandas as pd

crudo = pd.DataFrame({"id": ["1", "1", "2", "3"], "precio": ["10.5", "10.5", "20.0", None]})
limpio = crudo.drop_duplicates(subset=["id"]).dropna(subset=["precio"]).copy()
limpio["id"] = limpio["id"].astype(int)
limpio["precio"] = limpio["precio"].astype(float)

print(list(zip(limpio["id"].tolist(), limpio["precio"].tolist())))
```
  **`expectedOutput`**:
```text
[(1, 10.5), (2, 20.0)]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u3-l3-ex1` — Contar nulos y filas válidas**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Medir ausencia de datos con `.isna().sum()` y filas restantes con `.dropna()`.
   - **Enunciado**: Dado `d1 = pd.DataFrame({"x": [1.0, None, 3.0, None]})`, imprime en una línea el número de nulos en `"x"` (`int(d1["x"].isna().sum())`) y el número de filas tras `d1.dropna()` (`d1.dropna().shape[0]`).
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

d1 = pd.DataFrame({"x": [1.0, None, 3.0, None]})
# Imprime cantidad de nulos y número de filas tras dropna()
```
   - **Salida esperada (`expectedOutput`)**:
```text
2 2
```
   - **Validación**: `mustContain: [".isna().sum()", ".dropna()"]`, `mustNotContain: ["2 2"]`.
   - **Pista (`hint`)**: `d1.dropna().shape[0]` devuelve el número de filas válidas restantes.

2. **`pysci-u3-l3-ex2` — Imputar valores faltantes con `fillna(0.0)`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Reemplazar `None`/`NaN` de forma inmutable reasignando el resultado de `.fillna()`.
   - **Enunciado**: Dado `d2 = pd.DataFrame({"p": [4.0, None, 8.0, None]})`, reemplaza los faltantes de `"p"` por `0.0` usando `.fillna(0.0)` e imprime `[float(v) for v in d2["p"]]`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

d2 = pd.DataFrame({"p": [4.0, None, 8.0, None]})
# Imputa 0.0 en la columna p e imprime la lista de floats
```
   - **Salida esperada (`expectedOutput`)**:
```text
[4.0, 0.0, 8.0, 0.0]
```
   - **Validación**: `mustContain: [".fillna(0.0)"]`, `mustNotContain: ["4.0, 0.0"]`.
   - **Pista (`hint`)**: Reasigna la columna: `d2["p"] = d2["p"].fillna(0.0)`.

3. **`pysci-u3-l3-ex3` — Reparar suma de columna textual mediante `.astype(int)`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un fallo de concatenación de cadenas al sumar una columna sin tipar.
   - **Enunciado**: El código actual suma cadenas (`"479"`) porque `"cantidad"` es de tipo texto. Convierte la columna a entero con `.astype(int)` antes de calcular la suma e imprime `int(d3["cantidad"].sum())`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

d3 = pd.DataFrame({"cantidad": ["4", "7", "9"]})
print(d3["cantidad"].sum())
```
   - **Salida esperada (`expectedOutput`)**:
```text
20
```
   - **Validación**: `mustContain: [".astype(int)"]`, `mustNotContain: ["20"]`.
   - **Pista (`hint`)**: Añade `d3["cantidad"] = d3["cantidad"].astype(int)` antes del `print`.

4. **`pysci-u3-l3-ex4` — Flujo completo de limpieza tabular**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Encadenar `drop_duplicates`, `dropna`, `.astype(float)` y agregación media.
   - **Enunciado**: Dado `reg = pd.DataFrame({"codigo": ["A1", "A1", "A2", "A3"], "lectura": ["12.5", "12.5", None, "17.5"]})`, elimina duplicados por `"codigo"`, descarta filas con `"lectura"` nula, convierte `"lectura"` a `float` e imprime `reg["codigo"].tolist()` y la media redondeada a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

reg = pd.DataFrame({
    "codigo": ["A1", "A1", "A2", "A3"],
    "lectura": ["12.5", "12.5", None, "17.5"]
})
# Deduplica por codigo, elimina nulos en lectura, convierte a float e imprime códigos y media
```
   - **Salida esperada (`expectedOutput`)**:
```text
['A1', 'A3'] 15.0
```
   - **Validación**: `mustContain: ["drop_duplicates", "dropna", ".astype(float)"]`, `mustNotContain: ["15.0"]`.
   - **Pista (`hint`)**: Aplica `.copy()` tras `dropna` para evitar advertencias al asignar `reg["lectura"] = ...`.

---

#### Lección U3-L04: Agrupaciones (`groupby`, `agg`), `pivot_table` y unión de tablas (`merge`/`concat`)

- **Código**: `U3-L04`
- **Título**: Agrupaciones (`groupby`, `agg`), `pivot_table` y unión de tablas (`merge`/`concat`)
- **Duración estimada**: `25 min`
- **xpReward**: `70`
- **Prerequisito**: `U3-L03`

**Objetivo pedagógico**: Resumir métricas por categoría mediante `groupby` + `agg`, reestructurar datos cruzados con `pivot_table` y combinar múltiples tablas relacionadas con `pd.merge` y `pd.concat`.

**Contexto práctico**: Los estudios científicos suelen separar metadatos de sujetos o estaciones en una tabla maestra y mediciones repetidas en otra; unirlas por clave, agruparlas por tratamiento y tabular promedios cruzados es la base de todo reporte analítico.

**Teoría detallada**:
El patrón **dividir-aplicar-combinar** se implementa en Pandas con `groupby("col_grupo")["col_valor"].agg(["count", "mean", "max"])`, que particiona las filas por categoría y calcula múltiples estadísticas en una sola pasada. Ordenar el índice resultante con `.sort_index()` asegura un orden alfabético determinista.

Cuando deseas cruzar dos variables categóricas (una como filas y otra como columnas), `df.pivot_table(index="fila", columns="col", values="val", aggfunc="mean")` construye una matriz de resumen bidimensional.

Para combinar varios `DataFrame`:
- `pd.concat([df1, df2], ignore_index=True)`: apila tablas con las mismas columnas regenerando un índice limpio `0..N-1`.
- `pd.merge(izq, der, on="clave", how="inner")`: realiza un cruce relacional estilo SQL (`inner`, `left`, `right`, `outer`) emparejando filas por columna llave.

**Comparación y errores comunes**:
- Usar `pd.concat` sin `ignore_index=True` conserva índices repetidos (`0, 1, 0, 1`), lo que causa errores posteriores al indexar con `.loc[0]`.
- En `pd.merge(..., how="inner")`, las claves que no existen en ambas tablas desaparecen; si necesitas conservar todos los registros de la tabla principal utiliza `how="left"`.
- Confiar en el orden implícito de `groupby` sin `.sort_index()` (o `sort=True`) puede variar si luego se reordenan grupos o categorías.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Partición (`groupby`)**: Las filas de `"Control"` y `"Trat"` se agrupan en cubetas separadas por etiqueta.
2. **Paso 2 — Agregación múltiple (`agg`)**: Cada cubeta produce simultáneamente `count`, `mean` y `max` en columnas independientes.
3. **Paso 3 — Tabla dinámica (`pivot_table`)**: `"dia"` pasa a ser el eje vertical, `"turno"` el eje horizontal y `"flujo"` el valor medio en cada celda.
4. **Paso 4 — Unión relacional (`merge`)**: `pd.merge(visitas, pacientes, on="pid")` enriquece cada medición con el grupo clínico del paciente.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u3-l4-ejemplo-1` — Agrupación y múltiples agregaciones con `groupby` y `agg`**:
  Agrupa mediciones experimentales por grupo y calcula conteo, media y máximo.
```python
import pandas as pd

ens = pd.DataFrame({
    "grupo": ["Control", "Control", "Trat", "Trat"],
    "valor": [10.0, 14.0, 20.0, 26.0]
})
res_g = ens.groupby("grupo")["valor"].agg(["count", "mean", "max"]).sort_index()

print(res_g.index.tolist(), [round(float(x), 2) for x in res_g["mean"]])
```
  **`expectedOutput`**:
```text
['Control', 'Trat'] [12.0, 23.0]
```

- **`pysci-u3-l4-ejemplo-2` — Unión relacional por clave con `pd.merge`**:
  Combina metadatos de estaciones con lecturas de temperatura ordenadas por `id`.
```python
import pandas as pd

sens = pd.DataFrame({"id": [1, 2], "zona": ["Norte", "Sur"]})
meds = pd.DataFrame({"id": [1, 2], "temp": [21.5, 25.0]})
unido = pd.merge(sens, meds, on="id", how="inner").sort_values("id")

print(list(zip(unido["zona"].tolist(), [float(t) for t in unido["temp"]])))
```
  **`expectedOutput`**:
```text
[('Norte', 21.5), ('Sur', 25.0)]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u3-l4-ex1` — Promedio de energía por categoría**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `groupby` con `.mean()` y `.sort_index()`.
   - **Enunciado**: Dado `g_df = pd.DataFrame({"categoria": ["A", "B", "A", "B"], "energia": [10.0, 30.0, 20.0, 50.0]})`, calcula el promedio por `"categoria"`, ordénalo por índice e imprime el diccionario `{k: round(float(v), 2) for k, v in g_res.items()}`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

g_df = pd.DataFrame({"categoria": ["A", "B", "A", "B"], "energia": [10.0, 30.0, 20.0, 50.0]})
# Agrupa por categoria, calcula media y muestra el diccionario redondeado
```
   - **Salida esperada (`expectedOutput`)**:
```text
{'A': 15.0, 'B': 40.0}
```
   - **Validación**: `mustContain: [".groupby(", ".mean()"]`, `mustNotContain: ["15.0", "40.0"]`.
   - **Pista (`hint`)**: `g_res = g_df.groupby("categoria")["energia"].mean().sort_index()`.

2. **`pysci-u3-l4-ex2` — Matriz cruzada con `pivot_table`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Construir una tabla pivote con `index`, `columns`, `values` y `aggfunc`.
   - **Enunciado**: Dado `piv_df`, construye `piv = piv_df.pivot_table(index="dia", columns="turno", values="flujo", aggfunc="mean")` e imprime en una línea los valores de `("D1", "T")` y `("D2", "M")` redondeados a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

piv_df = pd.DataFrame({
    "dia": ["D1", "D1", "D2", "D2"],
    "turno": ["M", "T", "M", "T"],
    "flujo": [10.0, 20.0, 30.0, 40.0]
})
# Crea piv con pivot_table e imprime D1/T y D2/M
```
   - **Salida esperada (`expectedOutput`)**:
```text
20.0 30.0
```
   - **Validación**: `mustContain: [".pivot_table("]`, `mustNotContain: ["20.0 30.0"]`.
   - **Pista (`hint`)**: Accede a cada celda de la tabla pivote mediante `piv.loc["D1", "T"]` y `piv.loc["D2", "M"]`.

3. **`pysci-u3-l4-ex3` — Corregir índices duplicados al concatenar lotes**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Usar `ignore_index=True` en `pd.concat` para evitar índices repetidos.
   - **Enunciado**: Al concatenar `p1` y `p2` sin `ignore_index=True`, el índice queda `[0, 1, 0, 1]`. Añade `ignore_index=True` a `pd.concat` e imprime `cat.shape`, `cat["id"].tolist()` y `int(cat["a"].sum())`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

p1 = pd.DataFrame({"id": [1, 2], "a": [10, 20]})
p2 = pd.DataFrame({"id": [3, 4], "a": [30, 40]})
cat = pd.concat([p1, p2])
print(cat.shape, cat["id"].tolist(), int(cat["a"].sum()))
```
   - **Salida esperada (`expectedOutput`)**:
```text
(4, 2) [1, 2, 3, 4] 100
```
   - **Validación**: `mustContain: ["pd.concat", "ignore_index=True"]`, `mustNotContain: ["100"]`.
   - **Pista (`hint`)**: Pasa `ignore_index=True` como segundo argumento en `pd.concat([p1, p2], ignore_index=True)`.

4. **`pysci-u3-l4-ex4` — Cruce clínico con `merge` y agregación por grupo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `pd.merge` y `groupby(...).agg(...)` en un flujo analítico completo.
   - **Enunciado**: Une `visitas` con `pacientes` por `"pid"` (`how="inner"`), agrupa por `"grupo"` calculando `["count", "mean"]` sobre `"glucosa"` ordenado por índice, e imprime en una línea los nombres de grupo, los conteos como enteros y las medias redondeadas a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

pacientes = pd.DataFrame({"pid": [1, 2, 3], "grupo": ["A", "B", "A"]})
visitas = pd.DataFrame({"pid": [1, 2, 3, 1], "glucosa": [90.0, 110.0, 100.0, 94.0]})
# Haz merge por pid, agrupa por grupo con count y mean, e imprime grupos, conteos y medias
```
   - **Salida esperada (`expectedOutput`)**:
```text
['A', 'B'] [3, 1] [94.67, 110.0]
```
   - **Validación**: `mustContain: ["pd.merge", ".groupby(", ".agg("]`, `mustNotContain: ["94.67"]`.
   - **Pista (`hint`)**: `agg_vis = m_vis.groupby("grupo")["glucosa"].agg(["count", "mean"]).sort_index()`.

---

#### Examen de la Unidad 3: Análisis tabular con Pandas

- **Código**: `EXAM-U3`
- **passingScore**: `70`
- **xpReward**: `120`
- **Prerequisito**: `U3-L04`

**Parte 1 — Teoría (`pysci-u3-q1` a `pysci-u3-q6`)**

1. **`pysci-u3-q1`** *(Tema: `.loc` vs `.iloc`)*
   - **Enunciado**: Dado un `DataFrame` con índice `["M1", "M2", "M3"]`, ¿qué expresión obtiene la segunda fila utilizando indexación estrictamente posicional?
   - **Opciones**:
     - `A`: `df.iloc[1]`
     - `B`: `df.loc[1]`
     - `C`: `df[1]`
     - `D`: `df.iloc["M2"]`
   - **Respuesta correcta**: `A`
   - **Explicación**: `.iloc` usa índices enteros basados en `0` (`1` corresponde a la segunda fila), mientras que `.loc` exige la etiqueta `"M2"`.

2. **`pysci-u3-q2`** *(Tema: Filtrado booleano)*
   - **Enunciado**: ¿Cuál es la forma válida de filtrar filas donde `edad >= 18` o `permiso == True` en un `DataFrame` `df`?
   - **Opciones**:
     - `A`: `df[df["edad"] >= 18 or df["permiso"] == True]`
     - `B`: `df[(df["edad"] >= 18) | (df["permiso"] == True)]`
     - `C`: `df[df["edad"] >= 18 | df["permiso"] == True]`
     - `D`: `df.where("edad >= 18 or permiso")`
   - **Respuesta correcta**: `B`
   - **Explicación**: Pandas requiere `|` (OR vectorizado) y paréntesis alrededor de cada condición booleana.

3. **`pysci-u3-q3`** *(Tema: Conversión segura de tipos)*
   - **Enunciado**: Una columna `"dosis"` tiene tipo texto y contiene un valor `None`. ¿Qué orden de pasos evita errores al convertirla a entero?
   - **Opciones**:
     - `A`: Llamar primero a `.astype(int)` y luego a `.fillna(0)`
     - `B`: Ordenar con `sort_values()` antes de convertir
     - `C`: Llamar a `.describe()` antes de `.astype(int)`
     - `D`: Eliminar o imputar los nulos (`dropna` o `fillna`) antes de ejecutar `.astype(int)`
   - **Respuesta correcta**: `D`
   - **Explicación**: El tipo entero estándar `int64` no admite `NaN`/`None`, por lo que hay que limpiar o rellenar los nulos antes de convertir con `.astype(int)`.

4. **`pysci-u3-q4`** *(Tema: `sort_values` determinista)*
   - **Enunciado**: ¿Cómo ordenas `df` por `"puntaje"` descendente y, en caso de empate, por `"codigo"` ascendente?
   - **Opciones**:
     - `A`: `df.sort_values(by=["puntaje", "codigo"], ascending=[False, True])`
     - `B`: `df.sort_values(by="puntaje", ascending=True)`
     - `C`: `df.groupby("puntaje").sort_index()`
     - `D`: `df.sort_values(by=["codigo", "puntaje"], ascending=False)`
   - **Respuesta correcta**: `A`
   - **Explicación**: Pasar listas paralelas a `by` y `ascending` define la prioridad de ordenamiento y su sentido columna por columna.

5. **`pysci-u3-q5`** *(Tema: `pd.concat`)*
   - **Enunciado**: ¿Para qué sirve el parámetro `ignore_index=True` en `pd.concat([df1, df2], ignore_index=True)`?
   - **Opciones**:
     - `A`: Ignora las columnas repetidas y elimina nulos
     - `B`: Convierte el resultado en un arreglo NumPy sin columnas
     - `C`: Reinicia el índice de filas a `0, 1, ..., N-1` evitando índices duplicados de los bloques originales
     - `D`: Ordena alfabéticamente todas las columnas
   - **Respuesta correcta**: `C`
   - **Explicación**: Sin `ignore_index=True`, `pd.concat` conserva los índices originales de `df1` y `df2`, generando etiquetas repetidas.

6. **`pysci-u3-q6`** *(Tema: `pd.merge`)*
   - **Enunciado**: Al unir dos tablas `mediciones` y `estaciones` mediante `pd.merge(mediciones, estaciones, on="id", how="inner")`, ¿qué filas aparecen en el resultado?
   - **Opciones**:
     - `A`: Todas las filas de `mediciones`, aunque no tengan correspondencia en `estaciones`
     - `B`: Únicamente las filas cuyo `"id"` existe en ambas tablas
     - `C`: Solo las filas con valores nulos en `"id"`
     - `D`: Un producto cartesiano sin usar la columna `"id"`
   - **Respuesta correcta**: `B`
   - **Explicación**: `how="inner"` realiza la intersección por la clave `"id"`, conservando solo coincidencias presentes en ambos `DataFrame`.

**Parte 2 — Práctica (`pysci-u3-p1` a `pysci-u3-p2`)**

1. **`pysci-u3-p1` — Limpieza integral y filtrado de registros experimentales**
   - **Enunciado**: A partir de `raw_e`, elimina duplicados por `"muestra"`, descarta filas con `"valor"` nulo, convierte `"valor"` a `float`, filtra las filas con `estado == "OK"` y ordénalas ascendentemente por `"muestra"`. Imprime `Muestras:` con la lista de muestras y `Media:` con la media redondeada a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

raw_e = pd.DataFrame({
    "muestra": ["M1", "M1", "M2", "M3", "M4"],
    "estado": ["OK", "OK", "FAIL", "OK", "OK"],
    "valor": ["10.0", "10.0", "50.0", None, "20.0"]
})
# Limpia duplicados y nulos, convierte a float, filtra OK y ordena por muestra
```
   - **Salida esperada (`expectedOutput`)**:
```text
Muestras: ['M1', 'M4']
Media: 15.0
```
   - **Validación**: `mustContain: ["drop_duplicates", "dropna", ".astype(float)", "sort_values"]`, `mustNotContain: ["15.0"]`.
   - **Pista (`hint`)**: Aplica `.copy()` tras `dropna` antes de reasignar `clean_e["valor"] = clean_e["valor"].astype(float)`.

2. **`pysci-u3-p2` — Unión de tablas y resumen agrupado de precipitaciones**
   - **Dificultad**: Integrador de Unidad 3
   - **Enunciado**: Une `t_med` con `t_est` por `"estacion"` (`how="inner"`), agrupa por `"estacion"` calculando `["count", "sum", "mean"]` sobre `"lluvia"` ordenado por índice e imprime para `"E1"` y `"E2"` su conteo entero, suma y media redondeadas a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

t_est = pd.DataFrame({"estacion": ["E1", "E2"], "region": ["Norte", "Norte"]})
t_med = pd.DataFrame({"estacion": ["E1", "E1", "E2"], "lluvia": [12.0, 18.0, 30.0]})
# Realiza merge, agrupa por estacion con count, sum y mean, e imprime E1 y E2
```
   - **Salida esperada (`expectedOutput`)**:
```text
E1: 2 30.0 15.0
E2: 1 30.0 30.0
```
   - **Validación**: `mustContain: ["pd.merge", ".groupby(", ".agg("]`, `mustNotContain: ["30.0 15.0"]`.
   - **Pista (`hint`)**: Consulta cada estación con `res_jm.loc["E1", "count"]`, `"sum"` y `"mean"`.

---

### Unidad 4: Visualización científica con Matplotlib (`visualizacion-matplotlib`)

**Descripción de la unidad**: Domina la interfaz orientada a objetos (`Figure` y `Axes`) de Matplotlib sobre el backend `Agg` en el `workspace` temporal, construyendo gráficos de líneas, dispersión, barras, histogramas, diagramas de caja y paneles múltiples con verificación determinista en `stdout`.

#### Lección U4-L01: Arquitectura `Figure`/`Axes` en backend `Agg` (`matplotlib.use("Agg")`), guardado PNG/SVG en workspace temporal y verificación de ejes/datos

- **Código**: `U4-L01`
- **Título**: Arquitectura `Figure`/`Axes` en backend `Agg` (`matplotlib.use("Agg")`), guardado PNG/SVG en workspace temporal y verificación de ejes/datos
- **Duración estimada**: `20 min`
- **xpReward**: `60`
- **Prerequisito**: `Examen de la Unidad 3`

**Objetivo pedagógico**: Configurar explícitamente el backend no interactivo `Agg`, construir gráficas usando la interfaz orientada a objetos (`fig, ax = plt.subplots()`), guardar archivos PNG/SVG en rutas relativas y verificar metadatos deterministas del lienzo y sus artistas.

**Contexto práctico**: En servidores de procesamiento y pipelines automatizados no existe pantalla gráfica; configurar `Agg`, exportar figuras vectoriales o raster en disco temporal y comprobar programáticamente que los ejes y series quedaron bien trazados evita reportes en blanco.

**Teoría detallada**:
Matplotlib distingue dos capas clave:
- **`Figure` (`fig`)**: el lienzo completo que contiene uno o más paneles y gestiona el tamaño (`figsize=(ancho, alto)` en pulgadas) y la exportación (`fig.savefig("ruta.png", dpi=100)` o `"ruta.svg"`).
- **`Axes` (`ax`)**: cada área de trazado individual con sus ejes X/Y, título (`ax.set_title(...)`), etiquetas (`ax.set_xlabel(...)`, `ax.set_ylabel(...)`) y artistas gráficos (`ax.lines`, `ax.patches`, `ax.collections`).

En entornos *headless* como el worker de CodeNexus (`MPLBACKEND="Agg"`), se debe invocar `matplotlib.use("Agg")` **antes** de importar `matplotlib.pyplot` para renderizar en memoria sin requerir servidor gráfico X11/GUI. Tras guardar el archivo con ruta relativa en el `workspace` temporal, siempre debes cerrar la figura con `plt.close(fig)` para liberar memoria y verificar en `stdout` tanto propiedades de `ax` (`get_title()`, `len(ax.lines)`, `get_ydata()`) como la existencia no vacía del archivo (`Path(...).exists()` y `stat().st_size > 0`).

**Comparación y errores comunes**:
- Importar `matplotlib.pyplot` **antes** de `matplotlib.use("Agg")` puede inicializar un backend equivocado en sistemas sin entorno gráfico.
- Llamar a `plt.show()` en un worker con `Agg` no muestra ventana y no sustituye a `fig.savefig(...)`; usa siempre `fig.savefig(...)` seguido de `plt.close(fig)`.
- Comparar el tamaño exacto en bytes de un PNG entre máquinas (`size == 15420`) es frágil por diferencias de fuentes del sistema; comprueba `Path(ruta).exists()` y `Path(ruta).stat().st_size > 0` junto con los metadatos exactos de `Axes`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Backend `Agg`**: `matplotlib.use("Agg")` activa el renderizador sin pantalla antes de cargar `pyplot`.
2. **Paso 2 — Instanciación OO**: `fig, ax = plt.subplots(figsize=(6, 4))` crea un lienzo `Figure` con un `Axes` vacío.
3. **Paso 3 — Poblamiento de artistas**: `ax.plot(x, y)` añade un objeto `Line2D` dentro de `ax.lines`, conservando los datos exactos.
4. **Paso 4 — Exportación y cierre**: `fig.savefig("curva.png")` vuelca los píxeles al `workspace` temporal y `plt.close(fig)` libera recursos.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u4-l1-ejemplo-1` — Exportación PNG en `Agg` y auditoría de `Axes`**:
  Genera una gráfica lineal en backend `Agg`, la guarda en `curva.png` y valida su título, ejes y archivo.
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(6, 4))
ax.plot([0, 1, 2, 3], [0.0, 1.0, 4.0, 9.0])
ax.set_title("Curva cuadratica")
ax.set_xlabel("x")
ax.set_ylabel("y")

salida = Path("curva.png")
fig.savefig(salida, dpi=100)
plt.close(fig)

print("Titulo:", ax.get_title(), "Lineas:", len(ax.lines))
print("Y:", [float(v) for v in ax.lines[0].get_ydata()])
print("PNG ok:", salida.exists() and salida.stat().st_size > 0)
```
  **`expectedOutput`**:
```text
Titulo: Curva cuadratica Lineas: 1
Y: [0.0, 1.0, 4.0, 9.0]
PNG ok: True
```

- **`pysci-u4-l1-ejemplo-2` — Exportación vectorial SVG y verificación de cabecera**:
  Guarda una figura en formato vectorial SVG y verifica el etiquetado XML `<svg` en disco.
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3], [2.0, 4.0, 6.0])
ax.set_title("Recta lineal")

ruta_svg = Path("recta.svg")
fig.savefig(ruta_svg, format="svg")
plt.close(fig)

contenido = ruta_svg.read_text(encoding="utf-8")
print("Axes:", len(fig.axes), "SVG valido:", "<svg" in contenido and ruta_svg.stat().st_size > 0)
```
  **`expectedOutput`**:
```text
Axes: 1 SVG valido: True
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u4-l1-ex1` — Lienzo básico y guardado PNG relativo**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Inicializar `Figure`/`Axes` en `Agg`, guardar un PNG y comprobar su existencia.
   - **Enunciado**: Configura `Agg`, crea `fig, ax = plt.subplots()`, traza `x = [1, 2, 3]` contra `y = [10, 20, 30]`, asigna el título `"Tendencia"` y guarda en `"tendencia.png"`. Cierra la figura con `plt.close(fig)` e imprime `ax.get_title()`, `len(ax.lines)` y `Path("tendencia.png").exists()`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

# Crea fig, ax, grafica [1, 2, 3] vs [10, 20, 30], pon título "Tendencia", guarda tendencia.png y verifica
```
   - **Salida esperada (`expectedOutput`)**:
```text
Tendencia 1 True
```
   - **Validación**: `mustContain: ["plt.subplots", "ax.set_title", "fig.savefig", "plt.close"]`, `mustNotContain: ["plt.show"]`.
   - **Pista (`hint`)**: Imprime `print(ax.get_title(), len(ax.lines), Path("tendencia.png").exists())`.

2. **`pysci-u4-l1-ex2` — Etiquetas de ejes y exportación SVG**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Definir `xlabel`/`ylabel`, guardar en SVG y validar la etiqueta `<svg`.
   - **Enunciado**: Traza `t = [0, 1, 2]` y `v = [5.0, 7.5, 10.0]` en un `Axes`, configura `xlabel = "Tiempo (s)"` y `ylabel = "Voltaje (V)"`, guarda `"senal.svg"` (`format="svg"`) y cierra la figura. Imprime `ax.get_xlabel()`, `ax.get_ylabel()` y `"<svg" in Path("senal.svg").read_text(encoding="utf-8")`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

# Traza la señal, etiqueta ambos ejes, exporta a senal.svg y verifica
```
   - **Salida esperada (`expectedOutput`)**:
```text
Tiempo (s) Voltaje (V) True
```
   - **Validación**: `mustContain: ["set_xlabel", "set_ylabel", "senal.svg"]`, `mustNotContain: ["Tiempo (s) Voltaje (V) True"]`.
   - **Pista (`hint`)**: Pasa `format="svg"` a `fig.savefig("senal.svg", format="svg")`.

3. **`pysci-u4-l1-ex3` — Depurar orden de backend y ruta absoluta prohibida**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un script que importa `pyplot` antes de `use("Agg")` e intenta guardar fuera del `workspace`.
   - **Enunciado**: El código actual importa `pyplot` antes de fijar `Agg`, intenta guardar en `"/root/prohibido.png"` y omite `plt.close(fig)`. Corrige el orden del backend, cambia la ruta a `"salida_ok.png"` en el directorio actual, añade `plt.close(fig)` e imprime `Path("salida_ok.png").exists() and Path("salida_ok.png").stat().st_size > 0`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib.pyplot as plt
import matplotlib
matplotlib.use("Agg")

fig, ax = plt.subplots()
ax.plot([0, 1], [1, 2])
fig.savefig("/root/prohibido.png")
print(Path("salida_ok.png").exists())
```
   - **Salida esperada (`expectedOutput`)**:
```text
True
```
   - **Validación**: `mustContain: ["matplotlib.use(\"Agg\")", "salida_ok.png", "plt.close"]`, `mustNotContain: ["/root/"]`.
   - **Pista (`hint`)**: Coloca `import matplotlib; matplotlib.use("Agg")` antes de `import matplotlib.pyplot as plt`.

4. **`pysci-u4-l1-ex4` — Auditoría completa de datos trazados en `Line2D`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Extraer coordenadas directamente del objeto `Axes` tras guardar y cerrar.
   - **Enunciado**: Con `x = np.linspace(0.0, 2.0, 5)` e `y = x * 3.0`, crea una figura con tamaño `(5, 3)`, traza `y` frente a `x`, titúlala `"Escala lineal"`, guárdala en `"auditoria.png"` y ciérrala. Imprime el tamaño de archivo no vacío (`True/False`), los valores Y recuperados desde `ax.lines[0].get_ydata()` como lista de `float` redondeados a 2 decimales y `ax.get_xlim()`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = np.linspace(0.0, 2.0, 5)
y = x * 3.0
# Grafica en (5, 3), guarda auditoria.png, cierra e imprime verificación, get_ydata() y límites X redondeados
```
   - **Salida esperada (`expectedOutput`)**:
```text
True [0.0, 1.5, 3.0, 4.5, 6.0]
```
   - **Validación**: `mustContain: ["np.linspace", "get_ydata()", "auditoria.png", "plt.close"]`, `mustNotContain: ["1.5, 3.0"]`.
   - **Pista (`hint`)**: Imprime `print(Path("auditoria.png").stat().st_size > 0, [round(float(v), 2) for v in ax.lines[0].get_ydata()])`.

---

#### Lección U4-L02: Gráficos de líneas, dispersión (`scatter`), títulos, leyendas, grillas y formatos de color accesibles

- **Código**: `U4-L02`
- **Título**: Gráficos de líneas, dispersión (`scatter`), títulos, leyendas, grillas y formatos de color accesibles
- **Duración estimada**: `25 min`
- **xpReward**: `65`
- **Prerequisito**: `U4-L01`

**Objetivo pedagógico**: Superponer curvas continuas (`ax.plot`) y nubes de puntos (`ax.scatter`) con paletas accesibles para daltonismo, estilos de trazo diferenciados, grillas suaves y leyendas verificables.

**Contexto práctico**: Al contrastar mediciones experimentales discretas contra un modelo teórico continuo, combinar `scatter` y `plot` con colores de alto contraste y marcadores distintos garantiza legibilidad incluso en impresión monocroma o para lectores con daltonismo.

**Teoría detallada**:
Cuando comparas varias series en un mismo `Axes`:
- **`ax.plot(x, y, label=..., color=..., linestyle=..., marker=...)`** dibuja líneas continuas o punteadas (`"-"`, `"--"`, `":"`) almacenadas en `ax.lines`.
- **`ax.scatter(x, y, label=..., color=..., s=..., alpha=...)`** traza puntos discretos sin unirlos por segmentos y crea una colección `PathCollection` en `ax.collections`.
- **Paletas accesibles (Okabe-Ito / Viridis)**: evita combinar rojo puro y verde puro (`"red"`/`"green"`). Prefiere pares de alto contraste como azul (`"#0072B2"`) y naranja (`"#D55E00"`), apoyados además en **distinto `linestyle` o `marker`** (doble codificación visual).
- **`ax.grid(True, linestyle="--", alpha=0.4)`** añade una grilla de referencia discreta y **`ax.legend()`** genera la leyenda leyendo automáticamente los atributos `label` de cada artista.

**Comparación y errores comunes**:
- Llamar a `ax.legend()` sin haber pasado `label="..."` a `plot` o `scatter` produce una leyenda vacía y una advertencia `No artists with labels found to put in legend`.
- Usar `ax.plot(x, y)` cuando los puntos `x` no están ordenados genera líneas cruzadas en zigzag; para pares `(x, y)` experimentales desordenados usa `ax.scatter(x, y)`.
- Confiar solo en el color sin variar `linestyle` o `marker` dificulta la lectura para personas con deuteranopía o al imprimir en escala de grises.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Serie teórica (`plot`)**: `ax.plot(..., label="Modelo", color="#0072B2", linestyle="-")` añade 1 línea en `ax.lines`.
2. **Paso 2 — Puntos experimentales (`scatter`)**: `ax.scatter(..., label="Muestras", color="#D55E00")` añade 1 colección en `ax.collections`.
3. **Paso 3 — Grilla y leyenda**: `ax.grid(True, ...)` activa las guías de fondo y `ax.legend()` recolecta ambos `label`.
4. **Paso 4 — Auditoría de artistas**: `ax.get_legend().get_texts()` permite verificar exactamente qué etiquetas aparecen en la leyenda.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u4-l2-ejemplo-1` — Superposición de modelo lineal y puntos experimentales**:
  Combina `ax.plot` y `ax.scatter` con paleta accesible azul/naranja, grilla y leyenda verificable.
```python
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = np.array([1.0, 2.0, 3.0, 4.0])
y_teo = 2.0 * x + 1.0
y_obs = np.array([3.2, 4.9, 7.1, 8.8])

fig, ax = plt.subplots()
ax.plot(x, y_teo, label="Modelo", color="#0072B2", linestyle="-")
ax.scatter(x, y_obs, label="Muestras", color="#D55E00", s=50)
ax.set_title("Calibracion")
ax.grid(True, linestyle="--", alpha=0.4)
ax.legend()

fig.savefig("calibracion.png", dpi=100)
plt.close(fig)

leyenda = [t.get_text() for t in ax.get_legend().get_texts()]
print("Lineas:", len(ax.lines), "Scatter:", len(ax.collections))
print("Leyenda:", leyenda, "Archivo:", Path("calibracion.png").exists())
```
  **`expectedOutput`**:
```text
Lineas: 1 Scatter: 1
Leyenda: ['Modelo', 'Muestras'] Archivo: True
```

- **`pysci-u4-l2-ejemplo-2` — Dos curvas comparadas con estilo diferenciado**:
  Dibuja dos funciones con distinto color y trazo verificando cantidad de líneas y colores hexadecimales.
```python
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

t = np.linspace(0.0, 2.0, 5)
fig, ax = plt.subplots()
ax.plot(t, t, label="Lineal", color="#0072B2", linestyle="-")
ax.plot(t, t ** 2, label="Cuadratica", color="#E69F00", linestyle="--", marker="o")
ax.legend()
fig.savefig("comparacion.png")
plt.close(fig)

colores = [ln.get_color() for ln in ax.lines]
estilos = [ln.get_linestyle() for ln in ax.lines]
print("Colores:", colores, "Estilos:", estilos, "OK:", Path("comparacion.png").exists())
```
  **`expectedOutput`**:
```text
Colores: ['#0072B2', '#E69F00'] Estilos: ['-', '--'] OK: True
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u4-l2-ex1` — Dispersión simple de mediciones**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `ax.scatter`, activar grilla y guardar la figura.
   - **Enunciado**: Grafica `x = [1, 2, 3, 4, 5]` e `y = [2.1, 3.9, 6.2, 7.8, 10.1]` usando `ax.scatter` con `color="#0072B2"` y `label="Sensor"`, activa `ax.grid(True)`, añade `ax.legend()`, guarda `"dispersion.png"` y cierra la figura. Imprime `len(ax.collections)` y `ax.collections[0].get_offsets().shape`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
y = [2.1, 3.9, 6.2, 7.8, 10.1]
# Crea scatter con color accesible, grid, legend, guarda dispersion.png y verifica
```
   - **Salida esperada (`expectedOutput`)**:
```text
1 (5, 2) True
```
   - **Validación**: `mustContain: ["ax.scatter", "ax.grid", "ax.legend", "dispersion.png"]`, `mustNotContain: ["(5, 2) True"]`.
   - **Pista (`hint`)**: Imprime `len(ax.collections), ax.collections[0].get_offsets().shape, Path("dispersion.png").exists()`.

2. **`pysci-u4-l2-ex2` — Doble curva con paleta accesible y trazos distintos**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Diferenciar dos series con colores Okabe-Ito y `linestyle` distintos.
   - **Enunciado**: Para `x = [0, 1, 2, 3]`, grafica `y1 = [1, 2, 3, 4]` con `label="A"`, `color="#0072B2"`, `linestyle="-"` e `y2 = [1, 3, 5, 7]` con `label="B"`, `color="#D55E00"`, `linestyle=":"`. Añade leyenda, guarda `"doble.png"` y cierra. Imprime los textos de la leyenda y los estilos de línea.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = [0, 1, 2, 3]
# Grafica ambas series con sus etiquetas, colores y estilos, guarda doble.png y verifica
```
   - **Salida esperada (`expectedOutput`)**:
```text
['A', 'B'] ['-', ':'] True
```
   - **Validación**: `mustContain: ["#0072B2", "#D55E00", "ax.legend", "doble.png"]`, `mustNotContain: ["['A', 'B']"]`.
   - **Pista (`hint`)**: Extrae etiquetas con `[t.get_text() for t in ax.get_legend().get_texts()]` y estilos con `[l.get_linestyle() for l in ax.lines]`.

3. **`pysci-u4-l2-ex3` — Corregir leyenda vacía por falta de `label`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar una leyenda sin entradas y añadir `label` a cada artista.
   - **Enunciado**: El código actual llama a `ax.legend()`, pero `ax.get_legend().get_texts()` queda vacío porque faltan los argumentos `label` en `plot` y `scatter`. Agrega `label="Teoria"` al `plot` y `label="Datos"` al `scatter`, guarda `"leyenda_ok.png"` e imprime la lista de textos de la leyenda y si existe el archivo.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3], [1, 4, 9], color="#0072B2")
ax.scatter([1, 2, 3], [1.2, 3.8, 9.1], color="#D55E00")
ax.legend()
fig.savefig("leyenda_ok.png")
plt.close(fig)
print([t.get_text() for t in ax.get_legend().get_texts()], Path("leyenda_ok.png").exists())
```
   - **Salida esperada (`expectedOutput`)**:
```text
['Teoria', 'Datos'] True
```
   - **Validación**: `mustContain: ["label=\"Teoria\"", "label=\"Datos\""]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Incluye `label="Teoria"` dentro de `ax.plot(...)` y `label="Datos"` dentro de `ax.scatter(...)`.

4. **`pysci-u4-l2-ex4` — Contraste de enfriamiento experimental vs modelo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar NumPy (`np.exp`), `plot`, `scatter`, título, ejes, grilla y leyenda.
   - **Enunciado**: Para `t = np.array([0.0, 1.0, 2.0, 3.0])`, calcula `modelo = 100.0 * np.exp(-0.5 * t)` y compara contra `medido = np.array([100.0, 61.0, 36.5, 22.0])`. Traza `modelo` con `ax.plot` (`label="Modelo"`, `color="#0072B2"`) y `medido` con `ax.scatter` (`label="Medido"`, `color="#D55E00"`), pon título `"Enfriamiento"`, activa `ax.grid(True)`, llama a `ax.legend()`, guarda `"enfriamiento.png"` y cierra. Imprime título, conteo `(len(ax.lines), len(ax.collections))`, etiquetas de leyenda y existencia del PNG.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

t = np.array([0.0, 1.0, 2.0, 3.0])
medido = np.array([100.0, 61.0, 36.5, 22.0])
# Calcula modelo, grafica curva y puntos, guarda enfriamiento.png y reporta metadatos
```
   - **Salida esperada (`expectedOutput`)**:
```text
Enfriamiento (1, 1) ['Modelo', 'Medido'] True
```
   - **Validación**: `mustContain: ["np.exp", "ax.plot", "ax.scatter", "ax.grid", "ax.legend"]`, `mustNotContain: ["Enfriamiento (1, 1)"]`.
   - **Pista (`hint`)**: `print(ax.get_title(), (len(ax.lines), len(ax.collections)), [x.get_text() for x in ax.get_legend().get_texts()], Path("enfriamiento.png").exists())`.

---

#### Lección U4-L03: Gráficos de barras, histogramas y diagramas de caja (`boxplot`) con métricas resumen impresas

- **Código**: `U4-L03`
- **Título**: Gráficos de barras, histogramas y diagramas de caja (`boxplot`) con métricas resumen impresas
- **Duración estimada**: `25 min`
- **xpReward**: `70`
- **Prerequisito**: `U4-L02`

**Objetivo pedagógico**: Representar comparaciones categóricas mediante barras (`ax.bar`), distribuciones de frecuencia mediante histogramas (`ax.hist`) y dispersión/cuartiles mediante diagramas de caja (`ax.boxplot`), acompañados de métricas numéricas verificables en `stdout`.

**Contexto práctico**: Para evaluar resultados de laboratorio entre tratamientos o inspeccionar la forma y asimetría de una muestra numérica, las gráficas estadísticas deben ir acompañadas de sus conteos, medianas o alturas exactas para auditoría automática.

**Teoría detallada**:
Cada familia estadística responde a una pregunta visual distinta:
- **`ax.bar(categorias, alturas, color=...)`**: compara magnitudes discretas por categoría. Cada barra se almacena como un rectángulo (`Rectangle`) en `ax.patches`, cuya altura puede leerse con `p.get_height()`.
- **`counts, edges, patches = ax.hist(datos, bins=..., edgecolor=...)`**: agrupa valores continuos en intervalos (*bins*) contiguos y devuelve exactamente las frecuencias `counts`, los bordes `edges` y las barras `patches`.
- **`bp = ax.boxplot(grupos)`**: resume cada muestra con su caja intercuartílica ($Q_1$ a $Q_3$), bigotes y mediana; el diccionario devuelto contiene `bp["medians"]` (objetos `Line2D` cuya coordenada `get_ydata()[0]` es la mediana exacta de cada grupo). Para etiquetar categorías en el eje X de forma compatible con todas las versiones de Matplotlib 3.x, se usa `ax.set_xticks([1, 2])` y `ax.set_xticklabels(["A", "B"])`.

**Comparación y errores comunes**:
- Confundir gráficos de barras (`bar`, categorías discretas con huecos) con histogramas (`hist`, variable continua dividida en intervalos adyacentes sin huecos).
- Omitir `edgecolor` en un histograma hace que las barras adyacentes se fundan visualmente en un bloque sólido difícil de leer.
- Cambiar el número de `bins` en un histograma cambia la apariencia de picos y huecos; imprimir `counts` junto con la imagen garantiza trazabilidad numérica.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Barras (`ax.bar`)**: Cada categoría genera un `Rectangle` en `ax.patches` con altura igual a su valor.
2. **Paso 2 — Histograma (`ax.hist`)**: Los valores continuos se asignan a `bins` consecutivos y se contabilizan en `counts`.
3. **Paso 3 — Diagrama de caja (`ax.boxplot`)**: Calcula $Q_1$, mediana $Q_2$ y $Q_3$ por grupo dibujando las líneas en `bp["medians"]`.
4. **Paso 4 — Auditoría paralela**: Al exportar el PNG, se imprimen las alturas, conteos de bins o medianas exactas en `stdout`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u4-l3-ejemplo-1` — Gráfico de barras con verificación de alturas**:
  Dibuja rendimientos por método y verifica las alturas almacenadas en `ax.patches`.
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

metodos = ["M1", "M2", "M3"]
valores = [78.0, 91.5, 84.0]

fig, ax = plt.subplots()
ax.bar(metodos, valores, color="#0072B2")
ax.set_title("Rendimiento por metodo")
fig.savefig("barras.png")
plt.close(fig)

alturas = [round(float(p.get_height()), 2) for p in ax.patches]
print("Barras:", len(ax.patches), "Alturas:", alturas, "OK:", Path("barras.png").exists())
```
  **`expectedOutput`**:
```text
Barras: 3 Alturas: [78.0, 91.5, 84.0] OK: True
```

- **`pysci-u4-l3-ejemplo-2` — Histograma y diagrama de caja con resumen impreso**:
  Genera un histograma de 4 intervalos y reporta conteos por bin y media muestral.
```python
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

datos = np.array([1.2, 1.8, 2.3, 2.7, 3.1, 3.5, 4.2, 4.8])
fig, ax = plt.subplots()
counts, edges, _ = ax.hist(datos, bins=[1.0, 2.0, 3.0, 4.0, 5.0], color="#56B4E9", edgecolor="black")
ax.set_title("Distribucion")
fig.savefig("hist.png")
plt.close(fig)

print("Conteos:", [int(c) for c in counts], "Media:", round(float(np.mean(datos)), 2), "OK:", Path("hist.png").exists())
```
  **`expectedOutput`**:
```text
Conteos: [2, 2, 2, 2] Media: 2.95 OK: True
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u4-l3-ex1` — Comparación de conteos celulares con barras**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Crear un gráfico de barras con `ax.bar` y validar `ax.patches`.
   - **Enunciado**: Grafica las categorías `["Control", "DosisA", "DosisB"]` con alturas `[120, 155, 190]` en `ax.bar`, asigna el título `"Conteo celular"`, guarda `"conteo.png"` y cierra. Imprime el número de barras (`len(ax.patches)`), la suma de alturas y `Path("conteo.png").exists()`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

cats = ["Control", "DosisA", "DosisB"]
vals = [120, 155, 190]
# Crea gráfico de barras, guarda conteo.png e imprime cantidad, suma de alturas y existencia
```
   - **Salida esperada (`expectedOutput`)**:
```text
3 465.0 True
```
   - **Validación**: `mustContain: ["ax.bar", "ax.patches", "conteo.png"]`, `mustNotContain: ["465.0"]`.
   - **Pista (`hint`)**: Suma las alturas mediante `sum(float(p.get_height()) for p in ax.patches)`.

2. **`pysci-u4-l3-ex2` — Histograma con bordes explícitos de intervalos**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Controlar los intervalos exactos de `ax.hist` mediante una lista de `bins`.
   - **Enunciado**: Dado `tiempos = np.array([10.5, 12.0, 18.5, 22.0, 24.5, 28.0])`, crea un histograma con `bins=[10.0, 20.0, 30.0]` y `edgecolor="black"`, guarda `"tiempos_hist.png"` y cierra. Imprime los conteos enteros `[int(c) for c in counts]` y si el archivo existe.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

tiempos = np.array([10.5, 12.0, 18.5, 22.0, 24.5, 28.0])
# Genera histograma con bins=[10.0, 20.0, 30.0], guarda tiempos_hist.png e imprime conteos
```
   - **Salida esperada (`expectedOutput`)**:
```text
[3, 3] True
```
   - **Validación**: `mustContain: ["ax.hist", "bins=[10.0, 20.0, 30.0]", "tiempos_hist.png"]`, `mustNotContain: ["[3, 3]"]`.
   - **Pista (`hint`)**: `counts, _, _ = ax.hist(...)` entrega directamente la frecuencia de cada bin.

3. **`pysci-u4-l3-ex3` — Extraer medianas reales desde `ax.boxplot`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Configurar etiquetas de eje X y leer `bp["medians"]` sin depender de parámetros obsoletos.
   - **Enunciado**: Construye un `boxplot` para `g1 = [10.0, 12.0, 14.0, 16.0, 18.0]` y `g2 = [20.0, 24.0, 28.0, 30.0, 32.0]`, etiqueta las posiciones `[1, 2]` como `["G1", "G2"]` con `ax.set_xticks` / `ax.set_xticklabels`, guarda `"cajas.png"` y cierra. Imprime las dos medianas extraídas desde `bp["medians"]` como floats redondeados a 2 decimales y la existencia del PNG.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

g1 = [10.0, 12.0, 14.0, 16.0, 18.0]
g2 = [20.0, 24.0, 28.0, 30.0, 32.0]
# Crea boxplot, asigna etiquetas G1/G2, guarda cajas.png e imprime medianas y existencia
```
   - **Salida esperada (`expectedOutput`)**:
```text
[14.0, 28.0] True
```
   - **Validación**: `mustContain: ["ax.boxplot", "bp[\"medians\"]", "cajas.png"]`, `mustNotContain: ["14.0, 28.0"]`.
   - **Pista (`hint`)**: Lee cada mediana con `round(float(m.get_ydata()[0]), 2)` para cada `m` en `bp["medians"]`.

4. **`pysci-u4-l3-ex4` — Histograma y resumen de cuartiles en consola**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar visualización estadística con métricas descriptivas NumPy (`mean`, `std`, `median`).
   - **Enunciado**: Para `muestra = np.array([5.0, 7.0, 8.0, 12.0, 15.0, 18.0, 25.0, 30.0])`, genera un histograma con `bins=[0.0, 10.0, 20.0, 30.0]` (`edgecolor="black"`), guarda `"resumen_hist.png"` y cierra. Imprime en una línea `[int(c) for c in counts]`, la mediana (`np.median`) y la media (`np.mean`) redondeadas a 2 decimales, y la existencia del PNG.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

muestra = np.array([5.0, 7.0, 8.0, 12.0, 15.0, 18.0, 25.0, 30.0])
# Grafica histograma, guarda resumen_hist.png e imprime conteos, mediana, media y existencia
```
   - **Salida esperada (`expectedOutput`)**:
```text
[3, 3, 2] 13.5 15.0 True
```
   - **Validación**: `mustContain: ["ax.hist", "np.median", "np.mean", "resumen_hist.png"]`, `mustNotContain: ["13.5"]`.
   - **Pista (`hint`)**: El tercer intervalo `[20.0, 30.0]` incluye ambos extremos, por eso contiene `25.0` y `30.0` (`2` elementos).

---

#### Lección U4-L04: Paneles múltiples (`plt.subplots`), escalas, anotaciones clave y exportación reproducible

- **Código**: `U4-L04`
- **Título**: Paneles múltiples (`plt.subplots`), escalas, anotaciones clave y exportación reproducible
- **Duración estimada**: `25 min`
- **xpReward**: `75`
- **Prerequisito**: `U4-L03`

**Objetivo pedagógico**: Diseñar figuras compuestas con múltiples subgráficos (`plt.subplots(filas, cols)`), aplicar escalas logarítmicas (`set_yscale("log")`), destacar puntos críticos mediante `ax.annotate` y exportar composiciones ajustadas con `fig.tight_layout()`.

**Contexto práctico**: Las publicaciones científicas agrupan en una sola lámina la evolución temporal en escala lineal junto con la curva de error o espectro en escala logarítmica, señalando máximos o umbrales con flechas y texto anotado.

**Teoría detallada**:
`fig, axes = plt.subplots(filas, cols, figsize=(ancho, alto))` devuelve la figura y un arreglo de objetos `Axes`:
- Si `filas=1, cols=2`, `axes` es 1D (`axes[0]`, `axes[1]`).
- Si `filas=2, cols=2`, `axes` es una matriz 2D (`axes[0, 0]`, `axes[1, 1]`).
- En todos los casos, `fig.axes` contiene la lista plana con el total de paneles (`filas * cols`).

Para fenómenos que abarcan varios órdenes de magnitud se configura escala logarítmica en el eje correspondiente con `ax.set_yscale("log")` (o `"linear"` por defecto), verificable mediante `ax.get_yscale()`.

Para resaltar un punto relevante se utiliza `ax.annotate("Texto", xy=(x0, y0), xytext=(x1, y1), arrowprops=dict(arrowstyle="->"))`, que queda registrado en `ax.texts`. Finalmente, `fig.tight_layout()` ajusta automáticamente los márgenes entre paneles para evitar que títulos y etiquetas se superpongan al guardar con `fig.savefig(..., dpi=120)`.

**Comparación y errores comunes**:
- Indexar `axes[0, 0]` cuando se llamó a `plt.subplots(1, 2)` lanza `IndexError: too many indices for array`, ya que una sola fila devuelve un arreglo 1D (`axes[0]`).
- Aplicar `set_yscale("log")` sobre datos que contienen `0.0` o números negativos oculta o descarta esos puntos con advertencia, pues $\log(0)$ no está definido.
- Olvidar `fig.tight_layout()` o `bbox_inches="tight"` puede recortar etiquetas largas del eje Y o títulos de subpaneles.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Malla de subgráficos**: `plt.subplots(1, 2)` crea dos `Axes` independientes dentro de un mismo `Figure` (`len(fig.axes) == 2`).
2. **Paso 2 — Escala logarítmica**: `axes[1].set_yscale("log")` transforma el eje vertical del segundo panel sin alterar el primero.
3. **Paso 3 — Anotación dirigida**: `axes[0].annotate(...)` inserta una flecha hacia `(x0, y0)` y registra la etiqueta en `axes[0].texts`.
4. **Paso 4 — Maquetación y exportación**: `fig.tight_layout()` separa ambos paneles antes de volcar el archivo PNG reproducible.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u4-l4-ejemplo-1` — Panel doble lineal vs logarítmico con `tight_layout`**:
  Compara una función exponencial en escala lineal y logarítmica lado a lado.
```python
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = np.array([0.0, 1.0, 2.0, 3.0])
y = np.array([1.0, 10.0, 100.0, 1000.0])

fig, axes = plt.subplots(1, 2, figsize=(8, 4))
axes[0].plot(x, y, color="#0072B2")
axes[0].set_title("Lineal")
axes[1].plot(x, y, color="#D55E00")
axes[1].set_yscale("log")
axes[1].set_title("Logaritmica")
fig.tight_layout()
fig.savefig("paneles.png", dpi=100)
plt.close(fig)

print("Paneles:", len(fig.axes), "Escalas:", [ax.get_yscale() for ax in fig.axes], "OK:", Path("paneles.png").exists())
```
  **`expectedOutput`**:
```text
Paneles: 2 Escalas: ['linear', 'log'] OK: True
```

- **`pysci-u4-l4-ejemplo-2` — Anotación de punto máximo en cuadrícula `2 × 2`**:
  Marca un punto crítico con `annotate` y verifica los títulos de los cuatro paneles.
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, axes = plt.subplots(2, 2, figsize=(7, 5))
axes[0, 0].plot([1, 2, 3], [2, 8, 4])
axes[0, 0].annotate("Pico", xy=(2, 8), xytext=(2.2, 7.5), arrowprops=dict(arrowstyle="->"))
for idx, ax in enumerate(fig.axes):
    ax.set_title(f"P{idx + 1}")

fig.tight_layout()
fig.savefig("grid2x2.png")
plt.close(fig)

print("Total axes:", len(fig.axes), "Texto anotado:", axes[0, 0].texts[0].get_text(), "OK:", Path("grid2x2.png").exists())
```
  **`expectedOutput`**:
```text
Total axes: 4 Texto anotado: Pico OK: True
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u4-l4-ex1` — Dos paneles horizontales con títulos independientes**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Crear `plt.subplots(1, 2)` y configurar cada `Axes` por índice.
   - **Enunciado**: Crea `fig, axes = plt.subplots(1, 2, figsize=(8, 3))`, grafica `[1, 2, 3]` vs `[1, 4, 9]` en `axes[0]` con título `"Cuadrado"`, y `[1, 2, 3]` vs `[1, 8, 27]` en `axes[1]` con título `"Cubo"`. Aplica `fig.tight_layout()`, guarda `"dos_paneles.png"` y cierra. Imprime `[ax.get_title() for ax in fig.axes]` y `Path("dos_paneles.png").exists()`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

# Crea 1x2 subplots, grafica en axes[0] y axes[1], guarda dos_paneles.png y verifica
```
   - **Salida esperada (`expectedOutput`)**:
```text
['Cuadrado', 'Cubo'] True
```
   - **Validación**: `mustContain: ["plt.subplots(1, 2", "tight_layout", "dos_paneles.png"]`, `mustNotContain: ["['Cuadrado', 'Cubo']"]`.
   - **Pista (`hint`)**: Usa `axes[0]` y `axes[1]` para acceder a cada panel de una sola fila.

2. **`pysci-u4-l4-ex2` — Escala logarítmica para decaimiento en órdenes de magnitud**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Configurar `set_yscale("log")` y verificar `get_yscale()`.
   - **Enunciado**: Para `x = [0, 1, 2, 3]` e `y = [1000.0, 100.0, 10.0, 1.0]`, grafica `y` frente a `x`, activa `ax.set_yscale("log")`, pon título `"Decaimiento log"`, guarda `"log_plot.png"` y cierra. Imprime `ax.get_yscale()`, `ax.get_title()` y `Path("log_plot.png").exists()`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = [0, 1, 2, 3]
y = [1000.0, 100.0, 10.0, 1.0]
# Grafica en escala logarítmica en Y, guarda log_plot.png y verifica
```
   - **Salida esperada (`expectedOutput`)**:
```text
log Decaimiento log True
```
   - **Validación**: `mustContain: ["set_yscale(\"log\")", "get_yscale()", "log_plot.png"]`, `mustNotContain: ["log Decaimiento"]`.
   - **Pista (`hint`)**: Todos los valores de `y` son estrictamente positivos, por lo que `set_yscale("log")` los representa sin pérdidas.

3. **`pysci-u4-l4-ex3` — Corregir indexación de `axes` en `plt.subplots(2, 1)`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un `IndexError` causado por indexación 2D sobre una columna de 2 filas.
   - **Enunciado**: El código falla porque `plt.subplots(2, 1)` devuelve un arreglo 1D de longitud 2, pero se intenta acceder con `axes[0, 0]` y `axes[1, 0]`. Corrige los índices a `axes[0]` y `axes[1]`, guarda `"vertical.png"` e imprime `len(fig.axes)`, `[ax.get_title() for ax in fig.axes]` y `Path("vertical.png").exists()`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, axes = plt.subplots(2, 1, figsize=(5, 6))
axes[0, 0].plot([1, 2], [3, 4])
axes[0, 0].set_title("Superior")
axes[1, 0].plot([1, 2], [4, 3])
axes[1, 0].set_title("Inferior")
fig.tight_layout()
fig.savefig("vertical.png")
plt.close(fig)
print(len(fig.axes), [ax.get_title() for ax in fig.axes], Path("vertical.png").exists())
```
   - **Salida esperada (`expectedOutput`)**:
```text
2 ['Superior', 'Inferior'] True
```
   - **Validación**: `mustContain: ["axes[0]", "axes[1]"]`, `mustNotContain: ["axes[0, 0]", "axes[1, 0]"]`.
   - **Pista (`hint`)**: Cuando una de las dos dimensiones de `plt.subplots(filas, cols)` es `1`, Matplotlib devuelve un vector 1D por defecto.

4. **`pysci-u4-l4-ex4` — Lámina anotada con comparación lineal y logarítmica**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `subplots(1, 2)`, `annotate`, `set_yscale("log")`, `tight_layout` y auditoría múltiple.
   - **Enunciado**: Con `x = np.array([1.0, 2.0, 3.0, 4.0])` e `y = np.array([2.0, 20.0, 200.0, 2000.0])`, crea `fig, axes = plt.subplots(1, 2, figsize=(8, 4))`. En `axes[0]` grafica `y`, pon título `"Original"` y anota `"Max"` en `xy=(4.0, 2000.0)` con `xytext=(2.5, 1600.0)` y `arrowprops=dict(arrowstyle="->")`. En `axes[1]` grafica `y`, fija `set_yscale("log")` y título `"Escala Log"`. Aplica `fig.tight_layout()`, guarda `"lamina.png"` y cierra. Imprime en una línea `len(fig.axes)`, `[ax.get_yscale() for ax in fig.axes]`, `axes[0].texts[0].get_text()` y `Path("lamina.png").exists()`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([2.0, 20.0, 200.0, 2000.0])
# Construye 2 paneles: izquierdo con anotación "Max", derecho en escala log, guarda lamina.png
```
   - **Salida esperada (`expectedOutput`)**:
```text
2 ['linear', 'log'] Max True
```
   - **Validación**: `mustContain: ["plt.subplots(1, 2", ".annotate(", "set_yscale(\"log\")", "tight_layout", "lamina.png"]`, `mustNotContain: ["['linear', 'log'] Max"]`.
   - **Pista (`hint`)**: `axes[0].texts[0].get_text()` recupera la cadena `"Max"` registrada por `annotate`.

---

#### Examen de la Unidad 4: Visualización científica con Matplotlib

- **Código**: `EXAM-U4`
- **passingScore**: `70`
- **xpReward**: `120`
- **Prerequisito**: `U4-L04`

**Parte 1 — Teoría (`pysci-u4-q1` a `pysci-u4-q6`)**

1. **`pysci-u4-q1`** *(Tema: Backend `Agg`)*
   - **Enunciado**: ¿En qué momento debe ejecutarse `matplotlib.use("Agg")` en un script destinado al sandbox sin servidor gráfico?
   - **Opciones**:
     - `A`: Después de `plt.subplots()` y antes de `fig.savefig()`
     - `B`: Antes de importar `matplotlib.pyplot`
     - `C`: Únicamente dentro de `fig.savefig(..., backend="Agg")`
     - `D`: Al final del script antes de `plt.close(fig)`
   - **Respuesta correcta**: `B`
   - **Explicación**: El backend se selecciona al inicializar `pyplot`; fijar `matplotlib.use("Agg")` antes garantiza renderizado en memoria sin interfaz GUI.

2. **`pysci-u4-q2`** *(Tema: Objetos `Figure` y `Axes`)*
   - **Enunciado**: En la interfaz orientada a objetos (`fig, ax = plt.subplots()`), ¿qué método guarda la imagen en disco y cuál libera la memoria de la figura?
   - **Opciones**:
     - `A`: `ax.save()` y `ax.clear()`
     - `B`: `plt.show()` y `plt.exit()`
     - `C`: `fig.savefig(...)` y `plt.close(fig)`
     - `D`: `fig.export(...)` y `ax.close()`
   - **Respuesta correcta**: `C`
   - **Explicación**: `Figure.savefig()` escribe PNG/SVG/PDF en ruta relativa y `plt.close(fig)` libera los recursos del lienzo.

3. **`pysci-u4-q3`** *(Tema: `plot` vs `scatter`)*
   - **Enunciado**: ¿Dónde almacena Matplotlib las líneas creadas con `ax.plot(...)` frente a las nubes de puntos creadas con `ax.scatter(...)`?
   - **Opciones**:
     - `A`: `ax.plot` agrega en `ax.lines` y `ax.scatter` agrega en `ax.collections`
     - `B`: Ambos agregan en `ax.patches`
     - `C`: `ax.scatter` agrega en `ax.texts`
     - `D`: Ambos sobrescriben `ax.title`
   - **Respuesta correcta**: `A`
   - **Explicación**: `ax.plot` crea objetos `Line2D` (`ax.lines`), mientras que `ax.scatter` crea objetos `PathCollection` (`ax.collections`).

4. **`pysci-u4-q4`** *(Tema: Paletas y leyenda)*
   - **Enunciado**: ¿Qué requisito es indispensable para que `ax.legend()` muestre etiquetas significativas sin quedar vacía?
   - **Opciones**:
     - `A`: Llamar a `ax.grid(True)` antes de `ax.legend()`
     - `B`: Pasar el argumento `label="..."` en las llamadas a `ax.plot` o `ax.scatter`
     - `C`: Guardar primero la figura en formato `.svg`
     - `D`: Usar únicamente colores en formato RGB decimal
   - **Respuesta correcta**: `B`
   - **Explicación**: `ax.legend()` construye automáticamente sus entradas leyendo la propiedad `label` de cada artista graficado.

5. **`pysci-u4-q5`** *(Tema: Histogramas y barras)*
   - **Enunciado**: ¿Qué tres elementos devuelve `ax.hist(datos, bins=4)` al invocarse?
   - **Opciones**:
     - `A`: `(media, mediana, desviacion)`
     - `B`: `(fig, ax, legend)`
     - `C`: `(xmin, xmax, ticks)`
     - `D`: `(frecuencias, bordes_de_bins, lista_de_patches)`
   - **Respuesta correcta**: `D`
   - **Explicación**: `ax.hist` retorna el conteo por intervalo, el vector con los bordes de los intervalos y los rectángulos `BarContainer`/`patches`.

6. **`pysci-u4-q6`** *(Tema: Subgráficos `plt.subplots`)*
   - **Enunciado**: Si creas una figura con `fig, axes = plt.subplots(2, 2)`, ¿cuántos objetos `Axes` contiene `fig.axes` y cómo accedes al panel inferior derecho?
   - **Opciones**:
     - `A`: `2` objetos; `axes[1]`
     - `B`: `4` objetos; `axes[3]`
     - `C`: `4` objetos; `axes[1, 1]`
     - `D`: `4` objetos; `axes[2, 2]`
   - **Respuesta correcta**: `C`
   - **Explicación**: Una rejilla `2 × 2` crea 4 paneles indexados en base `0` como `axes[fila, col]`, siendo `[1, 1]` el inferior derecho.

**Parte 2 — Práctica (`pysci-u4-p1` a `pysci-u4-p2`)**

1. **`pysci-u4-p1` — Gráfica de dispersión + modelo con leyenda verificable**
   - **Enunciado**: Para `x = np.array([1.0, 2.0, 3.0, 4.0])`, traza la recta `y_mod = 3.0 * x` con `ax.plot` (`label="Teorico"`, `color="#0072B2"`) y los puntos `y_exp = np.array([2.9, 6.2, 8.8, 12.1])` con `ax.scatter` (`label="Observado"`, `color="#D55E00"`). Configura título `"Ajuste lineal"`, activa `ax.grid(True)`, añade `ax.legend()`, guarda `"examen_u4_1.png"` y cierra. Imprime título, `(len(ax.lines), len(ax.collections))`, etiquetas de leyenda y existencia del archivo.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = np.array([1.0, 2.0, 3.0, 4.0])
y_exp = np.array([2.9, 6.2, 8.8, 12.1])
# Grafica modelo y observado en Agg, guarda examen_u4_1.png y reporta metadatos
```
   - **Salida esperada (`expectedOutput`)**:
```text
Ajuste lineal (1, 1) ['Teorico', 'Observado'] True
```
   - **Validación**: `mustContain: ["ax.plot", "ax.scatter", "ax.legend", "examen_u4_1.png", "plt.close"]`, `mustNotContain: ["['Teorico', 'Observado']"]`.
   - **Pista (`hint`)**: Verifica la leyenda mediante `[t.get_text() for t in ax.get_legend().get_texts()]`.

2. **`pysci-u4-p2` — Panel doble con barras, histograma y exportación SVG**
   - **Enunciado**: Crea `fig, axes = plt.subplots(1, 2, figsize=(8, 4))`. En `axes[0]` dibuja barras para `["A", "B", "C"]` con alturas `[10.0, 25.0, 15.0]` y título `"Grupos"`. En `axes[1]` dibuja un histograma de `[1.5, 2.2, 2.8, 3.4, 3.9]` con `bins=[1.0, 2.0, 3.0, 4.0]` y título `"Frecuencias"`. Aplica `fig.tight_layout()`, guarda `"examen_u4_2.svg"` (`format="svg"`) y cierra. Imprime `len(fig.axes)`, las alturas de barras de `axes[0]`, los conteos del histograma de `axes[1]` y si el archivo contiene `"<svg"`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

# Crea 1x2 paneles (barras e histograma), guarda examen_u4_2.svg y reporta métricas
```
   - **Salida esperada (`expectedOutput`)**:
```text
2 [10.0, 25.0, 15.0] [1, 2, 2] True
```
   - **Validación**: `mustContain: ["plt.subplots(1, 2", ".bar(", ".hist(", "examen_u4_2.svg", "tight_layout"]`, `mustNotContain: ["[10.0, 25.0, 15.0]"]`.
   - **Pista (`hint`)**: Captura `counts, _, _ = axes[1].hist(...)` y lee las alturas desde `axes[0].patches`.

---
### Unidad 5: Probabilidad, simulación y estadística (`probabilidad-y-estadistica`)

**Descripción de la unidad**: Construye simulaciones estocásticas reproducibles con `np.random.default_rng`, evalúa distribuciones discretas y continuas con `scipy.stats` y realiza análisis de correlación y contrastes de hipótesis clásicos.

#### Lección U5-L01: Números pseudoaleatorios reproducibles (`np.random.default_rng(semilla)`) y simulación Monte Carlo determinista

- **Código**: `U5-L01`
- **Título**: Números pseudoaleatorios reproducibles (`np.random.default_rng(semilla)`) y simulación Monte Carlo determinista
- **Duración estimada**: `25 min`
- **xpReward**: `70`
- **Prerequisito**: `Examen de la Unidad 4`

**Objetivo pedagógico**: Instanciar generadores pseudoaleatorios independientes con `np.random.default_rng(semilla)` y diseñar simulaciones Monte Carlo vectorizadas que produzcan resultados idénticos en cada ejecución.

**Contexto práctico**: Para estimar áreas irregulares, propagar incertidumbre experimental o validar estimadores estadísticos sin experimentos físicos costosos, las simulaciones Monte Carlo permiten aproximar probabilidades y esperanzas matemáticas con reproducibilidad garantizada.

**Teoría detallada**:
En NumPy moderno se recomienda **siempre** crear un objeto generador explícito mediante `rng = np.random.default_rng(semilla)` (algoritmo PCG64) en lugar de usar la API global heredada `np.random.seed(...)`. Al encapsular el estado en `rng`, dos experimentos en el mismo programa no interfieren entre sí y la secuencia generada es **100 % determinista** para una misma semilla entera.

Los métodos esenciales de `rng` son:
- `rng.random(n)`: genera `n` flotantes uniformes en $[0.0, 1.0)$.
- `rng.uniform(low, high, size=n)`: genera valores uniformes en $[low, high)$.
- `rng.integers(low, high, size=n)`: genera enteros discretos en `[low, high)` (`high` excluido).
- `rng.normal(loc=mu, scale=sigma, size=n)`: genera muestras gaussianas con media `mu` y desviación estándar `sigma`.

El método **Monte Carlo** consiste en generar miles de ensayos vectorizados con `rng`, evaluar una condición booleana (por ejemplo `x**2 + y**2 <= 1.0`) y estimar la probabilidad o proporción esperada mediante `np.mean(condicion)`.

**Comparación y errores comunes**:
- Usar `np.random.seed(...)` altera un estado global compartido y está desaconsejado frente a `np.random.default_rng(semilla)`.
- En `rng.integers(1, 6, size=10)`, el extremo `6` queda **excluido** (solo salen valores `1..5`); para simular un dado de 6 caras debes escribir `rng.integers(1, 7, size=10)`.
- Olvidar fijar la semilla en pruebas automatizadas hace que cada corrida entregue números distintos y no verificables.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Semilla fija**: `rng = np.random.default_rng(42)` inicializa un flujo determinista PCG64.
2. **Paso 2 — Muestreo en el cuadrado**: `rng.uniform(-1.0, 1.0, 10000)` genera coordenadas `(x, y)` dentro de `[-1, 1] × [-1, 1]`.
3. **Paso 3 — Indicador booleano**: `x**2 + y**2 <= 1.0` marca con `True` los puntos que caen dentro del círculo unitario.
4. **Paso 4 — Estimación de área**: Multiplicar `4.0 * np.mean(dentro)` aproxima $\pi$ (`3.1256` con 10 000 puntos y semilla `42`).

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u5-l1-ejemplo-1` — Flujo reproducible con `default_rng(42)`**:
  Verifica que crear un generador con la misma semilla produce exactamente los mismos flotantes.
```python
import numpy as np

rng = np.random.default_rng(42)
u = rng.random(4)

print("Uniformes:", [round(float(x), 4) for x in u])
```
  **`expectedOutput`**:
```text
Uniformes: [0.774, 0.4389, 0.8586, 0.6974]
```

- **`pysci-u5-l1-ejemplo-2` — Estimación Monte Carlo de $\pi$**:
  Simula 10 000 lanzamientos aleatorios en un cuadrado y estima $\pi$ de manera determinista.
```python
import numpy as np

rng = np.random.default_rng(42)
n = 10000
x = rng.uniform(-1.0, 1.0, n)
y = rng.uniform(-1.0, 1.0, n)
pi_est = 4.0 * float(np.mean(x**2 + y**2 <= 1.0))

print("Pi estimado:", round(pi_est, 4))
```
  **`expectedOutput`**:
```text
Pi estimado: 3.1256
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u5-l1-ex1` — Lanzamiento reproducible de seis dados**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Generar enteros aleatorios inclusivos de 1 a 6 con `default_rng` y `integers`.
   - **Enunciado**: Inicializa `rng = np.random.default_rng(7)` y simula `6` lanzamientos de un dado de 6 caras (`1` a `6` inclusive) usando `rng.integers(1, 7, size=6)`. Imprime `dados.tolist()`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

rng = np.random.default_rng(7)
# Genera 6 lanzamientos de dado (1..6) e imprime .tolist()
```
   - **Salida esperada (`expectedOutput`)**:
```text
[6, 4, 5, 6, 4, 5]
```
   - **Validación**: `mustContain: ["default_rng(7)", ".integers(1, 7"]`, `mustNotContain: ["[6, 4, 5"]`.
   - **Pista (`hint`)**: Recuerda que el límite superior de `.integers(low, high)` es exclusivo, por eso se pasa `7`.

2. **`pysci-u5-l1-ex2` — Proporción empírica de caras en monedas**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Simular ensayos Bernoulli binarios y estimar su frecuencia relativa.
   - **Enunciado**: Con `rng = np.random.default_rng(10)`, simula `5000` lanzamientos binarios (`0` o `1`) mediante `rng.integers(0, 2, size=5000)` y calcula la proporción de `1` con `round(float(np.mean(lanz)), 4)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

rng = np.random.default_rng(10)
# Simula 5000 lanzamientos (0 o 1) e imprime la proporción de 1 redondeada a 4 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
0.4894
```
   - **Validación**: `mustContain: ["default_rng(10)", ".integers(0, 2", "np.mean"]`, `mustNotContain: ["0.4894"]`.
   - **Pista (`hint`)**: En un vector de ceros y unos, `np.mean(...)` equivale directamente a la fracción de unos.

3. **`pysci-u5-l1-ex3` — Reparar parámetros de distribución normal simulada**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un intercambio accidental entre `loc` (media) y `scale` (desviación) en `rng.normal`.
   - **Enunciado**: El código pretende simular `1000` puntajes con media `100.0` y desviación `15.0` usando `default_rng(123)`, pero intercambió `loc` y `scale`. Corrige los parámetros e imprime la media y desviación muestral (`ddof=0`) redondeadas a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

rng = np.random.default_rng(123)
muestra = rng.normal(loc=15.0, scale=100.0, size=1000)
print(round(float(np.mean(muestra)), 2), round(float(np.std(muestra)), 2))
```
   - **Salida esperada (`expectedOutput`)**:
```text
100.33 15.07
```
   - **Validación**: `mustContain: ["loc=100.0", "scale=15.0"]`, `mustNotContain: ["loc=15.0"]`.
   - **Pista (`hint`)**: `loc` representa la media (`100.0`) y `scale` la desviación estándar (`15.0`).

4. **`pysci-u5-l1-ex4` — Probabilidad Monte Carlo de suma de dos dados**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar dos vectores simulados y calcular una probabilidad condicional vectorizada.
   - **Enunciado**: Con `rng = np.random.default_rng(99)`, simula `n_sim = 10000` pares de dados `d1 = rng.integers(1, 7, size=n_sim)` y `d2 = rng.integers(1, 7, size=n_sim)`. Estima la probabilidad de que la suma `d1 + d2` sea mayor o igual a `10` e imprímela redondeada a 4 decimales.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

rng = np.random.default_rng(99)
n_sim = 10000
# Simula d1 y d2, estima P(d1 + d2 >= 10) redondeada a 4 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
0.1683
```
   - **Validación**: `mustContain: ["default_rng(99)", "np.mean", ">= 10"]`, `mustNotContain: ["0.1683"]`.
   - **Pista (`hint`)**: Calcula `float(np.mean((d1 + d2) >= 10))`.

---

#### Lección U5-L02: Distribuciones clásicas con `scipy.stats` (`norm`, `binom`, `poisson`: `pmf`/`pdf`, `cdf`, `ppf`)

- **Código**: `U5-L02`
- **Título**: Distribuciones clásicas con `scipy.stats` (`norm`, `binom`, `poisson`: `pmf`/`pdf`, `cdf`, `ppf`)
- **Duración estimada**: `25 min`
- **xpReward**: `75`
- **Prerequisito**: `U5-L01`

**Objetivo pedagógico**: Calcular probabilidades puntuales o densidades (`pmf`/`pdf`), probabilidades acumuladas (`cdf`) y cuantiles inversos (`ppf`) sobre distribuciones `norm`, `binom` y `poisson` en `scipy.stats`.

**Contexto práctico**: Modelar errores de medición continuos (Normal), conteos de éxitos en ensayos independientes (Binomial) o llegadas de eventos por unidad de tiempo (Poisson) permite responder preguntas como "¿qué porcentaje supera un umbral?" o "¿qué valor marca el percentil 95?".

**Teoría detallada**:
El módulo `scipy.stats` ofrece una interfaz uniforme para distribuciones continuas y discretas:
- **Distribuciones discretas** (`binom(n, p)`, `poisson(mu)`):
  - `.pmf(k)`: función de masa de probabilidad $P(X = k)$.
  - `.cdf(k)`: probabilidad acumulada $P(X \le k)$.
  - `.ppf(q)`: función cuantil inversa (menor entero $k$ tal que $P(X \le k) \ge q$).
- **Distribuciones continuas** (`norm(loc=mu, scale=sigma)`):
  - `.pdf(x)`: función de densidad de probabilidad en `x` (no es una probabilidad directa sino altura de densidad).
  - `.cdf(x)`: probabilidad acumulada $P(X \le x)$.
  - `.ppf(q)`: cuantil tal que $P(X \le x) = q$ (por ejemplo `norm.ppf(0.975)` devuelve `1.96`).

Para hallar la probabilidad de cola derecha $P(X > x)$ en distribuciones continuas se utiliza `1.0 - dist.cdf(x)` o `dist.sf(x)` (*survival function*). En discretas, $P(X \ge k) = 1 - \operatorname{cdf}(k - 1)$.

**Comparación y errores comunes**:
- Llamar a `.pmf()` en `norm` o a `.pdf()` en `binom`/`poisson` lanza `AttributeError`: las discretas usan **masa (`pmf`)** y las continuas **densidad (`pdf`)**.
- Interpretar `norm.pdf(0)` (`0.3989`) como una probabilidad puntual es incorrecto; en variables continuas solo los intervalos tienen probabilidad (`cdf(b) - cdf(a)`).
- En `poisson(mu)`, el parámetro principal es `mu` ($\lambda$), mientras que en `binom(n, p)` son `n` ensayos y probabilidad `p`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Instancia parametrizada**: `dist = norm(loc=100.0, scale=10.0)` fija centro y dispersión sin generar muestras aleatorias.
2. **Paso 2 — Masa o densidad (`pmf`/`pdf`)**: Evalúa la altura exacta en un punto `k` o `x`.
3. **Paso 3 — Acumulada (`cdf`)**: Integra o suma desde $-\infty$ hasta el umbral dado (`cdf(110.0) = 0.8413`).
4. **Paso 4 — Inversa (`ppf`)**: Parte de una probabilidad `q` en $[0, 1]$ y devuelve el valor umbral en la escala original.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u5-l2-ejemplo-1` — Normal estándar: densidad, acumulada y cuantil 97.5 %**:
  Evalúa `pdf`, `cdf` y `ppf` sobre `scipy.stats.norm`.
```python
from scipy.stats import norm

z = norm(loc=0.0, scale=1.0)
print("pdf(0):", round(float(z.pdf(0.0)), 4))
print("cdf(0):", round(float(z.cdf(0.0)), 4))
print("ppf(0.975):", round(float(z.ppf(0.975)), 4))
```
  **`expectedOutput`**:
```text
pdf(0): 0.3989
cdf(0): 0.5
ppf(0.975): 1.96
```

- **`pysci-u5-l2-ejemplo-2` — Binomial y Poisson en conteos discretos**:
  Calcula probabilidades exactas y acumuladas para ensayos binomiales y eventos de Poisson.
```python
from scipy.stats import binom, poisson

b = binom(n=4, p=0.5)
p = poisson(mu=2.0)

print("Binom pmf(2):", round(float(b.pmf(2)), 4), "cdf(2):", round(float(b.cdf(2)), 4))
print("Poisson pmf(0):", round(float(p.pmf(0)), 4), "cdf(1):", round(float(p.cdf(1)), 4))
```
  **`expectedOutput`**:
```text
Binom pmf(2): 0.375 cdf(2): 0.6875
Poisson pmf(0): 0.1353 cdf(1): 0.406
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u5-l2-ex1` — Probabilidad acumulada en distribución normal**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Parametrizar `norm(loc=..., scale=...)` y consultar `.cdf()` y `.ppf()`.
   - **Enunciado**: Para una distribución normal con media `loc=100.0` y desviación `scale=10.0`, calcula `cdf(110.0)` (probabilidad de ser $\le 110$) y `ppf(0.5)` (mediana) redondeados a 4 decimales e imprímelos en una línea.
   - **Código inicial (`initialCode`)**:
```python
from scipy.stats import norm

dist = norm(loc=100.0, scale=10.0)
# Calcula e imprime cdf(110.0) y ppf(0.5) redondeados a 4 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
0.8413 100.0
```
   - **Validación**: `mustContain: [".cdf(110.0)", ".ppf(0.5)"]`, `mustNotContain: ["0.8413"]`.
   - **Pista (`hint`)**: En cualquier distribución normal simétrica, `ppf(0.5)` coincide con `loc`.

2. **`pysci-u5-l2-ex2` — Control de calidad con distribución Binomial**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Evaluar `pmf` y `cdf` en `scipy.stats.binom`.
   - **Enunciado**: Un lote tiene `n=5` piezas con probabilidad de defecto `p=0.2`. Usando `binom(n=5, p=0.2)`, calcula la probabilidad de hallar exactamente `1` pieza defectuosa (`pmf(1)`) y como máximo `1` defectuosa (`cdf(1)`), redondeadas a 4 decimales en una línea.
   - **Código inicial (`initialCode`)**:
```python
from scipy.stats import binom

# Crea binom(n=5, p=0.2) e imprime pmf(1) y cdf(1) a 4 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
0.4096 0.7373
```
   - **Validación**: `mustContain: ["binom(", ".pmf(1)", ".cdf(1)"]`, `mustNotContain: ["0.4096"]`.
   - **Pista (`hint`)**: `b = binom(n=5, p=0.2)` y luego llama a `b.pmf(1)` y `b.cdf(1)`.

3. **`pysci-u5-l2-ex3` — Corregir método `pdf` sobre distribución discreta `poisson`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Distinguir `pmf` (discreta) de `pdf` (continua) en `scipy.stats`.
   - **Enunciado**: El código falla con `AttributeError` porque intenta invocar `.pdf(2)` sobre `poisson(mu=2.0)`. Sustituye `.pdf` por `.pmf` para obtener la probabilidad de exactamente 2 llegadas en una hora redondeada a 4 decimales.
   - **Código inicial (`initialCode`)**:
```python
from scipy.stats import poisson

p_dist = poisson(mu=2.0)
print(round(float(p_dist.pdf(2)), 4))
```
   - **Salida esperada (`expectedOutput`)**:
```text
0.2707
```
   - **Validación**: `mustContain: [".pmf(2)"]`, `mustNotContain: [".pdf("]`.
   - **Pista (`hint`)**: Poisson es una distribución discreta de conteo, por lo que utiliza `.pmf()`.

4. **`pysci-u5-l2-ex4` — Intervalo central de probabilidad en distribución normal**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Calcular $P(a \le X \le b) = \operatorname{cdf}(b) - \operatorname{cdf}(a)$ y cuantiles simétricos con `ppf`.
   - **Enunciado**: Para `x_dist = norm(loc=50.0, scale=5.0)`, calcula la probabilidad de caer dentro de una desviación estándar alrededor de la media (`x_dist.cdf(55.0) - x_dist.cdf(45.0)`) y el rango intercuartílico (`x_dist.ppf(0.75) - x_dist.ppf(0.25)`), ambos redondeados a 4 decimales en una línea.
   - **Código inicial (`initialCode`)**:
```python
from scipy.stats import norm

x_dist = norm(loc=50.0, scale=5.0)
# Calcula P(45 <= X <= 55) y el rango intercuartílico (Q3 - Q1) a 4 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
0.6827 6.7449
```
   - **Validación**: `mustContain: [".cdf(55.0)", ".cdf(45.0)", ".ppf(0.75)", ".ppf(0.25)"]`, `mustNotContain: ["0.6827"]`.
   - **Pista (`hint`)**: Usa `round(float(x_dist.cdf(55.0) - x_dist.cdf(45.0)), 4)` y lo mismo con `ppf(0.75) - ppf(0.25)`.

---

#### Lección U5-L03: Correlación (`pearsonr`, `spearmanr`), intervalos y contrastes de hipótesis (`ttest_ind`, `chi2_contingency`)

- **Código**: `U5-L03`
- **Título**: Correlación (`pearsonr`, `spearmanr`), intervalos y contrastes de hipótesis (`ttest_ind`, `chi2_contingency`)
- **Duración estimada**: `30 min`
- **xpReward**: `80`
- **Prerequisito**: `U5-L02`

**Objetivo pedagógico**: Cuantificar asociaciones lineales y monótonas (`pearsonr`, `spearmanr`), comparar medias de dos grupos independientes (`ttest_ind`) y evaluar independencia en tablas de contingencia (`chi2_contingency`).

**Contexto práctico**: Antes de concluir que un tratamiento mejora una métrica o que dos variables están asociadas, la estadística inferencial exige reportar el estadístico de prueba y su valor $p$ para evitar interpretar fluctuaciones aleatorias como hallazgos reales.

**Teoría detallada**:
`scipy.stats` proporciona pruebas inferenciales directas que retornan estadístico y `p-value`:
- **Correlación**:
  - `r, p = pearsonr(x, y)`: mide asociación **lineal** entre $-1$ y $+1$.
  - `rho, p = spearmanr(x, y)`: mide asociación **monótona** basada en rangos (robusta frente a relaciones no lineales crecientes o atípicos).
- **Contraste de medias (`ttest_ind(grupo_a, grupo_b)`)**: evalúa la hipótesis nula de igualdad de medias entre dos muestras independientes. Un `p < 0.05` aporta evidencia para rechazar medias iguales.
- **Tabla de contingencia (`chi2, p, dof, expected = chi2_contingency(tabla)`)**: contrasta si dos variables categóricas son independientes a partir de una matriz de conteos observados (para tablas `2 × 2`, `correction=False` desactiva la corrección de Yates si se requiere el $\chi^2$ clásico).

**Comparación y errores comunes**:
- Confundir correlación de Pearson (`r`) con causalidad o usarla en relaciones curvilíneas monótonas donde `spearmanr` refleja mejor la dependencia (`1.0`).
- Pasar frecuencias relativas o porcentajes a `chi2_contingency` en lugar de **conteos absolutos** produce valores $p$ completamente inválidos.
- Interpretar `p < 0.05` sin reportar también la magnitud del efecto (como diferencia de medias o coeficiente `r`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Relación lineal vs monótona**: `y = x**2` para $x > 0$ tiene correlación de rango Spearman `1.0` aunque Pearson sea `< 1.0`.
2. **Paso 2 — Comparación de grupos (`ttest_ind`)**: Compara la diferencia entre medias frente al error estándar combinado (`t = -6.1237, p = 0.0036`).
3. **Paso 3 — Frecuencias esperadas (`chi2_contingency`)**: Calcula los conteos esperados bajo independencia y mide la desviación total $\chi^2$.
4. **Paso 4 — Regla de decisión**: Contrastar `p < 0.05` determina determinísticamente `"SIGNIFICATIVO"` o `"NO_SIGNIFICATIVO"`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u5-l3-ejemplo-1` — Correlación de Pearson vs Spearman**:
  Compara correlación lineal y monótona sobre una curva cuadrática estrictamente creciente.
```python
import numpy as np
from scipy.stats import pearsonr, spearmanr

x = np.array([1.0, 2.0, 3.0, 4.0, 5.0])
y = np.array([1.0, 4.0, 9.0, 16.0, 25.0])

r, p_r = pearsonr(x, y)
rho, p_rho = spearmanr(x, y)

print("Pearson r:", round(float(r), 4), "Spearman rho:", round(float(rho), 4))
```
  **`expectedOutput`**:
```text
Pearson r: 0.9811 Spearman rho: 1.0
```

- **`pysci-u5-l3-ejemplo-2` — Prueba $t$ independiente y $\chi^2$ de contingencia**:
  Ejecuta un contraste de dos muestras y una prueba $\chi^2$ sobre una tabla `2 × 3`.
```python
import numpy as np
from scipy.stats import ttest_ind, chi2_contingency

a = np.array([10.0, 12.0, 14.0])
b = np.array([20.0, 22.0, 24.0])
t_stat, p_val = ttest_ind(a, b)

tabla = np.array([[30, 10, 10], [10, 30, 10]])
chi2, p_chi, dof, _ = chi2_contingency(tabla)

print("ttest:", round(float(t_stat), 4), round(float(p_val), 4))
print("chi2:", round(float(chi2), 4), "dof:", int(dof), "p<0.05:", bool(p_chi < 0.05))
```
  **`expectedOutput`**:
```text
ttest: -6.1237 0.0036
chi2: 20.0 dof: 2 p<0.05: True
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u5-l3-ex1` — Correlación lineal perfecta negativa**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Calcular `pearsonr` y desempaquetar estadístico y valor $p$.
   - **Enunciado**: Para `x = np.array([1.0, 2.0, 3.0, 4.0])` e `y = np.array([10.0, 8.0, 6.0, 4.0])`, calcula `r, p = pearsonr(x, y)` e imprime ambos redondeados a 4 decimales en una línea.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.stats import pearsonr

x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([10.0, 8.0, 6.0, 4.0])
# Calcula pearsonr e imprime r y p redondeados a 4 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
-1.0 0.0
```
   - **Validación**: `mustContain: ["pearsonr("]`, `mustNotContain: ["-1.0 0.0"]`.
   - **Pista (`hint`)**: `r, p = pearsonr(x, y)` y luego `round(float(r), 4), round(float(p), 4)`.

2. **`pysci-u5-l3-ex2` — Contraste de dos muestras con decisión por umbral $\alpha = 0.05$**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar `ttest_ind` y clasificar significancia estadística.
   - **Enunciado**: Compara `ctrl = np.array([10.0, 12.0, 14.0])` y `trat = np.array([20.0, 22.0, 24.0])` mediante `ttest_ind(ctrl, trat)`. Imprime `round(float(t_stat), 4)`, `round(float(p_val), 4)` y `"SIGNIFICATIVO"` si `p_val < 0.05` (o `"NO_SIGNIFICATIVO"` en caso contrario).
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.stats import ttest_ind

ctrl = np.array([10.0, 12.0, 14.0])
trat = np.array([20.0, 22.0, 24.0])
# Ejecuta ttest_ind e imprime t_stat, p_val y diagnóstico
```
   - **Salida esperada (`expectedOutput`)**:
```text
-6.1237 0.0036 SIGNIFICATIVO
```
   - **Validación**: `mustContain: ["ttest_ind(", "0.05"]`, `mustNotContain: ["-6.1237"]`.
   - **Pista (`hint`)**: Comprueba `if p_val < 0.05` después de desempaquetar `t_stat, p_val = ttest_ind(ctrl, trat)`.

3. **`pysci-u5-l3-ex3` — Desactivar corrección de Yates en tabla `2 × 2` y validar conteos**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Controlar el parámetro `correction=False` en `chi2_contingency` para obtener el estadístico $\chi^2$ de Pearson puro.
   - **Enunciado**: Para la tabla de conteos `obs = np.array([[20, 10], [10, 20]])`, el código actual aplica la corrección de continuidad de Yates por defecto (`5.4`). Pasa `correction=False` a `chi2_contingency(obs, correction=False)` para obtener el estadístico clásico $\chi^2$ e imprime `round(float(chi2), 4)` y `int(dof)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.stats import chi2_contingency

obs = np.array([[20, 10], [10, 20]])
chi2, p_val, dof, _ = chi2_contingency(obs)
print(round(float(chi2), 4), int(dof))
```
   - **Salida esperada (`expectedOutput`)**:
```text
6.6667 1
```
   - **Validación**: `mustContain: ["chi2_contingency", "correction=False"]`, `mustNotContain: ["6.6667"]`.
   - **Pista (`hint`)**: Añade `correction=False` en la llamada a `chi2_contingency(obs, correction=False)`.

4. **`pysci-u5-l3-ex4` — Diagnóstico de correlación no lineal y contingencia**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `spearmanr` y `chi2_contingency` en un reporte inferencial unificado.
   - **Enunciado**: Dadas `dosis = np.array([1.0, 2.0, 4.0, 8.0, 16.0])` y `efecto = np.array([2.0, 8.0, 18.0, 32.0, 50.0])`, calcula la correlación de Spearman `rho, _ = spearmanr(dosis, efecto)`. Además, para `tabla = np.array([[30, 10, 10], [10, 30, 10]])`, obtén `chi2, p_c, dof, _ = chi2_contingency(tabla)`. Imprime en una línea `round(float(rho), 4)`, `round(float(chi2), 4)` y `int(dof)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.stats import spearmanr, chi2_contingency

dosis = np.array([1.0, 2.0, 4.0, 8.0, 16.0])
efecto = np.array([2.0, 8.0, 18.0, 32.0, 50.0])
tabla = np.array([[30, 10, 10], [10, 30, 10]])
# Calcula rho de Spearman y chi2, dof de chi2_contingency
```
   - **Salida esperada (`expectedOutput`)**:
```text
1.0 20.0 2
```
   - **Validación**: `mustContain: ["spearmanr(", "chi2_contingency("]`, `mustNotContain: ["1.0 20.0 2"]`.
   - **Pista (`hint`)**: `spearmanr` devuelve `(statistic, pvalue)` y `chi2_contingency` devuelve `(chi2, p, dof, expected)`.

---

#### Examen de la Unidad 5: Probabilidad, simulación y estadística

- **Código**: `EXAM-U5`
- **passingScore**: `70`
- **xpReward**: `130`
- **Prerequisito**: `U5-L03`

**Parte 1 — Teoría (`pysci-u5-q1` a `pysci-u5-q5`)**

1. **`pysci-u5-q1`** *(Tema: `default_rng`)*
   - **Enunciado**: ¿Por qué se prefiere `rng = np.random.default_rng(42)` frente a `np.random.seed(42)` en código científico moderno?
   - **Opciones**:
     - `A`: Porque `default_rng` encapsula el estado del generador en una instancia aislada sin mutar estado global y usa PCG64
     - `B`: Porque `default_rng` genera números verdaderamente cuánticos sin semilla
     - `C`: Porque `np.random.seed` solo funciona con enteros negativos
     - `D`: Porque `default_rng` devuelve objetos `DataFrame` directamente
   - **Respuesta correcta**: `A`
   - **Explicación**: Un objeto `Generator` independiente evita efectos colaterales entre módulos y ofrece mejores propiedades estadísticas con PCG64.

2. **`pysci-u5-q2`** *(Tema: `pmf` vs `pdf` vs `cdf`)*
   - **Enunciado**: Para una variable aleatoria continua modelada con `scipy.stats.norm`, ¿qué método calcula la probabilidad $P(X \le x)$?
   - **Opciones**:
     - `A`: `.pmf(x)`
     - `B`: `.pdf(x)`
     - `C`: `.cdf(x)`
     - `D`: `.ppf(x)`
   - **Respuesta correcta**: `C`
   - **Explicación**: `.cdf(x)` evalúa la función de distribución acumulada $P(X \le x)$; `.pdf(x)` da la densidad y `.ppf(q)` el cuantil inverso.

3. **`pysci-u5-q3`** *(Tema: Pearson vs Spearman)*
   - **Enunciado**: Si dos variables mantienen una relación estrictamente creciente pero exponencial ($y = e^x$), ¿qué coeficiente vale exactamente `1.0`?
   - **Opciones**:
     - `A`: El estadístico $\chi^2$
     - `B`: El coeficiente $r$ de Pearson
     - `C`: El valor $p$ de `ttest_ind`
     - `D`: El coeficiente $\rho$ de Spearman
   - **Respuesta correcta**: `D`
   - **Explicación**: Spearman evalúa monotonía basada en rangos: toda transformación estrictamente creciente preserva exactamente el orden y da $\rho = 1.0$.

4. **`pysci-u5-q4`** *(Tema: `ttest_ind`)*
   - **Enunciado**: Al ejecutar `t_stat, p_val = ttest_ind(grupo_a, grupo_b)` con $\alpha = 0.05$, obtienes `p_val = 0.0036`. ¿Qué interpretación es correcta?
   - **Opciones**:
     - `A`: Existe una probabilidad del `0.0036` de que `grupo_a` sea idéntico a cero
     - `B`: Se rechaza la hipótesis nula de igualdad de medias al nivel de significancia del 5 %
     - `C`: La correlación entre ambos grupos es `0.0036`
     - `D`: Ambos grupos tienen exactamente la misma varianza y media
   - **Respuesta correcta**: `B`
   - **Explicación**: Como $p = 0.0036 < 0.05$, los datos observados son muy improbables bajo igualdad de medias, rechazándose la hipótesis nula.

5. **`pysci-u5-q5`** *(Tema: `chi2_contingency`)*
   - **Enunciado**: ¿Qué tipo de datos requiere como entrada `scipy.stats.chi2_contingency(tabla)`?
   - **Opciones**:
     - `A`: Una matriz de frecuencias observadas (conteos enteros no negativos)
     - `B`: Dos vectores continuos normalizados entre `-1` y `1`
     - `C`: Una lista de porcentajes que sumen `1.0` por fila
     - `D`: Una matriz de covarianza negativa
   - **Respuesta correcta**: `A`
   - **Explicación**: La prueba $\chi^2$ de independencia opera sobre conteos de frecuencias observadas en celdas categóricas, no sobre porcentajes ni valores continuos.

**Parte 2 — Práctica (`pysci-u5-p1` a `pysci-u5-p2`)**

1. **`pysci-u5-p1` — Integración Monte Carlo bajo $y = x^2$ y contraste teórico**
   - **Enunciado**: Usando `rng = np.random.default_rng(2025)`, genera `5000` puntos uniformes `pts_x` y `pts_y` en `[0.0, 1.0)`. Estima el área bajo la curva $y = x^2$ en $[0, 1]$ como `float(np.mean(pts_y <= pts_x**2))` y compárala contra el valor exacto `1/3` imprimiendo `Area:` y `Error_abs:` redondeados a 4 decimales en dos líneas.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

rng = np.random.default_rng(2025)
# Genera 5000 puntos (pts_x, pts_y) en [0, 1), estima el área bajo y=x^2 y el error absoluto respecto a 1/3
```
   - **Salida esperada (`expectedOutput`)**:
```text
Area: 0.3292
Error_abs: 0.0041
```
   - **Validación**: `mustContain: ["default_rng(2025)", ".uniform(", "np.mean("]`, `mustNotContain: ["0.3292"]`.
   - **Pista (`hint`)**: El error absoluto es `abs(area_est - (1.0 / 3.0))`.

2. **`pysci-u5-p2` — Probabilidad normal y contraste de hipótesis de grupos**
   - **Enunciado**: Con `dist = norm(loc=50.0, scale=4.0)`, calcula la probabilidad `p_norm = float(1.0 - dist.cdf(54.0))`. Luego ejecuta `t_stat, p_t = ttest_ind(np.array([10.0, 12.0, 14.0]), np.array([20.0, 22.0, 24.0]))`. Imprime en dos líneas `P(>54):` redondeado a 4 decimales y `T_test:` con `t_stat` y `p_t` redondeados a 4 decimales.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.stats import norm, ttest_ind

# 1) Calcula P(X > 54) para N(50, 4^2)
# 2) Ejecuta ttest_ind entre [10, 12, 14] y [20, 22, 24]
```
   - **Salida esperada (`expectedOutput`)**:
```text
P(>54): 0.1587
T_test: -6.1237 0.0036
```
   - **Validación**: `mustContain: ["norm(", ".cdf(54.0)", "ttest_ind("]`, `mustNotContain: ["0.1587", "-6.1237"]`.
   - **Pista (`hint`)**: `1.0 - dist.cdf(54.0)` equivale a `1 - Phi(1)`.

---

### Unidad 6: Métodos numéricos con SciPy (`metodos-numericos-scipy`)

**Descripción de la unidad**: Resuelve problemas científicos clásicos con cálculo numérico en SciPy: interpolación 1D, ajuste de curvas polinomiales y no lineales, localización de raíces, optimización de funciones, cuadratura numérica e integración de ecuaciones diferenciales ordinarias (`solve_ivp`).

#### Lección U6-L01: Interpolación 1D (`np.interp` y `scipy.interpolate.interp1d`)

- **Código**: `U6-L01`
- **Título**: Interpolación 1D (`np.interp` y `scipy.interpolate.interp1d`)
- **Duración estimada**: `25 min`
- **xpReward**: `75`
- **Prerequisito**: `Examen de la Unidad 5`

**Objetivo pedagógico**: Estimar valores intermedios entre nodos tabulados mediante interpolación lineal rápida (`np.interp`) y splines/interpoladores configurables (`scipy.interpolate.interp1d`), controlando el comportamiento en los extremos.

**Contexto práctico**: Las tablas termodinámicas, curvas de calibración de sensores y muestreos asíncronos suelen registrar mediciones cada cierto intervalo; interpolar permite evaluar la magnitud en instantes intermedios sin repetir experimentos.

**Teoría detallada**:
La **interpolación 1D** construye una función continua que pasa **exactamente** por los puntos conocidos `(x_datos, y_datos)`:
- **`np.interp(x_eval, x_datos, y_datos)`**: realiza interpolación lineal por tramos de forma vectorizada y rápida. Exige que `x_datos` esté **ordenado crecientemente**. Por defecto, fuera del rango `[x_datos[0], x_datos[-1]]` recorta al valor del extremo (sin extrapolar).
- **`f = scipy.interpolate.interp1d(x_datos, y_datos, kind="linear" | "cubic", fill_value="extrapolate")`**: devuelve una función callable `f(x_eval)` que soporta interpolación lineal o polinómica cúbica suave (`kind="cubic"`, que requiere al menos 4 puntos). Por defecto lanza `ValueError` si evalúas fuera del dominio, protegiendo contra extrapolaciones accidentales a menos que indiques `fill_value="extrapolate"`.

**Comparación y errores comunes**:
- Pasar un arreglo `x_datos` desordenado a `np.interp` produce resultados silenciosamente erróneos; ordena siempre pares `(x, y)` antes de interpolar.
- Llamar a `interp1d(..., kind="cubic")` con menos de 4 nodos falla con `ValueError`.
- Extrapolar lejos de los datos medidos con splines cúbicos puede oscilar violentamente; mantén `bounds_error=True` salvo que necesites extrapolación controlada.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Nodos base**: Se fijan los puntos conocidos `(0, 0)`, `(2, 10)` y `(4, 14)` ordenados en X.
2. **Paso 2 — Tramo lineal (`np.interp`)**: Entre `(0, 0)` y `(2, 10)`, el punto medio `x = 1.0` se evalúa sobre la recta uniendo ambos nodos (`5.0`).
3. **Paso 3 — Spline cúbico (`interp1d`)**: Con 5 nodos de $y = x^2$, `kind="cubic"` ajusta polinomios cúbicos suaves continuos en primera y segunda derivada.
4. **Paso 4 — Control de frontera**: Fuera del rango conocido, `np.interp` mantiene el valor del borde, mientras `interp1d` protege con error salvo `fill_value="extrapolate"`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u6-l1-ejemplo-1` — Interpolación lineal por tramos con `np.interp`**:
  Estima temperaturas intermedias a partir de mediciones espaciadas.
```python
import numpy as np

xp = np.array([0.0, 2.0, 4.0])
fp = np.array([0.0, 10.0, 14.0])
eval_x = np.array([1.0, 3.0])
res = np.interp(eval_x, xp, fp)

print("Interpolado:", [round(float(v), 2) for v in res])
```
  **`expectedOutput`**:
```text
Interpolado: [5.0, 12.0]
```

- **`pysci-u6-l1-ejemplo-2` — Interpolación cúbica exacta en curva cuadrática con `interp1d`**:
  Usa `scipy.interpolate.interp1d` con `kind="cubic"` sobre nodos de $y = x^2$.
```python
import numpy as np
from scipy.interpolate import interp1d

x_nodos = np.array([0.0, 1.0, 2.0, 3.0, 4.0])
y_nodos = x_nodos ** 2
f_cub = interp1d(x_nodos, y_nodos, kind="cubic")
eval_pts = np.array([0.5, 1.5, 2.5, 3.5])

print("Cubica:", [round(float(v), 2) for v in f_cub(eval_pts)])
```
  **`expectedOutput`**:
```text
Cubica: [0.25, 2.25, 6.25, 12.25]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u6-l1-ex1` — Interpolación lineal de voltaje intermedio**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Evaluar puntos intermedios con `np.interp`.
   - **Enunciado**: Dados `t = np.array([0.0, 10.0, 20.0])` y `v = np.array([0.0, 5.0, 9.0])`, usa `np.interp` para estimar el voltaje en `t_consulta = np.array([5.0, 15.0])` e imprime `[round(float(x), 2) for x in res]`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

t = np.array([0.0, 10.0, 20.0])
v = np.array([0.0, 5.0, 9.0])
t_consulta = np.array([5.0, 15.0])
# Evalúa np.interp e imprime redondeado a 2 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
[2.5, 7.0]
```
   - **Validación**: `mustContain: ["np.interp("]`, `mustNotContain: ["2.5, 7.0"]`.
   - **Pista (`hint`)**: `res = np.interp(t_consulta, t, v)`.

2. **`pysci-u6-l1-ex2` — Constructor reutilizable con `scipy.interpolate.interp1d`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Crear un interpolador cúbico callable con `interp1d`.
   - **Enunciado**: Con `x = np.array([0.0, 1.0, 2.0, 3.0])` e `y = x ** 3`, crea `f = interp1d(x, y, kind="cubic")` y evalúa `f(np.array([0.5, 2.5]))`. Imprime `[round(float(v), 3) for v in vals]`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.interpolate import interp1d

x = np.array([0.0, 1.0, 2.0, 3.0])
y = x ** 3
# Construye f con interp1d(..., kind="cubic") y evalúa en [0.5, 2.5]
```
   - **Salida esperada (`expectedOutput`)**:
```text
[0.125, 15.625]
```
   - **Validación**: `mustContain: ["interp1d(", "kind=\"cubic\""]`, `mustNotContain: ["0.125"]`.
   - **Pista (`hint`)**: Un spline cúbico reproduce exactamente cualquier polinomio de grado $\le 3$.

3. **`pysci-u6-l1-ex3` — Corregir nodos desordenados antes de interpolar**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Ordenar pares `(x, y)` mediante `np.argsort` antes de invocar `np.interp`.
   - **Enunciado**: Los nodos `x_des = np.array([4.0, 0.0, 2.0])` y `y_des = np.array([12.0, 0.0, 6.0])` están desordenados, haciendo que `np.interp(1.0, x_des, y_des)` falle lógicamente (`0.0`). Ordena ambos arreglos usando `idx = np.argsort(x_des)` e imprime `round(float(np.interp(1.0, x_ord, y_ord)), 2)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

x_des = np.array([4.0, 0.0, 2.0])
y_des = np.array([12.0, 0.0, 6.0])
# Ordena usando np.argsort(x_des) antes de llamar a np.interp(1.0, ...)
print(round(float(np.interp(1.0, x_des, y_des)), 2))
```
   - **Salida esperada (`expectedOutput`)**:
```text
3.0
```
   - **Validación**: `mustContain: ["np.argsort", "np.interp"]`, `mustNotContain: ["3.0"]`.
   - **Pista (`hint`)**: Aplica `idx = np.argsort(x_des)` y luego `x_ord = x_des[idx]`, `y_ord = y_des[idx]`.

4. **`pysci-u6-l1-ex4` — Comparación entre interpolación lineal y cúbica + extrapolación**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Contrastar `interp1d` lineal con extrapolación frente a cúbica en un punto interno.
   - **Enunciado**: Para `x = np.array([0.0, 1.0, 2.0, 3.0, 4.0])` e `y = x ** 2`, crea `f_lin = interp1d(x, y, kind="linear", fill_value="extrapolate")` y `f_cub = interp1d(x, y, kind="cubic")`. Evalúa `f_lin(5.0)` (extrapolación lineal) y `f_cub(1.5)` (interpolación cúbica) e imprime ambos redondeados a 2 decimales en una línea.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.interpolate import interp1d

x = np.array([0.0, 1.0, 2.0, 3.0, 4.0])
y = x ** 2
# Crea f_lin (con fill_value="extrapolate") y f_cub, y evalúa en 5.0 y 1.5
```
   - **Salida esperada (`expectedOutput`)**:
```text
23.0 2.25
```
   - **Validación**: `mustContain: ["fill_value=\"extrapolate\"", "kind=\"cubic\""]`, `mustNotContain: ["23.0 2.25"]`.
   - **Pista (`hint`)**: Entre `3` y `4` la recta tiene pendiente $(16 - 9)/(4 - 3) = 7$, por lo que en `5.0` vale $16 + 7 = 23.0$.

---

#### Lección U6-L02: Ajuste polinomial (`np.polyfit`/`np.polyval`) y ajuste no lineal por mínimos cuadrados (`scipy.optimize.curve_fit`)

- **Código**: `U6-L02`
- **Título**: Ajuste polinomial (`np.polyfit`/`np.polyval`) y ajuste no lineal por mínimos cuadrados (`scipy.optimize.curve_fit`)
- **Duración estimada**: `25 min`
- **xpReward**: `80`
- **Prerequisito**: `U6-L01`

**Objetivo pedagógico**: Ajustar modelos polinomiales de grado `d` mediante `np.polyfit`/`np.polyval` y ajustar modelos no lineales arbitrarios por mínimos cuadrados con `scipy.optimize.curve_fit` proporcionando estimaciones iniciales `p0`.

**Contexto práctico**: A diferencia de la interpolación (que fuerza pasar por cada punto con ruido), el ajuste por mínimos cuadrados encuentra los parámetros globales que mejor explican una ley física lineal, cuadrática o exponencial a partir de datos experimentales.

**Teoría detallada**:
Para modelos lineales en los parámetros (rectas o polinomios):
- `coefs = np.polyfit(x, y, deg)`: ajusta un polinomio de grado `deg` devolviendo los coeficientes desde la potencia más alta hasta el término independiente (por ejemplo `[m, b]` para `deg=1`).
- `y_pred = np.polyval(coefs, x_nuevo)`: evalúa el polinomio ajustado en nuevos puntos.

Para modelos **no lineales** (como decaimiento exponencial $a e^{-b x}$ o cinética de saturación $\frac{V_{\max} x}{K_m + x}$), se define una función Python `def modelo(x, a, b): ...` (donde `x` es siempre el primer parámetro) y se invoca:
```python
popt, pcov = curve_fit(modelo, x, y, p0=[1.0, 0.5])
```
`popt` contiene los parámetros óptimos ajustados y la diagonal de `pcov` (`np.sqrt(np.diag(pcov))`) estima sus errores estándar. Dar una aproximación inicial razonable `p0` evita mínimos locales o divergencias en modelos exponenciales.

**Comparación y errores comunes**:
- Usar `polyfit` con un grado demasiado alto (`deg` cercano al número de puntos) sobreajusta el ruido en lugar de capturar la tendencia.
- En `curve_fit`, olvidar que el primer argumento de `modelo(x, ...)` debe ser la variable independiente `x` causa errores de ajuste o resultados incoherentes.
- Omitir `p0` en funciones exponenciales o trigonométricas puede impedir la convergencia si los valores iniciales por defecto `[1.0, 1.0, ...]` quedan muy lejos de la escala real.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Minimización de residuos**: `polyfit` minimiza $\sum (y_i - \hat{y}_i)^2$ trazando la recta que pasa por en medio del ruido.
2. **Paso 2 — Evaluación (`polyval`)**: Con `[m, b]` obtenidos, `np.polyval(coefs, 5.0)` predice el valor futuro sin reentrenar.
3. **Paso 3 — Modelo paramétrico (`curve_fit`)**: Define `a * np.exp(-b * x)` y parte desde `p0=[1.5, 0.2]`.
4. **Paso 4 — Convergencia iterativa**: Levenberg-Marquardt ajusta `(a, b)` hasta recuperar `[2.0, 0.5]` con residuo nulo.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u6-l2-ejemplo-1` — Regresión lineal con `np.polyfit` y predicción con `np.polyval`**:
  Ajusta una recta sobre datos con ligero ruido y predice en `x = 5.0`.
```python
import numpy as np

x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([2.1, 3.9, 6.1, 7.9])

coefs = np.polyfit(x, y, 1)
pred = float(np.polyval(coefs, 5.0))

print("Coefs:", [round(float(c), 4) for c in coefs])
print("Prediccion x=5:", round(pred, 4))
```
  **`expectedOutput`**:
```text
Coefs: [1.96, 0.1]
Prediccion x=5: 9.9
```

- **`pysci-u6-l2-ejemplo-2` — Ajuste exponencial no lineal con `curve_fit`**:
  Recupera amplitud y tasa de decaimiento mediante `scipy.optimize.curve_fit`.
```python
import numpy as np
from scipy.optimize import curve_fit

def exp_modelo(x, a, b):
    return a * np.exp(-b * x)

x = np.array([0.0, 1.0, 2.0, 3.0])
y = 2.0 * np.exp(-0.5 * x)
popt, _ = curve_fit(exp_modelo, x, y, p0=[1.5, 0.2])

print("Parametros:", [round(float(p), 4) for p in popt])
```
  **`expectedOutput`**:
```text
Parametros: [2.0, 0.5]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u6-l2-ex1` — Ajuste lineal exacto y predicción**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Ajustar un polinomio de grado `1` con `np.polyfit` y predecir con `np.polyval`.
   - **Enunciado**: Para `x = np.array([0.0, 1.0, 2.0, 3.0])` e `y = np.array([1.0, 3.0, 5.0, 7.0])`, ajusta una recta con `np.polyfit(x, y, 1)` y predice el valor en `4.0` con `np.polyval`. Imprime `[round(float(c), 2) for c in coefs]` y `round(float(pred), 2)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

x = np.array([0.0, 1.0, 2.0, 3.0])
y = np.array([1.0, 3.0, 5.0, 7.0])
# Ajusta grado 1 y evalúa en x=4.0
```
   - **Salida esperada (`expectedOutput`)**:
```text
[2.0, 1.0] 9.0
```
   - **Validación**: `mustContain: ["np.polyfit", "np.polyval"]`, `mustNotContain: ["2.0, 1.0"]`.
   - **Pista (`hint`)**: El tercer argumento de `np.polyfit(x, y, 1)` indica grado 1 (pendiente e intercepto).

2. **`pysci-u6-l2-ex2` — Ajuste cuadrático de trayectoria parabólica**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Ajustar grado `2` con `np.polyfit` e interpretar coeficientes `[a, b, c]`.
   - **Enunciado**: Dados `t = np.array([0.0, 1.0, 2.0, 3.0, 4.0])` y `altura = t**2 + 2.0 * t + 1.0`, ajusta un polinomio de grado `2` con `np.polyfit` e imprime `[round(float(c), 2) for c in coefs]`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

t = np.array([0.0, 1.0, 2.0, 3.0, 4.0])
altura = t**2 + 2.0 * t + 1.0
# Ajusta polinomio de grado 2 e imprime sus 3 coeficientes redondeados a 2 decimales
```
   - **Salida esperada (`expectedOutput`)**:
```text
[1.0, 2.0, 1.0]
```
   - **Validación**: `mustContain: ["np.polyfit(t, altura, 2)"]`, `mustNotContain: ["1.0, 2.0, 1.0"]`.
   - **Pista (`hint`)**: El primer elemento corresponde a $t^2$, el segundo a $t$ y el tercero al término constante.

3. **`pysci-u6-l2-ex3` — Corregir firma de modelo en `curve_fit`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Reparar el orden de parámetros en la función objetivo de `scipy.optimize.curve_fit`.
   - **Enunciado**: El código falla porque definió `saturacion(vmax, km, x)` colocando `x` al final en lugar de al inicio. Corrige la firma a `saturacion(x, vmax, km)`, ajusta con `p0=[8.0, 2.0]` e imprime `[round(float(p), 3) for p in popt]`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.optimize import curve_fit

def saturacion(vmax, km, x):
    return (vmax * x) / (km + x)

x = np.array([1.0, 2.0, 4.0, 8.0])
y = (10.0 * x) / (2.0 + x)
popt, _ = curve_fit(saturacion, x, y, p0=[8.0, 2.0])
print([round(float(p), 3) for p in popt])
```
   - **Salida esperada (`expectedOutput`)**:
```text
[10.0, 2.0]
```
   - **Validación**: `mustContain: ["def saturacion(x, vmax, km)", "curve_fit("]`, `mustNotContain: ["def saturacion(vmax"]`.
   - **Pista (`hint`)**: `curve_fit` siempre inyecta la variable independiente `x` como primer argumento posicional.

4. **`pysci-u6-l2-ex4` — Evaluación de error cuadrático medio tras ajuste no lineal**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `curve_fit` con evaluación de predicciones y cálculo de RMSE en NumPy.
   - **Enunciado**: Ajusta el modelo `potencia(x, a, b) = a * (x ** b)` sobre `x = np.array([1.0, 2.0, 3.0, 4.0])` e `y = np.array([3.0, 12.0, 27.0, 48.0])` con `p0=[2.0, 1.5]`. Calcula el RMSE (`float(np.sqrt(np.mean((y - y_hat)**2)))`) e imprime `[round(float(p), 3) for p in popt]` y `round(rmse, 6)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.optimize import curve_fit

# Define potencia(x, a, b), ajusta con curve_fit, predice y calcula RMSE
x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([3.0, 12.0, 27.0, 48.0])
```
   - **Salida esperada (`expectedOutput`)**:
```text
[3.0, 2.0] 0.0
```
   - **Validación**: `mustContain: ["curve_fit", "np.sqrt", "np.mean"]`, `mustNotContain: ["[3.0, 2.0]"]`.
   - **Pista (`hint`)**: Evalúa la predicción pasando `potencia(x, *popt)`.

---

#### Lección U6-L03: Búsqueda de raíces (`root_scalar`) y minimización de funciones (`minimize_scalar`, `minimize`)

- **Código**: `U6-L03`
- **Título**: Búsqueda de raíces (`root_scalar`) y minimización de funciones (`minimize_scalar`, `minimize`)
- **Duración estimada**: `30 min`
- **xpReward**: `85`
- **Prerequisito**: `U6-L02`

**Objetivo pedagógico**: Encontrar ceros de ecuaciones no lineales $f(x) = 0$ mediante `scipy.optimize.root_scalar` y hallar mínimos globales/locales de funciones 1D y multivariables con `minimize_scalar` y `minimize`.

**Contexto práctico**: Determinar puntos de equilibrio químico ($f(x) = 0$), tiempos de cruce por cero o configuraciones de mínimo costo energético requiere algoritmos numéricos robustos cuando no existe despeje algebraico cerrado.

**Teoría detallada**:
En `scipy.optimize`:
- **`root_scalar(f, bracket=[a, b], method="brentq")`**: encuentra una raíz $f(x^*) = 0$ dentro del intervalo $[a, b]$ siempre que $f(a)$ y $f(b)$ tengan **signos opuestos** ($f(a)\cdot f(b) < 0$). El resultado es un objeto con `.root` y `.converged`.
- **`minimize_scalar(f, bounds=(a, b), method="bounded")`** (o sin acotar): encuentra el mínimo de una función escalar 1D devolviendo `.x` (punto mínimo) y `.fun` (valor mínimo alcanzado).
- **`minimize(f, x0, method="BFGS")`**: minimiza una función multivariable $f(\mathbf{x})$ partiendo de un vector inicial `x0`. El resultado contiene el vector óptimo `.x`, el valor `.fun` y el estado `.success`.

**Comparación y errores comunes**:
- Pasar un `bracket=[a, b]` a `brentq` donde `f(a)` y `f(b)` tienen el **mismo signo** lanza `ValueError: f(a) and f(b) must have different signs`.
- Para maximizar una función $g(x)$ con `minimize` o `minimize_scalar`, basta con minimizar $-g(x)$ (y luego cambiar el signo de `.fun`).
- En `minimize(f, x0)`, la función `f` recibe un **único argumento vectorial `x`** (por ejemplo `x[0]` y `x[1]`), no múltiples argumentos escalares separados.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Acotamiento de raíz (`brentq`)**: Comprueba cambio de signo entre `f(1) = -2` y `f(2) = 4`, garantizando al menos una raíz en `[1, 2]`.
2. **Paso 2 — Refinamiento híbrido**: Brent combina bisección segura con interpolación cuadrática inversa hasta alcanzar `root = 1.5214`.
3. **Paso 3 — Minimización 1D (`minimize_scalar`)**: Recorta el intervalo buscando el valle de $(x - 3)^2 + 5$ en `x = 3.0`.
4. **Paso 4 — Descenso multivariable (`minimize`)**: Desde `x0 = [0.0, 0.0]`, BFGS actualiza el gradiente aproximado hasta `[1.0, -2.0]`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u6-l3-ejemplo-1` — Raíz cúbica acotada con `root_scalar`**:
  Localiza la raíz real de $x^3 - x - 2 = 0$ en `[1.0, 2.0]` mediante el método `brentq`.
```python
from scipy.optimize import root_scalar

res = root_scalar(lambda x: x**3 - x - 2.0, bracket=[1.0, 2.0], method="brentq")
print("Raiz:", round(float(res.root), 4), "Convergio:", bool(res.converged))
```
  **`expectedOutput`**:
```text
Raiz: 1.5214 Convergio: True
```

- **`pysci-u6-l3-ejemplo-2` — Minimización 1D y 2D con `minimize_scalar` y `minimize`**:
  Encuentra el mínimo de una parábola 1D y de una superficie cuadrática 2D.
```python
import numpy as np
from scipy.optimize import minimize_scalar, minimize

res1 = minimize_scalar(lambda x: (x - 3.0)**2 + 5.0)
res2 = minimize(lambda v: (v[0] - 1.0)**2 + (v[1] + 2.0)**2 + 3.0, x0=np.array([0.0, 0.0]))

print("1D:", round(float(res1.x), 4), round(float(res1.fun), 4))
print("2D:", [round(float(c) + 0.0, 4) for c in res2.x], round(float(res2.fun), 4))
```
  **`expectedOutput`**:
```text
1D: 3.0 5.0
2D: [1.0, -2.0] 3.0
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u6-l3-ex1` — Búsqueda de raíz acotada de función cuadrática**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Aplicar `root_scalar` con `bracket` y `method="brentq"`.
   - **Enunciado**: Encuentra la raíz positiva de $x^2 - 4 = 0$ en el intervalo `[0.0, 3.0]` usando `root_scalar(..., bracket=[0.0, 3.0], method="brentq")`. Imprime `round(float(res.root), 4)` y `bool(res.converged)`.
   - **Código inicial (`initialCode`)**:
```python
from scipy.optimize import root_scalar

# Encuentra la raíz de x^2 - 4 = 0 en [0.0, 3.0]
```
   - **Salida esperada (`expectedOutput`)**:
```text
2.0 True
```
   - **Validación**: `mustContain: ["root_scalar(", "bracket=[0.0, 3.0]"]`, `mustNotContain: ["2.0 True"]`.
   - **Pista (`hint`)**: Accede a `res.root` y `res.converged`.

2. **`pysci-u6-l3-ex2` — Minimización acotada de costo unitario**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Minimizar una función 1D usando `minimize_scalar` con `bounds`.
   - **Enunciado**: El costo de operación sigue $C(x) = x^2 - 6x + 13$ para $x \in [0, 10]$. Usa `minimize_scalar(..., bounds=(0.0, 10.0), method="bounded")` para hallar `x` óptimo y el costo mínimo `fun`, redondeados a 4 decimales en una línea.
   - **Código inicial (`initialCode`)**:
```python
from scipy.optimize import minimize_scalar

# Minimiza x^2 - 6*x + 13 en (0.0, 10.0) con method="bounded"
```
   - **Salida esperada (`expectedOutput`)**:
```text
3.0 4.0
```
   - **Validación**: `mustContain: ["minimize_scalar(", "method=\"bounded\""]`, `mustNotContain: ["3.0 4.0"]`.
   - **Pista (`hint`)**: `C(3) = 9 - 18 + 13 = 4.0`.

3. **`pysci-u6-l3-ex3` — Reparar cambio de signo inválido en `bracket` de `brentq`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar `ValueError` cuando los extremos del intervalo tienen igual signo.
   - **Enunciado**: Para $f(x) = x^2 - 9$, el intervalo inicial `bracket=[-5.0, 5.0]` da `f(-5) = 16 > 0` y `f(5) = 16 > 0` (mismo signo), haciendo fallar `brentq`. Cambia el intervalo a `[0.0, 5.0]` para aislar la raíz positiva e imprime `round(float(res.root), 4)`.
   - **Código inicial (`initialCode`)**:
```python
from scipy.optimize import root_scalar

res = root_scalar(lambda x: x**2 - 9.0, bracket=[-5.0, 5.0], method="brentq")
print(round(float(res.root), 4))
```
   - **Salida esperada (`expectedOutput`)**:
```text
3.0
```
   - **Validación**: `mustContain: ["bracket=[0.0, 5.0]"]`, `mustNotContain: ["[-5.0, 5.0]"]`.
   - **Pista (`hint`)**: En `0.0`, $f(0) = -9 < 0$, y en `5.0`, $f(5) = 16 > 0$, cumpliendo el teorema de Bolzano.

4. **`pysci-u6-l3-ex4` — Optimización bidimensional y verificación de éxito**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Minimizar una función de dos variables con `scipy.optimize.minimize` desde `x0`.
   - **Enunciado**: Minimiza $g(x_0, x_1) = 2(x_0 - 4)^2 + (x_1 + 1)^2 + 10$ partiendo de `x0 = np.array([0.0, 0.0])` mediante `minimize`. Imprime en una línea `[round(float(v) + 0.0, 3) for v in res.x]`, `round(float(res.fun), 3)` y `bool(res.success)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.optimize import minimize

# Minimiza 2*(v[0] - 4)**2 + (v[1] + 1)**2 + 10 desde [0.0, 0.0]
```
   - **Salida esperada (`expectedOutput`)**:
```text
[4.0, -1.0] 10.0 True
```
   - **Validación**: `mustContain: ["minimize(", "x0=", ".success"]`, `mustNotContain: ["[4.0, -1.0]"]`.
   - **Pista (`hint`)**: La función objetivo recibe un vector `v` y usa `v[0]` y `v[1]`.

---

#### Lección U6-L04: Integración numérica (`trapezoid`, `scipy.integrate.quad`) y EDOs básicas (`solve_ivp`)

- **Código**: `U6-L04`
- **Título**: Integración numérica (`trapezoid`, `scipy.integrate.quad`) y EDOs básicas (`solve_ivp`)
- **Duración estimada**: `30 min`
- **xpReward**: `90`
- **Prerequisito**: `U6-L03`

**Objetivo pedagógico**: Calcular integrales definidas sobre datos discretos (`trapezoid`) o funciones continuas (`quad`) e integrar ecuaciones diferenciales ordinarias de valor inicial mediante `scipy.integrate.solve_ivp`.

**Contexto práctico**: Calcular trabajo mecánico o área bajo una curva de concentración desde muestras discretas, evaluar integrales sin primitiva elemental y simular la evolución temporal de un sistema dinámico ($\frac{dy}{dt} = f(t, y)$) son pilares de la física y la ingeniería.

**Teoría detallada**:
`scipy.integrate` unifica las herramientas de integración numérica (compatibles con NumPy 1.x y 2.x):
- **`trapezoid(y, x)`** (regla del trapecio): aproxima $\int y\,dx$ a partir de arreglos discretos `(x, y)` ya muestreados. Nota: en NumPy 2.x se usa `np.trapezoid` en reemplazo del antiguo `np.trapz`, mientras `scipy.integrate.trapezoid` funciona consistentemente en ambas generaciones.
- **`area, err = quad(f, a, b)`**: cuadratura adaptativa de alta precisión sobre una función callable `f(x)` en $[a, b]$, devolviendo la integral estimada y una cota de error absoluto.
- **`sol = solve_ivp(fun, t_span=(t0, tf), y0=[...], t_eval=..., rtol=1e-8, atol=1e-10)`**: resuelve sistemas de EDOs $\frac{dy}{dt} = \operatorname{fun}(t, y)$ desde el estado inicial `y0`. Nótese que `fun(t, y)` recibe **primero `t` y luego el vector de estado `y`**. Fijar tolerancias estrictas (`rtol=1e-8, atol=1e-10`) asegura alta reproducibilidad numérica en `sol.y[0, -1]`.

**Comparación y errores comunes**:
- En `trapezoid(y, x)`, el primer argumento es **`y`** (ordenada) y el segundo **`x`** (abscisa); invertirlos calcula la integral en el eje equivocado.
- En `solve_ivp`, `y0` debe ser siempre una secuencia 1D (`[100.0]`), no un escalar suelto (`100.0`), y la firma de la EDO debe ser `fun(t, y)` (con `t` primero).
- Usar `np.trapz` falla en NumPy 2.0+; usa `scipy.integrate.trapezoid` (o `np.trapezoid`) para código portable.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Trapecios discretos (`trapezoid`)**: Divide $[0, 2]$ en 4 franjas trapezoidales sobre 5 puntos de $x^2$, dando `2.75`.
2. **Paso 2 — Cuadratura adaptativa (`quad`)**: Subdivide adaptativamente hasta converger al valor exacto $8/3 = 2.6667$.
3. **Paso 3 — Campo de pendientes (`solve_ivp`)**: Parte de `y0 = [100.0]` y avanza por pasos Runge-Kutta siguiendo $dy/dt = -0.5 y$.
4. **Paso 4 — Trayectoria evaluada (`t_eval`)**: `sol.y[0, -1]` entrega el estado final en $t = 2.0$ (`36.7879`).

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u6-l4-ejemplo-1` — Comparación entre `trapezoid` discreto y `quad` continuo**:
  Integra $x^2$ en $[0, 2]$ usando 5 puntos discretos con `trapezoid` y de forma continua con `quad`.
```python
import numpy as np
from scipy.integrate import trapezoid, quad

xg = np.linspace(0.0, 2.0, 5)
yg = xg ** 2

area_trap = float(trapezoid(yg, xg))
area_quad, err_quad = quad(lambda x: x**2, 0.0, 2.0)

print("Trapezoid:", round(area_trap, 4))
print("Quad:", round(float(area_quad), 4), "Error<1e-9:", bool(err_quad < 1e-9))
```
  **`expectedOutput`**:
```text
Trapezoid: 2.75
Quad: 2.6667 Error<1e-9: True
```

- **`pysci-u6-l4-ejemplo-2` — EDO de decaimiento exponencial con `solve_ivp`**:
  Resuelve $\frac{dy}{dt} = -0.5 y$ con $y(0) = 100.0$ hasta $t = 2.0$.
```python
import numpy as np
from scipy.integrate import solve_ivp

def edo(t, y):
    return [-0.5 * y[0]]

sol = solve_ivp(edo, (0.0, 2.0), [100.0], t_eval=np.array([0.0, 1.0, 2.0]), rtol=1e-8, atol=1e-10)
print("Valores:", [round(float(v), 4) for v in sol.y[0]])
```
  **`expectedOutput`**:
```text
Valores: [100.0, 60.6531, 36.7879]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u6-l4-ex1` — Integral discreta de señal muestreada con `trapezoid`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Aplicar `scipy.integrate.trapezoid(y, x)` respetando el orden de argumentos.
   - **Enunciado**: Dados `t = np.array([0.0, 1.0, 2.0, 3.0])` y `potencia = np.array([2.0, 4.0, 4.0, 2.0])`, calcula la energía total mediante `trapezoid(potencia, t)` e imprímela redondeada a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.integrate import trapezoid

t = np.array([0.0, 1.0, 2.0, 3.0])
potencia = np.array([2.0, 4.0, 4.0, 2.0])
# Calcula la integral discreta con trapezoid
```
   - **Salida esperada (`expectedOutput`)**:
```text
9.0
```
   - **Validación**: `mustContain: ["trapezoid(potencia, t)"]`, `mustNotContain: ["9.0"]`.
   - **Pista (`hint`)**: El primer argumento es la altura `potencia` y el segundo el eje `t`.

2. **`pysci-u6-l4-ex2` — Integral definida exponencial con `quad`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Evaluar $\int_0^1 e^{-x} dx$ con `scipy.integrate.quad`.
   - **Enunciado**: Calcula `area, err = quad(lambda x: np.exp(-x), 0.0, 1.0)` e imprime `round(float(area), 4)` junto con `bool(err < 1e-8)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.integrate import quad

# Integra exp(-x) en [0.0, 1.0] usando quad
```
   - **Salida esperada (`expectedOutput`)**:
```text
0.6321 True
```
   - **Validación**: `mustContain: ["quad(", "np.exp"]`, `mustNotContain: ["0.6321"]`.
   - **Pista (`hint`)**: `quad` devuelve una tupla `(valor, estimacion_error)`.

3. **`pysci-u6-l4-ex3` — Reparar firma `(t, y)` y condición inicial vectorial en `solve_ivp`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el orden de parámetros `(y, t)` y el escalar `y0` en `solve_ivp`.
   - **Enunciado**: El código falla porque definió `deriv(y, t)` en orden invertido y pasó `y0=1.0` en lugar de `[1.0]`. Corrige la función a `deriv(t, y)` (para $\frac{dy}{dt} = 2 t$) y `y0=[1.0]` con `rtol=1e-8, atol=1e-10`, e imprime el valor final en `t=3.0` (`round(float(sol.y[0, -1]), 4)`).
   - **Código inicial (`initialCode`)**:
```python
from scipy.integrate import solve_ivp

def deriv(y, t):
    return [2.0 * t]

sol = solve_ivp(deriv, (0.0, 3.0), 1.0, rtol=1e-8, atol=1e-10)
print(round(float(sol.y[0, -1]), 4))
```
   - **Salida esperada (`expectedOutput`)**:
```text
10.0
```
   - **Validación**: `mustContain: ["def deriv(t, y)", "[1.0]"]`, `mustNotContain: ["def deriv(y, t)"]`.
   - **Pista (`hint`)**: Para $\frac{dy}{dt} = 2t$ con $y(0) = 1$, la solución exacta es $y(t) = t^2 + 1$, dando `10.0` en `t=3`.

4. **`pysci-u6-l4-ex4` — Contraste entre EDO `solve_ivp` e integral por `quad`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar $\frac{dy}{dt} = 3 t^2$ con `solve_ivp` y verificar que $y(2) - y(0) = \int_0^2 3t^2\,dt$.
   - **Enunciado**: Resuelve $\frac{dy}{dt} = 3 t^2$ desde `y0=[0.0]` en `(0.0, 2.0)` con `rtol=1e-8, atol=1e-10` usando `solve_ivp`, y calcula también `area, _ = quad(lambda t: 3.0 * t**2, 0.0, 2.0)`. Imprime `round(float(sol.y[0, -1]), 4)`, `round(float(area), 4)` y la diferencia absoluta redondeada a 6 decimales.
   - **Código inicial (`initialCode`)**:
```python
from scipy.integrate import solve_ivp, quad

# Resuelve dy/dt = 3*t^2 con y(0)=0 en [0, 2] y compáralo con quad(3*t^2, 0, 2)
```
   - **Salida esperada (`expectedOutput`)**:
```text
8.0 8.0 0.0
```
   - **Validación**: `mustContain: ["solve_ivp(", "quad("]`, `mustNotContain: ["8.0 8.0"]`.
   - **Pista (`hint`)**: Ambas técnicas deben coincidir exactamente en $2^3 = 8.0$.

---

#### Examen de la Unidad 6: Métodos numéricos con SciPy

- **Código**: `EXAM-U6`
- **passingScore**: `70`
- **xpReward**: `140`
- **Prerequisito**: `U6-L04`

**Parte 1 — Teoría (`pysci-u6-q1` a `pysci-u6-q6`)**

1. **`pysci-u6-q1`** *(Tema: `np.interp`)*
   - **Enunciado**: ¿Qué condición previa sobre `x_datos` es obligatoria para que `np.interp(x_eval, x_datos, y_datos)` produzca resultados correctos?
   - **Opciones**:
     - `A`: `x_datos` debe estar ordenado en forma estrictamente creciente
     - `B`: `x_datos` debe contener únicamente números negativos
     - `C`: `y_datos` debe ser un polinomio de grado 3
     - `D`: `x_eval` debe estar fuera del rango de `x_datos`
   - **Respuesta correcta**: `A`
   - **Explicación**: `np.interp` realiza búsqueda binaria sobre `x_datos`, por lo que requiere que los nodos de abscisa estén ordenados de menor a mayor.

2. **`pysci-u6-q2`** *(Tema: `curve_fit`)*
   - **Enunciado**: En `scipy.optimize.curve_fit(modelo, x, y, p0=...)`, ¿qué representan los valores devueltos `(popt, pcov)`?
   - **Opciones**:
     - `A`: La raíz de `modelo` y su derivada segunda
     - `B`: Los parámetros óptimos ajustados y la matriz de covarianza estimada de dichos parámetros
     - `C`: Las predicciones en `x` y la integral bajo la curva
     - `D`: Los valores singulares de `x` y `y`
   - **Respuesta correcta**: `B`
   - **Explicación**: `popt` contiene el vector de parámetros que minimiza la suma de residuos al cuadrado y `pcov` su matriz de covarianza aproximada.

3. **`pysci-u6-q3`** *(Tema: `root_scalar`)*
   - **Enunciado**: ¿Qué condición debe cumplir el intervalo `bracket=[a, b]` al usar `root_scalar(..., method="brentq")`?
   - **Opciones**:
     - `A`: `f(a)` y `f(b)` deben ser iguales a cero
     - `B`: `a` debe ser mayor que `b`
     - `C`: `f(a)` y `f(b)` deben tener signos opuestos ($f(a)\cdot f(b) < 0$)
     - `D`: `f` debe ser siempre lineal
   - **Respuesta correcta**: `C`
   - **Explicación**: Los métodos acotados como Brent (`brentq`) garantizan la existencia y convergencia de una raíz cuando hay cambio de signo en los extremos.

4. **`pysci-u6-q4`** *(Tema: `minimize`)*
   - **Enunciado**: Si necesitas encontrar el **máximo** de una función suave $g(x)$ usando `scipy.optimize.minimize_scalar`, ¿cómo debes formular la función objetivo?
   - **Opciones**:
     - `A`: Pasar `lambda x: 1.0 / g(x)`
     - `B`: Pasar `lambda x: g(x) ** 2`
     - `C`: Pasar `method="brentq"`
     - `D`: Minimizar `lambda x: -g(x)` y luego tomar `-res.fun`
   - **Respuesta correcta**: `D`
   - **Explicación**: Maximizar $g(x)$ equivale exactamente a minimizar $-g(x)$ en el mismo dominio.

5. **`pysci-u6-q5`** *(Tema: `trapezoid` vs `quad`)*
   - **Enunciado**: ¿Cuándo corresponde usar `scipy.integrate.trapezoid` en lugar de `scipy.integrate.quad`?
   - **Opciones**:
     - `A`: Cuando solo dispones de un conjunto discreto de muestras tabuladas `(x, y)` y no de una función continua callable
     - `B`: Cuando quieres resolver una ecuación diferencial de segundo orden
     - `C`: Cuando la función es un polinomio de grado 1
     - `D`: Cuando necesitas derivar simbólicamente
   - **Respuesta correcta**: `A`
   - **Explicación**: `quad` exige una función Python que pueda evaluarse en cualquier punto, mientras que `trapezoid` integra directamente arreglos experimentales discretos.

6. **`pysci-u6-q6`** *(Tema: `solve_ivp`)*
   - **Enunciado**: En `solve_ivp(fun, t_span, y0)`, ¿qué orden de argumentos espera la función `fun`?
   - **Opciones**:
     - `A`: `fun(y, t)` con `y0` escalar
     - `B`: `fun(t, y)` con `y0` como secuencia o arreglo 1D
     - `C`: `fun(x)` sin dependencia de `t`
     - `D`: `fun(t_span, y0)`
   - **Respuesta correcta**: `B`
   - **Explicación**: A diferencia del antiguo `odeint`, `solve_ivp` exige siempre `fun(t, y)` (tiempo primero, vector de estado después) y un `y0` tipo lista o `ndarray` 1D.

**Parte 2 — Práctica (`pysci-u6-p1` a `pysci-u6-p3`)**

1. **`pysci-u6-p1` — Interpolación lineal y ajuste cuadrático**
   - **Enunciado**: Dados `x = np.array([0.0, 1.0, 2.0, 3.0])` e `y = np.array([1.0, 2.0, 5.0, 10.0])` ($y = x^2 + 1$), calcula la interpolación lineal en `x_eval = 1.5` con `np.interp` y compara contra un ajuste polinomial de grado `2` (`np.polyfit` + `np.polyval` en `1.5`). Imprime `Interp:` y `Poli:` redondeados a 2 decimales en dos líneas.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

x = np.array([0.0, 1.0, 2.0, 3.0])
y = np.array([1.0, 2.0, 5.0, 10.0])
# Evalúa x=1.5 mediante np.interp y mediante polyfit(deg=2)+polyval
```
   - **Salida esperada (`expectedOutput`)**:
```text
Interp: 3.5
Poli: 3.25
```
   - **Validación**: `mustContain: ["np.interp", "np.polyfit", "np.polyval"]`, `mustNotContain: ["3.5", "3.25"]`.
   - **Pista (`hint`)**: La recta entre `(1, 2)` y `(2, 5)` da `3.5`, mientras que la parábola real $1.5^2 + 1$ da `3.25`.

2. **`pysci-u6-p2` — Raíz y mínimo de funciones con `scipy.optimize`**
   - **Enunciado**: Halla la raíz de $e^x - 2 = 0$ en `[0.0, 2.0]` mediante `root_scalar(..., method="brentq")` y el mínimo de $(x - 2.5)^2 + 1.0$ con `minimize_scalar`. Imprime `Raiz:` y `Min:` (posición y valor mínimo) redondeados a 4 decimales en dos líneas.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
from scipy.optimize import root_scalar, minimize_scalar

# 1) Raíz de exp(x) - 2 = 0 en [0.0, 2.0]
# 2) Mínimo de (x - 2.5)**2 + 1.0
```
   - **Salida esperada (`expectedOutput`)**:
```text
Raiz: 0.6931
Min: 2.5 1.0
```
   - **Validación**: `mustContain: ["root_scalar(", "minimize_scalar("]`, `mustNotContain: ["0.6931"]`.
   - **Pista (`hint`)**: $\ln(2) \approx 0.6931$.

3. **`pysci-u6-p3` — Cuadratura exacta y EDO acoplada en `scipy.integrate`**
   - **Enunciado**: Calcula $\int_0^2 3 x^2 dx$ con `quad` e integra $\frac{dy}{dt} = -0.5 y$ con $y(0) = 100.0$ hasta $t = 2.0$ usando `solve_ivp(..., rtol=1e-8, atol=1e-10)`. Imprime `Integral:` y `EDO_final:` redondeados a 4 decimales en dos líneas.
   - **Código inicial (`initialCode`)**:
```python
from scipy.integrate import quad, solve_ivp

# 1) Integra 3*x**2 en [0.0, 2.0] con quad
# 2) Resuelve dy/dt = -0.5*y, y(0)=100.0 hasta t=2.0 con solve_ivp
```
   - **Salida esperada (`expectedOutput`)**:
```text
Integral: 8.0
EDO_final: 36.7879
```
   - **Validación**: `mustContain: ["quad(", "solve_ivp("]`, `mustNotContain: ["36.7879"]`.
   - **Pista (`hint`)**: Extrae el estado final de la EDO mediante `sol.y[0, -1]`.

---
### Unidad 7: Flujo científico reproducible (`flujo-cientifico-reproducible`)

**Descripción de la unidad**: Consolida un flujo científico completo y auditable en el `workspace` temporal: entrada/salida tabular en CSV y JSON con rutas relativas, análisis de series temporales con `to_datetime` y ventanas móviles (`rolling`), y un proyecto integrador que limpia datos, ajusta modelos, contrasta métricas y exporta gráficas reproducibles.

#### Lección U7-L01: Lectura y escritura científica CSV/JSON con `pandas` en workspace temporal (`/tmp` con rutas relativas)

- **Código**: `U7-L01`
- **Título**: Lectura y escritura científica CSV/JSON con `pandas` en workspace temporal (`/tmp` con rutas relativas)
- **Duración estimada**: `25 min`
- **xpReward**: `85`
- **Prerequisito**: `Examen de la Unidad 6`

**Objetivo pedagógico**: Serializar y deserializar conjuntos de datos experimentales en formato CSV y JSON dentro del `workspace` temporal mediante `to_csv`/`read_csv` y `to_json`/`read_json` usando exclusivamente rutas relativas y controlando el índice de fila.

**Contexto práctico**: Todo pipeline científico reproducible separa la captura de datos de su análisis posterior guardando tablas intermedias en formatos abiertos como CSV o JSON. En el sandbox aislado de CodeNexus, estos archivos viven temporalmente en el directorio de trabajo efímero (`/tmp/...`) sin tocar rutas absolutas del sistema anfitrión.

**Teoría detallada**:
`pandas` permite persistir y recargar `DataFrame` en dos formatos estándar:
- **CSV (`to_csv` / `read_csv`)**: ideal para tablas rectangulares planas. Es crucial pasar **`index=False`** al exportar (`df.to_csv("ensayo.csv", index=False)`) cuando el índice es el contador numérico por defecto `0..N-1`; de lo contrario, `read_csv("ensayo.csv")` leerá una columna extra indeseada llamada `"Unnamed: 0"`.
- **JSON (`to_json` / `read_json`)**: útil cuando se intercambian registros estructurados o metadatos. Usar `orient="records"` produce una lista limpia de objetos JSON `[{"col": val}, ...]` que `pd.read_json("archivo.json")` reconstruye manteniendo nombres de columna y tipos numéricos.

En el sandbox (`worker.py`), el código se ejecuta dentro de un `TemporaryDirectory` efímero. Por seguridad y portabilidad, toda ruta debe ser **relativa** (por ejemplo `"datos.csv"` o `Path("salida.json")`), nunca rutas absolutas como `"/tmp/mi_archivo.csv"` o `"C:\\..."` que fallen entre entornos o violen el aislamiento.

**Comparación y errores comunes**:
- Exportar con `df.to_csv("tabla.csv")` olvidando `index=False` añade una columna anónima `"Unnamed: 0"` al volver a leer con `pd.read_csv("tabla.csv")`, alterando `.shape`.
- Usar `to_json("meta.json")` con la orientación por defecto (`"columns"`) cambia la estructura si un sistema externo espera una lista de registros (`orient="records"`).
- Leer desde rutas absolutas del equipo local falla en contenedores aislados; verifica existencia con `Path("archivo.json").exists()` sobre rutas relativas.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Escritura limpia (`index=False`)**: `df.to_csv("ensayo.csv", index=False)` escribe únicamente las columnas reales de datos en el directorio efímero.
2. **Paso 2 — Reconstrucción CSV (`read_csv`)**: `pd.read_csv("ensayo.csv")` infiere encabezados y tipos `float64`/`int64` manteniendo `.shape`.
3. **Paso 3 — Serialización JSON (`orient="records"`)**: Convierte cada fila en un diccionario clave-valor dentro de una lista JSON legible.
4. **Paso 4 — Auditoría de ciclo completo**: Comprobar `.shape`, nombres de columna y agregados tras recargar confirma cero pérdida de información.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u7-l1-ejemplo-1` — Exportación y recarga CSV sin columna índice**:
  Guarda un `DataFrame` de laboratorio en `ensayo.csv` con `index=False` y valida sus columnas tras leerlo.
```python
import pandas as pd

df = pd.DataFrame({"muestra": ["S1", "S2", "S3"], "masa": [12.5, 18.0, 14.5]})
df.to_csv("ensayo.csv", index=False)
leido = pd.read_csv("ensayo.csv")

print("Shape:", leido.shape, "Cols:", leido.columns.tolist())
print("Media masa:", round(float(leido["masa"].mean()), 2))
```
  **`expectedOutput`**:
```text
Shape: (3, 2) Cols: ['muestra', 'masa']
Media masa: 15.0
```

- **`pysci-u7-l1-ejemplo-2` — Persistencia JSON por registros en ruta relativa**:
  Serializa metadatos experimentales con `orient="records"` y comprueba su reconstrucción con `read_json`.
```python
from pathlib import Path
import pandas as pd

meta = pd.DataFrame({"id": [1, 2], "estado": ["OK", "OK"], "valor": [10.5, 20.5]})
meta.to_json("meta.json", orient="records", indent=2)
leido_j = pd.read_json("meta.json")

print("Shape:", leido_j.shape, "Suma:", float(leido_j["valor"].sum()), "Existe:", Path("meta.json").exists())
```
  **`expectedOutput`**:
```text
Shape: (2, 3) Suma: 31.0 Existe: True
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u7-l1-ex1` — Guardar y leer tabla de voltajes en CSV**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Exportar con `to_csv(..., index=False)` y recargar con `read_csv`.
   - **Enunciado**: Guarda `d1 = pd.DataFrame({"sensor": ["A", "B"], "voltaje": [3.3, 5.0]})` en `"voltajes.csv"` sin índice (`index=False`). Luego léelo con `pd.read_csv("voltajes.csv")` e imprime `r1.shape`, `r1["sensor"].tolist()` y el voltaje máximo redondeado a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

d1 = pd.DataFrame({"sensor": ["A", "B"], "voltaje": [3.3, 5.0]})
# Exporta a voltajes.csv con index=False, recarga e imprime shape, sensores y máximo
```
   - **Salida esperada (`expectedOutput`)**:
```text
(2, 2) ['A', 'B'] 5.0
```
   - **Validación**: `mustContain: ["to_csv(", "index=False", "read_csv("]`, `mustNotContain: ["['A', 'B'] 5.0"]`.
   - **Pista (`hint`)**: `d1.to_csv("voltajes.csv", index=False)` y luego `r1 = pd.read_csv("voltajes.csv")`.

2. **`pysci-u7-l1-ex2` — Exportación JSON de lote químico**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar `to_json(..., orient="records")` y `pd.read_json`.
   - **Enunciado**: Exporta `d2 = pd.DataFrame({"lote": ["L1", "L2", "L3"], "pH": [6.9, 7.1, 7.0]})` a `"ph.json"` con `orient="records"`. Recárgalo en `r2` con `pd.read_json("ph.json")` e imprime `r2["lote"].tolist()` y la media de `"pH"` redondeada a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

d2 = pd.DataFrame({"lote": ["L1", "L2", "L3"], "pH": [6.9, 7.1, 7.0]})
# Guarda en ph.json (orient="records"), recarga con read_json e imprime lotes y media de pH
```
   - **Salida esperada (`expectedOutput`)**:
```text
['L1', 'L2', 'L3'] 7.0
```
   - **Validación**: `mustContain: ["to_json(", "orient=\"records\"", "read_json("]`, `mustNotContain: ["['L1', 'L2', 'L3']"]`.
   - **Pista (`hint`)**: Asegúrate de usar la ruta relativa `"ph.json"` tanto al escribir como al leer.

3. **`pysci-u7-l1-ex3` — Reparar columna `"Unnamed: 0"` en exportación CSV**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar y eliminar la columna índice espuria provocada por omitir `index=False`.
   - **Enunciado**: El código actual exporta `d3` sin `index=False`, generando 3 columnas (`['Unnamed: 0', 'x', 'y']`) al volver a leerlo. Agrega `index=False` en `to_csv` para conservar exactamente las columnas `['x', 'y']` e imprime `r3.columns.tolist()` y `r3.shape`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

d3 = pd.DataFrame({"x": [1, 2], "y": [10, 20]})
d3.to_csv("sin_indice.csv")
r3 = pd.read_csv("sin_indice.csv")
print(r3.columns.tolist(), r3.shape)
```
   - **Salida esperada (`expectedOutput`)**:
```text
['x', 'y'] (2, 2)
```
   - **Validación**: `mustContain: ["index=False"]`, `mustNotContain: ["to_csv(\"sin_indice.csv\")"]`.
   - **Pista (`hint`)**: Modifica la línea de escritura a `d3.to_csv("sin_indice.csv", index=False)`.

4. **`pysci-u7-l1-ex4` — Pipeline CSV → limpieza → transformación → JSON**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Encadenar persistencia CSV, limpieza de nulos, columna calculada y salida JSON verificada.
   - **Enunciado**: Guarda `crudo` en `"crudo.csv"` (`index=False`), léelo con `pd.read_csv("crudo.csv")`, elimina filas con `"temp"` nula (`dropna(subset=["temp"])`), añade la columna `"temp_k"` igual a `temp + 273.15` y guarda el resultado en `"procesado.json"` (`orient="records"`). Recarga `"procesado.json"` en `verif` e imprime `verif.shape`, `[round(float(v), 2) for v in verif["temp_k"]]` y `Path("procesado.json").exists()`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import pandas as pd

crudo = pd.DataFrame({"codigo": ["M1", "M2", "M3"], "temp": [20.0, None, 30.0]})
# 1) Guarda crudo.csv (index=False) y léelo
# 2) Limpia nulos en temp, calcula temp_k y exporta a procesado.json
# 3) Recarga procesado.json e imprime shape, temp_k y existencia
```
   - **Salida esperada (`expectedOutput`)**:
```text
(2, 3) [293.15, 303.15] True
```
   - **Validación**: `mustContain: ["to_csv(", "read_csv(", "dropna", "to_json(", "read_json("]`, `mustNotContain: ["293.15"]`.
   - **Pista (`hint`)**: Usa `.copy()` tras `.dropna(...)` antes de asignar `df_c["temp_k"]`.

---

#### Lección U7-L02: Series temporales científicas: `to_datetime`, ventanas móviles (`rolling`) y variaciones porcentuales

- **Código**: `U7-L02`
- **Título**: Series temporales científicas: `to_datetime`, ventanas móviles (`rolling`) y variaciones porcentuales
- **Duración estimada**: `30 min`
- **xpReward**: `90`
- **Prerequisito**: `U7-L01`

**Objetivo pedagógico**: Convertir cadenas de fecha a tipo temporal (`pd.to_datetime`), garantizar orden cronológico antes de calcular métricas secuenciales, suavizar señales con medias móviles (`rolling(window=k).mean()`) y cuantificar cambios relativos (`pct_change`).

**Contexto práctico**: El monitoreo meteorológico, sísmico, económico o energético registra mediciones fechadas que a menudo llegan desordenadas y con ruido instantáneo; ordenarlas temporalmente y calcular promedios móviles y tasas de variación permite detectar tendencias reales.

**Teoría detallada**:
Para trabajar con fechas y tiempo en Pandas:
1. **`pd.to_datetime(df["fecha"])`**: transforma cadenas ISO (`"2026-01-03"`) en objetos `datetime64[ns]`, habilitando el accesor `.dt` (`.dt.year`, `.dt.month`, `.dt.day`, `.dt.strftime(...)`) y el ordenamiento cronológico real.
2. **Ordenamiento previo obligatorio**: antes de aplicar operaciones dependientes del orden, debes ejecutar `df = df.sort_values("fecha").reset_index(drop=True)`.
3. **Ventanas móviles (`rolling(window=k).mean()`)**: calcula el promedio de cada bloque deslizante de `k` observaciones consecutivas. Los primeros `k - 1` elementos valen `NaN` porque aún no completan la ventana.
4. **Variación porcentual (`pct_change()`)**: calcula la tasa relativa respecto al instante anterior: $\frac{x_t - x_{t-1}}{x_{t-1}}$ (multiplica por `100.0` para porcentaje). El primer elemento es siempre `NaN`.

**Comparación y errores comunes**:
- Aplicar `.rolling()` o `.pct_change()` sobre un `DataFrame` cuyas fechas están desordenadas mezcla días no consecutivos y produce métricas completamente erróneas.
- Ordenar fechas almacenadas como texto en formato `"DD/MM/YYYY"` ordena alfabéticamente por día en lugar de cronológicamente; convierte siempre primero con `pd.to_datetime`.
- Olvidar que los primeros `window - 1` valores de `.rolling()` y el índice `0` de `.pct_change()` son `NaN` al imprimir listas; manéjalos explícitamente o consulta `.iloc[-1]` / `pd.isna(v)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Parseo temporal (`to_datetime`)**: Las cadenas `"2026-01-03"`, `"2026-01-01"` y `"2026-01-02"` pasan a `datetime64`.
2. **Paso 2 — Reordenamiento cronológico**: `sort_values("fecha")` ubica `"2026-01-01"` (`10.0`) antes de `"02"` (`20.0`) y `"03"` (`30.0`).
3. **Paso 3 — Ventana móvil (`rolling(2)`)**: El índice 0 queda `None`/`NaN`; el índice 1 promedia `(10+20)/2 = 15.0` y el índice 2 `(20+30)/2 = 25.0`.
4. **Paso 4 — Variación relativa (`pct_change`)**: De `100.0` a `120.0` representa `+20.0 %`, y de `120.0` a `90.0` representa `-25.0 %`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u7-l2-ejemplo-1` — Conversión `to_datetime`, ordenamiento y media móvil**:
  Ordena registros fechados desordenados y calcula una media móvil de ventana 2.
```python
import pandas as pd

st = pd.DataFrame({
    "fecha": ["2026-01-03", "2026-01-01", "2026-01-02"],
    "flujo": [30.0, 10.0, 20.0]
})
st["fecha"] = pd.to_datetime(st["fecha"])
st = st.sort_values("fecha").reset_index(drop=True)
st["media_movil_2"] = st["flujo"].rolling(window=2).mean()

print("Fechas:", [str(d.date()) for d in st["fecha"]])
print("MM2:", [None if pd.isna(v) else round(float(v), 2) for v in st["media_movil_2"]])
```
  **`expectedOutput`**:
```text
Fechas: ['2026-01-01', '2026-01-02', '2026-01-03']
MM2: [None, 15.0, 25.0]
```

- **`pysci-u7-l2-ejemplo-2` — Variaciones porcentuales con `pct_change`**:
  Calcula el cambio porcentual día contra día sobre una serie ordenada.
```python
import pandas as pd

serie = pd.DataFrame({
    "fecha": pd.to_datetime(["2026-02-01", "2026-02-02", "2026-02-03"]),
    "indice": [100.0, 120.0, 90.0]
})
serie["var_pct"] = serie["indice"].pct_change() * 100.0

print("Var %:", [None if pd.isna(v) else round(float(v), 2) for v in serie["var_pct"]])
```
  **`expectedOutput`**:
```text
Var %: [None, 20.0, -25.0]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u7-l2-ex1` — Parseo de fechas y orden cronológico**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Convertir fechas con `pd.to_datetime`, ordenar y usar `.dt.day`.
   - **Enunciado**: Convierte `"fecha"` en `fechas_df` usando `pd.to_datetime`, ordena por `"fecha"` ascendente e imprime `fechas_df["valor"].tolist()` junto con el día entero de la primera fecha ordenada (`int(fechas_df["fecha"].dt.day.iloc[0])`).
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

fechas_df = pd.DataFrame({"fecha": ["2026-03-02", "2026-03-01", "2026-03-03"], "valor": [20, 10, 30]})
# Convierte a datetime, ordena cronológicamente e imprime valores y primer día
```
   - **Salida esperada (`expectedOutput`)**:
```text
[10, 20, 30] 1
```
   - **Validación**: `mustContain: ["pd.to_datetime", "sort_values(", ".dt.day"]`, `mustNotContain: ["[10, 20, 30]"]`.
   - **Pista (`hint`)**: `fechas_df["fecha"].dt.day.iloc[0]` extrae el día `1` de `"2026-03-01"`.

2. **`pysci-u7-l2-ex2` — Suavizado con media móvil de ventana 3**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Calcular `.rolling(window=3).mean()` y manejar los primeros `NaN`.
   - **Enunciado**: Dada la serie ordenada `s2 = pd.Series([10.0, 20.0, 30.0, 40.0])`, calcula `rm = s2.rolling(window=3).mean()` e imprime `[None if pd.isna(v) else round(float(v), 2) for v in rm]`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

s2 = pd.Series([10.0, 20.0, 30.0, 40.0])
# Calcula media móvil de ventana 3 e imprime con None en NaN
```
   - **Salida esperada (`expectedOutput`)**:
```text
[None, None, 20.0, 30.0]
```
   - **Validación**: `mustContain: [".rolling(window=3).mean()", "pd.isna"]`, `mustNotContain: ["20.0, 30.0"]`.
   - **Pista (`hint`)**: Una ventana de tamaño `3` produce `NaN` en las dos primeras posiciones (`0` y `1`).

3. **`pysci-u7-l2-ex3` — Corregir cálculo de `pct_change` sin ordenar fechas**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Identificar que `.pct_change()` sobre filas desordenadas en fecha da incrementos falsos.
   - **Enunciado**: El código actual calcula `pct_change()` antes de ordenar por `"fecha"`, comparando el día `01` contra el `02` al revés. Convierte `"fecha"` a `datetime`, ordena cronológicamente antes de llamar a `.pct_change()` e imprime `[None if pd.isna(v) else round(float(v), 2) for v in des["cambio"]]`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

des = pd.DataFrame({"fecha": ["2026-04-02", "2026-04-01", "2026-04-03"], "nivel": [150.0, 100.0, 300.0]})
des["cambio"] = des["nivel"].pct_change()
print([None if pd.isna(v) else round(float(v), 2) for v in des["cambio"]])
```
   - **Salida esperada (`expectedOutput`)**:
```text
[None, 0.5, 1.0]
```
   - **Validación**: `mustContain: ["pd.to_datetime", "sort_values(", ".pct_change()"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Ordenado (`100 -> 150 -> 300`), los cambios son `+50 %` (`0.5`) y `+100 %` (`1.0`).

4. **`pysci-u7-l2-ex4` — Ventana móvil y crecimiento porcentual de demanda energética**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `rolling(2).mean()` y `pct_change() * 100.0` sobre una serie temporal.
   - **Enunciado**: Para `met`, calcula `met["mm2"] = met["energia"].rolling(window=2).mean()` y `met["pct"] = met["energia"].pct_change() * 100.0`. Imprime en una línea los valores de la última fila (`iloc[-1]`) de `"mm2"` y `"pct"` redondeados a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

met = pd.DataFrame({
    "fecha": pd.to_datetime(["2026-05-01", "2026-05-02", "2026-05-03", "2026-05-04"]),
    "energia": [100.0, 110.0, 121.0, 145.2]
})
# Calcula mm2 (window=2) y pct (* 100.0), e imprime la última fila
```
   - **Salida esperada (`expectedOutput`)**:
```text
133.1 20.0
```
   - **Validación**: `mustContain: [".rolling(window=2).mean()", ".pct_change()"]`, `mustNotContain: ["133.1"]`.
   - **Pista (`hint`)**: `(121.0 + 145.2) / 2 = 133.1` y `(145.2 - 121.0) / 121.0 * 100 = 20.0`.

---

#### Lección U7-L03: Proyecto integrador científico — limpiar datos, ajustar modelo, contrastar métricas numéricas y exportar gráfica reproducible

- **Código**: `U7-L03`
- **Título**: Proyecto integrador científico — limpiar datos, ajustar modelo, contrastar métricas numéricas y exportar gráfica reproducible
- **Duración estimada**: `35 min`
- **xpReward**: `110`
- **Prerequisito**: `U7-L02`

**Objetivo pedagógico**: Integrar en un flujo completo y reproducible todas las piezas del ecosistema científico de Python: ingesta y limpieza en Pandas, modelado numérico en NumPy/SciPy, evaluación estadística ($R^2$, RMSE o contraste) y exportación gráfica verificada en Matplotlib `Agg`.

**Contexto práctico**: Un informe científico reproducible no es un conjunto de celdas sueltas: es un guion determinista de principio a fin que toma datos crudos, aplica reglas auditables de higiene, ajusta un modelo cuantitativo, valida sus métricas de bondad de ajuste y genera artefactos visuales listos para revisión.

**Teoría detallada**:
Un **pipeline científico reproducible** sigue cinco fases encadenadas:
1. **Ingesta e higiene (`pandas`)**: leer desde archivo relativo (`read_csv`/`read_json`), eliminar duplicados (`drop_duplicates`) y nulos (`dropna`), tipar (`astype`) y ordenar por la variable independiente.
2. **Extracción numérica (`to_numpy()`)**: convertir columnas limpias en arreglos homogéneos `float64` para cálculos vectorizados.
3. **Modelado y ajuste (`numpy` / `scipy`)**: ajustar mediante `np.polyfit` o `scipy.optimize.curve_fit` (y/o contrastar con `scipy.stats`).
4. **Métricas de bondad de ajuste**: calcular el **RMSE** ($\sqrt{\frac{1}{n}\sum (y_i - \hat{y}_i)^2}$) y el coeficiente de determinación **$R^2$** ($1 - \frac{\sum (y_i - \hat{y}_i)^2}{\sum (y_i - \bar{y})^2}$).
5. **Visualización auditable (`matplotlib` en `Agg`)**: graficar puntos observados (`scatter`) junto con la curva ajustada (`plot`), guardar en ruta relativa (`fig.savefig("reporte.png")`), cerrar (`plt.close(fig)`) e imprimir métricas deterministas junto con la verificación del archivo.

**Comparación y errores comunes**:
- Calcular $R^2$ o RMSE usando las predicciones en un orden distinto al de `y` (por ejemplo antes de ordenar `x`) invalida el residuo punto a punto.
- Olvidar `matplotlib.use("Agg")` o `plt.close(fig)` en un pipeline automatizado puede provocar fallos de backend o fugas de memoria si se generan múltiples figuras.
- Reportar únicamente parámetros ajustados sin verificar residuos (`RMSE`, $R^2$ o `p-value`) oculta ajustes deficientes o sobreajustados.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Higiene tabular**: Deduplica y convierte columnas de texto a `float64` ordenando por `x`.
2. **Paso 2 — Ajuste paramétrico**: `np.polyfit(x, y, 1)` obtiene pendiente e intercepto óptimos sobre los vectores limpios.
3. **Paso 3 — Validación cuantitativa**: Evalúa `y_hat` y calcula `RMSE` y `R^2` verificando ajuste exacto o bajo error residual.
4. **Paso 4 — Artefacto visual**: Renderiza `scatter` + `plot` en `Agg`, exporta el PNG en ruta relativa y confirma su existencia no vacía.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`pysci-u7-l3-ejemplo-1` — Limpieza tabular, ajuste lineal y RMSE**:
  Deduplica, convierte tipos, ordena, ajusta recta con `np.polyfit` y calcula RMSE.
```python
import numpy as np
import pandas as pd

raw_sci = pd.DataFrame({
    "x": ["1.0", "2.0", "3.0", "4.0", "2.0"],
    "y": [2.0, 4.0, 6.0, 8.0, 4.0]
})
raw_sci = raw_sci.drop_duplicates(subset=["x"]).copy()
raw_sci["x"] = raw_sci["x"].astype(float)
raw_sci = raw_sci.sort_values("x")

xv = raw_sci["x"].to_numpy()
yv = raw_sci["y"].to_numpy()
c_fit = np.polyfit(xv, yv, 1)
y_hat = np.polyval(c_fit, xv)
rmse = float(np.sqrt(np.mean((yv - y_hat) ** 2)))

print("Coefs:", [round(float(c) + 0.0, 2) for c in c_fit], "RMSE:", round(rmse, 4))
```
  **`expectedOutput`**:
```text
Coefs: [2.0, 0.0] RMSE: 0.0
```

- **`pysci-u7-l3-ejemplo-2` — Pipeline con correlación estadística y exportación gráfica**:
  Ejecuta un contraste `pearsonr`, ajusta recta y guarda una gráfica verificada en `Agg`.
```python
from pathlib import Path
import numpy as np
from scipy.stats import pearsonr
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([3.0, 5.0, 7.0, 9.0])
r, p = pearsonr(x, y)
coefs = np.polyfit(x, y, 1)

fig, ax = plt.subplots()
ax.scatter(x, y, label="Observado", color="#D55E00")
ax.plot(x, np.polyval(coefs, x), label="Ajuste", color="#0072B2")
ax.set_title("Modelo lineal")
ax.legend()
fig.savefig("ajuste_final.png", dpi=100)
plt.close(fig)

print("r:", round(float(r), 4), "Titulo:", ax.get_title(), "PNG:", Path("ajuste_final.png").exists())
```
  **`expectedOutput`**:
```text
r: 1.0 Titulo: Modelo lineal PNG: True
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`pysci-u7-l3-ex1` — Higiene de CSV y conversión a arreglos NumPy**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Combinar lectura CSV, `dropna` y `.to_numpy()`.
   - **Enunciado**: Escribe `pd.DataFrame({"t": [0.0, 1.0, 2.0, 3.0], "y": [10.0, None, 30.0, 40.0]})` en `"muestreo.csv"` (`index=False`), léelo, descarta nulos en `"y"`, convierte `"y"` con `.to_numpy()` e imprime su longitud y suma redondeada a 2 decimales.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
import pandas as pd

base = pd.DataFrame({"t": [0.0, 1.0, 2.0, 3.0], "y": [10.0, None, 30.0, 40.0]})
# Guarda muestreo.csv, recarga, elimina nulos en y, convierte a NumPy e imprime longitud y suma
```
   - **Salida esperada (`expectedOutput`)**:
```text
3 80.0
```
   - **Validación**: `mustContain: ["to_csv(", "read_csv(", "dropna", "to_numpy()"]`, `mustNotContain: ["3 80.0"]`.
   - **Pista (`hint`)**: `arr = df["y"].to_numpy()` devuelve el vector `float64` listo para `np.sum(arr)`.

2. **`pysci-u7-l3-ex2` — Simulación controlada y exportación de resumen gráfico**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Integrar `default_rng` con histograma Matplotlib en `Agg`.
   - **Enunciado**: Con `rng = np.random.default_rng(42)`, genera `200` muestras normales `loc=0.0, scale=1.0`, dibuja un histograma con `bins=[-4.0, -1.0, 0.0, 1.0, 4.0]` en `Agg`, guarda `"ruido_hist.png"` y cierra. Imprime `[int(c) for c in counts]`, la media muestral redondeada a 4 decimales y `Path("ruido_hist.png").exists()`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

rng = np.random.default_rng(42)
# Genera 200 normales N(0,1), grafica histograma con bins=[-4,-1,0,1,4], guarda ruido_hist.png
```
   - **Salida esperada (`expectedOutput`)**:
```text
[27, 77, 75, 21] -0.0305 True
```
   - **Validación**: `mustContain: ["default_rng(42)", ".normal(", "ax.hist(", "ruido_hist.png", "plt.close"]`, `mustNotContain: ["-0.0305"]`.
   - **Pista (`hint`)**: Captura `counts, _, _ = ax.hist(datos, bins=[-4.0, -1.0, 0.0, 1.0, 4.0])`.

3. **`pysci-u7-l3-ex3` — Corregir desalineación de orden en cálculo de $R^2$**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar un error donde se ordena `x` por separado rompiendo la correspondencia con `y`.
   - **Enunciado**: El código actual llama a `np.sort(xv)` rompiendo el emparejamiento `(x, y)` antes del ajuste, por lo que obtiene un $R^2$ incorrecto. Ordena el `DataFrame` completo por `"x"` antes de extraer `xv` e `yv`, ajusta grado `1` con `np.polyfit` e imprime `round(r2, 4)`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np
import pandas as pd

df = pd.DataFrame({"x": [3.0, 1.0, 2.0, 4.0], "y": [7.0, 3.0, 5.0, 9.0]})
xv = np.sort(df["x"].to_numpy())
yv = df["y"].to_numpy()
coefs = np.polyfit(xv, yv, 1)
y_hat = np.polyval(coefs, xv)
r2 = 1.0 - float(np.sum((yv - y_hat)**2) / np.sum((yv - np.mean(yv))**2))
print(round(r2, 4))
```
   - **Salida esperada (`expectedOutput`)**:
```text
1.0
```
   - **Validación**: `mustContain: ["sort_values("]`, `mustNotContain: ["np.sort("]`.
   - **Pista (`hint`)**: Ordena el `DataFrame` con `df = df.sort_values("x")` antes de extraer `xv` e `yv`.

4. **`pysci-u7-l3-ex4` — Proyecto integrador completo: CSV, ajuste, $R^2$ y figura PNG**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Ejecutar un flujo completo CSV → limpieza → `polyfit`/`polyval` → $R^2$ → `savefig` en `Agg`.
   - **Enunciado**: Guarda `df_pipe = pd.DataFrame({"t": [0.0, 1.0, 2.0, 3.0, 3.0], "y": [5.0, 7.0, 9.0, 11.0, 11.0]})` en `"serie.csv"` (`index=False`), recárgalo, elimina duplicados por `"t"` y ordena por `"t"`. Ajusta una recta con `np.polyfit`, calcula $R^2$, grafica los puntos con `ax.scatter` y la recta con `ax.plot`, guarda `"proyecto_final.png"` y cierra. Imprime los coeficientes redondeados a 2 decimales, `round(r2, 4)` y `Path("proyecto_final.png").exists()`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

df_pipe = pd.DataFrame({"t": [0.0, 1.0, 2.0, 3.0, 3.0], "y": [5.0, 7.0, 9.0, 11.0, 11.0]})
# 1) Guarda serie.csv, recarga, deduplica por t y ordena
# 2) Ajusta grado 1 y calcula R^2
# 3) Grafica scatter + plot, guarda proyecto_final.png e imprime coeficientes, R^2 y existencia
```
   - **Salida esperada (`expectedOutput`)**:
```text
[2.0, 5.0] 1.0 True
```
   - **Validación**: `mustContain: ["to_csv(", "read_csv(", "drop_duplicates", "np.polyfit", "fig.savefig", "plt.close"]`, `mustNotContain: ["[2.0, 5.0]"]`.
   - **Pista (`hint`)**: Calcula `r2 = 1.0 - float(np.sum((yv - yhat_p)**2) / np.sum((yv - np.mean(yv))**2))`.

---

#### Examen de la Unidad 7: Flujo científico reproducible

- **Código**: `EXAM-U7`
- **passingScore**: `70`
- **xpReward**: `160`
- **Prerequisito**: `U7-L03`

**Parte 1 — Teoría (`pysci-u7-q1` a `pysci-u7-q6`)**

1. **`pysci-u7-q1`** *(Tema: CSV sin índice)*
   - **Enunciado**: ¿Qué parámetro evita generar la columna adicional `"Unnamed: 0"` al guardar un `DataFrame` con `df.to_csv(...)` y volverlo a leer con `pd.read_csv(...)`?
   - **Opciones**:
     - `A`: `header=False`
     - `B`: `index=False`
     - `C`: `orient="records"`
     - `D`: `dropna=True`
   - **Respuesta correcta**: `B`
   - **Explicación**: `index=False` omite escribir el índice numérico secuencial en el CSV, evitando columnas anónimas al recargar.

2. **`pysci-u7-q2`** *(Tema: Rutas en sandbox)*
   - **Enunciado**: En el entorno aislado del worker de CodeNexus, ¿cómo debes especificar rutas de archivos CSV, JSON o PNG?
   - **Opciones**:
     - `A`: Usando rutas relativas como `"datos.csv"` o `Path("grafica.png")` dentro del `workspace` temporal
     - `B`: Usando rutas absolutas de Windows como `"C:\\Users\\Public\\datos.csv"`
     - `C`: Escribiendo directamente en `"/etc/datos.csv"`
     - `D`: Descargando archivos desde URLs HTTP externas
   - **Respuesta correcta**: `A`
   - **Explicación**: El worker opera sin red dentro de un `TemporaryDirectory` efímero; las rutas relativas garantizan aislamiento y portabilidad.

3. **`pysci-u7-q3`** *(Tema: Series temporales y `rolling`)*
   - **Enunciado**: ¿Qué paso es obligatorio antes de ejecutar `.rolling(window=3).mean()` o `.pct_change()` sobre una tabla con fechas?
   - **Opciones**:
     - `A`: Convertir la columna numérica a tipo cadena `str`
     - `B`: Eliminar los títulos del `DataFrame`
     - `C`: Convertir la columna de fecha con `pd.to_datetime` y ordenar cronológicamente con `.sort_values("fecha")`
     - `D`: Invertir el signo de los valores
   - **Respuesta correcta**: `C`
   - **Explicación**: Las ventanas deslizantes y las variaciones porcentuales operan fila tras fila; si las fechas no están ordenadas cronológicamente, el cálculo mezcla instantes erróneos.

4. **`pysci-u7-q4`** *(Tema: `pct_change` y `rolling` en bordes)*
   - **Enunciado**: Al calcular `serie.rolling(window=4).mean()` sobre una serie de 6 elementos sin nulos, ¿cuántos valores `NaN` aparecen al inicio del resultado?
   - **Opciones**:
     - `A`: `0`
     - `B`: `1`
     - `C`: `4`
     - `D`: `3`
   - **Respuesta correcta**: `D`
   - **Explicación**: Para una ventana de tamaño `k`, las primeras `k - 1` posiciones (`4 - 1 = 3`) no reúnen suficientes observaciones y valen `NaN`.

5. **`pysci-u7-q5`** *(Tema: Métrica $R^2$)*
   - **Enunciado**: En un flujo de regresión científica, ¿qué significa obtener un coeficiente de determinación $R^2 = 1.0$ y $\text{RMSE} = 0.0$?
   - **Opciones**:
     - `A`: El modelo ajustado reproduce exactamente todos los puntos observados sin error residual
     - `B`: Las variables son estadísticamente independientes
     - `C`: El ajuste no convergió
     - `D`: La matriz de entrada es singular
   - **Respuesta correcta**: `A`
   - **Explicación**: Cuando $\hat{y}_i = y_i$ para todo punto, la suma de residuos al cuadrado es `0.0`, haciendo $\text{RMSE} = 0.0$ y $R^2 = 1.0$.

6. **`pysci-u7-q6`** *(Tema: Reproducibilidad integral)*
   - **Enunciado**: ¿Qué combinación de prácticas garantiza que un script científico con simulación, análisis tabular y gráficas produzca resultados 100 % idénticos en cada ejecución?
   - **Opciones**:
     - `A`: Usar `plt.show()` y `np.random.random()` sin semilla
     - `B`: Semilla fija en `np.random.default_rng`, ordenamiento determinista de tablas, tolerancias explícitas y backend `Agg` con `fig.savefig` + `plt.close`
     - `C`: Guardar figuras en rutas absolutas y omitir `sort_values`
     - `D`: Depender del orden interno de conjuntos `set` al imprimir
   - **Respuesta correcta**: `B`
   - **Explicación**: Semillas encapsuladas, ordenamientos explícitos, tolerancias controladas y backend `Agg` determinista eliminan cualquier fuente de no determinismo.

**Parte 2 — Práctica (`pysci-u7-p1` a `pysci-u7-p3`)**

1. **`pysci-u7-p1` — Pipeline temporal CSV → `to_datetime` → `rolling` → JSON**
   - **Enunciado**: Guarda `ev = pd.DataFrame({"fecha": ["2026-06-03", "2026-06-01", "2026-06-02"], "caudal": [40.0, 10.0, 20.0]})` en `"caudal.csv"` (`index=False`), recárgalo, convierte `"fecha"` con `pd.to_datetime`, ordena cronológicamente y calcula `mm2 = caudal.rolling(2).mean()`. Formatea `"fecha_str"` con `.dt.strftime("%Y-%m-%d")`, exporta `["fecha_str", "caudal", "mm2"]` a `"caudal_proc.json"` (`orient="records"`), recárgalo en `ev_j` e imprime `ev_j["fecha_str"].tolist()` y `round(float(ev_j["mm2"].iloc[-1]), 2)`.
   - **Código inicial (`initialCode`)**:
```python
import pandas as pd

ev = pd.DataFrame({"fecha": ["2026-06-03", "2026-06-01", "2026-06-02"], "caudal": [40.0, 10.0, 20.0]})
# Guarda caudal.csv, ordena fechas, calcula mm2, exporta caudal_proc.json y verifica
```
   - **Salida esperada (`expectedOutput`)**:
```text
['2026-06-01', '2026-06-02', '2026-06-03'] 30.0
```
   - **Validación**: `mustContain: ["to_csv(", "pd.to_datetime", ".rolling(2).mean()", "to_json(", "read_json("]`, `mustNotContain: ["30.0"]`.
   - **Pista (`hint`)**: `(20.0 + 40.0) / 2 = 30.0` en la última fila tras ordenar por fecha.

2. **`pysci-u7-p2` — Simulación reproducible, prueba estadística y gráfica comparativa**
   - **Enunciado**: Con `rng = np.random.default_rng(42)`, genera dos muestras `g_a = rng.normal(loc=10.0, scale=1.0, size=50)` y `g_b = rng.normal(loc=12.0, scale=1.0, size=50)`. Ejecuta `t_stat, p_val = ttest_ind(g_a, g_b)`, dibuja un `boxplot([g_a, g_b])` con etiquetas `["A", "B"]` en `Agg`, guarda `"comparativa_u7.png"` y cierra. Imprime en dos líneas `Significativo:` (`bool(p_val < 0.05)`) y `Medias:` con las medias de `g_a` y `g_b` redondeadas a 2 decimales y la existencia del PNG.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import numpy as np
from scipy.stats import ttest_ind
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

rng = np.random.default_rng(42)
# Genera g_a y g_b, ejecuta ttest_ind, grafica boxplot en comparativa_u7.png y reporta
```
   - **Salida esperada (`expectedOutput`)**:
```text
Significativo: True
Medias: 10.09 11.81 True
```
   - **Validación**: `mustContain: ["default_rng(42)", "ttest_ind(", "ax.boxplot(", "comparativa_u7.png", "plt.close"]`, `mustNotContain: ["10.09"]`.
   - **Pista (`hint`)**: Etiqueta el eje X con `ax.set_xticks([1, 2])` y `ax.set_xticklabels(["A", "B"])`.

3. **`pysci-u7-p3` — Ajuste de curva experimental, integración y exportación SVG**
   - **Enunciado**: Para `x = np.array([0.0, 1.0, 2.0, 3.0, 4.0])` e `y = 2.0 * x + 1.0`, ajusta una recta con `np.polyfit(x, y, 1)`, calcula la integral del modelo en `[0.0, 4.0]` usando `trapezoid(np.polyval(coefs, x), x)`, grafica la recta en `Agg` con título `"Perfil final"`, guarda `"perfil_final.svg"` (`format="svg"`) y cierra. Imprime `Area:` redondeada a 2 decimales, `Titulo:` con `ax.get_title()` y `SVG:` con `"<svg" in Path("perfil_final.svg").read_text(encoding="utf-8")`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path
import numpy as np
from scipy.integrate import trapezoid
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

x = np.array([0.0, 1.0, 2.0, 3.0, 4.0])
y = 2.0 * x + 1.0
# Ajusta grado 1, integra con trapezoid, grafica en perfil_final.svg y verifica
```
   - **Salida esperada (`expectedOutput`)**:
```text
Area: 20.0
Titulo: Perfil final
SVG: True
```
   - **Validación**: `mustContain: ["np.polyfit", "trapezoid(", "perfil_final.svg", "plt.close"]`, `mustNotContain: ["20.0"]`.
   - **Pista (`hint`)**: El área bajo $2x + 1$ en $[0, 4]$ es el trapecio de alturas $1$ y $9$ con base $4$: $(1 + 9)\cdot 4 / 2 = 20.0$.

---

## 4. Checklist de compatibilidad de entorno y validación

- [x] **Entorno científico objetivo (`worker.py`, Fase 4)**: Todo el código es compatible con Python 3.11+ ejecutado en `backend/workers/python-sandbox/worker.py` con `numpy`, `pandas`, `scipy` y `matplotlib`.
- [x] **Control de hilos y procesos (`RLIMIT_NPROC=24`)**: La especificación contempla hilos BLAS/OMP fijados a `1` (`OPENBLAS_NUM_THREADS=1`, `OMP_NUM_THREADS=1`, `MKL_NUM_THREADS=1`, `NUMEXPR_NUM_THREADS=1`) para prevenir errores de creación de hilos en contenedores restringidos.
- [x] **Backend gráfico `Agg` obligatorio**: Todas las lecciones y exámenes de Matplotlib (`U4` y `U7`) fijan `MPLBACKEND="Agg"` / `matplotlib.use("Agg")` antes de importar `pyplot`, guardan con `fig.savefig(...)` y cierran figuras con `plt.close(fig)` sin llamar a `plt.show()`.
- [x] **Aislamiento de red y rutas relativas**: Cero accesos de red, cero llamadas a `input()` y toda lectura/escritura CSV, JSON, PNG o SVG se realiza en rutas relativas dentro del `workspace` temporal (`/tmp/...`).
- [x] **Determinismo y compatibilidad NumPy 1.x / 2.x**: Uso estricto de semillas fijas (`np.random.default_rng(...)`), redondeos explícitos (`round(..., N)`), conversiones a tipos nativos Python (`float(...)`, `int(...)`, `.tolist()`), uso portable de `scipy.integrate.trapezoid`, tolerancias controladas en `solve_ivp` (`rtol=1e-8, atol=1e-10`) y verificación de gráficas por metadatos deterministas del `Axes`/`Figure` más existencia no vacía del archivo generado.
- [x] **Cobertura curricular exacta**: **7 unidades**, **25 lecciones** (`U1-L01` a `U7-L03`), **50 ejemplos ejecutables** (`pysci-u1-l1-ejemplo-1` a `pysci-u7-l3-ejemplo-2`), **100 ejercicios prácticos únicos** (`pysci-u1-l1-ex1` a `pysci-u7-l3-ex4`, 4 niveles progresivos por lección sin duplicados), **7 exámenes únicos** (**40 preguntas teóricas** con distribución equilibrada `A`/`B`/`C`/`D` y **16 retos prácticos**), sumando exactamente **2610 XP** (`1730` de lecciones + `880` de exámenes).
- [x] **Política de aprendizaje puro**: Cero términos prohibidos; todas las evaluaciones cumplen únicamente una función formativa, otorgan XP y desbloquean la unidad siguiente.
- [x] **Idioma**: 100 % redactado en español claro (conservando sintaxis nativa, identificadores de código y salidas literales esperadas).
