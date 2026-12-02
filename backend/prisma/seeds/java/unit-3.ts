import type { SectionSeed } from '../types';

export const unit3: SectionSeed = {
  "concept": {
    "slug": "metodos-y-arreglos",
    "previousSlugs": [
      "java-synthetic-arrays",
      "java-encrypted-modules"
    ],
    "title": "Métodos, arreglos y recursividad",
    "description": "Contenidos de Métodos, arreglos y recursividad con teoría, ejemplos y práctica guiada.",
    "orderIndex": 3
  },
  "lessons": [
    {
      "title": "Métodos estáticos, firma, `return`, `void` y alcance de parámetros",
      "previousTitles": [
        "Definir y llamar un método void",
        "Definición de Subrutina",
        "Devolver un valor desde un método",
        "Flujos de Retorno de Datos",
        "Pasar argumentos a un método",
        "Inyección de Argumentos",
        "Crear un método que calcule y devuelva",
        "Entrega Final de la Carga"
      ],
      "type": "INTRO",
      "xpReward": 25,
      "content": {
        "context": "Dividir un programa en métodos `static` reutilizables con firmas claras, distinguir procedimientos `void` de funciones con `return`, y comprender el paso por valor y el alcance local de parámetros en Java. En motores de cálculo, validadores y utilidades de dominio, modularizar responsabilidades evita duplicar lógica y facilita pruebas aisladas.",
        "theory": "Un método en `Main` agrupa una tarea con nombre propio. Como `main` es `static`, los métodos auxiliares invocados directamente desde él también llevan `static` por ahora. La **firma** incluye el nombre del método y la lista ordenada de tipos de sus parámetros (ej. `calcularDescuento(double precio, int porcentaje)`), precedida por el tipo de retorno.\n\nExisten dos categorías claras:\n- **Métodos `void`**: ejecutan una acción (como imprimir un encabezado) y no entregan ningún valor al llamador. Pueden usar `return;` vacío únicamente para salir de forma anticipada (*early return*).\n- **Métodos con tipo de retorno (`int`, `double`, `boolean`, `String`, etc.)**: deben devolver un valor compatible en **todos** los caminos posibles de ejecución mediante `return expresion;`.\n\nJava utiliza estrictamente **paso por valor**. Al pasar una variable primitiva como `int x = 10;` a `duplicar(int n)`, el parámetro `n` recibe una **copia** del valor `10` en su propio marco de pila; modificar `n = n * 2` dentro del método **no** altera la variable `x` original en `main`. Para conservar el nuevo valor, el método debe devolverlo con `return` y quien llama debe asignarlo.",
        "comparison": "- **Calcular y devolver vs imprimir dentro**: un método que calcula un resultado (`static int sumar(int a, int b)`) debe devolverlo con `return` para poder reutilizarse en expresiones, pruebas o formatos distintos, en lugar de imprimirlo dentro.\n- **Error común**: omitir `return` en una rama `else` de un método no-`void` hace que `javac` rechace el programa por \"falta sentencia return\".\n- **Error común**: creer que reasignar un parámetro `int` dentro del método modifica la variable pasada desde `main`.",
        "instructions": "Define and call a void method that prints Start.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Void method\n  }\n}",
        "expectedOutput": "Start\n",
        "examples": [
          {
            "id": "java-u3-l1-ejemplo-1",
            "title": "Método void",
            "explanation": "Define y llama un método void que imprima Start.",
            "code": "public class Main {\n  static void announce() { System.out.println(\"Start\"); }\n  public static void main(String[] args) { announce(); }\n}",
            "expectedOutput": "Start\n"
          },
          {
            "id": "java-u3-l1-ejemplo-2",
            "title": "Devolver un valor",
            "explanation": "Escribe un método que duplique un entero e imprime el resultado para 9.",
            "code": "public class Main {\n  static int twice(int n) { return n * 2; }\n  public static void main(String[] args) { System.out.println(twice(9)); }\n}",
            "expectedOutput": "18\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u3-l1-ex1",
            "title": "Método void",
            "prompt": "Define y llama un método void que imprima Start.",
            "hint": "Un método void realiza una acción sin devolver un valor.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Void method\n  }\n}",
            "referenceSolution": "public class Main {\n  static void announce() { System.out.println(\"Start\"); }\n  public static void main(String[] args) { announce(); }\n}",
            "expectedOutput": "Start\n"
          },
          {
            "id": "java-u3-l1-ex2",
            "title": "Devolver un valor",
            "prompt": "Escribe un método que duplique un entero e imprime el resultado para 9.",
            "hint": "Devuelve el cálculo e imprime el resultado al llamar el método.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Return a value\n  }\n}",
            "referenceSolution": "public class Main {\n  static int twice(int n) { return n * 2; }\n  public static void main(String[] args) { System.out.println(twice(9)); }\n}",
            "expectedOutput": "18\n"
          },
          {
            "id": "java-u3-l1-ex3",
            "title": "Pasar dos argumentos",
            "prompt": "Escribe un método que devuelva el mayor de sus dos argumentos.",
            "hint": "Compara los parámetros dentro del método.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Pass two arguments\n  }\n}",
            "referenceSolution": "public class Main {\n  static int larger(int a, int b) { return a > b ? a : b; }\n  public static void main(String[] args) { System.out.println(larger(12, 8)); }\n}",
            "expectedOutput": "12\n"
          },
          {
            "id": "java-u3-l1-ex4",
            "title": "Sobrecargar un método",
            "prompt": "Sobrecarga show para int y String, luego llama ambas versiones.",
            "hint": "Los tipos de parámetros distinguen las firmas.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Overload a method\n  }\n}",
            "referenceSolution": "public class Main {\n  static void show(int n) { System.out.println(\"#\" + n); }\n  static void show(String s) { System.out.println(s); }\n  public static void main(String[] args) { show(5); show(\"done\"); }\n}",
            "expectedOutput": "#5\ndone\n"
          }
        ]
      }
    },
    {
      "title": "Sobrecarga de métodos (*overloading*) y `varargs`",
      "previousTitles": [
        "Sobrecargar un método",
        "Sobrecarga de Firmas"
      ],
      "type": "EXERCISE_GUIDED",
      "xpReward": 30,
      "content": {
        "context": "Diseñar APIs de métodos cómodas y expresivas aplicando sobrecarga (*overloading*) por lista de parámetros y parámetros de longitud variable (`varargs`, `tipo... nombre`). En registradores de eventos, utilidades matemáticas o constructores flexibles, estas técnicas ofrecen una misma operación semántica adaptada a distintos datos de entrada.",
        "theory": "La **sobrecarga de métodos** permite definir varios métodos con el **mismo nombre** dentro de una clase, siempre que sus **listas de parámetros** difieran en cantidad, en tipos o en el orden de tipos (por ejemplo `registrar(String msg)` y `registrar(String msg, int nivel)`). En tiempo de compilación, `javac` elige la versión exacta según los argumentos de cada llamada. **Importante**: cambiar únicamente el tipo de retorno (ej. `int calcular(int x)` y `double calcular(int x)`) **no** es sobrecarga válida y genera error de compilación.\n\nPor otro lado, cuando un método debe aceptar un número variable de argumentos del mismo tipo (0, 1, 3 o más), Java ofrece **`varargs`** con puntos suspensivos: `static int sumar(int... valores)`. Dentro del método, `valores` se comporta exactamente como un arreglo `int[]`, por lo que puedes consultar `valores.length` o recorrerlo con `for-each`.\n\nReglas clave de `varargs`:\n1. Un método puede tener **un solo** parámetro `varargs`.\n2. Debe ser siempre el **último** parámetro de la firma (ej. `static void etiquetar(String prefijo, int... ids)`).\n3. Si existe una sobrecarga exacta sin `varargs` (por ejemplo `sumar(int a, int b)`) y otra con `varargs` (`sumar(int... valores)`), Java prioriza la coincidencia exacta.",
        "comparison": "- **Sobrecarga vs `varargs`**: usa sobrecarga cuando los significados o tipos de parámetros cambian; usa `varargs` cuando aceptas de `0` a `N` elementos homogéneos.\n- **Error común**: intentar colocar otro parámetro después de `varargs` (`static void f(int... nums, String etiqueta)`), lo cual es ilegal en Java.\n- **Error común**: crear sobrecargas ambiguas entre `f(int a, double b)` y `f(double a, int b)` y llamar `f(1, 2)` (ninguna es más específica y `javac` falla por ambigüedad).",
        "instructions": "Define and call a void method that prints Start.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Void method\n  }\n}",
        "expectedOutput": "Start\n",
        "examples": [
          {
            "id": "java-u3-l2-ejemplo-1",
            "title": "Método void",
            "explanation": "Define y llama un método void que imprima Start.",
            "code": "public class Main {\n  static void announce() { System.out.println(\"Start\"); }\n  public static void main(String[] args) { announce(); }\n}",
            "expectedOutput": "Start\n"
          },
          {
            "id": "java-u3-l2-ejemplo-2",
            "title": "Devolver un valor",
            "explanation": "Escribe un método que duplique un entero e imprime el resultado para 9.",
            "code": "public class Main {\n  static int twice(int n) { return n * 2; }\n  public static void main(String[] args) { System.out.println(twice(9)); }\n}",
            "expectedOutput": "18\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u3-l2-ex1",
            "title": "Método void",
            "prompt": "Define y llama un método void que imprima Start.",
            "hint": "Un método void realiza una acción sin devolver un valor.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Void method\n  }\n}",
            "referenceSolution": "public class Main {\n  static void announce() { System.out.println(\"Start\"); }\n  public static void main(String[] args) { announce(); }\n}",
            "expectedOutput": "Start\n"
          },
          {
            "id": "java-u3-l2-ex2",
            "title": "Devolver un valor",
            "prompt": "Escribe un método que duplique un entero e imprime el resultado para 9.",
            "hint": "Devuelve el cálculo e imprime el resultado al llamar el método.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Return a value\n  }\n}",
            "referenceSolution": "public class Main {\n  static int twice(int n) { return n * 2; }\n  public static void main(String[] args) { System.out.println(twice(9)); }\n}",
            "expectedOutput": "18\n"
          },
          {
            "id": "java-u3-l2-ex3",
            "title": "Pasar dos argumentos",
            "prompt": "Escribe un método que devuelva el mayor de sus dos argumentos.",
            "hint": "Compara los parámetros dentro del método.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Pass two arguments\n  }\n}",
            "referenceSolution": "public class Main {\n  static int larger(int a, int b) { return a > b ? a : b; }\n  public static void main(String[] args) { System.out.println(larger(12, 8)); }\n}",
            "expectedOutput": "12\n"
          },
          {
            "id": "java-u3-l2-ex4",
            "title": "Sobrecargar un método",
            "prompt": "Sobrecarga show para int y String, luego llama ambas versiones.",
            "hint": "Los tipos de parámetros distinguen las firmas.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Overload a method\n  }\n}",
            "referenceSolution": "public class Main {\n  static void show(int n) { System.out.println(\"#\" + n); }\n  static void show(String s) { System.out.println(s); }\n  public static void main(String[] args) { show(5); show(\"done\"); }\n}",
            "expectedOutput": "#5\ndone\n"
          }
        ]
      }
    },
    {
      "title": "Arreglos 1D y matrices 2D",
      "previousTitles": [
        "Declarar un arreglo y leer un elemento",
        "Bancos de Memoria Lineales",
        "Actualizar un elemento por índice",
        "Recorrido de Índice",
        "Leer un valor de una matriz",
        "Coordenadas de Cuadrícula",
        "Recorrer un arreglo con for-each",
        "Procesamiento por Lotes",
        "Encontrar el valor máximo de un arreglo",
        "La Anomalía Más Alta"
      ],
      "type": "EXERCISE_GUIDED",
      "xpReward": 30,
      "content": {
        "context": "Declarar, inicializar, modificar y recorrer arreglos unidimensionales (`int[]`) y matrices bidimensionales (`int[][]`) —tanto rectangulares como irregulares (*jagged arrays*)—, aplicando algoritmos lineales básicos (búsqueda, máximo, suma por fila/columna, transpuesta) y formateo con `java.util.Arrays`. En tableros de juego, series de sensores por lote y tablas numéricas, los arreglos ofrecen acceso directo en tiempo constante por índice.",
        "theory": "Un **arreglo** en Java almacena una secuencia de tamaño **fijo** de elementos del mismo tipo en posiciones contiguas indexadas desde `0` hasta `arreglo.length - 1`. Puedes crearlo con tamaño inicial por defecto (`int[] notas = new int[4];`, inicializado con `0`) o con valores literales (`int[] notas = {12, 18, 15};`). Nota que `.length` en un arreglo es un **atributo** (sin paréntesis), a diferencia de `String.length()`.\n\nPara inspeccionar un arreglo en consola no debes imprimir la referencia directa (`System.out.println(notas)` imprime algo como `[I@4617c264`), sino usar `java.util.Arrays.toString(notas)` que produce `[12, 18, 15]`.\n\nUna **matriz 2D** (`int[][] tablero = {{1, 2, 3}, {4, 5, 6}};`) es un arreglo cuyos elementos son otros arreglos (filas). `tablero.length` indica el número de filas (`2`), `tablero[fila].length` el número de columnas de esa fila (`3`), y `tablero[1][2]` accede a la segunda fila, tercera columna (`6`). Para imprimir una matriz en una sola línea puedes usar `Arrays.deepToString(tablero)`.\n\nComo cada fila es un arreglo independiente, Java soporta de forma nativa **matrices irregulares (*jagged arrays*)**, donde cada fila tiene una longitud distinta (`int[][] lotes = {{2, 4}, {1, 3, 5, 7}, {9}};`, o creando filas separadas `lotes[0] = new int[2]; lotes[1] = new int[4];`). Por eso el bucle interno **siempre** debe usar `matriz[fila].length` en lugar de suponer un ancho fijo. En matrices rectangulares de `F × C`, también son frecuentes las **operaciones matriciales clásicas**, como sumar por columna (fijando `col` en el bucle externo y recorriendo `fila` en el interno) o construir la **matriz transpuesta** (`transpuesta[col][fila] = matriz[fila][col]` de tamaño `C × F`).\n\nLos algoritmos lineales sobre arreglos (buscar un elemento, calcular el máximo o sumar una fila) recorren el arreglo una sola vez iniciando acumuladores de manera segura (por ejemplo `int max = datos[0];` cuando el arreglo no está vacío, para funcionar también con números negativos).",
        "comparison": "- **`for` con índice vs `for-each`**: usa `for (int i = 0; i < a.length; i++)` cuando necesites modificar elementos (`a[i] = ...`) o conocer la posición `i`; usa `for (int v : a)` para lectura limpia.\n- **Matriz rectangular vs matriz irregular (*jagged*)**: en una matriz irregular, usar `matriz[0].length` dentro del bucle interno falla con `ArrayIndexOutOfBoundsException` si la fila `0` es más larga que la fila `i`, o ignora elementos si es más corta; usa siempre `matriz[fila].length`.\n- **Error común**: acceder a `datos[datos.length]` lanza `ArrayIndexOutOfBoundsException` porque el último índice válido es `datos.length - 1`.\n- **Error común**: inicializar `int max = 0;` antes de recorrer un arreglo con todos los valores negativos `{-10, -3, -8}` devuelve erróneamente `0`.",
        "instructions": "Crea una matriz 2D de dos filas y muestra la suma de la primera.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "12",
        "examples": [
          {
            "id": "java-u3-l3-ejemplo-1",
            "title": "Sumar una fila",
            "explanation": "Recorre matrix[0] con un for-each.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    int[][] matrix = {{2, 4, 6}, {1, 3, 5}};\n    int total = 0;\n    for (int value : matrix[0]) total += value;\n    System.out.println(total);\n  }\n}",
            "expectedOutput": "12"
          },
          {
            "id": "java-u3-l3-ejemplo-2",
            "title": "Recorrer filas irregulares",
            "explanation": "Anida un for-each sobre cada fila y sus valores.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    int[][] matrix = {{1, 2}, {3, 4, 5}};\n    int total = 0;\n    for (int[] row : matrix) for (int value : row) total += value;\n    System.out.println(total);\n  }\n}",
            "expectedOutput": "15"
          }
        ],
        "exercises": [
          {
            "title": "Sumar una fila",
            "prompt": "Crea una matriz 2D de dos filas y muestra la suma de la primera.",
            "hint": "Recorre matrix[0] con un for-each.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int[][] matrix = {{2, 4, 6}, {1, 3, 5}};\n    int total = 0;\n    for (int value : matrix[0]) total += value;\n    System.out.println(total);\n  }\n}",
            "expectedOutput": "12",
            "id": "java-u3-l3-ex1"
          },
          {
            "title": "Recorrer filas irregulares",
            "prompt": "Suma todos los valores de una matriz irregular sin asumir que cada fila tiene el mismo largo.",
            "hint": "Anida un for-each sobre cada fila y sus valores.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int[][] matrix = {{1, 2}, {3, 4, 5}};\n    int total = 0;\n    for (int[] row : matrix) for (int value : row) total += value;\n    System.out.println(total);\n  }\n}",
            "expectedOutput": "15",
            "id": "java-u3-l3-ex2"
          },
          {
            "title": "Transponer una matriz cuadrada",
            "prompt": "Transpone la matriz 2×2 {{1,2},{3,4}} e imprime cada fila de la transpuesta.",
            "hint": "Intercambia índices matrix[col][row].",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int[][] matrix = {{1, 2}, {3, 4}};\n    for (int row = 0; row < 2; row++) {\n      for (int col = 0; col < 2; col++) System.out.print(matrix[col][row] + (col == 1 ? \"\" : \" \"));\n      System.out.println();\n    }\n  }\n}",
            "expectedOutput": "1 3\n2 4",
            "id": "java-u3-l3-ex3"
          },
          {
            "title": "Totales por columna",
            "prompt": "Calcula los totales de cada columna de una matriz rectangular.",
            "hint": "Usa un ciclo por columna y otro por fila.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int[][] matrix = {{1, 2, 3}, {4, 5, 6}};\n    for (int col = 0; col < matrix[0].length; col++) {\n      int total = 0;\n      for (int row = 0; row < matrix.length; row++) total += matrix[row][col];\n      System.out.print(total + (col == 2 ? \"\" : \" \"));\n    }\n  }\n}",
            "expectedOutput": "5 7 9",
            "id": "java-u3-l3-ex4"
          }
        ]
      }
    },
    {
      "title": "Recursividad limpia",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 35,
      "content": {
        "context": "Diseñar métodos recursivos correctos definiendo un caso base claro y un paso recursivo que reduzca el problema hacia dicho caso, comprendiendo cómo se apilan y resuelven las llamadas en el *call stack*. En recorridos de árboles, descomposición matemática y búsqueda sobre secuencias ordenadas, pensar recursivamente aporta soluciones limpias y concisas.",
        "theory": "Un método es **recursivo** cuando se llama a sí mismo para resolver una versión más pequeña del mismo problema. Toda recursión sana exige exactamente dos piezas:\n1. **Caso base**: la condición más simple cuya respuesta se conoce directamente y **detiene** las llamadas sucesivas (ej. `if (n <= 1) return 1;` o `if (indice == arr.length) return 0;`).\n2. **Paso recursivo**: llama al mismo método acercando los argumentos al caso base (ej. `n - 1` o `indice + 1`), nunca con los mismos valores ni alejándose.\n\nEn memoria, cada llamada recursiva crea un nuevo **marco de pila (*stack frame*)** con sus propios parámetros y variables locales. Las llamadas se apilan hasta alcanzar el caso base y luego se **desenrollan** en orden inverso, devolviendo resultados parciales hacia la llamada anterior. Si falta el caso base o nunca se alcanza, la pila crece sin límite hasta lanzar `StackOverflowError`.\n\nAunque muchas recursiones lineales simples pueden escribirse también con un bucle `for` o `while`, practicar con suma acumulada, factorial o búsqueda recursiva sobre un arreglo permite dominar el trazado de pila antes de enfrentar estructuras jerárquicas.",
        "comparison": "- **Recursión vs bucle**: un bucle no consume marcos adicionales de pila (`O(1)` memoria), por lo que conviene para iteraciones muy largas; la recursión brilla cuando el problema se define de forma natural sobre subproblemas (factorial, potencias, búsqueda binaria, árboles).\n- **Error común**: olvidar `return` delante de la llamada recursiva (escribir `sumarHasta(n - 1);` en lugar de `return n + sumarHasta(n - 1);`).\n- **Error común**: escribir un caso base inalcanzable para entradas frontera (ej. `if (n == 0)` cuando alguien pasa `n = -1` o avanza de 2 en 2).",
        "instructions": "Define and call a void method that prints Start.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Void method\n  }\n}",
        "expectedOutput": "Start\n",
        "examples": [
          {
            "id": "java-u3-l4-ejemplo-1",
            "title": "Método void",
            "explanation": "Define y llama un método void que imprima Start.",
            "code": "public class Main {\n  static void announce() { System.out.println(\"Start\"); }\n  public static void main(String[] args) { announce(); }\n}",
            "expectedOutput": "Start\n"
          },
          {
            "id": "java-u3-l4-ejemplo-2",
            "title": "Devolver un valor",
            "explanation": "Escribe un método que duplique un entero e imprime el resultado para 9.",
            "code": "public class Main {\n  static int twice(int n) { return n * 2; }\n  public static void main(String[] args) { System.out.println(twice(9)); }\n}",
            "expectedOutput": "18\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u3-l4-ex1",
            "title": "Método void",
            "prompt": "Define y llama un método void que imprima Start.",
            "hint": "Un método void realiza una acción sin devolver un valor.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Void method\n  }\n}",
            "referenceSolution": "public class Main {\n  static void announce() { System.out.println(\"Start\"); }\n  public static void main(String[] args) { announce(); }\n}",
            "expectedOutput": "Start\n"
          },
          {
            "id": "java-u3-l4-ex2",
            "title": "Devolver un valor",
            "prompt": "Escribe un método que duplique un entero e imprime el resultado para 9.",
            "hint": "Devuelve el cálculo e imprime el resultado al llamar el método.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Return a value\n  }\n}",
            "referenceSolution": "public class Main {\n  static int twice(int n) { return n * 2; }\n  public static void main(String[] args) { System.out.println(twice(9)); }\n}",
            "expectedOutput": "18\n"
          },
          {
            "id": "java-u3-l4-ex3",
            "title": "Pasar dos argumentos",
            "prompt": "Escribe un método que devuelva el mayor de sus dos argumentos.",
            "hint": "Compara los parámetros dentro del método.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Pass two arguments\n  }\n}",
            "referenceSolution": "public class Main {\n  static int larger(int a, int b) { return a > b ? a : b; }\n  public static void main(String[] args) { System.out.println(larger(12, 8)); }\n}",
            "expectedOutput": "12\n"
          },
          {
            "id": "java-u3-l4-ex4",
            "title": "Sobrecargar un método",
            "prompt": "Sobrecarga show para int y String, luego llama ambas versiones.",
            "hint": "Los tipos de parámetros distinguen las firmas.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Overload a method\n  }\n}",
            "referenceSolution": "public class Main {\n  static void show(int n) { System.out.println(\"#\" + n); }\n  static void show(String s) { System.out.println(s); }\n  public static void main(String[] args) { show(5); show(\"done\"); }\n}",
            "expectedOutput": "#5\ndone\n"
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Examen Unidad 3",
    "description": "Evaluación teórica y práctica de la unidad 3. Aprobar desbloquea la siguiente unidad y otorga XP.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "java-u3-q1",
        "prompt": "Si `main` declara `int x = 10;` y llama a `static void modificar(int a) { a = 50; }`, ¿qué vale `x` al regresar a `main`?",
        "options": [
          "`50`, porque `a` apunta a la misma variable de `main`.",
          "`0`, porque se reinicia al salir del método.",
          "`10`, porque Java pasa los argumentos por valor y `a` es una copia local.",
          "Error de compilación por no usar `return`."
        ],
        "correctIndex": 2,
        "explanation": "Los parámetros primitivos reciben una copia del valor; cambiar la copia no afecta la variable original en el llamador."
      },
      {
        "id": "java-u3-q2",
        "prompt": "¿Cuál de estas declaraciones de métodos dentro de la misma clase es **inválida** en Java?",
        "options": [
          "`static void log(String a)` junto con `static void log(String a, int b)`",
          "`static int calc(int a)` junto con `static double calc(int a)`",
          "`static void unir(String prefijo, int... datos)`",
          "`static void mostrar(int x)` junto con `static void mostrar(double x)`"
        ],
        "correctIndex": 1,
        "explanation": "La sobrecarga se distingue únicamente por el nombre y los tipos/cantidad de parámetros; cambiar solo el tipo de retorno no compila."
      },
      {
        "id": "java-u3-q3",
        "prompt": "Dada `int[][] tabla = {{10, 20, 30}, {40, 50}};`, ¿qué valores producen `tabla.length` y `tabla[1].length` respectivamente?",
        "options": [
          "`2` y `2`",
          "`2` y `3`",
          "`3` y `2`",
          "`5` y `2`"
        ],
        "correctIndex": 0,
        "explanation": "`tabla` contiene `2` filas (`tabla.length == 2`), y la segunda fila `{40, 50}` tiene `2` elementos (`tabla[1].length == 2`)."
      },
      {
        "id": "java-u3-q4",
        "prompt": "¿Por qué conviene inicializar `int max = arr[0];` en vez de `int max = 0;` al buscar el mayor elemento de un arreglo no vacío?",
        "options": [
          "Porque `arr[0]` evita tener que usar un bucle `for`.",
          "Porque `0` solo funciona para arreglos de tipo `double`.",
          "Porque si todos los elementos son negativos, inicializar en `0` devolvería erróneamente `0` como máximo.",
          "Porque `arr[0]` convierte automáticamente el arreglo en ordenado."
        ],
        "correctIndex": 2,
        "explanation": "El candidato inicial debe provenir de los propios datos para soportar rangos negativos o desplazados."
      },
      {
        "id": "java-u3-q5",
        "prompt": "¿Qué ocurre si un método recursivo omite su caso base o no reduce los argumentos hacia él?",
        "options": [
          "El compilador lo transforma en un `for` finito automáticamente.",
          "El método devuelve `0` al décimo intento.",
          "Se apilan marcos de llamada hasta agotar la pila y lanzar `StackOverflowError`.",
          "Se ejecuta una única vez e ignora la autollamada."
        ],
        "correctIndex": 2,
        "explanation": "Cada llamada recursiva consume espacio en la pila de llamadas (*call stack*); sin condición de parada alcanzable, la memoria de pila se desborda."
      }
    ],
    "practicalTasks": [
      {
        "id": "java-u3-exam-practica-1",
        "title": "Pasar dos argumentos",
        "prompt": "Escribe un método que devuelva el mayor de sus dos argumentos.",
        "hint": "Compara los parámetros dentro del método.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Pass two arguments\n  }\n}",
        "expectedOutput": "12\n",
        "referenceSolution": "public class Main {\n  static int larger(int a, int b) { return a > b ? a : b; }\n  public static void main(String[] args) { System.out.println(larger(12, 8)); }\n}"
      },
      {
        "id": "java-u3-exam-practica-2",
        "title": "Sobrecargar un método",
        "prompt": "Sobrecarga show para int y String, luego llama ambas versiones.",
        "hint": "Los tipos de parámetros distinguen las firmas.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Overload a method\n  }\n}",
        "expectedOutput": "#5\ndone\n",
        "referenceSolution": "public class Main {\n  static void show(int n) { System.out.println(\"#\" + n); }\n  static void show(String s) { System.out.println(s); }\n  public static void main(String[] args) { show(5); show(\"done\"); }\n}"
      }
    ]
  }
};
