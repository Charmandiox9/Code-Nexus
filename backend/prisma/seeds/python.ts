import { LessonType } from '@prisma/client';
import type { LanguageSeed, LessonSeed, SeederFunction, SectionSeed } from './types';
import { unit1 } from './python/unit-1';
import { unit2 } from './python/unit-2';
import { getUnit3 } from './python/unit-3';
import { getUnit4 } from './python/unit-4';
import { getUnit5 } from './python/unit-5';
import { getUnit6 } from './python/unit-6';
import { getUnit7 } from './python/unit-7';

const lessonTitles = [
  [],
  [],
  ['Bucle `for` y `range()`', 'Bucle `while`, `break`, `continue` y `else` en bucles', '`enumerate()`, `zip()`, `any()` y `all()`', 'Comprensiones de listas, conjuntos y diccionarios'],
  ['Definición de funciones, `return` y múltiples retornos', 'Parámetros por defecto, con nombre, `*args` y `**kwargs`', 'Alcance LEGB, lambdas y closures', 'Recursividad y funciones de orden superior'],
  ['Listas y tuplas en profundidad', 'Conjuntos (`set`) y operaciones algebraicas', 'Diccionarios en profundidad', 'Biblioteca `collections` (`Counter`, `defaultdict`, `deque`)', 'Vectores 1D y matrices 2D con `numpy`'],
  ['Clases, `__init__`, atributos de instancia vs clase y `@property`', 'Herencia, `super()`, composición y polimorfismo por duck typing', 'Métodos dunder (`__str__`, `__repr__`, `__len__`, `__eq__`) y `@dataclass` moderno'],
  ['Manejo de excepciones (`try`/`except`/`else`/`finally`, `raise ... from`)', 'Gestores de contexto (`with`) y `@contextmanager`', 'Generadores (`yield`) y decoradores (`@wraps`)', 'Lectura y escritura de archivos con `open()`, `with open(...)` y `pathlib.Path`'],
];

const unitMeta = [
  ['bucles-e-iteracion', 'Bucles, iteración y comprensiones', 'Recorre datos, controla la repetición y transforma colecciones con iteradores y comprensiones.'],
  ['funciones-y-alcance', 'Funciones, alcance y composición', 'Diseña funciones reutilizables con parámetros claros, alcance controlado y composición.'],
  ['estructuras-de-datos', 'Estructuras de datos, `collections` y `numpy`', 'Elige estructuras adecuadas y procesa vectores y matrices con NumPy.'],
  ['poo-en-python', 'Programación Orientada a Objetos idiomática', 'Modela datos y comportamiento con clases, composición y protocolos de Python.'],
  ['python-avanzado', 'Python profesional: errores, contexto y generadores', 'Maneja errores, recursos, generadores y archivos de forma segura.'],
];

function lines(...items: string[]): string { return items.join('\n'); }

function numpyLesson(): LessonSeed {
  const exercises = [
    { id: 'py-u5-l5-ex1', title: 'Crear un vector NumPy', prompt: 'Crea un vector NumPy con los valores 2, 4 y 6 e imprime su forma.', hint: 'Usa `np.array([...])` y consulta `.shape`.', initialCode: 'import numpy as np\n# Crea el vector y muestra su forma\n', expectedOutput: '(3,)', referenceSolution: 'import numpy as np\nvector = np.array([2, 4, 6])\nprint(vector.shape)', mustContain: ['np.array', '.shape'] },
    { id: 'py-u5-l5-ex2', title: 'Seleccionar una columna', prompt: 'Crea una matriz 2×2 e imprime su segunda columna.', hint: 'Usa slicing con `[:, 1]`.', initialCode: 'import numpy as np\nmatriz = np.array([[1, 2], [3, 4]])\n# Muestra la segunda columna\n', expectedOutput: '[2 4]', referenceSolution: 'import numpy as np\nmatriz = np.array([[1, 2], [3, 4]])\nprint(matriz[:, 1])', mustContain: ['[:, 1]'] },
    { id: 'py-u5-l5-ex3', title: 'Sumar por filas', prompt: 'Suma por fila la matriz `[[1, 2], [3, 4]]` e imprime el resultado.', hint: 'Pasa `axis=1` a `sum()`.', initialCode: 'import numpy as np\nmatriz = np.array([[1, 2], [3, 4]])\n# Suma cada fila\n', expectedOutput: '[3 7]', referenceSolution: 'import numpy as np\nmatriz = np.array([[1, 2], [3, 4]])\nprint(matriz.sum(axis=1))', mustContain: ['axis=1'] },
    { id: 'py-u5-l5-ex4', title: 'Multiplicar matrices', prompt: 'Multiplica `[[1, 2], [3, 4]]` por `[[2], [1]]` con `@` e imprime el vector resultante.', hint: 'El operador `@` realiza producto matricial.', initialCode: 'import numpy as np\n# Define ambas matrices y calcula el producto\n', expectedOutput: '[[ 4]\n [10]]', referenceSolution: 'import numpy as np\na = np.array([[1, 2], [3, 4]])\nb = np.array([[2], [1]])\nprint(a @ b)', mustContain: [' @ '] },
  ];
  return { title: lessonTitles[4][4], previousTitles: ['Vectores 1D y matrices 2D con numpy'], type: LessonType.EXERCISE_GUIDED, xpReward: 100, content: { context: 'Las mediciones numéricas suelen almacenarse como vectores y matrices. NumPy permite operar por lotes, inspeccionar dimensiones y aplicar cálculos por eje.', theory: 'Un `ndarray` mantiene una forma (`shape`) y un tipo homogéneo. `np.array` construye vectores y matrices; el slicing selecciona regiones, `sum(axis=...)` agrega por eje y `@` calcula productos matriciales. Estas operaciones evitan bucles manuales y aplican el mismo cálculo a todos los elementos.', comparison: 'Una lista de listas es flexible, pero no ofrece las mismas operaciones vectorizadas. Comprueba la forma antes de combinar matrices para evitar dimensiones incompatibles.', instructions: exercises[0].prompt, initialCode: exercises[0].initialCode, expectedOutput: exercises[0].expectedOutput, examples: [{ id: 'py-u5-l5-ejemplo-1', title: 'Vector y forma', explanation: 'Construye un vector y muestra sus dimensiones.', code: 'import numpy as np\nvector = np.array([2, 4, 6])\nprint(vector.shape)', expectedOutput: '(3,)' }, { id: 'py-u5-l5-ejemplo-2', title: 'Suma por columnas', explanation: 'Agrega las filas de una matriz por columnas.', code: 'import numpy as np\nmatriz = np.array([[1, 2], [3, 4]])\nprint(matriz.sum(axis=0))', expectedOutput: '[4 6]' }], exercises } };
}

function filesLesson(): LessonSeed {
  const exercises = [
    { id: 'py-u7-l4-ex1', title: 'Escribir y leer texto', prompt: 'Escribe `Hola` en `datos.txt` con UTF-8 y luego léelo e imprímelo.', hint: 'Abre primero con modo `w` y luego con modo `r`.', initialCode: '# Escribe y lee datos.txt\n', expectedOutput: 'Hola', referenceSolution: 'with open("datos.txt", "w", encoding="utf-8") as archivo:\n    archivo.write("Hola")\nwith open("datos.txt", encoding="utf-8") as archivo:\n    print(archivo.read())', mustContain: ['open(', 'encoding="utf-8"'] },
    { id: 'py-u7-l4-ex2', title: 'Procesar líneas', prompt: 'Guarda tres nombres, lee el archivo y muestra la cantidad de líneas.', hint: 'Usa `splitlines()` sobre el contenido leído.', initialCode: '# Crea nombres.txt con Ana, Luis y Sol; cuenta las líneas\n', expectedOutput: '3', referenceSolution: 'with open("nombres.txt", "w", encoding="utf-8") as archivo:\n    archivo.write("Ana\\nLuis\\nSol\\n")\nwith open("nombres.txt", encoding="utf-8") as archivo:\n    print(len(archivo.read().splitlines()))', mustContain: ['with open(', 'splitlines'] },
    { id: 'py-u7-l4-ex3', title: 'Leer con pathlib', prompt: 'Crea `estado.txt` con el texto `listo`, léelo con `Path` y muestra el contenido en mayúsculas.', hint: 'Usa `Path.write_text()` y `Path.read_text()` con UTF-8.', initialCode: 'from pathlib import Path\n# Escribe y lee estado.txt\n', expectedOutput: 'LISTO', referenceSolution: 'from pathlib import Path\nruta = Path("estado.txt")\nruta.write_text("listo", encoding="utf-8")\nprint(ruta.read_text(encoding="utf-8").upper())', mustContain: ['Path(', 'read_text'] },
    { id: 'py-u7-l4-ex4', title: 'Manejar archivo ausente', prompt: 'Intenta leer `ausente.txt`; captura `FileNotFoundError` e imprime `No encontrado`.', hint: 'Coloca el `open()` dentro de `try` y captura la excepción específica.', initialCode: '# Maneja la ausencia de ausente.txt\n', expectedOutput: 'No encontrado', referenceSolution: 'try:\n    with open("ausente.txt", encoding="utf-8") as archivo:\n        print(archivo.read())\nexcept FileNotFoundError:\n    print("No encontrado")', mustContain: ['FileNotFoundError', 'with open('] },
  ];
  return { title: lessonTitles[6][3], previousTitles: ['Lectura y escritura de archivos con open()'], type: LessonType.EXERCISE_GUIDED, xpReward: 100, content: { context: 'Los programas guardan reportes, configuraciones y registros. Trabajar con rutas relativas y cerrar el archivo automáticamente reduce errores y mantiene cada ejecución aislada.', theory: '`open(ruta, modo, encoding="utf-8")` abre un archivo. `with open(...) as archivo` cierra el recurso al salir del bloque. `read()`, `readline()` y `write()` permiten leer o escribir texto; `pathlib.Path` ofrece una API orientada a rutas.', comparison: 'Usa `with` para garantizar el cierre incluso si ocurre una excepción. El modo `w` reemplaza el contenido, `a` agrega y `r` lee. Captura `FileNotFoundError` cuando la ausencia sea un caso esperado.', instructions: exercises[0].prompt, initialCode: exercises[0].initialCode, expectedOutput: exercises[0].expectedOutput, examples: [{ id: 'py-u7-l4-ejemplo-1', title: 'Escritura y lectura segura', explanation: 'Escribe texto y lo vuelve a leer usando bloques `with`.', code: 'with open("saludo.txt", "w", encoding="utf-8") as archivo:\n    archivo.write("Hola")\nwith open("saludo.txt", encoding="utf-8") as archivo:\n    print(archivo.read())', expectedOutput: 'Hola' }, { id: 'py-u7-l4-ejemplo-2', title: 'Lectura con pathlib', explanation: 'Usa `Path` para escribir y leer una ruta relativa.', code: 'from pathlib import Path\nruta = Path("estado.txt")\nruta.write_text("listo", encoding="utf-8")\nprint(ruta.read_text(encoding="utf-8"))', expectedOutput: 'listo' }], exercises } };
}

function alignUnit(section: SectionSeed, index: number): SectionSeed {
  const [slug, title, description] = unitMeta[index];
  section.concept = { ...section.concept, slug, previousSlugs: [section.concept.slug], title, description, orderIndex: index + 3 };
  const targetTitles = lessonTitles[index + 2];
  section.lessons = section.lessons.slice(0, targetTitles.length).map((lesson, lessonIndex) => {
    const oldTitle = lesson.title;
    return { ...lesson, title: targetTitles[lessonIndex], previousTitles: [...(lesson.previousTitles ?? []), ...(lesson.previousTitle ? [lesson.previousTitle] : []), oldTitle] };
  });
  if (index === 2) section.lessons[4] = numpyLesson();
  if (index === 2) {
    const tupleLesson = section.lessons[0];
    tupleLesson.content.theory = 'Las listas son mutables; las tuplas agrupan valores que no deberían cambiar. Una tupla puede contener otras tuplas y servir como clave de diccionario si sus elementos son inmutables. collections.namedtuple y typing.NamedTuple asignan nombres legibles a sus campos y permiten desempaquetar el registro.';
    tupleLesson.content.examples = [
      { id: 'py-u5-l1-ejemplo-1', title: 'Desempaquetar coordenadas', explanation: 'Asigna los elementos de una tupla a nombres.', code: 'punto = (4, 7)\nx, y = punto\nprint(x + y)', expectedOutput: '11' },
      { id: 'py-u5-l1-ejemplo-2', title: 'Registro con NamedTuple', explanation: 'Lee campos nombrados de un registro inmutable.', code: 'from typing import NamedTuple\nclass Punto(NamedTuple):\n    x: int\n    y: int\np = Punto(4, 7)\nprint(p.x, p.y)', expectedOutput: '4 7' },
    ];
    tupleLesson.content.exercises = [
      { id: 'py-u5-l1-ex1', title: 'Desempaquetar coordenadas', prompt: 'Desempaqueta (3, 8) en x e y e imprime la suma.', hint: 'Asigna ambos nombres desde la tupla.', initialCode: 'punto = (3, 8)\n# Desempaqueta y muestra la suma', expectedOutput: '11', referenceSolution: 'punto = (3, 8)\nx, y = punto\nprint(x + y)', mustContain: ['x, y = punto'] },
      { id: 'py-u5-l1-ex2', title: 'Leer una tupla anidada', prompt: 'Desde ("Ana", (18, "Sur")), imprime Ana - Sur.', hint: 'Encadena los índices de la tupla anidada.', initialCode: 'persona = ("Ana", (18, "Sur"))\n# Muestra nombre y región', expectedOutput: 'Ana - Sur', referenceSolution: 'persona = ("Ana", (18, "Sur"))\nprint(f"{persona[0]} - {persona[1][1]}")', mustContain: ['persona[1][1]'] },
      { id: 'py-u5-l1-ex3', title: 'Definir un NamedTuple', prompt: 'Define Punto con campos x e y, crea Punto(2, 5) e imprime x por y.', hint: 'Importa NamedTuple desde typing y declara la clase.', initialCode: 'from typing import NamedTuple\n# Define Punto y crea el registro', expectedOutput: '10', referenceSolution: 'from typing import NamedTuple\nclass Punto(NamedTuple):\n    x: int\n    y: int\np = Punto(2, 5)\nprint(p.x * p.y)', mustContain: ['NamedTuple', 'p.x'] },
      { id: 'py-u5-l1-ex4', title: 'Usar una tupla como clave', prompt: 'Guarda ocupado con clave (2, 3) y muestra el valor para esa clave.', hint: 'Las tuplas inmutables pueden ser claves de diccionario.', initialCode: 'celdas = {}\n# Guarda y consulta la coordenada (2, 3)', expectedOutput: 'ocupado', referenceSolution: 'celdas = {}\nceldas[(2, 3)] = "ocupado"\nprint(celdas[(2, 3)])', mustContain: ['(2, 3)'] },
    ];
    const dictLesson = section.lessons[2];
    dictLesson.content.theory = 'Un diccionario relaciona claves únicas con valores. get(clave, predeterminado) permite consultar claves opcionales sin lanzar KeyError; pop() recupera y elimina una entrada. Los valores pueden ser otros diccionarios para representar registros anidados, pero valida que cada nivel exista antes de acceder.';
    dictLesson.content.examples = [
      { id: 'py-u5-l3-ejemplo-1', title: 'Consultar una clave opcional', explanation: 'Usa get para cubrir una clave ausente.', code: 'perfil = {"nombre": "Ada"}\nprint(perfil.get("ciudad", "N/D"))', expectedOutput: 'N/D' },
      { id: 'py-u5-l3-ejemplo-2', title: 'Leer un diccionario anidado', explanation: 'Accede a un campo dentro de un registro anidado.', code: 'pedido = {"cliente": {"nombre": "Ada"}}\nprint(pedido["cliente"]["nombre"])', expectedOutput: 'Ada' },
    ];
    dictLesson.content.exercises = [
      { id: 'py-u5-l3-ex1', title: 'Usar un valor predeterminado', prompt: 'Consulta zona en perfil con desconocida como valor predeterminado.', hint: 'Usa dict.get(clave, predeterminado).', initialCode: 'perfil = {"nombre": "Ada"}\n# Consulta zona sin KeyError', expectedOutput: 'desconocida', referenceSolution: 'perfil = {"nombre": "Ada"}\nprint(perfil.get("zona", "desconocida"))', mustContain: ['.get('] },
      { id: 'py-u5-l3-ex2', title: 'Leer un registro anidado', prompt: 'Imprime Sol desde el diccionario anidado pedido.', hint: 'Accede primero a cliente y luego a nombre.', initialCode: 'pedido = {"cliente": {"nombre": "Sol"}}\n# Muestra el nombre del cliente', expectedOutput: 'Sol', referenceSolution: 'pedido = {"cliente": {"nombre": "Sol"}}\nprint(pedido["cliente"]["nombre"])', mustContain: ['["cliente"]', '["nombre"]'] },
      { id: 'py-u5-l3-ex3', title: 'Extraer y eliminar un valor', prompt: 'Extrae stock con pop y muestra el valor y el diccionario restante.', hint: 'pop devuelve el valor retirado.', initialCode: 'inventario = {"stock": 4, "minimo": 1}\n# Extrae stock y muestra ambos resultados', expectedOutput: "4 {'minimo': 1}", referenceSolution: 'inventario = {"stock": 4, "minimo": 1}\nstock = inventario.pop("stock")\nprint(stock, inventario)', mustContain: ['.pop('] },
      { id: 'py-u5-l3-ex4', title: 'Actualizar un diccionario anidado', prompt: 'Cambia a Norte la región del perfil anidado y muestra el diccionario.', hint: 'Asigna mediante dos pares de corchetes.', initialCode: 'perfil = {"persona": {"nombre": "Leo", "region": "Sur"}}\n# Actualiza la región', expectedOutput: "{'persona': {'nombre': 'Leo', 'region': 'Norte'}}", referenceSolution: 'perfil = {"persona": {"nombre": "Leo", "region": "Sur"}}\nperfil["persona"]["region"] = "Norte"\nprint(perfil)', mustContain: ['["persona"]["region"]'] },
    ];
  }
  if (index === 4) section.lessons[3] = filesLesson();
  return section;
}

export const getPythonSeed: SeederFunction = async (prisma) => {
  const legacy = await Promise.all([getUnit3(prisma), getUnit4(prisma), getUnit5(prisma), getUnit6(prisma), getUnit7(prisma)]);
  const sections = [unit1, unit2, ...legacy.map(alignUnit)];
  return { slug: 'python', name: 'Python', version: '3.13.5', sections } satisfies LanguageSeed;
};
