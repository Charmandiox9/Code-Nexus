import type { SectionSeed } from '../types';

export const unit5 = {
  "concept": {
    "slug": "css-grid-y-layouts",
    "title": "Maquetación bidimensional con CSS Grid",
    "description": "Unidad 5: Maquetación bidimensional con CSS Grid.",
    "orderIndex": 5
  },
  "lessons": [
    {
      "title": "Retículas con fr, repeat() y minmax() (display: grid, grid-template-columns, grid-template-rows, gap)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 200,
      "content": {
        "context": "Mientras Flexbox brilla alineando elementos en una fila o una columna a la vez, una interfaz de panel o galería exige alinear simultáneamente filas y columnas en dos dimensiones. CSS Grid permite definir toda la estructura desde el contenedor padre sin contenedores envolventes extra.",
        "theory": "Al aplicar display: grid en un contenedor padre, sus hijos directos se colocan automáticamente en las celdas de la retícula definida por: - grid-template-columns: especifica el ancho de cada columna (track). Ejemplo: 220px 1fr 2fr crea una primera columna fija de 220px, y divide el resto del espacio disponible en 1/3 y 2/3. - grid-template-rows: especifica la altura de las filas explícitas (las filas extra generadas automáticamente se controlan con grid-auto-rows). - La unidad fr (fraction): representa una fracción del espacio libre disponible después de descontar pistas fijas (px, rem) y gap. A diferencia de %, repeat(3, 1fr) con gap: 20px nunca desborda el 100% del contenedor. - repeat(cantidad, tamaño): abrevia columnas repetidas, por ejemplo repeat(4, 1fr). - minmax(min, max): fija un rango para una pista, por ejemplo grid-template-columns: minmax(180px, 260px) 1fr;, impidiendo que una barra lateral colapse por debajo de 180px o crezca más allá de 260px. - gap (row-gap / column-gap): separa filas y columnas de la retícula sin tocar márgenes de las celdas.",
        "comparison": "- Usar 33.33% en lugar de 1fr cuando hay gap: repeat(3, 33.33%) más gap: 16px excede el 100% del contenedor y provoca barra horizontal; repeat(3, 1fr) descuenta el gap automáticamente. - Esperar que 1fr impida desbordamientos de contenido muy ancho: por defecto 1fr equivale a minmax(auto, 1fr), por lo que una palabra o <pre> sin salto puede ensanchar la columna; usa minmax(0, 1fr) cuando necesites que la columna pueda encoger por completo. - Confundir grid-template-rows con grid-auto-rows: grid-template-rows: 100px solo afecta a la primera fila explícita; si llegan 6 ítems en 2 columnas, las filas 2 y 3 usarán auto salvo que declares grid-auto-rows: 100px.",
        "instructions": "Definir estructuras bidimensionales explícitas de filas y columnas con display: grid, repartir el espacio disponible con la unidad fraccional fr, evitar repeticiones mediante repeat() y acotar pistas flexibles con minmax().",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<div id=\"grid\" class=\"layout\" style=\"width: 500px;\"><aside id=\"col1\">Menú</aside><main id=\"col2\">Principal</main><aside id=\"col3\">Detalle</aside></div>",
        "examples": [
          {
            "id": "css-u5-l1-example-1",
            "title": "Retícula mixta fija + fraccional sin desbordamiento",
            "explanation": "HTML de laboratorio: <div id=\"grid\" class=\"layout\" style=\"width: 500px;\"><aside id=\"col1\">Menú</aside><main id=\"col2\">Principal</main><aside id=\"col3\">Detalle</aside></div>",
            "code": ".layout {\n  display: grid;\n  grid-template-columns: 160px 1fr 2fr;\n  gap: 20px;\n}",
            "expectedOutput": "getComputedStyle('#grid').display === 'grid'\ngetBoundingClientRect('#col1').width === 160\ngetBoundingClientRect('#col2').width === 100\ngetBoundingClientRect('#col3').width === 200",
            "previewHtml": "<div id=\"grid\" class=\"layout\" style=\"width: 500px;\"><aside id=\"col1\">Menú</aside><main id=\"col2\">Principal</main><aside id=\"col3\">Detalle</aside></div>"
          },
          {
            "id": "css-u5-l1-example-2",
            "title": "Columnas con repeat(), minmax() y altura uniforme de filas",
            "explanation": "HTML de laboratorio: <section id=\"galeria\" class=\"tablero\" style=\"width: 640px;\"><div>1</div><div>2</div><div>3</div><div>4</div></section>",
            "code": ".tablero {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  grid-auto-rows: 100px;\n  gap: 20px 16px;\n}",
            "expectedOutput": "getComputedStyle('#galeria').display === 'grid'\ngetComputedStyle('#galeria').rowGap === '20px'\ngetComputedStyle('#galeria').columnGap === '16px'\ngetBoundingClientRect('#galeria > div').height === 100",
            "previewHtml": "<section id=\"galeria\" class=\"tablero\" style=\"width: 640px;\"><div>1</div><div>2</div><div>3</div><div>4</div></section>"
          }
        ],
        "exercises": [
          {
            "id": "css-u5-l1-ex1",
            "title": "Crear retícula de tres columnas iguales con repeat()",
            "prompt": "Sobre <div id=\"rejilla\" class=\"tres-cols\" style=\"width: 340px;\"><div id=\"a\">1</div><div id=\"b\">2</div><div id=\"c\">3</div></div>, define .tres-cols con display: grid, grid-template-columns: repeat(3, 1fr) y gap: 20px.",
            "hint": "Usa grid-template-columns: repeat(3, 1fr); y gap: 20px;.",
            "initialCode": ".tres-cols {\n  /* display, grid-template-columns y gap */\n}",
            "expectedOutput": "getComputedStyle('#rejilla').display === 'grid'\ngetBoundingClientRect('#a').width === 100\ngetBoundingClientRect('#b').width === 100\ngetBoundingClientRect('#c').width === 100",
            "previewHtml": "<div id=\"rejilla\" class=\"tres-cols\" style=\"width: 340px;\"><div id=\"a\">1</div><div id=\"b\">2</div><div id=\"c\">3</div></div>",
            "referenceSolution": "#rejilla { display: grid; }",
            "mustContain": [
              "display:"
            ],
            "mustNotContain": [
              "100px"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#rejilla",
                  "property": "display",
                  "valueIncludes": "grid"
                }
              ]
            }
          },
          {
            "id": "css-u5-l1-ex2",
            "title": "Barra lateral acotada con minmax() y contenido principal 1fr",
            "prompt": "Sobre <div id=\"shell\" class=\"app-grid\" style=\"width: 620px;\"><aside id=\"side\">Nav</aside><main id=\"body\">Contenido</main></div>, configura .app-grid con display: grid, grid-template-columns: minmax(180px, 220px) 1fr, grid-template-rows: 160px y gap: 20px.",
            "hint": "grid-template-columns: minmax(180px, 220px) 1fr;.",
            "initialCode": ".app-grid {\n  /* Configura columnas con minmax(), fila de 160px y gap */\n}",
            "expectedOutput": "getBoundingClientRect('#side').width === 220\ngetBoundingClientRect('#body').width === 380\ngetBoundingClientRect('#side').height === 160",
            "previewHtml": "Sobre <div id=\"shell\" class=\"app-grid\" style=\"width: 620px;\"><aside id=\"side\">Nav</aside><main id=\"body\">Contenido</main></div>",
            "referenceSolution": ".app-grid { display:grid; grid-template-columns:minmax(180px, 220px) 1fr; grid-template-rows:160px; gap:20px }",
            "mustContain": [
              "display:",
              "grid-template-columns:",
              "grid-template-rows:",
              "gap:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".app-grid",
                  "property": "display",
                  "valueIncludes": "grid"
                },
                {
                  "selector": ".app-grid",
                  "property": "grid-template-columns",
                  "valueIncludes": "minmax(180px,220px) 1fr"
                },
                {
                  "selector": ".app-grid",
                  "property": "grid-template-rows",
                  "valueIncludes": "160px"
                },
                {
                  "selector": ".app-grid",
                  "property": "gap",
                  "valueIncludes": "20px"
                }
              ]
            }
          },
          {
            "id": "css-u5-l1-ex3",
            "title": "Reparar desbordamiento horizontal por porcentajes más gap",
            "prompt": "Sobre <div id=\"panel\" class=\"cuadricula\" style=\"width: 400px;\"><div id=\"i1\">Uno</div><div id=\"i2\">Dos</div><div id=\"i3\">Tres</div><div id=\"i4\">Cuatro</div></div>, el código usa repeat(2, 50%) con gap: 24px, haciendo que el contenido exceda los 400px (scrollWidth > 400). Cambia las columnas a repeat(2, minmax(0, 1fr)) y fija grid-auto-rows: 90px.",
            "hint": "Usa grid-template-columns: repeat(2, minmax(0, 1fr)); y añade grid-auto-rows: 90px;.",
            "initialCode": ".cuadricula {\n  display: grid;\n  grid-template-columns: repeat(2, 50%);\n  gap: 24px;\n}",
            "expectedOutput": "document.querySelector('#panel').scrollWidth <= 400\ngetBoundingClientRect('#i1').width === 188\ngetBoundingClientRect('#i3').height === 90",
            "previewHtml": "Sobre <div id=\"panel\" class=\"cuadricula\" style=\"width: 400px;\"><div id=\"i1\">Uno</div><div id=\"i2\">Dos</div><div id=\"i3\">Tres</div><div id=\"i4\">Cuatro</div></div>",
            "referenceSolution": ".cuadricula { display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); grid-auto-rows:90px; gap:24px }",
            "mustContain": [
              "display:",
              "grid-template-columns:",
              "grid-auto-rows:",
              "gap:"
            ],
            "mustNotContain": [
              "50%"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".cuadricula",
                  "property": "display",
                  "valueIncludes": "grid"
                },
                {
                  "selector": ".cuadricula",
                  "property": "grid-template-columns",
                  "valueIncludes": "repeat(2,minmax(0,1fr))"
                },
                {
                  "selector": ".cuadricula",
                  "property": "grid-auto-rows",
                  "valueIncludes": "90px"
                },
                {
                  "selector": ".cuadricula",
                  "property": "gap",
                  "valueIncludes": "24px"
                }
              ]
            }
          },
          {
            "id": "css-u5-l1-ex4",
            "title": "Tablero asimétrico de métricas con filas explícitas y separación dual",
            "prompt": "Sobre <section id=\"m\" class=\"metricas\" style=\"width: 520px;\"><div id=\"m1\">A</div><div id=\"m2\">B</div><div id=\"m3\">C</div><div id=\"m4\">D</div></section>, define .metricas con display: grid, grid-template-columns: 120px 1fr 2fr... ajusta a 2 columnas 1fr 2fr, grid-template-rows: 80px 120px, row-gap: 16px y column-gap: 20px.",
            "hint": "El shorthand es gap: 16px 20px; (primero filas, luego columnas) o bien row-gap y column-gap.",
            "initialCode": ".metricas {\n  /* 2 columnas (1fr 2fr), 2 filas (80px 120px) y gaps diferenciados */\n}",
            "expectedOutput": "getBoundingClientRect('#m1').width === 166 || Math.round(getBoundingClientRect('#m1').width) === 167\nMath.round(getBoundingClientRect('#m2').width) === 333\ngetBoundingClientRect('#m1').height === 80\ngetBoundingClientRect('#m3').height === 120\ngetComputedStyle('#m').rowGap === '16px'\ngetComputedStyle('#m').columnGap === '20px'",
            "previewHtml": "<section id=\"m\" class=\"metricas\" style=\"width: 520px;\"><div id=\"m1\">A</div><div id=\"m2\">B</div><div id=\"m3\">C</div><div id=\"m4\">D</div></section>",
            "referenceSolution": "#m { row-gap: 16px; column-gap: 20px; }",
            "mustContain": [
              "row-gap:",
              "column-gap:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#m",
                  "property": "row-gap",
                  "valueIncludes": "16px"
                },
                {
                  "selector": "#m",
                  "property": "column-gap",
                  "valueIncludes": "20px"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Posicionamiento por líneas y áreas nombradas (grid-column, grid-row, grid-template-areas, grid-area)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 200,
      "content": {
        "context": "En una estructura clásica de aplicación (cabecera superior completa, barra lateral izquierda, contenido principal y pie inferior) o en un diseño editorial tipo bento, ciertos bloques ocupan dos columnas o dos filas. Grid permite describir ese mapa visual directamente en CSS sin alterar el orden semántico del HTML.",
        "theory": "CSS Grid numera las líneas divisorias desde 1 en el borde inicial (o -1 desde el borde final). Un ítem puede colocarse explícitamente usando: - grid-column: 1 / 3; (o grid-column: span 2;): ocupa desde la línea 1 hasta la 3 (2 columnas de ancho). 1 / -1 abarca todas las columnas explícitas de extremo a extremo. - grid-row: 1 / span 2;: comienza en la línea de fila 1 y abarca 2 filas hacia abajo. Para estructuras de página completas, grid-template-areas ofrece un mapa ASCII sumamente claro: css .pagina { display: grid; grid-template-columns: 220px 1fr; grid-template-areas: \"cabecera cabecera\" \"barra principal\" \"pie pie\"; } Cada hijo se asigna al área correspondiente mediante grid-area: cabecera; (sin comillas). Usar un punto . dentro de grid-template-areas deja una celda vacía intencionalmente. Cada área nombrada debe formar siempre un rectángulo continuo (nunca en forma de \"L\").",
        "comparison": "- Poner comillas en grid-area: grid-area: \"cabecera\"; es inválido; en grid-template-areas las filas van entre comillas, pero en el hijo se escribe grid-area: cabecera; sin comillas. - Crear áreas en forma de \"L\" o no rectangulares: el navegador descarta por completo la declaración grid-template-areas si una misma palabra aparece formando una L o dos bloques separados. - Confundir grid-column: span 2 con grid-column: 2: grid-column: 2 coloca el ítem en la columna 2 (1 celda), mientras span 2 hace que abarque 2 pistas.",
        "instructions": "Expandir ítems a lo largo de múltiples columnas o filas mediante números de línea (grid-column, grid-row, palabra clave span) y diseñar maquetaciones legibles a simple vista mediante mapas textuales grid-template-areas y grid-area.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<div id=\"bento\" class=\"bento\" style=\"width: 340px;\"><div id=\"hero\">Hero</div><div id=\"b2\">2</div><div id=\"b3\">3</div></div>",
        "examples": [
          {
            "id": "css-u5-l2-example-1",
            "title": "Tarjeta destacada con grid-column: span 2 y grid-row: span 2",
            "explanation": "HTML de laboratorio: <div id=\"bento\" class=\"bento\" style=\"width: 340px;\"><div id=\"hero\">Hero</div><div id=\"b2\">2</div><div id=\"b3\">3</div></div>",
            "code": ".bento {\n  display: grid;\n  grid-template-columns: repeat(3, 100px);\n  grid-auto-rows: 80px;\n  gap: 20px;\n}\n\n#hero {\n  grid-column: span 2;\n  grid-row: span 2;\n}",
            "expectedOutput": "getBoundingClientRect('#hero').width === 220\ngetBoundingClientRect('#hero').height === 180",
            "previewHtml": "<div id=\"bento\" class=\"bento\" style=\"width: 340px;\"><div id=\"hero\">Hero</div><div id=\"b2\">2</div><div id=\"b3\">3</div></div>"
          },
          {
            "id": "css-u5-l2-example-2",
            "title": "Estructura completa con grid-template-areas",
            "explanation": "HTML de laboratorio: <div id=\"app\" class=\"shell\" style=\"width: 600px;\"><header id=\"h\">H</header><aside id=\"s\">S</aside><main id=\"m\">M</main><footer id=\"f\">F</footer></div>",
            "code": ".shell {\n  display: grid;\n  grid-template-columns: 180px 1fr;\n  grid-template-rows: 60px 200px 50px;\n  grid-template-areas:\n    \"hdr hdr\"\n    \"nav main\"\n    \"ftr ftr\";\n}\n\n#h { grid-area: hdr; }\n#s { grid-area: nav; }\n#m { grid-area: main; }\n#f { grid-area: ftr; }",
            "expectedOutput": "getBoundingClientRect('#h').width === 600\ngetBoundingClientRect('#s').width === 180\ngetBoundingClientRect('#m').width === 420\ngetBoundingClientRect('#f').width === 600",
            "previewHtml": "<div id=\"app\" class=\"shell\" style=\"width: 600px;\"><header id=\"h\">H</header><aside id=\"s\">S</aside><main id=\"m\">M</main><footer id=\"f\">F</footer></div>"
          }
        ],
        "exercises": [
          {
            "id": "css-u5-l2-ex1",
            "title": "Expandir encabezado de extremo a extremo con 1 / -1",
            "prompt": "Sobre <div class=\"tablero\" style=\"display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 320px;\"><header id=\"cab\" class=\"full\">Título</header><div>1</div><div>2</div><div>3</div></div>, haz que .full abarque todas las columnas desde la primera línea hasta la última con grid-column: 1 / -1;.",
            "hint": "Escribe grid-column: 1 / -1;.",
            "initialCode": ".full {\n  /* Abarca de la línea 1 a la -1 */\n}",
            "expectedOutput": "getBoundingClientRect('#cab').width === 320",
            "previewHtml": "Sobre <div class=\"tablero\" style=\"display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 320px;\"><header id=\"cab\" class=\"full\">Título</header><div>1</div><div>2</div><div>3</div></div>",
            "referenceSolution": ".full { grid-column:1 / -1 }",
            "mustContain": [
              "grid-column:"
            ],
            "mustNotContain": [
              "width: 100%"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".full",
                  "property": "grid-column",
                  "valueIncludes": "1/-1"
                }
              ]
            }
          },
          {
            "id": "css-u5-l2-ex2",
            "title": "Maquetar página clásica mediante grid-template-areas",
            "prompt": "Sobre <div class=\"pagina\" style=\"width: 500px;\"><header id=\"top\" class=\"hdr\">Top</header><aside id=\"lat\" class=\"nav\">Nav</aside><main id=\"cen\" class=\"main\">Main</main><footer id=\"bot\" class=\"ftr\">Pie</footer></div>, configura .pagina con display: grid, grid-template-columns: 150px 1fr, grid-template-rows: 50px 150px 40px y grid-template-areas con \"hdr hdr\", \"nav main\" y \"ftr ftr\"; asigna cada grid-area en .hdr, .nav, .main y .ftr.",
            "hint": "Recuerda que grid-area no lleva comillas en el nombre del área.",
            "initialCode": ".pagina {\n  /* grid, columnas, filas y areas */\n}\n\n/* Asigna grid-area a .hdr, .nav, .main y .ftr */",
            "expectedOutput": "getBoundingClientRect('#top').width === 500\ngetBoundingClientRect('#lat').width === 150\ngetBoundingClientRect('#cen').width === 350\ngetBoundingClientRect('#bot').width === 500",
            "previewHtml": "<div class=\"pagina\" style=\"width: 500px;\"><header id=\"top\" class=\"hdr\">Top</header><aside id=\"lat\" class=\"nav\">Nav</aside><main id=\"cen\" class=\"main\">Main</main><footer id=\"bot\" class=\"ftr\">Pie</footer></div>",
            "referenceSolution": ".pagina{grid-template-columns:150px 1fr}",
            "mustContain": [
              "grid-template-columns:"
            ],
            "mustNotContain": [
              "\"hdr\";"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".pagina",
                  "property": "grid-template-columns",
                  "valueIncludes": "150px 1fr"
                }
              ]
            }
          },
          {
            "id": "css-u5-l2-ex3",
            "title": "Reparar mapa grid-template-areas inválido por comillas y forma en \"L\"",
            "prompt": "Sobre <div id=\"wrap\" class=\"layout-roto\" style=\"width: 400px;\"><header id=\"a\">A</header><section id=\"b\">B</section><footer id=\"c\">C</footer></div>, la definición actual forma una \"L\" con \"a\" y pone comillas en grid-area: \"a\". Corrígela para tener 2 columnas 1fr 1fr, fila 1 \"a a\", fila 2 \"b c\" y grid-area sin comillas.",
            "hint": "Cambia \"a b\" por \"b c\" y quita las comillas de grid-area: a;.",
            "initialCode": ".layout-roto {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-template-rows: 60px 80px;\n  grid-template-areas:\n    \"a a\"\n    \"a b\";\n}\n\n#a { grid-area: \"a\"; }\n#b { grid-area: b; }\n#c { grid-area: c; }",
            "expectedOutput": "getBoundingClientRect('#a').width === 400\ngetBoundingClientRect('#b').width === 200\ngetBoundingClientRect('#c').width === 200",
            "previewHtml": "Sobre <div id=\"wrap\" class=\"layout-roto\" style=\"width: 400px;\"><header id=\"a\">A</header><section id=\"b\">B</section><footer id=\"c\">C</footer></div>",
            "referenceSolution": ".layout-roto { display:grid; grid-template-columns:1fr 1fr; grid-template-areas:\"a a\" \"b c\" } #a { grid-area:a } #b { grid-area:b } #c { grid-area:c }",
            "mustContain": [
              "display:",
              "grid-template-columns:",
              "grid-template-areas:",
              "grid-area:"
            ],
            "mustNotContain": [
              "\"a\";",
              "\"a b\""
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".layout-roto",
                  "property": "display",
                  "valueIncludes": "grid"
                },
                {
                  "selector": ".layout-roto",
                  "property": "grid-template-columns",
                  "valueIncludes": "1fr 1fr"
                },
                {
                  "selector": ".layout-roto",
                  "property": "grid-template-areas",
                  "valueIncludes": "\"a a\"\"b c\""
                },
                {
                  "selector": "#a",
                  "property": "grid-area",
                  "valueIncludes": "a"
                },
                {
                  "selector": "#b",
                  "property": "grid-area",
                  "valueIncludes": "b"
                },
                {
                  "selector": "#c",
                  "property": "grid-area",
                  "valueIncludes": "c"
                }
              ]
            }
          },
          {
            "id": "css-u5-l2-ex4",
            "title": "Mosaico editorial combinando span en columnas y filas con hueco vacío .",
            "prompt": "Sobre <div class=\"mosaico\" style=\"width: 340px;\"><div id=\"p1\" class=\"dest\">Principal</div><div id=\"p2\" class=\"lado\">Lado</div><div id=\"p3\" class=\"base\">Base</div></div>, configura .mosaico con display: grid, grid-template-columns: repeat(3, 100px), grid-auto-rows: 60px y gap: 20px. Posiciona .dest ocupando 2 columnas y 2 filas (grid-column: 1 / span 2; grid-row: 1 / span 2;), .lado en columna 3 y filas 1 / span 2, y .base en grid-column: 2 / -1; en fila 3 (dejando libre la primera celda de la fila 3).",
            "hint": "En .base declara grid-column: 2 / -1; grid-row: 3;.",
            "initialCode": ".mosaico { /* grid 3x100px, filas 60px, gap 20px */ }\n.dest { /* col 1 span 2, row 1 span 2 */ }\n.lado { /* col 3, row 1 span 2 */ }\n.base { /* col 2 / -1, row 3 */ }",
            "expectedOutput": "getBoundingClientRect('#p1').width === 220\ngetBoundingClientRect('#p1').height === 140\ngetBoundingClientRect('#p2').width === 100\ngetBoundingClientRect('#p2').height === 140\ngetBoundingClientRect('#p3').width === 220\ngetBoundingClientRect('#p3').left > getBoundingClientRect('#p1').left",
            "previewHtml": "Sobre <div class=\"mosaico\" style=\"width: 340px;\"><div id=\"p1\" class=\"dest\">Principal</div><div id=\"p2\" class=\"lado\">Lado</div><div id=\"p3\" class=\"base\">Base</div></div>",
            "referenceSolution": ".mosaico { display:grid; grid-template-columns:repeat(3, 100px); grid-auto-rows:60px; gap:20px } .dest { grid-column:1 / span 2; grid-row:1 / span 2 } .lado { grid-column:3; grid-row:1 / span 2 } .base { grid-column:2 / -1; grid-row:3 }",
            "mustContain": [
              "display:",
              "grid-template-columns:",
              "grid-auto-rows:",
              "gap:",
              "grid-column:",
              "grid-row:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".mosaico",
                  "property": "display",
                  "valueIncludes": "grid"
                },
                {
                  "selector": ".mosaico",
                  "property": "grid-template-columns",
                  "valueIncludes": "repeat(3,100px)"
                },
                {
                  "selector": ".mosaico",
                  "property": "grid-auto-rows",
                  "valueIncludes": "60px"
                },
                {
                  "selector": ".mosaico",
                  "property": "gap",
                  "valueIncludes": "20px"
                },
                {
                  "selector": ".dest",
                  "property": "grid-column",
                  "valueIncludes": "1/span 2"
                },
                {
                  "selector": ".dest",
                  "property": "grid-row",
                  "valueIncludes": "1/span 2"
                },
                {
                  "selector": ".lado",
                  "property": "grid-column",
                  "valueIncludes": "3"
                },
                {
                  "selector": ".lado",
                  "property": "grid-row",
                  "valueIncludes": "1/span 2"
                },
                {
                  "selector": ".base",
                  "property": "grid-column",
                  "valueIncludes": "2/-1"
                },
                {
                  "selector": ".base",
                  "property": "grid-row",
                  "valueIncludes": "3"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Grillas responsivas automáticas (auto-fit vs auto-fill, minmax(240px, 1fr))",
      "type": "EXERCISE_GUIDED",
      "xpReward": 220,
      "content": {
        "context": "En catálogos de cursos o tarjetas de productos quieres que quepan 4 columnas en monitores amplios, 2 en tabletas y 1 en teléfonos sin escribir reglas por cada punto de quiebre. repeat(auto-fit, minmax(...)) logra diseño intrínseco adaptable en una sola línea.",
        "theory": "Al combinar repeat() con las palabras clave auto-fill o auto-fit y minmax(min, 1fr), el navegador calcula cuántas columnas de al menos min píxeles caben en el contenedor y reparte el espacio restante con 1fr: css grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); La diferencia clave aparece cuando hay menos ítems que columnas posibles en una pantalla ancha (por ejemplo, 2 tarjetas en un espacio donde cabrían 4): - auto-fill: conserva las pistas vacías de la fila como columnas reservadas; las 2 tarjetas ocupan solo la mitad izquierda y dejan hueco vacío a la derecha. - auto-fit: colapsa a 0 las pistas vacías, permitiendo que las 2 tarjetas existentes se expandan (1fr) hasta llenar todo el ancho disponible de la fila. Además, envolver el mínimo con min(240px, 100%) garantiza que en un móvil de 200px o 320px (o contenedor angosto) el mínimo nunca supere al 100% del contenedor, previniendo scroll horizontal indeseado.",
        "comparison": "- Escribir minmax(280px, 1fr) sin min(280px, 100%) en contenedores estrechos: si el contenedor mide 240px, la pista mínima de 280px desborda 40px hacia afuera. - Confundir auto-fit con auto-fill cuando hay pocos ítems: si esperas tarjetas de ancho máximo fijo aunque solo haya 1 ó 2 elementos, auto-fit las estirará al 100% mientras auto-fill mantendrá el tamaño de pista de grilla. - Usar auto-fit con pistas fijas sin 1fr: repeat(auto-fit, 200px) no estira las columnas; el crecimiento requiere minmax(..., 1fr).",
        "instructions": "Crear galerías y cuadrículas de tarjetas que ajustan automáticamente su número de columnas según el espacio disponible sin necesidad de múltiples @media, diferenciando el comportamiento de auto-fit frente a auto-fill y evitando desbordamientos en pantallas estrechas con min(240px, 100%).",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<div id=\"fit\" class=\"galeria-fit\" style=\"width: 600px;\"><div id=\"f1\">1</div><div id=\"f2\">2</div></div>",
        "examples": [
          {
            "id": "css-u5-l3-example-1",
            "title": "Galería fluida con auto-fit expandiendo ítems disponibles",
            "explanation": "HTML de laboratorio: <div id=\"fit\" class=\"galeria-fit\" style=\"width: 600px;\"><div id=\"f1\">1</div><div id=\"f2\">2</div></div>",
            "code": ".galeria-fit {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));\n  gap: 20px;\n}",
            "expectedOutput": "getBoundingClientRect('#f1').width === 290\ngetBoundingClientRect('#f2').width === 290",
            "previewHtml": "<div id=\"fit\" class=\"galeria-fit\" style=\"width: 600px;\"><div id=\"f1\">1</div><div id=\"f2\">2</div></div>"
          },
          {
            "id": "css-u5-l3-example-2",
            "title": "Retícula con auto-fill preservando huecos vacíos",
            "explanation": "HTML de laboratorio: <div id=\"fill\" class=\"galeria-fill\" style=\"width: 640px;\"><div id=\"l1\">1</div><div id=\"l2\">2</div></div>",
            "code": ".galeria-fill {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));\n  gap: 20px;\n}",
            "expectedOutput": "getBoundingClientRect('#l1').width === 145\ngetBoundingClientRect('#l2').width === 145",
            "previewHtml": "<div id=\"fill\" class=\"galeria-fill\" style=\"width: 640px;\"><div id=\"l1\">1</div><div id=\"l2\">2</div></div>"
          }
        ],
        "exercises": [
          {
            "id": "css-u5-l3-ex1",
            "title": "Cuadrícula fluida básica con auto-fit",
            "prompt": "Sobre <div id=\"catalogo\" class=\"grid-auto\" style=\"width: 500px;\"><div id=\"c1\">A</div><div id=\"c2\">B</div></div>, configura .grid-auto con display: grid, grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)) y gap: 20px para que ambos ítems llenen la fila (240px cada uno).",
            "hint": "grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));.",
            "initialCode": ".grid-auto {\n  /* grid con auto-fit y minmax(200px, 1fr) */\n}",
            "expectedOutput": "getBoundingClientRect('#c1').width === 240\ngetBoundingClientRect('#c2').width === 240",
            "previewHtml": "Sobre <div id=\"catalogo\" class=\"grid-auto\" style=\"width: 500px;\"><div id=\"c1\">A</div><div id=\"c2\">B</div></div>",
            "referenceSolution": ".grid-auto { display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:20px }",
            "mustContain": [
              "display:",
              "grid-template-columns:",
              "gap:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".grid-auto",
                  "property": "display",
                  "valueIncludes": "grid"
                },
                {
                  "selector": ".grid-auto",
                  "property": "grid-template-columns",
                  "valueIncludes": "repeat(auto-fit,minmax(200px,1fr))"
                },
                {
                  "selector": ".grid-auto",
                  "property": "gap",
                  "valueIncludes": "20px"
                }
              ]
            }
          },
          {
            "id": "css-u5-l3-ex2",
            "title": "Preservar ancho de columna con auto-fill cuando faltan ítems",
            "prompt": "Sobre <div id=\"estante\" class=\"grid-fill\" style=\"width: 620px;\"><div id=\"e1\">Item 1</div></div>, configura .grid-fill con display: grid, grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)) y gap: 20px, dejando pistas vacías reservadas a la derecha de #e1.",
            "hint": "Usa repeat(auto-fill, minmax(140px, 1fr)).",
            "initialCode": ".grid-fill {\n  /* grid con auto-fill y minmax(140px, 1fr) */\n}",
            "expectedOutput": "getBoundingClientRect('#e1').width === 140",
            "previewHtml": "<div id=\"estante\" class=\"grid-fill\" style=\"width: 620px;\"><div id=\"e1\">Item 1</div></div>",
            "referenceSolution": "auto-fill{display:block}",
            "mustContain": [
              "display:"
            ],
            "mustNotContain": [
              "auto-fit"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "auto-fill",
                  "property": "display",
                  "valueIncludes": "block"
                }
              ]
            }
          },
          {
            "id": "css-u5-l3-ex3",
            "title": "Blindar grilla contra desbordamiento en contenedores estrechos con min()",
            "prompt": "Sobre <div id=\"movil\" class=\"cards-seguras\" style=\"width: 220px;\"><div id=\"m1\">Tarjeta 1</div><div id=\"m2\">Tarjeta 2</div></div>, la regla minmax(260px, 1fr) desborda los 220px del móvil (scrollWidth > 220). Envuelve 260px en min(260px, 100%) para que cada tarjeta mida 220px sin desbordar.",
            "hint": "Sustituye 260px por min(260px, 100%) dentro de minmax(...).",
            "initialCode": ".cards-seguras {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 16px;\n}",
            "expectedOutput": "document.querySelector('#movil').scrollWidth <= 220\ngetBoundingClientRect('#m1').width === 220\ngetBoundingClientRect('#m2').top > getBoundingClientRect('#m1').bottom",
            "previewHtml": "Sobre <div id=\"movil\" class=\"cards-seguras\" style=\"width: 220px;\"><div id=\"m1\">Tarjeta 1</div><div id=\"m2\">Tarjeta 2</div></div>",
            "referenceSolution": ".cards-seguras { display:grid; grid-template-columns:repeat(auto-fit, minmax(min(260px, 100%), 1fr)) }",
            "mustContain": [
              "display:",
              "grid-template-columns:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".cards-seguras",
                  "property": "display",
                  "valueIncludes": "grid"
                },
                {
                  "selector": ".cards-seguras",
                  "property": "grid-template-columns",
                  "valueIncludes": "repeat(auto-fit,minmax(min(260px,100%),1fr))"
                }
              ]
            }
          },
          {
            "id": "css-u5-l3-ex4",
            "title": "Comparativa lado a lado auto-fit vs auto-fill con tarjeta destacada",
            "prompt": "Sobre <div id=\"panel-a\" class=\"lista-a\" style=\"width: 500px;\"><article id=\"a1\">1</article><article id=\"a2\">2</article></div><div id=\"panel-b\" class=\"lista-b\" style=\"width: 500px;\"><article id=\"b1\">1</article><article id=\"b2\">2</article></div>, define .lista-a con auto-fit, minmax(min(150px, 100%), 1fr), grid-auto-rows: 80px y gap: 20px; y .lista-b igual pero con auto-fill.",
            "hint": "En 500px caben 3 pistas de 150px + 40px de gaps; auto-fill reserva 3 columnas y auto-fit colapsa la tercera.",
            "initialCode": ".lista-a { /* auto-fit + min(150px, 100%) + auto-rows 80px */ }\n.lista-b { /* auto-fill + min(150px, 100%) + auto-rows 80px */ }",
            "expectedOutput": "getBoundingClientRect('#a1').width === 240\ngetBoundingClientRect('#b1').width === 153 || Math.round(getBoundingClientRect('#b1').width) === 153\ngetBoundingClientRect('#a1').height === 80\ngetBoundingClientRect('#b1').height === 80",
            "previewHtml": "Sobre <div id=\"panel-a\" class=\"lista-a\" style=\"width: 500px;\"><article id=\"a1\">1</article><article id=\"a2\">2</article></div><div id=\"panel-b\" class=\"lista-b\" style=\"width: 500px;\"><article id=\"b1\">1</article><article id=\"b2\">2</article></div>",
            "referenceSolution": ".lista-a { display:grid; grid-template-columns:repeat(auto-fit, minmax(min(150px, 100%), 1fr)); grid-auto-rows:80px; gap:20px } .lista-b { display:grid; grid-template-columns:repeat(auto-fill, minmax(min(150px, 100%), 1fr)); grid-auto-rows:80px; gap:20px }",
            "mustContain": [
              "display:",
              "grid-template-columns:",
              "grid-auto-rows:",
              "gap:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".lista-a",
                  "property": "display",
                  "valueIncludes": "grid"
                },
                {
                  "selector": ".lista-a",
                  "property": "grid-template-columns",
                  "valueIncludes": "repeat(auto-fit,minmax(min(150px,100%),1fr))"
                },
                {
                  "selector": ".lista-a",
                  "property": "grid-auto-rows",
                  "valueIncludes": "80px"
                },
                {
                  "selector": ".lista-a",
                  "property": "gap",
                  "valueIncludes": "20px"
                },
                {
                  "selector": ".lista-b",
                  "property": "display",
                  "valueIncludes": "grid"
                },
                {
                  "selector": ".lista-b",
                  "property": "grid-template-columns",
                  "valueIncludes": "repeat(auto-fill,minmax(min(150px,100%),1fr))"
                },
                {
                  "selector": ".lista-b",
                  "property": "grid-auto-rows",
                  "valueIncludes": "80px"
                },
                {
                  "selector": ".lista-b",
                  "property": "gap",
                  "valueIncludes": "20px"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Alineación avanzada (place-items, place-content) y combinación Grid + Flexbox (subgrid conceptual)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 220,
      "content": {
        "context": "A veces quieres centrar un elemento dentro de su celda o centrar toda una retícula de 300×300 dentro de la pantalla, o alinear títulos de tres tarjetas vecinas aunque una tenga un título de dos líneas y otra de una línea. Ahí convergen place-, Grid + Flexbox y subgrid.",
        "theory": "CSS Grid distingue dos niveles de alineación con atajos sumamente concisos: - place-items: <align-items> <justify-items>: alinea cada contenido dentro de su propia celda. Un solo valor aplica a ambos ejes: place-items: center; centra horizontal y verticalmente cualquier hijo dentro de su celda (o en toda la pantalla si es una grilla de una celda). A nivel individual, un hijo usa place-self. - place-content: <align-content> <justify-content>: alinea todas las pistas de la retícula respecto al contenedor padre cuando las columnas/filas fijas miden menos que el contenedor (por ejemplo, place-content: center; sobre grid-template-columns: 120px 120px en un contenedor de 600px). Combinación Grid + Flexbox: la arquitectura más limpia consiste en usar Grid para el esqueleto bidimensional (la página, el tablero o la grilla de tarjetas) y Flexbox dentro de cada componente (cabecera de tarjeta, fila de etiquetas, barra de botones). subgrid conceptual: cuando varias tarjetas viven en una grilla padre y quieres que sus encabezados, cuerpos y pies compartan exactamente las mismas filas horizontales de la grilla padre, la tarjeta hija declara display: grid; grid-template-rows: subgrid; grid-row: span 3;, heredando las líneas de pista del padre para alinear partes internas entre tarjetas vecinas.",
        "comparison": "- Usar place-content: center con columnas 1fr: como 1fr ya consume todo el ancho disponible, no sobra espacio para que justify-content mueva las pistas; place-content solo se nota cuando las pistas son menores que el contenedor. - Confundir place-items con place-content: place-items mueve al hijo dentro de su celda (encogiéndolo de stretch a su contenido); place-content mueve el bloque entero de filas y columnas dentro del contenedor. - Forzar Grid para una simple fila de botones o Flexbox para una retícula de áreas: elige Grid cuando manden las columnas/filas del padre y Flexbox cuando mande el tamaño intrínseco de los hijos en un solo eje.",
        "instructions": "Alinear tanto los ítems dentro de cada celda (place-items, place-self) como el conjunto completo de pistas dentro de un contenedor más grande (place-content), combinar Grid para el marco bidimensional con Flexbox para los detalles internos y comprender cuándo subgrid alinea subelementos entre tarjetas vecinas.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<div id=\"c-items\" class=\"g1\" style=\"width: 300px; height: 200px;\"><span id=\"x1\" style=\"width: 60px; height: 40px;\">X</span></div><div id=\"c-content\" class=\"g2\" style=\"width: 300px; height: 200px;\"><span id=\"x2\">Y</span></div>",
        "examples": [
          {
            "id": "css-u5-l4-example-1",
            "title": "Centrado dual con place-items vs place-content",
            "explanation": "HTML de laboratorio: <div id=\"c-items\" class=\"g1\" style=\"width: 300px; height: 200px;\"><span id=\"x1\" style=\"width: 60px; height: 40px;\">X</span></div><div id=\"c-content\" class=\"g2\" style=\"width: 300px; height: 200px;\"><span id=\"x2\">Y</span></div>",
            "code": ".g1 {\n  display: grid;\n  place-items: center;\n}\n\n.g2 {\n  display: grid;\n  grid-template-columns: 100px;\n  grid-template-rows: 60px;\n  place-content: center;\n}",
            "expectedOutput": "getComputedStyle('#c-items').placeItems === 'center' || getComputedStyle('#c-items').alignItems === 'center'\ngetBoundingClientRect('#x1').left === 120\ngetBoundingClientRect('#x2').width === 100\ngetBoundingClientRect('#x2').left === 100",
            "previewHtml": "<div id=\"c-items\" class=\"g1\" style=\"width: 300px; height: 200px;\"><span id=\"x1\" style=\"width: 60px; height: 40px;\">X</span></div><div id=\"c-content\" class=\"g2\" style=\"width: 300px; height: 200px;\"><span id=\"x2\">Y</span></div>"
          },
          {
            "id": "css-u5-l4-example-2",
            "title": "Grid de tarjetas con subgrid en filas internas",
            "explanation": "HTML de laboratorio: <div id=\"grilla\" class=\"catalogo\" style=\"width: 420px;\"><article class=\"tarjeta\"><h3 id=\"t1\">Corto</h3><p id=\"p1\">Info</p></article><article class=\"tarjeta\"><h3 id=\"t2\">Título en dos líneas</h3><p id=\"p2\">Info</p></article></div>",
            "code": ".catalogo {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 20px;\n}\n\n.tarjeta {\n  display: grid;\n  grid-row: span 2;\n  grid-template-rows: subgrid;\n}",
            "expectedOutput": "getComputedStyle('.tarjeta').gridTemplateRows !== 'none'\nMath.round(getBoundingClientRect('#p1').top) === Math.round(getBoundingClientRect('#p2').top)",
            "previewHtml": "<div id=\"grilla\" class=\"catalogo\" style=\"width: 420px;\"><article class=\"tarjeta\"><h3 id=\"t1\">Corto</h3><p id=\"p1\">Info</p></article><article class=\"tarjeta\"><h3 id=\"t2\">Título en dos líneas</h3><p id=\"p2\">Info</p></article></div>"
          }
        ],
        "exercises": [
          {
            "id": "css-u5-l4-ex1",
            "title": "Centrar elemento en una pantalla con place-items: center",
            "prompt": "Sobre <div id=\"lienzo\" class=\"centro\" style=\"width: 300px; height: 200px;\"><div id=\"modal\" style=\"width: 100px; height: 60px;\">Modal</div></div>, configura .centro con display: grid y place-items: center.",
            "hint": "Escribe display: grid; place-items: center;.",
            "initialCode": ".centro {\n  /* Centrado bidimensional */\n}",
            "expectedOutput": "getComputedStyle('#lienzo').display === 'grid'\ngetBoundingClientRect('#modal').left === 100\ngetBoundingClientRect('#modal').top === 70",
            "previewHtml": "<div id=\"lienzo\" class=\"centro\" style=\"width: 300px; height: 200px;\"><div id=\"modal\" style=\"width: 100px; height: 60px;\">Modal</div></div>",
            "referenceSolution": "#lienzo { display: grid; }",
            "mustContain": [
              "display:"
            ],
            "mustNotContain": [
              "margin: auto"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#lienzo",
                  "property": "display",
                  "valueIncludes": "grid"
                }
              ]
            }
          },
          {
            "id": "css-u5-l4-ex2",
            "title": "Alinear la retícula completa al centro con place-content",
            "prompt": "Sobre <div id=\"tablero\" class=\"matriz\" style=\"width: 400px; height: 300px;\"><div id=\"c1\">1</div><div id=\"c2\">2</div></div>, define .matriz como display: grid con 2 columnas de 80px, 1 fila de 80px, gap: 20px (ancho total de pistas 180px) y céntralas dentro del contenedor de 400×300 usando place-content: center.",
            "hint": "grid-template-columns: repeat(2, 80px); grid-template-rows: 80px; gap: 20px; place-content: center;.",
            "initialCode": ".matriz {\n  /* 2 columnas de 80px, fila 80px, gap 20px y place-content */\n}",
            "expectedOutput": "getBoundingClientRect('#c1').left === 110\ngetBoundingClientRect('#c1').top === 110\ngetBoundingClientRect('#c2').width === 80",
            "previewHtml": "Sobre <div id=\"tablero\" class=\"matriz\" style=\"width: 400px; height: 300px;\"><div id=\"c1\">1</div><div id=\"c2\">2</div></div>",
            "referenceSolution": ".matriz { display:grid; grid-template-columns:80px 80px; grid-template-rows:80px; gap:20px; place-content:center }",
            "mustContain": [
              "display:",
              "grid-template-columns:",
              "grid-template-rows:",
              "gap:",
              "place-content:"
            ],
            "mustNotContain": [
              "place-items"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".matriz",
                  "property": "display",
                  "valueIncludes": "grid"
                },
                {
                  "selector": ".matriz",
                  "property": "grid-template-columns",
                  "valueIncludes": "80px 80px"
                },
                {
                  "selector": ".matriz",
                  "property": "grid-template-rows",
                  "valueIncludes": "80px"
                },
                {
                  "selector": ".matriz",
                  "property": "gap",
                  "valueIncludes": "20px"
                },
                {
                  "selector": ".matriz",
                  "property": "place-content",
                  "valueIncludes": "center"
                }
              ]
            }
          },
          {
            "id": "css-u5-l4-ex3",
            "title": "Corregir place-self vs alineación por defecto en celda",
            "prompt": "Sobre <div id=\"grid\" class=\"caja\" style=\"width: 240px; height: 120px;\"><span id=\"normal\" style=\"width: 60px; height: 40px;\">N</span><span id=\"especial\" class=\"abajo-der\" style=\"width: 60px; height: 40px;\">E</span></div>, .caja tiene grid-template-columns: 1fr 1fr; place-items: start;, pero .abajo-der usó erróneamente align-content: end en el hijo. Cámbialo por place-self: end; para enviarlo a la esquina inferior derecha de su celda.",
            "hint": "Reemplaza align-content: end; por place-self: end;.",
            "initialCode": ".caja {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  place-items: start;\n}\n\n.abajo-der {\n  align-content: end;\n}",
            "expectedOutput": "getBoundingClientRect('#normal').top === 0\ngetBoundingClientRect('#normal').left === 0\ngetBoundingClientRect('#especial').right === 240\ngetBoundingClientRect('#especial').bottom === 120",
            "previewHtml": "Sobre <div id=\"grid\" class=\"caja\" style=\"width: 240px; height: 120px;\"><span id=\"normal\" style=\"width: 60px; height: 40px;\">N</span><span id=\"especial\" class=\"abajo-der\" style=\"width: 60px; height: 40px;\">E</span></div>",
            "referenceSolution": ".caja { grid-template-columns:1fr 1fr; place-items:start } .abajo-der { place-self:end }",
            "mustContain": [
              "grid-template-columns:",
              "place-items:",
              "place-self:"
            ],
            "mustNotContain": [
              "align-content:"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".caja",
                  "property": "grid-template-columns",
                  "valueIncludes": "1fr 1fr"
                },
                {
                  "selector": ".caja",
                  "property": "place-items",
                  "valueIncludes": "start"
                },
                {
                  "selector": ".abajo-der",
                  "property": "place-self",
                  "valueIncludes": "end"
                }
              ]
            }
          },
          {
            "id": "css-u5-l4-ex4",
            "title": "Layout híbrido: Grid bidimensional con cabecera Flexbox y subgrid",
            "prompt": "Sobre <section id=\"muro\" class=\"muro\" style=\"width: 440px;\"><article class=\"card\"><header id=\"h1\" class=\"card-top\"><span>Plan A</span><span>$10</span></header><p id=\"d1\">Breve</p></article><article class=\"card\"><header id=\"h2\" class=\"card-top\"><span>Plan B extendido en dos líneas</span><span>$20</span></header><p id=\"d2\">Detalle</p></article></section>, configura .muro con display: grid, grid-template-columns: repeat(2, 1fr) y gap: 20px; .card con display: grid, grid-row: span 2 y grid-template-rows: subgrid; y .card-top con display: flex, justify-content: space-between y align-items: center.",
            "hint": "En .card, escribe display: grid; grid-row: span 2; grid-template-rows: subgrid;.",
            "initialCode": ".muro { /* grid de 2 columnas iguales con gap 20px */ }\n.card { /* subgrid de 2 filas */ }\n.card-top { /* flex con extremos separados y centrado vertical */ }",
            "expectedOutput": "getComputedStyle('#muro').display === 'grid'\ngetComputedStyle('#h1').display === 'flex'\ngetComputedStyle('#h1').justifyContent === 'space-between'\nMath.round(getBoundingClientRect('#d1').top) === Math.round(getBoundingClientRect('#d2').top)",
            "previewHtml": "<section id=\"muro\" class=\"muro\" style=\"width: 440px;\"><article class=\"card\"><header id=\"h1\" class=\"card-top\"><span>Plan A</span><span>$10</span></header><p id=\"d1\">Breve</p></article><article class=\"card\"><header id=\"h2\" class=\"card-top\"><span>Plan B extendido en dos líneas</span><span>$20</span></header><p id=\"d2\">Detalle</p></article></section>",
            "referenceSolution": "#muro { display: grid; }\n#h1 { display: flex; justify-content: space-between; }",
            "mustContain": [
              "display:",
              "justify-content:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#muro",
                  "property": "display",
                  "valueIncludes": "grid"
                },
                {
                  "selector": "#h1",
                  "property": "display",
                  "valueIncludes": "flex"
                },
                {
                  "selector": "#h1",
                  "property": "justify-content",
                  "valueIncludes": "space-between"
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluación: Maquetación bidimensional con CSS Grid",
    "description": "Examen práctico y teórico de Maquetación bidimensional con CSS Grid.",
    "passingScore": 70,
    "xpReward": 300,
    "theoryQuestions": [
      {
        "id": "css-u5-q1",
        "prompt": "¿Por qué grid-template-columns: repeat(3, 1fr); gap: 20px; es preferible a repeat(3, 33.33%); gap: 20px;?",
        "options": [
          "A: Porque fr descuenta primero los gap y pistas fijas antes de repartir el espacio libre, evitando desbordamientos.",
          "B: Porque % no está soportado en CSS Grid.",
          "C: Porque fr convierte el contenedor en Flexbox.",
          "D: Porque 1fr siempre equivale exactamente a 100px."
        ],
        "correctIndex": 0,
        "explanation": "Los porcentajes suman respecto al ancho total sin restar los gap, causando desbordamiento horizontal; fr reparte únicamente el espacio restante."
      },
      {
        "id": "css-u5-q2",
        "prompt": "¿Cuál de las siguientes configuraciones de grid-template-areas será descartada por el navegador por inválida?",
        "options": [
          "A: \"hdr hdr\" \"nav main\"",
          "B: \"hdr .\" \"nav main\"",
          "C: \"hdr hdr\" \"hdr main\"",
          "D: \"nav hdr\" \"nav main\""
        ],
        "correctIndex": 0,
        "explanation": "En \"hdr hdr\" / \"hdr main\", el área hdr adopta forma de \"L\"; todas las áreas nombradas deben ser estrictamente rectangulares."
      },
      {
        "id": "css-u5-q3",
        "prompt": "Tienes un contenedor de 900px con minmax(200px, 1fr) y únicamente 2 tarjetas dentro. ¿Qué sucede al elegir auto-fit frente a auto-fill?",
        "options": [
          "A: auto-fit fija ambas tarjetas a 200px y deja vacío a la derecha.",
          "B: auto-fill apila las 2 tarjetas en una sola columna.",
          "C: Ambos producen exactamente la misma anchura en las tarjetas.",
          "D: auto-fit colapsa las pistas vacías a 0 y estira las 2 tarjetas para llenar todo el ancho disponible; auto-fill conserva las pistas vacías reservadas."
        ],
        "correctIndex": 0,
        "explanation": "La diferencia visible entre ambos surge precisamente cuando sobran columnas vacías: auto-fit las colapsa y auto-fill las mantiene."
      },
      {
        "id": "css-u5-q4",
        "prompt": "¿Qué logra escribir minmax(min(260px, 100%), 1fr) en una retícula automática?",
        "options": [
          "A: Limita a 260px el ancho máximo de la tarjeta en escritorio.",
          "B: Impide que la pista mínima supere el 100% del contenedor si este mide menos de 260px (como en móviles estrechos), evitando scroll horizontal.",
          "C: Centra las tarjetas verticalmente.",
          "D: Desactiva el gap en dispositivos móviles."
        ],
        "correctIndex": 0,
        "explanation": "Cuando el ancho disponible baja de 260px, min(260px, 100%) evalúa a 100%, ajustando la tarjeta al ancho real del contenedor."
      },
      {
        "id": "css-u5-q5",
        "prompt": "Tienes un contenedor Grid de 500×400px con grid-template-columns: 100px 100px; grid-template-rows: 100px;. ¿Qué propiedad mueve el bloque entero de ambas columnas al centro del contenedor?",
        "options": [
          "A: place-items: center",
          "B: place-self: center",
          "C: place-content: center",
          "D: grid-auto-flow: center"
        ],
        "correctIndex": 0,
        "explanation": "place-content alinea las pistas de la grilla respecto al contenedor padre cuando estas son más pequeñas que el área total."
      },
      {
        "id": "css-u5-q6",
        "prompt": "¿Qué problema resuelve grid-template-rows: subgrid; en tarjetas colocadas dentro de una cuadrícula padre?",
        "options": [
          "A: Permite que las secciones internas (título, descripción, pie) de tarjetas vecinas compartan y alineen exactamente las filas de la retícula padre.",
          "B: Convierte automáticamente las tarjetas en botones accesibles.",
          "C: Elimina la necesidad de declarar display: grid en el padre.",
          "D: Fuerza a todas las imágenes a medir 100px."
        ],
        "correctIndex": 0,
        "explanation": "subgrid hace que el contenedor hijo adopte las pistas del padre en ese eje, logrando alineación horizontal transversal entre componentes hermanos."
      }
    ],
    "practicalTasks": [
      {
        "id": "css-u5-p1",
        "title": "Estructura de panel con grid-template-areas",
        "prompt": "Sobre <div id=\"app\" class=\"dashboard\" style=\"width: 500px;\"><header id=\"hdr\">H</header><aside id=\"menu\">M</aside><main id=\"body\">B</main><footer id=\"ftr\">F</footer></div>, configura .dashboard con display: grid, grid-template-columns: 140px 1fr, grid-template-rows: 50px 160px 40px y áreas \"hdr hdr\", \"menu body\", \"ftr ftr\", asignando cada grid-area a #hdr, #menu, #body y #ftr.",
        "hint": "No pongas comillas en los valores de grid-area.",
        "initialCode": "/* Configura .dashboard y las áreas nombradas */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<div id=\"app\" class=\"dashboard\" style=\"width: 500px;\"><header id=\"hdr\">H</header><aside id=\"menu\">M</aside><main id=\"body\">B</main><footer id=\"ftr\">F</footer></div>",
        "referenceSolution": ".dashboard{grid-template-columns:140px 1fr}",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ".dashboard",
              "property": "grid-template-columns",
              "valueIncludes": "140px 1fr"
            }
          ]
        },
        "mustContain": [
          "grid-template-columns:"
        ],
        "mustNotContain": []
      },
      {
        "id": "css-u5-p2",
        "title": "Cuadrícula responsiva segura con auto-fit y min()",
        "prompt": "Sobre <div id=\"cards\" class=\"galeria\" style=\"width: 520px;\"><div id=\"g1\">1</div><div id=\"g2\">2</div></div>, define .galeria con display: grid, grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)), grid-auto-rows: 90px y gap: 20px.",
        "hint": "Combina repeat(auto-fit, minmax(min(200px, 100%), 1fr)) con grid-auto-rows: 90px;.",
        "initialCode": ".galeria {\n  /* auto-fit seguro con min() */\n}",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "Sobre <div id=\"cards\" class=\"galeria\" style=\"width: 520px;\"><div id=\"g1\">1</div><div id=\"g2\">2</div></div>",
        "referenceSolution": ".galeria { display:grid; grid-template-columns:repeat(auto-fit, minmax(min(200px, 100%), 1fr)); grid-auto-rows:90px; gap:20px }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ".galeria",
              "property": "display",
              "valueIncludes": "grid"
            },
            {
              "selector": ".galeria",
              "property": "grid-template-columns",
              "valueIncludes": "repeat(auto-fit,minmax(min(200px,100%),1fr))"
            },
            {
              "selector": ".galeria",
              "property": "grid-auto-rows",
              "valueIncludes": "90px"
            },
            {
              "selector": ".galeria",
              "property": "gap",
              "valueIncludes": "20px"
            }
          ]
        },
        "mustContain": [
          "display:",
          "grid-template-columns:",
          "grid-auto-rows:",
          "gap:"
        ],
        "mustNotContain": []
      },
      {
        "id": "css-u5-p3",
        "title": "Híbrido Grid + Flexbox + place-items",
        "prompt": "Sobre <div id=\"wrap\" class=\"centro\" style=\"width: 400px; height: 260px;\"><section id=\"tarjeta\" class=\"panel\" style=\"width: 280px;\"><header id=\"cab\" class=\"cab\"><span>Estado</span><span>OK</span></header><p>Detalle</p></section></div>, centra #tarjeta dentro de .centro con display: grid y place-items: center, y distribuye .cab con display: flex y justify-content: space-between.",
        "hint": ".centro alinea con Grid y .cab reparte internamente con Flexbox.",
        "initialCode": ".centro { /* Grid centrado */ }\n.cab { /* Flexbox distribuido */ }",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "Sobre <div id=\"wrap\" class=\"centro\" style=\"width: 400px; height: 260px;\"><section id=\"tarjeta\" class=\"panel\" style=\"width: 280px;\"><header id=\"cab\" class=\"cab\"><span>Estado</span><span>OK</span></header><p>Detalle</p></section></div>",
        "referenceSolution": ".centro { display:grid; place-items:center } .cab { display:flex; justify-content:space-between }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ".centro",
              "property": "display",
              "valueIncludes": "grid"
            },
            {
              "selector": ".centro",
              "property": "place-items",
              "valueIncludes": "center"
            },
            {
              "selector": ".cab",
              "property": "display",
              "valueIncludes": "flex"
            },
            {
              "selector": ".cab",
              "property": "justify-content",
              "valueIncludes": "space-between"
            }
          ]
        },
        "mustContain": [
          "display:",
          "place-items:",
          "justify-content:"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
