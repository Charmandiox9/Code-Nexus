import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit5: SectionSeed = {
  concept: {
    slug: 'css-grid-y-layouts',
    title: 'Maquetación bidimensional con CSS Grid',
    description:
      'Domina CSS Grid bidimensional: pistas con fr, repeat() y minmax(), posicionamiento por líneas y áreas nombradas, grillas automáticas con auto-fit/auto-fill, place-items/place-content, combinación Grid + Flexbox y subgrid.',
    orderIndex: 5,
  },
  lessons: [
    {
      title: 'Retículas con fr, repeat() y minmax() (display: grid, grid-template-columns, grid-template-rows, gap)',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 200,
      content: {
        context:
          'Mientras Flexbox brilla alineando elementos en una fila o una columna a la vez, una interfaz de panel o galería exige alinear simultáneamente filas y columnas en dos dimensiones. CSS Grid permite definir toda la estructura desde el contenedor padre sin contenedores envolventes extra.',
        theory: [
          'Al aplicar `display: grid` en un contenedor padre, sus hijos directos se colocan automáticamente en las celdas de la retícula definida por:\n- **`grid-template-columns`**: especifica el ancho de cada columna (*track*). Ejemplo: `220px 1fr 2fr` crea una primera columna fija de `220px`, y divide el resto del espacio disponible en `1/3` y `2/3`.\n- **`grid-template-rows`**: especifica la altura de las filas explícitas (las filas extra generadas automáticamente se controlan con `grid-auto-rows`).\n- **La unidad `fr` (*fraction*)**: representa una fracción del **espacio libre disponible** después de descontar pistas fijas (`px`, `rem`) y `gap`. A diferencia de `%`, `repeat(3, 1fr)` con `gap: 20px` nunca desborda el `100%` del contenedor.\n- **`repeat(cantidad, tamaño)`**: abrevia columnas repetidas, por ejemplo `repeat(4, 1fr)`.\n- **`minmax(min, max)`**: fija un rango para una pista, por ejemplo `grid-template-columns: minmax(180px, 260px) 1fr;`, impidiendo que una barra lateral colapse por debajo de `180px` o crezca más allá de `260px`.\n- **`gap` (`row-gap` / `column-gap`)**: separa filas y columnas de la retícula sin tocar márgenes de las celdas.',
        ].join('\n\n'),
        comparison: [
          '- **Usar `33.33%` en lugar de `1fr` cuando hay `gap`**: `repeat(3, 33.33%)` más `gap: 16px` excede el `100%` del contenedor y provoca barra horizontal; `repeat(3, 1fr)` descuenta el `gap` automáticamente.',
          '- **Esperar que `1fr` impida desbordamientos de contenido muy ancho**: por defecto `1fr` equivale a `minmax(auto, 1fr)`, por lo que una palabra o `<pre>` sin salto puede ensanchar la columna; usa `minmax(0, 1fr)` cuando necesites que la columna pueda encoger por completo.',
          '- **Confundir `grid-template-rows` con `grid-auto-rows`**: `grid-template-rows: 100px` solo afecta a la primera fila explícita; si llegan 6 ítems en 2 columnas, las filas 2 y 3 usarán `auto` salvo que declares `grid-auto-rows: 100px`.',
        ].join('\n'),
        instructions:
          'Definir estructuras bidimensionales explícitas de filas y columnas con display: grid, repartir el espacio disponible con la unidad fraccional fr, evitar repeticiones mediante repeat() y acotar pistas flexibles con minmax().',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#grid').display === 'grid'",
        previewHtml:
          '<div id="grid" class="layout" style="width: 500px;"><aside id="col1">Menú</aside><main id="col2">Principal</main><aside id="col3">Detalle</aside></div>',
        examples: [
          {
            id: 'css-u5-l1-example-1',
            title: 'Retícula mixta fija + fraccional sin desbordamiento',
            explanation:
              'Reserva `160px` para la columna izquierda, descuenta los `gap` y divide el resto en proporción `1fr 2fr`.',
            code: [
              '.layout {',
              '  display: grid;',
              '  grid-template-columns: 160px 1fr 2fr;',
              '  gap: 20px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#grid').display === 'grid'",
              "getBoundingClientRect('#col1').width === 160",
              "getBoundingClientRect('#col2').width === 100",
              "getBoundingClientRect('#col3').width === 200",
            ].join('\n'),
            previewHtml:
              '<div id="grid" class="layout" style="width: 500px;"><aside id="col1">Menú</aside><main id="col2">Principal</main><aside id="col3">Detalle</aside></div>',
          },
          {
            id: 'css-u5-l1-example-2',
            title: 'Columnas con repeat(), minmax() y altura uniforme de filas',
            explanation:
              'Usa `minmax(0, 1fr)` para permitir compresión segura y `grid-auto-rows: 100px` para filas implícitas uniformes.',
            code: [
              '.tablero {',
              '  display: grid;',
              '  grid-template-columns: repeat(2, minmax(0, 1fr));',
              '  grid-auto-rows: 100px;',
              '  gap: 20px 16px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#galeria').display === 'grid'",
              "getComputedStyle('#galeria').rowGap === '20px'",
              "getComputedStyle('#galeria').columnGap === '16px'",
              "getBoundingClientRect('#galeria > div').height === 100",
            ].join('\n'),
            previewHtml:
              '<section id="galeria" class="tablero" style="width: 640px;"><div>1</div><div>2</div><div>3</div><div>4</div></section>',
          },
        ],
        exercises: [
          {
            id: 'css-u5-l1-ex1',
            title: 'Crear retícula de tres columnas iguales con repeat()',
            prompt:
              'Sobre `<div id="rejilla" class="tres-cols" style="width: 340px;"><div id="a">1</div><div id="b">2</div><div id="c">3</div></div>`, define `.tres-cols` con `display: grid`, `grid-template-columns: repeat(3, 1fr)` y `gap: 20px`.',
            hint: 'Usa `grid-template-columns: repeat(3, 1fr);` y `gap: 20px;`.',
            initialCode: ['.tres-cols {', '  /* display, grid-template-columns y gap */', '}'].join('\n'),
            expectedOutput: [
              "getComputedStyle('#rejilla').display === 'grid'",
              "getBoundingClientRect('#a').width === 100",
              "getBoundingClientRect('#b').width === 100",
              "getBoundingClientRect('#c').width === 100",
            ].join('\n'),
            previewHtml:
              '<div id="rejilla" class="tres-cols" style="width: 340px;"><div id="a">1</div><div id="b">2</div><div id="c">3</div></div>',
            referenceSolution: [
              '.tres-cols {',
              '  display: grid;',
              '  grid-template-columns: repeat(3, 1fr);',
              '  gap: 20px;',
              '}',
            ].join('\n'),
            mustContain: ['display: grid', 'repeat(3, 1fr)', 'gap: 20px'],
            mustNotContain: ['100px'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.tres-cols',
                  property: 'display',
                  valueIncludes: 'grid',
                },
                {
                  selector: '.tres-cols',
                  property: 'grid-template-columns',
                  valueIncludes: 'repeat(3, 1fr)',
                },
                {
                  selector: '.tres-cols',
                  property: 'gap',
                  valueIncludes: '20px',
                },
              ],
            },
          },
          {
            id: 'css-u5-l1-ex2',
            title: 'Barra lateral acotada con minmax() y contenido principal 1fr',
            prompt:
              'Sobre `<div id="shell" class="app-grid" style="width: 620px;"><aside id="side">Nav</aside><main id="body">Contenido</main></div>`, configura `.app-grid` con `display: grid`, `grid-template-columns: minmax(180px, 220px) 1fr`, `grid-template-rows: 160px` y `gap: 20px`.',
            hint: '`grid-template-columns: minmax(180px, 220px) 1fr;`.',
            initialCode: [
              '.app-grid {',
              '  /* Configura columnas con minmax(), fila de 160px y gap */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#side').width === 220",
              "getBoundingClientRect('#body').width === 380",
              "getBoundingClientRect('#side').height === 160",
            ].join('\n'),
            previewHtml:
              '<div id="shell" class="app-grid" style="width: 620px;"><aside id="side">Nav</aside><main id="body">Contenido</main></div>',
            referenceSolution: [
              '.app-grid {',
              '  display: grid;',
              '  grid-template-columns: minmax(180px, 220px) 1fr;',
              '  grid-template-rows: 160px;',
              '  gap: 20px;',
              '}',
            ].join('\n'),
            mustContain: ['minmax(180px, 220px)', '1fr', 'grid-template-rows: 160px'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.app-grid',
                  property: 'display',
                  valueIncludes: 'grid',
                },
                {
                  selector: '.app-grid',
                  property: 'grid-template-columns',
                  valueIncludes: 'minmax(180px, 220px) 1fr',
                },
                {
                  selector: '.app-grid',
                  property: 'grid-template-rows',
                  valueIncludes: '160px',
                },
                {
                  selector: '.app-grid',
                  property: 'gap',
                  valueIncludes: '20px',
                },
              ],
            },
          },
          {
            id: 'css-u5-l1-ex3',
            title: 'Reparar desbordamiento horizontal por porcentajes más gap',
            prompt:
              'Sobre `<div id="panel" class="cuadricula" style="width: 400px;"><div id="i1">Uno</div><div id="i2">Dos</div><div id="i3">Tres</div><div id="i4">Cuatro</div></div>`, el código usa `repeat(2, 50%)` con `gap: 24px`, haciendo que el contenido exceda los `400px`. Cambia las columnas a `repeat(2, minmax(0, 1fr))` y fija `grid-auto-rows: 90px`.',
            hint: 'Usa `grid-template-columns: repeat(2, minmax(0, 1fr));` y añade `grid-auto-rows: 90px;`.',
            initialCode: [
              '.cuadricula {',
              '  display: grid;',
              '  grid-template-columns: repeat(2, 50%);',
              '  gap: 24px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "document.querySelector('#panel').scrollWidth <= 400",
              "getBoundingClientRect('#i1').width === 188",
              "getBoundingClientRect('#i3').height === 90",
            ].join('\n'),
            previewHtml:
              '<div id="panel" class="cuadricula" style="width: 400px;"><div id="i1">Uno</div><div id="i2">Dos</div><div id="i3">Tres</div><div id="i4">Cuatro</div></div>',
            referenceSolution: [
              '.cuadricula {',
              '  display: grid;',
              '  grid-template-columns: repeat(2, minmax(0, 1fr));',
              '  grid-auto-rows: 90px;',
              '  gap: 24px;',
              '}',
            ].join('\n'),
            mustContain: ['minmax(0, 1fr)', 'grid-auto-rows: 90px'],
            mustNotContain: ['50%'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.cuadricula',
                  property: 'grid-template-columns',
                  valueIncludes: 'repeat(2, minmax(0, 1fr))',
                },
                {
                  selector: '.cuadricula',
                  property: 'grid-auto-rows',
                  valueIncludes: '90px',
                },
              ],
            },
          },
          {
            id: 'css-u5-l1-ex4',
            title: 'Tablero asimétrico de métricas con filas explícitas y separación dual',
            prompt:
              'Sobre `<section id="m" class="metricas" style="width: 520px;"><div id="m1">A</div><div id="m2">B</div><div id="m3">C</div><div id="m4">D</div></section>`, define `.metricas` con `display: grid`, 2 columnas `grid-template-columns: 1fr 2fr`, `grid-template-rows: 80px 120px`, y `gap: 16px 20px` (16px entre filas y 20px entre columnas).',
            hint: 'El shorthand es `gap: 16px 20px;` (primero filas, luego columnas).',
            initialCode: [
              '.metricas {',
              '  /* 2 columnas (1fr 2fr), 2 filas (80px 120px) y gap 16px 20px */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "Math.round(getBoundingClientRect('#m1').width) === 167",
              "Math.round(getBoundingClientRect('#m2').width) === 333",
              "getBoundingClientRect('#m1').height === 80",
              "getBoundingClientRect('#m3').height === 120",
              "getComputedStyle('#m').rowGap === '16px'",
              "getComputedStyle('#m').columnGap === '20px'",
            ].join('\n'),
            previewHtml:
              '<section id="m" class="metricas" style="width: 520px;"><div id="m1">A</div><div id="m2">B</div><div id="m3">C</div><div id="m4">D</div></section>',
            referenceSolution: [
              '.metricas {',
              '  display: grid;',
              '  grid-template-columns: 1fr 2fr;',
              '  grid-template-rows: 80px 120px;',
              '  gap: 16px 20px;',
              '}',
            ].join('\n'),
            mustContain: ['grid-template-columns: 1fr 2fr', 'grid-template-rows: 80px 120px', 'gap:'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.metricas',
                  property: 'display',
                  valueIncludes: 'grid',
                },
                {
                  selector: '.metricas',
                  property: 'grid-template-columns',
                  valueIncludes: '1fr 2fr',
                },
                {
                  selector: '.metricas',
                  property: 'grid-template-rows',
                  valueIncludes: '80px 120px',
                },
                {
                  selector: '.metricas',
                  property: 'gap',
                  valueRegex: '16px\\s+20px',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Posicionamiento por líneas y áreas nombradas (grid-column, grid-row, grid-template-areas, grid-area)',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 200,
      content: {
        context:
          'En una estructura clásica de aplicación (cabecera superior completa, barra lateral izquierda, contenido principal y pie inferior) o en un diseño editorial tipo *bento*, ciertos bloques ocupan dos columnas o dos filas. Grid permite describir ese mapa visual directamente en CSS sin alterar el orden semántico del HTML.',
        theory: [
          'CSS Grid numera las líneas divisorias desde `1` en el borde inicial (o `-1` desde el borde final). Un ítem puede colocarse explícitamente usando:\n- **`grid-column: 1 / 3;`** (o **`grid-column: span 2;`**): ocupa desde la línea `1` hasta la `3` (2 columnas de ancho). `1 / -1` abarca todas las columnas explícitas de extremo a extremo.\n- **`grid-row: 1 / span 2;`**: comienza en la línea de fila `1` y abarca `2` filas hacia abajo.',
          'Para estructuras de página completas, **`grid-template-areas`** ofrece un mapa ASCII sumamente claro:\n```css\n.pagina {\n  display: grid;\n  grid-template-columns: 220px 1fr;\n  grid-template-areas:\n    "cabecera cabecera"\n    "barra    principal"\n    "pie      pie";\n}\n```\nCada hijo se asigna al área correspondiente mediante **`grid-area: cabecera;`** (sin comillas). Usar un punto `.` dentro de `grid-template-areas` deja una celda vacía intencionalmente. Cada área nombrada debe formar siempre un **rectángulo continuo** (nunca en forma de "L").',
        ].join('\n\n'),
        comparison: [
          '- **Poner comillas en `grid-area`**: `grid-area: "cabecera";` es inválido; en `grid-template-areas` las filas van entre comillas, pero en el hijo se escribe `grid-area: cabecera;` sin comillas.',
          '- **Crear áreas en forma de "L" o no rectangulares**: el navegador descarta por completo la declaración `grid-template-areas` si una misma palabra aparece formando una L o dos bloques separados.',
          '- **Confundir `grid-column: span 2` con `grid-column: 2`**: `grid-column: 2` coloca el ítem en la columna 2 (1 celda), mientras `span 2` hace que abarque **2 pistas**.',
        ].join('\n'),
        instructions:
          'Expandir ítems a lo largo de múltiples columnas o filas mediante números de línea (grid-column, grid-row, span) y diseñar maquetaciones legibles mediante mapas textuales grid-template-areas y grid-area.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getBoundingClientRect('#hero').width === 220",
        previewHtml:
          '<div id="bento" class="bento" style="width: 340px;"><div id="hero">Hero</div><div id="b2">2</div><div id="b3">3</div></div>',
        examples: [
          {
            id: 'css-u5-l2-example-1',
            title: 'Tarjeta destacada con grid-column: span 2 y grid-row: span 2',
            explanation:
              'Expande `#hero` a través de 2 columnas y 2 filas incluyendo los `gap` intermedios.',
            code: [
              '.bento {',
              '  display: grid;',
              '  grid-template-columns: repeat(3, 100px);',
              '  grid-auto-rows: 80px;',
              '  gap: 20px;',
              '}',
              '',
              '#hero {',
              '  grid-column: span 2;',
              '  grid-row: span 2;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#hero').width === 220",
              "getBoundingClientRect('#hero').height === 180",
            ].join('\n'),
            previewHtml:
              '<div id="bento" class="bento" style="width: 340px;"><div id="hero">Hero</div><div id="b2">2</div><div id="b3">3</div></div>',
          },
          {
            id: 'css-u5-l2-example-2',
            title: 'Estructura completa con grid-template-areas',
            explanation:
              'Define un esqueleto de aplicación completo asignando regiones rectangulares por nombre.',
            code: [
              '.shell {',
              '  display: grid;',
              '  grid-template-columns: 180px 1fr;',
              '  grid-template-rows: 60px 200px 50px;',
              '  grid-template-areas:',
              '    "hdr hdr"',
              '    "nav main"',
              '    "ftr ftr";',
              '}',
              '',
              '#h { grid-area: hdr; }',
              '#s { grid-area: nav; }',
              '#m { grid-area: main; }',
              '#f { grid-area: ftr; }',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#h').width === 600",
              "getBoundingClientRect('#s').width === 180",
              "getBoundingClientRect('#m').width === 420",
              "getBoundingClientRect('#f').width === 600",
            ].join('\n'),
            previewHtml:
              '<div id="app" class="shell" style="width: 600px;"><header id="h">H</header><aside id="s">S</aside><main id="m">M</main><footer id="f">F</footer></div>',
          },
        ],
        exercises: [
          {
            id: 'css-u5-l2-ex1',
            title: 'Expandir encabezado de extremo a extremo con 1 / -1',
            prompt:
              'Sobre `<div class="tablero" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 320px;"><header id="cab" class="full">Título</header><div>1</div><div>2</div><div>3</div></div>`, haz que `.full` abarque todas las columnas desde la primera línea hasta la última con `grid-column: 1 / -1;`.',
            hint: 'Escribe `grid-column: 1 / -1;`.',
            initialCode: ['.full {', '  /* Abarca de la línea 1 a la -1 */', '}'].join('\n'),
            expectedOutput: "getBoundingClientRect('#cab').width === 320",
            previewHtml:
              '<div class="tablero" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 320px;"><header id="cab" class="full">Título</header><div>1</div><div>2</div><div>3</div></div>',
            referenceSolution: ['.full {', '  grid-column: 1 / -1;', '}'].join('\n'),
            mustContain: ['grid-column: 1 / -1'],
            mustNotContain: ['width: 100%'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.full',
                  property: 'grid-column',
                  valueIncludes: '1 / -1',
                },
              ],
            },
          },
          {
            id: 'css-u5-l2-ex2',
            title: 'Maquetar página clásica mediante grid-template-areas',
            prompt:
              'Sobre `<div class="pagina" style="width: 500px;"><header id="top" class="hdr">Top</header><aside id="lat" class="nav">Nav</aside><main id="cen" class="main">Main</main><footer id="bot" class="ftr">Pie</footer></div>`, configura `.pagina` con `display: grid`, `grid-template-columns: 150px 1fr`, `grid-template-rows: 50px 150px 40px` y `grid-template-areas` con `"hdr hdr"`, `"nav main"` y `"ftr ftr"`; asigna cada `grid-area` en `.hdr`, `.nav`, `.main` y `.ftr`.',
            hint: 'Recuerda que `grid-area` no lleva comillas en el nombre del área.',
            initialCode: [
              '.pagina {',
              '  /* grid, columnas, filas y areas */',
              '}',
              '',
              '/* Asigna grid-area a .hdr, .nav, .main y .ftr */',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#top').width === 500",
              "getBoundingClientRect('#lat').width === 150",
              "getBoundingClientRect('#cen').width === 350",
              "getBoundingClientRect('#bot').width === 500",
            ].join('\n'),
            previewHtml:
              '<div class="pagina" style="width: 500px;"><header id="top" class="hdr">Top</header><aside id="lat" class="nav">Nav</aside><main id="cen" class="main">Main</main><footer id="bot" class="ftr">Pie</footer></div>',
            referenceSolution: [
              '.pagina {',
              '  display: grid;',
              '  grid-template-columns: 150px 1fr;',
              '  grid-template-rows: 50px 150px 40px;',
              '  grid-template-areas:',
              '    "hdr hdr"',
              '    "nav main"',
              '    "ftr ftr";',
              '}',
              '',
              '.hdr { grid-area: hdr; }',
              '.nav { grid-area: nav; }',
              '.main { grid-area: main; }',
              '.ftr { grid-area: ftr; }',
            ].join('\n'),
            mustContain: ['grid-template-areas:', 'grid-area:'],
            mustNotContain: ['"hdr";'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.pagina',
                  property: 'grid-template-areas',
                  valueIncludes: 'hdr',
                },
                {
                  selector: '.hdr',
                  property: 'grid-area',
                  valueIncludes: 'hdr',
                },
                {
                  selector: '.nav',
                  property: 'grid-area',
                  valueIncludes: 'nav',
                },
                {
                  selector: '.main',
                  property: 'grid-area',
                  valueIncludes: 'main',
                },
                {
                  selector: '.ftr',
                  property: 'grid-area',
                  valueIncludes: 'ftr',
                },
              ],
            },
          },
          {
            id: 'css-u5-l2-ex3',
            title: 'Reparar mapa grid-template-areas inválido por comillas y forma en "L"',
            prompt:
              'Sobre `<div id="wrap" class="layout-roto" style="width: 400px;"><header id="a">A</header><section id="b">B</section><footer id="c">C</footer></div>`, la definición actual forma una `"L"` con `"a"` y pone comillas en `grid-area: "a"`. Corrígela para tener 2 columnas `1fr 1fr`, fila 1 `"a a"`, fila 2 `"b c"` y `grid-area` sin comillas.',
            hint: 'Cambia `"a b"` por `"b c"` y quita las comillas de `grid-area: a;`.',
            initialCode: [
              '.layout-roto {',
              '  display: grid;',
              '  grid-template-columns: 1fr 1fr;',
              '  grid-template-rows: 60px 80px;',
              '  grid-template-areas:',
              '    "a a"',
              '    "a b";',
              '}',
              '',
              '#a { grid-area: "a"; }',
              '#b { grid-area: b; }',
              '#c { grid-area: c; }',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#a').width === 400",
              "getBoundingClientRect('#b').width === 200",
              "getBoundingClientRect('#c').width === 200",
            ].join('\n'),
            previewHtml:
              '<div id="wrap" class="layout-roto" style="width: 400px;"><header id="a">A</header><section id="b">B</section><footer id="c">C</footer></div>',
            referenceSolution: [
              '.layout-roto {',
              '  display: grid;',
              '  grid-template-columns: 1fr 1fr;',
              '  grid-template-rows: 60px 80px;',
              '  grid-template-areas:',
              '    "a a"',
              '    "b c";',
              '}',
              '',
              '#a { grid-area: a; }',
              '#b { grid-area: b; }',
              '#c { grid-area: c; }',
            ].join('\n'),
            mustContain: ['"a a"', '"b c"', 'grid-area: a'],
            mustNotContain: ['"a";', '"a b"'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.layout-roto',
                  property: 'grid-template-areas',
                  valueIncludes: '"b c"',
                },
                {
                  selector: '#a',
                  property: 'grid-area',
                  valueRegex: '^a$',
                },
              ],
            },
          },
          {
            id: 'css-u5-l2-ex4',
            title: 'Mosaico editorial combinando span en columnas y filas',
            prompt:
              'Sobre `<div class="mosaico" style="width: 340px;"><div id="p1" class="dest">Principal</div><div id="p2" class="lado">Lado</div><div id="p3" class="base">Base</div></div>`, configura `.mosaico` con `display: grid`, `grid-template-columns: repeat(3, 100px)`, `grid-auto-rows: 60px` y `gap: 20px`. Posiciona `.dest` en `grid-column: 1 / span 2; grid-row: 1 / span 2;`, `.lado` en `grid-column: 3; grid-row: 1 / span 2;` y `.base` en `grid-column: 2 / -1; grid-row: 3;`.',
            hint: 'En `.base` declara `grid-column: 2 / -1; grid-row: 3;`.',
            initialCode: [
              '.mosaico { /* grid 3x100px, filas 60px, gap 20px */ }',
              '.dest { /* col 1 span 2, row 1 span 2 */ }',
              '.lado { /* col 3, row 1 span 2 */ }',
              '.base { /* col 2 / -1, row 3 */ }',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#p1').width === 220",
              "getBoundingClientRect('#p1').height === 140",
              "getBoundingClientRect('#p2').width === 100",
              "getBoundingClientRect('#p2').height === 140",
              "getBoundingClientRect('#p3').width === 220",
              "getBoundingClientRect('#p3').left > getBoundingClientRect('#p1').left",
            ].join('\n'),
            previewHtml:
              '<div class="mosaico" style="width: 340px;"><div id="p1" class="dest">Principal</div><div id="p2" class="lado">Lado</div><div id="p3" class="base">Base</div></div>',
            referenceSolution: [
              '.mosaico {',
              '  display: grid;',
              '  grid-template-columns: repeat(3, 100px);',
              '  grid-auto-rows: 60px;',
              '  gap: 20px;',
              '}',
              '',
              '.dest {',
              '  grid-column: 1 / span 2;',
              '  grid-row: 1 / span 2;',
              '}',
              '',
              '.lado {',
              '  grid-column: 3;',
              '  grid-row: 1 / span 2;',
              '}',
              '',
              '.base {',
              '  grid-column: 2 / -1;',
              '  grid-row: 3;',
              '}',
            ].join('\n'),
            mustContain: ['grid-column:', 'grid-row:', 'span 2'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.mosaico',
                  property: 'grid-template-columns',
                  valueIncludes: 'repeat(3, 100px)',
                },
                {
                  selector: '.dest',
                  property: 'grid-column',
                  valueIncludes: '1 / span 2',
                },
                {
                  selector: '.dest',
                  property: 'grid-row',
                  valueIncludes: '1 / span 2',
                },
                {
                  selector: '.lado',
                  property: 'grid-column',
                  valueIncludes: '3',
                },
                {
                  selector: '.base',
                  property: 'grid-column',
                  valueIncludes: '2 / -1',
                },
                {
                  selector: '.base',
                  property: 'grid-row',
                  valueIncludes: '3',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Grillas responsivas automáticas (auto-fit vs auto-fill, minmax(240px, 1fr))',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 220,
      content: {
        context:
          'En catálogos de cursos o tarjetas de productos quieres que quepan 4 columnas en monitores amplios, 2 en tabletas y 1 en teléfonos sin escribir reglas por cada punto de quiebre. `repeat(auto-fit, minmax(...))` logra diseño intrínseco adaptable en una sola línea.',
        theory: [
          'Al combinar `repeat()` con las palabras clave **`auto-fill`** o **`auto-fit`** y **`minmax(min, 1fr)`**, el navegador calcula cuántas columnas de al menos `min` píxeles caben en el contenedor y reparte el espacio restante con `1fr`:\n```css\ngrid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));\n```',
          'La diferencia clave aparece cuando **hay menos ítems que columnas posibles** en una pantalla ancha (por ejemplo, 2 tarjetas en un espacio donde cabrían 4):\n- **`auto-fill`**: conserva las pistas vacías de la fila como columnas reservadas; las 2 tarjetas ocupan solo la mitad izquierda y dejan hueco vacío a la derecha.\n- **`auto-fit`**: **colapsa a `0` las pistas vacías**, permitiendo que las 2 tarjetas existentes se expandan (`1fr`) hasta llenar todo el ancho disponible de la fila.',
          'Además, envolver el mínimo con **`min(240px, 100%)`** garantiza que en un móvil de `200px` o `320px` (o contenedor angosto) el mínimo nunca supere al `100%` del contenedor, previniendo scroll horizontal indeseado.',
        ].join('\n\n'),
        comparison: [
          '- **Escribir `minmax(280px, 1fr)` sin `min(280px, 100%)` en contenedores estrechos**: si el contenedor mide `240px`, la pista mínima de `280px` desborda `40px` hacia afuera.',
          '- **Confundir `auto-fit` con `auto-fill` cuando hay pocos ítems**: si esperas tarjetas de ancho máximo fijo aunque solo haya 1 o 2 elementos, `auto-fit` las estirará al `100%` mientras `auto-fill` mantendrá el tamaño de pista de grilla.',
          '- **Usar `auto-fit` con pistas fijas sin `1fr`**: `repeat(auto-fit, 200px)` no estira las columnas; el crecimiento requiere `minmax(..., 1fr)`.',
        ].join('\n'),
        instructions:
          'Crear galerías y cuadrículas de tarjetas que ajustan automáticamente su número de columnas según el espacio disponible sin múltiples @media, diferenciando auto-fit de auto-fill y evitando desbordamientos con min(240px, 100%).',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getBoundingClientRect('#f1').width === 290",
        previewHtml: '<div id="fit" class="galeria-fit" style="width: 600px;"><div id="f1">1</div><div id="f2">2</div></div>',
        examples: [
          {
            id: 'css-u5-l3-example-1',
            title: 'Galería fluida con auto-fit expandiendo ítems disponibles',
            explanation:
              'Con `auto-fit`, las dos pistas vacías colapsan y las 2 tarjetas se expanden a `290px` cada una.',
            code: [
              '.galeria-fit {',
              '  display: grid;',
              '  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));',
              '  gap: 20px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#f1').width === 290",
              "getBoundingClientRect('#f2').width === 290",
            ].join('\n'),
            previewHtml:
              '<div id="fit" class="galeria-fit" style="width: 600px;"><div id="f1">1</div><div id="f2">2</div></div>',
          },
          {
            id: 'css-u5-l3-example-2',
            title: 'Retícula con auto-fill preservando huecos vacíos',
            explanation:
              'Con `auto-fill`, se reservan las 4 pistas de `145px` aunque solo existan 2 elementos.',
            code: [
              '.galeria-fill {',
              '  display: grid;',
              '  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));',
              '  gap: 20px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#l1').width === 145",
              "getBoundingClientRect('#l2').width === 145",
            ].join('\n'),
            previewHtml:
              '<div id="fill" class="galeria-fill" style="width: 640px;"><div id="l1">1</div><div id="l2">2</div></div>',
          },
        ],
        exercises: [
          {
            id: 'css-u5-l3-ex1',
            title: 'Cuadrícula fluida básica con auto-fit',
            prompt:
              'Sobre `<div id="catalogo" class="grid-auto" style="width: 500px;"><div id="c1">A</div><div id="c2">B</div></div>`, configura `.grid-auto` con `display: grid`, `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` y `gap: 20px` para que ambos ítems llenen la fila (`240px` cada uno).',
            hint: '`grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));`.',
            initialCode: ['.grid-auto {', '  /* grid con auto-fit y minmax(200px, 1fr) */', '}'].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#c1').width === 240",
              "getBoundingClientRect('#c2').width === 240",
            ].join('\n'),
            previewHtml:
              '<div id="catalogo" class="grid-auto" style="width: 500px;"><div id="c1">A</div><div id="c2">B</div></div>',
            referenceSolution: [
              '.grid-auto {',
              '  display: grid;',
              '  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));',
              '  gap: 20px;',
              '}',
            ].join('\n'),
            mustContain: ['auto-fit', 'minmax(200px, 1fr)', 'gap: 20px'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.grid-auto',
                  property: 'display',
                  valueIncludes: 'grid',
                },
                {
                  selector: '.grid-auto',
                  property: 'grid-template-columns',
                  valueIncludes: 'repeat(auto-fit, minmax(200px, 1fr))',
                },
                {
                  selector: '.grid-auto',
                  property: 'gap',
                  valueIncludes: '20px',
                },
              ],
            },
          },
          {
            id: 'css-u5-l3-ex2',
            title: 'Preservar ancho de columna con auto-fill cuando faltan ítems',
            prompt:
              'Sobre `<div id="estante" class="grid-fill" style="width: 620px;"><div id="e1">Item 1</div></div>`, configura `.grid-fill` con `display: grid`, `grid-template-columns: repeat(auto-fill, minmax(140px, 1fr))` y `gap: 20px`, dejando pistas vacías reservadas a la derecha de `#e1`.',
            hint: 'Usa `repeat(auto-fill, minmax(140px, 1fr))`.',
            initialCode: ['.grid-fill {', '  /* grid con auto-fill y minmax(140px, 1fr) */', '}'].join('\n'),
            expectedOutput: "getBoundingClientRect('#e1').width === 140",
            previewHtml: '<div id="estante" class="grid-fill" style="width: 620px;"><div id="e1">Item 1</div></div>',
            referenceSolution: [
              '.grid-fill {',
              '  display: grid;',
              '  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));',
              '  gap: 20px;',
              '}',
            ].join('\n'),
            mustContain: ['auto-fill', 'minmax(140px, 1fr)'],
            mustNotContain: ['auto-fit'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.grid-fill',
                  property: 'display',
                  valueIncludes: 'grid',
                },
                {
                  selector: '.grid-fill',
                  property: 'grid-template-columns',
                  valueIncludes: 'repeat(auto-fill, minmax(140px, 1fr))',
                },
                {
                  selector: '.grid-fill',
                  property: 'gap',
                  valueIncludes: '20px',
                },
              ],
            },
          },
          {
            id: 'css-u5-l3-ex3',
            title: 'Blindar grilla contra desbordamiento en contenedores estrechos con min()',
            prompt:
              'Sobre `<div id="movil" class="cards-seguras" style="width: 220px;"><div id="m1">Tarjeta 1</div><div id="m2">Tarjeta 2</div></div>`, la regla `minmax(260px, 1fr)` desborda los `220px` del móvil. Envuelve `260px` en `min(260px, 100%)` para que cada tarjeta mida `220px` sin desbordar.',
            hint: 'Sustituye `260px` por `min(260px, 100%)` dentro de `minmax(...)`.',
            initialCode: [
              '.cards-seguras {',
              '  display: grid;',
              '  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));',
              '  gap: 16px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "document.querySelector('#movil').scrollWidth <= 220",
              "getBoundingClientRect('#m1').width === 220",
              "getBoundingClientRect('#m2').top > getBoundingClientRect('#m1').bottom",
            ].join('\n'),
            previewHtml:
              '<div id="movil" class="cards-seguras" style="width: 220px;"><div id="m1">Tarjeta 1</div><div id="m2">Tarjeta 2</div></div>',
            referenceSolution: [
              '.cards-seguras {',
              '  display: grid;',
              '  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));',
              '  gap: 16px;',
              '}',
            ].join('\n'),
            mustContain: ['min(260px, 100%)'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.cards-seguras',
                  property: 'grid-template-columns',
                  valueIncludes: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
                },
              ],
            },
          },
          {
            id: 'css-u5-l3-ex4',
            title: 'Comparativa lado a lado auto-fit vs auto-fill con altura uniforme',
            prompt:
              'Sobre `<div id="panel-a" class="lista-a" style="width: 500px;"><article id="a1">1</article><article id="a2">2</article></div><div id="panel-b" class="lista-b" style="width: 500px;"><article id="b1">1</article><article id="b2">2</article></div>`, define `.lista-a` con `display: grid`, `auto-fit`, `minmax(min(150px, 100%), 1fr)`, `grid-auto-rows: 80px` y `gap: 20px`; y `.lista-b` igual pero con `auto-fill`.',
            hint: 'En `500px` caben 3 pistas de `150px` + `40px` de gaps; `auto-fill` reserva 3 columnas y `auto-fit` colapsa la tercera.',
            initialCode: [
              '.lista-a { /* auto-fit + min(150px, 100%) + auto-rows 80px */ }',
              '.lista-b { /* auto-fill + min(150px, 100%) + auto-rows 80px */ }',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#a1').width === 240",
              "Math.round(getBoundingClientRect('#b1').width) === 153",
              "getBoundingClientRect('#a1').height === 80",
              "getBoundingClientRect('#b1').height === 80",
            ].join('\n'),
            previewHtml:
              '<div id="panel-a" class="lista-a" style="width: 500px;"><article id="a1">1</article><article id="a2">2</article></div><div id="panel-b" class="lista-b" style="width: 500px;"><article id="b1">1</article><article id="b2">2</article></div>',
            referenceSolution: [
              '.lista-a {',
              '  display: grid;',
              '  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));',
              '  grid-auto-rows: 80px;',
              '  gap: 20px;',
              '}',
              '',
              '.lista-b {',
              '  display: grid;',
              '  grid-template-columns: repeat(auto-fill, minmax(min(150px, 100%), 1fr));',
              '  grid-auto-rows: 80px;',
              '  gap: 20px;',
              '}',
            ].join('\n'),
            mustContain: ['auto-fit', 'auto-fill', 'min(150px, 100%)', 'grid-auto-rows: 80px'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.lista-a',
                  property: 'grid-template-columns',
                  valueIncludes: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))',
                },
                {
                  selector: '.lista-a',
                  property: 'grid-auto-rows',
                  valueIncludes: '80px',
                },
                {
                  selector: '.lista-b',
                  property: 'grid-template-columns',
                  valueIncludes: 'repeat(auto-fill, minmax(min(150px, 100%), 1fr))',
                },
                {
                  selector: '.lista-b',
                  property: 'grid-auto-rows',
                  valueIncludes: '80px',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Alineación avanzada (place-items, place-content) y combinación Grid + Flexbox (subgrid conceptual)',
      type: LessonType.EXERCISE_FREE,
      xpReward: 220,
      content: {
        context:
          'A veces quieres centrar un elemento dentro de su celda o centrar toda una retícula de 300×300 dentro de la pantalla, o alinear títulos de tres tarjetas vecinas aunque una tenga un título de dos líneas y otra de una línea. Ahí convergen `place-*`, Grid + Flexbox y `subgrid`.',
        theory: [
          'CSS Grid distingue dos niveles de alineación con atajos sumamente concisos:\n- **`place-items: <align-items> <justify-items>`**: alinea cada **contenido dentro de su propia celda**. Un solo valor aplica a ambos ejes: `place-items: center;` centra horizontal y verticalmente cualquier hijo dentro de su celda (o en toda la pantalla si es una grilla de una celda). A nivel individual, un hijo usa `place-self`.\n- **`place-content: <align-content> <justify-content>`**: alinea **todas las pistas de la retícula respecto al contenedor padre** cuando las columnas/filas fijas miden menos que el contenedor (por ejemplo, `place-content: center;` sobre `grid-template-columns: 120px 120px` en un contenedor de `600px`).',
          '**Combinación Grid + Flexbox**: la arquitectura más limpia consiste en usar **Grid para el esqueleto bidimensional** (la página, el tablero o la grilla de tarjetas) y **Flexbox dentro de cada componente** (cabecera de tarjeta, fila de etiquetas, barra de botones).',
          '**`subgrid` conceptual**: cuando varias tarjetas viven en una grilla padre y quieres que sus encabezados, cuerpos y pies compartan exactamente las mismas filas horizontales de la grilla padre, la tarjeta hija declara `display: grid; grid-template-rows: subgrid; grid-row: span 3;`, heredando las líneas de pista del padre para alinear partes internas entre tarjetas vecinas.',
        ].join('\n\n'),
        comparison: [
          '- **Usar `place-content: center` con columnas `1fr`**: como `1fr` ya consume todo el ancho disponible, no sobra espacio para que `justify-content` mueva las pistas; `place-content` solo se nota cuando las pistas son menores que el contenedor.',
          '- **Confundir `place-items` con `place-content`**: `place-items` mueve al hijo *dentro* de su celda (encogiéndolo de `stretch` a su contenido); `place-content` mueve el bloque entero de filas y columnas dentro del contenedor.',
          '- **Forzar Grid para una simple fila de botones o Flexbox para una retícula de áreas**: elige Grid cuando manden las columnas/filas del padre y Flexbox cuando mande el tamaño intrínseco de los hijos en un solo eje.',
        ].join('\n'),
        instructions:
          'Alinear los ítems dentro de cada celda (place-items, place-self) y el conjunto de pistas dentro del contenedor (place-content), combinar Grid con Flexbox y aplicar subgrid entre tarjetas vecinas.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getBoundingClientRect('#x1').left === 120",
        previewHtml:
          '<div id="c-items" class="g1" style="width: 300px; height: 200px;"><span id="x1" style="width: 60px; height: 40px;">X</span></div>',
        examples: [
          {
            id: 'css-u5-l4-example-1',
            title: 'Centrado dual con place-items vs place-content',
            explanation:
              '`.g1` centra al hijo dentro de su celda con `place-items: center`; `.g2` centra la pista fija de `100×60` en el lienzo de `300×200`.',
            code: [
              '.g1 {',
              '  display: grid;',
              '  place-items: center;',
              '}',
              '',
              '.g2 {',
              '  display: grid;',
              '  grid-template-columns: 100px;',
              '  grid-template-rows: 60px;',
              '  place-content: center;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#x1').left === 120",
              "getBoundingClientRect('#x2').width === 100",
              "getBoundingClientRect('#x2').left === 100",
            ].join('\n'),
            previewHtml:
              '<div id="c-items" class="g1" style="width: 300px; height: 200px;"><span id="x1" style="width: 60px; height: 40px;">X</span></div><div id="c-content" class="g2" style="width: 300px; height: 200px;"><span id="x2">Y</span></div>',
          },
          {
            id: 'css-u5-l4-example-2',
            title: 'Grid de tarjetas con subgrid en filas internas',
            explanation:
              'Comparte las filas del contenedor padre entre tarjetas vecinas para alinear títulos y párrafos.',
            code: [
              '.catalogo {',
              '  display: grid;',
              '  grid-template-columns: repeat(2, 1fr);',
              '  gap: 20px;',
              '}',
              '',
              '.tarjeta {',
              '  display: grid;',
              '  grid-row: span 2;',
              '  grid-template-rows: subgrid;',
              '}',
            ].join('\n'),
            expectedOutput:
              "Math.round(getBoundingClientRect('#p1').top) === Math.round(getBoundingClientRect('#p2').top)",
            previewHtml:
              '<div id="grilla" class="catalogo" style="width: 420px;"><article class="tarjeta"><h3 id="t1">Corto</h3><p id="p1">Info</p></article><article class="tarjeta"><h3 id="t2">Título en dos líneas</h3><p id="p2">Info</p></article></div>',
          },
        ],
        exercises: [
          {
            id: 'css-u5-l4-ex1',
            title: 'Centrar elemento en una pantalla con place-items: center',
            prompt:
              'Sobre `<div id="lienzo" class="centro" style="width: 300px; height: 200px;"><div id="modal" style="width: 100px; height: 60px;">Modal</div></div>`, configura `.centro` con `display: grid` y `place-items: center`.',
            hint: 'Escribe `display: grid; place-items: center;`.',
            initialCode: ['.centro {', '  /* Centrado bidimensional */', '}'].join('\n'),
            expectedOutput: [
              "getComputedStyle('#lienzo').display === 'grid'",
              "getBoundingClientRect('#modal').left === 100",
              "getBoundingClientRect('#modal').top === 70",
            ].join('\n'),
            previewHtml:
              '<div id="lienzo" class="centro" style="width: 300px; height: 200px; border: 1px solid #cbd5e1;"><div id="modal" style="width: 100px; height: 60px; background: #e2e8f0;">Modal</div></div>',
            referenceSolution: ['.centro {', '  display: grid;', '  place-items: center;', '}'].join('\n'),
            mustContain: ['display: grid', 'place-items: center'],
            mustNotContain: ['margin: auto'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.centro',
                  property: 'display',
                  valueIncludes: 'grid',
                },
                {
                  selector: '.centro',
                  property: 'place-items',
                  valueIncludes: 'center',
                },
              ],
            },
          },
          {
            id: 'css-u5-l4-ex2',
            title: 'Alinear la retícula completa al centro con place-content',
            prompt:
              'Sobre `<div id="tablero" class="matriz" style="width: 400px; height: 300px;"><div id="c1">1</div><div id="c2">2</div></div>`, define `.matriz` como `display: grid` con 2 columnas de `80px`, 1 fila de `80px`, `gap: 20px` y céntralas dentro del contenedor usando `place-content: center`.',
            hint: '`grid-template-columns: repeat(2, 80px); grid-template-rows: 80px; gap: 20px; place-content: center;`.',
            initialCode: [
              '.matriz {',
              '  /* 2 columnas de 80px, fila 80px, gap 20px y place-content */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#c1').left === 110",
              "getBoundingClientRect('#c1').top === 110",
              "getBoundingClientRect('#c2').width === 80",
            ].join('\n'),
            previewHtml:
              '<div id="tablero" class="matriz" style="width: 400px; height: 300px; border: 1px solid #cbd5e1;"><div id="c1">1</div><div id="c2">2</div></div>',
            referenceSolution: [
              '.matriz {',
              '  display: grid;',
              '  grid-template-columns: repeat(2, 80px);',
              '  grid-template-rows: 80px;',
              '  gap: 20px;',
              '  place-content: center;',
              '}',
            ].join('\n'),
            mustContain: ['place-content: center', '80px'],
            mustNotContain: ['place-items'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.matriz',
                  property: 'display',
                  valueIncludes: 'grid',
                },
                {
                  selector: '.matriz',
                  property: 'grid-template-rows',
                  valueIncludes: '80px',
                },
                {
                  selector: '.matriz',
                  property: 'place-content',
                  valueIncludes: 'center',
                },
              ],
            },
          },
          {
            id: 'css-u5-l4-ex3',
            title: 'Corregir place-self vs alineación por defecto en celda',
            prompt:
              'Sobre `<div id="grid" class="caja" style="width: 240px; height: 120px;"><span id="normal" style="width: 60px; height: 40px;">N</span><span id="especial" class="abajo-der" style="width: 60px; height: 40px;">E</span></div>`, `.caja` tiene `grid-template-columns: 1fr 1fr; place-items: start;`, pero `.abajo-der` usó erróneamente `align-content: end` en el hijo. Cámbialo por `place-self: end;` para enviarlo a la esquina inferior derecha de su celda.',
            hint: 'Reemplaza `align-content: end;` por `place-self: end;`.',
            initialCode: [
              '.caja {',
              '  display: grid;',
              '  grid-template-columns: 1fr 1fr;',
              '  place-items: start;',
              '}',
              '',
              '.abajo-der {',
              '  align-content: end;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#normal').top === 0",
              "getBoundingClientRect('#normal').left === 0",
              "getBoundingClientRect('#especial').right === 240",
              "getBoundingClientRect('#especial').bottom === 120",
            ].join('\n'),
            previewHtml:
              '<div id="grid" class="caja" style="width: 240px; height: 120px;"><span id="normal" style="width: 60px; height: 40px;">N</span><span id="especial" class="abajo-der" style="width: 60px; height: 40px;">E</span></div>',
            referenceSolution: [
              '.caja {',
              '  display: grid;',
              '  grid-template-columns: 1fr 1fr;',
              '  place-items: start;',
              '}',
              '',
              '.abajo-der {',
              '  place-self: end;',
              '}',
            ].join('\n'),
            mustContain: ['place-self: end'],
            mustNotContain: ['align-content:'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.abajo-der',
                  property: 'place-self',
                  valueIncludes: 'end',
                },
              ],
            },
          },
          {
            id: 'css-u5-l4-ex4',
            title: 'Layout híbrido: Grid bidimensional con cabecera Flexbox y subgrid',
            prompt:
              'Sobre `<section id="muro" class="muro" style="width: 440px;"><article class="card"><header id="h1" class="card-top"><span>Plan A</span><span>$10</span></header><p id="d1">Breve</p></article><article class="card"><header id="h2" class="card-top"><span>Plan B extendido en dos líneas</span><span>$20</span></header><p id="d2">Detalle</p></article></section>`, configura `.muro` con `display: grid`, `grid-template-columns: repeat(2, 1fr)` y `gap: 20px`; `.card` con `display: grid`, `grid-row: span 2` y `grid-template-rows: subgrid`; y `.card-top` con `display: flex`, `justify-content: space-between` y `align-items: center`.',
            hint: 'En `.card`, escribe `display: grid; grid-row: span 2; grid-template-rows: subgrid;`.',
            initialCode: [
              '.muro { /* grid de 2 columnas iguales con gap 20px */ }',
              '.card { /* subgrid de 2 filas */ }',
              '.card-top { /* flex con extremos separados y centrado vertical */ }',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#muro').display === 'grid'",
              "getComputedStyle('#h1').display === 'flex'",
              "getComputedStyle('#h1').justifyContent === 'space-between'",
              "Math.round(getBoundingClientRect('#d1').top) === Math.round(getBoundingClientRect('#d2').top)",
            ].join('\n'),
            previewHtml:
              '<section id="muro" class="muro" style="width: 440px;"><article class="card"><header id="h1" class="card-top"><span>Plan A</span><span>$10</span></header><p id="d1">Breve</p></article><article class="card"><header id="h2" class="card-top"><span>Plan B extendido en dos líneas</span><span>$20</span></header><p id="d2">Detalle</p></article></section>',
            referenceSolution: [
              '.muro {',
              '  display: grid;',
              '  grid-template-columns: repeat(2, 1fr);',
              '  gap: 20px;',
              '}',
              '',
              '.card {',
              '  display: grid;',
              '  grid-row: span 2;',
              '  grid-template-rows: subgrid;',
              '}',
              '',
              '.card-top {',
              '  display: flex;',
              '  justify-content: space-between;',
              '  align-items: center;',
              '}',
            ].join('\n'),
            mustContain: ['display: grid', 'subgrid', 'display: flex', 'justify-content: space-between'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.muro',
                  property: 'display',
                  valueIncludes: 'grid',
                },
                {
                  selector: '.card',
                  property: 'grid-template-rows',
                  valueIncludes: 'subgrid',
                },
                {
                  selector: '.card',
                  property: 'grid-row',
                  valueIncludes: 'span 2',
                },
                {
                  selector: '.card-top',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.card-top',
                  property: 'justify-content',
                  valueIncludes: 'space-between',
                },
              ],
            },
          },
        ],
      },
    },
  ],
  exam: {
    title: 'Examen de la Unidad 5: Maquetación bidimensional con CSS Grid',
    description:
      'Evalúa tu dominio de fr, repeat(), minmax(), grid-template-areas, auto-fit/auto-fill, place-items/place-content, subgrid e integración Grid + Flexbox.',
    passingScore: 70,
    xpReward: 300,
    theoryQuestions: [
      {
        id: 'css-u5-q1',
        prompt:
          '¿Por qué `grid-template-columns: repeat(3, 1fr); gap: 20px;` es preferible a `repeat(3, 33.33%); gap: 20px;`?',
        options: [
          'Porque `fr` descuenta primero los `gap` y pistas fijas antes de repartir el espacio libre, evitando desbordamientos.',
          'Porque `%` no está soportado en CSS Grid.',
          'Porque `fr` convierte el contenedor en Flexbox.',
          'Porque `1fr` siempre equivale exactamente a `100px`.',
        ],
        correctIndex: 0,
        explanation:
          'Los porcentajes suman respecto al ancho total sin restar los `gap`, causando desbordamiento horizontal; `fr` reparte únicamente el espacio restante.',
      },
      {
        id: 'css-u5-q2',
        prompt:
          '¿Cuál de las siguientes configuraciones de `grid-template-areas` será descartada por el navegador por inválida?',
        options: [
          '"hdr hdr" "nav main"',
          '"hdr ." "nav main"',
          '"hdr hdr" "hdr main"',
          '"nav hdr" "nav main"',
        ],
        correctIndex: 2,
        explanation:
          'En `"hdr hdr" / "hdr main"`, el área `hdr` adopta forma de "L"; todas las áreas nombradas deben ser estrictamente rectangulares.',
      },
      {
        id: 'css-u5-q3',
        prompt:
          'Tienes un contenedor de `900px` con `minmax(200px, 1fr)` y únicamente 2 tarjetas dentro. ¿Qué sucede al elegir `auto-fit` frente a `auto-fill`?',
        options: [
          '`auto-fit` fija ambas tarjetas a `200px` y deja vacío a la derecha.',
          '`auto-fill` apila las 2 tarjetas en una sola columna.',
          'Ambos producen exactamente la misma anchura en las tarjetas.',
          '`auto-fit` colapsa las pistas vacías a `0` y estira las 2 tarjetas para llenar todo el ancho disponible; `auto-fill` conserva las pistas vacías reservadas.',
        ],
        correctIndex: 3,
        explanation:
          'La diferencia visible entre ambos surge precisamente cuando sobran columnas vacías: `auto-fit` las colapsa y `auto-fill` las mantiene.',
      },
      {
        id: 'css-u5-q4',
        prompt: '¿Qué logra escribir `minmax(min(260px, 100%), 1fr)` en una retícula automática?',
        options: [
          'Limita a `260px` el ancho máximo de la tarjeta en escritorio.',
          'Impide que la pista mínima supere el `100%` del contenedor si este mide menos de `260px` (como en móviles estrechos), evitando scroll horizontal.',
          'Centra las tarjetas verticalmente.',
          'Desactiva el `gap` en dispositivos móviles.',
        ],
        correctIndex: 1,
        explanation:
          'Cuando el ancho disponible baja de `260px`, `min(260px, 100%)` evalúa a `100%`, ajustando la tarjeta al ancho real del contenedor.',
      },
      {
        id: 'css-u5-q5',
        prompt:
          'Tienes un contenedor Grid de `500×400px` con `grid-template-columns: 100px 100px; grid-template-rows: 100px;`. ¿Qué propiedad mueve el bloque entero de ambas columnas al centro del contenedor?',
        options: ['place-items: center', 'place-self: center', 'place-content: center', 'grid-auto-flow: center'],
        correctIndex: 2,
        explanation:
          '`place-content` alinea las pistas de la grilla respecto al contenedor padre cuando estas son más pequeñas que el área total.',
      },
      {
        id: 'css-u5-q6',
        prompt:
          '¿Qué problema resuelve `grid-template-rows: subgrid;` en tarjetas colocadas dentro de una cuadrícula padre?',
        options: [
          'Permite que las secciones internas (título, descripción, pie) de tarjetas vecinas compartan y alineen exactamente las filas de la retícula padre.',
          'Convierte automáticamente las tarjetas en botones accesibles.',
          'Elimina la necesidad de declarar `display: grid` en el padre.',
          'Fuerza a todas las imágenes a medir `100px`.',
        ],
        correctIndex: 0,
        explanation:
          '`subgrid` hace que el contenedor hijo adopte las pistas del padre en ese eje, logrando alineación horizontal transversal entre componentes hermanos.',
      },
    ],
    practicalTasks: [
      {
        id: 'css-u5-p1',
        title: 'Estructura de panel con grid-template-areas',
        prompt:
          'Sobre `<div id="app" class="dashboard" style="width: 500px;"><header id="hdr">H</header><aside id="menu">M</aside><main id="body">B</main><footer id="ftr">F</footer></div>`, configura `.dashboard` con `display: grid`, `grid-template-columns: 140px 1fr`, `grid-template-rows: 50px 160px 40px` y áreas `"hdr hdr"`, `"menu body"`, `"ftr ftr"`, asignando cada `grid-area` a `#hdr`, `#menu`, `#body` y `#ftr`.',
        hint: 'No pongas comillas en los valores de `grid-area`.',
        initialCode: '/* Configura .dashboard y las áreas nombradas */\n',
        expectedOutput: [
          "getBoundingClientRect('#hdr').width === 500",
          "getBoundingClientRect('#menu').width === 140",
          "getBoundingClientRect('#body').width === 360",
          "getBoundingClientRect('#ftr').height === 40",
        ].join('\n'),
        previewHtml:
          '<div id="app" class="dashboard" style="width: 500px;"><header id="hdr">H</header><aside id="menu">M</aside><main id="body">B</main><footer id="ftr">F</footer></div>',
        referenceSolution: [
          '.dashboard {',
          '  display: grid;',
          '  grid-template-columns: 140px 1fr;',
          '  grid-template-rows: 50px 160px 40px;',
          '  grid-template-areas:',
          '    "hdr hdr"',
          '    "menu body"',
          '    "ftr ftr";',
          '}',
          '',
          '#hdr { grid-area: hdr; }',
          '#menu { grid-area: menu; }',
          '#body { grid-area: body; }',
          '#ftr { grid-area: ftr; }',
        ].join('\n'),
        mustContain: ['grid-template-areas:', 'grid-area:'],
        mustNotContain: [],
        hiddenValidation: {
          cssChecks: [
            {
              selector: '.dashboard',
              property: 'display',
              valueIncludes: 'grid',
            },
            {
              selector: '.dashboard',
              property: 'grid-template-areas',
              valueIncludes: 'hdr',
            },
            {
              selector: '#hdr',
              property: 'grid-area',
              valueIncludes: 'hdr',
            },
            {
              selector: '#menu',
              property: 'grid-area',
              valueIncludes: 'menu',
            },
            {
              selector: '#body',
              property: 'grid-area',
              valueIncludes: 'body',
            },
            {
              selector: '#ftr',
              property: 'grid-area',
              valueIncludes: 'ftr',
            },
          ],
        },
      },
      {
        id: 'css-u5-p2',
        title: 'Cuadrícula responsiva segura con auto-fit y min()',
        prompt:
          'Sobre `<div id="cards" class="galeria" style="width: 520px;"><div id="g1">1</div><div id="g2">2</div></div>`, define `.galeria` con `display: grid`, `grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr))`, `grid-auto-rows: 90px` y `gap: 20px`.',
        hint: 'Combina `repeat(auto-fit, minmax(min(200px, 100%), 1fr))` con `grid-auto-rows: 90px;`.',
        initialCode: ['.galeria {', '  /* auto-fit seguro con min() */', '}'].join('\n'),
        expectedOutput: [
          "getComputedStyle('#cards').display === 'grid'",
          "getBoundingClientRect('#g1').width === 250",
          "getBoundingClientRect('#g2').width === 250",
          "getBoundingClientRect('#g1').height === 90",
        ].join('\n'),
        previewHtml:
          '<div id="cards" class="galeria" style="width: 520px;"><div id="g1">1</div><div id="g2">2</div></div>',
        referenceSolution: [
          '.galeria {',
          '  display: grid;',
          '  grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));',
          '  grid-auto-rows: 90px;',
          '  gap: 20px;',
          '}',
        ].join('\n'),
        mustContain: ['auto-fit', 'minmax(min(200px, 100%), 1fr)', 'grid-auto-rows: 90px'],
        mustNotContain: [],
        hiddenValidation: {
          cssChecks: [
            {
              selector: '.galeria',
              property: 'display',
              valueIncludes: 'grid',
            },
            {
              selector: '.galeria',
              property: 'grid-template-columns',
              valueIncludes: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
            },
            {
              selector: '.galeria',
              property: 'grid-auto-rows',
              valueIncludes: '90px',
            },
            {
              selector: '.galeria',
              property: 'gap',
              valueIncludes: '20px',
            },
          ],
        },
      },
      {
        id: 'css-u5-p3',
        title: 'Híbrido Grid + Flexbox + place-items',
        prompt:
          'Sobre `<div id="wrap" class="centro" style="width: 400px; height: 260px;"><section id="tarjeta" class="panel" style="width: 280px;"><header id="cab" class="cab"><span>Estado</span><span>OK</span></header><p>Detalle</p></section></div>`, centra `#tarjeta` dentro de `.centro` con `display: grid` y `place-items: center`, y distribuye `.cab` con `display: flex` y `justify-content: space-between`.',
        hint: '`.centro` alinea con Grid y `.cab` reparte internamente con Flexbox.',
        initialCode: ['.centro { /* Grid centrado */ }', '.cab { /* Flexbox distribuido */ }'].join('\n'),
        expectedOutput: [
          "getComputedStyle('#wrap').display === 'grid'",
          "getBoundingClientRect('#tarjeta').left === 60",
          "getComputedStyle('#cab').display === 'flex'",
          "getComputedStyle('#cab').justifyContent === 'space-between'",
        ].join('\n'),
        previewHtml:
          '<div id="wrap" class="centro" style="width: 400px; height: 260px; border: 1px solid #cbd5e1;"><section id="tarjeta" class="panel" style="width: 280px; border: 1px solid #94a3b8; padding: 12px;"><header id="cab" class="cab"><span>Estado</span><span>OK</span></header><p>Detalle</p></section></div>',
        referenceSolution: [
          '.centro {',
          '  display: grid;',
          '  place-items: center;',
          '}',
          '',
          '.cab {',
          '  display: flex;',
          '  justify-content: space-between;',
          '}',
        ].join('\n'),
        mustContain: ['display: grid', 'place-items: center', 'display: flex', 'justify-content: space-between'],
        mustNotContain: [],
        hiddenValidation: {
          cssChecks: [
            {
              selector: '.centro',
              property: 'display',
              valueIncludes: 'grid',
            },
            {
              selector: '.centro',
              property: 'place-items',
              valueIncludes: 'center',
            },
            {
              selector: '.cab',
              property: 'display',
              valueIncludes: 'flex',
            },
            {
              selector: '.cab',
              property: 'justify-content',
              valueIncludes: 'space-between',
            },
          ],
        },
      },
    ],
  },
};
