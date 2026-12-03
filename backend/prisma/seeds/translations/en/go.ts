import type { CurriculumTranslationSeed, LanguageSeed } from '../../types';
import { unit1 } from '../../go/unit-1';
import { unit2 } from '../../go/unit-2';
import { unit3 } from '../../go/unit-3';
import { unit4 } from '../../go/unit-4';
import { unit5 } from '../../go/unit-5';
import { unit6 } from '../../go/unit-6';
import { unit7 } from '../../go/unit-7';

const starterLessons = [
  { sourceTitle: 'Anatomía de `package main`, `import "fmt"` y `fmt.Println` / `fmt.Printf`', title: 'Anatomy of `package main`, `import "fmt"`, and `fmt.Println` / `fmt.Printf`', theory: 'An executable Go program uses `package main`, imports the packages it needs, and starts in `func main()`. `fmt.Println` separates arguments with spaces and adds a newline; `fmt.Printf` uses format verbs.', instructions: 'Review the required program structure and compare `fmt.Println` with `fmt.Printf`.' },
  { sourceTitle: 'Variables (`var`, `:=`), valores cero y constantes (`const`, `iota`)', title: 'Variables (`var`, `:=`), zero values, and constants (`const`, `iota`)', theory: 'Use `var` or the short declaration `:=` for variables inside functions. Uninitialized variables receive their type’s zero value. Constants use `const`, and `iota` can generate consecutive constant values.', instructions: 'Declare the requested variables and constants, then display their values.' },
  { sourceTitle: 'Tipos básicos (`int`, `float64`, `bool`, `string` UTF-8, `rune`) y conversiones explícitas', title: 'Basic types (`int`, `float64`, `bool`, UTF-8 `string`, `rune`), and explicit conversions', theory: 'Go has distinct types including `int`, `float64`, `bool`, and `string`. Convert explicitly between numeric types. A `rune` represents a Unicode code point, while a string is UTF-8 encoded.', instructions: 'Use the requested basic types and explicit conversions to produce the expected result.' },
  { sourceTitle: 'Operadores, alcance y utilidades de texto del paquete `strings`', title: 'Operators, scope, and text utilities from the `strings` package', theory: 'Operators combine values, and comparisons produce booleans. Variables declared in a block have that block’s scope. The standard `strings` package provides helpers for common text transformations and checks.', instructions: 'Complete the expression and use the appropriate `strings` helper to produce the requested output.' },
  { sourceTitle: 'Condicionales `if` con sentencia corta y `switch` moderno', title: '`if` conditionals with short statements and modern `switch`', theory: 'A Go `if` can include a short initialization statement whose scope is limited to the conditional. `switch` selects a matching case and does not fall through by default.', instructions: 'Complete the conditional branches so each input produces the requested result.' },
];

const unitTranslations: Record<string, { title: string; description: string }> = {
  'primeros-pasos-go': { title: 'Getting started with Go', description: 'Build a foundation in Go, then progress toward idiomatic and deterministic programs.' },
  'control-de-flujo-y-funciones': { title: 'Control flow and functions', description: 'Use loops, functions, and explicit control flow to organize Go programs.' },
  'colecciones-en-go': { title: 'Collections and strings', description: 'Work with arrays, slices, maps, and UTF-8 text.' },
  'structs-punteros-y-metodos': { title: 'Structs, pointers, and methods', description: 'Model data with structs, pointers, and methods.' },
  'interfaces-y-errores': { title: 'Interfaces and errors', description: 'Compose behavior with interfaces and handle errors explicitly.' },
  'genericos-y-stdlib': { title: 'Generics and the standard library', description: 'Use generic functions and useful standard library packages.' },
  'concurrencia-y-pruebas-go': { title: 'Concurrency and testing', description: 'Coordinate concurrent work and verify behavior with tests.' },
};

const sectionSeeds = [unit1, unit2, unit3, unit4, unit5, unit6, unit7] as unknown as LanguageSeed['sections'];
const laterCopies = [
{
      sourceTitle: "El bucle único `for` (clásico, condición, infinito y `range`)",
      title: "Go's single `for` loop: classic, condition, infinite, and `range` forms",
      theory: "Go uses `for` for counted loops, condition-based loops, and loops that run until an explicit `break`. A `range` clause iterates over arrays, slices, maps, strings, and channels. Its index and value are declared per iteration; use `_` for a value you do not need. Update loop state on every path so the loop can finish.",
      instructions: "Use the requested `for` form to process the provided values and print the expected result.",
    },
    {
      sourceTitle: "Funciones, múltiples retornos y parámetros variádicos (`...int`)",
      title: "Functions, multiple return values, and variadic parameters (`...int`)",
      theory: "A function signature declares parameter and return types. Go functions can return several values, often pairing a result with a status or error. A variadic parameter such as `...int` receives zero or more integers as a slice; pass an existing slice with `...` to expand it into arguments.",
      instructions: "Define the requested function, return the required values, and call it with the provided arguments.",
    },
    {
      sourceTitle: "`defer` (orden LIFO) y funciones anónimas / closures",
      title: "`defer` (LIFO order), anonymous functions, and closures",
      theory: "A deferred call runs when the surrounding function returns. Deferred calls run in last-in, first-out order, and their arguments are evaluated when the `defer` statement executes. An anonymous function can capture variables from its surrounding scope, forming a closure; be clear about whether the closure observes a later value or a value copied into an argument.",
      instructions: "Use `defer` and a closure to produce the requested sequence or captured-value result.",
    },
    {
      sourceTitle: "Arreglos fijos vs `slices` dinámicos (`len`, `cap`, `append`, `make`)",
      title: "Fixed arrays and dynamic slices (`len`, `cap`, `append`, `make`)",
      theory: "An array has a fixed length that is part of its type. A slice describes a view over an underlying array and tracks its length and capacity. `make` creates a slice with chosen length and capacity, while `append` returns the updated slice and may allocate a new backing array. Always keep the value returned by `append`.",
      instructions: "Build and update the requested array or slice, then report its values, length, or capacity.",
    },
    {
      sourceTitle: "Operaciones seguras con `copy` y paquete estándar `slices`",
      title: "Safe copying with `copy` and the standard `slices` package",
      theory: "The built-in `copy` transfers up to the length of the shorter slice and returns the number of elements copied. The `slices` package provides operations such as `Clone`, `Sort`, `Contains`, `Index`, and `Equal`. Clone before editing when the original slice must remain independent, and remember that `copy` cannot grow its destination.",
      instructions: "Use `copy` or the appropriate `slices` helper to produce the requested independent, ordered, or filtered result.",
    },
    {
      sourceTitle: "Mapas (`map[K]V`), idioma *comma ok*, `delete` e iteración determinista",
      title: "Maps (`map[K]V`), the comma-ok idiom, `delete`, and deterministic iteration",
      theory: "A map stores values under comparable keys. A lookup can return `(value, ok)` to distinguish a missing key from a key holding a zero value. `delete` safely removes a key, including when it is absent. Map iteration order is unspecified, so sort keys before producing output that must be deterministic.",
      instructions: "Read and update the map safely, then sort its keys before printing the requested report.",
    },
    {
      sourceTitle: "`rune` vs `byte` en cadenas UTF-8 y `strings.Builder`",
      title: "`rune` versus `byte` in UTF-8 strings, and `strings.Builder`",
      theory: "A Go string contains bytes, so `len(s)` counts bytes rather than Unicode code points. A `rune` represents a code point; convert to `[]rune` or use `utf8.RuneCountInString` when working with characters. `strings.Builder` efficiently assembles text without repeatedly copying a growing string.",
      instructions: "Handle the provided UTF-8 text by counting or reversing runes as requested, and use `strings.Builder` for assembled output.",
    },
    {
      sourceTitle: "`struct`, inicialización con campos nombrados y composición mediante *struct embedding*",
      title: "`struct` values, named-field initialization, and composition with struct embedding",
      theory: "A struct groups named fields into one value. Named-field literals make initialization clear and remain resilient when field order changes. Embedding a struct promotes its fields and methods for convenient access, but it is composition rather than inheritance; use explicit field names when promotion could be ambiguous.",
      instructions: "Define and initialize the requested structs, then use embedding to access the composed data.",
    },
    {
      sourceTitle: "Punteros seguros en Go (`&`, `*`, `nil` y paso por puntero)",
      title: "Safe pointers in Go (`&`, `*`, `nil`, and pointer parameters)",
      theory: "`&value` obtains an address and `*pointer` accesses the value at that address. A pointer parameter lets a function update the caller's value; ordinary arguments are otherwise passed as values. Check pointers that may be nil before dereferencing them. Go manages memory, so pointers do not require manual allocation and release.",
      instructions: "Pass and check pointers safely to update the requested value without losing changes or dereferencing `nil`.",
    },
    {
      sourceTitle: "Métodos con receptores por valor vs por puntero y funciones constructoras (`New...`)",
      title: "Value and pointer receiver methods, and constructor functions (`New...`)",
      theory: "A value receiver works with a copy and is suitable when a method does not need to mutate the receiver. A pointer receiver can change the original value and avoids copying larger structs. Go can take addresses in many method calls automatically, but the receiver type still determines which interface method sets are satisfied. Constructor functions such as `NewRecord` can establish valid initial state.",
      instructions: "Choose the correct receiver and constructor so the object retains the requested state after the method call.",
    },
    {
      sourceTitle: "Organización modular en Go: paquetes, visibilidad por mayúscula inicial e invariantes encapsulados",
      title: "Go packages, capitalization-based visibility, and encapsulated invariants",
      theory: "A package organizes related declarations. Names beginning with an uppercase letter are exported; lowercase names are package-private. Keep fields private when callers must not bypass a rule, and expose methods that preserve the type's invariants. Return copies of internal collections when callers should not mutate the stored state.",
      instructions: "Design the type's exported methods and private fields so callers can use it without violating its invariant.",
    },
    {
      sourceTitle: "Interfaces implícitas, `fmt.Stringer` y contratos pequeños (`io.Reader` / `io.Writer`)",
      title: "Implicit interfaces, `fmt.Stringer`, and small contracts (`io.Reader` / `io.Writer`)",
      theory: "A Go type implements an interface implicitly by providing its methods; no declaration is required. Small interfaces make components easier to combine. `fmt.Stringer` customizes text formatting through `String() string`, while `io.Reader` and `io.Writer` describe byte-oriented input and output. Accept interfaces when a function needs behavior, and return concrete types when practical.",
      instructions: "Implement or consume the small interface needed to format the value or transfer data through the supplied reader and writer.",
    },
    {
      sourceTitle: "Errores como valores (`error`, `errors.New`, `fmt.Errorf` con `%w`)",
      title: "Errors as values (`error`, `errors.New`, and `fmt.Errorf` with `%w`)",
      theory: "Go represents ordinary failures as values implementing the `error` interface. Check returned errors explicitly and return early when an operation fails. Add useful context with `fmt.Errorf`; the `%w` verb wraps an underlying error so callers can inspect the chain later. Avoid discarding an error unless the behavior is deliberate.",
      instructions: "Validate the input, return an error for invalid data, and wrap or handle errors while preserving the required output.",
    },
    {
      sourceTitle: "Errores centinela, tipos de error propios e inspección con `errors.Is` / `errors.As`",
      title: "Sentinel errors, custom error types, and inspection with `errors.Is` / `errors.As`",
      theory: "A sentinel error is a package-level value callers can recognize with `errors.Is`, even after wrapping. A custom error type can carry structured details and can be retrieved with `errors.As`. Wrapping with `%w` preserves the chain; direct equality is not a reliable substitute after wrapping.",
      instructions: "Wrap the relevant error and classify it with `errors.Is` or extract its typed details with `errors.As`.",
    },
    {
      sourceTitle: "*Type assertions*, *type switch* y recuperación acotada con `panic`/`recover`",
      title: "Type assertions, type switches, and bounded `panic` / `recover` handling",
      theory: "A type assertion extracts a concrete value from an interface. The comma-ok form reports whether the assertion succeeded without panicking. A type switch handles several possible dynamic types. `recover` only intercepts a panic when called directly by a deferred function in the same goroutine; use it at a deliberate boundary and convert unexpected failures into a clear error where appropriate.",
      instructions: "Inspect the interface value safely with a type assertion or type switch, and keep any recovery inside a deferred boundary.",
    },
    {
      sourceTitle: "Funciones y tipos genéricos (`[T any]`, restricciones y `cmp.Ordered`)",
      title: "Generic functions and types (`[T any]`, constraints, and `cmp.Ordered`)",
      theory: "Type parameters let a function or type work with multiple concrete types while preserving compile-time checks. A constraint defines the operations permitted for a type parameter: `any` permits all types, while `cmp.Ordered` supports ordering comparisons. The `~` term can include types whose underlying type matches the specified type. Choose the narrowest constraint that supports the operation.",
      instructions: "Implement the generic function or type with a constraint that supports the requested operation, then call it with the provided values.",
    },
    {
      sourceTitle: "Lectura y escritura de archivos en workspace temporal (`os`, `bufio.Scanner`, `filepath`)",
      title: "Reading and writing files in a temporary workspace (`os`, `bufio.Scanner`, `filepath`)",
      theory: "Build portable paths with `filepath.Join` instead of hard-coded separators. Create parent directories when needed, check errors from file operations, and close opened files with `defer`. `bufio.Scanner` processes input line by line; check `Scanner.Err()` after scanning. Keep file access inside the provided workspace.",
      instructions: "Create or read the requested workspace file, handle each error, and process its lines with a scanner when needed.",
    },
    {
      sourceTitle: "Serialización JSON (`encoding/json` con struct tags) y expresiones regulares (`regexp`)",
      title: "JSON serialization (`encoding/json` struct tags) and regular expressions (`regexp`)",
      theory: "The `encoding/json` package maps exported struct fields to JSON, and struct tags control names and options such as `omitempty`. Unexported fields are not serialized. `json.Unmarshal` usually needs a pointer to the destination. Compile a regular expression once when it will be reused, and validate the expected match before accessing capture groups.",
      instructions: "Serialize or decode the provided struct, then validate and extract the requested text with a regular expression.",
    },
    {
      sourceTitle: "Goroutines, `sync.WaitGroup` y exclusión mutua segura con `sync.Mutex`",
      title: "Goroutines, `sync.WaitGroup`, and safe mutual exclusion with `sync.Mutex`",
      theory: "A goroutine runs a function concurrently. Use `sync.WaitGroup` to wait for a known set of tasks: call `Add` before starting them, then call `Done` when each finishes. Protect shared mutable state with a mutex, locking before access and unlocking on every path (often with `defer`). Sort collected results when output order must be deterministic.",
      instructions: "Start the requested goroutines, synchronize their completion, protect shared state, and print results in a stable order.",
    },
    {
      sourceTitle: "Canales (`chan`), búferes, `close`, `range`, `select` y *worker pool* acotado",
      title: "Channels (`chan`), buffers, `close`, `range`, `select`, and bounded worker pools",
      theory: "Channels communicate values between goroutines. An unbuffered send waits for a receiver; a buffered channel can hold a limited number of values. The sender closes a channel when no more values will arrive, allowing a receiver to finish a `range`. `select` waits on multiple channel operations. A worker pool bounds concurrency by sharing jobs among a fixed number of workers.",
      instructions: "Coordinate the producer and workers with channels, close the channel at the right point, and aggregate the requested results deterministically.",
    },
    {
      sourceTitle: "`context.WithTimeout`, pruebas deterministas en `main()` y mini-pipeline final",
      title: "`context.WithTimeout`, deterministic checks in `main()`, and a final mini-pipeline",
      theory: "A context carries cancellation and deadlines across a call chain. `context.WithTimeout` creates a deadline; always call its cancel function to release resources. Concurrent work should check `ctx.Done()` and stop cooperatively. Table-driven checks can run deterministically from `main`, while a pipeline combines stages that pass data through channels.",
      instructions: "Apply a deadline or cancellation signal to the pipeline, release context resources, and verify its output with deterministic checks.",
    },
];
const copyByTitle = new Map([...starterLessons, ...laterCopies].map((copy) => [copy.sourceTitle, copy]));

const lessonDetails: Record<string, {
  context: string;
  comparison: string;
  examples: Record<string, { title: string; explanation: string }>;
  exercises: Record<string, { title: string; prompt: string; hint: string }>;
}> = {
  [starterLessons[0].sourceTitle]: {
    context: 'Every Go microservice, CLI, and diagnostic tool starts in `package main` and `func main()`. Clear console output with `fmt` supports everyday logging, status metrics, and automated reports.',
    comparison: '- **`fmt.Println` vs `fmt.Printf`**: `Println` separates arguments with spaces and adds a newline; `Printf` requires format verbs and an explicit `\\n` when you want a line break.\n- **Common mistake**: importing `"fmt"` without using it causes an `imported and not used` compile error.\n- **Common mistake**: putting `{` on the line after `func main()` breaks compilation because Go inserts a semicolon at the end of the previous line.',
    examples: {
      'go-u1-l1-example-1': { title: 'Minimal program with `fmt.Println` and comments', explanation: 'A minimal runnable program that prints text and identifies the Go entry point.' },
      'go-u1-l1-example-2': { title: 'Precise formatting with `fmt.Printf` and `%s`, `%d`, `%.2f`', explanation: 'Formats text, an integer, and a decimal value with the matching format verbs.' },
    },
    exercises: {
      'go-u1-l1-ex1': { title: '— Your first Go binary', prompt: 'Complete `func main()` so it prints exactly `Hola, Gopher` to the console.', hint: 'Call `fmt.Println("Hola, Gopher")` inside `main()`.' },
      'go-u1-l1-ex2': { title: '— Format a course card with `fmt.Printf`', prompt: 'Use `fmt.Printf` to print exactly two lines: `Curso: Go` and `Unidad: 1 | Leccion: 1`.', hint: 'Call `fmt.Printf("Curso: %s\\n", "Go")` and `fmt.Printf("Unidad: %d | Leccion: %d\\n", 1, 1)`.' },
      'go-u1-l1-ex3': { title: '— Fix the braces and unused import', prompt: 'The code does not compile because `"strings"` is unused and the opening `{` for `main` is on the next line. Fix it so the program prints `Estado: operativo`.', hint: 'Remove `"strings"` from the import block and put `{` on the same line as `func main()`.' },
      'go-u1-l1-ex4': { title: '— Numeric telemetry summary', prompt: 'Print two lines: first use `fmt.Println` to show `[Monitor] Nodo activo`; then use `fmt.Printf` to show `CPU: 42.50% | Tareas: 8` from `"CPU"`, `42.5`, and `8`.', hint: 'Use `%%` in `fmt.Printf` for a literal percent sign: `fmt.Printf("%s: %.2f%% | Tareas: %d\\n", "CPU", 42.5, 8)`.' },
    },
  },
  [starterLessons[1].sourceTitle]: {
    context: 'Go initializes declared variables to predictable zero values instead of leaving uninitialized memory. This simplifies configuration and counters. `iota` also creates readable status codes without manually repeating numbers.',
    comparison: '- **`var` vs `:=`**: use `var` when you want an explicit zero value, a type that cannot be inferred, or a package-level declaration; use `:=` for immediate initialization inside a function.\n- **Common mistake**: `:=` outside a function is a syntax error.\n- **Common mistake**: redeclaring an existing variable with `:=` when no new variable appears on the left causes `no new variables on left side of :=`.',
    examples: {
      'go-u1-l2-example-1': { title: '`var` zero values vs short declarations with `:=`', explanation: 'Compares a variable initialized to its zero value with variables initialized using `:=`.' },
      'go-u1-l2-example-2': { title: 'Constants and `iota` for order states', explanation: 'Uses a constant block and `iota` to assign consecutive state values.' },
    },
    exercises: {
      'go-u1-l2-ex1': { title: '— Short declarations and output', prompt: 'Use `:=` to declare `ciudad` with `"Madrid"` and `codigo` with `28001`. Print `Madrid - 28001`.', hint: 'Write `ciudad := "Madrid"` and `codigo := 28001`, then format them with `fmt.Printf("%s - %d\\n", ciudad, codigo)`.' },
      'go-u1-l2-ex2': { title: '— Check zero values', prompt: 'Declare `contador` (`int`), `tasa` (`float64`), `habilitado` (`bool`), and `etiqueta` (`string`) with `var` and no explicit values. Print exactly `int=0 float=0.0 bool=false str=[]`, placing `etiqueta` in brackets.', hint: 'Use `fmt.Printf("int=%d float=%.1f bool=%t str=[%s]\\n", contador, tasa, habilitado, etiqueta)`.' },
      'go-u1-l2-ex3': { title: '— Fix package-level `:=` and an unused variable', prompt: 'This program fails because it uses `:=` at package scope and declares `temporal` without using it. Change `puerto` to a constant or `var`, remove `temporal`, and print `Puerto: 3000`.', hint: 'Replace `puerto := 3000` with `const puerto = 3000` (or `var puerto = 3000`) and remove `temporal := 99`.' },
      'go-u1-l2-ex4': { title: '— Shifted priority levels with `iota`', prompt: 'Define a `const` block with `PrioridadBaja = iota + 1`, followed by `PrioridadMedia` and `PrioridadAlta`; their values must be `1`, `2`, and `3`. Print `Baja=1 Media=2 Alta=3`.', hint: 'Go repeats the `iota + 1` expression for the following lines in the `const` block.' },
    },
  },
  [starterLessons[2].sourceTitle]: {
    context: 'When calculating prices, percentages, or text lengths with Unicode characters, mixing integers and floating-point values without an explicit conversion can cause subtle errors. Go makes type changes visible to avoid silent precision loss.',
    comparison: '- **`string(65)` vs `strconv.Itoa(65)`**: `string(rune(65))` produces `"A"`, while `strconv.Itoa(65)` produces `"65"`.\n- **Common mistake**: dividing two `int` values performs integer division and discards the fractional part; convert them to `float64` first.\n- **Common mistake**: writing `(float64) x` as in C or Java instead of `float64(x)`.',
    examples: {
      'go-u1-l3-example-1': { title: 'Explicit `int` to `float64` conversion for an average', explanation: 'Converts integer values before division to preserve the decimal average.' },
      'go-u1-l3-example-2': { title: 'UTF-8 `string`, `rune`, and `strconv.Itoa`', explanation: 'Contrasts Unicode characters and UTF-8 bytes, and formats an integer as decimal text.' },
    },
    exercises: {
      'go-u1-l3-ex1': { title: '— Explicit mixed-type multiplication', prompt: 'Given `unidades := 3` and `precio := 4.5`, calculate `total` by converting `unidades` to `float64`. Print `Total: 13.50`.', hint: 'Write `total := float64(unidades) * precio`, then print it with `fmt.Printf("Total: %.2f\\n", total)`.' },
      'go-u1-l3-ex2': { title: '— Inspect a `rune` and UTF-8 bytes', prompt: 'Declare `inicial := \'G\'` (a `rune`) and `palabra := "Café"`. Print `Letra=G | Bytes=5`.', hint: 'Use `inicial := \'G\'`, `palabra := "Café"`, and `fmt.Printf("Letra=%c | Bytes=%d\\n", inicial, len(palabra))`.' },
      'go-u1-l3-ex3': { title: '— Fix integer division and `strconv` conversion', prompt: 'The code prints `0%` because it divides the integers `3 / 4` and converts an `int` incorrectly. Fix it with `float64(...)` and `strconv.Itoa` so it prints `Etiqueta: 75 | Progreso: 75.0%`.', hint: 'Import `"strconv"`, set `etiqueta := strconv.Itoa(75)`, and calculate `(float64(hechos) / float64(total)) * 100`.' },
      'go-u1-l3-ex4': { title: '— Discount calculator and boolean status', prompt: 'With `precioBase := 120` (`int`), `descuentoPct := 15.0` (`float64`), and `vip := true`, calculate `final := float64(precioBase) * (1 - descuentoPct/100)` and use `strconv.Itoa(precioBase)` to print `Base=120 | VIP=true | Final=102.00`.', hint: 'Format the values with `fmt.Printf("Base=%s | VIP=%t | Final=%.2f\\n", strconv.Itoa(precioBase), vip, final)`.' },
    },
  },
  [starterLessons[3].sourceTitle]: {
    context: 'Cleaning user names, validating route prefixes, and normalizing text before storage are everyday backend tasks. Combining boolean operators with the `strings` package prevents logic errors and duplicated code.',
    comparison: '- **Assignment `=` vs block shadowing with `:=`**: declaring `x := 10` inside a block when `x` already exists outside creates a temporary variable; use `x = 10` to update the outer variable.\n- **Common mistake**: using `i++` inside an expression such as `fmt.Println(i++)` is invalid in Go.\n- **Common mistake**: `strings.ToUpper(s)` returns a new string; it does not mutate `s`.',
    examples: {
      'go-u1-l4-example-1': { title: 'Operators, the `++` statement, and block scope', explanation: 'Shows increment statements, boolean conditions, and how a variable declared inside a block shadows an outer variable.' },
      'go-u1-l4-example-2': { title: 'Normalize text with `strings`', explanation: 'Trims and transforms text using functions from the standard `strings` package.' },
    },
    exercises: {
      'go-u1-l4-ex1': { title: '— Trim and uppercase text with `strings`', prompt: 'Given `codigo := "  go-2026  "`, trim the surrounding spaces, convert it to uppercase, and print `Codigo: [GO-2026]`.', hint: 'Set `limpio := strings.ToUpper(strings.TrimSpace(codigo))`, then format it with `fmt.Printf("Codigo: [%s]\\n", limpio)`.' },
      'go-u1-l4-ex2': { title: '— Compose a boolean validation', prompt: 'Given `correo := "dev@codenexus.io"` and `edad := 22`, set `aceptado` to true only when `correo` contains `"@"` and `edad >= 18`. Also calculate `par := edad%2 == 0`. Print `Aceptado=true | EdadPar=true`.', hint: 'Use `strings.Contains(correo, "@") && edad >= 18` for `aceptado`, and `edad%2 == 0` for `par`.' },
      'go-u1-l4-ex3': { title: '— Fix accidental shadowing and the missing string update', prompt: 'The code loses the update to `total` because it uses `:=` inside a block and ignores the return value from `strings.ReplaceAll`. Fix it to print `Total=15 | Slug=hola-go`.', hint: 'Change `total := total + 5` to `total = total + 5` (and remove `_ = total`), then assign the result of `strings.ReplaceAll` back to `titulo`.' },
      'go-u1-l4-ex4': { title: '— Normalize a service identifier', prompt: 'Given `crudo := "  SVC_Pagos_V2  "`, trim the outer spaces, convert it to lowercase, and replace `"_"` with `"-"`. Check `esServicio := strings.HasPrefix(slug, "svc-") && len(slug) > 5`. Print `Slug=svc-pagos-v2 | Valido=true`.', hint: 'Normalize with `strings.ReplaceAll(strings.ToLower(strings.TrimSpace(crudo)), "_", "-")`.' },
    },
  },
  'Condicionales `if` con sentencia corta y `switch` moderno': {
    context: 'Validating configuration and mapping HTTP status codes in Go services calls for concise conditionals that keep temporary variables scoped to the block where they are checked.',
    comparison: '- **Expression `switch` vs expressionless `switch`**: use `switch state { ... }` for discrete values of one variable, and `switch { ... }` when each case evaluates a different boolean condition.\n- **Common mistake**: a variable declared in an `if` initializer is unavailable after the conditional.\n- **Common mistake**: adding `break` at the end of each `case` out of habit from C or Java; Go does not fall through by default.',
    examples: {
      'go-u2-l1-example-1': { title: '`if` initializer and `strconv.Atoi`', explanation: 'Parses a string to an integer and keeps the parsed value scoped to the `if` branch.' },
      'go-u2-l1-example-2': { title: '`switch` with multiple values and expressionless `switch`', explanation: 'Uses grouped case values and a condition-based `switch` to classify an input.' },
    },
    exercises: {
      'go-u2-l1-ex1': { title: '— Check parity with an `if` initializer', prompt: 'Given `numero := 18`, use `if resto := numero % 2; resto == 0` to print `18 es par`; otherwise print `impar`.', hint: 'Print `fmt.Printf("%d es par\\n", numero)` in the `if` branch and `fmt.Printf("%d es impar\\n", numero)` in `else`.' },
      'go-u2-l1-ex2': { title: '— Classify HTTP status codes with `switch`', prompt: 'Given `codigo := 201`, use `switch codigo` to print `"Exito"` for `200`, `201`, or `204`; `"Error cliente"` for `400` or `404`; and `"Otro"` in `default`.', hint: 'List multiple values separated by commas in each `case`; do not add `break`.' },
      'go-u2-l1-ex3': { title: '— Fix an out-of-scope `if` variable and range `switch`', prompt: 'The code uses `doble` outside its `if` and checks ranges incorrectly in a `switch`. Fix it to print `Doble=14 | Tramo=Medio`.', hint: 'Declare `doble := base * 2` before the `if`, or move the conditional logic into a `switch { ... }` where `doble` is in scope.' },
      'go-u2-l1-ex4': { title: '— Parse and classify a port', prompt: 'Given `puertoTxt := "8080"`, use `if p, err := strconv.Atoi(puertoTxt); err == nil` to validate `p`. Inside the `if`, use an expressionless `switch` to print the requested system, user, or dynamic port label for the applicable range.', hint: 'Place `switch { ... }` inside the `if` body, where `p` is in scope.' },
    },
  },
  'El bucle único `for` (clásico, condición, infinito y `range`)': {
    context: 'Go uses `for` for every kind of iteration, from bounded retries to traversing Unicode text and task lists. Understanding its forms is part of everyday Go programming.',
    comparison: '- **Indexed byte loop vs `range` over a string**: indexing visits individual bytes and can split accented characters or emoji; `range` decodes complete UTF-8 runes.\n- **Common mistake**: declaring an unused index in `for i, v := range list` causes a compile error; use `_` when the index is not needed.\n- **Common mistake**: forgetting to update the control variable in a condition-only loop, causing an infinite loop.',
    examples: {
      'go-u2-l2-example-1': { title: 'Three `for` forms: classic, condition-only, and `break`/`continue`', explanation: 'Demonstrates the classic loop, a condition-only loop, and explicit loop control.' },
      'go-u2-l2-example-2': { title: '`for ... range` over an array and UTF-8 string', explanation: 'Iterates over array elements and decodes a string into Unicode runes.' },
    },
    exercises: {
      'go-u2-l2-ex1': { title: '— Accumulate with a classic `for` loop', prompt: 'Use a classic `for` loop to sum the integers from `1` through `10`, inclusive, and print `Suma 1..10: 55`.', hint: 'Add each value to the total with `suma += i` inside the loop.' },
      'go-u2-l2-ex2': { title: '— Simulate a condition-only recharge loop', prompt: 'Start with `bateria := 25` and `ciclos := 0`. While `bateria < 100`, add `20` to `bateria` and increment `ciclos`. Print `Bateria=105 | Ciclos=4` when finished.', hint: 'Inside the loop, use `bateria += 20` and `ciclos++`; print the values after the loop.' },
      'go-u2-l2-ex3': { title: '— Fix an unused `range` variable and stopping condition', prompt: 'The program fails to compile because `idx` is unused, and its infinite loop never breaks. Fix it to sum only positive values until it encounters `-1`, then print `Suma: 15`.', hint: 'Replace `idx` with `_` and use `break` instead of `continue` when you reach `-1`.' },
      'go-u2-l2-ex4': { title: '— Count UTF-8 vowels with `range` and `switch`', prompt: 'Given `frase := "Aprender Go"`, use `for _, r := range frase` and a `switch` to count the vowels (`a`, `e`, `i`, `o`, `u`, in either case). Print `Vocales: 4`.', hint: 'Use one `case` with all lowercase and uppercase vowel runes, then increment `vocales`.' },
    },
  },
  'Funciones, múltiples retornos y parámetros variádicos (`...int`)': {
    context: 'Many Go library functions return a pair such as `(result, ok)` or `(result, error)`. Helpers such as `fmt.Println` and `append` also accept a variable number of arguments through variadic parameters.',
    comparison: '- **Variadic parameter vs slice parameter**: `func f(nums ...int)` accepts `f()`, `f(1, 2)`, or `f(slice...)`; `func f(nums []int)` always requires a `[]int`.\n- **Common mistake**: placing a variadic parameter before another parameter; it must be last.\n- **Common mistake**: omitting parentheses around multiple return types; write `(int, bool)`.',
    examples: {
      'go-u2-l3-example-1': { title: 'Multiple return values with boolean validation', explanation: 'Returns a result together with a boolean that indicates whether the operation succeeded.' },
      'go-u2-l3-example-2': { title: 'Variadic `...int` function and slice expansion', explanation: 'Accepts a variable number of integers and expands a slice with `...`.' },
    },
    exercises: {
      'go-u2-l3-ex1': { title: '— Function with one return value', prompt: 'Implement `areaRectangulo(ancho, alto int) int`. Call it from `main` with `6` and `4`, then print `Area: 24`.', hint: 'Define `func areaRectangulo(ancho, alto int) int { return ancho * alto }`.' },
      'go-u2-l3-ex2': { title: '— Return the minimum and maximum', prompt: 'Implement `ordenarPar(a, b int) (int, int)` so it returns the smaller value first. Call it with `42` and `17`, then print `Menor=17 | Mayor=42`.', hint: 'If `a > b`, return `b, a`; otherwise return `a, b`.' },
      'go-u2-l3-ex3': { title: '— Fix a variadic signature and return syntax', prompt: 'Fix `promediar`: its `...int` parameter must be last and its return types must be parenthesized. Handle an empty input without dividing by zero so the calls print `Promedio=20 | Ok=true` and `Vacio=false`.', hint: 'Move `factor int` before `nums ...int`, use `(float64, bool)`, and call `promediar(2, 5, 15)`.' },
      'go-u2-l3-ex4': { title: '— Variadic statistics with a threshold', prompt: 'Define `filtrarMayores(umbral int, valores ...int) (int, int)` to return the count and sum of values greater than or equal to `umbral`. With threshold `10` and values `4, 12, 8, 25, 10`, print `Aprobados=3 | Suma=47`.', hint: 'Loop through `valores`; when `v >= umbral`, increment the count and add `v` to the sum.' },
    },
  },
  '`defer` (orden LIFO) y funciones anónimas / closures': {
    context: '`defer` ensures files are closed, mutexes are released, and exit messages are recorded even when a function returns early. Closures can create generators, configurable filters, and compact handlers.',
    comparison: '- **`defer fn(x)` vs `defer func() { fn(x) }()`**: the first captures the current value of `x` when deferred; the second reads `x` when the deferred function runs.\n- **Common mistake**: using `defer` in a long-running loop expecting resources to close on each iteration; deferred calls run when the surrounding function returns.\n- **Common mistake**: omitting the final `()` on an immediately invoked or deferred anonymous function.',
    examples: {
      'go-u2-l4-example-1': { title: 'LIFO `defer` order and early argument capture', explanation: 'Shows that deferred calls run in reverse order and that arguments are evaluated when `defer` is registered.' },
      'go-u2-l4-example-2': { title: 'Closure factory', explanation: 'Returns a closure that keeps state from its surrounding function.' },
    },
    exercises: {
      'go-u2-l4-ex1': { title: '— LIFO sequence with `defer`', prompt: 'Complete `trazar()` so its normal output and deferred calls print exactly `inicio`, then `cerrando-2`, then `cerrando-1`.', hint: 'Defer `fmt.Println("cerrando-1")` first, then `fmt.Println("cerrando-2")`, and finally print `inicio`.' },
      'go-u2-l4-ex2': { title: '— Configurable multiplier closure', prompt: 'Implement `nuevoMultiplicador(factor int) func(int) int`. In `main`, create `triplicar := nuevoMultiplicador(3)` and call it with `7` to print `Resultado: 21`.', hint: 'Return a function such as `func(n int) int { return n * factor }`.' },
      'go-u2-l4-ex3': { title: '— Fix the value captured by `defer`', prompt: 'The code prints `Estado final: pendiente` because `estado` is evaluated before it changes to `"completado"`. Wrap the print in `defer func() { ... }()` so the final output is `Estado final: completado`.', hint: 'Replace the direct deferred call with `defer func() { fmt.Printf("Estado final: %s\\n", estado) }()`.' },
      'go-u2-l4-ex4': { title: '— Ticket generator with deferred cleanup', prompt: 'Create `crearGenerador(prefijo string) func() string` with an internal counter starting at `1` that returns `"T-1"`, `"T-2"`, and so on. In `main`, defer `fmt.Println("Turno cerrado")`, call the generator twice for `"T"`, and print both codes before the deferred message.', hint: 'Initialize `n := 0` inside `crearGenerador`; in the closure, increment it and return `fmt.Sprintf("%s-%d", prefijo, n)`.' },
    },
  },
  'Arreglos fijos vs `slices` dinámicos (`len`, `cap`, `append`, `make`)': {
    context: 'Go programs usually use slices because they grow without copying the whole collection at every step. Understanding how a slice views its underlying array prevents silent bugs where appending to a sub-slice unexpectedly changes the original.',
    comparison: '- **Nil slice vs empty slice**: `var s []int` has length zero and is `nil`; `s := []int{}` also has length zero but is not `nil`. Both accept `append`.\n- **Common mistake**: calling `append(s, x)` without assigning its returned slice back to `s`.\n- **Common mistake**: expecting a sub-slice such as `s[1:3]` to be an independent copy.',
    examples: {
      'go-u3-l1-example-1': { title: 'How `len` and `cap` change with `make` and `append`', explanation: 'Tracks slice length and capacity as values are appended.' },
      'go-u3-l1-example-2': { title: 'Shared sub-slice pitfall and three-index slicing', explanation: 'Compares appending through a shared slice with limiting capacity using `a[low:high:max]`.' },
    },
    exercises: {
      'go-u3-l1-ex1': { title: '— Build a slice with `make` and `append`', prompt: 'Create `cola := make([]string, 0, 3)`, then append `"uno"`, `"dos"`, and `"tres"`. Print `len=3 cap=3 items=[uno dos tres]`.', hint: 'Append all three values and print `len(cola)`, `cap(cola)`, and the slice with `fmt.Printf`.' },
      'go-u3-l1-ex2': { title: '— Compare array and slice value passing', prompt: 'Define `modificarArreglo(a [3]int)` and `modificarSlice(s []int)` to set index `0` to `99`. Call both from `main` with `[1 2 3]` values and print `Arr=[1 2 3] | Slice=[99 2 3]`.', hint: 'Set `s[0] = 99` in `modificarSlice`, then call it with `sl` from `main`.' },
      'go-u3-l1-ex3': { title: '— Reassign `append` and prevent a sub-slice overwrite', prompt: 'The code loses the appended value in `final` and also changes `origen` when extending `prefijo`. Use `origen[:2:2]` and assign the result of `append` so it prints `Origen=[10 20 30 40] | Prefijo=[10 20 99]`.', hint: 'Change `origen[:2]` to `origen[:2:2]` and write `prefijo = append(prefijo, 99)`.' },
      'go-u3-l1-ex4': { title: '— Return a window of the last elements', prompt: 'Implement `ultimosN(datos []int, n int) []int`: return all values when `n >= len(datos)`, an empty `[]int{}` when `n <= 0`, and otherwise `datos[len(datos)-n:]`. With `[5, 10, 15, 20, 25]` and `n = 2`, print `Ventana: [20 25]`.', hint: 'Check `n <= 0` first, then `n >= len(datos)`, then return `datos[len(datos)-n:]`.' },
    },
  },
  'Operaciones seguras con `copy` y paquete estándar `slices`': {
    context: 'Before Go 1.21, projects often rewrote helpers to clone, search, and sort lists. The standard `slices` package now provides generic operations that reduce index mistakes and shared-array surprises.',
    comparison: '- **`copy(dst, src)` vs `slices.Clone(src)`**: `copy` requires a destination with sufficient length and can copy ranges; `slices.Clone` allocates and copies the whole slice in one call.\n- **Common mistake**: using `make([]int, 0, len(src))` with `copy`; the destination length is still zero.\n- **Common mistake**: ignoring the updated slice returned by `slices.Delete`.',
    examples: {
      'go-u3-l2-example-1': { title: 'Safe cloning with `copy` and `slices.Clone`', explanation: 'Compares copying into an allocated destination with cloning a slice directly.' },
      'go-u3-l2-example-2': { title: 'Search, compare, and delete with `slices`', explanation: 'Uses standard helpers to search, compare, and remove slice elements.' },
    },
    exercises: {
      'go-u3-l2-ex1': { title: '— Sort and search an integer slice', prompt: 'Sort `codigos := []int{404, 200, 500, 201}` with `slices.Sort`, check whether it contains `200` with `slices.Contains`, and print `Orden=[200 201 404 500] | Tiene200=true`.', hint: 'Call `slices.Sort(codigos)` and store `slices.Contains(codigos, 200)` in `tiene`.' },
      'go-u3-l2-ex2': { title: '— Independent copy with `slices.Clone`', prompt: 'Given `tiempos := []int{45, 12, 30}`, clone it into `ordenados` and sort it. Print `Original=[45 12 30] | Ordenados=[12 30 45]`.', hint: 'Use `ordenados := slices.Clone(tiempos)` and then `slices.Sort(ordenados)`.' },
      'go-u3-l2-ex3': { title: '— Fix `copy` with a zero-length destination', prompt: 'The program copies zero elements because `copia` has length zero, and it ignores the updated slice from `slices.Delete`. Fix it to copy `nombres`, remove `"beta"`, and print `Orig=[alfa beta gamma] | Copia=[alfa gamma]`.', hint: 'Create the destination with `make([]string, len(nombres))` and assign `copia = slices.Delete(copia, 1, 2)`.' },
      'go-u3-l2-ex4': { title: '— Remove a value with `slices.Index` and `slices.Equal`', prompt: 'Implement `quitarValor(lista []string, objetivo string) []string`: clone the list, find the value with `slices.Index`, and delete it when found. Remove `"temp"` from `["api", "temp", "db"]`, compare against `["api", "db"]`, and print `Resultado=[api db] | Coincide=true`.', hint: 'Clone first; if `idx := slices.Index(res, objetivo)` is nonnegative, assign the result of `slices.Delete` back to `res`.' },
    },
  },
  'Mapas (`map[K]V`), idioma *comma ok*, `delete` e iteración determinista': {
    context: 'Maps provide average constant-time lookup for configuration, frequency counters, and caches. Go deliberately randomizes map iteration order, so sort keys before printing or serializing data for reproducible tests and reports.',
    comparison: '- **`m[k]` vs `v, ok := m[k]`**: if a value is zero, a plain lookup cannot distinguish a stored zero from a missing key; `ok` can.\n- **Common mistake**: assigning to a nil map causes `panic: assignment to entry in nil map`; initialize it with `make` or a literal.\n- **Common mistake**: ranging over a map directly when output order must be stable.',
    examples: {
      'go-u3-l3-example-1': { title: '`make` and the comma-ok idiom', explanation: 'Initializes a map and checks whether a key exists even when its value is zero.' },
      'go-u3-l3-example-2': { title: 'Deterministic iteration by sorting map keys', explanation: 'Sorts map keys before printing their values in a stable order.' },
    },
    exercises: {
      'go-u3-l3-ex1': { title: '— Safe lookup with comma-ok', prompt: 'Given `notas := map[string]int{"ana": 95, "luis": 0}`, look up `"luis"` and `"eva"` with `v, ok`. Print `luis=0 (ok=true) | eva=0 (ok=false)`.', hint: 'Use `vLuis, okLuis := notas["luis"]` and `vEva, okEva := notas["eva"]`.' },
      'go-u3-l3-ex2': { title: '— Count frequencies and print in sorted order', prompt: 'Count the values in `[]string{"go", "rust", "go", "sql", "go", "rust"}` with a map. Sort the keys with `slices.Sort` and print one entry per line: `go:3`, `rust:2`, `sql:1`.', hint: 'Count with `for _, item := range lista { conteo[item]++ }`; then collect, sort, and iterate over the keys.' },
      'go-u3-l3-ex3': { title: '— Fix a nil-map write and random iteration order', prompt: 'The code panics because it writes to a nil map and also prints keys without sorting. Initialize it with `make`, add `"beta": 2` and `"alfa": 1`, delete `"temp"` if present, and print `alfa=1` before `beta=2`.', hint: 'Replace `var config map[string]int` with `config := make(map[string]int)` and sort the key slice with `slices.Sort`.' },
      'go-u3-l3-ex4': { title: '— Deterministic inventory with updates, deletion, and lookup', prompt: 'Start with `inv := map[string]int{"cpu": 4, "ram": 8, "disco": 2}`. Add `2` to `"ram"`, delete `"disco"`, and check whether `"gpu"` exists. Print the remaining sorted entries (`cpu:4`, `ram:10`), then `gpu disponible: false`.', hint: 'Update `inv["ram"]`, call `delete(inv, "disco")`, sort the remaining keys, and check `_, ok := inv["gpu"]`.' },
    },
  },
  '`rune` vs `byte` en cadenas UTF-8 y `strings.Builder`': {
    context: 'Real-world text includes accented letters and symbols that take multiple UTF-8 bytes. Repeatedly building a long string with `s += ...` also copies accumulated data; `strings.Builder` avoids that quadratic work.',
    comparison: '- **`len(s)` vs `utf8.RuneCountInString(s)`**: they match for ASCII, but differ for accented letters and emoji.\n- **Loop concatenation vs `strings.Builder`**: repeated `+=` can copy quadratic amounts of data; a builder grows its internal buffer efficiently.\n- **Common mistake**: slicing `s[:3]` to get three visible characters can split a multi-byte UTF-8 character.',
    examples: {
      'go-u3-l4-example-1': { title: 'Compare bytes with UTF-8 runes and `[]rune`', explanation: 'Shows the difference between byte length and Unicode character count, then indexes text as runes.' },
      'go-u3-l4-example-2': { title: 'Build CSV text efficiently with `strings.Builder`', explanation: 'Appends fields to a builder to produce a complete CSV row.' },
    },
    exercises: {
      'go-u3-l4-ex1': { title: '— Measure UTF-8 bytes and runes', prompt: 'Given `ciudad := "Málaga"`, print its byte length and rune count in the format `Málaga -> bytes=7 runas=6`.', hint: 'Use `len(ciudad)` and `utf8.RuneCountInString(ciudad)` in `fmt.Printf`.' },
      'go-u3-l4-ex2': { title: '— Join items with `strings.Builder`', prompt: 'Join `[]string{"compilar", "probar", "desplegar"}` with `" -> "` using `strings.Builder`, then print `Flujo: compilar -> probar -> desplegar`.', hint: 'In the `for i, p := range pasos` loop, write the separator when `i > 0`, then write `p`.' },
      'go-u3-l4-ex3': { title: '— Fix a corrupted UTF-8 slice', prompt: 'The code slices `"Niño"` by bytes (`[:3]`) and splits the `ñ` character. Convert the text to `[]rune` before taking the first three runes so it prints `Recorte: Niñ`.', hint: 'Use `runas := []rune(texto)` and `recorte := string(runas[:3])`.' },
      'go-u3-l4-ex4': { title: '— Reverse Unicode text with `[]rune` and `strings.Builder`', prompt: 'Implement `invertirUTF8(s string) string` by converting `s` to `[]rune`, iterating from the last rune to the first, and writing each rune with `sb.WriteRune`. For `"Café"`, print `Invertido: éfaC`.', hint: 'Convert to `[]rune`, loop from `len(runas)-1` down to `0`, write each rune, and return `sb.String()`.' },
    },
  },
  '`struct`, inicialización con campos nombrados y composición mediante *struct embedding*': {
    context: 'Go has no classes or inheritance. It groups data in structs and favors composition. For example, an `Auditor` or `User` can embed `Metadata` to promote shared fields without creating a rigid hierarchy.',
    comparison: '- **Positional vs named-field initialization**: `Server{"api", 8080, true}` breaks if a field is added; `Server{Name: "api", Port: 8080}` remains clear and resilient.\n- **Common mistake**: omitting the trailing comma in a multiline struct literal; Go requires it before `}`.\n- **Common mistake**: treating embedding as subtype inheritance; an `Employee` is not assignable to a `Person` variable.',
    examples: {
      'go-u4-l1-example-1': { title: 'Named-field initialization and zero values', explanation: 'Initializes a struct with named fields and shows the zero value of an omitted field.' },
      'go-u4-l1-example-2': { title: 'Composition with embedded structs', explanation: 'Embeds a metadata struct and accesses its promoted fields through the outer value.' },
    },
    exercises: {
      'go-u4-l1-ex1': { title: '— Define and initialize a struct with named fields', prompt: 'Create `type Libro struct { Titulo string; Paginas int; Leido bool }`. Initialize `l` with `Titulo: "El lenguaje Go"` and `Paginas: 380`, leaving `Leido` at its zero value. Print `Libro: El lenguaje Go (380p, leido=false)`.', hint: 'Use `l := Libro{Titulo: "El lenguaje Go", Paginas: 380}` and format its fields with `fmt.Printf`.' },
      'go-u4-l1-ex2': { title: '— Reuse fields with struct embedding', prompt: 'Define `Auditoria` with `Autor` and `Version`, then embed it in `Documento` alongside `Titulo`. Create a document with author `"Marcos"`, version `2`, and title `"Manual"`; access `d.Version` and `d.Autor` directly and print `Manual v2 por Marcos`.', hint: 'Initialize the embedded field with `Auditoria: Auditoria{Autor: "Marcos", Version: 2}`.' },
      'go-u4-l1-ex3': { title: '— Fix a missing comma and a field-name collision', prompt: 'The code is missing a trailing comma in a literal and prints the outer struct’s ID (`10`) instead of the nested `Cuenta` ID (`900`). Fix it to print `Usuario=10 | Cuenta=900`.', hint: 'Add the trailing commas and replace the second `u.ID` with `u.Cuenta.ID`.' },
      'go-u4-l1-ex4': { title: '— Compare structs and calculate an order total', prompt: 'Define `Item struct { Nombre string; Precio float64 }` and `Linea struct { Item; Unidades int }`. Create two identical lines for a keyboard priced at `45.5` with `2` units, and write `subtotal(l Linea) float64`. Print `Subtotal=91.00 | Iguales=true`.', hint: 'Return `l.Precio * float64(l.Unidades)` from `subtotal`.' },
    },
  },
  'Punteros seguros en Go (`&`, `*`, `nil` y paso por puntero)': {
    context: 'Go passes every argument by value. Pass a `*T` pointer when a function must update an existing struct or when copying a large value would be wasteful. Unlike C, Go prohibits pointer arithmetic and manages memory automatically.',
    comparison: '- **Value vs pointer parameter**: `func f(c Cuenta)` changes only a local copy; `func f(c *Cuenta)` can update the caller’s value.\n- **Common mistake**: dereferencing an optional pointer before checking `p != nil`.\n- **Common mistake**: trying pointer arithmetic such as `p++` or `p + 1`; Go prohibits it.',
    examples: {
      'go-u4-l2-example-1': { title: 'The `&`, `*`, and `nil` pointer operators', explanation: 'Takes a value’s address, dereferences a pointer, and checks a nil pointer safely.' },
      'go-u4-l2-example-2': { title: 'Pass a struct by value or by pointer', explanation: 'Compares updates to a local copy with updates to the caller’s struct through a pointer.' },
    },
    exercises: {
      'go-u4-l2-ex1': { title: '— Modify an integer through `*int`', prompt: 'Implement `duplicar(n *int)` to multiply `*n` by `2`. From `main`, pass `&valor` where `valor := 12`, then print `Valor: 24`.', hint: 'Inside `duplicar`, check `if n != nil { *n *= 2 }`.' },
      'go-u4-l2-ex2': { title: '— Safely swap values through pointers', prompt: 'Implement `intercambiar(a, b *int)` and call it with `x := 10` and `y := 25` to print `x=25 y=10`.', hint: 'When both pointers are non-nil, swap their values with `*a, *b = *b, *a`.' },
      'go-u4-l2-ex3': { title: '— Fix a lost update and a nil pointer', prompt: 'The program does not activate the license because `Licencia` is passed by value and would panic on `nil`. Change `activar` to accept `*Licencia`, add a nil guard, and print `Activa: true`.', hint: 'Use `func activar(l *Licencia) { if l == nil { return }; l.Activa = true }` and call it with both `nula` and `&lic`.' },
      'go-u4-l2-ex4': { title: '— Factory returning a pointer and optional update', prompt: 'Implement `crearProducto(nombre string, stock int) *Producto` and `descontar(p *Producto, uds int) bool`. Return false for nil products or insufficient stock; otherwise subtract the units and return true. Create a `"Mouse"` with `5`, subtract `2`, and print `Stock=3 | Exito=true`.', hint: 'Return `&Producto{Nombre: nombre, Stock: stock}`; in `descontar`, reject `p == nil || p.Stock < uds`, otherwise subtract `uds`.' },
    },
  },
  'Métodos con receptores por valor vs por puntero y funciones constructoras (`New...`)': {
    context: 'A Go method is a function with a receiver parameter. Choosing a value receiver for small read-only values and a pointer receiver for mutation or large structs helps create clear APIs. `New...` constructors can guarantee valid initial state.',
    comparison: '- **`(t T)` vs `(t *T)` receiver**: a value receiver works on a copy; a pointer receiver can mutate the original struct.\n- **Common mistake**: incrementing a field in a value-receiver method and expecting the caller’s value to change.\n- **Common mistake**: exposing a struct that contains an uninitialized map instead of providing a constructor that calls `make`.',
    examples: {
      'go-u4-l3-example-1': { title: 'Value receiver vs pointer receiver', explanation: 'Contrasts a read-only value receiver with a pointer receiver that updates the original value.' },
      'go-u4-l3-example-2': { title: '`NewRegistro` initializes an internal map', explanation: 'Uses a constructor to initialize a map before methods add entries.' },
    },
    exercises: {
      'go-u4-l3-ex1': { title: '— Read-only method with a value receiver', prompt: 'Given `type Caja struct { Ancho, Alto int }`, add `(c Caja) Perimetro() int` to return `2 * (c.Ancho + c.Alto)`. For `Caja{Ancho: 5, Alto: 3}`, print `Perimetro: 16`.', hint: 'Return `2 * (c.Ancho + c.Alto)`.' },
      'go-u4-l3-ex2': { title: '— `NewTemporizador` constructor and mutating method', prompt: 'Create `Temporizador`, its constructor `NewTemporizador(inicial int) *Temporizador` (clamp negative values to `0`), and pointer-receiver method `Avanzar(s int)`. Start at `10`, advance by `5`, and print `Segundos: 15`.', hint: 'Set `inicial = 0` when it is negative, then return `&Temporizador{Segundos: inicial}`.' },
      'go-u4-l3-ex3': { title: '— Fix a lost mutation in a value receiver', prompt: 'The `Descontar` method does not change `p.Stock` because it uses a value receiver `(p Almacen)`. Change it to `(p *Almacen)` so subtracting `3` from `10` prints `Stock restante: 7`.', hint: 'Use a pointer receiver, for example `func (a *Almacen) Descontar(cant int)`.' },
      'go-u4-l3-ex4': { title: '— Cart constructor and summary', prompt: 'Create `Carrito` with `Items map[string]int`, `NewCarrito() *Carrito`, `Agregar(prod string, cant int)`, and `TotalUnidades() int`. Add `"libro"` (`2`) and `"lapiz"` (`3`), then print `Productos=2 | Unidades=5`.', hint: 'In `Agregar`, update `c.Items[prod]`; in `TotalUnidades`, sum the map values.' },
    },
  },
  'Organización modular en Go: paquetes, visibilidad por mayúscula inicial e invariantes encapsulados': {
    context: 'Go has no `public` or `private` keywords. Identifiers that start with an uppercase letter are exported from the package; lowercase identifiers stay package-private. Constructors and validated methods can protect a type’s invariants.',
    comparison: '- **Exported `Saldo` field vs private `saldo` with `Saldo() int`**: a public field permits unchecked writes; a private field forces updates through methods that preserve invariants.\n- **Common mistake**: using Java-style `GetSaldo()`; idiomatic Go getters use the field name, such as `Saldo()`.\n- **Common mistake**: using plural or hyphenated package names; a hyphen requires an import alias.',
    examples: {
      'go-u4-l4-example-1': { title: 'Encapsulate an invariant with a private field and idiomatic getter', explanation: 'Keeps state private and exposes it through a getter that follows Go naming conventions.' },
      'go-u4-l4-example-2': { title: 'Control internal history in an encapsulated struct', explanation: 'Returns a safe copy of internal history instead of exposing the backing slice.' },
    },
    exercises: {
      'go-u4-l4-ex1': { title: '— Private fields and getters without `Get`', prompt: 'Define `Sensor` with private `id` and `activo` fields, `NewSensor(id string) *Sensor` (initially active), and methods `ID() string` and `Activo() bool`. Print `ID=S-01 | Activo=true`.', hint: 'Keep the fields lowercase and give the getter methods uppercase names `ID()` and `Activo()`.' },
      'go-u4-l4-ex2': { title: '— Protect the `CuentaPuntos` invariant', prompt: 'Define `CuentaPuntos` with a private `puntos int`, a constructor that clamps negative starting values to `0`, `Canjear(cant int) bool` that subtracts only when `cant > 0 && cant <= c.puntos`, and `Puntos() int`. Start at `100`, try to redeem `120` and then `40`, and print `Intento1=false | Intento2=true | Puntos=60`.', hint: 'Reject nonpositive amounts or amounts greater than the balance; clamp a negative initial balance to zero.' },
      'go-u4-l4-ex3': { title: '— Return a safe copy from an encapsulated getter', prompt: 'The `Etiquetas()` method returns the internal `b.etiquetas` slice directly, allowing callers to mutate it. Return `slices.Clone(b.etiquetas)` instead so the internal value remains `Interno=[go api]` after the caller changes its copy.', hint: 'Replace `return t.etiquetas` with `return slices.Clone(t.etiquetas)`.' },
      'go-u4-l4-ex4': { title: '— Encapsulated bounded queue', prompt: 'Implement `ColaAcotada` with private `max` and `items` fields. Its constructor should use a limit of `1` when `max <= 0`. `Encolar` accepts values only while capacity remains, and `Elementos` returns a safe clone. With a maximum of `2`, enqueue `"t1"`, `"t2"`, and `"t3"`; print `T3Aceptado=false | Cola=[t1 t2]`.', hint: 'Reject when `len(q.items) >= q.max`; return `slices.Clone(q.items)` from `Elementos`.' },
    },
  },
  'Interfaces implícitas, `fmt.Stringer` y contratos pequeños (`io.Reader` / `io.Writer`)': {
    context: 'A function that accepts `io.Writer` can write to the console, a file, an HTTP connection, or a `bytes.Buffer` in a test without changing its logic. Small, decoupled contracts are central to idiomatic Go design.',
    comparison: '- **Value vs pointer receiver for interfaces**: a value-receiver `String()` makes both `Punto` and `*Punto` satisfy `fmt.Stringer`; a pointer receiver makes only `*Punto` satisfy it.\n- **Common mistake**: calling `fmt.Sprintf("%v", p)` inside `Punto.String()`, causing infinite recursion.\n- **Common mistake**: creating a large interface when the consumer needs only one method.',
    examples: {
      'go-u5-l1-example-1': { title: 'An implicit interface and `fmt.Stringer`', explanation: 'Implements `String() string` and lets formatting functions use that representation automatically.' },
      'go-u5-l1-example-2': { title: 'In-memory `io.Reader` and `io.Writer` with `io.Copy`', explanation: 'Connects a string reader to a byte buffer through standard I/O interfaces.' },
    },
    exercises: {
      'go-u5-l1-ex1': { title: '— Implement `fmt.Stringer` on a struct', prompt: 'Given `Punto struct { X, Y int }`, implement `(p Punto) String() string` to return `"(3, 4)"`. Pass `Punto{X: 3, Y: 4}` to `fmt.Println` and print `Punto: (3, 4)`.', hint: 'Return `fmt.Sprintf("(%d, %d)", p.X, p.Y)`.' },
      'go-u5-l1-ex2': { title: '— Implicit polymorphism with a small interface', prompt: 'Define `Calculable` with `Area() float64`; implement it for `Cuadrado{Lado float64}` and `Rect{Ancho, Alto float64}`. Write `sumarAreas(figuras ...Calculable)` and test a square of side `3` and a `4` by `5` rectangle to print `Area total: 29.0`.', hint: 'Range over `figuras` and add each `f.Area()`.' },
      'go-u5-l1-ex3': { title: '— Fix pointer-receiver interface satisfaction', prompt: 'The code cannot pass `alerta` by value to `mostrar(fmt.Stringer)` because `String()` has a `*Alerta` receiver. Change it to a value receiver `(a Alerta)` without causing recursion, then print `ALERTA: disco lleno`.', hint: 'Remove `*` from the receiver `(a *Alerta)`.' },
      'go-u5-l1-ex4': { title: '— Decoupled processor using `io.Reader` and `io.Writer`', prompt: 'Implement `copiarEnMayus(dst io.Writer, src io.Reader) error`: read the bytes with `io.ReadAll`, convert them to uppercase, and write them to `dst` with `fmt.Fprint`. Use a `bytes.Buffer` and `strings.NewReader("codigo limpio")`; print `Salida: CODIGO LIMPIO`.', hint: 'Read the source, return any error, write `strings.ToUpper(string(datos))` to `dst`, and return the write error.' },
    },
  },
  'Errores como valores (`error`, `errors.New`, `fmt.Errorf` con `%w`)': {
    context: 'Go uses explicit error return values instead of `try/catch`, making failure paths visible in a function’s signature and control flow.',
    comparison: '- **`%w` vs `%v` in `fmt.Errorf`**: `%w` wraps the original error so `errors.Is` and `errors.As` can inspect it; `%v` formats only its text and breaks the chain.\n- **Common mistake**: discarding an error with `_` when an operation can fail.\n- **Common mistake**: capitalizing or punctuating error messages; Go convention uses lowercase text without a final period.',
    examples: {
      'go-u5-l2-example-1': { title: 'Early return and `errors.New`', explanation: 'Returns a standard error value when an input fails validation.' },
      'go-u5-l2-example-2': { title: 'Add context while wrapping with `fmt.Errorf` and `%w`', explanation: 'Adds operation context while preserving the original error for inspection.' },
    },
    exercises: {
      'go-u5-l2-ex1': { title: '— Validate a percentage with `errors.New`', prompt: 'Implement `validarPorcentaje(p int) (int, error)`: return `0, errors.New("porcentaje invalido")` when `p < 0 || p > 100`; otherwise return `p, nil`. Try `120` and `85` from `main` and print both results.', hint: 'Check the range first and return the error for values below `0` or above `100`.' },
      'go-u5-l2-ex2': { title: '— Wrap an error with `fmt.Errorf` and `%w`', prompt: 'Implement `convertirCantidad(txt string) (int, error)` with `strconv.Atoi`. Wrap parse failures with `fmt.Errorf("cantidad invalida: %w", err)` and reject values `<= 0`. Try `"abc"`, print the error, and print `Envuelto=true` when `errors.Unwrap(err) != nil`.', hint: 'When `strconv.Atoi(txt)` fails, return `0, fmt.Errorf("cantidad invalida: %w", err)`.' },
      'go-u5-l2-ex3': { title: '— Fix a discarded error and `%v` instead of `%w`', prompt: 'The code ignores an error from `cargarPaso` and uses `%v`, breaking `errors.Unwrap`. Fix it to print `UnwrapOK=true | Msg=paso 1: fallo base`.', hint: 'Check `err` and return `fmt.Errorf("paso 1: %w", err)`; return `nil` at the end.' },
      'go-u5-l2-ex4': { title: '— Validate configuration through two error-wrapping steps', prompt: 'Implement `parsearTasa(raw string) (float64, error)` with `strconv.ParseFloat(raw, 64)`, wrapping parse failures with `"parsear tasa: %w"`; reject values outside `(0, 1]`. Then implement `calcularImpuesto(base float64, tasaRaw string) (float64, error)` and wrap failures with `"impuesto: %w"`. Try `(100, "0.21")` and `(100, "1.5")`.', hint: 'If `parsearTasa` returns an error, return `0, fmt.Errorf("impuesto: %w", err)`.' },
    },
  },
  'Errores centinela, tipos de error propios e inspección con `errors.Is` / `errors.As`': {
    context: 'Comparing `err.Error()` to a string is fragile: another layer may wrap the error with context. `errors.Is` and `errors.As` traverse the wrapping chain for you.',
    comparison: '- **`errors.Is` vs `==`**: direct equality fails after wrapping with `%w`; `errors.Is` checks the whole chain.\n- **`errors.Is` vs `errors.As`**: use `Is` for a sentinel value and `As` to extract structured data from a custom error type.\n- **Common mistake**: omitting `&` from the target passed to `errors.As(err, &target)`.',
    examples: {
      'go-u5-l3-example-1': { title: 'Inspect a wrapped sentinel with `errors.Is`', explanation: 'Wraps a sentinel with `%w` and detects it later through the chain.' },
      'go-u5-l3-example-2': { title: 'Custom error type and inspection with `errors.As`', explanation: 'Extracts fields from a custom error after it has been wrapped.' },
    },
    exercises: {
      'go-u5-l3-ex1': { title: '— Detect a wrapped sentinel with `errors.Is`', prompt: 'Define `ErrVacio = errors.New("lista vacia")`. Implement `primerElemento` to wrap it when the slice is empty. In `main`, check `errors.Is(err, ErrVacio)` and print `Vacio=true`.', hint: 'Return `"", fmt.Errorf("primerElemento: %w", ErrVacio)` when `len(s) == 0`; otherwise return the first item and `nil`.' },
      'go-u5-l3-ex2': { title: '— Custom error type with an HTTP status code', prompt: 'Define `ErrorHTTP` with `Codigo` and `Ruta`, plus an `Error()` method. Make `consultar("/admin")` wrap an `ErrorHTTP` with status `403`. In `main`, extract it with `errors.As` and print `Codigo=403 Ruta=/admin`.', hint: 'The method can return `fmt.Sprintf("HTTP %d en %s", e.Codigo, e.Ruta)`.' },
      'go-u5-l3-ex3': { title: '— Replace direct `==` comparison with `errors.Is`', prompt: 'The program prints `Bloqueado=false` because `login` wraps `ErrBloqueado` with `%w` but `main` uses `==`. Change the check to `errors.Is` so it prints `Bloqueado=true`.', hint: 'Replace `err == ErrBloqueado` with `errors.Is(err, ErrBloqueado)`.' },
      'go-u5-l3-ex4': { title: '— Classify failures with `errors.Is` and `errors.As`', prompt: 'Define sentinel `ErrSinStock` and custom error `ErrorCantidad{Pedida int}`. In `pedir(stock, cant int)`, wrap `ErrorCantidad` when `cant <= 0` and `ErrSinStock` when `cant > stock`. Evaluate `pedir(5, 0)` and `pedir(5, 9)` and classify the results with `errors.As` and `errors.Is`.', hint: 'Return `fmt.Errorf("pedir: %w", &ErrorCantidad{Pedida: cant})` for nonpositive amounts and wrap `ErrSinStock` when stock is insufficient.' },
    },
  },
  '*Type assertions*, *type switch* y recuperación acotada con `panic`/`recover`': {
    context: 'When decoding heterogeneous values, inspect an `any` value’s dynamic type safely. In a server or parser, `recover` can also catch an unexpected panic at a bounded boundary and convert it into a controlled error.',
    comparison: '- **`v, ok := x.(T)` vs `v := x.(T)`**: use the comma-ok form when the dynamic type is not guaranteed.\n- **`panic` vs `error`**: return errors for invalid input and operational failures; reserve panic and recovery for broken internal invariants or a deliberate recovery boundary.\n- **Common mistake**: calling `recover()` outside a deferred function; it returns `nil` and does not catch a panic.',
    examples: {
      'go-u5-l4-example-1': { title: 'Safe recovery from invalid input', explanation: 'Recovers a panic at a controlled function boundary and reports it safely.' },
      'go-u5-l4-example-2': { title: 'Convert a recovered panic into an error', explanation: 'Uses a deferred recovery function to return an error instead of crashing the caller.' },
    },
    exercises: {
      'go-u5-l4-ex1': { title: '— Safe type assertion with comma-ok', prompt: 'Implement `comoEntero(v any) (int, bool)` with `n, ok := v.(int)`. Try `any(25)` and `any("texto")`, then print `C1=25 (true) | C2=0 (false)`.', hint: 'Use `n, ok := v.(int)` and return both values.' },
      'go-u5-l4-ex2': { title: '— Mixed-value sum with a type switch', prompt: 'Implement `sumarMixto(items []any) float64` with a type switch. Add `int` values after converting them to `float64`, add `float64` values directly, and ignore other types. For `[]any{10, "ignorar", 2.5, 5}`, print `Suma: 17.5`.', hint: 'Range over `items` and use `switch v := item.(type)`.' },
      'go-u5-l4-ex3': { title: '— Fix `recover()` outside `defer`', prompt: 'The code calls `recover()` directly, outside a deferred function, so it does not catch the panic. Use `defer func() { ... }()` and a named `(err error)` return to print `Recuperado: fallo critico`.', hint: 'Move the `recover()` check into a deferred closure and assign the formatted message to the named `err` result.' },
      'go-u5-l4-ex4': { title: '— Safe division evaluator with a type switch and recovery', prompt: 'Implement `dividirSeguroAny(a, b any) (res int, err error)`. Defer a recovery guard that converts a panic to `fmt.Errorf("fallo: %v", r)`, assert both values are `int` using comma-ok, and divide them. Return a controlled error if either value has the wrong type. Try `(20, 4)`, `(10, 0)`, and `("x", 2)`.', hint: 'In the deferred closure, set `err` when `recover()` is non-nil; then check `ai, ok1 := a.(int)` and `bi, ok2 := b.(int)`.' },
    },
  },
  'Funciones y tipos genéricos (`[T any]`, restricciones y `cmp.Ordered`)': {
    context: 'Reusable data structures and helpers such as stacks, caches, filters, and `Min` or `Max` no longer need duplicated implementations for each type. Go generics retain compile-time type safety.',
    comparison: '- **`[T any]` vs `[T comparable]`**: `any` does not guarantee that `a == b` is valid; use `comparable` when equality is required.\n- **`int | float64` vs `~int | ~float64`**: without `~`, a defined type such as `type Puntos int` is excluded.\n- **Common mistake**: using generics when a small interface such as `io.Reader` or `fmt.Stringer` solves the problem more simply.',
    examples: {
      'go-u6-l1-example-1': { title: 'Generic function with `cmp.Ordered` and a `~` constraint', explanation: 'Uses an ordered type constraint and accepts defined types with a matching underlying type.' },
      'go-u6-l1-example-2': { title: 'Generic `Caja[T any]` and a generic filter', explanation: 'Defines a generic container and a reusable filter over a slice.' },
    },
    exercises: {
      'go-u6-l1-ex1': { title: '— Generic `Menor` function with `cmp.Ordered`', prompt: 'Implement `Menor[T cmp.Ordered](a, b T) T` to return the smaller value. Try `(14, 9)` and `("go", "c")`, then print `Int=9 | Str=c`.', hint: 'Return `a` when `a < b`; otherwise return `b`.' },
      'go-u6-l1-ex2': { title: '— Generic `Filtrar[T any]` filter', prompt: 'Implement `Filtrar[T any](items []T, pred func(T) bool) []T` to return a new slice containing values that satisfy `pred`. Filter the even numbers from `[1, 2, 3, 4, 5, 6]` and print `Pares: [2 4 6]`.', hint: 'Create a result slice, loop over `items`, and append each value for which `pred(v)` is true.' },
      'go-u6-l1-ex3': { title: '— Fix an `any` constraint used with `==`', prompt: 'The code does not compile because `ContarIguales` uses `[T any]` and compares `v == objetivo`. Change the constraint to `comparable` so it prints `Coincidencias: 3`.', hint: 'Replace `[T any]` with `[T comparable]`.' },
      'go-u6-l1-ex4': { title: '— Generic key-value pair and sorted map keys', prompt: 'Define `Par[K comparable, V any]` with `Clave` and `Valor`, plus `ClavesDe[K cmp.Ordered, V any](m map[K]V) []K` to collect and sort keys with `slices.Sort`. Print `Par=ok:200 | Claves=[a b]` for the provided values.', hint: 'Allocate a key slice, append each map key, sort it with `slices.Sort`, and return it.' },
    },
  },
  'Lectura y escritura de archivos en workspace temporal (`os`, `bufio.Scanner`, `filepath`)': {
    context: 'Automation scripts, report generators, and CLI tools often write results to disk or process logs line by line. `filepath.Join` builds portable paths across Windows, Linux, and macOS.',
    comparison: '- **`os.ReadFile` vs `bufio.Scanner`**: `ReadFile` loads the whole file into memory; `Scanner` processes it incrementally by line.\n- **Common mistake**: concatenating path fragments with `/` instead of using `filepath.Join`.\n- **Common mistake**: skipping `sc.Err()` after scanning, which can hide read failures.',
    examples: {
      'go-u6-l2-example-1': { title: 'Build and read a relative path with `filepath.Join` and `os`', explanation: 'Creates a directory and file, writes a value, then reads it back using standard file APIs.' },
      'go-u6-l2-example-2': { title: 'Read line by line with `os.Open` and `bufio.Scanner`', explanation: 'Uses a scanner and deferred close to process a file one line at a time.' },
    },
    exercises: {
      'go-u6-l2-ex1': { title: '— Write and read a note from a relative file', prompt: 'Write `"Go 1.23 listo"` to `"saludo.txt"` with `os.WriteFile`, read it with `os.ReadFile`, and print `Contenido: Go 1.23 listo`.', hint: 'Write the bytes with `os.WriteFile`, read them back with `os.ReadFile`, and format the returned content.' },
      'go-u6-l2-ex2': { title: '— Count non-empty lines with `bufio.Scanner`', prompt: 'Write `"alfa\n\nbeta\ngamma\n"` to `"items.txt"`, open it, defer `Close`, and count lines where `strings.TrimSpace(sc.Text()) != ""`. Print `No vacias: 3`.', hint: 'Increment the count for each non-empty trimmed line and check `sc.Err()` after scanning.' },
      'go-u6-l2-ex3': { title: '— Fix a non-portable path and missing directory', prompt: 'The code cannot write because `"salida"` does not exist and the path is concatenated manually. Use `os.MkdirAll` and `filepath.Join("salida", "metrica.txt")` so it prints `Guardado=true | Dato=ok`.', hint: 'Import `path/filepath`, create the directory with `os.MkdirAll`, and build the path with `filepath.Join`.' },
      'go-u6-l2-ex4': { title: '— Filter log entries into an output file', prompt: 'In `"tmp_logs"`, write the provided log lines to `app.log`. Implement `filtrarErrores(origen, destino string) (int, error)` to scan the source, collect lines beginning with `"ERROR"` in a `strings.Builder`, write them to `errores.log`, and return the number found. Print `Errores=2 | Destino=ERROR disco|ERROR red`.', hint: 'For each scanned line, use `strings.HasPrefix(linea, "ERROR")`; append matching lines and a newline to the builder.' },
    },
  },
  'Serialización JSON (`encoding/json` con struct tags) y expresiones regulares (`regexp`)': {
    context: 'REST APIs and configuration files commonly use JSON. Regular expressions can validate identifiers and version codes or extract fields from text. Both tools are part of Go’s standard library.',
    comparison: '- **`json.Marshal` vs `json.Unmarshal`**: `Marshal` returns encoded bytes; `Unmarshal` needs a pointer to the destination so it can populate it.\n- **Common mistake**: using lowercase struct fields; `encoding/json` ignores unexported fields.\n- **Common mistake**: compiling the same regular expression inside a large loop instead of compiling it once.',
    examples: {
      'go-u6-l3-example-1': { title: 'JSON round trip with struct tags and `omitempty`', explanation: 'Encodes and decodes a struct while applying its JSON field tags.' },
      'go-u6-l3-example-2': { title: 'Validate text and extract groups with `regexp`', explanation: 'Validates an identifier and extracts matched groups from a string.' },
    },
    exercises: {
      'go-u6-l3-ex1': { title: '— Marshal a struct with tags and `omitempty`', prompt: 'Define `PerfilJSON` with `Usuario`, `Activo`, and optional `Bio` JSON fields. Marshal `PerfilJSON{Usuario: "ada", Activo: true}` and print `{"usuario":"ada","activo":true}`.', hint: 'Keep struct fields exported with uppercase initials and use the requested JSON tags.' },
      'go-u6-l3-ex2': { title: '— Validate codes with `regexp.MustCompile`', prompt: 'Compile ``^[A-Z]{2}-\d{3}$`` and check `"GO-101"` (`true`) and `"go-12"` (`false`). Also extract numbers from `"id:42 lote:9"` and print `C1=true | C2=false | Nums=[42 9]`.', hint: 'Compile one expression for the code format and another for digit sequences, then use `FindAllString`.' },
      'go-u6-l3-ex3': { title: '— Fix unexported fields and the missing `Unmarshal` pointer', prompt: 'The program prints `nombre= total=0` because struct fields are lowercase and `json.Unmarshal` is missing `&`. Export `Nombre` and `Total`, add JSON tags, and pass `&pedido` so it prints `nombre=Teclado total=2`.', hint: 'Rename `nombre` to `Nombre`, `total` to `Total`, and pass a pointer to the destination struct.' },
      'go-u6-l3-ex4': { title: '— Decode JSON and extract a value with `regexp`', prompt: 'Decode the provided JSON into `CuentaJSON{Codigo string; Rol string}` with matching tags. Use `^USR-(\d+)$` to extract `"409"` from the code and print `Rol=editor | Num=409` when it matches.', hint: 'Call `FindStringSubmatch(c.Codigo)`; when it returns two items, the second item contains the captured number.' },
    },
  },
  'Goroutines, `sync.WaitGroup` y exclusión mutua segura con `sync.Mutex`': {
    context: 'A goroutine starts with a small stack, making concurrent work lightweight. However, `main` can exit before goroutines finish, and simultaneous writes to shared counters or maps can corrupt results.',
    comparison: '- **`wg.Add(1)` before vs inside the goroutine**: calling `Add` inside creates a race where `Wait` may return before the counter increases.\n- **Print in goroutines vs collect and sort**: concurrent printing can interleave unpredictably; collect under a mutex and sort after `Wait` for deterministic output.\n- **Common mistake**: copying a `Mutex` or `WaitGroup`; pass these synchronization values by pointer.',
    examples: {
      'go-u7-l1-example-1': { title: 'Safe concurrent counter with `WaitGroup` and `Mutex`', explanation: 'Synchronizes goroutines and protects updates to a shared counter.' },
      'go-u7-l1-example-2': { title: 'Collect concurrent results and sort them deterministically', explanation: 'Collects results from concurrent work and sorts them before printing.' },
    },
    exercises: {
      'go-u7-l1-ex1': { title: '— Synchronize three goroutines with `sync.WaitGroup`', prompt: 'Launch three goroutines that write `(i + 1) * 10` to their own index in `slots := [3]int{}`. Wait with `wg.Wait()` and print `Slots: [10 20 30]`.', hint: 'Call `wg.Add(1)` before each goroutine; inside it defer `wg.Done()` and write to the captured index.' },
      'go-u7-l1-ex2': { title: '— Protect an accumulator with `sync.Mutex`', prompt: 'Create `ContadorSeguro` with a mutex-protected `Sumar(n int)` and `Valor() int`. Launch five goroutines that each add `10`, wait for them, and print `Contador: 50`.', hint: 'Lock the mutex at the start of both methods and defer `Unlock`.' },
      'go-u7-l1-ex3': { title: '— Fix a late `wg.Add` and a mutex copied by value', prompt: 'The program fails to wait correctly and does not protect `suma` because `trabajar` receives `wg` by value and calls `Add` inside. Pass pointers to the wait group and mutex, and call `wg.Add(1)` before starting each goroutine so it prints `Suma: 6`.', hint: 'Change the parameters to `*sync.WaitGroup` and `*sync.Mutex`; move `wg.Add(1)` before `go trabajar(...)`.' },
      'go-u7-l1-ex4': { title: '— Process labels concurrently and print in sorted order', prompt: 'Process `[]string{"redis", "api", "sql"}` in goroutines: uppercase each value and append to `salida` under a mutex. After `wg.Wait()`, sort it with `slices.Sort` and print `Salida: [API REDIS SQL]`.', hint: 'Uppercase each value, lock while appending, then sort the collected slice after all goroutines finish.' },
    },
  },
  'Canales (`chan`), búferes, `close`, `range`, `select` y *worker pool* acotado': {
    context: 'Go’s concurrency model favors communicating through channels instead of sharing memory. Channels can build bounded worker pools that avoid overwhelming CPU or memory when many jobs arrive.',
    comparison: '- **Send to a closed channel vs receive from one**: sending panics; receiving returns the zero value and `ok == false`.\n- **Common mistake**: forgetting to close a jobs channel before waiting for workers ranging over it, causing a deadlock.\n- **Common mistake**: starting an unbounded goroutine for every item in a very large input.',
    examples: {
      'go-u7-l2-example-1': { title: 'Buffered channel, `close`, `range`, and deterministic `select`', explanation: 'Sends buffered values, closes the channel, and consumes the values safely.' },
      'go-u7-l2-example-2': { title: 'Bounded worker pool with two workers and a stable sum', explanation: 'Processes jobs with a fixed number of workers and aggregates the results.' },
    },
    exercises: {
      'go-u7-l2-ex1': { title: '— Unbuffered channel between a goroutine and `main`', prompt: 'Create `ch := make(chan string)`. Start a goroutine that sends `"listo"` through `ch`. Receive it in `main` and print `Estado: listo`.', hint: 'Start `go func() { ch <- "listo" }()` and then receive with `msg := <-ch`.' },
      'go-u7-l2-ex2': { title: '— Producer closes a channel; consumer uses `range`', prompt: 'Start a goroutine that sends `2`, `4`, `6`, and `8` to `ch := make(chan int, 4)`, then closes it. Sum the values in `main` with `for v := range ch` and print `Suma canal: 20`.', hint: 'Close the channel after sending all four values; consume it with `range`.' },
      'go-u7-l2-ex3': { title: '— Fix a deadlock from an open channel and a blocking `select`', prompt: 'The program blocks while ranging over `cola` because no one closes it, and its `select` on `avisos` has no `default`. Close `cola` after sending `10` and `20`, then add a default branch so it prints `Suma=30 | SinAvisos=true`.', hint: 'Call `close(cola)` after the sends and set `sinAvisos = true` in `default`.' },
      'go-u7-l2-ex4': { title: '— Bounded worker pool with sorted output', prompt: 'Process `nums := []int{4, 1, 3, 2}` with two workers that multiply each value by `10` and send it to `resultados`. Wait, close the results channel, collect and sort the values, then print `Resultados: [10 20 30 40]`.', hint: 'Run two workers over `trabajos`; after they finish, close `resultados`, collect its values with `range`, and sort them.' },
    },
  },
  '`context.WithTimeout`, pruebas deterministas en `main()` y mini-pipeline final': {
    context: 'Production concurrency should not hang forever. `context.Context` carries cancellation and deadlines so goroutines can stop when a request is aborted or a time limit expires. Table-driven checks also help preserve behavior during refactors.',
    comparison: '- **`context.WithCancel` vs `context.WithTimeout`**: `WithCancel` requires an explicit cancellation call; `WithTimeout` cancels when its duration expires and can also be canceled early.\n- **Common mistake**: forgetting `defer cancel()` and keeping the timer alive unnecessarily.\n- **Common mistake**: leaving a goroutine blocked on a channel send without selecting on `<-ctx.Done()`, causing a goroutine leak.',
    examples: {
      'go-u7-l3-example-1': { title: 'Cooperative cancellation with `WithCancel` and `WithTimeout`', explanation: 'Stops work in response to explicit cancellation or an expired deadline.' },
      'go-u7-l3-example-2': { title: 'Run table-driven checks deterministically from `main()`', explanation: 'Iterates over a fixed set of input and expected-result cases.' },
    },
    exercises: {
      'go-u7-l3-ex1': { title: '— Explicit cancellation with `context.WithCancel`', prompt: 'Create a cancelable context and defer `cancel()`. Start a goroutine that waits on `<-ctx.Done()` and sends `"cancelado"` through a buffered channel. Cancel in `main`, receive the message, and print `Estado=cancelado | Err=context canceled`.', hint: 'In the goroutine, wait for `ctx.Done()` before sending. In `main`, call `cancel()`, receive the state, and print `ctx.Err()`.' },
      'go-u7-l3-ex2': { title: '— Deadline with `context.WithTimeout`', prompt: 'Create a context with a `5*time.Millisecond` timeout and defer its cancel function. Wait for `ctx.Done()`, check `errors.Is(ctx.Err(), context.DeadlineExceeded)`, and print `Expirado=true`.', hint: 'After waiting on `ctx.Done()`, print the result of `errors.Is(ctx.Err(), context.DeadlineExceeded)`.' },
      'go-u7-l3-ex3': { title: '— Fix a table-driven boundary case and a missing `cancel`', prompt: '`esMayorEdad` should return true for values `>= 18`, but uses `>` and fails the boundary case `18`; the helper context also lacks `defer cancel()`. Fix both so it prints `Casos pasados: 3/3`.', hint: 'Change `edad > 18` to `edad >= 18` and defer `cancel()` immediately after creating the context.' },
      'go-u7-l3-ex4': { title: '— Concurrent mini-pipeline with deterministic checks', prompt: 'Implement `procesarBatch(ctx, entradas)` to return the context error when canceled; otherwise use two workers to multiply each input by `3`, collect and sort the results. Add `probarBatch()` to check `[1, 2, 3]` produces `[3, 6, 9]` and a canceled context returns `context.Canceled`. Print `Batch=[3 6 9] | SuiteOK=true`.', hint: 'Compare the normal result with `slices.Equal`; create and cancel a context to verify the canceled case with `errors.Is`.' },
    },
  },
};

const examTranslations: Record<string, {
  title: string;
  description: string;
  theoryQuestions: Record<string, { prompt: string; options: string[]; explanation: string }>;
  practicalTasks: Record<string, { title: string; prompt: string; hint: string }>;
}> = {
  'primeros-pasos-go': {
    title: '— Normalize and label a record', description: 'Formative unit exam: normalize and label a record. Consolidate Go fundamentals with executable challenges.',
    theoryQuestions: {
      'go-u1-q1': { prompt: 'What happens if you declare `import "strings"` in `main.go` but do not call any function from `strings`?', options: ['The compiler emits a minor warning and generates the executable anyway.', 'The program fails at runtime when it reaches `main()`.', 'Compilation fails because Go prohibits unused imports.', 'The `strings` package runs automatically when the binary starts.'], explanation: 'Go treats unused imports and local variables as compile errors to keep code clean and avoid dead dependencies.' },
      'go-u1-q2': { prompt: 'What values does this Go snippet print?', options: ['0|false|""', 'nil|nil|nil', '0|true|""', 'It fails to compile because the variables have no initial values.'], explanation: 'Go initializes variables without explicit values to their type’s zero value: `0` for numbers, `false` for `bool`, and `""` for `string`.' },
      'go-u1-q3': { prompt: 'Given `var a int = 5` and `var b float64 = 2.0`, how should you add them in Go?', options: ['`a + b`, because Go automatically promotes `int` to `float64`.', '`(float64) a + b`, using C-style conversion.', '`a.(float64) + b`, using a type assertion.', '`float64(a) + b`, using the explicit `T(value)` conversion.'], explanation: 'Go does not perform implicit numeric conversions. Use the explicit conversion syntax `TargetType(expression)`, such as `float64(a) + b`.' },
      'go-u1-q4': { prompt: 'What value does `NivelC` have in this `const` block?', options: ['10', '12', '3', '2'], explanation: '`iota` is `0` for `NivelA`, `1` for `NivelB`, and `2` for `NivelC`; therefore `NivelC` is `2 + 10 = 12`.' },
      'go-u1-q5': { prompt: 'If you run `s := "  Go  "; strings.TrimSpace(s); fmt.Println(len(s))`, what is printed?', options: ['`2`, because `TrimSpace` trims `s` in place.', '`6`, because strings are immutable and the return value was not assigned.', '`4`, because it only removes trailing spaces.', '`0`, because `TrimSpace` consumes the original string.'], explanation: 'Go strings are immutable. `strings.TrimSpace(s)` returns a new string and leaves `s` unchanged, so its length remains six bytes.' },
    },
    practicalTasks: {
      'go-u1-p1': { title: '— Unit invoice with explicit conversion', prompt: 'Declare `const IVA = 0.21`. With `cantidad := 4` (`int`) and `precioUnitario := 25.0` (`float64`), calculate the subtotal using an explicit conversion and then the total including tax. Print `Subtotal: 100.00 | Total: 121.00`.', hint: 'Calculate `subtotal := float64(cantidad) * precioUnitario` and `total := subtotal * (1 + IVA)`, then format both with `fmt.Printf`.' },
      'go-u1-p2': { title: '— Normalize and label a record', prompt: 'Define `CodigoBase = 100` and an `iota` block where `EstadoOK` is `0` and `EstadoAlerta` is `1`. Normalize `entrada := "  Servicio_Activo  "` by trimming, lowercasing, and replacing underscores with hyphens. Check whether it contains `"activo"`, create an ID with `strconv.Itoa`, and print `ID=100 | Nombre=servicio-activo | Activo=true`.', hint: 'Normalize with `strings.TrimSpace`, `strings.ToLower`, and `strings.ReplaceAll`; build the ID with `strconv.Itoa(CodigoBase + EstadoOK)`.' },
    },
  },
  'control-de-flujo-y-funciones': {
    title: '— Audit with a closure and LIFO `defer`', description: 'Formative unit exam: audit with a closure and LIFO `defer`. Consolidate Go control flow and functions with executable challenges.',
    theoryQuestions: {
      'go-u2-q1': { prompt: 'What is the scope of `n` in `if n := calcular(); n > 0 { ... } else { ... }`?', options: ['It is visible throughout the function containing the `if`.', 'It is visible in the `if` block and its `else` block only.', 'It exists only in the `if` block, not in `else`.', 'It automatically becomes a global variable.'], explanation: 'A variable declared in an `if` initializer is available in the `if`, `else if`, and `else` branches, then goes out of scope when the conditional ends.' },
      'go-u2-q2': { prompt: 'What does this code print?', options: ['AB', 'ABC', 'A', 'A compile error because `2` appears in two cases.'], explanation: 'Go checks cases from top to bottom and stops after the first matching case. A `switch` does not fall through unless `fallthrough` is written explicitly.' },
      'go-u2-q3': { prompt: 'When ranging over a Go string with `for i, ch := range texto`, what type is `ch`?', options: ['A `rune` decoded from UTF-8.', 'An unsigned `byte` (`uint8`).', 'A one-character `string`.', 'A pointer to a `byte`.'], explanation: 'Ranging over a string decodes each UTF-8 character and returns its byte offset in `i` and its Unicode code point as a `rune`.' },
      'go-u2-q4': { prompt: 'Given `func sumar(vals ...int) int` and `s := []int{3, 4, 5}`, how do you pass `s` to `sumar`?', options: ['`sumar(s)`', '`sumar(*s)`', '`sumar(&s)`', '`sumar(s...)`'], explanation: 'Append `...` to an existing slice to expand its elements into the arguments of a variadic parameter.' },
      'go-u2-q5': { prompt: 'What does `f()` print when it runs?', options: ['321', '322', '123', '312'], explanation: 'The function prints `3` immediately, then deferred calls run in LIFO order. Their captured values are `2` and `1`, producing `321`.' },
    },
    practicalTasks: {
      'go-u2-p1': { title: '— Variadic grade evaluator with `switch`', prompt: 'Implement `evaluarNotas(notas ...int) (float64, string)`: return `0, "Sin datos"` when there are no grades; otherwise calculate the decimal average and classify it as `"Sobresaliente"` (`>= 90`), `"Aprobado"` (`>= 70`), or `"Refuerzo"` (`< 70`). Evaluate `80, 95, 65` and print `Promedio: 80.0 | Estado: Aprobado`.', hint: 'Sum the grades in a `for _, n := range notas` loop, calculate the average as `float64(suma) / float64(len(notas))`, and classify it with `switch { ... }`.' },
      'go-u2-p2': { title: '— Audit with a closure and LIFO `defer`', prompt: 'Implement `crearLimitador(max int) func(int) bool` with a private running total. Accept and add a value when the new total stays within `max`; otherwise reject it without changing the total. In `main`, defer `fmt.Println("Fin auditoria")`, create a limit of `10`, and try `4`, `5`, and `3`, printing only accepted values (`+4`, `+5`) before the deferred message.', hint: 'Loop over `[3]int{4, 5, 3}` and use `if ok := usar(gasto); ok { fmt.Printf("+%d\\n", gasto) }`.' },
    },
  },
  'colecciones-en-go': {
    title: '— Deterministic table report with a map and `strings.Builder`', description: 'Formative unit exam: build a deterministic report with maps, slices, Unicode, and `strings.Builder`.',
    theoryQuestions: {
      'go-u3-q1': { prompt: 'What happens when you run `sub := base[0:2]; sub = append(sub, 99)` with `base := []int{1, 2, 3, 4}`?', options: ['Go always allocates a new array, so `base` stays `[1 2 3 4]`.', 'Because `cap(sub)` is `4`, `append` writes into the shared array and `base` becomes `[1 2 99 4]`.', 'The compiler rejects `append` on a sub-slice.', '`sub` panics because it exceeds its initial length.'], explanation: '`base[0:2]` inherits the remaining capacity of `base`; `append` reuses the next shared slot unless you cap the slice with `base[0:2:2]`.' },
      'go-u3-q2': { prompt: 'Why does `dst := make([]int, 0, 3); n := copy(dst, []int{10, 20, 30})` leave `n == 0`?', options: ['Because `copy` only works with string slices.', 'Because `copy` copies at most `min(len(dst), len(src))` elements, and `len(dst)` is `0`.', 'Because three-argument `make` creates a read-only slice.', 'Because the source slice was not sorted first.'], explanation: '`copy` uses slice length, not capacity. Allocate `dst` with length three, or use `slices.Clone`.' },
      'go-u3-q3': { prompt: 'What happens when `m["a"] = 1` runs after `var m map[string]int` with no `make` or map literal?', options: ['Go initializes the map automatically on the first assignment.', 'The program panics at runtime because it writes to a nil map.', 'It does not compile because `var` cannot declare maps.', 'The write is silently ignored and `len(m)` remains zero.'], explanation: 'Reading from a nil map returns the value’s zero value, but writing to one always panics with `assignment to entry in nil map`.' },
      'go-u3-q4': { prompt: 'What does the second value in `val, ok := precios["agua"]` tell you?', options: ['Whether the map is sorted alphabetically.', 'The numeric index of the key in memory.', 'Whether the key exists, or `val` is only the zero value for a missing key.', 'It locks the key so it cannot be deleted.'], explanation: 'Without `ok`, you cannot distinguish a stored price of zero from a missing key.' },
      'go-u3-q5': { prompt: 'What is the idiomatic way in Go 1.23+ to print a map’s keys and values in reproducible alphabetical order?', options: ['Range over the map directly because Go sorts its keys automatically.', 'Copy keys to a `[]string`, call `slices.Sort(claves)`, and iterate over the sorted slice.', 'Pass `sort` as a third argument to `range`.', 'Convert the map to a fixed array `[N]string`.'], explanation: 'Map iteration order is randomized. Sorting the key slice with `slices.Sort` produces the same output on every run.' },
      'go-u3-q6': { prompt: 'What is the difference between `len("Año")` and `utf8.RuneCountInString("Año")`?', options: ['Both return `3`.', '`len` returns `3` and `RuneCountInString` returns `4`.', '`len` returns `6` and `RuneCountInString` returns `3`.', '`len` returns `4` UTF-8 bytes and `RuneCountInString` returns `3` Unicode characters.'], explanation: '`A` and `o` use one byte each, while `ñ` uses two UTF-8 bytes: four bytes total and three runes.' },
    },
    practicalTasks: {
      'go-u3-p1': { title: '— Safely clean and sort scores', prompt: 'Given `crudos := []int{30, -1, 10, 20}`, clone it to `limpios`, find `-1` with `slices.Index`, and remove it with `slices.Delete`. Sort `limpios` and check whether it contains `20`. Print `Crudos=[30 -1 10 20] | Limpios=[10 20 30] | Tiene20=true`.', hint: 'Clone with `slices.Clone`, remove the matching index when found, sort the result, and check it with `slices.Contains`.' },
      'go-u3-p2': { title: '— Deterministic table report with a map and `strings.Builder`', prompt: 'Given `votos := map[string]int{"rust": 2, "go": 5, "c": 1}`, sort its keys and use `strings.Builder` to create `c=1;go=5;rust=2`. Also count the runes in `"Éxito"`. Print `Resumen: c=1;go=5;rust=2 | Runas=5`.', hint: 'Sort the keys, append each formatted `key=value` pair to the builder with `;` separators, and call `utf8.RuneCountInString`.' },
    },
  },
  'structs-punteros-y-metodos': {
    title: '— Encapsulated safe with invariants', description: 'Formative unit exam: build an encapsulated safe with invariants. Consolidate Go structs, pointers, methods, and package visibility.',
    theoryQuestions: {
      'go-u4-q1': { prompt: 'If `Motor` is anonymously embedded in `Coche`, which statement is correct?', options: ['You can access `c.Potencia` directly because embedded fields are promoted.', '`Coche` inherits from `Motor`, so assigning `Coche{}` to a `Motor` variable compiles.', 'You must always write `c.Motor.Potencia`; Go does not promote fields.', 'The compiler prohibits embedding more than one struct.'], explanation: 'Struct embedding promotes fields and methods for selector access, but it is composition rather than subtype inheritance.' },
      'go-u4-q2': { prompt: 'Which pointer operation is prohibited in standard Go without `unsafe`?', options: ['Taking a local variable’s address with `&x`.', 'Returning a pointer to `&MiStruct{}` created inside a function.', 'Pointer arithmetic such as `p++` or `p + 4`.', 'Comparing a pointer with `nil`.'], explanation: 'Go permits address and dereference operations and returning local pointers; escape analysis and garbage collection manage their lifetime. Pointer arithmetic is prohibited.' },
      'go-u4-q3': { prompt: 'What happens when `*p = 10` runs while `var p *int` is `nil`?', options: ['Go allocates an integer automatically and stores `10`.', 'The statement is ignored without an error.', 'The compiler rejects declaring `var p *int`.', 'The program panics with an invalid memory address or nil pointer dereference.'], explanation: 'Dereferencing a nil pointer panics at runtime, so check `p != nil` before dereferencing it.' },
      'go-u4-q4': { prompt: 'Why does the `Subir()` method fail to change `j`’s level?', options: ['It is missing `return j` at the end.', 'The `(j Jugador)` receiver is a copy, so the method changes only that copy.', 'Go methods cannot change `int` fields.', '`Nivel` starts with an uppercase letter.'], explanation: 'A value receiver operates on a copy. Use `(j *Jugador)` to mutate the original receiver.' },
      'go-u4-q5': { prompt: 'In package `pagos`, which declaration is exported to packages that import it?', options: ['`func calcularComision()`', '`type transaccion struct`', '`type Recibo struct` and its `Total int` field', 'The `codigoSecreto string` field inside `Recibo`'], explanation: 'Identifiers beginning with uppercase letters, such as `Recibo` and `Total`, are exported from their package.' },
      'go-u4-q6': { prompt: 'What is the idiomatic way to create a `Cache` with its internal map initialized?', options: ['Implement a magic `func (c *Cache) __init__()` method.', 'Define a constructor such as `func NewCache() *Cache` that initializes the map with `make`.', 'Use the `constructor Cache()` keyword.', 'Declare the map as a global variable outside the struct.'], explanation: 'Go has no constructor syntax; the convention is a `NewName(...) *Name` function.' },
    },
    practicalTasks: {
      'go-u4-p1': { title: '— Composite sensor with embedding and pointer receiver', prompt: 'Define `Ubicacion struct { Zona string }` and `Medidor struct { Ubicacion; Lecturas int; ultima float64 }`. Add `NewMedidor`, a `Registrar` pointer method, and `Resumen()` returning the formatted zone, reading count, and latest value. Record `21.5` and `23.0` in `"Norte"` and print the summary.', hint: 'Embed `Ubicacion` anonymously in `Medidor` so the promoted field is available as `m.Zona`.' },
      'go-u4-p2': { title: '— Encapsulated safe with invariants', prompt: 'Implement `CajaFuerte` with private `saldo` and `bloqueada` fields, a constructor that clamps negative balances to zero, `Bloquear()`, `Retirar(monto int) bool`, and `Saldo() int`. Start with `200`, withdraw `50` successfully, lock the safe, then reject a withdrawal of `20`. Print `R1=true | R2=false | Saldo=150`.', hint: 'Reject a withdrawal when locked, nonpositive, or greater than the balance; otherwise subtract the amount and return true.' },
    },
  },
  'interfaces-y-errores': {
    title: '— Heterogeneous normalizer with a type switch and `recover`', description: 'Formative unit exam: normalize heterogeneous values with a type switch and bounded recovery. Consolidate Go interfaces and error handling.',
    theoryQuestions: {
      'go-u5-q1': { prompt: 'How does a `Disco` struct implement the `io.Writer` interface in Go?', options: ['Write `type Disco struct implements io.Writer`.', 'Define the required `Write(p []byte) (int, error)` method on `Disco` or `*Disco`; no explicit declaration is needed.', 'Register `Disco` with `io.Register(Disco{})` in `main()`.', 'Embed `io.Writer` in `Disco`; this is required.'], explanation: 'Go interfaces are satisfied implicitly: any type with the required method set automatically implements the interface.' },
      'go-u5-q2': { prompt: 'Which method does the standard `fmt.Stringer` interface require?', options: ['`ToString() string`', '`Format() string`', '`String() string`', '`Print() error`'], explanation: '`fmt.Stringer` requires only `String() string`; formatting functions call it automatically when formatting a value.' },
      'go-u5-q3': { prompt: 'What is the difference between `fmt.Errorf("db: %w", err)` and `fmt.Errorf("db: %v", err)`?', options: ['`%w` preserves the original error in the chain for `errors.Is` and `errors.As`; `%v` only formats its text.', '`%v` automatically panics when `err` is nil.', '`%w` works only with integers.', 'There is no technical difference; they are aliases.'], explanation: '`%w` wraps the error so `errors.Is` and `errors.As` can inspect it; `%v` does not preserve the error chain.' },
      'go-u5-q4': { prompt: 'When should you use `errors.As(err, &target)` instead of `errors.Is(err, ErrX)`?', options: ['When you need to find a wrapped custom error type and read its fields.', 'When comparing an error with `nil`.', 'When converting any string to an error.', 'When recovering from a panic without `defer`.'], explanation: '`errors.Is` compares sentinel values; `errors.As` finds a matching type in the error chain and assigns it to a target.' },
      'go-u5-q5': { prompt: 'Given `var x any = "go"`, what happens when `n := x.(int)` runs without `, ok`?', options: ['`n` gets the zero value `0` without an error.', 'The line does not compile.', '`x` is automatically converted from `"go"` to `0`.', 'The program panics because the dynamic type is `string`, not `int`.'], explanation: 'A type assertion without comma-ok panics when the concrete type does not match. Use `n, ok := x.(int)` when it is uncertain.' },
      'go-u5-q6': { prompt: 'Where must `recover()` be called to intercept a panic?', options: ['On any line in `main()` after calling the risky function.', 'Directly inside a deferred function.', 'In an `else` branch after `if err != nil`.', 'In a `switch` header.'], explanation: '`recover()` returns the panic value only when called directly by a deferred function as the stack unwinds.' },
    },
    practicalTasks: {
      'go-u5-p1': { title: '— `fmt.Stringer` and polymorphic output to `io.Writer`', prompt: 'Define `Evento{Tipo string; Codigo int}` with `String()` returning `"[INFO:200]"`. Implement `registrar(w io.Writer, s fmt.Stringer)` to write the string representation. Use a `bytes.Buffer` and print `Log=[INFO:200]`.', hint: 'Write `s.String()` to any `io.Writer` with `fmt.Fprint`.' },
      'go-u5-p2': { title: '— Error chain with a custom type and `errors.As`', prompt: 'Define `ErrorAuth{Usuario string}` with an `Error()` method. Make `autenticar("bloqueado")` return it wrapped with `fmt.Errorf("auth: %w", ...)`. Extract it with `errors.As` and print `Rechazado: bloqueado`.', hint: 'Return `fmt.Errorf("auth: %w", &ErrorAuth{Usuario: user})` for the blocked user.' },
      'go-u5-p3': { title: '— Heterogeneous normalizer with a type switch and `recover`', prompt: 'Implement `extraerTextos(datos []any) (res []string, err error)` with a deferred recovery guard. Append strings directly, convert integers with `fmt.Sprintf("%d", v)`, and ignore other types. For `[]any{"go", 23, false}`, print `Res=[go 23] err=<nil>`.', hint: 'Use `switch v := d.(type)` and append only in the `string` and `int` cases.' },
    },
  },
  'genericos-y-stdlib': {
    title: '— JSON pipeline and regular-expression validation', description: 'Formative unit exam: build a JSON pipeline and validate data with regular expressions. Consolidate generics and standard-library tools.',
    theoryQuestions: {
      'go-u6-q1': { prompt: 'Which standard constraint lets `func Contiene[T ...](s []T, x T) bool` compare values with `v == x`?', options: ['`any`', '`comparable`', '`string`', '`error`'], explanation: '`any` does not guarantee equality operators are available. Use `comparable` to permit `==` and `!=`.' },
      'go-u6-q2': { prompt: 'What does `~` mean in `type Entero interface { ~int }`?', options: ['It makes the type parameter optional.', 'It automatically converts `float64` to `int`.', 'It accepts `int` and defined types whose underlying type is `int`, such as `type Edad int`.', 'It means the constraint accepts only `*int` pointers.'], explanation: '`~T` refers to types with underlying type `T`, including user-defined types based on `T`.' },
      'go-u6-q3': { prompt: 'Why use `bufio.Scanner` after `os.Open` instead of `os.ReadFile` for a large file?', options: ['It processes the file incrementally by line instead of loading all contents into memory at once.', '`os.ReadFile` only reads binary files and fails on UTF-8 text.', '`bufio.Scanner` closes the file automatically, so `defer f.Close()` is unnecessary.', '`os.ReadFile` requires a network connection.'], explanation: '`os.ReadFile` loads the entire file into one byte slice; `Scanner` advances line by line with bounded memory. Still defer `Close` and check `sc.Err()`.' },
      'go-u6-q4': { prompt: 'Why does `json.Marshal(Persona{nombre: "Ana"})` return `{}` when `nombre` starts with a lowercase letter?', options: ['`json.Marshal` only serializes integers.', '`json.Register` was not called.', 'Strings must use `[]rune`.', '`encoding/json` can inspect only exported fields, whose names begin with uppercase letters.'], explanation: 'The `encoding/json` package uses reflection from another package, so it cannot access unexported fields and ignores them.' },
      'go-u6-q5': { prompt: 'Given `re := regexp.MustCompile("ID:(\\d+)")`, what does `re.FindStringSubmatch("ID:77")` return?', options: ['`[]string{"77"}`', '`[]string{"ID:77", "77"}`: the full match at index `0`, then the first capture group at index `1`.', '`"77"` as a plain string.', '`true` as a boolean.'], explanation: '`FindStringSubmatch` returns a slice with the complete match first, followed by each parenthesized capture group.' },
    },
    practicalTasks: {
      'go-u6-p1': { title: '— Generic metrics registry in a temporary file', prompt: 'Implement `MaximoSlice[T cmp.Ordered](s []T) (T, bool)` to return the maximum, or the zero value and false for an empty slice. Create `u6_out`, write the calculated `max_int=40` and `max_str=zulu` lines to `resumen.txt` with a portable path, reopen it with `os.Open` and `bufio.Scanner`, and print each line.', hint: 'Format both lines, write them, open the file, defer `Close`, scan each line, and print `sc.Text()`.' },
      'go-u6-p2': { title: '— JSON pipeline with `regexp` validation', prompt: 'Define `ItemDTO` with JSON fields `codigo`, `cantidad`, and optional `etiqueta`. Decode the provided `SKU-88` payload, validate the code against `^SKU-\\d{2}$`, set `Etiqueta = "valido"` on a match, marshal the result, and print the JSON.', hint: 'Use `json.Unmarshal(raw, &dto)`, check `re.MatchString(dto.Codigo)`, and encode with `json.Marshal(dto)`.' },
    },
  },
  'concurrencia-y-pruebas-go': {
    title: '— Final integration suite: JSON, generics, and checks in `main()`', description: 'Formative unit exam: integrate JSON, generics, concurrency, and deterministic checks in a final Go project.',
    theoryQuestions: {
      'go-u7-q1': { prompt: 'Why must `wg.Add(1)` run before `go worker(&wg)`, rather than inside `worker`?', options: ['`wg.Add` cannot compile inside a goroutine.', 'If `Add` runs inside the goroutine, `wg.Wait()` in `main` may see a zero counter and return before it is incremented.', '`wg.Done()` only works when `Add` ran in `package init`.', '`wg.Add(1)` blocks the program when called inside an anonymous function.'], explanation: 'Scheduling a goroutine does not guarantee that it starts immediately. Increment the counter before starting it to avoid a race with `Wait`.' },
      'go-u7-q2': { prompt: 'How should you pass a `sync.Mutex` or `sync.WaitGroup` to a helper function?', options: ['Always pass it by value so each function has its own lock.', 'Pass it by pointer so functions share the same synchronization object.', 'Declare it with `const`.', 'Send it over an unbuffered channel before every `Lock()`.'], explanation: 'Copying a mutex or wait group duplicates its internal state and breaks synchronization; pass it by pointer.' },
      'go-u7-q3': { prompt: 'What happens if a goroutine sends `ch <- 5` after `close(ch)`?', options: ['The send is silently ignored.', 'The goroutine sleeps forever.', 'The program panics at runtime with `send on closed channel`.', 'The channel automatically reopens.'], explanation: 'The sender closes a channel when no more values will be sent. Sending to a closed channel always panics.' },
      'go-u7-q4': { prompt: 'After collecting partial results from several workers, how can you print the complete numeric list in a reproducible order?', options: ['Sort the collected slice with `slices.Sort(resultados)` before printing.', 'Increase the channel buffer to `1000`.', 'Remove `wg.Wait()` so they print faster.', 'Call `fmt.Print` directly from every goroutine.'], explanation: 'Goroutines may finish in different orders. Sorting the collected results with `slices.Sort` makes the output deterministic.' },
      'go-u7-q5': { prompt: 'Why is `defer cancel()` good practice immediately after `context.WithTimeout(...)`?', options: ['Without it the code does not compile.', '`WithTimeout` does not start its timer until `cancel()` is called.', 'It releases the timer resources if the operation finishes before the deadline.', 'It converts `DeadlineExceeded` to `nil`.'], explanation: 'Calling `cancel()` with `defer` releases the associated timer as soon as the operation finishes early.' },
      'go-u7-q6': { prompt: 'What is the idiomatic Go pattern where a test function loops over a slice of `{input, expected}` cases?', options: ['Singleton testing.', 'Reflection mocking.', 'Inheritance testing.', 'Table-driven tests.'], explanation: 'Table-driven tests put multiple inputs and edge cases in a structured table and reuse the same assertion logic.' },
    },
    practicalTasks: {
      'go-u7-p1': { title: '— Mutex-protected concurrent registry sorted by key', prompt: 'Given `eventos := []string{"auth", "db", "auth", "api", "db", "auth"}`, start one goroutine per event to increment a map protected by a mutex and wait group. Sort the keys and print exactly `api=1 auth=3 db=2`.', hint: 'After sorting the keys, format each key and count into a slice and join the parts with spaces.' },
      'go-u7-p2': { title: '— Worker pool with `context.WithTimeout` and result aggregation', prompt: 'Process `datos := []int{5, 10, 15}` with two workers that add `1`, using jobs and results channels that are closed correctly. Separately create a `5*time.Millisecond` timeout, wait for it, and verify `context.DeadlineExceeded`. Print `Suma=33 | TimeoutOK=true`.', hint: 'Each worker reads jobs and sends `n + 1`; after the workers finish, close results and sum them. Check the timeout with `errors.Is`.' },
      'go-u7-p3': { title: '— Final integration suite: JSON, generics, and checks in `main()`', prompt: 'Define `TareaJSON` with `nombre` and `prioridad` JSON tags, plus generic `OrdenarCopia[T cmp.Ordered]` that clones and sorts a slice. Implement `probarTodo()` to verify sorting `[3, 1, 2]` and decoding the provided JSON into the expected fields. Print `SuiteFinal=OK (true)` from `main`.', hint: 'Clone with `slices.Clone`, sort the copy, compare with `slices.Equal`, and check both decoded JSON fields.' },
    },
  },
};

export const englishTranslation: CurriculumTranslationSeed = {
  language: { name: 'Go' },
  sections: Object.fromEntries(sectionSeeds.map(({ concept, lessons }) => {
    const sectionCopy = unitTranslations[concept.slug];
    const examCopy = examTranslations[concept.slug];
    return [concept.slug, {
      ...(sectionCopy ? sectionCopy : {}),
      lessons: Object.fromEntries(lessons.map((lesson) => {
        const copy = copyByTitle.get(lesson.title);
        const details = lessonDetails[lesson.title];
        return [lesson.title, {
          ...(copy ? { title: copy.title } : {}),
          content: {
            ...(copy ? { theory: copy.theory, instructions: copy.instructions } : {}),
            ...(details ? { context: details.context, comparison: details.comparison } : {}),
            examples: Object.fromEntries((lesson.content.examples ?? []).flatMap((example) => {
              const translated = details?.examples[example.id];
              return translated ? [[example.id, translated]] : [];
            })),
            exercises: Object.fromEntries((lesson.content.exercises ?? []).flatMap((exercise) => {
              const translated = details?.exercises[exercise.id];
              return translated ? [[exercise.id, translated]] : [];
            })),
          },
        }];
      })),
      ...(examCopy ? {
        exam: {
          title: examCopy.title,
          description: examCopy.description,
          theoryQuestions: examCopy.theoryQuestions,
          practicalTasks: examCopy.practicalTasks,
        },
      } : {}),
    }];
  })),
};
