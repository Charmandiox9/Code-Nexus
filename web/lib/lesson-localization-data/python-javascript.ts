/** English overlays for current Python and JavaScript lessons beyond the original five. */
export type PythonJavascriptLessonCopy = {
  sourceTitle: string;
  title: string;
  theory: string;
  instructions: string;
};

export const pythonJavascriptLessonCopy: Record<string, PythonJavascriptLessonCopy[]> = {
  python: [
    {
      sourceTitle: 'Operadores lógicos y ternarios',
      title: 'Logical and conditional expressions',
      theory: 'The `and` and `or` operators short-circuit: they stop as soon as the result is known and may return an operand rather than a Boolean. `not` reverses truthiness. A conditional expression, `value_if_true if condition else value_if_false`, chooses one value in a single expression. Use `is None` when checking for the absence of a value so valid values such as `0` are not mistaken for missing data.',
      instructions: 'Given `tiene_ticket = True`, `edad = 21`, and `suspendido = False`, set `acceso` to `True` only when the person has a ticket, is at least 18, and is not suspended. Print `acceso`.',
    },
    {
      sourceTitle: 'Coincidencia estructural con `match / case`',
      title: 'Structural pattern matching with `match / case`',
      theory: '`match` compares a value against `case` patterns from top to bottom and runs the first pattern that matches. Literal patterns match exact values, `|` combines alternatives, `_` catches any remaining value, and sequence patterns can unpack tuples. A guard such as `if condicion` adds a condition to a pattern; put specific patterns before broad ones.',
      instructions: 'Given `comando = "stop"`, use `match / case` to print `"Iniciando"` for `"start"` or `"run"`, `"Deteniendo"` for `"stop"` or `"quit"`, and `"Desconocido"` for any other value.',
    },
    {
      sourceTitle: 'Bucle `for` y `range()`',
      title: 'The `for` loop and `range()`',
      theory: 'A `for` loop visits each item in an iterable. `range(start, stop, step)` produces integers up to, but not including, `stop`; a negative step counts backward. Initialize accumulators before the loop and update them during each iteration. Use `_` when the repeated value itself is not needed.',
      instructions: 'Print `Pulse OK` exactly three times, one message per line, using `for` and `range(3)`.',
    },
    {
      sourceTitle: 'Bucle `while`, `break`, `continue` y `else` en bucles',
      title: 'The `while` loop, `break`, `continue`, and loop `else`',
      theory: 'A `while` loop repeats while its condition is true, so update its state to guarantee progress. `break` ends the loop and `continue` skips to the next iteration. A loop `else` runs only when the loop finishes without `break`; this is useful for distinguishing a search that found a result from one that exhausted its range.',
      instructions: 'Advance `valor` by 10 until it reaches at least 40, count the iterations, and print the count.',
    },
    {
      sourceTitle: '`enumerate()`, `zip()`, `any()` y `all()`',
      title: '`enumerate()`, `zip()`, `any()`, and `all()`',
      theory: '`enumerate(iterable, start=1)` yields an index together with each item. `zip` combines parallel iterables and stops at the shortest one. `any` is true when at least one item is truthy; `all` is true only when every item is truthy, and `all([])` is true. These iterators avoid manual indexing and keep related values together.',
      instructions: 'Number the tasks starting at 1 and print each as `number. task` using `enumerate(tareas, start=1)`.',
    },
    {
      sourceTitle: 'Comprensiones de listas, conjuntos y diccionarios',
      title: 'List, set, and dictionary comprehensions',
      theory: 'Comprehensions build a collection from an iterable in one expression. An `if` clause filters items; set comprehensions remove duplicates, while dictionary comprehensions calculate a value for each key. Prefer a regular loop when a comprehension becomes difficult to read.',
      instructions: 'Remove surrounding spaces, convert each input to lowercase, and discard empty values from the provided list.',
    },
    {
      sourceTitle: 'Definición de funciones, `return` y múltiples retornos',
      title: 'Function definitions, `return`, and multiple return values',
      theory: '`def` creates a reusable block, and parameters receive its input values. `return` sends a result to the caller and ends the function. A function can return a tuple to communicate related results; the caller can unpack that tuple into separate names.',
      instructions: 'Define `celsius_a_fahrenheit(c)` and print the conversion of 25 degrees Celsius.',
    },
    {
      sourceTitle: 'Parámetros por defecto, con nombre, `*args` y `**kwargs`',
      title: 'Default and keyword parameters, `*args`, and `**kwargs`',
      theory: 'A parameter with a default makes an option optional, and keyword arguments make calls clearer. `*args` gathers extra positional arguments into a tuple; `**kwargs` gathers named options into a dictionary. Avoid mutable default values such as lists because the same object is reused across calls.',
      instructions: 'Implement `total(base, descuento=0.1, impuesto=0.1)` and print the total for a base of 100.',
    },
    {
      sourceTitle: 'Alcance LEGB, lambdas y closures',
      title: 'LEGB scope, lambdas, and closures',
      theory: 'Python resolves names in Local, Enclosing, Global, then Built-in scope (LEGB). A closure retains values from its enclosing scope after that scope has returned. `nonlocal` allows a nested function to reassign an enclosing name. A `lambda` is useful for a small expression such as a sorting key.',
      instructions: 'Implement `crear_etiquetador(prefijo)` so it returns a function that formats text as `[prefix] text`. Create `INFO` and `WARN` labelers and print both requested messages.',
    },
    {
      sourceTitle: 'Recursividad y funciones de orden superior',
      title: 'Recursion and higher-order functions',
      theory: 'A recursive function needs a base case and must make each call reduce the remaining problem. `map` transforms iterable items, `filter` selects them, and `sorted` accepts a function as its key. Higher-order functions accept or return other functions; use recursion only when it makes the structure clearer and reaches its base case.',
      instructions: 'Implement recursive `potencia(base, exp)` without `**` or loops, then print `potencia(2, 5)` and `potencia(3, 0)`.',
    },
    {
      sourceTitle: 'Listas y tuplas en profundidad',
      title: 'Lists and tuples in depth',
      theory: 'Lists are mutable sequences, while tuples group values that should remain unchanged. Tuples can contain nested tuples and can serve as dictionary keys when all their elements are immutable. `collections.namedtuple` and `typing.NamedTuple` give tuple fields readable names while preserving unpacking.',
      instructions: 'Display the second item in `frutas` by using its index.',
    },
    {
      sourceTitle: 'Conjuntos (`set`) y operaciones algebraicas',
      title: 'Sets and set operations',
      theory: 'A `set` stores unique items and supports fast membership checks. The operators `&`, `|`, `-`, and `^` mean intersection, union, difference, and symmetric difference. Sets are unordered, so sort results when output must be deterministic. Use tuples for immutable coordinates stored in a set.',
      instructions: 'Calculate and display the sorted list of technologies shared by both teams and the sorted union of their technologies.',
    },
    {
      sourceTitle: 'Diccionarios en profundidad',
      title: 'Dictionaries in depth',
      theory: 'A dictionary maps unique keys to values. `get(key, default)` reads an optional key without raising `KeyError`, while `pop()` returns and removes an entry. Values can be nested dictionaries for record-like data; check that each level exists before accessing it.',
      instructions: 'Use a list comprehension to create `cuadrados` with the squares of 1, 2, and 3.',
    },
    {
      sourceTitle: 'Biblioteca `collections` (`Counter`, `defaultdict`, `deque`)',
      title: 'The `collections` module: `Counter`, `defaultdict`, and `deque`',
      theory: '`Counter` counts occurrences and offers `most_common`. `defaultdict` creates a default value when a missing key is accessed, such as a list for grouping or an integer for counting. `deque` supports efficient operations at both ends; `popleft()` implements a FIFO queue, and `maxlen` keeps only the most recent items.',
      instructions: 'Count the votes with `Counter`, then print the most common vote, the total number of votes, and the count for the absent key `go`.',
    },
    {
      sourceTitle: 'Vectores 1D y matrices 2D con `numpy`',
      title: 'One-dimensional vectors and two-dimensional matrices with NumPy',
      theory: 'A NumPy `ndarray` has a shape and a homogeneous data type. `np.array` constructs vectors and matrices; slicing selects regions, `sum(axis=...)` aggregates along an axis, and `@` performs matrix multiplication. These vectorized operations apply one calculation to many values without a manual loop. Check shapes before combining matrices.',
      instructions: 'Create a NumPy vector containing 2, 4, and 6, then print its shape.',
    },
    {
      sourceTitle: 'Clases, `__init__`, atributos de instancia vs clase y `@property`',
      title: 'Classes, `__init__`, instance vs. class attributes, and `@property`',
      theory: '`class` defines a type, and `__init__` initializes each instance through `self`. Class attributes are shared; attributes assigned to `self` belong to each object. `@property` provides convenient attribute-style access, and a setter can validate state changes.',
      instructions: 'Create `Temporizador(minutos)` with `avanzar(delta)` that never goes below zero and `estado()` that returns `Listo` or the remaining time. Advance a five-minute timer by two minutes and print its state.',
    },
    {
      sourceTitle: 'Herencia, `super()`, composición y polimorfismo por duck typing',
      title: 'Inheritance, `super()`, composition, and duck-typed polymorphism',
      theory: 'A subclass extends or specializes inherited behavior; `super()` initializes or reuses the base implementation. Composition delegates work to collaborator objects. With duck typing, different objects can be used interchangeably when they provide the method the caller needs.',
      instructions: 'Implement `Video(Recurso)` using `super()` to store the title, then print `Decoradores (12m)` for the requested video.',
    },
    {
      sourceTitle: 'Métodos dunder (`__str__`, `__repr__`, `__len__`, `__eq__`) y `@dataclass` moderno',
      title: 'Dunder methods and modern `@dataclass`',
      theory: 'Special methods connect a class to language operations: `__str__` provides readable display, `__repr__` provides a useful representation, `__len__` defines its length, and `__eq__` defines equality. `dataclass` generates methods from declared fields; `field(default_factory=list)` creates a separate list for every instance.',
      instructions: 'Create `Mazo(cartas)` with `__len__` and `__str__` so the provided three-card deck displays `Mazo con 3 cartas`.',
    },
    {
      sourceTitle: 'Manejo de excepciones (`try`/`except`/`else`/`finally`, `raise ... from`)',
      title: 'Exception handling with `try`, `except`, `else`, `finally`, and `raise ... from`',
      theory: '`try` runs operations that may fail; `except` handles specific exception types, `else` runs only when no exception occurred, and `finally` always runs. `raise` creates an error. `raise NewError(...) from err` preserves the original cause for diagnosis.',
      instructions: 'Implement `dividir(a, b)`: return `None` for division by zero; on success print `OK` in `else` and return the result. Always print `fin` in `finally`.',
    },
    {
      sourceTitle: 'Gestores de contexto (`with`) y `@contextmanager`',
      title: 'Context managers with `with` and `@contextmanager`',
      theory: '`with` calls `__enter__` when entering a block and `__exit__` when leaving it, including when an exception occurs. `contextlib.contextmanager` builds the same protocol around a generator: code before `yield` prepares the resource, and `finally` releases it.',
      instructions: 'Use `StringIO("alfa\\nbeta\\ngamma")` inside `with`; remove line endings with `splitlines()` and print the number of lines.',
    },
    {
      sourceTitle: 'Generadores (`yield`) y decoradores (`@wraps`)',
      title: 'Generators with `yield` and decorators with `@wraps`',
      theory: '`yield` produces values on demand and pauses a function while preserving its state. Generator expressions process sequences without intermediate lists. A decorator wraps a function; `functools.wraps` preserves the wrapped function’s name and metadata.',
      instructions: 'Define `multiplos(base, cantidad)` to yield the first `cantidad` positive multiples, then print the first four multiples of 3.',
    },
    {
      sourceTitle: 'Lectura y escritura de archivos con `open()`, `with open(...)` y `pathlib.Path`',
      title: 'Reading and writing files with `open()`, `with open(...)`, and `pathlib.Path`',
      theory: '`open(path, mode, encoding="utf-8")` opens a file. `with open(...) as file` closes it when the block ends. Use `read()`, `readline()`, and `write()` to access text; `pathlib.Path` provides an object-oriented path API. Mode `w` replaces content, `a` appends, and `r` reads.',
      instructions: 'Write `Hola` to `datos.txt` using UTF-8, then read the file and print its contents.',
    },
  ],
  javascript: [
    {
      sourceTitle: 'Condicionales `if`/`else if`/`else`, `switch` y operador ternario',
      title: '`if`/`else if`/`else`, `switch`, and the ternary operator',
      theory: '`if`/`else if`/`else` checks Boolean conditions from top to bottom and runs only the first matching branch. `switch` compares a value with each `case` using strict equality (`===`); add `break` to prevent accidental fall-through. The ternary operator (`condition ? yes : no`) is an expression suited to short choices; use `if/else` for longer logic.',
      instructions: 'If `totalCompra` is at least `50`, `envio` must be `"gratis"`; otherwise it must be `"5 USD"`. Use the ternary operator and print `envio`.',
    },
    {
      sourceTitle: 'Truthy/Falsy, corto circuito (`&&`, `||`), nullish coalescing (`??`) y optional chaining (`?.`)',
      title: 'Truthy and falsy values, short-circuiting, nullish coalescing, and optional chaining',
      theory: 'JavaScript treats values such as `false`, `0`, `""`, `null`, and `undefined` as falsy; most other values are truthy. `&&` and `||` short-circuit and return an operand. Use `??` to provide a fallback only for `null` or `undefined`, preserving valid values such as `0`. Optional chaining (`?.`) safely reads a property that may be absent.',
      instructions: 'Print, on one line separated by spaces, the result of `Boolean()` for `0`, `"0"`, `""`, and `[]`.',
    },
    {
      sourceTitle: 'Bucles clásicos y modernos (`for`, `while`, `for...of`, `break` y `continue`)',
      title: 'Classic and modern loops: `for`, `while`, `for...of`, `break`, and `continue`',
      theory: 'Use a classic `for` loop when you need an index or explicit counter, and `while` when repetition depends on a condition. `for...of` visits iterable values directly. `break` exits a loop; `continue` skips the rest of the current iteration. Ensure loop state changes so a condition-driven loop eventually ends.',
      instructions: 'Use a `for` loop from `1` through `5` inclusive to sum all the numbers into `total`, then print the result.',
    },
    {
      sourceTitle: 'Declaración, expresión y parámetros por defecto / rest (`...args`)',
      title: 'Function declarations, expressions, default parameters, and rest parameters',
      theory: 'A function declaration is available throughout its scope through hoisting; a function expression is assigned to a value and follows that binding’s scope rules. Default parameters apply when an argument is omitted or `undefined`. A rest parameter (`...args`) gathers remaining arguments into an array and must appear last.',
      instructions: 'Define `areaRectangulo(ancho, alto)` to return `ancho * alto`. Call it with `6` and `4`, then print the result in the console.',
    },
    {
      sourceTitle: 'Arrow functions y retorno implícito',
      title: 'Arrow functions and implicit returns',
      theory: 'Arrow functions provide concise function expressions. A single-expression body without braces returns that expression implicitly; a body in braces needs an explicit `return`. Parenthesize an object literal to return it implicitly. Arrow functions do not create their own `this`.',
      instructions: 'Declare `aSegundos` as an arrow function without braces that converts minutes to seconds (`minutos * 60`). Print `aSegundos(4)`.',
    },
    {
      sourceTitle: 'Alcance léxico y closures',
      title: 'Lexical scope and closures',
      theory: 'JavaScript resolves a name from the current lexical scope outward through its enclosing scopes. A closure is a function together with access to the variables in scope where it was created, so it can retain private state after the outer function returns. `let` creates a new block-scoped binding on each loop iteration.',
      instructions: 'Implement `crearEtiquetador(modulo)` to return an arrow function that formats `[module] message`. Create `logAuth` for `AUTH` and print `logAuth("Inicio")`.',
    },
    {
      sourceTitle: 'Callbacks y funciones de orden superior',
      title: 'Callbacks and higher-order functions',
      theory: 'A callback is a function passed to another function to be called later or used as part of its work. A higher-order function accepts a function, returns one, or both. Pass the callback itself rather than invoking it early; use composition to connect small operations.',
      instructions: 'Implement `aplicar(valor, operacion)` so it returns `operacion(valor)`. Pass `7` and an arrow function that adds `3`, then print the result.',
    },
    {
      sourceTitle: 'Arreglos básicos, inmutabilidad práctica y copias superficiales',
      title: 'Arrays, practical immutability, and shallow copies',
      theory: 'Arrays are mutable, but copying before an update can keep the original unchanged. Spread syntax creates a shallow copy: nested objects are still shared references. `.at()` reads an item by position and supports negative indexes; `.slice()` returns a shallow copy without changing the source, while `.splice()` mutates it.',
      instructions: 'Given `versiones = ["v1", "v2", "v3", "v4"]`, print the first and last items (using `.at(-1)`) separated by `" -> "`.',
    },
    {
      sourceTitle: 'Transformación y filtrado: `map()` y `filter()` en pipelines limpios',
      title: 'Transforming and filtering with clean `map()` and `filter()` pipelines',
      theory: '`map()` returns a new array containing the result of applying a callback to every item. `filter()` returns the items whose callback result is truthy. Chaining them creates a readable pipeline; keep callbacks pure when the goal is to transform data without changing the original array.',
      instructions: 'Given `precios = [10, 20, 50]`, use `.map()` to multiply each value by `1.1` (use `Math.round(p * 1.1)` for exact integers), then print the values joined by `"-"`.',
    },
    {
      sourceTitle: 'Búsqueda y validación: `find()`, `findIndex()`, `some()`, `every()` e `includes()`',
      title: 'Searching and validation with `find()`, `findIndex()`, `some()`, `every()`, and `includes()`',
      theory: '`find()` returns the first matching item or `undefined`; `findIndex()` returns its index or `-1`. `some()` checks whether at least one item matches, and `every()` checks whether all items match. `includes()` tests whether an array contains a value. Handle the missing-result cases explicitly before reading a result.',
      instructions: 'Given `permitidos = ["GET", "POST"]` and `tiempos = [12, 18, 25]`, print whether `"POST"` is in `permitidos` and whether every time is below `30`, separated by a space.',
    },
    {
      sourceTitle: 'Reducción y aplanamiento: `reduce()`, `flat()`, `flatMap()` y ordenamiento seguro',
      title: 'Reducing, flattening, and sorting safely with `reduce()`, `flat()`, and `flatMap()`',
      theory: '`reduce()` folds an array into one accumulated value; provide an initial accumulator to make empty-array behavior explicit. `flat()` flattens nested arrays, and `flatMap()` maps each item and flattens one level. `sort()` mutates its input, so use a copy or `toSorted()` when the original order must be preserved; provide a numeric comparator for numbers.',
      instructions: 'Given `minutos = [12, 18, 25, 5]`, use `.reduce()` with an initial value of `0` to calculate and print the total.',
    },
    {
      sourceTitle: 'Objetos literales, propiedades calculadas, `Object.keys`/`values`/`entries` y `Object.fromEntries`',
      title: 'Object literals, computed properties, and object entry utilities',
      theory: 'Object literals group related properties. Shorthand properties reuse a variable’s name; computed property names use brackets to evaluate a key. `Object.keys`, `Object.values`, and `Object.entries` return an object’s keys, values, and key-value pairs. `Object.fromEntries` converts pairs back into an object.',
      instructions: 'With `id = 42` and `campo = "nivel"`, create `ficha` using shorthand for `id` and a computed `[campo]` property set to `"avanzado"`. Print `${ficha.id}: ${ficha.nivel}`.',
    },
    {
      sourceTitle: 'Desestructuración de objetos/arreglos, alias, valores por defecto y spread/rest (`{ ...obj }`)',
      title: 'Object and array destructuring, aliases, defaults, and spread/rest',
      theory: 'Destructuring assigns object properties or array positions to local names. Aliases rename a binding, and defaults apply when a property is `undefined`. Rest collects remaining properties or items; spread copies enumerable properties into a new object. Spread copies only one level, so nested objects remain shared.',
      instructions: 'Destructure `cola = ["urgente", "media", "baja"]` into `principal` and the remaining `pendientes`. Print `${principal} (${pendientes.length})`.',
    },
    {
      sourceTitle: '`Map` y `Set` modernos',
      title: 'Modern `Map` and `Set`',
      theory: '`Set` stores unique values and is useful for removing duplicates and checking membership. `Map` stores key-value pairs and supports keys of any value type; use `.set()`, `.get()`, `.has()`, and `.size` instead of object-property access. Both preserve insertion order.',
      instructions: 'Given `codigos = [101, 102, 101, 103, 102]`, use `Set` to get unique codes in order. Print `[...unicos].join("-")` and `unicos.size` separated by `" | "`.',
    },
    {
      sourceTitle: 'Serialización con JSON y copia profunda',
      title: 'JSON serialization and deep copies',
      theory: '`JSON.stringify()` serializes JSON-compatible values to text, and `JSON.parse()` reconstructs data from that text. Parsing can fail for invalid JSON, so handle `SyntaxError` when input may be malformed. `structuredClone()` creates a deep copy of supported data, unlike object spread, which only copies the top level.',
      instructions: 'Parse `texto = \'{"modo":"claro","nivel":1}\'`, change `nivel` to `2`, and print the new JSON string with `JSON.stringify()`.',
    },
    {
      sourceTitle: 'Fechas en UTC (`Date` ISO-8601) e internacionalización (`Intl`)',
      title: 'UTC dates with ISO 8601 and internationalization with `Intl`',
      theory: 'A `Date` represents a timestamp; ISO 8601 strings with a `Z` suffix indicate UTC. Use UTC getters when the result must not depend on the machine’s local time zone. `Intl.DateTimeFormat` and `Intl.NumberFormat` format dates and numbers for a chosen locale; set the time zone explicitly for deterministic output.',
      instructions: 'Create `f` from `"2026-08-05T09:15:00Z"` and use `getUTCFullYear()`, `getUTCMonth() + 1`, and `getUTCDate()` to print `Año: 2026 | Mes: 8 | Día: 5`.',
    },
    {
      sourceTitle: 'Contexto `this`, `.bind()`, `.call()`, `.apply()` y comportamiento en arrow functions',
      title: '`this`, `.bind()`, `.call()`, `.apply()`, and arrow-function behavior',
      theory: 'For a regular function, `this` depends on how the function is called. `.call()` invokes it with a chosen receiver and separate arguments; `.apply()` does the same with an argument array; `.bind()` returns a function with a fixed receiver. Arrow functions capture `this` from their surrounding lexical scope and cannot be rebound this way.',
      instructions: 'Given `etiqueta(area)` and `empleado = { nombre: "Sofía" }`, use `.call()` to print `Sofía [Backend]`.',
    },
    {
      sourceTitle: 'Prototipos y clases ES2022 (`class`, `constructor`, `extends`, `super`, getters/setters, campos privados `#`)',
      title: 'Prototypes and ES2022 classes',
      theory: 'JavaScript objects delegate property lookup through their prototype chain. `class` syntax defines constructors and methods on that chain; `extends` creates a subclass, and `super()` calls the parent constructor. Getters and setters expose validated access, while `#` fields are private to the class body.',
      instructions: 'Create `Producto` with a constructor that stores `nombre` and `precio`, plus an `etiqueta()` method that returns `name: $price`. Instantiate `Producto("SSD", 80)` and print its label.',
    },
    {
      sourceTitle: 'Símbolos, iteradores y funciones generadoras',
      title: 'Symbols, iterators, and generator functions',
      theory: '`Symbol()` creates a unique value, commonly used for non-colliding keys. The iterable protocol uses `[Symbol.iterator]()` to return an iterator whose `next()` method yields `{ value, done }`. A generator function (`function*`) implements this protocol automatically, pausing at each `yield`.',
      instructions: 'Write `function* semaforo()` to yield `"rojo"`, `"amarillo"`, and `"verde"` in order. Iterate with `[...semaforo()]` and print the values joined by `" -> "`.',
    },
    {
      sourceTitle: 'Errores personalizados y manejo síncrono estructurado',
      title: 'Custom errors and structured synchronous handling',
      theory: 'Throw built-in errors such as `TypeError` for invalid types and `RangeError` for values outside an allowed range. Define domain-specific errors by extending `Error`, set a useful `name`, and use `instanceof` to identify them. `try/catch/finally` handles failures and ensures cleanup; `{ cause }` preserves the underlying error.',
      instructions: 'Complete `dividir(a, b)` to throw a `TypeError` for non-number operands and a `RangeError` when `b === 0`. Run the included loop to print all three cases.',
    },
    {
      sourceTitle: 'Event Loop, call stack, microtasks vs macrotasks y callbacks asíncronos',
      title: 'The Event Loop, call stack, microtasks, macrotasks, and asynchronous callbacks',
      theory: 'Synchronous statements run on the call stack. When the stack is empty, the Event Loop processes queued work: promise reactions and `queueMicrotask` callbacks run as microtasks before timer callbacks, which are commonly called macrotasks. A callback-style API may report an error first and its result second; asynchronous work does not interrupt the current synchronous code.',
      instructions: 'Print `"Inicio"`, schedule `"Diferido"` with `setTimeout(..., 5)`, then print `"Sigue síncrono"`. The output should show the Event Loop’s actual order.',
    },
    {
      sourceTitle: 'Promesas (`new Promise`, `.then()`, `.catch()`, `.finally()`, `Promise.resolve`/`reject`)',
      title: 'Promises with `new Promise`, chaining methods, and resolve/reject helpers',
      theory: 'A Promise represents a result that may become available later. Its executor receives `resolve` and `reject`; `.then()` handles fulfillment, `.catch()` handles rejection, and `.finally()` runs after either outcome. Returning a value or another promise from `.then()` determines the next promise in the chain. `Promise.resolve()` and `Promise.reject()` create settled promises directly.',
      instructions: 'Start with `Promise.resolve("  codenexus  ")`, trim spaces in the first `.then()`, convert to uppercase in the second, and print the result in the third.',
    },
    {
      sourceTitle: '`async` / `await`, `try/catch` asíncrono y combinadores (`Promise.all`, `Promise.allSettled`, `Promise.race`)',
      title: '`async`/`await`, asynchronous error handling, and Promise combinators',
      theory: 'An `async` function always returns a Promise, and `await` pauses that function until a Promise settles without blocking the JavaScript thread. Use `try/catch` around awaited work to handle rejection. `Promise.all` waits for every input but rejects when one rejects; `Promise.allSettled` reports each outcome; `Promise.race` settles with the first result.',
      instructions: 'Define `async function obtenerTotal()` to await `Promise.resolve(40)`, add `10`, and return `50`. Call it with `.then(console.log)` or from another async function to print `50`.',
    },
    {
      sourceTitle: 'Sistema de archivos con `node:fs` (`fs` / `fs/promises`) y diseño modular ESM',
      title: 'File access with `node:fs` and modular ESM design',
      theory: 'Node.js provides synchronous file operations through `node:fs` and Promise-based operations through `node:fs/promises`. Read text with the `"utf8"` encoding to get a string instead of a `Buffer`. Await writes to the same file sequentially when order matters. The CodeNexus runner executes `main.js` as CommonJS, where `require()` works; ESM projects use `import` and `export`.',
      instructions: 'Use `node:fs` to write `"Hola FS"` to `"nota.txt"`, read it into `texto` with UTF-8 encoding, and print it.',
    },
  ],
};
