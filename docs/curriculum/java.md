# Curso de Java — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Lenguaje** | Java (`slug: "java"`) |
| **Versión objetivo del compilador** | Java 17+ LTS (compatible con Java 21 del seeder actual en `backend/prisma/seeds/java.ts`) |
| **Biblioteca disponible en sandbox** | Exclusivamente biblioteca estándar de Java (`java.lang`, `java.util`, `java.io`, etc.); prohibidos paquetes o JARs externos |
| **Modelo de ejecución en sandbox** | Archivo único `Main.java` compilado con `javac` y ejecutado con `java Main` dentro del `workspace` temporal de `worker.py` (permite crear y leer archivos relativos con `File`, `FileWriter`, `FileReader`, `BufferedReader` y `Scanner(new File(...))`; prohibidos `Scanner(System.in)` y red) |
| **Regla de tipos en archivo único** | Debe existir `public class Main { public static void main(String[] args) { ... } }`; clases auxiliares, interfaces, `enum`, `record` y excepciones personalizadas van sin modificador `public` en el mismo archivo o como clases `static` anidadas dentro de `Main` |
| **Estructura curricular** | 7 unidades progresivas · 28 lecciones · 56 ejemplos ejecutables · 112 ejercicios prácticos · 7 exámenes de unidad |
| **XP total estimado** | 1 370 XP (28 lecciones entre 15 y 50 XP = 950 XP + 7 exámenes de unidad de 60 XP c/u = 420 XP; detalle en Sección 2) |
| **Idioma del contenido** | 100 % español (código fuente, palabras clave de Java, identificadores técnicos necesarios y salidas reales de consola en sintaxis nativa; se corrigen y reemplazan todos los textos en inglés heredados de `native-language-curriculum.ts`) |
| **Propósito de los exámenes** | Validar dominio teórico y práctico de cada unidad, otorgar XP y desbloquear la unidad siguiente |

### Visión pedagógica

Este currículo convierte el aprendizaje de Java en una ruta gradual, moderna y orientada a la práctica real dentro de CodeNexus (`ConceptVisualizer`, `RunnableExample`, `LessonWorkbench` y `UnitExamWorkbench`), superando tanto el enfoque superficial anterior como los bloques repetidos en inglés.

1. **Java moderno desde el inicio, con bases sólidas**: el estudiante comprende primero el ciclo compilación-ejecución (`javac` / JVM), los tipos primitivos y el contraste entre referencias e inmutabilidad (`String` vs `StringBuilder`) antes de avanzar hacia la orientación a objetos y el estilo funcional.
2. **Progresión limpia hacia diseño profesional**: tras dominar control de flujo moderno (`switch` con `->` y `yield`), métodos, arreglos/matrices irregulares y recursividad, el currículo introduce POO con encapsulación real, composición, herencia, interfaces múltiples con contratos y Javadoc, genéricos, colecciones deterministas (`ArrayList`, `LinkedList`/`Deque`, `Vector` legado, `TreeSet`, `TreeMap`), excepciones con `try-with-resources`, E/S relativa de archivos, `enum`/`record` y `Stream`/`Optional`.
3. **Práctica escalonada y específica por lección**: cada una de las 28 lecciones ofrece 4 ejercicios únicos (`Nivel 1/4` calentamiento guiado → `Nivel 2/4` aplicación directa → `Nivel 3/4` variación, caso límite o depuración → `Nivel 4/4` mini-integrador accesible), eliminando la antigua duplicación de ejercicios por unidad.
4. **Determinismo y compatibilidad total en `Main.java`**: todo ejemplo, ejercicio y reto de examen compila con `javac` sobre un único `Main.java`, evita entrada interactiva (`Scanner(System.in)`) y red, limita la E/S de archivos a rutas relativas dentro del `workspace` temporal de `worker.py`, y garantiza salidas `stdout` deterministas mediante `TreeSet`, `TreeMap`, `.sorted()` o consultas explícitas por clave.

---

## 2. Mapa de progresión, desbloqueo y migración

### Reglas de progresión y desbloqueo

- **Inicio abierto**: `U1-L01` (`Anatomía de Main.java y System.out.println`) está abierta desde el primer acceso, incluido el modo invitado sin cuenta registrada.
- **Desbloqueo secuencial por lección**: completar los 4 ejercicios prácticos de la lección actual desbloquea inmediatamente la siguiente lección dentro de la misma unidad.
- **Examen de unidad**: al completar la última lección de la unidad `N`, se habilita el **Examen de la Unidad `N`** (`/aprender/java/examen/<unitSlug>`). Aprobar tanto la parte teórica como los retos prácticos otorga `60 XP` y desbloquea `U<N+1>-L01`.
- **Preservación de progreso histórico**: todo progreso registrado sobre las 7 unidades y 40 lecciones heredadas de `backend/prisma/seeds/java.ts` se conserva intacto mediante `previousSlugs` en los conceptos y `previousTitles` en cada lección migrada, sin romper UUIDs ni retroceder avances previos.

### Tabla A: Reconciliación de unidades / conceptos (`backend/prisma/seeds/java.ts`)

| Orden | Slug nuevo | Título nuevo | Slug(s) heredado(s) en `java.ts` | Título(s) heredado(s) en `java.ts` | Estrategia de migración en Prisma |
| --- | --- | --- | --- | --- | --- |
| 1 | `primeros-pasos-java` | Primeros pasos en Java | `java-cyber-core` (`orderIndex: 1`) y `java-data-matrices` (`orderIndex: 2`) | `Fundamentos de Java` / `Variables y tipos de datos` | Reutilizar UUID de `java-cyber-core` con `previousSlugs: ["java-cyber-core", "java-data-matrices"]`; reasignar lecciones de `java-data-matrices` a Unidad 1 |
| 2 | `control-de-flujo-java` | Control de flujo moderno | `java-logic-gates` (`orderIndex: 3`) y `java-recursive-constructs` (`orderIndex: 4`) | `Condiciones y decisiones` / `Bucles e iteración` | Reutilizar UUID de `java-logic-gates` con `previousSlugs: ["java-logic-gates", "java-recursive-constructs"]`; reasignar lecciones de `java-recursive-constructs` a Unidad 2 |
| 3 | `metodos-y-arreglos` | Métodos, arreglos y recursividad | `java-encrypted-modules` (`orderIndex: 7`) y `java-synthetic-arrays` (`orderIndex: 5`) | `Métodos` / `Arreglos` | Reutilizar UUID de `java-synthetic-arrays` con `previousSlugs: ["java-synthetic-arrays", "java-encrypted-modules"]` hacia `orderIndex: 3` |
| 4 | `poo-en-java` | Programación Orientada a Objetos sólida | `java-object-blueprints` (`orderIndex: 6`) | `Clases y objetos` | Migrar `Concept` por `previousSlugs: ["java-object-blueprints"]` hacia `orderIndex: 4` y añadir `U4-L02`..`U4-L05` |
| 5 | `genericos-y-colecciones` | Genéricos y Collections Framework | *Ninguno* | *Ninguno* | Crear nuevo `Concept` (`orderIndex: 5`) |
| 6 | `excepciones-enums-records` | Excepciones, Enums y Records | *Ninguno* | *Ninguno* | Crear nuevo `Concept` (`orderIndex: 6`) |
| 7 | `java-funcional-streams` | Java funcional y Streams | *Ninguno* | *Ninguno* | Crear nuevo `Concept` (`orderIndex: 7`) |

### Tabla B: Mapa completo de lecciones (28 lecciones) y reconciliación de `previousTitles` (40 lecciones heredadas)

| Código | Título nuevo | Unidad | XP | Prerequisito | `previousTitles` reconciliados desde `backend/prisma/seeds/java.ts` |
| --- | --- | --- | --- | --- | --- |
| `U1-L01` | Anatomía de `Main.java` y `System.out.println` | 1 | 15 | Ninguno (abierta) | `"Tu primer programa en Java"`, `"Secuencia de Arranque"`, `"Ubicar el punto de entrada"`, `"Resumen de Sintaxis"`, `"Diferencia entre print y println"`, `"Eco de Terminal"`, `"Mostrar varias líneas"`, `"Transmisiones Multilínea"`, `"Escribir comentarios"`, `"Comentarios Sigilosos"`, `"Identificar el punto de entrada de Java"`, `"Quiz de Inicialización del Mainframe"` |
| `U1-L02` | Variables, tipos primitivos y casting | 1 | 20 | `U1-L01` | `"Declarar y asignar variables"`, `"Asignaciones de Memoria"`, `"Diferenciar char y String"`, `"Codificación de Caracteres"`, `"Definir una constante con final"`, `"Constantes Inmutables"`, `"Imprimir un carácter y una cadena"`, `"Quiz de Anomalías de Tipos de Datos"` |
| `U1-L03` | Operadores y expresiones | 1 | 20 | `U1-L02` | `"Combinar texto y operaciones"`, `"Manipulación de Señales"`, `"Calcular una diferencia"`, `"Cálculo de Recursos"` |
| `U1-L04` | `String` y `StringBuilder` | 1 | 25 | `U1-L03` | *Ninguno (lección nueva de consolidación sobre texto inmutable y `StringBuilder`)* |
| `U2-L01` | Condicionales `if`, `else if`, `else` y ternario `? :` | 2 | 25 | Examen U1 | `"Elegir una rama con if y else"`, `"Enrutamiento Condicional"`, `"Combinar condiciones en una decisión"`, `"Anidamiento Profundo"`, `"Elegir un valor con el operador ternario"`, `"Anulaciones Ternarias"`, `"Combinar operadores booleanos"`, `"Matrices Lógicas Booleanas"`, `"Combinar condiciones booleanas"`, `"Derivación del Cortafuegos"` |
| `U2-L02` | `switch` moderno con flechas (`->`) y expresiones `yield` | 2 | 25 | `U2-L01` | `"Seleccionar una opción con switch"`, `"Protocolos Switch"` |
| `U2-L03` | Bucles `for`, `while`, `do-while`, `for-each`, `break` y `continue` | 2 | 30 | `U2-L02` | `"Repetir instrucciones con for"`, `"Ciclos de Iterador"`, `"Repetir mientras una condición se cumpla"`, `"Bucles Condicionales"`, `"Ejecutar al menos una vez con do-while"`, `"Ciclos de Ejecución Asegurada"`, `"Controlar un bucle con break y continue"`, `"Interrupción de Bucle"`, `"Filtrar números con módulo"`, `"Descifrado por Fuerza Bruta"`, `"Completar una condición de salida"`, `"Quiz de Terminación de Ciclos"` |
| `U3-L01` | Métodos estáticos, firma, `return`, `void` y alcance de parámetros | 3 | 25 | Examen U2 | `"Definir y llamar un método void"`, `"Definición de Subrutina"`, `"Devolver un valor desde un método"`, `"Flujos de Retorno de Datos"`, `"Pasar argumentos a un método"`, `"Inyección de Argumentos"`, `"Crear un método que calcule y devuelva"`, `"Entrega Final de la Carga"` |
| `U3-L02` | Sobrecarga de métodos (*overloading*) y `varargs` | 3 | 30 | `U3-L01` | `"Sobrecargar un método"`, `"Sobrecarga de Firmas"` |
| `U3-L03` | Arreglos 1D y matrices 2D | 3 | 30 | `U3-L02` | `"Declarar un arreglo y leer un elemento"`, `"Bancos de Memoria Lineales"`, `"Actualizar un elemento por índice"`, `"Recorrido de Índice"`, `"Leer un valor de una matriz"`, `"Coordenadas de Cuadrícula"`, `"Recorrer un arreglo con for-each"`, `"Procesamiento por Lotes"`, `"Encontrar el valor máximo de un arreglo"`, `"La Anomalía Más Alta"` |
| `U3-L04` | Recursividad limpia | 3 | 35 | `U3-L03` | *Ninguno (lección nueva sobre caso base, pila de llamadas y recursión lineal)* |
| `U4-L01` | Clases, objetos, constructores y encapsulación | 4 | 30 | Examen U3 | `"Definir una clase y una referencia"`, `"Esquemas de Clases"`, `"Crear una instancia con new"`, `"Instanciación de Objetos"`, `"Inicializar un objeto con un constructor"`, `"Protocolos de Constructores"`, `"Mantener estado independiente en objetos"`, `"Mutación de Estado"`, `"Definir una clase y crear una instancia"`, `"Ensamblador de Drones"`, `"Crear y consultar una instancia"`, `"Quiz de Matriz de Referencia"` |
| `U4-L02` | Miembros `static`, `final` y composición entre clases | 4 | 35 | `U4-L01` | *Ninguno (lección nueva sobre estado de clase, constantes y relación «tiene-un»)* |
| `U4-L03` | Herencia, `super` y `@Override` | 4 | 35 | `U4-L02` | *Ninguno (lección nueva sobre jerarquías limpias, `extends`, `super` y criterio frente a composición)* |
| `U4-L04` | Polimorfismo dinámico, clases `abstract` e `interface` | 4 | 40 | `U4-L03` | *Ninguno (lección nueva sobre despacho dinámico, clases abstractas e interfaces con `default`)* |
| `U4-L05` | Contratos explícitos, múltiples interfaces y documentación Javadoc | 4 | 40 | `U4-L04` | *Ninguno (lección nueva sobre `implements` múltiple, métodos `static`/`default`, precondiciones y Javadoc)* |
| `U5-L01` | Clases y métodos genéricos `<T>` | 5 | 35 | Examen U4 | *Ninguno (lección nueva sobre parámetros de tipo, envolventes y cotas `extends`)* |
| `U5-L02` | `List` y `ArrayList` | 5 | 35 | `U5-L01` | *Ninguno (lección nueva sobre listas dinámicas, acceso e iteración segura)* |
| `U5-L03` | `Set` y `Map` deterministas | 5 | 40 | `U5-L02` | *Ninguno (lección nueva sobre conjuntos y diccionarios `HashSet`/`TreeSet` y `HashMap`/`TreeMap`)* |
| `U5-L04` | Ordenamiento con `Comparable` y `Comparator` | 5 | 40 | `U5-L03` | *Ninguno (lección nueva sobre orden natural y comparadores compuestos)* |
| `U5-L05` | `LinkedList`, `Queue`/`Deque` y comparación con `Vector` y `ArrayList` | 5 | 40 | `U5-L04` | *Ninguno (lección nueva sobre `LinkedList`, `ArrayDeque`, `Deque` y contraste con `Vector` legado)* |
| `U6-L01` | Manejo de excepciones | 6 | 40 | Examen U5 | *Ninguno (lección nueva sobre `try`/`catch`/`finally`, checked vs unchecked y excepciones propias)* |
| `U6-L02` | `try-with-resources` y `AutoCloseable` | 6 | 40 | `U6-L01` | *Ninguno (lección nueva sobre cierre determinista de recursos en memoria)* |
| `U6-L03` | `enum` con campos/métodos y `record` moderno | 6 | 45 | `U6-L02` | *Ninguno (lección nueva sobre enumeraciones ricas y registros inmutables Java 17+)* |
| `U6-L04` | Lectura y escritura de archivos con `FileWriter`, `FileReader`, `BufferedReader` y `Scanner` | 6 | 40 | `U6-L03` | *Ninguno (lección nueva sobre E/S relativa en `workspace` temporal con `try-with-resources`)* |
| `U7-L01` | Expresiones lambda e interfaces funcionales | 7 | 40 | Examen U6 | *Ninguno (lección nueva sobre `Predicate`, `Function`, `Consumer` y `::`)* |
| `U7-L02` | `Optional<T>` | 7 | 45 | `U7-L01` | *Ninguno (lección nueva sobre ausencia explícita sin `NullPointerException`)* |
| `U7-L03` | Pipelines con `Stream` | 7 | 50 | `U7-L02` | *Ninguno (lección nueva sobre flujos funcionales, `Collectors` y salidas deterministas)* |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Primeros pasos en Java (`primeros-pasos-java`)

#### Lección U1-L01: Anatomía de `Main.java` y `System.out.println`

- **Código**: `U1-L01`
- **Título**: Anatomía de `Main.java` y `System.out.println`
- **previousTitles**: `["Tu primer programa en Java", "Secuencia de Arranque", "Ubicar el punto de entrada", "Resumen de Sintaxis", "Diferencia entre print y println", "Eco de Terminal", "Mostrar varias líneas", "Transmisiones Multilínea", "Escribir comentarios", "Comentarios Sigilosos", "Identificar el punto de entrada de Java", "Quiz de Inicialización del Mainframe"]`
- **Duración estimada**: 15 min
- **xpReward**: 15
- **Prerequisito**: Ninguno (lección inicial abierta)

**Objetivo pedagógico y Contexto práctico**:
Comprender la estructura mínima de un archivo `Main.java`, el papel del compilador `javac` frente a la Máquina Virtual de Java (JVM) y la diferencia entre `System.out.print` y `System.out.println`. En servicios CLI, herramientas de diagnóstico y pruebas rápidas de consola, todo programa arranca desde una firma exacta y documenta sus salidas mediante mensajes claros.

**Teoría detallada**:
En Java, todo código ejecutable vive dentro de una clase. Cuando compilas un archivo llamado `Main.java` con `javac Main.java`, el compilador verifica tipos y sintaxis para generar un archivo de *bytecode* (`Main.class`). Luego, el comando `java Main` inicia la JVM y busca exactamente la firma `public static void main(String[] args)` como punto de entrada.

La regla clave en archivos con clase pública es la coincidencia exacta de nombre: la clase `public class Main` debe llamarse igual que el archivo `Main.java` (respetando mayúsculas y minúsculas). Dentro del método `main`, cada instrucción ejecutada termina con punto y coma `;`, mientras que las llaves `{ ... }` delimitan el inicio y fin de la clase y de cada método.

Para emitir texto hacia la salida estándar (`stdout`), Java ofrece `System.out.println("texto")` (imprime el contenido y añade un salto de línea al final) y `System.out.print("texto")` (imprime sin saltar de línea). Además, puedes documentar tu código con comentarios de una línea (`// explicación`) o comentarios multilínea (`/* bloque */`), que el compilador ignora por completo al generar el *bytecode*.

**Comparación / Errores comunes**:
- **`print` vs `println`**: `print` deja el cursor al final de la misma línea, permitiendo construir una frase por partes; `println` cierra la línea actual para que la siguiente salida aparezca debajo.
- **Error común**: escribir `Main` en minúscula (`main`) como nombre de clase o declarar otra clase como `public` dentro de `Main.java` produce un error de compilación en `javac`.
- **Error común**: omitir el punto y coma `;` al final de una llamada o usar comillas simples `'Hola'` en lugar de comillas dobles `"Hola"` para texto.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Compilación (`javac`)**: `Main.java` se analiza línea por línea; se descartan los comentarios `//` y se genera `Main.class`.
2. **Paso 2 — Arranque de JVM**: La JVM localiza `public static void main(String[] args)` y abre el marco de ejecución inicial.
3. **Paso 3 — Salida sin salto (`print`)**: `System.out.print("Java ")` escribe los caracteres en `stdout` y mantiene el cursor en la misma línea.
4. **Paso 4 — Salida con salto (`println`)**: `System.out.println("17+")` completa la línea y envía un salto de línea al finalizar.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Estructura mínima, comentario y saludo*
```java
public class Main {
    public static void main(String[] args) {
        // Punto de entrada obligatorio para ejecutar la clase Main
        System.out.println("Hola, Java!");
    }
}
```
- `expectedOutput`:
```text
Hola, Java!
```

2. *Construcción en una línea con `print` y salto con `println`*
```java
public class Main {
    public static void main(String[] args) {
        System.out.print("Estado: ");
        System.out.print("compilado");
        System.out.println(" correctamente");
        System.out.println("Listo para ejecutar.");
    }
}
```
- `expectedOutput`:
```text
Estado: compilado correctamente
Listo para ejecutar.
```

**Ejercicios prácticos**:

1. **`java-u1-l1-ex1` — Primer saludo en consola** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir una instrucción `System.out.println` válida dentro de `main`.
   - **Enunciado**: Completa el método `main` para mostrar exactamente `Hola, mundo` en la consola.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        // Muestra Hola, mundo usando System.out.println
    }
}
```
   - **expectedOutput**: `Hola, mundo`
   - **Validación**: `mustContain: ["public static void main", "System.out.println", "Hola, mundo"]`, `mustNotContain: ["System.out.print("]`.
   - **hint**: Escribe `System.out.println("Hola, mundo");` dentro de las llaves de `main`.

2. **`java-u1-l1-ex2` — Combinar `print` y `println` en una etiqueta** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Diferenciar la continuidad de `print` frente al salto de línea de `println`.
   - **Enunciado**: Usa `System.out.print` para escribir `"Curso: "` y luego `System.out.println` para completar `"Java 17"` en la misma línea, seguido de una segunda línea con `"Unidad 1"`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        // Construye la primera línea con print + println y luego imprime Unidad 1
    }
}
```
   - **expectedOutput**:
```text
Curso: Java 17
Unidad 1
```
   - **Validación**: `mustContain: ["System.out.print(", "System.out.println("]`.
   - **hint**: La primera llamada debe ser `System.out.print("Curso: ");`, la segunda `System.out.println("Java 17");` y la tercera `System.out.println("Unidad 1");`.

3. **`java-u1-l1-ex3` — Reparar comentarios y punto y coma** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Distinguir comentarios inactivos de código ejecutable y corregir errores sintácticos básicos.
   - **Enunciado**: El siguiente programa tiene una línea comentada por accidente y un error de comillas/punto y coma. Corrígelo manteniendo un comentario explicativo válido arriba para que imprima `Motor activo` y `Puerto: 8080`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        // Inicia el diagnóstico del servicio
        // System.out.println("Motor activo");
        System.out.println('Puerto: 8080')
    }
}
```
   - **expectedOutput**:
```text
Motor activo
Puerto: 8080
```
   - **Validación**: `mustContain: ["//", "Motor activo", "Puerto: 8080"]`.
   - **hint**: Descomenta la línea de `"Motor activo"`, cambia las comillas simples por dobles en `"Puerto: 8080"` y agrega `;` al final.

4. **`java-u1-l1-ex4` — Ficha de arranque multilínea** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Organizar múltiples salidas formateadas respetando orden exacto y comentarios de sección.
   - **Enunciado**: Escribe un programa con al menos un comentario de línea que imprima una ficha de tres líneas: `Sistema: CodeNexus`, `Compilador: javac` y `Estado: operativo` (la segunda línea debe armarse uniendo `"Compilador: "` con `print` y `"javac"` con `println`).
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        // Imprime la ficha de arranque de 3 líneas
    }
}
```
   - **expectedOutput**:
```text
Sistema: CodeNexus
Compilador: javac
Estado: operativo
```
   - **Validación**: `mustContain: ["//", "System.out.print(", "System.out.println("]`.
   - **hint**: Verifica el espacio después de `Compilador: ` para que no quede pegado a `javac`.

---

#### Lección U1-L02: Variables, tipos primitivos y casting

- **Código**: `U1-L02`
- **Título**: Variables, tipos primitivos y casting
- **previousTitles**: `["Declarar y asignar variables", "Asignaciones de Memoria", "Diferenciar char y String", "Codificación de Caracteres", "Definir una constante con final", "Constantes Inmutables", "Imprimir un carácter y una cadena", "Quiz de Anomalías de Tipos de Datos"]`
- **Duración estimada**: 20 min
- **xpReward**: 20
- **Prerequisito**: `U1-L01`

**Objetivo pedagógico y Contexto práctico**:
Declarar variables con tipado estático usando los tipos primitivos esenciales de Java (`int`, `long`, `double`, `boolean`, `char`), constantes con `final` y conversiones explícitas (*casting*). En cálculos financieros, métricas de rendimiento o sensores numéricos, elegir el tipo adecuado y controlar el *casting* evita pérdidas silenciosas de decimales o desbordamientos.

**Teoría detallada**:
Java es un lenguaje de **tipado estático**: toda variable declara su tipo antes de usarse y el compilador impide guardar un valor incompatible en ella. Los cinco tipos primitivos más frecuentes en el trabajo diario son:
- `int`: enteros de 32 bits (ej. `-42`, `2025`). Es el tipo por defecto para literales enteros.
- `long`: enteros de 64 bits para magnitudes grandes; sus literales llevan el sufijo `L` (ej. `3_000_000_000L`).
- `double`: números decimales en coma flotante de 64 bits (ej. `3.14159`).
- `boolean`: únicamente `true` o `false`.
- `char`: un único carácter Unicode delimitado por comillas simples (`'A'`, `'9'`), a diferencia de `String`, que representa texto entre comillas dobles (`"Ada"`).

Cuando un valor no debe cambiar tras su inicialización, se antepone el modificador `final` (por convención en mayúsculas para constantes simbólicas, como `final double IGV = 0.18;`).

Al operar entre tipos distintos, Java realiza **promoción automática (ensanchamiento)** de `int` a `long` o `double` porque no se pierde rango. En sentido inverso (**estrechamiento**), como convertir un `double` a `int`, debes escribir un **casting explícito** `(int) valor`, asumiendo que los decimales se truncan hacia cero (no se redondean). Además, dividir dos `int` (`7 / 2`) produce división entera (`3`), mientras que convertir al menos uno a `double` (`(double) 7 / 2`) produce `3.5`.

**Comparación / Errores comunes**:
- **División entera vs división decimal**: `5 / 2` devuelve `2`, mientras que `(double) 5 / 2` o `5.0 / 2` devuelve `2.5`.
- **`char` vs `String`**: `'A'` es un carácter primitivo (`char`); `"A"` es un objeto `String`. Asignar `"A"` a un `char` falla al compilar.
- **Error común**: olvidar la `L` al asignar un entero mayor que `2_147_483_647` a un `long`, o esperar que `(int) 3.9` redondee a `4` cuando en realidad trunca a `3`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Reserva tipada**: `int edad = 24;` crea una caja etiquetada `int` en la pila; `final int TOPE = 100;` bloquea su reasignación.
2. **Paso 2 — Ensanchamiento implícito**: `double exacta = edad;` copia `24` como `24.0` sin riesgo de pérdida.
3. **Paso 3 — Trampa de división entera**: `int a = 7, b = 2;` evaluado como `a / b` entrega `3`; `(double) a / b` promueve `a` a `7.0` antes de dividir y entrega `3.5`.
4. **Paso 4 — Estrechamiento explícito**: `(int) 9.87` descarta `.87` y deja `9`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Primitivos, `char`, `final` y sufijo `L`*
```java
public class Main {
    public static void main(String[] args) {
        final double TASA_BASE = 1.15;
        int unidades = 4;
        long visitas = 3_500_000_000L;
        char categoria = 'A';
        boolean activo = true;

        System.out.println("Categoria: " + categoria + ", activo: " + activo);
        System.out.println("Total ajustado: " + (unidades * TASA_BASE));
        System.out.println("Visitas: " + visitas);
    }
}
```
- `expectedOutput`:
```text
Categoria: A, activo: true
Total ajustado: 4.6
Visitas: 3500000000
```

2. *División entera frente a casting explícito*
```java
public class Main {
    public static void main(String[] args) {
        int puntos = 19;
        int partidas = 4;

        int promedioEntero = puntos / partidas;
        double promedioExacto = (double) puntos / partidas;
        int truncado = (int) 9.95;

        System.out.println("Entero: " + promedioEntero);
        System.out.println("Exacto: " + promedioExacto);
        System.out.println("Truncado: " + truncado);
    }
}
```
- `expectedOutput`:
```text
Entero: 4
Exacto: 4.75
Truncado: 9
```

**Ejercicios prácticos**:

1. **`java-u1-l2-ex1` — Ficha tipada con `char`, `int` y `boolean`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar correctamente primitivos `int`, `char` y `boolean` respetando literales.
   - **Enunciado**: Declara un `int nivel = 7`, un `char rango = 'S'` y un `boolean enLinea = true`. Imprime cada valor con su etiqueta en líneas separadas: `Nivel: 7`, `Rango: S` y `En linea: true`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        // Declara nivel, rango y enLinea e imprime las 3 líneas
    }
}
```
   - **expectedOutput**:
```text
Nivel: 7
Rango: S
En linea: true
```
   - **Validación**: `mustContain: ["int nivel", "char rango", "boolean enLinea", "'S'"]`.
   - **hint**: Usa comillas simples `'S'` para el `char` y concatena con `"Nivel: " + nivel`.

2. **`java-u1-l2-ex2` — Tarifa constante con `final` y `long`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `final` para constantes inmutables y `long` con sufijo `L` para valores grandes.
   - **Enunciado**: Declara una constante `final double PRECIO_GB = 2.5;` y un `long megasTotales = 4_000_000_000L;`. Calcula `int bloques = 4;` y muestra `Megas: 4000000000` en la primera línea y `Costo: 10.0` (`bloques * PRECIO_GB`) en la segunda.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        // Declara PRECIO_GB (final double), megasTotales (long) y bloques (int)
    }
}
```
   - **expectedOutput**:
```text
Megas: 4000000000
Costo: 10.0
```
   - **Validación**: `mustContain: ["final double", "long megasTotales", "4_000_000_000L"]` (o `"4000000000L"`).
   - **hint**: No olvides la `L` al final del literal `long`, de lo contrario `javac` lo interpretará como un `int` fuera de rango.

3. **`java-u1-l2-ex3` — Corregir pérdida silenciosa de decimales** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar y corregir una división entera accidental aplicando casting explícito `(double)`.
   - **Enunciado**: El programa intenta calcular el promedio exacto de `15` aciertos sobre `4` intentos, pero actualmente imprime `3.0` porque divide dos `int` antes de asignar al `double`. Corrige la expresión con casting explícito para imprimir `Promedio: 3.75` y también muestra la parte entera truncada mediante `(int)` como `Entero: 3`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int aciertos = 15;
        int intentos = 4;
        double promedio = aciertos / intentos;
        int entero = 0; // Obtén la parte entera haciendo casting desde promedio
        System.out.println("Promedio: " + promedio);
        System.out.println("Entero: " + entero);
    }
}
```
   - **expectedOutput**:
```text
Promedio: 3.75
Entero: 3
```
   - **Validación**: `mustContain: ["(double)", "(int)"]`.
   - **hint**: Cambia `aciertos / intentos` por `(double) aciertos / intentos` y asigna `int entero = (int) promedio;`.

4. **`java-u1-l2-ex4` — Conversor de temperatura y resumen mixto** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar primitivos, constantes `final`, casting explícito y precisión decimal en un cálculo completo.
   - **Enunciado**: Dada una temperatura entera `int celsius = 23;`, define `final double FACTOR = 1.8;` y `final int DESPLAZAMIENTO = 32;`. Calcula `double fahrenheitExacto = celsius * FACTOR + DESPLAZAMIENTO;` y `int fahrenheitEntero = (int) fahrenheitExacto;`. Imprime `Exacto: 73.4` y `Entero: 73`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int celsius = 23;
        // Define FACTOR, DESPLAZAMIENTO, calcula ambos valores e imprímelos
    }
}
```
   - **expectedOutput**:
```text
Exacto: 73.4
Entero: 73
```
   - **Validación**: `mustContain: ["final double", "final int", "(int) fahrenheitExacto"]`.
   - **hint**: `23 * 1.8 + 32` resulta `73.4` en `double`, y `(int) 73.4` produce `73`.

---

#### Lección U1-L03: Operadores y expresiones

- **Código**: `U1-L03`
- **Título**: Operadores y expresiones
- **previousTitles**: `["Combinar texto y operaciones", "Manipulación de Señales", "Calcular una diferencia", "Cálculo de Recursos"]`
- **Duración estimada**: 20 min
- **xpReward**: 20
- **Prerequisito**: `U1-L02`

**Objetivo pedagógico y Contexto práctico**:
Evaluar expresiones combinando operadores aritméticos (`+`, `-`, `*`, `/`, `%`), asignación compuesta (`+=`, `-=`), relacionales (`==`, `!=`, `<`, `<=`, `>`, `>=`) y lógicos (`&&`, `||`, `!`) comprendiendo su precedencia y evaluación en cortocircuito. En reglas de negocio, validación de permisos y paginación de datos, una precedencia mal entendida o un operador incorrecto genera fallos silenciosos.

**Teoría detallada**:
Java agrupa sus operadores principales en tres familias:
1. **Aritméticos y de asignación**: `+` (suma o concatenación si alguno es `String`), `-` (resta), `*` (multiplicación), `/` (división), `%` (módulo o resto entero) y atajos como `total += 5` o `contador++`.
2. **Relacionales**: `==`, `!=`, `<`, `<=`, `>`, `>=`. Comparan primitivos y producen siempre un `boolean` (`true` o `false`).
3. **Lógicos**: `&&` (AND: verdadero solo si ambos lados son verdaderos), `||` (OR: verdadero si al menos uno es verdadero) y `!` (NOT: invierte un booleano).

La **precedencia** define qué se evalúa primero cuando no hay paréntesis: `!` y los signos unarios van primero; luego `*`, `/`, `%`; después `+` y `-`; luego los relacionales (`<`, `>`, `<=`, `>=`, `==`, `!=`); después `&&`; y por último `||`. En particular, al concatenar texto con `+`, la expresión `"Suma: " + 10 + 20` evalúa de izquierda a derecha y produce `"Suma: 1020"`, mientras que `"Suma: " + (10 + 20)` evalúa primero el paréntesis y produce `"Suma: 30"`.

Además, `&&` y `||` aplican **cortocircuito**: si el lado izquierdo ya determina el resultado (`false && ...` o `true || ...`), Java no evalúa el lado derecho. Esto permite escribir guardas seguras como `divisor != 0 && (100 / divisor > 2)` sin provocar división por cero.

**Comparación / Errores comunes**:
- **`&&` vs `||`**: `&&` exige que todas las reglas se cumplan simultáneamente; `||` basta con una regla verdadera. Al combinarlos, usa paréntesis explícitos aunque conozcas que `&&` tiene mayor precedencia que `||`.
- **Error común**: escribir `=` (asignación) en lugar de `==` (comparación), o encadenar comparaciones estilo matemático `1 <= x <= 10` (inválido en Java; debe escribirse `x >= 1 && x <= 10`).
- **Error común**: concatenar sin paréntesis en `println("Total: " + a + b)` esperando una suma numérica.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Paréntesis en concatenación**: `"Total: " + (8 + 4)` resuelve primero `8 + 4 -> 12` y luego concatena `"Total: 12"`.
2. **Paso 2 — División y resto**: `17 / 5` da `3` grupos completos y `17 % 5` deja `2` elementos sobrantes.
3. **Paso 3 — Precedencia lógica**: en `a || b && c`, Java agrupa `b && c` antes que `a || ...`; los paréntesis `(a || b) && c` cambian el significado.
4. **Paso 4 — Cortocircuito seguro**: en `divisor != 0 && 10 / divisor == 2`, si `divisor` es `0`, el lado derecho nunca se ejecuta.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Aritmética, módulo y paréntesis en texto*
```java
public class Main {
    public static void main(String[] args) {
        int articulos = 23;
        int porCaja = 6;
        int cajasLlenas = articulos / porCaja;
        int sueltos = articulos % porCaja;

        System.out.println("Cajas: " + cajasLlenas + ", sueltos: " + sueltos);
        System.out.println("Sin parentesis: " + 4 + 5);
        System.out.println("Con parentesis: " + (4 + 5));
    }
}
```
- `expectedOutput`:
```text
Cajas: 3, sueltos: 5
Sin parentesis: 45
Con parentesis: 9
```

2. *Expresiones relacionales, lógicas y cortocircuito*
```java
public class Main {
    public static void main(String[] args) {
        int edad = 20;
        boolean tieneEntrada = true;
        boolean bloqueado = false;

        boolean puedePasar = edad >= 18 && tieneEntrada && !bloqueado;
        int divisor = 0;
        boolean seguro = divisor != 0 && (100 / divisor > 5);

        System.out.println("Puede pasar: " + puedePasar);
        System.out.println("Division segura: " + seguro);
    }
}
```
- `expectedOutput`:
```text
Puede pasar: true
Division segura: false
```

**Ejercicios prácticos**:

1. **`java-u1-l3-ex1` — Reparto con división y módulo** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Combinar `/` y `%` sobre enteros junto con concatenación etiquetada.
   - **Enunciado**: Tienes `int minutosTotales = 135;`. Calcula `horas` (`minutosTotales / 60`) y `minutosRestantes` (`minutosTotales % 60`), e imprime `Tiempo: 2h 15m`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int minutosTotales = 135;
        // Calcula horas y minutosRestantes e imprime Tiempo: 2h 15m
    }
}
```
   - **expectedOutput**: `Tiempo: 2h 15m`
   - **Validación**: `mustContain: ["/ 60", "% 60"]`.
   - **hint**: `int horas = minutosTotales / 60; int minutosRestantes = minutosTotales % 60;` y luego concatena `"Tiempo: " + horas + "h " + minutosRestantes + "m"`.

2. **`java-u1-l3-ex2` — Regla booleana de envío gratuito** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Construir una expresión booleana con operadores relacionales y lógicos (`>=`, `&&`, `||`, `!`).
   - **Enunciado**: Una compra obtiene envío gratuito si NO está restringida (`!restringido`) y cumple al menos una condición: `monto >= 50` o `esSocio == true`. Con `int monto = 35; boolean esSocio = true; boolean restringido = false;`, guarda el resultado en `boolean envioGratis` e imprime `Envio gratis: true`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int monto = 35;
        boolean esSocio = true;
        boolean restringido = false;
        // Calcula envioGratis respetando precedencia con paréntesis
    }
}
```
   - **expectedOutput**: `Envio gratis: true`
   - **Validación**: `mustContain: ["&&", "||", "!restringido"]`.
   - **hint**: Agrupa la disyunción con paréntesis: `!restringido && (monto >= 50 || esSocio)`.

3. **`java-u1-l3-ex3` — Depurar precedencia y cortocircuito** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un bug de precedencia en suma/concatenación y evitar división por cero mediante cortocircuito.
   - **Enunciado**: El código siguiente imprime `"Diferencia: 500120"` (concatenación errónea) en lugar de restar, y no protege la división cuando `lotes == 0`. Repara los paréntesis de la resta y ordena la condición de cortocircuito para imprimir `Diferencia: 380` y `Lote valido: false`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int capacidad = 500;
        int consumo = 120;
        int lotes = 0;

        System.out.println("Diferencia: " + capacidad - consumo); // Error de compilación/precedencia
        boolean loteValido = (100 / lotes > 10) && lotes > 0; // Lanza ArithmeticException
        System.out.println("Lote valido: " + loteValido);
    }
}
```
   - **expectedOutput**:
```text
Diferencia: 380
Lote valido: false
```
   - **Validación**: `mustContain: ["(capacidad - consumo)", "lotes > 0 &&"]`.
   - **hint**: Encierra `(capacidad - consumo)` entre paréntesis y coloca `lotes > 0` a la izquierda de `&&`.

4. **`java-u1-l3-ex4` — Verificador de rango y múltiplo** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar asignación compuesta, módulo y operadores relacionales/lógicos en un flujo secuencial.
   - **Enunciado**: Inicia `int codigo = 14;`, súmale `4` usando `+=` (`18`). Evalúa `boolean enRango = codigo >= 10 && codigo <= 30;` y `boolean multiploDeTres = codigo % 3 == 0;`. Imprime `Codigo: 18` y `Aceptado: true` (cuando `enRango && multiploDeTres`).
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int codigo = 14;
        // Suma 4 con +=, evalúa rango y múltiplo de 3, e imprime ambos resultados
    }
}
```
   - **expectedOutput**:
```text
Codigo: 18
Aceptado: true
```
   - **Validación**: `mustContain: ["+=", "&&", "% 3 == 0"]`.
   - **hint**: `codigo += 4;` deja `codigo` en `18`; luego comprueba `enRango && multiploDeTres`.

---

#### Lección U1-L04: `String` y `StringBuilder`

- **Código**: `U1-L04`
- **Título**: `String` y `StringBuilder`
- **previousTitles**: `[]`
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: `U1-L03`

**Objetivo pedagógico y Contexto práctico**:
Manipular cadenas de texto comprendiendo por qué `String` es inmutable en Java, por qué el contenido de texto se compara con `.equals()` en vez de `==`, y cuándo conviene usar `StringBuilder` para ensamblar texto de forma eficiente. En formateo de reportes, limpieza de entradas de usuario o generación de consultas y logs, estos detalles evitan bugs sutiles y cuellos de botella de memoria.

**Teoría detallada**:
En Java, `String` no es un primitivo sino una **clase inmutable**: una vez creado un objeto `String`, su secuencia de caracteres nunca cambia. Cuando llamas a `.trim()`, `.toUpperCase()` o `.replace("a", "b")`, Java devuelve un **nuevo** `String` sin modificar el original; por eso debes guardar el resultado en una variable si deseas conservarlo.

Entre los métodos más útiles de `String` están:
- `.length()`: cantidad de caracteres (`"Java".length()` es `4`).
- `.substring(inicio, fin)`: extrae desde `inicio` (inclusivo) hasta `fin` (exclusivo).
- `.contains("sub")`: indica si contiene la subcadena.
- `.formatted(arg1, arg2)` (Java 15+): inserta valores en marcadores como `%s` o `%d` de forma legible.
- `.equals(otro)` / `.equalsIgnoreCase(otro)`: compara el **contenido** carácter a carácter.

El operador `==` sobre objetos `String` compara si dos variables apuntan a la **misma dirección de memoria**, no si contienen las mismas letras. Por ello, dos cadenas iguales creadas dinámicamente (`new String("ok")` o construidas con `StringBuilder`) devuelven `false` con `==` pero `true` con `.equals()`.

Cuando necesitas unir muchas piezas de texto (por ejemplo, dentro de un bucle o paso a paso), concatenar con `+` crea un objeto `String` nuevo cada vez. `StringBuilder` ofrece un búfer mutable con `.append(...)` y `.toString()` al final para producir un único `String` limpio.

**Comparación / Errores comunes**:
- **`.equals()` vs `==`**: usa siempre `.equals()` para comparar contenido de `String`; reserva `==` para primitivos o verificar si una referencia es `null`.
- **Inmutabilidad olvidada**: escribir `texto.trim();` sin reasignar (`texto = texto.trim();`) descarta el resultado.
- **Error común**: olvidar que en `.substring(inicio, fin)` el índice `fin` es exclusivo (`"Java".substring(0, 2)` devuelve `"Ja"`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Inmutabilidad**: `String s = " hola "; s.trim();` crea `"hola"` pero lo descarta si no reasignas `s = s.trim();`.
2. **Paso 2 — Comparación por contenido vs referencia**: `a == b` evalúa direcciones del *heap*; `a.equals(b)` compara carácter por carácter (`'o' == 'o'`, `'k' == 'k'`).
3. **Paso 3 — Índices de `substring`**: en `"CodeNexus"` (longitud 9), `substring(0, 4)` toma índices `0, 1, 2, 3` (`"Code"`).
4. **Paso 4 — `StringBuilder` mutable**: `sb.append("A").append("-").append(1)` escribe en el mismo búfer y `sb.toString()` genera `"A-1"`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Métodos esenciales de `String`, `.equals()` y `.formatted()`*
```java
public class Main {
    public static void main(String[] args) {
        String crudo = "  java moderno  ";
        String limpio = crudo.trim().toUpperCase();
        String prefijo = limpio.substring(0, 4);

        String esperado = "JAVA";
        String construido = new String("JAVA");

        System.out.println("Limpio: " + limpio + " (len=" + limpio.length() + ")");
        System.out.println("Mismo contenido: " + esperado.equals(construido));
        System.out.println("Misma referencia: " + (esperado == construido));
        System.out.println("Resumen -> %s (%d)".formatted(prefijo, prefijo.length()));
    }
}
```
- `expectedOutput`:
```text
Limpio: JAVA MODERNO (len=12)
Mismo contenido: true
Misma referencia: false
Resumen -> JAVA (4)
```

2. *Construcción limpia con `StringBuilder`*
```java
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        sb.append("[MOD]");
        sb.append(" usuario=").append("ana");
        sb.append(" | nivel=").append(3);

        String linea = sb.toString();
        System.out.println(linea);
        System.out.println("Longitud: " + linea.length());
    }
}
```
- `expectedOutput`:
```text
[MOD] usuario=ana | nivel=3
Longitud: 27
```

**Ejercicios prácticos**:

1. **`java-u1-l4-ex1` — Normalizar y extraer con `String`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Encadenar métodos inmutables (`trim`, `toLowerCase`, `substring`) y guardar el resultado.
   - **Enunciado**: Dada `String entrada = "  BackendJava  ";`, límpiala con `.trim()`, conviértela a minúsculas y extrae las primeras 7 letras (`"backend"`). Imprime `Rol: backend`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        String entrada = "  BackendJava  ";
        // Limpia, convierte a minúsculas, toma substring(0, 7) e imprime
    }
}
```
   - **expectedOutput**: `Rol: backend`
   - **Validación**: `mustContain: [".trim()", ".toLowerCase()", ".substring(0, 7)"]`.
   - **hint**: `String rol = entrada.trim().toLowerCase().substring(0, 7);`.

2. **`java-u1-l4-ex2` — Comparar contenido con `.equals()` y formatear** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `.equals()` en lugar de `==` y formatear salida con `.formatted()`.
   - **Enunciado**: Dadas `String a = "activo";` y `String b = new String("activo");`, compara su contenido con `.equals()` en `boolean iguales` y muestra la línea usando `.formatted()` para obtener `Iguales: true | Largo: 6`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        String a = "activo";
        String b = new String("activo");
        // Compara con .equals() y formatea con .formatted()
    }
}
```
   - **expectedOutput**: `Iguales: true | Largo: 6`
   - **Validación**: `mustContain: [".equals(", ".formatted(", ".length()"]`.
   - **hint**: `"Iguales: %s | Largo: %d".formatted(a.equals(b), a.length())`.

3. **`java-u1-l4-ex3` — Reparar comparación con `==` y olvido de inmutabilidad** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar y corregir errores clásicos de inmutabilidad y comparación por referencia en `String`.
   - **Enunciado**: El código siguiente falla al normalizar `"  admin "` y compara con `==`. Corrige ambos fallos para que imprima `Usuario: admin` y `Coincide: true`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        String usuario = "  admin ";
        usuario.trim();
        String referencia = new String("admin");

        System.out.println("Usuario: " + usuario);
        System.out.println("Coincide: " + (usuario == referencia));
    }
}
```
   - **expectedOutput**:
```text
Usuario: admin
Coincide: true
```
   - **Validación**: `mustContain: ["usuario = usuario.trim()", ".equals("]`, `mustNotContain: ["== referencia"]`.
   - **hint**: Reasigna `usuario = usuario.trim();` y usa `usuario.equals(referencia)`.

4. **`java-u1-l4-ex4` — Construir etiqueta estructurada con `StringBuilder`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `StringBuilder` con `.append()`, `.toString()` y validación de contenido con `.contains()`.
   - **Enunciado**: Usa un `StringBuilder` para construir paso a paso la cadena `"ID:104|PLAN:PRO|ACTIVO:true"` uniendo cada segmento con `.append()`. Convierte a `String ficha = sb.toString();`, imprime `ficha` en la primera línea y `Contiene PRO: true` usando `ficha.contains("PRO")` en la segunda.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        // Construye "ID:104|PLAN:PRO|ACTIVO:true", imprime la ficha y verifica contains("PRO")
    }
}
```
   - **expectedOutput**:
```text
ID:104|PLAN:PRO|ACTIVO:true
Contiene PRO: true
```
   - **Validación**: `mustContain: ["new StringBuilder()", ".append(", ".toString()", ".contains(\"PRO\")"]`.
   - **hint**: Puedes encadenar llamadas `sb.append("ID:").append(104).append("|PLAN:").append("PRO")...`.

---

#### Examen de la Unidad 1: Primeros pasos en Java

- **ID del examen**: `java-u1-exam`
- **Título**: Examen de la Unidad 1: Primeros pasos en Java (`primeros-pasos-java`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 2 (`control-de-flujo-java`)

##### Parte 1 — Teoría

1. **`java-u1-q1`** *(Tema: Punto de entrada y `javac`)*
   - **Enunciado**: Al compilar y ejecutar `Main.java` desde consola, ¿qué exige la JVM para iniciar el programa correctamente?
   - **Opciones**:
     - `A`: Una función suelta llamada `start()` fuera de cualquier clase.
     - `B`: La clase `public class Main` coincidiendo con `Main.java` y el método `public static void main(String[] args)`.
     - `C`: Al menos dos clases `public` dentro del mismo archivo `Main.java`.
     - `D`: Un bloque `System.out.println` escrito antes de declarar la clase.
   - **Respuesta correcta**: `B`
   - **Explicación**: El compilador `javac` exige que la clase pública coincida con el nombre del archivo (`Main.java`) y la JVM arranca buscando la firma exacta `public static void main(String[] args)`.

2. **`java-u1-q2`** *(Tema: Tipos primitivos y constantes)*
   - **Enunciado**: ¿Cuál de las siguientes declaraciones compila sin error en Java?
   - **Opciones**:
     - `A`: `char codigo = "K";`
     - `B`: `final int TOPE = 10; TOPE = 12;`
     - `C`: `long poblacion = 8_000_000_000L;`
     - `D`: `boolean activo = 1;`
   - **Respuesta correcta**: `C`
   - **Explicación**: Los literales `long` que superan el rango de `int` requieren sufijo `L`. En cambio, `char` usa comillas simples, `final` impide reasignar y `boolean` solo admite `true` o `false`.

3. **`java-u1-q3`** *(Tema: Casting y división entera)*
   - **Enunciado**: ¿Qué imprime este fragmento de código?
   - **codeSnippet**:
```java
int a = 9;
int b = 2;
double r1 = a / b;
double r2 = (double) a / b;
System.out.println(r1 + " | " + r2);
```
   - **Opciones**:
     - `A`: `4.0 | 4.5`
     - `B`: `4.5 | 4.5`
     - `C`: `4 | 4`
     - `D`: `4.0 | 4.0`
   - **Respuesta correcta**: `A`
   - **Explicación**: En `r1`, `a / b` divide dos `int` (`4`) antes de promocionarse a `4.0`. En `r2`, `(double) a` convierte `9` a `9.0` antes de dividir, resultando `4.5`.

4. **`java-u1-q4`** *(Tema: Precedencia y cortocircuito)*
   - **Enunciado**: ¿Por qué es más seguro escribir `divisor != 0 && (100 / divisor > 3)` en lugar de invertir el orden de ambos lados?
   - **Opciones**:
     - `A`: Porque `&&` convierte automáticamente `0` en `1`.
     - `B`: Porque `&&` evalúa de derecha a izquierda siempre.
     - `C`: Porque con `divisor == 0`, el operador `&&` hace cortocircuito en el lado izquierdo y evita dividir por cero.
     - `D`: Porque los paréntesis eliminan las excepciones aritméticas aunque se evalúe `100 / 0`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Al ser falso `divisor != 0`, `&&` detiene la evaluación y nunca ejecuta `100 / divisor`.

5. **`java-u1-q5`** *(Tema: Inmutabilidad y comparación de `String`)*
   - **Enunciado**: ¿Cuál es la forma correcta de verificar si el contenido de dos objetos `String` llamados `claveA` y `claveB` es idéntico, y por qué?
   - **Opciones**:
     - `A`: `claveA == claveB`, porque compara siempre carácter a carácter.
     - `B`: `claveA = claveB`, porque iguala sus referencias.
     - `C`: `claveA.trim()`, porque modifica ambos objetos en memoria.
     - `D`: `claveA.equals(claveB)`, porque compara la secuencia de caracteres y no las direcciones de memoria.
   - **Respuesta correcta**: `D`
   - **Explicación**: `==` compara referencias de objeto, mientras que `.equals()` evalúa el contenido textual de ambos `String`.

##### Parte 2 — Práctica

1. **`java-u1-p1` — Liquidación de inventario con casting y operadores**
   - **Habilidad evaluada**: Combinar constantes `final`, casting explícito `(double)`, división entera, módulo y paréntesis en salidas concatenadas.
   - **Enunciado**: Tienes `int unidades = 29;`, `int porLote = 8;` y `final double PRECIO_UNIDAD = 4.5;`. Calcula: `lotesCompletos` (`unidades / porLote`), `sobrantes` (`unidades % porLote`), `porcentajeOcupado` del último lote incompleto como `(double) sobrantes * 100 / porLote`, y `totalEntero` truncando a `int` el valor `unidades * PRECIO_UNIDAD`. Imprime exactamente:
     `Lotes: 3 | Sobrantes: 5`
     `Ocupacion ultimo: 62.5%`
     `Total truncado: 130`
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int unidades = 29;
        int porLote = 8;
        final double PRECIO_UNIDAD = 4.5;
        // Calcula lotesCompletos, sobrantes, porcentajeOcupado y totalEntero e imprime las 3 líneas
    }
}
```
   - **expectedOutput**:
```text
Lotes: 3 | Sobrantes: 5
Ocupacion ultimo: 62.5%
Total truncado: 130
```
   - **Validación**: `mustContain: ["(double)", "(int)", "/ porLote", "% porLote"]`.
   - **hint**: `29 * 4.5 = 130.5`, cuyo casting `(int)` produce `130`. Para el porcentaje, `(double) 5 * 100 / 8` resulta `62.5`.

2. **`java-u1-p2` — Normalizador y comparador de código de acceso**
   - **Habilidad evaluada**: Integrar `String` (`.trim()`, `.toUpperCase()`, `.equals()`, `.formatted()`) y `StringBuilder` en un programa completo.
   - **Enunciado**: Dada `String bruto = "  nx-204 ";`, normalízala eliminando espacios y pasando a mayúsculas (`"NX-204"`). Construye con `StringBuilder` la cadena de referencia `"NX-" + 204` (`sb.append("NX-").append(204).toString()`). Verifica con `.equals()` que ambas coinciden y que el código normalizado contiene `"204"` y mide 6 caracteres. Imprime usando `.formatted()` exactamente:
     `Normalizado: NX-204`
     `Valido: true (len=6)`
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        String bruto = "  nx-204 ";
        // Normaliza, construye referencia con StringBuilder, valida e imprime con .formatted()
    }
}
```
   - **expectedOutput**:
```text
Normalizado: NX-204
Valido: true (len=6)
```
   - **Validación**: `mustContain: [".trim()", ".toUpperCase()", "StringBuilder", ".equals(", ".formatted("]`.
   - **hint**: `boolean valido = normalizado.equals(referencia) && normalizado.contains("204") && normalizado.length() == 6;`.

---

### Unidad 2: Control de flujo moderno (`control-de-flujo-java`)

#### Lección U2-L01: Condicionales `if`, `else if`, `else` y ternario `? :`

- **Código**: `U2-L01`
- **Título**: Condicionales `if`, `else if`, `else` y ternario `? :`
- **previousTitles**: `["Elegir una rama con if y else", "Enrutamiento Condicional", "Combinar condiciones en una decisión", "Anidamiento Profundo", "Elegir un valor con el operador ternario", "Anulaciones Ternarias", "Combinar operadores booleanos", "Matrices Lógicas Booleanas", "Combinar condiciones booleanas", "Derivación del Cortafuegos"]`
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: Examen de la Unidad 1

**Objetivo pedagógico y Contexto práctico**:
Dirigir la ejecución mediante ramas excluyentes `if / else if / else`, validar condiciones compuestas y seleccionar valores puntuales con el operador ternario `? :`. En motores de tarifas, validación de credenciales y clasificación de alertas, ordenar bien los umbrales evita que una rama general capture casos más específicos.

**Teoría detallada**:
La estructura `if (condicion) { ... }` ejecuta su bloque únicamente cuando `condicion` se evalúa como `true` (en Java debe ser estrictamente de tipo `boolean`, nunca un entero como `1` o `0`). Cuando existen múltiples rangos excluyentes, encadenamos `else if (...)` y cerramos con un `else` final para el caso por defecto. Java evalúa las ramas de arriba abajo y ejecuta **solo la primera** cuya condición resulte verdadera; por eso conviene ordenar los límites numéricos de forma creciente o decreciente consistente.

Para elecciones simples de dos valores que se asignan a una variable o se pasan a un método, el operador ternario `condicion ? valorSiTrue : valorSiFalse` ofrece una alternativa concisa y expresiva: ambos valores deben ser compatibles con el tipo esperado (por ejemplo, dos `String` o dos `int`). Cuando la lógica tiene más de dos caminos o realiza varias instrucciones por rama, `if / else if / else` resulta mucho más legible que anidar ternarios.

También puedes anidar un `if` dentro de otro o combinar condiciones con `&&`, `||` y paréntesis. Recuerda siempre proteger el orden de las comprobaciones cuando trabajas con referencias que pueden ser `null`: `texto != null && texto.length() > 3`.

**Comparación / Errores comunes**:
- **`if / else if` vs varios `if` seguidos**: varios `if` independientes pueden ejecutarse todos si varias condiciones son ciertas; `else if` garantiza exclusión mutua.
- **Ternario vs `if / else`**: usa `? :` para elegir un valor simple en una sola línea; evita ternarios anidados (`a ? b : c ? d : e`) que dificultan la lectura.
- **Error común**: escribir `if (nota >= 50) ... else if (nota >= 90) ...`: un `95` entraría primero en `>= 50` y nunca alcanzaría la rama `>= 90`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Orden de umbrales**: con `puntaje = 88`, si evaluamos `>= 90` (falso) → `>= 75` (verdadero) → asigna `"Notable"` y salta el `else`.
2. **Paso 2 — Guarda anti-null**: `nombre != null && !nombre.isEmpty()` corta en el primer término si `nombre` es `null`.
3. **Paso 3 — Ternario en expresión**: `int edad = 17; String acceso = edad >= 18 ? "Adulto" : "Menor";` devuelve `"Menor"`.
4. **Paso 4 — Exclusión mutua**: al entrar en la primera rama verdadera, Java omite por completo las condiciones restantes de la cadena.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Clasificación ordenada con `if / else if / else`*
```java
public class Main {
    public static void main(String[] args) {
        int latenciaMs = 140;
        String estado;

        if (latenciaMs < 80) {
            estado = "Optimo";
        } else if (latenciaMs <= 200) {
            estado = "Aceptable";
        } else {
            estado = "Critico";
        }

        System.out.println("Latencia " + latenciaMs + "ms -> " + estado);
    }
}
```
- `expectedOutput`:
```text
Latencia 140ms -> Aceptable
```

2. *Operador ternario y validación compuesta con `String.equals`*
```java
public class Main {
    public static void main(String[] args) {
        String rol = "editor";
        boolean activo = true;

        if (activo && (rol.equals("admin") || rol.equals("editor"))) {
            System.out.println("Permiso concedido");
        } else {
            System.out.println("Acceso denegado");
        }

        int energia = 80;
        String nivel = energia > 50 ? "Alto" : "Bajo";
        System.out.println("Nivel: " + nivel);
    }
}
```
- `expectedOutput`:
```text
Permiso concedido
Nivel: Alto
```

**Ejercicios prácticos**:

1. **`java-u2-l1-ex1` — Decisión binaria con `if / else`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Evaluar una condición relacional y ejecutar una de dos ramas.
   - **Enunciado**: Dada `int bateria = 18;`, imprime `"Conectar cargador"` si `bateria < 20` o `"Carga suficiente"` en caso contrario.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int bateria = 18;
        // Escribe la estructura if / else
    }
}
```
   - **expectedOutput**: `Conectar cargador`
   - **Validación**: `mustContain: ["if (", "else"]`.
   - **hint**: `if (bateria < 20) { System.out.println("Conectar cargador"); } else { ... }`.

2. **`java-u2-l1-ex2` — Etiqueta de tarifa con operador ternario** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Asignar un valor condicional conciso usando `? :` en un valor frontera.
   - **Enunciado**: Dada `int edad = 65;`, usa un operador ternario para asignar `"Tarifa reducida"` a `String tarifa` si `edad >= 65` o `"Tarifa normal"` si es menor. Imprime `tarifa`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int edad = 65;
        // Usa un ternario para asignar tarifa e imprimirla
    }
}
```
   - **expectedOutput**: `Tarifa reducida`
   - **Validación**: `mustContain: ["?", ":", ">="]`.
   - **hint**: `String tarifa = edad >= 65 ? "Tarifa reducida" : "Tarifa normal";`.

3. **`java-u2-l1-ex3` — Reparar orden de umbrales en `else if`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar una rama general colocada antes de una rama más estricta y corregir la lógica.
   - **Enunciado**: El siguiente código clasifica notas (`>= 90` "Sobresaliente", `>= 70` "Aprobado", `< 70` "Repaso"), pero para `nota = 94` imprime erróneamente `"Aprobado"`. Reordena las condiciones para imprimir `Nota 94: Sobresaliente`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int nota = 94;
        String categoria;
        if (nota >= 70) {
            categoria = "Aprobado";
        } else if (nota >= 90) {
            categoria = "Sobresaliente";
        } else {
            categoria = "Repaso";
        }
        System.out.println("Nota " + nota + ": " + categoria);
    }
}
```
   - **expectedOutput**: `Nota 94: Sobresaliente`
   - **Validación**: `mustContain: ["else if"]`.
   - **hint**: Evalúa primero `nota >= 90` y después `nota >= 70`.

4. **`java-u2-l1-ex4` — Validador de acceso con guarda anti-null y ternario** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar condiciones lógicas con `.equals()`, cortocircuito seguro frente a `null` y formato con ternario.
   - **Enunciado**: Dadas `String usuario = "root";`, `String clave = "1234";` y `int intentos = 2;`, verifica que `usuario != null`, que `usuario` sea `"admin"` o `"root"`, que `clave.equals("1234")` y que `intentos < 3`. Guarda el resultado en `boolean autorizado` y usa un ternario para imprimir `Estado: Acceso valido` o `Estado: Bloqueado`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        String usuario = "root";
        String clave = "1234";
        int intentos = 2;
        // Evalúa autorizado y muestra Estado: ... usando un ternario
    }
}
```
   - **expectedOutput**: `Estado: Acceso valido`
   - **Validación**: `mustContain: ["usuario != null", ".equals(", "?", ":"]`.
   - **hint**: Agrupa `(usuario.equals("admin") || usuario.equals("root"))` entre paréntesis junto a `&&`.

---

#### Lección U2-L02: `switch` moderno con flechas (`->`) y expresiones `yield`

- **Código**: `U2-L02`
- **Título**: `switch` moderno con flechas (`->`) y expresiones `yield`
- **previousTitles**: `["Seleccionar una opción con switch", "Protocolos Switch"]`
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: `U2-L01`

**Objetivo pedagógico y Contexto práctico**:
Seleccionar caminos múltiples de forma segura y declarativa usando el `switch` moderno de Java (flechas `->`, múltiples etiquetas por `case`, asignación como expresión y palabra clave `yield` en bloques). En enrutadores de comandos, máquinas de estados y cálculo de tarifas por categoría, esta sintaxis elimina el peligro clásico de olvidar `break`.

**Teoría detallada**:
El `switch` tradicional con dos puntos (`case 1:`) sufría de **caída automática (*fall-through*)**: si olvidabas escribir `break;`, la ejecución continuaba invadiendo los casos siguientes. Desde Java 14+, el **`switch` con flechas (`->`)** resuelve el problema de raíz: solo ejecuta la rama que coincide y **nunca cae** al caso siguiente, sin necesidad de `break`.

Además, ofrece tres ventajas clave:
1. **Múltiples etiquetas separadas por coma**: `case "SAB", "DOM" -> "Fin de semana";` evita duplicar código.
2. **`switch` como expresión**: puedes asignar directamente su resultado a una variable (`String nombre = switch (codigo) { ... };`), terminando la expresión completa con punto y coma `;`. Cuando `switch` se usa como expresión sobre `int` o `String`, Java exige cubrir todos los valores posibles mediante una rama `default`.
3. **Bloques multilínea con `yield`**: si una rama con `->` necesita varias sentencias (cálculos intermedios o mensajes) antes de devolver el resultado de la expresión `switch`, abre llaves `{ ... }` y entrega el valor final con `yield resultado;`.

**Comparación / Errores comunes**:
- **`->` vs `:`**: el `switch` con `->` prohíbe `fall-through` y no mezcla sintaxis `case X:` en el mismo bloque; el `switch` como expresión debe ser exhaustivo (`default`).
- **`yield` vs `return`**: `yield` devuelve un valor únicamente desde el bloque del `switch` hacia la variable asignada; `return` saldría de todo el método `main`.
- **Error común**: olvidar el punto y coma `;` después de la llave de cierre `}` cuando `switch` se asigna a una variable.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Coincidencia única**: `switch ("MAR")` compara etiqueta por etiqueta y salta directo a `case "LUN", "MAR", "MIE", "JUE", "VIE" -> ...`.
2. **Paso 2 — Bloque con `yield`**: cuando `case 2 -> { int extra = 5; yield 20 + extra; }`, se calcula `extra` dentro del ámbito local y `yield` entrega `25`.
3. **Paso 3 — Expresión asignada**: `int puntos = switch (...) { ... };` almacena `25` en `puntos` y finaliza el `switch`.
4. **Paso 4 — Exhaustividad**: sin `default`, `javac` rechaza la expresión `switch` sobre `String` o `int` por no cubrir casos desconocidos.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`switch` moderno como expresión con múltiples etiquetas*
```java
public class Main {
    public static void main(String[] args) {
        String dia = "SAB";
        String tipo = switch (dia) {
            case "LUN", "MAR", "MIE", "JUE", "VIE" -> "Laboral";
            case "SAB", "DOM" -> "Fin de semana";
            default -> "Desconocido";
        };
        System.out.println(dia + " -> " + tipo);
    }
}
```
- `expectedOutput`:
```text
SAB -> Fin de semana
```

2. *Bloque multilínea con `yield` en expresión `switch`*
```java
public class Main {
    public static void main(String[] args) {
        int nivel = 2;
        int base = 100;

        int bonus = switch (nivel) {
            case 1 -> 10;
            case 2 -> {
                int multiplicador = 3;
                yield base / 10 * multiplicador;
            }
            default -> 0;
        };

        System.out.println("Bonus nivel " + nivel + ": " + bonus);
    }
}
```
- `expectedOutput`:
```text
Bonus nivel 2: 30
```

**Ejercicios prácticos**:

1. **`java-u2-l2-ex1` — Enrutador simple con flechas `->`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `switch` con flechas `->` y rama `default` sin `break`.
   - **Enunciado**: Dado `int opcion = 3;`, usa un `switch` con `->` para imprimir `"Archivo"` si es `1`, `"Edicion"` si es `2`, `"Ayuda"` si es `3`, y `"Otra"` en `default`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int opcion = 3;
        // Escribe un switch moderno con flechas ->
    }
}
```
   - **expectedOutput**: `Ayuda`
   - **Validación**: `mustContain: ["switch (opcion)", "->", "default ->"]`, `mustNotContain: ["break;"]`.
   - **hint**: Cada rama sigue la forma `case 3 -> System.out.println("Ayuda");`.

2. **`java-u2-l2-ex2` — Agrupar casos como expresión `switch`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Agrupar múltiples valores en un solo `case` y asignar el resultado del `switch` a una variable.
   - **Enunciado**: Dada `String mes = "ABR";`, usa un `switch` como expresión para asignar el número de días (`int dias`) según el calendario estándar: `31` para `"ENE", "MAR", "MAY", "JUL", "AGO", "OCT", "DIC"`; `30` para `"ABR", "JUN", "SEP", "NOV"`; `28` para `"FEB"`; y `0` en `default`. Imprime `ABR tiene 30 dias`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        String mes = "ABR";
        // Asigna int dias usando una expresión switch
    }
}
```
   - **expectedOutput**: `ABR tiene 30 dias`
   - **Validación**: `mustContain: ["int dias = switch", "\"ABR\", \"JUN\"", "default ->"]`.
   - **hint**: Recuerda terminar la asignación con `;` después de la llave `}` final del `switch`.

3. **`java-u2-l2-ex3` — Migrar `switch` clásico con *fall-through* a expresión moderna** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un bug de caída involuntaria (*fall-through*) convirtiendo un `switch` antiguo en expresión `switch` con `->`.
   - **Enunciado**: En el código siguiente, como falta `break` en `case 2:`, `cargo` termina sobrescrito por `default`. Refactoriza el `switch` a expresión moderna con flechas y `default` para que `codigo = 2` imprima `Prioridad: Media`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int codigo = 2;
        String prioridad;
        switch (codigo) {
            case 1:
                prioridad = "Alta";
            case 2:
                prioridad = "Media";
            default:
                prioridad = "Normal";
        }
        System.out.println("Prioridad: " + prioridad);
    }
}
```
   - **expectedOutput**: `Prioridad: Media`
   - **Validación**: `mustContain: ["String prioridad = switch", "->", "default ->"]`.
   - **hint**: Reemplaza los `:` y asignaciones repetidas por `String prioridad = switch (codigo) { case 1 -> "Alta"; case 2 -> "Media"; default -> "Normal"; };`.

4. **`java-u2-l2-ex4` — Calculadora de envío con `yield`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar una expresión `switch` con un bloque `{ ... yield ... }` para cálculos en varios pasos.
   - **Enunciado**: Dado `String zona = "EXPRESS";` y `int pesoKg = 4;`, calcula `int costo` mediante una expresión `switch`: `"ESTANDAR"` devuelve `pesoKg * 3`; `"EXPRESS"` abre un bloque donde calcula `int base = pesoKg * 5;` más un recargo fijo de `7` y entrega el resultado con `yield`; cualquier otra zona devuelve `-1`. Imprime `Costo envio: 27`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        String zona = "EXPRESS";
        int pesoKg = 4;
        // Calcula int costo usando switch y yield en el caso "EXPRESS"
    }
}
```
   - **expectedOutput**: `Costo envio: 27`
   - **Validación**: `mustContain: ["switch (zona)", "yield ", "default ->"]`.
   - **hint**: Dentro de `case "EXPRESS" -> { int base = pesoKg * 5; yield base + 7; }`.

---

#### Lección U2-L03: Bucles `for`, `while`, `do-while`, `for-each`, `break` y `continue`

- **Código**: `U2-L03`
- **Título**: Bucles `for`, `while`, `do-while`, `for-each`, `break` y `continue`
- **previousTitles**: `["Repetir instrucciones con for", "Ciclos de Iterador", "Repetir mientras una condición se cumpla", "Bucles Condicionales", "Ejecutar al menos una vez con do-while", "Ciclos de Ejecución Asegurada", "Controlar un bucle con break y continue", "Interrupción de Bucle", "Filtrar números con módulo", "Descifrado por Fuerza Bruta", "Completar una condición de salida", "Quiz de Terminación de Ciclos"]`
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: `U2-L02`

**Objetivo pedagógico y Contexto práctico**:
Elegir e implementar el bucle idóneo (`for`, `while`, `do-while` o `for-each`) y controlar iteraciones mediante `break` y `continue` evitando ciclos infinitos. En procesamiento de lotes, reintentos de conexión simulados, búsqueda de centinelas y acumuladores, dominar los límites de iteración garantiza programas seguros y terminables.

**Teoría detallada**:
Java dispone de cuatro estructuras de repetición, cada una pensada para un escenario concreto:
1. **`for (inicio; condicion; actualizacion)`**: ideal cuando conoces de antemano el rango o número de pasos (ej. `for (int i = 1; i <= 5; i++)`). La variable `i` vive únicamente dentro del bucle.
2. **`while (condicion)`**: evalúa la condición **antes** de cada vuelta. Útil cuando el número de repeticiones depende de un estado cambiante (por ejemplo, dividir entre 2 hasta bajar de un umbral). Debe actualizar el estado dentro del cuerpo para que termine.
3. **`do { ... } while (condicion);`**: ejecuta el cuerpo **primero** y comprueba la condición **después**, garantizando al menos una ejecución incluso si la condición comienza siendo `false`. Lleva `;` tras el paréntesis final.
4. **`for (Tipo elem : coleccion)` (*for-each*)**: recorre en orden todos los elementos de un arreglo o lista sin manejar índices manualmente.

Dentro de cualquier bucle, `continue` interrumpe únicamente la vuelta actual y salta a la siguiente iteración, mientras que `break` detiene por completo el bucle más interno que lo contiene.

**Comparación / Errores comunes**:
- **`while` vs `do-while`**: `while` puede ejecutarse 0 veces si la condición inicial es falsa; `do-while` siempre ejecuta el bloque al menos 1 vez.
- **`break` vs `continue`**: `break` abandona el bucle; `continue` solo omite el resto del cuerpo en el paso actual.
- **Error común**: provocar un bucle infinito en `while` al olvidar modificar la variable de control (o colocar `continue` antes de incrementar el contador dentro de un `while`, quedando atrapado en el mismo valor).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Ciclo `for` contado**: `i = 1` → verifica `i <= 3` → ejecuta cuerpo → `i++` hasta llegar a `4` (sale).
2. **Paso 2 — `do-while` garantizado**: ejecuta el bloque con `intentos = 1`, luego comprueba `intentos < 1` (`false`) y finaliza tras 1 ejecución.
3. **Paso 3 — `continue` selectivo**: para `n = 3`, `if (n == 3) continue;` salta el `println` y pasa a `n = 4`.
4. **Paso 4 — `break` en centinela**: al encontrar el primer múltiplo de `7`, `break` corta las iteraciones restantes de inmediato.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Comparativa `for`, `while` con acumulador y `do-while`*
```java
public class Main {
    public static void main(String[] args) {
        int suma = 0;
        for (int i = 1; i <= 4; i++) {
            suma += i;
        }
        System.out.println("Suma 1..4: " + suma);

        int energia = 16;
        int pasos = 0;
        while (energia > 1) {
            energia /= 2;
            pasos++;
        }
        System.out.println("Divisiones: " + pasos);

        boolean reintentar = false;
        do {
            System.out.println("Pulso inicial ejecutado");
        } while (reintentar);
    }
}
```
- `expectedOutput`:
```text
Suma 1..4: 10
Divisiones: 4
Pulso inicial ejecutado
```

2. *`for-each` sobre arreglo con `continue` y `break`*
```java
public class Main {
    public static void main(String[] args) {
        int[] lecturas = {12, -1, 18, 999, 25};
        for (int valor : lecturas) {
            if (valor < 0) {
                continue; // Ignora lectura inválida
            }
            if (valor == 999) {
                break; // Centinela de parada
            }
            System.out.println("Valido: " + valor);
        }
    }
}
```
- `expectedOutput`:
```text
Valido: 12
Valido: 18
```

**Ejercicios prácticos**:

1. **`java-u2-l3-ex1` — Serie de pares con `for`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Controlar el inicio, condición y paso de incremento de un bucle `for`.
   - **Enunciado**: Usa un bucle `for` para recorrer del `2` al `10` de dos en dos e imprimir cada número en una línea (`2`, `4`, `6`, `8`, `10`).
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        // Imprime los pares del 2 al 10 con un bucle for
    }
}
```
   - **expectedOutput**:
```text
2
4
6
8
10
```
   - **Validación**: `mustContain: ["for (", "System.out.println"]`.
   - **hint**: `for (int i = 2; i <= 10; i += 2)`.

2. **`java-u2-l3-ex2` — Acumular reducciones con `while` y `do-while`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar un bucle `while` con contador decreciente y comprobar la ejecución mínima de `do-while`.
   - **Enunciado**: Inicia `int saldo = 100;` y usa un bucle `while` que reste `30` mientras `saldo >= 30`, contando las compras realizadas en `int compras`. Luego usa un `do-while` con `boolean repetir = false;` que imprima `"Cierre revisado"` una vez. Finalmente imprime `Compras: 3 | Saldo: 10`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int saldo = 100;
        int compras = 0;
        // Resta 30 mientras saldo >= 30, luego usa do-while e imprime el resumen
    }
}
```
   - **expectedOutput**:
```text
Cierre revisado
Compras: 3 | Saldo: 10
```
   - **Validación**: `mustContain: ["while (saldo >= 30)", "do {", "} while (repetir);"]`.
   - **hint**: Cada vuelta del `while` hace `saldo -= 30; compras++;`.

3. **`java-u2-l3-ex3` — Reparar incremento atrapado por `continue` en `while`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar y corregir el error de bucle infinito causado por un `continue` antes de actualizar el contador en `while`.
   - **Enunciado**: El bucle siguiente pretende sumar los números del `1` al `6` saltándose el `4` con `continue` (resultado esperado `1+2+3+5+6 = 17`), pero si se ejecuta tal cual nunca termina porque `n++` queda después de `continue`. Reubica la actualización para que termine e imprima `Suma filtrada: 17`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int n = 1;
        int suma = 0;
        while (n <= 6) {
            if (n == 4) {
                continue; // Bug: n nunca aumenta cuando vale 4
            }
            suma += n;
            n++;
        }
        System.out.println("Suma filtrada: " + suma);
    }
}
```
   - **expectedOutput**: `Suma filtrada: 17`
   - **Validación**: `mustContain: ["while (", "continue;", "n++"]`.
   - **hint**: Incrementa `n++` también justo antes de `continue;`, o maneja el incremento al principio del ciclo empezando desde `0`.

4. **`java-u2-l3-ex4` — Procesar lecturas con `for-each`, `continue` y `break`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Recorrer un conjunto fijo con `for-each`, ignorar anomalías con `continue` y detener ante un límite acumulado con `break`.
   - **Enunciado**: Dado `int[] paquetes = {15, -5, 20, 30, 50};`, recórrelo con `for-each`: si un valor es negativo (`< 0`), ignóralo con `continue`; acumula el valor en `int total = 0;`; si tras sumar `total >= 60`, imprime `"Limite alcanzado"` y sal del bucle con `break`. Al final imprime `Total procesado: 65`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int[] paquetes = {15, -5, 20, 30, 50};
        int total = 0;
        // Recorre con for-each aplicando continue y break
    }
}
```
   - **expectedOutput**:
```text
Limite alcanzado
Total procesado: 65
```
   - **Validación**: `mustContain: ["for (int ", "continue;", "break;"]`.
   - **hint**: Con `15 + 20 + 30 = 65` ya alcanza `>= 60`, así que nunca llega a sumar `50`.

---

#### Examen de la Unidad 2: Control de flujo moderno

- **ID del examen**: `java-u2-exam`
- **Título**: Examen de la Unidad 2: Control de flujo moderno (`control-de-flujo-java`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 3 (`metodos-y-arreglos`)

##### Parte 1 — Teoría

1. **`java-u2-q1`** *(Tema: `if / else if / else`)*
   - **Enunciado**: ¿Qué ocurre si colocas `if (puntos >= 50)` antes de `else if (puntos >= 90)` cuando `puntos` vale `95`?
   - **Opciones**:
     - `A`: Entra únicamente en la primera rama (`puntos >= 50`) y omite `puntos >= 90`.
     - `B`: Ejecuta ambas ramas en orden descendente.
     - `C`: El compilador `javac` ordena automáticamente las condiciones de mayor a menor.
     - `D`: Salta directamente a la rama `else`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Java evalúa los `if / else if` secuencialmente y ejecuta solo la primera condición verdadera; los umbrales más restrictivos deben ir primero.

2. **`java-u2-q2`** *(Tema: Operador ternario)*
   - **Enunciado**: ¿Cuál es la condición indispensable para usar `condicion ? a : b` como expresión asignada a una variable?
   - **Opciones**:
     - `A`: `condicion` debe ser un entero `0` o `1`.
     - `B`: `a` y `b` deben producir valores compatibles con el tipo destino de la variable.
     - `C`: Solo puede usarse dentro de un bucle `while`.
     - `D`: `a` y `b` deben ser llamadas `void` a `System.out.println`.
   - **Respuesta correcta**: `B`
   - **Explicación**: El ternario devuelve un valor tipado, por lo que ambas ramas deben converger a un tipo compatible con la variable que lo recibe.

3. **`java-u2-q3`** *(Tema: `switch` moderno y `yield`)*
   - **Enunciado**: Dentro de una expresión `switch` con flechas (`->`), ¿para qué sirve `yield`?
   - **Opciones**:
     - `A`: Para provocar caída automática hacia el siguiente `case`.
     - `B`: Para finalizar todo el método `main` inmediatamente.
     - `C`: Para devolver el valor calculado desde un bloque `{ ... }` de un `case` hacia el resultado de la expresión `switch`.
     - `D`: Para repetir el mismo `case` hasta cumplir una condición.
   - **Respuesta correcta**: `C`
   - **Explicación**: Cuando una rama `->` requiere múltiples instrucciones dentro de llaves `{ ... }`, `yield valor;` indica el resultado que aporta esa rama al `switch`.

4. **`java-u2-q4`** *(Tema: `while` vs `do-while`)*
   - **Enunciado**: Si la condición inicial es `false` desde la primera comprobación, ¿cuántas veces se ejecuta el cuerpo de `do-while` frente a `while`?
   - **Opciones**:
     - `A`: `do-while` 0 veces y `while` 1 vez.
     - `B`: Ambos se ejecutan 1 vez.
     - `C`: Ambos se ejecutan 0 veces.
     - `D`: `do-while` 1 vez y `while` 0 veces.
   - **Respuesta correcta**: `D`
   - **Explicación**: `while` verifica la condición antes de entrar, mientras que `do-while` ejecuta primero el cuerpo y verifica la condición al final.

5. **`java-u2-q5`** *(Tema: `break` y `continue`)*
   - **Enunciado**: ¿Qué salida produce este bucle?
   - **codeSnippet**:
```java
int total = 0;
for (int i = 1; i <= 5; i++) {
    if (i == 2) continue;
    if (i == 5) break;
    total += i;
}
System.out.println(total);
```
   - **Opciones**:
     - `A`: `10`
     - `B`: `8`
     - `C`: `13`
     - `D`: `1`
   - **Respuesta correcta**: `B`
   - **Explicación**: Suma `1`, salta `2` con `continue`, suma `3` y `4` (`1 + 3 + 4 = 8`), y sale con `break` al llegar a `5`.

##### Parte 2 — Práctica

1. **`java-u2-p1` — Clasificador de tarifas por horario y perfil con `switch` + `yield`**
   - **Habilidad evaluada**: Combinar expresión `switch` con múltiples etiquetas y `yield`, junto con operador ternario.
   - **Enunciado**: Dadas `String dia = "VIE";` y `boolean esEstudiante = true;`, usa una expresión `switch` para calcular `int precioBase`: `"LUN", "MAR", "MIE"` cuestan `12`; `"JUE", "VIE"` abren un bloque con `yield` que parte de `15` y suma `3` si `!esEstudiante` (si es estudiante conserva `15`); `"SAB", "DOM"` cuestan `20`; `default` cuesta `0`. Luego usa un ternario para definir `String etiqueta = precioBase <= 15 ? "Promo" : "Estandar";` e imprime `Dia: VIE | Precio: 15 | Promo`.
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        String dia = "VIE";
        boolean esEstudiante = true;
        // Calcula precioBase con switch + yield, etiqueta con ternario e imprime la línea
    }
}
```
   - **expectedOutput**: `Dia: VIE | Precio: 15 | Promo`
   - **Validación**: `mustContain: ["switch (dia)", "yield ", "?", ":"]`.
   - **hint**: En `case "JUE", "VIE" -> { int base = 15; yield esEstudiante ? base : base + 3; }`.

2. **`java-u2-p2` — Analizador de lotes con `for-each`, `continue`, `break` y `if / else if`**
   - **Habilidad evaluada**: Integrar bucles de recorrido, control de flujo y clasificación condicional ordenada.
   - **Enunciado**: Dado `int[] registros = {0, 14, 28, -99, 45};`, recorre los valores con `for-each`: ignora los `0` con `continue`; si aparece un negativo (`< 0`), imprime `"Corte por anomalia"` y termina el bucle con `break`; los demás se acumulan en `int suma = 0;` y se cuentan en `int validos = 0;`. Al terminar, clasifica `suma` con `if / else if / else`: `"Alta"` si `>= 50`, `"Media"` si `>= 30`, `"Baja"` en otro caso. Imprime:
     `Corte por anomalia`
     `Validos: 2 | Suma: 42 | Nivel: Media`
   - **initialCode**:
```java
public class Main {
    public static void main(String[] args) {
        int[] registros = {0, 14, 28, -99, 45};
        // Recorre, filtra, detén en negativo, clasifica suma e imprime el resumen
    }
}
```
   - **expectedOutput**:
```text
Corte por anomalia
Validos: 2 | Suma: 42 | Nivel: Media
```
   - **Validación**: `mustContain: ["for (int ", "continue;", "break;", "else if"]`.
   - **hint**: El `0` se ignora, `14` y `28` suman `42` (`2` válidos) y `-99` activa el `break` antes de procesar `45`.

---

### Unidad 3: Métodos, arreglos y recursividad (`metodos-y-arreglos`)

#### Lección U3-L01: Métodos estáticos, firma, `return`, `void` y alcance de parámetros

- **Código**: `U3-L01`
- **Título**: Métodos estáticos, firma, `return`, `void` y alcance de parámetros
- **previousTitles**: `["Definir y llamar un método void", "Definición de Subrutina", "Devolver un valor desde un método", "Flujos de Retorno de Datos", "Pasar argumentos a un método", "Inyección de Argumentos", "Crear un método que calcule y devuelva", "Entrega Final de la Carga"]`
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: Examen de la Unidad 2

**Objetivo pedagógico y Contexto práctico**:
Dividir un programa en métodos `static` reutilizables con firmas claras, distinguir procedimientos `void` de funciones con `return`, y comprender el paso por valor y el alcance local de parámetros en Java. En motores de cálculo, validadores y utilidades de dominio, modularizar responsabilidades evita duplicar lógica y facilita pruebas aisladas.

**Teoría detallada**:
Un método en `Main` agrupa una tarea con nombre propio. Como `main` es `static`, los métodos auxiliares invocados directamente desde él también llevan `static` por ahora. La **firma** incluye el nombre del método y la lista ordenada de tipos de sus parámetros (ej. `calcularDescuento(double precio, int porcentaje)`), precedida por el tipo de retorno.

Existen dos categorías claras:
- **Métodos `void`**: ejecutan una acción (como imprimir un encabezado) y no entregan ningún valor al llamador. Pueden usar `return;` vacío únicamente para salir de forma anticipada (*early return*).
- **Métodos con tipo de retorno (`int`, `double`, `boolean`, `String`, etc.)**: deben devolver un valor compatible en **todos** los caminos posibles de ejecución mediante `return expresion;`.

Java utiliza estrictamente **paso por valor**. Al pasar una variable primitiva como `int x = 10;` a `duplicar(int n)`, el parámetro `n` recibe una **copia** del valor `10` en su propio marco de pila; modificar `n = n * 2` dentro del método **no** altera la variable `x` original en `main`. Para conservar el nuevo valor, el método debe devolverlo con `return` y quien llama debe asignarlo.

**Comparación / Errores comunes**:
- **Calcular y devolver vs imprimir dentro**: un método que calcula un resultado (`static int sumar(int a, int b)`) debe devolverlo con `return` para poder reutilizarse en expresiones, pruebas o formatos distintos, en lugar de imprimirlo dentro.
- **Error común**: omitir `return` en una rama `else` de un método no-`void` hace que `javac` rechace el programa por "falta sentencia return".
- **Error común**: creer que reasignar un parámetro `int` dentro del método modifica la variable pasada desde `main`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Invocación y copia**: `main` tiene `int saldo = 50;` y llama a `aplicarBono(saldo)` creando un nuevo marco con parámetro `int monto = 50`.
2. **Paso 2 — Alcance aislado**: `monto += 20;` deja `monto = 70` dentro del método, mientras `saldo` en `main` sigue valiendo `50`.
3. **Paso 3 — Retorno con `return`**: `return monto;` copia `70` hacia `main` y destruye el marco local del método.
4. **Paso 4 — Recepción explícita**: `saldo = aplicarBono(saldo);` actualiza `saldo` a `70`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Método `void` para formato y método con retorno reutilizable*
```java
public class Main {
    static void imprimirTitulo(String modulo) {
        System.out.println("=== " + modulo + " ===");
    }

    static double calcularTotal(double precio, int cantidad) {
        return precio * cantidad;
    }

    public static void main(String[] args) {
        imprimirTitulo("Facturacion");
        double total = calcularTotal(12.5, 4);
        System.out.println("Total: " + total);
    }
}
```
- `expectedOutput`:
```text
=== Facturacion ===
Total: 50.0
```

2. *Demostración de paso por valor y retorno temprano (`early return`)*
```java
public class Main {
    static void intentarCambiar(int numero) {
        numero = 999;
    }

    static String clasificarAcceso(int edad) {
        if (edad < 0) {
            return "Edad invalida";
        }
        return edad >= 18 ? "Permitido" : "Restringido";
    }

    public static void main(String[] args) {
        int valor = 15;
        intentarCambiar(valor);
        System.out.println("Tras intentarCambiar: " + valor);
        System.out.println("Acceso: " + clasificarAcceso(valor));
    }
}
```
- `expectedOutput`:
```text
Tras intentarCambiar: 15
Acceso: Restringido
```

**Ejercicios prácticos**:

1. **`java-u3-l1-ex1` — Método `void` de saludo parametrizado** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar e invocar un método `static void` con un parámetro `String`.
   - **Enunciado**: Define `static void mostrarBienvenida(String nombre)` que imprima `"Bienvenido, " + nombre`. Llámalo desde `main` con `"Lucas"` y luego con `"Sofia"`.
   - **initialCode**:
```java
public class Main {
    // Define static void mostrarBienvenida(String nombre)

    public static void main(String[] args) {
        // Llama dos veces a mostrarBienvenida
    }
}
```
   - **expectedOutput**:
```text
Bienvenido, Lucas
Bienvenido, Sofia
```
   - **Validación**: `mustContain: ["static void mostrarBienvenida(String"]`.
   - **hint**: `System.out.println("Bienvenido, " + nombre);` dentro de `mostrarBienvenida`.

2. **`java-u3-l1-ex2` — Función pura de perímetro y área** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Escribir métodos `static` que reciben argumentos y devuelven resultados sin imprimir internamente.
   - **Enunciado**: Implementa `static int perimetro(int ancho, int alto)` y `static int area(int ancho, int alto)`. Desde `main`, con `ancho = 6` y `alto = 4`, imprime `Perimetro: 20` y `Area: 24`.
   - **initialCode**:
```java
public class Main {
    // Implementa perimetro y area

    public static void main(String[] args) {
        System.out.println("Perimetro: " + perimetro(6, 4));
        System.out.println("Area: " + area(6, 4));
    }
}
```
   - **expectedOutput**:
```text
Perimetro: 20
Area: 24
```
   - **Validación**: `mustContain: ["static int perimetro", "static int area", "return "]`.
   - **hint**: El perímetro es `2 * (ancho + alto)` y el área es `ancho * alto`.

3. **`java-u3-l1-ex3` — Reparar ruta sin `return` y paso por valor** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Garantizar que todas las ramas devuelvan un valor y capturar el retorno en lugar de asumir paso por referencia.
   - **Enunciado**: El método `ajustarPuntos` no devuelve nada en el caso `>= 100` y `main` ignora su valor devuelto. Haz que `ajustarPuntos(int puntos, int bono)` devuelva `100` si `puntos + bono > 100`, o `puntos + bono` en caso contrario; y actualiza `puntos` en `main` para imprimir `Puntos finales: 100`.
   - **initialCode**:
```java
public class Main {
    static int ajustarPuntos(int puntos, int bono) {
        int suma = puntos + bono;
        if (suma <= 100) {
            return suma;
        }
        // Falta el return cuando supera 100
    }

    public static void main(String[] args) {
        int puntos = 85;
        ajustarPuntos(puntos, 30); // Se descarta el retorno
        System.out.println("Puntos finales: " + puntos);
    }
}
```
   - **expectedOutput**: `Puntos finales: 100`
   - **Validación**: `mustContain: ["return 100;", "puntos = ajustarPuntos("]`.
   - **hint**: Agrega `return 100;` al final de `ajustarPuntos` y asigna `puntos = ajustarPuntos(puntos, 30);`.

4. **`java-u3-l1-ex4` — Validador modular de rango con composición de métodos** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar métodos booleanos, enteros y `void` manteniendo separación de responsabilidades.
   - **Enunciado**: Crea `static boolean esValido(int valor)` (devuelve `true` si `valor >= 1 && valor <= 50`), `static int duplicarSiValido(int valor)` (si `esValido(valor)` devuelve `valor * 2`, si no devuelve `0`) y `static void reportar(int valor)` que imprima `"Entrada " + valor + " -> " + duplicarSiValido(valor)`. En `main`, llama a `reportar(15)` y `reportar(70)`.
   - **initialCode**:
```java
public class Main {
    // Define esValido, duplicarSiValido y reportar

    public static void main(String[] args) {
        reportar(15);
        reportar(70);
    }
}
```
   - **expectedOutput**:
```text
Entrada 15 -> 30
Entrada 70 -> 0
```
   - **Validación**: `mustContain: ["static boolean esValido", "static int duplicarSiValido", "static void reportar"]`.
   - **hint**: Reutiliza `esValido(valor)` dentro de `duplicarSiValido(valor)`.

---

#### Lección U3-L02: Sobrecarga de métodos (*overloading*) y `varargs`

- **Código**: `U3-L02`
- **Título**: Sobrecarga de métodos (*overloading*) y `varargs`
- **previousTitles**: `["Sobrecargar un método", "Sobrecarga de Firmas"]`
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: `U3-L01`

**Objetivo pedagógico y Contexto práctico**:
Diseñar APIs de métodos cómodas y expresivas aplicando sobrecarga (*overloading*) por lista de parámetros y parámetros de longitud variable (`varargs`, `tipo... nombre`). En registradores de eventos, utilidades matemáticas o constructores flexibles, estas técnicas ofrecen una misma operación semántica adaptada a distintos datos de entrada.

**Teoría detallada**:
La **sobrecarga de métodos** permite definir varios métodos con el **mismo nombre** dentro de una clase, siempre que sus **listas de parámetros** difieran en cantidad, en tipos o en el orden de tipos (por ejemplo `registrar(String msg)` y `registrar(String msg, int nivel)`). En tiempo de compilación, `javac` elige la versión exacta según los argumentos de cada llamada. **Importante**: cambiar únicamente el tipo de retorno (ej. `int calcular(int x)` y `double calcular(int x)`) **no** es sobrecarga válida y genera error de compilación.

Por otro lado, cuando un método debe aceptar un número variable de argumentos del mismo tipo (0, 1, 3 o más), Java ofrece **`varargs`** con puntos suspensivos: `static int sumar(int... valores)`. Dentro del método, `valores` se comporta exactamente como un arreglo `int[]`, por lo que puedes consultar `valores.length` o recorrerlo con `for-each`.

Reglas clave de `varargs`:
1. Un método puede tener **un solo** parámetro `varargs`.
2. Debe ser siempre el **último** parámetro de la firma (ej. `static void etiquetar(String prefijo, int... ids)`).
3. Si existe una sobrecarga exacta sin `varargs` (por ejemplo `sumar(int a, int b)`) y otra con `varargs` (`sumar(int... valores)`), Java prioriza la coincidencia exacta.

**Comparación / Errores comunes**:
- **Sobrecarga vs `varargs`**: usa sobrecarga cuando los significados o tipos de parámetros cambian; usa `varargs` cuando aceptas de `0` a `N` elementos homogéneos.
- **Error común**: intentar colocar otro parámetro después de `varargs` (`static void f(int... nums, String etiqueta)`), lo cual es ilegal en Java.
- **Error común**: crear sobrecargas ambiguas entre `f(int a, double b)` y `f(double a, int b)` y llamar `f(1, 2)` (ninguna es más específica y `javac` falla por ambigüedad).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Resolución estática**: `mostrar("OK")` busca firma `(String)` → ejecuta versión 1; `mostrar(42)` busca firma `(int)` → ejecuta versión 2.
2. **Paso 2 — Empaquetado `varargs`**: la llamada `sumar(4, 5, 6)` crea automáticamente un arreglo temporal `{4, 5, 6}` en `valores`.
3. **Paso 3 — Caso cero argumentos**: `sumar()` pasa un arreglo vacío de longitud `0` (`valores.length == 0`).
4. **Paso 4 — Prioridad de firma exacta**: si existen `eco(int x)` y `eco(int... xs)`, `eco(7)` elige la firma exacta sin empaquetar arreglo.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Sobrecarga limpia por tipo y cantidad de parámetros*
```java
public class Main {
    static void enviar(String mensaje) {
        System.out.println("[INFO] " + mensaje);
    }

    static void enviar(String mensaje, int codigo) {
        System.out.println("[COD " + codigo + "] " + mensaje);
    }

    static void enviar(int numero) {
        System.out.println("[NUM] " + numero);
    }

    public static void main(String[] args) {
        enviar("Inicio");
        enviar("Timeout", 504);
        enviar(99);
    }
}
```
- `expectedOutput`:
```text
[INFO] Inicio
[COD 504] Timeout
[NUM] 99
```

2. *Método con parámetro fijo seguido de `varargs`*
```java
public class Main {
    static String unirConEtiqueta(String etiqueta, int... numeros) {
        int suma = 0;
        for (int n : numeros) {
            suma += n;
        }
        return etiqueta + " (" + numeros.length + " items) = " + suma;
    }

    public static void main(String[] args) {
        System.out.println(unirConEtiqueta("Lote A", 10, 20, 30));
        System.out.println(unirConEtiqueta("Lote Vacio"));
    }
}
```
- `expectedOutput`:
```text
Lote A (3 items) = 60
Lote Vacio (0 items) = 0
```

**Ejercicios prácticos**:

1. **`java-u3-l2-ex1` — Sobrecargar `formatear` para `int` y `String`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Definir dos versiones sobrecargadas de un mismo método diferenciadas por tipo de parámetro.
   - **Enunciado**: Implementa dos métodos llamados `formatear`: uno recibe `int id` y devuelve `"#" + id`; el otro recibe `String texto` y devuelve `"[" + texto + "]"`. Imprime `formatear(7)` y `formatear("activo")` en líneas separadas.
   - **initialCode**:
```java
public class Main {
    // Define ambas sobrecargas de formatear

    public static void main(String[] args) {
        System.out.println(formatear(7));
        System.out.println(formatear("activo"));
    }
}
```
   - **expectedOutput**:
```text
#7
[activo]
```
   - **Validación**: `mustContain: ["static String formatear(int", "static String formatear(String"]`.
   - **hint**: Ambas sobrecargas devuelven `String`, pero sus parámetros son `int` y `String`.

2. **`java-u3-l2-ex2` — Promedio flexible con `varargs`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Recibir un número arbitrario de enteros mediante `int... valores` y calcular su promedio manejando longitud cero.
   - **Enunciado**: Crea `static double promedio(int... valores)`. Si `valores.length == 0`, devuelve `0.0`; en caso contrario suma los elementos y devuelve el promedio decimal exacto (`(double) suma / valores.length`). Imprime `promedio(10, 15, 20)` y `promedio()` en líneas separadas.
   - **initialCode**:
```java
public class Main {
    // Define static double promedio(int... valores)

    public static void main(String[] args) {
        System.out.println(promedio(10, 15, 20));
        System.out.println(promedio());
    }
}
```
   - **expectedOutput**:
```text
15.0
0.0
```
   - **Validación**: `mustContain: ["int... valores", "valores.length == 0", "(double)"]`.
   - **hint**: Comprueba `if (valores.length == 0) return 0.0;` al principio para evitar dividir por cero.

3. **`java-u3-l2-ex3` — Corregir posición de `varargs` y falsa sobrecarga por retorno** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar que dos métodos no pueden diferenciarse solo por tipo de retorno y que `varargs` debe ir al final.
   - **Enunciado**: El código siguiente tiene dos errores de compilación: `varargs` está antes de `String etiqueta`, y las dos versiones `doble(int)` chocan porque solo cambian en el retorno. Renombra o diferencia la segunda versión para que reciba `double` (`static double doble(double x)`) y coloca `int... valores` al final en `etiquetarSuma`. Imprime `6`, `7.0` y `Total: 15`.
   - **initialCode**:
```java
public class Main {
    static int doble(int x) { return x * 2; }
    static double doble(int x) { return x * 2.0; } // Error: firma duplicada

    static String etiquetarSuma(int... valores, String etiqueta) { // Error: varargs debe ir al final
        int s = 0;
        for (int v : valores) s += v;
        return etiqueta + ": " + s;
    }

    public static void main(String[] args) {
        System.out.println(doble(3));
        System.out.println(doble(3.5));
        System.out.println(etiquetarSuma("Total", 4, 5, 6));
    }
}
```
   - **expectedOutput**:
```text
6
7.0
Total: 15
```
   - **Validación**: `mustContain: ["static double doble(double", "String etiqueta, int... valores"]`.
   - **hint**: Cambia el segundo `doble(int x)` a `doble(double x)` e invierte el orden de parámetros de `etiquetarSuma`.

4. **`java-u3-l2-ex4` — Registrador versátil con sobrecarga y `varargs`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar una sobrecarga específica (1 parámetro) con otra parametrizada + `varargs` (mínimo o varios elementos).
   - **Enunciado**: Implementa:
     - `static void registrar(String evento)` que imprima `"EVENTO: " + evento`.
     - `static void registrar(String evento, int... codigos)` que construya con `StringBuilder` la línea `"EVENTO: " + evento + " [" + codigos separados por ", " + "]"` (si `codigos.length == 0`, solo `"EVENTO: " + evento`).
     Llama en `main` a `registrar("Inicio")`, `registrar("Errores", 404, 500)` y `registrar("Ping", 200)`.
   - **initialCode**:
```java
public class Main {
    // Define ambas versiones de registrar

    public static void main(String[] args) {
        registrar("Inicio");
        registrar("Errores", 404, 500);
        registrar("Ping", 200);
    }
}
```
   - **expectedOutput**:
```text
EVENTO: Inicio
EVENTO: Errores [404, 500]
EVENTO: Ping [200]
```
   - **Validación**: `mustContain: ["static void registrar(String evento)", "int... codigos", "StringBuilder"]`.
   - **hint**: Cuando llamas a `registrar("Inicio")`, Java escoge la firma exacta `(String)` sin crear un arreglo `varargs`. En el bucle `for (int i = 0; i < codigos.length; i++)`, añade `", "` solo si `i > 0`.

---

#### Lección U3-L03: Arreglos 1D y matrices 2D

- **Código**: `U3-L03`
- **Título**: Arreglos 1D y matrices 2D
- **previousTitles**: `["Declarar un arreglo y leer un elemento", "Bancos de Memoria Lineales", "Actualizar un elemento por índice", "Recorrido de Índice", "Leer un valor de una matriz", "Coordenadas de Cuadrícula", "Recorrer un arreglo con for-each", "Procesamiento por Lotes", "Encontrar el valor máximo de un arreglo", "La Anomalía Más Alta"]`
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: `U3-L02`

**Objetivo pedagógico y Contexto práctico**:
Declarar, inicializar, modificar y recorrer arreglos unidimensionales (`int[]`) y matrices bidimensionales (`int[][]`) —tanto rectangulares como irregulares (*jagged arrays*)—, aplicando algoritmos lineales básicos (búsqueda, máximo, suma por fila/columna, transpuesta) y formateo con `java.util.Arrays`. En tableros de juego, series de sensores por lote y tablas numéricas, los arreglos ofrecen acceso directo en tiempo constante por índice.

**Teoría detallada**:
Un **arreglo** en Java almacena una secuencia de tamaño **fijo** de elementos del mismo tipo en posiciones contiguas indexadas desde `0` hasta `arreglo.length - 1`. Puedes crearlo con tamaño inicial por defecto (`int[] notas = new int[4];`, inicializado con `0`) o con valores literales (`int[] notas = {12, 18, 15};`). Nota que `.length` en un arreglo es un **atributo** (sin paréntesis), a diferencia de `String.length()`.

Para inspeccionar un arreglo en consola no debes imprimir la referencia directa (`System.out.println(notas)` imprime algo como `[I@4617c264`), sino usar `java.util.Arrays.toString(notas)` que produce `[12, 18, 15]`.

Una **matriz 2D** (`int[][] tablero = {{1, 2, 3}, {4, 5, 6}};`) es un arreglo cuyos elementos son otros arreglos (filas). `tablero.length` indica el número de filas (`2`), `tablero[fila].length` el número de columnas de esa fila (`3`), y `tablero[1][2]` accede a la segunda fila, tercera columna (`6`). Para imprimir una matriz en una sola línea puedes usar `Arrays.deepToString(tablero)`.

Como cada fila es un arreglo independiente, Java soporta de forma nativa **matrices irregulares (*jagged arrays*)**, donde cada fila tiene una longitud distinta (`int[][] lotes = {{2, 4}, {1, 3, 5, 7}, {9}};`, o creando filas separadas `lotes[0] = new int[2]; lotes[1] = new int[4];`). Por eso el bucle interno **siempre** debe usar `matriz[fila].length` en lugar de suponer un ancho fijo. En matrices rectangulares de `F × C`, también son frecuentes las **operaciones matriciales clásicas**, como sumar por columna (fijando `col` en el bucle externo y recorriendo `fila` en el interno) o construir la **matriz transpuesta** (`transpuesta[col][fila] = matriz[fila][col]` de tamaño `C × F`).

Los algoritmos lineales sobre arreglos (buscar un elemento, calcular el máximo o sumar una fila) recorren el arreglo una sola vez iniciando acumuladores de manera segura (por ejemplo `int max = datos[0];` cuando el arreglo no está vacío, para funcionar también con números negativos).

**Comparación / Errores comunes**:
- **`for` con índice vs `for-each`**: usa `for (int i = 0; i < a.length; i++)` cuando necesites modificar elementos (`a[i] = ...`) o conocer la posición `i`; usa `for (int v : a)` para lectura limpia.
- **Matriz rectangular vs matriz irregular (*jagged*)**: en una matriz irregular, usar `matriz[0].length` dentro del bucle interno falla con `ArrayIndexOutOfBoundsException` si la fila `0` es más larga que la fila `i`, o ignora elementos si es más corta; usa siempre `matriz[fila].length`.
- **Error común**: acceder a `datos[datos.length]` lanza `ArrayIndexOutOfBoundsException` porque el último índice válido es `datos.length - 1`.
- **Error común**: inicializar `int max = 0;` antes de recorrer un arreglo con todos los valores negativos `{-10, -3, -8}` devuelve erróneamente `0`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Índices base cero**: `int[] v = {10, 20, 30};` coloca `10` en `[0]`, `20` en `[1]` y `30` en `[2]` (`v.length == 3`).
2. **Paso 2 — Mutación en sitio**: `v[1] = 99;` reemplaza `20` directamente en esa celda; `Arrays.toString(v)` muestra `[10, 99, 30]`.
3. **Paso 3 — Matriz irregular (*jagged array*)**: en `int[][] j = {{2, 4}, {1, 3, 5, 7}};`, `j[0].length` vale `2` y `j[1].length` vale `4`; cada fila se recorre hasta `j[fila].length`.
4. **Paso 4 — Transpuesta y suma por columna**: en una matriz `2 × 3`, intercambiar índices `t[col][fila] = m[fila][col]` produce una matriz `3 × 2` y fijar `col` permite sumar verticalmente.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Arreglo 1D, actualización, `Arrays.toString` y máximo lineal*
```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] lecturas = {14, 28, 9, 41, 17};
        lecturas[2] = 35;

        int max = lecturas[0];
        for (int valor : lecturas) {
            if (valor > max) {
                max = valor;
            }
        }

        System.out.println("Arreglo: " + Arrays.toString(lecturas));
        System.out.println("Longitud: " + lecturas.length);
        System.out.println("Maximo: " + max);
    }
}
```
- `expectedOutput`:
```text
Arreglo: [14, 28, 35, 41, 17]
Longitud: 5
Maximo: 41
```

2. *Matriz irregular (`matriz[fila].length`) y transpuesta de matriz rectangular*
```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[][] irregular = {
            {2, 4},
            {1, 3, 5, 7},
            {9}
        };

        for (int fila = 0; fila < irregular.length; fila++) {
            int sumaFila = 0;
            for (int col = 0; col < irregular[fila].length; col++) {
                sumaFila += irregular[fila][col];
            }
            System.out.println("Fila " + fila + " (cols=" + irregular[fila].length + "): " + sumaFila);
        }

        int[][] rect = {
            {1, 2, 3},
            {4, 5, 6}
        };
        int[][] transpuesta = new int[3][2];
        for (int f = 0; f < rect.length; f++) {
            for (int c = 0; c < rect[f].length; c++) {
                transpuesta[c][f] = rect[f][c];
            }
        }
        System.out.println("Transpuesta: " + Arrays.deepToString(transpuesta));
    }
}
```
- `expectedOutput`:
```text
Fila 0 (cols=2): 6
Fila 1 (cols=4): 16
Fila 2 (cols=1): 9
Transpuesta: [[1, 4], [2, 5], [3, 6]]
```

**Ejercicios prácticos**:

1. **`java-u3-l3-ex1` — Crear, actualizar y formatear un arreglo 1D** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar `new int[]`, asignar por índice e imprimir con `Arrays.toString`.
   - **Enunciado**: Crea `int[] codigos = new int[3];`, asigna `10` al primer elemento, `20` al segundo y `30` al tercero; luego cambia el segundo elemento (`índice 1`) a `99`. Imprime `Codigos: [10, 99, 30]` usando `Arrays.toString`.
   - **initialCode**:
```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        // Crea codigos de tamaño 3, asigna valores, actualiza índice 1 e imprime
    }
}
```
   - **expectedOutput**: `Codigos: [10, 99, 30]`
   - **Validación**: `mustContain: ["new int[3]", "codigos[1] = 99", "Arrays.toString("]`.
   - **hint**: Recuerda que los índices válidos de un arreglo de tamaño `3` son `0`, `1` y `2`.

2. **`java-u3-l3-ex2` — Búsqueda lineal de índice en arreglo** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Implementar una búsqueda lineal en un método que devuelva el primer índice coincidente o `-1`.
   - **Enunciado**: Implementa `static int buscarIndice(int[] datos, int objetivo)` que recorra `datos` con un `for` clásico y devuelva el índice de la primera aparición de `objetivo`, o `-1` si no existe. Con `int[] datos = {15, 42, 8, 42, 19};`, imprime `Posicion de 42: 1` y `Posicion de 99: -1`.
   - **initialCode**:
```java
public class Main {
    // Define static int buscarIndice(int[] datos, int objetivo)

    public static void main(String[] args) {
        int[] datos = {15, 42, 8, 42, 19};
        System.out.println("Posicion de 42: " + buscarIndice(datos, 42));
        System.out.println("Posicion de 99: " + buscarIndice(datos, 99));
    }
}
```
   - **expectedOutput**:
```text
Posicion de 42: 1
Posicion de 99: -1
```
   - **Validación**: `mustContain: ["datos.length", "return i;", "return -1;"]`.
   - **hint**: En cuanto `datos[i] == objetivo`, ejecuta `return i;` inmediatamente.

3. **`java-u3-l3-ex3` — Reparar límite de índice y máximo con negativos** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un acceso fuera de rango (`<= .length`) y un valor inicial erróneo `max = 0` en datos negativos.
   - **Enunciado**: El método `maximo(int[] arr)` siguiente falla con `ArrayIndexOutOfBoundsException` y además usa `0` como máximo inicial, lo cual fallaría con números negativos. Corrige ambas fallas para que con `int[] temperaturas = {-12, -4, -19, -7};` imprima `Maximo negativo: -4`.
   - **initialCode**:
```java
public class Main {
    static int maximo(int[] arr) {
        int max = 0; // Bug con valores negativos
        for (int i = 0; i <= arr.length; i++) { // Bug de límite
            if (arr[i] > max) {
                max = arr[i];
            }
        }
        return max;
    }

    public static void main(String[] args) {
        int[] temperaturas = {-12, -4, -19, -7};
        System.out.println("Maximo negativo: " + maximo(temperaturas));
    }
}
```
   - **expectedOutput**: `Maximo negativo: -4`
   - **Validación**: `mustContain: ["arr[0]", "i < arr.length"]`.
   - **hint**: Inicializa `int max = arr[0];` y cambia la condición del bucle a `i < arr.length`.

4. **`java-u3-l3-ex4` — Matriz irregular (`lotes[i].length`) y suma por columna** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Recorrer una matriz irregular (*jagged array*) respetando la longitud variable de cada fila y calcular la suma por columna de una matriz rectangular.
   - **Enunciado**:
     1. Dada la matriz irregular `int[][] lotes = {{4, 6}, {1, 2, 3, 4}, {5}};`, suma cada fila usando `lotes[i].length` e imprime `Lote 0: 10`, `Lote 1: 10`, `Lote 2: 5`.
     2. Dada la matriz `2×3` `int[][] tabla = {{1, 2, 3}, {4, 5, 6}};`, calcula la suma de cada una de sus `3` columnas en `int[] sumaCols = new int[3];` e imprime `Columnas: [5, 7, 9]` con `Arrays.toString(sumaCols)`.
   - **initialCode**:
```java
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[][] lotes = {
            {4, 6},
            {1, 2, 3, 4},
            {5}
        };
        int[][] tabla = {
            {1, 2, 3},
            {4, 5, 6}
        };
        // 1. Suma cada fila de lotes usando lotes[i].length
        // 2. Suma cada columna de tabla e imprime Columnas: [5, 7, 9]
    }
}
```
   - **expectedOutput**:
```text
Lote 0: 10
Lote 1: 10
Lote 2: 5
Columnas: [5, 7, 9]
```
   - **Validación**: `mustContain: ["lotes[i].length", "new int[3]", "Arrays.toString("]`.
   - **hint**: Para sumar por columna en `tabla`, recorre `for (int col = 0; col < tabla[0].length; col++)` en el bucle externo y `for (int fila = 0; fila < tabla.length; fila++)` en el interno.

---

#### Lección U3-L04: Recursividad limpia

- **Código**: `U3-L04`
- **Título**: Recursividad limpia
- **previousTitles**: `[]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U3-L03`

**Objetivo pedagógico y Contexto práctico**:
Diseñar métodos recursivos correctos definiendo un caso base claro y un paso recursivo que reduzca el problema hacia dicho caso, comprendiendo cómo se apilan y resuelven las llamadas en el *call stack*. En recorridos de árboles, descomposición matemática y búsqueda sobre secuencias ordenadas, pensar recursivamente aporta soluciones limpias y concisas.

**Teoría detallada**:
Un método es **recursivo** cuando se llama a sí mismo para resolver una versión más pequeña del mismo problema. Toda recursión sana exige exactamente dos piezas:
1. **Caso base**: la condición más simple cuya respuesta se conoce directamente y **detiene** las llamadas sucesivas (ej. `if (n <= 1) return 1;` o `if (indice == arr.length) return 0;`).
2. **Paso recursivo**: llama al mismo método acercando los argumentos al caso base (ej. `n - 1` o `indice + 1`), nunca con los mismos valores ni alejándose.

En memoria, cada llamada recursiva crea un nuevo **marco de pila (*stack frame*)** con sus propios parámetros y variables locales. Las llamadas se apilan hasta alcanzar el caso base y luego se **desenrollan** en orden inverso, devolviendo resultados parciales hacia la llamada anterior. Si falta el caso base o nunca se alcanza, la pila crece sin límite hasta lanzar `StackOverflowError`.

Aunque muchas recursiones lineales simples pueden escribirse también con un bucle `for` o `while`, practicar con suma acumulada, factorial o búsqueda recursiva sobre un arreglo permite dominar el trazado de pila antes de enfrentar estructuras jerárquicas.

**Comparación / Errores comunes**:
- **Recursión vs bucle**: un bucle no consume marcos adicionales de pila (`O(1)` memoria), por lo que conviene para iteraciones muy largas; la recursión brilla cuando el problema se define de forma natural sobre subproblemas (factorial, potencias, búsqueda binaria, árboles).
- **Error común**: olvidar `return` delante de la llamada recursiva (escribir `sumarHasta(n - 1);` en lugar de `return n + sumarHasta(n - 1);`).
- **Error común**: escribir un caso base inalcanzable para entradas frontera (ej. `if (n == 0)` cuando alguien pasa `n = -1` o avanza de 2 en 2).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Apilado (`factorial(3)`)**: `factorial(3)` espera `3 * factorial(2)` → `factorial(2)` espera `2 * factorial(1)` → `factorial(1)` alcanza el caso base.
2. **Paso 2 — Caso base**: `factorial(1)` devuelve `1` inmediatamente sin crear otro marco.
3. **Paso 3 — Desenrollado 1**: `factorial(2)` recibe `1`, calcula `2 * 1` y devuelve `2`.
4. **Paso 4 — Desenrollado final**: `factorial(3)` recibe `2`, calcula `3 * 2` y entrega `6` a `main`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Suma recursiva y trazado de bajada/subida en pila*
```java
public class Main {
    static int sumaHasta(int n) {
        if (n <= 0) {
            return 0;
        }
        return n + sumaHasta(n - 1);
    }

    static void cuentaAtras(int n) {
        if (n == 0) {
            System.out.println("Despegue!");
            return;
        }
        System.out.println("T-" + n);
        cuentaAtras(n - 1);
    }

    public static void main(String[] args) {
        System.out.println("Suma 1..5: " + sumaHasta(5));
        cuentaAtras(3);
    }
}
```
- `expectedOutput`:
```text
Suma 1..5: 15
T-3
T-2
T-1
Despegue!
```

2. *Suma recursiva de elementos de un arreglo por índice*
```java
public class Main {
    static int sumarArreglo(int[] arr, int indice) {
        if (indice >= arr.length) {
            return 0;
        }
        return arr[indice] + sumarArreglo(arr, indice + 1);
    }

    public static void main(String[] args) {
        int[] valores = {4, 7, 9, 5};
        System.out.println("Total arreglo: " + sumarArreglo(valores, 0));
    }
}
```
- `expectedOutput`:
```text
Total arreglo: 25
```

**Ejercicios prácticos**:

1. **`java-u3-l4-ex1` — Factorial recursivo con caso base seguro** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir un método recursivo con caso base `n <= 1` y multiplicación en el retorno.
   - **Enunciado**: Implementa `static long factorial(int n)` usando recursividad (`n <= 1` devuelve `1L`; en otro caso `n * factorial(n - 1)`). Imprime el resultado para `0` y `5` en líneas separadas (`1` y `120`).
   - **initialCode**:
```java
public class Main {
    // Define static long factorial(int n) de forma recursiva

    public static void main(String[] args) {
        System.out.println(factorial(0));
        System.out.println(factorial(5));
    }
}
```
   - **expectedOutput**:
```text
1
120
```
   - **Validación**: `mustContain: ["factorial(n - 1)", "if (n <= 1)"]`.
   - **hint**: `return n * factorial(n - 1);` cuando `n > 1`.

2. **`java-u3-l4-ex2` — Potencia recursiva `base^exponente`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Reducir un problema numérico por decremento del exponente hacia `exponente == 0`.
   - **Enunciado**: Define `static int potencia(int base, int exponente)` de forma recursiva (supón `exponente >= 0`): si `exponente == 0` devuelve `1`; si no, devuelve `base * potencia(base, exponente - 1)`. En `main`, imprime `2^5 = 32` y `5^0 = 1`.
   - **initialCode**:
```java
public class Main {
    // Define static int potencia(int base, int exponente)

    public static void main(String[] args) {
        System.out.println("2^5 = " + potencia(2, 5));
        System.out.println("5^0 = " + potencia(5, 0));
    }
}
```
   - **expectedOutput**:
```text
2^5 = 32
5^0 = 1
```
   - **Validación**: `mustContain: ["potencia(base, exponente - 1)", "exponente == 0"]`.
   - **hint**: El caso base `exponente == 0` devuelve `1`, evitando multiplicar infinitamente.

3. **`java-u3-l4-ex3` — Reparar caso base ausente y progreso detenido** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Diagnosticar un futuro `StackOverflowError` por caso base inalcanzable y corregir la llamada recursiva.
   - **Enunciado**: El método `contarDigitos(int n)` pretende contar cuántos dígitos tiene un entero positivo (ej. `4096` tiene `4`, `0` tiene `1`), pero divide mal o entra en bucle infinito para `0` y números de un dígito. Repara el caso base (`n < 10` devuelve `1`) y asegúrate de reducir `n / 10` para imprimir `Digitos 4096: 4` y `Digitos 0: 1`.
   - **initialCode**:
```java
public class Main {
    static int contarDigitos(int n) {
        if (n == 0) {
            return 0; // Bug: para 0 devuelve 0 y para positivos nunca para si no reduce
        }
        return 1 + contarDigitos(n); // Bug: pasa n sin dividir entre 10
    }

    public static void main(String[] args) {
        System.out.println("Digitos 4096: " + contarDigitos(4096));
        System.out.println("Digitos 0: " + contarDigitos(0));
    }
}
```
   - **expectedOutput**:
```text
Digitos 4096: 4
Digitos 0: 1
```
   - **Validación**: `mustContain: ["n < 10", "contarDigitos(n / 10)"]`.
   - **hint**: Si `n < 10` (cubre `0..9`), devuelve `1`; si no, `return 1 + contarDigitos(n / 10);`.

4. **`java-u3-l4-ex4` — Búsqueda recursiva en arreglo** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar arreglos e índices con dos casos base recursivos (fin del arreglo o elemento encontrado).
   - **Enunciado**: Implementa `static boolean contiene(int[] arr, int objetivo, int indice)`: si `indice >= arr.length` devuelve `false`; si `arr[indice] == objetivo` devuelve `true`; en caso contrario llama a `contiene(arr, objetivo, indice + 1)`. Con `int[] claves = {11, 24, 37, 48};`, imprime `Contiene 37: true` y `Contiene 19: false`.
   - **initialCode**:
```java
public class Main {
    // Define static boolean contiene(int[] arr, int objetivo, int indice)

    public static void main(String[] args) {
        int[] claves = {11, 24, 37, 48};
        System.out.println("Contiene 37: " + contiene(claves, 37, 0));
        System.out.println("Contiene 19: " + contiene(claves, 19, 0));
    }
}
```
   - **expectedOutput**:
```text
Contiene 37: true
Contiene 19: false
```
   - **Validación**: `mustContain: ["indice >= arr.length", "arr[indice] == objetivo", "contiene(arr, objetivo, indice + 1)"]`.
   - **hint**: Verifica primero el límite `indice >= arr.length` antes de acceder a `arr[indice]`.

---

#### Examen de la Unidad 3: Métodos, arreglos y recursividad

- **ID del examen**: `java-u3-exam`
- **Título**: Examen de la Unidad 3: Métodos, arreglos y recursividad (`metodos-y-arreglos`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 4 (`poo-en-java`)

##### Parte 1 — Teoría

1. **`java-u3-q1`** *(Tema: Paso por valor en Java)*
   - **Enunciado**: Si `main` declara `int x = 10;` y llama a `static void modificar(int a) { a = 50; }`, ¿qué vale `x` al regresar a `main`?
   - **Opciones**:
     - `A`: `50`, porque `a` apunta a la misma variable de `main`.
     - `B`: `0`, porque se reinicia al salir del método.
     - `C`: `10`, porque Java pasa los argumentos por valor y `a` es una copia local.
     - `D`: Error de compilación por no usar `return`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Los parámetros primitivos reciben una copia del valor; cambiar la copia no afecta la variable original en el llamador.

2. **`java-u3-q2`** *(Tema: Sobrecarga y `varargs`)*
   - **Enunciado**: ¿Cuál de estas declaraciones de métodos dentro de la misma clase es **inválida** en Java?
   - **Opciones**:
     - `A`: `static void log(String a)` junto con `static void log(String a, int b)`
     - `B`: `static int calc(int a)` junto con `static double calc(int a)`
     - `C`: `static void unir(String prefijo, int... datos)`
     - `D`: `static void mostrar(int x)` junto con `static void mostrar(double x)`
   - **Respuesta correcta**: `B`
   - **Explicación**: La sobrecarga se distingue únicamente por el nombre y los tipos/cantidad de parámetros; cambiar solo el tipo de retorno no compila.

3. **`java-u3-q3`** *(Tema: Arreglos 1D y matrices 2D)*
   - **Enunciado**: Dada `int[][] tabla = {{10, 20, 30}, {40, 50}};`, ¿qué valores producen `tabla.length` y `tabla[1].length` respectivamente?
   - **Opciones**:
     - `A`: `2` y `2`
     - `B`: `2` y `3`
     - `C`: `3` y `2`
     - `D`: `5` y `2`
   - **Respuesta correcta**: `A`
   - **Explicación**: `tabla` contiene `2` filas (`tabla.length == 2`), y la segunda fila `{40, 50}` tiene `2` elementos (`tabla[1].length == 2`).

4. **`java-u3-q4`** *(Tema: Búsqueda de máximo)*
   - **Enunciado**: ¿Por qué conviene inicializar `int max = arr[0];` en vez de `int max = 0;` al buscar el mayor elemento de un arreglo no vacío?
   - **Opciones**:
     - `A`: Porque `arr[0]` evita tener que usar un bucle `for`.
     - `B`: Porque `0` solo funciona para arreglos de tipo `double`.
     - `C`: Porque si todos los elementos son negativos, inicializar en `0` devolvería erróneamente `0` como máximo.
     - `D`: Porque `arr[0]` convierte automáticamente el arreglo en ordenado.
   - **Respuesta correcta**: `C`
   - **Explicación**: El candidato inicial debe provenir de los propios datos para soportar rangos negativos o desplazados.

5. **`java-u3-q5`** *(Tema: Recursividad)*
   - **Enunciado**: ¿Qué ocurre si un método recursivo omite su caso base o no reduce los argumentos hacia él?
   - **Opciones**:
     - `A`: El compilador lo transforma en un `for` finito automáticamente.
     - `B`: El método devuelve `0` al décimo intento.
     - `C`: Se apilan marcos de llamada hasta agotar la pila y lanzar `StackOverflowError`.
     - `D`: Se ejecuta una única vez e ignora la autollamada.
   - **Respuesta correcta**: `C`
   - **Explicación**: Cada llamada recursiva consume espacio en la pila de llamadas (*call stack*); sin condición de parada alcanzable, la memoria de pila se desborda.

##### Parte 2 — Práctica

1. **`java-u3-p1` — Estadísticas de arreglo con sobrecarga y `varargs`**
   - **Habilidad evaluada**: Combinar arreglos, `varargs`, sobrecarga de métodos y `Arrays.toString`.
   - **Enunciado**: Define dos métodos sobrecargados llamados `resumir`:
     1. `static int resumir(int... valores)`: devuelve la suma de todos los valores recibidos.
     2. `static String resumir(String titulo, int[] datos)`: calcula el mínimo y el máximo del arreglo `datos` (no vacío) y devuelve `titulo + " -> min=" + min + ", max=" + max`.
     En `main`, con `int[] serie = {18, -3, 27, 9};`, imprime `Arrays.toString(serie)`, `Suma varargs: 45` (llamando `resumir(10, 15, 20)`) y `resumir("Serie", serie)`.
   - **initialCode**:
```java
import java.util.Arrays;

public class Main {
    // Implementa ambas sobrecargas de resumir

    public static void main(String[] args) {
        int[] serie = {18, -3, 27, 9};
        System.out.println(Arrays.toString(serie));
        System.out.println("Suma varargs: " + resumir(10, 15, 20));
        System.out.println(resumir("Serie", serie));
    }
}
```
   - **expectedOutput**:
```text
[18, -3, 27, 9]
Suma varargs: 45
Serie -> min=-3, max=27
```
   - **Validación**: `mustContain: ["int... valores", "String titulo, int[] datos", "Arrays.toString"]`.
   - **hint**: Inicializa `min = datos[0]` y `max = datos[0]` dentro del segundo `resumir`.

2. **`java-u3-p2` — Suma recursiva de fila en matriz 2D**
   - **Habilidad evaluada**: Integrar matrices 2D con recursividad limpia y caso base por índice de columna.
   - **Enunciado**: Implementa `static int sumarFilaRec(int[] fila, int col)` que sume recursivamente los elementos de `fila` desde `col` hasta el final (`if (col >= fila.length) return 0;`). Con `int[][] grid = {{3, 6, 9}, {5, 10, 15}};`, recorre las filas en `main` invocando `sumarFilaRec(grid[i], 0)` para imprimir:
     `Fila 0: 18`
     `Fila 1: 30`
   - **initialCode**:
```java
public class Main {
    // Implementa static int sumarFilaRec(int[] fila, int col)

    public static void main(String[] args) {
        int[][] grid = {
            {3, 6, 9},
            {5, 10, 15}
        };
        // Recorre las filas usando sumarFilaRec
    }
}
```
   - **expectedOutput**:
```text
Fila 0: 18
Fila 1: 30
```
   - **Validación**: `mustContain: ["sumarFilaRec(fila, col + 1)", "col >= fila.length"]`.
   - **hint**: En `main`, un `for (int i = 0; i < grid.length; i++)` pasa cada subarreglo `grid[i]` y `0` como columna inicial.

---

### Unidad 4: Programación Orientada a Objetos sólida (`poo-en-java`)

#### Lección U4-L01: Clases, objetos, constructores y encapsulación

- **Código**: `U4-L01`
- **Título**: Clases, objetos, constructores y encapsulación
- **previousTitles**: `["Definir una clase y una referencia", "Esquemas de Clases", "Crear una instancia con new", "Instanciación de Objetos", "Inicializar un objeto con un constructor", "Protocolos de Constructores", "Mantener estado independiente en objetos", "Mutación de Estado", "Definir una clase y crear una instancia", "Ensamblador de Drones", "Crear y consultar una instancia", "Quiz de Matriz de Referencia"]`
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: Examen de la Unidad 3

**Objetivo pedagógico y Contexto práctico**:
Modelar entidades del dominio mediante clases, crear instancias independientes con `new`, inicializar invariantes en constructores usando `this` y proteger el estado interno con atributos `private` y getters/setters validados. En cuentas bancarias, usuarios o inventarios, la encapsulación impide estados imposibles como saldos negativos o nombres vacíos.

**Teoría detallada**:
Una **clase** es el plano que define qué datos (**atributos** o campos) y qué comportamientos (**métodos**) tendrá cada objeto. Al declarar `Cuenta c;` solo creas una variable de referencia (inicialmente sin objeto o `null`); es el operador `new Cuenta(...)` el que reserva memoria en el *heap*, ejecuta el **constructor** y devuelve la referencia al objeto concreto. Cada instancia conserva su propio estado independiente en sus campos de instancia.

Un **constructor** tiene exactamente el mismo nombre que la clase, no declara tipo de retorno (ni siquiera `void`) y permite recibir parámetros para inicializar el objeto en un estado válido desde su nacimiento. Cuando el parámetro tiene el mismo nombre que el atributo (ej. `saldo`), la palabra clave `this` distingue al atributo del objeto actual (`this.saldo = saldo;`).

La **encapsulación** consiste en marcar los atributos como `private` para ocultar su representación interna y exponer únicamente métodos `public` o de paquete controlados (*getters* para leer y *setters* o métodos de negocio para modificar tras validar reglas). Así garantizas que nadie desde fuera escriba `cuenta.saldo = -500;` saltándose las validaciones.

*(Nota de sandbox: en un único archivo `Main.java`, solo `Main` lleva `public`; tus clases auxiliares van como `class Cuenta { ... }` en el mismo archivo).*

**Comparación / Errores comunes**:
- **Atributos `public` vs `private` + métodos**: exponer campos públicos rompe los invariantes de la clase; encapsular con `private` permite validar cambios en un único lugar.
- **Error común**: escribir `void Cuenta(...)` convierte al constructor en un método común y hace que `new Cuenta(...)` deje de invocarlo.
- **Error común**: olvidar `this.campo = campo;` y escribir `campo = campo;` asignando el parámetro sobre sí mismo mientras el atributo queda en `0` o `null`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Referencia sin objeto**: `Dispositivo d = null;` ocupa espacio para una dirección, pero aún no existe instancia (`d == null` es `true`).
2. **Paso 2 — Instanciación con `new`**: `new Dispositivo("S1", 80)` crea el objeto en el *heap* y ejecuta el constructor con `this`.
3. **Paso 3 — Estado independiente**: `d1` y `d2` apuntan a bloques distintos del *heap*; cambiar la batería de `d1` no altera `d2`.
4. **Paso 4 — Barrera de encapsulación**: `d1.setBateria(150)` es interceptado por el setter y rechazado o acotado, protegiendo el invariante `0..100`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Clase encapsulada con constructor, `this` y validación en setter*
```java
class Cuenta {
    private String titular;
    private double saldo;

    Cuenta(String titular, double saldoInicial) {
        this.titular = titular;
        this.saldo = saldoInicial >= 0 ? saldoInicial : 0.0;
    }

    String getTitular() {
        return titular;
    }

    double getSaldo() {
        return saldo;
    }

    void depositar(double monto) {
        if (monto > 0) {
            saldo += monto;
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Cuenta c = new Cuenta("Elena", 100.0);
        c.depositar(50.0);
        c.depositar(-20.0); // Ignorado por validación
        System.out.println(c.getTitular() + ": " + c.getSaldo());
    }
}
```
- `expectedOutput`:
```text
Elena: 150.0
```

2. *Referencias independientes y diferencia con `null`*
```java
class Modulo {
    private int id;

    Modulo(int id) {
        this.id = id;
    }

    int getId() {
        return id;
    }
}

public class Main {
    public static void main(String[] args) {
        Modulo vacio = null;
        Modulo m1 = new Modulo(10);
        Modulo m2 = new Modulo(25);

        System.out.println("Es null: " + (vacio == null));
        System.out.println("M1=" + m1.getId() + ", M2=" + m2.getId());
    }
}
```
- `expectedOutput`:
```text
Es null: true
M1=10, M2=25
```

**Ejercicios prácticos**:

1. **`java-u4-l1-ex1` — Clase `Libro` con constructor y lectura de campos** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Definir una clase auxiliar en `Main.java`, inicializarla vía constructor e instanciarla con `new`.
   - **Enunciado**: Define la clase `Libro` con atributos `private String titulo` y `private int paginas`, un constructor `Libro(String titulo, int paginas)` usando `this`, y getters `getTitulo()` y `getPaginas()`. En `main`, crea un `Libro("Java", 320)` e imprime `Java (320 pags)`.
   - **initialCode**:
```java
class Libro {
    // Agrega atributos private, constructor con this y getters
}

public class Main {
    public static void main(String[] args) {
        // Instancia Libro e imprime Java (320 pags)
    }
}
```
   - **expectedOutput**: `Java (320 pags)`
   - **Validación**: `mustContain: ["private String titulo", "this.titulo =", "new Libro("]`.
   - **hint**: No pongas `public` delante de `class Libro` porque comparte archivo con `public class Main`.

2. **`java-u4-l1-ex2` — Estado independiente y método mutador validado** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Mantener instancias separadas y proteger el estado mediante un setter/mutador que valide reglas.
   - **Enunciado**: Crea `class Termostato` con `private int temperatura` inicializada en el constructor a `20`. Agrega `int getTemperatura()` y `void setTemperatura(int nueva)` que solo actualice `temperatura` si `nueva >= 10 && nueva <= 30`. En `main`, crea dos termostatos `t1` y `t2`; cambia `t1` a `24` y luego intenta ponerle `50` (debe ignorarse), mientras `t2` pasa a `16`. Imprime `T1: 24 | T2: 16`.
   - **initialCode**:
```java
class Termostato {
    private int temperatura = 20;
    // Agrega getTemperatura y setTemperatura con rango [10, 30]
}

public class Main {
    public static void main(String[] args) {
        // Crea t1 y t2, aplica los cambios e imprime T1: 24 | T2: 16
    }
}
```
   - **expectedOutput**: `T1: 24 | T2: 16`
   - **Validación**: `mustContain: ["private int temperatura", "setTemperatura", ">= 10", "<= 30"]`.
   - **hint**: Al validar `if (nueva >= 10 && nueva <= 30) { this.temperatura = nueva; }`, el valor `50` no sobrescribe el `24` previo.

3. **`java-u4-l1-ex3` — Reparar sombreado de constructor sin `this` y retorno erróneo** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar un constructor declarado erróneamente como `void` y el sombreado de parámetro sin `this`.
   - **Enunciado**: La clase `Sensor` tiene dos errores clásicos: su constructor lleva `void` (así que el parámetro no se ejecuta al usar `new Sensor("A1", 90)`) y `bateria = bateria` no asigna el atributo. Corrige ambos errores manteniendo `private` y getters para que imprima `Sensor A1: 90%`.
   - **initialCode**:
```java
class Sensor {
    private String codigo;
    private int bateria;

    void Sensor(String codigo, int bateria) { // Bug: void lo vuelve método normal
        codigo = codigo; // Bug: falta this
        bateria = bateria;
    }

    String getCodigo() { return codigo; }
    int getBateria() { return bateria; }
}

public class Main {
    public static void main(String[] args) {
        Sensor s = new Sensor("A1", 90);
        System.out.println("Sensor " + s.getCodigo() + ": " + s.getBateria() + "%");
    }
}
```
   - **expectedOutput**: `Sensor A1: 90%`
   - **Validación**: `mustContain: ["Sensor(String codigo, int bateria)", "this.codigo = codigo;", "this.bateria = bateria;"]`.
   - **hint**: Quita `void` del constructor y usa `this.` en el lado izquierdo de cada asignación.

4. **`java-u4-l1-ex4` — Inventario encapsulado con compra y reposición** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar constructor validado, atributos `private`, métodos de dominio con retorno `boolean` y getters.
   - **Enunciado**: Diseña `class Producto` con `private String nombre` y `private int stock` (si el constructor recibe `stock < 0`, guarda `0`). Añade `boolean vender(int cantidad)` que reste `cantidad` y devuelva `true` solo si `cantidad > 0 && cantidad <= stock` (de lo contrario devuelve `false` sin tocar `stock`). Añade `String resumen()` que devuelva `nombre + ": " + stock`. En `main`, crea `new Producto("Teclado", 5)`, intenta `vender(3)` y luego `vender(4)`, e imprime:
     `Venta 1: true`
     `Venta 2: false`
     `Teclado: 2`
   - **initialCode**:
```java
class Producto {
    // Implementa Producto con stock protegido, vender y resumen
}

public class Main {
    public static void main(String[] args) {
        Producto p = new Producto("Teclado", 5);
        System.out.println("Venta 1: " + p.vender(3));
        System.out.println("Venta 2: " + p.vender(4));
        System.out.println(p.resumen());
    }
}
```
   - **expectedOutput**:
```text
Venta 1: true
Venta 2: false
Teclado: 2
```
   - **Validación**: `mustContain: ["private int stock", "boolean vender(int", "return false;"]`.
   - **hint**: Tras `vender(3)`, `stock` queda en `2`, por lo que `vender(4)` no tiene suficiente existencia y devuelve `false`.

---

#### Lección U4-L02: Miembros `static`, `final` y composición entre clases

- **Código**: `U4-L02`
- **Título**: Miembros `static`, `final` y composición entre clases
- **previousTitles**: `[]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U4-L01`

**Objetivo pedagógico y Contexto práctico**:
Distinguir estado y métodos compartidos de clase (`static`) de atributos propios de cada objeto, definir atributos `final` inmutables tras el constructor y conectar clases mediante **composición** (relación «tiene-un»). En sistemas de pedidos, facturas con líneas o motores con componentes intercambiables, la composición modela colaboraciones reales sin acoplamientos rígidos.

**Teoría detallada**:
Un miembro **`static`** pertenece a la **clase** en su conjunto, no a una instancia particular. Por ejemplo, `private static int totalCreados = 0;` existe una sola vez en memoria compartida entre todos los objetos de esa clase, ideal para contadores globales o constantes de clase `static final` (como `static final double IGV = 0.18;`). De igual modo, un método `static` (como `Ticket.getTotalCreados()`) se invoca sobre el nombre de la clase y **no puede** acceder a atributos de instancia ni usar `this`, porque no opera sobre un objeto específico.

Un atributo de instancia **`final`** (ej. `private final int id;`) solo puede asignarse una única vez, ya sea en su declaración o dentro de **cada constructor**; una vez construido el objeto, ese campo no puede reasignarse.

La **composición** ocurre cuando una clase contiene como atributo una referencia a otro objeto (relación *has-a* o «tiene-un»): por ejemplo, un `Pedido` *tiene un* `Cliente` o una `Computadora` *tiene un* `Procesador`. La clase contenedora delega tareas concretas en sus componentes internos, manteniendo piezas pequeñas, enfocadas y fáciles de probar o sustituir.

**Comparación / Errores comunes**:
- **Atributo de instancia vs `static`**: el nombre de un cliente es propio de cada objeto (instancia); el número correlativo siguiente o una tarifa global pertenece a la clase (`static`).
- **`final` en objeto vs inmutabilidad total**: `private final Cliente cliente;` impide cambiar *qué* `Cliente` apunta la referencia, pero si `Cliente` tiene setters mutables su estado interno sí podría cambiar.
- **Error común**: intentar leer `this.nombre` desde un método `static`, lo que provoca error de compilación (`non-static variable cannot be referenced from a static context`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Estado `static` compartido**: al crear `Ticket t1` y `Ticket t2`, ambos incrementan el mismo `contadorGlobal` (`1 -> 2`) alojado en la clase `Ticket`.
2. **Paso 2 — Campo `final` sellado**: el constructor fija `this.numero = contadorGlobal;` y sella `numero` de por vida para esa instancia.
3. **Paso 3 — Composición («tiene-un»)**: `Factura` guarda `private final Cliente cliente;` y `private final double monto;`.
4. **Paso 4 — Delegación limpia**: `factura.descripcion()` llama a `cliente.getNombre()` sin duplicar la lógica del cliente dentro de `Factura`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Contador `static`, campo `final` y constante `static final`*
```java
class Ticket {
    static final String PREFIJO = "TK-";
    private static int secuencia = 0;

    private final String codigo;
    private final String asunto;

    Ticket(String asunto) {
        secuencia++;
        this.codigo = PREFIJO + secuencia;
        this.asunto = asunto;
    }

    static int getTotalEmitidos() {
        return secuencia;
    }

    String etiqueta() {
        return codigo + ": " + asunto;
    }
}

public class Main {
    public static void main(String[] args) {
        Ticket t1 = new Ticket("Acceso");
        Ticket t2 = new Ticket("Red");
        System.out.println(t1.etiqueta());
        System.out.println(t2.etiqueta());
        System.out.println("Emitidos: " + Ticket.getTotalEmitidos());
    }
}
```
- `expectedOutput`:
```text
TK-1: Acceso
TK-2: Red
Emitidos: 2
```

2. *Composición entre `Motor` y `Vehiculo`*
```java
class Motor {
    private final int caballos;

    Motor(int caballos) {
        this.caballos = caballos;
    }

    int getCaballos() {
        return caballos;
    }
}

class Vehiculo {
    private final String modelo;
    private final Motor motor; // Composición: Vehiculo "tiene un" Motor

    Vehiculo(String modelo, Motor motor) {
        this.modelo = modelo;
        this.motor = motor;
    }

    String ficha() {
        return modelo + " (" + motor.getCaballos() + " CV)";
    }
}

public class Main {
    public static void main(String[] args) {
        Motor m = new Motor(150);
        Vehiculo v = new Vehiculo("Corolla", m);
        System.out.println(v.ficha());
    }
}
```
- `expectedOutput`:
```text
Corolla (150 CV)
```

**Ejercicios prácticos**:

1. **`java-u4-l2-ex1` — Contador `static` de instancias y campo `final`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Combinar un contador `static` de clase con un identificador `final` por instancia.
   - **Enunciado**: Crea `class Usuario` con `private static int total = 0;`, `private final int id;` y `private final String nombre;`. Cada llamada al constructor incrementa `total`, asigna `this.id = total` y guarda `nombre`. Añade `static int getTotal()` y `String formato()` (`"#" + id + " " + nombre`). Crea dos usuarios (`"Ana"`, `"Luis"`) e imprime sus formatos y `Total: 2`.
   - **initialCode**:
```java
class Usuario {
    // Define total (static), id y nombre (final), constructor, getTotal y formato
}

public class Main {
    public static void main(String[] args) {
        Usuario u1 = new Usuario("Ana");
        Usuario u2 = new Usuario("Luis");
        System.out.println(u1.formato());
        System.out.println(u2.formato());
        System.out.println("Total: " + Usuario.getTotal());
    }
}
```
   - **expectedOutput**:
```text
#1 Ana
#2 Luis
Total: 2
```
   - **Validación**: `mustContain: ["private static int", "private final int id", "static int getTotal()"]`.
   - **hint**: Incrementa `total++` dentro del constructor antes de asignarlo a `this.id`.

2. **`java-u4-l2-ex2` — Composición `Direccion` dentro de `Sucursal`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Modelar colaboración entre dos clases mediante composición y delegación.
   - **Enunciado**: Crea `class Direccion` (`private final String ciudad`, `private final String calle`, constructor y `String texto()` que devuelva `calle + ", " + ciudad`). Crea `class Sucursal` que contenga `private final String nombre` y `private final Direccion direccion`, con un método `String ubicacion()` que devuelva `nombre + " -> " + direccion.texto()`. En `main`, instancia ambas e imprime `Central -> Av. Sol 12, Lima`.
   - **initialCode**:
```java
class Direccion {
    // Atributos final, constructor y texto()
}

class Sucursal {
    // Atributos final (incluyendo Direccion), constructor y ubicacion()
}

public class Main {
    public static void main(String[] args) {
        Direccion d = new Direccion("Lima", "Av. Sol 12");
        Sucursal s = new Sucursal("Central", d);
        System.out.println(s.ubicacion());
    }
}
```
   - **expectedOutput**: `Central -> Av. Sol 12, Lima`
   - **Validación**: `mustContain: ["private final Direccion", "direccion.texto()"]`.
   - **hint**: `Sucursal` recibe un objeto `Direccion` en su constructor y delega en `direccion.texto()`.

3. **`java-u4-l2-ex3` — Reparar error de contexto `static` y campo `final` sin inicializar** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir el acceso inválido a un miembro de instancia desde un método `static` e inicializar un atributo `final`.
   - **Enunciado**: La clase `Factura` falla al compilar por dos razones: `static final double IGV` intenta modificarse en el constructor, `final String folio` nunca se asigna, y `mostrarResumen` es `static` pero intenta leer `this.monto`. Corrige los modificadores para que `subtotal = 100.0` aplique el `18%` (`IGV = 0.18`) e imprima `F-10: 118.0`.
   - **initialCode**:
```java
class Factura {
    static final double IGV = 0.18;
    private final String folio;
    private double subtotal;

    Factura(String folio, double subtotal) {
        IGV = 0.19; // Error: constante static final
        this.subtotal = subtotal; // Falta inicializar folio
    }

    static String mostrarResumen() { // Error: accede a estado de instancia
        double total = this.subtotal * (1 + IGV);
        return folio + ": " + total;
    }
}

public class Main {
    public static void main(String[] args) {
        Factura f = new Factura("F-10", 100.0);
        System.out.println(f.mostrarResumen());
    }
}
```
   - **expectedOutput**: `F-10: 118.0`
   - **Validación**: `mustContain: ["this.folio = folio;", "String mostrarResumen()"]`, `mustNotContain: ["IGV = 0.19", "static String mostrarResumen"]`.
   - **hint**: Elimina la reasignación de `IGV`, asigna `this.folio = folio;` y quita `static` de `mostrarResumen()`.

4. **`java-u4-l2-ex4` — Carrito compuesto con constante `static final`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar composición con arreglo de objetos, `static final` y cálculo delegado.
   - **Enunciado**: Define `class Item` (`private final String nombre`, `private final double precio`, constructor y `double getPrecio()`). Define `class Carrito` con `static final double ENVIO_FIJO = 5.0;` y un arreglo `private final Item[] items`. Implementa `double totalConEnvio()` que sume los precios de `items` y agregue `ENVIO_FIJO` (si el arreglo está vacío, devuelve `0.0`). Con dos ítems de `12.0` y `8.0`, imprime `Total carrito: 25.0`.
   - **initialCode**:
```java
class Item {
    // Atributos final, constructor y getPrecio()
}

class Carrito {
    static final double ENVIO_FIJO = 5.0;
    // Guarda Item[] items e implementa totalConEnvio()
}

public class Main {
    public static void main(String[] args) {
        Item[] lista = {new Item("Cuaderno", 12.0), new Item("Pluma", 8.0)};
        Carrito c = new Carrito(lista);
        System.out.println("Total carrito: " + c.totalConEnvio());
    }
}
```
   - **expectedOutput**: `Total carrito: 25.0`
   - **Validación**: `mustContain: ["static final double ENVIO_FIJO", "private final Item[]", "totalConEnvio"]`.
   - **hint**: Recorre `items` con `for (Item it : items)` acumulando `it.getPrecio()`, y si `items.length == 0` retorna `0.0`.

---

#### Lección U4-L03: Herencia, `super` y `@Override`

- **Código**: `U4-L03`
- **Título**: Herencia, `super` y `@Override`
- **previousTitles**: `[]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U4-L02`

**Objetivo pedagógico y Contexto práctico**:
Construir jerarquías de clases limpias mediante `extends`, invocar constructores y métodos de la clase base con `super`, sobrescribir comportamiento con `@Override` y aplicar criterio arquitectónico para preferir composición cuando no existe una verdadera relación «es-un».

**Teoría detallada**:
La **herencia** permite que una subclase extienda a una superclase mediante `class Gerente extends Empleado`, heredando sus atributos y métodos accesibles (`public`, paquete o `protected`). Java admite **herencia simple de clases** (cada clase extiende directamente de una sola clase, y todas descienden implícitamente de `java.lang.Object`).

Dos herramientas esenciales en herencia son:
1. **`super(...)`**: dentro del constructor de la subclase, la primera línea puede llamar a `super(argumentos)` para delegar la inicialización de los campos de la superclase. También puedes usar `super.metodo()` cuando deseas invocar la implementación original del padre antes o después de añadir comportamiento en el hijo.
2. **`@Override`**: anotación recomendada siempre que sobrescribas un método heredado (como `calcularPago()` o `toString()`). Si cometes un error tipográfico en el nombre o en los parámetros, `javac` avisará inmediatamente en lugar de crear un método distinto por accidente.

Recuerda el principio de diseño **«prefiere composición sobre herencia»**: usa herencia solo cuando se cumpla estrictamente la relación «es-un» (un `Perro` *es un* `Animal`, un `Gerente` *es un* `Empleado`) y la subclase pueda sustituir al padre sin sorpresas. Si un `Pedido` solo necesita usar un `Descuento`, usa composición.

**Comparación / Errores comunes**:
- **Herencia («es-un») vs Composición («tiene-un»)**: heredar solo por reutilizar dos líneas de código acopla fuertemente las clases; la composición mantiene límites limpios.
- **Sobrescritura (`@Override`) vs Sobrecarga**: sobrescribir mantiene exactamente la misma firma en la subclase; sobrecargar cambia los parámetros.
- **Error común**: olvidar llamar a `super(...)` cuando la superclase no tiene constructor sin argumentos, o colocar otra instrucción antes de `super(...)` en el constructor hijo.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Cadena de constructores**: `new Gerente("Sara", 3000, 500)` entra en `Gerente(...)`, salta primero a `super("Sara", 3000)` en `Empleado` y luego asigna `this.bono = 500`.
2. **Paso 2 — Búsqueda de método**: al llamar `g.calcularSalario()`, Java busca primero en `Gerente`; al hallarlo con `@Override`, ejecuta esa versión.
3. **Paso 3 — Reutilización con `super`**: dentro de `Gerente.calcularSalario()`, `super.calcularSalario() + bono` lee `3000` de `Empleado` y suma `500`.
4. **Paso 4 — Red de seguridad `@Override`**: si escribes `@Override public String toStrng()`, `javac` detiene el fallo antes de ejecutar.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Jerarquía `Empleado -> Gerente` con `super` y `@Override`*
```java
class Empleado {
    private final String nombre;
    protected final double salarioBase;

    Empleado(String nombre, double salarioBase) {
        this.nombre = nombre;
        this.salarioBase = salarioBase;
    }

    String getNombre() {
        return nombre;
    }

    double calcularPago() {
        return salarioBase;
    }
}

class Gerente extends Empleado {
    private final double bono;

    Gerente(String nombre, double salarioBase, double bono) {
        super(nombre, salarioBase);
        this.bono = bono;
    }

    @Override
    double calcularPago() {
        return super.calcularPago() + bono;
    }
}

public class Main {
    public static void main(String[] args) {
        Empleado e = new Empleado("Nora", 2000.0);
        Gerente g = new Gerente("Tomas", 3000.0, 600.0);
        System.out.println(e.getNombre() + ": " + e.calcularPago());
        System.out.println(g.getNombre() + ": " + g.calcularPago());
    }
}
```
- `expectedOutput`:
```text
Nora: 2000.0
Tomas: 3600.0
```

2. *Sobrescribir `toString()` heredado de `Object`*
```java
class Punto {
    private final int x;
    private final int y;

    Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Punto p = new Punto(4, 9);
        System.out.println("Coordenada: " + p);
    }
}
```
- `expectedOutput`:
```text
Coordenada: (4, 9)
```

**Ejercicios prácticos**:

1. **`java-u4-l3-ex1` — Subclase con `extends` y `super(...)`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Extender una clase base delegando campos comunes al constructor padre con `super`.
   - **Enunciado**: Dada `class CuentaBase` con `protected String titular`, constructor `CuentaBase(String titular)` y `String etiqueta()` que devuelve `"Titular: " + titular`, crea `class CuentaAhorro extends CuentaBase` con `private double tasa`, cuyo constructor reciba `(String titular, double tasa)` y llame a `super(titular)`. Añade `double getTasa()`. Imprime `Titular: Marta | Tasa: 2.5`.
   - **initialCode**:
```java
class CuentaBase {
    protected String titular;

    CuentaBase(String titular) {
        this.titular = titular;
    }

    String etiqueta() {
        return "Titular: " + titular;
    }
}

// Define class CuentaAhorro extends CuentaBase

public class Main {
    public static void main(String[] args) {
        CuentaAhorro ca = new CuentaAhorro("Marta", 2.5);
        System.out.println(ca.etiqueta() + " | Tasa: " + ca.getTasa());
    }
}
```
   - **expectedOutput**: `Titular: Marta | Tasa: 2.5`
   - **Validación**: `mustContain: ["extends CuentaBase", "super(titular)"]`.
   - **hint**: `super(titular);` debe ser la primera instrucción dentro del constructor de `CuentaAhorro`.

2. **`java-u4-l3-ex2` — Sobrescribir método reutilizando `super.metodo()`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `@Override` y `super.calcularPrecio()` para extender un cálculo sin duplicar la lógica base.
   - **Enunciado**: Dada `class Entrada` (`private double base`, `double calcularPrecio() { return base; }`), crea `class EntradaVip extends Entrada` con `private double recargo`, constructor que llame a `super(base)`, y sobrescribe `calcularPrecio()` con `@Override` devolviendo `super.calcularPrecio() + recargo`. Imprime el precio de `new Entrada(40.0)` y `new EntradaVip(40.0, 15.0)`.
   - **initialCode**:
```java
class Entrada {
    private final double base;

    Entrada(double base) {
        this.base = base;
    }

    double calcularPrecio() {
        return base;
    }
}

// Define class EntradaVip extends Entrada

public class Main {
    public static void main(String[] args) {
        Entrada normal = new Entrada(40.0);
        EntradaVip vip = new EntradaVip(40.0, 15.0);
        System.out.println("Normal: " + normal.calcularPrecio());
        System.out.println("VIP: " + vip.calcularPrecio());
    }
}
```
   - **expectedOutput**:
```text
Normal: 40.0
VIP: 55.0
```
   - **Validación**: `mustContain: ["@Override", "super.calcularPrecio()"]`.
   - **hint**: No olvides `@Override` justo encima de `double calcularPrecio()` en `EntradaVip`.

3. **`java-u4-l3-ex3` — Corregir error tipográfico con `@Override` y orden de `super`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar un método mal escrito que no sobrescribe (`toStrng`) y una llamada tardía a `super(...)`.
   - **Enunciado**: La subclase `NotificacionUrgente` tiene dos errores: llama a `super(texto)` después de asignar `nivel`, y sobrescribe mal `describir()` llamándolo `describirr()`. Repara ambos problemas añadiendo `@Override` para imprimir `[URGENTE-1] Servidor caido`.
   - **initialCode**:
```java
class Notificacion {
    private final String texto;

    Notificacion(String texto) {
        this.texto = texto;
    }

    String describir() {
        return texto;
    }
}

class NotificacionUrgente extends Notificacion {
    private final int nivel;

    NotificacionUrgente(String texto, int nivel) {
        this.nivel = nivel;
        super(texto); // Error: super debe ser la primera línea
    }

    String describirr() { // Bug: no sobrescribe describir()
        return "[URGENTE-" + nivel + "] " + super.describir();
    }
}

public class Main {
    public static void main(String[] args) {
        Notificacion n = new NotificacionUrgente("Servidor caido", 1);
        System.out.println(n.describir());
    }
}
```
   - **expectedOutput**: `[URGENTE-1] Servidor caido`
   - **Validación**: `mustContain: ["@Override", "super(texto);", "String describir()"]`.
   - **hint**: Coloca `super(texto);` en la línea 1 del constructor y corrige el nombre a `describir()` con `@Override`.

4. **`java-u4-l3-ex4` — Elegir composición frente a herencia innecesaria** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar una jerarquía «es-un» (`Vehiculo -> Moto`) con una relación «tiene-un» (`Conductor` compuesto) y `@Override public String toString()`.
   - **Enunciado**: Crea `class VehiculoBase` con `private final String marca` y `String tipo() { return "Vehiculo"; }`. Crea `class Moto extends VehiculoBase` que sobrescriba `tipo()` devolviendo `"Moto"`, e integre por **composición** un `private final String piloto` (recibido en su constructor junto con `marca`). Sobrescribe `@Override public String toString()` en `Moto` para devolver `tipo() + " " + getMarca() + " - " + piloto`. Imprime `Moto Yamaha - Diego`.
   - **initialCode**:
```java
class VehiculoBase {
    private final String marca;

    VehiculoBase(String marca) {
        this.marca = marca;
    }

    String getMarca() { return marca; }
    String tipo() { return "Vehiculo"; }
}

// Define class Moto extends VehiculoBase con @Override en tipo() y toString()

public class Main {
    public static void main(String[] args) {
        Moto m = new Moto("Yamaha", "Diego");
        System.out.println(m);
    }
}
```
   - **expectedOutput**: `Moto Yamaha - Diego`
   - **Validación**: `mustContain: ["extends VehiculoBase", "@Override", "public String toString()"]`.
   - **hint**: Al pasar `m` a `System.out.println(m)`, Java invoca automáticamente su `toString()`.

---

#### Lección U4-L04: Polimorfismo dinámico, clases `abstract` e `interface`

- **Código**: `U4-L04`
- **Título**: Polimorfismo dinámico, clases `abstract` e `interface`
- **previousTitles**: `[]`
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: `U4-L03`

**Objetivo pedagógico y Contexto práctico**:
Escribir código desacoplado capaz de tratar distintos objetos bajo un mismo contrato mediante polimorfismo en tiempo de ejecución, clases `abstract` y contratos `interface` (incluyendo métodos `default`). En pasarelas de pago, exportadores de reportes y sistemas de notificaciones, programar contra interfaces permite agregar nuevas implementaciones sin modificar el código cliente.

**Teoría detallada**:
El **polimorfismo dinámico** significa que una variable cuyo tipo estático es una superclase o interfaz (ej. `Figura f = new Circulo(3);`) invoca en tiempo de ejecución el método específico de la instancia real (`Circulo.area()`), no el del tipo declarado. Así puedes guardar objetos heterogéneos en un mismo arreglo `Figura[] figuras` y procesarlos uniformemente con un único bucle.

Java ofrece dos herramientas para definir contratos polimórficos:
1. **Clase `abstract`**: no puede instanciarse directamente con `new`, puede tener atributos de estado y constructores compartidos, y combina métodos concretos con métodos `abstract` (sin cuerpo) que toda subclase concreta **debe** implementar con `@Override`.
2. **`interface`**: define un contrato puro de capacidades (`interface Notificador { void enviar(String msg); }`). Una clase puede implementar **múltiples** interfaces con `implements A, B` (a diferencia de `extends`, que solo permite una clase padre). Desde Java 8+, una interfaz también puede declarar métodos **`default`** con implementación común reutilizable (ej. `default void enviarConPrefijo(String msg)`).

*(Recuerda que en un archivo `Main.java`, tanto `abstract class` como `interface` se declaran sin `public`).*

**Comparación / Errores comunes**:
- **`abstract class` vs `interface`**: usa `abstract class` cuando distintas variantes comparten estado interno (`protected` / `private`) y una identidad común («es-un»); usa `interface` para capacidades transversales o contratos desacoplados («puede-hacer»).
- **Error común**: intentar instanciar directamente `new Figura()` sobre una clase `abstract` o una `interface`, lo cual falla al compilar.
- **Error común**: implementar un método de una interfaz olvidando que todos los métodos de interfaz son implícitamente `public` (si la clase lo implementa con visibilidad de paquete en lugar de `public`, `javac` rechazará reducir su visibilidad).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Contrato `interface`**: `interface Calculable { double area(); }` no crea objetos; define qué debe responder quien la implemente.
2. **Paso 2 — Arreglo polimórfico**: `Calculable[] piezas = {new Cuadrado(4), new Rectangulo(3, 5)};` almacena tipos concretos distintos bajo una misma referencia.
3. **Paso 3 — Despacho dinámico**: en `piezas[0].area()`, la JVM consulta la clase real (`Cuadrado`) y ejecuta `4 * 4 = 16.0`.
4. **Paso 4 — Método `default`**: `etiqueta()` definido como `default` en la interfaz funciona automáticamente en ambas clases sin repetir código.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Clase `abstract` con estado común y despacho polimórfico*
```java
abstract class Forma {
    private final String nombre;

    Forma(String nombre) {
        this.nombre = nombre;
    }

    String getNombre() {
        return nombre;
    }

    abstract double area();
}

class Cuadrado extends Forma {
    private final double lado;

    Cuadrado(double lado) {
        super("Cuadrado");
        this.lado = lado;
    }

    @Override
    double area() {
        return lado * lado;
    }
}

class Rectangulo extends Forma {
    private final double ancho;
    private final double alto;

    Rectangulo(double ancho, double alto) {
        super("Rectangulo");
        this.ancho = ancho;
        this.alto = alto;
    }

    @Override
    double area() {
        return ancho * alto;
    }
}

public class Main {
    public static void main(String[] args) {
        Forma[] formas = {new Cuadrado(5), new Rectangulo(4, 3)};
        for (Forma f : formas) {
            System.out.println(f.getNombre() + " -> " + f.area());
        }
    }
}
```
- `expectedOutput`:
```text
Cuadrado -> 25.0
Rectangulo -> 12.0
```

2. *`interface` con método `default` y múltiples implementaciones*
```java
interface Canal {
    String enviar(String mensaje);

    default String enviarAlerta(String mensaje) {
        return enviar("[ALERTA] " + mensaje);
    }
}

class CanalEmail implements Canal {
    @Override
    public String enviar(String mensaje) {
        return "Email -> " + mensaje;
    }
}

class CanalSms implements Canal {
    @Override
    public String enviar(String mensaje) {
        return "SMS -> " + mensaje;
    }
}

public class Main {
    public static void main(String[] args) {
        Canal[] canales = {new CanalEmail(), new CanalSms()};
        for (Canal c : canales) {
            System.out.println(c.enviarAlerta("Disco lleno"));
        }
    }
}
```
- `expectedOutput`:
```text
Email -> [ALERTA] Disco lleno
SMS -> [ALERTA] Disco lleno
```

**Ejercicios prácticos**:

1. **`java-u4-l4-ex1` — Implementar `interface` en dos clases** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar una `interface`, implementarla con `implements` respetando `public` y recorrer polimórficamente.
   - **Enunciado**: Crea `interface Pagable { double total(); }`. Implementa `class Suscripcion` (`double mensualidad`) y `class CompraUnica` (`double precio`) que implementen `Pagable`. En `main`, crea un arreglo `Pagable[] cobros = {new Suscripcion(15.0), new CompraUnica(25.0)};` e imprime la suma total `Total: 40.0`.
   - **initialCode**:
```java
interface Pagable {
    double total();
}

// Implementa Suscripcion y CompraUnica

public class Main {
    public static void main(String[] args) {
        Pagable[] cobros = {new Suscripcion(15.0), new CompraUnica(25.0)};
        // Suma todos los cobros e imprime Total: 40.0
    }
}
```
   - **expectedOutput**: `Total: 40.0`
   - **Validación**: `mustContain: ["implements Pagable", "public double total()"]`.
   - **hint**: Los métodos implementados de una interfaz deben llevar `public` explícitamente.

2. **`java-u4-l4-ex2` — Clase `abstract` con estado compartido** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar constructor y método concreto en una clase `abstract` con un método abstracto implementado por sus subclases.
   - **Enunciado**: Define `abstract class Trabajador` con `private final String nombre`, constructor, `String getNombre()` y `abstract int calcularBono()`. Crea `class Analista` (bono fijo `300`) y `class Lider` (bono fijo `500` más `100` por cada miembro en `int equipo`). Con `new Analista("Eva")` y `new Lider("Leo", 3)`, imprime:
     `Eva: 300`
     `Leo: 800`
   - **initialCode**:
```java
abstract class Trabajador {
    // Atributo nombre, constructor, getNombre y abstract calcularBono
}

// Define Analista y Lider extendiendo Trabajador

public class Main {
    public static void main(String[] args) {
        Trabajador[] lista = {new Analista("Eva"), new Lider("Leo", 3)};
        for (Trabajador t : lista) {
            System.out.println(t.getNombre() + ": " + t.calcularBono());
        }
    }
}
```
   - **expectedOutput**:
```text
Eva: 300
Leo: 800
```
   - **Validación**: `mustContain: ["abstract class Trabajador", "abstract int calcularBono()", "extends Trabajador"]`.
   - **hint**: En `Lider`, `calcularBono()` devuelve `500 + equipo * 100`.

3. **`java-u4-l4-ex3` — Corregir visibilidad en interfaz e instanciación abstracta** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Resolver dos errores típicos al trabajar con interfaces y clases abstractas.
   - **Enunciado**: El código siguiente falla por dos motivos: `ImpresoraSimple` reduce la visibilidad de `imprimir()` al omitir `public`, y `main` intenta instanciar directamente la clase `abstract Documento`. Usa `class Informe extends Documento` (con título `"Balance"`) para reemplazar la instanciación abstracta y añade `public` en `imprimir()` para imprimir `Imprimiendo: Balance`.
   - **initialCode**:
```java
interface Imprimible {
    String imprimir();
}

abstract class Documento implements Imprimible {
    private final String titulo;
    Documento(String titulo) { this.titulo = titulo; }
    String getTitulo() { return titulo; }
}

class Informe extends Documento {
    Informe(String titulo) { super(titulo); }
    @Override
    String imprimir() { // Error: debe ser public
        return "Imprimiendo: " + getTitulo();
    }
}

public class Main {
    public static void main(String[] args) {
        Documento doc = new Documento("Balance"); // Error: clase abstracta
        System.out.println(doc.imprimir());
    }
}
```
   - **expectedOutput**: `Imprimiendo: Balance`
   - **Validación**: `mustContain: ["public String imprimir()", "new Informe(\"Balance\")"]`.
   - **hint**: Puedes mantener el tipo de variable `Documento doc` y solo cambiar `new Documento(...)` por `new Informe(...)`.

4. **`java-u4-l4-ex4` — Método `default` en `interface` y flujo polimórfico** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Aprovechar métodos `default` en interfaces y una clase cliente desacoplada que solo conoce la interfaz.
   - **Enunciado**: Crea `interface Exportador` con `String formato();`, `String contenido(String dato);` y un método `default String exportar(String dato)` que devuelva `"[" + formato() + "] " + contenido(dato)`. Implementa `CsvExportador` (`formato="CSV"`, `contenido` devuelve `"id," + dato`) y `JsonExportador` (`formato="JSON"`, `contenido` devuelve `"{\"id\":" + dato + "}"`). Crea `static void procesar(Exportador exp, String dato)` en `Main` e invócalo con ambos exportadores y `"42"`.
   - **initialCode**:
```java
interface Exportador {
    String formato();
    String contenido(String dato);
    // Agrega default String exportar(String dato)
}

// Implementa CsvExportador y JsonExportador

public class Main {
    static void procesar(Exportador exp, String dato) {
        System.out.println(exp.exportar(dato));
    }

    public static void main(String[] args) {
        procesar(new CsvExportador(), "42");
        procesar(new JsonExportador(), "42");
    }
}
```
   - **expectedOutput**:
```text
[CSV] id,42
[JSON] {"id":42}
```
   - **Validación**: `mustContain: ["default String exportar(", "implements Exportador", "procesar(Exportador exp"]`.
   - **hint**: Dentro de `default String exportar(String dato)`, llama directamente a `formato()` y `contenido(dato)`.

---

#### Lección U4-L05: Contratos explícitos, múltiples interfaces y documentación Javadoc

- **Código**: `U4-L05`
- **Título**: Contratos explícitos, múltiples interfaces y documentación Javadoc
- **previousTitles**: `[]`
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: `U4-L04`

**Objetivo pedagógico y Contexto práctico**:
Componer múltiples capacidades en una misma clase mediante `implements InterfazA, InterfazB`, aprovechar métodos `static` y `default` dentro de interfaces (resolviendo colisiones explícitamente), aplicar diseño por contrato con `Objects.requireNonNull` y validaciones de invariantes, y documentar APIs limpias con comentarios **Javadoc** (`@param`, `@return`, `@throws`). En SDKs, librerías internas y servicios empresariales, un contrato claro evita ambigüedades antes de leer la implementación.

**Teoría detallada**:
Aunque en Java una clase solo puede heredar de una superclase (`extends`), sí puede implementar **múltiples interfaces** separadas por coma: `class Factura implements Auditable, Exportable`. Cada interfaz aporta un contrato independiente de capacidades.

Además de métodos abstractos y métodos `default` (que pueden sobrescribirse en la clase), una `interface` moderna permite declarar **métodos `static`** utilitarios vinculados al propio contrato (por ejemplo `Auditable.formatearEtiqueta(codigo)`). A diferencia de los métodos `default`, los métodos `static` de una interfaz **no se heredan** en las clases implementadoras ni se invocan sobre una instancia: se llaman siempre como `NombreInterfaz.metodo(...)`. Si dos interfaces implementadas definen un método `default` con la misma firma, `javac` obliga a la clase a sobrescribirlo y elegir explícitamente con `InterfazA.super.metodo()`.

Para que esos contratos sean confiables en ejecución se aplica **diseño por contrato**:
- **Precondiciones**: se validan al inicio de constructores y métodos usando `java.util.Objects.requireNonNull(param, "mensaje")` (lanza `NullPointerException` si llega `null`) y comprobaciones explícitas con `IllegalArgumentException` (por ejemplo, montos `<= 0` o cadenas `.isBlank()`).
- **Invariantes**: reglas internas que el objeto garantiza durante toda su vida tras construirse correctamente.

Finalmente, la documentación oficial de contratos en Java se escribe con **Javadoc** (`/** ... */` justo antes de la clase o método), usando etiquetas estándar: `@param nombre descripcion`, `@return descripcion` y `@throws TipoExcepcion condicion`.

**Comparación / Errores comunes**:
- **`default` vs `static` en `interface`**: `default` pertenece al contrato de instancia y puede heredarse o sobrescribirse con `@Override`; `static` actúa como utilidad auxiliar de la interfaz y solo se llama mediante `Interfaz.metodo()`.
- **`Objects.requireNonNull` vs `if (x == null)` silencioso**: `Objects.requireNonNull` falla rápido (*fail-fast*) con mensaje claro, evitando que un `null` viaje oculto hasta explotar más tarde.
- **Error común**: implementar dos interfaces que comparten un mismo método `default` sin sobrescribirlo en la clase produce error de compilación por ambigüedad.
- **Error común**: escribir comentarios normales `/* ... */` o `//` en lugar de `/** ... */` para Javadoc (la herramienta `javadoc` y los IDEs solo procesan `/** ... */`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Múltiples contratos**: `class Enrutador implements CanalA, CanalB` adquiere las capacidades y métodos `default` de ambas interfaces.
2. **Paso 2 — Resolución de colisión `default`**: al coincidir `origen()` en `CanalA` y `CanalB`, la clase lo sobrescribe invocando `CanalA.super.origen()` y `CanalB.super.origen()`.
3. **Paso 3 — Método `static` de interfaz**: `Auditable.formatearEtiqueta(id)` se invoca directamente sobre el nombre de la interfaz, nunca sobre `factura.formatearEtiqueta(...)`.
4. **Paso 4 — Contrato y Javadoc**: `/** @param ... @return ... @throws ... */` documenta exactamente las precondiciones que `Objects.requireNonNull` e `if (...) throw` hacen cumplir en tiempo de ejecución.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Múltiples interfaces, método `static`, método `default`, contrato y Javadoc*
```java
import java.util.Objects;

interface Auditable {
    String codigoAuditoria();

    static String formatearEtiqueta(String codigo) {
        Objects.requireNonNull(codigo, "El codigo no puede ser nulo");
        return "[AUD-" + codigo + "]";
    }
}

interface Exportable {
    String exportar();

    default String resumenSeguro() {
        return "Exportacion lista -> " + exportar();
    }
}

class Factura implements Auditable, Exportable {
    private final String numero;
    private final double total;

    /**
     * Crea una factura validando sus precondiciones de contrato.
     *
     * @param numero identificador no nulo de la factura
     * @param total monto positivo a cobrar
     * @throws IllegalArgumentException si numero esta vacio o total <= 0
     */
    Factura(String numero, double total) {
        Objects.requireNonNull(numero, "numero obligatorio");
        if (numero.isBlank() || total <= 0) {
            throw new IllegalArgumentException("Datos de factura invalidos");
        }
        this.numero = numero;
        this.total = total;
    }

    @Override
    public String codigoAuditoria() {
        return Auditable.formatearEtiqueta(numero);
    }

    @Override
    public String exportar() {
        return numero + ":" + total;
    }
}

public class Main {
    public static void main(String[] args) {
        Factura f = new Factura("F101", 150.0);
        System.out.println(f.codigoAuditoria());
        System.out.println(f.resumenSeguro());
    }
}
```
- `expectedOutput`:
```text
[AUD-F101]
Exportacion lista -> F101:150.0
```

2. *Resolución de colisión `default`, `Objects.requireNonNull` y `@throws` en Javadoc*
```java
import java.util.Objects;

interface CanalA {
    default String origen() {
        return "A";
    }
}

interface CanalB {
    default String origen() {
        return "B";
    }
}

class Enrutador implements CanalA, CanalB {
    private final String destino;

    Enrutador(String destino) {
        this.destino = Objects.requireNonNull(destino, "destino nulo");
    }

    @Override
    public String origen() {
        return CanalA.super.origen() + "+" + CanalB.super.origen();
    }

    /**
     * Enruta un mensaje hacia el destino configurado.
     *
     * @param mensaje texto no nulo a transmitir
     * @return traza formateada con origen y destino
     * @throws NullPointerException si mensaje es null
     * @throws IllegalArgumentException si mensaje esta en blanco
     */
    public String enviar(String mensaje) {
        Objects.requireNonNull(mensaje, "mensaje nulo");
        if (mensaje.isBlank()) {
            throw new IllegalArgumentException("Mensaje vacio");
        }
        return origen() + " -> " + destino + ": " + mensaje;
    }
}

public class Main {
    public static void main(String[] args) {
        Enrutador r = new Enrutador("Nodo-1");
        System.out.println(r.enviar("OK"));
        try {
            r.enviar(null);
        } catch (NullPointerException e) {
            System.out.println("Contrato protegido: " + e.getMessage());
        }
    }
}
```
- `expectedOutput`:
```text
A+B -> Nodo-1: OK
Contrato protegido: mensaje nulo
```

**Ejercicios prácticos**:

1. **`java-u4-l5-ex1` — Implementar dos interfaces en una misma clase** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Combinar múltiples contratos independientes con `implements Identificable, Describible`.
   - **Enunciado**: Declara `interface Identificable { String id(); }` y `interface Describible { String descripcion(); }`. Implementa ambas en `class Modulo` con atributos `codigo` y `nombre`. En `main`, crea `new Modulo("M-01", "Seguridad")` e imprime `M-01: Seguridad`.
   - **initialCode**:
```java
interface Identificable {
    String id();
}

interface Describible {
    String descripcion();
}

// Implementa class Modulo implements Identificable, Describible

public class Main {
    public static void main(String[] args) {
        Modulo m = new Modulo("M-01", "Seguridad");
        System.out.println(m.id() + ": " + m.descripcion());
    }
}
```
   - **expectedOutput**: `M-01: Seguridad`
   - **Validación**: `mustContain: ["implements Identificable, Describible", "public String id()", "public String descripcion()"]`.
   - **hint**: Separa las interfaces por coma después de `implements` e implementa ambos métodos con visibilidad `public`.

2. **`java-u4-l5-ex2` — Método `static` y `default` en `interface` con Javadoc** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Definir un método `static` utilitario en una `interface`, invocarlo desde un método `default` y documentar el contrato con Javadoc (`@param`, `@return`).
   - **Enunciado**: En `interface Etiquetable`, agrega un método `static String normalizar(String texto)` (documentado con Javadoc `@param` y `@return`) que devuelva `texto.trim().toUpperCase()`, y un método `default String mostrar()` que devuelva `"[" + Etiquetable.normalizar(etiqueta()) + "]"`. Completa `class Ticket implements Etiquetable` para que con `"  soporte-7 "` imprima `[SOPORTE-7]`.
   - **initialCode**:
```java
interface Etiquetable {
    String etiqueta();

    /**
     * Normaliza el texto de una etiqueta.
     * @param texto cadena original
     * @return texto recortado y en mayusculas
     */
    // Agrega static String normalizar(String texto) y default String mostrar()
}

class Ticket implements Etiquetable {
    private final String clave;
    Ticket(String clave) { this.clave = clave; }
    @Override public String etiqueta() { return clave; }
}

public class Main {
    public static void main(String[] args) {
        Ticket t = new Ticket("  soporte-7 ");
        System.out.println(t.mostrar());
    }
}
```
   - **expectedOutput**: `[SOPORTE-7]`
   - **Validación**: `mustContain: ["static String normalizar(", "default String mostrar(", "@param", "@return"]`.
   - **hint**: Invoca `Etiquetable.normalizar(etiqueta())` dentro de `default String mostrar()`.

3. **`java-u4-l5-ex3` — Resolver colisión `default` y blindar precondición con `Objects.requireNonNull`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Resolver el conflicto de dos métodos `default` homónimos mediante `Interfaz.super.metodo()` y evitar `NullPointerException` tardío validando el contrato de entrada.
   - **Enunciado**: `Auditor implements LogA, LogB` no compila porque ambas interfaces definen `default String prefijo()`, y además `registrar(String mensaje)` falla sin contrato si recibe `null`. Sobrescribe `public String prefijo()` devolviendo `LogA.super.prefijo() + "-" + LogB.super.prefijo()`, documenta `registrar` con `@throws NullPointerException` y valida `Objects.requireNonNull(mensaje, "mensaje requerido")` (más `mensaje.isBlank()`) para imprimir `[LOG-SYS] Inicio` y `Null bloqueado: mensaje requerido`.
   - **initialCode**:
```java
import java.util.Objects;

interface LogA {
    default String prefijo() { return "LOG"; }
}

interface LogB {
    default String prefijo() { return "SYS"; }
}

class Auditor implements LogA, LogB {
    // Falta resolver colisión de prefijo()

    public String registrar(String mensaje) {
        // Agrega Javadoc con @param, @return, @throws y valida con Objects.requireNonNull
        if (mensaje.isBlank()) {
            throw new IllegalArgumentException("mensaje vacio");
        }
        return "[" + prefijo() + "] " + mensaje;
    }
}

public class Main {
    public static void main(String[] args) {
        Auditor a = new Auditor();
        System.out.println(a.registrar("Inicio"));
        try {
            a.registrar(null);
        } catch (NullPointerException e) {
            System.out.println("Null bloqueado: " + e.getMessage());
        }
    }
}
```
   - **expectedOutput**:
```text
[LOG-SYS] Inicio
Null bloqueado: mensaje requerido
```
   - **Validación**: `mustContain: ["LogA.super.prefijo()", "LogB.super.prefijo()", "Objects.requireNonNull(mensaje", "@throws"]`.
   - **hint**: Llama primero a `Objects.requireNonNull(mensaje, "mensaje requerido");` antes de comprobar `mensaje.isBlank()`.

4. **`java-u4-l5-ex4` — Servicio validado con múltiples interfaces, `static`/`default` y Javadoc completo** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar implementación múltiple, métodos `static` y `default` de interfaz, invariantes en constructor y documentación Javadoc completa (`@param`, `@return`, `@throws`).
   - **Enunciado**: Crea `interface Validable { boolean esValido(); }` e `interface Tarifa` con `double calcular(int unidades);`, `static double redondear(double monto)` (`Math.round(monto * 100.0) / 100.0`) y `default String etiquetaMonto(int unidades)` que devuelva `"$" + redondear(calcular(unidades))`. Implementa `class ServicioEnvio implements Validable, Tarifa` con constructor documentado en Javadoc (`zona` no nula ni vacía, `costoUnitario > 0`), `calcular` validando `unidades > 0`, e imprime:
     `Norte valido=true total=$37.5`
     `Error: Contrato invalido`
   - **initialCode**:
```java
import java.util.Objects;

interface Validable {
    boolean esValido();
}

interface Tarifa {
    double calcular(int unidades);
    // Agrega static redondear(double monto) y default String etiquetaMonto(int unidades)
}

// Implementa ServicioEnvio implements Validable, Tarifa con Javadoc y validaciones

public class Main {
    public static void main(String[] args) {
        ServicioEnvio s = new ServicioEnvio("Norte", 12.5);
        System.out.println(s.getZona() + " valido=" + s.esValido() + " total=" + s.etiquetaMonto(3));
        try {
            new ServicioEnvio(" ", 5.0);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```
   - **expectedOutput**:
```text
Norte valido=true total=$37.5
Error: Contrato invalido
```
   - **Validación**: `mustContain: ["implements Validable, Tarifa", "Objects.requireNonNull(", "static double redondear(", "@throws"]`.
   - **hint**: En el constructor de `ServicioEnvio`, valida `Objects.requireNonNull(zona, "zona obligatoria");` y si `zona.isBlank() || costoUnitario <= 0` lanza `new IllegalArgumentException("Contrato invalido")`.

---

#### Examen de la Unidad 4: Programación Orientada a Objetos sólida

- **ID del examen**: `java-u4-exam`
- **Título**: Examen de la Unidad 4: Programación Orientada a Objetos sólida (`poo-en-java`)
- **Requisitos**: Completar de `U4-L01` a `U4-L05`
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 5 (`genericos-y-colecciones`)

##### Parte 1 — Teoría

1. **`java-u4-q1`** *(Tema: Encapsulación y constructores)*
   - **Enunciado**: ¿Cuál es el beneficio principal de declarar los atributos de una clase como `private` y validarlos en constructores o setters?
   - **Opciones**:
     - `A`: Hace que la clase sea `static` automáticamente.
     - `B`: Garantiza que los invariantes del objeto no puedan corromperse mediante asignaciones directas externas.
     - `C`: Evita tener que usar la palabra clave `new`.
     - `D`: Permite instanciar la clase sin escribir constructores.
   - **Respuesta correcta**: `B`
   - **Explicación**: Ocultar los campos detrás de métodos controlados concentra las reglas de validez dentro de la clase.

2. **`java-u4-q2`** *(Tema: Miembros `static` y `final`)*
   - **Enunciado**: ¿Qué afirmación describe correctamente a un método `static` dentro de una clase?
   - **Opciones**:
     - `A`: Puede leer libremente `this.atributo` sin recibir ninguna instancia.
     - `B`: Solo puede llamarse después de crear al menos dos objetos.
     - `C`: Pertenece a la clase, se invoca como `Clase.metodo()` y no tiene acceso directo a `this`.
     - `D`: Se ejecuta automáticamente antes del constructor en cada `new`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Un método `static` no está ligado a ninguna instancia particular, por lo que carece de referencia `this`.

3. **`java-u4-q3`** *(Tema: Composición vs Herencia)*
   - **Enunciado**: Una clase `Pedido` necesita calcular envíos usando distintas reglas de `TarifaEnvio`. ¿Por qué conviene más usar composición que hacer `class Pedido extends TarifaEnvio`?
   - **Opciones**:
     - `A`: Porque un `Pedido` *tiene* una tarifa de envío, no *es* una tarifa; la composición evita acoplar jerarquías artificiales.
     - `B`: Porque en Java las subclases no pueden tener atributos `private`.
     - `C`: Porque `extends` solo funciona con tipos primitivos.
     - `D`: Porque la composición elimina por completo la necesidad de constructores.
   - **Respuesta correcta**: `A`
   - **Explicación**: La herencia debe modelar relaciones «es-un» genuinas; cuando una clase solo utiliza a otra («tiene-un»), la composición ofrece menor acoplamiento.

4. **`java-u4-q4`** *(Tema: `super` y `@Override`)*
   - **Enunciado**: ¿Qué hace el compilador `javac` cuando marcas un método de una subclase con `@Override`?
   - **Opciones**:
     - `A`: Impide que el método pueda invocar `super`.
     - `B`: Convierte el método en `final` para que nadie más lo herede.
     - `C`: Verifica en compilación que realmente coincida con un método heredado de la superclase o interfaz.
     - `D`: Duplica automáticamente el método en todas las clases del paquete.
   - **Respuesta correcta**: `C`
   - **Explicación**: `@Override` actúa como salvaguarda en tiempo de compilación frente a errores de nombre o firma al sobrescribir.

5. **`java-u4-q5`** *(Tema: `abstract class` vs `interface`)*
   - **Enunciado**: ¿Cuál es una ventaja exclusiva de `interface` frente a `abstract class` en Java?
   - **Opciones**:
     - `A`: Puede tener atributos de instancia mutables y constructores con `new`.
     - `B`: Una clase puede implementar múltiples interfaces simultáneamente, mientras que solo puede extender una clase.
     - `C`: Sus métodos implementados no necesitan llevar `public`.
     - `D`: Puede instanciarse directamente sin clases concretas.
   - **Respuesta correcta**: `B`
   - **Explicación**: Java permite `implements InterfazA, InterfazB`, facilitando combinar múltiples capacidades desacopladas.

6. **`java-u4-q6`** *(Tema: Polimorfismo dinámico)*
   - **Enunciado**: Si `Animal a = new Gato();`, ¿qué versión de `a.sonido()` se ejecuta si ambas clases definen `sonido()`?
   - **Opciones**:
     - `A`: La de `Animal`, porque ese es el tipo declarado de la variable `a`.
     - `B`: Ambas versiones en orden alfabético.
     - `C`: Ninguna; `javac` exige hacer casting explícito antes de llamar al método.
     - `D`: La de `Gato`, porque Java despacha dinámicamente según el tipo real de la instancia en tiempo de ejecución.
   - **Respuesta correcta**: `D`
   - **Explicación**: En llamadas de instancia no privadas, la JVM resuelve el método según el objeto real creado con `new`.

7. **`java-u4-q7`** *(Tema: Múltiples interfaces, métodos `static` y colisión `default`)*
   - **Enunciado**: Una clase `Reporte` implementa `Imprimible` y `Exportable`, y ambas interfaces declaran un método `default String encabezado()` con igual firma. ¿Cómo se resuelve correctamente el conflicto y cómo se invocaría un método `static String version()` definido en `Imprimible`?
   - **Opciones**:
     - `A`: `Reporte` debe sobrescribir `encabezado()` usando `Imprimible.super.encabezado()` si desea reutilizarlo, y el método estático se llama como `Imprimible.version()`.
     - `B`: `Reporte` hereda automáticamente el método `default` de la primera interfaz listada tras `implements`, y llama `reporte.version()`.
     - `C`: Java prohíbe implementar dos interfaces que tengan métodos `default`.
     - `D`: Basta marcar `Reporte` como `abstract` para que el compilador ignore la colisión y copie `version()` en la instancia.
   - **Respuesta correcta**: `A`
   - **Explicación**: Ante colisión de métodos `default`, `javac` exige desambiguar sobrescribiendo el método con `Interfaz.super.metodo()`, y los métodos `static` de una interfaz pertenecen exclusivamente a la interfaz (`Interfaz.metodo()`).

8. **`java-u4-q8`** *(Tema: Diseño por contrato y Javadoc)*
   - **Enunciado**: ¿Cuál es la combinación adecuada para expresar precondiciones en tiempo de ejecución y documentarlas en Javadoc?
   - **Opciones**:
     - `A`: Usar comentarios `// nota interna` y devolver `null` en silencio si el parámetro es inválido.
     - `B`: Declarar los campos como `public` para que el llamador los valide después de construir el objeto.
     - `C`: Documentar únicamente con `@author` sin validar argumentos en el constructor.
     - `D`: Validar nulos con `Objects.requireNonNull(arg, msg)` y rangos con `IllegalArgumentException`, documentando parámetros, retorno y excepciones con `/** ... @param ... @return ... @throws ... */`.
   - **Respuesta correcta**: `D`
   - **Explicación**: El diseño por contrato falla rápido en el borde del constructor o método y mantiene alineada la documentación Javadoc (`@param`, `@return`, `@throws`) con el comportamiento garantizado.

##### Parte 2 — Práctica

1. **`java-u4-p1` — Sistema de nómina polimórfico con clase `abstract`, `super` y `static`**
   - **Habilidad evaluada**: Combinar contador `static`, clase `abstract`, herencia con `super` y `@Override`, y bucle polimórfico.
   - **Enunciado**: Define `abstract class Colaborador` con `private static int creados = 0;`, `private final int id;` (asignado secuencialmente desde `1`), `private final String nombre;`, constructor, getters `getId()`, `getNombre()`, `static int getCreados()` y `abstract double sueldoNeto()`. Crea dos subclases:
     - `ColaboradorFijo`: recibe `(nombre, salario)` y `sueldoNeto()` devuelve `salario`.
     - `ColaboradorPorHoras`: recibe `(nombre, horas, tarifa)` y `sueldoNeto()` devuelve `horas * tarifa`.
     En `main`, recorre `Colaborador[] equipo = {new ColaboradorFijo("Ana", 2400.0), new ColaboradorPorHoras("Bruno", 80, 25.0)};`, imprime cada línea `#id nombre -> sueldo` y al final `Total colaboradores: 2 | Nomina: 4400.0`.
   - **initialCode**:
```java
abstract class Colaborador {
    // Define static creados, final id y nombre, constructor, getters y abstract sueldoNeto()
}

// Implementa ColaboradorFijo y ColaboradorPorHoras

public class Main {
    public static void main(String[] args) {
        Colaborador[] equipo = {
            new ColaboradorFijo("Ana", 2400.0),
            new ColaboradorPorHoras("Bruno", 80, 25.0)
        };
        // Recorre equipo, imprime cada fila y el resumen final
    }
}
```
   - **expectedOutput**:
```text
#1 Ana -> 2400.0
#2 Bruno -> 2000.0
Total colaboradores: 2 | Nomina: 4400.0
```
   - **Validación**: `mustContain: ["abstract class Colaborador", "static int", "@Override", "super("]`.
   - **hint**: Suma `c.sueldoNeto()` en un acumulador `double nomina = 0.0;` mientras recorres `equipo`.

2. **`java-u4-p2` — Despacho desacoplado con `interface`, `default` y composición**
   - **Habilidad evaluada**: Integrar `interface` con método `default`, múltiples implementaciones y una clase contenedora que colabora por composición.
   - **Enunciado**: Crea `interface ReglaDescuento` con `double calcular(double monto);` y un método `default double aplicar(double monto)` que devuelva `monto - calcular(monto)`. Implementa `DescuentoPorcentaje` (porcentaje sobre `monto`, ej. `10` → `10%`) y `DescuentoFijo` (descuenta un monto fijo si `monto >= fijo`, si no `0.0`). Crea `class Caja` que reciba por **composición** una `ReglaDescuento` y tenga `double cobrar(double monto)` devolviendo `regla.aplicar(monto)`. Con `monto = 200.0`, prueba una `Caja` con `10%` y otra con `35.0` fijo, imprimiendo:
     `Con porcentaje: 180.0`
     `Con fijo: 165.0`
   - **initialCode**:
```java
interface ReglaDescuento {
    double calcular(double monto);
    default double aplicar(double monto) {
        return monto - calcular(monto);
    }
}

// Implementa DescuentoPorcentaje, DescuentoFijo y Caja

public class Main {
    public static void main(String[] args) {
        Caja cajaPct = new Caja(new DescuentoPorcentaje(10.0));
        Caja cajaFijo = new Caja(new DescuentoFijo(35.0));
        System.out.println("Con porcentaje: " + cajaPct.cobrar(200.0));
        System.out.println("Con fijo: " + cajaFijo.cobrar(200.0));
    }
}
```
   - **expectedOutput**:
```text
Con porcentaje: 180.0
Con fijo: 165.0
```
   - **Validación**: `mustContain: ["implements ReglaDescuento", "private final ReglaDescuento", "regla.aplicar("]`.
   - **hint**: `DescuentoPorcentaje(10.0)` calcula `monto * (porcentaje / 100.0)`, que sobre `200.0` da `20.0`, quedando `180.0`.

3. **`java-u4-p3` — Contrato digital con múltiples interfaces, resolución `default` y Javadoc**
   - **Habilidad evaluada**: Combinar `implements Firmable, Versionable`, método `static` de interfaz, resolución explícita de colisión `default`, validación con `Objects.requireNonNull` e invariantes, y Javadoc (`@param`, `@throws`).
   - **Enunciado**: Declara `interface Firmable` con `static String sello(String autor)` (valida `Objects.requireNonNull(autor, "autor nulo")` y devuelve `"SIG:" + autor.toUpperCase()`) y `default String origen() { return "DOC"; }`. Declara `interface Versionable` con `int version();` y `default String origen() { return "VER"; }`. Crea `class ContratoDigital implements Firmable, Versionable` con constructor documentado en Javadoc (`autor` no nulo ni en blanco, `ver > 0`, lanzando `IllegalArgumentException("Contrato invalido")` si falla), sobrescribe `origen()` devolviendo `Firmable.super.origen() + "/" + Versionable.super.origen()`, y añade `public String resumen()` devolviendo `origen() + " v" + version() + " " + Firmable.sello(autor)`. En `main`, prueba `("Ada", 2)` y captura `("Ada", 0)`.
   - **initialCode**:
```java
import java.util.Objects;

interface Firmable {
    static String sello(String autor) {
        Objects.requireNonNull(autor, "autor nulo");
        return "SIG:" + autor.toUpperCase();
    }
    default String origen() { return "DOC"; }
}

interface Versionable {
    int version();
    default String origen() { return "VER"; }
}

// Implementa ContratoDigital implements Firmable, Versionable con Javadoc y precondiciones

public class Main {
    public static void main(String[] args) {
        ContratoDigital c = new ContratoDigital("Ada", 2);
        System.out.println(c.resumen());
        try {
            new ContratoDigital("Ada", 0);
        } catch (IllegalArgumentException e) {
            System.out.println("Rechazado: " + e.getMessage());
        }
    }
}
```
   - **expectedOutput**:
```text
DOC/VER v2 SIG:ADA
Rechazado: Contrato invalido
```
   - **Validación**: `mustContain: ["implements Firmable, Versionable", "Firmable.super.origen()", "Versionable.super.origen()", "Objects.requireNonNull(", "@throws"]`.
   - **hint**: Resuelve la colisión de `origen()` con `@Override public String origen() { return Firmable.super.origen() + "/" + Versionable.super.origen(); }`.

---

### Unidad 5: Genéricos y Collections Framework (`genericos-y-colecciones`)

#### Lección U5-L01: Clases y métodos genéricos `<T>`

- **Código**: `U5-L01`
- **Título**: Clases y métodos genéricos `<T>`
- **previousTitles**: `[]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: Examen de la Unidad 4

**Objetivo pedagógico y Contexto práctico**:
Parametrizar clases y métodos con tipos genéricos `<T>` para reutilizar lógica sin perder seguridad de tipos en compilación, comprender el rol de las clases envolventes (`Integer`, `Double`) frente a primitivos y aplicar restricciones simples con `<T extends ...>`. En contenedores, respuestas de API y utilidades de validación o comparación, los genéricos eliminan *castings* frágiles y errores en tiempo de ejecución.

**Teoría detallada**:
Antes de los genéricos, una caja reutilizable tenía que guardar `Object`, obligando a hacer *casting* manual al extraer el valor y exponiendo el programa a `ClassCastException` en ejecución. Con **genéricos**, declaras un parámetro de tipo entre ángulos: `class Caja<T>`. Al instanciar `new Caja<String>("Java")` (o usando el operador diamante `new Caja<>("Java")`), `javac` verifica en compilación que solo entren `String` y devuelve `String` directamente sin *casting*.

Los genéricos en Java solo aceptan **tipos de referencia**, nunca primitivos (`int`, `double`). Por eso existen las **clases envolventes (*wrapper classes*)** como `Integer`, `Double` y `Boolean`. Java realiza conversión automática entre primitivo y envolvente (*autoboxing* de `int` a `Integer` y *unboxing* de `Integer` a `int`).

También puedes definir **métodos genéricos** anteponiendo `<T>` antes del tipo de retorno (ej. `static <T> T primero(T[] arr)`). Cuando necesitas exigir capacidades concretas sobre `T` (por ejemplo comparar elementos o operar numéricamente), añades una **cota superior (*bounded type*)**: `<T extends Comparable<T>>` o `<T extends Number>`. Así, dentro del método puedes invocar `.doubleValue()` o `.compareTo(...)` con total seguridad de tipos.

**Comparación / Errores comunes**:
- **`Caja<Object>` vs `Caja<T>`**: `Caja<Object>` permite mezclar tipos por accidente y falla tarde; `Caja<T>` detecta incompatibilidades en compilación.
- **Primitivo vs Wrapper**: escribir `Caja<int>` es inválido en Java; usa `Caja<Integer>`. Además, compara envolventes grandes con `.equals()`, no con `==`, porque `Integer` es un objeto.
- **Error común**: olvidar declarar `<T>` antes del tipo de retorno en un método estático genérico (`static T elegir(T a, T b)` falla; debe ser `static <T> T elegir(T a, T b)`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Sustitución en compilación**: `Caja<Integer>` reemplaza `T` por `Integer`; intentar guardar `"texto"` falla en `javac`.
2. **Paso 2 — Autoboxing y unboxing**: `caja.guardar(42)` envuelve `42` en `Integer.valueOf(42)`; `int n = caja.obtener();` lo desenvuelve automáticamente.
3. **Paso 3 — Operador diamante `<>`**: `Caja<String> c = new Caja<>("OK");` infiere `<String>` del lado izquierdo sin repetirlo.
4. **Paso 4 — Cota `<T extends Number>`**: restringe `T` a subtipos de `Number` (`Integer`, `Double`), habilitando `valor.doubleValue()` dentro de la clase o método.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Clase genérica `Par<K, V>` con envolventes y operador diamante*
```java
class Par<K, V> {
    private final K clave;
    private final V valor;

    Par(K clave, V valor) {
        this.clave = clave;
        this.valor = valor;
    }

    K getClave() { return clave; }
    V getValor() { return valor; }
}

public class Main {
    public static void main(String[] args) {
        Par<String, Integer> puntaje = new Par<>("Ana", 95);
        Par<Integer, Double> sensor = new Par<>(101, 23.5);
        System.out.println(puntaje.getClave() + " -> " + puntaje.getValor());
        System.out.println("Sensor #" + sensor.getClave() + ": " + sensor.getValor());
    }
}
```
- `expectedOutput`:
```text
Ana -> 95
Sensor #101: 23.5
```

2. *Método genérico con cota `<T extends Number>` y método `<T>` libre*
```java
public class Main {
    static <T> T ultimo(T[] elementos) {
        return elementos[elementos.length - 1];
    }

    static <T extends Number> double sumarComoDouble(T a, T b) {
        return a.doubleValue() + b.doubleValue();
    }

    public static void main(String[] args) {
        String[] palabras = {"uno", "dos", "tres"};
        System.out.println("Ultimo: " + ultimo(palabras));
        System.out.println("Suma mixta: " + sumarComoDouble(10, 4.5));
    }
}
```
- `expectedOutput`:
```text
Ultimo: tres
Suma mixta: 14.5
```

**Ejercicios prácticos**:

1. **`java-u5-l1-ex1` — Clase genérica `Contenedor<T>` con diamante** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar una clase genérica `class Contenedor<T>` y usarla con `String` e `Integer`.
   - **Enunciado**: Implementa `class Contenedor<T>` con `private final T dato`, constructor y `T obtener()`. En `main`, crea un `Contenedor<String>` con `"Java"` y un `Contenedor<Integer>` con `21` usando el operador diamante `<>`. Imprime `Java 21`.
   - **initialCode**:
```java
// Define class Contenedor<T>

public class Main {
    public static void main(String[] args) {
        // Crea ambos Contenedor y muestra Java 21
    }
}
```
   - **expectedOutput**: `Java 21`
   - **Validación**: `mustContain: ["class Contenedor<T>", "new Contenedor<>"]`.
   - **hint**: `Contenedor<String> texto = new Contenedor<>("Java");` y `Contenedor<Integer> version = new Contenedor<>(21);`.

2. **`java-u5-l1-ex2` — Método genérico `contarIguales`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Escribir un método `static <T>` que opere sobre arreglos genéricos comparando elementos con `.equals()`.
   - **Enunciado**: Implementa `static <T> int contarIguales(T[] arreglo, T objetivo)` usando `.equals()` (protegido contra `null` con `objetivo.equals(elem)`). Prueba con `String[] roles = {"user", "admin", "user", "mod"};` buscando `"user"`, y `Integer[] nums = {5, 8, 5, 5};` buscando `5`. Imprime `Veces user: 2` y `Veces 5: 3`.
   - **initialCode**:
```java
public class Main {
    // Define static <T> int contarIguales(T[] arreglo, T objetivo)

    public static void main(String[] args) {
        String[] roles = {"user", "admin", "user", "mod"};
        Integer[] nums = {5, 8, 5, 5};
        System.out.println("Veces user: " + contarIguales(roles, "user"));
        System.out.println("Veces 5: " + contarIguales(nums, 5));
    }
}
```
   - **expectedOutput**:
```text
Veces user: 2
Veces 5: 3
```
   - **Validación**: `mustContain: ["static <T> int contarIguales", ".equals("]`.
   - **hint**: Recorre `for (T elem : arreglo)` e incrementa el contador cuando `objetivo.equals(elem)` sea verdadero.

3. **`java-u5-l1-ex3` — Corregir tipo primitivo en genérico y declaración `<T>`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reparar el uso ilegal de primitivo `double` como argumento de tipo y la falta de `<T extends Number>`.
   - **Enunciado**: El código siguiente falla al compilar porque intenta usar `Caja<double>` y omite `<T extends Number>` en `porcentaje`. Corrige ambos fallos empleando `Double` y `<T extends Number>` para imprimir `Porcentaje: 25.0%`.
   - **initialCode**:
```java
class Caja<T> {
    private final T valor;
    Caja(T valor) { this.valor = valor; }
    T getValor() { return valor; }
}

public class Main {
    static double porcentaje(T parte, T total) { // Error: falta declarar <T extends Number>
        return (parte.doubleValue() / total.doubleValue()) * 100.0;
    }

    public static void main(String[] args) {
        Caja<double> c = new Caja<>(25.0); // Error: primitivo no permitido
        System.out.println("Porcentaje: " + porcentaje(c.getValor(), 100.0) + "%");
    }
}
```
   - **expectedOutput**: `Porcentaje: 25.0%`
   - **Validación**: `mustContain: ["<T extends Number>", "Caja<Double>"]`.
   - **hint**: Cambia `static double porcentaje` por `static <T extends Number> double porcentaje`, y `Caja<double>` por `Caja<Double>`.

4. **`java-u5-l1-ex4` — Máximo genérico con `<T extends Comparable<T>>`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Restringir un método genérico con `Comparable<T>` para comparar objetos de distintos tipos (`Integer` y `String`).
   - **Enunciado**: Define `static <T extends Comparable<T>> T mayor(T a, T b)` que devuelva `a` si `a.compareTo(b) >= 0` o `b` en otro caso. Además crea `class Registro<T>` que guarde `T primero` y `T segundo` y tenga `T maximo()` delegando en `Main.mayor(primero, segundo)`. Con `new Registro<>(14, 29)` y `new Registro<>("alfa", "zeta")`, imprime:
     `Mayor num: 29`
     `Mayor texto: zeta`
   - **initialCode**:
```java
class Registro<T extends Comparable<T>> {
    // Guarda primero y segundo, e implementa maximo()
}

public class Main {
    static <T extends Comparable<T>> T mayor(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;
    }

    public static void main(String[] args) {
        Registro<Integer> r1 = new Registro<>(14, 29);
        Registro<String> r2 = new Registro<>("alfa", "zeta");
        System.out.println("Mayor num: " + r1.maximo());
        System.out.println("Mayor texto: " + r2.maximo());
    }
}
```
   - **expectedOutput**:
```text
Mayor num: 29
Mayor texto: zeta
```
   - **Validación**: `mustContain: ["<T extends Comparable<T>>", "compareTo"]`.
   - **hint**: En `Registro`, `maximo()` puede llamar directamente a `Main.mayor(primero, segundo)`.

---

#### Lección U5-L02: `List` y `ArrayList`

- **Código**: `U5-L02`
- **Título**: `List` y `ArrayList`
- **previousTitles**: `[]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U5-L01`

**Objetivo pedagógico y Contexto práctico**:
Gestionar colecciones ordenadas de tamaño dinámico usando la interfaz `List<E>` y su implementación `ArrayList<E>`, dominando inserción, consulta, actualización, eliminación segura durante el recorrido (`.removeIf()` / `Iterator`) e iteración limpia. En carritos de compra, historiales de acciones y listas de resultados filtrados, `ArrayList` reemplaza a los arreglos fijos cuando la cantidad de datos varía.

**Teoría detallada**:
Un arreglo tradicional `String[]` tiene longitud fija desde que se crea. La interfaz `java.util.List<E>` representa una secuencia ordenada que admite duplicados y acceso por índice, y **`ArrayList<E>`** es su implementación respaldada por un arreglo redimensionable automáticamente. Como buena práctica, declara la variable con el tipo de interfaz (`List<String> tareas = new ArrayList<>();`) para desacoplar tu código de la implementación concreta.

Operaciones fundamentales de `List<E>`:
- `.add(elem)` / `.add(indice, elem)`: agrega al final o inserta en una posición.
- `.get(indice)` / `.set(indice, elem)`: lee o reemplaza un elemento.
- `.size()` / `.isEmpty()` / `.contains(elem)`: consulta tamaño y pertenencia.
- `List.of("a", "b")`: fábrica rápida de Java 9+ para crear listas **inmutables** (útil para datos constantes o para copiarlos en `new ArrayList<>(List.of(...))`).

Una regla crítica de Java: **nunca llames a `lista.remove(...)` dentro de un bucle `for-each`**, porque modifica la estructura mientras el iterador la recorre y lanza `ConcurrentModificationException`. Para eliminar elementos según una condición de forma segura y expresiva, usa **`lista.removeIf(condicion)`** (ej. `numeros.removeIf(n -> n < 0);`) o un `Iterator` explícito con `it.remove()`.

**Comparación / Errores comunes**:
- **`List.of(...)` vs `new ArrayList<>(...)`**: `List.of(1, 2, 3)` no permite `.add()`, `.set()` ni `.remove()` (lanza `UnsupportedOperationException`); envuélvela en `new ArrayList<>(List.of(...))` si necesitas mutarla.
- **`arreglo.length` vs `lista.size()`**: los arreglos usan el campo `.length`; las colecciones usan el método `.size()`.
- **Error común**: usar `lista.remove(2)` en `List<Integer>`: cuando el parámetro es `int`, elimina el **índice 2**, no el valor `Integer.valueOf(2)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Declaración contra interfaz**: `List<String> cola = new ArrayList<>();` reserva capacidad inicial sin fijar límite rígido.
2. **Paso 2 — Crecimiento dinámico**: `.add("A")`, `.add("B")`, `.add(0, "Z")` reubica y deja `["Z", "A", "B"]` (`size() == 3`).
3. **Paso 3 — Trampa de modificación en `for-each`**: hacer `cola.remove("A")` dentro de `for (String s : cola)` rompe el contador interno y dispara `ConcurrentModificationException`.
4. **Paso 4 — Borrado seguro con `.removeIf()`**: `cola.removeIf(s -> s.equals("A"))` filtra internamente sin corromper la iteración y deja `["Z", "B"]`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Operaciones básicas con `List` y `ArrayList`*
```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> pasos = new ArrayList<>();
        pasos.add("Compilar");
        pasos.add("Probar");
        pasos.add(1, "Validar");
        pasos.set(2, "Ejecutar");

        System.out.println("Lista: " + pasos);
        System.out.println("Elemento 1: " + pasos.get(1));
        System.out.println("Tamano: " + pasos.size());
    }
}
```
- `expectedOutput`:
```text
Lista: [Compilar, Validar, Ejecutar]
Elemento 1: Validar
Tamano: 3
```

2. *Eliminación segura con `.removeIf()` y copia mutable desde `List.of`*
```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> puntajes = new ArrayList<>(List.of(10, -5, 25, 0, -2, 30));
        puntajes.removeIf(p -> p <= 0);

        int suma = 0;
        for (int p : puntajes) {
            suma += p;
        }
        System.out.println("Validos: " + puntajes);
        System.out.println("Suma: " + suma);
    }
}
```
- `expectedOutput`:
```text
Validos: [10, 25, 30]
Suma: 65
```

**Ejercicios prácticos**:

1. **`java-u5-l2-ex1` — Construir y modificar una `List<String>`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar `List<String> = new ArrayList<>()`, agregar, insertar por índice y actualizar con `.set()`.
   - **Enunciado**: Crea `List<String> modulos = new ArrayList<>();`, agrega `"Core"` y `"UI"`, inserta `"Auth"` en el índice `1` y luego reemplaza `"UI"` (ahora en índice `2`) por `"API"`. Imprime la lista y su tamaño en dos líneas: `[Core, Auth, API]` y `Total: 3`.
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Construye modulos, inserta, reemplaza e imprime lista y Total
    }
}
```
   - **expectedOutput**:
```text
[Core, Auth, API]
Total: 3
```
   - **Validación**: `mustContain: ["List<String>", "new ArrayList<>()", ".add(1,", ".set(2,"]`.
   - **hint**: `System.out.println(modulos);` formatea automáticamente la lista como `[Core, Auth, API]`.

2. **`java-u5-l2-ex2` — Filtrar y limpiar con `.removeIf()`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Eliminar elementos bajo predicado usando `.removeIf()` y comprobar `.contains()` / `.isEmpty()`.
   - **Enunciado**: Parte de `List<String> etiquetas = new ArrayList<>(List.of("java", "tmp_1", "poo", "tmp_2", "streams"));`. Elimina todas las etiquetas que empiecen con `"tmp_"` usando `.removeIf(...)`. Imprime la lista resultante y si contiene `"poo"`:
     `Limpia: [java, poo, streams]`
     `Incluye poo: true`
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> etiquetas = new ArrayList<>(List.of("java", "tmp_1", "poo", "tmp_2", "streams"));
        // Usa removeIf con startsWith("tmp_") e imprime ambas líneas
    }
}
```
   - **expectedOutput**:
```text
Limpia: [java, poo, streams]
Incluye poo: true
```
   - **Validación**: `mustContain: [".removeIf(", ".startsWith(\"tmp_\")", ".contains(\"poo\")"]`.
   - **hint**: `etiquetas.removeIf(e -> e.startsWith("tmp_"));`.

3. **`java-u5-l2-ex3` — Reparar `ConcurrentModificationException` y `List.of` inmutable** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Solucionar los dos errores clásicos de `List`: intentar mutar `List.of` y borrar dentro de `for-each`.
   - **Enunciado**: El código siguiente falla en ejecución porque `List.of(...)` es inmutable y además intenta `.remove()` dentro de un `for-each`. Envuelve `List.of(...)` en `new ArrayList<>(...)` y reemplaza el bucle de borrado por `.removeIf(n -> n % 2 != 0)` para conservar solo los pares y mostrar `[2, 4, 6]`.
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3, 4, 5, 6); // Error: inmutable
        for (Integer n : nums) {
            if (n % 2 != 0) {
                nums.remove(n); // Error: ConcurrentModificationException
            }
        }
        System.out.println(nums);
    }
}
```
   - **expectedOutput**: `[2, 4, 6]`
   - **Validación**: `mustContain: ["new ArrayList<>(", ".removeIf("]`.
   - **hint**: `List<Integer> nums = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6)); nums.removeIf(n -> n % 2 != 0);`.

4. **`java-u5-l2-ex4` — Cola de pedidos con eliminación por valor e índice** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `ArrayList`, distinción entre `remove(int indice)` y `remove(Integer.valueOf(...))`, e iteración de suma.
   - **Enunciado**: Crea `List<Integer> pedidos = new ArrayList<>(List.of(101, 102, 103, 104));`. Cancela el pedido en el índice `0` (`pedidos.remove(0)`), cancela el pedido con código `103` por valor (`pedidos.remove(Integer.valueOf(103))`), agrega `105` al final e imprime `Pendientes: [102, 104, 105]` y `Cantidad: 3`.
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> pedidos = new ArrayList<>(List.of(101, 102, 103, 104));
        // Elimina índice 0, elimina valor 103, agrega 105 e imprime las 2 líneas
    }
}
```
   - **expectedOutput**:
```text
Pendientes: [102, 104, 105]
Cantidad: 3
```
   - **Validación**: `mustContain: ["pedidos.remove(0)", "Integer.valueOf(103)", ".add(105)"]`.
   - **hint**: Si llamaras `pedidos.remove(103)` sin `Integer.valueOf`, Java buscaría el índice `103` y lanzaría `IndexOutOfBoundsException`.

---

#### Lección U5-L03: `Set` y `Map` deterministas

- **Código**: `U5-L03`
- **Título**: `Set` y `Map` deterministas
- **previousTitles**: `[]`
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: `U5-L02`

**Objetivo pedagógico y Contexto práctico**:
Eliminar duplicados con `Set` (`HashSet` / `TreeSet`) y asociar claves con valores mediante `Map` (`HashMap` / `TreeMap`), utilizando patrones idiomáticos como `getOrDefault` y garantizando recorridos **100 % deterministas** con `TreeSet`, `TreeMap` o claves explícitamente ordenadas. En conteo de frecuencias, catálogos indexados y permisos por usuario, elegir el contenedor correcto optimiza búsquedas y evita resultados impredecibles.

**Teoría detallada**:
Cuando necesitas unicidad o búsqueda directa por clave, `List` se vuelve lenta (`O(n)`). El framework de colecciones ofrece dos estructuras clave:
1. **`Set<E>` (Conjunto sin duplicados)**:
   - `HashSet<E>`: inserción y consulta en `O(1)` promedio, **sin garantía de orden** al iterar.
   - `TreeSet<E>`: mantiene los elementos ordenados automáticamente según su orden natural (`Comparable`, ej. alfabético o numérico). Su método `.add(x)` devuelve `true` si el elemento era nuevo y `false` si ya existía.
2. **`Map<K, V>` (Diccionario clave → valor)**:
   - `HashMap<K, V>`: acceso en `O(1)` promedio sin orden fijo de claves.
   - `TreeMap<K, V>`: almacena las entradas ordenadas por clave (`K`), ideal cuando necesitas imprimir un reporte determinista o recorrer en orden alfabético/numérico.

Operaciones esenciales de `Map<K, V>`:
- `.put(clave, valor)`: inserta o sobrescribe el valor asociado a `clave`.
- `.get(clave)` / `.getOrDefault(clave, valorPorDefecto)`: lee sin riesgo de recibir `null` cuando la clave no existe (patrón clásico para contadores: `conteo.put(palabra, conteo.getOrDefault(palabra, 0) + 1);`).
- `.containsKey(clave)` y `.entrySet()`: permite iterar pares `Map.Entry<K, V>` con `entry.getKey()` y `entry.getValue()`.

**Importante para pruebas reproducibles**: nunca imprimas directamente ni iteres un `HashSet` o `HashMap` para generar salida en consola, pues su orden depende de códigos *hash*; usa **`TreeSet`** / **`TreeMap`** o consulta claves concretas.

**Comparación / Errores comunes**:
- **`HashMap` vs `TreeMap`**: `HashMap` es más rápido en búsquedas masivas sin orden; `TreeMap` garantiza orden determinista de claves (`O(log n)`).
- **`.get()` vs `.getOrDefault()`**: `mapa.get("x") + 1` lanza `NullPointerException` si `"x"` aún no está en el mapa; `mapa.getOrDefault("x", 0) + 1` nunca falla.
- **Error común**: usar objetos propios como clave de `HashSet`/`HashMap` sin implementar `equals` y `hashCode` (para `String` e `Integer` ya vienen listos).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Deduplicación en `TreeSet`**: al insertar `"java"`, `"sql"`, `"java"`, la segunda inserción devuelve `false` y el conjunto ordenado queda `["java", "sql"]`.
2. **Paso 2 — Búsqueda segura con `getOrDefault`**: `mapa.getOrDefault("ana", 0)` devuelve `0` si `"ana"` no existe todavía.
3. **Paso 3 — Conteo de frecuencias**: cada aparición actualiza `mapa.put(clave, mapa.getOrDefault(clave, 0) + 1)`.
4. **Paso 4 — Salida ordenada en `TreeMap`**: al recorrer `mapa.entrySet()`, las claves salen siempre ordenadas (`ana=2`, `luis=1`).

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Deduplicación ordenada con `TreeSet` y conteo de palabras con `TreeMap`*
```java
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        List<String> etiquetas = List.of("api", "java", "api", "sql", "java");
        Set<String> unicas = new TreeSet<>(etiquetas);
        System.out.println("Unicas ordenadas: " + unicas);

        Map<String, Integer> conteo = new TreeMap<>();
        for (String t : etiquetas) {
            conteo.put(t, conteo.getOrDefault(t, 0) + 1);
        }
        System.out.println("Conteo: " + conteo);
    }
}
```
- `expectedOutput`:
```text
Unicas ordenadas: [api, java, sql]
Conteo: {api=2, java=2, sql=1}
```

2. *Catálogo indexado con `Map` y recorrido `entrySet()`*
```java
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Double> precios = new TreeMap<>();
        precios.put("Teclado", 45.0);
        precios.put("Mouse", 20.0);
        precios.put("Monitor", 180.0);

        System.out.println("Cable: " + precios.getOrDefault("Cable", 0.0));
        for (Map.Entry<String, Double> e : precios.entrySet()) {
            System.out.println(e.getKey() + " -> " + e.getValue());
        }
    }
}
```
- `expectedOutput`:
```text
Cable: 0.0
Monitor -> 180.0
Mouse -> 20.0
Teclado -> 45.0
```

**Ejercicios prácticos**:

1. **`java-u5-l3-ex1` — Filtrar duplicados y contar únicos con `TreeSet`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `Set<String> = new TreeSet<>()` para eliminar duplicados y conservar orden alfabético determinista.
   - **Enunciado**: Dada `List<String> correos = List.of("b@x.com", "a@x.com", "b@x.com", "c@x.com");`, insértalos en un `Set<String> unicos = new TreeSet<>(correos);`. Imprime `Unicos: [a@x.com, b@x.com, c@x.com]` y `Total: 3`.
   - **initialCode**:
```java
import java.util.List;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        List<String> correos = List.of("b@x.com", "a@x.com", "b@x.com", "c@x.com");
        // Crea TreeSet e imprime los únicos y el total
    }
}
```
   - **expectedOutput**:
```text
Unicos: [a@x.com, b@x.com, c@x.com]
Total: 3
```
   - **Validación**: `mustContain: ["Set<String>", "new TreeSet<>", ".size()"]`.
   - **hint**: El constructor `new TreeSet<>(correos)` carga toda la lista eliminando duplicados y ordenando automáticamente.

2. **`java-u5-l3-ex2` — Contador de frecuencias con `TreeMap` y `getOrDefault`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Contar apariciones en un diccionario ordenado sin riesgo de `NullPointerException`.
   - **Enunciado**: Dado `String[] votos = {"rojo", "azul", "rojo", "verde", "azul", "rojo"};`, cuenta las apariciones de cada color en `Map<String, Integer> conteo = new TreeMap<>();` usando `.getOrDefault(...)`. Luego recorre `conteo.entrySet()` e imprime `clave: valor` por cada línea (`azul: 2`, `rojo: 3`, `verde: 1`).
   - **initialCode**:
```java
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String[] votos = {"rojo", "azul", "rojo", "verde", "azul", "rojo"};
        // Cuenta en TreeMap con getOrDefault y recorre entrySet()
    }
}
```
   - **expectedOutput**:
```text
azul: 2
rojo: 3
verde: 1
```
   - **Validación**: `mustContain: ["new TreeMap<>()", ".getOrDefault(", ".entrySet()"]`.
   - **hint**: `conteo.put(color, conteo.getOrDefault(color, 0) + 1);`.

3. **`java-u5-l3-ex3` — Corregir `NullPointerException` y orden no determinista** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Sustituir una lectura nula directa con `.get()` por `.getOrDefault()` y cambiar `HashMap` por `TreeMap` para salida determinista.
   - **Enunciado**: El código siguiente lanza `NullPointerException` al sumar a una clave ausente con `stock.get(...)` y además usa `HashMap` antes de imprimir todas las claves. Cambia a `TreeMap` y usa `getOrDefault(item, 0)` para sumar las entradas de `String[] ingresos = {"pera", "lima", "pera"};` e imprimir `{lima=1, pera=2}`.
   - **initialCode**:
```java
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        String[] ingresos = {"pera", "lima", "pera"};
        Map<String, Integer> stock = new HashMap<>(); // Error de determinismo al imprimir
        for (String item : ingresos) {
            stock.put(item, stock.get(item) + 1); // Lanza NullPointerException
        }
        System.out.println(stock);
    }
}
```
   - **expectedOutput**: `{lima=1, pera=2}`
   - **Validación**: `mustContain: ["new TreeMap<>()", ".getOrDefault(item, 0)"]`, `mustNotContain: ["HashMap"]`.
   - **hint**: Importa `java.util.TreeMap`, cambia `new HashMap<>()` por `new TreeMap<>()` y usa `stock.getOrDefault(item, 0) + 1`.

4. **`java-u5-l3-ex4` — Agrupar categorías en `Map<String, TreeSet<String>>`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `TreeMap` y `TreeSet` para construir un índice invertido determinista sin duplicados.
   - **Enunciado**: Crea `Map<String, TreeSet<String>> permisos = new TreeMap<>();`. Implementa `static void agregarPermiso(Map<String, TreeSet<String>> mapa, String rol, String permiso)` que cree el `TreeSet` si no existe (`mapa.putIfAbsent(rol, new TreeSet<>())`) y añada el permiso. Registra `("admin", "borrar")`, `("editor", "escribir")`, `("admin", "leer")`, `("admin", "borrar")` (duplicado) y `("editor", "leer")`. Imprime cada entrada como `rol -> conjunto`.
   - **initialCode**:
```java
import java.util.Map;
import java.util.TreeMap;
import java.util.TreeSet;

public class Main {
    // Define static void agregarPermiso(...)

    public static void main(String[] args) {
        Map<String, TreeSet<String>> permisos = new TreeMap<>();
        agregarPermiso(permisos, "admin", "borrar");
        agregarPermiso(permisos, "editor", "escribir");
        agregarPermiso(permisos, "admin", "leer");
        agregarPermiso(permisos, "admin", "borrar");
        agregarPermiso(permisos, "editor", "leer");
        for (var e : permisos.entrySet()) {
            System.out.println(e.getKey() + " -> " + e.getValue());
        }
    }
}
```
   - **expectedOutput**:
```text
admin -> [borrar, leer]
editor -> [escribir, leer]
```
   - **Validación**: `mustContain: ["TreeMap", "TreeSet", ".putIfAbsent("]`.
   - **hint**: `mapa.putIfAbsent(rol, new TreeSet<>()); mapa.get(rol).add(permiso);`.

---

#### Lección U5-L04: Ordenamiento con `Comparable` y `Comparator`

- **Código**: `U5-L04`
- **Título**: Ordenamiento con `Comparable` y `Comparator`
- **previousTitles**: `[]`
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: `U5-L03`

**Objetivo pedagógico y Contexto práctico**:
Definir el orden natural de una clase implementando `Comparable<T>` y componer criterios flexibles de ordenamiento externo mediante `Comparator.comparing(...)`, `.reversed()` y `.thenComparing(...)`. En tablas de clasificación, listados de productos por precio/nombre o colas priorizadas, separar el orden natural de múltiples vistas ordenadas mantiene el código limpio y extensible.

**Teoría detallada**:
Java distingue dos mecanismos complementarios para ordenar colecciones (`Collections.sort(lista)` o `lista.sort(comparador)`):
1. **`Comparable<T>` (orden natural interno)**: la propia clase implementa `implements Comparable<MiClase>` y sobrescribe `public int compareTo(MiClase otro)`. Debe devolver:
   - Un número **negativo** si `this` va **antes** que `otro`.
   - `0` si son equivalentes en el orden.
   - Un número **positivo** si `this` va **después** que `otro`.
   Para enteros, usa siempre `Integer.compare(this.edad, otro.edad)` (evita restar `this.edad - otro.edad` porque puede desbordar con números grandes). Para cadenas, delega en `this.nombre.compareTo(otro.nombre)`.
2. **`Comparator<T>` (orden externo flexible)**: permite definir múltiples criterios sin modificar la clase del objeto. Desde Java 8+, las fábricas estáticas hacen esto muy legible:
   - `Comparator.comparing(Producto::getPrecio)` (ascendente por precio).
   - `Comparator.comparingInt(Producto::getStock)` (evita *autoboxing* para `int`).
   - `.reversed()` invierte cualquier comparador.
   - `.thenComparing(Producto::getNombre)` define criterios de desempate cuando el primero da `0`.

**Comparación / Errores comunes**:
- **`Comparable` vs `Comparator`**: cada clase puede tener un único orden natural (`Comparable`), pero infinitos comparadores externos (`Comparator`) según la vista o reporte.
- **Resta directa vs `Integer.compare`**: `a - b` puede desbordar si `a` es muy negativo y `b` muy positivo; `Integer.compare(a, b)` y `Double.compare(x, y)` son siempre seguros.
- **Error común**: usar `.reversed()` después de `.thenComparing(...)` invierte **toda** la cadena anterior; si solo quieres invertir el primer criterio (ej. puntos descendente y luego nombre ascendente), coloca `.reversed()` justo después del primer criterio: `Comparator.comparingInt(Jugador::getPuntos).reversed().thenComparing(Jugador::getNombre)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Contrato `compareTo`**: `"Ana".compareTo("Luis") < 0` ubica `"Ana"` antes que `"Luis"`; `Integer.compare(10, 20)` devuelve `-1`.
2. **Paso 2 — `Collections.sort(lista)`**: ordena in situ usando el `compareTo` definido por `Comparable<T>`.
3. **Paso 3 — Comparador compuesto**: `comparingInt(puntos).reversed()` ordena mayor a menor; donde hay empate, `.thenComparing(nombre)` desempata A→Z.
4. **Paso 4 — Estabilidad determinista**: al incluir un criterio único de desempate, la salida final es idéntica en cada ejecución.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Orden natural con `Comparable<Tarea>` y `Collections.sort`*
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

class Tarea implements Comparable<Tarea> {
    private final String nombre;
    private final int prioridad;

    Tarea(String nombre, int prioridad) {
        this.nombre = nombre;
        this.prioridad = prioridad;
    }

    @Override
    public int compareTo(Tarea otra) {
        return Integer.compare(this.prioridad, otra.prioridad);
    }

    @Override
    public String toString() {
        return prioridad + ":" + nombre;
    }
}

public class Main {
    public static void main(String[] args) {
        List<Tarea> tareas = new ArrayList<>(List.of(
            new Tarea("Documentar", 3),
            new Tarea("Corregir bug", 1),
            new Tarea("Pruebas", 2)
        ));
        Collections.sort(tareas);
        System.out.println(tareas);
    }
}
```
- `expectedOutput`:
```text
[1:Corregir bug, 2:Pruebas, 3:Documentar]
```

2. *`Comparator` compuesto con `.reversed()` y `.thenComparing()`*
```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

class Jugador {
    private final String nombre;
    private final int puntos;

    Jugador(String nombre, int puntos) {
        this.nombre = nombre;
        this.puntos = puntos;
    }

    String getNombre() { return nombre; }
    int getPuntos() { return puntos; }

    @Override
    public String toString() {
        return nombre + "(" + puntos + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        List<Jugador> tabla = new ArrayList<>(List.of(
            new Jugador("Zoe", 80),
            new Jugador("Ana", 95),
            new Jugador("Beto", 80)
        ));

        tabla.sort(
            Comparator.comparingInt(Jugador::getPuntos)
                .reversed()
                .thenComparing(Jugador::getNombre)
        );
        System.out.println(tabla);
    }
}
```
- `expectedOutput`:
```text
[Ana(95), Beto(80), Zoe(80)]
```

**Ejercicios prácticos**:

1. **`java-u5-l4-ex1` — Orden natural alfabético con `Comparable`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Implementar `Comparable<Producto>` comparando por nombre con `compareTo`.
   - **Enunciado**: Completa `class Articulo implements Comparable<Articulo>` con `String nombre` y `int precio`, sobrescribiendo `compareTo` para ordenar alfabéticamente por `nombre`. En `main`, ordena `List` con `Collections.sort` e imprime `[Cable, Monitor, Teclado]`.
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

class Articulo implements Comparable<Articulo> {
    private final String nombre;
    private final int precio;

    Articulo(String nombre, int precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    // Implementa compareTo por nombre

    @Override
    public String toString() {
        return nombre;
    }
}

public class Main {
    public static void main(String[] args) {
        List<Articulo> lista = new ArrayList<>(List.of(
            new Articulo("Teclado", 40),
            new Articulo("Cable", 10),
            new Articulo("Monitor", 200)
        ));
        Collections.sort(lista);
        System.out.println(lista);
    }
}
```
   - **expectedOutput**: `[Cable, Monitor, Teclado]`
   - **Validación**: `mustContain: ["implements Comparable<Articulo>", "public int compareTo(Articulo"]`.
   - **hint**: `return this.nombre.compareTo(otro.nombre);`.

2. **`java-u5-l4-ex2` — Ordenar por precio ascendente con `Comparator.comparingDouble`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Ordenar una `List` externamente usando `Comparator.comparingDouble` y referencia a método.
   - **Enunciado**: Dada `class Curso` (`getNombre()`, `getPrecio()`, `toString()` como `nombre + ":" + precio`), ordena la lista de menor a mayor precio usando `lista.sort(Comparator.comparingDouble(Curso::getPrecio))` e imprime `[SQL:15.0, Java:25.0, Rust:40.0]`.
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

class Curso {
    private final String nombre;
    private final double precio;
    Curso(String nombre, double precio) { this.nombre = nombre; this.precio = precio; }
    String getNombre() { return nombre; }
    double getPrecio() { return precio; }
    @Override public String toString() { return nombre + ":" + precio; }
}

public class Main {
    public static void main(String[] args) {
        List<Curso> cursos = new ArrayList<>(List.of(
            new Curso("Rust", 40.0),
            new Curso("SQL", 15.0),
            new Curso("Java", 25.0)
        ));
        // Ordena por precio ascendente e imprime cursos
    }
}
```
   - **expectedOutput**: `[SQL:15.0, Java:25.0, Rust:40.0]`
   - **Validación**: `mustContain: ["Comparator.comparingDouble", "Curso::getPrecio"]`.
   - **hint**: Llama `cursos.sort(Comparator.comparingDouble(Curso::getPrecio));`.

3. **`java-u5-l4-ex3` — Reparar posición de `.reversed()` en comparador compuesto** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un `Comparator` que invierte erróneamente también el criterio de desempate.
   - **Enunciado**: Queremos ordenar alumnos por `nota` **descendente** y, en empate de nota, por `nombre` **ascendente** (A→Z). Sin embargo, el código coloca `.reversed()` al final, invirtiendo también el nombre (`Mario` antes que `Elena`). Mueve `.reversed()` al lugar correcto para imprimir `[Sara:10, Elena:8, Mario:8]`.
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

class Alumno {
    private final String nombre;
    private final int nota;
    Alumno(String nombre, int nota) { this.nombre = nombre; this.nota = nota; }
    String getNombre() { return nombre; }
    int getNota() { return nota; }
    @Override public String toString() { return nombre + ":" + nota; }
}

public class Main {
    public static void main(String[] args) {
        List<Alumno> alumnos = new ArrayList<>(List.of(
            new Alumno("Mario", 8),
            new Alumno("Sara", 10),
            new Alumno("Elena", 8)
        ));
        alumnos.sort(
            Comparator.comparingInt(Alumno::getNota)
                .thenComparing(Alumno::getNombre)
                .reversed() // Bug: invierte también el nombre
        );
        System.out.println(alumnos);
    }
}
```
   - **expectedOutput**: `[Sara:10, Elena:8, Mario:8]`
   - **Validación**: `mustContain: [".reversed()", ".thenComparing(Alumno::getNombre)"]`.
   - **hint**: Encadena `.reversed()` inmediatamente después de `Comparator.comparingInt(Alumno::getNota)`, y después añade `.thenComparing(Alumno::getNombre)`.

4. **`java-u5-l4-ex4` — Doble vista: orden natural vs comparador personalizado** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `Comparable` (orden natural por código) y `Comparator` (orden por versión descendente + nombre ascendente) sobre una misma lista.
   - **Enunciado**: Crea `class Paquete implements Comparable<Paquete>` con `String nombre` y `int version` (orden natural por `nombre` ascendente). En `main`, dada la lista `[("zlib", 2), ("alpha", 2), ("core", 5)]`:
     1. Ordena con `Collections.sort(lista)` e imprime `"Natural: " + lista`.
     2. Reordena con `Comparator` por `version` descendente y desempate `nombre` ascendente e imprime `"Recientes: " + lista`.
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

class Paquete implements Comparable<Paquete> {
    private final String nombre;
    private final int version;
    Paquete(String nombre, int version) { this.nombre = nombre; this.version = version; }
    String getNombre() { return nombre; }
    int getVersion() { return version; }
    // Implementa compareTo por nombre
    @Override public String toString() { return nombre + "@" + version; }
}

public class Main {
    public static void main(String[] args) {
        List<Paquete> lista = new ArrayList<>(List.of(
            new Paquete("zlib", 2),
            new Paquete("alpha", 2),
            new Paquete("core", 5)
        ));
        // 1. Orden natural  2. Orden por version descendente y luego nombre
    }
}
```
   - **expectedOutput**:
```text
Natural: [alpha@2, core@5, zlib@2]
Recientes: [core@5, alpha@2, zlib@2]
```
   - **Validación**: `mustContain: ["Collections.sort(", "Comparator.comparingInt(Paquete::getVersion).reversed()", ".thenComparing("]`.
   - **hint**: En `compareTo`, retorna `this.nombre.compareTo(otro.nombre)`.

---

#### Lección U5-L05: `LinkedList`, `Queue`/`Deque` y comparación con `Vector` y `ArrayList`

- **Código**: `U5-L05`
- **Título**: `LinkedList`, `Queue`/`Deque` y comparación con `Vector` y `ArrayList`
- **previousTitles**: `[]`
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: `U5-L04`

**Objetivo pedagógico y Contexto práctico**:
Elegir la estructura secuencial óptima según el patrón de acceso y mutación, operando **`LinkedList`** tanto como `List` como cola doble **`Deque`** (`addFirst`, `addLast`, `removeFirst`, `pollFirst`), comprendiendo el lugar de **`ArrayDeque`** frente a **`LinkedList`**, y evaluando por qué el contenedor legado **`java.util.Vector`** fue reemplazado en Java moderno por `ArrayList` y sincronización explícita. En colas de prioridad urgente/normal, historiales de navegación y mantenimiento de código Java heredado, distinguir estas implementaciones evita cuellos de botella y bloqueos innecesarios.

**Teoría detallada**:
Aunque `ArrayList` es la opción predeterminada para el 90 % de las listas en Java, el *Collections Framework* incluye otras estructuras lineales con características internas muy distintas:

1. **`LinkedList<E>`**: implementa simultáneamente `List<E>` y **`Deque<E>`** (*Double-Ended Queue*, que extiende `Queue<E>`). Internamente enlaza nodos en memoria (*lista doblemente enlazada*), donde cada nodo apunta al anterior y al siguiente. Insertar o extraer en ambos extremos (`addFirst`, `addLast`, `removeFirst`, `removeLast`, `peekFirst`, `pollFirst`) es `O(1)`, pero acceder a un índice intermedio con `.get(i)` cuesta `O(n)` porque debe recorrer enlaces desde un extremo.
2. **`Queue<E>` y `Deque<E>` (`ArrayDeque<E>`)**: cuando solo necesitas comportamiento FIFO (cola) o LIFO (pila) sin acceso por índice ni nodos `null`, `ArrayDeque<E>` respaldado por arreglo circular suele superar a `LinkedList` en caché de CPU y menor consumo de memoria por elemento. En `Queue`/`Deque`, métodos como `offer`/`poll`/`peek` devuelven `false` o `null` si están vacíos, mientras que `add`/`removeFirst`/`getFirst` lanzan excepción (`NoSuchElementException`).
3. **`java.util.Vector<E>` (legado Java 1.0)**: almacena un arreglo redimensionable similar a `ArrayList`, pero **todos sus métodos están marcados con `synchronized`**. Esa sincronización global penaliza el rendimiento en programas de un solo hilo y no protege operaciones compuestas (como comprobar `!vector.isEmpty()` y luego `vector.get(0)`). Por ello, en Java moderno se prefiere `ArrayList` para uso general, `Collections.synchronizedList(new ArrayList<>())` si hace falta un envoltorio sincronizado puntual, o estructuras de `java.util.concurrent` (como `CopyOnWriteArrayList` o `ConcurrentLinkedQueue`) en concurrencia real.

**Comparación / Errores comunes**:

| Estructura | Respaldo interno | Acceso `.get(i)` | Extremos (`First`/`Last`) | Concurrencia / Estado | Cuándo elegirla |
| --- | --- | --- | --- | --- | --- |
| `T[]` | Arreglo contiguo fijo | `O(1)` | N/A (tamaño fijo) | Sin sincronización | Tamaño conocido e inmutable en longitud |
| `ArrayList<E>` | Arreglo dinámico contiguo | `O(1)` | Final `O(1)` amortizado; inicio `O(n)` | No sincronizada | Uso general como `List` (lectura e iteración) |
| `LinkedList<E>` | Nodos doblemente enlazados | `O(n)` | Ambos extremos `O(1)` | No sincronizada; admite `null` | Cuando requieres interfaz `List` + `Deque` o remover extremos con `null` |
| `java.util.Vector<E>` | Arreglo dinámico sincronizado | `O(1)` con bloqueo | Final `O(1)` con bloqueo | Métodos `synchronized` (legado) | Solo interoperabilidad con APIs heredadas; migrar a `ArrayList` |
| `ArrayDeque<E>` | Arreglo circular dinámico | No soporta índice | Ambos extremos `O(1)` amortizado | No sincronizada; prohíbe `null` | Colas FIFO (`Queue`) y pilas/colas dobles (`Deque`) rápidas |

- **Error común**: llamar a `cola.removeFirst()` sobre un `Deque` vacío lanza `NoSuchElementException`; si la cola puede estar vacía, usa `cola.pollFirst()` (devuelve `null`) o verifica `!cola.isEmpty()`.
- **Error común**: asumir que `Vector` hace seguro automáticamente un bucle compuesto `if (!v.isEmpty()) v.remove(0)` entre hilos, o usarlo en código nuevo donde `ArrayList` es más rápido y limpio.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Extremos de `Deque` en `LinkedList`**: `addLast("Normal-1")` añade a la cola; `addFirst("Urgente-0")` enlaza un nuevo nodo en la cabeza en `O(1)`.
2. **Paso 2 — Extracción controlada**: `removeFirst()` retira `"Urgente-0"` y avanza la cabeza a `"Normal-1"`; si la cola quedara vacía, `pollFirst()` devolvería `null` de forma segura.
3. **Paso 3 — Costo por índice vs `ArrayList`**: `arrayList.get(500)` salta directo en memoria (`O(1)`), mientras `linkedList.get(500)` camina nodo por nodo (`O(n)`).
4. **Paso 4 — Migración desde `Vector` legado**: `new ArrayList<>(vectorLegado)` copia los elementos a una lista moderna sin sobrecarga de `synchronized` en cada lectura.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`LinkedList` como `Deque`: inserción por ambos extremos y extracción*
```java
import java.util.Deque;
import java.util.LinkedList;

public class Main {
    public static void main(String[] args) {
        Deque<String> cola = new LinkedList<>();
        cola.addLast("Normal-1");
        cola.addLast("Normal-2");
        cola.addFirst("Urgente-0");

        System.out.println("Cola inicial: " + cola);
        System.out.println("Atendido: " + cola.removeFirst());
        System.out.println("Siguiente: " + cola.peekFirst());
        System.out.println("Restante: " + cola);
    }
}
```
- `expectedOutput`:
```text
Cola inicial: [Urgente-0, Normal-1, Normal-2]
Atendido: Urgente-0
Siguiente: Normal-1
Restante: [Normal-1, Normal-2]
```

2. *Comparación práctica: `Vector` legado, migración a `ArrayList` y `ArrayDeque` como `Queue`*
```java
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Queue;
import java.util.Vector;

public class Main {
    public static void main(String[] args) {
        Vector<String> legado = new Vector<>();
        legado.add("Config");
        legado.add("Red");

        List<String> moderno = new ArrayList<>(legado);
        List<String> sincronizado = Collections.synchronizedList(new ArrayList<>(moderno));
        System.out.println("Migrado a ArrayList: " + moderno);
        System.out.println("Sincronizado bajo demanda: " + sincronizado);

        Queue<String> tareas = new ArrayDeque<>(moderno);
        System.out.println("Poll 1: " + tareas.poll());
        System.out.println("Poll 2: " + tareas.poll());
        System.out.println("Poll vacio: " + tareas.poll());
    }
}
```
- `expectedOutput`:
```text
Migrado a ArrayList: [Config, Red]
Sincronizado bajo demanda: [Config, Red]
Poll 1: Config
Poll 2: Red
Poll vacio: null
```

**Ejercicios prácticos**:

1. **`java-u5-l5-ex1` — Cola de impresión prioritaria con `LinkedList` y `Deque`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `Deque<String> = new LinkedList<>()` con `addLast`, `addFirst` y `removeFirst`.
   - **Enunciado**: Crea `Deque<String> historial = new LinkedList<>();`. Agrega al final `"doc1"` y `"doc2"`, inserta al principio `"portada"`, extrae el primer elemento con `removeFirst()` en `String primero` e imprime:
     `Atendido: portada`
     `Pendiente: [doc1, doc2]`
   - **initialCode**:
```java
import java.util.Deque;
import java.util.LinkedList;

public class Main {
    public static void main(String[] args) {
        Deque<String> historial = new LinkedList<>();
        // Usa addLast, addFirst y removeFirst, luego imprime Atendido y Pendiente
    }
}
```
   - **expectedOutput**:
```text
Atendido: portada
Pendiente: [doc1, doc2]
```
   - **Validación**: `mustContain: ["new LinkedList<>()", ".addLast(", ".addFirst(", ".removeFirst()"]`.
   - **hint**: Inserta `"doc1"` y `"doc2"` con `addLast`, luego `"portada"` con `addFirst` para que quede al frente de la cola.

2. **`java-u5-l5-ex2` — Migrar un `Vector` legado hacia `ArrayList`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Trabajar con `java.util.Vector` en código legado y copiar sus elementos a un `ArrayList` moderno.
   - **Enunciado**: Parte de un `Vector<Integer> legado` que contiene `10`, `20` y `30`. Crea `List<Integer> moderno = new ArrayList<>(legado);`, agrega `40` a `moderno` e imprime ambas colecciones (`Legado: [10, 20, 30]` y `Moderno: [10, 20, 30, 40]`), comprobando que `moderno` es independiente.
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.List;
import java.util.Vector;

public class Main {
    public static void main(String[] args) {
        Vector<Integer> legado = new Vector<>();
        legado.add(10);
        legado.add(20);
        legado.add(30);
        // Crea ArrayList moderno a partir de legado, agrega 40 e imprime ambos
    }
}
```
   - **expectedOutput**:
```text
Legado: [10, 20, 30]
Moderno: [10, 20, 30, 40]
```
   - **Validación**: `mustContain: ["Vector<Integer>", "new ArrayList<>(legado)", ".add(40)"]`.
   - **hint**: El constructor de copia `new ArrayList<>(legado)` crea una lista independiente sin sincronización implícita.

3. **`java-u5-l5-ex3` — Evitar `NoSuchElementException` con `pollFirst()` en `Deque` vacío** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Diferenciar métodos que lanzan excepción (`removeFirst`) de los seguros que devuelven `null` (`pollFirst`).
   - **Enunciado**: El siguiente código tiene un único elemento `"Turno-1"` en `Deque<String> turnos = new LinkedList<>();` e intenta llamar dos veces a `removeFirst()`, provocando `NoSuchElementException` en la segunda llamada. Cambia ambas llamadas a `pollFirst()` para imprimir `1: Turno-1` y `2: null`.
   - **initialCode**:
```java
import java.util.Deque;
import java.util.LinkedList;

public class Main {
    public static void main(String[] args) {
        Deque<String> turnos = new LinkedList<>();
        turnos.addLast("Turno-1");
        System.out.println("1: " + turnos.removeFirst());
        System.out.println("2: " + turnos.removeFirst()); // Bug: NoSuchElementException
    }
}
```
   - **expectedOutput**:
```text
1: Turno-1
2: null
```
   - **Validación**: `mustContain: [".pollFirst()"]`, `mustNotContain: [".removeFirst()"]`.
   - **hint**: `pollFirst()` devuelve el primer elemento si existe, o `null` si el `Deque` está vacío.

4. **`java-u5-l5-ex4` — Despacho de eventos con `LinkedList` (`Deque`) y resumen en `TreeMap`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar una cola doble (`LinkedList` como `Deque`) para priorizar eventos al frente o al final con un `Map` ordenado determinista (`TreeMap`) que contabilice por categoría.
   - **Enunciado**: Crea `Deque<String> cola = new LinkedList<>();` e inserta en este orden:
     1. `addLast("INFO:login")`
     2. `addFirst("ALERTA:cpu")`
     3. `addLast("INFO:logout")`
     4. `addFirst("ALERTA:disco")`
     Luego, mientras `!cola.isEmpty()`, extrae cada evento con `removeFirst()`, imprime `"Procesado: " + evento`, extrae la categoría con `evento.split(":")[0]` y acumula su frecuencia en `Map<String, Integer> resumen = new TreeMap<>();`. Al terminar, imprime `"Resumen: " + resumen`.
   - **initialCode**:
```java
import java.util.Deque;
import java.util.LinkedList;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Deque<String> cola = new LinkedList<>();
        // Inserta los 4 eventos, procesa con while (!cola.isEmpty()) y resume en TreeMap
    }
}
```
   - **expectedOutput**:
```text
Procesado: ALERTA:disco
Procesado: ALERTA:cpu
Procesado: INFO:login
Procesado: INFO:logout
Resumen: {ALERTA=2, INFO=2}
```
   - **Validación**: `mustContain: ["new LinkedList<>()", "addFirst(", "addLast(", "new TreeMap<>()", ".getOrDefault("]`.
   - **hint**: Como `"ALERTA:disco"` se inserta al principio después de `"ALERTA:cpu"`, queda en la cabeza y sale primero al ejecutar `removeFirst()`.

---

#### Examen de la Unidad 5: Genéricos y Collections Framework

- **ID del examen**: `java-u5-exam`
- **Título**: Examen de la Unidad 5: Genéricos y Collections Framework (`genericos-y-colecciones`)
- **Requisitos**: Completar de `U5-L01` a `U5-L05`
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 6 (`excepciones-enums-records`)

##### Parte 1 — Teoría

1. **`java-u5-q1`** *(Tema: Genéricos y wrappers)*
   - **Enunciado**: ¿Por qué no compila `List<int> edades = new ArrayList<>();` en Java?
   - **Opciones**:
     - `A`: Porque los parámetros de tipo genérico en Java solo admiten tipos de referencia como `Integer`, no primitivos.
     - `B`: Porque `ArrayList` únicamente acepta cadenas `String`.
     - `C`: Porque `List` requiere especificar un tamaño fijo entre corchetes.
     - `D`: Porque el operador diamante `<>` está prohibido en interfaces.
   - **Respuesta correcta**: `A`
   - **Explicación**: Los genéricos en Java operan sobre tipos de referencia (`Object` por borrado de tipos), por lo que requieren clases envolventes como `Integer` o `Double`.

2. **`java-u5-q2`** *(Tema: Cotas genéricas)*
   - **Enunciado**: ¿Qué permite hacer la restricción `<T extends Number>` dentro de un método genérico?
   - **Opciones**:
     - `A`: Instanciar `new T()` sin constructor.
     - `B`: Invocar métodos de `Number` (como `.doubleValue()`) sobre los parámetros de tipo `T`.
     - `C`: Guardar tipos primitivos directamente sin autoboxing.
     - `D`: Convertir cualquier `String` en entero automáticamente.
   - **Respuesta correcta**: `B`
   - **Explicación**: Una cota superior garantiza al compilador que `T` hereda de `Number`, habilitando sus métodos públicos de forma segura.

3. **`java-u5-q3`** *(Tema: `List` e iteración segura)*
   - **Enunciado**: ¿Qué ocurre si llamas a `lista.remove(elem)` directamente dentro de un bucle `for (String elem : lista)`?
   - **Opciones**:
     - `A`: Elimina todos los duplicados sin errores.
     - `B`: Detiene el bucle limpiamente tras borrar el primero.
     - `C`: Lanza `ConcurrentModificationException` porque la estructura cambió fuera del iterador.
     - `D`: Convierte el `ArrayList` en una lista inmutable.
   - **Respuesta correcta**: `C`
   - **Explicación**: Modificar estructuralmente una colección mientras un `for-each` la recorre dispara la detección *fail-fast* (`ConcurrentModificationException`); usa `.removeIf()` o `Iterator.remove()`.

4. **`java-u5-q4`** *(Tema: `Set` y `Map` deterministas)*
   - **Enunciado**: ¿Qué combinación garantiza eliminar duplicados y mantener las claves o elementos en orden natural al imprimirlos?
   - **Opciones**:
     - `A`: `HashSet` y `HashMap`.
     - `B`: `ArrayList` y `HashMap`.
     - `C`: `List.of` y `HashSet`.
     - `D`: `TreeSet` y `TreeMap`.
   - **Respuesta correcta**: `D`
   - **Explicación**: `TreeSet` y `TreeMap` mantienen un árbol ordenado por orden natural (o comparador), produciendo salidas totalmente deterministas.

5. **`java-u5-q5`** *(Tema: `Map.getOrDefault`)*
   - **Enunciado**: Al incrementar un contador en `Map<String, Integer> mapa`, ¿qué ventaja aporta `mapa.getOrDefault(clave, 0) + 1` frente a `mapa.get(clave) + 1`?
   - **Opciones**:
     - `A`: Evita `NullPointerException` cuando la clave aún no existe en el mapa.
     - `B`: Ordena automáticamente los valores de mayor a menor.
     - `C`: Permite insertar claves `null` en un `TreeMap`.
     - `D`: Evita que el mapa acepte valores mayores que `1`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `mapa.get(clave)` devuelve `null` si la clave falta, provocando un `NullPointerException` al hacer *unboxing* para sumar `1`.

6. **`java-u5-q6`** *(Tema: `Comparable` y `Comparator`)*
   - **Enunciado**: Si deseas ordenar empleados por `salario` descendente y desempatar por `nombre` ascendente, ¿cuál es la expresión correcta?
   - **Opciones**:
     - `A`: `Comparator.comparingDouble(Emp::getSalario).thenComparing(Emp::getNombre).reversed()`
     - `B`: `Comparator.comparingDouble(Emp::getSalario).reversed().thenComparing(Emp::getNombre)`
     - `C`: `Collections.sort(empleados).reversed()`
     - `D`: `Comparator.comparing(Emp::getNombre).reversed().comparingDouble(Emp::getSalario)`
   - **Respuesta correcta**: `B`
   - **Explicación**: Colocar `.reversed()` inmediatamente tras el salario invierte solo ese criterio; el `.thenComparing` posterior mantiene el orden ascendente del nombre.

7. **`java-u5-q7`** *(Tema: `LinkedList`, `ArrayDeque` y `Deque`)*
   - **Enunciado**: ¿Cuál es la diferencia de complejidad y comportamiento entre `ArrayList`, `LinkedList` y `ArrayDeque` cuando se necesitan inserciones frecuentes en ambos extremos de una cola?
   - **Opciones**:
     - `A`: `ArrayList` inserta al inicio en `O(1)` sin desplazar elementos, mientras `LinkedList` tarda `O(n)`.
     - `B`: `LinkedList` permite acceso aleatorio por índice `.get(i)` en `O(1)`, igual que `ArrayDeque`.
     - `C`: `LinkedList` y `ArrayDeque` insertan o extraen en ambos extremos en `O(1)` (amortizado en `ArrayDeque`), mientras que `ArrayList` desplaza elementos al insertar al inicio (`O(n)`).
     - `D`: `ArrayDeque` exige que todos sus elementos implementen `Comparable` y admite valores `null`.
   - **Respuesta correcta**: `C`
   - **Explicación**: `LinkedList` enlaza nodos doblemente (`O(1)` en extremos, `O(n)` en `.get(i)`), y `ArrayDeque` usa un arreglo circular eficiente en extremos (`O(1)` amortizado, sin `null`).

8. **`java-u5-q8`** *(Tema: `Vector` legado vs `ArrayList`)*
   - **Enunciado**: ¿Por qué el código Java moderno evita `java.util.Vector` en favor de `ArrayList` (y `Collections.synchronizedList` o `java.util.concurrent` cuando se necesita sincronización)?
   - **Opciones**:
     - `A`: Porque `Vector` no admite genéricos `<E>` desde Java 8.
     - `B`: Porque `Vector` tiene tamaño fijo y no puede crecer dinámicamente.
     - `C`: Porque `Vector` ordena los elementos alfabéticamente en cada `.add()`.
     - `D`: Porque todos los métodos de `Vector` están sincronizados individualmente, lo que añade sobrecarga innecesaria en un solo hilo y tampoco hace atómicas las secuencias compuestas como comprobar y extraer.
   - **Respuesta correcta**: `D`
   - **Explicación**: La sincronización por método de `Vector` penaliza el rendimiento secuencial y no sustituye a un bloqueo compuesto ni a colecciones concurrentes modernas.

##### Parte 2 — Práctica

1. **`java-u5-p1` — Conteo genérico determinista con `TreeMap` y `List`**
   - **Habilidad evaluada**: Combinar un método genérico `<T extends Comparable<T>>`, `List`, `.removeIf()` y `TreeMap` para resumir elementos limpios.
   - **Enunciado**: Implementa `static <T extends Comparable<T>> Map<T, Integer> contarFrecuencias(List<T> elementos)` que devuelva un `TreeMap<T, Integer>` con la frecuencia de cada elemento usando `.getOrDefault()`. En `main`, parte de `List<String> logs = new ArrayList<>(List.of("OK", "ERR", "OK", "WARN", "IGN", "ERR", "OK"));`, elimina `"IGN"` con `.removeIf(...)`, llama a `contarFrecuencias(logs)` e imprime:
     `Limpios: 6`
     `Frecuencias: {ERR=2, OK=3, WARN=1}`
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    // Define static <T extends Comparable<T>> Map<T, Integer> contarFrecuencias(List<T> elementos)

    public static void main(String[] args) {
        List<String> logs = new ArrayList<>(List.of("OK", "ERR", "OK", "WARN", "IGN", "ERR", "OK"));
        // Elimina "IGN" con removeIf, cuenta frecuencias e imprime ambas líneas
    }
}
```
   - **expectedOutput**:
```text
Limpios: 6
Frecuencias: {ERR=2, OK=3, WARN=1}
```
   - **Validación**: `mustContain: ["static <T extends Comparable<T>>", "TreeMap", ".removeIf(", ".getOrDefault("]`.
   - **hint**: `TreeMap` ordenará automáticamente las claves `ERR`, `OK`, `WARN` en orden alfabético.

2. **`java-u5-p2` — Ranking de productos con `TreeSet`, `Comparable` y `Comparator`**
   - **Habilidad evaluada**: Integrar `Comparable` (para deduplicar/ordenar por código en `TreeSet`) y `Comparator` compuesto (para ordenar por stock descendente y nombre ascendente en `ArrayList`).
   - **Enunciado**: Define `class ItemStock implements Comparable<ItemStock>` con `String nombre` y `int stock`. Implementa `compareTo` comparando `this.nombre.compareTo(otro.nombre)` (así `TreeSet` elimina nombres repetidos). Crea `Set<ItemStock> unicos = new TreeSet<>();` y agrega `("Teclado", 5)`, `("Mouse", 12)`, `("Teclado", 5)`, `("Monitor", 12)`. Luego pásalos a `List<ItemStock> ranking = new ArrayList<>(unicos);` y ordénalos con `Comparator` por `stock` descendente y desempate `nombre` ascendente. Imprime `ranking` (`toString()` como `nombre(stock)`):
     `[Monitor(12), Mouse(12), Teclado(5)]`
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Set;
import java.util.TreeSet;

class ItemStock implements Comparable<ItemStock> {
    private final String nombre;
    private final int stock;
    ItemStock(String nombre, int stock) { this.nombre = nombre; this.stock = stock; }
    String getNombre() { return nombre; }
    int getStock() { return stock; }
    // Implementa compareTo por nombre y toString() como nombre(stock)
}

public class Main {
    public static void main(String[] args) {
        Set<ItemStock> unicos = new TreeSet<>();
        unicos.add(new ItemStock("Teclado", 5));
        unicos.add(new ItemStock("Mouse", 12));
        unicos.add(new ItemStock("Teclado", 5));
        unicos.add(new ItemStock("Monitor", 12));
        // Pasa a ArrayList, ordena por stock descendente y nombre ascendente, e imprime
    }
}
```
   - **expectedOutput**: `[Monitor(12), Mouse(12), Teclado(5)]`
   - **Validación**: `mustContain: ["implements Comparable<ItemStock>", "TreeSet", "Comparator.comparingInt(ItemStock::getStock).reversed().thenComparing("]`.
   - **hint**: Al usar `TreeSet`, la igualdad de orden se basa en `compareTo`, así que el segundo `Teclado` se descarta automáticamente.

3. **`java-u5-p3` — Migración de `Vector` a `ArrayList`, despacho con `LinkedList`/`Deque` y conteo en `TreeMap`**
   - **Habilidad evaluada**: Migrar datos desde `Vector`, operar extremos con `Deque`/`LinkedList` (`addFirst`, `pollFirst`) y resumir frecuencias deterministas en `TreeMap`.
   - **Enunciado**: Parte del `Vector<String> legado` con `"soporte"`, `"venta"`, `"soporte"`. Cópialo a `List<String> copia = new ArrayList<>(legado);` y carga esa lista en `Deque<String> cola = new LinkedList<>(copia);`. Inserta `"urgente"` al principio con `addFirst`, extrae el primero con `pollFirst()` imprimiendo `"Prioritario: " + primero`, y luego procesa el resto de la cola con `pollFirst()` contando las categorías en `Map<String, Integer> conteo = new TreeMap<>();`. Imprime `"Conteo restante: " + conteo`.
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.Deque;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.Vector;

public class Main {
    public static void main(String[] args) {
        Vector<String> legado = new Vector<>();
        legado.add("soporte");
        legado.add("venta");
        legado.add("soporte");
        // Migra a ArrayList -> LinkedList/Deque, prioriza "urgente" y resume en TreeMap
    }
}
```
   - **expectedOutput**:
```text
Prioritario: urgente
Conteo restante: {soporte=2, venta=1}
```
   - **Validación**: `mustContain: ["new ArrayList<>(legado)", "new LinkedList<>(", ".addFirst(\"urgente\")", ".pollFirst()", "new TreeMap<>()"]`.
   - **hint**: Después de extraer `"urgente"` en `primero`, recorre `while (!cola.isEmpty())` sacando con `cola.pollFirst()` y actualizando `conteo.put(cat, conteo.getOrDefault(cat, 0) + 1);`.

---

### Unidad 6: Excepciones, Enums y Records (`excepciones-enums-records`)

#### Lección U6-L01: Manejo de excepciones (`try`/`catch`/`finally`, checked vs unchecked y excepciones personalizadas)

- **Código**: `U6-L01`
- **Título**: Manejo de excepciones
- **previousTitles**: `[]`
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: Examen de la Unidad 5

**Objetivo pedagógico y Contexto práctico**:
Controlar fallos previsibles e invariantes rotos mediante `try`, `catch`, `finally` y `throw`, distinguiendo excepciones verificadas (*checked*, subclases de `Exception`) de no verificadas (*unchecked*, subclases de `RuntimeException`), y diseñando excepciones personalizadas con mensajes claros. En validaciones de saldo, parseo de entradas y reglas de dominio, manejar errores explícitamente evita caídas abruptas del proceso.

**Teoría detallada**:
Cuando ocurre un error durante la ejecución, Java interrumpe el flujo normal lanzando (`throw`) un objeto excepción y buscando el bloque `catch` compatible más cercano en la pila de llamadas.

Java divide las excepciones recuperables en dos familias principales:
1. **Unchecked (`RuntimeException` y subclases)**: como `IllegalArgumentException`, `NullPointerException` o `NumberFormatException`. El compilador **no obliga** a declararlas con `throws`; suelen indicar errores de programación o precondiciones rotas por quien llamó al método.
2. **Checked (`Exception` sin ser `RuntimeException`)**: representan fallos externos o recuperables del negocio que el llamador **debe** manejar explícitamente con `try/catch` o propagar en la firma con `throws MiExcepcion`.

La estructura `try { ... } catch (TipoA e) { ... } finally { ... }` ejecuta el bloque `try`; si ocurre una excepción coincidente, salta al `catch` más específico (siempre ordenando las subclases antes que la superclase `Exception`); y el bloque **`finally`** se ejecuta **siempre** al final, haya habido error o no, ideal para limpiar estado o registrar cierre de fase.

Para modelar errores propios del dominio basta crear una clase sin `public` en `Main.java` que extienda `Exception` (checked) o `RuntimeException` (unchecked) y llame a `super(mensaje)` en su constructor.

**Comparación / Errores comunes**:
- **Checked vs Unchecked**: usa *checked* (`extends Exception`) cuando el llamador puede y debe recuperarse del fallo de negocio (ej. `SaldoInsuficienteException`); usa *unchecked* (`extends RuntimeException` o `IllegalArgumentException`) para argumentos inválidos o bugs lógicos.
- **Error común**: capturar `catch (Exception e)` **antes** de `catch (NumberFormatException e)` produce error de compilación porque el segundo bloque resulta inalcanzable.
- **Error común**: escribir bloques `catch` vacíos que "tragan" el error sin informar ni recuperarse.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Lanzamiento (`throw`)**: `retirar(150)` detecta `monto > saldo` y ejecuta `throw new SaldoInsuficienteException("Saldo insuficiente")`.
2. **Paso 2 — Desviación al `catch`**: se saltan las líneas restantes del `try` y entra en `catch (SaldoInsuficienteException e)`.
3. **Paso 3 — Garantía `finally`**: tras el `catch` (o tras un `try` exitoso), `finally` se ejecuta siempre antes de continuar.
4. **Paso 4 — Orden de capturas**: los `catch` más específicos (`NumberFormatException`) preceden a los generales (`Exception`).

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`try / catch / finally` con `NumberFormatException` y multicatch*
```java
public class Main {
    static int parsearPositivo(String texto) {
        int n = Integer.parseInt(texto);
        if (n <= 0) {
            throw new IllegalArgumentException("Debe ser positivo: " + n);
        }
        return n;
    }

    public static void main(String[] args) {
        String[] entradas = {"25", "abc", "-3"};
        for (String entrada : entradas) {
            try {
                int valor = parsearPositivo(entrada);
                System.out.println("Valido: " + valor);
            } catch (NumberFormatException e) {
                System.out.println("Formato invalido: " + entrada);
            } catch (IllegalArgumentException e) {
                System.out.println("Regla violada: " + e.getMessage());
            } finally {
                System.out.println("-- fin intento --");
            }
        }
    }
}
```
- `expectedOutput`:
```text
Valido: 25
-- fin intento --
Formato invalido: abc
-- fin intento --
Regla violada: Debe ser positivo: -3
-- fin intento --
```

2. *Excepción personalizada checked (`extends Exception`) y `throws`*
```java
class SaldoInsuficienteException extends Exception {
    SaldoInsuficienteException(String mensaje) {
        super(mensaje);
    }
}

class Billetera {
    private double saldo;

    Billetera(double saldo) {
        this.saldo = saldo;
    }

    void retirar(double monto) throws SaldoInsuficienteException {
        if (monto > saldo) {
            throw new SaldoInsuficienteException("Faltan " + (monto - saldo));
        }
        saldo -= monto;
    }

    double getSaldo() { return saldo; }
}

public class Main {
    public static void main(String[] args) {
        Billetera b = new Billetera(50.0);
        try {
            b.retirar(80.0);
        } catch (SaldoInsuficienteException e) {
            System.out.println("Operacion rechazada: " + e.getMessage());
        }
        System.out.println("Saldo final: " + b.getSaldo());
    }
}
```
- `expectedOutput`:
```text
Operacion rechazada: Faltan 30.0
Saldo final: 50.0
```

**Ejercicios prácticos**:

1. **`java-u6-l1-ex1` — Capturar conversión inválida con `try / catch / finally`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Manejar `NumberFormatException` al convertir cadenas con `Integer.parseInt` y usar `finally`.
   - **Enunciado**: Implementa `static void procesarNumero(String texto)` que intente convertir `texto` con `Integer.parseInt(texto)` dentro de `try` e imprima `"Numero: " + n`. Si falla con `NumberFormatException`, imprime `"Error: no es entero"`. Añade un bloque `finally` que imprima `"Revision completada"`. Llama en `main` a `procesarNumero("42")` y `procesarNumero("x9")`.
   - **initialCode**:
```java
public class Main {
    static void procesarNumero(String texto) {
        // Implementa try / catch (NumberFormatException) / finally
    }

    public static void main(String[] args) {
        procesarNumero("42");
        procesarNumero("x9");
    }
}
```
   - **expectedOutput**:
```text
Numero: 42
Revision completada
Error: no es entero
Revision completada
```
   - **Validación**: `mustContain: ["try {", "catch (NumberFormatException", "finally {"]`.
   - **hint**: `Integer.parseInt(texto)` lanza `NumberFormatException` cuando encuentra caracteres no numéricos.

2. **`java-u6-l1-ex2` — Lanzar `IllegalArgumentException` en validación** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Validar precondiciones lanzando una excepción *unchecked* estándar con `throw` y capturarla en `main`.
   - **Enunciado**: Escribe `static double calcularDescuento(double precio, int porcentaje)` que lance `IllegalArgumentException` con mensaje `"Porcentaje fuera de rango"` si `porcentaje < 0 || porcentaje > 100`, y en otro caso devuelva `precio * (1 - porcentaje / 100.0)`. En `main`, prueba dentro de `try/catch` primero `(100.0, 20)` imprimiendo `"Final: 80.0"` y luego `(100.0, 150)` capturando el mensaje e imprimiendo `"Rechazado: Porcentaje fuera de rango"`.
   - **initialCode**:
```java
public class Main {
    // Define calcularDescuento lanzando IllegalArgumentException si corresponde

    public static void main(String[] args) {
        // Llama con (100.0, 20) y (100.0, 150) manejando la excepción
    }
}
```
   - **expectedOutput**:
```text
Final: 80.0
Rechazado: Porcentaje fuera de rango
```
   - **Validación**: `mustContain: ["throw new IllegalArgumentException", "catch (IllegalArgumentException"]`.
   - **hint**: Separa las dos llamadas o envuelve la segunda en su propio `try { ... } catch (...)` para que la primera no se interrumpa.

3. **`java-u6-l1-ex3` — Reparar orden de bloques `catch` e inalcanzabilidad** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir el orden de captura de excepciones (de específica a general) y propagar correctamente el mensaje.
   - **Enunciado**: El siguiente código no compila porque `catch (Exception e)` aparece antes de `catch (ArithmeticException e)`, haciendo inalcanzable el segundo bloque. Reordena los `catch` para que al dividir `10 / 0` se ejecute el específico e imprima `"Division por cero detectada"`.
   - **initialCode**:
```java
public class Main {
    static int dividir(int a, int b) {
        return a / b;
    }

    public static void main(String[] args) {
        try {
            System.out.println(dividir(10, 0));
        } catch (Exception e) { // Error: captura demasiado amplia primero
            System.out.println("Error general");
        } catch (ArithmeticException e) {
            System.out.println("Division por cero detectada");
        }
    }
}
```
   - **expectedOutput**: `Division por cero detectada`
   - **Validación**: `mustContain: ["catch (ArithmeticException", "catch (Exception"]`.
   - **hint**: `ArithmeticException` hereda de `RuntimeException`, que a su vez hereda de `Exception`, por eso debe ir primero.

4. **`java-u6-l1-ex4` — Excepción checked personalizada `StockAgotadoException`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Crear una excepción *checked* personalizada, declararla con `throws`, lanzarla ante invariante roto y manejarla en el llamador.
   - **Enunciado**: Crea `class StockAgotadoException extends Exception` con constructor `(String mensaje)`. Crea `class Almacen` con `private int unidades`, constructor y `void despachar(int cantidad) throws StockAgotadoException` que lance la excepción con `"Sin unidades para " + cantidad` si `cantidad > unidades`; de lo contrario reste `cantidad`. En `main`, crea `new Almacen(4)`, despacha `3` (imprime `"Despacho OK"`), luego intenta despachar `5` capturando la excepción e imprimiendo `"Fallo: " + e.getMessage()`, y al final imprime `"Restante: 1"`.
   - **initialCode**:
```java
// Define StockAgotadoException extends Exception y class Almacen

public class Main {
    public static void main(String[] args) {
        Almacen a = new Almacen(4);
        // Despacha 3, luego intenta 5 manejando StockAgotadoException, e imprime Restante: 1
    }
}
```
   - **expectedOutput**:
```text
Despacho OK
Fallo: Sin unidades para 5
Restante: 1
```
   - **Validación**: `mustContain: ["extends Exception", "throws StockAgotadoException", "throw new StockAgotadoException"]`.
   - **hint**: Envuelve cada llamada en un `try` o pon las dos llamadas seguidas dentro del `try` (la primera imprime `"Despacho OK"` y la segunda salta al `catch`).

---

#### Lección U6-L02: `try-with-resources` y `AutoCloseable`

- **Código**: `U6-L02`
- **Título**: `try-with-resources` y `AutoCloseable`
- **previousTitles**: `[]`
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: `U6-L01`

**Objetivo pedagógico y Contexto práctico**:
Automatizar el cierre determinista de recursos implementando `AutoCloseable` y utilizando bloques `try (...)` (*try-with-resources*). En conexiones a bases de datos, canales de red o sesiones transaccionales en memoria, esta construcción garantiza la liberación sin fugas incluso cuando ocurren excepciones intermedias.

**Teoría detallada**:
En Java clásico, cerrar un recurso dentro de `finally` era verboso y propenso a errores: si `try` lanzaba una excepción y `finally` también fallaba al cerrar, la segunda ocultaba la original. Desde Java 7+, **`try-with-resources`** resuelve esto declarando los recursos entre paréntesis justo después de `try`:
```java
try (Recurso r = new Recurso("A")) {
    r.usar();
}
```
Cualquier clase que implemente la interfaz **`java.lang.AutoCloseable`** (que exige un único método `public void close()`) puede gestionarse en un bloque `try-with-resources`. Al salir del bloque —ya sea de forma normal o por una excepción—, Java invoca automáticamente `close()` **sin necesidad de escribir `finally`**.

Dos reglas fundamentales:
1. **Orden inverso de cierre (LIFO)**: si declaras dos recursos `try (Recurso a = ...; Recurso b = ...)`, primero se abre `a`, luego `b`, y al salir se cierra **primero `b`** y **después `a`**.
2. **Antes del `catch`**: los recursos se cierran inmediatamente al terminar el cuerpo del `try`, **antes** de entrar al bloque `catch` o `finally` externo.

*(Nota de sandbox: en esta lección practicamos `AutoCloseable` con recursos deterministas en memoria —sesiones, bloqueos simulados, búferes— antes de aplicar `try-with-resources` sobre archivos relativos en `U6-L04`.)*

**Comparación / Errores comunes**:
- **`finally` manual vs `try-with-resources`**: `try-with-resources` reduce código repetitivo, cierra en orden LIFO exacto y conserva la excepción primaria como principal (adjuntando errores secundarios de `close()` como *suppressed*).
- **Error común**: intentar usar una clase en `try (...)` sin implementar `AutoCloseable`, o declarar la variable del recurso esperando leerla después de cerrar el bloque (su alcance termina al cerrar la llave del `try`).
- **Error común**: asumir que dos recursos declarados juntos se cierran en el mismo orden en que se abrieron (siempre es orden inverso).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Apertura secuencial**: `try (Canal c1 = ...; Canal c2 = ...)` abre `c1` y luego `c2`.
2. **Paso 2 — Ejecución o fallo**: se ejecuta el cuerpo; si ocurre `throw`, la salida del `try` se activa de inmediato.
3. **Paso 3 — Cierre automático LIFO**: la JVM invoca `c2.close()` y luego `c1.close()` antes de pasar al `catch`.
4. **Paso 4 — Captura posterior**: el bloque `catch` recibe la excepción con ambos recursos ya cerrados limpiamente.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Recurso en memoria implementando `AutoCloseable` y orden inverso*
```java
class SesionMemoria implements AutoCloseable {
    private final String nombre;

    SesionMemoria(String nombre) {
        this.nombre = nombre;
        System.out.println("Abrir " + nombre);
    }

    void ejecutar(String tarea) {
        System.out.println("Ejecutar " + tarea + " en " + nombre);
    }

    @Override
    public void close() {
        System.out.println("Cerrar " + nombre);
    }
}

public class Main {
    public static void main(String[] args) {
        try (SesionMemoria s1 = new SesionMemoria("S1");
             SesionMemoria s2 = new SesionMemoria("S2")) {
            s1.ejecutar("consulta");
            s2.ejecutar("registro");
        }
        System.out.println("Fin bloque");
    }
}
```
- `expectedOutput`:
```text
Abrir S1
Abrir S2
Ejecutar consulta en S1
Ejecutar registro en S2
Cerrar S2
Cerrar S1
Fin bloque
```

2. *Cierre garantizado antes de entrar al `catch`*
```java
class Transaccion implements AutoCloseable {
    private boolean cerrada = false;

    void procesar(boolean fallar) {
        if (fallar) {
            throw new IllegalStateException("Error de validacion");
        }
        System.out.println("Commit OK");
    }

    @Override
    public void close() {
        cerrada = true;
        System.out.println("Recurso liberado (cerrada=" + cerrada + ")");
    }
}

public class Main {
    public static void main(String[] args) {
        try (Transaccion tx = new Transaccion()) {
            tx.procesar(true);
        } catch (IllegalStateException e) {
            System.out.println("Capturado: " + e.getMessage());
        }
    }
}
```
- `expectedOutput`:
```text
Recurso liberado (cerrada=true)
Capturado: Error de validacion
```

**Ejercicios prácticos**:

1. **`java-u6-l2-ex1` — Implementar `AutoCloseable` en un recurso simple** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Implementar `AutoCloseable` con `public void close()` y usarlo en `try (...)`.
   - **Enunciado**: Define `class ConexionSimulada implements AutoCloseable` cuyo constructor imprima `"Conectado"`, tenga `void enviar(String dato)` que imprima `"Enviando: " + dato`, y cuyo `@Override public void close()` imprima `"Desconectado"`. Úsala en `main` dentro de `try (ConexionSimulada c = new ConexionSimulada())` enviando `"ping"`.
   - **initialCode**:
```java
// Define class ConexionSimulada implements AutoCloseable

public class Main {
    public static void main(String[] args) {
        // Usa try-with-resources con ConexionSimulada
    }
}
```
   - **expectedOutput**:
```text
Conectado
Enviando: ping
Desconectado
```
   - **Validación**: `mustContain: ["implements AutoCloseable", "public void close()", "try (ConexionSimulada"]`.
   - **hint**: No pongas `throws Exception` en `close()` si no vas a lanzar excepciones verificadas dentro de él, así no necesitas `catch` obligatorio en `main`.

2. **`java-u6-l2-ex2` — Verificar orden LIFO con dos recursos** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Declarar múltiples recursos separados por `;` en un mismo `try-with-resources` y trazar su orden de cierre.
   - **Enunciado**: Crea `class Bloqueo implements AutoCloseable` que reciba `String id` (imprime `"Lock " + id` en el constructor y `"Unlock " + id` en `close()`). En `main`, abre `Bloqueo a = new Bloqueo("A");` y `Bloqueo b = new Bloqueo("B");` en un solo `try (...)` que imprima `"Trabajo critico"` dentro del cuerpo.
   - **initialCode**:
```java
class Bloqueo implements AutoCloseable {
    // Implementa constructor con "Lock " + id y close() con "Unlock " + id
}

public class Main {
    public static void main(String[] args) {
        // Declara ambos Bloqueo en un mismo try-with-resources
    }
}
```
   - **expectedOutput**:
```text
Lock A
Lock B
Trabajo critico
Unlock B
Unlock A
```
   - **Validación**: `mustContain: ["try (Bloqueo", ";", "implements AutoCloseable"]`.
   - **hint**: Separa las dos declaraciones dentro del paréntesis de `try (...)` con punto y coma `;`.

3. **`java-u6-l2-ex3` — Migrar cierre manual propenso a fuga a `try-with-resources`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reemplazar un manejo manual roto donde una excepción impide ejecutar `close()` por `try-with-resources`.
   - **Enunciado**: En el código siguiente, cuando `b.escribir("")` lanza `IllegalArgumentException`, la línea `b.close()` queda sin ejecutarse y además falta `implements AutoCloseable`. Haz que `BufferMemoria` implemente `AutoCloseable` y refactoriza `main` para usar `try (BufferMemoria b = new BufferMemoria())` con `catch`, imprimiendo:
     `Buffer cerrado`
     `Error: texto vacio`
   - **initialCode**:
```java
class BufferMemoria { // Falta implementar AutoCloseable
    void escribir(String s) {
        if (s.isEmpty()) {
            throw new IllegalArgumentException("texto vacio");
        }
        System.out.println("Escrito: " + s);
    }

    public void close() {
        System.out.println("Buffer cerrado");
    }
}

public class Main {
    public static void main(String[] args) {
        try {
            BufferMemoria b = new BufferMemoria();
            b.escribir("");
            b.close(); // Bug: nunca se ejecuta si escribir falla
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```
   - **expectedOutput**:
```text
Buffer cerrado
Error: texto vacio
```
   - **Validación**: `mustContain: ["implements AutoCloseable", "try (BufferMemoria"]`.
   - **hint**: Agrega `implements AutoCloseable` a `BufferMemoria` y mueve `BufferMemoria b = new BufferMemoria()` dentro de `try (...)`.

4. **`java-u6-l2-ex4` — Búfer en memoria acumulativo con reporte al cierre** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar estado encapsulado (`StringBuilder`), validación de recurso cerrado y cierre automático en `AutoCloseable`.
   - **Enunciado**: Implementa `class Bitacora implements AutoCloseable` con `private final StringBuilder sb = new StringBuilder();` y `private boolean cerrada = false;`. Añade `void registrar(String evento)` (si está cerrada lanza `IllegalStateException`; si no, agrega `[evento]` separado por `" | "` cuando ya hay contenido) y `@Override public void close()` que marque `cerrada = true` e imprima `"Bitacora cerrada: " + sb.toString()`. En `main`, abre `Bitacora` con `try-with-resources`, registra `"Inicio"` y `"Fin"`, y luego imprime `"Proceso terminado"`.
   - **initialCode**:
```java
// Implementa class Bitacora implements AutoCloseable

public class Main {
    public static void main(String[] args) {
        try (Bitacora log = new Bitacora()) {
            log.registrar("Inicio");
            log.registrar("Fin");
        }
        System.out.println("Proceso terminado");
    }
}
```
   - **expectedOutput**:
```text
Bitacora cerrada: Inicio | Fin
Proceso terminado
```
   - **Validación**: `mustContain: ["implements AutoCloseable", "StringBuilder", "public void close()"]`.
   - **hint**: En `registrar`, comprueba `if (sb.length() > 0) sb.append(" | "); sb.append(evento);`.

---

#### Lección U6-L03: `enum` con campos/métodos y `record` moderno

- **Código**: `U6-L03`
- **Título**: `enum` con campos/métodos y `record` moderno
- **previousTitles**: `[]`
- **Duración estimada**: 45 min
- **xpReward**: 45
- **Prerequisito**: `U6-L02`

**Objetivo pedagógico y Contexto práctico**:
Modelar conjuntos cerrados de valores con comportamiento propio mediante `enum` enriquecidos (campos, constructores y métodos) y representar datos inmutables de forma concisa con `record` de Java 17+, incluyendo constructores compactos de validación. En códigos de estado HTTP, prioridades, coordenadas y DTOs inmutables, `enum` y `record` eliminan decenas de líneas repetitivas de *boilerplate*.

**Teoría detallada**:
Un **`enum`** en Java no es un simple entero disfrazado: es una clase especial con un conjunto fijo de instancias constantes. Además de sus constantes (`BAJA`, `MEDIA`, `ALTA`), un `enum` puede tener atributos `private final`, constructor (implícitamente `private`) y métodos de negocio o de consulta. Por ejemplo:
```java
enum Prioridad {
    BAJA(1), ALTA(3);
    private final int nivel;
    Prioridad(int nivel) { this.nivel = nivel; }
    int getNivel() { return nivel; }
}
```
Los `enum` se comparan de forma segura con `==`, funcionan directamente en `switch` moderno y ofrecen `.values()` (para recorrer sus constantes en orden de declaración) y `.valueOf("ALTA")` (para convertir texto exacto a constante).

Por otro lado, desde Java 16+, **`record`** simplifica las clases portadoras de datos inmutables:
```java
record Punto(int x, int y) {}
```
Con esa única línea, `javac` genera automáticamente campos `private final`, constructor canónico, métodos accesores (`p.x()`, `p.y()`, **sin** prefijo `get`), `equals()`, `hashCode()` y `toString()` (`Punto[x=3, y=4]`). Si necesitas validar argumentos antes de guardarlos, usa un **constructor compacto** (`public Punto { if (x < 0) throw new IllegalArgumentException(...); }`), que asigna los campos automáticamente al finalizar. También puedes añadir métodos propios dentro de un `record`.

**Comparación / Errores comunes**:
- **`record` vs `class` tradicional**: usa `record` para portadores de datos inmutables (coordenadas, respuestas, configuraciones); usa `class` cuando necesites estado mutable o herencia (`record` es implícitamente `final` y no puede extender clases).
- **Accesores en `record`**: se llaman `persona.nombre()`, no `persona.getNombre()`.
- **Error común**: declarar `public` el constructor de un `enum` (solo puede ser `private` o sin modificador) o intentar cambiar campos dentro de un `record` después de construirlo.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `enum` con estado**: cada constante (`OK(200)`, `NO_ENCONTRADO(404)`) se construye una única vez al cargar la clase.
2. **Paso 2 — `switch` sobre `enum`**: `switch (prioridad)` evalúa constantes tipadas sin usar números mágicos.
3. **Paso 3 — Despliegue de `record`**: `record Producto(String nombre, double precio)` genera `nombre()`, `precio()`, `equals()`, `hashCode()` y `toString()`.
4. **Paso 4 — Constructor compacto**: `Producto { if (precio < 0) throw ...; }` valida invariantes antes de sellar los campos `final`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`enum` con campo, constructor, método y `.values()`*
```java
enum EstadoHttp {
    OK(200, "Exito"),
    NO_ENCONTRADO(404, "No existe"),
    ERROR(500, "Fallo interno");

    private final int codigo;
    private final String detalle;

    EstadoHttp(int codigo, String detalle) {
        this.codigo = codigo;
        this.detalle = detalle;
    }

    int getCodigo() { return codigo; }
    boolean esExitoso() { return codigo >= 200 && codigo < 300; }

    String resumen() {
        return codigo + " (" + detalle + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        for (EstadoHttp e : EstadoHttp.values()) {
            System.out.println(e.name() + " -> " + e.resumen() + " | ok=" + e.esExitoso());
        }
    }
}
```
- `expectedOutput`:
```text
OK -> 200 (Exito) | ok=true
NO_ENCONTRADO -> 404 (No existe) | ok=false
ERROR -> 500 (Fallo interno) | ok=false
```

2. *`record` moderno con constructor compacto de validación y método derivado*
```java
record Rectangulo(double ancho, double alto) {
    Rectangulo {
        if (ancho <= 0 || alto <= 0) {
            throw new IllegalArgumentException("Dimensiones positivas requeridas");
        }
    }

    double area() {
        return ancho * alto;
    }
}

public class Main {
    public static void main(String[] args) {
        Rectangulo r1 = new Rectangulo(4.0, 5.0);
        Rectangulo r2 = new Rectangulo(4.0, 5.0);
        System.out.println(r1);
        System.out.println("Area: " + r1.area() + " | Iguales: " + r1.equals(r2));
    }
}
```
- `expectedOutput`:
```text
Rectangulo[ancho=4.0, alto=5.0]
Area: 20.0 | Iguales: true
```

**Ejercicios prácticos**:

1. **`java-u6-l3-ex1` — `enum Plan` con precio y método de consulta** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Definir un `enum` con atributo `final`, constructor y getter, y recorrerlo con `.values()`.
   - **Enunciado**: Crea `enum Plan` con constantes `BASICO(10)`, `PRO(25)`, `EMPRESA(60)` guardando `private final int mensualidad` y `int getMensualidad()`. En `main`, recorre `Plan.values()` e imprime `BASICO: $10`, `PRO: $25`, `EMPRESA: $60`.
   - **initialCode**:
```java
enum Plan {
    // Define constantes, atributo final, constructor y getMensualidad()
}

public class Main {
    public static void main(String[] args) {
        for (Plan p : Plan.values()) {
            System.out.println(p.name() + ": $" + p.getMensualidad());
        }
    }
}
```
   - **expectedOutput**:
```text
BASICO: $10
PRO: $25
EMPRESA: $60
```
   - **Validación**: `mustContain: ["enum Plan", "private final int", "Plan.values()"]`.
   - **hint**: Las constantes van separadas por coma y cerradas con `;` antes de declarar los campos.

2. **`java-u6-l3-ex2` — `record Coordenada` con método derivado y `equals`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Declarar un `record` inmutable, usar sus accesores nativos (`x()`, `y()`) y comparar dos instancias por valor con `.equals()`.
   - **Enunciado**: Define `record Coordenada(int x, int y)` con un método `int distanciaManhattan()` que devuelva `Math.abs(x) + Math.abs(y)`. En `main`, crea `a = new Coordenada(3, -4)` y `b = new Coordenada(3, -4)`. Imprime `a` (`toString()` automático), su distancia (`7`) y `a.equals(b)` (`true`).
   - **initialCode**:
```java
// Define record Coordenada(int x, int y)

public class Main {
    public static void main(String[] args) {
        Coordenada a = new Coordenada(3, -4);
        Coordenada b = new Coordenada(3, -4);
        System.out.println(a);
        System.out.println("Distancia: " + a.distanciaManhattan());
        System.out.println("Iguales: " + a.equals(b));
    }
}
```
   - **expectedOutput**:
```text
Coordenada[x=3, y=-4]
Distancia: 7
Iguales: true
```
   - **Validación**: `mustContain: ["record Coordenada(int x, int y)", "Math.abs("]`.
   - **hint**: Dentro de `record`, puedes usar directamente `x` e `y` o `Math.abs(x) + Math.abs(y)`.

3. **`java-u6-l3-ex3` — Reparar constructor compacto en `record` y accesor** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir el acceso erróneo estilo getter (`getEdad()`) en un `record` y validar datos en su constructor compacto.
   - **Enunciado**: El `record Perfil(String nombre, int edad)` intenta usar `p.getNombre()` (los records usan `p.nombre()`) y falta validar en su constructor compacto que `edad >= 0` (si `edad < 0` o `nombre == null || nombre.isBlank()`, lanza `IllegalArgumentException`). Corrige el código para crear `("Sofia", 22)`, imprimir `Sofia (22)` y capturar un intento con `edad = -1` imprimiendo `"Perfil invalido"`.
   - **initialCode**:
```java
record Perfil(String nombre, int edad) {
    // Agrega constructor compacto validando nombre y edad >= 0
}

public class Main {
    public static void main(String[] args) {
        Perfil p = new Perfil("Sofia", 22);
        System.out.println(p.getNombre() + " (" + p.getEdad() + ")"); // Error: accesores incorrectos
        try {
            new Perfil("Error", -1);
        } catch (IllegalArgumentException e) {
            System.out.println("Perfil invalido");
        }
    }
}
```
   - **expectedOutput**:
```text
Sofia (22)
Perfil invalido
```
   - **Validación**: `mustContain: ["Perfil {", "p.nombre()", "p.edad()", "throw new IllegalArgumentException"]`.
   - **hint**: En un constructor compacto (`Perfil { ... }`), no se escriben paréntesis ni asignaciones `this.edad = edad;`.

4. **`java-u6-l3-ex4` — Combinar `enum` + `record` + `switch` moderno** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar enumeración enriquecida, registro inmutable y expresión `switch` sobre `enum`.
   - **Enunciado**: Crea `enum TipoEnvio { NORMAL(5.0), EXPRESS(15.0); ... }` con `double costoBase()`. Crea `record PaqueteEnvio(String destino, double pesoKg, TipoEnvio tipo)` con un método `double costoTotal()` que use `switch (tipo)`: `NORMAL` suma `tipo.costoBase() + pesoKg * 1.0`, `EXPRESS` suma `tipo.costoBase() + pesoKg * 2.5`. En `main`, con `new PaqueteEnvio("Cusco", 4.0, TipoEnvio.EXPRESS)`, imprime `PaqueteEnvio[destino=Cusco, pesoKg=4.0, tipo=EXPRESS] -> Total: 25.0`.
   - **initialCode**:
```java
enum TipoEnvio {
    // NORMAL(5.0), EXPRESS(15.0)
}

record PaqueteEnvio(String destino, double pesoKg, TipoEnvio tipo) {
    // Implementa costoTotal() con switch sobre tipo
}

public class Main {
    public static void main(String[] args) {
        PaqueteEnvio p = new PaqueteEnvio("Cusco", 4.0, TipoEnvio.EXPRESS);
        System.out.println(p + " -> Total: " + p.costoTotal());
    }
}
```
   - **expectedOutput**: `PaqueteEnvio[destino=Cusco, pesoKg=4.0, tipo=EXPRESS] -> Total: 25.0`
   - **Validación**: `mustContain: ["enum TipoEnvio", "record PaqueteEnvio", "switch (tipo)"]`.
   - **hint**: Al hacer `switch` sobre un `enum` cubriendo todas sus constantes (`NORMAL` y `EXPRESS`), no necesitas `default` obligatorio.

---

#### Lección U6-L04: Lectura y escritura de archivos con `FileWriter`, `FileReader`, `BufferedReader` y `Scanner`

- **Código**: `U6-L04`
- **Título**: Lectura y escritura de archivos con `FileWriter`, `FileReader`, `BufferedReader` y `Scanner`
- **previousTitles**: `[]`
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: `U6-L03`

**Objetivo pedagógico y Contexto práctico**:
Crear, sobrescribir, anexar y leer archivos de texto relativos dentro del `workspace` temporal de ejecución usando `FileWriter`, `FileReader`, `BufferedReader` y `Scanner(new File(...))`, protegiendo cada flujo con `try-with-resources` y manejando `FileNotFoundException` e `IOException`. En generación de bitácoras, exportación de reportes CSV y lectura de archivos de configuración o lotes numéricos, los flujos E/S bien cerrados evitan pérdida de datos por búferes sin vaciar.

**Teoría detallada**:
En el entorno de ejecución de CodeNexus (`worker.py`), cada compilación y corrida ocurre dentro de un directorio de trabajo (`workspace`) temporal y aislado. Allí puedes crear y leer **archivos con rutas relativas** (como `"registro.txt"` o `"datos.txt"`), mientras que la lectura interactiva por consola (`Scanner(System.in)`) y las rutas absolutas externas siguen estrictamente prohibidas.

Java ofrece clases complementarias en `java.io` y `java.util` para texto:
1. **Escritura con `FileWriter`**:
   - `new FileWriter("registro.txt")` crea el archivo o **sobrescribe** su contenido si ya existe.
   - `new FileWriter("registro.txt", true)` abre el archivo en modo **anexado (*append*)**, escribiendo al final sin borrar lo anterior.
   - Sus métodos `.write("texto\n")` pueden lanzar la excepción *checked* `IOException`.
2. **Lectura línea a línea con `BufferedReader(new FileReader(...))`**:
   - `FileReader` lee caracteres del archivo y `BufferedReader` añade un búfer eficiente con el método `.readLine()`, que devuelve la siguiente línea sin el salto final, o `null` al alcanzar el fin del archivo (`while ((linea = br.readLine()) != null)`).
3. **Lectura por tokens y tipos con `new Scanner(new File(...))`**:
   - `Scanner` sobre un `File` permite recorrer líneas (`.hasNextLine()` / `.nextLine()`) o extraer enteros y palabras directamente (`.hasNextInt()` / `.nextInt()`, `.hasNext()` / `.next()`). Su constructor lanza `FileNotFoundException` (subclase de `IOException`) si el archivo no existe.

Debido a que todas estas clases implementan `AutoCloseable`, **siempre** deben declararse dentro de `try (...)` (*try-with-resources*) para vaciar el búfer (`flush`) y liberar el descriptor del archivo automáticamente al salir del bloque.

**Comparación / Errores comunes**:
- **`BufferedReader` + `FileReader` vs `Scanner(new File(...))`**: `BufferedReader` es más rápido y sencillo cuando solo necesitas leer líneas completas de texto con `readLine()`; `Scanner(new File(...))` resulta más cómodo cuando necesitas separar palabras y parsear números (`hasNextInt()` / `nextInt()`) directamente.
- **`FileWriter("f.txt")` vs `FileWriter("f.txt", true)`**: omitir el segundo argumento `true` borra el contenido previo del archivo al abrirlo.
- **Error común**: usar `Scanner(System.in)` dentro del sandbox (prohibido: bloquea esperando entrada interactiva) en lugar de escribir primero un archivo en el `workspace` y leerlo con `new Scanner(new File(...))`.
- **Error común**: llamar a `sc.nextInt()` sin verificar antes `sc.hasNextInt()`, o escribir un archivo sin cerrarlo con `try-with-resources`, dejando el búfer sin volcar a disco antes de leerlo.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Escritura en `workspace`**: `try (FileWriter fw = new FileWriter("datos.txt"))` crea `"datos.txt"` en el directorio temporal y vacía el búfer automáticamente al cerrar la llave `}`.
2. **Paso 2 — Modo *append***: `new FileWriter("datos.txt", true)` posiciona el cursor al final del archivo existente para conservar líneas previas.
3. **Paso 3 — Lectura por línea**: `BufferedReader.readLine()` entrega `"Linea 1"`, luego `"Linea 2"`, y devuelve `null` como señal de fin de archivo.
4. **Paso 4 — Parseo seguro con `Scanner`**: `new Scanner(new File("datos.txt"))` consulta `hasNextInt()` antes de `nextInt()`, y captura `FileNotFoundException` si la ruta no existe.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Escribir con `FileWriter` y leer líneas con `BufferedReader(new FileReader(...))`*
```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {
        try (FileWriter fw = new FileWriter("registro.txt")) {
            fw.write("Inicio\n");
            fw.write("Proceso OK\n");
        } catch (IOException e) {
            System.out.println("Error escritura: " + e.getMessage());
        }

        try (BufferedReader br = new BufferedReader(new FileReader("registro.txt"))) {
            String linea;
            while ((linea = br.readLine()) != null) {
                System.out.println("Linea: " + linea);
            }
        } catch (IOException e) {
            System.out.println("Error lectura: " + e.getMessage());
        }
    }
}
```
- `expectedOutput`:
```text
Linea: Inicio
Linea: Proceso OK
```

2. *Parseo de números con `Scanner(new File(...))` y manejo de `FileNotFoundException`*
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileWriter;
import java.io.IOException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        try (FileWriter fw = new FileWriter("datos.txt")) {
            fw.write("10 25 15\n");
        } catch (IOException e) {
            System.out.println("Error escritura");
        }

        try (Scanner sc = new Scanner(new File("datos.txt"))) {
            int suma = 0;
            while (sc.hasNextInt()) {
                suma += sc.nextInt();
            }
            System.out.println("Suma archivo: " + suma);
        } catch (FileNotFoundException e) {
            System.out.println("Archivo no encontrado");
        }
    }
}
```
- `expectedOutput`: `Suma archivo: 50`

**Ejercicios prácticos**:

1. **`java-u6-l4-ex1` — Escribir y leer líneas con `FileWriter` y `BufferedReader`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `try-with-resources` con `FileWriter` y `BufferedReader(new FileReader(...))` capturando `IOException`.
   - **Enunciado**: Escribe `"Linea 1\n"` y `"Linea 2\n"` en `"registro.txt"` mediante `FileWriter` dentro de `try-with-resources`. Luego abre `"registro.txt"` con `BufferedReader(new FileReader("registro.txt"))`, lee cada línea hasta `null` e imprímelas en consola.
   - **initialCode**:
```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {
        // 1. Escribe "Linea 1\n" y "Linea 2\n" en "registro.txt" con FileWriter
        // 2. Lee e imprime todas las líneas con BufferedReader(new FileReader("registro.txt"))
    }
}
```
   - **expectedOutput**:
```text
Linea 1
Linea 2
```
   - **Validación**: `mustContain: ["new FileWriter(\"registro.txt\")", "new BufferedReader(new FileReader(\"registro.txt\"))", "readLine()", "IOException"]`, `mustNotContain: ["System.in"]`.
   - **hint**: Separa la escritura y la lectura en dos bloques `try (...)` consecutivos para que `FileWriter` cierre y vacíe el archivo antes de leerlo.

2. **`java-u6-l4-ex2` — Anexar datos (`append`) y sumar enteros con `Scanner(new File(...))`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Abrir `FileWriter` en modo anexado (`true`) y sumar enteros con `Scanner(new File(...))` + `hasNextInt()`.
   - **Enunciado**: Crea `"datos.txt"` escribiendo `"8 12\n"`. En un segundo `try-with-resources`, abre `new FileWriter("datos.txt", true)` para anexar `"20\n"`. Finalmente, lee `"datos.txt"` con `new Scanner(new File("datos.txt"))`, suma los enteros con `hasNextInt()`/`nextInt()` e imprime `Total: 40`.
   - **initialCode**:
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileWriter;
import java.io.IOException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        // 1. Escribe "8 12\n" en "datos.txt"
        // 2. Anexa "20\n" usando FileWriter("datos.txt", true)
        // 3. Suma todos los enteros con Scanner(new File("datos.txt")) e imprime Total: 40
    }
}
```
   - **expectedOutput**: `Total: 40`
   - **Validación**: `mustContain: ["new FileWriter(\"datos.txt\", true)", "new Scanner(new File(\"datos.txt\"))", "hasNextInt()"]`, `mustNotContain: ["System.in"]`.
   - **hint**: Recuerda capturar `IOException` en los bloques de `FileWriter` y `FileNotFoundException` al abrir `new Scanner(new File("datos.txt"))`.

3. **`java-u6-l4-ex3` — Controlar archivo inexistente y evitar `Scanner(System.in)`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un lector que no captura `FileNotFoundException` ni cierra el `Scanner` de archivo.
   - **Enunciado**: El código intenta abrir `"no_existe.txt"` con `Scanner(new File("no_existe.txt"))` sin `try-with-resources` ni captura de `FileNotFoundException`, por lo que `javac` lo rechaza. Envuelve la apertura en `try (Scanner sc = new Scanner(new File("no_existe.txt")))` y captura `FileNotFoundException` imprimiendo `"Archivo faltante controlado"`.
   - **initialCode**:
```java
import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        // Corrige con try-with-resources y catch (FileNotFoundException e)
        Scanner sc = new Scanner(new File("no_existe.txt"));
        while (sc.hasNextLine()) {
            System.out.println(sc.nextLine());
        }
    }
}
```
   - **expectedOutput**: `Archivo faltante controlado`
   - **Validación**: `mustContain: ["try (Scanner sc = new Scanner(new File(\"no_existe.txt\")))", "catch (FileNotFoundException"]`, `mustNotContain: ["System.in"]`.
   - **hint**: `FileNotFoundException` es una excepción *checked*; `javac` exige declararla con `throws` o capturarla con `catch`.

4. **`java-u6-l4-ex4` — Procesar reporte de ventas desde archivo hacia `TreeMap`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar escritura con `FileWriter`, lectura con `BufferedReader`, parseo de líneas con `.split(" ")` y agregación determinista en `TreeMap`.
   - **Enunciado**: Escribe en `"ventas.txt"` las líneas `"teclado 2\n"`, `"mouse 3\n"` y `"teclado 1\n"`. Luego lee `"ventas.txt"` con `BufferedReader(new FileReader("ventas.txt"))`, divide cada línea por espacio, convierte la cantidad con `Integer.parseInt` y acumula los totales en `Map<String, Integer> acumulado = new TreeMap<>();`. Imprime `Totales: {mouse=3, teclado=3}`.
   - **initialCode**:
```java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        // 1. Escribe las 3 líneas en "ventas.txt"
        // 2. Lee con BufferedReader, parsea producto y cantidad, y suma en TreeMap
    }
}
```
   - **expectedOutput**: `Totales: {mouse=3, teclado=3}`
   - **Validación**: `mustContain: ["FileWriter(\"ventas.txt\")", "BufferedReader", "new TreeMap<>()", ".getOrDefault("]`, `mustNotContain: ["System.in"]`.
   - **hint**: Usa `String[] partes = linea.split(" ");` para obtener `partes[0]` como nombre y `Integer.parseInt(partes[1])` como cantidad.

---

#### Examen de la Unidad 6: Excepciones, Enums y Records

- **ID del examen**: `java-u6-exam`
- **Título**: Examen de la Unidad 6: Excepciones, Enums y Records (`excepciones-enums-records`)
- **Requisitos**: Completar de `U6-L01` a `U6-L04`
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 7 (`java-funcional-streams`)

##### Parte 1 — Teoría

1. **`java-u6-q1`** *(Tema: Checked vs Unchecked)*
   - **Enunciado**: ¿Qué diferencia a una excepción que hereda de `Exception` (sin ser `RuntimeException`) frente a una que hereda de `RuntimeException`?
   - **Opciones**:
     - `A`: La primera es *checked* y el compilador obliga a capturarla o declararla con `throws`; la segunda es *unchecked*.
     - `B`: La primera nunca puede incluir un mensaje con `super(mensaje)`.
     - `C`: La segunda solo puede lanzarse dentro de bloques `finally`.
     - `D`: La primera detiene el compilador `javac` antes de generar el código.
   - **Respuesta correcta**: `A`
   - **Explicación**: Las excepciones *checked* obligan a declararse o manejarse explícitamente en compilación, mientras las *unchecked* (`RuntimeException`) no requieren `throws`.

2. **`java-u6-q2`** *(Tema: Orden de `catch` y `finally`)*
   - **Enunciado**: ¿Qué salida produce el siguiente código?
   - **codeSnippet**:
```java
try {
    int[] v = {1, 2};
    System.out.println(v[5]);
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Fuera");
} finally {
    System.out.println("Fin");
}
```
   - **Opciones**:
     - `A`: Solo `Fuera`.
     - `B`: `Fin` y luego `Fuera`.
     - `C`: `Fuera` y luego `Fin`.
     - `D`: Error de compilación porque falta `catch (Exception)`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Primero se ejecuta el bloque `catch` coincidente (`Fuera`) y después se ejecuta invariablemente `finally` (`Fin`).

3. **`java-u6-q3`** *(Tema: `try-with-resources` y orden LIFO)*
   - **Enunciado**: En `try (Recurso x = new Recurso("X"); Recurso y = new Recurso("Y")) { ... }`, ¿en qué orden se invoca `close()`?
   - **Opciones**:
     - `A`: Primero `x.close()` y luego `y.close()`.
     - `B`: Primero `y.close()` y luego `x.close()`, antes de entrar a cualquier `catch`.
     - `C`: Solo se cierra `y` si no ocurre ninguna excepción.
     - `D`: Después de ejecutar el bloque `catch` externo.
   - **Respuesta correcta**: `B`
   - **Explicación**: `try-with-resources` cierra los recursos en orden inverso al de su declaración (LIFO) y lo hace antes de pasar a `catch` o `finally`.

4. **`java-u6-q4`** *(Tema: `enum` con campos)*
   - **Enunciado**: ¿Cuál es la regla de visibilidad del constructor de un `enum` en Java?
   - **Opciones**:
     - `A`: Debe ser `public` para poder crear constantes desde `main`.
     - `B`: Un `enum` no puede tener constructores ni atributos.
     - `C`: Siempre es `private` (implícita o explícitamente), pues sus instancias fijas se crean solo dentro del `enum`.
     - `D`: Debe llevar `static` delante del nombre del `enum`.
   - **Respuesta correcta**: `C`
   - **Explicación**: No es válido instanciar un `enum` con `new` desde fuera; sus constantes se construyen únicamente dentro de su definición.

5. **`java-u6-q5`** *(Tema: `record` en Java 17+)*
   - **Enunciado**: Dado `record Libro(String titulo, int anio) {}`, ¿cómo se accede al título de una instancia `l` y qué genera `equals`?
   - **Opciones**:
     - `A`: `l.getTitulo()`, y `equals` compara únicamente referencias de memoria.
     - `B`: `l.titulo` directamente como campo público, y `equals` no existe.
     - `C`: `l.titulo()`, y `equals` compara todos sus componentes (`titulo` y `anio`) por valor.
     - `D`: `Libro.titulo(l)`, y solo funciona si implementa `Comparable`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Los `record` generan métodos accesores con el mismo nombre del componente (`l.titulo()`) e implementan `equals`/`hashCode`/`toString` basados en valor.

6. **`java-u6-q6`** *(Tema: `BufferedReader` + `FileReader` vs `Scanner(new File(...))`)*
   - **Enunciado**: Dentro del `workspace` temporal de CodeNexus, ¿qué diferencia práctica existe entre leer un archivo relativo con `BufferedReader(new FileReader("datos.txt"))` frente a `new Scanner(new File("datos.txt"))`?
   - **Opciones**:
     - `A`: `BufferedReader` solo funciona si se abre antes `Scanner(System.in)`.
     - `B`: `Scanner(new File(...))` no implementa `AutoCloseable` y no puede usarse en `try-with-resources`.
     - `C`: `FileReader` sobrescribe automáticamente el archivo al abrirlo.
     - `D`: `BufferedReader` está optimizado para leer líneas completas con `.readLine()` hasta `null`, mientras que `Scanner(new File(...))` facilita dividir tokens y leer tipos directamente con `.hasNextInt()` / `.nextInt()`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Ambos implementan `AutoCloseable` y deben usarse con `try-with-resources`; `BufferedReader` destaca leyendo líneas crudas y `Scanner` parseando tokens tipados desde archivos (manteniendo prohibido `Scanner(System.in)`).

7. **`java-u6-q7`** *(Tema: `FileWriter` append/sobrescritura y jerarquía `FileNotFoundException`/`IOException`)*
   - **Enunciado**: ¿Qué ocurre al ejecutar `new FileWriter("registro.txt")` sin segundo parámetro si `"registro.txt"` ya existía en el `workspace`, y qué relación existe entre `FileNotFoundException` e `IOException`?
   - **Opciones**:
     - `A`: Sobrescribe el archivo existente (para anexar al final se usa `new FileWriter("registro.txt", true)`), y `FileNotFoundException` es subclase de `IOException`, por lo que debe capturarse antes si se separan los bloques `catch`.
     - `B`: Siempre anexa al final sin borrar contenido, y `IOException` hereda de `RuntimeException`.
     - `C`: Lanza `FileNotFoundException` automáticamente si el archivo ya existía.
     - `D`: Mantiene el búfer abierto indefinidamente sin permitir `try-with-resources`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `FileWriter(ruta)` trunca/sobrescribe por defecto y `FileWriter(ruta, true)` anexa al final; como `FileNotFoundException extends IOException`, debe ir antes que `catch (IOException e)`.

##### Parte 2 — Práctica

1. **`java-u6-p1` — Sesión transaccional con `AutoCloseable` y excepción checked personalizada**
   - **Habilidad evaluada**: Combinar una excepción *checked* propia (`OperacionInvalidaException`), `try-with-resources` y `try/catch`.
   - **Enunciado**: Crea `class OperacionInvalidaException extends Exception` y `class CajaFuerte implements AutoCloseable` con `private int saldo = 100;`. En `CajaFuerte`, implementa `void retirar(int monto) throws OperacionInvalidaException`: si `monto <= 0 || monto > saldo`, lanza la excepción con `"Monto invalido: " + monto`; si no, resta `monto` e imprime `"Retiro: " + monto`. Su `close()` debe imprimir `"Caja cerrada (saldo=" + saldo + ")"`. En `main`, usa `try (CajaFuerte cf = new CajaFuerte())` llamando a `cf.retirar(40)` y luego `cf.retirar(90)`, capturando `OperacionInvalidaException` para imprimir `"Rechazo: " + e.getMessage()`.
   - **initialCode**:
```java
// Define OperacionInvalidaException y CajaFuerte implements AutoCloseable

public class Main {
    public static void main(String[] args) {
        try (CajaFuerte cf = new CajaFuerte()) {
            cf.retirar(40);
            cf.retirar(90);
        } catch (OperacionInvalidaException e) {
            System.out.println("Rechazo: " + e.getMessage());
        }
    }
}
```
   - **expectedOutput**:
```text
Retiro: 40
Caja cerrada (saldo=60)
Rechazo: Monto invalido: 90
```
   - **Validación**: `mustContain: ["extends Exception", "implements AutoCloseable", "try (CajaFuerte", "throws OperacionInvalidaException"]`.
   - **hint**: Observa que `Caja cerrada (saldo=60)` aparece **antes** que `Rechazo: ...` porque `try-with-resources` cierra el recurso antes de entrar al `catch`.

2. **`java-u6-p2` — Catálogo inmutable de incidencias con `enum` y `record`**
   - **Habilidad evaluada**: Integrar `enum` con peso numérico, `record` con constructor compacto de validación y manejo de entrada inválida.
   - **Enunciado**: Crea `enum Severidad { BAJA(1), MEDIA(2), CRITICA(5); ... }` con `int getPeso()`. Crea `record Incidencia(String codigo, Severidad severidad)` con constructor compacto que lance `IllegalArgumentException("Codigo vacio")` si `codigo == null || codigo.isBlank()`. Añade en `Incidencia` el método `String ficha()` que devuelva `codigo + " [" + severidad.name() + ", peso=" + severidad.getPeso() + "]"`. En `main`, imprime `ficha()` de `new Incidencia("INC-12", Severidad.CRITICA)`, luego intenta crear `new Incidencia(" ", Severidad.BAJA)` dentro de `try/catch` imprimiendo `"Invalida: " + e.getMessage()`.
   - **initialCode**:
```java
// Define enum Severidad y record Incidencia

public class Main {
    public static void main(String[] args) {
        Incidencia inc = new Incidencia("INC-12", Severidad.CRITICA);
        System.out.println(inc.ficha());
        try {
            new Incidencia(" ", Severidad.BAJA);
        } catch (IllegalArgumentException e) {
            System.out.println("Invalida: " + e.getMessage());
        }
    }
}
```
   - **expectedOutput**:
```text
INC-12 [CRITICA, peso=5]
Invalida: Codigo vacio
```
   - **Validación**: `mustContain: ["enum Severidad", "record Incidencia", "isBlank()", "throw new IllegalArgumentException"]`.
   - **hint**: En el constructor compacto de `Incidencia`, verifica `if (codigo == null || codigo.isBlank()) throw new IllegalArgumentException("Codigo vacio");`.

3. **`java-u6-p3` — Registro de sensores con `record`, `FileWriter`, `BufferedReader` y `Scanner(new File(...))`**
   - **Habilidad evaluada**: Combinar `record`, `FileWriter`, `BufferedReader(new FileReader(...))` y `Scanner(new File(...))` dentro de `try-with-resources` manejando `IOException` sobre un archivo relativo del `workspace`.
   - **Enunciado**: Declara `record Medicion(String sensor, int valor) {}`. En `main`:
     1. Usa `FileWriter` en `"sensores.txt"` para escribir `"S1 18\n"`, `"S2 24\n"` y `"S3 21\n"`.
     2. Cuenta cuántas líneas tiene `"sensores.txt"` usando `BufferedReader(new FileReader("sensores.txt"))`.
     3. Lee los pares sensor/entero con `new Scanner(new File("sensores.txt"))` creando instancias `Medicion` y sumando `m.valor()`.
     Imprime `Lineas: 3 | Suma: 63`.
   - **initialCode**:
```java
import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.util.Scanner;

record Medicion(String sensor, int valor) {}

public class Main {
    public static void main(String[] args) {
        // 1. Escribe "sensores.txt" con FileWriter
        // 2. Cuenta lineas con BufferedReader
        // 3. Suma mediciones con Scanner(new File("sensores.txt")) e imprime Lineas: 3 | Suma: 63
    }
}
```
   - **expectedOutput**: `Lineas: 3 | Suma: 63`
   - **Validación**: `mustContain: ["FileWriter(\"sensores.txt\")", "BufferedReader", "new Scanner(new File(\"sensores.txt\"))", "record Medicion"]`, `mustNotContain: ["System.in"]`.
   - **hint**: En el bucle del `Scanner`, verifica `while (sc.hasNext())`, lee `String sensor = sc.next();` y luego `if (sc.hasNextInt()) { Medicion m = new Medicion(sensor, sc.nextInt()); suma += m.valor(); }`.

---

### Unidad 7: Java funcional y Streams (`java-funcional-streams`)

#### Lección U7-L01: Expresiones lambda e interfaces funcionales

- **Código**: `U7-L01`
- **Título**: Expresiones lambda e interfaces funcionales
- **previousTitles**: `[]`
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: Examen de la Unidad 6

**Objetivo pedagógico y Contexto práctico**:
Escribir comportamientos concisos como datos mediante expresiones lambda (`->`), aprovechar las interfaces funcionales estándar de `java.util.function` (`Predicate`, `Function`, `Consumer`) y simplificar llamadas triviales usando referencias a método (`::`). En filtros configurables, transformaciones de DTOs y *callbacks* de validación, las lambdas sustituyen clases anónimas verbosas con código claro y expresivo.

**Teoría detallada**:
Una **interfaz funcional** es una interfaz que posee exactamente **un método abstracto** (puede marcarse con `@FunctionalInterface` para que `javac` valide esa regla). Antes de Java 8, pasar una regla de filtrado o transformación exigía crear clases auxiliares o clases anónimas largas; con una **expresión lambda**, escribes únicamente los parámetros y el cuerpo: `(x) -> x > 10` (o `x -> x > 10` cuando hay un solo parámetro inferido).

El paquete `java.util.function` incluye las piezas estándar que usarás en todo Java moderno:
1. **`Predicate<T>`**: recibe `T` y devuelve `boolean` mediante `.test(T)`. Permite combinar reglas con `.and(...)`, `.or(...)` y `.negate()`.
2. **`Function<T, R>`**: transforma `T` en `R` mediante `.apply(T)`. Permite encadenar pasos con `.andThen(...)`.
3. **`Consumer<T>`**: recibe `T` y ejecuta una acción `void` mediante `.accept(T)` (como imprimir o acumular).

Cuando una lambda se limita a invocar un único método existente sin lógica extra, puedes reemplazarla por una **referencia a método (`::`)**:
- Estático: `Integer::parseInt` equivale a `s -> Integer.parseInt(s)`.
- De instancia sobre cualquier objeto del tipo: `String::toUpperCase` equivale a `s -> s.toUpperCase()`.
- De instancia sobre un objeto concreto: `System.out::println` equivale a `x -> System.out.println(x)`.

*(Regla importante: las variables locales externas usadas dentro de una lambda deben ser `final` o **efectivamente `final`**, es decir, no reasignarse).*

**Comparación / Errores comunes**:
- **Lambda vs referencia a método (`::`)**: usa `::` cuando la lambda solo reenvía el argumento (`String::trim`); mantén la lambda cuando haya operaciones o argumentos extra (`s -> s.length() > 3`).
- **Error común**: olvidar qué método abstracto corresponde a cada interfaz (`.test()` para `Predicate`, `.apply()` para `Function`, `.accept()` para `Consumer`).
- **Error común**: intentar modificar un contador local `int total = 0;` desde dentro de una lambda (no compila porque las variables capturadas deben ser efectivamente `final`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Firma inferida**: `Predicate<String> noVacio = s -> !s.isEmpty();` infiere que `s` es `String` y retorna `boolean`.
2. **Paso 2 — Composición de predicados**: `esPar.and(mayorQueDiez)` evalúa ambos `Predicate` en orden sobre `.test(14)` → `true`.
3. **Paso 3 — Encadenamiento de `Function`**: `trim.andThen(String::toUpperCase)` ejecuta primero `.trim()` y pasa el resultado a `.toUpperCase()`.
4. **Paso 4 — Referencia `::`**: `System.out::println` sustituye `linea -> System.out.println(linea)` con menor ruido sintáctico.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`Predicate`, `Function` y `Consumer` en acción*
```java
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Predicate<Integer> esPositivo = n -> n > 0;
        Predicate<Integer> esPar = n -> n % 2 == 0;
        Predicate<Integer> valido = esPositivo.and(esPar);

        Function<Integer, String> formatear = n -> "Valido: #" + n;
        Consumer<String> imprimir = System.out::println;

        int[] datos = {-2, 3, 8, 11};
        for (int n : datos) {
            if (valido.test(n)) {
                imprimir.accept(formatear.apply(n));
            }
        }
    }
}
```
- `expectedOutput`:
```text
Valido: #8
```

2. *Interfaz funcional propia con `@FunctionalInterface` y composición `andThen`*
```java
import java.util.function.Function;

@FunctionalInterface
interface OperacionBinaria {
    int aplicar(int a, int b);
}

public class Main {
    public static void main(String[] args) {
        OperacionBinaria suma = (a, b) -> a + b;
        OperacionBinaria mult = (a, b) -> a * b;

        Function<String, String> limpiar = String::trim;
        Function<String, Integer> longitud = String::length;
        Function<String, Integer> largoLimpio = limpiar.andThen(longitud);

        System.out.println("Suma: " + suma.aplicar(6, 4));
        System.out.println("Mult: " + mult.aplicar(6, 4));
        System.out.println("Largo limpio: " + largoLimpio.apply("  Java  "));
    }
}
```
- `expectedOutput`:
```text
Suma: 10
Mult: 24
Largo limpio: 4
```

**Ejercicios prácticos**:

1. **`java-u7-l1-ex1` — Filtrar texto con `Predicate<String>` y `Consumer<String>`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar e invocar `Predicate.test()` y `Consumer.accept()` con referencia a método `System.out::println`.
   - **Enunciado**: Dada `List<String> palabras = List.of("sol", "codigo", "luz", "compilador");`, crea un `Predicate<String> larga = p -> p.length() >= 5;` y un `Consumer<String> mostrar = System.out::println;`. Recorre `palabras` con `for-each` e invoca `mostrar.accept(p)` cuando `larga.test(p)` sea verdadero.
   - **initialCode**:
```java
import java.util.List;
import java.util.function.Consumer;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        List<String> palabras = List.of("sol", "codigo", "luz", "compilador");
        // Define Predicate larga y Consumer mostrar, y recorre palabras
    }
}
```
   - **expectedOutput**:
```text
codigo
compilador
```
   - **Validación**: `mustContain: ["Predicate<String>", "Consumer<String>", "System.out::println", ".test("]`.
   - **hint**: Dentro del `for (String p : palabras)`, evalúa `if (larga.test(p)) mostrar.accept(p);`.

2. **`java-u7-l1-ex2` — Transformar cadenas con `Function` y `.andThen()`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Componer funciones puras con `Function<T, R>`, referencias `::` y `.andThen()`.
   - **Enunciado**: Define `Function<String, String> quitarEspacios = String::trim;`, `Function<String, String> aMayus = String::toUpperCase;` y `Function<String, String> etiquetar = s -> "[" + s + "]";`. Combínalas en una sola función `normalizar` usando `.andThen(...)`. Aplica `normalizar.apply("  alerta  ")` e imprime `[ALERTA]`.
   - **initialCode**:
```java
import java.util.function.Function;

public class Main {
    public static void main(String[] args) {
        // Define quitarEspacios, aMayus, etiquetar y compón normalizar con andThen
    }
}
```
   - **expectedOutput**: `[ALERTA]`
   - **Validación**: `mustContain: ["String::trim", "String::toUpperCase", ".andThen(", ".apply("]`.
   - **hint**: `Function<String, String> normalizar = quitarEspacios.andThen(aMayus).andThen(etiquetar);`.

3. **`java-u7-l1-ex3` — Reparar interfaz funcional y variable no efectivamente `final`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir el error de captura de variable mutable en lambda y una `@FunctionalInterface` con dos métodos abstractos.
   - **Enunciado**: El código siguiente falla al compilar porque `Validador` tiene dos métodos abstractos bajo `@FunctionalInterface` y el método `procesar` intenta mutar la variable local `int factor = 2;` después de usarla en una lambda. Corrige `Validador` dejando solo `boolean validar(int n);` (y convierte `etiqueta` en `default` o elimínala) y evita reasignar `factor` dejando `int factor = 3;` fijo desde el inicio para imprimir `12 -> true`.
   - **initialCode**:
```java
@FunctionalInterface
interface Validador {
    boolean validar(int n);
    String etiqueta(); // Error: rompe @FunctionalInterface
}

public class Main {
    public static void main(String[] args) {
        int factor = 2;
        factor = 3; // Error: ya no es efectivamente final si se usa en lambda
        Validador multiplo = n -> n % factor == 0;
        System.out.println("12 -> " + multiplo.validar(12));
    }
}
```
   - **expectedOutput**: `12 -> true`
   - **Validación**: `mustContain: ["@FunctionalInterface", "n -> n % factor == 0"]`, `mustNotContain: ["factor = 2;"]`.
   - **hint**: Declara `final int factor = 3;` directamente (o sin reasignar) y marca `default String etiqueta() { return "Validador"; }` o quita el segundo método abstracto.

4. **`java-u7-l1-ex4` — Motor configurable de filtrado y transformación** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Pasar `Predicate` y `Function` como parámetros a un método reutilizable en `Main`.
   - **Enunciado**: Escribe `static List<String> transformarFiltrados(List<Integer> nums, Predicate<Integer> filtro, Function<Integer, String> mapper)` que devuelva una `List<String>` con los resultados de aplicar `mapper` solo a los elementos que cumplen `filtro`. En `main`, dada `List.of(2, 5, 8, 11, 14)`, pasa un predicado `n -> n >= 5 && n % 2 == 0` y un mapper `n -> "Par:" + (n * 10)`. Imprime `[Par:80, Par:140]`.
   - **initialCode**:
```java
import java.util.ArrayList;
import java.util.List;
import java.util.function.Function;
import java.util.function.Predicate;

public class Main {
    // Implementa static List<String> transformarFiltrados(...)

    public static void main(String[] args) {
        List<Integer> nums = List.of(2, 5, 8, 11, 14);
        // Invoca transformarFiltrados e imprime el resultado
    }
}
```
   - **expectedOutput**: `[Par:80, Par:140]`
   - **Validación**: `mustContain: ["Predicate<Integer>", "Function<Integer, String>", ".test(", ".apply("]`.
   - **hint**: Crea `List<String> salida = new ArrayList<>();` dentro de `transformarFiltrados` y agrega `mapper.apply(n)` cuando `filtro.test(n)` sea verdadero.

---

#### Lección U7-L02: `Optional<T>`

- **Código**: `U7-L02`
- **Título**: `Optional<T>`
- **previousTitles**: `[]`
- **Duración estimada**: 45 min
- **xpReward**: 45
- **Prerequisito**: `U7-L01`

**Objetivo pedagógico y Contexto práctico**:
Representar explícitamente la posible ausencia de un valor de retorno mediante `java.util.Optional<T>`, evitando `NullPointerException` y cadenas rígidas de `if (x != null)` mediante `.ofNullable()`, `.map()`, `.filter()`, `.orElse()`, `.orElseGet()` y `.orElseThrow()`. En búsquedas por clave, configuración de entorno y servicios de consulta, `Optional` comunica en la firma misma del método que el dato podría no existir.

**Teoría detallada**:
Devolver `null` cuando una búsqueda no encuentra resultados obliga a quien llama al método a recordar comprobar `!= null` en cada uso; si lo olvida, el programa explota con `NullPointerException`. **`Optional<T>`** es un contenedor inmutable que envuelve o bien un valor presente (`Optional.of(valor)`), o bien ausencia explícita (`Optional.empty()`).

Cómo construir un `Optional<T>`:
- `Optional.of(val)`: úsalo solo cuando estás **100 % seguro** de que `val` no es `null` (si es `null`, lanza `NullPointerException` de inmediato).
- `Optional.ofNullable(val)`: acepta tanto valores reales como `null` (convirtiendo `null` en `Optional.empty()`).
- `Optional.empty()`: crea un `Optional` vacío explícitamente.

Cómo transformarlo y extraerlo de forma segura **sin llamar nunca a `.get()` a ciegas**:
- `.filter(predicado)`: conserva el valor solo si cumple la condición; si no, lo vuelve `Optional.empty()`.
- `.map(funcion)`: si hay valor, lo transforma devolviendo un nuevo `Optional<R>`; si está vacío, no ejecuta la función y mantiene vacío.
- `.orElse(valorPorDefecto)`: devuelve el contenido o el valor alternativo si está vacío.
- `.orElseGet(() -> calcularDefecto())`: evalúa el proveedor *solo* si está vacío (perezoso).
- `.orElseThrow(() -> new IllegalStateException(...))`: lanza una excepción controlada si falta el dato.

**Comparación / Errores comunes**:
- **`Optional.of` vs `Optional.ofNullable`**: si el dato viene de un `Map.get(...)` o parámetro externo que puede ser `null`, usa siempre `ofNullable`, nunca `of`.
- **`.orElse(...)` vs `.get()`**: llamar a `.get()` sobre un `Optional` vacío lanza `NoSuchElementException`; usa `.orElse()`, `.orElseGet()`, `.orElseThrow()` o `.ifPresent(...)`.
- **Error común**: usar `Optional` como parámetro de métodos o como atributo de clase/entidad; su propósito idiomático en Java es ser **tipo de retorno** de consultas que pueden no encontrar resultado.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Envoltorio seguro**: `Optional.ofNullable(mapa.get("clave"))` convierte `null` en `Optional.empty()` sin lanzar error.
2. **Paso 2 — Tubería `.filter()`**: si el valor presente no cumple `s -> !s.isBlank()`, pasa a estado `empty` para el resto de la cadena.
3. **Paso 3 — Transformación `.map()`**: cuando hay valor (ej. `"  ana  "`), `.map(String::trim).map(String::toUpperCase)` produce `Optional["ANA"]`.
4. **Paso 4 — Extracción con respaldo**: `.orElse("INVITADO")` extrae `"ANA"` si está presente, o `"INVITADO"` si llegó vacío.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Búsqueda en `Map` devolviendo `Optional` y transformación con `map` / `filter` / `orElse`*
```java
import java.util.Map;
import java.util.Optional;

public class Main {
    static Optional<String> buscarUsuario(Map<Integer, String> tabla, int id) {
        return Optional.ofNullable(tabla.get(id));
    }

    public static void main(String[] args) {
        Map<Integer, String> usuarios = Map.of(1, "  clara ", 2, "   ");

        String u1 = buscarUsuario(usuarios, 1)
            .map(String::trim)
            .filter(s -> !s.isEmpty())
            .map(String::toUpperCase)
            .orElse("ANONIMO");

        String u2 = buscarUsuario(usuarios, 2)
            .map(String::trim)
            .filter(s -> !s.isEmpty())
            .orElse("ANONIMO");

        String u99 = buscarUsuario(usuarios, 99).orElse("NO_ENCONTRADO");

        System.out.println("ID 1: " + u1);
        System.out.println("ID 2: " + u2);
        System.out.println("ID 99: " + u99);
    }
}
```
- `expectedOutput`:
```text
ID 1: CLARA
ID 2: ANONIMO
ID 99: NO_ENCONTRADO
```

2. *`ifPresentOrElse` y `orElseThrow` controlado*
```java
import java.util.Optional;

public class Main {
    static Optional<Integer> parsearPuerto(String texto) {
        try {
            int p = Integer.parseInt(texto);
            return p > 0 && p <= 65535 ? Optional.of(p) : Optional.empty();
        } catch (NumberFormatException e) {
            return Optional.empty();
        }
    }

    public static void main(String[] args) {
        parsearPuerto("8080").ifPresentOrElse(
            p -> System.out.println("Puerto valido: " + p),
            () -> System.out.println("Puerto invalido")
        );

        try {
            parsearPuerto("99999").orElseThrow(() -> new IllegalArgumentException("Fuera de rango"));
        } catch (IllegalArgumentException e) {
            System.out.println("Excepcion: " + e.getMessage());
        }
    }
}
```
- `expectedOutput`:
```text
Puerto valido: 8080
Excepcion: Fuera de rango
```

**Ejercicios prácticos**:

1. **`java-u7-l2-ex1` — Consulta segura con `Optional.ofNullable` y `orElse`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Envolver una lectura potencialmente nula y proveer un valor por defecto sin `if (x == null)`.
   - **Enunciado**: Completa `static String obtenerRol(Map<String, String> roles, String usuario)` devolviendo `Optional.ofNullable(roles.get(usuario)).orElse("invitado")`. Con `Map.of("ana", "admin")`, imprime el rol de `"ana"` y el de `"pedro"` en líneas separadas.
   - **initialCode**:
```java
import java.util.Map;
import java.util.Optional;

public class Main {
    static String obtenerRol(Map<String, String> roles, String usuario) {
        // Usa Optional.ofNullable y orElse("invitado")
        return "";
    }

    public static void main(String[] args) {
        Map<String, String> roles = Map.of("ana", "admin");
        System.out.println("ana -> " + obtenerRol(roles, "ana"));
        System.out.println("pedro -> " + obtenerRol(roles, "pedro"));
    }
}
```
   - **expectedOutput**:
```text
ana -> admin
pedro -> invitado
```
   - **Validación**: `mustContain: ["Optional.ofNullable(", ".orElse(\"invitado\")"]`.
   - **hint**: Todo cabe en una sola línea: `return Optional.ofNullable(roles.get(usuario)).orElse("invitado");`.

2. **`java-u7-l2-ex2` — Cadena `filter` + `map` sobre `Optional`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Filtrar valores inválidos y transformar el presente usando `.filter()` y `.map()`.
   - **Enunciado**: Implementa `static String calcularBono(Optional<Double> salario)` que filtre `s -> s >= 1000.0`, transforme con `.map(s -> s * 0.10)` y formatee a `"Bono: " + b`, devolviendo `"Sin bono"` si está vacío o no pasa el filtro. Prueba con `Optional.of(2500.0)`, `Optional.of(800.0)` y `Optional.empty()`.
   - **initialCode**:
```java
import java.util.Optional;

public class Main {
    static String calcularBono(Optional<Double> salario) {
        // Encadena .filter(...), .map(...), .map(...) y .orElse("Sin bono")
        return "";
    }

    public static void main(String[] args) {
        System.out.println(calcularBono(Optional.of(2500.0)));
        System.out.println(calcularBono(Optional.of(800.0)));
        System.out.println(calcularBono(Optional.empty()));
    }
}
```
   - **expectedOutput**:
```text
Bono: 250.0
Sin bono
Sin bono
```
   - **Validación**: `mustContain: [".filter(", ".map(", ".orElse(\"Sin bono\")"]`.
   - **hint**: `salario.filter(s -> s >= 1000.0).map(s -> "Bono: " + (s * 0.10)).orElse("Sin bono")`.

3. **`java-u7-l2-ex3` — Reparar `Optional.of(null)` y `.get()` inseguro** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reemplazar `Optional.of` peligroso y `.get()` directo por `Optional.ofNullable` y `orElseThrow` / `orElse`.
   - **Enunciado**: El método `primerDominio` falla con `NullPointerException` en `Optional.of(correo)` cuando recibe `null`, y luego con `NoSuchElementException` al llamar `.get()` directamente. Cámbialo a `Optional.ofNullable(correo)` y usa `.filter(c -> c.contains("@")).map(c -> c.substring(c.indexOf('@') + 1)).orElse("desconocido")` para imprimir:
     `ana@mail.com -> mail.com`
     `null -> desconocido`
     `invalido -> desconocido`
   - **initialCode**:
```java
import java.util.Optional;

public class Main {
    static String primerDominio(String correo) {
        Optional<String> opt = Optional.of(correo); // Bug: falla si correo es null
        return opt.filter(c -> c.contains("@"))
                  .map(c -> c.substring(c.indexOf('@') + 1))
                  .get(); // Bug: falla si está vacío
    }

    public static void main(String[] args) {
        System.out.println("ana@mail.com -> " + primerDominio("ana@mail.com"));
        System.out.println("null -> " + primerDominio(null));
        System.out.println("invalido -> " + primerDominio("invalido"));
    }
}
```
   - **expectedOutput**:
```text
ana@mail.com -> mail.com
null -> desconocido
invalido -> desconocido
```
   - **Validación**: `mustContain: ["Optional.ofNullable(", ".orElse(\"desconocido\")"]`, `mustNotContain: [".get()"]`.
   - **hint**: Sustituye `Optional.of` por `Optional.ofNullable` y `.get()` por `.orElse("desconocido")`.

4. **`java-u7-l2-ex4` — Búsqueda en lista de `record` retornando `Optional`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `record`, búsqueda lineal devolviendo `Optional<Producto>`, `.map()` y `.orElseThrow()`.
   - **Enunciado**: Define `record Producto(String codigo, double precio)`. Implementa `static Optional<Producto> buscarPorCodigo(List<Producto> catalogo, String codigo)` recorriendo el catálogo y devolviendo `Optional.of(p)` si coincide `p.codigo().equals(codigo)`, o `Optional.empty()`. En `main`, busca `"P2"` (extrae su precio con `.map(Producto::precio).orElse(0.0)`), y busca `"P9"` usando `.orElseThrow(() -> new IllegalArgumentException("Codigo P9 no existe"))` dentro de `try/catch`. Imprime:
     `Precio P2: 45.0`
     `Error: Codigo P9 no existe`
   - **initialCode**:
```java
import java.util.List;
import java.util.Optional;

record Producto(String codigo, double precio) {}

public class Main {
    // Define buscarPorCodigo devolviendo Optional<Producto>

    public static void main(String[] args) {
        List<Producto> catalogo = List.of(
            new Producto("P1", 15.0),
            new Producto("P2", 45.0)
        );
        // Consulta P2 con map/orElse y P9 con orElseThrow en try/catch
    }
}
```
   - **expectedOutput**:
```text
Precio P2: 45.0
Error: Codigo P9 no existe
```
   - **Validación**: `mustContain: ["Optional<Producto>", "Optional.empty()", "Producto::precio", ".orElseThrow("]`.
   - **hint**: Si el bucle termina sin coincidencia, retorna `Optional.empty()`.

---

#### Lección U7-L03: Pipelines con `Stream`

- **Código**: `U7-L03`
- **Título**: Pipelines con `Stream`
- **previousTitles**: `[]`
- **Duración estimada**: 50 min
- **xpReward**: 50
- **Prerequisito**: `U7-L02`

**Objetivo pedagógico y Contexto práctico**:
Construir tuberías declarativas de procesamiento de datos con `java.util.stream.Stream` combinando operaciones intermedias (`filter`, `map`, `distinct`, `sorted`) y operaciones terminales (`toList()`, `Collectors.toList()`, `reduce`, `Collectors.groupingBy`), garantizando salidas 100 % deterministas. En analítica de ventas, transformación de colecciones y agregación por categorías, los *streams* reemplazan bucles anidados con flujos legibles y componibles.

**Teoría detallada**:
Un **`Stream<T>`** no es una estructura de datos que almacena elementos: es una **tubería de transformación** sobre una fuente (como una `List`) que se ejecuta en tres fases:
1. **Fuente**: `lista.stream()` (o `Arrays.stream(arr)`).
2. **Operaciones intermedias (perezosas)**: no procesan ningún elemento hasta que haya una operación terminal. Las esenciales son:
   - `.filter(predicado)`: conserva elementos que cumplen la condición.
   - `.map(funcion)`: transforma cada elemento en otro valor o tipo.
   - `.distinct()`: elimina duplicados (usando `equals`/`hashCode`).
   - `.sorted()` / `.sorted(comparador)`: ordena los elementos antes de continuar.
3. **Operación terminal (dispara el pipeline)**: consume el stream una sola vez y produce un resultado concreto:
   - `.toList()` (Java 16+, lista **inmutable**) o `.collect(Collectors.toList())` (lista mutable `ArrayList`).
   - `.reduce(identidad, acumulador)`: combina todos los elementos en un único valor (ej. `.reduce(0, Integer::sum)`).
   - `.count()`: devuelve `long` con los elementos restantes.
   - `.collect(Collectors.groupingBy(clasificador, TreeMap::new, Collectors.counting()))` (o `Collectors.summingInt(...)` / `Collectors.toList()`): agrupa en un **`TreeMap` ordenado**, garantizando orden determinista al imprimir!

**Regla clave**: un `Stream` solo puede consumirse **una vez**; intentar invocar dos operaciones terminales sobre la misma variable `Stream` lanza `IllegalStateException`.

**Comparación / Errores comunes**:
- **`stream.toList()` vs `Collectors.toList()`**: `stream.toList()` devuelve una lista no modificable (ideal para solo lectura); `collect(Collectors.toList())` permite mutarla después si hace falta.
- **`groupingBy(k)` vs `groupingBy(k, TreeMap::new, downstream)`**: el primero devuelve un `HashMap` cuyo orden de impresión puede variar; pasar `TreeMap::new` como fábrica asegura salida ordenada y 100 % determinista.
- **Error común**: olvidar la operación terminal (`lista.stream().filter(...).map(...);`), con lo que no ocurre absolutamente nada porque las operaciones intermedias son perezosas.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Fuente**: `[12, 5, 20, 5, 30]` entra al flujo `lista.stream()`.
2. **Paso 2 — Intermedias perezosas**: `.filter(n -> n >= 10)` deja `12, 20, 30`; `.sorted()` ordena; `.map(n -> n * 2)` proyecta `24, 40, 60`.
3. **Paso 3 — Terminal `reduce`**: `.reduce(0, Integer::sum)` acumula `0 + 24 + 40 + 60 = 124`.
4. **Paso 4 — Agrupación determinista**: `Collectors.groupingBy(..., TreeMap::new, Collectors.counting())` genera claves ordenadas `{A=2, B=1}`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Pipeline `filter` + `map` + `sorted` + `toList` y `reduce`*
```java
import java.util.List;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<String> crudos = List.of(" sql ", "java", "c", "python", "java ");

        List<String> procesados = crudos.stream()
            .map(String::trim)
            .filter(s -> s.length() >= 3)
            .map(String::toUpperCase)
            .distinct()
            .sorted()
            .collect(Collectors.toList());

        int totalLetras = procesados.stream()
            .map(String::length)
            .reduce(0, Integer::sum);

        System.out.println("Lenguajes: " + procesados);
        System.out.println("Total letras: " + totalLetras);
    }
}
```
- `expectedOutput`:
```text
Lenguajes: [JAVA, PYTHON, SQL]
Total letras: 13
```

2. *Agrupación determinista con `Collectors.groupingBy` y `TreeMap::new`*
```java
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

record Venta(String categoria, int monto) {}

public class Main {
    public static void main(String[] args) {
        List<Venta> ventas = List.of(
            new Venta("Libros", 30),
            new Venta("Audio", 50),
            new Venta("Libros", 20)
        );

        Map<String, Integer> totalesPorCat = ventas.stream()
            .collect(Collectors.groupingBy(
                Venta::categoria,
                TreeMap::new,
                Collectors.summingInt(Venta::monto)
            ));

        System.out.println("Totales: " + totalesPorCat);
    }
}
```
- `expectedOutput`:
```text
Totales: {Audio=50, Libros=50}
```

**Ejercicios prácticos**:

1. **`java-u7-l3-ex1` — Filtrar, transformar y ordenar con `Stream`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Encadenar `.stream()`, `.filter()`, `.map()`, `.sorted()` y `.collect(Collectors.toList())`.
   - **Enunciado**: Dada `List<Integer> nums = List.of(9, 2, 14, 5, 8, 1);`, obtén una lista con los números `>= 5`, multiplicados por `2` y ordenados ascendentemente usando `Stream`. Imprime `[10, 16, 18, 28]`.
   - **initialCode**:
```java
import java.util.List;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<Integer> nums = List.of(9, 2, 14, 5, 8, 1);
        // Construye el pipeline Stream e imprime el resultado
    }
}
```
   - **expectedOutput**: `[10, 16, 18, 28]`
   - **Validación**: `mustContain: [".stream()", ".filter(", ".map(", ".sorted()", "Collectors.toList()"]`.
   - **hint**: `.filter(n -> n >= 5).map(n -> n * 2).sorted().collect(Collectors.toList())`.

2. **`java-u7-l3-ex2` — Reducción con `reduce` y `mapToInt` / `sum`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Agregar valores mediante `.reduce()` sobre un flujo filtrado de objetos `record`.
   - **Enunciado**: Dado `record Gasto(String concepto, int monto)` y la lista `[("Cafe", 4), ("Libro", 25), ("Taxi", 12), ("Guia", 18)]`, usa un `Stream` para filtrar los gastos con `monto >= 10`, extraer sus montos con `.map(Gasto::monto)` y sumarlos con `.reduce(0, Integer::sum)`. Imprime `Total >= 10: 55`.
   - **initialCode**:
```java
import java.util.List;

record Gasto(String concepto, int monto) {}

public class Main {
    public static void main(String[] args) {
        List<Gasto> gastos = List.of(
            new Gasto("Cafe", 4),
            new Gasto("Libro", 25),
            new Gasto("Taxi", 12),
            new Gasto("Guia", 18)
        );
        // Filtra monto >= 10, mapea a monto y reduce con suma
    }
}
```
   - **expectedOutput**: `Total >= 10: 55`
   - **Validación**: `mustContain: [".filter(", "Gasto::monto", ".reduce(0,"]`.
   - **hint**: `25 + 12 + 18 = 55`.

3. **`java-u7-l3-ex3` — Reparar `Stream` reutilizado y `groupingBy` no determinista** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir el error `IllegalStateException: stream has already been operated upon` y asegurar orden determinista con `TreeMap::new`.
   - **Enunciado**: El código siguiente falla en ejecución porque intenta consumir la misma variable `Stream<String> flujo` dos veces, y además usa `groupingBy(s -> s.substring(0, 1))` sin `TreeMap::new`. Crea dos streams independientes desde `nombres` (uno para contar elementos largos y otro para agrupar por inicial en `TreeMap`) para imprimir:
     `Largos: 3`
     `Grupos: {A=[Ana, Arturo], L=[Luis]}`
   - **initialCode**:
```java
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        List<String> nombres = List.of("Luis", "Ana", "Arturo", "Bo");
        Stream<String> flujo = nombres.stream().filter(n -> n.length() >= 3);
        long largos = flujo.count();
        Map<String, List<String>> grupos = flujo // Error: stream ya consumido + falta TreeMap::new
            .sorted()
            .collect(Collectors.groupingBy(n -> n.substring(0, 1)));
        System.out.println("Largos: " + largos);
        System.out.println("Grupos: " + grupos);
    }
}
```
   - **expectedOutput**:
```text
Largos: 3
Grupos: {A=[Ana, Arturo], L=[Luis]}
```
   - **Validación**: `mustContain: ["nombres.stream()", "TreeMap::new", "Collectors.groupingBy("]`.
   - **hint**: Elimina la variable compartida `flujo` e inicia `nombres.stream().filter(...)` en cada operación terminal, pasando `TreeMap::new, Collectors.toList()` a `groupingBy`.

4. **`java-u7-l3-ex4` — Pipeline analítico completo con `record`, `groupingBy` y formato** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `record`, `Stream`, filtrado, ordenamiento determinista y agrupación `groupingBy` con `Collectors.counting()`.
   - **Enunciado**: Define `record TicketSoporte(String area, boolean resuelto)`. Dada la lista `[("RED", true), ("APP", true), ("RED", false), ("BD", true), ("RED", true), ("APP", false)]`, usa un `Stream` para quedarse solo con los resueltos (`TicketSoporte::resuelto`) y agruparlos contando cuántos hay por `area` en un `TreeMap` (`Collectors.groupingBy(TicketSoporte::area, TreeMap::new, Collectors.counting())`). Luego recorre el mapa resultante imprimiendo `area -> cantidad`:
     `APP -> 1`
     `BD -> 1`
     `RED -> 2`
   - **initialCode**:
```java
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

record TicketSoporte(String area, boolean resuelto) {}

public class Main {
    public static void main(String[] args) {
        List<TicketSoporte> tickets = List.of(
            new TicketSoporte("RED", true),
            new TicketSoporte("APP", true),
            new TicketSoporte("RED", false),
            new TicketSoporte("BD", true),
            new TicketSoporte("RED", true),
            new TicketSoporte("APP", false)
        );
        // Filtra resueltos, agrupa en TreeMap contando y recorre entrySet()
    }
}
```
   - **expectedOutput**:
```text
APP -> 1
BD -> 1
RED -> 2
```
   - **Validación**: `mustContain: ["TicketSoporte::resuelto", "TicketSoporte::area", "TreeMap::new", "Collectors.counting()"]`.
   - **hint**: El resultado de `Collectors.counting()` tiene tipo `Map<String, Long>`.

---

#### Examen de la Unidad 7: Java funcional y Streams

- **ID del examen**: `java-u7-exam`
- **Título**: Examen de la Unidad 7: Java funcional y Streams (`java-funcional-streams`)
- **Recompensa**: `60 XP` (cierre de dominio del curso completo de Java)

##### Parte 1 — Teoría

1. **`java-u7-q1`** *(Tema: Interfaces funcionales estándar)*
   - **Enunciado**: ¿Qué método abstracto corresponde respectivamente a `Predicate<T>`, `Function<T, R>` y `Consumer<T>`?
   - **Opciones**:
     - `A`: `.apply()`, `.test()`, `.accept()`
     - `B`: `.test()`, `.apply()`, `.accept()`
     - `C`: `.accept()`, `.apply()`, `.test()`
     - `D`: `.run()`, `.get()`, `.call()`
   - **Respuesta correcta**: `B`
   - **Explicación**: `Predicate.test(t)` devuelve `boolean`, `Function.apply(t)` transforma `T -> R` y `Consumer.accept(t)` ejecuta una acción `void`.

2. **`java-u7-q2`** *(Tema: Referencias a método y variables efectivas)*
   - **Enunciado**: ¿Qué condición debe cumplir una variable local declarada fuera de una expresión lambda para poder leerse dentro de ella?
   - **Opciones**:
     - `A`: Debe ser `final` o efectivamente `final` (no reasignada).
     - `B`: Debe ser de tipo `String` obligatoriamente.
     - `C`: Debe declararse con `static` dentro del método `main`.
     - `D`: Debe modificarse al menos una vez dentro de la lambda.
   - **Respuesta correcta**: `A`
   - **Explicación**: Java exige que las variables locales capturadas por lambdas no cambien de valor tras asignarse.

3. **`java-u7-q3`** *(Tema: `Optional.of` vs `Optional.ofNullable`)*
   - **Enunciado**: ¿Cuál es la diferencia crítica entre `Optional.of(valor)` y `Optional.ofNullable(valor)` cuando `valor` es `null`?
   - **Opciones**:
     - `A`: Ambos devuelven `Optional.empty()` de forma idéntica.
     - `B`: `Optional.ofNullable(null)` lanza `IllegalArgumentException`.
     - `C`: `Optional.of(null)` lanza `NullPointerException` de inmediato, mientras que `Optional.ofNullable(null)` devuelve `Optional.empty()`.
     - `D`: `Optional.of(null)` convierte `null` en una cadena vacía `""`.
   - **Respuesta correcta**: `C`
   - **Explicación**: `Optional.of` rechaza explícitamente `null`; cuando el origen puede ser nulo, usa `Optional.ofNullable`.

4. **`java-u7-q4`** *(Tema: Evaluación perezosa en `Stream`)*
   - **Enunciado**: ¿Qué ocurre si ejecutas `lista.stream().filter(x -> x > 0).map(x -> x * 2);` sin encadenar ninguna operación terminal como `.toList()` o `.count()`?
   - **Opciones**:
     - `A`: Se modifica `lista` in situ multiplicando sus elementos positivos por `2`.
     - `B`: Lanza `IllegalStateException` en tiempo de ejecución.
     - `C`: Imprime los resultados automáticamente en `stdout`.
     - `D`: No procesa ningún elemento porque `filter` y `map` son operaciones intermedias perezosas.
   - **Respuesta correcta**: `D`
   - **Explicación**: Las operaciones intermedias únicamente configuran el pipeline; la ejecución ocurre solo al invocar una operación terminal.

5. **`java-u7-q5`** *(Tema: Consumo único de `Stream`)*
   - **Enunciado**: ¿Por qué no debes guardar un `Stream` en una variable para llamar primero `.count()` y luego `.toList()` sobre esa misma variable?
   - **Opciones**:
     - `A`: Porque un `Stream` solo puede consumirse por una única operación terminal; la segunda lanza `IllegalStateException`.
     - `B`: Porque `.count()` vacía la lista original subyacente.
     - `C`: Porque `.toList()` únicamente funciona con arreglos `int[]`.
     - `D`: Porque `javac` prohíbe declarar variables de tipo `Stream`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Cada pipeline consume el flujo una sola vez; para obtener varios resultados, crea un nuevo `.stream()` desde la colección fuente.

6. **`java-u7-q6`** *(Tema: `groupingBy` determinista)*
   - **Enunciado**: ¿Cómo garantizas que el `Map` producido por `Collectors.groupingBy(...)` mantenga sus claves en orden alfabético o natural al imprimirlo?
   - **Opciones**:
     - `A`: Llamando a `.sorted()` después de `.collect(...)`.
     - `B`: Pasando `TreeMap::new` como segundo argumento de `Collectors.groupingBy(clasificador, TreeMap::new, downstream)`.
     - `C`: Usando `Stream.toList()` dentro del `groupingBy`.
     - `D`: Sustituyendo `Collectors.groupingBy` por `Optional.empty()`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Por defecto `groupingBy` usa `HashMap`; especificar `TreeMap::new` como fábrica de mapa produce claves ordenadas deterministamente.

##### Parte 2 — Práctica

1. **`java-u7-p1` — Transformador funcional de consultas con `Optional`, `Predicate` y `Function`**
   - **Habilidad evaluada**: Combinar interfaces funcionales (`Predicate`, `Function`) con `Optional<T>` para validar, transformar y resolver valores por defecto.
   - **Enunciado**: Define `static String procesarDato(String crudo, Predicate<String> valido, Function<String, String> formato)` que tome `Optional.ofNullable(crudo)`, aplique `.map(String::trim)`, filtre con `valido`, transforme con `formato` y devuelva `.orElse("SIN_DATO")`. En `main`, usa `valido = s -> s.length() >= 3` y `formato = s -> "OK:" + s.toUpperCase()` sobre `"  java  "`, `"no"` y `null`, imprimiendo:
     `OK:JAVA`
     `SIN_DATO`
     `SIN_DATO`
   - **initialCode**:
```java
import java.util.Optional;
import java.util.function.Function;
import java.util.function.Predicate;

public class Main {
    // Define static String procesarDato(String crudo, Predicate<String> valido, Function<String, String> formato)

    public static void main(String[] args) {
        Predicate<String> valido = s -> s.length() >= 3;
        Function<String, String> formato = s -> "OK:" + s.toUpperCase();
        System.out.println(procesarDato("  java  ", valido, formato));
        System.out.println(procesarDato("no", valido, formato));
        System.out.println(procesarDato(null, valido, formato));
    }
}
```
   - **expectedOutput**:
```text
OK:JAVA
SIN_DATO
SIN_DATO
```
   - **Validación**: `mustContain: ["Optional.ofNullable(", "String::trim", ".filter(valido)", ".map(formato)", ".orElse(\"SIN_DATO\")"]`.
   - **hint**: Encadena `.map(String::trim).filter(valido).map(formato).orElse("SIN_DATO")`.

2. **`java-u7-p2` — Analítica de pedidos con `enum`, `record` y `Stream` (`reduce` + `groupingBy`)**
   - **Habilidad evaluada**: Integrar modelado moderno (`enum` + `record`) con pipelines `Stream` para filtrar, agrupar deterministamente y totalizar.
   - **Enunciado**: Crea `enum Estado { PAGADO, CANCELADO }` y `record Orden(String cliente, Estado estado, int total)`. Dada la lista:
     `[("Ana", PAGADO, 120), ("Luis", CANCELADO, 80), ("Ana", PAGADO, 30), ("Beto", PAGADO, 50)]`
     1. Calcula el monto total de las órdenes `PAGADO` usando `.stream().filter(...).map(Orden::total).reduce(0, Integer::sum)`.
     2. Agrupa las órdenes `PAGADO` por `cliente` sumando sus montos en un `TreeMap` con `Collectors.groupingBy(Orden::cliente, TreeMap::new, Collectors.summingInt(Orden::total))`.
     Imprime:
     `Total pagado: 200`
     `Por cliente: {Ana=150, Beto=50}`
   - **initialCode**:
```java
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

enum Estado { PAGADO, CANCELADO }
record Orden(String cliente, Estado estado, int total) {}

public class Main {
    public static void main(String[] args) {
        List<Orden> ordenes = List.of(
            new Orden("Ana", Estado.PAGADO, 120),
            new Orden("Luis", Estado.CANCELADO, 80),
            new Orden("Ana", Estado.PAGADO, 30),
            new Orden("Beto", Estado.PAGADO, 50)
        );
        // Calcula totalPagado con reduce y porCliente con groupingBy + TreeMap::new
    }
}
```
   - **expectedOutput**:
```text
Total pagado: 200
Por cliente: {Ana=150, Beto=50}
```
   - **Validación**: `mustContain: [".filter(", ".reduce(0,", "TreeMap::new", "Collectors.summingInt("]`.
   - **hint**: Recuerda abrir un `.stream()` distinto para `totalPagado` y otro para `porCliente`.

3. **`java-u7-p3` — Ranking funcional de etiquetas únicas ordenadas**
   - **Habilidad evaluada**: Combinar `List`, `Stream`, `distinct`, `sorted` con `Comparator`, `map` y `Collectors.toList()` en un caso limpio.
   - **Enunciado**: Dada `List<String> entradas = List.of("  java ", "rust", "JAVA", "sql", "  rust ", "c");`, construye un pipeline `Stream` que:
     1. Limpie espacios con `String::trim` y pase a minúsculas con `String::toLowerCase`.
     2. Filtre palabras con longitud `>= 3` (`"c"` queda fuera).
     3. Elimine duplicados con `.distinct()`.
     4. Ordene primero por longitud descendente y luego alfabéticamente (`Comparator.comparingInt(String::length).reversed().thenComparing(Comparator.naturalOrder())`).
     5. Recoja en lista con `.collect(Collectors.toList())` e imprima `[java, rust, sql]` (`"java"` y `"rust"` miden `4`, y `'j'` precede a `'r'` en el desempate alfabético).
   - **initialCode**:
```java
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<String> entradas = List.of("  java ", "rust", "JAVA", "sql", "  rust ", "c");
        // Limpia, pasa a minúsculas, filtra >= 3, deduplica, ordena y recoge en lista
    }
}
```
   - **expectedOutput**: `[java, rust, sql]`
   - **Validación**: `mustContain: ["String::trim", "String::toLowerCase", ".distinct()", "Comparator.comparingInt(String::length).reversed()"]`.
   - **hint**: `'j'` precede a `'r'`, así que con longitud `4` sale `"java"` antes que `"rust"`, y luego `"sql"` con longitud `3`.

---

## 4. Checklist de compatibilidad sandbox y validación

### Verificación técnica frente al sandbox de Java en CodeNexus

| Requisito técnico | Estado / Regla aplicada en este currículo |
| --- | --- |
| **Compilación en archivo único `Main.java`** | Las 28 lecciones, 56 `RunnableExample`, 112 ejercicios y 18 retos prácticos de examen definen `public class Main { public static void main(String[] args) { ... } }` y colocan clases auxiliares, interfaces, `enum`, `record` y excepciones personalizadas sin `public` dentro del mismo archivo `Main.java`. |
| **Compatibilidad con Java 17+ LTS** | Toda la sintaxis moderna utilizada (`switch` con `->` y `yield`, `String.formatted()`, `record`, `List.of`, `Map.of`, `Stream`, `Optional`, `try-with-resources`, `Objects.requireNonNull`) es estándar desde Java 17+ y compatible con Java 21 del seeder. |
| **Cero dependencias externas** | Exclusivamente biblioteca estándar (`java.lang`, `java.io`, `java.util`, `java.util.function`, `java.util.stream`); cero JARs o librerías de terceros. |
| **Cero `stdin`, cero red y E/S relativa controlada** | Ningún ejemplo, ejercicio o examen utiliza `Scanner(System.in)`, sockets ni HTTP. El `workspace` temporal en `worker.py` permite crear y leer archivos relativos con `File`, `FileWriter`, `FileReader`, `BufferedReader` y `Scanner(new File(...))` (aplicado en `U6-L04` y Examen 6), mientras `Scanner(System.in)` y rutas externas permanecen prohibidos; `AutoCloseable` (`U6-L02` y `java-u6-p1`) opera sobre recursos deterministas en memoria. |
| **Determinismo absoluto de `stdout`** | Nunca se imprimen ni iteran directamente `HashSet` o `HashMap`; en `U5-L03`, `U5-L05`, `U6-L04`, `U7-L03` y exámenes asociados se utilizan `TreeSet`, `TreeMap`, `TreeMap::new` en `Collectors.groupingBy`, `.sorted()` o consultas explícitas por clave. |
| **100 % español sin bloques heredados en inglés** | Todos los objetivos, teoría, comparaciones, pistas, 112 ejercicios y 44 preguntas teóricas están redactados íntegramente en español, reemplazando por completo los textos en inglés de `javaPractice` en `native-language-curriculum.ts`. |
| **Cero palabras prohibidas sobre acreditaciones** | Documento revisado para garantizar cero menciones de términos de acreditación externa; los 7 exámenes validan dominio, otorgan `60 XP` y desbloquean la unidad siguiente. |
| **Reconciliación integral de base de datos** | Los 7 slugs heredados (`java-cyber-core`, `java-data-matrices`, `java-logic-gates`, `java-recursive-constructs`, `java-synthetic-arrays`, `java-object-blueprints`, `java-encrypted-modules`) y los 40 pares `title` / `previousTitle` de `backend/prisma/seeds/java.ts` están reconciliados en la Sección 2 y en `previousTitles` de las lecciones correspondientes. |
