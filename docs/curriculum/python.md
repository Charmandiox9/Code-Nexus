# Curso de Python — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Lenguaje** | Python (`slug: python`) |
| **Versión objetivo de currículo y sandbox** | Python 3.11 (compatible con la ficha `3.13.5` del catálogo actual; sintaxis moderna `match/case`, type hints nativos `list[int]`, `@dataclass`) |
| **Estructura total** | **7 unidades**, **27 lecciones**, **54 ejemplos ejecutables**, **108 ejercicios prácticos** (4 por lección) y **7 exámenes de unidad** (**41 preguntas teóricas** y **16 retos prácticos**; total acumulado: **3410 XP**) |
| **Idioma del contenido** | 100 % español (código, palabras clave, identificadores del lenguaje y salidas literales en sintaxis nativa) |
| **Modelo de ejecución** | Worker aislado con `TemporaryDirectory` efímero en `worker.py` (soporta lectura/escritura en ruta relativa dentro del `workspace`), sin red, sin `input()` interactivo y salida `stdout` 100 % determinista; `numpy` habilitado en fase de implementación mediante `backend/workers/python-sandbox/requirements.txt` y `OPENBLAS_NUM_THREADS=1` / `OMP_NUM_THREADS=1` |
| **Biblioteca estándar y paquetes del sandbox** | `collections`, `dataclasses`, `typing`, `contextlib`, `functools`, `itertools`, `json`, `re`, `io`, `math`, `enum`, `pathlib`, y `numpy` (para `U5-L05` y `EXAM-U5`) |
| **Propósito de las evaluaciones** | Validar dominio conceptual y práctico, otorgar **XP** y desbloquear la unidad siguiente |

### Visión pedagógica

El curso de **Python** en CodeNexus adopta un enfoque de **aprendizaje progresivo basado en modelos mentales claros y práctica deliberada**. En lugar de repetir la misma función con cuatro argumentos distintos, cada lección guía al estudiante desde la intuición visual (`ConceptVisualizer`) hacia ejemplos ejecutables independientes (`RunnableExample`) y culmina con **cuatro ejercicios progresivos distintos** dentro de `LessonWorkbench`:

1. **Nivel 1/4 — Calentamiento guiado**: fija la sintaxis fundamental con una micro-tarea directa y predecible.
2. **Nivel 2/4 — Aplicación directa**: traslada la idea a un escenario cotidiano diferente (facturación, registros, textos, horarios, inventario, matrices o archivos).
3. **Nivel 3/4 — Variación, caso límite o depuración**: entrena la lectura crítica corrigiendo un fallo típico o cubriendo casos borde (vacíos, ceros, negativos, mutabilidad, ejes o archivos ausentes).
4. **Nivel 4/4 — Mini-integrador accesible**: combina dos o más conceptos de la lección en una solución autocontenida y verificable.

La progresión cubre desde los primeros scripts con `print()` y tipos numéricos hasta estructuras avanzadas con `collections` y `numpy`, programación orientada a objetos idiomática con `@dataclass` y diseño de Python profesional con excepciones encadenadas, gestores de contexto, generadores, decoradores y manejo de archivos con `open()` y `pathlib.Path`.

---

## 2. Mapa de progresión, desbloqueo y migración

### Reglas de desbloqueo y XP

- **Unidad 1, Lección 1 (`U1-L01`)**: abierta desde el inicio para cualquier estudiante o visitante en modo invitado (ejecución libre sin persistencia hasta iniciar sesión).
- **Desbloqueo secuencial de lecciones**: una lección `U<N>-L<M>` se desbloquea cuando se aprueban los **4 ejercicios** de la lección inmediatamente anterior (`U<N>-L<M-1>`).
- **Desbloqueo de examen de unidad**: el examen `Examen de la Unidad <N>` se habilita al completar todas las lecciones de la Unidad `N` (por ejemplo, `U5-L05` habilita `Examen de la Unidad 5` y `U7-L04` habilita `Examen de la Unidad 7`).
- **Desbloqueo de unidad siguiente**: aprobar el examen de la Unidad `N` (combinando parte teórica y práctica) otorga el `xpReward` del examen y desbloquea `U<N+1>-L01`.
- **Preservación de progreso histórico**: ningún registro previo de progreso o UUID existente se elimina; las filas migradas mantienen su identidad mediante el mapa de reconciliación inferior.

### Tabla de reconciliación de unidades (`Concept`)

| Orden | `slug` nuevo | Título nuevo | `slug` previo en `python.ts` | Título previo en `python.ts` | Regla de migración |
| --- | --- | --- | --- | --- | --- |
| 1 | `primeros-pasos-python` | Fundamentos y datos básicos | `python-basics` | Fundamentos de Python | Reconciliar por `orderIndex = 1` o `previousSlug = 'python-basics'` manteniendo el `concept.id` existente |
| 2 | `control-de-flujo` | Decisiones y lógica de flujo | `conditional-logic` | Condiciones y decisiones | Reconciliar por `orderIndex = 2` o `previousSlug = 'conditional-logic'` |
| 3 | `bucles-e-iteracion` | Bucles, iteración y comprensiones | `iteration-protocols` | Bucles e iteración | Reconciliar por `orderIndex = 3` o `previousSlug = 'iteration-protocols'` |
| 4 | `funciones-y-alcance` | Funciones, alcance y composición | `subroutines` | Funciones | Reconciliar por `orderIndex = 4` o `previousSlug = 'subroutines'` |
| 5 | `estructuras-de-datos` | Estructuras de datos, collections y numpy | `data-structures` | Colecciones de datos | Reconciliar por `orderIndex = 5` o `previousSlug = 'data-structures'` |
| 6 | `poo-en-python` | Programación Orientada a Objetos idiomática | `oop-paradigms` | Clases y objetos | Reconciliar por `orderIndex = 6` o `previousSlug = 'oop-paradigms'` |
| 7 | `python-avanzado` | Python profesional: errores, contexto, generadores y archivos | `advanced-python` | Python avanzado y diseño | Reconciliar por `orderIndex = 7` o `previousSlug = 'advanced-python'` |

### Tabla de reconciliación de lecciones, ejercicios y exámenes

> **Nota sobre IDs históricos**: en `backend/prisma/seeds/python-practice.ts`, los ejercicios usaban el esquema `py-u<N>-l<M>-p1`..`p4`, las preguntas de examen `py-u<N>-concept-1`..`5` y las tareas prácticas de examen `py-u<N>-exam-practica-1`..`2`. En la nueva especificación se normalizan a `py-u<N>-l<M>-ex1`..`ex4`, `py-u<N>-q1`..`q8` y `py-u<N>-p1`..`p2`/`p3`. Durante la actualización del seeder se recomienda conservar una tabla de equivalencias por `lesson.id` / `previousTitles` para que quienes ya completaron una lección previa mantengan su progreso desbloqueado.

| Unidad | Código | Nuevo título de lección | `previousTitles` reconciliados (`python.ts`) |
| --- | --- | --- | --- |
| U1 | `U1-L01` | Tu primer script y `print()` | `Tu primer programa`, `Conectando a la Red` |
| U1 | `U1-L02` | Variables y tipos numéricos | `Guardar un valor en una variable`, `Asignación de Variables`, `Cambiar el valor de una variable`, `Tipado Dinámico`, `Hacer cálculos con números`, `Operaciones Matemáticas`, `Combinar operaciones en una expresión`, `Evaluación de Precedencia de Operadores` |
| U1 | `U1-L03` | Cadenas y f-strings | `Crear mensajes con texto y variables`, `Manipulación de Cadenas`, `Reparar un cálculo y un mensaje`, `Arregla el Script Roto` |
| U1 | `U1-L04` | Booleanos, `None` y conversiones seguras | `Valores verdadero y falso`, `Álgebra Booleana` |
| U2 | `U2-L01` | Condicionales `if`, `elif` y `else` | `Ejecutar un bloque con if`, `Rutas de Ramificación`, `Elegir una alternativa con else`, `Manejo de Rechazo`, `Comprobar otra condición con elif`, `Múltiples Contingencias` |
| U2 | `U2-L02` | Operadores lógicos y ternarios | `Combinar condiciones`, `Bomba Lógica Anidada`, `Practicar operadores booleanos`, `Cuestionario de Puertas Lógicas`, `Decidir con dos condiciones`, `Puerta de Autorización de Seguridad` |
| U2 | `U2-L03` | Coincidencia estructural con `match / case` | `[]` (lección nueva en Python 3.10+) |
| U3 | `U3-L01` | Bucle `for` y `range()` | `Repetir instrucciones con for`, `Estructuras de Repetición`, `Definir un rango de valores`, `Bucles For y Rangos`, `Contar las repeticiones de un rango`, `Análisis del Ciclo de Ejecución`, `Reemplazar un valor durante el recorrido`, `Secuencia de Desencriptación` |
| U3 | `U3-L02` | Bucle `while`, `break`, `continue` y `else` en bucles | `Repetir mientras se cumpla una condición`, `Bucles While`, `Salir de un bucle con break`, `Control de Bucle: Break`, `Saltar una iteración con continue`, `Control de Bucle: Continue` |
| U3 | `U3-L03` | `enumerate()`, `zip()`, `any()` y `all()` | `[]` (lección nueva) |
| U3 | `U3-L04` | Comprensiones de listas, conjuntos y diccionarios | `Crear una lista con una comprensión`, `Comprensión de Listas` |
| U4 | `U4-L01` | Definición de funciones, `return` y múltiples retornos | `Agrupar instrucciones en una función`, `Código Modular`, `Definir y llamar funciones`, `Definiendo Funciones`, `Recibir datos con parámetros`, `Parámetros y Argumentos`, `Devolver un resultado`, `Devolver Datos` |
| U4 | `U4-L02` | Parámetros por defecto, con nombre, `*args` y `**kwargs` | `Combinar parámetros y retorno`, `Módulo de Procesamiento de Datos` |
| U4 | `U4-L03` | Alcance LEGB, lambdas y closures | `Usar variables locales y globales`, `Alcance de Variables` |
| U4 | `U4-L04` | Recursividad y funciones de orden superior | `Filtrar y ordenar una colección`, `Ordenando la Evidencia` |
| U5 | `U5-L01` | Listas y tuplas en profundidad | `Leer elementos de una lista`, `Matrices de Memoria (Listas)`, `Añadir elementos a una lista`, `Operaciones con Listas` |
| U5 | `U5-L02` | Conjuntos (`set`) y operaciones algebraicas | `Comparar tuplas y conjuntos`, `Tuplas y Conjuntos` |
| U5 | `U5-L03` | Diccionarios en profundidad | `Guardar datos relacionados en un diccionario`, `Almacenes Clave-Valor (Diccionarios)`, `Leer un diccionario anidado`, `El Archivo de Configuración` |
| U5 | `U5-L04` | Biblioteca `collections` | `[]` (lección nueva) |
| U5 | `U5-L05` | Vectores 1D y matrices 2D con `numpy` | `[]` (lección nueva) |
| U6 | `U6-L01` | Clases, `__init__`, atributos de instancia vs clase y `@property` | `Representar un objeto con una clase`, `El Paradigma de Objetos`, `Inicializar atributos de una instancia`, `Clases e Instancias`, `Definir métodos de instancia`, `Métodos de Instancia`, `Diseñar una clase con estado y comportamiento`, `Construye el Núcleo de IA` |
| U6 | `U6-L02` | Herencia, `super()`, composición y polimorfismo por duck typing | `Reutilizar comportamiento con herencia`, `Herencia`, `Cambiar el comportamiento de un método`, `Polimorfismo` |
| U6 | `U6-L03` | Métodos dunder y `@dataclass` moderno | `[]` (lección nueva) |
| U7 | `U7-L01` | Manejo de excepciones (`try`/`except`/`else`/`finally`, `raise ... from`) | `Validar entradas y componer soluciones`, `Diseñar módulos importables` |
| U7 | `U7-L02` | Gestores de contexto (`with`) y `@contextmanager` | `Administrar recursos con context managers` |
| U7 | `U7-L03` | Generadores (`yield`) y decoradores (`@wraps`) | `Generadores y secuencias bajo demanda`, `Decoradores para comportamiento transversal` |
| U7 | `U7-L04` | Lectura y escritura de archivos con `open()`, `with open(...)` y `pathlib.Path` | `[]` (lección nueva) |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Fundamentos y datos básicos (`primeros-pasos-python`)

**Descripción de la unidad**: Da tus primeros pasos en Python imprimiendo salidas limpias, operando con números enteros y flotantes, manipulando cadenas con f-strings y realizando conversiones seguras entre tipos básicos.

#### Lección U1-L01: Tu primer script y `print()`

- **Código**: `U1-L01`
- **Título**: Tu primer script y `print()`
- **previousTitles**: `["Tu primer programa", "Conectando a la Red"]`
- **Duración estimada**: `15 min`
- **xpReward**: `20`
- **Prerequisito**: `Ninguno (abierta en modo invitado)`

**Objetivo pedagógico**: Comprender cómo Python ejecuta instrucciones de arriba hacia abajo, cómo producir salidas legibles con `print(..., sep=..., end=...)` y cómo documentar código siguiendo convenciones básicas de estilo PEP 8.

**Contexto práctico**: Todo servicio o herramienta de línea de comandos necesita emitir registros claros para quien lo opera. Formatear separadores, saltos de línea y comentarios legibles permite inspeccionar el estado de un programa sin ambigüedades desde el primer día.

**Teoría detallada**:
Python es un lenguaje interpretado que ejecuta cada sentencia en orden secuencial de arriba hacia abajo. La función integrada `print()` recibe uno o más valores separados por comas y los convierte en texto visible en la salida estándar (`stdout`).

Por defecto, `print(a, b)` inserta un espacio entre cada argumento (`sep=" "`) y coloca un salto de línea al final (`end="\n"`). Puedes personalizar ambos parámetros con nombre para construir reportes tabulares o líneas continuas sin concatenaciones manuales innecesarias.

Además, los comentarios comienzan con `#` y son ignorados por el intérprete: existen para explicar *por qué* se toma una decisión, no para repetir lo obvio. La guía de estilo oficial **PEP 8** recomienda nombres descriptivos en `snake_case`, líneas claras de hasta 79–88 caracteres y un espacio después de `#` en comentarios y después de cada coma.

**Comparación y errores comunes**:
- `print("A", "B")` añade automáticamente un espacio entre `"A"` y `"B"`; en cambio, `print("A" + "B")` pega ambas cadenas sin espacio (`AB`).
- Olvidar cerrar comillas o mezclar comilla simple inicial con doble final provoca `SyntaxError`.
- Escribir `Print(...)` con mayúscula inicial falla con `NameError`, porque Python distingue entre mayúsculas y minúsculas.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Lectura secuencial**: El intérprete lee la línea 1, ignora cualquier texto después de `#` y prepara los argumentos de `print()`.
2. **Paso 2 — Evaluación de argumentos**: Cada expresión dentro de `print(arg1, arg2)` se evalúa antes de imprimirse y se convierte a texto.
3. **Paso 3 — Unión con `sep`**: Python une los textos usando el valor de `sep` (espacio por defecto, o el carácter indicado como `" | "`).
4. **Paso 4 — Cierre con `end`**: Al finalizar la llamada, escribe el sufijo `end` (`"\n"` por defecto), dejando el cursor listo para la siguiente instrucción.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u1-l1-ejemplo-1` — Salida con separador personalizado (`sep`)**:
  Muestra cómo `sep` evita tener que unir manualmente palabras o códigos con `+`.
```python
# Registro de evento con separador legible
print("INFO", "auth", "inicio_sesion", sep=" | ")
print(2026, 12, 2, sep="-")
```
  **`expectedOutput`**:
```text
INFO | auth | inicio_sesion
2026-12-2
```

- **`py-u1-l1-ejemplo-2` — Continuar en la misma línea con `end`**:
  Demuestra cómo dos llamadas a `print()` pueden escribir en una única línea usando `end`.
```python
print("Estado:", end=" ")
print("operativo")
print("Carga:", 100, "%", sep="")
```
  **`expectedOutput`**:
```text
Estado: operativo
Carga:100%
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u1-l1-ex1` — Saludo inicial limpio**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Llamar a `print()` con una cadena literal respetando ortografía y saltos de línea.
   - **Enunciado**: Escribe dos instrucciones `print()` para mostrar exactamente `Bienvenido a Python` en la primera línea y `Listo para programar` en la segunda.
   - **Código inicial (`initialCode`)**:
```python
# Escribe aquí tus dos llamadas a print()
```
   - **Salida esperada (`expectedOutput`)**:
```text
Bienvenido a Python
Listo para programar
```
   - **Validación**: `mustContain: ["print("]`, `mustNotContain: ["input("]`; nota `hiddenValidation`: se verifica por comparación exacta de `stdout` y conteo de dos líneas.
   - **Pista (`hint`)**: Cada llamada a `print("...")` agrega automáticamente un salto de línea al final.

2. **`py-u1-l1-ex2` — Fecha y código con `sep`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar el argumento `sep` en `print()` para formatear múltiples valores sin concatenarlos.
   - **Enunciado**: Imprime los valores `"SRV"`, `"04"` y `"OK"` en una sola llamada a `print()` separados por `"-"`, y en la siguiente línea imprime `"Hora"`, `"09:30"` separados por `": "`.
   - **Código inicial (`initialCode`)**:
```python
# Completa usando el parámetro sep en ambas líneas
print("SRV", "04", "OK")
print("Hora", "09:30")
```
   - **Salida esperada (`expectedOutput`)**:
```text
SRV-04-OK
Hora: 09:30
```
   - **Validación**: `mustContain: ["sep="]`, `mustNotContain: ["\"SRV-04-OK\""]`.
   - **Pista (`hint`)**: Añade `, sep="-"` dentro del primer `print` y `, sep=": "` en el segundo.

3. **`py-u1-l1-ex3` — Corregir errores de sintaxis y mayúsculas**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar y corregir errores comunes (`Print` con mayúscula, comillas sin cerrar y comentario mal formado).
   - **Enunciado**: El siguiente script tiene tres errores sencillos que impiden su ejecución o cambian la salida esperada. Corrígelo para que imprima `Modulo activo` y luego `Paso 1 -> Paso 2`.
   - **Código inicial (`initialCode`)**:
```python
Inicio del reporte
Print("Modulo activo')
print("Paso 1", end=" -> ")
print("Paso 2")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Modulo activo
Paso 1 -> Paso 2
```
   - **Validación**: `mustContain: ["#", "print("]`, `mustNotContain: ["Print("]`.
   - **Pista (`hint`)**: Convierte la primera línea en comentario con `#`, escribe `print` en minúsculas y usa el mismo tipo de comilla al abrir y cerrar.

4. **`py-u1-l1-ex4` — Tarjeta de resumen en una línea y cierre**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `sep`, `end` y múltiples llamadas a `print()` siguiendo estilo PEP 8.
   - **Enunciado**: Usa tres llamadas a `print()` para construir exactamente la ficha de dos líneas mostrada en la salida esperada: la primera línea combina tres partes con `end=" | "` y la tercera imprime el total con `sep="="`.
   - **Código inicial (`initialCode`)**:
```python
# Construye la primera línea uniendo "Curso", "Python" y luego "Nivel=1"
```
   - **Salida esperada (`expectedOutput`)**:
```text
Curso | Python | Nivel=1
Fin del resumen
```
   - **Validación**: `mustContain: ["end=", "sep="]`, `mustNotContain: ["\"Curso | Python | Nivel=1\""]`.
   - **Pista (`hint`)**: Usa `print("Curso", "Python", sep=" | ", end=" | ")` seguido de `print("Nivel", 1, sep="=")` y una última línea `print("Fin del resumen")`.

---

#### Lección U1-L02: Variables y tipos numéricos

- **Código**: `U1-L02`
- **Título**: Variables y tipos numéricos
- **previousTitles**: `["Guardar un valor en una variable", "Asignación de Variables", "Cambiar el valor de una variable", "Tipado Dinámico", "Hacer cálculos con números", "Operaciones Matemáticas", "Combinar operaciones en una expresión", "Evaluación de Precedencia de Operadores"]`
- **Duración estimada**: `20 min`
- **xpReward**: `25`
- **Prerequisito**: `U1-L01`

**Objetivo pedagógico**: Comprender cómo las variables referencian objetos en Python, distinguir `int` y `float`, y aplicar correctamente la precedencia y los operadores aritméticos (`+`, `-`, `*`, `/`, `//`, `%`, `**`).

**Contexto práctico**: En aplicaciones financieras, cálculos de envío, conversiones de tiempo o métricas de rendimiento es indispensable distinguir cuándo usar división exacta (`/`), división entera (`//`) y residuo (`%`), evitando errores de redondeo o precedencia.

**Teoría detallada**:
En Python, una variable es un nombre que apunta a un valor en memoria mediante el operador de asignación `=`. No necesitas declarar el tipo previamente: el valor asignado determina si el dato es un entero (`int`, como `42` o `-7`) o un número decimal de coma flotante (`float`, como `3.5`). Como el tipado es dinámico, una misma variable puede reasignarse a otro valor e incluso a otro tipo, aunque por claridad conviene mantener un significado coherente.

Python ofrece siete operadores aritméticos esenciales: suma (`+`), resta (`-`), multiplicación (`*`), división exacta (`/` —siempre devuelve `float`, por ejemplo `8 / 2` es `4.0`), división entera (`//` —descarta hacia abajo al entero inferior), módulo o residuo (`%`) y potencia (`**`).

La precedencia sigue el orden matemático habitual: primero los paréntesis `()`, luego las potencias `**`, después `*`, `/`, `//`, `%` de izquierda a derecha, y finalmente `+` y `-`. También existen operadores compuestos como `+=`, `-=` y `*=`.

**Comparación y errores comunes**:
- `7 / 2` produce `3.5` (`float`), mientras que `7 // 2` produce `3` (`int`) y `7 % 2` produce `1`.
- En números negativos, `//` redondea hacia menos infinito: `-7 // 2` es `-4`, no `-3`.
- Escribir `x + 1 = total` es inválido (`SyntaxError`): el nombre de la variable que recibe el resultado siempre va a la izquierda de `=`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Asignación inicial**: `minutos = 135` crea el nombre `minutos` apuntando al objeto `int(135)`.
2. **Paso 2 — División entera**: `horas = minutos // 60` evalúa `135 // 60` y vincula `horas` a `2`.
3. **Paso 3 — Operador módulo**: `resto = minutos % 60` obtiene el sobrante `15`.
4. **Paso 4 — Reasignación compuesta**: `minutos += 10` calcula `135 + 10` y apunta `minutos` al nuevo entero `145` (los enteros son inmutables).

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u1-l2-ejemplo-1` — División exacta, entera y residuo en empaquetado**:
  Calcula cuántas cajas completas de 6 unidades se llenan con 29 artículos y cuántos sobran.
```python
articulos = 29
por_caja = 6
cajas = articulos // por_caja
sueltos = articulos % por_caja
promedio_exacto = articulos / por_caja

print("Cajas:", cajas)
print("Sueltos:", sueltos)
print("Exacto:", round(promedio_exacto, 2))
```
  **`expectedOutput`**:
```text
Cajas: 4
Sueltos: 5
Exacto: 4.83
```

- **`py-u1-l2-ejemplo-2` — Precedencia y actualización con operadores compuestos**:
  Muestra cómo los paréntesis cambian el resultado de una potencia combinada con multiplicación y suma.
```python
base = 3
sin_parentesis = 2 + base * 2 ** 2
con_parentesis = (2 + base) * 2 ** 2

acumulado = 10
acumulado *= 3
acumulado -= 4

print(sin_parentesis, con_parentesis, acumulado)
```
  **`expectedOutput`**:
```text
14 20 26
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u1-l2-ex1` — Área y perímetro de un panel**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Crear variables numéricas y aplicar multiplicación y suma con paréntesis.
   - **Enunciado**: Define `ancho = 12` y `alto = 5`. Calcula `area` y `perimetro` usando fórmulas aritméticas e imprímelos en dos líneas.
   - **Código inicial (`initialCode`)**:
```python
ancho = 12
alto = 5
# Calcula area y perimetro y muéstralos
```
   - **Salida esperada (`expectedOutput`)**:
```text
60
34
```
   - **Validación**: `mustContain: ["ancho", "alto", "*"]`, `mustNotContain: ["60", "34"]`.
   - **Pista (`hint`)**: El perímetro es `2 * (ancho + alto)`.

2. **`py-u1-l2-ex2` — Conversión de segundos con `//` y `%`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar división entera y residuo para descomponer una magnitud de tiempo.
   - **Enunciado**: Una pista de audio dura `total_segundos = 195`. Calcula `minutos` completos con `//` y los `segundos` restantes con `%`, e imprime ambos valores separados por `"m "` y `"s"` en formato `3m 15s`.
   - **Código inicial (`initialCode`)**:
```python
total_segundos = 195
minutos = 0
segundos = 0
print(f"{minutos}m {segundos}s")
```
   - **Salida esperada (`expectedOutput`)**:
```text
3m 15s
```
   - **Validación**: `mustContain: ["//", "%"]`, `mustNotContain: ["minutos = 3", "segundos = 15"]`.
   - **Pista (`hint`)**: Cada minuto tiene `60` segundos: divide entre `60` con `//` para los minutos y usa `% 60` para el sobrante.

3. **`py-u1-l2-ex3` — Depurar cálculo de descuento y precedencia**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un error de precedencia y división entera frente a división flotante.
   - **Enunciado**: El código pretende calcular el precio final tras aplicar un 20 % de descuento sobre `precio = 80` y luego dividir el pago en 2 cuotas exactas. Corrige los paréntesis y el operador de división para obtener `64.0` y `32.0`.
   - **Código inicial (`initialCode`)**:
```python
precio = 80
tasa = 20
final = precio - precio * tasa // 100
cuota = final // 2
print(final)
print(cuota)
```
   - **Salida esperada (`expectedOutput`)**:
```text
64.0
32.0
```
   - **Validación**: `mustContain: ["/"]`, `mustNotContain: ["64.0", "32.0"]`.
   - **Pista (`hint`)**: Usa `/` en lugar de `//` para que el descuento y la cuota conserven resultado `float`.

4. **`py-u1-l2-ex4` — Simulador de puntos con potencias y actualización**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Encadenar asignación compuesta (`+=`, `*=`), potencia (`**`) y división entera (`//`).
   - **Enunciado**: Un jugador comienza con `puntos = 10`. Primero duplica su puntaje (`*= 2`), luego suma un bono de nivel igual a `3 ** 2` (`+=`), y finalmente calcula cuántas medallas completas de `7` puntos obtiene (`// 7`) y cuánto sobra (`% 7`). Imprime puntos finales, medallas y sobrante en tres líneas.
   - **Código inicial (`initialCode`)**:
```python
puntos = 10
# Aplica las actualizaciones y calcula medallas y sobrante
```
   - **Salida esperada (`expectedOutput`)**:
```text
29
4
1
```
   - **Validación**: `mustContain: ["*=", "+=", "**", "//", "%"]`, `mustNotContain: ["29"]`.
   - **Pista (`hint`)**: Tras duplicar (`20`) y sumar `3 ** 2` (`9`), `puntos` vale `29`; `29 // 7` da `4` y `29 % 7` da `1`.

---

#### Lección U1-L03: Cadenas y f-strings

- **Código**: `U1-L03`
- **Título**: Cadenas y f-strings
- **previousTitles**: `["Crear mensajes con texto y variables", "Manipulación de Cadenas", "Reparar un cálculo y un mensaje", "Arregla el Script Roto"]`
- **Duración estimada**: `20 min`
- **xpReward**: `30`
- **Prerequisito**: `U1-L02`

**Objetivo pedagógico**: Manipular cadenas de texto (`str`) aprovechando su inmutabilidad, indexación, slicing (`[inicio:fin:paso]`), métodos de limpieza/separación (`.strip()`, `.lower()`, `.upper()`, `.replace()`, `.split()`) y f-strings con especificadores de formato.

**Contexto práctico**: Los datos reales provenientes de archivos CSV, formularios o bitácoras suelen llegar con espacios sobrantes, mayúsculas inconsistentes y separadores fijos. Limpiarlos y formatearlos con f-strings permite presentar recibos, reportes e identificadores consistentes.

**Teoría detallada**:
En Python, una cadena (`str`) es una secuencia ordenada e **inmutable** de caracteres Unicode. Inmutable significa que métodos como `.strip()` o `.lower()` no alteran la cadena original: siempre devuelven una **nueva cadena**, por lo que debes guardar el resultado en una variable si deseas conservarlo.

Puedes acceder a caracteres individuales mediante índices desde `0` (o negativos desde `-1` para el final) y extraer subcadenas mediante **slicing** con `texto[inicio:fin]` (donde `inicio` es inclusivo y `fin` exclusivo) o `texto[inicio:fin:paso]`.

Para transformar texto destacan `.strip()` (quita espacios/saltos en ambos extremos), `.lower()` / `.upper()` / `.title()`, `.replace(viejo, nuevo)` y `.split(separador)` (que divide una cadena en una lista de partes). Para construir texto dinámico, las **f-strings** (`f"...{expresion}..."`) permiten interpolar variables y aplicar especificadores tras dos puntos, como `f"{precio:.2f}"` (dos decimales) o `f"{codigo:03d}"` (relleno de ceros a 3 dígitos).

**Comparación y errores comunes**:
- Llamar a `texto.strip()` sin reasignar (`texto = texto.strip()`) deja `texto` intacto porque las cadenas son inmutables.
- Intentar modificar un carácter con `texto[0] = "A"` lanza `TypeError`.
- En `texto[1:4]`, el carácter en el índice `4` queda fuera; para invertir una cadena se usa el modismo `texto[::-1]`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Cadena original sucia**: `raw = "  pyTHon-311  "` tiene índices `0..13` incluyendo espacios iniciales y finales.
2. **Paso 2 — Encadenamiento inmutable**: `raw.strip()` genera `"pyTHon-311"` y `.lower()` genera un nuevo objeto `"python-311"`.
3. **Paso 3 — Slicing por rangos**: `limpio[:6]` extrae índices `0` a `5` (`"python"`) y `limpio[-3:]` extrae los últimos 3 (`"311"`).
4. **Paso 4 — Formato con f-string**: `f"{nombre} ({total:.2f})"` evalúa cada expresión y aplica el formato decimal sin alterar los valores originales.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u1-l3-ejemplo-1` — Limpieza, división y slicing de un código**:
  Normaliza una línea con espacios y guiones y extrae sus componentes.
```python
registro = "  usr_ANA_42  "
limpio = registro.strip().lower()
partes = limpio.split("_")
inicial = partes[1][0].upper()

print(limpio)
print(partes)
print("Inicial:", inicial)
```
  **`expectedOutput`**:
```text
usr_ana_42
['usr', 'ana', '42']
Inicial: A
```

- **`py-u1-l3-ejemplo-2` — f-strings con formato numérico y alineación**:
  Formatea precios con dos decimales e identificadores con ceros a la izquierda.
```python
folio = 7
producto = "Teclado"
precio = 49.5

print(f"Folio #{folio:04d} | {producto:<10} | ${precio:.2f}")
```
  **`expectedOutput`**:
```text
Folio #0007 | Teclado    | $49.50
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u1-l3-ex1` — Normalizar un nombre de usuario**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `.strip()` y `.lower()` conservando el nuevo valor en una variable.
   - **Enunciado**: Limpia `entrada = "  Ada_Lovelace  "` quitando los espacios exteriores y pasándolo a minúsculas en `usuario`, luego imprímelo.
   - **Código inicial (`initialCode`)**:
```python
entrada = "  Ada_Lovelace  "
# Limpia y convierte a minúsculas
usuario = ""
print(usuario)
```
   - **Salida esperada (`expectedOutput`)**:
```text
ada_lovelace
```
   - **Validación**: `mustContain: [".strip()", ".lower()"]`, `mustNotContain: ["\"ada_lovelace\""]`.
   - **Pista (`hint`)**: Puedes encadenar `entrada.strip().lower()`.

2. **`py-u1-l3-ex2` — Extraer prefijo y sufijo con slicing**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aplicar slicing positivo y negativo sobre cadenas.
   - **Enunciado**: Dada `referencia = "DEV-2026-AR"`, extrae los primeros 3 caracteres en `area` y los últimos 2 en `pais` usando slicing, e imprime `Area: DEV | Pais: AR`.
   - **Código inicial (`initialCode`)**:
```python
referencia = "DEV-2026-AR"
# Usa slicing para obtener area y pais
area = ""
pais = ""
print(f"Area: {area} | Pais: {pais}")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Area: DEV | Pais: AR
```
   - **Validación**: `mustContain: ["[", ":", "f\""]`, `mustNotContain: ["\"DEV\"", "\"AR\""]`.
   - **Pista (`hint`)**: `referencia[:3]` toma los tres primeros caracteres y `referencia[-2:]` los dos últimos.

3. **`py-u1-l3-ex3` — Corregir inmutabilidad olvidada y reemplazo**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Comprender que los métodos de `str` devuelven copias y no modifican la variable original en el sitio.
   - **Enunciado**: El siguiente programa intenta quitar `"#"` y convertir los guiones en espacios sobre `etiqueta = "  #python-basico  "`, pero imprime el texto original sin cambios. Corrígelo para imprimir `Python Basico`.
   - **Código inicial (`initialCode`)**:
```python
etiqueta = "  #python-basico  "
etiqueta.strip()
etiqueta.replace("#", "")
etiqueta.replace("-", " ")
etiqueta.title()
print(etiqueta)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Python Basico
```
   - **Validación**: `mustContain: ["=", ".replace(", ".title()"]`, `mustNotContain: ["\"Python Basico\""]`.
   - **Pista (`hint`)**: Reasigna `etiqueta = ...` con cada transformación o encadénalas en una sola asignación.

4. **`py-u1-l3-ex4` — Formatear línea de factura desde texto crudo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `.strip()`, `.split()`, acceso por índice y f-string con `:03d` y `:.2f`.
   - **Enunciado**: Recibes `linea = " 9 ; cuaderno ; 12.5 "`. Separa sus campos por `";"`, limpia espacios alrededor del nombre, convierte los números y muestra exactamente `Item 009 - Cuaderno: $12.50`.
   - **Código inicial (`initialCode`)**:
```python
linea = " 9 ; cuaderno ; 12.5 "
# Separa por ";", limpia y formatea con f-string
```
   - **Salida esperada (`expectedOutput`)**:
```text
Item 009 - Cuaderno: $12.50
```
   - **Validación**: `mustContain: [".split(", ":03d", ":.2f"]`, `mustNotContain: ["\"Item 009 - Cuaderno: $12.50\""]`.
   - **Pista (`hint`)**: Después de `partes = linea.split(";")`, usa `int(partes[0].strip())`, `partes[1].strip().title()` y `float(partes[2].strip())`.

---

#### Lección U1-L04: Booleanos, `None` y conversiones seguras

- **Código**: `U1-L04`
- **Título**: Booleanos, `None` y conversiones seguras
- **previousTitles**: `["Valores verdadero y falso", "Álgebra Booleana"]`
- **Duración estimada**: `20 min`
- **xpReward**: `35`
- **Prerequisito**: `U1-L03`

**Objetivo pedagógico**: Diferenciar el tipo booleano (`True`, `False`), el marcador de ausencia `None`, las reglas de *truthiness* en Python y las conversiones explícitas con `int()`, `float()`, `str()` y `bool()`.

**Contexto práctico**: Antes de tomar decisiones o guardar registros, los programas reciben textos que deben convertirse a números, valores opcionales representados con `None` y colecciones que pueden estar vacías. Entender *truthiness* e identidad con `is None` evita errores sutiles de validación.

**Teoría detallada**:
El tipo `bool` solo posee dos valores: `True` y `False` (con inicial mayúscula). Suelen nacer de comparaciones (`==`, `!=`, `<`, `<=`, `>`, `>=`) o de evaluar si un valor representa presencia o ausencia (**truthiness**). En Python son considerados *falsy* (`bool(x) == False`): `False`, `None`, `0`, `0.0`, `""`, `[]`, `{}` y `set()`. Cualquier número distinto de cero o colección/texto no vacío es *truthy*.

`None` es un objeto único (`NoneType`) que representa explícitamente "sin valor" o dato ausente; no equivale a `0` ni a `""`. Para comprobar si una variable es `None`, el estilo idiomático es `valor is None` o `valor is not None`, nunca `== None`.

Dado que Python tiene **tipado fuerte** además de dinámico, no suma implícitamente `"5" + 3` (`TypeError`): exige conversiones explícitas con `int()`, `float()`, `str()` y `bool()`. Atención: `bool("False")` devuelve `True` porque `"False"` es una cadena no vacía.

**Comparación y errores comunes**:
- `int("3.5")` lanza `ValueError`; primero convierte a `float("3.5")` si el texto incluye decimales.
- `bool("0")` es `True` (es texto de longitud 1), mientras que `bool(0)` es `False`.
- Comparar con `is None` comprueba identidad del objeto único `None`; usar `==` funciona en tipos simples pero puede fallar con objetos personalizados.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Tipado fuerte**: Evaluar `"10" + 5` detiene la operación con `TypeError`; convertir `"10"` con `int("10")` produce `10`.
2. **Paso 2 — Truthiness**: `bool("")` evalúa longitud `0` -> `False`; `bool("hola")` evalúa longitud `4` -> `True`.
3. **Paso 3 — Identidad de `None`**: `descuento = None` apunta al único objeto `None`; `descuento is None` es `True`.
4. **Paso 4 — Conversión explícita**: `str(25)` crea `"25"` para concatenarlo o medir su longitud.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u1-l4-ejemplo-1` — Conversiones entre texto, enteros, flotantes y booleanos**:
  Compara las conversiones válidas y muestra la diferencia entre `bool(0)` y `bool("0")`.
```python
cantidad = int("12")
precio = float("4.50")
total = cantidad * precio

print(total, type(total).__name__)
print(bool(0), bool("0"), bool(""))
```
  **`expectedOutput`**:
```text
54.0 float
False True False
```

- **`py-u1-l4-ejemplo-2` — Uso de `None` como marcador de valor opcional**:
  Muestra cómo distinguir entre un descuento de `0` y un descuento no asignado (`None`).
```python
descuento_a = None
descuento_b = 0

print(descuento_a is None, descuento_b is None)
print(descuento_a is not None, bool(descuento_b))
```
  **`expectedOutput`**:
```text
True False
False False
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u1-l4-ex1` — Sumar textos numéricos convertidos**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Convertir cadenas a `int` y `float` antes de operar aritméticamente.
   - **Enunciado**: Tienes `unidades_txt = "4"` y `precio_txt = "7.5"`. Convierte cada dato al tipo adecuado, calcula `total` y muestra su valor junto con el nombre de su tipo (`float`).
   - **Código inicial (`initialCode`)**:
```python
unidades_txt = "4"
precio_txt = "7.5"
# Convierte ambos textos y calcula total
total = 0
print(total, type(total).__name__)
```
   - **Salida esperada (`expectedOutput`)**:
```text
30.0 float
```
   - **Validación**: `mustContain: ["int(", "float("]`, `mustNotContain: ["30.0"]`.
   - **Pista (`hint`)**: Multiplica `int(unidades_txt) * float(precio_txt)`.

2. **`py-u1-l4-ex2` — Verificar `None` y truthiness de campos**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Comprobar ausencia con `is None` y presencia con `bool()`.
   - **Enunciado**: Evalúa tres datos de un perfil: `apodo = None`, `bio = ""` y `puntos = 15`. Imprime en tres líneas si `apodo` es `None`, si `bio` tiene contenido (`bool(bio)`) y si `puntos` es distinto de cero (`bool(puntos)`).
   - **Código inicial (`initialCode`)**:
```python
apodo = None
bio = ""
puntos = 15
# Imprime las tres comprobaciones booleanas
```
   - **Salida esperada (`expectedOutput`)**:
```text
True
False
True
```
   - **Validación**: `mustContain: ["is None", "bool("]`, `mustNotContain: ["== None"]`.
   - **Pista (`hint`)**: Usa `print(apodo is None)`, `print(bool(bio))` y `print(bool(puntos))`.

3. **`py-u1-l4-ex3` — Depurar error de conversión decimal y `bool("False")`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un fallo de `int("12.9")` y la trampa de `bool("False")`.
   - **Enunciado**: El siguiente bloque intenta obtener la parte entera de `"12.9"` (`12`) y comprobar si `activo_txt = "False"` representa verdadero o falso comparándolo explícitamente con `"True"`. Corrige las dos líneas erróneas.
   - **Código inicial (`initialCode`)**:
```python
precio_txt = "12.9"
activo_txt = "False"
entero = int(precio_txt)
es_activo = bool(activo_txt)
print(entero, es_activo)
```
   - **Salida esperada (`expectedOutput`)**:
```text
12 False
```
   - **Validación**: `mustContain: ["float(", "== \"True\""]`, `mustNotContain: ["12, False"]`.
   - **Pista (`hint`)**: Convierte `"12.9"` primero con `float(...)` y luego con `int(...)`; para `es_activo`, compara `activo_txt == "True"`.

4. **`py-u1-l4-ex4` — Contar cifras de un producto y detectar dato ausente**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `int()`, `str()`, `len()` y `is not None` en un flujo lineal sin condicionales.
   - **Enunciado**: Dado `lote_txt = "25"`, `factor_txt = "4"` y `nota = None`, calcula el producto entero (`100`), convierte ese resultado a texto para obtener cuántas cifras tiene con `len()`, e imprime en una línea `Producto: 100 | Cifras: 3 | Con nota: False`.
   - **Código inicial (`initialCode`)**:
```python
lote_txt = "25"
factor_txt = "4"
nota = None
# Calcula producto, cifras y con_nota
```
   - **Salida esperada (`expectedOutput`)**:
```text
Producto: 100 | Cifras: 3 | Con nota: False
```
   - **Validación**: `mustContain: ["int(", "str(", "len(", "is not None"]`, `mustNotContain: ["\"Producto: 100"]`.
   - **Pista (`hint`)**: `con_nota = nota is not None` y `cifras = len(str(producto))`.

---

#### Examen de la Unidad 1: Dominio de fundamentos y datos básicos

- **Código**: `EXAM-U1`
- **Título**: Examen de la Unidad 1: Fundamentos y datos básicos
- **Descripción**: Valida el dominio de `print()`, variables, aritmética, cadenas, f-strings, `None` y conversiones de tipo. Aprobar este examen otorga **100 XP** y desbloquea la **Unidad 2**.
- **xpReward**: `100`
- **passingScore**: `70`

**Parte 1 — Teoría (`py-u1-q1` a `py-u1-q5`)**

1. **`py-u1-q1`** *(Tema: `print()` y parámetros)*
   - **Enunciado**: ¿Cuál es la salida exacta del siguiente fragmento?
   - **codeSnippet**:
```python
print("A", "B", sep="-", end="!")
print("C")
```
   - **Opciones**:
     - `A`: `A-B!\nC`
     - `B`: `A-B!C`
     - `C`: `A B!C`
     - `D`: `A-B\n!C`
   - **Respuesta correcta**: `B`
   - **Explicación**: `sep="-"` separa `"A"` y `"B"` con un guion; `end="!"` reemplaza el salto de línea final por `"!"`, así que `"C"` se imprime inmediatamente en la misma línea.

2. **`py-u1-q2`** *(Tema: Precedencia y división)*
   - **Enunciado**: ¿Qué valor y tipo produce la expresión `9 // 2 + 8 / 4`?
   - **Opciones**:
     - `A`: `6` (`int`)
     - `B`: `6.5` (`float`)
     - `C`: `6.0` (`float`)
     - `D`: `5.0` (`float`)
   - **Respuesta correcta**: `C`
   - **Explicación**: `9 // 2` produce `4` (`int`) y `8 / 4` produce `2.0` (`float`). Al sumar `int` + `float`, Python promueve el resultado a `6.0` (`float`).

3. **`py-u1-q3`** *(Tema: Inmutabilidad de cadenas)*
   - **Enunciado**: ¿Qué muestra este código en consola?
   - **codeSnippet**:
```python
curso = " python "
curso.strip()
print(len(curso))
```
   - **Opciones**:
     - `A`: `6`
     - `B`: `7`
     - `C`: `0`
     - `D`: `8`
   - **Respuesta correcta**: `D`
   - **Explicación**: Como `str` es inmutable, `curso.strip()` devuelve una nueva cadena pero no modifica `curso`, que sigue teniendo 8 caracteres incluidos los dos espacios.

4. **`py-u1-q4`** *(Tema: Truthiness y conversiones)*
   - **Enunciado**: ¿Cuál de las siguientes expresiones evalúa a `False`?
   - **Opciones**:
     - `A`: `bool("0")`
     - `B`: `bool("False")`
     - `C`: `bool(0.0)`
     - `D`: `bool(" ")`
   - **Respuesta correcta**: `C`
   - **Explicación**: `0.0` es un número igual a cero, por lo que es *falsy*. Las otras tres opciones son cadenas no vacías (incluso `" "` tiene un espacio) y evalúan a `True`.

5. **`py-u1-q5`** *(Tema: `None` e identidad)*
   - **Enunciado**: ¿Cuál es la forma recomendada en Python para comprobar si `respuesta` no tiene valor asignado (`None`)?
   - **Opciones**:
     - `A`: `respuesta is None`
     - `B`: `respuesta == "None"`
     - `C`: `bool(respuesta) == False`
     - `D`: `int(respuesta) == 0`
   - **Respuesta correcta**: `A`
   - **Explicación**: `is None` compara la identidad contra el objeto único `None`; `bool(respuesta) == False` confundiría `None` con `0` o `""`.

**Parte 2 — Práctica (`py-u1-p1` a `py-u1-p2`)**

1. **`py-u1-p1` — Analizador de etiqueta de envío**
   - **Enunciado**: Dada la cadena `paquete = "  mx-07-express  "`, límpiala y conviértela a mayúsculas, extrae el código de país (`MX`) y el número (`07`) con slicing o `.split("-")`, suma `3` al número entero y muestra `MX | Lote: 10 | EXPRESS`.
   - **Código inicial (`initialCode`)**:
```python
paquete = "  mx-07-express  "
# Limpia, separa los campos, calcula el lote y muestra el resumen
```
   - **Salida esperada (`expectedOutput`)**:
```text
MX | Lote: 10 | EXPRESS
```
   - **Validación**: `mustContain: [".strip()", ".upper()", "int(", "f\""]`, `mustNotContain: ["\"MX | Lote: 10"]`.
   - **Pista (`hint`)**: Después de `partes = paquete.strip().upper().split("-")`, convierte `partes[1]` con `int()` y súmale `3`.

2. **`py-u1-p2` — Calculadora de reparto y formato de recibo**
   - **Enunciado**: Tienes `monto_txt = "125"`, `personas_txt = "4"` y `propina = None`. Convierte los montos, calcula la cuota entera por persona (`//`) y el centavo/unidad sobrante (`%`), y muestra exactamente dos líneas:
     `Cuota: 31 | Resto: 1`
     `Sin propina: True`
   - **Código inicial (`initialCode`)**:
```python
monto_txt = "125"
personas_txt = "4"
propina = None
# Convierte, calcula e imprime las dos líneas
```
   - **Salida esperada (`expectedOutput`)**:
```text
Cuota: 31 | Resto: 1
Sin propina: True
```
   - **Validación**: `mustContain: ["int(", "//", "%", "is None"]`, `mustNotContain: ["31", "1"]`.
   - **Pista (`hint`)**: Calcula `cuota = monto // personas`, `resto = monto % personas` y `sin_propina = propina is None`.

---

### Unidad 2: Decisiones y lógica de flujo (`control-de-flujo`)

**Descripción de la unidad**: Controla qué ramas de código se ejecutan según condiciones mediante `if`/`elif`/`else`, comparaciones encadenadas, operadores lógicos con cortocircuito, expresiones ternarias y coincidencia estructural `match / case`.

#### Lección U2-L01: Condicionales `if`, `elif` y `else`

- **Código**: `U2-L01`
- **Título**: Condicionales `if`, `elif` y `else`
- **previousTitles**: `["Ejecutar un bloque con if", "Rutas de Ramificación", "Elegir una alternativa con else", "Manejo de Rechazo", "Comprobar otra condición con elif", "Múltiples Contingencias"]`
- **Duración estimada**: `20 min`
- **xpReward**: `40`
- **Prerequisito**: `Examen de la Unidad 1`

**Objetivo pedagógico**: Estructurar decisiones exclusivas y excluyentes usando bloques indentados `if`, `elif` y `else`, aprovechando las comparaciones encadenadas propias de Python (`10 <= x <= 20`).

**Contexto práctico**: Tarifas de envío por peso, categorías de temperatura, rangos de calificación o estados de un pedido dependen de umbrales ordenados. Escribir condiciones en orden correcto y sin solapamientos evita que un caso caiga en la rama equivocada.

**Teoría detallada**:
En Python, la **indentación** (habitualmente 4 espacios, nunca mezclada con tabulaciones) define qué instrucciones pertenecen a un bloque. Una sentencia `if condicion:` termina con dos puntos `:` y ejecuta su bloque indentado únicamente si `condicion` es verdadera (*truthy*).

Cuando existen múltiples alternativas mutuamente excluyentes, se encadenan con `elif` (*else if*) y un `else:` final opcional. Python evalúa las condiciones de arriba hacia abajo y ejecuta **únicamente la primera rama verdadera**, saltando todas las demás aunque también cumplan la condición. Por eso el orden importa en umbrales numéricos.

Una característica muy expresiva de Python son las **comparaciones encadenadas**: puedes escribir `10 <= edad <= 20` en lugar de `10 <= edad and edad <= 20`. Se evalúa como dos comparaciones unidas por `and`, evaluando `edad` una sola vez.

**Comparación y errores comunes**:
- Usar varios `if` seguidos en lugar de `if`/`elif` provoca que se ejecuten múltiples ramas cuando una condición incluye a otra (por ejemplo `puntaje >= 90` y `puntaje >= 70`).
- Olvidar `:` al final de `if`, `elif` o `else` genera `SyntaxError`.
- Usar `=` en lugar de `==` dentro de un `if` también produce `SyntaxError` en Python (protegiendo contra asignaciones accidentales).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Evaluación inicial**: Para `nota = 84`, `if nota >= 90:` evalúa a `False` y salta su bloque.
2. **Paso 2 — Primera coincidencia**: `elif nota >= 70:` evalúa a `True` y ejecuta la asignación `"Aprobado"`.
3. **Paso 3 — Salto de ramas restantes**: Al haber entrado en el `elif`, Python ignora el `else:` final.
4. **Paso 4 — Comparación encadenada**: `10 <= x <= 20` comprueba primero `10 <= x` y, solo si es cierto, `x <= 20`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u2-l1-ejemplo-1` — Clasificación de tarifas por rango con `if/elif/else`**:
  Evalúa umbrales de peso en orden descendente para calcular el costo de envío.
```python
peso_kg = 6

if peso_kg <= 1:
    tarifa = 5
elif peso_kg <= 5:
    tarifa = 10
elif peso_kg <= 15:
    tarifa = 18
else:
    tarifa = 30

print("Tarifa:", tarifa)
```
  **`expectedOutput`**:
```text
Tarifa: 18
```

- **`py-u2-l1-ejemplo-2` — Comparaciones encadenadas para validar horarios**:
  Verifica si una hora está dentro de la jornada laboral usando `9 <= hora <= 18`.
```python
hora = 14

if 9 <= hora <= 18:
    print("Oficina abierta")
elif 0 <= hora < 9:
    print("Antes de apertura")
else:
    print("Fuera de horario")
```
  **`expectedOutput`**:
```text
Oficina abierta
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u2-l1-ex1` — Alerta simple de batería**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir un bloque `if / else` correctamente indentado.
   - **Enunciado**: Dada `bateria = 15`, imprime `"Cargar pronto"` si `bateria < 20` y `"Nivel normal"` en caso contrario.
   - **Código inicial (`initialCode`)**:
```python
bateria = 15
# Completa el condicional if/else
```
   - **Salida esperada (`expectedOutput`)**:
```text
Cargar pronto
```
   - **Validación**: `mustContain: ["if ", "else:"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Recuerda los dos puntos `:` después de la condición y después de `else`, más 4 espacios de indentación.

2. **`py-u2-l1-ex2` — Clasificar temperatura con comparación encadenada**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `elif` con una comparación encadenada inclusiva.
   - **Enunciado**: Para `grados = 22`, imprime `"Frio"` si es menor que `10`, `"Templado"` si está entre `10` y `25` inclusive (usando comparación encadenada), y `"Calido"` si supera `25`.
   - **Código inicial (`initialCode`)**:
```python
grados = 22
# Clasifica grados en Frio, Templado o Calido
```
   - **Salida esperada (`expectedOutput`)**:
```text
Templado
```
   - **Validación**: `mustContain: ["elif", "10 <= grados <= 25"]`, `mustNotContain: ["and"]`.
   - **Pista (`hint`)**: Escribe `elif 10 <= grados <= 25:` en la segunda rama.

3. **`py-u2-l1-ex3` — Depurar orden incorrecto de umbrales**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un `if/elif` cuyo orden oculta la rama más específica y un error de `if` independientes.
   - **Enunciado**: Para `puntaje = 95`, el código actual imprime `B` y `C` en lugar de imprimir solo `A` (A desde 90, B desde 75, C por debajo de 75). Reordena las condiciones y usa `elif` y `else` para imprimir únicamente `A`.
   - **Código inicial (`initialCode`)**:
```python
puntaje = 95
if puntaje >= 75:
    print("B")
if puntaje >= 90:
    print("A")
else:
    print("C")
```
   - **Salida esperada (`expectedOutput`)**:
```text
A
```
   - **Validación**: `mustContain: ["elif"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Evalúa primero el umbral mayor (`puntaje >= 90`) y encadena el resto con `elif` y `else`.

4. **`py-u2-l1-ex4` — Calculadora de envío con validación de borde**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar validación de valor inválido (`<= 0`), rangos encadenados y salida formateada.
   - **Enunciado**: Dada `distancia = 12`, asigna `costo = 0` si `distancia <= 0`, `"Local"` (`costo = 5`) si `1 <= distancia <= 10`, `"Regional"` (`costo = 12`) si `11 <= distancia <= 50`, o `"Nacional"` (`costo = 25`) en otro caso. Imprime `Zona: Regional | Costo: $12`.
   - **Código inicial (`initialCode`)**:
```python
distancia = 12
# Determina zona y costo según los rangos e imprime el resultado
```
   - **Salida esperada (`expectedOutput`)**:
```text
Zona: Regional | Costo: $12
```
   - **Validación**: `mustContain: ["if ", "elif ", "else:", "<="]`, `mustNotContain: ["\"Zona: Regional | Costo: $12\""]`.
   - **Pista (`hint`)**: Guarda `zona` y `costo` dentro de cada rama y usa una sola f-string al final: `print(f"Zona: {zona} | Costo: ${costo}")`.

---

#### Lección U2-L02: Operadores lógicos y ternarios

- **Código**: `U2-L02`
- **Título**: Operadores lógicos y ternarios
- **previousTitles**: `["Combinar condiciones", "Bomba Lógica Anidada", "Practicar operadores booleanos", "Cuestionario de Puertas Lógicas", "Decidir con dos condiciones", "Puerta de Autorización de Seguridad"]`
- **Duración estimada**: `20 min`
- **xpReward**: `45`
- **Prerequisito**: `U2-L01`

**Objetivo pedagógico**: Combinar condiciones con `and`, `or` y `not`, comprender el comportamiento de evaluación en cortocircuito y escribir expresiones condicionales en una línea (operador ternario) cuando mejoran la legibilidad.

**Contexto práctico**: Las reglas de autorización, filtros de búsqueda y valores de respaldo (`alias or "Invitado"`) se construyen combinando operadores lógicos. Conocer el cortocircuito evita errores como dividir entre cero o acceder a atributos de `None`.

**Teoría detallada**:
Los operadores lógicos tienen precedencia `not` > `and` > `or`. Sin embargo, usar paréntesis cuando mezclas `and` y `or` vuelve la intención explícita para cualquier lector.

En Python, `and` y `or` aplican **evaluación en cortocircuito**:
- `A and B`: si `A` es *falsy*, devuelve `A` inmediatamente sin evaluar `B`; si `A` es *truthy*, devuelve `B`.
- `A or B`: si `A` es *truthy*, devuelve `A` inmediatamente sin evaluar `B`; si `A` es *falsy*, devuelve `B`.

Esto permite proteger expresiones peligrosas como `divisor != 0 and 100 / divisor > 5` o establecer valores por defecto con `nombre_visible = alias or "Anónimo"`.

Para asignaciones sencillas entre dos opciones, Python ofrece la **expresión condicional (ternario)**:
`resultado = valor_si_cierto if condicion else valor_si_falso`.
Se usa para elegir un valor, no para ejecutar bloques largos ni efectos secundarios.

**Comparación y errores comunes**:
- `es_admin or es_editor and esta_activo` se evalúa como `es_admin or (es_editor and esta_activo)` porque `and` tiene mayor precedencia que `or`; si querías `(es_admin or es_editor) and esta_activo`, necesitas paréntesis.
- Escribir `condicion ? a : b` falla con `SyntaxError`: la sintaxis de Python es `a if condicion else b`.
- Usar `valor or 10` cuando `0` es un dato válido descarta el `0` porque `0` es *falsy*; para `None` es más seguro `10 if valor is None else valor`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Precedencia lógica**: En `not False and False`, primero se evalúa `not False` (`True`), luego `True and False` (`False`).
2. **Paso 2 — Cortocircuito en `and`**: En `n != 0 and (10 // n) > 2` con `n = 0`, la primera parte es `False` y Python ni siquiera divide por cero.
3. **Paso 3 — Respaldo con `or`**: `"" or "Invitado"` ve `""` (*falsy*) y devuelve el segundo operando `"Invitado"`.
4. **Paso 4 — Ternario**: `estado = "Par" if x % 2 == 0 else "Impar"` evalúa primero la condición central y luego solo una de las dos ramas.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u2-l2-ejemplo-1` — Cortocircuito seguro y valores de respaldo**:
  Evita una división por cero y selecciona un nombre visible con `or`.
```python
items = 0
total = 120
promedio_valido = items > 0 and (total / items) >= 10

alias = ""
visible = alias or "Sin alias"

print("Promedio valido:", promedio_valido)
print("Usuario:", visible)
```
  **`expectedOutput`**:
```text
Promedio valido: False
Usuario: Sin alias
```

- **`py-u2-l2-ejemplo-2` — Expresión ternaria y agrupación con paréntesis**:
  Decide permisos combinando roles y calcula un texto de etiqueta en una línea.
```python
rol = "editor"
bloqueado = False
puede_publicar = (rol == "admin" or rol == "editor") and not bloqueado

etiqueta = "Habilitado" if puede_publicar else "Restringido"
print(etiqueta)
```
  **`expectedOutput`**:
```text
Habilitado
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u2-l2-ex1` — Puerta de acceso con `and` y `not`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Combinar condiciones booleanas con `and` y `not`.
   - **Enunciado**: Dadas `tiene_ticket = True`, `edad = 21` y `suspendido = False`, calcula `acceso = True` solo si tiene ticket, es mayor o igual a 18 años y no está suspendido. Imprime `acceso`.
   - **Código inicial (`initialCode`)**:
```python
tiene_ticket = True
edad = 21
suspendido = False
# Calcula acceso usando and y not
acceso = False
print(acceso)
```
   - **Salida esperada (`expectedOutput`)**:
```text
True
```
   - **Validación**: `mustContain: ["and", "not"]`, `mustNotContain: ["acceso = True"]`.
   - **Pista (`hint`)**: `acceso = tiene_ticket and edad >= 18 and not suspendido`.

2. **`py-u2-l2-ex2` — Etiqueta de envío con expresión ternaria**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar la sintaxis ternaria `a if condicion else b` para asignar un valor.
   - **Enunciado**: Dada `compra = 65` y `es_socio = False`, asigna en una sola expresión ternaria `costo_envio = 0` si `compra >= 50 or es_socio`, o `8` en otro caso. Imprime `Envio: $0`.
   - **Código inicial (`initialCode`)**:
```python
compra = 65
es_socio = False
# Usa una expresión ternaria para costo_envio
costo_envio = 8
print(f"Envio: ${costo_envio}")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Envio: $0
```
   - **Validación**: `mustContain: [" if ", " else ", "or"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `costo_envio = 0 if (compra >= 50 or es_socio) else 8`.

3. **`py-u2-l2-ex3` — Corregir trampa de precedencia y cortocircuito**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Usar paréntesis para agrupar `or` antes de `and` y proteger una operación contra `None` / cero.
   - **Enunciado**: El código pretende autorizar a un usuario si es `"admin"` o `"soporte"`, **y además** tiene `intentos > 0` y `20 // intentos >= 4`. Actualmente falla con `ZeroDivisionError` cuando `intentos = 0` y evalúa mal la precedencia. Corrígelo manteniendo `rol = "admin"` e `intentos = 0` para que imprima `False`.
   - **Código inicial (`initialCode`)**:
```python
rol = "admin"
intentos = 0
autorizado = rol == "admin" or rol == "soporte" and 20 // intentos >= 4 and intentos > 0
print(autorizado)
```
   - **Salida esperada (`expectedOutput`)**:
```text
False
```
   - **Validación**: `mustContain: ["(", "intentos > 0 and"]`, `mustNotContain: ["autorizado = False"]`.
   - **Pista (`hint`)**: Pon `(rol == "admin" or rol == "soporte")` entre paréntesis y verifica `intentos > 0` **antes** de `20 // intentos >= 4`.

4. **`py-u2-l2-ex4` — Normalizador con valor `0` válido vs `None`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Diferenciar `or` (que descarta `0`) de un ternario con `is None` y combinar estado de texto.
   - **Enunciado**: Tienes `nombre = ""` y `descuento = 0` (donde `0` es un descuento real, pero `None` significaría usar `10`). Usa `or` para obtener `cliente = "Invitado"` cuando `nombre` esté vacío, y un ternario con `is None` para conservar `0` en `descuento_final`. Imprime `Invitado -> 0%`.
   - **Código inicial (`initialCode`)**:
```python
nombre = ""
descuento = 0
# Calcula cliente y descuento_final respetando el 0
```
   - **Salida esperada (`expectedOutput`)**:
```text
Invitado -> 0%
```
   - **Validación**: `mustContain: [" or ", "is None", " if ", " else "]`, `mustNotContain: ["\"Invitado -> 0%\""]`.
   - **Pista (`hint`)**: `cliente = nombre or "Invitado"` y `descuento_final = 10 if descuento is None else descuento`.

---

#### Lección U2-L03: Coincidencia estructural con `match / case`

- **Código**: `U2-L03`
- **Título**: Coincidencia estructural con `match / case`
- **previousTitles**: `[]`
- **Duración estimada**: `20 min`
- **xpReward**: `50`
- **Prerequisito**: `U2-L02`

**Objetivo pedagógico**: Despachar múltiples casos limpiamente usando `match / case` (disponible desde Python 3.10), incluyendo patrones literales, patrones OR (`|`), captura de valores, desempaquetado de secuencias/tuplas y guardas `if`.

**Contexto práctico**: Interpretar comandos de texto, códigos de estado HTTP o eventos estructurados como `("mover", x, y)` con cadenas largas de `if/elif` se vuelve verboso. `match / case` verifica la forma y el contenido de los datos en un solo paso legible.

**Teoría detallada**:
Introducido en Python 3.10, `match sujeto:` compara `sujeto` secuencialmente contra cada `case patron:` y ejecuta únicamente el primero que coincida (no existe *fall-through* como en C o Java).

Los patrones más útiles son:
- **Literales y comodín**: `case 200:` compara por igualdad; `case _:` actúa como comodín por defecto que coincide con todo sin capturar valor.
- **Patrón OR (`|`)**: `case "salir" | "exit" | "q":` agrupa múltiples opciones equivalentes en una sola rama.
- **Desempaquetado estructural y captura**: `case ("mover", x, y):` coincide con una tupla o lista de longitud 3 cuyo primer elemento sea `"mover"`, y vincula automáticamente `x` e `y` a los valores segundo y tercero.
- **Guardas (`if`)**: puedes añadir una condición extra tras el patrón, como `case ("retirar", monto) if monto > 0:`. Si la guarda es falsa, Python continúa probando los casos siguientes.

**Comparación y errores comunes**:
- Escribir un nombre sin comillas como `case EXITO:` (si no lleva punto, por ejemplo `Estado.EXITO`) no compara contra una variable: **captura** cualquier valor en una variable nueva llamada `EXITO`, eclipsando los casos inferiores. Usa literales entre comillas o constantes con punto (`Enum`).
- Colocar `case _:` al principio captura todos los valores e impide que se ejecuten las ramas posteriores (`SyntaxError` por patrón irrefutable en Python).
- Confundir `or` con `|`: dentro de `case`, las alternativas se separan con `|`, no con `or`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Inspección del sujeto**: `evento = ("pago", 120)` entra al bloque `match evento:`.
2. **Paso 2 — Fallo por forma/literal**: `case ("cancelar", _):` no coincide porque `"pago" != "cancelar"`.
3. **Paso 3 — Captura + guarda**: `case ("pago", monto) if monto >= 100:` coincide en estructura, captura `monto = 120` y valida la guarda `120 >= 100` (`True`).
4. **Paso 4 — Ejecución y salida**: Ejecuta el cuerpo de ese `case` y sale inmediatamente del `match`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u2-l3-ejemplo-1` — Patrones literales, `|` y comodín `_`**:
  Clasifica códigos HTTP usando alternativas combinadas con `|`.
```python
codigo = 404

match codigo:
    case 200 | 201:
        print("Solicitud exitosa")
    case 400 | 404:
        print("Error del cliente")
    case 500 | 503:
        print("Error del servidor")
    case _:
        print("Codigo desconocido")
```
  **`expectedOutput`**:
```text
Error del cliente
```

- **`py-u2-l3-ejemplo-2` — Desempaquetado de tuplas y guardas `if`**:
  Interpreta comandos de movimiento o salto validando la cantidad con una guarda.
```python
accion = ("saltar", 5)

match accion:
    case ("saltar", altura) if altura > 3:
        print(f"Salto alto de {altura}m")
    case ("saltar", altura):
        print(f"Salto corto de {altura}m")
    case ("mover", x, y):
        print(f"Ir a ({x}, {y})")
    case _:
        print("Accion invalida")
```
  **`expectedOutput`**:
```text
Salto alto de 5m
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u2-l3-ex1` — Menú de comandos con `|` y `_`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `match / case` con literales, alternativa `|` y comodín `_`.
   - **Enunciado**: Dado `comando = "stop"`, usa `match / case` para imprimir `"Iniciando"` ante `"start"` o `"run"`, `"Deteniendo"` ante `"stop"` o `"quit"`, y `"Desconocido"` en cualquier otro caso.
   - **Código inicial (`initialCode`)**:
```python
comando = "stop"
# Escribe un match/case con | y _
```
   - **Salida esperada (`expectedOutput`)**:
```text
Deteniendo
```
   - **Validación**: `mustContain: ["match comando:", "case ", "|", "case _:"]`, `mustNotContain: ["elif"]`.
   - **Pista (`hint`)**: Agrupa opciones con `case "start" | "run":` y `case "stop" | "quit":`.

2. **`py-u2-l3-ex2` — Desempaquetar un punto 2D o 3D**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Capturar variables desde secuencias de distinta longitud en `match / case`.
   - **Enunciado**: Dada `coordenada = (4, 9)`, usa `match` para distinguir entre `(0, 0)` (imprime `"Origen"`), cualquier tupla de 2 elementos `(x, y)` (imprime `"2D: x=4, y=9"`), una de 3 elementos `(x, y, z)` o cualquier otro dato (`"Formato no valido"`).
   - **Código inicial (`initialCode`)**:
```python
coordenada = (4, 9)
# Haz coincidir (0, 0), (x, y), (x, y, z) y _
```
   - **Salida esperada (`expectedOutput`)**:
```text
2D: x=4, y=9
```
   - **Validación**: `mustContain: ["match coordenada:", "case (0, 0):", "case (x, y):"]`, `mustNotContain: ["\"2D: x=4, y=9\""]`.
   - **Pista (`hint`)**: Coloca `case (0, 0):` antes que `case (x, y):` para que el origen no sea capturado por el caso general.

3. **`py-u2-l3-ex3` — Corregir patrón que captura y orden de guardas**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar errores típicos de orden en `case` con guardas y comodín.
   - **Enunciado**: Para `operacion = ("retiro", -20)`, el código imprime erróneamente `Retiro procesado: -20` porque la rama sin guarda aparece antes que la guarda negativa. Reordena o ajusta las guardas para validar montos `<= 0` y mostrar `Monto invalido`.
   - **Código inicial (`initialCode`)**:
```python
operacion = ("retiro", -20)
match operacion:
    case ("retiro", monto):
        print(f"Retiro procesado: {monto}")
    case ("retiro", monto) if monto <= 0:
        print("Monto invalido")
    case _:
        print("Operacion desconocida")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Monto invalido
```
   - **Validación**: `mustContain: ["if monto <= 0", "match operacion:"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Las ramas más específicas (con guarda `if monto <= 0`) deben evaluarse antes que el patrón general `("retiro", monto)`.

4. **`py-u2-l3-ex4` — Despachador de notificaciones estructuradas**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar estructura de lista/tupla, literales con `|`, captura de variables y guarda `if`.
   - **Enunciado**: Tienes `mensaje = ["alerta", "CPU", 92]`. Escribe un `match mensaje:` que cubra:
     - `["ok", servicio]` -> imprime `f"{servicio}: normal"`
     - `["alerta" | "critico", servicio, nivel] if nivel >= 90` -> imprime `f"URGENTE {servicio}: {nivel}%"`
     - `["alerta" | "critico", servicio, nivel]` -> imprime `f"Aviso {servicio}: {nivel}%"`
     - `_` -> imprime `"Mensaje ignorado"`
   - **Código inicial (`initialCode`)**:
```python
mensaje = ["alerta", "CPU", 92]
# Implementa el match/case completo
```
   - **Salida esperada (`expectedOutput`)**:
```text
URGENTE CPU: 92%
```
   - **Validación**: `mustContain: ["match mensaje:", "|", "if nivel >= 90"]`, `mustNotContain: ["\"URGENTE CPU: 92%\""]`.
   - **Pista (`hint`)**: Usa corchetes o paréntesis en el `case` (Python trata ambos como patrones de secuencia); pon la rama con `if nivel >= 90` antes que la de aviso general.

---

#### Examen de la Unidad 2: Dominio de decisiones y lógica de flujo

- **Código**: `EXAM-U2`
- **Título**: Examen de la Unidad 2: Decisiones y lógica de flujo
- **Descripción**: Evalúa decisiones con `if`/`elif`/`else`, comparaciones encadenadas, cortocircuito lógico, ternarios y `match / case`. Aprobar este examen otorga **120 XP** y desbloquea la **Unidad 3**.
- **xpReward**: `120`
- **passingScore**: `70`

**Parte 1 — Teoría (`py-u2-q1` a `py-u2-q5`)**

1. **`py-u2-q1`** *(Tema: `if`/`elif`/`else`)*
   - **Enunciado**: ¿Qué imprime este código?
   - **codeSnippet**:
```python
valor = 15
if valor > 5:
    print("Primero")
elif valor > 10:
    print("Segundo")
else:
    print("Tercero")
```
   - **Opciones**:
     - `A`: `Primero` y `Segundo`
     - `B`: `Segundo`
     - `C`: `Primero`
     - `D`: `Tercero`
   - **Respuesta correcta**: `C`
   - **Explicación**: `elif` solo se evalúa si las condiciones anteriores fueron falsas. Como `15 > 5` es verdadero, imprime `Primero` y omite `elif` y `else`.

2. **`py-u2-q2`** *(Tema: Comparaciones encadenadas)*
   - **Enunciado**: ¿Qué devuelve la expresión `3 < 5 <= 5` en Python?
   - **Opciones**:
     - `A`: `True`
     - `B`: `False`
     - `C`: `5`
     - `D`: `TypeError`
   - **Respuesta correcta**: `A`
   - **Explicación**: Python la interpreta como `(3 < 5) and (5 <= 5)`, y ambas comparaciones son verdaderas.

3. **`py-u2-q3`** *(Tema: Cortocircuito lógico)*
   - **Enunciado**: Si `lista = []`, ¿qué ocurre al evaluar `len(lista) > 0 and lista[0] == "x"`?
   - **Opciones**:
     - `A`: Lanza `IndexError` al evaluar `lista[0]`
     - `B`: Devuelve `[]`
     - `C`: Devuelve `True`
     - `D`: Devuelve `False` sin evaluar `lista[0]`
   - **Respuesta correcta**: `D`
   - **Explicación**: `len(lista) > 0` es `False`; por cortocircuito, `and` retorna `False` inmediatamente sin evaluar el segundo operando.

4. **`py-u2-q4`** *(Tema: Expresiones ternarias)*
   - **Enunciado**: ¿Cuál de estas expresiones asigna `"Aprobado"` si `nota >= 6` y `"Reprobado"` en caso contrario?
   - **Opciones**:
     - `A`: `nota >= 6 ? "Aprobado" : "Reprobado"`
     - `B`: `"Aprobado" if nota >= 6 else "Reprobado"`
     - `C`: `if nota >= 6 then "Aprobado" else "Reprobado"`
     - `D`: `("Aprobado" else "Reprobado") if nota >= 6`
   - **Respuesta correcta**: `B`
   - **Explicación**: La expresión condicional en Python sigue siempre el formato `valor_verdadero if condicion else valor_falso`.

5. **`py-u2-q5`** *(Tema: `match / case`)*
   - **Enunciado**: En un bloque `match estado:`, ¿qué hace `case activo:` si `activo` es un nombre simple sin comillas ni punto?
   - **Opciones**:
     - `A`: Compara `estado` contra una variable global llamada `activo`
     - `B`: Lanza `NameError` si `activo` no existe
     - `C`: Actúa como patrón de captura que coincide con cualquier valor y lo guarda en `activo`
     - `D`: Solo coincide si `estado` es booleano `True`
   - **Respuesta correcta**: `C`
   - **Explicación**: En `match/case`, un identificador simple sin punto es una variable de captura irrefutable que coincide con cualquier valor.

**Parte 2 — Práctica (`py-u2-p1` a `py-u2-p2`)**

1. **`py-u2-p1` — Validador de acceso con horario y respaldo**
   - **Enunciado**: Dados `usuario = ""`, `hora = 16` y `suspendido = False`, usa `or` para obtener `nombre = "Invitado"` si `usuario` está vacío, verifica si `8 <= hora <= 20` y `not suspendido`, y usa una expresión ternaria para imprimir `Invitado: Acceso permitido` o `Invitado: Acceso denegado`.
   - **Código inicial (`initialCode`)**:
```python
usuario = ""
hora = 16
suspendido = False
# Resuelve usando or, comparación encadenada, not y un ternario
```
   - **Salida esperada (`expectedOutput`)**:
```text
Invitado: Acceso permitido
```
   - **Validación**: `mustContain: [" or ", "8 <= hora <= 20", " if ", " else "]`, `mustNotContain: ["\"Invitado: Acceso permitido\""]`.
   - **Pista (`hint`)**: `nombre = usuario or "Invitado"`, luego `valido = 8 <= hora <= 20 and not suspendido` y un ternario para el estado.

2. **`py-u2-p2` — Procesador de comandos de carrito con `match / case`**
   - **Enunciado**: Dada `orden = ("agregar", "Libro", 3)`, implementa un `match orden:` que cubra:
     - `("vaciar",)` -> imprime `"Carrito vacio"`
     - `("agregar" | "quitar", item, cant) if cant <= 0` -> imprime `"Cantidad invalida"`
     - `("agregar", item, cant)` -> imprime `f"Agregado {cant}x {item}"`
     - `("quitar", item, cant)` -> imprime `f"Quitado {cant}x {item}"`
     - `_` -> imprime `"Orden desconocida"`
   - **Código inicial (`initialCode`)**:
```python
orden = ("agregar", "Libro", 3)
# Implementa match orden con patrón OR, captura y guarda
```
   - **Salida esperada (`expectedOutput`)**:
```text
Agregado 3x Libro
```
   - **Validación**: `mustContain: ["match orden:", "if cant <= 0", "|"]`, `mustNotContain: ["\"Agregado 3x Libro\""]`.
   - **Pista (`hint`)**: Escribe la rama con `if cant <= 0` antes de las ramas de `"agregar"` y `"quitar"`.


---

### Unidad 3: Bucles, iteración y comprensiones (`bucles-e-iteracion`)

**Descripción de la unidad**: Recorre secuencias y rangos numéricos con `for`, controla ciclos condicionales con `while`/`break`/`continue`/`else`, adopta funciones idiomáticas (`enumerate`, `zip`, `any`, `all`) y construye colecciones limpias mediante comprensiones.

#### Lección U3-L01: Bucle `for` y `range()`

- **Código**: `U3-L01`
- **Título**: Bucle `for` y `range()`
- **previousTitles**: `["Repetir instrucciones con for", "Estructuras de Repetición", "Definir un rango de valores", "Bucles For y Rangos", "Contar las repeticiones de un rango", "Análisis del Ciclo de Ejecución", "Reemplazar un valor durante el recorrido", "Secuencia de Desencriptación"]`
- **Duración estimada**: `20 min`
- **xpReward**: `55`
- **Prerequisito**: `Examen de la Unidad 2`

**Objetivo pedagógico**: Iterar directamente sobre secuencias (cadenas y listas), generar progresiones numéricas con `range(inicio, fin, paso)` y aplicar el patrón acumulador de sumas, conteos o cadenas.

**Contexto práctico**: Procesar renglones de un reporte, sumar montos de ventas o contar vocales en un identificador son tareas repetitivas que se resuelven con claridad recorriendo directamente cada elemento en vez de manipular contadores manuales.

**Teoría detallada**:
En Python, el bucle `for` funciona como un *for-each*: toma cada elemento de un objeto iterable (`str`, `list`, `tuple`, `range`, entre otros) y lo asigna temporalmente a la variable del bucle en cada iteración. No necesitas crear un índice `i` ni incrementarlo manualmente para recorrer una lista o una palabra.

Cuando sí necesitas una secuencia de enteros, se utiliza `range()`:
- `range(n)`: genera de `0` hasta `n - 1`.
- `range(inicio, fin)`: genera desde `inicio` (incluido) hasta `fin` (excluido).
- `range(inicio, fin, paso)`: avanza según `paso` (puede ser negativo para cuentas regresivas, por ejemplo `range(5, 0, -1)`).

Un patrón central es el **acumulador**: inicializar una variable antes del bucle (`total = 0` o `contador = 0`) y actualizarla en cada vuelta. Además, por convención de PEP 8, si repites una acción `N` veces sin usar el valor de la variable de iteración, se emplea `_` (`for _ in range(3):`).

**Comparación y errores comunes**:
- Olvidar que el segundo argumento de `range(1, 5)` es **exclusivo**: produce `1, 2, 3, 4`, sin incluir el `5`.
- Usar `range(10, 0)` sin paso negativo `-1` genera un rango vacío (0 iteraciones), porque el paso por defecto es `+1`.
- Reiniciar el acumulador (`total = 0`) *dentro* del bucle borra lo sumado en vueltas anteriores.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Inicialización**: `total = 0` se crea fuera del bucle antes de pedir el primer valor a `range(2, 9, 2)`.
2. **Paso 2 — Vuelta 1 y 2**: `n = 2` -> `total = 2`; luego `n = 4` -> `total = 6`.
3. **Paso 3 — Vuelta 3 y 4**: `n = 6` -> `total = 12`; luego `n = 8` -> `total = 20`.
4. **Paso 4 — Límite exclusivo**: El siguiente candidato (`10`) no es menor que `9`, el bucle termina y `total` conserva `20`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u3-l1-ejemplo-1` — Acumulador de múltiplos con `range` con paso**:
  Suma los números pares entre 2 y 10 inclusive avanzando de 2 en 2.
```python
suma = 0
for numero in range(2, 11, 2):
    suma += numero

print("Suma de pares:", suma)
```
  **`expectedOutput`**:
```text
Suma de pares: 30
```

- **`py-u3-l1-ejemplo-2` — Iteración directa sobre texto y cuenta regresiva**:
  Cuenta cuántas letras `"a"` aparecen en una palabra y muestra una cuenta regresiva con paso `-1`.
```python
palabra = "programacion"
conteo_a = 0
for letra in palabra:
    if letra == "a":
        conteo_a += 1

print("Letras a:", conteo_a)
for n in range(3, 0, -1):
    print(n, end=" ")
print("Despegue")
```
  **`expectedOutput`**:
```text
Letras a: 2
3 2 1 Despegue
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u3-l1-ex1` — Repetir etiqueta con `for _ in range(...)`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Ejecutar un número fijo de repeticiones usando `range()`.
   - **Enunciado**: Imprime `"Pulso OK"` exactamente 3 veces, una por línea, usando un bucle `for` con `range(3)`.
   - **Código inicial (`initialCode`)**:
```python
# Imprime "Pulso OK" 3 veces usando for y range
```
   - **Salida esperada (`expectedOutput`)**:
```text
Pulso OK
Pulso OK
Pulso OK
```
   - **Validación**: `mustContain: ["for ", "range(3)"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Escribe `for _ in range(3):` y dentro `print("Pulso OK")`.

2. **`py-u3-l1-ex2` — Iteración directa y conteo condicional sobre lista**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Recorrer elementos directamente sin índices y contar los que cumplen una condición.
   - **Enunciado**: Dada la lista `temperaturas = [18, 27, 31, 22, 29]`, recorre sus elementos directamente y cuenta cuántos superan `25`. Imprime `Dias calurosos: 3`.
   - **Código inicial (`initialCode`)**:
```python
temperaturas = [18, 27, 31, 22, 29]
calurosos = 0
# Recorre temperaturas y cuenta las mayores a 25
print(f"Dias calurosos: {calurosos}")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Dias calurosos: 3
```
   - **Validación**: `mustContain: ["for ", "in temperaturas"]`, `mustNotContain: ["range("]`.
   - **Pista (`hint`)**: Usa `for temp in temperaturas:` y suma `1` a `calurosos` si `temp > 25`.

3. **`py-u3-l1-ex3` — Corregir acumulador reiniciado y límite de `range`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar un acumulador mal ubicado y un límite exclusivo erróneo en `range`.
   - **Enunciado**: El código pretende sumar los enteros del `1` al `5` inclusive (`15`), pero imprime `4`. Corrige la ubicación de `total = 0` y el límite superior de `range` para obtener `15`.
   - **Código inicial (`initialCode`)**:
```python
for n in range(1, 5):
    total = 0
    total += n
print(total)
```
   - **Salida esperada (`expectedOutput`)**:
```text
15
```
   - **Validación**: `mustContain: ["range(1, 6)"]`, `mustNotContain: ["15"]`.
   - **Pista (`hint`)**: Mueve `total = 0` antes del `for` y cambia el fin de `range(1, 5)` a `6`.

4. **`py-u3-l1-ex4` — Tabla de cuenta regresiva con paso negativo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `range` descendente con paso `-2`, lógica condicional dentro del bucle y formato en una línea.
   - **Enunciado**: Recorre desde `10` hasta `2` bajando de `2` en `2` usando `range(10, 1, -2)`. En cada paso imprime el número, excepto cuando sea `6` que debes imprimir `"MITAD"`. Todo en líneas separadas.
   - **Código inicial (`initialCode`)**:
```python
# Recorre 10, 8, 6, 4, 2 y reemplaza 6 por "MITAD"
```
   - **Salida esperada (`expectedOutput`)**:
```text
10
8
MITAD
4
2
```
   - **Validación**: `mustContain: ["range(10, 1, -2)", "if " ]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Dentro de `for n in range(10, 1, -2):`, usa `if n == 6: print("MITAD")` y `else: print(n)`.

---

#### Lección U3-L02: Bucle `while`, `break`, `continue` y `else` en bucles

- **Código**: `U3-L02`
- **Título**: Bucle `while`, `break`, `continue` y `else` en bucles
- **previousTitles**: `["Repetir mientras se cumpla una condición", "Bucles While", "Salir de un bucle con break", "Control de Bucle: Break", "Saltar una iteración con continue", "Control de Bucle: Continue"]`
- **Duración estimada**: `20 min`
- **xpReward**: `60`
- **Prerequisito**: `U3-L01`

**Objetivo pedagógico**: Escribir bucles `while` convergentes que actualicen su condición, controlar el flujo con `break` y `continue`, y entender cuándo se ejecuta la cláusula `else` al terminar un bucle sin interrupciones.

**Contexto práctico**: Cuando no conoces de antemano cuántas iteraciones tomará alcanzar un objetivo —como simular pagos hasta saldar una deuda, buscar un primer elemento sospechoso o aplicar un límite máximo de reintentos— necesitas `while` y sentencias de control fino.

**Teoría detallada**:
El bucle `while condicion:` repite su cuerpo mientras `condicion` permanezca verdadera. A diferencia de `for`, eres responsable de modificar dentro del bucle las variables de la condición para garantizar que termine; de lo contrario crearás un bucle infinito. Un buen patrón de seguridad es incluir un contador máximo de pasos.

Dentro de `for` o `while`:
- `break` detiene inmediatamente el bucle actual y salta a la instrucción siguiente fuera del bucle.
- `continue` abandona solo la iteración en curso y regresa a evaluar la cabecera del bucle (cuidado en `while`: asegúrate de actualizar el contador *antes* de `continue`!).

Una joya idiomática de Python es el **`else` en bucles**: el bloque `else:` tras un `for` o `while` se ejecuta **únicamente si el bucle terminó de forma natural** (sin haber ejecutado `break`). Resulta ideal para búsquedas: si encuentras el objetivo haces `break`; si recorres todo sin hallarlo, el `else` maneja el caso "no encontrado" sin necesidad de banderas booleanas auxiliares.

**Comparación y errores comunes**:
- Ejecutar `continue` en un `while` *antes* de incrementar el índice (`i += 1`) provoca un bucle infinito porque `i` queda atascado en el mismo valor.
- Confundir cuándo corre `else` en un bucle: NO corre "si el bucle no entró", sino "si el bucle no se rompió con `break`".
- Usar `while True:` sin una condición de salida garantizada por `break` o límite de iteraciones bloquea el programa.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Iteración con filtro (`continue`)**: En una lista de lecturas, al hallar `-1` (`continue`), se salta el procesamiento y vuelve al encabezado del bucle.
2. **Paso 2 — Parada temprana (`break`)**: Al encontrar la lectura buscada, `break` aborta el resto del recorrido.
3. **Paso 3 — Sin `break` -> `else`**: Si la lista completa termina sin ejecutar `break`, Python entra al bloque `else:` del bucle.
4. **Paso 4 — Convergencia en `while`**: `saldo -= cuota` acerca `saldo` a `0` en cada paso hasta que `saldo > 0` es `False`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u3-l2-ejemplo-1` — Simulación convergente con `while` y límite seguro**:
  Reduce una deuda en cuotas fijas mientras quede saldo y registra cuántas cuotas fueron necesarias.
```python
saldo = 100
cuota = 35
pagos = 0

while saldo > 0:
    saldo -= cuota
    pagos += 1

print(f"Pagos: {pagos} | Saldo final: {max(0, saldo)}")
```
  **`expectedOutput`**:
```text
Pagos: 3 | Saldo final: 0
```

- **`py-u3-l2-ejemplo-2` — Búsqueda con `break`, salto con `continue` y `for...else`**:
  Omite valores vacíos con `continue` y detecta si existe algún código de error sin usar bandera auxiliar.
```python
codigos = ["", "OK", "WARN", "ERR-500", "OK"]

for codigo in codigos:
    if not codigo:
        continue
    if codigo.startswith("ERR"):
        print("Fallo detectado:", codigo)
        break
else:
    print("Sin fallos")
```
  **`expectedOutput`**:
```text
Fallo detectado: ERR-500
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u3-l2-ex1` — Duplicar hasta superar un umbral con `while`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Construir un `while` convergente con contador de pasos.
   - **Enunciado**: Comienza con `valor = 3` y `pasos = 0`. Mientras `valor < 40`, duplica `valor` (`*= 2`) e incrementa `pasos` en `1`. Al salir del bucle imprime `Valor: 48 | Pasos: 4`.
   - **Código inicial (`initialCode`)**:
```python
valor = 3
pasos = 0
# Duplica valor mientras sea menor que 40
print(f"Valor: {valor} | Pasos: {pasos}")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Valor: 48 | Pasos: 4
```
   - **Validación**: `mustContain: ["while ", "*= 2"]`, `mustNotContain: ["48"]`.
   - **Pista (`hint`)**: `while valor < 40:` actualiza tanto `valor` como `pasos` en cada vuelta.

2. **`py-u3-l2-ex2` — Saltar negativos y detenerse en un tope**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `continue` (para ignorar datos inválidos) y `break` (para detener al alcanzar un centinela).
   - **Enunciado**: Recorre `movimientos = [10, -5, 20, 999, 50]`. Ignora los valores negativos con `continue`, detente inmediatamente con `break` si aparece `999`, y suma los válidos en `total`. Imprime `Total: 30`.
   - **Código inicial (`initialCode`)**:
```python
movimientos = [10, -5, 20, 999, 50]
total = 0
# Usa continue para negativos y break para 999
print(f"Total: {total}")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Total: 30
```
   - **Validación**: `mustContain: ["continue", "break"]`, `mustNotContain: ["30"]`.
   - **Pista (`hint`)**: Comprueba `if m == 999: break` y `if m < 0: continue` antes de hacer `total += m`.

3. **`py-u3-l2-ex3` — Depurar `continue` atrapado en un `while`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Prevenir bucles infinitos moviendo la actualización del contador antes de `continue`.
   - **Enunciado**: El siguiente bucle `while` intenta imprimir los números del `1` al `5` saltando el `3`, pero tal como está escrito quedaría infinito al llegar a `3`. Corrígelo (sin cambiar el `while`) para imprimir `1`, `2`, `4`, `5` en líneas separadas.
   - **Código inicial (`initialCode`)**:
```python
n = 0
while n < 5:
    if n + 1 == 3:
        continue
    n += 1
    print(n)
```
   - **Salida esperada (`expectedOutput`)**:
```text
1
2
4
5
```
   - **Validación**: `mustContain: ["while ", "continue", "n += 1"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Incrementa `n += 1` al inicio del cuerpo del `while`, antes del `if n == 3: continue`.

4. **`py-u3-l2-ex4` — Detector de número primo con `for...else`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Utilizar `for...else` junto a `break` para eliminar banderas booleanas redundantes.
   - **Enunciado**: Evalúa `candidato = 29` probando divisores en `range(2, candidato)`. Si encuentras un divisor exacto (`candidato % d == 0`), imprime `"Compuesto"` y usa `break`. Usa la cláusula `else:` del `for` para imprimir `"Primo"` cuando ningún divisor rompa el bucle.
   - **Código inicial (`initialCode`)**:
```python
candidato = 29
# Usa for ... break ... else para verificar si es Primo o Compuesto
```
   - **Salida esperada (`expectedOutput`)**:
```text
Primo
```
   - **Validación**: `mustContain: ["for ", "break", "else:"]`, `mustNotContain: ["es_primo"]`.
   - **Pista (`hint`)**: Alinea `else:` al mismo nivel que `for`, no dentro del `if`.

---

#### Lección U3-L03: `enumerate()`, `zip()`, `any()` y `all()`

- **Código**: `U3-L03`
- **Título**: `enumerate()`, `zip()`, `any()` y `all()`
- **previousTitles**: `[]`
- **Duración estimada**: `20 min`
- **xpReward**: `65`
- **Prerequisito**: `U3-L02`

**Objetivo pedagógico**: Sustituir el patrón manual `range(len(lista))` por las funciones integradas `enumerate()` y `zip()`, y validar predicados sobre colecciones completas de forma concisa con `any()` y `all()`.

**Contexto práctico**: Al mostrar filas numeradas en un listado, combinar columnas paralelas de nombres y puntajes, o verificar si todos los campos son válidos y si existe alguna alerta activa, Python ofrece herramientas integradas más seguras y expresivas que los índices manuales.

**Teoría detallada**:
Un anti-patrón frecuente al llegar desde otros lenguajes es escribir `for i in range(len(items)):`. En Python existen alternativas más limpias:
- **`enumerate(iterable, start=0)`**: entrega pares `(indice, elemento)` en cada iteración. Con `start=1`, numera directamente desde 1 para listas legibles por humanos.
- **`zip(seq1, seq2, ...)`**: empareja elementos en la misma posición de dos o más secuencias hasta que se agote la más corta (o exige igual longitud con `strict=True` desde Python 3.10).
- **`any(iterable)`**: devuelve `True` si **al menos un** elemento es *truthy*, deteniéndose en el primero verdadero (cortocircuito). En una colección vacía devuelve `False`.
- **`all(iterable)`**: devuelve `True` si **todos** los elementos son *truthy*, deteniéndose en el primero falso. En una colección vacía devuelve `True` (verdad vacua).

**Comparación y errores comunes**:
- `zip([1, 2, 3], ["a", "b"])` sin `strict=True` descarta silenciosamente el `3` sin lanzar error; usa `strict=True` cuando las longitudes deban coincidir.
- Olvidar desempaquetar en `for idx, val in enumerate(datos):` hace que la variable reciba una tupla `(0, dato)` completa.
- `all([])` devuelve `True`: si una lista vacía debe rechazarse, valida primero `bool(datos) and all(...)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `enumerate(..., start=1)`**: De `["pan", "leche"]` genera `(1, "pan")` y `(2, "leche")` sin contador extra.
2. **Paso 2 — `zip(nombres, notas)`**: Alinea índice 0 con índice 0 (`("Ada", 9)`), luego índice 1 con índice 1 (`("Lin", 8)`).
3. **Paso 3 — Cortocircuito en `any()`**: Evalúa `[False, True, False]`; al ver `True` en posición 1 retorna `True` sin leer el resto.
4. **Paso 4 — Cortocircuito en `all()`**: Evalúa `[True, False, True]`; al ver `False` en posición 1 retorna `False` de inmediato.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u3-l3-ejemplo-1` — Listado numerado con `enumerate` y emparejamiento con `zip`**:
  Genera un podio combinando dos listas paralelas y numerando desde `1`.
```python
corredores = ["Luz", "Max", "Sol"]
tiempos = [11.4, 11.9, 12.2]

for puesto, (nombre, tiempo) in enumerate(zip(corredores, tiempos), start=1):
    print(f"#{puesto} {nombre}: {tiempo}s")
```
  **`expectedOutput`**:
```text
#1 Luz: 11.4s
#2 Max: 11.9s
#3 Sol: 12.2s
```

- **`py-u3-l3-ejemplo-2` — Validación rápida con `all()` y `any()`**:
  Comprueba si todos los módulos aprobaron la verificación mínima y si alguno superó el nivel excelente.
```python
puntajes = [75, 82, 94, 70]

todos_aprobados = all(p >= 70 for p in puntajes)
alguno_destacado = any(p >= 90 for p in puntajes)

print("Todos aprobados:", todos_aprobados)
print("Alguno destacado:", alguno_destacado)
```
  **`expectedOutput`**:
```text
Todos aprobados: True
Alguno destacado: True
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u3-l3-ex1` — Numerar tareas desde 1 con `enumerate()`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Desempaquetar índice y valor con `enumerate(..., start=1)`.
   - **Enunciado**: Dada `tareas = ["Revisar PR", "Correr tests", "Desplegar"]`, imprímelas numeradas desde `1` en formato `1. Revisar PR`.
   - **Código inicial (`initialCode`)**:
```python
tareas = ["Revisar PR", "Correr tests", "Desplegar"]
# Usa enumerate con start=1
```
   - **Salida esperada (`expectedOutput`)**:
```text
1. Revisar PR
2. Correr tests
3. Desplegar
```
   - **Validación**: `mustContain: ["enumerate(", "start=1"]`, `mustNotContain: ["range(len("]`.
   - **Pista (`hint`)**: `for numero, tarea in enumerate(tareas, start=1):`.

2. **`py-u3-l3-ex2` — Calcular subtotal de carrito con `zip()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar dos listas paralelas con `zip()` para operar pares correspondientes.
   - **Enunciado**: Dadas `precios = [10, 25, 8]` y `cantidades = [2, 1, 3]`, usa `zip()` para acumular el costo total y mostrar `Total carrito: $69`.
   - **Código inicial (`initialCode`)**:
```python
precios = [10, 25, 8]
cantidades = [2, 1, 3]
total = 0
# Suma precio * cantidad usando zip()
print(f"Total carrito: ${total}")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Total carrito: $69
```
   - **Validación**: `mustContain: ["zip("]`, `mustNotContain: ["range("]`.
   - **Pista (`hint`)**: Recorre `for precio, cant in zip(precios, cantidades):` y suma `precio * cant`.

3. **`py-u3-l3-ex3` — Corregir verdad vacua de `all([])` en lista vacía**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Manejar el caso borde de una lista vacía al validar con `all()`.
   - **Enunciado**: El código pretende verificar que la lista `lecturas = []` no esté vacía **y** que todas sus lecturas sean positivas (`> 0`). Actualmente imprime `True` por la verdad vacua de `all([])`. Corrígelo para que imprima `False`.
   - **Código inicial (`initialCode`)**:
```python
lecturas = []
valido = all(x > 0 for x in lecturas)
print(valido)
```
   - **Salida esperada (`expectedOutput`)**:
```text
False
```
   - **Validación**: `mustContain: ["all(", "bool("]`, `mustNotContain: ["valido = False"]`.
   - **Pista (`hint`)**: Combina `bool(lecturas) and all(x > 0 for x in lecturas)` (o `len(lecturas) > 0 and ...`).

4. **`py-u3-l3-ex4` — Auditoría de inventario paralelo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `zip()`, `any()` y `all()` sobre datos paralelos.
   - **Enunciado**: Tienes `productos = ["Lapiz", "Goma", "Regla"]` y `stock = [12, 0, 5]`. Primero imprime usando `any()` si hay algún producto agotado (`stock == 0`) con `Hay agotados: True`. Luego imprime usando `all()` si todos tienen al menos `1` unidad (`Stock completo: False`), y finalmente lista con `zip` y `enumerate(..., start=1)` solo los que tienen stock positivo (`> 0`).
   - **Código inicial (`initialCode`)**:
```python
productos = ["Lapiz", "Goma", "Regla"]
stock = [12, 0, 5]
# Verifica agotados con any(), completo con all() y lista los disponibles
```
   - **Salida esperada (`expectedOutput`)**:
```text
Hay agotados: True
Stock completo: False
1. Lapiz (12)
3. Regla (5)
```
   - **Validación**: `mustContain: ["any(", "all(", "enumerate(", "zip("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Envuelve `zip(productos, stock)` dentro de `enumerate(..., start=1)` y filtra con `if cantidad > 0:`.

---

#### Lección U3-L04: Comprensiones de listas, conjuntos y diccionarios

- **Código**: `U3-L04`
- **Título**: Comprensiones de listas, conjuntos y diccionarios
- **previousTitles**: `["Crear una lista con una comprensión", "Comprensión de Listas"]`
- **Duración estimada**: `25 min`
- **xpReward**: `70`
- **Prerequisito**: `U3-L03`

**Objetivo pedagógico**: Construir listas, conjuntos y diccionarios de forma declarativa y concisa mediante comprensiones con transformación, filtrado y lógica condicional, manteniendo alta legibilidad.

**Contexto práctico**: Transformar registros crudos en listas limpias, extraer categorías únicas en un conjunto o indexar datos por clave en un diccionario son operaciones diarias en análisis de datos y backend. Las comprensiones sustituyen varios pasos de `.append()` por una única expresión clara.

**Teoría detallada**:
Una **comprensión** describe *qué* colección construir a partir de un iterable existente:
- **Lista**: `[expresion for item in iterable if condicion]`
- **Conjunto (`set`)**: `{expresion for item in iterable if condicion}` (elimina duplicados automáticamente)
- **Diccionario (`dict`)**: `{clave: valor for item in iterable if condicion}`

Cuando deseas elegir entre dos transformaciones según una condición (en lugar de filtrar elementos), el ternario va *antes* del `for`:
`[x * 2 if x > 0 else 0 for x in datos]`.
En cambio, un `if` *después* del `for` filtra qué elementos entran al resultado.

Regla de oro de legibilidad: si una comprensión requiere más de dos `for` o lógica anidada compleja, es mejor escribir un bucle `for` tradicional o extraer una función auxiliar.

**Comparación y errores comunes**:
- Escribir `{}` vacío crea un **diccionario** vacío, no un conjunto vacío (para un `set` vacío usa `set()`).
- Poner el `if ... else ...` al final (`[x for x in nums if x > 0 else 0]`) es `SyntaxError`: el `if` final solo filtra, no lleva `else`.
- Imprimir directamente un `set` no garantiza orden fijo entre ejecuciones en distintos procesos; en pruebas deterministas conviene convertirlo con `sorted(...)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Fuente**: Entra `nums = [-2, 1, 2, 3, 2]`.
2. **Paso 2 — Filtro `if n > 0`**: Descarta `-2`, dejando avanzar `1, 2, 3, 2`.
3. **Paso 3 — Transformación**: En `{n * 10 for n in nums if n > 0}`, calcula `10, 20, 30, 20`.
4. **Paso 4 — Deduplicación de `set`**: El conjunto descarta el `20` repetido y conserva `{10, 20, 30}` (mostrado ordenado `[10, 20, 30]`).

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u3-l4-ejemplo-1` — Comprensión de lista con transformación y filtro vs ternario**:
  Compara filtrar pares al cuadrado frente a etiquetar todos los elementos con un ternario.
```python
numeros = [1, 2, 3, 4, 5]
pares_cuadrados = [n ** 2 for n in numeros if n % 2 == 0]
etiquetas = ["par" if n % 2 == 0 else "impar" for n in numeros]

print(pares_cuadrados)
print(etiquetas)
```
  **`expectedOutput`**:
```text
[4, 16]
['impar', 'par', 'impar', 'par', 'impar']
```

- **`py-u3-l4-ejemplo-2` — Comprensión de conjunto y de diccionario**:
  Extrae iniciales únicas limpias y construye un índice nombre -> longitud.
```python
nombres = [" ada ", "alan", "arturo", "elena"]
iniciales = {n.strip()[0].upper() for n in nombres}
longitudes = {n.strip().title(): len(n.strip()) for n in nombres}

print(sorted(iniciales))
print(longitudes)
```
  **`expectedOutput`**:
```text
['A', 'E']
{'Ada': 3, 'Alan': 4, 'Arturo': 6, 'Elena': 5}
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u3-l4-ex1` — Filtrar y limpiar etiquetas en una lista**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir una comprensión de lista con transformación y filtro `if`.
   - **Enunciado**: Dada `entradas = ["  sol ", "", "  LUNA", " ", "mar"]`, crea `limpias` usando una comprensión de lista que quite espacios y pase a minúsculas únicamente los elementos que no queden vacíos tras `.strip()`. Imprime `limpias`.
   - **Código inicial (`initialCode`)**:
```python
entradas = ["  sol ", "", "  LUNA", " ", "mar"]
# Usa una comprensión de lista
limpias = []
print(limpias)
```
   - **Salida esperada (`expectedOutput`)**:
```text
['sol', 'luna', 'mar']
```
   - **Validación**: `mustContain: ["[", "for ", "if ", ".strip()"]`, `mustNotContain: [".append("]`.
   - **Pista (`hint`)**: `[e.strip().lower() for e in entradas if e.strip()]`.

2. **`py-u3-l4-ex2` — Índice de precios con comprensión de diccionario**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Construir un diccionario desde dos listas con `zip()` dentro de una comprensión.
   - **Enunciado**: Dadas `frutas = ["pera", "uva", "kiwi"]` y `precios = [3, 5, 4]`, usa una comprensión de diccionario con `zip()` para crear `catalogo` con precios con `+1` de recargo. Imprime `catalogo`.
   - **Código inicial (`initialCode`)**:
```python
frutas = ["pera", "uva", "kiwi"]
precios = [3, 5, 4]
# Crea catalogo sumando 1 a cada precio
catalogo = {}
print(catalogo)
```
   - **Salida esperada (`expectedOutput`)**:
```text
{'pera': 4, 'uva': 6, 'kiwi': 5}
```
   - **Validación**: `mustContain: ["{", ":", "for ", "zip("]`, `mustNotContain: ["4, 'uva'"]`.
   - **Pista (`hint`)**: `{f: p + 1 for f, p in zip(frutas, precios)}`.

3. **`py-u3-l4-ex3` — Corregir posición de `if/else` y llaves de `set`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Distinguir sintaxis de ternario en comprensiones frente a filtro y extraer un conjunto único ordenado.
   - **Enunciado**: El código pretende reemplazar los negativos en `datos = [-3, 4, -1, 4, 2]` por `0` (manteniendo los positivos) usando una comprensión de lista, y luego obtener los valores únicos ordenados mediante una comprensión de `set`. Corrige los errores de sintaxis.
   - **Código inicial (`initialCode`)**:
```python
datos = [-3, 4, -1, 4, 2]
ajustados = [n for n in datos if n > 0 else 0]
unicos = [n for n in ajustados]
print(ajustados)
print(sorted(unicos))
```
   - **Salida esperada (`expectedOutput`)**:
```text
[0, 4, 0, 4, 2]
[0, 2, 4]
```
   - **Validación**: `mustContain: ["if n > 0 else 0 for", "{", "}"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Mueve `n if n > 0 else 0` antes del `for`, y cambia `[...]` de `unicos` por `{...}`.

4. **`py-u3-l4-ex4` — Resumen de aprobados con las tres comprensiones**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Elegir entre comprensión de diccionario, conjunto y lista sobre una misma fuente.
   - **Enunciado**: Tienes `registros = [("Ana", 85), ("Luis", 55), ("Eva", 92), ("Ana", 90)]`.
     1. Crea un diccionario `aprobados` con los alumnos que sacaron `>= 70` (al repetirse `"Ana"`, quedará su último puntaje `90`).
     2. Crea un conjunto `nombres_unicos` con todos los nombres en mayúsculas e imprímelo con `sorted(...)`.
     Imprime `aprobados` en la primera línea y `sorted(nombres_unicos)` en la segunda.
   - **Código inicial (`initialCode`)**:
```python
registros = [("Ana", 85), ("Luis", 55), ("Eva", 92), ("Ana", 90)]
# Construye aprobados (dict) y nombres_unicos (set)
```
   - **Salida esperada (`expectedOutput`)**:
```text
{'Ana': 90, 'Eva': 92}
['ANA', 'EVA', 'LUIS']
```
   - **Validación**: `mustContain: ["{", "for ", "if ", "sorted("]`, `mustNotContain: [".append(", ".add("]`.
   - **Pista (`hint`)**: `{nombre: nota for nombre, nota in registros if nota >= 70}` y `{nombre.upper() for nombre, _ in registros}`.

---

#### Examen de la Unidad 3: Dominio de bucles, iteración y comprensiones

- **Código**: `EXAM-U3`
- **Título**: Examen de la Unidad 3: Bucles, iteración y comprensiones
- **Descripción**: Evalúa `for`/`range()`, `while`, `break`/`continue`/`else`, `enumerate`/`zip`/`any`/`all` y comprensiones. Aprobar este examen otorga **140 XP** y desbloquea la **Unidad 4**.
- **xpReward**: `140`
- **passingScore**: `70`

**Parte 1 — Teoría (`py-u3-q1` a `py-u3-q5`)**

1. **`py-u3-q1`** *(Tema: `range()` con paso negativo)*
   - **Enunciado**: ¿Qué valores genera `list(range(6, 0, -2))`?
   - **Opciones**:
     - `A`: `[6, 4, 2, 0]`
     - `B`: `[6, 4, 2]`
     - `C`: `[4, 2, 0]`
     - `D`: `[]`
   - **Respuesta correcta**: `B`
   - **Explicación**: `range(6, 0, -2)` comienza en `6`, avanza de `-2` en `-2` y se detiene antes de alcanzar o cruzar el límite `0`.

2. **`py-u3-q2`** *(Tema: `else` en bucles)*
   - **Enunciado**: ¿Cuándo se ejecuta el bloque `else:` asociado a un bucle `for`?
   - **Opciones**:
     - `A`: Únicamente si el bucle terminó todas sus iteraciones sin ejecutar `break`
     - `B`: Solo si el iterable estaba vacío y no hubo iteraciones
     - `C`: Siempre, después de terminar el bucle aunque haya habido `break`
     - `D`: Solo cuando se ejecuta `continue` en la última vuelta
   - **Respuesta correcta**: `A`
   - **Explicación**: La cláusula `else` de un bucle corre cuando el ciclo finaliza naturalmente sin interrupción por `break`.

3. **`py-u3-q3`** *(Tema: `zip()` y `enumerate()`)*
   - **Enunciado**: ¿Qué imprime el siguiente código?
   - **codeSnippet**:
```python
letras = ["a", "b", "c"]
nums = [10, 20]
print(list(zip(letras, nums)))
```
   - **Opciones**:
     - `A`: `[('a', 10), ('b', 20), ('c', None)]`
     - `B`: `ValueError`
     - `C`: `[('a', 10), ('b', 20)]`
     - `D`: `[(0, 'a', 10), (1, 'b', 20)]`
   - **Respuesta correcta**: `C`
   - **Explicación**: Por defecto, `zip()` se detiene al agotar el iterable más corto (`nums`, de longitud 2).

4. **`py-u3-q4`** *(Tema: `any()` y `all()`)*
   - **Enunciado**: ¿Qué devuelve `all([])` y `any([])` respectivamente en Python?
   - **Opciones**:
     - `A`: `False` y `False`
     - `B`: `True` y `True`
     - `C`: `False` y `True`
     - `D`: `True` y `False`
   - **Respuesta correcta**: `D`
   - **Explicación**: En un iterable vacío no hay ningún elemento falso (`all([])` es `True` por verdad vacua) y tampoco hay ningún elemento verdadero (`any([])` es `False`).

5. **`py-u3-q5`** *(Tema: Comprensiones)*
   - **Enunciado**: ¿Cuál es la forma sintácticamente correcta para reemplazar valores negativos por `0` dentro de una comprensión de lista?
   - **Opciones**:
     - `A`: `[x if x >= 0 else 0 for x in lista]`
     - `B`: `[x for x in lista if x >= 0 else 0]`
     - `C`: `{x if x >= 0 else 0 for x in lista}`
     - `D`: `[for x in lista: x if x >= 0 else 0]`
   - **Respuesta correcta**: `A`
   - **Explicación**: Cuando se usa una expresión condicional `if...else` para transformar cada elemento, esta precede al `for`; además, los corchetes `[...]` producen una lista.

**Parte 2 — Práctica (`py-u3-p1` a `py-u3-p2`)**

1. **`py-u3-p1` — Reporte de asistencia con `zip`, `enumerate` y `all`**
   - **Enunciado**: Dadas `estudiantes = ["Ana", "Leo", "Sol"]` y `asistencias = [80, 95, 65]`, verifica con `all()` si todos alcanzan `>= 75` (`Todos cumplen: False`), y luego imprime numerados desde `1` con `enumerate` y `zip` solo a quienes cumplen `>= 75` en formato `1. Ana (80%)`.
   - **Código inicial (`initialCode`)**:
```python
estudiantes = ["Ana", "Leo", "Sol"]
asistencias = [80, 95, 65]
# Verifica con all() y lista los aprobados con enumerate + zip
```
   - **Salida esperada (`expectedOutput`)**:
```text
Todos cumplen: False
1. Ana (80%)
2. Leo (95%)
```
   - **Validación**: `mustContain: ["all(", "enumerate(", "zip("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `enumerate(zip(estudiantes, asistencias), start=1)` mantiene el índice de cada par.

2. **`py-u3-p2` — Procesador de lotes con `while`, `continue` y comprensiones**
   - **Enunciado**: Tienes `lote = [4, -2, 7, 0, 10]`. Usa un bucle `while` con índice para sumar únicamente los positivos y detenerte si encuentras `0` (`break`) o saltar negativos (`continue`). Luego crea con una comprensión de lista los cuadrados de los elementos positivos de `lote` (`[16, 49, 100]`). Imprime la suma (`11`) y la lista en dos líneas.
   - **Código inicial (`initialCode`)**:
```python
lote = [4, -2, 7, 0, 10]
# Recorre con while usando continue/break para sumar hasta el 0, y usa comprensión para los cuadrados positivos
```
   - **Salida esperada (`expectedOutput`)**:
```text
11
[16, 49, 100]
```
   - **Validación**: `mustContain: ["while ", "continue", "break", "["]`, `mustNotContain: ["11"]`.
   - **Pista (`hint`)**: En el `while`, incrementa el índice antes de `continue` para evitar un ciclo infinito; en la comprensión filtra con `if x > 0`.

---

### Unidad 4: Funciones, alcance y composición (`funciones-y-alcance`)

**Descripción de la unidad**: Encapsula lógica reutilizable mediante funciones con `return`, anotaciones de tipo y docstrings; domina parámetros por defecto seguros, `*args`/`**kwargs`, el modelo de alcance LEGB, closures, lambdas, recursividad y funciones de orden superior.

#### Lección U4-L01: Definición de funciones, `return` y múltiples retornos

- **Código**: `U4-L01`
- **Título**: Definición de funciones, `return` y múltiples retornos
- **previousTitles**: `["Agrupar instrucciones en una función", "Código Modular", "Definir y llamar funciones", "Definiendo Funciones", "Recibir datos con parámetros", "Parámetros y Argumentos", "Devolver un resultado", "Devolver Datos"]`
- **Duración estimada**: `20 min`
- **xpReward**: `75`
- **Prerequisito**: `Examen de la Unidad 3`

**Objetivo pedagógico**: Diseñar funciones puras y reutilizables con `def`, distinguir entre imprimir y devolver (`return`), devolver múltiples valores mediante tuplas implícitas, y documentar firmas con *type hints* y *docstrings*.

**Contexto práctico**: En cualquier aplicación real, una función que calcula impuestos o divide totales no debería imprimir directamente en pantalla: debe devolver el resultado para que otras partes del sistema puedan probarlo, guardarlo o formatearlo.

**Teoría detallada**:
Una función se define con `def nombre(parametros):`. Su primera línea de cadena literal opcional es un **docstring** (`"""Describe qué hace la función."""`), accesible por herramientas de ayuda y documentación. Desde Python 3.5+, se recomienda añadir **type hints** en firma y retorno (por ejemplo `def sumar(a: int, b: int) -> int:`) para comunicar los tipos esperados sin afectar la ejecución dinámica.

La sentencia `return` finaliza inmediatamente la ejecución de la función y entrega un valor al punto de llamada. Si una función llega al final sin `return` (o usa `return` vacío), devuelve implícitamente `None`.

Para devolver varios resultados relacionados, Python permite separarlos por comas: `return minimo, maximo`. En realidad devuelve una **tupla** `(minimo, maximo)`, que quien llama puede desempaquetar directamente en dos variables: `lo, hi = extremos(datos)`.

**Comparación y errores comunes**:
- Confundir `print(resultado)` con `return resultado`: si solo imprimes dentro de la función y asignas `x = mi_func()`, `x` valdrá `None`.
- Escribir código después de `return` dentro de la misma rama: nunca se ejecuta (código inalcanzable).
- Desempaquetar en distinto número de variables (`a, b = f()` cuando `f` devuelve 3 valores) lanza `ValueError`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Definición (`def`)**: Python registra el objeto función `resumen` en memoria sin ejecutar su cuerpo.
2. **Paso 2 — Llamada y marco**: `lo, hi = resumen([4, 9, 2])` crea un marco local con `datos = [4, 9, 2]`.
3. **Paso 3 — Empaquetado de retorno**: `return min(datos), max(datos)` crea la tupla `(2, 9)` y destruye el marco local.
4. **Paso 4 — Desempaquetado**: `lo` recibe `2` y `hi` recibe `9` en el ámbito llamador.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u4-l1-ejemplo-1` — Función tipada con docstring y `return`**:
  Calcula el área de un triángulo devolviendo un `float` reutilizable.
```python
def area_triangulo(base: float, altura: float) -> float:
    """Devuelve el area de un triangulo a partir de base y altura."""
    return (base * altura) / 2


resultado = area_triangulo(10, 5)
print(f"Area: {resultado}")
```
  **`expectedOutput`**:
```text
Area: 25.0
```

- **`py-u4-l1-ejemplo-2` — Múltiples valores de retorno y desempaquetado**:
  Devuelve cociente y residuo en una sola llamada y los desempaqueta.
```python
def dividir_con_resto(dividendo: int, divisor: int) -> tuple[int, int]:
    """Retorna cociente entero y residuo."""
    return dividendo // divisor, dividendo % divisor


cociente, resto = dividir_con_resto(17, 5)
print(f"Cociente={cociente}, Resto={resto}")
```
  **`expectedOutput`**:
```text
Cociente=3, Resto=2
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u4-l1-ex1` — Función de conversión con `return` y type hints**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Definir una función con anotaciones de tipo y devolver un valor numérico.
   - **Enunciado**: Define `celsius_a_fahrenheit(c: float) -> float` que devuelva `c * 9 / 5 + 32`. Llámala con `25` e imprime el resultado.
   - **Código inicial (`initialCode`)**:
```python
def celsius_a_fahrenheit(c: float) -> float:
    """Convierte grados Celsius a Fahrenheit."""
    pass


print(celsius_a_fahrenheit(25))
```
   - **Salida esperada (`expectedOutput`)**:
```text
77.0
```
   - **Validación**: `mustContain: ["return ", "def celsius_a_fahrenheit"]`, `mustNotContain: ["77.0"]`; nota `hiddenValidation`: verifica la función con llamadas adicionales como `0` (`32.0`) y `100` (`212.0`).
   - **Pista (`hint`)**: Reemplaza `pass` por `return c * 9 / 5 + 32`.

2. **`py-u4-l1-ex2` — Devolver dos valores y desempaquetarlos**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Retornar múltiples valores como tupla implícita y desempaquetar la llamada.
   - **Enunciado**: Implementa `estadisticas(numeros: list[int]) -> tuple[int, int]` para que devuelva el menor y el mayor de la lista. Luego desempaqueta el resultado para `[14, 3, 27, 8]` e imprime `Min: 3 | Max: 27`.
   - **Código inicial (`initialCode`)**:
```python
def estadisticas(numeros: list[int]) -> tuple[int, int]:
    # Devuelve el menor y el mayor
    pass


# Llama, desempaqueta en minimo, maximo e imprime
```
   - **Salida esperada (`expectedOutput`)**:
```text
Min: 3 | Max: 27
```
   - **Validación**: `mustContain: ["return ", "min(", "max("]`, `mustNotContain: ["\"Min: 3"]`.
   - **Pista (`hint`)**: Usa `return min(numeros), max(numeros)` y desempaqueta con `minimo, maximo = estadisticas([14, 3, 27, 8])`.

3. **`py-u4-l1-ex3` — Corregir función que imprime pero devuelve `None`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Distinguir entre efecto visual (`print`) y valor de retorno (`return`), además de manejar retorno temprano.
   - **Enunciado**: El código pretende duplicar un precio con IVA (21 %), pero falla con `TypeError` porque `aplicar_iva` imprime en vez de retornar. Corrige `aplicar_iva` para que devuelva el monto y asegúrate de retornar `0.0` tempranamente si `precio <= 0`.
   - **Código inicial (`initialCode`)**:
```python
def aplicar_iva(precio: float) -> float:
    print(round(precio * 1.21, 2))


total = aplicar_iva(100) + aplicar_iva(0)
print(total)
```
   - **Salida esperada (`expectedOutput`)**:
```text
121.0
```
   - **Validación**: `mustContain: ["return ", "if precio <= 0:"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Agrega `if precio <= 0: return 0.0` y cambia `print(...)` dentro de la función por `return round(precio * 1.21, 2)`.

4. **`py-u4-l1-ex4` — Normalizador de nombre completo en dos retornos**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Componer funciones pequeñas donde una usa el retorno de otra.
   - **Enunciado**: Crea `separar_nombre(completo: str) -> tuple[str, str]` que limpie espacios, capitalice con `.title()` y devuelva `(nombre, apellido)` usando `.split()`. Crea otra función `iniciales(nombre: str, apellido: str) -> str` que devuelva `"A.L."` para `"Ada"` y `"Lovelace"`. Pruébalo con `"  ada lovelace  "` e imprime `Ada Lovelace (A.L.)`.
   - **Código inicial (`initialCode`)**:
```python
def separar_nombre(completo: str) -> tuple[str, str]:
    pass


def iniciales(nombre: str, apellido: str) -> str:
    pass


# Combina ambas funciones para "  ada lovelace  "
```
   - **Salida esperada (`expectedOutput`)**:
```text
Ada Lovelace (A.L.)
```
   - **Validación**: `mustContain: ["def separar_nombre", "def iniciales", "return "]`, `mustNotContain: ["\"Ada Lovelace (A.L.)\""]`.
   - **Pista (`hint`)**: En `separar_nombre`, haz `partes = completo.strip().title().split()` y `return partes[0], partes[1]`.

---

#### Lección U4-L02: Parámetros por defecto, con nombre, `*args` y `**kwargs`

- **Código**: `U4-L02`
- **Título**: Parámetros por defecto, con nombre, `*args` y `**kwargs`
- **previousTitles**: `["Combinar parámetros y retorno", "Módulo de Procesamiento de Datos"]`
- **Duración estimada**: `25 min`
- **xpReward**: `80`
- **Prerequisito**: `U4-L01`

**Objetivo pedagógico**: Diseñar firmas flexibles con valores por defecto y argumentos con nombre (*keyword arguments*), aceptar cantidades variables de argumentos con `*args` y `**kwargs`, y evitar la clásica trampa del parámetro por defecto mutable.

**Contexto práctico**: Las funciones de configuración, cálculo de precios con descuentos opcionales o construcción de registros aceptan parámetros opcionales y opciones arbitrarias. Usar un valor mutable como lista `[]` por defecto es una de las fuentes de errores más famosas en Python.

**Teoría detallada**:
Un parámetro puede tener un valor por defecto: `def saludar(nombre: str, saludo: str = "Hola"):`. Al llamar, puedes pasar argumentos por posición o **por nombre** (`saludar(saludo="Buenas", nombre="Sol")`), mejorando la claridad en banderas booleanas. Los parámetros con valor por defecto siempre deben ir *después* de los obligatorios.

Para aceptar un número variable de argumentos:
- `*args` empaqueta los argumentos posicionales sobrantes en una **tupla**.
- `**kwargs` empaqueta los argumentos con nombre sobrantes en un **diccionario**.

**La trampa del valor por defecto mutable**: en Python, los valores por defecto se evalúan **una sola vez al definir la función (`def`)**, no en cada llamada. Si escribes `def agregar(item, bolsa=[]):`, todas las llamadas sin segundo argumento compartirán y mutarán la **misma lista**. La solución idiomática es usar `None`:
`def agregar(item, bolsa=None):` y dentro `if bolsa is None: bolsa = []`.

**Comparación y errores comunes**:
- Colocar un argumento posicional después de uno con nombre (`f(a=1, 2)`) lanza `SyntaxError`.
- Definir `def f(a=1, b):` lanza `SyntaxError`: los parámetros sin valor por defecto preceden a los que sí tienen.
- Usar `[]` o `{}` como valor por defecto provoca acumulación oculta entre llamadas sucesivas.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Momento `def`**: Python crea `def f(x, lista=None):` asociando `None` (inmutable) al parámetro por defecto.
2. **Paso 2 — Llamada con `*args`**: `sumar(2, 4, 6)` empaqueta `(2, 4, 6)` en `args`.
3. **Paso 3 — Llamada con `**kwargs`**: `perfil("Ada", rol="admin", activo=True)` empaqueta `{"rol": "admin", "activo": True}` en `kwargs`.
4. **Paso 4 — Creación segura de lista**: Al ejecutar `if lista is None: lista = []`, cada llamada obtiene una lista independiente.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u4-l2-ejemplo-1` — Valores por defecto con `None` seguro frente a listas**:
  Demuestra que usar `None` mantiene aisladas las listas entre distintas llamadas.
```python
def registrar_nota(nota: str, historial: list[str] | None = None) -> list[str]:
    if historial is None:
        historial = []
    historial.append(nota)
    return historial


print(registrar_nota("Inicio"))
print(registrar_nota("Alerta"))
```
  **`expectedOutput`**:
```text
['Inicio']
['Alerta']
```

- **`py-u4-l2-ejemplo-2` — Uso combinado de `*args` y `**kwargs`**:
  Suma cantidades variables de ítems y aplica una etiqueta opcional recibida por nombre.
```python
def resumen_pedido(cliente: str, *montos: int, **opciones: str) -> str:
    moneda = opciones.get("moneda", "USD")
    total = sum(montos)
    return f"{cliente}: {total} {moneda}"


print(resumen_pedido("Luz", 15, 25, 10))
print(resumen_pedido("Max", 40, 20, moneda="EUR"))
```
  **`expectedOutput`**:
```text
Luz: 50 USD
Max: 60 EUR
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u4-l2-ex1` — Parámetro por defecto e invocación por nombre**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Definir valores por defecto y pasar argumentos por nombre.
   - **Enunciado**: Implementa `calcular_precio(base: float, descuento: float = 0.0, impuesto: float = 0.1) -> float` que devuelva `round(base * (1 - descuento) * (1 + impuesto), 2)`. Imprime el resultado de llamarla con `100` usando valores por defecto, y en otra línea pasándole `base=100, impuesto=0.2`.
   - **Código inicial (`initialCode`)**:
```python
def calcular_precio(base: float, descuento: float = 0.0, impuesto: float = 0.1) -> float:
    pass


print(calcular_precio(100))
print(calcular_precio(base=100, impuesto=0.2))
```
   - **Salida esperada (`expectedOutput`)**:
```text
110.0
120.0
```
   - **Validación**: `mustContain: ["descuento: float = 0.0", "impuesto: float = 0.1"]`, `mustNotContain: ["110.0"]`.
   - **Pista (`hint`)**: Multiplica `base * (1 - descuento) * (1 + impuesto)` y envuélvelo en `round(..., 2)`.

2. **`py-u4-l2-ex2` — Promedio flexible con `*args`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aceptar una cantidad variable de números con `*args` contemplando cero argumentos.
   - **Enunciado**: Implementa `promedio(*valores: float) -> float` que devuelva `0.0` si no recibe valores y el promedio redondeado a 2 decimales en otro caso. Imprime `promedio()` y `promedio(10, 20, 25)`.
   - **Código inicial (`initialCode`)**:
```python
def promedio(*valores: float) -> float:
    pass


print(promedio())
print(promedio(10, 20, 25))
```
   - **Salida esperada (`expectedOutput`)**:
```text
0.0
18.33
```
   - **Validación**: `mustContain: ["*valores", "sum(", "len("]`, `mustNotContain: ["18.33"]`.
   - **Pista (`hint`)**: Si `not valores:` devuelve `0.0`; si no, `return round(sum(valores) / len(valores), 2)`.

3. **`py-u4-l2-ex3` — Reparar trampa del valor por defecto mutable**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Identificar y corregir una lista compartida en un argumento por defecto.
   - **Enunciado**: El siguiente código comparte la misma lista de etiquetas entre dos productos distintos, contaminando el segundo producto con `"oferta"`. Corrige la firma y el cuerpo de `agregar_etiqueta` usando `None` como valor por defecto seguro para que cada producto tenga solo sus propias etiquetas.
   - **Código inicial (`initialCode`)**:
```python
def agregar_etiqueta(etiqueta: str, lista: list[str] = []) -> list[str]:
    lista.append(etiqueta)
    return lista


prod_a = agregar_etiqueta("oferta")
prod_b = agregar_etiqueta("nuevo")
print(prod_a)
print(prod_b)
```
   - **Salida esperada (`expectedOutput`)**:
```text
['oferta']
['nuevo']
```
   - **Validación**: `mustContain: ["= None", "if lista is None:"]`, `mustNotContain: ["= []"]`.
   - **Pista (`hint`)**: Cambia `lista: list[str] = []` por `lista: list[str] | None = None` e inicializa `lista = []` cuando sea `None`.

4. **`py-u4-l2-ex4` — Generador de fichas con `**kwargs`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar parámetro obligatorio, `*args` y `**kwargs` en una función configuradora.
   - **Enunciado**: Implementa `crear_ficha(nombre: str, *etiquetas: str, **atributos) -> str` que construya una línea con formato `f"{nombre} [{tags}] ({attrs})"` donde `tags` une `etiquetas` con `", "` (o `"sin etiquetas"` si está vacío) y `attrs` une `clave=valor` ordenados por clave con `", "`. Pruébalo exactamente con las dos llamadas dadas.
   - **Código inicial (`initialCode`)**:
```python
def crear_ficha(nombre: str, *etiquetas: str, **atributos) -> str:
    pass


print(crear_ficha("Sensor-1", "activo", "ext", zona="Norte", nivel=2))
print(crear_ficha("Sensor-2", nivel=1))
```
   - **Salida esperada (`expectedOutput`)**:
```text
Sensor-1 [activo, ext] (nivel=2, zona=Norte)
Sensor-2 [sin etiquetas] (nivel=1)
```
   - **Validación**: `mustContain: ["*etiquetas", "**atributos", "sorted("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Usa `", ".join(etiquetas) if etiquetas else "sin etiquetas"` y `", ".join(f"{k}={v}" for k, v in sorted(atributos.items()))`.

---

#### Lección U4-L03: Alcance LEGB, lambdas y closures

- **Código**: `U4-L03`
- **Título**: Alcance LEGB, lambdas y closures
- **previousTitles**: `["Usar variables locales y globales", "Alcance de Variables"]`
- **Duración estimada**: `25 min`
- **xpReward**: `85`
- **Prerequisito**: `U4-L02`

**Objetivo pedagógico**: Explicar cómo Python resuelve nombres con la regla LEGB (*Local, Enclosing, Global, Built-in*), escribir funciones anónimas `lambda` limpias y construir *closures* (funciones fábrica) usando `nonlocal` cuando se necesita estado encapsulado.

**Contexto práctico**: Configurar multiplicadores de impuestos dinámicos, contadores independientes sin variables globales o pequeñas funciones clave para ordenar datos son situaciones donde las funciones anidadas y los *closures* evitan duplicar código y reducen acoplamiento.

**Teoría detallada**:
Cuando lees un nombre dentro de una función, Python lo busca en orden **LEGB**:
1. **L (Local)**: variables y parámetros definidos dentro de la función actual.
2. **E (Enclosing)**: variables de funciones envolventes externas (en funciones anidadas).
3. **G (Global)**: nombres definidos en el nivel superior del módulo.
4. **B (Built-in)**: nombres integrados como `len`, `sum`, `print`.

Por defecto, asignar `x = 10` dentro de una función crea una variable **local** nueva, sin modificar una variable global o envolvente del mismo nombre. Si intentas leer y luego reasignar una variable externa sin declararla `nonlocal` (para ámbito *Enclosing*) o `global` (para módulo, generalmente desaconsejado), Python lanza `UnboundLocalError`.

Un **closure** ocurre cuando una función interna recuerda variables de su función envolvente incluso después de que esta haya retornado. Por último, `lambda args: expresion` crea una función anónima de una sola expresión útil para argumentos breves como claves de ordenamiento.

**Comparación y errores comunes**:
- Sobrescribir nombres *Built-in* como `list = [1, 2]` o `sum = 0` oculta las funciones integradas y rompe llamadas posteriores.
- Leer `contador += 1` sobre una variable de la función envolvente sin `nonlocal contador` provoca `UnboundLocalError`.
- Asignar una `lambda` a un nombre (`f = lambda x: x + 1`) va contra PEP 8: si necesita nombre, usa `def`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Fábrica (`def crear_multiplicador(factor)`)**: Crea `factor = 3` en el ámbito *Enclosing* y devuelve la función interna `aplicar`.
2. **Paso 2 — Cierre del entorno**: `crear_multiplicador` termina, pero la celda de `factor = 3` queda capturada en `triple`.
3. **Paso 3 — Invocación (`triple(7)`)**: `x = 7` vive en *Local*, mientras `factor` se resuelve en *Enclosing* (`E`).
4. **Paso 4 — Mutación con `nonlocal`**: Si la interna hace `nonlocal cuenta; cuenta += 1`, modifica la celda compartida por esa instancia del closure.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u4-l3-ejemplo-1` — Fábrica de funciones (closure) e independencia de estado**:
  Crea dos contadores independientes usando `nonlocal` sin recurrir a variables globales.
```python
def crear_contador(inicio: int = 0):
    cuenta = inicio

    def siguiente() -> int:
        nonlocal cuenta
        cuenta += 1
        return cuenta

    return siguiente


c1 = crear_contador()
c2 = crear_contador(10)
print(c1(), c1(), c2())
```
  **`expectedOutput`**:
```text
1 2 11
```

- **`py-u4-l3-ejemplo-2` — Alcance LEGB y uso idiomático de `lambda`**:
  Muestra la sombra local frente a una constante global y una `lambda` pasada directamente a `sorted`.
```python
tasa = 0.10


def calcular(monto: float) -> float:
    tasa = 0.20  # Local sombra a la global
    return monto * (1 + tasa)


items = [("lapiz", 3), ("libro", 15), ("goma", 1)]
ordenados = sorted(items, key=lambda par: par[1])

print(calcular(100), tasa)
print(ordenados)
```
  **`expectedOutput`**:
```text
120.0 0.1
[('goma', 1), ('lapiz', 3), ('libro', 15)]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u4-l3-ex1` — Fábrica de prefijadores (closure de lectura)**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Construir una función que devuelve una función interna capturando un parámetro envolvente.
   - **Enunciado**: Implementa `crear_etiquetador(prefijo: str)` que retorne una función interna `etiquetar(texto: str) -> str` capaz de devolver `f"[{prefijo}] {texto}"`. Crea `info = crear_etiquetador("INFO")` y `warn = crear_etiquetador("WARN")` e imprime sus llamadas con `"Sistema listo"` y `"Disco al 80%"`.
   - **Código inicial (`initialCode`)**:
```python
def crear_etiquetador(prefijo: str):
    # Define y devuelve la función interna
    pass


info = crear_etiquetador("INFO")
warn = crear_etiquetador("WARN")
print(info("Sistema listo"))
print(warn("Disco al 80%"))
```
   - **Salida esperada (`expectedOutput`)**:
```text
[INFO] Sistema listo
[WARN] Disco al 80%
```
   - **Validación**: `mustContain: ["def ", "return "]`, `mustNotContain: ["global "]`.
   - **Pista (`hint`)**: Define `def etiquetar(texto: str) -> str:` dentro de `crear_etiquetador` y termina con `return etiquetar`.

2. **`py-u4-l3-ex2` — Ordenar diccionarios con `lambda`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Escribir una `lambda` en línea como criterio `key` sin asignarla a una variable.
   - **Enunciado**: Dada la lista `usuarios = [{"nombre": "Sol", "puntos": 40}, {"nombre": "Ada", "puntos": 95}, {"nombre": "Max", "puntos": 70}]`, ordénalos de **mayor a menor** por `"puntos"` usando `sorted(..., key=lambda ..., reverse=True)` e imprime los nombres ordenados separados por coma (`Ada, Max, Sol`).
   - **Código inicial (`initialCode`)**:
```python
usuarios = [
    {"nombre": "Sol", "puntos": 40},
    {"nombre": "Ada", "puntos": 95},
    {"nombre": "Max", "puntos": 70},
]
# Ordena descendentemente por puntos usando lambda
```
   - **Salida esperada (`expectedOutput`)**:
```text
Ada, Max, Sol
```
   - **Validación**: `mustContain: ["sorted(", "key=lambda", "reverse=True"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Usa `key=lambda u: u["puntos"]` y luego `", ".join(u["nombre"] for u in ordenados)`.

3. **`py-u4-l3-ex3` — Corregir `UnboundLocalError` con `nonlocal`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Entender por qué modificar una variable envolvente requiere `nonlocal`.
   - **Enunciado**: El siguiente acumulador falla con `UnboundLocalError` porque intenta reasignar `acumulado` dentro de `sumar`. Añade la declaración adecuada dentro de `sumar` (sin usar `global`) para que imprima `5` y luego `15`.
   - **Código inicial (`initialCode`)**:
```python
def crear_acumulador():
    acumulado = 0

    def sumar(cantidad: int) -> int:
        acumulado += cantidad
        return acumulado

    return sumar


acc = crear_acumulador()
print(acc(5))
print(acc(10))
```
   - **Salida esperada (`expectedOutput`)**:
```text
5
15
```
   - **Validación**: `mustContain: ["nonlocal acumulado"]`, `mustNotContain: ["global "]`.
   - **Pista (`hint`)**: Agrega `nonlocal acumulado` como primera línea dentro de `sumar`.

4. **`py-u4-l3-ex4` — Limitador de intentos con closure y estado**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar closure, `nonlocal` y lógica condicional para controlar un recurso finito.
   - **Enunciado**: Implementa `crear_limitador(maximo: int)` que mantenga `restantes = maximo` y devuelva una función `consumir() -> str`: si `restantes > 0`, descuenta `1` y devuelve `f"OK (quedan {restantes})"`; si llegó a `0`, devuelve `"Bloqueado"`. Crea un limitador de `2` usos e imprime 3 llamadas seguidas.
   - **Código inicial (`initialCode`)**:
```python
def crear_limitador(maximo: int):
    pass


usar = crear_limitador(2)
print(usar())
print(usar())
print(usar())
```
   - **Salida esperada (`expectedOutput`)**:
```text
OK (quedan 1)
OK (quedan 0)
Bloqueado
```
   - **Validación**: `mustContain: ["nonlocal ", "def ", "return "]`, `mustNotContain: ["global "]`.
   - **Pista (`hint`)**: Declara `nonlocal restantes` en `consumir`, verifica `if restantes > 0:` para restar `1` y devolver el texto, y `return "Bloqueado"` si ya es `0`.

---

#### Lección U4-L04: Recursividad y funciones de orden superior

- **Código**: `U4-L04`
- **Título**: Recursividad y funciones de orden superior
- **previousTitles**: `["Filtrar y ordenar una colección", "Ordenando la Evidencia"]`
- **Duración estimada**: `25 min`
- **xpReward**: `90`
- **Prerequisito**: `U4-L03`

**Objetivo pedagógico**: Diseñar funciones recursivas seguras con caso base explícito y progreso hacia él, y aprovechar funciones de orden superior (`map`, `filter`, `sorted(..., key=...)`) reconociendo cuándo preferir comprensiones.

**Contexto práctico**: Recorrer estructuras anidadas (listas de listas de categorías o árboles de menús) es mucho más natural con recursividad, mientras que pasar funciones como `key=` a `sorted`, `min` o `max` permite ordenar y seleccionar objetos complejos con una sola línea.

**Teoría detallada**:
Una función es **recursiva** cuando se llama a sí misma para resolver un subproblema más pequeño. Toda recursividad correcta exige dos partes:
1. **Caso base**: condición que devuelve un resultado directo sin volver a llamar a la función (evita `RecursionError`).
2. **Paso recursivo**: reduce el problema acercándose inevitablemente al caso base (por ejemplo `n - 1` o `lista[1:]`).

Además, en Python las funciones son ciudadanos de primera clase: pueden pasarse como argumento a **funciones de orden superior** como:
- `map(func, iterable)`: aplica `func` a cada elemento (devuelve un iterador perezoso).
- `filter(predicado, iterable)`: conserva los elementos donde `predicado(x)` es verdadero.
- `sorted(iterable, key=func, reverse=...)`: ordena según el valor calculado por `func` sin modificar el original.

En Python idiomático, las comprensiones suelen ser más legibles que `map`/`filter` con `lambda`, pero `map` y `filter` brillan cuando ya existe una función con nombre (como `map(str.strip, textos)`).

**Comparación y errores comunes**:
- Olvidar el caso base (o pasar un argumento que no decrece) dispara `RecursionError: maximum recursion depth exceeded`.
- En Python, `map(...)` y `filter(...)` devuelven **iteradores**, no listas: si los imprimes directamente verás `<map object at ...>`; envuélvelos en `list(...)` o recórrelos con `for`.
- `lista.sort()` ordena en el sitio y devuelve `None`, mientras `sorted(lista)` devuelve una lista nueva.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Llamada descendente**: `sumar_lista([4, 3, 2])` evalúa `4 + sumar_lista([3, 2])`.
2. **Paso 2 — Subproblemas**: `3 + sumar_lista([2])`, luego `2 + sumar_lista([])`.
3. **Paso 3 — Caso base**: `sumar_lista([])` cumple `not nums` y retorna `0`.
4. **Paso 4 — Desenrollado**: Retorna `2 + 0 = 2`, luego `3 + 2 = 5`, finalmente `4 + 5 = 9`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u4-l4-ejemplo-1` — Recursividad para suma y aplanado seguro**:
  Suma los elementos de una lista que puede contener enteros o sublistas anidadas.
```python
def suma_anidada(elementos: list) -> int:
    total = 0
    for item in elementos:
        if isinstance(item, list):
            total += suma_anidada(item)
        else:
            total += item
    return total


print(suma_anidada([1, [2, 3], [4, [5]]]))
```
  **`expectedOutput`**:
```text
15
```

- **`py-u4-l4-ejemplo-2` — `map`, `filter` y `sorted` con funciones existentes**:
  Limpia textos con `map(str.strip, ...)`, filtra no vacíos con `filter(bool, ...)` y ordena por longitud.
```python
crudos = ["  python ", "", "  c", "rust  ", "go"]
limpios = list(filter(bool, map(str.strip, crudos)))
por_largo = sorted(limpios, key=len)

print(limpios)
print(por_largo)
```
  **`expectedOutput`**:
```text
['python', 'c', 'rust', 'go']
['c', 'go', 'rust', 'python']
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u4-l4-ex1` — Potencia recursiva entera**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir caso base (`exp == 0`) y paso recursivo (`base * potencia(base, exp - 1)`).
   - **Enunciado**: Implementa `potencia(base: int, exp: int) -> int` de forma recursiva (sin usar `**` ni bucles). Para `exp == 0`, devuelve `1`. Imprime `potencia(2, 5)` y `potencia(7, 0)`.
   - **Código inicial (`initialCode`)**:
```python
def potencia(base: int, exp: int) -> int:
    # Caso base y paso recursivo
    pass


print(potencia(2, 5))
print(potencia(7, 0))
```
   - **Salida esperada (`expectedOutput`)**:
```text
32
1
```
   - **Validación**: `mustContain: ["potencia(", "if exp == 0:"]`, `mustNotContain: ["**", "for ", "while "]`.
   - **Pista (`hint`)**: `if exp == 0: return 1` y `return base * potencia(base, exp - 1)`.

2. **`py-u4-l4-ex2` — Transformar y filtrar con `map()` y `filter()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `map` y `filter` con funciones integradas y lambdas, materializando en lista.
   - **Enunciado**: Dada `cadenas = ["12", "0", "-5", "30", "8"]`, usa `map(int, cadenas)` para convertirlas a enteros y `filter` para conservar solo los mayores que `5`. Convierte el resultado a `list` e imprímelo.
   - **Código inicial (`initialCode`)**:
```python
cadenas = ["12", "0", "-5", "30", "8"]
# Usa map(int, ...) y filter(...)
resultado = []
print(resultado)
```
   - **Salida esperada (`expectedOutput`)**:
```text
[12, 30, 8]
```
   - **Validación**: `mustContain: ["map(", "filter(", "list("]`, `mustNotContain: ["["]`.
   - **Pista (`hint`)**: `list(filter(lambda n: n > 5, map(int, cadenas)))`.

3. **`py-u4-l4-ex3` — Reparar caso base ausente en conteo recursivo**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Prevenir `RecursionError` definiendo el caso base correcto y manejo de lista vacía.
   - **Enunciado**: La función `contar_caracteres(palabras)` intenta sumar recursivamente las longitudes de todas las palabras de una lista, pero le falta el caso base para la lista vacía y entra en recursión infinita. Corrígela para imprimir `10` con `["sol", "luna", "mar"]` y `0` con `[]`.
   - **Código inicial (`initialCode`)**:
```python
def contar_caracteres(palabras: list[str]) -> int:
    return len(palabras[0]) + contar_caracteres(palabras[1:])


print(contar_caracteres(["sol", "luna", "mar"]))
print(contar_caracteres([]))
```
   - **Salida esperada (`expectedOutput`)**:
```text
10
0
```
   - **Validación**: `mustContain: ["if not palabras:", "return 0"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Añade `if not palabras: return 0` al comienzo de `contar_caracteres`.

4. **`py-u4-l4-ex4` — Ordenamiento multicriterio con `sorted(..., key=...)`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Escribir una función de orden superior personalizada o `key` con tupla para desempatar.
   - **Enunciado**: Dadas `palabras = ["sol", "rio", "casa", "mar", "luz"]`, ordénalas primero por **longitud ascendente** y, en caso de empate en longitud, **alfabéticamente** usando `sorted(..., key=...)` con una función clave que devuelva `(len(p), p)`. Imprime la lista ordenada.
   - **Código inicial (`initialCode`)**:
```python
palabras = ["sol", "rio", "casa", "mar", "luz"]
# Ordena por (longitud, orden alfabetico) usando sorted y key
```
   - **Salida esperada (`expectedOutput`)**:
```text
['luz', 'mar', 'rio', 'sol', 'casa']
```
   - **Validación**: `mustContain: ["sorted(", "key=", "len("]`, `mustNotContain: [".sort("]`.
   - **Pista (`hint`)**: `sorted(palabras, key=lambda p: (len(p), p))`.

---

#### Examen de la Unidad 4: Dominio de funciones, alcance y composición

- **Código**: `EXAM-U4`
- **Título**: Examen de la Unidad 4: Funciones, alcance y composición
- **Descripción**: Valida el diseño de funciones con `return`, argumentos por defecto seguros, `*args`/`**kwargs`, regla LEGB, closures, lambdas, recursividad y orden superior. Aprobar este examen otorga **160 XP** y desbloquea la **Unidad 5**.
- **xpReward**: `160`
- **passingScore**: `70`

**Parte 1 — Teoría (`py-u4-q1` a `py-u4-q5`)**

1. **`py-u4-q1`** *(Tema: Retornos múltiples)*
   - **Enunciado**: ¿Qué tipo de objeto devuelve realmente la sentencia `return 10, 20` en Python?
   - **Opciones**:
     - `A`: `list`
     - `B`: `tuple`
     - `C`: `set`
     - `D`: `dict`
   - **Respuesta correcta**: `B`
   - **Explicación**: Separar valores por comas en `return a, b` empaqueta los valores en una tupla `(10, 20)`.

2. **`py-u4-q2`** *(Tema: Parámetro por defecto mutable)*
   - **Enunciado**: ¿Por qué se desaconseja escribir `def agregar(x, items=[]):`?
   - **Opciones**:
     - `A`: Porque los parámetros no aceptan listas en Python
     - `B`: Porque cada llamada crea una copia profunda lenta
     - `C`: Porque `[]` se evalúa una sola vez al definir la función y se comparte entre llamadas
     - `D`: Porque lanza `SyntaxError` en Python 3.11
   - **Respuesta correcta**: `C`
   - **Explicación**: Los valores por defecto se crean al ejecutar `def`; si son mutables como `[]`, todas las llamadas sin argumento explícito mutan la misma instancia.

3. **`py-u4-q3`** *(Tema: Alcance LEGB y `nonlocal`)*
   - **Enunciado**: ¿Qué palabra clave permite a una función interna reasignar una variable definida en su función envolvente?
   - **Opciones**:
     - `A`: `nonlocal`
     - `B`: `global`
     - `C`: `enclosing`
     - `D`: `outer`
   - **Respuesta correcta**: `A`
   - **Explicación**: `nonlocal` vincula el nombre al ámbito *Enclosing* más cercano; `global` apunta al nivel del módulo.

4. **`py-u4-q4`** *(Tema: Recursividad)*
   - **Enunciado**: ¿Qué ocurre si una función recursiva carece de caso base o no reduce su entrada hacia él?
   - **Opciones**:
     - `A`: Devuelve automáticamente `None` al cabo de 10 llamadas
     - `B`: Se convierte en un generador perezoso
     - `C`: Python la optimiza automáticamente en un bucle `for`
     - `D`: Alcanza el límite de pila y lanza `RecursionError`
   - **Respuesta correcta**: `D`
   - **Explicación**: Python no aplica optimización de recursión de cola y protege la pila lanzando `RecursionError` al superar el límite de profundidad.

5. **`py-u4-q5`** *(Tema: `map` y `filter`)*
   - **Enunciado**: ¿Qué devuelve directamente `map(str.upper, ["a", "b"])` sin envolverlo en `list()`?
   - **Opciones**:
     - `A`: `['A', 'B']`
     - `B`: Un objeto iterador perezoso de tipo `map`
     - `C`: Una tupla `('A', 'B')`
     - `D`: `None`
   - **Respuesta correcta**: `B`
   - **Explicación**: En Python 3, `map()` y `filter()` devuelven iteradores que calculan valores bajo demanda al recorrerlos o convertirlos con `list()`.

**Parte 2 — Práctica (`py-u4-p1` a `py-u4-p2`)**

1. **`py-u4-p1` — Fábrica de descuentos configurables con `*args`**
   - **Enunciado**: Implementa `crear_calculador(porcentaje: float)` que devuelva una función interna `total(*precios: float) -> float` capaz de sumar todos los `precios` y aplicar el descuento (`suma * (1 - porcentaje / 100)` redondeado a 2 decimales). Crea `socio = crear_calculador(20)` e imprime `socio(50, 30, 20)`.
   - **Código inicial (`initialCode`)**:
```python
def crear_calculador(porcentaje: float):
    # Devuelve una función interna que acepte *precios
    pass


socio = crear_calculador(20)
print(socio(50, 30, 20))
```
   - **Salida esperada (`expectedOutput`)**:
```text
80.0
```
   - **Validación**: `mustContain: ["*precios", "sum(", "round("]`, `mustNotContain: ["80.0"]`.
   - **Pista (`hint`)**: La función interna captura `porcentaje` del ámbito envolvente y calcula `round(sum(precios) * (1 - porcentaje / 100), 2)`.

2. **`py-u4-p2` — Recursividad y orden superior sobre registros**
   - **Enunciado**: Implementa `contar_hojas(estructura: list) -> int` recursiva que cuente cuántos elementos no-lista contiene una lista potencialmente anidada. Luego aplica `sorted` con `key=lambda` sobre `tareas = [("B", 2), ("A", 1), ("C", 1)]` ordenando por `(prioridad, nombre)`. Imprime el conteo para `[1, [2, [3, 4]], 5]` y la lista ordenada.
   - **Código inicial (`initialCode`)**:
```python
def contar_hojas(estructura: list) -> int:
    pass


tareas = [("B", 2), ("A", 1), ("C", 1)]
# Imprime contar_hojas([1, [2, [3, 4]], 5]) y tareas ordenadas por (prioridad, nombre)
```
   - **Salida esperada (`expectedOutput`)**:
```text
5
[('A', 1), ('C', 1), ('B', 2)]
```
   - **Validación**: `mustContain: ["isinstance(", "contar_hojas(", "sorted(", "key=lambda"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: En `contar_hojas`, suma `contar_hojas(x)` si `isinstance(x, list)` y `1` en caso contrario; en `sorted`, usa `key=lambda t: (t[1], t[0])`.

---

### Unidad 5: Estructuras de datos, `collections` y `numpy` (`estructuras-de-datos`)

**Descripción de la unidad**: Domina la mutabilidad, tuplas anidadas, claves compuestas y `NamedTuple`, opera con conjuntos algebraicos y deduplicación ordenada, diseña diccionarios anidados con despacho de funciones, aprovecha `Counter`, `defaultdict` y `deque` de `collections`, y manipula vectores 1D y matrices 2D con `numpy`.

#### Lección U5-L01: Listas y tuplas en profundidad

- **Código**: `U5-L01`
- **Título**: Listas y tuplas en profundidad
- **previousTitles**: `["Leer elementos de una lista", "Matrices de Memoria (Listas)", "Añadir elementos a una lista", "Operaciones con Listas"]`
- **Duración estimada**: `25 min`
- **xpReward**: `95`
- **Prerequisito**: `Examen de la Unidad 4`

**Objetivo pedagógico**: Diferenciar listas mutables de tuplas inmutables, evitar errores de *aliasing* copiando correctamente con `.copy()` o slicing, aplicar slicing avanzado con paso y desempaquetado `*resto`, emplear tuplas anidadas como claves compuestas de diccionario y modelar registros legibles con `typing.NamedTuple` / `collections.namedtuple`.

**Contexto práctico**: Cuando dos variables apuntan a la misma lista, modificar una altera inesperadamente la otra. Comprender referencias frente a copias, junto al desempaquetado `*`, el uso de tuplas inmutables como claves compuestas de tarifas o coordenadas y las tuplas con nombre (`NamedTuple`), es clave al procesar filas de datos y registros estructurados.

**Teoría detallada**:
Las **listas** (`list`) son secuencias ordenadas y **mutables** pensadas para colecciones homogéneas que crecen o cambian (`.append()`, `.extend()`, `.pop()`, `.sort()`). Las **tuplas** (`tuple`) son secuencias ordenadas e **inmutables** ideales para registros heterogéneos de estructura fija, como `(nombre, edad, ciudad)`. Una tupla de un solo elemento requiere coma final: `(42,)`, porque `(42)` es solo un entero entre paréntesis.

Cuando haces `b = a` sobre una lista, **no copias la lista**: creas un **alias** (ambas variables apuntan al mismo objeto en memoria). Para obtener una copia superficial independiente usa `b = a.copy()` o `b = a[:]` (y `copy.deepcopy` si contiene sublistas mutables anidadas). El **desempaquetado extendido** con `*` captura cero o más elementos restantes: `primero, *medio, ultimo = [10, 20, 30, 40]` asigna `primero = 10`, `medio = [20, 30]` y `ultimo = 40`.

Además, las **tuplas anidadas** (como `(("AR", "express"), 3)`) permiten agrupar pares jerárquicos y desempaquetarlos directamente con `((pais, modo), peso) = lote`. Como toda `tuple` cuyos elementos también son inmutables es **hasheable**, puedes usarla como **clave compuesta en un diccionario**: `tarifas = {("AR", "express"): 25, ("MX", "normal"): 12}`. Para mayor claridad, `typing.NamedTuple` (o `collections.namedtuple`) define subtipos de tupla inmutables con atributos nombrados (`tramo.origen`, `tramo.km`) y anotaciones de tipo, manteniendo 100 % compatibilidad con desempaquetado y claves de `dict`.

**Comparación y errores comunes**:
- `b = a` + `b.append(9)` también modifica `a`; si deseas preservar `a`, crea `b = a.copy()`.
- `lista.append([4, 5])` añade una sublista como un único elemento, mientras `lista.extend([4, 5])` agrega ambos elementos por separado.
- Olvidar la coma en `t = ("unico",)` crea un `str` en lugar de una `tuple`.
- Usar una `list` (o una tupla que contenga una lista, como `([1, 2], "a")`) como clave de diccionario lanza `TypeError: unhashable type: 'list'`. Usa tuplas puras o `NamedTuple`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Aliasing vs copia (`b = a` vs `c = a.copy()`)**: `a` y `b` apuntan a la misma caja `[1, 2]`; `c` crea una caja independiente en otra dirección.
2. **Paso 2 — Slicing y `*resto`**: `cabeza, *resto = [10, 20, 30]` asigna `cabeza = 10` y `resto = [20, 30]`.
3. **Paso 3 — Tupla anidada y clave compuesta**: `tarifas[("AR", "express")]` busca una tupla inmutable en $O(1)$, algo prohibido para listas mutables.
4. **Paso 4 — `typing.NamedTuple`**: `Tramo("SCL", "LIM", 2450)` conserva el orden e inmutabilidad de una tupla, pero expone `.origen`, `.destino` y `.km`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u5-l1-ejemplo-1` — Aliasing frente a `.copy()` y tupla unitaria**:
  Comprueba la diferencia entre alias y copia superficial, y crea una tupla de un elemento.
```python
original = [10, 20]
alias = original
copia = original.copy()

copia.append(30)
alias.append(99)

tupla_unica = ("solo",)
print("Original:", original)
print("Copia:", copia)
print("Es tupla:", isinstance(tupla_unica, tuple), len(tupla_unica))
```
  **`expectedOutput`**:
```text
Original: [10, 20, 99]
Copia: [10, 20, 30]
Es tupla: True 1
```

- **`py-u5-l1-ejemplo-2` — Desempaquetado, tuplas como claves compuestas y `NamedTuple`**:
  Combina `*etiquetas`, consulta de clave compuesta `(pais, modalidad)` en `dict` y definición tipada con `typing.NamedTuple`.
```python
from typing import NamedTuple


class Tramo(NamedTuple):
    origen: str
    destino: str
    km: int


tarifas = {
    ("AR", "express"): 25,
    ("MX", "normal"): 12,
}
registro = ("AR", "express", "prioritario", "fragil")
pais, modalidad, *etiquetas = registro

tramo = Tramo("SCL", "LIM", 2450)
origen, destino, _ = tramo

print("Tarifa:", tarifas[(pais, modalidad)], "| Etiquetas:", etiquetas)
print(f"Ruta {origen}->{destino}: {tramo.km} km")
```
  **`expectedOutput`**:
```text
Tarifa: 25 | Etiquetas: ['prioritario', 'fragil']
Ruta SCL->LIM: 2450 km
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u5-l1-ex1` — Desempaquetado con `*resto` y tupla unitaria**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Separar primer elemento y cola con `*`, y construir una tupla de un elemento.
   - **Enunciado**: Dada `cola = ["Primero", "Segundo", "Tercero", "Cuarto"]`, desempaqueta el primero en `lider` y los demás en `siguientes`. Además crea `etiqueta = ("VIP",)` y muestra `lider`, `siguientes` y `type(etiqueta).__name__` en tres líneas.
   - **Código inicial (`initialCode`)**:
```python
cola = ["Primero", "Segundo", "Tercero", "Cuarto"]
# Desempaqueta en lider y *siguientes, y crea tupla unitaria etiqueta
```
   - **Salida esperada (`expectedOutput`)**:
```text
Primero
['Segundo', 'Tercero', 'Cuarto']
tuple
```
   - **Validación**: `mustContain: ["*", "(\"", ",)"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `lider, *siguientes = cola` y `etiqueta = ("VIP",)`.

2. **`py-u5-l1-ex2` — Copia independiente y slicing por pasos**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Evitar mutar la lista original usando `.copy()` y extraer sublistas con `[inicio:fin:paso]`.
   - **Enunciado**: Dada `base = [10, 20, 30, 40, 50, 60]`, crea una copia independiente `modificada` y reemplaza su primer elemento por `99` sin alterar `base`. Luego extrae en `pares_pos` los elementos de `base` en posiciones pares (`0, 2, 4`) usando slicing. Imprime `base`, `modificada` y `pares_pos`.
   - **Código inicial (`initialCode`)**:
```python
base = [10, 20, 30, 40, 50, 60]
# Crea una copia independiente, modifica el índice 0 y extrae índices pares de base
```
   - **Salida esperada (`expectedOutput`)**:
```text
[10, 20, 30, 40, 50, 60]
[99, 20, 30, 40, 50, 60]
[10, 30, 50]
```
   - **Validación**: `mustContain: [".copy()", "::2"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Usa `modificada = base.copy()` y `pares_pos = base[::2]`.

3. **`py-u5-l1-ex3` — Depurar aliasing accidental y `append` vs `extend`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un bug de *aliasing* y sustituir `append` por `extend` para aplanar una adición.
   - **Enunciado**: La función `agregar_lote(lista, nuevos)` modifica erróneamente la lista recibida en vez de trabajar sobre una copia, y además añade `nuevos` como sublista anidada en vez de elementos individuales. Corrígela para conservar `original` intacta y devolver `[1, 2, 3, 4]`.
   - **Código inicial (`initialCode`)**:
```python
def agregar_lote(lista: list[int], nuevos: list[int]) -> list[int]:
    resultado = lista
    resultado.append(nuevos)
    return resultado


original = [1, 2]
ampliada = agregar_lote(original, [3, 4])
print("Original:", original)
print("Ampliada:", ampliada)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Original: [1, 2]
Ampliada: [1, 2, 3, 4]
```
   - **Validación**: `mustContain: [".copy()", ".extend("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Cambia `resultado = lista` por `resultado = lista.copy()` y `resultado.append(nuevos)` por `resultado.extend(nuevos)`.

4. **`py-u5-l1-ex4` — `NamedTuple`, tupla anidada y clave compuesta en diccionario**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `typing.NamedTuple`, desempaquetado de tuplas anidadas y consulta por clave compuesta `(zona, tipo)` en un `dict`.
   - **Enunciado**: Define `class Envio(NamedTuple):` con campos `zona: str`, `tipo: str` y `peso: int`. Dado el catálogo `costos = {("norte", "rapido"): 20, ("sur", "normal"): 10}` y la tupla anidada `lote = (("norte", "rapido"), 3)`, desempaqueta `((zona, tipo), peso) = lote`, crea `envio = Envio(zona, tipo, peso)`, calcula `total = costos[(envio.zona, envio.tipo)] * envio.peso` e imprime `f"{envio.zona}-{envio.tipo}: {total}"` y `isinstance(envio, tuple)`.
   - **Código inicial (`initialCode`)**:
```python
from typing import NamedTuple

costos = {("norte", "rapido"): 20, ("sur", "normal"): 10}
lote = (("norte", "rapido"), 3)
# Define Envio(NamedTuple), desempaqueta lote, calcula total e imprime
```
   - **Salida esperada (`expectedOutput`)**:
```text
norte-rapido: 60
True
```
   - **Validación**: `mustContain: ["NamedTuple", "Envio(", "isinstance("]`, `mustNotContain: ["60"]`.
   - **Pista (`hint`)**: `((zona, tipo), peso) = lote` desempaqueta la tupla anidada, y `costos[(envio.zona, envio.tipo)]` consulta la clave compuesta.

---

#### Lección U5-L02: Conjuntos (`set`) y operaciones algebraicas

- **Código**: `U5-L02`
- **Título**: Conjuntos (`set`) y operaciones algebraicas
- **previousTitles**: `["Comparar tuplas y conjuntos", "Tuplas y Conjuntos"]`
- **Duración estimada**: `20 min`
- **xpReward**: `100`
- **Prerequisito**: `U5-L01`

**Objetivo pedagógico**: Modelar colecciones sin duplicados mediante `set`, realizar operaciones algebraicas de conjuntos (unión, intersección, diferencia, diferencia simétrica y subconjuntos), y eliminar duplicados preservando el orden original.

**Contexto práctico**: Comparar etiquetas entre dos artículos, detectar qué permisos faltan respecto a un rol base o comprobar rápidamente en tiempo $O(1)$ si un identificador ya fue procesado son problemas naturales de conjuntos.

**Teoría detallada**:
Un **conjunto** (`set`) almacena elementos **únicos** y **hasheables** (inmutables como `int`, `str`, `tuple` de inmutables; no puede contener listas ni diccionarios). Ofrece búsqueda por pertenencia (`x in conjunto`) en tiempo promedio constante $O(1)$, mucho más rápida que recorrer una lista grande.

Sus operaciones algebraicas admiten operadores simbólicos o métodos equivalentes:
- **Unión** (`A | B` o `A.union(B)`): elementos presentes en A, en B o en ambos.
- **Intersección** (`A & B` o `A.intersection(B)`): elementos comunes a A y B.
- **Diferencia** (`A - B` o `A.difference(B)`): elementos en A que no están en B.
- **Diferencia simétrica** (`A ^ B` o `A.symmetric_difference(B)`): elementos en A o en B, pero no en ambos.
- **Subconjunto** (`A <= B` o `A.issubset(B)`).

Recuerda que `set` no garantiza orden de iteración entre distintas ejecuciones; cuando necesites salida determinista imprime `sorted(mi_set)`. Y si necesitas eliminar duplicados **preservando el orden de aparición**, el modismo más limpio desde Python 3.7+ es `list(dict.fromkeys(secuencia))`.

**Comparación y errores comunes**:
- Escribir `s = {}` crea un **diccionario** vacío, nunca un conjunto vacío (usa `s = set()`).
- Intentar añadir una lista a un `set` (`s.add([1, 2])`) lanza `TypeError: unhashable type: 'list'`; usa tuplas si quieres agrupar valores.
- Imprimir `print(mi_set)` sin `sorted(...)` puede variar el orden en distintos entornos; en ejercicios ordenados convierte con `sorted(...)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Conjuntos de entrada**: `A = {"python", "sql", "git"}` y `B = {"sql", "rust", "docker"}`.
2. **Paso 2 — Intersección (`A & B`)**: Extrae únicamente los elementos presentes en ambos -> `{"sql"}`.
3. **Paso 3 — Diferencia (`A - B`)**: Conserva lo exclusivo de `A` -> `{"python", "git"}`.
4. **Paso 4 — Diferencia simétrica (`A ^ B`)**: Toma la unión menos la intersección -> `{"python", "git", "rust", "docker"}`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u5-l2-ejemplo-1` — Operaciones algebraicas entre permisos de roles**:
  Compara permisos actuales frente a permisos requeridos con `-`, `&` y `<=`.
```python
requeridos = {"leer", "escribir", "auditar"}
usuario = {"leer", "escribir", "exportar"}

faltantes = requeridos - usuario
comunes = requeridos & usuario
exclusivos = requeridos ^ usuario

print("Faltantes:", sorted(faltantes))
print("Comunes:", sorted(comunes))
print("Exclusivos:", sorted(exclusivos))
print("Cumple todo:", requeridos <= usuario)
```
  **`expectedOutput`**:
```text
Faltantes: ['auditar']
Comunes: ['escribir', 'leer']
Exclusivos: ['auditar', 'exportar']
Cumple todo: False
```

- **`py-u5-l2-ejemplo-2` — Deduplicación ordenada con `dict.fromkeys` vs `set`**:
  Elimina duplicados de un historial manteniendo el orden exacto de primera aparición.
```python
visitas = ["inicio", "cursos", "inicio", "python", "cursos", "perfil"]
unicas_en_orden = list(dict.fromkeys(visitas))
unicas_alfabeticas = sorted(set(visitas))

print("En orden:", unicas_en_orden)
print("Ordenadas:", unicas_alfabeticas)
```
  **`expectedOutput`**:
```text
En orden: ['inicio', 'cursos', 'python', 'perfil']
Ordenadas: ['cursos', 'inicio', 'perfil', 'python']
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u5-l2-ex1` — Etiquetas comunes y exclusivas entre dos cursos**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Aplicar intersección (`&`) y unión (`|`) de conjuntos e imprimir con `sorted()`.
   - **Enunciado**: Dados `backend = {"python", "sql", "api"}` y `datos = {"python", "sql", "estadistica"}`, calcula la intersección (`comunes`) y la unión (`todas`), e imprímelas ordenadas en dos líneas.
   - **Código inicial (`initialCode`)**:
```python
backend = {"python", "sql", "api"}
datos = {"python", "sql", "estadistica"}
# Calcula comunes y todas usando & y |
```
   - **Salida esperada (`expectedOutput`)**:
```text
['python', 'sql']
['api', 'estadistica', 'python', 'sql']
```
   - **Validación**: `mustContain: ["&", "|", "sorted("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Imprime `sorted(backend & datos)` y `sorted(backend | datos)`.

2. **`py-u5-l2-ex2` — Detectar diferencias y verificar subconjunto**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar diferencia (`-`), diferencia simétrica (`^`) y comprobación de subconjunto (`<=`).
   - **Enunciado**: Dadas `lista_a = ["pan", "leche", "cafe"]` y `lista_b = ["leche", "te"]`, conviértelas en conjuntos y muestra en tres líneas:
     1. Elementos solo en A (`sorted(a - b)`).
     2. Elementos en uno u otro pero no en ambos (`sorted(a ^ b)`).
     3. Si `{"pan", "cafe"}` es subconjunto de A (`True`).
   - **Código inicial (`initialCode`)**:
```python
lista_a = ["pan", "leche", "cafe"]
lista_b = ["leche", "te"]
# Convierte a set y calcula -, ^ y <=
```
   - **Salida esperada (`expectedOutput`)**:
```text
['cafe', 'pan']
['cafe', 'pan', 'te']
True
```
   - **Validación**: `mustContain: ["set(", "-", "^", "<="]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `a = set(lista_a)`, `b = set(lista_b)` y luego `{"pan", "cafe"} <= a`.

3. **`py-u5-l2-ex3` — Corregir conjunto vacío y elemento no hasheable**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Inicializar correctamente `set()` (no `{}`) y almacenar tuplas inmutables en vez de listas.
   - **Enunciado**: El siguiente código falla porque usa `{}` creyendo que es un conjunto vacío e intenta agregar listas `[1, 2]` con `.add()`. Corrígelo convirtiendo cada coordenada a `tuple` e inicializando `coordenadas` como conjunto vacío para imprimir `[(1, 2), (3, 4)]`.
   - **Código inicial (`initialCode`)**:
```python
puntos = [[1, 2], [3, 4], [1, 2]]
coordenadas = {}
for p in puntos:
    coordenadas.add(p)
print(sorted(coordenadas))
```
   - **Salida esperada (`expectedOutput`)**:
```text
[(1, 2), (3, 4)]
```
   - **Validación**: `mustContain: ["set()", "tuple("]`, `mustNotContain: ["= {}"]`.
   - **Pista (`hint`)**: Inicializa `coordenadas = set()` y usa `coordenadas.add(tuple(p))`.

4. **`py-u5-l2-ex4` — Deduplicar preservando orden y detectar repetidos**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `dict.fromkeys()` para preservar orden y `len(set(...))` para cuantificar duplicados.
   - **Enunciado**: Dada `eventos = ["login", "ver", "ver", "editar", "login", "salir"]`, obtén la lista sin duplicados **en orden de aparición** usando `dict.fromkeys()`, calcula cuántos duplicados fueron eliminados (`len(eventos) - len(unicos)`), e imprime ambas salidas.
   - **Código inicial (`initialCode`)**:
```python
eventos = ["login", "ver", "ver", "editar", "login", "salir"]
# Obtén unicos preservando orden y cuenta duplicados eliminados
```
   - **Salida esperada (`expectedOutput`)**:
```text
['login', 'ver', 'editar', 'salir']
2
```
   - **Validación**: `mustContain: ["dict.fromkeys(", "list("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `unicos = list(dict.fromkeys(eventos))` y `eliminados = len(eventos) - len(unicos)`.

---

#### Lección U5-L03: Diccionarios en profundidad

- **Código**: `U5-L03`
- **Título**: Diccionarios en profundidad
- **previousTitles**: `["Guardar datos relacionados en un diccionario", "Almacenes Clave-Valor (Diccionarios)", "Leer un diccionario anidado", "El Archivo de Configuración"]`
- **Duración estimada**: `25 min`
- **xpReward**: `105`
- **Prerequisito**: `U5-L02`

**Objetivo pedagógico**: Consultar, actualizar y extraer claves de forma segura en diccionarios simples y **anidados** con `.get()`, `.setdefault()`, `.pop(clave, respaldo)` y el operador de fusión `|`, recorrer entradas con `.items()`, y aplicar el patrón **diccionario de despacho** (*dispatch dict*) con funciones como valores.

**Contexto práctico**: Desde leer y actualizar archivos de configuración JSON anidados hasta reemplazar largas cadenas de `if/elif` por tablas de despacho rápidas, los diccionarios son la estructura vertebral de Python.

**Teoría detallada**:
Un diccionario (`dict`) mapea claves únicas y hasheables a valores arbitrarios, manteniendo el **orden de inserción** desde Python 3.7+. Acceder con `d[clave]` lanza `KeyError` si la clave no existe; para evitarlo dispones de:
- `d.get(clave, respaldo)`: devuelve el valor si existe, o `respaldo` (por defecto `None`) sin modificar `d`.
- `d.setdefault(clave, inicial)`: si `clave` falta, la inserta con `inicial` y la devuelve; útil para agrupar listas o inicializar subdiccionarios sin `if clave not in d:`.
- `d.pop(clave, respaldo)`: elimina `clave` del diccionario y devuelve su valor, o retorna `respaldo` sin error si la clave no estaba presente.
- `d1 | d2` (Python 3.9+): fusiona dos diccionarios en uno nuevo, dando prioridad a `d2` en claves repetidas.

En **diccionarios anidados** (por ejemplo, `config["red"]["puerto"]`), puedes hacer lectura multicapa segura encadenando `.get("red", {}).get("puerto", 8080)` (o `(config.get("red") or {}).get("puerto", 8080)` si el padre pudiera valer `None`), y escritura multicapa segura con `config.setdefault("cache", {})["activa"] = True`. Para recorrer entradas usa `for k, v in d.items():`, y para evitar largos `if/elif` almacena funciones dentro de un **diccionario de despacho**: `acciones.get(op, ...)(a, b)`.

**Comparación y errores comunes**:
- Modificar el tamaño de un diccionario (añadir o borrar claves) *mientras* lo iteras con `for k in d:` lanza `RuntimeError: dictionary changed size during iteration`. Itera sobre `list(d.keys())` o construye un nuevo diccionario.
- Llamar a `d.pop("clave")` sin segundo argumento lanza `KeyError` si la clave no existe; incluye siempre un valor de respaldo (`d.pop("clave", None)`).
- En diccionarios anidados, si `d["red"]` existe con valor `None`, `d.get("red", {}).get("puerto")` falla con `AttributeError`; usa `(d.get("red") or {}).get("puerto", 8080)`.
- Usar `d.get("clave")` esperando que inserte un valor en el diccionario: `.get()` solo lee, nunca modifica `d`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Lectura segura multicapa (`.get`)**: `(config.get("red") or {}).get("puerto", 8080)` navega dos niveles y devuelve `8080` sin lanzar `KeyError`.
2. **Paso 2 — Subdiccionario seguro (`.setdefault`)**: `config.setdefault("cache", {})["activa"] = True` crea `"cache": {}` solo si falta y asigna la clave interna.
3. **Paso 3 — Extracción segura (`.pop`) y fusión (`|`)**: `d.pop("token_temp", "sin-token")` retira y retorna la clave (o el respaldo), y `a | b` fusiona sin mutar `a`.
4. **Paso 4 — Despacho por clave**: `ops[cmd](x, y)` busca la función asociada a `cmd` en $O(1)$ y la invoca directamente.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u5-l3-ejemplo-1` — Diccionarios anidados, `.setdefault()`, `.pop(clave, respaldo)` y fusión `|`**:
  Consulta y actualiza una configuración anidada de forma segura, extrae un token temporal con respaldo y fusiona propiedades finales.
```python
config = {
    "app": "CodeNexus",
    "red": {"host": "localhost", "token_temp": "abc-123"},
}

puerto = (config.get("red") or {}).get("puerto", 8080)
config.setdefault("cache", {})["activa"] = True
token = config["red"].pop("token_temp", "sin-token")
ausente = config["red"].pop("token_temp", "sin-token")

final = config | {"entorno": "sandbox"}
print("Puerto:", puerto, "| Token:", token, "| Reintento:", ausente)
print("Config:", final)
```
  **`expectedOutput`**:
```text
Puerto: 8080 | Token: abc-123 | Reintento: sin-token
Config: {'app': 'CodeNexus', 'red': {'host': 'localhost'}, 'cache': {'activa': True}, 'entorno': 'sandbox'}
```

- **`py-u5-l3-ejemplo-2` — Diccionario de despacho en lugar de `if/elif`**:
  Mapea nombres de operaciones matemáticas a funciones y ejecuta una lista de instrucciones.
```python
def sumar(a: int, b: int) -> int:
    return a + b


def restar(a: int, b: int) -> int:
    return a - b


operaciones = {
    "add": sumar,
    "sub": restar,
    "mul": lambda a, b: a * b,
}

for op, x, y in [("add", 8, 3), ("mul", 4, 5), ("div", 9, 3)]:
    fn = operaciones.get(op)
    resultado = fn(x, y) if fn else "Operacion no soportada"
    print(f"{op}: {resultado}")
```
  **`expectedOutput`**:
```text
add: 11
mul: 20
div: Operacion no soportada
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u5-l3-ex1` — Consulta segura con `.get()` y recorrido con `.items()`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Consultar claves posiblemente ausentes con `.get()` e iterar pares clave-valor con `.items()`.
   - **Enunciado**: Dado `inventario = {"lapiz": 10, "goma": 4}`, imprime el stock de `"regla"` usando `.get("regla", 0)` en la primera línea, y luego recorre `inventario.items()` imprimiendo cada entrada como `lapiz -> 10`.
   - **Código inicial (`initialCode`)**:
```python
inventario = {"lapiz": 10, "goma": 4}
# Imprime el stock de "regla" con .get() y luego cada par con .items()
```
   - **Salida esperada (`expectedOutput`)**:
```text
0
lapiz -> 10
goma -> 4
```
   - **Validación**: `mustContain: [".get(", ".items()"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `print(inventario.get("regla", 0))` y luego `for prod, cant in inventario.items(): print(f"{prod} -> {cant}")`.

2. **`py-u5-l3-ex2` — Diccionario anidado y extracción segura con `.pop(clave, respaldo)`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Leer y actualizar un diccionario anidado sin `KeyError` y extraer claves opcionales con `.pop(clave, respaldo)`.
   - **Enunciado**: Dado el diccionario anidado `perfil = {"usuario": "ada", "ajustes": {"tema": "claro", "pin_temp": "9999"}}`: 1) lee `"idioma"` dentro de `"ajustes"` con valor de respaldo `"es"` usando `.get()` encadenado; 2) extrae `"pin_temp"` de `perfil["ajustes"]` con `.pop("pin_temp", "ninguno")` y luego intenta extraer `"codigo_extra"` con respaldo `"ninguno"`; 3) crea `perfil.setdefault("limites", {})["max_intentos"] = 3`. Imprime `idioma`, ambos valores extraídos y `perfil`.
   - **Código inicial (`initialCode`)**:
```python
perfil = {"usuario": "ada", "ajustes": {"tema": "claro", "pin_temp": "9999"}}
# 1) Lee idioma en "ajustes" con respaldo "es"
# 2) Haz .pop de "pin_temp" y de "codigo_extra" con respaldo "ninguno"
# 3) Usa .setdefault("limites", {})["max_intentos"] = 3
```
   - **Salida esperada (`expectedOutput`)**:
```text
es
9999
ninguno
{'usuario': 'ada', 'ajustes': {'tema': 'claro'}, 'limites': {'max_intentos': 3}}
```
   - **Validación**: `mustContain: [".get(", ".pop(", ".setdefault("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `idioma = perfil.get("ajustes", {}).get("idioma", "es")` y `pin = perfil["ajustes"].pop("pin_temp", "ninguno")`.

3. **`py-u5-l3-ex3` — Reparar mutación durante iteración y fusión segura**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Evitar `RuntimeError` al filtrar un diccionario creando una comprensión o iterando sobre una copia de claves.
   - **Enunciado**: El código pretende eliminar de `puntajes` a quienes tienen menos de `60` puntos y luego fusionar `extra = {"Leo": 88}`, pero lanza `RuntimeError` por modificar `puntajes` mientras lo recorre. Corrígelo para imprimir `{'Ana': 85, 'Sol': 90, 'Leo': 88}`.
   - **Código inicial (`initialCode`)**:
```python
puntajes = {"Ana": 85, "Luis": 40, "Sol": 90}
extra = {"Leo": 88}
for nombre, nota in puntajes.items():
    if nota < 60:
        del puntajes[nombre]
final = puntajes | extra
print(final)
```
   - **Salida esperada (`expectedOutput`)**:
```text
{'Ana': 85, 'Sol': 90, 'Leo': 88}
```
   - **Validación**: `mustContain: ["|", "for "]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Itera sobre `list(puntajes.items())` para poder usar `del`, o construye `aprobados = {k: v for k, v in puntajes.items() if v >= 60}` antes de `| extra`.

4. **`py-u5-l3-ex4` — Calculadora de comandos con diccionario de despacho**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Implementar un *dispatch dict* con funciones y un caso por defecto seguro vía `.get()`.
   - **Enunciado**: Crea un diccionario `despacho` con las claves `"doble"` (duplica `n`), `"cuadrado"` (`n ** 2`) y `"negativo"` (`-n`). Recorre `peticiones = [("doble", 6), ("cuadrado", 5), ("raiz", 9)]` buscando la función con `.get(cmd)` e imprimiendo el resultado o `"Desconocido"` si el comando no existe.
   - **Código inicial (`initialCode`)**:
```python
peticiones = [("doble", 6), ("cuadrado", 5), ("raiz", 9)]
# Define el diccionario de despacho y procesa peticiones
```
   - **Salida esperada (`expectedOutput`)**:
```text
12
25
Desconocido
```
   - **Validación**: `mustContain: ["despacho", ".get(", "lambda"]`, `mustNotContain: ["elif"]`.
   - **Pista (`hint`)**: En el bucle, `fn = despacho.get(cmd)` y luego `print(fn(val) if fn else "Desconocido")`.

---

#### Lección U5-L04: Biblioteca `collections` (`Counter`, `defaultdict`, `deque`)

- **Código**: `U5-L04`
- **Título**: Biblioteca `collections` (`Counter`, `defaultdict`, `deque`)
- **previousTitles**: `[]`
- **Duración estimada**: `25 min`
- **xpReward**: `110`
- **Prerequisito**: `U5-L03`

**Objetivo pedagógico**: Resolver conteos de frecuencia con `Counter`, agrupaciones automáticas con `defaultdict` y operaciones de cola o ventana deslizante en $O(1)$ en ambos extremos con `deque`.

**Contexto práctico**: Contar palabras más frecuentes en un texto, agrupar registros por departamento sin inicializaciones repetitivas y gestionar colas FIFO de tareas en memoria sin penalizaciones de rendimiento al extraer por la izquierda (`pop(0)`) son tareas cotidianas que `collections` resuelve de forma nativa.

**Teoría detallada**:
El módulo estándar `collections` amplía los contenedores integrados con estructuras especializadas:
- **`Counter(iterable)`**: subclase de `dict` para contar ocurrencias. Devuelve `0` para claves ausentes en vez de `KeyError`, soporta suma/resta entre contadores y `.most_common(n)` para obtener los `n` elementos más frecuentes.
- **`defaultdict(fabrica)`**: subclase de `dict` que invoca automáticamente `fabrica()` (como `list`, `int` o `set`) la primera vez que accedes a una clave ausente, evitando `.setdefault()` repetitivos.
- **`deque(iterable, maxlen=...)`**: cola doblemente enlazada optimizada para `append()`, `appendleft()`, `pop()` y `popleft()` en tiempo $O(1)$ (a diferencia de `list.pop(0)`, que desplaza todos los elementos en $O(n)$). Si especificas `maxlen`, descarta automáticamente el extremo opuesto al llenarse.

**Comparación y errores comunes**:
- Llamar a `defaultdict([])` falla con `TypeError: first argument must be callable or None`: debes pasar el constructor sin paréntesis (`defaultdict(list)`, no `defaultdict([])`).
- Usar `list.pop(0)` en colas grandes degrada el rendimiento a $O(n)$; sustitúyelo por `deque.popleft()`.
- Al igual que `dict`, acceder a una clave inexistente en `defaultdict` *crea* esa entrada en el diccionario.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `Counter("programar")`**: Recorre los caracteres y genera `{'r': 3, 'a': 2, 'p': 1, 'o': 1, 'g': 1, 'm': 1}`.
2. **Paso 2 — `.most_common(2)`**: Ordena por frecuencia descendente y entrega `[('r', 3), ('a', 2)]`.
3. **Paso 3 — `defaultdict(list)`**: Al acceder a `grupos["ventas"].append("Ana")` cuando `"ventas"` no existe, crea `[]` automáticamente.
4. **Paso 4 — `deque(maxlen=3)`**: Al añadir un cuarto elemento con `.append(4)` sobre `[1, 2, 3]`, expulsa `1` por la izquierda y queda `[2, 3, 4]`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u5-l4-ejemplo-1` — Frecuencias con `Counter` y agrupación con `defaultdict`**:
  Analiza los dos caracteres más frecuentes de una palabra y agrupa tareas por prioridad.
```python
from collections import Counter, defaultdict

frecuencias = Counter("programar")
print("Top 2:", frecuencias.most_common(2))
print("Letra z:", frecuencias["z"])

por_prioridad = defaultdict(list)
for prio, tarea in [("alta", "Backup"), ("baja", "Logs"), ("alta", "Parche")]:
    por_prioridad[prio].append(tarea)

print("Agrupado:", dict(por_prioridad))
```
  **`expectedOutput`**:
```text
Top 2: [('r', 3), ('a', 2)]
Letra z: 0
Agrupado: {'alta': ['Backup', 'Parche'], 'baja': ['Logs']}
```

- **`py-u5-l4-ejemplo-2` — Cola FIFO y buffer acotado con `deque`**:
  Procesa una cola por la izquierda con `.popleft()` y mantiene un historial máximo de 3 eventos con `maxlen`.
```python
from collections import deque

cola = deque(["ticket-1", "ticket-2", "ticket-3"])
atendido = cola.popleft()
cola.appendleft("ticket-urgente")

historial = deque(maxlen=3)
for ev in ["E1", "E2", "E3", "E4"]:
    historial.append(ev)

print("Atendido:", atendido)
print("Cola actual:", list(cola))
print("Ultimos 3:", list(historial))
```
  **`expectedOutput`**:
```text
Atendido: ticket-1
Cola actual: ['ticket-urgente', 'ticket-2', 'ticket-3']
Ultimos 3: ['E2', 'E3', 'E4']
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u5-l4-ex1` — Contar votos con `Counter` y `.most_common()`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `Counter` para contar elementos de una lista y consultar el ganador con `.most_common(1)`.
   - **Enunciado**: Dada `votos = ["python", "js", "python", "rust", "python", "js"]`, usa `Counter` para imprimir en la primera línea `most_common(2)` y en la segunda el conteo para `"go"` (que no recibió votos).
   - **Código inicial (`initialCode`)**:
```python
from collections import Counter

votos = ["python", "js", "python", "rust", "python", "js"]
# Crea el Counter e imprime most_common(2) y el conteo de "go"
```
   - **Salida esperada (`expectedOutput`)**:
```text
[('python', 3), ('js', 2)]
0
```
   - **Validación**: `mustContain: ["Counter(", ".most_common(2)"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `conteo = Counter(votos)` y luego `print(conteo["go"])`.

2. **`py-u5-l4-ex2` — Índice invertido con `defaultdict(list)`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Agrupar elementos en listas usando `defaultdict(list)`.
   - **Enunciado**: Dadas `palabras = ["sol", "casa", "mar", "luna", "luz"]`, agrúpalas por su longitud en un `defaultdict(list)` y muestra `dict(grupos)` ordenado por longitud ascendente con `dict(sorted(grupos.items()))`.
   - **Código inicial (`initialCode`)**:
```python
from collections import defaultdict

palabras = ["sol", "casa", "mar", "luna", "luz"]
# Agrupa por len(palabra) usando defaultdict(list)
```
   - **Salida esperada (`expectedOutput`)**:
```text
{3: ['sol', 'mar', 'luz'], 4: ['casa', 'luna']}
```
   - **Validación**: `mustContain: ["defaultdict(list)", "len("]`, `mustNotContain: [".setdefault("]`.
   - **Pista (`hint`)**: `grupos = defaultdict(list)` y dentro del `for`: `grupos[len(p)].append(p)`.

3. **`py-u5-l4-ex3` — Corregir constructor de `defaultdict` y cola `deque`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Pasar una función fábrica callable (`int`) en vez de un valor literal `0` a `defaultdict`, y usar `popleft()` en `deque`.
   - **Enunciado**: El código falla con `TypeError` al instanciar `defaultdict(0)` y luego usa `.pop(0)` (que no existe en `deque`). Corrígelo para acumular `total` por usuario y extraer el primer elemento de `cola` imprimiendo `{'ana': 15, 'leo': 5}` y `primero`.
   - **Código inicial (`initialCode`)**:
```python
from collections import defaultdict, deque

totales = defaultdict(0)
for nombre, monto in [("ana", 10), ("leo", 5), ("ana", 5)]:
    totales[nombre] += monto

cola = deque(["primero", "segundo"])
atendido = cola.pop(0)
print(dict(totales))
print(atendido)
```
   - **Salida esperada (`expectedOutput`)**:
```text
{'ana': 15, 'leo': 5}
primero
```
   - **Validación**: `mustContain: ["defaultdict(int)", ".popleft()"]`, `mustNotContain: ["defaultdict(0)", ".pop(0)"]`.
   - **Pista (`hint`)**: Pasa `int` sin paréntesis ni valor (`defaultdict(int)`) y cambia `.pop(0)` por `.popleft()`.

4. **`py-u5-l4-ex4` — Monitor de últimas alertas con `deque(maxlen=3)` y `Counter`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar ventana deslizante `deque(maxlen=...)` con conteo posterior mediante `Counter`.
   - **Enunciado**: Procesa `flujo = ["OK", "WARN", "ERR", "WARN", "ERR", "ERR"]` agregando cada evento a un `deque(maxlen=3)`. Al finalizar, calcula las frecuencias de los últimos 3 eventos usando `Counter` e imprime `list(ultimos)` y `ultimos_conteo.most_common(1)` en dos líneas.
   - **Código inicial (`initialCode`)**:
```python
from collections import Counter, deque

flujo = ["OK", "WARN", "ERR", "WARN", "ERR", "ERR"]
# Mantén los últimos 3 eventos en deque(maxlen=3) y cuenta con Counter
```
   - **Salida esperada (`expectedOutput`)**:
```text
['WARN', 'ERR', 'ERR']
[('ERR', 2)]
```
   - **Validación**: `mustContain: ["deque(maxlen=3)", "Counter("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `ultimos = deque(flujo, maxlen=3)` y luego `Counter(ultimos).most_common(1)`.

---

#### Lección U5-L05: Vectores 1D y matrices 2D con `numpy`

- **Código**: `U5-L05`
- **Título**: Vectores 1D y matrices 2D con `numpy`
- **previousTitles**: `[]`
- **Duración estimada**: `30 min`
- **xpReward**: `115`
- **Prerequisito**: `U5-L04`

**Objetivo pedagógico**: Construir vectores 1D y matrices 2D con `numpy`, inspeccionar `.shape`, `.ndim` y `.dtype`, aplicar operaciones vectorizadas sin bucles, extraer filas, columnas y submatrices mediante slicing 2D, calcular agregaciones globales y por eje (`axis=0`, `axis=1`) y ejecutar productos punto y matriciales con `@` / `np.dot`.

**Contexto práctico**: En análisis numérico, ciencia de datos y simulaciones, transformar miles de valores con bucles `for` nativos de Python resulta lento y verboso. `numpy` almacena arreglos homogéneos en memoria contigua (`ndarray`) y permite operar vectores y matrices completas en expresiones matemáticas concisas.

**Teoría detallada**:
Al importar `import numpy as np`, trabajas con arreglos `ndarray`:
- **Vectores 1D vectorizados frente a listas**: `v = np.array([10, 20, 30])` almacena datos homogéneos. Mientras `[1, 2] * 2` en una `list` repite la lista (`[1, 2, 1, 2]`), en `numpy` los operadores son **vectorizados** elemento a elemento: `v * 2` da `[20, 40, 60]` y `v + 5` suma `5` a cada posición sin bucles.
- **Matrices 2D e inspección**: `m = np.array([[1, 2, 3], [4, 5, 6]])` crea una matriz de 2 filas y 3 columnas. Sus atributos clave son `m.shape` (tupla `(2, 3)`), `m.ndim` (número de dimensiones, `2`) y `m.dtype` (tipo numérico homogéneo, como `int64` o `float64`).
- **Slicing 2D**: Se escribe `m[filas, columnas]`. Así, `m[0, :]` toma toda la primera fila, `m[:, 1]` extrae la segunda columna como vector 1D y `m[:2, 1:]` recorta la submatriz de las primeras 2 filas desde la columna `1`.
- **Agregaciones globales y por eje (`axis`)**: `m.sum()` y `np.mean(m)` resumen toda la matriz. Con `axis=0` colapsas filas (operas **por columna**); con `axis=1` colapsas columnas (operas **por fila**).
- **Producto punto y matricial (`@` / `np.dot`)**: Mientras `a * b` multiplica posición por posición, `a @ b` (o `np.dot(a, b)` en 1D/2D) calcula el producto punto o la multiplicación matricial exigiendo compatibilidad interna `(m, k) @ (k, n) -> (m, n)`.

**Comparación y errores comunes**:
- Confundir `axis=0` (colapsa filas -> un valor por columna) con `axis=1` (colapsa columnas -> un valor por fila).
- Usar `A * B` esperando producto matricial: `*` opera elemento a elemento; usa `@` o `np.dot()` para combinaciones lineales y verifica dimensiones compatibles para evitar `ValueError: matmul: Input operand 1 has a mismatch...`.
- Mezclar tipos como `np.array([1, "2"])` convierte todos los elementos a cadenas (`<U21`), impidiendo operaciones numéricas posteriores.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Creación e inspección**: `m = np.array([[2, 4, 6], [1, 3, 5]])` reporta `m.ndim == 2`, `m.shape == (2, 3)` y `m.dtype == int64`.
2. **Paso 2 — Slicing 2D**: `m[:, 1]` selecciona todas las filas de la columna `1` → `[4, 3]`; `m[1, :2]` toma la fila `1`, columnas `0..1` → `[1, 3]`.
3. **Paso 3 — Agregaciones por eje**: `m.sum(axis=0)` suma verticalmente por columna (`[3, 7, 11]`); `m.sum(axis=1)` suma horizontalmente por fila (`[12, 9]`).
4. **Paso 4 — Producto matricial (`@`)**: `m @ pesos` multiplica una matriz `(2, 3)` por un vector `(3,)` y entrega un vector `(2,)`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u5-l5-ejemplo-1` — Vectorización 1D, propiedades de matriz y slicing 2D**:
  Aplica un factor vectorizado sobre precios 1D, inspecciona metadatos de una matriz 2D y extrae fila, columna y submatriz.
```python
import numpy as np

precios = np.array([100, 200, 300])
con_iva = precios * 1.1

matriz = np.array([[10, 20, 30], [40, 50, 60]])
print("Con IVA:", [round(float(x), 1) for x in con_iva])
print("Shape:", matriz.shape, "| Ndim:", matriz.ndim, "| Dtype:", matriz.dtype)
print("Fila 0:", matriz[0, :].tolist())
print("Columna 1:", matriz[:, 1].tolist())
print("Submatriz:", matriz[:, 1:].tolist())
```
  **`expectedOutput`**:
```text
Con IVA: [110.0, 220.0, 330.0]
Shape: (2, 3) | Ndim: 2 | Dtype: int64
Fila 0: [10, 20, 30]
Columna 1: [20, 50]
Submatriz: [[20, 30], [50, 60]]
```

- **`py-u5-l5-ejemplo-2` — Agregaciones con `axis` y producto matricial `@` / `np.dot`**:
  Resume unidades vendidas por producto (`axis=0`) y por tienda (`axis=1`), y calcula ingresos con `@` y `np.dot`.
```python
import numpy as np

ventas = np.array([[2, 1, 0], [1, 3, 2]])
precios = np.array([10, 20, 50])

print("Total unidades:", int(ventas.sum()))
print("Por producto (axis=0):", ventas.sum(axis=0).tolist())
print("Por tienda (axis=1):", ventas.sum(axis=1).tolist())
print("Ingresos por tienda:", (ventas @ precios).tolist())
print("Dot directo:", int(np.dot(ventas[0], precios)))
```
  **`expectedOutput`**:
```text
Total unidades: 9
Por producto (axis=0): [3, 4, 2]
Por tienda (axis=1): [3, 6]
Ingresos por tienda: [40, 170]
Dot directo: 40
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u5-l5-ex1` — Vector 1D vectorizado e inspección de metadatos**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Operar un arreglo `numpy` 1D sin bucles e inspeccionar `.shape` y `.dtype`.
   - **Enunciado**: Dado `celsius = np.array([0, 10, 20, 30])`, calcula `kelvin = celsius + 273` de forma vectorizada (sin bucle `for`). Imprime `kelvin.shape`, `kelvin.dtype` y `kelvin.tolist()` en tres líneas.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

celsius = np.array([0, 10, 20, 30])
# Calcula kelvin de forma vectorizada e imprime shape, dtype y tolist()
```
   - **Salida esperada (`expectedOutput`)**:
```text
(4,)
int64
[273, 283, 293, 303]
```
   - **Validación**: `mustContain: ["np.array(", ".shape", ".dtype", ".tolist()"]`, `mustNotContain: ["for "]`.
   - **Pista (`hint`)**: `kelvin = celsius + 273`, luego imprime `.shape`, `.dtype` y `.tolist()`.

2. **`py-u5-l5-ex2` — Matriz 2D, `.ndim` y slicing por filas y columnas**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Inspeccionar dimensiones de una matriz 2D y extraer columnas y submatrices con slicing 2D.
   - **Enunciado**: Dada `m = np.array([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]])`, imprime `m.ndim` y `m.shape` en la primera línea, la última columna (`m[:, -1].tolist()`) en la segunda, y la submatriz de las primeras 2 filas y columnas `1` a `2` (`m[:2, 1:3].tolist()`) en la tercera.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

m = np.array([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]])
# Imprime ndim y shape, última columna y submatriz [:2, 1:3]
```
   - **Salida esperada (`expectedOutput`)**:
```text
2 (3, 4)
[4, 8, 12]
[[2, 3], [6, 7]]
```
   - **Validación**: `mustContain: [".ndim", ".shape", "[:, -1]", "[:2, 1:3]"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `print(m.ndim, m.shape)` y convierte cada corte con `.tolist()`.

3. **`py-u5-l5-ex3` — Corregir ejes `axis` y producto `*` frente a `@`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Distinguir `axis=0` de `axis=1` y sustituir producto elemento a elemento (`*`) por producto matricial (`@`).
   - **Enunciado**: El código pretende obtener la suma **por fila** de `notas` (`[14, 20]`) y luego el puntaje ponderado por estudiante usando `pesos` (`[50, 71]`), pero usa `axis=0` y `*` por error. Corrígelo cambiando el eje y usando `@`.
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

notas = np.array([[6, 8], [9, 11]])
pesos = np.array([3, 4])

totales_fila = notas.sum(axis=0)
ponderados = notas * pesos
print(totales_fila.tolist())
print(ponderados.tolist())
```
   - **Salida esperada (`expectedOutput`)**:
```text
[14, 20]
[50, 71]
```
   - **Validación**: `mustContain: ["axis=1", "@"]`, `mustNotContain: ["axis=0"]`.
   - **Pista (`hint`)**: Cambia `axis=0` a `axis=1` para colapsar columnas (sumar por fila) y reemplaza `notas * pesos` por `notas @ pesos`.

4. **`py-u5-l5-ex4` — Tablero de inventario y valoración matricial**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar agregaciones por eje (`axis=0`), slicing 2D y producto matricial `@`.
   - **Enunciado**: La matriz `stock = np.array([[4, 2, 1], [3, 5, 2]])` registra unidades en 2 almacenes (filas) para 3 productos (columnas), y `costos = np.array([10, 15, 30])` contiene el costo unitario. Imprime en tres líneas: 1) las unidades totales por producto (`axis=0`, `.tolist()`), 2) el valor total de cada almacén (`(stock @ costos).tolist()`), y 3) el total de unidades de los primeros 2 productos (`int(stock[:, :2].sum())`).
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

stock = np.array([[4, 2, 1], [3, 5, 2]])
costos = np.array([10, 15, 30])
# 1) Suma por producto (axis=0) -> .tolist()
# 2) Valor por almacén (stock @ costos) -> .tolist()
# 3) Unidades totales de las primeras 2 columnas -> int(...)
```
   - **Salida esperada (`expectedOutput`)**:
```text
[7, 7, 3]
[100, 165]
14
```
   - **Validación**: `mustContain: ["axis=0", "@", "[:, :2]"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `stock.sum(axis=0).tolist()`, `(stock @ costos).tolist()` e `int(stock[:, :2].sum())`.

---

#### Examen de la Unidad 5: Dominio de estructuras de datos, `collections` y `numpy`

- **Código**: `EXAM-U5`
- **Título**: Examen de la Unidad 5: Estructuras de datos, `collections` y `numpy`
- **Descripción**: Evalúa copias vs aliasing, tuplas como claves compuestas y `NamedTuple`, operaciones con `set`, diccionarios anidados y `.pop()`, `Counter`/`defaultdict`/`deque` y vectores/matrices 2D con `numpy` (requiere completar hasta `U5-L05`). Aprobar este examen otorga **180 XP** y desbloquea la **Unidad 6**.
- **xpReward**: `180`
- **passingScore**: `70`

**Parte 1 — Teoría (`py-u5-q1` a `py-u5-q8`)**

1. **`py-u5-q1`** *(Tema: Aliasing vs copia)*
   - **Enunciado**: ¿Qué imprime el siguiente código?
   - **codeSnippet**:
```python
a = [1, 2]
b = a
b.append(3)
print(a)
```
   - **Opciones**:
     - `A`: `[1, 2]`
     - `B`: `[1, 2, 3]`
     - `C`: `[3]`
     - `D`: `TypeError`
   - **Respuesta correcta**: `B`
   - **Explicación**: `b = a` crea un alias hacia la misma lista en memoria; mutar `b` también refleja el cambio al leer `a`.

2. **`py-u5-q2`** *(Tema: Conjuntos)*
   - **Enunciado**: ¿Qué expresión crea correctamente un conjunto vacío en Python?
   - **Opciones**:
     - `A`: `{}`
     - `B`: `[]`
     - `C`: `set()`
     - `D`: `(,)`
   - **Respuesta correcta**: `C`
   - **Explicación**: `{}` representa un diccionario vacío; para un conjunto vacío se requiere `set()`.

3. **`py-u5-q3`** *(Tema: Diccionarios)*
   - **Enunciado**: ¿Qué hace `d.setdefault("tags", []).append("py")` cuando `"tags"` aún no existe en `d`?
   - **Opciones**:
     - `A`: Lanza `KeyError`
     - `B`: Devuelve `None` sin modificar `d`
     - `C`: Reemplaza todo el diccionario por una lista
     - `D`: Inserta `"tags": []` en `d`, la devuelve y agrega `"py"` a esa lista
   - **Respuesta correcta**: `D`
   - **Explicación**: `.setdefault` asigna el valor por defecto si la clave falta y devuelve esa misma lista, permitiendo encadenar `.append("py")`.

4. **`py-u5-q4`** *(Tema: `defaultdict`)*
   - **Enunciado**: ¿Cuál es la forma válida de crear un `defaultdict` que inicie cada nueva clave con una lista vacía?
   - **Opciones**:
     - `A`: `defaultdict(list)`
     - `B`: `defaultdict([])`
     - `C`: `defaultdict(list())`
     - `D`: `defaultdict("list")`
   - **Respuesta correcta**: `A`
   - **Explicación**: `defaultdict` recibe una función fábrica invocable (*callable*), como el tipo `list` sin paréntesis.

5. **`py-u5-q5`** *(Tema: `deque`)*
   - **Enunciado**: ¿Qué ventaja principal ofrece `deque.popleft()` frente a `list.pop(0)` en colas largas?
   - **Opciones**:
     - `A`: Ordena automáticamente los elementos restantes
     - `B`: Opera en tiempo $O(1)$ sin desplazar el resto de elementos
     - `C`: Convierte la cola en conjunto eliminando duplicados
     - `D`: Permite usar listas mutables como claves de diccionario
   - **Respuesta correcta**: `B`
   - **Explicación**: `deque` está implementado como una lista doblemente enlazada de bloques, por lo que extraer del extremo izquierdo cuesta $O(1)$ frente a $O(n)$ en `list.pop(0)`.

6. **`py-u5-q6`** *(Tema: Tuplas como claves compuestas)*
   - **Enunciado**: ¿Por qué una tupla `("AR", "express")` funciona como clave de un diccionario mientras una lista `["AR", "express"]` lanza `TypeError`?
   - **Opciones**:
     - `A`: Porque las tuplas solo pueden almacenar cadenas de texto
     - `B`: Porque los diccionarios ordenan las tuplas alfabéticamente
     - `C`: Porque una tupla de elementos inmutables es hasheable, mientras `list` es mutable y no hasheable
     - `D`: Porque `list` supera el límite de tamaño de clave
   - **Respuesta correcta**: `C`
   - **Explicación**: Las claves de `dict` deben ser inmutables y hasheables; las tuplas con elementos inmutables cumplen esa condición, pero las listas mutables lanzan `TypeError: unhashable type: 'list'`.

7. **`py-u5-q7`** *(Tema: Diccionarios anidados y `.pop()`)*
   - **Enunciado**: ¿Qué ocurre al ejecutar `d.pop("token", "ausente")` cuando la clave `"token"` **no** está en `d`?
   - **Opciones**:
     - `A`: Devuelve `"ausente"` sin lanzar `KeyError` y deja `d` sin cambios
     - `B`: Inserta `"token": "ausente"` en `d` y devuelve `None`
     - `C`: Lanza `KeyError: 'token'`
     - `D`: Elimina la última clave de `d`
   - **Respuesta correcta**: `A`
   - **Explicación**: Pasar un segundo argumento de respaldo a `.pop(clave, respaldo)` evita `KeyError` cuando la clave está ausente y devuelve dicho respaldo.

8. **`py-u5-q8`** *(Tema: `numpy` — ejes y producto `@`)*
   - **Enunciado**: Dada una matriz 2D `m` de `numpy` con `m.shape == (3, 4)` y un vector `w` con `w.shape == (4,)`, ¿qué devuelven `m.sum(axis=1)` y `(m @ w).shape` respectivamente?
   - **Opciones**:
     - `A`: Un arreglo de 4 elementos (suma por columna) y `(4,)`
     - `B`: Un escalar entero y `ValueError`
     - `C`: Una matriz `(3, 4)` y `(3, 4)`
     - `D`: Un arreglo de 3 elementos (suma por fila) y `(3,)`
   - **Respuesta correcta**: `D`
   - **Explicación**: `axis=1` colapsa las columnas devolviendo un total por cada una de las 3 filas, y `(3, 4) @ (4,)` produce un vector de forma `(3,)`.

**Parte 2 — Práctica (`py-u5-p1` a `py-u5-p3`)**

1. **`py-u5-p1` — Auditoría de etiquetas únicas y comparación entre equipos**
   - **Enunciado**: Tienes `equipo_a = ["api", "sql", "api", "cache"]` y `equipo_b = ["sql", "auth", "docker"]`. Elimina duplicados de `equipo_a` preservando su orden con `dict.fromkeys()`, luego usa conjuntos para imprimir en orden alfabético las habilidades compartidas (`&`) y las que solo tiene el equipo A (`-`).
   - **Código inicial (`initialCode`)**:
```python
equipo_a = ["api", "sql", "api", "cache"]
equipo_b = ["sql", "auth", "docker"]
# Imprime: 1) unicos de equipo_a en orden, 2) compartidas ordenadas, 3) solo en A ordenadas
```
   - **Salida esperada (`expectedOutput`)**:
```text
['api', 'sql', 'cache']
['sql']
['api', 'cache']
```
   - **Validación**: `mustContain: ["dict.fromkeys(", "&", "-", "sorted("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Convierte a `set(equipo_a)` y `set(equipo_b)` para usar `&` y `-`, envolviendo ambas salidas en `sorted(...)`.

2. **`py-u5-p2` — Analizador de registros con `defaultdict`, `Counter` y despacho**
   - **Enunciado**: Dados `logs = [("auth", "ok"), ("db", "err"), ("auth", "err"), ("auth", "ok")]`, agrupa los estados por servicio usando `defaultdict(list)`, luego imprime los 2 pares `(servicio, cantidad)` más frecuentes usando `Counter` sobre los nombres de servicio (`[s for s, _ in logs]`), y finalmente muestra `dict(grupos)`.
   - **Código inicial (`initialCode`)**:
```python
from collections import Counter, defaultdict

logs = [("auth", "ok"), ("db", "err"), ("auth", "err"), ("auth", "ok")]
# Agrupa estados con defaultdict(list) y cuenta servicios con Counter
```
   - **Salida esperada (`expectedOutput`)**:
```text
[('auth', 3), ('db', 1)]
{'auth': ['ok', 'err', 'ok'], 'db': ['err']}
```
   - **Validación**: `mustContain: ["defaultdict(list)", "Counter(", ".most_common("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `Counter(servicio for servicio, _ in logs).most_common(2)` cuenta cuántas veces aparece cada servicio.

3. **`py-u5-p3` — Matriz de calificaciones 2D y ponderación con `numpy`**
   - **Enunciado**: Dada la matriz `puntajes = np.array([[8, 9, 10], [6, 7, 8], [9, 9, 9]])` (3 estudiantes × 3 evaluaciones) y `pesos = np.array([0.2, 0.3, 0.5])`, imprime en cuatro líneas: 1) `puntajes.shape`, 2) la última columna (`puntajes[:, 2].tolist()`), 3) el promedio por evaluación (`axis=0`) redondeado a 2 decimales (`np.round(..., 2).tolist()`), y 4) la nota final ponderada de cada estudiante mediante `@` redondeada a 2 decimales (`np.round(..., 2).tolist()`).
   - **Código inicial (`initialCode`)**:
```python
import numpy as np

puntajes = np.array([[8, 9, 10], [6, 7, 8], [9, 9, 9]])
pesos = np.array([0.2, 0.3, 0.5])
# Imprime shape, última columna, promedio por evaluación (axis=0) y nota final (@)
```
   - **Salida esperada (`expectedOutput`)**:
```text
(3, 3)
[10, 8, 9]
[7.67, 8.33, 9.0]
[9.3, 7.3, 9.0]
```
   - **Validación**: `mustContain: [".shape", "[:, 2]", "axis=0", "@"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Usa `np.round(puntajes.mean(axis=0), 2).tolist()` y `np.round(puntajes @ pesos, 2).tolist()`.

---

### Unidad 6: Programación Orientada a Objetos idiomática (`poo-en-python`)

**Descripción de la unidad**: Modela entidades con clases, atributos de instancia frente a atributos de clase y propiedades validadas (`@property`); diseña jerarquías limpias con `super()`, composición y *duck typing*, y domina métodos especiales (*dunder*) y `@dataclass`.

#### Lección U6-L01: Clases, `__init__`, atributos de instancia vs clase y `@property`

- **Código**: `U6-L01`
- **Título**: Clases, `__init__`, atributos de instancia vs clase y `@property`
- **previousTitles**: `["Representar un objeto con una clase", "El Paradigma de Objetos", "Inicializar atributos de una instancia", "Clases e Instancias", "Definir métodos de instancia", "Métodos de Instancia", "Diseñar una clase con estado y comportamiento", "Construye el Núcleo de IA"]`
- **Duración estimada**: `25 min`
- **xpReward**: `115`
- **Prerequisito**: `Examen de la Unidad 5`

**Objetivo pedagógico**: Definir clases con inicialización en `__init__`, distinguir atributos compartidos de clase frente a atributos propios de instancia (`self.attr`), y proteger invariantes usando `@property` y su *setter* en lugar de getters/setters estilo Java.

**Contexto práctico**: En modelos de dominio como cuentas bancarias, productos o sensores, necesitamos garantizar que el precio nunca sea negativo o que la temperatura se convierta coherentemente sin romper el acceso limpio `objeto.precio`.

**Teoría detallada**:
Una clase (`class Cuenta:`) actúa como plano para crear objetos o instancias (`c = Cuenta("Ada", 100)`). El método `__init__(self, ...)` inicializa el estado propio de cada objeto guardándolo en `self`: `self.titular = titular`. En Python, `self` representa explícitamente la instancia receptora del método.

Los **atributos de clase** se definen directamente en el cuerpo de la clase (fuera de `__init__`) y se comparten entre todas las instancias (ideales para constantes como `moneda = "USD"` o contadores globales). Nunca definas una lista mutable como atributo de clase si cada instancia necesita su propia lista, porque todas la compartirían.

Para validar lecturas o escrituras sin cambiar la sintaxis de acceso por punto, Python utiliza **`@property`**:
- Un método decorado con `@property` se lee como atributo (`cuenta.saldo`).
- Un método decorado con `@saldo.setter` intercepta asignaciones (`cuenta.saldo = 200`) para validar reglas de negocio o lanzar `ValueError`. Los atributos internos suelen prefijarse con un guion bajo (`self._saldo`) por convención de uso privado.

**Comparación y errores comunes**:
- Olvidar `self` como primer parámetro de un método de instancia produce `TypeError` al invocarlo.
- Declarar `items = []` a nivel de clase y hacer `self.items.append(x)` provoca que todas las instancias compartan la misma lista.
- Escribir `self.saldo = saldo` dentro de un `@saldo.setter` provoca recursión infinita (`RecursionError`); el almacenamiento interno debe ir en `self._saldo`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Atributo de clase**: `Producto.iva = 0.21` vive en la clase y es visible por todas las instancias.
2. **Paso 2 — Instanciación (`__init__`)**: `p1 = Producto("Libro", 20)` crea un espacio de nombres propio para `p1` y ejecuta el setter `self.precio = 20`.
3. **Paso 3 — Validación vía `@property`**: Al asignar `p1.precio = -5`, el `@precio.setter` intercepta el `-5` y lanza `ValueError` antes de dañar `p1._precio`.
4. **Paso 4 — Propiedad calculada**: Leer `p1.precio_final` calcula dinámicamente `self._precio * (1 + self.iva)`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u6-l1-ejemplo-1` — Atributo de clase vs instancia y método de negocio**:
  Lleva la cuenta de instancias creadas en la clase mientras cada objeto mantiene su propio nombre y saldo.
```python
class Cuenta:
    moneda = "USD"
    total_cuentas = 0

    def __init__(self, titular: str, saldo: float = 0.0) -> None:
        self.titular = titular
        self.saldo = saldo
        Cuenta.total_cuentas += 1

    def depositar(self, monto: float) -> None:
        if monto > 0:
            self.saldo += monto


c1 = Cuenta("Ada", 50)
c2 = Cuenta("Max")
c1.depositar(25)

print(f"{c1.titular}: {c1.saldo} {c1.moneda}")
print(f"{c2.titular}: {c2.saldo} {c2.moneda}")
print("Cuentas creadas:", Cuenta.total_cuentas)
```
  **`expectedOutput`**:
```text
Ada: 75 USD
Max: 0.0 USD
Cuentas creadas: 2
```

- **`py-u6-l1-ejemplo-2` — Encapsulación idiomática con `@property` y setter**:
  Valida que la temperatura nunca baje del cero absoluto (`-273.15` °C) y expone una propiedad calculada en Kelvin.
```python
class Sensor:
    def __init__(self, celsius: float) -> None:
        self.celsius = celsius

    @property
    def celsius(self) -> float:
        return self._celsius

    @celsius.setter
    def celsius(self, valor: float) -> None:
        if valor < -273.15:
            raise ValueError("Por debajo del cero absoluto")
        self._celsius = valor

    @property
    def kelvin(self) -> float:
        return round(self._celsius + 273.15, 2)


s = Sensor(25)
print(s.celsius, s.kelvin)
```
  **`expectedOutput`**:
```text
25 298.15
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u6-l1-ex1` — Clase `Temporizador` con estado y método**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Implementar `__init__` y métodos de instancia usando `self`.
   - **Enunciado**: Completa la clase `Temporizador`: guarda `minutos` en `__init__`, define `avanzar(delta)` para restar `delta` sin bajar de `0`, y `estado()` para devolver `f"Quedan {self.minutos} min"`. Pruébala iniciando en `25`, avanzando `10` e imprimiendo `estado()`.
   - **Código inicial (`initialCode`)**:
```python
class Temporizador:
    def __init__(self, minutos: int) -> None:
        pass

    def avanzar(self, delta: int) -> None:
        pass

    def estado(self) -> str:
        pass


t = Temporizador(25)
t.avanzar(10)
print(t.estado())
```
   - **Salida esperada (`expectedOutput`)**:
```text
Quedan 15 min
```
   - **Validación**: `mustContain: ["self.minutos", "max(0,"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: En `avanzar`, usa `self.minutos = max(0, self.minutos - delta)`.

2. **`py-u6-l1-ex2` — Propiedad calculada y validada con `@property`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Definir `@property` de solo lectura calculada y un setter que valide el rango.
   - **Enunciado**: Crea la clase `Rectangulo(ancho, alto)` donde `ancho` y `alto` usen `@property` para rechazar valores `<= 0` con `ValueError`, y una propiedad de solo lectura `area` que devuelva `ancho * alto`. Instancia `r = Rectangulo(4, 5)`, imprime `r.area`, luego cambia `r.ancho = 7` e imprime el nuevo `r.area`.
   - **Código inicial (`initialCode`)**:
```python
class Rectangulo:
    def __init__(self, ancho: int, alto: int) -> None:
        self.ancho = ancho
        self.alto = alto

    # Implementa @property para ancho (con setter > 0), alto y area


r = Rectangulo(4, 5)
print(r.area)
r.ancho = 7
print(r.area)
```
   - **Salida esperada (`expectedOutput`)**:
```text
20
35
```
   - **Validación**: `mustContain: ["@property", ".setter", "raise ValueError"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Guarda los valores internos en `self._ancho` y `self._alto` dentro de cada setter.

3. **`py-u6-l1-ex3` — Corregir lista compartida como atributo de clase**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Mover un atributo mutable de clase a `__init__` para aislar instancias.
   - **Enunciado**: En este código, ambos carritos comparten la misma lista `items` porque se definió como atributo de clase. Corrígelo para que cada `Carrito` tenga su propia lista independiente e imprima `['Pan']` y `['Leche']`.
   - **Código inicial (`initialCode`)**:
```python
class Carrito:
    items: list[str] = []

    def agregar(self, producto: str) -> None:
        self.items.append(producto)


c1 = Carrito()
c2 = Carrito()
c1.agregar("Pan")
c2.agregar("Leche")
print(c1.items)
print(c2.items)
```
   - **Salida esperada (`expectedOutput`)**:
```text
['Pan']
['Leche']
```
   - **Validación**: `mustContain: ["def __init__(self", "self.items = []"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Define `def __init__(self) -> None: self.items: list[str] = []` y elimina `items = []` del cuerpo de la clase.

4. **`py-u6-l1-ex4` — Cuenta bancaria con tarifa de clase y `@property`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar atributo de clase, `__init__`, `@property` con setter y actualización controlada.
   - **Enunciado**: Diseña `Billetera(dueno, saldo)` con un atributo de clase `comision_fija = 2`. Protege `saldo` con `@property` y `@saldo.setter` (si `< 0` lanza `ValueError`), y define `retirar(monto)` que descuente `monto + self.comision_fija` solo si alcanza el saldo (devolviendo `True` o `False`). Ejecuta dos retiros de `40` y `20` sobre `Billetera("Sol", 50)` e imprime cada resultado booleano y el saldo final.
   - **Código inicial (`initialCode`)**:
```python
class Billetera:
    comision_fija = 2
    # Implementa __init__, @property saldo y retirar(monto)


b = Billetera("Sol", 50)
print(b.retirar(40))
print(b.retirar(20))
print(b.saldo)
```
   - **Salida esperada (`expectedOutput`)**:
```text
True
False
8
```
   - **Validación**: `mustContain: ["comision_fija", "@property", "@saldo.setter"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: El primer retiro cuesta `40 + 2 = 42` (saldo queda en `8`); el segundo cuesta `20 + 2 = 22 > 8`, por lo que retorna `False` sin cambiar `saldo`.

---

#### Lección U6-L02: Herencia, `super()`, composición y polimorfismo por duck typing

- **Código**: `U6-L02`
- **Título**: Herencia, `super()`, composición y polimorfismo por duck typing
- **previousTitles**: `["Reutilizar comportamiento con herencia", "Herencia", "Cambiar el comportamiento de un método", "Polimorfismo"]`
- **Duración estimada**: `25 min`
- **xpReward**: `120`
- **Prerequisito**: `U6-L01`

**Objetivo pedagógico**: Extender clases con herencia y `super()`, decidir cuándo preferir **composición** ("tiene un") sobre herencia ("es un"), y aplicar polimorfismo en Python mediante *duck typing* (y `Protocol` opcional).

**Contexto práctico**: En lugar de duplicar lógica entre tipos de notificaciones o vehículos, la herencia comparte código base cuando existe relación "es un", mientras la composición ensambla piezas intercambiables (como un motor o una estrategia de descuento) y el *duck typing* permite procesar cualquier objeto que exponga el método esperado.

**Teoría detallada**:
Una subclase `class Empleado(Persona):` hereda métodos y atributos de `Persona`. Cuando la subclase define su propio `__init__` o sobrescribe un método, usa **`super().__init__(...)`** para ejecutar la inicialización de la clase padre sin repetir código ni nombrar explícitamente a la clase base.

Sin embargo, la herencia excesiva acopla fuertemente el código. Regla de diseño clásica:
- Usa **herencia** para relaciones claras **"es un"** (un `Gato` es un `Animal`).
- Usa **composición** para relaciones **"tiene un"** (un `Pedido` tiene un `CalculadorImpuesto`). La composición facilita cambiar piezas en tiempo de ejecución.

En Python, el **polimorfismo** no exige que dos clases hereden de un mismo ancestro: basta el **duck typing** (*"si camina como pato y grazna como pato, es un pato"*). Si una función llama `objeto.enviar(msg)`, aceptará cualquier clase que defina `.enviar(msg)`, compartan o no superclase. Desde Python 3.8+, `typing.Protocol` permite documentar estáticamente estos contratos estructurales.

**Comparación y errores comunes**:
- Sobrescribir `__init__` en una subclase olvidando llamar a `super().__init__(...)` deja sin crear los atributos de la clase base y provoca `AttributeError`.
- Heredar de `Lista` o `Usuario` solo para reutilizar una función auxiliar cuando en realidad un objeto *contiene* al otro (usa composición en su lugar).
- Abusar de `isinstance(x, Tipo)` rompe el polimorfismo por *duck typing*; es preferible invocar el método común directamente.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Búsqueda en subclase**: Al llamar `dev.presentar()`, Python busca primero en `Desarrollador`, luego sube a `Empleado` (MRO).
2. **Paso 2 — `super().__init__`**: `Desarrollador.__init__` delega `nombre` a `Empleado.__init__` y luego guarda `self.lenguaje`.
3. **Paso 3 — Composición**: `Informe(exportador)` guarda `self.exportador` como atributo en lugar de heredar de `ExportadorJSON`.
4. **Paso 4 — Duck typing**: `notificar_todos([Email(), SMS()], "Hola")` llama `.enviar("Hola")` en cada objeto sin exigir herencia común.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u6-l2-ejemplo-1` — Herencia con `super()` y sobrescritura extendida**:
  Reutiliza el inicializador y cálculo base del padre añadiendo un bono en la subclase.
```python
class Empleado:
    def __init__(self, nombre: str, base: int) -> None:
        self.nombre = nombre
        self.base = base

    def pago_mensual(self) -> int:
        return self.base


class Gerente(Empleado):
    def __init__(self, nombre: str, base: int, bono: int) -> None:
        super().__init__(nombre, base)
        self.bono = bono

    def pago_mensual(self) -> int:
        return super().pago_mensual() + self.bono


equipo = [Empleado("Luz", 2000), Gerente("Sol", 3000, 500)]
for persona in equipo:
    print(f"{persona.nombre}: ${persona.pago_mensual()}")
```
  **`expectedOutput`**:
```text
Luz: $2000
Sol: $3500
```

- **`py-u6-l2-ejemplo-2` — Composición + polimorfismo por duck typing**:
  Un `Reporte` recibe cualquier formateador compatible que implemente `.formatear(datos)`.
```python
class FormatoTexto:
    def formatear(self, items: list[str]) -> str:
        return ", ".join(items)


class FormatoLista:
    def formatear(self, items: list[str]) -> str:
        return " | ".join(f"[{x}]" for x in items)


class Reporte:
    def __init__(self, formateador) -> None:
        self.formateador = formateador

    def publicar(self, items: list[str]) -> str:
        return self.formateador.formatear(items)


datos = ["CPU", "Memoria"]
print(Reporte(FormatoTexto()).publicar(datos))
print(Reporte(FormatoLista()).publicar(datos))
```
  **`expectedOutput`**:
```text
CPU, Memoria
[CPU] | [Memoria]
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u6-l2-ex1` — Subclase con `super().__init__`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Heredar atributos con `super()` y añadir un atributo propio.
   - **Enunciado**: Dada la clase base `Recurso(titulo)`, crea la subclase `Video(titulo, duracion)` que llame a `super().__init__(titulo)`, guarde `self.duracion = duracion` y sobrescriba `etiqueta()` para devolver `f"Video: {self.titulo} ({self.duracion}m)"`. Pruébala con `Video("Decoradores", 12)`.
   - **Código inicial (`initialCode`)**:
```python
class Recurso:
    def __init__(self, titulo: str) -> None:
        self.titulo = titulo

    def etiqueta(self) -> str:
        return f"Recurso: {self.titulo}"


# Define Video heredando de Recurso y usando super()
```
   - **Salida esperada (`expectedOutput`)**:
```text
Video: Decoradores (12m)
```
   - **Validación**: `mustContain: ["class Video(Recurso):", "super().__init__("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `super().__init__(titulo)` inicializa `self.titulo` en `Recurso`.

2. **`py-u6-l2-ex2` — Polimorfismo por duck typing sin herencia común**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Escribir una función polimórfica que invoque un método común en clases independientes.
   - **Enunciado**: Define dos clases sin clase base común: `Tarjeta` (su método `pagar(monto)` devuelve `f"Tarjeta OK: ${monto}"`) y `BilleteraDigital` (su método `pagar(monto)` devuelve `f"Billetera OK: ${monto}"`). Implementa `procesar_cobros(medios, monto)` que recorra `medios` e imprima el resultado de `.pagar(monto)` de cada uno para `monto = 50`.
   - **Código inicial (`initialCode`)**:
```python
# Define Tarjeta, BilleteraDigital y procesar_cobros(medios, monto)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Tarjeta OK: $50
Billetera OK: $50
```
   - **Validación**: `mustContain: ["def pagar(", "def procesar_cobros("]`, `mustNotContain: ["isinstance("]`.
   - **Pista (`hint`)**: Dentro de `procesar_cobros`, haz simplemente `for medio in medios: print(medio.pagar(monto))`.

3. **`py-u6-l2-ex3` — Corregir `AttributeError` por olvidar `super().__init__`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Identificar atributos faltantes en herencia cuando se sobrescribe `__init__` sin llamar a `super()`.
   - **Enunciado**: El siguiente código falla con `AttributeError: 'LibroDigital' object has no attribute 'titulo'` porque `LibroDigital.__init__` omite `super().__init__(titulo)`. Además sobrescribe `info()` olvidando devolver el texto padre con `super().info()`. Corrígelo para imprimir `Python 3 - 4.5 MB`.
   - **Código inicial (`initialCode`)**:
```python
class Libro:
    def __init__(self, titulo: str) -> None:
        self.titulo = titulo

    def info(self) -> str:
        return self.titulo


class LibroDigital(Libro):
    def __init__(self, titulo: str, mb: float) -> None:
        self.mb = mb

    def info(self) -> str:
        return f"{self.mb} MB"


doc = LibroDigital("Python 3", 4.5)
print(doc.info())
```
   - **Salida esperada (`expectedOutput`)**:
```text
Python 3 - 4.5 MB
```
   - **Validación**: `mustContain: ["super().__init__(titulo)", "super().info()"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Llama a `super().__init__(titulo)` dentro de `__init__` y usa `f"{super().info()} - {self.mb} MB"` en `info()`.

4. **`py-u6-l2-ex4` — Carrito con estrategia de descuento por composición**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar composición ("tiene una estrategia") y duck typing para cambiar comportamiento sin subclasear.
   - **Enunciado**: Implementa `SinDescuento` (`.aplicar(total)` devuelve `total`) y `DescuentoPorcentaje(pct)` (`.aplicar(total)` devuelve `round(total * (1 - self.pct / 100), 2)`). Luego implementa `Pedido(subtotal, estrategia)` cuyo método `total_final()` delegue en `self.estrategia.aplicar(self.subtotal)`. Imprime el total para `Pedido(100, SinDescuento())` y `Pedido(100, DescuentoPorcentaje(15))`.
   - **Código inicial (`initialCode`)**:
```python
# Implementa SinDescuento, DescuentoPorcentaje y Pedido usando composición
```
   - **Salida esperada (`expectedOutput`)**:
```text
100
85.0
```
   - **Validación**: `mustContain: ["def aplicar(", "self.estrategia"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `Pedido` recibe la instancia de estrategia en `__init__` y la guarda en `self.estrategia`.

---

#### Lección U6-L03: Métodos dunder (`__str__`, `__repr__`, `__len__`, `__eq__`) y `@dataclass` moderno

- **Código**: `U6-L03`
- **Título**: Métodos dunder (`__str__`, `__repr__`, `__len__`, `__eq__`) y `@dataclass` moderno
- **previousTitles**: `[]`
- **Duración estimada**: `25 min`
- **xpReward**: `125`
- **Prerequisito**: `U6-L02`

**Objetivo pedagógico**: Integrar clases personalizadas con los protocolos nativos de Python mediante métodos *dunder* (`__str__`, `__repr__`, `__len__`, `__eq__`), y reducir código repetitivo usando `@dataclass` moderno (`frozen=True`, `field(default_factory=...)`).

**Contexto práctico**: Las clases contenedoras de datos suelen necesitar igualdad por valor (`p1 == p2`), representación legible en consola (`print(p1)`), soporte para `len(caja)` y ordenamiento o inmutabilidad. `@dataclass` genera estos métodos automáticamente de forma segura.

**Teoría detallada**:
Los **métodos dunder** (*double underscore*, como `__str__`) conectan tus objetos con operadores y funciones integradas de Python:
- `__repr__(self)`: representación técnica no ambigua para desarrolladores (idealmente válida para reconstruir el objeto, usada por `repr()` y listas).
- `__str__(self)`: representación amigable para usuarios finales (usada por `print()` y `str()`; si falta, Python recurre a `__repr__`).
- `__len__(self)`: permite usar `len(obj)` y también determina la *truthiness* (`bool(obj)`) si no hay `__bool__`.
- `__eq__(self, otro)`: define cuándo dos objetos son iguales con `==` (si `otro` no es del tipo compatible, devuelve `NotImplemented`).

Para clases centradas en datos, el decorador `@dataclass` de `dataclasses` genera automáticamente `__init__`, `__repr__` y `__eq__`. Con `@dataclass(frozen=True)` obtienes instancias **inmutables** (y hasheables para usar en `set` o claves de `dict`). Para valores por defecto mutables como listas, usa `field(default_factory=list)`.

**Comparación y errores comunes**:
- Sin `__eq__` (o `@dataclass`), `Punto(1, 2) == Punto(1, 2)` devuelve `False` porque por defecto compara identidad en memoria (`is`), no contenido.
- Escribir `tags: list[str] = []` dentro de un `@dataclass` lanza `ValueError: mutable default ... is not allowed`: el decorador te protege obligando a usar `field(default_factory=list)`.
- Devolver `False` directamente en `__eq__` para tipos desconocidos en lugar de `NotImplemented` impide que la otra clase intente comparar.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `print(obj)`**: Busca `__str__`; si no existe, usa `__repr__`.
2. **Paso 2 — `a == b`**: Invoca `a.__eq__(b)` comparando atributo por atributo en vez de direcciones de memoria.
3. **Paso 3 — `len(caja)`**: Invoca `caja.__len__()` devolviendo un entero `>= 0`.
4. **Paso 4 — `@dataclass(frozen=True)`**: Genera `__init__`, `__repr__`, `__eq__` y `__hash__`, bloqueando modificaciones posteriores con `FrozenInstanceError`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u6-l3-ejemplo-1` — Protocolo completo con métodos dunder**:
  Implementa una lista de tareas con `__len__`, `__str__`, `__repr__` y `__eq__`.
```python
class ListaTareas:
    def __init__(self, nombre: str, tareas: list[str]) -> None:
        self.nombre = nombre
        self.tareas = tareas

    def __len__(self) -> int:
        return len(self.tareas)

    def __str__(self) -> str:
        return f"Lista '{self.nombre}' ({len(self)} tareas)"

    def __repr__(self) -> str:
        return f"ListaTareas(nombre={self.nombre!r}, tareas={self.tareas!r})"

    def __eq__(self, otro: object) -> bool:
        if not isinstance(otro, ListaTareas):
            return NotImplemented
        return self.nombre == otro.nombre and self.tareas == otro.tareas


a = ListaTareas("Hoy", ["Leer", "Practicar"])
b = ListaTareas("Hoy", ["Leer", "Practicar"])

print(a)
print(repr(a))
print("Cantidad:", len(a), "| Iguales:", a == b)
```
  **`expectedOutput`**:
```text
Lista 'Hoy' (2 tareas)
ListaTareas(nombre='Hoy', tareas=['Leer', 'Practicar'])
Cantidad: 2 | Iguales: True
```

- **`py-u6-l3-ejemplo-2` — `@dataclass` moderno con `frozen=True` y `default_factory`**:
  Modela un producto inmutable y un carrito con lista independiente por instancia.
```python
from dataclasses import dataclass, field


@dataclass(frozen=True)
class Producto:
    nombre: str
    precio: float


@dataclass
class Resumen:
    cliente: str
    productos: list[Producto] = field(default_factory=list)


p1 = Producto("Cuaderno", 4.5)
p2 = Producto("Cuaderno", 4.5)
r = Resumen("Ada")
r.productos.append(p1)

print(p1)
print("Iguales:", p1 == p2, "| Unicos en set:", len({p1, p2}))
print(r)
```
  **`expectedOutput`**:
```text
Producto(nombre='Cuaderno', precio=4.5)
Iguales: True | Unicos en set: 1
Resumen(cliente='Ada', productos=[Producto(nombre='Cuaderno', precio=4.5)])
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u6-l3-ex1` — Representación y longitud con `__str__` y `__len__`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Implementar `__str__` y `__len__` para integrar una clase con `print()` y `len()`.
   - **Enunciado**: Crea la clase `Mazo(cartas: list[str])` con `__len__` devolviendo la cantidad de cartas y `__str__` devolviendo `f"Mazo con {len(self)} cartas"`. Imprime `m = Mazo(["As", "Rey", "Reina"])` y `len(m)` en dos líneas.
   - **Código inicial (`initialCode`)**:
```python
class Mazo:
    def __init__(self, cartas: list[str]) -> None:
        self.cartas = cartas

    # Define __len__ y __str__


m = Mazo(["As", "Rey", "Reina"])
print(m)
print(len(m))
```
   - **Salida esperada (`expectedOutput`)**:
```text
Mazo con 3 cartas
3
```
   - **Validación**: `mustContain: ["def __len__", "def __str__"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Dentro de `__str__` puedes reutilizar `len(self)`.

2. **`py-u6-l3-ex2` — Igualdad por valor con `__eq__` y `__repr__`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Implementar `__repr__` e igualdad estructural segura en `__eq__`.
   - **Enunciado**: Crea la clase `Version(mayor: int, menor: int)` con `__repr__` devolviendo `f"Version({self.mayor}, {self.menor})"` y `__eq__` comparando ambos campos (retornando `NotImplemented` si `otro` no es `Version`). Imprime `repr(Version(3, 11))` y `Version(3, 11) == Version(3, 11)`.
   - **Código inicial (`initialCode`)**:
```python
class Version:
    def __init__(self, mayor: int, menor: int) -> None:
        self.mayor = mayor
        self.menor = menor

    # Implementa __repr__ y __eq__


v1 = Version(3, 11)
v2 = Version(3, 11)
print(repr(v1))
print(v1 == v2)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Version(3, 11)
True
```
   - **Validación**: `mustContain: ["def __repr__", "def __eq__", "NotImplemented"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Verifica `if not isinstance(otro, Version): return NotImplemented`.

3. **`py-u6-l3-ex3` — Corregir valor por defecto mutable en `@dataclass`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Usar `field(default_factory=list)` en una dataclass para evitar `ValueError`.
   - **Enunciado**: La siguiente `@dataclass` falla al definirse porque asigna `etiquetas: list[str] = []` directamente. Corrígela importando `field` y usando `default_factory=list` para que dos instancias tengan listas separadas y se imprima `['py']` y `[]`.
   - **Código inicial (`initialCode`)**:
```python
from dataclasses import dataclass


@dataclass
class Articulo:
    titulo: str
    etiquetas: list[str] = []


a1 = Articulo("Guía")
a2 = Articulo("Notas")
a1.etiquetas.append("py")
print(a1.etiquetas)
print(a2.etiquetas)
```
   - **Salida esperada (`expectedOutput`)**:
```text
['py']
[]
```
   - **Validación**: `mustContain: ["field", "default_factory=list"]`, `mustNotContain: ["= []"]`.
   - **Pista (`hint`)**: Importa `field` desde `dataclasses` y declara `etiquetas: list[str] = field(default_factory=list)`.

4. **`py-u6-l3-ex4` — Modelo inmutable con `@dataclass(frozen=True)` y `__str__`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `@dataclass(frozen=True)`, un método calculado y `__str__` personalizado.
   - **Enunciado**: Define `@dataclass(frozen=True)` `Coordenada(lat: float, lon: float)` con un método `__str__` que devuelva `f"({self.lat}, {self.lon})"` y una propiedad `en_origen` que devuelva `self.lat == 0 and self.lon == 0`. Crea `p1 = Coordenada(0, 0)` y `p2 = Coordenada(0, 0)`, e imprime `p1`, `p1.en_origen` y `len({p1, p2})`.
   - **Código inicial (`initialCode`)**:
```python
from dataclasses import dataclass

# Define Coordenada inmutable con __str__ y @property en_origen
```
   - **Salida esperada (`expectedOutput`)**:
```text
(0, 0)
True
1
```
   - **Validación**: `mustContain: ["@dataclass(frozen=True)", "def __str__", "@property"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Gracias a `frozen=True`, `Coordenada` es automáticamente hasheable y `{p1, p2}` elimina el duplicado dejando longitud `1`.

---

#### Examen de la Unidad 6: Dominio de Programación Orientada a Objetos idiomática

- **Código**: `EXAM-U6`
- **Título**: Examen de la Unidad 6: Programación Orientada a Objetos idiomática
- **Descripción**: Valida `__init__`, atributos de clase vs instancia, `@property`, herencia con `super()`, composición, *duck typing*, métodos *dunder* y `@dataclass`. Aprobar este examen otorga **200 XP** y desbloquea la **Unidad 7**.
- **xpReward**: `200`
- **passingScore**: `70`

**Parte 1 — Teoría (`py-u6-q1` a `py-u6-q5`)**

1. **`py-u6-q1`** *(Tema: Atributos de clase vs instancia)*
   - **Enunciado**: ¿Cuál es el riesgo de declarar `logs = []` directamente en el cuerpo de una clase en lugar de hacerlo en `__init__`?
   - **Opciones**:
     - `A`: Impide crear más de una instancia de la clase
     - `B`: Todas las instancias compartirán y mutarán la misma lista `logs`
     - `C`: Convierte automáticamente la lista en una tupla
     - `D`: Lanza `SyntaxError` en Python 3.11
   - **Respuesta correcta**: `B`
   - **Explicación**: Los atributos mutables definidos a nivel de clase residen en el diccionario de la clase y son compartidos por todas las instancias que no creen un atributo propio en `self`.

2. **`py-u6-q2`** *(Tema: `@property`)*
   - **Enunciado**: Dentro de un método `@edad.setter`, ¿por qué suele guardarse el valor en `self._edad` en vez de `self.edad`?
   - **Opciones**:
     - `A`: Porque `self.edad` volvería a invocar el mismo setter generando recursión infinita
     - `B`: Porque Python exige guion bajo en todos los enteros
     - `C`: Porque `@property` solo funciona con atributos privados dobles `__`
     - `D`: Para convertir el número en atributo de clase
   - **Respuesta correcta**: `A`
   - **Explicación**: Asignar a `self.edad` dispara de nuevo el descriptor `@edad.setter`, produciendo `RecursionError`.

3. **`py-u6-q3`** *(Tema: Herencia y `super()`)*
   - **Enunciado**: ¿Para qué sirve llamar a `super().__init__(...)` en una subclase?
   - **Opciones**:
     - `A`: Para eliminar los métodos de la clase padre
     - `B`: Para ejecutar el inicializador de la clase base según el orden de resolución (MRO)
     - `C`: Para convertir la subclase en `@dataclass`
     - `D`: Para impedir que otras clases hereden de ella
   - **Respuesta correcta**: `B`
   - **Explicación**: `super()` delega en la clase base correspondiente en el MRO, inicializando sus atributos sin duplicar lógica.

4. **`py-u6-q4`** *(Tema: Duck typing)*
   - **Enunciado**: ¿Qué caracteriza al polimorfismo por *duck typing* en Python?
   - **Opciones**:
     - `A`: Exige que todas las clases hereden de una misma clase abstracta
     - `B`: Requiere comprobar tipos con `type(x) == MiClase`
     - `C`: Solo importa que el objeto implemente los métodos o atributos esperados al usarse
     - `D`: Solo funciona dentro de módulos con `@dataclass`
   - **Respuesta correcta**: `C`
   - **Explicación**: En *duck typing*, la compatibilidad depende del comportamiento (métodos disponibles), no de la jerarquía de herencia.

5. **`py-u6-q5`** *(Tema: `@dataclass`)*
   - **Enunciado**: ¿Qué ventaja adicional aporta `@dataclass(frozen=True)` frente a `@dataclass` estándar?
   - **Opciones**:
     - `A`: Permite modificar los campos desde cualquier hilo sin restricciones
     - `B`: Hace que todos los métodos devuelvan `None`
     - `C`: Convierte las listas en `deque`
     - `D`: Vuelve inmutables las instancias y genera `__hash__` para usarlas en `set` o como claves de `dict`
   - **Respuesta correcta**: `D`
   - **Explicación**: `frozen=True` impide reasignar atributos tras crear la instancia y habilita el cálculo de hash cuando los campos son inmutables.

**Parte 2 — Práctica (`py-u6-p1` a `py-u6-p2`)**

1. **`py-u6-p1` — Modelo de producto con `@property` y herencia**
   - **Enunciado**: Implementa `Producto(nombre, precio)` donde `precio` use `@property` para validar `>= 0` (lanzando `ValueError` si es negativo) y `precio_final()` devuelva `self.precio`. Crea la subclase `ProductoConEnvio(nombre, precio, envio)` usando `super().__init__` que sobrescriba `precio_final()` devolviendo `super().precio_final() + self.envio`. Imprime `precio_final()` de `Producto("Libro", 20)` y `ProductoConEnvio("Monitor", 150, 15)`.
   - **Código inicial (`initialCode`)**:
```python
# Implementa Producto (con @property precio) y ProductoConEnvio (con super())
```
   - **Salida esperada (`expectedOutput`)**:
```text
20
165
```
   - **Validación**: `mustContain: ["@property", "super().__init__", "super().precio_final()"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Guarda el precio interno en `self._precio` dentro del setter.

2. **`py-u6-p2` — Inventario con `@dataclass` y métodos dunder**
   - **Enunciado**: Define `@dataclass(frozen=True)` `Item(nombre: str, cantidad: int)` y una clase `Caja` con `items: list[Item]`, `__len__` devolviendo el total de ítems en la lista (`len(self.items)`), y `__str__` devolviendo `f"Caja({len(self)} tipos)"`. Comprueba que dos `Item("Cable", 2)` son iguales (`True`) y muestra `Caja([Item("Cable", 2), Item("Adaptador", 1)])` y su `len`.
   - **Código inicial (`initialCode`)**:
```python
from dataclasses import dataclass

# Define Item (@dataclass(frozen=True)) y Caja (__len__, __str__)
```
   - **Salida esperada (`expectedOutput`)**:
```text
True
Caja(2 tipos)
2
```
   - **Validación**: `mustContain: ["@dataclass(frozen=True)", "def __len__", "def __str__"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: En `Caja`, define `__init__(self, items: list[Item])`, `__len__` y `__str__`, e imprime `Item("Cable", 2) == Item("Cable", 2)`, `print(caja)` y `print(len(caja))`.

---

### Unidad 7: Python profesional: errores, contexto y generadores (`python-avanzado`)

**Descripción de la unidad**: Diseña programas resilientes con jerarquías limpias de excepciones y encadenamiento `raise ... from`, administra recursos de forma determinista con gestores de contexto (`with` y `@contextmanager`), y construye tuberías perezosas y transversales con generadores (`yield`) y decoradores (`@wraps`).

#### Lección U7-L01: Manejo de excepciones (`try`/`except`/`else`/`finally`, `raise ... from`)

- **Código**: `U7-L01`
- **Título**: Manejo de excepciones (`try`/`except`/`else`/`finally`, `raise ... from`)
- **previousTitles**: `["Validar entradas y componer soluciones", "Diseñar módulos importables"]`
- **Duración estimada**: `25 min`
- **xpReward**: `130`
- **Prerequisito**: `Examen de la Unidad 6`

**Objetivo pedagógico**: Manejar errores esperados mediante el ciclo completo `try`/`except`/`else`/`finally`, definir excepciones de dominio heredando de `Exception` y preservar la causa original al traducir errores con `raise NuevaError(...) from err`.

**Contexto práctico**: Al validar entradas externas o convertir configuraciones, capturar únicamente excepciones específicas evita ocultar fallos inesperados, mientras que las excepciones personalizadas y el encadenamiento `from` permiten diagnosticar la causa raíz sin acoplar capas del sistema.

**Teoría detallada**:
En Python, el manejo de errores sigue la filosofía **EAFP** (*Easier to Ask for Forgiveness than Permission*): intenta la operación y captura la excepción específica esperada. La estructura completa tiene cuatro bloques:
- **`try`**: código mínimo que puede lanzar la excepción prevista.
- **`except TipoError as err`**: se ejecuta solo si ocurre ese error (nunca uses `except:` desnudo porque oculta errores de sintaxis o interrupciones).
- **`else`**: se ejecuta únicamente si el `try` tuvo éxito **sin lanzar excepciones**; evita capturar accidentalmente errores de código posterior.
- **`finally`**: se ejecuta **siempre**, haya habido error o no (incluso si hubo `return`).

Para modelar errores propios de negocio se crean subclases de `Exception`: `class SaldoInsuficienteError(Exception): pass`. Y cuando transformas una excepción técnica (como `ValueError` o `KeyError`) en una excepción de dominio, usa **`raise ErrorDominio("...") from err`** para guardar la causa original en el atributo `__cause__`.

**Comparación y errores comunes**:
- Escribir un `except:` vacío o `except Exception:` genérico traga bugs reales (`NameError`, `TypeError`) dificultando la depuración.
- Meter demasiado código dentro del `try` hace que un `except ValueError` capture otro `ValueError` que no correspondía al parseo inicial; mueve la lógica posterior al bloque `else`.
- Hacer `raise ErrorDominio(...)` sin `from err` pierde la traza explícita de encadenamiento (`__cause__`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `try` exitoso**: `n = int("12")` no falla; Python salta `except`.
2. **Paso 2 — Bloque `else`**: Al no haber excepción, corre `else:` para procesar `n * 2`.
3. **Paso 3 — Bloque `finally`**: Al finalizar `else:` (o `except:`), siempre ejecuta `finally:` antes de continuar.
4. **Paso 4 — Traducción con `from err`**: Si `int("abc")` lanza `ValueError as err`, `raise DatoInvalidoError(...) from err` preserva `err` en `nueva.__cause__`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u7-l1-ejemplo-1` — Ciclo completo `try / except / else / finally`**:
  Distingue exactamente qué rama corre cuando la conversión funciona frente a cuando falla.
```python
def parsear_entero(texto: str) -> int | None:
    try:
        numero = int(texto)
    except ValueError:
        print(f"Error al convertir '{texto}'")
        return None
    else:
        print(f"Conversion exitosa: {numero}")
        return numero
    finally:
        print("Fin de validacion")


print("Resultado 1:", parsear_entero("42"))
print("Resultado 2:", parsear_entero("abc"))
```
  **`expectedOutput`**:
```text
Conversion exitosa: 42
Fin de validacion
Resultado 1: 42
Error al convertir 'abc'
Fin de validacion
Resultado 2: None
```

- **`py-u7-l1-ejemplo-2` — Excepción personalizada y encadenamiento `raise ... from`**:
  Traduce un `KeyError` en una excepción de configuración manteniendo la causa original.
```python
class ConfigError(Exception):
    pass


def leer_puerto(config: dict[str, str]) -> int:
    try:
        bruto = config["puerto"]
        return int(bruto)
    except (KeyError, ValueError) as err:
        raise ConfigError("Puerto invalido o ausente") from err


try:
    leer_puerto({"puerto": "no_num"})
except ConfigError as exc:
    print(exc)
    print("Causa:", type(exc.__cause__).__name__)
```
  **`expectedOutput`**:
```text
Puerto invalido o ausente
Causa: ValueError
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u7-l1-ex1` — División segura con `try / except / else / finally`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Separar conversión/división en `try`, captura de `ZeroDivisionError`, éxito en `else` y cierre en `finally`.
   - **Enunciado**: Implementa `dividir_seguro(a: int, b: int) -> float | None`: realiza `res = a / b` en `try`, captura `ZeroDivisionError` devolviendo `None`, imprime `"OK"` en `else` antes de devolver `res`, e imprime `"Cierre"` en `finally`. Ejecuta `dividir_seguro(10, 2)` y `dividir_seguro(10, 0)`.
   - **Código inicial (`initialCode`)**:
```python
def dividir_seguro(a: int, b: int) -> float | None:
    # Implementa try / except ZeroDivisionError / else / finally
    pass


print(dividir_seguro(10, 2))
print(dividir_seguro(10, 0))
```
   - **Salida esperada (`expectedOutput`)**:
```text
OK
Cierre
5.0
Cierre
None
```
   - **Validación**: `mustContain: ["except ZeroDivisionError:", "else:", "finally:"]`, `mustNotContain: ["except:"]`.
   - **Pista (`hint`)**: El bloque `else:` se ejecuta solo si `a / b` no falla; `finally:` corre antes de cualquier `return`.

2. **`py-u7-l1-ex2` — Excepción personalizada de dominio**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Definir una subclase de `Exception` y lanzarla ante una violación de regla de negocio.
   - **Enunciado**: Crea `class StockInsuficienteError(Exception): pass` y una función `descontar(stock: int, pedido: int) -> int` que lance `StockInsuficienteError("Sin stock")` si `pedido > stock`, o devuelva `stock - pedido`. Prueba capturarla para `descontar(3, 5)` imprimiendo el nombre de la excepción y su mensaje.
   - **Código inicial (`initialCode`)**:
```python
# Define StockInsuficienteError y descontar(stock, pedido)
```
   - **Salida esperada (`expectedOutput`)**:
```text
StockInsuficienteError: Sin stock
```
   - **Validación**: `mustContain: ["class StockInsuficienteError(Exception):", "raise StockInsuficienteError("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Captura `except StockInsuficienteError as err:` e imprime `f"{type(err).__name__}: {err}"`.

3. **`py-u7-l1-ex3` — Corregir `except:` desnudo que oculta un `TypeError`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Restringir `except` al error esperado (`ValueError`) para no silenciar errores de programación.
   - **Enunciado**: La función `sumar_texto` intenta convertir texto a entero devolviendo `0` si no es numérico, pero un `except:` desnudo oculta un fallo cuando se pasa un dato no válido o en otra línea. Cambia el `except:` desnudo a `except ValueError:`, mueve el cálculo de `valor + 1` al bloque `else:` para aislar el `try`, y prueba con `["10", "x", "5"]` imprimiendo la suma total (`17`).
   - **Código inicial (`initialCode`)**:
```python
def sumar_uno(texto: str) -> int:
    try:
        n = int(texto)
        return n + 1
    except:
        return 0


total = sum(sumar_uno(t) for t in ["10", "x", "5"])
print(total)
```
   - **Salida esperada (`expectedOutput`)**:
```text
17
```
   - **Validación**: `mustContain: ["except ValueError:", "else:"]`, `mustNotContain: ["except:"]`.
   - **Pista (`hint`)**: `try: n = int(texto)` -> `except ValueError: return 0` -> `else: return n + 1`.

4. **`py-u7-l1-ex4` — Traducción de errores con `raise ... from`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Encadenar excepciones con `raise ... from err` e inspeccionar `__cause__`.
   - **Enunciado**: Define `class CargaError(Exception): pass` y `extraer_edad(registro: dict) -> int` que acceda a `registro["edad"]` y lo convierta con `int(...)`. Si falla por `KeyError` o `ValueError`, lanza `CargaError("Edad invalida") from err`. Ejecútala sobre `{"edad": "veinte"}` y `{"nombre": "Ada"}`, capturando `CargaError` e imprimiendo `f"{err} <- {type(err.__cause__).__name__}"`.
   - **Código inicial (`initialCode`)**:
```python
# Define CargaError y extraer_edad usando raise ... from err
```
   - **Salida esperada (`expectedOutput`)**:
```text
Edad invalida <- ValueError
Edad invalida <- KeyError
```
   - **Validación**: `mustContain: ["raise CargaError(", " from ", "__cause__"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Captura `except (KeyError, ValueError) as err:` y relanza con `raise CargaError("Edad invalida") from err`.

---

#### Lección U7-L02: Gestores de contexto (`with`) y `@contextmanager`

- **Código**: `U7-L02`
- **Título**: Gestores de contexto (`with`) y `@contextmanager`
- **previousTitles**: `["Administrar recursos con context managers"]`
- **Duración estimada**: `25 min`
- **xpReward**: `135`
- **Prerequisito**: `U7-L01`

**Objetivo pedagógico**: Administrar recursos de forma segura con `with`, implementar el protocolo de gestor de contexto mediante clases (`__enter__` y `__exit__`) y crear gestores ligeros con `@contextmanager` de `contextlib` usando flujos en memoria (`io.StringIO`).

**Contexto práctico**: Archivos, conexiones, bloqueos o buffers temporales deben cerrarse o restaurarse incluso si ocurre una excepción dentro del bloque de trabajo. El protocolo `with` garantiza esa limpieza automática sin duplicar bloques `try/finally` en cada punto de uso.

**Teoría detallada**:
La sentencia `with recurso as alias:` ejecuta dos pasos garantizados:
1. Llama a `recurso.__enter__()` al entrar al bloque y vincula su retorno a `alias`.
2. Llama a `recurso.__exit__(exc_type, exc_val, exc_tb)` **al salir del bloque**, tanto si terminó normalmente como si lanzó una excepción. Si `__exit__` devuelve `True`, suprime la excepción; si devuelve `False` o `None` (lo habitual), la propaga tras limpiar.

Para casos sencillos no hace falta escribir una clase completa: el decorador `@contextmanager` de `contextlib` convierte una función generadora con un único `yield` en un gestor de contexto. Todo lo anterior a `yield` equivale a `__enter__`, el valor cedido con `yield` pasa al `as`, y el código posterior al `yield` (envuelto en **`try ... finally:`**) equivale a `__exit__`.

En el sandbox sin disco, `io.StringIO` funciona como un archivo de texto en memoria compatible con `with` (`.read()`, `.write()`, `.getvalue()`, `.closed`).

**Comparación y errores comunes**:
- Olvidar `try ... finally:` dentro de una función `@contextmanager` provoca que la limpieza posterior al `yield` **no se ejecute** si ocurre una excepción dentro del bloque `with`.
- Usar `flujo.read()` después de leer todo o cerrar `StringIO`: una vez cerrado (`flujo.closed == True`), intentar leer lanza `ValueError: I/O operation on closed file`.
- Devolver `self` desde `__enter__` es lo estándar cuando el bloque `with` opera sobre la propia instancia administrada.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Entrada (`__enter__`)**: `with Buffer() as b:` ejecuta el código previo al `yield` (o `__enter__`) y asigna `b`.
2. **Paso 2 — Cuerpo del `with`**: El usuario escribe `"hola"` en `b` o lanza un error accidental.
3. **Paso 3 — Salida garantizada (`__exit__` / `finally`)**: Aunque ocurra un error en el cuerpo, Python salta al `finally` del gestor de contexto.
4. **Paso 4 — Recurso liberado**: `b.closed` pasa a `True` antes de que el programa siga o propague la excepción.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u7-l2-ejemplo-1` — Uso de `io.StringIO` con `with` y verificación de cierre**:
  Escribe líneas en memoria, rebobina con `.seek(0)`, lee el contenido y comprueba el cierre al salir.
```python
from io import StringIO

with StringIO() as buffer:
    buffer.write("Linea 1\n")
    buffer.write("Linea 2")
    buffer.seek(0)
    texto = buffer.read()
    print("Dentro closed:", buffer.closed)

print("Contenido:", texto.replace("\n", " | "))
print("Fuera closed:", buffer.closed)
```
  **`expectedOutput`**:
```text
Dentro closed: False
Contenido: Linea 1 | Linea 2
Fuera closed: True
```

- **`py-u7-l2-ejemplo-2` — Gestor personalizado con clase vs `@contextmanager`**:
  Registra la apertura y el cierre seguro de una transacción simulada incluso ante un error.
```python
from contextlib import contextmanager


@contextmanager
def sesion(nombre: str):
    print(f"Abrir {nombre}")
    try:
        yield nombre.upper()
    finally:
        print(f"Cerrar {nombre}")


try:
    with sesion("db") as recurso:
        print("Usando:", recurso)
        raise RuntimeError("Fallo simulado")
except RuntimeError as err:
    print("Capturado:", err)
```
  **`expectedOutput`**:
```text
Abrir db
Usando: DB
Cerrar db
Capturado: Fallo simulado
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u7-l2-ex1` — Procesar flujo de texto en memoria con `with StringIO`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Abrir, leer y verificar el cierre automático de `io.StringIO` mediante `with`.
   - **Enunciado**: Crea un `StringIO("alfa\nbeta\ngamma")` dentro de un bloque `with`, lee sus líneas limpiando saltos con `.splitlines()`, imprime la cantidad de líneas y, fuera del bloque `with`, imprime `flujo.closed`.
   - **Código inicial (`initialCode`)**:
```python
from io import StringIO

# Usa with StringIO("alfa\nbeta\ngamma") as flujo:
```
   - **Salida esperada (`expectedOutput`)**:
```text
3
True
```
   - **Validación**: `mustContain: ["with StringIO(", "as ", ".closed"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Dentro del `with`, lee `lineas = flujo.read().splitlines()` e imprime `len(lineas)`.

2. **`py-u7-l2-ex2` — Gestor basado en clase (`__enter__` y `__exit__`)**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Implementar los métodos dunder `__enter__` y `__exit__` en una clase administradora.
   - **Enunciado**: Crea la clase `Etapa(nombre: str)` con `__enter__` imprimiendo `f"[INICIO] {self.nombre}"` y retornando `self`, y `__exit__(self, exc_type, exc_val, exc_tb)` imprimiendo `f"[FIN] {self.nombre}"` (sin suprimir excepciones). Úsala en `with Etapa("Carga"):` imprimiendo `"Procesando"` dentro.
   - **Código inicial (`initialCode`)**:
```python
class Etapa:
    def __init__(self, nombre: str) -> None:
        self.nombre = nombre

    # Define __enter__ y __exit__


with Etapa("Carga"):
    print("Procesando")
```
   - **Salida esperada (`expectedOutput`)**:
```text
[INICIO] Carga
Procesando
[FIN] Carga
```
   - **Validación**: `mustContain: ["def __enter__", "def __exit__", "return self"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `__exit__` recibe `(self, exc_type, exc_val, exc_tb)` y retorna `False` (o `None`).

3. **`py-u7-l2-ex3` — Reparar `@contextmanager` sin `try...finally`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Garantizar la ejecución de la fase de limpieza en `@contextmanager` ante excepciones.
   - **Enunciado**: El gestor `@contextmanager` actual no cierra el `StringIO` ni imprime `"Cerrado"` cuando el bloque `with` lanza un `ValueError`. Envuelve el `yield` en `try ... finally:` para asegurar la limpieza y que el script imprima `Cerrado` y luego `Error manejado`.
   - **Código inicial (`initialCode`)**:
```python
from contextlib import contextmanager
from io import StringIO


@contextmanager
def flujo_temporal(texto: str):
    buf = StringIO(texto)
    yield buf
    buf.close()
    print("Cerrado")


try:
    with flujo_temporal("datos") as f:
        raise ValueError("Dato corrupto")
except ValueError:
    print("Error manejado")
```
   - **Salida esperada (`expectedOutput`)**:
```text
Cerrado
Error manejado
```
   - **Validación**: `mustContain: ["@contextmanager", "try:", "finally:"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Coloca `yield buf` dentro de `try:` y mueve `buf.close()` y `print("Cerrado")` dentro de `finally:`.

4. **`py-u7-l2-ex4` — Buffer transaccional con reversión ante error**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Usar la información de excepción en `__exit__` para confirmar o revertir cambios en memoria.
   - **Enunciado**: Implementa `TransaccionLista(destino: list[str])`: en `__enter__` crea una copia temporal `self.borrador = destino.copy()` y la devuelve; en `__exit__(self, exc_type, exc_val, exc_tb)` si `exc_type is None` aplica `destino[:] = self.borrador` (confirma), y si hubo error imprime `"Revertido"` sin tocar `destino` (dejando que la excepción se propague con `False`). Pruébalo primero con éxito agregando `"A"` y luego con un `ValueError` agregando `"B"`, imprimiendo `datos` al final.
   - **Código inicial (`initialCode`)**:
```python
class TransaccionLista:
    def __init__(self, destino: list[str]) -> None:
        self.destino = destino

    # Implementa __enter__ y __exit__


datos = ["Inicial"]
with TransaccionLista(datos) as temp:
    temp.append("A")

try:
    with TransaccionLista(datos) as temp:
        temp.append("B")
        raise ValueError("Fallo")
except ValueError:
    pass

print(datos)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Revertido
['Inicial', 'A']
```
   - **Validación**: `mustContain: ["def __enter__", "def __exit__", "exc_type is None"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: `self.destino[:] = self.borrador` reemplaza el contenido de la lista original en el sitio.

---

#### Lección U7-L03: Generadores (`yield`) y decoradores (`@wraps`)

- **Código**: `U7-L03`
- **Título**: Generadores (`yield`) y decoradores (`@wraps`)
- **previousTitles**: `["Generadores y secuencias bajo demanda", "Decoradores para comportamiento transversal"]`
- **Duración estimada**: `30 min`
- **xpReward**: `140`
- **Prerequisito**: `U7-L02`

**Objetivo pedagógico**: Producir secuencias perezosas bajo demanda con funciones generadoras (`yield`) y expresiones generadoras `(x for x in ...)`, y crear decoradores reutilizables que preserven metadatos mediante `@functools.wraps` y admitan argumentos arbitrarios `*args, **kwargs`.

**Contexto práctico**: Al procesar flujos grandes de registros en memoria o añadir registro de llamadas, caché o validación uniforme a varias funciones sin duplicar lógica, los generadores mantienen bajo el consumo de RAM y los decoradores mantienen limpio el núcleo de negocio.

**Teoría detallada**:
Una función que contiene **`yield`** no devuelve un único valor ni termina al instante: devuelve un **objeto generador** (un iterador perezoso). Cada llamada a `next(gen)` o cada vuelta de un `for` reanuda la ejecución justo después del último `yield`, conservando sus variables locales, hasta terminar y lanzar `StopIteration`.

También existen **expresiones generadoras** con paréntesis `(n * n for n in range(1000))`, que pueden pasarse directamente a `sum(...)`, `any(...)` o `all(...)` sin materializar listas intermedias en memoria. Un generador es de **un solo uso**: una vez agotado, no vuelve a empezar.

Por otro lado, un **decorador** es una función que recibe una función `func` y devuelve una función `envoltura(*args, **kwargs)` que añade comportamiento antes o después de llamar a `func(*args, **kwargs)`. Usar **`@wraps(func)`** de `functools` copia `__name__` y `__doc__` de la función original a `envoltura`, evitando que la introspección y la depuración pierdan su identidad.

**Comparación y errores comunes**:
- Reutilizar un generador ya consumido (`list(g)` seguido de otro `list(g)`) devuelve `[]` en la segunda llamada porque el iterador ya se agotó.
- Escribir un decorador con `def envoltura():` sin `*args, **kwargs` rompe cualquier función decorada que reciba parámetros.
- Omitir `@wraps(func)` hace que `mi_funcion.__name__` devuelva `"envoltura"` en lugar de `"mi_funcion"`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Llamada a generador (`g = pares(4)`)**: No ejecuta el cuerpo todavía; devuelve un generador suspendido al inicio.
2. **Paso 2 — Primer `next(g)`**: Avanza hasta `yield 0`, devuelve `0` y congela el estado local.
3. **Paso 3 — Consumo perezoso**: `sum(n for n in g)` pide valores uno a uno hasta que la función termina (`StopIteration`).
4. **Paso 4 — Decorador `@wraps`**: `@registrar` sustituye `f` por `envoltura`, pero `@wraps(f)` conserva `f.__name__` y pasa `*args, **kwargs` intactos.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u7-l3-ejemplo-1` — Generador `yield`, `next()` y agotamiento**:
  Genera la serie Fibonacci bajo demanda consumiendo los primeros términos con `next()` y comprobando qué ocurre al agotar un generador finito.
```python
def fibonacci(limite: int):
    a, b = 0, 1
    for _ in range(limite):
        yield a
        a, b = b, a + b


gen = fibonacci(5)
print("Primero:", next(gen))
print("Restantes:", list(gen))
print("Agotado:", list(gen))
```
  **`expectedOutput`**:
```text
Primero: 0
Restantes: [1, 1, 2, 3]
Agotado: []
```

- **`py-u7-l3-ejemplo-2` — Decorador con `@wraps` y `*args, **kwargs`**:
  Añade trazas de entrada/salida a una función con parámetros conservando su `__name__` y `__doc__`.
```python
from functools import wraps


def auditar(func):
    @wraps(func)
    def envoltura(*args, **kwargs):
        print(f"Llamando {func.__name__}")
        return func(*args, **kwargs)

    return envoltura


@auditar
def multiplicar(a: int, b: int) -> int:
    """Multiplica dos enteros."""
    return a * b


print("Resultado:", multiplicar(3, 4))
print("Metadatos:", multiplicar.__name__, "|", multiplicar.__doc__)
```
  **`expectedOutput`**:
```text
Llamando multiplicar
Resultado: 12
Metadatos: multiplicar | Multiplica dos enteros.
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u7-l3-ex1` — Generador de múltiplos bajo demanda**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Definir un generador con `yield` y consumirlo con `next()` y `list()`.
   - **Enunciado**: Implementa el generador `multiplos(base: int, cantidad: int)` que ceda con `yield` los primeros `cantidad` múltiplos positivos de `base` (`base * 1`, `base * 2`, ...). Obtén el primer elemento con `next(g)` y el resto con `list(g)` para `multiplos(5, 4)`.
   - **Código inicial (`initialCode`)**:
```python
def multiplos(base: int, cantidad: int):
    # Usa yield dentro de un bucle
    pass


g = multiplos(5, 4)
print(next(g))
print(list(g))
```
   - **Salida esperada (`expectedOutput`)**:
```text
5
[10, 15, 20]
```
   - **Validación**: `mustContain: ["yield ", "next(", "list("]`, `mustNotContain: ["return ["]`.
   - **Pista (`hint`)**: `for i in range(1, cantidad + 1): yield base * i`.

2. **`py-u7-l3-ex2` — Expresión generadora encadenada con `sum()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar expresiones generadoras sin corchetes para ahorrar memoria al agregar resultados.
   - **Enunciado**: Dada `palabras = ["  py ", "", " rust", "   ", "sql "]`, usa una expresión generadora (sin construir listas intermedias con `[...]`) para limpiar espacios y sumar las longitudes de las palabras no vacías mediante `sum(...)`. Imprime el total.
   - **Código inicial (`initialCode`)**:
```python
palabras = ["  py ", "", " rust", "   ", "sql "]
# Usa sum(...) con una expresión generadora dentro
total = 0
print(total)
```
   - **Salida esperada (`expectedOutput`)**:
```text
9
```
   - **Validación**: `mustContain: ["sum(", "for ", ".strip()"]`, `mustNotContain: ["["]`.
   - **Pista (`hint`)**: `sum(len(p.strip()) for p in palabras if p.strip())`.

3. **`py-u7-l3-ex3` — Reparar decorador que pierde metadatos y rompe argumentos**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Añadir `@wraps(func)` y aceptar `*args, **kwargs` en la función envolvente de un decorador.
   - **Enunciado**: El decorador `en_mayusculas` falla porque su `envoltura` no acepta parámetros y oculta el nombre real de `saludar`. Corrígelo usando `@wraps(func)` y `*args, **kwargs` para que convierta el retorno de `saludar("ada")` a mayúsculas y preserve `saludar.__name__ == "saludar"`.
   - **Código inicial (`initialCode`)**:
```python
from functools import wraps


def en_mayusculas(func):
    def envoltura():
        return func().upper()

    return envoltura


@en_mayusculas
def saludar(nombre: str) -> str:
    return f"Hola, {nombre}"


print(saludar("ada"))
print(saludar.__name__)
```
   - **Salida esperada (`expectedOutput`)**:
```text
HOLA, ADA
saludar
```
   - **Validación**: `mustContain: ["@wraps(func)", "*args", "**kwargs"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Decora `envoltura` con `@wraps(func)` y cambia su firma a `def envoltura(*args, **kwargs): return func(*args, **kwargs).upper()`.

4. **`py-u7-l3-ex4` — Tubería perezosa con generador y decorador contador**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Componer un decorador con estado (`nonlocal`) y un generador filtrado.
   - **Enunciado**: Crea un decorador `contar_llamadas(func)` (con `@wraps`) que cuente cuántas veces se llama la función decorada imprimiendo `f"Ejecucion #{n}"` antes de ejecutarla. Úsalo sobre `filtrar_pares(limite)` que devuelva un generador con los pares desde `1` hasta `limite` inclusive. Llama dos veces a `filtrar_pares`: primero con `6` convirtiendo a `list(...)` y luego con `4` pasando a `sum(...)`.
   - **Código inicial (`initialCode`)**:
```python
from functools import wraps

# Implementa contar_llamadas y filtrar_pares(limite)
```
   - **Salida esperada (`expectedOutput`)**:
```text
Ejecucion #1
[2, 4, 6]
Ejecucion #2
6
```
   - **Validación**: `mustContain: ["@wraps(", "nonlocal ", "yield "]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Declara `n = 0` dentro de `contar_llamadas` y usa `nonlocal n` dentro de `envoltura(*args, **kwargs)`.

---

#### Lección U7-L04: Lectura y escritura de archivos con `open()`, `with open(...)` y `pathlib.Path`

- **Código**: `U7-L04`
- **Título**: Lectura y escritura de archivos con `open()`, `with open(...)` y `pathlib.Path`
- **previousTitles**: `[]`
- **Duración estimada**: `30 min`
- **xpReward**: `145`
- **Prerequisito**: `U7-L03`

**Objetivo pedagógico**: Crear, anexar y leer archivos de texto de forma segura usando `with open(..., encoding="utf-8")` y `pathlib.Path`, procesar registros línea por línea y manejar archivos inexistentes mediante `FileNotFoundError` (`try/except`).

**Contexto práctico**: Guardar bitácoras de ejecución, exportar reportes y leer listados CSV simples son tareas diarias en automatización y backend. Dentro del sandbox de CodeNexus, el directorio temporal efímero (`workspace`) permite crear y leer archivos mediante rutas relativas limpias sin tocar el sistema anfitrión.

**Teoría detallada**:
La función integrada `open(ruta, modo, encoding="utf-8")` abre un archivo dentro del directorio de trabajo (`workspace`):
- **Modos básicos**: `"w"` crea el archivo o **sobrescribe** su contenido anterior; `"a"` añade contenido al final (*append*) preservando lo existente; `"r"` abre en modo lectura (por defecto).
- **Uso obligatorio de `with open(...) as f:`**: Al aplicar el protocolo de gestor de contexto, `with` vacía el búfer y cierra el descriptor automáticamente al terminar el bloque, incluso si ocurre un error.
- **Codificación explícita y lectura por líneas**: Pasar `encoding="utf-8"` asegura compatibilidad uniforme con acentos y caracteres especiales. Iterar directamente `for linea in f:` lee línea por línea de manera eficiente en memoria, usando `.strip()` para limpiar saltos de línea antes de parsear campos con `.split(",")`.
- **`pathlib.Path` y `FileNotFoundError`**: Con `from pathlib import Path`, `p = Path("registro.txt")` ofrece métodos modernos como `p.exists()`, `p.write_text(..., encoding="utf-8")`, `p.read_text(encoding="utf-8")` y `p.open("r", encoding="utf-8")`. Si intentas leer un archivo que no existe, Python lanza `FileNotFoundError`, el cual se maneja limpiamente con `try / except FileNotFoundError:`.
- **Regla de sandbox**: Trabaja siempre con rutas relativas dentro del `workspace` temporal (ej. `"datos.txt"`, `Path("notas.txt")`), nunca con rutas absolutas externas.

**Comparación y errores comunes**:
- Abrir un archivo existente con `"w"` borra su contenido previo; cuando necesites conservar líneas anteriores y sumar nuevas, utiliza `"a"`.
- Llamar dos veces a `f.read()` sobre el mismo manejador abierto devuelve `""` en la segunda lectura porque el cursor quedó al final del archivo.
- Omitir `with` al escribir puede dejar datos sin volcar al disco antes de leerlos, o provocar fugas de descriptores.
- Intentar abrir un archivo inexistente en modo `"r"` sin `try ... except FileNotFoundError:` interrumpe el programa con error fatal.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Escritura segura (`"w"`)**: `with open("datos.txt", "w", encoding="utf-8") as f:` crea el archivo relativo en el `workspace` y vacía el búfer al salir del bloque.
2. **Paso 2 — Anexado (`"a"`)**: Abrir en modo `"a"` sitúa el cursor al final para agregar nuevas líneas sin perder las previas.
3. **Paso 3 — Lectura por líneas**: `for linea in f:` entrega una línea por iteración; `.strip().split(",")` limpia el salto `"\n"` y separa campos.
4. **Paso 4 — `Path` y `FileNotFoundError`**: Al leer `"ausente.txt"` con `Path` u `open`, Python lanza `FileNotFoundError`, capturado por `except FileNotFoundError:`.

**Ejemplos ejecutables (`RunnableExample`)**:

- **`py-u7-l4-ejemplo-1` — Escribir (`"w"`), anexar (`"a"`) y leer línea por línea con `with open`**:
  Crea una bitácora en ruta relativa, agrega líneas posteriores sin sobrescribir y las numera al leer.
```python
with open("bitacora.txt", "w", encoding="utf-8") as f:
    f.write("Inicio del sistema\n")

with open("bitacora.txt", "a", encoding="utf-8") as f:
    f.write("Usuario conectado\n")
    f.write("Proceso completado\n")

with open("bitacora.txt", "r", encoding="utf-8") as f:
    for idx, linea in enumerate(f, start=1):
        print(f"{idx}: {linea.strip()}")
```
  **`expectedOutput`**:
```text
1: Inicio del sistema
2: Usuario conectado
3: Proceso completado
```

- **`py-u7-l4-ejemplo-2` — `pathlib.Path`, parseo de registros y `FileNotFoundError`**:
  Escribe un archivo con `Path.write_text`, parsea pares `nombre,nota` y captura la lectura de un archivo opcional inexistente.
```python
from pathlib import Path

ruta = Path("notas.txt")
ruta.write_text("Ada,10\nMax,8\nSol,9\n", encoding="utf-8")

puntajes: dict[str, int] = {}
with ruta.open("r", encoding="utf-8") as f:
    for linea in f:
        nombre, nota = linea.strip().split(",")
        puntajes[nombre] = int(nota)

print("Existe:", ruta.exists(), "| Registros:", puntajes)

try:
    Path("inexistente.txt").read_text(encoding="utf-8")
except FileNotFoundError:
    print("Archivo opcional no encontrado")
```
  **`expectedOutput`**:
```text
Existe: True | Registros: {'Ada': 10, 'Max': 8, 'Sol': 9}
Archivo opcional no encontrado
```

**Ejercicios prácticos (`LessonWorkbench`)**:

1. **`py-u7-l4-ex1` — Crear y leer un archivo de texto con `with open()`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir y leer archivos de texto UTF-8 con `with open` usando rutas relativas dentro del `workspace`.
   - **Enunciado**: Abre `"saludo.txt"` en modo `"w"` con `encoding="utf-8"` dentro de un `with open(...)` y escribe `"Hola desde Python\nSegunda linea"`. Luego vuelve a abrir `"saludo.txt"` en modo `"r"` con `encoding="utf-8"`, lee su contenido con `.read()` e imprímelo.
   - **Código inicial (`initialCode`)**:
```python
# Escribe "saludo.txt" en modo "w" y luego léelo en modo "r" con encoding="utf-8"
```
   - **Salida esperada (`expectedOutput`)**:
```text
Hola desde Python
Segunda linea
```
   - **Validación**: `mustContain: ["with open(", "\"saludo.txt\"", "encoding=\"utf-8\"", ".read()"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Usa dos bloques `with open("saludo.txt", ..., encoding="utf-8") as f:`: primero `"w"` con `f.write(...)` y luego `"r"` con `print(f.read())`.

2. **`py-u7-l4-ex2` — Anexar líneas (`"a"`) y procesar línea por línea**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar modo `"a"` para añadir registros sin borrar el archivo e iterar línea por línea limpiando saltos con `.strip()`.
   - **Enunciado**: Crea `"eventos.txt"` en modo `"w"` escribiendo `"boot\n"`. Después ábrelo en modo `"a"` (ambos con `encoding="utf-8"`) para añadir `"login\n"` y `"sync\n"`. Finalmente ábrelo en `"r"`, recórrelo línea por línea guardando cada línea sin saltos en una lista `eventos` e imprime `len(eventos)` y `eventos`.
   - **Código inicial (`initialCode`)**:
```python
# 1) Escribe "boot\n" en "eventos.txt" con modo "w"
# 2) Añade "login\n" y "sync\n" con modo "a"
# 3) Lee línea por línea en una lista e imprime len y la lista
```
   - **Salida esperada (`expectedOutput`)**:
```text
3
['boot', 'login', 'sync']
```
   - **Validación**: `mustContain: ["\"w\"", "\"a\"", ".strip()", "encoding=\"utf-8\""]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Dentro del `with open("eventos.txt", "r", encoding="utf-8") as f:`, usa `eventos = [linea.strip() for linea in f]`.

3. **`py-u7-l4-ex3` — Depurar sobrescritura accidental y manejar `FileNotFoundError`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Evitar la pérdida de datos cambiando `"w"` por `"a"` y capturar `FileNotFoundError` ante archivos ausentes.
   - **Enunciado**: El código pretende conservar `"linea-1"` y añadir `"linea-2"` en `"log.txt"`, pero el segundo `open` usa `"w"` y borra la primera línea; además intenta leer `"backup.txt"` (que no existe) sin capturar `FileNotFoundError`. Corrige ambos problemas para imprimir `['linea-1', 'linea-2']` y `Sin respaldo`.
   - **Código inicial (`initialCode`)**:
```python
with open("log.txt", "w", encoding="utf-8") as f:
    f.write("linea-1\n")

with open("log.txt", "w", encoding="utf-8") as f:
    f.write("linea-2\n")

with open("log.txt", "r", encoding="utf-8") as f:
    print([line.strip() for line in f])

with open("backup.txt", "r", encoding="utf-8") as f:
    print(f.read())
```
   - **Salida esperada (`expectedOutput`)**:
```text
['linea-1', 'linea-2']
Sin respaldo
```
   - **Validación**: `mustContain: ["\"a\"", "except FileNotFoundError:"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Cambia el segundo `"w"` por `"a"` y envuelve la lectura de `"backup.txt"` en `try: ... except FileNotFoundError: print("Sin respaldo")`.

4. **`py-u7-l4-ex4` — Parseo de ventas con `pathlib.Path` y resumen numérico**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `pathlib.Path` (`.write_text`, `.exists`, `.open`), omisión de líneas vacías y parseo de registros `producto,monto`.
   - **Enunciado**: Con `p = Path("ventas.txt")`, escribe `"pan,12\n\nleche,18\ncafe,30\n"` usando `p.write_text(..., encoding="utf-8")`. Verifica `p.exists()`, abre `p` en modo `"r"` (`encoding="utf-8"`), ignora líneas vacías tras `.strip()`, cuenta los productos válidos y suma los montos enteros. Imprime `Existe: True`, `Productos: 3` y `Total: 60`.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path

p = Path("ventas.txt")
# Escribe los datos, verifica p.exists(), lee y parsea ignorando líneas vacías
```
   - **Salida esperada (`expectedOutput`)**:
```text
Existe: True
Productos: 3
Total: 60
```
   - **Validación**: `mustContain: ["Path(", ".write_text(", ".exists()", ".split(\",\")"]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Si `limpia = linea.strip()` está vacía (`if not limpia: continue`), omítela antes de `_, monto = limpia.split(",")`.

---

#### Examen de la Unidad 7: Dominio de Python profesional

- **Código**: `EXAM-U7`
- **Título**: Examen de la Unidad 7: Python profesional
- **Descripción**: Evalúa excepciones (`try`/`except`/`else`/`finally`, `raise ... from`), gestores de contexto (`with`, `__enter__`/`__exit__`, `@contextmanager`), generadores (`yield`), decoradores (`@wraps`) y lectura/escritura de archivos (`open()`, `with open(...)`, `pathlib.Path`, `FileNotFoundError`) tras completar hasta `U7-L04`. Aprobar este examen otorga **250 XP** y completa el recorrido del curso de Python.
- **xpReward**: `250`
- **passingScore**: `70`

**Parte 1 — Teoría (`py-u7-q1` a `py-u7-q8`)**

1. **`py-u7-q1`** *(Tema: `try/except/else/finally`)*
   - **Enunciado**: ¿En qué situación se ejecuta el bloque `else:` de una estructura `try / except / else / finally`?
   - **Opciones**:
     - `A`: Únicamente cuando el bloque `try` termina sin lanzar ninguna excepción
     - `B`: Siempre, incluso si ocurrió una excepción
     - `C`: Únicamente cuando el bloque `except` captura un error
     - `D`: Solo si no existe bloque `finally`
   - **Respuesta correcta**: `A`
   - **Explicación**: El bloque `else:` corre cuando el código protegido por `try:` se completa sin errores, manteniendo el `try` mínimo y específico.

2. **`py-u7-q2`** *(Tema: Encadenamiento de excepciones)*
   - **Enunciado**: ¿Qué logra la sintaxis `raise MiError("fallo") from err` dentro de un bloque `except`?
   - **Opciones**:
     - `A`: Suprime la excepción e imprime `"fallo"` en consola
     - `B`: Vincula la excepción original `err` al atributo `__cause__` de `MiError`
     - `C`: Reinicia el bloque `try` automáticamente
     - `D`: Convierte `MiError` en un `Warning` no fatal
   - **Respuesta correcta**: `B`
   - **Explicación**: `from err` preserva explícitamente la causa raíz en `__cause__` al traducir una excepción de bajo nivel a otra de dominio.

3. **`py-u7-q3`** *(Tema: `@contextmanager`)*
   - **Enunciado**: En una función decorada con `@contextmanager`, ¿por qué debe envolverse el `yield` dentro de `try ... finally:`?
   - **Opciones**:
     - `A`: Porque Python prohíbe usar `yield` sin `finally` en cualquier función
     - `B`: Para hacer que el gestor devuelva `None` en `__enter__`
     - `C`: Para garantizar que el código de limpieza posterior al `yield` se ejecute incluso si el bloque `with` lanza una excepción
     - `D`: Para convertir el generador en una lista completa
   - **Respuesta correcta**: `C`
   - **Explicación**: Cuando ocurre una excepción dentro de `with`, `contextlib` la reinyecta en el `yield`; sin `try...finally`, la limpieza posterior al `yield` se saltaría.

4. **`py-u7-q4`** *(Tema: `__exit__`)*
   - **Enunciado**: ¿Qué ocurre si el método `__exit__` de un gestor de contexto devuelve `True` cuando ocurrió una excepción en el bloque `with`?
   - **Opciones**:
     - `A`: Se vuelve a lanzar la excepción dos veces
     - `B`: Se omite la ejecución de `finally` externo
     - `C`: Lanza `RuntimeError` por valor booleano inesperado
     - `D`: La excepción se suprime y la ejecución continúa normalmente después del `with`
   - **Respuesta correcta**: `D`
   - **Explicación**: Devolver un valor *truthy* desde `__exit__` indica a Python que la excepción fue manejada y no debe propagarse.

5. **`py-u7-q5`** *(Tema: Generadores)*
   - **Enunciado**: ¿Qué sucede al ejecutar `list(g)` por segunda vez sobre un mismo objeto generador `g` ya recorrido por completo?
   - **Opciones**:
     - `A`: Devuelve `[]` porque un generador agotado no se reinicia
     - `B`: Vuelve a generar todos los valores desde el principio
     - `C`: Lanza `ValueError: generator already closed`
     - `D`: Devuelve `[None]`
   - **Respuesta correcta**: `A`
   - **Explicación**: Un generador es un iterador de un solo paso: tras emitir `StopIteration`, cualquier iteración adicional termina de inmediato devolviendo vacío.

6. **`py-u7-q6`** *(Tema: Decoradores y `@wraps`)*
   - **Enunciado**: ¿Qué problema resuelve `@functools.wraps(func)` dentro de un decorador?
   - **Opciones**:
     - `A`: Acelera la ejecución del decorador compilándolo a C
     - `B`: Copia metadatos como `__name__` y `__doc__` de `func` a la función envolvente
     - `C`: Convierte automáticamente la función decorada en generador
     - `D`: Impide que la función decorada reciba `**kwargs`
   - **Respuesta correcta**: `B`
   - **Explicación**: `@wraps(func)` preserva la identidad y documentación de la función original en la envoltura generada por el decorador.

7. **`py-u7-q7`** *(Tema: Modos de apertura y `with open()`)*
   - **Enunciado**: Si un archivo `"registro.txt"` ya contiene líneas previas y necesitas agregar una nueva línea al final sin borrar lo existente, ¿qué apertura es correcta?
   - **Opciones**:
     - `A`: `open("registro.txt", "w")` sin bloque `with`
     - `B`: `with open("registro.txt", "r", encoding="utf-8") as f:`
     - `C`: `with open("registro.txt", "a", encoding="utf-8") as f:`
     - `D`: `Path("registro.txt").write_text("nueva\n")`
   - **Respuesta correcta**: `C`
   - **Explicación**: El modo `"a"` (*append*) añade contenido al final sin truncar el archivo; `encoding="utf-8"` evita problemas de codificación y `with` garantiza el cierre.

8. **`py-u7-q8`** *(Tema: `FileNotFoundError` y `pathlib.Path`)*
   - **Enunciado**: ¿Qué excepción lanza `open("faltante.txt", "r", encoding="utf-8")` o `Path("faltante.txt").read_text()` cuando el archivo no existe en el `workspace`?
   - **Opciones**:
     - `A`: `KeyError`
     - `B`: `ValueError`
     - `C`: `EOFError`
     - `D`: `FileNotFoundError`
   - **Respuesta correcta**: `D`
   - **Explicación**: Intentar abrir o leer un archivo inexistente genera `FileNotFoundError` (subclase de `OSError`).

**Parte 2 — Práctica (`py-u7-p1` a `py-u7-p3`)**

1. **`py-u7-p1` — Lector seguro en memoria con `@contextmanager` y `raise ... from`**
   - **Enunciado**: Define `class LecturaError(Exception): pass` y un gestor `@contextmanager` llamado `abrir_memoria(texto: str)` que abra `io.StringIO(texto)`, ceda el flujo en `try:` y lo cierre en `finally:`. Luego implementa `leer_entero_memoria(texto: str) -> int` que use `with abrir_memoria(texto) as f:` y convierta `f.read().strip()` a `int`, traduciendo cualquier `ValueError` a `LecturaError("Contenido no entero") from err`. Imprime el resultado exitoso para `" 42 "` y captura `LecturaError` para `"abc"` mostrando mensaje y nombre de `__cause__`.
   - **Código inicial (`initialCode`)**:
```python
from contextlib import contextmanager
from io import StringIO

# Define LecturaError, abrir_memoria y leer_entero_memoria
```
   - **Salida esperada (`expectedOutput`)**:
```text
42
Contenido no entero (ValueError)
```
   - **Validación**: `mustContain: ["@contextmanager", "StringIO(", "finally:", " from "]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Captura `LecturaError as exc` e imprime `f"{exc} ({type(exc.__cause__).__name__})"`.

2. **`py-u7-p2` — Decorador validador y generador de ventanas numéricas**
   - **Enunciado**: Implementa un decorador `solo_positivos(func)` usando `@wraps(func)` que valide que el primer argumento numérico sea `> 0` (si es `<= 0` lance `ValueError("Limite positivo requerido")`). Úsalo sobre un generador `cuadrados_pares(limite: int)` que ceda con `yield` los cuadrados de los números pares entre `1` y `limite` inclusive. Imprime `cuadrados_pares.__name__`, `list(cuadrados_pares(6))` y captura el `ValueError` al llamar `cuadrados_pares(0)`.
   - **Código inicial (`initialCode`)**:
```python
from functools import wraps

# Implementa @solo_positivos y @solo_positivos def cuadrados_pares(limite: int)
```
   - **Salida esperada (`expectedOutput`)**:
```text
cuadrados_pares
[4, 16, 36]
Limite positivo requerido
```
   - **Validación**: `mustContain: ["@wraps(", "yield ", "raise ValueError("]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Al decorar una función generadora, la validación `if args[0] <= 0:` corre en `envoltura` antes de retornar `func(*args, **kwargs)`, así que el `ValueError` se lanza de inmediato al invocar `cuadrados_pares(0)`.

3. **`py-u7-p3` — Procesador de archivo de pedidos en el `workspace` temporal**
   - **Enunciado**: Usando `pathlib.Path("pedidos.txt")` en el `workspace` temporal, escribe primero `"tea,2\ncoffee,3\n"` con `with open("pedidos.txt", "w", encoding="utf-8") as f:`, luego anexa `"tea,4\n"` abriendo en modo `"a"`. Después abre `ruta.open("r", encoding="utf-8")`, acumula unidades por producto en un diccionario `totales`, intenta leer `"cupones.txt"` capturando `FileNotFoundError` para imprimir `"Sin cupones"`, e imprime `totales` y la suma total de unidades.
   - **Código inicial (`initialCode`)**:
```python
from pathlib import Path

ruta = Path("pedidos.txt")
# 1) Escribe con "w", anexa "tea,4\n" con "a"
# 2) Lee línea por línea y acumula por producto
# 3) Intenta leer "cupones.txt" manejando FileNotFoundError
```
   - **Salida esperada (`expectedOutput`)**:
```text
Sin cupones
{'tea': 6, 'coffee': 3}
9
```
   - **Validación**: `mustContain: ["Path(", "\"w\"", "\"a\"", "FileNotFoundError", "encoding=\"utf-8\""]`, `mustNotContain: []`.
   - **Pista (`hint`)**: Divide cada línea con `prod, cant = linea.strip().split(",")` y acumula `totales[prod] = totales.get(prod, 0) + int(cant)`.

---

## 4. Checklist de compatibilidad sandbox y validación

- [x] **Versión y sintaxis**: Todo el código de ejemplos, `initialCode` y retos prácticos es válido en **Python 3.11** (`match/case`, `list[int]`, `int | None`, `dict1 | dict2`, `@dataclass`, `typing.NamedTuple`, `pathlib.Path`).
- [x] **Sin entrada interactiva ni red**: Cero usos de `input()`, `urllib`, `http`, `socket` ni rutas absolutas del sistema anfitrión.
- [x] **Archivos efímeros en `workspace`**: El `TemporaryDirectory` creado por `in_workspace` en `backend/workers/python-sandbox/worker.py` soporta escritura, anexado y lectura efímera de archivos en ruta relativa dentro del `workspace` temporal (usado en `U7-L04` y `EXAM-U7`).
- [x] **Habilitación de `numpy` en el worker**: La biblioteca estándar permitida (`collections`, `dataclasses`, `typing`, `contextlib`, `functools`, `itertools`, `io`, `pathlib`) se complementa con `numpy` (`U5-L05` y `EXAM-U5`); habilitar `numpy` en la fase de implementación requiere añadir `numpy` a `backend/workers/python-sandbox/requirements.txt` junto con `OPENBLAS_NUM_THREADS=1` y `OMP_NUM_THREADS=1` en `safe_env` dentro de `backend/workers/python-sandbox/worker.py`.
- [x] **Salidas 100 % deterministas**: Todo `set` que se imprime se convierte explícitamente con `sorted(...)`; los `Counter` de ejemplo usan frecuencias sin empates ambiguos o salidas ordenadas; los arreglos de `numpy` usan `.tolist()` y `np.round(..., 2)` / enteros para salida limpia y reproducible.
- [x] **Cobertura exacta de arquitectura**: 7 unidades, 27 lecciones (`U1-L01` a `U7-L04`), 54 ejemplos ejecutables (`py-u1-l1-ejemplo-1` a `py-u7-l4-ejemplo-2`), 108 ejercicios distintos (`py-u1-l1-ex1` a `py-u7-l4-ex4`, 4 niveles progresivos por lección sin repetir funciones triviales), 7 exámenes de unidad únicos (41 preguntas teóricas + 16 retos prácticos) y **3410 XP** totales exactos.
- [x] **Reconciliación segura de base de datos**: Mapeo completo de los 7 `slug` previos (`python-basics` .. `advanced-python`) y de todos los títulos históricos (`title` y `previousTitle`) de `backend/prisma/seeds/python.ts`, con `previousTitles: []` para las nuevas lecciones `U5-L05` y `U7-L04`.
- [x] **Política de aprendizaje puro**: Cero menciones a acreditaciones externas; todas las evaluaciones otorgan XP y desbloquean la unidad siguiente.
- [x] **Idioma**: 100 % redactado en español claro (excepto palabras clave, identificadores de código y salidas literales esperadas).
