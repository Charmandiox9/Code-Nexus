import type { SectionSeed } from '../types';

export const unit5 = {
  "concept": {
    "slug": "interfaces-y-errores",
    "title": "Interfaces y manejo idiomático de errores",
    "description": "Interfaces y manejo idiomático de errores. Avanza desde fundamentos hasta dominar Go idiomático y determinista.",
    "orderIndex": 5
  },
  "lessons": [
    {
      "title": "Interfaces implícitas, `fmt.Stringer` y contratos pequeños (`io.Reader` / `io.Writer`)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 35,
      "content": {
        "context": "Una función que acepta `io.Writer` puede escribir indistintamente hacia la consola, un archivo, una conexión HTTP o un `bytes.Buffer` en pruebas unitarias sin cambiar una sola línea de lógica. Esta filosofía de contratos pequeños y desacoplados es el corazón del diseño idiomático en Go.",
        "theory": "En Go una **interfaz** define un conjunto de firmas de métodos, por ejemplo:\n```go\ntype Notificador interface {\n\tEnviar(msg string) string\n}\n```\nA diferencia de Java o C#, **un tipo implementa una interfaz de forma implícita**: si tu `struct` posee todos los métodos declarados por la interfaz, ya satisface automáticamente el contrato sin escribir `implements`. Por eso en Go el dicho clásico es *\"acepta interfaces, devuelve structs\"* y se prefieren interfaces de uno o dos métodos.\n\nDos interfaces omnipresentes de la biblioteca estándar ilustran este diseño:\n- `fmt.Stringer`: exige un único método `String() string`. Cuando un tipo lo implementa, `fmt.Println(x)` o `%s` lo invocan automáticamente para mostrar el objeto.\n- `io.Reader` (`Read(p []byte) (int, error)`) e `io.Writer` (`Write(p []byte) (int, error)`): permiten componer tuberías de datos en memoria usando `strings.NewReader(...)` y `bytes.Buffer` junto con `io.Copy` o `io.ReadAll`.",
        "comparison": "- **Receptor por valor vs puntero en interfaces**: si `String()` tiene receptor por valor `(p Punto) String()`, tanto `Punto` como `*Punto` satisfacen `fmt.Stringer`; si tiene receptor por puntero `(p *Punto) String()`, solo `*Punto` la satisface.\n- **Error común**: llamar `fmt.Sprintf(\"%v\", p)` dentro del propio método `String()` de `Punto`, provocando recursión infinita y desbordamiento de pila.\n- **Error común**: diseñar interfaces gigantes con diez métodos cuando la función consumidora solo llama uno.",
        "instructions": "Comprender la satisfacción implícita de interfaces en Go (sin palabra clave `implements`), implementar `fmt.Stringer` para personalizar salidas y aprovechar interfaces mínimas de la biblioteca estándar como `io.Reader` e `io.Writer` en memoria.",
        "initialCode": "package main\n\nimport \"fmt\"\n\ntype Punto struct {\n\tX, Y int\n}\n\n// Implementa (p Punto) String() string\n\nfunc main() {\n\tp := Punto{X: 3, Y: 4}\n\tfmt.Println(\"Punto:\", p)\n}",
        "expectedOutput": "Punto: (3, 4)",
        "examples": [
          {
            "id": "go-u5-l1-example-1",
            "title": "Interfaz implícita propia y `fmt.Stringer`",
            "explanation": "Ejemplo ejecutable: Interfaz implícita propia y `fmt.Stringer`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\ntype Formateable interface {\n\tfmt.Stringer\n}\n\ntype Ticket struct {\n\tID     int\n\tEstado string\n}\n\nfunc (t Ticket) String() string {\n\treturn fmt.Sprintf(\"#%d[%s]\", t.ID, t.Estado)\n}\n\nfunc imprimirFicha(f Formateable) {\n\tfmt.Println(\"Ficha:\", f)\n}\n\nfunc main() {\n\tt := Ticket{ID: 101, Estado: \"Abierto\"}\n\timprimirFicha(t)\n}",
            "expectedOutput": "Ficha: #101[Abierto]"
          },
          {
            "id": "go-u5-l1-example-2",
            "title": "`io.Reader` e `io.Writer` en memoria con `strings.NewReader`, `bytes.Buffer` e `io.Copy`",
            "explanation": "Ejemplo ejecutable: `io.Reader` e `io.Writer` en memoria con `strings.NewReader`, `bytes.Buffer` e `io.Copy`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"bytes\"\n\t\"fmt\"\n\t\"io\"\n\t\"strings\"\n)\n\nfunc escribirMayus(w io.Writer, texto string) {\n\tfmt.Fprint(w, strings.ToUpper(texto))\n}\n\nfunc main() {\n\tvar salida bytes.Buffer\n\tescribirMayus(&salida, \"hola \")\n\t_, _ = io.Copy(&salida, strings.NewReader(\"go\"))\n\tfmt.Println(\"Buffer:\", salida.String())\n}",
            "expectedOutput": "Buffer: HOLA go"
          }
        ],
        "exercises": [
          {
            "id": "go-u5-l1-ex1",
            "title": "— Implementar `fmt.Stringer` en un `struct`",
            "prompt": "Dado `type Punto struct { X, Y int }`, implementa `(p Punto) String() string` para que devuelva `\"(3, 4)\"`. En `main`, pasa `Punto{X: 3, Y: 4}` directamente a `fmt.Println` e imprime `Punto: (3, 4)`.",
            "hint": "Retorna `fmt.Sprintf(\"(%d, %d)\", p.X, p.Y)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Punto struct {\n\tX, Y int\n}\n\n// Implementa (p Punto) String() string\n\nfunc main() {\n\tp := Punto{X: 3, Y: 4}\n\tfmt.Println(\"Punto:\", p)\n}",
            "expectedOutput": "Punto: (3, 4)",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Punto struct{X,Y int}\nfunc (p Punto) String() string{return fmt.Sprintf(\"(%d, %d)\",p.X,p.Y)}\nfunc main(){p:=Punto{X:3,Y:4};fmt.Println(\"Punto:\",p)}",
            "mustContain": [
              "func (p Punto) String() string",
              "fmt.Sprintf("
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u5-l1-ex2",
            "title": "— Polimorfismo implícito con interfaz pequeña",
            "prompt": "Define `type Calculable interface { Area() float64 }`. Implementa `Area()` para `Cuadrado{Lado float64}` y `Rect{Ancho, Alto float64}`. Crea una función `sumarAreas(figuras ...Calculable) float64` y prueba con `Cuadrado{3}` y `Rect{4, 5}` para imprimir `Area total: 29.0`.",
            "hint": "En `sumarAreas` recorre `figuras` sumando `f.Area()`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Calculable interface {\n\tArea() float64\n}\n\ntype Cuadrado struct{ Lado float64 }\ntype Rect struct{ Ancho, Alto float64 }\n\n// Implementa Area() en ambos structs y sumarAreas\n\nfunc main() {\n\ttotal := sumarAreas(Cuadrado{Lado: 3}, Rect{Ancho: 4, Alto: 5})\n\tfmt.Printf(\"Area total: %.1f\\n\", total)\n}",
            "expectedOutput": "Area total: 29.0",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Calculable interface{Area()float64};type Cuadrado struct{Lado float64};type Rect struct{Ancho,Alto float64}\nfunc (c Cuadrado) Area() float64{return c.Lado*c.Lado};func (r Rect) Area() float64{return r.Ancho*r.Alto}\nfunc sumarAreas(figuras ...Calculable)float64{total:=0.0;for _,f:=range figuras{total+=f.Area()};return total}\nfunc main(){fmt.Printf(\"Area total: %.1f\\n\",sumarAreas(Cuadrado{3},Rect{4,5}))}",
            "mustContain": [
              "func (c Cuadrado) Area() float64",
              "func (r Rect) Area() float64",
              "figuras ...Calculable"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u5-l1-ex3",
            "title": "— Reparar satisfacción de interfaz con puntero",
            "prompt": "El código siguiente falla al pasar `alerta` por valor a `mostrar(fmt.Stringer)` porque `String()` tiene receptor `*Alerta`. Corrige el receptor de `String()` a valor `(a Alerta)` (evitando recursión en `fmt.Sprintf`) para imprimir `ALERTA: disco lleno`.",
            "hint": "Quita el `*` de `(a *Alerta)` en el método `String()`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Alerta struct {\n\tMensaje string\n}\n\nfunc (a *Alerta) String() string {\n\treturn fmt.Sprintf(\"ALERTA: %s\", a.Mensaje)\n}\n\nfunc mostrar(s fmt.Stringer) {\n\tfmt.Println(s.String())\n}\n\nfunc main() {\n\talerta := Alerta{Mensaje: \"disco lleno\"}\n\tmostrar(alerta)\n}",
            "expectedOutput": "ALERTA: disco lleno",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Alerta struct{Mensaje string}\nfunc (a Alerta) String() string{return fmt.Sprintf(\"ALERTA: %s\",a.Mensaje)}\nfunc mostrar(s fmt.Stringer){fmt.Println(s)}\nfunc main(){mostrar(Alerta{Mensaje:\"disco lleno\"})}",
            "mustContain": [
              "func (a Alerta) String() string"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u5-l1-ex4",
            "title": "— Procesador desacoplado sobre `io.Reader` e `io.Writer`",
            "prompt": "Implementa `copiarEnMayus(dst io.Writer, src io.Reader) error` que lea los bytes con `io.ReadAll(src)` y escriba `strings.ToUpper(string(datos))` en `dst` con `fmt.Fprint`. En `main`, pasa `&buf` (`bytes.Buffer`) y `strings.NewReader(\"codigo limpio\")` e imprime `Salida: CODIGO LIMPIO`.",
            "hint": "`datos, err := io.ReadAll(src); if err != nil { return err }; _, err = fmt.Fprint(dst, strings.ToUpper(string(datos))); return err`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"bytes\"\n\t\"fmt\"\n\t\"io\"\n\t\"strings\"\n)\n\n// Implementa copiarEnMayus(dst io.Writer, src io.Reader) error\n\nfunc main() {\n\tvar buf bytes.Buffer\n\t_ = copiarEnMayus(&buf, strings.NewReader(\"codigo limpio\"))\n\tfmt.Println(\"Salida:\", buf.String())\n}",
            "expectedOutput": "Salida: CODIGO LIMPIO",
            "referenceSolution": "package main\nimport(\"bytes\";\"fmt\";\"io\";\"strings\")\nfunc copiarEnMayus(dst io.Writer,src io.Reader)error{datos,err:=io.ReadAll(src);if err!=nil{return err};_,err=fmt.Fprint(dst,strings.ToUpper(string(datos)));return err}\nfunc main(){var buf bytes.Buffer;if err:=copiarEnMayus(&buf,strings.NewReader(\"codigo limpio\"));err!=nil{panic(err)};fmt.Printf(\"Salida: %s\\n\",buf.String())}",
            "mustContain": [
              "io.ReadAll(src)",
              "strings.ToUpper(",
              "fmt.Fprint(dst"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Errores como valores (`error`, `errors.New`, `fmt.Errorf` con `%w`)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 35,
      "content": {
        "context": "Go no utiliza excepciones (`try/catch`), porque los flujos ocultos de control dificultan saber dónde puede fallar una función. Al tratar el error como un último valor de retorno explícito, cada punto de fallo queda visible y documentado en la propia firma.",
        "theory": "La interfaz predeclarada `error` es sumamente simple:\n```go\ntype error interface {\n\tError() string\n}\n```\nCualquier función que pueda fallar devuelve `(Resultado, error)`. Cuando todo sale bien retorna `(valor, nil)`; si falla retorna `(valorCero, err)`. La regla de oro en Go es **comprobar el error inmediatamente** tras la llamada con `if err != nil { return ..., err }`, manteniendo el camino feliz (*happy path*) alineado a la izquierda y evitando bloques `else` anidados.\n\nPara construir errores dispones de dos herramientas estándar:\n- `errors.New(\"mensaje\")`: crea un error estático sin formato adicional.\n- `fmt.Errorf(\"contexto al procesar %s: %w\", nombre, err)`: añade contexto útil para el desarrollador y, gracias al verbo **`%w`**, **envuelve** el error original manteniendo su causa inspeccionable por capas superiores (a diferencia de `%v`, que solo copia el texto y pierde la cadena).",
        "comparison": "- **`%w` vs `%v` en `fmt.Errorf`**: `%w` envuelve el error original permitiendo inspeccionarlo luego con `errors.Is` / `errors.As`; `%v` solo formatea su texto y rompe la cadena de errores.\n- **Error común**: ignorar el error con `_` (`val, _ := strconv.Atoi(s)`) en operaciones que pueden fallar.\n- **Error común**: escribir mensajes de error en Go con mayúscula inicial o punto final (la convención Go usa minúsculas y sin punto final, por ejemplo `\"puerto fuera de rango\"`, para poder encadenar contextos limpiamente).",
        "instructions": "Comprender que en Go los errores son valores que implementan la interfaz `error`, crear errores simples con `errors.New`, añadir contexto preservando la cadena causal con `fmt.Errorf(\"...: %w\", err)` y manejar fallos con retorno temprano (*early return*).",
        "initialCode": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\n// Implementa validarPorcentaje(p int) (int, error)\n\nfunc main() {\n\tif _, err := validarPorcentaje(120); err != nil {\n\t\tfmt.Println(\"Caso 1:\", err)\n\t}\n\tif ok, err := validarPorcentaje(85); err == nil {\n\t\tfmt.Println(\"Caso 2:\", ok)\n\t}\n}",
        "expectedOutput": "Caso 1: porcentaje invalido\nCaso 2: 85",
        "examples": [
          {
            "id": "go-u5-l2-example-1",
            "title": "Retorno temprano y `errors.New`",
            "explanation": "Ejemplo ejecutable: Retorno temprano y `errors.New`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc dividir(a, b float64) (float64, error) {\n\tif b == 0 {\n\t\treturn 0, errors.New(\"divisor cero no permitido\")\n\t}\n\treturn a / b, nil\n}\n\nfunc main() {\n\tres, err := dividir(10, 0)\n\tif err != nil {\n\t\tfmt.Println(\"Error:\", err)\n\t\treturn\n\t}\n\tfmt.Println(\"Resultado:\", res)\n}",
            "expectedOutput": "Error: divisor cero no permitido"
          },
          {
            "id": "go-u5-l2-example-2",
            "title": "Propagación con contexto usando `fmt.Errorf` y `%w`",
            "explanation": "Ejemplo ejecutable: Propagación con contexto usando `fmt.Errorf` y `%w`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc leerPuerto(raw string) (int, error) {\n\tp, err := strconv.Atoi(raw)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf(\"leerPuerto(%q): %w\", raw, err)\n\t}\n\tif p < 1 || p > 65535 {\n\t\treturn 0, errors.New(\"puerto fuera de rango\")\n\t}\n\treturn p, nil\n}\n\nfunc main() {\n\tif _, err := leerPuerto(\"99999\"); err != nil {\n\t\tfmt.Println(\"Fallo:\", err)\n\t}\n\tif p, err := leerPuerto(\"8080\"); err == nil {\n\t\tfmt.Println(\"Puerto OK:\", p)\n\t}\n}",
            "expectedOutput": "Fallo: puerto fuera de rango\nPuerto OK: 8080"
          }
        ],
        "exercises": [
          {
            "id": "go-u5-l2-ex1",
            "title": "— Validar porcentaje con `errors.New`",
            "prompt": "Implementa `validarPorcentaje(p int) (int, error)`: si `p < 0 || p > 100` devuelve `0, errors.New(\"porcentaje invalido\")`; si no, `p, nil`. En `main`, prueba con `120` y con `85` imprimiendo ambos resultados.",
            "hint": "Comprueba `if p < 0 || p > 100 { return 0, errors.New(\"porcentaje invalido\") }`.",
            "initialCode": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\n// Implementa validarPorcentaje(p int) (int, error)\n\nfunc main() {\n\tif _, err := validarPorcentaje(120); err != nil {\n\t\tfmt.Println(\"Caso 1:\", err)\n\t}\n\tif ok, err := validarPorcentaje(85); err == nil {\n\t\tfmt.Println(\"Caso 2:\", ok)\n\t}\n}",
            "expectedOutput": "Caso 1: porcentaje invalido\nCaso 2: 85",
            "referenceSolution": "package main\nimport(\"errors\";\"fmt\")\nfunc validarPorcentaje(p int)(int,error){if p<0||p>100{return 0,errors.New(\"porcentaje invalido\")};return p, nil}\nfunc main(){_,err:=validarPorcentaje(120);if err!=nil{fmt.Println(\"Caso 1:\",err.Error())};n,err:=validarPorcentaje(85);if err==nil{fmt.Println(\"Caso 2:\",n)}}",
            "mustContain": [
              "errors.New(\"porcentaje invalido\")",
              "return p, nil"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u5-l2-ex2",
            "title": "— Envolver error con `fmt.Errorf` y `%w`",
            "prompt": "Implementa `convertirCantidad(txt string) (int, error)` que llame a `strconv.Atoi(txt)`; si hay error, envuélvelo con `fmt.Errorf(\"cantidad invalida: %w\", err)`. Si es `<= 0`, devuelve `errors.New(\"cantidad debe ser positiva\")`. En `main`, prueba con `\"abc\"` e imprime `Err: ...` y si `errors.Unwrap(err) != nil` imprime `Envuelto=true`.",
            "hint": "Cuando `strconv.Atoi(txt)` falle, haz `return 0, fmt.Errorf(\"cantidad invalida: %w\", err)`.",
            "initialCode": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strconv\"\n)\n\n// Implementa convertirCantidad(txt string) (int, error)\n\nfunc main() {\n\t_, err := convertirCantidad(\"abc\")\n\tfmt.Println(\"Envuelto=\", errors.Unwrap(err) != nil)\n\tfmt.Println(\"Err:\", err != nil)\n}",
            "expectedOutput": "Envuelto= true\nErr: true",
            "referenceSolution": "package main\nimport(\"errors\";\"fmt\";\"strconv\")\nfunc convertirCantidad(txt string)(int,error){n,err:=strconv.Atoi(txt);if err!=nil{return 0,fmt.Errorf(\"cantidad invalida: %w\",err)};if n<=0{return 0,errors.New(\"cantidad debe ser positiva\")};return n,nil}\nfunc main(){_,err:=convertirCantidad(\"abc\");if errors.Unwrap(err)!=nil{fmt.Println(\"Envuelto= true\")};fmt.Println(\"Err:\",err!=nil)}",
            "mustContain": [
              "fmt.Errorf(",
              "%w",
              "strconv.Atoi(txt)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u5-l2-ex3",
            "title": "— Reparar error ignorado y verbo `%v` en lugar de `%w`",
            "prompt": "El código siguiente ignora el error de `cargarPaso` y usa `%v` en lugar de `%w`, rompiendo `errors.Unwrap`. Corrígelo para imprimir `UnwrapOK=true | Msg=paso 1: fallo base`.",
            "hint": "Agrega `if err != nil { return fmt.Errorf(\"paso 1: %w\", err) }` y `return nil` al final.",
            "initialCode": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc base() error {\n\treturn errors.New(\"fallo base\")\n}\n\nfunc cargarPaso() error {\n\terr := base()\n\treturn fmt.Errorf(\"paso 1: %v\", err)\n}\n\nfunc main() {\n\terr := cargarPaso()\n\tfmt.Printf(\"UnwrapOK=%t | Msg=%s\\n\", errors.Unwrap(err) != nil, err.Error())\n}",
            "expectedOutput": "UnwrapOK=true | Msg=paso 1: fallo base",
            "referenceSolution": "package main\nimport(\"errors\";\"fmt\")\nfunc base()error{return errors.New(\"fallo base\")}\nfunc cargarPaso()error{err:=base();return fmt.Errorf(\"paso 1: %w\",err)}\nfunc main(){err:=cargarPaso();if err != nil { fmt.Printf(\"UnwrapOK=%t | Msg=%s\\n\",errors.Unwrap(err)!=nil,err.Error());return};fmt.Printf(\"Sin error\\n\") }",
            "mustContain": [
              "%w",
              "if err != nil"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u5-l2-ex4",
            "title": "— Validador encadenado de configuración en dos pasos",
            "prompt": "Define `parsearTasa(raw string) (float64, error)` usando `strconv.ParseFloat(raw, 64)` (envuelve fallo con `\"parsear tasa: %w\"`) y verifica `t <= 0 || t > 1` retornando `errors.New(\"fuera de rango (0..1]\")`. Luego `calcularImpuesto(base float64, tasaRaw string) (float64, error)` que llame a `parsearTasa`, propague su error envuelto con `\"impuesto: %w\"` y devuelva `base * tasa`. Prueba con `(100, \"0.21\")` y `(100, \"1.5\")`.",
            "hint": "Si `err != nil` al llamar `parsearTasa` dentro de `calcularImpuesto`, retorna `0, fmt.Errorf(\"impuesto: %w\", err)`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n\t\"strconv\"\n)\n\n// Implementa parsearTasa y calcularImpuesto\n\nfunc main() {\n\tif v, err := calcularImpuesto(100, \"0.21\"); err == nil {\n\t\tfmt.Printf(\"Impuesto: %.2f\\n\", v)\n\t}\n\tif _, err := calcularImpuesto(100, \"1.5\"); err != nil {\n\t\tfmt.Println(\"Error:\", err)\n\t}\n}",
            "expectedOutput": "Impuesto: 21.00\nError: impuesto: fuera de rango (0..1]",
            "referenceSolution": "package main\nimport(\"errors\";\"fmt\";\"strconv\")\nfunc parsearTasa(raw string)(float64,error){t,err:=strconv.ParseFloat(raw,64);if err!=nil{return 0,fmt.Errorf(\"parsear tasa: %w\",err)};if t<=0||t>1{return 0,errors.New(\"fuera de rango (0..1]\")};return t,nil}\nfunc calcularImpuesto(base float64,tasaRaw string)(float64,error){t,err:=parsearTasa(tasaRaw);if err!=nil{return 0,fmt.Errorf(\"impuesto: %w\",err)};return base*t,nil}\nfunc main(){if v,e:=calcularImpuesto(100,\"0.21\");e==nil{fmt.Printf(\"Impuesto: %.2f\\n\",v)};if _,e:=calcularImpuesto(100,\"1.5\");e!=nil{fmt.Println(\"Error:\",e)}}",
            "mustContain": [],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Errores centinela, tipos de error propios e inspección con `errors.Is` / `errors.As`",
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Comparar `err.Error() == \"no encontrado\"` es frágil: si una capa superior envuelve el error con `fmt.Errorf(\"buscar usuario: %w\", err)`, esa comparación falla. `errors.Is` y `errors.As` recorren toda la cadena de envolturas automáticamente.",
        "theory": "Existen dos patrones profesionales para que el llamador reaccione programáticamente ante distintos tipos de fallo:\n1. **Error centinela**: una variable exportada a nivel de paquete con prefijo `Err...`, por ejemplo `var ErrSinFondos = errors.New(\"sin fondos suficientes\")`. Para comprobar si un error (o cualquiera de los errores envueltos dentro de él con `%w`) coincide con el centinela, usa **`errors.Is(err, ErrSinFondos)`**.\n2. **Tipo de error personalizado**: un `struct` con metadatos útiles (como código HTTP, campo inválido o número de línea) que implementa `Error() string`:\n```go\ntype ErrorCampo struct {\n\tCampo string\n\tRazon string\n}\n\nfunc (e *ErrorCampo) Error() string {\n\treturn fmt.Sprintf(\"campo %s: %s\", e.Campo, e.Razon)\n}\n```\nPara extraer ese tipo concreto aunque haya sido envuelto varias veces con `%w`, declara una variable del tipo esperado y usa **`errors.As`**:\n```go\nvar ec *ErrorCampo\nif errors.As(err, &ec) {\n\tfmt.Println(\"Falló el campo:\", ec.Campo)\n}\n```",
        "comparison": "- **`errors.Is` vs `==`**: `err == ErrX` falla si `err` fue envuelto con `fmt.Errorf(\"...: %w\", ErrX)`; `errors.Is(err, ErrX)` desenrolla toda la cadena y devuelve `true`.\n- **`errors.Is` vs `errors.As`**: usa `errors.Is` para comparar contra un valor centinela fijo; usa `errors.As` cuando el error lleva datos estructurados dentro de un tipo propio.\n- **Error común**: olvidar el `&` al pasar el destino a `errors.As(err, &target)` (sin puntero al tipo de error, falla o no compila según el caso).",
        "instructions": "Definir errores centinela (`var ErrNoEncontrado = errors.New(...)`) y tipos de error estructurados propios, e inspeccionar cadenas de errores envueltos con `errors.Is` y `errors.As` en lugar de comparar cadenas de texto.",
        "initialCode": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\n// Define ErrVacio y primerElemento\n\nfunc main() {\n\t_, err := primerElemento([]string{})\n\tfmt.Printf(\"Vacio=%t\\n\", errors.Is(err, ErrVacio))\n}",
        "expectedOutput": "Vacio=true",
        "examples": [
          {
            "id": "go-u5-l3-example-1",
            "title": "Error centinela inspeccionado con `errors.Is` tras envoltura `%w`",
            "explanation": "Ejemplo ejecutable: Error centinela inspeccionado con `errors.Is` tras envoltura `%w`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrNoEncontrado = errors.New(\"recurso no encontrado\")\n\nfunc buscarClave(datos map[string]int, clave string) (int, error) {\n\tv, ok := datos[clave]\n\tif !ok {\n\t\treturn 0, fmt.Errorf(\"buscarClave(%q): %w\", clave, ErrNoEncontrado)\n\t}\n\treturn v, nil\n}\n\nfunc main() {\n\tm := map[string]int{\"a\": 1}\n\t_, err := buscarClave(m, \"z\")\n\tfmt.Println(\"Es ErrNoEncontrado:\", errors.Is(err, ErrNoEncontrado))\n}",
            "expectedOutput": "Es ErrNoEncontrado: true"
          },
          {
            "id": "go-u5-l3-example-2",
            "title": "Tipo de error personalizado e inspección con `errors.As`",
            "explanation": "Ejemplo ejecutable: Tipo de error personalizado e inspección con `errors.As`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\ntype ErrorRango struct {\n\tValor int\n\tMax   int\n}\n\nfunc (e *ErrorRango) Error() string {\n\treturn fmt.Sprintf(\"valor %d supera máximo %d\", e.Valor, e.Max)\n}\n\nfunc validarLimite(v, max int) error {\n\tif v > max {\n\t\treturn fmt.Errorf(\"validarLimite: %w\", &ErrorRango{Valor: v, Max: max})\n\t}\n\treturn nil\n}\n\nfunc main() {\n\terr := validarLimite(15, 10)\n\tvar er *ErrorRango\n\tif errors.As(err, &er) {\n\t\tfmt.Printf(\"Detalle -> Valor=%d Max=%d\\n\", er.Valor, er.Max)\n\t}\n}",
            "expectedOutput": "Detalle -> Valor=15 Max=10"
          }
        ],
        "exercises": [
          {
            "id": "go-u5-l3-ex1",
            "title": "— Detectar error centinela envuelto con `errors.Is`",
            "prompt": "Define `var ErrVacio = errors.New(\"lista vacia\")`. Crea `primerElemento(s []string) (string, error)` que si `len(s) == 0` devuelva `\"\", fmt.Errorf(\"primerElemento: %w\", ErrVacio)`. En `main`, comprueba `errors.Is(err, ErrVacio)` e imprime `Vacio=true`.",
            "hint": "`if len(s) == 0 { return \"\", fmt.Errorf(\"primerElemento: %w\", ErrVacio) }`, si no `return s[0], nil`.",
            "initialCode": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\n// Define ErrVacio y primerElemento\n\nfunc main() {\n\t_, err := primerElemento([]string{})\n\tfmt.Printf(\"Vacio=%t\\n\", errors.Is(err, ErrVacio))\n}",
            "expectedOutput": "Vacio=true",
            "referenceSolution": "package main\nimport(\"errors\";\"fmt\")\nvar ErrVacio = errors.New(\"lista vacia\")\nfunc primerElemento(s []string)(string,error){if len(s)==0{return \"\",fmt.Errorf(\"primerElemento: %w\",ErrVacio)};return s[0],nil}\nfunc main(){_,err:=primerElemento(nil);fmt.Printf(\"Vacio=%t\\n\",errors.Is(err, ErrVacio))}",
            "mustContain": [
              "ErrVacio = errors.New",
              "%w",
              "errors.Is(err, ErrVacio)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u5-l3-ex2",
            "title": "— Tipo de error propio con código HTTP",
            "prompt": "Define `type ErrorHTTP struct { Codigo int; Ruta string }` con método `(e *ErrorHTTP) Error() string`. Implementa `consultar(ruta string) error` que si `ruta == \"/admin\"` devuelva `fmt.Errorf(\"acceso denegado: %w\", &ErrorHTTP{Codigo: 403, Ruta: ruta})`. En `main`, extrae `&eh` con `errors.As` e imprime `Codigo=403 Ruta=/admin`.",
            "hint": "`(e *ErrorHTTP) Error() string` puede devolver `fmt.Sprintf(\"HTTP %d en %s\", e.Codigo, e.Ruta)`.",
            "initialCode": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\n// Define ErrorHTTP y consultar\n\nfunc main() {\n\terr := consultar(\"/admin\")\n\tvar eh *ErrorHTTP\n\tif errors.As(err, &eh) {\n\t\tfmt.Printf(\"Codigo=%d Ruta=%s\\n\", eh.Codigo, eh.Ruta)\n\t}\n}",
            "expectedOutput": "Codigo=403 Ruta=/admin",
            "referenceSolution": "package main\nimport(\"errors\";\"fmt\")\ntype ErrorHTTP struct{Codigo int;Ruta string}\nfunc (e *ErrorHTTP) Error() string{return fmt.Sprintf(\"HTTP %d en %s\",e.Codigo,e.Ruta)}\nfunc consultar(ruta string)error{if ruta==\"/admin\"{return fmt.Errorf(\"acceso denegado: %w\",&ErrorHTTP{Codigo:403,Ruta:ruta})};return nil}\nfunc main(){err:=consultar(\"/admin\");var eh *ErrorHTTP;if errors.As(err, &eh){fmt.Printf(\"Codigo=%d Ruta=%s\\n\",eh.Codigo,eh.Ruta)}}",
            "mustContain": [
              "type ErrorHTTP struct",
              "Error() string",
              "errors.As(err, &eh)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u5-l3-ex3",
            "title": "— Reemplazar comparación directa `==` por `errors.Is`",
            "prompt": "Este programa imprime `Bloqueado=false` porque `login` envuelve `ErrBloqueado` con `%w` y `main` usa `==` directo. Cámbialo por `errors.Is` para que imprima `Bloqueado=true`.",
            "hint": "Cambia `err == ErrBloqueado` por `errors.Is(err, ErrBloqueado)`.",
            "initialCode": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrBloqueado = errors.New(\"usuario bloqueado\")\n\nfunc login(activo bool) error {\n\tif !activo {\n\t\treturn fmt.Errorf(\"login: %w\", ErrBloqueado)\n\t}\n\treturn nil\n}\n\nfunc main() {\n\terr := login(false)\n\tfmt.Printf(\"Bloqueado=%t\\n\", err == ErrBloqueado)\n}",
            "expectedOutput": "Bloqueado=true",
            "referenceSolution": "package main\nimport(\"errors\";\"fmt\")\nvar ErrBloqueado=errors.New(\"bloqueado\")\nfunc login()error{return fmt.Errorf(\"login: %w\",ErrBloqueado)}\nfunc main(){err:=login();fmt.Printf(\"Bloqueado=%t\\n\",errors.Is(err, ErrBloqueado))}",
            "mustContain": [
              "errors.Is(err, ErrBloqueado)"
            ],
            "mustNotContain": [
              "err == ErrBloqueado"
            ]
          },
          {
            "id": "go-u5-l3-ex4",
            "title": "— Clasificador de fallos con `errors.Is` y `errors.As`",
            "prompt": "Define `ErrSinStock = errors.New(\"sin stock\")` y `ErrorCantidad struct { Pedida int }` con `(e *ErrorCantidad) Error() string`. Implementa `pedir(stock, cant int) error`: si `cant <= 0` devuelve `&ErrorCantidad{Pedida: cant}` envuelto con `%w`; si `cant > stock` devuelve `ErrSinStock` envuelto con `%w`. Evalúa `pedir(5, 0)` y `pedir(5, 9)` en `main` clasificando con `errors.As` y `errors.Is`.",
            "hint": "En `pedir`, devuelve `fmt.Errorf(\"pedir: %w\", &ErrorCantidad{Pedida: cant})` cuando `cant <= 0` y `fmt.Errorf(\"pedir: %w\", ErrSinStock)` cuando `cant > stock`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\n// Define ErrSinStock, ErrorCantidad y pedir(stock, cant int) error\n\nfunc clasificar(err error) string {\n\tvar ec *ErrorCantidad\n\tif errors.As(err, &ec) {\n\t\treturn fmt.Sprintf(\"Cantidad invalida: %d\", ec.Pedida)\n\t}\n\tif errors.Is(err, ErrSinStock) {\n\t\treturn \"Falta inventario\"\n\t}\n\treturn \"OK\"\n}\n\nfunc main() {\n\tfmt.Println(clasificar(pedir(5, 0)))\n\tfmt.Println(clasificar(pedir(5, 9)))\n}",
            "expectedOutput": "Cantidad invalida: 0\nFalta inventario",
            "referenceSolution": "package main\nimport(\"errors\";\"fmt\")\nvar ErrSinStock=errors.New(\"sin stock\")\ntype ErrorCantidad struct{Pedida int}\nfunc(e *ErrorCantidad)Error()string{return fmt.Sprintf(\"cantidad invalida: %d\",e.Pedida)}\nfunc pedir(stock,cant int)error{if cant<=0{return fmt.Errorf(\"pedir: %w\",&ErrorCantidad{Pedida:cant})};if cant>stock{return fmt.Errorf(\"pedir: %w\",ErrSinStock)};return nil}\nfunc clasificar(err error)string{var ec *ErrorCantidad;if errors.As(err,&ec){return fmt.Sprintf(\"Cantidad invalida: %d\",ec.Pedida)};if errors.Is(err,ErrSinStock){return \"Falta inventario\"};return \"OK\"}\nfunc main(){fmt.Println(clasificar(pedir(5,0)));fmt.Println(clasificar(pedir(5,9)))}",
            "mustContain": [
              "ErrSinStock",
              "ErrorCantidad",
              "errors.As",
              "errors.Is"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "*Type assertions*, *type switch* y recuperación acotada con `panic`/`recover`",
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Al decodificar estructuras heterogéneas o construir bibliotecas extensibles, a veces recibes valores de tipo `any` (alias moderno de `interface{}`) cuyo tipo real debes inspeccionar sin riesgos. Asimismo, en servidores o parsers, `recover` permite capturar un `panic` inesperado dentro de una frontera acotada y convertirlo en un `error` controlado sin tumbar todo el programa.",
        "theory": "Una variable de tipo `any` puede almacenar cualquier valor en tiempo de ejecución. Para recuperar su tipo concreto dispones de dos mecanismos seguros:\n1. **Type assertion con *comma ok***: `s, ok := valor.(string)`. Si `valor` contiene un `string`, `ok` es `true` y `s` recibe el texto. Si omites `, ok` (`s := valor.(string)`) y el tipo no coincide, Go lanza un **`panic`**.\n2. **Type switch**: permite ramificar limpiamente entre múltiples tipos posibles:\n```go\nswitch v := x.(type) {\ncase int:\n\tfmt.Println(\"Entero:\", v*2)\ncase string:\n\tfmt.Println(\"Texto:\", v)\ndefault:\n\tfmt.Println(\"Otro tipo\")\n}\n```\n\nPor último, aunque en Go los fallos esperables se manejan devolviendo `error`, ante una invariante rota o error de programación puede ocurrir un `panic(valor)`. La función incorporada `recover()`, llamada **exclusivamente dentro de una función diferida (`defer`)**, detiene la propagación del `panic` y devuelve el valor pasado a `panic`, permitiendo transformarlo en un `error` normal en la frontera de un módulo.",
        "comparison": "- **`v, ok := x.(T)` vs `v := x.(T)`**: usa siempre la forma con `ok` cuando el tipo dinámico no esté 100 % garantizado para evitar panics.\n- **`panic` vs `error`**: usa `error` para entradas inválidas, archivos inexistentes o fallos de red; reserva `panic`/`recover` para fronteras internas o invariantes rotas.\n- **Error común**: llamar `recover()` directamente fuera de `defer` (siempre devuelve `nil` y no atrapa ningún panic).",
        "instructions": "Inspeccionar el tipo dinámico almacenado dentro de una interfaz vacía `any` mediante *type assertions* seguros (`v, ok := x.(T)`) y *type switch* (`switch v := x.(type)`), y comprender cuándo y cómo contener un fallo irrecuperable mediante `panic` y `recover` dentro de `defer`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa comoEntero(v any) (int, bool)\n\nfunc main() {\n\tn1, ok1 := comoEntero(25)\n\tn2, ok2 := comoEntero(\"texto\")\n\tfmt.Printf(\"C1=%d (%t) | C2=%d (%t)\\n\", n1, ok1, n2, ok2)\n}",
        "expectedOutput": "C1=25 (true) | C2=0 (false)",
        "examples": [
          {
            "id": "go-u5-l4-example-1",
            "title": "Recuperaci?n segura ante una entrada inv?lida",
            "explanation": "Ejemplo ejecutable: . C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc describir(x any) string {\n\tswitch v := x.(type) {\n\tcase int:\n\t\treturn fmt.Sprintf(\"int(%d)\", v)\n\tcase string:\n\t\treturn fmt.Sprintf(\"str(%s)\", v)\n\tcase bool:\n\t\treturn fmt.Sprintf(\"bool(%t)\", v)\n\tdefault:\n\t\treturn \"desconocido\"\n\t}\n}\n\nfunc main() {\n\telementos := []any{42, \"go\", true, 3.14}\n\tfor _, el := range elementos {\n\t\tfmt.Println(describir(el))\n\t}\n}",
            "expectedOutput": "int(42)\nstr(go)\nbool(true)\ndesconocido"
          },
          {
            "id": "go-u5-l4-example-2",
            "title": "Recuperación acotada de `panic` convertida en `error`",
            "explanation": "Ejemplo ejecutable: Recuperación acotada de `panic` convertida en `error`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc ejecutarProtegido(fn func()) (err error) {\n\tdefer func() {\n\t\tif r := recover(); r != nil {\n\t\t\terr = fmt.Errorf(\"panic capturado: %v\", r)\n\t\t}\n\t}()\n\tfn()\n\treturn nil\n}\n\nfunc main() {\n\terr := ejecutarProtegido(func() {\n\t\tpanic(\"indice invalido\")\n\t})\n\tfmt.Println(\"Resultado:\", err)\n}",
            "expectedOutput": "Resultado: panic capturado: indice invalido"
          }
        ],
        "exercises": [
          {
            "id": "go-u5-l4-ex1",
            "title": "— *Type assertion* seguro con *comma ok",
            "prompt": "Implementa `comoEntero(v any) (int, bool)` usando `n, ok := v.(int)`. En `main`, prueba con `any(25)` y `any(\"texto\")` imprimiendo `C1=25 (true) | C2=0 (false)`.",
            "hint": "`n, ok := v.(int); return n, ok`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa comoEntero(v any) (int, bool)\n\nfunc main() {\n\tn1, ok1 := comoEntero(25)\n\tn2, ok2 := comoEntero(\"texto\")\n\tfmt.Printf(\"C1=%d (%t) | C2=%d (%t)\\n\", n1, ok1, n2, ok2)\n}",
            "expectedOutput": "C1=25 (true) | C2=0 (false)",
            "referenceSolution": "package main\nimport \"fmt\"\nfunc comoEntero(v any)(int,bool){n,ok:=v.(int);return n,ok}\nfunc main(){n1,ok1:=comoEntero(any(25));n2,ok2:=comoEntero(any(\"texto\"));fmt.Printf(\"C1=%d (%t) | C2=%d (%t)\\n\",n1,ok1,n2,ok2)}",
            "mustContain": [
              "v.(int)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u5-l4-ex2",
            "title": "— Sumador mixto con *type switch",
            "prompt": "Implementa `sumarMixto(items []any) float64` usando `switch v := item.(type)` para sumar `int` (`float64(v)`), `float64` (`v`) e ignorar cualquier otro tipo. Con `[]any{10, \"ignorar\", 2.5, 5}`, imprime `Suma: 17.5`.",
            "hint": "Recorre `items` con `for _, item := range items` y aplica `switch v := item.(type)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa sumarMixto(items []any) float64\n\nfunc main() {\n\tdatos := []any{10, \"ignorar\", 2.5, 5}\n\tfmt.Printf(\"Suma: %.1f\\n\", sumarMixto(datos))\n}",
            "expectedOutput": "Suma: 17.5",
            "referenceSolution": "package main\nimport \"fmt\"\nfunc sumarMixto(items []any)float64{total:=0.0;for _,item:=range items{switch v:=item.(type){case int:total+=float64(v);case float64:total+=v}};return total}\nfunc main(){fmt.Printf(\"Suma: %.1f\\n\",sumarMixto([]any{10,\"ignorar\",2.5,5}))}",
            "mustContain": [
              ".(type)",
              "case int:",
              "case float64:"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u5-l4-ex3",
            "title": "— Reparar `recover()` fuera de `defer`",
            "prompt": "El código siguiente llama a `recover()` de forma directa (no dentro de `defer`), por lo que el `panic` no se captura. Corrígelo usando `defer func() { ... }()` y un retorno nombrado `(err error)` para que imprima `Recuperado: fallo critico`.",
            "hint": "Cambia la firma a `(err error)` y mueve el bloque `if r := recover(); r != nil { err = fmt.Errorf(\"Recuperado: %v\", r) }` dentro de `defer func() { ... }()`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc ejecutarSeguro() error {\n\tif r := recover(); r != nil {\n\t\treturn fmt.Errorf(\"Recuperado: %v\", r)\n\t}\n\tpanic(\"fallo critico\")\n}\n\nfunc main() {\n\terr := ejecutarSeguro()\n\tfmt.Println(err)\n}",
            "expectedOutput": "Recuperado: fallo critico",
            "referenceSolution": "package main\nimport(\"fmt\";\"errors\")\nfunc ejecutarSeguro()(err error){defer func(){if r:=recover();r!=nil{err=fmt.Errorf(\"Recuperado: %v\",r)}}();panic(\"fallo critico\")}\nfunc main(){fmt.Println(ejecutarSeguro());_ = errors.New}",
            "mustContain": [
              "defer func()",
              "recover()"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u5-l4-ex4",
            "title": "— Evaluador de divisiones protegido con `type switch` y `recover`",
            "prompt": "Implementa `dividirSeguroAny(a, b any) (res int, err error)`: primero usa `defer func()` con `recover()` para asignar `err = fmt.Errorf(\"fallo: %v\", r)` si ocurre panic; luego extrae `a` y `b` como `int` mediante `type assertion` con `ok` (si alguno no es `int`, devuelve `0, fmt.Errorf(\"tipos invalidos\")`); por último devuelve `ai / bi, nil`. Prueba `(20, 4)`, `(10, 0)` y `(\"x\", 2)`.",
            "hint": "En el `defer`, si `r := recover(); r != nil` asigna `err = fmt.Errorf(\"fallo: %v\", r)`. Luego verifica `ai, ok1 := a.(int)` y `bi, ok2 := b.(int)`.\n\n---",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa dividirSeguroAny(a, b any) (res int, err error)\n\nfunc main() {\n\tr1, e1 := dividirSeguroAny(20, 4)\n\t_, e2 := dividirSeguroAny(10, 0)\n\t_, e3 := dividirSeguroAny(\"x\", 2)\n\tfmt.Printf(\"R1=%d err=%v | E2=%t | E3=%t\\n\", r1, e1, e2 != nil, e3 != nil)\n}",
            "expectedOutput": "R1=5 err=<nil> | E2=true | E3=true",
            "referenceSolution": "package main\nimport(\"fmt\";\"errors\")\nfunc dividirSeguroAny(a,b any)(res int,err error){defer func(){if r:=recover();r!=nil{err=fmt.Errorf(\"fallo: %v\",r)}}();ai,ok:=a.(int);if !ok{return 0,fmt.Errorf(\"tipos invalidos\")};bi,ok:=b.(int);if !ok{return 0,fmt.Errorf(\"tipos invalidos\")};return ai/bi,nil}\nfunc main(){r,e1:=dividirSeguroAny(20,4);_,e2:=dividirSeguroAny(10,0);_,e3:=dividirSeguroAny(\"x\",2);fmt.Printf(\"R1=%d err=%v | E2=%t | E3=%t\\n\",r,e1,e2!=nil,e3!=nil);_ = errors.New}",
            "mustContain": [
              "defer func()",
              "recover()",
              "a.(int)",
              "b.(int)"
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "— Normalizador heterogéneo con *type switch* y `recover`",
    "description": "Examen formativo: — Normalizador heterogéneo con *type switch* y `recover`. Consolida conceptos de Go y resuelve retos ejecutables.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "go-u5-q1",
        "prompt": "¿Cómo declara un `struct` llamado `Disco` que implementa la interfaz `io.Writer` en Go?",
        "codeSnippet": null,
        "options": [
          "Escribiendo `type Disco struct implements io.Writer`.",
          "Definiendo el método `Write(p []byte) (int, error)` sobre `Disco` o `*Disco`, sin declaración explícita.",
          "Registrando `Disco` mediante `io.Register(Disco{})` en `main()`.",
          "Incrustando `io.Writer` dentro de `Disco` obligatoriamente."
        ],
        "correctIndex": 0,
        "explanation": "Las interfaces en Go se satisfacen de forma implícita: cualquier tipo que implemente los métodos exactos de la interfaz cumple su contrato automáticamente."
      },
      {
        "id": "go-u5-q2",
        "prompt": "¿Qué método exige la interfaz estándar `fmt.Stringer`?",
        "codeSnippet": null,
        "options": [
          "ToString() string",
          "Format() string",
          "String() string",
          "Print() error"
        ],
        "correctIndex": 0,
        "explanation": "`fmt.Stringer` requiere únicamente `String() string`, método que `fmt.Println` y `fmt.Sprintf` consultan automáticamente al formatear valores."
      },
      {
        "id": "go-u5-q3",
        "prompt": "¿Qué diferencia existe entre `fmt.Errorf(\"db: %w\", err)` y `fmt.Errorf(\"db: %v\", err)`?",
        "codeSnippet": null,
        "options": [
          "%w` preserva el error original en la cadena para poder inspeccionarlo con `errors.Is` y `errors.As`; `%v` solo copia el texto.",
          "%v` lanza un *panic* automático si `err` es `nil`.",
          "%w` solo funciona con enteros.",
          "No hay ninguna diferencia técnica; ambos son alias exactos."
        ],
        "correctIndex": 0,
        "explanation": "El verbo `%w` implementa el método `Unwrap()` en el error resultante, permitiendo que `errors.Is` y `errors.As` detecten los errores internos envueltos."
      },
      {
        "id": "go-u5-q4",
        "prompt": "¿Cuándo debes usar `errors.As(err, &target)` en lugar de `errors.Is(err, ErrX)`?",
        "codeSnippet": null,
        "options": [
          "Cuando necesitas verificar si un error envuelto coincide con un tipo de error propio (`struct`) y leer sus campos.",
          "Cuando quieres comparar un error contra `nil`.",
          "Cuando deseas convertir un `string` cualquiera en `error`.",
          "Cuando quieres capturar un `panic` sin `defer`."
        ],
        "correctIndex": 0,
        "explanation": "`errors.Is` compara valores centinela iguales; `errors.As` busca en la cadena de envoltura un error asignable a un tipo específico para extraer sus atributos."
      },
      {
        "id": "go-u5-q5",
        "prompt": "Si `var x any = \"go\"`, ¿qué ocurre al ejecutar `n := x.(int)` sin `, ok`?",
        "codeSnippet": null,
        "options": [
          "n` toma el valor cero `0` sin error.",
          "La línea no compila.",
          "x` se convierte automáticamente de `\"go\"` a `0`.",
          "El programa entra en *panic* en tiempo de ejecución porque el tipo dinámico es `string`, no `int`."
        ],
        "correctIndex": 0,
        "explanation": "Una *type assertion* sin `, ok` provoca un *panic* cuando el tipo concreto no coincide; usa siempre `n, ok := x.(int)` si no tienes certeza absoluta."
      },
      {
        "id": "go-u5-q6",
        "prompt": "¿Dónde debe invocarse `recover()` para que pueda interceptar un `panic`?",
        "codeSnippet": null,
        "options": [
          "En cualquier línea de `func main()` después de llamar a la función riesgosa.",
          "Directamente dentro de una función diferida con `defer`.",
          "Dentro de un bloque `else` tras un `if err != nil`.",
          "En la cabecera de un `switch`."
        ],
        "correctIndex": 0,
        "explanation": "`recover()` solo devuelve el valor del *panic* cuando se ejecuta directamente dentro de una función llamada mediante `defer` mientras se desenrolla la pila."
      }
    ],
    "practicalTasks": [
      {
        "id": "go-u5-p1",
        "title": "— `fmt.Stringer` y escritura polimórfica hacia `io.Writer`",
        "prompt": "Define `Evento struct { Tipo string; Codigo int }` con método `(e Evento) String() string` que devuelva `\"[INFO:200]\"` (es decir `fmt.Sprintf(\"[%s:%d]\", e.Tipo, e.Codigo)`). Crea `registrar(w io.Writer, s fmt.Stringer)` que escriba `s.String()` en `w` usando `fmt.Fprint`. Prueba con `Evento{Tipo: \"INFO\", Codigo: 200}` sobre `bytes.Buffer` e imprime `Log=[INFO:200]`.",
        "hint": "`fmt.Fprint(w, s.String())` escribe la representación formateada en cualquier `io.Writer`.",
        "initialCode": "package main\n\nimport (\n\t\"bytes\"\n\t\"fmt\"\n\t\"io\"\n)\n\ntype Evento struct {\n\tTipo   string\n\tCodigo int\n}\n\n// Implementa String() y registrar(w io.Writer, s fmt.Stringer)\n\nfunc main() {\n\tvar buf bytes.Buffer\n\tregistrar(&buf, Evento{Tipo: \"INFO\", Codigo: 200})\n\tfmt.Printf(\"Log=%s\\n\", buf.String())\n}",
        "expectedOutput": "Log=[INFO:200]",
        "referenceSolution": "package main\nimport(\"bytes\";\"fmt\";\"io\")\ntype Evento struct{Tipo string;Codigo int}\nfunc (e Evento) String() string{return fmt.Sprintf(\"[%s:%d]\",e.Tipo,e.Codigo)}\nfunc registrar(w io.Writer, s fmt.Stringer){fmt.Fprint(w,s.String())}\nfunc main(){var b bytes.Buffer;registrar(&b,Evento{Tipo:\"INFO\",Codigo:200});fmt.Printf(\"Log=%s\\n\",b.String())}",
        "mustContain": [
          "func (e Evento) String() string",
          "func registrar(w io.Writer, s fmt.Stringer)",
          "fmt.Fprint("
        ],
        "mustNotContain": []
      },
      {
        "id": "go-u5-p2",
        "title": "— Cadena de errores con tipo propio y `errors.As`",
        "prompt": "Define `ErrorAuth struct { Usuario string }` con `(e *ErrorAuth) Error() string`. Crea `autenticar(user string) error` que si `user == \"bloqueado\"` devuelva `fmt.Errorf(\"auth: %w\", &ErrorAuth{Usuario: user})`. En `main`, extrae `*ErrorAuth` con `errors.As` e imprime `Rechazado: bloqueado`.",
        "hint": "En `autenticar` retorna `fmt.Errorf(\"auth: %w\", &ErrorAuth{Usuario: user})` cuando `user == \"bloqueado\"`.",
        "initialCode": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\n// Define ErrorAuth y autenticar\n\nfunc main() {\n\terr := autenticar(\"bloqueado\")\n\tvar ea *ErrorAuth\n\tif errors.As(err, &ea) {\n\t\tfmt.Printf(\"Rechazado: %s\\n\", ea.Usuario)\n\t}\n}",
        "expectedOutput": "Rechazado: bloqueado",
        "referenceSolution": "package main\nimport(\"errors\";\"fmt\")\ntype ErrorAuth struct{Usuario string}\nfunc(e *ErrorAuth) Error() string{return e.Usuario}\nfunc autenticar(user string)error{if user==\"bloqueado\"{return fmt.Errorf(\"auth: %w\",&ErrorAuth{Usuario:user})};return nil}\nfunc main(){err:=autenticar(\"bloqueado\");var ea *ErrorAuth;if errors.As(err, &ea){fmt.Printf(\"Rechazado: %s\\n\",ea.Usuario)}}",
        "mustContain": [
          "type ErrorAuth struct",
          "Error() string",
          "%w",
          "errors.As(err, &ea)"
        ],
        "mustNotContain": []
      },
      {
        "id": "go-u5-p3",
        "title": "— Normalizador heterogéneo con *type switch* y `recover`",
        "prompt": "Implementa `extraerTextos(datos []any) (res []string, err error)` usando `defer func()` con `recover()` como salvaguarda. Recorre `datos` con `switch v := d.(type)`: agrega `v` si es `string`, `fmt.Sprintf(\"%d\", v)` si es `int`, e ignora otros tipos. Prueba con `[]any{\"go\", 23, false}` e imprime `Res=[go 23] err=<nil>`.",
        "hint": "Inicializa `res = []string{}` (o `append`), recorre `datos` con `switch v := d.(type)` y añade `res = append(res, ...)` en `string` e `int`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa extraerTextos(datos []any) (res []string, err error)\n\nfunc main() {\n\tres, err := extraerTextos([]any{\"go\", 23, false})\n\tfmt.Printf(\"Res=%v err=%v\\n\", res, err)\n}",
        "expectedOutput": "Res=[go 23] err=<nil>",
        "referenceSolution": "package main\nimport \"fmt\"\nfunc extraerTextos(datos []any)(res []string,err error){defer func(){if r:=recover();r!=nil{err=fmt.Errorf(\"error procesando datos: %v\",r)}}();for _,d:=range datos{switch v:=d.(type){case string:res=append(res,v);case int:res=append(res,fmt.Sprintf(\"%d\",v))}};return res,nil}\nfunc main(){res,err:=extraerTextos([]any{\"go\",23,false});fmt.Printf(\"Res=%v err=%v\\n\",res,err)}",
        "mustContain": [
          "defer func()",
          "recover()",
          ".(type)",
          "case string:",
          "case int:"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
