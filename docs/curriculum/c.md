# Curso de C — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Lenguaje** | C (`slug: "c"`) |
| **Estándar y compilador objetivo** | C11 compilado con `gcc -std=c11` |
| **Cabeceras estándar permitidas en sandbox** | `<stdio.h>`, `<stdlib.h>`, `<string.h>`, `<stdint.h>`, `<stdbool.h>`, `<ctype.h>`, `<limits.h>`, `<assert.h>` |
| **Restricción matemática del compilador** | Prohibido usar funciones de `<math.h>` que requieran enlazar `-lm` (`sqrt`, `pow`, `sin`, `cos`, `log`, `floor`, `ceil`), ya que el sandbox compila con `gcc -std=c11` sin `-lm` |
| **Modelo de ejecución en sandbox** | Archivo único `.c` (15 s máx. de compilación, 5 s máx. de ejecución), sin `stdin` interactivo (`scanf`/`fgets(stdin)`), sin red ni rutas externas al directorio de trabajo temporal (`TemporaryDirectory` en `worker.py` admite `fopen` sobre rutas relativas) |
| **Estructura curricular** | 7 unidades progresivas · 28 lecciones · 112 ejercicios prácticos · 7 exámenes de unidad |
| **XP total estimado** | 1 385 XP (lecciones entre 15 y 50 XP + 7 exámenes de unidad de 60 XP c/u; detalle en Sección 2) |
| **Idioma del contenido** | 100 % español (código fuente, palabras clave, identificadores del lenguaje y salidas reales de consola en sintaxis nativa) |
| **Propósito de los exámenes** | Validar dominio conceptual y práctico de cada unidad, otorgar XP y desbloquear la unidad siguiente |

### Visión pedagógica

Este currículo convierte el aprendizaje de C11 en una progresión sólida desde la representación en memoria hasta las estructuras enlazadas en el *heap*, adaptada al entorno interactivo de CodeNexus (`ConceptVisualizer`, `RunnableExample`, `LessonWorkbench` y `UnitExamWorkbench`).

1. **Modelo de memoria desde el primer día**: el estudiante comprende tamaños en bytes (`sizeof`), anchos exactos (`<stdint.h>`), precedencia y aritmética binaria antes de controlar el flujo, y domina funciones y pila de llamadas antes de trabajar con punteros.
2. **Orden natural: funciones antes que punteros**: a diferencia del currículo heredado, las funciones (`U3`) preceden a los punteros (`U4`) para que el paso por valor vs. el paso por dirección se comprenda con claridad y sin saltos conceptuales.
3. **Seguridad y disciplina explícitas**: se enseña C moderno y defensivo desde la base: verificación contra `NULL`, límites explícitos (`size_t n`), terminación garantizada con `'\0'`, `snprintf` en lugar de funciones inseguras, comprobación previa de desbordamientos y liberación limpia con `free`.
4. **Determinismo y cero fugas en sandbox**: cada ejemplo y ejercicio se ejecuta en un archivo único sin entrada interactiva, sin direcciones hexadecimales volátiles (`%p`) y liberando toda la memoria reservada antes de retornar `0`.

---

## 2. Mapa de progresión, desbloqueo y migración

### Reglas de progresión y desbloqueo

- **Inicio abierto**: `U1-L01` (`Anatomía de un programa C11 y printf`) está disponible desde el primer ingreso, incluido el modo invitado sin persistencia de cuenta.
- **Desbloqueo secuencial por lección**: dentro de cada unidad, aprobar los 4 ejercicios prácticos de la lección actual desbloquea inmediatamente la lección siguiente.
- **Examen de unidad**: al completar la última lección de una unidad `N`, se habilita el **Examen de la Unidad `N`** (`/aprender/c/examen/<unitSlug>`). Aprobar tanto las preguntas teóricas como los retos prácticos del examen otorga 60 XP y desbloquea `U<N+1>-L01`.
- **Preservación de progreso histórico**: todo estudiante que haya completado lecciones heredadas conserva su avance mediante `previousSlugs` en los conceptos y `previousTitles` en el seeder de Prisma, evitando rupturas de UUID o pérdida de XP acumulado.

### Tabla A: Reconciliación de unidades / conceptos (`backend/prisma/seeds/c.ts`)

| Orden | Slug nuevo | Título nuevo | Slug heredado en `c.ts` | Título heredado en `c.ts` | Estrategia de migración en Prisma |
| --- | --- | --- | --- | --- | --- |
| 1 | `fundamentos-c` | Fundamentos y representación en C | `c-core-protocol` (`orderIndex: 1`) | Fundamentos de C | Migrar `Concept` por `previousSlugs: ["c-core-protocol"]`; conservar UUID de unidad 1 |
| 2 | `control-de-flujo-c` | Control de flujo estructurado | `c-logic-gates` (`orderIndex: 2`) | Condiciones y bucles | Migrar `Concept` por `previousSlugs: ["c-logic-gates"]`; conservar UUID de unidad 2 |
| 3 | `funciones-y-alcance-c` | Funciones, alcance y preprocesador | `c-modular-functions` (`orderIndex: 5`) | Funciones | Reordenar `Concept` por `previousSlugs: ["c-modular-functions"]` a `orderIndex: 3` |
| 4 | `punteros-en-c` | Punteros y aritmética de direcciones | `c-memory-pointers` (`orderIndex: 3`) | Punteros y direcciones | Reordenar `Concept` por `previousSlugs: ["c-memory-pointers"]` a `orderIndex: 4` |
| 5 | `arreglos-y-cadenas-c` | Arreglos y cadenas terminadas en `\0` | `c-data-blocks` (`orderIndex: 4`) | Arreglos y cadenas | Reordenar `Concept` por `previousSlugs: ["c-data-blocks"]` a `orderIndex: 5` |
| 6 | `estructuras-y-tipos-c` | Estructuras, uniones y enumeraciones | `c-complex-constructs` (`orderIndex: 6`) | Estructuras | Migrar `Concept` por `previousSlugs: ["c-complex-constructs"]`; conservar `orderIndex: 6` |
| 7 | `memoria-dinamica-c` | Memoria dinámica y estructuras enlazadas | `c-dynamic-memory` (`orderIndex: 7`) | Memoria dinámica | Migrar `Concept` por `previousSlugs: ["c-dynamic-memory"]`; conservar `orderIndex: 7` |

### Tabla B: Mapa completo de lecciones (28 lecciones) y reconciliación de `previousTitles` (40 lecciones heredadas)

| Código | Título nuevo | Unidad | XP | Prerequisito | `previousTitles` reconciliados desde `backend/prisma/seeds/c.ts` |
| --- | --- | --- | --- | --- | --- |
| `U1-L01` | Anatomía de un programa C11 y `printf` | 1 | 15 | Ninguno (abierta) | `"Tu primer programa en C"`, `"Secuencia de Arranque: Compilador de C"`, `"Formatear la salida"`, `"Formateo de Flujo"`, `"Mostrar un carácter con printf"`, `"Diagnóstico Central"` |
| `U1-L02` | Tipos enteros exactos (`<stdint.h>`), `sizeof` y límites | 1 | 20 | `U1-L01` | `"Usar tipos de datos básicos"`, `"Primitivas de Datos"`, `"Declarar e inicializar una variable"`, `"Inicialización de Memoria"` |
| `U1-L03` | Operadores aritméticos, conversión de tipos y casting explícito | 1 | 25 | `U1-L02` | `"Calcular con operadores"`, `"ALU Aritmética"` |
| `U1-L04` | Operadores bit a bit y máscaras prácticas | 1 | 25 | `U1-L03` | *Ninguno (lección nueva sobre manipulación bit a bit)* |
| `U2-L01` | Condicionales `if`, `else if`, `else` y expresiones relacionales/lógicas | 2 | 20 | Examen U1 | `"Elegir qué ejecutar con if y else"`, `"Bifurcación Condicional"` |
| `U2-L02` | Selección múltiple `switch`, `case`, `default` y el rol crítico de `break` | 2 | 25 | `U2-L01` | `"Elegir una opción con switch"`, `"Matrices Switch"` |
| `U2-L03` | Bucles `for`, `while`, `do-while`, `break` y `continue` | 2 | 30 | `U2-L02` | `"Repetir mientras se cumpla una condición"`, `"Bucles While"`, `"Recorrer valores con for"`, `"Iteradores For"`, `"Controlar un bucle con break"`, `"Interrupciones de Bucle"`, `"Recorrer múltiplos con un bucle"`, `"Descifra el Código de Acceso"` |
| `U3-L01` | Declaración, prototipos y definición de funciones | 3 | 25 | Examen U2 | `"Definir y llamar una función"`, `"Definiciones de Subrutina"`, `"Devolver un resultado desde una función"`, `"Cargas Útiles de Retorno"`, `"Pasar argumentos por valor"`, `"Paso por Valor"` |
| `U3-L02` | Alcance local, variables `static` persistentes y duración de almacenamiento | 3 | 30 | `U3-L01` | `"Usar datos locales en una función"`, `"Análisis de la Pila de Llamadas"` |
| `U3-L03` | Recursividad en pila de llamadas | 3 | 35 | `U3-L02` | `"Calcular factorial con una función"`, `"Subrutina de Suma de Comprobación"` |
| `U3-L04` | Preprocesador, `#define`, macros seguras y guardas `#ifndef` | 3 | 30 | `U3-L03` | *Ninguno (lección nueva sobre preprocesador C11)* |
| `U4-L01` | Direcciones de memoria (`&`), punteros (`*`) y puntero nulo seguro (`NULL`) | 4 | 30 | Examen U3 | `"Guardar una dirección en un puntero"`, `"La Matriz de Memoria"`, `"Leer el valor apuntado"`, `"Protocolos de Desreferenciación"`, `"Comprobar un puntero nulo"`, `"El Vector Nulo"`, `"Desreferenciar un puntero"`, `"Suma de Comprobación de Memoria"` |
| `U4-L02` | Paso por puntero para modificar valores y devolver múltiples resultados | 4 | 35 | `U4-L01` | `"Modificar una variable a través de un puntero"`, `"Mutación de Puntero"`, `"Intercambiar valores con punteros"`, `"Intercambio de Direcciones"`, `"Modificar un valor mediante un puntero"`, `"Paso por Referencia"` |
| `U4-L03` | Calificador `const` en punteros y aritmética de punteros | 4 | 35 | `U4-L02` | `"Relacionar arreglos y punteros"`, `"Aritmética de Punteros"` |
| `U4-L04` | Punteros a función, *callbacks* y `qsort` básico | 4 | 40 | `U4-L03` | *Ninguno (lección nueva sobre punteros a función)* |
| `U5-L01` | Arreglos contiguos, decaimiento a puntero y paso explícito de longitud (`size_t n`) | 5 | 30 | Examen U4 | `"Declarar y consultar un arreglo"`, `"Memoria Contigua"`, `"Recorrer un arreglo con for"`, `"Recorrido de Array"`, `"Mantener los accesos dentro del arreglo"`, `"Desbordamiento de Búfer"` |
| `U5-L02` | Cadenas estilo C (`char[]`, terminador nulo `'\0'`, `<ctype.h>`) | 5 | 35 | `U5-L01` | `"Representar texto con una cadena de C"`, `"Arrays Terminados en Nulo"`, `"Actualizar un carácter de la cadena"`, `"Descifrado de Código"` |
| `U5-L03` | Manipulación segura con `<string.h>` y `snprintf` | 5 | 40 | `U5-L02` | *Ninguno (lección nueva sobre operaciones seguras con cadenas)* |
| `U5-L04` | Matrices bidimensionales (`int m[FILAS][COLS]`) y recorrido por filas | 5 | 40 | `U5-L03` | *Ninguno (lección nueva sobre arreglos 2D en memoria contigua)* |
| `U5-L05` | Memoria cruda (`memcpy`, `memmove`, `memset`) y punteros genéricos `void*` | 5 | 45 | `U5-L04` | *Ninguno (lección nueva sobre manipulación de memoria cruda)* |
| `U6-L01` | `struct`, `typedef` e inicialización designada | 6 | 35 | Examen U5 | `"Agrupar campos con struct"`, `"Esquemas Personalizados (Structs)"`, `"Crear un alias de tipo con typedef"`, `"Alias de Tipos"`, `"Guardar estructuras en un arreglo"`, `"Array de Esquemas"` |
| `U6-L02` | Punteros a `struct`, operador flecha `->` y paso por `const struct*` | 6 | 40 | `U6-L01` | `"Acceder a campos mediante un puntero"`, `"Punteros a Structs"`, `"Actualizar una estructura desde una función"`, `"Actualización de Base de Datos"` |
| `U6-L03` | `enum` con etiquetas legibles y `union` etiquetada | 6 | 45 | `U6-L02` | *Ninguno (lección nueva sobre enumeraciones y uniones discriminadas)* |
| `U7-L01` | `malloc`, `calloc` y `free` sin fugas ni punteros colgantes | 7 | 40 | Examen U6 | `"Reservar memoria con malloc"`, `"Asignación del Montículo (Heap)"`, `"Inicializar memoria con calloc"`, `"Asignación Puesta a Cero"`, `"Liberar un bloque con free"`, `"Desasignación de Memoria"`, `"Liberar memoria después de usarla"`, `"Fuga de Memoria"` |
| `U7-L02` | Arreglos dinámicos redimensionables con `realloc` seguro | 7 | 45 | `U7-L01` | `"Cambiar el tamaño de un bloque con realloc"`, `"Redimensionamiento Dinámico"` |
| `U7-L03` | Listas enlazadas dinámicas | 7 | 50 | `U7-L02` | *Ninguno (lección integradora de cierre sobre estructuras enlazadas en heap)* |
| `U7-L04` | Pilas (LIFO), colas circulares (FIFO) y búsqueda binaria (`bsearch`) | 7 | 50 | `U7-L03` | *Ninguno (lección nueva sobre estructuras lineales y búsqueda binaria)* |
| `U7-L05` | Manejo de archivos con `FILE*` (`fopen`, `fgets`, `fprintf`, `fclose`) | 7 | 50 | `U7-L04` | *Ninguno (lección nueva sobre flujos de archivo en directorio temporal)* |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Fundamentos y representación en C (`fundamentos-c`)

#### Lección U1-L01: Anatomía de un programa C11 y `printf`

- **Código**: `U1-L01`
- **Título**: Anatomía de un programa C11 y `printf`
- **previousTitles**: `["Tu primer programa en C", "Secuencia de Arranque: Compilador de C", "Formatear la salida", "Formateo de Flujo", "Mostrar un carácter con printf", "Diagnóstico Central"]`
- **Duración estimada**: 15 min
- **xpReward**: 15
- **Prerequisito**: Ninguno (lección inicial abierta)

**Objetivo pedagógico y Contexto práctico**:
Escribir, compilar y ejecutar un programa mínimo válido en C11 usando `#include <stdio.h>`, `int main(void)`, especificadores de formato de `printf` (`%d`, `%.2f`, `%s`, `%c`) y `return 0;`. En herramientas de consola, controladores embebidos o utilidades del sistema, la salida estándar formateada es la vía principal para reportar resultados y diagnósticos precisos.

**Teoría detallada**:
Un archivo fuente en C atraviesa el preprocesador y el compilador (`gcc -std=c11`) antes de convertirse en código máquina ejecutable. Para poder usar la función `printf`, debemos incluir al inicio la cabecera de entrada y salida estándar mediante `#include <stdio.h>`.

Todo programa alojado en C comienza su ejecución en `int main(void)`. La palabra clave `void` dentro de los paréntesis indica explícitamente en C11 que `main` no recibe parámetros en esta forma, a diferencia de `main()` sin parámetros especificados. Al finalizar con éxito, `return 0;` devuelve el código de estado `0` al sistema operativo.

`printf` recibe una cadena de formato entre comillas dobles y cero o más argumentos adicionales. Cada especificador comienza con `%` e indica cómo interpretar los bytes del argumento correspondiente: `%d` imprime un entero con signo (`int`), `%.2f` imprime un decimal (`float` o `double`) redondeado a dos cifras tras el punto, `%s` imprime una cadena terminada en nulo y `%c` imprime un carácter individual. Los saltos de línea se escriben explícitamente con `\n`.

**Comparación / Errores comunes**:
- Usar `%d` para un `double` o `%.2f` para un `int` provoca comportamiento indefinido porque `printf` lee el número de bytes equivocado o interpreta bits de coma flotante como entero.
- Olvidar `#include <stdio.h>` genera advertencias o errores de declaración implícita en C11 al llamar a `printf`.
- Omitir `\n` entre dos `printf` concatena ambas salidas en la misma línea.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Preprocesado**: `#include <stdio.h>` incorpora la declaración de `printf` antes de compilar.
2. **Paso 2 — Arranque en `main`**: El sistema operativo invoca `int main(void)` en su primera sentencia.
3. **Paso 3 — Emparejamiento de especificadores**: `printf("Id=%d Precio=%.2f\n", 4, 12.5)` sustituye `%d` por `4` y `%.2f` por `12.50`.
4. **Paso 4 — Código de salida**: `return 0;` cierra el proceso indicando ejecución sin errores.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Esqueleto C11 mínimo con comentarios y salto de línea*
```c
#include <stdio.h>

int main(void) {
    // Salida básica hacia stdout
    printf("Hola, C11\n");
    return 0;
}
```
- `expectedOutput`:
```text
Hola, C11
```

2. *Combinación de especificadores `%d`, `%.2f`, `%s` y `%c`*
```c
#include <stdio.h>

int main(void) {
    int modulo = 1;
    double voltaje = 3.305;
    char estado = 'A';
    char etiqueta[] = "estable";
    printf("Modulo %d (%c): %.2fV - %s\n", modulo, estado, voltaje, etiqueta);
    return 0;
}
```
- `expectedOutput`:
```text
Modulo 1 (A): 3.31V - estable
```

**Ejercicios prácticos**:

1. **`c-u1-l1-ex1` — Tu primer saludo en C11** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir la estructura mínima `int main(void)` e imprimir texto con `printf`.
   - **Enunciado**: Completa el programa para imprimir exactamente `Hola, mundo` seguido de un salto de línea.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    // TODO: imprime "Hola, mundo" con salto de línea
    return 0;
}
```
   - **expectedOutput**: `Hola, mundo\n`
   - **Validación**: `mustContain: ["#include <stdio.h>", "int main(void)", "printf(", "return 0;"]`, `mustNotContain: ["scanf", "%p"]`.
   - **hint**: Escribe `printf("Hola, mundo\n");` antes de `return 0;`.

2. **`c-u1-l1-ex2` — Ficha con entero y carácter** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar los especificadores `%d` y `%c` en una sola llamada a `printf`.
   - **Enunciado**: Declara `int sector = 7;` y `char clave = 'C';` e imprime exactamente `Sector 7 - Clave C`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int sector = 7;
    char clave = 'C';
    // TODO: usa printf con %d y %c
    return 0;
}
```
   - **expectedOutput**: `Sector 7 - Clave C\n`
   - **Validación**: `mustContain: ["%d", "%c", "sector", "clave"]`, `mustNotContain: ["7", "C"]` en el texto literal del formato (nota `hiddenValidation`: verifica que ambos argumentos pasados a `printf` sean las variables `sector` y `clave`).
   - **hint**: Usa `printf("Sector %d - Clave %c\n", sector, clave);`.

3. **`c-u1-l1-ex3` — Corregir especificadores incompatibles** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar y corregir especificadores erróneos en `printf` para evitar lecturas corruptas.
   - **Enunciado**: El código siguiente usa `%d` para un decimal y `%s` para un entero. Corrígelo para que muestre `Lote: 12 | Peso: 4.50 kg`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int lote = 12;
    double peso = 4.5;
    printf("Lote: %s | Peso: %d kg\n", lote, peso);
    return 0;
}
```
   - **expectedOutput**: `Lote: 12 | Peso: 4.50 kg\n`
   - **Validación**: `mustContain: ["%d", "%.2f"]`, `mustNotContain: ["%s"]`.
   - **hint**: Usa `%d` para `lote` y `%.2f` para `peso`.

4. **`c-u1-l1-ex4` — Resumen multi-línea de inventario** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `%s`, `%d` y `%.2f` en varias líneas formateadas ordenadamente.
   - **Enunciado**: Dadas las variables `item`, `cantidad` y `precio`, imprime dos líneas exactas:
     `Producto: Teclado`
     `Unidades: 3 | Total: 89.70`
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    char item[] = "Teclado";
    int cantidad = 3;
    double precio = 89.7;
    // TODO: imprime las dos líneas requeridas
    return 0;
}
```
   - **expectedOutput**:
```text
Producto: Teclado
Unidades: 3 | Total: 89.70
```
   - **Validación**: `mustContain: ["%s", "%d", "%.2f", "item", "cantidad", "precio"]`.
   - **hint**: Puedes usar dos llamadas a `printf`, cada una terminada en `\n`.

---

#### Lección U1-L02: Tipos enteros exactos (`<stdint.h>`), `sizeof` y límites

- **Código**: `U1-L02`
- **Título**: Tipos enteros exactos (`<stdint.h>`), `sizeof` y límites
- **previousTitles**: `["Usar tipos de datos básicos", "Primitivas de Datos", "Declarar e inicializar una variable", "Inicialización de Memoria"]`
- **Duración estimada**: 20 min
- **xpReward**: 20
- **Prerequisito**: `U1-L01`

**Objetivo pedagógico y Contexto práctico**:
Medir tamaños reales en bytes con `sizeof` y `%zu`, seleccionar tipos enteros de ancho exacto desde `<stdint.h>` (`uint8_t`, `int16_t`, `int32_t`, `int64_t`) y comprender los límites numéricos y el peligro del desbordamiento con signo. En protocolos binarios, formatos de archivo o sistemas con memoria limitada, asumir que un `int` mide siempre lo mismo provoca fallos sutiles al cambiar de arquitectura.

**Teoría detallada**:
En C, los tipos clásicos (`short`, `int`, `long`) solo garantizan tamaños mínimos, no idénticos en todas las plataformas. Para garantizar precisión exacta en bytes existe la cabecera `<stdint.h>`, que define tipos como `int8_t` (1 byte con signo, de `-128` a `127`), `uint8_t` (1 byte sin signo, de `0` a `255`), `int16_t` (2 bytes), `int32_t` (4 bytes) e `int64_t` (8 bytes).

El operador `sizeof` calcula en tiempo de compilación el tamaño en bytes de un tipo o una expresión y devuelve un valor de tipo `size_t` (entero sin signo adecuado para tamaños en memoria). Para imprimir cualquier `size_t` de forma portable con `printf` se utiliza el especificador `%zu`.

La cabecera `<limits.h>` y `<stdint.h>` exponen límites como `INT_MAX` o `INT32_MAX`. Un detalle crucial de C11: el desbordamiento de enteros **sin signo** está bien definido (envuelve módulo $2^N$: en `uint8_t`, `255 + 1` vuelve a `0`), mientras que el desbordamiento de enteros **con signo** es **comportamiento indefinido**. Por eso, en código profesional comprobamos el límite *antes* de sumar (`if (a > INT32_MAX - b)`).

**Comparación / Errores comunes**:
- Imprimir el resultado de `sizeof` con `%d` en lugar de `%zu` genera advertencias de tipo en `gcc -std=c11`.
- Dejar una variable local sin inicializar (`int total;`) deja un valor indeterminado ("basura" de pila); inicializar siempre al declarar evita lecturas impredecibles.
- Provocar `INT_MAX + 1` directamente es comportamiento indefinido y el compilador puede optimizar asumiendo que nunca ocurre; siempre valida antes de operar.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Ancho fijo**: `uint8_t` ocupa exactamente 1 byte (8 bits) independientemente de si la CPU es de 32 o 64 bits.
2. **Paso 2 — Operador `sizeof`**: `sizeof(int32_t)` resuelve a `4` de tipo `size_t` antes de ejecutar el programa.
3. **Paso 3 — Envoltura sin signo**: `uint8_t contador = 255;` al sumar `1` y castear a `uint8_t` produce `0`.
4. **Paso 4 — Guardia de desbordamiento con signo**: Antes de sumar `a + b` en `int32_t`, verificar `a <= INT32_MAX - b` evita comportamiento indefinido.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Medición portable con `sizeof` y `%zu`*
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    printf("uint8_t: %zu byte\n", sizeof(uint8_t));
    printf("int16_t: %zu bytes\n", sizeof(int16_t));
    printf("int32_t: %zu bytes\n", sizeof(int32_t));
    printf("int64_t: %zu bytes\n", sizeof(int64_t));
    return 0;
}
```
- `expectedOutput`:
```text
uint8_t: 1 byte
int16_t: 2 bytes
int32_t: 4 bytes
int64_t: 8 bytes
```

2. *Envoltura controlada en `uint8_t` y validación previa a `INT32_MAX`*
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t byte_max = UINT8_MAX;
    uint8_t envuelto = (uint8_t)(byte_max + 1u);

    int32_t saldo = INT32_MAX - 10;
    int32_t incremento = 25;
    int seguro = (saldo <= INT32_MAX - incremento);

    printf("Envuelto: %u\n", (unsigned)envuelto);
    printf("Suma segura: %d\n", seguro);
    return 0;
}
```
- `expectedOutput`:
```text
Envuelto: 0
Suma segura: 0
```

**Ejercicios prácticos**:

1. **`c-u1-l2-ex1` — Declarar tipos de ancho exacto** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar e inicializar variables con `<stdint.h>` y mostrarlas con `printf`.
   - **Enunciado**: Declara `uint8_t canal = 12;` e `int16_t delta = -40;` e imprime `Canal: 12 | Delta: -40`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    // TODO: declara canal (uint8_t) y delta (int16_t) e imprímelos
    return 0;
}
```
   - **expectedOutput**: `Canal: 12 | Delta: -40\n`
   - **Validación**: `mustContain: ["uint8_t", "int16_t", "printf("]`.
   - **hint**: Convierte `(unsigned)canal` con `%u` y `(int)delta` con `%d` dentro de `printf`.

2. **`c-u1-l2-ex2` — Medir bytes con `sizeof` y `%zu`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `sizeof` sobre tipos y arreglos fijos e imprimir con `%zu`.
   - **Enunciado**: Dado `int32_t lecturas[5] = {1, 2, 3, 4, 5};`, imprime en la primera línea los bytes totales del arreglo y en la segunda la cantidad de elementos calculada como `sizeof(lecturas) / sizeof(lecturas[0])`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    int32_t lecturas[5] = {1, 2, 3, 4, 5};
    // TODO: imprime "Bytes: 20" y "Elementos: 5" usando sizeof y %zu
    return 0;
}
```
   - **expectedOutput**:
```text
Bytes: 20
Elementos: 5
```
   - **Validación**: `mustContain: ["sizeof(lecturas)", "%zu"]`, `mustNotContain: ["20", "5\n"]` en literales directos de impresión.
   - **hint**: `size_t total = sizeof(lecturas); size_t count = sizeof(lecturas) / sizeof(lecturas[0]);`.

3. **`c-u1-l2-ex3` — Prevenir desbordamiento con signo antes de sumar** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar un posible desbordamiento de `int32_t` sin provocar comportamiento indefinido.
   - **Enunciado**: Dados `int32_t base = 2147483640;` y `int32_t extra = 20;`, comprueba sin sumar directamente si `base + extra` excedería `INT32_MAX`. Si excede, imprime `Desbordamiento evitado`; si cabe, imprime la suma.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    int32_t base = 2147483640;
    int32_t extra = 20;
    // TODO: valida con INT32_MAX antes de sumar
    return 0;
}
```
   - **expectedOutput**: `Desbordamiento evitado\n`
   - **Validación**: `mustContain: ["INT32_MAX", "if"]`, `mustNotContain: ["base + extra >"]`.
   - **hint**: Comprueba `if (base > INT32_MAX - extra)` para mantener la resta dentro del rango seguro.

4. **`c-u1-l2-ex4` — Resumen de límites y envoltura de `uint8_t`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar constantes de `<stdint.h>`, conversión sin signo y `sizeof`.
   - **Enunciado**: Toma `uint8_t inicio = UINT8_MAX - 2;` súmale `5u` guardando el resultado truncado en `uint8_t fin`, e imprime `Max: 255 | Fin: 2 | Tam: 1`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t inicio = UINT8_MAX - 2;
    // TODO: calcula fin y muestra UINT8_MAX, fin y sizeof(fin)
    return 0;
}
```
   - **expectedOutput**: `Max: 255 | Fin: 2 | Tam: 1\n`
   - **Validación**: `mustContain: ["UINT8_MAX", "sizeof", "%zu"]`.
   - **hint**: `uint8_t fin = (uint8_t)(inicio + 5u);` y usa `%u` para los valores de 8 bits y `%zu` para `sizeof(fin)`.

---

#### Lección U1-L03: Operadores aritméticos, conversión de tipos y casting explícito

- **Código**: `U1-L03`
- **Título**: Operadores aritméticos, conversión de tipos y casting explícito
- **previousTitles**: `["Calcular con operadores", "ALU Aritmética"]`
- **Duración estimada**: 20 min
- **xpReward**: 25
- **Prerequisito**: `U1-L02`

**Objetivo pedagógico y Contexto práctico**:
Calcular expresiones aritméticas respetando la precedencia de operadores, distinguir la división entera de la división en coma flotante mediante casting explícito `(double)a / b`, y aplicar correctamente `++` y `%` sin efectos colaterales ambiguos. En cálculos de promedios, porcentajes o escalas de unidades, perder decimales por división entera es uno de los errores más frecuentes en C.

**Teoría detallada**:
Los operadores aritméticos básicos en C son `+`, `-`, `*`, `/` y `%` (módulo o resto entero, aplicable solo a tipos enteros). La multiplicación, división y módulo tienen mayor precedencia que la suma y la resta; los paréntesis `(...)` alteran el orden cuando se necesita evaluar primero una suma o resta.

Cuando `/` recibe dos operandos enteros (`int a = 7, b = 2;`), C ejecuta **división entera** y trunca hacia cero: `7 / 2` da `3`, incluso si luego se asigna a un `double`. Para obtener `3.50`, al menos uno de los operandos debe ser flotante *antes* de dividir, lo que se logra con un **cast explícito**: `(double)a / b`.

El operador `++` incrementa una variable en `1`. En forma prefija (`++x`), incrementa y devuelve el nuevo valor; en forma sufija (`x++`), devuelve el valor previo y luego incrementa. Como buena práctica en C11, nunca modifiques la misma variable dos veces en una misma expresión (por ejemplo `x = x++ + ++x;`), ya que carece de orden de evaluación secuenciado y produce comportamiento indefinido.

**Comparación / Errores comunes**:
- Escribir `(double)(a / b)` convierte *después* de haber truncado la división entera (`(double)(7 / 2)` da `3.00`, no `3.50`).
- Aplicar `%` sobre un `double` no compila en C; `%` es exclusivo de enteros.
- Usar un divisor `0` en `/` o `%` provoca fallo en tiempo de ejecución.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Precedencia**: En `2 + 3 * 4`, `*` actúa primero (`12`) y luego `+` (`14`).
2. **Paso 2 — División entera vs. cast**: `7 / 2` evalúa a `3`; `(double)7 / 2` promueve `2` a `2.0` y evalúa a `3.5`.
3. **Paso 3 — Resto con `%`**: `17 % 5` obtiene el residuo `2`, útil para repartir lotes o detectar múltiplos.
4. **Paso 4 — Prefijo vs. sufijo**: Si `n = 5`, `int a = n++;` asigna `5` a `a` y deja `n = 6`; `int b = ++n;` deja `n = 7` y asigna `7` a `b`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *División entera vs. casting explícito antes de dividir*
```c
#include <stdio.h>

int main(void) {
    int aciertos = 7;
    int total = 8;
    int entera = aciertos / total;
    double exacta = (double)aciertos / total;
    printf("Entera: %d | Exacta: %.3f\n", entera, exacta);
    return 0;
}
```
- `expectedOutput`:
```text
Entera: 0 | Exacta: 0.875
```

2. *Operador módulo `%`, precedencia e incremento en sentencias separadas*
```c
#include <stdio.h>

int main(void) {
    int minutos = 135;
    int horas = minutos / 60;
    int sobrantes = minutos % 60;
    int turno = 1;
    int asignado = turno++;
    printf("%dh %dmin | Turno asignado: %d | Siguiente: %d\n", horas, sobrantes, asignado, turno);
    return 0;
}
```
- `expectedOutput`:
```text
2h 15min | Turno asignado: 1 | Siguiente: 2
```

**Ejercicios prácticos**:

1. **`c-u1-l3-ex1` — Fórmula con precedencia explícita** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Agrupar con paréntesis para respetar el orden deseado de operaciones.
   - **Enunciado**: Dados `int base = 10;`, `int ajuste = 5;` y `int factor = 4;`, calcula `(base + ajuste) * factor` en `total` e imprime `Total: 60`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int base = 10, ajuste = 5, factor = 4;
    // TODO: calcula total con paréntesis y muéstralo
    return 0;
}
```
   - **expectedOutput**: `Total: 60\n`
   - **Validación**: `mustContain: ["(base + ajuste) * factor", "printf("]`.
   - **hint**: `int total = (base + ajuste) * factor; printf("Total: %d\n", total);`.

2. **`c-u1-l3-ex2` — Promedio decimal con casting explícito** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Evitar el truncamiento entero mediante `(double)`.
   - **Enunciado**: Dadas `int suma = 25;` y `int pruebas = 4;`, calcula el promedio real en `double prom` usando casting explícito e imprime `Promedio: 6.25`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int suma = 25;
    int pruebas = 4;
    // TODO: calcula prom sin truncar decimales
    return 0;
}
```
   - **expectedOutput**: `Promedio: 6.25\n`
   - **Validación**: `mustContain: ["(double)", "%.2f"]`, `mustNotContain: ["(double)(suma / pruebas)"]`.
   - **hint**: Escribe `double prom = (double)suma / pruebas;` para convertir `suma` antes de dividir.

3. **`c-u1-l3-ex3` — Corregir cast tardío y orden de incremento** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un cast mal colocado y diferenciar incremento prefijo de sufijo.
   - **Enunciado**: El siguiente programa imprime `0.00` por un cast tardío y muestra el valor antiguo de `paso`. Corrígelo para que `porcentaje` sea `75.00` (`3` de `4`) y `actual` reciba el valor ya incrementado (`2`). Salida esperada: `75.00% - Paso 2`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int ok = 3, total = 4;
    double porcentaje = (double)(ok / total) * 100;
    int paso = 1;
    int actual = paso++;
    printf("%.2f%% - Paso %d\n", porcentaje, actual);
    return 0;
}
```
   - **expectedOutput**: `75.00% - Paso 2\n`
   - **Validación**: `mustContain: ["(double)ok / total", "++paso"]`.
   - **hint**: Mueve el paréntesis del cast solo a `ok` (`(double)ok / total`) y cambia `paso++` por `++paso`.

4. **`c-u1-l3-ex4` — Conversor de segundos y porcentaje de progreso** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `/`, `%` y casting `(double)` en un reporte compacto.
   - **Enunciado**: Dados `int segundos = 185;` y `int meta = 200;`, calcula cuántos minutos completos y segundos restantes equivalen a `185`, además del porcentaje de avance frente a `meta`, e imprime exactamente `3m 5s (92.5%)`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int segundos = 185;
    int meta = 200;
    // TODO: calcula min, resto y avance porcentual con %.1f
    return 0;
}
```
   - **expectedOutput**: `3m 5s (92.5%)\n`
   - **Validación**: `mustContain: ["/ 60", "% 60", "(double)", "%.1f"]`.
   - **hint**: `int min = segundos / 60; int resto = segundos % 60; double pct = ((double)segundos / meta) * 100.0;`.

---

#### Lección U1-L04: Operadores bit a bit y máscaras prácticas

- **Código**: `U1-L04`
- **Título**: Operadores bit a bit y máscaras prácticas
- **previousTitles**: `[]`
- **Duración estimada**: 20 min
- **xpReward**: 25
- **Prerequisito**: `U1-L03`

**Objetivo pedagógico y Contexto práctico**:
Manipular bits individuales dentro de un entero sin signo (`uint8_t` / `unsigned int`) mediante `&`, `|`, `^`, `~`, `<<` y `>>` para activar, limpiar, alternar y consultar banderas (*flags*). En sistemas operativos, permisos de archivos, registros de hardware y protocolos de red, empaquetar múltiples opciones booleanas en un solo byte ahorra memoria y agiliza las comprobaciones.

**Teoría detallada**:
Mientras los operadores lógicos (`&&`, `||`, `!`) evalúan si una expresión entera es cero o distinta de cero, los operadores **bit a bit** trabajan en paralelo sobre cada posición binaria de un entero (preferiblemente **sin signo**, como `uint8_t` o `unsigned`):
- `a & b` (**AND**): resulta `1` solo si ambos bits valen `1`. Sirve para **consultar** o **enmascarar** bits.
- `a | b` (**OR**): resulta `1` si al menos un bit vale `1`. Sirve para **activar** una bandera.
- `a ^ b` (**XOR**): resulta `1` si los bits son distintos. Sirve para **alternar** (invertir) un bit.
- `~a` (**NOT**): invierte todos los bits del valor. Combinado con `&` (`flags & (uint8_t)~MASCARA`), **apaga** un bit específico.
- `x << k` y `x >> k`: desplazan los bits `k` posiciones a la izquierda (multiplicar por $2^k$) o a la derecha (dividir entre $2^k$ en enteros sin signo).

Para definir máscaras legibles se suele usar `1u << pos`: por ejemplo, `1u << 0` es `1` (`0001`), `1u << 1` es `2` (`0010`) y `1u << 2` es `4` (`0100`).

**Comparación / Errores comunes**:
- Confundir `&` (AND bit a bit) con `&&` (AND lógico): `2 & 1` vale `0` (bits distintos), mientras `2 && 1` vale `1` (ambos distintos de cero).
- Desplazar bits negativos o más posiciones que el ancho del tipo (`1u << 32` en un `unsigned` de 32 bits) provoca comportamiento indefinido; usa tipos sin signo (`uint8_t`/`unsigned`) y desplazamientos menores al ancho en bits.
- Olvidar paréntesis al comparar una máscara: `flags & MASCARA != 0` evalúa primero `!=` porque `!=` tiene mayor precedencia que `&`; escribe siempre `(flags & MASCARA) != 0`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Construir máscaras**: `PERM_LEER = 1u << 0` (`0001`), `PERM_ESCRIBIR = 1u << 1` (`0010`), `PERM_EJECUTAR = 1u << 2` (`0100`).
2. **Paso 2 — Activar con `|`**: `uint8_t p = PERM_LEER | PERM_ESCRIBIR;` produce `0011` (`3`).
3. **Paso 3 — Consultar con `&`**: `(p & PERM_ESCRIBIR) != 0` evalúa `0011 & 0010 = 0010` (`!= 0`, verdadero).
4. **Paso 4 — Limpiar con `& ~`**: `p &= (uint8_t)~PERM_LEER;` aplica `0011 & 1110 = 0010` (`2`).

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Activar, consultar y apagar permisos en un `uint8_t`*
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    const uint8_t LEER = 1u << 0;
    const uint8_t ESCRIBIR = 1u << 1;
    const uint8_t ADMIN = 1u << 2;

    uint8_t permisos = LEER | ESCRIBIR;
    int puede_admin = (permisos & ADMIN) != 0;
    permisos &= (uint8_t)~LEER;

    printf("Permisos: %u | Admin: %d\n", (unsigned)permisos, puede_admin);
    return 0;
}
```
- `expectedOutput`:
```text
Permisos: 2 | Admin: 0
```

2. *Alternar un bit con `^` y desplazar potencias de 2*
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t led = 1u << 3;
    uint8_t estado = 0;
    estado ^= led;
    printf("Tras 1er toggle: %u\n", (unsigned)estado);
    estado ^= led;
    printf("Tras 2do toggle: %u\n", (unsigned)estado);
    return 0;
}
```
- `expectedOutput`:
```text
Tras 1er toggle: 8
Tras 2do toggle: 0
```

**Ejercicios prácticos**:

1. **`c-u1-l4-ex1` — Combinar dos banderas con OR (`|`)** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Construir un registro de banderas combinando máscaras con `|`.
   - **Enunciado**: Dadas `const uint8_t FLAG_A = 1u << 0;` y `const uint8_t FLAG_B = 1u << 2;`, combínalas en `uint8_t mascara` e imprime `Mascara: 5`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    const uint8_t FLAG_A = 1u << 0;
    const uint8_t FLAG_B = 1u << 2;
    // TODO: combina FLAG_A y FLAG_B en mascara e imprímela
    return 0;
}
```
   - **expectedOutput**: `Mascara: 5\n`
   - **Validación**: `mustContain: ["FLAG_A | FLAG_B", "%u"]`.
   - **hint**: `uint8_t mascara = FLAG_A | FLAG_B; printf("Mascara: %u\n", (unsigned)mascara);`.

2. **`c-u1-l4-ex2` — Consultar y alternar un bit específico** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Comprobar un bit con `&` y alternarlo con `^`.
   - **Enunciado**: Parte de `uint8_t flags = 6;` (`0110` en binario). Alterna el bit 0 (`1u << 0`) con `^=`, verifica si el bit 2 (`1u << 2`) está activo (`1` o `0`) e imprime `Flags: 7 | Bit2: 1`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t flags = 6;
    // TODO: alterna el bit 0 y consulta el bit 2
    return 0;
}
```
   - **expectedOutput**: `Flags: 7 | Bit2: 1\n`
   - **Validación**: `mustContain: ["^=", "&", "<<"]`.
   - **hint**: `flags ^= (1u << 0); int bit2 = (flags & (1u << 2)) != 0;`.

3. **`c-u1-l4-ex3` — Depurar precedencia en máscara y apagado de bit** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un error clásico de precedencia entre `&` y `!=` y apagar un bit con `~`.
   - **Enunciado**: El código siguiente falla al comprobar el bit 1 por falta de paréntesis y además suma en vez de limpiar el bit 1 (`1u << 1`). Corrígelo para que partiendo de `flags = 7` imprima `Antes: 1 | Despues: 5`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    const uint8_t BIT1 = 1u << 1;
    uint8_t flags = 7;
    int antes = flags & BIT1 != 0;
    flags = flags | BIT1;
    printf("Antes: %d | Despues: %u\n", antes, (unsigned)flags);
    return 0;
}
```
   - **expectedOutput**: `Antes: 1 | Despues: 5\n`
   - **Validación**: `mustContain: ["(flags & BIT1) != 0", "~BIT1"]`.
   - **hint**: Encierra `(flags & BIT1)` entre paréntesis y usa `flags &= (uint8_t)~BIT1;` para apagar ese bit.

4. **`c-u1-l4-ex4` — Empaquetar y extraer dos nibbles de 4 bits** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar desplazamientos `<<` / `>>` y máscara `& 0x0Fu` en un byte.
   - **Enunciado**: Empaqueta `uint8_t alto = 9;` en los 4 bits superiores y `uint8_t bajo = 5;` en los 4 bits inferiores de `uint8_t paquete`. Luego extrae nuevamente el nibble superior (`>> 4`) y el inferior (`& 0x0Fu`) e imprime `Paquete: 149 | Alto: 9 | Bajo: 5`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint8_t alto = 9;
    uint8_t bajo = 5;
    // TODO: empaqueta en paquete, extrae y muestra los valores
    return 0;
}
```
   - **expectedOutput**: `Paquete: 149 | Alto: 9 | Bajo: 5\n`
   - **Validación**: `mustContain: ["<< 4", ">> 4", "0x0F"]`.
   - **hint**: `uint8_t paquete = (uint8_t)((alto << 4) | (bajo & 0x0Fu));`, luego `uint8_t ext_alto = paquete >> 4;` y `uint8_t ext_bajo = paquete & 0x0Fu;`.

---

#### Examen de la Unidad 1: Fundamentos y representación en C

- **XP por aprobación**: 60 XP
- **Propósito**: Validar el dominio de C11 básico, tipos exactos (`<stdint.h>`), `sizeof`, casting, precedencia y operadores bit a bit para desbloquear la Unidad 2.

##### Parte 1 — Teoría

1. **`c-u1-q1`** *(Tema: Especificadores de `printf`)*
   - **Enunciado**: ¿Qué especificador de `printf` es el estándar portable en C11 para imprimir un valor de tipo `size_t` devuelto por `sizeof`?
   - **Opciones**:
     - `A`: `%d`
     - `B`: `%zu`
     - `C`: `%.2f`
     - `D`: `%c`
   - **Respuesta correcta**: `B`
   - **Explicación**: `sizeof` produce un entero sin signo de tipo `size_t`, cuyo especificador dedicado en `printf` es `%zu`.

2. **`c-u1-q2`** *(Tema: División entera vs. coma flotante)*
   - **Enunciado**: Dadas `int a = 5;` y `int b = 2;`, ¿qué valor almacena `double r = (double)(a / b);`?
   - **Opciones**:
     - `A`: `2.5`
     - `B`: `3.0`
     - `C`: `2.0`
     - `D`: Error de compilación
   - **Respuesta correcta**: `C`
   - **Explicación**: Los paréntesis fuerzan primero la división entera `5 / 2 = 2`, y el cast a `double` convierte ese `2` ya truncado en `2.0`. Para obtener `2.5` hay que escribir `(double)a / b`.

3. **`c-u1-q3`** *(Tema: Desbordamiento en enteros)*
   - **Enunciado**: Según el estándar C11, ¿qué ocurre al desbordar un entero **con signo** (`int32_t`) frente a uno **sin signo** (`uint8_t`)?
   - **Opciones**:
     - `A`: El desbordamiento sin signo envuelve módulo $2^N$, mientras que el desbordamiento con signo es comportamiento indefinido.
     - `B`: Ambos lanzan una excepción controlada en tiempo de ejecución.
     - `C`: El desbordamiento con signo siempre se detiene en `INT32_MAX`.
     - `D`: Ambos se convierten automáticamente a `double`.
   - **Respuesta correcta**: `A`
   - **Explicación**: C11 define aritmética modular para tipos sin signo, pero deja el desbordamiento con signo como comportamiento indefinido; por ello debe validarse antes de operar.

4. **`c-u1-q4`** *(Tema: Precedencia con operadores bit a bit)*
   - **Enunciado**: ¿Por qué falla la intención de comprobar un bit en la condición `if (flags & MASCARA != 0)`?
   - **Opciones**:
     - `A`: Porque `&` solo funciona con tipos `double`.
     - `B`: Porque `!=` no existe en C11.
     - `C`: Porque `!=` tiene mayor precedencia que `&`, evaluándose primero `MASCARA != 0`.
     - `D`: Porque `flags` debe ser negativo.
   - **Respuesta correcta**: `C`
   - **Explicación**: `!=` se evalúa antes que `&`, produciendo `flags & 1` en lugar de comparar el resultado de la máscara contra cero. Siempre usa `(flags & MASCARA) != 0`.

5. **`c-u1-q5`** *(Tema: Manipulación de bits)*
   - **Enunciado**: ¿Qué expresión apaga únicamente el bit `M` dentro de `uint8_t flags` sin alterar los demás bits?
   - **Opciones**:
     - `A`: `flags |= M;`
     - `B`: `flags ^= M;`
     - `C`: `flags = ~M;`
     - `D`: `flags &= (uint8_t)~M;`
   - **Respuesta correcta**: `D`
   - **Explicación**: `~M` deja un `0` en la posición de `M` y `1` en el resto; al combinarlo con `&=` se limpia solo ese bit conservando intactos los demás.

##### Parte 2 — Práctica

1. **`c-u1-p1` — Rendimiento exacto y resto de lote**
   - **Habilidad evaluada**: Combinar `<stdint.h>`, casting explícito `(double)` y operador `%`.
   - **Enunciado**: Dadas `int32_t procesados = 29;` e `int32_t capacidad_lote = 6;`, calcula cuántos lotes completos se llenan, cuántos elementos sobran en el último lote y el porcentaje de aprovechamiento del lote sobrante (`(double)sobrantes / capacidad_lote * 100.0`). Imprime exactamente: `Lotes: 4 | Sobrantes: 5 (83.3%)`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    int32_t procesados = 29;
    int32_t capacidad_lote = 6;
    // TODO: calcula lotes, sobrantes y porcentaje
    return 0;
}
```
   - **expectedOutput**: `Lotes: 4 | Sobrantes: 5 (83.3%)\n`
   - **Validación**: `mustContain: ["%d", "%.1f", "(double)", "%"]`.
   - **hint**: `int lotes = procesados / capacidad_lote; int sobrantes = procesados % capacidad_lote; double pct = ((double)sobrantes / capacidad_lote) * 100.0;`.

2. **`c-u1-p2` — Registro de estado de 8 bits**
   - **Habilidad evaluada**: Usar máscaras con desplazamientos `<<`, activar con `|`, limpiar con `& ~` y reportar tamaño con `sizeof`/`%zu`.
   - **Enunciado**: Define las banderas `ENCENDIDO = 1u << 0`, `RED = 1u << 1` y `ALERTA = 1u << 2` en `uint8_t`. Inicializa `estado = ENCENDIDO | ALERTA`, luego activa `RED` y apaga `ALERTA`. Imprime en formato exacto: `Estado: 3 | Bytes: 1`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    const uint8_t ENCENDIDO = 1u << 0;
    const uint8_t RED = 1u << 1;
    const uint8_t ALERTA = 1u << 2;
    // TODO: opera sobre uint8_t estado y muestra valor y sizeof
    return 0;
}
```
   - **expectedOutput**: `Estado: 3 | Bytes: 1\n`
   - **Validación**: `mustContain: ["uint8_t", "|", "&=", "~ALERTA", "%zu"]`.
   - **hint**: `uint8_t estado = ENCENDIDO | ALERTA; estado |= RED; estado &= (uint8_t)~ALERTA;`.

---

### Unidad 2: Control de flujo estructurado (`control-de-flujo-c`)

#### Lección U2-L01: Condicionales `if`, `else if`, `else` y expresiones relacionales/lógicas

- **Código**: `U2-L01`
- **Título**: Condicionales `if`, `else if`, `else` y expresiones relacionales/lógicas
- **previousTitles**: `["Elegir qué ejecutar con if y else", "Bifurcación Condicional"]`
- **Duración estimada**: 20 min
- **xpReward**: 20
- **Prerequisito**: Examen de la Unidad 1

**Objetivo pedagógico y Contexto práctico**:
Construir bifurcaciones de decisión con `if`, `else if` y `else`, combinar condiciones mediante operadores relacionales (`==`, `!=`, `<`, `<=`, `>`, `>=`) y lógicos (`&&`, `||`, `!`) y aprovechar el cortocircuito (*short-circuit*) y `<stdbool.h>`. En validadores de acceso, reglas de negocio y controles de seguridad, el orden de las ramas y el uso preciso de operadores evita aceptar entradas inválidas.

**Teoría detallada**:
En C, toda condición evalúa un entero (o `bool` desde `<stdbool.h>`): **`0` significa falso** y **cualquier valor distinto de cero significa verdadero**. Los operadores relacionales devuelven `1` si se cumple la relación o `0` si no.

Al encadenar varias ramas con `if (...) { ... } else if (...) { ... } else { ... }`, C evalúa las condiciones de arriba hacia abajo y ejecuta **únicamente el primer bloque** cuya condición resulte verdadera. Por eso, las condiciones más restrictivas o de umbral superior deben colocarse antes que las más amplias.

Los operadores lógicos `&&` (Y), `||` (O) y `!` (negación) utilizan **evaluación en cortocircuito**: en `A && B`, si `A` es falsa, `B` ni siquiera se evalúa porque el resultado ya es falso; en `A || B`, si `A` es verdadera, `B` no se evalúa. Esta propiedad protege expresiones como `divisor != 0 && (total / divisor) > 5` contra divisiones por cero.

**Comparación / Errores comunes**:
- Escribir `if (x = 5)` en lugar de `if (x == 5)`: el operador `=` asigna `5` a `x` y evalúa siempre verdadero (`5 != 0`).
- Encadenar `if (1 <= x <= 10)`: en C se evalúa `(1 <= x) <= 10`, lo cual compara `0` o `1` contra `10` (siempre verdadero). Debe escribirse `x >= 1 && x <= 10`.
- Omitir llaves `{}` en ramas de varias líneas hace que solo la primera sentencia pertenezca al `if`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Evaluación booleana**: `0` es falso; `1`, `-3` o `true` (`<stdbool.h>`) son verdaderos.
2. **Paso 2 — Cascada `else if`**: Si `nota = 85`, `nota >= 90` falla y pasa a `nota >= 70`, entrando allí y saltando el `else`.
3. **Paso 3 — Cortocircuito en `&&`**: En `divisor != 0 && total / divisor >= 2`, si `divisor == 0`, la división nunca ocurre.
4. **Paso 4 — Rangos explícitos**: `edad >= 18 && edad <= 65` verifica ambos extremos por separado.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Cascada `if / else if / else` con `<stdbool.h>`*
```c
#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int bateria = 18;
    bool cargando = false;

    if (bateria >= 80) {
        printf("Optima\n");
    } else if (bateria <= 20 && !cargando) {
        printf("Critica\n");
    } else {
        printf("Normal\n");
    }
    return 0;
}
```
- `expectedOutput`:
```text
Critica
```

2. *Protección contra división por cero mediante cortocircuito*
```c
#include <stdio.h>

int main(void) {
    int total = 100;
    int divisor = 0;

    if (divisor != 0 && total / divisor >= 10) {
        printf("Aprobado\n");
    } else {
        printf("Sin calculo seguro\n");
    }
    return 0;
}
```
- `expectedOutput`:
```text
Sin calculo seguro
```

**Ejercicios prácticos**:

1. **`c-u2-l1-ex1` — Decisión binaria simple** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir una bifurcación `if / else` usando operadores relacionales.
   - **Enunciado**: Dada `int temperatura = 38;`, imprime `Alerta` si `temperatura >= 35`, o `Estable` en caso contrario.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int temperatura = 38;
    // TODO: imprime Alerta o Estable según el umbral 35
    return 0;
}
```
   - **expectedOutput**: `Alerta\n`
   - **Validación**: `mustContain: ["if", "else", ">= 35"]`.
   - **hint**: `if (temperatura >= 35) { printf("Alerta\n"); } else { printf("Estable\n"); }`.

2. **`c-u2-l1-ex2` — Validación de rango y permisos con `&&`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar rango numérico y booleano de `<stdbool.h>`.
   - **Enunciado**: Con `bool activo = true;` e `int nivel = 4;`, imprime `Acceso concedido` solo cuando `activo` sea verdadero y `nivel` esté entre `3` y `5` inclusive; si no, imprime `Acceso denegado`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdbool.h>

int main(void) {
    bool activo = true;
    int nivel = 4;
    // TODO: valida activo y rango [3, 5]
    return 0;
}
```
   - **expectedOutput**: `Acceso concedido\n`
   - **Validación**: `mustContain: ["&&", "nivel >= 3", "nivel <= 5"]`.
   - **hint**: Escribe `if (activo && nivel >= 3 && nivel <= 5)`.

3. **`c-u2-l1-ex3` — Corregir asignación accidental y rango encadenado** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar errores clásicos (`=` en vez de `==` y `a <= x <= b`).
   - **Enunciado**: El programa pretende detectar si `codigo == 0` o bien `codigo` está entre `10` y `20` inclusive. Actualmente asigna `0` y evalúa mal el rango para `codigo = 25`. Corrígelo para que imprima `Fuera de rango`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int codigo = 25;
    if (codigo = 0) {
        printf("Cero\n");
    } else if (10 <= codigo <= 20) {
        printf("Valido\n");
    } else {
        printf("Fuera de rango\n");
    }
    return 0;
}
```
   - **expectedOutput**: `Fuera de rango\n`
   - **Validación**: `mustContain: ["codigo == 0", "codigo >= 10 && codigo <= 20"]`.
   - **hint**: Reemplaza `codigo = 0` por `codigo == 0` y `10 <= codigo <= 20` por `codigo >= 10 && codigo <= 20`.

4. **`c-u2-l1-ex4` — Clasificador de tarifa con cortocircuito** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Estructurar varias ramas `else if` ordenadas y proteger una división con cortocircuito.
   - **Enunciado**: Dados `int piezas = 0;` e `int costo_total = 120;`, si `piezas <= 0` imprime `Pedido vacio`; si no, si `costo_total / piezas >= 50` imprime `Tarifa alta`; si no, imprime `Tarifa estandar`. Prueba la protección dejando `piezas = 0`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int piezas = 0;
    int costo_total = 120;
    // TODO: clasifica sin riesgo de dividir entre cero
    return 0;
}
```
   - **expectedOutput**: `Pedido vacio\n`
   - **Validación**: `mustContain: ["if", "else if", "else", "piezas <= 0"]`.
   - **hint**: Al colocar `if (piezas <= 0)` primero, la división `costo_total / piezas` en el `else if` nunca se ejecuta cuando `piezas` vale `0`.

---

#### Lección U2-L02: Selección múltiple `switch`, `case`, `default` y el rol crítico de `break`

- **Código**: `U2-L02`
- **Título**: Selección múltiple `switch`, `case`, `default` y el rol crítico de `break`
- **previousTitles**: `["Elegir una opción con switch", "Matrices Switch"]`
- **Duración estimada**: 20 min
- **xpReward**: 25
- **Prerequisito**: `U2-L01`

**Objetivo pedagógico y Contexto práctico**:
Elegir entre múltiples valores discretos enteros o de carácter mediante `switch`, `case` y `default`, comprendiendo el comportamiento de caída (*fallthrough*) cuando se omite `break`. En intérpretes de comandos, máquinas de estado o decodificadores de códigos de operación, `switch` ofrece una tabla de despacho limpia y legible.

**Teoría detallada**:
La sentencia `switch (expresion)` evalúa una única expresión de tipo **entero** (`int`, `char`, tipos de `<stdint.h>` o enumeraciones) y salta directamente al `case constante:` que coincida con su valor, o a `default:` si ninguno coincide. A diferencia de `if`, `switch` **no acepta** cadenas (`char*`), decimales (`double`) ni rangos (`case 1..5:` no es C estándar).

Un aspecto crítico en C es la **caída (*fallthrough*)**: `case` es solo una etiqueta de salto, no un bloque aislado. Si omites `break;` al final de un caso, la ejecución continúa automáticamente hacia las instrucciones del `case` siguiente aunque su etiqueta no coincida. Esto es un error frecuente cuando es accidental, pero puede aprovecharse de forma intencional agrupando varias etiquetas que comparten la misma acción (`case 's': case 'S':`).

**Comparación / Errores comunes**:
- Olvidar `break;` al final de un `case` provoca que se ejecuten dos o más ramas seguidas.
- Intentar declarar una variable justo después de `case 1:` sin llaves (`case 1: int x = 0;`) es un error de sintaxis en C11; si necesitas variables locales dentro de un caso, envuelve ese caso en `{ ... }`.
- Omitir `default:` oculta códigos inesperados sin dejar traza.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Salto directo**: `switch (op)` con `op = 2` salta directamente a `case 2:`.
2. **Paso 2 — Corte con `break`**: Al encontrar `break;`, el control sale inmediatamente del `switch`.
3. **Paso 3 — *Fallthrough* accidental**: Sin `break;` en `case 2:`, C ejecuta también el cuerpo de `case 3:`.
4. **Paso 4 — Etiquetas agrupadas**: `case 'A': case 'a':` comparten intencionalmente un mismo bloque terminado en `break;`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Menú de comandos enteros con `default` y `break`*
```c
#include <stdio.h>

int main(void) {
    int op = 2;
    switch (op) {
        case 1:
            printf("Iniciar\n");
            break;
        case 2:
            printf("Pausar\n");
            break;
        case 3:
            printf("Reiniciar\n");
            break;
        default:
            printf("Comando desconocido\n");
            break;
    }
    return 0;
}
```
- `expectedOutput`:
```text
Pausar
```

2. *Agrupación intencional de caracteres y bloque con llave para variable local*
```c
#include <stdio.h>

int main(void) {
    char tecla = 's';
    switch (tecla) {
        case 'S':
        case 's': {
            int codigo = 200;
            printf("Confirmado (%d)\n", codigo);
            break;
        }
        case 'N':
        case 'n':
            printf("Cancelado\n");
            break;
        default:
            printf("Opcion invalida\n");
            break;
    }
    return 0;
}
```
- `expectedOutput`:
```text
Confirmado (200)
```

**Ejercicios prácticos**:

1. **`c-u2-l2-ex1` — Despacho básico de códigos de estado** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir un `switch` completo con `case`, `break` y `default`.
   - **Enunciado**: Dado `int estado = 3;`, usa `switch` para imprimir `Listo` si vale `1`, `En proceso` si vale `2`, `Completado` si vale `3` y `Desconocido` en `default`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int estado = 3;
    // TODO: implementa switch sobre estado
    return 0;
}
```
   - **expectedOutput**: `Completado\n`
   - **Validación**: `mustContain: ["switch", "case 3:", "break;", "default:"]`.
   - **hint**: Asegúrate de colocar `break;` al final de cada `case` antes de `default:`.

2. **`c-u2-l2-ex2` — Agrupar letras mayúscula y minúscula** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar *fallthrough* intencional para agrupar casos equivalentes sobre `char`.
   - **Enunciado**: Dada `char modo = 'r';`, imprime `Lectura` para `'R'` o `'r'`, `Escritura` para `'W'` o `'w'` y `Invalido` en otro caso.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    char modo = 'r';
    // TODO: agrupa casos de mayúscula y minúscula con switch
    return 0;
}
```
   - **expectedOutput**: `Lectura\n`
   - **Validación**: `mustContain: ["case 'R':", "case 'r':", "case 'W':", "case 'w':"]`.
   - **hint**: Coloca `case 'R':` inmediatamente encima de `case 'r':` sin instrucciones en medio.

3. **`c-u2-l2-ex3` — Reparar *fallthrough* accidental y declaración en `case`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un `switch` sin `break` que contamina el resultado y encerrar una variable local en `{}`.
   - **Enunciado**: El código siguiente tiene `nivel = 1`, pero al faltar `break` suma dos veces y declara una variable sin llaves. Corrígelo para que con `nivel = 1` imprima únicamente `Bono: 10`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int nivel = 1;
    int bono = 0;
    switch (nivel) {
        case 1:
            int extra = 10;
            bono = extra;
        case 2:
            bono += 20;
        default:
            bono += 5;
    }
    printf("Bono: %d\n", bono);
    return 0;
}
```
   - **expectedOutput**: `Bono: 10\n`
   - **Validación**: `mustContain: ["break;", "{", "}"]`.
   - **hint**: Envuelve el contenido de `case 1:` en llaves `{ ... }` y añade `break;` al final de cada caso.

4. **`c-u2-l2-ex4` — Mini-calculadora de operaciones enteras** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `switch`, validación segura de división por cero y `default`.
   - **Enunciado**: Dados `int a = 15, b = 3; char op = '/';`, usa `switch (op)` para soportar `'+'`, `'-'`, `'*'` y `'/'`. Si `op` es `'/'` y `b == 0`, imprime `Division por cero`; si es válida, imprime `Resultado: 5`; en otro operador imprime `Operador invalido`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int a = 15, b = 3;
    char op = '/';
    // TODO: implementa la calculadora con switch
    return 0;
}
```
   - **expectedOutput**: `Resultado: 5\n`
   - **Validación**: `mustContain: ["switch (op)", "case '+':", "case '/':", "b == 0"]`.
   - **hint**: Dentro de `case '/':`, usa `if (b == 0) { printf("Division por cero\n"); } else { printf("Resultado: %d\n", a / b); } break;`.

---

#### Lección U2-L03: Bucles `for`, `while`, `do-while`, `break` y `continue`

- **Código**: `U2-L03`
- **Título**: Bucles `for`, `while`, `do-while`, `break` y `continue`
- **previousTitles**: `["Repetir mientras se cumpla una condición", "Bucles While", "Recorrer valores con for", "Iteradores For", "Controlar un bucle con break", "Interrupciones de Bucle", "Recorrer múltiplos con un bucle", "Descifra el Código de Acceso"]`
- **Duración estimada**: 25 min
- **xpReward**: 30
- **Prerequisito**: `U2-L02`

**Objetivo pedagógico y Contexto práctico**:
Elegir adecuadamente entre `for` (conteo determinado), `while` (condición previa) y `do-while` (al menos una ejecución garantizada), y controlar iteraciones mediante `break` y `continue`. Los bucles controlados permiten acumular métricas, recorrer rangos de múltiplos y detener búsquedas en cuanto aparece un valor centinela.

**Teoría detallada**:
C ofrece tres estructuras repetitivas:
1. **`for (inicializacion; condicion; actualizacion)`**: agrupa en la cabecera el contador de inicio, la condición de permanencia y el paso en cada vuelta. En C11 puedes declarar la variable índice dentro del `for` (`for (int i = 0; i < 5; i++)`), limitando su alcance al bucle.
2. **`while (condicion)`**: evalúa la condición *antes* de entrar en cada iteración. Es ideal cuando el número de vueltas depende de un estado dinámico y podría ser cero.
3. **`do { ... } while (condicion);`**: ejecuta el bloque primero y evalúa la condición al final (con `;` obligatorio). Garantiza que el cuerpo corra al menos una vez.

Dentro de cualquier bucle, `break` interrumpe inmediatamente la iteración y sale del bucle más interno, mientras que `continue` descarta el resto del cuerpo en la vuelta actual y salta a evaluar la siguiente iteración (en `for`, ejecutando antes la cláusula de actualización).

**Comparación / Errores comunes**:
- Colocar un punto y coma justo después del paréntesis (`for (int i = 0; i < 5; i++);`) convierte el cuerpo del bucle en una sentencia vacía y hace que el bloque posterior corra una sola vez.
- Olvidar actualizar la variable de control en un `while` (o antes de un `continue` en `while`) crea un bucle infinito.
- Confundir `<` con `<=` genera el clásico error *off-by-one* (una vuelta de más o de menos).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Ciclo `for`**: `int i = 1` → verifica `i <= 3` → ejecuta cuerpo → ejecuta `i++`.
2. **Paso 2 — Pre-condición `while`**: Si `n = 0` y la condición es `n > 0`, el cuerpo no se ejecuta ni una vez.
3. **Paso 3 — Post-condición `do-while`**: Si `n = 0`, ejecuta el cuerpo una vez y luego evalúa `n > 0` (falso) para salir.
4. **Paso 4 — `continue` vs. `break`**: `continue` salta al paso siguiente del mismo bucle; `break` lo abandona por completo.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Recorrido por múltiplos con `for` y control con `continue` / `break`*
```c
#include <stdio.h>

int main(void) {
    for (int n = 3; n <= 18; n += 3) {
        if (n == 9) {
            continue;
        }
        if (n > 15) {
            break;
        }
        printf("%d ", n);
    }
    printf("\n");
    return 0;
}
```
- `expectedOutput`:
```text
3 6 12 15
```

2. *Comparación entre `while` y `do-while` cuando el estado inicial es `0`*
```c
#include <stdio.h>

int main(void) {
    int a = 0;
    while (a > 0) {
        printf("while\n");
        a--;
    }

    int b = 0;
    do {
        printf("do-while ejecutado una vez (b=%d)\n", b);
    } while (b > 0);
    return 0;
}
```
- `expectedOutput`:
```text
do-while ejecutado una vez (b=0)
```

**Ejercicios prácticos**:

1. **`c-u2-l3-ex1` — Cuenta regresiva con `while`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Controlar un ciclo `while` decrementando su variable de control.
   - **Enunciado**: Parte de `int cuenta = 4;` y usa `while` para imprimir `4 3 2 1 ` (con espacio tras cada número) y un salto de línea al final.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int cuenta = 4;
    // TODO: bucle while hasta 1
    printf("\n");
    return 0;
}
```
   - **expectedOutput**: `4 3 2 1 \n`
   - **Validación**: `mustContain: ["while", "cuenta--"]`.
   - **hint**: `while (cuenta >= 1) { printf("%d ", cuenta); cuenta--; }`.

2. **`c-u2-l3-ex2` — Múltiplos de 4 saltando uno con `continue`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Avanzar un `for` de 4 en 4 y omitir un valor puntual con `continue`.
   - **Enunciado**: Usa `for` para recorrer los múltiplos de `4` desde `4` hasta `20`, omite el `12` usando `continue` e imprime los restantes separados por espacio: `4 8 16 20 `.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    // TODO: recorre de 4 a 20 de 4 en 4 y salta el 12
    printf("\n");
    return 0;
}
```
   - **expectedOutput**: `4 8 16 20 \n`
   - **Validación**: `mustContain: ["for", "+= 4", "continue"]`.
   - **hint**: `for (int i = 4; i <= 20; i += 4) { if (i == 12) continue; printf("%d ", i); }`.

3. **`c-u2-l3-ex3` — Depurar punto y coma fantasma y *off-by-one*** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un `for (...) ;` vacío y un límite `<` mal planteado.
   - **Enunciado**: El programa pretende sumar los enteros del `1` al `5` (`15`), pero tiene un `;` tras el `for` y condición `< 5`. Corrígelo para que imprima `Suma: 15`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int suma = 0;
    int i;
    for (i = 1; i < 5; i++);
    {
        suma += i;
    }
    printf("Suma: %d\n", suma);
    return 0;
}
```
   - **expectedOutput**: `Suma: 15\n`
   - **Validación**: `mustContain: ["i <= 5"]`, `mustNotContain: ["i++);"]`.
   - **hint**: Elimina el `;` al final de la línea `for` y cambia `i < 5` por `i <= 5`.

4. **`c-u2-l3-ex4` — Primer divisor propio con `break` y `do-while` de conteo** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar búsqueda temprana con `break` y conteo mínimo con `do-while`.
   - **Enunciado**: Dado `int numero = 35;`, busca su menor divisor mayor que `1` con un bucle `for` y detente en cuanto lo encuentres usando `break`. Luego reduce `int pasos = 1;` con `do-while` mientras `pasos > 1` (ejecutándose 1 vez) e imprime `Divisor: 5 | Pasos: 1`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int numero = 35;
    int divisor = 0;
    // TODO: encuentra el menor divisor > 1 con break y ejecuta el do-while
    return 0;
}
```
   - **expectedOutput**: `Divisor: 5 | Pasos: 1\n`
   - **Validación**: `mustContain: ["for", "break", "do", "while"]`.
   - **hint**: `for (int d = 2; d <= numero; d++) { if (numero % d == 0) { divisor = d; break; } }` y después un `do { pasos_ejecutados++; pasos--; } while (pasos > 1);`.

---

#### Examen de la Unidad 2: Control de flujo estructurado

- **XP por aprobación**: 60 XP
- **Propósito**: Validar el dominio de condicionales, cortocircuito, `switch` con `break` y bucles `for`/`while`/`do-while` para desbloquear la Unidad 3.

##### Parte 1 — Teoría

1. **`c-u2-q1`** *(Tema: Valores de verdad en C)*
   - **Enunciado**: En una condición `if (x)`, ¿cuándo ejecuta C el bloque del `if`?
   - **Opciones**:
     - `A`: Solo cuando `x` vale exactamente `1`.
     - `B`: Solo cuando `x` es positivo.
     - `C`: Cuando `x` es distinto de `0` (positivo o negativo).
     - `D`: Únicamente si `x` es de tipo `bool`.
   - **Respuesta correcta**: `C`
   - **Explicación**: En C, `0` equivale a falso y cualquier valor distinto de `0` (como `-1` o `42`) se interpreta como verdadero.

2. **`c-u2-q2`** *(Tema: Cortocircuito lógico)*
   - **Enunciado**: En la expresión `if (n != 0 && 100 / n > 10)`, ¿qué sucede cuando `n` vale `0`?
   - **Opciones**:
     - `A`: C evalúa ambos lados y se produce división por cero.
     - `B`: C evalúa `n != 0` como falso y omite `100 / n > 10` por cortocircuito.
     - `C`: C convierte `0` en `1` automáticamente.
     - `D`: El compilador rechaza el uso de `&&` con `/`.
   - **Respuesta correcta**: `B`
   - **Explicación**: El operador `&&` garantiza evaluación de izquierda a derecha con cortocircuito: si el operando izquierdo es falso, el derecho no se evalúa.

3. **`c-u2-q3`** *(Tema: `switch` y *fallthrough*)*
   - **Enunciado**: ¿Qué ocurre si `op` vale `1` en un `switch` donde `case 1:` no tiene `break;` antes de `case 2:`?
   - **Opciones**:
     - `A`: El compilador inserta un `break;` implícito.
     - `B`: El programa salta directo a `default:`.
     - `C`: Ejecuta `case 1:` y luego sale del `switch`.
     - `D`: Ejecuta `case 1:` y continúa ejecutando `case 2:` hasta encontrar un `break;` o el fin del `switch`.
   - **Respuesta correcta**: `D`
   - **Explicación**: En C las etiquetas `case` permiten *fallthrough* automático salvo que una sentencia `break;` o `return` interrumpa el bloque.

4. **`c-u2-q4`** *(Tema: Bucle `do-while`)*
   - **Enunciado**: ¿Qué diferencia principal tiene `do { ... } while (cond);` respecto a `while (cond) { ... }`?
   - **Opciones**:
     - `A`: El cuerpo de `do-while` se ejecuta al menos una vez antes de comprobar la condición.
     - `B`: `do-while` no permite usar `break`.
     - `C`: `do-while` solo acepta contadores enteros crecientes.
     - `D`: `do-while` se detiene siempre al cabo de dos iteraciones.
   - **Respuesta correcta**: `A`
   - **Explicación**: `do-while` es un bucle poscondicional: primero corre el cuerpo y al terminar evalúa `cond`.

5. **`c-u2-q5`** *(Tema: `continue` en `for` vs. `while`)*
   - **Enunciado**: Dentro de un bucle `for (int i = 0; i < 5; i++)`, ¿qué ocurre justo después de ejecutar `continue;`?
   - **Opciones**:
     - `A`: Se sale definitivamente del bucle `for`.
     - `B`: Se reinicia `i` a `0`.
     - `C`: Se salta el resto del cuerpo, se ejecuta `i++` y se evalúa `i < 5`.
     - `D`: Se omite `i++` provocando un bucle infinito.
   - **Respuesta correcta**: `C`
   - **Explicación**: En un `for`, `continue` salta hacia la cláusula de actualización (`i++`) y luego reevalúa la condición.

##### Parte 2 — Práctica

1. **`c-u2-p1` — Clasificador y acumulador filtrado**
   - **Habilidad evaluada**: Combinar `for`, condicionales compuestos con `&&`/`||` y `continue`.
   - **Enunciado**: Recorre los enteros `i` del `1` al `15`. Acumula en `suma` únicamente los números que sean divisibles por `3` o por `5`, pero omite con `continue` los que sean divisibles por ambos (`15`). Imprime `Suma filtrada: 45`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int suma = 0;
    // TODO: recorre 1..15, omite múltiplos de 15 y suma múltiplos de 3 o 5
    printf("Suma filtrada: %d\n", suma);
    return 0;
}
```
   - **expectedOutput**: `Suma filtrada: 45\n`
   - **Validación**: `mustContain: ["for", "continue", "||", "% 3", "% 5"]`.
   - **hint**: `3+5+6+9+10+12 = 45`. Si `i % 3 == 0 && i % 5 == 0`, haz `continue;`; si no, comprueba `if (i % 3 == 0 || i % 5 == 0) suma += i;`.

2. **`c-u2-p2` — Máquina de estados simple con `while` y `switch`**
   - **Habilidad evaluada**: Integrar un bucle `while` con un `switch` interno y condición de salida por `break`.
   - **Enunciado**: Parte de `int estado = 1;` y `int energia = 10;`. En un `while (estado != 0)` usa `switch (estado)`: en `case 1` suma `5` a `energia` y cambia `estado = 2`; en `case 2` resta `3` a `energia` y cambia `estado = 3`; en `case 3` imprime `Energia final: %d\n` y cambia `estado = 0`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int estado = 1;
    int energia = 10;
    // TODO: implementa while + switch
    return 0;
}
```
   - **expectedOutput**: `Energia final: 12\n`
   - **Validación**: `mustContain: ["while", "switch (estado)", "case 1:", "case 2:", "case 3:", "break;"]`.
   - **hint**: Cada `case` debe actualizar `energia` y `estado` y cerrar con `break;`.

---

### Unidad 3: Funciones, alcance y preprocesador (`funciones-y-alcance-c`)

#### Lección U3-L01: Declaración, prototipos y definición de funciones

- **Código**: `U3-L01`
- **Título**: Declaración, prototipos y definición de funciones
- **previousTitles**: `["Definir y llamar una función", "Definiciones de Subrutina", "Devolver un resultado desde una función", "Cargas Útiles de Retorno", "Pasar argumentos por valor", "Paso por Valor"]`
- **Duración estimada**: 20 min
- **xpReward**: 25
- **Prerequisito**: Examen de la Unidad 2

**Objetivo pedagógico y Contexto práctico**:
Declarar prototipos de funciones antes de `main`, definir funciones con retorno tipado o `void` y comprender el mecanismo de **paso por valor** en C11. En programas modulares de cualquier tamaño, los prototipos permiten organizar la lectura de arriba hacia abajo (`main` primero, implementaciones debajo) mientras el compilador valida estrictamente la cantidad y los tipos de argumentos.

**Teoría detallada**:
En C, el compilador lee el archivo de arriba hacia abajo. Si `main` llama a una función `calcular_area` definida más abajo, el compilador necesita conocer antes su **prototipo** (firma sin cuerpo terminado en `;`):

```c
int calcular_area(int ancho, int alto);
```

Una **definición** aporta el bloque de código `{ ... }`. Si la función realiza una acción sin devolver dato alguno, su tipo de retorno es `void` y sus parámetros vacíos se declaran como `(void)` para evitar ambigüedades en C11. Si devuelve un valor (por ejemplo `int` o `double`), toda ruta de ejecución debe terminar en `return expresion;`.

Por defecto, C siempre pasa los argumentos **por valor**: la función recibe una **copia** independiente de cada argumento en su propio marco de ejecución. Modificar el parámetro dentro de la función no altera la variable original del llamador.

**Comparación / Errores comunes**:
- Llamar a una función definida más abajo sin haber declarado su prototipo provoca error o advertencia de declaración implícita en C11.
- Declarar `void f()` en lugar de `void f(void)` significa en C11 "número no especificado de argumentos", mientras `void f(void)` prohíbe expresamente pasar argumentos.
- Esperar que `x = 99;` dentro de `void cambiar(int x)` cambie la variable `n` pasada desde `main` es un malentendido clásico del paso por valor.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Prototipo**: `int doble(int n);` antes de `main` informa firma y retorno al compilador.
2. **Paso 2 — Llamada con copia**: Al invocar `doble(k)` con `k = 7`, el parámetro `n` recibe una copia (`7`).
3. **Paso 3 — Retorno**: `return n * 2;` entrega `14` al punto de llamada.
4. **Paso 4 — Original intacto**: Tras retornar `doble(k)`, la variable `k` en `main` sigue valiendo `7`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Prototipos arriba y definiciones debajo de `main`*
```c
#include <stdio.h>

void imprimir_cabecera(void);
int sumar_tres(int a, int b, int c);

int main(void) {
    imprimir_cabecera();
    int total = sumar_tres(4, 7, 9);
    printf("Total: %d\n", total);
    return 0;
}

void imprimir_cabecera(void) {
    printf("=== Reporte ===\n");
}

int sumar_tres(int a, int b, int c) {
    return a + b + c;
}
```
- `expectedOutput`:
```text
=== Reporte ===
Total: 20
```

2. *Demostración del paso por valor*
```c
#include <stdio.h>

void intentar_modificar(int copia) {
    copia += 50;
    printf("Dentro: %d\n", copia);
}

int main(void) {
    int original = 10;
    intentar_modificar(original);
    printf("Fuera: %d\n", original);
    return 0;
}
```
- `expectedOutput`:
```text
Dentro: 60
Fuera: 10
```

**Ejercicios prácticos**:

1. **`c-u3-l1-ex1` — Declarar prototipo y función `void`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir un prototipo `void` y definir su cuerpo después de `main`.
   - **Enunciado**: Declara el prototipo `void saludar_sistema(void);` arriba de `main`, llámalo dentro de `main` y defínelo debajo para imprimir `Sistema listo`.
   - **initialCode**:
```c
#include <stdio.h>

// TODO: declara el prototipo de saludar_sistema

int main(void) {
    saludar_sistema();
    return 0;
}

// TODO: define saludar_sistema debajo de main
```
   - **expectedOutput**: `Sistema listo\n`
   - **Validación**: `mustContain: ["void saludar_sistema(void);", "void saludar_sistema(void) {"]`.
   - **hint**: El prototipo termina en `;` antes de `main`, y la definición lleva llaves `{ printf("Sistema listo\n"); }` debajo.

2. **`c-u3-l1-ex2` — Función con retorno decimal y parámetros múltiples** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Implementar una función que recibe varios argumentos por valor y retorna `double`.
   - **Enunciado**: Escribe el prototipo y la definición de `double area_triangulo(int base, int altura)` usando `(double)(base * altura) / 2.0`. En `main`, imprime `Area: 17.50` para `base = 7`, `altura = 5`.
   - **initialCode**:
```c
#include <stdio.h>

// TODO: prototipo de area_triangulo

int main(void) {
    printf("Area: %.2f\n", area_triangulo(7, 5));
    return 0;
}

// TODO: define area_triangulo
```
   - **expectedOutput**: `Area: 17.50\n`
   - **Validación**: `mustContain: ["double area_triangulo(int base, int altura)", "return"]`.
   - **hint**: `return ((double)base * altura) / 2.0;`.

3. **`c-u3-l1-ex3` — Corregir prototipo incompatible y retorno perdido** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Alinear los tipos de prototipo y definición y devolver el valor calculado en vez de depender del paso por valor.
   - **Enunciado**: El código siguiente tiene un prototipo que no coincide con la definición y asume que `ajustar` modifica `valor` por valor. Corrígelo para que `ajustar` devuelva `x * 3` e imprima `Ajustado: 21`.
   - **initialCode**:
```c
#include <stdio.h>

void ajustar(int x);

int main(void) {
    int valor = 7;
    ajustar(valor);
    printf("Ajustado: %d\n", valor);
    return 0;
}

int ajustar(int x) {
    x = x * 3;
    return x;
}
```
   - **expectedOutput**: `Ajustado: 21\n`
   - **Validación**: `mustContain: ["int ajustar(int x);", "valor = ajustar(valor);"]`.
   - **hint**: Cambia el prototipo a `int ajustar(int x);` y asigna `valor = ajustar(valor);` en `main`.

4. **`c-u3-l1-ex4` — Composición modular de precio final** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar dos funciones cooperantes con prototipos claros.
   - **Enunciado**: Declara y define `int aplicar_descuento(int precio, int desc)` (devuelve `precio - desc`, mínimo `0` si `desc > precio`) y `void mostrar_ticket(int bruto, int neto)` que imprima `Bruto: 120 | Neto: 95`. Llámalas desde `main` con `bruto = 120`, `desc = 25`.
   - **initialCode**:
```c
#include <stdio.h>

// TODO: prototipos de aplicar_descuento y mostrar_ticket

int main(void) {
    int bruto = 120;
    int neto = aplicar_descuento(bruto, 25);
    mostrar_ticket(bruto, neto);
    return 0;
}

// TODO: definiciones
```
   - **expectedOutput**: `Bruto: 120 | Neto: 95\n`
   - **Validación**: `mustContain: ["int aplicar_descuento", "void mostrar_ticket", "if"]`.
   - **hint**: En `aplicar_descuento`, `if (desc >= precio) return 0; return precio - desc;`.

---

#### Lección U3-L02: Alcance local, variables `static` persistentes y duración de almacenamiento

- **Código**: `U3-L02`
- **Título**: Alcance local, variables `static` persistentes y duración de almacenamiento
- **previousTitles**: `["Usar datos locales en una función", "Análisis de la Pila de Llamadas"]`
- **Duración estimada**: 20 min
- **xpReward**: 30
- **Prerequisito**: `U3-L01`

**Objetivo pedagógico y Contexto práctico**:
Distinguir el **alcance** (dónde es visible un identificador) de la **duración de almacenamiento** (cuánto tiempo vive en memoria), aplicando variables automáticas locales, sombreado (*shadowing*) controlado y variables locales `static`. En contadores de llamadas, generadores de identificadores secuenciales o registros de estado encapsulados, `static` permite conservar estado sin exponer variables globales al resto del programa.

**Teoría detallada**:
En C existen dos propiedades distintas para toda variable:
1. **Alcance (*scope*)**: zona del código fuente donde el nombre es visible. Una variable declarada dentro de un bloque `{ ... }` o función tiene **alcance de bloque**; una declarada fuera de toda función tiene **alcance de archivo** (global).
2. **Duración (*storage duration*)**: tiempo durante el cual la variable existe en memoria.
   - **Automática** (por defecto en variables locales): se crea al entrar en el bloque y se destruye automáticamente al salir de él. En la siguiente llamada a la función, vuelve a inicializarse desde cero.
   - **Estática (`static`)**: si declaras `static int contador = 0;` dentro de una función, conserva su **alcance local** (solo esa función puede verla), pero su **duración abarca toda la ejecución del programa**. Además, la inicialización `= 0` se ejecuta **una única vez** antes de arrancar `main`.

También es posible declarar una función o variable global como `static` a nivel de archivo para restringir su visibilidad únicamente a ese archivo fuente (enlace interno).

**Comparación / Errores comunes**:
- Creer que `static int x = 0;` dentro de una función reinicia `x` a `0` en cada llamada: solo lo hace la primera vez.
- Abusar de variables globales cuando una variable local `static` o un parámetro basta, acoplando innecesariamente las funciones.
- Sombrear una variable externa con otra local del mismo nombre dentro de un bloque `if` o `for` hace invisible temporalmente a la externa y confunde la lectura.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Variable automática**: `int temp = 0; temp++;` en cada llamada crea un nuevo `temp` en la pila y lo destruye al retornar.
2. **Paso 2 — Variable local `static`**: `static int llamadas = 0;` vive en memoria estática; su `= 0` ocurre solo una vez.
3. **Paso 3 — Llamadas sucesivas**: Llamar 3 veces a la función produce `1`, `2` y `3` sin exponer `llamadas` fuera.
4. **Paso 4 — Alcance de bloque**: Una variable dentro de `{ int x = 5; }` deja de existir al cerrarse la llave `}`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Contraste entre variable automática y variable local `static`*
```c
#include <stdio.h>

void registrar_evento(void) {
    int local_auto = 0;
    static int acumulado_static = 0;
    local_auto++;
    acumulado_static++;
    printf("auto=%d, static=%d\n", local_auto, acumulado_static);
}

int main(void) {
    registrar_evento();
    registrar_evento();
    registrar_evento();
    return 0;
}
```
- `expectedOutput`:
```text
auto=1, static=1
auto=1, static=2
auto=1, static=3
```

2. *Alcance de bloque interno y preservación de la variable externa*
```c
#include <stdio.h>

int main(void) {
    int nivel = 10;
    {
        int nivel = 99;
        printf("Interno: %d\n", nivel);
    }
    printf("Externo: %d\n", nivel);
    return 0;
}
```
- `expectedOutput`:
```text
Interno: 99
Externo: 10
```

**Ejercicios prácticos**:

1. **`c-u3-l2-ex1` — Generador incremental de IDs con `static`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Mantener un contador persistente dentro de una función mediante `static`.
   - **Enunciado**: Implementa `int siguiente_id(void)` usando una variable `static int id = 100;` que devuelva `101`, `102`, `103` en tres llamadas consecutivas desde `main`. Imprime `101 102 103`.
   - **initialCode**:
```c
#include <stdio.h>

int siguiente_id(void) {
    // TODO: usa static int id = 100
    return 0;
}

int main(void) {
    printf("%d %d %d\n", siguiente_id(), siguiente_id(), siguiente_id());
    return 0;
}
```
   - **expectedOutput**: `101 102 103\n`
   - **Validación**: `mustContain: ["static int"]`, `mustNotContain: ["int id = 100;"]` global.
   - **hint**: Declara `static int id = 100; id++; return id;`. Recuerda que los argumentos de `printf` pueden evaluarse en distinto orden en C si llamas tres veces en la misma sentencia; mejor guárdalos en `int a = siguiente_id(); int b = siguiente_id(); int c = siguiente_id();` antes de `printf`! (Nota: usa variables separadas `a`, `b`, `c` en `main` para garantizar orden determinista).

2. **`c-u3-l2-ex2` — Acumulador con reinicio opcional** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar estado `static` local con un parámetro de control.
   - **Enunciado**: Escribe `int acumular(int delta, int reiniciar)`. Si `reiniciar != 0`, pone el acumulador `static` en `0`; luego suma `delta` y devuelve el total. Desde `main`, llama secuencialmente con `(10, 0)`, `(5, 0)` y `(4, 1)` guardando cada retorno e imprimiendo `10 15 4`.
   - **initialCode**:
```c
#include <stdio.h>

int acumular(int delta, int reiniciar) {
    // TODO: estado static y lógica de reinicio
    return 0;
}

int main(void) {
    int r1 = acumular(10, 0);
    int r2 = acumular(5, 0);
    int r3 = acumular(4, 1);
    printf("%d %d %d\n", r1, r2, r3);
    return 0;
}
```
   - **expectedOutput**: `10 15 4\n`
   - **Validación**: `mustContain: ["static int", "if (reiniciar"]`.
   - **hint**: `static int total = 0; if (reiniciar != 0) total = 0; total += delta; return total;`.

3. **`c-u3-l2-ex3` — Eliminar sombreado accidental y persistencia faltante** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar una variable automática que debería ser `static` y un sombreado dentro de un `if`.
   - **Enunciado**: La función `contar_pares` intenta contar cuántos valores pares ha recibido entre llamadas, pero declara `cuenta` sin `static` y además la sombrea dentro del `if`. Corrígela para que imprima `Pares: 2`.
   - **initialCode**:
```c
#include <stdio.h>

int contar_pares(int n) {
    int cuenta = 0;
    if (n % 2 == 0) {
        int cuenta = 1;
        (void)cuenta;
    }
    return cuenta;
}

int main(void) {
    contar_pares(4);
    contar_pares(7);
    int total = contar_pares(8);
    printf("Pares: %d\n", total);
    return 0;
}
```
   - **expectedOutput**: `Pares: 2\n`
   - **Validación**: `mustContain: ["static int cuenta = 0;", "cuenta++;"]`.
   - **hint**: Cambia `int cuenta = 0;` a `static int cuenta = 0;` y reemplaza el bloque del `if` por `cuenta++;`.

4. **`c-u3-l2-ex4` — Promedio móvil de las dos últimas muestras** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Encapsular memoria histórica mínima entre llamadas con variables `static` locales.
   - **Enunciado**: Implementa `int suma_dos_ultimos(int actual)` usando `static int previo = 0;` de modo que sume `previo + actual`, actualice `previo = actual` y devuelva la suma. Prueba con `5`, `10` y `20` guardados en `s1`, `s2`, `s3` e imprime `5 15 30`.
   - **initialCode**:
```c
#include <stdio.h>

int suma_dos_ultimos(int actual) {
    // TODO: guarda previo en static y calcula previo + actual
    return 0;
}

int main(void) {
    int s1 = suma_dos_ultimos(5);
    int s2 = suma_dos_ultimos(10);
    int s3 = suma_dos_ultimos(20);
    printf("%d %d %d\n", s1, s2, s3);
    return 0;
}
```
   - **expectedOutput**: `5 15 30\n`
   - **Validación**: `mustContain: ["static int previo"]`.
   - **hint**: `static int previo = 0; int resultado = previo + actual; previo = actual; return resultado;`.

---

#### Lección U3-L03: Recursividad en pila de llamadas

- **Código**: `U3-L03`
- **Título**: Recursividad en pila de llamadas
- **previousTitles**: `["Calcular factorial con una función", "Subrutina de Suma de Comprobación"]`
- **Duración estimada**: 25 min
- **xpReward**: 35
- **Prerequisito**: `U3-L02`

**Objetivo pedagógico y Contexto práctico**:
Diseñar funciones recursivas correctas con **caso base obligatorio** y **caso recursivo convergente**, trazando cómo se apilan y desapilan los marcos de llamada (*call stack*). La recursividad expresa de forma natural algoritmos sobre árboles, búsqueda binaria, división de problemas y cálculo matemático discreto sin recurrir a pilas manuales.

**Teoría detallada**:
Una función es **recursiva** cuando se llama a sí misma para resolver un subproblema más pequeño. Cada invocación crea un nuevo marco en la **pila de llamadas** (*call stack*) con su propia copia de los parámetros y variables locales.

Toda función recursiva segura exige dos reglas:
1. **Caso base**: condición que detiene las llamadas devolviendo directamente una respuesta conocida (por ejemplo, `if (n <= 1) return 1;` en factorial).
2. **Progreso hacia el caso base**: cada llamada recursiva debe acercar los argumentos hacia el caso base (por ejemplo `n - 1` o `n / 10`).

Cuando se alcanza el caso base, la pila comienza a **desapilarse**: cada marco recibe el resultado del nivel inferior, completa su cálculo pendiente y retorna hacia su llamador hasta regresar a `main`. En contraste, omitir el caso base o no acercarse a él provoca recursión infinita y un desbordamiento de pila (*stack overflow*).

**Comparación / Errores comunes**:
- Olvidar el caso base (`n == 0` o `n <= 1`) provoca desbordamiento de pila.
- Usar `factorial(5)` recursivo sobre valores negativos sin proteger `if (n <= 1)` genera recursión infinita (`-1, -2, -3...`).
- Para recorridos lineales enormes (por ejemplo `n = 1 000 000`), un bucle iterativo consume $O(1)$ de pila frente a $O(n)$ marcos en recursividad.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Bajada (`factorial(3)`)**: Apila `factorial(3)` → espera `3 * factorial(2)`.
2. **Paso 2 — Segunda llamada**: Apila `factorial(2)` → espera `2 * factorial(1)`.
3. **Paso 3 — Caso base**: `factorial(1)` retorna `1` inmediatamente sin crear otro marco.
4. **Paso 4 — Desapilado**: `factorial(2)` devuelve `2 * 1 = 2`; `factorial(3)` devuelve `3 * 2 = 6`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Factorial recursivo con caso base seguro para `0` y `1`*
```c
#include <stdio.h>

int factorial(int n) {
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

int main(void) {
    printf("0! = %d\n", factorial(0));
    printf("5! = %d\n", factorial(5));
    return 0;
}
```
- `expectedOutput`:
```text
0! = 1
5! = 120
```

2. *Suma de dígitos mediante división entera y módulo*
```c
#include <stdio.h>

int sumar_digitos(int n) {
    if (n < 10) {
        return n;
    }
    return (n % 10) + sumar_digitos(n / 10);
}

int main(void) {
    printf("Suma(4729): %d\n", sumar_digitos(4729));
    return 0;
}
```
- `expectedOutput`:
```text
Suma(4729): 22
```

**Ejercicios prácticos**:

1. **`c-u3-l3-ex1` — Suma acumulada de `1` a `n`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir una función recursiva lineal con caso base `n <= 0`.
   - **Enunciado**: Completa `int suma_hasta(int n)` de forma recursiva para devolver `1 + 2 + ... + n` (y `0` si `n <= 0`). Con `n = 6` debe imprimir `21`.
   - **initialCode**:
```c
#include <stdio.h>

int suma_hasta(int n) {
    // TODO: caso base y llamada recursiva
    return 0;
}

int main(void) {
    printf("%d\n", suma_hasta(6));
    return 0;
}
```
   - **expectedOutput**: `21\n`
   - **Validación**: `mustContain: ["suma_hasta(n - 1)", "if (n <= 0)"]`.
   - **hint**: `if (n <= 0) return 0; return n + suma_hasta(n - 1);`.

2. **`c-u3-l3-ex2` — Potencia entera sin `<math.h>`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Implementar exponenciación entera recursiva (`base^exp`) usando solo aritmética entera.
   - **Enunciado**: Implementa `int potencia(int base, int exp)` recursivamente para `exp >= 0` (`exp == 0` retorna `1`). Imprime `2^5 = 32`.
   - **initialCode**:
```c
#include <stdio.h>

int potencia(int base, int exp) {
    // TODO: caso base exp == 0 y paso recursivo
    return 1;
}

int main(void) {
    printf("2^5 = %d\n", potencia(2, 5));
    return 0;
}
```
   - **expectedOutput**: `2^5 = 32\n`
   - **Validación**: `mustContain: ["potencia(base, exp - 1)"]`, `mustNotContain: ["<math.h>", "pow("]`.
   - **hint**: `if (exp <= 0) return 1; return base * potencia(base, exp - 1);`.

3. **`c-u3-l3-ex3` — Reparar caso base ausente y traza inversa** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Evitar recursión infinita colocando el caso base antes de la llamada y elegir orden pre-orden o post-orden.
   - **Enunciado**: La función `cuenta_atras(int n)` no tiene condición de parada segura y desbordaría la pila. Corrígela para que si `n <= 0` retorne de inmediato, imprima `n` y llame con `n - 1`, logrando `4 3 2 1 ` para `n = 4`.
   - **initialCode**:
```c
#include <stdio.h>

void cuenta_atras(int n) {
    printf("%d ", n);
    cuenta_atras(n - 1);
}

int main(void) {
    cuenta_atras(4);
    printf("\n");
    return 0;
}
```
   - **expectedOutput**: `4 3 2 1 \n`
   - **Validación**: `mustContain: ["if (n <= 0) return;", "cuenta_atras(n - 1);"]`.
   - **hint**: Añade `if (n <= 0) return;` como primera línea dentro de `cuenta_atras`.

4. **`c-u3-l3-ex4` — Máximo común divisor (algoritmo de Euclides)** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Modelar recursividad convergente mediante operador `%`.
   - **Enunciado**: Implementa `int mcd(int a, int b)` recursivamente: si `b == 0`, retorna `a`; en caso contrario retorna `mcd(b, a % b)`. Prueba con `(48, 18)` y `(35, 10)` e imprime `MCD1: 6 | MCD2: 5`.
   - **initialCode**:
```c
#include <stdio.h>

int mcd(int a, int b) {
    // TODO: Euclides recursivo
    return 0;
}

int main(void) {
    printf("MCD1: %d | MCD2: %d\n", mcd(48, 18), mcd(35, 10));
    return 0;
}
```
   - **expectedOutput**: `MCD1: 6 | MCD2: 5\n`
   - **Validación**: `mustContain: ["if (b == 0) return a;", "mcd(b, a % b)"]`.
   - **hint**: Exactamente dos líneas: `if (b == 0) return a; return mcd(b, a % b);`.

---

#### Lección U3-L04: Preprocesador, `#define`, macros seguras y guardas `#ifndef`

- **Código**: `U3-L04`
- **Título**: Preprocesador, `#define`, macros seguras y guardas `#ifndef`
- **previousTitles**: `[]`
- **Duración estimada**: 20 min
- **xpReward**: 30
- **Prerequisito**: `U3-L03`

**Objetivo pedagógico y Contexto práctico**:
Utilizar directivas del preprocesador (`#define`, `#ifdef`, `#ifndef`, `#endif`) para definir constantes simbólicas, escribir macros tipo función protegidas con paréntesis sin efectos colaterales y comprender las guardas de inclusión que evitan definiciones duplicadas en cabeceras `.h`.

**Teoría detallada**:
Antes de que el compilador analice la sintaxis de C, el **preprocesador** realiza sustituciones textuales según las directivas que comienzan con `#`:
- `#define MAX_ITEMS 16`: sustituye cada aparición del identificador `MAX_ITEMS` por `16` (no lleva `;` al final).
- **Macros tipo función**: `#define CUADRADO(x) ((x) * (x))`. Como la expansión es puramente textual, si escribes `#define CUADRADO(x) x * x`, entonces `CUADRADO(2 + 3)` se expande a `2 + 3 * 2 + 3 = 11` en lugar de `25`. Por eso es obligatorio envolver **cada parámetro** y **toda la expresión** entre paréntesis: `((x) * (x))`.
- **Compilación condicional y guardas (`#ifndef` / `#define` / `#endif`)**: permiten incluir un bloque solo si un símbolo aún no fue definido. En archivos de cabecera `.h`, este patrón impide que incluir dos veces el mismo archivo duplique declaraciones de tipos o prototipos.

Además, recuerda evitar pasar expresiones con `++` (como `CUADRADO(i++)`) a una macro porque el argumento se evalúa varias veces al expandirse; en esos casos, una función real es mucho más segura.

**Comparación / Errores comunes**:
- Añadir `;` al final de `#define LIMITE 10;` rompe expresiones como `int a[LIMITE];` porque se expande a `int a[10;];`.
- Omitir paréntesis en `#define DOBLE(x) (x + x)` frente a `10 * DOBLE(3)` produce `10 * (3 + 3)` si tiene externos, pero sin externos (`x + x`) produciría `10 * 3 + 3 = 33` en vez de `60`.
- Pasar `x++` a una macro `#define MAX(a,b) ((a)>(b)?(a):(b))` incrementa dos veces el operando mayor.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Sustitución textual**: `#define TASA 3` reemplaza `TASA` antes de compilar.
2. **Paso 2 — Trampa sin paréntesis**: `MUL(1+2, 4)` con `a * b` se expande como `1+2 * 4 = 9`.
3. **Paso 3 — Macro blindada**: Con `((a) * (b))` se expande a `((1+2) * (4)) = 12`.
4. **Paso 4 — Guarda `#ifndef`**: La primera vez `MI_CABECERA_H` no existe → entra y la define; la segunda vez ya existe → salta el bloque.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Constantes simbólicas y macro segura con paréntesis completos*
```c
#include <stdio.h>

#define FACTOR_BASE 10
#define DOBLE_SUMA(a, b) (((a) + (b)) * 2)

int main(void) {
    int resultado = FACTOR_BASE + DOBLE_SUMA(2 + 1, 4);
    printf("Resultado: %d\n", resultado);
    return 0;
}
```
- `expectedOutput`:
```text
Resultado: 24
```

2. *Compilación condicional y simulación de guarda `#ifndef`*
```c
#include <stdio.h>

#ifndef MODO_CONFIG_H
#define MODO_CONFIG_H
#define VERSION_API 2
#endif

#ifndef MODO_CONFIG_H
#define VERSION_API 999
#endif

int main(void) {
    printf("Version: %d\n", VERSION_API);
    return 0;
}
```
- `expectedOutput`:
```text
Version: 2
```

**Ejercicios prácticos**:

1. **`c-u3-l4-ex1` — Constante simbólica con `#define`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Definir constantes sin punto y coma usando `#define`.
   - **Enunciado**: Define `#define MAX_CONEXIONES 8` y `#define PUERTO_BASE 8000`, luego imprime `Max: 8 | Puerto: 8008` usando `PUERTO_BASE + MAX_CONEXIONES`.
   - **initialCode**:
```c
#include <stdio.h>

// TODO: define MAX_CONEXIONES y PUERTO_BASE

int main(void) {
    printf("Max: %d | Puerto: %d\n", MAX_CONEXIONES, PUERTO_BASE + MAX_CONEXIONES);
    return 0;
}
```
   - **expectedOutput**: `Max: 8 | Puerto: 8008\n`
   - **Validación**: `mustContain: ["#define MAX_CONEXIONES 8", "#define PUERTO_BASE 8000"]`, `mustNotContain: ["8000;"]`.
   - **hint**: Escribe `#define MAX_CONEXIONES 8` sin signo `=` ni `;`.

2. **`c-u3-l4-ex2` — Macro `CLAMP_MIN` segura con paréntesis** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Escribir una macro condicional completamente parentizada.
   - **Enunciado**: Crea la macro `#define MINIMO(a, b) (((a) < (b)) ? (a) : (b))` y úsala en `main` con `MINIMO(4 + 5, 3 * 2)` y `100 / MINIMO(2 + 3, 8)` para imprimir `M1: 6 | M2: 20`.
   - **initialCode**:
```c
#include <stdio.h>

// TODO: define la macro MINIMO(a, b) con paréntesis seguros

int main(void) {
    int m1 = MINIMO(4 + 5, 3 * 2);
    int m2 = 100 / MINIMO(2 + 3, 8);
    printf("M1: %d | M2: %d\n", m1, m2);
    return 0;
}
```
   - **expectedOutput**: `M1: 6 | M2: 20\n`
   - **Validación**: `mustContain: ["#define MINIMO(a, b)", "((a) < (b))"]`.
   - **hint**: Asegúrate de rodear tanto `(a)` y `(b)` como toda la expresión ternaria externa con `(...)`.

3. **`c-u3-l4-ex3` — Reparar macro rota por falta de paréntesis y punto y coma** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar errores de sustitución textual del preprocesador.
   - **Enunciado**: La macro `ESCALAR(x)` carece de paréntesis y tiene un `;` en `#define BASE`. Corrígela para que `20 + ESCALAR(2 + 3)` dé `45` (`20 + 5 * 5`).
   - **initialCode**:
```c
#include <stdio.h>

#define BASE 5;
#define ESCALAR(x) x * BASE

int main(void) {
    int total = 20 + ESCALAR(2 + 3);
    printf("Total: %d\n", total);
    return 0;
}
```
   - **expectedOutput**: `Total: 45\n`
   - **Validación**: `mustContain: ["#define BASE 5", "((x) * (BASE))"]`.
   - **hint**: Quita el `;` de `BASE` y envuelve `#define ESCALAR(x) ((x) * (BASE))`.

4. **`c-u3-l4-ex4` — Guarda `#ifndef` y conmutador de diagnóstico** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar guardas `#ifndef` / `#define` / `#endif` y compilación condicional `#ifdef` / `#else`.
   - **Enunciado**: Protege la definición `#define LIMITE_BUF 64` con una guarda `#ifndef LIMITE_H` ... `#endif`. Además define `#define MODO_ESTRICTO` y usa `#ifdef MODO_ESTRICTO` para imprimir `Estricto: 64` (o `Normal: 64` en el `#else`).
   - **initialCode**:
```c
#include <stdio.h>

// TODO: guarda LIMITE_H con LIMITE_BUF 64 y define MODO_ESTRICTO

int main(void) {
    // TODO: usa #ifdef MODO_ESTRICTO / #else / #endif
    return 0;
}
```
   - **expectedOutput**: `Estricto: 64\n`
   - **Validación**: `mustContain: ["#ifndef LIMITE_H", "#define LIMITE_BUF 64", "#ifdef MODO_ESTRICTO", "#endif"]`.
   - **hint**: Coloca `#ifndef LIMITE_H` / `#define LIMITE_H` / `#define LIMITE_BUF 64` / `#endif` antes de `main`.

---

#### Examen de la Unidad 3: Funciones, alcance y preprocesador

- **XP por aprobación**: 60 XP
- **Propósito**: Validar el dominio de prototipos, paso por valor, almacenamiento `static`, recursividad y directivas del preprocesador para desbloquear la Unidad 4.

##### Parte 1 — Teoría

1. **`c-u3-q1`** *(Tema: Prototipos en C11)*
   - **Enunciado**: ¿Por qué conviene escribir `int iniciar(void);` en lugar de `int iniciar();` en C11?
   - **Opciones**:
     - `A`: Porque `void` indica explícitamente cero parámetros y permite al compilador rechazar llamadas con argumentos por error.
     - `B`: Porque `void` hace que la función sea recursiva.
     - `C`: Porque `int iniciar();` no puede retornar enteros.
     - `D`: Porque `void` vuelve la función `static`.
   - **Respuesta correcta**: `A`
   - **Explicación**: En C11, `(void)` especifica una lista vacía de parámetros, mientras `()` deja el número de parámetros sin especificar.

2. **`c-u3-q2`** *(Tema: Paso por valor)*
   - **Enunciado**: Si `main` pasa `int k = 12;` a `void duplicar(int x) { x *= 2; }`, ¿qué valor tiene `k` al regresar a `main`?
   - **Opciones**:
     - `A`: `24`
     - `B`: `0`
     - `C`: `12`
     - `D`: Indeterminado
   - **Respuesta correcta**: `C`
   - **Explicación**: C pasa los argumentos por valor; `x` es una copia local dentro de `duplicar`, por lo que `k` permanece sin cambios.

3. **`c-u3-q3`** *(Tema: Variables locales `static`)*
   - **Enunciado**: ¿Cuál de estas afirmaciones describe correctamente a `static int n = 0;` declarada dentro de una función?
   - **Opciones**:
     - `A`: Es visible desde cualquier otra función del archivo.
     - `B`: Conserva su valor entre llamadas, pero solo es accesible dentro de esa función.
     - `C`: Se reinicia a `0` cada vez que entra a la función.
     - `D`: Se destruye inmediatamente al terminar la llamada.
   - **Respuesta correcta**: `B`
   - **Explicación**: `static` en una variable local cambia su duración a estática (toda la vida del programa), manteniendo su alcance restringido al bloque donde se declaró.

4. **`c-u3-q4`** *(Tema: Recursividad)*
   - **Enunciado**: ¿Qué dos elementos son indispensables para que una función recursiva termine correctamente?
   - **Opciones**:
     - `A`: Una variable global y un `switch`.
     - `B`: Un bucle `do-while` y `#define`.
     - `C`: Al menos dos llamadas recursivas y un retorno `void`.
     - `D`: Un caso base alcanzable y llamadas recursivas que acerquen los argumentos a ese caso base.
   - **Respuesta correcta**: `D`
   - **Explicación**: Sin caso base o sin reducción hacia él, cada llamada apilaría un nuevo marco hasta agotar la pila.

5. **`c-u3-q5`** *(Tema: Macros del preprocesador)*
   - **Enunciado**: Dada la macro insegura `#define DOBLE(x) x * 2`, ¿qué valor calcula `DOBLE(3 + 4)`?
   - **Opciones**:
     - `A`: `14`
     - `B`: `11`
     - `C`: `10`
     - `D`: `Error de compilación`
   - **Respuesta correcta**: `B`
   - **Explicación**: La expansión textual produce `3 + 4 * 2`, donde la multiplicación tiene prioridad (`3 + 8 = 11`). Con `((x) * 2)` produciría `14`.

##### Parte 2 — Práctica

1. **`c-u3-p1` — Suma recursiva de dígitos y conteo persistente**
   - **Habilidad evaluada**: Integrar prototipos, recursividad con caso base y contador `static`.
   - **Enunciado**: Declara los prototipos y define debajo de `main` dos funciones: `int contar_llamada(void)` (con `static int c = 0;` que incrementa y devuelve `c`) y `int contar_digitos(int n)` recursiva (`if (n < 10) return 1; return 1 + contar_digitos(n / 10);`, asumiendo `n >= 0`). En `main`, llama dos veces a `contar_llamada()` y una a `contar_digitos(9042)` para imprimir `Llamada 2 | Digitos: 4`.
   - **initialCode**:
```c
#include <stdio.h>

// TODO: prototipos

int main(void) {
    contar_llamada();
    int n_llamada = contar_llamada();
    int dig = contar_digitos(9042);
    printf("Llamada %d | Digitos: %d\n", n_llamada, dig);
    return 0;
}

// TODO: definiciones de contar_llamada y contar_digitos
```
   - **expectedOutput**: `Llamada 2 | Digitos: 4\n`
   - **Validación**: `mustContain: ["static int", "contar_digitos(n / 10)"]`.
   - **hint**: Coloca ambos prototipos antes de `main` y recuerda proteger `if (n < 10) return 1;` en `contar_digitos`.

2. **`c-u3-p2` — Macro segura y función validadora con `#ifndef`**
   - **Habilidad evaluada**: Combinar guardas `#ifndef`, macros parentizadas y funciones auxiliares.
   - **Enunciado**: Usa `#ifndef CONFIG_RED_H` / `#define CONFIG_RED_H` / `#endif` para definir `#define UMBRAL 50` y `#define DIFERENCIA(a, b) ((a) - (b))`. Define `int supera_umbral(int x, int y)` que retorne `1` si `DIFERENCIA(x, y) >= UMBRAL` y `0` en caso contrario. Con `x = 120`, `y = 30 + 20`, imprime `Diferencia: 70 | Supera: 1`.
   - **initialCode**:
```c
#include <stdio.h>

// TODO: guarda #ifndef y macros UMBRAL / DIFERENCIA

int supera_umbral(int x, int y) {
    // TODO: retorna 1 o 0
    return 0;
}

int main(void) {
    int d = DIFERENCIA(120, 30 + 20);
    int ok = supera_umbral(120, 30 + 20);
    printf("Diferencia: %d | Supera: %d\n", d, ok);
    return 0;
}
```
   - **expectedOutput**: `Diferencia: 70 | Supera: 1\n`
   - **Validación**: `mustContain: ["#ifndef CONFIG_RED_H", "#define DIFERENCIA(a, b)", "((a) - (b))"]`.
   - **hint**: Gracias a `((a) - (b))`, `DIFERENCIA(120, 30 + 20)` se evalúa como `((120) - (30 + 20)) = 70`.

---

### Unidad 4: Punteros y aritmética de direcciones (`punteros-en-c`)

#### Lección U4-L01: Direcciones de memoria (`&`), punteros (`*`) y puntero nulo seguro (`NULL`)

- **Código**: `U4-L01`
- **Título**: Direcciones de memoria (`&`), punteros (`*`) y puntero nulo seguro (`NULL`)
- **previousTitles**: `["Guardar una dirección en un puntero", "La Matriz de Memoria", "Leer el valor apuntado", "Protocolos de Desreferenciación", "Comprobar un puntero nulo", "El Vector Nulo", "Desreferenciar un puntero", "Suma de Comprobación de Memoria"]`
- **Duración estimada**: 25 min
- **xpReward**: 30
- **Prerequisito**: Examen de la Unidad 3

**Objetivo pedagógico y Contexto práctico**:
Comprender qué almacena un puntero, obtener direcciones mediante `&`, leer o verificar el destino mediante `*` y proteger cualquier acceso comprobando `!= NULL`. Los punteros son la base de la eficiencia en C: permiten referenciar objetos existentes sin copiarlos y construir estructuras dinámicas.

**Teoría detallada**:
Cada variable en memoria ocupa una posición identificable por su dirección. El operador unario **`&`** (*address-of*) obtiene la dirección de una variable (`&edad`). Un **puntero** es una variable cuyo valor no es un número común, sino la dirección de otro objeto de un tipo específico: `int *p = &edad;` declara a `p` como "puntero a `int`" apuntando hacia `edad`.

Para acceder al valor almacenado en la dirección guardada dentro de `p`, aplicamos el operador de **desreferenciación `*`** (`*p`). Observa que `*` aparece en dos contextos distintos: en la *declaración* (`int *p`) indica que `p` es puntero; en una *expresión* (`*p = 20;`) sigue la flecha hasta el objeto apuntado.

Cuando un puntero aún no apunta a ningún objeto válido debe inicializarse en **`NULL`** (`int *p = NULL;`). Desreferenciar un puntero `NULL` o no inicializado provoca comportamiento indefinido y normalmente aborta el programa; por ello, siempre se comprueba `if (p != NULL)` antes de escribir `*p`.

**Comparación / Errores comunes**:
- Declarar `int* a, b;` en C declara a `a` como `int *` pero a `b` como un `int` normal; el `*` se liga al identificador (`int *a, *b;`).
- Desreferenciar un puntero sin inicializar (`int *p; printf("%d", *p);`) o en `NULL` produce fallo de segmentación.
- Confundir `p = &x` (cambia *a dónde apunta* `p`) con `*p = 10` (cambia el *valor guardado* donde apunta `p`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Variable y dirección**: `int dato = 42;` ocupa una celda en memoria; `&dato` es su dirección.
2. **Paso 2 — Enlace del puntero**: `int *ptr = &dato;` guarda la dirección de `dato` dentro de `ptr` (`ptr == &dato` es `1`).
3. **Paso 3 — Desreferencia**: `*ptr` sigue esa dirección y lee `42`.
4. **Paso 4 — Guardia `NULL`**: Si `int *opt = NULL;`, verificar `if (opt != NULL)` impide desreferenciar una dirección inválida.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Enlazar un puntero con `&`, verificar identidad y leer con `*`*
```c
#include <stdio.h>

int main(void) {
    int nodo = 99;
    int *ptr = &nodo;

    printf("Coincide direccion: %d\n", ptr == &nodo);
    printf("Valor via ptr: %d\n", *ptr);
    return 0;
}
```
- `expectedOutput`:
```text
Coincide direccion: 1
Valor via ptr: 99
```

2. *Inicialización en `NULL` y lectura protegida*
```c
#include <stdio.h>

int main(void) {
    int lectura = 75;
    int *ptr = NULL;

    if (ptr == NULL) {
        printf("Sin asignar aun\n");
    }
    ptr = &lectura;
    if (ptr != NULL) {
        printf("Lectura segura: %d\n", *ptr);
    }
    return 0;
}
```
- `expectedOutput`:
```text
Sin asignar aun
Lectura segura: 75
```

**Ejercicios prácticos**:

1. **`c-u4-l1-ex1` — Enlazar un puntero y verificar su destino** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Tomar la dirección con `&`, almacenarla en `int *` y leer con `*`.
   - **Enunciado**: Declara `int codigo = 101;` y un puntero `int *p = &codigo;`. Imprime `Enlazado: 1 | Valor: 101` usando `p == &codigo` y `*p`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int codigo = 101;
    // TODO: declara p apuntando a codigo e imprime p == &codigo y *p
    return 0;
}
```
   - **expectedOutput**: `Enlazado: 1 | Valor: 101\n`
   - **Validación**: `mustContain: ["int *p = &codigo", "*p"]`.
   - **hint**: `printf("Enlazado: %d | Valor: %d\n", p == &codigo, *p);`.

2. **`c-u4-l1-ex2` — Reasignar puntero entre dos variables** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Distinguir entre cambiar el puntero y cambiar el dato apuntado.
   - **Enunciado**: Dadas `int a = 15;` e `int b = 40;`, apunta `int *p = &a;`, imprime `*p`, luego reasigna `p = &b;` y suma `5` a `*p`. Imprime al final `b = 45`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int a = 15, b = 40;
    int *p = &a;
    printf("Primero: %d\n", *p);
    // TODO: reasigna p a b y suma 5 a través de *p
    printf("b = %d\n", b);
    return 0;
}
```
   - **expectedOutput**:
```text
Primero: 15
b = 45
```
   - **Validación**: `mustContain: ["p = &b;", "*p += 5"]`.
   - **hint**: `*p += 5;` modifica `b` una vez que `p` apunta a `&b`.

3. **`c-u4-l1-ex3` — Proteger desreferencia contra `NULL` y declaración múltiple** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir una declaración `int* p, q;` y proteger un puntero potencialmente nulo.
   - **Enunciado**: En el código siguiente, `q` no quedó declarado como puntero y además `p` es `NULL`, por lo que `*p` fallaría. Corrígelo declarando ambos como punteros inicializados en `NULL`, enlaza `q = &dato;` e imprime `q: 88 | p nulo: 1`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int dato = 88;
    int* p = NULL, q = NULL;
    q = &dato;
    printf("q: %d | p nulo: %d\n", *q, p == NULL);
    return 0;
}
```
   - **expectedOutput**: `q: 88 | p nulo: 1\n`
   - **Validación**: `mustContain: ["*p = NULL, *q = NULL", "if (q != NULL)"]`.
   - **hint**: Escribe `int *p = NULL, *q = NULL;` y verifica `if (q != NULL)` antes de imprimir `*q`.

4. **`c-u4-l1-ex4` — Selector condicional de puntero seguro** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Elegir dinámicamente qué variable apunta un puntero y verificar antes de desreferenciar.
   - **Enunciado**: Dadas `int sensor_a = 12;`, `int sensor_b = 28;` e `int modo = 2;`, declara `int *seleccion = NULL;`. Si `modo == 1` apunta a `sensor_a`; si `modo == 2` apunta a `sensor_b`. Luego verifica `if (seleccion != NULL)` para duplicar el valor apuntado e imprimir `Seleccionado: 56`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int sensor_a = 12;
    int sensor_b = 28;
    int modo = 2;
    int *seleccion = NULL;
    // TODO: selecciona el puntero según modo y duplica *seleccion si no es NULL
    return 0;
}
```
   - **expectedOutput**: `Seleccionado: 56\n`
   - **Validación**: `mustContain: ["seleccion = &sensor_a", "seleccion = &sensor_b", "if (seleccion != NULL)"]`.
   - **hint**: Dentro de `if (seleccion != NULL)`, haz `*seleccion *= 2; printf("Seleccionado: %d\n", *seleccion);`.

---

#### Lección U4-L02: Paso por puntero para modificar valores y devolver múltiples resultados

- **Código**: `U4-L02`
- **Título**: Paso por puntero para modificar valores y devolver múltiples resultados
- **previousTitles**: `["Modificar una variable a través de un puntero", "Mutación de Puntero", "Intercambiar valores con punteros", "Intercambio de Direcciones", "Modificar un valor mediante un puntero", "Paso por Referencia"]`
- **Duración estimada**: 25 min
- **xpReward**: 35
- **Prerequisito**: `U4-L01`

**Objetivo pedagógico y Contexto práctico**:
Simular el paso por referencia en C enviando direcciones (`&var`) a funciones con parámetros puntero (`int *p`) para modificar variables del llamador y devolver múltiples resultados simultáneos (junto con un código de estado `bool` o `int`). Es el patrón estándar en bibliotecas de C para funciones como `divmod`, `swap` o analizadores que reportan éxito/fallo y datos de salida.

**Teoría detallada**:
Aunque en C **todos** los argumentos se pasan por valor, podemos pasar como valor **la dirección de una variable**. Cuando `main` invoca `intercambiar(&x, &y)`, la función recibe copias de las direcciones `&x` y `&y`, las cuales siguen apuntando a las variables originales en `main`. Desreferenciar `*a` y `*b` dentro de la función modifica directamente la memoria del llamador.

Este mecanismo resuelve una limitación clásica de `return`: una función en C solo puede retornar un único valor con `return`. Si necesitamos calcular cociente **y** resto a la vez, o devolver un resultado junto con un indicador booleano de si la operación tuvo éxito (por ejemplo división segura), el patrón idiomático es:
- Retornar `bool` o `int` como código de estado (`true` = éxito, `false` = error).
- Escribir los resultados de salida a través de parámetros puntero (`int *cociente, int *resto`), verificando que no sean `NULL`.

**Comparación / Errores comunes**:
- Olvidar `&` en la llamada (`incrementar(x)` cuando espera `int *`) o pasar un `int *` sin desreferenciar dentro (`a = b` en vez de `*a = *b`).
- En un intercambio `swap(int *a, int *b)`, hacer `*a = *b; *b = *a;` sin variable temporal `temp` sobrescribe `*a` y deja ambos iguales.
- No comprobar `if (out == NULL)` en funciones públicas que aceptan punteros de salida opcionales.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Llamada con `&`**: `swap(&a, &b)` copia las direcciones de `a` (10) y `b` (20) a `pa` y `pb`.
2. **Paso 2 — Respaldo temporal**: `int temp = *pa;` guarda `10` de forma segura.
3. **Paso 3 — Escritura indirecta**: `*pa = *pb;` coloca `20` en `a`; `*pb = temp;` coloca `10` en `b`.
4. **Paso 4 — Retorno múltiple**: Una función `bool dividir(int a, int b, int *q, int *r)` retorna `true` y rellena `*q` y `*r`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Intercambio clásico `swap` entre dos enteros*
```c
#include <stdio.h>

void swap(int *a, int *b) {
    if (a == NULL || b == NULL) return;
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 10, y = 25;
    swap(&x, &y);
    printf("x=%d, y=%d\n", x, y);
    return 0;
}
```
- `expectedOutput`:
```text
x=25, y=10
```

2. *Devolver cociente, resto y estado de éxito en una sola función*
```c
#include <stdio.h>
#include <stdbool.h>

bool dividir_seguro(int dividendo, int divisor, int *cociente, int *resto) {
    if (divisor == 0 || cociente == NULL || resto == NULL) {
        return false;
    }
    *cociente = dividendo / divisor;
    *resto = dividendo % divisor;
    return true;
}

int main(void) {
    int q = 0, r = 0;
    if (dividir_seguro(23, 5, &q, &r)) {
        printf("Cociente: %d | Resto: %d\n", q, r);
    }
    return 0;
}
```
- `expectedOutput`:
```text
Cociente: 4 | Resto: 3
```

**Ejercicios prácticos**:

1. **`c-u4-l2-ex1` — Incrementar escudo mediante puntero** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Pasar una dirección con `&` y modificar la variable original desde una función.
   - **Enunciado**: Implementa `void recargar(int *energia, int extra)` para sumar `extra` a `*energia` (si `energia != NULL`). En `main`, parte de `int escudo = 50;`, llama `recargar(&escudo, 30)` e imprime `Escudo: 80`.
   - **initialCode**:
```c
#include <stdio.h>

void recargar(int *energia, int extra) {
    // TODO: suma extra al valor apuntado
}

int main(void) {
    int escudo = 50;
    // TODO: llama a recargar y muestra escudo
    return 0;
}
```
   - **expectedOutput**: `Escudo: 80\n`
   - **Validación**: `mustContain: ["*energia +=", "recargar(&escudo, 30)"]`.
   - **hint**: `if (energia != NULL) { *energia += extra; }`.

2. **`c-u4-l2-ex2` — Ordenar dos valores de menor a mayor** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar comparación condicional con intercambio mediante punteros.
   - **Enunciado**: Implementa `void ordenar_par(int *a, int *b)` para que, si `*a > *b`, intercambie ambos valores. En `main`, ordena `int x = 42, y = 17;` e imprime `17 42`.
   - **initialCode**:
```c
#include <stdio.h>

void ordenar_par(int *a, int *b) {
    // TODO: intercambia solo si *a > *b
}

int main(void) {
    int x = 42, y = 17;
    ordenar_par(&x, &y);
    printf("%d %d\n", x, y);
    return 0;
}
```
   - **expectedOutput**: `17 42\n`
   - **Validación**: `mustContain: ["if (a != NULL && b != NULL && *a > *b)", "int temp"]`.
   - **hint**: Usa una variable temporal `int temp = *a; *a = *b; *b = temp;`.

3. **`c-u4-l2-ex3` — Reparar intercambio sin temporal y error de puntero** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un `swap` defectuoso y una precedencia errónea con `*p++`.
   - **Enunciado**: La función `ajustar_y_limpiar(int *objetivo, int *respaldo)` pretende guardar `*objetivo` en `*respaldo` y luego incrementar en `1` el valor de `*objetivo`, pero `*objetivo++` avanza el puntero en lugar del entero. Corrígela para imprimir `Objetivo: 11 | Respaldo: 10`.
   - **initialCode**:
```c
#include <stdio.h>

void ajustar_y_limpiar(int *objetivo, int *respaldo) {
    *respaldo = *objetivo;
    *objetivo++;
}

int main(void) {
    int a = 10, b = 0;
    ajustar_y_limpiar(&a, &b);
    printf("Objetivo: %d | Respaldo: %d\n", a, b);
    return 0;
}
```
   - **expectedOutput**: `Objetivo: 11 | Respaldo: 10\n`
   - **Validación**: `mustContain: ["(*objetivo)++"]`.
   - **hint**: `++` sufijo tiene mayor precedencia que `*`; escribe `(*objetivo)++;` o `*objetivo += 1;`.

4. **`c-u4-l2-ex4` — Estadísticas de tres números mediante parámetros de salida** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Devolver tres resultados (`min`, `max` y `suma`) a través de punteros de salida.
   - **Enunciado**: Implementa `void analizar_trio(int a, int b, int c, int *min_out, int *max_out, int *suma_out)` para calcular el menor, el mayor y la suma de `a, b, c`. Pruébala con `(14, 5, 29)` e imprime `Min: 5 | Max: 29 | Suma: 48`.
   - **initialCode**:
```c
#include <stdio.h>

void analizar_trio(int a, int b, int c, int *min_out, int *max_out, int *suma_out) {
    // TODO: calcula min, max y suma y escríbelos por puntero
}

int main(void) {
    int mn = 0, mx = 0, sm = 0;
    analizar_trio(14, 5, 29, &mn, &mx, &sm);
    printf("Min: %d | Max: %d | Suma: %d\n", mn, mx, sm);
    return 0;
}
```
   - **expectedOutput**: `Min: 5 | Max: 29 | Suma: 48\n`
   - **Validación**: `mustContain: ["*min_out", "*max_out", "*suma_out"]`.
   - **hint**: Inicializa `int mn = a, mx = a;`, compara con `b` y `c`, y al final asigna `*min_out = mn; *max_out = mx; *suma_out = a + b + c;` tras comprobar `!= NULL`.

---

#### Lección U4-L03: Calificador `const` en punteros y aritmética de punteros

- **Código**: `U4-L03`
- **Título**: Calificador `const` en punteros y aritmética de punteros
- **previousTitles**: `["Relacionar arreglos y punteros", "Aritmética de Punteros"]`
- **Duración estimada**: 25 min
- **xpReward**: 35
- **Prerequisito**: `U4-L02`

**Objetivo pedagógico y Contexto práctico**:
Diferenciar entre puntero a dato constante (`const int *p`) y puntero constante (`int *const p`), y recorrer bloques contiguos mediante aritmética de punteros (`p + i`, `p++`, diferencia `p - base`) manteniéndose estrictamente dentro de los límites válidos.

**Teoría detallada**:
El calificador `const` protege contra modificaciones accidentales y se lee de derecha a izquierda respecto al `*`:
- **`const int *p`** (o `int const *p`): *puntero a entero constante*. Puedes cambiar `p` para que apunte a otra dirección (`p++`), pero **no** puedes modificar `*p` (`*p = 5;` da error de compilación). Es ideal para parámetros de solo lectura.
- **`int *const p`**: *puntero constante a entero*. Siempre apunta a la misma dirección (`p++` falla), pero sí puedes modificar `*p`.
- **`const int *const p`**: ni la dirección ni el dato apuntado pueden cambiarse.

Cuando `p` apunta a un elemento dentro de un arreglo contiguo `arr`, la **aritmética de punteros** escala automáticamente por `sizeof(*p)`: sumar `1` a un `int *` avanza `sizeof(int)` bytes hasta el siguiente `int`, nunca `1` solo byte. Así, `*(p + i)` accede al elemento `i` pasos adelante, y restar dos punteros dentro del mismo arreglo (`q - p`) devuelve cuántos elementos los separan. C11 permite formar el puntero "uno más allá del último elemento" (`arr + n`) únicamente para comparar límites (`p < fin`), pero **prohíbe desreferenciarlo**.

**Comparación / Errores comunes**:
- Creer que `p + 1` avanza siempre 1 byte: avanza `1 * sizeof(*p)` bytes.
- Desreferenciar `arr + n` (el puntero sentinela de fin) o apuntar antes de `arr[0]` produce comportamiento indefinido.
- Olvidar `const` en funciones que solo leen impide pasar datos `const` sin advertencias.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Lectura de `const`**: `const int *p` protege el dato (`*p` solo lectura); `int *const p` fija el puntero.
2. **Paso 2 — Escalado por tipo**: Si `arr` contiene `int` (4 bytes), `arr + 2` salta `2 * 4 = 8` bytes hasta `arr[2]`.
3. **Paso 3 — Diferencia de punteros**: Si `p = &arr[3]` y `base = arr`, entonces `(int)(p - base)` vale `3`.
4. **Paso 4 — Límite *one-past-end***: El bucle `for (const int *p = arr; p < arr + n; p++)` compara con `arr + n` sin desreferenciarlo jamás.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Recorrido de solo lectura con `const int *` y límite `fin = arr + n`*
```c
#include <stdio.h>
#include <stddef.h>

int sumar_solo_lectura(const int *inicio, size_t n) {
    int suma = 0;
    const int *fin = inicio + n;
    for (const int *p = inicio; p < fin; p++) {
        suma += *p;
    }
    return suma;
}

int main(void) {
    int valores[] = {10, 20, 30, 40};
    printf("Suma: %d\n", sumar_solo_lectura(valores, 4));
    return 0;
}
```
- `expectedOutput`:
```text
Suma: 100
```

2. *Distancia determinista entre punteros con `p - base`*
```c
#include <stdio.h>

int main(void) {
    int datos[] = {5, 15, 25, 35, 45};
    const int *base = datos;
    const int *actual = base + 3;

    printf("Valor: %d | Indice: %d\n", *actual, (int)(actual - base));
    return 0;
}
```
- `expectedOutput`:
```text
Valor: 35 | Indice: 3
```

**Ejercicios prácticos**:

1. **`c-u4-l3-ex1` — Consultar elemento con `*(p + i)`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Acceder a elementos de un arreglo mediante desplazamiento de punteros.
   - **Enunciado**: Dado `int arr[] = {100, 200, 300, 400};` y `const int *p = arr;`, imprime el tercer elemento (`300`) usando únicamente aritmética de punteros (`*(p + 2)`).
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int arr[] = {100, 200, 300, 400};
    const int *p = arr;
    // TODO: imprime el tercer elemento con *(p + 2)
    return 0;
}
```
   - **expectedOutput**: `300\n`
   - **Validación**: `mustContain: ["*(p + 2)"]`, `mustNotContain: ["arr[2]", "p[2]"]`.
   - **hint**: `printf("%d\n", *(p + 2));`.

2. **`c-u4-l3-ex2` — Puntero constante para fijar una ranura editable** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `int *const` para garantizar que el puntero no cambie de objetivo mientras sí actualiza el dato.
   - **Enunciado**: Declara `int contador = 4;`, crea `int *const fijo = &contador;` e incrementa `*fijo` en `6`. Imprime `Contador: 10`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int contador = 4;
    // TODO: declara fijo como int *const apuntando a contador y súmale 6
    printf("Contador: %d\n", contador);
    return 0;
}
```
   - **expectedOutput**: `Contador: 10\n`
   - **Validación**: `mustContain: ["int *const fijo = &contador", "*fijo += 6"]`.
   - **hint**: `*fijo += 6;` es válido porque el puntero es `const`, no el `int` al que apunta.

3. **`c-u4-l3-ex3` — Corregir desbordamiento y violación de `const`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un bucle con `<=` que desreferencia `arr + n` y respetar la firma `const int *`.
   - **Enunciado**: La función `contar_positivos` intenta contar elementos `> 0`, pero recorre con `p <= fin` (accediendo fuera del arreglo) y trata de modificar `*p`. Corrígela para imprimir `Positivos: 3`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stddef.h>

int contar_positivos(const int *arr, size_t n) {
    int cuenta = 0;
    const int *fin = arr + n;
    for (const int *p = arr; p <= fin; p++) {
        if (*p > 0) cuenta++;
        if (*p < 0) *p = 0;
    }
    return cuenta;
}

int main(void) {
    int v[] = {-2, 5, 0, 9, 1};
    printf("Positivos: %d\n", contar_positivos(v, 5));
    return 0;
}
```
   - **expectedOutput**: `Positivos: 3\n`
   - **Validación**: `mustContain: ["p < fin"]`, `mustNotContain: ["*p = 0", "p <= fin"]`.
   - **hint**: Cambia `p <= fin` a `p < fin` y elimina la escritura ilegal `*p = 0;`.

4. **`c-u4-l3-ex4` — Buscar objetivo y reportar desplazamiento con `p - arr`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Retornar un `const int *` (o `NULL`) y calcular el índice relativo de forma determinista.
   - **Enunciado**: Implementa `const int *buscar_valor(const int *arr, size_t n, int objetivo)` usando aritmética de punteros (`p < arr + n`). Si halla `objetivo`, retorna `p`; si no, retorna `NULL`. En `main`, busca `25` en `{7, 14, 25, 31}` e imprime `Encontrado en indice: 2`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stddef.h>

const int *buscar_valor(const int *arr, size_t n, int objetivo) {
    // TODO: recorre con punteros y devuelve p o NULL
    return NULL;
}

int main(void) {
    int datos[] = {7, 14, 25, 31};
    const int *hallado = buscar_valor(datos, 4, 25);
    if (hallado != NULL) {
        printf("Encontrado en indice: %d\n", (int)(hallado - datos));
    }
    return 0;
}
```
   - **expectedOutput**: `Encontrado en indice: 2\n`
   - **Validación**: `mustContain: ["const int *p", "p < arr + n", "hallado - datos"]`.
   - **hint**: `for (const int *p = arr; p < arr + n; p++) { if (*p == objetivo) return p; } return NULL;`.

---

#### Lección U4-L04: Punteros a función, *callbacks* y `qsort` básico

- **Código**: `U4-L04`
- **Título**: Punteros a función, *callbacks* y `qsort` básico
- **previousTitles**: `[]`
- **Duración estimada**: 25 min
- **xpReward**: 40
- **Prerequisito**: `U4-L03`

**Objetivo pedagógico y Contexto práctico**:
Declarar punteros a función (`int (*op)(int, int)`), pasar funciones como *callbacks* a algoritmos reutilizables, construir pequeñas tablas de despacho con arreglos de punteros a función y ordenar datos con `qsort` de `<stdlib.h>` escribiendo un comparador seguro sin desbordamientos.

**Teoría detallada**:
En C, las funciones también residen en memoria y tienen dirección. Podemos guardar la dirección de una función en un **puntero a función**, cuya firma debe coincidir exactamente en tipo de retorno y parámetros:

```c
int (*operacion)(int, int) = sumar;
```

Los paréntesis alrededor de `(*operacion)` son obligatorios: sin ellos, `int *operacion(int, int)` declararía una función que devuelve `int *`. Una vez asignado, se invoca directamente como `operacion(3, 4)`. Esto permite:
- **Callbacks**: pasar comportamiento variable a una función genérica (por ejemplo `aplicar(arr, n, transformar)`).
- **Tablas de despacho**: un arreglo de punteros a función (`int (*ops[])(int, int) = {sumar, restar};`) que selecciona la acción por índice sin largos `switch`.
- **`qsort` de `<stdlib.h>`**: ordena cualquier arreglo genérico recibiendo `(base, num_elementos, tam_elemento, comparador)`, donde el comparador tiene firma `int cmp(const void *a, const void *b)`.

Dentro del comparador de `qsort`, debemos convertir los punteros `const void *` al tipo real (`const int *`) y devolver negativo si `*a < *b`, `0` si son iguales y positivo si `*a > *b`. Usar `(va > vb) - (va < vb)` evita desbordamientos por resta `va - vb` cuando hay valores extremos.

**Comparación / Errores comunes**:
- Escribir `int *f(int, int)` en vez de `int (*f)(int, int)` declara una función normal que retorna puntero, no un puntero a función.
- Hacer `return *(const int *)a - *(const int *)b;` en `qsort` puede desbordar si `a` es muy negativo y `b` muy positivo; prefiere `(va > vb) - (va < vb)`.
- Desreferenciar un `void *` directamente (`*a`) no compila en C11 porque `void` no tiene tamaño; siempre castea primero al puntero tipado.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Firma del puntero**: `int (*fn)(int)` apunta a cualquier función que reciba `int` y devuelva `int`.
2. **Paso 2 — Inyección de *callback***: `procesar(dato, fn)` ejecuta `fn(dato)` sin conocer de antemano qué función concreta es.
3. **Paso 3 — Tabla de despacho**: `ops[indice](a, b)` indexa directamente el puntero a función correcto.
4. **Paso 4 — Comparador `qsort`**: `qsort` llama repetidamente a `cmp(&x, &y)` recibiendo `< 0`, `0` o `> 0` para ordenar en sitio.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Callback y tabla de despacho de operaciones*
```c
#include <stdio.h>

int sumar(int a, int b) { return a + b; }
int multiplicar(int a, int b) { return a * b; }

int ejecutar(int a, int b, int (*op)(int, int)) {
    return op(a, b);
}

int main(void) {
    int (*tabla[2])(int, int) = {sumar, multiplicar};
    printf("Suma: %d\n", ejecutar(6, 4, tabla[0]));
    printf("Producto: %d\n", ejecutar(6, 4, tabla[1]));
    return 0;
}
```
- `expectedOutput`:
```text
Suma: 10
Producto: 24
```

2. *Ordenamiento ascendente determinista con `qsort`*
```c
#include <stdio.h>
#include <stdlib.h>

int cmp_asc(const void *a, const void *b) {
    int va = *(const int *)a;
    int vb = *(const int *)b;
    return (va > vb) - (va < vb);
}

int main(void) {
    int nums[] = {30, 5, 18, 12};
    size_t n = sizeof(nums) / sizeof(nums[0]);
    qsort(nums, n, sizeof(nums[0]), cmp_asc);
    for (size_t i = 0; i < n; i++) {
        printf("%d ", nums[i]);
    }
    printf("\n");
    return 0;
}
```
- `expectedOutput`:
```text
5 12 18 30
```

**Ejercicios prácticos**:

1. **`c-u4-l4-ex1` — Declarar e invocar un puntero a función** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar `int (*fn)(int)` y cambiar la función apuntada en tiempo de ejecución.
   - **Enunciado**: Dadas `int doble(int x)` y `int triple(int x)`, declara un puntero `int (*transformar)(int)`. Apúntalo primero a `doble`, luego a `triple` evaluando ambas sobre `5`, e imprime `10 15`.
   - **initialCode**:
```c
#include <stdio.h>

int doble(int x) { return x * 2; }
int triple(int x) { return x * 3; }

int main(void) {
    // TODO: declara el puntero a función y úsalo con doble y triple
    return 0;
}
```
   - **expectedOutput**: `10 15\n`
   - **Validación**: `mustContain: ["(*transformar)(int)", "transformar = doble", "transformar = triple"]`.
   - **hint**: `int (*transformar)(int) = doble; int r1 = transformar(5); transformar = triple; int r2 = transformar(5);`.

2. **`c-u4-l4-ex2` — Transformador genérico con *callback*** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Pasar un puntero a función como parámetro para transformar cada elemento de un arreglo.
   - **Enunciado**: Implementa `void aplicar_a_todos(int *arr, size_t n, int (*fn)(int))` para reemplazar cada `arr[i]` por `fn(arr[i])`. Úsala con `sumar_uno` sobre `{2, 4, 6}` e imprime `3 5 7 `.
   - **initialCode**:
```c
#include <stdio.h>
#include <stddef.h>

int sumar_uno(int x) { return x + 1; }

void aplicar_a_todos(int *arr, size_t n, int (*fn)(int)) {
    // TODO: aplica fn a cada elemento
}

int main(void) {
    int v[] = {2, 4, 6};
    aplicar_a_todos(v, 3, sumar_uno);
    for (size_t i = 0; i < 3; i++) printf("%d ", v[i]);
    printf("\n");
    return 0;
}
```
   - **expectedOutput**: `3 5 7 \n`
   - **Validación**: `mustContain: ["int (*fn)(int)", "arr[i] = fn(arr[i])"]`.
   - **hint**: Verifica `if (arr == NULL || fn == NULL) return;` antes del `for`.

3. **`c-u4-l4-ex3` — Corregir sintaxis del puntero y comparador `qsort` descendente** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir `int *cmp` por `int (*cmp)` y ordenar en orden descendente sin desbordamiento.
   - **Enunciado**: El comparador `cmp_desc` intenta ordenar de mayor a menor usando `qsort`, pero el puntero a función de `main` está mal declarado (`int *comparar(...)`) y la resta desbordaría con `INT_MIN`/`INT_MAX`. Corrígelo para imprimir `40 15 8 -3 `.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

int cmp_desc(const void *a, const void *b) {
    int va = *(const int *)a;
    int vb = *(const int *)b;
    return va - vb;
}

int main(void) {
    int datos[] = {8, 40, -3, 15};
    int *comparar(const void *, const void *) = cmp_desc;
    qsort(datos, 4, sizeof(int), comparar);
    for (int i = 0; i < 4; i++) printf("%d ", datos[i]);
    printf("\n");
    return 0;
}
```
   - **expectedOutput**: `40 15 8 -3 \n`
   - **Validación**: `mustContain: ["(*comparar)(const void *, const void *)", "(vb > va) - (vb < va)"]`.
   - **hint**: Para orden descendente retorna `(vb > va) - (vb < va)` y coloca paréntesis en `(*comparar)`.

4. **`c-u4-l4-ex4` — Despachador de acciones por tabla de punteros** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar arreglo de punteros a función y selección controlada por índice.
   - **Enunciado**: Define tres funciones `int op_suma(int a, int b)`, `int op_resta(int a, int b)` y `int op_max(int a, int b)`. Crea una tabla `int (*acciones[3])(int, int)` con esas tres funciones y ejecuta cada índice válido sobre `(12, 7)` imprimiendo `19 5 12`.
   - **initialCode**:
```c
#include <stdio.h>

int op_suma(int a, int b) { return a + b; }
int op_resta(int a, int b) { return a - b; }
int op_max(int a, int b) { return a > b ? a : b; }

int main(void) {
    // TODO: declara acciones[3] y llama a las tres operaciones con (12, 7)
    return 0;
}
```
   - **expectedOutput**: `19 5 12\n`
   - **Validación**: `mustContain: ["(*acciones[3])(int, int)", "op_suma", "op_resta", "op_max"]`.
   - **hint**: `int (*acciones[3])(int, int) = {op_suma, op_resta, op_max};` y luego `acciones[0](12, 7)`, `acciones[1](12, 7)`, `acciones[2](12, 7)`.

---

#### Examen de la Unidad 4: Punteros y aritmética de direcciones

- **XP por aprobación**: 60 XP
- **Propósito**: Validar el dominio de direcciones, `NULL`, paso por puntero, `const` en punteros, aritmética de direcciones y punteros a función para desbloquear la Unidad 5.

##### Parte 1 — Teoría

1. **`c-u4-q1`** *(Tema: Declaración múltiple de punteros)*
   - **Enunciado**: En la línea `int* a, b;`, ¿de qué tipo es `b` en C11?
   - **Opciones**:
     - `A`: `int *` (puntero a `int`)
     - `B`: `int` (entero normal)
     - `C`: `const int *`
     - `D`: `void *`
   - **Respuesta correcta**: `B`
   - **Explicación**: El asterisco `*` se asocia al declarador individual (`a`), no al tipo base `int`. Para declarar dos punteros debe escribirse `int *a, *b;`.

2. **`c-u4-q2`** *(Tema: Seguridad con `NULL`)*
   - **Enunciado**: ¿Qué debes verificar obligatoriamente antes de ejecutar `*ptr = 10;` cuando `ptr` proviene de un parámetro o búsqueda?
   - **Opciones**:
     - `A`: Que `ptr != NULL`.
     - `B`: Que `sizeof(ptr) == 4`.
     - `C`: Que `*ptr == 0`.
     - `D`: Que `ptr` sea de tipo `void *`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Desreferenciar `NULL` produce comportamiento indefinido; comprobar `ptr != NULL` evita lecturas o escrituras en dirección nula.

3. **`c-u4-q3`** *(Tema: Calificador `const` en punteros)*
   - **Enunciado**: ¿Qué prohíbe el compilador en la declaración `const int *p = &x;`?
   - **Opciones**:
     - `A`: Reasignar `p = &y;`.
     - `B`: Avanzar `p++`.
     - `C`: Modificar el valor apuntado mediante `*p = 20;`.
     - `D`: Leer `*p` dentro de `printf`.
   - **Respuesta correcta**: `C`
   - **Explicación**: `const int *p` es un puntero a entero constante: puedes reasignar hacia dónde apunta `p`, pero no alterar el dato a través de `*p`.

4. **`c-u4-q4`** *(Tema: Aritmética de punteros)*
   - **Enunciado**: Si `int v[] = {10, 20, 30, 40};`, `int *p = v;` y `int *q = v + 3;`, ¿qué vale `(int)(q - p)`?
   - **Opciones**:
     - `A`: `12` (cantidad de bytes)
     - `B`: `40` (valor en `v[3]`)
     - `C`: `4`
     - `D`: `3` (cantidad de elementos de separación)
   - **Respuesta correcta**: `D`
   - **Explicación**: Restar dos punteros del mismo arreglo devuelve el número de elementos (`ptrdiff_t`) entre ambos, no la diferencia en bytes.

5. **`c-u4-q5`** *(Tema: Punteros a función y `qsort`)*
   - **Enunciado**: ¿Por qué en un comparador de `qsort` para enteros se prefiere `return (va > vb) - (va < vb);` frente a `return va - vb;`?
   - **Opciones**:
     - `A`: Porque evita el desbordamiento con signo cuando `va` y `vb` tienen signos opuestos extremos.
     - `B`: Porque `va - vb` solo funciona con `double`.
     - `C`: Porque `qsort` exige únicamente valores `-1`, `0` o `1`.
     - `D`: Porque `(va > vb) - (va < vb)` ordena siempre al revés.
   - **Respuesta correcta**: `A`
   - **Explicación**: La resta `va - vb` puede desbordar un `int` (comportamiento indefinido) si, por ejemplo, `va = INT_MIN` y `vb = 1`; la comparación booleana nunca desborda.

##### Parte 2 — Práctica

1. **`c-u4-p1` — Mínimo y máximo por aritmética de punteros y salida indirecta**
   - **Habilidad evaluada**: Combinar `const int *`, recorrido `p < arr + n` y parámetros de salida por puntero.
   - **Enunciado**: Implementa `bool extremos(const int *arr, size_t n, int *min_out, int *max_out)` que retorne `false` si `arr == NULL || n == 0 || min_out == NULL || max_out == NULL`. Recorre usando `const int *p` desde `arr` hasta `arr + n`, escribe el mínimo y el máximo por puntero y retorna `true`. Pruébala con `{18, -4, 27, 9}` imprimiendo `Min: -4 | Max: 27`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdbool.h>
#include <stddef.h>

bool extremos(const int *arr, size_t n, int *min_out, int *max_out) {
    // TODO: valida punteros/n y recorre con aritmética de punteros
    return false;
}

int main(void) {
    int datos[] = {18, -4, 27, 9};
    int mn = 0, mx = 0;
    if (extremos(datos, 4, &mn, &mx)) {
        printf("Min: %d | Max: %d\n", mn, mx);
    }
    return 0;
}
```
   - **expectedOutput**: `Min: -4 | Max: 27\n`
   - **Validación**: `mustContain: ["const int *p", "arr + n", "*min_out", "*max_out"]`.
   - **hint**: Inicializa `int mn = *arr, mx = *arr;` y recorre `for (const int *p = arr + 1; p < arr + n; p++)`.

2. **`c-u4-p2` — Ordenar con `qsort` y filtrar mediante *callback***
   - **Habilidad evaluada**: Integrar `qsort` seguro con un puntero a función predicado `bool (*pred)(int)`.
   - **Enunciado**: Ordena `{15, 2, 9, 20, 7}` de menor a mayor con `qsort` y luego pásalo a `int contar_si(const int *arr, size_t n, bool (*pred)(int))` usando un predicado `es_mayor_a_8` que devuelva `true` si `x > 8`. Imprime el menor elemento ordenado y la cuenta: `Menor: 2 | Mayores a 8: 3`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

int cmp_asc(const void *a, const void *b) {
    // TODO: comparador seguro
    return 0;
}

bool es_mayor_a_8(int x) { return x > 8; }

int contar_si(const int *arr, size_t n, bool (*pred)(int)) {
    // TODO: cuenta elementos que cumplen pred
    return 0;
}

int main(void) {
    int v[] = {15, 2, 9, 20, 7};
    size_t n = sizeof(v) / sizeof(v[0]);
    qsort(v, n, sizeof(v[0]), cmp_asc);
    printf("Menor: %d | Mayores a 8: %d\n", v[0], contar_si(v, n, es_mayor_a_8));
    return 0;
}
```
   - **expectedOutput**: `Menor: 2 | Mayores a 8: 3\n`
   - **Validación**: `mustContain: ["(va > vb) - (va < vb)", "bool (*pred)(int)", "qsort"]`.
   - **hint**: En `contar_si`, verifica `arr != NULL && pred != NULL` y suma `1` cada vez que `pred(arr[i])` sea verdadero.

---

### Unidad 5: Arreglos y cadenas terminadas en `\0` (`arreglos-y-cadenas-c`)

#### Lección U5-L01: Arreglos contiguos, decaimiento a puntero y paso explícito de longitud (`size_t n`)

- **Código**: `U5-L01`
- **Título**: Arreglos contiguos, decaimiento a puntero y paso explícito de longitud (`size_t n`)
- **previousTitles**: `["Declarar y consultar un arreglo", "Memoria Contigua", "Recorrer un arreglo con for", "Recorrido de Array", "Mantener los accesos dentro del arreglo", "Desbordamiento de Búfer"]`
- **Duración estimada**: 20 min
- **xpReward**: 30
- **Prerequisito**: Examen de la Unidad 4

**Objetivo pedagógico y Contexto práctico**:
Declarar e inicializar arreglos de longitud fija, comprender por qué un arreglo **decae a puntero** al pasarlo a una función (perdiendo su tamaño en `sizeof`) y aplicar la convención obligatoria en C de pasar siempre el par `(const T *arr, size_t n)` para evitar lecturas o escrituras fuera de límites.

**Teoría detallada**:
Un arreglo en C reserva un bloque **contiguo** de memoria para elementos del mismo tipo, indexados desde `0` hasta `n - 1`. Puedes inicializarlo completo (`int a[4] = {10, 20, 30, 40};`), parcial (los elementos faltantes se llenan con `0`: `int b[4] = {1};` deja `{1, 0, 0, 0}`), o dejar que el compilador cuente los elementos (`int c[] = {4, 8, 15};`).

Dentro del mismo ámbito donde el arreglo fue declarado, `sizeof(arr) / sizeof(arr[0])` calcula con exactitud cuántos elementos tiene. Sin embargo, al pasar `arr` como argumento a una función (`void procesar(int arr[])` es idéntico a `void procesar(int *arr)`), el arreglo **decae automáticamente a un puntero** a su primer elemento (`&arr[0]`). Por eso, dentro de la función receptora, `sizeof(arr)` mide el tamaño de un *puntero*, **no** del arreglo completo.

Como C tampoco realiza comprobación automática de límites, toda función que reciba un arreglo debe recibir explícitamente su longitud `size_t n` y recorrer con `for (size_t i = 0; i < n; i++)`.

**Comparación / Errores comunes**:
- Usar `sizeof(arr) / sizeof(arr[0])` dentro de una función cuyo parámetro es `int arr[]` calcula un tamaño erróneo porque `arr` ya decayó a `int *`.
- Acceder a `arr[n]` cuando el arreglo tiene `n` elementos (índices válidos `0 .. n - 1`) invade memoria ajena y provoca comportamiento indefinido.
- Dejar un arreglo local sin inicializar (`int datos[5];`) contiene valores indeterminados.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Disposición contigua**: `int v[4] = {4, 8, 12, 16};` ubica 4 enteros consecutivos con índices `0, 1, 2, 3`.
2. **Paso 2 — Cero implícito en parciales**: `int z[4] = {7};` rellena `z[0]=7` y `z[1]=z[2]=z[3]=0`.
3. **Paso 3 — Decaimiento en llamadas**: En `sumar(v, 4)`, `v` pasa como `&v[0]` (`const int *`), perdiendo la longitud si no se pasa `4`.
4. **Paso 4 — Límite estricto**: `for (size_t i = 0; i < n; i++)` garantiza visitar exactamente `0 .. n - 1`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Cálculo local de longitud y paso explícito de `(arr, n)`*
```c
#include <stdio.h>
#include <stddef.h>

int sumar_elementos(const int *arr, size_t n) {
    int total = 0;
    for (size_t i = 0; i < n; i++) {
        total += arr[i];
    }
    return total;
}

int main(void) {
    int lecturas[] = {4, 8, 15, 16, 23, 42};
    size_t n = sizeof(lecturas) / sizeof(lecturas[0]);
    printf("Elementos: %zu | Suma: %d\n", n, sumar_elementos(lecturas, n));
    return 0;
}
```
- `expectedOutput`:
```text
Elementos: 6 | Suma: 108
```

2. *Inicialización parcial a cero y modificación controlada en sitio*
```c
#include <stdio.h>
#include <stddef.h>

void duplicar_en_sitio(int *arr, size_t n) {
    for (size_t i = 0; i < n; i++) {
        arr[i] *= 2;
    }
}

int main(void) {
    int pesos[5] = {3, 5};
    size_t n = sizeof(pesos) / sizeof(pesos[0]);
    duplicar_en_sitio(pesos, n);
    for (size_t i = 0; i < n; i++) {
        printf("%d ", pesos[i]);
    }
    printf("\n");
    return 0;
}
```
- `expectedOutput`:
```text
6 10 0 0 0
```

**Ejercicios prácticos**:

1. **`c-u5-l1-ex1` — Consultar y actualizar por índice válido** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar un arreglo, leer su segundo elemento y actualizar el último sin salirse de rango.
   - **Enunciado**: Declara `int valores[] = {10, 20, 30};`, cambia el último elemento (`valores[2]`) a `99` e imprime el segundo y el tercero: `20 99`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int valores[] = {10, 20, 30};
    // TODO: actualiza el último elemento a 99 e imprime valores[1] y valores[2]
    return 0;
}
```
   - **expectedOutput**: `20 99\n`
   - **Validación**: `mustContain: ["valores[2] = 99", "valores[1]"]`.
   - **hint**: Los índices válidos de un arreglo de 3 elementos son `0`, `1` y `2`.

2. **`c-u5-l1-ex2` — Función contadora con `(const int *arr, size_t n)`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Pasar un arreglo junto con su tamaño calculado en `main` mediante `sizeof`.
   - **Enunciado**: Implementa `size_t contar_mayores(const int *arr, size_t n, int umbral)` que devuelva cuántos elementos son estrictamente mayores que `umbral`. En `main`, calcula `n` con `sizeof` sobre `{3, 12, 7, 19, 8}` y cuenta los mayores que `8`, imprimiendo `Mayores: 2`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stddef.h>

size_t contar_mayores(const int *arr, size_t n, int umbral) {
    // TODO: recorre 0..n-1 y cuenta > umbral
    return 0;
}

int main(void) {
    int datos[] = {3, 12, 7, 19, 8};
    // TODO: calcula n con sizeof e imprime Mayores: 2
    return 0;
}
```
   - **expectedOutput**: `Mayores: 2\n`
   - **Validación**: `mustContain: ["sizeof(datos) / sizeof(datos[0])", "%zu", "const int *arr"]`.
   - **hint**: Usa `%zu` para imprimir `size_t`.

3. **`c-u5-l1-ex3` — Corregir `sizeof` tras decaimiento y acceso fuera de límite** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reparar el error clásico de medir `sizeof(arr)` dentro de una función receptora y corregir condición `<=`.
   - **Enunciado**: La función `imprimir_ultimo` intenta calcular `n` con `sizeof(arr)` tras el decaimiento y además indexa `arr[n]`. Añádele el parámetro `size_t n`, pasa la longitud desde `main` y corrige el índice para imprimir `Ultimo: 40`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stddef.h>

void imprimir_ultimo(const int arr[]) {
    size_t n = sizeof(arr) / sizeof(arr[0]);
    printf("Ultimo: %d\n", arr[n]);
}

int main(void) {
    int nums[] = {10, 20, 30, 40};
    imprimir_ultimo(nums);
    return 0;
}
```
   - **expectedOutput**: `Ultimo: 40\n`
   - **Validación**: `mustContain: ["size_t n", "arr[n - 1]", "sizeof(nums) / sizeof(nums[0])"]`.
   - **hint**: Cambia la firma a `void imprimir_ultimo(const int *arr, size_t n)` y verifica `if (n > 0) printf("Ultimo: %d\n", arr[n - 1]);`.

4. **`c-u5-l1-ex4` — Invertir un arreglo en sitio** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Modificar un arreglo contiguo mediante dos índices convergentes.
   - **Enunciado**: Implementa `void invertir(int *arr, size_t n)` para invertir el orden de los elementos intercambiando `i` con `n - 1 - i` hasta `n / 2`. Aplica sobre `{1, 2, 3, 4, 5}` e imprime `5 4 3 2 1 `.
   - **initialCode**:
```c
#include <stdio.h>
#include <stddef.h>

void invertir(int *arr, size_t n) {
    // TODO: invierte el arreglo en sitio
}

int main(void) {
    int v[] = {1, 2, 3, 4, 5};
    size_t n = sizeof(v) / sizeof(v[0]);
    invertir(v, n);
    for (size_t i = 0; i < n; i++) printf("%d ", v[i]);
    printf("\n");
    return 0;
}
```
   - **expectedOutput**: `5 4 3 2 1 \n`
   - **Validación**: `mustContain: ["n / 2", "n - 1 - i"]`.
   - **hint**: `for (size_t i = 0; i < n / 2; i++) { int tmp = arr[i]; arr[i] = arr[n - 1 - i]; arr[n - 1 - i] = tmp; }`.

---

#### Lección U5-L02: Cadenas estilo C (`char[]`, terminador nulo `'\0'`, `<ctype.h>`)

- **Código**: `U5-L02`
- **Título**: Cadenas estilo C (`char[]`, terminador nulo `'\0'`, `<ctype.h>`)
- **previousTitles**: `["Representar texto con una cadena de C", "Arrays Terminados en Nulo", "Actualizar un carácter de la cadena", "Descifrado de Código"]`
- **Duración estimada**: 25 min
- **xpReward**: 35
- **Prerequisito**: `U5-L01`

**Objetivo pedagógico y Contexto práctico**:
Comprender que una cadena en C es un arreglo de `char` cerrado obligatoriamente con el byte nulo `'\0'`, distinguir un arreglo mutable (`char s[]`) de un literal inmutable (`const char *s`), e inspeccionar o transformar caracteres de forma segura con `<ctype.h>`.

**Teoría detallada**:
En C no existe un tipo nativo `string`. Una cadena es simplemente una secuencia contigua de `char` que termina en el carácter nulo **`'\0'`** (valor numérico `0`). Así, `"SOS"` ocupa **4 bytes**: `'S'`, `'O'`, `'S'` y `'\0'`. El especificador `%s` de `printf` y todas las funciones de texto recorren desde el primer carácter hasta encontrar `'\0'`.

Es fundamental distinguir dos declaraciones:
- **`char texto[] = "CERO";`**: copia los 5 bytes (`'C','E','R','O','\0'`) a un arreglo local modificable. Puedes cambiar `texto[2] = 'B';`.
- **`const char *texto = "CERO";`**: apunta a un literal de cadena almacenado en memoria de solo lectura. Intentar escribir `texto[0] = 'X';` provoca comportamiento indefinido.

Para clasificar o convertir caracteres individuales existe **`<ctype.h>`** (`isalpha`, `isdigit`, `isspace`, `toupper`, `tolower`). Como `char` puede ser con signo en algunas arquitecturas y valores negativos en funciones de `<ctype.h>` son comportamiento indefinido, en C11 se convierte el carácter a `(unsigned char)c` antes de pasarlo a estas funciones: `toupper((unsigned char)c)`.

**Comparación / Errores comunes**:
- Reservar `char nombre[4] = "Hola";` deja fuera el `'\0'` y convierte el arreglo en no terminado en nulo; necesita al menos `5` bytes (`char nombre[5]`).
- Intentar modificar un literal apuntado por `char *p = "hola"; p[0] = 'H';` puede estrellar el programa; usa `char p[]` si necesitas editarlo.
- Usar `'\0'` (carácter nulo, valor `0`) es distinto de `'0'` (dígito cero ASCII `48`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Disposición en memoria**: `char s[] = "C11";` almacena `['C', '1', '1', '\0']` (4 bytes: `sizeof(s) == 4`).
2. **Paso 2 — Búsqueda del centinela**: `while (s[i] != '\0')` se detiene en el índice `3` sin leer más allá.
3. **Paso 3 — Mutación válida**: En `char s[] = "CEAO";`, `s[2] = 'R';` produce `"CERO"` conservando `'\0'` en `s[4]`.
4. **Paso 4 — Conversión con `<ctype.h>`**: `(char)toupper((unsigned char)s[i])` transforma `'a'` en `'A'` de forma portable.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Recorrido hasta `'\0'` y modificación segura en `char[]`*
```c
#include <stdio.h>

int main(void) {
    char codigo[] = "CEAO";
    codigo[2] = 'R';

    int longitud = 0;
    while (codigo[longitud] != '\0') {
        longitud++;
    }
    printf("Texto: %s | Longitud: %d | Bytes: %zu\n", codigo, longitud, sizeof(codigo));
    return 0;
}
```
- `expectedOutput`:
```text
Texto: CERO | Longitud: 4 | Bytes: 5
```

2. *Clasificación y conversión a mayúsculas con `<ctype.h>`*
```c
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char entrada[] = "nodo7a";
    int digitos = 0;
    for (int i = 0; entrada[i] != '\0'; i++) {
        unsigned char ch = (unsigned char)entrada[i];
        if (isdigit(ch)) {
            digitos++;
        }
        entrada[i] = (char)toupper(ch);
    }
    printf("%s (digitos: %d)\n", entrada, digitos);
    return 0;
}
```
- `expectedOutput`:
```text
NODO7A (digitos: 1)
```

**Ejercicios prácticos**:

1. **`c-u5-l2-ex1` — Construir manualmente una cadena terminada en `'\0'`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Inicializar un arreglo de caracteres explícito con el terminador nulo `'\0'`.
   - **Enunciado**: Declara `char alerta[] = {'O', 'K', '\0'};` e imprime `Estado: OK | Bytes: 3` usando `%s` y `sizeof(alerta)`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    // TODO: declara alerta con 'O', 'K' y '\0' e imprime estado y sizeof
    return 0;
}
```
   - **expectedOutput**: `Estado: OK | Bytes: 3\n`
   - **Validación**: `mustContain: ["'\\0'", "%s", "sizeof(alerta)"]`.
   - **hint**: `printf("Estado: %s | Bytes: %zu\n", alerta, sizeof(alerta));`.

2. **`c-u5-l2-ex2` — Contar vocales y dígitos con `<ctype.h>`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Recorrer hasta `'\0'` clasificando caracteres con `(unsigned char)` y `<ctype.h>`.
   - **Enunciado**: Dada `const char *msg = "Sala 12B";`, recorre hasta `'\0'` y cuenta cuántas letras (`isalpha`) y cuántos dígitos (`isdigit`) contiene. Imprime `Letras: 5 | Digitos: 2`.
   - **initialCode**:
```c
#include <stdio.h>
#include <ctype.h>

int main(void) {
    const char *msg = "Sala 12B";
    int letras = 0, digitos = 0;
    // TODO: cuenta letras y dígitos usando <ctype.h>
    printf("Letras: %d | Digitos: %d\n", letras, digitos);
    return 0;
}
```
   - **expectedOutput**: `Letras: 5 | Digitos: 2\n`
   - **Validación**: `mustContain: ["isalpha((unsigned char)", "isdigit((unsigned char)"]`.
   - **hint**: En cada vuelta del `for (int i = 0; msg[i] != '\0'; i++)`, evalúa `unsigned char c = (unsigned char)msg[i];`.

3. **`c-u5-l2-ex3` — Corregir cadena mutable y terminador faltante** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Cambiar un literal inmutable a `char[]` y añadir `'\0'` tras construir caracteres manualmente.
   - **Enunciado**: El código siguiente intenta copiar `'C'`, `'1'`, `'1'` en `buf` y reemplazar `'C'` por `'c'` usando `tolower`, pero declara `buf` de solo 3 bytes sin `'\0'` ni conversión `(unsigned char)`. Corrígelo para imprimir `c11`.
   - **initialCode**:
```c
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char buf[3];
    buf[0] = 'C';
    buf[1] = '1';
    buf[2] = '1';
    buf[0] = (char)tolower(buf[0]);
    printf("%s\n", buf);
    return 0;
}
```
   - **expectedOutput**: `c11\n`
   - **Validación**: `mustContain: ["char buf[4]", "buf[3] = '\\0'", "(unsigned char)"]`.
   - **hint**: Amplía a `char buf[4];` y coloca `buf[3] = '\0';` antes de llamar a `printf("%s\n", buf);`.

4. **`c-u5-l2-ex4` — Normalizador *camel/snake* a mayúsculas sin espacios** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Transformar caracteres in situ en `char[]` manteniendo `'\0'`.
   - **Enunciado**: Escribe `void normalizar_codigo(char *s)` que recorra `s` hasta `'\0'`: si `isspace((unsigned char)s[i])` es verdadero, sustitúyelo por `'_'`; en otro caso, conviértelo a mayúscula con `toupper((unsigned char)s[i])`. Pruébala sobre `char etiqueta[] = "red local 1";` e imprime `RED_LOCAL_1`.
   - **initialCode**:
```c
#include <stdio.h>
#include <ctype.h>

void normalizar_codigo(char *s) {
    // TODO: transforma espacios en '_' y letras con toupper
}

int main(void) {
    char etiqueta[] = "red local 1";
    normalizar_codigo(etiqueta);
    printf("%s\n", etiqueta);
    return 0;
}
```
   - **expectedOutput**: `RED_LOCAL_1\n`
   - **Validación**: `mustContain: ["isspace((unsigned char)", "toupper((unsigned char)", "'_'"]`.
   - **hint**: Comprueba `if (s == NULL) return;` y usa `for (int i = 0; s[i] != '\0'; i++)`.

---

#### Lección U5-L03: Manipulación segura con `<string.h>` y `snprintf`

- **Código**: `U5-L03`
- **Título**: Manipulación segura con `<string.h>` y `snprintf`
- **previousTitles**: `[]`
- **Duración estimada**: 25 min
- **xpReward**: 40
- **Prerequisito**: `U5-L02`

**Objetivo pedagógico y Contexto práctico**:
Operar sobre cadenas con `<string.h>` (`strlen`, `strcmp`, `strncpy` con terminación explícita `'\0'`) y formatear o concatenar texto de forma acotada mediante `snprintf`, evitando funciones inseguras sin límite de búfer como `gets`, `strcpy` o `sprintf`.

**Teoría detallada**:
La cabecera `<string.h>` ofrece utilidades esenciales que exigen especial atención a la memoria:
- **`strlen(s)`**: devuelve un `size_t` con la longitud lógica sin contar el `'\0'` final (imprime con `%zu`).
- **`strcmp(a, b)`**: compara lexicográficamente dos cadenas. **Nunca** compares cadenas con `a == b`, porque `==` compara sus *direcciones de memoria*, no su contenido. `strcmp(a, b) == 0` indica igualdad exacta; `< 0` que `a` va antes que `b`; `> 0` que `a` va después.
- **Copia acotada (`strncpy` + `'\0'` manual)**: `strncpy(dst, src, cap - 1)` copia como máximo `cap - 1` caracteres, pero **no garantiza escribir `'\0'` si `src` alcanza o supera `cap - 1`**. Por eso es regla obligatoria escribir `dst[cap - 1] = '\0';` inmediatamente después.
- **`snprintf(dst, sizeof(dst), formato, ...)`** (en `<stdio.h>`): es la herramienta más segura y versátil en C11 para construir o concatenar cadenas. Siempre respeta `sizeof(dst)` y garantiza el terminador `'\0'` (si `sizeof(dst) > 0`), evitando desbordamientos de búfer que sí ocurren con `sprintf` o `strcat`.

**Comparación / Errores comunes**:
- Comparar cadenas con `if (clave == "admin")`: compara punteros en lugar de caracteres; usa `strcmp(clave, "admin") == 0`.
- Usar `strncpy(dst, src, sizeof(dst))` sin forzar `dst[sizeof(dst) - 1] = '\0'`: si `src` es más largo, `dst` queda sin terminador nulo.
- Usar `strcpy` o `sprintf` con entradas de tamaño variable abre vulnerabilidades de desbordamiento de búfer (*buffer overflow*).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `strlen` vs. `sizeof`**: Para `char s[10] = "hola";`, `strlen(s)` vale `4`, mientras `sizeof(s)` vale `10`.
2. **Paso 2 — `strcmp`**: `strcmp("alfa", "alfa")` devuelve `0` (iguales); `a == b` compararía direcciones.
3. **Paso 3 — `strncpy` blindado**: En `char dst[5]`, `strncpy(dst, "abcdef", 4); dst[4] = '\0';` produce `"abcd"` sin desbordar.
4. **Paso 4 — `snprintf`**: `snprintf(buf, sizeof(buf), "%s-%d", "nodo", 12)` trunca limpiamente si excede `sizeof(buf)` y siempre pone `'\0'`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Longitud, comparación con `strcmp` y copia acotada con `strncpy`*
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *origen = "Arquitectura";
    char corto[7];

    strncpy(corto, origen, sizeof(corto) - 1);
    corto[sizeof(corto) - 1] = '\0';

    printf("Copia: %s (len=%zu)\n", corto, strlen(corto));
    printf("Es igual a 'Arquit': %d\n", strcmp(corto, "Arquit") == 0);
    return 0;
}
```
- `expectedOutput`:
```text
Copia: Arquit (len=6)
Es igual a 'Arquit': 1
```

2. *Construcción segura de texto con `snprintf`*
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char salida[16];
    int escritos = snprintf(salida, sizeof(salida), "%s:%d", "Puerto", 8080);
    printf("Salida: %s | Len: %zu | Requeridos: %d\n", salida, strlen(salida), escritos);
    return 0;
}
```
- `expectedOutput`:
```text
Salida: Puerto:8080 | Len: 11 | Requeridos: 11
```

**Ejercicios prácticos**:

1. **`c-u5-l3-ex1` — Comparar comando con `strcmp` y medir con `strlen`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Comparar contenido de cadenas con `strcmp` y medir su longitud con `strlen`.
   - **Enunciado**: Dadas `const char *cmd = "iniciar";` y `const char *esperado = "iniciar";`, verifica igualdad con `strcmp` y muestra `Coincide: 1 | Largo: 7`.
   - **initialCode**:
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *cmd = "iniciar";
    const char *esperado = "iniciar";
    // TODO: usa strcmp y strlen
    return 0;
}
```
   - **expectedOutput**: `Coincide: 1 | Largo: 7\n`
   - **Validación**: `mustContain: ["strcmp(", "strlen(", "%zu"]`.
   - **hint**: `int ok = (strcmp(cmd, esperado) == 0); size_t len = strlen(cmd);`.

2. **`c-u5-l3-ex2` — Copia truncada segura con `strncpy` + `'\0'`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Copiar una cadena larga en un búfer pequeño garantizando terminación nula.
   - **Enunciado**: Copia `"Microcontrolador"` dentro de `char alias[6];` usando `strncpy` y asignando explícitamente el terminador `'\0'` en la última posición. Imprime `Alias: Micro`.
   - **initialCode**:
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *nombre = "Microcontrolador";
    char alias[6];
    // TODO: copia de forma segura en alias y garantiza '\0'
    printf("Alias: %s\n", alias);
    return 0;
}
```
   - **expectedOutput**: `Alias: Micro\n`
   - **Validación**: `mustContain: ["strncpy(", "sizeof(alias) - 1", "'\\0'"]`, `mustNotContain: ["strcpy("]`.
   - **hint**: `strncpy(alias, nombre, sizeof(alias) - 1); alias[sizeof(alias) - 1] = '\0';`.

3. **`c-u5-l3-ex3` — Reemplazar comparación de punteros y `sprintf` inseguro** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir `==` entre cadenas y reemplazar `sprintf` por `snprintf`.
   - **Enunciado**: El código compara `rol == "admin"` (comparando direcciones) y usa `sprintf` sin tamaño máximo en un búfer de 12 bytes. Corrígelo usando `strcmp` y `snprintf` para que imprima `OK:admin-42`.
   - **initialCode**:
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char rol[10] = "admin";
    char etiqueta[12];
    if (rol == "admin") {
        sprintf(etiqueta, "OK:%s-%d", rol, 42);
    } else {
        sprintf(etiqueta, "NO");
    }
    printf("%s\n", etiqueta);
    return 0;
}
```
   - **expectedOutput**: `OK:admin-42\n`
   - **Validación**: `mustContain: ["strcmp(rol, \"admin\") == 0", "snprintf(etiqueta, sizeof(etiqueta)"]`, `mustNotContain: ["sprintf("]`.
   - **hint**: Usa `strcmp(rol, "admin") == 0` en el `if` y `snprintf(etiqueta, sizeof(etiqueta), ...)` en ambas ramas.

4. **`c-u5-l3-ex4` — Constructor de ruta truncado y detección de truncamiento** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Usar el valor de retorno de `snprintf` para detectar si un texto cupo completo en el búfer.
   - **Enunciado**: En `char buf[10];`, formatea `"/api/%s/%d"` con `"users"` y `123` usando `snprintf`. Si el retorno `n >= (int)sizeof(buf)` imprime `Truncado: /api/user`; si cabe completo imprime `Completo: ...`. Para `"/api/users/123"` (14 chars en búfer de 10), imprime exactamente `Truncado: /api/user`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    char buf[10];
    // TODO: usa snprintf y verifica si n >= (int)sizeof(buf)
    return 0;
}
```
   - **expectedOutput**: `Truncado: /api/user\n`
   - **Validación**: `mustContain: ["snprintf(buf, sizeof(buf)", "sizeof(buf)"]`.
   - **hint**: `int n = snprintf(buf, sizeof(buf), "/api/%s/%d", "users", 123); if (n >= (int)sizeof(buf)) printf("Truncado: %s\n", buf); else printf("Completo: %s\n", buf);`.

---

#### Lección U5-L04: Matrices bidimensionales (`int m[FILAS][COLS]`) y recorrido por filas

- **Código**: `U5-L04`
- **Título**: Matrices bidimensionales (`int m[FILAS][COLS]`) y recorrido por filas
- **previousTitles**: `[]`
- **Duración estimada**: 25 min
- **xpReward**: 40
- **Prerequisito**: `U5-L03`

**Objetivo pedagógico y Contexto práctico**:
Declarar e inicializar matrices bidimensionales (`int m[FILAS][COLS]`), comprender su disposición contigua por filas (*row-major order*), recorrerlas mediante bucles anidados eficientes y pasarlas a funciones especificando el ancho fijo de columnas (`int m[][COLS]`). En tablas de calificaciones, mapas de cuadrícula y matrices de transformación entera, respetar el orden de filas aprovecha la localidad de caché.

**Teoría detallada**:
En C, una matriz bidimensional `int m[2][3]` es un arreglo de `2` filas, donde cada fila es un arreglo contiguo de `3` enteros. Todos sus `2 * 3 = 6` elementos viven de forma **contigua por filas** (*row-major*): primero `m[0][0], m[0][1], m[0][2]`, e inmediatamente después `m[1][0], m[1][1], m[1][2]`.

Para calcular la dirección de `m[fila][col]`, el compilador necesita conocer obligatoriamente el **número de columnas (`COLS`)**. Por eso, al pasar una matriz 2D a una función debes especificar todas las dimensiones excepto, opcionalmente, la primera:

```c
#define COLS 3
int sumar_matriz(size_t filas, const int m[][COLS]);
```

Recorrer primero por filas (`for (f ...)` externo) y luego por columnas (`for (c ...)` interno) lee direcciones consecutivas en memoria, logrando el mejor rendimiento de caché y un código claro para sumar filas, buscar máximos o transponer tablas.

**Comparación / Errores comunes**:
- Intentar declarar un parámetro `int m[][]` sin especificar el tamaño de columnas produce error de compilación porque `m[f][c]` no puede calcular el salto por fila.
- Pasar `int **p` esperando que sea compatible con `int m[2][3]`: un arreglo 2D contiguo **no** es un arreglo de punteros (`int **`); tienen disposiciones en memoria incompatibles.
- Invertir los índices `m[col][fila]` en una matriz rectangular (`2x3`) accede fuera de los límites.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Disposición *row-major***: `m[2][3] = {{1,2,3}, {4,5,6}}` ocupa `[1, 2, 3, 4, 5, 6]` en línea recta.
2. **Paso 2 — Salto por fila**: Avanzar de `m[0][0]` a `m[1][0]` salta `COLS` enteros (`3 * sizeof(int)`).
3. **Paso 3 — Firma de función**: `void mostrar(size_t filas, const int m[][3])` conoce `COLS = 3` para indexar `m[f][c]`.
4. **Paso 4 — Bucles anidados**: El bucle externo fija la fila `f`; el interno recorre columnas `c = 0 .. COLS - 1`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Recorrido por filas e impresión tabular*
```c
#include <stdio.h>
#include <stddef.h>

#define COLS 3

void imprimir_matriz(size_t filas, const int m[][COLS]) {
    for (size_t f = 0; f < filas; f++) {
        for (size_t c = 0; c < COLS; c++) {
            printf("%d ", m[f][c]);
        }
        printf("\n");
    }
}

int main(void) {
    int tabla[2][COLS] = {
        {10, 20, 30},
        {40, 50, 60}
    };
    imprimir_matriz(2, tabla);
    return 0;
}
```
- `expectedOutput`:
```text
10 20 30
40 50 60
```

2. *Suma total de cada fila y diagonal principal*
```c
#include <stdio.h>
#include <stddef.h>

#define N 3

int suma_diagonal(const int m[N][N]) {
    int suma = 0;
    for (size_t i = 0; i < N; i++) {
        suma += m[i][i];
    }
    return suma;
}

int main(void) {
    int grid[N][N] = {
        {2, 0, 1},
        {4, 5, 6},
        {7, 8, 9}
    };
    printf("Diagonal: %d\n", suma_diagonal(grid));
    return 0;
}
```
- `expectedOutput`:
```text
Diagonal: 16
```

**Ejercicios prácticos**:

1. **`c-u5-l4-ex1` — Consultar e imprimir un tablero `2x3`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar una matriz `2x3` y acceder a una celda `[fila][col]`.
   - **Enunciado**: Declara `int m[2][3] = {{1, 2, 3}, {4, 5, 6}};`, actualiza la esquina inferior derecha (`m[1][2]`) a `9` e imprime `Centro: 2 | Esquina: 9`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int m[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };
    // TODO: actualiza m[1][2] a 9 e imprime m[0][1] y m[1][2]
    return 0;
}
```
   - **expectedOutput**: `Centro: 2 | Esquina: 9\n`
   - **Validación**: `mustContain: ["m[1][2] = 9", "m[0][1]"]`.
   - **hint**: Recuerda que el primer índice es la fila (`0` o `1`) y el segundo la columna (`0..2`).

2. **`c-u5-l4-ex2` — Suma por filas en función receptora** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Pasar una matriz `m[][COLS]` a una función y sumar cada fila por separado.
   - **Enunciado**: Define `#define COLS 3` e implementa `void imprimir_sumas_filas(size_t filas, const int m[][COLS])` que imprima la suma de cada fila separada por espacio. Con `{{2, 4, 6}, {1, 3, 5}}` debe imprimir `12 9 `.
   - **initialCode**:
```c
#include <stdio.h>
#include <stddef.h>

#define COLS 3

void imprimir_sumas_filas(size_t filas, const int m[][COLS]) {
    // TODO: suma cada fila e imprímela seguida de espacio
}

int main(void) {
    int tabla[2][COLS] = {{2, 4, 6}, {1, 3, 5}};
    imprimir_sumas_filas(2, tabla);
    printf("\n");
    return 0;
}
```
   - **expectedOutput**: `12 9 \n`
   - **Validación**: `mustContain: ["const int m[][COLS]", "for (size_t f"]`.
   - **hint**: Reinicia `int suma = 0;` al inicio de cada fila dentro del bucle externo.

3. **`c-u5-l4-ex3` — Reparar firma de parámetro 2D e índices invertidos** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un parámetro inválido `int m[][]` e índices `[c][f]` en una matriz rectangular `2x4`.
   - **Enunciado**: El código falla al compilar porque falta el número de columnas en la firma de `buscar_max` y además indexa `m[c][f]`. Corrígelo para imprimir `Max: 18`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stddef.h>

#define COLS 4

int buscar_max(size_t filas, const int m[][]) {
    int mx = m[0][0];
    for (size_t f = 0; f < filas; f++) {
        for (size_t c = 0; c < COLS; c++) {
            if (m[c][f] > mx) mx = m[c][f];
        }
    }
    return mx;
}

int main(void) {
    int datos[2][COLS] = {{3, 18, 7, 1}, {9, 4, 12, 5}};
    printf("Max: %d\n", buscar_max(2, datos));
    return 0;
}
```
   - **expectedOutput**: `Max: 18\n`
   - **Validación**: `mustContain: ["const int m[][COLS]", "m[f][c]"]`.
   - **hint**: Coloca `COLS` en el segundo corchete (`m[][COLS]`) y usa `m[f][c]`.

4. **`c-u5-l4-ex4` — Transponer una matriz `2x3` en una `3x2`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Escribir una transformación matricial entre dimensiones `FILAS x COLS` y `COLS x FILAS`.
   - **Enunciado**: Dada `int orig[2][3] = {{1, 2, 3}, {4, 5, 6}};`, calcula su transpuesta `int trans[3][2]` tal que `trans[c][f] = orig[f][c]`, y luego imprime la fila `1` de `trans` (`trans[1][0]` y `trans[1][1]`): `2 5`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    int orig[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int trans[3][2];
    // TODO: transpone orig en trans e imprime trans[1][0] y trans[1][1]
    return 0;
}
```
   - **expectedOutput**: `2 5\n`
   - **Validación**: `mustContain: ["trans[c][f] = orig[f][c]", "trans[1][0]", "trans[1][1]"]`.
   - **hint**: Recorre `f` de `0` a `1` y `c` de `0` a `2` asignando `trans[c][f] = orig[f][c];`.

---

#### Lección U5-L05: Memoria cruda (`memcpy`, `memmove`, `memset`) y punteros genéricos `void*`

- **Código**: `U5-L05`
- **Título**: Memoria cruda (`memcpy`, `memmove`, `memset`) y punteros genéricos `void*`
- **previousTitles**: `[]`
- **Duración estimada**: 25 min
- **xpReward**: 45
- **Prerequisito**: `U5-L04`

**Objetivo pedagógico y Contexto práctico**:
Copiar, desplazar e inicializar bloques de bytes contiguos mediante `memcpy`, `memmove` y `memset` de `<string.h>`, y escribir utilidades agnósticas al tipo usando punteros genéricos `void*`, `const void*` y tamaños explícitos en bytes (`size_t`). En implementaciones de contenedores genéricos, inserción/desplazamiento dentro de arreglos y limpieza de búferes antes de serializar, operar directamente sobre memoria cruda evita duplicar código por cada tipo de dato.

**Teoría detallada**:
Las funciones de memoria en `<string.h>` trabajan con bytes brutos sin depender del terminador `'\0'`:
- **`memset(void *dst, int byte_val, size_t nbytes)`**: escribe `(unsigned char)byte_val` en cada uno de los primeros `nbytes` bytes desde `dst`. Es ideal para poner un bloque entero en `0` (`memset(arr, 0, sizeof arr)`) o rellenar un bloque de `char` con un carácter repetido.
- **`memcpy(void *restrict dst, const void *restrict src, size_t nbytes)`**: copia `nbytes` bytes de `src` hacia `dst`. El calificador `restrict` indica al compilador que ambas regiones **no pueden solaparse**; si `src` y `dst` comparten memoria, el comportamiento es indefinido.
- **`memmove(void *dst, const void *src, size_t nbytes)`**: copia `nbytes` bytes garantizando resultado correcto **incluso cuando origen y destino se solapan** (por ejemplo, al desplazar elementos dentro de un mismo arreglo para abrir hueco o compactar).
- **Punteros genéricos `void*` y `const void*`**: cualquier puntero a objeto (`int*`, `double*`, `char*`) se convierte implícitamente a `void*` (o `const void*` si es de solo lectura). Sin embargo, C11 **no permite** desreferenciar un `void*` (`*p`) ni sumarle enteros (`p + 1`) porque carece de tamaño asociado. Para recorrer o intercambiar bytes de forma estándar y portable se convierte a `unsigned char *` (o `const unsigned char *`).

Recuerda siempre pasar **bytes totales** (`n_elementos * sizeof(elemento)`), nunca solo el conteo de elementos.

**Comparación / Errores comunes**:
- Usar `memcpy` cuando origen y destino pertenecen al mismo arreglo y se solapan (ej. `memcpy(&a[1], &a[0], 3 * sizeof(int))`): comportamiento indefinido; usa `memmove`.
- Pasar `n` elementos en lugar de `n * sizeof(int)` a `memcpy`/`memmove`/`memset`, copiando apenas una fracción del bloque.
- Llamar `memset(arr, 1, sizeof arr)` sobre `int arr[4]` esperando obtener `{1, 1, 1, 1}`: `memset` rellena **cada byte** con `0x01`, generando `0x01010101` en cada entero (`0` sí produce enteros cero porque todos los bytes valen `0x00`).
- Intentar hacer aritmética sobre `void*` directamente (`vp + i`); convierte primero a `(unsigned char *)vp` o `(const unsigned char *)vp`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Relleno por byte (`memset`)**: `memset(sello, '*', 4); sello[4] = '\0';` rellena 4 bytes seguidos con `'*'` y cierra la cadena.
2. **Paso 2 — Copia disjunta (`memcpy`)**: `memcpy(dst, src, sizeof src)` transfiere bloques separados sin solapamiento a máxima velocidad.
3. **Paso 3 — Desplazamiento solapado (`memmove`)**: `memmove(&dst[1], &dst[0], 3 * sizeof(int))` mueve 3 enteros una posición a la derecha sin corromper los bytes por leer.
4. **Paso 4 — Algoritmo genérico con `void*`**: `intercambiar_bytes(void *a, void *b, size_t nbytes)` usa `unsigned char *pa = a; unsigned char *pb = b;` para intercambiar `int`, `double` o estructuras byte a byte.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Inicialización con `memset`, copia con `memcpy` y desplazamiento seguro con `memmove`*
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char sello[5];
    memset(sello, '*', 4);
    sello[4] = '\0';

    int src[4] = {10, 20, 30, 40};
    int dst[4];
    memset(dst, 0, sizeof dst);
    memcpy(dst, src, sizeof src);

    memmove(&dst[1], &dst[0], 3 * sizeof(int));
    dst[0] = 5;

    printf("Sello: %s | Desplazado: %d %d %d %d\n", sello, dst[0], dst[1], dst[2], dst[3]);
    return 0;
}
```
- `expectedOutput`:
```text
Sello: **** | Desplazado: 5 10 20 30
```

2. *Intercambio genérico de memoria mediante `void*` y `unsigned char*`*
```c
#include <stdio.h>
#include <stddef.h>

void intercambiar_bytes(void *a, void *b, size_t nbytes) {
    unsigned char *pa = a;
    unsigned char *pb = b;
    for (size_t i = 0; i < nbytes; i++) {
        unsigned char tmp = pa[i];
        pa[i] = pb[i];
        pb[i] = tmp;
    }
}

int main(void) {
    int x = 12, y = 99;
    double p = 2.5, q = 7.5;
    intercambiar_bytes(&x, &y, sizeof x);
    intercambiar_bytes(&p, &q, sizeof p);
    printf("Int: %d %d | Double: %.1f %.1f\n", x, y, p, q);
    return 0;
}
```
- `expectedOutput`:
```text
Int: 99 12 | Double: 7.5 2.5
```

**Ejercicios prácticos**:

1. **`c-u5-l5-ex1` — Limpiar búfer numérico y rellenar barra con `memset`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Aplicar `memset` por byte para poner a cero un arreglo de `uint8_t` y rellenar una cadena acotada.
   - **Enunciado**: Declara `uint8_t buffer[6];` y `char barra[5];`. Usa `memset` para inicializar `buffer` completo a `0` y rellenar los primeros `4` bytes de `barra` con `'#'` (asignando `barra[4] = '\0';`). Imprime `Barra: #### | Cero: 0`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>
#include <string.h>

int main(void) {
    uint8_t buffer[6];
    char barra[5];
    // TODO: usa memset para buffer y barra, recuerda el '\0' final en barra
    printf("Barra: %s | Cero: %u\n", barra, buffer[5]);
    return 0;
}
```
   - **expectedOutput**: `Barra: #### | Cero: 0\n`
   - **Validación**: `mustContain: ["memset(buffer", "memset(barra", "'\\0'"]`.
   - **hint**: `memset(buffer, 0, sizeof buffer); memset(barra, '#', 4); barra[4] = '\0';`.

2. **`c-u5-l5-ex2` — Copia de subarreglo disjunto con `memcpy` y `sizeof`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Calcular exactamente el tamaño en bytes (`k * sizeof(int)`) al copiar una porción de un arreglo con `memcpy`.
   - **Enunciado**: Dado `int origen[5] = {10, 20, 30, 40, 50};`, copia los `3` elementos centrales (`20, 30, 40`) desde `&origen[1]` hacia `int destino[3];` usando `memcpy`. Imprime `Copiados: 20 30 40`.
   - **initialCode**:
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    int origen[5] = {10, 20, 30, 40, 50};
    int destino[3];
    // TODO: copia 3 enteros desde &origen[1] hacia destino con memcpy
    printf("Copiados: %d %d %d\n", destino[0], destino[1], destino[2]);
    return 0;
}
```
   - **expectedOutput**: `Copiados: 20 30 40\n`
   - **Validación**: `mustContain: ["memcpy(", "sizeof(int)"]`.
   - **hint**: `memcpy(destino, &origen[1], 3 * sizeof(int));`.

3. **`c-u5-l5-ex3` — Corregir `memcpy` solapado y tamaño en bytes** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Sustituir `memcpy` prohibido en regiones solapadas por `memmove` e incluir `sizeof(int)`.
   - **Enunciado**: El siguiente código intenta desplazar `4` elementos de `arr` una posición a la derecha para insertar `99` en `arr[0]`, pero comete dos errores graves: usa `memcpy` sobre regiones solapadas y pasa `4` en lugar de `4 * sizeof(int)`. Corrígelo para imprimir `99 10 20 30 40`.
   - **initialCode**:
```c
#include <stdio.h>
#include <string.h>

int main(void) {
    int arr[5] = {10, 20, 30, 40, 0};
    memcpy(&arr[1], &arr[0], 4);
    arr[0] = 99;
    printf("%d %d %d %d %d\n", arr[0], arr[1], arr[2], arr[3], arr[4]);
    return 0;
}
```
   - **expectedOutput**: `99 10 20 30 40\n`
   - **Validación**: `mustContain: ["memmove(", "sizeof(int)"]`, `mustNotContain: ["memcpy("]`.
   - **hint**: Reemplaza `memcpy(&arr[1], &arr[0], 4);` por `memmove(&arr[1], &arr[0], 4 * sizeof(int));`.

4. **`c-u5-l5-ex4` — Comparador genérico de bloques con `const void*`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Convertir `const void*` a `const unsigned char*` para inspeccionar y comparar `nbytes` bytes de cualquier arreglo.
   - **Enunciado**: Implementa `bool bloques_iguales(const void *a, const void *b, size_t nbytes)` comparando byte a byte mediante punteros `const unsigned char *`. En `main`, compara `u` con `v` (iguales) y `u` con `w` (distintos) e imprime `UV:1 UW:0`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdbool.h>
#include <stddef.h>

bool bloques_iguales(const void *a, const void *b, size_t nbytes) {
    // TODO: convierte a const unsigned char * y compara byte a byte
    return false;
}

int main(void) {
    int u[3] = {4, 8, 15};
    int v[3] = {4, 8, 15};
    int w[3] = {4, 9, 15};
    printf("UV:%d UW:%d\n", bloques_iguales(u, v, sizeof u), bloques_iguales(u, w, sizeof u));
    return 0;
}
```
   - **expectedOutput**: `UV:1 UW:0\n`
   - **Validación**: `mustContain: ["const unsigned char *", "for (size_t i"]`.
   - **hint**: Declara `const unsigned char *pa = a; const unsigned char *pb = b;`, recorre `i < nbytes` y retorna `false` si `pa[i] != pb[i]`.

---

#### Examen de la Unidad 5: Arreglos y cadenas terminadas en `\0`

- **XP por aprobación**: 60 XP
- **Prerequisito**: `U5-L05`
- **Propósito**: Validar el dominio de arreglos contiguos, decaimiento a puntero, cadenas con `'\0'`, `<ctype.h>`, `<string.h>`, `snprintf`, matrices 2D y memoria cruda (`memcpy`, `memmove`, `memset`, `void*`) para desbloquear la Unidad 6.

##### Parte 1 — Teoría

1. **`c-u5-q1`** *(Tema: Decaimiento a puntero)*
   - **Enunciado**: ¿Por qué falla `sizeof(arr) / sizeof(arr[0])` cuando se ejecuta dentro de `void f(int arr[])`?
   - **Opciones**:
     - `A`: Porque `sizeof` no puede usarse dentro de funciones auxiliares.
     - `B`: Porque el parámetro `arr` decae a `int *`, midiendo el tamaño de un puntero y no el del arreglo completo.
     - `C`: Porque `arr[0]` siempre vale `0`.
     - `D`: Porque los arreglos en C no son contiguos.
   - **Respuesta correcta**: `B`
   - **Explicación**: Un parámetro arreglo se ajusta a puntero (`int *`), por lo que la longitud `size_t n` debe pasarse siempre como argumento explícito.

2. **`c-u5-q2`** *(Tema: Terminador nulo en cadenas)*
   - **Enunciado**: ¿Cuántos bytes ocupa en memoria la declaración `char s[] = "C11";`?
   - **Opciones**:
     - `A`: `3` bytes
     - `B`: `2` bytes
     - `C`: `4` bytes (los 3 caracteres más el byte nulo `'\0'`)
     - `D`: `8` bytes
   - **Respuesta correcta**: `C`
   - **Explicación**: Todo literal de cadena incluye automáticamente el terminador `'\0'` al final, sumando un byte adicional.

3. **`c-u5-q3`** *(Tema: Comparación y `<ctype.h>`)*
   - **Enunciado**: ¿Cuál es la forma correcta de comprobar si dos cadenas `a` y `b` contienen el mismo texto, y por qué se castea a `(unsigned char)` en `<ctype.h>`?
   - **Opciones**:
     - `A`: `a == b`; el cast evita que `tolower` devuelva un puntero.
     - `B`: `strcmp(a, b) == 0`; el cast evita comportamiento indefinido si `char` tiene signo negativo.
     - `C`: `strlen(a) == strlen(b)`; el cast obliga a usar ASCII de 16 bits.
     - `D`: `strncpy(a, b, 1) == 0`; el cast elimina el `'\0'`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `strcmp` compara carácter a carácter devolviendo `0` si coinciden; las funciones de `<ctype.h>` requieren valores representables como `unsigned char` o `EOF`.

4. **`c-u5-q4`** *(Tema: Seguridad en `<string.h>` y `snprintf`)*
   - **Enunciado**: ¿Qué precaución extra exige `strncpy(dst, src, sizeof(dst) - 1)` que `snprintf(dst, sizeof(dst), "%s", src)` ya resuelve automáticamente?
   - **Opciones**:
     - `A`: `strncpy` no garantiza escribir `'\0'` si `src` alcanza el límite, así que debe asignarse `dst[sizeof(dst) - 1] = '\0'`.
     - `B`: `strncpy` invierte la cadena copiada.
     - `C`: `snprintf` solo acepta enteros.
     - `D`: `strncpy` libera la memoria automáticamente.
   - **Respuesta correcta**: `A`
   - **Explicación**: `strncpy` no termina en nulo cuando trunca; `snprintf` garantiza la terminación en `'\0'` cuando el tamaño del destino es mayor que cero.

5. **`c-u5-q5`** *(Tema: Matrices bidimensionales)*
   - **Enunciado**: Al pasar `int m[3][4]` a una función, ¿qué firma es válida en C11?
   - **Opciones**:
     - `A`: `void leer(int m[][])`
     - `B`: `void leer(int **m)`
     - `C`: `void leer(size_t filas, const int m[][4])`
     - `D`: `void leer(const int m[3][])`
   - **Respuesta correcta**: `C`
   - **Explicación**: Para calcular el desplazamiento `fila * COLS + col`, el compilador necesita conocer el tamaño de las columnas (`4`).

6. **`c-u5-q6`** *(Tema: Memoria cruda, solapamiento y `void*`)*
   - **Enunciado**: ¿Qué función garantiza una copia correcta cuando origen y destino se solapan en el mismo arreglo, y qué regla aplica sobre `void*` en C11?
   - **Opciones**:
     - `A`: `memcpy`; `void*` permite sumar `1` para avanzar un entero completo.
     - `B`: `memset`; `void*` solo puede recibir arreglos `char`.
     - `C`: `strcpy`; `void*` se desreferencia directamente con `*p`.
     - `D`: `memmove`; `void*` no puede desreferenciarse ni hacer aritmética directamente sin convertir a un tipo completo como `unsigned char*`.
   - **Respuesta correcta**: `D`
   - **Explicación**: `memcpy` prohíbe solapamiento mediante `restrict`, mientras `memmove` lo maneja de forma segura; `void*` carece de tamaño de objeto y exige conversión antes de desreferenciar o desplazar bytes.

##### Parte 2 — Práctica

1. **`c-u5-p1` — Normalización de etiqueta y formateo acotado con `snprintf`**
   - **Habilidad evaluada**: Integrar `<ctype.h>`, `<string.h>` (`strcmp`, `strlen`) y `snprintf` sin desbordar búferes.
   - **Enunciado**: Escribe `void a_minusculas(char *s)` usando `tolower((unsigned char)s[i])`. En `main`, normaliza `char entrada[] = "Admin";`, verifica con `strcmp(entrada, "admin") == 0` y formatea en `char salida[20];` el texto `"user:admin(5)"` usando `snprintf` con `%s` y `%zu` (`strlen(entrada)`). Imprime `salida`.
   - **initialCode**:
```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

void a_minusculas(char *s) {
    // TODO: convierte cada carácter hasta '\0'
}

int main(void) {
    char entrada[] = "Admin";
    char salida[20];
    // TODO: normaliza, comprueba con strcmp y formatea con snprintf
    printf("%s\n", salida);
    return 0;
}
```
   - **expectedOutput**: `user:admin(5)\n`
   - **Validación**: `mustContain: ["tolower((unsigned char)", "strcmp(", "snprintf(salida, sizeof(salida)", "strlen("]`.
   - **hint**: Si `strcmp(entrada, "admin") == 0`, ejecuta `snprintf(salida, sizeof(salida), "user:%s(%zu)", entrada, strlen(entrada));`.

2. **`c-u5-p2` — Suma de columnas de una matriz `2x3`**
   - **Habilidad evaluada**: Combinar arreglo 2D, paso con `COLS` fijo y acumulación en un arreglo 1D de salida.
   - **Enunciado**: Define `#define FILAS 2` y `#define COLS 3`. Implementa `void sumar_columnas(const int m[FILAS][COLS], int sumas[COLS])` que calcule la suma de cada columna. Con `{{3, 5, 7}, {4, 1, 2}}`, imprime `7 6 9 `.
   - **initialCode**:
```c
#include <stdio.h>

#define FILAS 2
#define COLS 3

void sumar_columnas(const int m[FILAS][COLS], int sumas[COLS]) {
    // TODO: acumula cada columna en sumas[c]
}

int main(void) {
    int matriz[FILAS][COLS] = {{3, 5, 7}, {4, 1, 2}};
    int totales[COLS] = {0};
    sumar_columnas(matriz, totales);
    for (int c = 0; c < COLS; c++) printf("%d ", totales[c]);
    printf("\n");
    return 0;
}
```
   - **expectedOutput**: `7 6 9 \n`
   - **Validación**: `mustContain: ["m[f][c]", "sumas[c]"]`.
   - **hint**: Recorre `f` de `0` a `FILAS - 1` y `c` de `0` a `COLS - 1` sumando `sumas[c] += m[f][c];`.

3. **`c-u5-p3` — Desplazamiento solapado con `memmove`, copia y verificación `const void*`**
   - **Habilidad evaluada**: Combinar `memset`, `memmove`, `memcpy` y comparación genérica de bytes vía `const void*`.
   - **Enunciado**: En `main`, limpia `int copia[5]` con `memset`, desplaza los `4` primeros enteros de `int v[5] = {10, 20, 30, 40, 0};` una posición a la derecha con `memmove` para insertar `5` en `v[0]`, copia `v` hacia `copia` con `memcpy` e implementa `bool bloques_iguales(const void *a, const void *b, size_t nbytes)` para verificar que son idénticos. Imprime `5 10 20 30 40 | Iguales: 1`.
   - **initialCode**:
```c
#include <stdio.h>
#include <string.h>
#include <stdbool.h>
#include <stddef.h>

bool bloques_iguales(const void *a, const void *b, size_t nbytes) {
    // TODO: compara nbytes bytes usando const unsigned char *
    return false;
}

int main(void) {
    int v[5] = {10, 20, 30, 40, 0};
    int copia[5];
    // TODO: memset en copia, memmove en v, v[0] = 5, memcpy a copia
    for (int i = 0; i < 5; i++) printf("%d ", copia[i]);
    printf("| Iguales: %d\n", bloques_iguales(v, copia, sizeof v));
    return 0;
}
```
   - **expectedOutput**: `5 10 20 30 40 | Iguales: 1\n`
   - **Validación**: `mustContain: ["memset(", "memmove(", "memcpy(", "const unsigned char *"]`.
   - **hint**: Usa `memmove(&v[1], &v[0], 4 * sizeof(int)); v[0] = 5; memcpy(copia, v, sizeof v);`.

---

### Unidad 6: Estructuras, uniones y enumeraciones (`estructuras-y-tipos-c`)

#### Lección U6-L01: `struct`, `typedef` e inicialización designada

- **Código**: `U6-L01`
- **Título**: `struct`, `typedef` e inicialización designada
- **previousTitles**: `["Agrupar campos con struct", "Esquemas Personalizados (Structs)", "Crear un alias de tipo con typedef", "Alias de Tipos", "Guardar estructuras en un arreglo", "Array de Esquemas"]`
- **Duración estimada**: 20 min
- **xpReward**: 35
- **Prerequisito**: Examen de la Unidad 5

**Objetivo pedagógico y Contexto práctico**:
Modelar registros heterogéneos con `struct`, crear nombres de tipo limpios mediante `typedef`, aplicar **inicialización designada** (`.campo = valor`) introducida desde C99/C11 para mayor claridad y almacenar múltiples instancias en un arreglo de estructuras.

**Teoría detallada**:
Un arreglo agrupa elementos del *mismo* tipo; un **`struct`** agrupa campos relacionados que pueden tener **tipos distintos** (por ejemplo un `int id`, un `double voltaje` y un `char nombre[16]`). Para declarar una variable sin repetir siempre la palabra clave `struct`, se combina con **`typedef`**:

```c
typedef struct {
    int id;
    double bateria;
} Dron;
```

Al crear una instancia, la **inicialización designada** permite nombrar explícitamente cada miembro con `.campo = valor`, sin depender de recordar el orden exacto, y dejando automáticamente en cero (`0`) cualquier campo omitido:

```c
Dron d1 = { .bateria = 99.5, .id = 1 };
```

Para leer o modificar un campo de una variable `struct` directa se utiliza el operador punto (`.`), y podemos agrupar varios registros homogéneos en un arreglo como `Dron flota[3]`, recorriéndolo con un bucle `for` estándar.

**Comparación / Errores comunes**:
- Olvidar el punto y coma `;` al cerrar la llave de un `struct` produce errores de sintaxis en la línea siguiente.
- Comparar dos estructuras con `if (a == b)`: C **no** soporta `==` directamente entre structs (porque pueden existir bytes de relleno/*padding* sin inicializar); compara campo a campo.
- Asignar un arreglo de caracteres directamente con `d.nombre = "Alfa";` después de declarar: los arreglos no son asignables con `=`; usa `snprintf` o inicialízalo al declarar.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Esquema `typedef struct`**: Agrupa `id` (`int`) y `activo` (`int`) bajo el tipo `Nodo`.
2. **Paso 2 — Inicialización designada**: `Nodo n = { .activo = 1 };` asigna `activo = 1` y pone `id = 0` por defecto.
3. **Paso 3 — Acceso por punto**: `n.id = 7;` escribe directamente en el campo `id` de la instancia `n`.
4. **Paso 4 — Arreglo de structs**: `Nodo red[2]` almacena dos estructuras consecutivas accesibles vía `red[i].activo`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`typedef struct`, inicialización designada y acceso con `.`*
```c
#include <stdio.h>

typedef struct {
    int id;
    double bateria;
    int activo;
} Dron;

int main(void) {
    Dron d1 = { .bateria = 99.5, .id = 1 };
    printf("ID:%d Bateria:%.2f Activo:%d\n", d1.id, d1.bateria, d1.activo);
    return 0;
}
```
- `expectedOutput`:
```text
ID:1 Bateria:99.50 Activo:0
```

2. *Arreglo de estructuras y recorrido acumulado*
```c
#include <stdio.h>
#include <stddef.h>

typedef struct {
    char codigo[8];
    int stock;
} Producto;

int main(void) {
    Producto inv[3] = {
        { .codigo = "A10", .stock = 4 },
        { .codigo = "B20", .stock = 7 },
        { .codigo = "C30", .stock = 9 }
    };
    int total = 0;
    for (size_t i = 0; i < 3; i++) {
        total += inv[i].stock;
    }
    printf("Total stock: %d\n", total);
    return 0;
}
```
- `expectedOutput`:
```text
Total stock: 20
```

**Ejercicios prácticos**:

1. **`c-u6-l1-ex1` — Definir `struct` con `typedef` e inicializador designado** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar un `typedef struct` e inicializar sus campos con `.campo = valor`.
   - **Enunciado**: Define `typedef struct { int x; int y; } Punto2D;`. En `main`, crea `Punto2D p = { .y = 20, .x = 10 };` e imprime `X:10 Y:20`.
   - **initialCode**:
```c
#include <stdio.h>

// TODO: define Punto2D con typedef struct

int main(void) {
    // TODO: inicializa p usando designadores e imprime X:10 Y:20
    return 0;
}
```
   - **expectedOutput**: `X:10 Y:20\n`
   - **Validación**: `mustContain: ["typedef struct", ".x =", ".y ="]`.
   - **hint**: `Punto2D p = { .y = 20, .x = 10 }; printf("X:%d Y:%d\n", p.x, p.y);`.

2. **`c-u6-l1-ex2` — Arreglo de registros de sensores** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Almacenar y consultar múltiples instancias de un `struct` dentro de un arreglo.
   - **Enunciado**: Dado `typedef struct { int id; int activo; } Nodo;`, crea un arreglo `Nodo red[3]` con estados `{1, 1}`, `{2, 0}`, `{3, 1}`. Recórrelo e imprime cuántos nodos están activos (`activo == 1`): `Activos: 2`.
   - **initialCode**:
```c
#include <stdio.h>

typedef struct {
    int id;
    int activo;
} Nodo;

int main(void) {
    // TODO: crea red[3] y cuenta los nodos activos
    return 0;
}
```
   - **expectedOutput**: `Activos: 2\n`
   - **Validación**: `mustContain: ["Nodo red[3]", ".activo"]`.
   - **hint**: Usa un `for (int i = 0; i < 3; i++)` y comprueba `if (red[i].activo == 1) activos++;`.

3. **`c-u6-l1-ex3` — Reparar comparación de `struct` y asignación de cadena** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir `a == b` en estructuras y usar `snprintf` en un campo `char[]`.
   - **Enunciado**: El programa intenta comparar dos `Cuenta` con `c1 == c2` y asignar un nombre con `=`. Corrígelo usando `snprintf`, `strcmp` y comparación de campos para imprimir `Iguales: 1`.
   - **initialCode**:
```c
#include <stdio.h>
#include <string.h>

typedef struct {
    int id;
    char rol[12];
} Cuenta;

int main(void) {
    Cuenta c1 = { .id = 7, .rol = "editor" };
    Cuenta c2 = { .id = 7 };
    c2.rol = "editor";
    int iguales = (c1 == c2);
    printf("Iguales: %d\n", iguales);
    return 0;
}
```
   - **expectedOutput**: `Iguales: 1\n`
   - **Validación**: `mustContain: ["snprintf(c2.rol", "strcmp(c1.rol, c2.rol) == 0", "c1.id == c2.id"]`.
   - **hint**: Rellena `c2.rol` con `snprintf(c2.rol, sizeof(c2.rol), "editor");` y compara `(c1.id == c2.id && strcmp(c1.rol, c2.rol) == 0)`.

4. **`c-u6-l1-ex4` — Buscar el registro con mayor puntaje** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Copiar o indexar estructuras en un recorrido de búsqueda sobre un arreglo de `struct`.
   - **Enunciado**: Con `typedef struct { char nombre[12]; int puntos; } Jugador;`, inicializa un arreglo de 3 jugadores: `{"Ana", 45}`, `{"Luis", 82}`, `{"Mia", 67}`. Encuentra el jugador con mayor puntaje e imprime `Lider: Luis (82)`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stddef.h>

typedef struct {
    char nombre[12];
    int puntos;
} Jugador;

int main(void) {
    Jugador equipo[3] = {
        { .nombre = "Ana", .puntos = 45 },
        { .nombre = "Luis", .puntos = 82 },
        { .nombre = "Mia", .puntos = 67 }
    };
    // TODO: encuentra al mejor jugador e imprímelo
    return 0;
}
```
   - **expectedOutput**: `Lider: Luis (82)\n`
   - **Validación**: `mustContain: ["equipo[i].puntos", "Lider:"]`.
   - **hint**: Guarda `size_t idx_max = 0;` y actualiza cuando `equipo[i].puntos > equipo[idx_max].puntos`.

---

#### Lección U6-L02: Punteros a `struct`, operador flecha `->` y paso por `const struct*`

- **Código**: `U6-L02`
- **Título**: Punteros a `struct`, operador flecha `->` y paso por `const struct*`
- **previousTitles**: `["Acceder a campos mediante un puntero", "Punteros a Structs", "Actualizar una estructura desde una función", "Actualización de Base de Datos"]`
- **Duración estimada**: 25 min
- **xpReward**: 40
- **Prerequisito**: `U6-L01`

**Objetivo pedagógico y Contexto práctico**:
Manipular estructuras a través de punteros mediante el operador flecha (`->`), modificar estructuras originales desde funciones (`Struct *s`) y pasar estructuras grandes de solo lectura de manera eficiente y segura mediante `const Struct *s` sin copiar todos sus bytes en la pila.

**Teoría detallada**:
Cuando pasamos un `struct` grande por valor a una función, C copia todos sus campos en cada llamada. En lugar de copiar, pasamos su dirección (`&registro`):
- Si la función necesita **leer** sin copiar ni modificar, recibe **`const Registro *r`**.
- Si la función necesita **actualizar** campos del registro del llamador, recibe **`Registro *r`**.

A través de un puntero `p`, acceder a un campo escribiría `(*p).campo` (los paréntesis son obligatorios porque `.` tiene mayor precedencia que `*`). Para hacer esto claro y legible, C ofrece el **operador flecha `->`**: `p->campo` es exactamente equivalente a `(*p).campo`. Como con cualquier puntero, valida `if (p != NULL)` antes de usar `p->`.

**Comparación / Errores comunes**:
- Escribir `*p.campo` sin paréntesis intenta aplicar `.campo` sobre `p` (que es puntero, no struct) y falla al compilar; usa `p->campo`.
- Usar `->` sobre un valor directo (`u->id` cuando `u` es `User`, no `User *`): `.` es para valores, `->` es para punteros.
- Pasar un `struct` por valor a una función `actualizar(Sector s)` y sorprenderse de que `sec` en `main` no haya cambiado.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Puntero a `struct`**: `User *p = &u;` guarda la dirección inicial de la estructura `u`.
2. **Paso 2 — Operador `->`**: `p->nivel = 5;` equivale a `(*p).nivel = 5;` y modifica `u.nivel`.
3. **Paso 3 — Lectura eficiente `const`**: `void mostrar(const User *u)` evita copiar la estructura y prohíbe editar `u->nivel`.
4. **Paso 4 — Actualización en función**: `actualizar(&sec)` permite que la función mute el registro original de `main`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Lectura con `const Sector *` y actualización con `Sector *`*
```c
#include <stdio.h>

typedef struct {
    int id;
    int estado;
} Sector;

void actualizar_estado(Sector *s, int nuevo_estado) {
    if (s == NULL) return;
    s->estado = nuevo_estado;
}

void imprimir_sector(const Sector *s) {
    if (s == NULL) return;
    printf("Sector %d -> estado %d\n", s->id, s->estado);
}

int main(void) {
    Sector sec = { .id = 7, .estado = 0 };
    actualizar_estado(&sec, 9);
    imprimir_sector(&sec);
    return 0;
}
```
- `expectedOutput`:
```text
Sector 7 -> estado 9
```

2. *Comparación entre `(*p).campo` y `p->campo` con verificación `NULL`*
```c
#include <stdio.h>

typedef struct {
    int nivel;
} Usuario;

int main(void) {
    Usuario u = { .nivel = 2 };
    Usuario *p = &u;
    if (p != NULL) {
        p->nivel += 3;
        printf("Nivel: %d\n", (*p).nivel);
    }
    return 0;
}
```
- `expectedOutput`:
```text
Nivel: 5
```

**Ejercicios prácticos**:

1. **`c-u6-l2-ex1` — Modificar campo usando `->`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Acceder y escribir un campo a través de un puntero con `->`.
   - **Enunciado**: Dado `User u = {0}; User *p = &u;`, asigna `5` al campo `accessLevel` mediante `p->` e imprime `Acceso: 5`.
   - **initialCode**:
```c
#include <stdio.h>

typedef struct {
    int accessLevel;
} User;

int main(void) {
    User u = {0};
    User *p = &u;
    // TODO: asigna accessLevel = 5 usando p->
    printf("Acceso: %d\n", u.accessLevel);
    return 0;
}
```
   - **expectedOutput**: `Acceso: 5\n`
   - **Validación**: `mustContain: ["p->accessLevel = 5"]`.
   - **hint**: `p->accessLevel = 5;`.

2. **`c-u6-l2-ex2` — Función lectora por `const Rect *` y escaladora por `Rect *`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar parámetros `Rect *` (escritura) y `const Rect *` (solo lectura).
   - **Enunciado**: Define `typedef struct { int ancho; int alto; } Rect;`. Implementa `void escalar(Rect *r, int factor)` (multiplica ancho y alto por `factor`) e `int area(const Rect *r)` (retorna `r->ancho * r->alto`). Con `Rect r = {3, 4};` escalado por `2`, imprime `Area: 48`.
   - **initialCode**:
```c
#include <stdio.h>

typedef struct {
    int ancho;
    int alto;
} Rect;

void escalar(Rect *r, int factor) {
    // TODO: multiplica r->ancho y r->alto por factor
}

int area(const Rect *r) {
    // TODO: retorna el área usando const Rect *
    return 0;
}

int main(void) {
    Rect r = { .ancho = 3, .alto = 4 };
    escalar(&r, 2);
    printf("Area: %d\n", area(&r));
    return 0;
}
```
   - **expectedOutput**: `Area: 48\n`
   - **Validación**: `mustContain: ["r->ancho", "r->alto", "const Rect *r"]`.
   - **hint**: En ambas funciones comprueba `if (r == NULL)` antes de usar `r->`.

3. **`c-u6-l2-ex3` — Corregir paso por valor y precedencia `*p.campo`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Convertir un parámetro `struct` por valor en puntero y usar `->`.
   - **Enunciado**: La función `sumar_saldo` recibe `Cuenta c` por valor (no actualiza la de `main`) y `main` escribe `*p.saldo`. Corrígelo para que `c.saldo` suba de `100` a `150` e imprima `Saldo: 150`.
   - **initialCode**:
```c
#include <stdio.h>

typedef struct {
    int saldo;
} Cuenta;

void sumar_saldo(Cuenta c, int monto) {
    c.saldo += monto;
}

int main(void) {
    Cuenta c = { .saldo = 100 };
    Cuenta *p = &c;
    sumar_saldo(c, 50);
    printf("Saldo: %d\n", *p.saldo);
    return 0;
}
```
   - **expectedOutput**: `Saldo: 150\n`
   - **Validación**: `mustContain: ["Cuenta *c", "c->saldo", "sumar_saldo(&c, 50)", "p->saldo"]`.
   - **hint**: Cambia `sumar_saldo` para recibir `Cuenta *c`, pasa `&c` y usa `p->saldo` en `printf`.

4. **`c-u6-l2-ex4` — Transferencia atómica entre dos cuentas por puntero** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Validar punteros y precondiciones antes de mutar dos `struct` simultáneamente.
   - **Enunciado**: Con `typedef struct { int id; int saldo; } Cuenta;`, implementa `int transferir(Cuenta *origen, Cuenta *destino, int monto)` que retorne `0` si algún puntero es `NULL`, `monto <= 0` o `origen->saldo < monto`; en otro caso resta `monto` a `origen->saldo`, lo suma a `destino->saldo` y retorna `1`. Transfiere `40` de `a` (`100`) a `b` (`25`) e imprime `OK:1 | A:60 | B:65`.
   - **initialCode**:
```c
#include <stdio.h>

typedef struct {
    int id;
    int saldo;
} Cuenta;

int transferir(Cuenta *origen, Cuenta *destino, int monto) {
    // TODO: valida punteros, monto y saldo disponible
    return 0;
}

int main(void) {
    Cuenta a = {1, 100};
    Cuenta b = {2, 25};
    int ok = transferir(&a, &b, 40);
    printf("OK:%d | A:%d | B:%d\n", ok, a.saldo, b.saldo);
    return 0;
}
```
   - **expectedOutput**: `OK:1 | A:60 | B:65\n`
   - **Validación**: `mustContain: ["origen->saldo", "destino->saldo", "NULL"]`.
   - **hint**: Verifica también `if (origen == destino) return 0;` como buena práctica antes de operar.

---

#### Lección U6-L03: `enum` con etiquetas legibles y `union` etiquetada

- **Código**: `U6-L03`
- **Título**: `enum` con etiquetas legibles y `union` etiquetada
- **previousTitles**: `[]`
- **Duración estimada**: 25 min
- **xpReward**: 45
- **Prerequisito**: `U6-L02`

**Objetivo pedagógico y Contexto práctico**:
Sustituir números mágicos por constantes enteras semánticas mediante `enum`, y diseñar **uniones etiquetadas** (*tagged unions*) combinando un `struct` con un `enum` discriminante y una `union` para ahorrar memoria cuando un dato adopta una sola variante activa a la vez.

**Teoría detallada**:
Un **`enum`** define un conjunto de constantes enteras con nombre (`typedef enum { ESTADO_OK = 0, ESTADO_AVISO, ESTADO_ERROR } Estado;`). Por defecto empieza en `0` e incrementa de `1` en `1`, aunque puedes asignar valores explícitos. Al usarlo con `switch`, el código se vuelve autodocumentado y el compilador puede advertir si olvidas cubrir algún valor del `enum`.

Una **`union`** se declara como un `struct`, pero **todos sus miembros comparten exactamente la misma dirección de memoria**. Por tanto, una `union` solo ocupa tantos bytes como su miembro más grande (más alineación), y **únicamente un miembro es válido a la vez**. Como la `union` por sí sola no recuerda qué campo se escribió por última vez, en C idiomático se envuelve siempre en un `struct` junto con un `enum` llamado **discriminante** o etiqueta (*tagged union*):

```c
typedef enum { TIPO_ENTERO, TIPO_CODIGO } TipoDato;
typedef struct {
    TipoDato tipo;
    union {
        int32_t numero;
        uint8_t bytes[4];
    } valor;
} Paquete;
```

**Comparación / Errores comunes**:
- Leer un miembro distinto al último escrito en una `union` sin pasar por un discriminante válido provoca interpretaciones erróneas.
- Usar una `union` sin `enum` discriminante impide saber qué variante está activa en tiempo de ejecución.
- Suponer que una `union` suma los tamaños de sus campos como un `struct`: la `union` mide el máximo de sus campos, no la suma.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `enum` legible**: `ORDEN_SUBIR = 1`, `ORDEN_BAJAR = 2` reemplazan literales crudos en `switch`.
2. **Paso 2 — Solapamiento en `union`**: `int32_t` y `uint8_t[4]` ocupan los mismos 4 bytes; `sizeof(union) == 4`.
3. **Paso 3 — Contraste con `struct`**: Un `struct` con dos `int32_t` separa ambos campos (`sizeof == 8`), mientras la `union` de ambos ocupa `4`.
4. **Paso 4 — *Tagged union***: Consultar `if (v.tipo == TIPO_ENTERO)` garantiza leer el campo correcto `v.valor.numero`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`enum` con valores explícitos y despacho limpio en `switch`*
```c
#include <stdio.h>

typedef enum {
    NIVEL_BAJO = 1,
    NIVEL_MEDIO = 2,
    NIVEL_ALTO = 3
} Prioridad;

const char *nombre_prioridad(Prioridad p) {
    switch (p) {
        case NIVEL_BAJO: return "Baja";
        case NIVEL_MEDIO: return "Media";
        case NIVEL_ALTO: return "Alta";
        default: return "Desconocida";
    }
}

int main(void) {
    Prioridad tarea = NIVEL_ALTO;
    printf("Prioridad %d: %s\n", tarea, nombre_prioridad(tarea));
    return 0;
}
```
- `expectedOutput`:
```text
Prioridad 3: Alta
```

2. *Unión etiquetada y comparación determinista de tamaño*
```c
#include <stdio.h>
#include <stdint.h>

typedef enum { VAL_ENTERO, VAL_CARACTER } TipoValor;

typedef union {
    int32_t entero;
    char letra;
} DatoCompartido;

typedef struct {
    int32_t entero;
    int32_t otro;
} ParSeparado;

typedef struct {
    TipoValor tipo;
    DatoCompartido dato;
} ValorSeguro;

int main(void) {
    ValorSeguro v = { .tipo = VAL_ENTERO, .dato = { .entero = 42 } };
    if (v.tipo == VAL_ENTERO) {
        printf("Entero: %d\n", v.dato.entero);
    }
    printf("Union=%zu | Struct=%zu\n", sizeof(DatoCompartido), sizeof(ParSeparado));
    return 0;
}
```
- `expectedOutput`:
```text
Entero: 42
Union=4 | Struct=8
```

**Ejercicios prácticos**:

1. **`c-u6-l3-ex1` — Enumeración de estados de conexión** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar un `typedef enum` y mapearlo en un `switch`.
   - **Enunciado**: Crea `typedef enum { DESCONECTADO, CONECTANDO, EN_LINEA } EstadoRed;`. En `main`, declara `EstadoRed s = EN_LINEA;` y usa un `switch` para imprimir `Estado: En linea (2)`.
   - **initialCode**:
```c
#include <stdio.h>

// TODO: define EstadoRed

int main(void) {
    EstadoRed s = EN_LINEA;
    // TODO: switch sobre s
    return 0;
}
```
   - **expectedOutput**: `Estado: En linea (2)\n`
   - **Validación**: `mustContain: ["typedef enum", "EN_LINEA", "switch"]`.
   - **hint**: El tercer elemento de un `enum` que empieza en `0` vale automáticamente `2`.

2. **`c-u6-l3-ex2` — Verificar ahorro de memoria de `union` frente a `struct`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Comparar el almacenamiento compartido de `union` respecto a un `struct` con campos equivalentes.
   - **Enunciado**: Define `union U { int32_t a; int32_t b; };` y `struct S { int32_t a; int32_t b; };`. Asigna `u.a = 15;` e imprime `u.a=15 | sizeof(U)=4 | sizeof(S)=8`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

// TODO: define union U y struct S

int main(void) {
    // TODO: inicializa u.a = 15 e imprime tamaños con %zu
    return 0;
}
```
   - **expectedOutput**: `u.a=15 | sizeof(U)=4 | sizeof(S)=8\n`
   - **Validación**: `mustContain: ["union U", "struct S", "sizeof(union U)", "sizeof(struct S)"]`.
   - **hint**: Usa `%zu` para ambos `sizeof`.

3. **`c-u6-l3-ex3` — Proteger lectura de `union` con etiqueta `enum`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Evitar leer la variante inactiva de una `union` incorporando un discriminante explícito.
   - **Enunciado**: El código siguiente lee `m.as_int` aunque la última variante cargada fue `m.as_flag = 'K'`, produciendo basura. Añade el campo `enum { ES_INT, ES_CHAR } tipo;` en `Mensaje` y actualiza `imprimir_mensaje` para imprimir `Letra: K`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

typedef union {
    int32_t as_int;
    char as_flag;
} MensajeRaw;

void imprimir_mensaje(MensajeRaw m) {
    printf("Numero: %d\n", m.as_int);
}

int main(void) {
    MensajeRaw m;
    m.as_flag = 'K';
    imprimir_mensaje(m);
    return 0;
}
```
   - **expectedOutput**: `Letra: K\n`
   - **Validación**: `mustContain: ["enum", "ES_INT", "ES_CHAR", "switch"]`.
   - **hint**: Envuelve `MensajeRaw` dentro de `typedef struct { TipoMsg tipo; MensajeRaw dato; } Mensaje;` y usa `switch (m.tipo)`.

4. **`c-u6-l3-ex4` — Evaluador de resultado con unión etiquetada (`Ok` / `Error`)** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Diseñar un tipo resultado seguro estilo C con `enum` + `union` dentro de `struct`.
   - **Enunciado**: Define `typedef enum { RES_OK, RES_ERR } EstadoRes;` y `typedef struct { EstadoRes estado; union { int32_t valor; int32_t codigo_err; } dato; } Resultado;`. Escribe `Resultado dividir_res(int32_t a, int32_t b)` que retorne `RES_ERR` con `codigo_err = -1` si `b == 0`, o `RES_OK` con `valor = a / b`. Pruébala con `(20, 4)` y `(20, 0)` imprimiendo:
     `OK: 5`
     `ERR: -1`
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

// TODO: define EstadoRes, Resultado y dividir_res

int main(void) {
    Resultado r1 = dividir_res(20, 4);
    Resultado r2 = dividir_res(20, 0);
    // TODO: imprime ambos resultados consultando estado
    return 0;
}
```
   - **expectedOutput**:
```text
OK: 5
ERR: -1
```
   - **Validación**: `mustContain: ["RES_OK", "RES_ERR", "union", "estado"]`.
   - **hint**: Crea una función auxiliar `void mostrar(Resultado r)` con `if (r.estado == RES_OK) printf("OK: %d\n", r.dato.valor); else printf("ERR: %d\n", r.dato.codigo_err);`.

---

#### Examen de la Unidad 6: Estructuras, uniones y enumeraciones

- **XP por aprobación**: 60 XP
- **Propósito**: Validar el dominio de `struct`, `typedef`, inicialización designada, punteros a estructuras con `->`, `const struct *`, `enum` y uniones etiquetadas para desbloquear la Unidad 7.

##### Parte 1 — Teoría

1. **`c-u6-q1`** *(Tema: Inicialización designada)*
   - **Enunciado**: Dada `typedef struct { int id; int activo; double carga; } Sensor;`, ¿qué valor tiene `s.activo` tras `Sensor s = { .id = 3, .carga = 1.5 };`?
   - **Opciones**:
     - `A`: Un valor basura indeterminado.
     - `B`: `0` (inicializado por defecto).
     - `C`: `3`.
     - `D`: Error de compilación por omitir `.activo`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Cuando se utiliza un inicializador (incluidos los designadores `.campo`), todo campo omitido del `struct` se inicializa en cero automáticamente.

2. **`c-u6-q2`** *(Tema: Operador `->` y precedencia)*
   - **Enunciado**: Si `p` es un puntero a `struct Punto`, ¿qué expresión es equivalente a `p->x`?
   - **Opciones**:
     - `A`: `*p.x`
     - `B`: `&p.x`
     - `C`: `(*p).x`
     - `D`: `p.*x`
   - **Respuesta correcta**: `C`
   - **Explicación**: El operador `.` tiene mayor precedencia que `*`, por lo que `(*p).x` requiere paréntesis; `p->x` es su atajo directo.

3. **`c-u6-q3`** *(Tema: Paso eficiente de lectura)*
   - **Enunciado**: ¿Qué firma conviene usar para una función que solo necesita inspeccionar los campos de una estructura grande `Config`?
   - **Opciones**:
     - `A`: `void mostrar(Config c)`
     - `B`: `void mostrar(Config *c)`
     - `C`: `void mostrar(const Config c)`
     - `D`: `void mostrar(const Config *c)`
   - **Respuesta correcta**: `D`
   - **Explicación**: `const Config *c` pasa solo la dirección (sin copiar la estructura completa) y garantiza que la función no pueda modificarla.

4. **`c-u6-q4`** *(Tema: Tamaño y uso de `union`)*
   - **Enunciado**: ¿Qué afirmación describe correctamente a una `union` en C11?
   - **Opciones**:
     - `A`: Todos sus campos comparten el mismo espacio de memoria y solo uno está activo a la vez.
     - `B`: Su tamaño es siempre la suma exacta de todos sus campos.
     - `C`: Guarda automáticamente qué campo fue el último en escribirse.
     - `D`: No puede incluirse dentro de un `struct`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Los miembros de una `union` se solapan en memoria; por eso debe acompañarse de un `enum` discriminante dentro de un `struct`.

5. **`c-u6-q5`** *(Tema: `enum`)*
   - **Enunciado**: En `typedef enum { A = 10, B, C = 20, D } Codigos;`, ¿qué valor entero corresponde a `B` y `D`?
   - **Opciones**:
     - `A`: `B = 11` y `D = 21`
     - `B`: `B = 1` y `D = 3`
     - `C`: `B = 10` y `D = 20`
     - `D`: Error por mezclar valores explícitos e implícitos
   - **Respuesta correcta**: `A`
   - **Explicación**: Cada enumerador sin valor explícito toma el valor del enumerador anterior más uno.

##### Parte 2 — Práctica

1. **`c-u6-p1` — Inventario de módulos con actualización por puntero y `const *`**
   - **Habilidad evaluada**: Combinar `typedef struct`, inicialización designada, arreglo de structs, `->` y `const Struct *`.
   - **Enunciado**: Define `typedef struct { int id; int carga; } Bateria;`. Escribe `void recargar(Bateria *b, int delta)` (tope máximo `100`) y `int total_carga(const Bateria *arr, size_t n)`. En `main`, crea un arreglo de 2 baterías `{ {.id=1, .carga=60}, {.id=2, .carga=85} }`, llama `recargar(&pack[1], 30)` (quedando en `100`) e imprime `Total: 160`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stddef.h>

typedef struct {
    int id;
    int carga;
} Bateria;

void recargar(Bateria *b, int delta) {
    // TODO: suma delta sin superar 100
}

int total_carga(const Bateria *arr, size_t n) {
    // TODO: suma las cargas usando const Bateria *
    return 0;
}

int main(void) {
    Bateria pack[2] = {
        { .id = 1, .carga = 60 },
        { .id = 2, .carga = 85 }
    };
    recargar(&pack[1], 30);
    printf("Total: %d\n", total_carga(pack, 2));
    return 0;
}
```
   - **expectedOutput**: `Total: 160\n`
   - **Validación**: `mustContain: ["b->carga", "const Bateria *arr", "arr[i].carga"]`.
   - **hint**: En `recargar`, `if (b == NULL) return; b->carga += delta; if (b->carga > 100) b->carga = 100;`.

2. **`c-u6-p2` — Despacho de eventos con unión etiquetada**
   - **Habilidad evaluada**: Integrar `enum`, `union`, `struct` y función lectora por `const Evento *` con `switch`.
   - **Enunciado**: Define `typedef enum { EV_TEMP, EV_CODIGO } TipoEvento;` y `typedef struct { TipoEvento tipo; union { int32_t grados; char letra; } dato; } Evento;`. Implementa `void procesar(const Evento *e)` con `switch (e->tipo)` que imprima `Temp: 24C` o `Codigo: Z`. Ejecuta uno de cada tipo desde `main`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdint.h>

// TODO: define TipoEvento, Evento y procesar(const Evento *e)

int main(void) {
    Evento e1 = { .tipo = EV_TEMP, .dato = { .grados = 24 } };
    Evento e2 = { .tipo = EV_CODIGO, .dato = { .letra = 'Z' } };
    procesar(&e1);
    procesar(&e2);
    return 0;
}
```
   - **expectedOutput**:
```text
Temp: 24C
Codigo: Z
```
   - **Validación**: `mustContain: ["typedef enum", "union", "switch (e->tipo)", "const Evento *e"]`.
   - **hint**: Dentro de `procesar`, comprueba `if (e == NULL) return;` y usa `e->dato.grados` y `e->dato.letra`.

---

### Unidad 7: Memoria dinámica y estructuras enlazadas (`memoria-dinamica-c`)

#### Lección U7-L01: `malloc`, `calloc` y `free` sin fugas ni punteros colgantes

- **Código**: `U7-L01`
- **Título**: `malloc`, `calloc` y `free` sin fugas ni punteros colgantes
- **previousTitles**: `["Reservar memoria con malloc", "Asignación del Montículo (Heap)", "Inicializar memoria con calloc", "Asignación Puesta a Cero", "Liberar un bloque con free", "Desasignación de Memoria", "Liberar memoria después de usarla", "Fuga de Memoria"]`
- **Duración estimada**: 25 min
- **xpReward**: 40
- **Prerequisito**: Examen de la Unidad 6

**Objetivo pedagógico y Contexto práctico**:
Solicitar memoria en el *heap* (montículo) en tiempo de ejecución mediante `malloc` y `calloc` de `<stdlib.h>`, verificar obligatoriamente que el puntero devuelto no sea `NULL`, liberar cada bloque exactamente una vez con `free` y anular el puntero (`p = NULL;`) para evitar punteros colgantes (*dangling pointers*).

**Teoría detallada**:
Las variables locales viven en la pila (*stack*) y desaparecen cuando su función retorna. Cuando necesitas un bloque cuyo tamaño solo conoces al ejecutar el programa, o cuya vida debe sobrevivir a la función que lo creó, se solicita memoria en el **montículo (*heap*)** con las funciones de `<stdlib.h>`:
- **`malloc(bytes)`**: reserva `bytes` consecutivos **sin inicializar** (contienen datos indeterminados). Idiomáticamente se escribe `int *p = malloc(n * sizeof *p);`.
- **`calloc(cantidad, tam_elemento)`**: reserva espacio para `cantidad` elementos y **pone todos los bytes en cero** (`0`).

Ambas funciones pueden fallar si no hay memoria suficiente, devolviendo **`NULL`**. Por eso es obligatorio comprobar `if (p == NULL)` antes de desreferenciar. Cuando el bloque ya no se necesita, debe liberarse con **`free(p)`** exactamente una vez. Tras llamar a `free(p)`, el puntero `p` sigue guardando la vieja dirección ya inválida (se vuelve un **puntero colgante**); asignarle `p = NULL;` inmediatamente impide reutilizaciones accidentales (*use-after-free*) o dobles liberaciones (*double free*).

**Comparación / Errores comunes**:
- Usar `malloc(sizeof(int*))` en vez de `malloc(sizeof(int))` (o `malloc(sizeof *p)`): reserva espacio para un puntero, no necesariamente del tamaño del dato.
- Olvidar `free(p)` antes de que `p` salga de ámbito o sea reasignado provoca una **fuga de memoria** (*memory leak*).
- Llamar `free(p)` dos veces seguidas sin poner `p = NULL;` produce comportamiento indefinido (aunque `free(NULL)` sí es seguro y no hace nada).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Reserva en *heap***: `int *p = malloc(sizeof *p);` obtiene un bloque en el *heap* con contenido sin inicializar.
2. **Paso 2 — Guardia `NULL`**: `if (p == NULL) return 1;` descarta de inmediato cualquier fallo de asignación.
3. **Paso 3 — Uso y `calloc`**: `calloc(3, sizeof *arr)` entrega `3` enteros ya puestos a `0`.
4. **Paso 4 — Liberación limpia**: `free(p); p = NULL;` devuelve el bloque al sistema y deja `p == NULL` seguro.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Reserva de un entero con `malloc`, verificación y `free` + `NULL`*
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *valor = malloc(sizeof *valor);
    if (valor == NULL) {
        return 1;
    }
    *valor = 77;
    printf("Valor: %d\n", *valor);
    free(valor);
    valor = NULL;
    printf("Puntero limpio: %d\n", valor == NULL);
    return 0;
}
```
- `expectedOutput`:
```text
Valor: 77
Puntero limpio: 1
```

2. *Arreglo puesto a cero con `calloc` y liberación final*
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t n = 4;
    int *arr = calloc(n, sizeof *arr);
    if (arr == NULL) {
        return 1;
    }
    arr[2] = 15;
    printf("%d %d %d %d\n", arr[0], arr[1], arr[2], arr[3]);
    free(arr);
    arr = NULL;
    return 0;
}
```
- `expectedOutput`:
```text
0 0 15 0
```

**Ejercicios prácticos**:

1. **`c-u7-l1-ex1` — Reservar, verificar, usar y liberar un entero** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Aplicar el ciclo completo `malloc` -> guardia `NULL` -> uso -> `free` -> `NULL`.
   - **Enunciado**: Reserva memoria para un `int *p` con `malloc(sizeof *p)`, verifica `if (p == NULL) return 1;`, guarda `42`, imprime `Dato: 42`, libera con `free(p);` y asigna `p = NULL;`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // TODO: reserva, valida NULL, asigna 42, imprime y libera
    return 0;
}
```
   - **expectedOutput**: `Dato: 42\n`
   - **Validación**: `mustContain: ["malloc(", "== NULL", "free(p)", "p = NULL"]`.
   - **hint**: `int *p = malloc(sizeof *p); if (p == NULL) return 1; *p = 42; printf("Dato: %d\n", *p); free(p); p = NULL;`.

2. **`c-u7-l1-ex2` — Arreglo dinámico inicializado a cero con `calloc`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Reservar `n` enteros con `calloc`, modificar solo una posición y sumar todo.
   - **Enunciado**: Reserva `5` enteros con `calloc(5, sizeof(int))`, verifica `!= NULL`, asigna `12` a la posición `1` y `8` a la posición `4`, calcula la suma de las 5 celdas e imprime `Suma: 20` antes de liberar.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *notas = calloc(5, sizeof(int));
    // TODO: verifica NULL, escribe índices 1 y 4, suma e imprime, y libera
    return 0;
}
```
   - **expectedOutput**: `Suma: 20\n`
   - **Validación**: `mustContain: ["calloc(", "== NULL", "free(notas)"]`.
   - **hint**: Como `calloc` deja en `0` los índices `0`, `2` y `3`, el bucle `for (int i = 0; i < 5; i++) suma += notas[i];` dará `20` de forma determinista.

3. **`c-u7-l1-ex3` — Reparar fuga de memoria y *use-after-free*** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar una lectura posterior a `free` y una fuga al sobrescribir un puntero sin liberarlo antes.
   - **Enunciado**: El código siguiente libera `a` antes de leerlo y además sobrescribe `a = malloc(...)` perdiendo el primer bloque. Corrígelo para imprimir `Primero: 10 | Segundo: 30` sin fugas ni accesos tras `free`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = malloc(sizeof *a);
    if (a == NULL) return 1;
    *a = 10;
    free(a);
    int primero = *a;
    a = malloc(sizeof *a);
    *a = 30;
    printf("Primero: %d | Segundo: %d\n", primero, *a);
    return 0;
}
```
   - **expectedOutput**: `Primero: 10 | Segundo: 30\n`
   - **Validación**: `mustContain: ["free(a)", "a = NULL"]`.
   - **hint**: Lee `int primero = *a;` *antes* de `free(a);`, comprueba `if (a == NULL) return 1;` tras el segundo `malloc`, e incluye `free(a); a = NULL;` al final.

4. **`c-u7-l1-ex4` — Fábrica de cadena dinámica con longitud exacta** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Reservar dinámicamente `strlen(src) + 1` bytes, copiar con `snprintf` y liberar en `main`.
   - **Enunciado**: Implementa `char *duplicar_texto(const char *src)` que calcule `size_t len = strlen(src);`, reserve `len + 1` bytes con `malloc`, verifique `NULL`, copie `src` con `snprintf(copia, len + 1, "%s", src);` y retorne `copia`. En `main`, duplica `"C11-Heap"`, imprime `Copia: C11-Heap` y libera la memoria.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char *duplicar_texto(const char *src) {
    // TODO: reserva len + 1, verifica NULL y copia con snprintf
    return NULL;
}

int main(void) {
    char *copia = duplicar_texto("C11-Heap");
    if (copia == NULL) return 1;
    printf("Copia: %s\n", copia);
    free(copia);
    copia = NULL;
    return 0;
}
```
   - **expectedOutput**: `Copia: C11-Heap\n`
   - **Validación**: `mustContain: ["strlen(src) + 1", "malloc(", "snprintf(", "free(copia)"]`.
   - **hint**: Comprueba `if (src == NULL) return NULL;`, reserva `char *dst = malloc(len + 1);` y si `dst == NULL` retorna `NULL`.

---

#### Lección U7-L02: Arreglos dinámicos redimensionables con `realloc` seguro

- **Código**: `U7-L02`
- **Título**: Arreglos dinámicos redimensionables con `realloc` seguro
- **previousTitles**: `["Cambiar el tamaño de un bloque con realloc", "Redimensionamiento Dinámico"]`
- **Duración estimada**: 25 min
- **xpReward**: 45
- **Prerequisito**: `U7-L01`

**Objetivo pedagógico y Contexto práctico**:
Redimensionar un bloque dinámico en el *heap* con `realloc` preservando los datos existentes y aplicando el patrón obligatorio de **puntero temporal (`tmp`)** para no perder la referencia al bloque original si la ampliación falla y devuelve `NULL`.

**Teoría detallada**:
A menudo un arreglo dinámico se queda sin capacidad mientras acumulamos elementos. La función `realloc(ptr, nuevo_tam_bytes)` ajusta el tamaño de un bloque previamente obtenido con `malloc`/`calloc`:
- Si hay espacio contiguo libre, amplía el mismo bloque; si no, reserva un bloque nuevo más grande, **copia los bytes anteriores** que quepan y libera el bloque viejo automáticamente.
- Los elementos nuevos más allá del tamaño previo quedan **sin inicializar**.

Sin embargo, existe una trampa clásica: si escribes `arr = realloc(arr, nuevo_tam);` y `realloc` falla devolviendo `NULL`, **sobrescribes `arr` con `NULL`** y pierdes la única dirección del bloque anterior (fuga de memoria irreversible). Por eso, la regla de oro en C es usar siempre un **puntero temporal**:

```c
int *tmp = realloc(arr, nueva_cap * sizeof *arr);
if (tmp == NULL) {
    free(arr);
    return 1;
}
arr = tmp;
```

**Comparación / Errores comunes**:
- Asignar directamente `p = realloc(p, ...)` sin variable temporal `tmp`.
- Suponer que los nuevos espacios añadidos por `realloc` vienen puestos en `0`: contienen datos indeterminados y deben inicializarse antes de leerse.
- Multiplicar por `sizeof(int*)` en lugar de `sizeof *arr`, o pasar una nueva cantidad `0` (dependiente de implementación en C11/C23; evita `realloc(p, 0)` y usa `free(p)` explícitamente).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Bloque inicial**: `arr` apunta a 2 enteros `[10, 20]`.
2. **Paso 2 — Puntero temporal**: `int *tmp = realloc(arr, 4 * sizeof *arr);` intenta expandir a 4 enteros.
3. **Paso 3 — Validación segura**: Si `tmp == NULL`, `arr` sigue intacto y puede liberarse con `free(arr)`; si `tmp != NULL`, se actualiza `arr = tmp`.
4. **Paso 4 — Inicializar nuevos huecos**: Se asignan `arr[2] = 30; arr[3] = 40;` antes de imprimir o liberar.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Ampliación segura de un bloque dinámico con puntero temporal*
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *datos = malloc(2 * sizeof *datos);
    if (datos == NULL) return 1;
    datos[0] = 44;
    datos[1] = 55;

    int *tmp = realloc(datos, 4 * sizeof *datos);
    if (tmp == NULL) {
        free(datos);
        return 1;
    }
    datos = tmp;
    datos[2] = 88;
    datos[3] = 99;

    printf("%d %d %d %d\n", datos[0], datos[1], datos[2], datos[3]);
    free(datos);
    datos = NULL;
    return 0;
}
```
- `expectedOutput`:
```text
44 55 88 99
```

2. *Pequeño vector dinámico que duplica su capacidad al llenarse*
```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct {
    int *datos;
    size_t tam;
    size_t cap;
} Vector;

bool vector_push(Vector *v, int valor) {
    if (v->tam == v->cap) {
        size_t nueva_cap = (v->cap == 0) ? 2 : v->cap * 2;
        int *tmp = realloc(v->datos, nueva_cap * sizeof *v->datos);
        if (tmp == NULL) return false;
        v->datos = tmp;
        v->cap = nueva_cap;
    }
    v->datos[v->tam++] = valor;
    return true;
}

int main(void) {
    Vector v = { .datos = NULL, .tam = 0, .cap = 0 };
    for (int x = 10; x <= 50; x += 10) {
        if (!vector_push(&v, x)) {
            free(v.datos);
            return 1;
        }
    }
    printf("Tam:%zu Cap:%zu Ultimo:%d\n", v.tam, v.cap, v.datos[v.tam - 1]);
    free(v.datos);
    v.datos = NULL;
    return 0;
}
```
- `expectedOutput`:
```text
Tam:5 Cap:8 Ultimo:50
```

**Ejercicios prácticos**:

1. **`c-u7-l2-ex1` — Crecer de 1 a 2 enteros con `realloc` seguro** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Ampliar un bloque existente preservando el primer valor y guardando el segundo.
   - **Enunciado**: Parte de `int *bloque = malloc(sizeof *bloque);` con `bloque[0] = 44;`. Amplíalo a `2` enteros usando un puntero temporal `int *tmp`, escribe `bloque[1] = 88;`, imprime `44 88` y libera `bloque`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *bloque = malloc(sizeof *bloque);
    if (bloque == NULL) return 1;
    bloque[0] = 44;
    // TODO: redimensiona a 2 enteros con puntero temporal, asigna 88, imprime y libera
    return 0;
}
```
   - **expectedOutput**: `44 88\n`
   - **Validación**: `mustContain: ["realloc(", "tmp == NULL", "free(bloque)"]`.
   - **hint**: `int *tmp = realloc(bloque, 2 * sizeof *bloque); if (tmp == NULL) { free(bloque); return 1; } bloque = tmp;`.

2. **`c-u7-l2-ex2` — Redimensionar desde `NULL` equivalente a `malloc`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Aprovechar que `realloc(NULL, tam)` funciona igual que `malloc(tam)` al iniciar un bloque vacío.
   - **Enunciado**: Inicia `int *lista = NULL;`, redimensiónalo primero a `2` enteros (`{5, 10}`) y luego a `3` enteros agregando `15`. Imprime la suma `Suma: 30` y libera la memoria.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *lista = NULL;
    // TODO: usa realloc con puntero temporal para crecer a 2 y luego a 3 elementos
    return 0;
}
```
   - **expectedOutput**: `Suma: 30\n`
   - **Validación**: `mustContain: ["realloc(lista", "== NULL", "free(lista)"]`.
   - **hint**: Cada paso usa `int *tmp = realloc(lista, ...); if (tmp == NULL) { free(lista); return 1; } lista = tmp;`.

3. **`c-u7-l2-ex3` — Corregir `realloc` sin temporal y liberación faltante** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Eliminar la asignación directa `arr = realloc(arr, ...)` e inicializar los nuevos elementos antes de sumar.
   - **Enunciado**: El código siguiente asigna `arr = realloc(arr, ...)` directamente y además lee `arr[3]` sin inicializar tras crecer de `2` a `4` elementos. Corrígelo asignando `arr[2] = 30; arr[3] = 40;`, imprime `Total: 100` y libera al final.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = malloc(2 * sizeof *arr);
    if (arr == NULL) return 1;
    arr[0] = 10;
    arr[1] = 20;
    arr = realloc(arr, 4 * sizeof *arr);
    int total = 0;
    for (int i = 0; i < 4; i++) total += arr[i];
    printf("Total: %d\n", total);
    return 0;
}
```
   - **expectedOutput**: `Total: 100\n`
   - **Validación**: `mustContain: ["*tmp = realloc(", "if (tmp == NULL)", "free(arr)"]`.
   - **hint**: Crea `int *tmp = realloc(arr, 4 * sizeof *arr);`, valida `tmp == NULL`, asigna `arr = tmp; arr[2] = 30; arr[3] = 40;` y llama `free(arr);` al final.

4. **`c-u7-l2-ex4` — Estructura `BufferInt` con inserción dinámica y limpieza** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `struct`, `realloc` seguro y función destructora para encapsular un arreglo dinámico.
   - **Enunciado**: Completa `bool agregar(BufferInt *b, int x)` (duplicando `cap` desde `2` cuando `b->tam == b->cap`) y `void liberar_buffer(BufferInt *b)`. Inserta `3`, `6`, `9` en `main`, imprime `Elementos: 3 | Cap: 4 | Suma: 18` y llama a `liberar_buffer(&buf)`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct {
    int *datos;
    size_t tam;
    size_t cap;
} BufferInt;

bool agregar(BufferInt *b, int x) {
    // TODO: amplía con realloc seguro si tam == cap y guarda x
    return false;
}

void liberar_buffer(BufferInt *b) {
    // TODO: libera b->datos y reinicia puntero, tam y cap
}

int main(void) {
    BufferInt buf = { .datos = NULL, .tam = 0, .cap = 0 };
    agregar(&buf, 3);
    agregar(&buf, 6);
    agregar(&buf, 9);
    int suma = 0;
    for (size_t i = 0; i < buf.tam; i++) suma += buf.datos[i];
    printf("Elementos: %zu | Cap: %zu | Suma: %d\n", buf.tam, buf.cap, suma);
    liberar_buffer(&buf);
    return 0;
}
```
   - **expectedOutput**: `Elementos: 3 | Cap: 4 | Suma: 18\n`
   - **Validación**: `mustContain: ["realloc(b->datos", "if (tmp == NULL)", "free(b->datos)"]`.
   - **hint**: `size_t nueva = (b->cap == 0) ? 2 : b->cap * 2;` y en `liberar_buffer`, `free(b->datos); b->datos = NULL; b->tam = 0; b->cap = 0;`.

---

#### Lección U7-L03: Listas enlazadas dinámicas

- **Código**: `U7-L03`
- **Título**: Listas enlazadas dinámicas
- **previousTitles**: `[]`
- **Duración estimada**: 30 min
- **xpReward**: 50
- **Prerequisito**: `U7-L02`

**Objetivo pedagógico y Contexto práctico**:
Construir una **lista enlazada simple** en memoria dinámica definiendo un `struct Nodo` autorreferenciado (`struct Nodo *siguiente`), crear nodos en el *heap*, insertarlos al frente o al final, recorrer la cadena hasta `NULL` y liberar todos los nodos uno a uno sin fugas ni accesos después de `free`.

**Teoría detallada**:
Un arreglo necesita memoria contigua y desplazar elementos al insertar al inicio. Una **lista enlazada simple** conecta nodos dispersos en el *heap* donde cada nodo guarda un dato y un puntero al siguiente nodo (y el último apunta a `NULL`):

```c
typedef struct Nodo {
    int valor;
    struct Nodo *siguiente;
} Nodo;
```

Observa que dentro del cuerpo de la estructura se usa `struct Nodo *siguiente` porque el alias `Nodo` aún no termina de definirse hasta cerrar la llave. Las operaciones fundamentales son:
1. **Crear nodo**: reservar `sizeof(Nodo)` con `malloc`, validar `NULL`, asignar `valor` y poner `siguiente = NULL`.
2. **Insertar al frente**: `nuevo->siguiente = cabeza; cabeza = nuevo;` (en $O(1)$).
3. **Recorrer**: usar un cursor `for (const Nodo *cur = cabeza; cur != NULL; cur = cur->siguiente)` hasta alcanzar `NULL`.
4. **Liberar toda la lista**: nunca hagas `free(cur); cur = cur->siguiente;` porque leer `cur->siguiente` tras `free(cur)` es *use-after-free*. Debes guardar `Nodo *sig = cur->siguiente;` **antes** de ejecutar `free(cur);`, avanzar `cur = sig;` y al concluir dejar `*cabeza = NULL`.

**Comparación / Errores comunes**:
- Hacer `free(cur); cur = cur->siguiente;` lee memoria ya liberada; guarda siempre `Nodo *sig = cur->siguiente;` antes de liberar `cur`.
- Olvidar inicializar `nuevo->siguiente = NULL;` deja un puntero basura que hace que el recorrido lea fuera de control.
- Liberar únicamente `free(cabeza)` solo libera el primer nodo y fuga el resto de la lista.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Nodo enlazado**: `Nodo` contiene `valor` y `struct Nodo *siguiente`.
2. **Paso 2 — Inserción al frente**: `nuevo->siguiente = cabeza;` enlaza el nuevo nodo delante y luego `cabeza = nuevo;`.
3. **Paso 3 — Recorrido seguro**: `cur` visita `30 -> 20 -> 10 -> NULL` deteniéndose cuando `cur == NULL`.
4. **Paso 4 — Destrucción sin *use-after-free***: Guarda `sig = cur->siguiente` → `free(cur)` → `cur = sig` hasta vaciar todo.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Construir al frente, imprimir y liberar limpiamente una lista enlazada*
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int valor;
    struct Nodo *siguiente;
} Nodo;

Nodo *crear_nodo(int valor) {
    Nodo *n = malloc(sizeof *n);
    if (n == NULL) return NULL;
    n->valor = valor;
    n->siguiente = NULL;
    return n;
}

void push_frente(Nodo **cabeza, int valor) {
    Nodo *n = crear_nodo(valor);
    if (n == NULL) return;
    n->siguiente = *cabeza;
    *cabeza = n;
}

void liberar_lista(Nodo **cabeza) {
    Nodo *cur = *cabeza;
    while (cur != NULL) {
        Nodo *sig = cur->siguiente;
        free(cur);
        cur = sig;
    }
    *cabeza = NULL;
}

int main(void) {
    Nodo *lista = NULL;
    push_frente(&lista, 10);
    push_frente(&lista, 20);
    push_frente(&lista, 30);

    for (const Nodo *cur = lista; cur != NULL; cur = cur->siguiente) {
        printf("%d -> ", cur->valor);
    }
    printf("NULL\n");

    liberar_lista(&lista);
    printf("Vacia: %d\n", lista == NULL);
    return 0;
}
```
- `expectedOutput`:
```text
30 -> 20 -> 10 -> NULL
Vacia: 1
```

2. *Suma y conteo de nodos en lista enlazada*
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    struct Nodo *siguiente;
} Nodo;

int main(void) {
    Nodo *n1 = malloc(sizeof *n1);
    Nodo *n2 = malloc(sizeof *n2);
    if (n1 == NULL || n2 == NULL) {
        free(n1);
        free(n2);
        return 1;
    }
    n1->dato = 7; n1->siguiente = n2;
    n2->dato = 13; n2->siguiente = NULL;

    int suma = 0;
    for (const Nodo *p = n1; p != NULL; p = p->siguiente) {
        suma += p->dato;
    }
    printf("Suma nodos: %d\n", suma);

    Nodo *cur = n1;
    while (cur != NULL) {
        Nodo *sig = cur->siguiente;
        free(cur);
        cur = sig;
    }
    return 0;
}
```
- `expectedOutput`:
```text
Suma nodos: 20
```

**Ejercicios prácticos**:

1. **`c-u7-l3-ex1` — Enlazar manualmente dos nodos y liberarlos** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Reservar dos nodos con `malloc`, enlazarlos con `->siguiente` y liberarlos ordenadamente.
   - **Enunciado**: Crea `Nodo *a` (valor `11`) y `Nodo *b` (valor `22`) con `malloc`, enlaza `a->siguiente = b;` y `b->siguiente = NULL;`, recorre desde `a` imprimiendo `11 22 ` y libera ambos nodos sin fugas.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int valor;
    struct Nodo *siguiente;
} Nodo;

int main(void) {
    // TODO: reserva a y b, enlázalos, imprímelos y libéralos
    return 0;
}
```
   - **expectedOutput**: `11 22 \n`
   - **Validación**: `mustContain: ["malloc(", "->siguiente", "free("]`.
   - **hint**: Comprueba `if (a == NULL || b == NULL) { free(a); free(b); return 1; }` antes de usarlos.

2. **`c-u7-l3-ex2` — Inserción al final (*append*) manteniendo orden de llegada** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Recorrer hasta el último nodo (`cur->siguiente != NULL`) o manejar lista vacía con `Nodo **cabeza`.
   - **Enunciado**: Implementa `bool push_final(Nodo **cabeza, int valor)` y `void liberar_lista(Nodo **cabeza)`. Inserta `5`, `15` y `25` en ese orden, recorre e imprime `5 15 25 ` y libera toda la lista.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Nodo {
    int valor;
    struct Nodo *siguiente;
} Nodo;

bool push_final(Nodo **cabeza, int valor) {
    // TODO: crea nodo, si *cabeza == NULL enlaza directo, si no busca el último
    return false;
}

void liberar_lista(Nodo **cabeza) {
    // TODO: libera todos los nodos y deja *cabeza = NULL
}

int main(void) {
    Nodo *lista = NULL;
    push_final(&lista, 5);
    push_final(&lista, 15);
    push_final(&lista, 25);
    for (const Nodo *p = lista; p != NULL; p = p->siguiente) printf("%d ", p->valor);
    printf("\n");
    liberar_lista(&lista);
    return 0;
}
```
   - **expectedOutput**: `5 15 25 \n`
   - **Validación**: `mustContain: ["Nodo **cabeza", "cur->siguiente != NULL", "free(cur)"]`.
   - **hint**: Si `*cabeza == NULL`, `*cabeza = nuevo; return true;`. Si no, avanza `Nodo *cur = *cabeza; while (cur->siguiente != NULL) cur = cur->siguiente; cur->siguiente = nuevo;`.

3. **`c-u7-l3-ex3` — Corregir *use-after-free* en destructor de lista** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar `free(cur); cur = cur->siguiente;` y corregirlo guardando `sig` antes de liberar.
   - **Enunciado**: El destructor `destruir` libera `cur` antes de leer `cur->siguiente` y no deja `lista = NULL`. Corrígelo para que cuente `2` nodos, libere limpiamente e imprima `Nodos: 2 | Limpio: 1`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int id;
    struct Nodo *siguiente;
} Nodo;

void destruir(Nodo **cabeza) {
    Nodo *cur = *cabeza;
    while (cur != NULL) {
        free(cur);
        cur = cur->siguiente;
    }
}

int main(void) {
    Nodo *n1 = malloc(sizeof *n1);
    Nodo *n2 = malloc(sizeof *n2);
    if (n1 == NULL || n2 == NULL) { free(n1); free(n2); return 1; }
    n1->id = 1; n1->siguiente = n2;
    n2->id = 2; n2->siguiente = NULL;

    int cuenta = 0;
    for (const Nodo *p = n1; p != NULL; p = p->siguiente) cuenta++;

    destruir(&n1);
    printf("Nodos: %d | Limpio: %d\n", cuenta, n1 == NULL);
    return 0;
}
```
   - **expectedOutput**: `Nodos: 2 | Limpio: 1\n`
   - **Validación**: `mustContain: ["Nodo *sig = cur->siguiente;", "*cabeza = NULL;"]`.
   - **hint**: Dentro del `while`, guarda `Nodo *sig = cur->siguiente;`, llama `free(cur);` y avanza `cur = sig;`; fuera del `while`, escribe `*cabeza = NULL;`.

4. **`c-u7-l3-ex4` — Buscar y eliminar el primer nodo coincidente en lista enlazada** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Reenlazar punteros al borrar un nodo (caso cabeza o nodo intermedio) y liberarlo con `free`.
   - **Enunciado**: Implementa `bool eliminar_primero(Nodo **cabeza, int objetivo)` que busque el primer nodo con `valor == objetivo`, lo desenlace de la lista (tanto si es `*cabeza` como si está después), lo libere con `free` y retorne `true` (o `false` si no existe). Con lista `10 -> 20 -> 30`, elimina `20`, imprime `10 30 ` y libera el resto de la lista.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Nodo {
    int valor;
    struct Nodo *siguiente;
} Nodo;

bool push_frente(Nodo **cabeza, int v) {
    Nodo *n = malloc(sizeof *n);
    if (n == NULL) return false;
    n->valor = v;
    n->siguiente = *cabeza;
    *cabeza = n;
    return true;
}

bool eliminar_primero(Nodo **cabeza, int objetivo) {
    // TODO: busca, desenlaza y libera el nodo objetivo
    return false;
}

void liberar(Nodo **cabeza) {
    Nodo *cur = *cabeza;
    while (cur != NULL) {
        Nodo *sig = cur->siguiente;
        free(cur);
        cur = sig;
    }
    *cabeza = NULL;
}

int main(void) {
    Nodo *lista = NULL;
    push_frente(&lista, 30);
    push_frente(&lista, 20);
    push_frente(&lista, 10);
    eliminar_primero(&lista, 20);
    for (const Nodo *p = lista; p != NULL; p = p->siguiente) printf("%d ", p->valor);
    printf("\n");
    liberar(&lista);
    return 0;
}
```
   - **expectedOutput**: `10 30 \n`
   - **Validación**: `mustContain: ["free(", "->siguiente"]`.
   - **hint**: Mantén `Nodo *prev = NULL; Nodo *cur = *cabeza;`. Cuando `cur->valor == objetivo`, si `prev == NULL`, `*cabeza = cur->siguiente;`, si no, `prev->siguiente = cur->siguiente;`; luego `free(cur); return true;`.

---

#### Lección U7-L04: Pilas (LIFO), colas circulares (FIFO) y búsqueda binaria (`bsearch`)

- **Código**: `U7-L04`
- **Título**: Pilas (LIFO), colas circulares (FIFO) y búsqueda binaria (`bsearch`)
- **previousTitles**: `[]`
- **Duración estimada**: 30 min
- **xpReward**: 50
- **Prerequisito**: `U7-L03`

**Objetivo pedagógico y Contexto práctico**:
Implementar pilas (*LIFO*) sobre `struct` con índice de tope, colas circulares (*FIFO*) mediante aritmética modular `% CAP`, y localizar valores en arreglos ordenados en $O(\log n)$ tanto con búsqueda binaria iterativa como con `bsearch` de `<stdlib.h>` y su comparador `int (*)(const void*, const void*)`. Estas estructuras y algoritmos sustentan evaluadores de expresiones, colas de tareas por turnos y consultas rápidas sobre tablas ordenadas.

**Teoría detallada**:
Las estructuras lineales acotadas sobre `struct` evitan desplazamientos innecesarios cuando respetan su invariante de índices:
- **Pila (*LIFO*: último en entrar, primero en salir)**: almacena `int datos[CAP]` y `size_t tope` (cantidad actual de elementos, iniciada en `0`). `push` verifica `p->tope < CAP` antes de escribir `p->datos[p->tope++] = v;` y `pop` verifica `p->tope > 0` antes de leer `*out = p->datos[--p->tope];`.
- **Cola circular (*FIFO*: primero en entrar, primero en salir)**: mantiene `int datos[CAP]`, `size_t frente`, `size_t final` y `size_t tam`. Al encolar (`enqueue`) cuando `tam < CAP`: se escribe en `datos[final]`, se avanza `final = (final + 1) % CAP;` y se incrementa `tam++`. Al desencolar (`dequeue`) cuando `tam > 0`: se lee `datos[frente]`, se avanza `frente = (frente + 1) % CAP;` y se decrementa `tam--`. Mantener `tam` explícito distingue sin ambigüedad cuándo la cola está vacía (`tam == 0`) o llena (`tam == CAP`).
- **Búsqueda binaria iterativa ($O(\log n)$)**: sobre un arreglo previamente ordenado de menor a mayor, compara el elemento central `mid = izq + (der - izq) / 2` (fórmula segura que evita desbordamiento) y descarta la mitad donde no puede hallarse el objetivo.
- **`bsearch` en `<stdlib.h>`**: su firma es `void *bsearch(const void *clave, const void *base, size_t nmemb, size_t tam, int (*cmp)(const void *, const void *));`. El comparador recibe `const void *a` y `const void *b`, los convierte a `const int *` y retorna `(va > vb) - (va < vb)` (`-1`, `0` o `1` sin riesgo de desbordamiento aritmético). Devuelve el puntero al elemento hallado (cuyo índice es `(int)(res - arr)`) o `NULL` si no está presente.

**Comparación / Errores comunes**:
- Hacer `pop` o `dequeue` sin comprobar si la estructura está vacía (`tope == 0` o `tam == 0`), provocando subdesbordamiento de índice.
- Omitir `% CAP` en la cola circular o no llevar el contador `tam`, confundiendo cola llena con vacía cuando `frente == final`.
- Usar búsqueda binaria o `bsearch` sobre un arreglo desordenado, o escribir `while (izq < der)` cuando `der = n - 1` (omite verificar el caso `izq == der`).
- Escribir `return *(const int *)a - *(const int *)b;` en el comparador cuando existen valores extremos como `INT_MIN` y `INT_MAX` (la resta con signo puede desbordar); usa `(va > vb) - (va < vb)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Pila LIFO**: `push(4)`, `push(8)`, `push(12)` dejan `tope = 3`; el primer `pop` extrae `12` y deja `tope = 2`.
2. **Paso 2 — Cola circular FIFO**: Con `CAP = 3`, tras extraer índice `0`, `enqueue` envuelve `final = (2 + 1) % 3 = 0` reutilizando el hueco inicial sin mover datos.
3. **Paso 3 — Búsqueda binaria iterativa**: Cada comparación divide el rango `[izq, der]` a la mitad mediante `mid = izq + (der - izq) / 2`.
4. **Paso 4 — `bsearch` estándar**: `int *res = bsearch(&clave, datos, n, sizeof datos[0], cmp_int);` localiza la dirección exacta o retorna `NULL`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Pila LIFO y cola circular FIFO sobre `struct` acotados*
```c
#include <stdio.h>
#include <stdbool.h>
#include <stddef.h>

#define CAP 4

typedef struct {
    int datos[CAP];
    size_t tope;
} Pila;

typedef struct {
    int datos[CAP];
    size_t frente;
    size_t final;
    size_t tam;
} Cola;

bool push(Pila *p, int v) {
    if (p->tope >= CAP) return false;
    p->datos[p->tope++] = v;
    return true;
}

bool pop(Pila *p, int *out) {
    if (p->tope == 0) return false;
    *out = p->datos[--p->tope];
    return true;
}

bool enqueue(Cola *c, int v) {
    if (c->tam >= CAP) return false;
    c->datos[c->final] = v;
    c->final = (c->final + 1) % CAP;
    c->tam++;
    return true;
}

bool dequeue(Cola *c, int *out) {
    if (c->tam == 0) return false;
    *out = c->datos[c->frente];
    c->frente = (c->frente + 1) % CAP;
    c->tam--;
    return true;
}

int main(void) {
    Pila p = { .tope = 0 };
    Cola c = { .frente = 0, .final = 0, .tam = 0 };
    push(&p, 1); push(&p, 2);
    enqueue(&c, 1); enqueue(&c, 2);
    int sp = 0, sq = 0;
    pop(&p, &sp);
    dequeue(&c, &sq);
    printf("Pila(LIFO): %d | Cola(FIFO): %d\n", sp, sq);
    return 0;
}
```
- `expectedOutput`:
```text
Pila(LIFO): 2 | Cola(FIFO): 1
```

2. *Búsqueda binaria iterativa y `bsearch` de `<stdlib.h>`*
```c
#include <stdio.h>
#include <stdlib.h>
#include <stddef.h>

int buscar_binaria(const int *arr, size_t n, int objetivo) {
    size_t izq = 0, der = n;
    while (izq < der) {
        size_t mid = izq + (der - izq) / 2;
        if (arr[mid] == objetivo) return (int)mid;
        if (arr[mid] < objetivo) izq = mid + 1;
        else der = mid;
    }
    return -1;
}

int cmp_int(const void *a, const void *b) {
    int va = *(const int *)a;
    int vb = *(const int *)b;
    return (va > vb) - (va < vb);
}

int main(void) {
    int datos[] = {5, 12, 19, 27, 34, 48};
    size_t n = sizeof(datos) / sizeof(datos[0]);
    int idx = buscar_binaria(datos, n, 27);
    int clave = 34;
    int *res = bsearch(&clave, datos, n, sizeof(datos[0]), cmp_int);
    printf("Manual: %d | bsearch: %d\n", idx, res != NULL ? (int)(res - datos) : -1);
    return 0;
}
```
- `expectedOutput`:
```text
Manual: 3 | bsearch: 4
```

**Ejercicios prácticos**:

1. **`c-u7-l4-ex1` — Pila LIFO con `push` y `pop` verificados** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Implementar operaciones `push` y `pop` sobre un `struct Pila` verificando capacidad y pila vacía.
   - **Enunciado**: Completa `push` y `pop` en `Pila`. En `main`, apila `4`, `8`, `12`, extrae dos valores en `a` y `b` e imprime `Pop1: 12 | Pop2: 8 | Queda: 4`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdbool.h>
#include <stddef.h>

#define CAP 5

typedef struct {
    int datos[CAP];
    size_t tope;
} Pila;

bool push(Pila *p, int v) {
    // TODO: valida capacidad y apila v
    return false;
}

bool pop(Pila *p, int *out) {
    // TODO: valida pila no vacía y extrae en *out
    return false;
}

int main(void) {
    Pila p = { .tope = 0 };
    push(&p, 4); push(&p, 8); push(&p, 12);
    int a = 0, b = 0;
    pop(&p, &a);
    pop(&p, &b);
    printf("Pop1: %d | Pop2: %d | Queda: %d\n", a, b, p.datos[p.tope - 1]);
    return 0;
}
```
   - **expectedOutput**: `Pop1: 12 | Pop2: 8 | Queda: 4\n`
   - **Validación**: `mustContain: ["p->tope >= CAP", "p->tope == 0", "--p->tope"]`.
   - **hint**: En `push`: `if (p->tope >= CAP) return false; p->datos[p->tope++] = v; return true;`. En `pop`: `if (p->tope == 0) return false; *out = p->datos[--p->tope]; return true;`.

2. **`c-u7-l4-ex2` — Cola circular FIFO con envoltura modular `% CAP`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Manejar índices circulares `(idx + 1) % CAP` y el contador `tam` en una cola acotada.
   - **Enunciado**: Implementa `enqueue` y `dequeue` sobre `Cola` con `CAP = 3`. En `main` ya se encolan `100` y `200`, se desencola uno, y luego se encolan `300` y `400` (envolviendo `final` a `0`). Al vaciar la cola debe imprimir `200 300 400 `.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdbool.h>
#include <stddef.h>

#define CAP 3

typedef struct {
    int datos[CAP];
    size_t frente;
    size_t final;
    size_t tam;
} Cola;

bool enqueue(Cola *c, int v) {
    // TODO: inserta en c->final y avanza módulo CAP
    return false;
}

bool dequeue(Cola *c, int *out) {
    // TODO: extrae de c->frente y avanza módulo CAP
    return false;
}

int main(void) {
    Cola c = { .frente = 0, .final = 0, .tam = 0 };
    int x = 0;
    enqueue(&c, 100);
    enqueue(&c, 200);
    dequeue(&c, &x);
    enqueue(&c, 300);
    enqueue(&c, 400);
    while (dequeue(&c, &x)) printf("%d ", x);
    printf("\n");
    return 0;
}
```
   - **expectedOutput**: `200 300 400 \n`
   - **Validación**: `mustContain: ["% CAP", "c->tam >= CAP", "c->tam == 0"]`.
   - **hint**: Actualiza `c->final = (c->final + 1) % CAP; c->tam++;` en `enqueue` y `c->frente = (c->frente + 1) % CAP; c->tam--;` en `dequeue`.

3. **`c-u7-l4-ex3` — Corregir límite de búsqueda binaria iterativa** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Depurar el error clásico *off-by-one* `while (izq < der)` cuando `der = n - 1` y prevenir desbordamiento al calcular `mid`.
   - **Enunciado**: La función `buscar_idx` usa `while (izq < der)` con `der = n - 1`, por lo que falla cuando el objetivo (`42`) está en el último índice. Corrígela usando `while (izq <= der)` y `izq + (der - izq) / 2` para imprimir `Indice: 4`.
   - **initialCode**:
```c
#include <stdio.h>

int buscar_idx(const int *arr, int n, int objetivo) {
    int izq = 0, der = n - 1;
    while (izq < der) {
        int mid = (izq + der) / 2;
        if (arr[mid] == objetivo) return mid;
        if (arr[mid] < objetivo) izq = mid + 1;
        else der = mid - 1;
    }
    return -1;
}

int main(void) {
    int v[5] = {7, 14, 21, 35, 42};
    printf("Indice: %d\n", buscar_idx(v, 5, 42));
    return 0;
}
```
   - **expectedOutput**: `Indice: 4\n`
   - **Validación**: `mustContain: ["izq <= der", "izq + (der - izq) / 2"]`.
   - **hint**: Cambia `izq < der` por `izq <= der` y `(izq + der) / 2` por `izq + (der - izq) / 2`.

4. **`c-u7-l4-ex4` — Búsqueda estándar con `bsearch` y comparador `const void*`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Escribir un comparador seguro `int (*)(const void*, const void*)` e interpretar el puntero o `NULL` que devuelve `bsearch`.
   - **Enunciado**: Implementa `int cmp_int(const void *a, const void *b)` usando `(va > vb) - (va < vb)`. En `main`, busca `k1 = 33` y `k2 = 99` dentro de `v = {11, 22, 33, 44, 55}` con `bsearch` e imprime `33->idx:2 | 99->NO`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

int cmp_int(const void *a, const void *b) {
    // TODO: convierte a const int * y retorna (va > vb) - (va < vb)
    return 0;
}

int main(void) {
    int v[5] = {11, 22, 33, 44, 55};
    int k1 = 33, k2 = 99;
    // TODO: invoca bsearch para k1 y k2 e imprime "33->idx:2 | 99->NO\n"
    return 0;
}
```
   - **expectedOutput**: `33->idx:2 | 99->NO\n`
   - **Validación**: `mustContain: ["bsearch(", "const int *", "(va > vb) - (va < vb)"]`.
   - **hint**: `int *r1 = bsearch(&k1, v, 5, sizeof v[0], cmp_int);` y calcula el índice como `(int)(r1 - v)` cuando `r1 != NULL`.

---

#### Lección U7-L05: Manejo de archivos con `FILE*` (`fopen`, `fgets`, `fprintf`, `fclose`)

- **Código**: `U7-L05`
- **Título**: Manejo de archivos con `FILE*` (`fopen`, `fgets`, `fprintf`, `fclose`)
- **previousTitles**: `[]`
- **Duración estimada**: 30 min
- **xpReward**: 50
- **Prerequisito**: `U7-L04`

**Objetivo pedagógico y Contexto práctico**:
Crear, añadir contenido y leer archivos de texto mediante flujos `FILE*` de `<stdio.h>` (`fopen`, `fprintf`, `fputs`, `fgets` y `fclose`) sobre rutas relativas en el directorio temporal de ejecución, comprobando siempre `== NULL` al abrir y cerrando cada flujo de forma ordenada. En herramientas de registro (*logs*), persistencia local y procesamiento de reportes línea por línea, dominar `FILE*` evita pérdidas de datos y desbordamientos de búfer.

**Teoría detallada**:
Un archivo abierto en C se representa mediante un puntero opaco `FILE *`:
- **Apertura (`fopen(ruta, modo)`)**:
  - `"w"`: crea un archivo nuevo o **trunca (vacía)** uno existente para escritura.
  - `"r"`: abre un archivo existente para solo lectura; devuelve `NULL` si no existe.
  - `"a"`: abre para escritura añadiendo siempre al final (*append*), creándolo si no existe.
- **Verificación obligatoria contra `NULL`**: inmediatamente tras `fopen`, comprueba `if (fp == NULL) return 1;`. Usar un `FILE *` nulo produce comportamiento indefinido.
- **Escritura (`fprintf` vs. `fputs`)**: `fprintf(fp, "Evento:%d\n", id)` formatea datos igual que `printf` sobre `fp`. `fputs("Estado:OK\n", fp)` escribe una cadena literal o ya construida sin interpretar `%`, siendo más segura frente a textos arbitrarios porque evita fallos de cadena de formato.
- **Lectura acotada (`fgets(buf, sizeof buf, fp)`)**: lee como máximo `sizeof buf - 1` caracteres hasta `'\n'` o fin de archivo (`EOF`), conserva `'\n'` si cupo y garantiza `'\0'`. El idioma correcto para recorrer todo un archivo es `while (fgets(buf, sizeof buf, fp) != NULL)`.
- **Cierre y volcado (`fclose(fp); fp = NULL;`)**: vacía los búferes pendientes de escritura y libera el descriptor del sistema. Si acabas de escribir con `"w"` y deseas leer el mismo archivo a continuación, **debes** llamar a `fclose(fp)` antes de reabrirlo en modo `"r"`.

**Comparación / Errores comunes**:
- Escribir bucles `while (!feof(fp))` antes de llamar a `fgets`: `feof` solo se activa *después* de intentar leer pasado el final, provocando procesar una línea fantasma repetida. Usa siempre `while (fgets(buf, sizeof buf, fp) != NULL)`.
- Abrir con `"r"` después de escribir con `"w"` sin haber llamado primero a `fclose(fp)`: los datos pueden permanecer en el búfer sin haberse escrito al archivo.
- Pasar un puntero `FILE *` sin verificar `if (fp == NULL)` tras `fopen`.
- Usar funciones inseguras sin límite de búfer como `gets` (eliminada en C11) o rutas absolutas fuera del directorio de trabajo del sandbox.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Apertura segura `"w"`**: `FILE *fp = fopen("bitacora.txt", "w");` crea el archivo en el directorio de trabajo y `if (fp == NULL)` intercepta cualquier fallo.
2. **Paso 2 — Escritura y volcado**: `fprintf` y `fputs` escriben en el búfer del flujo; `fclose(fp); fp = NULL;` garantiza el guardado completo antes de releer.
3. **Paso 3 — Lectura acotada `"r"`**: `while (fgets(linea, sizeof linea, fp) != NULL)` lee línea a línea respetando el tamaño del arreglo.
4. **Paso 4 — Modo `"a"` acumulativo**: Abrir con `"a"` conserva las líneas previas y anexa las nuevas al final del archivo.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Crear `"bitacora.txt"` con `"w"`, cerrarlo y leerlo línea por línea con `fgets`*
```c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("bitacora.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "Evento:%d\n", 101);
    fputs("Estado:OK\n", fp);
    fclose(fp);
    fp = NULL;

    fp = fopen("bitacora.txt", "r");
    if (fp == NULL) return 1;
    char linea[64];
    while (fgets(linea, sizeof linea, fp) != NULL) {
        printf("%s", linea);
    }
    fclose(fp);
    fp = NULL;
    return 0;
}
```
- `expectedOutput`:
```text
Evento:101
Estado:OK
```

2. *Anexar líneas en modo `"a"` y contar registros en `"conteo.txt"`*
```c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("conteo.txt", "w");
    if (fp == NULL) return 1;
    fputs("Uno\n", fp);
    fclose(fp);

    fp = fopen("conteo.txt", "a");
    if (fp == NULL) return 1;
    fputs("Dos\n", fp);
    fputs("Tres\n", fp);
    fclose(fp);

    fp = fopen("conteo.txt", "r");
    if (fp == NULL) return 1;
    char buf[32];
    int lineas = 0;
    while (fgets(buf, sizeof buf, fp) != NULL) {
        lineas++;
    }
    fclose(fp);
    fp = NULL;

    printf("Total lineas: %d\n", lineas);
    return 0;
}
```
- `expectedOutput`:
```text
Total lineas: 3
```

**Ejercicios prácticos**:

1. **`c-u7-l5-ex1` — Ciclo básico escribir, cerrar y leer con `fgets`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Abrir `"saludo.txt"` en `"w"`, cerrar con `fclose`, reabrir en `"r"` y leer una línea con `fgets`.
   - **Enunciado**: Abre `"saludo.txt"` en modo `"w"`, verifica `NULL`, escribe `"C11-OK\n"` con `fputs` y cierra `fp`. Luego reábrelo en `"r"`, lee en `char buf[32];` con `fgets` e imprime `Leido: C11-OK`. Cierra el flujo dejando `fp = NULL`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    // TODO: escribe "C11-OK\n" en "saludo.txt", cierra, reabre en "r", lee con fgets e imprime
    return 0;
}
```
   - **expectedOutput**: `Leido: C11-OK\n`
   - **Validación**: `mustContain: ["fopen(\"saludo.txt\"", "if (fp == NULL)", "fgets(", "fclose("]`.
   - **hint**: `fgets` conserva el `\n` leído, así que `printf("Leido: %s", buf);` imprime el salto de línea automáticamente.

2. **`c-u7-l5-ex2` — Escritura formateada `"w"` y anexado `"a"` en `"tabla.txt"`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar `fprintf` en modo `"w"`, extensión posterior con modo `"a"` y conteo de líneas en modo `"r"`.
   - **Enunciado**: Escribe `3` líneas `"Item-%d:%d\n"` (`i = 1..3`, valor `i * 10`) en `"tabla.txt"` con `"w"` y cierra. Después ábrelo en modo `"a"`, añade `"Item-4:40\n"` y cierra. Por último ábrelo en `"r"`, cuenta cuántas líneas tiene usando `fgets` e imprime `Lineas: 4`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    // TODO: crea "tabla.txt" con 3 filas ("w"), anexa 1 fila ("a") y cuenta líneas ("r")
    return 0;
}
```
   - **expectedOutput**: `Lineas: 4\n`
   - **Validación**: `mustContain: ["\"w\"", "\"a\"", "\"r\"", "fprintf(", "fgets("]`.
   - **hint**: Usa un bucle `while (fgets(buf, sizeof buf, fp) != NULL) lineas++;` tras abrir `"tabla.txt"` en `"r"`.

3. **`c-u7-l5-ex3` — Corregir cierre sin validar `NULL` y bucle `!feof`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Validar `falta != NULL` antes de llamar `fclose(falta)` sobre un archivo inexistente y reemplazar `while (!feof(fp))` por `while (fgets(...) != NULL)`.
   - **Enunciado**: El código siguiente intenta cerrar `falta` sin comprobar `!= NULL` (provocando un fallo cuando `"faltante.txt"` no existe) y además usa `while (!feof(fp))` (contando una línea extra en `"registro.txt"`). Corrígelo para imprimir `Falta: 1 | Leidas: 2`.
   - **initialCode**:
```c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("registro.txt", "w");
    if (fp == NULL) return 1;
    fputs("A\nB\n", fp);
    fclose(fp);

    FILE *falta = fopen("faltante.txt", "r");
    int falta_ok = (falta == NULL);
    fclose(falta);

    fp = fopen("registro.txt", "r");
    if (fp == NULL) return 1;
    char buf[16];
    int leidas = 0;
    while (!feof(fp)) {
        if (fgets(buf, sizeof buf, fp) != NULL) leidas++;
        else leidas++;
    }
    fclose(fp);
    fp = NULL;

    printf("Falta: %d | Leidas: %d\n", falta_ok, leidas);
    return 0;
}
```
   - **expectedOutput**: `Falta: 1 | Leidas: 2\n`
   - **Validación**: `mustContain: ["if (falta != NULL)", "while (fgets("]`, `mustNotContain: ["feof("]`.
   - **hint**: Protege `fclose(falta)` con `if (falta != NULL)` y reemplaza todo el bloque `while (!feof(fp)) { ... }` por `while (fgets(buf, sizeof buf, fp) != NULL) leidas++;`.

4. **`c-u7-l5-ex4` — Guardar arreglo de enteros en `"datos.txt"` y sumar al releer** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Persistir datos numéricos con `fprintf`, releer línea por línea con `fgets` y parsear enteros de forma segura con `strtol`.
   - **Enunciado**: Guarda `{12, 25, 33}` en `"datos.txt"` (un número por línea con `fprintf(fp, "%d\n", ...)`), cierra el archivo, reábrelo en `"r"`, lee cada línea con `fgets` sumando su valor mediante `strtol(linea, NULL, 10)` y cierra limpiamente. Imprime `Archivo suma: 70`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int valores[3] = {12, 25, 33};
    // TODO: escribe valores en "datos.txt", cierra, reabre en "r", suma con strtol y cierra
    return 0;
}
```
   - **expectedOutput**: `Archivo suma: 70\n`
   - **Validación**: `mustContain: ["fopen(\"datos.txt\"", "fprintf(", "fgets(", "strtol(", "fclose("]`.
   - **hint**: En lectura: `long suma = 0; while (fgets(linea, sizeof linea, fp) != NULL) suma += strtol(linea, NULL, 10);`.

---

#### Examen de la Unidad 7: Memoria dinámica y estructuras enlazadas

- **XP por aprobación**: 60 XP
- **Prerequisito**: `U7-L05`
- **Propósito**: Validar el dominio integral de `malloc`, `calloc`, `realloc` seguro, listas enlazadas dinámicas, pilas (LIFO), colas circulares (FIFO), búsqueda binaria (`bsearch`) y flujos de archivo `FILE*` para completar el curso de C11.

##### Parte 1 — Teoría

1. **`c-u7-q1`** *(Tema: `malloc` vs. `calloc`)*
   - **Enunciado**: ¿Qué diferencia principal existe entre `malloc(n * sizeof(int))` y `calloc(n, sizeof(int))`?
   - **Opciones**:
     - `A`: `malloc` inicializa todo en `-1`; `calloc` no verifica límites.
     - `B`: `calloc` inicializa todos los bytes reservados en `0`, mientras `malloc` deja memoria sin inicializar.
     - `C`: `calloc` libera la memoria automáticamente al retornar de la función.
     - `D`: `malloc` vive en la pila (*stack*) y `calloc` en el *heap*.
   - **Respuesta correcta**: `B`
   - **Explicación**: Ambas asignan memoria en el *heap* y exigen `free`, pero `calloc` además pone a cero todos los bytes asignados.

2. **`c-u7-q2`** *(Tema: Puntero temporal en `realloc`)*
   - **Enunciado**: ¿Por qué es un error escribir `p = realloc(p, nuevo_tam);` directamente?
   - **Opciones**:
     - `A`: Porque `realloc` no puede usarse sobre punteros de `malloc`.
     - `B`: Porque `realloc` siempre libera `p` aunque falle.
     - `C`: Porque si `realloc` falla y retorna `NULL`, se pierde la dirección del bloque original provocando una fuga de memoria.
     - `D`: Porque `realloc` solo reduce tamaños.
   - **Respuesta correcta**: `C`
   - **Explicación**: Cuando `realloc` falla, devuelve `NULL` pero deja intacto el bloque original; guardarlo en un `tmp` permite liberar `p` ordenadamente si `tmp == NULL`.

3. **`c-u7-q3`** *(Tema: Punteros colgantes)*
   - **Enunciado**: ¿Qué práctica previene accidentes tras liberar un bloque con `free(ptr);`?
   - **Opciones**:
     - `A`: Volver a llamar `free(ptr);` una segunda vez.
     - `B`: Asignar `ptr = NULL;` inmediatamente después de `free(ptr);`.
     - `C`: Incrementar `ptr++` antes de retornar.
     - `D`: Leer `*ptr` una última vez para confirmar que se borró.
   - **Respuesta correcta**: `B`
   - **Explicación**: Anular `ptr = NULL` evita punteros colgantes (*use-after-free*) y hace seguro un eventual `free(ptr)` posterior porque `free(NULL)` no hace nada.

4. **`c-u7-q4`** *(Tema: Listas enlazadas y destrucción)*
   - **Enunciado**: ¿Por qué es incorrecto liberar una lista enlazada con `while (cur != NULL) { free(cur); cur = cur->siguiente; }`?
   - **Opciones**:
     - `A`: Porque `cur->siguiente` se lee después de haber liberado `cur` (*use-after-free*).
     - `B`: Porque `while` no puede recorrer punteros.
     - `C`: Porque `free` también borra `NULL`.
     - `D`: Porque el último nodo nunca puede liberarse.
   - **Respuesta correcta**: `A`
   - **Explicación**: Hay que guardar `Nodo *sig = cur->siguiente;` en una variable temporal antes de llamar a `free(cur);`.

5. **`c-u7-q5`** *(Tema: Estructura autorreferenciada)*
   - **Enunciado**: Dentro de `typedef struct Nodo { int v; struct Nodo *sig; } Nodo;`, ¿por qué el campo `sig` se escribe como `struct Nodo *` y no simplemente `Nodo *`?
   - **Opciones**:
     - `A`: Porque `typedef` no admite punteros.
     - `B`: Porque en ese punto dentro de las llaves el alias `Nodo` aún no ha terminado de declararse.
     - `C`: Porque `struct Nodo *` ocupa menos bytes que `Nodo *`.
     - `D`: Porque `sig` debe apuntar siempre a `void`.
   - **Respuesta correcta**: `B`
   - **Explicación**: La etiqueta `struct Nodo` ya está visible desde la apertura `{`, mientras el alias `Nodo` del `typedef` solo existe al final de la declaración.

6. **`c-u7-q6`** *(Tema: Colas circulares y `bsearch`)*
   - **Enunciado**: En una cola circular de capacidad `CAP` sobre arreglo, ¿cómo avanza el índice `final` al encolar, y qué requisito exige `bsearch` de `<stdlib.h>` sobre el arreglo consultado?
   - **Opciones**:
     - `A`: `final++` sin módulo; `bsearch` ordena automáticamente el arreglo antes de buscar.
     - `B`: `final = (final + 1) * CAP`; `bsearch` solo acepta arreglos de cadenas.
     - `C`: `final = CAP - 1`; `bsearch` devuelve siempre el índice entero del elemento.
     - `D`: `final = (final + 1) % CAP`; `bsearch` exige que el arreglo esté previamente ordenado según el comparador `int (*)(const void *, const void *)`.
   - **Respuesta correcta**: `D`
   - **Explicación**: La aritmética modular `% CAP` reutiliza el inicio del arreglo al envolver; `bsearch` aplica búsqueda binaria y solo funciona si los datos ya están ordenados bajo el mismo criterio del comparador.

7. **`c-u7-q7`** *(Tema: Flujos `FILE*`, `fgets` y cierre)*
   - **Enunciado**: ¿Por qué debe evitarse `while (!feof(fp))` al leer con `fgets(buf, sizeof buf, fp)`, y qué paso es indispensable tras escribir con `"w"` antes de reabrir el mismo archivo en modo `"r"`?
   - **Opciones**:
     - `A`: `feof` borra el archivo automáticamente al terminar; `"w"` no requiere cerrarse.
     - `B`: `fgets` solo lee archivos binarios; `fclose` limpia el arreglo `buf`.
     - `C`: `feof` solo se activa después de intentar leer pasado el final (provocando una iteración extra), y debe llamarse a `fclose(fp)` para volcar los búferes antes de reabrir con `"r"`.
     - `D`: `feof` devuelve verdadero al abrir con `"r"`; `"w"` añade al final sin truncar.
   - **Respuesta correcta**: `C`
   - **Explicación**: El patrón seguro en C es `while (fgets(buf, sizeof buf, fp) != NULL)`, y `fclose(fp)` vacía el búfer de escritura y libera el descriptor antes de una nueva apertura en lectura.

##### Parte 2 — Práctica

1. **`c-u7-p1` — Arreglo dinámico con `calloc` y ampliación segura con `realloc`**
   - **Habilidad evaluada**: Combinar `calloc`, verificación `== NULL`, ampliación con `realloc` mediante puntero temporal y `free`.
   - **Enunciado**: Reserva `3` enteros puestos a cero con `calloc`, asigna `10` a `arr[1]`, luego amplía el bloque a `5` enteros usando un puntero temporal `tmp` en `realloc`. Inicializa `arr[3] = 20;` y `arr[4] = 30;`, suma los `5` elementos, imprime `Suma total: 60` y libera `arr` dejándolo en `NULL`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = calloc(3, sizeof *arr);
    if (arr == NULL) return 1;
    arr[1] = 10;

    // TODO: amplía a 5 elementos con realloc seguro, inicializa [3] y [4], suma, imprime y libera
    return 0;
}
```
   - **expectedOutput**: `Suma total: 60\n`
   - **Validación**: `mustContain: ["calloc(", "realloc(", "tmp == NULL", "free(arr)", "arr = NULL"]`.
   - **hint**: `int *tmp = realloc(arr, 5 * sizeof *arr); if (tmp == NULL) { free(arr); return 1; } arr = tmp;`. Recuerda que `arr[0]` y `arr[2]` vienen en `0` por `calloc`, pero `arr[3]` y `arr[4]` deben asignarse explícitamente.

2. **`c-u7-p2` — Lista enlazada filtrada con creación y destrucción sin fugas**
   - **Habilidad evaluada**: Construir una lista enlazada en orden de entrada desde un arreglo estático, contar/sumar y liberar todos los nodos.
   - **Enunciado**: Con `typedef struct Nodo { int valor; struct Nodo *siguiente; } Nodo;`, recorre el arreglo `{4, 15, 8, 23, 12}` e inserta al final (usando `push_final`) únicamente los valores `>= 10`. Recorre la lista resultante imprimiendo sus valores y su suma (`15 23 12 | Suma: 50`), y libera todos los nodos dejando `lista == NULL`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Nodo {
    int valor;
    struct Nodo *siguiente;
} Nodo;

bool push_final(Nodo **cabeza, int valor) {
    // TODO: reserva nodo, valida NULL y enlaza al final
    return false;
}

void liberar_lista(Nodo **cabeza) {
    // TODO: libera sin use-after-free y asigna *cabeza = NULL
}

int main(void) {
    int entrada[] = {4, 15, 8, 23, 12};
    Nodo *lista = NULL;
    for (int i = 0; i < 5; i++) {
        if (entrada[i] >= 10) {
            if (!push_final(&lista, entrada[i])) {
                liberar_lista(&lista);
                return 1;
            }
        }
    }
    int suma = 0;
    for (const Nodo *p = lista; p != NULL; p = p->siguiente) {
        printf("%d ", p->valor);
        suma += p->valor;
    }
    printf("| Suma: %d\n", suma);
    liberar_lista(&lista);
    return 0;
}
```
   - **expectedOutput**: `15 23 12 | Suma: 50\n`
   - **Validación**: `mustContain: ["malloc(", "Nodo *sig = cur->siguiente;", "free(cur)", "*cabeza = NULL"]`.
   - **hint**: En `push_final`, recuerda inicializar `nuevo->siguiente = NULL;` antes de enlazar al final.

3. **`c-u7-p3` — Registro en `FILE*`, pila LIFO y búsqueda con `bsearch`**
   - **Habilidad evaluada**: Integrar escritura/lectura de archivos con `FILE*`, pila LIFO sobre `struct` y búsqueda binaria estándar con `bsearch`.
   - **Enunciado**: Escribe los valores ordenados `15`, `30` y `45` en `"sensores.txt"` (un entero por línea con `fprintf`), cierra con `fclose`, reabre en `"r"` y apila cada valor leído con `fgets` + `strtol` dentro de una `Pila` (`CAP 4`). Extrae el último valor apilado (`pop`) y usa `bsearch` con `cmp_int` para localizar `30` dentro de `lecturas`. Imprime `Tope: 45 | Encontrado: 30`.
   - **initialCode**:
```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define CAP 4

typedef struct {
    int datos[CAP];
    int tope;
} Pila;

bool push(Pila *p, int v) {
    // TODO: valida capacidad y apila v
    return false;
}

bool pop(Pila *p, int *out) {
    // TODO: valida pila no vacía y extrae en *out
    return false;
}

int cmp_int(const void *a, const void *b) {
    // TODO: comparador para bsearch
    return 0;
}

int main(void) {
    int lecturas[3] = {15, 30, 45};
    // TODO: guarda lecturas en "sensores.txt", relee a Pila, extrae tope y busca 30 con bsearch
    return 0;
}
```
   - **expectedOutput**: `Tope: 45 | Encontrado: 30\n`
   - **Validación**: `mustContain: ["fopen(\"sensores.txt\"", "fgets(", "strtol(", "bsearch(", "fclose("]`.
   - **hint**: Tras leer cada línea en `buf`, llama `push(&p, (int)strtol(buf, NULL, 10));`. En `bsearch`, pasa `&clave, lecturas, 3, sizeof lecturas[0], cmp_int`.

---

## 4. Checklist de compatibilidad sandbox y validación

### Verificación técnica frente al sandbox de C en CodeNexus

| Requisito técnico | Estado / Regla aplicada en este currículo |
| --- | --- |
| **Compilación con `gcc -std=c11`** | Las 28 lecciones, 56 `RunnableExample`, 112 ejercicios y 16 retos prácticos de examen compilan en un único archivo `.c` bajo `gcc -std=c11` (límite de 15 s de compilación y 5 s de ejecución). |
| **Cabeceras estándar permitidas** | Se utilizan únicamente cabeceras estándar seguras de C11: `<stdio.h>`, `<stdlib.h>`, `<string.h>`, `<stdint.h>`, `<stdbool.h>`, `<ctype.h>`, `<limits.h>` y `<stddef.h>`. |
| **Cero funciones matemáticas de `-lm`** | Prohibición estricta aplicada: ninguna lección, ejemplo, ejercicio o examen invoca `sqrt`, `pow`, `sin`, `cos`, `log`, `floor` ni `ceil` de `<math.h>` (las potencias enteras en `U3-L03` se implementan con aritmética entera pura). |
| **Cero `stdin` interactivo y cero rutas externas** | Ningún fragmento usa `scanf`, `fgets(stdin)`, `getchar` ni llamadas de red. En `U7-L05` y `c-u7-p3`, `fopen` opera exclusivamente sobre rutas relativas dentro del directorio temporal (`TemporaryDirectory`) creado por `worker.py` en el sandbox. |
| **Determinismo absoluto de `stdout`** | Nunca se imprimen direcciones volátiles con `%p`; en punteros (`U4`, `U5-L05` y `U7`) se usan comparaciones booleanas (`p == &x`, `p == NULL`), desplazamientos relativos (`(int)(p - base)`), anchos exactos (`sizeof(uint8_t)`..`sizeof(int64_t)`) y valores deterministas. |
| **Cero fugas de memoria y disciplina `NULL`** | Toda asignación con `malloc`, `calloc` y `realloc` verifica `== NULL`, usa puntero temporal `tmp` al redimensionar y libera con `free` + `= NULL` antes de finalizar; todo flujo `FILE*` verifica `== NULL` y cierra con `fclose(fp); fp = NULL;`. |
| **Cero palabras prohibidas sobre acreditaciones** | Documento 100 % libre de términos de acreditación externa; los 7 exámenes validan dominio teórico/práctico, otorgan 60 XP c/u y desbloquean la unidad siguiente. |
| **Reconciliación integral de base de datos** | Los 7 slugs heredados (`c-core-protocol`, `c-logic-gates`, `c-memory-pointers`, `c-data-blocks`, `c-modular-functions`, `c-complex-constructs`, `c-dynamic-memory`) y los 40 pares `title` / `previousTitle` de `backend/prisma/seeds/c.ts` quedan reconciliados en la Sección 2 y en `previousTitles` de cada lección (las lecciones nuevas `U5-L05`, `U7-L04` y `U7-L05` declaran `previousTitles: []`). |
