import type { SectionSeed } from '../types';

export const unit1 = {
  "concept": {
    "slug": "primeros-pasos-go",
    "title": "Primeros pasos en Go",
    "description": "Primeros pasos en Go. Avanza desde fundamentos hasta dominar Go idiomático y determinista.",
    "orderIndex": 1
  },
  "lessons": [
    {
      "title": "Anatomía de `package main`, `import \"fmt\"` y `fmt.Println` / `fmt.Printf`",
      "type": "INTRO",
      "xpReward": 15,
      "content": {
        "context": "Todo microservicio, CLI o herramienta de diagnóstico escrita en Go arranca en `package main` dentro de `func main()`. Formatear salidas claras en consola con `fmt` es la base diaria para emitir bitácoras, métricas de estado y reportes automatizados.",
        "theory": "Un archivo ejecutable de Go sigue un orden estricto de tres partes. Primero, la declaración `package main` le indica al compilador que este código produce un binario ejecutable y no una biblioteca reutilizable. Segundo, la sección `import \"fmt\"` carga el paquete estándar de entrada/salida formateada; en Go, importar un paquete que no utilizas provoca un error inmediato de compilación para mantener el código limpio y los tiempos de compilación bajos.\n\nTercero, la función `func main()` actúa como punto de entrada único del programa. Ten presente una regla sintáctica estricta de Go: la llave de apertura `{` debe ir en la misma línea que `func main()`, nunca en la línea siguiente, porque el compilador inserta puntos y comas automáticos al final de ciertas líneas.\n\nPara imprimir en salida estándar usamos `fmt.Println`, que separa argumentos con espacios y agrega un salto de línea al final, o `fmt.Printf`, que sustituye verbos de formato (`%s` para texto, `%d` para enteros, `%f` o `%.2f` para decimales, `%v` para valor genérico) sin añadir salto de línea automático salvo que escribas `\\n`.",
        "comparison": "- **`fmt.Println` vs `fmt.Printf`**: `Println` añade espacios entre argumentos y `\\n` al final; `Printf` exige especificar el formato y `\\n` explícitamente cuando quieres cambiar de línea.\n- **Error común**: importar `\"fmt\"` sin llamarlo en el código genera `imported and not used: \"fmt\"`.\n- **Error común**: colocar `{` en una nueva línea debajo de `func main()` rompe la compilación por inserción automática de `;`.",
        "instructions": "Comprender la estructura mínima obligatoria de un programa ejecutable en Go (`package main`, `import \"fmt\"`, `func main()`) y dominar la diferencia práctica entre `fmt.Println` y `fmt.Printf` con verbos de formato.",
        "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\t// Imprime Hola, Gopher usando fmt.Println\n}",
        "expectedOutput": "Hola, Gopher",
        "examples": [
          {
            "id": "go-u1-l1-example-1",
            "title": "Programa mínimo con `fmt.Println` y comentarios",
            "explanation": "Ejemplo ejecutable: Programa mínimo con `fmt.Println` y comentarios. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\t// Punto de entrada del binario en Go\n\tfmt.Println(\"Hola, Go!\")\n\tfmt.Println(\"Compilador:\", \"Go 1.23+\")\n}",
            "expectedOutput": "Hola, Go!\nCompilador: Go 1.23+"
          },
          {
            "id": "go-u1-l1-example-2",
            "title": "Formato preciso con `fmt.Printf` y verbos `%s`, `%d`, `%.2f`",
            "explanation": "Ejemplo ejecutable: Formato preciso con `fmt.Printf` y verbos `%s`, `%d`, `%.2f`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Printf(\"Servicio: %s | Puerto: %d | Latencia: %.2f ms\\n\", \"api-pagos\", 8080, 12.345)\n}",
            "expectedOutput": "Servicio: api-pagos | Puerto: 8080 | Latencia: 12.35 ms"
          }
        ],
        "exercises": [
          {
            "id": "go-u1-l1-ex1",
            "title": "— Tu primer binario en Go",
            "prompt": "Completa `func main()` para imprimir exactamente `Hola, Gopher` en consola.",
            "hint": "Escribe `fmt.Println(\"Hola, Gopher\")` dentro de `main()`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\t// Imprime Hola, Gopher usando fmt.Println\n}",
            "expectedOutput": "Hola, Gopher",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n fmt.Println(\"Hola, Gopher\")\n}\n",
            "mustContain": [
              "package main",
              "import \"fmt\"",
              "fmt.Println(\"Hola, Gopher\")"
            ],
            "mustNotContain": [
              "fmt.Scan"
            ]
          },
          {
            "id": "go-u1-l1-ex2",
            "title": "— Tarjeta formateada con `fmt.Printf`",
            "prompt": "Usa `fmt.Printf` para imprimir exactamente dos líneas:\n     `Curso: Go`\n     `Unidad: 1 | Leccion: 1`",
            "hint": "Llama `fmt.Printf(\"Curso: %s\\n\", \"Go\")` y `fmt.Printf(\"Unidad: %d | Leccion: %d\\n\", 1, 1)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\t// Usa fmt.Printf con %s, %d y \\n para ambas líneas\n}",
            "expectedOutput": "Curso: Go\nUnidad: 1 | Leccion: 1",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n fmt.Printf(\"Curso: %s\\n\", \"Go\")\n fmt.Printf(\"Unidad: %d | Leccion: %d\\n\", 1, 1)\n}\n",
            "mustContain": [
              "fmt.Printf",
              "%s",
              "%d",
              "\\n"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u1-l1-ex3",
            "title": "— Reparar llaves e importación sobrante",
            "prompt": "El siguiente código falla al compilar porque `\"strings\"` no se utiliza y la llave `{` de `main` está en la línea siguiente. Corrígelo para que imprima `Estado: operativo`.",
            "hint": "Elimina `\"strings\"` del bloque `import` y sube la llave `{` a la misma línea de `func main()`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main()\n{\n\tfmt.Println(\"Estado: operativo\")\n}",
            "expectedOutput": "Estado: operativo",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n fmt.Println(\"Estado: operativo\")\n}\n",
            "mustContain": [
              "func main() {"
            ],
            "mustNotContain": [
              "\"strings\""
            ]
          },
          {
            "id": "go-u1-l1-ex4",
            "title": "— Resumen numérico de telemetría",
            "prompt": "Imprime exactamente dos líneas: la primera con `fmt.Println` mostrando `[Monitor] Nodo activo`, y la segunda con `fmt.Printf` mostrando `CPU: 42.50% | Tareas: 8` a partir de `\"CPU\"`, `42.5` y `8`.",
            "hint": "En `fmt.Printf` escribe `%%` para imprimir el símbolo literal `%`: `fmt.Printf(\"%s: %.2f%% | Tareas: %d\\n\", \"CPU\", 42.5, 8)`.\n\n---",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\t// Línea 1 con fmt.Println, línea 2 con fmt.Printf\n}",
            "expectedOutput": "[Monitor] Nodo activo\nCPU: 42.50% | Tareas: 8",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n fmt.Println(\"[Monitor] Nodo activo\")\n fmt.Printf(\"%s: %.2f%% | Tareas: %d\\n\", \"CPU\", 42.5, 8)\n}\n",
            "mustContain": [
              "fmt.Println",
              "fmt.Printf",
              "%.2f",
              "%d"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Variables (`var`, `:=`), valores cero y constantes (`const`, `iota`)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 20,
      "content": {
        "context": "En Go ninguna variable queda con \"basura de memoria\": todo espacio reservado nace en un estado predecible llamado *valor cero*, lo que simplifica estructuras de configuración y contadores. Además, `iota` permite crear códigos de estado legibles sin repetir números manuales.",
        "theory": "Go ofrece dos formas principales de declarar variables. Dentro o fuera de una función puedes usar `var nombre tipo = valor` (o `var nombre tipo` sin asignar). Cuando omites el valor inicial, Go asigna automáticamente el **valor cero** del tipo: `0` para enteros y flotantes, `false` para `bool` y `\"\"` (cadena vacía) para `string`.\n\nDentro de una función es idiomático usar la **declaración corta** `nombre := valor`, donde Go infiere el tipo a partir de la expresión derecha. Recuerda dos reglas: `:=` solo funciona dentro de funciones y al menos una variable a la izquierda debe ser nueva en ese ámbito. Igual que con los paquetes, toda variable local declarada debe leerse al menos una vez o el compilador rechazará el archivo.\n\nPara valores inmutables conocidos al compilar se usa `const`. Dentro de un bloque `const (...)`, el identificador especial `iota` comienza en `0` en la primera línea y se incrementa en `1` en cada constante siguiente, facilitando enumeraciones limpias como roles, días o estados de proceso.",
        "comparison": "- **`var` vs `:=`**: usa `var` cuando quieras el valor cero explícito, necesites un tipo distinto al inferido o declares a nivel de paquete; usa `:=` para inicializar de inmediato dentro de funciones.\n- **Error común**: usar `:=` fuera de `func` provoca un error de sintaxis (`non-declaration statement outside function body`).\n- **Error común**: redeclarar una variable existente con `:=` sin ninguna variable nueva a la izquierda (`no new variables on left side of :=`).",
        "instructions": "Declarar variables mediante `var` y declaración corta `:=`, predecir el valor cero de cada tipo básico y definir constantes enumeradas con `const` e `iota`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\t// Declara ciudad y codigo con := e imprímelos\n}",
        "expectedOutput": "Madrid - 28001",
        "examples": [
          {
            "id": "go-u1-l2-example-1",
            "title": "`var` con valor cero vs declaración corta `:=`",
            "explanation": "Ejemplo ejecutable: `var` con valor cero vs declaración corta `:=`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nvar versionGlobal = \"1.23\"\n\nfunc main() {\n\tvar visitas int\n\tvar listo bool\n\tusuario := \"ana\"\n\n\tfmt.Printf(\"Global=%s | visitas=%d | listo=%t | usuario=%s\\n\", versionGlobal, visitas, listo, usuario)\n}",
            "expectedOutput": "Global=1.23 | visitas=0 | listo=false | usuario=ana"
          },
          {
            "id": "go-u1-l2-example-2",
            "title": "Constantes e `iota` para estados de orden",
            "explanation": "Ejemplo ejecutable: Constantes e `iota` para estados de orden. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nconst (\n\tEstadoPendiente = iota\n\tEstadoProcesando\n\tEstadoCompletado\n)\n\nfunc main() {\n\tfmt.Println(\"Pendiente:\", EstadoPendiente)\n\tfmt.Println(\"Procesando:\", EstadoProcesando)\n\tfmt.Println(\"Completado:\", EstadoCompletado)\n}",
            "expectedOutput": "Pendiente: 0\nProcesando: 1\nCompletado: 2"
          }
        ],
        "exercises": [
          {
            "id": "go-u1-l2-ex1",
            "title": "— Declaración corta e impresión",
            "prompt": "Declara con `:=` una variable `ciudad` con `\"Madrid\"` y `codigo` con `28001`. Imprime `Madrid - 28001`.",
            "hint": "Escribe `ciudad := \"Madrid\"` y `codigo := 28001`, luego `fmt.Printf(\"%s - %d\\n\", ciudad, codigo)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\t// Declara ciudad y codigo con := e imprímelos\n}",
            "expectedOutput": "Madrid - 28001",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n ciudad := \"Madrid\"\n codigo := 28001\n fmt.Printf(\"%s - %d\\n\", ciudad, codigo)\n}\n",
            "mustContain": [
              ":=",
              "ciudad",
              "codigo"
            ],
            "mustNotContain": [
              "var ciudad"
            ]
          },
          {
            "id": "go-u1-l2-ex2",
            "title": "— Comprobar valores cero",
            "prompt": "Declara con `var` sin asignar valor: `contador` de tipo `int`, `tasa` de tipo `float64`, `habilitado` de tipo `bool` y `etiqueta` de tipo `string`. Imprime exactamente `int=0 float=0.0 bool=false str=[]` colocando `etiqueta` entre corchetes.",
            "hint": "Usa `fmt.Printf(\"int=%d float=%.1f bool=%t str=[%s]\\n\", contador, tasa, habilitado, etiqueta)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\t// Declara las cuatro variables sin inicializar y muéstralas con Printf\n}",
            "expectedOutput": "int=0 float=0.0 bool=false str=[]",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n var contador int\n var tasa float64\n var habilitado bool\n var etiqueta string\n fmt.Printf(\"int=%d float=%.1f bool=%t str=[%s]\\n\", contador, tasa, habilitado, etiqueta)\n}\n",
            "mustContain": [
              "var contador int",
              "var tasa float64",
              "var habilitado bool",
              "var etiqueta string"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u1-l2-ex3",
            "title": "— Corregir `:=` global y variable sin uso",
            "prompt": "Este programa falla porque usa `:=` a nivel de paquete y declara `temporal` sin usarla. Corrígelo convirtiendo `puerto` en constante o `var` y eliminando `temporal` para imprimir `Puerto: 3000`.",
            "hint": "Cambia `puerto := 3000` por `const puerto = 3000` (o `var puerto = 3000`) y borra `temporal := 99`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\npuerto := 3000\n\nfunc main() {\n\ttemporal := 99\n\tfmt.Printf(\"Puerto: %d\\n\", puerto)\n}",
            "expectedOutput": "Puerto: 3000",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nconst puerto = 3000\n\nfunc main() {\n fmt.Printf(\"Puerto: %d\\n\", puerto)\n}\n",
            "mustContain": [
              "3000"
            ],
            "mustNotContain": [
              "puerto :=",
              "temporal"
            ]
          },
          {
            "id": "go-u1-l2-ex4",
            "title": "— Niveles de prioridad con `iota` desplazado",
            "prompt": "Define un bloque `const` con `PrioridadBaja = iota + 1`, `PrioridadMedia` y `PrioridadAlta` (deben valer `1`, `2` y `3`). Imprime `Baja=1 Media=2 Alta=3`.",
            "hint": "Go repite automáticamente la expresión `iota + 1` en las líneas siguientes del bloque `const`.\n\n---",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Define aquí el bloque const con iota + 1\n\nfunc main() {\n\tfmt.Printf(\"Baja=%d Media=%d Alta=%d\\n\", PrioridadBaja, PrioridadMedia, PrioridadAlta)\n}",
            "expectedOutput": "Baja=1 Media=2 Alta=3",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nconst (\n PrioridadBaja = iota + 1\n PrioridadMedia\n PrioridadAlta\n)\n\nfunc main() {\n fmt.Printf(\"Baja=%d Media=%d Alta=%d\\n\", PrioridadBaja, PrioridadMedia, PrioridadAlta)\n}\n",
            "mustContain": [
              "const (",
              "iota + 1",
              "PrioridadMedia",
              "PrioridadAlta"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Tipos básicos (`int`, `float64`, `bool`, `string` UTF-8, `rune`) y conversiones explícitas",
      "type": "EXERCISE_GUIDED",
      "xpReward": 20,
      "content": {
        "context": "Al calcular precios, porcentajes o longitudes de texto con caracteres Unicode, mezclar enteros con flotantes sin conversión explícita provoca errores sutiles de redondeo en otros lenguajes. Go exige que cada cambio de tipo sea visible en el código para evitar pérdidas silenciosas de precisión.",
        "theory": "Los tipos escalares más usados en Go son:\n- `int`: entero con signo cuyo tamaño coincide con la arquitectura (64 bits en sistemas modernos).\n- `float64`: número de coma flotante de doble precisión (el estándar para decimales).\n- `bool`: booleano estricto (`true` o `false`); nunca se convierte automáticamente a `0` o `1`.\n- `string`: secuencia inmutable de bytes codificada en UTF-8. Su `len(s)` devuelve la cantidad de **bytes**, no necesariamente de caracteres visuales.\n- `rune`: alias de `int32` que representa un punto de código Unicode (por ejemplo `'ñ'` o `'🚀'`). Se escribe entre comillas simples `'A'`.\n\nUna regla inquebrantable de Go es que **no existen conversiones implícitas** entre tipos distintos, ni siquiera entre `int` y `float64` o entre `int32` e `int64`. Si intentas sumar `5 + 2.5` usando variables (`a + b`), el compilador lo rechaza. Debes escribir la conversión explícita `float64(a) + b`. De igual modo, convertir un `int` a texto decimal requiere el paquete `strconv` (`strconv.Itoa(n)`), ya que `string(65)` interpreta `65` como código Unicode (`\"A\"`), no como `\"65\"`.",
        "comparison": "- **`string(65)` vs `strconv.Itoa(65)`**: `string(rune(65))` produce `\"A\"`, mientras que `strconv.Itoa(65)` produce `\"65\"`.\n- **Error común**: operar `total / cantidad` cuando ambos son `int` realiza división entera y descarta decimales; convierte primero a `float64(total) / float64(cantidad)`.\n- **Error común**: escribir `(float64) x` estilo C/Java en lugar de `float64(x)`.",
        "instructions": "Diferenciar los tipos primitivos de Go (`int`, `float64`, `bool`, `string` UTF-8 y `rune`), comprender la prohibición total de conversiones implícitas y aplicar conversiones explícitas `T(valor)`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tunidades := 3\n\tprecio := 4.5\n\t// Calcula total y muéstralo con dos decimales\n}",
        "expectedOutput": "Total: 13.50",
        "examples": [
          {
            "id": "go-u1-l3-example-1",
            "title": "Conversión explícita entre `int` y `float64` al calcular promedio",
            "explanation": "Ejemplo ejecutable: Conversión explícita entre `int` y `float64` al calcular promedio. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsuma := 19\n\tcantidad := 4\n\tpromedio := float64(suma) / float64(cantidad)\n\tfmt.Printf(\"Entera: %d | Decimal: %.2f\\n\", suma/cantidad, promedio)\n}",
            "expectedOutput": "Entera: 4 | Decimal: 4.75"
          },
          {
            "id": "go-u1-l3-example-2",
            "title": "`string` UTF-8, `rune` y `strconv.Itoa`",
            "explanation": "Ejemplo ejecutable: `string` UTF-8, `rune` y `strconv.Itoa`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tsimbolo := 'ñ'\n\ttexto := \"Año\"\n\tnumeroTexto := strconv.Itoa(2026)\n\tfmt.Printf(\"Rune=%c (%d) | Bytes=%d | Texto=%s\\n\", simbolo, simbolo, len(texto), numeroTexto)\n}",
            "expectedOutput": "Rune=ñ (241) | Bytes=4 | Texto=2026"
          }
        ],
        "exercises": [
          {
            "id": "go-u1-l3-ex1",
            "title": "— Suma mixta explícita",
            "prompt": "Dadas `unidades := 3` y `precio := 4.5`, calcula `total` convirtiendo `unidades` a `float64`. Imprime `Total: 13.50`.",
            "hint": "Escribe `total := float64(unidades) * precio` y luego `fmt.Printf(\"Total: %.2f\\n\", total)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tunidades := 3\n\tprecio := 4.5\n\t// Calcula total y muéstralo con dos decimales\n}",
            "expectedOutput": "Total: 13.50",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n unidades := 3\n precio := 4.5\n total := float64(unidades) * precio\n fmt.Printf(\"Total: %.2f\\n\", total)\n}\n",
            "mustContain": [
              "float64(unidades)",
              "%.2f"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u1-l3-ex2",
            "title": "— Inspectores de `rune` y bytes UTF-8",
            "prompt": "Declara `inicial := 'G'` (de tipo `rune`) y `palabra := \"Café\"`. Imprime `Letra=G | Bytes=5`.",
            "hint": "`inicial := 'G'`, `palabra := \"Café\"`, `fmt.Printf(\"Letra=%c | Bytes=%d\\n\", inicial, len(palabra))`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\t// Declara inicial como rune y palabra como string\n}",
            "expectedOutput": "Letra=G | Bytes=5",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n inicial := 'G'\n palabra := \"Café\"\n fmt.Printf(\"Letra=%c | Bytes=%d\\n\", inicial, len(palabra))\n}\n",
            "mustContain": [
              "'G'",
              "len(palabra)",
              "%c"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u1-l3-ex3",
            "title": "— Reparar división entera y `strconv`",
            "prompt": "El código siguiente imprime `0%` porque divide enteros `3 / 4` y convierte `int` incorrectamente. Corrígelo usando `float64(...)` y `strconv.Itoa` para imprimir `Etiqueta: 75 | Progreso: 75.0%`.",
            "hint": "Importa `\"strconv\"`, usa `etiqueta := strconv.Itoa(75)` y `porcentaje := (float64(hechos) / float64(total)) * 100`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\thechos := 3\n\ttotal := 4\n\tporcentaje := (hechos / total) * 100\n\tetiqueta := string(rune(75))\n\tfmt.Printf(\"Etiqueta: %s | Progreso: %d%%\\n\", etiqueta, porcentaje)\n}",
            "expectedOutput": "Etiqueta: 75 | Progreso: 75.0%",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"strconv\"\n)\n\nfunc main() {\n hechos := 3\n total := 4\n porcentaje := (float64(hechos) / float64(total)) * 100\n etiqueta := strconv.Itoa(75)\n fmt.Printf(\"Etiqueta: %s | Progreso: %.1f%%\\n\", etiqueta, porcentaje)\n}\n",
            "mustContain": [
              "strconv.Itoa",
              "float64(hechos)",
              "%.1f"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u1-l3-ex4",
            "title": "— Conversor de descuento y estado booleano",
            "prompt": "Con `precioBase := 120` (`int`), `descuentoPct := 15.0` (`float64`) y `vip := true`, calcula `final := float64(precioBase) * (1 - descuentoPct/100)` y usa `strconv.Itoa(precioBase)` para mostrar `Base=120 | VIP=true | Final=102.00`.",
            "hint": "Usa `fmt.Printf(\"Base=%s | VIP=%t | Final=%.2f\\n\", strconv.Itoa(precioBase), vip, final)`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tprecioBase := 120\n\tdescuentoPct := 15.0\n\tvip := true\n\t// Calcula final y formatea la salida exacta\n}",
            "expectedOutput": "Base=120 | VIP=true | Final=102.00",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"strconv\"\n)\n\nfunc main() {\n precioBase := 120\n descuentoPct := 15.0\n vip := true\n final := float64(precioBase) * (1 - descuentoPct/100)\n fmt.Printf(\"Base=%s | VIP=%t | Final=%.2f\\n\", strconv.Itoa(precioBase), vip, final)\n}\n",
            "mustContain": [
              "strconv.Itoa(precioBase)",
              "float64(precioBase)",
              "%.2f"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Operadores, alcance y utilidades de texto del paquete `strings`",
      "type": "EXERCISE_GUIDED",
      "xpReward": 25,
      "content": {
        "context": "Limpiar nombres de usuario, validar prefijos de rutas o normalizar entradas de texto antes de almacenarlas son tareas cotidianas en cualquier backend Go. Combinar correctamente operadores booleanos y utilidades de `strings` evita errores lógicos y duplicación de código.",
        "theory": "Go dispone de operadores aritméticos (`+`, `-`, `*`, `/`, `%`), relacionales (`==`, `!=`, `<`, `<=`, `>`, `>=`) y lógicos (`&&`, `||`, `!`) con evaluación en cortocircuito. Ten en cuenta que `++` y `--` son **sentencias**, no expresiones: puedes escribir `contador++` en una línea propia, pero nunca `x := contador++`.\n\nEl **alcance** (*scope*) en Go es léxico por bloque `{ ... }`. Una variable declarada dentro de un bloque interno existe solo dentro de ese bloque. Si dentro de un bloque interno usas `:=` con el mismo nombre de una variable externa, creas una **variable sombra** (*shadowing*) que oculta a la externa dentro del bloque, sin modificarla afuera.\n\nPara manipular cadenas inmutables sin reinventar bucles, la biblioteca estándar incluye el paquete `strings`: `strings.TrimSpace` elimina espacios en los extremos, `strings.ToLower` / `strings.ToUpper` cambian mayúsculas, `strings.Contains` y `strings.HasPrefix` verifican patrones, y `strings.ReplaceAll` sustituye subcadenas devolviendo siempre un nuevo `string`.",
        "comparison": "- **Asignación `=` vs shadowing `:=` en bloque**: escribir `x := 10` dentro de un `{ ... }` cuando ya existe `x` afuera crea otra variable temporal; para modificar la externa debes usar `x = 10`.\n- **Error común**: usar `i++` dentro de una expresión como `fmt.Println(i++)` (inválido en Go).\n- **Error común**: olvidar que `strings.ToUpper(s)` no modifica `s` en sitio (las cadenas en Go son inmutables), sino que devuelve una cadena nueva.",
        "instructions": "Aplicar operadores aritméticos, relacionales y lógicos, comprender el alcance léxico por bloques `{}` (evitando el *shadowing* accidental) y transformar cadenas con el paquete estándar `strings`.",
        "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tcodigo := \"  go-2026  \"\n\t// Limpia y convierte a mayúsculas\n}",
        "expectedOutput": "Codigo: [GO-2026]",
        "examples": [
          {
            "id": "go-u1-l4-example-1",
            "title": "Operadores, sentencia `++` y demostración de alcance",
            "explanation": "Ejemplo ejecutable: Operadores, sentencia `++` y demostración de alcance. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tpuntos := 10\n\tpuntos++\n\t{\n\t\tpuntos := 99 // shadowing solo dentro de este bloque\n\t\tfmt.Println(\"Interno:\", puntos)\n\t}\n\tesValido := puntos > 5 && puntos%2 != 0\n\tfmt.Printf(\"Externo: %d | Impar > 5: %t\\n\", puntos, esValido)\n}",
            "expectedOutput": "Interno: 99\nExterno: 11 | Impar > 5: true"
          },
          {
            "id": "go-u1-l4-example-2",
            "title": "Normalización de texto con `strings`",
            "explanation": "Ejemplo ejecutable: Normalización de texto con `strings`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tentrada := \"   /api/v1/Usuarios   \"\n\tlimpia := strings.ToLower(strings.TrimSpace(entrada))\n\tesAPI := strings.HasPrefix(limpia, \"/api/\")\n\tfmt.Printf(\"Ruta=%s | EsAPI=%t\\n\", limpia, esAPI)\n}",
            "expectedOutput": "Ruta=/api/v1/usuarios | EsAPI=true"
          }
        ],
        "exercises": [
          {
            "id": "go-u1-l4-ex1",
            "title": "— Limpieza y mayúsculas con `strings`",
            "prompt": "Dada `codigo := \"  go-2026  \"`, limpia sus espacios externos y pásala a mayúsculas para imprimir `Codigo: [GO-2026]`.",
            "hint": "`limpio := strings.ToUpper(strings.TrimSpace(codigo))` y luego `fmt.Printf(\"Codigo: [%s]\\n\", limpio)`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tcodigo := \"  go-2026  \"\n\t// Limpia y convierte a mayúsculas\n}",
            "expectedOutput": "Codigo: [GO-2026]",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"strings\"\n)\n\nfunc main() {\n codigo := \"  go-2026  \"\n limpio := strings.ToUpper(strings.TrimSpace(codigo))\n fmt.Printf(\"Codigo: [%s]\\n\", limpio)\n}\n",
            "mustContain": [
              "strings.TrimSpace",
              "strings.ToUpper"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u1-l4-ex2",
            "title": "— Validación lógica compuesta",
            "prompt": "Dados `correo := \"dev@codenexus.io\"` y `edad := 22`, calcula `aceptado` como `true` solo si `correo` contiene `\"@\"` y `edad >= 18`. Además calcula `par := edad%2 == 0`. Imprime `Aceptado=true | EdadPar=true`.",
            "hint": "`aceptado := strings.Contains(correo, \"@\") && edad >= 18` y `par := edad%2 == 0`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tcorreo := \"dev@codenexus.io\"\n\tedad := 22\n\t// Evalúa aceptado y par\n}",
            "expectedOutput": "Aceptado=true | EdadPar=true",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"strings\"\n)\n\nfunc main() {\n correo := \"dev@codenexus.io\"\n edad := 22\n aceptado := strings.Contains(correo, \"@\") && edad >= 18\n par := edad%2 == 0\n fmt.Printf(\"Aceptado=%t | EdadPar=%t\\n\", aceptado, par)\n}\n",
            "mustContain": [
              "strings.Contains",
              "&&",
              "%"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u1-l4-ex3",
            "title": "— Reparar shadowing accidental y mutación inexistente",
            "prompt": "El código siguiente pierde el cambio de `total` por usar `:=` dentro del bloque y descarta el retorno de `strings.ReplaceAll`. Corrígelo para imprimir `Total=15 | Slug=hola-go`.",
            "hint": "Cambia `total := total + 5` por `total = total + 5` (y quita `_ = total`), y asigna `titulo = strings.ReplaceAll(titulo, \" \", \"-\")`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\ttotal := 10\n\t{\n\t\ttotal := total + 5\n\t\t_ = total\n\t}\n\ttitulo := \"hola go\"\n\tstrings.ReplaceAll(titulo, \" \", \"-\")\n\tfmt.Printf(\"Total=%d | Slug=%s\\n\", total, titulo)\n}",
            "expectedOutput": "Total=15 | Slug=hola-go",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"strings\"\n)\n\nfunc main() {\n total := 10\n {\n  total = total + 5\n }\n titulo := \"hola go\"\n titulo = strings.ReplaceAll(titulo, \" \", \"-\")\n fmt.Printf(\"Total=%d | Slug=%s\\n\", total, titulo)\n}\n",
            "mustContain": [
              "total = total + 5",
              "strings.ReplaceAll("
            ],
            "mustNotContain": [
              "_ = total"
            ]
          },
          {
            "id": "go-u1-l4-ex4",
            "title": "— Normalizador de identificador de servicio",
            "prompt": "Dado `crudo := \"  SVC_Pagos_V2  \"`, quita espacios extremos, conviértelo a minúsculas y reemplaza `\"_\"` por `\"-\"`. Verifica `esServicio := strings.HasPrefix(slug, \"svc-\") && len(slug) > 5`. Imprime `Slug=svc-pagos-v2 | Valido=true`.",
            "hint": "`slug := strings.ReplaceAll(strings.ToLower(strings.TrimSpace(crudo)), \"_\", \"-\")`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tcrudo := \"  SVC_Pagos_V2  \"\n\t// Normaliza en slug y valida con strings.HasPrefix\n}",
            "expectedOutput": "Slug=svc-pagos-v2 | Valido=true",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"strings\"\n)\n\nfunc main() {\n crudo := \"  SVC_Pagos_V2  \"\n slug := strings.ReplaceAll(strings.ToLower(strings.TrimSpace(crudo)), \"_\", \"-\")\n esServicio := strings.HasPrefix(slug, \"svc-\") && len(slug) > 5\n fmt.Printf(\"Slug=%s | Valido=%t\\n\", slug, esServicio)\n}\n",
            "mustContain": [
              "strings.TrimSpace",
              "strings.ToLower",
              "strings.ReplaceAll",
              "strings.HasPrefix"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "— Normalizador y etiquetado de registro",
    "description": "Examen formativo: — Normalizador y etiquetado de registro. Consolida conceptos de Go y resuelve retos ejecutables.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "go-u1-q1",
        "prompt": "¿Qué sucede en Go si declaras `import \"strings\"` en un archivo `main.go` pero no llamas a ninguna función del paquete `strings`?",
        "codeSnippet": null,
        "options": [
          "El compilador emite una advertencia menor y genera el ejecutable igualmente.",
          "El programa falla en tiempo de ejecución cuando llega a `main()`.",
          "La compilación falla con un error porque Go prohíbe importaciones sin uso.",
          "El paquete `strings` se ejecuta automáticamente al iniciar el binario."
        ],
        "correctIndex": 0,
        "explanation": "Go trata las importaciones y variables locales sin usar como errores de compilación para mantener el código limpio y evitar dependencias muertas."
      },
      {
        "id": "go-u1-q2",
        "prompt": "¿Qué valores imprimirá el siguiente fragmento de Go?",
        "codeSnippet": "var n int\nvar ok bool\nvar s string\nfmt.Printf(\"%d|%t|%q\\n\", n, ok, s)",
        "options": [
          "0|false|\"\"",
          "nil|nil|nil",
          "0|true|\"\"",
          "Falla al compilar porque las variables no tienen valor inicial."
        ],
        "correctIndex": 0,
        "explanation": "Go inicializa toda variable declarada sin valor explícito con su valor cero: `0` para números, `false` para `bool` y `\"\"` para `string`."
      },
      {
        "id": "go-u1-q3",
        "prompt": "Dadas `var a int = 5` y `var b float64 = 2.0`, ¿cómo debes sumarlas correctamente en Go?",
        "codeSnippet": null,
        "options": [
          "a + b`, porque Go promociona automáticamente `int` a `float64`.",
          "(float64) a + b`, usando conversión estilo C.",
          "a.(float64) + b`, mediante aserción de tipo.",
          "float64(a) + b`, mediante conversión explícita `T(valor)`."
        ],
        "correctIndex": 0,
        "explanation": "Go prohíbe las conversiones implícitas; la sintaxis de conversión explícita es `TipoDestino(expresión)`, es decir, `float64(a) + b`."
      },
      {
        "id": "go-u1-q4",
        "prompt": "¿Qué valor tendrá `NivelC` en este bloque `const`?",
        "codeSnippet": "const (\n\tNivelA = iota + 10\n\tNivelB\n\tNivelC\n)",
        "options": [
          "10",
          "12",
          "3",
          "2"
        ],
        "correctIndex": 0,
        "explanation": "`iota` vale `0` en `NivelA` (`0 + 10 = 10`), `1` en `NivelB` (`11`) y `2` en `NivelC` (`2 + 10 = 12`)."
      },
      {
        "id": "go-u1-q5",
        "prompt": "Si ejecutas `s := \"  Go  \"; strings.TrimSpace(s); fmt.Println(len(s))`, ¿qué valor imprime?",
        "codeSnippet": null,
        "options": [
          "2`, porque `TrimSpace` recorta `s` directamente en memoria.",
          "6`, porque las cadenas son inmutables y el retorno de `TrimSpace` no se asignó.",
          "4`, porque solo quita los espacios del final.",
          "0`, porque `TrimSpace` consume la cadena original."
        ],
        "correctIndex": 0,
        "explanation": "En Go los `string` son inmutables; `strings.TrimSpace(s)` devuelve una nueva cadena recortada sin alterar `s` (que sigue midiendo `6` bytes)."
      }
    ],
    "practicalTasks": [
      {
        "id": "go-u1-p1",
        "title": "— Factura unitaria con conversión explícita",
        "prompt": "Declara `const IVA = 0.21`. Con `cantidad := 4` (`int`) y `precioUnitario := 25.0` (`float64`), calcula `subtotal := float64(cantidad) * precioUnitario` y `total := subtotal * (1 + IVA)`. Imprime `Subtotal: 100.00 | Total: 121.00`.",
        "hint": "Calcula `subtotal := float64(cantidad) * precioUnitario` y `total := subtotal * (1 + IVA)`, luego usa `fmt.Printf`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\nconst IVA = 0.21\n\nfunc main() {\n\tcantidad := 4\n\tprecioUnitario := 25.0\n\t// Calcula subtotal y total e imprime el resultado\n}",
        "expectedOutput": "Subtotal: 100.00 | Total: 121.00",
        "referenceSolution": "package main\n\nimport \"fmt\"\n\nconst IVA = 0.21\n\nfunc main() {\n cantidad := 4\n precioUnitario := 25.0\n subtotal := float64(cantidad) * precioUnitario\n total := subtotal * (1 + IVA)\n fmt.Printf(\"Subtotal: %.2f | Total: %.2f\\n\", subtotal, total)\n}\n",
        "mustContain": [
          "float64(cantidad)",
          "IVA",
          "%.2f"
        ],
        "mustNotContain": []
      },
      {
        "id": "go-u1-p2",
        "title": "— Normalizador y etiquetado de registro",
        "prompt": "Define una constante `CodigoBase = 100` y un bloque con `iota` donde `EstadoOK` valga `0` y `EstadoAlerta` valga `1`. Dada `entrada := \"  Servicio_Activo  \"`, límpiala con `TrimSpace`, pásala a minúsculas y cambia `\"_\"` por `\"-\"`. Comprueba `contieneActivo := strings.Contains(nombre, \"activo\")` y construye `id := strconv.Itoa(CodigoBase + EstadoOK)`. Imprime `ID=100 | Nombre=servicio-activo | Activo=true`.",
        "hint": "`nombre := strings.ReplaceAll(strings.ToLower(strings.TrimSpace(entrada)), \"_\", \"-\")` y `id := strconv.Itoa(CodigoBase + EstadoOK)`.",
        "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nconst CodigoBase = 100\n\n// Define bloque const con EstadoOK y EstadoAlerta usando iota\n\nfunc main() {\n\tentrada := \"  Servicio_Activo  \"\n\t// Normaliza entrada, verifica contieneActivo y arma id\n}",
        "expectedOutput": "ID=100 | Nombre=servicio-activo | Activo=true",
        "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"strconv\"\n \"strings\"\n)\n\nconst CodigoBase = 100\n\nconst (\n EstadoOK = iota\n EstadoAlerta\n)\n\nfunc main() {\n entrada := \"  Servicio_Activo  \"\n nombre := strings.ReplaceAll(strings.ToLower(strings.TrimSpace(entrada)), \"_\", \"-\")\n contieneActivo := strings.Contains(nombre, \"activo\")\n id := strconv.Itoa(CodigoBase + EstadoOK)\n fmt.Printf(\"ID=%s | Nombre=%s | Activo=%t\\n\", id, nombre, contieneActivo)\n}\n",
        "mustContain": [
          "iota",
          "strings.TrimSpace",
          "strings.ToLower",
          "strings.ReplaceAll",
          "strconv.Itoa"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
