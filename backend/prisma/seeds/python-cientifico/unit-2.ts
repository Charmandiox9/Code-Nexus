import { exercise, makeUnit, question, practical } from './builder';

export const unit2 = makeUnit(2, {
  slug: 'algebra-lineal-numerica', title: 'Álgebra lineal numérica',
  description: 'Mide magnitudes vectoriales, transforma matrices y resuelve sistemas lineales con herramientas numéricas estables.',
  examXp: 110,
  lessons: [
    {
      title: 'Vectores, normas, producto punto y similitud coseno', xp: 55,
      context: 'Comparar señales de sensores requiere medir su magnitud y distinguir tamaño de alineación direccional.',
      theory: 'Un vector de NumPy es una secuencia numérica con forma `(n,)`. La norma euclídea (`np.linalg.norm`) resume su magnitud; el producto punto combina componentes correspondientes. La similitud coseno divide el producto punto por el producto de las normas y mide dirección, no escala. Si algún vector tiene norma cero, la división no está definida y debe tratarse explícitamente.',
      comparison: 'La norma mide tamaño, el producto punto depende de ambos tamaños y del ángulo, y la similitud coseno normaliza el efecto de magnitud. No compares vectores de formas diferentes.',
      tasks: [
        exercise('Norma del vector', 'Calcula la norma euclídea de `[3, 4]` y muéstrala como `float`.', 'Usa `np.linalg.norm`.', 'import numpy as np\nv = np.array([3, 4])\n# Muestra la norma\n', 'import numpy as np\nv = np.array([3, 4])\nprint(float(np.linalg.norm(v)))', '5.0'),
        exercise('Producto punto', 'Calcula el producto punto de `[1, 2, 3]` y `[4, 0, -1]`.', 'Usa `np.dot` o el operador `@`.', 'import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 0, -1])\n# Calcula el producto\n', 'import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 0, -1])\nprint(int(a @ b))', '1'),
        exercise('Coseno entre vectores', 'Calcula el coseno entre `[1, 0]` y `[1, 1]`, redondeado a tres decimales.', 'Divide el producto punto entre ambas normas.', 'import numpy as np\na = np.array([1.0, 0.0])\nb = np.array([1.0, 1.0])\n# Normaliza el producto punto\n', 'import numpy as np\na = np.array([1.0, 0.0])\nb = np.array([1.0, 1.0])\ncoseno = (a @ b) / (np.linalg.norm(a) * np.linalg.norm(b))\nprint(round(float(coseno), 3))', '0.707'),
        exercise('Distancia entre mediciones', 'Calcula la distancia euclídea entre `[2, 3]` y `[5, 7]`.', 'Calcula la norma de la diferencia.', 'import numpy as np\na = np.array([2, 3])\nb = np.array([5, 7])\n# Mide la distancia\n', 'import numpy as np\na = np.array([2, 3])\nb = np.array([5, 7])\nprint(float(np.linalg.norm(a - b)))', '5.0'),
      ],
    },
    {
      title: 'Matrices, transpuesta, determinante e inversa', xp: 60,
      context: 'Una matriz de calibración transforma varias observaciones y permite detectar si un sistema tiene solución única.',
      theory: 'Una matriz 2D codifica transformaciones lineales. `.T` intercambia filas por columnas y `@` realiza multiplicación matricial; `*` en cambio multiplica elemento a elemento. El determinante ayuda a detectar singularidad, pero para resolver ecuaciones conviene `np.linalg.solve` en lugar de formar una inversa explícita. La inversa es útil para estudiar una transformación cuando existe, pero suele ser menos estable y más costosa.',
      comparison: 'Para `A @ x = b`, usa `solve(A, b)`; evita `inv(A) @ b`. Comprueba las dimensiones y el rango antes de interpretar el resultado.',
      tasks: [
        exercise('Transponer matriz', 'Muestra la transpuesta de `[[1, 2, 3], [4, 5, 6]]` como listas.', 'Consulta `.T`.', 'import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6]])\n# Transpone la matriz\n', 'import numpy as np\na = np.array([[1, 2, 3], [4, 5, 6]])\nprint(a.T.tolist())', '[[1, 4], [2, 5], [3, 6]]'),
        exercise('Producto matricial', 'Multiplica `[[1, 2], [3, 4]]` por `[2, 1]` y muestra la lista resultante.', 'El operador `@` aplica el producto de matriz por vector.', 'import numpy as np\nA = np.array([[1, 2], [3, 4]])\nx = np.array([2, 1])\n# Calcula A por x\n', 'import numpy as np\nA = np.array([[1, 2], [3, 4]])\nx = np.array([2, 1])\nprint((A @ x).tolist())', '[4, 10]'),
        exercise('Determinante de calibración', 'Calcula el determinante de `[[2, 1], [1, 2]]` redondeado a un decimal.', 'Usa `np.linalg.det` y `round`.', 'import numpy as np\nA = np.array([[2, 1], [1, 2]])\n# Calcula el determinante\n', 'import numpy as np\nA = np.array([[2, 1], [1, 2]])\nprint(round(float(np.linalg.det(A)), 1))', '3.0'),
        exercise('Rango de una matriz', 'Calcula el rango de `[[1, 2], [2, 4]]`.', 'Las filas son linealmente dependientes.', 'import numpy as np\nA = np.array([[1, 2], [2, 4]])\n# Calcula el rango\n', 'import numpy as np\nA = np.array([[1, 2], [2, 4]])\nprint(int(np.linalg.matrix_rank(A)))', '1'),
      ],
    },
    {
      title: 'Sistemas lineales, autovalores y SVD', xp: 65,
      context: 'Un conjunto de ecuaciones representa el balance entre variables medidas; resolverlo permite recuperar coeficientes desconocidos.',
      theory: '`np.linalg.solve(A, b)` encuentra el vector `x` que satisface `A @ x = b` cuando el sistema es cuadrado y tiene solución única. Los autovalores describen escalas asociadas a direcciones propias; `eig` puede devolver valores complejos. La descomposición en valores singulares (`svd`) separa rotación, escala y proyección, y es útil para aproximar matrices de rango menor.',
      comparison: 'No uses `inv(A) @ b` para resolver un sistema: `solve` evita trabajo innecesario y suele ser numéricamente más estable. El rango revela dependencia, mientras que los autovalores solo se definen para matrices cuadradas.',
      tasks: [
        exercise('Resolver balances', 'Resuelve `2x + y = 5` y `x + 3y = 6`, muestra ambos valores redondeados a dos decimales.', 'Representa las ecuaciones como `A` y `b` y usa `solve`.', 'import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([5, 6])\n# Resuelve el sistema\n', 'import numpy as np\nA = np.array([[2, 1], [1, 3]])\nb = np.array([5, 6])\nx, y = np.linalg.solve(A, b)\nprint(round(float(x), 2), round(float(y), 2))', '1.8 1.4'),
        exercise('Autovalores de una matriz diagonal', 'Obtén y ordena los autovalores de `diag(2, 5)`.', 'Usa `eigvals` y ordena después de convertir a `float`.', 'import numpy as np\nA = np.diag([2.0, 5.0])\n# Muestra autovalores ordenados\n', 'import numpy as np\nA = np.diag([2.0, 5.0])\nprint(sorted(float(v) for v in np.linalg.eigvals(A)))', '[2.0, 5.0]'),
        exercise('Rango mediante SVD', 'Calcula el rango de `[[1, 2], [2, 4]]` a partir de `matrix_rank`.', 'El segundo renglón es el doble del primero.', 'import numpy as np\nA = np.array([[1, 2], [2, 4]])\n# Calcula su rango numérico\n', 'import numpy as np\nA = np.array([[1, 2], [2, 4]])\nprint(int(np.linalg.matrix_rank(A)))', '1'),
        exercise('Verificar una solución', 'Resuelve `x + y = 4`, `2x - y = 2` y muestra `A @ solucion`.', 'Después de `solve`, aplica la matriz al vector hallado.', 'import numpy as np\nA = np.array([[1, 1], [2, -1]])\nb = np.array([4, 2])\n# Resuelve y verifica\n', 'import numpy as np\nA = np.array([[1, 1], [2, -1]])\nb = np.array([4, 2])\nsolucion = np.linalg.solve(A, b)\nprint((A @ solucion).tolist())', '[4.0, 2.0]'),
      ],
    },
  ],
  theoryQuestions: [
    question(2, 1, '¿Qué mide `np.linalg.norm(v)` por defecto en un vector real?', ['Norma euclídea', 'Determinante', 'Rango', 'Producto punto consigo mismo sin raíz'], 0, 'Por defecto calcula la norma 2, la longitud euclídea.'),
    question(2, 2, '¿Qué operación expresa `A @ x`?', ['Multiplicación elemento a elemento', 'Producto matricial', 'Transposición', 'Inversa'], 1, 'El operador arroba realiza multiplicación matricial.'),
    question(2, 3, '¿Qué función se recomienda para resolver `A @ x = b`?', ['`np.linalg.solve(A, b)`', '`np.linalg.inv(A) @ b` siempre', '`np.linalg.det(A, b)`', '`np.dot(A, b, inverse=True)`'], 0, '`solve` evita construir explícitamente una inversa.'),
    question(2, 4, '¿Qué indica un determinante cero en una matriz cuadrada?', ['Que es singular', 'Que es identidad', 'Que todas sus entradas son cero', 'Que la matriz no tiene filas'], 0, 'Determinante cero significa que la matriz no es invertible.'),
    question(2, 5, '¿Qué descompone la SVD?', ['Una matriz como producto de factores ortogonales y valores singulares', 'Una serie temporal en fechas', 'Un vector en cadenas', 'Una tabla en columnas pandas'], 0, 'La SVD separa las direcciones y escalas principales de una matriz.'),
  ],
  practicalTasks: [
    practical(2, 1, 'Calibrar un sistema', 'Resuelve `2x + y = 7` y `x + 2y = 5`; imprime `x` e `y` redondeados a dos decimales.', 'Usa `np.linalg.solve`.', 'import numpy as np\nA = np.array([[2, 1], [1, 2]])\nb = np.array([7, 5])\n# Resuelve el sistema\n', 'import numpy as np\nA = np.array([[2, 1], [1, 2]])\nb = np.array([7, 5])\nx, y = np.linalg.solve(A, b)\nprint(round(float(x), 2), round(float(y), 2))', '3.0 1.0'),
    practical(2, 2, 'Comparar perfiles de medición', 'Calcula la similitud coseno entre `[1, 2, 2]` y `[2, 1, 2]`, redondeada a tres decimales.', 'Normaliza el producto punto con el producto de las normas.', 'import numpy as np\na = np.array([1.0, 2.0, 2.0])\nb = np.array([2.0, 1.0, 2.0])\n# Calcula la similitud\n', 'import numpy as np\na = np.array([1.0, 2.0, 2.0])\nb = np.array([2.0, 1.0, 2.0])\ns = float(a @ b) / float(np.linalg.norm(a) * np.linalg.norm(b))\nprint(round(s, 3))', '0.889'),
  ],
});
