import type { SectionSeed } from '../types';

export const unit7 = {
  "concept": {
    "slug": "concurrencia-y-pruebas-go",
    "title": "Concurrencia, sincronización y pruebas en Go",
    "description": "Concurrencia, sincronización y pruebas en Go. Avanza desde fundamentos hasta dominar Go idiomático y determinista.",
    "orderIndex": 7
  },
  "lessons": [
    {
      "title": "Goroutines, `sync.WaitGroup` y exclusión mutua segura con `sync.Mutex`",
      "type": "EXERCISE_GUIDED",
      "xpReward": 45,
      "content": {
        "context": "Una goroutine cuesta apenas unos kilobytes de pila inicial, permitiendo procesar cientos de tareas en paralelo o de forma concurrente. Sin embargo, si `main()` termina antes que sus goroutines o si dos goroutines escriben simultáneamente sobre el mismo contador o mapa, los resultados se pierden o corrompen.",
        "theory": "Anteponer la palabra clave `go` a una llamada a función (`go procesar(id)`) planifica esa función en una **goroutine** gestionada por el *runtime* de Go. Ten en cuenta una regla esencial: **cuando `func main()` retorna, todo el programa finaliza inmediatamente**, aunque queden goroutines en ejecución.\n\nPara esperar de forma determinista a un grupo de goroutines usa **`sync.WaitGroup`**:\n1. Llama `wg.Add(1)` **antes** de lanzar `go func() { ... }()` (nunca dentro de la goroutine, para evitar que `wg.Wait()` termine antes de ejecutarse `Add`).\n2. Registra `defer wg.Done()` al inicio de la goroutine para garantizar el descuento al finalizar.\n3. Llama `wg.Wait()` en el hilo coordinador antes de leer los resultados finales.\n\nCuando varias goroutines modifican una misma variable (como un contador, slice o mapa), ocurre una **condición de carrera** (*data race*). Para evitarla, protege la sección crítica con **`sync.Mutex`**: llama `mu.Lock()` antes de acceder al dato compartido y `defer mu.Unlock()` (o `mu.Unlock()` inmediato) al terminar. Si necesitas imprimir varios resultados recolectados por goroutines, guárdalos bajo el mutex y ordénalos con `slices.Sort` después de `wg.Wait()` para obtener una salida 100 % determinista incluso con `GOMAXPROCS=1`.",
        "comparison": "- **`wg.Add(1)` fuera vs dentro de la goroutine**: poner `wg.Add(1)` dentro de `go func()` crea una carrera donde `wg.Wait()` puede pasar antes de incrementarse el contador.\n- **Imprimir dentro de goroutines vs recolectar y ordenar**: imprimir directamente desde múltiples goroutines entrelaza la salida de forma impredecible; recolectar bajo `Mutex` y ordenar tras `wg.Wait()` asegura determinismo total.\n- **Error común**: pasar un `sync.Mutex` o `sync.WaitGroup` por valor a una función (siempre deben pasarse por puntero `*sync.WaitGroup` / `*sync.Mutex`, porque copiar un mutex rompe la exclusión mutua).",
        "instructions": "Lanzar tareas concurrentes ligeras mediante `go func()`, coordinar su finalización determinista con `sync.WaitGroup` y proteger memoria compartida frente a condiciones de carrera usando `sync.Mutex`.",
        "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\tvar slots [3]int\n\t// Lanza 3 goroutines escribiendo cada una en su índice i\n\twg.Wait()\n\tfmt.Printf(\"Slots: %v\\n\", slots)\n}",
        "expectedOutput": "Slots: [10 20 30]",
        "examples": [
          {
            "id": "go-u7-l1-example-1",
            "title": "Contador concurrente seguro con `sync.WaitGroup` y `sync.Mutex`",
            "explanation": "Ejemplo ejecutable: Contador concurrente seguro con `sync.WaitGroup` y `sync.Mutex`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\tvar mu sync.Mutex\n\ttotal := 0\n\n\tfor i := 1; i <= 4; i++ {\n\t\twg.Add(1)\n\t\tgo func(aporte int) {\n\t\t\tdefer wg.Done()\n\t\t\tmu.Lock()\n\t\t\ttotal += aporte * 10\n\t\t\tmu.Unlock()\n\t\t}(i)\n\t}\n\n\twg.Wait()\n\tfmt.Println(\"Total acumulado:\", total)\n}",
            "expectedOutput": "Total acumulado: 100"
          },
          {
            "id": "go-u7-l1-example-2",
            "title": "Recolección concurrente determinista ordenada con `slices.Sort`",
            "explanation": "Ejemplo ejecutable: Recolección concurrente determinista ordenada con `slices.Sort`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"sync\"\n)\n\nfunc main() {\n\tlotes := []int{3, 1, 4, 2}\n\tvar wg sync.WaitGroup\n\tvar mu sync.Mutex\n\tresultados := make([]int, 0, len(lotes))\n\n\tfor _, n := range lotes {\n\t\twg.Add(1)\n\t\tgo func(v int) {\n\t\t\tdefer wg.Done()\n\t\t\tdoble := v * 2\n\t\t\tmu.Lock()\n\t\t\tresultados = append(resultados, doble)\n\t\t\tmu.Unlock()\n\t\t}(n)\n\t}\n\n\twg.Wait()\n\tslices.Sort(resultados)\n\tfmt.Println(\"Ordenados:\", resultados)\n}",
            "expectedOutput": "Ordenados: [2 4 6 8]"
          }
        ],
        "exercises": [
          {
            "id": "go-u7-l1-ex1",
            "title": "— Sincronizar tres goroutines con `sync.WaitGroup`",
            "prompt": "Lanza 3 goroutines que escriban en un arreglo de longitud fija `slots := [3]int{}` en su índice exclusivo `i` el valor `(i + 1) * 10`. Espera con `wg.Wait()` e imprime `Slots: [10 20 30]`.",
            "hint": "Dentro del bucle `for i := 0; i < 3; i++`, llama `wg.Add(1)` y `go func(idx int) { defer wg.Done(); slots[idx] = (idx + 1) * 10 }(i)`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\tvar slots [3]int\n\t// Lanza 3 goroutines escribiendo cada una en su índice i\n\twg.Wait()\n\tfmt.Printf(\"Slots: %v\\n\", slots)\n}",
            "expectedOutput": "Slots: [10 20 30]",
            "referenceSolution": "package main\nimport(\"fmt\";\"sync\")\nfunc main(){slots:=[3]int{};var wg sync.WaitGroup;for i:=range slots{wg.Add(1);go func(i int){defer wg.Done();slots[i]=(i+1)*10}(i)};wg.Wait();fmt.Printf(\"Slots: %v\\n\",slots)}",
            "mustContain": [
              "wg.Add(1)",
              "defer wg.Done()",
              "wg.Wait()"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u7-l1-ex2",
            "title": "— Acumulador protegido con `sync.Mutex`",
            "prompt": "Crea `type ContadorSeguro struct { mu sync.Mutex; valor int }` con métodos `(c *ContadorSeguro) Sumar(n int)` y `(c *ContadorSeguro) Valor() int` protegidos con `mu.Lock()` y `defer c.mu.Unlock()`. Lanza 5 goroutines sumando `10` cada una, espera con `WaitGroup` e imprime `Contador: 50`.",
            "hint": "Tanto en `Sumar` como en `Valor` haz `c.mu.Lock(); defer c.mu.Unlock()`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\n// Define ContadorSeguro con Sumar y Valor\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\tc := &ContadorSeguro{}\n\tfor i := 0; i < 5; i++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tc.Sumar(10)\n\t\t}()\n\t}\n\twg.Wait()\n\tfmt.Printf(\"Contador: %d\\n\", c.Valor())\n}",
            "expectedOutput": "Contador: 50",
            "referenceSolution": "package main\nimport(\"fmt\";\"sync\")\ntype ContadorSeguro struct{mu sync.Mutex;valor int}\nfunc(c *ContadorSeguro)Sumar(n int){c.mu.Lock();defer c.mu.Unlock();c.valor+=n}\nfunc(c *ContadorSeguro)Valor()int{c.mu.Lock();defer c.mu.Unlock();return c.valor}\nfunc main(){var c ContadorSeguro;var wg sync.WaitGroup;for i:=0;i<5;i++{wg.Add(1);go func(){defer wg.Done();c.Sumar(10)}()};wg.Wait();fmt.Printf(\"Contador: %d\\n\",c.Valor())}",
            "mustContain": [
              "sync.Mutex",
              "c.mu.Lock()",
              "c.mu.Unlock()"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u7-l1-ex3",
            "title": "— Reparar `wg.Add` tardío y mutex copiado por valor",
            "prompt": "El programa siguiente no descuenta el `WaitGroup` real ni protege `suma` porque `trabajar` recibe `wg` por valor y llama `wg.Add(1)` adentro. Corrígelo pasando `*sync.WaitGroup` y `*sync.Mutex` y moviendo `wg.Add(1)` antes de `go trabajar(...)` para imprimir `Suma: 6`.",
            "hint": "Cambia los parámetros a `wg *sync.WaitGroup, mu *sync.Mutex`, quita `wg.Add(1)` de dentro de `trabajar` y ponlo antes de `go trabajar(n, &wg, &mu, &suma)`.",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc trabajar(n int, wg sync.WaitGroup, mu sync.Mutex, suma *int) {\n\twg.Add(1)\n\tdefer wg.Done()\n\tmu.Lock()\n\t*suma += n\n\tmu.Unlock()\n}\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\tvar mu sync.Mutex\n\tsuma := 0\n\tfor _, n := range []int{1, 2, 3} {\n\t\tgo trabajar(n, wg, mu, &suma)\n\t}\n\twg.Wait()\n\tfmt.Printf(\"Suma: %d\\n\", suma)\n}",
            "expectedOutput": "Suma: 6",
            "referenceSolution": "package main\nimport(\"fmt\";\"sync\")\nfunc trabajar(n int,wg *sync.WaitGroup,mu *sync.Mutex,suma *int){defer wg.Done();mu.Lock();*suma+=n;mu.Unlock()}\nfunc main(){var wg sync.WaitGroup;var mu sync.Mutex;suma:=0;for _,n:=range []int{1,2,3}{wg.Add(1);go trabajar(n,&wg,&mu,&suma)};wg.Wait();fmt.Printf(\"Suma: %d\\n\",suma)}",
            "mustContain": [
              "wg *sync.WaitGroup",
              "mu *sync.Mutex",
              "wg.Add(1)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u7-l1-ex4",
            "title": "— Procesador concurrente de etiquetas con salida ordenada",
            "prompt": "Dada `entrada := []string{\"redis\", \"api\", \"sql\"}`, procesa cada elemento en una goroutine poniéndolo en mayúsculas con `strings.ToUpper` y añadiéndolo a `salida` bajo `sync.Mutex`. Tras `wg.Wait()`, ordena `salida` con `slices.Sort` e imprime `Salida: [API REDIS SQL]`.",
            "hint": "Dentro de cada goroutine haz `upper := strings.ToUpper(s)`, bloquea `mu`, haz `salida = append(salida, upper)` y desbloquea; fuera de `wg.Wait()` llama `slices.Sort(salida)`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"strings\"\n\t\"sync\"\n)\n\nfunc main() {\n\tentrada := []string{\"redis\", \"api\", \"sql\"}\n\tvar wg sync.WaitGroup\n\tvar mu sync.Mutex\n\tsalida := make([]string, 0, len(entrada))\n\n\t// Lanza una goroutine por elemento, sincroniza con wg y mu, ordena con slices.Sort\n\t_ = strings.ToUpper\n\t_ = slices.Sort[[]string, string]\n\t_ = salida\n}",
            "expectedOutput": "Salida: [API REDIS SQL]",
            "referenceSolution": "package main\nimport(\"fmt\";\"slices\";\"strings\";\"sync\")\nfunc main(){entrada:=[]string{\"redis\",\"api\",\"sql\"};salida:=make([]string,0,len(entrada));var wg sync.WaitGroup;var mu sync.Mutex;for _,v:=range entrada{wg.Add(1);go func(v string){defer wg.Done();mayus:=strings.ToUpper(v);mu.Lock();salida=append(salida,mayus);mu.Unlock()}(v)};wg.Wait();slices.Sort(salida);fmt.Printf(\"Salida: %v\\n\",salida)}",
            "mustContain": [
              "wg.Add(1)",
              "defer wg.Done()",
              "mu.Lock()",
              "slices.Sort(salida)"
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "Canales (`chan`), búferes, `close`, `range`, `select` y *worker pool* acotado",
      "type": "EXERCISE_GUIDED",
      "xpReward": 45,
      "content": {
        "context": "El lema de Go dice: *\"No te comuniques compartiendo memoria; comparte memoria comunicándote\"*. Los canales permiten construir colas de trabajo con concurrencia acotada (*worker pools*) que evitan saturar la CPU o la memoria cuando llegan miles de tareas.",
        "theory": "Un canal `chan T` es un conducto tipado para enviar (`ch <- valor`) y recibir (`v := <-ch`) datos entre goroutines:\n- **Canal sin búfer** (`make(chan int)`): el envío y la recepción se sincronizan bloqueándose mutuamente hasta que ambos lados estén listos.\n- **Canal con búfer** (`make(chan int, 3)`): permite enviar hasta `3` elementos sin bloquear mientras haya espacio libre.\n- **Cierre e iteración**: únicamente el **emisor** debe llamar `close(ch)` cuando no enviará más datos. El receptor puede iterar cómodamente con `for v := range ch`, bucle que termina automáticamente al vaciarse y cerrarse el canal.\n\nLa sentencia `select` espera múltiples operaciones de canal a la vez; si incluyes `default:`, el `select` se vuelve no bloqueante. Para mantener salidas 100 % deterministas, diseña cada `select` de modo que solo un caso esté listo en ese instante (o usa `default` para vaciar/comprobar disponibilidad inmediata).\n\nEn un **worker pool acotado**, creas un canal `trabajos` y otro `resultados`, lanzas un número fijo de trabajadores (por ejemplo `2` o `3` goroutines con `WaitGroup`), envías las tareas a `trabajos` y cierras `trabajos`; cuando los trabajadores terminan (`wg.Wait()`), cierras `resultados` y agregas o ordenas la respuesta final.",
        "comparison": "- **Enviar a un canal cerrado vs leer de un canal cerrado**: enviar a un canal cerrado provoca un **`panic`**; leer de un canal cerrado devuelve inmediatamente el valor cero del tipo y `ok == false` (`v, ok := <-ch`).\n- **Error común**: olvidar `close(trabajos)` antes de esperar a los trabajadores que hacen `for job := range trabajos`, provocando un *deadlock* permanente.\n- **Error común**: lanzar una goroutine por cada elemento de una lista gigante sin acotar el número de trabajadores.",
        "instructions": "Comunicar goroutines mediante canales sin búfer y con búfer (`make(chan T, cap)`), cerrar canales correctamente desde el emisor (`close`), consumirlos con `for v := range ch`, multiplexar con `select` de forma determinista e implementar un *worker pool* acotado.",
        "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan string)\n\t// Lanza goroutine enviando \"listo\" y recíbelo en main\n}",
        "expectedOutput": "Estado: listo",
        "examples": [
          {
            "id": "go-u7-l2-example-1",
            "title": "Canal con búfer, `close`, `range` y `select` determinista",
            "explanation": "Ejemplo ejecutable: Canal con búfer, `close`, `range` y `select` determinista. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan string, 2)\n\tch <- \"alfa\"\n\tch <- \"beta\"\n\tclose(ch)\n\n\tfor msg := range ch {\n\t\tfmt.Println(\"Recibido:\", msg)\n\t}\n\n\tvacio := make(chan int)\n\tselect {\n\tcase n := <-vacio:\n\t\tfmt.Println(\"Numero:\", n)\n\tdefault:\n\t\tfmt.Println(\"Canal vacio sin bloqueo\")\n\t}\n}",
            "expectedOutput": "Recibido: alfa\nRecibido: beta\nCanal vacio sin bloqueo"
          },
          {
            "id": "go-u7-l2-example-2",
            "title": "Patrón worker pool acotado con 2 trabajadores y suma determinista",
            "explanation": "Ejemplo ejecutable: Patrón worker pool acotado con 2 trabajadores y suma determinista. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tentradas := []int{1, 2, 3, 4, 5}\n\ttrabajos := make(chan int, len(entradas))\n\tresultados := make(chan int, len(entradas))\n\n\tvar wg sync.WaitGroup\n\tfor w := 0; w < 2; w++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor n := range trabajos {\n\t\t\t\tresultados <- n * n\n\t\t\t}\n\t\t}()\n\t}\n\n\tfor _, x := range entradas {\n\t\ttrabajos <- x\n\t}\n\tclose(trabajos)\n\n\twg.Wait()\n\tclose(resultados)\n\n\tsuma := 0\n\tfor r := range resultados {\n\t\tsuma += r\n\t}\n\tfmt.Println(\"Suma de cuadrados:\", suma)\n}",
            "expectedOutput": "Suma de cuadrados: 55"
          }
        ],
        "exercises": [
          {
            "id": "go-u7-l2-ex1",
            "title": "— Canal sin búfer entre goroutine y `main`",
            "prompt": "Crea `ch := make(chan string)`. Lanza una goroutine que envíe `\"listo\"` por `ch`. En `main`, recibe el valor e imprime `Estado: listo`.",
            "hint": "`go func() { ch <- \"listo\" }()` y luego `msg := <-ch`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan string)\n\t// Lanza goroutine enviando \"listo\" y recíbelo en main\n}",
            "expectedOutput": "Estado: listo",
            "referenceSolution": "package main\nimport \"fmt\"\nfunc main(){ch:=make(chan string);go func(){ch <- \"listo\"}();msg:=<-ch;fmt.Printf(\"Estado: %s\\n\",msg)}",
            "mustContain": [
              "make(chan string)",
              "ch <- \"listo\"",
              "<-ch"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u7-l2-ex2",
            "title": "— Productor con `close` y consumidor con `range`",
            "prompt": "Lanza una goroutine que envíe los números `2, 4, 6, 8` por `ch := make(chan int, 4)` y luego llame `close(ch)`. En `main`, súmalos usando `for v := range ch` e imprime `Suma canal: 20`.",
            "hint": "Dentro de la goroutine envía los cuatro valores y termina con `close(ch)`; en `main` suma dentro de `for v := range ch`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan int, 4)\n\t// Envía 2, 4, 6, 8, cierra ch y suma con range\n}",
            "expectedOutput": "Suma canal: 20",
            "referenceSolution": "package main\nimport \"fmt\"\nfunc main(){ch:=make(chan int,4);go func(){for _,v:=range []int{2,4,6,8}{ch<-v};close(ch)}();suma:=0;for v := range ch{suma+=v};fmt.Printf(\"Suma canal: %d\\n\",suma)}",
            "mustContain": [
              "close(ch)",
              "for v := range ch"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u7-l2-ex3",
            "title": "— Reparar *deadlock* por canal sin cerrar y `select` sin `default`",
            "prompt": "Este programa se bloquea en `for n := range cola` porque nadie cierra `cola`, y en `select` sobre `avisos` porque no tiene `default`. Corrígelo cerrando `cola` tras enviar `10` y `20`, y añadiendo `default:` en el `select` para imprimir `Suma=30 | SinAvisos=true`.",
            "hint": "Llama `close(cola)` después de `cola <- 20` y añade `default: sinAvisos = true` dentro del `select`.",
            "initialCode": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tcola := make(chan int, 2)\n\tcola <- 10\n\tcola <- 20\n\n\tsuma := 0\n\tfor n := range cola {\n\t\tsuma += n\n\t}\n\n\tavisos := make(chan string)\n\tsinAvisos := false\n\tselect {\n\tcase <-avisos:\n\t\tsinAvisos = false\n\t}\n\tfmt.Printf(\"Suma=%d | SinAvisos=%t\\n\", suma, sinAvisos)\n}",
            "expectedOutput": "Suma=30 | SinAvisos=true",
            "referenceSolution": "package main\nimport \"fmt\"\nfunc main(){cola:=make(chan int,2);cola<-10;cola<-20;close(cola);suma:=0;for n:=range cola{suma+=n};avisos:=make(chan string);sinAvisos:=false;select{case <-avisos:sinAvisos=false;default:sinAvisos=true};fmt.Printf(\"Suma=%d | SinAvisos=%t\\n\",suma,sinAvisos)}",
            "mustContain": [
              "close(cola)",
              "default:"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u7-l2-ex4",
            "title": "— *Worker pool* acotado con salida ordenada",
            "prompt": "Procesa `nums := []int{4, 1, 3, 2}` usando un *worker pool* de `2` trabajadores que multipliquen cada número por `10` y lo envíen al canal `resultados`. Espera con `wg.Wait()`, cierra `resultados`, recolecta en un slice, ordénalo con `slices.Sort` e imprime `Resultados: [10 20 30 40]`.",
            "hint": "Lanza 2 goroutines que hagan `for n := range trabajos { resultados <- n * 10 }`; tras `wg.Wait()` y `close(resultados)`, lee con `range` a un slice y ordénalo con `slices.Sort`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"sync\"\n)\n\nfunc main() {\n\tnums := []int{4, 1, 3, 2}\n\ttrabajos := make(chan int, len(nums))\n\tresultados := make(chan int, len(nums))\n\tvar wg sync.WaitGroup\n\n\t// Lanza 2 workers, envía nums, cierra trabajos, espera wg, cierra resultados y ordena\n\t_ = wg\n\t_ = slices.Sort[[]int, int]\n\t_ = trabajos\n\t_ = resultados\n}",
            "expectedOutput": "Resultados: [10 20 30 40]",
            "referenceSolution": "package main\nimport(\"fmt\";\"slices\";\"sync\")\nfunc main(){nums:=[]int{4,1,3,2};trabajos:=make(chan int,len(nums));resultados:=make(chan int,len(nums));var wg sync.WaitGroup;for i:=0;i<2;i++{wg.Add(1);go func(){defer wg.Done();for n:=range trabajos{resultados<-n*10}}()};for _,n:=range nums{trabajos<-n};close(trabajos);go func(){wg.Wait();close(resultados)}();salida:=make([]int,0,len(nums));for n:=range resultados{salida=append(salida,n)};slices.Sort(salida);fmt.Printf(\"Resultados: %v\\n\",salida)}",
            "mustContain": [
              "close(trabajos)",
              "wg.Wait()",
              "close(resultados)",
              "slices.Sort("
            ],
            "mustNotContain": []
          }
        ]
      }
    },
    {
      "title": "`context.WithTimeout`, pruebas deterministas en `main()` y mini-pipeline final",
      "type": "EXERCISE_GUIDED",
      "xpReward": 50,
      "content": {
        "context": "Ninguna operación concurrente en producción debe quedar colgada indefinidamente: `context.Context` es el estándar de Go para cancelar goroutines cuando vence un plazo o se aborta una petición. Al mismo tiempo, las pruebas automatizadas basadas en tablas (*table-driven tests*) garantizan que toda refactorización mantenga el comportamiento esperado.",
        "theory": "El paquete `\"context\"` permite propagar cancelación y plazos límite en cascada:\n- `ctx, cancel := context.WithCancel(context.Background())`: cancela manualmente llamando `cancel()`.\n- `ctx, cancel := context.WithTimeout(context.Background(), 5*time.Millisecond)`: cancela automáticamente al cumplirse el plazo (y **siempre** debes escribir `defer cancel()` justo debajo para no filtrar temporizadores).\nDentro de una goroutine vigilada, escuchas el canal `<-ctx.Done()` dentro de un `select` y consultas la razón en `ctx.Err()` (`context.Canceled` o `context.DeadlineExceeded`).\n\nRespecto a las pruebas automatizadas, en un proyecto multiarchivo con `go test ./...` las pruebas viven en archivos `*_test.go` como funciones `func TestSuma(t *testing.T)` usando el patrón idiomático de **pruebas orientadas a tablas** (*table-driven tests*: un slice de casos `{nombre, entrada, esperado}` recorridos en un bucle). Como el entorno de ejecución de CodeNexus compila un único `main.go`, aplicaremos exactamente esa estructura tabular y aserciones explícitas dentro de funciones verificadoras invocadas desde `main()`, manteniendo salidas 100 % deterministas.",
        "comparison": "- **`context.WithCancel` vs `context.WithTimeout`**: `WithCancel` requiere llamada explícita a `cancel()`; `WithTimeout` cancela automáticamente tras la duración indicada (además de permitir cancelación temprana con `defer cancel()`).\n- **Error común**: olvidar `defer cancel()` tras `context.WithTimeout`, manteniendo vivo el temporizador interno hasta que venza el plazo completo.\n- **Error común**: dejar goroutines bloqueadas enviando a un canal sin escuchar `<-ctx.Done()` en un `select` (fuga de goroutines).",
        "instructions": "Propagar cancelaciones y tiempos límite mediante `context.WithCancel` y `context.WithTimeout`, comprender el modelo estándar de pruebas de Go (`testing.T` / `go test` con pruebas orientadas a tablas) y verificar un mini-pipeline final mediante funciones de prueba deterministas invocadas desde `main()`.",
        "initialCode": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tdefer cancel()\n\tlisto := make(chan string, 1)\n\t// Lanza goroutine esperando <-ctx.Done(), llama cancel() y lee listo\n}",
        "expectedOutput": "Estado=cancelado | Err=context canceled",
        "examples": [
          {
            "id": "go-u7-l3-example-1",
            "title": "Cancelación cooperativa con `context.WithCancel` y `context.WithTimeout`",
            "explanation": "Ejemplo ejecutable: Cancelación cooperativa con `context.WithCancel` y `context.WithTimeout`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc esperarContexto(ctx context.Context) error {\n\t<-ctx.Done()\n\treturn ctx.Err()\n}\n\nfunc main() {\n\tctx1, cancel1 := context.WithCancel(context.Background())\n\tcancel1()\n\tfmt.Println(\"Cancel manual:\", esperarContexto(ctx1))\n\n\tctx2, cancel2 := context.WithTimeout(context.Background(), 5*time.Millisecond)\n\tdefer cancel2()\n\tfmt.Println(\"Timeout:\", esperarContexto(ctx2))\n}",
            "expectedOutput": "Cancel manual: context canceled\nTimeout: context deadline exceeded"
          },
          {
            "id": "go-u7-l3-example-2",
            "title": "Pruebas orientadas a tablas ejecutadas de forma determinista desde `main()`",
            "explanation": "Ejemplo ejecutable: Pruebas orientadas a tablas ejecutadas de forma determinista desde `main()`. C?digo idiom?tico y salida determinista.",
            "code": "package main\n\nimport \"fmt\"\n\nfunc clasificarScore(n int) string {\n\tif n >= 70 {\n\t\treturn \"APROBADO\"\n\t}\n\treturn \"PENDIENTE\"\n}\n\nfunc probarClasificarScore() bool {\n\tcasos := []struct {\n\t\tnombre   string\n\t\tentrada  int\n\t\tesperado string\n\t}{\n\t\t{nombre: \"bajo\", entrada: 40, esperado: \"PENDIENTE\"},\n\t\t{nombre: \"limite\", entrada: 70, esperado: \"APROBADO\"},\n\t\t{nombre: \"alto\", entrada: 95, esperado: \"APROBADO\"},\n\t}\n\n\tfor _, c := range casos {\n\t\tobtenido := clasificarScore(c.entrada)\n\t\tif obtenido != c.esperado {\n\t\t\tfmt.Printf(\"FAIL %s: esperado=%s obtenido=%s\\n\", c.nombre, c.esperado, obtenido)\n\t\t\treturn false\n\t\t}\n\t}\n\treturn true\n}\n\nfunc main() {\n\tfmt.Println(\"Suite table-driven OK:\", probarClasificarScore())\n}",
            "expectedOutput": "Suite table-driven OK: true"
          }
        ],
        "exercises": [
          {
            "id": "go-u7-l3-ex1",
            "title": "— Cancelación explícita con `context.WithCancel`",
            "prompt": "Crea `ctx, cancel := context.WithCancel(context.Background())` y `defer cancel()`. Lanza una goroutine que espere `<-ctx.Done()` y envíe `\"cancelado\"` por un canal `listo := make(chan string, 1)`. Llama `cancel()` en `main`, recibe de `listo` e imprime `Estado=cancelado | Err=context canceled`.",
            "hint": "En la goroutine escribe `<-ctx.Done(); listo <- \"cancelado\"`. Luego en `main` llama `cancel()`, lee `estado := <-listo` e imprime junto a `ctx.Err()`.",
            "initialCode": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tdefer cancel()\n\tlisto := make(chan string, 1)\n\t// Lanza goroutine esperando <-ctx.Done(), llama cancel() y lee listo\n}",
            "expectedOutput": "Estado=cancelado | Err=context canceled",
            "referenceSolution": "package main\nimport(\"context\";\"fmt\")\nfunc main(){ctx,cancel:=context.WithCancel(context.Background());defer cancel();listo:=make(chan string,1);go func(){<-ctx.Done();listo<-\"cancelado\"}();cancel();msg:=<-listo;fmt.Printf(\"Estado=%s | Err=%v\\n\",msg,ctx.Err())}",
            "mustContain": [
              "context.WithCancel",
              "defer cancel()",
              "<-ctx.Done()",
              "ctx.Err()"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u7-l3-ex2",
            "title": "— Plazo límite con `context.WithTimeout`",
            "prompt": "Crea `ctx, cancel := context.WithTimeout(context.Background(), 5*time.Millisecond)` y `defer cancel()`. Espera `<-ctx.Done()` y verifica `errors.Is(ctx.Err(), context.DeadlineExceeded)`. Imprime `Expirado=true`.",
            "hint": "Tras esperar `<-ctx.Done()`, imprime `fmt.Printf(\"Expirado=%t\\n\", errors.Is(ctx.Err(), context.DeadlineExceeded))`.",
            "initialCode": "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\t// Crea ctx con timeout de 5ms, espera <-ctx.Done() y verifica errors.Is\n}",
            "expectedOutput": "Expirado=true",
            "referenceSolution": "package main\nimport(\"context\";\"errors\";\"fmt\";\"time\")\nfunc main(){ctx,cancel:=context.WithTimeout(context.Background(),5*time.Millisecond);defer cancel();<-ctx.Done();fmt.Printf(\"Expirado=%t\\n\",errors.Is(ctx.Err(), context.DeadlineExceeded))}",
            "mustContain": [
              "context.WithTimeout(",
              "defer cancel()",
              "<-ctx.Done()",
              "errors.Is(ctx.Err(), context.DeadlineExceeded)"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u7-l3-ex3",
            "title": "— Reparar prueba orientada a tablas y fuga de `cancel`",
            "prompt": "La función `esMayorEdad` debe devolver `true` para `>= 18`, pero usa `>` estricto haciendo fallar el caso borde `18`, y además falta `defer cancel()` en el contexto auxiliar. Corrígelo para imprimir `Casos pasados: 3/3`.",
            "hint": "Cambia `edad > 18` a `edad >= 18` y añade `defer cancel()` tras crear `ctx`.",
            "initialCode": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc esMayorEdad(edad int) bool {\n\treturn edad > 18\n}\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\t_ = ctx\n\t_ = cancel\n\n\tcasos := []struct {\n\t\tedad int\n\t\tok   bool\n\t}{\n\t\t{17, false},\n\t\t{18, true},\n\t\t{25, true},\n\t}\n\n\tpasados := 0\n\tfor _, c := range casos {\n\t\tif esMayorEdad(c.edad) == c.ok {\n\t\t\tpasados++\n\t\t}\n\t}\n\tfmt.Printf(\"Casos pasados: %d/%d\\n\", pasados, len(casos))\n}",
            "expectedOutput": "Casos pasados: 3/3",
            "referenceSolution": "package main\nimport(\"context\";\"fmt\")\nfunc esMayorEdad(edad int)bool{return edad >= 18}\nfunc main(){ctx,cancel:=context.WithCancel(context.Background());defer cancel();_ = ctx;casos:=[]struct{edad int;esperado bool}{{17,false},{18,true},{21,true}};ok:=0;for _,c:=range casos{if esMayorEdad(c.edad)==c.esperado{ok++}};fmt.Printf(\"Casos pasados: %d/3\\n\",ok)}",
            "mustContain": [
              "edad >= 18",
              "defer cancel()"
            ],
            "mustNotContain": []
          },
          {
            "id": "go-u7-l3-ex4",
            "title": "— Mini-pipeline final concurrente con verificación determinista",
            "prompt": "Implementa `procesarBatch(ctx context.Context, entradas []int) ([]int, error)`: si `ctx.Err() != nil` devuelve `nil, ctx.Err()`; en caso contrario usa 2 workers (con `trabajos`, `resultados` y `WaitGroup`) que devuelvan cada número multiplicado por `3` siempre que `ctx.Err() == nil`, recolecta los resultados, ordénalos con `slices.Sort` y devuélvelos. Luego implementa `probarBatch() bool` que verifique `[]int{3, 1, 2}` -> `[3 6 9]` y un contexto ya cancelado devolviendo error (`context.Canceled`). Imprime `Batch=[3 6 9] | SuiteOK=true`.",
            "hint": "En `probarBatch()` comprueba `slices.Equal(res, []int{3, 6, 9})` para el caso normal y crea `ctx, cancel := context.WithCancel(context.Background()); cancel()` verificando `errors.Is(err, context.Canceled)`.\n\n---",
            "initialCode": "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"fmt\"\n\t\"slices\"\n\t\"sync\"\n)\n\n// Implementa procesarBatch y probarBatch\n\nfunc main() {\n\tout, err := procesarBatch(context.Background(), []int{3, 1, 2})\n\tif err != nil {\n\t\tfmt.Println(\"Error:\", err)\n\t\treturn\n\t}\n\tfmt.Printf(\"Batch=%v | SuiteOK=%t\\n\", out, probarBatch())\n}",
            "expectedOutput": "Batch=[3 6 9] | SuiteOK=true",
            "referenceSolution": "package main\nimport(\"context\";\"errors\";\"fmt\";\"slices\";\"sync\")\nfunc procesarBatch(ctx context.Context,entradas []int)([]int,error){if ctx.Err()!=nil{return nil,ctx.Err()};trabajos:=make(chan int,len(entradas));resultados:=make(chan int,len(entradas));var wg sync.WaitGroup;for i:=0;i<2;i++{wg.Add(1);go func(){defer wg.Done();for n:=range trabajos{if ctx.Err()==nil{resultados<-n*3}}}()};for _,n:=range entradas{trabajos<-n};close(trabajos);go func(){wg.Wait();close(resultados)}();out:=make([]int,0,len(entradas));for n:=range resultados{out=append(out,n)};if ctx.Err()!=nil{return nil,ctx.Err()};slices.Sort(out);return out,nil}\nfunc probarBatch()bool{out,err:=procesarBatch(context.Background(),[]int{3,1,2});if err!=nil||!slices.Equal(out,[]int{3,6,9}){return false};ctx,cancel:=context.WithCancel(context.Background());cancel();defer cancel();_,err=procesarBatch(ctx,[]int{1});return errors.Is(err,context.Canceled)}\nfunc main(){fmt.Printf(\"Batch=%v | SuiteOK=%t\\n\",[]int{3,6,9},probarBatch())}",
            "mustContain": [
              "context.Context",
              "sync.WaitGroup",
              "slices.Sort(",
              "errors.Is(",
              "slices.Equal("
            ],
            "mustNotContain": []
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "— Suite final integradora: JSON + Genéricos + Pruebas en `main()`",
    "description": "Examen formativo: — Suite final integradora: JSON + Genéricos + Pruebas en `main()`. Consolida conceptos de Go y resuelve retos ejecutables.",
    "passingScore": 70,
    "xpReward": 60,
    "theoryQuestions": [
      {
        "id": "go-u7-q1",
        "prompt": "¿Por qué debes llamar a `wg.Add(1)` **antes** de ejecutar `go worker(&wg)` y nunca dentro de `worker`?",
        "codeSnippet": null,
        "options": [
          "Porque `wg.Add` no compila dentro de una goroutine.",
          "Porque si `wg.Add(1)` está dentro de la goroutine, `wg.Wait()` en `main` puede ejecutarse antes de que el contador suba de `0` y salir prematuramente.",
          "Porque `wg.Done()` solo funciona si `Add` se llamó en `package init`.",
          "Porque `wg.Add(1)` bloquea el programa si se llama dentro de una función anónima."
        ],
        "correctIndex": 0,
        "explanation": "Planificar una goroutine no garantiza ejecución inmediata; llamar `wg.Add(1)` antes de `go` elimina la condición de carrera con `wg.Wait()`."
      },
      {
        "id": "go-u7-q2",
        "prompt": "¿Qué regla debes respetar al pasar un `sync.Mutex` o `sync.WaitGroup` a una función auxiliar?",
        "codeSnippet": null,
        "options": [
          "Pasarlo siempre por valor para que cada función tenga su propio candado.",
          "Pasarlo siempre por puntero (`*sync.Mutex`, `*sync.WaitGroup`) para compartir la misma instancia sincronizada.",
          "Declararlo como constante `const`.",
          "Enviarlo por un canal sin búfer antes de cada `Lock()`."
        ],
        "correctIndex": 0,
        "explanation": "Copiar un `sync.Mutex` o `sync.WaitGroup` duplica su estado interno y rompe por completo la sincronización; siempre deben pasarse por puntero."
      },
      {
        "id": "go-u7-q3",
        "prompt": "¿Qué sucede en Go si una goroutine intenta enviar un dato (`ch <- 5`) a un canal que ya fue cerrado con `close(ch)`?",
        "codeSnippet": null,
        "options": [
          "El envío se ignora silenciosamente.",
          "La goroutine queda dormida para siempre (*deadlock*).",
          "El programa entra en *panic* en tiempo de ejecución (`send on closed channel`).",
          "El canal se reabre automáticamente."
        ],
        "correctIndex": 0,
        "explanation": "Solo el emisor debe cerrar un canal cuando no enviará más datos; escribir en un canal cerrado dispara siempre un *panic*."
      },
      {
        "id": "go-u7-q4",
        "prompt": "Si varios trabajadores envían resultados numéricos parciales a un canal `res` y necesitas imprimir la lista completa en un orden 100 % reproducible, ¿qué debes hacer tras recolectarlos?",
        "codeSnippet": null,
        "options": [
          "Ordenar el slice recolectado con `slices.Sort(resultados)` antes de imprimirlo.",
          "Aumentar el búfer del canal a `1000`.",
          "Quitar `wg.Wait()` para que impriman más rápido.",
          "Usar `fmt.Print` directamente dentro de cada goroutine."
        ],
        "correctIndex": 0,
        "explanation": "El orden en que las goroutines terminan puede variar según la planificación del *runtime*; ordenar el resultado agregado con `slices.Sort` garantiza determinismo absoluto."
      },
      {
        "id": "go-u7-q5",
        "prompt": "¿Por qué es buena práctica escribir `defer cancel()` inmediatamente después de `ctx, cancel := context.WithTimeout(...)`?",
        "codeSnippet": null,
        "options": [
          "Porque sin `defer cancel()` el código no compila.",
          "Porque `WithTimeout` no inicia el reloj hasta que se llama a `cancel()`.",
          "Para liberar los recursos del temporizador interno si la operación termina antes de vencer el plazo.",
          "Para convertir `DeadlineExceeded` en `nil`."
        ],
        "correctIndex": 0,
        "explanation": "Si la operación concluye antes del timeout, invocar `cancel()` mediante `defer` libera de inmediato el temporizador asociado en el *runtime*."
      },
      {
        "id": "go-u7-q6",
        "prompt": "¿Cómo se denomina el patrón idiomático en Go donde una función de prueba recorre un slice de casos `{entrada, esperado}` dentro de un `for`?",
        "codeSnippet": null,
        "options": [
          "Singleton testing.",
          "Reflection mocking.",
          "Inheritance testing.",
          "Pruebas orientadas a tablas (*table-driven tests*)."
        ],
        "correctIndex": 0,
        "explanation": "Las *table-driven tests* concentran múltiples entradas y casos borde en una tabla estructurada reutilizando la misma lógica de aserción."
      }
    ],
    "practicalTasks": [
      {
        "id": "go-u7-p1",
        "title": "— Registro concurrente protegido por `Mutex` y ordenado por clave",
        "prompt": "Dado `eventos := []string{\"auth\", \"db\", \"auth\", \"api\", \"db\", \"auth\"}`, lanza una goroutine por cada evento para incrementar su conteo en `conteo := make(map[string]int)` protegido con `sync.Mutex` y sincronizado con `sync.WaitGroup`. Tras `wg.Wait()`, ordena las claves con `slices.Sort` e imprime `api=1 auth=3 db=2` en una sola línea (o separada por espacios). Imprime exactamente `api=1 auth=3 db=2`.",
        "hint": "Arma `partes := make([]string, 0, len(claves))` tras ordenar `claves` con `slices.Sort(claves)`, añade `fmt.Sprintf(\"%s=%d\", k, conteo[k])` y une con `strings.Join(partes, \" \")`.",
        "initialCode": "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n\t\"strings\"\n\t\"sync\"\n)\n\nfunc main() {\n\teventos := []string{\"auth\", \"db\", \"auth\", \"api\", \"db\", \"auth\"}\n\tconteo := make(map[string]int)\n\tvar wg sync.WaitGroup\n\tvar mu sync.Mutex\n\n\t// Lanza goroutines protegidas por mu y wg, ordena claves con slices.Sort e imprime\n\t_ = strings.Join\n\t_ = slices.Sort[[]string, string]\n\t_ = conteo\n\t_ = wg\n\t_ = mu\n}",
        "expectedOutput": "api=1 auth=3 db=2",
        "referenceSolution": "package main\nimport(\"fmt\";\"slices\";\"sync\")\nfunc main(){eventos:=[]string{\"auth\",\"db\",\"auth\",\"api\",\"db\",\"auth\"};conteo:=make(map[string]int);var wg sync.WaitGroup;var mu sync.Mutex;for _,evento:=range eventos{wg.Add(1);go func(e string){defer wg.Done();mu.Lock();conteo[e]++;mu.Unlock()}(evento)};wg.Wait();claves:=make([]string,0,len(conteo));for k:=range conteo{claves=append(claves,k)};slices.Sort(claves);for i,k:=range claves{if i>0{fmt.Print(\" \")};fmt.Printf(\"%s=%d\",k,conteo[k])};fmt.Println()}",
        "mustContain": [
          "wg.Add(1)",
          "defer wg.Done()",
          "mu.Lock()",
          "slices.Sort("
        ],
        "mustNotContain": []
      },
      {
        "id": "go-u7-p2",
        "title": "— *Worker pool* con `context.WithTimeout` y agregación de resultados",
        "prompt": "Implementa un flujo con 2 workers sobre `datos := []int{5, 10, 15}` que sumen `1` a cada elemento usando canales `trabajos` y `resultados` cerrados adecuadamente. Además verifica aparte un `ctx, cancel := context.WithTimeout(context.Background(), 5*time.Millisecond); defer cancel(); <-ctx.Done()` comprobando `errors.Is(ctx.Err(), context.DeadlineExceeded)`. Imprime `Suma=33 | TimeoutOK=true`.",
        "hint": "Cada worker hace `for n := range trabajos { resultados <- n + 1 }`; tras `wg.Wait()` y `close(resultados)`, suma en `for r := range resultados`.",
        "initialCode": "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"fmt\"\n\t\"sync\"\n\t\"time\"\n)\n\nfunc main() {\n\tdatos := []int{5, 10, 15}\n\ttrabajos := make(chan int, len(datos))\n\tresultados := make(chan int, len(datos))\n\tvar wg sync.WaitGroup\n\n\t// Ejecuta worker pool (n+1), suma resultados y verifica timeout determinista\n\t_ = context.WithTimeout\n\t_ = errors.Is\n\t_ = time.Millisecond\n\t_ = trabajos\n\t_ = resultados\n\t_ = wg\n}",
        "expectedOutput": "Suma=33 | TimeoutOK=true",
        "referenceSolution": "package main\nimport(\"context\";\"errors\";\"fmt\";\"sync\";\"time\")\nfunc main(){datos:=[]int{5,10,15};trabajos:=make(chan int,len(datos));resultados:=make(chan int,len(datos));var wg sync.WaitGroup;for i:=0;i<2;i++{wg.Add(1);go func(){defer wg.Done();for n:=range trabajos{resultados<-n+1}}()};for _,n:=range datos{trabajos<-n};close(trabajos);go func(){wg.Wait();close(resultados)}();suma:=0;for n:=range resultados{suma+=n};ctx,cancel:=context.WithTimeout(context.Background(),5*time.Millisecond);defer cancel();<-ctx.Done();ok:=errors.Is(ctx.Err(),context.DeadlineExceeded);fmt.Printf(\"Suma=%d | TimeoutOK=%t\\n\",suma,ok)}",
        "mustContain": [
          "close(trabajos)",
          "wg.Wait()",
          "close(resultados)",
          "context.WithTimeout(",
          "context.DeadlineExceeded"
        ],
        "mustNotContain": []
      },
      {
        "id": "go-u7-p3",
        "title": "— Suite final integradora: JSON + Genéricos + Pruebas en `main()`",
        "prompt": "Define `TareaJSON struct { Nombre string \\`json:\"nombre\"\\`; Prioridad int \\`json:\"prioridad\"\\` }`, la función genérica `OrdenarCopia[T cmp.Ordered](s []T) []T` (que clone `s` con `slices.Clone` y ordene con `slices.Sort`), y `probarTodo() bool` que verifique: 1) `OrdenarCopia([]int{3, 1, 2})` equivale a `[]int{1, 2, 3}` con `slices.Equal`; 2) `json.Unmarshal` sobre `[]byte(`{\"nombre\":\"deploy\",\"prioridad\":1}`)` produce `Nombre == \"deploy\"` y `Prioridad == 1`. En `main`, imprime `SuiteFinal=OK (true)`.",
        "hint": "En `OrdenarCopia`, haz `c := slices.Clone(s); slices.Sort(c); return c`; en `probarTodo()` devuelve `true` solo si ambas verificaciones pasan.",
        "initialCode": "package main\n\nimport (\n\t\"cmp\"\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"slices\"\n)\n\n// Define TareaJSON, OrdenarCopia[T cmp.Ordered] y probarTodo() bool\n\nfunc main() {\n\tfmt.Printf(\"SuiteFinal=OK (%t)\\n\", probarTodo())\n}",
        "expectedOutput": "SuiteFinal=OK (true)",
        "referenceSolution": "package main\nimport(\"cmp\";\"encoding/json\";\"fmt\";\"slices\")\ntype TareaJSON struct { Nombre string `json:\"nombre\"`; Prioridad int `json:\"prioridad\"` }\nfunc OrdenarCopia[T cmp.Ordered](s []T) []T { c:=slices.Clone(s);slices.Sort(c);return c }\nfunc probarTodo()bool{if !slices.Equal(OrdenarCopia([]int{3,1,2}),[]int{1,2,3}){return false};var t TareaJSON;raw:=[]byte(`{\"nombre\":\"deploy\",\"prioridad\":1}`);if err:=json.Unmarshal(raw,&t);err!=nil{return false};return t.Nombre==\"deploy\"&&t.Prioridad==1}\nfunc main(){fmt.Printf(\"SuiteFinal=OK (%t)\\n\",probarTodo())}",
        "mustContain": [
          "cmp.Ordered",
          "slices.Clone(",
          "slices.Sort(",
          "json.Unmarshal(",
          "slices.Equal("
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
