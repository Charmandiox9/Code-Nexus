import { exercise, makeUnit, question, practical } from './builder';

export const unit5 = makeUnit(5, {
  slug: 'probabilidad-y-estadistica', title: 'Probabilidad, simulación y estadística',
  description: 'Simula experimentos repetibles y describe distribuciones, asociaciones e incertidumbre con SciPy.',
  examXp: 130,
  lessons: [
    {
      title: 'Generadores reproducibles y Monte Carlo', xp: 70,
      context: 'Una simulación de calibración debe producir el mismo resultado al repetirse para que el equipo pueda revisar el análisis.',
      theory: '`np.random.default_rng(semilla)` crea un generador local reproducible. Conserva el objeto y solicita muestras mediante sus métodos, sin reiniciar el estado en cada paso. En Monte Carlo, la proporción de eventos estimada se acerca a su probabilidad cuando crece el número de simulaciones, aunque siempre tiene error muestral. Fija la semilla para ejercicios y pruebas; en producción, documenta cómo se genera.',
      comparison: 'La API antigua `np.random.seed` modifica estado global; `default_rng` encapsula el estado en un objeto local. No compares secuencias de diferentes versiones de NumPy como contrato eterno: verifica propiedades o redondea métricas.',
      tasks: [
        exercise('Muestras reproducibles', 'Crea un generador con semilla 42, extrae tres enteros entre 0 y 9 y muestra la lista.', 'Usa `rng.integers(0, 10, size=3)`.', 'import numpy as np\nrng = np.random.default_rng(42)\n# Genera tres muestras\n', 'import numpy as np\nrng = np.random.default_rng(42)\nprint(rng.integers(0, 10, size=3).tolist())', '[0, 7, 6]'),
        exercise('Proporción de caras', 'Simula diez lanzamientos binarios con semilla 7 y muestra la proporción de unos redondeada a dos decimales.', 'Usa `rng.integers(0, 2, size=10).mean()`.', 'import numpy as np\nrng = np.random.default_rng(7)\n# Simula los lanzamientos\n', 'import numpy as np\nrng = np.random.default_rng(7)\nprint(round(float(rng.integers(0, 2, size=10).mean()), 2))', '0.7'),
        exercise('Estimar un área', 'Genera dos puntos uniformes por prueba en un cuadrado unitario, estima la probabilidad de caer bajo `y=x` con 1000 pruebas y redondea a dos decimales.', 'Usa una máscara booleana y una semilla fija.', 'import numpy as np\nrng = np.random.default_rng(123)\nx = rng.random(1000)\ny = rng.random(1000)\n# Estima la proporción bajo la diagonal\n', 'import numpy as np\nrng = np.random.default_rng(123)\nx = rng.random(1000)\ny = rng.random(1000)\nprint(round(float((y < x).mean()), 2))', '0.52'),
        exercise('Muestreo normal acotado', 'Extrae 1000 valores normales con semilla 5 y muestra la media redondeada a dos decimales.', 'Crea el generador una vez con `default_rng(5)`.', 'import numpy as np\nrng = np.random.default_rng(5)\n# Simula la muestra\n', 'import numpy as np\nrng = np.random.default_rng(5)\nx = rng.normal(size=1000)\nprint(round(float(x.mean()), 2))', '0.0'),
      ],
    },
    {
      title: 'Distribuciones con `scipy.stats`', xp: 75,
      context: 'Un ensayo binomial modela éxitos discretos y una normal aproxima errores de medición continuos.',
      theory: '`scipy.stats` ofrece distribuciones con funciones de masa o densidad (`pmf`/`pdf`), acumulada (`cdf`) y cuantiles (`ppf`). En una normal estándar, `cdf(0)=0.5`. En una binomial, `pmf(k, n, p)` calcula la probabilidad de exactamente `k` éxitos. Comprueba los parámetros y distingue probabilidad de densidad: un valor de PDF no es probabilidad puntual.',
      comparison: 'Usa `binom` para conteos enteros y `norm` para variables continuas. `cdf(x)` acumula desde la cola inferior y `ppf(q)` invierte esa acumulación.',
      tasks: [
        exercise('Probabilidad normal acumulada', 'Muestra `norm.cdf(0)` redondeada a dos decimales.', 'Importa `norm` desde `scipy.stats`.', 'from scipy.stats import norm\n# Evalúa la acumulada en cero\n', 'from scipy.stats import norm\nprint(round(float(norm.cdf(0)), 2))', '0.5'),
        exercise('Probabilidad binomial', 'Calcula la probabilidad de dos éxitos en tres ensayos con p=0.5, redondeada a tres decimales.', 'Usa `binom.pmf(2, 3, 0.5)`.', 'from scipy.stats import binom\n# Evalúa la masa binomial\n', 'from scipy.stats import binom\nprint(round(float(binom.pmf(2, 3, 0.5)), 3))', '0.375'),
        exercise('Cuantil de la normal estándar', 'Encuentra el percentil 50 de `norm` y muestra el resultado redondeado a un decimal.', 'Usa `norm.ppf(0.5)`.', 'from scipy.stats import norm\n# Calcula el cuantil\n', 'from scipy.stats import norm\nprint(round(float(norm.ppf(0.5)), 1))', '0.0'),
        exercise('Probabilidad de Poisson', 'Calcula la probabilidad de cero eventos para una Poisson con media 2, redondeada a cuatro decimales.', 'Usa `poisson.pmf(0, 2)`.', 'from scipy.stats import poisson\n# Evalúa el caso cero\n', 'from scipy.stats import poisson\nprint(round(float(poisson.pmf(0, 2)), 4))', '0.1353'),
      ],
    },
    {
      title: 'Correlación, intervalos y contrastes', xp: 80,
      context: 'Dos instrumentos pueden moverse juntos sin que uno cause al otro; los contrastes cuantifican evidencia bajo supuestos explícitos.',
      theory: '`pearsonr` mide asociación lineal y devuelve coeficiente y valor p; `spearmanr` mide asociación monotónica por rangos. Un intervalo de confianza describe incertidumbre de un estimador bajo un procedimiento, no garantiza que el parámetro esté dentro para una muestra dada. `ttest_ind` compara medias de grupos independientes; `chi2_contingency` evalúa asociación entre variables categóricas. Revisa independencia, distribución y tamaño muestral antes de interpretar valores p.',
      comparison: 'La correlación no demuestra causalidad. Pearson es sensible a valores extremos y relaciones no lineales; Spearman usa rangos, pero tampoco elimina confusión ni dependencia entre observaciones.',
      tasks: [
        exercise('Correlación de Pearson', 'Calcula la correlación Pearson entre `[1, 2, 3]` y `[2, 4, 6]`, redondeada a dos decimales.', 'Toma el primer valor de `pearsonr`.', 'from scipy.stats import pearsonr\nx = [1, 2, 3]\ny = [2, 4, 6]\n# Calcula la correlación\n', 'from scipy.stats import pearsonr\nx = [1, 2, 3]\ny = [2, 4, 6]\nprint(round(float(pearsonr(x, y).statistic), 2))', '1.0'),
        exercise('Correlación por rangos', 'Calcula Spearman para `[1, 2, 3]` y `[10, 20, 30]` y muestra el coeficiente.', 'Lee `.statistic`.', 'from scipy.stats import spearmanr\n# Evalúa la asociación monotónica\n', 'from scipy.stats import spearmanr\nprint(round(float(spearmanr([1, 2, 3], [10, 20, 30]).statistic), 2))', '1.0'),
        exercise('Contrastar dos grupos', 'Aplica una prueba t independiente a `[1, 2, 3]` y `[4, 5, 6]`; muestra si el valor p es menor que 0.05.', 'Usa `ttest_ind` y compara `pvalue`.', 'from scipy.stats import ttest_ind\n# Compara los grupos\n', 'from scipy.stats import ttest_ind\nr = ttest_ind([1, 2, 3], [4, 5, 6])\nprint(bool(r.pvalue < 0.05))', 'True'),
        exercise('Contraste categórico', 'Ejecuta chi cuadrado sobre `[[10, 0], [0, 10]]` y muestra si el valor p es menor que 0.05.', 'Usa `chi2_contingency`.', 'from scipy.stats import chi2_contingency\ntabla = [[10, 0], [0, 10]]\n# Evalúa asociación\n', 'from scipy.stats import chi2_contingency\ntabla = [[10, 0], [0, 10]]\nr = chi2_contingency(tabla)\nprint(bool(r.pvalue < 0.05))', 'True'),
      ],
    },
  ],
  theoryQuestions: [
    question(5, 1, '¿Qué componente crea `np.random.default_rng(42)`?', ['Un generador local con semilla fija', 'Un estado global de Python', 'Un DataFrame', 'Una figura'], 0, 'El generador local mantiene su propio estado reproducible.'),
    question(5, 2, '¿Qué calcula `binom.pmf(k, n, p)`?', ['Probabilidad de exactamente k éxitos', 'Probabilidad acumulada hasta k', 'Un cuantil', 'La media observada'], 0, '`pmf` calcula la masa de probabilidad en un conteo discreto.'),
    question(5, 3, '¿Qué devuelve `cdf(x)`?', ['Probabilidad acumulada hasta x', 'El máximo', 'La desviación estándar', 'La semilla'], 0, 'La función acumulada integra o suma la distribución hasta el punto indicado.'),
    question(5, 4, '¿Qué significa que Pearson sea cercano a 1?', ['Asociación lineal positiva fuerte en los datos', 'Causalidad probada', 'Independencia', 'Igualdad de varianzas'], 0, 'El coeficiente describe asociación lineal, no causalidad.'),
    question(5, 5, '¿Qué compara una prueba t independiente?', ['Medias de dos grupos independientes', 'Dos etiquetas de una tabla', 'Dos imágenes', 'Dos índices de pandas'], 0, 'La prueba t independiente contrasta medias de dos grupos.'),
  ],
  practicalTasks: [
    practical(5, 1, 'Simulación de control', 'Con semilla 42, simula 5000 lanzamientos Bernoulli con probabilidad 0.3 e imprime la frecuencia de éxitos redondeada a dos decimales.', 'Usa `rng.binomial(1, 0.3, size=5000)`.', 'import numpy as np\nrng = np.random.default_rng(42)\n# Estima la frecuencia\n', 'import numpy as np\nrng = np.random.default_rng(42)\nx = rng.binomial(1, 0.3, size=5000)\nprint(round(float(x.mean()), 2))', '0.29'),
    practical(5, 2, 'Informe de evidencia', 'Calcula Spearman entre `[1,2,3,4]` y `[4,3,2,1]`; imprime coeficiente y si `pvalue < 0.05`.', 'La asociación de rangos es perfectamente negativa.', 'from scipy.stats import spearmanr\n# Contrasta las dos series\n', 'from scipy.stats import spearmanr\nr = spearmanr([1, 2, 3, 4], [4, 3, 2, 1])\nprint(round(float(r.statistic), 1), bool(r.pvalue < 0.05))', '-1.0 True'),
  ],
});
