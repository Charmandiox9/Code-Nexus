# Curso de C++ — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Lenguaje** | C++ (`slug: "cpp"`) |
| **Versión objetivo del compilador** | C++17 estricto (`g++ -std=c++17`) |
| **Biblioteca disponible en sandbox** | Exclusivamente biblioteca estándar C++17 (`<iostream>`, `<fstream>`, `<sstream>`, `<vector>`, `<array>`, `<map>`, `<unordered_map>`, `<set>`, `<algorithm>`, `<numeric>`, `<memory>`, `<optional>`, `<variant>`, `<functional>`, `<stdexcept>`, `<iomanip>`, `<utility>`); prohibidos paquetes externos y características exclusivas de C++20/23 |
| **Modelo de ejecución en sandbox** | Archivo único `main.cpp` compilado con `g++ -std=c++17` (límite 30 s compilación, 15 s ejecución) dentro de un `TemporaryDirectory` aislado en `worker.py` que permite crear y leer archivos con rutas relativas en el `workspace` actual, sin `std::cin` interactivo ni red |
| **Estructura curricular** | 7 unidades progresivas · 26 lecciones · 104 ejercicios prácticos · 7 exámenes de unidad (37 preguntas teóricas y 15 retos prácticos) |
| **XP total estimado** | 1 280 XP (860 XP en lecciones de 15 a 50 XP + 420 XP en 7 exámenes de unidad de 60 XP c/u; detalle en Sección 2) |
| **Idioma del contenido** | 100 % español (código fuente, palabras clave, identificadores del lenguaje y salidas reales de consola en sintaxis nativa) |
| **Propósito de los exámenes** | Validar dominio conceptual y práctico de cada unidad, otorgar XP y desbloquear la unidad siguiente |

### Visión pedagógica

Este currículo moderniza la enseñanza de C++ hacia el estándar **C++17 idiomático**, evitando vicios heredados de C (como `char*`, `new`/`delete` manuales sin respaldo RAII o conversiones estilo C) y priorizando seguridad de tipos, gestión determinista de recursos y uso expresivo de la STL dentro del formato interactivo de CodeNexus (`ConceptVisualizer`, `RunnableExample`, `LessonWorkbench` y `UnitExamWorkbench`).

1. **C++17 moderno desde la primera línea**: el estudiante inicia con `std::cout`, inicialización uniforme `{ }`, `std::string`, `const`/`constexpr` y `static_cast` en lugar de atajos heredados que generan errores silenciosos.
2. **Propiedad clara antes que punteros crudos**: primero se dominan referencias (`&`, `const&`), contenedores STL (`std::vector`, `std::array`, `std::map`) y algoritmos; recién en la Unidad 4 se aborda qué papel cumplen los punteros no propietarios frente a RAII, `std::unique_ptr` y `std::shared_ptr`.
3. **Práctica escalonada sin repetición mecánica**: cada una de las 26 lecciones incluye exactamente 4 ejercicios distintos con dificultad gradual (`1/4` calentamiento guiado → `2/4` aplicación directa → `3/4` variación, caso límite o depuración → `4/4` mini-integrador accesible).
4. **Determinismo y verificabilidad en archivo único**: todo ejemplo y ejercicio compila en un único `main.cpp` bajo `-std=c++17`, sin entrada por teclado (`std::cin`), sin imprimir direcciones hexadecimales volátiles y garantizando orden determinista al mostrar colecciones (`std::map`, `std::set` o `std::sort`).

---

## 2. Mapa de progresión, desbloqueo y migración

### Reglas de progresión y desbloqueo

- **Inicio abierto**: `U1-L01` (`Tu primer programa en C++17 y std::cout`) está disponible desde el primer ingreso, incluido el modo invitado sin persistencia de cuenta.
- **Desbloqueo secuencial por lección**: dentro de cada unidad, aprobar los 4 ejercicios prácticos de la lección actual desbloquea inmediatamente la lección siguiente.
- **Examen de unidad**: al completar la última lección de una unidad `N`, se habilita el **Examen de la Unidad `N`** (`/aprender/cpp/examen/<unitSlug>`). Aprobar tanto la parte teórica como los retos prácticos otorga `60 XP` y desbloquea `U<N+1>-L01` (en la Unidad 7 consolida el dominio integral del curso).
- **Preservación de progreso histórico**: todo estudiante que haya completado lecciones heredadas conserva su historial mediante el arreglo `previousTitles` en el seeder de Prisma y el mapeo de conceptos por `slug` / `previousSlugs`, protegiendo UUIDs y evitando regresiones de progreso.

### Tabla A: Reconciliación de unidades / conceptos (`backend/prisma/seeds/cpp.ts`)

| Orden | Slug nuevo | Título nuevo | Slug heredado en `cpp.ts` | Título heredado en `cpp.ts` | Estrategia de migración en Prisma |
| --- | --- | --- | --- | --- | --- |
| 1 | `fundamentos-cpp` | C++17 moderno desde cero | `phase-1-boot-sequence-core-mechanics` (`orderIndex: 1`) | Fundamentos de C++ | Migrar `Concept` por `previousSlugs: ["phase-1-boot-sequence-core-mechanics"]`; conservar UUID de unidad 1 |
| 2 | `flujo-y-funciones-cpp` | Control de flujo, funciones y referencias | `phase-2-conditional-branches-data-flow` (`orderIndex: 2`) y `phase-4-modular-subroutines-functions` (`orderIndex: 4`) | Condiciones y bucles / Funciones | Reutilizar UUID de `phase-2-...` con `previousSlugs: ["phase-2-conditional-branches-data-flow", "phase-4-modular-subroutines-functions"]` |
| 3 | `stl-contenedores-y-algoritmos` | Contenedores y algoritmos STL | `phase-3-data-structures-iteration` (`orderIndex: 3`) y parcial `phase-7-advanced-systems-stl` | Arreglos y colecciones / Plantillas y biblioteca estándar | Migrar `Concept` por `previousSlugs: ["phase-3-data-structures-iteration"]` hacia `orderIndex: 3` |
| 4 | `memoria-y-raii-cpp` | Gestión moderna de memoria y RAII | `phase-5-memory-access-pointers-references` (`orderIndex: 5`) | Punteros y referencias | Migrar `Concept` por `previousSlugs: ["phase-5-memory-access-pointers-references"]` hacia `orderIndex: 4` |
| 5 | `poo-en-cpp` | Programación Orientada a Objetos en C++ | `phase-6-object-oriented-schematics` (`orderIndex: 6`) | Clases y polimorfismo | Migrar `Concept` por `previousSlugs: ["phase-6-object-oriented-schematics"]` hacia `orderIndex: 5` |
| 6 | `plantillas-y-lambdas-cpp` | Programación genérica y funcional | `phase-7-advanced-systems-stl` (`orderIndex: 7`, parcial) | Plantillas y biblioteca estándar | Migrar `Concept` por `previousSlugs: ["phase-7-advanced-systems-stl"]` hacia `orderIndex: 6` |
| 7 | `cpp17-avanzado` | C++17 avanzado y código robusto | *Ninguno (unidad nueva C++17)* | *—* | Crear `Concept` nuevo en `orderIndex: 7` desbloqueado al aprobar el Examen 6 |

### Tabla B: Mapa completo de lecciones (26 lecciones) y reconciliación de `previousTitles` (40 lecciones heredadas)

| Código | Título nuevo | Unidad | XP | Prerequisito | `previousTitles` reconciliados desde `backend/prisma/seeds/cpp.ts` |
| --- | --- | --- | --- | --- | --- |
| `U1-L01` | Tu primer programa en C++17 y `std::cout` | 1 | 15 | Ninguno (abierta) | `"Tu primer programa en C++"`, `"Protocolo de Inicialización"`, `"Usar std::cout"`, `"Directivas y Espacios de Nombres"`, `"Mostrar un mensaje en la consola"`, `"Jefe: Prueba de Conocimiento - Conceptos Básicos"` |
| `U1-L02` | Variables, `auto`, `const` y `constexpr` | 1 | 20 | `U1-L01` | `"Declarar una variable entera"`, `"Variables Primitivas"` |
| `U1-L03` | `std::string` y operaciones con texto | 1 | 20 | `U1-L02` | `"Guardar texto con std::string"`, `"El Estándar String"` |
| `U1-L04` | Operadores, división entera vs punto flotante y `static_cast` | 1 | 25 | `U1-L03` | `"Calcular con operadores"`, `"Operadores Matemáticos"` |
| `U2-L01` | Condicionales `if` con inicializador, `switch` y operador ternario | 2 | 25 | Examen U1 | `"Sentencias If/Else"`, `"Operadores Lógicos"`, `"Seleccionar una opción con switch"`, `"La Sentencia Switch"` |
| `U2-L02` | Bucles clásicos y `range-based for` | 2 | 25 | `U2-L01` | `"Repetir instrucciones con while"`, `"Bucles While y Do-While"`, `"Bucles For"`, `"Filtrar valores pares en un bucle"`, `"Jefe: Descifrado de Algoritmos"`, `"Recorrer un arreglo con for"`, `"Iterando Arreglos"`, `"Recorrer un vector con for basado en rangos"`, `"Bucles For Basados en Rangos"` |
| `U2-L03` | Funciones, sobrecarga, valores por defecto y paso por referencia | 2 | 30 | `U2-L02` | `"Definir y llamar una función"`, `"Declaración y Definición de Funciones"`, `"Recibir un argumento y devolver un valor"`, `"Parámetros y Argumentos"`, `"Devolver distintos tipos de valores"`, `"Tipos de Retorno"`, `"Sobrecargar una función según el tipo"`, `"Sobrecarga de Funciones"`, `"Usar argumentos predeterminados"`, `"Jefe: Lógica de Argumentos por Defecto"`, `"Predecir y ejecutar llamadas con argumentos predeterminados"`, `"Jefe: Arquitectura de Modularidad"`, `"Modificar un argumento mediante una referencia"`, `"Paso por Referencia"` |
| `U3-L01` | `std::vector` y `std::array` | 3 | 25 | Examen U2 | `"Consultar elementos de un arreglo"`, `"Arreglos Estilo C"`, `"Usar arreglos de tamaño fijo con std::array"`, `"std::array"`, `"Agregar elementos a un std::vector"`, `"std::vector"`, `"Crear un arreglo de tamaño dinámico"`, `"Jefe: Prueba de Manipulación de Datos"` |
| `U3-L02` | Diccionarios y conjuntos: `std::map`, `std::unordered_map` y `std::set` | 3 | 30 | `U3-L01` | `"Mapas y Diccionarios"` |
| `U3-L03` | Algoritmos esenciales de `<algorithm>` y `<numeric>` | 3 | 30 | `U3-L02` | *Ninguno (lección nueva de consolidación sobre algoritmos STL)* |
| `U3-L04` | Transformación declarativa en STL (`std::transform`, `std::copy_if` y erase-remove) | 3 | 35 | `U3-L03` | `"Filtrar valores pares en un vector"`, `"Jefe: Examen Final de Algoritmos"` |
| `U4-L01` | Punteros crudos vs referencias en C++ moderno | 4 | 30 | Examen U3 | `"Obtener la dirección de una variable"`, `"Direcciones de Memoria"`, `"Declarar e inicializar un puntero"`, `"Introducción a los Punteros"`, `"Modificar un valor mediante un puntero"`, `"Desreferenciando Punteros"`, `"Avanzar por un arreglo con un puntero"`, `"Jefe: Aritmética de Punteros"` |
| `U4-L02` | El principio RAII y destructores deterministas | 4 | 35 | `U4-L01` | `"Liberar memoria dinámica con delete"`, `"Jefe: Prueba de Fuga de Memoria"` |
| `U4-L03` | Propiedad única con `std::unique_ptr` | 4 | 35 | `U4-L02` | `"Reservar un arreglo con unique_ptr"`, `"Jefe: La Anulación Definitiva"` |
| `U4-L04` | Propiedad compartida con `std::shared_ptr` y `std::weak_ptr` | 4 | 35 | `U4-L03` | *Ninguno (lección nueva sobre conteo de referencias y prevención de ciclos)* |
| `U5-L01` | Clases, encapsulación y listas de inicialización de miembros | 5 | 30 | Examen U4 | `"Crear una clase e instancia"`, `"Clases y Objetos"`, `"Inicializar objetos con un constructor"`, `"Constructores"`, `"Controlar el acceso a atributos"`, `"Encapsulamiento (Privado y Público)"`, `"Agrupar datos con struct"`, `"Structs"` |
| `U5-L02` | Sobrecarga de operadores y métodos `const` | 5 | 35 | `U5-L01` | *Ninguno (lección nueva sobre métodos `const`, `operator==`, `operator+` y `operator<<`)* |
| `U5-L03` | Herencia, `virtual` y `override` | 5 | 35 | `U5-L02` | `"Reutilizar métodos con herencia"`, `"Herencia"`, `"Habilitar polimorfismo con virtual"`, `"Jefe: Prueba de Polimorfismo"` |
| `U5-L04` | Clases abstractas (`= 0`) e interfaces polimórficas con `std::unique_ptr<Base>` | 5 | 40 | `U5-L03` | *Ninguno (lección nueva sobre contratos polimórficos seguros)* |
| `U6-L01` | Plantillas de función (`template <typename T>`) | 6 | 35 | Examen U5 | `"Plantillas (Templates)"` |
| `U6-L02` | Plantillas de clase y múltiples parámetros de tipo | 6 | 40 | `U6-L01` | *Ninguno (lección nueva sobre estructuras genéricas `<T>` y `<K, V>`)* |
| `U6-L03` | Expresiones lambda, capturas y `std::function` | 6 | 40 | `U6-L02` | *Ninguno (lección nueva sobre programación funcional con lambdas en STL)* |
| `U7-L01` | Semántica de movimiento y `std::move` | 7 | 45 | Examen U6 | *Ninguno (lección nueva sobre lvalues, rvalues y transferencia sin copias)* |
| `U7-L02` | `std::optional`, `std::variant`, `std::visit` y Structured Bindings | 7 | 45 | `U7-L01` | *Ninguno (lección nueva sobre tipos algebraicos y descomposición en C++17)* |
| `U7-L03` | Manejo de excepciones, `std::runtime_error` y seguridad básica con RAII | 7 | 50 | `U7-L02` | *Ninguno (lección nueva sobre robustez y manejo determinista de errores)* |
| `U7-L04` | Lectura y escritura de archivos con `<fstream>` y parseo con `<sstream>` | 7 | 50 | `U7-L03` | *Ninguno (lección nueva sobre persistencia RAII con `<fstream>` y parseo con `<sstream>`)* |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: C++17 moderno desde cero (`fundamentos-cpp`)

#### Lección U1-L01: Tu primer programa en C++17 y `std::cout`

- **Código**: `U1-L01`
- **Título**: Tu primer programa en C++17 y `std::cout`
- **previousTitles**: `["Tu primer programa en C++", "Protocolo de Inicialización", "Usar std::cout", "Directivas y Espacios de Nombres", "Mostrar un mensaje en la consola", "Jefe: Prueba de Conocimiento - Conceptos Básicos"]`
- **Duración estimada**: 15 min
- **xpReward**: 15
- **Prerequisito**: Ninguno (lección inicial abierta)

**Objetivo pedagógico y Contexto práctico**:
Escribir, compilar y ejecutar un programa mínimo en C++17 entendiendo el rol de `#include <iostream>`, la función `int main()`, el espacio de nombres `std::` y la diferencia entre `'\n'` y `std::endl`. En herramientas de línea de comandos, motores gráficos o microservicios nativos, la salida estándar es el primer canal de diagnóstico y requiere saltos de línea limpios y predecibles.

**Teoría detallada**:
Todo ejecutable estándar de C++ comienza su ejecución en la función `int main()`. El tipo de retorno `int` permite devolver un código de estado al sistema operativo: `return 0;` indica que el programa finalizó sin errores (aunque el estándar permite omitirlo en `main`, escribirlo explícitamente refuerza la claridad inicial).

Para imprimir texto en la consola incluimos la cabecera `<iostream>` con `#include <iostream>`. Esta directiva le indica al preprocesador que incorpore las declaraciones de flujos de entrada y salida, entre ellas `std::cout` (*character output*). El prefijo `std::` indica que `cout` vive dentro del espacio de nombres estándar (`std`), evitando colisiones si tu proyecto define sus propios nombres. El operador de inserción `<<` envía cada dato hacia el flujo y puede encadenarse varias veces en una sola sentencia terminada en punto y coma `;`.

Para terminar una línea, en C++ moderno preferimos insertar el carácter `'\n'` en lugar de `std::endl`. Mientras `'\n'` solo agrega un salto de línea, `std::endl` además fuerza el vaciado (*flush*) del búfer de salida en cada línea, lo que degrada el rendimiento cuando se imprimen miles de líneas. También podemos documentar nuestro código con comentarios `//` (una línea) o `/* ... */` (bloque), que el compilador ignora por completo.

**Comparación / Errores comunes**:
- **`'\n'` vs `std::endl`**: usa `'\n'` por defecto para saltos de línea rápidos y limpios; reserva `std::endl` únicamente cuando necesites vaciar el búfer de inmediato (por ejemplo, antes de una operación crítica).
- **Evitar `using namespace std;` en proyectos reales**: aunque aparece en ejemplos antiguos, importar todo `std` al ámbito global provoca conflictos de nombres (por ejemplo con funciones llamadas `count`, `distance` o `move`). Escribir `std::cout` es explícito y seguro.
- **Error común**: olvidar `<iostream>` o confundir el sentido de `<<` (hacia `std::cout`) con `>>`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Preprocesador (`#include <iostream>`)**: Antes de compilar, se incorporan las declaraciones de `std::cout`.
2. **Paso 2 — Arranque en `int main()`**: El sistema operativo invoca `main()` y ejecuta sus sentencias de arriba hacia abajo.
3. **Paso 3 — Encadenamiento con `<<`**: `std::cout << "A" << 17 << '\n';` envía cada fragmento al flujo estándar en orden estricto.
4. **Paso 4 — Salida y código `0`**: El búfer entrega el texto con salto de línea y `return 0;` cierra el proceso con éxito.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Programa mínimo con prefijo `std::` y salto `'\n'`*
```cpp
#include <iostream>

int main() {
    // Imprime un saludo usando C++17 moderno
    std::cout << "Hola, C++17!" << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Hola, C++17!
```

2. *Encadenar múltiples valores y líneas sin `std::endl`*
```cpp
#include <iostream>

int main() {
    std::cout << "Unidad " << 1 << " | Lección " << 1 << '\n';
    std::cout << "Estado: " << "listo" << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Unidad 1 | Lección 1
Estado: listo
```

**Ejercicios prácticos**:

1. **`cpp-u1-l1-ex1` — Tu primer saludo con `std::cout`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir una sentencia de salida válida con `std::cout`, `<<` y `'\n'` dentro de `main()`.
   - **Enunciado**: Completa el programa para que muestre exactamente `Hola, mundo` seguido de un salto de línea.
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    // Muestra Hola, mundo usando std::cout y '\n'
    return 0;
}
```
   - **expectedOutput**:
```text
Hola, mundo
```
   - **Validación**: `mustContain: ["std::cout", "Hola, mundo", "'\\n'"]`, `mustNotContain: ["using namespace std"]`.
   - **hint**: Escribe `std::cout << "Hola, mundo" << '\n';` antes de `return 0;`.

2. **`cpp-u1-l1-ex2` — Reporte en dos líneas encadenadas** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Encadenar cadenas y literales numéricos con `<<` respetando el formato exacto.
   - **Enunciado**: Imprime exactamente dos líneas usando `std::cout` y `'\n'`:
     `Curso: C++17`
     `Nivel inicial: 1`
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    // Imprime las dos líneas solicitadas encadenando <<
    return 0;
}
```
   - **expectedOutput**:
```text
Curso: C++17
Nivel inicial: 1
```
   - **Validación**: `mustContain: ["std::cout", "Curso: ", "Nivel inicial: "]`, nota `hiddenValidation`: verificar que el literal numérico `1` se inserte con `<< 1 << '\n'` o produzca las dos líneas exactas.
   - **hint**: Usa `std::cout << "Curso: C++" << 17 << '\n';` y luego `std::cout << "Nivel inicial: " << 1 << '\n';`.

3. **`cpp-u1-l1-ex3` — Reparar espacio de nombres y salto de línea** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Diagnosticar errores típicos al omitir `#include <iostream>`, el prefijo `std::` o el operador `<<`.
   - **Enunciado**: El siguiente código tiene tres fallos: falta incluir `<iostream>`, `cout` no lleva `std::` y falta un operador `<<` antes de `'\n'`. Corrígelo para que muestre `Compilación: OK`.
   - **initialCode**:
```cpp
int main() {
    cout << "Compilación: " << "OK" '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Compilación: OK
```
   - **Validación**: `mustContain: ["#include <iostream>", "std::cout", "<< '\\n'"]`, `mustNotContain: ["using namespace std"]`.
   - **hint**: Agrega `#include <iostream>` arriba, cambia `cout` a `std::cout` y pon `<<` entre `"OK"` y `'\n'`.

4. **`cpp-u1-l1-ex4` — Cabecera de diagnóstico multi-línea** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar comentarios, múltiples inserciones `<<` y formato estructurado sin `std::endl`.
   - **Enunciado**: Añade un comentario `//` describiendo la salida e imprime exactamente estas tres líneas usando una o varias sentencias `std::cout` con `'\n'` (sin usar `std::endl`):
     `[CodeNexus] Motor C++`
     `Estándar: 17`
     `Unidades: 7 | Estado: activo`
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    // Añade tu comentario y muestra las 3 líneas solicitadas
    return 0;
}
```
   - **expectedOutput**:
```text
[CodeNexus] Motor C++
Estándar: 17
Unidades: 7 | Estado: activo
```
   - **Validación**: `mustContain: ["//", "std::cout", "'\\n'"]`, `mustNotContain: ["endl", "using namespace std"]`.
   - **hint**: Puedes encadenar cada línea por separado con `std::cout << ... << '\n';` pasando `17` y `7` como números.

---

#### Lección U1-L02: Variables, `auto`, `const` y `constexpr`

- **Código**: `U1-L02`
- **Título**: Variables, `auto`, `const` y `constexpr`
- **previousTitles**: `["Declarar una variable entera", "Variables Primitivas"]`
- **Duración estimada**: 20 min
- **xpReward**: 20
- **Prerequisito**: `U1-L01`

**Objetivo pedagógico y Contexto práctico**:
Declarar variables seguras en C++17 utilizando inicialización uniforme `{ }`, deducción de tipos con `auto`, inmutabilidad en ejecución (`const`) y evaluación garantizada en tiempo de compilación (`constexpr`). En código de sistemas y simulaciones, evitar variables sin inicializar y conversiones implícitas con pérdida de precisión previene fallos difíciles de rastrear.

**Teoría detallada**:
En C++, toda variable tiene un tipo estático conocido al compilar (`int` para enteros, `double` para decimales de doble precisión, `bool` para booleanos `true`/`false`, `char` para un único carácter entre comillas simples `'A'`). Una variable local sin inicializar (como `int x;`) contiene basura indeterminada de memoria y leerla produce comportamiento indefinido.

Por eso C++ moderno promueve la **inicialización uniforme con llaves `{ }`**: `int vidas{3};`. Además de inicializar siempre el dato, las llaves prohíben el *narrowing* (estrechamiento con pérdida de datos): `int n{3.9};` produce un error de compilación, mientras que `int n = 3.9;` truncaría silenciosamente a `3`.

Cuando el tipo es obvio a partir del valor inicial, podemos usar `auto`: `auto tasa{0.21};` deduce `double` (nota: en C++17, `auto x{5};` deduce `int`, aunque en copia directa `auto x = 5;` es igual de claro). Para proteger valores que no deben cambiar tras inicializarse usamos `const` (por ejemplo, un valor calculado al arrancar). Cuando el valor es conocido en tiempo de compilación y queremos que el compilador lo evalúe antes de ejecutar, usamos `constexpr` (por ejemplo `constexpr int max_intentos{3};`).

**Comparación / Errores comunes**:
- **`const` vs `constexpr`**: todo `constexpr` es implícitamente `const`, pero `constexpr` exige que la expresión pueda calcularse en compilación; `const` puede inicializarse con un dato que recién se conoce al ejecutar.
- **`=` vs `{ }`**: `int x = 4.7;` compila truncando a `4`; `int x{4.7};` detiene el error al compilar.
- **Error común**: usar `auto` sin inicializador (`auto x;`) falla porque el compilador no tiene de dónde deducir el tipo.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Inicialización uniforme (`{ }`)**: `int puerto{8080};` reserva el entero y verifica que el literal quepa sin pérdida.
2. **Paso 2 — Deducción (`auto`)**: `auto factor = 2.5;` observa el literal `double` y fija el tipo estático `double` en compilación.
3. **Paso 3 — Inmutabilidad (`const`)**: `const int limite{10};` bloquea cualquier intento posterior de reasignar `limite = 20;`.
4. **Paso 4 — Constante de compilación (`constexpr`)**: `constexpr int doble{5 * 2};` se resuelve a `10` antes de generar el binario.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Inicialización uniforme, `auto` y `constexpr`*
```cpp
#include <iostream>

int main() {
    constexpr int max_niveles{7};
    auto version = 17;
    double peso{1.5};
    bool activo{true};

    std::cout << "C++" << version << " | Niveles: " << max_niveles << '\n';
    std::cout << "Peso: " << peso << " | Activo: " << activo << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
C++17 | Niveles: 7
Peso: 1.5 | Activo: 1
```

2. *`const` derivado en ejecución vs `constexpr` de compilación*
```cpp
#include <iostream>

int main() {
    constexpr int base{100};
    int extra{25};
    const int total{base + extra};
    char categoria{'A'};

    std::cout << "Total: " << total << " | Cat: " << categoria << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Total: 125 | Cat: A
```

**Ejercicios prácticos**:

1. **`cpp-u1-l2-ex1` — Declarar con inicialización uniforme** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar e inicializar variables `int` y `char` con sintaxis `{ }`.
   - **Enunciado**: Declara `int cantidad{4};` y `char codigo{'K'};` usando inicialización uniforme `{ }` y muestra `4-K` en consola.
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    // Declara cantidad y codigo con { } y muestra 4-K
    return 0;
}
```
   - **expectedOutput**:
```text
4-K
```
   - **Validación**: `mustContain: ["cantidad{4}", "codigo{'K'}", "std::cout"]`.
   - **hint**: Después de declarar ambas variables, escribe `std::cout << cantidad << '-' << codigo << '\n';`.

2. **`cpp-u1-l2-ex2` — Deducción con `auto` y constante `constexpr`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar `constexpr` con `auto` respetando tipos deducidos (`int` y `double`).
   - **Enunciado**: Define `constexpr int dias{5};` y usa `auto` para declarar `horas_por_dia` con valor `2.5`. Calcula `auto total = dias * horas_por_dia;` e imprime `Total horas: 12.5`.
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    // Define dias (constexpr int), horas_por_dia (auto) y total (auto)
    return 0;
}
```
   - **expectedOutput**:
```text
Total horas: 12.5
```
   - **Validación**: `mustContain: ["constexpr int dias", "auto horas_por_dia", "auto total"]`.
   - **hint**: `auto horas_por_dia = 2.5;` deduce `double`; al multiplicar por `dias` obtienes `12.5`.

3. **`cpp-u1-l2-ex3` — Corregir narrowing y reasignación de `const`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar errores de compilación por inicialización estrecha con `{ }` y mutación indebida de `const`.
   - **Enunciado**: El siguiente código falla al compilar porque intenta inicializar un `int` con `7.8` usando `{ }` y modificar una constante `const`. Corrige el tipo de `precio` a `double` y haz que `descuento` sea modificable (quitando `const` o creando una variable nueva) para imprimir `Final: 5.8`.
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    int precio{7.8};
    const double descuento{1.0};
    descuento = 2.0;
    std::cout << "Final: " << (precio - descuento) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Final: 5.8
```
   - **Validación**: `mustContain: ["double precio{7.8}", "Final: "]`.
   - **hint**: Cambia `int precio{7.8};` por `double precio{7.8};` y declara `double descuento{1.0};` sin `const` para poder actualizarlo a `2.0`.

4. **`cpp-u1-l2-ex4` — Ficha inmutable de configuración** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Elegir adecuadamente entre `constexpr`, `const`, `auto` y `bool` en un programa completo.
   - **Enunciado**: Declara `constexpr int max_hilos{4};`, `auto tasa_exito = 0.95;`, `bool depuracion{false};` y `const int activos{max_hilos - 1};`. Usando `std::boolalpha` (para imprimir `false` en lugar de `0`), muestra exactamente:
     `Activos: 3/4 | Tasa: 0.95 | Debug: false`
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    // Configura las 4 variables e imprime la línea usando std::boolalpha
    return 0;
}
```
   - **expectedOutput**:
```text
Activos: 3/4 | Tasa: 0.95 | Debug: false
```
   - **Validación**: `mustContain: ["constexpr int max_hilos", "const int activos", "boolalpha"]`.
   - **hint**: Inserta `std::boolalpha` antes de `depuracion`: `std::cout << "Activos: " << activos << '/' << max_hilos << " | Tasa: " << tasa_exito << " | Debug: " << std::boolalpha << depuracion << '\n';`.

---

#### Lección U1-L03: `std::string` y operaciones con texto

- **Código**: `U1-L03`
- **Título**: `std::string` y operaciones con texto
- **previousTitles**: `["Guardar texto con std::string", "El Estándar String"]`
- **Duración estimada**: 20 min
- **xpReward**: 20
- **Prerequisito**: `U1-L02`

**Objetivo pedagógico y Contexto práctico**:
Manipular cadenas de texto de forma segura mediante `std::string` (`<string>`), dominando concatenación, consulta de longitud (`.size()`), subcadenas (`.substr()`) y búsquedas (`.find()` con `std::string::npos`). En validadores de rutas, analizadores de logs o generadores de reportes, `std::string` reemplaza por completo a los arreglos crudos `char*` y previene desbordamientos de búfer.

**Teoría detallada**:
En C heredado las cadenas eran arreglos de caracteres terminados en `'\0'` (`char*`), donde calcular la longitud exigía recorrer toda la memoria y concatenar podía invadir memoria vecina si faltaba espacio. En C++ moderno incluimos `<string>` y usamos `std::string`, un tipo propietario que gestiona automáticamente su memoria y conoce su longitud en tiempo constante mediante `.size()` (o `.length()`).

Podemos unir cadenas con `+` o `+=` siempre que al menos uno de los operandos sea un `std::string` (no es válido sumar dos literales `"a" + "b"` directamente). Para comprobar si está vacía usamos `.empty()`. Para extraer un fragmento usamos `.substr(inicio, longitud)`, donde `inicio` es el índice base `0`.

Para buscar una subcadena o carácter usamos `.find(patron)`. Si lo encuentra, devuelve el índice de la primera aparición; si no existe, devuelve la constante especial `std::string::npos`. Verificar siempre `pos != std::string::npos` antes de pasar `pos` a `.substr()` evita accesos fuera de rango (`std::out_of_range`).

**Comparación / Errores comunes**:
- **`std::string` vs `char*` / literales**: `"hola"` es de tipo `const char[5]`, tamaño fijo e inmutable; `std::string s{"hola"};` puede crecer, compararse con `==` por contenido y consultarse con `.size()`.
- **Error común**: usar `.find()` sin comparar contra `std::string::npos` (por ejemplo, asumir que `-1` sirve como entero con signo, cuando `.find()` devuelve `std::size_t` sin signo).
- **Error común**: intentar concatenar dos literales de cadena directamente (`"C++" + "17"` no compila; uno debe ser `std::string`, por ejemplo `std::string{"C++"} + "17"`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Construcción y tamaño**: `std::string ruta{"/api/v1/users"};` guarda el texto y mantiene `ruta.size() == 13`.
2. **Paso 2 — Búsqueda segura**: `auto pos = ruta.find("v1");` localiza el índice `5` (distinto de `std::string::npos`).
3. **Paso 3 — Extracción con `.substr()`**: `ruta.substr(pos, 2)` copia 2 caracteres desde el índice `5` produciendo `"v1"`.
4. **Paso 4 — Concatenación**: `ruta += "/42";` amplía la cadena automáticamente sin gestión manual de memoria.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Concatenación, `.size()` y `.empty()` en `std::string`*
```cpp
#include <iostream>
#include <string>

int main() {
    std::string prefijo{"C++"};
    std::string completo = prefijo + "17";
    completo += " moderno";

    std::cout << completo << '\n';
    std::cout << "Longitud: " << completo.size() << '\n';
    std::cout << "Vacía: " << std::boolalpha << completo.empty() << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
C++17 moderno
Longitud: 13
Vacía: false
```

2. *Búsqueda con `.find()`, `std::string::npos` y `.substr()`*
```cpp
#include <iostream>
#include <string>

int main() {
    std::string registro{"ERR:404:NoEncontrado"};
    auto primer_sep = registro.find(':');
    if (primer_sep != std::string::npos) {
        std::string codigo = registro.substr(primer_sep + 1, 3);
        std::cout << "Código detectado: " << codigo << '\n';
    }
    return 0;
}
```
- `expectedOutput`:
```text
Código detectado: 404
```

**Ejercicios prácticos**:

1. **`cpp-u1-l3-ex1` — Saludo compuesto y longitud** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar `std::string`, concatenar con `+` y consultar `.size()`.
   - **Enunciado**: Crea `std::string nombre{"Ada"};`, construye `std::string saludo = "Hola, " + nombre;` y muestra en dos líneas el saludo y su cantidad de caracteres usando `.size()`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

int main() {
    std::string nombre{"Ada"};
    // Construye saludo y muestra el texto y su .size()
    return 0;
}
```
   - **expectedOutput**:
```text
Hola, Ada
9
```
   - **Validación**: `mustContain: ["std::string", ".size()"]`.
   - **hint**: Escribe `std::string saludo = "Hola, " + nombre;` y luego imprime `saludo` y `saludo.size()` en líneas separadas.

2. **`cpp-u1-l3-ex2` — Extraer usuario de un correo** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Localizar un separador con `.find()` y extraer el prefijo con `.substr()`.
   - **Enunciado**: Dada `std::string correo{"elena@codenexus.dev"};`, busca la posición de `'@'` con `.find('@')` y extrae con `.substr(0, pos)` el nombre de usuario para imprimir `Usuario: elena`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

int main() {
    std::string correo{"elena@codenexus.dev"};
    // Encuentra '@' y extrae el usuario con substr
    return 0;
}
```
   - **expectedOutput**:
```text
Usuario: elena
```
   - **Validación**: `mustContain: [".find(", ".substr("]`.
   - **hint**: Haz `auto pos = correo.find('@');` y luego `std::string usuario = correo.substr(0, pos);`.

3. **`cpp-u1-l3-ex3` — Proteger búsqueda cuando el patrón no existe** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Evitar `std::out_of_range` comprobando `std::string::npos` antes de llamar a `.substr()`.
   - **Enunciado**: El programa siguiente intenta extraer lo que sigue a `'#'`, pero la cadena no contiene `'#'`, lo que lanzaría una excepción al pasar `npos + 1` a `.substr()`. Agrega la verificación con `std::string::npos` para imprimir `Sin etiqueta` cuando no exista `'#'`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

int main() {
    std::string texto{"evento-sin-etiqueta"};
    auto pos = texto.find('#');
    std::cout << texto.substr(pos + 1) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Sin etiqueta
```
   - **Validación**: `mustContain: ["std::string::npos", "if ("]`.
   - **hint**: Comprueba `if (pos != std::string::npos) { ... } else { std::cout << "Sin etiqueta\n"; }`.

4. **`cpp-u1-l3-ex4` — Normalizador de clave=valor** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `.find()`, `.substr()`, `.empty()` y concatenación con `+=` sobre una línea estructurada.
   - **Enunciado**: Dada `std::string linea{"puerto=8080"};`, encuentra `'='`, extrae `clave` (`"puerto"`) y `valor` (`"8080"`), verifica que ninguno esté vacío (`!clave.empty() && !valor.empty()`) e imprime `[clave] => valor` (`[puerto] => 8080`).
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

int main() {
    std::string linea{"puerto=8080"};
    // Separa en clave y valor, valida con .empty() e imprime [puerto] => 8080
    return 0;
}
```
   - **expectedOutput**:
```text
[puerto] => 8080
```
   - **Validación**: `mustContain: [".find('=')", ".substr(", ".empty()"]`.
   - **hint**: `clave = linea.substr(0, pos);` y `valor = linea.substr(pos + 1);` (sin segundo argumento, `.substr` toma hasta el final).

---

#### Lección U1-L04: Operadores, división entera vs punto flotante y `static_cast`

- **Código**: `U1-L04`
- **Título**: Operadores, división entera vs punto flotante y `static_cast`
- **previousTitles**: `["Calcular con operadores", "Operadores Matemáticos"]`
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: `U1-L03`

**Objetivo pedagógico y Contexto práctico**:
Aplicar operadores aritméticos y compuestos (`+`, `-`, `*`, `/`, `%`, `+=`, `++`) entendiendo por qué dividir dos enteros trunca los decimales y cómo realizar conversiones explícitas y seguras con `static_cast<T>(expr)`. En cálculos de promedios, porcentajes de avance o escalado de gráficos, distinguir división entera de división real evita errores silenciosos.

**Teoría detallada**:
Los operadores aritméticos en C++ (`+`, `-`, `*`, `/`, `%`) dependen estrictamente del tipo de sus operandos. Si divides `7 / 2` donde ambos son `int`, C++ realiza **división entera** y descarta la parte decimal, devolviendo `3`. El operador módulo `%` solo se aplica a enteros y obtiene el resto de esa división (`7 % 2` es `1`), fundamental para detectar múltiplos o ciclos periódicos.

Para obtener una división decimal (`3.5`), al menos uno de los operandos debe ser de punto flotante (`double` o `float`). Si tienes variables enteras como `int suma{7};` e `int conteo{2};`, escribir `double promedio = suma / conteo;` **no** evita el truncamiento porque primero se evalúa `suma / conteo` como `int` (`3`) y luego se convierte a `3.0`.

La solución idiomática en C++17 es la conversión explícita **`static_cast<double>(suma) / conteo`**. Frente al cast estilo C `(double)suma`, `static_cast<Tipo>(valor)` es visible al leer el código, localizable en búsquedas y verificado por el compilador para rechazar conversiones sin sentido entre tipos no relacionados. Para formatear decimales al imprimir incluimos `<iomanip>` con `std::fixed` y `std::setprecision(n)`.

**Comparación / Errores comunes**:
- **`static_cast<double>(x)` vs `(double)x`**: el estilo C puede ocultar conversiones peligrosas entre punteros o quitar `const` sin aviso; `static_cast` solo permite conversiones bien definidas en tiempo de compilación.
- **Error común**: escribir `static_cast<double>(a / b)` convierte *después* de haber perdido los decimales en la división entera; el `static_cast` debe envolver a uno de los operandos (`static_cast<double>(a) / b`).
- **Error común**: aplicar `%` a un `double` (`5.0 % 2.0` no compila; `%` solo admite tipos enteros).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — División entera**: `9 / 4` evalúa con dos `int`, descarta `.25` y produce `2`.
2. **Paso 2 — Resto entero (`%`)**: `9 % 4` calcula lo que sobra tras repartir `9` entre `4`: `1`.
3. **Paso 3 — Conversión tardía (trampa)**: `static_cast<double>(9 / 4)` primero divide (`2`) y luego convierte a `2.0`.
4. **Paso 4 — Conversión explícita correcta**: `static_cast<double>(9) / 4` promueve `4` a `4.0` y produce `2.25`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *División entera, módulo y operadores compuestos*
```cpp
#include <iostream>

int main() {
    int tareas{17};
    int por_sprint{5};

    int sprints = tareas / por_sprint;
    int pendientes = tareas % por_sprint;
    pendientes += 1;

    std::cout << "Sprints completos: " << sprints << '\n';
    std::cout << "Pendientes ajustadas: " << pendientes << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Sprints completos: 3
Pendientes ajustadas: 3
```

2. *`static_cast<double>` y formato fijo con `<iomanip>`*
```cpp
#include <iomanip>
#include <iostream>

int main() {
    int aciertos{7};
    int total{8};
    double porcentaje = (static_cast<double>(aciertos) / total) * 100.0;

    std::cout << std::fixed << std::setprecision(1);
    std::cout << "Efectividad: " << porcentaje << "%\n";
    return 0;
}
```
- `expectedOutput`:
```text
Efectividad: 87.5%
```

**Ejercicios prácticos**:

1. **`cpp-u1-l4-ex1` — Cociente y resto de paquetes** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Aplicar `/` entero y `%` para descomponer cantidades.
   - **Enunciado**: Tienes `23` archivos y cada lote admite `6`. Calcula cuántos lotes completos salen (`lotes`) y cuántos archivos sobran (`sobrantes`), e imprime `Lotes: 3 | Sobran: 5`.
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    int archivos{23};
    int capacidad{6};
    // Calcula lotes y sobrantes usando / y %
    return 0;
}
```
   - **expectedOutput**:
```text
Lotes: 3 | Sobran: 5
```
   - **Validación**: `mustContain: ["archivos / capacidad", "archivos % capacidad"]`.
   - **hint**: `int lotes{archivos / capacidad};` e `int sobrantes{archivos % capacidad};`.

2. **`cpp-u1-l4-ex2` — Promedio exacto con `static_cast<double>`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Evitar la pérdida de decimales convirtiendo explícitamente con `static_cast<double>`.
   - **Enunciado**: Dados `int suma{19};` e `int alumnos{4};`, calcula `double promedio` usando `static_cast<double>` e imprime `Promedio: 4.75`.
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    int suma{19};
    int alumnos{4};
    // Calcula promedio sin perder los decimales
    return 0;
}
```
   - **expectedOutput**:
```text
Promedio: 4.75
```
   - **Validación**: `mustContain: ["static_cast<double>"]`, `mustNotContain: ["(double)"]`.
   - **hint**: Escribe `double promedio{static_cast<double>(suma) / alumnos};`.

3. **`cpp-u1-l4-ex3` — Corregir cast tardío y estilo C** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar un `static_cast` aplicado demasiado tarde y reemplazar casts estilo C.
   - **Enunciado**: El programa siguiente imprime `0.00` porque divide dos enteros antes de convertir el resultado y usa un estilo mixto incorrecto. Corrígelo usando `static_cast<double>` sobre el numerador para que imprima `0.75`.
   - **initialCode**:
```cpp
#include <iomanip>
#include <iostream>

int main() {
    int aprobados{3};
    int total{4};
    double ratio = (double)(aprobados / total);
    std::cout << std::fixed << std::setprecision(2) << ratio << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
0.75
```
   - **Validación**: `mustContain: ["static_cast<double>(aprobados)"]`, `mustNotContain: ["(double)"]`.
   - **hint**: Reemplaza `(double)(aprobados / total)` por `static_cast<double>(aprobados) / total`.

4. **`cpp-u1-l4-ex4` — Conversor térmico de Celsius a Fahrenheit** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar aritmética entera/flotante, `static_cast`, precedencia de operadores y `<iomanip>`.
   - **Enunciado**: Dada `int celsius{21};`, calcula `double fahrenheit = (static_cast<double>(celsius) * 9 / 5) + 32;` y muestra con `std::fixed` y `std::setprecision(1)` la línea `21 C = 69.8 F`.
   - **initialCode**:
```cpp
#include <iomanip>
#include <iostream>

int main() {
    int celsius{21};
    // Convierte a Fahrenheit usando static_cast<double> y muestra 21 C = 69.8 F
    return 0;
}
```
   - **expectedOutput**:
```text
21 C = 69.8 F
```
   - **Validación**: `mustContain: ["static_cast<double>", "setprecision(1)"]`.
   - **hint**: Si multiplicas `static_cast<double>(celsius) * 9 / 5 + 32`, toda la fracción se evalúa en punto flotante (`21 * 9 / 5.0 + 32 = 69.8`).

---

#### Examen de la Unidad 1: C++17 moderno desde cero

- **ID del examen**: `cpp-u1-exam`
- **Título**: Examen de la Unidad 1: C++17 moderno desde cero (`fundamentos-cpp`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 2 (`flujo-y-funciones-cpp`)

##### Parte 1 — Teoría

1. **`cpp-u1-q1`** *(Tema: `std::cout` y `'\n'` vs `std::endl`)*
   - **Enunciado**: ¿Por qué en C++17 moderno se recomienda usar `'\n'` en lugar de `std::endl` para saltos de línea habituales con `std::cout`?
   - **Opciones**:
     - `A`: Porque `std::endl` solo funciona con variables numéricas y no con texto.
     - `B`: Porque `'\n'` inserta el salto de línea sin forzar el vaciado inmediato (*flush*) del búfer en cada impresión.
     - `C`: Porque `std::endl` está eliminado en el estándar C++17.
     - `D`: Porque `'\n'` incluye automáticamente `<iostream>` sin declararlo.
   - **Respuesta correcta**: `B`
   - **Explicación**: `std::endl` inserta `'\n'` y además ejecuta `flush()`, lo cual añade sobrecarga innecesaria cuando solo quieres pasar a la línea siguiente.

2. **`cpp-u1-q2`** *(Tema: Inicialización uniforme `{ }`)*
   - **Enunciado**: ¿Qué ventaja directa ofrece declarar `int valor{3.9};` frente a `int valor = 3.9;`?
   - **Opciones**:
     - `A`: La inicialización con `{ }` prohíbe conversiones con pérdida (*narrowing*) y detecta el error al compilar.
     - `B`: La inicialización con `{ }` redondea automáticamente `3.9` al entero `4`.
     - `C`: La inicialización con `{ }` convierte `valor` en `constexpr`.
     - `D`: La inicialización con `{ }` reserva el entero en el heap.
   - **Respuesta correcta**: `A`
   - **Explicación**: Las llaves `{ }` evitan truncamientos silenciosos: pasar un `double` a un `int` detiene la compilación inmediatamente.

3. **`cpp-u1-q3`** *(Tema: `const` vs `constexpr`)*
   - **Enunciado**: ¿Cuál es la afirmación correcta respecto a `constexpr` y `const` en C++17?
   - **codeSnippet**:
```cpp
int lectura = obtenerLectura();
const int limite = lectura * 2;
constexpr int tope = 64;
```
   - **Opciones**:
     - `A`: `constexpr` solo puede usarse dentro de funciones, nunca en variables globales.
     - `B`: `const` permite cambiar el valor una vez dentro de `main`, mientras `constexpr` no.
     - `C`: `constexpr` exige que el valor pueda calcularse en tiempo de compilación; `const` solo promete inmutabilidad tras inicializarse en ejecución o compilación.
     - `D`: `const` hace que `limite` sea de tipo `double` automáticamente.
   - **Respuesta correcta**: `C`
   - **Explicación**: `limite` depende de una llamada en ejecución (`obtenerLectura()`), así que puede ser `const` pero no `constexpr`; `tope` es conocido al compilar y califica como `constexpr`.

4. **`cpp-u1-q4`** *(Tema: Búsqueda en `std::string`)*
   - **Enunciado**: ¿Qué valor devuelve `texto.find("xyz")` cuando `"xyz"` no aparece dentro de `std::string texto`?
   - **Opciones**:
     - `A`: Devuelve `0` y lanza una advertencia.
     - `B`: Lanza una excepción `std::out_of_range`.
     - `C`: Devuelve un puntero nulo `nullptr`.
     - `D`: Devuelve la constante `std::string::npos`.
   - **Respuesta correcta**: `D`
   - **Explicación**: `.find()` retorna `std::string::npos` para indicar ausencia de coincidencia; siempre debe verificarse antes de usar el índice en `.substr()`.

5. **`cpp-u1-q5`** *(Tema: División entera y `static_cast`)*
   - **Enunciado**: ¿Qué imprime `std::cout << static_cast<double>(5 / 2);`?
   - **Opciones**:
     - `A`: `2.5`
     - `B`: `2` (porque `5 / 2` se evalúa primero como división entera igual a `2`, y luego se convierte a `double`).
     - `C`: `3`
     - `D`: Error de compilación porque `static_cast` no acepta expresiones entre paréntesis.
   - **Respuesta correcta**: `B`
   - **Explicación**: Para obtener `2.5`, el `static_cast<double>` debe aplicarse al menos a uno de los operandos *antes* de dividir: `static_cast<double>(5) / 2`.

##### Parte 2 — Práctica

1. **`cpp-u1-p1` — Analizador de etiqueta y porcentaje de avance**
   - **Habilidad evaluada**: Combinar `std::string` (`.find()`, `.substr()`), `constexpr`, `static_cast<double>` y `<iomanip>` en un programa limpio.
   - **Enunciado**: Dada `std::string registro{"MOD:3/4"};`, ubica `':'` y `'/'` para extraer el número de módulo (`"3"`) y total (`"4"`), o usa `constexpr int completados{3};` y `constexpr int total{4};` junto con el nombre de etiqueta extraído antes de `':'` (`"MOD"`). Calcula `double avance = (static_cast<double>(completados) / total) * 100.0;` e imprime con 1 decimal exacto:
     `Etiqueta: MOD`
     `Avance: 75.0%`
   - **initialCode**:
```cpp
#include <iomanip>
#include <iostream>
#include <string>

int main() {
    std::string registro{"MOD:3/4"};
    constexpr int completados{3};
    constexpr int total{4};
    // Extrae la etiqueta antes de ':' y calcula avance con static_cast<double>
    return 0;
}
```
   - **expectedOutput**:
```text
Etiqueta: MOD
Avance: 75.0%
```
   - **Validación**: `mustContain: [".find(':'", ".substr(", "static_cast<double>", "setprecision(1)"]`.
   - **hint**: Encuentra `auto sep = registro.find(':');`, verifica `sep != std::string::npos` y obtén `registro.substr(0, sep)`. Luego formatea `std::fixed << std::setprecision(1)`.

2. **`cpp-u1-p2` — Resumen de reparto y consumo exacto**
   - **Habilidad evaluada**: Integrar división entera, módulo `%`, `auto`, `std::boolalpha` y salida con `'\n'` sin `using namespace std`.
   - **Enunciado**: Tienes `constexpr int capacidad_bloque{8};` y `int unidades{29};`. Calcula cuántos bloques completos se llenan (`bloques`), cuántas unidades quedan sueltas (`resto`), un booleano `auto exacto = (resto == 0);` y la fracción de ocupación exacta del último bloque parcial (`static_cast<double>(resto) / capacidad_bloque`, con 3 decimales). Imprime:
     `Bloques: 3 | Resto: 5 | Exacto: false`
     `Fracción residual: 0.625`
   - **initialCode**:
```cpp
#include <iomanip>
#include <iostream>

int main() {
    constexpr int capacidad_bloque{8};
    int unidades{29};
    // Calcula bloques, resto, exacto y fracción residual
    return 0;
}
```
   - **expectedOutput**:
```text
Bloques: 3 | Resto: 5 | Exacto: false
Fracción residual: 0.625
```
   - **Validación**: `mustContain: ["unidades / capacidad_bloque", "unidades % capacidad_bloque", "static_cast<double>", "boolalpha"]`, `mustNotContain: ["using namespace std", "endl"]`.
   - **hint**: Usa `std::boolalpha` para imprimir `false` en la primera línea y `std::fixed << std::setprecision(3)` en la segunda.

---

### Unidad 2: Control de flujo, funciones y referencias (`flujo-y-funciones-cpp`)

#### Lección U2-L01: Condicionales `if` con inicializador, `switch` y operador ternario

- **Código**: `U2-L01`
- **Título**: Condicionales `if` con inicializador, `switch` y operador ternario
- **previousTitles**: `["Sentencias If/Else", "Operadores Lógicos", "Seleccionar una opción con switch", "La Sentencia Switch"]`
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: Examen U1

**Objetivo pedagógico y Contexto práctico**:
Controlar decisiones lógicas combinando operadores booleanos (`&&`, `||`, `!`), el `if` con inicializador introducido en C++17 (`if (auto x = ...; cond)`), `switch` con `break` y el operador ternario `?:`. Limitar el alcance de variables temporales dentro del propio `if` mantiene los ámbitos limpios y evita reutilizar accidentalmente resultados de búsquedas o validaciones.

**Teoría detallada**:
Las condiciones en C++ evalúan expresiones booleanas mediante comparaciones (`==`, `!=`, `<`, `<=`, `>`, `>=`) y operadores lógicos (`&&` para conjunción, `||` para disyunción y `!` para negación), ambos con evaluación en cortocircuito (*short-circuit*). Un fallo clásico es escribir `=` (asignación) en lugar de `==` (comparación).

En C++17, `if` incorpora una cláusula de inicialización previa: `if (auto pos = texto.find(':'); pos != std::string::npos) { ... }`. La variable `pos` nace únicamente para ese `if` y su correspondiente `else`, desapareciendo al salir del bloque. Así evitas contaminar el ámbito superior con nombres como `pos1`, `pos2` o acceder a `pos` cuando la búsqueda falló.

Para comparar un valor entero o enumerado contra múltiples constantes discretas resulta más legible usar `switch (codigo)` (que en C++17 también admite inicializador: `switch (auto c = obtener(); c)`). Cada `case` debe cerrar con `break;` para evitar el *fallthrough* accidental hacia el siguiente caso, e incluir `default:` para valores no previstos. Para asignaciones simples entre dos valores del mismo tipo según una condición, el operador ternario `cond ? val_si : val_no` ofrece una expresión compacta.

**Comparación / Errores comunes**:
- **`if` tradicional vs `if` con inicializador (C++17)**: en C++17, `if (auto x = fn(); x > 0)` acota la vida de `x` al `if/else`, mientras que declararla fuera la deja expuesta en toda la función.
- **Error común en `switch`**: olvidar `break;` hace que la ejecución continúe por los siguientes `case` aunque no coincidan.
- **Error común en ternario**: devolver tipos incompatibles entre la rama verdadera y falsa (por ejemplo `cond ? 10 : "no"`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Inicializador del `if` (C++17)**: `if (auto pos = s.find('#'); pos != std::string::npos)` declara `pos` solo para la estructura condicional.
2. **Paso 2 — Cortocircuito lógico**: En `a != 0 && (10 / a > 2)`, si `a == 0` la derecha ni se evalúa.
3. **Paso 3 — Salto discreto en `switch`**: `switch (codigo)` salta directo al `case` coincidente y `break;` impide caer al siguiente.
4. **Paso 4 — Ternario**: `auto etiqueta = activo ? "ON" : "OFF";` elige un valor en una sola expresión.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`if` con inicializador C++17 junto a `std::string::find`*
```cpp
#include <iostream>
#include <string>

int main() {
    std::string comando{"port:443"};

    if (auto pos = comando.find(':'); pos != std::string::npos) {
        std::cout << "Valor encontrado: " << comando.substr(pos + 1) << '\n';
    } else {
        std::cout << "Sin separador\n";
    }
    return 0;
}
```
- `expectedOutput`:
```text
Valor encontrado: 443
```

2. *`switch` con `break`/`default` y operador ternario*
```cpp
#include <iostream>

int main() {
    int codigo{201};
    bool critico{false};

    switch (codigo) {
        case 200:
            std::cout << "OK\n";
            break;
        case 201:
            std::cout << "Creado\n";
            break;
        default:
            std::cout << "Otro\n";
    }

    std::string prioridad = critico ? "Alta" : "Normal";
    std::cout << "Prioridad: " << prioridad << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Creado
Prioridad: Normal
```

**Ejercicios prácticos**:

1. **`cpp-u2-l1-ex1` — Decisión compuesta con `&&` y ternario** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Combinar condiciones con `&&` y usar el operador ternario `?:`.
   - **Enunciado**: Dados `bool verificado{true};` e `int nivel{4};`, usa el operador ternario para asignar `"Acceso permitido"` si `verificado && nivel >= 3`, o `"Acceso denegado"` en caso contrario, e imprímelo.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

int main() {
    bool verificado{true};
    int nivel{4};
    // Usa el operador ternario para asignar mensaje e imprimirlo
    return 0;
}
```
   - **expectedOutput**:
```text
Acceso permitido
```
   - **Validación**: `mustContain: ["&&", "?", ":"]`.
   - **hint**: `std::string mensaje = (verificado && nivel >= 3) ? "Acceso permitido" : "Acceso denegado";`.

2. **`cpp-u2-l1-ex2` — `if` con inicializador C++17 para validar extensión** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar la sintaxis `if (auto pos = ...; pos != std::string::npos)` de C++17.
   - **Enunciado**: Dada `std::string archivo{"informe.cpp"};`, usa un `if` con inicializador para buscar `".cpp"` con `.find(".cpp")` dentro de la propia cabecera del `if`. Si existe, imprime `Fuente C++ en índice 7`; si no, imprime `Otro archivo`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

int main() {
    std::string archivo{"informe.cpp"};
    // Usa if (auto pos = ...; ...) para verificar ".cpp"
    return 0;
}
```
   - **expectedOutput**:
```text
Fuente C++ en índice 7
```
   - **Validación**: `mustContain: ["if (auto ", ";", "std::string::npos"]`.
   - **hint**: Escribe `if (auto pos = archivo.find(".cpp"); pos != std::string::npos) { std::cout << "Fuente C++ en índice " << pos << '\n'; }`.

3. **`cpp-u2-l1-ex3` — Reparar *fallthrough* en `switch` y asignación en `if`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar un `break;` faltante en `switch` y un `=` accidental en lugar de `==`.
   - **Enunciado**: El código siguiente imprime dos líneas erróneas por un `=` dentro del `if` y la ausencia de `break;` en el `case 2`. Corrígelo para que imprima únicamente `Modo: Edición`.
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    int modo{2};
    if (modo = 1) {
        std::cout << "Modo: Lectura\n";
    } else {
        switch (modo) {
            case 2:
                std::cout << "Modo: Edición\n";
            default:
                std::cout << "Modo: Desconocido\n";
        }
    }
    return 0;
}
```
   - **expectedOutput**:
```text
Modo: Edición
```
   - **Validación**: `mustContain: ["modo == 1", "break;"]`.
   - **hint**: Cambia `if (modo = 1)` a `if (modo == 1)` y añade `break;` al final del `case 2:`.

4. **`cpp-u2-l1-ex4` — Enrutador de comandos con `switch` e `if` con inicializador** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `if` con inicializador C++17, extracción segura y `switch` en un flujo realista.
   - **Enunciado**: Dada `std::string orden{"GET /estado"};`, usa un `if` con inicializador para localizar el espacio `' '`. Si existe, evalúa el primer carácter de `orden` (`orden[0]`) con un `switch`: `'G'` imprime `Leer `, `'P'` imprime `Escribir `, y `default` imprime `Otro `, seguido de la ruta extraída con `.substr(pos + 1)`. Salida esperada: `Leer /estado`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

int main() {
    std::string orden{"GET /estado"};
    // Combina if con inicializador y switch sobre orden[0]
    return 0;
}
```
   - **expectedOutput**:
```text
Leer /estado
```
   - **Validación**: `mustContain: ["if (auto ", "switch (", "break;", ".substr("]`.
   - **hint**: Dentro del `if`, guarda `std::string ruta = orden.substr(pos + 1);` y luego haz `switch (orden[0]) { case 'G': std::cout << "Leer " << ruta << '\n'; break; ... }`.

---

#### Lección U2-L02: Bucles clásicos y `range-based for`

- **Código**: `U2-L02`
- **Título**: Bucles clásicos y `range-based for`
- **previousTitles**: `["Repetir instrucciones con while", "Bucles While y Do-While", "Bucles For", "Filtrar valores pares en un bucle", "Jefe: Descifrado de Algoritmos", "Recorrer un arreglo con for", "Iterando Arreglos", "Recorrer un vector con for basado en rangos", "Bucles For Basados en Rangos"]`
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: `U2-L01`

**Objetivo pedagógico y Contexto práctico**:
Dominar los bucles `while`, `do-while`, `for` clásico por contador y `range-based for` (`for (const auto& elem : col)`), junto con `break` y `continue`. Iterar colecciones por referencia constante evita copias innecesarias de cadenas u objetos grandes y elimina errores clásicos de índices fuera de límite (*off-by-one*).

**Teoría detallada**:
Cuando desconocemos cuántas vueltas harán falta de antemano, usamos `while (condicion)` (que evalúa antes de entrar) o `do { ... } while (condicion);` (que garantiza al menos una ejecución). Cuando el número de pasos sigue un contador claro, el bucle `for (int i{0}; i < n; ++i)` concentra inicialización, condición y avance en una sola cabecera. Dentro de cualquier bucle, `continue` salta a la siguiente iteración y `break` interrumpe el bucle inmediatamente.

Sin embargo, al recorrer secuencias o colecciones (`std::vector`, `std::array`, `std::string`), el bucle basado en rangos (**`range-based for`**) de C++ moderno es más limpio y seguro porque no expone índices manuales:
- `for (auto elem : coleccion)` **copia** cada elemento (aceptable para `int`, costoso para `std::string`).
- `for (const auto& elem : coleccion)` toma una **referencia constante**, leyendo sin copiar ni permitir modificaciones accidentales.
- `for (auto& elem : coleccion)` toma una **referencia mutable**, permitiendo modificar cada elemento en su lugar.

**Comparación / Errores comunes**:
- **`for (auto x : v)` vs `for (const auto& x : v)`**: para tipos ligeros (`int`, `double`) copiar es trivial; para `std::string`, contenedores o structs, `const auto&` evita copias y asignaciones en el heap.
- **Error común (*off-by-one*)**: usar `<= v.size()` en un `for` por índice intenta leer en `v[v.size()]`, que está fuera de rango.
- **Error común**: usar `for (auto x : v) { x *= 2; }` esperando que cambie el vector original; sin `&`, solo modificas la copia local.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `while` pre-evaluado**: Comprueba la condición antes de ejecutar cada vuelta; si parte falsa, ejecuta 0 veces.
2. **Paso 2 — `for` con `continue` y `break`**: `continue` omite el resto del cuerpo actual; `break` sale del bucle por completo.
3. **Paso 3 — `for (const auto& s : palabras)`**: Referencia cada `std::string` sin duplicar su memoria en cada iteración.
4. **Paso 4 — `for (auto& n : nums)`**: Enlaza directamente el elemento del contenedor para actualizarlo en sitio.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`while`, `for` clásico con `continue` y `break`*
```cpp
#include <iostream>

int main() {
    int cuenta{3};
    while (cuenta > 0) {
        std::cout << cuenta << ' ';
        --cuenta;
    }
    std::cout << "Despegue\n";

    for (int i{1}; i <= 6; ++i) {
        if (i == 3) continue;
        if (i == 6) break;
        std::cout << i << ' ';
    }
    std::cout << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
3 2 1 Despegue
1 2 4 5
```

2. *`range-based for` con `auto&` (modificar) y `const auto&` (leer sin copiar)*
```cpp
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<int> puntos{10, 20, 30};
    for (auto& p : puntos) {
        p += 5;
    }

    for (const auto& p : puntos) {
        std::cout << p << '\n';
    }

    std::vector<std::string> etiquetas{"alpha", "beta"};
    for (const auto& et : etiquetas) {
        std::cout << '[' << et << "] ";
    }
    std::cout << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
15
25
35
[alpha] [beta]
```

**Ejercicios prácticos**:

1. **`cpp-u2-l2-ex1` — Sumar pares con `for` clásico** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Controlar un bucle `for` con condición de filtro `% 2 == 0`.
   - **Enunciado**: Usa un bucle `for` que recorra de `1` a `10` (inclusive) y acumule en `int suma{0};` únicamente los números pares. Muestra `Suma pares: 30`.
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    int suma{0};
    // Recorre del 1 al 10 y suma solo los pares
    std::cout << "Suma pares: " << suma << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Suma pares: 30
```
   - **Validación**: `mustContain: ["for (", "% 2 == 0"]`.
   - **hint**: Dentro de `for (int i{1}; i <= 10; ++i)`, agrega `if (i % 2 == 0) { suma += i; }`.

2. **`cpp-u2-l2-ex2` — Contar caracteres sin copiar cadenas (`const auto&`)** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Iterar un `std::vector<std::string>` mediante `range-based for` por referencia constante.
   - **Enunciado**: Recorre `modulos` usando `for (const auto& mod : modulos)` para sumar la longitud total de todas sus cadenas e imprimir `Total caracteres: 15`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> modulos{"core", "audio", "render"};
    std::size_t total{0};
    // Usa range-based for con const auto& para sumar mod.size()
    std::cout << "Total caracteres: " << total << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Total caracteres: 15
```
   - **Validación**: `mustContain: ["const auto&", ".size()"]`.
   - **hint**: En cada vuelta del bucle haz `total += mod.size();`.

3. **`cpp-u2-l2-ex3` — Reparar copia silenciosa en `range-based for` y límite `while`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar que `for (auto n : nums)` modifica copias y que `while` sin decremento crea bucle infinito.
   - **Enunciado**: El código siguiente quiere duplicar cada elemento de `valores` y luego vaciar un contador desde `2` hasta `1`. Repara la cabecera del `range-based for` para modificar el vector real (usando `auto&`) y evita el bucle infinito disminuyendo `restantes`. Salida esperada:
     `4 8 12`
     `Fin: 0`
   - **initialCode**:
```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> valores{2, 4, 6};
    for (auto v : valores) {
        v *= 2;
    }
    std::cout << valores[0] << ' ' << valores[1] << ' ' << valores[2] << '\n';

    int restantes{2};
    while (restantes > 0) {
        restantes += 0;
    }
    std::cout << "Fin: " << restantes << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
4 8 12
Fin: 0
```
   - **Validación**: `mustContain: ["auto& v", "--restantes"]` (o `restantes -= 1` / `restantes--`).
   - **hint**: Cambia `auto v` a `auto& v` y reemplaza `restantes += 0;` por `--restantes;`.

4. **`cpp-u2-l2-ex4` — Procesador de lote con `continue` y `break`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `range-based for` (`const auto&`), filtrado con `continue` y parada anticipada con `break`.
   - **Enunciado**: Dada `std::vector<int> lecturas{12, -1, 8, -5, 999, 15};`, recórrela con `for (const auto& val : lecturas)`: ignora valores negativos usando `continue`, detén el bucle con `break` si aparece `999` (marcador de fin), y acumula los valores válidos (`12 + 8 = 20`) contando cuántos se sumaron (`2`). Imprime `Suma: 20 | Válidas: 2`.
   - **initialCode**:
```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> lecturas{12, -1, 8, -5, 999, 15};
    int suma{0};
    int validas{0};
    // Usa range-based for, break para 999 y continue para negativos
    std::cout << "Suma: " << suma << " | Válidas: " << validas << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Suma: 20 | Válidas: 2
```
   - **Validación**: `mustContain: ["const auto&", "continue;", "break;"]`.
   - **hint**: Verifica primero `if (val == 999) break;`, luego `if (val < 0) continue;`, y finalmente actualiza `suma` y `validas`.

---

#### Lección U2-L03: Funciones, sobrecarga, valores por defecto y paso por referencia

- **Código**: `U2-L03`
- **Título**: Funciones, sobrecarga, valores por defecto y paso por referencia
- **previousTitles**: `["Definir y llamar una función", "Declaración y Definición de Funciones", "Recibir un argumento y devolver un valor", "Parámetros y Argumentos", "Devolver distintos tipos de valores", "Tipos de Retorno", "Sobrecargar una función según el tipo", "Sobrecarga de Funciones", "Usar argumentos predeterminados", "Jefe: Lógica de Argumentos por Defecto", "Predecir y ejecutar llamadas con argumentos predeterminados", "Jefe: Arquitectura de Modularidad", "Modificar un argumento mediante una referencia", "Paso por Referencia"]`
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: `U2-L02`

**Objetivo pedagógico y Contexto práctico**:
Diseñar funciones reutilizables con firmas limpias, elegir entre paso por valor, referencia mutable (`&`) y referencia constante (`const&`), aprovechar valores por defecto y sobrecargar funciones por tipos de parámetro. En bases de código reales, pasar objetos como `std::string` o `std::vector` por `const&` elimina copias ocultas y expresa con precisión la intención de lectura o escritura.

**Teoría detallada**:
Una función declara su tipo de retorno, nombre y lista de parámetros. Si no devuelve dato alguno usa `void`; si promete un tipo (como `int` o `bool`), todos los caminos válidos deben ejecutar `return`.

Cómo entregas los argumentos define rendimiento y efectos secundarios:
1. **Por valor (`int n`)**: la función recibe una copia independiente. Ideal para tipos pequeños (`int`, `double`, `bool`).
2. **Por referencia constante (`const std::string& texto`)**: la función accede directamente al original sin copiar memoria y el compilador garantiza que no puede modificarlo. Es la opción recomendada por defecto para cadenas, vectores y clases.
3. **Por referencia mutable (`int& contador`)**: la función actúa como alias de la variable del llamador y sus cambios persisten fuera de la función.

Además, C++ permite **valores por defecto** en los parámetros situados más a la derecha (`void conectar(const std::string& host, int puerto = 443)`), y **sobrecarga de funciones**: múltiples funciones pueden compartir nombre siempre que sus listas de parámetros difieran en número o tipos (el tipo de retorno por sí solo no distingue sobrecargas).

**Comparación / Errores comunes**:
- **`T&` vs `const T&`**: usa `const T&` para leer objetos sin copiarlos (además acepta literales o temporales como `"hola"` o `std::string{"abc"}`); usa `T&` solo cuando la función deba mutar explícitamente la variable original del llamador.
- **Error común en valores por defecto**: colocar un parámetro con valor predeterminado a la izquierda de otro obligatorio (`void f(int a = 1, int b)` es inválido).
- **Error común en sobrecarga**: intentar sobrecargar únicamente cambiando el tipo de retorno (`int calc(int)` y `double calc(int)` causan ambigüedad).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Paso por valor**: `duplicar(x)` copia el número `5` a un parámetro local; cambiar el parámetro no altera `x`.
2. **Paso 2 — Paso por `const&`**: `contarVocales(const std::string& s)` lee directamente la cadena del llamador sin duplicar su búfer.
3. **Paso 3 — Paso por `&`**: `incrementar(int& n)` enlaza `n` con la variable original y la modifica en sitio.
4. **Paso 4 — Sobrecarga en compilación**: `mostrar(42)` elige `mostrar(int)` y `mostrar("OK")` elige `mostrar(const std::string&)`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Comparación entre paso por valor, `const&` y `&`*
```cpp
#include <iostream>
#include <string>

void agregarPrefijo(std::string& destino, const std::string& prefijo) {
    destino = prefijo + ": " + destino;
}

int sumarBono(int base, int bono = 10) {
    return base + bono;
}

int main() {
    std::string mensaje{"Servidor activo"};
    agregarPrefijo(mensaje, "INFO");

    std::cout << mensaje << '\n';
    std::cout << "Puntos: " << sumarBono(25) << " | " << sumarBono(25, 5) << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
INFO: Servidor activo
Puntos: 35 | 30
```

2. *Sobrecarga de funciones según tipo de parámetro*
```cpp
#include <iostream>
#include <string>

void imprimirFicha(int id) {
    std::cout << "ID#" << id << '\n';
}

void imprimirFicha(const std::string& nombre) {
    std::cout << "Nombre: " << nombre << '\n';
}

int main() {
    imprimirFicha(101);
    imprimirFicha(std::string{"Nadia"});
    return 0;
}
```
- `expectedOutput`:
```text
ID#101
Nombre: Nadia
```

**Ejercicios prácticos**:

1. **`cpp-u2-l3-ex1` — Lectura sin copia con `const std::string&`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar una función que reciba un parámetro por referencia constante y devuelva un cálculo.
   - **Enunciado**: Implementa `std::size_t longitudEtiquetada(const std::string& texto)` que devuelva `texto.size()`. Llámala con `"CodeNexus"` e imprime `Caracteres: 9`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

// Define longitudEtiquetada recibiendo const std::string&

int main() {
    std::string plataforma{"CodeNexus"};
    // Llama a la función e imprime Caracteres: 9
    return 0;
}
```
   - **expectedOutput**:
```text
Caracteres: 9
```
   - **Validación**: `mustContain: ["const std::string&", "return "]`.
   - **hint**: Define `std::size_t longitudEtiquetada(const std::string& texto) { return texto.size(); }`.

2. **`cpp-u2-l3-ex2` — Mutar variables con referencias y parámetro por defecto** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar referencia mutable `&` y argumento por defecto en la derecha.
   - **Enunciado**: Escribe `void aplicarDescuento(int& precio, int rebaja = 5)` que reste `rebaja` a `precio`. Con `int costo{40};`, llama primero a `aplicarDescuento(costo);` y luego a `aplicarDescuento(costo, 10);`, e imprime `Precio final: 25`.
   - **initialCode**:
```cpp
#include <iostream>

// Define aplicarDescuento con referencia mutable y rebaja = 5

int main() {
    int costo{40};
    // Aplica ambos descuentos e imprime Precio final: 25
    return 0;
}
```
   - **expectedOutput**:
```text
Precio final: 25
```
   - **Validación**: `mustContain: ["int& precio", "int rebaja = 5"]`.
   - **hint**: `precio -= rebaja;` modifica directamente `costo` desde `main`.

3. **`cpp-u2-l3-ex3` — Corregir paso por valor en intercambio (`swap`)** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Diagnosticar por qué una función que recibe por valor no modifica los argumentos del llamador y corregirla con referencias.
   - **Enunciado**: La función `intercambiar` pretende permutar `a` y `b`, pero recibe copias por valor y además tiene los parámetros por defecto mal ordenados en `formatear`. Corrige `intercambiar` para usar referencias (`int&`) y ordena los parámetros de `formatear` para imprimir `a=20 b=10 | [OK]`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

void intercambiar(int x, int y) {
    int temp{x};
    x = y;
    y = temp;
}

void formatear(const std::string& prefijo = "[", const std::string& texto) {
    std::cout << prefijo << texto << "]\n";
}

int main() {
    int a{10};
    int b{20};
    intercambiar(a, b);
    std::cout << "a=" << a << " b=" << b << " | ";
    formatear("OK");
    return 0;
}
```
   - **expectedOutput**:
```text
a=20 b=10 | [OK]
```
   - **Validación**: `mustContain: ["int& x", "int& y"]`.
   - **hint**: Cambia `int x, int y` a `int& x, int& y`, y en `formatear` coloca `const std::string& texto` primero y `const std::string& prefijo = "["` al final.

4. **`cpp-u2-l3-ex4` — Sobrecarga segura para registrar eventos** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Definir dos sobrecargas coherentes combinando paso por valor, `const&` y valores por defecto.
   - **Enunciado**: Define dos sobrecargas llamadas `registrar`:
     1) `void registrar(int codigo, const std::string& origen = "SYS")` que imprima `[<origen>] Código <codigo>`.
     2) `void registrar(const std::string& mensaje)` que imprima `[MSG] <mensaje>`.
     Desde `main`, llama a `registrar(503);`, `registrar(200, "API");` y `registrar(std::string{"Listo"});`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

// Define ambas sobrecargas de registrar

int main() {
    registrar(503);
    registrar(200, "API");
    registrar(std::string{"Listo"});
    return 0;
}
```
   - **expectedOutput**:
```text
[SYS] Código 503
[API] Código 200
[MSG] Listo
```
   - **Validación**: `mustContain: ["const std::string& origen = \"SYS\"", "void registrar(const std::string&"]`.
   - **hint**: Asegúrate de que ambas funciones impriman `'\n'` al final de cada línea.

---

#### Examen de la Unidad 2: Control de flujo, funciones y referencias

- **ID del examen**: `cpp-u2-exam`
- **Título**: Examen de la Unidad 2: Control de flujo, funciones y referencias (`flujo-y-funciones-cpp`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 3 (`stl-contenedores-y-algoritmos`)

##### Parte 1 — Teoría

1. **`cpp-u2-q1`** *(Tema: `if` con inicializador en C++17)*
   - **Enunciado**: ¿Cuál es la ventaja principal de escribir `if (auto pos = s.find(':'); pos != std::string::npos)` en C++17?
   - **Opciones**:
     - `A`: El compilador convierte `pos` en una referencia global.
     - `B`: Limita el alcance de `pos` únicamente al bloque `if` y su `else`, evitando usarla fuera por error.
     - `C`: Permite omitir `#include <string>`.
     - `D`: Evalúa la condición en un hilo separado.
   - **Respuesta correcta**: `B`
   - **Explicación**: La variable inicializada en la cabecera del `if` deja de existir al cerrarse el bloque `if/else`, manteniendo limpio el ámbito exterior.

2. **`cpp-u2-q2`** *(Tema: `switch` y `break`)*
   - **Enunciado**: ¿Qué imprime este fragmento si `opcion` vale `1`?
   - **codeSnippet**:
```cpp
int opcion{1};
switch (opcion) {
    case 1: std::cout << "A";
    case 2: std::cout << "B"; break;
    default: std::cout << "C";
}
```
   - **Opciones**:
     - `A`: `AB` (por caída directa o *fallthrough* al faltar `break` en el `case 1`).
     - `B`: `A`
     - `C`: `ABC`
     - `D`: Error de compilación obligatorio en C++17.
   - **Respuesta correcta**: `A`
   - **Explicación**: Al entrar en `case 1` sin `break;`, la ejecución continúa en `case 2` imprime `"B"` y recién allí se detiene con `break;`.

3. **`cpp-u2-q3`** *(Tema: `range-based for`)*
   - **Enunciado**: Si quieres recorrer un `std::vector<std::string>` solo para leer sus elementos sin copiar cada cadena, ¿qué cabecera de bucle es la correcta?
   - **Opciones**:
     - `A`: `for (std::string s : lista)`
     - `B`: `for (auto s : lista)`
     - `C`: `for (const auto& s : lista)`
     - `D`: `for (auto& s : const lista)`
   - **Respuesta correcta**: `C`
   - **Explicación**: `const auto&` toma una referencia constante a cada elemento existente sin duplicar memoria y prohíbe modificarlo accidentalmente.

4. **`cpp-u2-q4`** *(Tema: Paso por referencia vs por valor)*
   - **Enunciado**: ¿Qué diferencia a un parámetro `const std::vector<int>& v` de `std::vector<int>& v`?
   - **Opciones**:
     - `A`: El primero copia el vector entero; el segundo no.
     - `B`: El primero permite modificar el tamaño del vector dentro de la función; el segundo no.
     - `C`: Solo `std::vector<int>&` funciona dentro de `main`.
     - `D`: Ambos evitan la copia del vector, pero `const&` impide modificarlo y además acepta objetos temporales.
   - **Respuesta correcta**: `D`
   - **Explicación**: `const&` ofrece eficiencia sin copia y seguridad de solo lectura; además puede enlazar temporales (`rvalues`) que una referencia no constante rechazaría.

5. **`cpp-u2-q5`** *(Tema: Sobrecarga y parámetros por defecto)*
   - **Enunciado**: ¿Cuál de estas declaraciones es **inválida** en C++17?
   - **Opciones**:
     - `A`: `void log(int codigo, int nivel = 1);`
     - `B`: `void log(int codigo = 0, int nivel);`
     - `C`: `void log(int a); void log(double a);`
     - `D`: `void log(const std::string& msg, bool salto = true);`
   - **Respuesta correcta**: `B`
   - **Explicación**: Los parámetros con valores predeterminados deben ubicarse siempre al final (más a la derecha) de la lista de parámetros.

##### Parte 2 — Práctica

1. **`cpp-u2-p1` — Validador de rango y normalización de puntajes**
   - **Habilidad evaluada**: Combinar funciones con `auto&` / `const auto&`, referencias mutables, `range-based for` y operador ternario.
   - **Enunciado**: Escribe `void ajustarPuntajes(std::vector<int>& datos, int tope = 100)` que recorra `datos` con `auto&` y recorte cualquier valor mayor que `tope` dejándolo en `tope`, y cualquier valor negativo dejándolo en `0`. Luego escribe `int contarAprobados(const std::vector<int>& datos, int minimo = 60)` usando `const auto&`. En `main`, parte de `{45, 110, -5, 78, 100}`, ajusta con tope por defecto y luego con `tope = 90`, e imprime:
     `Valores: 45 90 0 78 90`
     `Aprobados: 3`
   - **initialCode**:
```cpp
#include <iostream>
#include <vector>

// Define ajustarPuntajes y contarAprobados

int main() {
    std::vector<int> notas{45, 110, -5, 78, 100};
    // Ajusta primero con el tope por defecto y luego con 90; imprime los resultados
    return 0;
}
```
   - **expectedOutput**:
```text
Valores: 45 90 0 78 90
Aprobados: 3
```
   - **Validación**: `mustContain: ["std::vector<int>&", "const std::vector<int>&", "auto&", "const auto&"]`.
   - **hint**: Primero llama `ajustarPuntajes(notas);` y luego `ajustarPuntajes(notas, 90);`; después imprime los elementos con un espacio entre ellos y en la línea siguiente `contarAprobados(notas)`.

2. **`cpp-u2-p2` — Despachador de comandos sobrecargado con `if` inicializado**
   - **Habilidad evaluada**: Integrar sobrecarga de funciones, `if` con inicializador C++17, `switch` con `break` y `continue` en bucle.
   - **Enunciado**: Implementa dos sobrecargas `procesar`:
     - `void procesar(int codigo)`: usa `switch` (`1` → `"INIT"`, `2` → `"RUN"`, `default` → `"IDLE"`) e imprime `CMD:<texto>`.
     - `void procesar(const std::string& linea)`: usa `if (auto pos = linea.find(':'); pos != std::string::npos)` para imprimir `PAR:<clave>=<valor>`.
     En `main`, recorre `std::vector<int> codigos{1, -1, 2, 9};` omitiendo negativos con `continue` y llamando `procesar(c)`, y luego llama `procesar(std::string{"host:localhost"});`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>
#include <vector>

// Implementa ambas sobrecargas de procesar

int main() {
    std::vector<int> codigos{1, -1, 2, 9};
    // Recorre codigos saltando negativos y procesa "host:localhost"
    return 0;
}
```
   - **expectedOutput**:
```text
CMD:INIT
CMD:RUN
CMD:IDLE
PAR:host=localhost
```
   - **Validación**: `mustContain: ["switch (", "if (auto ", "continue;", "const std::string&"]`.
   - **hint**: En `procesar(const std::string& linea)`, si `pos != std::string::npos`, `clave = linea.substr(0, pos)` y `valor = linea.substr(pos + 1)`.

---

### Unidad 3: Contenedores y algoritmos STL (`stl-contenedores-y-algoritmos`)

#### Lección U3-L01: `std::vector` y `std::array`

- **Código**: `U3-L01`
- **Título**: `std::vector` y `std::array`
- **previousTitles**: `["Consultar elementos de un arreglo", "Arreglos Estilo C", "Usar arreglos de tamaño fijo con std::array", "std::array", "Agregar elementos a un std::vector", "std::vector", "Crear un arreglo de tamaño dinámico", "Jefe: Prueba de Manipulación de Datos"]`
- **Duración estimada**: 25 min
- **xpReward**: 25
- **Prerequisito**: Examen U2

**Objetivo pedagógico y Contexto práctico**:
Elegir entre `std::array<T, N>` (tamaño fijo conocido al compilar) y `std::vector<T>` (tamaño dinámico gestionado automáticamente) en lugar de los arreglos crudos estilo C. En buffers de tamaño fijo (como coordenadas 3D o encabezados de protocolo) y listas crecientes de resultados, ambos contenedores aportan `.size()`, `.empty()`, `.front()`, `.back()` y verificación de límites mediante `.at()`.

**Teoría detallada**:
Un arreglo estilo C (`int a[4]`) no conoce su propia longitud al pasarse a una función y decae fácilmente a un puntero crudo. C++ moderno ofrece dos alternativas seguras y sin penalización innecesaria:

1. **`std::array<T, N>`** (`<array>`): envuelve un arreglo de tamaño fijo `N` en la pila (*stack*). No reserva memoria dinámica ni cambia de longitud, pero conserva su tamaño en el tipo y expone `.size()`, `.empty()`, `.front()` y `.back()`.
2. **`std::vector<T>`** (`<vector>`): es el contenedor secuencial por defecto cuando la cantidad de elementos varía en ejecución. Crece automáticamente con `.push_back(valor)` (o `.emplace_back(...)`), informa cuántos elementos guarda con `.size()` y si está vacío con `.empty()`.

Para acceder a elementos por índice tenemos dos métodos: el operador `[]` (rápido pero sin comprobación de límites; leer fuera de rango es comportamiento indefinido) y el método `.at(indice)`, que verifica que `indice < size()` y lanza `std::out_of_range` si se excede.

**Comparación / Errores comunes**:
- **`std::array` vs `std::vector`**: usa `std::array<T, N>` cuando la longitud `N` sea constante en tiempo de compilación y pequeña; usa `std::vector<T>` en casi todos los demás casos.
- **`[]` vs `.at()`**: usa `.at(i)` cuando el índice proviene de cálculos externos o necesites detección garantizada de desbordamiento; evita llamar a `.front()`, `.back()` o `[0]` sobre un contenedor vacío (verifica primero `!v.empty()`).
- **Error común**: construir `std::vector<int> v(5);` pensando que contiene el número `5`; los paréntesis crean 5 ceros `{0, 0, 0, 0, 0}`, mientras las llaves `std::vector<int> v{5};` crean un vector con un único elemento `5`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Tamaño fijo en pila (`std::array`)**: `std::array<int, 3> rgb{255, 128, 0};` ocupa exactamente 3 enteros contiguos sin asignaciones dinámicas.
2. **Paso 2 — Crecimiento dinámico (`std::vector`)**: `std::vector<int> cola;` parte con `.empty() == true` y crece con `.push_back(10)`.
3. **Paso 3 — Acceso seguro con `.at()`**: `cola.at(0)` comprueba `0 < cola.size()` antes de devolver el primer elemento.
4. **Paso 4 — Extremos y limpieza**: `.front()`, `.back()` y `.pop_back()` inspeccionan o retiran extremos en tiempo constante.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`std::array` con tamaño fijo y acceso seguro*
```cpp
#include <array>
#include <iostream>

int main() {
    std::array<int, 4> puertos{22, 80, 443, 8080};
    std::cout << "Cantidad: " << puertos.size() << '\n';
    std::cout << "Primero: " << puertos.front() << " | Último: " << puertos.back() << '\n';
    std::cout << "Índice 2 (.at): " << puertos.at(2) << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Cantidad: 4
Primero: 22 | Último: 8080
Índice 2 (.at): 443
```

2. *`std::vector` dinámico con `push_back`, `.empty()` y diferencia `(n)` vs `{n}`*
```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> ceros(3);
    std::vector<int> valores{3};
    valores.push_back(9);
    valores.push_back(15);

    std::cout << "ceros.size(): " << ceros.size() << " (elem 0 = " << ceros[0] << ")\n";
    std::cout << "valores.size(): " << valores.size() << " (back = " << valores.back() << ")\n";
    std::cout << "Vacío: " << std::boolalpha << valores.empty() << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
ceros.size(): 3 (elem 0 = 0)
valores.size(): 3 (back = 15)
Vacío: false
```

**Ejercicios prácticos**:

1. **`cpp-u3-l1-ex1` — Arreglo fijo de coordenadas con `std::array`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar `std::array<int, 3>`, usar `.size()` y sumar sus elementos.
   - **Enunciado**: Declara `std::array<int, 3> punto{4, 7, 9};`, calcula la suma de sus 3 componentes usando `range-based for` e imprime `Dim: 3 | Suma: 20`.
   - **initialCode**:
```cpp
#include <array>
#include <iostream>

int main() {
    // Declara punto como std::array<int, 3>{4, 7, 9} y calcula su suma
    return 0;
}
```
   - **expectedOutput**:
```text
Dim: 3 | Suma: 20
```
   - **Validación**: `mustContain: ["std::array<int, 3>", ".size()"]`.
   - **hint**: Recorre `for (const auto& c : punto) { suma += c; }` e imprime `punto.size()` y `suma`.

2. **`cpp-u3-l1-ex2` — Lista dinámica con `push_back`, `front` y `back`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Construir un `std::vector<int>` incrementalmente y consultar sus extremos verificando `.empty()`.
   - **Enunciado**: Crea un `std::vector<int> lotes;` vacío, agrega `100`, `250` y `400` con `.push_back()`. Si `!lotes.empty()`, imprime `Total: 3 | Inicio: 100 | Fin: 400`.
   - **initialCode**:
```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> lotes;
    // Agrega 100, 250 y 400, valida con !lotes.empty() e imprime el resumen
    return 0;
}
```
   - **expectedOutput**:
```text
Total: 3 | Inicio: 100 | Fin: 400
```
   - **Validación**: `mustContain: [".push_back(", ".empty()", ".front()", ".back()"]`.
   - **hint**: Llama tres veces a `lotes.push_back(...)` y dentro de `if (!lotes.empty())` usa `lotes.size()`, `lotes.front()` y `lotes.back()`.

3. **`cpp-u3-l1-ex3` — Reparar constructor `(n)` vs `{n}` y acceso fuera de rango** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir el uso de paréntesis `(5)` en lugar de llaves `{5}` al inicializar `std::vector` y ajustar un índice límite.
   - **Enunciado**: El código pretende crear un vector con el único elemento `5`, agregar `10` y leer el segundo elemento (`10`) con `.at()`. Sin embargo, `std::vector<int> datos(5);` creó cinco ceros y `.at(6)` está fuera de rango. Corrígelo para imprimir `Tamaño: 2 | Segundo: 10`.
   - **initialCode**:
```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> datos(5);
    datos.push_back(10);
    std::cout << "Tamaño: " << datos.size() << " | Segundo: " << datos.at(6) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Tamaño: 2 | Segundo: 10
```
   - **Validación**: `mustContain: ["datos{5}", ".at(1)"]`.
   - **hint**: Cambia `datos(5)` por `datos{5}` (un elemento de valor `5`) y lee el segundo elemento con `datos.at(1)`.

4. **`cpp-u3-l1-ex4` — Cola simple de historial con `std::vector` y `pop_back`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Pasar un `std::vector` por `const&` a una función auxiliar y usar `.pop_back()` y `.at()` de forma segura.
   - **Enunciado**: Implementa `int ultimoOValor(const std::vector<int>& v, int defecto)` que devuelva `defecto` si `v.empty()` y `v.back()` en caso contrario. En `main`, parte de `std::vector<int> pila{12, 24, 36};`, retira el último elemento con `.pop_back()`, actualiza el índice `0` mediante `pila.at(0) = 15;` e imprime `Primero: 15 | Último: 24`.
   - **initialCode**:
```cpp
#include <iostream>
#include <vector>

// Define ultimoOValor(const std::vector<int>& v, int defecto)

int main() {
    std::vector<int> pila{12, 24, 36};
    // Retira el último, actualiza at(0) a 15 e imprime Primero: 15 | Último: 24
    return 0;
}
```
   - **expectedOutput**:
```text
Primero: 15 | Último: 24
```
   - **Validación**: `mustContain: ["const std::vector<int>&", ".pop_back()", ".at(0)", ".empty()"]`.
   - **hint**: En `ultimoOValor`, retorna `v.empty() ? defecto : v.back();` y úsala tras llamar a `pila.pop_back();` y `pila.at(0) = 15;`.

---

#### Lección U3-L02: Diccionarios y conjuntos: `std::map`, `std::unordered_map` y `std::set`

- **Código**: `U3-L02`
- **Título**: Diccionarios y conjuntos: `std::map`, `std::unordered_map` y `std::set`
- **previousTitles**: `["Mapas y Diccionarios"]`
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: `U3-L01`

**Objetivo pedagógico y Contexto práctico**:
Almacenar y consultar asociaciones clave-valor con `std::map` (ordenado) y `std::unordered_map` (tabla hash), así como colecciones sin duplicados con `std::set`, garantizando lecturas seguras sin inserciones accidentales y salidas ordenadas deterministas. En índices de usuarios, contadores de frecuencia y filtros de etiquetas únicas, elegir el contenedor asociativo adecuado define claridad y rendimiento.

**Teoría detallada**:
Cuando necesitas buscar datos por una clave (como un nombre o código) en vez de por posición numérica, C++17 ofrece dos mapas estándar:
- **`std::map<K, V>`** (`<map>`): mantiene las claves ordenadas automáticamente (búsqueda $O(\log n)$) mediante un árbol balanceado. Al iterar con `range-based for`, las entradas aparecen siempre en orden ascendente de clave.
- **`std::unordered_map<K, V>`** (`<unordered_map>`): utiliza una tabla *hash* ($O(1)$ promedio), ideal cuando no necesitas orden y buscas velocidad en consultas por clave. **Importante**: su orden de iteración no está garantizado ni es portable; si necesitas imprimir todo su contenido de forma determinista, consulta claves específicas o transfiere/ordena primero.

Para verificar si una clave existe sin crearla por error, usa `.find(clave) != mapa.end()` (o `.count(clave) > 0`). Usar `mapa[clave]` en una lectura crea una entrada nueva con valor por defecto (`0` o `""`) si la clave no existía. Para almacenar claves únicas ordenadas sin valor asociado disponemos de **`std::set<T>`** (`<set>`), con `.insert(x)` y `.count(x)`.

**Comparación / Errores comunes**:
- **`mapa[clave]` vs `mapa.at(clave)` / `mapa.find(clave)`**: `mapa[k]` inserta la clave si falta (no sirve sobre un mapa `const`); `.find(k)` consulta sin mutar el mapa y permite inspeccionar `it->second`.
- **`std::map` vs `std::unordered_map`**: `std::map` garantiza orden determinista por clave; `std::unordered_map` ofrece búsqueda promedio más rápida, pero no debe iterarse directamente esperando orden fijo.
- **Error común**: usar `std::set` esperando duplicados; `.insert(x)` ignora silenciosamente un valor ya presente.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `std::map` ordenado**: Insertar `"z": 1` y luego `"a": 2` los ordena alfabéticamente (`"a"`, luego `"z"`).
2. **Paso 2 — Trampa de `operator[]`**: Leer `m["nueva"]` en un mapa mutable crea la clave `"nueva"` con valor `0`.
3. **Paso 3 — Búsqueda limpia con `.find()`**: `if (auto it = m.find("a"); it != m.end())` lee `it->second` sin modificar el mapa.
4. **Paso 4 — `std::set` sin duplicados**: Insertar `{5, 2, 5, 9}` guarda exactamente `{2, 5, 9}`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`std::map` ordenado, `if` con inicializador y `.find()`*
```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> inventario{{"teclado", 4}, {"monitor", 2}};
    inventario["cable"] = 10;

    if (auto it = inventario.find("monitor"); it != inventario.end()) {
        std::cout << "Stock monitor: " << it->second << '\n';
    }

    for (const auto& par : inventario) {
        std::cout << par.first << ": " << par.second << '\n';
    }
    return 0;
}
```
- `expectedOutput`:
```text
Stock monitor: 2
cable: 10
monitor: 2
teclado: 4
```

2. *`std::unordered_map` por clave específica y `std::set` ordenado*
```cpp
#include <iostream>
#include <set>
#include <string>
#include <unordered_map>

int main() {
    std::unordered_map<std::string, int> roles{{"ada", 1}, {"luis", 2}};
    std::cout << "Rol ada: " << roles.at("ada") << " | Total: " << roles.size() << '\n';

    std::set<int> puertos{443, 80, 443, 22};
    for (const auto& p : puertos) {
        std::cout << p << ' ';
    }
    std::cout << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Rol ada: 1 | Total: 2
22 80 443
```

**Ejercicios prácticos**:

1. **`cpp-u3-l2-ex1` — Registro de puntajes en `std::map`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Insertar y recorrer un `std::map<std::string, int>` observando el orden alfabético de claves.
   - **Enunciado**: Crea un `std::map<std::string, int> puntos;` con `"sofia" -> 92`, `"bruno" -> 85` y `"ana" -> 98`. Recorre el mapa con `const auto&` imprimiendo cada entrada como `<clave>=<valor>` en orden ascendente.
   - **initialCode**:
```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    // Crea puntos e imprime ana=98, bruno=85, sofia=92
    return 0;
}
```
   - **expectedOutput**:
```text
ana=98
bruno=85
sofia=92
```
   - **Validación**: `mustContain: ["std::map<std::string, int>", "const auto&"]`.
   - **hint**: Inserta con `puntos["sofia"] = 92;` o inicialización con llaves y recorre `for (const auto& par : puntos)`.

2. **`cpp-u3-l2-ex2` — Deduplicar códigos con `std::set`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Eliminar repetidos y mantener orden automático usando `std::set<int>`.
   - **Enunciado**: Dada `std::vector<int> entradas{30, 10, 20, 10, 30, 40};`, insértalas en un `std::set<int> unicos;`. Imprime la cantidad de únicos (`4`) y luego todos en una línea separados por espacio (`10 20 30 40`).
   - **initialCode**:
```cpp
#include <iostream>
#include <set>
#include <vector>

int main() {
    std::vector<int> entradas{30, 10, 20, 10, 30, 40};
    // Inserta en std::set<int> e imprime Cantidad: 4 y los elementos ordenados
    return 0;
}
```
   - **expectedOutput**:
```text
Cantidad: 4
10 20 30 40
```
   - **Validación**: `mustContain: ["std::set<int>", ".insert("]`.
   - **hint**: Usa un contador o índice para evitar espacio extra al final (o imprime con cuidado según el formato exacto `10 20 30 40`).

3. **`cpp-u3-l2-ex3` — Evitar inserción accidental con `operator[]`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reemplazar una lectura insegura con `mapa[clave]` por `.find()` para no alterar `.size()`.
   - **Enunciado**: El programa quiere consultar si existe `"gpu"` en `config` sin agregarlo. Usar `config["gpu"]` creó una clave fantasma cambiando `config.size()` a `2`. Corrígelo usando `.find("gpu")` con `if` inicializado para imprimir `No encontrado | Tamaño: 1`.
   - **initialCode**:
```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> config{{"cpu", 8}};
    if (config["gpu"] > 0) {
        std::cout << "Encontrado | ";
    } else {
        std::cout << "No encontrado | ";
    }
    std::cout << "Tamaño: " << config.size() << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
No encontrado | Tamaño: 1
```
   - **Validación**: `mustContain: [".find(\"gpu\")", "config.end()"]`, `mustNotContain: ["config[\"gpu\"]"]`.
   - **hint**: Cambia el `if` por `if (auto it = config.find("gpu"); it != config.end())`.

4. **`cpp-u3-l2-ex4` — Contador de frecuencias determinista con `unordered_map` y `set`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `std::unordered_map` para contar en $O(1)$ y `std::set` para emitir el reporte en orden determinista.
   - **Enunciado**: Dada `std::vector<std::string> logs{"WARN", "OK", "WARN", "ERR", "OK", "OK"};`, cuenta ocurrencias en un `std::unordered_map<std::string, int> conteo;` y registra cada clave en un `std::set<std::string> claves;`. Finalmente recorre `claves` e imprime `<clave>:<conteo>` (resultado ordenado: `ERR:1`, `OK:3`, `WARN:2`).
   - **initialCode**:
```cpp
#include <iostream>
#include <set>
#include <string>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<std::string> logs{"WARN", "OK", "WARN", "ERR", "OK", "OK"};
    std::unordered_map<std::string, int> conteo;
    std::set<std::string> claves;
    // Cuenta frecuencias en conteo, guarda claves en set e imprime ordenado
    return 0;
}
```
   - **expectedOutput**:
```text
ERR:1
OK:3
WARN:2
```
   - **Validación**: `mustContain: ["std::unordered_map", "std::set", "++conteo["]`.
   - **hint**: En el primer bucle haz `++conteo[item]; claves.insert(item);`; en el segundo recorre `claves` e imprime `k << ':' << conteo.at(k) << '\n'`.

---

#### Lección U3-L03: Algoritmos esenciales de `<algorithm>` y `<numeric>`

- **Código**: `U3-L03`
- **Título**: Algoritmos esenciales de `<algorithm>` y `<numeric>`
- **previousTitles**: `[]` *(lección nueva de consolidación sobre algoritmos STL)*
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: `U3-L02`

**Objetivo pedagógico y Contexto práctico**:
Reemplazar bucles manuales propensos a errores por algoritmos probados de `<algorithm>` y `<numeric>`: `std::sort`, `std::find`, `std::count_if`, `std::min_element`/`std::max_element` y `std::accumulate` operando sobre rangos `.begin()` y `.end()`. En análisis de datos, ordenamientos y estadísticas sobre colecciones, los algoritmos estándar comunican la intención exacta en una sola línea.

**Teoría detallada**:
La potencia real de la STL no está solo en sus contenedores, sino en los **algoritmos genéricos** que trabajan sobre pares de iteradores `[inicio, fin)` obtenidos con `.begin()` y `.end()` (o `.cbegin()`/`.cend()` para solo lectura). El iterador `.begin()` apunta al primer elemento y `.end()` apunta a la posición *posterior* al último (rango semiabierto).

Entre los algoritmos esenciales encontramos:
- **`std::sort(v.begin(), v.end())`** (`<algorithm>`): ordena en sitio en orden ascendente (o descendente pasando `std::greater<int>{}` de `<functional>`).
- **`std::find(v.begin(), v.end(), valor)`**: devuelve un iterador al primer elemento igual a `valor`, o `v.end()` si no existe.
- **`std::count_if(v.begin(), v.end(), predicado)`**: cuenta cuántos elementos cumplen una función o predicado booleano.
- **`std::accumulate(v.begin(), v.end(), valor_inicial)`** (`<numeric>`): suma los elementos del rango partiendo desde `valor_inicial`. ¡Cuidado!: el tipo de `valor_inicial` define el tipo de la suma (`0` suma como `int`, `0.0` suma como `double`).

**Comparación / Errores comunes**:
- **Bucle `for` manual vs algoritmo STL**: un bucle manual puede ocultar errores de índice o estado inicial; `std::accumulate` o `std::count_if` expresan inmediatamente *qué* hacen y no *cómo* recorren.
- **Error común en `std::accumulate`**: pasar `0` al sumar un `std::vector<double>` provoca truncamiento a entero en cada paso; siempre pasa `0.0` si deseas suma decimal.
- **Error común en `std::find`**: desreferenciar `*it` sin comprobar antes `if (it != v.end())`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Rango semiabierto `[begin, end)`**: `begin()` señala el índice `0`; `end()` actúa como centinela fuera del último elemento.
2. **Paso 2 — `std::sort`**: Reordena internamente `[40, 10, 30]` a `[10, 30, 40]`.
3. **Paso 3 — `std::find`**: Avanza desde `begin()` y se detiene al hallar el objetivo o alcanzar `end()`.
4. **Paso 4 — `std::accumulate`**: Parte del acumulador inicial (`0.0`) y pliega cada elemento de izquierda a derecha.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`std::sort`, `std::find` y `std::greater`*
```cpp
#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> puntos{45, 12, 89, 34};
    std::sort(puntos.begin(), puntos.end(), std::greater<int>{});

    for (const auto& p : puntos) {
        std::cout << p << ' ';
    }
    std::cout << '\n';

    if (auto it = std::find(puntos.begin(), puntos.end(), 34); it != puntos.end()) {
        std::cout << "Encontrado en posición: " << (it - puntos.begin()) << '\n';
    }
    return 0;
}
```
- `expectedOutput`:
```text
89 45 34 12
Encontrado en posición: 2
```

2. *`std::count_if` con función predicado y `std::accumulate`*
```cpp
#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

bool esMayorQueDiez(int x) {
    return x > 10;
}

int main() {
    std::vector<int> lecturas{4, 15, 8, 22, 11};
    auto mayores = std::count_if(lecturas.begin(), lecturas.end(), esMayorQueDiez);
    int total = std::accumulate(lecturas.begin(), lecturas.end(), 0);

    std::cout << "Mayores que 10: " << mayores << '\n';
    std::cout << "Suma total: " << total << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Mayores que 10: 3
Suma total: 60
```

**Ejercicios prácticos**:

1. **`cpp-u3-l3-ex1` — Ordenar y consultar mínimo y máximo** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `std::sort` con `.begin()` / `.end()` y consultar extremos.
   - **Enunciado**: Ordena `std::vector<int> tiempos{42, 15, 29, 8, 33};` de menor a mayor con `std::sort` e imprime `Min: 8 | Max: 42`.
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> tiempos{42, 15, 29, 8, 33};
    // Ordena con std::sort e imprime Min y Max
    return 0;
}
```
   - **expectedOutput**:
```text
Min: 8 | Max: 42
```
   - **Validación**: `mustContain: ["std::sort(", ".begin()", ".end()"]`.
   - **hint**: Tras `std::sort(tiempos.begin(), tiempos.end());`, el mínimo es `tiempos.front()` y el máximo `tiempos.back()`.

2. **`cpp-u3-l3-ex2` — Contar aprobados con `std::count_if`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Pasar una función predicado a `std::count_if` para contar elementos que cumplen una condición.
   - **Enunciado**: Define `bool esAprobado(int nota)` (verdadera si `nota >= 60`) y úsala con `std::count_if` sobre `std::vector<int> notas{55, 60, 82, 49, 91};`. Imprime `Aprobados: 3`.
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <vector>

// Define bool esAprobado(int nota)

int main() {
    std::vector<int> notas{55, 60, 82, 49, 91};
    // Usa std::count_if e imprime Aprobados: 3
    return 0;
}
```
   - **expectedOutput**:
```text
Aprobados: 3
```
   - **Validación**: `mustContain: ["std::count_if(", "esAprobado"]`.
   - **hint**: `auto total = std::count_if(notas.begin(), notas.end(), esAprobado);`.

3. **`cpp-u3-l3-ex3` — Reparar truncamiento en `std::accumulate` y búsqueda segura** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar el error de semilla entera `0` en `std::accumulate` sobre `double` y validar el resultado de `std::find`.
   - **Enunciado**: El programa siguiente imprime `Suma: 5` en lugar de `Suma: 6.25` porque `std::accumulate` recibió `0` (entero) como valor inicial, y además intenta imprimir `*it` aunque `9.9` no esté en el vector. Corrige la semilla a `0.0` y protege `std::find` comparando contra `.end()` para imprimir:
     `Suma: 6.25`
     `9.9 no encontrado`
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<double> precios{1.5, 2.25, 2.5};
    double suma = std::accumulate(precios.begin(), precios.end(), 0);
    std::cout << "Suma: " << suma << '\n';

    auto it = std::find(precios.begin(), precios.end(), 9.9);
    std::cout << *it << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Suma: 6.25
9.9 no encontrado
```
   - **Validación**: `mustContain: ["0.0", "precios.end()"]`.
   - **hint**: Cambia el tercer argumento de `std::accumulate` a `0.0` y usa `if (it == precios.end()) { std::cout << "9.9 no encontrado\n"; }`.

4. **`cpp-u3-l3-ex4` — Estadísticas limpias de rendimiento** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `std::sort`, `std::find`, `std::accumulate` y `static_cast<double>` en un flujo completo.
   - **Enunciado**: Dada `std::vector<int> puntajes{18, 25, 12, 30, 15};`, ordénala ascendentemente, calcula el promedio exacto usando `std::accumulate(..., 0)` y `static_cast<double>`, y verifica con `std::find` si existe el valor `25` (`"Sí"` o `"No"`). Imprime:
     `Mediana: 18 | Promedio: 20 | Contiene 25: Sí`
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> puntajes{18, 25, 12, 30, 15};
    // Ordena, calcula mediana (índice 2), promedio y busca 25
    return 0;
}
```
   - **expectedOutput**:
```text
Mediana: 18 | Promedio: 20 | Contiene 25: Sí
```
   - **Validación**: `mustContain: ["std::sort(", "std::accumulate(", "std::find(", "static_cast<double>"]`.
   - **hint**: Tras ordenar `{12, 15, 18, 25, 30}`, la mediana está en `puntajes.at(puntajes.size() / 2)` y la suma `100 / 5.0` da `20`.

---

#### Lección U3-L04: Transformación declarativa en STL (`std::transform`, `std::copy_if` y erase-remove)

- **Código**: `U3-L04`
- **Título**: Transformación declarativa en STL (`std::transform`, `std::copy_if` y erase-remove)
- **previousTitles**: `["Filtrar valores pares en un vector", "Jefe: Examen Final de Algoritmos"]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U3-L03`

**Objetivo pedagógico y Contexto práctico**:
Transformar y filtrar secuencias de forma declarativa usando `std::transform`, `std::copy_if` con `std::back_inserter`, y eliminar elementos de un `std::vector` de manera segura mediante el idioma *erase-remove* (`std::remove_if` + `.erase()`). En pipelines de limpieza de datos, borrar elementos dentro de un bucle `for` tradicional invalida iteradores y corrompe índices; la STL resuelve este problema de raíz.

**Teoría detallada**:
Cuando queremos construir una nueva secuencia a partir de otra, `<algorithm>` junto con `<iterator>` (`std::back_inserter`) permite expresar transformaciones y filtros sin gestionar índices manualmente:
- **`std::copy_if(origen.begin(), origen.end(), std::back_inserter(destino), predicado)`**: copia al final de `destino` únicamente los elementos de `origen` que cumplen `predicado`.
- **`std::transform(origen.begin(), origen.end(), std::back_inserter(destino), funcion)`**: aplica `funcion` a cada elemento de `origen` y deposita el resultado en `destino`.

Cuando queremos **eliminar** elementos directamente de un `std::vector`, llamar a `v.erase(it)` dentro de un bucle `for` invalida los iteradores posteriores y puede saltar elementos consecutivos. En C++17, la forma correcta y lineal ($O(n)$) es el **idioma *erase-remove***:
```cpp
auto nuevo_fin = std::remove_if(v.begin(), v.end(), predicado);
v.erase(nuevo_fin, v.end());
```
`std::remove_if` (o `std::remove` para un valor exacto) no achica el vector por sí solo: compacta los elementos que se quedan hacia el frente y devuelve el iterador donde comienza la cola sobrante; luego `.erase(nuevo_fin, v.end())` recorta físicamente el tamaño del vector en una sola operación.

**Comparación / Errores comunes**:
- **Error común con `std::remove` / `std::remove_if`**: llamarlo sin `.erase(...)` deja elementos residuales al final del vector manteniendo la misma `.size()`.
- **Error común con `std::transform` / `std::copy_if`**: pasar `destino.begin()` sin haber reservado tamaño previo en `destino` escribe fuera de límites; `std::back_inserter(destino)` llama a `.push_back()` automáticamente.
- **Idioma *erase-remove* vs bucle con `erase`**: el bucle con `erase` en un `std::vector` tiene complejidad cuadrática $O(n^2)$ al desplazar memoria en cada borrado y suele invalidar iteradores; *erase-remove* es $O(n)$ y seguro.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `std::copy_if` + `back_inserter`**: Recorre `[3, 8, 5, 12]` con `esPar` e inserta `8` y `12` en un vector destino inicialmente vacío.
2. **Paso 2 — `std::transform`**: Toma `[1, 2, 3]` y aplica `duplicar(x)` generando `[2, 4, 6]`.
3. **Paso 3 — Fase `std::remove_if`**: Sobre `[10, -1, 20, -5]`, mueve `10` y `20` al frente y retorna `nuevo_fin` apuntando tras `20`.
4. **Paso 4 — Fase `.erase(nuevo_fin, v.end())`**: Recorta el vector de longitud `4` a longitud `2` (`[10, 20]`).

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Filtrar y transformar con `std::copy_if`, `std::transform` y `std::back_inserter`*
```cpp
#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>

bool esPositivo(int x) { return x > 0; }
int alCuadrado(int x) { return x * x; }

int main() {
    std::vector<int> entrada{-3, 2, -1, 4, 5};
    std::vector<int> positivos;
    std::copy_if(entrada.begin(), entrada.end(), std::back_inserter(positivos), esPositivo);

    std::vector<int> cuadrados;
    std::transform(positivos.begin(), positivos.end(), std::back_inserter(cuadrados), alCuadrado);

    for (const auto& v : cuadrados) {
        std::cout << v << ' ';
    }
    std::cout << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
4 16 25
```

2. *Eliminación segura en sitio con el idioma erase-remove*
```cpp
#include <algorithm>
#include <iostream>
#include <vector>

bool esNegativo(int x) { return x < 0; }

int main() {
    std::vector<int> datos{10, -4, 25, -9, 30};
    datos.erase(std::remove_if(datos.begin(), datos.end(), esNegativo), datos.end());

    std::cout << "Tamaño: " << datos.size() << " -> ";
    for (const auto& d : datos) {
        std::cout << d << ' ';
    }
    std::cout << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Tamaño: 3 -> 10 25 30
```

**Ejercicios prácticos**:

1. **`cpp-u3-l4-ex1` — Filtrar pares con `std::copy_if`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `std::copy_if` junto a `std::back_inserter` para poblar un vector nuevo.
   - **Enunciado**: Define `bool esPar(int n)` y úsala con `std::copy_if` para copiar solo los números pares de `std::vector<int> nums{3, 6, 9, 12, 15, 18};` en `pares`. Imprime `Cantidad de pares: 3`.
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>

// Define bool esPar(int n)

int main() {
    std::vector<int> nums{3, 6, 9, 12, 15, 18};
    std::vector<int> pares;
    // Copia los pares con std::copy_if y std::back_inserter
    std::cout << "Cantidad de pares: " << pares.size() << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Cantidad de pares: 3
```
   - **Validación**: `mustContain: ["std::copy_if(", "std::back_inserter("]`.
   - **hint**: Llama `std::copy_if(nums.begin(), nums.end(), std::back_inserter(pares), esPar);`.

2. **`cpp-u3-l4-ex2` — Transformar precios con `std::transform`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Aplicar `std::transform` sobre un rango sin preasignar manualmente el destino.
   - **Enunciado**: Define `int conIva(int base)` que devuelva `base + (base / 10)` (+10 %). Aplica `std::transform` sobre `std::vector<int> precios{100, 200, 50};` guardando en `finales` con `std::back_inserter`. Imprime `110 220 55`.
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>

// Define int conIva(int base)

int main() {
    std::vector<int> precios{100, 200, 50};
    std::vector<int> finales;
    // Aplica std::transform e imprime los 3 valores separados por espacio
    return 0;
}
```
   - **expectedOutput**:
```text
110 220 55
```
   - **Validación**: `mustContain: ["std::transform(", "std::back_inserter("]`.
   - **hint**: Imprime `finales[0] << ' ' << finales[1] << ' ' << finales[2] << '\n'` para evitar espacios sobrantes.

3. **`cpp-u3-l4-ex3` — Completar el idioma erase-remove faltante** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Entender por qué `std::remove` sin `.erase()` no cambia el tamaño del vector y reparar el borrado.
   - **Enunciado**: El siguiente programa llama a `std::remove` para quitar todos los `0` de `codigos`, pero olvidó llamar a `.erase(...)`, por lo que `.size()` sigue siendo `5` y aparecen valores residuales. Completa el idioma *erase-remove* para imprimir `Activos (3): 10 20 30`.
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> codigos{10, 0, 20, 0, 30};
    std::remove(codigos.begin(), codigos.end(), 0);
    std::cout << "Activos (" << codigos.size() << "):";
    for (const auto& c : codigos) {
        std::cout << ' ' << c;
    }
    std::cout << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Activos (3): 10 20 30
```
   - **Validación**: `mustContain: [".erase(", "std::remove("]`.
   - **hint**: Escribe `codigos.erase(std::remove(codigos.begin(), codigos.end(), 0), codigos.end());`.

4. **`cpp-u3-l4-ex4` — Pipeline limpio: filtrar, duplicar y depurar** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Encadenar `erase-remove`, `std::transform` y `std::accumulate` sobre un mismo flujo.
   - **Enunciado**: Dada `std::vector<int> serie{5, -2, 10, 0, 15};`:
     1) Elimina de `serie` los valores `<= 0` usando `erase` + `std::remove_if` con `bool noPositivo(int x)`.
     2) Transforma los sobrevivientes multiplicándolos por `2` con `std::transform` hacia `std::vector<int> escalada` (`10, 20, 30`).
     3) Calcula la suma de `escalada` con `std::accumulate` e imprime `Elementos: 3 | Suma: 60`.
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <iterator>
#include <numeric>
#include <vector>

// Define predicado noPositivo y función duplicar

int main() {
    std::vector<int> serie{5, -2, 10, 0, 15};
    // 1) erase-remove_if  2) std::transform  3) std::accumulate
    return 0;
}
```
   - **expectedOutput**:
```text
Elementos: 3 | Suma: 60
```
   - **Validación**: `mustContain: [".erase(", "std::remove_if(", "std::transform(", "std::accumulate("]`.
   - **hint**: `serie.erase(std::remove_if(serie.begin(), serie.end(), noPositivo), serie.end());` deja `{5, 10, 15}`.

---

#### Examen de la Unidad 3: Contenedores y algoritmos STL

- **ID del examen**: `cpp-u3-exam`
- **Título**: Examen de la Unidad 3: Contenedores y algoritmos STL (`stl-contenedores-y-algoritmos`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 4 (`memoria-y-raii-cpp`)

##### Parte 1 — Teoría

1. **`cpp-u3-q1`** *(Tema: `std::vector` vs `std::array`)*
   - **Enunciado**: ¿Cuál es la diferencia fundamental al construir `std::vector<int> a(4);` frente a `std::vector<int> b{4};`?
   - **Opciones**:
     - `A`: Ambas crean un vector con un único elemento `4`.
     - `B`: `a` crea 4 elementos inicializados a `0`, mientras `b` crea 1 elemento con valor `4`.
     - `C`: `a` reserva en la pila y `b` en el heap.
     - `D`: `b{4}` es un error de compilación en C++17.
   - **Respuesta correcta**: `B`
   - **Explicación**: Con `std::vector`, el constructor `(n)` indica tamaño `n` inicializado por defecto, mientras la lista inicializadora `{4}` pasa los elementos explícitos.

2. **`cpp-u3-q2`** *(Tema: `std::map` vs `std::unordered_map`)*
   - **Enunciado**: ¿Por qué no debes iterar directamente un `std::unordered_map` cuando necesitas garantizar un orden exacto de salida?
   - **Opciones**:
     - `A`: Porque `std::unordered_map` no soporta `range-based for`.
     - `B`: Porque solo permite claves enteras.
     - `C`: Porque su almacenamiento por tabla *hash* no preserva orden de inserción ni orden alfabético garantizado.
     - `D`: Porque iterarlo borra automáticamente los elementos leídos.
   - **Respuesta correcta**: `C`
   - **Explicación**: Para salidas deterministas ordenadas por clave conviene usar `std::map` o copiar/ordenar las claves antes de imprimir.

3. **`cpp-u3-q3`** *(Tema: Lectura segura en mapas)*
   - **Enunciado**: ¿Qué ocurre si ejecutas `int x = puntuaciones["inexistente"];` sobre un `std::map<std::string, int>` no constante?
   - **Opciones**:
     - `A`: Inserta la clave `"inexistente"` con valor `0` y devuelve `0`.
     - `B`: Lanza `std::out_of_range` automáticamente.
     - `C`: Devuelve `-1` sin modificar el mapa.
     - `D`: Produce error de compilación.
   - **Respuesta correcta**: `A`
   - **Explicación**: `operator[]` en mapas busca o crea el elemento si falta; para consultar sin insertar se usa `.find()` o `.at()`.

4. **`cpp-u3-q4`** *(Tema: `std::accumulate`)*
   - **Enunciado**: ¿Qué detalle crítico debes vigilar al llamar a `std::accumulate(v.begin(), v.end(), semilla)` sobre un `std::vector<double>`?
   - **Opciones**:
     - `A`: Que el vector esté ordenado previamente con `std::sort`.
     - `B`: Que `semilla` sea `0.0` (tipo `double`) y no `0` (`int`), para evitar truncamiento de decimales.
     - `C`: Pasar `std::back_inserter(v)` como cuarto argumento.
     - `D`: Incluir `<algorithm>` en lugar de `<numeric>`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `std::accumulate` deduce el tipo del acumulador a partir del tercer argumento; `0` fuerza aritmética entera en cada suma.

5. **`cpp-u3-q5`** *(Tema: Idioma erase-remove)*
   - **Enunciado**: ¿Qué hace exactamente `std::remove(v.begin(), v.end(), 0)` por sí solo sobre un `std::vector<int>`?
   - **Opciones**:
     - `A`: Reduce inmediatamente `v.size()` liberando memoria.
     - `B`: Ordena los ceros al inicio del vector.
     - `C`: Lanza una excepción si hay más de un cero.
     - `D`: Desplaza los elementos distintos de `0` al principio y retorna el iterador al nuevo final lógico sin cambiar `.size()`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Los algoritmos STL operan sobre iteradores y no pueden cambiar el tamaño del contenedor; por eso se combinan con `v.erase(it, v.end())`.

##### Parte 2 — Práctica

1. **`cpp-u3-p1` — Consolidación de inventario con `std::map` y `<numeric>`**
   - **Habilidad evaluada**: Combinar `std::vector`, `std::map`, `.find()`, `std::accumulate` y salida determinista ordenada.
   - **Enunciado**: Tienes un vector de ventas `std::vector<std::string> ventas{"libro", "lapiz", "libro", "cuaderno", "libro", "lapiz"};`. Cuenta cuántas unidades se vendieron de cada producto usando un `std::map<std::string, int> resumen;`. Además, verifica con `.find("goma")` que `"goma"` no tuvo ventas (`Goma vendida: No`). Finalmente imprime cada entrada de `resumen` ordenada alfabéticamente (`<producto>: <cantidad>`) y suma los totales en un vector auxiliar o bucle para imprimir `Total unidades: 6`.
   - **initialCode**:
```cpp
#include <iostream>
#include <map>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> ventas{"libro", "lapiz", "libro", "cuaderno", "libro", "lapiz"};
    std::map<std::string, int> resumen;
    // Cuenta las ventas, consulta "goma" con .find() e imprime el reporte ordenado
    return 0;
}
```
   - **expectedOutput**:
```text
Goma vendida: No
cuaderno: 1
lapiz: 2
libro: 3
Total unidades: 6
```
   - **Validación**: `mustContain: ["std::map<std::string, int>", ".find(\"goma\")", "resumen.end()"]`.
   - **hint**: Recorre `ventas` haciendo `++resumen[item];` y luego consulta `resumen.find("goma") == resumen.end()`.

2. **`cpp-u3-p2` — Depuración y ranking de puntajes STL**
   - **Habilidad evaluada**: Integrar *erase-remove*, `std::sort` descendente, `std::transform` y `std::back_inserter`.
   - **Enunciado**: Dada `std::vector<int> puntajes{40, -10, 85, 0, 60, -5};`:
     1) Elimina todos los valores `<= 0` usando el idioma *erase-remove* (`esInvalido`).
     2) Ordena los puntajes válidos de mayor a menor con `std::sort(..., std::greater<int>{})`.
     3) Genera un vector `bonificados` sumando `5` a cada puntaje con `std::transform` y `std::back_inserter` (`90, 65, 45`).
     Imprime `Ranking: 90 65 45`.
   - **initialCode**:
```cpp
#include <algorithm>
#include <functional>
#include <iostream>
#include <iterator>
#include <vector>

// Define predicado esInvalido y función sumarBono

int main() {
    std::vector<int> puntajes{40, -10, 85, 0, 60, -5};
    // 1) erase-remove_if  2) sort descendente  3) transform +5
    return 0;
}
```
   - **expectedOutput**:
```text
Ranking: 90 65 45
```
   - **Validación**: `mustContain: [".erase(", "std::remove_if(", "std::sort(", "std::greater", "std::transform("]`.
   - **hint**: Ordena `puntajes` antes o después de aplicar `std::transform`; al imprimir `bonificados`, muestra `Ranking:` seguido de los 3 números separados por un espacio.

---

### Unidad 4: Gestión moderna de memoria y RAII (`memoria-y-raii-cpp`)

#### Lección U4-L01: Punteros crudos vs referencias en C++ moderno

- **Código**: `U4-L01`
- **Título**: Punteros crudos vs referencias en C++ moderno
- **previousTitles**: `["Obtener la dirección de una variable", "Direcciones de Memoria", "Declarar e inicializar un puntero", "Introducción a los Punteros", "Modificar un valor mediante un puntero", "Desreferenciando Punteros", "Avanzar por un arreglo con un puntero", "Jefe: Aritmética de Punteros"]`
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: Examen U3

**Objetivo pedagógico y Contexto práctico**:
Comprender qué son los punteros crudos (`T*`), qué papel cumple `nullptr` y en qué se diferencian de las referencias (`T&`). En C++17 moderno, los punteros crudos **no deben poseer memoria** (sin `new`/`delete` manuales); solo sirven como observadores opcionales que pueden reasignarse o valer `nullptr`, mientras las referencias garantizan un objeto válido sin nulidad.

**Teoría detallada**:
Una variable vive en una dirección específica de memoria obtenible con el operador dirección `&` (`&x`). Un **puntero crudo** (`int* p = &x;`) es una variable cuya carga útil es esa dirección, y al aplicar el operador de desreferencia `*p` accedemos al objeto apuntado (para leerlo o modificarlo).

A diferencia de una referencia (`int& r = x;`), un puntero:
1. Puede no apuntar a ningún objeto usando el literal tipado **`nullptr`** (nunca uses `NULL` ni `0` en C++ moderno).
2. Puede reasignarse para apuntar a otra variable distinta más adelante (`p = &y;`).
3. Requiere comprobación explícita `if (p != nullptr)` antes de desreferenciar `*p`, porque desreferenciar un puntero nulo o colgante (*dangling*) produce comportamiento indefinido.

En C++17 moderno la regla de oro es clara: **usa referencias por defecto** cuando un parámetro siempre existe; usa punteros crudos **únicamente como vista no propietaria opcional** (`nullptr` significa "ausente") y jamás para asumir responsabilidad de liberar memoria.

**Comparación / Errores comunes**:
- **Referencia (`T&`) vs Puntero (`T*`)**: la referencia nunca puede ser nula, debe inicializarse al declararse y no puede reasignarse a otro objeto; el puntero puede ser `nullptr` y cambiar de objetivo.
- **`nullptr` vs `NULL` / `0`**: `NULL` en C++ suele expandirse a `0` entero generando ambigüedades en sobrecargas; `nullptr` tiene tipo propio `std::nullptr_t`.
- **Error común**: devolver la dirección o referencia de una variable local al salir de una función; esa variable se destruye al retornar y el puntero queda colgando.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Puntero inicializado con `&`**: `int a{10}; int* p{&a};` guarda la ubicación de `a` en `p`.
2. **Paso 2 — Desreferencia (`*p`)**: `*p = 25;` escribe `25` directamente en `a`.
3. **Paso 3 — Reasignación y nulidad**: `p = nullptr;` desvincula `p` de forma explícita y segura.
4. **Paso 4 — Guardia obligatoria**: `if (p != nullptr)` evita leer `*p` cuando no apunta a un objeto vivo.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Puntero observador opcional con `nullptr` y comprobación previa*
```cpp
#include <iostream>

void imprimirSiExiste(const int* ptr) {
    if (ptr != nullptr) {
        std::cout << "Valor observado: " << *ptr << '\n';
    } else {
        std::cout << "Sin valor asignado\n";
    }
}

int main() {
    int lectura{42};
    const int* observador{nullptr};
    imprimirSiExiste(observador);

    observador = &lectura;
    imprimirSiExiste(observador);
    return 0;
}
```
- `expectedOutput`:
```text
Sin valor asignado
Valor observado: 42
```

2. *Reasignar puntero frente a referencia fija y modificar por `*ptr`*
```cpp
#include <iostream>

int main() {
    int primero{10};
    int segundo{20};

    int& ref = primero;
    int* ptr = &primero;

    ref += 5;       // modifica primero -> 15
    ptr = &segundo; // reasigna ptr a segundo
    *ptr += 8;      // modifica segundo -> 28

    std::cout << "primero=" << primero << " segundo=" << segundo << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
primero=15 segundo=28
```

**Ejercicios prácticos**:

1. **`cpp-u4-l1-ex1` — Declarar, comprobar `nullptr` y leer con `*`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Inicializar un puntero en `nullptr`, asignarle `&variable` y desreferenciarlo de forma segura.
   - **Enunciado**: Declara `int energia{80};` y `int* ptr{nullptr};`. Asigna `&energia` a `ptr`, verifica `if (ptr != nullptr)` e imprime `Energía: 80`.
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    int energia{80};
    int* ptr{nullptr};
    // Asigna &energia, verifica != nullptr e imprime Energía: 80
    return 0;
}
```
   - **expectedOutput**:
```text
Energía: 80
```
   - **Validación**: `mustContain: ["&energia", "nullptr", "*ptr"]`.
   - **hint**: Escribe `ptr = &energia; if (ptr != nullptr) { std::cout << "Energía: " << *ptr << '\n'; }`.

2. **`cpp-u4-l1-ex2` — Seleccionar el mayor mediante puntero no propietario** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Devolver un `const int*` observador sobre elementos válidos y reasignar un puntero.
   - **Enunciado**: Escribe `const int* buscarObjetivo(const int* arreglo, std::size_t tam, int objetivo)` que recorra usando `arreglo[i]` y devuelva `&arreglo[i]` si coincide, o `nullptr` si no existe. Pruébala sobre `{14, 27, 35}` buscando `27` y `99`. Imprime:
     `Encontrado: 27`
     `No encontrado`
   - **initialCode**:
```cpp
#include <cstddef>
#include <iostream>

// Define const int* buscarObjetivo(...)

int main() {
    int datos[]{14, 27, 35};
    // Busca 27 y luego 99, validando nullptr antes de desreferenciar
    return 0;
}
```
   - **expectedOutput**:
```text
Encontrado: 27
No encontrado
```
   - **Validación**: `mustContain: ["nullptr", "return &", "!= nullptr"]`.
   - **hint**: Recorre con `for (std::size_t i{0}; i < tam; ++i)` y en `main` comprueba `if (auto* res = buscarObjetivo(datos, 3, 27); res != nullptr)`.

3. **`cpp-u4-l1-ex3` — Reparar desreferencia de puntero nulo y usar `nullptr`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Prevenir un fallo crítico por desreferenciar `nullptr` y reemplazar `NULL` heredado.
   - **Enunciado**: El programa siguiente inicializa `p` con `NULL` y hace `*p = 5;` sin validar si apunta a un objeto, lo que causa un fallo en ejecución. Cambia `NULL` a `nullptr`, agrega un chequeo `if (p != nullptr)` antes de imprimir o escribir, y luego apunta `p` a `numero` para establecerlo en `5`. Salida esperada:
     `Puntero nulo omitido`
     `Valor final: 5`
   - **initialCode**:
```cpp
#include <iostream>

int main() {
    int numero{0};
    int* p = NULL;
    *p = 5;
    std::cout << "Valor final: " << numero << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Puntero nulo omitido
Valor final: 5
```
   - **Validación**: `mustContain: ["nullptr", "if (p != nullptr)"]`, `mustNotContain: ["NULL"]`.
   - **hint**: Primero verifica `if (p != nullptr) { *p = 5; } else { std::cout << "Puntero nulo omitido\n"; }`, después haz `p = &numero; *p = 5;` e imprime `Valor final: 5`.

4. **`cpp-u4-l1-ex4` — Modificación por referencia vs vista opcional por puntero** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Distinguir cuándo usar `T&` (obligatorio) y cuándo `T*` (opcional `nullptr`).
   - **Enunciado**: Implementa `void registrarLectura(int nuevo_valor, int& acumulado, int* maximo_opcional)` que siempre sume `nuevo_valor` a `acumulado`, y solo si `maximo_opcional != nullptr` actualice `*maximo_opcional` cuando `nuevo_valor > *maximo_opcional`. Con `int suma{0};` e `int max_val{10};`, llama `registrarLectura(7, suma, nullptr);` y luego `registrarLectura(18, suma, &max_val);`. Imprime `Suma: 25 | Max: 18`.
   - **initialCode**:
```cpp
#include <iostream>

// Implementa registrarLectura combinando int& e int* opcional

int main() {
    int suma{0};
    int max_val{10};
    // Llama con nullptr y luego con &max_val
    return 0;
}
```
   - **expectedOutput**:
```text
Suma: 25 | Max: 18
```
   - **Validación**: `mustContain: ["int& acumulado", "int* maximo_opcional", "!= nullptr"]`.
   - **hint**: Dentro de `registrarLectura`, haz `acumulado += nuevo_valor;` y `if (maximo_opcional != nullptr && nuevo_valor > *maximo_opcional) { *maximo_opcional = nuevo_valor; }`.

---

#### Lección U4-L02: El principio RAII y destructores deterministas

- **Código**: `U4-L02`
- **Título**: El principio RAII y destructores deterministas
- **previousTitles**: `["Liberar memoria dinámica con delete", "Jefe: Prueba de Fuga de Memoria"]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U4-L01`

**Objetivo pedagógico y Contexto práctico**:
Comprender **RAII** (*Resource Acquisition Is Initialization*), el pilar fundamental de la seguridad de memoria y recursos en C++: adquirir un recurso en el constructor y liberarlo automáticamente en el destructor `~Clase()` al salir de un bloque `{ }`. Este mecanismo garantiza cero fugas aunque existan múltiples `return` tempranos o excepciones, y es el fundamento sobre el que operan `std::vector`, `std::string` y los punteros inteligentes.

**Teoría detallada**:
En lenguajes con `new` y `delete` manuales, cualquier `return` anticipado o ruta alternativa de error antes del `delete` produce una **fuga de memoria** (*memory leak*). En lugar de confiar en la disciplina humana para recordar liberar recursos manualmente, C++ vincula la vida de los recursos al **alcance** (*scope*) de un objeto en la pila (*stack*).

El patrón **RAII** sigue dos reglas simples:
1. El **constructor** adquiere el recurso (memoria, archivo, candado o búfer) dejando el objeto en estado válido.
2. El **destructor** (`~NombreClase()`) libera ese recurso de forma **determinista** exactamente cuando el objeto sale de las llaves `{ }` donde fue creado, sin esperar a ningún recolector de basura.

Si una clase gestiona un recurso crudo internamente (para entender cómo funcionan internamente los contenedores), conviene también deshabilitar la copia accidental con `= delete` en el constructor de copia y operador de asignación (evitando doble liberación o *double free*) hasta aprender semántica de movimiento o usar directamente punteros inteligentes.

**Comparación / Errores comunes**:
- **Gestión manual (`new`/`delete`) vs RAII**: con `delete` manual, olvidar una rama de salida fuga el recurso; con RAII el compilador inserta la llamada a `~Clase()` en *todas* las salidas del bloque.
- **Destructor en C++ vs Garbage Collector**: en C++ la destrucción ocurre en un instante exacto y predecible al cerrar la llave `}` (orden inverso a la construcción), permitiendo liberar memoria, archivos o bloqueos sin demora.
- **Error común (*double free*)**: copiar un objeto RAII simple que contiene un puntero crudo sin prohibir la copia (`= delete`) ni implementar copia profunda hace que dos destructores intenten liberar el mismo bloque.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Entrada al bloque `{ }`**: Se construye `Recurso r{"Red"};` adquiriendo el recurso en su constructor.
2. **Paso 2 — Uso seguro**: Mientras `r` está vivo dentro del bloque, el recurso permanece disponible.
3. **Paso 3 — Salida del alcance (`}` / `return`)**: Antes de abandonar el ámbito, C++ invoca automáticamente `~Recurso()`.
4. **Paso 4 — Orden LIFO**: Si construiste `A` y luego `B`, al cerrar el bloque se destruye primero `~B()` y después `~A()`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Ciclo de vida determinista con alcance `{ }` y orden inverso*
```cpp
#include <iostream>
#include <string>

class TrazaAlcance {
    std::string nombre_;
public:
    explicit TrazaAlcance(std::string nombre) : nombre_(nombre) {
        std::cout << "+ Adquirido: " << nombre_ << '\n';
    }
    ~TrazaAlcance() {
        std::cout << "- Liberado: " << nombre_ << '\n';
    }
};

int main() {
    TrazaAlcance externo{"Principal"};
    {
        TrazaAlcance interno{"Temporal"};
        std::cout << "  Dentro del bloque\n";
    }
    std::cout << "Fuera del bloque interno\n";
    return 0;
}
```
- `expectedOutput`:
```text
+ Adquirido: Principal
+ Adquirido: Temporal
  Dentro del bloque
- Liberado: Temporal
Fuera del bloque interno
- Liberado: Principal
```

2. *Envoltorio RAII seguro sobre arreglo dinámico (sin fugas en `return` temprano)*
```cpp
#include <cstddef>
#include <iostream>

class BufferEnteros {
    int* datos_;
    std::size_t tam_;
public:
    explicit BufferEnteros(std::size_t tam) : datos_(new int[tam]{}), tam_(tam) {}
    ~BufferEnteros() {
        delete[] datos_;
        std::cout << "Buffer liberado (" << tam_ << ")\n";
    }
    BufferEnteros(const BufferEnteros&) = delete;
    BufferEnteros& operator=(const BufferEnteros&) = delete;

    void fijar(std::size_t i, int v) { datos_[i] = v; }
    int obtener(std::size_t i) const { return datos_[i]; }
};

void procesar(bool salir_antes) {
    BufferEnteros buf(3);
    buf.fijar(0, 77);
    if (salir_antes) {
        std::cout << "Salida temprana: " << buf.obtener(0) << '\n';
        return;
    }
    std::cout << "Salida normal\n";
}

int main() {
    procesar(true);
    return 0;
}
```
- `expectedOutput`:
```text
Salida temprana: 77
Buffer liberado (3)
```

**Ejercicios prácticos**:

1. **`cpp-u4-l2-ex1` — Destructor automático al cerrar alcance** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Implementar un constructor y destructor `~Clase()` que tracen adquisición y liberación.
   - **Enunciado**: Completa la clase `Sesion` añadiendo un destructor `~Sesion()` que imprima `Sesión cerrada`. En `main`, crea un bloque `{ }` con `Sesion s;` e imprime `Trabajando` dentro del bloque y `Fin` fuera de él.
   - **initialCode**:
```cpp
#include <iostream>

class Sesion {
public:
    Sesion() { std::cout << "Sesión abierta\n"; }
    // Añade ~Sesion()
};

int main() {
    {
        Sesion s;
        std::cout << "Trabajando\n";
    }
    std::cout << "Fin\n";
    return 0;
}
```
   - **expectedOutput**:
```text
Sesión abierta
Trabajando
Sesión cerrada
Fin
```
   - **Validación**: `mustContain: ["~Sesion()", "Sesión cerrada"]`.
   - **hint**: Define `~Sesion() { std::cout << "Sesión cerrada\n"; }` dentro de `public:` en `Sesion`.

2. **`cpp-u4-l2-ex2` — Orden LIFO de destrucción entre dos recursos** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Predecir y estructurar el orden inverso de destrucción en objetos locales.
   - **Enunciado**: Usa la clase `Guardia` provista y crea dos instancias en `main`: primero `"Base"` y luego `"Red"` dentro de un bloque `{ }` para que se destruyan en orden inverso antes de imprimir `Todo limpio`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

class Guardia {
    std::string id_;
public:
    explicit Guardia(std::string id) : id_(id) { std::cout << "Init " << id_ << '\n'; }
    ~Guardia() { std::cout << "Free " << id_ << '\n'; }
};

int main() {
    // Crea el bloque con Guardia g1("Base") y Guardia g2("Red")
    std::cout << "Todo limpio\n";
    return 0;
}
```
   - **expectedOutput**:
```text
Init Base
Init Red
Free Red
Free Base
Todo limpio
```
   - **Validación**: `mustContain: ["\"Base\"", "\"Red\"", "{"]`.
   - **hint**: Abre llaves `{ Guardia g1("Base"); Guardia g2("Red"); }` justo antes de `std::cout << "Todo limpio\n";`.

3. **`cpp-u4-l2-ex3` — Reparar fuga por `return` temprano usando RAII** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reemplazar un par `new`/`delete` frágil por un envoltorio RAII con destructor y copia deshabilitada.
   - **Enunciado**: En `verificar(bool falla)`, cuando `falla` es `true`, el `return` temprano salta el `delete` final provocando una fuga. Crea una clase `CajaEntera` (con constructor `new int(v)`, destructor `delete ptr_` que imprima `Recurso liberado`, `= delete` en copia y método `int valor() const`) y úsala en `verificar(true)` para imprimir:
     `Error detectado: 99`
     `Recurso liberado`
   - **initialCode**:
```cpp
#include <iostream>

// Define la clase RAII CajaEntera (sin fugas y con copia = delete)

void verificar(bool falla) {
    int* raw = new int(99);
    if (falla) {
        std::cout << "Error detectado: " << *raw << '\n';
        return; // Fuga: nunca llega a delete raw
    }
    delete raw;
}

int main() {
    verificar(true);
    return 0;
}
```
   - **expectedOutput**:
```text
Error detectado: 99
Recurso liberado
```
   - **Validación**: `mustContain: ["~CajaEntera()", "delete", "= delete"]`.
   - **hint**: Reemplaza `int* raw = new int(99);` dentro de `verificar` por `CajaEntera caja(99);` y usa `caja.valor()`.

4. **`cpp-u4-l2-ex4` — Contador de instancias vivas con RAII** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar miembro `static` de conteo con constructor y destructor RAII en bloques anidados.
   - **Enunciado**: Completa `Rastreador`: su constructor incrementa el contador estático `activos` (`inline static int activos{0};` en C++17) y su destructor lo decrementa. En `main`, crea `Rastreador r1;`, abre un bloque `{ Rastreador r2; std::cout << "En bloque: " << Rastreador::activos << '\n'; }` y tras cerrar el bloque imprime `Tras bloque: ` seguido de `Rastreador::activos`.
   - **initialCode**:
```cpp
#include <iostream>

class Rastreador {
public:
    inline static int activos{0};
    // Implementa constructor y destructor actualizando activos
};

int main() {
    // Crea r1, bloque interno con r2, e imprime ambos conteos
    return 0;
}
```
   - **expectedOutput**:
```text
En bloque: 2
Tras bloque: 1
```
   - **Validación**: `mustContain: ["Rastreador()", "~Rastreador()", "++activos", "--activos"]`.
   - **hint**: `Rastreador() { ++activos; }` y `~Rastreador() { --activos; }`.

---

#### Lección U4-L03: Propiedad única con `std::unique_ptr`

- **Código**: `U4-L03`
- **Título**: Propiedad única con `std::unique_ptr`
- **previousTitles**: `["Reservar un arreglo con unique_ptr", "Jefe: La Anulación Definitiva"]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U4-L02`

**Objetivo pedagógico y Contexto práctico**:
Administrar memoria dinámica de forma exclusiva y automática con `std::unique_ptr` (`<memory>`), creándolo con `std::make_unique` y transfiriendo la propiedad explícitamente mediante `std::move`, desterrando por completo `new` y `delete` del código de aplicación. En estructuras dinámicas, fábricas de objetos y arreglos de tamaño decidido en ejecución, `std::unique_ptr` aporta cero sobrecarga frente a un puntero crudo y garantiza cero fugas.

**Teoría detallada**:
No necesitas escribir clases RAII manuales cada vez que necesites memoria en el *heap*. La biblioteca estándar `<memory>` proporciona **`std::unique_ptr<T>`**, un puntero inteligente que posee en exclusiva un objeto dinámico y lo destruye automáticamente cuando sale de alcance.

En C++17 moderno:
- **Creación segura**: usa siempre **`std::make_unique<T>(args...)`** (o `std::make_unique<T[]>(n)` para arreglos). Nunca mezcles `new` directo en el código cotidiano.
- **Acceso**: se usa exactamente igual que un puntero normal (`*ptr`, `ptr->miembro`) y puede comprobarse con `if (ptr)` o `if (ptr != nullptr)`. Para leer sin transferir propiedad puedes obtener un puntero observador con `.get()`.
- **Propiedad única**: un `std::unique_ptr` **no se puede copiar** (`auto p2 = p1;` falla al compilar), evitando que dos dueños liberen el mismo recurso.
- **Transferencia explícita**: para ceder la propiedad a otra variable, vector o función se usa **`std::move(p1)`** (`<utility>`). Tras mover, `p1` queda automáticamente en `nullptr`.

**Comparación / Errores comunes**:
- **`std::make_unique` vs `std::unique_ptr<T>(new T)`**: `make_unique` es más conciso, no repite el tipo `T` y protege ante posibles fugas si se evalúan varios argumentos en una misma llamada.
- **Copiar vs mover**: intentar `std::unique_ptr<int> b = a;` produce error de compilación; debes escribir `std::unique_ptr<int> b = std::move(a);`.
- **Error común**: volver a desreferenciar `*a` después de haber hecho `b = std::move(a);` — `a` ahora es `nullptr`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Creación con `make_unique`**: `auto p1 = std::make_unique<int>(50);` crea el entero `50` en el heap y `p1` es su único dueño.
2. **Paso 2 — Bloqueo de copia**: Intentar `auto p2 = p1;` es rechazado por el compilador.
3. **Paso 3 — Transferencia con `std::move`**: `auto p2 = std::move(p1);` entrega el recurso a `p2` y deja `p1 == nullptr`.
4. **Paso 4 — Destrucción automática**: Al salir `p2` de su alcance, el entero `50` se libera sin escribir `delete`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`std::make_unique`, transferencia con `std::move` y verificación de `nullptr`*
```cpp
#include <iostream>
#include <memory>
#include <utility>

int main() {
    auto p1 = std::make_unique<int>(42);
    std::cout << "p1: " << *p1 << '\n';

    auto p2 = std::move(p1);
    std::cout << "p1 es nulo: " << std::boolalpha << (p1 == nullptr) << '\n';
    std::cout << "p2: " << *p2 << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
p1: 42
p1 es nulo: true
p2: 42
```

2. *Arreglo dinámico seguro con `std::make_unique<int[]>(n)` y paso a función*
```cpp
#include <iostream>
#include <memory>
#include <utility>

void mostrarDato(std::unique_ptr<int> recurso) {
    if (recurso) {
        std::cout << "Recibido: " << *recurso << '\n';
    }
} // aquí recurso se libera automáticamente

int main() {
    auto arr = std::make_unique<int[]>(3);
    arr[0] = 10;
    arr[1] = 20;
    arr[2] = 30;
    std::cout << "arr[1]: " << arr[1] << '\n';

    auto valor = std::make_unique<int>(99);
    mostrarDato(std::move(valor));
    return 0;
}
```
- `expectedOutput`:
```text
arr[1]: 20
Recibido: 99
```

**Ejercicios prácticos**:

1. **`cpp-u4-l3-ex1` — Crear y leer con `std::make_unique`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Reservar un objeto con `std::make_unique` sin usar `new` ni `delete`.
   - **Enunciado**: Crea `auto numero = std::make_unique<int>(2025);` e imprime `Año: 2025`.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>

int main() {
    // Crea numero con std::make_unique<int>(2025) e imprime Año: 2025
    return 0;
}
```
   - **expectedOutput**:
```text
Año: 2025
```
   - **Validación**: `mustContain: ["std::make_unique<int>"]`, `mustNotContain: ["new ", "delete"]`.
   - **hint**: Desreferencia con `*numero` al imprimir.

2. **`cpp-u4-l3-ex2` — Arreglo dinámico con `std::make_unique<int[]>`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Gestionar un arreglo de tamaño decidido en ejecución mediante `std::unique_ptr<int[]>`.
   - **Enunciado**: Reserva con `std::make_unique<int[]>(3)` un arreglo `valores`, asigna `7`, `14` y `21` en sus posiciones e imprime la suma (`42`) sin usar `new[]` ni `delete[]`.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>

int main() {
    // Crea el arreglo dinámico de 3 enteros con std::make_unique<int[]>(3)
    return 0;
}
```
   - **expectedOutput**:
```text
42
```
   - **Validación**: `mustContain: ["std::make_unique<int[]>(3)"]`, `mustNotContain: ["new", "delete"]`.
   - **hint**: Accede normalmente con `valores[0] = 7; valores[1] = 14; valores[2] = 21;` y suma los tres.

3. **`cpp-u4-l3-ex3` — Reparar intento de copia y uso tras mover** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un intento inválido de copiar `std::unique_ptr` y proteger la lectura posterior al movimiento.
   - **Enunciado**: El código falla al compilar porque intenta copiar `origen` en `destino` y luego desreferencia `origen` sin comprobar si quedó nulo. Usa `std::move(origen)`, protege la impresión de `origen` comprobando `if (origen)` e imprime:
     `origen vacío`
     `destino: 150`
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>
#include <utility>

int main() {
    auto origen = std::make_unique<int>(150);
    auto destino = origen;
    std::cout << "origen: " << *origen << '\n';
    std::cout << "destino: " << *destino << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
origen vacío
destino: 150
```
   - **Validación**: `mustContain: ["std::move(origen)", "if (origen)"]`.
   - **hint**: Cambia `auto destino = origen;` por `auto destino = std::move(origen);` y en `if (origen) ... else std::cout << "origen vacío\n";`.

4. **`cpp-u4-l3-ex4` — Fábrica segura y colección de `std::unique_ptr`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Devolver `std::unique_ptr` desde una función fábrica y almacenarlos en un `std::vector`.
   - **Enunciado**: Define una función `std::unique_ptr<std::string> crearEtiqueta(const std::string& texto)` que devuelva `std::make_unique<std::string>("[" + texto + "]")`. En `main`, crea un `std::vector<std::unique_ptr<std::string>> lista;`, agrega las etiquetas `"A"` y `"B"` usando `push_back(crearEtiqueta(...))` y recórrelo con `for (const auto& item : lista)` para imprimir `[A]` y `[B]` en líneas separadas.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>
#include <string>
#include <vector>

// Define crearEtiqueta devolviendo std::unique_ptr<std::string>

int main() {
    std::vector<std::unique_ptr<std::string>> lista;
    // Agrega etiquetas "A" y "B" y recórrelas con const auto&
    return 0;
}
```
   - **expectedOutput**:
```text
[A]
[B]
```
   - **Validación**: `mustContain: ["std::unique_ptr<std::string>", "std::make_unique<std::string>", "const auto&"]`.
   - **hint**: `crearEtiqueta` retorna un temporal (rvalue), así que `lista.push_back(crearEtiqueta("A"));` mueve la propiedad automáticamente hacia el vector; imprime `*item`.

---

#### Lección U4-L04: Propiedad compartida con `std::shared_ptr` y `std::weak_ptr`

- **Código**: `U4-L04`
- **Título**: Propiedad compartida con `std::shared_ptr` y `std::weak_ptr`
- **previousTitles**: `[]` *(lección nueva sobre conteo de referencias y prevención de ciclos)*
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U4-L03`

**Objetivo pedagógico y Contexto práctico**:
Gestionar recursos con múltiples propietarios mediante `std::shared_ptr` (`std::make_shared`), observar el conteo de referencias con `.use_count()` y evitar fugas por referencias cíclicas usando observadores `std::weak_ptr` con `.lock()`. En cachés compartidas, grafos o árboles donde nodos padres e hijos se referencian mutuamente, distinguir propiedad compartida de observación débil es indispensable.

**Teoría detallada**:
Cuando un único dueño no basta porque varias estructuras independientes comparten el mismo recurso y no sabemos cuál terminará primero, C++17 ofrece **`std::shared_ptr<T>`** (`<memory>`). A diferencia de `unique_ptr`, `shared_ptr` mantiene un bloque de control con un **contador de referencias** (`.use_count()`): cada copia incrementa el contador en `1`, cada destrucción o `.reset()` lo decrementa, y solo cuando llega a `0` se destruye el objeto gestionado.

Siempre que sea posible créalo con **`std::make_shared<T>(args...)`**: realiza una única asignación de memoria para el objeto y el contador de control, siendo más rápido y seguro que `shared_ptr<T>(new T)`.

El riesgo de `shared_ptr` son los **ciclos de referencia**: si el objeto `A` guarda un `shared_ptr` a `B` y `B` guarda un `shared_ptr` a `A`, ninguno llegará jamás a `use_count() == 0` aunque salgan de alcance. Para romper ciclos usamos **`std::weak_ptr<T>`**, que observa el recurso sin incrementar el conteo fuerte. Como el recurso podría haberse destruido mientras tanto, nunca se desreferencia directamente: se llama a **`.lock()`**, que devuelve un `std::shared_ptr<T>` temporal (válido si aún existe o `nullptr` si ya expiró).

**Comparación / Errores comunes**:
- **`unique_ptr` vs `shared_ptr` vs `weak_ptr`**: empieza siempre con `std::unique_ptr`; pasa a `std::shared_ptr` solo cuando exista propiedad genuinamente compartida; usa `std::weak_ptr` para observar un `shared_ptr` sin retenerlo vivo ni formar ciclos.
- **Error común**: construir dos `shared_ptr` independientes a partir del mismo puntero crudo (`shared_ptr<int> a(raw); shared_ptr<int> b(raw);`) crea dos contadores distintos y produce doble liberación; siempre copia el `shared_ptr` existente o usa `make_shared`.
- **Error común**: intentar leer `*weak` directamente; `weak_ptr` exige `if (auto sp = weak.lock())` para asegurar que el objeto sigue vivo durante su uso.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `make_shared`**: `auto a = std::make_shared<int>(10);` fija `use_count() == 1`.
2. **Paso 2 — Copia compartida**: `auto b = a;` eleva `use_count()` a `2`; ambos apuntan al mismo entero.
3. **Paso 3 — Observación con `weak_ptr`**: `std::weak_ptr<int> w = a;` mantiene `use_count()` en `2` sin aumentar la propiedad fuerte.
4. **Paso 4 — `.lock()` y expiración**: Al reiniciar `a.reset(); b.reset();`, el contador cae a `0`, el entero muere y `w.lock()` devuelve `nullptr` (`w.expired() == true`).

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Conteo de referencias con `std::make_shared` y bloques de alcance*
```cpp
#include <iostream>
#include <memory>

int main() {
    auto principal = std::make_shared<int>(500);
    std::cout << "Conteo inicial: " << principal.use_count() << '\n';

    {
        auto copia = principal;
        std::cout << "Dentro del bloque: " << principal.use_count() << '\n';
        *copia += 50;
    }

    std::cout << "Tras salir del bloque: " << principal.use_count() << '\n';
    std::cout << "Valor compartido: " << *principal << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Conteo inicial: 1
Dentro del bloque: 2
Tras salir del bloque: 1
Valor compartido: 550
```

2. *`std::weak_ptr` y `.lock()` antes y después de liberar los `shared_ptr`*
```cpp
#include <iostream>
#include <memory>
#include <string>

int main() {
    std::weak_ptr<std::string> observador;

    {
        auto recurso = std::make_shared<std::string>("Activo");
        observador = recurso;
        if (auto vivo = observador.lock()) {
            std::cout << "Vivo: " << *vivo << " (conteo=" << vivo.use_count() << ")\n";
        }
    }

    if (observador.lock() == nullptr) {
        std::cout << "Expirado: " << std::boolalpha << observador.expired() << '\n';
    }
    return 0;
}
```
- `expectedOutput`:
```text
Vivo: Activo (conteo=2)
Expirado: true
```

**Ejercicios prácticos**:

1. **`cpp-u4-l4-ex1` — Compartir propiedad con `std::make_shared`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Crear un `std::shared_ptr`, copiarlo y observar `.use_count()`.
   - **Enunciado**: Crea `auto sp1 = std::make_shared<int>(30);`, copia `sp1` en `sp2` e imprime `Conteo: 2 | Valor: 30`.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>

int main() {
    // Crea sp1 con make_shared<int>(30), cópialo en sp2 y muestra use_count() y *sp2
    return 0;
}
```
   - **expectedOutput**:
```text
Conteo: 2 | Valor: 30
```
   - **Validación**: `mustContain: ["std::make_shared<int>", ".use_count()"]`.
   - **hint**: `auto sp2 = sp1;` aumenta `sp1.use_count()` de `1` a `2`.

2. **`cpp-u4-l4-ex2` — Observar con `std::weak_ptr` y `.lock()`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `std::weak_ptr` sin incrementar `use_count()` y promoverlo temporalmente con `.lock()`.
   - **Enunciado**: Dada `auto config = std::make_shared<std::string>("Prod");`, crea `std::weak_ptr<std::string> vista = config;`. Imprime primero `Fuerte: 1`, luego usa `if (auto temp = vista.lock())` para imprimir `Leído: Prod`, y tras llamar `config.reset();`, verifica `vista.expired()` imprimiendo `Expirado: true`.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>
#include <string>

int main() {
    auto config = std::make_shared<std::string>("Prod");
    // Crea weak_ptr vista, imprime Fuerte: 1, lee con lock(), haz reset() y verifica expired()
    return 0;
}
```
   - **expectedOutput**:
```text
Fuerte: 1
Leído: Prod
Expirado: true
```
   - **Validación**: `mustContain: ["std::weak_ptr<std::string>", ".lock()", ".reset()", ".expired()"]`.
   - **hint**: Recuerda usar `std::boolalpha` antes de `vista.expired()`.

3. **`cpp-u4-l4-ex3` — Romper un ciclo de referencias entre nodos** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar un ciclo `shared_ptr` ↔ `shared_ptr` que impide destruir objetos y romperlo con `std::weak_ptr`.
   - **Enunciado**: En este código `Padre` e `Hijo` se apuntan mutuamente con `std::shared_ptr`, creando un ciclo que impide ejecutar los destructores `~Padre()` y `~Hijo()`. Cambia el enlace `Hijo::padre` a `std::weak_ptr<Padre>` para que ambos objetos se destruyan al salir del bloque interno e impriman:
     `Hijo destruido`
     `Padre destruido`
     `Fin`
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>

struct Hijo;

struct Padre {
    std::shared_ptr<Hijo> hijo;
    ~Padre() { std::cout << "Padre destruido\n"; }
};

struct Hijo {
    std::shared_ptr<Padre> padre;
    ~Hijo() { std::cout << "Hijo destruido\n"; }
};

int main() {
    {
        auto p = std::make_shared<Padre>();
        auto h = std::make_shared<Hijo>();
        p->hijo = h;
        h->padre = p;
    }
    std::cout << "Fin\n";
    return 0;
}
```
   - **expectedOutput**:
```text
Hijo destruido
Padre destruido
Fin
```
   - **Validación**: `mustContain: ["std::weak_ptr<Padre>"]`.
   - **hint**: Cambia únicamente `std::shared_ptr<Padre> padre;` dentro de `struct Hijo` por `std::weak_ptr<Padre> padre;`.

4. **`cpp-u4-l4-ex4` — Caché ligera con `std::map` de `std::weak_ptr`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `std::shared_ptr`, `std::weak_ptr`, `std::map` y `.lock()` para verificar disponibilidad de recursos.
   - **Enunciado**: Crea `std::map<std::string, std::weak_ptr<int>> cache;` y `auto activo = std::make_shared<int>(77);`. Guarda `cache["a"] = activo;` y, dentro de un bloque temporal `{ auto temp = std::make_shared<int>(88); cache["b"] = temp; }`, deja que `"b"` expire. Escribe `void consultar(const std::map<std::string, std::weak_ptr<int>>& c, const std::string& k)` que imprima `<k>: <valor>` si `.lock()` es válido o `<k>: expirado` en otro caso. Consulta `"a"` y `"b"`.
   - **initialCode**:
```cpp
#include <iostream>
#include <map>
#include <memory>
#include <string>

// Define consultar usando .find() y .lock()

int main() {
    std::map<std::string, std::weak_ptr<int>> cache;
    auto activo = std::make_shared<int>(77);
    cache["a"] = activo;
    {
        auto temp = std::make_shared<int>(88);
        cache["b"] = temp;
    }
    consultar(cache, "a");
    consultar(cache, "b");
    return 0;
}
```
   - **expectedOutput**:
```text
a: 77
b: expirado
```
   - **Validación**: `mustContain: ["std::weak_ptr<int>", ".find(", ".lock()"]`.
   - **hint**: Dentro de `consultar`, si `auto it = c.find(k); it != c.end()`, llama `if (auto sp = it->second.lock())` para imprimir `*sp`.

---

#### Examen de la Unidad 4: Gestión moderna de memoria y RAII

- **ID del examen**: `cpp-u4-exam`
- **Título**: Examen de la Unidad 4: Gestión moderna de memoria y RAII (`memoria-y-raii-cpp`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 5 (`poo-en-cpp`)

##### Parte 1 — Teoría

1. **`cpp-u4-q1`** *(Tema: Punteros crudos vs referencias)*
   - **Enunciado**: En C++17 moderno, ¿cuál es el uso apropiado de un puntero crudo `T*` frente a una referencia `T&`?
   - **Opciones**:
     - `A`: Para poseer siempre memoria reservada con `new` y liberarla al final de `main`.
     - `B`: Como observador opcional no propietario que puede valer `nullptr` o reasignarse a otro objeto vivo.
     - `C`: Porque las referencias no pueden pasarse a funciones.
     - `D`: Porque un puntero crudo se libera automáticamente al salir del alcance.
   - **Respuesta correcta**: `B`
   - **Explicación**: La propiedad debe recaer en valores, contenedores o punteros inteligentes; los punteros crudos quedan únicamente como vistas no propietarias opcionales.

2. **`cpp-u4-q2`** *(Tema: Principio RAII)*
   - **Enunciado**: ¿Qué garantiza el principio RAII cuando un objeto dueño de un recurso sale de alcance por un `return` temprano o una excepción?
   - **Opciones**:
     - `A`: Que el destructor del objeto se ejecuta de forma determinista liberando el recurso adquirido.
     - `B`: Que el sistema operativo reinicia las variables locales en `0`.
     - `C`: Que un recolector de basura en segundo plano lo liberará minutos después.
     - `D`: Que el recurso pasa a convertirse automáticamente en `std::shared_ptr`.
   - **Respuesta correcta**: `A`
   - **Explicación**: C++ invoca los destructores de todos los objetos locales en el orden inverso de su construcción al abandonar el bloque, sin importar la ruta de salida.

3. **`cpp-u4-q3`** *(Tema: `std::unique_ptr`)*
   - **Enunciado**: ¿Qué ocurre tras ejecutar la segunda línea?
   - **codeSnippet**:
```cpp
auto p1 = std::make_unique<int>(10);
auto p2 = std::move(p1);
```
   - **Opciones**:
     - `A`: Ambos `p1` y `p2` apuntan a `10` y comparten la propiedad.
     - `B`: Falla la compilación porque `unique_ptr` tampoco se puede mover.
     - `C`: `p2` pasa a ser el único dueño de `10` y `p1` queda automáticamente en `nullptr`.
     - `D`: Se crea una copia profunda de `10` en otro bloque del heap.
   - **Respuesta correcta**: `C`
   - **Explicación**: `std::unique_ptr` prohíbe la copia pero soporta transferencia de propiedad vía `std::move`, dejando el puntero origen en `nullptr`.

4. **`cpp-u4-q4`** *(Tema: `std::shared_ptr`)*
   - **Enunciado**: ¿Por qué se prefiere `std::make_shared<T>(...)` frente a `std::shared_ptr<T>(new T(...))`?
   - **Opciones**:
     - `A`: Porque `make_shared` convierte el objeto en `unique_ptr`.
     - `B`: Porque `make_shared` impide hacer copias posteriores.
     - `C`: Porque `make_shared` no usa contador de referencias.
     - `D`: Porque realiza una única reserva de memoria para el objeto y el bloque de control, evitando fugas intermedias y mejorando localidad de caché.
   - **Respuesta correcta**: `D`
   - **Explicación**: Separar `new T` y el bloque de control de `shared_ptr` exige dos asignaciones dinámicas; `make_shared` las unifica.

5. **`cpp-u4-q5`** *(Tema: `std::weak_ptr`)*
   - **Enunciado**: ¿Cómo se accede de forma segura al valor observado por un `std::weak_ptr<int> w`?
   - **Opciones**:
     - `A`: Llamando a `w.lock()` para obtener un `std::shared_ptr<int>` temporal y comprobando que no sea nulo.
     - `B`: Desreferenciando directamente `*w`.
     - `C`: Llamando a `w.release()`.
     - `D`: Convirtiéndolo con `static_cast<int*>(w)`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `.lock()` verifica atómicamente si el objeto aún existe; si sigue vivo incrementa temporalmente el conteo fuerte asegurando que no se destruya mientras lo usas.

##### Parte 2 — Práctica

1. **`cpp-u4-p1` — Ciclo de vida RAII y transferencia de propiedad**
   - **Habilidad evaluada**: Combinar una clase con destructor trazable, `std::make_unique`, `std::vector<std::unique_ptr<T>>` y `std::move`.
   - **Enunciado**: Define una clase `Tarea` que guarde `std::string nombre_` (constructor `explicit`) y cuyo destructor imprima `Cerrada: <nombre_>`. En `main`, crea `auto t1 = std::make_unique<Tarea>("Compilar");`, transfiérela con `std::move` a un `std::vector<std::unique_ptr<Tarea>> cola;` dentro de un bloque `{ }`, y agrega además `std::make_unique<Tarea>("Probar")`. Fuera del bloque imprime `Cola finalizada`. Observa el orden de destrucción al cerrar el bloque.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>
#include <string>
#include <utility>
#include <vector>

// Define class Tarea con constructor explicit y destructor

int main() {
    {
        auto t1 = std::make_unique<Tarea>("Compilar");
        std::vector<std::unique_ptr<Tarea>> cola;
        // Mueve t1 a cola, añade "Probar" y verifica que t1 es nullptr
        if (!t1) {
            std::cout << "t1 movida\n";
        }
    }
    std::cout << "Cola finalizada\n";
    return 0;
}
```
   - **expectedOutput**:
```text
t1 movida
Cerrada: Compilar
Cerrada: Probar
Cola finalizada
```
   - **Validación**: `mustContain: ["std::make_unique<Tarea>", "std::move(t1)", "~Tarea()"]`.
   - **hint**: `std::vector` destruye sus elementos en orden directo de índice `0` a `n-1` cuando se destruye el propio vector.

2. **`cpp-u4-p2` — Observador seguro con `shared_ptr` y `weak_ptr`**
   - **Habilidad evaluada**: Integrar propiedad compartida, observadores `std::weak_ptr`, `.use_count()` y `.lock()`.
   - **Enunciado**: Escribe `int leerOValor(const std::weak_ptr<int>& obs, int defecto)` que intente `obs.lock()` y devuelva `*sp` si sigue vivo o `defecto` si expiró. En `main`, declara `std::weak_ptr<int> w;`. Dentro de un bloque `{ }`, crea `auto s1 = std::make_shared<int>(64);`, `auto s2 = s1;`, asigna `w = s1;` e imprime `Vivos: 2 | Valor: ` seguido de `leerOValor(w, -1)`. Tras salir del bloque imprime `Tras bloque: ` seguido de `leerOValor(w, -1)`.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>

// Implementa leerOValor(const std::weak_ptr<int>& obs, int defecto)

int main() {
    std::weak_ptr<int> w;
    {
        auto s1 = std::make_shared<int>(64);
        auto s2 = s1;
        w = s1;
        std::cout << "Vivos: " << s1.use_count() << " | Valor: " << leerOValor(w, -1) << '\n';
    }
    std::cout << "Tras bloque: " << leerOValor(w, -1) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Vivos: 2 | Valor: 64
Tras bloque: -1
```
   - **Validación**: `mustContain: ["std::make_shared<int>", "obs.lock()", ".use_count()"]`.
   - **hint**: En `leerOValor`: `if (auto sp = obs.lock()) { return *sp; } return defecto;`.

---

### Unidad 5: Programación Orientada a Objetos en C++ (`poo-en-cpp`)

#### Lección U5-L01: Clases, encapsulación y listas de inicialización de miembros

- **Código**: `U5-L01`
- **Título**: Clases, encapsulación y listas de inicialización de miembros
- **previousTitles**: `["Crear una clase e instancia", "Clases y Objetos", "Inicializar objetos con un constructor", "Constructores", "Controlar el acceso a atributos", "Encapsulamiento (Privado y Público)", "Agrupar datos con struct", "Structs"]`
- **Duración estimada**: 30 min
- **xpReward**: 30
- **Prerequisito**: Examen U4

**Objetivo pedagógico y Contexto práctico**:
Modelar tipos propios con `class` y `struct`, proteger invariantes mediante encapsulación (`private` / `public`), inicializar atributos eficientemente con **listas de inicialización de miembros** y evitar conversiones implícitas accidentales marcando constructores de un parámetro como `explicit`. En entidades de dominio (cuentas, sensores o paquetes de red), la encapsulación garantiza que el estado interno nunca quede inválido.

**Teoría detallada**:
En C++, `struct` y `class` definen tipos compuestos con atributos y métodos; su única diferencia por defecto es que en `struct` los miembros son `public` y en `class` son `private`. Por convención, usamos `struct` para agrupaciones simples de datos sin invariantes complejos (como `struct Punto { int x; int y; };`) y `class` cuando queremos ocultar el estado interno como `private` y exponer una interfaz controlada `public`.

Al escribir un constructor, evita asignar atributos dentro del cuerpo `{ nombre_ = nombre; }` (eso primero construye por defecto y luego sobreescribe). En C++ idiomático se usa una **lista de inicialización de miembros**:
```cpp
Cuenta(std::string titular, double saldo)
    : titular_(std::move(titular)), saldo_(saldo >= 0.0 ? saldo : 0.0) {}
```
Esto construye cada miembro directamente con su valor inicial y es obligatorio para atributos `const` o referencias. Además, todo constructor que pueda invocarse con **un solo argumento** debe marcarse con **`explicit`** (`explicit Puerto(int numero)`) para impedir que el compilador convierta implícitamente un `int` en un objeto `Puerto` sin que lo pidas.

**Comparación / Errores comunes**:
- **`struct` vs `class`**: ambos admiten métodos, constructores y destructores; usa `struct` para datos abiertos y `class` para estado encapsulado.
- **Lista de inicialización vs cuerpo del constructor**: la lista inicializa directamente (indispensable para miembros `const` o tipos sin constructor por defecto), mientras asignar en el cuerpo ejecuta doble trabajo.
- **Error común**: el orden real de inicialización sigue el **orden en que se declaran los atributos en la clase**, no el orden escrito en la lista `: a_(1), b_(2)`. Mantén ambos órdenes idénticos para evitar sorpresas.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Visibilidad por defecto**: `class Caja` oculta `saldo_` como `private`; nadie externo puede escribir `caja.saldo_ = -50;`.
2. **Paso 2 — Lista de inicialización**: `: valor_(v)` construye el miembro en un único paso antes de entrar al cuerpo `{ }`.
3. **Paso 3 — Guardián `explicit`**: `explicit Meter(int v)` permite `Meter m(10);`, pero bloquea `Meter m = 10;` o llamadas implícitas `fn(10)`.
4. **Paso 4 — Invariante protegido**: Los métodos públicos (`depositar`, `saldo`) validan reglas antes de cambiar el estado privado.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`struct` simple frente a `class` encapsulada con lista de inicialización*
```cpp
#include <iostream>
#include <string>

struct Coordenada {
    int x;
    int y;
};

class Bateria {
    std::string id_;
    int carga_;
public:
    Bateria(std::string id, int carga)
        : id_(id), carga_(carga > 100 ? 100 : (carga < 0 ? 0 : carga)) {}

    void consumir(int cantidad) {
        if (cantidad > 0) {
            carga_ = (carga_ - cantidad < 0) ? 0 : (carga_ - cantidad);
        }
    }

    int nivel() const { return carga_; }
    const std::string& id() const { return id_; }
};

int main() {
    Coordenada origen{3, 4};
    Bateria bat("BAT-01", 120);
    bat.consumir(25);

    std::cout << "Punto: (" << origen.x << ',' << origen.y << ")\n";
    std::cout << bat.id() << ": " << bat.nivel() << "%\n";
    return 0;
}
```
- `expectedOutput`:
```text
Punto: (3,4)
BAT-01: 75%
```

2. *Constructor `explicit` para evitar conversiones implícitas*
```cpp
#include <iostream>

class Puerto {
    int numero_;
public:
    explicit Puerto(int numero) : numero_(numero) {}
    int valor() const { return numero_; }
};

void abrir(const Puerto& p) {
    std::cout << "Puerto abierto: " << p.valor() << '\n';
}

int main() {
    Puerto http(80);
    abrir(http);
    abrir(Puerto(443)); // explícito y claro; abrir(443) no compilaría
    return 0;
}
```
- `expectedOutput`:
```text
Puerto abierto: 80
Puerto abierto: 443
```

**Ejercicios prácticos**:

1. **`cpp-u5-l1-ex1` — `struct` de dimensiones y `class` con lista de inicialización** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar una `class` con miembros `private` inicializados mediante lista de inicialización.
   - **Enunciado**: Completa la clase `Sensor` con atributos privados `std::string nombre_;` y `int lectura_;`. Agrega un constructor que los inicialice mediante lista de inicialización y un método `void mostrar() const` que imprima `<nombre_>: <lectura_>`. En `main`, crea `Sensor s("Temp", 24);` y llama `s.mostrar();`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

class Sensor {
    std::string nombre_;
    int lectura_;
public:
    // Implementa constructor con lista de inicialización y método mostrar() const
};

int main() {
    Sensor s("Temp", 24);
    s.mostrar();
    return 0;
}
```
   - **expectedOutput**:
```text
Temp: 24
```
   - **Validación**: `mustContain: [": nombre_(", "lectura_("]`.
   - **hint**: `Sensor(std::string nombre, int lectura) : nombre_(nombre), lectura_(lectura) {}`.

2. **`cpp-u5-l1-ex2` — Constructor `explicit` y encapsulación de saldo** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Marcar un constructor de un parámetro como `explicit` y proteger invariantes con métodos públicos.
   - **Enunciado**: Crea la clase `Billetera` con atributo privado `int saldo_;`, constructor `explicit Billetera(int inicial)` (si `inicial < 0`, guarda `0`), método `void ingresar(int monto)` (solo suma si `monto > 0`) y `int saldo() const`. En `main`, crea `Billetera b(50);`, intenta `b.ingresar(-20);`, luego `b.ingresar(30);` e imprime `Saldo: 80`.
   - **initialCode**:
```cpp
#include <iostream>

// Define class Billetera con constructor explicit y encapsulación

int main() {
    Billetera b(50);
    b.ingresar(-20);
    b.ingresar(30);
    std::cout << "Saldo: " << b.saldo() << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Saldo: 80
```
   - **Validación**: `mustContain: ["explicit Billetera(", "private:", "int saldo() const"]`.
   - **hint**: Si no declaras explícitamente `private:`, los miembros al inicio de una `class` ya son privados, pero escribir `private:` deja clara la intención.

3. **`cpp-u5-l1-ex3` — Reparar miembro `const` inicializado en el cuerpo** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un error de compilación causado por intentar asignar un atributo `const` dentro del cuerpo del constructor en lugar de la lista de inicialización.
   - **Enunciado**: La clase `Ticket` tiene un miembro `const int id_;` pero el constructor intenta asignarlo dentro de `{ id_ = id; }`, lo cual no compila. Además la clase expone `estado_` como `public`. Mueve la inicialización de `id_` y `estado_` a la lista de inicialización y añade un getter `const std::string& estado() const` para imprimir `Ticket #7: Abierto`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

class Ticket {
    const int id_;
    std::string estado_;
public:
    Ticket(int id, std::string estado) {
        id_ = id;
        estado_ = estado;
    }
    int id() const { return id_; }
    // Añade estado() const
};

int main() {
    Ticket t(7, "Abierto");
    std::cout << "Ticket #" << t.id() << ": " << t.estado() << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Ticket #7: Abierto
```
   - **Validación**: `mustContain: [": id_(id)", "estado_(estado)"]`.
   - **hint**: Cambia el constructor a `Ticket(int id, std::string estado) : id_(id), estado_(estado) {}`.

4. **`cpp-u5-l1-ex4` — Inventario encapsulado con validación de stock** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `class`, lista de inicialización, constructor `explicit` y métodos modificadores con validación.
   - **Enunciado**: Implementa `class Producto` con `std::string nombre_;` y `int stock_;`. Constructor `Producto(std::string nombre, int stock = 0)` que asegure `stock_ >= 0`, y método `bool retirar(int unidades)` que devuelva `false` si `unidades <= 0 || unidades > stock_`, y en caso válido descuente `unidades` y devuelva `true`. En `main`, crea `Producto p("Teclado", 5);`, intenta retirar `8` (imprime `Rechazado`), retira `3` (imprime `Retirados 3`) e imprime `Stock restante: 2`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

// Define class Producto con constructor y método retirar

int main() {
    Producto p("Teclado", 5);
    std::cout << (p.retirar(8) ? "Retirados 8" : "Rechazado") << '\n';
    if (p.retirar(3)) {
        std::cout << "Retirados 3\n";
    }
    std::cout << "Stock restante: " << p.stock() << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Rechazado
Retirados 3
Stock restante: 2
```
   - **Validación**: `mustContain: ["stock_(", "bool retirar(", "int stock() const"]`.
   - **hint**: En el constructor usa `: nombre_(nombre), stock_(stock > 0 ? stock : 0) {}`.

---

#### Lección U5-L02: Sobrecarga de operadores y métodos `const`

- **Código**: `U5-L02`
- **Título**: Sobrecarga de operadores y métodos `const`
- **previousTitles**: `[]` *(lección nueva sobre métodos `const`, `operator==`, `operator+` y `operator<<`)*
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U5-L01`

**Objetivo pedagógico y Contexto práctico**:
Calificar métodos de lectura como `const` (*const-correctness*) y dotar a nuestros tipos propios de sintaxis natural mediante la sobrecarga de `operator==`, `operator+` y `operator<<`. En tipos matemáticos (vectores 2D, duraciones, montos monetarios) o entidades comparables, poder escribir `a + b`, `a == b` y `std::cout << a` hace que el código cliente sea expresivo y legible sin romper la encapsulación.

**Teoría detallada**:
Cuando pasas un objeto por referencia constante (`const Vector2D& v`), el compilador únicamente te permite llamar a métodos marcados con **`const`** al final de su firma (`int x() const { return x_; }`). Esta promesa llamada *const-correctness* garantiza que ese método no modifica ningún atributo del objeto.

Sobre esa base, C++ permite sobrecargar operadores para que funcionen con tus clases igual que con tipos primitivos:
1. **`operator+` y `operator==` como métodos `const` miembro**:
   `Vector2D operator+(const Vector2D& otro) const` suma `this` con `otro` devolviendo un objeto nuevo sin mutar ninguno de los dos operandos.
   `bool operator==(const Vector2D& otro) const` compara igualdad lógica miembro a miembro.
2. **`operator<<` como función libre `friend`**:
   Como el operando izquierdo en `std::cout << obj` es `std::ostream` (y no tu clase), `operator<<` se declara como función no miembro —frecuentemente marcada `friend` dentro de la clase si accede a atributos privados— y devuelve `std::ostream&` para permitir encadenamiento (`std::cout << a << '\n'`).

**Comparación / Errores comunes**:
- **Olvidar `const` en métodos de lectura**: un getter sin `const` (`int x()`) no puede llamarse cuando el objeto llega como `const T&`.
- **Error común en `operator+`**: modificar `*this` dentro de `operator+` (`x_ += otro.x_; return *this;`) sorprende al usuario; `a + b` debe dejar `a` intacto y devolver un nuevo valor (`+=` es el que muta).
- **Error común en `operator<<`**: olvidar devolver `os` al final (`return os;`), rompiendo el encadenamiento `std::cout << obj << '\n'`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Promesa `const`**: `void imprimir(const Punto& p)` solo puede invocar `p.x()` si `x()` declara `const` tras los paréntesis.
2. **Paso 2 — `operator+` puro**: `Punto c = a + b;` invoca `a.operator+(b)` produciendo un tercer `Punto` sin alterar `a` ni `b`.
3. **Paso 3 — `operator==`**: `a == b` compara valores internos y devuelve `bool`.
4. **Paso 4 — `friend operator<<`**: `std::cout << c` recibe `os` por referencia, escribe el formato y retorna `os`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Métodos `const`, `operator+` y `operator==` en `Vector2D`*
```cpp
#include <iostream>

class Vector2D {
    int x_;
    int y_;
public:
    Vector2D(int x, int y) : x_(x), y_(y) {}

    int x() const { return x_; }
    int y() const { return y_; }

    Vector2D operator+(const Vector2D& otro) const {
        return Vector2D(x_ + otro.x_, y_ + otro.y_);
    }

    bool operator==(const Vector2D& otro) const {
        return x_ == otro.x_ && y_ == otro.y_;
    }
};

int main() {
    const Vector2D a(2, 3);
    const Vector2D b(4, -1);
    Vector2D suma = a + b;

    std::cout << "Suma: (" << suma.x() << ", " << suma.y() << ")\n";
    std::cout << "Iguales a y b: " << std::boolalpha << (a == b) << '\n';
    std::cout << "Suma == (6,2): " << (suma == Vector2D(6, 2)) << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Suma: (6, 2)
Iguales a y b: false
Suma == (6,2): true
```

2. *`friend std::ostream& operator<<` para impresión directa y encadenada*
```cpp
#include <iostream>

class Duracion {
    int minutos_;
public:
    explicit Duracion(int minutos) : minutos_(minutos) {}

    Duracion operator+(const Duracion& otra) const {
        return Duracion(minutos_ + otra.minutos_);
    }

    friend std::ostream& operator<<(std::ostream& os, const Duracion& d) {
        os << d.minutos_ << " min";
        return os;
    }
};

int main() {
    Duracion d1(25);
    Duracion d2(35);
    std::cout << "Total: " << (d1 + d2) << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Total: 60 min
```

**Ejercicios prácticos**:

1. **`cpp-u5-l2-ex1` — Comparación lógica con `operator==`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Implementar `bool operator==(const T& otro) const` sobre atributos privados.
   - **Enunciado**: Añade `operator==` como método `const` a `class Version` (compara `mayor_` y `menor_`) para que `v1 == v2` imprima `false` y `v1 == Version(1, 7)` imprima `true`.
   - **initialCode**:
```cpp
#include <iostream>

class Version {
    int mayor_;
    int menor_;
public:
    Version(int mayor, int menor) : mayor_(mayor), menor_(menor) {}
    // Implementa bool operator==(const Version& otro) const
};

int main() {
    const Version v1(1, 7);
    const Version v2(2, 0);
    std::cout << std::boolalpha << (v1 == v2) << '\n';
    std::cout << (v1 == Version(1, 7)) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
false
true
```
   - **Validación**: `mustContain: ["operator==(const Version&", ") const"]`.
   - **hint**: Retorna `mayor_ == otro.mayor_ && menor_ == otro.menor_;`.

2. **`cpp-u5-l2-ex2` — Suma e impresión encadenada en `Dinero`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar `operator+` puro y `friend operator<<` devolviendo `std::ostream&`.
   - **Enunciado**: Implementa `Dinero` con atributo privado `int centavos_;`, constructor `explicit Dinero(int c)`, `operator+` que sume los centavos sin mutar los operandos, y `friend std::ostream& operator<<` que imprima `<centavos_>c`. En `main`, suma `Dinero(150) + Dinero(75)` e imprime `Saldo: 225c`.
   - **initialCode**:
```cpp
#include <iostream>

class Dinero {
    int centavos_;
public:
    explicit Dinero(int c) : centavos_(c) {}
    // Implementa operator+ const y friend operator<<
};

int main() {
    Dinero a(150);
    Dinero b(75);
    std::cout << "Saldo: " << (a + b) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Saldo: 225c
```
   - **Validación**: `mustContain: ["operator+(", ") const", "friend std::ostream& operator<<"]`.
   - **hint**: En `operator<<`, escribe `os << d.centavos_ << 'c'; return os;`.

3. **`cpp-u5-l2-ex3` — Reparar *const-correctness* y mutación en `operator+`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar errores cuando un método omite `const` y cuando `operator+` muta `*this`.
   - **Enunciado**: El código falla al compilar porque `mostrar(const Contador& c)` llama a `c.valor()`, que olvidó el calificador `const`, y además `operator+` muta `c1` indebidamente. Corrige `valor()` a `const` y haz que `operator+` devuelva un nuevo `Contador` sin modificar `c1`. Salida esperada:
     `c1=10 | c2=5 | suma=15`
   - **initialCode**:
```cpp
#include <iostream>

class Contador {
    int n_;
public:
    explicit Contador(int n) : n_(n) {}
    int valor() { return n_; }
    Contador operator+(const Contador& otro) {
        n_ += otro.n_;
        return *this;
    }
};

void mostrar(const Contador& c1, const Contador& c2, const Contador& s) {
    std::cout << "c1=" << c1.valor() << " | c2=" << c2.valor() << " | suma=" << s.valor() << '\n';
}

int main() {
    Contador c1(10);
    Contador c2(5);
    Contador s = c1 + c2;
    mostrar(c1, c2, s);
    return 0;
}
```
   - **expectedOutput**:
```text
c1=10 | c2=5 | suma=15
```
   - **Validación**: `mustContain: ["valor() const", "operator+(const Contador& otro) const"]`.
   - **hint**: Cambia `operator+` para que retorne `Contador(n_ + otro.n_);` y marca tanto `valor()` como `operator+` con `const`.

4. **`cpp-u5-l2-ex4` — Tipo completo `Fraccion` con suma, igualdad y flujo** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Unificar constructor con lista de inicialización, `operator+`, `operator==` y `friend operator<<` en un tipo de valor coherente.
   - **Enunciado**: Crea `class Punto2D` con `int x_, y_;`, constructor `Punto2D(int x, int y)`, `operator+` (suma componente a componente), `operator==` y `friend operator<<` imprimiendo `(x, y)`. En `main`, dados `p1(1, 4)` y `p2(3, 2)`, calcula `p3 = p1 + p2`, verifica `p3 == Punto2D(4, 6)` e imprime `(4, 6) | Igual: true`.
   - **initialCode**:
```cpp
#include <iostream>

// Define Punto2D con constructor, operator+, operator== y friend operator<<

int main() {
    const Punto2D p1(1, 4);
    const Punto2D p2(3, 2);
    const Punto2D p3 = p1 + p2;
    std::cout << p3 << " | Igual: " << std::boolalpha << (p3 == Punto2D(4, 6)) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
(4, 6) | Igual: true
```
   - **Validación**: `mustContain: ["operator+(", "operator==(", "friend std::ostream& operator<<"]`.
   - **hint**: Marca `operator+` y `operator==` como `const` para poder usarlos sobre los objetos `const` `p1`, `p2` y `p3`.

---

#### Lección U5-L03: Herencia, `virtual` y `override`

- **Código**: `U5-L03`
- **Título**: Herencia, `virtual` y `override`
- **previousTitles**: `["Reutilizar métodos con herencia", "Herencia", "Habilitar polimorfismo con virtual", "Jefe: Prueba de Polimorfismo"]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: `U5-L02`

**Objetivo pedagógico y Contexto práctico**:
Modelar jerarquías de clases con herencia pública (`class Hijo : public Padre`), habilitar el despacho dinámico con funciones `virtual`, asegurar firmas exactas mediante `override` y declarar siempre un **destructor `virtual`** en clases base polimórficas. Sin `virtual ~Base()`, destruir un objeto derivado a través de un puntero base (`std::unique_ptr<Base>`) provocaría destrucción parcial y fugas de recursos.

**Teoría detallada**:
La herencia pública expresa una relación *"es-un"* (`class Perro : public Animal`): un objeto `Perro` hereda los miembros `public` y `protected` de `Animal` y puede pasarse allá donde se espere una referencia `const Animal&` o un puntero `Animal*`.

Sin `virtual`, C++ usa **enlace estático**: si llamas `animal_ref.hablar()`, ejecutará la versión de `Animal` aunque el objeto real sea un `Perro`. Al declarar `virtual void hablar() const` en `Animal`, activamos el **despacho dinámico**: en tiempo de ejecución C++ consulta el tipo real del objeto e invoca la versión especializada de `Perro`.

En las clases derivadas, usa siempre la palabra clave **`override`** (`void hablar() const override`): si por error cambias un parámetro o te olvidas del `const`, el compilador te avisará inmediatamente en lugar de crear una función nueva desconectada. Finalmente, toda clase diseñada para heredarse con métodos `virtual` **debe incluir `virtual ~Base() = default;`** para que al destruir mediante `Base*` o `std::unique_ptr<Base>` se ejecute primero el destructor de la clase derivada y después el de la base.

**Comparación / Errores comunes**:
- **Enlace estático vs despacho dinámico (`virtual`)**: sin `virtual`, la llamada depende del tipo del puntero o referencia; con `virtual`, depende del objeto real en ejecución.
- **Error común (*object slicing*)**: pasar un objeto derivado por valor (`void f(Animal a)`) recorta la parte específica de `Perro`; el polimorfismo en C++ funciona únicamente a través de **referencias (`const Base&`) o punteros (`Base*`, `unique_ptr<Base>`)**.
- **Error común**: omitir `override` y equivocarse en el `const` del método derivado, haciendo que siga llamándose la versión de la clase base.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Relación `public`**: `Circulo` hereda de `Figura` e inicializa la parte base en su constructor `: Figura(color)`.
2. **Paso 2 — Despacho `virtual`**: Al invocar `fig.describir()` sobre `const Figura& fig`, la tabla virtual (*vtable*) redirige a `Circulo::describir()`.
3. **Paso 3 — Guardián `override`**: El compilador comprueba que firma y `const` coincidan exactamente con un método `virtual` de la base.
4. **Paso 4 — Destructor `virtual ~Figura()`**: Al destruir un `unique_ptr<Figura>` que apunta a `Circulo`, ejecuta `~Circulo()` y luego `~Figura()`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Herencia, `virtual`, `override` y paso por referencia polimórfica*
```cpp
#include <iostream>
#include <string>

class Notificacion {
protected:
    std::string mensaje_;
public:
    explicit Notificacion(std::string mensaje) : mensaje_(mensaje) {}
    virtual ~Notificacion() = default;

    virtual void enviar() const {
        std::cout << "[Base] " << mensaje_ << '\n';
    }
};

class AlertaSMS : public Notificacion {
public:
    explicit AlertaSMS(std::string mensaje) : Notificacion(mensaje) {}
    void enviar() const override {
        std::cout << "[SMS] " << mensaje_ << '\n';
    }
};

void despachar(const Notificacion& n) {
    n.enviar();
}

int main() {
    Notificacion general("Mantenimiento");
    AlertaSMS urgente("Disco al 95%");
    despachar(general);
    despachar(urgente);
    return 0;
}
```
- `expectedOutput`:
```text
[Base] Mantenimiento
[SMS] Disco al 95%
```

2. *Destructor `virtual` con `std::unique_ptr<Base>`*
```cpp
#include <iostream>
#include <memory>

class RecursoBase {
public:
    virtual ~RecursoBase() { std::cout << "~RecursoBase\n"; }
    virtual void usar() const { std::cout << "Usando base\n"; }
};

class RecursoArchivo : public RecursoBase {
public:
    ~RecursoArchivo() override { std::cout << "~RecursoArchivo\n"; }
    void usar() const override { std::cout << "Usando archivo\n"; }
};

int main() {
    std::unique_ptr<RecursoBase> ptr = std::make_unique<RecursoArchivo>();
    ptr->usar();
    return 0;
}
```
- `expectedOutput`:
```text
Usando archivo
~RecursoArchivo
~RecursoBase
```

**Ejercicios prácticos**:

1. **`cpp-u5-l3-ex1` — Especializar comportamiento con `virtual` y `override`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Sobrescribir un método `virtual` en una clase derivada usando `override`.
   - **Enunciado**: Declara `virtual std::string tipo() const` en `Vehiculo` (que devuelva `"Genérico"`) y deriva `Bicicleta : public Vehiculo` sobrescribiendo `tipo()` con `override` para devolver `"Bicicleta"`. En `main`, pasa una `Bicicleta` por `const Vehiculo&` e imprime `Vehículo: Bicicleta`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

class Vehiculo {
public:
    virtual ~Vehiculo() = default;
    // Añade virtual std::string tipo() const
};

// Define Bicicleta : public Vehiculo con override

int main() {
    Bicicleta bici;
    const Vehiculo& ref = bici;
    std::cout << "Vehículo: " << ref.tipo() << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Vehículo: Bicicleta
```
   - **Validación**: `mustContain: ["virtual std::string tipo() const", "override"]`.
   - **hint**: En `Bicicleta` escribe `std::string tipo() const override { return "Bicicleta"; }`.

2. **`cpp-u5-l3-ex2` — Constructor base y destructor `virtual` trazable** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Invocar el constructor de la clase base desde la lista de inicialización derivada y verificar el destructor virtual.
   - **Enunciado**: Completa `Empleado` con `std::string nombre_` protegido y `virtual ~Empleado()`. Deriva `Desarrollador : public Empleado` inicializando la base en su constructor e implementando `~Desarrollador() override` que imprima `Baja dev: <nombre_>`. Crea `std::unique_ptr<Empleado> emp = std::make_unique<Desarrollador>("Lucía");` dentro de un bloque `{ }` y luego imprime `Listo`.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>
#include <string>

class Empleado {
protected:
    std::string nombre_;
public:
    explicit Empleado(std::string nombre) : nombre_(nombre) {}
    virtual ~Empleado() { std::cout << "Baja empleado\n"; }
};

// Define Desarrollador : public Empleado

int main() {
    {
        std::unique_ptr<Empleado> emp = std::make_unique<Desarrollador>("Lucía");
    }
    std::cout << "Listo\n";
    return 0;
}
```
   - **expectedOutput**:
```text
Baja dev: Lucía
Baja empleado
Listo
```
   - **Validación**: `mustContain: [": Empleado(", "override", "make_unique<Desarrollador>"]`.
   - **hint**: `explicit Desarrollador(std::string nombre) : Empleado(nombre) {}` y `~Desarrollador() override { std::cout << "Baja dev: " << nombre_ << '\n'; }`.

3. **`cpp-u5-l3-ex3` — Reparar *object slicing* y firma sin `override`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Diagnosticar recorte de objetos (*object slicing*) al pasar por valor y discrepancia `const` al omitir `override`.
   - **Enunciado**: El siguiente código imprime `Base` dos veces por dos errores: `Heroe::rol()` omitió `const` (ocultando en vez de sobrescribir) y `mostrarRol(Personaje p)` recibe por valor provocando *object slicing*. Agrega `override` en `Heroe::rol() const` y cambia el parámetro de `mostrarRol` a `const Personaje&` para imprimir `Héroe`.
   - **initialCode**:
```cpp
#include <iostream>

class Personaje {
public:
    virtual ~Personaje() = default;
    virtual void rol() const { std::cout << "Base\n"; }
};

class Heroe : public Personaje {
public:
    void rol() { std::cout << "Héroe\n"; }
};

void mostrarRol(Personaje p) {
    p.rol();
}

int main() {
    Heroe h;
    mostrarRol(h);
    return 0;
}
```
   - **expectedOutput**:
```text
Héroe
```
   - **Validación**: `mustContain: ["void rol() const override", "const Personaje&"]`.
   - **hint**: Cambia `void rol()` en `Heroe` a `void rol() const override` y la firma de `mostrarRol` a `void mostrarRol(const Personaje& p)`.

4. **`cpp-u5-l3-ex4` — Lista heterogénea polimórfica de `unique_ptr<Base>`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Guardar distintas subclases en un `std::vector<std::unique_ptr<Base>>` y despachar métodos virtuales.
   - **Enunciado**: Dada la clase base `Archivo` con `virtual std::string formato() const { return "Desconocido"; }` y `virtual ~Archivo() = default;`, crea dos derivadas: `ArchivoTexto` (retorna `"TXT"`) y `ArchivoBinario` (retorna `"BIN"`). En `main`, llena `std::vector<std::unique_ptr<Archivo>> docs;` con una instancia de cada una y recórrelo con `const auto&` imprimiendo `Formato: TXT` y `Formato: BIN`.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Archivo {
public:
    virtual ~Archivo() = default;
    virtual std::string formato() const { return "Desconocido"; }
};

// Define ArchivoTexto y ArchivoBinario con override

int main() {
    std::vector<std::unique_ptr<Archivo>> docs;
    // Agrega ArchivoTexto y ArchivoBinario e imprime cada formato()
    return 0;
}
```
   - **expectedOutput**:
```text
Formato: TXT
Formato: BIN
```
   - **Validación**: `mustContain: ["std::vector<std::unique_ptr<Archivo>>", "override", "std::make_unique<ArchivoTexto>", "std::make_unique<ArchivoBinario>"]`.
   - **hint**: Usa `docs.push_back(std::make_unique<ArchivoTexto>());` y luego `doc->formato()`.

---

#### Lección U5-L04: Clases abstractas (`= 0`) e interfaces polimórficas con `std::unique_ptr<Base>`

- **Código**: `U5-L04`
- **Título**: Clases abstractas (`= 0`) e interfaces polimórficas con `std::unique_ptr<Base>`
- **previousTitles**: `[]` *(lección nueva sobre contratos polimórficos seguros)*
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: `U5-L03`

**Objetivo pedagógico y Contexto práctico**:
Diseñar contratos polimórficos mediante **clases abstractas** con funciones virtuales puras (`= 0`) y consumir implementaciones intercambiables a través de `std::unique_ptr<Interfaz>` sin acoplar el código cliente a clases concretas. En motores de renderizado, pasarelas de pago o estrategias de compresión, las interfaces puras permiten agregar nuevos módulos sin modificar el código que los orquesta.

**Teoría detallada**:
Cuando una clase base representa únicamente un **contrato conceptual** (por ejemplo `Figura`, `Exportador` o `EstrategiaDescuento`) y no tiene sentido instanciarla directamente porque no existe una implementación genérica válida, declaramos uno o más métodos como **funciones virtuales puras** añadiendo `= 0`:
```cpp
class Figura {
public:
    virtual ~Figura() = default;
    virtual double area() const = 0;
};
```
Cualquier clase con al menos una función virtual pura se convierte en **clase abstracta**: intentar escribir `Figura f;` genera un error de compilación. Las clases concretas derivadas están obligadas a implementar (`override`) todos los métodos puros; de lo contrario, seguirán siendo abstractas.

Para trabajar con colecciones o fábricas de interfaces sin sufrir *object slicing* ni fugas de memoria, combinamos las clases abstractas con **`std::unique_ptr<Interfaz>`** y funciones fábrica que devuelven distintos tipos concretos bajo un mismo tipo base.

**Comparación / Errores comunes**:
- **Virtual normal vs virtual pura (`= 0`)**: una función `virtual` ofrece un comportamiento base por defecto que puede heredarse tal cual; `= 0` obliga a cada subclase concreta a proveer su propia implementación y prohíbe instanciar la clase base.
- **Error común**: intentar instanciar o devolver por valor una clase abstracta (`Figura f;` o `std::vector<Figura>` no compilan; usa `std::unique_ptr<Figura>` o `const Figura&`).
- **Error común**: olvidar implementar una de las funciones virtuales puras en la derivada e intentar crear un objeto de esa derivada.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Contrato puro (`= 0`)**: `class Estrategia` declara `virtual int calcular(int) const = 0;` y `virtual ~Estrategia() = default;`.
2. **Paso 2 — Bloqueo de instancia base**: `Estrategia e;` falla al compilar porque la clase es abstracta.
3. **Paso 3 — Implementaciones concretas**: `Normal` y `Vip` implementan `calcular(...) const override`.
4. **Paso 4 — Fábrica polimórfica**: `std::unique_ptr<Estrategia>` apunta indistintamente a `Normal` o `Vip` según parámetros de entrada.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Clase abstracta `Figura` con áreas polimórficas en `std::vector<std::unique_ptr<Figura>>`*
```cpp
#include <iostream>
#include <memory>
#include <vector>

class Figura {
public:
    virtual ~Figura() = default;
    virtual double area() const = 0;
};

class Rectangulo : public Figura {
    double ancho_;
    double alto_;
public:
    Rectangulo(double ancho, double alto) : ancho_(ancho), alto_(alto) {}
    double area() const override { return ancho_ * alto_; }
};

class Triangulo : public Figura {
    double base_;
    double altura_;
public:
    Triangulo(double base, double altura) : base_(base), altura_(altura) {}
    double area() const override { return (base_ * altura_) / 2.0; }
};

int main() {
    std::vector<std::unique_ptr<Figura>> figuras;
    figuras.push_back(std::make_unique<Rectangulo>(4.0, 3.0));
    figuras.push_back(std::make_unique<Triangulo>(6.0, 2.0));

    double total{0.0};
    for (const auto& fig : figuras) {
        total += fig->area();
    }
    std::cout << "Área total: " << total << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Área total: 18
```

2. *Inyección de dependencia mediante interfaz abstracta y `unique_ptr`*
```cpp
#include <iostream>
#include <memory>
#include <string>

class Formateador {
public:
    virtual ~Formateador() = default;
    virtual std::string aplicar(const std::string& texto) const = 0;
};

class Corchetes : public Formateador {
public:
    std::string aplicar(const std::string& texto) const override {
        return "[" + texto + "]";
    }
};

std::unique_ptr<Formateador> crearFormateador() {
    return std::make_unique<Corchetes>();
}

int main() {
    auto fmt = crearFormateador();
    std::cout << fmt->aplicar("Listo") << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
[Listo]
```

**Ejercicios prácticos**:

1. **`cpp-u5-l4-ex1` — Definir interfaz abstracta de descuento** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar una clase abstracta con `= 0` y una implementación concreta con `override`.
   - **Enunciado**: Completa `Descuento` con destructor virtual y `virtual int aplicar(int precio) const = 0;`. Implementa `DescuentoFijo : public Descuento` que reste un monto fijo guardado en el constructor (sin bajar de `0`). En `main`, usa `std::unique_ptr<Descuento> d = std::make_unique<DescuentoFijo>(15);` sobre precio `100` e imprime `Final: 85`.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>

class Descuento {
public:
    virtual ~Descuento() = default;
    // Declara aplicar como virtual pura (= 0)
};

// Implementa DescuentoFijo : public Descuento

int main() {
    std::unique_ptr<Descuento> d = std::make_unique<DescuentoFijo>(15);
    std::cout << "Final: " << d->aplicar(100) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Final: 85
```
   - **Validación**: `mustContain: ["= 0;", "override", "std::unique_ptr<Descuento>"]`.
   - **hint**: En `DescuentoFijo::aplicar`, devuelve `(precio > monto_) ? (precio - monto_) : 0;`.

2. **`cpp-u5-l4-ex2` — Fábrica polimórfica de exportadores** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Retornar distintas clases derivadas bajo `std::unique_ptr<Interfaz>` desde una función fábrica.
   - **Enunciado**: Dada la interfaz `Exportador` con `virtual std::string serializar(const std::string& clave, int valor) const = 0;`, implementa `ExportadorJSON` (`{"<clave>": <valor>}`) y `ExportadorCSV` (`<clave>,<valor>`). Escribe `std::unique_ptr<Exportador> crearExportador(bool json)` y úsala para imprimir:
     `{"nivel": 5}`
     `nivel,5`
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>
#include <string>

class Exportador {
public:
    virtual ~Exportador() = default;
    virtual std::string serializar(const std::string& clave, int valor) const = 0;
};

// Implementa ExportadorJSON, ExportadorCSV y crearExportador(bool json)

int main() {
    auto e1 = crearExportador(true);
    auto e2 = crearExportador(false);
    std::cout << e1->serializar("nivel", 5) << '\n';
    std::cout << e2->serializar("nivel", 5) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
{"nivel": 5}
nivel,5
```
   - **Validación**: `mustContain: ["std::unique_ptr<Exportador>", "std::to_string(", "override"]`.
   - **hint**: Usa `std::to_string(valor)` de `<string>` para concatenar el entero al texto de retorno.

3. **`cpp-u5-l4-ex3` — Corregir instanciación directa de clase abstracta** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Entender por qué no se puede instanciar una clase abstracta ni almacenar por valor en un vector, y migrarlo a `std::unique_ptr<Base>`.
   - **Enunciado**: El código siguiente falla al compilar porque intenta declarar `std::vector<Canal> canales;` con una clase abstracta `Canal` y además `CanalEmail` olvidó implementar `nombre()`. Cambia el vector a `std::vector<std::unique_ptr<Canal>>`, completa `nombre()` en `CanalEmail` y usa `std::make_unique<CanalEmail>()` para imprimir `Canal: Email`.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Canal {
public:
    virtual ~Canal() = default;
    virtual std::string nombre() const = 0;
};

class CanalEmail : public Canal {
};

int main() {
    std::vector<Canal> canales;
    canales.push_back(CanalEmail());
    std::cout << "Canal: " << canales[0].nombre() << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Canal: Email
```
   - **Validación**: `mustContain: ["std::vector<std::unique_ptr<Canal>>", "std::make_unique<CanalEmail>", "override"]`.
   - **hint**: Implementa `std::string nombre() const override { return "Email"; }` dentro de `CanalEmail` y accede con `canales[0]->nombre()`.

4. **`cpp-u5-l4-ex4` — Motor de reglas polimórficas con `unique_ptr`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar interfaz abstracta, múltiples implementaciones, vector de `unique_ptr` y agregación de resultados.
   - **Enunciado**: Crea la interfaz `Regla` con `virtual bool cumple(int valor) const = 0;` y `virtual ~Regla() = default;`. Implementa `EsPositivo` (`valor > 0`) y `EsMenorQue` (recibe `int tope` en constructor y verifica `valor < tope`). Escribe `bool validarTodas(int valor, const std::vector<std::unique_ptr<Regla>>& reglas)` que devuelva `true` solo si todas las reglas se cumplen. Prueba con `reglas` (`EsPositivo` y `EsMenorQue(100)`) sobre `45` y `120`, imprimiendo:
     `45: válida`
     `120: inválida`
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>
#include <vector>

// Define Regla, EsPositivo, EsMenorQue y validarTodas

int main() {
    std::vector<std::unique_ptr<Regla>> reglas;
    reglas.push_back(std::make_unique<EsPositivo>());
    reglas.push_back(std::make_unique<EsMenorQue>(100));

    std::cout << "45: " << (validarTodas(45, reglas) ? "válida" : "inválida") << '\n';
    std::cout << "120: " << (validarTodas(120, reglas) ? "válida" : "inválida") << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
45: válida
120: inválida
```
   - **Validación**: `mustContain: ["= 0;", "const std::vector<std::unique_ptr<Regla>>&", "override"]`.
   - **hint**: En `validarTodas`, recorre `for (const auto& r : reglas) { if (!r->cumple(valor)) return false; } return true;`.

---

#### Examen de la Unidad 5: Programación Orientada a Objetos en C++

- **ID del examen**: `cpp-u5-exam`
- **Título**: Examen de la Unidad 5: Programación Orientada a Objetos en C++ (`poo-en-cpp`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 6 (`plantillas-y-lambdas-cpp`)

##### Parte 1 — Teoría

1. **`cpp-u5-q1`** *(Tema: Constructores `explicit`)*
   - **Enunciado**: ¿Qué previene agregar la palabra clave `explicit` a un constructor de un único parámetro como `explicit Puerto(int n)`?
   - **Opciones**:
     - `A`: Impide heredar de la clase `Puerto`.
     - `B`: Impide que el constructor utilice listas de inicialización.
     - `C`: Impide conversiones implícitas silenciosas desde `int` hacia `Puerto` (por ejemplo al pasar `80` donde se espera `Puerto`).
     - `D`: Convierte todos los métodos de la clase en `const`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Sin `explicit`, un constructor de un parámetro actúa como constructor de conversión implícita; `explicit` exige construir el objeto deliberadamente.

2. **`cpp-u5-q2`** *(Tema: Listas de inicialización)*
   - **Enunciado**: ¿En qué orden real se inicializan los atributos de una clase al ejecutarse un constructor con lista de inicialización?
   - **Opciones**:
     - `A`: En el orden en que aparecen declarados dentro de la clase.
     - `B`: En el orden en que se escriben después de los dos puntos `:`.
     - `C`: Siempre alfabéticamente según el nombre del atributo.
     - `D`: Primero los `int` y al final los `std::string`.
   - **Respuesta correcta**: `A`
   - **Explicación**: C++ inicializa miembros base y atributos en el orden de su declaración en la clase, independientemente del orden listado en el constructor.

3. **`cpp-u5-q3`** *(Tema: `const` y sobrecarga de operadores)*
   - **Enunciado**: ¿Por qué `operator<<` para imprimir una clase propia se declara normalmente como función libre (`friend`) en lugar de método miembro?
   - **Opciones**:
     - `A`: Porque los métodos miembro no pueden recibir referencias.
     - `B`: Porque el operando izquierdo en `std::cout << obj` es `std::ostream` y no un objeto de tu clase.
     - `C`: Porque `std::ostream` no admite sobrecargas en C++17.
     - `D`: Porque `friend` hace que los atributos privados pasen a ser públicos globalmente.
   - **Respuesta correcta**: `B`
   - **Explicación**: Un método miembro fija `*this` como operando izquierdo (`obj << std::cout`); al hacerlo función libre `operator<<(std::ostream&, const T&)` el flujo queda a la izquierda.

4. **`cpp-u5-q4`** *(Tema: Destructor `virtual`)*
   - **Enunciado**: ¿Qué ocurre si destruyes un objeto `Derivada` a través de un `std::unique_ptr<Base>` cuando `Base` **no** tiene destructor `virtual`?
   - **Opciones**:
     - `A`: C++ llama automáticamente a `~Derivada()` de todos modos.
     - `B`: Produce un error de compilación obligatorio en C++17.
     - `C`: Se llama únicamente a `~Base()`, omitiendo `~Derivada()` y causando comportamiento indefinido.
     - `D`: Convierte el puntero único en `std::shared_ptr`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Toda clase base pensada para uso polimórfico debe declarar `virtual ~Base() = default;` (o un destructor virtual personalizado).

5. **`cpp-u5-q5`** *(Tema: Clases abstractas y `override`)*
   - **Enunciado**: ¿Qué implica la sintaxis `virtual double area() const = 0;` en una clase `Figura`?
   - **Opciones**:
     - `A`: Que `area()` siempre devuelve `0.0`.
     - `B`: Que `Figura` solo puede copiarse por valor.
     - `C`: Que las subclases no pueden sobrescribir `area()`.
     - `D`: Que `Figura` es una clase abstracta que no puede instanciarse directamente y obliga a las clases concretas derivadas a implementar `area()`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Una función virtual pura (`= 0`) define un contrato que deben cumplir todas las clases derivadas instanciables.

##### Parte 2 — Práctica

1. **`cpp-u5-p1` — Tipo valor `Medida` con lista de inicialización y operadores**
   - **Habilidad evaluada**: Combinar encapsulación, constructor `explicit` o multi-argumento con lista de inicialización, `operator+`, `operator==` y `friend operator<<`.
   - **Enunciado**: Crea una clase `Medida` con atributo privado `int milimetros_;`, constructor `explicit Medida(int mm)` (si `mm < 0`, guarda `0`), `operator+` que sume dos medidas devolviendo una nueva `Medida`, `operator==` y `friend std::ostream& operator<<` imprimiendo `<milimetros_> mm`. En `main`, prueba `const Medida m1(120); const Medida m2(80); const Medida total = m1 + m2;` e imprime:
     `Total: 200 mm`
     `Coincide con 200: true`
   - **initialCode**:
```cpp
#include <iostream>

// Define class Medida completa

int main() {
    const Medida m1(120);
    const Medida m2(80);
    const Medida total = m1 + m2;
    std::cout << "Total: " << total << '\n';
    std::cout << "Coincide con 200: " << std::boolalpha << (total == Medida(200)) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Total: 200 mm
Coincide con 200: true
```
   - **Validación**: `mustContain: ["explicit Medida(", "operator+(", "operator==(", "friend std::ostream& operator<<"]`.
   - **hint**: Marca `operator+` y `operator==` como `const` para que compilen al invocarse sobre `m1` y `total`.

2. **`cpp-u5-p2` — Sistema polimórfico de tarifas de envío**
   - **Habilidad evaluada**: Integrar interfaz abstracta (`= 0`), destructor virtual, herencia con `override` y colección `std::vector<std::unique_ptr<Base>>`.
   - **Enunciado**: Crea la clase abstracta `Envio` con `virtual ~Envio() = default;` y `virtual int costo(int peso_kg) const = 0;`. Implementa `EnvioEstandar` (`5 * peso_kg`) y `EnvioExpres` (`10 + 7 * peso_kg`). En `main`, guarda ambos en `std::vector<std::unique_ptr<Envio>> opciones;`, calcula la suma de costos para `peso_kg = 3` (`15 + 31 = 46`) e imprime cada costo y el total:
     `Opción 1: 15`
     `Opción 2: 31`
     `Suma: 46`
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>
#include <vector>

// Define Envio (= 0), EnvioEstandar y EnvioExpres

int main() {
    std::vector<std::unique_ptr<Envio>> opciones;
    opciones.push_back(std::make_unique<EnvioEstandar>());
    opciones.push_back(std::make_unique<EnvioExpres>());
    // Recorre opciones con peso 3 e imprime cada costo y Suma: 46
    return 0;
}
```
   - **expectedOutput**:
```text
Opción 1: 15
Opción 2: 31
Suma: 46
```
   - **Validación**: `mustContain: ["= 0;", "override", "std::unique_ptr<Envio>"]`.
   - **hint**: Usa un contador `int idx{1};` en el bucle `for (const auto& op : opciones)` para numerar `Opción 1` y `Opción 2`.

---

### Unidad 6: Programación genérica y funcional (`plantillas-y-lambdas-cpp`)

#### Lección U6-L01: Plantillas de función (`template <typename T>`)

- **Código**: `U6-L01`
- **Título**: Plantillas de función (`template <typename T>`)
- **previousTitles**: `["Plantillas (Templates)"]`
- **Duración estimada**: 35 min
- **xpReward**: 35
- **Prerequisito**: Examen U5

**Objetivo pedagógico y Contexto práctico**:
Escribir funciones genéricas reutilizables con `template <typename T>`, comprender cómo el compilador deduce el tipo `T` automáticamente en cada llamada, cuándo especificarlo explícitamente `<Tipo>` y qué requisitos implícitos debe cumplir `T`. Así evitas duplicar la misma lógica para `int`, `double` y `std::string` sin sacrificar verificación estática ni rendimiento.

**Teoría detallada**:
Las sobrecargas manuales (`maximo(int, int)`, `maximo(double, double)`) duplican código idéntico. Una **plantilla de función** parametriza el tipo en tiempo de compilación:
```cpp
template <typename T>
T maximo(const T& a, const T& b) {
    return (a > b) ? a : b;
}
```
Cuando escribes `maximo(4, 9)`, el compilador **deduce** `T = int` y genera internamente la versión para `int`. Si llamas `maximo(std::string{"a"}, std::string{"z"})`, genera otra instancia distinta para `std::string`. Este mecanismo se conoce como **polimorfismo estático** (sin costo en tiempo de ejecución ni `vtable`).

Hay dos límites importantes en C++17:
1. Si los argumentos tienen tipos distintos (`maximo(4, 5.5)`), la deducción falla por ambigüedad; en ese caso puedes especificar el tipo explícitamente (`maximo<double>(4, 5.5)`) o definir dos parámetros de plantilla (`template <typename T, typename U>`).
2. El tipo `T` debe soportar todas las operaciones usadas en el cuerpo de la plantilla (por ejemplo `>` en `maximo`); si usas un tipo propio que no define `operator>`, fallará al instanciarse.

**Comparación / Errores comunes**:
- **Sobrecarga vs plantilla**: usa sobrecarga cuando la lógica cambia según el tipo; usa `template <typename T>` cuando el algoritmo es exactamente el mismo para múltiples tipos.
- **Error común (deducción ambigua)**: llamar `mayor(3, 4.5)` en una plantilla de un solo tipo `T` produce error porque `T` no puede ser `int` y `double` a la vez; indica `mayor<double>(3, 4.5)`.
- **Error común con literales C**: llamar `mayor("casa", "arbol")` deduce `const char*` y compara direcciones de memoria en vez de contenido alfabético; usa `std::string` o una especialización.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Molde genérico**: `template <typename T>` define un patrón que aún no genera código máquina por sí solo.
2. **Paso 2 — Deducción `T = int`**: `limitar(15, 0, 10)` instancia `limitar<int>` al compilar.
3. **Paso 3 — Deducción `T = double`**: `limitar(2.5, 0.0, 1.0)` instancia `limitar<double>` por separado.
4. **Paso 4 — Especificación explícita**: `limitar<double>(5, 0.0, 3.5)` resuelve tipos mixtos indicando `<double>`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Plantilla de función con deducción automática y especificación `<double>`*
```cpp
#include <iostream>
#include <string>

template <typename T>
T limitar(const T& valor, const T& minimo, const T& maximo) {
    if (valor < minimo) return minimo;
    if (maximo < valor) return maximo;
    return valor;
}

int main() {
    std::cout << limitar(15, 0, 10) << '\n';
    std::cout << limitar<double>(2, 0.5, 5.5) << '\n';
    std::cout << limitar(std::string{"beta"}, std::string{"alfa"}, std::string{"omega"}) << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
10
2
beta
```

2. *Plantilla genérica sobre `std::vector<T>` con `const&`*
```cpp
#include <iostream>
#include <string>
#include <vector>

template <typename T>
void imprimirLista(const std::vector<T>& elementos, const std::string& titulo) {
    std::cout << titulo << ":";
    for (const auto& el : elementos) {
        std::cout << ' ' << el;
    }
    std::cout << '\n';
}

int main() {
    std::vector<int> numeros{10, 20, 30};
    std::vector<std::string> nombres{"Ada", "Linus"};

    imprimirLista(numeros, "Números");
    imprimirLista(nombres, "Nombres");
    return 0;
}
```
- `expectedOutput`:
```text
Números: 10 20 30
Nombres: Ada Linus
```

**Ejercicios prácticos**:

1. **`cpp-u6-l1-ex1` — Intercambio genérico `intercambiar<T>`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar una plantilla de función con parámetros por referencia `T&`.
   - **Enunciado**: Implementa `template <typename T> void intercambiar(T& a, T& b)` y pruébala primero con dos `int` (`3` y `9`) y luego con dos `std::string` (`"izq"` y `"der"`). Imprime:
     `9 3`
     `der izq`
   - **initialCode**:
```cpp
#include <iostream>
#include <string>
#include <utility>

// Implementa template <typename T> void intercambiar(T& a, T& b)

int main() {
    int x{3}, y{9};
    intercambiar(x, y);
    std::cout << x << ' ' << y << '\n';

    std::string s1{"izq"}, s2{"der"};
    intercambiar(s1, s2);
    std::cout << s1 << ' ' << s2 << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
9 3
der izq
```
   - **Validación**: `mustContain: ["template <typename T>", "T& a", "T& b"]`.
   - **hint**: `T temp = std::move(a); a = std::move(b); b = std::move(temp);` (o copia simple `T temp = a;`).

2. **`cpp-u6-l1-ex2` — Contar ocurrencias en cualquier `std::vector<T>`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar `template <typename T>`, `const std::vector<T>&` y el requisito `operator==`.
   - **Enunciado**: Implementa `template <typename T> int contarValor(const std::vector<T>& lista, const T& objetivo)` que cuente cuántas veces aparece `objetivo` en `lista`. Pruébala sobre `{1, 2, 1, 3, 1}` buscando `1` y sobre `{"ok", "err", "ok"}` buscando `std::string{"ok"}`. Imprime `3 | 2`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>
#include <vector>

// Implementa contarValor<T>

int main() {
    std::vector<int> nums{1, 2, 1, 3, 1};
    std::vector<std::string> estados{"ok", "err", "ok"};
    std::cout << contarValor(nums, 1) << " | " << contarValor(estados, std::string{"ok"}) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
3 | 2
```
   - **Validación**: `mustContain: ["template <typename T>", "const std::vector<T>&", "const T&"]`.
   - **hint**: Recorre con `for (const auto& elem : lista)` y si `elem == objetivo` incrementa `conteo`.

3. **`cpp-u6-l1-ex3` — Resolver deducción ambigua con tipos distintos** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Diagnosticar errores de deducción entre `int` y `double` o entre literales `const char*` y `std::string`.
   - **Enunciado**: El código siguiente falla al compilar porque `mayor(10, 12.5)` mezcla `int` con `double` y `mayor("uno", "dos")` compararía punteros en lugar de texto. Resuélvelo invocando `mayor<double>(10, 12.5)` y `mayor<std::string>("uno", "dos")` (usando `const T&` o `T` por valor). Salida esperada:
     `12.5`
     `uno`
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

template <typename T>
T mayor(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    std::cout << mayor(10, 12.5) << '\n';
    std::cout << mayor("uno", "dos") << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
12.5
uno
```
   - **Validación**: `mustContain: ["mayor<double>", "mayor<std::string>"]`.
   - **hint**: Especifica el argumento de plantilla explícito en ambas llamadas: `mayor<double>(10, 12.5)` y `mayor<std::string>("uno", "dos")`.

4. **`cpp-u6-l1-ex4` — Sumador genérico seguro con dos parámetros de plantilla** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Definir plantillas con dos tipos `<typename T, typename U>` y deducción de retorno `auto`.
   - **Enunciado**: Implementa `template <typename T, typename U> auto sumarMixto(const T& a, const U& b)` que devuelva `a + b` (C++17 deduce el tipo común automáticamente con `auto`). Luego define `template <typename T> bool estaEnRango(const T& v, const T& min, const T& max)`. En `main`, calcula `auto res = sumarMixto(10, 4.5);` y verifica `estaEnRango(res, 10.0, 20.0)` para imprimir `14.5: en rango`.
   - **initialCode**:
```cpp
#include <iostream>

// Implementa sumarMixto<T, U> y estaEnRango<T>

int main() {
    auto res = sumarMixto(10, 4.5);
    std::cout << res << ": " << (estaEnRango(res, 10.0, 20.0) ? "en rango" : "fuera") << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
14.5: en rango
```
   - **Validación**: `mustContain: ["typename T, typename U", "auto sumarMixto", "estaEnRango"]`.
   - **hint**: `estaEnRango` simplemente retorna `v >= min && v <= max;`.

---

#### Lección U6-L02: Plantillas de clase y múltiples parámetros de tipo

- **Código**: `U6-L02`
- **Título**: Plantillas de clase y múltiples parámetros de tipo
- **previousTitles**: `[]` *(lección nueva sobre estructuras genéricas `<T>` y `<K, V>`)*
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: `U6-L01`

**Objetivo pedagógico y Contexto práctico**:
Construir clases parametrizadas por uno o varios tipos (`template <typename T>` y `template <typename K, typename V>`), incluyendo contenedores acotados y pares clave-valor propios, comprendiendo cómo C++17 simplifica su instanciación mediante **CTAD** (*Class Template Argument Deduction*). Entender las plantillas de clase explica cómo funcionan internamente `std::vector<T>`, `std::array<T, N>` y `std::map<K, V>`.

**Teoría detallada**:
Así como las funciones pueden parametrizarse, una clase completa también puede depender de uno o más tipos genéricos (e incluso valores enteros constantes no-tipo como el tamaño `std::size_t N` en `std::array`):
```cpp
template <typename K, typename V>
class Entrada {
    K clave_;
    V valor_;
public:
    Entrada(K clave, V valor) : clave_(clave), valor_(valor) {}
    const K& clave() const { return clave_; }
    const V& valor() const { return valor_; }
};
```
En C++17, además de instanciar explícitamente escribiendo `Entrada<std::string, int> e("edad", 30);`, contamos con **CTAD** (*Class Template Argument Deduction*): si los tipos son deducibles desde el constructor, basta `Entrada e(std::string{"edad"}, 30);` y el compilador deduce `Entrada<std::string, int>`.

Si defines un método fuera del cuerpo de la plantilla de clase, debes repetir la cabecera `template <typename T>` y calificar con `Clase<T>::metodo(...)`; definir métodos cortos directamente dentro de la clase mantiene el código limpio y legible.

**Comparación / Errores comunes**:
- **C++14 vs C++17 (CTAD)**: antes de C++17 era obligatorio escribir los tipos entre `< >` al instanciar clases (por ejemplo `std::pair<int, double>(1, 2.5)`); C++17 deduce los parámetros de plantilla directamente desde los argumentos del constructor.
- **Error común con CTAD y literales**: `Entrada e("id", 10);` deduce `K = const char*`; si deseas `std::string`, especifícalo explícitamente (`Entrada<std::string, int>`) o pasa `std::string{"id"}`.
- **Error común en métodos de clase genérica**: olvidar marcar los getters como `const`, impidiendo usar la clase genérica cuando se pasa por `const&`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Plantilla `<typename T>`**: `Caja<T>` encapsula un almacenamiento genérico y expone operaciones tipadas.
2. **Paso 2 — Múltiples tipos `<K, V>`**: `Registro<std::string, double>` enlaza dos tipos distintos en una misma estructura.
3. **Paso 3 — Parámetro no-tipo `<T, std::size_t N>`**: `BufferFijo<int, 4>` fija la capacidad máxima directamente en tiempo de compilación.
4. **Paso 4 — CTAD en C++17**: `Par p(10, 3.14);` deduce automáticamente `Par<int, double>`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Plantilla de clase con parámetro de tipo y parámetro entero no-tipo*
```cpp
#include <array>
#include <cstddef>
#include <iostream>

template <typename T, std::size_t Cap>
class PilaFija {
    std::array<T, Cap> datos_{};
    std::size_t tam_{0};
public:
    bool push(const T& valor) {
        if (tam_ >= Cap) return false;
        datos_[tam_++] = valor;
        return true;
    }
    std::size_t size() const { return tam_; }
    const T& top() const { return datos_.at(tam_ - 1); }
};

int main() {
    PilaFija<int, 2> pila;
    std::cout << std::boolalpha << pila.push(10) << ' ' << pila.push(20) << ' ' << pila.push(30) << '\n';
    std::cout << "Tope: " << pila.top() << " | Tamaño: " << pila.size() << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
true true false
Tope: 20 | Tamaño: 2
```

2. *Plantilla `<K, V>` y deducción automática CTAD en C++17*
```cpp
#include <iostream>
#include <string>

template <typename K, typename V>
class ParEtiquetado {
    K clave_;
    V valor_;
public:
    ParEtiquetado(K clave, V valor) : clave_(clave), valor_(valor) {}
    void imprimir() const {
        std::cout << clave_ << " => " << valor_ << '\n';
    }
};

int main() {
    ParEtiquetado<std::string, int> p1("puerto", 8080);
    ParEtiquetado p2(std::string{"tasa"}, 0.75); // CTAD C++17

    p1.imprimir();
    p2.imprimir();
    return 0;
}
```
- `expectedOutput`:
```text
puerto => 8080
tasa => 0.75
```

**Ejercicios prácticos**:

1. **`cpp-u6-l2-ex1` — Contenedor `CajaSegura<T>`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir una plantilla de clase simple con constructor, getter `const` y setter.
   - **Enunciado**: Implementa `template <typename T> class CajaSegura` con atributo privado `T valor_;`, constructor `explicit CajaSegura(T v)`, método `const T& obtener() const` y `void actualizar(const T& nuevo)`. Instancia `CajaSegura<int> c1(10);` (actualízalo a `25`) y `CajaSegura<std::string> c2("OK");` e imprime `25 | OK`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

// Define template <typename T> class CajaSegura

int main() {
    CajaSegura<int> c1(10);
    c1.actualizar(25);
    CajaSegura<std::string> c2("OK");
    std::cout << c1.obtener() << " | " << c2.obtener() << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
25 | OK
```
   - **Validación**: `mustContain: ["template <typename T>", "class CajaSegura", "obtener() const"]`.
   - **hint**: Inicializa `valor_` en `: valor_(v) {}`.

2. **`cpp-u6-l2-ex2` — Par multiparamétrico `Resultado<T, E>`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Parametrizar una clase con dos tipos `<typename T, typename E>` para modelar éxito o error.
   - **Enunciado**: Completa `template <typename T, typename E> class Resultado` que represente un éxito (`T dato_`) o un error (`E error_`) según `bool ok_;`. Agrega fábricas o constructores claros: `static Resultado exito(T d)` y `static Resultado fallo(E e)`, más `bool esOk() const`, `const T& dato() const` y `const E& error() const`. Prueba `Resultado<int, std::string>::exito(42)` y `Resultado<int, std::string>::fallo("Sin conexión")`. Imprime:
     `OK: 42`
     `ERR: Sin conexión`
   - **initialCode**:
```cpp
#include <iostream>
#include <string>

template <typename T, typename E>
class Resultado {
    bool ok_;
    T dato_{};
    E error_{};
    Resultado(bool ok, T d, E e) : ok_(ok), dato_(d), error_(e) {}
public:
    // Implementa static exito(T d), static fallo(E e), esOk(), dato() y error()
};

int main() {
    auto r1 = Resultado<int, std::string>::exito(42);
    auto r2 = Resultado<int, std::string>::fallo("Sin conexión");
    if (r1.esOk()) std::cout << "OK: " << r1.dato() << '\n';
    if (!r2.esOk()) std::cout << "ERR: " << r2.error() << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
OK: 42
ERR: Sin conexión
```
   - **Validación**: `mustContain: ["static Resultado exito(", "static Resultado fallo(", "bool esOk() const"]`.
   - **hint**: `exito(T d)` llama `return Resultado(true, d, E{});` y `fallo(E e)` llama `return Resultado(false, T{}, e);`.

3. **`cpp-u6-l2-ex3` — Reparar parámetro de clase olvidado en método externo** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir la sintaxis al definir un método de plantilla fuera de la clase o unificarlo dentro, y añadir `const`.
   - **Enunciado**: El código siguiente no compila porque al definir `Acumulador::sumar` y `Acumulador::total` fuera de la clase se omitió `template <typename T>` y `<T>::`, además de faltar `const` en `total()`. Repara la definición para imprimir `Total: 15.5`.
   - **initialCode**:
```cpp
#include <iostream>

template <typename T>
class Acumulador {
    T suma_{};
public:
    void agregar(const T& v);
    T total();
};

void Acumulador::agregar(const T& v) {
    suma_ += v;
}

T Acumulador::total() {
    return suma_;
}

int main() {
    const Acumulador<double> vacio;
    Acumulador<double> acc;
    acc.agregar(10.0);
    acc.agregar(5.5);
    std::cout << "Total: " << (acc.total() + vacio.total()) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Total: 15.5
```
   - **Validación**: `mustContain: ["Acumulador<T>::agregar", "Acumulador<T>::total() const"]`.
   - **hint**: Agrega `template <typename T>` antes de cada definición externa, cambia `Acumulador::` por `Acumulador<T>::` y añade `const` en `total()`.

4. **`cpp-u6-l2-ex4` — Cola circular genérica de historial `<T, N>`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar plantilla de clase `<typename T, std::size_t N>` con `std::array`, índice modular y `const`.
   - **Enunciado**: Implementa `template <typename T, std::size_t N> class Historial` usando `std::array<T, N> buf_{};` y `std::size_t conteo_{0};`. Su método `void registrar(const T& elem)` inserta en `buf_[conteo_ % N] = elem; ++conteo_;` (sobrescribiendo los más antiguos al superar `N`). Añade `std::size_t guardados() const` (`conteo_ < N ? conteo_ : N`) y `const T& en(std::size_t i) const` (`return buf_.at(i);`). Con `Historial<std::string, 2> h;`, registra `"A"`, `"B"` y `"C"`, e imprime `Tamaño: 2 | [0]=C [1]=B`.
   - **initialCode**:
```cpp
#include <array>
#include <cstddef>
#include <iostream>
#include <string>

// Implementa Historial<T, N>

int main() {
    Historial<std::string, 2> h;
    h.registrar("A");
    h.registrar("B");
    h.registrar("C");
    std::cout << "Tamaño: " << h.guardados() << " | [0]=" << h.en(0) << " [1]=" << h.en(1) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Tamaño: 2 | [0]=C [1]=B
```
   - **Validación**: `mustContain: ["template <typename T, std::size_t N>", "std::array<T, N>", "% N"]`.
   - **hint**: `"A"` va a índice `0`, `"B"` a índice `1` y `"C"` (`2 % 2 == 0`) sobrescribe el índice `0`.

---

#### Lección U6-L03: Expresiones lambda, capturas y `std::function`

- **Código**: `U6-L03`
- **Título**: Expresiones lambda, capturas y `std::function`
- **previousTitles**: `[]` *(lección nueva sobre programación funcional con lambdas en STL)*
- **Duración estimada**: 40 min
- **xpReward**: 40
- **Prerequisito**: `U6-L02`

**Objetivo pedagógico y Contexto práctico**:
Crear funciones anónimas en línea mediante **expresiones lambda**, controlar qué variables externas capturan (`[=]`, `[&]`, `[x]`, `[&x]`), combinarlas limpiamente con `std::sort`, `std::count_if` y `std::transform`, y almacenar invocables tipados en `std::function` (`<functional>`). En filtros dinámicos, comparadores personalizados y callbacks, las lambdas eliminan decenas de funciones auxiliares sueltas.

**Teoría detallada**:
Hasta ahora, al usar `std::count_if` o `std::sort` teníamos que definir una función auxiliar fuera de `main`, alejando la regla del lugar donde se utiliza y sin poder usar variables locales del ámbito como un umbral dinámico. Una **expresión lambda** resuelve ambos problemas con una sintaxis compacta:
```cpp
[captura](parametros) -> retorno_opcional { cuerpo }
```
La lista de **captura `[...]`** define qué variables del entorno local puede ver la lambda:
- **`[]`**: no captura ninguna variable externa.
- **`[x]`**: captura `x` **por valor** (copia inmutable dentro de la lambda).
- **`[&x]`**: captura `x` **por referencia** (permite leer el valor actual y modificar la variable original).
- **`[=]`** y **`[&]`**: capturan por valor o por referencia todas las variables mencionadas automáticamente (aunque se recomienda capturar explícitamente `[umbral]` o `[&total]` para mayor claridad y evitar referencias colgantes).

Cada lambda tiene un tipo único anónimo generado por el compilador; por ello se guarda en variables `auto` o se pasa directamente a algoritmos de `<algorithm>`. Cuando necesitas guardar distintas lambdas o funciones en una variable o parámetro con un tipo unificado (por ejemplo un vector de callbacks), se utiliza **`std::function<Retorno(Args...)>`** de `<functional>`.

**Comparación / Errores comunes**:
- **Lambda directa (`auto`) vs `std::function`**: pasa lambdas con `auto` o plantillas cuando sea posible (cero sobrecarga); usa `std::function<int(int)>` cuando debas almacenar callbacks intercambiables en contenedores o miembros de clase.
- **Error común (captura por valor vs referencia)**: si capturas `[contador]` por valor e intentas hacer `++contador;`, no compilará salvo que añadas `mutable` (y aun así solo cambiaría la copia interna); para mutar el contador real usa `[&contador]`.
- **Error común (referencia colgante)**: devolver una lambda que captura `[&local]` tras finalizar la función deja la referencia apuntando a memoria destruida; para lambdas que sobreviven al ámbito usa captura por valor `[local]`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Lambda pura `[]`**: `[](int a, int b) { return a > b; }` ordena descendentemente en `std::sort` sin crear funciones globales.
2. **Paso 2 — Captura por valor `[limite]`**: Congela el valor de `limite` al crear la lambda para filtrar en `std::count_if`.
3. **Paso 3 — Captura por referencia `[&suma]`**: Acumula resultados sobre la variable `suma` de `main`.
4. **Paso 4 — Polimorfismo funcional (`std::function`)**: `std::function<int(int)> op` almacena cualquier invocable compatible con esa firma.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Lambdas con `std::sort`, `std::count_if` y captura por valor `[umbral]`*
```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Jugador {
    std::string nombre;
    int puntos;
};

int main() {
    std::vector<Jugador> tabla{{"Luis", 40}, {"Ana", 95}, {"Eva", 72}};

    std::sort(tabla.begin(), tabla.end(), [](const Jugador& a, const Jugador& b) {
        return a.puntos > b.puntos;
    });

    int umbral{70};
    auto destacados = std::count_if(tabla.begin(), tabla.end(), [umbral](const Jugador& j) {
        return j.puntos >= umbral;
    });

    std::cout << "Líder: " << tabla.front().nombre << " (" << tabla.front().puntos << ")\n";
    std::cout << "Destacados (>=70): " << destacados << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Líder: Ana (95)
Destacados (>=70): 2
```

2. *Captura por referencia `[&]` y vector de `std::function`*
```cpp
#include <functional>
#include <iostream>
#include <vector>

int main() {
    int factor{3};
    int acumulado{0};

    std::vector<std::function<void(int)>> pasos;
    pasos.push_back([&acumulado, factor](int x) { acumulado += x * factor; });
    pasos.push_back([&acumulado](int x) { acumulado += x; });

    for (const auto& fn : pasos) {
        fn(4);
    }

    std::cout << "Acumulado: " << acumulado << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
Acumulado: 16
```

**Ejercicios prácticos**:

1. **`cpp-u6-l3-ex1` — Ordenar cadenas por longitud con lambda** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Pasar una lambda comparadora `[]` a `std::sort`.
   - **Enunciado**: Ordena `std::vector<std::string> palabras{"estrella", "sol", "planeta", "luz"};` de menor a mayor longitud (`.size()`) usando `std::sort` y una expresión lambda. Si hay empate en longitud (`"sol"` y `"luz"`), ordena alfabéticamente (`a < b`). Imprime cada palabra separada por un espacio.
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> palabras{"estrella", "sol", "planeta", "luz"};
    // Ordena por longitud ascendente (y alfabético en empate) con una lambda
    for (std::size_t i{0}; i < palabras.size(); ++i) {
        std::cout << (i > 0 ? " " : "") << palabras[i];
    }
    std::cout << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
luz sol planeta estrella
```
   - **Validación**: `mustContain: ["std::sort(", "[]("]`.
   - **hint**: Dentro de la lambda: `if (a.size() != b.size()) return a.size() < b.size(); return a < b;`.

2. **`cpp-u6-l3-ex2` — Captura por valor y por referencia en `<algorithm>`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar captura explícita `[minimo]` en `std::count_if` y `[&suma]` en `std::for_each`.
   - **Enunciado**: Dada `std::vector<int> ventas{15, 40, 8, 55, 22};` e `int minimo{20};`, usa `std::count_if` capturando `[minimo]` para contar cuántas ventas son `>= minimo` (`3`), y luego `std::for_each` capturando `[&suma, minimo]` para sumar únicamente las ventas `>= minimo` (`117`). Imprime `Mayores: 3 | Suma: 117`.
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> ventas{15, 40, 8, 55, 22};
    int minimo{20};
    int suma{0};
    // Usa std::count_if y std::for_each con capturas explícitas
    return 0;
}
```
   - **expectedOutput**:
```text
Mayores: 3 | Suma: 117
```
   - **Validación**: `mustContain: ["std::count_if(", "std::for_each(", "[minimo]", "[&suma"]`.
   - **hint**: En `std::for_each`, pasa `[&suma, minimo](int v) { if (v >= minimo) suma += v; }`.

3. **`cpp-u6-l3-ex3` — Reparar captura por valor inmutable y fuga en bucle** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un intento de modificar una variable capturada por valor `[total]` y evitar error al capturar sin referencia.
   - **Enunciado**: El código siguiente no compila porque intenta modificar `total` dentro de una lambda que lo capturó por valor (`[total]`). Cambia la captura a `[&total]` para que sume los elementos de `datos` e imprima `Total: 60`.
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> datos{10, 20, 30};
    int total{0};
    std::for_each(datos.begin(), datos.end(), [total](int n) {
        total += n;
    });
    std::cout << "Total: " << total << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Total: 60
```
   - **Validación**: `mustContain: ["[&total]"]`.
   - **hint**: Reemplaza `[total]` por `[&total]` en la lista de captura de la lambda.

4. **`cpp-u6-l3-ex4` — Pipeline parametrizado con `std::function` y lambdas** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `std::function`, funciones de orden superior y lambdas con `std::transform`.
   - **Enunciado**: Escribe `int aplicarCadena(int valor, const std::vector<std::function<int(int)>>& pasos)` que pase `valor` secuencialmente por cada función de `pasos` y devuelva el resultado final. En `main`, crea un factor local `int bono{5};` y llena `pasos` con tres lambdas: `x * 2`, `x + bono` (capturando `[bono]`), y `x - 3`. Llama `aplicarCadena(10, pasos)` (`((10 * 2) + 5) - 3 = 22`) e imprime `Resultado: 22`.
   - **initialCode**:
```cpp
#include <functional>
#include <iostream>
#include <vector>

// Implementa aplicarCadena

int main() {
    int bono{5};
    std::vector<std::function<int(int)>> pasos;
    // Agrega las 3 lambdas e imprime Resultado: 22
    return 0;
}
```
   - **expectedOutput**:
```text
Resultado: 22
```
   - **Validación**: `mustContain: ["std::function<int(int)>", "[bono]"]`.
   - **hint**: En `aplicarCadena`, recorre `for (const auto& f : pasos) { valor = f(valor); } return valor;`.

---

#### Examen de la Unidad 6: Programación genérica y funcional

- **ID del examen**: `cpp-u6-exam`
- **Título**: Examen de la Unidad 6: Programación genérica y funcional (`plantillas-y-lambdas-cpp`)
- **Recompensa**: `60 XP` y desbloqueo de la Unidad 7 (`cpp17-avanzado`)

##### Parte 1 — Teoría

1. **`cpp-u6-q1`** *(Tema: Plantillas de función)*
   - **Enunciado**: ¿En qué momento resuelve e instancia el compilador una plantilla como `template <typename T> T doble(T x)`?
   - **Opciones**:
     - `A`: En tiempo de compilación, generando una versión concreta por cada tipo `T` utilizado.
     - `B`: En tiempo de ejecución mediante reflexión dinámica.
     - `C`: Solo cuando se incluye `<functional>`.
     - `D`: Únicamente si `T` hereda de una clase abstracta.
   - **Respuesta correcta**: `A`
   - **Explicación**: Las plantillas ofrecen polimorfismo estático: el compilador genera código especializado al compilar para cada tipo invocado.

2. **`cpp-u6-q2`** *(Tema: Deducción de argumentos de plantilla)*
   - **Enunciado**: Si defines `template <typename T> T minimo(T a, T b)`, ¿por qué falla al compilar `minimo(5, 3.2)`?
   - **Opciones**:
     - `A`: Porque `double` no soporta el operador `<`.
     - `B`: Porque `5` es `int` y `3.2` es `double`, impidiendo deducir un único tipo `T` sin ambigüedad.
     - `C`: Porque las plantillas no aceptan literales numéricos.
     - `D`: Porque falta usar `std::move`.
   - **Respuesta correcta**: `B`
   - **Explicación**: La deducción de plantilla exige coincidencia exacta en un parámetro único `T`; se resuelve indicando `minimo<double>(5, 3.2)` o usando dos parámetros `<T, U>`.

3. **`cpp-u6-q3`** *(Tema: CTAD en C++17)*
   - **Enunciado**: ¿Qué permite hacer el estándar C++17 con la característica CTAD (*Class Template Argument Deduction*)?
   - **Opciones**:
     - `A`: Capturar variables globales en lambdas sin escribir `[]`.
     - `B`: Convertir cualquier `std::vector` en `std::array`.
     - `C`: Omitir los argumentos `<...>` al instanciar una clase plantilla cuando sus tipos pueden deducirse del constructor (ej. `std::pair p(1, 2.5);`).
     - `D`: Eliminar destructores virtuales en jerarquías polimórficas.
   - **Respuesta correcta**: `C`
   - **Explicación**: CTAD deduce los parámetros de plantilla de clase directamente desde los argumentos pasados al constructor.

4. **`cpp-u6-q4`** *(Tema: Capturas en lambdas)*
   - **Enunciado**: ¿Qué diferencia existe entre capturar `[x]` y `[&x]` dentro de una expresión lambda?
   - **Opciones**:
     - `A`: `[x]` la hace asíncrona; `[&x]` la hace síncrona.
     - `B`: `[x]` solo funciona con `int`; `[&x]` funciona con cualquier tipo.
     - `C`: No hay diferencia en C++17.
     - `D`: `[x]` guarda una copia inmutable del valor al crearse la lambda; `[&x]` referencia la variable externa permitiendo observar cambios y modificarla.
   - **Respuesta correcta**: `D`
   - **Explicación**: Capturar por valor congela una copia independiente; capturar por referencia enlaza la variable original (siempre cuidando que siga viva mientras exista la lambda).

5. **`cpp-u6-q5`** *(Tema: `std::function`)*
   - **Enunciado**: ¿Cuándo conviene usar `std::function<int(int)>` en lugar de `auto` o un parámetro de plantilla?
   - **Opciones**:
     - `A`: Cuando necesitas almacenar múltiples lambdas o funciones distintas con la misma firma dentro de un `std::vector` o atributo de clase.
     - `B`: Siempre en bucles `for` para mejorar velocidad.
     - `C`: Únicamente para declarar constructores `explicit`.
     - `D`: Cuando la función no recibe argumentos.
   - **Respuesta correcta**: `A`
   - **Explicación**: Cada lambda tiene su propio tipo anónimo único; `std::function` borra ese tipo tras una interfaz común permitiendo colecciones homogéneas de invocables.

##### Parte 2 — Práctica

1. **`cpp-u6-p1` — Contenedor genérico `FiltroAcotado<T>` con predicado lambda**
   - **Habilidad evaluada**: Combinar plantilla de clase `<typename T>`, `std::vector<T>`, `std::function` y una lambda con captura.
   - **Enunciado**: Implementa una plantilla de clase `template <typename T> class Coleccion` que encapsule un `std::vector<T> datos_;` con métodos `void agregar(const T& v)` y `int contarSi(const std::function<bool(const T&)>& pred) const` (usando `std::count_if`). En `main`, crea `Coleccion<int> c;`, agrega `10`, `25`, `40`, `18`, define `int piso{20};` y llama `c.contarSi` con una lambda que capture `[piso]` para imprimir `Cumplen: 2`.
   - **initialCode**:
```cpp
#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

// Implementa template <typename T> class Coleccion

int main() {
    Coleccion<int> c;
    c.agregar(10);
    c.agregar(25);
    c.agregar(40);
    c.agregar(18);
    int piso{20};
    // Usa c.contarSi con una lambda capturando [piso]
    return 0;
}
```
   - **expectedOutput**:
```text
Cumplen: 2
```
   - **Validación**: `mustContain: ["template <typename T>", "std::count_if(", "std::function<bool(", "[piso]"]`.
   - **hint**: `return static_cast<int>(std::count_if(datos_.begin(), datos_.end(), pred));`.

2. **`cpp-u6-p2` — Ordenamiento y transformación genérica con lambdas**
   - **Habilidad evaluada**: Integrar plantilla de función sobre `std::vector<T>`, `std::sort` con lambda y `std::transform` con captura.
   - **Enunciado**: Define una plantilla de función `template <typename T> void ordenarDesc(std::vector<T>& v)` que ordene `v` de mayor a menor usando `std::sort` y una lambda comparadora (`a > b`). En `main`, ordena `std::vector<int> valores{5, 12, 3, 9};` con `ordenarDesc(valores);`, luego aplica `std::transform` con `int ajuste{1};` capturado por valor para sumar `1` a cada elemento en el propio vector (`valores.begin()` como destino) e imprime `13 10 6 4`.
   - **initialCode**:
```cpp
#include <algorithm>
#include <iostream>
#include <vector>

// Define template <typename T> void ordenarDesc(std::vector<T>& v)

int main() {
    std::vector<int> valores{5, 12, 3, 9};
    int ajuste{1};
    // Llama ordenarDesc, aplica std::transform sumando ajuste e imprime 13 10 6 4
    return 0;
}
```
   - **expectedOutput**:
```text
13 10 6 4
```
   - **Validación**: `mustContain: ["template <typename T>", "std::sort(", "std::transform(", "[ajuste]"]`.
   - **hint**: `std::transform(valores.begin(), valores.end(), valores.begin(), [ajuste](int x) { return x + ajuste; });`.

---

### Unidad 7: C++17 avanzado y código robusto (`cpp17-avanzado`)

#### Lección U7-L01: Semántica de movimiento y `std::move`

- **Código**: `U7-L01`
- **Título**: Semántica de movimiento y `std::move`
- **previousTitles**: `[]` *(lección nueva sobre lvalues, rvalues y transferencia sin copias)*
- **Duración estimada**: 40 min
- **xpReward**: 45
- **Prerequisito**: Examen U6

**Objetivo pedagógico y Contexto práctico**:
Comprender qué distingue a un *lvalue* de un *rvalue*, cómo funciona la **semántica de movimiento** (*move semantics*) mediante referencias rvalue (`T&&`) y cuándo usar `std::move` (`<utility>`) para transferir recursos internos en tiempo constante $O(1)$ en lugar de copiarlos. En inserciones dentro de `std::vector`, transferencia de grandes `std::string` o clases propietarias, mover evita duplicar memoria innecesariamente.

**Teoría detallada**:
En C++, cada expresión pertenece a una categoría de valor:
- Un **lvalue** tiene identidad y dirección persistente (por ejemplo una variable con nombre `std::string s = "datos";`). Copiarlo preserva `s` intacta.
- Un **rvalue** es un valor temporal a punto de desaparecer (como el resultado de `std::string{"abc"} + "def"` o el retorno local de una función). Como nadie volverá a usarlo, C++ puede **robar o transferir** su puntero de memoria interno en $O(1)$ en lugar de reservar memoria nueva y copiar cada byte.

Para habilitar ese mecanismo, una clase define un **constructor de movimiento** `Clase(Clase&& otro) noexcept` y un **operador de asignación por movimiento** `Clase& operator=(Clase&& otro) noexcept`. El doble ampersand `&&` indica una referencia *rvalue*.

Cuando tienes una variable con nombre (*lvalue*) que ya no vas a reutilizar y quieres forzar su movimiento hacia un `std::vector` o constructor, usas **`std::move(variable)`** (`<utility>`). Atención: `std::move` no mueve nada por sí mismo; simplemente convierte la expresión en una referencia *rvalue* autorizando al receptor a transferir los recursos de `variable`, dejándola en un estado válido pero indeterminado (típicamente vacía en `std::string` o `std::vector`). Además, al devolver una variable local desde una función (`return resultado;`), **no** escribas `return std::move(resultado);`: el compilador aplica **NRVO / RVO** (elisión de copia) o movimiento automático, y poner `std::move` puede bloquear la optimización.

**Comparación / Errores comunes**:
- **Copiar vs Mover**: copiar un `std::vector<int>` de un millón de elementos reserva un bloque nuevo y copia cada entero; moverlo solo transfiere el puntero al búfer y el tamaño (3 palabras de memoria), dejando vacío el vector origen.
- **Error común (`return std::move(local)`)**: inhibe la elisión de retorno (RVO) en C++17; devuelve simplemente `return local;`.
- **Error común**: usar `std::move` sobre un objeto `const` (`const std::string s = "x"; vec.push_back(std::move(s));`); como `const T&&` no puede robarse, C++ realiza silenciosamente una **copia**.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Copia tradicional**: `std::string b = a;` duplica todo el búfer en el heap; `a` y `b` mantienen copias independientes.
2. **Paso 2 — Transferencia con `std::move`**: `std::string b = std::move(a);` transfiere el puntero interno hacia `b` sin copiar caracteres.
3. **Paso 3 — Estado tras mover**: `a` queda vacía (`a.empty() == true`) y segura para destruirse o reasignarse.
4. **Paso 4 — `noexcept` en movimiento**: Marcar `Clase(Clase&&) noexcept` permite que `std::vector` mueva elementos al crecer en vez de copiarlos.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Mover un `std::string` y un `std::vector` hacia otra estructura en $O(1)$*
```cpp
#include <iostream>
#include <string>
#include <utility>
#include <vector>

int main() {
    std::string mensaje = "Registro extenso de telemetría";
    std::vector<std::string> historial;

    historial.push_back(std::move(mensaje));

    std::cout << "En historial: " << historial.front() << '\n';
    std::cout << "Origen vacío tras std::move: " << std::boolalpha << mensaje.empty() << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
En historial: Registro extenso de telemetría
Origen vacío tras std::move: true
```

2. *Constructor de copia vs constructor de movimiento (`T&& noexcept`)*
```cpp
#include <iostream>
#include <string>
#include <utility>

class Paquete {
    std::string carga_;
public:
    explicit Paquete(std::string carga) : carga_(std::move(carga)) {}
    Paquete(const Paquete& otro) : carga_(otro.carga_) {
        std::cout << "[Copia] " << carga_ << '\n';
    }
    Paquete(Paquete&& otro) noexcept : carga_(std::move(otro.carga_)) {
        std::cout << "[Movimiento] " << carga_ << '\n';
    }
    const std::string& carga() const { return carga_; }
};

int main() {
    Paquete p1("Datos");
    Paquete p2 = p1;            // copia
    Paquete p3 = std::move(p1); // movimiento
    std::cout << "p2=" << p2.carga() << " | p3=" << p3.carga() << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
[Copia] Datos
[Movimiento] Datos
p2=Datos | p3=Datos
```

**Ejercicios prácticos**:

1. **`cpp-u7-l1-ex1` — Transferir cadenas a un vector con `std::move`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `std::move` en `.push_back()` para evitar copias y verificar que el origen quedó vacío.
   - **Enunciado**: Dadas `std::string a{"Alpha"};` y `std::string b{"Beta"};`, muévelas a `std::vector<std::string> cola;` usando `std::move`. Imprime `Cola: Alpha, Beta | a vacía: true`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>
#include <utility>
#include <vector>

int main() {
    std::string a{"Alpha"};
    std::string b{"Beta"};
    std::vector<std::string> cola;
    // Mueve a y b a cola con std::move e imprime la línea esperada
    return 0;
}
```
   - **expectedOutput**:
```text
Cola: Alpha, Beta | a vacía: true
```
   - **Validación**: `mustContain: ["std::move(a)", "std::move(b)", ".empty()"]`.
   - **hint**: `cola.push_back(std::move(a));` y usa `std::boolalpha << a.empty()`.

2. **`cpp-u7-l1-ex2` — Constructor por movimiento `noexcept` en `std::vector`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Implementar constructor de movimiento `noexcept` y comprobar cómo `std::vector` lo elige al transferir temporales o `std::move`.
   - **Enunciado**: Completa la clase `Mensaje` añadiendo el constructor de movimiento `Mensaje(Mensaje&& otro) noexcept` que mueva `otro.texto_` y muestre `Movido: <texto_>`. En `main`, crea `Mensaje m("Alerta");` y muévelo a `std::vector<Mensaje> buzón;` con `buzon.push_back(std::move(m));`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>
#include <utility>
#include <vector>

class Mensaje {
    std::string texto_;
public:
    explicit Mensaje(std::string texto) : texto_(std::move(texto)) {}
    Mensaje(const Mensaje& otro) : texto_(otro.texto_) {
        std::cout << "Copiado: " << texto_ << '\n';
    }
    // Añade constructor de movimiento noexcept
};

int main() {
    std::vector<Mensaje> buzon;
    buzon.reserve(2);
    Mensaje m("Alerta");
    buzon.push_back(std::move(m));
    return 0;
}
```
   - **expectedOutput**:
```text
Movido: Alerta
```
   - **Validación**: `mustContain: ["Mensaje(Mensaje&&", "noexcept", "std::move(otro.texto_)"]`.
   - **hint**: `: texto_(std::move(otro.texto_)) { std::cout << "Movido: " << texto_ << '\n'; }`.

3. **`cpp-u7-l1-ex3` — Reparar `std::move` inefectivo sobre variable `const`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Diagnosticar por qué `std::move` sobre un objeto `const` dispara una copia silenciosa en lugar de mover.
   - **Enunciado**: El programa declara `const Etiqueta e("Prod");` e intenta moverla con `std::move(e)`, pero al ser `const`, C++ llama al constructor de copia e imprime `[Copia]`. Quita el `const` de `e` en `main` y añade `noexcept` al constructor de movimiento para que imprima `[Move] Prod`.
   - **initialCode**:
```cpp
#include <iostream>
#include <string>
#include <utility>

class Etiqueta {
    std::string nombre_;
public:
    explicit Etiqueta(std::string nombre) : nombre_(std::move(nombre)) {}
    Etiqueta(const Etiqueta& o) : nombre_(o.nombre_) {
        std::cout << "[Copia] " << nombre_ << '\n';
    }
    Etiqueta(Etiqueta&& o) : nombre_(std::move(o.nombre_)) {
        std::cout << "[Move] " << nombre_ << '\n';
    }
};

int main() {
    const Etiqueta e("Prod");
    Etiqueta destino = std::move(e);
    return 0;
}
```
   - **expectedOutput**:
```text
[Move] Prod
```
   - **Validación**: `mustContain: ["Etiqueta e(\"Prod\")", "noexcept"]`.
   - **hint**: Cambia `const Etiqueta e("Prod");` a `Etiqueta e("Prod");` y agrega `noexcept` tras `Etiqueta(Etiqueta&& o)`.

4. **`cpp-u7-l1-ex4` — Intercambio eficiente por movimiento `moverSwap<T>`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar plantilla de función con `std::move` para intercambiar contenedores pesados sin copias.
   - **Enunciado**: Implementa `template <typename T> void moverSwap(T& a, T& b)` usando tres movimientos con `std::move`. Pruébala sobre dos `std::vector<int>` (`v1{1, 2}` y `v2{10, 20, 30}`), e imprime `v1.size()=3 | v2.size()=2 | v1[0]=10`.
   - **initialCode**:
```cpp
#include <iostream>
#include <utility>
#include <vector>

// Define moverSwap(T& a, T& b) usando std::move

int main() {
    std::vector<int> v1{1, 2};
    std::vector<int> v2{10, 20, 30};
    moverSwap(v1, v2);
    std::cout << "v1.size()=" << v1.size() << " | v2.size()=" << v2.size()
              << " | v1[0]=" << v1.at(0) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
v1.size()=3 | v2.size()=2 | v1[0]=10
```
   - **Validación**: `mustContain: ["template <typename T>", "std::move(a)", "std::move(b)", "std::move(temp)"]`.
   - **hint**: `T temp = std::move(a); a = std::move(b); b = std::move(temp);`.

---

#### Lección U7-L02: `std::optional`, `std::variant`, `std::visit` y Structured Bindings

- **Código**: `U7-L02`
- **Título**: `std::optional`, `std::variant`, `std::visit` y Structured Bindings
- **previousTitles**: `[]` *(lección nueva sobre tipos algebraicos y descomposición en C++17)*
- **Duración estimada**: 45 min
- **xpReward**: 45
- **Prerequisito**: `U7-L01`

**Objetivo pedagógico y Contexto práctico**:
Adoptar las herramientas estrella de C++17 para modelar datos con seguridad de tipos: `std::optional<T>` (`<optional>`) para valores que pueden faltar sin usar valores mágicos (`-1` o `nullptr`), `std::variant<Ts...>` + `std::visit` (`<variant>`) como unión tipada segura, y **Structured Bindings** (`auto [clave, valor] = ...`) para desempaquetar pares, tuplas y mapas de forma limpia.

**Teoría detallada**:
C++17 introdujo tres características que transforman la legibilidad y seguridad del código moderno:

1. **`std::optional<T>`** (`<optional>`): representa un valor de tipo `T` que puede estar presente o ausente (`std::nullopt`). Puedes comprobar si contiene un dato con `if (res.has_value())` o `if (res)`, leerlo con `*res` / `.value()`, o proveer un respaldo elegante con **`res.value_or(valor_por_defecto)`**. Así eliminas retornos ambiguos como `-1` o `""`.
2. **Structured Bindings (`auto [a, b] = ...`)**: permiten desempaquetar directamente tuplas, `std::pair`, structs sencillos y entradas de `std::map` sin escribir `.first` y `.second`:
   `for (const auto& [clave, valor] : mapa) { ... }`.
3. **`std::variant<A, B, ...>` y `std::visit`** (`<variant>`): es una unión segura en tiempo de compilación que almacena **exactamente uno** de los tipos listados en cada instante. Se inspecciona con `std::holds_alternative<T>(v)` / `std::get<T>(v)` o, de manera exhaustiva y limpia, pasando un visitante a **`std::visit(visitante, v)`** (por ejemplo una lambda genérica `[](const auto& val)` combinada con `if constexpr (std::is_same_v<...>)`).

**Comparación / Errores comunes**:
- **`std::optional<T>` vs puntero crudo `T*`**: `std::optional` almacena el valor directamente sin reservar memoria en el heap y expresa claramente la ausencia con `std::nullopt`.
- **Error común en `std::optional`**: llamar a `.value()` o `*opt` cuando `opt == std::nullopt` lanza `std::bad_optional_access` o provoca fallo; usa `if (opt)` o `.value_or(...)`.
- **Error común en `std::variant`**: llamar a `std::get<int>(v)` cuando `v` contiene actualmente un `std::string` lanza `std::bad_variant_access`; usa `std::visit` o `std::get_if<T>(&v)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `std::optional<int>`**: Contiene un `int` válido o `std::nullopt`; `.value_or(0)` garantiza siempre un entero utilizable.
2. **Paso 2 — Structured Binding**: `for (const auto& [nombre, edad] : mapa)` enlaza `nombre` a `.first` y `edad` a `.second` sin copiar.
3. **Paso 3 — `std::variant<int, std::string>`**: Cambia dinámicamente de tipo activo entre `int` y `std::string` manteniendo seguridad de tipos.
4. **Paso 4 — `std::visit` con `if constexpr`**: Despacha en compilación la rama exacta que coincide con el tipo contenido actualmente en el `variant`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`std::optional` y Structured Bindings en `std::map`*
```cpp
#include <iostream>
#include <map>
#include <optional>
#include <string>

std::optional<int> buscarPuerto(const std::map<std::string, int>& servicios, const std::string& nombre) {
    if (auto it = servicios.find(nombre); it != servicios.end()) {
        return it->second;
    }
    return std::nullopt;
}

int main() {
    std::map<std::string, int> puertos{{"http", 80}, {"https", 443}};

    for (const auto& [servicio, puerto] : puertos) {
        std::cout << servicio << " -> " << puerto << '\n';
    }

    auto p1 = buscarPuerto(puertos, "https");
    auto p2 = buscarPuerto(puertos, "ssh");
    std::cout << "HTTPS: " << p1.value_or(-1) << " | SSH: " << p2.value_or(-1) << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
http -> 80
https -> 443
HTTPS: 443 | SSH: -1
```

2. *`std::variant` y `std::visit` con `if constexpr` en C++17*
```cpp
#include <iostream>
#include <string>
#include <type_traits>
#include <variant>

using Respuesta = std::variant<int, std::string>;

void imprimirRespuesta(const Respuesta& r) {
    std::visit([](const auto& valor) {
        using T = std::decay_t<decltype(valor)>;
        if constexpr (std::is_same_v<T, int>) {
            std::cout << "Código numérico: " << valor << '\n';
        } else {
            std::cout << "Mensaje textual: " << valor << '\n';
        }
    }, r);
}

int main() {
    Respuesta r1 = 200;
    Respuesta r2 = std::string{"Todo en orden"};
    imprimirRespuesta(r1);
    imprimirRespuesta(r2);
    return 0;
}
```
- `expectedOutput`:
```text
Código numérico: 200
Mensaje textual: Todo en orden
```

**Ejercicios prácticos**:

1. **`cpp-u7-l2-ex1` — Búsqueda segura con `std::optional` y `.value_or()`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Retornar `std::optional<int>` (`std::nullopt` si falta) y consumirlo con `.value_or()`.
   - **Enunciado**: Implementa `std::optional<int> primeroPar(const std::vector<int>& v)` que devuelva el primer número par del vector o `std::nullopt` si no hay ninguno. Pruébala con `{3, 5, 8, 11}` y con `{1, 7}` usando `.value_or(0)` para imprimir `Caso 1: 8 | Caso 2: 0`.
   - **initialCode**:
```cpp
#include <iostream>
#include <optional>
#include <vector>

// Implementa std::optional<int> primeroPar(const std::vector<int>& v)

int main() {
    auto r1 = primeroPar({3, 5, 8, 11});
    auto r2 = primeroPar({1, 7});
    std::cout << "Caso 1: " << r1.value_or(0) << " | Caso 2: " << r2.value_or(0) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Caso 1: 8 | Caso 2: 0
```
   - **Validación**: `mustContain: ["std::optional<int>", "std::nullopt", ".value_or("]`.
   - **hint**: Recorre con `for (const auto& x : v) { if (x % 2 == 0) return x; } return std::nullopt;`.

2. **`cpp-u7-l2-ex2` — Desempaquetar mapa y función con Structured Bindings** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `auto [a, b]` sobre `std::pair` retornado y sobre `std::map`.
   - **Enunciado**: Escribe `std::pair<int, int> minMax(int a, int b)` que devuelva `{menor, mayor}`. En `main`, desempaqueta `auto [lo, hi] = minMax(19, 7);` e imprime `Rango: 7..19`. Luego recorre `std::map<std::string, int> notas{{"Ana", 9}, {"Leo", 10}};` con `for (const auto& [nombre, nota] : notas)` imprimiendo `<nombre>:<nota>`.
   - **initialCode**:
```cpp
#include <iostream>
#include <map>
#include <string>
#include <utility>

// Define minMax devolviendo std::pair<int, int>

int main() {
    // Desempaqueta minMax(19, 7) con auto [lo, hi] e itera notas con const auto& [nombre, nota]
    return 0;
}
```
   - **expectedOutput**:
```text
Rango: 7..19
Ana:9
Leo:10
```
   - **Validación**: `mustContain: ["auto [lo, hi]", "const auto& [", "std::pair<int, int>"]`.
   - **hint**: En `minMax`, retorna `(a < b) ? std::pair<int, int>{a, b} : std::pair<int, int>{b, a};`.

3. **`cpp-u7-l2-ex3` — Proteger lectura insegura de `std::variant` y `std::optional`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reemplazar lecturas directas sin validación (`*opt`, `std::get<int>`) por comprobaciones seguras (`has_value()` y `std::get_if`).
   - **Enunciado**: El código siguiente falla en ejecución porque desreferencia un `std::optional` vacío y llama a `std::get<int>` sobre un `std::variant` que contiene un `std::string`. Corrígelo usando `.value_or(100)` en `opt` y `std::get_if<int>(&dato)` para imprimir:
     `Opt: 100`
     `No es entero`
   - **initialCode**:
```cpp
#include <iostream>
#include <optional>
#include <string>
#include <variant>

int main() {
    std::optional<int> opt = std::nullopt;
    std::cout << "Opt: " << *opt << '\n';

    std::variant<int, std::string> dato = std::string{"texto"};
    std::cout << std::get<int>(dato) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Opt: 100
No es entero
```
   - **Validación**: `mustContain: [".value_or(100)", "std::get_if<int>"]`.
   - **hint**: Haz `if (auto* p = std::get_if<int>(&dato)) { std::cout << *p << '\n'; } else { std::cout << "No es entero\n"; }`.

4. **`cpp-u7-l2-ex4` — Despacho tipado con `std::variant` y `std::visit`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `std::vector<std::variant<...>>`, `std::visit`, `std::decay_t` e `if constexpr`.
   - **Enunciado**: Define `using Evento = std::variant<int, double, std::string>;` y crea un `std::vector<Evento> eventos{404, 1.5, std::string{"Reinicio"}};`. Recorre `eventos` y usa `std::visit` con `if constexpr` para imprimir:
     - si es `int`: `INT: <val>`
     - si es `double`: `DBL: <val>`
     - si es `std::string`: `STR: <val>`
   - **initialCode**:
```cpp
#include <iostream>
#include <string>
#include <type_traits>
#include <variant>
#include <vector>

using Evento = std::variant<int, double, std::string>;

int main() {
    std::vector<Evento> eventos{404, 1.5, std::string{"Reinicio"}};
    // Recorre eventos y usa std::visit con if constexpr
    return 0;
}
```
   - **expectedOutput**:
```text
INT: 404
DBL: 1.5
STR: Reinicio
```
   - **Validación**: `mustContain: ["std::visit(", "if constexpr", "std::is_same_v"]`.
   - **hint**: Dentro de la lambda de `std::visit`, obtén `using T = std::decay_t<decltype(v)>;` y ramifica con `if constexpr (std::is_same_v<T, int>) ... else if constexpr (std::is_same_v<T, double>) ... else ...`.

---

#### Lección U7-L03: Manejo de excepciones, `std::runtime_error` y seguridad básica con RAII

- **Código**: `U7-L03`
- **Título**: Manejo de excepciones, `std::runtime_error` y seguridad básica con RAII
- **previousTitles**: `[]` *(lección integradora de robustez y cierre)*
- **Duración estimada**: 50 min
- **xpReward**: 50
- **Prerequisito**: `U7-L02`

**Objetivo pedagógico y Contexto práctico**:
Lanzar y capturar errores excepcionales usando la jerarquía estándar `<stdexcept>` (`std::runtime_error`, `std::invalid_argument`, `std::out_of_range`), capturar siempre por **referencia constante (`const std::exception&`)** y comprobar en acción cómo el desenrollado de pila (*stack unwinding*) invoca automáticamente los destructores RAII garantizando cero fugas de recursos ante fallos.

**Teoría detallada**:
Cuando una función detecta una condición excepcional que no puede resolver localmente (por ejemplo una división por cero, un argumento inválido o un formato corrupto), puede lanzar una excepción con `throw std::runtime_error("mensaje");` o `throw std::invalid_argument("mensaje");` (`<stdexcept>`).

Al lanzarse una excepción, C++ detiene la ejecución secuencial y comienza el **desenrollado de la pila** (*stack unwinding*): va saliendo de los bloques y funciones hasta encontrar un `catch` compatible. **Garantía clave de C++**: durante ese desenrollado, se ejecutan automáticamente los destructores de todos los objetos locales ya construidos (incluidos `std::vector`, `std::string`, `std::unique_ptr` y cualquier clase RAII). Si usas RAII, tu programa es inmune a fugas ante excepciones.

Las reglas de oro para capturar excepciones son:
1. Lanza por valor (`throw std::runtime_error("...");`).
2. Captura siempre por **referencia constante** (`catch (const std::runtime_error& e)` o `catch (const std::exception& e)`), evitando copias y *object slicing*.
3. Si pones múltiples `catch`, ordena del tipo **más específico al más general** (por ejemplo `std::out_of_range` antes que `std::exception`).
4. Para funciones que garantizan no lanzar jamás (como destructores y constructores de movimiento), márcalas `noexcept`.

**Comparación / Errores comunes**:
- **`catch (const std::exception& e)` vs `catch (std::exception e)`**: capturar por valor recorta (*slices*) el tipo derivado `std::runtime_error` y pierde información polimórfica de `e.what()`.
- **Error común de orden en `catch`**: colocar `catch (const std::exception&)` *antes* de `catch (const std::invalid_argument&)` hace que el primero capture todo y el específico nunca se alcance.
- **Error común con punteros crudos**: reservar memoria con `new` sin envolver en `std::unique_ptr` antes de una operación que lanza excepción provoca fugas al desenrollar la pila.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Construcción RAII dentro de `try`**: Se crea un recurso `Guardia` y se llama a `dividirSegura(10, 0)`.
2. **Paso 2 — `throw std::invalid_argument`**: La función aborta y comienza el desenrollado de la pila.
3. **Paso 3 — Desenrollado RAII**: Antes de entrar al `catch`, se ejecuta automáticamente `~Guardia()` liberando el recurso.
4. **Paso 4 — Captura por `const&`**: `catch (const std::exception& e)` lee `e.what()` sin cortes ni fugas.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Lanzar `std::invalid_argument`, capturar por `const&` y observar desenrollado RAII*
```cpp
#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>

class Bloque {
    std::string nombre_;
public:
    explicit Bloque(std::string nombre) : nombre_(std::move(nombre)) {
        std::cout << "+ Creado: " << nombre_ << '\n';
    }
    ~Bloque() {
        std::cout << "- Destruido por RAII: " << nombre_ << '\n';
    }
};

int dividir(int a, int b) {
    if (b == 0) {
        throw std::invalid_argument("División entre cero");
    }
    return a / b;
}

int main() {
    try {
        Bloque b("Operación");
        std::cout << dividir(10, 0) << '\n';
    } catch (const std::exception& e) {
        std::cout << "Error capturado: " << e.what() << '\n';
    }
    return 0;
}
```
- `expectedOutput`:
```text
+ Creado: Operación
- Destruido por RAII: Operación
Error capturado: División entre cero
```

2. *Jerarquía de `catch` del específico al general con `std::out_of_range` y `std::runtime_error`*
```cpp
#include <iostream>
#include <stdexcept>
#include <vector>

void procesarIndice(const std::vector<int>& v, std::size_t idx, int divisor) {
    if (divisor == 0) {
        throw std::runtime_error("Divisor nulo");
    }
    int resultado = v.at(idx) / divisor;
    std::cout << "Resultado: " << resultado << '\n';
}

int main() {
    std::vector<int> datos{20, 40};
    for (std::size_t idx : {std::size_t{5}, std::size_t{1}}) {
        try {
            procesarIndice(datos, idx, idx == 1 ? 0 : 2);
        } catch (const std::out_of_range& e) {
            std::cout << "Fuera de rango\n";
        } catch (const std::runtime_error& e) {
            std::cout << "Error ejecución: " << e.what() << '\n';
        }
    }
    return 0;
}
```
- `expectedOutput`:
```text
Fuera de rango
Error ejecución: Divisor nulo
```

**Ejercicios prácticos**:

1. **`cpp-u7-l3-ex1` — Lanzar y capturar `std::runtime_error`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Validar una precondición con `throw std::runtime_error` y capturar por `const&`.
   - **Enunciado**: Implementa `int raizEnteraPositiva(int n)` que lance `std::runtime_error("Número negativo")` si `n < 0`, y devuelva `n` si es `>= 0` (para simplificar la validación de entrada). En `main`, llama dentro de `try` a `raizEnteraPositiva(-4)` y captura `const std::runtime_error& e` imprimiendo `Capturado: Número negativo`.
   - **initialCode**:
```cpp
#include <iostream>
#include <stdexcept>

// Implementa validarPositivo(int n) que lance std::runtime_error("Número negativo")

int main() {
    try {
        std::cout << validarPositivo(-4) << '\n';
    } catch (const std::runtime_error& e) {
        std::cout << "Capturado: " << e.what() << '\n';
    }
    return 0;
}
```
   - **expectedOutput**:
```text
Capturado: Número negativo
```
   - **Validación**: `mustContain: ["throw std::runtime_error(", "catch (const std::runtime_error&"]`.
   - **hint**: Si `n < 0`, ejecuta `throw std::runtime_error("Número negativo");`; si no, `return n;`.

2. **`cpp-u7-l3-ex2` — Captura múltiple ordenada con `.at()`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar `std::out_of_range` y `std::invalid_argument` ordenando bloques `catch` del específico al general.
   - **Enunciado**: Escribe `int leerConFactor(const std::vector<int>& v, std::size_t idx, int factor)` que lance `std::invalid_argument("Factor inválido")` si `factor <= 0` y retorne `v.at(idx) * factor` (que lanzará `std::out_of_range` si `idx` excede). En `main`, invócala primero con `idx = 9, factor = 2` y luego con `idx = 0, factor = 0`, capturando primero `std::out_of_range` (`Índice inválido`), luego `std::invalid_argument` (`e.what()`) y finalmente `std::exception`.
   - **initialCode**:
```cpp
#include <iostream>
#include <stdexcept>
#include <vector>

// Define leerConFactor

int main() {
    std::vector<int> valores{10, 20};
    try {
        std::cout << leerConFactor(valores, 9, 2) << '\n';
    } catch (const std::out_of_range&) {
        std::cout << "Índice inválido\n";
    } catch (const std::invalid_argument& e) {
        std::cout << e.what() << '\n';
    }

    try {
        std::cout << leerConFactor(valores, 0, 0) << '\n';
    } catch (const std::out_of_range&) {
        std::cout << "Índice inválido\n";
    } catch (const std::invalid_argument& e) {
        std::cout << e.what() << '\n';
    }
    return 0;
}
```
   - **expectedOutput**:
```text
Índice inválido
Factor inválido
```
   - **Validación**: `mustContain: ["std::invalid_argument(", "v.at(idx)"]`.
   - **hint**: Comprueba `if (factor <= 0) throw std::invalid_argument("Factor inválido");` antes de llamar a `v.at(idx)`.

3. **`cpp-u7-l3-ex3` — Reparar orden de `catch`, copia por valor y fuga ante excepción** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un `catch` genérico mal ubicado antes del específico, cambiar `catch` por valor a `const&` y sustituir `new`/`delete` por `std::unique_ptr` para seguridad ante excepciones.
   - **Enunciado**: El siguiente código tiene dos fallos: reserva `int* p = new int(5);` antes de lanzar (fugando memoria en el `throw`) y captura `std::exception` por valor antes de `std::runtime_error`. Reemplaza `p` por `std::make_unique<int>(5)`, ordena el `catch` específico `const std::runtime_error&` primero y captura por `const&` para imprimir `Runtime: Fallo controlado`.
   - **initialCode**:
```cpp
#include <iostream>
#include <memory>
#include <stdexcept>

void ejecutar() {
    int* p = new int(5);
    throw std::runtime_error("Fallo controlado");
    delete p;
}

int main() {
    try {
        ejecutar();
    } catch (std::exception e) {
        std::cout << "Base: " << e.what() << '\n';
    } catch (std::runtime_error e) {
        std::cout << "Runtime: " << e.what() << '\n';
    }
    return 0;
}
```
   - **expectedOutput**:
```text
Runtime: Fallo controlado
```
   - **Validación**: `mustContain: ["std::make_unique<int>", "catch (const std::runtime_error&", "catch (const std::exception&"]`, `mustNotContain: ["new int", "delete p"]`.
   - **hint**: Coloca `catch (const std::runtime_error& e)` antes que `catch (const std::exception& e)`.

4. **`cpp-u7-l3-ex4` — Transacción segura con RAII, `std::optional` y excepciones** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar RAII determinista, `std::runtime_error` y `std::optional` en un flujo robusto completo.
   - **Enunciado**: Dada la clase RAII `Candado` cuyo constructor imprime `Lock adquirido` y destructor `Lock liberado`, implementa `std::optional<int> procesarSeguro(int valor)` que dentro de un `try` cree un `Candado lk;` y llame a una función auxiliar que lance `std::runtime_error` si `valor < 0` (en caso válido devuelve `valor * 2`). Si captura `const std::exception&`, retorna `std::nullopt`. En `main`, prueba con `-3` y `12` imprimiendo el resultado con `.value_or(-1)`:
     `Lock adquirido`
     `Lock liberado`
     `Res 1: -1`
     `Lock adquirido`
     `Lock liberado`
     `Res 2: 24`
   - **initialCode**:
```cpp
#include <iostream>
#include <optional>
#include <stdexcept>

class Candado {
public:
    Candado() { std::cout << "Lock adquirido\n"; }
    ~Candado() { std::cout << "Lock liberado\n"; }
};

// Implementa validar(int v) y procesarSeguro(int valor)

int main() {
    std::cout << "Res 1: " << procesarSeguro(-3).value_or(-1) << '\n';
    std::cout << "Res 2: " << procesarSeguro(12).value_or(-1) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Lock adquirido
Lock liberado
Res 1: -1
Lock adquirido
Lock liberado
Res 2: 24
```
   - **Validación**: `mustContain: ["Candado lk", "throw std::runtime_error(", "catch (const std::exception&", "std::nullopt"]`.
   - **hint**: Dentro de `try { Candado lk; return validar(valor); } catch (const std::exception&) { return std::nullopt; }`.

---

#### Lección U7-L04: Lectura y escritura de archivos con `<fstream>` y parseo con `<sstream>`

- **Código**: `U7-L04`
- **Título**: Lectura y escritura de archivos con `<fstream>` y parseo con `<sstream>`
- **previousTitles**: `[]` *(lección nueva sobre persistencia RAII con `<fstream>` y parseo con `<sstream>`)*
- **Duración estimada**: 50 min
- **xpReward**: 50
- **Prerequisito**: `U7-L03`

**Objetivo pedagógico y Contexto práctico**:
Leer y escribir archivos de texto en disco mediante `<fstream>` (`std::ofstream`, `std::ifstream` y `std::fstream`) aprovechando RAII determinista para cerrar descriptores automáticamente al salir de ámbito, y descomponer registros estructurados con `std::istringstream` (`<sstream>`). En herramientas CLI, registro de bitácoras (*logs*), carga de configuraciones o exportación CSV, persistir información de forma segura y sin fugas de descriptores es indispensable.

**Teoría detallada**:
La cabecera estándar `<fstream>` traslada el modelo de flujos de E/S que ya conoces en `std::cout` hacia archivos en disco, aplicando directamente el principio **RAII** (*Resource Acquisition Is Initialization*):

1. **`std::ofstream`** (*output file stream*): abre un archivo para escritura. Por defecto crea el archivo si no existe y trunca su contenido previo si ya existía (`std::ios::out | std::ios::trunc`). Para **añadir al final** sin borrar lo anterior, pasa la bandera `std::ios::app`: `std::ofstream log("app.log", std::ios::app);`.
2. **`std::ifstream`** (*input file stream*): abre un archivo existente para lectura (`std::ios::in`). Si el archivo no existe o no tiene permisos, el flujo queda en estado de fallo.
3. **`std::fstream`**: combina lectura y escritura sobre el mismo archivo especificando explícitamente los modos con el operador OR binario `|`, por ejemplo `std::ios::out | std::ios::in` (o `std::ios::in | std::ios::out | std::ios::app`).

Antes de leer o escribir, **siempre** comprueba que el flujo se abrió correctamente evaluando `if (!archivo.is_open())` o `if (!archivo)`. Cuando un archivo falta en producción, puedes modelar la ausencia devolviendo `std::nullopt` (`<optional>`) o lanzando `std::runtime_error` (`<stdexcept>`).

Para leer un archivo de texto línea por línea, utiliza la condición idiomática **`while (std::getline(archivo, linea))`**, que intenta extraer la siguiente línea y solo entra al cuerpo del bucle si la lectura tuvo éxito. Gracias a RAII, cuando el objeto `std::ofstream` o `std::ifstream` sale de su ámbito `{ ... }`, su destructor vacía el búfer (*flush*) y cierra automáticamente el descriptor del sistema operativo —incluso si ocurre una excepción—. Si necesitas escribir un archivo y leerlo inmediatamente dentro de la misma función, encierra la escritura en un bloque `{ std::ofstream out(...); ... }` para garantizar que se vacíe y cierre antes de abrirlo con `std::ifstream` (o llama explícitamente a `.close()`).

Una vez leída cada línea en un `std::string`, la cabecera `<sstream>` ofrece **`std::istringstream`**, un flujo en memoria que te permite extraer campos separados por espacios (`iss >> palabra >> numero`) o por un delimitador personalizado como comas (`std::getline(iss, campo, ',')`).

**Comparación / Errores comunes**:
- **`archivo >> var` vs `std::getline(archivo, linea)`**: el operador `>>` se detiene en el primer espacio en blanco y deja el salto de línea `'\n'` en el búfer; `std::getline` lee líneas completas (o hasta un delimitador explícito) y evita desincronizaciones al parsear registros.
- **No verificar apertura antes de leer**: abrir un `std::ifstream` sobre una ruta inexistente no lanza excepción por defecto; si omites `if (!archivo.is_open())` o `if (!archivo)`, el código ignora el fallo silenciosamente.
- **Trampa clásica `while (!archivo.eof())`**: el indicador `eof()` solo se activa *después* de intentar leer más allá del final del archivo, lo que provoca procesar o imprimir la última línea dos veces. Usa siempre `while (std::getline(archivo, linea))`.
- **Rutas relativas en el sandbox temporal**: en CodeNexus, cada ejecución corre dentro de un `TemporaryDirectory` aislado en `worker.py`; usa rutas relativas limpias en el `workspace` actual (como `"config.txt"` o `"ventas.csv"`), sin rutas absolutas ni `std::cin`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Apertura y comprobación**: `std::ofstream out("datos.txt");` solicita el recurso al sistema operativo y `if (!out.is_open())` valida que el flujo esté listo antes de escribir.
2. **Paso 2 — Escritura segura y cierre por ámbito**: Al terminar el bloque `{ ... }`, el destructor de `out` hace *flush* al disco y cierra el descriptor antes de abrir el lector.
3. **Paso 3 — Lectura con `std::getline` + `std::istringstream`**: `while (std::getline(in, linea))` lee cada línea sin duplicar el final y `std::istringstream iss(linea)` separa los campos.
4. **Paso 4 — Destrucción RAII determinista**: Al finalizar `main()` o desenrollarse la pila por una excepción, `~ifstream()` cierra automáticamente el archivo sin riesgo de fuga.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Escritura, modo `std::ios::app` y lectura segura con RAII en `"config.txt"`*
```cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    {
        std::ofstream out("config.txt");
        if (!out.is_open()) {
            std::cout << "Error al crear archivo\n";
            return 1;
        }
        out << "tema=oscuro\n";
        out << "idioma=es\n";
    } // RAII cierra out automaticamente al salir del bloque

    {
        std::ofstream app("config.txt", std::ios::app);
        if (app) {
            app << "puerto=8080\n";
        }
    }

    std::ifstream in("config.txt");
    if (!in.is_open()) {
        std::cout << "No se pudo abrir config.txt\n";
        return 1;
    }

    std::string linea;
    while (std::getline(in, linea)) {
        std::cout << "Linea: " << linea << '\n';
    }
    return 0;
}
```
- `expectedOutput`:
```text
Linea: tema=oscuro
Linea: idioma=es
Linea: puerto=8080
```

2. *Parseo CSV con `std::istringstream` y manejo de archivo ausente mediante `std::optional`*
```cpp
#include <fstream>
#include <iostream>
#include <optional>
#include <sstream>
#include <string>

std::optional<int> sumarVentas(const std::string& ruta) {
    std::ifstream in(ruta);
    if (!in.is_open()) {
        return std::nullopt;
    }

    int total = 0;
    std::string linea;
    while (std::getline(in, linea)) {
        std::istringstream iss(linea);
        std::string producto;
        std::string montoTxt;
        if (std::getline(iss, producto, ',') && std::getline(iss, montoTxt)) {
            int monto = std::stoi(montoTxt);
            std::cout << producto << " -> " << monto << '\n';
            total += monto;
        }
    }
    return total;
}

int main() {
    {
        std::ofstream out("ventas.csv");
        out << "curso_cpp,120\n";
        out << "curso_rust,150\n";
    }

    auto ok = sumarVentas("ventas.csv");
    auto falta = sumarVentas("inexistente.csv");

    std::cout << "Total ventas: " << ok.value_or(-1) << '\n';
    std::cout << "Archivo ausente: " << falta.value_or(-1) << '\n';
    return 0;
}
```
- `expectedOutput`:
```text
curso_cpp -> 120
curso_rust -> 150
Total ventas: 270
Archivo ausente: -1
```

**Ejercicios prácticos**:

1. **`cpp-u7-l4-ex1` — Escribir y leer un archivo de configuración con RAII** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Crear un archivo relativo con `std::ofstream` dentro de un ámbito propio y leerlo línea por línea con `std::ifstream` y `std::getline`.
   - **Enunciado**: Dentro de un bloque `{ ... }`, abre `"ajustes.txt"` con `std::ofstream` y escribe dos líneas: `"modo=produccion"` y `"puerto=8080"`. Luego abre `"ajustes.txt"` con `std::ifstream`, verifica `if (!in.is_open()) return 1;` y muestra cada línea leída con `while (std::getline(in, linea))`.
   - **initialCode**:
```cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    {
        // Abre "ajustes.txt" con std::ofstream y escribe las dos líneas
    }

    // Abre "ajustes.txt" con std::ifstream, valida is_open() e imprime cada línea con std::getline
    return 0;
}
```
   - **expectedOutput**:
```text
modo=produccion
puerto=8080
```
   - **Validación**: `mustContain: ["std::ofstream", "std::ifstream", "is_open()", "std::getline("]`.
   - **hint**: Usa `out << "modo=produccion\n"; out << "puerto=8080\n";` y luego `while (std::getline(in, linea)) { std::cout << linea << '\n'; }`.

2. **`cpp-u7-l4-ex2` — Añadir entradas con `std::ios::app` y contar líneas y caracteres** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar apertura normal y modo append (`std::ios::app`), y acumular métricas durante la lectura con `std::getline`.
   - **Enunciado**: Escribe `"Inicio\n"` en `"registro.log"`. Luego reabre `"registro.log"` en modo `std::ios::app` para añadir `"Evento OK\n"` y `"Fin\n"`. Finalmente lee el archivo completo contando el total de líneas y la suma de caracteres (`linea.size()`) e imprime `Lineas: 3 | Caracteres: 18`.
   - **initialCode**:
```cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    {
        std::ofstream out("registro.log");
        out << "Inicio\n";
    }
    // Reabre "registro.log" con std::ios::app para agregar "Evento OK" y "Fin"

    // Lee con std::ifstream, cuenta lineas y suma linea.size()
    return 0;
}
```
   - **expectedOutput**:
```text
Lineas: 3 | Caracteres: 18
```
   - **Validación**: `mustContain: ["std::ios::app", "std::ifstream", "std::getline(", "linea.size()"]`.
   - **hint**: `std::ofstream app("registro.log", std::ios::app); app << "Evento OK\n" << "Fin\n";` y luego suma `++lineas; caracteres += linea.size();`.

3. **`cpp-u7-l4-ex3` — Corregir bucle `eof()` y proteger lectura de archivo inexistente** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Eliminar el antipatrón `while (!in.eof())` y devolver `std::optional<std::string>` cuando un archivo no puede abrirse.
   - **Enunciado**: El código siguiente tiene dos defectos: `leerPrimeraLinea` no comprueba si el archivo existe antes de leer y el bucle de `main` usa `while (!in.eof())`, lo que imprime la última línea dos veces o falla al final. Implementa la comprobación `if (!in.is_open()) return std::nullopt;` en `leerPrimeraLinea` y cambia el bucle a `while (std::getline(in, linea))` para imprimir exactamente:
     `Nota: C++17`
     `Nota: RAII`
     `Faltante: no_encontrado`
   - **initialCode**:
```cpp
#include <fstream>
#include <iostream>
#include <optional>
#include <string>

std::optional<std::string> leerPrimeraLinea(const std::string& ruta) {
    std::ifstream in(ruta);
    std::string linea;
    std::getline(in, linea);
    return linea;
}

int main() {
    {
        std::ofstream out("notas.txt");
        out << "C++17\n";
        out << "RAII\n";
    }

    std::ifstream in("notas.txt");
    std::string linea;
    while (!in.eof()) {
        std::getline(in, linea);
        std::cout << "Nota: " << linea << '\n';
    }

    auto ausente = leerPrimeraLinea("faltante.txt");
    std::cout << "Faltante: " << ausente.value_or("no_encontrado") << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Nota: C++17
Nota: RAII
Faltante: no_encontrado
```
   - **Validación**: `mustContain: ["if (!in.is_open())", "std::nullopt", "while (std::getline(in, linea))"]`, `mustNotContain: [".eof()"]`.
   - **hint**: En `leerPrimeraLinea`, retorna `std::nullopt` si `!in.is_open()` o si `!std::getline(in, linea)`.

4. **`cpp-u7-l4-ex4` — Parseo CSV de inventario con `<fstream>`, `<sstream>` y `std::runtime_error`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar lectura de archivo CSV, parseo por delimitador `,` con `std::istringstream`, filtrado condicional y validación con `std::runtime_error`.
   - **Enunciado**: Implementa `int procesarInventario(const std::string& ruta)` que abra `ruta` con `std::ifstream` (lanzando `std::runtime_error("No se pudo abrir el inventario")` si falla). Lee cada línea `"nombre,cantidad,precio"`, extrae los tres campos con `std::istringstream` y `std::getline(iss, ..., ',')`, calcula `subtotal = cantidad * precio`, acumúlalo en `total` e imprime `<nombre>:<subtotal>` únicamente cuando `subtotal >= 60`. En `main`, escribe `"inventario.csv"` con los 4 productos indicados, llama a `procesarInventario` dentro de `try/catch` e imprime `Total: 320`.
   - **initialCode**:
```cpp
#include <fstream>
#include <iostream>
#include <sstream>
#include <stdexcept>
#include <string>

// Implementa int procesarInventario(const std::string& ruta)

int main() {
    {
        std::ofstream out("inventario.csv");
        out << "teclado,2,45\n";
        out << "raton,3,20\n";
        out << "cable,2,10\n";
        out << "monitor,1,150\n";
    }

    try {
        int total = procesarInventario("inventario.csv");
        std::cout << "Total: " << total << '\n';
    } catch (const std::runtime_error& e) {
        std::cout << "Error: " << e.what() << '\n';
    }
    return 0;
}
```
   - **expectedOutput**:
```text
teclado:90
raton:60
monitor:150
Total: 320
```
   - **Validación**: `mustContain: ["std::istringstream", "std::getline(iss,", "std::stoi(", "throw std::runtime_error("]`.
   - **hint**: Usa `std::getline(iss, nombre, ',')`, `std::getline(iss, cantTxt, ',')` y `std::getline(iss, precioTxt)`, convirtiendo con `std::stoi`.

---

#### Examen de la Unidad 7: C++17 avanzado y código robusto

- **ID del examen**: `cpp-u7-exam`
- **Título**: Examen de la Unidad 7: C++17 avanzado y código robusto (`cpp17-avanzado`)
- **Prerequisito**: `U7-L04`
- **Recompensa**: `60 XP` y consolidación integral del curso de C++17

##### Parte 1 — Teoría

1. **`cpp-u7-q1`** *(Tema: Semántica de movimiento y RVO)*
   - **Enunciado**: ¿Por qué **no** debes escribir `return std::move(local);` al devolver una variable local por valor desde una función?
   - **Opciones**:
     - `A`: Porque `std::move` no funciona con tipos de la biblioteca estándar.
     - `B`: Porque en C++17 impide la elisión obligatoria/optimizada de retorno (NRVO/RVO), mientras `return local;` la aprovecha o mueve automáticamente.
     - `C`: Porque genera un error de sintaxis al compilar con `-std=c++17`.
     - `D`: Porque convierte el retorno en `std::optional`.
   - **Respuesta correcta**: `B`
   - **Explicación**: El compilador aplica NRVO o movimiento implícito sobre `return local;`; forzar `std::move` desactiva la elisión directa.

2. **`cpp-u7-q2`** *(Tema: `std::move` con objetos `const`)*
   - **Enunciado**: ¿Qué ocurre cuando pasas `std::move(cad)` a `push_back` si `cad` fue declarada como `const std::string cad = "hola";`?
   - **Opciones**:
     - `A`: El compilador lanza una excepción en ejecución.
     - `B`: `cad` queda vacía tras la llamada.
     - `C`: Se ejecuta silenciosamente una **copia**, porque un objeto `const` no puede ser modificado para robar sus recursos.
     - `D`: `std::vector` cambia el tipo de sus elementos a `const std::string`.
   - **Respuesta correcta**: `C`
   - **Explicación**: `std::move` sobre `const T` produce `const T&&`, que enlaza al constructor de copia `const T&` en vez de al constructor de movimiento mutable `T&&`.

3. **`cpp-u7-q3`** *(Tema: `std::optional` y `std::variant`)*
   - **Enunciado**: ¿Qué diferencia conceptual distingue a `std::optional<T>` de `std::variant<A, B>` en C++17?
   - **Opciones**:
     - `A`: `std::optional<T>` modela un valor de tipo `T` que puede estar presente o ausente (`std::nullopt`); `std::variant<A, B>` almacena siempre un valor de uno de los tipos alternativos indicados.
     - `B`: `std::optional<T>` solo acepta enteros; `std::variant` solo acepta cadenas.
     - `C`: `std::variant` reserva siempre en el heap y `std::optional` en la pila.
     - `D`: Ambos son sinónimos exactos en `<utility>`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `optional` representa "0 o 1 valor de tipo T"; `variant` es una unión discriminada tipada entre múltiples tipos posibles.

4. **`cpp-u7-q4`** *(Tema: Structured Bindings)*
   - **Enunciado**: ¿Qué hace la sentencia `for (const auto& [k, v] : mi_mapa)` en C++17?
   - **Opciones**:
     - `A`: Ordena las claves del mapa antes de imprimirlas.
     - `B`: Copia cada entrada del mapa en dos variables mutables globales.
     - `C`: Elimina automáticamente las entradas cuyo valor sea nulo.
     - `D`: Desempaqueta por referencia constante la clave y el valor de cada par del mapa sin copias innecesarias.
   - **Respuesta correcta**: `D`
   - **Explicación**: Los *Structured Bindings* con `const auto&` vinculan nombres legibles directamente a los campos `.first` y `.second` de cada entrada del mapa.

5. **`cpp-u7-q5`** *(Tema: Excepciones y RAII)*
   - **Enunciado**: ¿Por qué se recomienda capturar excepciones como `catch (const std::exception& e)` y mantener los recursos en objetos RAII?
   - **Opciones**:
     - `A`: Porque capturar por `const&` evita el *object slicing* de subclases como `std::runtime_error`, y el desenrollado de pila ejecuta todos los destructores RAII evitando fugas.
     - `B`: Porque `catch` por valor no compila en C++17.
     - `C`: Porque RAII desactiva todas las excepciones de `<stdexcept>`.
     - `D`: Porque `std::exception` hereda de `std::unique_ptr`.
   - **Respuesta correcta**: `A`
   - **Explicación**: La referencia constante preserva el comportamiento polimórfico de `e.what()` y el desenrollado determinista de C++ garantiza la limpieza de todo objeto local RAII.

6. **`cpp-u7-q6`** *(Tema: Lectura con `<fstream>` y trampa de `eof()`)*
   - **Enunciado**: ¿Por qué `while (std::getline(in, linea))` es preferible a `while (!in.eof())` al leer un archivo de texto con `std::ifstream`?
   - **Opciones**:
     - `A`: Porque `eof()` solo existe en `std::ofstream` y no en `std::ifstream`.
     - `B`: Porque `std::getline` elimina automáticamente las comas de un archivo CSV.
     - `C`: Porque `eof()` solo se activa después de intentar leer más allá del final, causando que la última línea se procese o imprima dos veces; `while (std::getline(in, linea))` evalúa si la lectura realmente tuvo éxito.
     - `D`: Porque `while (!in.eof())` borra el contenido del archivo tras cerrarlo.
   - **Respuesta correcta**: `C`
   - **Explicación**: El bucle `while (std::getline(in, linea))` comprueba el estado del flujo justo después de cada extracción, evitando iteraciones extra sobre el final del archivo.

7. **`cpp-u7-q7`** *(Tema: RAII en `<fstream>`, modos de apertura y `<sstream>`)*
   - **Enunciado**: Al escribir un archivo con `std::ofstream` y luego analizar sus líneas con `std::istringstream`, ¿qué práctica garantiza persistencia limpia sin borrar datos previos ni fugar descriptores?
   - **Opciones**:
     - `A`: Abrir con `std::ios::trunc` cuando se desea conservar las líneas anteriores y omitir la comprobación `is_open()`.
     - `B`: Usar `std::cin` para leer archivos locales en el directorio temporal.
     - `C`: Llamar a `delete` sobre el objeto `std::ofstream` al terminar la función.
     - `D`: Comprobar `if (!archivo.is_open())`, usar `std::ios::app` cuando se desea añadir sin sobrescribir, aprovechar el cierre automático RAII al salir del ámbito y parsear cada línea con `std::istringstream`.
   - **Respuesta correcta**: `D`
   - **Explicación**: `std::ios::app` añade al final sin truncar, `is_open()` valida el descriptor, el destructor RAII cierra el archivo de forma determinista y `std::istringstream` descompone cada línea en memoria.

##### Parte 2 — Práctica

1. **`cpp-u7-p1` — Configurador robusto con `std::map`, Structured Bindings, `std::optional` y `std::move`**
   - **Habilidad evaluada**: Integrar `std::map`, `std::optional`, Structured Bindings (`const auto& [k, v]`), `std::move` y `if` con inicializador C++17.
   - **Enunciado**: Implementa `std::optional<int> obtenerEntero(const std::map<std::string, int>& cfg, const std::string& clave)` que devuelva el valor si existe o `std::nullopt`. En `main`, crea `std::map<std::string, int> cfg{{"hilos", 4}, {"puerto", 8080}};`, muévelo a `auto activo = std::move(cfg);`. Recorre `activo` con `const auto& [clave, val]` imprimiendo `<clave>=<val>`, y luego consulta `"puerto"` y `"timeout"` con `obtenerEntero` y `.value_or(30)` imprimiendo `Puerto: 8080 | Timeout: 30 | Origen vacío: true`.
   - **initialCode**:
```cpp
#include <iostream>
#include <map>
#include <optional>
#include <string>
#include <utility>

// Implementa obtenerEntero

int main() {
    std::map<std::string, int> cfg{{"hilos", 4}, {"puerto", 8080}};
    auto activo = std::move(cfg);
    // Itera activo con const auto& [k, v], consulta puerto y timeout y verifica cfg.empty()
    return 0;
}
```
   - **expectedOutput**:
```text
hilos=4
puerto=8080
Puerto: 8080 | Timeout: 30 | Origen vacío: true
```
   - **Validación**: `mustContain: ["std::move(cfg)", "const auto& [", "std::optional<int>", ".value_or(30)"]`.
   - **hint**: Recuerda usar `std::boolalpha << cfg.empty()` al final de la tercera línea.

2. **`cpp-u7-p2` — Procesador tipado con `std::variant`, `std::visit`, RAII y excepciones**
   - **Habilidad evaluada**: Combinar `std::variant`, `std::visit` con `if constexpr`, una clase RAII trazable y manejo de `std::runtime_error` por `const&`.
   - **Enunciado**: Define `using Dato = std::variant<int, std::string>;` y una clase RAII `Traza` (constructor imprime `Inicio`, destructor `Cierre`). Escribe `void procesarDato(const Dato& d)` que use `std::visit` con `if constexpr`: si es `int`, lanza `std::runtime_error("Negativo")` cuando sea `< 0`, o imprime `OK int: <val>`; si es `std::string`, imprime `OK str: <val>`. En `main`, procesa dentro de un `try` que contenga `Traza t;` primero `Dato{std::string{"listo"}}` y luego `Dato{-5}`, capturando `const std::runtime_error& e` para imprimir `Excepción: <e.what()>`.
   - **initialCode**:
```cpp
#include <iostream>
#include <stdexcept>
#include <string>
#include <type_traits>
#include <variant>

using Dato = std::variant<int, std::string>;

class Traza {
public:
    Traza() { std::cout << "Inicio\n"; }
    ~Traza() { std::cout << "Cierre\n"; }
};

// Implementa procesarDato(const Dato& d) con std::visit e if constexpr

int main() {
    try {
        Traza t;
        procesarDato(Dato{std::string{"listo"}});
        procesarDato(Dato{-5});
    } catch (const std::runtime_error& e) {
        std::cout << "Excepción: " << e.what() << '\n';
    }
    return 0;
}
```
   - **expectedOutput**:
```text
Inicio
OK str: listo
Cierre
Excepción: Negativo
```
   - **Validación**: `mustContain: ["std::visit(", "if constexpr", "throw std::runtime_error(", "catch (const std::runtime_error&"]`.
   - **hint**: Dentro de la rama `int` en `std::visit`: `if (val < 0) throw std::runtime_error("Negativo"); std::cout << "OK int: " << val << '\n';`.

3. **`cpp-u7-p3` — Registro y parseo seguro de actas con `<fstream>`, `<sstream>` y `std::optional`**
   - **Habilidad evaluada**: Combinar escritura RAII con `std::ofstream`, lectura línea por línea con `std::ifstream` + `std::getline`, parseo con `std::istringstream` y manejo seguro de archivo ausente con `std::optional<int>`.
   - **Enunciado**: Implementa `std::optional<int> sumarAprobados(const std::string& ruta)` que abra `ruta` con `std::ifstream` y devuelva `std::nullopt` si `!in.is_open()`. Lee cada línea `"<alumno> <nota>"` con `std::getline` y `std::istringstream`; si `nota >= 70`, imprime `Aprobado: <alumno> (<nota>)` y acumula `nota` en `suma`. En `main`, escribe `"acta.txt"` con `"Ana 85"`, `"Luis 60"` y `"Sofia 95"`, llama a `sumarAprobados("acta.txt")` y `sumarAprobados("sin_acta.txt")`, e imprime `Suma aprobados: 180` y `Sin archivo: -1` usando `.value_or(-1)`.
   - **initialCode**:
```cpp
#include <fstream>
#include <iostream>
#include <optional>
#include <sstream>
#include <string>

// Implementa sumarAprobados(const std::string& ruta)

int main() {
    {
        std::ofstream out("acta.txt");
        out << "Ana 85\n";
        out << "Luis 60\n";
        out << "Sofia 95\n";
    }

    auto ok = sumarAprobados("acta.txt");
    auto err = sumarAprobados("sin_acta.txt");

    std::cout << "Suma aprobados: " << ok.value_or(-1) << '\n';
    std::cout << "Sin archivo: " << err.value_or(-1) << '\n';
    return 0;
}
```
   - **expectedOutput**:
```text
Aprobado: Ana (85)
Aprobado: Sofia (95)
Suma aprobados: 180
Sin archivo: -1
```
   - **Validación**: `mustContain: ["std::ifstream", "is_open()", "std::nullopt", "std::istringstream", "std::getline("]`.
   - **hint**: Dentro de `while (std::getline(in, linea))`, crea `std::istringstream iss(linea);` y extrae `if (iss >> alumno >> nota)`.

---

## 4. Checklist de compatibilidad sandbox y validación

### Verificación técnica frente al sandbox de C++17 en CodeNexus

| Requisito técnico | Estado / Regla aplicada en este currículo |
| --- | --- |
| **Compilación estricta `g++ -std=c++17`** | Las 26 lecciones, 52 `RunnableExample`, 104 ejercicios, 37 preguntas teóricas y 15 retos prácticos de examen compilan en un único archivo `main.cpp` bajo `-std=c++17`, dentro de los límites de 30 s de compilación y 15 s de ejecución. |
| **Exclusivamente biblioteca estándar C++17** | Se utilizan únicamente cabeceras estándar (`<iostream>`, `<fstream>`, `<sstream>`, `<iomanip>`, `<string>`, `<vector>`, `<array>`, `<map>`, `<unordered_map>`, `<set>`, `<algorithm>`, `<numeric>`, `<iterator>`, `<memory>`, `<functional>`, `<utility>`, `<optional>`, `<variant>`, `<type_traits>`, `<stdexcept>`, `<cstddef>`). Cero paquetes externos (sin Boost) y cero características exclusivas de C++20 (`std::format`, `std::span`, `concepts`, `std::ranges`). |
| **Aislamiento de entrada, red y `workspace` temporal** | Ningún ejemplo, ejercicio o examen lee entrada interactiva por `std::cin` ni abre sockets; el `TemporaryDirectory` en `worker.py` permite crear y leer archivos con rutas relativas dentro del `workspace` temporal actual (p. ej. `"config.txt"`, `"ventas.csv"`), limpiados automáticamente al finalizar la ejecución. |
| **Determinismo absoluto de `stdout`** | No se imprimen direcciones de memoria hexadecimales volátiles (`std::cout << ptr`). Al imprimir colecciones asociativas completas, se utiliza `std::map` / `std::set` ordenados o se extraen claves ordenadas cuando se trabaja con `std::unordered_map` (`U3-L02`). |
| **Enfoque idiomático moderno** | Se prioriza inicialización uniforme `{ }`, `std::string`, `static_cast`, paso por `const&`, algoritmos STL, RAII, `std::make_unique` / `std::make_shared`, `override` y captura `const std::exception&` sin `using namespace std;` global ni `new`/`delete` expuestos en código de aplicación. |
| **Cero palabras prohibidas sobre acreditaciones** | Documento 100 % libre de términos de acreditación externa; los 7 exámenes validan dominio, otorgan `60 XP` cada uno y desbloquean secuencialmente la unidad siguiente. |
| **Reconciliación integral de base de datos** | Los 7 slugs heredados (`phase-1-boot-sequence-core-mechanics` a `phase-7-advanced-systems-stl`) y los 40 registros de lecciones (`title` y `previousTitle`) de `backend/prisma/seeds/cpp.ts` están reconciliados en la Sección 2 y en `previousTitles` de las lecciones nuevas. |
