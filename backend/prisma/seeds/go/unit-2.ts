import type { SectionSeed } from '../types';

export const unit2 = {
  "concept": {
    "slug": "control-de-flujo-y-funciones",
    "title": "Control de flujo y funciones",
    "description": "Control de flujo y funciones. Avanza desde fundamentos hasta dominar Go idiomático y determinista.",
    "orderIndex": 2
  },
  "lessons": [
    {
      "title": "Condicionales `if` con sentencia corta y `switch` moderno",
      "type": "EXERCISE_GUIDED",
      "xpReward": 25,
      "content": {
        "context": "Validar respuestas de configuración o mapear códigos HTTP en servicios Go exige condicionales concisos que acoten variables temporales al bloque donde se evalúan, evitando contaminar el resto de la función.",
        "theory": "En Go, las condiciones de `if` **no llevan paréntesis** alrededor de la expresión booleana (`if edad >= 18 {`), y las llaves `{}` son siempre obligatorias incluso para una sola línea. Una característica muy idiomática es el **`if` con sentencia corta**: `if n, err := strconv.Atoi(txt); err == nil { ... }`. La variable `n` (y `err`) solo existe dentro del `if` y su `else`, reduciendo su alcance al mínimo necesario.\n\nEl `switch` de Go mejora al de C/Java en tres puntos clave:\n1. **No hay `fallthrough` automático**: al coincidir un `case`, ejecuta ese bloque y sale del `switch` sin necesitar `break` (si alguna vez quieres continuar al caso siguiente, debes escribir la palabra clave `fallthrough` explícitamente).\n2. **Múltiples valores por rama**: puedes agrupar casos con comas, como `case \"sabado\", \"domingo\":`.\n3. **`switch` sin expresión** (`switch { case x < 0: ... }`): funciona como una cadena limpia de `if / else if` mucho más legible para evaluar rangos o múltiples condiciones.",
        "comparison": "- **`switch` con expresión vs `switch` sin expresión**: usa `switch estado { ... }` cuando compares una misma variable contra valores discretos; usa `switch { ... }` cuando cada rama evalúe una condición booleana distinta.\n- **Error común**: intentar leer fuera del `if` una variable creada en la sentencia corta (`if x := f(); x > 0 { ... }`; `x` no existe después de cerrar el `else`).\n- **Error común**: escribir `break` al final de cada `case` por costumbre de C/Java (es redundante en Go).",
        "instructions": "Escribir bifurcaciones limpias usando `if` sin paréntesis, aprovechar la sentencia corta de inicialización en `if`, y emplear `switch` moderno (con múltiples casos por rama y `switch` sin expresión) sin *fallthrough* accidental.",
        "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tnumero := 18\n\t// Usa if con sentencia corta para evaluar resto\n}",
        "expectedOutput": "18 es par",
        "examples": [
          {
            "id": "go-u2-l1-example-1",
            "title": "`if` con sentencia corta y `strconv.Atoi`",
            "explanation": "Ejemplo ejecutable: `if` con sentencia corta y `strconv.Atoi`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tentrada := \"42\"\n\tif valor, err := strconv.Atoi(entrada); err == nil && valor > 0 {\n\t\tfmt.Printf(\"Entero positivo: %d\\n\", valor)\n\t} else {\n\t\tfmt.Println(\"Entrada inválida\")\n\t}\n}",
            "expectedOutput": "Entero positivo: 42"
          },
          {
            "id": "go-u2-l1-example-2",
            "title": "`switch` con múltiples valores y `switch` sin expresión",
            "explanation": "Ejemplo ejecutable: `switch` con múltiples valores y `switch` sin expresión. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tdia := \"sabado\"\n\tswitch dia {\n\tcase \"sabado\", \"domingo\":\n\t\tfmt.Println(\"Tipo: fin de semana\")\n\tdefault:\n\t\tfmt.Println(\"Tipo: laboral\")\n\t}\n\n\tpuntaje := 84\n\tswitch {\n\tcase puntaje >= 90:\n\t\tfmt.Println(\"Nivel: A\")\n\tcase puntaje >= 75:\n\t\tfmt.Println(\"Nivel: B\")\n\tdefault:\n\t\tfmt.Println(\"Nivel: C\")\n\t}\n}",
            "expectedOutput": "Tipo: fin de semana\nNivel: B"
          }
        ],
        "exercises": [
          {
            "id": "go-u2-l1-ex1",
            "title": "— Paridad con `if` de sentencia corta",
            "prompt": "Dado `numero := 18`, usa `if resto := numero % 2; resto == 0` para imprimir `18 es par` o en `else` imprimir `impar`.",
            "hint": "Dentro del `if` escribe `fmt.Printf(\"%d es par\\n\", numero)` y en `else` `fmt.Printf(\"%d es impar\\n\", numero)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tnumero := 18\n\t// Usa if con sentencia corta para evaluar resto\n}",
            "expectedOutput": "18 es par",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n numero := 18\n if resto := numero % 2; resto == 0 {\n  fmt.Printf(\"%d es par\\n\", numero)\n } else {\n  fmt.Printf(\"%d es impar\\n\", numero)\n }\n}\n",
            "mustContain": [
              "if resto := numero % 2; resto == 0"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u2-l1-ex2",
            "title": "— Clasificador de códigos HTTP con `switch`",
            "prompt": "Dado `codigo := 201`, escribe un `switch codigo` que imprima `\"Exito\"` para `200, 201, 204`, `\"Error cliente\"` para `400, 404` y `\"Otro\"` en `default`.",
            "hint": "Separa los valores de cada `case` con comas y no añadas `break`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcodigo := 201\n\t// Implementa switch codigo con casos agrupados\n}",
            "expectedOutput": "Exito",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n codigo := 201\n switch codigo {\n case 200, 201, 204:\n  fmt.Println(\"Exito\")\n case 400, 404:\n  fmt.Println(\"Error cliente\")\n default:\n  fmt.Println(\"Otro\")\n }\n}\n",
            "mustContain": [
              "switch codigo",
              "case 200, 201, 204:",
              "case 400, 404:"
            ],
            "mustNotContain": [
              "break"
            ]
          },
          {
            "id": "go-u2-l1-ex3",
            "title": "— Reparar `if` fuera de alcance y `switch` con rango",
            "prompt": "El siguiente código intenta usar `doble` fuera del `if` y compara rangos incorrectamente en `switch`. Corrígelo para que imprima `Doble=14 | Tramo=Medio`.",
            "hint": "Declara `doble := base * 2` antes del `if` (o mueve el `switch` con `switch {` al nivel donde `doble` es visible) y quita la expresión de `switch`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tbase := 7\n\tif doble := base * 2; doble > 10 {\n\t\tfmt.Printf(\"Doble=%d | \", doble)\n\t}\n\tswitch doble {\n\tcase doble >= 15:\n\t\tfmt.Println(\"Tramo=Alto\")\n\tcase doble >= 10:\n\t\tfmt.Println(\"Tramo=Medio\")\n\tdefault:\n\t\tfmt.Println(\"Tramo=Bajo\")\n\t}\n}",
            "expectedOutput": "Doble=14 | Tramo=Medio",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n base := 7\n doble := base * 2\n if doble > 10 { fmt.Printf(\"Doble=%d | \", doble) }\n switch {\n case doble >= 15: fmt.Println(\"Tramo=Alto\")\n case doble >= 10: fmt.Println(\"Tramo=Medio\")\n default: fmt.Println(\"Tramo=Bajo\")\n }\n}\n",
            "mustContain": [
              "doble := base * 2",
              "switch {"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u2-l1-ex4",
            "title": "— Conversor y validador de puerto en línea",
            "prompt": "Dada `puertoTxt := \"8080\"`, usa `if p, err := strconv.Atoi(puertoTxt); err == nil` para validar `p`; dentro del `if`, usa un `switch` sin expresión que imprima `Puerto: 8080 (Sistema)` si `p < 1024`, `Puerto: 8080 (Usuario)` si `p <= 49151` y `Puerto: 8080 (Dinamico)` en `default`.",
            "hint": "Coloca el `switch {` dentro del cuerpo del `if` donde `p` está en alcance.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tpuertoTxt := \"8080\"\n\t// Valida conversión con if corto y clasifica rango con switch sin expresión\n}",
            "expectedOutput": "Puerto: 8080 (Usuario)",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"strconv\"\n)\n\nfunc main() {\n puertoTxt := \"8080\"\n if p, err := strconv.Atoi(puertoTxt); err == nil {\n  switch {\n  case p < 1024: fmt.Printf(\"Puerto: %d (Sistema)\\n\", p)\n  case p <= 49151: fmt.Printf(\"Puerto: %d (Usuario)\\n\", p)\n  default: fmt.Printf(\"Puerto: %d (Dinamico)\\n\", p)\n  }\n }\n}\n",
            "mustContain": [
              "strconv.Atoi(puertoTxt)",
              "err == nil",
              "switch {",
              "case p < 1024:"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "El bucle único `for` (clásico, condición, infinito y `range`)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 25,
      "content": {
        "context": "Go elimina `while` y `do-while` para unificar toda iteración bajo `for`. Desde reintentar una operación con límite hasta recorrer caracteres Unicode o listas de tareas, entender sus variantes es indispensable en el código diario de Go.",
        "theory": "En Go solo existe la palabra clave `for`, pero adopta cuatro patrones claros:\n1. **`for` clásico**: `for i := 0; i < 5; i++ { ... }` (sin paréntesis y con llaves obligatorias).\n2. **`for` condicional (estilo `while`)**: `for saldo >= precio { ... }` repite mientras la condición sea verdadera.\n3. **`for` infinito**: `for { ... }` gira indefinidamente hasta encontrar un `break` o `return`. Combinado con `continue` permite saltar iteraciones que no cumplen cierto filtro.\n4. **`for ... range`**: `for idx, val := range coleccion { ... }` entrega en cada paso el índice (o clave) y una copia del elemento. Si solo necesitas el valor, descarta el índice con el identificador en blanco `_`: `for _, val := range coleccion`. Desde Go 1.22 también puedes escribir `for i := range 4` para iterar `0, 1, 2, 3`.\n\nCuando iteras un `string` con `for i, r := range texto`, Go decodifica automáticamente UTF-8 entregándote la posición en bytes `i` y la runa `r` (`rune`), en lugar de partir caracteres multibyte por la mitad.",
        "comparison": "- **`for i := 0; i < len(s); i++` vs `for _, r := range s`**: el primero recorre bytes individuales (rompe acentos o emojis); `range` sobre `string` decodifica runas UTF-8 completas.\n- **Error común**: declarar `for i, v := range lista` y no usar `i` genera error de compilación (`i declared and not used`); usa `_` para ignorarlo.\n- **Error común**: olvidar actualizar la variable de control en un `for` estilo `while`, creando un bucle infinito accidental.",
        "instructions": "Dominar las cuatro formas de la única palabra clave de iteración en Go (`for` clásico de tres partes, `for` estilo `while`, bucle infinito `for {}` con `break`/`continue`, y `for ... range`) para recorrer números y colecciones sin errores de límites.",
        "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsuma := 0\n\t// Usa for i := 1; i <= 10; i++\n\tfmt.Printf(\"Suma 1..10: %d\\n\", suma)\n}",
        "expectedOutput": "Suma 1..10: 55",
        "examples": [
          {
            "id": "go-u2-l2-example-1",
            "title": "Tres formas de `for`: clásico, condicional y `break`/`continue`",
            "explanation": "Ejemplo ejecutable: Tres formas de `for`: clásico, condicional y `break`/`continue`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsuma := 0\n\tfor i := 1; i <= 5; i++ {\n\t\tif i%2 == 0 {\n\t\t\tcontinue\n\t\t}\n\t\tsuma += i\n\t}\n\n\tpasos := 0\n\tenergia := 10\n\tfor energia > 0 {\n\t\tenergia -= 4\n\t\tpasos++\n\t}\n\tfmt.Printf(\"SumaImpares=%d | Pasos=%d\\n\", suma, pasos)\n}",
            "expectedOutput": "SumaImpares=9 | Pasos=3"
          },
          {
            "id": "go-u2-l2-example-2",
            "title": "`for ... range` sobre arreglo y cadena UTF-8",
            "explanation": "Ejemplo ejecutable: `for ... range` sobre arreglo y cadena UTF-8. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tnotas := [3]int{8, 9, 10}\n\ttotal := 0\n\tfor _, n := range notas {\n\t\ttotal += n\n\t}\n\n\trunas := 0\n\tfor range \"Go🚀\" {\n\t\trunas++\n\t}\n\tfmt.Printf(\"Total=%d | Runas=%d\\n\", total, runas)\n}",
            "expectedOutput": "Total=27 | Runas=3"
          }
        ],
        "exercises": [
          {
            "id": "go-u2-l2-ex1",
            "title": "— Acumulador con `for` clásico",
            "prompt": "Calcula la suma de los enteros del `1` al `10` (inclusive) usando un `for` clásico e imprime `Suma 1..10: 55`.",
            "hint": "Dentro del bucle haz `suma += i`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsuma := 0\n\t// Usa for i := 1; i <= 10; i++\n\tfmt.Printf(\"Suma 1..10: %d\\n\", suma)\n}",
            "expectedOutput": "Suma 1..10: 55",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n suma := 0\n for i := 1; i <= 10; i++ { suma += i }\n fmt.Printf(\"Suma 1..10: %d\\n\", suma)\n}\n",
            "mustContain": [
              "for i := 1; i <= 10; i++"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u2-l2-ex2",
            "title": "— Simulador de recarga estilo `while`",
            "prompt": "Parte con `bateria := 25` y `ciclos := 0`. Mientras `bateria < 100`, suma `20` a `bateria` e incrementa `ciclos++`. Al terminar imprime `Bateria=105 | Ciclos=4`.",
            "hint": "Dentro del bucle escribe `bateria += 20` y `ciclos++`, y fuera imprime con `fmt.Printf`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tbateria := 25\n\tciclos := 0\n\t// Bucle for bateria < 100\n}",
            "expectedOutput": "Bateria=105 | Ciclos=4",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n bateria := 25\n ciclos := 0\n for bateria < 100 { bateria += 20; ciclos++ }\n fmt.Printf(\"Bateria=%d | Ciclos=%d\\n\", bateria, ciclos)\n}\n",
            "mustContain": [
              "for bateria < 100",
              "ciclos++"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u2-l2-ex3",
            "title": "— Reparar variable sin usar en `range` y condición de corte",
            "prompt": "Este programa no compila porque `idx` no se usa y un `for` infinito nunca hace `break`. Corrígelo para sumar únicamente los valores positivos hasta encontrar un negativo (`-1`) e imprimir `Suma: 15`.",
            "hint": "Cambia `idx` por `_` y reemplaza `continue` por `break` para detenerte al ver `-1`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvalores := [5]int{4, 6, 5, -1, 100}\n\ttotal := 0\n\tfor idx, v := range valores {\n\t\tif v < 0 {\n\t\t\tcontinue\n\t\t}\n\t\ttotal += v\n\t}\n\tfmt.Printf(\"Suma: %d\\n\", total)\n}",
            "expectedOutput": "Suma: 15",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n valores := [5]int{4, 6, 5, -1, 100}\n total := 0\n for _, v := range valores {\n  if v < 0 { break }\n  total += v\n }\n fmt.Printf(\"Suma: %d\\n\", total)\n}\n",
            "mustContain": [
              "for _, v := range",
              "break"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u2-l2-ex4",
            "title": "— Contador de vocales UTF-8 con `for ... range` y `switch`",
            "prompt": "Dada `frase := \"Aprender Go\"`, recórrela con `for _, r := range frase` y cuenta cuántas vocales (`'a','e','i','o','u','A','E','I','O','U'`) aparecen. Imprime `Vocales: 4`.",
            "hint": "En `switch r` pon `case 'a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U': vocales++`.\n\n---",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfrase := \"Aprender Go\"\n\tvocales := 0\n\t// Recorre con range y suma vocales con switch r\n\tfmt.Printf(\"Vocales: %d\\n\", vocales)\n}",
            "expectedOutput": "Vocales: 4",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n frase := \"Aprender Go\"\n vocales := 0\n for _, r := range frase {\n  switch r {\n  case 'a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U': vocales++\n  }\n }\n fmt.Printf(\"Vocales: %d\\n\", vocales)\n}\n",
            "mustContain": [
              "for _, r := range frase",
              "switch r"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Funciones, múltiples retornos y parámetros variádicos (`...int`)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 30,
      "content": {
        "context": "Casi todas las funciones de la biblioteca estándar de Go retornan `(resultado, ok)` o `(resultado, error)`, y utilidades como `fmt.Println` o `append` aceptan una cantidad variable de argumentos gracias a los parámetros variádicos.",
        "theory": "La firma de una función en Go declara primero el nombre del parámetro y después su tipo: `func sumar(a int, b int) int`. Cuando parámetros consecutivos comparten tipo, puedes abreviar: `func sumar(a, b int) int`.\n\nUna seña de identidad de Go es el **retorno múltiple**: `func dividir(a, b int) (int, bool)`. Los paréntesis son obligatorios cuando hay dos o más valores de retorno. Quien llama la función recibe ambos valores (`cociente, ok := dividir(10, 2)`) o ignora alguno con `_`. Aunque existen los retornos nombrados (`(res int, ok bool)` con `return` desnudo), en funciones de más de unas pocas líneas suele preferirse `return valor1, valor2` explícito por claridad.\n\nAdemás, el último parámetro de una función puede ser **variádico** usando tres puntos antes del tipo (`numeros ...int`). Dentro de la función, `numeros` se comporta como un *slice* `[]int` que puedes recorrer con `range`. Incluso si ya tienes un *slice* `s := []int{1, 2, 3}`, puedes expandirlo en la llamada escribiendo `sumarTodos(s...)`.",
        "comparison": "- **Parámetro variádico vs *slice* normal**: `func f(nums ...int)` permite llamar `f()`, `f(1, 2)` o `f(slice...)`; `func f(nums []int)` exige pasar siempre un `[]int`.\n- **Error común**: colocar el parámetro variádico antes de otro parámetro (`func f(nums ...int, mult int)` no compila; el variádico siempre va al final).\n- **Error común**: omitir los paréntesis en retornos múltiples (`func f() int, bool` es inválido; debe ser `(int, bool)`).",
        "instructions": "Definir funciones con tipos explícitos en parámetros y retornos, devolver múltiples valores (la base del manejo de errores en Go) y crear funciones variádicas con `...T`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\n// Define func areaRectangulo(ancho, alto int) int\n\nfunc main() {\n\tfmt.Printf(\"Area: %d\\n\", areaRectangulo(6, 4))\n}",
        "expectedOutput": "Area: 24",
        "examples": [
          {
            "id": "go-u2-l3-example-1",
            "title": "Múltiples retornos con validación booleana",
            "explanation": "Ejemplo ejecutable: Múltiples retornos con validación booleana. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc dividirSeguro(a, b int) (int, bool) {\n\tif b == 0 {\n\t\treturn 0, false\n\t}\n\treturn a / b, true\n}\n\nfunc main() {\n\tif res, ok := dividirSeguro(20, 4); ok {\n\t\tfmt.Println(\"Resultado:\", res)\n\t}\n\t_, valido := dividirSeguro(10, 0)\n\tfmt.Println(\"División por cero válida:\", valido)\n}",
            "expectedOutput": "Resultado: 5\nDivisión por cero válida: false"
          },
          {
            "id": "go-u2-l3-example-2",
            "title": "Función variádica `...int` y expansión de slice",
            "explanation": "Ejemplo ejecutable: Función variádica `...int` y expansión de slice. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc sumarTodo(base int, extras ...int) int {\n\ttotal := base\n\tfor _, n := range extras {\n\t\ttotal += n\n\t}\n\treturn total\n}\n\nfunc main() {\n\tfmt.Println(\"Directo:\", sumarTodo(10, 5, 15))\n\tlista := []int{1, 2, 3}\n\tfmt.Println(\"Con slice:\", sumarTodo(10, lista...))\n}",
            "expectedOutput": "Directo: 30\nCon slice: 16"
          }
        ],
        "exercises": [
          {
            "id": "go-u2-l3-ex1",
            "title": "— Función básica con retorno único",
            "prompt": "Implementa `areaRectangulo(ancho, alto int) int` y llámala desde `main` con `6` y `4` para imprimir `Area: 24`.",
            "hint": "Escribe `func areaRectangulo(ancho, alto int) int { return ancho * alto }`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Define func areaRectangulo(ancho, alto int) int\n\nfunc main() {\n\tfmt.Printf(\"Area: %d\\n\", areaRectangulo(6, 4))\n}",
            "expectedOutput": "Area: 24",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc areaRectangulo(ancho, alto int) int { return ancho * alto }\n\nfunc main() { fmt.Printf(\"Area: %d\\n\", areaRectangulo(6, 4)) }\n",
            "mustContain": [
              "func areaRectangulo(ancho, alto int) int",
              "return ancho * alto"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u2-l3-ex2",
            "title": "— Mínimo y máximo con retorno múltiple",
            "prompt": "Implementa `ordenarPar(a, b int) (int, int)` para que devuelva primero el menor y luego el mayor. En `main`, llama `menor, mayor := ordenarPar(42, 17)` e imprime `Menor=17 | Mayor=42`.",
            "hint": "Si `a > b`, `return b, a`; si no, `return a, b`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc ordenarPar(a, b int) (int, int) {\n\t// Devuelve primero el menor y después el mayor\n\treturn 0, 0\n}\n\nfunc main() {\n\tmenor, mayor := ordenarPar(42, 17)\n\tfmt.Printf(\"Menor=%d | Mayor=%d\\n\", menor, mayor)\n}",
            "expectedOutput": "Menor=17 | Mayor=42",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc ordenarPar(a, b int) (int, int) {\n if a > b { return b, a }\n return a, b\n}\n\nfunc main() {\n menor, mayor := ordenarPar(42, 17)\n fmt.Printf(\"Menor=%d | Mayor=%d\\n\", menor, mayor)\n}\n",
            "mustContain": [
              "func ordenarPar(a, b int) (int, int)",
              "return b, a"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u2-l3-ex3",
            "title": "— Reparar firma variádica y paréntesis de retorno",
            "prompt": "Corrige la firma de `promediar` (el parámetro `...int` debe ir al final y los retornos entre paréntesis) y maneja el caso vacío sin dividir por cero para imprimir `Promedio=20 | Ok=true` y `Vacio=false`.",
            "hint": "Mueve `factor int` antes de `nums ...int`, envuelve `(float64, bool)` entre paréntesis y ajusta la primera llamada a `promediar(2, 5, 15)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc promediar(nums ...int, factor int) float64, bool {\n\tif len(nums) == 0 {\n\t\treturn 0, false\n\t}\n\tsuma := 0\n\tfor _, n := range nums {\n\t\tsuma += n\n\t}\n\treturn float64(suma*factor) / float64(len(nums)), true\n}\n\nfunc main() {\n\tp, ok := promediar(5, 15, 2)\n\t_, okVacio := promediar(2)\n\tfmt.Printf(\"Promedio=%.0f | Ok=%t\\n\", p, ok)\n\tfmt.Printf(\"Vacio=%t\\n\", okVacio)\n}",
            "expectedOutput": "Promedio=20 | Ok=true\nVacio=false",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc promediar(factor int, nums ...int) (float64, bool) {\n if len(nums) == 0 { return 0, false }\n suma := 0\n for _, n := range nums { suma += n }\n return float64(suma*factor) / float64(len(nums)), true\n}\n\nfunc main() {\n p, ok := promediar(2, 5, 15)\n _, okVacio := promediar(2)\n fmt.Printf(\"Promedio=%.0f | Ok=%t\\n\", p, ok)\n fmt.Printf(\"Vacio=%t\\n\", okVacio)\n}\n",
            "mustContain": [
              "func promediar(factor int, nums ...int) (float64, bool)",
              "promediar(2, 5, 15)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u2-l3-ex4",
            "title": "— Estadísticas variádicas con corte por etiqueta",
            "prompt": "Define `filtrarMayores(umbral int, valores ...int) (int, int)` que cuente cuántos `valores` son `>= umbral` y devuelva `(cantidad, sumaDeEsosValores)`. Con `umbral = 10` y `valores` `4, 12, 8, 25, 10`, imprime `Aprobados=3 | Suma=47`.",
            "hint": "Recorre `valores` con `for _, v := range valores`; si `v >= umbral`, haz `cant++` y `suma += v`.\n\n---",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Define filtrarMayores(umbral int, valores ...int) (int, int)\n\nfunc main() {\n\tdatos := []int{4, 12, 8, 25, 10}\n\tcant, suma := filtrarMayores(10, datos...)\n\tfmt.Printf(\"Aprobados=%d | Suma=%d\\n\", cant, suma)\n}",
            "expectedOutput": "Aprobados=3 | Suma=47",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc filtrarMayores(umbral int, valores ...int) (int, int) {\n cant, suma := 0, 0\n for _, v := range valores { if v >= umbral { cant++; suma += v } }\n return cant, suma\n}\n\nfunc main() {\n datos := []int{4, 12, 8, 25, 10}\n cant, suma := filtrarMayores(10, datos...)\n fmt.Printf(\"Aprobados=%d | Suma=%d\\n\", cant, suma)\n}\n",
            "mustContain": [
              "valores ...int",
              "(int, int)",
              "datos..."
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "`defer` (orden LIFO) y funciones anónimas / closures",
      "type": "EXERCISE_GUIDED",
      "xpReward": 30,
      "content": {
        "context": "En Go `defer` garantiza cerrar archivos, liberar candados (`Mutex`) o registrar salidas incluso si una función retorna antes por error. Por su parte, los *closures* permiten crear generadores, filtros configurables y manejadores HTTP compactos.",
        "theory": "La sentencia `defer` pospone la ejecución de una llamada a función hasta justo antes de que la función contenedora retorne. Tiene dos reglas fundamentales:\n1. **Orden LIFO**: si registras múltiples `defer`, se ejecutan en orden inverso al que fueron apilados (el último en diferirse es el primero en ejecutarse).\n2. **Evaluación inmediata de argumentos**: los argumentos pasados a la función diferida se evalúan en el instante en que aparece el `defer`, no cuando la función finalmente retorna.\n\nPor otro lado, en Go las funciones son ciudadanos de primera clase: puedes asignarlas a variables, pasarlas como parámetros o definir **funciones anónimas** (`func(x int) int { return x * 2 }`). Cuando una función anónima referencia variables declaradas en su función contenedora, forma un **closure**: conserva el acceso (por referencia) a esa variable incluso después de que la función creadora haya terminado, manteniendo estado privado entre llamadas.",
        "comparison": "- **`defer fn(x)` vs `defer func() { fn(x) }()`**: el primero congela el valor actual de `x` al registrar el `defer`; el segundo lee `x` al momento de ejecutarse al final de la función.\n- **Error común**: usar `defer` dentro de un bucle largo esperando que cierre recursos en cada vuelta (los `defer` no se ejecutan hasta que termina toda la función, acumulando recursos).\n- **Error común**: olvidar los paréntesis `()` al final de una función anónima autoejecutada o diferida (`defer func() { ... }()`).",
        "instructions": "Entender la pila LIFO (*Last-In, First-Out*) de `defer` junto con la evaluación inmediata de sus argumentos, y construir funciones anónimas y *closures* que capturan estado de su entorno léxico.",
        "initialCode": "package main\n\nimport \"fmt\"\n\nfunc trazar() {\n\t// Registra dos defer y luego imprime \"inicio\" (o viceversa respetando el orden LIFO)\n}\n\nfunc main() {\n\ttrazar()\n}",
        "expectedOutput": "inicio\ncerrando-2\ncerrando-1",
        "examples": [
          {
            "id": "go-u2-l4-example-1",
            "title": "Orden LIFO de `defer` y captura temprana de argumentos",
            "explanation": "Ejemplo ejecutable: Orden LIFO de `defer` y captura temprana de argumentos. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc demoDefer() {\n\tx := 10\n\tdefer fmt.Printf(\"Primero diferido (x=%d)\\n\", x)\n\tx = 99\n\tdefer fmt.Printf(\"Segundo diferido (x=%d)\\n\", x)\n\tfmt.Println(\"Cuerpo ejecutado\")\n}\n\nfunc main() {\n\tdemoDefer()\n}",
            "expectedOutput": "Cuerpo ejecutado\nSegundo diferido (x=99)\nPrimero diferido (x=10)"
          },
          {
            "id": "go-u2-l4-example-2",
            "title": "Fábrica de",
            "explanation": "Ejemplo ejecutable: Fábrica de. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc crearAcumulador(inicial int) func(int) int {\n\ttotal := inicial\n\treturn func(delta int) int {\n\t\ttotal += delta\n\t\treturn total\n\t}\n}\n\nfunc main() {\n\tcuenta := crearAcumulador(100)\n\tfmt.Println(cuenta(25))\n\tfmt.Println(cuenta(-10))\n}",
            "expectedOutput": "125\n115"
          }
        ],
        "exercises": [
          {
            "id": "go-u2-l4-ex1",
            "title": "— Secuencia LIFO con `defer`",
            "prompt": "Completa `trazar()` usando `defer` para que, aunque `\"inicio\"` se ejecute de forma normal al principio, las líneas diferidas impriman exactamente:\n     `inicio`\n     `cerrando-2`\n     `cerrando-1`",
            "hint": "Pon primero `defer fmt.Println(\"cerrando-1\")`, luego `defer fmt.Println(\"cerrando-2\")` y después `fmt.Println(\"inicio\")`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc trazar() {\n\t// Registra dos defer y luego imprime \"inicio\" (o viceversa respetando el orden LIFO)\n}\n\nfunc main() {\n\ttrazar()\n}",
            "expectedOutput": "inicio\ncerrando-2\ncerrando-1",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc trazar() {\n defer fmt.Println(\"cerrando-1\")\n defer fmt.Println(\"cerrando-2\")\n fmt.Println(\"inicio\")\n}\n\nfunc main() { trazar() }\n",
            "mustContain": [
              "defer fmt.Println(\"cerrando-1\")",
              "defer fmt.Println(\"cerrando-2\")"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u2-l4-ex2",
            "title": "— Multiplicador configurable con *closure",
            "prompt": "Implementa `nuevoMultiplicador(factor int) func(int) int`. En `main`, crea `triplicar := nuevoMultiplicador(3)` e imprime `triplicar(7)` -> `Resultado: 21`.",
            "hint": "Devuelve `func(n int) int { return n * factor }`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa nuevoMultiplicador(factor int) func(int) int\n\nfunc main() {\n\ttriplicar := nuevoMultiplicador(3)\n\tfmt.Printf(\"Resultado: %d\\n\", triplicar(7))\n}",
            "expectedOutput": "Resultado: 21",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc nuevoMultiplicador(factor int) func(int) int {\n return func(n int) int { return n * factor }\n}\n\nfunc main() {\n triplicar := nuevoMultiplicador(3)\n fmt.Printf(\"Resultado: %d\\n\", triplicar(7))\n}\n",
            "mustContain": [
              "func nuevoMultiplicador(factor int) func(int) int",
              "return func("
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u2-l4-ex3",
            "title": "— Reparar argumento congelado en `defer`",
            "prompt": "El código siguiente imprime `Estado final: pendiente` porque `estado` se evalúa antes de cambiar a `\"completado\"`. Envuélvelo en `defer func() { ... }()` para que imprima `Estado final: completado`.",
            "hint": "Reemplaza el `defer` directo por `defer func() { fmt.Printf(\"Estado final: %s\\n\", estado) }()`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc procesar() {\n\testado := \"pendiente\"\n\tdefer fmt.Printf(\"Estado final: %s\\n\", estado)\n\testado = \"completado\"\n}\n\nfunc main() {\n\tprocesar()\n}",
            "expectedOutput": "Estado final: completado",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc procesar() {\n estado := \"pendiente\"\n defer func() { fmt.Printf(\"Estado final: %s\\n\", estado) }()\n estado = \"completado\"\n}\n\nfunc main() { procesar() }\n",
            "mustContain": [
              "defer func()",
              "}()"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u2-l4-ex4",
            "title": "— Generador de tickets con limpieza diferida",
            "prompt": "Crea `crearGenerador(prefijo string) func() string` que mantenga un contador interno empezando en `1` y devuelva `\"T-1\"`, `\"T-2\"`, etc. En `main`, registra `defer fmt.Println(\"Turno cerrado\")`, llama al generador dos veces para `\"T\"` e imprime ambos códigos antes del mensaje diferido.",
            "hint": "Usa `n := 0` dentro de `crearGenerador`; en el closure haz `n++` y devuelve `fmt.Sprintf(\"%s-%d\", prefijo, n)`.\n\n---",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa crearGenerador(prefijo string) func() string\n\nfunc main() {\n\tdefer fmt.Println(\"Turno cerrado\")\n\tsiguiente := crearGenerador(\"T\")\n\tfmt.Println(siguiente())\n\tfmt.Println(siguiente())\n}",
            "expectedOutput": "T-1\nT-2\nTurno cerrado",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc crearGenerador(prefijo string) func() string {\n n := 0\n return func() string { n++; return fmt.Sprintf(\"%s-%d\", prefijo, n) }\n}\n\nfunc main() {\n defer fmt.Println(\"Turno cerrado\")\n siguiente := crearGenerador(\"T\")\n fmt.Println(siguiente())\n fmt.Println(siguiente())\n}\n",
            "mustContain": [
              "func crearGenerador",
              "defer fmt.Println(\"Turno cerrado\")",
              "fmt.Sprintf"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "— Auditoría con *closure* y `defer` LIFO",
    "description": "Examen formativo: — Auditoría con *closure* y `defer` LIFO. Consolida conceptos de Go y resuelve retos ejecutables.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "go-u2-q1",
        "prompt": "¿Cuál es la regla de alcance de la variable `n` en `if n := calcular(); n > 0 { ... } else { ... }`?",
        "codeSnippet": null,
        "options": [
          "n` es visible en toda la función que contiene al `if`.",
          "n` solo es visible dentro del bloque `if` y su bloque `else`.",
          "n` solo existe dentro del `if`, no en el `else`.",
          "n` se convierte automáticamente en una variable global."
        ],
        "correctIndex": 0,
        "explanation": "Las variables declaradas en la sentencia corta de un `if` tienen alcance limitado tanto al bloque `if` como a sus ramas `else if` / `else`, y dejan de existir al cerrarse el condicional."
      },
      {
        "id": "go-u2-q2",
        "prompt": "¿Qué imprime este código?",
        "codeSnippet": "x := 2\nswitch x {\ncase 1, 2:\n\tfmt.Print(\"A\")\ncase 2, 3:\n\tfmt.Print(\"B\")\ndefault:\n\tfmt.Print(\"C\")\n}",
        "options": [
          "AB",
          "ABC",
          "A",
          "Error de compilación porque `2` aparece en dos casos."
        ],
        "correctIndex": 0,
        "explanation": "En Go el `switch` evalúa casos de arriba abajo y termina automáticamente tras ejecutar el primer `case` coincidente (`case 1, 2:`), sin *fallthrough*."
      },
      {
        "id": "go-u2-q3",
        "prompt": "Al iterar un `string` en Go con `for i, ch := range texto`, ¿qué tipo tiene `ch`?",
        "codeSnippet": null,
        "options": [
          "rune` (código Unicode decodificado de UTF-8).",
          "byte` sin signo (`uint8`).",
          "string` de longitud 1.",
          "*byte` (puntero al carácter)."
        ],
        "correctIndex": 0,
        "explanation": "`for ... range` sobre un `string` decodifica cada carácter UTF-8 y entrega su desplazamiento en bytes `i` junto con el `rune` correspondiente."
      },
      {
        "id": "go-u2-q4",
        "prompt": "Tienes `func sumar(vals ...int) int` y un *slice* `s := []int{3, 4, 5}`. ¿Cómo pasas `s` a `sumar`?",
        "codeSnippet": null,
        "options": [
          "sumar(s)",
          "sumar(*s)",
          "sumar(&s)",
          "sumar(s...)"
        ],
        "correctIndex": 0,
        "explanation": "Para desempaquetar un *slice* existente como argumentos de un parámetro variádico `...T`, Go exige añadir `...` después del nombre del slice (`s...`)."
      },
      {
        "id": "go-u2-q5",
        "prompt": "¿Qué imprime `f()` al ejecutarse?",
        "codeSnippet": "func f() {\n\tn := 1\n\tdefer fmt.Print(n)\n\tn = 2\n\tdefer fmt.Print(n)\n\tfmt.Print(3)\n}",
        "options": [
          "321",
          "322",
          "123",
          "312"
        ],
        "correctIndex": 0,
        "explanation": "Primero imprime `3`; luego desapila el segundo `defer` (que capturó `n = 2`) y por último el primero (que capturó `n = 1`), produciendo `321`."
      }
    ],
    "practicalTasks": [
      {
        "id": "go-u2-p1",
        "title": "— Evaluador variádico de calificaciones con `switch`",
        "prompt": "Implementa `evaluarNotas(notas ...int) (float64, string)`: si no hay notas devuelve `0, \"Sin datos\"`; de lo contrario calcula el promedio decimal y clasifica `\"Sobresaliente\"` (`>= 90`), `\"Aprobado\"` (`>= 70`) o `\"Refuerzo\"` (`< 70`). En `main`, evalúa `80, 95, 65` e imprime `Promedio: 80.0 | Estado: Aprobado`.",
        "hint": "Suma las notas en un `for _, n := range notas`, calcula `prom := float64(suma) / float64(len(notas))` y clasifica `prom` con `switch { ... }`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa evaluarNotas(notas ...int) (float64, string)\n\nfunc main() {\n\tprom, estado := evaluarNotas(80, 95, 65)\n\tfmt.Printf(\"Promedio: %.1f | Estado: %s\\n\", prom, estado)\n}",
        "expectedOutput": "Promedio: 80.0 | Estado: Aprobado",
        "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc evaluarNotas(notas ...int) (float64, string) {\n if len(notas) == 0 { return 0, \"Sin datos\" }\n suma := 0\n for _, n := range notas { suma += n }\n prom := float64(suma) / float64(len(notas))\n estado := \"Refuerzo\"\n switch { case prom >= 90: estado = \"Sobresaliente\"; case prom >= 70: estado = \"Aprobado\" }\n return prom, estado\n}\n\nfunc main() {\n prom, estado := evaluarNotas(80, 95, 65)\n fmt.Printf(\"Promedio: %.1f | Estado: %s\\n\", prom, estado)\n}\n",
        "mustContain": [
          "notas ...int",
          "(float64, string)",
          "switch {"
        ],
        "mustNotContain": []
      },
      {
        "id": "go-u2-p2",
        "title": "— Auditoría con *closure* y `defer` LIFO",
        "prompt": "Implementa `crearLimitador(max int) func(int) bool` que lleve un acumulado interno: si `acumulado + consumo <= max`, suma `consumo` y devuelve `true`; si lo supera, no suma y devuelve `false`. En `main`, registra `defer fmt.Println(\"Fin auditoria\")` antes de llamar `usar := crearLimitador(10)` con `4`, `5` y `3` usando `if ok := usar(...); ok` para imprimir solo los aceptados (`+4`, `+5`) y al final `Fin auditoria`.",
        "hint": "Usa un `for _, gasto := range [3]int{4, 5, 3}` y dentro haz `if ok := usar(gasto); ok { fmt.Printf(\"+%d\\n\", gasto) }`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa crearLimitador(max int) func(int) bool\n\nfunc main() {\n\tdefer fmt.Println(\"Fin auditoria\")\n\tusar := crearLimitador(10)\n\t// Prueba con 4, 5 y 3 usando if con sentencia corta\n}",
        "expectedOutput": "+4\n+5\nFin auditoria",
        "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc crearLimitador(max int) func(int) bool {\n acumulado := 0\n return func(consumo int) bool {\n  if acumulado+consumo <= max { acumulado += consumo; return true }\n  return false\n }\n}\n\nfunc main() {\n defer fmt.Println(\"Fin auditoria\")\n usar := crearLimitador(10)\n for _, gasto := range [3]int{4, 5, 3} {\n  if ok := usar(gasto); ok { fmt.Printf(\"+%d\\n\", gasto) }\n }\n}\n",
        "mustContain": [
          "func crearLimitador",
          "defer fmt.Println",
          "if ok :="
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
