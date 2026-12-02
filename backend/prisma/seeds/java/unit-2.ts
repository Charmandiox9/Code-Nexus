import type { SectionSeed } from '../types';

export const unit2: SectionSeed = {
  "concept": {
    "slug": "control-de-flujo-java",
    "previousSlugs": [
      "java-logic-gates",
      "java-recursive-constructs"
    ],
    "title": "Control de flujo moderno",
    "description": "Contenidos de Control de flujo moderno con teoría, ejemplos y práctica guiada.",
    "orderIndex": 2
  },
  "lessons": [
    {
      "title": "Condicionales `if`, `else if`, `else` y ternario `? :`",
      "previousTitles": [
        "Elegir una rama con if y else",
        "Enrutamiento Condicional",
        "Combinar condiciones en una decisión",
        "Anidamiento Profundo",
        "Elegir un valor con el operador ternario",
        "Anulaciones Ternarias",
        "Combinar operadores booleanos",
        "Matrices Lógicas Booleanas",
        "Combinar condiciones booleanas",
        "Derivación del Cortafuegos"
      ],
      "type": "INTRO",
      "xpReward": 25,
      "content": {
        "context": "Dirigir la ejecución mediante ramas excluyentes `if / else if / else`, validar condiciones compuestas y seleccionar valores puntuales con el operador ternario `? :`. En motores de tarifas, validación de credenciales y clasificación de alertas, ordenar bien los umbrales evita que una rama general capture casos más específicos.",
        "theory": "La estructura `if (condicion) { ... }` ejecuta su bloque únicamente cuando `condicion` se evalúa como `true` (en Java debe ser estrictamente de tipo `boolean`, nunca un entero como `1` o `0`). Cuando existen múltiples rangos excluyentes, encadenamos `else if (...)` y cerramos con un `else` final para el caso por defecto. Java evalúa las ramas de arriba abajo y ejecuta **solo la primera** cuya condición resulte verdadera; por eso conviene ordenar los límites numéricos de forma creciente o decreciente consistente.\n\nPara elecciones simples de dos valores que se asignan a una variable o se pasan a un método, el operador ternario `condicion ? valorSiTrue : valorSiFalse` ofrece una alternativa concisa y expresiva: ambos valores deben ser compatibles con el tipo esperado (por ejemplo, dos `String` o dos `int`). Cuando la lógica tiene más de dos caminos o realiza varias instrucciones por rama, `if / else if / else` resulta mucho más legible que anidar ternarios.\n\nTambién puedes anidar un `if` dentro de otro o combinar condiciones con `&&`, `||` y paréntesis. Recuerda siempre proteger el orden de las comprobaciones cuando trabajas con referencias que pueden ser `null`: `texto != null && texto.length() > 3`.",
        "comparison": "- **`if / else if` vs varios `if` seguidos**: varios `if` independientes pueden ejecutarse todos si varias condiciones son ciertas; `else if` garantiza exclusión mutua.\n- **Ternario vs `if / else`**: usa `? :` para elegir un valor simple en una sola línea; evita ternarios anidados (`a ? b : c ? d : e`) que dificultan la lectura.\n- **Error común**: escribir `if (nota >= 50) ... else if (nota >= 90) ...`: un `95` entraría primero en `>= 50` y nunca alcanzaría la rama `>= 90`.",
        "instructions": "Print Allowed when score is at least 60; otherwise print Retry.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Two-way decision\n  }\n}",
        "expectedOutput": "Allowed\n",
        "examples": [
          {
            "id": "java-u2-l1-ejemplo-1",
            "title": "Decisión de dos alternativas",
            "explanation": "Imprime Allowed si el puntaje es al menos 60; en caso contrario, imprime Retry.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    int score = 72;\n    if (score >= 60) { System.out.println(\"Allowed\"); } else { System.out.println(\"Retry\"); }\n  }\n}",
            "expectedOutput": "Allowed\n"
          },
          {
            "id": "java-u2-l1-ejemplo-2",
            "title": "Combinar requisitos",
            "explanation": "Permite el acceso solo cuando active sea true y level sea al menos 4.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    boolean active = true;\n    int level = 4;\n    if (active && level >= 4) System.out.println(\"Entry\"); else System.out.println(\"Blocked\");\n  }\n}",
            "expectedOutput": "Entry\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u2-l1-ex1",
            "title": "Decisión de dos alternativas",
            "prompt": "Imprime Allowed si el puntaje es al menos 60; en caso contrario, imprime Retry.",
            "hint": "Prueba ambas ramas cambiando el puntaje.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Two-way decision\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int score = 72;\n    if (score >= 60) { System.out.println(\"Allowed\"); } else { System.out.println(\"Retry\"); }\n  }\n}",
            "expectedOutput": "Allowed\n"
          },
          {
            "id": "java-u2-l1-ex2",
            "title": "Combinar requisitos",
            "prompt": "Permite el acceso solo cuando active sea true y level sea al menos 4.",
            "hint": "Ambas condiciones deben cumplirse, así que usa &&.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Combined requirements\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    boolean active = true;\n    int level = 4;\n    if (active && level >= 4) System.out.println(\"Entry\"); else System.out.println(\"Blocked\");\n  }\n}",
            "expectedOutput": "Entry\n"
          },
          {
            "id": "java-u2-l1-ex3",
            "title": "Selección con switch",
            "prompt": "Asigna Archive a la opción 3 y Unknown a los demás valores.",
            "hint": "Usa una rama default.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Switch selection\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int option = 3;\n    switch (option) { case 3 -> System.out.println(\"Archive\"); default -> System.out.println(\"Unknown\"); }\n  }\n}",
            "expectedOutput": "Archive\n"
          },
          {
            "id": "java-u2-l1-ex4",
            "title": "Clasificación de un límite",
            "prompt": "Usa un ternario para clasificar la temperatura como Cold si es menor que 18 y Warm en los demás casos.",
            "hint": "El valor límite 18 pertenece a Warm.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Boundary classification\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int temperature = 18;\n    String label = temperature < 18 ? \"Cold\" : \"Warm\";\n    System.out.println(label);\n  }\n}",
            "expectedOutput": "Warm\n"
          }
        ]
      }
    },
    {
      "title": "`switch` moderno con flechas (`->`) y expresiones `yield`",
      "previousTitles": [
        "Seleccionar una opción con switch",
        "Protocolos Switch"
      ],
      "type": "EXERCISE_GUIDED",
      "xpReward": 25,
      "content": {
        "context": "Seleccionar caminos múltiples de forma segura y declarativa usando el `switch` moderno de Java (flechas `->`, múltiples etiquetas por `case`, asignación como expresión y palabra clave `yield` en bloques). En enrutadores de comandos, máquinas de estados y cálculo de tarifas por categoría, esta sintaxis elimina el peligro clásico de olvidar `break`.",
        "theory": "El `switch` tradicional con dos puntos (`case 1:`) sufría de **caída automática (*fall-through*)**: si olvidabas escribir `break;`, la ejecución continuaba invadiendo los casos siguientes. Desde Java 14+, el **`switch` con flechas (`->`)** resuelve el problema de raíz: solo ejecuta la rama que coincide y **nunca cae** al caso siguiente, sin necesidad de `break`.\n\nAdemás, ofrece tres ventajas clave:\n1. **Múltiples etiquetas separadas por coma**: `case \"SAB\", \"DOM\" -> \"Fin de semana\";` evita duplicar código.\n2. **`switch` como expresión**: puedes asignar directamente su resultado a una variable (`String nombre = switch (codigo) { ... };`), terminando la expresión completa con punto y coma `;`. Cuando `switch` se usa como expresión sobre `int` o `String`, Java exige cubrir todos los valores posibles mediante una rama `default`.\n3. **Bloques multilínea con `yield`**: si una rama con `->` necesita varias sentencias (cálculos intermedios o mensajes) antes de devolver el resultado de la expresión `switch`, abre llaves `{ ... }` y entrega el valor final con `yield resultado;`.",
        "comparison": "- **`->` vs `:`**: el `switch` con `->` prohíbe `fall-through` y no mezcla sintaxis `case X:` en el mismo bloque; el `switch` como expresión debe ser exhaustivo (`default`).\n- **`yield` vs `return`**: `yield` devuelve un valor únicamente desde el bloque del `switch` hacia la variable asignada; `return` saldría de todo el método `main`.\n- **Error común**: olvidar el punto y coma `;` después de la llave de cierre `}` cuando `switch` se asigna a una variable.",
        "instructions": "Print Allowed when score is at least 60; otherwise print Retry.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Two-way decision\n  }\n}",
        "expectedOutput": "Allowed\n",
        "examples": [
          {
            "id": "java-u2-l2-ejemplo-1",
            "title": "Decisión de dos alternativas",
            "explanation": "Imprime Allowed si el puntaje es al menos 60; en caso contrario, imprime Retry.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    int score = 72;\n    if (score >= 60) { System.out.println(\"Allowed\"); } else { System.out.println(\"Retry\"); }\n  }\n}",
            "expectedOutput": "Allowed\n"
          },
          {
            "id": "java-u2-l2-ejemplo-2",
            "title": "Combinar requisitos",
            "explanation": "Permite el acceso solo cuando active sea true y level sea al menos 4.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    boolean active = true;\n    int level = 4;\n    if (active && level >= 4) System.out.println(\"Entry\"); else System.out.println(\"Blocked\");\n  }\n}",
            "expectedOutput": "Entry\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u2-l2-ex1",
            "title": "Decisión de dos alternativas",
            "prompt": "Imprime Allowed si el puntaje es al menos 60; en caso contrario, imprime Retry.",
            "hint": "Prueba ambas ramas cambiando el puntaje.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Two-way decision\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int score = 72;\n    if (score >= 60) { System.out.println(\"Allowed\"); } else { System.out.println(\"Retry\"); }\n  }\n}",
            "expectedOutput": "Allowed\n"
          },
          {
            "id": "java-u2-l2-ex2",
            "title": "Combinar requisitos",
            "prompt": "Permite el acceso solo cuando active sea true y level sea al menos 4.",
            "hint": "Ambas condiciones deben cumplirse, así que usa &&.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Combined requirements\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    boolean active = true;\n    int level = 4;\n    if (active && level >= 4) System.out.println(\"Entry\"); else System.out.println(\"Blocked\");\n  }\n}",
            "expectedOutput": "Entry\n"
          },
          {
            "id": "java-u2-l2-ex3",
            "title": "Selección con switch",
            "prompt": "Asigna Archive a la opción 3 y Unknown a los demás valores.",
            "hint": "Usa una rama default.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Switch selection\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int option = 3;\n    switch (option) { case 3 -> System.out.println(\"Archive\"); default -> System.out.println(\"Unknown\"); }\n  }\n}",
            "expectedOutput": "Archive\n"
          },
          {
            "id": "java-u2-l2-ex4",
            "title": "Clasificación de un límite",
            "prompt": "Usa un ternario para clasificar la temperatura como Cold si es menor que 18 y Warm en los demás casos.",
            "hint": "El valor límite 18 pertenece a Warm.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Boundary classification\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int temperature = 18;\n    String label = temperature < 18 ? \"Cold\" : \"Warm\";\n    System.out.println(label);\n  }\n}",
            "expectedOutput": "Warm\n"
          }
        ]
      }
    },
    {
      "title": "Bucles `for`, `while`, `do-while`, `for-each`, `break` y `continue`",
      "previousTitles": [
        "Repetir instrucciones con for",
        "Ciclos de Iterador",
        "Repetir mientras una condición se cumpla",
        "Bucles Condicionales",
        "Ejecutar al menos una vez con do-while",
        "Ciclos de Ejecución Asegurada",
        "Controlar un bucle con break y continue",
        "Interrupción de Bucle",
        "Filtrar números con módulo",
        "Descifrado por Fuerza Bruta",
        "Completar una condición de salida",
        "Quiz de Terminación de Ciclos"
      ],
      "type": "EXERCISE_GUIDED",
      "xpReward": 30,
      "content": {
        "context": "Elegir e implementar el bucle idóneo (`for`, `while`, `do-while` o `for-each`) y controlar iteraciones mediante `break` y `continue` evitando ciclos infinitos. En procesamiento de lotes, reintentos de conexión simulados, búsqueda de centinelas y acumuladores, dominar los límites de iteración garantiza programas seguros y terminables.",
        "theory": "Java dispone de cuatro estructuras de repetición, cada una pensada para un escenario concreto:\n1. **`for (inicio; condicion; actualizacion)`**: ideal cuando conoces de antemano el rango o número de pasos (ej. `for (int i = 1; i <= 5; i++)`). La variable `i` vive únicamente dentro del bucle.\n2. **`while (condicion)`**: evalúa la condición **antes** de cada vuelta. Útil cuando el número de repeticiones depende de un estado cambiante (por ejemplo, dividir entre 2 hasta bajar de un umbral). Debe actualizar el estado dentro del cuerpo para que termine.\n3. **`do { ... } while (condicion);`**: ejecuta el cuerpo **primero** y comprueba la condición **después**, garantizando al menos una ejecución incluso si la condición comienza siendo `false`. Lleva `;` tras el paréntesis final.\n4. **`for (Tipo elem : coleccion)` (*for-each*)**: recorre en orden todos los elementos de un arreglo o lista sin manejar índices manualmente.\n\nDentro de cualquier bucle, `continue` interrumpe únicamente la vuelta actual y salta a la siguiente iteración, mientras que `break` detiene por completo el bucle más interno que lo contiene.",
        "comparison": "- **`while` vs `do-while`**: `while` puede ejecutarse 0 veces si la condición inicial es falsa; `do-while` siempre ejecuta el bloque al menos 1 vez.\n- **`break` vs `continue`**: `break` abandona el bucle; `continue` solo omite el resto del cuerpo en el paso actual.\n- **Error común**: provocar un bucle infinito en `while` al olvidar modificar la variable de control (o colocar `continue` antes de incrementar el contador dentro de un `while`, quedando atrapado en el mismo valor).",
        "instructions": "Use a for loop to print 2, 4, and 6 on separate lines.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Count upward\n  }\n}",
        "expectedOutput": "2\n4\n6\n",
        "examples": [
          {
            "id": "java-u2-l3-ejemplo-1",
            "title": "Contar hacia arriba",
            "explanation": "Usa un bucle for para imprimir 2, 4 y 6 en líneas separadas.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    for (int n = 2; n <= 6; n += 2) System.out.println(n);\n  }\n}",
            "expectedOutput": "2\n4\n6\n"
          },
          {
            "id": "java-u2-l3-ejemplo-2",
            "title": "Acumular un total",
            "explanation": "Usa un bucle while para sumar del 1 al 4 e imprimir el resultado.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    int n = 1; int total = 0;\n    while (n <= 4) { total += n; n++; }\n    System.out.println(total);\n  }\n}",
            "expectedOutput": "10\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u2-l3-ex1",
            "title": "Contar hacia arriba",
            "prompt": "Usa un bucle for para imprimir 2, 4 y 6 en líneas separadas.",
            "hint": "Comienza en 2 y suma 2 en cada iteración.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Count upward\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    for (int n = 2; n <= 6; n += 2) System.out.println(n);\n  }\n}",
            "expectedOutput": "2\n4\n6\n"
          },
          {
            "id": "java-u2-l3-ex2",
            "title": "Acumular un total",
            "prompt": "Usa un bucle while para sumar del 1 al 4 e imprimir el resultado.",
            "hint": "Actualiza el total y el contador dentro del bucle.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Accumulate a total\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int n = 1; int total = 0;\n    while (n <= 4) { total += n; n++; }\n    System.out.println(total);\n  }\n}",
            "expectedOutput": "10\n"
          },
          {
            "id": "java-u2-l3-ex3",
            "title": "Omitir un valor",
            "prompt": "Imprime 1, 2, 4 y 5; omite el 3 con continue.",
            "hint": "continue omite únicamente la iteración actual.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Skip a value\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    for (int n = 1; n <= 5; n++) { if (n == 3) continue; System.out.println(n); }\n  }\n}",
            "expectedOutput": "1\n2\n4\n5\n"
          },
          {
            "id": "java-u2-l3-ex4",
            "title": "Detenerse ante un valor centinela",
            "prompt": "Suma 3, 4 y 5; luego detente antes del 6 con break.",
            "hint": "Comprueba la condición de salida antes de sumar.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Stop at a sentinel\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int total = 0;\n    for (int n = 3; n <= 8; n++) { if (n == 6) break; total += n; }\n    System.out.println(total);\n  }\n}",
            "expectedOutput": "12\n"
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Examen Unidad 2",
    "description": "Evaluación teórica y práctica de la unidad 2. Aprobar desbloquea la siguiente unidad y otorga XP.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "java-u2-q1",
        "prompt": "¿Qué ocurre si colocas `if (puntos >= 50)` antes de `else if (puntos >= 90)` cuando `puntos` vale `95`?",
        "options": [
          "Entra únicamente en la primera rama (`puntos >= 50`) y omite `puntos >= 90`.",
          "Ejecuta ambas ramas en orden descendente.",
          "El compilador `javac` ordena automáticamente las condiciones de mayor a menor.",
          "Salta directamente a la rama `else`."
        ],
        "correctIndex": 0,
        "explanation": "Java evalúa los `if / else if` secuencialmente y ejecuta solo la primera condición verdadera; los umbrales más restrictivos deben ir primero."
      },
      {
        "id": "java-u2-q2",
        "prompt": "¿Cuál es la condición indispensable para usar `condicion ? a : b` como expresión asignada a una variable?",
        "options": [
          "`condicion` debe ser un entero `0` o `1`.",
          "`a` y `b` deben producir valores compatibles con el tipo destino de la variable.",
          "Solo puede usarse dentro de un bucle `while`.",
          "`a` y `b` deben ser llamadas `void` a `System.out.println`."
        ],
        "correctIndex": 1,
        "explanation": "El ternario devuelve un valor tipado, por lo que ambas ramas deben converger a un tipo compatible con la variable que lo recibe."
      },
      {
        "id": "java-u2-q3",
        "prompt": "Dentro de una expresión `switch` con flechas (`->`), ¿para qué sirve `yield`?",
        "options": [
          "Para provocar caída automática hacia el siguiente `case`.",
          "Para finalizar todo el método `main` inmediatamente.",
          "Para devolver el valor calculado desde un bloque `{ ... }` de un `case` hacia el resultado de la expresión `switch`.",
          "Para repetir el mismo `case` hasta cumplir una condición."
        ],
        "correctIndex": 2,
        "explanation": "Cuando una rama `->` requiere múltiples instrucciones dentro de llaves `{ ... }`, `yield valor;` indica el resultado que aporta esa rama al `switch`."
      },
      {
        "id": "java-u2-q4",
        "prompt": "Si la condición inicial es `false` desde la primera comprobación, ¿cuántas veces se ejecuta el cuerpo de `do-while` frente a `while`?",
        "options": [
          "`do-while` 0 veces y `while` 1 vez.",
          "Ambos se ejecutan 1 vez.",
          "Ambos se ejecutan 0 veces.",
          "`do-while` 1 vez y `while` 0 veces."
        ],
        "correctIndex": 3,
        "explanation": "`while` verifica la condición antes de entrar, mientras que `do-while` ejecuta primero el cuerpo y verifica la condición al final."
      },
      {
        "id": "java-u2-q5",
        "prompt": "¿Qué salida produce este bucle?",
        "options": [
          "`10`",
          "`8`",
          "`13`",
          "`1`"
        ],
        "correctIndex": 1,
        "explanation": "Suma `1`, salta `2` con `continue`, suma `3` y `4` (`1 + 3 + 4 = 8`), y sale con `break` al llegar a `5`.",
        "codeSnippet": "int total = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i == 2) continue;\n    if (i == 5) break;\n    total += i;\n}\nSystem.out.println(total);"
      }
    ],
    "practicalTasks": [
      {
        "id": "java-u2-exam-practica-1",
        "title": "Selección con switch",
        "prompt": "Asigna Archive a la opción 3 y Unknown a los demás valores.",
        "hint": "Usa una rama default.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Switch selection\n  }\n}",
        "expectedOutput": "Archive\n",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int option = 3;\n    switch (option) { case 3 -> System.out.println(\"Archive\"); default -> System.out.println(\"Unknown\"); }\n  }\n}"
      },
      {
        "id": "java-u2-exam-practica-2",
        "title": "Clasificación de un límite",
        "prompt": "Usa un ternario para clasificar la temperatura como Cold si es menor que 18 y Warm en los demás casos.",
        "hint": "El valor límite 18 pertenece a Warm.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Boundary classification\n  }\n}",
        "expectedOutput": "Warm\n",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int temperature = 18;\n    String label = temperature < 18 ? \"Cold\" : \"Warm\";\n    System.out.println(label);\n  }\n}"
      }
    ]
  }
};
