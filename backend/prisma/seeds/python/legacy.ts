import { PrismaClient, LessonType } from '@prisma/client';
import { SeederFunction, LanguageSeed } from '../types';
import { enrichPythonSeed } from '../python-practice';

export const getLegacyPythonSeed: SeederFunction = async (prisma) => {
  const seed: LanguageSeed = {
    slug: 'python',
    name: 'Python',
    version: '3.13.5',
    sections: [
      {
        concept: {
          slug: 'python-basics',
          title: 'Fundamentos de Python',
          description: 'Muestra texto, guarda valores, realiza cálculos y construye mensajes sencillos.',
          orderIndex: 1
        },
        lessons: [
          {
          title: 'Tu primer programa',
          previousTitle: 'Conectando a la Red',
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: 'Python es un lenguaje de programación conocido por su sintaxis legible. La función `print()` muestra un valor en la salida. En este primer programa veremos una instrucción dentro de un archivo Python.',
              instructions: 'Ejecuta el código y observa el texto que aparece. La llamada a `print()` muestra el saludo en la salida.',
              initialCode: 'print("Hola, mundo")\n',
              expectedOutput: 'Hola, mundo'
            }
          },
          {
          title: 'Guardar un valor en una variable',
          previousTitle: 'Asignación de Variables',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 15,
            content: {
              theory: 'Una variable es un nombre que permite guardar y volver a usar un valor. En Python se crea al asignarle un valor; no hace falta declarar su tipo por separado.',
              instructions: 'Asigna el texto `Ada` a `nombre`. Conserva la llamada a `print(nombre)` y comprueba que muestra el nombre guardado.',
              initialCode: 'nombre = ""  # TODO: Guarda el nombre Ada\nprint(nombre)\n',
              expectedOutput: 'Ada'
            }
          },
          {
          title: 'Cambiar el valor de una variable',
          previousTitle: 'Tipado Dinámico',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Puedes asignar otro valor a una variable usando `=`. Python determina el tipo a partir del valor; por eso una variable puede guardar primero un número y luego texto.',
              instructions: 'Cambia el valor de `dato` por el texto `Python` en la línea indicada. Ejecuta el programa para ver el nuevo valor.',
              initialCode: 'dato = 42\n# TODO: Asigna el texto "Python" a dato\nprint(dato)\n',
              expectedOutput: 'Python'
            }
          },
          {
          title: 'Hacer cálculos con números',
          previousTitle: 'Operaciones Matemáticas',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'Los operadores `+`, `-`, `*` y `/` permiten sumar, restar, multiplicar y dividir. Puedes guardar el resultado en una variable y usarla después.',
              instructions: 'Hay 2 sesiones de práctica por día durante 5 días. Completa el cálculo para guardar el total en `total` y mostrar 10.',
              initialCode: 'sesiones_por_dia = 2\ndias = 5\ntotal = 0  # TODO: multiplica sesiones_por_dia por dias\nprint(total)\n',
              expectedOutput: '10'
            }
          },
          {
          title: 'Crear mensajes con texto y variables',
          previousTitle: 'Manipulación de Cadenas',
            type: LessonType.EXERCISE_FREE,
            xpReward: 30,
            content: {
              theory: 'Una f-string permite insertar el valor de una variable dentro de un texto. Se escribe una `f` antes de las comillas y el nombre de la variable entre llaves.',
              instructions: 'Completa `mensaje` con una f-string que produzca `Estoy aprendiendo Python`. Muestra el mensaje con `print()`.',
              initialCode: 'lenguaje = "Python"\nmensaje = ""  # TODO: usa una f-string con lenguaje\nprint(mensaje)\n',
              expectedOutput: 'Estoy aprendiendo Python'
            }
          },
          {
          previousTitle: 'Evaluación de Precedencia de Operadores',
          title: 'Combinar operaciones en una expresión',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'Python evalúa primero las potencias, después multiplicaciones y divisiones, y finalmente sumas y restas. Los paréntesis ayudan a expresar con claridad la intención del cálculo.',
              instructions: 'Completa `resultado` con la expresión `2 + 3 * 4 ** 2` y muestra el valor calculado.',
              initialCode: '# Calcula 2 + 3 * 4 ** 2 y guarda el resultado\nresultado = 0\nprint(resultado)\n',
              expectedOutput: '50\n'
            }
          },
          {
            previousTitle: 'Arregla el Script Roto',
            title: 'Reparar un cálculo y un mensaje',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Un programa combina valores guardados y operaciones para producir una salida. Revisa cada variable y la expresión antes de imprimir.',
              instructions: 'Corrige el programa para que muestre `Python coordinates: 45`.',
              initialCode: 'language = "Python"\ncoordinates = 40 + 5\nprint(f"{language} coordinates: {coordinates}")\n',
              expectedOutput: 'Python coordinates: 45\n'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'conditional-logic',
          title: 'Condiciones y decisiones',
          description: 'Compara valores y elige qué instrucciones ejecutar con `if`, `elif` y `else`.',
          orderIndex: 2
        },
        lessons: [
          {
            previousTitle: 'Álgebra Booleana',
            title: 'Valores verdadero y falso',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Las expresiones booleanas tienen uno de dos valores: `True` o `False`. Comparaciones como `5 > 3` también producen un valor booleano.',
              instructions: 'Ejecuta el ejemplo y observa el resultado de comparar dos números.',
              initialCode: '# Imprime True\nprint(True)\n',
              expectedOutput: 'True\n'
            }
          },
          {
            previousTitle: 'Rutas de Ramificación',
            title: 'Ejecutar un bloque con if',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: '`if` ejecuta su bloque indentado cuando la condición es verdadera. La indentación forma parte de la sintaxis de Python.',
              instructions: 'Ejecuta el programa y localiza la condición que permite mostrar el mensaje.',
              initialCode: 'access_level = 5\nif access_level > 3:\n    print("Access Granted")\n',
              expectedOutput: 'Access Granted\n'
            }
          },
          {
            previousTitle: 'Manejo de Rechazo',
            title: 'Elegir una alternativa con else',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'El bloque `else` contiene la alternativa que se ejecuta cuando la condición de `if` es falsa.',
              instructions: 'Completa el bloque else para que imprima "Access Denied".',
              initialCode: 'clearance = 2\nif clearance >= 4:\n    print("Access Granted")\n# TODO: Añade un bloque else que imprima "Access Denied"\n',
              expectedOutput: 'Access Denied\n'
            }
          },
          {
            previousTitle: 'Múltiples Contingencias',
            title: 'Comprobar otra condición con elif',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: '`elif` añade otra condición después de `if`. Python ejecuta solamente el primer bloque cuya condición sea verdadera.',
              instructions: 'Escribe un bloque elif que imprima "Warning" si threat_level es exactamente 3.',
              initialCode: 'threat_level = 3\nif threat_level > 4:\n    print("Evacuate")\n# TODO: Añade un bloque elif para threat_level == 3 que imprima "Warning"\nelse:\n    print("Safe")\n',
              expectedOutput: 'Warning\n'
            }
          },
          {
            previousTitle: 'Bomba Lógica Anidada',
            title: 'Combinar condiciones',
            type: LessonType.EXERCISE_FREE,
            xpReward: 30,
            content: {
              theory: 'Los operadores `and` y `or` combinan condiciones. Usa paréntesis cuando ayuden a expresar claramente cómo se agrupa una decisión.',
              instructions: 'Completa la condición para mostrar `Acceso disponible` solo cuando el usuario esté activo y tenga al menos 18 años.',
              initialCode: 'activo = True\nedad = 20\nif activo and edad >= 18:\n    print("Acceso disponible")\n',
              expectedOutput: 'Acceso disponible\n'
            }
          },
          {
            previousTitle: 'Cuestionario de Puertas Lógicas',
            title: 'Practicar operadores booleanos',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 50,
            content: {
              theory: '`not` invierte un valor booleano. Puedes combinarlo con `and` y `or` para crear condiciones más expresivas.',
              instructions: 'Completa la expresión para que `permitido` sea verdadero y el programa imprima `True`.',
              initialCode: 'permitido = True and not False or False\nprint(permitido)\n',
              expectedOutput: 'True\n'
            }
          },
          {
            previousTitle: 'Puerta de Autorización de Seguridad',
            title: 'Decidir con dos condiciones',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Una condición con `and` requiere que ambas comparaciones sean verdaderas. `else` permite cubrir el resto de los casos.',
              instructions: 'Completa el `if/else` para mostrar `Bienvenido` cuando el rol sea `admin` y la clave `0x99`; en otro caso muestra `Revisar datos`.',
              initialCode: 'rol = "admin"\nclave = "0x99"\n# Completa la condición y ambos mensajes\n',
              expectedOutput: 'Bienvenido\n'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'iteration-protocols',
          title: 'Bucles e iteración',
          description: 'Repite instrucciones con `for` y `while`, y controla cada iteración con `break` y `continue`.',
          orderIndex: 3
        },
        lessons: [
          {
            previousTitle: 'Estructuras de Repetición',
            title: 'Repetir instrucciones con for',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Un bucle `for` ejecuta su bloque una vez por cada elemento de una secuencia. `range(3)` produce los números 0, 1 y 2.',
              instructions: 'Ejecuta el ejemplo y sigue los valores que toma `i` en cada repetición.',
              initialCode: 'for i in range(3):\n    print(i)\n',
              expectedOutput: '0\n1\n2\n'
            }
          },
          {
            previousTitle: 'Bucles While',
            title: 'Repetir mientras se cumpla una condición',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: '`while` repite un bloque mientras su condición sea verdadera. Actualiza dentro del bloque los valores que afectan la condición para que el bucle termine.',
              instructions: 'Ejecuta la cuenta regresiva y localiza cómo cambia `countdown` hasta que la condición se vuelve falsa.',
              initialCode: 'countdown = 3\nwhile countdown > 0:\n    print(countdown)\n    countdown -= 1\n',
              expectedOutput: '3\n2\n1\n'
            }
          },
          {
            previousTitle: 'Bucles For y Rangos',
            title: 'Definir un rango de valores',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: '`range(inicio, fin)` incluye el valor inicial y se detiene antes del final. Por eso `range(0, 5)` recorre del 0 al 4.',
              instructions: 'Modifica el rango para que imprima los números del 0 al 4.',
              initialCode: '# TODO: Modifica el rango para imprimir del 0 al 4\nfor x in range(0):\n    print(x)\n',
              expectedOutput: '0\n1\n2\n3\n4\n'
            }
          },
          {
            previousTitle: 'Control de Bucle: Break',
            title: 'Salir de un bucle con break',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: '`break` termina inmediatamente el bucle más cercano. Las instrucciones posteriores dentro de ese bloque ya no se ejecutan en esa iteración.',
              instructions: 'Usa una declaración break para detener el bucle cuando i == 2.',
              initialCode: 'for i in range(5):\n    # TODO: Añade una condición que haga un break si i == 2\n    print(i)\n',
              expectedOutput: '0\n1\n'
            }
          },
          {
            previousTitle: 'Control de Bucle: Continue',
            title: 'Saltar una iteración con continue',
            type: LessonType.EXERCISE_FREE,
            xpReward: 30,
            content: {
              theory: '`continue` omite el resto del bloque en la iteración actual y pasa a la siguiente repetición.',
              instructions: 'Usa continue para omitir la impresión del número 2.',
              initialCode: 'for i in range(4):\n    # TODO: Añade una condición que haga continue si i == 2\n    print(i)\n',
              expectedOutput: '0\n1\n3\n'
            }
          },
          {
            previousTitle: 'Análisis del Ciclo de Ejecución',
            title: 'Contar las repeticiones de un rango',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 50,
            content: {
              theory: 'El límite final de `range` no se incluye. Para conocer el número de iteraciones, cuenta los valores que genera el rango.',
              instructions: 'Completa el rango para imprimir `ping` tres veces, recorriendo los valores 2, 3 y 4.',
              initialCode: 'for i in range(0, 0):\n    print("ping")\n',
              expectedOutput: 'ping\nping\nping\n'
            }
          },
          {
            previousTitle: 'Secuencia de Desencriptación',
            title: 'Reemplazar un valor durante el recorrido',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Puedes combinar un bucle con `if/else` para elegir qué mostrar en cada iteración.',
              instructions: 'Recorre los números del 1 al 5. Muestra `Especial` cuando el número sea 3 y muestra el número en los demás casos.',
              initialCode: '# Recorre del 1 al 5 y decide qué imprimir\n',
              expectedOutput: '1\n2\nEspecial\n4\n5\n'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'subroutines',
          title: 'Funciones',
          description: 'Organiza código reutilizable con funciones, parámetros, valores de retorno y alcance local.',
          orderIndex: 4
        },
        lessons: [
          {
            previousTitle: 'Código Modular',
            title: 'Agrupar instrucciones en una función',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Una función se define con `def` y su cuerpo indentado. Definirla no ejecuta el cuerpo: hay que llamarla por su nombre.',
              instructions: 'Ejecuta el ejemplo e identifica la definición de `activate` y la llamada que hace que aparezca el mensaje.',
              initialCode: 'def saludar():\n    print("Hola")\n\nsaludar()\n',
              expectedOutput: 'Hola\n'
            }
          },
          {
            previousTitle: 'Definiendo Funciones',
            title: 'Definir y llamar funciones',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'Una función puede tener un nombre descriptivo y ejecutar varias instrucciones. La llamada puede aparecer antes o después de otras instrucciones del programa.',
              instructions: 'Ejecuta la función `mostrar_estado` y observa el orden de las instrucciones.',
              initialCode: 'def mostrar_estado():\n    print("Programa iniciado")\n    print("Listo")\n\nmostrar_estado()\n',
              expectedOutput: 'Programa iniciado\nListo\n'
            }
          },
          {
            previousTitle: 'Parámetros y Argumentos',
            title: 'Recibir datos con parámetros',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Los parámetros son nombres que reciben valores al llamar una función. Dentro de ella se usan como variables locales.',
              instructions: 'Completa `saludar` para que reciba un nombre y muestre `Hola, Ada` al ejecutar la llamada incluida.',
              initialCode: 'def saludar(nombre):\n    # Muestra un saludo usando nombre\n    pass\n\nsaludar("Ada")\n',
              expectedOutput: 'Hola, Ada\n'
            }
          },
          {
            previousTitle: 'Devolver Datos',
            title: 'Devolver un resultado',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: '`return` entrega un valor al lugar donde se llamó la función. Ese valor se puede guardar en una variable y usar después.',
              instructions: 'Completa `multiplicar` para que devuelva el producto de sus parámetros. La llamada debe mostrar `20`.',
              initialCode: 'def multiplicar(a, b):\n    # Devuelve el producto de a y b\n    pass\n\nresultado = multiplicar(4, 5)\nprint(resultado)\n',
              expectedOutput: '20\n'
            }
          },
          {
            previousTitle: 'Alcance de Variables',
            title: 'Usar variables locales y globales',
            type: LessonType.EXERCISE_FREE,
            xpReward: 30,
            content: {
              theory: 'Una variable creada como parámetro o dentro del cuerpo de una función es local a esa función. Las variables definidas fuera pueden leerse desde su interior.',
              instructions: 'Completa la función para mostrar la variable `idioma` que está definida fuera de ella.',
              initialCode: 'idioma = "Python"\ndef mostrar_idioma():\n    # Imprime idioma\n    pass\n\nmostrar_idioma()\n',
              expectedOutput: 'Python\n'
            }
          },
          {
            previousTitle: 'Módulo de Procesamiento de Datos',
            title: 'Combinar parámetros y retorno',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Una función puede combinar parámetros, cálculos y un valor de retorno. `abs()` devuelve el valor absoluto de un número.',
              instructions: 'Implementa `calcular(n)` para devolver `abs(n * 10 - 5)`. Llámala con `-5` y muestra el resultado.',
              initialCode: 'def calcular(n):\n    # Devuelve el valor absoluto de n * 10 - 5\n    pass\n',
              expectedOutput: '55\n',
              hiddenValidation: {
                sampleHarness: '\nprint(calcular(-5))\n',
                hiddenHarness: '\nfor n in (0, 2, -2):\n    print(calcular(n))\n',
                hiddenExpectedOutput: '5\n15\n25\n'
              }
            }
          }
        ]
      },
      {
        concept: {
          slug: 'data-structures',
          title: 'Colecciones de datos',
          description: 'Agrupa elementos en listas, tuplas y conjuntos, y representa datos relacionados con diccionarios.',
          orderIndex: 5
        },
        lessons: [
          {
            previousTitle: 'Matrices de Memoria (Listas)',
            title: 'Leer elementos de una lista',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Una lista mantiene sus elementos en orden. Los índices empiezan en cero: el primero está en `lista[0]` y el segundo en `lista[1]`.',
              instructions: 'Muestra el segundo elemento de `frutas` usando su índice.',
              initialCode: 'frutas = ["manzana", "pera", "uva"]\nprint(frutas[1])\n',
              expectedOutput: 'pera\n'
            }
          },
          {
            previousTitle: 'Operaciones con Listas',
            title: 'Añadir elementos a una lista',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: 'Las listas son mutables. El método `.append(valor)` añade un elemento al final de la lista existente.',
              instructions: 'Añade `"uva"` al final de `frutas` y muestra la lista completa.',
              initialCode: 'frutas = ["manzana", "pera"]\nfrutas.append("uva")\nprint(frutas)\n',
              expectedOutput: "['manzana', 'pera', 'uva']\n"
            }
          },
          {
            previousTitle: 'Comprensión de Listas',
            title: 'Crear una lista con una comprensión',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Una comprensión recorre una secuencia y construye una nueva lista a partir de cada elemento. Su forma básica es `[expresión for elemento in secuencia]`.',
              instructions: 'Usa una comprensión para crear `cuadrados` con el cuadrado de los números 1, 2 y 3.',
              initialCode: '# TODO: Usa una comprensión de lista para crear los cuadrados de 1, 2, 3\nsquares = []\nprint(squares)\n',
              expectedOutput: '[1, 4, 9]\n'
            }
          },
          {
            previousTitle: 'Almacenes Clave-Valor (Diccionarios)',
            title: 'Guardar datos relacionados en un diccionario',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'Un diccionario asocia claves con valores. Se consulta una entrada usando su clave entre corchetes y se puede añadir o cambiar con una asignación.',
              instructions: 'Agrega la clave `"estado"` con el valor `"activo"` y muestra ese valor.',
              initialCode: 'configuracion = {"idioma": "es"}\n# Agrega la clave estado\n# Muestra el valor de estado\n',
              expectedOutput: 'activo\n'
            }
          },
          {
            previousTitle: 'Tuplas y Conjuntos',
            title: 'Comparar tuplas y conjuntos',
            type: LessonType.EXERCISE_FREE,
            xpReward: 30,
            content: {
              theory: 'Una tupla conserva una secuencia que no se modifica. Un conjunto (`set`) guarda valores únicos y elimina duplicados al crearse.',
              instructions: 'Crea un conjunto con los valores 1, 2, 2 y 3. Muestra sus valores ordenados para verificar que el duplicado desapareció.',
              initialCode: '# Crea el conjunto a partir de los valores 1, 2, 2 y 3\nvalores = None\nprint(sorted(valores))\n',
              expectedOutput: '[1, 2, 3]\n'
            }
          },
          {
            previousTitle: 'El Archivo de Configuración',
            title: 'Leer un diccionario anidado',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Un diccionario puede contener otro diccionario como valor. Para acceder al dato interior, encadena las claves entre corchetes.',
              instructions: 'Muestra el puerto guardado dentro de `servidor`.',
              initialCode: 'configuracion = {"servidor": {"host": "localhost", "puerto": 8080}}\n# Muestra el puerto\n',
              expectedOutput: '8080\n'
            }
          },
          {
            previousTitle: 'Ordenando la Evidencia',
            title: 'Filtrar y ordenar una colección',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Puedes combinar una comprensión con `sorted()` para seleccionar elementos y obtener una nueva lista en orden alfabético.',
              instructions: 'Crea `palabras_con_c` con las palabras que empiezan por `c`, en orden alfabético, y muestra la lista.',
              initialCode: 'palabras = ["casa", "perro", "cable", "avion", "carro"]\n# Filtra las palabras que comienzan por c y ordénalas\nprint(palabras_con_c)\n',
              expectedOutput: "['cable', 'carro', 'casa']\n"
            }
          }
        ]
      },
      {
        concept: {
          slug: 'oop-paradigms',
          title: 'Clases y objetos',
          description: 'Modela datos y comportamientos relacionados con clases, instancias, métodos y herencia.',
          orderIndex: 6
        },
        lessons: [
          {
            previousTitle: 'El Paradigma de Objetos',
            title: 'Representar un objeto con una clase',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Una clase define una estructura para crear objetos. La palabra `class` inicia la definición y luego se crea una instancia llamando a la clase.',
              instructions: 'Crea una instancia de `Libro` y muestra el nombre de su clase.',
              initialCode: 'class Libro:\n    pass\n\nejemplar = Libro()\nprint(type(ejemplar).__name__)\n',
              expectedOutput: 'Libro\n'
            }
          },
          {
            previousTitle: 'Clases e Instancias',
            title: 'Inicializar atributos de una instancia',
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: '`__init__` se ejecuta al crear una instancia. El parámetro `self` representa ese objeto y permite guardar atributos propios.',
              instructions: 'Ejecuta el ejemplo y localiza dónde se guarda y luego se lee el título del libro.',
              initialCode: 'class Libro:\n    def __init__(self, titulo):\n        self.titulo = titulo\n\nlibro = Libro("Python básico")\nprint(libro.titulo)\n',
              expectedOutput: 'Python básico\n'
            }
          },
          {
            previousTitle: 'Métodos de Instancia',
            title: 'Definir métodos de instancia',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: 'Un método es una función definida dentro de una clase. Su primer parámetro suele ser `self`, que permite leer los atributos de la instancia.',
              instructions: 'Agrega `presentar()` a `Persona` para que muestre `Hola, soy Luz` usando el nombre guardado en la instancia.',
              initialCode: 'class Persona:\n    def __init__(self, nombre):\n        self.nombre = nombre\n    # Agrega el método presentar\n\npersona = Persona("Luz")\npersona.presentar()\n',
              expectedOutput: 'Hola, soy Luz\n'
            }
          },
          {
            previousTitle: 'Herencia',
            title: 'Reutilizar comportamiento con herencia',
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: 'La herencia permite que una clase hija reciba métodos y atributos de una clase base. Se indica entre paréntesis al definir la clase hija.',
              instructions: 'Crea `Estudiante` como subclase de `Persona` y hereda su método `presentar()`. La instancia debe mostrar `Hola, soy Sol`.',
              initialCode: 'class Persona:\n    def __init__(self, nombre):\n        self.nombre = nombre\n    def presentar(self):\n        print(f"Hola, soy {self.nombre}")\n\n# Define Estudiante como subclase\nestudiante = Estudiante("Sol")\nestudiante.presentar()\n',
              expectedOutput: 'Hola, soy Sol\n'
            }
          },
          {
            previousTitle: 'Polimorfismo',
            title: 'Cambiar el comportamiento de un método',
            type: LessonType.EXERCISE_FREE,
            xpReward: 30,
            content: {
              theory: 'Una subclase puede sobrescribir un método de la clase base para ofrecer una implementación distinta con el mismo nombre.',
              instructions: 'Completa `Gato.hablar()` para reemplazar el método heredado y mostrar `Miau`.',
              initialCode: 'class Animal:\n    def hablar(self):\n        print("Sonido")\n\nclass Gato(Animal):\n    # Sobrescribe hablar\n    pass\n\nGato().hablar()\n',
              expectedOutput: 'Miau\n'
            }
          },
          {
            previousTitle: 'Construye el Núcleo de IA',
            title: 'Diseñar una clase con estado y comportamiento',
            type: LessonType.EXERCISE_FREE,
            xpReward: 150,
            content: {
              theory: 'Una clase puede combinar atributos que describen su estado y métodos que usan ese estado para realizar acciones.',
              instructions: 'Completa `Temporizador`: guarda los minutos en `__init__` y define `mostrar()` para imprimir `Quedan 25 minutos`.',
              initialCode: 'class Temporizador:\n    def __init__(self, minutos):\n        # Guarda minutos en la instancia\n        pass\n    def mostrar(self):\n        # Muestra el tiempo restante\n        pass\n\nTemporizador(25).mostrar()\n',
              expectedOutput: 'Quedan 25 minutos\n'
            }
          }
        ]
      }
      ,{
        concept: { slug: 'advanced-python', title: 'Python avanzado y diseño', description: 'Procesa secuencias bajo demanda, administra recursos y valida entradas.', orderIndex: 7 },
        lessons: [
          { title: 'Generadores y secuencias bajo demanda', previousTitle: 'Generadores y secuencias bajo demanda', type: LessonType.INTRO, xpReward: 50, content: { theory: 'Una función con yield produce valores bajo demanda y conserva su estado entre iteraciones. Esto evita materializar secuencias extensas. Un generador agotado no vuelve al inicio.', context: 'Útil para archivos grandes y secuencias calculadas progresivamente.', comparison: 'Una lista almacena todos los elementos; un generador entrega uno por vez.', instructions: 'Produce los cuadrados de los enteros del uno al tres.', initialCode: 'def cuadrados():\n    for n in range(1, 4):\n        yield n * n\nprint(list(cuadrados()))', expectedOutput: '[1, 4, 9]\n' } },
          { title: 'Administrar recursos con context managers', previousTitle: 'Administrar recursos con context managers', type: LessonType.EXERCISE_GUIDED, xpReward: 75, content: { theory: 'with delimita el uso de un recurso y asegura su limpieza cuando el bloque termina, incluso ante excepciones.', context: 'Archivos, bloqueos y transacciones requieren liberar recursos de forma predecible.', comparison: 'La limpieza manual puede faltar en rutas de error; with asocia el ciclo de vida al bloque.', instructions: 'Lee un flujo de texto en memoria y comprueba que se cierra al salir.', initialCode: 'from io import StringIO\nwith StringIO("datos") as flujo:\n    print(flujo.read())\nprint(flujo.closed)', expectedOutput: 'datos\nTrue\n' } },
          { title: 'Decoradores para comportamiento transversal', previousTitle: 'Decoradores para comportamiento transversal', type: LessonType.EXERCISE_GUIDED, xpReward: 75, content: { theory: 'Un decorador recibe una función y devuelve otra que puede añadir registros, validaciones o mediciones sin cambiar el cuerpo original.', context: 'Las políticas compartidas se pueden aplicar uniformemente a varias funciones.', comparison: 'Un decorador centraliza comportamiento; duplicarlo en cada función facilita inconsistencias.', instructions: 'Crea un decorador que duplique el resultado de la función.', initialCode: 'def duplicar(func):\n    def envoltura():\n        return func() * 2\n    return envoltura\n@duplicar\ndef valor():\n    return 6\nprint(valor())', expectedOutput: '12\n' } },
          { title: 'Diseñar módulos importables', previousTitle: 'Diseñar módulos importables', type: LessonType.EXERCISE_FREE, xpReward: 100, content: { theory: 'Los módulos agrupan nombres reutilizables. El bloque __name__ == "__main__" permite tener un punto de entrada que no se activa al importar.', context: 'Separar funciones y ejecución facilita pruebas y reutilización.', comparison: 'Importar una función reutiliza código; ejecutar demostraciones al importar produce efectos inesperados.', instructions: 'Define una función de formato y muestra su resultado.', initialCode: 'def etiqueta(numero):\n    return f"item-{numero:02d}"\nprint(etiqueta(7))', expectedOutput: 'item-07\n' } },
          { title: 'Validar entradas y componer soluciones', previousTitle: 'Validar entradas y componer soluciones', type: LessonType.EXERCISE_FREE, xpReward: 125, content: { theory: 'Las funciones pequeñas permiten validar y transformar datos por etapas. Captura excepciones específicas para entradas inválidas y deja visibles los errores inesperados.', context: 'Los datos externos se validan en el límite de confianza.', comparison: 'ValueError identifica un fallo de conversión esperado; capturar cualquier excepción puede ocultar defectos.', instructions: 'Convierte el texto a entero y devuelve cero cuando sea inválido.', initialCode: 'def cantidad(texto):\n    try:\n        return int(texto)\n    except ValueError:\n        return 0\nprint(cantidad("x"), cantidad("8"))', expectedOutput: '0 8\n' } },
        ],
      }
    ]
  };
  return enrichPythonSeed(seed);
};