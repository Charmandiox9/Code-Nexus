/** English lesson prose keyed by the exact Spanish title persisted in each seed. */
export type ExactTitleLessonCopy = {
  sourceTitle: string;
  title: string;
  theory: string;
  instructions: string;
};

export const typescriptLessonCopy: ExactTitleLessonCopy[] = [
  {
    sourceTitle: "Funciones tipadas: opcionales, por defecto, `void` y sobrecargas simples",
    title: "Typed functions: optional and default parameters, `void`, and basic overloads",
    theory: "A function signature describes its parameters and return type. Add `?` to make an argument optional; a parameter with a default value can also be omitted. `void` indicates that a function does not provide a value for callers to use. Overloads declare several public signatures and one implementation that handles all supported forms.",
    instructions: "Complete the function for the provided input and preserve its parameter and return types.",
  },
  {
    sourceTitle: "Uniones (`|`), intersecciones (`&`) y alias `type`",
    title: "Unions (`|`), intersections (`&`), and `type` aliases",
    theory: "A union `A | B` accepts either alternative, so check which one you received before using members specific to a type. An intersection `A & B` combines the requirements of both types. A `type` alias names a contract so it can be reused.",
    instructions: "Use the provided union and narrow it before handling each alternative.",
  },
  {
    sourceTitle: "Type narrowing integrado (`typeof`, `in`, `instanceof`, igualdad y truthiness)",
    title: "Built-in type narrowing (`typeof`, `in`, `instanceof`, equality, and truthiness)",
    theory: "Narrowing reduces a union inside a branch. `typeof` distinguishes primitive values, `in` checks for a property, `instanceof` identifies instances, and literal comparisons distinguish known values. Truthiness checks can also exclude falsy values, but take care with empty strings and zero.",
    instructions: "Check the discriminating property first so TypeScript can narrow the value in each branch.",
  },
  {
    sourceTitle: "Predicados de tipo (`val is Tipo`) y funciones asertivas (`asserts val is Tipo`)",
    title: "Type predicates (`val is Type`) and assertion functions (`asserts val is Type`)",
    theory: "A predicate function returns a boolean and declares `value is Type`, allowing a true branch to narrow the value. An assertion function uses `asserts value is Type`; if it returns, the type is guaranteed, and a failed check should throw. The annotation must match the runtime check in the function body.",
    instructions: "Implement a predicate whose runtime check agrees with the type it promises.",
  },
  {
    sourceTitle: "Tipado estricto de `RegExp` (`groups`) y `Date` en UTC",
    title: "Strict typing for `RegExp` (`groups`) and UTC `Date` values",
    theory: "In `RegExp.exec`, `groups` may be `undefined`, so check it before reading a named capture. For reproducible dates, parse an ISO string with a `Z` time zone and use UTC methods such as `getUTCFullYear()`. The machine's local time zone should not change the result.",
    instructions: "Use optional access for the possibly missing capture and UTC methods to keep the result independent of local time.",
  },
  {
    sourceTitle: "Interfaces, propiedades opcionales/`readonly`, extensión y diferencias prácticas con `type`",
    title: "Interfaces, optional and `readonly` properties, extension, and practical differences from `type`",
    theory: "An interface describes an object's shape and can mark properties optional with `?` or immutable with `readonly`. Interfaces can extend other interfaces, and compatible declarations can merge. A `type` alias can also describe unions and intersections, while interfaces are often convenient for extensible object contracts.",
    instructions: "Define and extend the object contract while preserving the optional and read-only property rules.",
  },
  {
    sourceTitle: "Firmas de índice, `Record<K, V>` e interfaces para funciones y callbacks",
    title: "Index signatures, `Record<K, V>`, and interfaces for functions and callbacks",
    theory: "An index signature describes the type of values accessed through keys. `Record<K, V>` builds an object type for keys `K` whose values have type `V`. Interfaces can also describe callable functions and callbacks, making their argument and return contracts explicit.",
    instructions: "Model the requested keyed data and callback with explicit TypeScript contracts.",
  },
  {
    sourceTitle: "Clases en TypeScript: modificadores (`public`, `private`, `protected`, `readonly`) y constructor abreviado",
    title: "TypeScript classes: modifiers (`public`, `private`, `protected`, `readonly`) and parameter properties",
    theory: "Class modifiers control member visibility and mutability: `public` is available everywhere, `private` is restricted to the class, `protected` is also available to subclasses, and `readonly` prevents reassignment. A constructor parameter with a modifier can declare and initialize a property in one step.",
    instructions: "Complete the class using the requested visibility modifiers and expose the required behavior.",
  },
  {
    sourceTitle: "Clases abstractas, `implements` múltiple y polimorfismo verificado",
    title: "Abstract classes, multiple `implements`, and checked polymorphism",
    theory: "An abstract class can share state and concrete behavior but cannot be instantiated directly; concrete subclasses implement its abstract members. A class may implement multiple interfaces, satisfying each contract. Code typed against a shared contract can then work polymorphically with different implementations.",
    instructions: "Implement both contracts on the concrete class and use the instance through its shared typed interface.",
  },
  {
    sourceTitle: "Módulos (`import type` / `.d.ts`), `declare`, `namespace` y *declaration merging*",
    title: "Modules (`import type` / `.d.ts`), `declare`, `namespace`, and declaration merging",
    theory: "Use `import type` for imports needed only by the type checker. Declaration files (`.d.ts`) describe types for JavaScript APIs, while `declare` describes values supplied at runtime elsewhere. Namespaces group related names, and declaration merging combines compatible declarations such as interfaces.",
    instructions: "Use the requested module or declaration construct while keeping type-only declarations separate from runtime values.",
  },
  {
    sourceTitle: "Funciones genéricas `<T>` e inferencia automática de tipo en invocaciones",
    title: "Generic functions `<T>` and automatic type inference at call sites",
    theory: "A generic function introduces a type parameter such as `<T>` and reuses it across its inputs and output. TypeScript can infer the type argument from the supplied values, preserving the relationship without requiring a separate annotation at every call.",
    instructions: "Implement the generic function so its result retains the input's inferred type.",
  },
  {
    sourceTitle: "Interfaces y clases genéricas (`Box<T>`, `Repositorio<T>`, parámetros por defecto `<T = string>`)",
    title: "Generic interfaces and classes (`Box<T>`, `Repository<T>`, default parameters `<T = string>`)",
    theory: "Generic interfaces and classes carry a type parameter through their properties and methods, so values keep their type when stored or retrieved. A default type argument such as `<T = string>` is used when a caller does not provide one.",
    instructions: "Complete the generic contract or class so it stores and returns values of the same type.",
  },
  {
    sourceTitle: "Restricciones con `extends` y contratos estructurales (`<T extends { id: string }>`)",
    title: "Constraints with `extends` and structural contracts (`<T extends { id: string }>`)",
    theory: "A generic constraint such as `T extends { id: string }` requires every accepted type to provide the stated structure. The function can safely use those guaranteed members while preserving any additional properties on `T`.",
    instructions: "Constrain the generic type to the required structure and preserve the complete input value.",
  },
  {
    sourceTitle: "Operador `keyof`, acceso indexado seguro `<T, K extends keyof T>` y extracción de propiedades",
    title: "The `keyof` operator, safe indexed access `<T, K extends keyof T>`, and property extraction",
    theory: "`keyof T` produces a union of the keys of `T`. Constrain `K` with `K extends keyof T` so an accessor accepts only real keys, and use `T[K]` as its result to preserve the exact property type.",
    instructions: "Restrict the key to `keyof` the object and return the matching indexed property type.",
  },
  {
    sourceTitle: "Uniones discriminadas (etiqueta discriminante `kind`/`status` para estados excluyentes sin estados imposibles)",
    title: "Discriminated unions (a `kind`/`status` tag for exclusive states without impossible states)",
    theory: "A discriminated union gives each variant a literal tag such as `kind` or `status`. Checking that tag narrows the object to the corresponding shape, while modeling mutually exclusive variants prevents combinations of fields that should never occur.",
    instructions: "Model each valid state as a tagged variant and handle the supplied state using its discriminant.",
  },
  {
    sourceTitle: "Verificación exhaustiva con `never` (`assertNever` para que el compilador avise si falta un caso)",
    title: "Exhaustiveness checking with `never` (`assertNever` lets the compiler flag a missing case)",
    theory: "After every variant of a union has been handled, the remaining value narrows to `never`. An `assertNever` helper in the default branch makes the compiler report when a new variant is added but not handled.",
    instructions: "Handle every union variant and use the `never` check to keep the switch exhaustive.",
  },
  {
    sourceTitle: "Manejo funcional de errores con patrón `Result<T, E>`",
    title: "Functional error handling with the `Result<T, E>` pattern",
    theory: "A `Result<T, E>` union represents either success with a value of type `T` or failure with an error of type `E`. Its discriminant lets callers handle both outcomes explicitly without relying on exceptions for expected failures.",
    instructions: "Return and inspect the appropriate `Result` variant, preserving the success value or error.",
  },
  {
    sourceTitle: "`Promise<T>`, `async`/`await` estricto y preservación del tipo de retorno resuelto",
    title: "`Promise<T>`, strict `async`/`await`, and preserving the resolved return type",
    theory: "An asynchronous function returns a `Promise<T>`, where `T` is the resolved value type. `await` unwraps that value inside an async function, allowing TypeScript to retain the result type through the asynchronous flow.",
    instructions: "Type the asynchronous operation and preserve the resolved value's type when awaiting it.",
  },
  {
    sourceTitle: "Tipado de errores en `catch (err: unknown)` y validación de datos externos",
    title: "Typing caught errors as `unknown` and validating external data",
    theory: "A caught value may be anything, so strict TypeScript treats it as `unknown`. Check its runtime type before reading properties. External data also needs runtime validation because static types are erased and cannot validate incoming values by themselves.",
    instructions: "Narrow the caught value or external input with runtime checks before using its properties.",
  },
  {
    sourceTitle: "Composición concurrente tipada (`Promise.all` con tuplas tipadas y `Promise.allSettled` con narrowing por `status`)",
    title: "Typed concurrent composition (`Promise.all` with typed tuples and `Promise.allSettled` narrowed by `status`)",
    theory: "`Promise.all` preserves the positional types of a tuple of promises and rejects if any input rejects. `Promise.allSettled` instead returns a result for every input; narrow each result by its `status` before reading `value` or `reason`.",
    instructions: "Combine the asynchronous results while preserving tuple positions or narrowing settled results by `status`.",
  },
  {
    sourceTitle: "Sistema de archivos tipado con `node:fs` y `fs/promises`",
    title: "Typed file system access with `node:fs` and `fs/promises`",
    theory: "Node's `node:fs` module provides file system APIs, and `fs/promises` exposes promise-based operations suitable for `async`/`await`. Handle rejected operations and use the returned types for file contents and metadata explicitly.",
    instructions: "Use the typed promise-based file system operation to process the requested file content.",
  },
  {
    sourceTitle: "Utility Types esenciales (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `NonNullable`, `ReturnType`, `Parameters`)",
    title: "Essential utility types (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `NonNullable`, `ReturnType`, `Parameters`)",
    theory: "Utility types transform existing types: `Partial` makes properties optional, `Required` makes them required, `Readonly` prevents reassignment, `Pick` selects keys, and `Omit` removes keys. `NonNullable` removes `null` and `undefined`; `ReturnType` and `Parameters` extract a function's return and parameter types.",
    instructions: "Derive the requested type from the supplied contract using the appropriate utility type.",
  },
  {
    sourceTitle: "Mapped Types y modificadores (`[K in keyof T]`, `+readonly`, `-?`, reasignación con `as`)",
    title: "Mapped types and modifiers (`[K in keyof T]`, `+readonly`, `-?`, and key remapping with `as`)",
    theory: "A mapped type iterates over keys with `[K in keyof T]` to create a new type. Modifiers can add or remove optionality and read-only status, and an `as` clause can remap each key, including with template literal types.",
    instructions: "Map over the source keys and apply the requested modifiers or key remapping.",
  },
  {
    sourceTitle: "Conditional Types (`T extends U ? X : Y`), extracción con `infer` y Template Literal Types",
    title: "Conditional types (`T extends U ? X : Y`), extraction with `infer`, and template literal types",
    theory: "A conditional type selects a type based on whether `T` extends `U`. The `infer` keyword captures a type that matches part of a pattern, while template literal types combine string literal types into new allowed strings.",
    instructions: "Use a conditional type to extract or select the requested type and form the required literal string type.",
  },
  {
    sourceTitle: "Validación composicional de esquemas en runtime con inferencia estática",
    title: "Composable runtime schema validation with static type inference",
    theory: "TypeScript types disappear after compilation, so they cannot validate external data at runtime. A schema must check an `unknown` value explicitly. Schemas can be composed, and a type such as `Infer<S>` can derive the static result type; use that data only after validation succeeds.",
    instructions: "Validate the unknown input with the composed schema and use the inferred result only when validation succeeds.",
  },
];

export const javaLessonCopy: ExactTitleLessonCopy[] = [
  {
    sourceTitle: "`switch` moderno con flechas (`->`) y expresiones `yield`",
    title: "Modern arrow `switch` (`->`) and `yield` expressions",
    theory: "The traditional colon-form `switch` can fall through into later cases when `break` is omitted. Arrow cases (`->`), available in modern Java, execute only the matching branch. A switch expression can provide a value directly and must be exhaustive; use `yield` to return a value from a multi-statement arrow block.",
    instructions: "Print Allowed when the score is at least 60; otherwise print Retry.",
  },
  {
    sourceTitle: "Bucles `for`, `while`, `do-while`, `for-each`, `break` y `continue`",
    title: "`for`, `while`, `do-while`, and for-each loops, `break`, and `continue`",
    theory: "Java provides several loop forms. Use `for` when the range or number of steps is known, `while` when repetition depends on a changing condition, `do-while` when the body must run at least once, and for-each to visit every element of an array or collection. `continue` skips to the next iteration; `break` exits the innermost loop.",
    instructions: "Use a for loop to print 2, 4, and 6 on separate lines.",
  },
  {
    sourceTitle: "Métodos estáticos, firma, `return`, `void` y alcance de parámetros",
    title: "Static methods, signatures, `return`, `void`, and parameter scope",
    theory: "A method groups a task under a name. Its signature includes the method name and ordered parameter types, preceded by its return type. A `void` method returns no value; a method with a return type must return a compatible value on every path. Java passes arguments by value, so a primitive parameter receives a copy and changing it does not change the caller's variable.",
    instructions: "Define and call a void method that prints Start.",
  },
  {
    sourceTitle: "Sobrecarga de métodos (*overloading*) y `varargs`",
    title: "Method overloading and `varargs`",
    theory: "Method overloading defines multiple methods with the same name but different parameter lists; return type alone cannot distinguish overloads. A `varargs` parameter such as `int... values` accepts a variable number of arguments and behaves like an array inside the method. It must be the final parameter, and a method can have only one.",
    instructions: "Define and call a void method that prints Start.",
  },
  {
    sourceTitle: "Arreglos 1D y matrices 2D",
    title: "One-dimensional arrays and two-dimensional matrices",
    theory: "A Java array stores a fixed-size sequence of values of one type, indexed from zero through `length - 1`. A two-dimensional array is an array of row arrays; use each row's own `length` because rows may differ in size. Traverse arrays to calculate totals or other summaries, and use `Arrays.toString` or `Arrays.deepToString` to display them.",
    instructions: "Create a two-dimensional array with two rows and display the sum of the first row.",
  },
  {
    sourceTitle: "Recursividad limpia",
    title: "Well-structured recursion",
    theory: "A recursive method calls itself to solve a smaller version of the same problem. It needs a base case that stops recursion and a recursive step that moves its arguments toward that case. Each call gets its own stack frame; without a reachable base case, calls continue until a `StackOverflowError` occurs.",
    instructions: "Define and call a void method that prints Start.",
  },
  {
    sourceTitle: "Clases, objetos, constructores y encapsulación",
    title: "Classes, objects, constructors, and encapsulation",
    theory: "A class defines the fields and methods of its objects. `new` creates an instance and runs its constructor, which has the same name as the class and no return type. Use `this` to distinguish a field from a same-named parameter. Encapsulation keeps fields private and exposes controlled methods that can enforce valid state.",
    instructions: "Define a class with a field, create an instance, and print the field.",
  },
  {
    sourceTitle: "Miembros `static`, `final` y composición entre clases",
    title: "`static` and `final` members and composition between classes",
    theory: "A `static` member belongs to the class and is shared rather than stored separately on each instance; static methods cannot use `this` or directly access instance fields. A `final` instance field can be assigned once, often in its constructor. Composition models a has-a relationship by storing one object as a field of another and delegating focused work to it.",
    instructions: "Define a class with a field, create an instance, and print the field.",
  },
  {
    sourceTitle: "Herencia, `super` y `@Override`",
    title: "Inheritance, `super`, and `@Override`",
    theory: "Inheritance lets a subclass extend a superclass and reuse its accessible members. A subclass constructor can call `super(...)` first to initialize the parent state, and `super.method()` can call the parent's implementation. Mark overridden methods with `@Override` so the compiler catches signature mistakes; use inheritance for a true is-a relationship.",
    instructions: "Define a class with a field, create an instance, and print the field.",
  },
  {
    sourceTitle: "Polimorfismo dinámico, clases `abstract` e `interface`",
    title: "Dynamic polymorphism, `abstract` classes, and interfaces",
    theory: "With dynamic polymorphism, a reference typed as a superclass or interface invokes the implementation belonging to the object's actual class. An abstract class can share state and behavior but cannot be instantiated directly. An interface defines a capability contract, and a class may implement multiple interfaces.",
    instructions: "Define a class with a field, create an instance, and print the field.",
  },
  {
    sourceTitle: "Contratos explícitos, múltiples interfaces y documentación Javadoc",
    title: "Explicit contracts, multiple interfaces, and Javadoc documentation",
    theory: "A Java class can extend one superclass but implement multiple interfaces, each defining a separate capability contract. Interface static methods are called on the interface and are not inherited by implementing classes; conflicting default methods must be resolved explicitly. Validate preconditions and document contracts with Javadoc tags such as `@param`, `@return`, and `@throws`.",
    instructions: "Implement two interfaces and use both methods on the same object.",
  },
  {
    sourceTitle: "Clases y métodos genéricos `<T>`",
    title: "Generic classes and methods `<T>`",
    theory: "Generics let a class or method preserve the type of values it accepts and returns, avoiding unsafe `Object` casts. Java generic arguments must be reference types, so primitive values use wrapper classes such as `Integer`; autoboxing and unboxing convert between them. Bounded parameters such as `<T extends Comparable<T>>` allow only supported operations.",
    instructions: "Define a `Box<T>` class that stores and returns a value of type `T`.",
  },
  {
    sourceTitle: "`List` y `ArrayList`",
    title: "`List` and `ArrayList`",
    theory: "`List<E>` is an ordered sequence that permits duplicates and supports index access. `ArrayList<E>` implements it with a resizable array, so declaring variables by the `List` interface keeps code flexible. Use methods such as `add`, `get`, `set`, and `size`; avoid removing items from a list inside a for-each loop, and use `removeIf` or an iterator instead.",
    instructions: "Create an `ArrayList` of names, add two values, and print its size.",
  },
  {
    sourceTitle: "`Set` y `Map` deterministas",
    title: "Deterministic `Set` and `Map` collections",
    theory: "A `Set` stores unique values, while a `Map<K, V>` associates unique keys with values. Choose an implementation whose iteration behavior matches the task: `HashSet` and `HashMap` do not promise order, `LinkedHashSet` and `LinkedHashMap` preserve insertion order, and `TreeSet` and `TreeMap` sort keys or values by ordering.",
    instructions: "Choose deterministic set and map implementations to produce the requested ordered output.",
  },
  {
    sourceTitle: "Ordenamiento con `Comparable` y `Comparator`",
    title: "Sorting with `Comparable` and `Comparator`",
    theory: "`Comparable<T>` defines a type's natural ordering through `compareTo`. A `Comparator<T>` defines an external ordering and can support several sort criteria without changing the class. Comparators can be composed with methods such as `comparing` and `thenComparing`; return a negative, zero, or positive result to express ordering.",
    instructions: "Sort the supplied values with the requested natural or comparator-based ordering.",
  },
  {
    sourceTitle: "`LinkedList`, `Queue`/`Deque` y comparación con `Vector` y `ArrayList`",
    title: "`LinkedList`, `Queue`/`Deque`, and comparison with `Vector` and `ArrayList`",
    theory: "`Queue` models first-in, first-out processing, and `Deque` supports adding or removing at both ends. `LinkedList` implements both interfaces, while `ArrayList` is usually better for indexed access. `Vector` is a legacy synchronized resizable array; choose a collection based on the operations the program needs.",
    instructions: "Use the appropriate queue or deque operations to process the values in the requested order.",
  },
  {
    sourceTitle: "Manejo de excepciones (`try`/`catch`/`finally`, checked vs unchecked y excepciones personalizadas)",
    title: "Exception handling (`try`/`catch`/`finally`, checked and unchecked exceptions, and custom exceptions)",
    theory: "Put code that may fail in `try` and handle matching exceptions with `catch`; `finally` runs whether or not an exception occurs. Checked exceptions must be caught or declared, while unchecked exceptions extend `RuntimeException`. Custom exception classes can express domain-specific failures with clear meaning.",
    instructions: "Handle the requested exception case and produce the specified output.",
  },
  {
    sourceTitle: "`try-with-resources` y `AutoCloseable`",
    title: "`try-with-resources` and `AutoCloseable`",
    theory: "A resource that implements `AutoCloseable` can be declared in a try-with-resources statement. Java closes it automatically when the block ends, including when an exception occurs, avoiding missed cleanup and keeping resource ownership clear.",
    instructions: "Use try-with-resources to open and automatically close the supplied resource.",
  },
  {
    sourceTitle: "`enum` con campos/métodos y `record` moderno",
    title: "`enum` values with fields and methods, and modern `record` types",
    theory: "An enum defines a fixed set of named constants and can also have fields, constructors, and methods. A record concisely declares a data carrier whose components become final fields with accessors, along with generated methods such as `equals`, `hashCode`, and `toString`.",
    instructions: "Model the fixed options with an enum and the requested data with a record.",
  },
  {
    sourceTitle: "Lectura y escritura de archivos con `FileWriter`, `FileReader`, `BufferedReader` y `Scanner`",
    title: "Reading and writing files with `FileWriter`, `FileReader`, `BufferedReader`, and `Scanner`",
    theory: "`FileReader` and `FileWriter` handle character-based file input and output. `BufferedReader` reads text efficiently by buffering and provides line-based reading, while `Scanner` can parse tokens or lines. Close file resources reliably, preferably with try-with-resources.",
    instructions: "Read or write the requested file content using the appropriate character-based I/O class.",
  },
  {
    sourceTitle: "Expresiones lambda e interfaces funcionales",
    title: "Lambda expressions and functional interfaces",
    theory: "A functional interface has exactly one abstract method and can be implemented with a lambda expression. Lambdas provide concise behavior for APIs such as `Runnable`, `Predicate`, and `Function`; captured local variables must be final or effectively final.",
    instructions: "Implement the functional behavior with a lambda and apply it to the supplied value.",
  },
  {
    sourceTitle: "`Optional<T>`",
    title: "`Optional<T>`",
    theory: "`Optional<T>` represents a value that may be present or absent. Use `ofNullable` for possibly null values and methods such as `map`, `orElse`, and `orElseGet` to transform or provide a fallback. Avoid calling `get()` without first establishing that a value exists.",
    instructions: "Use `Optional` to transform the possibly absent value and produce the requested fallback or result.",
  },
  {
    sourceTitle: "Pipelines con `Stream`",
    title: "Stream pipelines",
    theory: "A stream pipeline combines a source, intermediate operations, and a terminal operation. Operations such as `filter`, `map`, and `sorted` describe transformations; terminal operations such as `collect`, `count`, and `forEach` trigger processing. Streams are generally consumed once and should avoid interfering with their source.",
    instructions: "Build a stream pipeline that filters and transforms the supplied values to produce the requested result.",
  },
];

export const typescriptLessonCopyBySourceTitle = Object.fromEntries(
  typescriptLessonCopy.map(({ sourceTitle, ...copy }) => [sourceTitle, copy]),
);

export const javaLessonCopyBySourceTitle = Object.fromEntries(
  javaLessonCopy.map(({ sourceTitle, ...copy }) => [sourceTitle, copy]),
);
