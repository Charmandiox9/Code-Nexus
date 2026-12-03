import type { CurriculumTranslationSeed } from '../../types';
import type { LanguageSeed } from '../../types';
import { unit1 } from '../../typescript/unit-1';
import { unit2 } from '../../typescript/unit-2';
import { unit3 } from '../../typescript/unit-3';
import { unit4 } from '../../typescript/unit-4';
import { unit5 } from '../../typescript/unit-5';
import { unit6 } from '../../typescript/unit-6';
import { unit7 } from '../../typescript/unit-7';

/** English display copy for typescript; seed keys preserve the Spanish curriculum identity. */
const existingTranslation: CurriculumTranslationSeed = {
  "language": {
    "name": "TypeScript"
  },
  "sections": {
    "fundamentos-ts": {
      "title": "Getting started with TypeScript",
      "description": "Display information, recognize basic types, and describe data with annotations."
    },
    "funciones-y-narrowing": {
      "title": "Functions and unions",
      "description": "Type parameters and return values, and combine types to model flexible inputs.",
      "lessons": {
        "Funciones tipadas: opcionales, por defecto, `void` y sobrecargas simples": {
          "title": "Typed functions: optional and default parameters, `void`, and basic overloads",
          "content": {
            "theory": "A function signature describes its parameters and return type. Add `?` to make an argument optional; a parameter with a default value can also be omitted. `void` indicates that a function does not provide a value for callers to use. Overloads declare several public signatures and one implementation that handles all supported forms.",
            "instructions": "Complete the function for the provided input and preserve its parameter and return types."
          }
        },
        "Uniones (`|`), intersecciones (`&`) y alias `type`": {
          "title": "Unions (`|`), intersections (`&`), and `type` aliases",
          "content": {
            "theory": "A union `A | B` accepts either alternative, so check which one you received before using members specific to a type. An intersection `A & B` combines the requirements of both types. A `type` alias names a contract so it can be reused.",
            "instructions": "Use the provided union and narrow it before handling each alternative."
          }
        },
        "Type narrowing integrado (`typeof`, `in`, `instanceof`, igualdad y truthiness)": {
          "title": "Built-in type narrowing (`typeof`, `in`, `instanceof`, equality, and truthiness)",
          "content": {
            "theory": "Narrowing reduces a union inside a branch. `typeof` distinguishes primitive values, `in` checks for a property, `instanceof` identifies instances, and literal comparisons distinguish known values. Truthiness checks can also exclude falsy values, but take care with empty strings and zero.",
            "instructions": "Check the discriminating property first so TypeScript can narrow the value in each branch."
          }
        },
        "Predicados de tipo (`val is Tipo`) y funciones asertivas (`asserts val is Tipo`)": {
          "title": "Type predicates (`val is Type`) and assertion functions (`asserts val is Type`)",
          "content": {
            "theory": "A predicate function returns a boolean and declares `value is Type`, allowing a true branch to narrow the value. An assertion function uses `asserts value is Type`; if it returns, the type is guaranteed, and a failed check should throw. The annotation must match the runtime check in the function body.",
            "instructions": "Implement a predicate whose runtime check agrees with the type it promises."
          }
        },
        "Tipado estricto de `RegExp` (`groups`) y `Date` en UTC": {
          "title": "Strict typing for `RegExp` (`groups`) and UTC `Date` values",
          "content": {
            "theory": "In `RegExp.exec`, `groups` may be `undefined`, so check it before reading a named capture. For reproducible dates, parse an ISO string with a `Z` time zone and use UTC methods such as `getUTCFullYear()`. The machine's local time zone should not change the result.",
            "instructions": "Use optional access for the possibly missing capture and UTC methods to keep the result independent of local time."
          }
        }
      }
    },
    "interfaces-y-clases-ts": {
      "title": "Interfaces, classes, and objects",
      "description": "Define object shapes, extend contracts, and encapsulate state with classes.",
      "lessons": {
        "Interfaces, propiedades opcionales/`readonly`, extensión y diferencias prácticas con `type`": {
          "title": "Interfaces, optional and `readonly` properties, extension, and practical differences from `type`",
          "content": {
            "theory": "An interface describes an object's shape and can mark properties optional with `?` or immutable with `readonly`. Interfaces can extend other interfaces, and compatible declarations can merge. A `type` alias can also describe unions and intersections, while interfaces are often convenient for extensible object contracts.",
            "instructions": "Define and extend the object contract while preserving the optional and read-only property rules."
          }
        },
        "Firmas de índice, `Record<K, V>` e interfaces para funciones y callbacks": {
          "title": "Index signatures, `Record<K, V>`, and interfaces for functions and callbacks",
          "content": {
            "theory": "An index signature describes the type of values accessed through keys. `Record<K, V>` builds an object type for keys `K` whose values have type `V`. Interfaces can also describe callable functions and callbacks, making their argument and return contracts explicit.",
            "instructions": "Model the requested keyed data and callback with explicit TypeScript contracts."
          }
        },
        "Clases en TypeScript: modificadores (`public`, `private`, `protected`, `readonly`) y constructor abreviado": {
          "title": "TypeScript classes: modifiers (`public`, `private`, `protected`, `readonly`) and parameter properties",
          "content": {
            "theory": "Class modifiers control member visibility and mutability: `public` is available everywhere, `private` is restricted to the class, `protected` is also available to subclasses, and `readonly` prevents reassignment. A constructor parameter with a modifier can declare and initialize a property in one step.",
            "instructions": "Complete the class using the requested visibility modifiers and expose the required behavior."
          }
        },
        "Clases abstractas, `implements` múltiple y polimorfismo verificado": {
          "title": "Abstract classes, multiple `implements`, and checked polymorphism",
          "content": {
            "theory": "An abstract class can share state and concrete behavior but cannot be instantiated directly; concrete subclasses implement its abstract members. A class may implement multiple interfaces, satisfying each contract. Code typed against a shared contract can then work polymorphically with different implementations.",
            "instructions": "Implement both contracts on the concrete class and use the instance through its shared typed interface."
          }
        },
        "Módulos (`import type` / `.d.ts`), `declare`, `namespace` y *declaration merging*": {
          "title": "Modules (`import type` / `.d.ts`), `declare`, `namespace`, and declaration merging",
          "content": {
            "theory": "Use `import type` for imports needed only by the type checker. Declaration files (`.d.ts`) describe types for JavaScript APIs, while `declare` describes values supplied at runtime elsewhere. Namespaces group related names, and declaration merging combines compatible declarations such as interfaces.",
            "instructions": "Use the requested module or declaration construct while keeping type-only declarations separate from runtime values."
          }
        }
      }
    },
    "genericos-ts": {
      "title": "Generics and utility types",
      "description": "Write functions, interfaces, and classes that preserve type information across values.",
      "lessons": {
        "Funciones genéricas `<T>` e inferencia automática de tipo en invocaciones": {
          "title": "Generic functions `<T>` and automatic type inference at call sites",
          "content": {
            "theory": "A generic function introduces a type parameter such as `<T>` and reuses it across its inputs and output. TypeScript can infer the type argument from the supplied values, preserving the relationship without requiring a separate annotation at every call.",
            "instructions": "Implement the generic function so its result retains the input's inferred type."
          }
        },
        "Interfaces y clases genéricas (`Box<T>`, `Repositorio<T>`, parámetros por defecto `<T = string>`)": {
          "title": "Generic interfaces and classes (`Box<T>`, `Repository<T>`, default parameters `<T = string>`)",
          "content": {
            "theory": "Generic interfaces and classes carry a type parameter through their properties and methods, so values keep their type when stored or retrieved. A default type argument such as `<T = string>` is used when a caller does not provide one.",
            "instructions": "Complete the generic contract or class so it stores and returns values of the same type."
          }
        },
        "Restricciones con `extends` y contratos estructurales (`<T extends { id: string }>`)": {
          "title": "Constraints with `extends` and structural contracts (`<T extends { id: string }>`)",
          "content": {
            "theory": "A generic constraint such as `T extends { id: string }` requires every accepted type to provide the stated structure. The function can safely use those guaranteed members while preserving any additional properties on `T`.",
            "instructions": "Constrain the generic type to the required structure and preserve the complete input value."
          }
        },
        "Operador `keyof`, acceso indexado seguro `<T, K extends keyof T>` y extracción de propiedades": {
          "title": "The `keyof` operator, safe indexed access `<T, K extends keyof T>`, and property extraction",
          "content": {
            "theory": "`keyof T` produces a union of the keys of `T`. Constrain `K` with `K extends keyof T` so an accessor accepts only real keys, and use `T[K]` as its result to preserve the exact property type.",
            "instructions": "Restrict the key to `keyof` the object and return the matching indexed property type."
          }
        }
      }
    },
    "modelado-seguro-ts": {
      "title": "Enums, literals, and type narrowing",
      "description": "Model limited options and narrow types to work with safer values.",
      "lessons": {
        "Uniones discriminadas (etiqueta discriminante `kind`/`status` para estados excluyentes sin estados imposibles)": {
          "title": "Discriminated unions (a `kind`/`status` tag for exclusive states without impossible states)",
          "content": {
            "theory": "A discriminated union gives each variant a literal tag such as `kind` or `status`. Checking that tag narrows the object to the corresponding shape, while modeling mutually exclusive variants prevents combinations of fields that should never occur.",
            "instructions": "Model each valid state as a tagged variant and handle the supplied state using its discriminant."
          }
        },
        "Verificación exhaustiva con `never` (`assertNever` para que el compilador avise si falta un caso)": {
          "title": "Exhaustiveness checking with `never` (`assertNever` lets the compiler flag a missing case)",
          "content": {
            "theory": "After every variant of a union has been handled, the remaining value narrows to `never`. An `assertNever` helper in the default branch makes the compiler report when a new variant is added but not handled.",
            "instructions": "Handle every union variant and use the `never` check to keep the switch exhaustive."
          }
        },
        "Manejo funcional de errores con patrón `Result<T, E>`": {
          "title": "Functional error handling with the `Result<T, E>` pattern",
          "content": {
            "theory": "A `Result<T, E>` union represents either success with a value of type `T` or failure with an error of type `E`. Its discriminant lets callers handle both outcomes explicitly without relying on exceptions for expected failures.",
            "instructions": "Return and inspect the appropriate `Result` variant, preserving the success value or error."
          }
        }
      }
    },
    "asincronia-tipada-ts": {
      "title": "Promises and asynchrony",
      "description": "Type promises and coordinate operations with `async`, `await`, and `Promise.all`.",
      "lessons": {
        "`Promise<T>`, `async`/`await` estricto y preservación del tipo de retorno resuelto": {
          "title": "`Promise<T>`, strict `async`/`await`, and preserving the resolved return type",
          "content": {
            "theory": "An asynchronous function returns a `Promise<T>`, where `T` is the resolved value type. `await` unwraps that value inside an async function, allowing TypeScript to retain the result type through the asynchronous flow.",
            "instructions": "Type the asynchronous operation and preserve the resolved value's type when awaiting it."
          }
        },
        "Tipado de errores en `catch (err: unknown)` y validación de datos externos": {
          "title": "Typing caught errors as `unknown` and validating external data",
          "content": {
            "theory": "A caught value may be anything, so strict TypeScript treats it as `unknown`. Check its runtime type before reading properties. External data also needs runtime validation because static types are erased and cannot validate incoming values by themselves.",
            "instructions": "Narrow the caught value or external input with runtime checks before using its properties."
          }
        },
        "Composición concurrente tipada (`Promise.all` con tuplas tipadas y `Promise.allSettled` con narrowing por `status`)": {
          "title": "Typed concurrent composition (`Promise.all` with typed tuples and `Promise.allSettled` narrowed by `status`)",
          "content": {
            "theory": "`Promise.all` preserves the positional types of a tuple of promises and rejects if any input rejects. `Promise.allSettled` instead returns a result for every input; narrow each result by its `status` before reading `value` or `reason`.",
            "instructions": "Combine the asynchronous results while preserving tuple positions or narrowing settled results by `status`."
          }
        },
        "Sistema de archivos tipado con `node:fs` y `fs/promises`": {
          "title": "Typed file system access with `node:fs` and `fs/promises`",
          "content": {
            "theory": "Node's `node:fs` module provides file system APIs, and `fs/promises` exposes promise-based operations suitable for `async`/`await`. Handle rejected operations and use the returned types for file contents and metadata explicitly.",
            "instructions": "Use the typed promise-based file system operation to process the requested file content."
          }
        }
      }
    },
    "tipos-avanzados-ts": {
      "title": "Modules and advanced types",
      "description": "Organize code and transform types with utilities, optional access, and `keyof`.",
      "lessons": {
        "Utility Types esenciales (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `NonNullable`, `ReturnType`, `Parameters`)": {
          "title": "Essential utility types (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `NonNullable`, `ReturnType`, `Parameters`)",
          "content": {
            "theory": "Utility types transform existing types: `Partial` makes properties optional, `Required` makes them required, `Readonly` prevents reassignment, `Pick` selects keys, and `Omit` removes keys. `NonNullable` removes `null` and `undefined`; `ReturnType` and `Parameters` extract a function's return and parameter types.",
            "instructions": "Derive the requested type from the supplied contract using the appropriate utility type."
          }
        },
        "Mapped Types y modificadores (`[K in keyof T]`, `+readonly`, `-?`, reasignación con `as`)": {
          "title": "Mapped types and modifiers (`[K in keyof T]`, `+readonly`, `-?`, and key remapping with `as`)",
          "content": {
            "theory": "A mapped type iterates over keys with `[K in keyof T]` to create a new type. Modifiers can add or remove optionality and read-only status, and an `as` clause can remap each key, including with template literal types.",
            "instructions": "Map over the source keys and apply the requested modifiers or key remapping."
          }
        },
        "Conditional Types (`T extends U ? X : Y`), extracción con `infer` y Template Literal Types": {
          "title": "Conditional types (`T extends U ? X : Y`), extraction with `infer`, and template literal types",
          "content": {
            "theory": "A conditional type selects a type based on whether `T` extends `U`. The `infer` keyword captures a type that matches part of a pattern, while template literal types combine string literal types into new allowed strings.",
            "instructions": "Use a conditional type to extract or select the requested type and form the required literal string type."
          }
        },
        "Validación composicional de esquemas en runtime con inferencia estática": {
          "title": "Composable runtime schema validation with static type inference",
          "content": {
            "theory": "TypeScript types disappear after compilation, so they cannot validate external data at runtime. A schema must check an `unknown` value explicitly. Schemas can be composed, and a type such as `Infer<S>` can derive the static result type; use that data only after validation succeeds.",
            "instructions": "Validate the unknown input with the composed schema and use the inferred result only when validation succeeds."
          }
        }
      }
    }
  }
};

const firstUnitLessons: Record<string, { title: string; context: string; theory: string; comparison: string; instructions: string }> = {
  'Tipado explícito, inferencia y primer chequeo estricto': {
    title: 'Explicit types, inference, and the first strict check',
    context: 'The first TypeScript compiler check turns a JavaScript program into a place where intended data shapes and mistakes can be reviewed before execution.',
    theory: 'A type annotation states what values a variable may hold; inference lets TypeScript determine a type from its initializer. The compiler checks those contracts before JavaScript runs. Strict mode catches unsafe assumptions early, while annotations should clarify intent rather than repeat information the compiler already knows.',
    comparison: 'An annotation states the intended type explicitly; inference derives it from the expression. Both are checked before runtime and neither validates external data by itself.',
    instructions: 'Add or preserve the requested type annotations, then resolve the strict compiler errors without changing the expected output.',
  },
  'Arreglos tipados, tuplas de longitud fija y propiedades `readonly`': {
    title: 'Typed arrays, fixed-length tuples, and `readonly` properties',
    context: 'Typed collections describe groups of related values, while readonly contracts keep shared configuration and inventory data from being changed accidentally.',
    theory: 'An array type such as `number[]` describes a collection whose elements share a type. A tuple describes a fixed sequence with a known type at each position. `readonly` prevents reassignment through that reference, helping protect data from accidental mutation.',
    comparison: 'Arrays allow a variable number of same-typed values; tuples describe positions with specific types. `readonly` is a compile-time restriction and does not freeze an object at runtime.',
    instructions: 'Model the collection with an array or tuple type and keep read-only values from being reassigned.',
  },
  '`any` vs `unknown` vs `never`': {
    title: '`any` versus `unknown` versus `never`',
    context: 'Values from APIs, parsed JSON, and mixed collections need checks before code can safely use type-specific operations.',
    theory: '`any` disables checking and allows unrestricted operations. `unknown` accepts any value but requires a type check before use. `never` represents a value that cannot occur, such as after an exhaustive branch or in a function that never returns. Prefer `unknown` at untrusted boundaries.',
    comparison: '`any` opts out of protection; `unknown` requires narrowing; `never` represents an impossible remaining value or a path that does not return.',
    instructions: 'Narrow values typed as `unknown` before using them, and use `never` only where no value can remain.',
  },
  'Tipos literales, `enum` vs uniones literales y `as const`': {
    title: 'Literal types, enums versus literal unions, and `as const`',
    context: 'Finite options such as routes, roles, and workflow states are easier to validate when their exact allowed values remain visible to the type checker.',
    theory: 'A literal type represents one exact string, number, or boolean value. A union of literals models a finite set of valid choices. `as const` preserves literal values and readonly properties instead of widening them to general types. Enums provide named members with runtime representation, while literal unions are erased during compilation.',
    comparison: 'Literal unions are erased at runtime; enums emit runtime values. `as const` keeps inferred literals narrow and marks object properties readonly.',
    instructions: 'Represent the allowed values with precise literal types and preserve inference where the program needs exact values.',
  },
  'El operador `satisfies` y preservación de inferencia exacta': {
    title: 'The `satisfies` operator and preserving precise inference',
    context: 'Configuration catalogs need to meet a shared contract while retaining precise values for later lookups and branch checks.',
    theory: '`satisfies` checks that an expression conforms to a target type without replacing the expression’s inferred type. This is useful for validating configuration objects while retaining exact keys and literal values for later use.',
    comparison: 'A type annotation can widen an expression to the declared type; `satisfies` checks compatibility while preserving the expression’s more specific inferred type.',
    instructions: 'Validate the object with `satisfies` while keeping its inferred keys and literal values available.',
  },
};

const seedSections = [unit1, unit2, unit3, unit4, unit5, unit6, unit7] as unknown as LanguageSeed['sections'];
const sectionTitles: Record<string, [string, string]> = {
  'fundamentos-ts': ['Type system foundations', 'Display information, distinguish annotations from inference, protect data with readonly, and use unknown, never, as const, and satisfies.'],
  'funciones-y-narrowing': ['Functions and narrowing', 'Define typed functions and safely narrow union types.'],
  'interfaces-y-clases-ts': ['Interfaces, contracts, and typed object-oriented programming', 'Define object shapes, extend contracts, and encapsulate state with classes.'],
  'genericos-ts': ['Generics and utility types', 'Preserve type information with generic functions, interfaces, and classes.'],
  'modelado-seguro-ts': ['Safe type modeling', 'Model exclusive states and handle expected errors with precise types.'],
  'asincronia-tipada-ts': ['Typed asynchronous programming', 'Type promises and coordinate asynchronous operations safely.'],
  'tipos-avanzados-ts': ['Advanced types', 'Transform and validate types with utility, mapped, and conditional types.'],
};

const questionCopies: Record<string, { prompt: string; options: string[]; explanation: string }> = {
  'ts-u1-q1': { prompt: 'In `--strict --noEmitOnError` mode, what happens if `const total: number = "10" + 5;` is declared?', options: ['The compiler automatically converts `"10"` to a number before execution.', 'Compilation stops without emitting JavaScript because `"10" + 5` has type `string`, which is incompatible with `number`.', 'A warning is shown and Node.js runs, returning `105`.', '`total` becomes `NaN` during type checking.'], explanation: 'Static checking detects the mismatch between `string` and `number`; `--noEmitOnError` prevents an invalid JavaScript file from being generated.' },
  'ts-u1-q2': { prompt: 'Given `type Pair = [string, number];`, which assignment is valid in TypeScript?', options: ['`const p: Pair = ["age", 25];`', '`const p: Pair = [25, "age"];`', '`const p: Pair = ["age", 25, true];`', '`const p: Pair = ["age"];`'], explanation: 'A fixed tuple requires exactly the declared number of elements in the declared positional order.' },
  'ts-u1-q3': { prompt: 'What advantage does `const list: readonly string[] = ["a", "b"];` provide over `const list: string[] = ["a", "b"];`?', options: ['It automatically freezes the array at runtime with `Object.freeze`.', 'It allows indexed mutation but prevents reading `.length`.', 'It prevents calls to mutating methods such as `.push()` and reassignment of `list[0]` during compilation.', 'It converts the array into a tuple of exactly two elements.'], explanation: '`const` protects only the variable reference; `readonly` protects the array contents during compile-time checking.' },
  'ts-u1-q4': { prompt: 'You receive `input: unknown` and need to call `.trim()`. What must the compiler require first?', options: ['Nothing, because `unknown` allows every method like `any`.', 'Annotate the function with a `never` return type.', 'Check at runtime that it is a string, for example with `typeof input === "string"`.', 'Change `const` to `let`.'], explanation: '`unknown` is safe because it prohibits type-specific operations until a valid check narrows the value.' },
  'ts-u1-q5': { prompt: 'In which case is `never` the correct return type for a function?', options: ['A function that logs a message and finishes without `return`.', 'A function that returns `null` when data is missing.', 'An async function that awaits an empty promise.', 'A function that always throws an exception and never completes normally.'], explanation: '`void` returns control without a useful value; `never` means execution never reaches a normal return.' },
  'ts-u1-q6': { prompt: 'What type does TypeScript infer for `CFG` in this fragment?', options: ['`{ puerto: number; modo: string }`', '`{ readonly puerto: 3000; readonly modo: "local" }`', '`{ puerto: any; modo: any }`', '`[3000, "local"]`'], explanation: '`as const` prevents widening and marks the properties readonly with their literal types.' },
  'ts-u1-q7': { prompt: 'What is the main advantage of using `satisfies Record<string, string | number>` on an object?', options: ['It automatically makes the object deeply readonly.', 'It disables type checking inside the object.', 'It generates runtime validation code in Node.js.', 'It checks the `Record` contract while preserving each property’s specific inferred type.'], explanation: '`satisfies` checks assignability without widening the specific types inferred for each key.' },
  'ts-u1-q8': { prompt: 'What does `const cfg = { env: "prod" } as const satisfies { env: "dev" | "prod" };` guarantee?', options: ['It validates the allowed environment, makes the property readonly, and preserves the exact `"prod"` literal type.', 'It widens `cfg.env` to `string` so it can be reassigned later.', 'It allows undeclared properties to be added to the contract.', 'It emits a JavaScript `enum`.'], explanation: 'The expression checks the contract and preserves the readonly literal type.' },
  'ts-u2-concept-1': { prompt: 'What does `nombre?: string` mean in a parameter?', options: ['The argument may be omitted.', 'The argument is always null.', 'The return value is a string.', 'The function cannot be called.'], explanation: 'The question mark marks a parameter as optional.' },
  'ts-u2-concept-2': { prompt: 'What relationship does `A & B` express?', options: ['The value satisfies both contracts.', 'The value may be either A or B.', 'A is converted into B.', 'B is optional.'], explanation: 'An intersection combines the requirements of both types.' },
  'ts-u2-concept-3': { prompt: 'What does `typeof x === "string"` narrow?', options: ['A union that includes strings.', 'Any class.', 'Only null values.', 'A promise.'], explanation: 'The true branch allows `x` to be used as a string.' },
  'ts-u2-concept-4': { prompt: 'What does `x is Profile` in a predicate return type declare?', options: ['A narrowing guarantee when the function returns true.', 'A runtime conversion.', 'A new interface.', 'A default value.'], explanation: 'The predicate tells the compiler which type was checked.' },
  'ts-u2-concept-5': { prompt: 'Why must `RegExpExecArray.groups` be checked?', options: ['It may be undefined.', 'It is always a number.', 'It exists only on classes.', 'It is a promise.'], explanation: 'The pattern may have no named groups, or it may not match.' },
  'ts-u2-concept-6': { prompt: 'Which method avoids dependence on the local time zone?', options: ['`getUTCFullYear()`', '`getFullYear()`', '`toLocaleDateString()`', '`getTimezoneOffset()`'], explanation: 'UTC methods read the instant using UTC.' },
  'ts-u2-concept-7': { prompt: 'What does `asserts value is string` do?', options: ['Narrows the value after a successful assertion.', 'Converts any value to a string.', 'Allows `any` values.', 'Disables strict mode.'], explanation: 'An assertion function guarantees the type if it does not throw.' },
  'ts-u2-concept-8': { prompt: 'What does `void` describe as a return type?', options: ['The function provides no useful value to its caller.', 'The function never finishes.', 'The parameter is optional.', 'The result is null.'], explanation: '`void` is used when a function’s result is ignored.' },
  'ts-u3-concept-1': { prompt: 'What does `readonly` indicate on a property?', options: ['It cannot be reassigned through TypeScript.', 'It is always optional.', 'It is removed from the object.', 'Its type is `unknown`.'], explanation: '`readonly` prevents later assignments during static checking.' },
  'ts-u3-concept-2': { prompt: 'What does `Record<State, number>` model?', options: ['An object with State keys and number values.', 'A list of states.', 'A union of numbers.', 'An abstract class.'], explanation: '`Record` builds an object type from a key set and value type.' },
  'ts-u3-concept-3': { prompt: 'What does `private` do for a class property?', options: ['Restricts access to the class.', 'Makes it global.', 'Serializes it.', 'Makes it optional.'], explanation: '`private` limits access according to the type system.' },
  'ts-u3-concept-4': { prompt: 'What must a class implementing two interfaces do?', options: ['Satisfy the members of both.', 'Extend both classes.', 'Declare every field as `any`.', 'Use only one interface.'], explanation: '`implements` checks that all listed contracts are satisfied.' },
  'ts-u3-concept-5': { prompt: 'What does a `.d.ts` file provide?', options: ['Type descriptions without runtime implementation.', 'A Node executable.', 'A database.', 'A stylesheet.'], explanation: 'Declaration files describe external APIs to the compiler.' },
  'ts-u3-concept-6': { prompt: 'What does merging two interfaces with the same name mean?', options: ['Their members are combined.', 'The second removes the first.', 'They become a class.', 'They execute twice.'], explanation: 'Declaration merging combines compatible interface declarations.' },
  'ts-u3-concept-7': { prompt: 'What shorthand creates a constructor property?', options: ['A parameter with a modifier such as `private id: number`.', 'A global variable.', 'A `never` type.', 'A required getter.'], explanation: 'Parameters with modifiers declare and initialize instance properties.' },
  'ts-u3-concept-8': { prompt: 'What does an abstract class allow?', options: ['Sharing implementation while requiring abstract members.', 'Always being instantiated directly.', 'Avoiding all methods.', 'Disabling inheritance.'], explanation: 'A concrete subclass implements the abstract members.' },
  'ts-u4-concept-1': { prompt: 'What relationship does a generic type parameter `T` preserve?', options: ['The relationship between input and output types.', 'String values only.', 'A runtime value.', 'An exception.'], explanation: '`T` expresses that a result retains the received type.' },
  'ts-u4-concept-2': { prompt: 'What does `T = string` do in a generic parameter?', options: ['Defines a default type.', 'Disallows strings.', 'Converts T to `any`.', 'Requires an argument.'], explanation: 'The default is used when the caller does not specify T.' },
  'ts-u4-concept-3': { prompt: 'What does `T extends { id: string }` guarantee?', options: ['Every T has a string `id` property.', 'T can have only one property.', 'T inherits a class.', '`id` is optional.'], explanation: 'The constraint guarantees the minimum required structure.' },
  'ts-u4-concept-4': { prompt: 'What does `keyof Profile` produce?', options: ['A union of Profile’s keys.', 'An array of values.', 'An instance.', 'Profile’s return type.'], explanation: '`keyof` obtains the available property names.' },
  'ts-u4-concept-5': { prompt: 'What does `T[K]` express?', options: ['The type of property K on T.', 'An array of T.', 'Any text key.', 'An abstract class.'], explanation: 'Indexed access obtains the type associated with that key.' },
  'ts-u4-concept-6': { prompt: 'What does it mean that TypeScript is structurally typed?', options: ['Compatibility depends on a value’s shape.', 'Every type requires a base class.', 'Types are checked only at runtime.', 'Names must match exactly.'], explanation: 'A compatible shape satisfies a contract even when its declared name differs.' },
  'ts-u5-concept-1': { prompt: 'What does the `status` discriminant provide?', options: ['A way to identify and narrow a variant.', 'It turns the object into a class.', 'It makes every field optional.', 'It disables static checking.'], explanation: 'The literal tag selects a union variant.' },
  'ts-u5-concept-2': { prompt: 'What does `never` indicate in the final branch of an exhaustive union?', options: ['No possible variant remains.', 'The value may be anything.', 'The value is pending.', 'The code runs twice.'], explanation: 'After every variant is covered, the remainder has type `never`.' },
  'ts-u5-concept-3': { prompt: 'What happens if a variant is added but not handled by `assertNever`?', options: ['The compiler detects a value that cannot be assigned to `never`.', 'It automatically becomes null.', 'The program removes the variant.', 'Nothing; `never` disables checking.'], explanation: 'The exhaustiveness check fails while an unhandled variant remains.' },
  'ts-u5-concept-4': { prompt: 'What does the `Result<T, E>` pattern represent?', options: ['Either a successful T value or an E error.', 'A required exception.', 'An untyped promise.', 'An array of results.'], explanation: '`Result` models both outcomes as typed alternatives.' },
  'ts-u5-concept-5': { prompt: 'When can you read `value` from a Result?', options: ['After narrowing the `ok: true` branch.', 'Always, including on error.', 'Only with `any`.', 'Never.'], explanation: 'The discriminant identifies the successful variant.' },
  'ts-u5-concept-6': { prompt: 'What advantage does a discriminated union have over mixed optional fields?', options: ['It prevents invalid state combinations.', 'It removes all validation.', 'It turns types into values.', 'It makes everything mutable.'], explanation: 'Each variant contains only the fields relevant to that state.' },
  'ts-u6-concept-1': { prompt: 'What does `Promise<T>` express?', options: ['A future operation that resolves to T.', 'An array of T.', 'A compilation error.', 'A type that exists only in JavaScript.'], explanation: 'A promise represents a value that will become available later.' },
  'ts-u6-concept-2': { prompt: 'What does an `async` function return?', options: ['A Promise.', 'Always `void`.', 'A `never` type.', 'A file.'], explanation: 'An async function wraps its result in a promise.' },
  'ts-u6-concept-3': { prompt: 'Why does `catch (err: unknown)` require narrowing?', options: ['The error’s shape is not known.', 'All errors are strings.', '`unknown` is a class.', 'The compiler already converted it.'], explanation: '`unknown` requires checking the value before reading its properties.' },
  'ts-u6-concept-4': { prompt: 'What order does `Promise.all` preserve?', options: ['The input order.', 'Completion-time order.', 'Only the first result.', 'No type information.'], explanation: 'Results keep the positions of their input promises.' },
  'ts-u6-concept-5': { prompt: 'Which property discriminates `PromiseSettledResult`?', options: ['`status`', '`kindof`', '`error`', '`thenable`'], explanation: '`status` distinguishes fulfilled from rejected results.' },
  'ts-u6-concept-6': { prompt: 'Which module provides promise-based file operations?', options: ['`node:fs/promises`', '`node:child_process`', '`node:assert`', '`node:events`'], explanation: '`node:fs/promises` exposes asynchronous file operations.' },
  'ts-u6-concept-7': { prompt: 'What does using `"utf8"` with `readFile` request?', options: ['The file content decoded as text.', 'Convert the file to JSON.', 'Change the directory.', 'Make the read synchronous.'], explanation: 'The encoding lets `readFile` return a string.' },
  'ts-u7-concept-1': { prompt: 'What transformation does `Partial<T>` perform?', options: ['Makes the properties optional.', 'Removes properties.', 'Converts values to null.', 'Turns the type into a promise.'], explanation: '`Partial` marks all properties of T as optional.' },
  'ts-u7-concept-2': { prompt: 'What does a mapped type do?', options: ['Iterates over a type’s keys to construct another type.', 'Loops over a runtime array.', 'Executes a function.', 'Converts a string to a number.'], explanation: 'Mapped types transform the properties described by a type.' },
  'ts-u7-concept-3': { prompt: 'What does `-?` remove in a mapped type?', options: ['The optional modifier.', 'The property value.', 'The return type.', 'A literal key.'], explanation: 'The minus modifier removes optionality from properties.' },
  'ts-u7-concept-4': { prompt: 'What does `infer U` capture inside a conditional type?', options: ['A type that matches the pattern.', 'A runtime value.', 'An exception.', 'A private property.'], explanation: '`infer` introduces a type variable for the matched part.' },
  'ts-u7-concept-5': { prompt: 'What does a template literal type describe?', options: ['A string type constructed from literal types.', 'A runtime string interpolation.', 'A comment.', 'A template file.'], explanation: 'Template literal types create compile-time unions of possible strings.' },
  'ts-u7-concept-6': { prompt: 'Why can’t a static type validate external JSON by itself?', options: ['Types are erased during compilation.', 'JSON cannot contain objects.', 'TypeScript has no interfaces.', 'Data is always valid.'], explanation: 'Static checking does not inspect external values at runtime.' },
  'ts-u7-concept-7': { prompt: 'What does `unknown` mean when validating external input?', options: ['A value that must be checked before use.', 'An alias for `any`.', 'An exception.', 'An empty object.'], explanation: '`unknown` prevents using the value until it has been narrowed.' },
};

const practicalCopies: Record<string, { title: string; prompt: string; hint: string }> = {
  'ts-u1-p1': { title: 'Mixed-metric analyzer from `unknown[]`', prompt: 'Implement `summarizeMetrics` with a readonly array of unknown values. Sum finite numbers, count nonempty strings, and return the fixed tuple `[numericSum, textCount]`.', hint: 'Loop with `for...of`, narrow with `typeof`, and count strings only when `item.trim().length > 0`.' },
  'ts-u1-p2': { title: 'Immutable route dispatcher with as const and a literal union', prompt: 'Define `ROUTES` with `as const` for the home and profile paths, derive `ValidRoute` from its values, and make `navigate` produce the expected `Ir a /` and `Ir a /perfil` output.', hint: 'Use `(typeof ROUTES)[keyof typeof ROUTES]` for `ValidRoute`.' },
  'ts-u1-p3': { title: 'Safe configuration-tuple formatter', prompt: 'Create `formatServer` for a readonly `[string, number, boolean]` tuple. Reject nonpositive ports with a `never`-returning `abort` function and format the URL using HTTPS when TLS is true.', hint: 'Destructure `[host, port, tls]`; call `abort("Invalid port")` when `port <= 0`.' },
  'ts-u1-p4': { title: 'Immutable shortcut registry with as const satisfies', prompt: 'Define `shortcuts` with the required `Action` keys and readonly key sequences, then format each shortcut as `<action>=<keys>` and verify that the close key retains the literal type `"Esc"`.', hint: 'Add `as const satisfies Record<Action, readonly string[]>` to the object and join a shortcut’s keys with `+`.' },
  'ts-u2-p1': { title: 'Overload a currency converter', prompt: 'Implement `cents` so it accepts one amount or a list of amounts, using overloads and typed output.', hint: 'Declare public signatures for `number` and `readonly number[]`, then narrow with `typeof`.' },
  'ts-u2-p2': { title: 'Narrow mixed inputs', prompt: 'Implement `describe` to distinguish an Error, a number, and text; treat zero as a number.', hint: 'Check `instanceof` and `typeof`; do not use truthiness for the number.' },
  'ts-u2-p3': { title: 'Predicate and safe filter', prompt: 'Write `isNumber` as a type predicate and filter a mixed list to sum its numeric values.', hint: 'The guard’s return type should be `value is number`.' },
  'ts-u2-p4': { title: 'Validate a UTC calendar date', prompt: 'Validate a UTC date and display YYYY-MM-DD; impossible dates must print FECHA_INVALIDA.', hint: 'Check `getTime()` and reconstruct with `Date.UTC` to detect normalization.' },
  'ts-u3-p1': { title: 'Exhaustive message catalog', prompt: 'Model every `Language` key with `Record` and provide the message in English.', hint: '`Record<Language, string>` requires an entry for both keys.' },
  'ts-u3-p2': { title: 'Class with encapsulated state', prompt: 'Complete a class with a protected id and private name; `label` should expose the public representation.', hint: 'Constructor modifiers declare instance properties.' },
  'ts-u3-p3': { title: 'Polymorphism with two contracts', prompt: 'Implement the `Nameable` and `Measurable` contracts and calculate the sum of their values.', hint: 'A concrete class can use `implements A, B`.' },
  'ts-u3-p4': { title: 'Merged contract and namespace', prompt: 'Merge two `Record` interfaces and group the formatter in a namespace.', hint: 'The combined properties must be present when constructing the record.' },
  'ts-u4-p1': { title: 'Generic key-value store', prompt: 'Implement `set` and `get` on a Map while preserving the types of keys and values.', hint: 'Use `K extends string | number`; `get` returns `V | undefined`.' },
  'ts-u4-p2': { title: 'Maximum item by numeric key', prompt: 'Implement `maxBy` to return the item with the largest value at the selected key.', hint: 'Constrain `T` to `Record<K, number>` and handle an empty array.' },
  'ts-u4-p3': { title: 'Safe access with `keyof`', prompt: 'Implement `read` so it accepts real keys and preserves the exact `T[K]` type.', hint: 'Constrain `K` with `keyof T`.' },
  'ts-u5-p1': { title: 'Payment status classifier', prompt: 'Classify pending, paid, and rejected payments using an exhaustive discriminated union.', hint: 'Switch on `status` and use `assertNever` for the remaining case.' },
  'ts-u5-p2': { title: 'Parse an ID with Result', prompt: 'Parse a positive ID from text into `Result<number, string>` and keep a typed error for invalid input.', hint: 'Validate the integer before creating the `ok: true` variant.' },
  'ts-u5-p3': { title: 'Safely summarize a result', prompt: 'Summarize a success or failure result without reading a property from the wrong variant.', hint: 'Narrow on `ok` before reading `value` or `error`.' },
  'ts-u6-p1': { title: 'Typed parallel loader', prompt: 'Use `Promise.all` to combine a title and metrics in parallel, preserving the resolved type with `Awaited`.', hint: 'Await the promise tuple and return its combined result.' },
  'ts-u6-p2': { title: 'Safe event decoder', prompt: 'Parse JSON as `unknown`, validate its id and type, and handle invalid JSON without unsafe property access.', hint: 'Validate the parsed object; in `catch`, narrow the error with `instanceof Error`.' },
  'ts-u6-p3': { title: 'Fault-tolerant auditor', prompt: 'Use `Promise.allSettled` to produce one line per node, including when a promise rejects.', hint: 'Inspect `status` and safely convert `reason` to text.' },
  'ts-u6-p4': { title: 'Persist and count log lines', prompt: 'Write lines to a relative file, read it as UTF-8, delete it, and return the line count.', hint: 'Use `fs/promises` and await the read and deletion in `main`.' },
  'ts-u7-p1': { title: 'Project profile fields', prompt: 'Use `Pick` and `Omit` to create a public view and a new-entry object without an id.', hint: 'Derive both types from `Account`.' },
  'ts-u7-p2': { title: 'Extract types with `infer`', prompt: 'Implement a conditional type that extracts a promise result and use it to type a variable.', hint: 'Capture the inner type with `Promise<infer V>`.' },
  'ts-u7-p3': { title: 'Generate routes with literal types', prompt: 'Build a route type from a literal union and accept only the permitted values.', hint: 'Use a literal union to enumerate valid routes and reject other strings.' },
  'ts-u7-p4': { title: 'Compose a schema validator', prompt: 'Validate an unknown object as an account and derive the validator’s inferred type.', hint: 'Start with `unknown`, narrow the object, and derive its output with `Infer`.' },
};

function keepSeedAnswerPositions(options: string[], correctIndex: number): string[] {
  const [correct, ...distractors] = options;
  return Array.from({ length: options.length }, (_, index) =>
    index === correctIndex ? correct : distractors.splice(0, 1)[0],
  );
}

const firstUnitItemCopies: [string, string, string][][] = [
  [
    ['Explicit annotation and inference', 'Set an explicitly typed label to `TypeScript`, leave the inferred value unchanged, and display both values.', 'Annotate the declared variable; allow the initialized constant to infer its type.'],
    ['Declare before assignment', 'Declare a numeric attempt count with a type before assigning it, then display the total after the update.', 'A variable may be declared with `let attempts: number` before its later assignment.'],
    ['Explicit string annotation', 'Set the course name to `TypeScript` and display it.', 'A TypeScript string can use single or double quotes, such as `"TypeScript"`.'],
    ['Inferred daily calculation', 'Calculate the daily points and whether the goal was met using the provided exercise and points values.', 'Use `exercises * pointsPerExercise` for the total and compare it with 40.'],
    ['Fix text and number mixing', 'Correct the bonus value so adding it to the numeric score performs arithmetic and displays the expected total.', 'Type `bonus` as a number, or convert it with `Number(bonus)`, to avoid string concatenation.'],
    ['Typed study-session summary', 'Calculate `minutesTotal` as `sessions * minutesPerSession`; set `level` to `"Consistent"` when the total is at least 45, or `"Beginner"` otherwise; then print the formatted summary.', 'Cover both sides of the `if`/`else` so TypeScript can prove that `level` has a value.'],
  ],
  [
    ['Typed arrays without mutation', 'Use the typed array to transform the supplied values into a new result without changing the original.', 'Use a typed array method that returns a new array rather than mutating the input.'],
    ['Fixed tuple and readonly property', 'Define the fixed tuple and readonly record, then display the requested tuple item and property.', 'Use the tuple’s declared position types and do not reassign its readonly property.'],
    ['Read first and last ports', 'Display the first and last values in the typed port array.', 'The first index is `0`; the final index is `ports.length - 1`.'],
    ['Model a user record with a tuple', 'Type the three user values as a fixed tuple and display the requested fields.', 'Declare the tuple types in the same order as the values: `string`, `number`, `boolean`.'],
    ['Prevent accidental mutation with readonly', 'Add the new label while preserving the original readonly label array.', 'Use `[...labels, next]` to create a new array.'],
    ['Readonly tuple inventory summary', 'Summarize item names and quantities from the readonly tuple inventory.', 'In `map`, return the name; in `reduce`, add each quantity to the accumulator.'],
  ],
  [
    ['Inspect unknown safely', 'Check an `unknown` value before applying the requested string operation.', 'Narrow the value with a runtime type check before using string members.'],
    ['A helper that never returns', 'Implement the failure helper with the return type that represents a path that always throws.', 'Annotate the helper as returning `never`.'],
    ['Validate unknown before uppercasing', 'Validate the unknown input as a string before converting it to uppercase.', 'Use `typeof input === "string"` in the condition.'],
    ['Sum safe values from `unknown[]`', 'Filter the unknown values to valid numbers and calculate their sum.', 'Check `typeof item === "number"` and exclude `NaN`.'],
    ['Replace unsafe any with unknown and Array.isArray', 'Replace the unchecked payload with `unknown` and validate it as an array before reading it.', '`Array.isArray(payload)` is true for arrays, excluding `null` and strings.'],
    ['Strict validator with never on failure', 'Implement the validator so invalid input always throws and the valid branch returns the expected value.', 'Give `throwInvalid(detail: string)` the return type `never`.'],
  ],
  [
    ['Literal union and string enum', 'Represent the allowed action labels with a literal union or string enum and display the selected label.', 'String enums use quoted values; literal unions list permitted strings with `|`.'],
    ['Immutable configuration with as const', 'Preserve the configuration values as exact readonly literals and display the requested field.', 'Add `as const` to the configuration object.'],
    ['Restrict valid addresses with a literal union', 'Allow only the three specified route strings and display the selected route.', 'Separate the three string literals with `|`.'],
    ['Numeric enum and readable labels', 'Declare the named status values as readable string labels and display the selected status.', 'Separate enum members with commas and assign the requested string values.'],
    ['Fix type widening with as const', 'Preserve the exact configuration literal so it satisfies the requested narrow type.', 'Add `as const` before the object’s terminating semicolon.'],
    ['Derive a literal union from an as const catalog', 'Derive the `Role` union from the catalog values and check whether the role is an administrator or teacher.', 'Use `(typeof ROLES)[keyof typeof ROLES]` and compare against the catalog constants.'],
  ],
  [
    ['Preserve heterogeneous literal types with as const satisfies', 'Validate the heterogeneous configuration against its contract while retaining each exact property type.', 'Combine `as const` with `satisfies` so literals stay narrow and the contract is checked.'],
    ['Validate a network contract while keeping literals', 'Check that the network configuration satisfies the expected contract and keep its literal values.', 'Use `satisfies` with the network configuration type.'],
    ['Validate a theme dictionary while preserving entry types', 'Validate the light and dark theme entries without widening the type of each entry.', 'Use `satisfies Record<"light" | "dark", ThemeValue>`.'],
    ['Combine as const and satisfies for exact literals', 'Validate the server configuration while retaining exact readonly values.', 'Write `as const satisfies ServerConfig` after the closing brace.'],
    ['Fix lost inference in a link map', 'Keep the precise link keys and values while validating the map against a broad record contract.', 'Remove the explicit broad annotation and add the `Record` contract with `satisfies`.'],
    ['Verify a rate table with narrow nullable properties', 'Validate the rate table while preserving each rate’s narrow property types.', 'Use `satisfies Record<"basic" | "pro" | "enterprise", Rate>`.'],
  ],
];

const generatedTopics: Record<string, string> = {
  'Funciones tipadas: opcionales, por defecto, `void` y sobrecargas simples': 'optional and default parameters, void returns, and overloads',
  'Uniones (`|`), intersecciones (`&`) y alias `type`': 'union and intersection types and reusable aliases',
  'Type narrowing integrado (`typeof`, `in`, `instanceof`, igualdad y truthiness)': 'type narrowing with runtime checks and comparisons',
  'Predicados de tipo (`val is Tipo`) y funciones asertivas (`asserts val is Tipo`)': 'type predicates and assertion functions',
  'Tipado estricto de `RegExp` (`groups`) y `Date` en UTC': 'safe RegExp groups and UTC date handling',
  'Interfaces, propiedades opcionales/`readonly`, extensión y diferencias prácticas con `type`': 'interfaces, optional and readonly properties, and extension',
  'Firmas de índice, `Record<K, V>` e interfaces para funciones y callbacks': 'index signatures, Record, and callback contracts',
  'Clases en TypeScript: modificadores (`public`, `private`, `protected`, `readonly`) y constructor abreviado': 'class modifiers and constructor properties',
  'Clases abstractas, `implements` múltiple y polimorfismo verificado': 'abstract classes, multiple interfaces, and polymorphism',
  'Módulos (`import type` / `.d.ts`), `declare`, `namespace` y *declaration merging*': 'type-only modules, declarations, namespaces, and declaration merging',
  'Funciones genéricas `<T>` e inferencia automática de tipo en invocaciones': 'generic functions and inferred type parameters',
  'Interfaces y clases genéricas (`Box<T>`, `Repositorio<T>`, parámetros por defecto `<T = string>`)': 'generic interfaces, classes, and default type parameters',
  'Restricciones con `extends` y contratos estructurales (`<T extends { id: string }>`)': 'generic constraints and structural contracts',
  'Operador `keyof`, acceso indexado seguro `<T, K extends keyof T>` y extracción de propiedades': 'keyof, safe indexed access, and property types',
  'Uniones discriminadas (etiqueta discriminante `kind`/`status` para estados excluyentes sin estados imposibles)': 'discriminated unions for exclusive states',
  'Verificación exhaustiva con `never` (`assertNever` para que el compilador avise si falta un caso)': 'exhaustive checking with never and assertNever',
  'Manejo funcional de errores con patrón `Result<T, E>`': 'typed success and error results',
  '`Promise<T>`, `async`/`await` estricto y preservación del tipo de retorno resuelto': 'Promise types and resolved async return values',
  'Tipado de errores en `catch (err: unknown)` y validación de datos externos': 'safe caught errors and external data validation',
  'Composición concurrente tipada (`Promise.all` con tuplas tipadas y `Promise.allSettled` con narrowing por `status`)': 'typed Promise.all and Promise.allSettled composition',
  'Sistema de archivos tipado con `node:fs` y `fs/promises`': 'typed Node file system operations',
  'Utility Types esenciales (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `NonNullable`, `ReturnType`, `Parameters`)': 'utility types for transforming existing contracts',
  'Mapped Types y modificadores (`[K in keyof T]`, `+readonly`, `-?`, reasignación con `as`)': 'mapped types, modifiers, and key remapping',
  'Conditional Types (`T extends U ? X : Y`), extracción con `infer` y Template Literal Types': 'conditional types, infer, and template literal types',
  'Validación composicional de esquemas en runtime con inferencia estática': 'composable runtime validation with inferred types',
};

const generatedHints: Record<string, string> = {
  'Funciones tipadas: opcionales, por defecto, `void` y sobrecargas simples': 'Annotate the input and return types; compare `?` with a default value for omitted arguments.',
  'Uniones (`|`), intersecciones (`&`) y alias `type`': 'Use `typeof` to narrow the union before handling each alternative.',
  'Type narrowing integrado (`typeof`, `in`, `instanceof`, igualdad y truthiness)': 'Check the distinguishing property before accessing members specific to a branch.',
  'Predicados de tipo (`val is Tipo`) y funciones asertivas (`asserts val is Tipo`)': 'Make the runtime check agree with the type promised by the predicate or assertion.',
  'Tipado estricto de `RegExp` (`groups`) y `Date` en UTC': 'Guard the possibly missing capture and use UTC methods so local time cannot change the result.',
  'Interfaces, propiedades opcionales/`readonly`, extensión y diferencias prácticas con `type`': 'Extend the base interface and resolve the optional property with `??`.',
  'Firmas de índice, `Record<K, V>` e interfaces para funciones y callbacks': 'Restrict keys to the state union and annotate the callback signature.',
  'Clases en TypeScript: modificadores (`public`, `private`, `protected`, `readonly`) y constructor abreviado': 'Use constructor parameter properties to declare instance state with the requested visibility.',
  'Clases abstractas, `implements` múltiple y polimorfismo verificado': 'Implement every interface member and use the instance through its shared contract.',
  'Módulos (`import type` / `.d.ts`), `declare`, `namespace` y *declaration merging*': 'Keep type-only imports separate from runtime values; compatible interfaces can merge.',
  'Funciones genéricas `<T>` e inferencia automática de tipo en invocaciones': 'Keep `T` in both the parameter and return type; represent an empty list with `undefined`.',
  'Interfaces y clases genéricas (`Box<T>`, `Repositorio<T>`, parámetros por defecto `<T = string>`)': 'Carry the same type parameter through storage and retrieval; use the default when no type argument is supplied.',
  'Restricciones con `extends` y contratos estructurales (`<T extends { id: string }>`)': 'Constrain `T` to the required structure and retain its additional fields.',
  'Operador `keyof`, acceso indexado seguro `<T, K extends keyof T>` y extracción de propiedades': 'Constrain `K` to `keyof T` and return the indexed type `T[K]`.',
  'Uniones discriminadas (etiqueta discriminante `kind`/`status` para estados excluyentes sin estados imposibles)': 'Use the literal tag to narrow each state and keep its fields exclusive.',
  'Verificación exhaustiva con `never` (`assertNever` para que el compilador avise si falta un caso)': 'Pass the remaining value to `assertNever` in the default branch.',
  'Manejo funcional de errores con patrón `Result<T, E>`': 'Narrow on the discriminant before reading the success value or error.',
  '`Promise<T>`, `async`/`await` estricto y preservación del tipo de retorno resuelto': 'Annotate the promise result and preserve its resolved value type through `await`.',
  'Tipado de errores en `catch (err: unknown)` y validación de datos externos': 'Check external values at runtime and narrow caught errors before reading properties.',
  'Composición concurrente tipada (`Promise.all` con tuplas tipadas y `Promise.allSettled` con narrowing por `status`)': 'Use a readonly promise tuple or narrow each settled result by its `status`.',
  'Sistema de archivos tipado con `node:fs` y `fs/promises`': 'Use the promise-based API and handle rejected operations explicitly.',
  'Utility Types esenciales (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `NonNullable`, `ReturnType`, `Parameters`)': 'Derive the requested contract from the source type instead of repeating its properties.',
  'Mapped Types y modificadores (`[K in keyof T]`, `+readonly`, `-?`, reasignación con `as`)': 'Map over `keyof T`, then add or remove the requested modifier or remap each key.',
  'Conditional Types (`T extends U ? X : Y`), extracción con `infer` y Template Literal Types': 'Use `infer` to capture the matching type and compose string literal types where required.',
  'Validación composicional de esquemas en runtime con inferencia estática': 'Validate the unknown value first, then expose the schema result through an inferred type.',
};

// The unit builder creates these visible strings from each lesson's topic and
// hint. Keep the English equivalent explicit per seed title so every generated
// seed ID receives the wording for its own source lesson.
const lessonItemCopy: Record<string, { topic: string; hint: string }> =
  Object.fromEntries(Object.keys(generatedTopics).map((sourceTitle) => [sourceTitle, {
    topic: generatedTopics[sourceTitle]!,
    hint: generatedHints[sourceTitle]!,
  }]).concat([
    ['Tipado explícito, inferencia y primer chequeo estricto', {
      topic: 'explicit types, inference, and strict compiler checking',
      hint: 'Add or preserve the requested annotations, then resolve strict compiler errors without changing the expected output.',
    }],
    ['Arreglos tipados, tuplas de longitud fija y propiedades `readonly`', {
      topic: 'typed arrays, fixed-length tuples, and readonly properties',
      hint: 'Model the collection with an array or tuple type, and keep readonly values from being reassigned.',
    }],
    ['`any` vs `unknown` vs `never`', {
      topic: '`any`, `unknown`, and `never`',
      hint: 'Narrow `unknown` values before using them, and use `never` only when no value can remain.',
    }],
    ['Tipos literales, `enum` vs uniones literales y `as const`', {
      topic: 'literal types, enums, literal unions, and `as const`',
      hint: 'Represent the allowed values with precise literal types and preserve inference where exact values are needed.',
    }],
    ['El operador `satisfies` y preservación de inferencia exacta', {
      topic: '`satisfies` and precise type inference',
      hint: 'Check the object with `satisfies` while keeping its inferred keys and literal values available.',
    }],
  ]));

const exerciseCopiesById: Record<string, [string, string, string]> = {
  'ts-u2-l1-ex1': ['Arrow function with a default parameter', 'Complete `aplicarDescuento` to accept a price and a default percentage of 10, then return the discounted price.', 'Calculate `price - (price * percentage) / 100`.'],
  'ts-u2-l1-ex2': ['Explicit optional parameter and `void` return', 'Implement `registrarEvento` to display `[source] message`, using `system` when the source is omitted.', 'Annotate the return as `void` and use `source ?? "system"`.'],
  'ts-u2-l1-ex3': ['Fix optional parameter order in a signature', 'Reorder `recortar` so its required parameter comes before the optional one, then update the calls.', 'Place `text: string` before `limit?: number`.'],
  'ts-u2-l1-ex4': ['Simple overloads for converting one or more prices', 'Complete the `aCentavos` overloads so a number produces a number and an array produces an array.', 'Use `number | readonly number[]` in the implementation and `map` for the array.'],
  'ts-u2-l2-ex1': ['Type alias for an identifier union', 'Declare `CodigoAcceso` as `string | number` and return `Access #` followed by the code.', 'Combine the two types with `|`.'],
  'ts-u2-l2-ex2': ['Combine contracts with intersection `&`', 'Define `ProductoAuditado` as the intersection of `Producto` and `Auditoria`.', 'Write `Producto & Auditoria`.'],
  'ts-u2-l2-ex3': ['Fix an intersection used where a union is needed', 'Change `ValorEntrada` to `string | number[]` so it accepts inputs with `.length`.', 'Replace the intersection `&` with the specified union `|`.'],
  'ts-u2-l2-ex4': ['Configurable profile combining base entity, metadata, and optional theme', 'Combine `UsuarioBase` and `Preferencias`; display notifications with a default value of `true`.', 'Define `PerfilCompleto` as `UsuarioBase & Preferencias`.'],
  'ts-u2-l3-ex1': ['Process a `string | number` union with `typeof`', 'Double numbers and concatenate text with itself.', 'Check `typeof valor === "number"`.'],
  'ts-u2-l3-ex2': ['Distinguish contact types with the `in` operator', 'Return the email if the contact has `email`, or its phone otherwise.', 'Use `"email" in contacto`.'],
  'ts-u2-l3-ex3': ['Fix a truthiness bug that drops the value `0`', 'Accept level `0`; only `null` or `undefined` should indicate absence.', 'Check `nivel != null` instead of truthiness.'],
  'ts-u2-l3-ex4': ['Incident inspector using `instanceof` and equality', 'Handle errors, WARN tuples, and plain text with safe narrowing.', 'Check `entrada instanceof Error`, then `typeof entrada !== "string"`.'],
  'ts-u2-l4-ex1': ['Simple predicate for non-empty strings', 'Define a predicate that accepts only non-empty strings after `trim()`.', 'Use the return type `val is string` and check the type and length.'],
  'ts-u2-l4-ex2': ['Structural predicate for `Curso` objects', 'Validate that external data is a `Curso` object with a string title and numeric hours.', 'Check both types on `obj`.'],
  'ts-u2-l4-ex3': ['Fix a boolean function that does not narrow in `.filter()`', 'Change the signature so `filter()` narrows the array to `string[]`.', 'Replace `: boolean` with `: valor is string`.'],
  'ts-u2-l4-ex4': ['Assertion function with `asserts` to validate a received user', 'Validate an unknown user with a typed assertion and catch an invalid case.', 'Annotate `asserts val is Usuario`.'],
  'ts-u2-l5-ex1': ['Extract email user and domain with `match.groups`', 'Validate a match with named groups and return the user and domain.', 'Guard against `null` and `groups === undefined` before reading captures.'],
  'ts-u2-l5-ex2': ['Validate an invalid `Date` and format in UTC', 'Return `INVALID_DATE` for an invalid date; otherwise format `YYYY-MM-DD` in UTC.', 'Check `Number.isNaN(date.getTime())`.'],
  'ts-u2-l5-ex3': ['Fix unsafe `match.groups` access and a missing optional group', 'Add null guards, use `base` for the optional suffix, and reject text without a match.', 'Check `!m || !m.groups`, validate `codigo`, and use `?? "base"`.'],
  'ts-u2-l5-ex4': ['Strict calendar validator combining `RegExp` with `Date.UTC`', 'Reject values that overflow the calendar before returning the ISO date.', 'Compare `getUTCFullYear()`, month, and day with the captured parts.'],
  'ts-u3-l1-ex1': ['Minimal account interface', 'Define `Cuenta` with a numeric id and display the alias.', 'Declare both fields used.'],
  'ts-u3-l1-ex2': ['Extend a contract with an optional readonly field', 'Extend `BaseRegistro` while keeping the id immutable and the label optional.', 'Use `extends`, `readonly`, and `?`.'],
  'ts-u3-l1-ex3': ['Repair an incompatible extension', 'Keep the port numeric when extending `Servidor` and fix the object literal.', 'Remove the string redeclaration.'],
  'ts-u3-l1-ex4': ['Ticket with a literal union and interface', 'Complete `Prioridad` and `Ticket` to display the assigned person or `Unassigned`.', 'Use a literal union and an optional property.'],
  'ts-u3-l2-ex1': ['Exhaustive catalog with `Record`', 'Type rates for every level and display the advanced rate.', '`Record` uses the union as the required key set.'],
  'ts-u3-l2-ex2': ['Index signature for scores', 'Define a numeric score dictionary and add two keys.', 'The signature must accept string keys and number values.'],
  'ts-u3-l2-ex3': ['Fix a missing key in `Record`', 'Ensure the catalog includes `es` and `en`, then return the English label.', '`Record<Idioma, string>` requires every key.'],
  'ts-u3-l2-ex4': ['Callback with an explicit contract', 'Type `transformar` as a number-to-string callback and apply the format.', 'Express the signature as `(n: number) => string`.'],
  'ts-u3-l3-ex1': ['Private property with a parameter property', 'Create `Sensor` with a private reading and a public `leer` method.', 'Declare `private lectura` in the constructor.'],
  'ts-u3-l3-ex2': ['Protect inherited state', 'Allow subclasses to inspect the id and expose a label.', '`protected` is visible in subclasses, but not from outside.'],
  'ts-u3-l3-ex3': ['Immutability with `readonly`', 'Make `codigo` impossible to reassign after construction.', 'Apply `readonly` to the parameter property.'],
  'ts-u3-l3-ex4': ['Visibility and a class counter', 'Keep the counter private and provide its value through a public getter.', 'Increment the private field in the constructor.'],
  'ts-u3-l4-ex1': ['Implement a print contract', 'Implement `Imprimible` and return the report name.', 'The class must declare `implements Imprimible`.'],
  'ts-u3-l4-ex2': ['Complete an abstract class', 'Define abstract `area` and calculate a rectangle’s area.', 'A concrete class implements the abstract method.'],
  'ts-u3-l4-ex3': ['Repair conformance to two interfaces', 'Implement `nombre` and `valor`, then use the instance through both contracts.', 'Declare `implements Nombrable, Medible`.'],
  'ts-u3-l4-ex4': ['Polymorphism through an interface', 'Process two shapes using the shared `etiqueta` operation.', 'Use an interface reference for both classes.'],
  'ts-u3-l5-ex1': ['Merge interfaces with declaration merging', 'Extend the existing interface declaration with the required field.', 'Compatible declarations with the same interface name merge.'],
  'ts-u3-l5-ex2': ['Namespace for related utilities', 'Place the helper in a namespace and call it through that namespace.', 'Use the namespace name to access the exported member.'],
  'ts-u3-l5-ex3': ['Declare an external value', 'Describe the external library value without emitting a runtime declaration.', 'Use `declare` for the ambient value.'],
  'ts-u3-l5-ex4': ['Import a type without a runtime import', 'Import the contract as a type and use it to annotate the value.', 'Use `import type` for a type-only dependency.'],
  'ts-u4-l1-ex1': ['Preserve a type with generic identity', 'Complete `identidad` so it returns the same type it receives.', 'Use the type parameter `T` for both input and output.'],
  'ts-u4-l1-ex2': ['Infer the type in a generic search', 'Return the first item without losing the array’s element type.', 'The return type should be `T | undefined`.'],
  'ts-u4-l1-ex3': ['Replace `any` with a generic', 'Make `envolver` preserve the argument’s boolean type.', 'Do not use `any`; return `T[]`.'],
  'ts-u4-l1-ex4': ['Explicit inference for an empty array', 'Specify the type when calling the function first with an empty array.', 'Inference cannot determine `T` from `[]`.'],
  'ts-u4-l2-ex1': ['Generic box that preserves its contents', 'Complete `Caja<T>` to store and retrieve a string.', 'Use `T` in the constructor and `obtener`.'],
  'ts-u4-l2-ex2': ['Typed repository', 'Implement `guardar` and `leer` for the generic item.', 'The private field should be `T | undefined`.'],
  'ts-u4-l2-ex3': ['Default generic type', 'Allow constructing `Caja` without a type argument and retrieving a string.', 'Declare `T = string`.'],
  'ts-u4-l2-ex4': ['Fix a container that loses its type', 'Add an explicit generic argument when creating an empty bag.', 'Without a constructor value, `<number>` documents `T`.'],
  'ts-u4-l3-ex1': ['Structural constraint by id', 'Complete `identificar` to accept any object with a string id.', 'Constrain `T` with `{ id: string }`.'],
  'ts-u4-l3-ex2': ['Preserve extra fields', 'Return the entire object marked to retain `activo`.', 'The return type should remain the same `T`.'],
  'ts-u4-l3-ex3': ['Validate a numeric key constraint', 'Constrain the function to accept items with a numeric score.', 'Use `T extends { puntaje: number }`.'],
  'ts-u4-l3-ex4': ['Guarantee a product’s minimum structure', 'Constrain `T` to the `sku` and `etiqueta` contract without losing `costo`.', 'Keep the concrete type in the return value.'],
  'ts-u4-l4-ex1': ['Read a safe key', 'Complete `leer` so it accepts only keys present on the object.', '`K` must extend `keyof T`.'],
  'ts-u4-l4-ex2': ['Specific indexed type', 'Use `keyof` so `leer` returns the exact type for the key.', 'Return `T[K]` to relate the key and value.'],
  'ts-u4-l4-ex3': ['Fix an unrestricted key', 'Avoid access with a string that has not been validated against `keyof`.', 'Constrain the key to `keyof T`.'],
  'ts-u4-l4-ex4': ['Derive a key from an `as const` catalog', 'Derive the key union from `COLORES` and type a lookup function.', 'Combine `keyof` with `typeof`.'],
  'ts-u5-l1-ex1': ['Model loading and success', 'Define loading and ready variants, then return a description that reads `total` only when ready.', 'Use `status` as a shared literal discriminant.'],
  'ts-u5-l1-ex2': ['Add an error variant', 'Extend `Estado` with an error case and use its tag to return its message without reading fields from another variant.', 'The `status === "error"` branch narrows the object.'],
  'ts-u5-l1-ex3': ['Avoid impossible combinations', 'Represent connected state with a socket and disconnected state without one; return a label for each.', 'Do not use one object with every field optional.'],
  'ts-u5-l1-ex4': ['Integrate three request states', 'Summarize a loading, successful, or failed request, reading only the valid field for each variant.', 'Write three branches on the same `status` tag.'],
  'ts-u5-l2-ex1': ['Close a shape union', 'Implement `assertNever` and handle circle and square in an exhaustive switch.', 'The default branch should pass the remaining shape to `assertNever`.'],
  'ts-u5-l2-ex2': ['Detect the missing case', 'Add the rectangle variant and complete the switch so the remaining type is still `never`.', 'Give the new case its own formula before the default.'],
  'ts-u5-l2-ex3': ['Exhaustive command handling', 'Return messages for start and stop, and use `assertNever` to guarantee full coverage.', 'Compare the `accion` field in each case.'],
  'ts-u5-l2-ex4': ['Check a three-variant union', 'Cover loading, result, and error in an exhaustive function.', 'After the three branches, the default can only receive `never`.'],
  'ts-u5-l3-ex1': ['Create a `Result` for a conversion', 'Convert text to a positive integer and return `value` or a typed error.', 'Use `Number.isInteger` and a discriminated union on `ok`.'],
  'ts-u5-l3-ex2': ['Propagate a recoverable error', 'Validate a port and display the error without reading `value` in the failed variant.', 'Check `r.ok` first to narrow `Result`.'],
  'ts-u5-l3-ex3': ['Combine two results', 'Combine two numeric `Result` values; return the first failure or their sum if both succeed.', 'Inspect each discriminant before using its `value`.'],
  'ts-u5-l3-ex4': ['Mini safe parsing flow', 'Implement `parsearEdad`: accept only integer ages from 0 to 120 and return `Result`.', 'Represent expected failures as `error: string`; do not throw exceptions.'],
  'ts-u6-l1-ex1': ['Return a typed promise', 'Complete an async function that resolves a service name as `Promise<string>`.', 'An async function’s return annotation includes `Promise`.'],
  'ts-u6-l1-ex2': ['Await the resolved value', 'Use `await` inside `main` to display the number returned by `obtenerTotal`.', '`await` waits for the value contained in `Promise<number>`.'],
  'ts-u6-l1-ex3': ['Extract with `Awaited`', 'Declare an alias that gets the resolved type of `Promise<{ activo: boolean }>`.', '`Awaited<T>` removes the `Promise` layer from the type.'],
  'ts-u6-l1-ex4': ['Integrate asynchronous loading', 'Combine the `Awaited` result of an async function with an explicit `Promise<void>` return.', 'An async function returns a promise even when its body uses a resolved value.'],
  'ts-u6-l2-ex1': ['Narrow a caught error', 'Return `message` only if the caught unknown value is an `Error` instance.', 'Check `instanceof Error` before reading `message`.'],
  'ts-u6-l2-ex2': ['Validate an external object', 'Write a type guard that accepts an object with a numeric id and rejects any other `unknown` value.', 'First confirm `object` and not `null`; then use `in` and `typeof`.'],
  'ts-u6-l2-ex3': ['Parse JSON safely', 'Treat `JSON.parse` as `unknown` and read `nombre` only after validating its type.', 'The type guard must narrow the value to `{ nombre: string }`.'],
  'ts-u6-l2-ex4': ['Handle invalid JSON', 'Catch an error as `unknown` and return safe text for an `Error` or another value.', 'Do not access `err.message` until checking the instance.'],
  'ts-u6-l3-ex1': ['Preserve the `Promise.all` tuple', 'Combine a numeric promise and a string promise, preserving their positions when destructuring.', 'Use `as const` on the promise array.'],
  'ts-u6-l3-ex2': ['Combine task results', 'Implement an async function that accepts two numeric promises and returns their sum.', '`Promise.all` waits for both and preserves array order.'],
  'ts-u6-l3-ex3': ['Narrow `allSettled` results', 'Summarize fulfilled and rejected results without assuming every operation succeeded.', 'The `status` tag determines whether to read `value` or `reason`.'],
  'ts-u6-l3-ex4': ['Audit a partially failed batch', 'Map promises with `allSettled` and return each value or an error message.', 'Use `status` and narrow `reason` to `Error` before reading `message`.'],
  'ts-u6-l4-ex1': ['Write a UTF-8 file', 'Write text to a relative path with `node:fs/promises` and report how many characters were saved.', '`writeFile` accepts a path, text, and encoding.'],
  'ts-u6-l4-ex2': ['Read the created file', 'Write and then read the same relative file, displaying its contents in uppercase.', '`readFile` with `utf8` returns a string.'],
  'ts-u6-l4-ex3': ['Count the lines read', 'Persist three lines, read the content, and calculate how many lines it contains.', 'Split on the newline after reading the file.'],
  'ts-u6-l4-ex4': ['Clean up the temporary file', 'After writing and reading a file, delete it with `unlink` and display the content read.', 'Await `unlink` to finish the operation inside `main`.'],
  'ts-u7-l1-ex1': ['Partially update a profile', 'Accept a partial change and create an updated profile while preserving its other fields.', '`Partial` makes the `cambio` argument’s properties optional.'],
  'ts-u7-l1-ex2': ['Select a public view', 'Use `Pick` to form a summary with id and name from a wider `Usuario` type.', '`Pick` receives the source type and a union of keys.'],
  'ts-u7-l1-ex3': ['Omit internal data', 'Build an input type that excludes the `id` key from the `Cuenta` contract.', '`Omit` specifies which keys to remove.'],
  'ts-u7-l1-ex4': ['Extract a signature and return type', 'Get `Parameters` and `ReturnType` from a label function and use them to type its arguments and result.', 'Both utility types receive `typeof` the function.'],
  'ts-u7-l2-ex1': ['Make properties required and readonly', 'Transform a type with optional properties into required, read-only properties.', 'Combine `readonly` and `-?` in the mapped type.'],
  'ts-u7-l2-ex2': ['Remap keys with a prefix', 'Create a mapped type that turns each key into one with a `get` prefix.', 'Use `as` with a template literal based on `K`.'],
  'ts-u7-l2-ex3': ['Create a value type', 'Iterate over a type’s keys and create a mapped type that changes its values to booleans.', 'Assign `boolean` to each property while preserving key `K`.'],
  'ts-u7-l2-ex4': ['Integrate remapping and indexed access', 'Generate boolean flags for each property and use them in a concrete object.', 'The mapped type retains every key from the input type.'],
  'ts-u7-l3-ex1': ['Extract the resolved value', 'Implement a conditional type that extracts the type inside `Promise` and verify the result.', 'Capture the inner type with `infer`.'],
  'ts-u7-l3-ex2': ['Form an event union', 'Build template literal types to prefix the start and end events with `event:`.', 'Interpolation of a literal union distributes across its alternatives.'],
  'ts-u7-l3-ex3': ['Extract a function return type', 'Use `infer` to get a function’s return type and declare a value of that type.', 'A function matches `(...args: never[]) => infer R`.'],
  'ts-u7-l3-ex4': ['Restrict a valid route', 'Combine literal segments to allow `/api/users` and `/api/courses` routes.', 'Define a segment union and use it in a template literal.'],
  'ts-u7-l4-ex1': ['Reject an invalid type', 'Create a string schema that accepts `unknown` and returns the value only when it is text.', 'The `typeof` check happens at runtime.'],
  'ts-u7-l4-ex2': ['Compose a number schema', 'Define a number schema and use it to validate an age property from `unknown`.', 'Confirm the object is not `null` and that `age` is a number.'],
  'ts-u7-l4-ex3': ['Infer from a schema', 'Implement `Infer` with `infer` to get the type of a `Schema` instance and use it in a variable.', 'Match the received type against `Schema<infer T>`.'],
  'ts-u7-l4-ex4': ['Integrate validation and inferred type', 'Validate a user object with a string alias, derive its type with `Infer`, and use the result only when validation succeeds.', 'Return `undefined` for invalid input and derive the shape from `Schema`.'],
};

export const englishTranslation: CurriculumTranslationSeed = {
  language: { name: 'TypeScript' },
  sections: Object.fromEntries(seedSections.map((section, unitIndex) => {
    const { concept, lessons: seedLessons, exam } = section;
    const unit = unitIndex + 1;
    const [sectionTitle, sectionDescription] = sectionTitles[concept.slug];
    const existingSection = existingTranslation.sections[concept.slug];
    return [concept.slug, {
      title: sectionTitle,
      description: sectionDescription,
      lessons: Object.fromEntries(seedLessons.map((lesson, lessonIndex) => {
        const oldCopy = existingSection?.lessons?.[lesson.title] ?? Object.values(existingSection?.lessons ?? {})[lessonIndex];
        const firstCopy = firstUnitLessons[lesson.title];
        const lessonTitle = firstCopy?.title ?? oldCopy!.title!;
        const lessonTheory = firstCopy?.theory ?? oldCopy!.content!.theory!;
        const instructions = firstCopy?.instructions ?? oldCopy!.content!.instructions!;
        const itemCopy = lessonItemCopy[lesson.title];
        if (!itemCopy) throw new Error(`Missing TypeScript item copy for ${lesson.title}`);
        const { topic, hint } = itemCopy;
        const exerciseLabels = ['Guided application', 'Second case', 'Variation and boundary', 'Mini integration'];
        const firstUnitCopies = firstUnitItemCopies[lessonIndex] ?? [];
        const exercises = Object.fromEntries((lesson.content.exercises ?? []).map((exercise, exerciseIndex) => {
          const firstUnitExact = unit === 1 ? firstUnitCopies[exerciseIndex + 2] : undefined;
          const exact = unit === 1 ? firstUnitExact : exerciseCopiesById[exercise.id];
          const title = exact?.[0] ?? exerciseLabels[exerciseIndex]!;
          const prompt = exact?.[1] ?? `Complete the ${topic} case for the input shown in the code and preserve the type contract.`;
          const exerciseHint = exact?.[2] ?? hint;
          return [exercise.id, { title, prompt, hint: exerciseHint }];
        }));
        const examples = Object.fromEntries((lesson.content.examples ?? []).map((example, exampleIndex) => {
          const exact = unit === 1 ? firstUnitCopies[exampleIndex] : undefined;
          const title = exact?.[0] ?? `${exampleIndex === 0 ? 'Use of' : 'Variation on'} ${topic}`;
          const explanation = exact?.[1] ?? `Executable example applying ${topic} with a different input.`;
          return [example.id, { title, explanation }];
        }));
        return [lesson.title, {
          title: lessonTitle,
          content: {
            theory: lessonTheory,
            context: firstCopy?.context ?? `In a TypeScript project, ${topic} helps express decisions and data in a verifiable way before JavaScript runs.`,
            comparison: firstCopy?.comparison ?? `Check what the type system guarantees and what must be validated at runtime. ${generatedHints[lesson.title]!}`,
            instructions,
            examples,
            exercises,
          },
        }];
      })),
      ...(exam ? { exam: {
        title: `Unit ${unit} exam: ${sectionTitle}`,
        description: `Apply the TypeScript concepts and executable practice from ${sectionTitle.toLowerCase()}. Passing awards XP and unlocks the next unit.`,
        theoryQuestions: Object.fromEntries(exam.theoryQuestions.map((question) => {
          const copy = questionCopies[question.id]!;
          return [question.id, {
            ...copy,
            options: unit === 1 ? copy.options : keepSeedAnswerPositions(copy.options, question.correctIndex),
          }];
        })),
        practicalTasks: Object.fromEntries(exam.practicalTasks.map((task) => [task.id, practicalCopies[task.id]! ])),
      } } : {}),
    }];
  })),
};
