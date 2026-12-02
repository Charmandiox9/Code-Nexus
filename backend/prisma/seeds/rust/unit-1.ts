import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit1: SectionSeed = {
  concept: {
    slug: 'primeros-pasos',
    previousSlugs: ['basics'],
    title: 'Primeros pasos',
    description:
      'Escribe tu primer programa en Rust, domina variables, mutabilidad, shadowing, tipos escalares y compuestos, funciones y control de flujo.',
    orderIndex: 1,
  },
  lessons: [
    // U1-L01
    (() => {
      const exercises = [
        {
          id: 'rust-u1-l1-ex1',
          title: 'Tu primer saludo en Rust',
          prompt: 'Completa la función `main` para imprimir exactamente `Hola, mundo` en consola.',
          hint: 'Escribe `println!("Hola, mundo");` dentro de las llaves de `main`.',
          initialCode: ['fn main() {', '    // Muestra Hola, mundo usando println!', '}'].join('\n'),
          expectedOutput: 'Hola, mundo',
          referenceSolution: ['fn main() {', '    println!("Hola, mundo");', '}'].join('\n'),
          mustContain: ['fn main()', 'println!', 'Hola, mundo'],
          mustNotContain: ['print!('],
        },
        {
          id: 'rust-u1-l1-ex2',
          title: 'Ficha en dos líneas',
          prompt:
            'Imprime dos líneas: la primera debe decir `Lenguaje: Rust` usando un marcador `{}` para `"Rust"`, y la segunda debe decir `Compilación: exitosa`.',
          hint: 'Usa `println!("Lenguaje: {}", "Rust");` en la primera línea y `println!("Compilación: exitosa");` en la segunda.',
          initialCode: ['fn main() {', '    // Imprime las dos líneas solicitadas', '}'].join('\n'),
          expectedOutput: ['Lenguaje: Rust', 'Compilación: exitosa'].join('\n'),
          referenceSolution: [
            'fn main() {',
            '    println!("Lenguaje: {}", "Rust");',
            '    println!("Compilación: exitosa");',
            '}',
          ].join('\n'),
          mustContain: ['println!', '{}'],
        },
        {
          id: 'rust-u1-l1-ex3',
          title: 'Reparar la macro y el punto y coma',
          prompt:
            'El siguiente programa no compila porque faltan el signo de macro en `println` y un punto y coma. Corrígelo para que imprima exactamente las dos líneas esperadas.',
          hint: 'Agrega `!` después de `println` y `;` al final de la primera sentencia.',
          initialCode: [
            'fn main() {',
            '    println("Paso 1: listo")',
            '    println!("Paso 2: verificado");',
            '}',
          ].join('\n'),
          expectedOutput: ['Paso 1: listo', 'Paso 2: verificado'].join('\n'),
          referenceSolution: [
            'fn main() {',
            '    println!("Paso 1: listo");',
            '    println!("Paso 2: verificado");',
            '}',
          ].join('\n'),
          mustContain: ['println!("Paso 1: listo");', 'println!("Paso 2: verificado");'],
        },
        {
          id: 'rust-u1-l1-ex4',
          title: 'Banner de arranque formateado',
          prompt:
            'Escribe un programa con un comentario inicial que documente el bloque y muestra exactamente tres líneas usando `println!` con marcadores `{}` para los valores `"Rust"`, `2026`, `7` y `"activo"`:\n[CodeNexus] Curso: Rust\nEdición: 2026 | Módulos: 7\nEstado del entorno: activo',
          hint: 'Puedes pasar varios argumentos separados por coma: `println!("Edición: {} | Módulos: {}", 2026, 7);`.',
          initialCode: [
            'fn main() {',
            '    // Documenta el arranque e imprime las 3 líneas con marcadores {}',
            '}',
          ].join('\n'),
          expectedOutput: [
            '[CodeNexus] Curso: Rust',
            'Edición: 2026 | Módulos: 7',
            'Estado del entorno: activo',
          ].join('\n'),
          referenceSolution: [
            'fn main() {',
            '    // Arranque del curso de Rust',
            '    println!("[CodeNexus] Curso: {}", "Rust");',
            '    println!("Edición: {} | Módulos: {}", 2026, 7);',
            '    println!("Estado del entorno: {}", "activo");',
            '}',
          ].join('\n'),
          mustContain: ['//', 'println!', '{}'],
        },
      ];

      return {
        title: 'Hola, Rust: tu primer programa',
        previousTitles: ['Escribir y ejecutar un programa', 'Nodo BASICS-1: Asimilación'],
        type: LessonType.INTRO,
        xpReward: 15,
        content: {
          context:
            'Escribir, comentar y ejecutar un programa mínimo en Rust comprendiendo la anatomía de `fn main()` y el uso de la macro `println!`. En servicios de línea de comandos, herramientas de sistema o pruebas rápidas en `rustc`, toda ejecución binaria comienza en un punto de entrada único (`main`) que emite resultados trazables hacia la salida estándar.',
          theory: [
            'Un programa ejecutable en Rust necesita exactamente una función llamada `main`, declarada con la sintaxis `fn main() { ... }`. Al compilar con `rustc`, el sistema operativo arranca la ejecución en la primera instrucción dentro de sus llaves `{}`.',
            'Para mostrar texto en consola se utiliza la macro `println!`. El signo de exclamación `!` distingue a una **macro** de una función normal: antes de generar código máquina, el compilador expande `println!` y verifica en tiempo de compilación que el número de marcadores `{}` coincida con los argumentos entregados. Esto evita errores clásicos de formato que en otros lenguajes solo aparecen al ejecutarse.',
            'Además, Rust permite documentar el código con comentarios de línea (`// texto`) o comentarios de bloque (`/* texto */`), los cuales el compilador ignora por completo. Cada sentencia que realiza una acción independiente, como llamar a `println!`, termina con punto y coma `;`.',
          ].join('\n\n'),
          comparison: [
            '- Olvidar el `!` en `println` provoca un error de compilación porque `println` sin `!` busca una función inexistente en lugar de la macro.',
            '- Omitir el `;` entre dos llamadas seguidas a `println!` genera un error de sintaxis.',
            '- Escribir texto fuera de comillas dobles (`"..."`) hace que Rust intente interpretarlo como un identificador o variable.',
          ].join('\n'),
          instructions: exercises[0].prompt,
          initialCode: exercises[0].initialCode,
          expectedOutput: exercises[0].expectedOutput,
          examples: [
            {
              id: 'rust-u1-l1-e1',
              title: 'Anatomía mínima con comentario y saludo',
              explanation:
                'El compilador ubica `fn main()` como inicio del binario, descarta el comentario `//` y ejecuta `println!` hacia `stdout`.',
              code: [
                'fn main() {',
                '    // Punto de entrada del programa Rust',
                '    println!("Hola, Rust!");',
                '}',
              ].join('\n'),
              expectedOutput: 'Hola, Rust!',
            },
            {
              id: 'rust-u1-l1-e2',
              title: 'Interpolación de varios valores con `{}`',
              explanation:
                'Cada marcador `{}` se reemplaza en orden por los argumentos pasados después de la cadena de formato.',
              code: [
                'fn main() {',
                '    println!("Unidad {} - Lección {}", 1, 1);',
                '    println!("Estado: {}", "compilado");',
                '}',
              ].join('\n'),
              expectedOutput: ['Unidad 1 - Lección 1', 'Estado: compilado'].join('\n'),
            },
          ],
          exercises,
        },
      };
    })(),

    // U1-L02
    (() => {
      const exercises = [
        {
          id: 'rust-u1-l2-ex1',
          title: 'Declarar constante y variable inmutable',
          prompt:
            'Declara una constante `LIMITE: u32 = 10;` y una variable inmutable `etiqueta` con valor `"Nivel"`. Imprime `Nivel máximo: 10`.',
          hint: 'Recuerda que `const` exige el tipo `: u32` antes del `=`.',
          initialCode: [
            '// Declara const LIMITE aquí',
            '',
            'fn main() {',
            '    let etiqueta = "Nivel";',
            '    // Imprime Nivel máximo: 10',
            '}',
          ].join('\n'),
          expectedOutput: 'Nivel máximo: 10',
          referenceSolution: [
            'const LIMITE: u32 = 10;',
            '',
            'fn main() {',
            '    let etiqueta = "Nivel";',
            '    println!("{} máximo: {}", etiqueta, LIMITE);',
            '}',
          ].join('\n'),
          mustContain: ['const LIMITE: u32 = 10;', 'let etiqueta'],
          mustNotContain: ['let mut'],
        },
        {
          id: 'rust-u1-l2-ex2',
          title: 'Actualizar un contador mutable',
          prompt:
            'Crea una variable mutable `bateria` que comience en `80`, réstale `25` por uso y súmale `10` por recarga rápida. Imprime `Batería actual: 65%`.',
          hint: 'Usa `bateria -= 25;` y `bateria += 10;` antes del `println!`.',
          initialCode: [
            'fn main() {',
            '    // Declara bateria con let mut, actualiza y muestra el resultado',
            '}',
          ].join('\n'),
          expectedOutput: 'Batería actual: 65%',
          referenceSolution: [
            'fn main() {',
            '    let mut bateria = 80;',
            '    bateria -= 25;',
            '    bateria += 10;',
            '    println!("Batería actual: {}%", bateria);',
            '}',
          ].join('\n'),
          mustContain: ['let mut bateria'],
        },
        {
          id: 'rust-u1-l2-ex3',
          title: 'Cambiar tipo con shadowing en lugar de `mut`',
          prompt:
            'El siguiente código falla porque intenta guardar la longitud (`usize`) dentro de una variable `mut` que contenía `&str`. Corrige el código usando shadowing (`let`) para que imprima `Caracteres: 9`.',
          hint: 'Cambia `let mut palabra` por `let palabra` y antepón `let` en la segunda línea.',
          initialCode: [
            'fn main() {',
            '    let mut palabra = "compilado";',
            '    palabra = palabra.len();',
            '    println!("Caracteres: {}", palabra);',
            '}',
          ].join('\n'),
          expectedOutput: 'Caracteres: 9',
          referenceSolution: [
            'fn main() {',
            '    let palabra = "compilado";',
            '    let palabra = palabra.len();',
            '    println!("Caracteres: {}", palabra);',
            '}',
          ].join('\n'),
          mustContain: ['let palabra = palabra.len();'],
          mustNotContain: ['let mut palabra'],
        },
        {
          id: 'rust-u1-l2-ex4',
          title: 'Ámbito interno con shadowing temporal',
          prompt:
            'Declara `let tarifa = 20;` en `main`. Dentro de un bloque `{ ... }`, haz shadowing con `let tarifa = tarifa + 5;` e imprime `Tarifa temporal: 25`. Fuera del bloque, imprime `Tarifa base: 20`.',
          hint: 'Al cerrarse la llave `}`, la variable `tarifa` sombreada desaparece y vuelve a ser visible la original.',
          initialCode: [
            'fn main() {',
            '    let tarifa = 20;',
            '    {',
            '        // Haz shadowing de tarifa dentro de este bloque e imprime Tarifa temporal: 25',
            '    }',
            '    // Imprime Tarifa base: 20',
            '}',
          ].join('\n'),
          expectedOutput: ['Tarifa temporal: 25', 'Tarifa base: 20'].join('\n'),
          referenceSolution: [
            'fn main() {',
            '    let tarifa = 20;',
            '    {',
            '        let tarifa = tarifa + 5;',
            '        println!("Tarifa temporal: {}", tarifa);',
            '    }',
            '    println!("Tarifa base: {}", tarifa);',
            '}',
          ].join('\n'),
          mustContain: ['let tarifa = 20;', 'let tarifa = tarifa + 5;'],
          mustNotContain: ['let mut tarifa'],
        },
      ];

      return {
        title: 'Variables, mutabilidad y shadowing',
        previousTitles: [
          'Guardar un valor en una variable',
          'Nodo BASICS-2: Asimilación',
          'Hacer mutable una variable',
          'Nodo BASICS-3: Asimilación',
        ],
        type: LessonType.EXERCISE_GUIDED,
        xpReward: 20,
        content: {
          context:
            'Controlar cuándo un dato permanece fijo y cuándo puede cambiar explícitamente mediante `let`, `let mut`, shadowing y `const`. En programas reales (configuraciones de servidor, contadores de reintentos o parseo de entradas), hacer visible qué valores mutan y cuáles solo se transforman en nuevas variables reduce efectos secundarios inesperados.',
          theory: [
            'En Rust, las variables declaradas con `let` son **inmutables por defecto**. Si intentas reasignar `x = 10;` sobre un enlace creado con `let x = 5;`, el compilador rechazará el código. Esta decisión obliga a declarar de forma explícita cuándo un estado cambia.',
            'Para permitir cambios sobre la misma variable se usa `let mut`. A diferencia de la mutabilidad, el **shadowing** consiste en volver a declarar `let` con el mismo nombre (`let x = x + 1;` o incluso cambiando el tipo, por ejemplo de `&str` a `usize` con `let dato = dato.len();`). Cada `let` crea un nuevo enlace inmutable sin necesidad de inventar nombres como `dato_str` y `dato_len`.',
            'Por último, las constantes (`const`) llevan tipo obligatorio y nombre en `MAYUSCULAS_CON_GUIONES`, no admiten `mut` y deben conocerse en tiempo de compilación (por ejemplo `const MAX_INTENTOS: u32 = 3;`).',
          ].join('\n\n'),
          comparison: [
            '- **`let mut` vs shadowing**: `let mut` cambia el valor manteniendo el mismo tipo; shadowing crea una variable nueva (puede cambiar de tipo y seguir siendo inmutable).',
            '- **Error común**: intentar mutar el tipo de una variable `let mut` (por ejemplo, asignar un entero donde había texto); Rust solo permite cambiar el valor al mismo tipo cuando usas `mut`.',
            '- **Error común**: declarar `const` sin anotar su tipo explícito (`const LIMITE = 10;` falla; debe ser `const LIMITE: i32 = 10;`).',
          ].join('\n'),
          instructions: exercises[0].prompt,
          initialCode: exercises[0].initialCode,
          expectedOutput: exercises[0].expectedOutput,
          examples: [
            {
              id: 'rust-u1-l2-e1',
              title: 'Inmutabilidad, `let mut` y `const` en acción',
              explanation:
                'Combina una constante global tipada, un enlace inmutable `curso` y un contador mutable `completadas`.',
              code: [
                'const MAX_SESIONES: i32 = 5;',
                '',
                'fn main() {',
                '    let curso = "Rust";',
                '    let mut completadas = 1;',
                '    completadas += 2;',
                '    println!("{}: {}/{}", curso, completadas, MAX_SESIONES);',
                '}',
              ].join('\n'),
              expectedOutput: 'Rust: 3/5',
            },
            {
              id: 'rust-u1-l2-e2',
              title: 'Shadowing transformando valor y tipo',
              explanation:
                'Volver a declarar `let codigo` permite reemplazar el tipo `&str` por `usize` manteniendo la inmutabilidad.',
              code: [
                'fn main() {',
                '    let codigo = "A102";',
                '    let codigo = codigo.len();',
                '    println!("Longitud del código: {}", codigo);',
                '}',
              ].join('\n'),
              expectedOutput: 'Longitud del código: 4',
            },
          ],
          exercises,
        },
      };
    })(),

    // U1-L03
    (() => {
      const exercises = [
        {
          id: 'rust-u1-l3-ex1',
          title: 'Inventario con tipos escalares explícitos',
          prompt:
            "Declara `unidades` (`u32` = `14`), `peso_kg` (`f64` = `2.5`), `pasillo` (`char` = `'C'`) y `disponible` (`bool` = `true`). Imprime `Pasillo C: 14 uds (2.5 kg) - disponible: true`.",
          hint: "Recuerda usar comillas simples `'C'` para el `char`.",
          initialCode: [
            'fn main() {',
            '    // Declara las cuatro variables con sus tipos explícitos',
            '}',
          ].join('\n'),
          expectedOutput: 'Pasillo C: 14 uds (2.5 kg) - disponible: true',
          referenceSolution: [
            'fn main() {',
            '    let unidades: u32 = 14;',
            '    let peso_kg: f64 = 2.5;',
            "    let pasillo: char = 'C';",
            '    let disponible: bool = true;',
            '    println!("Pasillo {}: {} uds ({} kg) - disponible: {}", pasillo, unidades, peso_kg, disponible);',
            '}',
          ].join('\n'),
          mustContain: [': u32', ': f64', ': char', ': bool', "'C'"],
        },
        {
          id: 'rust-u1-l3-ex2',
          title: 'Reparto entero y promedio decimal',
          prompt:
            'Con `total_paginas: u32 = 29` y `dias: u32 = 4`, calcula cuántas páginas completas corresponden por día (`/`), cuántas sobran (`%`), y el promedio exacto en `f64` con 2 decimales (`{:.2}`). Imprime `7 por día, sobran 1 (media 7.25)`.',
          hint: 'Convierte ambos operandos: `(total_paginas as f64) / (dias as f64)`.',
          initialCode: [
            'fn main() {',
            '    let total_paginas: u32 = 29;',
            '    let dias: u32 = 4;',
            '    // Calcula enteras, resto y promedio',
            '}',
          ].join('\n'),
          expectedOutput: '7 por día, sobran 1 (media 7.25)',
          referenceSolution: [
            'fn main() {',
            '    let total_paginas: u32 = 29;',
            '    let dias: u32 = 4;',
            '    let por_dia = total_paginas / dias;',
            '    let sobran = total_paginas % dias;',
            '    let media = (total_paginas as f64) / (dias as f64);',
            '    println!("{} por día, sobran {} (media {:.2})", por_dia, sobran, media);',
            '}',
          ].join('\n'),
          mustContain: ['/', '%', 'as f64', '{:.2}'],
        },
        {
          id: 'rust-u1-l3-ex3',
          title: 'Corregir desajuste de tipos en tupla y suma',
          prompt:
            'El código siguiente mezcla tipos al sumar el campo entero y decimal de la tupla `factura` e indexa la tupla como si fuera un arreglo. Corrígelo para que imprima `Cliente: Luz | Total: 45.5`.',
          hint: 'Las tuplas usan punto (`factura.0`, `factura.1 as f64 + factura.2`), no corchetes.',
          initialCode: [
            'fn main() {',
            '    let factura: (&str, u32, f64) = ("Luz", 40, 5.5);',
            '    let total = factura[1] + factura[2];',
            '    println!("Cliente: {} | Total: {}", factura[0], total);',
            '}',
          ].join('\n'),
          expectedOutput: 'Cliente: Luz | Total: 45.5',
          referenceSolution: [
            'fn main() {',
            '    let factura: (&str, u32, f64) = ("Luz", 40, 5.5);',
            '    let total = (factura.1 as f64) + factura.2;',
            '    println!("Cliente: {} | Total: {}", factura.0, total);',
            '}',
          ].join('\n'),
          mustContain: ['factura.0', 'factura.1', 'factura.2', 'as f64'],
          mustNotContain: ['factura[0]'],
        },
        {
          id: 'rust-u1-l3-ex4',
          title: 'Resumen semanal con arreglo fijo y tupla',
          prompt:
            'Dado el arreglo `horas: [i32; 4] = [3, 4, 2, 5]`, suma sus 4 elementos en `total`, guarda el par `(total, horas[3])` en una tupla `resumen`, desestructúrala en `(acumulado, ultima)` e imprime `Total: 14h (última sesión: 5h)`.',
          hint: 'Puedes sumar los 4 índices `horas[0] + horas[1] + horas[2] + horas[3]` y construir `let resumen = (total, horas[3]);`.',
          initialCode: [
            'fn main() {',
            '    let horas: [i32; 4] = [3, 4, 2, 5];',
            '    // Calcula total, crea la tupla resumen, desestructúrala e imprime',
            '}',
          ].join('\n'),
          expectedOutput: 'Total: 14h (última sesión: 5h)',
          referenceSolution: [
            'fn main() {',
            '    let horas: [i32; 4] = [3, 4, 2, 5];',
            '    let total = horas[0] + horas[1] + horas[2] + horas[3];',
            '    let resumen = (total, horas[3]);',
            '    let (acumulado, ultima) = resumen;',
            '    println!("Total: {}h (última sesión: {}h)", acumulado, ultima);',
            '}',
          ].join('\n'),
          mustContain: ['[i32; 4]', 'let (acumulado, ultima)'],
        },
      ];

      return {
        title: 'Tipos de datos escalares y compuestos',
        previousTitles: [
          'Especificar el tipo de un valor',
          'Nodo BASICS-4: Asimilación',
          'Realizar operaciones aritméticas',
          'Nodo BASICS-5: Asimilación',
        ],
        type: LessonType.EXERCISE_GUIDED,
        xpReward: 20,
        content: {
          context:
            'Seleccionar tipos escalares (`i32`, `u32`, `f64`, `bool`, `char`) y tipos compuestos de tamaño fijo (tuplas y arreglos) realizando operaciones aritméticas sin errores de tipo. En telemetría, inventarios o coordenadas 2D, elegir el tipo exacto previene desbordamientos silenciosos y mezcla accidental de enteros con decimales.',
          theory: [
            'Rust es un lenguaje de **tipado estático**: todo valor tiene un tipo conocido al compilar. Los cuatro tipos escalares fundamentales son:\n- **Enteros**: con signo (`i8`, `i16`, `i32`, `i64`, `isize`) y sin signo (`u8`, `u16`, `u32`, `u64`, `usize`). Por defecto un literal entero se infiere como `i32`. La división entera (`9 / 2`) trunca a `4` y `%` entrega el resto (`9 % 2 == 1`).\n- **Flotantes**: `f64` (por defecto) y `f32`. Rust **no** convierte automáticamente `i32` a `f64`; si necesitas operar ambos, convierte explícitamente con `as f64`.\n- **Booleanos (`bool`)**: `true` o `false`.\n- **Caracteres (`char`)**: un valor escalar Unicode de 4 bytes entre comillas simples (`\'R\'`, `\'ñ\'`, `\'✓\'`).',
            'Los **tipos compuestos** agrupan múltiples valores:\n- **Tuplas**: longitud fija con tipos potencialmente distintos, por ejemplo `let punto: (i32, f64, bool) = (4, 2.5, true);`. Se accede por índice (`punto.0`) o desestructuración (`let (x, y, activo) = punto;`).\n- **Arreglos fijos**: longitud fija e idéntico tipo `[T; N]`, por ejemplo `let notas: [i32; 3] = [8, 9, 10];`. Se accede con `notas[0]` y si el índice es constante fuera de rango, Rust falla al compilar.',
          ].join('\n\n'),
          comparison: [
            '- **Tupla vs arreglo**: usa tupla cuando cada posición representa un campo distinto de distinto tipo; usa arreglo `[T; N]` cuando todos los elementos comparten tipo y representan una colección fija.',
            '- **Error común**: mezclar `i32` con `f64` en `2 + 1.5` produce error de tipos; debes escribir `2.0 + 1.5` o `(2 as f64) + 1.5`.',
            '- **Error común**: usar comillas dobles `"A"` esperando un `char` (`"A"` es `&str`; `\'A\'` es `char`).',
          ].join('\n'),
          instructions: exercises[0].prompt,
          initialCode: exercises[0].initialCode,
          expectedOutput: exercises[0].expectedOutput,
          examples: [
            {
              id: 'rust-u1-l3-e1',
              title: 'Escalares, conversión explícita y aritmética',
              explanation:
                'Demuestra división entera `/`, módulo `%` y conversión explícita con `as f64` para obtener el promedio exacto.',
              code: [
                'fn main() {',
                '    let piezas: u32 = 17;',
                '    let cajas: u32 = 5;',
                '    let completas = piezas / cajas;',
                '    let sueltas = piezas % cajas;',
                '    let promedio = (piezas as f64) / (cajas as f64);',
                '    println!("Cajas: {}, sueltas: {}, promedio: {:.1}", completas, sueltas, promedio);',
                '}',
              ].join('\n'),
              expectedOutput: 'Cajas: 3, sueltas: 2, promedio: 3.4',
            },
            {
              id: 'rust-u1-l3-e2',
              title: 'Tupla desestructurada y arreglo fijo',
              explanation:
                'Desempaqueta una tupla heterogénea en variables nombradas e indexa un arreglo `[i32; 3]`.',
              code: [
                'fn main() {',
                '    let sensor: (&str, f64, bool) = ("Norte", 23.5, true);',
                '    let (zona, temp, activo) = sensor;',
                '    let lecturas: [i32; 3] = [12, 18, 15];',
                '    println!("Zona {} ({}°C, activo={}): primera={}", zona, temp, activo, lecturas[0]);',
                '}',
              ].join('\n'),
              expectedOutput: 'Zona Norte (23.5°C, activo=true): primera=12',
            },
          ],
          exercises,
        },
      };
    })(),

    // U1-L04
    (() => {
      const exercises = [
        {
          id: 'rust-u1-l4-ex1',
          title: 'Función `triple` con retorno por expresión',
          prompt:
            'Implementa la función `triple(n: i32) -> i32` para devolver `n * 3` sin usar `return` ni `;` en la expresión final. Llama a `triple(7)` desde `main` e imprime `21`.',
          hint: 'El cuerpo de `triple` es simplemente `n * 3`.',
          initialCode: [
            '// Define fn triple(n: i32) -> i32 aquí',
            '',
            'fn main() {',
            '    println!("{}", triple(7));',
            '}',
          ].join('\n'),
          expectedOutput: '21',
          referenceSolution: [
            'fn triple(n: i32) -> i32 {',
            '    n * 3',
            '}',
            '',
            'fn main() {',
            '    println!("{}", triple(7));',
            '}',
          ].join('\n'),
          mustContain: ['fn triple(n: i32) -> i32'],
          mustNotContain: ['return'],
        },
        {
          id: 'rust-u1-l4-ex2',
          title: 'Perímetro de un rectángulo',
          prompt:
            'Define `perimetro(ancho: u32, alto: u32) -> u32` que calcule `2 * (ancho + alto)`. Desde `main`, evalúala con `6` y `4` e imprime `Perímetro: 20`.',
          hint: 'Calcula `let suma = ancho + alto;` y termina el bloque con `suma * 2` sin punto y coma.',
          initialCode: [
            '// Implementa perimetro',
            '',
            'fn main() {',
            '    let p = perimetro(6, 4);',
            '    println!("Perímetro: {}", p);',
            '}',
          ].join('\n'),
          expectedOutput: 'Perímetro: 20',
          referenceSolution: [
            'fn perimetro(ancho: u32, alto: u32) -> u32 {',
            '    let suma = ancho + alto;',
            '    suma * 2',
            '}',
            '',
            'fn main() {',
            '    let p = perimetro(6, 4);',
            '    println!("Perímetro: {}", p);',
            '}',
          ].join('\n'),
          mustContain: ['fn perimetro(ancho: u32, alto: u32) -> u32'],
        },
        {
          id: 'rust-u1-l4-ex3',
          title: 'Reparar punto y coma y bloque expresión',
          prompt:
            'Corrige los errores de retorno por `;` en la función `normalizar` y en el bloque `ajuste` dentro de `main` para que el programa imprima `Valor: 18`.',
          hint: 'Quita el `;` final de `limitado * 2;` y de `base + 5;`.',
          initialCode: [
            'fn normalizar(x: i32) -> i32 {',
            '    let limitado = if x < 0 { 0 } else { x };',
            '    limitado * 2;',
            '}',
            '',
            'fn main() {',
            '    let ajuste = {',
            '        let base = 4;',
            '        base + 5;',
            '    };',
            '    println!("Valor: {}", normalizar(ajuste));',
            '}',
          ].join('\n'),
          expectedOutput: 'Valor: 18',
          referenceSolution: [
            'fn normalizar(x: i32) -> i32 {',
            '    let limitado = if x < 0 { 0 } else { x };',
            '    limitado * 2',
            '}',
            '',
            'fn main() {',
            '    let ajuste = {',
            '        let base = 4;',
            '        base + 5',
            '    };',
            '    println!("Valor: {}", normalizar(ajuste));',
            '}',
          ].join('\n'),
          mustContain: ['limitado * 2', 'base + 5'],
          mustNotContain: ['limitado * 2;', 'base + 5;'],
        },
        {
          id: 'rust-u1-l4-ex4',
          title: 'Composición de funciones para factura simple',
          prompt:
            'Crea `subtotal(precio: f64, cantidad: u32) -> f64` que multiplique `precio * (cantidad as f64)`, y `con_impuesto(monto: f64) -> f64` que sume el 10 % (`monto * 1.10`). Desde `main`, calcula el total de `3` artículos de `12.0` e imprime `Total con impuesto: 39.60`.',
          hint: '`let total = con_impuesto(subtotal(12.0, 3));` y luego `println!("Total con impuesto: {:.2}", total);`.',
          initialCode: [
            '// Define subtotal y con_impuesto',
            '',
            'fn main() {',
            '    // Calcula usando ambas funciones e imprime con {:.2}',
            '}',
          ].join('\n'),
          expectedOutput: 'Total con impuesto: 39.60',
          referenceSolution: [
            'fn subtotal(precio: f64, cantidad: u32) -> f64 {',
            '    precio * (cantidad as f64)',
            '}',
            '',
            'fn con_impuesto(monto: f64) -> f64 {',
            '    monto * 1.10',
            '}',
            '',
            'fn main() {',
            '    let total = con_impuesto(subtotal(12.0, 3));',
            '    println!("Total con impuesto: {:.2}", total);',
            '}',
          ].join('\n'),
          mustContain: ['fn subtotal(', 'fn con_impuesto(', 'as f64', '{:.2}'],
        },
      ];

      return {
        title: 'Funciones y expresiones',
        previousTitles: [],
        type: LessonType.EXERCISE_FREE,
        xpReward: 25,
        content: {
          context:
            'Diseñar funciones reutilizables con parámetros tipados, retorno explícito `->` y distinción precisa entre sentencias (`;`) y expresiones en Rust. En cualquier base de código real, dividir cálculos en funciones puras pequeñas facilita leer, probar y componer lógica sin efectos ocultos.',
          theory: [
            'Las funciones en Rust se definen con `fn nombre(param: Tipo) -> TipoRetorno { ... }`. A diferencia de las variables locales, **los parámetros de una función siempre exigen anotación de tipo explícita**, lo que convierte la firma en un contrato claro y legible.',
            'Una característica central de Rust es que es un lenguaje **orientado a expresiones**:\n- Una **sentencia** realiza una acción y termina en `;`, devolviendo el tipo unidad `()` (tupla vacía).\n- Una **expresión** evalúa a un valor. Un bloque `{ ... }` también es una expresión cuyo valor es el de su **última expresión sin punto y coma** al final.',
            'Por ello, en Rust idiomático el retorno implícito al final de una función se escribe simplemente como la última línea **sin `;`** (por ejemplo `a + b`), reservando la palabra clave `return` para salidas anticipadas antes del final de la función. Si colocas por error un `;` al final de la última línea cuando la función espera devolver `i32`, el bloque devolverá `()` y el compilador te avisará del desajuste de tipos.',
          ].join('\n\n'),
          comparison: [
            '- **Expresión final vs `return`**: `a * b` al final de la función es idiomático; `return a * b;` es útil únicamente para retornar antes en una rama condicional.',
            '- **Error común**: añadir `;` al final de la expresión de retorno (`fn doble(n: i32) -> i32 { n * 2; }`) hace que la función devuelva `()` en lugar de `i32`.',
            '- **Error común**: omitir el tipo de un parámetro (`fn sumar(a, b)` es inválido).',
          ].join('\n'),
          instructions: exercises[0].prompt,
          initialCode: exercises[0].initialCode,
          expectedOutput: exercises[0].expectedOutput,
          examples: [
            {
              id: 'rust-u1-l4-e1',
              title: 'Función pura con retorno implícito sin `;`',
              explanation:
                'La última línea `precio - rebaja` carece de punto y coma, por lo que devuelve el `f64` calculado.',
              code: [
                'fn calcular_descuento(precio: f64, porcentaje: f64) -> f64 {',
                '    let rebaja = precio * (porcentaje / 100.0);',
                '    precio - rebaja',
                '}',
                '',
                'fn main() {',
                '    let final_precio = calcular_descuento(80.0, 15.0);',
                '    println!("Precio final: {:.2}", final_precio);',
                '}',
              ].join('\n'),
              expectedOutput: 'Precio final: 68.00',
            },
            {
              id: 'rust-u1-l4-e2',
              title: 'Bloque como expresión dentro de `main`',
              explanation:
                'Un bloque `{ ... }` puede evaluarse directamente para asignar un valor calculado a una variable inmutable.',
              code: [
                'fn ajustar(valor: i32) -> i32 {',
                '    valor * 2',
                '}',
                '',
                'fn main() {',
                '    let resultado = {',
                '        let base = 5;',
                '        ajustar(base) + 3',
                '    };',
                '    println!("Resultado del bloque: {}", resultado);',
                '}',
              ].join('\n'),
              expectedOutput: 'Resultado del bloque: 13',
            },
          ],
          exercises,
        },
      };
    })(),

    // U1-L05
    (() => {
      const exercises = [
        {
          id: 'rust-u1-l5-ex1',
          title: 'Clasificar temperatura con `if` expresión',
          prompt:
            'Dada `let temp = 18;`, usa un `if` como expresión para asignar `"frío"` si `temp < 15`, `"templado"` si `temp <= 25`, y `"caluroso"` en otro caso. Imprime `Clima: templado`.',
          hint: 'Ambas ramas y el `else` final deben producir literales `&str` y terminar con `;` después de la última llave.',
          initialCode: [
            'fn main() {',
            '    let temp = 18;',
            '    // Asigna estado usando if como expresión',
            '}',
          ].join('\n'),
          expectedOutput: 'Clima: templado',
          referenceSolution: [
            'fn main() {',
            '    let temp = 18;',
            '    let estado = if temp < 15 {',
            '        "frío"',
            '    } else if temp <= 25 {',
            '        "templado"',
            '    } else {',
            '        "caluroso"',
            '    };',
            '    println!("Clima: {}", estado);',
            '}',
          ].join('\n'),
          mustContain: ['= if temp'],
        },
        {
          id: 'rust-u1-l5-ex2',
          title: 'Sumar pares en rango inclusivo `1..=10`',
          prompt:
            'Usa un bucle `for` con rango inclusivo `1..=10` para sumar únicamente los números pares. Imprime `Suma de pares: 30`.',
          hint: 'Dentro del `for`, comprueba `if n % 2 == 0 { suma += n; }`.',
          initialCode: [
            'fn main() {',
            '    let mut suma = 0;',
            '    // Recorre 1..=10 y suma solo pares',
            '    println!("Suma de pares: {}", suma);',
            '}',
          ].join('\n'),
          expectedOutput: 'Suma de pares: 30',
          referenceSolution: [
            'fn main() {',
            '    let mut suma = 0;',
            '    for n in 1..=10 {',
            '        if n % 2 == 0 {',
            '            suma += n;',
            '        }',
            '    }',
            '    println!("Suma de pares: {}", suma);',
            '}',
          ].join('\n'),
          mustContain: ['for ', '1..=10'],
        },
        {
          id: 'rust-u1-l5-ex3',
          title: 'Corregir tipos incompatibles y rango excluyente',
          prompt:
            'El siguiente programa quiere calcular el producto `1 * 2 * 3 * 4 * 5` (120) y etiquetarlo como `"exacto"` si da `120` o `"otro"` si no. Repara el rango y los tipos de la expresión `if` para imprimir `Resultado: exacto (120)`.',
          hint: 'Cambia `1..5` por `1..=5` y `0` en el `else` por `"otro"`.',
          initialCode: [
            'fn main() {',
            '    let mut prod = 1;',
            '    for n in 1..5 {',
            '        prod *= n;',
            '    }',
            '    let etiqueta = if prod == 120 { "exacto" } else { 0 };',
            '    println!("Resultado: {} ({})", etiqueta, prod);',
            '}',
          ].join('\n'),
          expectedOutput: 'Resultado: exacto (120)',
          referenceSolution: [
            'fn main() {',
            '    let mut prod = 1;',
            '    for n in 1..=5 {',
            '        prod *= n;',
            '    }',
            '    let etiqueta = if prod == 120 { "exacto" } else { "otro" };',
            '    println!("Resultado: {} ({})", etiqueta, prod);',
            '}',
          ].join('\n'),
          mustContain: ['1..=5', '"otro"'],
        },
        {
          id: 'rust-u1-l5-ex4',
          title: 'Simular ahorro con `loop` y `break valor`',
          prompt:
            'Define `meta_meses(ahorro_mensual: u32, meta: u32) -> u32` que use un `loop` incrementando `meses` y `total` cada vuelta hasta que `total >= meta`, devolviendo `meses` mediante `break meses;`. Con `ahorro_mensual = 35` y `meta = 100`, imprime `Meses necesarios: 3`.',
          hint: 'En cada iteración haz `meses += 1; total += ahorro_mensual; if total >= meta { break meses; }` y deja el `loop { ... }` como expresión final sin `;`.',
          initialCode: [
            'fn meta_meses(ahorro_mensual: u32, meta: u32) -> u32 {',
            '    let mut meses = 0;',
            '    let mut total = 0;',
            '    // Usa loop y break meses cuando total >= meta',
            '    0',
            '}',
            '',
            'fn main() {',
            '    println!("Meses necesarios: {}", meta_meses(35, 100));',
            '}',
          ].join('\n'),
          expectedOutput: 'Meses necesarios: 3',
          referenceSolution: [
            'fn meta_meses(ahorro_mensual: u32, meta: u32) -> u32 {',
            '    let mut meses = 0;',
            '    let mut total = 0;',
            '    loop {',
            '        meses += 1;',
            '        total += ahorro_mensual;',
            '        if total >= meta {',
            '            break meses;',
            '        }',
            '    }',
            '}',
            '',
            'fn main() {',
            '    println!("Meses necesarios: {}", meta_meses(35, 100));',
            '}',
          ].join('\n'),
          mustContain: ['loop {', 'break meses;'],
        },
      ];

      return {
        title: 'Control de flujo',
        previousTitles: ['Aplicar fundamentos en un programa', 'MISIÓN 1: Brecha del Centinela'],
        type: LessonType.PROJECT,
        xpReward: 25,
        content: {
          context:
            'Tomar decisiones con `if`/`else` como expresión y repetir tareas con `loop` (incluyendo retorno con `break valor`), `while` y `for` sobre rangos e iterables. En algoritmos de validación, reintentos acotados o recorridos de series numéricas, elegir el bucle correcto elimina errores de índice fuera de rango.',
          theory: [
            'En Rust, las condiciones de `if` deben ser estrictamente de tipo `bool` (no existe conversión implícita de enteros como `0` o `1` a booleano) y no requieren paréntesis alrededor de la condición. Además, `if ... else ...` es una **expresión**, por lo que puedes asignarlo directamente a una variable (`let estado = if ok { "activo" } else { "pausa" };`) siempre que ambas ramas devuelvan el mismo tipo.',
            'Rust ofrece tres construcciones de bucle:\n1. **`loop`**: repite indefinidamente hasta encontrar `break`. Incluso puede devolver un valor con `break resultado;`, útil para cálculos iterativos hasta cumplir una condición.\n2. **`while condicion`**: repite mientras la condición booleana sea `true`.\n3. **`for elemento in origen`**: el bucle más idiomático y seguro para recorrer rangos o arreglos sin índices manuales. Los rangos usan `1..5` (semiabierto: `1, 2, 3, 4`) o `1..=5` (inclusivo: `1, 2, 3, 4, 5`). También admite `.rev()` para recorrer en orden inverso.',
          ].join('\n\n'),
          comparison: [
            '- **`for` vs `while` sobre índices**: usar `for n in arreglo` evita errores de límite (`off-by-one`) y elimina comprobaciones repetidas de rango en tiempo de ejecución.',
            '- **Error común**: escribir `if numero { ... }` esperando que distinto de cero sea verdadero; Rust exige `if numero != 0`.',
            '- **Error común**: devolver `&str` en la rama `if` y un entero en `else` al asignar `let x = if ...`; todas las ramas deben coincidir en tipo.',
          ].join('\n'),
          instructions: exercises[0].prompt,
          initialCode: exercises[0].initialCode,
          expectedOutput: exercises[0].expectedOutput,
          examples: [
            {
              id: 'rust-u1-l5-e1',
              title: '`if` como expresión y `loop` con retorno',
              explanation:
                '`if` selecciona la etiqueta directamente en la asignación y `loop` devuelve el valor acumulado al alcanzar `break`.',
              code: [
                'fn main() {',
                '    let carga = 85;',
                '    let nivel = if carga >= 80 { "alto" } else { "medio" };',
                '',
                '    let mut intentos = 0;',
                '    let acumulado = loop {',
                '        intentos += 1;',
                '        if intentos == 3 {',
                '            break intentos * 10;',
                '        }',
                '    };',
                '    println!("Nivel: {}, acumulado: {}", nivel, acumulado);',
                '}',
              ].join('\n'),
              expectedOutput: 'Nivel: alto, acumulado: 30',
            },
            {
              id: 'rust-u1-l5-e2',
              title: '`for` con rango inclusivo y `while` descendente',
              explanation:
                'Combina un rango inclusivo `1..=5` con `for` y una cuenta regresiva controlada con `while`.',
              code: [
                'fn main() {',
                '    let mut suma = 0;',
                '    for n in 1..=5 {',
                '        suma += n;',
                '    }',
                '',
                '    let mut cuenta = 3;',
                '    while cuenta > 0 {',
                '        println!("T-{}", cuenta);',
                '        cuenta -= 1;',
                '    }',
                '    println!("Suma 1..=5: {}", suma);',
                '}',
              ].join('\n'),
              expectedOutput: ['T-3', 'T-2', 'T-1', 'Suma 1..=5: 15'].join('\n'),
            },
          ],
          exercises,
        },
      };
    })(),
  ],
  exam: {
    title: 'Examen de la Unidad 1: Primeros pasos (primeros-pasos)',
    description:
      'Evalúa tu dominio de `println!`, variables, mutabilidad, shadowing, tipos escalares/compuestos, funciones, expresiones y control de flujo para desbloquear la Unidad 2.',
    passingScore: 70,
    xpReward: 60,
    theoryQuestions: [
      {
        id: 'rust-u1-q1',
        prompt: '¿Qué indica el signo `!` en `println!("Hola");` y qué ventaja aporta en tiempo de compilación?',
        options: [
          'Indica que es una función asíncrona que imprime en segundo plano.',
          'Indica que es una macro que valida en compilación la coincidencia entre `{}` y sus argumentos.',
          'Indica que la línea no necesita terminar con punto y coma.',
          'Indica que el texto se guarda automáticamente en una constante global.',
        ],
        correctIndex: 1,
        explanation:
          'El `!` identifica a una macro en Rust; `println!` expande el formato al compilar y detecta marcadores faltantes o sobrantes antes de ejecutar.',
      },
      {
        id: 'rust-u1-q2',
        prompt: '¿Cuál es una diferencia real entre `let mut` y el *shadowing* con `let`?',
        codeSnippet: ['let dato = "Rust";', 'let dato = dato.len();'].join('\n'),
        options: [
          'El shadowing permite reutilizar el nombre cambiando el tipo del valor y manteniendo la inmutabilidad.',
          '`let mut` permite cambiar el tipo de la variable libremente en tiempo de ejecución.',
          'El shadowing solo funciona con constantes `const`.',
          '`let mut` crea una copia en un nuevo ámbito y oculta la anterior.',
        ],
        correctIndex: 0,
        explanation:
          'Con `let mut` solo puedes reasignar valores del mismo tipo; con shadowing (`let`), creas un nuevo enlace inmutable que incluso puede tener otro tipo (`&str` a `usize`).',
      },
      {
        id: 'rust-u1-q3',
        prompt: '¿Por qué falla al compilar `let suma = 5_i32 + 2.5_f64;` en Rust?',
        options: [
          'Porque `5_i32` es demasiado pequeño para un número decimal.',
          'Porque los literales numéricos no pueden usar guiones bajos.',
          'Porque Rust no realiza conversiones implícitas entre enteros (`i32`) y flotantes (`f64`).',
          'Porque el operador `+` solo acepta variables `mut`.',
        ],
        correctIndex: 2,
        explanation:
          'Rust exige coincidencia explícita de tipos en operaciones aritméticas; para sumarlos debes convertir explícitamente con `as f64`.',
      },
      {
        id: 'rust-u1-q4',
        prompt: '¿Qué ocurre si añades un punto y coma `;` al final de la última línea de esta función?',
        codeSnippet: ['fn doble(x: i32) -> i32 {', '    x * 2;', '}'].join('\n'),
        options: [
          'El compilador lo ignora y devuelve `x * 2` normalmente.',
          'La función devuelve `0` por defecto.',
          'El programa entra en un bucle infinito al ejecutar `doble`.',
          'La función pasa a devolver `()` y falla la compilación porque la firma promete `i32`.',
        ],
        correctIndex: 3,
        explanation:
          'Añadir `;` transforma una expresión en una sentencia de tipo unidad `()`, lo que contradice el retorno `-> i32`.',
      },
      {
        id: 'rust-u1-q5',
        prompt: '¿Qué valores produce el rango `for i in 1..4` en Rust?',
        options: [
          '`1, 2, 3` (excluye el extremo superior `4`).',
          '`1, 2, 3, 4` (incluye ambos extremos).',
          '`0, 1, 2, 3`.',
          '`4, 3, 2, 1`.',
        ],
        correctIndex: 0,
        explanation: '`a..b` es un rango semiabierto `[a, b)`; para incluir `4` se debe escribir `1..=4`.',
      },
    ],
    practicalTasks: [
      {
        id: 'rust-u1-p1',
        title: 'Calculadora de consumo eléctrico',
        prompt:
          'Declara `const TARIFA_KWH: f64 = 0.20;`. Define una función `costo_total(kwh: u32) -> f64` que devuelva `(kwh as f64) * TARIFA_KWH`. En `main`, calcula el costo para `125` kWh e imprime `Factura: 25.00 EUR`.',
        hint: 'Multiplica `kwh as f64` por `TARIFA_KWH` sin punto y coma final en `costo_total`.',
        initialCode: [
          '// Declara const TARIFA_KWH y fn costo_total',
          '',
          'fn main() {',
          '    // Calcula e imprime para 125 kWh',
          '}',
        ].join('\n'),
        expectedOutput: 'Factura: 25.00 EUR',
        referenceSolution: [
          'const TARIFA_KWH: f64 = 0.20;',
          '',
          'fn costo_total(kwh: u32) -> f64 {',
          '    (kwh as f64) * TARIFA_KWH',
          '}',
          '',
          'fn main() {',
          '    let total = costo_total(125);',
          '    println!("Factura: {:.2} EUR", total);',
          '}',
        ].join('\n'),
        mustContain: ['const TARIFA_KWH: f64', 'fn costo_total(', 'as f64', '{:.2}'],
      },
      {
        id: 'rust-u1-p2',
        title: 'Evaluador de progreso semanal',
        prompt:
          'Dado el arreglo `puntos: [i32; 5] = [10, 15, 20, 10, 25]`, súmalos usando un bucle `for` en una variable mutable `total`. Luego usa `if` como expresión para asignar `"Aprobado"` si `total >= 70` o `"Repaso"` en caso contrario. Imprime `Total: 80 | Estado: Aprobado`.',
        hint: 'Recorre con `for p in puntos { total += p; }` y luego `let estado = if total >= 70 { "Aprobado" } else { "Repaso" };`.',
        initialCode: [
          'fn main() {',
          '    let puntos: [i32; 5] = [10, 15, 20, 10, 25];',
          '    // Suma con for, evalúa estado con if y muestra el resultado',
          '}',
        ].join('\n'),
        expectedOutput: 'Total: 80 | Estado: Aprobado',
        referenceSolution: [
          'fn main() {',
          '    let puntos: [i32; 5] = [10, 15, 20, 10, 25];',
          '    let mut total = 0;',
          '    for p in puntos {',
          '        total += p;',
          '    }',
          '    let estado = if total >= 70 { "Aprobado" } else { "Repaso" };',
          '    println!("Total: {} | Estado: {}", total, estado);',
          '}',
        ].join('\n'),
        mustContain: ['for ', '= if total'],
      },
    ],
  },
};
