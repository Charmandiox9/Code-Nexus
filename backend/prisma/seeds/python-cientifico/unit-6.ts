import { exercise, makeUnit, question, practical } from './builder';

export const unit6 = makeUnit(6, {
  slug: 'metodos-numericos-scipy', title: 'Métodos numéricos con SciPy',
  description: 'Interpola mediciones, ajusta modelos, encuentra raíces, optimiza funciones e integra sistemas dinámicos.',
  examXp: 140,
  lessons: [
    {
      title: 'Interpolación 1D con NumPy y SciPy', xp: 75,
      context: 'La calibración de un sensor suele conocerse en pocos puntos y requiere estimar valores entre mediciones.',
      theory: '`np.interp` calcula interpolación lineal en una malla conocida y devuelve valores en las consultas. `scipy.interpolate.interp1d` crea una función reutilizable y permite elegir cómo tratar puntos fuera del dominio. Los puntos de entrada deben estar ordenados y sus arreglos relacionados deben tener igual longitud. La interpolación no equivale a extrapolar: fuera del intervalo, explicita la política.',
      comparison: '`np.interp` es directo para una consulta lineal; `interp1d` ofrece una interfaz reutilizable y opciones de interpolación. Ninguna función justifica inferir comportamiento más allá de datos observados.',
      tasks: [
        exercise('Interpolar temperatura', 'Interpola en x=1 usando puntos x `[0, 2]`, y `[10, 20]`.', 'Usa `np.interp`.', 'import numpy as np\n# Evalúa el punto intermedio\n', 'import numpy as np\nprint(float(np.interp(1, [0, 2], [10, 20])))', '15.0'),
        exercise('Consultar una malla', 'Evalúa los puntos 1, 2 y 3 sobre x `[0, 2, 4]`, y `[0, 20, 40]`.', 'Pasa una lista de consultas a `np.interp`.', 'import numpy as np\n# Interpola la malla\n', 'import numpy as np\nprint(np.interp([1, 2, 3], [0, 2, 4], [0, 20, 40]).tolist())', '[10.0, 20.0, 30.0]'),
        exercise('Función interpoladora reutilizable', 'Crea una interpolación lineal de `[0, 2]` a `[0, 8]` y evalúa x=1.', 'Construye una función con `interp1d`.', 'import numpy as np\nfrom scipy.interpolate import interp1d\n# Crea y evalúa la función\n', 'import numpy as np\nfrom scipy.interpolate import interp1d\nf = interp1d([0, 2], [0, 8])\nprint(float(f(1)))', '4.0'),
        exercise('Controlar un extremo', 'Con `np.interp`, evalúa x=3 para los puntos `[0, 2]`, `[5, 9]` e imprime el valor.', 'Por defecto, np.interp mantiene el valor final fuera del rango.', 'import numpy as np\n# Evalúa fuera del dominio\n', 'import numpy as np\nprint(float(np.interp(3, [0, 2], [5, 9])))', '9.0'),
      ],
    },
    {
      title: 'Ajuste polinomial y mínimos cuadrados no lineales', xp: 80,
      context: 'Un ensayo de calibración relaciona concentración y respuesta; un modelo ajustado resume la tendencia medida.',
      theory: '`np.polyfit(x, y, grado)` estima coeficientes por mínimos cuadrados y `np.polyval` evalúa el polinomio. Para modelos no lineales, `scipy.optimize.curve_fit` ajusta parámetros de una función a observaciones. Revisa residuos y rango del dominio; un ajuste perfecto en pocos puntos no demuestra que el modelo generalice. Usa semillas fijas si los datos incluyen ruido simulado.',
      comparison: 'Un polinomio se adapta a su grado especificado; `curve_fit` permite una forma funcional elegida por ti. Aumentar parámetros puede mejorar el ajuste aparente y empeorar la estabilidad fuera de muestra.',
      tasks: [
        exercise('Ajuste lineal', 'Ajusta una recta a `(0,1)`, `(1,3)`, `(2,5)` y muestra la pendiente.', 'El modelo es `y = 2x + 1`.', 'import numpy as np\n# Ajusta la recta\n', 'import numpy as np\nc = np.polyfit([0, 1, 2], [1, 3, 5], 1)\nprint(round(float(c[0]), 2))', '2.0'),
        exercise('Evaluar polinomio', 'Evalúa `2x + 1` en x=3 usando `polyval`.', 'Los coeficientes van de mayor a menor grado.', 'import numpy as np\n# Evalúa el polinomio\n', 'import numpy as np\nprint(float(np.polyval([2, 1], 3)))', '7.0'),
        exercise('Curva lineal con SciPy', 'Ajusta el modelo `a*x+b` a `[1,3,5]` y `[3,7,11]`; muestra los parámetros redondeados.', 'Usa `curve_fit` y una función lambda lineal.', 'import numpy as np\nfrom scipy.optimize import curve_fit\n# Ajusta los parámetros\n', 'import numpy as np\nfrom scipy.optimize import curve_fit\nf = lambda x, a, b: a * x + b\np, _ = curve_fit(f, [1, 3, 5], [3, 7, 11])\nprint([round(float(v), 2) for v in p])', '[2.0, 1.0]'),
        exercise('Revisar residuos', 'Ajusta `y=2x+1` y muestra el mayor residuo absoluto redondeado a cuatro decimales.', 'Compara `np.polyval` con las observaciones.', 'import numpy as np\nx = np.array([0, 1, 2])\ny = np.array([1, 3, 5])\n# Calcula el residuo máximo\n', 'import numpy as np\nx = np.array([0, 1, 2])\ny = np.array([1, 3, 5])\nc = np.polyfit(x, y, 1)\nprint(round(float(np.max(np.abs(y - np.polyval(c, x)))), 4))', '0.0'),
      ],
    },
    {
      title: 'Búsqueda de raíces y minimización', xp: 85,
      context: 'Encontrar el cruce por cero de una curva o el mínimo de error ayuda a escoger parámetros operativos.',
      theory: '`root_scalar` busca una raíz dentro de un intervalo con un método como bisección o Brent; para métodos con garantía de encierro, el intervalo debe contener un cambio de signo. `minimize_scalar` encuentra un mínimo unidimensional y `minimize` trata vectores de parámetros. La tolerancia numérica controla precisión y coste. Comprueba `success` y evalúa la solución en la función original.',
      comparison: 'Una raíz resuelve `f(x)=0`; minimizar busca valores bajos de `f(x)` y no necesariamente cero. La función puede tener varios extremos, así que el resultado depende del intervalo o punto inicial.',
      tasks: [
        exercise('Raíz por bisección', 'Encuentra la raíz de `x-3` dentro de `[0, 5]` y muéstrala.', 'Usa `root_scalar` con un bracket que cambie de signo.', 'from scipy.optimize import root_scalar\n# Busca la raíz\n', 'from scipy.optimize import root_scalar\nr = root_scalar(lambda x: x - 3, bracket=[0, 5])\nprint(round(float(r.root), 4))', '3.0'),
        exercise('Minimizar una parábola', 'Minimiza `(x-2)**2` y muestra la solución redondeada a dos decimales.', 'Usa `minimize_scalar`.', 'from scipy.optimize import minimize_scalar\n# Encuentra el mínimo\n', 'from scipy.optimize import minimize_scalar\nr = minimize_scalar(lambda x: (x - 2) ** 2)\nprint(round(float(r.x), 2))', '2.0'),
        exercise('Verificar el valor mínimo', 'Con la solución de la parábola `(x+1)**2`, muestra el valor mínimo redondeado.', 'Evalúa la función en `r.x`.', 'from scipy.optimize import minimize_scalar\n# Optimiza y evalúa\n', 'from scipy.optimize import minimize_scalar\nf = lambda x: (x + 1) ** 2\nr = minimize_scalar(f)\nprint(round(float(f(r.x)), 6))', '0.0'),
        exercise('Resolver con `minimize`', 'Minimiza `(x[0]-3)**2` con un vector inicial `[0]`; muestra la coordenada redondeada.', 'Usa `scipy.optimize.minimize`.', 'from scipy.optimize import minimize\n# Optimiza el parámetro\n', 'from scipy.optimize import minimize\nr = minimize(lambda x: (x[0] - 3) ** 2, [0.0])\nprint(round(float(r.x[0]), 3))', '3.0'),
      ],
    },
    {
      title: 'Integración numérica y ecuaciones diferenciales', xp: 90,
      context: 'Una curva de velocidad permite estimar distancia acumulada, mientras una EDO modela el cambio continuo de un proceso.',
      theory: '`scipy.integrate.quad` integra una función escalar en un intervalo y retorna estimación más error absoluto. Para datos discretos, `np.trapezoid` aplica la regla trapezoidal. `solve_ivp` integra un sistema de ecuaciones diferenciales con condiciones iniciales y tiempos de evaluación. Elige tolerancias adecuadas, revisa `success` y no interpretes precisión numérica como precisión experimental.',
      comparison: '`quad` evalúa una función analítica; la regla trapezoidal resume muestras ya observadas. `solve_ivp` produce una trayectoria aproximada, que depende del método, tolerancia y densidad de salida.',
      tasks: [
        exercise('Integral de una constante', 'Integra `f(x)=2` entre 0 y 3 y muestra el resultado.', 'Usa `quad` y toma el primer elemento retornado.', 'from scipy.integrate import quad\n# Integra la función\n', 'from scipy.integrate import quad\nresultado, error = quad(lambda x: 2, 0, 3)\nprint(round(float(resultado), 2))', '6.0'),
        exercise('Área por trapecios', 'Integra por trapecios y `[0,1,2]` con alturas `[0,2,0]`.', 'Usa `np.trapezoid(y, x)`.', 'import numpy as np\n# Calcula el área aproximada\n', 'import numpy as np\nprint(float(np.trapezoid([0, 2, 0], x=[0, 1, 2])))', '2.0'),
        exercise('Resolver decaimiento', 'Resuelve `y\'=-y`, `y(0)=1` hasta t=1 y muestra el último valor redondeado a dos decimales.', 'Usa `solve_ivp` con `t_eval=[0, 1]`.', 'from scipy.integrate import solve_ivp\n# Integra la ecuación diferencial\n', 'from scipy.integrate import solve_ivp\nr = solve_ivp(lambda t, y: -y, (0, 1), [1.0], t_eval=[0, 1])\nprint(round(float(r.y[0, -1]), 2))', '0.37'),
        exercise('Comprobar convergencia', 'Integra `x**2` entre 0 y 1 con `quad` y muestra el resultado a tres decimales.', 'La integral exacta es un tercio.', 'from scipy.integrate import quad\n# Calcula la integral\n', 'from scipy.integrate import quad\nr, error = quad(lambda x: x ** 2, 0, 1)\nprint(round(float(r), 3))', '0.333'),
      ],
    },
  ],
  theoryQuestions: [
    question(6, 1, '¿Qué supone `np.interp` en los tramos?', ['Interpolación lineal', 'Ajuste polinomial de grado 10', 'Distribución normal', 'Una EDO'], 0, '`np.interp` conecta de forma lineal los puntos conocidos.'),
    question(6, 2, '¿Qué minimiza `curve_fit`?', ['La suma de residuos cuadrados del modelo', 'El número de columnas', 'La cantidad de bins', 'El tamaño de la figura'], 0, 'curve_fit estima parámetros mediante mínimos cuadrados no lineales.'),
    question(6, 3, '¿Qué debe ocurrir con signos en el intervalo para bisección?', ['La función debe cambiar de signo', 'Debe ser siempre cero', 'El intervalo debe ser negativo', 'No se requieren límites'], 0, 'Los métodos de encierro necesitan un cambio de signo en los extremos.'),
    question(6, 4, '¿Qué devuelve `quad` junto con la integral estimada?', ['Una estimación del error absoluto', 'Una matriz inversa', 'Un gráfico', 'Un intervalo de confianza exacto'], 0, '`quad` entrega tanto valor estimado como error estimado.'),
    question(6, 5, '¿Qué resuelve `solve_ivp`?', ['Una ecuación diferencial de valor inicial', 'Una tabla pivote', 'Un sistema lineal estático', 'Un archivo CSV'], 0, '`solve_ivp` integra problemas de valor inicial para EDOs.'),
    question(6, 6, '¿Por qué revisar `success` de un optimizador?', ['La convergencia no está garantizada en todo problema', 'Siempre es falso', 'Cambia los datos', 'Evita usar semillas'], 0, 'La bandera permite saber si el algoritmo alcanzó su condición de término.'),
  ],
  practicalTasks: [
    practical(6, 1, 'Ajustar una calibración', 'Ajusta una recta a puntos `[0,1,2]` y `[2,5,8]`, evalúa x=3 y muestra la predicción redondeada.', 'Ajusta con `polyfit` y predice con `polyval`.', 'import numpy as np\n# Ajusta la señal y extrapola la consulta\n', 'import numpy as np\nc = np.polyfit([0, 1, 2], [2, 5, 8], 1)\nprint(round(float(np.polyval(c, 3)), 2))', '11.0'),
    practical(6, 2, 'Área bajo una respuesta', 'Calcula la integral de `2*x` desde 0 hasta 2 con `quad` y reporta el valor a dos decimales.', 'La integral exacta es 4.', 'from scipy.integrate import quad\n# Integra la respuesta\n', 'from scipy.integrate import quad\narea, error = quad(lambda x: 2 * x, 0, 2)\nprint(round(float(area), 2))', '4.0'),
  ],
});
