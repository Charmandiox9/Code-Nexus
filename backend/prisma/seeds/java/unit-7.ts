import type { SectionSeed } from '../types';

export const unit7: SectionSeed = {
  "concept": {
    "slug": "java-funcional-streams",
    "previousSlugs": [],
    "title": "Java funcional y Streams",
    "description": "Contenidos de Java funcional y Streams con teoría, ejemplos y práctica guiada.",
    "orderIndex": 7
  },
  "lessons": [
    {
      "title": "Expresiones lambda e interfaces funcionales",
      "previousTitles": [],
      "type": "INTRO",
      "xpReward": 40,
      "content": {
        "context": "Escribir comportamientos concisos como datos mediante expresiones lambda (`->`), aprovechar las interfaces funcionales estándar de `java.util.function` (`Predicate`, `Function`, `Consumer`) y simplificar llamadas triviales usando referencias a método (`::`). En filtros configurables, transformaciones de DTOs y *callbacks* de validación, las lambdas sustituyen clases anónimas verbosas con código claro y expresivo.",
        "theory": "Una **interfaz funcional** es una interfaz que posee exactamente **un método abstracto** (puede marcarse con `@FunctionalInterface` para que `javac` valide esa regla). Antes de Java 8, pasar una regla de filtrado o transformación exigía crear clases auxiliares o clases anónimas largas; con una **expresión lambda**, escribes únicamente los parámetros y el cuerpo: `(x) -> x > 10` (o `x -> x > 10` cuando hay un solo parámetro inferido).\n\nEl paquete `java.util.function` incluye las piezas estándar que usarás en todo Java moderno:\n1. **`Predicate<T>`**: recibe `T` y devuelve `boolean` mediante `.test(T)`. Permite combinar reglas con `.and(...)`, `.or(...)` y `.negate()`.\n2. **`Function<T, R>`**: transforma `T` en `R` mediante `.apply(T)`. Permite encadenar pasos con `.andThen(...)`.\n3. **`Consumer<T>`**: recibe `T` y ejecuta una acción `void` mediante `.accept(T)` (como imprimir o acumular).\n\nCuando una lambda se limita a invocar un único método existente sin lógica extra, puedes reemplazarla por una **referencia a método (`::`)**:\n- Estático: `Integer::parseInt` equivale a `s -> Integer.parseInt(s)`.\n- De instancia sobre cualquier objeto del tipo: `String::toUpperCase` equivale a `s -> s.toUpperCase()`.\n- De instancia sobre un objeto concreto: `System.out::println` equivale a `x -> System.out.println(x)`.\n\n*(Regla importante: las variables locales externas usadas dentro de una lambda deben ser `final` o **efectivamente `final`**, es decir, no reasignarse).*",
        "comparison": "- **Lambda vs referencia a método (`::`)**: usa `::` cuando la lambda solo reenvía el argumento (`String::trim`); mantén la lambda cuando haya operaciones o argumentos extra (`s -> s.length() > 3`).\n- **Error común**: olvidar qué método abstracto corresponde a cada interfaz (`.test()` para `Predicate`, `.apply()` para `Function`, `.accept()` para `Consumer`).\n- **Error común**: intentar modificar un contador local `int total = 0;` desde dentro de una lambda (no compila porque las variables capturadas deben ser efectivamente `final`).",
        "instructions": "Usa una lambda que implemente una interfaz funcional para sumar dos valores.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "9",
        "examples": [
          {
            "id": "java-u7-l1-ejemplo-1",
            "title": "Definir una interfaz funcional",
            "explanation": "La interfaz debe tener un solo método abstracto.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.function.IntBinaryOperator suma = (a, b) -> a + b;\n    System.out.println(suma.applyAsInt(4, 5));\n  }\n}",
            "expectedOutput": "9"
          },
          {
            "id": "java-u7-l1-ejemplo-2",
            "title": "Filtrar con Predicate",
            "explanation": "Predicate<Integer> devuelve boolean.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.function.Predicate<Integer> esPar = n -> n % 2 == 0;\n    System.out.println(esPar.test(8));\n  }\n}",
            "expectedOutput": "true"
          }
        ],
        "exercises": [
          {
            "title": "Definir una interfaz funcional",
            "prompt": "Usa una lambda que implemente una interfaz funcional para sumar dos valores.",
            "hint": "La interfaz debe tener un solo método abstracto.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.function.IntBinaryOperator suma = (a, b) -> a + b;\n    System.out.println(suma.applyAsInt(4, 5));\n  }\n}",
            "expectedOutput": "9",
            "id": "java-u7-l1-ex1"
          },
          {
            "title": "Filtrar con Predicate",
            "prompt": "Crea un Predicate que detecte números pares y úsalo con 8.",
            "hint": "Predicate<Integer> devuelve boolean.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.function.Predicate<Integer> esPar = n -> n % 2 == 0;\n    System.out.println(esPar.test(8));\n  }\n}",
            "expectedOutput": "true",
            "id": "java-u7-l1-ex2"
          },
          {
            "title": "Transformar con Function",
            "prompt": "Usa Function para convertir un texto a mayúsculas.",
            "hint": "Aplica `Function.apply`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.function.Function<String,String> mayus = s -> s.toUpperCase();\n    System.out.println(mayus.apply(\"java\"));\n  }\n}",
            "expectedOutput": "JAVA",
            "id": "java-u7-l1-ex3"
          },
          {
            "title": "Integrar operaciones lambda",
            "prompt": "Filtra números pares y suma el resultado.",
            "hint": "Combina stream, filter y sum.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int total = java.util.List.of(1, 2, 3, 4).stream().filter(n -> n % 2 == 0).mapToInt(Integer::intValue).sum();\n    System.out.println(total);\n  }\n}",
            "expectedOutput": "6",
            "id": "java-u7-l1-ex4"
          }
        ]
      }
    },
    {
      "title": "`Optional<T>`",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 45,
      "content": {
        "context": "Representar explícitamente la posible ausencia de un valor de retorno mediante `java.util.Optional<T>`, evitando `NullPointerException` y cadenas rígidas de `if (x != null)` mediante `.ofNullable()`, `.map()`, `.filter()`, `.orElse()`, `.orElseGet()` y `.orElseThrow()`. En búsquedas por clave, configuración de entorno y servicios de consulta, `Optional` comunica en la firma misma del método que el dato podría no existir.",
        "theory": "Devolver `null` cuando una búsqueda no encuentra resultados obliga a quien llama al método a recordar comprobar `!= null` en cada uso; si lo olvida, el programa explota con `NullPointerException`. **`Optional<T>`** es un contenedor inmutable que envuelve o bien un valor presente (`Optional.of(valor)`), o bien ausencia explícita (`Optional.empty()`).\n\nCómo construir un `Optional<T>`:\n- `Optional.of(val)`: úsalo solo cuando estás **100 % seguro** de que `val` no es `null` (si es `null`, lanza `NullPointerException` de inmediato).\n- `Optional.ofNullable(val)`: acepta tanto valores reales como `null` (convirtiendo `null` en `Optional.empty()`).\n- `Optional.empty()`: crea un `Optional` vacío explícitamente.\n\nCómo transformarlo y extraerlo de forma segura **sin llamar nunca a `.get()` a ciegas**:\n- `.filter(predicado)`: conserva el valor solo si cumple la condición; si no, lo vuelve `Optional.empty()`.\n- `.map(funcion)`: si hay valor, lo transforma devolviendo un nuevo `Optional<R>`; si está vacío, no ejecuta la función y mantiene vacío.\n- `.orElse(valorPorDefecto)`: devuelve el contenido o el valor alternativo si está vacío.\n- `.orElseGet(() -> calcularDefecto())`: evalúa el proveedor *solo* si está vacío (perezoso).\n- `.orElseThrow(() -> new IllegalStateException(...))`: lanza una excepción controlada si falta el dato.",
        "comparison": "- **`Optional.of` vs `Optional.ofNullable`**: si el dato viene de un `Map.get(...)` o parámetro externo que puede ser `null`, usa siempre `ofNullable`, nunca `of`.\n- **`.orElse(...)` vs `.get()`**: llamar a `.get()` sobre un `Optional` vacío lanza `NoSuchElementException`; usa `.orElse()`, `.orElseGet()`, `.orElseThrow()` o `.ifPresent(...)`.\n- **Error común**: usar `Optional` como parámetro de métodos o como atributo de clase/entidad; su propósito idiomático en Java es ser **tipo de retorno** de consultas que pueden no encontrar resultado.",
        "instructions": "Envuelve un texto nullable con Optional y usa un valor alternativo.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "invitado",
        "examples": [
          {
            "id": "java-u7-l2-ejemplo-1",
            "title": "Crear Optional",
            "explanation": "Usa `Optional.ofNullable().orElse()`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    String nombre = null;\n    System.out.println(java.util.Optional.ofNullable(nombre).orElse(\"invitado\"));\n  }\n}",
            "expectedOutput": "invitado"
          },
          {
            "id": "java-u7-l2-ejemplo-2",
            "title": "Transformar un Optional",
            "explanation": "Map aplica una función solo al valor presente.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.Optional<String> resultado = java.util.Optional.of(\" java \").map(String::trim);\n    System.out.println(resultado.orElse(\"vacío\"));\n  }\n}",
            "expectedOutput": "java"
          }
        ],
        "exercises": [
          {
            "title": "Crear Optional",
            "prompt": "Envuelve un texto nullable con Optional y usa un valor alternativo.",
            "hint": "Usa `Optional.ofNullable().orElse()`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    String nombre = null;\n    System.out.println(java.util.Optional.ofNullable(nombre).orElse(\"invitado\"));\n  }\n}",
            "expectedOutput": "invitado",
            "id": "java-u7-l2-ex1"
          },
          {
            "title": "Transformar un Optional",
            "prompt": "Transforma un valor presente con map.",
            "hint": "Map aplica una función solo al valor presente.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Optional<String> resultado = java.util.Optional.of(\" java \").map(String::trim);\n    System.out.println(resultado.orElse(\"vacío\"));\n  }\n}",
            "expectedOutput": "java",
            "id": "java-u7-l2-ex2"
          },
          {
            "title": "Evitar acceso ausente",
            "prompt": "Consulta una clave opcionalmente y presenta un fallback.",
            "hint": "Usa `orElse` cuando no hay valor.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Map<String,String> mapa = java.util.Map.of();\n    String valor = java.util.Optional.ofNullable(mapa.get(\"clave\")).orElse(\"sin dato\");\n    System.out.println(valor);\n  }\n}",
            "expectedOutput": "sin dato",
            "id": "java-u7-l2-ex3"
          },
          {
            "title": "Combinar Optional y validación",
            "prompt": "Filtra un valor y elige resultado si supera el umbral.",
            "hint": "Optional.filter conserva solo el valor que cumple la condición.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    String salida = java.util.Optional.of(12).filter(n -> n > 10).map(n -> \"válido:\" + n).orElse(\"inválido\");\n    System.out.println(salida);\n  }\n}",
            "expectedOutput": "válido:12",
            "id": "java-u7-l2-ex4"
          }
        ]
      }
    },
    {
      "title": "Pipelines con `Stream`",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 50,
      "content": {
        "context": "Construir tuberías declarativas de procesamiento de datos con `java.util.stream.Stream` combinando operaciones intermedias (`filter`, `map`, `distinct`, `sorted`) y operaciones terminales (`toList()`, `Collectors.toList()`, `reduce`, `Collectors.groupingBy`), garantizando salidas 100 % deterministas. En analítica de ventas, transformación de colecciones y agregación por categorías, los *streams* reemplazan bucles anidados con flujos legibles y componibles.",
        "theory": "Un **`Stream<T>`** no es una estructura de datos que almacena elementos: es una **tubería de transformación** sobre una fuente (como una `List`) que se ejecuta en tres fases:\n1. **Fuente**: `lista.stream()` (o `Arrays.stream(arr)`).\n2. **Operaciones intermedias (perezosas)**: no procesan ningún elemento hasta que haya una operación terminal. Las esenciales son:\n   - `.filter(predicado)`: conserva elementos que cumplen la condición.\n   - `.map(funcion)`: transforma cada elemento en otro valor o tipo.\n   - `.distinct()`: elimina duplicados (usando `equals`/`hashCode`).\n   - `.sorted()` / `.sorted(comparador)`: ordena los elementos antes de continuar.\n3. **Operación terminal (dispara el pipeline)**: consume el stream una sola vez y produce un resultado concreto:\n   - `.toList()` (Java 16+, lista **inmutable**) o `.collect(Collectors.toList())` (lista mutable `ArrayList`).\n   - `.reduce(identidad, acumulador)`: combina todos los elementos en un único valor (ej. `.reduce(0, Integer::sum)`).\n   - `.count()`: devuelve `long` con los elementos restantes.\n   - `.collect(Collectors.groupingBy(clasificador, TreeMap::new, Collectors.counting()))` (o `Collectors.summingInt(...)` / `Collectors.toList()`): agrupa en un **`TreeMap` ordenado**, garantizando orden determinista al imprimir!\n\n**Regla clave**: un `Stream` solo puede consumirse **una vez**; intentar invocar dos operaciones terminales sobre la misma variable `Stream` lanza `IllegalStateException`.",
        "comparison": "- **`stream.toList()` vs `Collectors.toList()`**: `stream.toList()` devuelve una lista no modificable (ideal para solo lectura); `collect(Collectors.toList())` permite mutarla después si hace falta.\n- **`groupingBy(k)` vs `groupingBy(k, TreeMap::new, downstream)`**: el primero devuelve un `HashMap` cuyo orden de impresión puede variar; pasar `TreeMap::new` como fábrica asegura salida ordenada y 100 % determinista.\n- **Error común**: olvidar la operación terminal (`lista.stream().filter(...).map(...);`), con lo que no ocurre absolutamente nada porque las operaciones intermedias son perezosas.",
        "instructions": "Filtra los números pares de una lista.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "[2, 4]",
        "examples": [
          {
            "id": "java-u7-l3-ejemplo-1",
            "title": "Filtrar un stream",
            "explanation": "Usa `filter` y `toList`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(java.util.List.of(1, 2, 3, 4).stream().filter(n -> n % 2 == 0).toList());\n  }\n}",
            "expectedOutput": "[2, 4]"
          },
          {
            "id": "java-u7-l3-ejemplo-2",
            "title": "Transformar y sumar",
            "explanation": "Usa `mapToInt` y `sum`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    int sum = java.util.List.of(1, 2, 3).stream().mapToInt(n -> n * n).sum();\n    System.out.println(sum);\n  }\n}",
            "expectedOutput": "14"
          }
        ],
        "exercises": [
          {
            "title": "Filtrar un stream",
            "prompt": "Filtra los números pares de una lista.",
            "hint": "Usa `filter` y `toList`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(java.util.List.of(1, 2, 3, 4).stream().filter(n -> n % 2 == 0).toList());\n  }\n}",
            "expectedOutput": "[2, 4]",
            "id": "java-u7-l3-ex1"
          },
          {
            "title": "Transformar y sumar",
            "prompt": "Eleva al cuadrado cada valor y suma los resultados.",
            "hint": "Usa `mapToInt` y `sum`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    int sum = java.util.List.of(1, 2, 3).stream().mapToInt(n -> n * n).sum();\n    System.out.println(sum);\n  }\n}",
            "expectedOutput": "14",
            "id": "java-u7-l3-ex2"
          },
          {
            "title": "Agrupar con Collectors",
            "prompt": "Cuenta palabras por longitud.",
            "hint": "Usa groupingBy y counting.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Map<Integer,Long> counts = java.util.List.of(\"sol\", \"luz\", \"java\").stream().collect(java.util.stream.Collectors.groupingBy(String::length, java.util.stream.Collectors.counting()));\n    System.out.println(counts.get(3));\n  }\n}",
            "expectedOutput": "2",
            "id": "java-u7-l3-ex3"
          },
          {
            "title": "Integrar pipeline de stream",
            "prompt": "Filtra, ordena y transforma nombres en una salida.",
            "hint": "Encadena filter, sorted y collect/toList.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(java.util.List.of(\"Lin\", \"Ada\", \"Grace\").stream().filter(n -> n.length() <= 3).sorted().toList());\n  }\n}",
            "expectedOutput": "[Ada, Lin]",
            "id": "java-u7-l3-ex4"
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Examen Unidad 7",
    "description": "Evaluación teórica y práctica de la unidad 7. Aprobar desbloquea la siguiente unidad y otorga XP.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "java-u7-q1",
        "prompt": "¿Qué método abstracto corresponde respectivamente a `Predicate<T>`, `Function<T, R>` y `Consumer<T>`?",
        "options": [
          "`.apply()`, `.test()`, `.accept()`",
          "`.test()`, `.apply()`, `.accept()`",
          "`.accept()`, `.apply()`, `.test()`",
          "`.run()`, `.get()`, `.call()`"
        ],
        "correctIndex": 1,
        "explanation": "`Predicate.test(t)` devuelve `boolean`, `Function.apply(t)` transforma `T -> R` y `Consumer.accept(t)` ejecuta una acción `void`."
      },
      {
        "id": "java-u7-q2",
        "prompt": "¿Qué condición debe cumplir una variable local declarada fuera de una expresión lambda para poder leerse dentro de ella?",
        "options": [
          "Debe ser `final` o efectivamente `final` (no reasignada).",
          "Debe ser de tipo `String` obligatoriamente.",
          "Debe declararse con `static` dentro del método `main`.",
          "Debe modificarse al menos una vez dentro de la lambda."
        ],
        "correctIndex": 0,
        "explanation": "Java exige que las variables locales capturadas por lambdas no cambien de valor tras asignarse."
      },
      {
        "id": "java-u7-q3",
        "prompt": "¿Cuál es la diferencia crítica entre `Optional.of(valor)` y `Optional.ofNullable(valor)` cuando `valor` es `null`?",
        "options": [
          "Ambos devuelven `Optional.empty()` de forma idéntica.",
          "`Optional.ofNullable(null)` lanza `IllegalArgumentException`.",
          "`Optional.of(null)` lanza `NullPointerException` de inmediato, mientras que `Optional.ofNullable(null)` devuelve `Optional.empty()`.",
          "`Optional.of(null)` convierte `null` en una cadena vacía `\"\"`."
        ],
        "correctIndex": 2,
        "explanation": "`Optional.of` rechaza explícitamente `null`; cuando el origen puede ser nulo, usa `Optional.ofNullable`."
      },
      {
        "id": "java-u7-q4",
        "prompt": "¿Qué ocurre si ejecutas `lista.stream().filter(x -> x > 0).map(x -> x * 2);` sin encadenar ninguna operación terminal como `.toList()` o `.count()`?",
        "options": [
          "Se modifica `lista` in situ multiplicando sus elementos positivos por `2`.",
          "Lanza `IllegalStateException` en tiempo de ejecución.",
          "Imprime los resultados automáticamente en `stdout`.",
          "No procesa ningún elemento porque `filter` y `map` son operaciones intermedias perezosas."
        ],
        "correctIndex": 3,
        "explanation": "Las operaciones intermedias únicamente configuran el pipeline; la ejecución ocurre solo al invocar una operación terminal."
      },
      {
        "id": "java-u7-q5",
        "prompt": "¿Por qué no debes guardar un `Stream` en una variable para llamar primero `.count()` y luego `.toList()` sobre esa misma variable?",
        "options": [
          "Porque un `Stream` solo puede consumirse por una única operación terminal; la segunda lanza `IllegalStateException`.",
          "Porque `.count()` vacía la lista original subyacente.",
          "Porque `.toList()` únicamente funciona con arreglos `int[]`.",
          "Porque `javac` prohíbe declarar variables de tipo `Stream`."
        ],
        "correctIndex": 0,
        "explanation": "Cada pipeline consume el flujo una sola vez; para obtener varios resultados, crea un nuevo `.stream()` desde la colección fuente."
      },
      {
        "id": "java-u7-q6",
        "prompt": "¿Cómo garantizas que el `Map` producido por `Collectors.groupingBy(...)` mantenga sus claves en orden alfabético o natural al imprimirlo?",
        "options": [
          "Llamando a `.sorted()` después de `.collect(...)`.",
          "Pasando `TreeMap::new` como segundo argumento de `Collectors.groupingBy(clasificador, TreeMap::new, downstream)`.",
          "Usando `Stream.toList()` dentro del `groupingBy`.",
          "Sustituyendo `Collectors.groupingBy` por `Optional.empty()`."
        ],
        "correctIndex": 1,
        "explanation": "Por defecto `groupingBy` usa `HashMap`; especificar `TreeMap::new` como fábrica de mapa produce claves ordenadas deterministamente."
      }
    ],
    "practicalTasks": [
      {
        "id": "java-u7-exam-practica-1",
        "title": "Transformar con Function",
        "prompt": "Usa Function para convertir un texto a mayúsculas.",
        "hint": "Aplica `Function.apply`.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "JAVA",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.function.Function<String,String> mayus = s -> s.toUpperCase();\n    System.out.println(mayus.apply(\"java\"));\n  }\n}"
      },
      {
        "id": "java-u7-exam-practica-2",
        "title": "Combinar Optional y validación",
        "prompt": "Filtra un valor y elige resultado si supera el umbral.",
        "hint": "Optional.filter conserva solo el valor que cumple la condición.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "válido:12",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    String salida = java.util.Optional.of(12).filter(n -> n > 10).map(n -> \"válido:\" + n).orElse(\"inválido\");\n    System.out.println(salida);\n  }\n}"
      },
      {
        "id": "java-u7-exam-practica-3",
        "title": "Agrupar con Collectors",
        "prompt": "Cuenta palabras por longitud.",
        "hint": "Usa groupingBy y counting.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "2",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Map<Integer,Long> counts = java.util.List.of(\"sol\", \"luz\", \"java\").stream().collect(java.util.stream.Collectors.groupingBy(String::length, java.util.stream.Collectors.counting()));\n    System.out.println(counts.get(3));\n  }\n}"
      }
    ]
  }
};
