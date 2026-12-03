import type { CurriculumTranslationSeed } from '../../types';

// Item-by-item English translation of the canonical Rust curriculum seed.
export const englishTranslation: CurriculumTranslationSeed = {
  "language": {
    "name": "Rust"
  },
  "sections": {
    "primeros-pasos": {
      "lessons": {
        "Hola, Rust: tu primer programa": {
          "content": {
            "examples": {
              "rust-u1-l1-e1": {
                "title": "Minimal anatomy with comment and greeting",
                "explanation": "The compiler places `fn main()` at the start of the binary, discards the `//` comment, and executes `println!` to `stdout`."
              },
              "rust-u1-l1-e2": {
                "title": "Interpolating multiple values with `{}`",
                "explanation": "Each `{}` marker is replaced in order by the arguments passed after the format string."
              }
            },
            "exercises": {
              "rust-u1-l1-ex1": {
                "title": "Your first greeting in Rust",
                "prompt": "Complete the `main` function to print exactly `Hola, mundo` to the console.",
                "hint": "Type `println!(\"Hola, mundo\");` inside the braces of `main`."
              },
              "rust-u1-l1-ex2": {
                "title": "Tab in two lines",
                "prompt": "Prints two lines: the first should say `Lenguaje: Rust` using a `{}` marker for `\"Rust\"`, and the second should say `Compilación: exitosa`.",
                "hint": "Use `println!(\"Lenguaje: {}\", \"Rust\");` on the first line and `println!(\"Compilación: exitosa\");` on the second."
              },
              "rust-u1-l1-ex3": {
                "title": "Fix macro and semicolon",
                "prompt": "The following program does not compile because the macro sign in `println` and a semicolon are missing. Correct it so that it prints exactly the expected two lines.",
                "hint": "Add `!` after `println` and `;` to the end of the first statement."
              },
              "rust-u1-l1-ex4": {
                "title": "Formatted boot banner",
                "prompt": "Write a program with a leading comment that documents the block and displays exactly three lines using `println!` with `{}` markers for the values `\"Rust\"`, `2026`, `7`, and `\"activo\"`:\n[CodeNexus] Course: Rust\nEdition: 2026 | Modules: 7\nEnvironment status: active",
                "hint": "You can pass multiple arguments separated by commas: `println!(\"Edición: {} | Módulos: {}\", 2026, 7);`."
              }
            },
            "theory": "An executable program in Rust needs exactly one function called `main`, declared with the syntax `fn main() { ... }`. When compiling with `rustc`, the operating system starts execution at the first statement within its `{}` braces.\n\nTo display text in the console, the `println!` macro is used. The `!` exclamation mark distinguishes a **macro** from a normal function: before generating machine code, the compiler expands `println!` and checks at compile time that the number of `{}` markers matches the given arguments. This avoids classic formatting errors that in other languages ​​only appear when executed.\n\nAdditionally, Rust allows you to document your code with line comments (`// texto`) or block comments (`/* texto */`), which are completely ignored by the compiler. Each statement that performs a separate action, such as calling `println!`, ends with a semicolon `;`.",
            "context": "Write, comment and run a minimal program in Rust understanding the anatomy of `fn main()` and the use of the `println!` macro. In command-line services, system tools, or quick tests in `rustc`, all binary execution begins at a single entry point (`main`) that outputs traceable results to standard output.",
            "comparison": "- Forgetting `!` in `println` causes a compilation error because `println` without `!` looks for a non-existent function instead of the macro.\n- Skipping `;` between two consecutive calls to `println!` generates a syntax error.\n- Typing text outside of double quotes (`\"...\"`) causes Rust to try to interpret it as an identifier or variable.",
            "instructions": "Complete the `main` function to print exactly `Hola, mundo` to the console."
          },
          "title": "Hello Rust: your first program"
        },
        "Variables, mutabilidad y shadowing": {
          "content": {
            "examples": {
              "rust-u1-l2-e1": {
                "title": "Immutability, `let mut` and `const` in action",
                "explanation": "It combines a typed global constant, an immutable binding `curso`, and a mutable counter `completadas`."
              },
              "rust-u1-l2-e2": {
                "title": "Shadowing transforming value and type",
                "explanation": "Redeclaring `let codigo` allows replacing the type `&str` with `usize` while maintaining immutability."
              }
            },
            "exercises": {
              "rust-u1-l2-ex1": {
                "title": "Declare constant and immutable variable",
                "prompt": "Declare a constant `LIMITE: u32 = 10;` and an immutable variable `etiqueta` with value `\"Nivel\"`. Print `Nivel máximo: 10`.",
                "hint": "Remember that `const` requires the type `: u32` before the `=`."
              },
              "rust-u1-l2-ex2": {
                "prompt": "Create a mutable variable `bateria` starting at `80`, subtract `25` for usage, and add `10` for fast reload. Print `Batería actual: 65%`.",
                "hint": "Use `bateria -= 25;` and `bateria += 10;` before `println!`.",
                "title": "Update a mutable counter"
              },
              "rust-u1-l2-ex3": {
                "title": "Change type with shadowing instead of `mut`",
                "prompt": "The following code fails because it attempts to save the length (`usize`) inside a variable `mut` that contained `&str`. Fix the code using shadowing (`let`) so that it prints `Caracteres: 9`.",
                "hint": "Change `let mut palabra` to `let palabra` and prepend `let` on the second line."
              },
              "rust-u1-l2-ex4": {
                "title": "Internal scope with temporary shadowing",
                "prompt": "Declare `let tarifa = 20;` in `main`. Inside a `{ ... }` block, shadow with `let tarifa = tarifa + 5;` and print `Tarifa temporal: 25`. Outside the block, print `Tarifa base: 20`.",
                "hint": "When the `}` key is closed, the shaded `tarifa` variable disappears and the original one is visible again."
              }
            },
            "instructions": "Declare a constant `LIMITE: u32 = 10;` and an immutable variable `etiqueta` with value `\"Nivel\"`. Print `Nivel máximo: 10`.",
            "theory": "In Rust, variables declared with `let` are **immutable by default**. If you try to reassign `x = 10;` over a link created with `let x = 5;`, the compiler will reject the code. This decision forces us to explicitly declare when a state changes.\n\nTo allow changes to the same variable, `let mut` is used. Unlike mutability, shadowing consists of redeclaring `let` with the same name (`let x = x + 1;` or even changing the type, for example from `&str` to `usize` with `let dato = dato.len();`). Each `let` creates a new immutable link without the need to invent names like `dato_str` and `dato_len`.\n\nFinally, constants (`const`) have a mandatory type and name in `MAYUSCULAS_CON_GUIONES`, do not support `mut` and must be known at compile time (for example `const MAX_INTENTOS: u32 = 3;`).",
            "context": "Control when a piece of data remains fixed and when it can change explicitly using `let`, `let mut`, shadowing, and `const`. In real programs (server configurations, retry counters, or input parsing), making it visible which values ​​are mutated and which are just transformed into new variables reduces unexpected side effects.",
            "comparison": "- **`let mut` vs shadowing**: `let mut` changes the value while maintaining the same type; shadowing creates a new variable (it can change type and remain immutable).\n- **Common error**: trying to mutate the type of a `let mut` variable (for example, assigning an integer where there was text); Rust only allows changing the value to the same type when you use `mut`.\n- **Common error**: Declaring `const` without noting its explicit type (`const LIMITE = 10;` fails; must be `const LIMITE: i32 = 10;`)."
          },
          "title": "Variables, mutability and shadowing"
        },
        "Tipos de datos escalares y compuestos": {
          "content": {
            "examples": {
              "rust-u1-l3-e1": {
                "title": "Scalars, explicit conversion and arithmetic",
                "explanation": "Demonstrates integer division `/`, modulo `%`, and explicit conversion with `as f64` to obtain the exact average."
              },
              "rust-u1-l3-e2": {
                "title": "Unstructured tuple and fixed array",
                "explanation": "Unpacks a heterogeneous tuple into named variables and indexes an array `[i32; 3]`."
              }
            },
            "exercises": {
              "rust-u1-l3-ex1": {
                "title": "Inventory with explicit scalar types",
                "prompt": "Declare `unidades` (`u32` = `14`), `peso_kg` (`f64` = `2.5`), `pasillo` (`char` = `'C'`), and `disponible` (`bool` = `true`). Print `Pasillo C: 14 uds (2.5 kg) - disponible: true`.",
                "hint": "Remember to use single quotes `'C'` for the `char`."
              },
              "rust-u1-l3-ex2": {
                "title": "Integer distribution and decimal average",
                "prompt": "With `total_paginas: u32 = 29` and `dias: u32 = 4`, calculate how many full pages correspond per day (`/`), how many are left over (`%`), and the exact average in `f64` to 2 decimal places (`{:.2}`). Print `7 por día, sobran 1 (media 7.25)`.",
                "hint": "Converts both operands: `(total_paginas as f64) / (dias as f64)`."
              },
              "rust-u1-l3-ex3": {
                "title": "Fix type mismatch in tuple and sum",
                "prompt": "The following code mixes types by adding the integer and decimal fields of tuple `factura` and indexes the tuple as if it were an array. Correct it to print `Cliente: Luz | Total: 45.5`.",
                "hint": "Tuples use periods (`factura.0`, `factura.1 as f64 + factura.2`), not square brackets."
              },
              "rust-u1-l3-ex4": {
                "title": "Weekly summary with fixed array and tuple",
                "prompt": "Given the array `horas: [i32; 4] = [3, 4, 2, 5]`, add its 4 elements into `total`, save the pair `(total, horas[3])` into a tuple `resumen`, destruct it into `(acumulado, ultima)`, and print `Total: 14h (última sesión: 5h)`.",
                "hint": "You can add the 4 indices `horas[0] + horas[1] + horas[2] + horas[3]` and construct `let resumen = (total, horas[3]);`."
              }
            },
            "theory": "Rust is a **statically typed** language: every value has a type known at compile time. The four fundamental scalar types are:\n- **Integers**: signed (`i8`, `i16`, `i32`, `i64`, `isize`) and unsigned (`u8`, `u16`, `u32`, `u64`, `usize`). By default an integer literal is inferred as `i32`. Integer division (`9 / 2`) truncates `4` and `%` returns the remainder (`9 % 2 == 1`).\n- **Floating**: `f64` (default) and `f32`. Rust does **not** automatically convert `i32` to `f64`; if you need to operate both, convert explicitly with `as f64`.\n- **Booleans (`bool`)**: `true` or `false`.\n- **Characters (`char`)**: A 4-byte Unicode scalar value enclosed in single quotes (`'R'`, `'ñ'`, `'✓'`).\n\n**Composite types** group multiple values:\n- **Tuples**: fixed length with potentially different types, for example `let punto: (i32, f64, bool) = (4, 2.5, true);`. It is accessed by index (`punto.0`) or destructuring (`let (x, y, activo) = punto;`).\n- **Fixed arrangements**: fixed length and identical type `[T; N]`, for example `let notas: [i32; 3] = [8, 9, 10];`. It is accessed with `notas[0]` and if the index is constant out of range, Rust fails to compile.",
            "instructions": "Declare `unidades` (`u32` = `14`), `peso_kg` (`f64` = `2.5`), `pasillo` (`char` = `'C'`), and `disponible` (`bool` = `true`). Print `Pasillo C: 14 uds (2.5 kg) - disponible: true`.",
            "context": "Select scalar types (`i32`, `u32`, `f64`, `bool`, `char`) and fixed-size composite types (tuples and arrays) by performing arithmetic operations without type errors. In telemetry, inventory or 2D coordinates, choosing the exact type prevents silent overflows and accidental mixing of integers with decimals.",
            "comparison": "- **Tuple vs array**: use tuple when each position represents a different field of a different type; uses array `[T; N]` when all elements share type and represent a fixed collection.\n- **Common error**: mixing `i32` with `f64` in `2 + 1.5` produces a type error; you must write `2.0 + 1.5` or `(2 as f64) + 1.5`.\n- **Common error**: using `\"A\"` double quotes expecting a `char` (`\"A\"` is `&str`; `'A'` is `char`)."
          },
          "title": "Scalar and Composite Data Types"
        },
        "Funciones y expresiones": {
          "content": {
            "examples": {
              "rust-u1-l4-e1": {
                "title": "Pure function with implicit return without `;`",
                "explanation": "The last line `precio - rebaja` lacks a semicolon, so it returns the calculated `f64`."
              },
              "rust-u1-l4-e2": {
                "title": "Block as expression inside `main`",
                "explanation": "A `{ ... }` block can be evaluated directly to assign a calculated value to an immutable variable."
              }
            },
            "exercises": {
              "rust-u1-l4-ex1": {
                "title": "`triple` function with return by expression",
                "prompt": "Implements the `triple(n: i32) -> i32` function to return `n * 3` without using `return` or `;` in the final expression. Call `triple(7)` from `main` and print `21`.",
                "hint": "The body of `triple` is simply `n * 3`."
              },
              "rust-u1-l4-ex2": {
                "title": "Perimeter of a rectangle",
                "prompt": "Defines `perimetro(ancho: u32, alto: u32) -> u32` that calculates `2 * (ancho + alto)`. From `main`, evaluate it with `6` and `4` and print `Perímetro: 20`.",
                "hint": "Calculates `let suma = ancho + alto;` and ends the block with `suma * 2` without a semicolon."
              },
              "rust-u1-l4-ex3": {
                "title": "Fix semicolon and expression block",
                "prompt": "Fix errors returned by `;` in the `normalizar` function and in the `ajuste` block within `main` so that the program prints `Valor: 18`.",
                "hint": "Removes the final `;` from `limitado * 2;` and `base + 5;`."
              },
              "rust-u1-l4-ex4": {
                "title": "Composition of functions for simple invoice",
                "prompt": "Create `subtotal(precio: f64, cantidad: u32) -> f64` that multiplies `precio * (cantidad as f64)`, and `con_impuesto(monto: f64) -> f64` that adds 10% (`monto * 1.10`). From `main`, calculate the total of `3` items in `12.0` and print `Total con impuesto: 39.60`.",
                "hint": "`let total = con_impuesto(subtotal(12.0, 3));` and then `println!(\"Total con impuesto: {:.2}\", total);`."
              }
            },
            "instructions": "Implements the `triple(n: i32) -> i32` function to return `n * 3` without using `return` or `;` in the final expression. Call `triple(7)` from `main` and print `21`.",
            "context": "Design reusable functions with typed parameters, explicit return `->` and precise distinction between statements (`;`) and expressions in Rust. In any real code base, breaking calculations into small pure functions makes it easier to read, test, and compose logic without hidden effects.",
            "comparison": "- **Final expression vs `return`**: `a * b` at the end of the function is idiomatic; `return a * b;` is only useful for returning early in a conditional branch.\n- **Common Bug**: Adding `;` to the end of the return expression (`fn doble(n: i32) -> i32 { n * 2; }`) causes the function to return `()` instead of `i32`.\n- **Common error**: omitting the type of a parameter (`fn sumar(a, b)` is invalid).",
            "theory": "Functions in Rust are defined with `fn nombre(param: Tipo) -> TipoRetorno { ... }`. Unlike local variables, **function parameters always require explicit type annotation**, turning the signature into a clear and readable contract.\n\nA central feature of Rust is that it is an **expression-oriented** language:\n- A **statement** performs an action and ends in `;`, returning the unit type `()` (empty tuple).\n- An **expression** evaluates to a value. A `{ ... }` block is also an expression whose value is that of its **last expression without a semicolon** at the end.\n\nTherefore, in idiomatic Rust the implicit return at the end of a function is simply written as the last line **without `;`** (for example `a + b`), reserving the `return` keyword for early exits before the end of the function. If you mistakenly place a `;` at the end of the last line when the function expects to return `i32`, the block will return `()` and the compiler will warn you of the type mismatch."
          },
          "title": "Functions and expressions"
        },
        "Control de flujo": {
          "content": {
            "examples": {
              "rust-u1-l5-e1": {
                "title": "`if` as expression and `loop` with return",
                "explanation": "`if` selects the label directly in the mapping and `loop` returns the accumulated value upon reaching `break`."
              },
              "rust-u1-l5-e2": {
                "title": "`for` with inclusive range and descending `while`",
                "explanation": "Combines an inclusive range `1..=5` with `for` and a controlled countdown with `while`."
              }
            },
            "exercises": {
              "rust-u1-l5-ex1": {
                "title": "Classify temperature with `if` expression",
                "prompt": "Given `let temp = 18;`, use a `if` expression to map `\"frío\"` if `temp < 15`, `\"templado\"` if `temp <= 25`, and `\"caluroso\"` otherwise. Print `Clima: templado`.",
                "hint": "Both branches and the final `else` must produce `&str` literals and end with `;` after the last brace."
              },
              "rust-u1-l5-ex2": {
                "title": "Add pairs in inclusive range `1..=10`",
                "prompt": "Use a loop `for` with inclusive range `1..=10` to add only the even numbers. Print `Suma de pares: 30`.",
                "hint": "Inside `for`, check `if n % 2 == 0 { suma += n; }`."
              },
              "rust-u1-l5-ex3": {
                "title": "Fix incompatible types and exclusive range",
                "prompt": "The following program wants to calculate the product `1 * 2 * 3 * 4 * 5` (120) and label it `\"exacto\"` if it gives `120` or `\"otro\"` if not. Fixes the range and types of the `if` expression to print `Resultado: exacto (120)`.",
                "hint": "Change `1..5` to `1..=5` and `0` in `else` to `\"otro\"`."
              },
              "rust-u1-l5-ex4": {
                "title": "Simulate savings with `loop` and `break valor`",
                "prompt": "Defines `meta_meses(ahorro_mensual: u32, meta: u32) -> u32` to use a `loop` by incrementing `meses` and `total` each turn until `total >= meta`, returning `meses` via `break meses;`. With `ahorro_mensual = 35` and `meta = 100`, print `Meses necesarios: 3`.",
                "hint": "In each iteration do `meses += 1; total += ahorro_mensual; if total >= meta { break meses; }` and leave `loop { ... }` as the final expression without `;`."
              }
            },
            "instructions": "Given `let temp = 18;`, use a `if` expression to map `\"frío\"` if `temp < 15`, `\"templado\"` if `temp <= 25`, and `\"caluroso\"` otherwise. Print `Clima: templado`.",
            "theory": "In Rust, `if` conditions must be strictly of type `bool` (there is no implicit conversion from integers like `0` or `1` to boolean) and do not require parentheses around the condition. Also, `if ... else ...` is an **expression**, so you can assign it directly to a variable (`let estado = if ok { \"activo\" } else { \"pausa\" };`) as long as both branches return the same type.\n\nRust offers three loop constructs:\n1. **`loop`**: repeat indefinitely until you find `break`. You can even return a value with `break resultado;`, useful for iterative calculations until a condition is met.\n2. **`while condicion`**: Repeat as long as the boolean condition is `true`.\n3. **`for elemento in origen`** - The most idiomatic and safe loop for traversing ranges or arrays without manual indexes. The ranges use `1..5` (semi-open: `1, 2, 3, 4`) or `1..=5` (inclusive: `1, 2, 3, 4, 5`). Also supports `.rev()` to traverse in reverse order.",
            "context": "Make decisions with `if`/`else` as an expression and repeat tasks with `loop` (including return with `break valor`), `while` and `for` over ranges and iterables. In validation algorithms, bounded retries, or number series traversals, choosing the correct loop eliminates index out-of-range errors.",
            "comparison": "- **`for` vs `while` over indexes**: Using `for n in arreglo` avoids limit errors (`off-by-one`) and eliminates repeated range checks at runtime.\n- **Common error**: writing `if numero { ... }` expecting non-zero to be true; Rust requires `if numero != 0`.\n- **Common Bug**: Returning `&str` in branch `if` and an integer in `else` when allocating `let x = if ...`; all branches must match in type."
          },
          "title": "Flow control"
        }
      },
      "exam": {
        "theoryQuestions": {
          "rust-u1-q1": {
            "options": [
              "Indicates that it is an asynchronous function that prints in the background.",
              "Indicates that it is a macro that validates in compilation the match between `{}` and its arguments.",
              "Indicates that the line does not need to end with a semicolon.",
              "Indicates that the text is automatically saved in a global constant."
            ],
            "explanation": "The `!` identifies a macro in Rust; `println!` expands the format when compiling and detects missing or leftover markers before running.",
            "prompt": "What does the sign `!` in `println!(\"Hola\");` indicate and what advantage does it provide at compile time?"
          },
          "rust-u1-q2": {
            "options": [
              "Shadowing allows you to reuse the name by changing the type of the value and maintaining immutability.",
              "`let mut` allows you to change the type of the variable freely at runtime.",
              "Shadowing only works with `const` constants.",
              "`let mut` creates a copy in a new scope and hides the old one."
            ],
            "explanation": "With `let mut` you can only reassign values of the same type; with shadowing (`let`), you create a new immutable link that can even have another type (`&str` to `usize`).",
            "prompt": "What is an actual difference between `let mut` and *shadowing* with `let`?"
          },
          "rust-u1-q3": {
            "options": [
              "Because `5_i32` is too small for a decimal number.",
              "Because numeric literals cannot use underscores.",
              "Because Rust does not do implicit conversions between integers (`i32`) and floats (`f64`).",
              "Because the `+` operator only accepts `mut` variables."
            ],
            "explanation": "Rust requires explicit type matching in arithmetic operations; to add them you must convert explicitly with `as f64`.",
            "prompt": "Why does `let suma = 5_i32 + 2.5_f64;` fail to compile in Rust?"
          },
          "rust-u1-q4": {
            "options": [
              "The compiler ignores this and returns `x * 2` normally.",
              "The function returns `0` by default.",
              "The program enters an infinite loop when executing `doble`.",
              "The function happens to return `()` and the compilation fails because the signature promises `i32`."
            ],
            "prompt": "What happens if you add a semicolon `;` to the end of the last line of this function?",
            "explanation": "Adding `;` transforms an expression into a unit statement of type `()`, which contradicts the return `-> i32`."
          },
          "rust-u1-q5": {
            "options": [
              "`1, 2, 3` (excludes top end `4`).",
              "`1, 2, 3, 4` (includes both ends).",
              "`0, 1, 2, 3`.",
              "`4, 3, 2, 1`."
            ],
            "prompt": "What values does the `for i in 1..4` range produce in Rust?",
            "explanation": "`a..b` is a semi-open range `[a, b)`; to include `4` you must write `1..=4`."
          }
        },
        "practicalTasks": {
          "rust-u1-p1": {
            "title": "Electrical consumption calculator",
            "prompt": "Declare `const TARIFA_KWH: f64 = 0.20;`. Defines a function `costo_total(kwh: u32) -> f64` that returns `(kwh as f64) * TARIFA_KWH`. In `main`, calculate the cost for `125` kWh and print `Factura: 25.00 EUR`.",
            "hint": "Multiply `kwh as f64` by `TARIFA_KWH` without a trailing semicolon in `costo_total`."
          },
          "rust-u1-p2": {
            "title": "Weekly Progress Evaluator",
            "prompt": "Given the array `puntos: [i32; 5] = [10, 15, 20, 10, 25]`, sum them using a `for` loop in a mutable variable `total`. Then use `if` as an expression to map `\"Aprobado\"` if `total >= 70` or `\"Repaso\"` otherwise. Print `Total: 80 | Estado: Aprobado`.",
            "hint": "Step through with `for p in puntos { total += p; }` and then `let estado = if total >= 70 { \"Aprobado\" } else { \"Repaso\" };`."
          }
        },
        "title": "Unit 1 Exam: Getting Started (first-steps)",
        "description": "Assess your mastery of `println!`, variables, mutability, shadowing, scalar/composite types, functions, expressions, and control flow to unlock Unit 2."
      },
      "title": "First steps",
      "description": "Write your first program in Rust, master variables, mutability, shadowing, scalar and compound types, functions and control flow."
    },
    "ownership-y-prestamos": {
      "lessons": {
        "Ownership: quién es dueño de cada valor": {
          "content": {
            "examples": {
              "rust-u2-l1-e1": {
                "title": "`Copy` in integers vs `move` when passing `String` to a function",
                "explanation": "The integers on the stack are copied keeping both variables valid, while `String` is moved upon entry into the function."
              },
              "rust-u2-l1-e2": {
                "title": "Return ownership or use `.clone()` explicitly",
                "explanation": "`.clone()` creates a separate backup in the heap while `decorar` consumes and returns the modified value."
              }
            },
            "exercises": {
              "rust-u2-l1-ex1": {
                "title": "Create a `String` in the heap and measure bytes",
                "prompt": "Create a variable `lenguaje` of type `String` with the content `\"Rust\"` using `String::from` and print `Lenguaje: Rust (4 bytes)`.",
                "hint": "`println!(\"Lenguaje: {} ({} bytes)\", lenguaje, lenguaje.len());`."
              },
              "rust-u2-l1-ex2": {
                "title": "Preserve value with `.clone()`",
                "prompt": "Clone `etiqueta` to `copia`, add `\" v2\"` to `copia` with `.push_str(\" v2\")`, and print `Original: núcleo | Copia: núcleo v2`.",
                "hint": "Declare `let mut copia = etiqueta.clone();`."
              },
              "rust-u2-l1-ex3": {
                "title": "Fix use after `move`",
                "prompt": "The following program attempts to print `nombre` after having moved it to `anunciar`. Have `anunciar` return the received `String` (`-> String`) and remap its return to `main` for printing:\nProcessing: Ada\nAvailable again: Ada",
                "hint": "Change `anunciar` to return `nombre` without `;` at the end, and in `main` capture `let nombre = anunciar(nombre);`."
              },
              "rust-u2-l1-ex4": {
                "title": "Transformation chain returning ownership",
                "prompt": "Create `agregar_prefijo(texto: String) -> String` that returns `format!(\"[LOG] {}\", texto)` and `agregar_cierre(mut texto: String) -> String` that adds `\" [OK]\"` with `push_str`. In `main`, pass `String::from(\"inicio\")` through both functions and print `[LOG] inicio [OK]`.",
                "hint": "`let paso1 = agregar_prefijo(evento); let paso2 = agregar_cierre(paso1);`."
              }
            },
            "context": "Understand the three rules of ownership, the difference between stack and heap, when a move occurs (`move`) and when a type implements `Copy` or requires `.clone()`. On critical systems without a garbage collector, this model guarantees to free heap memory exactly once when going out of scope, without leaks or double freeing.",
            "comparison": "- **`Copy` vs `move` vs `Clone`**: `i32` is automatically copied (`Copy`); `String` is moved by default (`move`) and is only explicitly duplicated with `.clone()`.\n- **Common error**: using a `String` after assigning it to another variable or passing it by value to a function (`borrow of moved value`).\n- **Common error**: abusing `.clone()` when it would be enough to return the value or lend it with a reference.",
            "instructions": "Create a variable `lenguaje` of type `String` with the content `\"Rust\"` using `String::from` and print `Lenguaje: Rust (4 bytes)`.",
            "theory": "Every value in Rust follows three strict rules checked when compiling:\n1. Every value has a single owner variable (*owner*).\n2. There can only be one owner at a time.\n3. When the owner leaves its scope (`}`), Rust automatically executes `drop` and frees its memory.\n\nFixed-size types known at compile time (such as `i32`, `f64`, `bool`, `char`, and tuples of types `Copy`) live in the **stack** and are copied bit by bit when allocated (`let b = a;`). On the other hand, types with a dynamic buffer in the **heap** such as `String` (created with `String::from(\"Rust\")`) store a pointer, length and capacity on the stack. If `let s2 = s1;` copied the pointer while keeping both active, when going out of scope both would try to free the same block from the heap (*double free*).\n\nTo avoid this, Rust **moves** the property: `s2` becomes the sole owner and `s1` is invalidated. The same thing happens when passing a `String` by value to a function. If you really need to keep two independent copies in the heap, you must explicitly request it with `s1.clone()`."
          },
          "title": "Ownership: who owns each security"
        },
        "Referencias y préstamos": {
          "content": {
            "examples": {
              "rust-u2-l2-e1": {
                "title": "Read-only loan vs mutable loan",
                "explanation": "`longitud` reads the data with `&String` without moving it, and `enfatizar` modifies the same `String` with `&mut String`."
              },
              "rust-u2-l2-e2": {
                "title": "Safe sequential use thanks to NLL (multiple `&T`, then `&mut T`)",
                "explanation": "After the last use of `vista1` and `vista2` in `println!`, their loans end and the mutable loan `editor` is enabled."
              }
            },
            "exercises": {
              "rust-u2-l2-ex1": {
                "prompt": "Complete `contar_caracteres(s: &String) -> usize` to return `s.chars().count()` and use it in `main` without losing ownership of `titulo`, printing `\"Aprender Rust\" tiene 13 caracteres`.",
                "hint": "Passes `&titulo` to `contar_caracteres` and returns `s.chars().count()` without `;`.",
                "title": "Check length without moving"
              },
              "rust-u2-l2-ex2": {
                "title": "Increase score using `&mut`",
                "prompt": "Implements `sumar_bono(puntos: &mut i32, bono: i32)` using `*puntos += bono;`. In `main`, start `let mut marcador = 40;`, call `sumar_bono(&mut marcador, 15)`, and print `Marcador: 55`.",
                "hint": "To modify the number behind a mutable reference use `*puntos += bono;`."
              },
              "rust-u2-l2-ex3": {
                "title": "Resolve aliasing conflict in the borrow checker",
                "prompt": "The following code does not compile because `lectura` is still alive when `escritura = &mut nota` is created. Reorders the statements to print the read first and then apply the mutable loan, producing:\nBefore: Draft\nAfter: Final draft",
                "hint": "Print `println!(\"Antes: {}\", lectura);` before creating `let escritura = &mut nota;`."
              },
              "rust-u2-l2-ex4": {
                "title": "Normalize and summarize text with loanwords",
                "prompt": "Create `agregar_etiqueta(s: &mut String)` which adds `\" [OK]\"` and `resumen(s: &String) -> String` which returns `format!(\"{} ({} bytes)\", s, s.len())`. About `let mut estado = String::from(\"Sistema\");`, apply both functions and print `Sistema [OK] (12 bytes)`.",
                "hint": "Call `agregar_etiqueta(&mut estado);` first and then `println!(\"{}\", resumen(&estado));`."
              }
            },
            "context": "Allow functions and blocks to read or modify data without transferring ownership through immutable (`&T`) and mutable (`&mut T`) references, respecting the *borrow checker* rules. Avoiding moving large data structures improves performance and ensures the absence of data races and dangling references in compilation.",
            "comparison": "- **`&T` vs `&mut T`**: multiple simultaneous readers (`&T`) are safe because no one writes; a writer (`&mut T`) needs uniqueness to avoid inconsistent reads.\n- **Common error**: using an immutable reference `r1` *after* having taken `&mut x` on the same variable (`cannot borrow x as mutable because it is also borrowed as immutable`).\n- **Common error**: forgetting `let mut` in the original variable when trying to pass `&mut variable`.",
            "theory": "Instead of giving up ownership of a `String` or structure and then having to return it, we can create a **borrowing* using a reference:\n- **Immutable reference (`&T`)**: allows you to read the value without owning or modifying it. It is created with `&variable`.\n- **Mutable reference (`&mut T`)**: allows modifying the borrowed value without taking ownership. Requires that the original variable be `let mut` and that the reference be created with `&mut variable`.\n\nThe **borrow checker** enforces two golden rules at any point in the code:\n1. At the same time you can have **many immutable references (`&T`)** **OR** **a single mutable reference (`&mut T`)**, never both coexisting as long as the reads continue to be used.\n2. Every reference must always be valid (it cannot survive the original owner, avoiding *dangling pointers*).\n\nThanks to *Non-Lexical Lifetimes (NLL)*, the loanword terminates immediately after its last use, allowing a mutable loanword to be created after having finished using previous immutable references.",
            "instructions": "Complete `contar_caracteres(s: &String) -> usize` to return `s.chars().count()` and use it in `main` without losing ownership of `titulo`, printing `\"Aprender Rust\" tiene 13 caracteres`."
          },
          "title": "References and loans"
        },
        "Slices y el tipo `&str`": {
          "content": {
            "examples": {
              "rust-u2-l3-e1": {
                "title": "Text slices with abbreviated syntax and function that accepts `&str`",
                "explanation": "`primera_palabra` accepts both `&String` by deref coercion and a `&str` literal without making copies."
              },
              "rust-u2-l3-e2": {
                "title": "Array Slices (`&[i32]`)",
                "explanation": "Creates a `&serie[1..4]` view over the intermediate elements without copying the original array."
              }
            },
            "exercises": {
              "rust-u2-l3-ex1": {
                "title": "Extract prefix and suffix with `&str`",
                "prompt": "Given `let codigo = String::from(\"RUST-2026\");`, create `prefijo` with the first 4 bytes (`&codigo[..4]`) and `anio` with the last 4 (`&codigo[5..]`). Print `Prefijo: RUST | Año: 2026`.",
                "hint": "Remember that the index `4` corresponds to the script `'-'`, so the year starts at the index `5`."
              },
              "rust-u2-l3-ex2": {
                "title": "Generic function in views `&[i32]`",
                "prompt": "Implements `maximo_slice(nums: &[i32]) -> i32` by looping through `nums` to find the largest value (assumes at least 1 element). In `main`, pass the `&datos[1..4]` slice of `[3, 18, 9, 27, 4]` and print `Máximo en ventana: 27`.",
                "hint": "Start `let mut max = nums[0];` and loop through `for &n in nums { if n > max { max = n; } }`."
              },
              "rust-u2-l3-ex3": {
                "title": "Fix UTF-8 limit and `&str` type",
                "prompt": "The following code fails to cut `\"café\"` into `[0..4]` because `'é'` occupies 2 bytes (bytes 3 and 4), and also requests `&String`, preventing literals from being passed. Change the parameter to `&str` and set the range to `[0..5]` (the full word in UTF-8) to print `Palabra: café`.",
                "hint": "`'c'`, `'a'`, `'f'` are 1 byte each (indexes 0, 1, 2) and `'é'` occupies indexes 3 and 4; that's why `[0..5]` ends right after `'é'`."
              },
              "rust-u2-l3-ex4": {
                "title": "Split key and value with `find` and slices",
                "prompt": "Implements `separar_par(linea: &str) -> (&str, &str)` by searching the index of `':'` (with `linea.find(':').unwrap()`) to return `(&linea[..pos], &linea[pos + 1..])`. Try it with `String::from(\"puerto:8080\")` and print `Clave=puerto, Valor=8080`.",
                "hint": "`let pos = linea.find(':').unwrap(); (&linea[..pos], &linea[pos + 1..])`."
              }
            },
            "instructions": "Given `let codigo = String::from(\"RUST-2026\");`, create `prefijo` with the first 4 bytes (`&codigo[..4]`) and `anio` with the last 4 (`&codigo[5..]`). Print `Prefijo: RUST | Año: 2026`.",
            "context": "Work with borrowed views of contiguous sequences (`&str` for text and `&[T]` for arrays or vectors) without copying memory or losing boundary security. By accepting `&str` or `&[i32]` instead of `&String` or `&Vec<i32>`, your functions serve both dynamic data from the heap and literals and fixed arrays from the stack.",
            "comparison": "- **`&str` vs `&String`**: prefer `fn procesar(s: &str)` in function signatures; accepts `&String`, `&str` and partial slices without copy.\n- **Common error**: cutting a string slice with arbitrary indexes over text with accents or emojis (for example `&\"café\"[0..4]` fails because `'é'` occupies 2 bytes, from index 3 to 5).\n- **Common error**: forgetting the `&` when creating a slice (`let parte = arr[0..2];` tries to move an unknown size in compilation; it must be `&arr[0..2]`).",
            "theory": "A **slice** is a reference to a contiguous portion of a collection, so it never owns the memory: it only stores a pointer to the first element of the window and its length.\n\n- **Chain slices (`&str`)**: obtained by indexing ranges on a `String` (`&texto[0..4]`, `&texto[..4]`, `&texto[5..]`, `&texto[..]`). Furthermore, any literal in quotes like `\"Hola\"` has type `&'static str`, that is, it is already an immutable slice. Therefore, writing functions that receive `s: &str` allows you to pass them both `&mi_string` (by coercion *deref*) and a `\"texto\"` literal or a `&mi_string[..3]` subslice.\n- **Data slices (`&[T]`)**: they are created by taking ranges from an array or vector (`&numeros[1..3]` or `&numeros[..]`). As with `&str`, accepting `&[i32]` makes the function much more versatile than requiring `&[i32; 5]`.\n\nImportant UTF-8 note: In `&str`, range indexes count **bytes**, not characters; Cutting in the middle of a multibyte character (such as a stressed vowel `'á'`) causes a `panic` at run time."
          },
          "title": "Slices and type `&str`"
        }
      },
      "exam": {
        "theoryQuestions": {
          "rust-u2-q1": {
            "options": [
              "Rust automatically duplicates the string in the heap for `b`.",
              "Both `a` and `b` share ownership until one mutates.",
              "The property is moved (*move*) to `b` and `a` is no longer usable in the compiler.",
              "The program throws an error at run time."
            ],
            "prompt": "What happens when running `let b = a;` when `a` is of type `String`?",
            "explanation": "`String` does not implement `Copy`; moving its property guarantees that only one variable will free the block in the heap when going out of scope."
          },
          "rust-u2-q2": {
            "options": [
              "`String`",
              "`(i32, bool)`",
              "`Vec<i32>`",
              "`(i32, String)`"
            ],
            "explanation": "A tuple implements `Copy` only if all its elements implement `Copy`, such as `(i32, bool)`. If it contains a `String`, the tuple is moved.",
            "prompt": "Which of these types implements `Copy` by default and is NOT moved when passed to a function?"
          },
          "rust-u2-q3": {
            "options": [
              "Because `r1` must be declared with `mut`.",
              "Because `s` cannot be more than 10 bytes if it is provided.",
              "Because `println!` does not accept referrals.",
              "Because there is an immutable reference (`r1`) and a mutable reference (`r2`) active at the same time."
            ],
            "prompt": "Why does the borrow checker reject this fragment?",
            "explanation": "As long as an immutable reference remains alive until its last use (`println!`), there cannot be an active mutable reference on the same data."
          },
          "rust-u2-q4": {
            "options": [
              "Because `&str` accepts both `&String` and `\"abc\"` literals and `&s[..2]` subslices without copying data.",
              "Because `&String` does not allow reading the length in bytes.",
              "Because `&str` automatically converts UTF-8 to ASCII.",
              "Because `&str` transfers ownership to the caller."
            ],
            "explanation": "Thanks to *deref* coercion, any `&String` becomes `&str`, making the function much more reusable.",
            "prompt": "Why is `fn analizar(texto: &str)` usually preferred over `fn analizar(texto: &String)`?"
          },
          "rust-u2-q5": {
            "options": [
              "Rust silently truncates the character to ASCII.",
              "The program enters `panic` because the index does not fall on a valid UTF-8 character boundary.",
              "Returns an empty string `\"\"`.",
              "Adds a replacement character `'?'` without error."
            ],
            "prompt": "What happens if you try to create `&s[0..1]` when the first character of `s` occupies 3 bytes in UTF-8?",
            "explanation": "`&str` slices require valid UTF-8 code boundaries; cutting in the middle of a multibyte character stops execution with `panic`."
          }
        },
        "practicalTasks": {
          "rust-u2-p1": {
            "title": "Editor and analyzer without losing ownership",
            "prompt": "Defines `anexar_modulo(ruta: &mut String, modulo: &str)` to add `\"/\"` and `modulo` to `ruta`. Also define `nombre_raiz(ruta: &str) -> &str` to return the slice up to the first `'/'` (using `ruta.find('/').unwrap()`). In `main`, start `let mut ruta = String::from(\"curso\");`, add `\"ownership\"` with `anexar_modulo` and print `Raíz: curso | Ruta: curso/ownership`.",
            "hint": "`ruta.push('/'); ruta.push_str(modulo);` inside `anexar_modulo`, and `&ruta[..pos]` inside `nombre_raiz`."
          },
          "rust-u2-p2": {
            "title": "Moving average over array slice",
            "prompt": "Implements `promedio_entero(ventana: &[i32]) -> i32` that adds all the elements of the slice and divides by `ventana.len() as i32`. Given `let registros = [10, 20, 30, 40, 50];`, calculates the average of `&registros[1..4]` (items 20, 30, 40) and `&registros[..2]` (10, 20). Print `Centro: 30 | Inicio: 15`.",
            "hint": "Loops through `for &x in ventana { suma += x; }` and returns `suma / (ventana.len() as i32)`."
          }
        },
        "title": "Unit 2 Exam: Ownership and Loans",
        "description": "Test your understanding of ownership, move vs Copy, immutable/mutable references, borrow checker rules and slices to unlock Unit 3."
      },
      "title": "Ownership and loans",
      "description": "It includes the ownership model, movement, cloning, immutable and mutable references, borrow checker rules and slices."
    },
    "structs-enums-y-patrones": {
      "lessons": {
        "Structs: agrupa tus datos": {
          "content": {
            "examples": {
              "rust-u3-l1-e1": {
                "title": "Struct named with `#[derive(Debug)]` and field abbreviation",
                "explanation": "Enable `{:?}` using `#[derive(Debug)]` and initialize the `titulo` field with the local variable of the same name."
              },
              "rust-u3-l1-e2": {
                "title": "Tuple struct and update `..base`",
                "explanation": "Combine a tuple struct `Rgb` with the partial copy of `Copy` fields from `base` using `..base`."
              }
            },
            "exercises": {
              "rust-u3-l1-ex1": {
                "prompt": "Defines `struct Curso { nombre: String, unidades: u8 }` and, in `main`, creates the variable `nombre` with `String::from(\"Rust\")` and instantiates `Curso` using the shorthand syntax for `nombre` and `7` for `unidades`. Print `Rust: 7 unidades`.",
                "hint": "Write `let curso = Curso { nombre, unidades: 7 };` without repeating `nombre: nombre`.",
                "title": "Instantiate a `struct` with field abbreviation"
              },
              "rust-u3-l1-ex2": {
                "title": "Tuple struct and update `..base`",
                "prompt": "Defines `struct Punto(i32, i32);` and `#[derive(Debug)] struct Perfil { alias: &'static str, nivel: u8, activo: bool }`. Create `p1` with `alias: \"Ada\"`, `nivel: 1`, `activo: true`, and create `p2` by overwriting only `nivel: 4` using `..p1`. Also creates `origen = Punto(3, 9)`. Print `Punto(3, 9) | Perfil { alias: \"Ada\", nivel: 4, activo: true }`.",
                "hint": "`println!(\"Punto({}, {}) | {:?}\", origen.0, origen.1, p2);`."
              },
              "rust-u3-l1-ex3": {
                "title": "Fix `Debug` and partial movement in `..base`",
                "prompt": "The following code fails for two reasons: `#[derive(Debug)]` is missing from `Ticket` and `..t1` moves `titulo: String` from `t1`, preventing `t1.titulo` from being printed at the end. Add `#[derive(Debug)]` and assign a new `titulo: String::from(\"Revisar PR\")` in `t2` so that `t1` remains complete. Expected output:\nt1=Check logs | t2=Ticket { id: 2, title: \"Revisar PR\" }",
                "hint": "By specifying `titulo` explicitly in `t2`, `..t1` no longer needs to move `t1.titulo`."
              },
              "rust-u3-l1-ex4": {
                "prompt": "Defines `struct Servidor { host: String, puerto: u16, en_linea: bool }` and a function `estado(s: &Servidor)` that prints `\"{}:{} -> activo={}\"`. In `main`, create `let mut srv` with `\"127.0.0.1\"`, `8080`, `false`, change `srv.en_linea = true;` and `srv.puerto = 9000;`, and call `estado(&srv)`.",
                "hint": "In Rust, mutability is declared in the full variable (`let mut srv`), which enables any of its fields to be mutated.",
                "title": "Modify field of a mutable struct"
              }
            },
            "context": "Model domain entities using named `struct`, *tuple structs*, `..base` update syntax, and `#[derive(Debug)]` derivation. In APIs, configurations, and state registers, grouping heterogeneous fields under a named type gives semantic meaning and avoids ordering errors in long tuples.",
            "comparison": "- **named struct vs tuple struct**: use named fields when there are 2 or more pieces of data to avoid confusion; reserve *tuple structs* for short wrappers like `struct Metros(f64);` or `struct Rgb(u8, u8, u8);`.\n- **Common error**: trying to print a struct with `{}` or `{:?}` without having added `#[derive(Debug)]`.\n- **Common error**: using `..base` thinking it does a deep copy; it actually applies `move` to non-`Copy` fields that it takes from `base`.",
            "theory": "A **struct** groups multiple related values ​​under its own type name. In a *classic struct*, each field has an explicit name and type (`struct Usuario { nombre: String, activo: bool, nivel: u8 }`). When instantiating it you must provide all the fields; If a local variable has exactly the same name as the field, you can use the abbreviation *field init shorthand* (`Usuario { nombre, activo: true, nivel: 1 }`).\n\nRust also offers two additional ways:\n- **Tuple structs**: useful when you want a different type with unnamed positional fields (`struct Color(u8, u8, u8);`).\n- **Struct update syntax (`..base`)**: creates a new instance by copying the unspecified fields from another (`let u2 = Usuario { nombre: String::from(\"Luz\"), ..u1 };`). Be careful with ownership: if `..u1` moves any field that is not `Copy` (such as `String`), `u1` is partially moved; If only `Copy` fields are reused (such as `u8` or `bool`), `u1` is still usable except for the moved field.\n\nTo inspect any struct during learning or debugging, simply place the `#[derive(Debug)]` attribute right above its definition and then print it with `{:?}` or `{:#?}`.",
            "instructions": "Defines `struct Curso { nombre: String, unidades: u8 }` and, in `main`, creates the variable `nombre` with `String::from(\"Rust\")` and instantiates `Curso` using the shorthand syntax for `nombre` and `7` for `unidades`. Print `Rust: 7 unidades`."
          },
          "title": "Structs: group your data"
        },
        "Métodos con `impl`": {
          "content": {
            "examples": {
              "rust-u3-l2-e1": {
                "title": "`Self::new` constructor, `&self` read and `&mut self` mutation",
                "explanation": "Shows how `Rectangulo::new` constructs an instance and how `&self` and `&mut self` operate on it."
              },
              "rust-u3-l2-e2": {
                "title": "Consumer Method (`self`) vs. Reader (`&self`)",
                "explanation": "`longitud(&self)` queries without moving `m`, while `sellar(self)` consumes the instance permanently."
              }
            },
            "exercises": {
              "rust-u3-l2-ex1": {
                "title": "`new` constructor and `&self` reader",
                "prompt": "Complete `impl Cuenta` with `fn new(titular: &str, saldo: i32) -> Self` (converting `titular` to `String::from(titular)`) and `fn resumen(&self) -> String` to return `format!(\"{}: {} EUR\", self.titular, self.saldo)`. In `main`, print `Cuenta::new(\"Luz\", 150).resumen()`.",
                "hint": "`Self { titular: String::from(titular), saldo }`."
              },
              "rust-u3-l2-ex2": {
                "title": "`&mut self` mutator method with domain rule",
                "prompt": "For `struct Bateria { carga: u8 }`, implements `fn consumir(&mut self, cantidad: u8)` that subtracts `cantidad` (or leaves `0` if `cantidad >= self.carga`) and `fn nivel(&self) -> u8`. In `main`, start with `70`, consume `30`, consume `50` again, and print `Nivel restante: 0%`.",
                "hint": "You can use `if cantidad >= self.carga { self.carga = 0; } else { self.carga -= cantidad; }` or `self.carga = self.carga.saturating_sub(cantidad);`."
              },
              "rust-u3-l2-ex3": {
                "title": "Choose `&self` instead of consuming `self`",
                "prompt": "The following code fails to compile because `etiqueta(self)` consumes `tarea` in the first `println!`. Change `etiqueta` to receive `&self` without cloning the struct, printing:\n[ ] Review impl\nFinal status: pending",
                "hint": "You just need to add `&` before `self` in `fn etiqueta(&self)`."
              },
              "rust-u3-l2-ex4": {
                "prompt": "Defines `struct Sesion { usuario: String, acciones: u32 }`. Implements `new(usuario: &str) -> Self` (with `acciones: 0`), `registrar(&mut self)` (adds `1` to `acciones`), and `cerrar(self) -> String` that consumes the session and returns `format!(\"{} cerró con {} acciones\", self.usuario, self.acciones)`. In `main`, create session for `\"Ada\"`, record 2 actions, close it and print the message.",
                "hint": "Use `let mut s = Sesion::new(\"Ada\"); s.registrar(); s.registrar(); println!(\"{}\", s.cerrar());`.",
                "title": "Consumer method for logout"
              }
            },
            "context": "Associate behavior directly to structures using `impl` blocks, differentiating receivers `&self`, `&mut self`, `self` and associated constructor functions such as `Self::new`. Encapsulating invariants alongside data allows you to build ergonomic, chainable APIs like those in the Rust standard library.",
            "comparison": "- **`&self` vs `&mut self` vs `self`**: use `&self` by default for queries, `&mut self` only if you mutate internal state and `self` when the method must consume or definitively transform the value.\n- **Common error**: calling a `&mut self` method on a variable declared without `mut`.\n- **Common error**: Trying to use a value after invoking a method that takes `self` by value (consumed property).",
            "theory": "A `impl Tipo { ... }` block groups the functions linked to a structure. There are two categories within `impl`:\n\n1. **Methods**: Their first parameter is a variant of `self` and they are invoked with dot syntax (`instancia.metodo()`), where Rust applies *automatic referencing* without forcing the caller to type `(&instancia).metodo()`.\n   - `&self`: Immutable borrow to read fields without moving or modifying the instance.\n   - `&mut self`: mutable loan to modify internal fields on site.\n   - `self`: takes ownership and **consumes** the instance (ideal for *builder* constructors or final transformations like `.into_texto()`).\n\n2. **Associated functions**: They do not receive `self` as the first parameter and are called with `::`, such as `Tipo::new(...)`. Within `impl`, the keyword `Self` (capitalized) is an alias of the type itself being implemented, avoiding repeating its name.",
            "instructions": "Complete `impl Cuenta` with `fn new(titular: &str, saldo: i32) -> Self` (converting `titular` to `String::from(titular)`) and `fn resumen(&self) -> String` to return `format!(\"{}: {} EUR\", self.titular, self.saldo)`. In `main`, print `Cuenta::new(\"Luz\", 150).resumen()`."
          },
          "title": "Methods with `impl`"
        },
        "Enums y pattern matching": {
          "content": {
            "examples": {
              "rust-u3-l3-e1": {
                "title": "Enum with associated data and exhaustive `match` with guards",
                "explanation": "Destructures tuples and fields named in `match`, applying a `if nivel >= 3` guard for critical alerts."
              },
              "rust-u3-l3-e2": {
                "title": "Ranges in `match` and `if let`",
                "explanation": "Classifies codes using `200..=299` ranges within `match` and extracts a point case with `if let`."
              }
            },
            "exercises": {
              "rust-u3-l3-ex1": {
                "title": "Comprehensive traffic light with `match`",
                "prompt": "Defines `enum Semaforo { Rojo, Amarillo, Verde }` and a function `accion(s: Semaforo) -> &'static str` that returns `\"Detener\"`, `\"Precaución\"`, or `\"Avanzar\"`. In `main`, print the result for `Semaforo::Amarillo`.",
                "hint": "Each arm of `match` returns a string literal with no trailing `;`."
              },
              "rust-u3-l3-ex2": {
                "title": "Variants with data and destructuring",
                "prompt": "Create `enum Figura { Cuadrado(u32), Rectangulo(u32, u32) }` and a method `fn area(&self) -> u32` inside `impl Figura` that returns `lado * lado` or `ancho * alto`. Prints the `Cuadrado(5)` and `Rectangulo(3, 8)` areas as `25 y 24`.",
                "hint": "Do `match self { Figura::Cuadrado(lado) => lado * lado, Figura::Rectangulo(ancho, alto) => ancho * alto }`."
              },
              "rust-u3-l3-ex3": {
                "title": "Fix non-exhaustive pattern and guard order",
                "prompt": "The following `match` has two flaws: it omits `Evento::Cierre` and places the `Evento::Metricas(v)` general arm before the `if v >= 90` guard, hiding the alert. Correct the order of the arms and add `Evento::Cierre => println!(\"Sesión cerrada\")` to print `Alerta alta: 95%`.",
                "hint": "Put the variant with guard `if v >= 90` first, then the general variant `Evento::Metricas(v)`, and add the arm for `Evento::Cierre`."
              },
              "rust-u3-l3-ex4": {
                "hint": "`for item in &lote { if let Respuesta::Ok(codigo) = item { if (200..=299).contains(codigo) { println!(\"Aceptado: {}\", codigo); } } }`.",
                "title": "Filter a one-time event with `if let` and range",
                "prompt": "Defines `enum Respuesta { Ok(u16), Error(String) }`. Loop through an array with `[Respuesta::Error(String::from(\"timeout\")), Respuesta::Ok(201), Respuesta::Ok(500)]`. For `Respuesta::Ok(codigo)` with `200..=299` using `if let`, print `Aceptado: 201`. Ignore the rest without printing anything else."
              }
            },
            "context": "Model exclusive states and variants with associated data using `enum`, and process them securely with `match` comprehensive, ranges, `if` guards, and `if let`. In protocols, state machines, or interface events, a `enum` avoids impossible states (such as having both a success code and an error message).",
            "comparison": "- **`match` vs `if let`**: prefer `match` when you must handle all cases explicitly (if you add a new variant to the enum in the future, the compiler will tell you where it needs to be handled); use `if let` when only importing a single case.\n- **Common bug**: forgetting a variant in `match` without including `_` (`non-exhaustive patterns`).\n- **Common error**: writing `if let x = Enum::Variante` backwards; the pattern always goes to the left (`if let Enum::Variante = valor`).",
            "theory": "A **`enum`** defines a type that can take exactly one of several possible **variants** at a given instant. Unlike other languages where enums are simple numerical constants, each variant of an enum in Rust can store different data:\n- Unitary variant: `Salir`\n- Tuple type variant: `Mover(i32, i32)`\n- Struct type variant: `Mensaje { autor: String, texto: String }`\n\nTo inspect an enum, **`match`** is used, which is an expression and requires **completeness**: the compiler ensures that all possible variants are covered (explicitly or via the `_` wildcard). Additionally, `match` arms accept:\n- Direct **destructuring** of the associated data (`Evento::Click { x, y } => ...`).\n- **Multiple patterns and ranges** (`1..=5 => ...`, `'a' | 'e' => ...`).\n- **You save `if`** (`Some(n) if n > 10 => ...`) to refine a match with a boolean condition.\n\nWhen you are only interested in acting on **a single variant** and discarding the rest, `if let Patron = valor { ... }` offers a more compact syntax than a `match` with `_ => ()`.",
            "instructions": "Defines `enum Semaforo { Rojo, Amarillo, Verde }` and a function `accion(s: Semaforo) -> &'static str` that returns `\"Detener\"`, `\"Precaución\"`, or `\"Avanzar\"`. In `main`, print the result for `Semaforo::Amarillo`."
          },
          "title": "Enums and pattern matching"
        },
        "`Option<T>`: adiós a `null`": {
          "content": {
            "examples": {
              "rust-u3-l4-e1": {
                "title": "`match`, `unwrap_or` and `if let Some(...)` on searches",
                "explanation": "Combines `.unwrap_or(0)` for default values with `if let Some` when you are only interested in acting if there is a match."
              },
              "rust-u3-l4-e2": {
                "title": "Lazy transformation with `.map()` before `.unwrap_or()`",
                "explanation": "`.map()` applies the calculation only when there is `Some`, keeping `None` intact until the final backup."
              }
            },
            "exercises": {
              "rust-u3-l4-ex1": {
                "title": "Safe greeting with `match` on `Option`",
                "prompt": "Implements `nombre_visible(nombre: Option<&str>) -> &str` by returning the inner text when it is `Some` and `\"Anónimo\"` when it is `None`. In `main`, displays the results for `Some(\"Ada\")` and `None` in `Ada | Anónimo` format.",
                "hint": "`match nombre { Some(n) => n, None => \"Anónimo\" }`."
              },
              "rust-u3-l4-ex2": {
                "title": "Transform with `.map()` and backup with `.unwrap_or()`",
                "prompt": "Write `duplicar_o_cero(dato: Option<i32>) -> i32` using `.map(|n| n * 2).unwrap_or(0)`. Evaluates `Some(7)` and `None` from `main` and prints `14 y 0`.",
                "hint": "`dato.map(|n| n * 2).unwrap_or(0)`."
              },
              "rust-u3-l4-ex3": {
                "prompt": "The following code calls `.unwrap()` on `dividir_seguro(10, 0)` and causes `panic`. Fix `main` by using `if let Some(...)` or `match` to print `Resultado: 5` in the first case and `División inválida` in the second, without removing `dividir_seguro`.",
                "hint": "Use `match dividir_seguro(10, 0) { Some(v) => println!(\"Resultado: {}\", v), None => println!(\"División inválida\") }`.",
                "title": "Remove dangerous `.unwrap()` before `None`"
              },
              "rust-u3-l4-ex4": {
                "hint": "Inside `for &n in nums`, when `n % 2 == 0`, use `return Some(n);`; upon exiting the loop it returns `None`.",
                "title": "Find first even element and format it",
                "prompt": "Write `primer_par(nums: &[i32]) -> Option<i32>` that loops through `nums` and returns `Some(n)` before the first `n % 2 == 0`, or `None` if there is none. In `main`, try it with `[3, 7, 12, 9]` using `if let Some(p)` to print `Primer par: 12`, and with `[1, 5, 9]` using `.unwrap_or(-1)` to print `Sin pares: -1`."
              }
            },
            "theory": "Rust does not have the value `null`. Instead, the standard library preludes the generic enum:\n```rust\nenum Option<T> {\n    Some(T),\n    None,\n}\n```\nSince `Option<i32>` and `i32` are **different** types, you cannot add a `Option<i32>` directly with a `i32` or assume that an optional piece of data is always present: the compiler forces you to unwrap it explicitly.\n\nSafe and idiomatic ways to work with `Option<T>`:\n- **`match`**: Handles both cases (`Some(valor)` and `None`) with complete clarity.\n- **`if let Some(valor) = opcional`**: ideal when you only want to act if there is value.\n- **`.unwrap_or(respaldo)`**: returns the contained value if it is `Some`, or the default value `respaldo` if it is `None`, avoiding the dangerous `.unwrap()` that `panic` causes before `None`.\n- **`.map(|v| ...)`**: Transform the inner value only if it is `Some`, leaving `None` intact without needing to unpack yet.",
            "instructions": "Implements `nombre_visible(nombre: Option<&str>) -> &str` by returning the inner text when it is `Some` and `\"Anónimo\"` when it is `None`. In `main`, displays the results for `Some(\"Ada\")` and `None` in `Ada | Anónimo` format.",
            "context": "Explicitly represent the absence of a value using `Option<T>` (`Some(T)` and `None`) and safely extract or transform it with `match`, `if let Some(...)`, `unwrap_or`, and `map`. By removing `null` from the type system, Rust forces empty cases to be considered before compiling.",
            "comparison": "- **`.unwrap_or(...)` vs `.unwrap()`**: `.unwrap()` stops the program with `panic` if it receives `None`; use `.unwrap_or` or `match` in productive code.\n- **Common Bug**: Trying to use a `Option<&str>` where `&str` is expected without first extracting it.\n- **Common error**: forgetting to note the type when you write `let vacio = None;` without sufficient context (`let vacio: Option<i32> = None;`)."
          },
          "title": "`Option<T>`: goodbye to `null`"
        }
      },
      "exam": {
        "theoryQuestions": {
          "rust-u3-q1": {
            "options": [
              "`u1.nombre` is automatically cloned and `u1` remains intact.",
              "The `nombre` field is moved to `u2`, so `u1.nombre` (and the entire `u1`) can no longer be used afterwards.",
              "The `..u1` syntax is only allowed if all fields are numeric.",
              "`u2.nombre` becomes a borrowed reference `&u1.nombre`."
            ],
            "prompt": "If you create `let u2 = Usuario { id: 2, ..u1 };` and `Usuario` has a `nombre: String` field not overridden in `u2`, what happens to `u1`?",
            "explanation": "The struct update syntax moves non-`Copy` fields that it takes from `u1`; if it only took `Copy` fields, `u1` would still be valid."
          },
          "rust-u3-q2": {
            "options": [
              "`fn leer(self)`",
              "`fn leer()`",
              "`fn leer(&self)`",
              "`fn leer(&mut self)`"
            ],
            "prompt": "Which method signature in `impl` should you choose if the method only needs to read fields from the struct without consuming or altering it?",
            "explanation": "`&self` takes an immutable reference to the instance; `self` consumes it, `&mut self` requires mutability and without `self` it is an associated function."
          },
          "rust-u3-q3": {
            "options": [
              "Avoid having to write types in enums.",
              "Automatically converts any enum to `String`.",
              "It allows unlikely cases to be omitted without any error.",
              "If you add a new variant to `enum`, the compiler indicates each `match` that should consider it."
            ],
            "prompt": "What main advantage does the completeness of `match` bring when maintaining a project in Rust?",
            "explanation": "By requiring all variants to be covered, `rustc` ensures that no new state is left silently forgotten."
          },
          "rust-u3-q4": {
            "options": [
              "When you only need to execute logic for a specific variant and ignore all others.",
              "When you want to validate that no variant of the enum is missing.",
              "When the enum has more than five variants with data.",
              "When you need to use numerical ranges in all cases."
            ],
            "prompt": "When is it idiomatic to use `if let` instead of `match`?",
            "explanation": "`if let` reduces repetitive code (`_ => ()`) when only a specific pattern is of interest, although it forgoes exhaustive checking for new variants."
          },
          "rust-u3-q5": {
            "options": [
              "`1`",
              "`10`",
              "`Some(10)`",
              "Causes a `panic` at runtime."
            ],
            "prompt": "What does `let x: Option<i32> = None; let y = x.map(|n| n + 1).unwrap_or(10);` return?",
            "explanation": "`.map` on `None` does not execute closure and maintain `None`; then `.unwrap_or(10)` extracts the `10` backup value."
          }
        },
        "practicalTasks": {
          "rust-u3-p1": {
            "prompt": "Defines `#[derive(Debug)] struct Pedido { cliente: String, items: u32, pagado: bool }`. Implements `new(cliente: &str) -> Self` (`items: 0, pagado: false`), `agregar_items(&mut self, n: u32)`, `pagar(&mut self)`, and `resumen(&self) -> String` that returns `format!(\"{} | items={} | pagado={}\", self.cliente, self.items, self.pagado)`. In `main`, create the order for `\"Clara\"`, add `3` items, mark it paid, and print your `resumen()`.",
            "hint": "`let mut p = Pedido::new(\"Clara\"); p.agregar_items(3); p.pagar(); println!(\"{}\", p.resumen());`.",
            "title": "Minimum cart with struct, `impl` and update"
          },
          "rust-u3-p2": {
            "title": "Command evaluator with `enum` and `Option`",
            "prompt": "Defines `enum Operacion { Sumar(i32, i32), Dividir(i32, i32) }` and a method `ejecutar(&self) -> Option<i32>` that returns `Some(a + b)` in `Sumar`, `None` if `b == 0` in `Dividir`, and `Some(a / b)` otherwise. In `main`, evaluates `Sumar(8, 4)` and `Dividir(10, 0)` using `.unwrap_or(-1)` and prints `12 | -1`.",
            "hint": "In `Operacion::Dividir(a, b)`, use a `if *b == 0 => None` (or `if b == 0 { None } else { Some(a / b) }`) guard."
          }
        },
        "title": "Unit 3 Quiz: Structs, enums and patterns (structs-enums-y-patterns)",
        "description": "Evaluate your mastery of structs, impl blocks, enums with data, exhaustive match, if let and Option<T> to unlock Unit 4."
      },
      "title": "Structs, enums and patterns",
      "description": "Model data structures with struct and impl, define rich variants with enum, master match and if let, and eliminate nulls with Option<T>."
    },
    "colecciones-y-errores": {
      "lessons": {
        "Vectores dinámicos": {
          "content": {
            "examples": {
              "rust-u4-l1-example-1": {
                "title": "Create and loop through a vector",
                "explanation": "Vec::new and push add elements."
              },
              "rust-u4-l1-example-2": {
                "title": "Consult a position",
                "explanation": "get returns Option<&T>."
              }
            },
            "exercises": {
              "rust-u4-l1-ex1": {
                "title": "Create and loop through a vector",
                "prompt": "Save 3 and 5 in a Vec and print the sum.",
                "hint": "Vec::new and push add elements."
              },
              "rust-u4-l1-ex2": {
                "title": "Consult a position",
                "prompt": "Read the second element with get and return 7 if it does not exist.",
                "hint": "get returns Option<&T>."
              },
              "rust-u4-l1-ex3": {
                "title": "Filter positive values",
                "prompt": "Keeps the positives in a list and shows how many there are.",
                "hint": "filter produces a lazy iterator."
              },
              "rust-u4-l1-ex4": {
                "title": "Integrate an inventory",
                "prompt": "Add up the inventory items and display the total.",
                "hint": "The addition consumes the iterator, not the vector."
              }
            },
            "theory": "Vec<T> stores a dynamic number of elements of the same type. push adds, get query safely using Option and iter allows traversing without transferring ownership. Practice the usual case first and then try an empty, absent, or repeated input. Look at what the compiler reports and what value each branch produces; This review helps you choose safe operations and maintain reproducible output.",
            "context": "In this lesson you will practice dynamic vectors with small, reproducible and compileable programs with rustc and the standard library.",
            "comparison": "Compare the direct result with the safe alternative that makes the types, data ownership, and possible errors explicit.",
            "instructions": "Save 3 and 5 in a Vec and print the sum."
          },
          "title": "dynamic vectors"
        },
        "`String` en profundidad": {
          "content": {
            "examples": {
              "rust-u4-l2-example-1": {
                "explanation": "push_str receives a reference to str.",
                "title": "Create your own chain"
              },
              "rust-u4-l2-example-2": {
                "title": "Measure UTF-8 bytes",
                "explanation": "len counts UTF-8 bytes, not visible characters."
              }
            },
            "exercises": {
              "rust-u4-l2-ex1": {
                "title": "Create your own chain",
                "prompt": "Construct a String and add a suffix.",
                "hint": "push_str receives a reference to str."
              },
              "rust-u4-l2-ex2": {
                "title": "Measure UTF-8 bytes",
                "prompt": "Displays the bytes of the string \"sol\".",
                "hint": "len counts UTF-8 bytes, not visible characters."
              },
              "rust-u4-l2-ex3": {
                "title": "Join formatted text",
                "prompt": "Combine user and status in one message.",
                "hint": "format! produces String without printing."
              },
              "rust-u4-l2-ex4": {
                "title": "Cycle through characters",
                "prompt": "Counts the characters in \"café\".",
                "hint": "chars loops through Unicode values."
              }
            },
            "theory": "String is its own, mutable UTF-8 string; &str is a borrowed view. len counts bytes and chars loops through Unicode scalars, so your results may differ. Practice the usual case first and then try an empty, absent, or repeated entry. Look at what the compiler reports and what value each branch produces; This review helps you choose safe operations and maintain reproducible output.",
            "context": "In this lesson you will practice `string` in depth with small, reproducible and compileable programs with rustc and the standard library.",
            "comparison": "Compare the direct result with the safe alternative that makes the types, data ownership, and possible errors explicit.",
            "instructions": "Construct a String and add a suffix."
          },
          "title": "`String` in depth"
        },
        "`HashMap`: pares clave-valor": {
          "content": {
            "examples": {
              "rust-u4-l3-example-1": {
                "title": "Insert into HashMap",
                "explanation": "insert saves and get returns Option."
              },
              "rust-u4-l3-example-2": {
                "title": "Accumulate counts",
                "explanation": "entry allows you to update the entry."
              }
            },
            "exercises": {
              "rust-u4-l3-ex1": {
                "title": "Insert into HashMap",
                "prompt": "Associate \"cpu\" with 8 and query the value.",
                "hint": "insert saves and get returns Option."
              },
              "rust-u4-l3-ex2": {
                "title": "Accumulate counts",
                "prompt": "Count two occurrences of \"ok\" on a map.",
                "hint": "entry allows you to update the entry."
              },
              "rust-u4-l3-ex3": {
                "title": "Sort keys to display",
                "prompt": "Displays the keys on a map in alphabetical order.",
                "hint": "HashMap does not guarantee order; Sorting the keys makes the output deterministic."
              },
              "rust-u4-l3-ex4": {
                "title": "Resolve a missing key",
                "prompt": "Returns 0 when key \"memoria\" does not exist.",
                "hint": "unwrap_or handles absence without panic."
              }
            },
            "theory": "HashMap<K, V> relates keys and values. The iteration has no guaranteed order; entry simplifies counting and get represents absence with Option. Practice the usual case first and then try an empty, absent, or repeated input. Look at what the compiler reports and what value each branch produces; This review helps you choose safe operations and maintain reproducible output.",
            "context": "In this lesson you will practice `hashmap`: key-value pairs with small, reproducible and compileable programs with rustc and the standard library.",
            "comparison": "Compare the direct result with the safe alternative that makes the types, data ownership, and possible errors explicit.",
            "instructions": "Associate \"cpu\" with 8 and query the value."
          },
          "title": "`HashMap`: key-value pairs"
        },
        "Manejo de errores: `Result<T, E>` y `?`": {
          "content": {
            "examples": {
              "rust-u4-l4-example-1": {
                "title": "Represent success and error",
                "explanation": "Result separates success and recoverable error."
              },
              "rust-u4-l4-example-2": {
                "title": "Propagate the parsing bug",
                "explanation": "? return early if parsing fails."
              }
            },
            "exercises": {
              "rust-u4-l4-ex1": {
                "title": "Represent success and error",
                "prompt": "Returns Ok with the result of 20 divided by 4.",
                "hint": "Result separates success and recoverable error."
              },
              "rust-u4-l4-ex2": {
                "title": "Propagate the parsing bug",
                "prompt": "Converts \"42\" to integer using a function with ?.",
                "hint": "? return early if parsing fails."
              },
              "rust-u4-l4-ex3": {
                "title": "Combine Option and Result",
                "prompt": "Convert an optional value to text or use a fallback.",
                "hint": "map transforms Some and unwrap_or covers None."
              },
              "rust-u4-l4-ex4": {
                "title": "Handle the edge case",
                "prompt": "The division should report the zero divisor without panicking.",
                "hint": "The return type makes the failure visible."
              }
            },
            "theory": "Result<T, E> represents success or recoverable error. match and the operator ? They allow errors to be treated or propagated without hiding them with panic. Practice the usual case first and then try an empty, absent, or repeated input. Look at what the compiler reports and what value each branch produces; This review helps you choose safe operations and maintain reproducible output.",
            "context": "In this lesson you will practice error handling: `result<t, e>` and `?` with small, reproducible and compileable programs with rustc and the standard library.",
            "comparison": "Compare the direct result with the safe alternative that makes the types, data ownership, and possible errors explicit.",
            "instructions": "Returns Ok with the result of 20 divided by 4."
          },
          "title": "Error handling: `Result<T, E>` and `?`"
        },
        "Colecciones ordenadas, conjuntos y colas: `BTreeMap`, `HashSet`, `BTreeSet` y `VecDeque`": {
          "content": {
            "examples": {
              "rust-u4-l5-example-1": {
                "title": "Sort with BTreeMap",
                "explanation": "BTreeMap iterates in key order."
              },
              "rust-u4-l5-example-2": {
                "title": "Remove duplicates with HashSet",
                "explanation": "HashSet preserves only unique values."
              }
            },
            "exercises": {
              "rust-u4-l5-ex1": {
                "title": "Sort with BTreeMap",
                "prompt": "Save two pairs and display the sorted key first.",
                "hint": "BTreeMap iterates in key order."
              },
              "rust-u4-l5-ex2": {
                "title": "Remove duplicates with HashSet",
                "prompt": "Inserts the same item twice and displays the size.",
                "hint": "HashSet preserves only unique values."
              },
              "rust-u4-l5-ex3": {
                "title": "Get minimum with BTreeSet",
                "prompt": "Insert 8 and 3 and show the minor.",
                "hint": "BTreeSet maintains ordered values."
              },
              "rust-u4-l5-ex4": {
                "title": "Process a VecDeque queue",
                "prompt": "Add two jobs and attend to the first.",
                "hint": "push_back enqueues and pop_front serves FIFO."
              }
            },
            "theory": "BTreeMap and BTreeSet maintain order; HashSet removes duplicates without stable order. VecDeque allows efficient operations at both ends and models a FIFO queue. Practice the usual case first and then try an empty, absent, or repeated input. Look at what the compiler reports and what value each branch produces; This review helps you choose safe operations and maintain reproducible output.",
            "context": "In this lesson you will practice ordered collections, sets and queues: `btreemap`, `hashset`, `btreeset` and `vecdeque` with small, reproducible and compileable programs with rustc and the standard library.",
            "comparison": "Compare the direct result with the safe alternative that makes the types, data ownership, and possible errors explicit.",
            "instructions": "Save two pairs and display the sorted key first."
          },
          "title": "Sorted collections, sets, and queues: `BTreeMap`, `HashSet`, `BTreeSet`, and `VecDeque`"
        },
        "Lectura y escritura de archivos con `std::fs` y `BufReader`": {
          "content": {
            "examples": {
              "rust-u4-l6-example-1": {
                "title": "Write and read a file",
                "explanation": "std::fs uses paths relative to the execution workspace."
              },
              "rust-u4-l6-example-2": {
                "title": "Read lines with BufReader",
                "explanation": "BufRead::lines returns each line as a Result."
              }
            },
            "exercises": {
              "rust-u4-l6-ex1": {
                "title": "Write and read a file",
                "prompt": "Save text to a temporary file and read it again.",
                "hint": "std::fs uses paths relative to the execution workspace."
              },
              "rust-u4-l6-ex2": {
                "title": "Read lines with BufReader",
                "prompt": "Count the lines of a file with BufReader.",
                "hint": "BufRead::lines returns each line as a Result."
              },
              "rust-u4-l6-ex3": {
                "title": "Append content",
                "prompt": "Write a line and then add another to the file.",
                "hint": "OpenOptions configures append mode."
              },
              "rust-u4-l6-ex4": {
                "title": "Treat a missing file",
                "prompt": "Displays a message if a file cannot be read.",
                "hint": "Result allows you to respond to the error without panic."
              }
            },
            "context": "In this lesson you will practice reading and writing files with `std::fs` and `bufreader` with small, reproducible programs that can be compiled with rustc and the standard library.",
            "comparison": "Compare the direct result with the safe alternative that makes the types, data ownership, and possible errors explicit.",
            "instructions": "Save text to a temporary file and read it again.",
            "theory": "std::fs reads and writes relative paths. File and BufReader allow you to traverse files by lines; every I/O operation returns Result and must be managed. Practice the usual case first and then try an empty, absent, or repeated input. Look at what the compiler reports and what value each branch produces; This review helps you choose safe operations and maintain reproducible output."
          },
          "title": "Reading and writing files with `std::fs` and `BufReader`"
        }
      },
      "exam": {
        "theoryQuestions": {
          "rust-u4-q1": {
            "options": [
              "HashMap<K, V>",
              "Vec<T>",
              "Option<T>",
              "Result<T, E>"
            ],
            "prompt": "What type stores a variable length sequence?",
            "explanation": "The standard library provides this abstraction with explicit ownership and type rules."
          },
          "rust-u4-q2": {
            "options": [
              "You always",
              "Result<T, E>",
              "Option<&T>",
              "A mandatory copy"
            ],
            "prompt": "What does get(index) return?",
            "explanation": "The standard library provides this abstraction with explicit ownership and type rules."
          },
          "rust-u4-q3": {
            "options": [
              "visible graphemes",
              "words",
              "Lines",
              "UTF-8 bytes"
            ],
            "prompt": "What does String::len count?",
            "explanation": "The standard library provides this abstraction with explicit ownership and type rules."
          },
          "rust-u4-q4": {
            "options": [
              "Does not guarantee order",
              "Always sort keys",
              "Sort by value",
              "It is random per call"
            ],
            "prompt": "What happens with HashMap iteration?",
            "explanation": "The standard library provides this abstraction with explicit ownership and type rules."
          },
          "rust-u4-q5": {
            "options": [
              "A missing value",
              "A recoverable failure",
              "a panic",
              "A reference"
            ],
            "prompt": "What does Err represent in Result?",
            "explanation": "The standard library provides this abstraction with explicit ownership and type rules."
          },
          "rust-u4-q6": {
            "options": [
              "HashMap",
              "VecDeque",
              "BTreeMap",
              "HashSet"
            ],
            "prompt": "What structure keeps keys in order?",
            "explanation": "The standard library provides this abstraction with explicit ownership and type rules."
          },
          "rust-u4-q7": {
            "options": [
              "push_front",
              "insert",
              "sort",
              "pop_front"
            ],
            "prompt": "What operation is served by a VecDeque queue?",
            "explanation": "The standard library provides this abstraction with explicit ownership and type rules."
          },
          "rust-u4-q8": {
            "options": [
              "push_back",
              "push_front",
              "pop_front",
              "remove"
            ],
            "prompt": "What method do you add to the end of VecDeque?",
            "explanation": "The standard library provides this abstraction with explicit ownership and type rules."
          },
          "rust-u4-q9": {
            "options": [
              "Err",
              "None",
              "Panic!",
              "Mandatory default"
            ],
            "prompt": "Which alternative represents a missing key?",
            "explanation": "The standard library provides this abstraction with explicit ownership and type rules."
          }
        },
        "practicalTasks": {
          "rust-u4-task-1": {
            "title": "Job queue",
            "prompt": "Processes the first element of a FIFO queue.",
            "hint": "Use VecDeque and pop_front."
          },
          "rust-u4-task-2": {
            "prompt": "Read a file or display a reservation if it does not exist.",
            "hint": "Use read_to_string and unwrap_or.",
            "title": "Fault-tolerant file"
          },
          "rust-u4-task-3": {
            "title": "inventory count",
            "prompt": "Counts positive values of a Vec.",
            "hint": "Use iter and filter."
          }
        },
        "title": "Unit 4 Quiz: Standard Collections and Recoverable Errors",
        "description": "Evaluate the concepts and solve practical challenges to unlock the next unit."
      },
      "title": "Collections and errors",
      "description": "Use standard collections, handle errors, and work with files."
    },
    "genericos-traits-y-modulos": {
      "lessons": {
        "Tipos genéricos": {
          "content": {
            "examples": {
              "rust-u5-l1-example-1": {
                "title": "Generic major",
                "explanation": "Returns the largest of two integers."
              },
              "rust-u5-l1-example-2": {
                "title": "Generic function for arrays",
                "explanation": "Displays the first element of a generic array."
              }
            },
            "exercises": {
              "rust-u5-l1-ex1": {
                "title": "Generic major",
                "prompt": "Returns the largest of two integers.",
                "hint": "PartialOrd enables the comparison."
              },
              "rust-u5-l1-ex2": {
                "title": "Generic function for arrays",
                "prompt": "Displays the first element of a generic array.",
                "hint": "The type T is inferred from the array."
              },
              "rust-u5-l1-ex3": {
                "hint": "Use PartialOrd as bound.",
                "title": "Choose the minimum",
                "prompt": "Compares two values without restricting them to a specific numeric type."
              },
              "rust-u5-l1-ex4": {
                "title": "Generic container",
                "prompt": "Create a generic function that receives and returns the same value.",
                "hint": "The T parameter preserves the concrete type."
              }
            },
            "theory": "Generic parameters allow functions and types to be reused while maintaining static safety. Bounds like PartialOrd express the operations that an algorithm needs. Test both a representative value and a limiting case. Explains what contract guarantees the type, what condition the compiler requires, and what output confirms the behavior. Keep features small to test each idea independently.",
            "context": "Applies generic types in a Rust program compileable with rustc.",
            "comparison": "Choose the abstraction that best expresses the constraints and let the compiler check its usage.",
            "instructions": "Returns the largest of two integers."
          },
          "title": "Generic types"
        },
        "Traits: comportamiento compartido": {
          "content": {
            "examples": {
              "rust-u5-l2-example-1": {
                "title": "Implement your own trait",
                "explanation": "Implements a Greeting trait for a local type."
              },
              "rust-u5-l2-example-2": {
                "title": "Trait as bound",
                "explanation": "Use Display in a generic function to print a value."
              }
            },
            "exercises": {
              "rust-u5-l2-ex1": {
                "title": "Implement your own trait",
                "prompt": "Implements a Greeting trait for a local type.",
                "hint": "The method is part of the trait contract."
              },
              "rust-u5-l2-ex2": {
                "title": "Trait as bound",
                "prompt": "Use Display in a generic function to print a value.",
                "hint": "The bound allows you to use {}."
              },
              "rust-u5-l2-ex3": {
                "title": "where clause",
                "prompt": "Restrict a generic function with where and compare two values.",
                "hint": "where separates complex bounds from the signature."
              },
              "rust-u5-l2-ex4": {
                "title": "Shared behavior",
                "prompt": "Implement the same trait for another type and call the method.",
                "hint": "Each type provides its implementation."
              }
            },
            "theory": "A trait defines shared behavior. It is implemented for own types and bounds restrict generic functions to types that fulfill that contract. Test both a representative value and a limiting case. Explains what contract guarantees the type, what condition the compiler requires, and what output confirms the behavior. Keep features small to test each idea independently.",
            "context": "Applies traits: shared behavior in a Rust program compileable with rustc.",
            "comparison": "Choose the abstraction that best expresses the constraints and let the compiler check its usage.",
            "instructions": "Implements a Greeting trait for a local type."
          },
          "title": "Traits: shared behavior"
        },
        "Lifetimes: tiempos de vida": {
          "content": {
            "examples": {
              "rust-u5-l3-example-1": {
                "title": "Return longest reference",
                "explanation": "Returns the longest string of two references."
              },
              "rust-u5-l3-example-2": {
                "title": "Choose a reference",
                "explanation": "Select one of two references with the same useful life."
              }
            },
            "exercises": {
              "rust-u5-l3-ex1": {
                "title": "Return longest reference",
                "prompt": "Returns the longest string of two references.",
                "hint": "Lifetime relates entry and exit."
              },
              "rust-u5-l3-ex2": {
                "title": "Choose a reference",
                "prompt": "Select one of two references with the same useful life.",
                "hint": "The result cannot live longer than the inputs."
              },
              "rust-u5-l3-ex3": {
                "title": "Struct with loan",
                "prompt": "Creates a structure that holds a borrowed view.",
                "hint": "The annotation declares how long the reference lives."
              },
              "rust-u5-l3-ex4": {
                "title": "Avoid dangling reference",
                "prompt": "Use the value within its valid scope.",
                "hint": "Rust rejects references that point to destroyed data."
              }
            },
            "comparison": "Choose the abstraction that best expresses the constraints and let the compiler check its usage.",
            "instructions": "Returns the longest string of two references.",
            "theory": "Lifetimes describe relationships between references; They do not extend the life of the data. The compiler checks that a reference does not outlive its value. Test both a representative value and a limiting case. Explains what contract guarantees the type, what condition the compiler requires, and what output confirms the behavior. Keep features small to test each idea independently.",
            "context": "Apply lifetimes: lifetimes in a Rust program compiled with rustc."
          },
          "title": "Lifetimes: life times"
        },
        "Módulos, visibilidad y organización estilo Cargo": {
          "content": {
            "examples": {
              "rust-u5-l4-example-1": {
                "title": "inline module",
                "explanation": "Expose a function from a local module and use it."
              },
              "rust-u5-l4-example-2": {
                "title": "Internal visibility",
                "explanation": "Keep a helper private and expose a public operation."
              }
            },
            "exercises": {
              "rust-u5-l4-ex1": {
                "title": "inline module",
                "prompt": "Expose a function from a local module and use it.",
                "hint": "pub allows access from outside the module."
              },
              "rust-u5-l4-ex2": {
                "title": "Internal visibility",
                "prompt": "Keep a helper private and expose a public operation.",
                "hint": "Elements are private by default."
              },
              "rust-u5-l4-ex3": {
                "title": "Organize a result",
                "prompt": "Use an inline module to group a constant and display it.",
                "hint": "The path separates related names."
              },
              "rust-u5-l4-ex4": {
                "title": "Try assert",
                "prompt": "Verify the result of a function with assert_eq.",
                "hint": "Failed assertions stop the program."
              }
            },
            "comparison": "Choose the abstraction that best expresses the constraints and let the compiler check its usage.",
            "instructions": "Expose a function from a local module and use it.",
            "theory": "Modules organize code and control visibility with pub. In the sandbox, modules are simulated in a single file using mod and inline blocks. Test both a representative value and a limiting case. Explains what contract guarantees the type, what condition the compiler requires, and what output confirms the behavior. Keep features small to test each idea independently.",
            "context": "Apply modules, visibility, and cargo-style organization in a Rust program compileable with rustc."
          },
          "title": "Modules, visibility and Cargo style organization"
        },
        "Traits estándar y derivaciones clave: `Display`, `From`/`Into`, `TryFrom`, `Default` y `#[derive]": {
          "content": {
            "examples": {
              "rust-u5-l5-example-1": {
                "title": "Format with Display",
                "explanation": "Implements Display for its own type."
              },
              "rust-u5-l5-example-2": {
                "title": "Convert with From",
                "explanation": "Implements From to construct a type from i32."
              }
            },
            "exercises": {
              "rust-u5-l5-ex1": {
                "title": "Format with Display",
                "prompt": "Implements Display for its own type.",
                "hint": "fmt::Formatter receives the write destination."
              },
              "rust-u5-l5-ex2": {
                "title": "Convert with From",
                "prompt": "Implements From to construct a type from i32.",
                "hint": "Into is automatically obtained from From."
              },
              "rust-u5-l5-ex3": {
                "title": "Test conversion with TryFrom",
                "prompt": "Rejects a negative number by converting it to u8.",
                "hint": "TryFrom returns Result."
              },
              "rust-u5-l5-ex4": {
                "title": "Initial value with Default",
                "prompt": "Derives Default and creates a value without specifying it field by field.",
                "hint": "derive automates compatible deployments."
              }
            },
            "theory": "Display defines readable format; From/Into convert types; TryFrom expresses conversion that may fail; Default constructs an initial value and derives automates compatible traits. Test both a representative value and a limiting case. Explains what contract guarantees the type, what condition the compiler requires, and what output confirms the behavior. Keep features small to test each idea independently.",
            "context": "Applies standard traits and key derivations: `display`, `from`/`into`, `tryfrom`, `default` and `#[derive] in a Rust program compileable with rustc.",
            "comparison": "Choose the abstraction that best expresses the constraints and let the compiler check its usage.",
            "instructions": "Implements Display for its own type."
          },
          "title": "Standard Traits and Key Derivations: `Display`, `From`/`Into`, `TryFrom`, `Default` and `#[derive]"
        }
      },
      "exam": {
        "theoryQuestions": {
          "rust-u5-q1": {
            "options": [
              "that can be printed",
              "that values can be compared",
              "That the guy has heap",
              "What is a thread"
            ],
            "prompt": "What does a bound PartialOrd express?",
            "explanation": "The compiler verifies the contract expressed by the trait and its types."
          },
          "rust-u5-q2": {
            "options": [
              "An optional value",
              "a collection",
              "A behavioral contract",
              "A lifetime"
            ],
            "explanation": "The compiler verifies the contract expressed by the trait and its types.",
            "prompt": "What defines a trait?"
          },
          "rust-u5-q3": {
            "options": [
              "Automatically extend data",
              "They free memory",
              "Convert references to String",
              "They express validity relationships between references"
            ],
            "prompt": "What do lifetimes do?",
            "explanation": "The compiler verifies the contract expressed by the trait and its types."
          },
          "rust-u5-q4": {
            "options": [
              "The visibility of an element",
              "The ownership",
              "The Rust version",
              "Compiling macros"
            ],
            "prompt": "What controls pub?",
            "explanation": "The compiler verifies the contract expressed by the trait and its types."
          },
          "rust-u5-q5": {
            "options": [
              "Conversion that always fails",
              "Foolproof conversion between types",
              "Debug format",
              "An organized collection"
            ],
            "prompt": "What does From contribute?",
            "explanation": "The compiler verifies the contract expressed by the trait and its types."
          },
          "rust-u5-q6": {
            "options": [
              "Debug",
              "Default",
              "Display",
              "copy"
            ],
            "prompt": "What trait uses the format {}?",
            "explanation": "The compiler verifies the contract expressed by the trait and its types."
          }
        },
        "practicalTasks": {
          "rust-u5-task-1": {
            "title": "Secure conversion",
            "prompt": "Converts a non-negative integer to u8.",
            "hint": "Use TryFrom."
          },
          "rust-u5-task-2": {
            "title": "Custom format",
            "prompt": "Implements Display to display an identifier.",
            "hint": "Implements fmt::Display."
          },
          "rust-u5-task-3": {
            "title": "generic function",
            "prompt": "Returns the largest of two comparable values.",
            "hint": "Use PartialOrd."
          }
        },
        "title": "Unit 5 Exam: Generics, traits, lifetimes and modules",
        "description": "Demonstrates understanding of abstractions and contracts in Rust."
      },
      "title": "Generics, traits, lifetimes and modules",
      "description": "Build reusable abstractions and organize type contracts."
    },
    "rust-funcional": {
      "lessons": {
        "Closures": {
          "content": {
            "examples": {
              "rust-u6-l1-example-1": {
                "title": "Sum Closure",
                "explanation": "Create a closure that adds two integers."
              },
              "rust-u6-l1-example-2": {
                "title": "Capture a value",
                "explanation": "Capture an immutable variable and use it in the closure."
              }
            },
            "exercises": {
              "rust-u6-l1-ex1": {
                "title": "Sum Closure",
                "prompt": "Create a closure that adds two integers.",
                "hint": "The annotation can be inferred from use."
              },
              "rust-u6-l1-ex2": {
                "title": "Capture a value",
                "prompt": "Capture an immutable variable and use it in the closure.",
                "hint": "The closure can borrow the catch."
              },
              "rust-u6-l1-ex3": {
                "title": "Mutate a capture",
                "prompt": "Use an FnMut closure to increment a counter.",
                "hint": "The closure must be declared mut."
              },
              "rust-u6-l1-ex4": {
                "title": "Consume catch",
                "prompt": "Moves a String to a closure and displays its contents.",
                "hint": "move transfers the capture."
              }
            },
            "theory": "A closure is an anonymous function that can capture environment variables. The Fn, FnMut, and FnOnce traits describe how you use those captures. Note which operation starts the job and which consumes or waits for it. Also review the empty case and repeated use to understand limits of ownership, mutability and cost, and confirm the output with concrete values.",
            "context": "Practice closures with self-contained Rust programs, analyze the behavior and confirm the result in each exercise.",
            "comparison": "Choose the strategy that makes clear the ownership, cost and type of each operation.",
            "instructions": "Create a closure that adds two integers."
          },
          "title": "Closures"
        },
        "Iteradores perezosos y adaptadores": {
          "content": {
            "examples": {
              "rust-u6-l2-example-1": {
                "title": "Transform with map",
                "explanation": "Double each value and add the result."
              },
              "rust-u6-l2-example-2": {
                "explanation": "Count the even numbers in a list.",
                "title": "Filter values"
              }
            },
            "exercises": {
              "rust-u6-l2-ex1": {
                "title": "Transform with map",
                "prompt": "Double each value and add the result.",
                "hint": "map is lazy until sum."
              },
              "rust-u6-l2-ex2": {
                "title": "Filter values",
                "prompt": "Count the even numbers in a list.",
                "hint": "filter receives references to the elements."
              },
              "rust-u6-l2-ex3": {
                "title": "Compose adapters",
                "prompt": "Filter positives and add their squares.",
                "hint": "Each adapter returns another iterator."
              },
              "rust-u6-l2-ex4": {
                "title": "Collect results",
                "prompt": "Convert each word to uppercase and collect a Vec.",
                "hint": "collect needs inferable target type."
              }
            },
            "theory": "Iterators transform sequences lazily. map and filter describe operations; sum, collect and count consume the iterator. Note which operation starts the job and which consumes or waits for it. Also review the empty case and repeated use to understand limits of ownership, mutability and cost, and confirm the output with concrete values.",
            "context": "Practice lazy iterators and adapters with self-contained Rust programs, analyze the behavior and confirm the result in each exercise.",
            "comparison": "Choose the strategy that makes clear the ownership, cost and type of each operation.",
            "instructions": "Double each value and add the result."
          },
          "title": "Lazy iterators and adapters"
        },
        "Smart pointers": {
          "content": {
            "examples": {
              "rust-u6-l3-example-1": {
                "title": "Assign in Box",
                "explanation": "Save a number to the heap using Box."
              },
              "rust-u6-l3-example-2": {
                "title": "Share with Rc",
                "explanation": "Clone a counted reference and display the number of owners."
              }
            },
            "exercises": {
              "rust-u6-l3-ex1": {
                "title": "Assign in Box",
                "prompt": "Save a number to the heap using Box.",
                "hint": "Box deallocates the value when going out of scope."
              },
              "rust-u6-l3-ex2": {
                "title": "Share with Rc",
                "prompt": "Clone a counted reference and display the number of owners.",
                "hint": "Rc::clone shares ownership without copying the inner value."
              },
              "rust-u6-l3-ex3": {
                "title": "Internal mutation",
                "prompt": "Change the value with RefCell and read it again.",
                "hint": "borrow_mut checks the borrow at runtime."
              },
              "rust-u6-l3-ex4": {
                "title": "recursive box",
                "prompt": "Use Box to give a known size to a recursive structure.",
                "hint": "Box introduces fixed size indirection."
              }
            },
            "theory": "Box<T> assigns a value in the heap; Rc<T> shares ownership in a single thread and RefCell<T> allows internal mutation checked at runtime. Note which operation starts the job and which consumes or waits for it. Also review the empty case and repeated use to understand limits of ownership, mutability and cost, and confirm the output with concrete values.",
            "context": "Practice smart pointers with self-contained Rust programs, analyze the behavior and confirm the result in each exercise.",
            "comparison": "Choose the strategy that makes clear the ownership, cost and type of each operation.",
            "instructions": "Save a number to the heap using Box."
          },
          "title": "Smart pointers"
        },
        "Polimorfismo dinámico con `dyn Trait` y `Box<dyn Trait>`": {
          "content": {
            "examples": {
              "rust-u6-l4-example-1": {
                "title": "Static dispatch with trait",
                "explanation": "Implements a trait and calls its method."
              },
              "rust-u6-l4-example-2": {
                "title": "Store trait object",
                "explanation": "Saves a deployment to Box<dyn Trait>."
              }
            },
            "exercises": {
              "rust-u6-l4-ex1": {
                "title": "Static dispatch with trait",
                "prompt": "Implements a trait and calls its method.",
                "hint": "The concrete type is known at compile time."
              },
              "rust-u6-l4-ex2": {
                "title": "Store trait object",
                "prompt": "Saves a deployment to Box<dyn Trait>.",
                "hint": "Box brings known size to the dynamic object."
              },
              "rust-u6-l4-ex3": {
                "title": "Use multiple implementations",
                "prompt": "Invokes the same method on two different types.",
                "hint": "Dynamic dispatch selects the implementation at runtime."
              },
              "rust-u6-l4-ex4": {
                "title": "Integrate a trait object",
                "prompt": "Create a function that receives a reference to dyn Trait.",
                "hint": "The object must be object safe."
              }
            },
            "theory": "A trait object like dyn Trait allows dynamic dispatch. Box<dyn Trait> stores values ​​of different types behind a common interface and known size. Note which operation starts the job and which consumes or waits for it. Also review the empty case and repeated use to understand limits of ownership, mutability and cost, and confirm the output with concrete values.",
            "context": "Practice dynamic polymorphism with `dyn trait` and `box<dyn trait>` with self-contained Rust programs, analyze the behavior and confirm the result in each exercise.",
            "comparison": "Choose the strategy that makes clear the ownership, cost and type of each operation.",
            "instructions": "Implements a trait and calls its method."
          },
          "title": "Dynamic polymorphism with `dyn Trait` and `Box<dyn Trait>`"
        }
      },
      "exam": {
        "theoryQuestions": {
          "rust-u6-q1": {
            "options": [
              "FnOnce",
              "FnMut",
              "Fn",
              "Display"
            ],
            "prompt": "What closure can mutate a capture?",
            "explanation": "The abstraction expresses the behavior and ownership rules described by Rust."
          },
          "rust-u6-q2": {
            "options": [
              "map",
              "filter",
              "sum",
              "inspection"
            ],
            "prompt": "What operation consumes an iterator?",
            "explanation": "The abstraction expresses the behavior and ownership rules described by Rust."
          },
          "rust-u6-q3": {
            "options": [
              "Memory between processes",
              "A global mutable loan",
              "a thread",
              "Ownership told in a thread"
            ],
            "prompt": "What does Rc<T> share?",
            "explanation": "The abstraction expresses the behavior and ownership rules described by Rust."
          },
          "rust-u6-q4": {
            "options": [
              "Indirection and heap storage",
              "Automatic concurrency",
              "Key order",
              "A static lifetime"
            ],
            "prompt": "What does Box<T> provide?",
            "explanation": "The abstraction expresses the behavior and ownership rules described by Rust."
          },
          "rust-u6-q5": {
            "options": [
              "A monomorphized generic",
              "An interface with dynamic dispatch",
              "a macro",
              "A closure"
            ],
            "prompt": "What is dyn Trait?",
            "explanation": "The abstraction expresses the behavior and ownership rules described by Rust."
          },
          "rust-u6-q6": {
            "options": [
              "The trait has fields",
              "Rust ignores sizes",
              "Box saves a fixed size pointer",
              "Each implementation measures the same"
            ],
            "prompt": "Why does Box<dyn Trait> have a known size?",
            "explanation": "The abstraction expresses the behavior and ownership rules described by Rust."
          }
        },
        "practicalTasks": {
          "rust-u6-task-1": {
            "title": "Data Pipeline",
            "prompt": "Filter pairs, square and add.",
            "hint": "Use filter, map and sum."
          },
          "rust-u6-task-2": {
            "title": "Polymorphic values",
            "prompt": "Stores two values that implement the same trait and adds results.",
            "hint": "Use Vec<Box<dyn Trait>>."
          },
          "rust-u6-task-3": {
            "title": "Share data",
            "prompt": "Shares a value with Rc and shows owners.",
            "hint": "Use Rc::clone."
          }
        },
        "description": "Evaluates functional abstractions and shared ownership.",
        "title": "Unit 6 Exam: Closures, iterators and smart pointers"
      },
      "title": "Functional Rust and smart pointers",
      "description": "Use closures, iterators, smart pointers and dynamic dispatch."
    },
    "concurrencia-y-ecosistema": {
      "lessons": {
        "Concurrencia sin miedo": {
          "content": {
            "examples": {
              "rust-u7-l1-example-1": {
                "explanation": "Starts a thread that calculates and retrieves the result.",
                "title": "Wait for a thread"
              },
              "rust-u7-l1-example-2": {
                "title": "Transfer ownership",
                "explanation": "Moves a String to a thread and displays its contents."
              }
            },
            "exercises": {
              "rust-u7-l1-ex1": {
                "title": "Wait for a thread",
                "prompt": "Starts a thread that calculates and retrieves the result.",
                "hint": "join waits for completion."
              },
              "rust-u7-l1-ex2": {
                "title": "Transfer ownership",
                "prompt": "Moves a String to a thread and displays its contents.",
                "hint": "move transfers the capture to the closure."
              },
              "rust-u7-l1-ex3": {
                "title": "Send message",
                "prompt": "Send a result through an mpsc channel.",
                "hint": "The receiver gets the sent value."
              },
              "rust-u7-l1-ex4": {
                "title": "Share counter",
                "prompt": "Increment a counter from two threads with Arc and Mutex.",
                "hint": "Mutex protects shared mutable access."
              }
            },
            "theory": "thread::spawn creates a thread. move transfers snapshots when the worker needs them; join waits and retrieves its result. Arc and Mutex allow synchronized state sharing between threads. Identify what data is shared, transformed or verified and what guarantee each mechanism offers. It then runs small, repeatable cases to confirm both the expected outcome and fault handling before integrating the full pipeline.",
            "context": "Integrate fearless concurrency into a deterministic, verifiable program, with easy-to-review inputs and outputs.",
            "comparison": "Prefers explicit messages, results, and assertions so that failures are observable and reproducible.",
            "instructions": "Starts a thread that calculates and retrieves the result."
          },
          "title": "Fearless attendance"
        },
        "Pruebas y aserciones confiables": {
          "content": {
            "examples": {
              "rust-u7-l2-example-1": {
                "title": "Equality Assertion",
                "explanation": "Check that a sum produces 42."
              },
              "rust-u7-l2-example-2": {
                "title": "Check a condition",
                "explanation": "Ensures that a value is within the expected range."
              }
            },
            "exercises": {
              "rust-u7-l2-ex1": {
                "title": "Equality Assertion",
                "prompt": "Check that a sum produces 42.",
                "hint": "assert_eq! shows both expressions on failure."
              },
              "rust-u7-l2-ex2": {
                "title": "Check a condition",
                "prompt": "Ensures that a value is within the expected range.",
                "hint": "assert! checks a boolean condition."
              },
              "rust-u7-l2-ex3": {
                "title": "Test pure function",
                "prompt": "Validates the result of a function with an assertion.",
                "hint": "A deterministic function makes testing easier."
              },
              "rust-u7-l2-ex4": {
                "title": "Integrate multiple cases",
                "prompt": "Checks two entries and displays a summary.",
                "hint": "Each assertion protects an independent case."
              }
            },
            "theory": "assert! and assert_eq! They check invariants during an execution. Cargo unit tests use #[test], while in the main sandbox you can demonstrate executable assertions. Identify what data is shared, transformed or verified and what guarantee each mechanism offers. It then runs small, repeatable cases to confirm both the expected outcome and fault handling before integrating the full pipeline.",
            "context": "It integrates reliable tests and assertions into a deterministic, verifiable program, with easy-to-review inputs and outputs.",
            "comparison": "Prefers explicit messages, results, and assertions so that failures are observable and reproducible.",
            "instructions": "Check that a sum produces 42."
          },
          "title": "Reliable proofs and assertions"
        },
        "Ecosistema profesional y mini-pipeline final idiomático": {
          "content": {
            "examples": {
              "rust-u7-l3-example-1": {
                "title": "Language Pipeline",
                "explanation": "Filters values, transforms them and shows the total."
              },
              "rust-u7-l3-example-2": {
                "title": "Manage final result",
                "explanation": "Converts text and displays a readable error message."
              }
            },
            "exercises": {
              "rust-u7-l3-ex1": {
                "title": "Language Pipeline",
                "prompt": "Filters values, transforms them and shows the total.",
                "hint": "The iterator avoids an intermediate collection."
              },
              "rust-u7-l3-ex2": {
                "title": "Manage final result",
                "prompt": "Converts text and displays a readable error message.",
                "hint": "Result keeps the possible failure explicit."
              },
              "rust-u7-l3-ex3": {
                "title": "Combine concurrency and assertion",
                "prompt": "Calculate in a thread and check the retrieved result.",
                "hint": "join returns Result for possible panic."
              },
              "rust-u7-l3-ex4": {
                "title": "Verifiable closure",
                "prompt": "Integrates a collection and a function to produce a summary.",
                "hint": "Explicit names and outputs simplify review."
              }
            },
            "theory": "An idiomatic pipeline can combine types, functions, collections, explicit errors, and small tests. rustc compiles a single file without external crates in this environment. Identify what data is shared, transformed or verified and what guarantee each mechanism offers. It then runs small, repeatable cases to confirm both the expected outcome and fault handling before integrating the full pipeline.",
            "context": "It integrates a professional ecosystem and a final idiomatic mini-pipeline into a deterministic and verifiable program, with easy-to-review inputs and outputs.",
            "comparison": "Prefers explicit messages, results, and assertions so that failures are observable and reproducible.",
            "instructions": "Filters values, transforms them and shows the total."
          },
          "title": "Professional ecosystem and final idiomatic mini-pipeline"
        }
      },
      "exam": {
        "theoryQuestions": {
          "rust-u7-q1": {
            "options": [
              "Clone the thread",
              "Wait for the thread and get its result",
              "Share state without Mutex",
              "Close the process"
            ],
            "prompt": "What does join do in a JoinHandle?",
            "explanation": "Rust allows these guarantees to be expressed through standard ownership, types, and mechanisms."
          },
          "rust-u7-q2": {
            "options": [
              "Duplicate all variables",
              "Avoid join",
              "Transfer captures to the thread",
              "Create a local thread"
            ],
            "prompt": "What does move allow in a thread closure?",
            "explanation": "Rust allows these guarantees to be expressed through standard ownership, types, and mechanisms."
          },
          "rust-u7-q3": {
            "options": [
              "Sorting and deduplication",
              "Format and conversion",
              "Panic and recovery",
              "Shared ownership and synchronized mutable access"
            ],
            "explanation": "Rust allows these guarantees to be expressed through standard ownership, types, and mechanisms.",
            "prompt": "What does Arc<Mutex<T>> combine?"
          },
          "rust-u7-q4": {
            "options": [
              "assert_eq!",
              "println!",
              "format!",
              "matches!"
            ],
            "prompt": "Which macro compares two values and shows details if it fails?",
            "explanation": "Rust allows these guarantees to be expressed through standard ownership, types, and mechanisms."
          },
          "rust-u7-q5": {
            "options": [
              "Avoid compiling",
              "Its output can be reproduced and verified",
              "Does not use types",
              "Eliminate all errors"
            ],
            "prompt": "What advantage does a deterministic pipeline have?",
            "explanation": "Rust allows these guarantees to be expressed through standard ownership, types, and mechanisms."
          }
        },
        "practicalTasks": {
          "rust-u7-task-1": {
            "prompt": "Calculate 6 by 7 in a thread and check the result.",
            "hint": "Use spawn, join and assert_eq.",
            "title": "Sum in a thread"
          },
          "rust-u7-task-2": {
            "title": "Concurrent counter",
            "prompt": "Increase protected state from two threads.",
            "hint": "Combine Arc and Mutex."
          }
        },
        "title": "Unit 7 Quiz: Concurrency, Testing, and Ecosystem Mastery",
        "description": "It integrates concurrency, verification and language practices."
      },
      "title": "Concurrency, Testing, and Ecosystem Mastery",
      "description": "Synchronize threads, check results and integrate idiomatic Rust."
    }
  }
};
