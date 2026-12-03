import type { CurriculumTranslationSeed } from '../../types';

/** English display copy for python; seed keys preserve the Spanish curriculum identity. */
export const englishTranslation: CurriculumTranslationSeed = {
  "language": {
    "name": "Python"
  },
  "sections": {
    "primeros-pasos-python": {
      "title": "Python fundamentals",
      "description": "Display text, store values, calculate, and build simple messages.",
      "lessons": {
        "Tu primer script y `print()`": {
          "title": "Your first script and `print()`",
          "content": {
            "theory": "Python runs statements from top to bottom. The built-in `print()` function writes values to standard output; multiple arguments are separated by a space by default. Comments start with `#` and are ignored by the interpreter. Use descriptive `snake_case` names and comments to explain intent.",
            "context": "Every service or command line tool needs to emit clear logs to whoever operates it. Formatting readable separators, line breaks, and comments allows you to unambiguously inspect the state of a program from day one.",
            "comparison": "- `print(\"A\", \"B\")` automatically adds a space between `\"A\"` and `\"B\"`; instead, `print(\"A\" + \"B\")` pastes both strings without space (`AB`).\n- Forgetting to close quotes or mixing leading single quote with trailing double quote causes `SyntaxError`.\n- Typing `Print(...)` with initial capital fails with `NameError`, because Python is case sensitive.",
            "instructions": "Write two `print()` statements. Show `Welcome to Python` on the first line and `Ready to code` on the second.",
            "examples": {
              "py-u1-l1-ejemplo-1": {
                "title": "Outlet with custom separator (sep)",
                "explanation": "Shows how `sep` avoids having to manually match words or codes with `+`."
              },
              "py-u1-l1-ejemplo-2": {
                "title": "Continue on the same line with end",
                "explanation": "Demonstrates how two calls to `print()` can write to a single line using `end`."
              }
            },
            "exercises": {
              "py-u1-l1-ex1": {
                "title": "Clean initial greeting",
                "prompt": "Write two statements `print()` to display exactly `Bienvenido a Python` on the first line and `Listo para programar` on the second.",
                "hint": "Each call to `print(\"...\")` automatically adds a newline to the end."
              },
              "py-u1-l1-ex2": {
                "title": "Date and code with sep",
                "prompt": "Prints the values `\"SRV\"`, `\"04\"`, and `\"OK\"` in a single call to `print()` separated by `\"-\"`, and on the next line prints `\"Hora\"`, `\"09:30\"` separated by `\": \"`.",
                "hint": "Add `, sep=\"-\"` inside the first `print` and `, sep=\": \"` in the second."
              },
              "py-u1-l1-ex3": {
                "title": "Fix syntax and capitalization errors",
                "prompt": "The following script has three simple errors that prevent it from running or change the expected output. Correct it to print `Modulo activo` and then `Paso 1 -> Paso 2`.",
                "hint": "Convert the first line to a comment with `#`, write `print` in lowercase, and use the same type of quote when opening and closing."
              },
              "py-u1-l1-ex4": {
                "title": "Summary card in one line and close",
                "prompt": "Use three calls to `print()` to construct exactly the two-line token shown in the expected output: the first line combines three parts with `end=\" | \"` and the third prints the total with `sep=\"=\"`.",
                "hint": "Use `print(\"Curso\", \"Python\", sep=\" | \", end=\" | \")` followed by `print(\"Nivel\", 1, sep=\"=\")` and a final line `print(\"Fin del resumen\")`."
              }
            }
          }
        },
        "Variables y tipos numéricos": {
          "title": "Variables and numeric types",
          "content": {
            "theory": "A variable is a name bound to a value with `=`. Python does not require a separate type declaration: whole numbers use `int`, and decimal values use `float`. Arithmetic includes `+`, `-`, `*`, `/`, `//`, `%`, and `**`. Parentheses make precedence explicit.",
            "context": "In financial applications, shipping calculations, time conversions or performance metrics, it is essential to distinguish when to use exact division (`/`), integer division (`//`) and remainder (`%`), avoiding rounding or precedence errors.",
            "comparison": "- `7 / 2` produces `3.5` (`float`), while `7 // 2` produces `3` (`int`) and `7 % 2` produces `1`.\n- In negative numbers, `//` rounds down to minus infinity: `-7 // 2` is `-4`, not `-3`.\n- Writing `x + 1 = total` is invalid (`SyntaxError`): the name of the variable that receives the result always goes to the left of `=`.",
            "instructions": "Set `width = 12` and `height = 5`. Calculate `area` and `perimeter`, then print each on its own line.",
            "examples": {
              "py-u1-l2-ejemplo-1": {
                "title": "Exact division, whole and residue in packaging",
                "explanation": "Calculate how many full 6-count boxes are filled with 29 items and how many are left over."
              },
              "py-u1-l2-ejemplo-2": {
                "title": "Precedence and updating with compound operators",
                "explanation": "Show how parentheses change the result of a power combined with multiplication and addition."
              }
            },
            "exercises": {
              "py-u1-l2-ex1": {
                "title": "Area and perimeter of a panel",
                "prompt": "Defines `ancho = 12` and `alto = 5`. Calculate `area` and `perimetro` using arithmetic formulas and print them on two lines.",
                "hint": "The perimeter is `2 * (ancho + alto)`."
              },
              "py-u1-l2-ex2": {
                "title": "Converting seconds with // and %",
                "prompt": "A hard audio track `total_segundos = 195`. Calculates full `minutos` with `//` and the remaining `segundos` with `%`, and prints both values separated by `\"m \"` and `\"s\"` in format `3m 15s`.",
                "hint": "Each minute has `60` seconds: divide by `60` with `//` for the minutes and use `% 60` for the remainder."
              },
              "py-u1-l2-ex3": {
                "title": "Debug discount and precedence calculation",
                "prompt": "The code aims to calculate the final price after applying a 20% discount on `precio = 80` and then dividing the payment into 2 exact installments. Correct the parentheses and the division operator to obtain `64.0` and `32.0`.",
                "hint": "Use `/` instead of `//` so that the discount and quota retain the result `float`."
              },
              "py-u1-l2-ex4": {
                "title": "Points simulator with powers and upgrade",
                "prompt": "A player starts with `puntos = 10`. First you double your score (`*= 2`), then add a level bonus equal to `3 ** 2` (`+=`), and finally calculate how many full medals of `7` points you get (`// 7`) and how much is left over (`% 7`). Prints final points, medals and surplus in three lines.",
                "hint": "After doubling (`20`) and adding `3 ** 2` (`9`), `puntos` equals `29`; `29 // 7` gives `4` and `29 % 7` gives `1`."
              }
            }
          }
        },
        "Cadenas y f-strings": {
          "title": "Strings and f-strings",
          "content": {
            "theory": "A `str` is an immutable sequence of Unicode characters. Methods such as `.strip()` and `.lower()` return new strings. Use zero-based indexes and slices such as `text[start:end]`. An f-string, written as `f\"...{value}...\"`, inserts values and supports formatting such as `{price:.2f}`.",
            "context": "Actual data from CSV files, forms, or logs often arrive with extra spaces, inconsistent capitalization, and fixed separators. Cleaning and formatting them with f-strings allows you to present consistent receipts, reports and identifiers.",
            "comparison": "- Calling `texto.strip()` without reassigning (`texto = texto.strip()`) leaves `texto` intact because the strings are immutable.\n- Trying to modify a character with `texto[0] = \"A\"` throws `TypeError`.\n- In `texto[1:4]`, the character at index `4` is left out; To reverse a string the idiom `texto[::-1]` is used.",
            "instructions": "Trim the outer spaces from `entry = \"  Ada_Lovelace  \"`, convert it to lowercase in `user`, and print it.",
            "examples": {
              "py-u1-l3-ejemplo-1": {
                "title": "Cleaning, splitting and slicing code",
                "explanation": "Normalizes a line with spaces and dashes and extracts its components."
              },
              "py-u1-l3-ejemplo-2": {
                "title": "f-strings with number formatting and alignment",
                "explanation": "Formats prices with two decimal places and identifiers with leading zeros."
              }
            },
            "exercises": {
              "py-u1-l3-ex1": {
                "title": "Normalize a username",
                "prompt": "Clean up `entrada = \"  Ada_Lovelace  \"` by removing the outer spaces and converting it to lowercase in `usuario`, then print it.",
                "hint": "You can chain `entrada.strip().lower()`."
              },
              "py-u1-l3-ex2": {
                "title": "Extract prefix and suffix with slicing",
                "prompt": "Given `referencia = \"DEV-2026-AR\"`, extract the first 3 characters in `area` and the last 2 in `pais` using slicing, and print `Area: DEV | Pais: AR`.",
                "hint": "`referencia[:3]` takes the first three characters and `referencia[-2:]` takes the last two."
              },
              "py-u1-l3-ex3": {
                "title": "Fix forgotten immutability and replacement",
                "prompt": "The following program attempts to remove `\"#\"` and convert the dashes to spaces above `etiqueta = \"  #python-basico  \"`, but prints the original text unchanged. Correct it to print `Python Basico`.",
                "hint": "Remap `etiqueta = ...` with each transformation or chain them together into a single mapping."
              },
              "py-u1-l3-ex4": {
                "title": "Format invoice line from raw text",
                "prompt": "You receive `linea = \" 9 ; cuaderno ; 12.5 \"`. It separates its fields by `\";\"`, clears spaces around the name, converts the numbers, and displays exactly `Item 009 - Cuaderno: $12.50`.",
                "hint": "After `partes = linea.split(\";\")`, use `int(partes[0].strip())`, `partes[1].strip().title()`, and `float(partes[2].strip())`."
              }
            }
          }
        },
        "Booleanos, `None` y conversiones seguras": {
          "title": "Booleans, `None`, and safe conversions",
          "content": {
            "theory": "The `bool` type has two values: `True` and `False`. Empty strings and collections, zero, `False`, and `None` are falsy; most other values are truthy. `None` represents an absent value and is checked idiomatically with `is None`. Convert explicitly with `int()`, `float()`, `str()`, and `bool()`; Python does not combine strings and numbers implicitly.",
            "context": "Before making decisions or saving records, programs receive text that must be converted to numbers, optional values represented with `None`, and collections that may be empty. Understanding *truthiness* and identity with `is None` avoids subtle validation errors.",
            "comparison": "- `int(\"3.5\")` launches `ValueError`; first converts to `float(\"3.5\")` if the text includes decimals.\n- `bool(\"0\")` is `True` (it is text of length 1), while `bool(0)` is `False`.\n- Compare to `is None` checks identity of unique object `None`; using `==` works on simple types but may fail with custom objects.",
            "instructions": "Given `units_text = \"4\"` and `price_text = \"7.5\"`, convert them to suitable numeric types, calculate `total`, and print its value and type.",
            "examples": {
              "py-u1-l4-ejemplo-1": {
                "title": "Conversions between text, integers, floats and booleans",
                "explanation": "Compares valid conversions and shows the difference between `bool(0)` and `bool(\"0\")`."
              },
              "py-u1-l4-ejemplo-2": {
                "title": "Using None as an optional value marker",
                "explanation": "Shows how to distinguish between a discount of `0` and an unassigned discount (`None`)."
              }
            },
            "exercises": {
              "py-u1-l4-ex1": {
                "title": "Add converted numeric texts",
                "prompt": "You have `unidades_txt = \"4\"` and `precio_txt = \"7.5\"`. Converts each data to the appropriate type, calculates `total`, and displays its value along with its type name (`float`).",
                "hint": "Multiply `int(unidades_txt) * float(precio_txt)`."
              },
              "py-u1-l4-ex2": {
                "title": "Check None and truthiness of fields",
                "prompt": "Evaluates three pieces of information in a profile: `apodo = None`, `bio = \"\"`, and `puntos = 15`. Prints on three lines if `apodo` is `None`, if `bio` has content (`bool(bio)`), and if `puntos` is non-zero (`bool(puntos)`).",
                "hint": "Use `print(apodo is None)`, `print(bool(bio))` and `print(bool(puntos))`."
              },
              "py-u1-l4-ex3": {
                "title": "Debug decimal and bool conversion error(\"False\")",
                "prompt": "The next block attempts to get the integer part of `\"12.9\"` (`12`) and check whether `activo_txt = \"False\"` represents true or false by explicitly comparing it to `\"True\"`. Correct the two wrong lines.",
                "hint": "Converts `\"12.9\"` first with `float(...)` and then with `int(...)`; for `es_activo`, compare `activo_txt == \"True\"`."
              },
              "py-u1-l4-ex4": {
                "title": "Count figures of a product and detect missing data",
                "prompt": "Given `lote_txt = \"25\"`, `factor_txt = \"4\"`, and `nota = None`, calculate the integer product (`100`), convert that result to text to get how many digits it has with `len()`, and print on a line `Producto: 100 | Cifras: 3 | Con nota: False`.",
                "hint": "`con_nota = nota is not None` and `cifras = len(str(producto))`."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 1 Exam: Fundamentals and basic data",
        "description": "Validates the domain of `print()`, variables, arithmetic, strings, f-strings, `None`, and type conversions. Passing this exam grants **100 XP** and unlocks **Unit 2**.",
        "theoryQuestions": {
          "py-u1-q1": {
            "prompt": "What is the exact output of the following fragment?",
            "options": [
              "A-B!\\nC",
              "A-B!C",
              "A B!C",
              "A-B\\n!C"
            ],
            "explanation": "`sep=\"-\"` separates `\"A\"` and `\"B\"` with a hyphen; `end=\"!\"` replaces the final line break with `\"!\"`, so `\"C\"` is printed immediately on the same line."
          },
          "py-u1-q2": {
            "options": [
              "6 (int)",
              "6.5 (float)",
              "6.0 (float)",
              "5.0 (float)"
            ],
            "explanation": "`9 // 2` produces `4` (`int`) and `8 / 4` produces `2.0` (`float`). By adding `int` + `float`, Python promotes the result to `6.0` (`float`).",
            "prompt": "What value and type does the `9 // 2 + 8 / 4` expression produce?"
          },
          "py-u1-q3": {
            "prompt": "What does this code show in the console?",
            "options": [
              "6",
              "7",
              "0",
              "8"
            ],
            "explanation": "Because `str` is immutable, `curso.strip()` returns a new string but does not modify `curso`, which is still 8 characters long including the two spaces."
          },
          "py-u1-q4": {
            "options": [
              "bool(\"0\")",
              "bool(\"False\")",
              "bool(0.0)",
              "bool(\" \")"
            ],
            "explanation": "`0.0` is a number equal to zero, so it is *falsy*. The other three options are non-empty strings (even `\" \"` has a space) and evaluate to `True`.",
            "prompt": "Which of the following expressions evaluates to `False`?"
          },
          "py-u1-q5": {
            "options": [
              "answer is None",
              "respuesta == \"None\"",
              "bool(respuesta) == False",
              "int(respuesta) == 0"
            ],
            "explanation": "`is None` compares the identity against the unique object `None`; `bool(respuesta) == False` would confuse `None` with `0` or `\"\"`.",
            "prompt": "What is the recommended way in Python to check if `respuesta` has no value assigned (`None`)?"
          }
        },
        "practicalTasks": {
          "py-u1-p1": {
            "title": "Shipping Label Analyzer",
            "prompt": "Given the string `paquete = \"  mx-07-express  \"`, clean it and convert it to uppercase, extract the country code (`MX`) and the number (`07`) with slicing or `.split(\"-\")`, add `3` to the integer and display `MX | Lote: 10 | EXPRESS`.",
            "hint": "After `partes = paquete.strip().upper().split(\"-\")`, convert `partes[1]` with `int()` and add `3`."
          },
          "py-u1-p2": {
            "title": "Distribution calculator and receipt format",
            "prompt": "You have `monto_txt = \"125\"`, `personas_txt = \"4\"` and `propina = None`. Converts the amounts, calculates the entire fee per person (`//`) and the leftover cent/unit (`%`), and displays exactly two lines:\n`Cuota: 31 | Resto: 1`\n`Sin propina: True`",
            "hint": "Calculates `cuota = monto // personas`, `resto = monto % personas` and `sin_propina = propina is None`."
          }
        }
      }
    },
    "control-de-flujo": {
      "title": "Conditions and decisions",
      "description": "Compare values and choose which instructions to run with `if`, `elif`, and `else`.",
      "lessons": {
        "Condicionales `if`, `elif` y `else`": {
          "title": "`if`, `elif`, and `else` conditionals",
          "content": {
            "theory": "Indentation defines a Python block, usually with four spaces. An `if` runs its block when its condition is truthy. Use `elif` for additional alternatives and an optional final `else` as a fallback. Python runs only the first matching branch, so order threshold checks from most specific to broadest. Chained comparisons such as `10 <= age <= 20` are supported.",
            "context": "Shipping rates by weight, temperature categories, rating ranges, or order statuses depend on ordered thresholds. Writing conditions in the correct order and without overlapping prevents a case from falling into the wrong branch.",
            "comparison": "- Using several `if` in a row instead of `if`/`elif` causes multiple branches to be executed when one condition includes another (for example `puntaje >= 90` and `puntaje >= 70`).\n- Forgetting `:` at the end of `if`, `elif` or `else` results in `SyntaxError`.\n- Using `=` instead of `==` inside a `if` also produces `SyntaxError` in Python (protecting against accidental assignments).",
            "instructions": "Given `battery = 15`, print `\"Charge soon\"` when `battery < 20` and `\"Normal level\"` otherwise.",
            "examples": {
              "py-u2-l1-ejemplo-1": {
                "title": "Sorting rates by range with if/elif/else",
                "explanation": "Evaluate weight thresholds in ascending order to calculate shipping cost."
              },
              "py-u2-l1-ejemplo-2": {
                "title": "Chained comparisons to validate schedules",
                "explanation": "Checks if an hour is within the work day using `9 <= hora <= 18`."
              }
            },
            "exercises": {
              "py-u2-l1-ex1": {
                "title": "Simple battery alert",
                "prompt": "Given `bateria = 15`, print `\"Cargar pronto\"` if `bateria < 20` and `\"Nivel normal\"` otherwise.",
                "hint": "Remember the colon `:` after the condition and after `else`, plus 4 indent spaces."
              },
              "py-u2-l1-ex2": {
                "title": "Sort temperature with chained comparison",
                "prompt": "For `grados = 22`, prints `\"Frio\"` if it is less than `10`, `\"Templado\"` if it is between `10` and `25` inclusive (using chained comparison), and `\"Calido\"` if it exceeds `25`.",
                "hint": "Write `elif 10 <= grados <= 25:` in the second branch."
              },
              "py-u2-l1-ex3": {
                "title": "Debug incorrect order of thresholds",
                "prompt": "For `puntaje = 95`, the current code prints `B` and `C` instead of printing only `A` (A from 90, B from 75, C below 75). Reorder the conditions and use `elif` and `else` to print only `A`.",
                "hint": "It evaluates the highest threshold first (`puntaje >= 90`) and chains the rest with `elif` and `else`."
              },
              "py-u2-l1-ex4": {
                "title": "Shipping Calculator with Edge Validation",
                "prompt": "Given `distancia = 12`, assign `costo = 0` if `distancia <= 0`, `\"Local\"` (`costo = 5`) if `1 <= distancia <= 10`, `\"Regional\"` (`costo = 12`) if `11 <= distancia <= 50`, or `\"Nacional\"` (`costo = 25`) otherwise. Print `Zona: Regional | Costo: $12`.",
                "hint": "Store `zona` and `costo` inside each branch and use a single f-string at the end: `print(f\"Zona: {zona} | Costo: ${costo}\")`."
              }
            }
          }
        },
        "Operadores lógicos y ternarios": {
          "title": "Logical and conditional expressions",
          "content": {
            "theory": "The `and` and `or` operators short-circuit: they stop as soon as the result is known and may return an operand rather than a Boolean. `not` reverses truthiness. A conditional expression, `value_if_true if condition else value_if_false`, chooses one value in a single expression. Use `is None` when checking for the absence of a value so valid values such as `0` are not mistaken for missing data.",
            "context": "Authorization rules, search filters, and backup values (`alias or \"Invitado\"`) are constructed by combining logical operators. Knowing the short circuit prevents errors such as dividing by zero or accessing attributes of `None`.",
            "comparison": "- `es_admin or es_editor and esta_activo` evaluates to `es_admin or (es_editor and esta_activo)` because `and` has higher precedence than `or`; if you wanted `(es_admin or es_editor) and esta_activo`, you need parentheses.\n- Typing `condicion ? a : b` fails with `SyntaxError`: Python syntax is `a if condicion else b`.\n- Using `valor or 10` when `0` is valid data discards `0` because `0` is *falsy*; for `None` it is safer `10 if valor is None else valor`.",
            "instructions": "Given `tiene_ticket = True`, `edad = 21`, and `suspendido = False`, set `acceso` to `True` only when the person has a ticket, is at least 18, and is not suspended. Print `acceso`.",
            "examples": {
              "py-u2-l2-ejemplo-1": {
                "title": "Safe short circuit and backup values",
                "explanation": "Avoid division by zero and select a display name with `or`."
              },
              "py-u2-l2-ejemplo-2": {
                "title": "Ternary expression and grouping with parentheses",
                "explanation": "It decides permissions by combining roles and calculates a label text in one line."
              }
            },
            "exercises": {
              "py-u2-l2-ex1": {
                "title": "Access door with and and not",
                "prompt": "Given `tiene_ticket = True`, `edad = 21` and `suspendido = False`, calculate `acceso = True` only if you have a ticket, are 18 years or older and are not suspended. Print `acceso`.",
                "hint": "`acceso = tiene_ticket and edad >= 18 and not suspendido`."
              },
              "py-u2-l2-ex2": {
                "title": "Shipping label with ternary expression",
                "prompt": "Given `compra = 65` and `es_socio = False`, map into a single ternary expression `costo_envio = 0` if `compra >= 50 or es_socio`, or `8` otherwise. Print `Envio: $0`.",
                "hint": "`costo_envio = 0 if (compra >= 50 or es_socio) else 8`."
              },
              "py-u2-l2-ex3": {
                "title": "Fix precedence trap and short circuit",
                "prompt": "The code is intended to authorize a user if it is `\"admin\"` or `\"soporte\"`, **and also** has `intentos > 0` and `20 // intentos >= 4`. It currently fails with `ZeroDivisionError` when `intentos = 0` and evaluates precedence incorrectly. Correct it by holding `rol = \"admin\"` and `intentos = 0` so that it prints `False`.",
                "hint": "Put `(rol == \"admin\" or rol == \"soporte\")` in parentheses and check `intentos > 0` **before** `20 // intentos >= 4`."
              },
              "py-u2-l2-ex4": {
                "title": "Normalizer with valid 0 value vs None",
                "prompt": "You have `nombre = \"\"` and `descuento = 0` (where `0` is a real discount, but `None` would mean using `10`). Use `or` to get `cliente = \"Invitado\"` when `nombre` is empty, and a ternary with `is None` to keep `0` in `descuento_final`. Print `Invitado -> 0%`.",
                "hint": "`cliente = nombre or \"Invitado\"` and `descuento_final = 10 if descuento is None else descuento`."
              }
            }
          }
        },
        "Coincidencia estructural con `match / case`": {
          "title": "Structural pattern matching with `match / case`",
          "content": {
            "theory": "`match` compares a value against `case` patterns from top to bottom and runs the first pattern that matches. Literal patterns match exact values, `|` combines alternatives, `_` catches any remaining value, and sequence patterns can unpack tuples. A guard such as `if condicion` adds a condition to a pattern; put specific patterns before broad ones.",
            "context": "Interpreting text commands, HTTP status codes, or events structured like `(\"mover\", x, y)` with long strings of `if/elif` becomes verbose. `match / case` verifies the form and content of the data in a single readable step.",
            "comparison": "- Writing a name without quotes like `case EXITO:` (if it doesn't have a period, for example `Estado.EXITO`) does not compare against a variable: it **captures** any value in a new variable called `EXITO`, overshadowing the lower cases. Use quoted literals or dotted constants (`Enum`).\n- Placing `case _:` at the beginning captures all values ​​and prevents subsequent branches from being executed (`SyntaxError` per irrefutable pattern in Python).\n- Confusing `or` with `|`: within `case`, the alternatives are separated with `|`, not with `or`.",
            "instructions": "Given `comando = \"stop\"`, use `match / case` to print `\"Iniciando\"` for `\"start\"` or `\"run\"`, `\"Deteniendo\"` for `\"stop\"` or `\"quit\"`, and `\"Desconocido\"` for any other value.",
            "examples": {
              "py-u2-l3-ejemplo-1": {
                "title": "Literal patterns, | and wildcard _",
                "explanation": "Classifies HTTP codes using alternatives combined with `|`."
              },
              "py-u2-l3-ejemplo-2": {
                "title": "Unpacking tuples and if guards",
                "explanation": "Interprets movement or jump commands validating the amount with a guard."
              }
            },
            "exercises": {
              "py-u2-l3-ex1": {
                "title": "Command menu with | and _",
                "prompt": "Given `comando = \"stop\"`, use `match / case` to print `\"Iniciando\"` before `\"start\"` or `\"run\"`, `\"Deteniendo\"` before `\"stop\"` or `\"quit\"`, and `\"Desconocido\"` in any other case.",
                "hint": "Groups options with `case \"start\" | \"run\":` and `case \"stop\" | \"quit\":`."
              },
              "py-u2-l3-ex2": {
                "title": "Unpack a 2D or 3D point",
                "prompt": "Given `coordenada = (4, 9)`, use `match` to distinguish between `(0, 0)` (prints `\"Origen\"`), any 2-element tuple `(x, y)` (prints `\"2D: x=4, y=9\"`), a 3-element tuple `(x, y, z)` or any other data (`\"Formato no valido\"`).",
                "hint": "Place `case (0, 0):` before `case (x, y):` so that the origin is not captured by the general case."
              },
              "py-u2-l3-ex3": {
                "title": "Correct capturing pattern and guard order",
                "prompt": "For `operacion = (\"retiro\", -20)`, the code erroneously prints `Retiro procesado: -20` because the unguarded branch appears before the negative guard. Reorders or adjusts guards to validate `<= 0` amounts and display `Monto invalido`.",
                "hint": "More specific branches (guarded `if monto <= 0`) should be evaluated before the general pattern `(\"retiro\", monto)`."
              },
              "py-u2-l3-ex4": {
                "title": "Structured notification dispatcher",
                "prompt": "You have `mensaje = [\"alerta\", \"CPU\", 92]`. Write a `match mensaje:` that covers:\n- `[\"ok\", servicio]` -> print `f\"{servicio}: normal\"`\n- `[\"alerta\" | \"critico\", servicio, nivel] if nivel >= 90` -> print `f\"URGENTE {servicio}: {nivel}%\"`\n- `[\"alerta\" | \"critico\", servicio, nivel]` -> print `f\"Aviso {servicio}: {nivel}%\"`\n- `_` -> print `\"Mensaje ignorado\"`",
                "hint": "Use square brackets or parentheses in the `case` (Python treats both as sequence patterns); put the branch with `if nivel >= 90` before the general notice branch."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 2 Quiz: Decisions and Flow Logic",
        "description": "Evaluate decisions with `if`/`elif`/`else`, chained comparisons, logical short circuit, ternaries, and `match / case`. Passing this exam grants **120 XP** and unlocks **Unit 3**.",
        "theoryQuestions": {
          "py-u2-q1": {
            "prompt": "What does this code print?",
            "options": [
              "First and Second",
              "Second",
              "first",
              "Third"
            ],
            "explanation": "`elif` is only evaluated if the previous conditions were false. Since `15 > 5` is true, print `Primero` and skip `elif` and `else`."
          },
          "py-u2-q2": {
            "options": [
              "true",
              "False",
              "5",
              "TypeError"
            ],
            "prompt": "What does the `3 < 5 <= 5` expression return in Python?",
            "explanation": "Python interprets it as `(3 < 5) and (5 <= 5)`, and both comparisons are true."
          },
          "py-u2-q3": {
            "options": [
              "Throws IndexError when evaluating list[0]",
              "Returns []",
              "Returns True",
              "Returns False without evaluating list[0]"
            ],
            "prompt": "If `lista = []`, what happens when `len(lista) > 0 and lista[0] == \"x\"` is evaluated?",
            "explanation": "`len(lista) > 0` is `False`; for short circuit, `and` returns `False` immediately without evaluating the second operand."
          },
          "py-u2-q4": {
            "options": [
              "note >= 6 ? \"Aprobado\" : \"Reprobado\"",
              "\"Aprobado\" if nota >= 6 else \"Reprobado\"",
              "if nota >= 6 then \"Aprobado\" else \"Reprobado\"",
              "(\"Aprobado\" else \"Reprobado\") if nota >= 6"
            ],
            "prompt": "Which of these expressions maps `\"Aprobado\"` if `nota >= 6` and `\"Reprobado\"` otherwise?",
            "explanation": "The conditional expression in Python always follows the format `valor_verdadero if condicion else valor_falso`."
          },
          "py-u2-q5": {
            "options": [
              "Compares state against a global variable called active",
              "Throws NameError if active does not exist",
              "Acts as a capture pattern that matches any value and saves it as active",
              "Only matches if status is boolean True"
            ],
            "explanation": "In `match/case`, a dotless simple identifier is an irrefutable capture variable that matches any value.",
            "prompt": "In a `match estado:` block, what does `case activo:` do if `activo` is a simple name without quotes or periods?"
          }
        },
        "practicalTasks": {
          "py-u2-p1": {
            "title": "Access validator with schedule and backup",
            "prompt": "Given `usuario = \"\"`, `hora = 16` and `suspendido = False`, use `or` to get `nombre = \"Invitado\"` if `usuario` is empty, check if `8 <= hora <= 20` and `not suspendido`, and use a ternary expression to print `Invitado: Acceso permitido` or `Invitado: Acceso denegado`.",
            "hint": "`nombre = usuario or \"Invitado\"`, then `valido = 8 <= hora <= 20 and not suspendido` and a ternary for the state."
          },
          "py-u2-p2": {
            "title": "Cart command processor with match/case",
            "prompt": "Given `orden = (\"agregar\", \"Libro\", 3)`, implement a `match orden:` that covers:\n- `(\"vaciar\",)` -> print `\"Carrito vacio\"`\n- `(\"agregar\" | \"quitar\", item, cant) if cant <= 0` -> print `\"Cantidad invalida\"`\n- `(\"agregar\", item, cant)` -> print `f\"Agregado {cant}x {item}\"`\n- `(\"quitar\", item, cant)` -> print `f\"Quitado {cant}x {item}\"`\n- `_` -> print `\"Orden desconocida\"`",
            "hint": "Write the branch with `if cant <= 0` before the `\"agregar\"` and `\"quitar\"` branches."
          }
        }
      }
    },
    "bucles-e-iteracion": {
      "title": "Loops and iteration",
      "description": "Repeat instructions with `for` and `while`, and control each iteration with `break` and `continue`.",
      "lessons": {
        "Bucle `for` y `range()`": {
          "title": "The `for` loop and `range()`",
          "content": {
            "theory": "A `for` loop visits each item in an iterable. `range(start, stop, step)` produces integers up to, but not including, `stop`; a negative step counts backward. Initialize accumulators before the loop and update them during each iteration. Use `_` when the repeated value itself is not needed.",
            "context": "Process collections and reports in a repeatable manner, controlling the journey and its borderline cases.",
            "comparison": "An explicit loop facilitates step-by-step debugging; an understanding expresses a small transformation. Checks limits and empty collections.",
            "instructions": "Print `Pulse OK` exactly three times, one message per line, using `for` and `range(3)`.",
            "examples": {
              "py-u3-l1-ejemplo-1": {
                "title": "Accumulate readings",
                "explanation": "Add the elements of a list."
              },
              "py-u3-l1-ejemplo-2": {
                "title": "Repeat an action",
                "explanation": "range limits the number of repetitions."
              }
            },
            "exercises": {
              "py-u3-l1-ex1": {
                "title": "Print a label three times",
                "prompt": "Prints Pulse OK exactly 3 times, once per line, with range(3).",
                "hint": "Use for _ in range(3) and place print inside the block."
              },
              "py-u3-l1-ex2": {
                "title": "Count high temperatures",
                "prompt": "Count temperatures greater than 25 in [18, 27, 31, 25].",
                "hint": "Scrolls through the list and increments the counter when temp > 25."
              },
              "py-u3-l1-ex3": {
                "title": "Correct the accumulator",
                "prompt": "Add the integers 1 to 5 inclusive and show 15.",
                "hint": "Initialize total before the loop and use range(1, 6)."
              },
              "py-u3-l1-ex4": {
                "title": "Countdown with negative step",
                "prompt": "Go through 10, 8, 6, 4 and 2, skipping 4.",
                "hint": "Use continue before print when n is 4."
              }
            }
          }
        },
        "Bucle `while`, `break`, `continue` y `else` en bucles": {
          "title": "The `while` loop, `break`, `continue`, and loop `else`",
          "content": {
            "theory": "A `while` loop repeats while its condition is true, so update its state to guarantee progress. `break` ends the loop and `continue` skips to the next iteration. A loop `else` runs only when the loop finishes without `break`; this is useful for distinguishing a search that found a result from one that exhausted its range.",
            "context": "Process collections and reports in a repeatable manner, controlling the journey and its borderline cases.",
            "comparison": "An explicit loop facilitates step-by-step debugging; an understanding expresses a small transformation. Checks limits and empty collections.",
            "instructions": "Advance `valor` by 10 until it reaches at least 40, count the iterations, and print the count.",
            "examples": {
              "py-u3-l2-ejemplo-1": {
                "title": "Advance to the threshold",
                "explanation": "Updates the value and counter on each spin."
              },
              "py-u3-l2-ejemplo-2": {
                "title": "Find a divider",
                "explanation": "else indicates that the loop ended without finding a divisor."
              }
            },
            "exercises": {
              "py-u3-l2-ex1": {
                "title": "Count steps up to forty",
                "prompt": "Start at 10, add 10 until you reach 40 and show the turns.",
                "hint": "On each lap you update value and steps."
              },
              "py-u3-l2-ex2": {
                "title": "Add multiples without thirty",
                "prompt": "Add 10, 20, 40 and 50; skip 30 using continue.",
                "hint": "Skip 30 before adding m to total."
              },
              "py-u3-l2-ex3": {
                "title": "Print one to five without three",
                "prompt": "Display 1, 2, 4 and 5 with while and continue.",
                "hint": "Increase before jumping the value 3."
              },
              "py-u3-l2-ex4": {
                "title": "Detect a cousin with for else",
                "prompt": "Test if 29 has a divisor; shows prime if it doesn't have it.",
                "hint": "Align else with for and use break when finding divisor."
              }
            }
          }
        },
        "`enumerate()`, `zip()`, `any()` y `all()`": {
          "title": "`enumerate()`, `zip()`, `any()`, and `all()`",
          "content": {
            "theory": "`enumerate(iterable, start=1)` yields an index together with each item. `zip` combines parallel iterables and stops at the shortest one. `any` is true when at least one item is truthy; `all` is true only when every item is truthy, and `all([])` is true. These iterators avoid manual indexing and keep related values together.",
            "context": "Process collections and reports in a repeatable manner, controlling the journey and its borderline cases.",
            "comparison": "An explicit loop facilitates step-by-step debugging; an understanding expresses a small transformation. Checks limits and empty collections.",
            "instructions": "Number the tasks starting at 1 and print each as `number. task` using `enumerate(tareas, start=1)`.",
            "examples": {
              "py-u3-l3-ejemplo-1": {
                "title": "Number tasks",
                "explanation": "enumerate produces number and element in one pass."
              },
              "py-u3-l3-ejemplo-2": {
                "title": "Combine parallel lists",
                "explanation": "zip matches prices and quantities to calculate the total."
              }
            },
            "exercises": {
              "py-u3-l3-ex1": {
                "title": "Number tasks",
                "prompt": "Print tasks numbered from 1 with number format. task.",
                "hint": "Use enumerate(tasks, start=1)."
              },
              "py-u3-l3-ex2": {
                "title": "Calculate a zip purchase",
                "prompt": "With prices [12, 5] and quantities [3, 6], calculate the total.",
                "hint": "Multiply price by quantity by going through zip."
              },
              "py-u3-l3-ex3": {
                "title": "Validate positive readings",
                "prompt": "Prints True only when reads is non-empty and all its values are positive.",
                "hint": "Combine bool(reads) with all(x > 0 for x in reads)."
              },
              "py-u3-l3-ex4": {
                "title": "List products with stock",
                "prompt": "Number from 1 only products with stock greater than zero.",
                "hint": "Use enumerate(zip(...), start=1) and filter quantity > 0."
              }
            }
          }
        },
        "Comprensiones de listas, conjuntos y diccionarios": {
          "title": "List, set, and dictionary comprehensions",
          "content": {
            "theory": "Comprehensions build a collection from an iterable in one expression. An `if` clause filters items; set comprehensions remove duplicates, while dictionary comprehensions calculate a value for each key. Prefer a regular loop when a comprehension becomes difficult to read.",
            "context": "Process collections and reports in a repeatable manner, controlling the journey and its borderline cases.",
            "comparison": "An explicit loop facilitates step-by-step debugging; an understanding expresses a small transformation. Checks limits and empty collections.",
            "instructions": "Remove surrounding spaces, convert each input to lowercase, and discard empty values from the provided list.",
            "examples": {
              "py-u3-l4-ejemplo-1": {
                "title": "Clear tags",
                "explanation": "Filters gaps and normalizes text."
              },
              "py-u3-l4-ejemplo-2": {
                "title": "Price index",
                "explanation": "zip relates fruits with prices."
              }
            },
            "exercises": {
              "py-u3-l4-ex1": {
                "title": "Normalize inputs",
                "prompt": "Removes spaces, converts to lowercase and discards voids.",
                "hint": "Use strip and lower; filter with if e.strip()."
              },
              "py-u3-l4-ex2": {
                "title": "Create price dictionary",
                "prompt": "Match pear, grape and kiwi with prices 3, 5 and 4.",
                "hint": "Use dictionary comprehension with zip."
              },
              "py-u3-l4-ex3": {
                "title": "Clean negatives and keep unique",
                "prompt": "Replaces negatives with 0 in [-3, 4, -1, 4, 2] and displays sorted uniques.",
                "hint": "Creates a set understanding with conditional value."
              },
              "py-u3-l4-ex4": {
                "title": "Create record views",
                "prompt": "Prints the approved list and unique names in uppercase, sorted.",
                "hint": "Use a list comprehension and a set comprehension. Order the set before printing."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit Quiz: Loops and Iteration",
        "description": "Assesses conceptual understanding and executable application of Loops and Iteration. Passing unlocks the next unit and grants XP.",
        "theoryQuestions": {
          "py-u3-concept-1": {
            "prompt": "What is the last value visited by range(1, 5)?",
            "options": [
              "5",
              "1",
              "0",
              "4"
            ],
            "explanation": "The upper limit of range is excluded."
          },
          "py-u3-concept-2": {
            "prompt": "What prevents a while from updating its counter?",
            "options": [
              "Let the block be executed once",
              "Let there be a condition",
              "May the condition remain true forever",
              "That the variable has an integer"
            ],
            "explanation": "The progress of the state must cause the condition to become false."
          },
          "py-u3-concept-3": {
            "prompt": "What does break do inside a loop?",
            "options": [
              "Skip only the current iteration",
              "Finish the closest loop",
              "Restart the program",
              "Returns a list"
            ],
            "explanation": "break immediately exits the current loop."
          },
          "py-u3-concept-4": {
            "prompt": "What does continue do inside a loop?",
            "options": [
              "Go to the next iteration",
              "Finish all loops",
              "Stops the interpreter",
              "Repeat the previous iteration"
            ],
            "explanation": "continue skips the rest of the body for that round."
          },
          "py-u3-concept-5": {
            "prompt": "What starts range(2, 9, 2)?",
            "options": [
              "2, 4, 6, 8, 9",
              "0, 2, 4, 6, 8",
              "2, 3, 4, 5, 6, 7, 8",
              "2, 4, 6 and 8"
            ],
            "explanation": "The range includes start, excludes end, and advances by step."
          }
        },
        "practicalTasks": {
          "py-u3-exam-practica-1": {
            "title": "Solve an integrated case",
            "prompt": "Implements sum_up to add all positive integers up to and including the limit. The editor evaluates the function with 6 and displays the return value.",
            "hint": "Go from 1 to limit + 1 and accumulate each number."
          },
          "py-u3-exam-practica-2": {
            "title": "Verify a new case",
            "prompt": "Implements count_evens to count how many positive even numbers there are up to and including the limit. The editor evaluates the function to 0 and displays the return value.",
            "hint": "It runs through the range and increments the counter when the remainder when dividing by 2 is zero."
          }
        }
      }
    },
    "funciones-y-alcance": {
      "title": "Functions",
      "description": "Organize reusable code with functions, parameters, return values, and local scope.",
      "lessons": {
        "Definición de funciones, `return` y múltiples retornos": {
          "title": "Function definitions, `return`, and multiple return values",
          "content": {
            "theory": "`def` creates a reusable block, and parameters receive its input values. `return` sends a result to the caller and ends the function. A function can return a tuple to communicate related results; the caller can unpack that tuple into separate names.",
            "context": "Functions isolate business rules and allow you to test results with different inputs.",
            "comparison": "Returns data for the caller to decide how to display it. Use explicit parameters and check limit values ​​before reusing the function.",
            "instructions": "Define `celsius_a_fahrenheit(c)` and print the conversion of 25 degrees Celsius.",
            "examples": {
              "py-u4-l1-ejemplo-1": {
                "title": "Convert temperature",
                "explanation": "The function calculates and returns the result for reuse."
              },
              "py-u4-l1-ejemplo-2": {
                "title": "Return two statistics",
                "explanation": "A tuple allows minimum and maximum to be returned together."
              }
            },
            "exercises": {
              "py-u4-l1-ex1": {
                "title": "Convert degrees Celsius",
                "prompt": "Defines celsius_a_fahrenheit(c) and shows the conversion of 25 degrees.",
                "hint": "Returns c * 9 / 5 + 32."
              },
              "py-u4-l1-ex2": {
                "title": "Return minimum and maximum",
                "prompt": "Returns and unpacks min and max of [14, 3, 27]; shows both values.",
                "hint": "Returns min(numbers), max(numbers)."
              },
              "py-u4-l1-ex3": {
                "title": "Return the price with VAT",
                "prompt": "Implements apply_iva to return the price with 21% VAT rounded to 2 decimal places.",
                "hint": "Use return round(price * 1.21, 2), not print inside the function."
              },
              "py-u4-l1-ex4": {
                "title": "Separate and normalize a name",
                "prompt": "Create separate_name(text) that returns capitalized first and last name; Try it with extra spaces.",
                "hint": "Use strip(), title() and split(), then return both parts."
              }
            }
          }
        },
        "Parámetros por defecto, con nombre, `*args` y `**kwargs`": {
          "title": "Default and keyword parameters, `*args`, and `**kwargs`",
          "content": {
            "theory": "A parameter with a default makes an option optional, and keyword arguments make calls clearer. `*args` gathers extra positional arguments into a tuple; `**kwargs` gathers named options into a dictionary. Avoid mutable default values such as lists because the same object is reused across calls.",
            "context": "Functions isolate business rules and allow you to test results with different inputs.",
            "comparison": "Returns data for the caller to decide how to display it. Use explicit parameters and check limit values ​​before reusing the function.",
            "instructions": "Implement `total(base, descuento=0.1, impuesto=0.1)` and print the total for a base of 100.",
            "examples": {
              "py-u4-l2-ejemplo-1": {
                "title": "Configurable discount and tax",
                "explanation": "The default values avoid repeating common options."
              },
              "py-u4-l2-ejemplo-2": {
                "title": "Average variable arguments",
                "explanation": "*values allows you to receive zero or more numbers."
              }
            },
            "exercises": {
              "py-u4-l2-ex1": {
                "title": "Calculate total with options",
                "prompt": "Implements total(base, discount=0.1, tax=0.1) and displays the base 100 total.",
                "hint": "Multiply base by (1 - discount) and by (1 + tax), rounding to 2 decimal places."
              },
              "py-u4-l2-ex2": {
                "title": "Averaging variable arguments",
                "prompt": "Defines average(*values); returns 0.0 with no arguments and the average with two decimal places otherwise.",
                "hint": "If not values, return 0.0; If not, divide sum by len."
              },
              "py-u4-l2-ex3": {
                "title": "Avoid a shared list",
                "prompt": "Fix add(tag, list=None) so that each call without a list receives its own list.",
                "hint": "Use list[str] | None = None and initializes a new list when it is None."
              },
              "py-u4-l2-ex4": {
                "title": "Format product options",
                "prompt": "Defines tab(name, tags, **attributes) with format name [tags] (attributes).",
                "hint": "Join tags with a comma and loop through attributes.items() to form key=value."
              }
            }
          }
        },
        "Alcance LEGB, lambdas y closures": {
          "title": "LEGB scope, lambdas, and closures",
          "content": {
            "theory": "Python resolves names in Local, Enclosing, Global, then Built-in scope (LEGB). A closure retains values from its enclosing scope after that scope has returned. `nonlocal` allows a nested function to reassign an enclosing name. A `lambda` is useful for a small expression such as a sorting key.",
            "context": "Functions isolate business rules and allow you to test results with different inputs.",
            "comparison": "Returns data for the caller to decide how to display it. Use explicit parameters and check limit values ​​before reusing the function.",
            "instructions": "Implement `crear_etiquetador(prefijo)` so it returns a function that formats text as `[prefix] text`. Create `INFO` and `WARN` labelers and print both requested messages.",
            "examples": {
              "py-u4-l3-ejemplo-1": {
                "title": "Create taggers",
                "explanation": "The inner function retains the prefix received by the outer function."
              },
              "py-u4-l3-ejemplo-2": {
                "title": "Sort by points",
                "explanation": "lambda extracts a key to sort objects."
              }
            },
            "exercises": {
              "py-u4-l3-ex1": {
                "title": "Create taggers with closure",
                "prompt": "Implements create_tager(prefix) that returns a function to produce [prefix] text.",
                "hint": "Define tag inside create_tag and return that function."
              },
              "py-u4-l3-ex2": {
                "title": "Sort users by score",
                "prompt": "Sort users by points from highest to lowest and print their names in that order.",
                "hint": "Use sorted with key=lambda u: u[\"puntos\"] and reverse=True."
              },
              "py-u4-l3-ex3": {
                "title": "Accumulator with nonlocal",
                "prompt": "Complete create_adder so that two add calls accumulate and return 3 and then 7.",
                "hint": "Declares nonlocal accumulated within add before reassigning."
              },
              "py-u4-l3-ex4": {
                "title": "Create a usage limit",
                "prompt": "Create a closure with 2 uses; returns OK (N left) as long as there are uses and Blocked afterwards.",
                "hint": "Use nonlocal remainder and discount one unit when consuming."
              }
            }
          }
        },
        "Recursividad y funciones de orden superior": {
          "title": "Recursion and higher-order functions",
          "content": {
            "theory": "A recursive function needs a base case and must make each call reduce the remaining problem. `map` transforms iterable items, `filter` selects them, and `sorted` accepts a function as its key. Higher-order functions accept or return other functions; use recursion only when it makes the structure clearer and reaches its base case.",
            "context": "Functions isolate business rules and allow you to test results with different inputs.",
            "comparison": "Returns data for the caller to decide how to display it. Use explicit parameters and check limit values ​​before reusing the function.",
            "instructions": "Implement recursive `potencia(base, exp)` without `**` or loops, then print `potencia(2, 5)` and `potencia(3, 0)`.",
            "examples": {
              "py-u4-l4-ejemplo-1": {
                "title": "Recursive power",
                "explanation": "Each call reduces the exponent to zero."
              },
              "py-u4-l4-ejemplo-2": {
                "title": "Transform with map and filter",
                "explanation": "Convert texts to numbers and keep those that exceed five."
              }
            },
            "exercises": {
              "py-u4-l4-ex1": {
                "title": "Calculate a recursive power",
                "prompt": "Implements power(base, exp) without ** or loops, and displays power(2, 5) and power(3, 0).",
                "hint": "The base case returns 1; otherwise multiply base by the call with exp - 1."
              },
              "py-u4-l4-ex2": {
                "title": "Convert and filter numbers",
                "prompt": "Convert strings to integers and retain values greater than 5 using map and filter.",
                "hint": "Apply filter to map(int, strings)."
              },
              "py-u4-l4-ex3": {
                "title": "Count characters recursively",
                "prompt": "Implements count_chars to recursively add word lengths.",
                "hint": "The empty list is the base case; Add the first length and process the rest."
              },
              "py-u4-l4-ex4": {
                "title": "Sort words by length and text",
                "prompt": "Sort the words first by ascending length and then alphabetically.",
                "hint": "Use sorted with key=lambda p: (len(p), p)."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit Exam: Functions",
        "description": "Evaluates conceptual understanding and executable application of Functions. Passing unlocks the next unit and grants XP.",
        "theoryQuestions": {
          "py-u4-concept-1": {
            "prompt": "Which statement delivers a result to the code that called a function?",
            "options": [
              "return",
              "print",
              "global",
              "pass"
            ],
            "explanation": "return returns the value and ends that call."
          },
          "py-u4-concept-2": {
            "prompt": "How does a function receive data for each call?",
            "options": [
              "Through a comment",
              "By file name",
              "Using a debugger variable",
              "Using a parameter"
            ],
            "explanation": "The parameter names the data that the argument provides when calling."
          },
          "py-u4-concept-3": {
            "prompt": "What is an argument?",
            "options": [
              "The name defined in the header",
              "The result of print",
              "The value supplied in a call",
              "A word reserved for loops"
            ],
            "explanation": "The argument provides the value that a parameter receives."
          },
          "py-u4-concept-4": {
            "prompt": "What happens when calling a function that only contains print and no explicit return?",
            "options": [
              "Returns printed text",
              "Returns None",
              "Returns True",
              "Always throws an error"
            ],
            "explanation": "Print produces output, but does not replace the return value."
          },
          "py-u4-concept-5": {
            "prompt": "Where does a local variable normally exist?",
            "options": [
              "Within the function that defines it",
              "In all modules",
              "Only in the comments",
              "In the operating system"
            ],
            "explanation": "Local scope limits the name to the body of the function."
          }
        },
        "practicalTasks": {
          "py-u4-exam-practica-1": {
            "title": "Solve an integrated case",
            "prompt": "Implements greeting to return a personalized greeting using the received name. The editor evaluates the function with \"Sam\" and displays the return value.",
            "hint": "Constructs and returns the message with an f-string."
          },
          "py-u4-exam-practica-2": {
            "title": "Verify a new case",
            "prompt": "Implement price_with_vat to return the price with a percentage rate added. The editor evaluates the function with 20, 5 and displays the return value.",
            "hint": "Convert the rate to a fraction and multiply it by the base price."
          }
        }
      }
    },
    "estructuras-de-datos": {
      "title": "Data collections",
      "description": "Group items in lists, tuples, and sets, and represent related data with dictionaries.",
      "lessons": {
        "Listas y tuplas en profundidad": {
          "title": "Lists and tuples in depth",
          "content": {
            "theory": "Lists are mutable sequences, while tuples group values that should remain unchanged. Tuples can contain nested tuples and can serve as dictionary keys when all their elements are immutable. `collections.namedtuple` and `typing.NamedTuple` give tuple fields readable names while preserving unpacking.",
            "context": "The grouped data is queried, filtered and transformed without losing the relationship between element and value. Tests include empty lists, duplicates, and missing keys.",
            "comparison": "It distinguishes the contract of reading elements from a list from its presentation: it computes the result from the received data, returns the value, and checks a usual case along with a limit.",
            "instructions": "Display the second item in `frutas` by using its index.",
            "examples": {
              "py-u5-l1-ejemplo-1": {
                "title": "Unpack coordinates",
                "explanation": "Maps the elements of a tuple to names."
              },
              "py-u5-l1-ejemplo-2": {
                "title": "Register with NamedTuple",
                "explanation": "Reads named fields from an immutable record."
              }
            },
            "exercises": {
              "py-u5-l1-ex1": {
                "title": "Unpack coordinates",
                "prompt": "Unpack (3, 8) into x and y and print the sum.",
                "hint": "Assigns both names from the tuple."
              },
              "py-u5-l1-ex2": {
                "title": "Read a nested tuple",
                "prompt": "From (\"Ana\", (18, \"Sur\")), print Ana - Sur.",
                "hint": "Chains the indexes of the nested tuple."
              },
              "py-u5-l1-ex3": {
                "title": "Define a NamedTuple",
                "prompt": "Define Point with x and y fields, create Point(2, 5) and print x by y.",
                "hint": "Import NamedTuple from typing and declare the class."
              },
              "py-u5-l1-ex4": {
                "title": "Use a tuple as a key",
                "prompt": "Saves busy with key (2, 3) and displays the value for that key.",
                "hint": "Immutable tuples can be dictionary keys."
              }
            }
          }
        },
        "Conjuntos (`set`) y operaciones algebraicas": {
          "title": "Sets and set operations",
          "content": {
            "theory": "A `set` stores unique items and supports fast membership checks. The operators `&`, `|`, `-`, and `^` mean intersection, union, difference, and symmetric difference. Sets are unordered, so sort results when output must be deterministic. Use tuples for immutable coordinates stored in a set.",
            "context": "Collections allow you to view membership, group events, and manage work queues in a clear way.",
            "comparison": "A set represents membership without duplicates and does not preserve order; dict maintains key-value pairs. Counter and defaultdict express counts and groupings, while deque offers efficient operations on both ends.",
            "instructions": "Calculate and display the sorted list of technologies shared by both teams and the sorted union of their technologies.",
            "examples": {
              "py-u5-l2-ejemplo-1": {
                "title": "Intersection and union",
                "explanation": "Algebraic operations compare categories without duplicates."
              },
              "py-u5-l2-ejemplo-2": {
                "title": "Remove duplicates in order",
                "explanation": "dict.fromkeys removes duplicates without losing input order."
              }
            },
            "exercises": {
              "py-u5-l2-ex1": {
                "title": "Compare technology sets",
                "prompt": "Calculates and displays the ordered list of shared technologies and the union of both teams.",
                "hint": "Use &, | and sorted to make the output deterministic."
              },
              "py-u5-l2-ex2": {
                "title": "Check inclusion of categories",
                "prompt": "Converts list_a and list_b to sets and prints if {\"pan\", \"cafe\"} is included in a.",
                "hint": "Convert each list with set() and check the subset with <=."
              },
              "py-u5-l2-ex3": {
                "title": "Save coordinates to a set",
                "prompt": "Fix code to save [1, 2] and [3, 4] as unique coordinates and display the quantity.",
                "hint": "Initialize with set() and convert each list to a tuple before add()."
              },
              "py-u5-l2-ex4": {
                "title": "Eliminate duplicates while preserving order",
                "prompt": "Get the list of unique events keeping their original order and show how many duplicates you removed.",
                "hint": "Use list(dict.fromkeys(events)) and subtract the lengths."
              }
            }
          }
        },
        "Diccionarios en profundidad": {
          "title": "Dictionaries in depth",
          "content": {
            "theory": "A dictionary maps unique keys to values. `get(key, default)` reads an optional key without raising `KeyError`, while `pop()` returns and removes an entry. Values can be nested dictionaries for record-like data; check that each level exists before accessing it.",
            "context": "The grouped data is queried, filtered and transformed without losing the relationship between element and value. Tests include empty lists, duplicates, and missing keys.",
            "comparison": "It distinguishes the contract of creating a list with an understanding of its presentation: it calculates the result from the received data, returns the value and checks a usual case along with a limit.",
            "instructions": "Use a list comprehension to create `cuadrados` with the squares of 1, 2, and 3.",
            "examples": {
              "py-u5-l3-ejemplo-1": {
                "title": "Query an optional key",
                "explanation": "Use get to cover a missing key."
              },
              "py-u5-l3-ejemplo-2": {
                "title": "Read a nested dictionary",
                "explanation": "Accesses a field within a nested record."
              }
            },
            "exercises": {
              "py-u5-l3-ex1": {
                "title": "Use a default value",
                "prompt": "Query area in profile with unknown as default value.",
                "hint": "Use dict.get(key, default)."
              },
              "py-u5-l3-ex2": {
                "title": "Read a nested record",
                "prompt": "Print Sol from the requested nested dictionary.",
                "hint": "Access customer first and then name."
              },
              "py-u5-l3-ex3": {
                "title": "Extract and delete a value",
                "prompt": "Extract stock with pop and display the value and remaining dictionary.",
                "hint": "pop returns the removed value."
              },
              "py-u5-l3-ex4": {
                "title": "Update a nested dictionary",
                "prompt": "Change the nested profile region to North and display the dictionary.",
                "hint": "Assigned using two pairs of square brackets."
              }
            }
          }
        },
        "Biblioteca `collections` (`Counter`, `defaultdict`, `deque`)": {
          "title": "The `collections` module: `Counter`, `defaultdict`, and `deque`",
          "content": {
            "theory": "`Counter` counts occurrences and offers `most_common`. `defaultdict` creates a default value when a missing key is accessed, such as a list for grouping or an integer for counting. `deque` supports efficient operations at both ends; `popleft()` implements a FIFO queue, and `maxlen` keeps only the most recent items.",
            "context": "Collections allow you to view membership, group events, and manage work queues in a clear way.",
            "comparison": "A set represents membership without duplicates and does not preserve order; dict maintains key-value pairs. Counter and defaultdict express counts and groupings, while deque offers efficient operations on both ends.",
            "instructions": "Count the votes with `Counter`, then print the most common vote, the total number of votes, and the count for the absent key `go`.",
            "examples": {
              "py-u5-l4-ejemplo-1": {
                "title": "Count events with Counter",
                "explanation": "Counter counts each value and lists the most frequent ones."
              },
              "py-u5-l4-ejemplo-2": {
                "title": "Group words by length",
                "explanation": "defaultdict(list) creates the list by finding each length."
              }
            },
            "exercises": {
              "py-u5-l4-ex1": {
                "title": "Count votes with Counter",
                "prompt": "It counts the votes and shows the most frequent, the total votes and the go key count.",
                "hint": "Use Counter(votes), most_common(1) and query a missing key."
              },
              "py-u5-l4-ex2": {
                "title": "Group words by length",
                "prompt": "Group words by length with defaultdict(list) and display the group of length 3.",
                "hint": "Add each word with groups[len(p)].append(p)."
              },
              "py-u5-l4-ex3": {
                "title": "Process a FIFO queue",
                "prompt": "Alpha, beta and gamma enqueue; remove the first element with popleft and display the element and the remaining ones.",
                "hint": "Create deque with the elements and don't use pop(0)."
              },
              "py-u5-l4-ex4": {
                "title": "Summarize recent events",
                "prompt": "Keeps the last three events in deque(maxlen=3) and shows the most frequent event.",
                "hint": "Create deque(stream, maxlen=3) and query Counter(...).most_common(1)."
              }
            }
          }
        },
        "Vectores 1D y matrices 2D con `numpy`": {
          "title": "One-dimensional vectors and two-dimensional matrices with NumPy",
          "content": {
            "theory": "A NumPy `ndarray` has a shape and a homogeneous data type. `np.array` constructs vectors and matrices; slicing selects regions, `sum(axis=...)` aggregates along an axis, and `@` performs matrix multiplication. These vectorized operations apply one calculation to many values without a manual loop. Check shapes before combining matrices.",
            "context": "Numerical measurements are usually stored as vectors and matrices. NumPy allows you to operate in batches, inspect dimensions, and apply calculations per axis.",
            "comparison": "A list of lists is flexible, but does not offer the same vectorized operations. Check the shape before combining arrays to avoid incompatible dimensions.",
            "instructions": "Create a NumPy vector containing 2, 4, and 6, then print its shape.",
            "examples": {
              "py-u5-l5-ejemplo-1": {
                "title": "Vector and shape",
                "explanation": "Construct a vector and show its dimensions."
              },
              "py-u5-l5-ejemplo-2": {
                "title": "Sum by columns",
                "explanation": "Adds the rows of a matrix by columns."
              }
            },
            "exercises": {
              "py-u5-l5-ex1": {
                "title": "Create a NumPy vector",
                "prompt": "Create a NumPy vector with values 2, 4, and 6 and print its shape.",
                "hint": "Use `np.array([...])` and see `.shape`."
              },
              "py-u5-l5-ex2": {
                "title": "Select a column",
                "prompt": "Create a 2x2 matrix and print its second column.",
                "hint": "Use slicing with `[:, 1]`."
              },
              "py-u5-l5-ex3": {
                "title": "Add by rows",
                "prompt": "Add the `[[1, 2], [3, 4]]` matrix per row and print the result.",
                "hint": "Passes `axis=1` to `sum()`."
              },
              "py-u5-l5-ex4": {
                "title": "Multiply matrices",
                "prompt": "Multiply `[[1, 2], [3, 4]]` by `[[2], [1]]` with `@` and print the resulting vector.",
                "hint": "The operator `@` performs matrix product."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit Exam: Data Collections",
        "description": "Evaluates conceptual understanding and executable application of Data Collections. Passing unlocks the next unit and grants XP.",
        "theoryQuestions": {
          "py-u5-concept-1": {
            "prompt": "What does a list comprehension with if allow?",
            "options": [
              "Change a tuple in dictionary",
              "Build a filtered and transformed list",
              "Always sort descending",
              "Avoid looping through elements"
            ],
            "explanation": "The expression and filter are applied to each traversed element."
          },
          "py-u5-concept-2": {
            "prompt": "What is the index of the first element in a list?",
            "options": [
              "0",
              "1",
              "-1",
              "The length of the list"
            ],
            "explanation": "List indexing starts at zero."
          },
          "py-u5-concept-3": {
            "prompt": "What does list.append(value) do?",
            "options": [
              "Sort the list",
              "Remove all items",
              "Returns a sorted copy",
              "Add value to the end of the list"
            ],
            "explanation": "append modifies the list by adding an element to the end."
          },
          "py-u5-concept-4": {
            "prompt": "How do you query a possibly missing key without KeyError?",
            "options": [
              "dictionary[key] always",
              "diccionario.append(clave)",
              "diccionario.get(clave, predeterminado)",
              "set(diccionario)"
            ],
            "explanation": "get allows you to provide a fallback value for a missing key."
          },
          "py-u5-concept-5": {
            "prompt": "What property does a set have with respect to its elements?",
            "options": [
              "Always preserve the insertion order",
              "Does not keep duplicates",
              "Use numerical indexes",
              "Only accepts strings"
            ],
            "explanation": "Sets represent unique elements."
          }
        },
        "practicalTasks": {
          "py-u5-exam-practica-1": {
            "title": "Solve an integrated case",
            "prompt": "Implements sum_list to sum all the elements of a list of numbers. The editor evaluates the function with [-2, 5] and displays the return value.",
            "hint": "Use an accumulator or the built-in sum() function."
          },
          "py-u5-exam-practica-2": {
            "title": "Verify a new case",
            "prompt": "Implements count_greater to count list values that strictly exceed a threshold. The editor evaluates the function with [9, 9], 8 and displays the return value.",
            "hint": "It cycles through the values and counts only those that meet value > threshold."
          }
        }
      }
    },
    "poo-en-python": {
      "title": "Classes and objects",
      "description": "Model related data and behavior with classes, instances, methods, and inheritance.",
      "lessons": {
        "Clases, `__init__`, atributos de instancia vs clase y `@property`": {
          "title": "Classes, `__init__`, instance vs. class attributes, and `@property`",
          "content": {
            "theory": "`class` defines a type, and `__init__` initializes each instance through `self`. Class attributes are shared; attributes assigned to `self` belong to each object. `@property` provides convenient attribute-style access, and a setter can validate state changes.",
            "context": "Objects group state and operations to represent entities with clear invariants.",
            "comparison": "Instance attributes belong to each object; those in class are shared. It uses composition when one class coordinates others and inheritance when the subtype actually preserves the base contract.",
            "instructions": "Create `Temporizador(minutos)` with `avanzar(delta)` that never goes below zero and `estado()` that returns `Listo` or the remaining time. Advance a five-minute timer by two minutes and print its state.",
            "examples": {
              "py-u6-l1-ejemplo-1": {
                "title": "Encapsulated counter",
                "explanation": "Each object maintains its own value."
              },
              "py-u6-l1-ejemplo-2": {
                "title": "Validated property",
                "explanation": "The setter rejects an invalid dimension."
              }
            },
            "exercises": {
              "py-u6-l1-ex1": {
                "title": "Implement a countdown",
                "prompt": "Create Timer(minutes), advance(delta) without going below zero and status() that returns Ready or the remaining time.",
                "hint": "Save minutes in self; updates with max(0, self.minutes - delta)."
              },
              "py-u6-l1-ex2": {
                "title": "Validate dimensions with property",
                "prompt": "Create Rectangle where width and height reject values less than or equal to zero; shows the area of 3 by 4.",
                "hint": "It saves internal values in _width and _height in its setters."
              },
              "py-u6-l1-ex3": {
                "title": "Separate instance lists",
                "prompt": "Fix Cart so that two carts do not share the items list; Add an item to each.",
                "hint": "Initialize self.items = [] in __init__, not as a class attribute."
              },
              "py-u6-l1-ex4": {
                "title": "Protect wallet balance",
                "prompt": "Create Wallet with fixed commission 2 and protected balance. The first withdrawal of 40 leaves 8; another withdrawal of 20 is rejected and the balance remains at 8.",
                "hint": "Use @property for balance and validate that the new balance is not negative."
              }
            }
          }
        },
        "Herencia, `super()`, composición y polimorfismo por duck typing": {
          "title": "Inheritance, `super()`, composition, and duck-typed polymorphism",
          "content": {
            "theory": "A subclass extends or specializes inherited behavior; `super()` initializes or reuses the base implementation. Composition delegates work to collaborator objects. With duck typing, different objects can be used interchangeably when they provide the method the caller needs.",
            "context": "Objects group state and operations to represent entities with clear invariants.",
            "comparison": "Instance attributes belong to each object; those in class are shared. It uses composition when one class coordinates others and inheritance when the subtype actually preserves the base contract.",
            "instructions": "Implement `Video(Recurso)` using `super()` to store the title, then print `Decoradores (12m)` for the requested video.",
            "examples": {
              "py-u6-l2-ejemplo-1": {
                "title": "Extend a resource",
                "explanation": "The subclass reuses the Resource constructor."
              },
              "py-u6-l2-ejemplo-2": {
                "title": "Process payment methods",
                "explanation": "The function accepts different objects with the pay method."
              }
            },
            "exercises": {
              "py-u6-l2-ex1": {
                "title": "Extend a resource with Video",
                "prompt": "Implements Video(Resource) that uses super to save title and prints Decorators (12m).",
                "hint": "Call super().__init__(title) and define __str__."
              },
              "py-u6-l2-ex2": {
                "title": "Process duck typing charges",
                "prompt": "Implements process_cobros(media, amount) to print the result of pay(amount) on each media.",
                "hint": "It scans media and calls media.pay(amount), without checking its class."
              },
              "py-u6-l2-ex3": {
                "title": "Reuse inherited state",
                "prompt": "Implement LibroDigital so that it inherits title and returns Course (8 MB), using super().__init__.",
                "hint": "Call the base constructor and combine super().info() with the size."
              },
              "py-u6-l2-ex4": {
                "title": "Compose a discount strategy",
                "prompt": "Implements Order with injected strategy. SinDescuento keeps the total; PercentDiscount(10) reduces 100 to 90.",
                "hint": "Order receives the strategy and delegates the calculation to apply(total)."
              }
            }
          }
        },
        "Métodos dunder (`__str__`, `__repr__`, `__len__`, `__eq__`) y `@dataclass` moderno": {
          "title": "Dunder methods and modern `@dataclass`",
          "content": {
            "theory": "Special methods connect a class to language operations: `__str__` provides readable display, `__repr__` provides a useful representation, `__len__` defines its length, and `__eq__` defines equality. `dataclass` generates methods from declared fields; `field(default_factory=list)` creates a separate list for every instance.",
            "context": "Objects group state and operations to represent entities with clear invariants.",
            "comparison": "Instance attributes belong to each object; those in class are shared. It uses composition when one class coordinates others and inheritance when the subtype actually preserves the base contract.",
            "instructions": "Create `Mazo(cartas)` with `__len__` and `__str__` so the provided three-card deck displays `Mazo con 3 cartas`.",
            "examples": {
              "py-u6-l3-ejemplo-1": {
                "title": "Set the visible length",
                "explanation": "__len__ allows you to use len on your own objects."
              },
              "py-u6-l3-ejemplo-2": {
                "title": "Generate representation with dataclass",
                "explanation": "dataclass generates a representation of fields."
              }
            },
            "exercises": {
              "py-u6-l3-ex1": {
                "title": "Represent a deck",
                "prompt": "Create Deck(cards) with __len__ and __str__; must show Deck with 3 cards.",
                "hint": "Inside __str__, reuse len(self)."
              },
              "py-u6-l3-ex2": {
                "title": "Compare versions",
                "prompt": "Create Version with __repr__ Version(2, 5) and __eq__ comparing both fields.",
                "hint": "Returns NotImplemented for an incompatible type."
              },
              "py-u6-l3-ex3": {
                "title": "Use default_factory",
                "prompt": "Create two instances of Box with dataclass and ensure that their item lists are independent.",
                "hint": "Import field and declare items with field(default_factory=list)."
              },
              "py-u6-l3-ex4": {
                "title": "Model an immutable coordinate",
                "prompt": "Create Frozen Coordinate with lat and lon, __str__ as (lat, lon) and in_origin true for (0, 0).",
                "hint": "Use @dataclass(frozen=True) and an on_origin property."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit Quiz: Classes and Objects",
        "description": "Evaluates conceptual understanding and executable application of Classes and objects. Passing unlocks the next unit and grants XP.",
        "theoryQuestions": {
          "py-u6-concept-1": {
            "prompt": "What does self represent in an instance method?",
            "options": [
              "The base class is mandatory",
              "a global variable",
              "The current instance",
              "The first static attribute"
            ],
            "explanation": "Python passes the instance as the first argument to the method."
          },
          "py-u6-concept-2": {
            "prompt": "What does __init__ do when creating an instance?",
            "options": [
              "Delete the class",
              "Initializes the state of the object",
              "Import the module",
              "Make all attributes global"
            ],
            "explanation": "The initializer configures each newly constructed object."
          },
          "py-u6-concept-3": {
            "prompt": "How is inheritance expressed in a class?",
            "options": [
              "Indicating the base class in parentheses",
              "Using yield",
              "Assigning self to a list",
              "Calling print on name"
            ],
            "explanation": "The base class is declared in the header of the derived class."
          },
          "py-u6-concept-4": {
            "prompt": "What does it mean to override a method?",
            "options": [
              "Delete the base class",
              "Change module type",
              "Return any attribute static",
              "Define a version with the same name in the subclass"
            ],
            "explanation": "The subclass implementation overrides the inherited behavior for that call."
          },
          "py-u6-concept-5": {
            "prompt": "What differentiates two instances of a class?",
            "options": [
              "They always share all mutable values",
              "They necessarily have different code",
              "Each can maintain its own instance attributes",
              "An instance cannot have methods"
            ],
            "explanation": "The instance state belongs to each created object."
          }
        },
        "practicalTasks": {
          "py-u6-exam-practica-1": {
            "title": "Solve an integrated case",
            "prompt": "Implement balance_with_bonus to model the final balance of an account after applying a bonus. The editor evaluates the function with 20, 0 and displays the return value.",
            "hint": "The operation must return the new state, without depending on global variables."
          },
          "py-u6-exam-practica-2": {
            "title": "Verify a new case",
            "prompt": "Implement unit_cost to calculate the total cost of multiple units of a product. The editor evaluates the function with 7, 4 and displays the returned value.",
            "hint": "The method uses price and quantity to produce the total."
          }
        }
      }
    },
    "python-avanzado": {
      "title": "Advanced Python and design",
      "description": "Process data on demand, manage resources, and validate input.",
      "lessons": {
        "Manejo de excepciones (`try`/`except`/`else`/`finally`, `raise ... from`)": {
          "title": "Exception handling with `try`, `except`, `else`, `finally`, and `raise ... from`",
          "content": {
            "theory": "`try` runs operations that may fail; `except` handles specific exception types, `else` runs only when no exception occurred, and `finally` always runs. `raise` creates an error. `raise NewError(...) from err` preserves the original cause for diagnosis.",
            "context": "Robust programs turn expected failures into clear results and free up resources upon completion.",
            "comparison": "Catches specific exceptions and preserves the original cause. Use context managers to ensure cleanliness both in the normal flow and when an operation fails.",
            "instructions": "Implement `dividir(a, b)`: return `None` for division by zero; on success print `OK` in `else` and return the result. Always print `fin` in `finally`.",
            "examples": {
              "py-u7-l1-ejemplo-1": {
                "title": "Separate success and error",
                "explanation": "else only runs when the split was successful; finally always runs."
              },
              "py-u7-l1-ejemplo-2": {
                "title": "Convert with specific error",
                "explanation": "ValueError allows you to cover only non-numeric text."
              }
            },
            "exercises": {
              "py-u7-l1-ex1": {
                "title": "Split with else and finally",
                "prompt": "Implements divide(a, b): returns None for division by zero; on success prints OK in else and the result. finally always prints end.",
                "hint": "Catch ZeroDivisionError; put OK in else and end in finally."
              },
              "py-u7-l1-ex2": {
                "title": "Define a stock exception",
                "prompt": "CreateInsufficientStockError and discount(stock, order); If the order exceeds stock, it throws the error; tests the invalid case and captures its message.",
                "hint": "Defines a subclass of Exception and throwsInsufficientStockError(\"Sin stock\")."
              },
              "py-u7-l1-ex3": {
                "title": "Safely convert text",
                "prompt": "Implements add_text: returns integer + 1, or 0 if the text cannot be converted. Avoid except naked.",
                "hint": "Catch ValueError and return 0; after converting it returns n + 1."
              },
              "py-u7-l1-ex4": {
                "title": "Chain a charging cause",
                "prompt": "Implements load(data), which converts age to int and raises LoadError(\"Edad invalida\") from KeyError or ValueError. Prints the type of the captured cause.",
                "hint": "Catch (KeyError, ValueError) and use raiseLoadError(...) from err."
              }
            }
          }
        },
        "Gestores de contexto (`with`) y `@contextmanager`": {
          "title": "Context managers with `with` and `@contextmanager`",
          "content": {
            "theory": "`with` calls `__enter__` when entering a block and `__exit__` when leaving it, including when an exception occurs. `contextlib.contextmanager` builds the same protocol around a generator: code before `yield` prepares the resource, and `finally` releases it.",
            "context": "Robust programs turn expected failures into clear results and free up resources upon completion.",
            "comparison": "Catches specific exceptions and preserves the original cause. Use context managers to ensure cleanliness both in the normal flow and when an operation fails.",
            "instructions": "Use `StringIO(\"alfa\\nbeta\\ngamma\")` inside `with`; remove line endings with `splitlines()` and print the number of lines.",
            "examples": {
              "py-u7-l2-ejemplo-1": {
                "title": "Count StringIO lines",
                "explanation": "The with block manages the temporal flow."
              },
              "py-u7-l2-ejemplo-2": {
                "title": "Always release",
                "explanation": "finally is executed even if the protected block fails."
              }
            },
            "exercises": {
              "py-u7-l2-ex1": {
                "title": "Read lines with StringIO",
                "prompt": "Use StringIO(\"alfa\\nbeta\\ngamma\") inside with; clear breaks with splitlines and print the quantity.",
                "hint": "Read the content with read().splitlines() inside the block."
              },
              "py-u7-l2-ex2": {
                "title": "Create a classy manager",
                "prompt": "Define Registry as a context manager: __enter__ announces START and __exit__ announces END; processes the block with output READY.",
                "hint": "__exit__ receives exc_type, exc_val and exc_tb and returns False."
              },
              "py-u7-l2-ex3": {
                "title": "Close a resource after an exception",
                "prompt": "Implement a contextmanager over StringIO that closes the buffer and prints Closed, even if the block raises ValueError.",
                "hint": "Put yield inside try and closure inside finally."
              },
              "py-u7-l2-ex4": {
                "title": "Apply a transaction to a list",
                "prompt": "Create a context manager that works on a temporary copy: in the event of an error it preserves the destination; without error copies the draft to the destination.",
                "hint": "Copy destination in __enter__; in __exit__ updates destination only if exc_type is None."
              }
            }
          }
        },
        "Generadores (`yield`) y decoradores (`@wraps`)": {
          "title": "Generators with `yield` and decorators with `@wraps`",
          "content": {
            "theory": "`yield` produces values on demand and pauses a function while preserving its state. Generator expressions process sequences without intermediate lists. A decorator wraps a function; `functools.wraps` preserves the wrapped function’s name and metadata.",
            "context": "Robust programs turn expected failures into clear results and free up resources upon completion.",
            "comparison": "Catches specific exceptions and preserves the original cause. Use context managers to ensure cleanliness both in the normal flow and when an operation fails.",
            "instructions": "Define `multiplos(base, cantidad)` to yield the first `cantidad` positive multiples, then print the first four multiples of 3.",
            "examples": {
              "py-u7-l3-ejemplo-1": {
                "title": "Generate multiples",
                "explanation": "The generator returns a value for each iteration."
              },
              "py-u7-l3-ejemplo-2": {
                "title": "Measure text without auxiliary list",
                "explanation": "The generating expression processes each word by adding."
              }
            },
            "exercises": {
              "py-u7-l3-ex1": {
                "title": "Generate multiples with yield",
                "prompt": "Defines multiples(base, quantity) that give the first quantity positive multiples; print the first 4 of 3.",
                "hint": "Inside the loop use yield base * i."
              },
              "py-u7-l3-ex2": {
                "title": "Add clean text with generating expression",
                "prompt": "Sums the non-empty lengths after strip in the given words, without creating intermediate lists.",
                "hint": "Use sum(len(p.strip()) for p in words if p.strip())."
              },
              "py-u7-l3-ex3": {
                "title": "Decorate a greeting function",
                "prompt": "Implements in_caps with wraps; greet(\"Ada\") should return HELLO, ADA.",
                "hint": "The wrapper accepts *args and **kwargs, calls func, and converts to upper."
              },
              "py-u7-l3-ex4": {
                "title": "Count calls with closure status",
                "prompt": "Decorate function to record calls; execute sum(6) and sum(4), print the results and call counter 2.",
                "hint": "Initialize n=0 in the decorator and use nonlocal n inside the wrapper."
              }
            }
          }
        },
        "Lectura y escritura de archivos con `open()`, `with open(...)` y `pathlib.Path`": {
          "title": "Reading and writing files with `open()`, `with open(...)`, and `pathlib.Path`",
          "content": {
            "theory": "`open(path, mode, encoding=\"utf-8\")` opens a file. `with open(...) as file` closes it when the block ends. Use `read()`, `readline()`, and `write()` to access text; `pathlib.Path` provides an object-oriented path API. Mode `w` replaces content, `a` appends, and `r` reads.",
            "context": "The programs save reports, configurations and logs. Working with relative paths and automatically closing the file reduces errors and keeps each execution isolated.",
            "comparison": "Use `with` to ensure closure even if an exception occurs. The mode `w` replaces content, `a` adds, and `r` reads. Capture `FileNotFoundError` when absence is an expected case.",
            "instructions": "Write `Hola` to `datos.txt` using UTF-8, then read the file and print its contents.",
            "examples": {
              "py-u7-l4-ejemplo-1": {
                "title": "Secure writing and reading",
                "explanation": "Writes text and reads it back using `with` blocks."
              },
              "py-u7-l4-ejemplo-2": {
                "title": "Reading with pathlib",
                "explanation": "Use `Path` to write and read a relative path."
              }
            },
            "exercises": {
              "py-u7-l4-ex1": {
                "title": "Write and read text",
                "prompt": "Write `Hola` to `datos.txt` with UTF-8 and then read and print it.",
                "hint": "Open first with mode `w` and then with mode `r`."
              },
              "py-u7-l4-ex2": {
                "title": "Process lines",
                "prompt": "It saves three names, reads the file and displays the number of lines.",
                "hint": "Use `splitlines()` on read content."
              },
              "py-u7-l4-ex3": {
                "title": "Read with pathlib",
                "prompt": "Create `estado.txt` with the text `listo`, read it with `Path`, and display the content in uppercase.",
                "hint": "Use `Path.write_text()` and `Path.read_text()` with UTF-8."
              },
              "py-u7-l4-ex4": {
                "title": "Handle missing file",
                "prompt": "Try reading `ausente.txt`; captures `FileNotFoundError` and prints `No encontrado`.",
                "hint": "Place `open()` inside `try` and catch the specific exception."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit Exam: Advanced Python and Design",
        "description": "Assesses conceptual understanding and executable application of advanced Python and design. Passing unlocks the next unit and grants XP.",
        "theoryQuestions": {
          "py-u7-concept-1": {
            "prompt": "What advantage does a generator offer over a large list?",
            "options": [
              "Automatically restarts when depleted",
              "Sort the values without comparing them",
              "Close any file by itself",
              "Deliver values on demand"
            ],
            "explanation": "yield produces each value as the consumer requests it."
          },
          "py-u7-concept-2": {
            "prompt": "What does with normally guarantee when exiting the block?",
            "options": [
              "May the block never fail",
              "Make the variable global",
              "The cleanup or closure associated with the resource",
              "Let the file be imported"
            ],
            "explanation": "The context manager executes the output protocol even on errors."
          },
          "py-u7-concept-3": {
            "prompt": "What does a regular decorator receive?",
            "options": [
              "Just a chain",
              "A function and returns a modified function",
              "A mandatory exception",
              "A file instance"
            ],
            "explanation": "The decorator wraps or replaces the function object."
          },
          "py-u7-concept-4": {
            "prompt": "When does the block __name__ == \"__main__\" run?",
            "options": [
              "When running the module as the main program",
              "Every time another function returns",
              "When importing any module",
              "Only when installing Python"
            ],
            "explanation": "When importing, __name__ is usually the name of the module, not __main__."
          },
          "py-u7-concept-5": {
            "prompt": "What exception should be caught when converting text with int()?",
            "options": [
              "IndexError",
              "StopIteration",
              "ImportError",
              "ValueError"
            ],
            "explanation": "int() raises ValueError when the text does not represent a valid integer."
          }
        },
        "practicalTasks": {
          "py-u7-exam-practica-1": {
            "title": "Solve an integrated case",
            "prompt": "Implements squares to generate the squares from 1 to the limit without constructing them beforehand. The editor evaluates the function with 4 and displays the return value.",
            "hint": "Use yield inside the loop and materialize the generator just to display it."
          },
          "py-u7-exam-practica-2": {
            "title": "Verify a new case",
            "prompt": "Implements read_text to completely read a temporary stream that must be closed upon exiting the block and indicated if it contains no data. The editor evaluates the function with \"Python\" and displays the return value.",
            "hint": "Wrap the text in StringIO, read it into with, and watch the empty stream."
          }
        }
      }
    }
  }
};
