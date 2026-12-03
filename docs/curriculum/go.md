# Curso de Go — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Lenguaje** | Go (`slug: "go"`) |
| **Versión objetivo del compilador** | Go 1.23+ (compatible con biblioteca estándar moderna: `slices`, `cmp`, `errors`, `context`, `encoding/json`) |
| **Biblioteca disponible en sandbox** | Exclusivamente biblioteca estándar de Go (`fmt`, `strings`, `strconv`, `slices`, `unicode/utf8`, `bytes`, `io`, `errors`, `cmp`, `os`, `bufio`, `path/filepath`, `encoding/json`, `regexp`, `sync`, `context`, `time`) |
| **Modelo de ejecución en sandbox** | Archivo único `main.go` compilado y ejecutado con `GOMAXPROCS=1`, `CGO_ENABLED=0`, `GOCACHE=/tmp/go-cache`, sin `fmt.Scan` ni red externa; las prácticas de archivos usan rutas relativas dentro del `workspace` temporal |
| **Estructura curricular** | 7 unidades progresivas · 26 lecciones · 52 `RunnableExample` · 104 ejercicios prácticos únicos (`1/4`..`4/4`) · 7 exámenes de unidad únicos (39 preguntas teóricas y 16 retos prácticos) |
| **XP total estimado** | 1 285 XP (`865 XP` en 26 lecciones de 15 a 50 XP + `420 XP` en 7 exámenes de unidad de 60 XP c/u; detalle en Sección 2) |
| **Idioma del contenido** | 100 % español (código fuente, palabras clave, identificadores de Go y salidas literales en su sintaxis nativa) |
| **Propósito de los exámenes** | Evaluación formativa de dominio conceptual y práctico de cada unidad, entrega de XP y desbloqueo de la unidad siguiente |

### Visión pedagógica

Este currículo convierte el aprendizaje de Go en un recorrido directo, idiomático y pragmático, diseñado para que el estudiante piense como un desarrollador Go desde la primera línea dentro del entorno interactivo de CodeNexus (`ConceptVisualizer`, `RunnableExample`, `LessonWorkbench` y `UnitExamWorkbench`).

1. **Simplicidad explícita sin magia oculta**: Go evita conversiones implícitas, herencia de clases y sobrecargas innecesarias. El curso enseña primero el modelo mental de valores cero, tipos explícitos, flujo único con `for` y múltiples retornos antes de introducir punteros, interfaces y concurrencia.
2. **El compilador y el formato idiomático como hábito**: cada lección subraya reglas estrictas de `gc` (prohibición de variables o importaciones sin uso, tipado estricto, receptores consistentes) y prácticas reales de producción como manejo explícito de `error` y composición mediante *struct embedding*.
3. **Práctica escalonada en cuatro peldaños**: cada lección contiene exactamente 4 ejercicios únicos (`Nivel 1/4 — Calentamiento guiado`, `Nivel 2/4 — Aplicación directa`, `Nivel 3/4 — Variación, caso límite o depuración` y `Nivel 4/4 — Mini-integrador accesible`).
4. **Determinismo total en archivo único**: todo mapa iterado para imprimir ordena previamente sus claves con `slices.Sort`, toda concurrencia sincroniza sus goroutines con `sync.WaitGroup` o canales evitando condiciones de carrera y todo ejemplo produce `stdout` 100 % reproducible con `GOMAXPROCS=1`.

---

## 2. Mapa de progresión, desbloqueo y entorno de ejecución

### Reglas de progresión y desbloqueo

- **Inicio abierto**: `U1-L01` (`Anatomía de package main, import "fmt" y fmt.Println / fmt.Printf`) inicia desbloqueada para cualquier estudiante, incluido el modo invitado sin persistencia de cuenta.
- **Desbloqueo secuencial por lección**: dentro de cada unidad, aprobar los 4 ejercicios prácticos de la lección actual desbloquea inmediatamente la lección siguiente.
- **Examen de unidad (`passingScore: 70`)**: al completar la última lección de la unidad `N`, se habilita el **Examen de la Unidad `N`** (`/aprender/go/examen/<unitSlug>`). Superar la evaluación teórica y los retos prácticos con al menos 70 % otorga `60 XP` y desbloquea `U<N+1>-L01`.
- **Restricciones del entorno de ejecución**: todo código compila como paquete `main` en un único `main.go` usando exclusivamente la biblioteca estándar de Go 1.23+, con `GOMAXPROCS=1`, `CGO_ENABLED=0`, `GOCACHE=/tmp/go-cache`, sin `stdin` interactivo (`fmt.Scan`) y sin llamadas de red.

### Tabla A: Mapa de las 7 unidades del curso

| Orden | Slug de unidad | Título de unidad | Lecciones | XP lecciones | XP examen | XP total unidad |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `primeros-pasos-go` | Primeros pasos en Go | 4 (`U1-L01`..`U1-L04`) | 80 | 60 | 140 |
| 2 | `control-de-flujo-y-funciones` | Control de flujo y funciones | 4 (`U2-L01`..`U2-L04`) | 110 | 60 | 170 |
| 3 | `colecciones-en-go` | Colecciones y manejo eficiente de datos | 4 (`U3-L01`..`U3-L04`) | 130 | 60 | 190 |
| 4 | `structs-punteros-y-metodos` | Structs, punteros y métodos | 4 (`U4-L01`..`U4-L04`) | 135 | 60 | 195 |
| 5 | `interfaces-y-errores` | Interfaces y manejo idiomático de errores | 4 (`U5-L01`..`U5-L04`) | 150 | 60 | 210 |
| 6 | `genericos-y-stdlib` | Genéricos y biblioteca estándar práctica | 3 (`U6-L01`..`U6-L03`) | 120 | 60 | 180 |
| 7 | `concurrencia-y-pruebas-go` | Concurrencia, sincronización y pruebas en Go | 3 (`U7-L01`..`U7-L03`) | 140 | 60 | 200 |
| **Total** | **7 unidades** | **Curso completo de Go** | **26 lecciones** | **865** | **420** | **1 285** |

### Tabla B: Mapa completo de lecciones (26 lecciones)

| Código | Título | Unidad | XP | Prerequisito |
| --- | --- | --- | --- | --- |
| `U1-L01` | Anatomía de `package main`, `import "fmt"` y `fmt.Println` / `fmt.Printf` | 1 | 15 | Ninguno (abierta) |
| `U1-L02` | Variables (`var`, `:=`), valores cero y constantes (`const`, `iota`) | 1 | 20 | `U1-L01` |
| `U1-L03` | Tipos básicos (`int`, `float64`, `bool`, `string` UTF-8, `rune`) y conversiones explícitas | 1 | 20 | `U1-L02` |
| `U1-L04` | Operadores, alcance y utilidades de texto del paquete `strings` | 1 | 25 | `U1-L03` |
| `U2-L01` | Condicionales `if` con sentencia corta y `switch` moderno | 2 | 25 | Examen de la Unidad 1 |
| `U2-L02` | El bucle único `for` (clásico, condición, infinito y `range`) | 2 | 25 | `U2-L01` |
| `U2-L03` | Funciones, múltiples retornos y parámetros variádicos (`...int`) | 2 | 30 | `U2-L02` |
| `U2-L04` | `defer` (orden LIFO) y funciones anónimas / closures | 2 | 30 | `U2-L03` |
| `U3-L01` | Arreglos fijos vs `slices` dinámicos (`len`, `cap`, `append`, `make`) | 3 | 30 | Examen de la Unidad 2 |
| `U3-L02` | Operaciones seguras con `copy` y paquete estándar `slices` | 3 | 30 | `U3-L01` |
| `U3-L03` | Mapas (`map[K]V`), idioma *comma ok*, `delete` e iteración determinista | 3 | 35 | `U3-L02` |
| `U3-L04` | `rune` vs `byte` en cadenas UTF-8 y `strings.Builder` | 3 | 35 | `U3-L03` |
| `U4-L01` | `struct`, inicialización con campos nombrados y composición mediante *struct embedding* | 4 | 30 | Examen de la Unidad 3 |
| `U4-L02` | Punteros seguros en Go (`&`, `*`, `nil` y paso por puntero) | 4 | 35 | `U4-L01` |
| `U4-L03` | Métodos con receptores por valor vs por puntero y funciones constructoras (`New...`) | 4 | 35 | `U4-L02` |
| `U4-L04` | Organización modular en Go: paquetes, visibilidad por mayúscula inicial e invariantes encapsulados | 4 | 35 | `U4-L03` |
| `U5-L01` | Interfaces implícitas, `fmt.Stringer` y contratos pequeños (`io.Reader` / `io.Writer`) | 5 | 35 | Examen de la Unidad 4 |
| `U5-L02` | Errores como valores (`error`, `errors.New`, `fmt.Errorf` con `%w`) | 5 | 35 | `U5-L01` |
| `U5-L03` | Errores centinela, tipos de error propios e inspección con `errors.Is` / `errors.As` | 5 | 40 | `U5-L02` |
| `U5-L04` | *Type assertions*, *type switch* y recuperación acotada con `panic`/`recover` | 5 | 40 | `U5-L03` |
| `U6-L01` | Funciones y tipos genéricos (`[T any]`, restricciones y `cmp.Ordered`) | 6 | 40 | Examen de la Unidad 5 |
| `U6-L02` | Lectura y escritura de archivos en workspace temporal (`os`, `bufio.Scanner`, `filepath`) | 6 | 40 | `U6-L01` |
| `U6-L03` | Serialización JSON (`encoding/json` con struct tags) y expresiones regulares (`regexp`) | 6 | 40 | `U6-L02` |
| `U7-L01` | Goroutines, `sync.WaitGroup` y exclusión mutua segura con `sync.Mutex` | 7 | 45 | Examen de la Unidad 6 |
| `U7-L02` | Canales (`chan`), búferes, `close`, `range`, `select` y *worker pool* acotado | 7 | 45 | `U7-L01` |
| `U7-L03` | `context.WithTimeout`, pruebas deterministas en `main()` y mini-pipeline final | 7 | 50 | `U7-L02` |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Primeros pasos en Go (`primeros-pasos-go`)

#### Lección U1-L01: Anatomía de `package main`, `import "fmt"` y `fmt.Println` / `fmt.Printf`

- **Código**: `U1-L01`
- **Título**: Anatomía de `package main`, `import "fmt"` y `fmt.Println` / `fmt.Printf`
- **xpReward**: 15
- **Duración estimada**: 15 min
- **Prerequisito**: Ninguno (lección inicial abierta)

**Objetivo pedagógico**:
Comprender la estructura mínima obligatoria de un programa ejecutable en Go (`package main`, `import "fmt"`, `func main()`) y dominar la diferencia práctica entre `fmt.Println` y `fmt.Printf` con verbos de formato.

**Contexto práctico**:
Todo microservicio, CLI o herramienta de diagnóstico escrita en Go arranca en `package main` dentro de `func main()`. Formatear salidas claras en consola con `fmt` es la base diaria para emitir bitácoras, métricas de estado y reportes automatizados.

**Teoría detallada**:
Un archivo ejecutable de Go sigue un orden estricto de tres partes. Primero, la declaración `package main` le indica al compilador que este código produce un binario ejecutable y no una biblioteca reutilizable. Segundo, la sección `import "fmt"` carga el paquete estándar de entrada/salida formateada; en Go, importar un paquete que no utilizas provoca un error inmediato de compilación para mantener el código limpio y los tiempos de compilación bajos.

Tercero, la función `func main()` actúa como punto de entrada único del programa. Ten presente una regla sintáctica estricta de Go: la llave de apertura `{` debe ir en la misma línea que `func main()`, nunca en la línea siguiente, porque el compilador inserta puntos y comas automáticos al final de ciertas líneas.

Para imprimir en salida estándar usamos `fmt.Println`, que separa argumentos con espacios y agrega un salto de línea al final, o `fmt.Printf`, que sustituye verbos de formato (`%s` para texto, `%d` para enteros, `%f` o `%.2f` para decimales, `%v` para valor genérico) sin añadir salto de línea automático salvo que escribas `\n`.

**Comparación / Errores comunes**:
- **`fmt.Println` vs `fmt.Printf`**: `Println` añade espacios entre argumentos y `\n` al final; `Printf` exige especificar el formato y `\n` explícitamente cuando quieres cambiar de línea.
- **Error común**: importar `"fmt"` sin llamarlo en el código genera `imported and not used: "fmt"`.
- **Error común**: colocar `{` en una nueva línea debajo de `func main()` rompe la compilación por inserción automática de `;`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Declaración de paquete**: `package main` marca el archivo como programa ejecutable independiente.
2. **Paso 2 — Carga de dependencia**: `import "fmt"` enlaza el paquete de formato de la biblioteca estándar y verifica su uso real.
3. **Paso 3 — Arranque en `main`**: El *runtime* de Go ejecuta la primera instrucción dentro de `func main() { ... }`.
4. **Paso 4 — Formato y salida**: `fmt.Printf` reemplaza verbos como `%s` y `%d` en orden estricto y envía los bytes a `stdout`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Programa mínimo con `fmt.Println` y comentarios*
```go
package main

import "fmt"

func main() {
	// Punto de entrada del binario en Go
	fmt.Println("Hola, Go!")
	fmt.Println("Compilador:", "Go 1.23+")
}
```
- `expectedOutput`:
```text
Hola, Go!
Compilador: Go 1.23+
```

2. *Formato preciso con `fmt.Printf` y verbos `%s`, `%d`, `%.2f`*
```go
package main

import "fmt"

func main() {
	fmt.Printf("Servicio: %s | Puerto: %d | Latencia: %.2f ms\n", "api-pagos", 8080, 12.345)
}
```
- `expectedOutput`:
```text
Servicio: api-pagos | Puerto: 8080 | Latencia: 12.35 ms
```

**Ejercicios prácticos**:

1. **`go-u1-l1-ex1` — Tu primer binario en Go** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Escribir un programa completo válido con `package main`, `import "fmt"` y `fmt.Println`.
   - **Enunciado**: Completa `func main()` para imprimir exactamente `Hola, Gopher` en consola.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	// Imprime Hola, Gopher usando fmt.Println
}
```
   - **expectedOutput**: `Hola, Gopher`
   - **Validación**: `mustContain: ["package main", "import \"fmt\"", "fmt.Println(\"Hola, Gopher\")"]`, `mustNotContain: ["fmt.Scan"]`.
   - **hint**: Escribe `fmt.Println("Hola, Gopher")` dentro de `main()`.

2. **`go-u1-l1-ex2` — Tarjeta formateada con `fmt.Printf`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Aplicar verbos `%s` y `%d` en `fmt.Printf` con salto de línea `\n`.
   - **Enunciado**: Usa `fmt.Printf` para imprimir exactamente dos líneas:
     `Curso: Go`
     `Unidad: 1 | Leccion: 1`
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	// Usa fmt.Printf con %s, %d y \n para ambas líneas
}
```
   - **expectedOutput**:
```text
Curso: Go
Unidad: 1 | Leccion: 1
```
   - **Validación**: `mustContain: ["fmt.Printf", "%s", "%d", "\\n"]`.
   - **hint**: Llama `fmt.Printf("Curso: %s\n", "Go")` y `fmt.Printf("Unidad: %d | Leccion: %d\n", 1, 1)`.

3. **`go-u1-l1-ex3` — Reparar llaves e importación sobrante** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir errores reales del compilador de Go: llave en línea separada y paquete importado sin uso.
   - **Enunciado**: El siguiente código falla al compilar porque `"strings"` no se utiliza y la llave `{` de `main` está en la línea siguiente. Corrígelo para que imprima `Estado: operativo`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"strings"
)

func main()
{
	fmt.Println("Estado: operativo")
}
```
   - **expectedOutput**: `Estado: operativo`
   - **Validación**: `mustContain: ["func main() {"]`, `mustNotContain: ["\"strings\""]`.
   - **hint**: Elimina `"strings"` del bloque `import` y sube la llave `{` a la misma línea de `func main()`.

4. **`go-u1-l1-ex4` — Resumen numérico de telemetría** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `fmt.Println` y `fmt.Printf` con redondeo decimal `%.2f` y múltiples argumentos.
   - **Enunciado**: Imprime exactamente dos líneas: la primera con `fmt.Println` mostrando `[Monitor] Nodo activo`, y la segunda con `fmt.Printf` mostrando `CPU: 42.50% | Tareas: 8` a partir de `"CPU"`, `42.5` y `8`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	// Línea 1 con fmt.Println, línea 2 con fmt.Printf
}
```
   - **expectedOutput**:
```text
[Monitor] Nodo activo
CPU: 42.50% | Tareas: 8
```
   - **Validación**: `mustContain: ["fmt.Println", "fmt.Printf", "%.2f", "%d"]`.
   - **hint**: En `fmt.Printf` escribe `%%` para imprimir el símbolo literal `%`: `fmt.Printf("%s: %.2f%% | Tareas: %d\n", "CPU", 42.5, 8)`.

---

#### Lección U1-L02: Variables (`var`, `:=`), valores cero y constantes (`const`, `iota`)

- **Código**: `U1-L02`
- **Título**: Variables (`var`, `:=`), valores cero y constantes (`const`, `iota`)
- **xpReward**: 20
- **Duración estimada**: 18 min
- **Prerequisito**: `U1-L01`

**Objetivo pedagógico**:
Declarar variables mediante `var` y declaración corta `:=`, predecir el valor cero de cada tipo básico y definir constantes enumeradas con `const` e `iota`.

**Contexto práctico**:
En Go ninguna variable queda con "basura de memoria": todo espacio reservado nace en un estado predecible llamado *valor cero*, lo que simplifica estructuras de configuración y contadores. Además, `iota` permite crear códigos de estado legibles sin repetir números manuales.

**Teoría detallada**:
Go ofrece dos formas principales de declarar variables. Dentro o fuera de una función puedes usar `var nombre tipo = valor` (o `var nombre tipo` sin asignar). Cuando omites el valor inicial, Go asigna automáticamente el **valor cero** del tipo: `0` para enteros y flotantes, `false` para `bool` y `""` (cadena vacía) para `string`.

Dentro de una función es idiomático usar la **declaración corta** `nombre := valor`, donde Go infiere el tipo a partir de la expresión derecha. Recuerda dos reglas: `:=` solo funciona dentro de funciones y al menos una variable a la izquierda debe ser nueva en ese ámbito. Igual que con los paquetes, toda variable local declarada debe leerse al menos una vez o el compilador rechazará el archivo.

Para valores inmutables conocidos al compilar se usa `const`. Dentro de un bloque `const (...)`, el identificador especial `iota` comienza en `0` en la primera línea y se incrementa en `1` en cada constante siguiente, facilitando enumeraciones limpias como roles, días o estados de proceso.

**Comparación / Errores comunes**:
- **`var` vs `:=`**: usa `var` cuando quieras el valor cero explícito, necesites un tipo distinto al inferido o declares a nivel de paquete; usa `:=` para inicializar de inmediato dentro de funciones.
- **Error común**: usar `:=` fuera de `func` provoca un error de sintaxis (`non-declaration statement outside function body`).
- **Error común**: redeclarar una variable existente con `:=` sin ninguna variable nueva a la izquierda (`no new variables on left side of :=`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Valor cero seguro**: `var intentos int` y `var activo bool` reservan memoria inicializada en `0` y `false` automáticamente.
2. **Paso 2 — Inferencia corta**: `puerto := 9090` crea `puerto` de tipo `int` dentro de la función actual.
3. **Paso 3 — Constantes fijas**: `const maxReintentos = 3` impide reasignaciones en tiempo de ejecución.
4. **Paso 4 — Secuencia `iota`**: En un bloque `const`, `iota` genera `0, 1, 2...` de forma automática por cada línea.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`var` con valor cero vs declaración corta `:=`*
```go
package main

import "fmt"

var versionGlobal = "1.23"

func main() {
	var visitas int
	var listo bool
	usuario := "ana"

	fmt.Printf("Global=%s | visitas=%d | listo=%t | usuario=%s\n", versionGlobal, visitas, listo, usuario)
}
```
- `expectedOutput`:
```text
Global=1.23 | visitas=0 | listo=false | usuario=ana
```

2. *Constantes e `iota` para estados de orden*
```go
package main

import "fmt"

const (
	EstadoPendiente = iota
	EstadoProcesando
	EstadoCompletado
)

func main() {
	fmt.Println("Pendiente:", EstadoPendiente)
	fmt.Println("Procesando:", EstadoProcesando)
	fmt.Println("Completado:", EstadoCompletado)
}
```
- `expectedOutput`:
```text
Pendiente: 0
Procesando: 1
Completado: 2
```

**Ejercicios prácticos**:

1. **`go-u1-l2-ex1` — Declaración corta e impresión** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar variables con `:=` e imprimir sus valores.
   - **Enunciado**: Declara con `:=` una variable `ciudad` con `"Madrid"` y `codigo` con `28001`. Imprime `Madrid - 28001`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	// Declara ciudad y codigo con := e imprímelos
}
```
   - **expectedOutput**: `Madrid - 28001`
   - **Validación**: `mustContain: [":=", "ciudad", "codigo"]`, `mustNotContain: ["var ciudad"]`.
   - **hint**: Escribe `ciudad := "Madrid"` y `codigo := 28001`, luego `fmt.Printf("%s - %d\n", ciudad, codigo)`.

2. **`go-u1-l2-ex2` — Comprobar valores cero** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Declarar variables sin valor inicial mediante `var` y observar sus valores cero.
   - **Enunciado**: Declara con `var` sin asignar valor: `contador` de tipo `int`, `tasa` de tipo `float64`, `habilitado` de tipo `bool` y `etiqueta` de tipo `string`. Imprime exactamente `int=0 float=0.0 bool=false str=[]` colocando `etiqueta` entre corchetes.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	// Declara las cuatro variables sin inicializar y muéstralas con Printf
}
```
   - **expectedOutput**: `int=0 float=0.0 bool=false str=[]`
   - **Validación**: `mustContain: ["var contador int", "var tasa float64", "var habilitado bool", "var etiqueta string"]`.
   - **hint**: Usa `fmt.Printf("int=%d float=%.1f bool=%t str=[%s]\n", contador, tasa, habilitado, etiqueta)`.

3. **`go-u1-l2-ex3` — Corregir `:=` global y variable sin uso** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Distinguir cuándo usar `var`/`const` a nivel de paquete y eliminar variables muertas.
   - **Enunciado**: Este programa falla porque usa `:=` a nivel de paquete y declara `temporal` sin usarla. Corrígelo convirtiendo `puerto` en constante o `var` y eliminando `temporal` para imprimir `Puerto: 3000`.
   - **initialCode**:
```go
package main

import "fmt"

puerto := 3000

func main() {
	temporal := 99
	fmt.Printf("Puerto: %d\n", puerto)
}
```
   - **expectedOutput**: `Puerto: 3000`
   - **Validación**: `mustContain: ["3000"]`, `mustNotContain: ["puerto :=", "temporal"]`.
   - **hint**: Cambia `puerto := 3000` por `const puerto = 3000` (o `var puerto = 3000`) y borra `temporal := 99`.

4. **`go-u1-l2-ex4` — Niveles de prioridad con `iota` desplazado** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Usar expresiones con `iota` (`iota + 1`) dentro de un bloque `const`.
   - **Enunciado**: Define un bloque `const` con `PrioridadBaja = iota + 1`, `PrioridadMedia` y `PrioridadAlta` (deben valer `1`, `2` y `3`). Imprime `Baja=1 Media=2 Alta=3`.
   - **initialCode**:
```go
package main

import "fmt"

// Define aquí el bloque const con iota + 1

func main() {
	fmt.Printf("Baja=%d Media=%d Alta=%d\n", PrioridadBaja, PrioridadMedia, PrioridadAlta)
}
```
   - **expectedOutput**: `Baja=1 Media=2 Alta=3`
   - **Validación**: `mustContain: ["const (", "iota + 1", "PrioridadMedia", "PrioridadAlta"]`.
   - **hint**: Go repite automáticamente la expresión `iota + 1` en las líneas siguientes del bloque `const`.

---

#### Lección U1-L03: Tipos básicos (`int`, `float64`, `bool`, `string` UTF-8, `rune`) y conversiones explícitas

- **Código**: `U1-L03`
- **Título**: Tipos básicos (`int`, `float64`, `bool`, `string` UTF-8, `rune`) y conversiones explícitas
- **xpReward**: 20
- **Duración estimada**: 20 min
- **Prerequisito**: `U1-L02`

**Objetivo pedagógico**:
Diferenciar los tipos primitivos de Go (`int`, `float64`, `bool`, `string` UTF-8 y `rune`), comprender la prohibición total de conversiones implícitas y aplicar conversiones explícitas `T(valor)`.

**Contexto práctico**:
Al calcular precios, porcentajes o longitudes de texto con caracteres Unicode, mezclar enteros con flotantes sin conversión explícita provoca errores sutiles de redondeo en otros lenguajes. Go exige que cada cambio de tipo sea visible en el código para evitar pérdidas silenciosas de precisión.

**Teoría detallada**:
Los tipos escalares más usados en Go son:
- `int`: entero con signo cuyo tamaño coincide con la arquitectura (64 bits en sistemas modernos).
- `float64`: número de coma flotante de doble precisión (el estándar para decimales).
- `bool`: booleano estricto (`true` o `false`); nunca se convierte automáticamente a `0` o `1`.
- `string`: secuencia inmutable de bytes codificada en UTF-8. Su `len(s)` devuelve la cantidad de **bytes**, no necesariamente de caracteres visuales.
- `rune`: alias de `int32` que representa un punto de código Unicode (por ejemplo `'ñ'` o `'🚀'`). Se escribe entre comillas simples `'A'`.

Una regla inquebrantable de Go es que **no existen conversiones implícitas** entre tipos distintos, ni siquiera entre `int` y `float64` o entre `int32` e `int64`. Si intentas sumar `5 + 2.5` usando variables (`a + b`), el compilador lo rechaza. Debes escribir la conversión explícita `float64(a) + b`. De igual modo, convertir un `int` a texto decimal requiere el paquete `strconv` (`strconv.Itoa(n)`), ya que `string(65)` interpreta `65` como código Unicode (`"A"`), no como `"65"`.

**Comparación / Errores comunes**:
- **`string(65)` vs `strconv.Itoa(65)`**: `string(rune(65))` produce `"A"`, mientras que `strconv.Itoa(65)` produce `"65"`.
- **Error común**: operar `total / cantidad` cuando ambos son `int` realiza división entera y descarta decimales; convierte primero a `float64(total) / float64(cantidad)`.
- **Error común**: escribir `(float64) x` estilo C/Java en lugar de `float64(x)`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Tipos incompatibles**: `var a int = 4` y `var b float64 = 1.5` no pueden sumarse directamente (`a + b` falla).
2. **Paso 2 — Conversión explícita `T(x)`**: `float64(a)` crea un valor temporal de tipo `float64` (`4.0`) apto para operar con `b`.
3. **Paso 3 — Cadena UTF-8 vs `rune`**: `"Go🚀"` ocupa `6` bytes (`2` de `"Go"` + `4` de `'🚀'`), aunque tiene `3` runas.
4. **Paso 4 — Entero a texto legible**: `strconv.Itoa(42)` transforma el número en `"42"` de forma segura.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Conversión explícita entre `int` y `float64` al calcular promedio*
```go
package main

import "fmt"

func main() {
	suma := 19
	cantidad := 4
	promedio := float64(suma) / float64(cantidad)
	fmt.Printf("Entera: %d | Decimal: %.2f\n", suma/cantidad, promedio)
}
```
- `expectedOutput`:
```text
Entera: 4 | Decimal: 4.75
```

2. *`string` UTF-8, `rune` y `strconv.Itoa`*
```go
package main

import (
	"fmt"
	"strconv"
)

func main() {
	simbolo := 'ñ'
	texto := "Año"
	numeroTexto := strconv.Itoa(2026)
	fmt.Printf("Rune=%c (%d) | Bytes=%d | Texto=%s\n", simbolo, simbolo, len(texto), numeroTexto)
}
```
- `expectedOutput`:
```text
Rune=ñ (241) | Bytes=4 | Texto=2026
```

**Ejercicios prácticos**:

1. **`go-u1-l3-ex1` — Suma mixta explícita** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Convertir explícitamente un `int` a `float64` antes de sumar.
   - **Enunciado**: Dadas `unidades := 3` y `precio := 4.5`, calcula `total` convirtiendo `unidades` a `float64`. Imprime `Total: 13.50`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	unidades := 3
	precio := 4.5
	// Calcula total y muéstralo con dos decimales
}
```
   - **expectedOutput**: `Total: 13.50`
   - **Validación**: `mustContain: ["float64(unidades)", "%.2f"]`.
   - **hint**: Escribe `total := float64(unidades) * precio` y luego `fmt.Printf("Total: %.2f\n", total)`.

2. **`go-u1-l3-ex2` — Inspectores de `rune` y bytes UTF-8** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar un literal `rune` con `%c` y medir longitud en bytes con `len`.
   - **Enunciado**: Declara `inicial := 'G'` (de tipo `rune`) y `palabra := "Café"`. Imprime `Letra=G | Bytes=5`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	// Declara inicial como rune y palabra como string
}
```
   - **expectedOutput**: `Letra=G | Bytes=5`
   - **Validación**: `mustContain: ["'G'", "len(palabra)", "%c"]`.
   - **hint**: `inicial := 'G'`, `palabra := "Café"`, `fmt.Printf("Letra=%c | Bytes=%d\n", inicial, len(palabra))`.

3. **`go-u1-l3-ex3` — Reparar división entera y `strconv`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar pérdida de decimales por división entera y formateo numérico erróneo.
   - **Enunciado**: El código siguiente imprime `0%` porque divide enteros `3 / 4` y convierte `int` incorrectamente. Corrígelo usando `float64(...)` y `strconv.Itoa` para imprimir `Etiqueta: 75 | Progreso: 75.0%`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	hechos := 3
	total := 4
	porcentaje := (hechos / total) * 100
	etiqueta := string(rune(75))
	fmt.Printf("Etiqueta: %s | Progreso: %d%%\n", etiqueta, porcentaje)
}
```
   - **expectedOutput**: `Etiqueta: 75 | Progreso: 75.0%`
   - **Validación**: `mustContain: ["strconv.Itoa", "float64(hechos)", "%.1f"]`.
   - **hint**: Importa `"strconv"`, usa `etiqueta := strconv.Itoa(75)` y `porcentaje := (float64(hechos) / float64(total)) * 100`.

4. **`go-u1-l3-ex4` — Conversor de descuento y estado booleano** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `int`, `float64`, `bool` y `strconv.FormatBool` / `%t` en un cálculo comercial.
   - **Enunciado**: Con `precioBase := 120` (`int`), `descuentoPct := 15.0` (`float64`) y `vip := true`, calcula `final := float64(precioBase) * (1 - descuentoPct/100)` y usa `strconv.Itoa(precioBase)` para mostrar `Base=120 | VIP=true | Final=102.00`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"strconv"
)

func main() {
	precioBase := 120
	descuentoPct := 15.0
	vip := true
	// Calcula final y formatea la salida exacta
}
```
   - **expectedOutput**: `Base=120 | VIP=true | Final=102.00`
   - **Validación**: `mustContain: ["strconv.Itoa(precioBase)", "float64(precioBase)", "%.2f"]`.
   - **hint**: Usa `fmt.Printf("Base=%s | VIP=%t | Final=%.2f\n", strconv.Itoa(precioBase), vip, final)`.

---

#### Lección U1-L04: Operadores, alcance y utilidades de texto del paquete `strings`

- **Código**: `U1-L04`
- **Título**: Operadores, alcance y utilidades de texto del paquete `strings`
- **xpReward**: 25
- **Duración estimada**: 20 min
- **Prerequisito**: `U1-L03`

**Objetivo pedagógico**:
Aplicar operadores aritméticos, relacionales y lógicos, comprender el alcance léxico por bloques `{}` (evitando el *shadowing* accidental) y transformar cadenas con el paquete estándar `strings`.

**Contexto práctico**:
Limpiar nombres de usuario, validar prefijos de rutas o normalizar entradas de texto antes de almacenarlas son tareas cotidianas en cualquier backend Go. Combinar correctamente operadores booleanos y utilidades de `strings` evita errores lógicos y duplicación de código.

**Teoría detallada**:
Go dispone de operadores aritméticos (`+`, `-`, `*`, `/`, `%`), relacionales (`==`, `!=`, `<`, `<=`, `>`, `>=`) y lógicos (`&&`, `||`, `!`) con evaluación en cortocircuito. Ten en cuenta que `++` y `--` son **sentencias**, no expresiones: puedes escribir `contador++` en una línea propia, pero nunca `x := contador++`.

El **alcance** (*scope*) en Go es léxico por bloque `{ ... }`. Una variable declarada dentro de un bloque interno existe solo dentro de ese bloque. Si dentro de un bloque interno usas `:=` con el mismo nombre de una variable externa, creas una **variable sombra** (*shadowing*) que oculta a la externa dentro del bloque, sin modificarla afuera.

Para manipular cadenas inmutables sin reinventar bucles, la biblioteca estándar incluye el paquete `strings`: `strings.TrimSpace` elimina espacios en los extremos, `strings.ToLower` / `strings.ToUpper` cambian mayúsculas, `strings.Contains` y `strings.HasPrefix` verifican patrones, y `strings.ReplaceAll` sustituye subcadenas devolviendo siempre un nuevo `string`.

**Comparación / Errores comunes**:
- **Asignación `=` vs shadowing `:=` en bloque**: escribir `x := 10` dentro de un `{ ... }` cuando ya existe `x` afuera crea otra variable temporal; para modificar la externa debes usar `x = 10`.
- **Error común**: usar `i++` dentro de una expresión como `fmt.Println(i++)` (inválido en Go).
- **Error común**: olvidar que `strings.ToUpper(s)` no modifica `s` en sitio (las cadenas en Go son inmutables), sino que devuelve una cadena nueva.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Operadores y cortocircuito**: En `a != 0 && 10/a > 2`, si `a == 0` Go detiene la evaluación y evita dividir por cero.
2. **Paso 2 — Bloque interno y shadowing**: Un bloque `{ x := 99 }` crea una variable local independiente de la `x` exterior.
3. **Paso 3 — Inmutabilidad de `string`**: `strings.TrimSpace(raw)` construye una nueva cadena limpia dejando `raw` intacta.
4. **Paso 4 — Encadenamiento legible**: `strings.ToLower(strings.TrimSpace(texto))` normaliza espacios y mayúsculas en un paso.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Operadores, sentencia `++` y demostración de alcance*
```go
package main

import "fmt"

func main() {
	puntos := 10
	puntos++
	{
		puntos := 99 // shadowing solo dentro de este bloque
		fmt.Println("Interno:", puntos)
	}
	esValido := puntos > 5 && puntos%2 != 0
	fmt.Printf("Externo: %d | Impar > 5: %t\n", puntos, esValido)
}
```
- `expectedOutput`:
```text
Interno: 99
Externo: 11 | Impar > 5: true
```

2. *Normalización de texto con `strings`*
```go
package main

import (
	"fmt"
	"strings"
)

func main() {
	entrada := "   /api/v1/Usuarios   "
	limpia := strings.ToLower(strings.TrimSpace(entrada))
	esAPI := strings.HasPrefix(limpia, "/api/")
	fmt.Printf("Ruta=%s | EsAPI=%t\n", limpia, esAPI)
}
```
- `expectedOutput`:
```text
Ruta=/api/v1/usuarios | EsAPI=true
```

**Ejercicios prácticos**:

1. **`go-u1-l4-ex1` — Limpieza y mayúsculas con `strings`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Aplicar `strings.TrimSpace` y `strings.ToUpper`.
   - **Enunciado**: Dada `codigo := "  go-2026  "`, limpia sus espacios externos y pásala a mayúsculas para imprimir `Codigo: [GO-2026]`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"strings"
)

func main() {
	codigo := "  go-2026  "
	// Limpia y convierte a mayúsculas
}
```
   - **expectedOutput**: `Codigo: [GO-2026]`
   - **Validación**: `mustContain: ["strings.TrimSpace", "strings.ToUpper"]`.
   - **hint**: `limpio := strings.ToUpper(strings.TrimSpace(codigo))` y luego `fmt.Printf("Codigo: [%s]\n", limpio)`.

2. **`go-u1-l4-ex2` — Validación lógica compuesta** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar `strings.Contains`, operadores lógicos `&&` y aritmética modular `%`.
   - **Enunciado**: Dados `correo := "dev@codenexus.io"` y `edad := 22`, calcula `aceptado` como `true` solo si `correo` contiene `"@"` y `edad >= 18`. Además calcula `par := edad%2 == 0`. Imprime `Aceptado=true | EdadPar=true`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"strings"
)

func main() {
	correo := "dev@codenexus.io"
	edad := 22
	// Evalúa aceptado y par
}
```
   - **expectedOutput**: `Aceptado=true | EdadPar=true`
   - **Validación**: `mustContain: ["strings.Contains", "&&", "%"]`.
   - **hint**: `aceptado := strings.Contains(correo, "@") && edad >= 18` y `par := edad%2 == 0`.

3. **`go-u1-l4-ex3` — Reparar shadowing accidental y mutación inexistente** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir *shadowing* dentro de un bloque y guardar el resultado de `strings.ReplaceAll`.
   - **Enunciado**: El código siguiente pierde el cambio de `total` por usar `:=` dentro del bloque y descarta el retorno de `strings.ReplaceAll`. Corrígelo para imprimir `Total=15 | Slug=hola-go`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"strings"
)

func main() {
	total := 10
	{
		total := total + 5
		_ = total
	}
	titulo := "hola go"
	strings.ReplaceAll(titulo, " ", "-")
	fmt.Printf("Total=%d | Slug=%s\n", total, titulo)
}
```
   - **expectedOutput**: `Total=15 | Slug=hola-go`
   - **Validación**: `mustContain: ["total = total + 5", "strings.ReplaceAll("]`, `mustNotContain: ["_ = total"]`.
   - **hint**: Cambia `total := total + 5` por `total = total + 5` (y quita `_ = total`), y asigna `titulo = strings.ReplaceAll(titulo, " ", "-")`.

4. **`go-u1-l4-ex4` — Normalizador de identificador de servicio** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Encadenar `strings.TrimSpace`, `strings.ToLower`, `strings.ReplaceAll` y `strings.HasPrefix` junto con operadores lógicos.
   - **Enunciado**: Dado `crudo := "  SVC_Pagos_V2  "`, quita espacios extremos, conviértelo a minúsculas y reemplaza `"_"` por `"-"`. Verifica `esServicio := strings.HasPrefix(slug, "svc-") && len(slug) > 5`. Imprime `Slug=svc-pagos-v2 | Valido=true`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"strings"
)

func main() {
	crudo := "  SVC_Pagos_V2  "
	// Normaliza en slug y valida con strings.HasPrefix
}
```
   - **expectedOutput**: `Slug=svc-pagos-v2 | Valido=true`
   - **Validación**: `mustContain: ["strings.TrimSpace", "strings.ToLower", "strings.ReplaceAll", "strings.HasPrefix"]`.
   - **hint**: `slug := strings.ReplaceAll(strings.ToLower(strings.TrimSpace(crudo)), "_", "-")`.

---

#### Examen de la Unidad 1: Primeros pasos en Go

- **ID del examen**: `go-u1-exam`
- **Título**: Examen de la Unidad 1: Primeros pasos en Go (`primeros-pasos-go`)
- **passingScore**: 70
- **xpReward**: 60
- **Prerequisito**: `U1-L04`

##### Parte 1 — Teoría

1. **`go-u1-q1`** *(Tema: Reglas del compilador y `import`)*
   - **Enunciado**: ¿Qué sucede en Go si declaras `import "strings"` en un archivo `main.go` pero no llamas a ninguna función del paquete `strings`?
   - **Opciones**:
     - `A`: El compilador emite una advertencia menor y genera el ejecutable igualmente.
     - `B`: El programa falla en tiempo de ejecución cuando llega a `main()`.
     - `C`: La compilación falla con un error porque Go prohíbe importaciones sin uso.
     - `D`: El paquete `strings` se ejecuta automáticamente al iniciar el binario.
   - **Respuesta correcta**: `C`
   - **Explicación**: Go trata las importaciones y variables locales sin usar como errores de compilación para mantener el código limpio y evitar dependencias muertas.

2. **`go-u1-q2`** *(Tema: Valores cero y `var`)*
   - **Enunciado**: ¿Qué valores imprimirá el siguiente fragmento de Go?
   - **codeSnippet**:
```go
var n int
var ok bool
var s string
fmt.Printf("%d|%t|%q\n", n, ok, s)
```
   - **Opciones**:
     - `A`: `0|false|""`
     - `B`: `nil|nil|nil`
     - `C`: `0|true|""`
     - `D`: Falla al compilar porque las variables no tienen valor inicial.
   - **Respuesta correcta**: `A`
   - **Explicación**: Go inicializa toda variable declarada sin valor explícito con su valor cero: `0` para números, `false` para `bool` y `""` para `string`.

3. **`go-u1-q3`** *(Tema: Conversiones de tipo explícitas)*
   - **Enunciado**: Dadas `var a int = 5` y `var b float64 = 2.0`, ¿cómo debes sumarlas correctamente en Go?
   - **Opciones**:
     - `A`: `a + b`, porque Go promociona automáticamente `int` a `float64`.
     - `B`: `(float64) a + b`, usando conversión estilo C.
     - `C`: `a.(float64) + b`, mediante aserción de tipo.
     - `D`: `float64(a) + b`, mediante conversión explícita `T(valor)`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Go prohíbe las conversiones implícitas; la sintaxis de conversión explícita es `TipoDestino(expresión)`, es decir, `float64(a) + b`.

4. **`go-u1-q4`** *(Tema: Constantes con `iota`)*
   - **Enunciado**: ¿Qué valor tendrá `NivelC` en este bloque `const`?
   - **codeSnippet**:
```go
const (
	NivelA = iota + 10
	NivelB
	NivelC
)
```
   - **Opciones**:
     - `A`: `10`
     - `B`: `12`
     - `C`: `3`
     - `D`: `2`
   - **Respuesta correcta**: `B`
   - **Explicación**: `iota` vale `0` en `NivelA` (`0 + 10 = 10`), `1` en `NivelB` (`11`) y `2` en `NivelC` (`2 + 10 = 12`).

5. **`go-u1-q5`** *(Tema: Inmutabilidad de `string` y `strings`)*
   - **Enunciado**: Si ejecutas `s := "  Go  "; strings.TrimSpace(s); fmt.Println(len(s))`, ¿qué valor imprime?
   - **Opciones**:
     - `A`: `2`, porque `TrimSpace` recorta `s` directamente en memoria.
     - `B`: `6`, porque las cadenas son inmutables y el retorno de `TrimSpace` no se asignó.
     - `C`: `4`, porque solo quita los espacios del final.
     - `D`: `0`, porque `TrimSpace` consume la cadena original.
   - **Respuesta correcta**: `B`
   - **Explicación**: En Go los `string` son inmutables; `strings.TrimSpace(s)` devuelve una nueva cadena recortada sin alterar `s` (que sigue midiendo `6` bytes).

##### Parte 2 — Práctica

1. **`go-u1-p1` — Factura unitaria con conversión explícita**
   - **Habilidad evaluada**: Combinar constantes, `int`, `float64`, conversión explícita y `fmt.Printf`.
   - **Enunciado**: Declara `const IVA = 0.21`. Con `cantidad := 4` (`int`) y `precioUnitario := 25.0` (`float64`), calcula `subtotal := float64(cantidad) * precioUnitario` y `total := subtotal * (1 + IVA)`. Imprime `Subtotal: 100.00 | Total: 121.00`.
   - **initialCode**:
```go
package main

import "fmt"

const IVA = 0.21

func main() {
	cantidad := 4
	precioUnitario := 25.0
	// Calcula subtotal y total e imprime el resultado
}
```
   - **expectedOutput**: `Subtotal: 100.00 | Total: 121.00`
   - **Validación**: `mustContain: ["float64(cantidad)", "IVA", "%.2f"]`.
   - **hint**: Calcula `subtotal := float64(cantidad) * precioUnitario` y `total := subtotal * (1 + IVA)`, luego usa `fmt.Printf`.

2. **`go-u1-p2` — Normalizador y etiquetado de registro**
   - **Habilidad evaluada**: Integrar `strings`, `strconv.Itoa`, `iota` y operadores lógicos.
   - **Enunciado**: Define una constante `CodigoBase = 100` y un bloque con `iota` donde `EstadoOK` valga `0` y `EstadoAlerta` valga `1`. Dada `entrada := "  Servicio_Activo  "`, límpiala con `TrimSpace`, pásala a minúsculas y cambia `"_"` por `"-"`. Comprueba `contieneActivo := strings.Contains(nombre, "activo")` y construye `id := strconv.Itoa(CodigoBase + EstadoOK)`. Imprime `ID=100 | Nombre=servicio-activo | Activo=true`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"strconv"
	"strings"
)

const CodigoBase = 100

// Define bloque const con EstadoOK y EstadoAlerta usando iota

func main() {
	entrada := "  Servicio_Activo  "
	// Normaliza entrada, verifica contieneActivo y arma id
}
```
   - **expectedOutput**: `ID=100 | Nombre=servicio-activo | Activo=true`
   - **Validación**: `mustContain: ["iota", "strings.TrimSpace", "strings.ToLower", "strings.ReplaceAll", "strconv.Itoa"]`.
   - **hint**: `nombre := strings.ReplaceAll(strings.ToLower(strings.TrimSpace(entrada)), "_", "-")` y `id := strconv.Itoa(CodigoBase + EstadoOK)`.

---

### Unidad 2: Control de flujo y funciones (`control-de-flujo-y-funciones`)

#### Lección U2-L01: Condicionales `if` con sentencia corta y `switch` moderno

- **Código**: `U2-L01`
- **Título**: Condicionales `if` con sentencia corta y `switch` moderno
- **xpReward**: 25
- **Duración estimada**: 20 min
- **Prerequisito**: Examen de la Unidad 1

**Objetivo pedagógico**:
Escribir bifurcaciones limpias usando `if` sin paréntesis, aprovechar la sentencia corta de inicialización en `if`, y emplear `switch` moderno (con múltiples casos por rama y `switch` sin expresión) sin *fallthrough* accidental.

**Contexto práctico**:
Validar respuestas de configuración o mapear códigos HTTP en servicios Go exige condicionales concisos que acoten variables temporales al bloque donde se evalúan, evitando contaminar el resto de la función.

**Teoría detallada**:
En Go, las condiciones de `if` **no llevan paréntesis** alrededor de la expresión booleana (`if edad >= 18 {`), y las llaves `{}` son siempre obligatorias incluso para una sola línea. Una característica muy idiomática es el **`if` con sentencia corta**: `if n, err := strconv.Atoi(txt); err == nil { ... }`. La variable `n` (y `err`) solo existe dentro del `if` y su `else`, reduciendo su alcance al mínimo necesario.

El `switch` de Go mejora al de C/Java en tres puntos clave:
1. **No hay `fallthrough` automático**: al coincidir un `case`, ejecuta ese bloque y sale del `switch` sin necesitar `break` (si alguna vez quieres continuar al caso siguiente, debes escribir la palabra clave `fallthrough` explícitamente).
2. **Múltiples valores por rama**: puedes agrupar casos con comas, como `case "sabado", "domingo":`.
3. **`switch` sin expresión** (`switch { case x < 0: ... }`): funciona como una cadena limpia de `if / else if` mucho más legible para evaluar rangos o múltiples condiciones.

**Comparación / Errores comunes**:
- **`switch` con expresión vs `switch` sin expresión**: usa `switch estado { ... }` cuando compares una misma variable contra valores discretos; usa `switch { ... }` cuando cada rama evalúe una condición booleana distinta.
- **Error común**: intentar leer fuera del `if` una variable creada en la sentencia corta (`if x := f(); x > 0 { ... }`; `x` no existe después de cerrar el `else`).
- **Error común**: escribir `break` al final de cada `case` por costumbre de C/Java (es redundante en Go).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Sentencia corta en `if`**: `if resto := n % 2; resto == 0` calcula `resto` y evalúa la condición antes de entrar al bloque.
2. **Paso 2 — Alcance acotado**: Al salir del `if / else`, `resto` se destruye y el nombre queda libre.
3. **Paso 3 — `switch` sin `break`**: Al cumplirse `case 200, 201:`, Go ejecuta su cuerpo y salta directamente al final del `switch`.
4. **Paso 4 — `switch` sin condición**: `switch { case nota >= 90: ... }` evalúa los `case` de arriba abajo hasta encontrar el primero `true`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`if` con sentencia corta y `strconv.Atoi`*
```go
package main

import (
	"fmt"
	"strconv"
)

func main() {
	entrada := "42"
	if valor, err := strconv.Atoi(entrada); err == nil && valor > 0 {
		fmt.Printf("Entero positivo: %d\n", valor)
	} else {
		fmt.Println("Entrada inválida")
	}
}
```
- `expectedOutput`:
```text
Entero positivo: 42
```

2. *`switch` con múltiples valores y `switch` sin expresión*
```go
package main

import "fmt"

func main() {
	dia := "sabado"
	switch dia {
	case "sabado", "domingo":
		fmt.Println("Tipo: fin de semana")
	default:
		fmt.Println("Tipo: laboral")
	}

	puntaje := 84
	switch {
	case puntaje >= 90:
		fmt.Println("Nivel: A")
	case puntaje >= 75:
		fmt.Println("Nivel: B")
	default:
		fmt.Println("Nivel: C")
	}
}
```
- `expectedOutput`:
```text
Tipo: fin de semana
Nivel: B
```

**Ejercicios prácticos**:

1. **`go-u2-l1-ex1` — Paridad con `if` de sentencia corta** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar una variable temporal en la cabecera de `if`.
   - **Enunciado**: Dado `numero := 18`, usa `if resto := numero % 2; resto == 0` para imprimir `18 es par` o en `else` imprimir `impar`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	numero := 18
	// Usa if con sentencia corta para evaluar resto
}
```
   - **expectedOutput**: `18 es par`
   - **Validación**: `mustContain: ["if resto := numero % 2; resto == 0"]`.
   - **hint**: Dentro del `if` escribe `fmt.Printf("%d es par\n", numero)` y en `else` `fmt.Printf("%d es impar\n", numero)`.

2. **`go-u2-l1-ex2` — Clasificador de códigos HTTP con `switch`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Agrupar múltiples valores en un mismo `case` sin usar `break`.
   - **Enunciado**: Dado `codigo := 201`, escribe un `switch codigo` que imprima `"Exito"` para `200, 201, 204`, `"Error cliente"` para `400, 404` y `"Otro"` en `default`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	codigo := 201
	// Implementa switch codigo con casos agrupados
}
```
   - **expectedOutput**: `Exito`
   - **Validación**: `mustContain: ["switch codigo", "case 200, 201, 204:", "case 400, 404:"]`, `mustNotContain: ["break"]`.
   - **hint**: Separa los valores de cada `case` con comas y no añadas `break`.

3. **`go-u2-l1-ex3` — Reparar `if` fuera de alcance y `switch` con rango** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir el acceso a una variable creada en sentencia corta fuera de su bloque y usar `switch` sin expresión.
   - **Enunciado**: El siguiente código intenta usar `doble` fuera del `if` y compara rangos incorrectamente en `switch`. Corrígelo para que imprima `Doble=14 | Tramo=Medio`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	base := 7
	if doble := base * 2; doble > 10 {
		fmt.Printf("Doble=%d | ", doble)
	}
	switch doble {
	case doble >= 15:
		fmt.Println("Tramo=Alto")
	case doble >= 10:
		fmt.Println("Tramo=Medio")
	default:
		fmt.Println("Tramo=Bajo")
	}
}
```
   - **expectedOutput**: `Doble=14 | Tramo=Medio`
   - **Validación**: `mustContain: ["doble := base * 2", "switch {"]`.
   - **hint**: Declara `doble := base * 2` antes del `if` (o mueve el `switch` con `switch {` al nivel donde `doble` es visible) y quita la expresión de `switch`.

4. **`go-u2-l1-ex4` — Conversor y validador de puerto en línea** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `if` con sentencia corta (`strconv.Atoi`) y `switch` sin expresión para validar rangos numéricos.
   - **Enunciado**: Dada `puertoTxt := "8080"`, usa `if p, err := strconv.Atoi(puertoTxt); err == nil` para validar `p`; dentro del `if`, usa un `switch` sin expresión que imprima `Puerto: 8080 (Sistema)` si `p < 1024`, `Puerto: 8080 (Usuario)` si `p <= 49151` y `Puerto: 8080 (Dinamico)` en `default`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"strconv"
)

func main() {
	puertoTxt := "8080"
	// Valida conversión con if corto y clasifica rango con switch sin expresión
}
```
   - **expectedOutput**: `Puerto: 8080 (Usuario)`
   - **Validación**: `mustContain: ["strconv.Atoi(puertoTxt)", "err == nil", "switch {", "case p < 1024:"]`.
   - **hint**: Coloca el `switch {` dentro del cuerpo del `if` donde `p` está en alcance.

---

#### Lección U2-L02: El bucle único `for` (clásico, condición, infinito y `range`)

- **Código**: `U2-L02`
- **Título**: El bucle único `for` (clásico, condición, infinito y `range`)
- **xpReward**: 25
- **Duración estimada**: 22 min
- **Prerequisito**: `U2-L01`

**Objetivo pedagógico**:
Dominar las cuatro formas de la única palabra clave de iteración en Go (`for` clásico de tres partes, `for` estilo `while`, bucle infinito `for {}` con `break`/`continue`, y `for ... range`) para recorrer números y colecciones sin errores de límites.

**Contexto práctico**:
Go elimina `while` y `do-while` para unificar toda iteración bajo `for`. Desde reintentar una operación con límite hasta recorrer caracteres Unicode o listas de tareas, entender sus variantes es indispensable en el código diario de Go.

**Teoría detallada**:
En Go solo existe la palabra clave `for`, pero adopta cuatro patrones claros:
1. **`for` clásico**: `for i := 0; i < 5; i++ { ... }` (sin paréntesis y con llaves obligatorias).
2. **`for` condicional (estilo `while`)**: `for saldo >= precio { ... }` repite mientras la condición sea verdadera.
3. **`for` infinito**: `for { ... }` gira indefinidamente hasta encontrar un `break` o `return`. Combinado con `continue` permite saltar iteraciones que no cumplen cierto filtro.
4. **`for ... range`**: `for idx, val := range coleccion { ... }` entrega en cada paso el índice (o clave) y una copia del elemento. Si solo necesitas el valor, descarta el índice con el identificador en blanco `_`: `for _, val := range coleccion`. Desde Go 1.22 también puedes escribir `for i := range 4` para iterar `0, 1, 2, 3`.

Cuando iteras un `string` con `for i, r := range texto`, Go decodifica automáticamente UTF-8 entregándote la posición en bytes `i` y la runa `r` (`rune`), en lugar de partir caracteres multibyte por la mitad.

**Comparación / Errores comunes**:
- **`for i := 0; i < len(s); i++` vs `for _, r := range s`**: el primero recorre bytes individuales (rompe acentos o emojis); `range` sobre `string` decodifica runas UTF-8 completas.
- **Error común**: declarar `for i, v := range lista` y no usar `i` genera error de compilación (`i declared and not used`); usa `_` para ignorarlo.
- **Error común**: olvidar actualizar la variable de control en un `for` estilo `while`, creando un bucle infinito accidental.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — `for` clásico**: Inicializa `i := 1`, comprueba `i <= 3`, ejecuta el cuerpo e incrementa `i++` al final de cada vuelta.
2. **Paso 2 — `for` condicional**: Evalúa únicamente la expresión booleana al inicio de cada iteración, igual que `while`.
3. **Paso 3 — `break` y `continue`**: `continue` salta al paso siguiente del bucle; `break` sale inmediatamente de él.
4. **Paso 4 — `for ... range`**: Extrae índice y copia del valor (o `_` para ignorar el índice) sin riesgo de desbordar índices.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Tres formas de `for`: clásico, condicional y `break`/`continue`*
```go
package main

import "fmt"

func main() {
	suma := 0
	for i := 1; i <= 5; i++ {
		if i%2 == 0 {
			continue
		}
		suma += i
	}

	pasos := 0
	energia := 10
	for energia > 0 {
		energia -= 4
		pasos++
	}
	fmt.Printf("SumaImpares=%d | Pasos=%d\n", suma, pasos)
}
```
- `expectedOutput`:
```text
SumaImpares=9 | Pasos=3
```

2. *`for ... range` sobre arreglo y cadena UTF-8*
```go
package main

import "fmt"

func main() {
	notas := [3]int{8, 9, 10}
	total := 0
	for _, n := range notas {
		total += n
	}

	runas := 0
	for range "Go🚀" {
		runas++
	}
	fmt.Printf("Total=%d | Runas=%d\n", total, runas)
}
```
- `expectedOutput`:
```text
Total=27 | Runas=3
```

**Ejercicios prácticos**:

1. **`go-u2-l2-ex1` — Acumulador con `for` clásico** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar un `for` clásico de tres partes para sumar una secuencia.
   - **Enunciado**: Calcula la suma de los enteros del `1` al `10` (inclusive) usando un `for` clásico e imprime `Suma 1..10: 55`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	suma := 0
	// Usa for i := 1; i <= 10; i++
	fmt.Printf("Suma 1..10: %d\n", suma)
}
```
   - **expectedOutput**: `Suma 1..10: 55`
   - **Validación**: `mustContain: ["for i := 1; i <= 10; i++"]`.
   - **hint**: Dentro del bucle haz `suma += i`.

2. **`go-u2-l2-ex2` — Simulador de recarga estilo `while`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Implementar un `for` condicional y contar iteraciones.
   - **Enunciado**: Parte con `bateria := 25` y `ciclos := 0`. Mientras `bateria < 100`, suma `20` a `bateria` e incrementa `ciclos++`. Al terminar imprime `Bateria=105 | Ciclos=4`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	bateria := 25
	ciclos := 0
	// Bucle for bateria < 100
}
```
   - **expectedOutput**: `Bateria=105 | Ciclos=4`
   - **Validación**: `mustContain: ["for bateria < 100", "ciclos++"]`.
   - **hint**: Dentro del bucle escribe `bateria += 20` y `ciclos++`, y fuera imprime con `fmt.Printf`.

3. **`go-u2-l2-ex3` — Reparar variable sin usar en `range` y condición de corte** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Usar `_` en `for ... range` y evitar un bucle infinito con `break`.
   - **Enunciado**: Este programa no compila porque `idx` no se usa y un `for` infinito nunca hace `break`. Corrígelo para sumar únicamente los valores positivos hasta encontrar un negativo (`-1`) e imprimir `Suma: 15`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	valores := [5]int{4, 6, 5, -1, 100}
	total := 0
	for idx, v := range valores {
		if v < 0 {
			continue
		}
		total += v
	}
	fmt.Printf("Suma: %d\n", total)
}
```
   - **expectedOutput**: `Suma: 15`
   - **Validación**: `mustContain: ["for _, v := range", "break"]`.
   - **hint**: Cambia `idx` por `_` y reemplaza `continue` por `break` para detenerte al ver `-1`.

4. **`go-u2-l2-ex4` — Contador de vocales UTF-8 con `for ... range` y `switch`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Recorrer runas de un `string` con `for ... range` y filtrar casos mediante `switch`.
   - **Enunciado**: Dada `frase := "Aprender Go"`, recórrela con `for _, r := range frase` y cuenta cuántas vocales (`'a','e','i','o','u','A','E','I','O','U'`) aparecen. Imprime `Vocales: 4`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	frase := "Aprender Go"
	vocales := 0
	// Recorre con range y suma vocales con switch r
	fmt.Printf("Vocales: %d\n", vocales)
}
```
   - **expectedOutput**: `Vocales: 4`
   - **Validación**: `mustContain: ["for _, r := range frase", "switch r"]`.
   - **hint**: En `switch r` pon `case 'a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U': vocales++`.

---

#### Lección U2-L03: Funciones, múltiples retornos y parámetros variádicos (`...int`)

- **Código**: `U2-L03`
- **Título**: Funciones, múltiples retornos y parámetros variádicos (`...int`)
- **xpReward**: 30
- **Duración estimada**: 25 min
- **Prerequisito**: `U2-L02`

**Objetivo pedagógico**:
Definir funciones con tipos explícitos en parámetros y retornos, devolver múltiples valores (la base del manejo de errores en Go) y crear funciones variádicas con `...T`.

**Contexto práctico**:
Casi todas las funciones de la biblioteca estándar de Go retornan `(resultado, ok)` o `(resultado, error)`, y utilidades como `fmt.Println` o `append` aceptan una cantidad variable de argumentos gracias a los parámetros variádicos.

**Teoría detallada**:
La firma de una función en Go declara primero el nombre del parámetro y después su tipo: `func sumar(a int, b int) int`. Cuando parámetros consecutivos comparten tipo, puedes abreviar: `func sumar(a, b int) int`.

Una seña de identidad de Go es el **retorno múltiple**: `func dividir(a, b int) (int, bool)`. Los paréntesis son obligatorios cuando hay dos o más valores de retorno. Quien llama la función recibe ambos valores (`cociente, ok := dividir(10, 2)`) o ignora alguno con `_`. Aunque existen los retornos nombrados (`(res int, ok bool)` con `return` desnudo), en funciones de más de unas pocas líneas suele preferirse `return valor1, valor2` explícito por claridad.

Además, el último parámetro de una función puede ser **variádico** usando tres puntos antes del tipo (`numeros ...int`). Dentro de la función, `numeros` se comporta como un *slice* `[]int` que puedes recorrer con `range`. Incluso si ya tienes un *slice* `s := []int{1, 2, 3}`, puedes expandirlo en la llamada escribiendo `sumarTodos(s...)`.

**Comparación / Errores comunes**:
- **Parámetro variádico vs *slice* normal**: `func f(nums ...int)` permite llamar `f()`, `f(1, 2)` o `f(slice...)`; `func f(nums []int)` exige pasar siempre un `[]int`.
- **Error común**: colocar el parámetro variádico antes de otro parámetro (`func f(nums ...int, mult int)` no compila; el variádico siempre va al final).
- **Error común**: omitir los paréntesis en retornos múltiples (`func f() int, bool` es inválido; debe ser `(int, bool)`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Firma tipada**: `func calc(a, b int) (int, int)` asigna `int` a ambos parámetros y prepara dos ranuras de salida.
2. **Paso 2 — Desempaquetado**: `s, p := calc(3, 4)` enlaza el primer retorno a `s` y el segundo a `p`.
3. **Paso 3 — Empaquetado variádico**: Llamar `sumar(2, 4, 6)` crea automáticamente un *slice* `[]int{2, 4, 6}` para el parámetro `nums ...int`.
4. **Paso 4 — Expansión con `...`**: Si ya tienes `datos := []int{2, 4}`, `sumar(datos...)` pasa sus elementos directamente sin envolverlo de nuevo.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Múltiples retornos con validación booleana*
```go
package main

import "fmt"

func dividirSeguro(a, b int) (int, bool) {
	if b == 0 {
		return 0, false
	}
	return a / b, true
}

func main() {
	if res, ok := dividirSeguro(20, 4); ok {
		fmt.Println("Resultado:", res)
	}
	_, valido := dividirSeguro(10, 0)
	fmt.Println("División por cero válida:", valido)
}
```
- `expectedOutput`:
```text
Resultado: 5
División por cero válida: false
```

2. *Función variádica `...int` y expansión de slice*
```go
package main

import "fmt"

func sumarTodo(base int, extras ...int) int {
	total := base
	for _, n := range extras {
		total += n
	}
	return total
}

func main() {
	fmt.Println("Directo:", sumarTodo(10, 5, 15))
	lista := []int{1, 2, 3}
	fmt.Println("Con slice:", sumarTodo(10, lista...))
}
```
- `expectedOutput`:
```text
Directo: 30
Con slice: 16
```

**Ejercicios prácticos**:

1. **`go-u2-l3-ex1` — Función básica con retorno único** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar una función con parámetros del mismo tipo y un retorno.
   - **Enunciado**: Implementa `areaRectangulo(ancho, alto int) int` y llámala desde `main` con `6` y `4` para imprimir `Area: 24`.
   - **initialCode**:
```go
package main

import "fmt"

// Define func areaRectangulo(ancho, alto int) int

func main() {
	fmt.Printf("Area: %d\n", areaRectangulo(6, 4))
}
```
   - **expectedOutput**: `Area: 24`
   - **Validación**: `mustContain: ["func areaRectangulo(ancho, alto int) int", "return ancho * alto"]`.
   - **hint**: Escribe `func areaRectangulo(ancho, alto int) int { return ancho * alto }`.

2. **`go-u2-l3-ex2` — Mínimo y máximo con retorno múltiple** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Devolver dos valores ordenados desde una función y desempaquetarlos.
   - **Enunciado**: Implementa `ordenarPar(a, b int) (int, int)` para que devuelva primero el menor y luego el mayor. En `main`, llama `menor, mayor := ordenarPar(42, 17)` e imprime `Menor=17 | Mayor=42`.
   - **initialCode**:
```go
package main

import "fmt"

func ordenarPar(a, b int) (int, int) {
	// Devuelve primero el menor y después el mayor
	return 0, 0
}

func main() {
	menor, mayor := ordenarPar(42, 17)
	fmt.Printf("Menor=%d | Mayor=%d\n", menor, mayor)
}
```
   - **expectedOutput**: `Menor=17 | Mayor=42`
   - **Validación**: `mustContain: ["func ordenarPar(a, b int) (int, int)", "return b, a"]`.
   - **hint**: Si `a > b`, `return b, a`; si no, `return a, b`.

3. **`go-u2-l3-ex3` — Reparar firma variádica y paréntesis de retorno** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir el orden de parámetros variádicos y la sintaxis de múltiples retornos.
   - **Enunciado**: Corrige la firma de `promediar` (el parámetro `...int` debe ir al final y los retornos entre paréntesis) y maneja el caso vacío sin dividir por cero para imprimir `Promedio=20 | Ok=true` y `Vacio=false`.
   - **initialCode**:
```go
package main

import "fmt"

func promediar(nums ...int, factor int) float64, bool {
	if len(nums) == 0 {
		return 0, false
	}
	suma := 0
	for _, n := range nums {
		suma += n
	}
	return float64(suma*factor) / float64(len(nums)), true
}

func main() {
	p, ok := promediar(5, 15, 2)
	_, okVacio := promediar(2)
	fmt.Printf("Promedio=%.0f | Ok=%t\n", p, ok)
	fmt.Printf("Vacio=%t\n", okVacio)
}
```
   - **expectedOutput**:
```text
Promedio=20 | Ok=true
Vacio=false
```
   - **Validación**: `mustContain: ["func promediar(factor int, nums ...int) (float64, bool)", "promediar(2, 5, 15)"]`.
   - **hint**: Mueve `factor int` antes de `nums ...int`, envuelve `(float64, bool)` entre paréntesis y ajusta la primera llamada a `promediar(2, 5, 15)`.

4. **`go-u2-l3-ex4` — Estadísticas variádicas con corte por etiqueta** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar parámetros fijos, `...int` y retorno múltiple `(int, int)` para conteo y suma filtrada.
   - **Enunciado**: Define `filtrarMayores(umbral int, valores ...int) (int, int)` que cuente cuántos `valores` son `>= umbral` y devuelva `(cantidad, sumaDeEsosValores)`. Con `umbral = 10` y `valores` `4, 12, 8, 25, 10`, imprime `Aprobados=3 | Suma=47`.
   - **initialCode**:
```go
package main

import "fmt"

// Define filtrarMayores(umbral int, valores ...int) (int, int)

func main() {
	datos := []int{4, 12, 8, 25, 10}
	cant, suma := filtrarMayores(10, datos...)
	fmt.Printf("Aprobados=%d | Suma=%d\n", cant, suma)
}
```
   - **expectedOutput**: `Aprobados=3 | Suma=47`
   - **Validación**: `mustContain: ["valores ...int", "(int, int)", "datos..."]`.
   - **hint**: Recorre `valores` con `for _, v := range valores`; si `v >= umbral`, haz `cant++` y `suma += v`.

---

#### Lección U2-L04: `defer` (orden LIFO) y funciones anónimas / closures

- **Código**: `U2-L04`
- **Título**: `defer` (orden LIFO) y funciones anónimas / closures
- **xpReward**: 30
- **Duración estimada**: 25 min
- **Prerequisito**: `U2-L03`

**Objetivo pedagógico**:
Entender la pila LIFO (*Last-In, First-Out*) de `defer` junto con la evaluación inmediata de sus argumentos, y construir funciones anónimas y *closures* que capturan estado de su entorno léxico.

**Contexto práctico**:
En Go `defer` garantiza cerrar archivos, liberar candados (`Mutex`) o registrar salidas incluso si una función retorna antes por error. Por su parte, los *closures* permiten crear generadores, filtros configurables y manejadores HTTP compactos.

**Teoría detallada**:
La sentencia `defer` pospone la ejecución de una llamada a función hasta justo antes de que la función contenedora retorne. Tiene dos reglas fundamentales:
1. **Orden LIFO**: si registras múltiples `defer`, se ejecutan en orden inverso al que fueron apilados (el último en diferirse es el primero en ejecutarse).
2. **Evaluación inmediata de argumentos**: los argumentos pasados a la función diferida se evalúan en el instante en que aparece el `defer`, no cuando la función finalmente retorna.

Por otro lado, en Go las funciones son ciudadanos de primera clase: puedes asignarlas a variables, pasarlas como parámetros o definir **funciones anónimas** (`func(x int) int { return x * 2 }`). Cuando una función anónima referencia variables declaradas en su función contenedora, forma un **closure**: conserva el acceso (por referencia) a esa variable incluso después de que la función creadora haya terminado, manteniendo estado privado entre llamadas.

**Comparación / Errores comunes**:
- **`defer fn(x)` vs `defer func() { fn(x) }()`**: el primero congela el valor actual de `x` al registrar el `defer`; el segundo lee `x` al momento de ejecutarse al final de la función.
- **Error común**: usar `defer` dentro de un bucle largo esperando que cierre recursos en cada vuelta (los `defer` no se ejecutan hasta que termina toda la función, acumulando recursos).
- **Error común**: olvidar los paréntesis `()` al final de una función anónima autoejecutada o diferida (`defer func() { ... }()`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Pila `defer`**: `defer fmt.Println("A")` y luego `defer fmt.Println("B")` apilan `[A, B]` esperando al retorno.
2. **Paso 2 — Captura de argumentos**: Si `x := 1` y haces `defer fmt.Println(x)`, el argumento `1` queda fijado aunque `x` cambie luego a `2`.
3. **Paso 3 — Desapilado LIFO**: Al llegar al `return`, salen en orden inverso: primero `"B"`, luego `"A"`.
4. **Paso 4 — Estado en *closure***: Una fábrica `crearContador()` devuelve un `func() int` que mantiene viva su variable `n` privada entre invocaciones.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Orden LIFO de `defer` y captura temprana de argumentos*
```go
package main

import "fmt"

func demoDefer() {
	x := 10
	defer fmt.Printf("Primero diferido (x=%d)\n", x)
	x = 99
	defer fmt.Printf("Segundo diferido (x=%d)\n", x)
	fmt.Println("Cuerpo ejecutado")
}

func main() {
	demoDefer()
}
```
- `expectedOutput`:
```text
Cuerpo ejecutado
Segundo diferido (x=99)
Primero diferido (x=10)
```

2. *Fábrica de *closures* con estado privado*
```go
package main

import "fmt"

func crearAcumulador(inicial int) func(int) int {
	total := inicial
	return func(delta int) int {
		total += delta
		return total
	}
}

func main() {
	cuenta := crearAcumulador(100)
	fmt.Println(cuenta(25))
	fmt.Println(cuenta(-10))
}
```
- `expectedOutput`:
```text
125
115
```

**Ejercicios prácticos**:

1. **`go-u2-l4-ex1` — Secuencia LIFO con `defer`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Predecir y ordenar llamadas diferidas en orden inverso.
   - **Enunciado**: Completa `trazar()` usando `defer` para que, aunque `"inicio"` se ejecute de forma normal al principio, las líneas diferidas impriman exactamente:
     `inicio`
     `cerrando-2`
     `cerrando-1`
   - **initialCode**:
```go
package main

import "fmt"

func trazar() {
	// Registra dos defer y luego imprime "inicio" (o viceversa respetando el orden LIFO)
}

func main() {
	trazar()
}
```
   - **expectedOutput**:
```text
inicio
cerrando-2
cerrando-1
```
   - **Validación**: `mustContain: ["defer fmt.Println(\"cerrando-1\")", "defer fmt.Println(\"cerrando-2\")"]`.
   - **hint**: Pon primero `defer fmt.Println("cerrando-1")`, luego `defer fmt.Println("cerrando-2")` y después `fmt.Println("inicio")`.

2. **`go-u2-l4-ex2` — Multiplicador configurable con *closure*** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Retornar una función anónima que captura un parámetro externo.
   - **Enunciado**: Implementa `nuevoMultiplicador(factor int) func(int) int`. En `main`, crea `triplicar := nuevoMultiplicador(3)` e imprime `triplicar(7)` -> `Resultado: 21`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa nuevoMultiplicador(factor int) func(int) int

func main() {
	triplicar := nuevoMultiplicador(3)
	fmt.Printf("Resultado: %d\n", triplicar(7))
}
```
   - **expectedOutput**: `Resultado: 21`
   - **Validación**: `mustContain: ["func nuevoMultiplicador(factor int) func(int) int", "return func("]`.
   - **hint**: Devuelve `func(n int) int { return n * factor }`.

3. **`go-u2-l4-ex3` — Reparar argumento congelado en `defer`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Entender cuándo `defer` evalúa el argumento y usar un *closure* diferido para leer el valor final.
   - **Enunciado**: El código siguiente imprime `Estado final: pendiente` porque `estado` se evalúa antes de cambiar a `"completado"`. Envuélvelo en `defer func() { ... }()` para que imprima `Estado final: completado`.
   - **initialCode**:
```go
package main

import "fmt"

func procesar() {
	estado := "pendiente"
	defer fmt.Printf("Estado final: %s\n", estado)
	estado = "completado"
}

func main() {
	procesar()
}
```
   - **expectedOutput**: `Estado final: completado`
   - **Validación**: `mustContain: ["defer func()", "}()"]`.
   - **hint**: Reemplaza el `defer` directo por `defer func() { fmt.Printf("Estado final: %s\n", estado) }()`.

4. **`go-u2-l4-ex4` — Generador de tickets con limpieza diferida** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `closure` secuencial y `defer` para auditoría de cierre.
   - **Enunciado**: Crea `crearGenerador(prefijo string) func() string` que mantenga un contador interno empezando en `1` y devuelva `"T-1"`, `"T-2"`, etc. En `main`, registra `defer fmt.Println("Turno cerrado")`, llama al generador dos veces para `"T"` e imprime ambos códigos antes del mensaje diferido.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa crearGenerador(prefijo string) func() string

func main() {
	defer fmt.Println("Turno cerrado")
	siguiente := crearGenerador("T")
	fmt.Println(siguiente())
	fmt.Println(siguiente())
}
```
   - **expectedOutput**:
```text
T-1
T-2
Turno cerrado
```
   - **Validación**: `mustContain: ["func crearGenerador", "defer fmt.Println(\"Turno cerrado\")", "fmt.Sprintf"]`.
   - **hint**: Usa `n := 0` dentro de `crearGenerador`; en el closure haz `n++` y devuelve `fmt.Sprintf("%s-%d", prefijo, n)`.

---

#### Examen de la Unidad 2: Control de flujo y funciones

- **ID del examen**: `go-u2-exam`
- **Título**: Examen de la Unidad 2: Control de flujo y funciones (`control-de-flujo-y-funciones`)
- **passingScore**: 70
- **xpReward**: 60
- **Prerequisito**: `U2-L04`

##### Parte 1 — Teoría

1. **`go-u2-q1`** *(Tema: `if` con sentencia corta)*
   - **Enunciado**: ¿Cuál es la regla de alcance de la variable `n` en `if n := calcular(); n > 0 { ... } else { ... }`?
   - **Opciones**:
     - `A`: `n` es visible en toda la función que contiene al `if`.
     - `B`: `n` solo es visible dentro del bloque `if` y su bloque `else`.
     - `C`: `n` solo existe dentro del `if`, no en el `else`.
     - `D`: `n` se convierte automáticamente en una variable global.
   - **Respuesta correcta**: `B`
   - **Explicación**: Las variables declaradas en la sentencia corta de un `if` tienen alcance limitado tanto al bloque `if` como a sus ramas `else if` / `else`, y dejan de existir al cerrarse el condicional.

2. **`go-u2-q2`** *(Tema: Comportamiento de `switch`)*
   - **Enunciado**: ¿Qué imprime este código?
   - **codeSnippet**:
```go
x := 2
switch x {
case 1, 2:
	fmt.Print("A")
case 2, 3:
	fmt.Print("B")
default:
	fmt.Print("C")
}
```
   - **Opciones**:
     - `A`: `AB`
     - `B`: `ABC`
     - `C`: `A`
     - `D`: Error de compilación porque `2` aparece en dos casos.
   - **Respuesta correcta**: `C`
   - **Explicación**: En Go el `switch` evalúa casos de arriba abajo y termina automáticamente tras ejecutar el primer `case` coincidente (`case 1, 2:`), sin *fallthrough*.

3. **`go-u2-q3`** *(Tema: Bucle `for` y UTF-8)*
   - **Enunciado**: Al iterar un `string` en Go con `for i, ch := range texto`, ¿qué tipo tiene `ch`?
   - **Opciones**:
     - `A`: `rune` (código Unicode decodificado de UTF-8).
     - `B`: `byte` sin signo (`uint8`).
     - `C`: `string` de longitud 1.
     - `D`: `*byte` (puntero al carácter).
   - **Respuesta correcta**: `A`
   - **Explicación**: `for ... range` sobre un `string` decodifica cada carácter UTF-8 y entrega su desplazamiento en bytes `i` junto con el `rune` correspondiente.

4. **`go-u2-q4`** *(Tema: Parámetros variádicos)*
   - **Enunciado**: Tienes `func sumar(vals ...int) int` y un *slice* `s := []int{3, 4, 5}`. ¿Cómo pasas `s` a `sumar`?
   - **Opciones**:
     - `A`: `sumar(s)`
     - `B`: `sumar(*s)`
     - `C`: `sumar(&s)`
     - `D`: `sumar(s...)`
   - **Respuesta correcta**: `D`
   - **Explicación**: Para desempaquetar un *slice* existente como argumentos de un parámetro variádico `...T`, Go exige añadir `...` después del nombre del slice (`s...`).

5. **`go-u2-q5`** *(Tema: `defer` LIFO y evaluación de argumentos)*
   - **Enunciado**: ¿Qué imprime `f()` al ejecutarse?
   - **codeSnippet**:
```go
func f() {
	n := 1
	defer fmt.Print(n)
	n = 2
	defer fmt.Print(n)
	fmt.Print(3)
}
```
   - **Opciones**:
     - `A`: `321`
     - `B`: `322`
     - `C`: `123`
     - `D`: `312`
   - **Respuesta correcta**: `A`
   - **Explicación**: Primero imprime `3`; luego desapila el segundo `defer` (que capturó `n = 2`) y por último el primero (que capturó `n = 1`), produciendo `321`.

##### Parte 2 — Práctica

1. **`go-u2-p1` — Evaluador variádico de calificaciones con `switch`**
   - **Habilidad evaluada**: Combinar función variádica, múltiples retornos, `for ... range` y `switch` sin expresión.
   - **Enunciado**: Implementa `evaluarNotas(notas ...int) (float64, string)`: si no hay notas devuelve `0, "Sin datos"`; de lo contrario calcula el promedio decimal y clasifica `"Sobresaliente"` (`>= 90`), `"Aprobado"` (`>= 70`) o `"Refuerzo"` (`< 70`). En `main`, evalúa `80, 95, 65` e imprime `Promedio: 80.0 | Estado: Aprobado`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa evaluarNotas(notas ...int) (float64, string)

func main() {
	prom, estado := evaluarNotas(80, 95, 65)
	fmt.Printf("Promedio: %.1f | Estado: %s\n", prom, estado)
}
```
   - **expectedOutput**: `Promedio: 80.0 | Estado: Aprobado`
   - **Validación**: `mustContain: ["notas ...int", "(float64, string)", "switch {"]`.
   - **hint**: Suma las notas en un `for _, n := range notas`, calcula `prom := float64(suma) / float64(len(notas))` y clasifica `prom` con `switch { ... }`.

2. **`go-u2-p2` — Auditoría con *closure* y `defer` LIFO**
   - **Habilidad evaluada**: Integrar *closures* con estado, `if` con sentencia corta y `defer` en orden LIFO.
   - **Enunciado**: Implementa `crearLimitador(max int) func(int) bool` que lleve un acumulado interno: si `acumulado + consumo <= max`, suma `consumo` y devuelve `true`; si lo supera, no suma y devuelve `false`. En `main`, registra `defer fmt.Println("Fin auditoria")` antes de llamar `usar := crearLimitador(10)` con `4`, `5` y `3` usando `if ok := usar(...); ok` para imprimir solo los aceptados (`+4`, `+5`) y al final `Fin auditoria`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa crearLimitador(max int) func(int) bool

func main() {
	defer fmt.Println("Fin auditoria")
	usar := crearLimitador(10)
	// Prueba con 4, 5 y 3 usando if con sentencia corta
}
```
   - **expectedOutput**:
```text
+4
+5
Fin auditoria
```
   - **Validación**: `mustContain: ["func crearLimitador", "defer fmt.Println", "if ok :="]`.
   - **hint**: Usa un `for _, gasto := range [3]int{4, 5, 3}` y dentro haz `if ok := usar(gasto); ok { fmt.Printf("+%d\n", gasto) }`.

---

### Unidad 3: Colecciones y manejo eficiente de datos (`colecciones-en-go`)

#### Lección U3-L01: Arreglos fijos vs `slices` dinámicos (`len`, `cap`, `append`, `make`)

- **Código**: `U3-L01`
- **Título**: Arreglos fijos vs `slices` dinámicos (`len`, `cap`, `append`, `make`)
- **xpReward**: 30
- **Duración estimada**: 25 min
- **Prerequisito**: Examen de la Unidad 2

**Objetivo pedagógico**:
Diferenciar arreglos de longitud fija `[N]T` frente a *slices* dinámicos `[]T`, inspeccionar `len` y `cap`, reservar capacidad con `make` y evitar la trampa del arreglo subyacente compartido al usar `append` sobre sub-slices.

**Contexto práctico**:
Casi todas las listas en Go se modelan con *slices* porque crecen bajo demanda sin copiar toda la estructura en cada paso. Comprender cómo un *slice* apunta a una ventana de un arreglo subyacente evita bugs silenciosos donde modificar un sub-slice altera inesperadamente la lista original.

**Teoría detallada**:
Un **arreglo** `[3]int` tiene longitud fija que forma parte de su tipo (`[3]int` y `[4]int` son tipos incompatibles) y al pasarse a una función se copia completo por valor. Por eso en Go casi siempre usamos **slices** (`[]int`), que son descriptores ligeros de tres campos: un puntero a un arreglo subyacente, su longitud (`len(s)`) y su capacidad disponible hasta el final del arreglo (`cap(s)`).

Puedes crear un *slice* con literal `[]int{1, 2, 3}`, cortando un arreglo o slice existente (`s[1:3]`), o reservando memoria previa con `make([]int, len, cap)`. Para añadir elementos se usa `s = append(s, valor)`. Si `len(s) < cap(s)`, `append` escribe en la siguiente ranura libre del arreglo subyacente; si alcanza la capacidad, asigna un nuevo arreglo más grande y copia los elementos.

Aquí aparece la **trampa del arreglo subyacente compartido**: si creas `sub := base[0:2]` sobre un slice de capacidad `4` y llamas `sub = append(sub, 99)`, como `cap(sub)` todavía es `4`, `append` sobrescribe el índice `2` de `base` en lugar de reservar memoria nueva. Para evitarlo en cortes parciales, usa la expresión de tres índices `base[0:2:2]` que limita `cap` al largo del corte.

**Comparación / Errores comunes**:
- **Slice `nil` vs slice vacío**: `var s []int` tiene `len == 0` y `s == nil`; `s := []int{}` tiene `len == 0` y `s != nil`, pero ambos aceptan `append` sin error.
- **Error común**: llamar `append(s, x)` sin reasignar el resultado (`s = append(s, x)`), descartando el nuevo descriptor si cambió la longitud o capacidad.
- **Error común**: modificar un sub-slice `s[1:3]` esperando que sea una copia independiente de `s`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Descriptor de 3 campos**: `s := make([]int, 2, 4)` crea un arreglo subyacente de `4` enteros y una ventana visible de `len=2, cap=4`.
2. **Paso 2 — Crecimiento dentro de `cap`**: `s = append(s, 30)` coloca `30` en el índice `2` sin realocar memoria (`len=3, cap=4`).
3. **Paso 3 — Realocación al superar `cap`**: Al superar `4` elementos, Go reserva un arreglo nuevo de mayor capacidad y mueve la referencia del slice.
4. **Paso 4 — Corte seguro**: `base[0:2:2]` fija `cap=2`, forzando a que el siguiente `append` asigne su propio arreglo sin pisar `base`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Evolución de `len` y `cap` con `make` y `append`*
```go
package main

import "fmt"

func main() {
	datos := make([]int, 0, 2)
	fmt.Printf("Inicio: len=%d cap=%d\n", len(datos), cap(datos))
	datos = append(datos, 10, 20)
	fmt.Printf("Lleno:  len=%d cap=%d\n", len(datos), cap(datos))
	datos = append(datos, 30)
	fmt.Printf("Crece:  len=%d cap=%d datos=%v\n", len(datos), cap(datos), datos)
}
```
- `expectedOutput`:
```text
Inicio: len=0 cap=2
Lleno:  len=2 cap=2
Crece:  len=3 cap=4 datos=[10 20 30]
```

2. *Trampa del sub-slice compartido vs corte con 3 índices `a[low:high:max]`*
```go
package main

import "fmt"

func main() {
	base := []int{1, 2, 3, 4}
	compartido := base[0:2]
	compartido = append(compartido, 99)
	fmt.Println("Base tras compartido:", base)

	aislado := base[0:2:2]
	aislado = append(aislado, 77)
	fmt.Println("Base tras aislado:", base)
	fmt.Println("Aislado:", aislado)
}
```
- `expectedOutput`:
```text
Base tras compartido: [1 2 99 4]
Base tras aislado: [1 2 99 4]
Aislado: [1 2 77]
```

**Ejercicios prácticos**:

1. **`go-u3-l1-ex1` — Construcción dinámica con `make` y `append`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Reservar capacidad inicial con `make` y agregar elementos con `append`.
   - **Enunciado**: Crea un slice `cola := make([]string, 0, 3)` y añade `"uno"`, `"dos"` y `"tres"` usando `append`. Imprime `len=3 cap=3 items=[uno dos tres]`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	cola := make([]string, 0, 3)
	// Agrega los tres textos con append e imprime el resumen
}
```
   - **expectedOutput**: `len=3 cap=3 items=[uno dos tres]`
   - **Validación**: `mustContain: ["make([]string, 0, 3)", "append("]`.
   - **hint**: Haz `cola = append(cola, "uno", "dos", "tres")` y usa `fmt.Printf("len=%d cap=%d items=%v\n", len(cola), cap(cola), cola)`.

2. **`go-u3-l1-ex2` — Comparar paso por valor en arreglo vs slice** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Comprobar que un arreglo `[3]int` se copia al pasarse a función, mientras `[]int` comparte respaldo.
   - **Enunciado**: Define `modificarArreglo(a [3]int)` y `modificarSlice(s []int)` que pongan `99` en el índice `0`. Desde `main`, llama ambas sobre `arr := [3]int{1, 2, 3}` y `sl := []int{1, 2, 3}` e imprime `Arr=[1 2 3] | Slice=[99 2 3]`.
   - **initialCode**:
```go
package main

import "fmt"

func modificarArreglo(a [3]int) {
	a[0] = 99
}

// Define modificarSlice(s []int)

func main() {
	arr := [3]int{1, 2, 3}
	sl := []int{1, 2, 3}
	modificarArreglo(arr)
	// Llama a modificarSlice(sl) e imprime ambos
}
```
   - **expectedOutput**: `Arr=[1 2 3] | Slice=[99 2 3]`
   - **Validación**: `mustContain: ["func modificarSlice(s []int)", "s[0] = 99"]`.
   - **hint**: En `modificarSlice` asigna `s[0] = 99` y llama `modificarSlice(sl)` en `main`.

3. **`go-u3-l1-ex3` — Reparar reasignación de `append` y fuga en sub-slice** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un `append` sin reasignación y proteger el slice original con corte de tres índices.
   - **Enunciado**: El código siguiente pierde el valor agregado a `final` y además altera `origen` cuando extiende `prefijo`. Corrígelo usando `origen[:2:2]` y reasignando `append` para imprimir `Origen=[10 20 30 40] | Prefijo=[10 20 99]`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	origen := []int{10, 20, 30, 40}
	prefijo := origen[:2]
	append(prefijo, 99)
	fmt.Printf("Origen=%v | Prefijo=%v\n", origen, prefijo)
}
```
   - **expectedOutput**: `Origen=[10 20 30 40] | Prefijo=[10 20 99]`
   - **Validación**: `mustContain: ["origen[:2:2]", "prefijo = append(prefijo, 99)"]`.
   - **hint**: Cambia `origen[:2]` por `origen[:2:2]` y asigna el retorno: `prefijo = append(prefijo, 99)`.

4. **`go-u3-l1-ex4` — Ventana de últimos elementos con rebanado** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `len`, índices dinámicos y sub-slices seguros dentro de una función auxiliar.
   - **Enunciado**: Implementa `ultimosN(datos []int, n int) []int`: si `n >= len(datos)` devuelve todos los elementos; si `n <= 0` devuelve un slice vacío `[]int{}`; en caso contrario devuelve `datos[len(datos)-n:]`. Prueba con `[]int{5, 10, 15, 20, 25}` y `n = 2` imprimiendo `Ventana: [20 25]`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa ultimosN(datos []int, n int) []int

func main() {
	serie := []int{5, 10, 15, 20, 25}
	fmt.Printf("Ventana: %v\n", ultimosN(serie, 2))
}
```
   - **expectedOutput**: `Ventana: [20 25]`
   - **Validación**: `mustContain: ["func ultimosN", "len(datos)-n"]`.
   - **hint**: Comprueba primero `if n <= 0 { return []int{} }` y `if n >= len(datos) { return datos }`, luego `return datos[len(datos)-n:]`.

---

#### Lección U3-L02: Operaciones seguras con `copy` y paquete estándar `slices`

- **Código**: `U3-L02`
- **Título**: Operaciones seguras con `copy` y paquete estándar `slices`
- **xpReward**: 30
- **Duración estimada**: 22 min
- **Prerequisito**: `U3-L01`

**Objetivo pedagógico**:
Duplicar *slices* de forma independiente usando `copy` y `slices.Clone`, y ordenar, buscar, comparar o eliminar elementos de forma segura con el paquete estándar `slices` (Go 1.21+).

**Contexto práctico**:
Antes de Go 1.21 cada proyecto reescribía funciones auxiliares para clonar, buscar u ordenar listas. Hoy el paquete `slices` ofrece operaciones genéricas optimizadas que evitan errores de índices y eliminan dependencias de arreglos compartidos.

**Teoría detallada**:
La función incorporada `copy(dst, src)` copia hasta `min(len(dst), len(src))` elementos desde `src` hacia `dst` y devuelve el número de elementos copiados. Es fundamental recordar que `dst` **debe tener longitud suficiente** asignada previamente con `make([]T, len(src))`; si `len(dst) == 0`, `copy` copiará `0` elementos aunque `cap(dst)` sea mayor.

Desde Go 1.21, el paquete estándar `"slices"` simplifica las tareas más habituales:
- `slices.Clone(s)`: crea una copia nueva totalmente desacoplada del arreglo subyacente original.
- `slices.Sort(s)`: ordena el *slice* en sitio en orden ascendente (para tipos ordenables como `int`, `float64`, `string`).
- `slices.Contains(s, valor)` y `slices.Index(s, valor)`: buscan presencia o posición exacta.
- `slices.Equal(a, b)`: compara elemento a elemento si dos slices tienen el mismo contenido y longitud.
- `slices.Delete(s, i, j)`: elimina el rango `[i, j)` devolviendo el nuevo slice actualizado.

**Comparación / Errores comunes**:
- **`copy(dst, src)` vs `slices.Clone(src)`**: `copy` requiere crear `dst` con `len` exacto antes y permite copiar subrangos; `slices.Clone` reserva y copia todo en una línea.
- **Error común**: usar `make([]int, 0, len(src))` como destino de `copy(dst, src)`, lo que copia `0` elementos porque `len(dst)` es `0`.
- **Error común**: olvidar reasignar `s = slices.Delete(s, i, i+1)` tras eliminar un elemento.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Longitud de destino en `copy`**: `dst := make([]int, len(src))` prepara ranuras reales (`len`), no solo capacidad reservada.
2. **Paso 2 — Aislamiento con `slices.Clone`**: El nuevo slice apunta a otro arreglo independiente; editarlo no afecta al origen.
3. **Paso 3 — Ordenamiento en sitio**: `slices.Sort(copia)` reordena los elementos sin cambiar la referencia de `copia`.
4. **Paso 4 — Eliminación limpia**: `slices.Delete(s, 1, 2)` desplaza los elementos posteriores y recorta `len` en `1`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Clonación segura con `copy` vs `slices.Clone`*
```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	original := []int{30, 10, 20}
	copiaA := make([]int, len(original))
	copy(copiaA, original)
	copiaB := slices.Clone(original)

	slices.Sort(copiaB)
	copiaA[0] = 99

	fmt.Println("Original:", original)
	fmt.Println("CopiaA:  ", copiaA)
	fmt.Println("CopiaB:  ", copiaB)
}
```
- `expectedOutput`:
```text
Original: [30 10 20]
CopiaA:   [99 10 20]
CopiaB:   [10 20 30]
```

2. *Búsqueda, comparación y borrado con `slices`*
```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	etiquetas := []string{"auth", "cache", "logs"}
	tieneCache := slices.Contains(etiquetas, "cache")
	pos := slices.Index(etiquetas, "cache")
	etiquetas = slices.Delete(etiquetas, pos, pos+1)
	esperado := []string{"auth", "logs"}

	fmt.Printf("Contiene=%t | Iguales=%t | Final=%v\n", tieneCache, slices.Equal(etiquetas, esperado), etiquetas)
}
```
- `expectedOutput`:
```text
Contiene=true | Iguales=true | Final=[auth logs]
```

**Ejercicios prácticos**:

1. **`go-u3-l2-ex1` — Ordenar y buscar en slice de enteros** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `slices.Sort` y `slices.Contains`.
   - **Enunciado**: Dado `codigos := []int{404, 200, 500, 201}`, ordénalo con `slices.Sort`, verifica si contiene `200` con `slices.Contains` e imprime `Orden=[200 201 404 500] | Tiene200=true`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	codigos := []int{404, 200, 500, 201}
	// Ordena codigos y verifica si contiene 200
}
```
   - **expectedOutput**: `Orden=[200 201 404 500] | Tiene200=true`
   - **Validación**: `mustContain: ["slices.Sort(codigos)", "slices.Contains(codigos, 200)"]`.
   - **hint**: Llama `slices.Sort(codigos)` y guarda `tiene := slices.Contains(codigos, 200)`.

2. **`go-u3-l2-ex2` — Copia independiente con `slices.Clone`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Clonar un slice antes de ordenarlo para preservar el orden original.
   - **Enunciado**: Dado `tiempos := []int{45, 12, 30}`, crea `ordenados := slices.Clone(tiempos)` y ordénalo con `slices.Sort`. Imprime `Original=[45 12 30] | Ordenados=[12 30 45]`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	tiempos := []int{45, 12, 30}
	// Clona en ordenados y ordena sin mutar tiempos
}
```
   - **expectedOutput**: `Original=[45 12 30] | Ordenados=[12 30 45]`
   - **Validación**: `mustContain: ["slices.Clone(tiempos)", "slices.Sort("]`.
   - **hint**: `ordenados := slices.Clone(tiempos)` y `slices.Sort(ordenados)`.

3. **`go-u3-l2-ex3` — Reparar `copy` con longitud cero** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un `make` con `len=0` al usar `copy` y reasignar `slices.Delete`.
   - **Enunciado**: Este programa copia `0` elementos porque `copia` tiene `len=0` y olvida reasignar `slices.Delete`. Corrígelo para duplicar `nombres` y eliminar `"beta"` de `copia`, imprimiendo `Orig=[alfa beta gamma] | Copia=[alfa gamma]`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	nombres := []string{"alfa", "beta", "gamma"}
	copia := make([]string, 0, len(nombres))
	copy(copia, nombres)
	slices.Delete(copia, 1, 2)
	fmt.Printf("Orig=%v | Copia=%v\n", nombres, copia)
}
```
   - **expectedOutput**: `Orig=[alfa beta gamma] | Copia=[alfa gamma]`
   - **Validación**: `mustContain: ["make([]string, len(nombres))", "copia = slices.Delete("]`.
   - **hint**: Usa `make([]string, len(nombres))` y asigna `copia = slices.Delete(copia, 1, 2)`.

4. **`go-u3-l2-ex4` — Eliminador seguro por valor con `slices.Index` y `slices.Equal`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `slices.Clone`, `slices.Index`, `slices.Delete` y `slices.Equal` en una función pura.
   - **Enunciado**: Implementa `quitarValor(lista []string, objetivo string) []string` que clone `lista`, busque `objetivo` con `slices.Index` y, si `idx >= 0`, lo elimine con `slices.Delete`. En `main`, elimina `"temp"` de `[]string{"api", "temp", "db"}` y verifica con `slices.Equal` frente a `[]string{"api", "db"}`. Imprime `Resultado=[api db] | Coincide=true`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
)

// Implementa quitarValor(lista []string, objetivo string) []string

func main() {
	base := []string{"api", "temp", "db"}
	limpio := quitarValor(base, "temp")
	coincide := slices.Equal(limpio, []string{"api", "db"})
	fmt.Printf("Resultado=%v | Coincide=%t\n", limpio, coincide)
}
```
   - **expectedOutput**: `Resultado=[api db] | Coincide=true`
   - **Validación**: `mustContain: ["slices.Clone", "slices.Index", "slices.Delete", "slices.Equal"]`.
   - **hint**: `res := slices.Clone(lista); if idx := slices.Index(res, objetivo); idx >= 0 { res = slices.Delete(res, idx, idx+1) }; return res`.

---

#### Lección U3-L03: Mapas (`map[K]V`), idioma *comma ok*, `delete` e iteración determinista

- **Código**: `U3-L03`
- **Título**: Mapas (`map[K]V`), idioma *comma ok*, `delete` e iteración determinista
- **xpReward**: 35
- **Duración estimada**: 25 min
- **Prerequisito**: `U3-L02`

**Objetivo pedagógico**:
Crear e inicializar mapas `map[K]V`, distinguir claves ausentes de valores cero mediante el idioma *comma ok* (`v, ok`), eliminar entradas con `delete` y garantizar salidas 100 % deterministas ordenando las claves con `slices.Sort` antes de iterar.

**Contexto práctico**:
Los mapas indexan configuraciones, contadores de frecuencia o cachés en tiempo `O(1)`. Sin embargo, Go aleatoriza intencionalmente el orden de iteración de `range mapa` en cada ejecución; ordenar las claves antes de imprimir o serializar es obligatorio para pruebas y reportes reproducibles.

**Teoría detallada**:
Un mapa se declara como `map[TipoClave]TipoValor`. Atención crítica: un mapa sin inicializar (`var m map[string]int`) es `nil`. Puedes **leer** de un mapa `nil` (devuelve el valor cero), pero **escribir** en un mapa `nil` provoca un `panic` inmediato en tiempo de ejecución. Siempre inicializa antes de insertar usando literal (`m := map[string]int{"go": 1}`) o `make(map[string]int)`.

Cuando consultas `valor := m[clave]`, si la clave no existe Go devuelve el valor cero del tipo (`0` para `int`, `""` para `string`). Para saber si la clave realmente estaba presente usa el idioma **comma ok**: `valor, ok := m[clave]`. Para borrar una entrada usa `delete(m, clave)` (es seguro incluso si la clave no existe).

Como Go **randomiza el orden de iteración** de los mapas para evitar que dependas de un orden interno, siempre que necesites imprimir o procesar un mapa en orden determinista debes extraer sus claves a un slice, ordenarlas con `slices.Sort(claves)` e iterar sobre ese slice ordenado.

**Comparación / Errores comunes**:
- **Lectura simple `m[k]` vs `v, ok := m[k]`**: si `m["saldo"] == 0`, `m["saldo"]` devuelve `0` tanto si existe con valor `0` como si no existe; solo `ok` distingue ambos casos.
- **Error común**: escribir `m["clave"] = 1` sobre un `var m map[string]int` sin `make` o literal (`panic: assignment to entry in nil map`).
- **Error común**: iterar `for k, v := range m` directamente cuando la salida debe tener orden fijo.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Inicialización segura**: `m := make(map[string]int)` asigna la tabla hash lista para escritura.
2. **Paso 2 — Idioma *comma ok***: `v, ok := m["x"]` entrega `(0, false)` si falta, o `(valor, true)` si existe.
3. **Paso 3 — Borrado con `delete`**: `delete(m, "temporal")` quita la clave sin fallar si no existía.
4. **Paso 4 — Orden determinista**: Extraer claves en `claves`, llamar `slices.Sort(claves)` y consultar `m[k]` en orden alfabético garantiza salida idéntica siempre.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`make`, idioma *comma ok* y `delete`*
```go
package main

import "fmt"

func main() {
	stock := make(map[string]int)
	stock["teclado"] = 0
	stock["raton"] = 5

	if cant, ok := stock["teclado"]; ok {
		fmt.Printf("Teclado presente con stock=%d\n", cant)
	}
	if _, ok := stock["monitor"]; !ok {
		fmt.Println("Monitor no registrado")
	}
	delete(stock, "raton")
	fmt.Println("Total entradas:", len(stock))
}
```
- `expectedOutput`:
```text
Teclado presente con stock=0
Monitor no registrado
Total entradas: 1
```

2. *Iteración determinista ordenando claves con `slices.Sort`*
```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	puertos := map[string]int{
		"postgres": 5432,
		"api":      8080,
		"redis":    6379,
	}

	claves := make([]string, 0, len(puertos))
	for k := range puertos {
		claves = append(claves, k)
	}
	slices.Sort(claves)

	for _, k := range claves {
		fmt.Printf("%s=%d\n", k, puertos[k])
	}
}
```
- `expectedOutput`:
```text
api=8080
postgres=5432
redis=6379
```

**Ejercicios prácticos**:

1. **`go-u3-l3-ex1` — Consulta segura con *comma ok*** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `v, ok := mapa[clave]` para distinguir existencia y ausencia.
   - **Enunciado**: Dado `notas := map[string]int{"ana": 95, "luis": 0}`, consulta `"luis"` y `"eva"` usando `v, ok`. Imprime `luis=0 (ok=true) | eva=0 (ok=false)`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	notas := map[string]int{"ana": 95, "luis": 0}
	// Consulta "luis" y "eva" con comma ok
}
```
   - **expectedOutput**: `luis=0 (ok=true) | eva=0 (ok=false)`
   - **Validación**: `mustContain: ["notas[\"luis\"]", "notas[\"eva\"]"]`.
   - **hint**: `vLuis, okLuis := notas["luis"]` y `vEva, okEva := notas["eva"]`.

2. **`go-u3-l3-ex2` — Conteo de frecuencias e impresión ordenada** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Acumular conteos en un `map[string]int` y ordenar sus claves con `slices.Sort`.
   - **Enunciado**: Dada `lista := []string{"go", "rust", "go", "sql", "go", "rust"}`, cuenta ocurrencias en un mapa, ordena las claves alfabéticamente con `slices.Sort` e imprime `go:3 rust:2 sql:1` en una línea o una entrada por línea (`go:3`, `rust:2`, `sql:1`). Imprime exactamente una entrada por línea.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	lista := []string{"go", "rust", "go", "sql", "go", "rust"}
	conteo := make(map[string]int)
	// Cuenta frecuencias, extrae y ordena claves con slices.Sort e imprime k:v
}
```
   - **expectedOutput**:
```text
go:3
rust:2
sql:1
```
   - **Validación**: `mustContain: ["slices.Sort(", "conteo[", "for _, k := range"]`.
   - **hint**: Primero `for _, item := range lista { conteo[item]++ }`; luego arma `claves`, ordena con `slices.Sort(claves)` y recorre `claves`.

3. **`go-u3-l3-ex3` — Reparar escritura en mapa `nil` y orden aleatorio** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Inicializar un mapa con `make` antes de escribir y ordenar claves con `slices.Sort`.
   - **Enunciado**: El código siguiente entra en *panic* por escribir en un mapa `nil` y además itera directamente sin ordenar claves. Corrígelo usando `make`, agrega `"beta": 2` y `"alfa": 1`, elimina `"temp"` si existiera e imprime en orden alfabético `alfa=1` y `beta=2`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	var config map[string]int
	config["beta"] = 2
	config["alfa"] = 1
	config["temp"] = 99
	delete(config, "temp")

	claves := []string{}
	for k := range config {
		claves = append(claves, k)
	}
	_ = slices.Sort[[]string, string]
	for _, k := range claves {
		fmt.Printf("%s=%d\n", k, config[k])
	}
}
```
   - **expectedOutput**:
```text
alfa=1
beta=2
```
   - **Validación**: `mustContain: ["make(map[string]int)", "slices.Sort(claves)", "delete(config, \"temp\")"]`.
   - **hint**: Cambia `var config map[string]int` por `config := make(map[string]int)` y llama `slices.Sort(claves)`.

4. **`go-u3-l3-ex4` — Inventario determinista con altas, bajas y consulta** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `map[string]int`, `delete`, *comma ok* y `slices.Sort` en un reporte ordenado.
   - **Enunciado**: Parte de `inv := map[string]int{"cpu": 4, "ram": 8, "disco": 2}`. Suma `2` a `"ram"`, borra `"disco"` con `delete` y verifica si `"gpu"` existe (como no existe, imprímelo aparte). Imprime primero las claves restantes ordenadas (`cpu:4`, `ram:10`) y luego `gpu disponible: false`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	inv := map[string]int{"cpu": 4, "ram": 8, "disco": 2}
	// Actualiza ram, elimina disco, ordena claves e imprime
}
```
   - **expectedOutput**:
```text
cpu:4
ram:10
gpu disponible: false
```
   - **Validación**: `mustContain: ["delete(inv, \"disco\")", "slices.Sort(", "_, ok := inv[\"gpu\"]"]`.
   - **hint**: Haz `inv["ram"] += 2`, `delete(inv, "disco")`, ordena las claves de `inv` con `slices.Sort` y finalmente comprueba `_, ok := inv["gpu"]`.

---

#### Lección U3-L04: `rune` vs `byte` en cadenas UTF-8 y `strings.Builder`

- **Código**: `U3-L04`
- **Título**: `rune` vs `byte` en cadenas UTF-8 y `strings.Builder`
- **xpReward**: 35
- **Duración estimada**: 25 min
- **Prerequisito**: `U3-L03`

**Objetivo pedagógico**:
Distinguir longitud en bytes (`len(s)`) frente a cantidad de caracteres Unicode (`utf8.RuneCountInString`), indexar/recorrer runas con seguridad mediante `[]rune(s)` y concatenar cadenas eficientemente con `strings.Builder`.

**Contexto práctico**:
El texto del mundo real incluye tildes, eñes y símbolos que ocupan 2, 3 o 4 bytes en UTF-8. Al mismo tiempo, construir respuestas largas concatenando `s += ...` dentro de un bucle genera múltiples copias en memoria `O(n²)`; `strings.Builder` reduce eso a `O(n)`.

**Teoría detallada**:
En Go, un `string` es internamente un *slice* de bytes de solo lectura (`[]byte`) codificado en UTF-8. Por eso:
- `len(s)` devuelve el número de **bytes** (por ejemplo `"Año"` mide `4` bytes porque `'ñ'` usa `2` bytes).
- `s[i]` accede al **byte** en la posición `i`, lo que puede partir un carácter multibyte.
- `utf8.RuneCountInString(s)` (del paquete `"unicode/utf8"`) cuenta las **runas** Unicode reales (`3` en `"Año"`), y `[]rune(s)` convierte el texto en un slice indexable por carácter lógico.

Como cada concatenación `texto = texto + trozo` reserva un nuevo búfer en memoria y copia toda la cadena acumulada, dentro de bucles debes usar **`strings.Builder`**: creas `var sb strings.Builder`, escribes fragmentos con `sb.WriteString(...)` o `sb.WriteRune(...)` (o `sb.Grow(n)` para preasignar bytes) y obtienes el resultado final una sola vez llamando `sb.String()`.

**Comparación / Errores comunes**:
- **`len(s)` vs `utf8.RuneCountInString(s)`**: idénticos solo en ASCII puro; distintos en cuanto aparecen tildes (`á`, `ñ`) o emojis.
- **`+=` en bucle vs `strings.Builder`**: `+=` crea copias cuadráticas en memoria; `strings.Builder` usa un búfer interno creciente amortizado `O(1)`.
- **Error común**: usar `s[:3]` esperando cortar 3 letras visibles cuando el texto tiene tildes y terminar cortando la mitad de un carácter UTF-8.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Bytes UTF-8**: `"Café"` se almacena como `[67, 97, 102, 195, 169]` (`len == 5` bytes).
2. **Paso 2 — Decodificación de runas**: `[]rune("Café")` agrupa `[195, 169]` en una sola runa `'é'` (`4` runas).
3. **Paso 3 — Búfer interno de `Builder`**: `sb.WriteString("go")` agrega bytes al slice interno sin reasignar toda la cadena cada vez.
4. **Paso 4 — Materialización única**: `sb.String()` entrega el `string` inmutable final al terminar el bucle.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Comparación entre bytes (`len`), runas (`utf8.RuneCountInString`) y `[]rune`*
```go
package main

import (
	"fmt"
	"unicode/utf8"
)

func main() {
	palabra := "Diseño"
	runas := []rune(palabra)
	fmt.Printf("Bytes=%d | Runas=%d | Ultima=%c\n", len(palabra), utf8.RuneCountInString(palabra), runas[len(runas)-1])
}
```
- `expectedOutput`:
```text
Bytes=7 | Runas=6 | Ultima=o
```

2. *Construcción eficiente de CSV en memoria con `strings.Builder`*
```go
package main

import (
	"fmt"
	"strings"
)

func main() {
	etiquetas := []string{"go", "utf8", "builder"}
	var sb strings.Builder
	for i, tag := range etiquetas {
		if i > 0 {
			sb.WriteByte(',')
		}
		sb.WriteString(tag)
	}
	fmt.Println("CSV:", sb.String())
}
```
- `expectedOutput`:
```text
CSV: go,utf8,builder
```

**Ejercicios prácticos**:

1. **`go-u3-l4-ex1` — Medir bytes frente a runas UTF-8** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `len` y `utf8.RuneCountInString`.
   - **Enunciado**: Dada `ciudad := "Málaga"`, imprime sus bytes y su conteo real de runas en formato `Málaga -> bytes=7 runas=6`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"unicode/utf8"
)

func main() {
	ciudad := "Málaga"
	// Imprime bytes y runas usando len y utf8.RuneCountInString
}
```
   - **expectedOutput**: `Málaga -> bytes=7 runas=6`
   - **Validación**: `mustContain: ["len(ciudad)", "utf8.RuneCountInString(ciudad)"]`.
   - **hint**: `fmt.Printf("%s -> bytes=%d runas=%d\n", ciudad, len(ciudad), utf8.RuneCountInString(ciudad))`.

2. **`go-u3-l4-ex2` — Unir elementos con `strings.Builder`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `strings.Builder`, `WriteString` y `String()`.
   - **Enunciado**: Dado `pasos := []string{"compilar", "probar", "desplegar"}`, constrúyelos separados por `" -> "` usando `strings.Builder` e imprime `Flujo: compilar -> probar -> desplegar`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"strings"
)

func main() {
	pasos := []string{"compilar", "probar", "desplegar"}
	var sb strings.Builder
	// Construye el flujo en sb
	fmt.Println("Flujo:", sb.String())
}
```
   - **expectedOutput**: `Flujo: compilar -> probar -> desplegar`
   - **Validación**: `mustContain: ["strings.Builder", "sb.WriteString(", "sb.String()"]`.
   - **hint**: En el bucle `for i, p := range pasos`, si `i > 0` escribe `sb.WriteString(" -> ")`, y luego `sb.WriteString(p)`.

3. **`go-u3-l4-ex3` — Reparar recorte corrupto de UTF-8** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Reemplazar el rebanado por bytes `s[:n]` por rebanado seguro sobre `[]rune(s)`.
   - **Enunciado**: El siguiente código corta `"Niño"` usando bytes (`[:3]`), rompiendo la `'ñ'` en UTF-8. Corrígelo convirtiendo a `[]rune` antes de recortar las primeras 3 runas para imprimir `Recorte: Niñ`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	texto := "Niño"
	recorte := texto[:3]
	fmt.Printf("Recorte: %s\n", recorte)
}
```
   - **expectedOutput**: `Recorte: Niñ`
   - **Validación**: `mustContain: ["[]rune(texto)", "string("]`.
   - **hint**: Haz `runas := []rune(texto)` y `recorte := string(runas[:3])`.

4. **`go-u3-l4-ex4` — Inversor Unicode seguro con `[]rune` y `strings.Builder`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar conversión a `[]rune`, recorrido inverso y `sb.WriteRune` en `strings.Builder`.
   - **Enunciado**: Implementa `invertirUTF8(s string) string` convirtiendo `s` a `[]rune`, recorriéndolo desde el último índice hasta `0` y escribiendo cada runa con `sb.WriteRune`. Prueba con `"Café"` e imprime `Invertido: éfaC`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"strings"
)

// Implementa invertirUTF8(s string) string

func main() {
	fmt.Printf("Invertido: %s\n", invertirUTF8("Café"))
}
```
   - **expectedOutput**: `Invertido: éfaC`
   - **Validación**: `mustContain: ["[]rune(s)", "strings.Builder", "sb.WriteRune("]`.
   - **hint**: `runas := []rune(s)`, `for i := len(runas) - 1; i >= 0; i-- { sb.WriteRune(runas[i]) }` y `return sb.String()`.

---

#### Examen de la Unidad 3: Colecciones y manejo eficiente de datos

- **ID del examen**: `go-u3-exam`
- **Título**: Examen de la Unidad 3: Colecciones y manejo eficiente de datos (`colecciones-en-go`)
- **passingScore**: 70
- **xpReward**: 60
- **Prerequisito**: `U3-L04`

##### Parte 1 — Teoría

1. **`go-u3-q1`** *(Tema: Arreglos y *slices*)*
   - **Enunciado**: ¿Qué ocurre si ejecutas `sub := base[0:2]; sub = append(sub, 99)` cuando `base` es `[]int{1, 2, 3, 4}`?
   - **Opciones**:
     - `A`: Go siempre reserva un arreglo nuevo y `base` permanece `[1 2 3 4]`.
     - `B`: Como `cap(sub)` es `4`, `append` escribe `99` en el arreglo compartido y `base` pasa a ser `[1 2 99 4]`.
     - `C`: El compilador rechaza el `append` sobre un sub-slice.
     - `D`: `sub` lanza un *panic* por superar su longitud inicial.
   - **Respuesta correcta**: `B`
   - **Explicación**: Un sub-slice `base[0:2]` hereda la capacidad restante hasta el final de `base` (`4`), por lo que `append` reutiliza la siguiente ranura compartida salvo que se acote con `base[0:2:2]`.

2. **`go-u3-q2`** *(Tema: Uso de `copy`)*
   - **Enunciado**: ¿Por qué `dst := make([]int, 0, 3); n := copy(dst, []int{10, 20, 30})` deja `n == 0`?
   - **Opciones**:
     - `A`: Porque `copy` solo funciona con slices de cadenas.
     - `B`: Porque `copy` copia como máximo `min(len(dst), len(src))` elementos, y `len(dst)` es `0`.
     - `C`: Porque `make` con tres argumentos crea un slice de solo lectura.
     - `D`: Porque el segundo slice no estaba ordenado previamente.
   - **Respuesta correcta**: `B`
   - **Explicación**: `copy` respeta la longitud (`len`), no la capacidad (`cap`). Para copiar los 3 elementos debes crear `dst` con `make([]int, 3)` o usar `slices.Clone`.

3. **`go-u3-q3`** *(Tema: Mapas `nil`)*
   - **Enunciado**: Si declaras `var m map[string]int` sin `make` ni literal, ¿qué pasa al ejecutar `m["a"] = 1`?
   - **Opciones**:
     - `A`: Go asigna el mapa automáticamente al primer `=`.
     - `B`: El programa entra en *panic* en tiempo de ejecución por escribir en un mapa `nil`.
     - `C`: La línea no compila porque `var` prohíbe mapas.
     - `D`: La escritura se ignora silenciosamente y `len(m)` sigue siendo `0`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Leer de un mapa `nil` devuelve el valor cero, pero escribir en un mapa `nil` provoca siempre `panic: assignment to entry in nil map`.

4. **`go-u3-q4`** *(Tema: Idioma *comma ok*)*
   - **Enunciado**: ¿Para qué sirve la segunda variable en `val, ok := precios["agua"]`?
   - **Opciones**:
     - `A`: Indica si el mapa está ordenado alfabéticamente.
     - `B`: Devuelve el índice numérico de la clave en memoria.
     - `C`: Indica mediante `bool` si la clave existe realmente en el mapa o si `val` es solo el valor cero por ausencia.
     - `D`: Bloquea la clave para que no pueda borrarse con `delete`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Sin `ok`, no podrías saber si `"agua"` vale `0` porque su precio es cero o porque no existe en el mapa.

5. **`go-u3-q5`** *(Tema: Iteración determinista de mapas)*
   - **Enunciado**: ¿Cuál es la forma idiomática en Go 1.23+ de imprimir las claves y valores de `m := map[string]int{...}` en orden alfabético reproducible?
   - **Opciones**:
     - `A`: Iterar directamente `for k, v := range m`, porque Go ordena las claves automáticamente.
     - `B`: Extraer las claves a un `[]string`, llamar `slices.Sort(claves)` e iterar sobre `claves`.
     - `C`: Usar `sort` como tercer argumento de `range`.
     - `D`: Convertir el mapa a un arreglo fijo `[N]string`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Go aleatoriza el orden de iteración de los mapas; ordenar previamente el slice de claves con `slices.Sort` garantiza salidas idénticas en cada corrida.

6. **`go-u3-q6`** *(Tema: UTF-8 y `strings.Builder`)*
   - **Enunciado**: ¿Qué diferencia hay entre `len("Año")` y `utf8.RuneCountInString("Año")`?
   - **Opciones**:
     - `A`: Ambos devuelven `3`.
     - `B`: `len` devuelve `3` y `RuneCountInString` devuelve `4`.
     - `C`: `len` devuelve `6` y `RuneCountInString` devuelve `3`.
     - `D`: `len` devuelve `4` (bytes UTF-8) y `RuneCountInString` devuelve `3` (caracteres Unicode).
   - **Respuesta correcta**: `D`
   - **Explicación**: `'A'` y `'o'` ocupan `1` byte cada una, mientras `'ñ'` ocupa `2` bytes en UTF-8 (`4` bytes totales y `3` runas).

##### Parte 2 — Práctica

1. **`go-u3-p1` — Limpieza y ordenamiento seguro de puntajes**
   - **Habilidad evaluada**: Combinar `slices.Clone`, `slices.Sort`, `slices.Contains` y `slices.Delete` sin mutar el slice original.
   - **Enunciado**: Dado `crudos := []int{30, -1, 10, 20}`, clónalo en `limpios`, busca `-1` con `slices.Index` y elimínalo con `slices.Delete`. Luego ordena `limpios` con `slices.Sort` y comprueba `tiene20 := slices.Contains(limpios, 20)`. Imprime `Crudos=[30 -1 10 20] | Limpios=[10 20 30] | Tiene20=true`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
)

func main() {
	crudos := []int{30, -1, 10, 20}
	// Clona, elimina -1, ordena y verifica 20
}
```
   - **expectedOutput**: `Crudos=[30 -1 10 20] | Limpios=[10 20 30] | Tiene20=true`
   - **Validación**: `mustContain: ["slices.Clone", "slices.Index", "slices.Delete", "slices.Sort", "slices.Contains"]`.
   - **hint**: `limpios := slices.Clone(crudos)`, luego `if i := slices.Index(limpios, -1); i >= 0 { limpios = slices.Delete(limpios, i, i+1) }`, después `slices.Sort(limpios)`.

2. **`go-u3-p2` — Reporte tabular determinista con mapa y `strings.Builder`**
   - **Habilidad evaluada**: Integrar `map[string]int`, `slices.Sort`, `strings.Builder` y `utf8.RuneCountInString`.
   - **Enunciado**: Dado `votos := map[string]int{"rust": 2, "go": 5, "c": 1}`, extrae las claves, ordénalas con `slices.Sort` y construye con `strings.Builder` una cadena con formato `c=1;go=5;rust=2`. Además cuenta las runas de `"Éxito"` con `utf8.RuneCountInString`. Imprime `Resumen: c=1;go=5;rust=2 | Runas=5`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
	"strings"
	"unicode/utf8"
)

func main() {
	votos := map[string]int{"rust": 2, "go": 5, "c": 1}
	// Ordena claves, construye cadena en strings.Builder y cuenta runas de "Éxito"
}
```
   - **expectedOutput**: `Resumen: c=1;go=5;rust=2 | Runas=5`
   - **Validación**: `mustContain: ["slices.Sort(", "strings.Builder", "utf8.RuneCountInString"]`.
   - **hint**: Usa `fmt.Sprintf("%s=%d", k, votos[k])` dentro de `sb.WriteString`, separando por `";"` cuando `i > 0`.

---

### Unidad 4: Structs, punteros y métodos (`structs-punteros-y-metodos`)

#### Lección U4-L01: `struct`, inicialización con campos nombrados y composición mediante *struct embedding*

- **Código**: `U4-L01`
- **Título**: `struct`, inicialización con campos nombrados y composición mediante *struct embedding*
- **xpReward**: 30
- **Duración estimada**: 25 min
- **Prerequisito**: Examen de la Unidad 3

**Objetivo pedagógico**:
Modelar entidades de dominio con `type Nombre struct`, inicializar instancias usando literales con campos nombrados y reutilizar atributos mediante composición (*struct embedding*).

**Contexto práctico**:
Go no tiene clases ni herencia; en su lugar agrupa datos en `struct` y favorece la composición sobre la herencia. Por ejemplo, una estructura `Auditor` o `Usuario` puede incrustar `Metadata` para heredar acceso directo a campos comunes como `CreadoPor` sin crear jerarquías rígidas.

**Teoría detallada**:
Un `struct` define una colección tipada de campos:
```go
type Servidor struct {
	Nombre string
	Puerto int
	Activo bool
}
```
La forma más segura y mantenible de crear instancias es mediante **campos nombrados**: `s := Servidor{Nombre: "api", Puerto: 8080}`. Los campos omitidos (`Activo`) toman automáticamente su valor cero (`false`), y el orden no rompe el código si en el futuro agregas nuevos campos al `struct`.

Para reutilizar estructura sin herencia clásica, Go ofrece **struct embedding** (campos anónimos): si dentro de `Empleado` escribes simplemente `Persona` (sin darle un nombre de campo), todos los campos de `Persona` quedan **promovidos** a `Empleado`, de modo que puedes leer `e.Nombre` directamente o acceder de forma explícita con `e.Persona.Nombre`.

**Comparación / Errores comunes**:
- **Inicialización posicional vs campos nombrados**: `Servidor{"api", 8080, true}` falla al compilar si agregas otro campo a `Servidor`; `Servidor{Nombre: "api", Puerto: 8080}` sigue funcionando intacto.
- **Error común**: olvidar la coma final en literales multilínea de `struct` (Go exige coma en la última línea antes de `}`).
- **Error común**: creer que el *embedding* es herencia de tipos (un `Empleado` no es un `Persona` asignable a una variable de tipo `Persona`).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Plantilla `struct`**: `type Producto struct { SKU string; Precio float64 }` define el plano en memoria.
2. **Paso 2 — Valor cero parcial**: `Producto{SKU: "A1"}` deja `Precio` inicializado en `0.0` sin basura.
3. **Paso 3 — *Embedding* interno**: `type Pedido struct { Producto; Cantidad int }` incluye un campo implícito `Producto`.
4. **Paso 4 — Promoción de campos**: `p.SKU` busca primero en `Pedido` y, al no estar en la raíz, resuelve automáticamente `p.Producto.SKU`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Inicialización con campos nombrados y valores cero*
```go
package main

import "fmt"

type Config struct {
	Entorno string
	Puerto  int
	Debug   bool
}

func main() {
	cfg := Config{
		Entorno: "produccion",
		Puerto:  8443,
	}
	fmt.Printf("%s:%d debug=%t\n", cfg.Entorno, cfg.Puerto, cfg.Debug)
}
```
- `expectedOutput`:
```text
produccion:8443 debug=false
```

2. *Composición con *struct embedding* y promoción de campos*
```go
package main

import "fmt"

type Direccion struct {
	Ciudad string
	Pais   string
}

type Cliente struct {
	Nombre string
	Direccion
}

func main() {
	c := Cliente{
		Nombre:    "Lucia",
		Direccion: Direccion{Ciudad: "Bilbao", Pais: "ES"},
	}
	fmt.Printf("%s vive en %s (%s)\n", c.Nombre, c.Ciudad, c.Direccion.Pais)
}
```
- `expectedOutput`:
```text
Lucia vive en Bilbao (ES)
```

**Ejercicios prácticos**:

1. **`go-u4-l1-ex1` — Definir e instanciar un `struct` con campos nombrados** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar un `struct` e inicializarlo omitiendo un campo opcional.
   - **Enunciado**: Crea `type Libro struct { Titulo string; Paginas int; Leido bool }`. Instancia `l` con `Titulo: "El lenguaje Go"` y `Paginas: 380` (dejando `Leido` en su valor cero). Imprime `Libro: El lenguaje Go (380p, leido=false)`.
   - **initialCode**:
```go
package main

import "fmt"

// Define type Libro struct

func main() {
	// Instancia con campos nombrados e imprime
}
```
   - **expectedOutput**: `Libro: El lenguaje Go (380p, leido=false)`
   - **Validación**: `mustContain: ["type Libro struct", "Titulo:", "Paginas:"]`.
   - **hint**: `l := Libro{Titulo: "El lenguaje Go", Paginas: 380}` y `fmt.Printf("Libro: %s (%dp, leido=%t)\n", l.Titulo, l.Paginas, l.Leido)`.

2. **`go-u4-l1-ex2` — Reutilización con *struct embedding*** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Incrustar un `struct` dentro de otro y leer campos promovidos.
   - **Enunciado**: Define `type Auditoria struct { Autor string; Version int }` y `type Documento struct { Auditoria; Titulo string }`. Crea un `Documento` con `Autor: "Marcos"`, `Version: 2` y `Titulo: "Manual"`, e imprime `Manual v2 por Marcos` accediendo a `d.Version` y `d.Autor` directamente.
   - **initialCode**:
```go
package main

import "fmt"

type Auditoria struct {
	Autor   string
	Version int
}

// Define Documento incrustando Auditoria

func main() {
	// Instancia Documento e imprime usando campos promovidos
}
```
   - **expectedOutput**: `Manual v2 por Marcos`
   - **Validación**: `mustContain: ["type Documento struct", "Auditoria", "d.Version", "d.Autor"]`.
   - **hint**: `d := Documento{Auditoria: Auditoria{Autor: "Marcos", Version: 2}, Titulo: "Manual"}`.

3. **`go-u4-l1-ex3` — Reparar coma faltante y colisión de campos** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir sintaxis de literal multilínea y desambiguar campos repetidos entre el struct exterior y el incrustado.
   - **Enunciado**: El código siguiente tiene un error de coma final en el literal y además imprime el `ID` del struct exterior (`10`) en lugar del `ID` de `Cuenta` (`900`). Corrígelo para imprimir `Usuario=10 | Cuenta=900`.
   - **initialCode**:
```go
package main

import "fmt"

type Cuenta struct {
	ID int
}

type Usuario struct {
	ID int
	Cuenta
}

func main() {
	u := Usuario{
		ID: 10,
		Cuenta: Cuenta{
			ID: 900
		}
	}
	fmt.Printf("Usuario=%d | Cuenta=%d\n", u.ID, u.ID)
}
```
   - **expectedOutput**: `Usuario=10 | Cuenta=900`
   - **Validación**: `mustContain: ["ID: 900,", "u.Cuenta.ID"]`.
   - **hint**: Agrega comas después de `ID: 900` y `Cuenta{...}`, y cambia el segundo `u.ID` por `u.Cuenta.ID`.

4. **`go-u4-l1-ex4` — Comparación de structs y cálculo de pedido** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar *struct embedding*, comparabilidad con `==` en structs de campos comparables y función auxiliar.
   - **Enunciado**: Define `Item struct { Nombre string; Precio float64 }` y `Linea struct { Item; Unidades int }`. Crea dos líneas idénticas (`Nombre: "Teclado"`, `Precio: 45.5`, `Unidades: 2`) y una función `subtotal(l Linea) float64`. Imprime `Subtotal=91.00 | Iguales=true`.
   - **initialCode**:
```go
package main

import "fmt"

type Item struct {
	Nombre string
	Precio float64
}

// Define Linea incrustando Item y la función subtotal

func main() {
	a := Linea{Item: Item{Nombre: "Teclado", Precio: 45.5}, Unidades: 2}
	b := Linea{Item: Item{Nombre: "Teclado", Precio: 45.5}, Unidades: 2}
	fmt.Printf("Subtotal=%.2f | Iguales=%t\n", subtotal(a), a == b)
}
```
   - **expectedOutput**: `Subtotal=91.00 | Iguales=true`
   - **Validación**: `mustContain: ["type Linea struct", "func subtotal(l Linea) float64", "a == b"]`.
   - **hint**: `subtotal` devuelve `l.Precio * float64(l.Unidades)`.

---

#### Lección U4-L02: Punteros seguros en Go (`&`, `*`, `nil` y paso por puntero)

- **Código**: `U4-L02`
- **Título**: Punteros seguros en Go (`&`, `*`, `nil` y paso por puntero)
- **xpReward**: 35
- **Duración estimada**: 25 min
- **Prerequisito**: `U4-L01`

**Objetivo pedagógico**:
Obtener direcciones de memoria con `&`, desreferenciar con `*`, comprobar punteros `nil` antes de leer o escribir y modificar variables o `struct` desde funciones mediante paso por puntero (sin aritmética de punteros).

**Contexto práctico**:
En Go todos los argumentos se pasan **por valor** (copia). Si deseas que una función modifique un `struct` existente (como incrementar un contador o actualizar un saldo) o evitar copiar estructuras grandes, pasas su puntero `*T`. A diferencia de C, Go prohíbe la aritmética de punteros y gestiona la memoria automáticamente con su recolector de basura.

**Teoría detallada**:
Un puntero de tipo `*T` almacena la dirección de memoria de un valor de tipo `T`. Dos operadores bastan para trabajar con ellos:
- `&x` (**dirección de**): obtiene un puntero `*T` hacia la variable `x`.
- `*p` (**desreferencia**): accede al valor ubicado en la dirección a la que apunta `p`. Puedes tanto leer `*p` como escribir `*p = nuevoValor`.

El valor cero de cualquier puntero es `nil`. Desreferenciar un puntero `nil` (`*p` cuando `p == nil`) produce un **panic** (*nil pointer dereference*), por lo que siempre debes validar `if p != nil` cuando un puntero pueda venir nulo. Para reservar memoria inicializada en cero y obtener su puntero también existe `new(T)` o directamente `&MiStruct{...}`.

Al trabajar con punteros a `struct` (`p := &Cuenta{Saldo: 100}`), Go permite escribir directamente `p.Saldo += 50` como abreviatura automática de `(*p).Saldo += 50`. Y gracias al análisis de escape del compilador, es 100 % seguro devolver `&MiStruct{...}` desde una función: Go lo ubica automáticamente en el *heap* si sobrevive fuera de la función.

**Comparación / Errores comunes**:
- **Paso por valor `func f(c Cuenta)` vs por puntero `func f(c *Cuenta)`**: por valor modifica solo una copia local; por puntero modifica la instancia original del llamador.
- **Error común**: olvidar verificar `if p != nil` en funciones que aceptan punteros opcionales.
- **Error común**: intentar sumar o restar direcciones (`p++` o `p + 1`); Go prohíbe la aritmética de punteros para garantizar seguridad de memoria.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Dirección con `&`**: `p := &x` guarda la dirección de `x` dentro de `p` (tipo `*int`).
2. **Paso 2 — Mutación con `*`**: `*p = 25` viaja a la dirección guardada y cambia `x` directamente a `25`.
3. **Paso 3 — Guardia `nil`**: Si `var q *int` vale `nil`, comprobar `if q != nil` evita el *panic* al desreferenciar.
4. **Paso 4 — Acceso en struct**: Con `u := &Usuario{Edad: 20}`, Go traduce `u.Edad++` en `(*u).Edad++` automáticamente.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Operadores `&`, `*` y protección frente a `nil`*
```go
package main

import "fmt"

func incrementarSiPresente(p *int, delta int) {
	if p == nil {
		return
	}
	*p += delta
}

func main() {
	var vacio *int
	incrementarSiPresente(vacio, 10)

	puntos := 30
	incrementarSiPresente(&puntos, 15)
	fmt.Printf("Vacio=%v | Puntos=%d\n", vacio, puntos)
}
```
- `expectedOutput`:
```text
Vacio=<nil> | Puntos=45
```

2. *Paso por valor vs paso por puntero en `struct`*
```go
package main

import "fmt"

type Perfil struct {
	Nombre string
	Nivel  int
}

func subirPorCopia(p Perfil) {
	p.Nivel++
}

func subirPorPuntero(p *Perfil) {
	if p != nil {
		p.Nivel++
	}
}

func main() {
	usuario := Perfil{Nombre: "Elena", Nivel: 1}
	subirPorCopia(usuario)
	fmt.Println("Tras copia:", usuario.Nivel)

	subirPorPuntero(&usuario)
	fmt.Println("Tras puntero:", usuario.Nivel)
}
```
- `expectedOutput`:
```text
Tras copia: 1
Tras puntero: 2
```

**Ejercicios prácticos**:

1. **`go-u4-l2-ex1` — Modificar un entero mediante `*int`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Obtener una dirección con `&` y escribir a través de `*`.
   - **Enunciado**: Implementa `duplicar(n *int)` para que multiplique `*n` por `2`. Desde `main`, pasa `&valor` con `valor := 12` e imprime `Valor: 24`.
   - **initialCode**:
```go
package main

import "fmt"

func duplicar(n *int) {
	// Duplica el valor apuntado si n != nil
}

func main() {
	valor := 12
	// Llama a duplicar(&valor) e imprime
}
```
   - **expectedOutput**: `Valor: 24`
   - **Validación**: `mustContain: ["*n *= 2", "duplicar(&valor)"]`.
   - **hint**: Dentro de `duplicar` comprueba `if n != nil { *n *= 2 }`.

2. **`go-u4-l2-ex2` — Intercambio seguro (`swap`) con punteros** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Intercambiar dos variables en sitio usando parámetros `*int`.
   - **Enunciado**: Implementa `intercambiar(a, b *int)` e invócala sobre `x := 10` e `y := 25` para imprimir `x=25 y=10`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa intercambiar(a, b *int)

func main() {
	x := 10
	y := 25
	intercambiar(&x, &y)
	fmt.Printf("x=%d y=%d\n", x, y)
}
```
   - **expectedOutput**: `x=25 y=10`
   - **Validación**: `mustContain: ["func intercambiar(a, b *int)", "*a, *b = *b, *a"]`.
   - **hint**: Si `a != nil && b != nil`, haz `*a, *b = *b, *a`.

3. **`go-u4-l2-ex3` — Reparar copia perdida y puntero `nil`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Convertir un receptor por valor a `*struct` y agregar verificación `nil`.
   - **Enunciado**: El siguiente programa no activa la licencia porque recibe `Licencia` por valor y entraría en *panic* al recibir `nil`. Corrígelo cambiando `activar` a `*Licencia` con guardia `nil` para imprimir `Activa: true`.
   - **initialCode**:
```go
package main

import "fmt"

type Licencia struct {
	Activa bool
}

func activar(l Licencia) {
	l.Activa = true
}

func main() {
	var nula *Licencia
	_ = nula
	lic := Licencia{Activa: false}
	activar(lic)
	fmt.Printf("Activa: %t\n", lic.Activa)
}
```
   - **expectedOutput**: `Activa: true`
   - **Validación**: `mustContain: ["func activar(l *Licencia)", "if l == nil", "activar(&lic)", "activar(nula)"]`.
   - **hint**: Cambia a `func activar(l *Licencia) { if l == nil { return }; l.Activa = true }` y llama tanto `activar(nula)` como `activar(&lic)`.

4. **`go-u4-l2-ex4` — Fábrica con escape seguro `&Struct{}` y actualización opcional** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Retornar un puntero `*Producto` desde una función y modificarlo con otro puntero opcional.
   - **Enunciado**: Implementa `crearProducto(nombre string, stock int) *Producto` que devuelva `&Producto{Nombre: nombre, Stock: stock}` y `descontar(p *Producto, uds int) bool` que devuelva `false` si `p == nil` o `p.Stock < uds`, y si hay stock suficiente reste `uds` y devuelva `true`. En `main`, crea `"Mouse"` con `5`, descuenta `2` e imprime `Stock=3 | Exito=true`.
   - **initialCode**:
```go
package main

import "fmt"

type Producto struct {
	Nombre string
	Stock  int
}

// Implementa crearProducto y descontar

func main() {
	prod := crearProducto("Mouse", 5)
	ok := descontar(prod, 2)
	fmt.Printf("Stock=%d | Exito=%t\n", prod.Stock, ok)
}
```
   - **expectedOutput**: `Stock=3 | Exito=true`
   - **Validación**: `mustContain: ["&Producto{", "if p == nil || p.Stock < uds"]`.
   - **hint**: `crearProducto` retorna `&Producto{Nombre: nombre, Stock: stock}`; en `descontar` si `p == nil || p.Stock < uds` retorna `false`, si no `p.Stock -= uds` y `return true`.

---

#### Lección U4-L03: Métodos con receptores por valor vs por puntero y funciones constructoras (`New...`)

- **Código**: `U4-L03`
- **Título**: Métodos con receptores por valor vs por puntero y funciones constructoras (`New...`)
- **xpReward**: 35
- **Duración estimada**: 25 min
- **Prerequisito**: `U4-L02`

**Objetivo pedagógico**:
Asociar comportamiento a tipos propios mediante métodos con receptores por valor `(t Tipo)` y receptores por puntero `(t *Tipo)`, y construir instancias válidas con funciones constructoras idiomáticas `NewTipo(...)`.

**Contexto práctico**:
En Go un método es simplemente una función con un parámetro receptor especial. Elegir correctamente entre receptor por valor (solo lectura o tipos pequeños inmutables) y por puntero (mutación de estado o structs grandes) define APIs limpias junto a constructores `New...` que garantizan valores iniciales válidos.

**Teoría detallada**:
Un método se declara colocando el **receptor** entre `func` y el nombre del método:
- **Receptor por valor** `func (r Rectangulo) Area() int`: recibe una copia de `r`. Úsalo cuando el método solo lee datos y nunca necesita mutar al receptor.
- **Receptor por puntero** `func (c *Cuenta) Depositar(monto int)`: recibe la dirección de `c`, permitiendo modificar sus campos directamente. Aunque tengas una variable de valor `cta := Cuenta{}`, al llamar `cta.Depositar(50)` Go toma automáticamente `(&cta).Depositar(50)`.

Como regla de consistencia en Go: si **cualquier** método de un tipo necesita receptor por puntero para mutar estado, todos los métodos de ese tipo suelen usar receptor por puntero.

Por último, como Go no tiene constructores especiales de clase, la convención universal es escribir una función normal llamada `NewNombre(...) *Nombre` (por ejemplo `NewCuenta(titular string, inicial int) *Cuenta`) que inicialice mapas internos, valide parámetros y devuelva la instancia lista para usar.

**Comparación / Errores comunes**:
- **Receptor `(t T)` vs `(t *T)`**: un método con receptor `(t T)` nunca modifica el struct original del llamador; un método `(t *T)` sí lo muta.
- **Error común**: escribir un método modificador con receptor por valor `func (c Contador) Inc() { c.n++ }`, donde `c.n` solo cambia en la copia temporal.
- **Error común**: crear un `struct` que contiene un `map` sin constructor `New...`, exponiendo al usuario a un `panic` por mapa `nil`.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Fábrica `New...`**: `c := NewCuenta("Ana", 100)` inicializa campos y devuelve `*Cuenta`.
2. **Paso 2 — Llamada mutadora**: `c.Depositar(50)` pasa el puntero `*Cuenta` al método y suma `50` al saldo real.
3. **Paso 3 — Conversión automática**: Incluso sobre un valor `v := Contador{}`, `v.Incrementar()` toma `(&v)` implícitamente si el método espera `*Contador`.
4. **Paso 4 — Receptor de lectura**: `r.Area()` con `(r Rect)` opera sobre una copia segura sin riesgo de alterar `r`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Receptor por valor vs receptor por puntero*
```go
package main

import "fmt"

type Billetera struct {
	Saldo int
}

func (b Billetera) Consultar() int {
	return b.Saldo
}

func (b *Billetera) Agregar(monto int) {
	b.Saldo += monto
}

func main() {
	b := Billetera{Saldo: 100}
	b.Agregar(40)
	fmt.Println("Saldo actual:", b.Consultar())
}
```
- `expectedOutput`:
```text
Saldo actual: 140
```

2. *Constructor `NewRegistro` que inicializa un mapa interno*
```go
package main

import "fmt"

type Registro struct {
	Nombre string
	Notas  map[string]int
}

func NewRegistro(nombre string) *Registro {
	return &Registro{
		Nombre: nombre,
		Notas:  make(map[string]int),
	}
}

func (r *Registro) Asignar(materia string, nota int) {
	r.Notas[materia] = nota
}

func main() {
	reg := NewRegistro("Curso Go")
	reg.Asignar("U4", 95)
	fmt.Printf("%s -> U4=%d\n", reg.Nombre, reg.Notas["U4"])
}
```
- `expectedOutput`:
```text
Curso Go -> U4=95
```

**Ejercicios prácticos**:

1. **`go-u4-l3-ex1` — Método de solo lectura con receptor por valor** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar un método `(c Circulo)` que calcule un resultado sin mutar al receptor.
   - **Enunciado**: Dado `type Caja struct { Ancho, Alto int }`, añade el método `(c Caja) Perimetro() int` que devuelva `2 * (c.Ancho + c.Alto)`. Con `Caja{Ancho: 5, Alto: 3}`, imprime `Perimetro: 16`.
   - **initialCode**:
```go
package main

import "fmt"

type Caja struct {
	Ancho, Alto int
}

// Implementa el método (c Caja) Perimetro() int

func main() {
	c := Caja{Ancho: 5, Alto: 3}
	fmt.Printf("Perimetro: %d\n", c.Perimetro())
}
```
   - **expectedOutput**: `Perimetro: 16`
   - **Validación**: `mustContain: ["func (c Caja) Perimetro() int"]`.
   - **hint**: Retorna `2 * (c.Ancho + c.Alto)`.

2. **`go-u4-l3-ex2` — Constructor `NewTemporizador` y método mutador** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar función constructora `New...` y método con receptor por puntero.
   - **Enunciado**: Crea `type Temporizador struct { Segundos int }`, su constructor `NewTemporizador(inicial int) *Temporizador` (si `inicial < 0`, fíjalo en `0`) y el método `(t *Temporizador) Avanzar(s int)` que sume `s`. En `main`, crea con `10`, avanza `5` e imprime `Segundos: 15`.
   - **initialCode**:
```go
package main

import "fmt"

type Temporizador struct {
	Segundos int
}

// Implementa NewTemporizador y (t *Temporizador) Avanzar

func main() {
	t := NewTemporizador(10)
	t.Avanzar(5)
	fmt.Printf("Segundos: %d\n", t.Segundos)
}
```
   - **expectedOutput**: `Segundos: 15`
   - **Validación**: `mustContain: ["func NewTemporizador(", "func (t *Temporizador) Avanzar("]`.
   - **hint**: En `NewTemporizador`, si `inicial < 0` usa `inicial = 0` y devuelve `&Temporizador{Segundos: inicial}`.

3. **`go-u4-l3-ex3` — Reparar mutación perdida en receptor por valor** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar por qué un método con receptor por valor no persiste cambios y cambiarlo a receptor por puntero.
   - **Enunciado**: El método `Descontar` no modifica `p.Stock` porque usa receptor por valor `(p Almacen)`. Cámbialo a `(p *Almacen)` para que tras descontar `3` de `10` imprima `Stock restante: 7`.
   - **initialCode**:
```go
package main

import "fmt"

type Almacen struct {
	Stock int
}

func (a Almacen) Descontar(cant int) {
	if cant <= a.Stock {
		a.Stock -= cant
	}
}

func main() {
	a := Almacen{Stock: 10}
	a.Descontar(3)
	fmt.Printf("Stock restante: %d\n", a.Stock)
}
```
   - **expectedOutput**: `Stock restante: 7`
   - **Validación**: `mustContain: ["func (a *Almacen) Descontar("]`.
   - **hint**: Añade `*` en el receptor: `func (a *Almacen) Descontar(cant int)`.

4. **`go-u4-l3-ex4` — Carrito con constructor y resumen ordenado** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `NewCarrito`, mapa interno inicializado, método receptor por puntero y método de consulta.
   - **Enunciado**: Crea `Carrito` con campo `Items map[string]int`, constructor `NewCarrito() *Carrito`, método `(c *Carrito) Agregar(prod string, cant int)` y método `(c *Carrito) TotalUnidades() int`. Agrega `"libro"` (`2`) y `"lapiz"` (`3`) e imprime `Productos=2 | Unidades=5`.
   - **initialCode**:
```go
package main

import "fmt"

type Carrito struct {
	Items map[string]int
}

// Implementa NewCarrito, Agregar y TotalUnidades

func main() {
	c := NewCarrito()
	c.Agregar("libro", 2)
	c.Agregar("lapiz", 3)
	fmt.Printf("Productos=%d | Unidades=%d\n", len(c.Items), c.TotalUnidades())
}
```
   - **expectedOutput**: `Productos=2 | Unidades=5`
   - **Validación**: `mustContain: ["func NewCarrito() *Carrito", "make(map[string]int)", "func (c *Carrito) Agregar", "func (c *Carrito) TotalUnidades"]`.
   - **hint**: En `Agregar` haz `c.Items[prod] += cant`; en `TotalUnidades` suma todos los valores de `c.Items` con `for _, cant := range c.Items`.

---

#### Lección U4-L04: Organización modular en Go: paquetes, visibilidad por mayúscula inicial e invariantes encapsulados

- **Código**: `U4-L04`
- **Título**: Organización modular en Go: paquetes, visibilidad por mayúscula inicial e invariantes encapsulados
- **xpReward**: 35
- **Duración estimada**: 25 min
- **Prerequisito**: `U4-L03`

**Objetivo pedagógico**:
Comprender cómo Go gestiona la visibilidad mediante la letra inicial (mayúscula exportada vs minúscula privada al paquete), proteger invariantes encapsulando campos en minúscula y estructurar módulos/paquetes según la convención de `go.mod`.

**Contexto práctico**:
En Go no existen las palabras clave `public` ni `private`. Una sola regla gobierna todo: lo que empieza con mayúscula es público fuera del paquete; lo que empieza con minúscula es privado al paquete. Dominar esto evita estados corruptos en tus tipos al exponer solo constructores y métodos validados.

**Teoría detallada**:
En un proyecto Go con `go.mod` (por ejemplo `module ejemplo.com/app`), cada carpeta representa un **paquete** (`package inventario`, `package main`, etc.). Para importar un paquete interno escribirías `import "ejemplo.com/app/inventario"`. Aunque en el sandbox de archivo único todo vive dentro de `package main`, el diseño de tipos en Go sigue exactamente las mismas reglas de visibilidad:
- **Identificadores exportados (Mayúscula inicial)**: `Cuenta`, `NewCuenta`, `Saldo()`. Pueden usarse desde otros paquetes.
- **Identificadores no exportados (minúscula inicial)**: `saldo`, `validarMonto()`, `limiteDiario`. Solo son accesibles dentro del mismo paquete, protegiendo las reglas de negocio (**invariantes**).

Por ejemplo, si declaras `saldo int` en minúscula dentro de `type CuentaBancaria struct` y únicamente expones `NewCuentaBancaria`, `Depositar`, `Retirar` y `Saldo()`, ningún código externo podrá poner `cta.saldo = -500` saltándose tus validaciones.

**Comparación / Errores comunes**:
- **Campo `Saldo` público vs `saldo` privado + `Saldo() int`**: un campo público permite asignaciones directas sin validar; un campo en minúscula fuerza el paso por métodos que garantizan invariantes (`saldo >= 0`).
- **Error común**: llamar al getter igual que al campo privado y pretender acceder directo, o usar prefijo `GetSaldo()` estilo Java (en Go el getter idiomático es simplemente `Saldo()`, sin `Get`).
- **Error común**: poner nombres de carpeta o paquete en plural innecesariamente o con guiones medios (`mi-paquete` obliga a usar alias al importar).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Frontera de paquete**: Todo símbolo con inicial mayúscula cruza la frontera del paquete (`NewCaja`, `Saldo()`).
2. **Paso 2 — Blindaje con minúscula**: Los campos `saldo` y `bloqueada` quedan ocultos detrás de la frontera del paquete.
3. **Paso 3 — Validación en constructor**: `NewBoveda(100)` garantiza que la instancia nazca cumpliendo `saldo >= 0`.
4. **Paso 4 — Acceso controlado**: Solo métodos exportados (`Retirar`, `Saldo`) leen o modifican el estado respetando las reglas.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Encapsulamiento de invariantes con campos en minúscula y getter idiomático*
```go
package main

import "fmt"

type Termostato struct {
	temperatura int // no exportado: protegido de valores absurdos
	minimo      int
	maximo      int
}

func NewTermostato(inicial int) *Termostato {
	t := &Termostato{minimo: 10, maximo: 30, temperatura: inicial}
	t.Ajustar(inicial)
	return t
}

func (t *Termostato) Ajustar(nueva int) {
	if nueva < t.minimo {
		t.temperatura = t.minimo
		return
	}
	if nueva > t.maximo {
		t.temperatura = t.maximo
		return
	}
	t.temperatura = nueva
}

func (t *Termostato) Temperatura() int {
	return t.temperatura
}

func main() {
	term := NewTermostato(22)
	term.Ajustar(45)
	fmt.Println("Temperatura segura:", term.Temperatura())
}
```
- `expectedOutput`:
```text
Temperatura segura: 30
```

2. *Control de historial interno en `struct` encapsulado*
```go
package main

import "fmt"

type Sesion struct {
	usuario  string
	intentos int
	activa   bool
}

func NewSesion(usuario string) *Sesion {
	return &Sesion{usuario: usuario, activa: true}
}

func (s *Sesion) RegistrarFallo() {
	s.intentos++
	if s.intentos >= 3 {
		s.activa = false
	}
}

func (s *Sesion) Estado() string {
	return fmt.Sprintf("user=%s intentos=%d activa=%t", s.usuario, s.intentos, s.activa)
}

func main() {
	ses := NewSesion("carla")
	ses.RegistrarFallo()
	ses.RegistrarFallo()
	ses.RegistrarFallo()
	fmt.Println(ses.Estado())
}
```
- `expectedOutput`:
```text
user=carla intentos=3 activa=false
```

**Ejercicios prácticos**:

1. **`go-u4-l4-ex1` — Getter idiomático sin `Get` y campos privados** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Encapsular campos en minúscula y exponer constructor `New...` más método lector.
   - **Enunciado**: Define `type Sensor struct { id string; activo bool }`, `NewSensor(id string) *Sensor` (que inicie `activo` en `true`) y los métodos `ID() string` y `Activo() bool`. Imprime `ID=S-01 | Activo=true`.
   - **initialCode**:
```go
package main

import "fmt"

// Define Sensor con campos en minúscula, NewSensor, ID() y Activo()

func main() {
	s := NewSensor("S-01")
	fmt.Printf("ID=%s | Activo=%t\n", s.ID(), s.Activo())
}
```
   - **expectedOutput**: `ID=S-01 | Activo=true`
   - **Validación**: `mustContain: ["id     string", "func NewSensor(", "func (s *Sensor) ID()", "func (s *Sensor) Activo()"]`.
   - **hint**: Usa campos `id string` y `activo bool` en minúscula y métodos `ID()` y `Activo()` con inicial mayúscula.

2. **`go-u4-l4-ex2` — Protección de invariante en `CuentaPuntos`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Evitar saldos negativos encapsulando el campo `puntos` y validando en `Canjear`.
   - **Enunciado**: Define `CuentaPuntos` con campo privado `puntos int`, constructor `NewCuentaPuntos(inicial int) *CuentaPuntos`, método `(c *CuentaPuntos) Canjear(cant int) bool` (solo resta si `cant > 0 && cant <= c.puntos`) y `(c *CuentaPuntos) Puntos() int`. Crea con `100`, intenta canjear `120` (falla) y luego `40` (éxito). Imprime `Intento1=false | Intento2=true | Puntos=60`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa CuentaPuntos con invariante puntos >= 0

func main() {
	c := NewCuentaPuntos(100)
	ok1 := c.Canjear(120)
	ok2 := c.Canjear(40)
	fmt.Printf("Intento1=%t | Intento2=%t | Puntos=%d\n", ok1, ok2, c.Puntos())
}
```
   - **expectedOutput**: `Intento1=false | Intento2=true | Puntos=60`
   - **Validación**: `mustContain: ["puntos int", "func NewCuentaPuntos(", "func (c *CuentaPuntos) Canjear(", "func (c *CuentaPuntos) Puntos()"]`.
   - **hint**: En `NewCuentaPuntos`, si `inicial < 0` usa `0`. En `Canjear`, devuelve `false` si `cant <= 0 || cant > c.puntos`.

3. **`go-u4-l4-ex3` — Reparar convención de visibilidad y retorno de copia segura** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Evitar exponer internamente un slice mutable desde un tipo encapsulado devolviendo `slices.Clone`.
   - **Enunciado**: El siguiente método `Etiquetas()` devuelve el slice interno `b.etiquetas` directo, permitiendo que el llamador lo mute desde afuera rompiendo el encapsulamiento. Cambia `Etiquetas()` para que devuelva `slices.Clone(b.etiquetas)` y mantenga `Interno=[go api]` aunque afuera se modifique la copia.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
)

type Tablero struct {
	etiquetas []string
}

func NewTablero(base []string) *Tablero {
	return &Tablero{etiquetas: slices.Clone(base)}
}

func (t *Tablero) Etiquetas() []string {
	return t.etiquetas
}

func main() {
	t := NewTablero([]string{"go", "api"})
	copia := t.Etiquetas()
	copia[0] = "corrupto"
	fmt.Printf("Copia=%v | Interno=%v\n", copia, t.Etiquetas())
}
```
   - **expectedOutput**: `Copia=[corrupto api] | Interno=[go api]`
   - **Validación**: `mustContain: ["return slices.Clone(t.etiquetas)"]`.
   - **hint**: Sustituye `return t.etiquetas` dentro de `Etiquetas()` por `return slices.Clone(t.etiquetas)`.

4. **`go-u4-l4-ex4` — Cola acotada encapsulada con límite máximo** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Diseñar un tipo con estado privado, constructor con valor por defecto seguro y métodos exportados.
   - **Enunciado**: Implementa `ColaAcotada` con campos privados `max int` y `items []string`. `NewColaAcotada(max int) *ColaAcotada` (si `max <= 0`, usa `1`). Método `(q *ColaAcotada) Encolar(v string) bool` que añada si `len(q.items) < q.max` y método `(q *ColaAcotada) Elementos() []string` que devuelva un clon seguro. Con `max = 2`, encola `"t1"`, `"t2"` y `"t3"` e imprime `T3Aceptado=false | Cola=[t1 t2]`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
)

// Define ColaAcotada encapsulada

func main() {
	q := NewColaAcotada(2)
	_ = q.Encolar("t1")
	_ = q.Encolar("t2")
	ok3 := q.Encolar("t3")
	fmt.Printf("T3Aceptado=%t | Cola=%v\n", ok3, q.Elementos())
}
```
   - **expectedOutput**: `T3Aceptado=false | Cola=[t1 t2]`
   - **Validación**: `mustContain: ["max   int", "items []string", "func NewColaAcotada(", "slices.Clone("]`.
   - **hint**: En `Encolar`, si `len(q.items) >= q.max { return false }`; en `Elementos` retorna `slices.Clone(q.items)`.

---

#### Examen de la Unidad 4: Structs, punteros y métodos

- **ID del examen**: `go-u4-exam`
- **Título**: Examen de la Unidad 4: Structs, punteros y métodos (`structs-punteros-y-metodos`)
- **passingScore**: 70
- **xpReward**: 60
- **Prerequisito**: `U4-L04`

##### Parte 1 — Teoría

1. **`go-u4-q1`** *(Tema: Composición con *struct embedding*)*
   - **Enunciado**: Si `type Motor struct { Potencia int }` está incrustado anónimamente dentro de `type Coche struct { Motor; Marca string }`, ¿cuál afirmación es correcta?
   - **Opciones**:
     - `A`: Puedes acceder a `c.Potencia` directamente gracias a la promoción de campos.
     - `B`: `Coche` hereda de `Motor`, por lo que `var m Motor = Coche{}` compila.
     - `C`: Debes escribir obligatoriamente `c.Motor.Potencia` porque Go no promueve campos.
     - `D`: El compilador prohíbe incrustar más de un `struct`.
   - **Respuesta correcta**: `A`
   - **Explicación**: El *struct embedding* promueve campos y métodos del tipo incrustado (`c.Potencia`), pero sigue siendo composición y no herencia de subtipos.

2. **`go-u4-q2`** *(Tema: Seguridad de punteros en Go)*
   - **Enunciado**: ¿Qué operación sobre punteros está **prohibida** en Go estándar (sin paquete `unsafe`)?
   - **Opciones**:
     - `A`: Obtener la dirección de una variable local con `&x`.
     - `B`: Devolver el puntero `&MiStruct{}` creado dentro de una función.
     - `C`: Realizar aritmética de punteros como `p++` o `p + 4`.
     - `D`: Comparar un puntero contra `nil`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Go permite `&`, `*`, retorno de punteros locales (gestionado por análisis de escape) y comparación con `nil`, pero prohíbe la aritmética de punteros para evitar accesos fuera de límites.

3. **`go-u4-q3`** *(Tema: Punteros `nil`)*
   - **Enunciado**: ¿Qué ocurre si ejecutas `*p = 10` cuando `var p *int` vale `nil`?
   - **Opciones**:
     - `A`: Go asigna automáticamente memoria para un `int` y guarda `10`.
     - `B`: La sentencia se ignora sin error.
     - `C`: El compilador rechaza cualquier uso de `var p *int`.
     - `D`: Se produce un *panic* en tiempo de ejecución (*invalid memory address or nil pointer dereference*).
   - **Respuesta correcta**: `D`
   - **Explicación**: Desreferenciar o escribir a través de un puntero `nil` lanza un *panic* inmediato; por eso se verifica `p != nil` antes de desreferenciar.

4. **`go-u4-q4`** *(Tema: Receptores por valor vs por puntero)*
   - **Enunciado**: ¿Por qué el método `Subir()` no cambia el nivel de `j` al ejecutarse?
   - **codeSnippet**:
```go
type Jugador struct{ Nivel int }
func (j Jugador) Subir() { j.Nivel++ }
```
   - **Opciones**:
     - `A`: Porque falta `return j` al final del método.
     - `B`: Porque el receptor `(j Jugador)` recibe una copia por valor del struct y solo modifica esa copia.
     - `C`: Porque los métodos en Go no pueden modificar campos de tipo `int`.
     - `D`: Porque `Nivel` comienza con mayúscula.
   - **Respuesta correcta**: `B`
   - **Explicación**: Un receptor por valor opera sobre una copia; para mutar al receptor original debes declararlo como `(j *Jugador)`.

5. **`go-u4-q5`** *(Tema: Visibilidad por letra inicial)*
   - **Enunciado**: En un paquete `pagos`, ¿qué elemento es visible y exportado hacia otros paquetes que importen `pagos`?
   - **Opciones**:
     - `A`: `func calcularComision()`
     - `B`: `type transaccion struct`
     - `C`: `type Recibo struct` y su campo `Total int`
     - `D`: El campo `codigoSecreto string` dentro de `Recibo`
   - **Respuesta correcta**: `C`
   - **Explicación**: En Go únicamente los identificadores cuya primera letra es mayúscula (`Recibo`, `Total`) quedan exportados fuera de su paquete.

6. **`go-u4-q6`** *(Tema: Funciones constructoras)*
   - **Enunciado**: ¿Cuál es la convención idiomática en Go para construir una instancia de `Cache` con su mapa interno inicializado?
   - **Opciones**:
     - `A`: Implementar un método mágico `func (c *Cache) __init__()`.
     - `B`: Definir una función constructora `func NewCache() *Cache` que inicialice el mapa con `make`.
     - `C`: Usar la palabra clave `constructor Cache()`.
     - `D`: Declarar el mapa como variable global fuera del `struct`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Go no posee constructores integrados en la sintaxis; la convención estándar es `NewNombre(...) *Nombre`.

##### Parte 2 — Práctica

1. **`go-u4-p1` — Sensor compuesto con *embedding* y receptor por puntero**
   - **Habilidad evaluada**: Combinar *struct embedding*, constructor `New...` y métodos por puntero y por valor.
   - **Enunciado**: Define `Ubicacion struct { Zona string }` y `Medidor struct { Ubicacion; Lecturas int; ultima float64 }`. Crea `NewMedidor(zona string) *Medidor`, el método `(m *Medidor) Registrar(v float64)` (incrementa `Lecturas` y actualiza `ultima`) y `(m *Medidor) Resumen() string` que devuelva `fmt.Sprintf("Zona=%s | Lecturas=%d | Ultima=%.1f", m.Zona, m.Lecturas, m.ultima)`. Registra `21.5` y `23.0` en `"Norte"` e imprime el resumen.
   - **initialCode**:
```go
package main

import "fmt"

type Ubicacion struct {
	Zona string
}

// Define Medidor, NewMedidor, Registrar y Resumen

func main() {
	m := NewMedidor("Norte")
	m.Registrar(21.5)
	m.Registrar(23.0)
	fmt.Println(m.Resumen())
}
```
   - **expectedOutput**: `Zona=Norte | Lecturas=2 | Ultima=23.0`
   - **Validación**: `mustContain: ["Ubicacion", "func NewMedidor(", "func (m *Medidor) Registrar(", "func (m *Medidor) Resumen()"]`.
   - **hint**: Incrusta `Ubicacion` sin nombre de campo dentro de `Medidor` para acceder directamente a `m.Zona`.

2. **`go-u4-p2` — Caja fuerte encapsulada con invariantes**
   - **Habilidad evaluada**: Integrar encapsulamiento por minúscula inicial, constructor con validación y manejo seguro de puntero.
   - **Enunciado**: Implementa `CajaFuerte` con campos privados `saldo int` y `bloqueada bool`. Crea `NewCajaFuerte(inicial int) *CajaFuerte` (si `inicial < 0`, inicia en `0`), `(c *CajaFuerte) Bloquear()`, `(c *CajaFuerte) Retirar(monto int) bool` (falla si `c.bloqueada`, `monto <= 0` o `monto > c.saldo`) y `(c *CajaFuerte) Saldo() int`. Inicia con `200`, retira `50` (`true`), bloquea, intenta retirar `20` (`false`) e imprime `R1=true | R2=false | Saldo=150`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa CajaFuerte encapsulada

func main() {
	caja := NewCajaFuerte(200)
	r1 := caja.Retirar(50)
	caja.Bloquear()
	r2 := caja.Retirar(20)
	fmt.Printf("R1=%t | R2=%t | Saldo=%d\n", r1, r2, caja.Saldo())
}
```
   - **expectedOutput**: `R1=true | R2=false | Saldo=150`
   - **Validación**: `mustContain: ["saldo     int", "bloqueada bool", "func NewCajaFuerte(", "func (c *CajaFuerte) Retirar("]`.
   - **hint**: Si `c.bloqueada || monto <= 0 || monto > c.saldo` retorna `false`; en caso contrario resta `c.saldo -= monto` y retorna `true`.

---

### Unidad 5: Interfaces y manejo idiomático de errores (`interfaces-y-errores`)

#### Lección U5-L01: Interfaces implícitas, `fmt.Stringer` y contratos pequeños (`io.Reader` / `io.Writer`)

- **Código**: `U5-L01`
- **Título**: Interfaces implícitas, `fmt.Stringer` y contratos pequeños (`io.Reader` / `io.Writer`)
- **xpReward**: 35
- **Duración estimada**: 25 min
- **Prerequisito**: Examen de la Unidad 4

**Objetivo pedagógico**:
Comprender la satisfacción implícita de interfaces en Go (sin palabra clave `implements`), implementar `fmt.Stringer` para personalizar salidas y aprovechar interfaces mínimas de la biblioteca estándar como `io.Reader` e `io.Writer` en memoria.

**Contexto práctico**:
Una función que acepta `io.Writer` puede escribir indistintamente hacia la consola, un archivo, una conexión HTTP o un `bytes.Buffer` en pruebas unitarias sin cambiar una sola línea de lógica. Esta filosofía de contratos pequeños y desacoplados es el corazón del diseño idiomático en Go.

**Teoría detallada**:
En Go una **interfaz** define un conjunto de firmas de métodos, por ejemplo:
```go
type Notificador interface {
	Enviar(msg string) string
}
```
A diferencia de Java o C#, **un tipo implementa una interfaz de forma implícita**: si tu `struct` posee todos los métodos declarados por la interfaz, ya satisface automáticamente el contrato sin escribir `implements`. Por eso en Go el dicho clásico es *"acepta interfaces, devuelve structs"* y se prefieren interfaces de uno o dos métodos.

Dos interfaces omnipresentes de la biblioteca estándar ilustran este diseño:
- `fmt.Stringer`: exige un único método `String() string`. Cuando un tipo lo implementa, `fmt.Println(x)` o `%s` lo invocan automáticamente para mostrar el objeto.
- `io.Reader` (`Read(p []byte) (int, error)`) e `io.Writer` (`Write(p []byte) (int, error)`): permiten componer tuberías de datos en memoria usando `strings.NewReader(...)` y `bytes.Buffer` junto con `io.Copy` o `io.ReadAll`.

**Comparación / Errores comunes**:
- **Receptor por valor vs puntero en interfaces**: si `String()` tiene receptor por valor `(p Punto) String()`, tanto `Punto` como `*Punto` satisfacen `fmt.Stringer`; si tiene receptor por puntero `(p *Punto) String()`, solo `*Punto` la satisface.
- **Error común**: llamar `fmt.Sprintf("%v", p)` dentro del propio método `String()` de `Punto`, provocando recursión infinita y desbordamiento de pila.
- **Error común**: diseñar interfaces gigantes con diez métodos cuando la función consumidora solo llama uno.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Contrato mínimo**: `type Saludador interface { Saludar() string }` define únicamente el comportamiento requerido.
2. **Paso 2 — Satisfacción implícita**: Al declarar `func (u Usuario) Saludar() string`, `Usuario` encaja en `Saludador` sin acoplarse al paquete que define la interfaz.
3. **Paso 3 — Gancho `fmt.Stringer`**: `fmt.Println(item)` detecta automáticamente si `item` implementa `String() string`.
4. **Paso 4 — Flujo `io.Reader` → `io.Writer`**: `io.Copy(&buf, strings.NewReader("datos"))` conecta origen y destino en memoria usando solo contratos de `io`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Interfaz implícita propia y `fmt.Stringer`*
```go
package main

import "fmt"

type Formateable interface {
	fmt.Stringer
}

type Ticket struct {
	ID     int
	Estado string
}

func (t Ticket) String() string {
	return fmt.Sprintf("#%d[%s]", t.ID, t.Estado)
}

func imprimirFicha(f Formateable) {
	fmt.Println("Ficha:", f)
}

func main() {
	t := Ticket{ID: 101, Estado: "Abierto"}
	imprimirFicha(t)
}
```
- `expectedOutput`:
```text
Ficha: #101[Abierto]
```

2. *`io.Reader` e `io.Writer` en memoria con `strings.NewReader`, `bytes.Buffer` e `io.Copy`*
```go
package main

import (
	"bytes"
	"fmt"
	"io"
	"strings"
)

func escribirMayus(w io.Writer, texto string) {
	fmt.Fprint(w, strings.ToUpper(texto))
}

func main() {
	var salida bytes.Buffer
	escribirMayus(&salida, "hola ")
	_, _ = io.Copy(&salida, strings.NewReader("go"))
	fmt.Println("Buffer:", salida.String())
}
```
- `expectedOutput`:
```text
Buffer: HOLA go
```

**Ejercicios prácticos**:

1. **`go-u5-l1-ex1` — Implementar `fmt.Stringer` en un `struct`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Implementar el método `String() string` para personalizar `fmt.Println`.
   - **Enunciado**: Dado `type Punto struct { X, Y int }`, implementa `(p Punto) String() string` para que devuelva `"(3, 4)"`. En `main`, pasa `Punto{X: 3, Y: 4}` directamente a `fmt.Println` e imprime `Punto: (3, 4)`.
   - **initialCode**:
```go
package main

import "fmt"

type Punto struct {
	X, Y int
}

// Implementa (p Punto) String() string

func main() {
	p := Punto{X: 3, Y: 4}
	fmt.Println("Punto:", p)
}
```
   - **expectedOutput**: `Punto: (3, 4)`
   - **Validación**: `mustContain: ["func (p Punto) String() string", "fmt.Sprintf("]`.
   - **hint**: Retorna `fmt.Sprintf("(%d, %d)", p.X, p.Y)`.

2. **`go-u5-l1-ex2` — Polimorfismo implícito con interfaz pequeña** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Definir una interfaz de un método e implementarla implícitamente en dos tipos distintos.
   - **Enunciado**: Define `type Calculable interface { Area() float64 }`. Implementa `Area()` para `Cuadrado{Lado float64}` y `Rect{Ancho, Alto float64}`. Crea una función `sumarAreas(figuras ...Calculable) float64` y prueba con `Cuadrado{3}` y `Rect{4, 5}` para imprimir `Area total: 29.0`.
   - **initialCode**:
```go
package main

import "fmt"

type Calculable interface {
	Area() float64
}

type Cuadrado struct{ Lado float64 }
type Rect struct{ Ancho, Alto float64 }

// Implementa Area() en ambos structs y sumarAreas

func main() {
	total := sumarAreas(Cuadrado{Lado: 3}, Rect{Ancho: 4, Alto: 5})
	fmt.Printf("Area total: %.1f\n", total)
}
```
   - **expectedOutput**: `Area total: 29.0`
   - **Validación**: `mustContain: ["func (c Cuadrado) Area() float64", "func (r Rect) Area() float64", "figuras ...Calculable"]`.
   - **hint**: En `sumarAreas` recorre `figuras` sumando `f.Area()`.

3. **`go-u5-l1-ex3` — Reparar satisfacción de interfaz con puntero** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Resolver el error de compilación cuando un método con receptor puntero no es satisfecho por un valor.
   - **Enunciado**: El código siguiente falla al pasar `alerta` por valor a `mostrar(fmt.Stringer)` porque `String()` tiene receptor `*Alerta`. Corrige el receptor de `String()` a valor `(a Alerta)` (evitando recursión en `fmt.Sprintf`) para imprimir `ALERTA: disco lleno`.
   - **initialCode**:
```go
package main

import "fmt"

type Alerta struct {
	Mensaje string
}

func (a *Alerta) String() string {
	return fmt.Sprintf("ALERTA: %s", a.Mensaje)
}

func mostrar(s fmt.Stringer) {
	fmt.Println(s.String())
}

func main() {
	alerta := Alerta{Mensaje: "disco lleno"}
	mostrar(alerta)
}
```
   - **expectedOutput**: `ALERTA: disco lleno`
   - **Validación**: `mustContain: ["func (a Alerta) String() string"]`.
   - **hint**: Quita el `*` de `(a *Alerta)` en el método `String()`.

4. **`go-u5-l1-ex4` — Procesador desacoplado sobre `io.Reader` e `io.Writer`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Usar `io.ReadAll`, `strings.NewReader` y `bytes.Buffer` como `io.Writer` en memoria.
   - **Enunciado**: Implementa `copiarEnMayus(dst io.Writer, src io.Reader) error` que lea los bytes con `io.ReadAll(src)` y escriba `strings.ToUpper(string(datos))` en `dst` con `fmt.Fprint`. En `main`, pasa `&buf` (`bytes.Buffer`) y `strings.NewReader("codigo limpio")` e imprime `Salida: CODIGO LIMPIO`.
   - **initialCode**:
```go
package main

import (
	"bytes"
	"fmt"
	"io"
	"strings"
)

// Implementa copiarEnMayus(dst io.Writer, src io.Reader) error

func main() {
	var buf bytes.Buffer
	_ = copiarEnMayus(&buf, strings.NewReader("codigo limpio"))
	fmt.Println("Salida:", buf.String())
}
```
   - **expectedOutput**: `Salida: CODIGO LIMPIO`
   - **Validación**: `mustContain: ["io.ReadAll(src)", "strings.ToUpper(", "fmt.Fprint(dst"]`.
   - **hint**: `datos, err := io.ReadAll(src); if err != nil { return err }; _, err = fmt.Fprint(dst, strings.ToUpper(string(datos))); return err`.

---

#### Lección U5-L02: Errores como valores (`error`, `errors.New`, `fmt.Errorf` con `%w`)

- **Código**: `U5-L02`
- **Título**: Errores como valores (`error`, `errors.New`, `fmt.Errorf` con `%w`)
- **xpReward**: 35
- **Duración estimada**: 25 min
- **Prerequisito**: `U5-L01`

**Objetivo pedagógico**:
Comprender que en Go los errores son valores que implementan la interfaz `error`, crear errores simples con `errors.New`, añadir contexto preservando la cadena causal con `fmt.Errorf("...: %w", err)` y manejar fallos con retorno temprano (*early return*).

**Contexto práctico**:
Go no utiliza excepciones (`try/catch`), porque los flujos ocultos de control dificultan saber dónde puede fallar una función. Al tratar el error como un último valor de retorno explícito, cada punto de fallo queda visible y documentado en la propia firma.

**Teoría detallada**:
La interfaz predeclarada `error` es sumamente simple:
```go
type error interface {
	Error() string
}
```
Cualquier función que pueda fallar devuelve `(Resultado, error)`. Cuando todo sale bien retorna `(valor, nil)`; si falla retorna `(valorCero, err)`. La regla de oro en Go es **comprobar el error inmediatamente** tras la llamada con `if err != nil { return ..., err }`, manteniendo el camino feliz (*happy path*) alineado a la izquierda y evitando bloques `else` anidados.

Para construir errores dispones de dos herramientas estándar:
- `errors.New("mensaje")`: crea un error estático sin formato adicional.
- `fmt.Errorf("contexto al procesar %s: %w", nombre, err)`: añade contexto útil para el desarrollador y, gracias al verbo **`%w`**, **envuelve** el error original manteniendo su causa inspeccionable por capas superiores (a diferencia de `%v`, que solo copia el texto y pierde la cadena).

**Comparación / Errores comunes**:
- **`%w` vs `%v` en `fmt.Errorf`**: `%w` envuelve el error original permitiendo inspeccionarlo luego con `errors.Is` / `errors.As`; `%v` solo formatea su texto y rompe la cadena de errores.
- **Error común**: ignorar el error con `_` (`val, _ := strconv.Atoi(s)`) en operaciones que pueden fallar.
- **Error común**: escribir mensajes de error en Go con mayúscula inicial o punto final (la convención Go usa minúsculas y sin punto final, por ejemplo `"puerto fuera de rango"`, para poder encadenar contextos limpiamente).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Retorno dual**: `parsearEdad("-5")` devuelve `(0, errors.New("edad negativa"))`.
2. **Paso 2 — Guardia temprana**: El llamador verifica `if err != nil` de inmediato antes de tocar el resultado.
3. **Paso 3 — Envoltura con `%w`**: La capa superior retorna `fmt.Errorf("cargar perfil: %w", err)` formando una cadena `[cargar perfil] -> [edad negativa]`.
4. **Paso 4 — Salida legible**: `err.Error()` imprime `"cargar perfil: edad negativa"` con toda la traza contextual.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Retorno temprano y `errors.New`*
```go
package main

import (
	"errors"
	"fmt"
)

func dividir(a, b float64) (float64, error) {
	if b == 0 {
		return 0, errors.New("divisor cero no permitido")
	}
	return a / b, nil
}

func main() {
	res, err := dividir(10, 0)
	if err != nil {
		fmt.Println("Error:", err)
		return
	}
	fmt.Println("Resultado:", res)
}
```
- `expectedOutput`:
```text
Error: divisor cero no permitido
```

2. *Propagación con contexto usando `fmt.Errorf` y `%w`*
```go
package main

import (
	"errors"
	"fmt"
	"strconv"
)

func leerPuerto(raw string) (int, error) {
	p, err := strconv.Atoi(raw)
	if err != nil {
		return 0, fmt.Errorf("leerPuerto(%q): %w", raw, err)
	}
	if p < 1 || p > 65535 {
		return 0, errors.New("puerto fuera de rango")
	}
	return p, nil
}

func main() {
	if _, err := leerPuerto("99999"); err != nil {
		fmt.Println("Fallo:", err)
	}
	if p, err := leerPuerto("8080"); err == nil {
		fmt.Println("Puerto OK:", p)
	}
}
```
- `expectedOutput`:
```text
Fallo: puerto fuera de rango
Puerto OK: 8080
```

**Ejercicios prácticos**:

1. **`go-u5-l2-ex1` — Validar porcentaje con `errors.New`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Devolver `(int, error)` usando `errors.New` y `nil`.
   - **Enunciado**: Implementa `validarPorcentaje(p int) (int, error)`: si `p < 0 || p > 100` devuelve `0, errors.New("porcentaje invalido")`; si no, `p, nil`. En `main`, prueba con `120` y con `85` imprimiendo ambos resultados.
   - **initialCode**:
```go
package main

import (
	"errors"
	"fmt"
)

// Implementa validarPorcentaje(p int) (int, error)

func main() {
	if _, err := validarPorcentaje(120); err != nil {
		fmt.Println("Caso 1:", err)
	}
	if ok, err := validarPorcentaje(85); err == nil {
		fmt.Println("Caso 2:", ok)
	}
}
```
   - **expectedOutput**:
```text
Caso 1: porcentaje invalido
Caso 2: 85
```
   - **Validación**: `mustContain: ["errors.New(\"porcentaje invalido\")", "return p, nil"]`.
   - **hint**: Comprueba `if p < 0 || p > 100 { return 0, errors.New("porcentaje invalido") }`.

2. **`go-u5-l2-ex2` — Envolver error con `fmt.Errorf` y `%w`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Propagar un error agregando contexto con `%w` y `errors.Unwrap`.
   - **Enunciado**: Implementa `convertirCantidad(txt string) (int, error)` que llame a `strconv.Atoi(txt)`; si hay error, envuélvelo con `fmt.Errorf("cantidad invalida: %w", err)`. Si es `<= 0`, devuelve `errors.New("cantidad debe ser positiva")`. En `main`, prueba con `"abc"` e imprime `Err: ...` y si `errors.Unwrap(err) != nil` imprime `Envuelto=true`.
   - **initialCode**:
```go
package main

import (
	"errors"
	"fmt"
	"strconv"
)

// Implementa convertirCantidad(txt string) (int, error)

func main() {
	_, err := convertirCantidad("abc")
	fmt.Println("Envuelto=", errors.Unwrap(err) != nil)
	fmt.Println("Err:", err != nil)
}
```
   - **expectedOutput**:
```text
Envuelto= true
Err: true
```
   - **Validación**: `mustContain: ["fmt.Errorf(", "%w", "strconv.Atoi(txt)"]`.
   - **hint**: Cuando `strconv.Atoi(txt)` falle, haz `return 0, fmt.Errorf("cantidad invalida: %w", err)`.

3. **`go-u5-l2-ex3` — Reparar error ignorado y verbo `%v` en lugar de `%w`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir comprobación faltante de `err != nil` y cambiar `%v` por `%w` para preservar la causa raíz.
   - **Enunciado**: El código siguiente ignora el error de `cargarPaso` y usa `%v` en lugar de `%w`, rompiendo `errors.Unwrap`. Corrígelo para imprimir `UnwrapOK=true | Msg=paso 1: fallo base`.
   - **initialCode**:
```go
package main

import (
	"errors"
	"fmt"
)

func base() error {
	return errors.New("fallo base")
}

func cargarPaso() error {
	err := base()
	return fmt.Errorf("paso 1: %v", err)
}

func main() {
	err := cargarPaso()
	fmt.Printf("UnwrapOK=%t | Msg=%s\n", errors.Unwrap(err) != nil, err.Error())
}
```
   - **expectedOutput**: `UnwrapOK=true | Msg=paso 1: fallo base`
   - **Validación**: `mustContain: ["%w", "if err != nil"]`.
   - **hint**: Agrega `if err != nil { return fmt.Errorf("paso 1: %w", err) }` y `return nil` al final.

4. **`go-u5-l2-ex4` — Validador encadenado de configuración en dos pasos** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar retorno temprano, `strconv.ParseFloat`, `errors.New` y `fmt.Errorf` con `%w`.
   - **Enunciado**: Define `parsearTasa(raw string) (float64, error)` usando `strconv.ParseFloat(raw, 64)` (envuelve fallo con `"parsear tasa: %w"`) y verifica `t <= 0 || t > 1` retornando `errors.New("fuera de rango (0..1]")`. Luego `calcularImpuesto(base float64, tasaRaw string) (float64, error)` que llame a `parsearTasa`, propague su error envuelto con `"impuesto: %w"` y devuelva `base * tasa`. Prueba con `(100, "0.21")` y `(100, "1.5")`.
   - **initialCode**:
```go
package main

import (
	"errors"
	"fmt"
	"strconv"
)

// Implementa parsearTasa y calcularImpuesto

func main() {
	if v, err := calcularImpuesto(100, "0.21"); err == nil {
		fmt.Printf("Impuesto: %.2f\n", v)
	}
	if _, err := calcularImpuesto(100, "1.5"); err != nil {
		fmt.Println("Error:", err)
	}
}
```
   - **expectedOutput**:
```text
Impuesto: 21.00
Error: impuesto: fuera de rango (0..1]
```
   - **Validación**: `mustContain: ["strconv.ParseFloat", "%w", "errors.New(\"fuera de rango (0..1]\")"]`.
   - **hint**: Si `err != nil` al llamar `parsearTasa` dentro de `calcularImpuesto`, retorna `0, fmt.Errorf("impuesto: %w", err)`.

---

#### Lección U5-L03: Errores centinela, tipos de error propios e inspección con `errors.Is` / `errors.As`

- **Código**: `U5-L03`
- **Título**: Errores centinela, tipos de error propios e inspección con `errors.Is` / `errors.As`
- **xpReward**: 40
- **Duración estimada**: 28 min
- **Prerequisito**: `U5-L02`

**Objetivo pedagógico**:
Definir errores centinela (`var ErrNoEncontrado = errors.New(...)`) y tipos de error estructurados propios, e inspeccionar cadenas de errores envueltos con `errors.Is` y `errors.As` en lugar de comparar cadenas de texto.

**Contexto práctico**:
Comparar `err.Error() == "no encontrado"` es frágil: si una capa superior envuelve el error con `fmt.Errorf("buscar usuario: %w", err)`, esa comparación falla. `errors.Is` y `errors.As` recorren toda la cadena de envolturas automáticamente.

**Teoría detallada**:
Existen dos patrones profesionales para que el llamador reaccione programáticamente ante distintos tipos de fallo:
1. **Error centinela**: una variable exportada a nivel de paquete con prefijo `Err...`, por ejemplo `var ErrSinFondos = errors.New("sin fondos suficientes")`. Para comprobar si un error (o cualquiera de los errores envueltos dentro de él con `%w`) coincide con el centinela, usa **`errors.Is(err, ErrSinFondos)`**.
2. **Tipo de error personalizado**: un `struct` con metadatos útiles (como código HTTP, campo inválido o número de línea) que implementa `Error() string`:
```go
type ErrorCampo struct {
	Campo string
	Razon string
}

func (e *ErrorCampo) Error() string {
	return fmt.Sprintf("campo %s: %s", e.Campo, e.Razon)
}
```
Para extraer ese tipo concreto aunque haya sido envuelto varias veces con `%w`, declara una variable del tipo esperado y usa **`errors.As`**:
```go
var ec *ErrorCampo
if errors.As(err, &ec) {
	fmt.Println("Falló el campo:", ec.Campo)
}
```

**Comparación / Errores comunes**:
- **`errors.Is` vs `==`**: `err == ErrX` falla si `err` fue envuelto con `fmt.Errorf("...: %w", ErrX)`; `errors.Is(err, ErrX)` desenrolla toda la cadena y devuelve `true`.
- **`errors.Is` vs `errors.As`**: usa `errors.Is` para comparar contra un valor centinela fijo; usa `errors.As` cuando el error lleva datos estructurados dentro de un tipo propio.
- **Error común**: olvidar el `&` al pasar el destino a `errors.As(err, &target)` (sin puntero al tipo de error, falla o no compila según el caso).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Cadena envuelta**: `err3` envuelve a `err2`, que a su vez envuelve al error centinela `ErrPermiso`.
2. **Paso 2 — Recorrido `errors.Is`**: `errors.Is(err3, ErrPermiso)` desenvuelve capa por capa hasta encontrar coincidencia exacta (`true`).
3. **Paso 3 — Tipo estructurado**: `&ErrorLimite{Max: 5}` transporta información numérica además del texto.
4. **Paso 4 — Extracción `errors.As`**: `var el *ErrorLimite; errors.As(err, &el)` rellena `el` apuntando al error original para leer `el.Max`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Error centinela inspeccionado con `errors.Is` tras envoltura `%w`*
```go
package main

import (
	"errors"
	"fmt"
)

var ErrNoEncontrado = errors.New("recurso no encontrado")

func buscarClave(datos map[string]int, clave string) (int, error) {
	v, ok := datos[clave]
	if !ok {
		return 0, fmt.Errorf("buscarClave(%q): %w", clave, ErrNoEncontrado)
	}
	return v, nil
}

func main() {
	m := map[string]int{"a": 1}
	_, err := buscarClave(m, "z")
	fmt.Println("Es ErrNoEncontrado:", errors.Is(err, ErrNoEncontrado))
}
```
- `expectedOutput`:
```text
Es ErrNoEncontrado: true
```

2. *Tipo de error personalizado e inspección con `errors.As`*
```go
package main

import (
	"errors"
	"fmt"
)

type ErrorRango struct {
	Valor int
	Max   int
}

func (e *ErrorRango) Error() string {
	return fmt.Sprintf("valor %d supera máximo %d", e.Valor, e.Max)
}

func validarLimite(v, max int) error {
	if v > max {
		return fmt.Errorf("validarLimite: %w", &ErrorRango{Valor: v, Max: max})
	}
	return nil
}

func main() {
	err := validarLimite(15, 10)
	var er *ErrorRango
	if errors.As(err, &er) {
		fmt.Printf("Detalle -> Valor=%d Max=%d\n", er.Valor, er.Max)
	}
}
```
- `expectedOutput`:
```text
Detalle -> Valor=15 Max=10
```

**Ejercicios prácticos**:

1. **`go-u5-l3-ex1` — Detectar error centinela envuelto con `errors.Is`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Definir un `Err...` con `errors.New`, envolverlo con `%w` y verificarlo con `errors.Is`.
   - **Enunciado**: Define `var ErrVacio = errors.New("lista vacia")`. Crea `primerElemento(s []string) (string, error)` que si `len(s) == 0` devuelva `"", fmt.Errorf("primerElemento: %w", ErrVacio)`. En `main`, comprueba `errors.Is(err, ErrVacio)` e imprime `Vacio=true`.
   - **initialCode**:
```go
package main

import (
	"errors"
	"fmt"
)

// Define ErrVacio y primerElemento

func main() {
	_, err := primerElemento([]string{})
	fmt.Printf("Vacio=%t\n", errors.Is(err, ErrVacio))
}
```
   - **expectedOutput**: `Vacio=true`
   - **Validación**: `mustContain: ["ErrVacio = errors.New", "%w", "errors.Is(err, ErrVacio)"]`.
   - **hint**: `if len(s) == 0 { return "", fmt.Errorf("primerElemento: %w", ErrVacio) }`, si no `return s[0], nil`.

2. **`go-u5-l3-ex2` — Tipo de error propio con código HTTP** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Implementar `Error() string` en un struct propio y extraerlo con `errors.As`.
   - **Enunciado**: Define `type ErrorHTTP struct { Codigo int; Ruta string }` con método `(e *ErrorHTTP) Error() string`. Implementa `consultar(ruta string) error` que si `ruta == "/admin"` devuelva `fmt.Errorf("acceso denegado: %w", &ErrorHTTP{Codigo: 403, Ruta: ruta})`. En `main`, extrae `&eh` con `errors.As` e imprime `Codigo=403 Ruta=/admin`.
   - **initialCode**:
```go
package main

import (
	"errors"
	"fmt"
)

// Define ErrorHTTP y consultar

func main() {
	err := consultar("/admin")
	var eh *ErrorHTTP
	if errors.As(err, &eh) {
		fmt.Printf("Codigo=%d Ruta=%s\n", eh.Codigo, eh.Ruta)
	}
}
```
   - **expectedOutput**: `Codigo=403 Ruta=/admin`
   - **Validación**: `mustContain: ["type ErrorHTTP struct", "Error() string", "errors.As(err, &eh)"]`.
   - **hint**: `(e *ErrorHTTP) Error() string` puede devolver `fmt.Sprintf("HTTP %d en %s", e.Codigo, e.Ruta)`.

3. **`go-u5-l3-ex3` — Reemplazar comparación directa `==` por `errors.Is`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un fallo clásico donde `err == ErrBloqueado` falla al envolverse con `%w`.
   - **Enunciado**: Este programa imprime `Bloqueado=false` porque `login` envuelve `ErrBloqueado` con `%w` y `main` usa `==` directo. Cámbialo por `errors.Is` para que imprima `Bloqueado=true`.
   - **initialCode**:
```go
package main

import (
	"errors"
	"fmt"
)

var ErrBloqueado = errors.New("usuario bloqueado")

func login(activo bool) error {
	if !activo {
		return fmt.Errorf("login: %w", ErrBloqueado)
	}
	return nil
}

func main() {
	err := login(false)
	fmt.Printf("Bloqueado=%t\n", err == ErrBloqueado)
}
```
   - **expectedOutput**: `Bloqueado=true`
   - **Validación**: `mustContain: ["errors.Is(err, ErrBloqueado)"]`, `mustNotContain: ["err == ErrBloqueado"]`.
   - **hint**: Cambia `err == ErrBloqueado` por `errors.Is(err, ErrBloqueado)`.

4. **`go-u5-l3-ex4` — Clasificador de fallos con `errors.Is` y `errors.As`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar un error centinela y un tipo de error propio dentro de una misma función validando ambos casos.
   - **Enunciado**: Define `ErrSinStock = errors.New("sin stock")` y `ErrorCantidad struct { Pedida int }` con `(e *ErrorCantidad) Error() string`. Implementa `pedir(stock, cant int) error`: si `cant <= 0` devuelve `&ErrorCantidad{Pedida: cant}` envuelto con `%w`; si `cant > stock` devuelve `ErrSinStock` envuelto con `%w`. Evalúa `pedir(5, 0)` y `pedir(5, 9)` en `main` clasificando con `errors.As` y `errors.Is`.
   - **initialCode**:
```go
package main

import (
	"errors"
	"fmt"
)

// Define ErrSinStock, ErrorCantidad y pedir(stock, cant int) error

func clasificar(err error) string {
	var ec *ErrorCantidad
	if errors.As(err, &ec) {
		return fmt.Sprintf("Cantidad invalida: %d", ec.Pedida)
	}
	if errors.Is(err, ErrSinStock) {
		return "Falta inventario"
	}
	return "OK"
}

func main() {
	fmt.Println(clasificar(pedir(5, 0)))
	fmt.Println(clasificar(pedir(5, 9)))
}
```
   - **expectedOutput**:
```text
Cantidad invalida: 0
Falta inventario
```
   - **Validación**: `mustContain: ["ErrSinStock", "ErrorCantidad", "errors.As", "errors.Is"]`.
   - **hint**: En `pedir`, devuelve `fmt.Errorf("pedir: %w", &ErrorCantidad{Pedida: cant})` cuando `cant <= 0` y `fmt.Errorf("pedir: %w", ErrSinStock)` cuando `cant > stock`.

---

#### Lección U5-L04: *Type assertions*, *type switch* y recuperación acotada con `panic`/`recover`

- **Código**: `U5-L04`
- **Título**: *Type assertions*, *type switch* y recuperación acotada con `panic`/`recover`
- **xpReward**: 40
- **Duración estimada**: 28 min
- **Prerequisito**: `U5-L03`

**Objetivo pedagógico**:
Inspeccionar el tipo dinámico almacenado dentro de una interfaz vacía `any` mediante *type assertions* seguros (`v, ok := x.(T)`) y *type switch* (`switch v := x.(type)`), y comprender cuándo y cómo contener un fallo irrecuperable mediante `panic` y `recover` dentro de `defer`.

**Contexto práctico**:
Al decodificar estructuras heterogéneas o construir bibliotecas extensibles, a veces recibes valores de tipo `any` (alias moderno de `interface{}`) cuyo tipo real debes inspeccionar sin riesgos. Asimismo, en servidores o parsers, `recover` permite capturar un `panic` inesperado dentro de una frontera acotada y convertirlo en un `error` controlado sin tumbar todo el programa.

**Teoría detallada**:
Una variable de tipo `any` puede almacenar cualquier valor en tiempo de ejecución. Para recuperar su tipo concreto dispones de dos mecanismos seguros:
1. **Type assertion con *comma ok***: `s, ok := valor.(string)`. Si `valor` contiene un `string`, `ok` es `true` y `s` recibe el texto. Si omites `, ok` (`s := valor.(string)`) y el tipo no coincide, Go lanza un **`panic`**.
2. **Type switch**: permite ramificar limpiamente entre múltiples tipos posibles:
```go
switch v := x.(type) {
case int:
	fmt.Println("Entero:", v*2)
case string:
	fmt.Println("Texto:", v)
default:
	fmt.Println("Otro tipo")
}
```

Por último, aunque en Go los fallos esperables se manejan devolviendo `error`, ante una invariante rota o error de programación puede ocurrir un `panic(valor)`. La función incorporada `recover()`, llamada **exclusivamente dentro de una función diferida (`defer`)**, detiene la propagación del `panic` y devuelve el valor pasado a `panic`, permitiendo transformarlo en un `error` normal en la frontera de un módulo.

**Comparación / Errores comunes**:
- **`v, ok := x.(T)` vs `v := x.(T)`**: usa siempre la forma con `ok` cuando el tipo dinámico no esté 100 % garantizado para evitar panics.
- **`panic` vs `error`**: usa `error` para entradas inválidas, archivos inexistentes o fallos de red; reserva `panic`/`recover` para fronteras internas o invariantes rotas.
- **Error común**: llamar `recover()` directamente fuera de `defer` (siempre devuelve `nil` y no atrapa ningún panic).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Caja `any`**: `var x any = "hola"` guarda el par `(tipo=string, valor="hola")`.
2. **Paso 2 — Aserción segura**: `n, ok := x.(int)` inspecciona el descriptor de tipo y devuelve `(0, false)` sin lanzar *panic*.
3. **Paso 3 — *Type switch***: `switch v := x.(type)` selecciona `case string:` y entrega `v` ya tipado como `string`.
4. **Paso 4 — Frontera `defer + recover`**: Si una llamada interna dispara `panic("fallo")`, el `defer` atrapa el valor con `r := recover()` y lo convierte en `error`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. **Type assertion* seguro y *type switch* sobre `[]any`*
```go
package main

import "fmt"

func describir(x any) string {
	switch v := x.(type) {
	case int:
		return fmt.Sprintf("int(%d)", v)
	case string:
		return fmt.Sprintf("str(%s)", v)
	case bool:
		return fmt.Sprintf("bool(%t)", v)
	default:
		return "desconocido"
	}
}

func main() {
	elementos := []any{42, "go", true, 3.14}
	for _, el := range elementos {
		fmt.Println(describir(el))
	}
}
```
- `expectedOutput`:
```text
int(42)
str(go)
bool(true)
desconocido
```

2. *Recuperación acotada de `panic` convertida en `error`*
```go
package main

import "fmt"

func ejecutarProtegido(fn func()) (err error) {
	defer func() {
		if r := recover(); r != nil {
			err = fmt.Errorf("panic capturado: %v", r)
		}
	}()
	fn()
	return nil
}

func main() {
	err := ejecutarProtegido(func() {
		panic("indice invalido")
	})
	fmt.Println("Resultado:", err)
}
```
- `expectedOutput`:
```text
Resultado: panic capturado: indice invalido
```

**Ejercicios prácticos**:

1. **`go-u5-l4-ex1` — *Type assertion* seguro con *comma ok*** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Extraer un tipo concreto desde `any` sin arriesgar un *panic*.
   - **Enunciado**: Implementa `comoEntero(v any) (int, bool)` usando `n, ok := v.(int)`. En `main`, prueba con `any(25)` y `any("texto")` imprimiendo `C1=25 (true) | C2=0 (false)`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa comoEntero(v any) (int, bool)

func main() {
	n1, ok1 := comoEntero(25)
	n2, ok2 := comoEntero("texto")
	fmt.Printf("C1=%d (%t) | C2=%d (%t)\n", n1, ok1, n2, ok2)
}
```
   - **expectedOutput**: `C1=25 (true) | C2=0 (false)`
   - **Validación**: `mustContain: ["v.(int)"]`.
   - **hint**: `n, ok := v.(int); return n, ok`.

2. **`go-u5-l4-ex2` — Sumador mixto con *type switch*** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Usar `switch v := item.(type)` para manejar distintos tipos numéricos en un `[]any`.
   - **Enunciado**: Implementa `sumarMixto(items []any) float64` usando `switch v := item.(type)` para sumar `int` (`float64(v)`), `float64` (`v`) e ignorar cualquier otro tipo. Con `[]any{10, "ignorar", 2.5, 5}`, imprime `Suma: 17.5`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa sumarMixto(items []any) float64

func main() {
	datos := []any{10, "ignorar", 2.5, 5}
	fmt.Printf("Suma: %.1f\n", sumarMixto(datos))
}
```
   - **expectedOutput**: `Suma: 17.5`
   - **Validación**: `mustContain: [".(type)", "case int:", "case float64:"]`.
   - **hint**: Recorre `items` con `for _, item := range items` y aplica `switch v := item.(type)`.

3. **`go-u5-l4-ex3` — Reparar `recover()` fuera de `defer`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Colocar `recover()` correctamente dentro de una función anónima diferida (`defer`) y capturar un fallo.
   - **Enunciado**: El código siguiente llama a `recover()` de forma directa (no dentro de `defer`), por lo que el `panic` no se captura. Corrígelo usando `defer func() { ... }()` y un retorno nombrado `(err error)` para que imprima `Recuperado: fallo critico`.
   - **initialCode**:
```go
package main

import "fmt"

func ejecutarSeguro() error {
	if r := recover(); r != nil {
		return fmt.Errorf("Recuperado: %v", r)
	}
	panic("fallo critico")
}

func main() {
	err := ejecutarSeguro()
	fmt.Println(err)
}
```
   - **expectedOutput**: `Recuperado: fallo critico`
   - **Validación**: `mustContain: ["defer func()", "recover()"]`.
   - **hint**: Cambia la firma a `(err error)` y mueve el bloque `if r := recover(); r != nil { err = fmt.Errorf("Recuperado: %v", r) }` dentro de `defer func() { ... }()`.

4. **`go-u5-l4-ex4` — Evaluador de divisiones protegido con `type switch` y `recover`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `type switch` con `defer`/`recover` para convertir un *panic* de división entera por cero en un error limpio.
   - **Enunciado**: Implementa `dividirSeguroAny(a, b any) (res int, err error)`: primero usa `defer func()` con `recover()` para asignar `err = fmt.Errorf("fallo: %v", r)` si ocurre panic; luego extrae `a` y `b` como `int` mediante `type assertion` con `ok` (si alguno no es `int`, devuelve `0, fmt.Errorf("tipos invalidos")`); por último devuelve `ai / bi, nil`. Prueba `(20, 4)`, `(10, 0)` y `("x", 2)`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa dividirSeguroAny(a, b any) (res int, err error)

func main() {
	r1, e1 := dividirSeguroAny(20, 4)
	_, e2 := dividirSeguroAny(10, 0)
	_, e3 := dividirSeguroAny("x", 2)
	fmt.Printf("R1=%d err=%v | E2=%t | E3=%t\n", r1, e1, e2 != nil, e3 != nil)
}
```
   - **expectedOutput**: `R1=5 err=<nil> | E2=true | E3=true`
   - **Validación**: `mustContain: ["defer func()", "recover()", "a.(int)", "b.(int)"]`.
   - **hint**: En el `defer`, si `r := recover(); r != nil` asigna `err = fmt.Errorf("fallo: %v", r)`. Luego verifica `ai, ok1 := a.(int)` y `bi, ok2 := b.(int)`.

---

#### Examen de la Unidad 5: Interfaces y manejo idiomático de errores

- **ID del examen**: `go-u5-exam`
- **Título**: Examen de la Unidad 5: Interfaces y manejo idiomático de errores (`interfaces-y-errores`)
- **passingScore**: 70
- **xpReward**: 60
- **Prerequisito**: `U5-L04`

##### Parte 1 — Teoría

1. **`go-u5-q1`** *(Tema: Interfaces implícitas)*
   - **Enunciado**: ¿Cómo declara un `struct` llamado `Disco` que implementa la interfaz `io.Writer` en Go?
   - **Opciones**:
     - `A`: Escribiendo `type Disco struct implements io.Writer`.
     - `B`: Definiendo el método `Write(p []byte) (int, error)` sobre `Disco` o `*Disco`, sin declaración explícita.
     - `C`: Registrando `Disco` mediante `io.Register(Disco{})` en `main()`.
     - `D`: Incrustando `io.Writer` dentro de `Disco` obligatoriamente.
   - **Respuesta correcta**: `B`
   - **Explicación**: Las interfaces en Go se satisfacen de forma implícita: cualquier tipo que implemente los métodos exactos de la interfaz cumple su contrato automáticamente.

2. **`go-u5-q2`** *(Tema: `fmt.Stringer`)*
   - **Enunciado**: ¿Qué método exige la interfaz estándar `fmt.Stringer`?
   - **Opciones**:
     - `A`: `ToString() string`
     - `B`: `Format() string`
     - `C`: `String() string`
     - `D`: `Print() error`
   - **Respuesta correcta**: `C`
   - **Explicación**: `fmt.Stringer` requiere únicamente `String() string`, método que `fmt.Println` y `fmt.Sprintf` consultan automáticamente al formatear valores.

3. **`go-u5-q3`** *(Tema: Envoltura de errores `%w`)*
   - **Enunciado**: ¿Qué diferencia existe entre `fmt.Errorf("db: %w", err)` y `fmt.Errorf("db: %v", err)`?
   - **Opciones**:
     - `A`: `%w` preserva el error original en la cadena para poder inspeccionarlo con `errors.Is` y `errors.As`; `%v` solo copia el texto.
     - `B`: `%v` lanza un *panic* automático si `err` es `nil`.
     - `C`: `%w` solo funciona con enteros.
     - `D`: No hay ninguna diferencia técnica; ambos son alias exactos.
   - **Respuesta correcta**: `A`
   - **Explicación**: El verbo `%w` implementa el método `Unwrap()` en el error resultante, permitiendo que `errors.Is` y `errors.As` detecten los errores internos envueltos.

4. **`go-u5-q4`** *(Tema: `errors.Is` vs `errors.As`)*
   - **Enunciado**: ¿Cuándo debes usar `errors.As(err, &target)` en lugar de `errors.Is(err, ErrX)`?
   - **Opciones**:
     - `A`: Cuando necesitas verificar si un error envuelto coincide con un tipo de error propio (`struct`) y leer sus campos.
     - `B`: Cuando quieres comparar un error contra `nil`.
     - `C`: Cuando deseas convertir un `string` cualquiera en `error`.
     - `D`: Cuando quieres capturar un `panic` sin `defer`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `errors.Is` compara valores centinela iguales; `errors.As` busca en la cadena de envoltura un error asignable a un tipo específico para extraer sus atributos.

5. **`go-u5-q5`** *(Tema: *Type assertions*)*
   - **Enunciado**: Si `var x any = "go"`, ¿qué ocurre al ejecutar `n := x.(int)` sin `, ok`?
   - **Opciones**:
     - `A`: `n` toma el valor cero `0` sin error.
     - `B`: La línea no compila.
     - `C`: `x` se convierte automáticamente de `"go"` a `0`.
     - `D`: El programa entra en *panic* en tiempo de ejecución porque el tipo dinámico es `string`, no `int`.
   - **Respuesta correcta**: `D`
   - **Explicación**: Una *type assertion* sin `, ok` provoca un *panic* cuando el tipo concreto no coincide; usa siempre `n, ok := x.(int)` si no tienes certeza absoluta.

6. **`go-u5-q6`** *(Tema: `panic` y `recover`)*
   - **Enunciado**: ¿Dónde debe invocarse `recover()` para que pueda interceptar un `panic`?
   - **Opciones**:
     - `A`: En cualquier línea de `func main()` después de llamar a la función riesgosa.
     - `B`: Directamente dentro de una función diferida con `defer`.
     - `C`: Dentro de un bloque `else` tras un `if err != nil`.
     - `D`: En la cabecera de un `switch`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `recover()` solo devuelve el valor del *panic* cuando se ejecuta directamente dentro de una función llamada mediante `defer` mientras se desenrolla la pila.

##### Parte 2 — Práctica

1. **`go-u5-p1` — `fmt.Stringer` y escritura polimórfica hacia `io.Writer`**
   - **Habilidad evaluada**: Implementar `fmt.Stringer` y escribir salida hacia un `bytes.Buffer` usando `io.Writer`.
   - **Enunciado**: Define `Evento struct { Tipo string; Codigo int }` con método `(e Evento) String() string` que devuelva `"[INFO:200]"` (es decir `fmt.Sprintf("[%s:%d]", e.Tipo, e.Codigo)`). Crea `registrar(w io.Writer, s fmt.Stringer)` que escriba `s.String()` en `w` usando `fmt.Fprint`. Prueba con `Evento{Tipo: "INFO", Codigo: 200}` sobre `bytes.Buffer` e imprime `Log=[INFO:200]`.
   - **initialCode**:
```go
package main

import (
	"bytes"
	"fmt"
	"io"
)

type Evento struct {
	Tipo   string
	Codigo int
}

// Implementa String() y registrar(w io.Writer, s fmt.Stringer)

func main() {
	var buf bytes.Buffer
	registrar(&buf, Evento{Tipo: "INFO", Codigo: 200})
	fmt.Printf("Log=%s\n", buf.String())
}
```
   - **expectedOutput**: `Log=[INFO:200]`
   - **Validación**: `mustContain: ["func (e Evento) String() string", "func registrar(w io.Writer, s fmt.Stringer)", "fmt.Fprint("]`.
   - **hint**: `fmt.Fprint(w, s.String())` escribe la representación formateada en cualquier `io.Writer`.

2. **`go-u5-p2` — Cadena de errores con tipo propio y `errors.As`**
   - **Habilidad evaluada**: Combinar error personalizado, envoltura `%w` e inspección con `errors.As`.
   - **Enunciado**: Define `ErrorAuth struct { Usuario string }` con `(e *ErrorAuth) Error() string`. Crea `autenticar(user string) error` que si `user == "bloqueado"` devuelva `fmt.Errorf("auth: %w", &ErrorAuth{Usuario: user})`. En `main`, extrae `*ErrorAuth` con `errors.As` e imprime `Rechazado: bloqueado`.
   - **initialCode**:
```go
package main

import (
	"errors"
	"fmt"
)

// Define ErrorAuth y autenticar

func main() {
	err := autenticar("bloqueado")
	var ea *ErrorAuth
	if errors.As(err, &ea) {
		fmt.Printf("Rechazado: %s\n", ea.Usuario)
	}
}
```
   - **expectedOutput**: `Rechazado: bloqueado`
   - **Validación**: `mustContain: ["type ErrorAuth struct", "Error() string", "%w", "errors.As(err, &ea)"]`.
   - **hint**: En `autenticar` retorna `fmt.Errorf("auth: %w", &ErrorAuth{Usuario: user})` cuando `user == "bloqueado"`.

3. **`go-u5-p3` — Normalizador heterogéneo con *type switch* y `recover`**
   - **Habilidad evaluada**: Integrar `[]any`, *type switch* y una frontera `defer`/`recover` para procesar entradas mixtas de forma segura.
   - **Enunciado**: Implementa `extraerTextos(datos []any) (res []string, err error)` usando `defer func()` con `recover()` como salvaguarda. Recorre `datos` con `switch v := d.(type)`: agrega `v` si es `string`, `fmt.Sprintf("%d", v)` si es `int`, e ignora otros tipos. Prueba con `[]any{"go", 23, false}` e imprime `Res=[go 23] err=<nil>`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa extraerTextos(datos []any) (res []string, err error)

func main() {
	res, err := extraerTextos([]any{"go", 23, false})
	fmt.Printf("Res=%v err=%v\n", res, err)
}
```
   - **expectedOutput**: `Res=[go 23] err=<nil>`
   - **Validación**: `mustContain: ["defer func()", "recover()", ".(type)", "case string:", "case int:"]`.
   - **hint**: Inicializa `res = []string{}` (o `append`), recorre `datos` con `switch v := d.(type)` y añade `res = append(res, ...)` en `string` e `int`.

---

### Unidad 6: Genéricos y biblioteca estándar práctica (`genericos-y-stdlib`)

#### Lección U6-L01: Funciones y tipos genéricos (`[T any]`, restricciones y `cmp.Ordered`)

- **Código**: `U6-L01`
- **Título**: Funciones y tipos genéricos (`[T any]`, restricciones y `cmp.Ordered`)
- **xpReward**: 40
- **Duración estimada**: 28 min
- **Prerequisito**: Examen de la Unidad 5

**Objetivo pedagógico**:
Escribir funciones y tipos parametrizados por tipo (`[T any]`, `[T comparable]`, `[T cmp.Ordered]`), crear restricciones propias con unión de tipos (`~int | ~float64`) y saber cuándo elegir genéricos frente a interfaces.

**Contexto práctico**:
Estructuras de datos reutilizables (pilas, cachés, filtros o funciones `Min`/`Max`) ya no requieren duplicar código para `int`, `float64` y `string` ni perder seguridad de tipos con `any`. Los genéricos en Go mantienen verificación estática en compilación.

**Teoría detallada**:
Desde Go 1.18 (ampliado con el paquete `"cmp"` en Go 1.21), una función o `struct` puede declarar **parámetros de tipo** entre corchetes `[T Restriccion]`:
- `any`: acepta cualquier tipo (útil para contenedores como `type Pila[T any] struct { items []T }`).
- `comparable`: acepta tipos que soportan `==` y `!=` (imprescindible para claves de mapas o búsquedas como `Contiene[T comparable]`).
- `cmp.Ordered`: restricción de la biblioteca estándar para tipos ordenables con `<`, `<=`, `>`, `>=` (`int`, `float64`, `string`, etc.).
- **Restricciones personalizadas con `~`**: `type Numerico interface { ~int | ~float64 }`. El operador tilde `~` permite incluir también tipos definidos por el usuario cuyo tipo subyacente sea `int` o `float64` (como `type Edad int`).

Como regla práctica: usa **interfaces** cuando diferentes tipos comparten *comportamiento* (métodos); usa **genéricos** cuando el algoritmo o contenedor es idéntico para distintos *tipos de datos* sin perder tipado fuerte.

**Comparación / Errores comunes**:
- **`[T any]` vs `[T comparable]`**: si intentas comparar `a == b` dentro de una función `[T any]`, el compilador falla porque no todos los tipos (como `[]int`) son comparables; usa `[T comparable]`.
- **`int | float64` vs `~int | ~float64`**: sin `~`, un tipo propio `type Puntos int` queda rechazado por la restricción.
- **Error común**: abusar de genéricos cuando una interfaz simple (`io.Reader`, `fmt.Stringer`) resuelve el problema con menos complejidad.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Parámetro de tipo**: `func Maximo[T cmp.Ordered](a, b T) T` declara `T` acotado a tipos ordenables.
2. **Paso 2 — Inferencia en la llamada**: Al escribir `Maximo(10, 25)`, Go deduce automáticamente `T = int` sin exigir `Maximo[int](10, 25)`.
3. **Paso 3 — Contenedor tipado**: `Pila[string]` genera una estructura segura donde `Push` solo acepta `string` y `Pop` devuelve `(string, bool)` sin *type assertions*.
4. **Paso 4 — Tilde `~`**: `~int` permite que `type Score int` encaje en la restricción numérica.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Función genérica con `cmp.Ordered` y restricción con `~`*
```go
package main

import (
	"cmp"
	"fmt"
)

type Numero interface {
	~int | ~float64
}

func SumarSlice[T Numero](s []T) T {
	var total T
	for _, v := range s {
		total += v
	}
	return total
}

func Mayor[T cmp.Ordered](a, b T) T {
	if a > b {
		return a
	}
	return b
}

func main() {
	type Puntos int
	fmt.Println("Suma:", SumarSlice([]Puntos{10, 20, 15}))
	fmt.Println("Mayor:", Mayor("alpha", "zeta"))
}
```
- `expectedOutput`:
```text
Suma: 45
Mayor: zeta
```

2. *Tipo genérico `Caja[T any]` y filtro con `[T any]`*
```go
package main

import "fmt"

type Pila[T any] struct {
	items []T
}

func (p *Pila[T]) Push(v T) {
	p.items = append(p.items, v)
}

func (p *Pila[T]) Pop() (T, bool) {
	var cero T
	if len(p.items) == 0 {
		return cero, false
	}
	ultimo := p.items[len(p.items)-1]
	p.items = p.items[:len(p.items)-1]
	return ultimo, true
}

func main() {
	p := Pila[string]{}
	p.Push("uno")
	p.Push("dos")
	val, ok := p.Pop()
	fmt.Printf("Pop=%s (%t) | Restantes=%d\n", val, ok, len(p.items))
}
```
- `expectedOutput`:
```text
Pop=dos (true) | Restantes=1
```

**Ejercicios prácticos**:

1. **`go-u6-l1-ex1` — Función genérica `Menor` con `cmp.Ordered`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Declarar una función genérica con restricción `cmp.Ordered`.
   - **Enunciado**: Implementa `Menor[T cmp.Ordered](a, b T) T` que devuelva el menor de dos valores. En `main`, pruébala con `(14, 9)` y `("go", "c")` imprimiendo `Int=9 | Str=c`.
   - **initialCode**:
```go
package main

import (
	"cmp"
	"fmt"
)

// Implementa Menor[T cmp.Ordered](a, b T) T

func main() {
	fmt.Printf("Int=%d | Str=%s\n", Menor(14, 9), Menor("go", "c"))
}
```
   - **expectedOutput**: `Int=9 | Str=c`
   - **Validación**: `mustContain: ["func Menor[T cmp.Ordered](a, b T) T"]`.
   - **hint**: `if a < b { return a }; return b`.

2. **`go-u6-l1-ex2` — Filtro genérico `Filtrar[T any]`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Combinar parámetros de tipo `[T any]` con predicados funcionales `func(T) bool`.
   - **Enunciado**: Implementa `Filtrar[T any](items []T, pred func(T) bool) []T` que devuelva un nuevo slice con los elementos que cumplan `pred`. En `main`, filtra los pares de `[]int{1, 2, 3, 4, 5, 6}` e imprime `Pares: [2 4 6]`.
   - **initialCode**:
```go
package main

import "fmt"

// Implementa Filtrar[T any](items []T, pred func(T) bool) []T

func main() {
	nums := []int{1, 2, 3, 4, 5, 6}
	pares := Filtrar(nums, func(n int) bool { return n%2 == 0 })
	fmt.Printf("Pares: %v\n", pares)
}
```
   - **expectedOutput**: `Pares: [2 4 6]`
   - **Validación**: `mustContain: ["func Filtrar[T any](", "pred func(T) bool"]`.
   - **hint**: Crea `var res []T`, recorre `items` y cuando `pred(v)` sea `true` haz `res = append(res, v)`.

3. **`go-u6-l1-ex3` — Reparar restricción `any` en comparación `==` y tilde `~`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Elegir `comparable` frente a `any` cuando se usa `==` en genéricos.
   - **Enunciado**: El siguiente código no compila porque `ContarIguales` usa `[T any]` pero compara `v == objetivo`. Cambia la restricción a `comparable` para imprimir `Coincidencias: 3`.
   - **initialCode**:
```go
package main

import "fmt"

func ContarIguales[T any](lista []T, objetivo T) int {
	cuenta := 0
	for _, v := range lista {
		if v == objetivo {
			cuenta++
		}
	}
	return cuenta
}

func main() {
	tags := []string{"go", "api", "go", "db", "go"}
	fmt.Printf("Coincidencias: %d\n", ContarIguales(tags, "go"))
}
```
   - **expectedOutput**: `Coincidencias: 3`
   - **Validación**: `mustContain: ["[T comparable]"]`.
   - **hint**: Sustituye `[T any]` por `[T comparable]`.

4. **`go-u6-l1-ex4` — Par clave-valor genérico `Par[K comparable, V any]` y mapa inverso** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Definir un `struct` genérico con dos parámetros de tipo y métodos sobre él.
   - **Enunciado**: Define `type Par[K comparable, V any] struct { Clave K; Valor V }` y una función `ClavesDe[K cmp.Ordered, V any](m map[K]V) []K` que extraiga y ordene las claves con `slices.Sort`. En `main`, instancia `p := Par[string, int]{Clave: "ok", Valor: 200}` y ordena `map[string]int{"b": 2, "a": 1}` para imprimir `Par=ok:200 | Claves=[a b]`.
   - **initialCode**:
```go
package main

import (
	"cmp"
	"fmt"
	"slices"
)

// Define Par[K comparable, V any] y ClavesDe[K cmp.Ordered, V any]

func main() {
	p := Par[string, int]{Clave: "ok", Valor: 200}
	claves := ClavesDe(map[string]int{"b": 2, "a": 1})
	fmt.Printf("Par=%s:%d | Claves=%v\n", p.Clave, p.Valor, claves)
}
```
   - **expectedOutput**: `Par=ok:200 | Claves=[a b]`
   - **Validación**: `mustContain: ["type Par[K comparable, V any] struct", "func ClavesDe[K cmp.Ordered, V any](", "slices.Sort("]`.
   - **hint**: En `ClavesDe`, crea `claves := make([]K, 0, len(m))`, recórrelo con `for k := range m` y llama `slices.Sort(claves)`.

---

#### Lección U6-L02: Lectura y escritura de archivos en workspace temporal (`os`, `bufio.Scanner`, `filepath`)

- **Código**: `U6-L02`
- **Título**: Lectura y escritura de archivos en workspace temporal (`os`, `bufio.Scanner`, `filepath`)
- **xpReward**: 40
- **Duración estimada**: 28 min
- **Prerequisito**: `U6-L01`

**Objetivo pedagógico**:
Leer y escribir archivos mediante `os.WriteFile` y `os.ReadFile`, procesar archivos grandes línea por línea con `os.Open` + `bufio.Scanner` cerrándolos con `defer f.Close()`, y construir rutas portables relativas al workspace temporal usando `path/filepath`.

**Contexto práctico**:
Scripts de automatización, generadores de reportes y herramientas CLI necesitan guardar resultados en disco o procesar bitácoras línea a línea sin agotar la RAM. En Go, usar `filepath.Join` garantiza portabilidad entre Windows, Linux y macOS sin concatenar barras manualmente.

**Teoría detallada**:
Para archivos pequeños que caben cómodamente en memoria, el paquete `"os"` ofrece dos funciones directas:
- `os.WriteFile(ruta, []byte(contenido), 0o644)`: crea o sobrescribe el archivo con los permisos indicados (`0o644`).
- `datos, err := os.ReadFile(ruta)`: lee todo el contenido a `[]byte`.

Si necesitas crear subdirectorios relativos primero, usa `os.MkdirAll(dir, 0o755)` y construye siempre la ruta con `filepath.Join("carpeta", "archivo.txt")` (del paquete `"path/filepath"`). En nuestro entorno de ejecución, todas las rutas deben ser **relativas** dentro del directorio temporal de trabajo.

Cuando el archivo puede ser grande y prefieres leerlo **línea por línea** en flujo (*streaming*):
1. Abre con `f, err := os.Open(ruta)` y verifica `if err != nil`.
2. Registra inmediatamente `defer f.Close()` para asegurar el cierre del descriptor.
3. Crea `sc := bufio.NewScanner(f)`, itera con `for sc.Scan() { linea := sc.Text() ... }` y verifica al final `if err := sc.Err(); err != nil`.

**Comparación / Errores comunes**:
- **`os.ReadFile` vs `bufio.Scanner`**: `ReadFile` carga todo el archivo de golpe en RAM; `bufio.Scanner` procesa línea a línea con un búfer acotado.
- **Error común**: construir rutas concatenando `"dir/" + nombre` en lugar de usar `filepath.Join("dir", nombre)`.
- **Error común**: olvidar verificar `sc.Err()` después del bucle `for sc.Scan()`, ocultando errores de lectura de disco.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Ruta portable**: `ruta := filepath.Join("datos", "registro.txt")` genera la ruta relativa adaptada al sistema operativo.
2. **Paso 2 — Escritura atómica simple**: `os.WriteFile(ruta, []byte(...), 0o644)` vuelca los bytes al archivo del workspace.
3. **Paso 3 — Apertura y `defer Close`**: `f, err := os.Open(ruta)` seguido de `defer f.Close()` garantiza liberar el recurso al salir.
4. **Paso 4 — Escaneo por líneas**: `sc.Scan()` avanza línea a línea entregando texto sin `\n` mediante `sc.Text()`, cerrando con `sc.Err()`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *`filepath.Join`, `os.MkdirAll`, `os.WriteFile` y `os.ReadFile` en ruta relativa*
```go
package main

import (
	"fmt"
	"os"
	"path/filepath"
)

func main() {
	dir := "reportes"
	if err := os.MkdirAll(dir, 0o755); err != nil {
		fmt.Println("Error mkdir:", err)
		return
	}
	ruta := filepath.Join(dir, "estado.txt")
	if err := os.WriteFile(ruta, []byte("servicio=ok\npuerto=8080\n"), 0o644); err != nil {
		fmt.Println("Error write:", err)
		return
	}
	contenido, err := os.ReadFile(ruta)
	if err != nil {
		fmt.Println("Error read:", err)
		return
	}
	fmt.Print(string(contenido))
}
```
- `expectedOutput`:
```text
servicio=ok
puerto=8080
```

2. *Lectura línea a línea con `os.Open`, `defer f.Close()` y `bufio.Scanner`*
```go
package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	ruta := "eventos.log"
	_ = os.WriteFile(ruta, []byte("INFO inicio\nWARN latencia\nINFO fin\n"), 0o644)

	f, err := os.Open(ruta)
	if err != nil {
		fmt.Println("Error open:", err)
		return
	}
	defer f.Close()

	lineas := 0
	sc := bufio.NewScanner(f)
	for sc.Scan() {
		lineas++
	}
	if err := sc.Err(); err != nil {
		fmt.Println("Error scanner:", err)
		return
	}
	fmt.Println("Lineas leidas:", lineas)
}
```
- `expectedOutput`:
```text
Lineas leidas: 3
```

**Ejercicios prácticos**:

1. **`go-u6-l2-ex1` — Guardar y leer nota en archivo relativo** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `os.WriteFile` y `os.ReadFile` con manejo básico de errores.
   - **Enunciado**: Escribe `"Go 1.23 listo"` en `"saludo.txt"` usando `os.WriteFile`, léelo con `os.ReadFile` e imprime `Contenido: Go 1.23 listo`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"os"
)

func main() {
	ruta := "saludo.txt"
	// Escribe con os.WriteFile y lee con os.ReadFile
}
```
   - **expectedOutput**: `Contenido: Go 1.23 listo`
   - **Validación**: `mustContain: ["os.WriteFile(", "os.ReadFile(", "0o644"]`.
   - **hint**: `if err := os.WriteFile(ruta, []byte("Go 1.23 listo"), 0o644); err != nil { return }`, luego `b, err := os.ReadFile(ruta)` y `fmt.Printf("Contenido: %s\n", string(b))`.

2. **`go-u6-l2-ex2` — Contar líneas no vacías con `bufio.Scanner`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Abrir un archivo, usar `defer f.Close()` y filtrar líneas con `bufio.Scanner`.
   - **Enunciado**: Escribe `"alfa\n\nbeta\ngamma\n"` en `"items.txt"`, ábrelo con `os.Open`, registra `defer f.Close()` y usa `bufio.Scanner` para contar cuántas líneas no están vacías (`strings.TrimSpace(sc.Text()) != ""`). Imprime `No vacias: 3`.
   - **initialCode**:
```go
package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

func main() {
	ruta := "items.txt"
	if err := os.WriteFile(ruta, []byte("alfa\n\nbeta\ngamma\n"), 0o644); err != nil {
		return
	}
	// Abre con os.Open, usa defer f.Close() y bufio.NewScanner
}
```
   - **expectedOutput**: `No vacias: 3`
   - **Validación**: `mustContain: ["os.Open(ruta)", "defer f.Close()", "bufio.NewScanner(", "sc.Err()"]`.
   - **hint**: Recorre `for sc.Scan()` incrementando el contador si `strings.TrimSpace(sc.Text()) != ""`, y comprueba `sc.Err()` al final.

3. **`go-u6-l2-ex3` — Reparar ruta portable y directorio faltante** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Crear el subdirectorio padre con `os.MkdirAll` y armar la ruta relativa con `filepath.Join`.
   - **Enunciado**: El código siguiente falla al escribir porque la carpeta `"salida"` no existe y concatena la ruta manualmente. Corrígelo usando `os.MkdirAll` y `filepath.Join("salida", "metrica.txt")` para imprimir `Guardado=true | Dato=ok`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"os"
)

func main() {
	ruta := "salida/metrica.txt"
	err := os.WriteFile(ruta, []byte("ok"), 0o644)
	if err != nil {
		fmt.Println("Guardado=false | Dato=error")
		return
	}
	b, _ := os.ReadFile(ruta)
	fmt.Printf("Guardado=true | Dato=%s\n", string(b))
}
```
   - **expectedOutput**: `Guardado=true | Dato=ok`
   - **Validación**: `mustContain: ["os.MkdirAll(", "filepath.Join("]`.
   - **hint**: Importa `"path/filepath"`, llama `os.MkdirAll("salida", 0o755)` y usa `ruta := filepath.Join("salida", "metrica.txt")`.

4. **`go-u6-l2-ex4` — Filtrador de bitácora a archivo de salida** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `filepath.Join`, `os.Open`, `bufio.Scanner`, `strings.Builder` y `os.WriteFile`.
   - **Enunciado**: En el directorio `"tmp_logs"` (creado con `os.MkdirAll`), escribe `"app.log"` con `"INFO arranque\nERROR disco\nINFO ok\nERROR red\n"`. Implementa `filtrarErrores(origen, destino string) (int, error)` que lea `origen` con `bufio.Scanner`, acumule las líneas que empiecen por `"ERROR"` en un `strings.Builder`, las escriba en `destino` (`"errores.log"`) y devuelva cuántas encontró. Imprime `Errores=2 | Destino=ERROR disco|ERROR red`.
   - **initialCode**:
```go
package main

import (
	"bufio"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

// Implementa filtrarErrores(origen, destino string) (int, error)

func main() {
	_ = os.MkdirAll("tmp_logs", 0o755)
	origen := filepath.Join("tmp_logs", "app.log")
	destino := filepath.Join("tmp_logs", "errores.log")
	_ = os.WriteFile(origen, []byte("INFO arranque\nERROR disco\nINFO ok\nERROR red\n"), 0o644)

	n, err := filtrarErrores(origen, destino)
	if err != nil {
		fmt.Println("Fallo:", err)
		return
	}
	b, _ := os.ReadFile(destino)
	limpio := strings.ReplaceAll(strings.TrimSpace(string(b)), "\n", "|")
	fmt.Printf("Errores=%d | Destino=%s\n", n, limpio)
}
```
   - **expectedOutput**: `Errores=2 | Destino=ERROR disco|ERROR red`
   - **Validación**: `mustContain: ["os.Open(origen)", "defer f.Close()", "bufio.NewScanner(", "strings.HasPrefix(", "os.WriteFile(destino"]`.
   - **hint**: Dentro de `for sc.Scan()`, si `strings.HasPrefix(linea, "ERROR")`, incrementa `cont++` y escribe `linea + "\n"` en `strings.Builder`.

---

#### Lección U6-L03: Serialización JSON (`encoding/json` con struct tags) y expresiones regulares (`regexp`)

- **Código**: `U6-L03`
- **Título**: Serialización JSON (`encoding/json` con struct tags) y expresiones regulares (`regexp`)
- **xpReward**: 40
- **Duración estimada**: 28 min
- **Prerequisito**: `U6-L02`

**Objetivo pedagógico**:
Serializar y deserializar estructuras Go a formato JSON usando `encoding/json` (`json.Marshal` y `json.Unmarshal`) con *struct tags*, y validar o extraer patrones de texto mediante expresiones regulares precompiladas (`regexp.MustCompile`).

**Contexto práctico**:
Las APIs REST y archivos de configuración modernos hablan JSON, mientras que validar identificadores, códigos de versión o extraer campos de texto requiere expresiones regulares. En Go, ambos paquetes forman parte de la biblioteca estándar sin necesitar librerías externas.

**Teoría detallada**:
El paquete `"encoding/json"` transforma valores de Go a `[]byte` JSON con `json.Marshal(v)` y los decodifica con `json.Unmarshal(data, &destino)`. Dos reglas son fundamentales:
1. **Solo los campos exportados (mayúscula inicial)** son visibles para `encoding/json`. Un campo en minúscula se ignora silenciosamente al serializar y deserializar.
2. **Struct tags**: permiten personalizar el nombre JSON en *snake_case* o *camelCase* y omitir campos vacíos con `omitempty`:
```go
type UsuarioJSON struct {
	ID     int    `json:"id"`
	Nombre string `json:"nombre"`
	Nota   string `json:"nota,omitempty"`
}
```

Por su parte, el paquete `"regexp"` compila patrones mediante `re := regexp.MustCompile("...")` (idealmente una sola vez a nivel de paquete o fuera de bucles). Luego puedes comprobar coincidencias con `re.MatchString(s)`, encontrar todas las ocurrencias con `re.FindAllString(s, -1)` o extraer grupos de captura con `re.FindStringSubmatch(s)`.

**Comparación / Errores comunes**:
- **`json.Marshal` vs `json.Unmarshal`**: `Marshal` recibe valor o puntero y devuelve `([]byte, error)`; `Unmarshal` exige un **puntero** `&destino` para poder rellenar la variable.
- **Error común**: poner un campo de `struct` con minúscula inicial (como `nombre string \`json:"nombre"\``), provocando que el JSON resultante salga `{}` vacío.
- **Error común**: llamar `regexp.MustCompile` dentro de un bucle de miles de iteraciones en vez de compilar la expresión una única vez.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Mapeo por *struct tags***: `ID int \`json:"id"\`` traduce el campo Go exportado `ID` a la clave JSON `"id"`.
2. **Paso 2 — `omitempty` activo**: Si `Nota == ""`, `json.Marshal` omite `"nota"` de la salida JSON.
3. **Paso 3 — Decodificación por puntero**: `json.Unmarshal(bytes, &u)` escribe cada clave JSON en el campo exportado correspondiente de `u`.
4. **Paso 4 — Grupos con `regexp`**: `regexp.MustCompile("^v(\\d+)\\.(\\d+)$")` valida el formato y captura versión mayor y menor en `sub[1]` y `sub[2]`.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Ida y vuelta JSON con `struct tags` y `omitempty`*
```go
package main

import (
	"encoding/json"
	"fmt"
)

type ProductoJSON struct {
	SKU    string  `json:"sku"`
	Precio float64 `json:"precio"`
	Nota   string  `json:"nota,omitempty"`
}

func main() {
	p := ProductoJSON{SKU: "GO-01", Precio: 29.5}
	raw, err := json.Marshal(p)
	if err != nil {
		fmt.Println("Error:", err)
		return
	}
	fmt.Println("JSON:", string(raw))

	var leido ProductoJSON
	_ = json.Unmarshal([]byte(`{"sku":"GO-02","precio":15,"nota":"oferta"}`), &leido)
	fmt.Printf("Leido: %s %.1f %s\n", leido.SKU, leido.Precio, leido.Nota)
}
```
- `expectedOutput`:
```text
JSON: {"sku":"GO-01","precio":29.5}
Leido: GO-02 15.0 oferta
```

2. *Validación y extracción de grupos con `regexp`*
```go
package main

import (
	"fmt"
	"regexp"
)

var reVersion = regexp.MustCompile(`^v(\d+)\.(\d+)$`)

func main() {
	m := reVersion.FindStringSubmatch("v1.23")
	if len(m) == 3 {
		fmt.Printf("Valido=%t | Mayor=%s | Menor=%s\n", reVersion.MatchString("v1.23"), m[1], m[2])
	}
	fmt.Println("Invalido:", reVersion.MatchString("1.23"))
}
```
- `expectedOutput`:
```text
Valido=true | Mayor=1 | Menor=23
Invalido: false
```

**Ejercicios prácticos**:

1. **`go-u6-l3-ex1` — Serializar `struct` con *tags* y `omitempty`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Configurar `json:"..."` y `omitempty` en un `struct` y usar `json.Marshal`.
   - **Enunciado**: Define `type PerfilJSON struct` con `Usuario string` (`json:"usuario"`), `Activo bool` (`json:"activo"`) y `Bio string` (`json:"bio,omitempty"`). Serializa `PerfilJSON{Usuario: "ada", Activo: true}` e imprime `{"usuario":"ada","activo":true}`.
   - **initialCode**:
```go
package main

import (
	"encoding/json"
	"fmt"
)

// Define PerfilJSON con struct tags

func main() {
	p := PerfilJSON{Usuario: "ada", Activo: true}
	raw, err := json.Marshal(p)
	if err != nil {
		return
	}
	fmt.Println(string(raw))
}
```
   - **expectedOutput**: `{"usuario":"ada","activo":true}`
   - **Validación**: `mustContain: ["json:\"usuario\"", "json:\"activo\"", "json:\"bio,omitempty\"", "json.Marshal("]`.
   - **hint**: Asegúrate de que `Usuario`, `Activo` y `Bio` comiencen con mayúscula y usa backticks `` `json:"..."` ``.

2. **`go-u6-l3-ex2` — Validar códigos con `regexp.MustCompile`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Compilar una expresión regular y validar cadenas con `MatchString` y `FindAllString`.
   - **Enunciado**: Compila el patrón ``^[A-Z]{2}-\d{3}$`` para validar códigos. Comprueba `"GO-101"` (`true`) y `"go-12"` (`false`), y además extrae todos los números de `"id:42 lote:9"` con `regexp.MustCompile(`\d+`).FindAllString(..., -1)`. Imprime `C1=true | C2=false | Nums=[42 9]`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"regexp"
)

func main() {
	// Compila ambos patrones y muestra los resultados
}
```
   - **expectedOutput**: `C1=true | C2=false | Nums=[42 9]`
   - **Validación**: `mustContain: ["regexp.MustCompile(", "MatchString(", "FindAllString("]`.
   - **hint**: `reCod := regexp.MustCompile("^[A-Z]{2}-\\d{3}$")` y `reNum := regexp.MustCompile("\\d+")`.

3. **`go-u6-l3-ex3` — Reparar campos no exportados y puntero faltante en `json.Unmarshal`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar por qué `json.Unmarshal` deja un struct vacío por campos en minúscula o falta de `&`.
   - **Enunciado**: Este programa imprime `nombre= total=0` porque los campos del `struct` están en minúscula y falta `&` en `json.Unmarshal`. Corrígelo exportando `Nombre` y `Total` con sus *tags* JSON y pasando `&pedido` para imprimir `nombre=Teclado total=2`.
   - **initialCode**:
```go
package main

import (
	"encoding/json"
	"fmt"
)

type Pedido struct {
	nombre string `json:"nombre"`
	total  int    `json:"total"`
}

func main() {
	raw := []byte(`{"nombre":"Teclado","total":2}`)
	var p Pedido
	_ = json.Unmarshal(raw, p)
	fmt.Printf("nombre=%s total=%d\n", p.nombre, p.total)
}
```
   - **expectedOutput**: `nombre=Teclado total=2`
   - **Validación**: `mustContain: ["Nombre string", "Total  int", "json.Unmarshal(raw, &p)"]`.
   - **hint**: Cambia `nombre` -> `Nombre`, `total` -> `Total` y pasa `&p` a `json.Unmarshal`.

4. **`go-u6-l3-ex4` — Decodificador JSON con extracción por `regexp`** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `json.Unmarshal`, `regexp.FindStringSubmatch` y `json.Marshal` en un flujo completo.
   - **Enunciado**: Decodifica `[]byte(`{"codigo":"USR-409","rol":"editor"}`)` en `CuentaJSON{Codigo string; Rol string}` (con tags `codigo` y `rol`). Usa `regexp.MustCompile(`^USR-(\d+)$`)` para extraer el número `"409"` de `c.Codigo`. Si coincide, imprime `Rol=editor | Num=409`.
   - **initialCode**:
```go
package main

import (
	"encoding/json"
	"fmt"
	"regexp"
)

// Define CuentaJSON

func main() {
	raw := []byte(`{"codigo":"USR-409","rol":"editor"}`)
	// Decodifica con json.Unmarshal y extrae el número con regexp
}
```
   - **expectedOutput**: `Rol=editor | Num=409`
   - **Validación**: `mustContain: ["json.Unmarshal(", "regexp.MustCompile(", "FindStringSubmatch("]`.
   - **hint**: `sub := re.FindStringSubmatch(c.Codigo)`; si `len(sub) == 2`, `sub[1]` contiene `"409"`.

---

#### Examen de la Unidad 6: Genéricos y biblioteca estándar práctica

- **ID del examen**: `go-u6-exam`
- **Título**: Examen de la Unidad 6: Genéricos y biblioteca estándar práctica (`genericos-y-stdlib`)
- **passingScore**: 70
- **xpReward**: 60
- **Prerequisito**: `U6-L03`

##### Parte 1 — Teoría

1. **`go-u6-q1`** *(Tema: Restricciones genéricas)*
   - **Enunciado**: ¿Qué restricción estándar debes usar en `func Contiene[T ...](s []T, x T) bool` para poder comparar `v == x`?
   - **Opciones**:
     - `A`: `any`
     - `B`: `comparable`
     - `C`: `string`
     - `D`: `error`
   - **Respuesta correcta**: `B`
   - **Explicación**: `any` no garantiza que los valores soporten `==` y `!=`; solo `comparable` (o restricciones derivadas de tipos comparables) permite usar el operador `==`.

2. **`go-u6-q2`** *(Tema: Uso de `~` en restricciones)*
   - **Enunciado**: ¿Qué logra el símbolo `~` en `type Entero interface { ~int }`?
   - **Opciones**:
     - `A`: Hace que el parámetro sea opcional al llamar la función.
     - `B`: Convierte automáticamente `float64` a `int`.
     - `C`: Permite aceptar tanto `int` como tipos definidos cuyo tipo subyacente sea `int` (por ejemplo `type Edad int`).
     - `D`: Indica que la restricción solo acepta punteros `*int`.
   - **Respuesta correcta**: `C`
   - **Explicación**: El operador `~T` expresa la aproximación de tipo subyacente, habilitando tipos propios definidos sobre `T`.

3. **`go-u6-q3`** *(Tema: Lectura de archivos por líneas)*
   - **Enunciado**: ¿Por qué conviene usar `bufio.Scanner` tras `os.Open` frente a `os.ReadFile` en archivos grandes?
   - **Opciones**:
     - `A`: Porque `bufio.Scanner` procesa el archivo por líneas de forma incremental sin cargar todo su contenido en memoria de golpe.
     - `B`: Porque `os.ReadFile` solo lee archivos binarios y falla con texto UTF-8.
     - `C`: Porque `bufio.Scanner` cierra automáticamente el archivo sin necesidad de `defer f.Close()`.
     - `D`: Porque `os.ReadFile` requiere conexión de red.
   - **Respuesta correcta**: `A`
   - **Explicación**: `os.ReadFile` lee todo el archivo en un único `[]byte`; `bufio.Scanner` avanza línea a línea con consumo acotado de memoria (siempre acompañando `os.Open` con `defer f.Close()` y comprobando `sc.Err()`).

4. **`go-u6-q4`** *(Tema: `encoding/json` y visibilidad)*
   - **Enunciado**: ¿Por qué `json.Marshal(Persona{nombre: "Ana"})` devuelve `{}` si `nombre` comienza con minúscula?
   - **Opciones**:
     - `A`: Porque `json.Marshal` solo serializa números enteros.
     - `B`: Porque falta llamar a `json.Register`.
     - `C`: Porque las cadenas deben ir en tipo `[]rune`.
     - `D`: Porque `encoding/json` únicamente puede inspeccionar campos exportados (con inicial mayúscula).
   - **Respuesta correcta**: `D`
   - **Explicación**: El paquete `encoding/json` usa reflexión desde otro paquete estándar, por lo que los campos no exportados quedan inaccesibles y son ignorados.

5. **`go-u6-q5`** *(Tema: Grupos de captura en `regexp`)*
   - **Enunciado**: Dado `re := regexp.MustCompile("ID:(\\d+)")`, ¿qué devuelve `re.FindStringSubmatch("ID:77")`?
   - **Opciones**:
     - `A`: `[]string{"77"}`
     - `B`: `[]string{"ID:77", "77"}` (en índice `0` la coincidencia completa y en `1` el primer grupo).
     - `C`: `"77"` como cadena simple.
     - `D`: `true` como booleano.
   - **Respuesta correcta**: `B`
   - **Explicación**: `FindStringSubmatch` devuelve un slice donde el elemento `0` es la coincidencia total y cada elemento siguiente corresponde a un grupo entre paréntesis `(...)`.

##### Parte 2 — Práctica

1. **`go-u6-p1` — Registro genérico de métricas en archivo temporal**
   - **Habilidad evaluada**: Combinar función genérica `cmp.Ordered`, `filepath.Join`, `os.WriteFile` y `bufio.Scanner`.
   - **Enunciado**: Implementa `MaximoSlice[T cmp.Ordered](s []T) (T, bool)` que devuelva el máximo de `s` (o cero y `false` si está vacío). En `main`, crea la carpeta `"u6_out"` con `os.MkdirAll`, escribe `"resumen.txt"` usando `filepath.Join` con dos líneas (`max_int=40` y `max_str=zulu` calculados con `MaximoSlice`), léelo con `os.Open` + `bufio.Scanner` e imprime cada línea.
   - **initialCode**:
```go
package main

import (
	"bufio"
	"cmp"
	"fmt"
	"os"
	"path/filepath"
)

// Implementa MaximoSlice[T cmp.Ordered](s []T) (T, bool)

func main() {
	_ = os.MkdirAll("u6_out", 0o755)
	ruta := filepath.Join("u6_out", "resumen.txt")
	mInt, _ := MaximoSlice([]int{12, 40, 7})
	mStr, _ := MaximoSlice([]string{"alfa", "zulu", "beta"})
	// Escribe en ruta con os.WriteFile y lee línea a línea con bufio.Scanner
	_ = mInt
	_ = mStr
}
```
   - **expectedOutput**:
```text
max_int=40
max_str=zulu
```
   - **Validación**: `mustContain: ["cmp.Ordered", "filepath.Join(", "os.WriteFile(", "bufio.NewScanner("]`.
   - **hint**: Escribe `fmt.Sprintf("max_int=%d\nmax_str=%s\n", mInt, mStr)` con `os.WriteFile`, luego abre `ruta` con `os.Open`, registra `defer f.Close()` e imprime cada `sc.Text()`.

2. **`go-u6-p2` — Pipeline JSON + validación con `regexp`**
   - **Habilidad evaluada**: Integrar `json.Unmarshal`, validación con `regexp.MustCompile` y `json.Marshal` con *struct tags*.
   - **Enunciado**: Define `ItemDTO` con `Codigo string` (`json:"codigo"`), `Cantidad int` (`json:"cantidad"`) y `Etiqueta string` (`json:"etiqueta,omitempty"`). Decodifica `[]byte(`{"codigo":"SKU-88","cantidad":3}`)`, valida `c.Codigo` contra `^SKU-\d{2}$` con `regexp`, asigna `Etiqueta = "valido"` si coincide y vuelve a serializar con `json.Marshal` imprimiendo el JSON final.
   - **initialCode**:
```go
package main

import (
	"encoding/json"
	"fmt"
	"regexp"
)

// Define ItemDTO con struct tags

func main() {
	raw := []byte(`{"codigo":"SKU-88","cantidad":3}`)
	// Unmarshal, valida con regexp, asigna Etiqueta="valido" y Marshal
}
```
   - **expectedOutput**: `{"codigo":"SKU-88","cantidad":3,"etiqueta":"valido"}`
   - **Validación**: `mustContain: ["json.Unmarshal(", "regexp.MustCompile(", "MatchString(", "json.Marshal("]`.
   - **hint**: Usa `var dto ItemDTO`, `json.Unmarshal(raw, &dto)`, verifica `re.MatchString(dto.Codigo)` y luego `out, _ := json.Marshal(dto)`.

---

### Unidad 7: Concurrencia, sincronización y pruebas en Go (`concurrencia-y-pruebas-go`)

#### Lección U7-L01: Goroutines, `sync.WaitGroup` y exclusión mutua segura con `sync.Mutex`

- **Código**: `U7-L01`
- **Título**: Goroutines, `sync.WaitGroup` y exclusión mutua segura con `sync.Mutex`
- **xpReward**: 45
- **Duración estimada**: 30 min
- **Prerequisito**: Examen de la Unidad 6

**Objetivo pedagógico**:
Lanzar tareas concurrentes ligeras mediante `go func()`, coordinar su finalización determinista con `sync.WaitGroup` y proteger memoria compartida frente a condiciones de carrera usando `sync.Mutex`.

**Contexto práctico**:
Una goroutine cuesta apenas unos kilobytes de pila inicial, permitiendo procesar cientos de tareas en paralelo o de forma concurrente. Sin embargo, si `main()` termina antes que sus goroutines o si dos goroutines escriben simultáneamente sobre el mismo contador o mapa, los resultados se pierden o corrompen.

**Teoría detallada**:
Anteponer la palabra clave `go` a una llamada a función (`go procesar(id)`) planifica esa función en una **goroutine** gestionada por el *runtime* de Go. Ten en cuenta una regla esencial: **cuando `func main()` retorna, todo el programa finaliza inmediatamente**, aunque queden goroutines en ejecución.

Para esperar de forma determinista a un grupo de goroutines usa **`sync.WaitGroup`**:
1. Llama `wg.Add(1)` **antes** de lanzar `go func() { ... }()` (nunca dentro de la goroutine, para evitar que `wg.Wait()` termine antes de ejecutarse `Add`).
2. Registra `defer wg.Done()` al inicio de la goroutine para garantizar el descuento al finalizar.
3. Llama `wg.Wait()` en el hilo coordinador antes de leer los resultados finales.

Cuando varias goroutines modifican una misma variable (como un contador, slice o mapa), ocurre una **condición de carrera** (*data race*). Para evitarla, protege la sección crítica con **`sync.Mutex`**: llama `mu.Lock()` antes de acceder al dato compartido y `defer mu.Unlock()` (o `mu.Unlock()` inmediato) al terminar. Si necesitas imprimir varios resultados recolectados por goroutines, guárdalos bajo el mutex y ordénalos con `slices.Sort` después de `wg.Wait()` para obtener una salida 100 % determinista incluso con `GOMAXPROCS=1`.

**Comparación / Errores comunes**:
- **`wg.Add(1)` fuera vs dentro de la goroutine**: poner `wg.Add(1)` dentro de `go func()` crea una carrera donde `wg.Wait()` puede pasar antes de incrementarse el contador.
- **Imprimir dentro de goroutines vs recolectar y ordenar**: imprimir directamente desde múltiples goroutines entrelaza la salida de forma impredecible; recolectar bajo `Mutex` y ordenar tras `wg.Wait()` asegura determinismo total.
- **Error común**: pasar un `sync.Mutex` o `sync.WaitGroup` por valor a una función (siempre deben pasarse por puntero `*sync.WaitGroup` / `*sync.Mutex`, porque copiar un mutex rompe la exclusión mutua).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Registro previo**: `wg.Add(3)` fija el contador en `3` antes de iniciar ninguna goroutine.
2. **Paso 2 — Exclusión mutua**: Cada goroutine llama `mu.Lock()`, suma su aporte al recurso compartido y ejecuta `mu.Unlock()`.
3. **Paso 3 — Señal de término**: Al finalizar su bloque, `defer wg.Done()` decrementa el contador del `WaitGroup` hasta `0`.
4. **Paso 4 — Barrera en `main`**: `wg.Wait()` desbloquea `main()` únicamente cuando las `3` goroutines terminaron, imprimiendo un resultado exacto.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Contador concurrente seguro con `sync.WaitGroup` y `sync.Mutex`*
```go
package main

import (
	"fmt"
	"sync"
)

func main() {
	var wg sync.WaitGroup
	var mu sync.Mutex
	total := 0

	for i := 1; i <= 4; i++ {
		wg.Add(1)
		go func(aporte int) {
			defer wg.Done()
			mu.Lock()
			total += aporte * 10
			mu.Unlock()
		}(i)
	}

	wg.Wait()
	fmt.Println("Total acumulado:", total)
}
```
- `expectedOutput`:
```text
Total acumulado: 100
```

2. *Recolección concurrente determinista ordenada con `slices.Sort`*
```go
package main

import (
	"fmt"
	"slices"
	"sync"
)

func main() {
	lotes := []int{3, 1, 4, 2}
	var wg sync.WaitGroup
	var mu sync.Mutex
	resultados := make([]int, 0, len(lotes))

	for _, n := range lotes {
		wg.Add(1)
		go func(v int) {
			defer wg.Done()
			doble := v * 2
			mu.Lock()
			resultados = append(resultados, doble)
			mu.Unlock()
		}(n)
	}

	wg.Wait()
	slices.Sort(resultados)
	fmt.Println("Ordenados:", resultados)
}
```
- `expectedOutput`:
```text
Ordenados: [2 4 6 8]
```

**Ejercicios prácticos**:

1. **`go-u7-l1-ex1` — Sincronizar tres goroutines con `sync.WaitGroup`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `wg.Add(1)`, `defer wg.Done()` y `wg.Wait()` pasando `*sync.WaitGroup`.
   - **Enunciado**: Lanza 3 goroutines que escriban en un arreglo de longitud fija `slots := [3]int{}` en su índice exclusivo `i` el valor `(i + 1) * 10`. Espera con `wg.Wait()` e imprime `Slots: [10 20 30]`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"sync"
)

func main() {
	var wg sync.WaitGroup
	var slots [3]int
	// Lanza 3 goroutines escribiendo cada una en su índice i
	wg.Wait()
	fmt.Printf("Slots: %v\n", slots)
}
```
   - **expectedOutput**: `Slots: [10 20 30]`
   - **Validación**: `mustContain: ["wg.Add(1)", "defer wg.Done()", "wg.Wait()"]`.
   - **hint**: Dentro del bucle `for i := 0; i < 3; i++`, llama `wg.Add(1)` y `go func(idx int) { defer wg.Done(); slots[idx] = (idx + 1) * 10 }(i)`.

2. **`go-u7-l1-ex2` — Acumulador protegido con `sync.Mutex`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Encapsular un contador seguro con `sync.Mutex` y actualizarlo desde múltiples goroutines.
   - **Enunciado**: Crea `type ContadorSeguro struct { mu sync.Mutex; valor int }` con métodos `(c *ContadorSeguro) Sumar(n int)` y `(c *ContadorSeguro) Valor() int` protegidos con `mu.Lock()` y `defer c.mu.Unlock()`. Lanza 5 goroutines sumando `10` cada una, espera con `WaitGroup` e imprime `Contador: 50`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"sync"
)

// Define ContadorSeguro con Sumar y Valor

func main() {
	var wg sync.WaitGroup
	c := &ContadorSeguro{}
	for i := 0; i < 5; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			c.Sumar(10)
		}()
	}
	wg.Wait()
	fmt.Printf("Contador: %d\n", c.Valor())
}
```
   - **expectedOutput**: `Contador: 50`
   - **Validación**: `mustContain: ["sync.Mutex", "c.mu.Lock()", "c.mu.Unlock()"]`.
   - **hint**: Tanto en `Sumar` como en `Valor` haz `c.mu.Lock(); defer c.mu.Unlock()`.

3. **`go-u7-l1-ex3` — Reparar `wg.Add` tardío y mutex copiado por valor** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Corregir un `WaitGroup` pasado por valor y mover `wg.Add` antes del lanzamiento `go`.
   - **Enunciado**: El programa siguiente no descuenta el `WaitGroup` real ni protege `suma` porque `trabajar` recibe `wg` por valor y llama `wg.Add(1)` adentro. Corrígelo pasando `*sync.WaitGroup` y `*sync.Mutex` y moviendo `wg.Add(1)` antes de `go trabajar(...)` para imprimir `Suma: 6`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"sync"
)

func trabajar(n int, wg sync.WaitGroup, mu sync.Mutex, suma *int) {
	wg.Add(1)
	defer wg.Done()
	mu.Lock()
	*suma += n
	mu.Unlock()
}

func main() {
	var wg sync.WaitGroup
	var mu sync.Mutex
	suma := 0
	for _, n := range []int{1, 2, 3} {
		go trabajar(n, wg, mu, &suma)
	}
	wg.Wait()
	fmt.Printf("Suma: %d\n", suma)
}
```
   - **expectedOutput**: `Suma: 6`
   - **Validación**: `mustContain: ["wg *sync.WaitGroup", "mu *sync.Mutex", "wg.Add(1)"]`.
   - **hint**: Cambia los parámetros a `wg *sync.WaitGroup, mu *sync.Mutex`, quita `wg.Add(1)` de dentro de `trabajar` y ponlo antes de `go trabajar(n, &wg, &mu, &suma)`.

4. **`go-u7-l1-ex4` — Procesador concurrente de etiquetas con salida ordenada** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Combinar `WaitGroup`, `Mutex`, transformación concurrente y `slices.Sort` para garantizar determinismo.
   - **Enunciado**: Dada `entrada := []string{"redis", "api", "sql"}`, procesa cada elemento en una goroutine poniéndolo en mayúsculas con `strings.ToUpper` y añadiéndolo a `salida` bajo `sync.Mutex`. Tras `wg.Wait()`, ordena `salida` con `slices.Sort` e imprime `Salida: [API REDIS SQL]`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
	"strings"
	"sync"
)

func main() {
	entrada := []string{"redis", "api", "sql"}
	var wg sync.WaitGroup
	var mu sync.Mutex
	salida := make([]string, 0, len(entrada))

	// Lanza una goroutine por elemento, sincroniza con wg y mu, ordena con slices.Sort
	_ = strings.ToUpper
	_ = slices.Sort[[]string, string]
	_ = salida
}
```
   - **expectedOutput**: `Salida: [API REDIS SQL]`
   - **Validación**: `mustContain: ["wg.Add(1)", "defer wg.Done()", "mu.Lock()", "slices.Sort(salida)"]`.
   - **hint**: Dentro de cada goroutine haz `upper := strings.ToUpper(s)`, bloquea `mu`, haz `salida = append(salida, upper)` y desbloquea; fuera de `wg.Wait()` llama `slices.Sort(salida)`.

---

#### Lección U7-L02: Canales (`chan`), búferes, `close`, `range`, `select` y *worker pool* acotado

- **Código**: `U7-L02`
- **Título**: Canales (`chan`), búferes, `close`, `range`, `select` y *worker pool* acotado
- **xpReward**: 45
- **Duración estimada**: 30 min
- **Prerequisito**: `U7-L01`

**Objetivo pedagógico**:
Comunicar goroutines mediante canales sin búfer y con búfer (`make(chan T, cap)`), cerrar canales correctamente desde el emisor (`close`), consumirlos con `for v := range ch`, multiplexar con `select` de forma determinista e implementar un *worker pool* acotado.

**Contexto práctico**:
El lema de Go dice: *"No te comuniques compartiendo memoria; comparte memoria comunicándote"*. Los canales permiten construir colas de trabajo con concurrencia acotada (*worker pools*) que evitan saturar la CPU o la memoria cuando llegan miles de tareas.

**Teoría detallada**:
Un canal `chan T` es un conducto tipado para enviar (`ch <- valor`) y recibir (`v := <-ch`) datos entre goroutines:
- **Canal sin búfer** (`make(chan int)`): el envío y la recepción se sincronizan bloqueándose mutuamente hasta que ambos lados estén listos.
- **Canal con búfer** (`make(chan int, 3)`): permite enviar hasta `3` elementos sin bloquear mientras haya espacio libre.
- **Cierre e iteración**: únicamente el **emisor** debe llamar `close(ch)` cuando no enviará más datos. El receptor puede iterar cómodamente con `for v := range ch`, bucle que termina automáticamente al vaciarse y cerrarse el canal.

La sentencia `select` espera múltiples operaciones de canal a la vez; si incluyes `default:`, el `select` se vuelve no bloqueante. Para mantener salidas 100 % deterministas, diseña cada `select` de modo que solo un caso esté listo en ese instante (o usa `default` para vaciar/comprobar disponibilidad inmediata).

En un **worker pool acotado**, creas un canal `trabajos` y otro `resultados`, lanzas un número fijo de trabajadores (por ejemplo `2` o `3` goroutines con `WaitGroup`), envías las tareas a `trabajos` y cierras `trabajos`; cuando los trabajadores terminan (`wg.Wait()`), cierras `resultados` y agregas o ordenas la respuesta final.

**Comparación / Errores comunes**:
- **Enviar a un canal cerrado vs leer de un canal cerrado**: enviar a un canal cerrado provoca un **`panic`**; leer de un canal cerrado devuelve inmediatamente el valor cero del tipo y `ok == false` (`v, ok := <-ch`).
- **Error común**: olvidar `close(trabajos)` antes de esperar a los trabajadores que hacen `for job := range trabajos`, provocando un *deadlock* permanente.
- **Error común**: lanzar una goroutine por cada elemento de una lista gigante sin acotar el número de trabajadores.

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Cola de entrada**: `trabajos <- 10` deposita tareas en el canal con búfer y `close(trabajos)` marca el fin de envíos.
2. **Paso 2 — Trabajadores fijos**: `2` goroutines consumen `for t := range trabajos` en paralelo sin exceder el límite de concurrencia.
3. **Paso 3 — Canal de salida**: Cada trabajador envía su cálculo a `resultados <- t * 2`; al cerrar `wg.Wait()`, el coordinador cierra `resultados`.
4. **Paso 4 — Agregación determinista**: `main()` recolecta `resultados` con `range`, ordena o suma los valores e imprime un resultado único invariable.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Canal con búfer, `close`, `range` y `select` determinista*
```go
package main

import "fmt"

func main() {
	ch := make(chan string, 2)
	ch <- "alfa"
	ch <- "beta"
	close(ch)

	for msg := range ch {
		fmt.Println("Recibido:", msg)
	}

	vacio := make(chan int)
	select {
	case n := <-vacio:
		fmt.Println("Numero:", n)
	default:
		fmt.Println("Canal vacio sin bloqueo")
	}
}
```
- `expectedOutput`:
```text
Recibido: alfa
Recibido: beta
Canal vacio sin bloqueo
```

2. *Patrón worker pool acotado con 2 trabajadores y suma determinista*
```go
package main

import (
	"fmt"
	"sync"
)

func main() {
	entradas := []int{1, 2, 3, 4, 5}
	trabajos := make(chan int, len(entradas))
	resultados := make(chan int, len(entradas))

	var wg sync.WaitGroup
	for w := 0; w < 2; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for n := range trabajos {
				resultados <- n * n
			}
		}()
	}

	for _, x := range entradas {
		trabajos <- x
	}
	close(trabajos)

	wg.Wait()
	close(resultados)

	suma := 0
	for r := range resultados {
		suma += r
	}
	fmt.Println("Suma de cuadrados:", suma)
}
```
- `expectedOutput`:
```text
Suma de cuadrados: 55
```

**Ejercicios prácticos**:

1. **`go-u7-l2-ex1` — Canal sin búfer entre goroutine y `main`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Enviar y recibir un valor mediante un canal sin búfer `make(chan string)`.
   - **Enunciado**: Crea `ch := make(chan string)`. Lanza una goroutine que envíe `"listo"` por `ch`. En `main`, recibe el valor e imprime `Estado: listo`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	ch := make(chan string)
	// Lanza goroutine enviando "listo" y recíbelo en main
}
```
   - **expectedOutput**: `Estado: listo`
   - **Validación**: `mustContain: ["make(chan string)", "ch <- \"listo\"", "<-ch"]`.
   - **hint**: `go func() { ch <- "listo" }()` y luego `msg := <-ch`.

2. **`go-u7-l2-ex2` — Productor con `close` y consumidor con `range`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Cerrar un canal desde el productor y recorrerlo con `for v := range ch`.
   - **Enunciado**: Lanza una goroutine que envíe los números `2, 4, 6, 8` por `ch := make(chan int, 4)` y luego llame `close(ch)`. En `main`, súmalos usando `for v := range ch` e imprime `Suma canal: 20`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	ch := make(chan int, 4)
	// Envía 2, 4, 6, 8, cierra ch y suma con range
}
```
   - **expectedOutput**: `Suma canal: 20`
   - **Validación**: `mustContain: ["close(ch)", "for v := range ch"]`.
   - **hint**: Dentro de la goroutine envía los cuatro valores y termina con `close(ch)`; en `main` suma dentro de `for v := range ch`.

3. **`go-u7-l2-ex3` — Reparar *deadlock* por canal sin cerrar y `select` sin `default`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Identificar un bloqueo por canal no cerrado en `range` y agregar rama `default` en `select`.
   - **Enunciado**: Este programa se bloquea en `for n := range cola` porque nadie cierra `cola`, y en `select` sobre `avisos` porque no tiene `default`. Corrígelo cerrando `cola` tras enviar `10` y `20`, y añadiendo `default:` en el `select` para imprimir `Suma=30 | SinAvisos=true`.
   - **initialCode**:
```go
package main

import "fmt"

func main() {
	cola := make(chan int, 2)
	cola <- 10
	cola <- 20

	suma := 0
	for n := range cola {
		suma += n
	}

	avisos := make(chan string)
	sinAvisos := false
	select {
	case <-avisos:
		sinAvisos = false
	}
	fmt.Printf("Suma=%d | SinAvisos=%t\n", suma, sinAvisos)
}
```
   - **expectedOutput**: `Suma=30 | SinAvisos=true`
   - **Validación**: `mustContain: ["close(cola)", "default:"]`.
   - **hint**: Llama `close(cola)` después de `cola <- 20` y añade `default: sinAvisos = true` dentro del `select`.

4. **`go-u7-l2-ex4` — *Worker pool* acotado con salida ordenada** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Implementar un *worker pool* de 2 goroutines con canales de entrada/salida, `WaitGroup` y `slices.Sort`.
   - **Enunciado**: Procesa `nums := []int{4, 1, 3, 2}` usando un *worker pool* de `2` trabajadores que multipliquen cada número por `10` y lo envíen al canal `resultados`. Espera con `wg.Wait()`, cierra `resultados`, recolecta en un slice, ordénalo con `slices.Sort` e imprime `Resultados: [10 20 30 40]`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
	"sync"
)

func main() {
	nums := []int{4, 1, 3, 2}
	trabajos := make(chan int, len(nums))
	resultados := make(chan int, len(nums))
	var wg sync.WaitGroup

	// Lanza 2 workers, envía nums, cierra trabajos, espera wg, cierra resultados y ordena
	_ = wg
	_ = slices.Sort[[]int, int]
	_ = trabajos
	_ = resultados
}
```
   - **expectedOutput**: `Resultados: [10 20 30 40]`
   - **Validación**: `mustContain: ["close(trabajos)", "wg.Wait()", "close(resultados)", "slices.Sort("]`.
   - **hint**: Lanza 2 goroutines que hagan `for n := range trabajos { resultados <- n * 10 }`; tras `wg.Wait()` y `close(resultados)`, lee con `range` a un slice y ordénalo con `slices.Sort`.

---

#### Lección U7-L03: `context.WithTimeout`, pruebas deterministas en `main()` y mini-pipeline final

- **Código**: `U7-L03`
- **Título**: `context.WithTimeout`, pruebas deterministas en `main()` y mini-pipeline final
- **xpReward**: 50
- **Duración estimada**: 35 min
- **Prerequisito**: `U7-L02`

**Objetivo pedagógico**:
Propagar cancelaciones y tiempos límite mediante `context.WithCancel` y `context.WithTimeout`, comprender el modelo estándar de pruebas de Go (`testing.T` / `go test` con pruebas orientadas a tablas) y verificar un mini-pipeline final mediante funciones de prueba deterministas invocadas desde `main()`.

**Contexto práctico**:
Ninguna operación concurrente en producción debe quedar colgada indefinidamente: `context.Context` es el estándar de Go para cancelar goroutines cuando vence un plazo o se aborta una petición. Al mismo tiempo, las pruebas automatizadas basadas en tablas (*table-driven tests*) garantizan que toda refactorización mantenga el comportamiento esperado.

**Teoría detallada**:
El paquete `"context"` permite propagar cancelación y plazos límite en cascada:
- `ctx, cancel := context.WithCancel(context.Background())`: cancela manualmente llamando `cancel()`.
- `ctx, cancel := context.WithTimeout(context.Background(), 5*time.Millisecond)`: cancela automáticamente al cumplirse el plazo (y **siempre** debes escribir `defer cancel()` justo debajo para no filtrar temporizadores).
Dentro de una goroutine vigilada, escuchas el canal `<-ctx.Done()` dentro de un `select` y consultas la razón en `ctx.Err()` (`context.Canceled` o `context.DeadlineExceeded`).

Respecto a las pruebas automatizadas, en un proyecto multiarchivo con `go test ./...` las pruebas viven en archivos `*_test.go` como funciones `func TestSuma(t *testing.T)` usando el patrón idiomático de **pruebas orientadas a tablas** (*table-driven tests*: un slice de casos `{nombre, entrada, esperado}` recorridos en un bucle). Como el entorno de ejecución de CodeNexus compila un único `main.go`, aplicaremos exactamente esa estructura tabular y aserciones explícitas dentro de funciones verificadoras invocadas desde `main()`, manteniendo salidas 100 % deterministas.

**Comparación / Errores comunes**:
- **`context.WithCancel` vs `context.WithTimeout`**: `WithCancel` requiere llamada explícita a `cancel()`; `WithTimeout` cancela automáticamente tras la duración indicada (además de permitir cancelación temprana con `defer cancel()`).
- **Error común**: olvidar `defer cancel()` tras `context.WithTimeout`, manteniendo vivo el temporizador interno hasta que venza el plazo completo.
- **Error común**: dejar goroutines bloqueadas enviando a un canal sin escuchar `<-ctx.Done()` en un `select` (fuga de goroutines).

**Visualización interactiva (`ConceptVisualizer`)**:
1. **Paso 1 — Creación de contexto**: `ctx, cancel := context.WithTimeout(...)` crea el árbol de cancelación con `defer cancel()`.
2. **Paso 2 — Escucha cooperativa**: La goroutine espera en `select { case <-ctx.Done(): ... }` para abortar limpiamente sin fugas.
3. **Paso 3 — Tabla de pruebas**: Un `[]struct{ entrada string; esperado int }` agrupa casos normales y límites en un único bucle verificador.
4. **Paso 4 — Pipeline integrado**: Entrada -> Validación/Conversión -> Workers concurrentes con contexto -> Agregación ordenada -> Verificación determinista.

**Ejemplos ejecutables (`RunnableExample`)**:

1. *Cancelación cooperativa con `context.WithCancel` y `context.WithTimeout`*
```go
package main

import (
	"context"
	"fmt"
	"time"
)

func esperarContexto(ctx context.Context) error {
	<-ctx.Done()
	return ctx.Err()
}

func main() {
	ctx1, cancel1 := context.WithCancel(context.Background())
	cancel1()
	fmt.Println("Cancel manual:", esperarContexto(ctx1))

	ctx2, cancel2 := context.WithTimeout(context.Background(), 5*time.Millisecond)
	defer cancel2()
	fmt.Println("Timeout:", esperarContexto(ctx2))
}
```
- `expectedOutput`:
```text
Cancel manual: context canceled
Timeout: context deadline exceeded
```

2. *Pruebas orientadas a tablas ejecutadas de forma determinista desde `main()`*
```go
package main

import "fmt"

func clasificarScore(n int) string {
	if n >= 70 {
		return "APROBADO"
	}
	return "PENDIENTE"
}

func probarClasificarScore() bool {
	casos := []struct {
		nombre   string
		entrada  int
		esperado string
	}{
		{nombre: "bajo", entrada: 40, esperado: "PENDIENTE"},
		{nombre: "limite", entrada: 70, esperado: "APROBADO"},
		{nombre: "alto", entrada: 95, esperado: "APROBADO"},
	}

	for _, c := range casos {
		obtenido := clasificarScore(c.entrada)
		if obtenido != c.esperado {
			fmt.Printf("FAIL %s: esperado=%s obtenido=%s\n", c.nombre, c.esperado, obtenido)
			return false
		}
	}
	return true
}

func main() {
	fmt.Println("Suite table-driven OK:", probarClasificarScore())
}
```
- `expectedOutput`:
```text
Suite table-driven OK: true
```

**Ejercicios prácticos**:

1. **`go-u7-l3-ex1` — Cancelación explícita con `context.WithCancel`** (`Nivel 1/4 — Calentamiento guiado`)
   - **Habilidad evaluada**: Usar `context.WithCancel`, `cancel()` y `<-ctx.Done()` en una goroutine.
   - **Enunciado**: Crea `ctx, cancel := context.WithCancel(context.Background())` y `defer cancel()`. Lanza una goroutine que espere `<-ctx.Done()` y envíe `"cancelado"` por un canal `listo := make(chan string, 1)`. Llama `cancel()` en `main`, recibe de `listo` e imprime `Estado=cancelado | Err=context canceled`.
   - **initialCode**:
```go
package main

import (
	"context"
	"fmt"
)

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	listo := make(chan string, 1)
	// Lanza goroutine esperando <-ctx.Done(), llama cancel() y lee listo
}
```
   - **expectedOutput**: `Estado=cancelado | Err=context canceled`
   - **Validación**: `mustContain: ["context.WithCancel", "defer cancel()", "<-ctx.Done()", "ctx.Err()"]`.
   - **hint**: En la goroutine escribe `<-ctx.Done(); listo <- "cancelado"`. Luego en `main` llama `cancel()`, lee `estado := <-listo` e imprime junto a `ctx.Err()`.

2. **`go-u7-l3-ex2` — Plazo límite con `context.WithTimeout`** (`Nivel 2/4 — Aplicación directa`)
   - **Habilidad evaluada**: Configurar `context.WithTimeout` con `defer cancel()` y comprobar `errors.Is(err, context.DeadlineExceeded)`.
   - **Enunciado**: Crea `ctx, cancel := context.WithTimeout(context.Background(), 5*time.Millisecond)` y `defer cancel()`. Espera `<-ctx.Done()` y verifica `errors.Is(ctx.Err(), context.DeadlineExceeded)`. Imprime `Expirado=true`.
   - **initialCode**:
```go
package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

func main() {
	// Crea ctx con timeout de 5ms, espera <-ctx.Done() y verifica errors.Is
}
```
   - **expectedOutput**: `Expirado=true`
   - **Validación**: `mustContain: ["context.WithTimeout(", "defer cancel()", "<-ctx.Done()", "errors.Is(ctx.Err(), context.DeadlineExceeded)"]`.
   - **hint**: Tras esperar `<-ctx.Done()`, imprime `fmt.Printf("Expirado=%t\n", errors.Is(ctx.Err(), context.DeadlineExceeded))`.

3. **`go-u7-l3-ex3` — Reparar prueba orientada a tablas y fuga de `cancel`** (`Nivel 3/4 — Variación, caso límite o depuración`)
   - **Habilidad evaluada**: Detectar un caso borde erróneo en una tabla de pruebas y asegurar `defer cancel()`.
   - **Enunciado**: La función `esMayorEdad` debe devolver `true` para `>= 18`, pero usa `>` estricto haciendo fallar el caso borde `18`, y además falta `defer cancel()` en el contexto auxiliar. Corrígelo para imprimir `Casos pasados: 3/3`.
   - **initialCode**:
```go
package main

import (
	"context"
	"fmt"
)

func esMayorEdad(edad int) bool {
	return edad > 18
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	_ = ctx
	_ = cancel

	casos := []struct {
		edad int
		ok   bool
	}{
		{17, false},
		{18, true},
		{25, true},
	}

	pasados := 0
	for _, c := range casos {
		if esMayorEdad(c.edad) == c.ok {
			pasados++
		}
	}
	fmt.Printf("Casos pasados: %d/%d\n", pasados, len(casos))
}
```
   - **expectedOutput**: `Casos pasados: 3/3`
   - **Validación**: `mustContain: ["edad >= 18", "defer cancel()"]`.
   - **hint**: Cambia `edad > 18` a `edad >= 18` y añade `defer cancel()` tras crear `ctx`.

4. **`go-u7-l3-ex4` — Mini-pipeline final concurrente con verificación determinista** (`Nivel 4/4 — Mini-integrador accesible`)
   - **Habilidad evaluada**: Integrar `context.Context`, worker pool acotado con canales/`WaitGroup`, `slices.Sort` y suite de verificación tipo `table-driven` desde `main()`.
   - **Enunciado**: Implementa `procesarBatch(ctx context.Context, entradas []int) ([]int, error)`: si `ctx.Err() != nil` devuelve `nil, ctx.Err()`; en caso contrario usa 2 workers (con `trabajos`, `resultados` y `WaitGroup`) que devuelvan cada número multiplicado por `3` siempre que `ctx.Err() == nil`, recolecta los resultados, ordénalos con `slices.Sort` y devuélvelos. Luego implementa `probarBatch() bool` que verifique `[]int{3, 1, 2}` -> `[3 6 9]` y un contexto ya cancelado devolviendo error (`context.Canceled`). Imprime `Batch=[3 6 9] | SuiteOK=true`.
   - **initialCode**:
```go
package main

import (
	"context"
	"errors"
	"fmt"
	"slices"
	"sync"
)

// Implementa procesarBatch y probarBatch

func main() {
	out, err := procesarBatch(context.Background(), []int{3, 1, 2})
	if err != nil {
		fmt.Println("Error:", err)
		return
	}
	fmt.Printf("Batch=%v | SuiteOK=%t\n", out, probarBatch())
}
```
   - **expectedOutput**: `Batch=[3 6 9] | SuiteOK=true`
   - **Validación**: `mustContain: ["context.Context", "sync.WaitGroup", "slices.Sort(", "errors.Is(", "slices.Equal("]`.
   - **hint**: En `probarBatch()` comprueba `slices.Equal(res, []int{3, 6, 9})` para el caso normal y crea `ctx, cancel := context.WithCancel(context.Background()); cancel()` verificando `errors.Is(err, context.Canceled)`.

---

#### Examen de la Unidad 7: Concurrencia, sincronización y pruebas en Go

- **ID del examen**: `go-u7-exam`
- **Título**: Examen de la Unidad 7: Concurrencia, sincronización y pruebas en Go (`concurrencia-y-pruebas-go`)
- **passingScore**: 70
- **xpReward**: 60
- **Prerequisito**: `U7-L03`

##### Parte 1 — Teoría

1. **`go-u7-q1`** *(Tema: Uso correcto de `sync.WaitGroup`)*
   - **Enunciado**: ¿Por qué debes llamar a `wg.Add(1)` **antes** de ejecutar `go worker(&wg)` y nunca dentro de `worker`?
   - **Opciones**:
     - `A`: Porque `wg.Add` no compila dentro de una goroutine.
     - `B`: Porque si `wg.Add(1)` está dentro de la goroutine, `wg.Wait()` en `main` puede ejecutarse antes de que el contador suba de `0` y salir prematuramente.
     - `C`: Porque `wg.Done()` solo funciona si `Add` se llamó en `package init`.
     - `D`: Porque `wg.Add(1)` bloquea el programa si se llama dentro de una función anónima.
   - **Respuesta correcta**: `B`
   - **Explicación**: Planificar una goroutine no garantiza ejecución inmediata; llamar `wg.Add(1)` antes de `go` elimina la condición de carrera con `wg.Wait()`.

2. **`go-u7-q2`** *(Tema: Copia accidental de `sync.Mutex`)*
   - **Enunciado**: ¿Qué regla debes respetar al pasar un `sync.Mutex` o `sync.WaitGroup` a una función auxiliar?
   - **Opciones**:
     - `A`: Pasarlo siempre por valor para que cada función tenga su propio candado.
     - `B`: Pasarlo siempre por puntero (`*sync.Mutex`, `*sync.WaitGroup`) para compartir la misma instancia sincronizada.
     - `C`: Declararlo como constante `const`.
     - `D`: Enviarlo por un canal sin búfer antes de cada `Lock()`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Copiar un `sync.Mutex` o `sync.WaitGroup` duplica su estado interno y rompe por completo la sincronización; siempre deben pasarse por puntero.

3. **`go-u7-q3`** *(Tema: Cierre de canales)*
   - **Enunciado**: ¿Qué sucede en Go si una goroutine intenta enviar un dato (`ch <- 5`) a un canal que ya fue cerrado con `close(ch)`?
   - **Opciones**:
     - `A`: El envío se ignora silenciosamente.
     - `B`: La goroutine queda dormida para siempre (*deadlock*).
     - `C`: El programa entra en *panic* en tiempo de ejecución (`send on closed channel`).
     - `D`: El canal se reabre automáticamente.
   - **Respuesta correcta**: `C`
   - **Explicación**: Solo el emisor debe cerrar un canal cuando no enviará más datos; escribir en un canal cerrado dispara siempre un *panic*.

4. **`go-u7-q4`** *(Tema: Determinismo con mapas y concurrencia)*
   - **Enunciado**: Si varios trabajadores envían resultados numéricos parciales a un canal `res` y necesitas imprimir la lista completa en un orden 100 % reproducible, ¿qué debes hacer tras recolectarlos?
   - **Opciones**:
     - `A`: Ordenar el slice recolectado con `slices.Sort(resultados)` antes de imprimirlo.
     - `B`: Aumentar el búfer del canal a `1000`.
     - `C`: Quitar `wg.Wait()` para que impriman más rápido.
     - `D`: Usar `fmt.Print` directamente dentro de cada goroutine.
   - **Respuesta correcta**: `A`
   - **Explicación**: El orden en que las goroutines terminan puede variar según la planificación del *runtime*; ordenar el resultado agregado con `slices.Sort` garantiza determinismo absoluto.

5. **`go-u7-q5`** *(Tema: Ciclo de vida de `context.WithTimeout`)*
   - **Enunciado**: ¿Por qué es buena práctica escribir `defer cancel()` inmediatamente después de `ctx, cancel := context.WithTimeout(...)`?
   - **Opciones**:
     - `A`: Porque sin `defer cancel()` el código no compila.
     - `B`: Porque `WithTimeout` no inicia el reloj hasta que se llama a `cancel()`.
     - `C`: Para liberar los recursos del temporizador interno si la operación termina antes de vencer el plazo.
     - `D`: Para convertir `DeadlineExceeded` en `nil`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Si la operación concluye antes del timeout, invocar `cancel()` mediante `defer` libera de inmediato el temporizador asociado en el *runtime*.

6. **`go-u7-q6`** *(Tema: Pruebas en Go)*
   - **Enunciado**: ¿Cómo se denomina el patrón idiomático en Go donde una función de prueba recorre un slice de casos `{entrada, esperado}` dentro de un `for`?
   - **Opciones**:
     - `A`: Singleton testing.
     - `B`: Reflection mocking.
     - `C`: Inheritance testing.
     - `D`: Pruebas orientadas a tablas (*table-driven tests*).
   - **Respuesta correcta**: `D`
   - **Explicación**: Las *table-driven tests* concentran múltiples entradas y casos borde en una tabla estructurada reutilizando la misma lógica de aserción.

##### Parte 2 — Práctica

1. **`go-u7-p1` — Registro concurrente protegido por `Mutex` y ordenado por clave**
   - **Habilidad evaluada**: Combinar `WaitGroup`, `Mutex`, `map[string]int` y `slices.Sort` para salida 100 % determinista.
   - **Enunciado**: Dado `eventos := []string{"auth", "db", "auth", "api", "db", "auth"}`, lanza una goroutine por cada evento para incrementar su conteo en `conteo := make(map[string]int)` protegido con `sync.Mutex` y sincronizado con `sync.WaitGroup`. Tras `wg.Wait()`, ordena las claves con `slices.Sort` e imprime `api=1 auth=3 db=2` en una sola línea (o separada por espacios). Imprime exactamente `api=1 auth=3 db=2`.
   - **initialCode**:
```go
package main

import (
	"fmt"
	"slices"
	"strings"
	"sync"
)

func main() {
	eventos := []string{"auth", "db", "auth", "api", "db", "auth"}
	conteo := make(map[string]int)
	var wg sync.WaitGroup
	var mu sync.Mutex

	// Lanza goroutines protegidas por mu y wg, ordena claves con slices.Sort e imprime
	_ = strings.Join
	_ = slices.Sort[[]string, string]
	_ = conteo
	_ = wg
	_ = mu
}
```
   - **expectedOutput**: `api=1 auth=3 db=2`
   - **Validación**: `mustContain: ["wg.Add(1)", "defer wg.Done()", "mu.Lock()", "slices.Sort("]`.
   - **hint**: Arma `partes := make([]string, 0, len(claves))` tras ordenar `claves` con `slices.Sort(claves)`, añade `fmt.Sprintf("%s=%d", k, conteo[k])` y une con `strings.Join(partes, " ")`.

2. **`go-u7-p2` — *Worker pool* con `context.WithTimeout` y agregación de resultados**
   - **Habilidad evaluada**: Integrar `context.WithTimeout`, canales `trabajos`/`resultados`, `WaitGroup` y verificación de `errors.Is`.
   - **Enunciado**: Implementa un flujo con 2 workers sobre `datos := []int{5, 10, 15}` que sumen `1` a cada elemento usando canales `trabajos` y `resultados` cerrados adecuadamente. Además verifica aparte un `ctx, cancel := context.WithTimeout(context.Background(), 5*time.Millisecond); defer cancel(); <-ctx.Done()` comprobando `errors.Is(ctx.Err(), context.DeadlineExceeded)`. Imprime `Suma=33 | TimeoutOK=true`.
   - **initialCode**:
```go
package main

import (
	"context"
	"errors"
	"fmt"
	"sync"
	"time"
)

func main() {
	datos := []int{5, 10, 15}
	trabajos := make(chan int, len(datos))
	resultados := make(chan int, len(datos))
	var wg sync.WaitGroup

	// Ejecuta worker pool (n+1), suma resultados y verifica timeout determinista
	_ = context.WithTimeout
	_ = errors.Is
	_ = time.Millisecond
	_ = trabajos
	_ = resultados
	_ = wg
}
```
   - **expectedOutput**: `Suma=33 | TimeoutOK=true`
   - **Validación**: `mustContain: ["close(trabajos)", "wg.Wait()", "close(resultados)", "context.WithTimeout(", "context.DeadlineExceeded"]`.
   - **hint**: Cada worker hace `for n := range trabajos { resultados <- n + 1 }`; tras `wg.Wait()` y `close(resultados)`, suma en `for r := range resultados`.

3. **`go-u7-p3` — Suite final integradora: JSON + Genéricos + Pruebas en `main()`**
   - **Habilidad evaluada**: Integrar serialización JSON, función genérica `cmp.Ordered`, `slices.Equal` y suite *table-driven* determinista en `main()`.
   - **Enunciado**: Define `TareaJSON struct { Nombre string \`json:"nombre"\`; Prioridad int \`json:"prioridad"\` }`, la función genérica `OrdenarCopia[T cmp.Ordered](s []T) []T` (que clone `s` con `slices.Clone` y ordene con `slices.Sort`), y `probarTodo() bool` que verifique: 1) `OrdenarCopia([]int{3, 1, 2})` equivale a `[]int{1, 2, 3}` con `slices.Equal`; 2) `json.Unmarshal` sobre `[]byte(`{"nombre":"deploy","prioridad":1}`)` produce `Nombre == "deploy"` y `Prioridad == 1`. En `main`, imprime `SuiteFinal=OK (true)`.
   - **initialCode**:
```go
package main

import (
	"cmp"
	"encoding/json"
	"fmt"
	"slices"
)

// Define TareaJSON, OrdenarCopia[T cmp.Ordered] y probarTodo() bool

func main() {
	fmt.Printf("SuiteFinal=OK (%t)\n", probarTodo())
}
```
   - **expectedOutput**: `SuiteFinal=OK (true)`
   - **Validación**: `mustContain: ["cmp.Ordered", "slices.Clone(", "slices.Sort(", "json.Unmarshal(", "slices.Equal("]`.
   - **hint**: En `OrdenarCopia`, haz `c := slices.Clone(s); slices.Sort(c); return c`; en `probarTodo()` devuelve `true` solo si ambas verificaciones pasan.

---

## 4. Checklist de compatibilidad de entorno y validación

### Verificación técnica frente al sandbox de Go en CodeNexus

| Requisito técnico | Estado / Regla aplicada en este currículo |
| --- | --- |
| **Compilación en archivo único `main.go` (Go 1.23+)** | Las 26 lecciones, 52 `RunnableExample`, 104 ejercicios prácticos, 39 preguntas teóricas y 16 retos prácticos de examen están diseñados para compilar en un único `package main` (`main.go`) con `CGO_ENABLED=0`, `GOMAXPROCS=1` y `GOCACHE=/tmp/go-cache`. |
| **Exclusivamente biblioteca estándar** | Cero dependencias externas (`go.mod` de red prohibido); todo el curso usa exclusivamente paquetes estándar de Go 1.23+ (`fmt`, `strings`, `strconv`, `slices`, `unicode/utf8`, `bytes`, `io`, `errors`, `cmp`, `os`, `bufio`, `path/filepath`, `encoding/json`, `regexp`, `sync`, `context`, `time`). |
| **Cero `fmt.Scan` y cero red** | Ningún ejemplo, ejercicio o examen solicita entrada interactiva por `stdin` ni realiza conexiones de red; la E/S de archivos en `U6-L02` y Examen 6 opera únicamente sobre rutas relativas con `filepath.Join` dentro del directorio temporal de trabajo. |
| **Determinismo total en mapas y `stdout`** | En `U3-L03`, `U6-L01`, `U7-L01`, `U7-L03` y exámenes asociados nunca se itera un `map` directamente para imprimir: siempre se extraen las claves y se ordenan con `slices.Sort(claves)` antes de emitir salida. |
| **Concurrencia determinista sin condiciones de carrera** | En toda la Unidad 7 y Examen 7 las goroutines esperan finalización con `sync.WaitGroup` o canales cerrados, protegen memoria compartida con `sync.Mutex`, evitan `select` ambiguos y agregan/ordenan resultados (`slices.Sort` o sumas) antes de imprimir. |
| **Pruebas compatibles con `main()`** | En `U7-L03` y Examen 7 se explica el flujo estándar `testing.T` / `go test ./...` en la teoría y se ejecutan suites *table-driven* deterministas directamente desde `main()`. |
| **Integridad curricular y conteos exactos** | 7 unidades progresivas · 26 lecciones (`865 XP`) · 7 exámenes (`420 XP`) · `1 285 XP` totales · 4 ejercicios escalonados (`1/4`..`4/4`) por lección sin duplicados · 0 palabras prohibidas sobre acreditaciones externas. |
