import type { CurriculumTranslationSeed } from '../../types';

/** English display copy for javascript; seed keys preserve the Spanish curriculum identity. */
export const englishTranslation: CurriculumTranslationSeed = {
  "language": {
    "name": "JavaScript"
  },
  "sections": {
    "fundamentos-js": {
      "title": "Getting started with JavaScript",
      "description": "Display information, store values, and use basic data to solve small problems.",
      "lessons": {
        "Tu primer programa en Node": {
          "title": "Your first Node program",
          "content": {
            "theory": "A JavaScript program is a sequence of statements that Node.js evaluates from top to bottom. Use `console.log()` to write text or values to the terminal. A semicolon can make statement boundaries explicit. Single-line comments begin with `//`; block comments use `/* ... */`.",
            "context": "When you boot up a server, process a request, or debug a business rule, your first diagnostic tool is to record what happened and in what exact order the instructions happened.",
            "comparison": "- **Confusing comments with executable code**: Any `console.log()` written after `//` or within `/* ... */` will not be executed.\n- **Forget to close quotes or parentheses**: produces a `SyntaxError` before even the first line of the file is executed.\n- **Use uppercase `console.log` (`Console.log`)**: JavaScript is case-sensitive*; `console` is always in lower case.",
            "instructions": "Write a `console.log()` statement that displays exactly `Hello, Node.js`.",
            "examples": {
              "js-u1-l1-example-1": {
                "title": "Sequential order and comments",
                "explanation": "**Example 1 (`js-u1-l1-example-1`) — Sequential order and comments**\nA program prints only the active statements in the exact order in which they appear."
              },
              "js-u1-l1-example-2": {
                "explanation": "**Example 2 (`js-u1-l1-example-2`) — Multiple arguments in `console.log`**\nPassing multiple values separated by a comma prints each one on the same line separated by a space.",
                "title": "Multiple arguments in `console.log`"
              }
            },
            "exercises": {
              "js-u1-l1-ex1": {
                "title": "Initial greeting on console",
                "prompt": "Write a statement with `console.log()` that displays exactly `Hola, Node.js` in the console.",
                "hint": "Remember to surround the text with double or single quotes inside the parentheses of `console.log(...)`."
              },
              "js-u1-l1-ex2": {
                "title": "Recording steps in order",
                "prompt": "Prints three log lines in this exact order: `1. Leer archivo`, `2. Validar datos`, and `3. Guardar resultado`.",
                "hint": "Each separate call to `console.log()` generates a new line in the console."
              },
              "js-u1-l1-ex3": {
                "title": "Purge an accidental comment",
                "prompt": "The file has a comment that hides the valid message and left a test message active. Correct comments so that only `Conexión verificada` is printed.",
                "hint": "Comment out the first line with `//` and remove `//` from the second line."
              },
              "js-u1-l1-ex4": {
                "title": "Compact service sheet",
                "prompt": "Prints two lines: the first should display `Servicio: pagos` using two comma-separated arguments (`\"Servicio:\"` and `\"pagos\"`), and the second should display `Reintentos: 3` passing `\"Reintentos:\"` and the number `3`.",
                "hint": "Use `console.log(\"Servicio:\", \"pagos\");` and on the next line pass `\"Reintentos:\"` and `3` separated by a comma."
              }
            }
          }
        },
        "`let`, `const` y alcance de bloque": {
          "title": "`let`, `const`, and block scope",
          "content": {
            "theory": "Use `const` by default for a binding that will not be reassigned, and `let` when reassignment is needed. Both are limited to the block where they are declared. Unlike `var`, they do not escape an `if` or loop block. A `const` binding cannot be reassigned, but an object or array it references can still be mutated.",
            "context": "In real systems, many silent errors occur when a variable inadvertently changes value or leaks out of a `if` block. Choosing wisely between `const` and `let` communicates intent and protects the state of your program.",
            "comparison": "- **Remap a `const`**: Trying `tasa = 0.21` over `const tasa = 0.16` throws `TypeError: Assignment to constant variable`.\n- **Use a variable `let`/`const` before declaring it**: generates `ReferenceError` for the Temporary Dead Zone (TDZ), while `var` would return `undefined` hiding the error.\n- **Confusing `const` with deep immutability**: `const usuario = { activo: false }; usuario.activo = true;` is valid in JavaScript.",
            "instructions": "Declare `const subscription = 12` and `const months = 6`. Calculate `costTotal` and display it in the console.",
            "examples": {
              "js-u1-l2-example-1": {
                "explanation": "**Example 1 (`js-u1-l2-example-1`) — `const` for default and `let` for accumulation**\n`const` protects fixed configuration values and `let` allows you to update a total step by step.",
                "title": "`const` by default and `let` to accumulate"
              },
              "js-u1-l2-example-2": {
                "title": "Block scope and mutation without remapping",
                "explanation": "**Example 2 (`js-u1-l2-example-2`) — Block scope and mutation without remapping**\nAn internal variable with the same name does not alter the external one, and an array `const` can receive new elements."
              }
            },
            "exercises": {
              "js-u1-l2-ex1": {
                "title": "Calculate monthly budget",
                "prompt": "Declare `const suscripcion = 12` and `const meses = 6`. Calculate the total cost in `const costoTotal` and display it in the console.",
                "hint": "Multiply `suscripcion * meses` and convert `costoTotal` to `console.log()`."
              },
              "js-u1-l2-ex2": {
                "title": "Update balance with `let`",
                "prompt": "Part with `saldo` at `50`, add a deposit of `30`, and then subtract a withdrawal of `15`. Shows the final balance.",
                "hint": "You can type `saldo = saldo + 30;` (or `saldo += 30;`) and then `saldo -= 15;`."
              },
              "js-u1-l2-ex3": {
                "prompt": "The following code fails when attempting to remap `impuesto` and overwrites `estado` using `var` within a block. Change it so that `impuesto` allows updating from `8` to `10`, external `estado` remains `\"activo\"` and the internal block has its own `estado = \"revision\"`. Prints the internal `estado`, the external `estado`, and the final `impuesto`.",
                "title": "Repair scope leak and misused `const`",
                "hint": "Change `const impuesto` to `let impuesto` and both `var estado` to `const estado`."
              },
              "js-u1-l2-ex4": {
                "prompt": "Create `const cola = [\"leer\"]` and `let completadas = 0`. Adds `\"validar\"` to `cola` using `.push()`, increments `completadas` by `1` and displays in console the number of items in `cola` (`cola.length`), the second element and `completadas` separated by `\" | \"`.",
                "title": "Task list with `const` and counter `let`",
                "hint": "Use `cola.push(\"validar\");`, `completadas += 1;` and `console.log(cola.length, \"|\", cola[1], \"|\", completadas);`."
              }
            }
          }
        },
        "Primitivos, `typeof` y coerción segura": {
          "title": "Primitive values, `typeof`, and safe coercion",
          "content": {
            "theory": "Common JavaScript primitives include `string`, `number`, `boolean`, `undefined`, and `null`. `typeof` returns a type name, with two historical quirks: `typeof null` is `\"object\"`, and `typeof NaN` is `\"number\"`. Use `value === null` and `Number.isNaN(value)` for those checks. Prefer explicit conversions and strict equality (`===`) to avoid surprising coercion.",
            "context": "When reading data from forms, CSV files, or configuration parameters, numbers typically arrive as text (`\"42\"`). If you add `\"42\" + 8` without converting first, JavaScript concatenates `\"428\"` instead of calculating `50`.",
            "comparison": "- **Lax equality (`==`) vs strict equality (`===`)**: `\"5\" == 5` evaluates `true` and `\"\" == 0` evaluates `true`, while `\"5\" === 5` is `false`. Always use `===` and `!==`.\n- **Accidental concatenation with `+`**: `\"10\" + 5` produces `\"105\"` because `+` prioritizes text when any of the operands is `string`. Convert before with `Number(\"10\") + 5`.\n- **`typeof null === \"null\"`**: it is always `false` because `typeof null` returns `\"object\"`.",
            "instructions": "Print the `typeof` result for `name`, `age`, `active`, and `note` on one line, separated by spaces.",
            "examples": {
              "js-u1-l3-example-1": {
                "explanation": "**Example 1 (`js-u1-l3-example-1`) — Inspect primitive types and `null`**\nWe check `typeof` on different values and explicitly check `null`.",
                "title": "Inspect primitive types and `null`"
              },
              "js-u1-l3-example-2": {
                "title": "Explicit conversion and strict comparison",
                "explanation": "**Example 2 (`js-u1-l3-example-2`) — Explicit conversion and strict comparison**\nWe convert a text input before operating arithmetically and validate whether the conversion produced `NaN`."
              }
            },
            "exercises": {
              "js-u1-l3-ex1": {
                "title": "Basic type detector",
                "prompt": "Prints on a single line, separated by spaces, the result of `typeof` for `nombre`, `edad`, `activo`, and `nota`.",
                "hint": "Passes the four `typeof ...` expressions separated by commas inside `console.log(...)`."
              },
              "js-u1-l3-ex2": {
                "title": "Securely add text entries",
                "prompt": "You have `precioTexto = \"45\"` and `envioTexto = \"15\"`. Convert them with `Number()` to calculate the actual numerical sum and display `60` in the console.",
                "hint": "`const total = Number(precioTexto) + Number(envioTexto);`."
              },
              "js-u1-l3-ex3": {
                "prompt": "The code attempts to validate if `codigoTexto` is strictly the number `0` and if `token` is `null`. Fix comparisons using `===` and direct checking of `null` to return `false true`.",
                "title": "Fix `==` and `typeof null` trap",
                "hint": "Replace `==` with `===` and change `typeof token === \"null\"` to `token === null`."
              },
              "js-u1-l3-ex4": {
                "title": "Network port validator",
                "prompt": "Converts `puertoCrudo = \"8080\"` to number in `puerto`. Verify in `esNumeroValido` that `!Number.isNaN(puerto)` is true, and in `esPuertoSeguro` that `puerto === 8080`. Prints `puerto`, `esNumeroValido` and `esPuertoSeguro` in console.",
                "hint": "Use `const puerto = Number(puertoCrudo);` and then `!Number.isNaN(puerto)` together with `puerto === 8080`."
              }
            }
          }
        },
        "Template literals y métodos esenciales de `String`": {
          "title": "Template literals and essential `String` methods",
          "content": {
            "theory": "Template literals use backticks and `${...}` to interpolate expressions; they can also span multiple lines. Strings are immutable, so methods return a new value. Common methods include `.trim()`, `.toLowerCase()`, `.toUpperCase()`, `.includes()`, `.slice()`, and `.split()`.",
            "context": "Emails entered by users arrive with extra spaces or mixed capital letters (`\"  Ada@Mail.COM \"`), and CSV records or URL paths need to be split by separators before processing.",
            "comparison": "- **Use single or double quotes with `${...}`**: `\"Hola ${nombre}\"` literally prints `${nombre}`; only works with backticks `` ` ``.\n- **Forgetting to capture the return of `.trim()`**: Writing `texto.trim();` without reassigning it or using it in another variable discards the clean string because strings are immutable.\n- **Confusing `.slice(inicio, fin)` arguments**: index `fin` is unique; `\"JavaScript\".slice(0, 4)` returns `\"Java\"` (indexes 0, 1, 2, and 3).",
            "instructions": "Use `name` and `level` to build a template literal that displays exactly `Student: Mateo (Level 3)`.",
            "examples": {
              "js-u1-l4-example-1": {
                "title": "Cleaning, normalization and interpolation",
                "explanation": "**Example 1 (`js-u1-l4-example-1`) — Cleaning, Normalization and Interpolation**\nWe chain `.trim()` and `.toLowerCase()` on an email and verify its domain with `.includes()`."
              },
              "js-u1-l4-example-2": {
                "explanation": "**Example 2 (`js-u1-l4-example-2`) — Extract prefixes with `.slice()` and split with `.split()`**\nWe combine extraction by position and separation by delimiter.",
                "title": "Extract prefixes with `.slice()` and split with `.split()`"
              }
            },
            "exercises": {
              "js-u1-l4-ex1": {
                "title": "Profile tag with template literal",
                "prompt": "Using `nombre` and `nivel`, construct `mensaje` with a template literal to print exactly `Estudiante: Mateo (Nivel 3)`.",
                "hint": "Within `` `Estudiante: ${nombre} (Nivel ${nivel + 1})` `` you can evaluate `nivel + 1`."
              },
              "js-u1-l4-ex2": {
                "title": "Normalize user and validate keyword",
                "prompt": "Clean up `asunto` by removing outer spaces and converting everything to lowercase in `limpio`. Then it prints `limpio` and if it contains `\"urgente\"` on the same line separated by `\" -> \"`.",
                "hint": "`const limpio = asunto.trim().toLowerCase();` and then `limpio.includes(\"urgente\")`."
              },
              "js-u1-l4-ex3": {
                "prompt": "The code claims to clean up `codigo` and extract only the initial 3 letters `\"JSN\"`, but it prints spaces and trims badly. Correct it to display exactly `JSN`.",
                "title": "Fix forgotten immutability and `.slice()`",
                "hint": "Save the result to `const limpio = codigo.trim();` and use `.slice(0, 3)`."
              },
              "js-u1-l4-ex4": {
                "title": "Parse Inventory CSV Line",
                "prompt": "You have the line `\"  teclado,12,disponible  \"`. Clear the outer spaces, split by `\",\"` into an array `campos` and print with a template literal: `Producto: teclado | Stock: 12 | Estado: DISPONIBLE`.",
                "hint": "`const campos = registro.trim().split(\",\");` gives you `campos[0]`, `campos[1]` and `campos[2]`."
              }
            }
          }
        },
        "Expresiones regulares (`RegExp`) para validación y transformación": {
          "title": "Regular expressions (`RegExp`) for validation and transformation",
          "content": {
            "theory": "A regular expression describes a text pattern. Anchors `^` and `$` require a full-string match; character classes such as `\\d` match digits, and quantifiers such as `{4}` set repetition counts. Escape punctuation when it should be literal. Use `.test()` to check a match and capture groups to extract parts.",
            "context": "When validating inventory code formats (`SKU-2048`), extracting metrics embedded in logs (`cpu:45, mem:80`), or redacting sensitive numbers within support reports, literal searches with `.includes()` are not enough: you need precise declarative patterns.",
            "comparison": "- **`lastIndex` trap with flag `g` + `.test()`**: A `RegExp` with flag `g` saves the position where the last match ended in `regex.lastIndex`. If you call `regex.test(cadena)` twice in a row, the second search starts from `lastIndex` and may return `false` even if the string matches. **Rule**: never set flag `g` in expressions used to validate with `.test()`.\n- **Forget to escape dot (`\\.`)**: `/^[a-z]+@[a-z]+.com$/` accepts `\"ana@mailXcom\"` because `.` matches `X`; use `\\.` to demand a real point.\n- **Call `.matchAll()` or `.replaceAll()` without `g` flag**: on Node 20 both call `TypeError` if the argument is a `RegExp` without the `g` flag.",
            "instructions": "Implement `isValid(code)` so it returns `true` only when `code` is exactly `SKU-` followed by four digits. Print the results for `SKU-2048` and `SKU-99`.",
            "examples": {
              "js-u1-l5-example-1": {
                "explanation": "**Example 1 (`js-u1-l5-example-1`) — Validation with `.test()`, `u` flag and `lastIndex` trap**\nWe check formats with anchors, compare the Unicode character count with `u`, and observe how `g` alters `lastIndex` in `.test()`.",
                "title": "Validation with `.test()`, `u` flag and `lastIndex` trap"
              },
              "js-u1-l5-example-2": {
                "explanation": "**Example 2 (`js-u1-l5-example-2`) — `.match()`, `.matchAll()` with capture groups and `.replaceAll()`**\nWe extract Unicode tags with `.match()`, process key-value pairs with `.matchAll()`, and hide figures with `.replaceAll()`.",
                "title": "`.match()`, `.matchAll()` with capture groups and `.replaceAll()`"
              }
            },
            "exercises": {
              "js-u1-l5-ex1": {
                "title": "Strict SKU code validator",
                "prompt": "Implements the arrow function `esValido(codigo)` that returns `true` only if `codigo` exactly matches `\"SKU-\"` followed by 4 digits (for example `\"SKU-2048\"`). Prints `esValido(\"SKU-2048\")` and `esValido(\"SKU-99\")` separated by space.",
                "hint": "Returns `/^SKU-\\d{4}$/.test(codigo);`."
              },
              "js-u1-l5-ex2": {
                "prompt": "From `\"Revisar #Alerta y #urgente\"`, extract in `etiquetas` all words starting with `#` in a case-insensitive manner using `.match(/#[a-z]+/gi)`. Then replace all digit blocks in `texto` with `\"#\"` with `.replaceAll()`. Prints the joined tags with `\",\"` and the redacted string on two lines.",
                "title": "Extract tags with `.match()` and redact numbers with `.replaceAll()`",
                "hint": "Use `\"Revisar #Alerta y #urgente\".match(/#[a-z]+/gi)` and `texto.replaceAll(/\\d+/g, \"#\")`."
              },
              "js-u1-l5-ex3": {
                "prompt": "The mail validator fails on the second call on `\"ana@mail.com\"` because of the `g` flag (`lastIndex`), and also accepts `\"ana@mailXcom\"` because `.` is not escaped. Fixes the regular expression to print `true`, `true`, and `false` on separate lines.",
                "title": "Debug `lastIndex` trap and point without escaping",
                "hint": "Change `.com$/g` to `\\.com$/`."
              },
              "js-u1-l5-ex4": {
                "prompt": "Cleans the outer spaces of `entrada` and loops through its matches with `.matchAll(/Lote ([a-z]\\d+): (\\d+) uds/gi)`. Store each batch code in uppercase in `lotes` and sum the units in `total`. Print `Lotes: A12,B45 | Total: 45`.",
                "title": "Parse batches with `.matchAll()` and capture groups",
                "hint": "In `for (const m of entrada.trim().matchAll(...))`, `m[1]` is the code and `Number(m[2])` is the quantity."
              }
            }
          }
        }
      },
      "exam": {
        "title": "U1 Evaluation",
        "description": "Unit exam 1",
        "theoryQuestions": {
          "js-u1-q1": {
            "prompt": "What happens when you run the following snippet in Node.js?",
            "options": [
              "Print `4` in console.",
              "Prints `3` ignoring the second line.",
              "Throws a `TypeError` because `const` does not allow the link to be reassigned.",
              "Automatically changes `const` to `let` in non-strict mode."
            ],
            "explanation": "Check the language rule."
          },
          "js-u1-q2": {
            "options": [
              "`object string`",
              "`null string`",
              "`undefined number`",
              "`object number`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "What is the exact output of `console.log(typeof null, typeof \"42\")`?"
          },
          "js-u1-q3": {
            "options": [
              "`\"10\" == 10`",
              "`Number(\"10\") === 10`",
              "`Number.isNaN(Number(\"hola\"))`",
              "`\"10\" === 10`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "What expression does `false` return?"
          },
          "js-u1-q4": {
            "options": [
              "`editor`",
              "`invitado`",
              "`undefined`",
              "Throws `SyntaxError` for duplicate name."
            ],
            "explanation": "Check the language rule.",
            "prompt": "What does this block print with `const`?"
          },
          "js-u1-q5": {
            "options": [
              "`\"hola\"` sin espacios.",
              "`undefined` because `.trim()` empties the string.",
              "`\"  hola  \"` because strings are immutable and `.trim()` returns a new copy.",
              "A `[\"hola\"]` fix."
            ],
            "explanation": "Check the language rule.",
            "prompt": "If we `const texto = \"  hola  \";` and we execute `texto.trim();`, what does `texto` contain afterwards?"
          },
          "js-u1-q6": {
            "options": [
              "`\"A\"`",
              "`\"B\"`",
              "`\"C\"`",
              "`\"-\"`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "What does `\"A-B-C\".split(\"-\")[1]` return?"
          },
          "js-u1-q7": {
            "options": [
              "Because the `g` flag causes `re.lastIndex` to advance after the first match and the second match to start after the end of `\"v1\"`.",
              "Because `.test()` destroys the regular expression on first use.",
              "Because `\\d+` only works in `i` mode.",
              "Because `\"v1\"` is immutable and changes type after the first `.test()`."
            ],
            "explanation": "Check the language rule.",
            "prompt": "If you define `const re = /\\d+/g;` and call `re.test(\"v1\")` twice in a row, why does the second time return `false`?"
          },
          "js-u1-q8": {
            "options": [
              "`/^.+.txt$/`",
              "`/^.+\\.txt$/g`",
              "`/^[a-z]+.txt$/i`",
              "`/^.+\\.txt$/u`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "Which regular expression requires a literal dot before `\"txt\"` and correctly counts Unicode characters outside of the BMP?"
          }
        },
        "practicalTasks": {
          "js-u1-p1": {
            "title": "Order code cleaner",
            "prompt": "You receive `crudo = \"  ord-408-ok  \"`. Removes external spaces, capitalizes the text, separates by `\"-\"`, and displays the order number and status using a template literal: `Orden 408: OK`.",
            "hint": "`const partes = crudo.trim().toUpperCase().split(\"-\");` places `\"408\"` in `partes[1]` and `\"OK\"` in `partes[2]`."
          },
          "js-u1-p2": {
            "title": "Secure fare and surcharge conversion",
            "prompt": "You have `baseTexto = \"120\"` and `recargoTexto = \"15\"`. Convert both with `Number()`, calculate the total in `let total`, add a fixed adjustment of `5` and check for `total === 140`. Prints `total` and the boolean comparison separated by a space.",
            "hint": "`let total = Number(baseTexto) + Number(recargoTexto); total += 5;`."
          },
          "js-u1-p3": {
            "title": "Access log with isolated scope",
            "prompt": "Declare `const usuario = \"Nora\"` in the parent scope. Within a `{ ... }` block, declare `const rol = \"admin\"` and display `[admin] Nora`. Outside the block, it displays `Sesión finalizada: Nora`.",
            "hint": "Inside `{ ... }` use `const rol = \"admin\"; console.log(\\`[${role}] ${user}\\`);`."
          },
          "js-u1-p4": {
            "prompt": "Given `linea = \"  ticket=INC-709 estado=abierto  \"`, clear external spaces with `.trim()`, apply `.match(/ticket=([A-Z]+-\\d+)\\s+estado=([a-z]+)/i)` to capture code and state, and print `INC-709 -> ABIERTO`.",
            "hint": "`const m = linea.trim().match(/ticket=([A-Z]+-\\d+)\\s+estado=([a-z]+)/i);` leaves `\"INC-709\"` in `m[1]` and `\"abierto\"` in `m[2]`.",
            "title": "Ticket and status extractor with `RegExp`"
          }
        }
      }
    },
    "control-de-flujo-js": {
      "title": "Conditions and loops",
      "description": "Choose which code to run and repeat instructions with conditionals, `switch`, and loops.",
      "lessons": {
        "Condicionales `if`/`else if`/`else`, `switch` y operador ternario": {
          "title": "`if`/`else if`/`else`, `switch`, and the ternary operator",
          "content": {
            "theory": "`if`/`else if`/`else` checks Boolean conditions from top to bottom and runs only the first matching branch. `switch` compares a value with each `case` using strict equality (`===`); add `break` to prevent accidental fall-through. The ternary operator (`condition ? yes : no`) is an expression suited to short choices; use `if/else` for longer logic.",
            "context": "Business rules are rarely linear: calculating shipping cost based on purchase ranges, dispatching CLI commands based on your code, or labeling whether a user is active or suspended.",
            "comparison": "- **Forget `break` in `switch`**: causes that after matching `case \"A\"`, the body of `case \"B\"` and `default` is also executed until a `break` is found.\n- **Inverted order in `else if` of ranges**: checking `nota >= 60` before `nota >= 90` traps a `95` in the first branch and never reaches the second. Order the ranges from highest to lowest (or lowest to highest exclusively).\n- **Nesting ternaries in chain**: `a ? b : c ? d : e` dramatically reduces readability vs. `if/else if/else`.",
            "instructions": "If `totalCompra` is at least `50`, `envio` must be `\"gratis\"`; otherwise it must be `\"5 USD\"`. Use the ternary operator and print `envio`.",
            "examples": {
              "js-u2-l1-example-1": {
                "explanation": "**Example 1 (`js-u2-l1-example-1`) — Rank classification with `if/else if/else` and ternary**\nWe evaluate a score from high to low and use a ternary to show the passing status.",
                "title": "Rank sorting with `if/else if/else` and ternary"
              },
              "js-u2-l1-example-2": {
                "explanation": "**Example 2 (`js-u2-l1-example-2`) — Routing actions with `switch`**\nWe map opcodes from an internal API to a safe default case.",
                "title": "Routing actions with `switch`"
              }
            },
            "exercises": {
              "js-u2-l1-ex1": {
                "title": "Shipping label with ternary operator",
                "prompt": "If `totalCompra` is greater than or equal to `50`, `envio` must be `\"gratis\"`; otherwise `\"5 USD\"`. Use the ternary operator and print `envio`.",
                "hint": "`const envio = totalCompra >= 50 ? \"gratis\" : \"5 USD\";`."
              },
              "js-u2-l1-ex2": {
                "prompt": "Evaluates `codigo` with `switch`: for `200` assigns `\"OK\"`, for `404` assigns `\"No encontrado\"`, for `500` assigns `\"Error interno\"`, and in `default` it assigns `\"Otro\"`. Print `mensaje` for `codigo = 404`.",
                "title": "HTTP Code Translator with `switch`",
                "hint": "Don't forget to place `break;` at the end of each `case` to prevent it from falling into `default`."
              },
              "js-u2-l1-ex3": {
                "prompt": "With `temperatura = 35` it should print `\"Alta\"` and with `zona = \"B\"` it should print `\"Bodega B\"`, but the code has two classic bugs. Fix them to get `Alta - Bodega B`.",
                "title": "Fix rank order and missing `break`",
                "hint": "Evaluates `temperatura >= 30` before `temperatura >= 20`, and adds `break;` in `case \"A\"` and `case \"B\"`."
              },
              "js-u2-l1-ex4": {
                "title": "Rate calculator by age and plan",
                "prompt": "For `plan = \"pro\"` and `edad = 16`: first use `switch` over `plan` to set `base` (`\"basico\"` → `10`, `\"pro\"` → `20`, `default` → `0`). Then apply a discount with a ternary: if `edad < 18`, `final = base - 5`, if not, `final = base`. Print `Plan pro: 15 USD`.",
                "hint": "`const final = edad < 18 ? base - 5 : base;` and then `console.log(\\`Plan ${plan}: ${final} USD\\`);`."
              }
            }
          }
        },
        "Truthy/Falsy, corto circuito (`&&`, `||`), nullish coalescing (`??`) y optional chaining (`?.`)": {
          "title": "Truthy and falsy values, short-circuiting, nullish coalescing, and optional chaining",
          "content": {
            "theory": "JavaScript treats values such as `false`, `0`, `\"\"`, `null`, and `undefined` as falsy; most other values are truthy. `&&` and `||` short-circuit and return an operand. Use `??` to provide a fallback only for `null` or `undefined`, preserving valid values such as `0`. Optional chaining (`?.`) safely reads a property that may be absent.",
            "context": "When you receive partial configurations from an API (`{ limite: 0, perfil: null }`), using `config.limite || 10` mistakenly overwrites `0` with `10`, and reading `usuario.direccion.ciudad` when `direccion` is missing crashes the entire process with a `TypeError`.",
            "comparison": "- **`||` vs. `??` with number `0` or string `\"\"`**: `0 || 10` returns `10`, while `0 ?? 10` retains `0`. Use `??` for numeric or boolean default values.\n- **Assume `[]` or `{}` are *falsy***: in JavaScript `Boolean([])` is `true`. To know if an array is empty check `arr.length === 0`.\n- **Abuse `?.` in undeclared root**: `noExiste?.prop` throws `ReferenceError` if the variable was not even declared; `?.` protects values ​​that exist as `null` or `undefined`.",
            "instructions": "Print, on one line separated by spaces, the result of `Boolean()` for `0`, `\"0\"`, `\"\"`, and `[]`.",
            "examples": {
              "js-u2-l2-example-1": {
                "explanation": "**Example 1 (`js-u2-l2-example-1`) — Practical difference between `||` and `??`**\nNote how `??` respects `0` and `false`, while `||` replaces them with the fallback.",
                "title": "Practical difference between `||` and `??`"
              },
              "js-u2-l2-example-2": {
                "explanation": "**Example 2 (`js-u2-l2-example-2`) — Optional chaining `?.` with backup `??` and `&&`**\nWe read optional risk-free data from `TypeError` and check two conditions with `&&`.",
                "title": "Optional chaining `?.` with `??` and `&&` backup"
              }
            },
            "exercises": {
              "js-u2-l2-ex1": {
                "title": "Identify truthy and falsy with `Boolean()`",
                "prompt": "Prints the result of `Boolean()` for `0`, `\"0\"`, `\"\"`, and `[]` on one line separated by spaces.",
                "hint": "A non-empty string like `\"0\"` and an empty array `[]` are always *truthy*."
              },
              "js-u2-l2-ex2": {
                "prompt": "You have `descuento = 0`, `nota = \"\"` and `cupon = null`. Assign the effective values ​​using `??` with backups `10`, `\"sin nota\"`, and `\"BIENVENIDA\"`, and print them separately by `\" | \"`.",
                "title": "Preserve `0` and `\"\"` with `??`",
                "hint": "`const descFinal = descuento ?? 10;` keeps `0` intact."
              },
              "js-u2-l2-ex3": {
                "prompt": "The line `const correo = cuenta.contacto.correo;` fails because `contacto` is `undefined`. Correct it by using `?.` and `??` to display `\"Sin correo\"` if it is missing.",
                "title": "Avoid `TypeError` in missing nested object",
                "hint": "Type `cuenta.contacto?.correo ?? \"Sin correo\"`."
              },
              "js-u2-l2-ex4": {
                "title": "Short Circuit and Backup Access Rule",
                "prompt": "Given `sesion = { activa: true, limites: { maxPeticiones: 0 }, rol: undefined }`: calculates `permitido = sesion.activa && (sesion.limites?.maxPeticiones ?? 5) === 0` and `rolFinal = sesion.rol ?? \"lector\"`. Print `${permitido} - ${rolFinal}`.",
                "hint": "Surround `(sesion.limites?.maxPeticiones ?? 5)` with parentheses before comparing `=== 0`."
              }
            }
          }
        },
        "Bucles clásicos y modernos (`for`, `while`, `for...of`, `break` y `continue`)": {
          "title": "Classic and modern loops: `for`, `while`, `for...of`, `break`, and `continue`",
          "content": {
            "theory": "Use a classic `for` loop when you need an index or explicit counter, and `while` when repetition depends on a condition. `for...of` visits iterable values directly. `break` exits a loop; `continue` skips the rest of the current iteration. Ensure loop state changes so a condition-driven loop eventually ends.",
            "context": "Processing batches of orders, searching for the first critical alarm in a sensor history, or calculating totals omitting canceled records requires repeating steps with clear boundaries and controlled outputs.",
            "comparison": "- **`while` infinite loop**: forgetting to update the counter or doing it in the opposite direction (`intentos++` when the condition is `intentos > 0`) blocks the program until the time limit expires.\n- ***off-by-one* error (`<=` vs `<`)**: Traversing an array of length `n` with `i <= arr.length` attempts to read `arr[n]`, which is `undefined`. For valid indexes use `i < arr.length` or prefer `for...of`.\n- **Use `for...in` in arrays**: `for...in` loops through enumerable keys as text (including extra properties), while `for...of` loops through values ​​in order.",
            "instructions": "Use a `for` loop from `1` through `5` inclusive to sum all the numbers into `total`, then print the result.",
            "examples": {
              "js-u2-l3-example-1": {
                "explanation": "**Example 1 (`js-u2-l3-example-1`) — `for...of` filtering and stopping with `continue` and `break`**\nWe skip invalid reads (`null`) and stop the search when `\"STOP\"` is detected.",
                "title": "`for...of` filtering and stopping with `continue` and `break`"
              },
              "js-u2-l3-example-2": {
                "explanation": "**Example 2 (`js-u2-l3-example-2`) — `for` classic and `while` with convergence**\nWe add multiples with `for` and count halving steps with `while`.",
                "title": "`for` classic and `while` with convergence"
              }
            },
            "exercises": {
              "js-u2-l3-ex1": {
                "title": "Sum accumulated with `for`",
                "prompt": "Use a `for` loop from `1` to `5` (inclusive) to add all the numbers in `total` and print the result.",
                "hint": "`for (let i = 1; i <= 5; i++) { total += i; }`."
              },
              "js-u2-l3-ex2": {
                "prompt": "Loop through `palabra = \"codenexus\"` with `for...of` and count how many vowels (`\"aeiou\".includes(letra)`) it contains. Print the total amount.",
                "title": "Count vowels with `for...of`",
                "hint": "In each iteration it checks `if (\"aeiou\".includes(letra)) vocales++;`."
              },
              "js-u2-l3-ex3": {
                "prompt": "This `while` wants to print the numbers from `1` to `5` skipping `3`, but if `n === 3` executes `continue` **before** incrementing `n`, being trapped infinitely. Fix order to avoid infinite loop and display `1 2 4 5` on one line.",
                "title": "Repair loop `while` without advance and `continue` wrong position",
                "hint": "Move `n++;` before `if (n === 3)` so the counter always advances before jumping."
              },
              "js-u2-l3-ex4": {
                "prompt": "Loop through `lotes = [10, -5, 25, 40, 15]` accumulating at `suma`: ignore negative numbers with `continue` and stop the loop with `break` as soon as `suma` is greater than or equal to `50` (after adding the element that reached the threshold). Print `${suma} en ${contados} lotes`.",
                "title": "Threshold finder with `break` and `continue`",
                "hint": "First check `if (lote < 0) continue;`, then add and count, and finally check `if (suma >= 50) break;`."
              }
            }
          }
        }
      },
      "exam": {
        "title": "U2 Evaluation",
        "description": "Unit exam 2",
        "theoryQuestions": {
          "js-u2-q1": {
            "options": [
              "`B`",
              "`BC`",
              "`BCD`",
              "`ABC`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "What does the following `switch` block print when a `break` is missing?"
          },
          "js-u2-q2": {
            "options": [
              "`0` and `5`",
              "`0` and `0`",
              "`5` and `5`",
              "`5` and `0`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "If `const stock = 0;`, what do `stock || 5` and `stock ?? 5` return respectively?"
          },
          "js-u2-q3": {
            "options": [
              "`\"false\"`",
              "`NaN`",
              "`\"\"`",
              "`0`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "Which of the following values evaluates to **truthy** in a `if`?"
          },
          "js-u2-q4": {
            "options": [
              "Lanza `TypeError`",
              "`undefined`",
              "`\"vacío\"`",
              "`null`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "What does `const obj = { a: null }; console.log(obj.a?.b ?? \"vacío\");` produce?"
          },
          "js-u2-q5": {
            "options": [
              "They both finish the loop completely.",
              "`continue` resets the counter to `0` and `break` pauses the loop.",
              "`continue` jumps to the next iteration (running the update) and `break` exits the loop immediately.",
              "`continue` only works on `while` and `break` only works on `switch`."
            ],
            "explanation": "Check the language rule.",
            "prompt": "What is the exact difference between `continue` and `break` within a `for` loop?"
          },
          "js-u2-q6": {
            "options": [
              "The indexes `\"0\"` and `\"1\"` as strings.",
              "The values `\"x\"` and `\"y\"` directly.",
              "Pairs `[0, \"x\"]` and `[1, \"y\"]`.",
              "The length of the arrangement."
            ],
            "explanation": "Check the language rule.",
            "prompt": "What does `for (const item of [\"x\", \"y\"])` loop through in each iteration?"
          }
        },
        "practicalTasks": {
          "js-u2-p1": {
            "prompt": "Given `codigo = \"W\"` and `silenciada = false`: use `switch` to map `\"E\"` → `\"Error\"`, `\"W\"` → `\"Advertencia\"`, `\"I\"` → `\"Info\"`, `default` → `\"Desconocida\"`. Then use a ternary over `silenciada` to print `\"[SILENCIADA] ...\"` or `\"[ACTIVA] ...\"`.",
            "title": "Alert classifier with `switch` and ternary",
            "hint": "Build the prefix with `const estado = silenciada ? \"SILENCIADA\" : \"ACTIVA\";`."
          },
          "js-u2-p2": {
            "title": "Secure Network Configuration Reader",
            "prompt": "You receive `cfg = { servidor: { puerto: 0, host: undefined } }`. Get `puerto` using `?.` and `??` backed by `3000`, and `host` backed by `\"localhost\"`. Calculates `listo = puerto >= 0 && Boolean(host)`. Print `${host}:${puerto} (${listo})`.",
            "hint": "`const puerto = cfg.servidor?.puerto ?? 3000;`."
          },
          "js-u2-p3": {
            "prompt": "Loop through `lecturas = [12, 0, -3, 18, 999, 20]` with `for...of`: skip `<= 0` values using `continue`, stop with `break` if you encounter `999` (end sentinel), and sum valid values. Print `Total válido: 30`.",
            "title": "Auditing reads with `for...of`",
            "hint": "Check `if (valor === 999) break;` before or after filtering `if (valor <= 0) continue;`."
          }
        }
      }
    },
    "funciones-y-closures": {
      "title": "Functions and scope",
      "description": "Define functions, accept parameters, return results, and understand lexical scope.",
      "lessons": {
        "Declaración, expresión y parámetros por defecto / rest (`...args`)": {
          "title": "Function declarations, expressions, default parameters, and rest parameters",
          "content": {
            "theory": "A function declaration is available throughout its scope through hoisting; a function expression is assigned to a value and follows that binding’s scope rules. Default parameters apply when an argument is omitted or `undefined`. A rest parameter (`...args`) gathers remaining arguments into an array and must appear last.",
            "context": "A billing service needs to calculate totals for both two items and ten, applying a predetermined tax rate when the customer does not specify a special region.",
            "comparison": "- **Print inside function instead of returning**: A function that only does `console.log()` returns `undefined` and cannot be reused in subsequent calculations (`doble(3) + 1` would produce `NaN`).\n- **Place code after `return`**: `return` immediately ends the execution of the function; any line below it in that same block is unreachable.\n- **Put the rest parameter before the end**: `function f(...inicio, ultimo)` throws `SyntaxError: Rest parameter must be last formal parameter`.",
            "instructions": "Define `areaRectangulo(ancho, alto)` to return `ancho * alto`. Call it with `6` and `4`, then print the result in the console.",
            "examples": {
              "js-u3-l1-example-1": {
                "title": "Default declaration, expression and parameter",
                "explanation": "**Example 1 (`js-u3-l1-example-1`) — Default declaration, expression and parameter**\nWe compare a function declared with a default value against a function expression that consumes its return."
              },
              "js-u3-l1-example-2": {
                "explanation": "**Example 2 (`js-u3-l1-example-2`) — Rest parameter (`...valores`) for moving average**\nWe group any number of ratings into a real array and loop through their values.",
                "title": "Rest parameter (`...valores`) for moving average"
              }
            },
            "exercises": {
              "js-u3-l1-ex1": {
                "prompt": "Defines the function `areaRectangulo(ancho, alto)` that returns `ancho * alto`. Call it with `6` and `4` and show the result in the console.",
                "title": "Rectangle function with `return`",
                "hint": "Type `function areaRectangulo(ancho, alto) { return ancho * alto; }` and then `console.log(areaRectangulo(6, 4));`."
              },
              "js-u3-l1-ex2": {
                "title": "Function expression with default parameter",
                "prompt": "Create the function expression `const crearTicket = function (titulo, prioridad = \"normal\") { ... }` that returns `\"[prioridad] titulo\"`. Prints `crearTicket(\"Revisar logs\")` and `crearTicket(\"Caída API\", \"alta\")` on separate lines.",
                "hint": "`return \\`[${priority}] ${title}\\`;`."
              },
              "js-u3-l1-ex3": {
                "title": "Fix missing return and misplaced rest parameter",
                "prompt": "The code intends to match a prefix with any number of tags using `...etiquetas`, but has the rest parameter at the beginning and forgets to return the final text. Correct it to display `DEV: js, node, api`.",
                "hint": "Change the signature to `function etiquetar(prefijo, ...etiquetas)` and add `return resultado;`."
              },
              "js-u3-l1-ex4": {
                "title": "Order calculator with shipping and rest",
                "prompt": "Implements `totalPedido(envio = 5, ...precios)` that sums all `precios` and adds `envio` to them (if there are no prices, returns `0` without charging shipping). Prints `totalPedido(0, 20, 30)` and `totalPedido(undefined, 15, 10)` on two lines.",
                "hint": "if `precios.length === 0`, return `0`; if not, accumulate with `for (const p of precios)` and return `suma + envio`."
              }
            }
          }
        },
        "Arrow functions y retorno implícito": {
          "title": "Arrow functions and implicit returns",
          "content": {
            "theory": "Arrow functions provide concise function expressions. A single-expression body without braces returns that expression implicitly; a body in braces needs an explicit `return`. Parenthesize an object literal to return it implicitly. Arrow functions do not create their own `this`.",
            "context": "In data transformations, filters, or short event handlers, arrow functions eliminate repetitive code (`function` and `return`) by making the intent of each transformation obvious.",
            "comparison": "- **Keys without `return`**: `const doble = n => { n * 2; };` returns `undefined`. Remove keys (`n => n * 2`) or add `return`.\n- **Return object without parentheses**: `const crear = id => { id: id };` does not return an object (`id:` is interpreted as a statement label); type `id => ({ id })`.\n- **Use arrow function as a method that reads `this`**: in an object literal, `presentar: () => this.nombre` does not point to the object but to the external lexical scope.",
            "instructions": "Declare `aSegundos` as an arrow function without braces that converts minutes to seconds (`minutos * 60`). Print `aSegundos(4)`.",
            "examples": {
              "js-u3-l2-example-1": {
                "title": "Implicit return vs body with braces",
                "explanation": "**Example 1 (`js-u3-l2-example-1`) — Implicit return vs body with braces**\nNotice how both forms produce a result when the body with braces includes `return`."
              },
              "js-u3-l2-example-2": {
                "title": "Return an object literal implicitly",
                "explanation": "**Example 2 (`js-u3-l2-example-2`) — Returning an object literal implicitly**\nThe parentheses around `{ ... }` allow clean objects to be constructed in one line."
              }
            },
            "exercises": {
              "js-u3-l2-ex1": {
                "title": "Converter to seconds with implicit return",
                "prompt": "Declare `const aSegundos = ...` as a curly brace-less arrow function that converts `minutos` to seconds (`minutos * 60`). Print `aSegundos(4)`.",
                "hint": "`const aSegundos = minutos => minutos * 60;`."
              },
              "js-u3-l2-ex2": {
                "title": "Arrow function with multiple parameters and conditional body",
                "prompt": "Write the arrow function `calcularEnvio = (total, vip = false) => { ... }` that returns `0` if `vip` is `true` or `total >= 100`, and `8` otherwise. Prints `calcularEnvio(40, true)` and `calcularEnvio(40)` separated by space.",
                "hint": "Inside `{ ... }`, use `if (vip || total >= 100) return 0; return 8;`."
              },
              "js-u3-l2-ex3": {
                "title": "Fix return of object literal and empty braces",
                "prompt": "`crearUsuario` returns `undefined` and `duplicar` also returns `undefined` due to syntax errors in arrow functions. Correct them to print `Ada: 20`.",
                "hint": "Remove the braces in `duplicar` (`n => n * 2`) and wrap the `crearUsuario` object in `({ nombre, puntos })` parentheses."
              },
              "js-u3-l2-ex4": {
                "title": "Summary factory with combined arrows",
                "prompt": "Create `const crearItem = (nombre, precio) => ({ nombre, subtotal: precio * 2 });` and `const formatear = item => \\`${item.name} -> $${item.subtotal}\\`;`. Print the result of formatting `crearItem(\"Cable\", 7)`.",
                "hint": "Call `console.log(formatear(crearItem(\"Cable\", 7)));`."
              }
            }
          }
        },
        "Alcance léxico y closures": {
          "title": "Lexical scope and closures",
          "content": {
            "theory": "JavaScript resolves a name from the current lexical scope outward through its enclosing scopes. A closure is a function together with access to the variables in scope where it was created, so it can retain private state after the outer function returns. `let` creates a new block-scoped binding on each loop iteration.",
            "context": "User request counters, incremental ID generators, functions configured with discount rates or try limiters need to remember their own private state without exposing variables that can be manipulated from outside.",
            "comparison": "- **Believing two instances share the same closure**: Calling a factory (`const c1 = crear(); const c2 = crear();`) twice creates two separate memory boxes.\n- **Use `var` in loops that create callbacks**: `for (var i = 0; i < 3; i++) fns.push(() => i)` causes all functions to print `3`; using `let i` solves the problem by creating one lexical link per turn.\n- **Expose accidental mutation**: if you directly return an internal array or object without protecting it, the external one can alter it by skipping the closure.",
            "instructions": "Implement `crearEtiquetador(modulo)` to return an arrow function that formats `[module] message`. Create `logAuth` for `AUTH` and print `logAuth(\"Inicio\")`.",
            "examples": {
              "js-u3-l3-example-1": {
                "title": "Factory of independent multipliers and counters",
                "explanation": "**Example 1 (`js-u3-l3-example-1`) — Independent multiplier and counter factory**\nWe show how the configuration parameter and a local variable survive in the closure."
              },
              "js-u3-l3-example-2": {
                "explanation": "**Example 2 (`js-u3-l3-example-2`) — Lexical scope per iteration with `let`**\nEach function stored in the array remembers the exact index of its iteration.",
                "title": "Lexical scope per iteration with `let`"
              }
            },
            "exercises": {
              "js-u3-l3-ex1": {
                "title": "Lexical prefix factory",
                "prompt": "Implements `crearEtiquetador(modulo)` that returns an arrow function `mensaje => \\`[${module}] ${message}\\``. Create `const logAuth = crearEtiquetador(\"AUTH\");` and print `logAuth(\"Inicio\")`.",
                "hint": "`function crearEtiquetador(modulo) { return mensaje => \\`[${module}] ${message}\\`; }`."
              },
              "js-u3-l3-ex2": {
                "title": "Private consecutive folio generator",
                "prompt": "Create `crearGeneradorId(prefijo)` with an internal counter starting at `0`. Each call to the returned function increments the counter by `1` and returns `${prefijo}-${contador}`. Create `const gen = crearGeneradorId(\"ORD\");` and print three calls separated by space.",
                "hint": "Declare `let contador = 0;` inside `crearGeneradorId` and inside the returned function do `contador += 1; return \\`${prefix}-${counter}\\`;`."
              },
              "js-u3-l3-ex3": {
                "title": "Fix the classic loop closure trap",
                "prompt": "This snippet prints `3 3 3` because `var` shares the same variable `i` among all callbacks. Correct it by changing the minimum necessary for it to print `0 1 2`.",
                "hint": "Replace `var i` with `let i` to create a new link on each iteration."
              },
              "js-u3-l3-ex4": {
                "title": "Wallet with private balance and withdrawal limit",
                "prompt": "Implements `crearCuenta(saldoInicial)` that returns an object with two methods: `depositar(monto)` (adds to the balance and returns it) and `retirar(monto)` (if `monto <= saldo`, subtracts and returns the new balance; if not enough, returns `\"Fondos insuficientes\"` unchanged `saldo`). Runs `depositar(50)`, `retirar(30)`, and `retirar(200)` on an account starting at `100` and prints the three results separated by `\" | \"`.",
                "hint": "Declares `let saldo = saldoInicial;` and returns `{ depositar(monto) { ... }, retirar(monto) { ... } }`."
              }
            }
          }
        },
        "Callbacks y funciones de orden superior": {
          "title": "Callbacks and higher-order functions",
          "content": {
            "theory": "A callback is a function passed to another function to be called later or used as part of its work. A higher-order function accepts a function, returns one, or both. Pass the callback itself rather than invoking it early; use composition to connect small operations.",
            "context": "Modern JavaScript APIs—from `.map()` and `.filter()` to server middlewares or form validators—work by passing functions as arguments to separate the control structure from specific behavior.",
            "comparison": "- **Invoke callback by passing it**: Typing `ejecutar(saludar())` instead of `ejecutar(saludar)` executes `saludar` immediately and passes its return value (for example `undefined`) instead of the function itself.\n- **Forget to pass the argument to the callback inside the HOF**: defining `function transformar(valor, fn) { return fn(); }` ignores `valor`; you must invoke `fn(valor)`.\n- **Confuse order in composition `f(g(x))`**: `g` is executed first (inside) and `f` receives the result of `g` (outside).",
            "instructions": "Implement `aplicar(valor, operacion)` so it returns `operacion(valor)`. Pass `7` and an arrow function that adds `3`, then print the result.",
            "examples": {
              "js-u3-l4-example-1": {
                "title": "Higher order function that receives a callback",
                "explanation": "**Example 1 (`js-u3-l4-example-1`) — Higher order function that receives a callback**\nWe separate the transformation path from the specific criteria sent by the caller."
              },
              "js-u3-l4-example-2": {
                "title": "HOF returning a composite function",
                "explanation": "**Example 2 (`js-u3-l4-example-2`) — HOF returning a composite function**\n`componer` joins two pure transformations into a new reusable function."
              }
            },
            "exercises": {
              "js-u3-l4-ex1": {
                "title": "Apply an operation with callback",
                "prompt": "Implements `aplicar(valor, operacion)` to return `operacion(valor)`. Pass it `7` and an arrow function that adds `3`, and prints the result.",
                "hint": "`function aplicar(valor, operacion) { return operacion(valor); }`."
              },
              "js-u3-l4-ex2": {
                "title": "Manual filter with callback predicate",
                "prompt": "Implements `filtrarManual(lista, cumple)` that returns a new array with only the elements for which `cumple(elemento)` returns `true`. Use it with `[3, 8, 12, 5]` and the predicate `n => n >= 8`, and print the values ​​joined by `\", \"`.",
                "hint": "Create `const salida = [];` and inside the loop write `if (cumple(item)) salida.push(item);`."
              },
              "js-u3-l4-ex3": {
                "title": "Fix callback invoked in advance",
                "prompt": "The code throws `TypeError: fn is not a function` because `cuadrado()` was executed when passed as an argument and `ejecutarDosVeces` ignored `valor`. Fix both bugs to print `81`.",
                "hint": "Passes `cuadrado` without parentheses and calls `fn(valor)` in `const primero`."
              },
              "js-u3-l4-ex4": {
                "title": "Three-Step Pipe Composer",
                "prompt": "Implements `tuberia(...pasos)` that returns a function `valorInicial => ...` responsible for applying each function of `pasos` in order from left to right on the previous result. Use it with `n => n + 2`, `n => n * 3` and `n => \\`Total: ${n}\\`` passing `4`, and print the result.",
                "hint": "Returns `valor => { let actual = valor; for (const paso of pasos) actual = paso(actual); return actual; }`."
              }
            }
          }
        }
      },
      "exam": {
        "title": "U3 Evaluation",
        "description": "Unit exam 3",
        "theoryQuestions": {
          "js-u3-q1": {
            "options": [
              "`\"invitado\"`",
              "`null`",
              "`undefined`",
              "Lanza `TypeError`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "What does `saludar(null)` print if the signature is `function saludar(nombre = \"invitado\") { return nombre; }`?"
          },
          "js-u3-q2": {
            "options": [
              "It must always be the last parameter of the function.",
              "It can only be used in arrow functions without braces.",
              "Returns an object literal with numeric keys instead of an array.",
              "Requiere declarar `arguments` manualmente."
            ],
            "explanation": "Check the language rule.",
            "prompt": "What syntax rule is required when using a *rest* parameter (`...args`)?"
          },
          "js-u3-q3": {
            "prompt": "What is the correct way to return an object literal with implicit return in an arrow function?",
            "options": [
              "`id => { id: id }`",
              "`id => return { id }`",
              "`id => ({ id })`",
              "`id -> ({ id })`"
            ],
            "explanation": "Check the language rule."
          },
          "js-u3-q4": {
            "prompt": "What output does this code produce with two independent instances?",
            "options": [
              "`1 2 3`",
              "`0 1 10`",
              "`1 1 11`",
              "`1 2 11`"
            ],
            "explanation": "Check the language rule."
          },
          "js-u3-q5": {
            "options": [
              "`ejecutar(doble())`",
              "`ejecutar(doble)`",
              "`ejecutar(\"doble\")`",
              "`ejecutar(&doble)`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "If you have `function ejecutar(fn) { return fn(5); }`, how should you pass the `doble` function?"
          },
          "js-u3-q6": {
            "options": [
              "Because `let` creates a separate block binding on each iteration of the loop.",
              "Because `let` freezes the value to prevent the loop from adding `1`.",
              "Because `let` turns the callback into a synchronous function.",
              "Because `var` doesn't work inside functions."
            ],
            "explanation": "Check the language rule.",
            "prompt": "Why does using `let` instead of `var` inside a `for` loop solve the failure of closures in callbacks?"
          }
        },
        "practicalTasks": {
          "js-u3-p1": {
            "title": "Variadic function with default parameter and rest",
            "prompt": "Defines `resumen(moneda = \"USD\", ...montos)` to sum all `montos` and return `${total} ${moneda}`. Prints `resumen(\"EUR\", 12, 8)` and `resumen(undefined, 5, 10)` on two lines.",
            "hint": "Initializes `let total = 0;`, adds with `for (const m of montos)` and returns `` `${total} ${moneda}` ``."
          },
          "js-u3-p2": {
            "title": "Attempt limiter with closure",
            "prompt": "Create `crearLimitador(maxIntentos)` that holds `usados = 0` in a closure and returns a function `() => ...`: each call increments `usados` while `usados <= maxIntentos` and returns `\"OK 1\"`, `\"OK 2\"`, etc.; once `maxIntentos` is passed, it returns `\"Bloqueado\"`. With `maxIntentos = 2`, print 3 calls in a row separated by `\" | \"`.",
            "hint": "If `usados < maxIntentos`, increment `usados++` and return `` `OK ${usados}` ``; if not, return `\"Bloqueado\"`."
          },
          "js-u3-p3": {
            "title": "Composition of arrow functions with object",
            "prompt": "Type `const aplicarImpuesto = (monto, tasa) => monto * (1 + tasa);` and `const empaquetar = (id, total) => ({ id, total });`. Use both to print `A1 -> 120` after calling `aplicarImpuesto(100, 0.2)` within `empaquetar(\"A1\", ...)`.",
            "hint": "`const res = empaquetar(\"A1\", aplicarImpuesto(100, 0.2)); console.log(\\`${res.id} -> ${res.total}\\`);`."
          }
        }
      }
    },
    "arreglos-funcionales": {
      "title": "Arrays and collections",
      "description": "Iterate over, transform, filter, and summarize collections with array methods.",
      "lessons": {
        "Arreglos básicos, inmutabilidad práctica y copias superficiales": {
          "title": "Arrays, practical immutability, and shallow copies",
          "content": {
            "theory": "Arrays are mutable, but copying before an update can keep the original unchanged. Spread syntax creates a shallow copy: nested objects are still shared references. `.at()` reads an item by position and supports negative indexes; `.slice()` returns a shallow copy without changing the source, while `.splice()` mutates it.",
            "context": "When two views or rules share a list of tasks or cart items, directly mutating the received array generates difficult-to-track side effects; copy-first keeps the original state predictable.",
            "comparison": "- **Confuse `.slice()` with `.splice()`**: `.slice()` **does not mutate** and returns a slice; `.splice()` **does mutate** the original array and returns the removed elements.\n- **Allocate `const b = a` believing it is a copy**: `b` and `a` point to the same array in memory; doing `b.push(9)` also changes `a`. Use `[...a]`.\n- **Read `arr[-1]` directly**: `[-1]` square brackets look for the literal property `\"-1\"` (`undefined`); use `arr.at(-1)`.",
            "instructions": "Given `versiones = [\"v1\", \"v2\", \"v3\", \"v4\"]`, print the first and last items (using `.at(-1)`) separated by `\" -> \"`.",
            "examples": {
              "js-u4-l1-example-1": {
                "explanation": "**Example 1 (`js-u4-l1-example-1`) — Read with `.at()` and copy unmutated with spread**\nWe add an element in a copy and check that the original array retains its length.",
                "title": "Read with `.at()` and unmutated copy with spread"
              },
              "js-u4-l1-example-2": {
                "explanation": "**Example 2 (`js-u4-l1-example-2`) — `.slice()` non-destructive vs. update by index**\nWe extract a window of elements without altering the source array.",
                "title": "`.slice()` non-destructive vs update by index"
              }
            },
            "exercises": {
              "js-u4-l1-ex1": {
                "prompt": "Given `versiones = [\"v1\", \"v2\", \"v3\", \"v4\"]`, print the first and last elements (using `.at(-1)`) separated by `\" -> \"`.",
                "hint": "`console.log(`${versions[0]} -> ${versions.at(-1)}`);`.",
                "title": "Query extremes with `.at()`"
              },
              "js-u4-l1-ex2": {
                "title": "Add elements without mutating the original",
                "prompt": "Create `function agregarPaso(lista, paso)` that returns a **new** array with `paso` at the end without modifying `lista`. Try it with `const inicial = [\"abrir\", \"leer\"];`, save the return to `completa`, and print `inicial.length` and `completa.join(\"-\")` on two lines.",
                "hint": "`return [...lista, paso];`."
              },
              "js-u4-l1-ex3": {
                "prompt": "The code tries to get the two core elements in `resumen` without damaging `dias`, but ended up modifying `dias`. Correct this by using `.slice()` to print `mar,mie` and `5`.",
                "hint": "Use `const resumen = dias.slice(1, 3);` directly over `dias` (remember that the second argument of `.slice` is the unique final index).",
                "title": "Fix accidental mutation by reference and `.splice()`"
              },
              "js-u4-l1-ex4": {
                "title": "Delete by index immutably",
                "prompt": "Implements `quitarIndice(arr, idx)` that returns a new array without the element in `idx`, combining `arr.slice(0, idx)` and `arr.slice(idx + 1)` with spread. Try it by removing index `1` from `[\"uno\", \"dos\", \"tres\", \"cuatro\"]` and printing both the original and new array separated by `\" | \"`.",
                "hint": "`return [...arr.slice(0, idx), ...arr.slice(idx + 1)];`."
              }
            }
          }
        },
        "Transformación y filtrado: `map()` y `filter()` en pipelines limpios": {
          "title": "Transforming and filtering with clean `map()` and `filter()` pipelines",
          "content": {
            "theory": "`map()` returns a new array containing the result of applying a callback to every item. `filter()` returns the items whose callback result is truthy. Chaining them creates a readable pipeline; keep callbacks pure when the goal is to transform data without changing the original array.",
            "context": "When processing user lists, invoices, or catalog products, you almost always need to first discard inactive records (`.filter()`) and then project only the field or calculation that the interface or report needs (`.map()`).",
            "comparison": "- **Use `.map()` expecting to filter items**: If you forget a `return` in a branch within `.map()`, you will get `[2, undefined, 6]` instead of removing items; use `.filter()` to discard.\n- **Use `.forEach()` when searching for a new array**: `.forEach()` always returns `undefined`; if you need a transformed array, use `.map()`.\n- **Forget `return` inside braces `{ ... }`**: `arr.map(x => { x * 2 })` generates an array full of `undefined`.",
            "instructions": "Given `precios = [10, 20, 50]`, use `.map()` to multiply each value by `1.1` (use `Math.round(p * 1.1)` for exact integers), then print the values joined by `\"-\"`.",
            "examples": {
              "js-u4-l2-example-1": {
                "explanation": "**Example 1 (`js-u4-l2-example-1`) — Pure transformation with `.map()` using element and index**\nWe dynamically number a list of steps using the second parameter of the callback.",
                "title": "Pure transformation with `.map()` using element and index"
              },
              "js-u4-l2-example-2": {
                "explanation": "**Example 2 (`js-u4-l2-example-2`) — Pipeline `.filter()` followed by `.map()`**\nWe filter paid orders and calculate their total with shipping before formatting them.",
                "title": "Pipeline `.filter()` followed by `.map()`"
              }
            },
            "exercises": {
              "js-u4-l2-ex1": {
                "prompt": "Given `precios = [10, 20, 50]`, use `.map()` to multiply them by `1.1` (i.e. `Math.round(p * 1.1)` for exact integers) and print the values joined by `\"-\"`.",
                "title": "Apply VAT with `.map()`",
                "hint": "`const conIva = precios.map(p => Math.round(p * 1.1));`."
              },
              "js-u4-l2-ex2": {
                "prompt": "Filters `servidores` to keep only those where `activo === true` and `cpu >= 80`. Prints how many servers meet that condition (`.length`).",
                "title": "Select critical alerts with `.filter()`",
                "hint": "`servidores.filter(s => s.activo && s.cpu >= 80).length`."
              },
              "js-u4-l2-ex3": {
                "prompt": "The code was intended to take only words of 4 or more letters and convert them to uppercase, but it prints empty commas for the `undefined`. Refactor using `.filter()` and `.map()` to obtain `NODE,RUST`.",
                "title": "Fix `.map()` leaving `undefined` instead of filtering",
                "hint": "First `langs.filter(l => l.length >= 4)` and chain `.map(l => l.toUpperCase())`."
              },
              "js-u4-l2-ex4": {
                "title": "Pipeline of clean and approved names",
                "prompt": "Given `alumnos`, filter out those with `nota >= 70` and transform each one into a string with the clean name (`.trim()`) followed by its note in parentheses, for example `\"Ana (85)\"`. Print the results separated by `\" | \"`.",
                "hint": "`.filter(a => a.nota >= 70).map(a => \\`${a.name.trim()} (${a.note})\\`)`."
              }
            }
          }
        },
        "Búsqueda y validación: `find()`, `findIndex()`, `some()`, `every()` e `includes()`": {
          "title": "Searching and validation with `find()`, `findIndex()`, `some()`, `every()`, and `includes()`",
          "content": {
            "theory": "`find()` returns the first matching item or `undefined`; `findIndex()` returns its index or `-1`. `some()` checks whether at least one item matches, and `every()` checks whether all items match. `includes()` tests whether an array contains a value. Handle the missing-result cases explicitly before reading a result.",
            "context": "Before processing a shipment you need to validate if **all** products are in stock (`.every()`), if **any** items require refrigeration (`.some()`), locate the first applicable coupon (`.find()`) or check if a role is on the allowed list (`.includes()`).",
            "comparison": "- **Use `.filter(p)[0]` instead of `.find(p)`**: `.filter()` loops through the entire array unnecessarily, while `.find()` stops at the first match.\n- **Forgetting that `.find()` can return `undefined`**: direct access to `usuario.find(...).nombre` throws `TypeError` if there is no match; combine it with `?.` and `??`.\n- **Treat `-1` from `.findIndex()` as *falsy***: in JavaScript `-1` is **truthy**. Always validate `idx !== -1` (or `idx >= 0`), never `if (idx)`.",
            "instructions": "Given `permitidos = [\"GET\", \"POST\"]` and `tiempos = [12, 18, 25]`, print whether `\"POST\"` is in `permitidos` and whether every time is below `30`, separated by a space.",
            "examples": {
              "js-u4-l3-example-1": {
                "explanation": "**Example 1 (`js-u4-l3-example-1`) — Safe Search with `.find()`, `?.` and `.findIndex()`**\nWe search for an existing element and an absent element by safely handling `undefined` and `-1`.",
                "title": "Safe search with `.find()`, `?.` and `.findIndex()`"
              },
              "js-u4-l3-example-2": {
                "explanation": "**Example 2 (`js-u4-l3-example-2`) — Collective validation with `.some()`, `.every()` and `.includes()`**\nWe check permissions and cart rules with direct boolean responses.",
                "title": "Collective validation with `.some()`, `.every()` and `.includes()`"
              }
            },
            "exercises": {
              "js-u4-l3-ex1": {
                "title": "Verify membership and everything positive",
                "prompt": "Given `permitidos = [\"GET\", \"POST\"]` and `tiempos = [12, 18, 25]`, print if `\"POST\"` is in `permitidos` and if all `tiempos` are less than `30` (separated by space).",
                "hint": "`console.log(permitidos.includes(\"POST\"), tiempos.every(t => t < 30));`."
              },
              "js-u4-l3-ex2": {
                "prompt": "In `registros`, check with `.some()` if there is any element with `nivel === \"ERROR\"`, and obtain with `.find()` the field `mensaje` of that first error. Print `${hayError}: ${primerMensaje}`.",
                "hint": "`const hayError = registros.some(r => r.nivel === \"ERROR\");` and `const primer = registros.find(r => r.nivel === \"ERROR\");`.",
                "title": "Locate first error with `.find()` and alert with `.some()`"
              },
              "js-u4-l3-ex3": {
                "prompt": "The code fails because it treats `-1` as false (`if (!idx)` is `false` when `idx === -1`) and reads `.precio` over `undefined`. Correct it by using `idx === -1` and `?.` + `??` to print `Sin índice | 0`.",
                "title": "Fix validation of `-1` and `undefined` on failed lookups",
                "hint": "Change the condition to `idx !== -1` (or `idx >= 0`) and use `catalogo.find(...)?.precio ?? 0`."
              },
              "js-u4-l3-ex4": {
                "title": "Comprehensive production batch validator",
                "prompt": "For `lote` and `estadosValidos = [\"ok\", \"revisar\"]`: check with `.every()` if they all have `estado` within `estadosValidos` (`.includes()`), with `.some()` if any require `\"revisar\"`, and with `.findIndex()` the position of the first in `\"revisar\"`. Print `Válidos: true | Revisar: true (idx 1)`.",
                "hint": "`lote.every(item => estadosValidos.includes(item.estado))` combines `.every()` and `.includes()`."
              }
            }
          }
        },
        "Reducción y aplanamiento: `reduce()`, `flat()`, `flatMap()` y ordenamiento seguro": {
          "title": "Reducing, flattening, and sorting safely with `reduce()`, `flat()`, and `flatMap()`",
          "content": {
            "theory": "`reduce()` folds an array into one accumulated value; provide an initial accumulator to make empty-array behavior explicit. `flat()` flattens nested arrays, and `flatMap()` maps each item and flattens one level. `sort()` mutates its input, so use a copy or `toSorted()` when the original order must be preserved; provide a numeric comparator for numbers.",
            "context": "Generate the total for an invoice, count how many times each tag appears, gather all tags from multiple items into a single list, and present a ranking of scores without altering the original order of entry.",
            "comparison": "- **Forget `return` in `.reduce()`**: if in one iteration you do not return the accumulator, in the next round `acc` is equal to `undefined` and produces `NaN` or `TypeError`.\n- **Use `.sort()` without comparator in numbers**: `[100, 20, 3].sort()` sorts alphabetically as `[100, 20, 3]`. Pass `(a, b) => a - b` for ascending or `(a, b) => b - a` for descending.\n- **Call `.sort()` directly on a shared input**: mutates the original array; prefers `.toSorted(...)`.",
            "instructions": "Given `minutos = [12, 18, 25, 5]`, use `.reduce()` with an initial value of `0` to calculate and print the total.",
            "examples": {
              "js-u4-l4-example-1": {
                "explanation": "**Example 1 (`js-u4-l4-example-1`) — `.reduce()` numeric and grouping on object**\nWe calculate a weighted total and count frequencies in a single pass each.",
                "title": "`.reduce()` numeric and grouping on object"
              },
              "js-u4-l4-example-2": {
                "explanation": "**Example 2 (`js-u4-l4-example-2`) — `.flatMap()` and `.toSorted()` immutable**\nWe flatten labels from multiple courses and sort scores without mutating the original array.",
                "title": "`.flatMap()` and `.toSorted()` immutable"
              }
            },
            "exercises": {
              "js-u4-l4-ex1": {
                "title": "Add total duration with `.reduce()`",
                "prompt": "Given `minutos = [12, 18, 25, 5]`, use `.reduce()` with initial value `0` to calculate the total sum and print it.",
                "hint": "`const total = minutos.reduce((acc, m) => acc + m, 0);`."
              },
              "js-u4-l4-ex2": {
                "prompt": "You have an array of items, each with `etiquetas`. Use `.flatMap()` to get a single flat list of all labels and print them joined by `\" | \"`.",
                "title": "Flatten labels with `.flatMap()`",
                "hint": "`articulos.flatMap(a => a.etiquetas).join(\" | \")`."
              },
              "js-u4-l4-ex3": {
                "prompt": "The code prints `100,25,8` in both arrays because `.sort()` sorts alphabetically and mutates `tiempos`. Correct this by using `.toSorted()` with ascending numeric comparator to display `Original: 25,8,100 | Ordenado: 8,25,100`.",
                "title": "Fix `.sort()` lexicographic and input mutation",
                "hint": "Change `.sort()` to `.toSorted((a, b) => a - b)`."
              },
              "js-u4-l4-ex4": {
                "title": "Statistical summary of scores",
                "prompt": "You have `rondas = [[10, 40], [5, 25]]`. Flatten the rounds with `.flat()`, order them from largest to smallest without mutating using `.toSorted((a, b) => b - a)`, and sum them all with `.reduce()`. Print `Top: 40 | Suma: 80`.",
                "hint": "`const planas = rondas.flat(); const desc = planas.toSorted((a, b) => b - a); const suma = planas.reduce((acc, n) => acc + n, 0);`."
              }
            }
          }
        }
      },
      "exam": {
        "title": "U4 Evaluation",
        "description": "Unit 4 exam",
        "theoryQuestions": {
          "js-u4-q1": {
            "options": [
              "`lista.splice(1, 2)`",
              "`lista.sort()`",
              "`lista.slice(1, 3)`",
              "`lista.push(\"nuevo\")`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "Which of these operations **does not mutate** the `lista` array?"
          },
          "js-u4-q2": {
            "options": [
              "Returns `[20, 30]`.",
              "Returns `[undefined, 20, 30]` because `.map()` always keeps the same length.",
              "Lanza `TypeError`.",
              "Returns `[1, 20, 30]`."
            ],
            "explanation": "Check the language rule.",
            "prompt": "What happens if you run `[1, 2, 3].map(n => { if (n > 1) return n * 10; })`?"
          },
          "js-u4-q3": {
            "options": [
              "`null` and `0`",
              "`false` and `-1`",
              "`undefined` and `-1`",
              "`[]` and `undefined`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "What do `.find()` and `.findIndex()` respectively return when no elements satisfy the predicate?"
          },
          "js-u4-q4": {
            "options": [
              "`false` and `true`",
              "`true` and `true`",
              "`false` and `false`",
              "`true` and `false`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "In `[4, 8, 12]`, what do `arr.every(n => n > 5)` and `arr.some(n => n > 10)` produce?"
          },
          "js-u4-q5": {
            "options": [
              "Indicates the index from which to start counting.",
              "Defines the maximum number of iterations.",
              "Sets the initial value of the accumulator and prevents errors if the array is empty.",
              "Tidy up the arrangement before reducing it."
            ],
            "explanation": "Check the language rule.",
            "prompt": "What is the second argument of `arr.reduce(fn, valorInicial)` for?"
          },
          "js-u4-q6": {
            "options": [
              "`[2, 10, 30]` mutating the original.",
              "`[30, 10, 2]` in a new array without mutating the original.",
              "`[30, 2, 10]` in a new array.",
              "`[\"30\", \"2\", \"10\"]`."
            ],
            "explanation": "Check the language rule.",
            "prompt": "What result does `[10, 2, 30].toSorted((a, b) => b - a)` produce?"
          }
        },
        "practicalTasks": {
          "js-u4-p1": {
            "prompt": "Given `movimientos`, filter those from `tipo === \"venta\"`, obtain their discounted amounts (`monto - 5`) using `.map()`, and sum them with `.reduce()`. Print `Ingreso neto: 95`.",
            "title": "Billing pipeline with `.filter()`, `.map()` and `.reduce()`",
            "hint": "`.filter(m => m.tipo === \"venta\").map(m => m.monto - 5).reduce((acc, n) => acc + n, 0)`."
          },
          "js-u4-p2": {
            "title": "Validation and catalog search",
            "prompt": "In `items`, check with `.every()` if everyone has `precio > 0`, search with `.find()` for the item with `sku === \"B2\"`, and display `${todosPositivos} | ${encontrado?.nombre ?? \"N/A\"}`.",
            "hint": "`const encontrado = items.find(i => i.sku === \"B2\");`."
          },
          "js-u4-p3": {
            "title": "Immutable ranking of nested scores",
            "prompt": "You receive `salas = [[12, 45], [8, 30]]`. Flatten with `.flat()`, sort from smallest to largest without mutating using `.toSorted((a, b) => a - b)`, and extract the maximum with `.at(-1)`. Print `Lista: 8,12,30,45 | Máximo: 45`.",
            "hint": "`const ordenadas = salas.flat().toSorted((a, b) => a - b);`."
          }
        }
      }
    },
    "objetos-y-colecciones": {
      "title": "Objects and properties",
      "description": "Group related data and behavior with objects, methods, destructuring, and spread syntax.",
      "lessons": {
        "Objetos literales, propiedades calculadas, `Object.keys`/`values`/`entries` y `Object.fromEntries`": {
          "title": "Object literals, computed properties, and object entry utilities",
          "content": {
            "theory": "Object literals group related properties. Shorthand properties reuse a variable’s name; computed property names use brackets to evaluate a key. `Object.keys`, `Object.values`, and `Object.entries` return an object’s keys, values, and key-value pairs. `Object.fromEntries` converts pairs back into an object.",
            "context": "Responses from APIs, application configurations, and price dictionaries arrive as JSON objects. You often need to filter out null keys, transform all prices in a catalog, or construct properties whose name comes in a variable.",
            "comparison": "- **Use period with a key variable**: `obj.campo` literally searches for the `\"campo\"` property, not the value stored within the `campo` variable. Use `obj[campo]`.\n- **Forget square brackets when creating a dynamic property**: `{ clave: 1 }` creates the literal key `\"clave\"`, while `{ [clave]: 1 }` evaluates the variable `clave`.\n- **Try to call `obj.map(...)`**: Flat objects do not inherit from `Array.prototype`; convert them first with `Object.entries(obj).map(...)` and rebuild them with `Object.fromEntries(...)`.",
            "instructions": "With `id = 42` and `campo = \"nivel\"`, create `ficha` using shorthand for `id` and a computed `[campo]` property set to `\"avanzado\"`. Print `${ficha.id}: ${ficha.nivel}`.",
            "examples": {
              "js-u5-l1-example-1": {
                "title": "Shorthand, calculated property and dynamic reading",
                "explanation": "**Example 1 (`js-u5-l1-example-1`) — Shorthand, calculated property and dynamic reading**\nWe construct an object by combining fixed, abbreviated and calculated properties."
              },
              "js-u5-l1-example-2": {
                "explanation": "**Example 2 (`js-u5-l1-example-2`) — Transform an object with `Object.entries()` and `Object.fromEntries()`**\nWe filter and update prices from a catalog without mutating the original object.",
                "title": "Transform an object with `Object.entries()` and `Object.fromEntries()`"
              }
            },
            "exercises": {
              "js-u5-l1-ex1": {
                "title": "Abbreviated and calculated property",
                "prompt": "With `id = 42` and `campo = \"nivel\"`, create `ficha` using shorthand for `id` and calculated property for `[campo]: \"avanzado\"`. Print `${ficha.id}: ${ficha.nivel}`.",
                "hint": "`const ficha = { id, [campo]: \"avanzado\" };`."
              },
              "js-u5-l1-ex2": {
                "prompt": "Given `gastos = { comida: 45, transporte: 20, internet: 35 }`, use `Object.values()` and `.reduce()` to add all expenses and print the total.",
                "title": "Add values of an object with `Object.values()`",
                "hint": "`const total = Object.values(gastos).reduce((acc, v) => acc + v, 0);`."
              },
              "js-u5-l1-ex3": {
                "title": "Correct access with dot on variable key",
                "prompt": "The `leerAjuste` function always looks for the literal property `\"clave\"` and returns `undefined`. Correct it with square bracket notation and `??` so that it prints `oscuro | 14`.",
                "hint": "Change `obj.clave` to `obj[clave]`."
              },
              "js-u5-l1-ex4": {
                "prompt": "Given `formulario = { nombre: \"Lia\", apodo: null, pais: \"PE\", bio: undefined }`, creates `limpio`, keeping only the entries whose value is neither `null` nor `undefined` (`v != null` or `v !== null && v !== undefined`). Prints the keys of `limpio` joined by `\",\"` and `limpio.pais` separated by `\" -> \"`.",
                "title": "Clear empty values with `entries` and `fromEntries`",
                "hint": "`const limpio = Object.fromEntries(Object.entries(formulario).filter(([, v]) => v !== null && v !== undefined));`."
              }
            }
          }
        },
        "Desestructuración de objetos/arreglos, alias, valores por defecto y spread/rest (`{ ...obj }`)": {
          "title": "Object and array destructuring, aliases, defaults, and spread/rest",
          "content": {
            "theory": "Destructuring assigns object properties or array positions to local names. Aliases rename a binding, and defaults apply when a property is `undefined`. Rest collects remaining properties or items; spread copies enumerable properties into a new object. Spread copies only one level, so nested objects remain shared.",
            "context": "When receiving a user payload with optional or sensitive fields (such as `passwordHash`), you need to extract only what the function will use, rename conflicting keys, and return a public copy without the sensitive property.",
            "comparison": "- **Confusing alias with type or assignment**: in `const { id: userId } = obj`, the variable created is `userId` (the one on the right); `id` does not exist as a variable.\n- **Unstructure `null` or `undefined`**: `const { a } = null;` launches `TypeError`. If the object may be missing, use backup: `const { a } = posibleObj ?? {};`.\n- **Put `{ ...sobreescritura, ...base }` in reverse order**: If you put `...base` at the end, it will overwrite your new changes. Put the base first and the overwrites last.",
            "instructions": "Destructure `cola = [\"urgente\", \"media\", \"baja\"]` into `principal` and the remaining `pendientes`. Print `${principal} (${pendientes.length})`.",
            "examples": {
              "js-u5-l2-example-1": {
                "title": "Aliases, default values and parameter destructuring",
                "explanation": "**Example 1 (`js-u5-l2-example-1`) — Aliases, default values and parameter destructuring**\nWe unpack options directly into the signature of a securely backed function `{}`."
              },
              "js-u5-l2-example-2": {
                "title": "Rest to skip property and spread to merge",
                "explanation": "**Example 2 (`js-u5-l2-example-2`) — Rest to skip ownership and spread to merge**\nWe immutably remove a sensitive property and combine preferences."
              }
            },
            "exercises": {
              "js-u5-l2-ex1": {
                "title": "Destructure arrangement with remainder",
                "prompt": "Use array destructuring on `cola = [\"urgente\", \"media\", \"baja\"]` to save the first one in `principal` and the rest in `pendientes`. Print `${principal} (${pendientes.length})`.",
                "hint": "`const [principal, ...pendientes] = cola;`."
              },
              "js-u5-l2-ex2": {
                "title": "Aliases and default value when reading an object",
                "prompt": "From `respuesta = { status: 200 }`, deconstructs `status` with alias `codigo` and `mensaje` with default value `\"OK\"`. Print `${codigo}: ${mensaje}`.",
                "hint": "`const { status: codigo, mensaje = \"OK\" } = respuesta;`."
              },
              "js-u5-l2-ex3": {
                "prompt": "`mezcla` puts `base` at the end and overrides `tema`, and `leerRol(undefined)` throws `TypeError`. Fix both bugs to print `oscuro | invitado`.",
                "title": "Fix spread order and destructuring of `undefined`",
                "hint": "Change the order to `{ ...base, ...usuario }` and use `(perfil ?? {})` or default parameter `perfil = {}`."
              },
              "js-u5-l2-ex4": {
                "title": "Sanitize record and update fields with rest/spread",
                "prompt": "Implements `publicarUsuario(registro, nuevoEstado)` that excludes `token` using *rest* and returns a new object with all other properties plus `estado: nuevoEstado`. Try it with `usr = { nombre: \"Sol\", token: \"sec\", estado: \"pendiente\" }` and `\"activo\"`. Print `${res.nombre} | ${res.estado} | ${\"token\" in res}`.",
                "hint": "`const { token, ...resto } = registro; return { ...resto, estado: nuevoEstado };`."
              }
            }
          }
        },
        "`Map` y `Set` modernos": {
          "title": "Modern `Map` and `Set`",
          "content": {
            "theory": "`Set` stores unique values and is useful for removing duplicates and checking membership. `Map` stores key-value pairs and supports keys of any value type; use `.set()`, `.get()`, `.has()`, and `.size` instead of object-property access. Both preserve insertion order.",
            "context": "Deduplicating lists of repeated labels, checking in constant time if an ID has already been processed or counting event frequencies without colliding with properties inherited from the prototype (`toString`, `constructor`) are daily tasks that `Set` and `Map` solve cleanly and safely.",
            "comparison": "- **Read `.length` into `Set` or `Map`**: both use **`.size`**, so `.length` returns `undefined`.\n- **Access a `Map` with brackets `mapa[\"clave\"]`**: the brackets set a normal property in the JS object and do not enter the structure of the `Map` (`.size` will remain in `0` and `.get()` will not find it). Always use `.set()` and `.get()`.\n- **Use `{}` for arbitrary word counts**: If a word is `\"constructor\"` or `\"toString\"`, a flat object without `Object.create(null)` collides with its prototype; `Map` does not have that problem.",
            "instructions": "Given `codigos = [101, 102, 101, 103, 102]`, use `Set` to get unique codes in order. Print `[...unicos].join(\"-\")` and `unicos.size` separated by `\" | \"`.",
            "examples": {
              "js-u5-l3-example-1": {
                "explanation": "**Example 1 (`js-u5-l3-example-1`) — Clean deduplication with `Set`**\nWe remove duplicates preserving the order and query membership with `.has()`.",
                "title": "Clean deduplication with `Set`"
              },
              "js-u5-l3-example-2": {
                "explanation": "**Example 2 (`js-u5-l3-example-2`) — Safe frequency counting with `Map`**\nWe count occurrences of words—including `\"toString\"`—without risk of prototype collision.",
                "title": "Secure frequency counting with `Map`"
              }
            },
            "exercises": {
              "js-u5-l3-ex1": {
                "prompt": "Given `codigos = [101, 102, 101, 103, 102]`, get the unique codes maintaining the order using `Set` and print `[...unicos].join(\"-\")` and `unicos.size` separated by `\" | \"`.",
                "title": "Remove duplicates with `Set`",
                "hint": "`const unicos = new Set(codigos);`."
              },
              "js-u5-l3-ex2": {
                "prompt": "Create `const rutas = new Map()`, register `\"/inicio\"` → `\"Home\"` and `\"/perfil\"` → `\"Usuario\"`. Then it checks with `.has(\"/admin\")` if that path exists and prints `${rutas.get(\"/perfil\")} | ${rutas.has(\"/admin\")} | ${rutas.size}`.",
                "title": "Route dictionary with `Map`",
                "hint": "`rutas.set(\"/inicio\", \"Home\"); rutas.set(\"/perfil\", \"Usuario\");`."
              },
              "js-u5-l3-ex3": {
                "prompt": "This snippet prints `undefined` and `0` because it uses `cache[\"es\"]` instead of `.set()`/`.get()`, and `.length` instead of `.size`. Correct it to display `Español | 2`.",
                "title": "Fix incorrect use of `.length` and square brackets in `Map` and `Set`",
                "hint": "Replaces `cache[\"es\"] = \"Español\"` with `cache.set(\"es\", \"Español\")` and `etiquetas.length` with `etiquetas.size`."
              },
              "js-u5-l3-ex4": {
                "prompt": "You have `validos = new Set([\"js\", \"rust\"])` and `votos = [\"js\", \"php\", \"rust\", \"js\", \"go\"]`. Iterates through `votos` with `for...of`, ignoring any not in `validos` and counting valid ones in a `Map`. Print `js=${conteo.get(\"js\")}, rust=${conteo.get(\"rust\")}`.",
                "title": "Counter of valid votes with `Set` and `Map`",
                "hint": "`if (validos.has(v)) conteo.set(v, (conteo.get(v) ?? 0) + 1);`."
              }
            }
          }
        },
        "Serialización con JSON y copia profunda": {
          "title": "JSON serialization and deep copies",
          "content": {
            "theory": "`JSON.stringify()` serializes JSON-compatible values to text, and `JSON.parse()` reconstructs data from that text. Parsing can fail for invalid JSON, so handle `SyntaxError` when input may be malformed. `structuredClone()` creates a deep copy of supported data, unlike object spread, which only copies the top level.",
            "context": "When saving a draft order to the database, reading a plaintext HTTP response, or cloning a configuration tree before editing its subobjects in tests, you need to serialize correctly and avoid shared mutations at deep levels.",
            "comparison": "- **Use `{ ...obj }` expecting to isolate sub-objects**: `copia.meta.activo = false` also modifies `original.meta.activo`. Use `structuredClone(obj)`.\n- **Call `JSON.parse()` without `try/catch` over untrusted text**: Any malformed character stops the entire program.\n- **Use `JSON.parse(JSON.stringify(obj))` when there is `Map`, `Set` or `Date`**: `JSON.stringify` converts `Set`/`Map` to empty `{}` and `Date` in string; `structuredClone()` does keep them.",
            "instructions": "Parse `texto = '{\"modo\":\"claro\",\"nivel\":1}'`, change `nivel` to `2`, and print the new JSON string with `JSON.stringify()`.",
            "examples": {
              "js-u5-l4-example-1": {
                "explanation": "**Example 1 (`js-u5-l4-example-1`) — `JSON.stringify` and `JSON.parse` secure with `try/catch`**\nWe serialize an object by looking at what happens to `undefined` and capture an invalid JSON.",
                "title": "`JSON.stringify` and `JSON.parse` secure with `try/catch`"
              },
              "js-u5-l4-example-2": {
                "explanation": "**Example 2 (`js-u5-l4-example-2`) — Deep copy with `structuredClone()`**\nWe edit an array and a `Set` nested within the clone without affecting the original state.",
                "title": "Deep copy with `structuredClone()`"
              }
            },
            "exercises": {
              "js-u5-l4-ex1": {
                "title": "Read and update data from JSON",
                "prompt": "Converts `texto = '{\"modo\":\"claro\",\"nivel\":1}'` to object, changes `nivel` to `2`, and displays the resulting new JSON string with `JSON.stringify()`.",
                "hint": "`const obj = JSON.parse(texto); obj.nivel = 2; console.log(JSON.stringify(obj));`."
              },
              "js-u5-l4-ex2": {
                "title": "Fault-tolerant JSON parser",
                "prompt": "Implements `parsearSeguro(texto, respaldo)` using `try/catch` to return the parsed object if valid or `respaldo` if it fails. Try it with `'{\"ok\":true}'` and `'{invalido'` (backup `{ ok: false }`). Print both `.ok` separated by space.",
                "hint": "`try { return JSON.parse(texto); } catch { return respaldo; }`."
              },
              "js-u5-l4-ex3": {
                "title": "Fix nested mutation in shallow copy",
                "prompt": "When you change `copia.limites.max`, you also change `plantilla.limites.max` because `{ ...plantilla }` only copied the first level. Replace copy with `structuredClone()` to print `Original: 10 | Copia: 50`.",
                "hint": "Change `{ ...plantilla }` to `structuredClone(plantilla)`."
              },
              "js-u5-l4-ex4": {
                "title": "Clone complex state and export JSON snapshot",
                "prompt": "Deep clones `sesion` with `structuredClone()`, adds `4` to array `clon.pasos`, and converts `Set` `clon.permisos` to array (`[...clon.permisos]`) into a summary object `{ pasos: clon.pasos, permisos: [...clon.permisos] }`. Prints `Original pasos: 2` and the `JSON.stringify` of the summary on two lines.",
                "hint": "`const clon = structuredClone(sesion); clon.pasos.push(4);`."
              }
            }
          }
        },
        "Fechas en UTC (`Date` ISO-8601) e internacionalización (`Intl`)": {
          "title": "UTC dates with ISO 8601 and internationalization with `Intl`",
          "content": {
            "theory": "A `Date` represents a timestamp; ISO 8601 strings with a `Z` suffix indicate UTC. Use UTC getters when the result must not depend on the machine’s local time zone. `Intl.DateTimeFormat` and `Intl.NumberFormat` format dates and numbers for a chosen locale; set the time zone explicitly for deterministic output.",
            "context": "In billing systems, calendars, or audit logs distributed across countries, interpreting a date based on the server's time zone or printing a shifted month produces errors that are difficult to reproduce. Working in UTC and setting *locale* + `timeZone: \"UTC\"` to `Intl` guarantees identical outputs on any machine.",
            "comparison": "- **Confusing `getUTCMonth()` with base `1`**: `new Date(\"2026-01-15T00:00:00Z\").getUTCMonth()` returns `0`, not `1`; remember to add `+ 1` when printing or formatting manually.\n- **Omit the `Z` suffix in timed ISO strings**: `new Date(\"2026-03-15T14:30:00\")` is interpreted in the **local time zone** of the computer, changing depending on where the server is running; always add `Z` (`\"2026-03-15T14:30:00Z\"`).\n- **Use `Intl.DateTimeFormat` without explicit *locale* or `timeZone: \"UTC\"`**: This will depend on the OS locale and a time like `23:30Z` may jump to the next day in another time zone.",
            "instructions": "Create `f` from `\"2026-08-05T09:15:00Z\"` and use `getUTCFullYear()`, `getUTCMonth() + 1`, and `getUTCDate()` to print `Año: 2026 | Mes: 8 | Día: 5`.",
            "examples": {
              "js-u5-l5-example-1": {
                "title": "ISO-8601 UTC parsing and difference in days",
                "explanation": "**Example 1 (`js-u5-l5-example-1`) — ISO-8601 UTC parsing and difference in days**\nWe read year, month (`+ 1`) and day in UTC and calculate days elapsed between two dates with `.getTime()`."
              },
              "js-u5-l5-example-2": {
                "explanation": "**Example 2 (`js-u5-l5-example-2`) — Deterministic formatting with `Intl.DateTimeFormat` and `Intl.NumberFormat`**\nWe explicitly set *locale*, `timeZone: \"UTC\"` and currency to obtain reproducible output.",
                "title": "Deterministic formatting with `Intl.DateTimeFormat` and `Intl.NumberFormat`"
              }
            },
            "exercises": {
              "js-u5-l5-ex1": {
                "title": "Extract year, human month and day in UTC",
                "prompt": "Create `const f = new Date(\"2026-08-05T09:15:00Z\");` and use `getUTCFullYear()`, `getUTCMonth() + 1`, and `getUTCDate()` to print exactly `Año: 2026 | Mes: 8 | Día: 5`.",
                "hint": "`console.log(\\`Year: ${f.getUTCFullYear()} | Month: ${f.getUTCMonth() + 1} | Day: ${f.getUTCDate()}\\`);`."
              },
              "js-u5-l5-ex2": {
                "prompt": "Given `fecha = new Date(\"2026-04-20T00:00:00Z\")`, format it with `Intl.DateTimeFormat(\"es-ES\", { year: \"numeric\", month: \"2-digit\", day: \"2-digit\", timeZone: \"UTC\" })` and format `49.9` with `Intl.NumberFormat(\"en-US\", { style: \"currency\", currency: \"USD\" })`. Print `20/04/2026 -> $49.90`.",
                "title": "Format UTC date and price in dollars with `Intl`",
                "hint": "`fmtF.format(fecha)` generates `\"20/04/2026\"` and `fmtP.format(49.9)` generates `\"$49.90\"`."
              },
              "js-u5-l5-ex3": {
                "title": "Fix local time zone bias and base month 0",
                "prompt": "The code skipped `Z` in the date, used `getMonth()` without `+ 1` or `UTC`, and forgot `timeZone: \"UTC\"` in `Intl` (which makes `\"23:30\"` jump to day `16` in positive time zones). Fix it to always print `Mes: 1 | Fecha: 15/01/2026`.",
                "hint": "Add `Z` to the end of the ISO string, add `timeZone: \"UTC\"` in the options and change `entrega.getMonth()` to `entrega.getUTCMonth() + 1`."
              },
              "js-u5-l5-ex4": {
                "prompt": "Given `alta = new Date(\"2026-05-01T00:00:00Z\")` and `cobro = new Date(\"2026-05-06T00:00:00Z\")`, calculate `dias` by subtracting `.getTime()` and dividing by `86400000`. Formats `cobro` (`es-ES`, UTC) and `320` (`en-US`, USD) to print `Cobro 06/05/2026 (+5d): $320.00`.",
                "title": "Collection summary with difference of days and `Intl`",
                "hint": "`const dias = (cobro.getTime() - alta.getTime()) / 86400000;`."
              }
            }
          }
        }
      },
      "exam": {
        "title": "U5 Evaluation",
        "description": "Unit 5 exam",
        "theoryQuestions": {
          "js-u5-q1": {
            "options": [
              "`undefined`",
              "`\"admin\"`",
              "`[\"admin\"]`",
              "`\"key\"`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "Given `const key = \"rol\"; const user = { [key]: \"admin\" };`, what value is `user.rol`?"
          },
          "js-u5-q2": {
            "options": [
              "`Object.keys()`",
              "`Object.assign()`",
              "`Object.values()`",
              "`Object.fromEntries()`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "Which method reconstructs a flat object from an array of `[[\"a\", 1], [\"b\", 2]]` pairs?"
          },
          "js-u5-q3": {
            "options": [
              "`x === 1` and `resto` is `{ b: 2, c: 3 }`",
              "`a === 1` and `x` is `undefined`",
              "`x === 1` and `resto` is `[2, 3]`",
              "`a === 1` and `resto` is `{ a: 1, b: 2, c: 3 }`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "After running `const { a: x, ...resto } = { a: 1, b: 2, c: 3 };`, what variables exist and what are they worth?"
          },
          "js-u5-q4": {
            "options": [
              "`.length`",
              "`.count()`",
              "`.size`",
              "`.total`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "What is the correct property to know how many unique elements there are in a `Set` or pairs in a `Map`?"
          },
          "js-u5-q5": {
            "options": [
              "`'{\"a\":1,\"b\":undefined,\"c\":null}'`",
              "`'{\"a\":1,\"c\":null}'`",
              "`'{\"a\":1}'`",
              "Cast `TypeError` for `undefined`."
            ],
            "explanation": "Check the language rule.",
            "prompt": "What does `JSON.stringify({ a: 1, b: undefined, c: null })` do?"
          },
          "js-u5-q6": {
            "options": [
              "Because `{ ...obj }` doesn't work with numbers.",
              "Because `{ ...obj }` only copies the first level and nested objects still share reference.",
              "Because `{ ...obj }` removes nested properties.",
              "Because `{ ...obj }` converts the values to JSON text."
            ],
            "explanation": "Check the language rule.",
            "prompt": "Why is `{ ...obj }` not enough to isolate an object that contains another nested object?"
          },
          "js-u5-q7": {
            "options": [
              "`11`",
              "`12`",
              "`1`",
              "`\"12\"`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "What value does `new Date(\"2026-12-01T00:00:00Z\").getUTCMonth()` return?"
          },
          "js-u5-q8": {
            "prompt": "Which combination guarantees that an ISO-8601 date formatted with `Intl.DateTimeFormat` produces exactly the same string on any server?",
            "options": [
              "Skip `Z` in the ISO string and skip the *locale* in `Intl.DateTimeFormat`.",
              "Use local `getHours()` and trust the operating system's time zone.",
              "Use suffix `Z` in the ISO-8601 string and pass explicit *locale* plus `timeZone: \"UTC\"` in the `Intl.DateTimeFormat` options.",
              "Llamar `new Date().toLocaleString()` sin argumentos."
            ],
            "explanation": "Check the language rule."
          }
        },
        "practicalTasks": {
          "js-u5-p1": {
            "prompt": "Given `stock = { cable: 3, monitor: 0, teclado: 5 }`, filter the entries with quantity `> 0`, double each quantity, and reconstruct `reabastecido` with `Object.fromEntries()`. Print `cable=${reabastecido.cable}, totalClaves=${Object.keys(reabastecido).length}`.",
            "title": "Stock transformer with `entries` and `fromEntries`",
            "hint": "`.filter(([, n]) => n > 0).map(([k, n]) => [k, n * 2])`."
          },
          "js-u5-p2": {
            "prompt": "Given `lista = [\"api\", \"db\", \"api\", \"cache\", \"db\"]`, calculate in `unicos` a `Set` and in `frecuencias` a `Map` with the count of each word. Print `Únicos: ${unicos.size} | api=${frecuencias.get(\"api\")}`.",
            "title": "Unique frequencies with `Set` and `Map`",
            "hint": "`frecuencias.set(el, (frecuencias.get(el) ?? 0) + 1);`."
          },
          "js-u5-p3": {
            "title": "Safe destructuring and deep cloning of JSON",
            "prompt": "Parse `raw = '{\"id\":9,\"meta\":{\"activo\":true}}'`, clone the result with `structuredClone()`, change `clon.meta.activo = false`, and deconstruct `{ id, meta: { activo } }` from the original parsed object to check that it didn't change. Print `orig=${activo}, clon=${clon.meta.activo}, id=${id}`.",
            "hint": "`const orig = JSON.parse(raw); const clon = structuredClone(orig); clon.meta.activo = false; const { id, meta: { activo } } = orig;`."
          },
          "js-u5-p4": {
            "prompt": "Parse `raw = '{\"fecha\":\"2026-09-10T12:00:00Z\",\"monto\":85.5}'` with `JSON.parse()`, construct a `Date`, format the date in `\"es-ES\"` with `timeZone: \"UTC\"` (`year: \"numeric\", month: \"2-digit\", day: \"2-digit\"`) and the amount in `\"en-US\"` (`USD`). Print `10/09/2026 | $85.50 | MesUTC=9`.",
            "title": "UTC financial report from JSON with `Date` and `Intl`",
            "hint": "`d.getUTCMonth() + 1` returns `9` for September."
          }
        }
      }
    },
    "poo-y-clases-js": {
      "title": "Scope, this, and prototypes",
      "description": "Understand execution contexts, closures, function declarations, and the prototype chain.",
      "lessons": {
        "Contexto `this`, `.bind()`, `.call()`, `.apply()` y comportamiento en arrow functions": {
          "title": "`this`, `.bind()`, `.call()`, `.apply()`, and arrow-function behavior",
          "content": {
            "theory": "For a regular function, `this` depends on how the function is called. `.call()` invokes it with a chosen receiver and separate arguments; `.apply()` does the same with an argument array; `.bind()` returns a function with a fixed receiver. Arrow functions capture `this` from their surrounding lexical scope and cannot be rebound this way.",
            "context": "When you pass an object method (`usuario.saludar`) as a callback to another function or timer, the method is detached from the object and `this` becomes `undefined`. Understanding `this` and `.bind()` prevents silent errors in drivers and event handlers.",
            "comparison": "- **Confusing `.bind()` with `.call()`**: `obj.fn.bind(otro)` returns a function without executing it yet; `obj.fn.call(otro)` executes it immediately.\n- **Use arrow function as a method of an object literal**: `const user = { nombre: \"Ada\", decir: () => this.nombre };` reads `this` from the outer module (`undefined`), not from `user`.\n- **Extract a method without `.bind()`**: `const fn = cuenta.leer; fn();` loses the link to `cuenta` and fails to read `this`.",
            "instructions": "Given `etiqueta(area)` and `empleado = { nombre: \"Sofía\" }`, use `.call()` to print `Sofía [Backend]`.",
            "examples": {
              "js-u6-l1-example-1": {
                "explanation": "**Example 1 (`js-u6-l1-example-1`) — `.call()`, `.apply()` and `.bind()` in action**\nWe share a hello function between different objects and set an extracted method.",
                "title": "`.call()`, `.apply()` and `.bind()` in action"
              },
              "js-u6-l1-example-2": {
                "title": "Arrow function inheriting `this` lexicon within a method",
                "explanation": "**Example 2 (`js-u6-l1-example-2`) — Arrow function inheriting `this` lexicon within a method**\nAn arrow function inside `.map()` preserves the `this` from the `formatearTodos()` method."
              }
            },
            "exercises": {
              "js-u6-l1-ex1": {
                "title": "Invoke with `.call()` passing receiver and arguments",
                "prompt": "Given function `etiqueta(area)` and `empleado = { nombre: \"Sofía\" }`, use `.call()` to print `Sofía [Backend]`.",
                "hint": "`console.log(etiqueta.call(empleado, \"Backend\"));`."
              },
              "js-u6-l1-ex2": {
                "prompt": "You have `sumarConBase(a, b) { return this.base + a + b; }`, `config = { base: 100 }` and `extras = [15, 25]`. Calculate and print the result using `.apply()`.",
                "title": "Reuse a function with `.apply()`",
                "hint": "`console.log(sumarConBase.apply(config, extras));`."
              },
              "js-u6-l1-ex3": {
                "title": "Fix unbound method and misplaced arrow function",
                "prompt": "`reloj.leer` was written as an arrow function (so `this.zona` is `undefined`) and was also passed loose to `ejecutar`. Convert it to traditional method `leer()` and link it to `.bind(reloj)` by passing it to `ejecutar` to print `UTC`.",
                "hint": "Defines `leer() { return this.zona; }` and calls `ejecutar(reloj.leer.bind(reloj))`."
              },
              "js-u6-l1-ex4": {
                "prompt": "Completes `carpeta.listar()` to return `this.archivos.map(a => \\`${this.path}/${a}\\`)` joined by `\", \"`. It then links `carpeta.listar` to `.bind(carpeta)` inside `imprimir(fn)` to display `/app/a.js, /app/b.js`.",
                "hint": "`return this.archivos.map(a => \\`${this.path}/${a}\\`).join(\", \");` and `imprimir(carpeta.listar.bind(carpeta));`.",
                "title": "Method formatter with internal arrow and `.bind()`"
              }
            }
          }
        },
        "Prototipos y clases ES2022 (`class`, `constructor`, `extends`, `super`, getters/setters, campos privados `#`)": {
          "title": "Prototypes and ES2022 classes",
          "content": {
            "theory": "JavaScript objects delegate property lookup through their prototype chain. `class` syntax defines constructors and methods on that chain; `extends` creates a subclass, and `super()` calls the parent constructor. Getters and setters expose validated access, while `#` fields are private to the class body.",
            "context": "When modeling bank accounts, domain entities, or service clients, you need to guarantee invariants (for example, that a balance does not become negative or that an internal field is not altered from the outside) by combining inheritance reuse and strict encapsulation.",
            "comparison": "- **Use `this` before `super()` in a subclass**: casts `ReferenceError: Must call super constructor in derived class`.\n- **Declare property `_saldo` believing it to be private**: The underscore `_` is just a convention; `#saldo` does enforce real privacy in the JS engine.\n- **Infinite recursion on a `setter`**: writing `set edad(v) { this.edad = v; }` calls the same `setter` again until the stack is exhausted. The actual value must be saved in `#edad` (or `_edad`).",
            "instructions": "Create `Producto` with a constructor that stores `nombre` and `precio`, plus an `etiqueta()` method that returns `name: $price`. Instantiate `Producto(\"SSD\", 80)` and print its label.",
            "examples": {
              "js-u6-l2-example-1": {
                "explanation": "**Example 1 (`js-u6-l2-example-1`) — ES2022 class with private field `#`, `get` and `set`**\nWe protect the progress with a private field and validate the range in the `setter`.",
                "title": "ES2022 class with private field `#`, `get` and `set`"
              },
              "js-u6-l2-example-2": {
                "explanation": "**Example 2 (`js-u6-l2-example-2`) — Inheritance with `extends`, `super` and prototype chain**\nA subclass extends the parent's constructor and method using `super`.",
                "title": "Inheritance with `extends`, `super` and prototype chain"
              }
            },
            "exercises": {
              "js-u6-l2-ex1": {
                "prompt": "Create the class `Producto` with `constructor(nombre, precio)` that stores `this.nombre` and `this.precio`, and a method `etiqueta()` that returns `${this.nombre}: ${this.precio}`. Instance `new Producto(\"SSD\", 80)` and print `etiqueta()`.",
                "hint": "`etiqueta() { return \\`${this.name}: $${this.price}\\`; }`.",
                "title": "`Producto` class with constructor and method"
              },
              "js-u6-l2-ex2": {
                "prompt": "Create the class `CajaFuerte` with `#codigo` initialized to `constructor(codigo)` and a method `verificar(intento)` that returns `intento === this.#codigo`, plus a getter `get longitud()` that returns `this.#codigo.length`. Prints `caja.longitud` and `caja.verificar(\"1234\")` for `new CajaFuerte(\"1234\")`.",
                "title": "Real encapsulation with private field `#` and `get`",
                "hint": "Declare `#codigo;` at the beginning of the class and assign it to `constructor(codigo) { this.#codigo = codigo; }`."
              },
              "js-u6-l2-ex3": {
                "prompt": "The code fails because of using `this` before `super()` in `UsuarioVip` and because of infinite recursion in `set puntos`. Correct this by using `#puntos` and calling `super(nombre)` first to print `Ada: 50`.",
                "title": "Fix `super()` and infinite recursion on `setter`",
                "hint": "Move `super(nombre);` to the first line of the constructor and assign `this.#puntos = v;` inside the setter."
              },
              "js-u6-l2-ex4": {
                "prompt": "Create `Notificacion` with `constructor(canal)` and `enviar(texto)` returning `[${this.canal}] ${texto}`. Create `NotificacionUrgente extends Notificacion` that receives `(canal, prioridad)` in its constructor (saving `prioridad` in `#prioridad`) and overwrite `enviar(texto)` by calling `super.enviar(texto)` to return `(${this.#prioridad}) ${super.enviar(texto)}`. Print the result of `new NotificacionUrgente(\"SMS\", \"ALTA\").enviar(\"Caída\")`.",
                "hint": "`super(canal); this.#prioridad = prioridad;` and in `enviar(texto)` returns `` `(${this.#prioridad}) ${super.enviar(texto)}` ``.",
                "title": "Notification hierarchy with `extends` and `super.enviar()`"
              }
            }
          }
        },
        "Símbolos, iteradores y funciones generadoras": {
          "title": "Symbols, iterators, and generator functions",
          "content": {
            "theory": "`Symbol()` creates a unique value, commonly used for non-colliding keys. The iterable protocol uses `[Symbol.iterator]()` to return an iterator whose `next()` method yields `{ value, done }`. A generator function (`function*`) implements this protocol automatically, pausing at each `yield`.",
            "context": "When processing huge numerical ranges or batch paging, building an entire array at once wastes memory. Custom generators and iterators produce each element **on demand**, natively integrating with `for...of` and destructuring.",
            "comparison": "- **Expect `Symbol(\"x\") === Symbol(\"x\")`**: Each call to `Symbol()` creates a different unique symbol; the string `\"x\"` is just a description for debugging.\n- **Confusing `return` with `yield` in a generator**: `yield` pauses and delivers a sequence element; `return` immediately terminates the generator by marking `done: true` (so `for...of` **does not include** the value of `return`).\n- **Reuse an exhausted generator**: Once a generator reaches the end (`done: true`), iterating it again with `for...of` produces no items; you must invoke the generating function again.",
            "instructions": "Write `function* semaforo()` to yield `\"rojo\"`, `\"amarillo\"`, and `\"verde\"` in order. Iterate with `[...semaforo()]` and print the values joined by `\" -> \"`.",
            "examples": {
              "js-u6-l3-example-1": {
                "explanation": "**Example 1 (`js-u6-l3-example-1`) — `Symbol` single and simple generator with `yield`**\nWe check the uniqueness of `Symbol` and manually advance a generator step by step with `.next()`.",
                "title": "`Symbol` single and simple generator with `yield`"
              },
              "js-u6-l3-example-2": {
                "explanation": "**Example 2 (`js-u6-l3-example-2`) — Custom iterable class with `[Symbol.iterator]` and `function*`**\nWe implement a range iterable leveraging `* [Symbol.iterator]()` to use `for...of` and `[...rango]` directly.",
                "title": "Custom iterable class with `[Symbol.iterator]` and `function*`"
              }
            },
            "exercises": {
              "js-u6-l3-ex1": {
                "title": "Basic three-state generator",
                "prompt": "Write `function* semaforo()` that gives in order `\"rojo\"`, `\"amarillo\"` and `\"verde\"` with `yield`. Loops through `semaforo()` using `[...semaforo()]` and prints the join by `\" -> \"`.",
                "hint": "`function* semaforo() { yield \"rojo\"; yield \"amarillo\"; yield \"verde\"; }`."
              },
              "js-u6-l3-ex2": {
                "title": "Infinite torque controlled generator",
                "prompt": "Create `function* pares()` with a `while (true)` that emits `0, 2, 4, 6...` on demand. Call `const g = pares();` and take the first 4 values ​​with `.next().value` to print `0 2 4 6`.",
                "hint": "Declare `let n = 0;` and inside `while (true)` do `yield n; n += 2;`."
              },
              "js-u6-l3-ex3": {
                "prompt": "The `lotes()` generator returns empty in `[...lotes()]` because it used `return` instead of `yield`, and also `clave1` and `clave2` are equal strings instead of single symbols. Correct it to print `false | L1,L2`.",
                "title": "Fix repeated `Symbol` and `return` instead of `yield`",
                "hint": "Use `Symbol(\"meta\")` for `clave1` and `clave2`, and change `return` to `yield` in `lotes()`."
              },
              "js-u6-l3-ex4": {
                "prompt": "Create the class `CuentaRegresiva` that receives `inicio` in its constructor and implements `*[Symbol.iterator]()` to pass from `this.inicio` to `1` (descending 1 at a time). Loops `new CuentaRegresiva(4)` with `for...of` to accumulate and print `4-3-2-1`.",
                "title": "Iterable page collection with `[Symbol.iterator]`",
                "hint": "Inside `*[Symbol.iterator]()`, type `for (let n = this.inicio; n >= 1; n--) yield n;`."
              }
            }
          }
        },
        "Errores personalizados y manejo síncrono estructurado": {
          "title": "Custom errors and structured synchronous handling",
          "content": {
            "theory": "Throw built-in errors such as `TypeError` for invalid types and `RangeError` for values outside an allowed range. Define domain-specific errors by extending `Error`, set a useful `name`, and use `instanceof` to identify them. `try/catch/finally` handles failures and ensures cleanup; `{ cause }` preserves the underlying error.",
            "context": "In backend services or reusable libraries, returning `null` or `-1` for invalid input hides the root of the problem. Modeling domain-specific errors (with code, proper name, and root cause attached) allows you to handle expected failures without silencing unexpected programming errors.",
            "comparison": "- **Throwing strings or numbers (`throw \"fallo\"`)**: loses trace (`stack`), `.name`, `.message` and breaks checks with `instanceof Error`. Always launch instances of `Error` or subclasses.\n- **Forget to assign `this.name = \"MiError\"` in the subclass**: without that explicit assignment, `err.name` remains `\"Error\"` even though it inherits from `Error`.\n- **Swallow all errors in `catch`**: Capture without checking `instanceof` hides accidental `ReferenceError` or `TypeError`; filter the type you know how to handle and relaunch the rest.",
            "instructions": "Complete `dividir(a, b)` to throw a `TypeError` for non-number operands and a `RangeError` when `b === 0`. Run the included loop to print all three cases.",
            "examples": {
              "js-u6-l4-example-1": {
                "explanation": "**Example 1 (`js-u6-l4-example-1`) — `TypeError`, `RangeError` and `try / catch / finally`**\nWe validate inputs with native error types and process each attempt in a structured block.",
                "title": "`TypeError`, `RangeError` and `try / catch / finally`"
              },
              "js-u6-l4-example-2": {
                "explanation": "**Example 2 (`js-u6-l4-example-2`) — `CustomError extends Error`, `this.name`, `instanceof` and `{ cause }`**\nWe define a domain error with additional field and chain the root cause of `JSON.parse`.",
                "title": "`CustomError extends Error`, `this.name`, `instanceof` and `{ cause }`"
              }
            },
            "exercises": {
              "js-u6-l4-ex1": {
                "prompt": "Complete `dividir(a, b)` to cast `new TypeError(\"Los operandos deben ser números\")` if `typeof a !== \"number\" || typeof b !== \"number\"`, and `new RangeError(\"No se puede dividir entre cero\")` if `b === 0`. Run the included loop to print all three cases.",
                "title": "Validate operands with `TypeError` and `RangeError`",
                "hint": "First validate `typeof` with `TypeError`, then `b === 0` with `RangeError` and finally `return a / b;`."
              },
              "js-u6-l4-ex2": {
                "prompt": "Declare `class SaldoInsuficienteError extends Error` whose constructor receives `faltante`, call `super(\\`Missing ${missing} credits\\`)`, assign `this.name = \"SaldoInsuficienteError\"` and `this.faltante = faltante`. Then cast it with `25` inside `try/catch` and print `true | SaldoInsuficienteError | faltante=25`.",
                "title": "Create `SaldoInsuficienteError extends Error`",
                "hint": "At `catch (err)` print `` `${err instanceof SaldoInsuficienteError} | ${err.name} | faltante=${err.faltante}` ``."
              },
              "js-u6-l4-ex3": {
                "prompt": "`PermisoError` shows `\"Error\"` as `name` because it forgot to assign `this.name`, and also the internal `catch` catches all errors instead of relaunching non-`PermisoError`. Correct it to print `Controlado: PermisoError - Acceso denegado` and `Relanzado: TypeError`.",
                "title": "Fix `this.name` skipped and selective relaunch",
                "hint": "Add `this.name = \"PermisoError\";` in the constructor and use `if (e instanceof PermisoError) { ... } else { throw e; }`."
              },
              "js-u6-l4-ex4": {
                "prompt": "Create `class PedidoError extends Error` that passes `(mensaje, opciones)` to `super` and sets `this.name = \"PedidoError\"`. In `cargarPedido(raw)`, wrap `JSON.parse(raw)` and validation `if (data.cantidad <= 0) throw new RangeError(\"Cantidad debe ser > 0\")` inside `try/catch`, relaunching `new PedidoError(\"Pedido inválido\", { cause: origen })`. Prints `PedidoError -> causa: SyntaxError` and `PedidoError -> causa: RangeError`.",
                "hint": "Inside `cargarPedido`, in `catch (origen)` you run `throw new PedidoError(\"Pedido inválido\", { cause: origen });`.",
                "title": "Chain root cause with `super(mensaje, { cause })`"
              }
            }
          }
        }
      },
      "exam": {
        "title": "U6 Evaluation",
        "description": "Unit 6 exam",
        "theoryQuestions": {
          "js-u6-q1": {
            "prompt": "How does an *arrow function* determine its value of `this`?",
            "options": [
              "Depending on the object to the left of the point when summoning it.",
              "Siempre apunta a `null`.",
              "It inherits it lexically from the area where it was defined.",
              "Lo recibe únicamente mediante `.call()`."
            ],
            "explanation": "Check the language rule."
          },
          "js-u6-q2": {
            "options": [
              "`.call()`",
              "`.bind()`",
              "`.apply()`",
              "`.super()`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "Which of these methods **does not execute** the function immediately, but instead returns a new function with `this` set?"
          },
          "js-u6-q3": {
            "options": [
              "Returns `undefined`.",
              "Returns `0` with a warning.",
              "Throws `SyntaxError` because the `#` fields are strictly private to the body of the class.",
              "Turn the field into public."
            ],
            "explanation": "Check the language rule.",
            "prompt": "If a class declares `#saldo = 0;`, what happens if you try to read `cuenta.#saldo` from outside the class?"
          },
          "js-u6-q4": {
            "options": [
              "Llamar a `super(...)`.",
              "Define a `getter`.",
              "Return an empty object literal.",
              "Usar `.bind(this)`."
            ],
            "explanation": "Check the language rule.",
            "prompt": "In the constructor of a child class (`class Hija extends Padre`), which rule is required before using `this`?"
          },
          "js-u6-q5": {
            "options": [
              "`true`",
              "`undefined`",
              "Lanza `TypeError`",
              "`false`"
            ],
            "explanation": "Check the language rule.",
            "prompt": "What does `Symbol(\"id\") === Symbol(\"id\")` evaluate?"
          },
          "js-u6-q6": {
            "options": [
              "It is printed as the last element of `for...of`.",
              "Lanza `SyntaxError`.",
              "It flags `done: true` and the loop `for...of` does **not** include `\"fin\"` in its iterations.",
              "Restart the generator at startup."
            ],
            "explanation": "Check the language rule.",
            "prompt": "What happens to the value of `return \"fin\"` inside a generator function when iterates through it with `for...of`?"
          },
          "js-u6-q7": {
            "prompt": "If you define `class AuthError extends Error { constructor(m) { super(m); } }` without assigning `this.name`, what does `new AuthError(\"x\").name` return?",
            "options": [
              "`\"AuthError\"`",
              "`\"Error\"`",
              "`undefined`",
              "`null`"
            ],
            "explanation": "Check the language rule."
          },
          "js-u6-q8": {
            "prompt": "What is the purpose of the second argument `{ cause: origen }` when calling `super(mensaje, { cause: origen })` in a subclass of `Error`?",
            "options": [
              "To prevent the `catch` block from capturing the error.",
              "To automatically convert the error to a rejected `Promise`.",
              "To hide the original message in the console.",
              "To attach the underlying bug in `err.cause` without losing the original technical context."
            ],
            "explanation": "Check the language rule."
          }
        },
        "practicalTasks": {
          "js-u6-p1": {
            "prompt": "You have `servicio = { nombre: \"Pagos\", estado(codigo) { return \\`${this.name}:${code}\\`; } }` and `otro = { nombre: \"Envíos\" }`. Create `estadoPagos = servicio.estado.bind(servicio)` and print `${estadoPagos(200)} | ${servicio.estado.call(otro, 201)}`.",
            "title": "Explicit method binding with `.bind()` and `.call()`",
            "hint": "`const estadoPagos = servicio.estado.bind(servicio);`."
          },
          "js-u6-p2": {
            "prompt": "Creates `Cuenta(titular)` and `CuentaLimite extends Cuenta` that receives `(titular, tope)` (saving `#tope`), with `get tope() { return this.#tope; }` and `resumen()` that returns `${this.titular} (máx ${this.tope})`. Print `new CuentaLimite(\"Eva\", 500).resumen()`.",
            "title": "Subclass with private field `#` and `super`",
            "hint": "In `CuentaLimite`, declare `#tope;` above, call `super(titular)`, and assign `this.#tope = tope;`."
          },
          "js-u6-p3": {
            "prompt": "Complete `lista = { items: [\"uno\", \"dos\", \"tres\"], *[Symbol.iterator]() { ... } }` to yield only uppercase elements using `yield`. Print `[...lista].join(\"-\")`.",
            "title": "Iterable generator on object with `[Symbol.iterator]`",
            "hint": "`for (const item of this.items) yield item.toUpperCase();`."
          },
          "js-u6-p4": {
            "prompt": "Defines `class DominioError extends Error` to accept `(mensaje, codigo, opciones)`, call `super(mensaje, opciones)`, and assign `this.name = \"DominioError\"` and `this.codigo = codigo`. In `validarCupo(n)`, if `n > 10` casts `RangeError(\"Cupo excedido\")`, capture it and relaunch `new DominioError(\"Fallo de reserva\", \"E_CUPO\", { cause })`. Runs `validarCupo(15)` on `try/catch/finally` printing `true | DominioError | E_CUPO | RangeError` and `Auditoría cerrada`.",
            "hint": "At `catch (err)` it prints `` `${err instanceof DominioError} | ${err.name} | ${err.codigo} | ${err.cause.name}` `` and at `finally` it prints `\"Auditoría cerrada\"`.",
            "title": "Domain custom error with `codigo`, `cause`, and `finally`"
          }
        }
      }
    },
    "asincronia-y-promesas": {
      "title": "Asynchronous JavaScript",
      "description": "Use the event loop, promises, and `async/await` to coordinate tasks that finish later.",
      "lessons": {
        "Event Loop, call stack, microtasks vs macrotasks y callbacks asíncronos": {
          "title": "The Event Loop, call stack, microtasks, macrotasks, and asynchronous callbacks",
          "content": {
            "theory": "Synchronous statements run on the call stack. When the stack is empty, the Event Loop processes queued work: promise reactions and `queueMicrotask` callbacks run as microtasks before timer callbacks, which are commonly called macrotasks. A callback-style API may report an error first and its result second; asynchronous work does not interrupt the current synchronous code.",
            "context": "In Node.js, reading files, querying databases, or scheduling timers happens in a non-blocking way. Understanding why a `setTimeout(..., 0)` never interrupts the current synchronous code—and why a microtask runs before a timer—avoids subtle timing errors and race conditions.",
            "comparison": "- **Believe `setTimeout(fn, 0)` is executed immediately**: `0` ms means \"como mínimo 0 ms después de vaciar el Call Stack y las microtasks\", never before the following synchronous lines.\n- **Assume a `setTimeout` is executed before `queueMicrotask` or `Promise.then`**: microtasks **always** take priority over timers in the Event Loop.\n- **Attempt `return` from a callback of `setTimeout` to the outer function**: when the callback runs later, the outer function has already returned; you must process the result inside the callback (or use Promises/`async`).",
            "instructions": "Print `\"Inicio\"`, schedule `\"Diferido\"` with `setTimeout(..., 5)`, then print `\"Sigue síncrono\"`. The output should show the Event Loop’s actual order.",
            "examples": {
              "js-u7-l1-example-1": {
                "title": "Exact priority: Synchronous → Microtask → Macrotask",
                "explanation": "**Example 1 (`js-u7-l1-example-1`) — Exact priority: Synchronous → Microtask → Macrotask**\nWe check the deterministic order between synchronous code, `queueMicrotask` and short `setTimeout`."
              },
              "js-u7-l1-example-2": {
                "explanation": "**Example 2 (`js-u7-l1-example-2`) — Simulated asynchronous callback with `(error, dato)` convention**\nWe simulate a quick user query using callback without blocking the main thread.",
                "title": "Simulated asynchronous callback with `(error, dato)` convention"
              }
            },
            "exercises": {
              "js-u7-l1-ex1": {
                "title": "Order synchronous execution and timer",
                "prompt": "Print `\"Inicio\"`, schedule `setTimeout(..., 5)` to print `\"Diferido\"`, and then print `\"Sigue síncrono\"`. The output should reflect the actual order of the Event Loop.",
                "hint": "`setTimeout(() => console.log(\"Diferido\"), 5);`."
              },
              "js-u7-l1-ex2": {
                "prompt": "Add a `setTimeout(..., 5)` that prints `\"Timer\"`, a `queueMicrotask(...)` that prints `\"Microtask\"`, and a `console.log(\"Síncrono\")` at the end. Observe and print the natural order `Síncrono` → `Microtask` → `Timer`.",
                "hint": "Even though `setTimeout` is recorded early in the code, `queueMicrotask` is always executed first when the synchronous code ends.",
                "title": "Priority of `queueMicrotask` vs. `setTimeout`"
              },
              "js-u7-l1-ex3": {
                "prompt": "`obtenerToken()` attempts to return `\"TOK-9\"` from within `queueMicrotask`, so it prints `undefined`. Refactor `obtenerToken(cb)` to deliver `\"TOK-9\"` to the `cb` callback and print `Token: TOK-9`.",
                "hint": "Change the signature to `function obtenerToken(cb) { queueMicrotask(() => cb(\"TOK-9\")); }` and call `obtenerToken(tok => console.log(\"Token:\", tok));`.",
                "title": "Fix `return` lost inside asynchronous callback"
              },
              "js-u7-l1-ex4": {
                "title": "Task processor with error-first callback",
                "prompt": "Implements `validarEdad(edad, cb)` which, through `setTimeout(..., 5)`, calls `cb(null, \"Acceso permitido\")` if `edad >= 18`, or `cb(new Error(\"Menor de edad\"), null)` otherwise. Call `validarEdad(15, ...)` and print `\"Error: Menor de edad\"`, and also `validarEdad(21, ...)` in the internal callback or in two separate calls by displaying `Verificando...` first.",
                "hint": "`if (edad >= 18) cb(null, \"Acceso permitido\"); else cb(new Error(\"Menor de edad\"), null);`."
              }
            }
          }
        },
        "Promesas (`new Promise`, `.then()`, `.catch()`, `.finally()`, `Promise.resolve`/`reject`)": {
          "title": "Promises with `new Promise`, chaining methods, and resolve/reject helpers",
          "content": {
            "theory": "A Promise represents a result that may become available later. Its executor receives `resolve` and `reject`; `.then()` handles fulfillment, `.catch()` handles rejection, and `.finally()` runs after either outcome. Returning a value or another promise from `.then()` determines the next promise in the chain. `Promise.resolve()` and `Promise.reject()` create settled promises directly.",
            "context": "Chaining callbacks within callbacks (*callback hell*) makes error handling unreadable. Promises allow describing sequential flows—read order → apply discount → register log— with a single failure capture point at the end.",
            "comparison": "- **Nest `.then()` inside another `.then()`**: reproduces the nesting of callbacks; instead **returns** the inner promise and chains another `.then()` to the same level.\n- **Forget `return` within `.then()`**: `p.then(x => { x * 2; }).then(y => ...)` passes `undefined` to the next `.then()`.\n- **Assume `.finally(v => ...)` modifies the resolved value**: `.finally()` does not receive the value and its normal return is ignored; the previous value continues to the next `.then()`.",
            "instructions": "Start with `Promise.resolve(\"  codenexus  \")`, trim spaces in the first `.then()`, convert to uppercase in the second, and print the result in the third.",
            "examples": {
              "js-u7-l2-example-1": {
                "explanation": "**Example 1 (`js-u7-l2-example-1`) — Flat chaining with `.then()` and `.finally()`**\nWe transform values in successive steps and confirm the final cleaning.",
                "title": "Flat chaining with `.then()` and `.finally()`"
              },
              "js-u7-l2-example-2": {
                "explanation": "**Example 2 (`js-u7-l2-example-2`) — `new Promise` with short `setTimeout`, `.catch()` and recovery**\nA rejection in the first step jumps to `.catch()`, which returns a fallback for the last `.then()` to continue.",
                "title": "`new Promise` with `setTimeout` brief, `.catch()` and recovery"
              }
            },
            "exercises": {
              "js-u7-l2-ex1": {
                "prompt": "Starts from `Promise.resolve(\"  codenexus  \")`, clears spaces with `.trim()` in the first `.then()`, changes to uppercase in the second `.then()`, and prints the result in the third.",
                "title": "Transform chain with `Promise.resolve` and `.then()`",
                "hint": "`.then(s => s.trim()).then(s => s.toUpperCase()).then(console.log);`."
              },
              "js-u7-l2-ex2": {
                "prompt": "Implements `conectar(ok)` by returning `new Promise` which after `setTimeout(..., 5)` resolves to `\"Conectado\"` if `ok` is `true`, or rejects with `new Error(\"Sin servicio\")` if it is `false`. Calls `conectar(false)`, catches the error at `.catch()` by printing `Fallo: ${err.message}` and at `.finally()` prints `\"Cierre\"`.",
                "title": "Build `new Promise` and handle `.catch()` and `.finally()`",
                "hint": "`return new Promise((resolve, reject) => setTimeout(() => ok ? resolve(\"Conectado\") : reject(new Error(\"Sin servicio\")), 5));`."
              },
              "js-u7-l2-ex3": {
                "prompt": "The first `.then()` uses keys without `return` (sending `undefined` to the next step) and the `.finally()` attempts to read a parameter that it does not receive. Fix `return` and move the fallback to `.catch()` to print `Monto: 50` followed by `Fin`.",
                "title": "Fix forgotten `return` and misplaced `.catch()`",
                "hint": "Add `return n * 2;` in the first `.then()` and leave `() => console.log(\"Fin\")` in `.finally()`."
              },
              "js-u7-l2-ex4": {
                "title": "Chained order flow without nesting",
                "prompt": "You have `obtenerPrecio(id)` and `aplicarCupon(precio)` which return Promises. Chain them flat for `id = 1` (`obtenerPrecio(1).then(aplicarCupon)...`), print `Total final: 40` and on `.finally()` print `Transacción terminada`.",
                "hint": "`obtenerPrecio(1).then(aplicarCupon).then(total => console.log(\"Total final:\", total)).catch(err => console.log(err.message)).finally(() => console.log(\"Transacción terminada\"));`."
              }
            }
          }
        },
        "`async` / `await`, `try/catch` asíncrono y combinadores (`Promise.all`, `Promise.allSettled`, `Promise.race`)": {
          "title": "`async`/`await`, asynchronous error handling, and Promise combinators",
          "content": {
            "theory": "An `async` function always returns a Promise, and `await` pauses that function until a Promise settles without blocking the JavaScript thread. Use `try/catch` around awaited work to handle rejection. `Promise.all` waits for every input but rejects when one rejects; `Promise.allSettled` reports each outcome; `Promise.race` settles with the first result.",
            "context": "When loading a user's panel you must consult their profile, their permissions and their recent notifications. Waiting one after another unnecessarily triples the latency; Using Promise combinators allows you to execute them in parallel, controlling what happens if one fails.",
            "comparison": "- **Execute `await a(); await b();` when `b` does not depend on `a`**: Unnecessarily serializes both tasks; throw them together with `await Promise.all([a(), b()])`.\n- **Forget `await` inside `try/catch`**: `try { return promesaQueFalla(); } catch ...` (without `await`) returns the pending promise and the synchronous `catch` **does not** capture its future rejection. Use `return await promesaQueFalla();` inside `try`.\n- **Choose `Promise.all` when you tolerate individual failures**: a single rejection on `Promise.all` discards the results of the other promises; use `Promise.allSettled` if you need to inspect each result.",
            "instructions": "Define `async function obtenerTotal()` to await `Promise.resolve(40)`, add `10`, and return `50`. Call it with `.then(console.log)` or from another async function to print `50`.",
            "examples": {
              "js-u7-l3-example-1": {
                "explanation": "**Example 1 (`js-u7-l3-example-1`) — `async`/`await` with `try/catch/finally` and `Promise.all`**\nWe load two resources in parallel and capture a controlled failure.",
                "title": "`async`/`await` with `try/catch/finally` and `Promise.all`"
              },
              "js-u7-l3-example-2": {
                "explanation": "**Example 2 (`js-u7-l3-example-2`) — `Promise.allSettled` and `Promise.race` deterministic**\nWe inspect mixed results without losing the successful ones and solve the promise faster.",
                "title": "`Promise.allSettled` and `Promise.race` deterministic"
              }
            },
            "exercises": {
              "js-u7-l3-ex1": {
                "prompt": "Defines `async function obtenerTotal()` to expect `Promise.resolve(40)` in `base`, add `10` to it, and return `50`. Call it using `.then(console.log)` or within another function `async` to print `50`.",
                "title": "Wait and transform with `async` / `await`",
                "hint": "`const base = await Promise.resolve(40); return base + 10;`."
              },
              "js-u7-l3-ex2": {
                "prompt": "Implements `async function cargarResumen()` to wait in parallel with `Promise.all` to `obtenerUsuario()` (resolves `\"Nora\"`) and `obtenerRol()` (resolves `\"editor\"`). Print `Nora - editor`.",
                "title": "Load resources in parallel with `Promise.all`",
                "hint": "`const [usuario, rol] = await Promise.all([obtenerUsuario(), obtenerRol()]);`."
              },
              "js-u7-l3-ex3": {
                "prompt": "`ejecutar()` uses `Promise.all` and therefore loses the result `\"OK\"`, and also `probar()` forgot `await` inside `try/catch`. Fix `ejecutar()` using `Promise.allSettled()` to count how many had `status === \"fulfilled\"`, and add `await` inside `try` in `probar()` to print `Cumplidas: 1 | Error: Fallo`.",
                "title": "Fix `catch` skipped due to missing `await` and changing to `Promise.allSettled`",
                "hint": "Change `return Promise.reject(...)` to `return await Promise.reject(...)` and use `await Promise.allSettled(tareas)`."
              },
              "js-u7-l3-ex4": {
                "prompt": "Create `conTimeout(promesa, ms)` using `Promise.race` between `promesa` and a promise that `setTimeout(..., ms)` rejects with `new Error(\"Tiempo agotado\")`. Inside `async function correr()`, wait with `try/catch` to `conTimeout(new Promise(r => setTimeout(() => r(\"OK\"), 25)), 5)` and print `\"Timeout: Tiempo agotado\"`, and then wait for `conTimeout(Promise.resolve(\"Listo\"), 20)` printing `\"Dato: Listo\"`.",
                "title": "Time limit race with `Promise.race` and `try/catch`",
                "hint": "In `conTimeout` you only need `return Promise.race([promesa, limite]);`."
              }
            }
          }
        },
        "Sistema de archivos con `node:fs` (`fs` / `fs/promises`) y diseño modular ESM": {
          "title": "File access with `node:fs` and modular ESM design",
          "content": {
            "theory": "Node.js provides synchronous file operations through `node:fs` and Promise-based operations through `node:fs/promises`. Read text with the `\"utf8\"` encoding to get a string instead of a `Buffer`. Await writes to the same file sequentially when order matters. The CodeNexus runner executes `main.js` as CommonJS, where `require()` works; ESM projects use `import` and `export`.",
            "context": "Automation scripts, CLI utilities, and services in Node.js persist configurations in JSON, write logs, and process local files. Knowing when to use `node:fs/promises` to avoid blocking the Event Loop, how to avoid corrupt concurrent writes to the same file, and how to structure reusable modules in ESM prepares you for real projects.",
            "comparison": "- **Omit `\"utf8\"` in `readFile` / `readFileSync`**: `fs.readFileSync(\"a.txt\")` returns a `Buffer` (`<Buffer 48 6f ...>`), not a `string`; it always happens `\"utf8\"`.\n- **Write to the same file in `Promise.all`**: casting `Promise.all([fsp.appendFile(\"log.txt\", \"A\"), fsp.appendFile(\"log.txt\", \"B\")])` causes interleaving or loss of order; uses sequential `await` on the same file.\n- **Use `import` from ESM in `main.js` without `\"type\": \"module\"`**: inside the CommonJS runner produces `SyntaxError: Cannot use import statement outside a module`; use `require(\"node:fs\")` / `require(\"node:fs/promises\")` in `main.js` and reserve `import`/`export` for your ESM projects.",
            "instructions": "Use `node:fs` to write `\"Hola FS\"` to `\"nota.txt\"`, read it into `texto` with UTF-8 encoding, and print it.",
            "examples": {
              "js-u7-l4-example-1": {
                "explanation": "**Example 1 (`js-u7-l4-example-1`) — Synchronous write, append and read in temporary workspace (`node:fs`)**\nWe create a relative file at `TemporaryDirectory`, append a second line, and verify its contents as UTF-8 text.",
                "title": "Synchronous Write, Append, and Read in Temporary Workspace (`node:fs`)"
              },
              "js-u7-l4-example-2": {
                "explanation": "**Example 2 (`js-u7-l4-example-2`) — Asynchronous JSON persistence with `node:fs/promises` and capture of `ENOENT`**\nWe save and read JSON sequentially with `await` and capture the reading of a missing file.",
                "title": "Asynchronous JSON persistence with `node:fs/promises` and capture of `ENOENT`"
              }
            },
            "exercises": {
              "js-u7-l4-ex1": {
                "prompt": "Import `node:fs`, save the text `\"Hola FS\"` to `\"nota.txt\"` using `writeFileSync`, read it into `texto` with `readFileSync(\"nota.txt\", \"utf8\")`, and print it.",
                "title": "Write and read text file with `node:fs`",
                "hint": "`fs.writeFileSync(\"nota.txt\", \"Hola FS\", \"utf8\"); const texto = fs.readFileSync(\"nota.txt\", \"utf8\"); console.log(texto);`."
              },
              "js-u7-l4-ex2": {
                "prompt": "Inside `async function main()`, save `estado = { servicio: \"cola\", activo: true }` as JSON to `\"estado.json\"` with `await fsp.writeFile(...)`, read it with `await fsp.readFile(..., \"utf8\")`, parse it, and print `cola: true`.",
                "title": "Save and retrieve JSON state with `node:fs/promises`",
                "hint": "`const leido = JSON.parse(await fsp.readFile(\"estado.json\", \"utf8\"));`."
              },
              "js-u7-l4-ex3": {
                "prompt": "The code throws `appendFile` in parallel with `Promise.all` (generating a race condition on `\"eventos.txt\"`) and reads without `\"utf8\"` (producing a `Buffer`). Fixes the function to sequentially write `\"A-\"`, `\"B-\"`, and `\"C\"`, read as string `\"utf8\"`, and print `string A-B-C`.",
                "hint": "Replaces `Promise.all([...])` with two consecutive `await fsp.appendFile(...)` lines and adds `\"utf8\"` to `fsp.readFile(\"eventos.txt\", \"utf8\")`.",
                "title": "Fix `Buffer` without `\"utf8\"` and race condition with `Promise.all`"
              },
              "js-u7-l4-ex4": {
                "prompt": "Complete `repositorioTareas` with `async guardar(archivo, lista)` and `async cargar(archivo)` using `fsp.writeFile`/`fsp.readFile`. Save `[\"build\", \"test\"]` into `\"tareas.json\"`, load it, and try to load `\"ausente.json\"` into `try/catch` to capture `err.code` into `faltante`. Print `Tareas: 2 | Faltante: ENOENT`.",
                "hint": "In `guardar` use `await fsp.writeFile(archivo, JSON.stringify(lista), \"utf8\");` and in `cargar` return `JSON.parse(await fsp.readFile(archivo, \"utf8\"));`.",
                "title": "Encapsulated modular repository with `ENOENT` handling"
              }
            }
          }
        }
      },
      "exam": {
        "title": "U7 Evaluation",
        "description": "Unit 7 exam",
        "theoryQuestions": {
          "js-u7-q1": {
            "prompt": "In what order are the messages printed when running this script?",
            "options": [
              "`A`, `B`, `C`",
              "`C`, `A`, `B`",
              "`C`, `B`, `A`",
              "`B`, `C`, `A`"
            ],
            "explanation": "Check the language rule."
          },
          "js-u7-q2": {
            "prompt": "What happens if inside `new Promise((resolve, reject) => { resolve(\"ok\"); reject(new Error(\"no\")); })` you call both?",
            "options": [
              "The promise changes from resolved to rejected.",
              "The promise is resolved with `\"ok\"` and the second call is ignored.",
              "Throws an immediate synchronous exception.",
              "It remains in *pending* status forever."
            ],
            "explanation": "Check the language rule."
          },
          "js-u7-q3": {
            "options": [
              "Only if the promise was successfully resolved.",
              "Only if an error captured by `.catch()` occurred.",
              "Whenever the promise ends, whether resolved or rejected.",
              "Before starting the promise."
            ],
            "explanation": "Check the language rule.",
            "prompt": "When is the callback passed to `.finally()` executed in a promise chain?"
          },
          "js-u7-q4": {
            "options": [
              "The number `42` directly.",
              "A `Promise` that resolves to `42`.",
              "`undefined` hasta llamar `.next()`.",
              "A generator iterator."
            ],
            "explanation": "Check the language rule.",
            "prompt": "If you declare `async function f() { return 42; }`, what exactly does `f()` return?"
          },
          "js-u7-q5": {
            "prompt": "Which combinator should you choose if you want to wait for 3 independent requests and receive the individual status of all 3 even if one fails?",
            "options": [
              "`Promise.allSettled()`",
              "`Promise.all()`",
              "`Promise.race()`",
              "`Promise.resolve()`"
            ],
            "explanation": "Check the language rule."
          },
          "js-u7-q6": {
            "options": [
              "Because `return` without `await` causes a `SyntaxError`.",
              "Because without `await`, the function returns the promise before it is rejected and the local `catch` will never intercept it.",
              "Because `await` turns the code into blocking synchronous.",
              "Because it speeds up the time of `setTimeout`."
            ],
            "explanation": "Check the language rule.",
            "prompt": "Why should we write `return await tareaAsync();` inside a `try { ... } catch (e) { ... }` block?"
          },
          "js-u7-q7": {
            "prompt": "Why is it a mistake to skip `\"utf8\"` in `fsp.readFile(\"datos.txt\")` and cast two `fsp.appendFile(\"datos.txt\", ...)` inside `Promise.all`?",
            "options": [
              "Because `fsp.readFile` throws `ENOENT` if `\"utf8\"` is missing.",
              "Because `Promise.all` does not accept promises from `node:fs/promises`.",
              "Because `node:fs/promises` only works with `.json` files.",
              "Because without `\"utf8\"` it returns a binary `Buffer` instead of `string`, and `Promise.all` on the same file creates a race condition with no guaranteed order."
            ],
            "explanation": "Check the language rule."
          },
          "js-u7-q8": {
            "prompt": "In the CodeNexus sandbox (`main.js` inside a `TemporaryDirectory` without `package.json`), what syntax works directly to load `node:fs/promises` and which would you use in a modern Node project with `\"type\": \"module\"`?",
            "options": [
              "`require(\"node:fs/promises\")` in `main.js` (CommonJS), and `import fsp from \"node:fs/promises\"` with `export` in an ESM project.",
              "`import` in `main.js` and `require` in ESM projects only.",
              "None, `node:fs/promises` requires installing an external npm package.",
              "`require` and `import` are illegal within functions `async`."
            ],
            "explanation": "Check the language rule."
          }
        },
        "practicalTasks": {
          "js-u7-p1": {
            "title": "Exact trace of the Event Loop",
            "prompt": "Write a block that first registers `\"1. Base\"`, schedules `\"3. Timer\"` with `setTimeout(..., 5)`, schedules `\"2. Micro\"` with `Promise.resolve().then(...)`, and displays the output in order `1. Base` → `2. Micro` → `3. Timer`.",
            "hint": "`setTimeout(() => console.log(\"3. Timer\"), 5); Promise.resolve().then(() => console.log(\"2. Micro\")); console.log(\"1. Base\");`."
          },
          "js-u7-p2": {
            "prompt": "Implements `verificarStock(cantidad)` to return `Promise.resolve(\"Reservado\")` if `cantidad > 0`, or `Promise.reject(new Error(\"Sin stock\"))` otherwise. Executes `verificarStock(0)` chaining `.catch()` to print `Aviso: Sin stock` and `.finally()` to print `Fin de chequeo`.",
            "hint": "Use a ternary operator: `return cantidad > 0 ? Promise.resolve(\"Reservado\") : Promise.reject(new Error(\"Sin stock\"));`.",
            "title": "Promise Chain with `.catch()` and `.finally()`"
          },
          "js-u7-p3": {
            "prompt": "Inside `async function auditar()`, run `await Promise.allSettled([Promise.resolve(10), Promise.reject(new Error(\"Fallo\")), Promise.resolve(20)])`. Add only the `value` whose `status === \"fulfilled\"` and print `Suma exitosa: 30 | Fallos: 1`.",
            "title": "Coordination with `Promise.allSettled` and `async/await`",
            "hint": "Filter by `r.status === \"fulfilled\"` to add `r.value` and by `r.status === \"rejected\"` to count failures."
          },
          "js-u7-p4": {
            "prompt": "In `async function flujoArchivo()`, write `{ items: [10, 20, 30] }` in `\"reporte.json\"` with `fsp.writeFile`, read it with `fsp.readFile(..., \"utf8\")`, calculate the sum of `items`, write `Total=60` in `\"resumen.txt\"` and reads `\"resumen.txt\"` again to print its contents.",
            "title": "JSON persistence pipeline and summary with `node:fs/promises`",
            "hint": "Chain each `await fsp.writeFile` and `await fsp.readFile` sequentially to ensure determinism."
          }
        }
      }
    }
  }
};
