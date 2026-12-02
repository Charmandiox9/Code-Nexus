import type { SectionSeed } from '../types';

export const unit5: SectionSeed = {
  "concept": {
    "slug": "genericos-y-colecciones",
    "previousSlugs": [],
    "title": "Genéricos y Collections Framework",
    "description": "Contenidos de Genéricos y Collections Framework con teoría, ejemplos y práctica guiada.",
    "orderIndex": 5
  },
  "lessons": [
    {
      "title": "Clases y métodos genéricos `<T>`",
      "previousTitles": [],
      "type": "INTRO",
      "xpReward": 35,
      "content": {
        "context": "Parametrizar clases y métodos con tipos genéricos `<T>` para reutilizar lógica sin perder seguridad de tipos en compilación, comprender el rol de las clases envolventes (`Integer`, `Double`) frente a primitivos y aplicar restricciones simples con `<T extends ...>`. En contenedores, respuestas de API y utilidades de validación o comparación, los genéricos eliminan *castings* frágiles y errores en tiempo de ejecución.",
        "theory": "Antes de los genéricos, una caja reutilizable tenía que guardar `Object`, obligando a hacer *casting* manual al extraer el valor y exponiendo el programa a `ClassCastException` en ejecución. Con **genéricos**, declaras un parámetro de tipo entre ángulos: `class Caja<T>`. Al instanciar `new Caja<String>(\"Java\")` (o usando el operador diamante `new Caja<>(\"Java\")`), `javac` verifica en compilación que solo entren `String` y devuelve `String` directamente sin *casting*.\n\nLos genéricos en Java solo aceptan **tipos de referencia**, nunca primitivos (`int`, `double`). Por eso existen las **clases envolventes (*wrapper classes*)** como `Integer`, `Double` y `Boolean`. Java realiza conversión automática entre primitivo y envolvente (*autoboxing* de `int` a `Integer` y *unboxing* de `Integer` a `int`).\n\nTambién puedes definir **métodos genéricos** anteponiendo `<T>` antes del tipo de retorno (ej. `static <T> T primero(T[] arr)`). Cuando necesitas exigir capacidades concretas sobre `T` (por ejemplo comparar elementos o operar numéricamente), añades una **cota superior (*bounded type*)**: `<T extends Comparable<T>>` o `<T extends Number>`. Así, dentro del método puedes invocar `.doubleValue()` o `.compareTo(...)` con total seguridad de tipos.",
        "comparison": "- **`Caja<Object>` vs `Caja<T>`**: `Caja<Object>` permite mezclar tipos por accidente y falla tarde; `Caja<T>` detecta incompatibilidades en compilación.\n- **Primitivo vs Wrapper**: escribir `Caja<int>` es inválido en Java; usa `Caja<Integer>`. Además, compara envolventes grandes con `.equals()`, no con `==`, porque `Integer` es un objeto.\n- **Error común**: olvidar declarar `<T>` antes del tipo de retorno en un método estático genérico (`static T elegir(T a, T b)` falla; debe ser `static <T> T elegir(T a, T b)`).",
        "instructions": "Define una clase Box<T> que guarde y devuelva un valor de tipo T.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "8",
        "examples": [
          {
            "id": "java-u5-l1-ejemplo-1",
            "title": "Crear una caja genérica",
            "explanation": "Usa un campo `T valor` y un método `obtener()`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    class Box<T> { private T valor; Box(T valor) { this.valor = valor; } T obtener() { return valor; } }\n    System.out.println(new Box<Integer>(8).obtener());\n  }\n}",
            "expectedOutput": "8"
          },
          {
            "id": "java-u5-l1-ejemplo-2",
            "title": "Escribir un método genérico",
            "explanation": "Declara el método con `<T>` antes del tipo de retorno.",
            "code": "public class Main {\n  static <T> T primero(java.util.List<T> items){return items.get(0);}\n  public static void main(String[] args){System.out.println(primero(java.util.List.of(\"Java\",\"Rust\")));}\n}",
            "expectedOutput": "Java"
          }
        ],
        "exercises": [
          {
            "title": "Crear una caja genérica",
            "prompt": "Define una clase Box<T> que guarde y devuelva un valor de tipo T.",
            "hint": "Usa un campo `T valor` y un método `obtener()`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Box<T> { private T valor; Box(T valor) { this.valor = valor; } T obtener() { return valor; } }\n    System.out.println(new Box<Integer>(8).obtener());\n  }\n}",
            "expectedOutput": "8",
            "id": "java-u5-l1-ex1"
          },
          {
            "title": "Escribir un método genérico",
            "prompt": "Implementa un método genérico que devuelva el primer elemento de una lista.",
            "hint": "Declara el método con `<T>` antes del tipo de retorno.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  static <T> T primero(java.util.List<T> items){return items.get(0);}\n  public static void main(String[] args){System.out.println(primero(java.util.List.of(\"Java\",\"Rust\")));}\n}",
            "expectedOutput": "Java",
            "id": "java-u5-l1-ex2"
          },
          {
            "title": "Modelar un par tipado",
            "prompt": "Crea `Par<K,V>` y muestra su clave y valor.",
            "hint": "Conserva un tipo independiente para K y V.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Par<K,V> { K clave; V valor; Par(K k,V v){clave=k;valor=v;} }\n    Par<String,Integer> p = new Par<>(\"nivel\", 3);\n    System.out.println(p.clave + \"=\" + p.valor);\n  }\n}",
            "expectedOutput": "nivel=3",
            "id": "java-u5-l1-ex3"
          },
          {
            "title": "Combinar genéricos y colecciones",
            "prompt": "Guarda valores tipados en una lista y suma sus elementos.",
            "hint": "Declara una `List<Integer>` y recórrela.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.List<Integer> valores = new java.util.ArrayList<>(java.util.List.of(2, 4, 6));\n    int suma = 0;\n    for (Integer valor : valores) suma += valor;\n    System.out.println(suma);\n  }\n}",
            "expectedOutput": "12",
            "id": "java-u5-l1-ex4"
          }
        ]
      }
    },
    {
      "title": "`List` y `ArrayList`",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 35,
      "content": {
        "context": "Gestionar colecciones ordenadas de tamaño dinámico usando la interfaz `List<E>` y su implementación `ArrayList<E>`, dominando inserción, consulta, actualización, eliminación segura durante el recorrido (`.removeIf()` / `Iterator`) e iteración limpia. En carritos de compra, historiales de acciones y listas de resultados filtrados, `ArrayList` reemplaza a los arreglos fijos cuando la cantidad de datos varía.",
        "theory": "Un arreglo tradicional `String[]` tiene longitud fija desde que se crea. La interfaz `java.util.List<E>` representa una secuencia ordenada que admite duplicados y acceso por índice, y **`ArrayList<E>`** es su implementación respaldada por un arreglo redimensionable automáticamente. Como buena práctica, declara la variable con el tipo de interfaz (`List<String> tareas = new ArrayList<>();`) para desacoplar tu código de la implementación concreta.\n\nOperaciones fundamentales de `List<E>`:\n- `.add(elem)` / `.add(indice, elem)`: agrega al final o inserta en una posición.\n- `.get(indice)` / `.set(indice, elem)`: lee o reemplaza un elemento.\n- `.size()` / `.isEmpty()` / `.contains(elem)`: consulta tamaño y pertenencia.\n- `List.of(\"a\", \"b\")`: fábrica rápida de Java 9+ para crear listas **inmutables** (útil para datos constantes o para copiarlos en `new ArrayList<>(List.of(...))`).\n\nUna regla crítica de Java: **nunca llames a `lista.remove(...)` dentro de un bucle `for-each`**, porque modifica la estructura mientras el iterador la recorre y lanza `ConcurrentModificationException`. Para eliminar elementos según una condición de forma segura y expresiva, usa **`lista.removeIf(condicion)`** (ej. `numeros.removeIf(n -> n < 0);`) o un `Iterator` explícito con `it.remove()`.",
        "comparison": "- **`List.of(...)` vs `new ArrayList<>(...)`**: `List.of(1, 2, 3)` no permite `.add()`, `.set()` ni `.remove()` (lanza `UnsupportedOperationException`); envuélvela en `new ArrayList<>(List.of(...))` si necesitas mutarla.\n- **`arreglo.length` vs `lista.size()`**: los arreglos usan el campo `.length`; las colecciones usan el método `.size()`.\n- **Error común**: usar `lista.remove(2)` en `List<Integer>`: cuando el parámetro es `int`, elimina el **índice 2**, no el valor `Integer.valueOf(2)`.",
        "instructions": "Crea una ArrayList de nombres, agrega dos valores e imprime el tamaño.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "2",
        "examples": [
          {
            "id": "java-u5-l2-ejemplo-1",
            "title": "Agregar a ArrayList",
            "explanation": "Usa `add()` y `size()`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.ArrayList<String> nombres = new java.util.ArrayList<>();\n    nombres.add(\"Ana\"); nombres.add(\"Luis\");\n    System.out.println(nombres.size());\n  }\n}",
            "expectedOutput": "2"
          },
          {
            "id": "java-u5-l2-ejemplo-2",
            "title": "Actualizar un elemento",
            "explanation": "Usa `set(indice, valor)`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.ArrayList<String> nombres = new java.util.ArrayList<>(java.util.List.of(\"Ana\", \"Luis\"));\n    nombres.set(1, \"Marta\");\n    System.out.println(nombres);\n  }\n}",
            "expectedOutput": "[Ana, Marta]"
          }
        ],
        "exercises": [
          {
            "title": "Agregar a ArrayList",
            "prompt": "Crea una ArrayList de nombres, agrega dos valores e imprime el tamaño.",
            "hint": "Usa `add()` y `size()`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.ArrayList<String> nombres = new java.util.ArrayList<>();\n    nombres.add(\"Ana\"); nombres.add(\"Luis\");\n    System.out.println(nombres.size());\n  }\n}",
            "expectedOutput": "2",
            "id": "java-u5-l2-ex1"
          },
          {
            "title": "Actualizar un elemento",
            "prompt": "Cambia el segundo elemento de una ArrayList y muestra la lista.",
            "hint": "Usa `set(indice, valor)`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.ArrayList<String> nombres = new java.util.ArrayList<>(java.util.List.of(\"Ana\", \"Luis\"));\n    nombres.set(1, \"Marta\");\n    System.out.println(nombres);\n  }\n}",
            "expectedOutput": "[Ana, Marta]",
            "id": "java-u5-l2-ex2"
          },
          {
            "title": "Eliminar por valor",
            "prompt": "Quita un elemento y comprueba cuántos permanecen.",
            "hint": "`remove(Object)` elimina por valor.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.ArrayList<String> items = new java.util.ArrayList<>(java.util.List.of(\"A\", \"B\", \"C\"));\n    items.remove(\"B\");\n    System.out.println(items.size());\n  }\n}",
            "expectedOutput": "2",
            "id": "java-u5-l2-ex3"
          },
          {
            "title": "Recorrer una lista",
            "prompt": "Recorre una lista de precios y muestra su total.",
            "hint": "Acumula cada valor en una variable.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.ArrayList<Integer> precios = new java.util.ArrayList<>(java.util.List.of(5, 8, 2));\n    int total = 0; for (int precio : precios) total += precio;\n    System.out.println(total);\n  }\n}",
            "expectedOutput": "15",
            "id": "java-u5-l2-ex4"
          }
        ]
      }
    },
    {
      "title": "`Set` y `Map` deterministas",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Eliminar duplicados con `Set` (`HashSet` / `TreeSet`) y asociar claves con valores mediante `Map` (`HashMap` / `TreeMap`), utilizando patrones idiomáticos como `getOrDefault` y garantizando recorridos **100 % deterministas** con `TreeSet`, `TreeMap` o claves explícitamente ordenadas. En conteo de frecuencias, catálogos indexados y permisos por usuario, elegir el contenedor correcto optimiza búsquedas y evita resultados impredecibles.",
        "theory": "Cuando necesitas unicidad o búsqueda directa por clave, `List` se vuelve lenta (`O(n)`). El framework de colecciones ofrece dos estructuras clave:\n1. **`Set<E>` (Conjunto sin duplicados)**:\n   - `HashSet<E>`: inserción y consulta en `O(1)` promedio, **sin garantía de orden** al iterar.\n   - `TreeSet<E>`: mantiene los elementos ordenados automáticamente según su orden natural (`Comparable`, ej. alfabético o numérico). Su método `.add(x)` devuelve `true` si el elemento era nuevo y `false` si ya existía.\n2. **`Map<K, V>` (Diccionario clave → valor)**:\n   - `HashMap<K, V>`: acceso en `O(1)` promedio sin orden fijo de claves.\n   - `TreeMap<K, V>`: almacena las entradas ordenadas por clave (`K`), ideal cuando necesitas imprimir un reporte determinista o recorrer en orden alfabético/numérico.\n\nOperaciones esenciales de `Map<K, V>`:\n- `.put(clave, valor)`: inserta o sobrescribe el valor asociado a `clave`.\n- `.get(clave)` / `.getOrDefault(clave, valorPorDefecto)`: lee sin riesgo de recibir `null` cuando la clave no existe (patrón clásico para contadores: `conteo.put(palabra, conteo.getOrDefault(palabra, 0) + 1);`).\n- `.containsKey(clave)` y `.entrySet()`: permite iterar pares `Map.Entry<K, V>` con `entry.getKey()` y `entry.getValue()`.\n\n**Importante para pruebas reproducibles**: nunca imprimas directamente ni iteres un `HashSet` o `HashMap` para generar salida en consola, pues su orden depende de códigos *hash*; usa **`TreeSet`** / **`TreeMap`** o consulta claves concretas.",
        "comparison": "- **`HashMap` vs `TreeMap`**: `HashMap` es más rápido en búsquedas masivas sin orden; `TreeMap` garantiza orden determinista de claves (`O(log n)`).\n- **`.get()` vs `.getOrDefault()`**: `mapa.get(\"x\") + 1` lanza `NullPointerException` si `\"x\"` aún no está en el mapa; `mapa.getOrDefault(\"x\", 0) + 1` nunca falla.\n- **Error común**: usar objetos propios como clave de `HashSet`/`HashMap` sin implementar `equals` y `hashCode` (para `String` e `Integer` ya vienen listos).",
        "instructions": "Crea un conjunto desde una lista con duplicados y muestra cuántos elementos únicos hay.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "3",
        "examples": [
          {
            "id": "java-u5-l3-ejemplo-1",
            "title": "Eliminar duplicados con Set",
            "explanation": "Set no conserva duplicados.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.Set<Integer> valores = new java.util.LinkedHashSet<>(java.util.List.of(2, 2, 4, 5));\n    System.out.println(valores.size());\n  }\n}",
            "expectedOutput": "3"
          },
          {
            "id": "java-u5-l3-ejemplo-2",
            "title": "Consultar un Map",
            "explanation": "Usa `put` y `get`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.Map<String,Integer> stock = new java.util.LinkedHashMap<>();\n    stock.put(\"libros\", 12);\n    System.out.println(stock.get(\"libros\"));\n  }\n}",
            "expectedOutput": "12"
          }
        ],
        "exercises": [
          {
            "title": "Eliminar duplicados con Set",
            "prompt": "Crea un conjunto desde una lista con duplicados y muestra cuántos elementos únicos hay.",
            "hint": "Set no conserva duplicados.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Set<Integer> valores = new java.util.LinkedHashSet<>(java.util.List.of(2, 2, 4, 5));\n    System.out.println(valores.size());\n  }\n}",
            "expectedOutput": "3",
            "id": "java-u5-l3-ex1"
          },
          {
            "title": "Consultar un Map",
            "prompt": "Guarda y consulta una clave en un Map.",
            "hint": "Usa `put` y `get`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Map<String,Integer> stock = new java.util.LinkedHashMap<>();\n    stock.put(\"libros\", 12);\n    System.out.println(stock.get(\"libros\"));\n  }\n}",
            "expectedOutput": "12",
            "id": "java-u5-l3-ex2"
          },
          {
            "title": "Contar frecuencias",
            "prompt": "Cuenta cuántas veces aparece cada palabra usando un Map.",
            "hint": "Incrementa el valor anterior con `getOrDefault`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Map<String,Integer> conteo = new java.util.LinkedHashMap<>();\n    for (String palabra : java.util.List.of(\"java\", \"sql\", \"java\")) conteo.put(palabra, conteo.getOrDefault(palabra, 0) + 1);\n    System.out.println(conteo.get(\"java\"));\n  }\n}",
            "expectedOutput": "2",
            "id": "java-u5-l3-ex3"
          },
          {
            "title": "Integrar Set y Map",
            "prompt": "Crea un Map de puntajes y cuenta cuántas claves registraste.",
            "hint": "Las claves del Map son únicas.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Map<String,Integer> puntos = new java.util.LinkedHashMap<>();\n    puntos.put(\"Ada\", 8); puntos.put(\"Lin\", 9);\n    System.out.println(puntos.keySet().size());\n  }\n}",
            "expectedOutput": "2",
            "id": "java-u5-l3-ex4"
          }
        ]
      }
    },
    {
      "title": "Ordenamiento con `Comparable` y `Comparator`",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Definir el orden natural de una clase implementando `Comparable<T>` y componer criterios flexibles de ordenamiento externo mediante `Comparator.comparing(...)`, `.reversed()` y `.thenComparing(...)`. En tablas de clasificación, listados de productos por precio/nombre o colas priorizadas, separar el orden natural de múltiples vistas ordenadas mantiene el código limpio y extensible.",
        "theory": "Java distingue dos mecanismos complementarios para ordenar colecciones (`Collections.sort(lista)` o `lista.sort(comparador)`):\n1. **`Comparable<T>` (orden natural interno)**: la propia clase implementa `implements Comparable<MiClase>` y sobrescribe `public int compareTo(MiClase otro)`. Debe devolver:\n   - Un número **negativo** si `this` va **antes** que `otro`.\n   - `0` si son equivalentes en el orden.\n   - Un número **positivo** si `this` va **después** que `otro`.\n   Para enteros, usa siempre `Integer.compare(this.edad, otro.edad)` (evita restar `this.edad - otro.edad` porque puede desbordar con números grandes). Para cadenas, delega en `this.nombre.compareTo(otro.nombre)`.\n2. **`Comparator<T>` (orden externo flexible)**: permite definir múltiples criterios sin modificar la clase del objeto. Desde Java 8+, las fábricas estáticas hacen esto muy legible:\n   - `Comparator.comparing(Producto::getPrecio)` (ascendente por precio).\n   - `Comparator.comparingInt(Producto::getStock)` (evita *autoboxing* para `int`).\n   - `.reversed()` invierte cualquier comparador.\n   - `.thenComparing(Producto::getNombre)` define criterios de desempate cuando el primero da `0`.",
        "comparison": "- **`Comparable` vs `Comparator`**: cada clase puede tener un único orden natural (`Comparable`), pero infinitos comparadores externos (`Comparator`) según la vista o reporte.\n- **Resta directa vs `Integer.compare`**: `a - b` puede desbordar si `a` es muy negativo y `b` muy positivo; `Integer.compare(a, b)` y `Double.compare(x, y)` son siempre seguros.\n- **Error común**: usar `.reversed()` después de `.thenComparing(...)` invierte **toda** la cadena anterior; si solo quieres invertir el primer criterio (ej. puntos descendente y luego nombre ascendente), coloca `.reversed()` justo después del primer criterio: `Comparator.comparingInt(Jugador::getPuntos).reversed().thenComparing(Jugador::getNombre)`.",
        "instructions": "Ordena números de menor a mayor con Comparator.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "[2, 5, 8]",
        "examples": [
          {
            "id": "java-u5-l4-ejemplo-1",
            "title": "Ordenar con Comparator",
            "explanation": "Usa `Comparator.naturalOrder()`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.List<Integer> valores = new java.util.ArrayList<>(java.util.List.of(8, 2, 5));\n    valores.sort(java.util.Comparator.naturalOrder());\n    System.out.println(valores);\n  }\n}",
            "expectedOutput": "[2, 5, 8]"
          },
          {
            "id": "java-u5-l4-ejemplo-2",
            "title": "Orden descendente",
            "explanation": "Usa `Comparator.reverseOrder()`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.List<Integer> valores = new java.util.ArrayList<>(java.util.List.of(3, 9, 1));\n    valores.sort(java.util.Comparator.reverseOrder());\n    System.out.println(valores);\n  }\n}",
            "expectedOutput": "[9, 3, 1]"
          }
        ],
        "exercises": [
          {
            "title": "Ordenar con Comparator",
            "prompt": "Ordena números de menor a mayor con Comparator.",
            "hint": "Usa `Comparator.naturalOrder()`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.List<Integer> valores = new java.util.ArrayList<>(java.util.List.of(8, 2, 5));\n    valores.sort(java.util.Comparator.naturalOrder());\n    System.out.println(valores);\n  }\n}",
            "expectedOutput": "[2, 5, 8]",
            "id": "java-u5-l4-ex1"
          },
          {
            "title": "Orden descendente",
            "prompt": "Ordena una lista de mayor a menor.",
            "hint": "Usa `Comparator.reverseOrder()`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.List<Integer> valores = new java.util.ArrayList<>(java.util.List.of(3, 9, 1));\n    valores.sort(java.util.Comparator.reverseOrder());\n    System.out.println(valores);\n  }\n}",
            "expectedOutput": "[9, 3, 1]",
            "id": "java-u5-l4-ex2"
          },
          {
            "title": "Ordenar objetos por campo",
            "prompt": "Ordena nombres por su longitud y muestra el primero.",
            "hint": "Usa `Comparator.comparingInt`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.List<String> nombres = new java.util.ArrayList<>(java.util.List.of(\"Marta\", \"Ana\", \"Luis\"));\n    nombres.sort(java.util.Comparator.comparingInt(String::length));\n    System.out.println(nombres.get(0));\n  }\n}",
            "expectedOutput": "Ana",
            "id": "java-u5-l4-ex3"
          },
          {
            "title": "Orden secundario",
            "prompt": "Ordena primero por puntaje ascendente y luego por nombre.",
            "hint": "Encadena comparadores con `thenComparing`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    record Resultado(String nombre,int puntos) {}\n    java.util.List<Resultado> datos = new java.util.ArrayList<>(java.util.List.of(new Resultado(\"Zoe\", 4), new Resultado(\"Ana\", 4), new Resultado(\"Luis\", 2)));\n    datos.sort(java.util.Comparator.comparingInt(Resultado::puntos).thenComparing(Resultado::nombre));\n    System.out.println(datos.get(0).nombre());\n  }\n}",
            "expectedOutput": "Luis",
            "id": "java-u5-l4-ex4"
          }
        ]
      }
    },
    {
      "title": "`LinkedList`, `Queue`/`Deque` y comparación con `Vector` y `ArrayList`",
      "previousTitles": [],
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Elegir la estructura secuencial óptima según el patrón de acceso y mutación, operando **`LinkedList`** tanto como `List` como cola doble **`Deque`** (`addFirst`, `addLast`, `removeFirst`, `pollFirst`), comprendiendo el lugar de **`ArrayDeque`** frente a **`LinkedList`**, y evaluando por qué el contenedor legado **`java.util.Vector`** fue reemplazado en Java moderno por `ArrayList` y sincronización explícita. En colas de prioridad urgente/normal, historiales de navegación y mantenimiento de código Java heredado, distinguir estas implementaciones evita cuellos de botella y bloqueos innecesarios.",
        "theory": "Aunque `ArrayList` es la opción predeterminada para el 90 % de las listas en Java, el *Collections Framework* incluye otras estructuras lineales con características internas muy distintas:\n\n1. **`LinkedList<E>`**: implementa simultáneamente `List<E>` y **`Deque<E>`** (*Double-Ended Queue*, que extiende `Queue<E>`). Internamente enlaza nodos en memoria (*lista doblemente enlazada*), donde cada nodo apunta al anterior y al siguiente. Insertar o extraer en ambos extremos (`addFirst`, `addLast`, `removeFirst`, `removeLast`, `peekFirst`, `pollFirst`) es `O(1)`, pero acceder a un índice intermedio con `.get(i)` cuesta `O(n)` porque debe recorrer enlaces desde un extremo.\n2. **`Queue<E>` y `Deque<E>` (`ArrayDeque<E>`)**: cuando solo necesitas comportamiento FIFO (cola) o LIFO (pila) sin acceso por índice ni nodos `null`, `ArrayDeque<E>` respaldado por arreglo circular suele superar a `LinkedList` en caché de CPU y menor consumo de memoria por elemento. En `Queue`/`Deque`, métodos como `offer`/`poll`/`peek` devuelven `false` o `null` si están vacíos, mientras que `add`/`removeFirst`/`getFirst` lanzan excepción (`NoSuchElementException`).\n3. **`java.util.Vector<E>` (legado Java 1.0)**: almacena un arreglo redimensionable similar a `ArrayList`, pero **todos sus métodos están marcados con `synchronized`**. Esa sincronización global penaliza el rendimiento en programas de un solo hilo y no protege operaciones compuestas (como comprobar `!vector.isEmpty()` y luego `vector.get(0)`). Por ello, en Java moderno se prefiere `ArrayList` para uso general, `Collections.synchronizedList(new ArrayList<>())` si hace falta un envoltorio sincronizado puntual, o estructuras de `java.util.concurrent` (como `CopyOnWriteArrayList` o `ConcurrentLinkedQueue`) en concurrencia real.",
        "comparison": "| Estructura | Respaldo interno | Acceso `.get(i)` | Extremos (`First`/`Last`) | Concurrencia / Estado | Cuándo elegirla |\n| --- | --- | --- | --- | --- | --- |\n| `T[]` | Arreglo contiguo fijo | `O(1)` | N/A (tamaño fijo) | Sin sincronización | Tamaño conocido e inmutable en longitud |\n| `ArrayList<E>` | Arreglo dinámico contiguo | `O(1)` | Final `O(1)` amortizado; inicio `O(n)` | No sincronizada | Uso general como `List` (lectura e iteración) |\n| `LinkedList<E>` | Nodos doblemente enlazados | `O(n)` | Ambos extremos `O(1)` | No sincronizada; admite `null` | Cuando requieres interfaz `List` + `Deque` o remover extremos con `null` |\n| `java.util.Vector<E>` | Arreglo dinámico sincronizado | `O(1)` con bloqueo | Final `O(1)` con bloqueo | Métodos `synchronized` (legado) | Solo interoperabilidad con APIs heredadas; migrar a `ArrayList` |\n| `ArrayDeque<E>` | Arreglo circular dinámico | No soporta índice | Ambos extremos `O(1)` amortizado | No sincronizada; prohíbe `null` | Colas FIFO (`Queue`) y pilas/colas dobles (`Deque`) rápidas |\n\n- **Error común**: llamar a `cola.removeFirst()` sobre un `Deque` vacío lanza `NoSuchElementException`; si la cola puede estar vacía, usa `cola.pollFirst()` (devuelve `null`) o verifica `!cola.isEmpty()`.\n- **Error común**: asumir que `Vector` hace seguro automáticamente un bucle compuesto `if (!v.isEmpty()) v.remove(0)` entre hilos, o usarlo en código nuevo donde `ArrayList` es más rápido y limpio.",
        "instructions": "Agrega dos turnos a una cola y procesa el primero.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "A",
        "examples": [
          {
            "id": "java-u5-l5-ejemplo-1",
            "title": "Usar LinkedList como Queue",
            "explanation": "Usa `addLast` y `removeFirst`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.LinkedList<String> cola = new java.util.LinkedList<>();\n    cola.addLast(\"A\"); cola.addLast(\"B\");\n    System.out.println(cola.removeFirst());\n  }\n}",
            "expectedOutput": "A"
          },
          {
            "id": "java-u5-l5-ejemplo-2",
            "title": "Usar Deque como pila",
            "explanation": "Con Deque, usa `push` y `pop`.",
            "code": "public class Main {\n  public static void main(String[] args) {\n    java.util.Deque<String> pila = new java.util.LinkedList<>();\n    pila.push(\"abrir\"); pila.push(\"guardar\");\n    System.out.println(pila.pop());\n  }\n}",
            "expectedOutput": "guardar"
          }
        ],
        "exercises": [
          {
            "title": "Usar LinkedList como Queue",
            "prompt": "Agrega dos turnos a una cola y procesa el primero.",
            "hint": "Usa `addLast` y `removeFirst`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.LinkedList<String> cola = new java.util.LinkedList<>();\n    cola.addLast(\"A\"); cola.addLast(\"B\");\n    System.out.println(cola.removeFirst());\n  }\n}",
            "expectedOutput": "A",
            "id": "java-u5-l5-ex1"
          },
          {
            "title": "Usar Deque como pila",
            "prompt": "Apila dos acciones y retira la más reciente.",
            "hint": "Con Deque, usa `push` y `pop`.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Deque<String> pila = new java.util.LinkedList<>();\n    pila.push(\"abrir\"); pila.push(\"guardar\");\n    System.out.println(pila.pop());\n  }\n}",
            "expectedOutput": "guardar",
            "id": "java-u5-l5-ex2"
          },
          {
            "title": "Comparar Vector y ArrayList",
            "prompt": "Agrega un valor a Vector y ArrayList y compara sus tamaños.",
            "hint": "Ambas implementan List; Vector es sincronizado.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Vector<Integer> vector = new java.util.Vector<>();\n    java.util.ArrayList<Integer> lista = new java.util.ArrayList<>();\n    vector.add(1); lista.add(1);\n    System.out.println(vector.size() + \":\" + lista.size());\n  }\n}",
            "expectedOutput": "1:1",
            "id": "java-u5-l5-ex3"
          },
          {
            "title": "Integrar una cola con deque",
            "prompt": "Encola tres tareas y procesa dos en orden FIFO.",
            "hint": "Retira desde el frente de la cola.",
            "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
            "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Deque<String> tareas = new java.util.LinkedList<>();\n    tareas.addLast(\"leer\"); tareas.addLast(\"validar\"); tareas.addLast(\"guardar\");\n    System.out.println(tareas.removeFirst() + \" \" + tareas.removeFirst());\n  }\n}",
            "expectedOutput": "leer validar",
            "id": "java-u5-l5-ex4"
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Examen Unidad 5",
    "description": "Evaluación teórica y práctica de la unidad 5. Aprobar desbloquea la siguiente unidad y otorga XP.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "java-u5-q1",
        "prompt": "¿Por qué no compila `List<int> edades = new ArrayList<>();` en Java?",
        "options": [
          "Porque los parámetros de tipo genérico en Java solo admiten tipos de referencia como `Integer`, no primitivos.",
          "Porque `ArrayList` únicamente acepta cadenas `String`.",
          "Porque `List` requiere especificar un tamaño fijo entre corchetes.",
          "Porque el operador diamante `<>` está prohibido en interfaces."
        ],
        "correctIndex": 0,
        "explanation": "Los genéricos en Java operan sobre tipos de referencia (`Object` por borrado de tipos), por lo que requieren clases envolventes como `Integer` o `Double`."
      },
      {
        "id": "java-u5-q2",
        "prompt": "¿Qué permite hacer la restricción `<T extends Number>` dentro de un método genérico?",
        "options": [
          "Instanciar `new T()` sin constructor.",
          "Invocar métodos de `Number` (como `.doubleValue()`) sobre los parámetros de tipo `T`.",
          "Guardar tipos primitivos directamente sin autoboxing.",
          "Convertir cualquier `String` en entero automáticamente."
        ],
        "correctIndex": 1,
        "explanation": "Una cota superior garantiza al compilador que `T` hereda de `Number`, habilitando sus métodos públicos de forma segura."
      },
      {
        "id": "java-u5-q3",
        "prompt": "¿Qué ocurre si llamas a `lista.remove(elem)` directamente dentro de un bucle `for (String elem : lista)`?",
        "options": [
          "Elimina todos los duplicados sin errores.",
          "Detiene el bucle limpiamente tras borrar el primero.",
          "Lanza `ConcurrentModificationException` porque la estructura cambió fuera del iterador.",
          "Convierte el `ArrayList` en una lista inmutable."
        ],
        "correctIndex": 2,
        "explanation": "Modificar estructuralmente una colección mientras un `for-each` la recorre dispara la detección *fail-fast* (`ConcurrentModificationException`); usa `.removeIf()` o `Iterator.remove()`."
      },
      {
        "id": "java-u5-q4",
        "prompt": "¿Qué combinación garantiza eliminar duplicados y mantener las claves o elementos en orden natural al imprimirlos?",
        "options": [
          "`HashSet` y `HashMap`.",
          "`ArrayList` y `HashMap`.",
          "`List.of` y `HashSet`.",
          "`TreeSet` y `TreeMap`."
        ],
        "correctIndex": 3,
        "explanation": "`TreeSet` y `TreeMap` mantienen un árbol ordenado por orden natural (o comparador), produciendo salidas totalmente deterministas."
      },
      {
        "id": "java-u5-q5",
        "prompt": "Al incrementar un contador en `Map<String, Integer> mapa`, ¿qué ventaja aporta `mapa.getOrDefault(clave, 0) + 1` frente a `mapa.get(clave) + 1`?",
        "options": [
          "Evita `NullPointerException` cuando la clave aún no existe en el mapa.",
          "Ordena automáticamente los valores de mayor a menor.",
          "Permite insertar claves `null` en un `TreeMap`.",
          "Evita que el mapa acepte valores mayores que `1`."
        ],
        "correctIndex": 0,
        "explanation": "`mapa.get(clave)` devuelve `null` si la clave falta, provocando un `NullPointerException` al hacer *unboxing* para sumar `1`."
      },
      {
        "id": "java-u5-q6",
        "prompt": "Si deseas ordenar empleados por `salario` descendente y desempatar por `nombre` ascendente, ¿cuál es la expresión correcta?",
        "options": [
          "`Comparator.comparingDouble(Emp::getSalario).thenComparing(Emp::getNombre).reversed()`",
          "`Comparator.comparingDouble(Emp::getSalario).reversed().thenComparing(Emp::getNombre)`",
          "`Collections.sort(empleados).reversed()`",
          "`Comparator.comparing(Emp::getNombre).reversed().comparingDouble(Emp::getSalario)`"
        ],
        "correctIndex": 1,
        "explanation": "Colocar `.reversed()` inmediatamente tras el salario invierte solo ese criterio; el `.thenComparing` posterior mantiene el orden ascendente del nombre."
      },
      {
        "id": "java-u5-q7",
        "prompt": "¿Cuál es la diferencia de complejidad y comportamiento entre `ArrayList`, `LinkedList` y `ArrayDeque` cuando se necesitan inserciones frecuentes en ambos extremos de una cola?",
        "options": [
          "`ArrayList` inserta al inicio en `O(1)` sin desplazar elementos, mientras `LinkedList` tarda `O(n)`.",
          "`LinkedList` permite acceso aleatorio por índice `.get(i)` en `O(1)`, igual que `ArrayDeque`.",
          "`LinkedList` y `ArrayDeque` insertan o extraen en ambos extremos en `O(1)` (amortizado en `ArrayDeque`), mientras que `ArrayList` desplaza elementos al insertar al inicio (`O(n)`).",
          "`ArrayDeque` exige que todos sus elementos implementen `Comparable` y admite valores `null`."
        ],
        "correctIndex": 2,
        "explanation": "`LinkedList` enlaza nodos doblemente (`O(1)` en extremos, `O(n)` en `.get(i)`), y `ArrayDeque` usa un arreglo circular eficiente en extremos (`O(1)` amortizado, sin `null`)."
      },
      {
        "id": "java-u5-q8",
        "prompt": "¿Por qué el código Java moderno evita `java.util.Vector` en favor de `ArrayList` (y `Collections.synchronizedList` o `java.util.concurrent` cuando se necesita sincronización)?",
        "options": [
          "Porque `Vector` no admite genéricos `<E>` desde Java 8.",
          "Porque `Vector` tiene tamaño fijo y no puede crecer dinámicamente.",
          "Porque `Vector` ordena los elementos alfabéticamente en cada `.add()`.",
          "Porque todos los métodos de `Vector` están sincronizados individualmente, lo que añade sobrecarga innecesaria en un solo hilo y tampoco hace atómicas las secuencias compuestas como comprobar y extraer."
        ],
        "correctIndex": 3,
        "explanation": "La sincronización por método de `Vector` penaliza el rendimiento secuencial y no sustituye a un bloqueo compuesto ni a colecciones concurrentes modernas."
      }
    ],
    "practicalTasks": [
      {
        "id": "java-u5-exam-practica-1",
        "title": "Modelar un par tipado",
        "prompt": "Crea `Par<K,V>` y muestra su clave y valor.",
        "hint": "Conserva un tipo independiente para K y V.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "nivel=3",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    class Par<K,V> { K clave; V valor; Par(K k,V v){clave=k;valor=v;} }\n    Par<String,Integer> p = new Par<>(\"nivel\", 3);\n    System.out.println(p.clave + \"=\" + p.valor);\n  }\n}"
      },
      {
        "id": "java-u5-exam-practica-2",
        "title": "Recorrer una lista",
        "prompt": "Recorre una lista de precios y muestra su total.",
        "hint": "Acumula cada valor en una variable.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "15",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.ArrayList<Integer> precios = new java.util.ArrayList<>(java.util.List.of(5, 8, 2));\n    int total = 0; for (int precio : precios) total += precio;\n    System.out.println(total);\n  }\n}"
      },
      {
        "id": "java-u5-exam-practica-3",
        "title": "Contar frecuencias",
        "prompt": "Cuenta cuántas veces aparece cada palabra usando un Map.",
        "hint": "Incrementa el valor anterior con `getOrDefault`.",
        "initialCode": "public class Main {\n  public static void main(String[] args) {\n    // Completa la práctica\n  }\n}",
        "expectedOutput": "2",
        "referenceSolution": "public class Main {\n  public static void main(String[] args) {\n    java.util.Map<String,Integer> conteo = new java.util.LinkedHashMap<>();\n    for (String palabra : java.util.List.of(\"java\", \"sql\", \"java\")) conteo.put(palabra, conteo.getOrDefault(palabra, 0) + 1);\n    System.out.println(conteo.get(\"java\"));\n  }\n}"
      }
    ]
  }
};
