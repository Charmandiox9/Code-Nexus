import type { SectionSeed } from '../types';

export const unit6: SectionSeed = {
  "concept": {
    "slug": "excepciones-enums-records",
    "previousSlugs": [],
    "title": "Excepciones, Enums y Records",
    "description": "Contenidos de Excepciones, Enums y Records con teoría, ejemplos y práctica guiada.",
    "orderIndex": 6
  },
  "lessons": [
    {
      "title": "Manejo de excepciones (`try`/`catch`/`finally`, checked vs unchecked y excepciones personalizadas)",
      "previousTitles": [],
      "type": "INTRO",
      "xpReward": 40,
      "content": {
        "context": "Controlar fallos previsibles e invariantes rotos mediante `try`, `catch`, `finally` y `throw`, distinguiendo excepciones verificadas (*checked*, subclases de `Exception`) de no verificadas (*unchecked*, subclases de `RuntimeException`), y diseñando excepciones personalizadas con mensajes claros. En validaciones de saldo, parseo de entradas y reglas de dominio, manejar errores explícitamente evita caídas abruptas del proceso.",
        "theory": "Cuando ocurre un error durante la ejecución, Java interrumpe el flujo normal lanzando (`throw`) un objeto excepción y buscando el bloque `catch` compatible más cercano en la pila de llamadas.\n\nJava divide las excepciones recuperables en dos familias principales:\n1. **Unchecked (`RuntimeException` y subclases)**: como `IllegalArgumentException`, `NullPointerException` o `NumberFormatException`. El compilador **no obliga** a declararlas con `throws`; suelen indicar errores de programación o precondiciones rotas por quien llamó al método.\n2. **Checked (`Exception` sin ser `RuntimeException`)**: representan fallos externos o recuperables del negocio que el llamador **debe** manejar explícitamente con `try/catch` o propagar en la firma con `throws MiExcepcion`.\n\nLa estructura `try { ... } catch (TipoA e) { ... } finally { ... }` ejecuta el bloque `try`; si ocurre una excepción coincidente, salta al `catch` más específico (siempre ordenando las subclases antes que la superclase `Exception`); y el bloque **`finally`** se ejecuta **siempre** al final, haya habido error o no, ideal para limpiar estado o registrar cierre de fase.\n\nPara modelar errores propios del dominio basta crear una clase sin `public` en `Main.java` que extienda `Exception` (checked) o `RuntimeException` (unchecked) y llame a `super(mensaje)` en su constructor.",
        "comparison": "- **Checked vs Unchecked**: usa *checked* (`extends Exception`) cuando el llamador puede y debe recuperarse del fallo de negocio (ej. `SaldoInsuficienteException`); usa *unchecked* (`extends RuntimeException` o `IllegalArgumentException`) para argumentos inválidos o bugs lógicos.\n- **Error común**: capturar `catch (Exception e)` **antes** de `catch (NumberFormatException e)` produce error de compilación porque el segundo bloque resulta inalcanzable.\n- **Error común**: escribir bloques `catch` vacíos que \"tragan\" el error sin informar ni recuperarse.",
        "instructions": "Captura NumberFormatException al convertir texto e informa el error.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "Número inválido",
        "examples": [
          {
            "id": "java-u6-l1-ejemplo-1",
            "title": "Capturar una conversión inválida",
            "explanation": "Envuelve Integer.parseInt en try/catch.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    try { System.out.println(Integer.parseInt(\"x\")); } catch (NumberFormatException ex) { System.out.println(\"Número inválido\"); }\n  }\n}",
            "expectedOutput": "Número inválido"
          },
          {
            "id": "java-u6-l1-ejemplo-2",
            "title": "Usar finally",
            "explanation": "Coloca el cierre en finally.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    try { throw new IllegalStateException(); } catch (IllegalStateException ex) { System.out.println(\"capturada\"); } finally { System.out.println(\"fin\"); }\n  }\n}",
            "expectedOutput": "capturada\nfin"
          }
        ],
        "exercises": [
          {
            "title": "Capturar una conversión inválida",
            "prompt": "Captura NumberFormatException al convertir texto e informa el error.",
            "hint": "Envuelve Integer.parseInt en try/catch.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try { System.out.println(Integer.parseInt(\"x\")); } catch (NumberFormatException ex) { System.out.println(\"Número inválido\"); }\n  }\n}",
            "expectedOutput": "Número inválido",
            "id": "java-u6-l1-ex1"
          },
          {
            "title": "Usar finally",
            "prompt": "Muestra que finally se ejecuta tras capturar una excepción.",
            "hint": "Coloca el cierre en finally.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try { throw new IllegalStateException(); } catch (IllegalStateException ex) { System.out.println(\"capturada\"); } finally { System.out.println(\"fin\"); }\n  }\n}",
            "expectedOutput": "capturada\nfin",
            "id": "java-u6-l1-ex2"
          },
          {
            "title": "Crear una excepción propia",
            "prompt": "Define y lanza una excepción propia para un valor negativo.",
            "hint": "Extiende IllegalArgumentException.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class SaldoInvalido extends IllegalArgumentException { SaldoInvalido() { super(\"negativo\"); } }\n    try { if (-1 < 0) throw new SaldoInvalido(); } catch (SaldoInvalido ex) { System.out.println(ex.getMessage()); }\n  }\n}",
            "expectedOutput": "negativo",
            "id": "java-u6-l1-ex3"
          },
          {
            "title": "Validar con una excepción",
            "prompt": "Valida un valor dentro de un método y captura el error en main.",
            "hint": "Lanza IllegalArgumentException si el valor es menor que cero.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try { int valor = -2; if (valor < 0) throw new IllegalArgumentException(\"fuera de rango\"); System.out.println(valor); } catch (IllegalArgumentException ex) { System.out.println(\"fuera de rango\"); }\n  }\n}",
            "expectedOutput": "fuera de rango",
            "id": "java-u6-l1-ex4"
          }
        ]
      }
    },
    {
      "title": "`try-with-resources` y `AutoCloseable`",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Automatizar el cierre determinista de recursos implementando `AutoCloseable` y utilizando bloques `try (...)` (*try-with-resources*). En conexiones a bases de datos, canales de red o sesiones transaccionales en memoria, esta construcción garantiza la liberación sin fugas incluso cuando ocurren excepciones intermedias.",
        "theory": "En Java clásico, cerrar un recurso dentro de `finally` era verboso y propenso a errores: si `try` lanzaba una excepción y `finally` también fallaba al cerrar, la segunda ocultaba la original. Desde Java 7+, **`try-with-resources`** resuelve esto declarando los recursos entre paréntesis justo después de `try`:\n```java\ntry (Recurso r = new Recurso(\"A\")) {\n    r.usar();\n}\n```\nCualquier clase que implemente la interfaz **`java.lang.AutoCloseable`** (que exige un único método `public void close()`) puede gestionarse en un bloque `try-with-resources`. Al salir del bloque —ya sea de forma normal o por una excepción—, Java invoca automáticamente `close()` **sin necesidad de escribir `finally`**.\n\nDos reglas fundamentales:\n1. **Orden inverso de cierre (LIFO)**: si declaras dos recursos `try (Recurso a = ...; Recurso b = ...)`, primero se abre `a`, luego `b`, y al salir se cierra **primero `b`** y **después `a`**.\n2. **Antes del `catch`**: los recursos se cierran inmediatamente al terminar el cuerpo del `try`, **antes** de entrar al bloque `catch` o `finally` externo.\n\n*(Nota de sandbox: en esta lección practicamos `AutoCloseable` con recursos deterministas en memoria —sesiones, bloqueos simulados, búferes— antes de aplicar `try-with-resources` sobre archivos relativos en `U6-L04`.)*",
        "comparison": "- **`finally` manual vs `try-with-resources`**: `try-with-resources` reduce código repetitivo, cierra en orden LIFO exacto y conserva la excepción primaria como principal (adjuntando errores secundarios de `close()` como *suppressed*).\n- **Error común**: intentar usar una clase en `try (...)` sin implementar `AutoCloseable`, o declarar la variable del recurso esperando leerla después de cerrar el bloque (su alcance termina al cerrar la llave del `try`).\n- **Error común**: asumir que dos recursos declarados juntos se cierran en el mismo orden en que se abrieron (siempre es orden inverso).",
        "instructions": "Usa try-with-resources con StringReader y muestra su contenido.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "J",
        "examples": [
          {
            "id": "java-u6-l2-ejemplo-1",
            "title": "Cerrar un recurso automáticamente",
            "explanation": "StringReader implementa AutoCloseable.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.StringReader reader = new java.io.StringReader(\"Java\")) { System.out.println((char) reader.read()); } catch (java.io.IOException ex) { System.out.println(\"error\"); }\n  }\n}",
            "expectedOutput": "J"
          },
          {
            "id": "java-u6-l2-ejemplo-2",
            "title": "Leer líneas con BufferedReader",
            "explanation": "Llama `readLine()` dentro del bloque try.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.StringReader(\"primera\\nsegunda\"))) { System.out.println(reader.readLine()); } catch (java.io.IOException ex) { System.out.println(\"error\"); }\n  }\n}",
            "expectedOutput": "primera"
          }
        ],
        "exercises": [
          {
            "title": "Cerrar un recurso automáticamente",
            "prompt": "Usa try-with-resources con StringReader y muestra su contenido.",
            "hint": "StringReader implementa AutoCloseable.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.StringReader reader = new java.io.StringReader(\"Java\")) { System.out.println((char) reader.read()); } catch (java.io.IOException ex) { System.out.println(\"error\"); }\n  }\n}",
            "expectedOutput": "J",
            "id": "java-u6-l2-ex1"
          },
          {
            "title": "Leer líneas con BufferedReader",
            "prompt": "Envuelve StringReader en BufferedReader y lee una línea.",
            "hint": "Llama `readLine()` dentro del bloque try.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.StringReader(\"primera\\nsegunda\"))) { System.out.println(reader.readLine()); } catch (java.io.IOException ex) { System.out.println(\"error\"); }\n  }\n}",
            "expectedOutput": "primera",
            "id": "java-u6-l2-ex2"
          },
          {
            "title": "Procesar varias líneas",
            "prompt": "Lee dos líneas de un recurso y cuenta caracteres.",
            "hint": "Repite readLine mientras no sea null.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.StringReader(\"sol\\nluna\"))) { String a = reader.readLine(); String b = reader.readLine(); System.out.println(a.length() + b.length()); } catch (java.io.IOException ex) { System.out.println(\"error\"); }\n  }\n}",
            "expectedOutput": "7",
            "id": "java-u6-l2-ex3"
          },
          {
            "title": "Completar un bloque de recursos",
            "prompt": "Lee de forma segura un texto multilínea y muestra su última línea.",
            "hint": "El recurso se cierra al salir del try.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.StringReader(\"uno\\ndos\"))) { reader.readLine(); System.out.println(reader.readLine()); } catch (java.io.IOException ex) { System.out.println(\"error\"); }\n  }\n}",
            "expectedOutput": "dos",
            "id": "java-u6-l2-ex4"
          }
        ]
      }
    },
    {
      "title": "`enum` con campos/métodos y `record` moderno",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 45,
      "content": {
        "context": "Modelar conjuntos cerrados de valores con comportamiento propio mediante `enum` enriquecidos (campos, constructores y métodos) y representar datos inmutables de forma concisa con `record` de Java 17+, incluyendo constructores compactos de validación. En códigos de estado HTTP, prioridades, coordenadas y DTOs inmutables, `enum` y `record` eliminan decenas de líneas repetitivas de *boilerplate*.",
        "theory": "Un **`enum`** en Java no es un simple entero disfrazado: es una clase especial con un conjunto fijo de instancias constantes. Además de sus constantes (`BAJA`, `MEDIA`, `ALTA`), un `enum` puede tener atributos `private final`, constructor (implícitamente `private`) y métodos de negocio o de consulta. Por ejemplo:\n```java\nenum Prioridad {\n    BAJA(1), ALTA(3);\n    private final int nivel;\n    Prioridad(int nivel) { this.nivel = nivel; }\n    int getNivel() { return nivel; }\n}\n```\nLos `enum` se comparan de forma segura con `==`, funcionan directamente en `switch` moderno y ofrecen `.values()` (para recorrer sus constantes en orden de declaración) y `.valueOf(\"ALTA\")` (para convertir texto exacto a constante).\n\nPor otro lado, desde Java 16+, **`record`** simplifica las clases portadoras de datos inmutables:\n```java\nrecord Punto(int x, int y) {}\n```\nCon esa única línea, `javac` genera automáticamente campos `private final`, constructor canónico, métodos accesores (`p.x()`, `p.y()`, **sin** prefijo `get`), `equals()`, `hashCode()` y `toString()` (`Punto[x=3, y=4]`). Si necesitas validar argumentos antes de guardarlos, usa un **constructor compacto** (`public Punto { if (x < 0) throw new IllegalArgumentException(...); }`), que asigna los campos automáticamente al finalizar. También puedes añadir métodos propios dentro de un `record`.",
        "comparison": "- **`record` vs `class` tradicional**: usa `record` para portadores de datos inmutables (coordenadas, respuestas, configuraciones); usa `class` cuando necesites estado mutable o herencia (`record` es implícitamente `final` y no puede extender clases).\n- **Accesores en `record`**: se llaman `persona.nombre()`, no `persona.getNombre()`.\n- **Error común**: declarar `public` el constructor de un `enum` (solo puede ser `private` o sin modificador) o intentar cambiar campos dentro de un `record` después de construirlo.",
        "instructions": "Declara un enum con dos estados e imprime el estado seleccionado.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "ACTIVO",
        "examples": [
          {
            "id": "java-u6-l3-ejemplo-1",
            "title": "Usar un enum",
            "explanation": "Usa `Estado.ACTIVO`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    enum Estado { ACTIVO, PAUSADO }\n    Estado estado = Estado.ACTIVO;\n    System.out.println(estado);\n  }\n}",
            "expectedOutput": "ACTIVO"
          },
          {
            "id": "java-u6-l3-ejemplo-2",
            "title": "Enum con campo",
            "explanation": "Declara constructor y getter dentro del enum.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    enum Nivel { BAJO(1), ALTO(3); final int codigo; Nivel(int c){codigo=c;} int codigo(){return codigo;} }\n    System.out.println(Nivel.ALTO.codigo());\n  }\n}",
            "expectedOutput": "3"
          }
        ],
        "exercises": [
          {
            "title": "Usar un enum",
            "prompt": "Declara un enum con dos estados e imprime el estado seleccionado.",
            "hint": "Usa `Estado.ACTIVO`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "enum Estado { ACTIVO, PAUSADO }\npublic class Main { public static void main(String[] args){Estado estado=Estado.ACTIVO;System.out.println(estado);} }",
            "expectedOutput": "ACTIVO",
            "id": "java-u6-l3-ex1"
          },
          {
            "title": "Enum con campo",
            "prompt": "Asocia un código numérico a cada valor del enum.",
            "hint": "Declara constructor y getter dentro del enum.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "enum Nivel { BAJO(1), ALTO(3); final int codigo; Nivel(int c){codigo=c;} int codigo(){return codigo;} }\npublic class Main { public static void main(String[] args){System.out.println(Nivel.ALTO.codigo());} }",
            "expectedOutput": "3",
            "id": "java-u6-l3-ex2"
          },
          {
            "title": "Crear un record",
            "prompt": "Define un record Punto y accede a sus componentes.",
            "hint": "Los records generan métodos de acceso.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    record Punto(int x,int y) {}\n    Punto p = new Punto(3, 4);\n    System.out.println(p.x() + \",\" + p.y());\n  }\n}",
            "expectedOutput": "3,4",
            "id": "java-u6-l3-ex3"
          },
          {
            "title": "Integrar enum y record",
            "prompt": "Guarda un estado en un record y presenta el nombre y código.",
            "hint": "Un record puede recibir un enum como componente.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "enum Estado { LISTO, EN_CURSO }\nrecord Tarea(String nombre, Estado estado) {}\npublic class Main { public static void main(String[] args){Tarea t=new Tarea(\"Informe\",Estado.LISTO);System.out.println(t.nombre()+\":\"+t.estado());} }",
            "expectedOutput": "Informe:LISTO",
            "id": "java-u6-l3-ex4"
          }
        ]
      }
    },
    {
      "title": "Lectura y escritura de archivos con `FileWriter`, `FileReader`, `BufferedReader` y `Scanner`",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Crear, sobrescribir, anexar y leer archivos de texto relativos dentro del `workspace` temporal de ejecución usando `FileWriter`, `FileReader`, `BufferedReader` y `Scanner(new File(...))`, protegiendo cada flujo con `try-with-resources` y manejando `FileNotFoundException` e `IOException`. En generación de bitácoras, exportación de reportes CSV y lectura de archivos de configuración o lotes numéricos, los flujos E/S bien cerrados evitan pérdida de datos por búferes sin vaciar.",
        "theory": "En el entorno de ejecución de CodeNexus (`worker.py`), cada compilación y corrida ocurre dentro de un directorio de trabajo (`workspace`) temporal y aislado. Allí puedes crear y leer **archivos con rutas relativas** (como `\"registro.txt\"` o `\"datos.txt\"`), mientras que la lectura interactiva por consola (`Scanner(System.in)`) y las rutas absolutas externas siguen estrictamente prohibidas.\n\nJava ofrece clases complementarias en `java.io` y `java.util` para texto:\n1. **Escritura con `FileWriter`**:\n   - `new FileWriter(\"registro.txt\")` crea el archivo o **sobrescribe** su contenido si ya existe.\n   - `new FileWriter(\"registro.txt\", true)` abre el archivo en modo **anexado (*append*)**, escribiendo al final sin borrar lo anterior.\n   - Sus métodos `.write(\"texto\\n\")` pueden lanzar la excepción *checked* `IOException`.\n2. **Lectura línea a línea con `BufferedReader(new FileReader(...))`**:\n   - `FileReader` lee caracteres del archivo y `BufferedReader` añade un búfer eficiente con el método `.readLine()`, que devuelve la siguiente línea sin el salto final, o `null` al alcanzar el fin del archivo (`while ((linea = br.readLine()) != null)`).\n3. **Lectura por tokens y tipos con `new Scanner(new File(...))`**:\n   - `Scanner` sobre un `File` permite recorrer líneas (`.hasNextLine()` / `.nextLine()`) o extraer enteros y palabras directamente (`.hasNextInt()` / `.nextInt()`, `.hasNext()` / `.next()`). Su constructor lanza `FileNotFoundException` (subclase de `IOException`) si el archivo no existe.\n\nDebido a que todas estas clases implementan `AutoCloseable`, **siempre** deben declararse dentro de `try (...)` (*try-with-resources*) para vaciar el búfer (`flush`) y liberar el descriptor del archivo automáticamente al salir del bloque.",
        "comparison": "- **`BufferedReader` + `FileReader` vs `Scanner(new File(...))`**: `BufferedReader` es más rápido y sencillo cuando solo necesitas leer líneas completas de texto con `readLine()`; `Scanner(new File(...))` resulta más cómodo cuando necesitas separar palabras y parsear números (`hasNextInt()` / `nextInt()`) directamente.\n- **`FileWriter(\"f.txt\")` vs `FileWriter(\"f.txt\", true)`**: omitir el segundo argumento `true` borra el contenido previo del archivo al abrirlo.\n- **Error común**: usar `Scanner(System.in)` dentro del sandbox (prohibido: bloquea esperando entrada interactiva) en lugar de escribir primero un archivo en el `workspace` y leerlo con `new Scanner(new File(...))`.\n- **Error común**: llamar a `sc.nextInt()` sin verificar antes `sc.hasNextInt()`, o escribir un archivo sin cerrarlo con `try-with-resources`, dejando el búfer sin volcar a disco antes de leerlo.",
        "instructions": "Escribe un texto en un archivo relativo y vuelve a leerlo con FileReader.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "Java archivos",
        "examples": [
          {
            "id": "java-u6-l4-ejemplo-1",
            "title": "Escribir y leer con FileWriter",
            "explanation": "Usa try-with-resources para ambos recursos.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.FileWriter writer = new java.io.FileWriter(\"nota.txt\")) { writer.write(\"Java archivos\"); } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n    try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.FileReader(\"nota.txt\"))) { System.out.println(reader.readLine()); } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n  }\n}",
            "expectedOutput": "Java archivos"
          },
          {
            "id": "java-u6-l4-ejemplo-2",
            "title": "Leer líneas con BufferedReader",
            "explanation": "Usa `readLine()` hasta que devuelva null.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.FileWriter writer = new java.io.FileWriter(\"lineas.txt\")) { writer.write(\"uno\\ndos\"); } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n    int count = 0;\n    try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.FileReader(\"lineas.txt\"))) { while (reader.readLine() != null) count++; } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n    System.out.println(count);\n  }\n}",
            "expectedOutput": "2"
          }
        ],
        "exercises": [
          {
            "title": "Escribir y leer con FileWriter",
            "prompt": "Escribe un texto en un archivo relativo y vuelve a leerlo con FileReader.",
            "hint": "Usa try-with-resources para ambos recursos.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.FileWriter writer = new java.io.FileWriter(\"nota.txt\")) { writer.write(\"Java archivos\"); } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n    try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.FileReader(\"nota.txt\"))) { System.out.println(reader.readLine()); } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n  }\n}",
            "expectedOutput": "Java archivos",
            "id": "java-u6-l4-ex1"
          },
          {
            "title": "Leer líneas con BufferedReader",
            "prompt": "Escribe dos líneas y cuéntalas al leer el archivo.",
            "hint": "Usa `readLine()` hasta que devuelva null.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.FileWriter writer = new java.io.FileWriter(\"lineas.txt\")) { writer.write(\"uno\\ndos\"); } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n    int count = 0;\n    try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.FileReader(\"lineas.txt\"))) { while (reader.readLine() != null) count++; } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n    System.out.println(count);\n  }\n}",
            "expectedOutput": "2",
            "id": "java-u6-l4-ex2"
          },
          {
            "title": "Leer tokens con Scanner",
            "prompt": "Escribe tres enteros y léelos con Scanner construido desde File.",
            "hint": "Usa `hasNextInt()` y suma cada entero.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.FileWriter writer = new java.io.FileWriter(\"datos.txt\")) { writer.write(\"4 7 9\"); } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n    int sum = 0;\n    try (java.util.Scanner scanner = new java.util.Scanner(new java.io.File(\"datos.txt\"))) { while (scanner.hasNextInt()) sum += scanner.nextInt(); } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n    System.out.println(sum);\n  }\n}",
            "expectedOutput": "20",
            "id": "java-u6-l4-ex3"
          },
          {
            "title": "Integrar escritura y lectura segura",
            "prompt": "Guarda una etiqueta, léela con BufferedReader y presenta su longitud.",
            "hint": "FileWriter escribe; BufferedReader lee dentro de recursos cerrados.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.FileWriter writer = new java.io.FileWriter(\"estado.txt\")) { writer.write(\"operativo\"); } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n    try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.FileReader(\"estado.txt\"))) { String line = reader.readLine(); System.out.println(line + \":\" + line.length()); } catch (java.io.IOException ex) { throw new RuntimeException(ex); }\n  }\n}",
            "expectedOutput": "operativo:9",
            "id": "java-u6-l4-ex4"
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Examen Unidad 6",
    "description": "Evaluación teórica y práctica de la unidad 6. Aprobar desbloquea la siguiente unidad y otorga XP.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "java-u6-q1",
        "prompt": "¿Qué diferencia a una excepción que hereda de `Exception` (sin ser `RuntimeException`) frente a una que hereda de `RuntimeException`?",
        "options": [
          "La primera es *checked* y el compilador obliga a capturarla o declararla con `throws`; la segunda es *unchecked*.",
          "La primera nunca puede incluir un mensaje con `super(mensaje)`.",
          "La segunda solo puede lanzarse dentro de bloques `finally`.",
          "La primera detiene el compilador `javac` antes de generar el código."
        ],
        "correctIndex": 0,
        "explanation": "Las excepciones *checked* obligan a declararse o manejarse explícitamente en compilación, mientras las *unchecked* (`RuntimeException`) no requieren `throws`."
      },
      {
        "id": "java-u6-q2",
        "prompt": "¿Qué salida produce el siguiente código?",
        "options": [
          "Solo `Fuera`.",
          "`Fin` y luego `Fuera`.",
          "`Fuera` y luego `Fin`.",
          "Error de compilación porque falta `catch (Exception)`."
        ],
        "correctIndex": 2,
        "explanation": "Primero se ejecuta el bloque `catch` coincidente (`Fuera`) y después se ejecuta invariablemente `finally` (`Fin`).",
        "codeSnippet": "try {\n    int[] v = {1, 2};\n    System.out.println(v[5]);\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println(\"Fuera\");\n} finally {\n    System.out.println(\"Fin\");\n}"
      },
      {
        "id": "java-u6-q3",
        "prompt": "En `try (Recurso x = new Recurso(\"X\"); Recurso y = new Recurso(\"Y\")) { ... }`, ¿en qué orden se invoca `close()`?",
        "options": [
          "Primero `x.close()` y luego `y.close()`.",
          "Primero `y.close()` y luego `x.close()`, antes de entrar a cualquier `catch`.",
          "Solo se cierra `y` si no ocurre ninguna excepción.",
          "Después de ejecutar el bloque `catch` externo."
        ],
        "correctIndex": 1,
        "explanation": "`try-with-resources` cierra los recursos en orden inverso al de su declaración (LIFO) y lo hace antes de pasar a `catch` o `finally`."
      },
      {
        "id": "java-u6-q4",
        "prompt": "¿Cuál es la regla de visibilidad del constructor de un `enum` en Java?",
        "options": [
          "Debe ser `public` para poder crear constantes desde `main`.",
          "Un `enum` no puede tener constructores ni atributos.",
          "Siempre es `private` (implícita o explícitamente), pues sus instancias fijas se crean solo dentro del `enum`.",
          "Debe llevar `static` delante del nombre del `enum`."
        ],
        "correctIndex": 2,
        "explanation": "No es válido instanciar un `enum` con `new` desde fuera; sus constantes se construyen únicamente dentro de su definición."
      },
      {
        "id": "java-u6-q5",
        "prompt": "Dado `record Libro(String titulo, int anio) {}`, ¿cómo se accede al título de una instancia `l` y qué genera `equals`?",
        "options": [
          "`l.getTitulo()`, y `equals` compara únicamente referencias de memoria.",
          "`l.titulo` directamente como campo público, y `equals` no existe.",
          "`l.titulo()`, y `equals` compara todos sus componentes (`titulo` y `anio`) por valor.",
          "`Libro.titulo(l)`, y solo funciona si implementa `Comparable`."
        ],
        "correctIndex": 2,
        "explanation": "Los `record` generan métodos accesores con el mismo nombre del componente (`l.titulo()`) e implementan `equals`/`hashCode`/`toString` basados en valor."
      },
      {
        "id": "java-u6-q6",
        "prompt": "Dentro del `workspace` temporal de CodeNexus, ¿qué diferencia práctica existe entre leer un archivo relativo con `BufferedReader(new FileReader(\"datos.txt\"))` frente a `new Scanner(new File(\"datos.txt\"))`?",
        "options": [
          "`BufferedReader` solo funciona si se abre antes `Scanner(System.in)`.",
          "`Scanner(new File(...))` no implementa `AutoCloseable` y no puede usarse en `try-with-resources`.",
          "`FileReader` sobrescribe automáticamente el archivo al abrirlo.",
          "`BufferedReader` está optimizado para leer líneas completas con `.readLine()` hasta `null`, mientras que `Scanner(new File(...))` facilita dividir tokens y leer tipos directamente con `.hasNextInt()` / `.nextInt()`."
        ],
        "correctIndex": 3,
        "explanation": "Ambos implementan `AutoCloseable` y deben usarse con `try-with-resources`; `BufferedReader` destaca leyendo líneas crudas y `Scanner` parseando tokens tipados desde archivos (manteniendo prohibido `Scanner(System.in)`)."
      },
      {
        "id": "java-u6-q7",
        "prompt": "¿Qué ocurre al ejecutar `new FileWriter(\"registro.txt\")` sin segundo parámetro si `\"registro.txt\"` ya existía en el `workspace`, y qué relación existe entre `FileNotFoundException` e `IOException`?",
        "options": [
          "Sobrescribe el archivo existente (para anexar al final se usa `new FileWriter(\"registro.txt\", true)`), y `FileNotFoundException` es subclase de `IOException`, por lo que debe capturarse antes si se separan los bloques `catch`.",
          "Siempre anexa al final sin borrar contenido, y `IOException` hereda de `RuntimeException`.",
          "Lanza `FileNotFoundException` automáticamente si el archivo ya existía.",
          "Mantiene el búfer abierto indefinidamente sin permitir `try-with-resources`."
        ],
        "correctIndex": 0,
        "explanation": "`FileWriter(ruta)` trunca/sobrescribe por defecto y `FileWriter(ruta, true)` anexa al final; como `FileNotFoundException extends IOException`, debe ir antes que `catch (IOException e)`."
      }
    ],
    "practicalTasks": [
      {
        "id": "java-u6-exam-practica-1",
        "title": "Crear una excepción propia",
        "prompt": "Define y lanza una excepción propia para un valor negativo.",
        "hint": "Extiende IllegalArgumentException.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "negativo",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class SaldoInvalido extends IllegalArgumentException { SaldoInvalido() { super(\"negativo\"); } }\n    try { if (-1 < 0) throw new SaldoInvalido(); } catch (SaldoInvalido ex) { System.out.println(ex.getMessage()); }\n  }\n}"
      },
      {
        "id": "java-u6-exam-practica-2",
        "title": "Completar un bloque de recursos",
        "prompt": "Lee de forma segura un texto multilínea y muestra su última línea.",
        "hint": "El recurso se cierra al salir del try.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "dos",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.StringReader(\"uno\\ndos\"))) { reader.readLine(); System.out.println(reader.readLine()); } catch (java.io.IOException ex) { System.out.println(\"error\"); }\n  }\n}"
      },
      {
        "id": "java-u6-exam-practica-3",
        "title": "Crear un record",
        "prompt": "Define un record Punto y accede a sus componentes.",
        "hint": "Los records generan métodos de acceso.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "3,4",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    record Punto(int x,int y) {}\n    Punto p = new Punto(3, 4);\n    System.out.println(p.x() + \",\" + p.y());\n  }\n}"
      }
    ]
  }
};
