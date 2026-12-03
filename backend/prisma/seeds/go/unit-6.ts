import type { SectionSeed } from '../types';

export const unit6 = {
  "concept": {
    "slug": "genericos-y-stdlib",
    "title": "Genéricos y biblioteca estándar práctica",
    "description": "Genéricos y biblioteca estándar práctica. Avanza desde fundamentos hasta dominar Go idiomático y determinista.",
    "orderIndex": 6
  },
  "lessons": [
    {
      "title": "Funciones y tipos genéricos (`[T any]`, restricciones y `cmp.Ordered`)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Estructuras de datos reutilizables (pilas, cachés, filtros o funciones `Min`/`Max`) ya no requieren duplicar código para `int`, `float64` y `string` ni perder seguridad de tipos con `any`. Los genéricos en Go mantienen verificación estática en compilación.",
        "theory": "Desde Go 1.18 (ampliado con el paquete `\"cmp\"` en Go 1.21), una función o `struct` puede declarar **parámetros de tipo** entre corchetes `[T Restriccion]`:\n- `any`: acepta cualquier tipo (útil para contenedores como `type Pila[T any] struct { items []T }`).\n- `comparable`: acepta tipos que soportan `==` y `!=` (imprescindible para claves de mapas o búsquedas como `Contiene[T comparable]`).\n- `cmp.Ordered`: restricción de la biblioteca estándar para tipos ordenables con `<`, `<=`, `>`, `>=` (`int`, `float64`, `string`, etc.).\n- **Restricciones personalizadas con `~`**: `type Numerico interface { ~int | ~float64 }`. El operador tilde `~` permite incluir también tipos definidos por el usuario cuyo tipo subyacente sea `int` o `float64` (como `type Edad int`).\n\nComo regla práctica: usa **interfaces** cuando diferentes tipos comparten *comportamiento* (métodos); usa **genéricos** cuando el algoritmo o contenedor es idéntico para distintos *tipos de datos* sin perder tipado fuerte.",
        "comparison": "- **`[T any]` vs `[T comparable]`**: si intentas comparar `a == b` dentro de una función `[T any]`, el compilador falla porque no todos los tipos (como `[]int`) son comparables; usa `[T comparable]`.\n- **`int | float64` vs `~int | ~float64`**: sin `~`, un tipo propio `type Puntos int` queda rechazado por la restricción.\n- **Error común**: abusar de genéricos cuando una interfaz simple (`io.Reader`, `fmt.Stringer`) resuelve el problema con menos complejidad.",
        "instructions": "Escribir funciones y tipos parametrizados por tipo (`[T any]`, `[T comparable]`, `[T cmp.Ordered]`), crear restricciones propias con unión de tipos (`~int | ~float64`) y saber cuándo elegir genéricos frente a interfaces.",
        "initialCode": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n)\n\n// Implementa Menor[T cmp.Ordered](a, b T) T\n\nfunc main() {\n\tfmt.Printf(\"Int=%d | Str=%s\\n\", Menor(14, 9), Menor(\"go\", \"c\"))\n}",
        "expectedOutput": "Int=9 | Str=c",
        "examples": [
          {
            "id": "go-u6-l1-example-1",
            "title": "Función genérica con `cmp.Ordered` y restricción con `~`",
            "explanation": "Ejemplo ejecutable: Función genérica con `cmp.Ordered` y restricción con `~`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n)\n\ntype Numero interface {\n\t~int | ~float64\n}\n\nfunc SumarSlice[T Numero](s []T) T {\n\tvar total T\n\tfor _, v := range s {\n\t\ttotal += v\n\t}\n\treturn total\n}\n\nfunc Mayor[T cmp.Ordered](a, b T) T {\n\tif a > b {\n\t\treturn a\n\t}\n\treturn b\n}\n\nfunc main() {\n\ttype Puntos int\n\tfmt.Println(\"Suma:\", SumarSlice([]Puntos{10, 20, 15}))\n\tfmt.Println(\"Mayor:\", Mayor(\"alpha\", \"zeta\"))\n}",
            "expectedOutput": "Suma: 45\nMayor: zeta"
          },
          {
            "id": "go-u6-l1-example-2",
            "title": "Tipo genérico `Caja[T any]` y filtro con `[T any]`",
            "explanation": "Ejemplo ejecutable: Tipo genérico `Caja[T any]` y filtro con `[T any]`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\ntype Pila[T any] struct {\n\titems []T\n}\n\nfunc (p *Pila[T]) Push(v T) {\n\tp.items = append(p.items, v)\n}\n\nfunc (p *Pila[T]) Pop() (T, bool) {\n\tvar cero T\n\tif len(p.items) == 0 {\n\t\treturn cero, false\n\t}\n\tultimo := p.items[len(p.items)-1]\n\tp.items = p.items[:len(p.items)-1]\n\treturn ultimo, true\n}\n\nfunc main() {\n\tp := Pila[string]{}\n\tp.Push(\"uno\")\n\tp.Push(\"dos\")\n\tval, ok := p.Pop()\n\tfmt.Printf(\"Pop=%s (%t) | Restantes=%d\\n\", val, ok, len(p.items))\n}",
            "expectedOutput": "Pop=dos (true) | Restantes=1"
          }
        ],
        "exercises": [
          {
            "id": "go-u6-l1-ex1",
            "title": "— Función genérica `Menor` con `cmp.Ordered`",
            "prompt": "Implementa `Menor[T cmp.Ordered](a, b T) T` que devuelva el menor de dos valores. En `main`, pruébala con `(14, 9)` y `(\"go\", \"c\")` imprimiendo `Int=9 | Str=c`.",
            "hint": "`if a < b { return a }; return b`.",
            "initialCode": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n)\n\n// Implementa Menor[T cmp.Ordered](a, b T) T\n\nfunc main() {\n\tfmt.Printf(\"Int=%d | Str=%s\\n\", Menor(14, 9), Menor(\"go\", \"c\"))\n}",
            "expectedOutput": "Int=9 | Str=c",
            "referenceSolution": "package main\nimport(\"cmp\";\"fmt\")\nfunc Menor[T cmp.Ordered](a,b T)T{if a<b{return a};return b}\nfunc main(){fmt.Printf(\"Int=%d | Str=%s\\n\",Menor(14,9),Menor(\"go\",\"c\"))}",
            "mustContain": [],
            "mustNotContain": []
          },
          {
            "id": "go-u6-l1-ex2",
            "title": "— Filtro genérico `Filtrar[T any]`",
            "prompt": "Implementa `Filtrar[T any](items []T, pred func(T) bool) []T` que devuelva un nuevo slice con los elementos que cumplan `pred`. En `main`, filtra los pares de `[]int{1, 2, 3, 4, 5, 6}` e imprime `Pares: [2 4 6]`.",
            "hint": "Crea `var res []T`, recorre `items` y cuando `pred(v)` sea `true` haz `res = append(res, v)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa Filtrar[T any](items []T, pred func(T) bool) []T\n\nfunc main() {\n\tnums := []int{1, 2, 3, 4, 5, 6}\n\tpares := Filtrar(nums, func(n int) bool { return n%2 == 0 })\n\tfmt.Printf(\"Pares: %v\\n\", pares)\n}",
            "expectedOutput": "Pares: [2 4 6]",
            "referenceSolution": "package main\nimport \"fmt\"\nfunc Filtrar[T any](items []T,pred func(T)bool)[]T{out:=make([]T,0);for _,v:=range items{if pred(v){out=append(out,v)}};return out}\nfunc main(){pares:=Filtrar([]int{1,2,3,4,5,6},func(n int)bool{return n%2==0});fmt.Printf(\"Pares: %v\\n\",pares)}",
            "mustContain": [],
            "mustNotContain": []
          },
          {
            "id": "go-u6-l1-ex3",
            "title": "— Reparar restricción `any` en comparación `==` y tilde `~`",
            "prompt": "El siguiente código no compila porque `ContarIguales` usa `[T any]` pero compara `v == objetivo`. Cambia la restricción a `comparable` para imprimir `Coincidencias: 3`.",
            "hint": "Sustituye `[T any]` por `[T comparable]`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc ContarIguales[T any](lista []T, objetivo T) int {\n\tcuenta := 0\n\tfor _, v := range lista {\n\t\tif v == objetivo {\n\t\t\tcuenta++\n\t\t}\n\t}\n\treturn cuenta\n}\n\nfunc main() {\n\ttags := []string{\"go\", \"api\", \"go\", \"db\", \"go\"}\n\tfmt.Printf(\"Coincidencias: %d\\n\", ContarIguales(tags, \"go\"))\n}",
            "expectedOutput": "Coincidencias: 3",
            "referenceSolution": "package main\nimport \"fmt\"\nfunc ContarIguales[T comparable](items []T,obj T)int{n:=0;for _,v:=range items{if v==obj{n++}};return n}\nfunc main(){fmt.Printf(\"Coincidencias: %d\\n\",ContarIguales([]int{2,1,2,2},2))}",
            "mustContain": [],
            "mustNotContain": []
          },
          {
            "id": "go-u6-l1-ex4",
            "title": "— Par clave-valor genérico `Par[K comparable, V any]` y mapa inverso",
            "prompt": "Define `type Par[K comparable, V any] struct { Clave K; Valor V }` y una función `ClavesDe[K cmp.Ordered, V any](m map[K]V) []K` que extraiga y ordene las claves con `slices.Sort`. En `main`, instancia `p := Par[string, int]{Clave: \"ok\", Valor: 200}` y ordena `map[string]int{\"b\": 2, \"a\": 1}` para imprimir `Par=ok:200 | Claves=[a b]`.",
            "hint": "En `ClavesDe`, crea `claves := make([]K, 0, len(m))`, recórrelo con `for k := range m` y llama `slices.Sort(claves)`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n)\n\n// Define Par[K comparable, V any] y ClavesDe[K cmp.Ordered, V any]\n\nfunc main() {\n\tp := Par[string, int]{Clave: \"ok\", Valor: 200}\n\tclaves := ClavesDe(map[string]int{\"b\": 2, \"a\": 1})\n\tfmt.Printf(\"Par=%s:%d | Claves=%v\\n\", p.Clave, p.Valor, claves)\n}",
            "expectedOutput": "Par=ok:200 | Claves=[a b]",
            "referenceSolution": "package main\nimport(\"cmp\";\"fmt\";\"slices\")\ntype Par[K comparable,V any]struct{Clave K;Valor V}\nfunc ClavesDe[K cmp.Ordered,V any](m map[K]V)[]K{k:=make([]K,0,len(m));for key:=range m{k=append(k,key)};slices.Sort(k);return k}\nfunc main(){p:=Par[string,int]{Clave:\"ok\",Valor:200};fmt.Printf(\"Par=%s:%d | Claves=%v\\n\",p.Clave,p.Valor,ClavesDe(map[string]int{\"b\":2,\"a\":1}))}",
            "mustContain": [],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Lectura y escritura de archivos en workspace temporal (`os`, `bufio.Scanner`, `filepath`)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Scripts de automatización, generadores de reportes y herramientas CLI necesitan guardar resultados en disco o procesar bitácoras línea a línea sin agotar la RAM. En Go, usar `filepath.Join` garantiza portabilidad entre Windows, Linux y macOS sin concatenar barras manualmente.",
        "theory": "Para archivos pequeños que caben cómodamente en memoria, el paquete `\"os\"` ofrece dos funciones directas:\n- `os.WriteFile(ruta, []byte(contenido), 0o644)`: crea o sobrescribe el archivo con los permisos indicados (`0o644`).\n- `datos, err := os.ReadFile(ruta)`: lee todo el contenido a `[]byte`.\n\nSi necesitas crear subdirectorios relativos primero, usa `os.MkdirAll(dir, 0o755)` y construye siempre la ruta con `filepath.Join(\"carpeta\", \"archivo.txt\")` (del paquete `\"path/filepath\"`). En nuestro entorno de ejecución, todas las rutas deben ser **relativas** dentro del directorio temporal de trabajo.\n\nCuando el archivo puede ser grande y prefieres leerlo **línea por línea** en flujo (*streaming*):\n1. Abre con `f, err := os.Open(ruta)` y verifica `if err != nil`.\n2. Registra inmediatamente `defer f.Close()` para asegurar el cierre del descriptor.\n3. Crea `sc := bufio.NewScanner(f)`, itera con `for sc.Scan() { linea := sc.Text() ... }` y verifica al final `if err := sc.Err(); err != nil`.",
        "comparison": "- **`os.ReadFile` vs `bufio.Scanner`**: `ReadFile` carga todo el archivo de golpe en RAM; `bufio.Scanner` procesa línea a línea con un búfer acotado.\n- **Error común**: construir rutas concatenando `\"dir/\" + nombre` en lugar de usar `filepath.Join(\"dir\", nombre)`.\n- **Error común**: olvidar verificar `sc.Err()` después del bucle `for sc.Scan()`, ocultando errores de lectura de disco.",
        "instructions": "Leer y escribir archivos mediante `os.WriteFile` y `os.ReadFile`, procesar archivos grandes línea por línea con `os.Open` + `bufio.Scanner` cerrándolos con `defer f.Close()`, y construir rutas portables relativas al workspace temporal usando `path/filepath`.",
        "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\truta := \"saludo.txt\"\n\t// Escribe con os.WriteFile y lee con os.ReadFile\n}",
        "expectedOutput": "Contenido: Go 1.23 listo",
        "examples": [
          {
            "id": "go-u6-l2-example-1",
            "title": "`filepath.Join`, `os.MkdirAll`, `os.WriteFile` y `os.ReadFile` en ruta relativa",
            "explanation": "Ejemplo ejecutable: `filepath.Join`, `os.MkdirAll`, `os.WriteFile` y `os.ReadFile` en ruta relativa. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\nfunc main() {\n\tdir := \"reportes\"\n\tif err := os.MkdirAll(dir, 0o755); err != nil {\n\t\tfmt.Println(\"Error mkdir:\", err)\n\t\treturn\n\t}\n\truta := filepath.Join(dir, \"estado.txt\")\n\tif err := os.WriteFile(ruta, []byte(\"servicio=ok\\npuerto=8080\\n\"), 0o644); err != nil {\n\t\tfmt.Println(\"Error write:\", err)\n\t\treturn\n\t}\n\tcontenido, err := os.ReadFile(ruta)\n\tif err != nil {\n\t\tfmt.Println(\"Error read:\", err)\n\t\treturn\n\t}\n\tfmt.Print(string(contenido))\n}",
            "expectedOutput": "servicio=ok\npuerto=8080"
          },
          {
            "id": "go-u6-l2-example-2",
            "title": "Lectura línea a línea con `os.Open`, `defer f.Close()` y `bufio.Scanner`",
            "explanation": "Ejemplo ejecutable: Lectura línea a línea con `os.Open`, `defer f.Close()` y `bufio.Scanner`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\truta := \"eventos.log\"\n\t_ = os.WriteFile(ruta, []byte(\"INFO inicio\\nWARN latencia\\nINFO fin\\n\"), 0o644)\n\n\tf, err := os.Open(ruta)\n\tif err != nil {\n\t\tfmt.Println(\"Error open:\", err)\n\t\treturn\n\t}\n\tdefer f.Close()\n\n\tlineas := 0\n\tsc := bufio.NewScanner(f)\n\tfor sc.Scan() {\n\t\tlineas++\n\t}\n\tif err := sc.Err(); err != nil {\n\t\tfmt.Println(\"Error scanner:\", err)\n\t\treturn\n\t}\n\tfmt.Println(\"Lineas leidas:\", lineas)\n}",
            "expectedOutput": "Lineas leidas: 3"
          }
        ],
        "exercises": [
          {
            "id": "go-u6-l2-ex1",
            "title": "— Guardar y leer nota en archivo relativo",
            "prompt": "Escribe `\"Go 1.23 listo\"` en `\"saludo.txt\"` usando `os.WriteFile`, léelo con `os.ReadFile` e imprime `Contenido: Go 1.23 listo`.",
            "hint": "`if err := os.WriteFile(ruta, []byte(\"Go 1.23 listo\"), 0o644); err != nil { return }`, luego `b, err := os.ReadFile(ruta)` y `fmt.Printf(\"Contenido: %s\\n\", string(b))`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\truta := \"saludo.txt\"\n\t// Escribe con os.WriteFile y lee con os.ReadFile\n}",
            "expectedOutput": "Contenido: Go 1.23 listo",
            "referenceSolution": "package main\nimport(\"fmt\";\"os\")\nfunc main(){if err:=os.WriteFile(\"saludo.txt\",[]byte(\"Go 1.23 listo\"),0o644);err!=nil{panic(err)};b,err:=os.ReadFile(\"saludo.txt\");if err!=nil{panic(err)};fmt.Printf(\"Contenido: %s\\n\",b)}",
            "mustContain": [
              "os.WriteFile(",
              "os.ReadFile(",
              "0o644"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u6-l2-ex2",
            "title": "— Contar líneas no vacías con `bufio.Scanner`",
            "prompt": "Escribe `\"alfa\\n\\nbeta\\ngamma\\n\"` en `\"items.txt\"`, ábrelo con `os.Open`, registra `defer f.Close()` y usa `bufio.Scanner` para contar cuántas líneas no están vacías (`strings.TrimSpace(sc.Text()) != \"\"`). Imprime `No vacias: 3`.",
            "hint": "Recorre `for sc.Scan()` incrementando el contador si `strings.TrimSpace(sc.Text()) != \"\"`, y comprueba `sc.Err()` al final.",
            "initialCode": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"os\"\n\t\"strings\"\n)\n\nfunc main() {\n\truta := \"items.txt\"\n\tif err := os.WriteFile(ruta, []byte(\"alfa\\n\\nbeta\\ngamma\\n\"), 0o644); err != nil {\n\t\treturn\n\t}\n\t// Abre con os.Open, usa defer f.Close() y bufio.NewScanner\n}",
            "expectedOutput": "No vacias: 3",
            "referenceSolution": "package main\nimport(\"bufio\";\"fmt\";\"os\";\"strings\")\nfunc main(){ruta:=\"items.txt\";os.WriteFile(ruta,[]byte(\"alfa\\n\\nbeta\\ngamma\\n\"),0600);f,err:=os.Open(ruta);if err!=nil{panic(err)};defer f.Close();sc:=bufio.NewScanner(f);n:=0;for sc.Scan(){if strings.TrimSpace(sc.Text())!=\"\"{n++}};if err:=sc.Err();err!=nil{panic(err)};fmt.Printf(\"No vacias: %d\\n\",n)}",
            "mustContain": [
              "os.Open(ruta)",
              "defer f.Close()",
              "bufio.NewScanner(",
              "sc.Err()"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u6-l2-ex3",
            "title": "— Reparar ruta portable y directorio faltante",
            "prompt": "El código siguiente falla al escribir porque la carpeta `\"salida\"` no existe y concatena la ruta manualmente. Corrígelo usando `os.MkdirAll` y `filepath.Join(\"salida\", \"metrica.txt\")` para imprimir `Guardado=true | Dato=ok`.",
            "hint": "Importa `\"path/filepath\"`, llama `os.MkdirAll(\"salida\", 0o755)` y usa `ruta := filepath.Join(\"salida\", \"metrica.txt\")`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\truta := \"salida/metrica.txt\"\n\terr := os.WriteFile(ruta, []byte(\"ok\"), 0o644)\n\tif err != nil {\n\t\tfmt.Println(\"Guardado=false | Dato=error\")\n\t\treturn\n\t}\n\tb, _ := os.ReadFile(ruta)\n\tfmt.Printf(\"Guardado=true | Dato=%s\\n\", string(b))\n}",
            "expectedOutput": "Guardado=true | Dato=ok",
            "referenceSolution": "package main\nimport(\"fmt\";\"os\";\"path/filepath\")\nfunc main(){os.MkdirAll(\"salida\",0o755);ruta:=filepath.Join(\"salida\",\"metrica.txt\");err:=os.WriteFile(ruta,[]byte(\"ok\"),0o644);if err!=nil{fmt.Println(\"Guardado=false | Dato=error\");return};b,_:=os.ReadFile(ruta);fmt.Printf(\"Guardado=true | Dato=%s\\n\",b)}",
            "mustContain": [
              "os.MkdirAll(",
              "filepath.Join("
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u6-l2-ex4",
            "title": "— Filtrador de bitácora a archivo de salida",
            "prompt": "En el directorio `\"tmp_logs\"` (creado con `os.MkdirAll`), escribe `\"app.log\"` con `\"INFO arranque\\nERROR disco\\nINFO ok\\nERROR red\\n\"`. Implementa `filtrarErrores(origen, destino string) (int, error)` que lea `origen` con `bufio.Scanner`, acumule las líneas que empiecen por `\"ERROR\"` en un `strings.Builder`, las escriba en `destino` (`\"errores.log\"`) y devuelva cuántas encontró. Imprime `Errores=2 | Destino=ERROR disco|ERROR red`.",
            "hint": "Dentro de `for sc.Scan()`, si `strings.HasPrefix(linea, \"ERROR\")`, incrementa `cont++` y escribe `linea + \"\\n\"` en `strings.Builder`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n\t\"strings\"\n)\n\n// Implementa filtrarErrores(origen, destino string) (int, error)\n\nfunc main() {\n\t_ = os.MkdirAll(\"tmp_logs\", 0o755)\n\torigen := filepath.Join(\"tmp_logs\", \"app.log\")\n\tdestino := filepath.Join(\"tmp_logs\", \"errores.log\")\n\t_ = os.WriteFile(origen, []byte(\"INFO arranque\\nERROR disco\\nINFO ok\\nERROR red\\n\"), 0o644)\n\n\tn, err := filtrarErrores(origen, destino)\n\tif err != nil {\n\t\tfmt.Println(\"Fallo:\", err)\n\t\treturn\n\t}\n\tb, _ := os.ReadFile(destino)\n\tlimpio := strings.ReplaceAll(strings.TrimSpace(string(b)), \"\\n\", \"|\")\n\tfmt.Printf(\"Errores=%d | Destino=%s\\n\", n, limpio)\n}",
            "expectedOutput": "Errores=2 | Destino=ERROR disco|ERROR red",
            "referenceSolution": "package main\nimport(\"bufio\";\"fmt\";\"os\";\"strings\")\nfunc filtrarErrores(origen,destino string)(int,error){f,err:=os.Open(origen);if err!=nil{return 0,err};defer f.Close();sc:=bufio.NewScanner(f);var b strings.Builder;n:=0;for sc.Scan(){line:=sc.Text();if strings.HasPrefix(line,\"ERROR\"){b.WriteString(line);b.WriteByte('\\n');n++}};if err:=sc.Err();err!=nil{return 0,err};if err:=os.WriteFile(destino,[]byte(strings.TrimSuffix(b.String(),\"\\n\")),0600);err!=nil{return 0,err};return n,nil}\nfunc main(){os.MkdirAll(\"tmp_logs\",0755);origen:=\"tmp_logs/app.log\";destino:=\"tmp_logs/errores.log\";os.WriteFile(origen,[]byte(\"INFO arranque\\nERROR disco\\nINFO ok\\nERROR red\\n\"),0600);n,err:=filtrarErrores(origen,destino);if err!=nil{panic(err)};b,_:=os.ReadFile(destino);fmt.Printf(\"Errores=%d | Destino=%s\\n\",n,strings.ReplaceAll(string(b),\"\\n\",\"|\"))}",
            "mustContain": [
              "os.Open(origen)",
              "defer f.Close()",
              "bufio.NewScanner(",
              "strings.HasPrefix(",
              "os.WriteFile(destino"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Serialización JSON (`encoding/json` con struct tags) y expresiones regulares (`regexp`)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 40,
      "content": {
        "context": "Las APIs REST y archivos de configuración modernos hablan JSON, mientras que validar identificadores, códigos de versión o extraer campos de texto requiere expresiones regulares. En Go, ambos paquetes forman parte de la biblioteca estándar sin necesitar librerías externas.",
        "theory": "El paquete `\"encoding/json\"` transforma valores de Go a `[]byte` JSON con `json.Marshal(v)` y los decodifica con `json.Unmarshal(data, &destino)`. Dos reglas son fundamentales:\n1. **Solo los campos exportados (mayúscula inicial)** son visibles para `encoding/json`. Un campo en minúscula se ignora silenciosamente al serializar y deserializar.\n2. **Struct tags**: permiten personalizar el nombre JSON en *snake_case* o *camelCase* y omitir campos vacíos con `omitempty`:\n```go\ntype UsuarioJSON struct {\n\tID     int    `json:\"id\"`\n\tNombre string `json:\"nombre\"`\n\tNota   string `json:\"nota,omitempty\"`\n}\n```\n\nPor su parte, el paquete `\"regexp\"` compila patrones mediante `re := regexp.MustCompile(\"...\")` (idealmente una sola vez a nivel de paquete o fuera de bucles). Luego puedes comprobar coincidencias con `re.MatchString(s)`, encontrar todas las ocurrencias con `re.FindAllString(s, -1)` o extraer grupos de captura con `re.FindStringSubmatch(s)`.",
        "comparison": "- **`json.Marshal` vs `json.Unmarshal`**: `Marshal` recibe valor o puntero y devuelve `([]byte, error)`; `Unmarshal` exige un **puntero** `&destino` para poder rellenar la variable.\n- **Error común**: poner un campo de `struct` con minúscula inicial (como `nombre string \\`json:\"nombre\"\\``), provocando que el JSON resultante salga `{}` vacío.\n- **Error común**: llamar `regexp.MustCompile` dentro de un bucle de miles de iteraciones en vez de compilar la expresión una única vez.",
        "instructions": "Serializar y deserializar estructuras Go a formato JSON usando `encoding/json` (`json.Marshal` y `json.Unmarshal`) con *struct tags*, y validar o extraer patrones de texto mediante expresiones regulares precompiladas (`regexp.MustCompile`).",
        "initialCode": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\n// Define PerfilJSON con struct tags\n\nfunc main() {\n\tp := PerfilJSON{Usuario: \"ada\", Activo: true}\n\traw, err := json.Marshal(p)\n\tif err != nil {\n\t\treturn\n\t}\n\tfmt.Println(string(raw))\n}",
        "expectedOutput": "{\"usuario\":\"ada\",\"activo\":true}",
        "examples": [
          {
            "id": "go-u6-l3-example-1",
            "title": "Ida y vuelta JSON con `struct tags` y `omitempty`",
            "explanation": "Ejemplo ejecutable: Ida y vuelta JSON con `struct tags` y `omitempty`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype ProductoJSON struct {\n\tSKU    string  `json:\"sku\"`\n\tPrecio float64 `json:\"precio\"`\n\tNota   string  `json:\"nota,omitempty\"`\n}\n\nfunc main() {\n\tp := ProductoJSON{SKU: \"GO-01\", Precio: 29.5}\n\traw, err := json.Marshal(p)\n\tif err != nil {\n\t\tfmt.Println(\"Error:\", err)\n\t\treturn\n\t}\n\tfmt.Println(\"JSON:\", string(raw))\n\n\tvar leido ProductoJSON\n\t_ = json.Unmarshal([]byte(`{\"sku\":\"GO-02\",\"precio\":15,\"nota\":\"oferta\"}`), &leido)\n\tfmt.Printf(\"Leido: %s %.1f %s\\n\", leido.SKU, leido.Precio, leido.Nota)\n}",
            "expectedOutput": "JSON: {\"sku\":\"GO-01\",\"precio\":29.5}\nLeido: GO-02 15.0 oferta"
          },
          {
            "id": "go-u6-l3-example-2",
            "title": "Validación y extracción de grupos con `regexp`",
            "explanation": "Ejemplo ejecutable: Validación y extracción de grupos con `regexp`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"regexp\"\n)\n\nvar reVersion = regexp.MustCompile(`^v(\\d+)\\.(\\d+)$`)\n\nfunc main() {\n\tm := reVersion.FindStringSubmatch(\"v1.23\")\n\tif len(m) == 3 {\n\t\tfmt.Printf(\"Valido=%t | Mayor=%s | Menor=%s\\n\", reVersion.MatchString(\"v1.23\"), m[1], m[2])\n\t}\n\tfmt.Println(\"Invalido:\", reVersion.MatchString(\"1.23\"))\n}",
            "expectedOutput": "Valido=true | Mayor=1 | Menor=23\nInvalido: false"
          }
        ],
        "exercises": [
          {
            "id": "go-u6-l3-ex1",
            "title": "— Serializar `struct` con *tags* y `omitempty`",
            "prompt": "Define `type PerfilJSON struct` con `Usuario string` (`json:\"usuario\"`), `Activo bool` (`json:\"activo\"`) y `Bio string` (`json:\"bio,omitempty\"`). Serializa `PerfilJSON{Usuario: \"ada\", Activo: true}` e imprime `{\"usuario\":\"ada\",\"activo\":true}`.",
            "hint": "Asegúrate de que `Usuario`, `Activo` y `Bio` comiencen con mayúscula y usa backticks `` `json:\"...\"` ``.",
            "initialCode": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\n// Define PerfilJSON con struct tags\n\nfunc main() {\n\tp := PerfilJSON{Usuario: \"ada\", Activo: true}\n\traw, err := json.Marshal(p)\n\tif err != nil {\n\t\treturn\n\t}\n\tfmt.Println(string(raw))\n}",
            "expectedOutput": "{\"usuario\":\"ada\",\"activo\":true}",
            "referenceSolution": "package main\nimport(\"encoding/json\";\"fmt\")\ntype PerfilJSON struct { Usuario string `json:\"usuario\"`; Activo bool `json:\"activo\"`; Bio string `json:\"bio,omitempty\"` }\nfunc main(){b,err:=json.Marshal(PerfilJSON{Usuario:\"ada\",Activo:true});if err!=nil{panic(err)};fmt.Println(string(b))}",
            "mustContain": [
              "json:\"usuario\"",
              "json:\"activo\"",
              "json:\"bio,omitempty\"",
              "json.Marshal("
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u6-l3-ex2",
            "title": "— Validar códigos con `regexp.MustCompile`",
            "prompt": "Compila el patrón ``^[A-Z]{2}-\\d{3}$`` para validar códigos. Comprueba `\"GO-101\"` (`true`) y `\"go-12\"` (`false`), y además extrae todos los números de `\"id:42 lote:9\"` con `regexp.MustCompile(`\\d+`).FindAllString(..., -1)`. Imprime `C1=true | C2=false | Nums=[42 9]`.",
            "hint": "`reCod := regexp.MustCompile(\"^[A-Z]{2}-\\\\d{3}$\")` y `reNum := regexp.MustCompile(\"\\\\d+\")`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"regexp\"\n)\n\nfunc main() {\n\t// Compila ambos patrones y muestra los resultados\n}",
            "expectedOutput": "C1=true | C2=false | Nums=[42 9]",
            "referenceSolution": "package main\nimport(\"fmt\";\"regexp\")\nfunc main(){pat:=regexp.MustCompile(`^[A-Z]{2}-\\d{3}$`);nums:=regexp.MustCompile(`\\d+`);fmt.Printf(\"C1=%t | C2=%t | Nums=%v\\n\",pat.MatchString(\"GO-101\"),pat.MatchString(\"go-12\"),nums.FindAllString(\"id:42 lote:9\",-1))}",
            "mustContain": [
              "regexp.MustCompile(",
              "MatchString(",
              "FindAllString("
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u6-l3-ex3",
            "title": "— Reparar campos no exportados y puntero faltante en `json.Unmarshal`",
            "prompt": "Este programa imprime `nombre= total=0` porque los campos del `struct` están en minúscula y falta `&` en `json.Unmarshal`. Corrígelo exportando `Nombre` y `Total` con sus *tags* JSON y pasando `&pedido` para imprimir `nombre=Teclado total=2`.",
            "hint": "Cambia `nombre` -> `Nombre`, `total` -> `Total` y pasa `&p` a `json.Unmarshal`.",
            "initialCode": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Pedido struct {\n\tnombre string `json:\"nombre\"`\n\ttotal  int    `json:\"total\"`\n}\n\nfunc main() {\n\traw := []byte(`{\"nombre\":\"Teclado\",\"total\":2}`)\n\tvar p Pedido\n\t_ = json.Unmarshal(raw, p)\n\tfmt.Printf(\"nombre=%s total=%d\\n\", p.nombre, p.total)\n}",
            "expectedOutput": "nombre=Teclado total=2",
            "referenceSolution": "package main\nimport(\"encoding/json\";\"fmt\")\ntype Pedido struct { Nombre string `json:\"nombre\"`; Total  int `json:\"total\"` }\nfunc main(){raw:=[]byte(`{\"nombre\":\"Teclado\",\"total\":2}`);var p Pedido;if err:=json.Unmarshal(raw, &p);err!=nil{panic(err)};fmt.Printf(\"nombre=%s total=%d\\n\",p.Nombre,p.Total)}",
            "mustContain": [
              "Nombre string",
              "Total  int",
              "json.Unmarshal(raw, &p)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u6-l3-ex4",
            "title": "— Decodificador JSON con extracción por `regexp`",
            "prompt": "Decodifica `[]byte(`{\"codigo\":\"USR-409\",\"rol\":\"editor\"}`)` en `CuentaJSON{Codigo string; Rol string}` (con tags `codigo` y `rol`). Usa `regexp.MustCompile(`^USR-(\\d+)$`)` para extraer el número `\"409\"` de `c.Codigo`. Si coincide, imprime `Rol=editor | Num=409`.",
            "hint": "`sub := re.FindStringSubmatch(c.Codigo)`; si `len(sub) == 2`, `sub[1]` contiene `\"409\"`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"regexp\"\n)\n\n// Define CuentaJSON\n\nfunc main() {\n\traw := []byte(`{\"codigo\":\"USR-409\",\"rol\":\"editor\"}`)\n\t// Decodifica con json.Unmarshal y extrae el número con regexp\n}",
            "expectedOutput": "Rol=editor | Num=409",
            "referenceSolution": "package main\nimport(\"encoding/json\";\"fmt\";\"regexp\")\ntype CuentaJSON struct { Codigo string `json:\"codigo\"`; Rol string `json:\"rol\"` }\nfunc main(){var c CuentaJSON;if err:=json.Unmarshal([]byte(`{\"codigo\":\"USR-409\",\"rol\":\"editor\"}`),&c);err!=nil{panic(err)};re:=regexp.MustCompile(`^USR-(\\d+)$`);m:=re.FindStringSubmatch(c.Codigo);if len(m)>1{fmt.Printf(\"Rol=%s | Num=%s\\n\",c.Rol,m[1])}}",
            "mustContain": [
              "json.Unmarshal(",
              "regexp.MustCompile(",
              "FindStringSubmatch("
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "— Pipeline JSON + validación con `regexp`",
    "description": "Examen formativo: — Pipeline JSON + validación con `regexp`. Consolida conceptos de Go y resuelve retos ejecutables.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "go-u6-q1",
        "prompt": "¿Qué restricción estándar debes usar en `func Contiene[T ...](s []T, x T) bool` para poder comparar `v == x`?",
        "codeSnippet": null,
        "options": [
          "any",
          "comparable",
          "string",
          "error"
        ],
        "correctIndex": 0,
        "explanation": "`any` no garantiza que los valores soporten `==` y `!=`; solo `comparable` (o restricciones derivadas de tipos comparables) permite usar el operador `==`."
      },
      {
        "id": "go-u6-q2",
        "prompt": "¿Qué logra el símbolo `~` en `type Entero interface { ~int }`?",
        "codeSnippet": null,
        "options": [
          "Hace que el parámetro sea opcional al llamar la función.",
          "Convierte automáticamente `float64` a `int`.",
          "Permite aceptar tanto `int` como tipos definidos cuyo tipo subyacente sea `int` (por ejemplo `type Edad int`).",
          "Indica que la restricción solo acepta punteros `*int`."
        ],
        "correctIndex": 0,
        "explanation": "El operador `~T` expresa la aproximación de tipo subyacente, habilitando tipos propios definidos sobre `T`."
      },
      {
        "id": "go-u6-q3",
        "prompt": "¿Por qué conviene usar `bufio.Scanner` tras `os.Open` frente a `os.ReadFile` en archivos grandes?",
        "codeSnippet": null,
        "options": [
          "Porque `bufio.Scanner` procesa el archivo por líneas de forma incremental sin cargar todo su contenido en memoria de golpe.",
          "Porque `os.ReadFile` solo lee archivos binarios y falla con texto UTF-8.",
          "Porque `bufio.Scanner` cierra automáticamente el archivo sin necesidad de `defer f.Close()`.",
          "Porque `os.ReadFile` requiere conexión de red."
        ],
        "correctIndex": 0,
        "explanation": "`os.ReadFile` lee todo el archivo en un único `[]byte`; `bufio.Scanner` avanza línea a línea con consumo acotado de memoria (siempre acompañando `os.Open` con `defer f.Close()` y comprobando `sc.Err()`)."
      },
      {
        "id": "go-u6-q4",
        "prompt": "¿Por qué `json.Marshal(Persona{nombre: \"Ana\"})` devuelve `{}` si `nombre` comienza con minúscula?",
        "codeSnippet": null,
        "options": [
          "Porque `json.Marshal` solo serializa números enteros.",
          "Porque falta llamar a `json.Register`.",
          "Porque las cadenas deben ir en tipo `[]rune`.",
          "Porque `encoding/json` únicamente puede inspeccionar campos exportados (con inicial mayúscula)."
        ],
        "correctIndex": 0,
        "explanation": "El paquete `encoding/json` usa reflexión desde otro paquete estándar, por lo que los campos no exportados quedan inaccesibles y son ignorados."
      },
      {
        "id": "go-u6-q5",
        "prompt": "Dado `re := regexp.MustCompile(\"ID:(\\\\d+)\")`, ¿qué devuelve `re.FindStringSubmatch(\"ID:77\")`?",
        "codeSnippet": null,
        "options": [
          "[]string{\"77\"}",
          "[]string{\"ID:77\", \"77\"}` (en índice `0` la coincidencia completa y en `1` el primer grupo).",
          "\"77\"` como cadena simple.",
          "true` como booleano."
        ],
        "correctIndex": 0,
        "explanation": "`FindStringSubmatch` devuelve un slice donde el elemento `0` es la coincidencia total y cada elemento siguiente corresponde a un grupo entre paréntesis `(...)`."
      }
    ],
    "practicalTasks": [
      {
        "id": "go-u6-p1",
        "title": "— Registro genérico de métricas en archivo temporal",
        "prompt": "Implementa `MaximoSlice[T cmp.Ordered](s []T) (T, bool)` que devuelva el máximo de `s` (o cero y `false` si está vacío). En `main`, crea la carpeta `\"u6_out\"` con `os.MkdirAll`, escribe `\"resumen.txt\"` usando `filepath.Join` con dos líneas (`max_int=40` y `max_str=zulu` calculados con `MaximoSlice`), léelo con `os.Open` + `bufio.Scanner` e imprime cada línea.",
        "hint": "Escribe `fmt.Sprintf(\"max_int=%d\\nmax_str=%s\\n\", mInt, mStr)` con `os.WriteFile`, luego abre `ruta` con `os.Open`, registra `defer f.Close()` e imprime cada `sc.Text()`.",
        "initialCode": "package main\n\nimport (\n\t\"bufio\"\n\t\"cmp\"\n\t\"fmt\"\n\t\"os\"\n\t\"path/filepath\"\n)\n\n// Implementa MaximoSlice[T cmp.Ordered](s []T) (T, bool)\n\nfunc main() {\n\t_ = os.MkdirAll(\"u6_out\", 0o755)\n\truta := filepath.Join(\"u6_out\", \"resumen.txt\")\n\tmInt, _ := MaximoSlice([]int{12, 40, 7})\n\tmStr, _ := MaximoSlice([]string{\"alfa\", \"zulu\", \"beta\"})\n\t// Escribe en ruta con os.WriteFile y lee línea a línea con bufio.Scanner\n\t_ = mInt\n\t_ = mStr\n}",
        "expectedOutput": "max_int=40\nmax_str=zulu",
        "referenceSolution": "package main\nimport(\"bufio\";\"cmp\";\"fmt\";\"os\";\"path/filepath\")\nfunc MaximoSlice[T cmp.Ordered](s []T)(T,bool){var zero T;if len(s)==0{return zero,false};m:=s[0];for _,v:=range s[1:]{if v>m{m=v}};return m,true}\nfunc main(){os.MkdirAll(\"u6_out\",0755);a,_:=MaximoSlice([]int{10,40,25});b,_:=MaximoSlice([]string{\"alpha\",\"zulu\",\"beta\"});path:=filepath.Join(\"u6_out\",\"resumen.txt\");os.WriteFile(path,[]byte(fmt.Sprintf(\"max_int=%d\\nmax_str=%s\\n\",a,b)),0600);f,err:=os.Open(path);if err!=nil{panic(err)};defer f.Close();sc:=bufio.NewScanner(f);for sc.Scan(){fmt.Println(sc.Text())};if err:=sc.Err();err!=nil{panic(err)}}",
        "mustContain": [
          "cmp.Ordered",
          "filepath.Join(",
          "os.WriteFile(",
          "bufio.NewScanner("
        ],
        "mustNotContain": []
      },
      {
        "id": "go-u6-p2",
        "title": "— Pipeline JSON + validación con `regexp`",
        "prompt": "Define `ItemDTO` con `Codigo string` (`json:\"codigo\"`), `Cantidad int` (`json:\"cantidad\"`) y `Etiqueta string` (`json:\"etiqueta,omitempty\"`). Decodifica `[]byte(`{\"codigo\":\"SKU-88\",\"cantidad\":3}`)`, valida `c.Codigo` contra `^SKU-\\d{2}$` con `regexp`, asigna `Etiqueta = \"valido\"` si coincide y vuelve a serializar con `json.Marshal` imprimiendo el JSON final.",
        "hint": "Usa `var dto ItemDTO`, `json.Unmarshal(raw, &dto)`, verifica `re.MatchString(dto.Codigo)` y luego `out, _ := json.Marshal(dto)`.",
        "initialCode": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"regexp\"\n)\n\n// Define ItemDTO con struct tags\n\nfunc main() {\n\traw := []byte(`{\"codigo\":\"SKU-88\",\"cantidad\":3}`)\n\t// Unmarshal, valida con regexp, asigna Etiqueta=\"valido\" y Marshal\n}",
        "expectedOutput": "{\"codigo\":\"SKU-88\",\"cantidad\":3,\"etiqueta\":\"valido\"}",
        "referenceSolution": "package main\nimport(\"encoding/json\";\"fmt\";\"regexp\")\ntype ItemDTO struct { Codigo string `json:\"codigo\"`; Cantidad int `json:\"cantidad\"`; Etiqueta string `json:\"etiqueta,omitempty\"` }\nfunc main(){raw:=[]byte(`{\"codigo\":\"SKU-88\",\"cantidad\":3}`);var c ItemDTO;if err:=json.Unmarshal(raw,&c);err!=nil{panic(err)};re:=regexp.MustCompile(`^SKU-(\\d{2})$`);if re.MatchString(c.Codigo){c.Etiqueta=\"valido\"};b,err:=json.Marshal(c);if err!=nil{panic(err)};fmt.Println(string(b))}",
        "mustContain": [
          "json.Unmarshal(",
          "regexp.MustCompile(",
          "MatchString(",
          "json.Marshal("
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
