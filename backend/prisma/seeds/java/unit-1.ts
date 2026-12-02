import type { SectionSeed } from '../types';

export const unit1: SectionSeed = {
  "concept": {
    "slug": "primeros-pasos-java",
    "previousSlugs": [
      "java-cyber-core",
      "java-data-matrices"
    ],
    "title": "Primeros pasos en Java",
    "description": "Contenidos de Primeros pasos en Java con teoría, ejemplos y práctica guiada.",
    "orderIndex": 1
  },
  "lessons": [
    {
      "title": "Anatomía de `Main.java` y `System.out.println`",
      "previousTitles": [
        "Tu primer programa en Java",
        "Secuencia de Arranque",
        "Ubicar el punto de entrada",
        "Resumen de Sintaxis",
        "Diferencia entre print y println",
        "Eco de Terminal",
        "Mostrar varias líneas",
        "Transmisiones Multilínea",
        "Escribir comentarios",
        "Comentarios Sigilosos",
        "Identificar el punto de entrada de Java",
        "Quiz de Inicialización del Mainframe"
      ],
      "type": "INTRO",
      "xpReward": 15,
      "content": {
        "context": "Comprender la estructura mínima de un archivo `Main.java`, el papel del compilador `javac` frente a la Máquina Virtual de Java (JVM) y la diferencia entre `System.out.print` y `System.out.println`. En servicios CLI, herramientas de diagnóstico y pruebas rápidas de consola, todo programa arranca desde una firma exacta y documenta sus salidas mediante mensajes claros.",
        "theory": "En Java, todo código ejecutable vive dentro de una clase. Cuando compilas un archivo llamado `Main.java` con `javac Main.java`, el compilador verifica tipos y sintaxis para generar un archivo de *bytecode* (`Main.class`). Luego, el comando `java Main` inicia la JVM y busca exactamente la firma `public static void main(String[] args)` como punto de entrada.\n\nLa regla clave en archivos con clase pública es la coincidencia exacta de nombre: la clase `public class Main` debe llamarse igual que el archivo `Main.java` (respetando mayúsculas y minúsculas). Dentro del método `main`, cada instrucción ejecutada termina con punto y coma `;`, mientras que las llaves `{ ... }` delimitan el inicio y fin de la clase y de cada método.\n\nPara emitir texto hacia la salida estándar (`stdout`), Java ofrece `System.out.println(\"texto\")` (imprime el contenido y añade un salto de línea al final) y `System.out.print(\"texto\")` (imprime sin saltar de línea). Además, puedes documentar tu código con comentarios de una línea (`// explicación`) o comentarios multilínea (`/* bloque */`), que el compilador ignora por completo al generar el *bytecode*.",
        "comparison": "- **`print` vs `println`**: `print` deja el cursor al final de la misma línea, permitiendo construir una frase por partes; `println` cierra la línea actual para que la siguiente salida aparezca debajo.\n- **Error común**: escribir `Main` en minúscula (`main`) como nombre de clase o declarar otra clase como `public` dentro de `Main.java` produce un error de compilación en `javac`.\n- **Error común**: omitir el punto y coma `;` al final de una llamada o usar comillas simples `'Hola'` en lugar de comillas dobles `\"Hola\"` para texto.",
        "instructions": "Print each requested word on its own line.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Print command\n  }\n}",
        "expectedOutput": "Ready\nJava\n",
        "examples": [
          {
            "id": "java-u1-l1-ejemplo-1",
            "title": "Imprimir con println",
            "explanation": "Imprime cada palabra solicitada en una línea propia.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Ready\");\n    System.out.println(\"Java\");\n  }\n}",
            "expectedOutput": "Ready\nJava\n"
          },
          {
            "id": "java-u1-l1-ejemplo-2",
            "title": "Unir una línea de estado",
            "explanation": "Combina print y println para formar una línea con etiqueta y terminarla.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    System.out.print(\"Unit \");\n    System.out.print(1);\n    System.out.println(\" ready\");\n  }\n}",
            "expectedOutput": "Unit 1 ready\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u1-l1-ex1",
            "title": "Imprimir con println",
            "prompt": "Imprime cada palabra solicitada en una línea propia.",
            "hint": "Usa una llamada a println por cada palabra.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Print command\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Ready\");\n    System.out.println(\"Java\");\n  }\n}",
            "expectedOutput": "Ready\nJava\n"
          },
          {
            "id": "java-u1-l1-ex2",
            "title": "Unir una línea de estado",
            "prompt": "Combina print y println para formar una línea con etiqueta y terminarla.",
            "hint": "La primera llamada no debe añadir un salto de línea.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Join a status line\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    System.out.print(\"Unit \");\n    System.out.print(1);\n    System.out.println(\" ready\");\n  }\n}",
            "expectedOutput": "Unit 1 ready\n"
          },
          {
            "id": "java-u1-l1-ex3",
            "title": "Formatear un informe de tres líneas",
            "prompt": "Imprime las tres etiquetas en orden, cada una en una línea separada.",
            "hint": "Conserva explícitamente el orden de salida.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Format a three-line report\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Name: Ada\");\n    System.out.println(\"Level: 3\");\n    System.out.println(\"State: active\");\n  }\n}",
            "expectedOutput": "Name: Ada\nLevel: 3\nState: active\n"
          },
          {
            "id": "java-u1-l1-ex4",
            "title": "Mantener inactivo el comentario",
            "prompt": "Añade un comentario y un mensaje; solo debe aparecer el mensaje.",
            "hint": "Un comentario con // no se ejecuta.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Keep commentary inert\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    // The report starts here\n    System.out.println(\"Report complete\");\n  }\n}",
            "expectedOutput": "Report complete\n"
          }
        ]
      }
    },
    {
      "title": "Variables, tipos primitivos y casting",
      "previousTitles": [
        "Declarar y asignar variables",
        "Asignaciones de Memoria",
        "Diferenciar char y String",
        "Codificación de Caracteres",
        "Definir una constante con final",
        "Constantes Inmutables",
        "Imprimir un carácter y una cadena",
        "Quiz de Anomalías de Tipos de Datos"
      ],
      "type": "EXERCISE_GUIDED",
      "xpReward": 20,
      "content": {
        "context": "Declarar variables con tipado estático usando los tipos primitivos esenciales de Java (`int`, `long`, `double`, `boolean`, `char`), constantes con `final` y conversiones explícitas (*casting*). En cálculos financieros, métricas de rendimiento o sensores numéricos, elegir el tipo adecuado y controlar el *casting* evita pérdidas silenciosas de decimales o desbordamientos.",
        "theory": "Java es un lenguaje de **tipado estático**: toda variable declara su tipo antes de usarse y el compilador impide guardar un valor incompatible en ella. Los cinco tipos primitivos más frecuentes en el trabajo diario son:\n- `int`: enteros de 32 bits (ej. `-42`, `2025`). Es el tipo por defecto para literales enteros.\n- `long`: enteros de 64 bits para magnitudes grandes; sus literales llevan el sufijo `L` (ej. `3_000_000_000L`).\n- `double`: números decimales en coma flotante de 64 bits (ej. `3.14159`).\n- `boolean`: únicamente `true` o `false`.\n- `char`: un único carácter Unicode delimitado por comillas simples (`'A'`, `'9'`), a diferencia de `String`, que representa texto entre comillas dobles (`\"Ada\"`).\n\nCuando un valor no debe cambiar tras su inicialización, se antepone el modificador `final` (por convención en mayúsculas para constantes simbólicas, como `final double IGV = 0.18;`).\n\nAl operar entre tipos distintos, Java realiza **promoción automática (ensanchamiento)** de `int` a `long` o `double` porque no se pierde rango. En sentido inverso (**estrechamiento**), como convertir un `double` a `int`, debes escribir un **casting explícito** `(int) valor`, asumiendo que los decimales se truncan hacia cero (no se redondean). Además, dividir dos `int` (`7 / 2`) produce división entera (`3`), mientras que convertir al menos uno a `double` (`(double) 7 / 2`) produce `3.5`.",
        "comparison": "- **División entera vs división decimal**: `5 / 2` devuelve `2`, mientras que `(double) 5 / 2` o `5.0 / 2` devuelve `2.5`.\n- **`char` vs `String`**: `'A'` es un carácter primitivo (`char`); `\"A\"` es un objeto `String`. Asignar `\"A\"` a un `char` falla al compilar.\n- **Error común**: olvidar la `L` al asignar un entero mayor que `2_147_483_647` a un `long`, o esperar que `(int) 3.9` redondee a `4` cuando en realidad trunca a `3`.",
        "instructions": "Store the two values in int variables and print their sum.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Integer calculation\n  }\n}",
        "expectedOutput": "Area: 40\n",
        "examples": [
          {
            "id": "java-u1-l2-ejemplo-1",
            "title": "Cálculo con enteros",
            "explanation": "Guarda los dos valores en variables int e imprime su suma.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    int width = 8;\n    int height = 5;\n    System.out.println(\"Area: \" + (width * height));\n  }\n}",
            "expectedOutput": "Area: 40\n"
          },
          {
            "id": "java-u1-l2-ejemplo-2",
            "title": "Carácter y texto",
            "explanation": "Declara un código char y un nombre String; imprímelos en líneas separadas.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    char code = 'Q';\n    String owner = \"Mina\";\n    System.out.println(code);\n    System.out.println(owner);\n  }\n}",
            "expectedOutput": "Q\nMina\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u1-l2-ex1",
            "title": "Cálculo con enteros",
            "prompt": "Guarda los dos valores en variables int e imprime su suma.",
            "hint": "Usa + antes de concatenar la etiqueta.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Integer calculation\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int width = 8;\n    int height = 5;\n    System.out.println(\"Area: \" + (width * height));\n  }\n}",
            "expectedOutput": "Area: 40\n"
          },
          {
            "id": "java-u1-l2-ex2",
            "title": "Carácter y texto",
            "prompt": "Declara un código char y un nombre String; imprímelos en líneas separadas.",
            "hint": "Usa comillas simples para char y dobles para String.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Character and text\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    char code = 'Q';\n    String owner = \"Mina\";\n    System.out.println(code);\n    System.out.println(owner);\n  }\n}",
            "expectedOutput": "Q\nMina\n"
          },
          {
            "id": "java-u1-l2-ex3",
            "title": "Tasa inmutable",
            "prompt": "Declara una tasa double final y calcula el total de cuatro unidades.",
            "hint": "Una variable final recibe una asignación.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Immutable rate\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    final double rate = 2.5;\n    int units = 4;\n    System.out.println(\"Total: \" + (rate * units));\n  }\n}",
            "expectedOutput": "Total: 10.0\n"
          },
          {
            "id": "java-u1-l2-ex4",
            "title": "Cociente y resto",
            "prompt": "Usa división entera y resto para dividir 17 elementos en grupos de 5.",
            "hint": "Aquí son útiles los operadores / y %.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Remainder and quotient\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int items = 17;\n    int groupSize = 5;\n    System.out.println(\"Groups: \" + (items / groupSize));\n    System.out.println(\"Left: \" + (items % groupSize));\n  }\n}",
            "expectedOutput": "Groups: 3\nLeft: 2\n"
          }
        ]
      }
    },
    {
      "title": "Operadores y expresiones",
      "previousTitles": [
        "Combinar texto y operaciones",
        "Manipulación de Señales",
        "Calcular una diferencia",
        "Cálculo de Recursos"
      ],
      "type": "EXERCISE_GUIDED",
      "xpReward": 20,
      "content": {
        "context": "Evaluar expresiones combinando operadores aritméticos (`+`, `-`, `*`, `/`, `%`), asignación compuesta (`+=`, `-=`), relacionales (`==`, `!=`, `<`, `<=`, `>`, `>=`) y lógicos (`&&`, `||`, `!`) comprendiendo su precedencia y evaluación en cortocircuito. En reglas de negocio, validación de permisos y paginación de datos, una precedencia mal entendida o un operador incorrecto genera fallos silenciosos.",
        "theory": "Java agrupa sus operadores principales en tres familias:\n1. **Aritméticos y de asignación**: `+` (suma o concatenación si alguno es `String`), `-` (resta), `*` (multiplicación), `/` (división), `%` (módulo o resto entero) y atajos como `total += 5` o `contador++`.\n2. **Relacionales**: `==`, `!=`, `<`, `<=`, `>`, `>=`. Comparan primitivos y producen siempre un `boolean` (`true` o `false`).\n3. **Lógicos**: `&&` (AND: verdadero solo si ambos lados son verdaderos), `||` (OR: verdadero si al menos uno es verdadero) y `!` (NOT: invierte un booleano).\n\nLa **precedencia** define qué se evalúa primero cuando no hay paréntesis: `!` y los signos unarios van primero; luego `*`, `/`, `%`; después `+` y `-`; luego los relacionales (`<`, `>`, `<=`, `>=`, `==`, `!=`); después `&&`; y por último `||`. En particular, al concatenar texto con `+`, la expresión `\"Suma: \" + 10 + 20` evalúa de izquierda a derecha y produce `\"Suma: 1020\"`, mientras que `\"Suma: \" + (10 + 20)` evalúa primero el paréntesis y produce `\"Suma: 30\"`.\n\nAdemás, `&&` y `||` aplican **cortocircuito**: si el lado izquierdo ya determina el resultado (`false && ...` o `true || ...`), Java no evalúa el lado derecho. Esto permite escribir guardas seguras como `divisor != 0 && (100 / divisor > 2)` sin provocar división por cero.",
        "comparison": "- **`&&` vs `||`**: `&&` exige que todas las reglas se cumplan simultáneamente; `||` basta con una regla verdadera. Al combinarlos, usa paréntesis explícitos aunque conozcas que `&&` tiene mayor precedencia que `||`.\n- **Error común**: escribir `=` (asignación) en lugar de `==` (comparación), o encadenar comparaciones estilo matemático `1 <= x <= 10` (inválido en Java; debe escribirse `x >= 1 && x <= 10`).\n- **Error común**: concatenar sin paréntesis en `println(\"Total: \" + a + b)` esperando una suma numérica.",
        "instructions": "Store the two values in int variables and print their sum.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Integer calculation\n  }\n}",
        "expectedOutput": "Area: 40\n",
        "examples": [
          {
            "id": "java-u1-l3-ejemplo-1",
            "title": "Cálculo con enteros",
            "explanation": "Guarda los dos valores en variables int e imprime su suma.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    int width = 8;\n    int height = 5;\n    System.out.println(\"Area: \" + (width * height));\n  }\n}",
            "expectedOutput": "Area: 40\n"
          },
          {
            "id": "java-u1-l3-ejemplo-2",
            "title": "Carácter y texto",
            "explanation": "Declara un código char y un nombre String; imprímelos en líneas separadas.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    char code = 'Q';\n    String owner = \"Mina\";\n    System.out.println(code);\n    System.out.println(owner);\n  }\n}",
            "expectedOutput": "Q\nMina\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u1-l3-ex1",
            "title": "Cálculo con enteros",
            "prompt": "Guarda los dos valores en variables int e imprime su suma.",
            "hint": "Usa + antes de concatenar la etiqueta.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Integer calculation\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int width = 8;\n    int height = 5;\n    System.out.println(\"Area: \" + (width * height));\n  }\n}",
            "expectedOutput": "Area: 40\n"
          },
          {
            "id": "java-u1-l3-ex2",
            "title": "Carácter y texto",
            "prompt": "Declara un código char y un nombre String; imprímelos en líneas separadas.",
            "hint": "Usa comillas simples para char y dobles para String.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Character and text\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    char code = 'Q';\n    String owner = \"Mina\";\n    System.out.println(code);\n    System.out.println(owner);\n  }\n}",
            "expectedOutput": "Q\nMina\n"
          },
          {
            "id": "java-u1-l3-ex3",
            "title": "Tasa inmutable",
            "prompt": "Declara una tasa double final y calcula el total de cuatro unidades.",
            "hint": "Una variable final recibe una asignación.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Immutable rate\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    final double rate = 2.5;\n    int units = 4;\n    System.out.println(\"Total: \" + (rate * units));\n  }\n}",
            "expectedOutput": "Total: 10.0\n"
          },
          {
            "id": "java-u1-l3-ex4",
            "title": "Cociente y resto",
            "prompt": "Usa división entera y resto para dividir 17 elementos en grupos de 5.",
            "hint": "Aquí son útiles los operadores / y %.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Remainder and quotient\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int items = 17;\n    int groupSize = 5;\n    System.out.println(\"Groups: \" + (items / groupSize));\n    System.out.println(\"Left: \" + (items % groupSize));\n  }\n}",
            "expectedOutput": "Groups: 3\nLeft: 2\n"
          }
        ]
      }
    },
    {
      "title": "`String` y `StringBuilder`",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 25,
      "content": {
        "context": "Manipular cadenas de texto comprendiendo por qué `String` es inmutable en Java, por qué el contenido de texto se compara con `.equals()` en vez de `==`, y cuándo conviene usar `StringBuilder` para ensamblar texto de forma eficiente. En formateo de reportes, limpieza de entradas de usuario o generación de consultas y logs, estos detalles evitan bugs sutiles y cuellos de botella de memoria.",
        "theory": "En Java, `String` no es un primitivo sino una **clase inmutable**: una vez creado un objeto `String`, su secuencia de caracteres nunca cambia. Cuando llamas a `.trim()`, `.toUpperCase()` o `.replace(\"a\", \"b\")`, Java devuelve un **nuevo** `String` sin modificar el original; por eso debes guardar el resultado en una variable si deseas conservarlo.\n\nEntre los métodos más útiles de `String` están:\n- `.length()`: cantidad de caracteres (`\"Java\".length()` es `4`).\n- `.substring(inicio, fin)`: extrae desde `inicio` (inclusivo) hasta `fin` (exclusivo).\n- `.contains(\"sub\")`: indica si contiene la subcadena.\n- `.formatted(arg1, arg2)` (Java 15+): inserta valores en marcadores como `%s` o `%d` de forma legible.\n- `.equals(otro)` / `.equalsIgnoreCase(otro)`: compara el **contenido** carácter a carácter.\n\nEl operador `==` sobre objetos `String` compara si dos variables apuntan a la **misma dirección de memoria**, no si contienen las mismas letras. Por ello, dos cadenas iguales creadas dinámicamente (`new String(\"ok\")` o construidas con `StringBuilder`) devuelven `false` con `==` pero `true` con `.equals()`.\n\nCuando necesitas unir muchas piezas de texto (por ejemplo, dentro de un bucle o paso a paso), concatenar con `+` crea un objeto `String` nuevo cada vez. `StringBuilder` ofrece un búfer mutable con `.append(...)` y `.toString()` al final para producir un único `String` limpio.",
        "comparison": "- **`.equals()` vs `==`**: usa siempre `.equals()` para comparar contenido de `String`; reserva `==` para primitivos o verificar si una referencia es `null`.\n- **Inmutabilidad olvidada**: escribir `texto.trim();` sin reasignar (`texto = texto.trim();`) descarta el resultado.\n- **Error común**: olvidar que en `.substring(inicio, fin)` el índice `fin` es exclusivo (`\"Java\".substring(0, 2)` devuelve `\"Ja\"`).",
        "instructions": "Store the two values in int variables and print their sum.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Integer calculation\n  }\n}",
        "expectedOutput": "Area: 40\n",
        "examples": [
          {
            "id": "java-u1-l4-ejemplo-1",
            "title": "Cálculo con enteros",
            "explanation": "Guarda los dos valores en variables int e imprime su suma.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    int width = 8;\n    int height = 5;\n    System.out.println(\"Area: \" + (width * height));\n  }\n}",
            "expectedOutput": "Area: 40\n"
          },
          {
            "id": "java-u1-l4-ejemplo-2",
            "title": "Carácter y texto",
            "explanation": "Declara un código char y un nombre String; imprímelos en líneas separadas.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    char code = 'Q';\n    String owner = \"Mina\";\n    System.out.println(code);\n    System.out.println(owner);\n  }\n}",
            "expectedOutput": "Q\nMina\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u1-l4-ex1",
            "title": "Cálculo con enteros",
            "prompt": "Guarda los dos valores en variables int e imprime su suma.",
            "hint": "Usa + antes de concatenar la etiqueta.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Integer calculation\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int width = 8;\n    int height = 5;\n    System.out.println(\"Area: \" + (width * height));\n  }\n}",
            "expectedOutput": "Area: 40\n"
          },
          {
            "id": "java-u1-l4-ex2",
            "title": "Carácter y texto",
            "prompt": "Declara un código char y un nombre String; imprímelos en líneas separadas.",
            "hint": "Usa comillas simples para char y dobles para String.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Character and text\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    char code = 'Q';\n    String owner = \"Mina\";\n    System.out.println(code);\n    System.out.println(owner);\n  }\n}",
            "expectedOutput": "Q\nMina\n"
          },
          {
            "id": "java-u1-l4-ex3",
            "title": "Tasa inmutable",
            "prompt": "Declara una tasa double final y calcula el total de cuatro unidades.",
            "hint": "Una variable final recibe una asignación.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Immutable rate\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    final double rate = 2.5;\n    int units = 4;\n    System.out.println(\"Total: \" + (rate * units));\n  }\n}",
            "expectedOutput": "Total: 10.0\n"
          },
          {
            "id": "java-u1-l4-ex4",
            "title": "Cociente y resto",
            "prompt": "Usa división entera y resto para dividir 17 elementos en grupos de 5.",
            "hint": "Aquí son útiles los operadores / y %.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Remainder and quotient\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int items = 17;\n    int groupSize = 5;\n    System.out.println(\"Groups: \" + (items / groupSize));\n    System.out.println(\"Left: \" + (items % groupSize));\n  }\n}",
            "expectedOutput": "Groups: 3\nLeft: 2\n"
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Examen Unidad 1",
    "description": "Evaluación teórica y práctica de la unidad 1. Aprobar desbloquea la siguiente unidad y otorga XP.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "java-u1-q1",
        "prompt": "Al compilar y ejecutar `Main.java` desde consola, ¿qué exige la JVM para iniciar el programa correctamente?",
        "options": [
          "Una función suelta llamada `start()` fuera de cualquier clase.",
          "La clase `public class Main` coincidiendo con `Main.java` y el método `public static void main(String[] args)`.",
          "Al menos dos clases `public` dentro del mismo archivo `Main.java`.",
          "Un bloque `System.out.println` escrito antes de declarar la clase."
        ],
        "correctIndex": 1,
        "explanation": "El compilador `javac` exige que la clase pública coincida con el nombre del archivo (`Main.java`) y la JVM arranca buscando la firma exacta `public static void main(String[] args)`."
      },
      {
        "id": "java-u1-q2",
        "prompt": "¿Cuál de las siguientes declaraciones compila sin error en Java?",
        "options": [
          "`char codigo = \"K\";`",
          "`final int TOPE = 10; TOPE = 12;`",
          "`long poblacion = 8_000_000_000L;`",
          "`boolean activo = 1;`"
        ],
        "correctIndex": 2,
        "explanation": "Los literales `long` que superan el rango de `int` requieren sufijo `L`. En cambio, `char` usa comillas simples, `final` impide reasignar y `boolean` solo admite `true` o `false`."
      },
      {
        "id": "java-u1-q3",
        "prompt": "¿Qué imprime este fragmento de código?",
        "options": [
          "`4.0 | 4.5`",
          "`4.5 | 4.5`",
          "`4 | 4`",
          "`4.0 | 4.0`"
        ],
        "correctIndex": 0,
        "explanation": "En `r1`, `a / b` divide dos `int` (`4`) antes de promocionarse a `4.0`. En `r2`, `(double) a` convierte `9` a `9.0` antes de dividir, resultando `4.5`.",
        "codeSnippet": "int a = 9;\nint b = 2;\ndouble r1 = a / b;\ndouble r2 = (double) a / b;\nSystem.out.println(r1 + \" | \" + r2);"
      },
      {
        "id": "java-u1-q4",
        "prompt": "¿Por qué es más seguro escribir `divisor != 0 && (100 / divisor > 3)` en lugar de invertir el orden de ambos lados?",
        "options": [
          "Porque `&&` convierte automáticamente `0` en `1`.",
          "Porque `&&` evalúa de derecha a izquierda siempre.",
          "Porque con `divisor == 0`, el operador `&&` hace cortocircuito en el lado izquierdo y evita dividir por cero.",
          "Porque los paréntesis eliminan las excepciones aritméticas aunque se evalúe `100 / 0`."
        ],
        "correctIndex": 2,
        "explanation": "Al ser falso `divisor != 0`, `&&` detiene la evaluación y nunca ejecuta `100 / divisor`."
      },
      {
        "id": "java-u1-q5",
        "prompt": "¿Cuál es la forma correcta de verificar si el contenido de dos objetos `String` llamados `claveA` y `claveB` es idéntico, y por qué?",
        "options": [
          "`claveA == claveB`, porque compara siempre carácter a carácter.",
          "`claveA = claveB`, porque iguala sus referencias.",
          "`claveA.trim()`, porque modifica ambos objetos en memoria.",
          "`claveA.equals(claveB)`, porque compara la secuencia de caracteres y no las direcciones de memoria."
        ],
        "correctIndex": 3,
        "explanation": "`==` compara referencias de objeto, mientras que `.equals()` evalúa el contenido textual de ambos `String`."
      }
    ],
    "practicalTasks": [
      {
        "id": "java-u1-exam-practica-1",
        "title": "Formatear un informe de tres líneas",
        "prompt": "Imprime las tres etiquetas en orden, cada una en una línea separada.",
        "hint": "Conserva explícitamente el orden de salida.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Format a three-line report\n  }\n}",
        "expectedOutput": "Name: Ada\nLevel: 3\nState: active\n",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Name: Ada\");\n    System.out.println(\"Level: 3\");\n    System.out.println(\"State: active\");\n  }\n}"
      },
      {
        "id": "java-u1-exam-practica-2",
        "title": "Cociente y resto",
        "prompt": "Usa división entera y resto para dividir 17 elementos en grupos de 5.",
        "hint": "Aquí son útiles los operadores / y %.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Remainder and quotient\n  }\n}",
        "expectedOutput": "Groups: 3\nLeft: 2\n",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int items = 17;\n    int groupSize = 5;\n    System.out.println(\"Groups: \" + (items / groupSize));\n    System.out.println(\"Left: \" + (items % groupSize));\n  }\n}"
      }
    ]
  }
};
