import { PrismaClient, LessonType } from '@prisma/client';
import { enrichNativeLanguageSeed } from './native-language-curriculum';
import { SeederFunction, LanguageSeed } from './types';

export const getJavaSeed: SeederFunction = async (prisma) => {
  const seed: LanguageSeed = {
    slug: 'java',
    name: 'Java',
    version: '21',
    sections: [
      {
        concept: {
          slug: 'java-cyber-core',
          title: 'Fundamentos de Java',
          description: 'Comprende la clase principal, el método main y distintas formas de mostrar información.',
          orderIndex: 1,
        },
        lessons: [
          {
          title: 'Tu primer programa en Java',
          previousTitle: 'Secuencia de Arranque',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Un programa Java sencillo se escribe dentro de una clase. El método `main` es el punto desde donde comienza la ejecución y `System.out.println()` muestra texto seguido de una nueva línea.',
              instructions: 'Completa el método `main` para mostrar `Hola, mundo` en la consola.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        // TODO: muestra Hola, mundo\n    }\n}',
              expectedOutput: 'Hola, mundo'
            }
          },
          {
            title: 'Ubicar el punto de entrada',
            previousTitle: 'Resumen de Sintaxis',
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: 'La ejecución empieza en `main`, dentro de la clase. Las llaves delimitan el cuerpo de la clase y del método; las instrucciones terminan con punto y coma.',
              instructions: 'Ejecuta el ejemplo. Identifica la declaración de la clase, el método `main` y la instrucción que muestra el mensaje.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("El programa comienza aquí");\n    }\n}',
              expectedOutput: 'El programa comienza aquí'
            }
          },
          {
            title: 'Diferencia entre print y println',
            previousTitle: 'Eco de Terminal',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 15,
            content: {
              theory: '`System.out.print()` muestra texto sin saltar de línea. `System.out.println()` añade un salto de línea después del texto.',
              instructions: 'Completa la segunda instrucción para que las dos palabras aparezcan en la misma línea con un espacio entre ellas.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        System.out.print("Hola");\n        // TODO: muestra " Java" sin saltar de línea\n    }\n}',
              expectedOutput: 'Hola Java'
            }
          },
          {
            title: 'Mostrar varias líneas',
            previousTitle: 'Transmisiones Multilínea',
            type: LessonType.EXERCISE_FREE,
            xpReward: 20,
            content: {
              theory: 'Cada llamada a `println()` muestra un valor y luego comienza una nueva línea. Varias llamadas permiten organizar la salida en varias líneas.',
              instructions: 'Usa tres llamadas a `System.out.println()` para mostrar, en este orden: `Primera línea`, `Segunda línea` y `Tercera línea`.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}',
              expectedOutput: 'Primera línea\nSegunda línea\nTercera línea'
            }
          },
          {
            title: 'Escribir comentarios',
            previousTitle: 'Comentarios Sigilosos',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: 'Los comentarios explican el código a otras personas y el compilador no los ejecuta. Un comentario de una línea comienza con `//`.',
              instructions: 'Quita el marcador `//` de la llamada a `println` para que se ejecute. Conserva el comentario que explica la instrucción.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        // Esta llamada escribe un mensaje en la consola.\n        // System.out.println("Los comentarios ayudan a leer el código");\n    }\n}',
              expectedOutput: 'Los comentarios ayudan a leer el código'
            }
          },
          {
            previousTitle: 'Quiz de Inicialización del Mainframe',
            title: 'Identificar el punto de entrada de Java',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 50,
            content: {
              theory: 'Una aplicación de consola comienza a ejecutar el método `public static void main(String[] args)`. La clase puede contener otros métodos, pero la JVM usa esa firma como punto de entrada.',
              instructions: 'Completa la clase para mostrar `Inicio` desde el método `main`.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        // Muestra Inicio\n    }\n}',
              expectedOutput: 'Inicio\n'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'java-data-matrices',
          title: 'Variables y tipos de datos',
          description: 'Guarda números, texto y valores booleanos; combina variables con constantes y operaciones.',
          orderIndex: 2,
        },
        lessons: [
          {
            previousTitle: 'Asignaciones de Memoria',
            title: 'Declarar y asignar variables',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Las variables guardan valores con un tipo definido. `int` representa enteros, `double` números decimales y `boolean` valores `true` o `false`.',
              instructions: 'Declara un `int` llamado `nivel` con valor 5 y muestra su valor.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}',
              expectedOutput: '5\n'
            }
          },
          {
            previousTitle: 'Codificación de Caracteres',
            title: 'Diferenciar char y String',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 15,
            content: {
              theory: '`char` guarda un solo carácter y se escribe entre comillas simples. `String` representa una secuencia de caracteres y se escribe entre comillas dobles.',
              instructions: 'Crea una variable `String` llamada `agentName` con valor `Neo` y una variable `char` `rank` con valor `A`. Muestra ambas en líneas separadas.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}',
              expectedOutput: 'Neo\nA\n'
            }
          },
          {
            previousTitle: 'Constantes Inmutables',
            title: 'Definir una constante con final',
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: 'La palabra clave `final` declara una variable que solo puede asignarse una vez. Se usa para representar valores que no deben cambiar durante el programa.',
              instructions: 'Ejecuta el ejemplo y observa cómo se muestra la constante `PI`.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        final double PI = 3.14159;\n        System.out.println("Constant PI: " + PI);\n    }\n}',
              expectedOutput: 'Constant PI: 3.14159\n'
            }
          },
          {
            previousTitle: 'Manipulación de Señales',
            title: 'Combinar texto y operaciones',
            type: LessonType.EXERCISE_FREE,
            xpReward: 20,
            content: {
              theory: 'Los operadores `+`, `-`, `*`, `/` y `%` realizan operaciones aritméticas. El operador `+` también puede concatenar cadenas con otros valores.',
              instructions: 'Declara los enteros `x = 10` e `y = 20`. Muestra su suma precedida por el texto `Sum: `.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}',
              expectedOutput: 'Sum: 30\n'
            }
          },
          {
            title: 'Calcular una diferencia',
            previousTitle: 'Cálculo de Recursos',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'Las variables permiten reutilizar valores en una expresión. La resta de dos enteros produce otro entero.',
              instructions: 'Declara 500 como capacidad y 120 como consumo. Calcula el valor restante e imprime `Remaining: 380`.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}',
              expectedOutput: 'Remaining: 380\n'
            }
          },
          {
            previousTitle: 'Quiz de Anomalías de Tipos de Datos',
            title: 'Imprimir un carácter y una cadena',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 50,
            content: {
              theory: '`char` representa un carácter y usa comillas simples. `String` representa una secuencia de caracteres y usa comillas dobles.',
              instructions: 'Declara una variable `char` con `A` y una variable `String` con `Ada`; imprime cada una en una línea.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        // Declara el carácter y la cadena, luego imprime ambos\n    }\n}',
              expectedOutput: 'A\nAda\n'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'java-logic-gates',
          title: 'Condiciones y decisiones',
          description: 'Elige qué instrucciones ejecutar con `if`, `else`, `switch` y operadores booleanos.',
          orderIndex: 3,
        },
        lessons: [
          {
            previousTitle: 'Enrutamiento Condicional',
            title: 'Elegir una rama con if y else',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: '`if` ejecuta un bloque cuando su condición booleana es verdadera. `else` permite indicar qué hacer cuando la condición es falsa.',
              instructions: 'Comprueba si `clearance` es mayor que 3. Si se cumple, muestra `Access Granted`; si no, muestra `Denied`. El valor inicial es 5.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        int clearance = 5;\n        // TODO: Escribe tu lógica if-else aquí\n    }\n}',
              expectedOutput: 'Access Granted\n'
            }
          },
          {
            previousTitle: 'Anidamiento Profundo',
            title: 'Combinar condiciones en una decisión',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 15,
            content: {
              theory: 'Puedes colocar un `if` dentro de otro para comprobar una condición solo cuando se cumple la primera. Para condiciones sencillas, también puedes combinar expresiones booleanas.',
              instructions: 'Comprueba que `isActive` sea verdadero y que `level` sea 10. Si ambas condiciones se cumplen, muestra `Max Power`.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        boolean isActive = true;\n        int level = 10;\n        // TODO: Agregar condiciones anidadas para comprobar isActive y level\n    }\n}',
              expectedOutput: 'Max Power\n'
            }
          },
          {
            previousTitle: 'Protocolos Switch',
            title: 'Seleccionar una opción con switch',
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: 'La forma de `switch` con flechas (`->`) relaciona cada caso con una instrucción y no continúa automáticamente hacia el siguiente caso.',
              instructions: 'Ejecuta el ejemplo y observa qué mensaje corresponde a la opción 2.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        int opcion = 2;\n        switch (opcion) {\n            case 1 -> System.out.println("Opción A");\n            case 2 -> System.out.println("Opción B");\n            default -> System.out.println("Otra opción");\n        }\n    }\n}',
              expectedOutput: 'Opción B\n'
            }
          },
          {
            previousTitle: 'Anulaciones Ternarias',
            title: 'Elegir un valor con el operador ternario',
            type: LessonType.EXERCISE_FREE,
            xpReward: 20,
            content: {
              theory: 'El operador ternario `condición ? valor1 : valor2` elige uno de dos valores según el resultado de una condición.',
              instructions: 'Usa un ternario para asignar `High` a `status` si `energy > 50` o `Low` en caso contrario. Muestra `status`.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        int energy = 80;\n        // TODO: Usa un operador ternario para asignar "High" o "Low" a status\n        // String status = ...\n    }\n}',
              expectedOutput: 'High\n'
            }
          },
          {
            previousTitle: 'Matrices Lógicas Booleanas',
            title: 'Combinar operadores booleanos',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Los operadores `&&`, `||` y `!` permiten combinar o negar expresiones booleanas.',
              instructions: 'Muestra `Valid` si `x` es mayor que 0 y menor que 10. El valor de `x` es 5.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        int x = 5;\n        if (/* TODO: lógica para x > 0 Y x < 10 */) {\n            System.out.println("Valid");\n        }\n    }\n}',
              expectedOutput: 'Valid\n'
            }
          },
          {
            previousTitle: 'Derivación del Cortafuegos',
            title: 'Combinar condiciones booleanas',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'Los paréntesis permiten agrupar condiciones combinadas con `&&` y `||`. La condición completa produce un valor booleano que puede usarse en `if`.',
              instructions: 'Muestra `Acceso válido` cuando el usuario sea `admin` o `root` y la clave sea `1234`. En cualquier otro caso muestra `Revisar datos`.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        String user = "root";\n        String pass = "1234";\n        // TODO: Escribe la lógica de anulación aquí\n    }\n}',
              expectedOutput: 'Bypass Successful\n'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'java-recursive-constructs',
          title: 'Bucles e iteración',
          description: 'Repite tareas con `for`, `while` y `do-while`, y controla el recorrido con `break` y `continue`.',
          orderIndex: 4,
        },
        lessons: [
          {
            previousTitle: 'Ciclos de Iterador',
            title: 'Repetir instrucciones con for',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Un bucle `for` reúne la inicialización, la condición y la actualización de un contador. Es útil cuando se conoce cuántas veces se repetirá el bloque.',
              instructions: 'Usa un bucle for para imprimir los números 1, 2 y 3 en líneas separadas.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}',
              expectedOutput: '1\n2\n3\n'
            }
          },
          {
            previousTitle: 'Bucles Condicionales',
            title: 'Repetir mientras una condición se cumpla',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 15,
            content: {
              theory: 'Un bucle `while` repite el bloque mientras su condición sea verdadera. Actualiza dentro del cuerpo las variables de la condición para que el bucle pueda terminar.',
              instructions: 'Usa un bucle while para imprimir "Ping " 3 veces en la misma línea. Recuerda incrementar tu contador.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        int count = 0;\n        // TODO: Escribe un bucle while que imprima "Ping " 3 veces\n    }\n}',
              expectedOutput: 'Ping Ping Ping '
            }
          },
          {
            previousTitle: 'Ciclos de Ejecución Asegurada',
            title: 'Ejecutar al menos una vez con do-while',
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: 'Un bucle `do-while` ejecuta el cuerpo una vez antes de comprobar la condición. Por eso el cuerpo siempre se ejecuta al menos una vez.',
              instructions: 'Ejecuta el ejemplo y comprueba que el mensaje aparece aunque `active` comience como `false`.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        boolean active = false;\n        do {\n            System.out.println("Initial Ping");\n        } while(active);\n    }\n}',
              expectedOutput: 'Initial Ping\n'
            }
          },
          {
            previousTitle: 'Interrupción de Bucle',
            title: 'Controlar un bucle con break y continue',
            type: LessonType.EXERCISE_FREE,
            xpReward: 20,
            content: {
              theory: '`break` rompe inmediatamente la estructura del bucle actual, mientras que `continue` aborta la iteración actual y salta a la condición del siguiente ciclo.',
              instructions: 'Escribe un bucle for de 1 a 5. Si la variable del bucle es igual a 3, usa `continue`. Imprime los otros números en líneas separadas.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}',
              expectedOutput: '1\n2\n4\n5\n'
            }
          },
          {
            previousTitle: 'Descifrado por Fuerza Bruta',
            title: 'Filtrar números con módulo',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'El operador módulo `%` devuelve el resto de una división. Un entero es par cuando `numero % 2 == 0`.',
              instructions: 'Recorre los números del 1 al 10 y muestra solo los pares, uno por línea.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}',
              expectedOutput: '2\n4\n6\n8\n10\n'
            }
          },
          {
            previousTitle: 'Quiz de Terminación de Ciclos',
            title: 'Completar una condición de salida',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 50,
            content: {
              theory: 'Un bucle `while` debe actualizar dentro del cuerpo los valores de su condición; de otro modo puede repetirse para siempre.',
              instructions: 'Completa el bucle para mostrar 3, 2 y 1. Reduce `contador` en cada vuelta para que el bucle termine.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        int contador = 3;\n        while (contador > 0) {\n            System.out.println(contador);\n            // Reduce contador\n        }\n    }\n}',
              expectedOutput: '3\n2\n1'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'java-synthetic-arrays',
          title: 'Arreglos',
          description: 'Agrupa elementos del mismo tipo, accede por índice y recorre colecciones.',
          orderIndex: 5,
        },
        lessons: [
          {
            previousTitle: 'Bancos de Memoria Lineales',
            title: 'Declarar un arreglo y leer un elemento',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Un arreglo guarda varios valores del mismo tipo y tiene una longitud fija. Sus índices empiezan en cero, así que el primer elemento está en el índice `0`.',
              instructions: 'Declara un arreglo `int[]` llamado `codes` con los valores 10, 20 y 30. Muestra el primer elemento.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}',
              expectedOutput: '10\n'
            }
          },
          {
            previousTitle: 'Recorrido de Índice',
            title: 'Actualizar un elemento por índice',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 15,
            content: {
              theory: 'Los elementos de un arreglo se pueden actualizar usando su índice entre corchetes.',
              instructions: 'Cambia a 99 el segundo elemento de `nodes` (índice 1) y muestra el valor actualizado.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        int[] nodes = {5, 10, 15};\n        // TODO: Cambia el valor del índice 1 a 99 e imprime\n    }\n}',
              expectedOutput: '99\n'
            }
          },
          {
            previousTitle: 'Coordenadas de Cuadrícula',
            title: 'Leer un valor de una matriz',
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: 'Un arreglo bidimensional contiene arreglos como elementos. Se accede a un valor indicando primero el índice de fila y luego el de columna.',
              instructions: 'Ejecuta el ejemplo y observa cómo `grid[1][0]` selecciona el valor de la segunda fila y primera columna.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        int[][] grid = {{1, 2}, {3, 4}};\n        System.out.println("Target: " + grid[1][0]);\n    }\n}',
              expectedOutput: 'Target: 3\n'
            }
          },
          {
            previousTitle: 'Procesamiento por Lotes',
            title: 'Recorrer un arreglo con for-each',
            type: LessonType.EXERCISE_FREE,
            xpReward: 20,
            content: {
              theory: 'El bucle `for` mejorado (for-each) itera a través de cada elemento en un array de manera sistemática sin manejo manual de índices.',
              instructions: 'Usa un bucle for-each para iterar a través del array `signals` e imprimir cada valor en una nueva línea.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        int[] signals = {100, 200, 300};\n        // TODO: Escribe un bucle for-each para imprimir cada señal\n    }\n}',
              expectedOutput: '100\n200\n300\n'
            }
          },
          {
            previousTitle: 'La Anomalía Más Alta',
            title: 'Encontrar el valor máximo de un arreglo',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'Puedes recorrer un arreglo y guardar el mayor valor encontrado hasta el momento. Comienza con el primer elemento como máximo inicial.',
              instructions: 'Busca el valor mayor de `data` e imprímelo en el formato `Max: 89`.',
              initialCode: 'public class Main {\n    public static void main(String[] args) {\n        int[] data = {12, 45, 7, 89, 23};\n        // TODO: Encuentra e imprime el valor máximo\n    }\n}',
              expectedOutput: 'Max: 89\n'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'java-object-blueprints',
          title: 'Clases y objetos',
          description: 'Define clases, crea instancias, inicializa atributos y organiza comportamientos en métodos.',
          orderIndex: 6,
        },
        lessons: [
          {
            previousTitle: 'Esquemas de Clases',
            title: 'Definir una clase y una referencia',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Una clase define el tipo de los objetos que se pueden crear a partir de ella. Una variable de ese tipo puede declararse sin crear todavía una instancia.',
              instructions: 'Declara `a1` como variable de tipo `Agent` e inicialízala con `null`, sin usar `new`. Comprueba su valor.',
              initialCode: 'class Agent {\n    String name;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        // Declara Agent a1 sin crear una instancia\n        System.out.println(a1 == null);\n    }\n}',
              expectedOutput: 'true\n'
            }
          },
          {
            previousTitle: 'Instanciación de Objetos',
            title: 'Crear una instancia con new',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 15,
            content: {
              theory: 'La palabra clave `new` asigna memoria en el heap, instanciando un objeto físico a partir del plano de una Clase. Esto devuelve una referencia de memoria.',
              instructions: 'Instancia un objeto `Agent` en `a1` usando `new Agent()`. Establece su campo `name` a "Smith" e imprímelo.',
              initialCode: 'class Agent {\n    String name;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Agent a1 = new Agent();\n        // TODO: Establecer name a "Smith" e imprimir a1.name\n    }\n}',
              expectedOutput: 'Smith\n'
            }
          },
          {
            previousTitle: 'Protocolos de Constructores',
            title: 'Inicializar un objeto con un constructor',
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: 'Los constructores son bloques especializados invocados durante la instanciación, utilizados principalmente para inicializar los campos de un objeto. No tienen tipo de retorno y coinciden con el nombre de la Clase.',
              instructions: 'Ejecuta para presenciar la inyección del constructor.',
              initialCode: 'class Module {\n    int id;\n    Module(int newId) {\n        id = newId;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Module m = new Module(77);\n        System.out.println("Module ID: " + m.id);\n    }\n}',
              expectedOutput: 'Module ID: 77\n'
            }
          },
          {
            previousTitle: 'Mutación de Estado',
            title: 'Mantener estado independiente en objetos',
            type: LessonType.EXERCISE_FREE,
            xpReward: 20,
            content: {
              theory: 'Múltiples objetos instanciados de la misma clase actúan como instancias independientes. Mudar el estado de uno no afecta a los demás.',
              instructions: 'Crea dos instancias de `Node`. Establece `id` a 1 para la primera, y 2 para la segunda. Imprime ambos `id` en líneas separadas.',
              initialCode: 'class Node {\n    int id;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        // TODO: Crea dos instancias de Node, establece id 1 y 2, e imprímelas\n    }\n}',
              expectedOutput: '1\n2\n'
            }
          },
          {
            previousTitle: 'Ensamblador de Drones',
            title: 'Definir una clase y crear una instancia',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'Una clase define campos que comparten sus instancias. Después de crear el objeto con `new`, puedes asignar y leer sus campos.',
              instructions: 'Crea `Dispositivo` con un campo `int` llamado `numero`. Asígnale 999 y muestra `Dispositivo: 999`.',
              initialCode: '// Escribe Dispositivo con un campo int numero\n\npublic class Main {\n    public static void main(String[] args) {\n        // Instancia Dispositivo, asigna 999 y muestra el mensaje\n    }\n}',
              expectedOutput: 'Dispositivo: 999\n'
            }
          },
          {
            previousTitle: 'Quiz de Matriz de Referencia',
            title: 'Crear y consultar una instancia',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 50,
            content: {
              theory: 'La palabra `new` crea una instancia de una clase. La variable almacena una referencia que permite acceder a sus campos y métodos.',
              instructions: 'Crea una instancia `Libro`, asigna el título `Java` y muestra ese campo.',
              initialCode: 'class Libro {\n    String titulo;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        // Crea un Libro, asigna titulo y muéstralo\n    }\n}',
              expectedOutput: 'Java'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'java-encrypted-modules',
          title: 'Métodos',
          description: 'Divide tareas en métodos reutilizables que reciben parámetros y devuelven resultados.',
          orderIndex: 7,
        },
        lessons: [
          {
            previousTitle: 'Definición de Subrutina',
            title: 'Definir y llamar un método void',
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: 'Un método agrupa instrucciones reutilizables. El tipo de retorno `void` indica que el método realiza una acción y no devuelve un valor.',
              instructions: 'Define `triggerAlert()` como método `static void` dentro de `Main`. Haz que muestre `Alert!` y llámalo desde `main()`.',
              initialCode: 'public class Main {\n    // TODO: Crea el método static void triggerAlert aquí\n\n    public static void main(String[] args) {\n        // TODO: Llama a triggerAlert()\n    }\n}',
              expectedOutput: 'Alert!\n'
            }
          },
          {
            previousTitle: 'Flujos de Retorno de Datos',
            title: 'Devolver un valor desde un método',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 15,
            content: {
              theory: 'Un método que devuelve un dato declara su tipo de retorno y usa `return` para entregar el resultado a quien lo llamó.',
              instructions: 'Completa el método `getSecretCode` para devolver el entero `42`. Imprime el resultado en `main`.',
              initialCode: 'public class Main {\n    static int getSecretCode() {\n        // TODO: Devolver 42\n    }\n\n    public static void main(String[] args) {\n        System.out.println(getSecretCode());\n    }\n}',
              expectedOutput: '42\n'
            }
          },
          {
            previousTitle: 'Inyección de Argumentos',
            title: 'Pasar argumentos a un método',
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: 'Los parámetros reciben valores en la llamada al método y se pueden usar dentro de su cuerpo.',
              instructions: 'Ejecuta el ejemplo y observa que `printDouble` recibe 10 y muestra su doble.',
              initialCode: 'public class Main {\n    static void printDouble(int value) {\n        System.out.println(value * 2);\n    }\n\n    public static void main(String[] args) {\n        printDouble(10);\n    }\n}',
              expectedOutput: '20\n'
            }
          },
          {
            previousTitle: 'Sobrecarga de Firmas',
            title: 'Sobrecargar un método',
            type: LessonType.EXERCISE_FREE,
            xpReward: 20,
            content: {
              theory: 'La sobrecarga de métodos permite que varios métodos compartan el mismo nombre dentro de una clase, siempre que sus listas de parámetros (firmas) difieran.',
              instructions: 'Sobrecarga el método `send`. Uno debe aceptar un `String` e imprimirlo. El otro debe aceptar un `int` e imprimirlo. Llama a ambos desde main: send("Data") y send(5).',
              initialCode: 'public class Main {\n    static void send(String msg) {\n        System.out.println(msg);\n    }\n    // TODO: Escribe el método send sobrecargado para int aquí\n\n    public static void main(String[] args) {\n        send("Data");\n        send(5);\n    }\n}',
              expectedOutput: 'Data\n5\n'
            }
          },
          {
            previousTitle: 'Entrega Final de la Carga',
            title: 'Crear un método que calcule y devuelva',
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: 'Un método puede recibir parámetros y devolver un resultado con `return`. Su tipo de retorno debe coincidir con el valor devuelto.',
              instructions: 'Implementa `multiplicar` para devolver el producto de dos enteros. La llamada de ejemplo debe mostrar `Resultado: 42`.',
              initialCode: 'static int multiplicar(int a, int b) {\n    // Devuelve el producto de a y b\n    return 0;\n}',
              expectedOutput: 'Resultado: 42\n',
              hiddenValidation: {
                prefixCode: 'public class Main {\n',
                sampleHarness: '\npublic static void main(String[] args) { System.out.println("Resultado: " + multiplicar(7, 6)); }\n}',
                hiddenHarness: '\npublic static void main(String[] args) { if (multiplicar(0, 9) != 0 || multiplicar(-3, 4) != -12 || multiplicar(12, 12) != 144) throw new AssertionError(); System.out.print("OK"); }\n}',
                hiddenExpectedOutput: 'OK'
              }
            }
          }
        ]
      }
    ]
  };
  return enrichNativeLanguageSeed(seed, 'java');
};
