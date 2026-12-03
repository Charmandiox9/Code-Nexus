import type { SectionSeed } from '../types';

export const unit4 = {
  "concept": {
    "slug": "structs-punteros-y-metodos",
    "title": "Structs, punteros y métodos",
    "description": "Structs, punteros y métodos. Avanza desde fundamentos hasta dominar Go idiomático y determinista.",
    "orderIndex": 4
  },
  "lessons": [
    {
      "title": "`struct`, inicialización con campos nombrados y composición mediante *struct embedding*",
      "type": "EXERCISE_GUIDED",
      "xpReward": 30,
      "content": {
        "context": "Go no tiene clases ni herencia; en su lugar agrupa datos en `struct` y favorece la composición sobre la herencia. Por ejemplo, una estructura `Auditor` o `Usuario` puede incrustar `Metadata` para heredar acceso directo a campos comunes como `CreadoPor` sin crear jerarquías rígidas.",
        "theory": "Un `struct` define una colección tipada de campos:\n```go\ntype Servidor struct {\n\tNombre string\n\tPuerto int\n\tActivo bool\n}\n```\nLa forma más segura y mantenible de crear instancias es mediante **campos nombrados**: `s := Servidor{Nombre: \"api\", Puerto: 8080}`. Los campos omitidos (`Activo`) toman automáticamente su valor cero (`false`), y el orden no rompe el código si en el futuro agregas nuevos campos al `struct`.\n\nPara reutilizar estructura sin herencia clásica, Go ofrece **struct embedding** (campos anónimos): si dentro de `Empleado` escribes simplemente `Persona` (sin darle un nombre de campo), todos los campos de `Persona` quedan **promovidos** a `Empleado`, de modo que puedes leer `e.Nombre` directamente o acceder de forma explícita con `e.Persona.Nombre`.",
        "comparison": "- **Inicialización posicional vs campos nombrados**: `Servidor{\"api\", 8080, true}` falla al compilar si agregas otro campo a `Servidor`; `Servidor{Nombre: \"api\", Puerto: 8080}` sigue funcionando intacto.\n- **Error común**: olvidar la coma final en literales multilínea de `struct` (Go exige coma en la última línea antes de `}`).\n- **Error común**: creer que el *embedding* es herencia de tipos (un `Empleado` no es un `Persona` asignable a una variable de tipo `Persona`).",
        "instructions": "Modelar entidades de dominio con `type Nombre struct`, inicializar instancias usando literales con campos nombrados y reutilizar atributos mediante composición (*struct embedding*).",
        "initialCode": "package main\n\nimport \"fmt\"\n\n// Define type Libro struct\n\nfunc main() {\n\t// Instancia con campos nombrados e imprime\n}",
        "expectedOutput": "Libro: El lenguaje Go (380p, leido=false)",
        "examples": [
          {
            "id": "go-u4-l1-example-1",
            "title": "Inicialización con campos nombrados y valores cero",
            "explanation": "Ejemplo ejecutable: Inicialización con campos nombrados y valores cero. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\ntype Config struct {\n\tEntorno string\n\tPuerto  int\n\tDebug   bool\n}\n\nfunc main() {\n\tcfg := Config{\n\t\tEntorno: \"produccion\",\n\t\tPuerto:  8443,\n\t}\n\tfmt.Printf(\"%s:%d debug=%t\\n\", cfg.Entorno, cfg.Puerto, cfg.Debug)\n}",
            "expectedOutput": "produccion:8443 debug=false"
          },
          {
            "id": "go-u4-l1-example-2",
            "title": "Composición con",
            "explanation": "Ejemplo ejecutable: Composición con. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\ntype Direccion struct {\n\tCiudad string\n\tPais   string\n}\n\ntype Cliente struct {\n\tNombre string\n\tDireccion\n}\n\nfunc main() {\n\tc := Cliente{\n\t\tNombre:    \"Lucia\",\n\t\tDireccion: Direccion{Ciudad: \"Bilbao\", Pais: \"ES\"},\n\t}\n\tfmt.Printf(\"%s vive en %s (%s)\\n\", c.Nombre, c.Ciudad, c.Direccion.Pais)\n}",
            "expectedOutput": "Lucia vive en Bilbao (ES)"
          }
        ],
        "exercises": [
          {
            "id": "go-u4-l1-ex1",
            "title": "— Definir e instanciar un `struct` con campos nombrados",
            "prompt": "Crea `type Libro struct { Titulo string; Paginas int; Leido bool }`. Instancia `l` con `Titulo: \"El lenguaje Go\"` y `Paginas: 380` (dejando `Leido` en su valor cero). Imprime `Libro: El lenguaje Go (380p, leido=false)`.",
            "hint": "`l := Libro{Titulo: \"El lenguaje Go\", Paginas: 380}` y `fmt.Printf(\"Libro: %s (%dp, leido=%t)\\n\", l.Titulo, l.Paginas, l.Leido)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Define type Libro struct\n\nfunc main() {\n\t// Instancia con campos nombrados e imprime\n}",
            "expectedOutput": "Libro: El lenguaje Go (380p, leido=false)",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Libro struct { Titulo string; Paginas int; Leido bool }\nfunc main() { l := Libro{Titulo:\"El lenguaje Go\", Paginas:380}; fmt.Printf(\"Libro: %s (%dp, leido=%t)\\n\", l.Titulo,l.Paginas,l.Leido) }",
            "mustContain": [
              "type Libro struct",
              "Titulo:",
              "Paginas:"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l1-ex2",
            "title": "— Reutilización con *struct embedding",
            "prompt": "Define `type Auditoria struct { Autor string; Version int }` y `type Documento struct { Auditoria; Titulo string }`. Crea un `Documento` con `Autor: \"Marcos\"`, `Version: 2` y `Titulo: \"Manual\"`, e imprime `Manual v2 por Marcos` accediendo a `d.Version` y `d.Autor` directamente.",
            "hint": "`d := Documento{Auditoria: Auditoria{Autor: \"Marcos\", Version: 2}, Titulo: \"Manual\"}`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Auditoria struct {\n\tAutor   string\n\tVersion int\n}\n\n// Define Documento incrustando Auditoria\n\nfunc main() {\n\t// Instancia Documento e imprime usando campos promovidos\n}",
            "expectedOutput": "Manual v2 por Marcos",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Auditoria struct { Autor string; Version int }\ntype Documento struct { Auditoria; Titulo string }\nfunc main() { d:=Documento{Auditoria:Auditoria{Autor:\"Marcos\",Version:2},Titulo:\"Manual\"}; fmt.Printf(\"%s v%d por %s\\n\",d.Titulo,d.Version,d.Autor) }",
            "mustContain": [
              "type Documento struct",
              "Auditoria",
              "d.Version",
              "d.Autor"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l1-ex3",
            "title": "— Reparar coma faltante y colisión de campos",
            "prompt": "El código siguiente tiene un error de coma final en el literal y además imprime el `ID` del struct exterior (`10`) en lugar del `ID` de `Cuenta` (`900`). Corrígelo para imprimir `Usuario=10 | Cuenta=900`.",
            "hint": "Agrega comas después de `ID: 900` y `Cuenta{...}`, y cambia el segundo `u.ID` por `u.Cuenta.ID`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Cuenta struct {\n\tID int\n}\n\ntype Usuario struct {\n\tID int\n\tCuenta\n}\n\nfunc main() {\n\tu := Usuario{\n\t\tID: 10,\n\t\tCuenta: Cuenta{\n\t\t\tID: 900\n\t\t}\n\t}\n\tfmt.Printf(\"Usuario=%d | Cuenta=%d\\n\", u.ID, u.ID)\n}",
            "expectedOutput": "Usuario=10 | Cuenta=900",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Cuenta struct{ ID int }; type Usuario struct{ ID int; Cuenta }\nfunc main(){u:=Usuario{ID:10,Cuenta:Cuenta{ID: 900,}};fmt.Printf(\"Usuario=%d | Cuenta=%d\\n\",u.ID,u.Cuenta.ID)}",
            "mustContain": [
              "ID: 900,",
              "u.Cuenta.ID"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l1-ex4",
            "title": "— Comparación de structs y cálculo de pedido",
            "prompt": "Define `Item struct { Nombre string; Precio float64 }` y `Linea struct { Item; Unidades int }`. Crea dos líneas idénticas (`Nombre: \"Teclado\"`, `Precio: 45.5`, `Unidades: 2`) y una función `subtotal(l Linea) float64`. Imprime `Subtotal=91.00 | Iguales=true`.",
            "hint": "`subtotal` devuelve `l.Precio * float64(l.Unidades)`.\n\n---",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Item struct {\n\tNombre string\n\tPrecio float64\n}\n\n// Define Linea incrustando Item y la función subtotal\n\nfunc main() {\n\ta := Linea{Item: Item{Nombre: \"Teclado\", Precio: 45.5}, Unidades: 2}\n\tb := Linea{Item: Item{Nombre: \"Teclado\", Precio: 45.5}, Unidades: 2}\n\tfmt.Printf(\"Subtotal=%.2f | Iguales=%t\\n\", subtotal(a), a == b)\n}",
            "expectedOutput": "Subtotal=91.00 | Iguales=true",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Item struct{Nombre string;Precio float64}; type Linea struct{Item;Unidades int}\nfunc subtotal(l Linea) float64{return l.Precio*float64(l.Unidades)}\nfunc main(){a:=Linea{Item:Item{Nombre:\"Teclado\",Precio:45.5},Unidades:2};b:=Linea{Item:Item{Nombre:\"Teclado\",Precio:45.5},Unidades:2};fmt.Printf(\"Subtotal=%.2f | Iguales=%t\\n\",subtotal(a),a == b)}",
            "mustContain": [
              "type Linea struct",
              "func subtotal(l Linea) float64",
              "a == b"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Punteros seguros en Go (`&`, `*`, `nil` y paso por puntero)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 35,
      "content": {
        "context": "En Go todos los argumentos se pasan **por valor** (copia). Si deseas que una función modifique un `struct` existente (como incrementar un contador o actualizar un saldo) o evitar copiar estructuras grandes, pasas su puntero `*T`. A diferencia de C, Go prohíbe la aritmética de punteros y gestiona la memoria automáticamente con su recolector de basura.",
        "theory": "Un puntero de tipo `*T` almacena la dirección de memoria de un valor de tipo `T`. Dos operadores bastan para trabajar con ellos:\n- `&x` (**dirección de**): obtiene un puntero `*T` hacia la variable `x`.\n- `*p` (**desreferencia**): accede al valor ubicado en la dirección a la que apunta `p`. Puedes tanto leer `*p` como escribir `*p = nuevoValor`.\n\nEl valor cero de cualquier puntero es `nil`. Desreferenciar un puntero `nil` (`*p` cuando `p == nil`) produce un **panic** (*nil pointer dereference*), por lo que siempre debes validar `if p != nil` cuando un puntero pueda venir nulo. Para reservar memoria inicializada en cero y obtener su puntero también existe `new(T)` o directamente `&MiStruct{...}`.\n\nAl trabajar con punteros a `struct` (`p := &Cuenta{Saldo: 100}`), Go permite escribir directamente `p.Saldo += 50` como abreviatura automática de `(*p).Saldo += 50`. Y gracias al análisis de escape del compilador, es 100 % seguro devolver `&MiStruct{...}` desde una función: Go lo ubica automáticamente en el *heap* si sobrevive fuera de la función.",
        "comparison": "- **Paso por valor `func f(c Cuenta)` vs por puntero `func f(c *Cuenta)`**: por valor modifica solo una copia local; por puntero modifica la instancia original del llamador.\n- **Error común**: olvidar verificar `if p != nil` en funciones que aceptan punteros opcionales.\n- **Error común**: intentar sumar o restar direcciones (`p++` o `p + 1`); Go prohíbe la aritmética de punteros para garantizar seguridad de memoria.",
        "instructions": "Obtener direcciones de memoria con `&`, desreferenciar con `*`, comprobar punteros `nil` antes de leer o escribir y modificar variables o `struct` desde funciones mediante paso por puntero (sin aritmética de punteros).",
        "initialCode": "package main\n\nimport \"fmt\"\n\nfunc duplicar(n *int) {\n\t// Duplica el valor apuntado si n != nil\n}\n\nfunc main() {\n\tvalor := 12\n\t// Llama a duplicar(&valor) e imprime\n}",
        "expectedOutput": "Valor: 24",
        "examples": [
          {
            "id": "go-u4-l2-example-1",
            "title": "Operadores `&`, `",
            "explanation": "Ejemplo ejecutable: Operadores `&`, `. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc incrementarSiPresente(p *int, delta int) {\n\tif p == nil {\n\t\treturn\n\t}\n\t*p += delta\n}\n\nfunc main() {\n\tvar vacio *int\n\tincrementarSiPresente(vacio, 10)\n\n\tpuntos := 30\n\tincrementarSiPresente(&puntos, 15)\n\tfmt.Printf(\"Vacio=%v | Puntos=%d\\n\", vacio, puntos)\n}",
            "expectedOutput": "Vacio=<nil> | Puntos=45"
          },
          {
            "id": "go-u4-l2-example-2",
            "title": "Paso por valor vs paso por puntero en `struct`",
            "explanation": "Ejemplo ejecutable: Paso por valor vs paso por puntero en `struct`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\ntype Perfil struct {\n\tNombre string\n\tNivel  int\n}\n\nfunc subirPorCopia(p Perfil) {\n\tp.Nivel++\n}\n\nfunc subirPorPuntero(p *Perfil) {\n\tif p != nil {\n\t\tp.Nivel++\n\t}\n}\n\nfunc main() {\n\tusuario := Perfil{Nombre: \"Elena\", Nivel: 1}\n\tsubirPorCopia(usuario)\n\tfmt.Println(\"Tras copia:\", usuario.Nivel)\n\n\tsubirPorPuntero(&usuario)\n\tfmt.Println(\"Tras puntero:\", usuario.Nivel)\n}",
            "expectedOutput": "Tras copia: 1\nTras puntero: 2"
          }
        ],
        "exercises": [
          {
            "id": "go-u4-l2-ex1",
            "title": "— Modificar un entero mediante `*int`",
            "prompt": "Implementa `duplicar(n *int)` para que multiplique `*n` por `2`. Desde `main`, pasa `&valor` con `valor := 12` e imprime `Valor: 24`.",
            "hint": "Dentro de `duplicar` comprueba `if n != nil { *n *= 2 }`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc duplicar(n *int) {\n\t// Duplica el valor apuntado si n != nil\n}\n\nfunc main() {\n\tvalor := 12\n\t// Llama a duplicar(&valor) e imprime\n}",
            "expectedOutput": "Valor: 24",
            "referenceSolution": "package main\nimport \"fmt\"\nfunc duplicar(n *int){if n!=nil{*n *= 2}}\nfunc main(){valor:=12;duplicar(&valor);fmt.Printf(\"Valor: %d\\n\",valor)}",
            "mustContain": [
              "*n *= 2",
              "duplicar(&valor)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l2-ex2",
            "title": "— Intercambio seguro (`swap`) con punteros",
            "prompt": "Implementa `intercambiar(a, b *int)` e invócala sobre `x := 10` e `y := 25` para imprimir `x=25 y=10`.",
            "hint": "Si `a != nil && b != nil`, haz `*a, *b = *b, *a`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa intercambiar(a, b *int)\n\nfunc main() {\n\tx := 10\n\ty := 25\n\tintercambiar(&x, &y)\n\tfmt.Printf(\"x=%d y=%d\\n\", x, y)\n}",
            "expectedOutput": "x=25 y=10",
            "referenceSolution": "package main\nimport \"fmt\"\nfunc intercambiar(a, b *int) { if a != nil && b != nil { *a, *b = *b, *a } }\nfunc main() { x, y := 10, 25; intercambiar(&x,&y); fmt.Printf(\"x=%d y=%d\\n\",x,y) }",
            "mustContain": [
              "func intercambiar(a, b *int)",
              "*a, *b = *b, *a"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l2-ex3",
            "title": "— Reparar copia perdida y puntero `nil`",
            "prompt": "El siguiente programa no activa la licencia porque recibe `Licencia` por valor y entraría en *panic* al recibir `nil`. Corrígelo cambiando `activar` a `*Licencia` con guardia `nil` para imprimir `Activa: true`.",
            "hint": "Cambia a `func activar(l *Licencia) { if l == nil { return }; l.Activa = true }` y llama tanto `activar(nula)` como `activar(&lic)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Licencia struct {\n\tActiva bool\n}\n\nfunc activar(l Licencia) {\n\tl.Activa = true\n}\n\nfunc main() {\n\tvar nula *Licencia\n\t_ = nula\n\tlic := Licencia{Activa: false}\n\tactivar(lic)\n\tfmt.Printf(\"Activa: %t\\n\", lic.Activa)\n}",
            "expectedOutput": "Activa: true",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Licencia struct{Activa bool}\nfunc activar(l *Licencia){if l == nil{return};l.Activa=true}\nfunc main(){var nula *Licencia;activar(nula);lic:=Licencia{};activar(&lic);fmt.Printf(\"Activa: %t\\n\",lic.Activa)}",
            "mustContain": [
              "func activar(l *Licencia)",
              "if l == nil",
              "activar(&lic)",
              "activar(nula)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l2-ex4",
            "title": "— Fábrica con escape seguro `&Struct{}` y actualización opcional",
            "prompt": "Implementa `crearProducto(nombre string, stock int) *Producto` que devuelva `&Producto{Nombre: nombre, Stock: stock}` y `descontar(p *Producto, uds int) bool` que devuelva `false` si `p == nil` o `p.Stock < uds`, y si hay stock suficiente reste `uds` y devuelva `true`. En `main`, crea `\"Mouse\"` con `5`, descuenta `2` e imprime `Stock=3 | Exito=true`.",
            "hint": "`crearProducto` retorna `&Producto{Nombre: nombre, Stock: stock}`; en `descontar` si `p == nil || p.Stock < uds` retorna `false`, si no `p.Stock -= uds` y `return true`.\n\n---",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tNombre string\n\tStock  int\n}\n\n// Implementa crearProducto y descontar\n\nfunc main() {\n\tprod := crearProducto(\"Mouse\", 5)\n\tok := descontar(prod, 2)\n\tfmt.Printf(\"Stock=%d | Exito=%t\\n\", prod.Stock, ok)\n}",
            "expectedOutput": "Stock=3 | Exito=true",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Producto struct{Nombre string;Stock int}\nfunc crearProducto(nombre string,stock int)*Producto{return &Producto{Nombre:nombre,Stock:stock}}\nfunc descontar(p *Producto,uds int)bool{if p == nil || p.Stock < uds{return false};p.Stock-=uds;return true}\nfunc main(){p:=crearProducto(\"Mouse\",5);ok:=descontar(p,2);fmt.Printf(\"Stock=%d | Exito=%t\\n\",p.Stock,ok)}",
            "mustContain": [
              "&Producto{",
              "if p == nil || p.Stock < uds"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Métodos con receptores por valor vs por puntero y funciones constructoras (`New...`)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 35,
      "content": {
        "context": "En Go un método es simplemente una función con un parámetro receptor especial. Elegir correctamente entre receptor por valor (solo lectura o tipos pequeños inmutables) y por puntero (mutación de estado o structs grandes) define APIs limpias junto a constructores `New...` que garantizan valores iniciales válidos.",
        "theory": "Un método se declara colocando el **receptor** entre `func` y el nombre del método:\n- **Receptor por valor** `func (r Rectangulo) Area() int`: recibe una copia de `r`. Úsalo cuando el método solo lee datos y nunca necesita mutar al receptor.\n- **Receptor por puntero** `func (c *Cuenta) Depositar(monto int)`: recibe la dirección de `c`, permitiendo modificar sus campos directamente. Aunque tengas una variable de valor `cta := Cuenta{}`, al llamar `cta.Depositar(50)` Go toma automáticamente `(&cta).Depositar(50)`.\n\nComo regla de consistencia en Go: si **cualquier** método de un tipo necesita receptor por puntero para mutar estado, todos los métodos de ese tipo suelen usar receptor por puntero.\n\nPor último, como Go no tiene constructores especiales de clase, la convención universal es escribir una función normal llamada `NewNombre(...) *Nombre` (por ejemplo `NewCuenta(titular string, inicial int) *Cuenta`) que inicialice mapas internos, valide parámetros y devuelva la instancia lista para usar.",
        "comparison": "- **Receptor `(t T)` vs `(t *T)`**: un método con receptor `(t T)` nunca modifica el struct original del llamador; un método `(t *T)` sí lo muta.\n- **Error común**: escribir un método modificador con receptor por valor `func (c Contador) Inc() { c.n++ }`, donde `c.n` solo cambia en la copia temporal.\n- **Error común**: crear un `struct` que contiene un `map` sin constructor `New...`, exponiendo al usuario a un `panic` por mapa `nil`.",
        "instructions": "Asociar comportamiento a tipos propios mediante métodos con receptores por valor `(t Tipo)` y receptores por puntero `(t *Tipo)`, y construir instancias válidas con funciones constructoras idiomáticas `NewTipo(...)`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\ntype Caja struct {\n\tAncho, Alto int\n}\n\n// Implementa el método (c Caja) Perimetro() int\n\nfunc main() {\n\tc := Caja{Ancho: 5, Alto: 3}\n\tfmt.Printf(\"Perimetro: %d\\n\", c.Perimetro())\n}",
        "expectedOutput": "Perimetro: 16",
        "examples": [
          {
            "id": "go-u4-l3-example-1",
            "title": "Receptor por valor vs receptor por puntero",
            "explanation": "Ejemplo ejecutable: Receptor por valor vs receptor por puntero. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\ntype Billetera struct {\n\tSaldo int\n}\n\nfunc (b Billetera) Consultar() int {\n\treturn b.Saldo\n}\n\nfunc (b *Billetera) Agregar(monto int) {\n\tb.Saldo += monto\n}\n\nfunc main() {\n\tb := Billetera{Saldo: 100}\n\tb.Agregar(40)\n\tfmt.Println(\"Saldo actual:\", b.Consultar())\n}",
            "expectedOutput": "Saldo actual: 140"
          },
          {
            "id": "go-u4-l3-example-2",
            "title": "Constructor `NewRegistro` que inicializa un mapa interno",
            "explanation": "Ejemplo ejecutable: Constructor `NewRegistro` que inicializa un mapa interno. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\ntype Registro struct {\n\tNombre string\n\tNotas  map[string]int\n}\n\nfunc NewRegistro(nombre string) *Registro {\n\treturn &Registro{\n\t\tNombre: nombre,\n\t\tNotas:  make(map[string]int),\n\t}\n}\n\nfunc (r *Registro) Asignar(materia string, nota int) {\n\tr.Notas[materia] = nota\n}\n\nfunc main() {\n\treg := NewRegistro(\"Curso Go\")\n\treg.Asignar(\"U4\", 95)\n\tfmt.Printf(\"%s -> U4=%d\\n\", reg.Nombre, reg.Notas[\"U4\"])\n}",
            "expectedOutput": "Curso Go -> U4=95"
          }
        ],
        "exercises": [
          {
            "id": "go-u4-l3-ex1",
            "title": "— Método de solo lectura con receptor por valor",
            "prompt": "Dado `type Caja struct { Ancho, Alto int }`, añade el método `(c Caja) Perimetro() int` que devuelva `2 * (c.Ancho + c.Alto)`. Con `Caja{Ancho: 5, Alto: 3}`, imprime `Perimetro: 16`.",
            "hint": "Retorna `2 * (c.Ancho + c.Alto)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Caja struct {\n\tAncho, Alto int\n}\n\n// Implementa el método (c Caja) Perimetro() int\n\nfunc main() {\n\tc := Caja{Ancho: 5, Alto: 3}\n\tfmt.Printf(\"Perimetro: %d\\n\", c.Perimetro())\n}",
            "expectedOutput": "Perimetro: 16",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Caja struct { Ancho, Alto int }\nfunc (c Caja) Perimetro() int { return 2 * (c.Ancho + c.Alto) }\nfunc main() { c := Caja{Ancho:5, Alto:3}; fmt.Printf(\"Perimetro: %d\\n\",c.Perimetro()) }",
            "mustContain": [
              "func (c Caja) Perimetro() int"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l3-ex2",
            "title": "— Constructor `NewTemporizador` y método mutador",
            "prompt": "Crea `type Temporizador struct { Segundos int }`, su constructor `NewTemporizador(inicial int) *Temporizador` (si `inicial < 0`, fíjalo en `0`) y el método `(t *Temporizador) Avanzar(s int)` que sume `s`. En `main`, crea con `10`, avanza `5` e imprime `Segundos: 15`.",
            "hint": "En `NewTemporizador`, si `inicial < 0` usa `inicial = 0` y devuelve `&Temporizador{Segundos: inicial}`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Temporizador struct {\n\tSegundos int\n}\n\n// Implementa NewTemporizador y (t *Temporizador) Avanzar\n\nfunc main() {\n\tt := NewTemporizador(10)\n\tt.Avanzar(5)\n\tfmt.Printf(\"Segundos: %d\\n\", t.Segundos)\n}",
            "expectedOutput": "Segundos: 15",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Temporizador struct{Segundos int}\nfunc NewTemporizador(inicial int)*Temporizador{if inicial<0{inicial=0};return &Temporizador{Segundos:inicial}}\nfunc (t *Temporizador) Avanzar(s int){t.Segundos+=s}\nfunc main(){t:=NewTemporizador(10);t.Avanzar(5);fmt.Printf(\"Segundos: %d\\n\",t.Segundos)}",
            "mustContain": [
              "func NewTemporizador(",
              "func (t *Temporizador) Avanzar("
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l3-ex3",
            "title": "— Reparar mutación perdida en receptor por valor",
            "prompt": "El método `Descontar` no modifica `p.Stock` porque usa receptor por valor `(p Almacen)`. Cámbialo a `(p *Almacen)` para que tras descontar `3` de `10` imprima `Stock restante: 7`.",
            "hint": "Añade `*` en el receptor: `func (a *Almacen) Descontar(cant int)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Almacen struct {\n\tStock int\n}\n\nfunc (a Almacen) Descontar(cant int) {\n\tif cant <= a.Stock {\n\t\ta.Stock -= cant\n\t}\n}\n\nfunc main() {\n\ta := Almacen{Stock: 10}\n\ta.Descontar(3)\n\tfmt.Printf(\"Stock restante: %d\\n\", a.Stock)\n}",
            "expectedOutput": "Stock restante: 7",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Almacen struct{Stock int}\nfunc (a *Almacen) Descontar(cant int){if a!=nil&&cant>=0&&cant<=a.Stock{a.Stock-=cant}}\nfunc main(){a:=Almacen{Stock:10};a.Descontar(3);fmt.Printf(\"Stock restante: %d\\n\",a.Stock)}",
            "mustContain": [
              "func (a *Almacen) Descontar("
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l3-ex4",
            "title": "— Carrito con constructor y resumen ordenado",
            "prompt": "Crea `Carrito` con campo `Items map[string]int`, constructor `NewCarrito() *Carrito`, método `(c *Carrito) Agregar(prod string, cant int)` y método `(c *Carrito) TotalUnidades() int`. Agrega `\"libro\"` (`2`) y `\"lapiz\"` (`3`) e imprime `Productos=2 | Unidades=5`.",
            "hint": "En `Agregar` haz `c.Items[prod] += cant`; en `TotalUnidades` suma todos los valores de `c.Items` con `for _, cant := range c.Items`.\n\n---",
            "initialCode": "package main\n\nimport \"fmt\"\n\ntype Carrito struct {\n\tItems map[string]int\n}\n\n// Implementa NewCarrito, Agregar y TotalUnidades\n\nfunc main() {\n\tc := NewCarrito()\n\tc.Agregar(\"libro\", 2)\n\tc.Agregar(\"lapiz\", 3)\n\tfmt.Printf(\"Productos=%d | Unidades=%d\\n\", len(c.Items), c.TotalUnidades())\n}",
            "expectedOutput": "Productos=2 | Unidades=5",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Carrito struct{Items map[string]int}\nfunc NewCarrito()*Carrito{return &Carrito{Items:make(map[string]int)}}\nfunc(c *Carrito)Agregar(prod string,cant int){c.Items[prod]+=cant}\nfunc(c *Carrito)TotalUnidades()int{total:=0;for _,n:=range c.Items{total+=n};return total}\nfunc main(){c:=NewCarrito();c.Agregar(\"libro\",2);c.Agregar(\"lapiz\",3);fmt.Printf(\"Productos=%d | Unidades=%d\\n\",len(c.Items),c.TotalUnidades())}",
            "mustContain": [],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Organización modular en Go: paquetes, visibilidad por mayúscula inicial e invariantes encapsulados",
      "type": "EXERCISE_GUIDED",
      "xpReward": 35,
      "content": {
        "context": "En Go no existen las palabras clave `public` ni `private`. Una sola regla gobierna todo: lo que empieza con mayúscula es público fuera del paquete; lo que empieza con minúscula es privado al paquete. Dominar esto evita estados corruptos en tus tipos al exponer solo constructores y métodos validados.",
        "theory": "En un proyecto Go con `go.mod` (por ejemplo `module ejemplo.com/app`), cada carpeta representa un **paquete** (`package inventario`, `package main`, etc.). Para importar un paquete interno escribirías `import \"ejemplo.com/app/inventario\"`. Aunque en el sandbox de archivo único todo vive dentro de `package main`, el diseño de tipos en Go sigue exactamente las mismas reglas de visibilidad:\n- **Identificadores exportados (Mayúscula inicial)**: `Cuenta`, `NewCuenta`, `Saldo()`. Pueden usarse desde otros paquetes.\n- **Identificadores no exportados (minúscula inicial)**: `saldo`, `validarMonto()`, `limiteDiario`. Solo son accesibles dentro del mismo paquete, protegiendo las reglas de negocio (**invariantes**).\n\nPor ejemplo, si declaras `saldo int` en minúscula dentro de `type CuentaBancaria struct` y únicamente expones `NewCuentaBancaria`, `Depositar`, `Retirar` y `Saldo()`, ningún código externo podrá poner `cta.saldo = -500` saltándose tus validaciones.",
        "comparison": "- **Campo `Saldo` público vs `saldo` privado + `Saldo() int`**: un campo público permite asignaciones directas sin validar; un campo en minúscula fuerza el paso por métodos que garantizan invariantes (`saldo >= 0`).\n- **Error común**: llamar al getter igual que al campo privado y pretender acceder directo, o usar prefijo `GetSaldo()` estilo Java (en Go el getter idiomático es simplemente `Saldo()`, sin `Get`).\n- **Error común**: poner nombres de carpeta o paquete en plural innecesariamente o con guiones medios (`mi-paquete` obliga a usar alias al importar).",
        "instructions": "Comprender cómo Go gestiona la visibilidad mediante la letra inicial (mayúscula exportada vs minúscula privada al paquete), proteger invariantes encapsulando campos en minúscula y estructurar módulos/paquetes según la convención de `go.mod`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\n// Define Sensor con campos en minúscula, NewSensor, ID() y Activo()\n\nfunc main() {\n\ts := NewSensor(\"S-01\")\n\tfmt.Printf(\"ID=%s | Activo=%t\\n\", s.ID(), s.Activo())\n}",
        "expectedOutput": "ID=S-01 | Activo=true",
        "examples": [
          {
            "id": "go-u4-l4-example-1",
            "title": "Encapsulamiento de invariantes con campos en minúscula y getter idiomático",
            "explanation": "Ejemplo ejecutable: Encapsulamiento de invariantes con campos en minúscula y getter idiomático. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\ntype Termostato struct {\n\ttemperatura int // no exportado: protegido de valores absurdos\n\tminimo      int\n\tmaximo      int\n}\n\nfunc NewTermostato(inicial int) *Termostato {\n\tt := &Termostato{minimo: 10, maximo: 30, temperatura: inicial}\n\tt.Ajustar(inicial)\n\treturn t\n}\n\nfunc (t *Termostato) Ajustar(nueva int) {\n\tif nueva < t.minimo {\n\t\tt.temperatura = t.minimo\n\t\treturn\n\t}\n\tif nueva > t.maximo {\n\t\tt.temperatura = t.maximo\n\t\treturn\n\t}\n\tt.temperatura = nueva\n}\n\nfunc (t *Termostato) Temperatura() int {\n\treturn t.temperatura\n}\n\nfunc main() {\n\tterm := NewTermostato(22)\n\tterm.Ajustar(45)\n\tfmt.Println(\"Temperatura segura:\", term.Temperatura())\n}",
            "expectedOutput": "Temperatura segura: 30"
          },
          {
            "id": "go-u4-l4-example-2",
            "title": "Control de historial interno en `struct` encapsulado",
            "explanation": "Ejemplo ejecutable: Control de historial interno en `struct` encapsulado. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\ntype Sesion struct {\n\tusuario  string\n\tintentos int\n\tactiva   bool\n}\n\nfunc NewSesion(usuario string) *Sesion {\n\treturn &Sesion{usuario: usuario, activa: true}\n}\n\nfunc (s *Sesion) RegistrarFallo() {\n\ts.intentos++\n\tif s.intentos >= 3 {\n\t\ts.activa = false\n\t}\n}\n\nfunc (s *Sesion) Estado() string {\n\treturn fmt.Sprintf(\"user=%s intentos=%d activa=%t\", s.usuario, s.intentos, s.activa)\n}\n\nfunc main() {\n\tses := NewSesion(\"carla\")\n\tses.RegistrarFallo()\n\tses.RegistrarFallo()\n\tses.RegistrarFallo()\n\tfmt.Println(ses.Estado())\n}",
            "expectedOutput": "user=carla intentos=3 activa=false"
          }
        ],
        "exercises": [
          {
            "id": "go-u4-l4-ex1",
            "title": "— Getter idiomático sin `Get` y campos privados",
            "prompt": "Define `type Sensor struct { id string; activo bool }`, `NewSensor(id string) *Sensor` (que inicie `activo` en `true`) y los métodos `ID() string` y `Activo() bool`. Imprime `ID=S-01 | Activo=true`.",
            "hint": "Usa campos `id string` y `activo bool` en minúscula y métodos `ID()` y `Activo()` con inicial mayúscula.",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Define Sensor con campos en minúscula, NewSensor, ID() y Activo()\n\nfunc main() {\n\ts := NewSensor(\"S-01\")\n\tfmt.Printf(\"ID=%s | Activo=%t\\n\", s.ID(), s.Activo())\n}",
            "expectedOutput": "ID=S-01 | Activo=true",
            "referenceSolution": "package main\nimport \"fmt\"\ntype Sensor struct { id     string; activo bool }\nfunc NewSensor(id string) *Sensor { return &Sensor{id:id, activo:true} }\nfunc (s *Sensor) ID() string { return s.id }\nfunc (s *Sensor) Activo() bool { return s.activo }\nfunc main(){s:=NewSensor(\"S-01\");fmt.Printf(\"ID=%s | Activo=%t\\n\",s.ID(),s.Activo())}",
            "mustContain": [
              "id     string",
              "func NewSensor(",
              "func (s *Sensor) ID()",
              "func (s *Sensor) Activo()"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l4-ex2",
            "title": "— Protección de invariante en `CuentaPuntos`",
            "prompt": "Define `CuentaPuntos` con campo privado `puntos int`, constructor `NewCuentaPuntos(inicial int) *CuentaPuntos`, método `(c *CuentaPuntos) Canjear(cant int) bool` (solo resta si `cant > 0 && cant <= c.puntos`) y `(c *CuentaPuntos) Puntos() int`. Crea con `100`, intenta canjear `120` (falla) y luego `40` (éxito). Imprime `Intento1=false | Intento2=true | Puntos=60`.",
            "hint": "En `NewCuentaPuntos`, si `inicial < 0` usa `0`. En `Canjear`, devuelve `false` si `cant <= 0 || cant > c.puntos`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa CuentaPuntos con invariante puntos >= 0\n\nfunc main() {\n\tc := NewCuentaPuntos(100)\n\tok1 := c.Canjear(120)\n\tok2 := c.Canjear(40)\n\tfmt.Printf(\"Intento1=%t | Intento2=%t | Puntos=%d\\n\", ok1, ok2, c.Puntos())\n}",
            "expectedOutput": "Intento1=false | Intento2=true | Puntos=60",
            "referenceSolution": "package main\nimport \"fmt\"\ntype CuentaPuntos struct{puntos int}\nfunc NewCuentaPuntos(inicial int)*CuentaPuntos{return &CuentaPuntos{puntos:inicial}}\nfunc (c *CuentaPuntos) Canjear(cant int)bool{if cant<=0||cant>c.puntos{return false};c.puntos-=cant;return true}\nfunc (c *CuentaPuntos) Puntos()int{return c.puntos}\nfunc main(){c:=NewCuentaPuntos(100);a:=c.Canjear(120);b:=c.Canjear(40);fmt.Printf(\"Intento1=%t | Intento2=%t | Puntos=%d\\n\",a,b,c.Puntos())}",
            "mustContain": [
              "puntos int",
              "func NewCuentaPuntos(",
              "func (c *CuentaPuntos) Canjear(",
              "func (c *CuentaPuntos) Puntos()"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l4-ex3",
            "title": "— Reparar convención de visibilidad y retorno de copia segura",
            "prompt": "El siguiente método `Etiquetas()` devuelve el slice interno `b.etiquetas` directo, permitiendo que el llamador lo mute desde afuera rompiendo el encapsulamiento. Cambia `Etiquetas()` para que devuelva `slices.Clone(b.etiquetas)` y mantenga `Interno=[go api]` aunque afuera se modifique la copia.",
            "hint": "Sustituye `return t.etiquetas` dentro de `Etiquetas()` por `return slices.Clone(t.etiquetas)`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\ntype Tablero struct {\n\tetiquetas []string\n}\n\nfunc NewTablero(base []string) *Tablero {\n\treturn &Tablero{etiquetas: slices.Clone(base)}\n}\n\nfunc (t *Tablero) Etiquetas() []string {\n\treturn t.etiquetas\n}\n\nfunc main() {\n\tt := NewTablero([]string{\"go\", \"api\"})\n\tcopia := t.Etiquetas()\n\tcopia[0] = \"corrupto\"\n\tfmt.Printf(\"Copia=%v | Interno=%v\\n\", copia, t.Etiquetas())\n}",
            "expectedOutput": "Copia=[corrupto api] | Interno=[go api]",
            "referenceSolution": "package main\nimport(\"fmt\";\"slices\")\ntype Tablero struct{etiquetas []string}\nfunc NewTablero(base []string)*Tablero{return &Tablero{etiquetas:slices.Clone(base)}}\nfunc(t *Tablero)Etiquetas()[]string{return slices.Clone(t.etiquetas)}\nfunc main(){t:=NewTablero([]string{\"go\",\"api\"});copia:=t.Etiquetas();copia[0]=\"corrupto\";fmt.Printf(\"Copia=%v | Interno=%v\\n\",copia,t.Etiquetas())}",
            "mustContain": [
              "return slices.Clone(t.etiquetas)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u4-l4-ex4",
            "title": "— Cola acotada encapsulada con límite máximo",
            "prompt": "Implementa `ColaAcotada` con campos privados `max int` y `items []string`. `NewColaAcotada(max int) *ColaAcotada` (si `max <= 0`, usa `1`). Método `(q *ColaAcotada) Encolar(v string) bool` que añada si `len(q.items) < q.max` y método `(q *ColaAcotada) Elementos() []string` que devuelva un clon seguro. Con `max = 2`, encola `\"t1\"`, `\"t2\"` y `\"t3\"` e imprime `T3Aceptado=false | Cola=[t1 t2]`.",
            "hint": "En `Encolar`, si `len(q.items) >= q.max { return false }`; en `Elementos` retorna `slices.Clone(q.items)`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\n// Define ColaAcotada encapsulada\n\nfunc main() {\n\tq := NewColaAcotada(2)\n\t_ = q.Encolar(\"t1\")\n\t_ = q.Encolar(\"t2\")\n\tok3 := q.Encolar(\"t3\")\n\tfmt.Printf(\"T3Aceptado=%t | Cola=%v\\n\", ok3, q.Elementos())\n}",
            "expectedOutput": "T3Aceptado=false | Cola=[t1 t2]",
            "referenceSolution": "package main\nimport(\"fmt\";\"slices\")\ntype ColaAcotada struct{max int;items []string}\nfunc NewColaAcotada(max int)*ColaAcotada{if max<=0{max=1};return &ColaAcotada{max:max}}\nfunc(q *ColaAcotada)Encolar(v string)bool{if len(q.items)>=q.max{return false};q.items=append(q.items,v);return true}\nfunc(q *ColaAcotada)Elementos()[]string{return slices.Clone(q.items)}\nfunc main(){q:=NewColaAcotada(2);q.Encolar(\"t1\");q.Encolar(\"t2\");ok:=q.Encolar(\"t3\");fmt.Printf(\"T3Aceptado=%t | Cola=%v\\n\",ok,q.Elementos())}",
            "mustContain": [],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "— Caja fuerte encapsulada con invariantes",
    "description": "Examen formativo: — Caja fuerte encapsulada con invariantes. Consolida conceptos de Go y resuelve retos ejecutables.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "go-u4-q1",
        "prompt": "Si `type Motor struct { Potencia int }` está incrustado anónimamente dentro de `type Coche struct { Motor; Marca string }`, ¿cuál afirmación es correcta?",
        "codeSnippet": null,
        "options": [
          "Puedes acceder a `c.Potencia` directamente gracias a la promoción de campos.",
          "Coche` hereda de `Motor`, por lo que `var m Motor = Coche{}` compila.",
          "Debes escribir obligatoriamente `c.Motor.Potencia` porque Go no promueve campos.",
          "El compilador prohíbe incrustar más de un `struct`."
        ],
        "correctIndex": 0,
        "explanation": "El *struct embedding* promueve campos y métodos del tipo incrustado (`c.Potencia`), pero sigue siendo composición y no herencia de subtipos."
      },
      {
        "id": "go-u4-q2",
        "prompt": "¿Qué operación sobre punteros está **prohibida** en Go estándar (sin paquete `unsafe`)?",
        "codeSnippet": null,
        "options": [
          "Obtener la dirección de una variable local con `&x`.",
          "Devolver el puntero `&MiStruct{}` creado dentro de una función.",
          "Realizar aritmética de punteros como `p++` o `p + 4`.",
          "Comparar un puntero contra `nil`."
        ],
        "correctIndex": 0,
        "explanation": "Go permite `&`, `*`, retorno de punteros locales (gestionado por análisis de escape) y comparación con `nil`, pero prohíbe la aritmética de punteros para evitar accesos fuera de límites."
      },
      {
        "id": "go-u4-q3",
        "prompt": "¿Qué ocurre si ejecutas `*p = 10` cuando `var p *int` vale `nil`?",
        "codeSnippet": null,
        "options": [
          "Go asigna automáticamente memoria para un `int` y guarda `10`.",
          "La sentencia se ignora sin error.",
          "El compilador rechaza cualquier uso de `var p *int`.",
          "Se produce un *panic* en tiempo de ejecución (*invalid memory address or nil pointer dereference*)."
        ],
        "correctIndex": 0,
        "explanation": "Desreferenciar o escribir a través de un puntero `nil` lanza un *panic* inmediato; por eso se verifica `p != nil` antes de desreferenciar."
      },
      {
        "id": "go-u4-q4",
        "prompt": "¿Por qué el método `Subir()` no cambia el nivel de `j` al ejecutarse?",
        "codeSnippet": "type Jugador struct{ Nivel int }\nfunc (j Jugador) Subir() { j.Nivel++ }",
        "options": [
          "Porque falta `return j` al final del método.",
          "Porque el receptor `(j Jugador)` recibe una copia por valor del struct y solo modifica esa copia.",
          "Porque los métodos en Go no pueden modificar campos de tipo `int`.",
          "Porque `Nivel` comienza con mayúscula."
        ],
        "correctIndex": 0,
        "explanation": "Un receptor por valor opera sobre una copia; para mutar al receptor original debes declararlo como `(j *Jugador)`."
      },
      {
        "id": "go-u4-q5",
        "prompt": "En un paquete `pagos`, ¿qué elemento es visible y exportado hacia otros paquetes que importen `pagos`?",
        "codeSnippet": null,
        "options": [
          "func calcularComision()",
          "type transaccion struct",
          "type Recibo struct` y su campo `Total int",
          "El campo `codigoSecreto string` dentro de `Recibo"
        ],
        "correctIndex": 0,
        "explanation": "En Go únicamente los identificadores cuya primera letra es mayúscula (`Recibo`, `Total`) quedan exportados fuera de su paquete."
      },
      {
        "id": "go-u4-q6",
        "prompt": "¿Cuál es la convención idiomática en Go para construir una instancia de `Cache` con su mapa interno inicializado?",
        "codeSnippet": null,
        "options": [
          "Implementar un método mágico `func (c *Cache) __init__()`.",
          "Definir una función constructora `func NewCache() *Cache` que inicialice el mapa con `make`.",
          "Usar la palabra clave `constructor Cache()`.",
          "Declarar el mapa como variable global fuera del `struct`."
        ],
        "correctIndex": 0,
        "explanation": "Go no posee constructores integrados en la sintaxis; la convención estándar es `NewNombre(...) *Nombre`."
      }
    ],
    "practicalTasks": [
      {
        "id": "go-u4-p1",
        "title": "— Sensor compuesto con *embedding* y receptor por puntero",
        "prompt": "Define `Ubicacion struct { Zona string }` y `Medidor struct { Ubicacion; Lecturas int; ultima float64 }`. Crea `NewMedidor(zona string) *Medidor`, el método `(m *Medidor) Registrar(v float64)` (incrementa `Lecturas` y actualiza `ultima`) y `(m *Medidor) Resumen() string` que devuelva `fmt.Sprintf(\"Zona=%s | Lecturas=%d | Ultima=%.1f\", m.Zona, m.Lecturas, m.ultima)`. Registra `21.5` y `23.0` en `\"Norte\"` e imprime el resumen.",
        "hint": "Incrusta `Ubicacion` sin nombre de campo dentro de `Medidor` para acceder directamente a `m.Zona`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\ntype Ubicacion struct {\n\tZona string\n}\n\n// Define Medidor, NewMedidor, Registrar y Resumen\n\nfunc main() {\n\tm := NewMedidor(\"Norte\")\n\tm.Registrar(21.5)\n\tm.Registrar(23.0)\n\tfmt.Println(m.Resumen())\n}",
        "expectedOutput": "Zona=Norte | Lecturas=2 | Ultima=23.0",
        "referenceSolution": "package main\nimport \"fmt\"\ntype Ubicacion struct{Zona string};type Medidor struct{Ubicacion;Lecturas int;ultima float64}\nfunc NewMedidor(zona string)*Medidor{return &Medidor{Ubicacion:Ubicacion{Zona:zona}}}\nfunc (m *Medidor) Registrar(v float64){m.Lecturas++;m.ultima=v}\nfunc (m *Medidor) Resumen()string{return fmt.Sprintf(\"Zona=%s | Lecturas=%d | Ultima=%.1f\",m.Zona,m.Lecturas,m.ultima)}\nfunc main(){m:=NewMedidor(\"Norte\");m.Registrar(21.5);m.Registrar(23.0);fmt.Println(m.Resumen())}",
        "mustContain": [
          "Ubicacion",
          "func NewMedidor(",
          "func (m *Medidor) Registrar(",
          "func (m *Medidor) Resumen()"
        ],
        "mustNotContain": []
      },
      {
        "id": "go-u4-p2",
        "title": "— Caja fuerte encapsulada con invariantes",
        "prompt": "Implementa `CajaFuerte` con campos privados `saldo int` y `bloqueada bool`. Crea `NewCajaFuerte(inicial int) *CajaFuerte` (si `inicial < 0`, inicia en `0`), `(c *CajaFuerte) Bloquear()`, `(c *CajaFuerte) Retirar(monto int) bool` (falla si `c.bloqueada`, `monto <= 0` o `monto > c.saldo`) y `(c *CajaFuerte) Saldo() int`. Inicia con `200`, retira `50` (`true`), bloquea, intenta retirar `20` (`false`) e imprime `R1=true | R2=false | Saldo=150`.",
        "hint": "Si `c.bloqueada || monto <= 0 || monto > c.saldo` retorna `false`; en caso contrario resta `c.saldo -= monto` y retorna `true`.",
        "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa CajaFuerte encapsulada\n\nfunc main() {\n\tcaja := NewCajaFuerte(200)\n\tr1 := caja.Retirar(50)\n\tcaja.Bloquear()\n\tr2 := caja.Retirar(20)\n\tfmt.Printf(\"R1=%t | R2=%t | Saldo=%d\\n\", r1, r2, caja.Saldo())\n}",
        "expectedOutput": "R1=true | R2=false | Saldo=150",
        "referenceSolution": "package main\nimport \"fmt\"\ntype CajaFuerte struct{saldo     int; bloqueada bool}\nfunc NewCajaFuerte(inicial int)*CajaFuerte{if inicial<0{inicial=0};return &CajaFuerte{saldo:inicial}}\nfunc (c *CajaFuerte) Bloquear(){c.bloqueada=true}\nfunc (c *CajaFuerte) Retirar(monto int)bool{if c.bloqueada||monto<=0||monto>c.saldo{return false};c.saldo-=monto;return true}\nfunc (c *CajaFuerte) Saldo()int{return c.saldo}\nfunc main(){c:=NewCajaFuerte(200);r1:=c.Retirar(50);c.Bloquear();r2:=c.Retirar(20);fmt.Printf(\"R1=%t | R2=%t | Saldo=%d\\n\",r1,r2,c.Saldo())}",
        "mustContain": [
          "saldo     int",
          "bloqueada bool",
          "func NewCajaFuerte(",
          "func (c *CajaFuerte) Retirar("
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
