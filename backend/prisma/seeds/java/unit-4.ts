import type { SectionSeed } from '../types';

export const unit4: SectionSeed = {
  "concept": {
    "slug": "poo-en-java",
    "previousSlugs": [
      "java-object-blueprints"
    ],
    "title": "Programación Orientada a Objetos sólida",
    "description": "Contenidos de Programación Orientada a Objetos sólida con teoría, ejemplos y práctica guiada.",
    "orderIndex": 4
  },
  "lessons": [
    {
      "title": "Clases, objetos, constructores y encapsulación",
      "previousTitles": [
        "Definir una clase y una referencia",
        "Esquemas de Clases",
        "Crear una instancia con new",
        "Instanciación de Objetos",
        "Inicializar un objeto con un constructor",
        "Protocolos de Constructores",
        "Mantener estado independiente en objetos",
        "Mutación de Estado",
        "Definir una clase y crear una instancia",
        "Ensamblador de Drones",
        "Crear y consultar una instancia",
        "Quiz de Matriz de Referencia"
      ],
      "type": "INTRO",
      "xpReward": 30,
      "content": {
        "context": "Modelar entidades del dominio mediante clases, crear instancias independientes con `new`, inicializar invariantes en constructores usando `this` y proteger el estado interno con atributos `private` y getters/setters validados. En cuentas bancarias, usuarios o inventarios, la encapsulación impide estados imposibles como saldos negativos o nombres vacíos.",
        "theory": "Una **clase** es el plano que define qué datos (**atributos** o campos) y qué comportamientos (**métodos**) tendrá cada objeto. Al declarar `Cuenta c;` solo creas una variable de referencia (inicialmente sin objeto o `null`); es el operador `new Cuenta(...)` el que reserva memoria en el *heap*, ejecuta el **constructor** y devuelve la referencia al objeto concreto. Cada instancia conserva su propio estado independiente en sus campos de instancia.\n\nUn **constructor** tiene exactamente el mismo nombre que la clase, no declara tipo de retorno (ni siquiera `void`) y permite recibir parámetros para inicializar el objeto en un estado válido desde su nacimiento. Cuando el parámetro tiene el mismo nombre que el atributo (ej. `saldo`), la palabra clave `this` distingue al atributo del objeto actual (`this.saldo = saldo;`).\n\nLa **encapsulación** consiste en marcar los atributos como `private` para ocultar su representación interna y exponer únicamente métodos `public` o de paquete controlados (*getters* para leer y *setters* o métodos de negocio para modificar tras validar reglas). Así garantizas que nadie desde fuera escriba `cuenta.saldo = -500;` saltándose las validaciones.\n\n*(Nota de sandbox: en un único archivo `Main.java`, solo `Main` lleva `public`; tus clases auxiliares van como `class Cuenta { ... }` en el mismo archivo).*",
        "comparison": "- **Atributos `public` vs `private` + métodos**: exponer campos públicos rompe los invariantes de la clase; encapsular con `private` permite validar cambios en un único lugar.\n- **Error común**: escribir `void Cuenta(...)` convierte al constructor en un método común y hace que `new Cuenta(...)` deje de invocarlo.\n- **Error común**: olvidar `this.campo = campo;` y escribir `campo = campo;` asignando el parámetro sobre sí mismo mientras el atributo queda en `0` o `null`.",
        "instructions": "Define a class with a field, instantiate it, and print the field.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Create an instance\n  }\n}",
        "expectedOutput": "Gold\n",
        "examples": [
          {
            "id": "java-u4-l1-ejemplo-1",
            "title": "Crear una instancia",
            "explanation": "Define una clase con un campo, crea una instancia e imprime el campo.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    class Badge { String label = \"Gold\"; }\n    Badge badge = new Badge();\n    System.out.println(badge.label);\n  }\n}",
            "expectedOutput": "Gold\n"
          },
          {
            "id": "java-u4-l1-ejemplo-2",
            "title": "Inicializar con un constructor",
            "explanation": "Crea un constructor para Device que guarde el modelo y luego imprímelo.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    class Device { String model; Device(String model) { this.model = model; } }\n    Device d = new Device(\"K2\");\n    System.out.println(d.model);\n  }\n}",
            "expectedOutput": "K2\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u4-l1-ex1",
            "title": "Crear una instancia",
            "prompt": "Define una clase con un campo, crea una instancia e imprime el campo.",
            "hint": "Usa new para crear el objeto.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Create an instance\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Badge { String label = \"Gold\"; }\n    Badge badge = new Badge();\n    System.out.println(badge.label);\n  }\n}",
            "expectedOutput": "Gold\n"
          },
          {
            "id": "java-u4-l1-ex2",
            "title": "Inicializar con un constructor",
            "prompt": "Crea un constructor para Device que guarde el modelo y luego imprímelo.",
            "hint": "El nombre del constructor coincide con el de la clase.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Initialize with a constructor\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Device { String model; Device(String model) { this.model = model; } }\n    Device d = new Device(\"K2\");\n    System.out.println(d.model);\n  }\n}",
            "expectedOutput": "K2\n"
          },
          {
            "id": "java-u4-l1-ex3",
            "title": "Mantener separado el estado de los objetos",
            "prompt": "Crea dos contadores con valores distintos e imprime ambos.",
            "hint": "Cada instancia tiene su propio valor de campo.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Keep object state separate\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Counter { int value; Counter(int value) { this.value = value; } }\n    Counter a = new Counter(2); Counter b = new Counter(7);\n    System.out.println(a.value + \",\" + b.value);\n  }\n}",
            "expectedOutput": "2,7\n"
          },
          {
            "id": "java-u4-l1-ex4",
            "title": "Encapsular una lectura",
            "prompt": "Guarda una lectura privada y expónla mediante un getter.",
            "hint": "Mantén privado el campo y devuélvelo desde un método.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Encapsulate a reading\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Meter { private int reading; Meter(int r) { reading = r; } int getReading() { return reading; } }\n    System.out.println(new Meter(36).getReading());\n  }\n}",
            "expectedOutput": "36\n"
          }
        ]
      }
    },
    {
      "title": "Miembros `static`, `final` y composición entre clases",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 35,
      "content": {
        "context": "Distinguir estado y métodos compartidos de clase (`static`) de atributos propios de cada objeto, definir atributos `final` inmutables tras el constructor y conectar clases mediante **composición** (relación «tiene-un»). En sistemas de pedidos, facturas con líneas o motores con componentes intercambiables, la composición modela colaboraciones reales sin acoplamientos rígidos.",
        "theory": "Un miembro **`static`** pertenece a la **clase** en su conjunto, no a una instancia particular. Por ejemplo, `private static int totalCreados = 0;` existe una sola vez en memoria compartida entre todos los objetos de esa clase, ideal para contadores globales o constantes de clase `static final` (como `static final double IGV = 0.18;`). De igual modo, un método `static` (como `Ticket.getTotalCreados()`) se invoca sobre el nombre de la clase y **no puede** acceder a atributos de instancia ni usar `this`, porque no opera sobre un objeto específico.\n\nUn atributo de instancia **`final`** (ej. `private final int id;`) solo puede asignarse una única vez, ya sea en su declaración o dentro de **cada constructor**; una vez construido el objeto, ese campo no puede reasignarse.\n\nLa **composición** ocurre cuando una clase contiene como atributo una referencia a otro objeto (relación *has-a* o «tiene-un»): por ejemplo, un `Pedido` *tiene un* `Cliente` o una `Computadora` *tiene un* `Procesador`. La clase contenedora delega tareas concretas en sus componentes internos, manteniendo piezas pequeñas, enfocadas y fáciles de probar o sustituir.",
        "comparison": "- **Atributo de instancia vs `static`**: el nombre de un cliente es propio de cada objeto (instancia); el número correlativo siguiente o una tarifa global pertenece a la clase (`static`).\n- **`final` en objeto vs inmutabilidad total**: `private final Cliente cliente;` impide cambiar *qué* `Cliente` apunta la referencia, pero si `Cliente` tiene setters mutables su estado interno sí podría cambiar.\n- **Error común**: intentar leer `this.nombre` desde un método `static`, lo que provoca error de compilación (`non-static variable cannot be referenced from a static context`).",
        "instructions": "Define a class with a field, instantiate it, and print the field.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Create an instance\n  }\n}",
        "expectedOutput": "Gold\n",
        "examples": [
          {
            "id": "java-u4-l2-ejemplo-1",
            "title": "Crear una instancia",
            "explanation": "Define una clase con un campo, crea una instancia e imprime el campo.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    class Badge { String label = \"Gold\"; }\n    Badge badge = new Badge();\n    System.out.println(badge.label);\n  }\n}",
            "expectedOutput": "Gold\n"
          },
          {
            "id": "java-u4-l2-ejemplo-2",
            "title": "Inicializar con un constructor",
            "explanation": "Crea un constructor para Device que guarde el modelo y luego imprímelo.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    class Device { String model; Device(String model) { this.model = model; } }\n    Device d = new Device(\"K2\");\n    System.out.println(d.model);\n  }\n}",
            "expectedOutput": "K2\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u4-l2-ex1",
            "title": "Crear una instancia",
            "prompt": "Define una clase con un campo, crea una instancia e imprime el campo.",
            "hint": "Usa new para crear el objeto.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Create an instance\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Badge { String label = \"Gold\"; }\n    Badge badge = new Badge();\n    System.out.println(badge.label);\n  }\n}",
            "expectedOutput": "Gold\n"
          },
          {
            "id": "java-u4-l2-ex2",
            "title": "Inicializar con un constructor",
            "prompt": "Crea un constructor para Device que guarde el modelo y luego imprímelo.",
            "hint": "El nombre del constructor coincide con el de la clase.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Initialize with a constructor\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Device { String model; Device(String model) { this.model = model; } }\n    Device d = new Device(\"K2\");\n    System.out.println(d.model);\n  }\n}",
            "expectedOutput": "K2\n"
          },
          {
            "id": "java-u4-l2-ex3",
            "title": "Mantener separado el estado de los objetos",
            "prompt": "Crea dos contadores con valores distintos e imprime ambos.",
            "hint": "Cada instancia tiene su propio valor de campo.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Keep object state separate\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Counter { int value; Counter(int value) { this.value = value; } }\n    Counter a = new Counter(2); Counter b = new Counter(7);\n    System.out.println(a.value + \",\" + b.value);\n  }\n}",
            "expectedOutput": "2,7\n"
          },
          {
            "id": "java-u4-l2-ex4",
            "title": "Encapsular una lectura",
            "prompt": "Guarda una lectura privada y expónla mediante un getter.",
            "hint": "Mantén privado el campo y devuélvelo desde un método.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Encapsulate a reading\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Meter { private int reading; Meter(int r) { reading = r; } int getReading() { return reading; } }\n    System.out.println(new Meter(36).getReading());\n  }\n}",
            "expectedOutput": "36\n"
          }
        ]
      }
    },
    {
      "title": "Herencia, `super` y `@Override`",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 35,
      "content": {
        "context": "Construir jerarquías de clases limpias mediante `extends`, invocar constructores y métodos de la clase base con `super`, sobrescribir comportamiento con `@Override` y aplicar criterio arquitectónico para preferir composición cuando no existe una verdadera relación «es-un».",
        "theory": "La **herencia** permite que una subclase extienda a una superclase mediante `class Gerente extends Empleado`, heredando sus atributos y métodos accesibles (`public`, paquete o `protected`). Java admite **herencia simple de clases** (cada clase extiende directamente de una sola clase, y todas descienden implícitamente de `java.lang.Object`).\n\nDos herramientas esenciales en herencia son:\n1. **`super(...)`**: dentro del constructor de la subclase, la primera línea puede llamar a `super(argumentos)` para delegar la inicialización de los campos de la superclase. También puedes usar `super.metodo()` cuando deseas invocar la implementación original del padre antes o después de añadir comportamiento en el hijo.\n2. **`@Override`**: anotación recomendada siempre que sobrescribas un método heredado (como `calcularPago()` o `toString()`). Si cometes un error tipográfico en el nombre o en los parámetros, `javac` avisará inmediatamente en lugar de crear un método distinto por accidente.\n\nRecuerda el principio de diseño **«prefiere composición sobre herencia»**: usa herencia solo cuando se cumpla estrictamente la relación «es-un» (un `Perro` *es un* `Animal`, un `Gerente` *es un* `Empleado`) y la subclase pueda sustituir al padre sin sorpresas. Si un `Pedido` solo necesita usar un `Descuento`, usa composición.",
        "comparison": "- **Herencia («es-un») vs Composición («tiene-un»)**: heredar solo por reutilizar dos líneas de código acopla fuertemente las clases; la composición mantiene límites limpios.\n- **Sobrescritura (`@Override`) vs Sobrecarga**: sobrescribir mantiene exactamente la misma firma en la subclase; sobrecargar cambia los parámetros.\n- **Error común**: olvidar llamar a `super(...)` cuando la superclase no tiene constructor sin argumentos, o colocar otra instrucción antes de `super(...)` en el constructor hijo.",
        "instructions": "Define a class with a field, instantiate it, and print the field.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Create an instance\n  }\n}",
        "expectedOutput": "Gold\n",
        "examples": [
          {
            "id": "java-u4-l3-ejemplo-1",
            "title": "Crear una instancia",
            "explanation": "Define una clase con un campo, crea una instancia e imprime el campo.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    class Badge { String label = \"Gold\"; }\n    Badge badge = new Badge();\n    System.out.println(badge.label);\n  }\n}",
            "expectedOutput": "Gold\n"
          },
          {
            "id": "java-u4-l3-ejemplo-2",
            "title": "Inicializar con un constructor",
            "explanation": "Crea un constructor para Device que guarde el modelo y luego imprímelo.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    class Device { String model; Device(String model) { this.model = model; } }\n    Device d = new Device(\"K2\");\n    System.out.println(d.model);\n  }\n}",
            "expectedOutput": "K2\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u4-l3-ex1",
            "title": "Crear una instancia",
            "prompt": "Define una clase con un campo, crea una instancia e imprime el campo.",
            "hint": "Usa new para crear el objeto.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Create an instance\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Badge { String label = \"Gold\"; }\n    Badge badge = new Badge();\n    System.out.println(badge.label);\n  }\n}",
            "expectedOutput": "Gold\n"
          },
          {
            "id": "java-u4-l3-ex2",
            "title": "Inicializar con un constructor",
            "prompt": "Crea un constructor para Device que guarde el modelo y luego imprímelo.",
            "hint": "El nombre del constructor coincide con el de la clase.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Initialize with a constructor\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Device { String model; Device(String model) { this.model = model; } }\n    Device d = new Device(\"K2\");\n    System.out.println(d.model);\n  }\n}",
            "expectedOutput": "K2\n"
          },
          {
            "id": "java-u4-l3-ex3",
            "title": "Mantener separado el estado de los objetos",
            "prompt": "Crea dos contadores con valores distintos e imprime ambos.",
            "hint": "Cada instancia tiene su propio valor de campo.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Keep object state separate\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Counter { int value; Counter(int value) { this.value = value; } }\n    Counter a = new Counter(2); Counter b = new Counter(7);\n    System.out.println(a.value + \",\" + b.value);\n  }\n}",
            "expectedOutput": "2,7\n"
          },
          {
            "id": "java-u4-l3-ex4",
            "title": "Encapsular una lectura",
            "prompt": "Guarda una lectura privada y expónla mediante un getter.",
            "hint": "Mantén privado el campo y devuélvelo desde un método.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Encapsulate a reading\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Meter { private int reading; Meter(int r) { reading = r; } int getReading() { return reading; } }\n    System.out.println(new Meter(36).getReading());\n  }\n}",
            "expectedOutput": "36\n"
          }
        ]
      }
    },
    {
      "title": "Polimorfismo dinámico, clases `abstract` e `interface`",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Escribir código desacoplado capaz de tratar distintos objetos bajo un mismo contrato mediante polimorfismo en tiempo de ejecución, clases `abstract` y contratos `interface` (incluyendo métodos `default`). En pasarelas de pago, exportadores de reportes y sistemas de notificaciones, programar contra interfaces permite agregar nuevas implementaciones sin modificar el código cliente.",
        "theory": "El **polimorfismo dinámico** significa que una variable cuyo tipo estático es una superclase o interfaz (ej. `Figura f = new Circulo(3);`) invoca en tiempo de ejecución el método específico de la instancia real (`Circulo.area()`), no el del tipo declarado. Así puedes guardar objetos heterogéneos en un mismo arreglo `Figura[] figuras` y procesarlos uniformemente con un único bucle.\n\nJava ofrece dos herramientas para definir contratos polimórficos:\n1. **Clase `abstract`**: no puede instanciarse directamente con `new`, puede tener atributos de estado y constructores compartidos, y combina métodos concretos con métodos `abstract` (sin cuerpo) que toda subclase concreta **debe** implementar con `@Override`.\n2. **`interface`**: define un contrato puro de capacidades (`interface Notificador { void enviar(String msg); }`). Una clase puede implementar **múltiples** interfaces con `implements A, B` (a diferencia de `extends`, que solo permite una clase padre). Desde Java 8+, una interfaz también puede declarar métodos **`default`** con implementación común reutilizable (ej. `default void enviarConPrefijo(String msg)`).\n\n*(Recuerda que en un archivo `Main.java`, tanto `abstract class` como `interface` se declaran sin `public`).*",
        "comparison": "- **`abstract class` vs `interface`**: usa `abstract class` cuando distintas variantes comparten estado interno (`protected` / `private`) y una identidad común («es-un»); usa `interface` para capacidades transversales o contratos desacoplados («puede-hacer»).\n- **Error común**: intentar instanciar directamente `new Figura()` sobre una clase `abstract` o una `interface`, lo cual falla al compilar.\n- **Error común**: implementar un método de una interfaz olvidando que todos los métodos de interfaz son implícitamente `public` (si la clase lo implementa con visibilidad de paquete en lugar de `public`, `javac` rechazará reducir su visibilidad).",
        "instructions": "Define a class with a field, instantiate it, and print the field.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Create an instance\n  }\n}",
        "expectedOutput": "Gold\n",
        "examples": [
          {
            "id": "java-u4-l4-ejemplo-1",
            "title": "Crear una instancia",
            "explanation": "Define una clase con un campo, crea una instancia e imprime el campo.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    class Badge { String label = \"Gold\"; }\n    Badge badge = new Badge();\n    System.out.println(badge.label);\n  }\n}",
            "expectedOutput": "Gold\n"
          },
          {
            "id": "java-u4-l4-ejemplo-2",
            "title": "Inicializar con un constructor",
            "explanation": "Crea un constructor para Device que guarde el modelo y luego imprímelo.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    class Device { String model; Device(String model) { this.model = model; } }\n    Device d = new Device(\"K2\");\n    System.out.println(d.model);\n  }\n}",
            "expectedOutput": "K2\n"
          }
        ],
        "exercises": [
          {
            "id": "java-u4-l4-ex1",
            "title": "Crear una instancia",
            "prompt": "Define una clase con un campo, crea una instancia e imprime el campo.",
            "hint": "Usa new para crear el objeto.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Create an instance\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Badge { String label = \"Gold\"; }\n    Badge badge = new Badge();\n    System.out.println(badge.label);\n  }\n}",
            "expectedOutput": "Gold\n"
          },
          {
            "id": "java-u4-l4-ex2",
            "title": "Inicializar con un constructor",
            "prompt": "Crea un constructor para Device que guarde el modelo y luego imprímelo.",
            "hint": "El nombre del constructor coincide con el de la clase.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Initialize with a constructor\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Device { String model; Device(String model) { this.model = model; } }\n    Device d = new Device(\"K2\");\n    System.out.println(d.model);\n  }\n}",
            "expectedOutput": "K2\n"
          },
          {
            "id": "java-u4-l4-ex3",
            "title": "Mantener separado el estado de los objetos",
            "prompt": "Crea dos contadores con valores distintos e imprime ambos.",
            "hint": "Cada instancia tiene su propio valor de campo.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Keep object state separate\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Counter { int value; Counter(int value) { this.value = value; } }\n    Counter a = new Counter(2); Counter b = new Counter(7);\n    System.out.println(a.value + \",\" + b.value);\n  }\n}",
            "expectedOutput": "2,7\n"
          },
          {
            "id": "java-u4-l4-ex4",
            "title": "Encapsular una lectura",
            "prompt": "Guarda una lectura privada y expónla mediante un getter.",
            "hint": "Mantén privado el campo y devuélvelo desde un método.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Encapsulate a reading\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Meter { private int reading; Meter(int r) { reading = r; } int getReading() { return reading; } }\n    System.out.println(new Meter(36).getReading());\n  }\n}",
            "expectedOutput": "36\n"
          }
        ]
      }
    },
    {
      "title": "Contratos explícitos, múltiples interfaces y documentación Javadoc",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Componer múltiples capacidades en una misma clase mediante `implements InterfazA, InterfazB`, aprovechar métodos `static` y `default` dentro de interfaces (resolviendo colisiones explícitamente), aplicar diseño por contrato con `Objects.requireNonNull` y validaciones de invariantes, y documentar APIs limpias con comentarios **Javadoc** (`@param`, `@return`, `@throws`). En SDKs, librerías internas y servicios empresariales, un contrato claro evita ambigüedades antes de leer la implementación.",
        "theory": "Aunque en Java una clase solo puede heredar de una superclase (`extends`), sí puede implementar **múltiples interfaces** separadas por coma: `class Factura implements Auditable, Exportable`. Cada interfaz aporta un contrato independiente de capacidades.\n\nAdemás de métodos abstractos y métodos `default` (que pueden sobrescribirse en la clase), una `interface` moderna permite declarar **métodos `static`** utilitarios vinculados al propio contrato (por ejemplo `Auditable.formatearEtiqueta(codigo)`). A diferencia de los métodos `default`, los métodos `static` de una interfaz **no se heredan** en las clases implementadoras ni se invocan sobre una instancia: se llaman siempre como `NombreInterfaz.metodo(...)`. Si dos interfaces implementadas definen un método `default` con la misma firma, `javac` obliga a la clase a sobrescribirlo y elegir explícitamente con `InterfazA.super.metodo()`.\n\nPara que esos contratos sean confiables en ejecución se aplica **diseño por contrato**:\n- **Precondiciones**: se validan al inicio de constructores y métodos usando `java.util.Objects.requireNonNull(param, \"mensaje\")` (lanza `NullPointerException` si llega `null`) y comprobaciones explícitas con `IllegalArgumentException` (por ejemplo, montos `<= 0` o cadenas `.isBlank()`).\n- **Invariantes**: reglas internas que el objeto garantiza durante toda su vida tras construirse correctamente.\n\nFinalmente, la documentación oficial de contratos en Java se escribe con **Javadoc** (`/** ... */` justo antes de la clase o método), usando etiquetas estándar: `@param nombre descripcion`, `@return descripcion` y `@throws TipoExcepcion condicion`.",
        "comparison": "- **`default` vs `static` en `interface`**: `default` pertenece al contrato de instancia y puede heredarse o sobrescribirse con `@Override`; `static` actúa como utilidad auxiliar de la interfaz y solo se llama mediante `Interfaz.metodo()`.\n- **`Objects.requireNonNull` vs `if (x == null)` silencioso**: `Objects.requireNonNull` falla rápido (*fail-fast*) con mensaje claro, evitando que un `null` viaje oculto hasta explotar más tarde.\n- **Error común**: implementar dos interfaces que comparten un mismo método `default` sin sobrescribirlo en la clase produce error de compilación por ambigüedad.\n- **Error común**: escribir comentarios normales `/* ... */` o `//` en lugar de `/** ... */` para Javadoc (la herramienta `javadoc` y los IDEs solo procesan `/** ... */`).",
        "instructions": "Implementa dos interfaces y usa ambos métodos del mismo objeto.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "7:registro",
        "examples": [
          {
            "id": "java-u4-l5-ejemplo-1",
            "title": "Implementar dos contratos",
            "explanation": "Declara `implements Identificable, Exportable`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    interface Identificable { int id(); }\n    interface Exportable { String exportar(); }\n    class Registro implements Identificable, Exportable { public int id() { return 7; } public String exportar() { return \"registro\"; } }\n    Registro r = new Registro();\n    System.out.println(r.id() + \":\" + r.exportar());\n  }\n}",
            "expectedOutput": "7:registro"
          },
          {
            "id": "java-u4-l5-ejemplo-2",
            "title": "Validar el contrato",
            "explanation": "Comprueba el argumento antes de devolver.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    interface Escalable { int escalar(int valor); }\n    class Doble implements Escalable { public int escalar(int valor) { if (valor < 0) throw new IllegalArgumentException(); return valor * 2; } }\n    System.out.println(new Doble().escalar(6));\n  }\n}",
            "expectedOutput": "12"
          }
        ],
        "exercises": [
          {
            "title": "Implementar dos contratos",
            "prompt": "Implementa dos interfaces y usa ambos métodos del mismo objeto.",
            "hint": "Declara `implements Identificable, Exportable`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "interface Identificable { int id(); }\ninterface Exportable { String exportar(); }\nclass Registro implements Identificable, Exportable { public int id(){return 7;} public String exportar(){return \"registro\";} }\npublic class Main { public static void main(String[] args){ Registro r=new Registro(); System.out.println(r.id()+\":\"+r.exportar()); } }",
            "expectedOutput": "7:registro",
            "id": "java-u4-l5-ex1"
          },
          {
            "title": "Validar el contrato",
            "prompt": "Implementa un método de contrato que rechace valores negativos y calcula el doble.",
            "hint": "Comprueba el argumento antes de devolver.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "interface Escalable { int escalar(int valor); }\nclass Doble implements Escalable { public int escalar(int valor){if(valor<0)throw new IllegalArgumentException();return valor*2;} }\npublic class Main { public static void main(String[] args){System.out.println(new Doble().escalar(6));} }",
            "expectedOutput": "12",
            "id": "java-u4-l5-ex2"
          },
          {
            "title": "Documentar una API con Javadoc",
            "prompt": "Agrega Javadoc a una función pública que convierte minutos a segundos y muestra el resultado.",
            "hint": "Incluye `@param` y `@return` en el comentario Javadoc.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  /** Convierte minutos a segundos.\n   * @param minutos duración no negativa\n   * @return total de segundos\n   */\n  public static int aSegundos(int minutos){return minutos*60;}\n  public static void main(String[] args){System.out.println(aSegundos(3));}\n}",
            "expectedOutput": "180",
            "id": "java-u4-l5-ex3"
          },
          {
            "title": "Integrar interfaces y Javadoc",
            "prompt": "Crea una clase que implemente dos interfaces y documenta el contrato de una operación.",
            "hint": "Mantén los métodos públicos y sus firmas compatibles con las interfaces.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "interface Nombrable { String nombre(); }\ninterface Puntaje { int puntos(); }\nclass Jugador implements Nombrable, Puntaje { public String nombre(){return \"Ada\";} public int puntos(){return 9;} }\npublic class Main { public static void main(String[] args){Jugador j=new Jugador();System.out.println(j.nombre()+\" \"+j.puntos());} }",
            "expectedOutput": "Ada 9",
            "id": "java-u4-l5-ex4"
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Examen Unidad 4",
    "description": "Evaluación teórica y práctica de la unidad 4. Aprobar desbloquea la siguiente unidad y otorga XP.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "java-u4-q1",
        "prompt": "¿Cuál es el beneficio principal de declarar los atributos de una clase como `private` y validarlos en constructores o setters?",
        "options": [
          "Hace que la clase sea `static` automáticamente.",
          "Garantiza que los invariantes del objeto no puedan corromperse mediante asignaciones directas externas.",
          "Evita tener que usar la palabra clave `new`.",
          "Permite instanciar la clase sin escribir constructores."
        ],
        "correctIndex": 1,
        "explanation": "Ocultar los campos detrás de métodos controlados concentra las reglas de validez dentro de la clase."
      },
      {
        "id": "java-u4-q2",
        "prompt": "¿Qué afirmación describe correctamente a un método `static` dentro de una clase?",
        "options": [
          "Puede leer libremente `this.atributo` sin recibir ninguna instancia.",
          "Solo puede llamarse después de crear al menos dos objetos.",
          "Pertenece a la clase, se invoca como `Clase.metodo()` y no tiene acceso directo a `this`.",
          "Se ejecuta automáticamente antes del constructor en cada `new`."
        ],
        "correctIndex": 2,
        "explanation": "Un método `static` no está ligado a ninguna instancia particular, por lo que carece de referencia `this`."
      },
      {
        "id": "java-u4-q3",
        "prompt": "Una clase `Pedido` necesita calcular envíos usando distintas reglas de `TarifaEnvio`. ¿Por qué conviene más usar composición que hacer `class Pedido extends TarifaEnvio`?",
        "options": [
          "Porque un `Pedido` *tiene* una tarifa de envío, no *es* una tarifa; la composición evita acoplar jerarquías artificiales.",
          "Porque en Java las subclases no pueden tener atributos `private`.",
          "Porque `extends` solo funciona con tipos primitivos.",
          "Porque la composición elimina por completo la necesidad de constructores."
        ],
        "correctIndex": 0,
        "explanation": "La herencia debe modelar relaciones «es-un» genuinas; cuando una clase solo utiliza a otra («tiene-un»), la composición ofrece menor acoplamiento."
      },
      {
        "id": "java-u4-q4",
        "prompt": "¿Qué hace el compilador `javac` cuando marcas un método de una subclase con `@Override`?",
        "options": [
          "Impide que el método pueda invocar `super`.",
          "Convierte el método en `final` para que nadie más lo herede.",
          "Verifica en compilación que realmente coincida con un método heredado de la superclase o interfaz.",
          "Duplica automáticamente el método en todas las clases del paquete."
        ],
        "correctIndex": 2,
        "explanation": "`@Override` actúa como salvaguarda en tiempo de compilación frente a errores de nombre o firma al sobrescribir."
      },
      {
        "id": "java-u4-q5",
        "prompt": "¿Cuál es una ventaja exclusiva de `interface` frente a `abstract class` en Java?",
        "options": [
          "Puede tener atributos de instancia mutables y constructores con `new`.",
          "Una clase puede implementar múltiples interfaces simultáneamente, mientras que solo puede extender una clase.",
          "Sus métodos implementados no necesitan llevar `public`.",
          "Puede instanciarse directamente sin clases concretas."
        ],
        "correctIndex": 1,
        "explanation": "Java permite `implements InterfazA, InterfazB`, facilitando combinar múltiples capacidades desacopladas."
      },
      {
        "id": "java-u4-q6",
        "prompt": "Si `Animal a = new Gato();`, ¿qué versión de `a.sonido()` se ejecuta si ambas clases definen `sonido()`?",
        "options": [
          "La de `Animal`, porque ese es el tipo declarado de la variable `a`.",
          "Ambas versiones en orden alfabético.",
          "Ninguna; `javac` exige hacer casting explícito antes de llamar al método.",
          "La de `Gato`, porque Java despacha dinámicamente según el tipo real de la instancia en tiempo de ejecución."
        ],
        "correctIndex": 3,
        "explanation": "En llamadas de instancia no privadas, la JVM resuelve el método según el objeto real creado con `new`."
      },
      {
        "id": "java-u4-q7",
        "prompt": "Una clase `Reporte` implementa `Imprimible` y `Exportable`, y ambas interfaces declaran un método `default String encabezado()` con igual firma. ¿Cómo se resuelve correctamente el conflicto y cómo se invocaría un método `static String version()` definido en `Imprimible`?",
        "options": [
          "`Reporte` debe sobrescribir `encabezado()` usando `Imprimible.super.encabezado()` si desea reutilizarlo, y el método estático se llama como `Imprimible.version()`.",
          "`Reporte` hereda automáticamente el método `default` de la primera interfaz listada tras `implements`, y llama `reporte.version()`.",
          "Java prohíbe implementar dos interfaces que tengan métodos `default`.",
          "Basta marcar `Reporte` como `abstract` para que el compilador ignore la colisión y copie `version()` en la instancia."
        ],
        "correctIndex": 0,
        "explanation": "Ante colisión de métodos `default`, `javac` exige desambiguar sobrescribiendo el método con `Interfaz.super.metodo()`, y los métodos `static` de una interfaz pertenecen exclusivamente a la interfaz (`Interfaz.metodo()`)."
      },
      {
        "id": "java-u4-q8",
        "prompt": "¿Cuál es la combinación adecuada para expresar precondiciones en tiempo de ejecución y documentarlas en Javadoc?",
        "options": [
          "Usar comentarios `// nota interna` y devolver `null` en silencio si el parámetro es inválido.",
          "Declarar los campos como `public` para que el llamador los valide después de construir el objeto.",
          "Documentar únicamente con `@author` sin validar argumentos en el constructor.",
          "Validar nulos con `Objects.requireNonNull(arg, msg)` y rangos con `IllegalArgumentException`, documentando parámetros, retorno y excepciones con `/** ... @param ... @return ... @throws ... */`."
        ],
        "correctIndex": 3,
        "explanation": "El diseño por contrato falla rápido en el borde del constructor o método y mantiene alineada la documentación Javadoc (`@param`, `@return`, `@throws`) con el comportamiento garantizado."
      }
    ],
    "practicalTasks": [
      {
        "id": "java-u4-exam-practica-1",
        "title": "Mantener separado el estado de los objetos",
        "prompt": "Crea dos contadores con valores distintos e imprime ambos.",
        "hint": "Cada instancia tiene su propio valor de campo.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Keep object state separate\n  }\n}",
        "expectedOutput": "2,7\n",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Counter { int value; Counter(int value) { this.value = value; } }\n    Counter a = new Counter(2); Counter b = new Counter(7);\n    System.out.println(a.value + \",\" + b.value);\n  }\n}"
      },
      {
        "id": "java-u4-exam-practica-2",
        "title": "Encapsular una lectura",
        "prompt": "Guarda una lectura privada y expónla mediante un getter.",
        "hint": "Mantén privado el campo y devuélvelo desde un método.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Encapsulate a reading\n  }\n}",
        "expectedOutput": "36\n",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Meter { private int reading; Meter(int r) { reading = r; } int getReading() { return reading; } }\n    System.out.println(new Meter(36).getReading());\n  }\n}"
      },
      {
        "id": "java-u4-exam-practica-3",
        "title": "Mantener separado el estado de los objetos",
        "prompt": "Crea dos contadores con valores distintos e imprime ambos.",
        "hint": "Cada instancia tiene su propio valor de campo.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // TODO: Keep object state separate\n  }\n}",
        "expectedOutput": "2,7\n",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Counter { int value; Counter(int value) { this.value = value; } }\n    Counter a = new Counter(2); Counter b = new Counter(7);\n    System.out.println(a.value + \",\" + b.value);\n  }\n}"
      }
    ]
  }
};
