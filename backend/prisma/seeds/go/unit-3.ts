import type { SectionSeed } from '../types';

export const unit3 = {
  "concept": {
    "slug": "colecciones-en-go",
    "title": "Colecciones y manejo eficiente de datos",
    "description": "Colecciones y manejo eficiente de datos. Avanza desde fundamentos hasta dominar Go idiomático y determinista.",
    "orderIndex": 3
  },
  "lessons": [
    {
      "title": "Arreglos fijos vs `slices` dinámicos (`len`, `cap`, `append`, `make`)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 30,
      "content": {
        "context": "Casi todas las listas en Go se modelan con *slices* porque crecen bajo demanda sin copiar toda la estructura en cada paso. Comprender cómo un *slice* apunta a una ventana de un arreglo subyacente evita bugs silenciosos donde modificar un sub-slice altera inesperadamente la lista original.",
        "theory": "Un **arreglo** `[3]int` tiene longitud fija que forma parte de su tipo (`[3]int` y `[4]int` son tipos incompatibles) y al pasarse a una función se copia completo por valor. Por eso en Go casi siempre usamos **slices** (`[]int`), que son descriptores ligeros de tres campos: un puntero a un arreglo subyacente, su longitud (`len(s)`) y su capacidad disponible hasta el final del arreglo (`cap(s)`).\n\nPuedes crear un *slice* con literal `[]int{1, 2, 3}`, cortando un arreglo o slice existente (`s[1:3]`), o reservando memoria previa con `make([]int, len, cap)`. Para añadir elementos se usa `s = append(s, valor)`. Si `len(s) < cap(s)`, `append` escribe en la siguiente ranura libre del arreglo subyacente; si alcanza la capacidad, asigna un nuevo arreglo más grande y copia los elementos.\n\nAquí aparece la **trampa del arreglo subyacente compartido**: si creas `sub := base[0:2]` sobre un slice de capacidad `4` y llamas `sub = append(sub, 99)`, como `cap(sub)` todavía es `4`, `append` sobrescribe el índice `2` de `base` en lugar de reservar memoria nueva. Para evitarlo en cortes parciales, usa la expresión de tres índices `base[0:2:2]` que limita `cap` al largo del corte.",
        "comparison": "- **Slice `nil` vs slice vacío**: `var s []int` tiene `len == 0` y `s == nil`; `s := []int{}` tiene `len == 0` y `s != nil`, pero ambos aceptan `append` sin error.\n- **Error común**: llamar `append(s, x)` sin reasignar el resultado (`s = append(s, x)`), descartando el nuevo descriptor si cambió la longitud o capacidad.\n- **Error común**: modificar un sub-slice `s[1:3]` esperando que sea una copia independiente de `s`.",
        "instructions": "Diferenciar arreglos de longitud fija `[N]T` frente a *slices* dinámicos `[]T`, inspeccionar `len` y `cap`, reservar capacidad con `make` y evitar la trampa del arreglo subyacente compartido al usar `append` sobre sub-slices.",
        "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcola := make([]string, 0, 3)\n\t// Agrega los tres textos con append e imprime el resumen\n}",
        "expectedOutput": "len=3 cap=3 items=[uno dos tres]",
        "examples": [
          {
            "id": "go-u3-l1-example-1",
            "title": "Evolución de `len` y `cap` con `make` y `append`",
            "explanation": "Ejemplo ejecutable: Evolución de `len` y `cap` con `make` y `append`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tdatos := make([]int, 0, 2)\n\tfmt.Printf(\"Inicio: len=%d cap=%d\\n\", len(datos), cap(datos))\n\tdatos = append(datos, 10, 20)\n\tfmt.Printf(\"Lleno:  len=%d cap=%d\\n\", len(datos), cap(datos))\n\tdatos = append(datos, 30)\n\tfmt.Printf(\"Crece:  len=%d cap=%d datos=%v\\n\", len(datos), cap(datos), datos)\n}",
            "expectedOutput": "Inicio: len=0 cap=2\nLleno:  len=2 cap=2\nCrece:  len=3 cap=4 datos=[10 20 30]"
          },
          {
            "id": "go-u3-l1-example-2",
            "title": "Trampa del sub-slice compartido vs corte con 3 índices `a[low:high:max]`",
            "explanation": "Ejemplo ejecutable: Trampa del sub-slice compartido vs corte con 3 índices `a[low:high:max]`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tbase := []int{1, 2, 3, 4}\n\tcompartido := base[0:2]\n\tcompartido = append(compartido, 99)\n\tfmt.Println(\"Base tras compartido:\", base)\n\n\taislado := base[0:2:2]\n\taislado = append(aislado, 77)\n\tfmt.Println(\"Base tras aislado:\", base)\n\tfmt.Println(\"Aislado:\", aislado)\n}",
            "expectedOutput": "Base tras compartido: [1 2 99 4]\nBase tras aislado: [1 2 99 4]\nAislado: [1 2 77]"
          }
        ],
        "exercises": [
          {
            "id": "go-u3-l1-ex1",
            "title": "— Construcción dinámica con `make` y `append`",
            "prompt": "Crea un slice `cola := make([]string, 0, 3)` y añade `\"uno\"`, `\"dos\"` y `\"tres\"` usando `append`. Imprime `len=3 cap=3 items=[uno dos tres]`.",
            "hint": "Haz `cola = append(cola, \"uno\", \"dos\", \"tres\")` y usa `fmt.Printf(\"len=%d cap=%d items=%v\\n\", len(cola), cap(cola), cola)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcola := make([]string, 0, 3)\n\t// Agrega los tres textos con append e imprime el resumen\n}",
            "expectedOutput": "len=3 cap=3 items=[uno dos tres]",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n cola := make([]string, 0, 3)\n cola = append(cola, \"uno\", \"dos\", \"tres\")\n fmt.Printf(\"len=%d cap=%d items=%v\\n\", len(cola), cap(cola), cola)\n}\n",
            "mustContain": [],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l1-ex2",
            "title": "— Comparar paso por valor en arreglo vs slice",
            "prompt": "Define `modificarArreglo(a [3]int)` y `modificarSlice(s []int)` que pongan `99` en el índice `0`. Desde `main`, llama ambas sobre `arr := [3]int{1, 2, 3}` y `sl := []int{1, 2, 3}` e imprime `Arr=[1 2 3] | Slice=[99 2 3]`.",
            "hint": "En `modificarSlice` asigna `s[0] = 99` y llama `modificarSlice(sl)` en `main`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc modificarArreglo(a [3]int) {\n\ta[0] = 99\n}\n\n// Define modificarSlice(s []int)\n\nfunc main() {\n\tarr := [3]int{1, 2, 3}\n\tsl := []int{1, 2, 3}\n\tmodificarArreglo(arr)\n\t// Llama a modificarSlice(sl) e imprime ambos\n}",
            "expectedOutput": "Arr=[1 2 3] | Slice=[99 2 3]",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc modificarArreglo(a [3]int) { a[0] = 99 }\nfunc modificarSlice(s []int) { s[0] = 99 }\n\nfunc main() {\n arr := [3]int{1, 2, 3}\n sl := []int{1, 2, 3}\n modificarArreglo(arr)\n modificarSlice(sl)\n fmt.Printf(\"Arr=%v | Slice=%v\\n\", arr, sl)\n}\n",
            "mustContain": [],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l1-ex3",
            "title": "— Reparar reasignación de `append` y fuga en sub-slice",
            "prompt": "El código siguiente pierde el valor agregado a `final` y además altera `origen` cuando extiende `prefijo`. Corrígelo usando `origen[:2:2]` y reasignando `append` para imprimir `Origen=[10 20 30 40] | Prefijo=[10 20 99]`.",
            "hint": "Cambia `origen[:2]` por `origen[:2:2]` y asigna el retorno: `prefijo = append(prefijo, 99)`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\torigen := []int{10, 20, 30, 40}\n\tprefijo := origen[:2]\n\tappend(prefijo, 99)\n\tfmt.Printf(\"Origen=%v | Prefijo=%v\\n\", origen, prefijo)\n}",
            "expectedOutput": "Origen=[10 20 30 40] | Prefijo=[10 20 99]",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n origen := []int{10, 20, 30, 40}\n prefijo := origen[:2:2]\n prefijo = append(prefijo, 99)\n fmt.Printf(\"Origen=%v | Prefijo=%v\\n\", origen, prefijo)\n}\n",
            "mustContain": [],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l1-ex4",
            "title": "— Ventana de últimos elementos con rebanado",
            "prompt": "Implementa `ultimosN(datos []int, n int) []int`: si `n >= len(datos)` devuelve todos los elementos; si `n <= 0` devuelve un slice vacío `[]int{}`; en caso contrario devuelve `datos[len(datos)-n:]`. Prueba con `[]int{5, 10, 15, 20, 25}` y `n = 2` imprimiendo `Ventana: [20 25]`.",
            "hint": "Comprueba primero `if n <= 0 { return []int{} }` y `if n >= len(datos) { return datos }`, luego `return datos[len(datos)-n:]`.\n\n---",
            "initialCode": "package main\n\nimport \"fmt\"\n\n// Implementa ultimosN(datos []int, n int) []int\n\nfunc main() {\n\tserie := []int{5, 10, 15, 20, 25}\n\tfmt.Printf(\"Ventana: %v\\n\", ultimosN(serie, 2))\n}",
            "expectedOutput": "Ventana: [20 25]",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc ultimosN(datos []int, n int) []int {\n if n <= 0 { return []int{} }\n if n >= len(datos) { return datos }\n return datos[len(datos)-n:]\n}\n\nfunc main() {\n serie := []int{5, 10, 15, 20, 25}\n fmt.Printf(\"Ventana: %v\\n\", ultimosN(serie, 2))\n}\n",
            "mustContain": [
              "func ultimosN",
              "len(datos)-n"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Operaciones seguras con `copy` y paquete estándar `slices`",
      "type": "EXERCISE_GUIDED",
      "xpReward": 30,
      "content": {
        "context": "Antes de Go 1.21 cada proyecto reescribía funciones auxiliares para clonar, buscar u ordenar listas. Hoy el paquete `slices` ofrece operaciones genéricas optimizadas que evitan errores de índices y eliminan dependencias de arreglos compartidos.",
        "theory": "La función incorporada `copy(dst, src)` copia hasta `min(len(dst), len(src))` elementos desde `src` hacia `dst` y devuelve el número de elementos copiados. Es fundamental recordar que `dst` **debe tener longitud suficiente** asignada previamente con `make([]T, len(src))`; si `len(dst) == 0`, `copy` copiará `0` elementos aunque `cap(dst)` sea mayor.\n\nDesde Go 1.21, el paquete estándar `\"slices\"` simplifica las tareas más habituales:\n- `slices.Clone(s)`: crea una copia nueva totalmente desacoplada del arreglo subyacente original.\n- `slices.Sort(s)`: ordena el *slice* en sitio en orden ascendente (para tipos ordenables como `int`, `float64`, `string`).\n- `slices.Contains(s, valor)` y `slices.Index(s, valor)`: buscan presencia o posición exacta.\n- `slices.Equal(a, b)`: compara elemento a elemento si dos slices tienen el mismo contenido y longitud.\n- `slices.Delete(s, i, j)`: elimina el rango `[i, j)` devolviendo el nuevo slice actualizado.",
        "comparison": "- **`copy(dst, src)` vs `slices.Clone(src)`**: `copy` requiere crear `dst` con `len` exacto antes y permite copiar subrangos; `slices.Clone` reserva y copia todo en una línea.\n- **Error común**: usar `make([]int, 0, len(src))` como destino de `copy(dst, src)`, lo que copia `0` elementos porque `len(dst)` es `0`.\n- **Error común**: olvidar reasignar `s = slices.Delete(s, i, i+1)` tras eliminar un elemento.",
        "instructions": "Duplicar *slices* de forma independiente usando `copy` y `slices.Clone`, y ordenar, buscar, comparar o eliminar elementos de forma segura con el paquete estándar `slices` (Go 1.21+).",
        "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tcodigos := []int{404, 200, 500, 201}\n\t// Ordena codigos y verifica si contiene 200\n}",
        "expectedOutput": "Orden=[200 201 404 500] | Tiene200=true",
        "examples": [
          {
            "id": "go-u3-l2-example-1",
            "title": "Clonación segura con `copy` vs `slices.Clone`",
            "explanation": "Ejemplo ejecutable: Clonación segura con `copy` vs `slices.Clone`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\toriginal := []int{30, 10, 20}\n\tcopiaA := make([]int, len(original))\n\tcopy(copiaA, original)\n\tcopiaB := slices.Clone(original)\n\n\tslices.Sort(copiaB)\n\tcopiaA[0] = 99\n\n\tfmt.Println(\"Original:\", original)\n\tfmt.Println(\"CopiaA:  \", copiaA)\n\tfmt.Println(\"CopiaB:  \", copiaB)\n}",
            "expectedOutput": "Original: [30 10 20]\nCopiaA:   [99 10 20]\nCopiaB:   [10 20 30]"
          },
          {
            "id": "go-u3-l2-example-2",
            "title": "Búsqueda, comparación y borrado con `slices`",
            "explanation": "Ejemplo ejecutable: Búsqueda, comparación y borrado con `slices`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tetiquetas := []string{\"auth\", \"cache\", \"logs\"}\n\ttieneCache := slices.Contains(etiquetas, \"cache\")\n\tpos := slices.Index(etiquetas, \"cache\")\n\tetiquetas = slices.Delete(etiquetas, pos, pos+1)\n\tesperado := []string{\"auth\", \"logs\"}\n\n\tfmt.Printf(\"Contiene=%t | Iguales=%t | Final=%v\\n\", tieneCache, slices.Equal(etiquetas, esperado), etiquetas)\n}",
            "expectedOutput": "Contiene=true | Iguales=true | Final=[auth logs]"
          }
        ],
        "exercises": [
          {
            "id": "go-u3-l2-ex1",
            "title": "— Ordenar y buscar en slice de enteros",
            "prompt": "Dado `codigos := []int{404, 200, 500, 201}`, ordénalo con `slices.Sort`, verifica si contiene `200` con `slices.Contains` e imprime `Orden=[200 201 404 500] | Tiene200=true`.",
            "hint": "Llama `slices.Sort(codigos)` y guarda `tiene := slices.Contains(codigos, 200)`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tcodigos := []int{404, 200, 500, 201}\n\t// Ordena codigos y verifica si contiene 200\n}",
            "expectedOutput": "Orden=[200 201 404 500] | Tiene200=true",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"slices\"\n)\n\nfunc main() {\n codigos := []int{404, 200, 500, 201}\n slices.Sort(codigos)\n tiene := slices.Contains(codigos, 200)\n fmt.Printf(\"Orden=%v | Tiene200=%t\\n\", codigos, tiene)\n}\n",
            "mustContain": [
              "slices.Sort(codigos)",
              "slices.Contains(codigos, 200)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l2-ex2",
            "title": "— Copia independiente con `slices.Clone`",
            "prompt": "Dado `tiempos := []int{45, 12, 30}`, crea `ordenados := slices.Clone(tiempos)` y ordénalo con `slices.Sort`. Imprime `Original=[45 12 30] | Ordenados=[12 30 45]`.",
            "hint": "`ordenados := slices.Clone(tiempos)` y `slices.Sort(ordenados)`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\ttiempos := []int{45, 12, 30}\n\t// Clona en ordenados y ordena sin mutar tiempos\n}",
            "expectedOutput": "Original=[45 12 30] | Ordenados=[12 30 45]",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"slices\"\n)\n\nfunc main() {\n tiempos := []int{45, 12, 30}\n ordenados := slices.Clone(tiempos)\n slices.Sort(ordenados)\n fmt.Printf(\"Original=%v | Ordenados=%v\\n\", tiempos, ordenados)\n}\n",
            "mustContain": [
              "slices.Clone(tiempos)",
              "slices.Sort("
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l2-ex3",
            "title": "— Reparar `copy` con longitud cero",
            "prompt": "Este programa copia `0` elementos porque `copia` tiene `len=0` y olvida reasignar `slices.Delete`. Corrígelo para duplicar `nombres` y eliminar `\"beta\"` de `copia`, imprimiendo `Orig=[alfa beta gamma] | Copia=[alfa gamma]`.",
            "hint": "Usa `make([]string, len(nombres))` y asigna `copia = slices.Delete(copia, 1, 2)`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tnombres := []string{\"alfa\", \"beta\", \"gamma\"}\n\tcopia := make([]string, 0, len(nombres))\n\tcopy(copia, nombres)\n\tslices.Delete(copia, 1, 2)\n\tfmt.Printf(\"Orig=%v | Copia=%v\\n\", nombres, copia)\n}",
            "expectedOutput": "Orig=[alfa beta gamma] | Copia=[alfa gamma]",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"slices\"\n)\n\nfunc main() {\n nombres := []string{\"alfa\", \"beta\", \"gamma\"}\n copia := make([]string, len(nombres))\n copy(copia, nombres)\n copia = slices.Delete(copia, 1, 2)\n fmt.Printf(\"Orig=%v | Copia=%v\\n\", nombres, copia)\n}\n",
            "mustContain": [],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l2-ex4",
            "title": "— Eliminador seguro por valor con `slices.Index` y `slices.Equal`",
            "prompt": "Implementa `quitarValor(lista []string, objetivo string) []string` que clone `lista`, busque `objetivo` con `slices.Index` y, si `idx >= 0`, lo elimine con `slices.Delete`. En `main`, elimina `\"temp\"` de `[]string{\"api\", \"temp\", \"db\"}` y verifica con `slices.Equal` frente a `[]string{\"api\", \"db\"}`. Imprime `Resultado=[api db] | Coincide=true`.",
            "hint": "`res := slices.Clone(lista); if idx := slices.Index(res, objetivo); idx >= 0 { res = slices.Delete(res, idx, idx+1) }; return res`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\n// Implementa quitarValor(lista []string, objetivo string) []string\n\nfunc main() {\n\tbase := []string{\"api\", \"temp\", \"db\"}\n\tlimpio := quitarValor(base, \"temp\")\n\tcoincide := slices.Equal(limpio, []string{\"api\", \"db\"})\n\tfmt.Printf(\"Resultado=%v | Coincide=%t\\n\", limpio, coincide)\n}",
            "expectedOutput": "Resultado=[api db] | Coincide=true",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"slices\"\n)\n\nfunc quitarValor(lista []string, objetivo string) []string {\n res := slices.Clone(lista)\n if idx := slices.Index(res, objetivo); idx >= 0 { res = slices.Delete(res, idx, idx+1) }\n return res\n}\n\nfunc main() {\n base := []string{\"api\", \"temp\", \"db\"}\n limpio := quitarValor(base, \"temp\")\n coincide := slices.Equal(limpio, []string{\"api\", \"db\"})\n fmt.Printf(\"Resultado=%v | Coincide=%t\\n\", limpio, coincide)\n}\n",
            "mustContain": [
              "slices.Clone",
              "slices.Index",
              "slices.Delete",
              "slices.Equal"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Mapas (`map[K]V`), idioma *comma ok*, `delete` e iteración determinista",
      "type": "EXERCISE_GUIDED",
      "xpReward": 35,
      "content": {
        "context": "Los mapas indexan configuraciones, contadores de frecuencia o cachés en tiempo `O(1)`. Sin embargo, Go aleatoriza intencionalmente el orden de iteración de `range mapa` en cada ejecución; ordenar las claves antes de imprimir o serializar es obligatorio para pruebas y reportes reproducibles.",
        "theory": "Un mapa se declara como `map[TipoClave]TipoValor`. Atención crítica: un mapa sin inicializar (`var m map[string]int`) es `nil`. Puedes **leer** de un mapa `nil` (devuelve el valor cero), pero **escribir** en un mapa `nil` provoca un `panic` inmediato en tiempo de ejecución. Siempre inicializa antes de insertar usando literal (`m := map[string]int{\"go\": 1}`) o `make(map[string]int)`.\n\nCuando consultas `valor := m[clave]`, si la clave no existe Go devuelve el valor cero del tipo (`0` para `int`, `\"\"` para `string`). Para saber si la clave realmente estaba presente usa el idioma **comma ok**: `valor, ok := m[clave]`. Para borrar una entrada usa `delete(m, clave)` (es seguro incluso si la clave no existe).\n\nComo Go **randomiza el orden de iteración** de los mapas para evitar que dependas de un orden interno, siempre que necesites imprimir o procesar un mapa en orden determinista debes extraer sus claves a un slice, ordenarlas con `slices.Sort(claves)` e iterar sobre ese slice ordenado.",
        "comparison": "- **Lectura simple `m[k]` vs `v, ok := m[k]`**: si `m[\"saldo\"] == 0`, `m[\"saldo\"]` devuelve `0` tanto si existe con valor `0` como si no existe; solo `ok` distingue ambos casos.\n- **Error común**: escribir `m[\"clave\"] = 1` sobre un `var m map[string]int` sin `make` o literal (`panic: assignment to entry in nil map`).\n- **Error común**: iterar `for k, v := range m` directamente cuando la salida debe tener orden fijo.",
        "instructions": "Crear e inicializar mapas `map[K]V`, distinguir claves ausentes de valores cero mediante el idioma *comma ok* (`v, ok`), eliminar entradas con `delete` y garantizar salidas 100 % deterministas ordenando las claves con `slices.Sort` antes de iterar.",
        "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tnotas := map[string]int{\"ana\": 95, \"luis\": 0}\n\t// Consulta \"luis\" y \"eva\" con comma ok\n}",
        "expectedOutput": "luis=0 (ok=true) | eva=0 (ok=false)",
        "examples": [
          {
            "id": "go-u3-l3-example-1",
            "title": "`make`, idioma",
            "explanation": "Ejemplo ejecutable: `make`, idioma. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tstock := make(map[string]int)\n\tstock[\"teclado\"] = 0\n\tstock[\"raton\"] = 5\n\n\tif cant, ok := stock[\"teclado\"]; ok {\n\t\tfmt.Printf(\"Teclado presente con stock=%d\\n\", cant)\n\t}\n\tif _, ok := stock[\"monitor\"]; !ok {\n\t\tfmt.Println(\"Monitor no registrado\")\n\t}\n\tdelete(stock, \"raton\")\n\tfmt.Println(\"Total entradas:\", len(stock))\n}",
            "expectedOutput": "Teclado presente con stock=0\nMonitor no registrado\nTotal entradas: 1"
          },
          {
            "id": "go-u3-l3-example-2",
            "title": "Iteración determinista ordenando claves con `slices.Sort`",
            "explanation": "Ejemplo ejecutable: Iteración determinista ordenando claves con `slices.Sort`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tpuertos := map[string]int{\n\t\t\"postgres\": 5432,\n\t\t\"api\":      8080,\n\t\t\"redis\":    6379,\n\t}\n\n\tclaves := make([]string, 0, len(puertos))\n\tfor k := range puertos {\n\t\tclaves = append(claves, k)\n\t}\n\tslices.Sort(claves)\n\n\tfor _, k := range claves {\n\t\tfmt.Printf(\"%s=%d\\n\", k, puertos[k])\n\t}\n}",
            "expectedOutput": "api=8080\npostgres=5432\nredis=6379"
          }
        ],
        "exercises": [
          {
            "id": "go-u3-l3-ex1",
            "title": "— Consulta segura con *comma ok",
            "prompt": "Dado `notas := map[string]int{\"ana\": 95, \"luis\": 0}`, consulta `\"luis\"` y `\"eva\"` usando `v, ok`. Imprime `luis=0 (ok=true) | eva=0 (ok=false)`.",
            "hint": "`vLuis, okLuis := notas[\"luis\"]` y `vEva, okEva := notas[\"eva\"]`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tnotas := map[string]int{\"ana\": 95, \"luis\": 0}\n\t// Consulta \"luis\" y \"eva\" con comma ok\n}",
            "expectedOutput": "luis=0 (ok=true) | eva=0 (ok=false)",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n notas := map[string]int{\"ana\": 95, \"luis\": 0}\n vLuis, okLuis := notas[\"luis\"]\n vEva, okEva := notas[\"eva\"]\n fmt.Printf(\"luis=%d (ok=%t) | eva=%d (ok=%t)\\n\", vLuis, okLuis, vEva, okEva)\n}\n",
            "mustContain": [],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l3-ex2",
            "title": "— Conteo de frecuencias e impresión ordenada",
            "prompt": "Dada `lista := []string{\"go\", \"rust\", \"go\", \"sql\", \"go\", \"rust\"}`, cuenta ocurrencias en un mapa, ordena las claves alfabéticamente con `slices.Sort` e imprime `go:3 rust:2 sql:1` en una línea o una entrada por línea (`go:3`, `rust:2`, `sql:1`). Imprime exactamente una entrada por línea.",
            "hint": "Primero `for _, item := range lista { conteo[item]++ }`; luego arma `claves`, ordena con `slices.Sort(claves)` y recorre `claves`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tlista := []string{\"go\", \"rust\", \"go\", \"sql\", \"go\", \"rust\"}\n\tconteo := make(map[string]int)\n\t// Cuenta frecuencias, extrae y ordena claves con slices.Sort e imprime k:v\n}",
            "expectedOutput": "go:3\nrust:2\nsql:1",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"slices\"\n)\n\nfunc main() {\n lista := []string{\"go\", \"rust\", \"go\", \"sql\", \"go\", \"rust\"}\n conteo := make(map[string]int)\n for _, item := range lista { conteo[item]++ }\n claves := make([]string, 0, len(conteo))\n for k := range conteo { claves = append(claves, k) }\n slices.Sort(claves)\n for _, k := range claves { fmt.Printf(\"%s:%d\\n\", k, conteo[k]) }\n}\n",
            "mustContain": [
              "slices.Sort(",
              "conteo[",
              "for _, k := range"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l3-ex3",
            "title": "— Reparar escritura en mapa `nil` y orden aleatorio",
            "prompt": "El código siguiente entra en *panic* por escribir en un mapa `nil` y además itera directamente sin ordenar claves. Corrígelo usando `make`, agrega `\"beta\": 2` y `\"alfa\": 1`, elimina `\"temp\"` si existiera e imprime en orden alfabético `alfa=1` y `beta=2`.",
            "hint": "Cambia `var config map[string]int` por `config := make(map[string]int)` y llama `slices.Sort(claves)`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tvar config map[string]int\n\tconfig[\"beta\"] = 2\n\tconfig[\"alfa\"] = 1\n\tconfig[\"temp\"] = 99\n\tdelete(config, \"temp\")\n\n\tclaves := []string{}\n\tfor k := range config {\n\t\tclaves = append(claves, k)\n\t}\n\t_ = slices.Sort[[]string, string]\n\tfor _, k := range claves {\n\t\tfmt.Printf(\"%s=%d\\n\", k, config[k])\n\t}\n}",
            "expectedOutput": "alfa=1\nbeta=2",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"slices\"\n)\n\nfunc main() {\n config := make(map[string]int)\n config[\"beta\"] = 2\n config[\"alfa\"] = 1\n config[\"temp\"] = 99\n delete(config, \"temp\")\n claves := make([]string, 0, len(config))\n for k := range config { claves = append(claves, k) }\n slices.Sort(claves)\n for _, k := range claves { fmt.Printf(\"%s=%d\\n\", k, config[k]) }\n}\n",
            "mustContain": [],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l3-ex4",
            "title": "— Inventario determinista con altas, bajas y consulta",
            "prompt": "Parte de `inv := map[string]int{\"cpu\": 4, \"ram\": 8, \"disco\": 2}`. Suma `2` a `\"ram\"`, borra `\"disco\"` con `delete` y verifica si `\"gpu\"` existe (como no existe, imprímelo aparte). Imprime primero las claves restantes ordenadas (`cpu:4`, `ram:10`) y luego `gpu disponible: false`.",
            "hint": "Haz `inv[\"ram\"] += 2`, `delete(inv, \"disco\")`, ordena las claves de `inv` con `slices.Sort` y finalmente comprueba `_, ok := inv[\"gpu\"]`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tinv := map[string]int{\"cpu\": 4, \"ram\": 8, \"disco\": 2}\n\t// Actualiza ram, elimina disco, ordena claves e imprime\n}",
            "expectedOutput": "cpu:4\nram:10\ngpu disponible: false",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"slices\"\n)\n\nfunc main() {\n inv := map[string]int{\"cpu\": 4, \"ram\": 8, \"disco\": 2}\n inv[\"ram\"] += 2\n delete(inv, \"disco\")\n claves := make([]string, 0, len(inv))\n for k := range inv { claves = append(claves, k) }\n slices.Sort(claves)\n for _, k := range claves { fmt.Printf(\"%s:%d\\n\", k, inv[k]) }\n _, ok := inv[\"gpu\"]\n fmt.Printf(\"gpu disponible: %t\\n\", ok)\n}\n",
            "mustContain": [],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "`rune` vs `byte` en cadenas UTF-8 y `strings.Builder`",
      "type": "EXERCISE_GUIDED",
      "xpReward": 35,
      "content": {
        "context": "El texto del mundo real incluye tildes, eñes y símbolos que ocupan 2, 3 o 4 bytes en UTF-8. Al mismo tiempo, construir respuestas largas concatenando `s += ...` dentro de un bucle genera múltiples copias en memoria `O(n²)`; `strings.Builder` reduce eso a `O(n)`.",
        "theory": "En Go, un `string` es internamente un *slice* de bytes de solo lectura (`[]byte`) codificado en UTF-8. Por eso:\n- `len(s)` devuelve el número de **bytes** (por ejemplo `\"Año\"` mide `4` bytes porque `'ñ'` usa `2` bytes).\n- `s[i]` accede al **byte** en la posición `i`, lo que puede partir un carácter multibyte.\n- `utf8.RuneCountInString(s)` (del paquete `\"unicode/utf8\"`) cuenta las **runas** Unicode reales (`3` en `\"Año\"`), y `[]rune(s)` convierte el texto en un slice indexable por carácter lógico.\n\nComo cada concatenación `texto = texto + trozo` reserva un nuevo búfer en memoria y copia toda la cadena acumulada, dentro de bucles debes usar **`strings.Builder`**: creas `var sb strings.Builder`, escribes fragmentos con `sb.WriteString(...)` o `sb.WriteRune(...)` (o `sb.Grow(n)` para preasignar bytes) y obtienes el resultado final una sola vez llamando `sb.String()`.",
        "comparison": "- **`len(s)` vs `utf8.RuneCountInString(s)`**: idénticos solo en ASCII puro; distintos en cuanto aparecen tildes (`á`, `ñ`) o emojis.\n- **`+=` en bucle vs `strings.Builder`**: `+=` crea copias cuadráticas en memoria; `strings.Builder` usa un búfer interno creciente amortizado `O(1)`.\n- **Error común**: usar `s[:3]` esperando cortar 3 letras visibles cuando el texto tiene tildes y terminar cortando la mitad de un carácter UTF-8.",
        "instructions": "Distinguir longitud en bytes (`len(s)`) frente a cantidad de caracteres Unicode (`utf8.RuneCountInString`), indexar/recorrer runas con seguridad mediante `[]rune(s)` y concatenar cadenas eficientemente con `strings.Builder`.",
        "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"unicode/utf8\"\n)\n\nfunc main() {\n\tciudad := \"Málaga\"\n\t// Imprime bytes y runas usando len y utf8.RuneCountInString\n}",
        "expectedOutput": "Málaga -> bytes=7 runas=6",
        "examples": [
          {
            "id": "go-u3-l4-example-1",
            "title": "Comparación entre bytes (`len`), runas (`utf8.RuneCountInString`) y `[]rune`",
            "explanation": "Ejemplo ejecutable: Comparación entre bytes (`len`), runas (`utf8.RuneCountInString`) y `[]rune`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"unicode/utf8\"\n)\n\nfunc main() {\n\tpalabra := \"Diseño\"\n\trunas := []rune(palabra)\n\tfmt.Printf(\"Bytes=%d | Runas=%d | Ultima=%c\\n\", len(palabra), utf8.RuneCountInString(palabra), runas[len(runas)-1])\n}",
            "expectedOutput": "Bytes=7 | Runas=6 | Ultima=o"
          },
          {
            "id": "go-u3-l4-example-2",
            "title": "Construcción eficiente de CSV en memoria con `strings.Builder`",
            "explanation": "Ejemplo ejecutable: Construcción eficiente de CSV en memoria con `strings.Builder`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tetiquetas := []string{\"go\", \"utf8\", \"builder\"}\n\tvar sb strings.Builder\n\tfor i, tag := range etiquetas {\n\t\tif i > 0 {\n\t\t\tsb.WriteByte(',')\n\t\t}\n\t\tsb.WriteString(tag)\n\t}\n\tfmt.Println(\"CSV:\", sb.String())\n}",
            "expectedOutput": "CSV: go,utf8,builder"
          }
        ],
        "exercises": [
          {
            "id": "go-u3-l4-ex1",
            "title": "— Medir bytes frente a runas UTF-8",
            "prompt": "Dada `ciudad := \"Málaga\"`, imprime sus bytes y su conteo real de runas en formato `Málaga -> bytes=7 runas=6`.",
            "hint": "`fmt.Printf(\"%s -> bytes=%d runas=%d\\n\", ciudad, len(ciudad), utf8.RuneCountInString(ciudad))`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"unicode/utf8\"\n)\n\nfunc main() {\n\tciudad := \"Málaga\"\n\t// Imprime bytes y runas usando len y utf8.RuneCountInString\n}",
            "expectedOutput": "Málaga -> bytes=7 runas=6",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"unicode/utf8\"\n)\n\nfunc main() {\n ciudad := \"Málaga\"\n fmt.Printf(\"%s -> bytes=%d runas=%d\\n\", ciudad, len(ciudad), utf8.RuneCountInString(ciudad))\n}\n",
            "mustContain": [
              "len(ciudad)",
              "utf8.RuneCountInString(ciudad)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l4-ex2",
            "title": "— Unir elementos con `strings.Builder`",
            "prompt": "Dado `pasos := []string{\"compilar\", \"probar\", \"desplegar\"}`, constrúyelos separados por `\" -> \"` usando `strings.Builder` e imprime `Flujo: compilar -> probar -> desplegar`.",
            "hint": "En el bucle `for i, p := range pasos`, si `i > 0` escribe `sb.WriteString(\" -> \")`, y luego `sb.WriteString(p)`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tpasos := []string{\"compilar\", \"probar\", \"desplegar\"}\n\tvar sb strings.Builder\n\t// Construye el flujo en sb\n\tfmt.Println(\"Flujo:\", sb.String())\n}",
            "expectedOutput": "Flujo: compilar -> probar -> desplegar",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"strings\"\n)\n\nfunc main() {\n pasos := []string{\"compilar\", \"probar\", \"desplegar\"}\n var sb strings.Builder\n for i, p := range pasos {\n  if i > 0 { sb.WriteString(\" -> \") }\n  sb.WriteString(p)\n }\n fmt.Println(\"Flujo:\", sb.String())\n}\n",
            "mustContain": [
              "strings.Builder",
              "sb.WriteString(",
              "sb.String()"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l4-ex3",
            "title": "— Reparar recorte corrupto de UTF-8",
            "prompt": "El siguiente código corta `\"Niño\"` usando bytes (`[:3]`), rompiendo la `'ñ'` en UTF-8. Corrígelo convirtiendo a `[]rune` antes de recortar las primeras 3 runas para imprimir `Recorte: Niñ`.",
            "hint": "Haz `runas := []rune(texto)` y `recorte := string(runas[:3])`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttexto := \"Niño\"\n\trecorte := texto[:3]\n\tfmt.Printf(\"Recorte: %s\\n\", recorte)\n}",
            "expectedOutput": "Recorte: Niñ",
            "referenceSolution": "package main\n\nimport \"fmt\"\n\nfunc main() {\n texto := \"Niño\"\n runas := []rune(texto)\n recorte := string(runas[:3])\n fmt.Printf(\"Recorte: %s\\n\", recorte)\n}\n",
            "mustContain": [],
            "mustNotContain": []
          },
          {
            "id": "go-u3-l4-ex4",
            "title": "— Inversor Unicode seguro con `[]rune` y `strings.Builder`",
            "prompt": "Implementa `invertirUTF8(s string) string` convirtiendo `s` a `[]rune`, recorriéndolo desde el último índice hasta `0` y escribiendo cada runa con `sb.WriteRune`. Prueba con `\"Café\"` e imprime `Invertido: éfaC`.",
            "hint": "`runas := []rune(s)`, `for i := len(runas) - 1; i >= 0; i-- { sb.WriteRune(runas[i]) }` y `return sb.String()`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\n// Implementa invertirUTF8(s string) string\n\nfunc main() {\n\tfmt.Printf(\"Invertido: %s\\n\", invertirUTF8(\"Café\"))\n}",
            "expectedOutput": "Invertido: éfaC",
            "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"strings\"\n)\n\nfunc invertirUTF8(s string) string {\n runas := []rune(s)\n var sb strings.Builder\n for i := len(runas)-1; i >= 0; i-- { sb.WriteRune(runas[i]) }\n return sb.String()\n}\n\nfunc main() { fmt.Printf(\"Invertido: %s\\n\", invertirUTF8(\"Café\")) }\n",
            "mustContain": [],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "— Reporte tabular determinista con mapa y `strings.Builder`",
    "description": "Examen formativo: — Reporte tabular determinista con mapa y `strings.Builder`. Consolida conceptos de Go y resuelve retos ejecutables.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "go-u3-q1",
        "prompt": "¿Qué ocurre si ejecutas `sub := base[0:2]; sub = append(sub, 99)` cuando `base` es `[]int{1, 2, 3, 4}`?",
        "codeSnippet": null,
        "options": [
          "Go siempre reserva un arreglo nuevo y `base` permanece `[1 2 3 4]`.",
          "Como `cap(sub)` es `4`, `append` escribe `99` en el arreglo compartido y `base` pasa a ser `[1 2 99 4]`.",
          "El compilador rechaza el `append` sobre un sub-slice.",
          "sub` lanza un *panic* por superar su longitud inicial."
        ],
        "correctIndex": 0,
        "explanation": "Un sub-slice `base[0:2]` hereda la capacidad restante hasta el final de `base` (`4`), por lo que `append` reutiliza la siguiente ranura compartida salvo que se acote con `base[0:2:2]`."
      },
      {
        "id": "go-u3-q2",
        "prompt": "¿Por qué `dst := make([]int, 0, 3); n := copy(dst, []int{10, 20, 30})` deja `n == 0`?",
        "codeSnippet": null,
        "options": [
          "Porque `copy` solo funciona con slices de cadenas.",
          "Porque `copy` copia como máximo `min(len(dst), len(src))` elementos, y `len(dst)` es `0`.",
          "Porque `make` con tres argumentos crea un slice de solo lectura.",
          "Porque el segundo slice no estaba ordenado previamente."
        ],
        "correctIndex": 0,
        "explanation": "`copy` respeta la longitud (`len`), no la capacidad (`cap`). Para copiar los 3 elementos debes crear `dst` con `make([]int, 3)` o usar `slices.Clone`."
      },
      {
        "id": "go-u3-q3",
        "prompt": "Si declaras `var m map[string]int` sin `make` ni literal, ¿qué pasa al ejecutar `m[\"a\"] = 1`?",
        "codeSnippet": null,
        "options": [
          "Go asigna el mapa automáticamente al primer `=`.",
          "El programa entra en *panic* en tiempo de ejecución por escribir en un mapa `nil`.",
          "La línea no compila porque `var` prohíbe mapas.",
          "La escritura se ignora silenciosamente y `len(m)` sigue siendo `0`."
        ],
        "correctIndex": 0,
        "explanation": "Leer de un mapa `nil` devuelve el valor cero, pero escribir en un mapa `nil` provoca siempre `panic: assignment to entry in nil map`."
      },
      {
        "id": "go-u3-q4",
        "prompt": "¿Para qué sirve la segunda variable en `val, ok := precios[\"agua\"]`?",
        "codeSnippet": null,
        "options": [
          "Indica si el mapa está ordenado alfabéticamente.",
          "Devuelve el índice numérico de la clave en memoria.",
          "Indica mediante `bool` si la clave existe realmente en el mapa o si `val` es solo el valor cero por ausencia.",
          "Bloquea la clave para que no pueda borrarse con `delete`."
        ],
        "correctIndex": 0,
        "explanation": "Sin `ok`, no podrías saber si `\"agua\"` vale `0` porque su precio es cero o porque no existe en el mapa."
      },
      {
        "id": "go-u3-q5",
        "prompt": "¿Cuál es la forma idiomática en Go 1.23+ de imprimir las claves y valores de `m := map[string]int{...}` en orden alfabético reproducible?",
        "codeSnippet": null,
        "options": [
          "Iterar directamente `for k, v := range m`, porque Go ordena las claves automáticamente.",
          "Extraer las claves a un `[]string`, llamar `slices.Sort(claves)` e iterar sobre `claves`.",
          "Usar `sort` como tercer argumento de `range`.",
          "Convertir el mapa a un arreglo fijo `[N]string`."
        ],
        "correctIndex": 0,
        "explanation": "Go aleatoriza el orden de iteración de los mapas; ordenar previamente el slice de claves con `slices.Sort` garantiza salidas idénticas en cada corrida."
      },
      {
        "id": "go-u3-q6",
        "prompt": "¿Qué diferencia hay entre `len(\"Año\")` y `utf8.RuneCountInString(\"Año\")`?",
        "codeSnippet": null,
        "options": [
          "Ambos devuelven `3`.",
          "len` devuelve `3` y `RuneCountInString` devuelve `4`.",
          "len` devuelve `6` y `RuneCountInString` devuelve `3`.",
          "len` devuelve `4` (bytes UTF-8) y `RuneCountInString` devuelve `3` (caracteres Unicode)."
        ],
        "correctIndex": 0,
        "explanation": "`'A'` y `'o'` ocupan `1` byte cada una, mientras `'ñ'` ocupa `2` bytes en UTF-8 (`4` bytes totales y `3` runas)."
      }
    ],
    "practicalTasks": [
      {
        "id": "go-u3-p1",
        "title": "— Limpieza y ordenamiento seguro de puntajes",
        "prompt": "Dado `crudos := []int{30, -1, 10, 20}`, clónalo en `limpios`, busca `-1` con `slices.Index` y elimínalo con `slices.Delete`. Luego ordena `limpios` con `slices.Sort` y comprueba `tiene20 := slices.Contains(limpios, 20)`. Imprime `Crudos=[30 -1 10 20] | Limpios=[10 20 30] | Tiene20=true`.",
        "hint": "`limpios := slices.Clone(crudos)`, luego `if i := slices.Index(limpios, -1); i >= 0 { limpios = slices.Delete(limpios, i, i+1) }`, después `slices.Sort(limpios)`.",
        "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\tcrudos := []int{30, -1, 10, 20}\n\t// Clona, elimina -1, ordena y verifica 20\n}",
        "expectedOutput": "Crudos=[30 -1 10 20] | Limpios=[10 20 30] | Tiene20=true",
        "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"slices\"\n)\n\nfunc main() {\n crudos := []int{30, -1, 10, 20}\n limpios := slices.Clone(crudos)\n if i := slices.Index(limpios, -1); i >= 0 { limpios = slices.Delete(limpios, i, i+1) }\n slices.Sort(limpios)\n tiene20 := slices.Contains(limpios, 20)\n fmt.Printf(\"Crudos=%v | Limpios=%v | Tiene20=%t\\n\", crudos, limpios, tiene20)\n}\n",
        "mustContain": [
          "slices.Clone",
          "slices.Index",
          "slices.Delete",
          "slices.Sort",
          "slices.Contains"
        ],
        "mustNotContain": []
      },
      {
        "id": "go-u3-p2",
        "title": "— Reporte tabular determinista con mapa y `strings.Builder`",
        "prompt": "Dado `votos := map[string]int{\"rust\": 2, \"go\": 5, \"c\": 1}`, extrae las claves, ordénalas con `slices.Sort` y construye con `strings.Builder` una cadena con formato `c=1;go=5;rust=2`. Además cuenta las runas de `\"Éxito\"` con `utf8.RuneCountInString`. Imprime `Resumen: c=1;go=5;rust=2 | Runas=5`.",
        "hint": "Usa `fmt.Sprintf(\"%s=%d\", k, votos[k])` dentro de `sb.WriteString`, separando por `\";\"` cuando `i > 0`.",
        "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"strings\"\n\t\"unicode/utf8\"\n)\n\nfunc main() {\n\tvotos := map[string]int{\"rust\": 2, \"go\": 5, \"c\": 1}\n\t// Ordena claves, construye cadena en strings.Builder y cuenta runas de \"Éxito\"\n}",
        "expectedOutput": "Resumen: c=1;go=5;rust=2 | Runas=5",
        "referenceSolution": "package main\n\nimport (\n \"fmt\"\n \"slices\"\n \"strings\"\n \"unicode/utf8\"\n)\n\nfunc main() {\n votos := map[string]int{\"rust\": 2, \"go\": 5, \"c\": 1}\n claves := make([]string, 0, len(votos))\n for k := range votos { claves = append(claves, k) }\n slices.Sort(claves)\n var sb strings.Builder\n for i, k := range claves {\n  if i > 0 { sb.WriteString(\";\") }\n  sb.WriteString(fmt.Sprintf(\"%s=%d\", k, votos[k]))\n }\n runas := utf8.RuneCountInString(\"?xito\")\n fmt.Printf(\"Resumen: %s | Runas=%d\\n\", sb.String(), runas)\n}\n",
        "mustContain": [
          "slices.Sort(",
          "strings.Builder",
          "utf8.RuneCountInString"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
