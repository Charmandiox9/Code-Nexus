import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit3: SectionSeed = {
  concept: {
    slug: 'color-tipografia-y-temas',
    title: 'Color, tipografía y temas visuales',
    description:
      'Domina los modelos de color modernos (hex, rgb, hsl, oklch), contraste WCAG, tipografía web con line-height sin unidad y text-wrap, custom properties en :root y temas claro/oscuro sincronizados con color-scheme y light-dark().',
    orderIndex: 3,
  },
  lessons: [
    {
      title: 'Modelos de color (hex, rgb, hsl, oklch), opacidad y contraste legible (WCAG)',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 160,
      content: {
        context:
          'Elegir un color de acento atractivo no basta si el texto blanco encima resulta ilegible o si volver semitransparente un fondo desvanece también el texto interior. Comprender los modelos perceptuales (`hsl` y `oklch`) y el canal alfa evita problemas reales de accesibilidad.',
        theory: [
          'CSS moderno soporta cuatro notaciones principales sin necesidad de funciones heredadas `rgba()`/`hsla()`:\n- **Hexadecimal (`#rrggbb` / `#rrggbbaa`)**: compacta valores `00`–`ff` por canal rojo, verde y azul (los dos últimos dígitos opcionales controlan transparencia, p. ej. `#0f172a80`).\n- **RGB funcional (`rgb(15 23 42 / 0.85)`)**: sintaxis moderna separada por espacios con barra `/` para el canal alfa (`0` a `1` o `%`).\n- **HSL (`hsl(220 90% 56% / 0.9)`)**: separa **Matiz** (*Hue*, `0–360`), **Saturación** (`0–100%`) y **Luminosidad** (*Lightness*, `0–100%`), facilitando crear variantes más claras u oscuras manteniendo el mismo tono.\n- **OKLCH (`oklch(62% 0.19 250)`)**: modelo perceptual uniforme donde la primera cifra (`L`, luminosidad percibida), la segunda (`C`, croma) y la tercera (`H`, matiz) mantienen el brillo percibido constante al rotar matices, ideal para paletas accesibles.',
          'Es crucial diferenciar la **opacidad del canal alfa** (`background-color: rgb(15 23 42 / 0.2)`) de la **propiedad `opacity: 0.2`**: el canal alfa solo transparenta esa propiedad de color, mientras `opacity` atenúa la caja entera incluyendo texto, bordes e hijos. Para legibilidad, las pautas WCAG AA exigen al menos **4.5:1** en texto normal y **3:1** en texto grande o componentes gráficos.',
        ].join('\n\n'),
        comparison: [
          '- **Usar `opacity: 0.5` para hacer translúcido un fondo**: vuelve grisáceo y difícil de leer al texto hijo; usa canal alfa en `background-color`.',
          '- **Mezclar comas con barra `/` en `rgb()`**: `rgb(255, 0, 0 / 0.5)` es inválido; la sintaxis con `/` usa espacios (`rgb(255 0 0 / 0.5)`).',
          '- **Confiar en `hsl()` para igualar contraste entre amarillo y azul**: `hsl(60 100% 50%)` luce mucho más brillante que `hsl(240 100% 50%)`; `oklch()` sí conserva luminosidad perceptual estable.',
        ].join('\n'),
        instructions:
          'Representar colores y transparencias con sintaxis moderna (#rrggbb, rgb(), hsl(), oklch()), distinguir la opacidad de un canal alfa frente a opacity en toda la caja y asegurar contraste legible conforme a los criterios WCAG AA.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#fondo').opacity === '1'",
        previewHtml: '<div id="fondo" class="panel-alfa"><p id="txt">Lectura nítida</p></div>',
        examples: [
          {
            id: 'css-u3-l1-example-1',
            title: 'Canal alfa moderno en rgb() vs hsl()',
            explanation:
              'Usa sintaxis moderna de espacios con barra `/` en `rgb()` para atenuar solo el fondo sin afectar al texto.',
            code: [
              '.panel-alfa {',
              '  background-color: rgb(15 23 42 / 0.8);',
              '  color: hsl(210 40% 98%);',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#fondo').backgroundColor === 'rgba(15, 23, 42, 0.8)'",
              "getComputedStyle('#fondo').opacity === '1'",
              "getComputedStyle('#txt').color === 'rgb(248, 250, 252)'",
            ].join('\n'),
            previewHtml: '<div id="fondo" class="panel-alfa"><p id="txt">Lectura nítida</p></div>',
          },
          {
            id: 'css-u3-l1-example-2',
            title: 'Paleta perceptual con oklch() y contraste alto',
            explanation:
              'Define un botón verde de luminosidad controlada en `oklch()` con texto blanco de alto contraste.',
            code: [
              '.btn-oklch {',
              '  background-color: oklch(52% 0.16 150);',
              '  color: rgb(255 255 255);',
              '}',
            ].join('\n'),
            expectedOutput: [
              "cssRuleValue('.btn-oklch', 'background-color').includes('oklch') === true",
              "getComputedStyle('#ok').color === 'rgb(255, 255, 255)'",
            ].join('\n'),
            previewHtml: '<button id="ok" class="btn-oklch">Confirmar</button>',
          },
        ],
        exercises: [
          {
            id: 'css-u3-l1-ex1',
            title: 'Transparencia de fondo sin atenuar el texto',
            prompt:
              'Sobre `<div id="alerta" class="capa"><span id="msg">Aviso</span></div>`, configura `.capa` con `background-color: rgb(37 99 235 / 0.5)` y texto blanco `rgb(255 255 255)` sin modificar `opacity`.',
            hint: 'Usa espacios y barra diagonal: `background-color: rgb(37 99 235 / 0.5);`.',
            initialCode: [
              '.capa {',
              '  /* Fondo semitransparente con sintaxis moderna y texto blanco */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#alerta').backgroundColor === 'rgba(37, 99, 235, 0.5)'",
              "getComputedStyle('#alerta').opacity === '1'",
              "getComputedStyle('#alerta').color === 'rgb(255, 255, 255)'",
            ].join('\n'),
            previewHtml: '<div id="alerta" class="capa"><span id="msg">Aviso</span></div>',
            referenceSolution: [
              '.capa {',
              '  background-color: rgb(37 99 235 / 0.5);',
              '  color: rgb(255 255 255);',
              '}',
            ].join('\n'),
            mustContain: ['rgb(37 99 235 / 0.5)'],
            mustNotContain: ['opacity:', 'rgba('],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.capa',
                  property: 'background-color',
                  valueIncludes: 'rgb(37 99 235 / 0.5)',
                },
                {
                  selector: '.capa',
                  property: 'color',
                  valueRegex: '(#fff(?:fff)?|rgb\\(\\s*255[\\s,]+255[\\s,]+255\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u3-l1-ex2',
            title: 'Variantes de botón usando hsl()',
            prompt:
              'Sobre `<button id="b-suave" class="suave">Info</button><button id="b-fuerte" class="fuerte">Enviar</button>`, da a `.suave` un fondo `hsl(210 100% 95%)` con texto `hsl(210 80% 25%)`, y a `.fuerte` un fondo `hsl(210 90% 45%)` con texto blanco `#ffffff`.',
            hint: 'Escribe `hsl(210 100% 95%)` y `hsl(210 80% 25%)` en `.suave`, y `hsl(210 90% 45%)` en `.fuerte`.',
            initialCode: [
              '.suave {',
              '  /* Fondo claro y texto oscuro en hsl */',
              '}',
              '',
              '.fuerte {',
              '  /* Fondo intenso en hsl y texto blanco */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "cssRuleValue('.suave', 'background-color').includes('hsl') === true",
              "cssRuleValue('.fuerte', 'background-color').includes('hsl') === true",
              "getComputedStyle('#b-fuerte').color === 'rgb(255, 255, 255)'",
            ].join('\n'),
            previewHtml:
              '<button id="b-suave" class="suave">Info</button> <button id="b-fuerte" class="fuerte">Enviar</button>',
            referenceSolution: [
              '.suave {',
              '  background-color: hsl(210 100% 95%);',
              '  color: hsl(210 80% 25%);',
              '}',
              '',
              '.fuerte {',
              '  background-color: hsl(210 90% 45%);',
              '  color: #ffffff;',
              '}',
            ].join('\n'),
            mustContain: ['hsl('],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.suave',
                  property: 'background-color',
                  valueIncludes: 'hsl(210 100% 95%)',
                },
                {
                  selector: '.suave',
                  property: 'color',
                  valueIncludes: 'hsl(210 80% 25%)',
                },
                {
                  selector: '.fuerte',
                  property: 'background-color',
                  valueIncludes: 'hsl(210 90% 45%)',
                },
                {
                  selector: '.fuerte',
                  property: 'color',
                  valueRegex: '(#fff(?:fff)?|rgb\\(\\s*255[\\s,]+255[\\s,]+255\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u3-l1-ex3',
            title: 'Corregir bajo contraste y error de opacity heredada',
            prompt:
              'Sobre `<div id="tarjeta" class="aviso-roto">Texto importante</div>`, la regla usa `opacity: 0.2` y texto `#cbd5e1` sobre fondo `#f8fafc`, resultando ilegible. Reemplázalo por `background-color: rgb(15 23 42 / 0.9)`, elimina `opacity` y fija texto `rgb(248 250 252)` con contraste alto.',
            hint: 'Quita `opacity: 0.2;`, pon `background-color: rgb(15 23 42 / 0.9);` y `color: rgb(248 250 252);`.',
            initialCode: [
              '.aviso-roto {',
              '  background-color: #f8fafc;',
              '  color: #cbd5e1;',
              '  opacity: 0.2;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#tarjeta').opacity === '1'",
              "getComputedStyle('#tarjeta').backgroundColor === 'rgba(15, 23, 42, 0.9)'",
              "getComputedStyle('#tarjeta').color === 'rgb(248, 250, 252)'",
            ].join('\n'),
            previewHtml: '<div id="tarjeta" class="aviso-roto">Texto importante</div>',
            referenceSolution: [
              '.aviso-roto {',
              '  background-color: rgb(15 23 42 / 0.9);',
              '  color: rgb(248 250 252);',
              '}',
            ].join('\n'),
            mustContain: ['rgb(15 23 42 / 0.9)', 'rgb(248 250 252)'],
            mustNotContain: ['opacity:'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.aviso-roto',
                  property: 'background-color',
                  valueIncludes: 'rgb(15 23 42 / 0.9)',
                },
                {
                  selector: '.aviso-roto',
                  property: 'color',
                  valueRegex: '(#f8fafc|rgb\\(\\s*248[\\s,]+250[\\s,]+252\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u3-l1-ex4',
            title: 'Insignia de estado con oklch() y borde translúcido hexadecimal',
            prompt:
              'Sobre `<span id="estado" class="estado-ok">Operativo</span>`, define `.estado-ok` con `background-color: oklch(93% 0.06 145)`, texto `oklch(32% 0.10 145)` y borde `2px solid #16653440` (hexadecimal de 8 dígitos con transparencia `40`).',
            hint: 'Aplica `background-color: oklch(93% 0.06 145);`, `color: oklch(32% 0.10 145);` y `border: 2px solid #16653440;`.',
            initialCode: [
              '.estado-ok {',
              '  /* oklch para fondo y texto, hex de 8 dígitos para borde */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "cssRuleValue('.estado-ok', 'background-color').includes('oklch') === true",
              "cssRuleValue('.estado-ok', 'color').includes('oklch') === true",
              "getComputedStyle('#estado').borderTopWidth === '2px'",
            ].join('\n'),
            previewHtml: '<span id="estado" class="estado-ok">Operativo</span>',
            referenceSolution: [
              '.estado-ok {',
              '  background-color: oklch(93% 0.06 145);',
              '  color: oklch(32% 0.10 145);',
              '  border: 2px solid #16653440;',
              '}',
            ].join('\n'),
            mustContain: ['oklch(', '#16653440'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.estado-ok',
                  property: 'background-color',
                  valueRegex: 'oklch\\(93%\\s*0\\.06\\s+145\\)',
                },
                {
                  selector: '.estado-ok',
                  property: 'color',
                  valueRegex: 'oklch\\(32%\\s*0\\.10?\\s+145\\)',
                },
                {
                  selector: '.estado-ok',
                  property: 'border',
                  valueRegex: '2px.*solid.*#16653440',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Tipografía web y ritmo vertical (font-family, font-weight, line-height, letter-spacing, text-wrap: balance)',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 160,
      content: {
        context:
          'Incluso con una paleta cuidada, un artículo con interlineado apretado (`1.0`) o titulares con una palabra huérfana en la última línea cansa la vista. Ajustar correctamente `line-height` sin unidad y las propiedades tipográficas transforma la legibilidad de cualquier interfaz.',
        theory: [
          'La tipografía en CSS se apoya en cinco propiedades clave:\n- **`font-family`**: lista ordenada de fuentes separadas por coma terminada en una familia genérica (`sans-serif`, `serif`, `monospace`). Los nombres con espacios van entre comillas (`"Space Grotesk", system-ui, sans-serif`).\n- **`font-weight`**: peso numérico de `100` a `900` (`400` normal, `700` negrita).\n- **`line-height`**: altura de línea. **Se recomienda usar un número sin unidad** (ej. `1.6` en cuerpo y `1.15` en titulares grandes) porque los hijos heredan el factor multiplicador y lo escalan a su propio `font-size`, en lugar de heredar un valor fijo en `px` que causaría superposición.\n- **`letter-spacing`**: ajuste de espaciado entre caracteres en `em` (por ejemplo `-0.02em` en titulares grandes o `0.06em` en etiquetas en mayúsculas).\n- **`text-wrap`**: `balance` distribuye las líneas de títulos cortos (`h1`–`h3`) de forma simétrica para evitar palabras sueltas al final, mientras `pretty` evita líneas huérfanas al final de párrafos.',
        ].join('\n\n'),
        comparison: [
          '- **Definir `line-height: 24px` o `1.5em` en `body`**: los `<h1>` de `40px` heredan `24px` de alto de línea y sus líneas terminan chocando entre sí; usa `line-height: 1.5` sin unidad.',
          '- **Usar `letter-spacing` negativo en texto pequeño de cuerpo**: vuelve borrosa la lectura; resérvalo para titulares grandes o ajusta ligeramente en positivo para microetiquetas en mayúsculas.',
          '- **Olvidar la familia genérica final en `font-family`**: si la fuente personalizada no carga, el navegador caerá en la fuente predeterminada del sistema sin guía.',
        ].join('\n'),
        instructions:
          'Construir pilas tipográficas seguras con respaldo de sistema, ajustar pesos, interlineado sin unidad y tracking según jerarquía visual, y equilibrar saltos de línea en titulares con text-wrap: balance o párrafos con text-wrap: pretty.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#h1-art').textWrap === 'balance'",
        previewHtml: '<article class="articulo"><h1 id="h1-art">Titular</h1><p id="p-art">Cuerpo</p></article>',
        examples: [
          {
            id: 'css-u3-l2-example-1',
            title: 'Herencia limpia de line-height sin unidad',
            explanation:
              'Un `line-height: 1.5` en `.articulo` escala proporcionalmente tanto para `32px` (`48px`) como para `16px` (`24px`).',
            code: [
              '.articulo {',
              '  font-family: "Fira Sans", system-ui, sans-serif;',
              '  line-height: 1.5;',
              '}',
              '',
              '#h1-art {',
              '  font-size: 32px;',
              '  font-weight: 700;',
              '  text-wrap: balance;',
              '}',
              '',
              '#p-art {',
              '  font-size: 16px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#h1-art').lineHeight === '48px'",
              "getComputedStyle('#p-art').lineHeight === '24px'",
              "getComputedStyle('#h1-art').textWrap === 'balance'",
            ].join('\n'),
            previewHtml:
              '<article class="articulo"><h1 id="h1-art">Titular equilibrado de ejemplo</h1><p id="p-art">Cuerpo de texto con altura de línea proporcional.</p></article>',
          },
          {
            id: 'css-u3-l2-example-2',
            title: 'Etiqueta en mayúsculas con letter-spacing y fuente monoespaciada',
            explanation:
              'Combina fuente monoespaciada, peso seminegrita, tracking amplio `0.08em` y `text-transform: uppercase`.',
            code: [
              '.etiqueta-mono {',
              '  font-family: "JetBrains Mono", ui-monospace, monospace;',
              '  font-size: 14px;',
              '  font-weight: 600;',
              '  letter-spacing: 0.08em;',
              '  text-transform: uppercase;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#kicker').fontWeight === '600'",
              "getComputedStyle('#kicker').textTransform === 'uppercase'",
              "getComputedStyle('#kicker').fontFamily.includes('monospace')",
            ].join('\n'),
            previewHtml: '<span id="kicker" class="etiqueta-mono">v2.4.0</span>',
          },
        ],
        exercises: [
          {
            id: 'css-u3-l2-ex1',
            title: 'Pila tipográfica segura y altura de línea legible',
            prompt:
              'Sobre `<p id="texto" class="cuerpo" style="font-size: 16px;">Lectura principal del sitio.</p>`, define en `.cuerpo` `font-family: "Fira Sans", system-ui, sans-serif;` y `line-height: 1.6;`.',
            hint: 'Recuerda rodear `"Fira Sans"` con comillas y escribir `line-height: 1.6;` sin `px` ni `em`.',
            initialCode: ['.cuerpo {', '  /* font-family y line-height sin unidad */', '}'].join('\n'),
            expectedOutput: [
              "getComputedStyle('#texto').fontFamily.includes('sans-serif')",
              "parseFloat(getComputedStyle('#texto').lineHeight) === 25.6",
            ].join('\n'),
            previewHtml: '<p id="texto" class="cuerpo" style="font-size: 16px;">Lectura principal del sitio.</p>',
            referenceSolution: [
              '.cuerpo {',
              '  font-family: "Fira Sans", system-ui, sans-serif;',
              '  line-height: 1.6;',
              '}',
            ].join('\n'),
            mustContain: ['sans-serif', 'line-height: 1.6'],
            mustNotContain: ['px'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.cuerpo',
                  property: 'font-family',
                  valueIncludes: 'sans-serif',
                },
                {
                  selector: '.cuerpo',
                  property: 'line-height',
                  valueRegex: '^1\\.6$',
                },
              ],
            },
          },
          {
            id: 'css-u3-l2-ex2',
            title: 'Titular balanceado con peso y tracking ajustado',
            prompt:
              'Sobre `<h1 id="titulo" class="display" style="font-size: 40px;">Arquitectura de interfaces accesibles</h1>`, estiliza `.display` con `font-weight: 700`, `line-height: 1.15`, `letter-spacing: -0.02em` y `text-wrap: balance`.',
            hint: 'Escribe exactamente las cuatro propiedades dentro de `.display`.',
            initialCode: [
              '.display {',
              '  /* Peso, interlineado, letter-spacing y text-wrap */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#titulo').fontWeight === '700'",
              "parseFloat(getComputedStyle('#titulo').lineHeight) === 46",
              "getComputedStyle('#titulo').textWrap === 'balance'",
            ].join('\n'),
            previewHtml:
              '<h1 id="titulo" class="display" style="font-size: 40px;">Arquitectura de interfaces accesibles</h1>',
            referenceSolution: [
              '.display {',
              '  font-weight: 700;',
              '  line-height: 1.15;',
              '  letter-spacing: -0.02em;',
              '  text-wrap: balance;',
              '}',
            ].join('\n'),
            mustContain: ['font-weight: 700', 'line-height: 1.15', 'letter-spacing: -0.02em', 'text-wrap: balance'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.display',
                  property: 'font-weight',
                  valueIncludes: '700',
                },
                {
                  selector: '.display',
                  property: 'line-height',
                  valueIncludes: '1.15',
                },
                {
                  selector: '.display',
                  property: 'letter-spacing',
                  valueIncludes: '-0.02em',
                },
                {
                  selector: '.display',
                  property: 'text-wrap',
                  valueIncludes: 'balance',
                },
              ],
            },
          },
          {
            id: 'css-u3-l2-ex3',
            title: 'Reparar colisión vertical por line-height fijo en px',
            prompt:
              'Sobre `<section class="nota"><h2 id="sub" style="font-size: 30px;">Título grande</h2><p id="p-nota" style="font-size: 16px;">Detalle</p></section>`, `.nota` declara `line-height: 20px;`, dejando al `<h2>` de `30px` con líneas superpuestas. Cámbialo a un factor sin unidad `1.5` para que `<h2>` escale a `45px` y `<p>` a `24px`.',
            hint: 'Reemplaza `20px` por `1.5` sin unidad.',
            initialCode: ['.nota {', '  line-height: 20px;', '}'].join('\n'),
            expectedOutput: [
              "getComputedStyle('#sub').lineHeight === '45px'",
              "getComputedStyle('#p-nota').lineHeight === '24px'",
            ].join('\n'),
            previewHtml:
              '<section class="nota"><h2 id="sub" style="font-size: 30px;">Título grande</h2><p id="p-nota" style="font-size: 16px;">Detalle</p></section>',
            referenceSolution: ['.nota {', '  line-height: 1.5;', '}'].join('\n'),
            mustContain: ['line-height: 1.5'],
            mustNotContain: ['20px'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.nota',
                  property: 'line-height',
                  valueRegex: '^1\\.5$',
                },
              ],
            },
          },
          {
            id: 'css-u3-l2-ex4',
            title: 'Ritmo vertical completo entre encabezado, kicker y párrafo',
            prompt:
              'Sobre `<header class="editorial"><span id="cat" class="kicker">Módulo 3</span><h2 id="tit" class="encabezado">Escalas tipográficas</h2><p id="desc" class="bajada" style="font-size: 16px;">Contenido descriptivo.</p></header>`, aplica a `.kicker` fuente `monospace`, `font-size: 12px`, `letter-spacing: 0.08em` y `text-transform: uppercase`; a `.encabezado` `font-weight: 700`, `line-height: 1.2` y `text-wrap: balance`; y a `.bajada` `line-height: 1.6` y `text-wrap: pretty`.',
            hint: 'Incluye `font-family: "JetBrains Mono", monospace;` en `.kicker`.',
            initialCode: [
              '.kicker {',
              '  /* monospace, 12px, letter-spacing y uppercase */',
              '}',
              '',
              '.encabezado {',
              '  /* peso 700, line-height 1.2, balance */',
              '}',
              '',
              '.bajada {',
              '  /* line-height 1.6 y text-wrap pretty */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#cat').fontSize === '12px'",
              "getComputedStyle('#cat').textTransform === 'uppercase'",
              "getComputedStyle('#tit').textWrap === 'balance'",
              "parseFloat(getComputedStyle('#desc').lineHeight) === 25.6",
              "getComputedStyle('#desc').textWrap === 'pretty'",
            ].join('\n'),
            previewHtml:
              '<header class="editorial"><span id="cat" class="kicker">Módulo 3</span><h2 id="tit" class="encabezado">Escalas tipográficas</h2><p id="desc" class="bajada" style="font-size: 16px;">Contenido descriptivo para validar ritmo vertical.</p></header>',
            referenceSolution: [
              '.kicker {',
              '  font-family: "JetBrains Mono", monospace;',
              '  font-size: 12px;',
              '  letter-spacing: 0.08em;',
              '  text-transform: uppercase;',
              '}',
              '',
              '.encabezado {',
              '  font-weight: 700;',
              '  line-height: 1.2;',
              '  text-wrap: balance;',
              '}',
              '',
              '.bajada {',
              '  line-height: 1.6;',
              '  text-wrap: pretty;',
              '}',
            ].join('\n'),
            mustContain: ['monospace', 'text-wrap: balance', 'text-wrap: pretty'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.kicker',
                  property: 'font-family',
                  valueIncludes: 'monospace',
                },
                {
                  selector: '.kicker',
                  property: 'font-size',
                  valueIncludes: '12px',
                },
                {
                  selector: '.kicker',
                  property: 'text-transform',
                  valueIncludes: 'uppercase',
                },
                {
                  selector: '.encabezado',
                  property: 'line-height',
                  valueIncludes: '1.2',
                },
                {
                  selector: '.encabezado',
                  property: 'text-wrap',
                  valueIncludes: 'balance',
                },
                {
                  selector: '.bajada',
                  property: 'line-height',
                  valueIncludes: '1.6',
                },
                {
                  selector: '.bajada',
                  property: 'text-wrap',
                  valueIncludes: 'pretty',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Propiedades personalizadas (--tokens en :root, var(--token, respaldo) y alcance en cascada)',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 180,
      content: {
        context:
          'En un sistema de diseño real no repites `#2563eb` o `16px` en cincuenta archivos: centralizas `--color-primario` y `--espacio-base` en `:root`, y permites que una tarjeta destacada o variante `.peligro` redefina solo el token local `--acento` para actualizar todo su árbol hijo.',
        theory: [
          'Las **propiedades personalizadas** (variables CSS) comienzan obligatoriamente con doble guion `--` (son sensibles a mayúsculas y minúsculas, `--Color` ≠ `--color`). Se declaran dentro de cualquier selector —habitualmente `:root` para alcance global equivalente a `<html>`— y se leen mediante la función **`var(--nombre, valor-de-respaldo)`**.',
          'Sus reglas esenciales en el motor de estilos son:\n1. **Heredan por defecto**: si defines `--acento: #2563eb;` en `.tarjeta`, cualquier hijo interno puede leer `var(--acento)`.\n2. **Alcance local en cascada**: puedes redefinir `--acento: #dc2626;` dentro de `.tarjeta.error` sin reescribir las reglas `border-color: var(--acento)` ni `color: var(--acento)` de los hijos.\n3. **Respaldo seguro**: `var(--radio, 8px)` usa `8px` si `--radio` no está definido o es inválido en ese ámbito.\n4. **Composición con `calc()`**: las variables almacenan fragmentos de valor que puedes combinar en tiempo real, por ejemplo `padding: calc(var(--unidad) * 2);`.',
        ].join('\n\n'),
        comparison: [
          '- **Usar variables CSS en nombres de propiedad o selectores**: `var(--lado): 10px;` o `@media (min-width: var(--bp))` **no es válido** en CSS estándar; `var()` solo sirve en valores de propiedades.',
          '- **Definir `--token: initial;` esperando activar el respaldo**: si la variable se declara vacía o inválida tras resolverse, pierde el tipo esperado; para usar el respaldo en `var(--x, 12px)`, `--x` debe estar indefinida en esa rama.',
          '- **Olvidar el doble guion `--`**: escribir `root { color-primario: red; }` es ignorado como propiedad desconocida.',
        ].join('\n'),
        instructions:
          'Definir design tokens globales en :root, consumirlos con var(--nombre, respaldo), sobrescribir su alcance localmente en componentes específicos sin duplicar reglas CSS y comprender que las propiedades personalizadas participan activamente en la cascada y herencia.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#b1').backgroundColor === 'rgb(37, 99, 235)'",
        previewHtml: '<button id="b1" class="btn-token">Acción</button>',
        examples: [
          {
            id: 'css-u3-l3-example-1',
            title: 'Tokens globales en :root y valor de respaldo',
            explanation:
              'Declara tokens en `:root`, opera con `calc()` y aplica un respaldo `6px` cuando `--radio-no-definido` no existe.',
            code: [
              ':root {',
              '  --color-primario: rgb(37, 99, 235);',
              '  --espacio-base: 8px;',
              '}',
              '',
              '.btn-token {',
              '  background-color: var(--color-primario);',
              '  padding: calc(var(--espacio-base) * 2);',
              '  border-radius: var(--radio-no-definido, 6px);',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#b1').backgroundColor === 'rgb(37, 99, 235)'",
              "getComputedStyle('#b1').paddingTop === '16px'",
              "getComputedStyle('#b1').borderTopLeftRadius === '6px'",
            ].join('\n'),
            previewHtml: '<button id="b1" class="btn-token">Acción</button>',
          },
          {
            id: 'css-u3-l3-example-2',
            title: 'Alcance local en cascada sobre un componente',
            explanation:
              'Redefinir `--color-acento` en `.caja.urgente` actualiza `.insignia` automáticamente sin duplicar sus reglas.',
            code: [
              '.caja {',
              '  --color-acento: rgb(22, 163, 74);',
              '}',
              '',
              '.caja.urgente {',
              '  --color-acento: rgb(220, 38, 38);',
              '}',
              '',
              '.insignia {',
              '  color: var(--color-acento);',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#s1').color === 'rgb(22, 163, 74)'",
              "getComputedStyle('#s2').color === 'rgb(220, 38, 38)'",
            ].join('\n'),
            previewHtml:
              '<div class="caja"><span id="s1" class="insignia">OK</span></div><div class="caja urgente"><span id="s2" class="insignia">Error</span></div>',
          },
        ],
        exercises: [
          {
            id: 'css-u3-l3-ex1',
            title: 'Declarar tokens en :root y aplicarlos a una tarjeta',
            prompt:
              'Sobre `<section id="panel" class="card">Contenido</section>`, declara en `:root` `--fondo-card: rgb(248, 250, 252);` y `--borde-card: rgb(203, 213, 225);`, y aplícalos en `.card` mediante `background-color` y `border: 2px solid var(--borde-card)`.',
            hint: 'Usa `background-color: var(--fondo-card);` y `border: 2px solid var(--borde-card);`.',
            initialCode: [
              ':root {',
              '  /* Declara --fondo-card y --borde-card */',
              '}',
              '',
              '.card {',
              '  /* Usa las variables con var() */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#panel').backgroundColor === 'rgb(248, 250, 252)'",
              "getComputedStyle('#panel').borderTopColor === 'rgb(203, 213, 225)'",
              "getComputedStyle('#panel').borderTopWidth === '2px'",
            ].join('\n'),
            previewHtml: '<section id="panel" class="card">Contenido</section>',
            referenceSolution: [
              ':root {',
              '  --fondo-card: rgb(248, 250, 252);',
              '  --borde-card: rgb(203, 213, 225);',
              '}',
              '',
              '.card {',
              '  background-color: var(--fondo-card);',
              '  border: 2px solid var(--borde-card);',
              '}',
            ].join('\n'),
            mustContain: [':root', '--fondo-card', '--borde-card', 'var('],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: ':root',
                  property: '--fondo-card',
                  valueRegex: '(#f8fafc|rgb\\(\\s*248[\\s,]+250[\\s,]+252\\s*\\))',
                },
                {
                  selector: ':root',
                  property: '--borde-card',
                  valueRegex: '(#cbd5e1|rgb\\(\\s*203[\\s,]+213[\\s,]+225\\s*\\))',
                },
                {
                  selector: '.card',
                  property: 'background-color',
                  valueIncludes: 'var(--fondo-card)',
                },
                {
                  selector: '.card',
                  property: 'border',
                  valueRegex: '2px.*solid.*var\\(--borde-card\\)',
                },
              ],
            },
          },
          {
            id: 'css-u3-l3-ex2',
            title: 'Aplicar valor de respaldo en var() ante token ausente',
            prompt:
              'Sobre `<div id="bloque" class="modulo">Módulo</div>`, `:root` solo define `--unidad: 10px;`. Estiliza `.modulo` usando `padding: calc(var(--unidad) * 2)` (`20px`) y `color: var(--texto-opcional, rgb(30, 41, 59))` sin definir `--texto-opcional` en `:root`.',
            hint: '`color: var(--texto-opcional, rgb(30, 41, 59));`.',
            initialCode: [
              ':root {',
              '  --unidad: 10px;',
              '}',
              '',
              '.modulo {',
              '  /* Usa calc() con --unidad y respaldo para --texto-opcional */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#bloque').paddingTop === '20px'",
              "getComputedStyle('#bloque').color === 'rgb(30, 41, 59)'",
            ].join('\n'),
            previewHtml: '<div id="bloque" class="modulo">Módulo</div>',
            referenceSolution: [
              ':root {',
              '  --unidad: 10px;',
              '}',
              '',
              '.modulo {',
              '  padding: calc(var(--unidad) * 2);',
              '  color: var(--texto-opcional, rgb(30, 41, 59));',
              '}',
            ].join('\n'),
            mustContain: ['calc(', 'var(--unidad)', 'var(--texto-opcional,'],
            mustNotContain: ['--texto-opcional:'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.modulo',
                  property: 'padding',
                  valueRegex: 'calc\\(\\s*var\\(--unidad\\)\\s*\\*\\s*2\\s*\\)',
                },
                {
                  selector: '.modulo',
                  property: 'color',
                  valueIncludes: 'var(--texto-opcional,rgb(30,41,59))',
                },
              ],
            },
          },
          {
            id: 'css-u3-l3-ex3',
            title: 'Reparar variable mal referenciada y sensible a mayúsculas',
            prompt:
              'Sobre `<button id="btn" class="cta">Enviar</button>`, el código inicial falla porque `:root` define `--colorBtn` en camelCase pero `.cta` busca `var(colorbtn)`. Corrige ambos para usar `--color-btn: rgb(124, 58, 237)` (`#7c3aed`) y aplicarlo correctamente.',
            hint: 'Asegúrate de que tanto la declaración como `var(...)` usen exactamente `--color-btn`.',
            initialCode: [
              ':root {',
              '  --colorBtn: #7c3aed;',
              '}',
              '',
              '.cta {',
              '  background-color: var(colorbtn);',
              '  color: #ffffff;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#btn').backgroundColor === 'rgb(124, 58, 237)'",
              "getComputedStyle('#btn').color === 'rgb(255, 255, 255)'",
            ].join('\n'),
            previewHtml: '<button id="btn" class="cta">Enviar</button>',
            referenceSolution: [
              ':root {',
              '  --color-btn: rgb(124, 58, 237);',
              '}',
              '',
              '.cta {',
              '  background-color: var(--color-btn);',
              '  color: #ffffff;',
              '}',
            ].join('\n'),
            mustContain: ['--color-btn', 'var(--color-btn)'],
            mustNotContain: ['var(colorbtn)'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: ':root',
                  property: '--color-btn',
                  valueRegex: '(#7c3aed|rgb\\(\\s*124[\\s,]+58[\\s,]+237\\s*\\))',
                },
                {
                  selector: '.cta',
                  property: 'background-color',
                  valueIncludes: 'var(--color-btn)',
                },
              ],
            },
          },
          {
            id: 'css-u3-l3-ex4',
            title: 'Tematización por subárbol redefiniendo un único token',
            prompt:
              'Sobre `<div class="panel"><button id="b-info" class="pill">Info</button></div><div class="panel peligro"><button id="b-err" class="pill">Borrar</button></div>`, define `--tono: rgb(2, 132, 199)` en `.panel`, sobrescribe `--tono: rgb(220, 38, 38)` en `.panel.peligro`, y escribe una sola regla `.pill` que use `background-color: var(--tono)` y `color: rgb(255, 255, 255)`.',
            hint: '`.pill` solo necesita `background-color: var(--tono); color: rgb(255, 255, 255);`.',
            initialCode: [
              '.panel {',
              '  /* Token base --tono */',
              '}',
              '',
              '.panel.peligro {',
              '  /* Redefinición local de --tono */',
              '}',
              '',
              '.pill {',
              '  /* Única regla de estilo para ambos botones */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#b-info').backgroundColor === 'rgb(2, 132, 199)'",
              "getComputedStyle('#b-err').backgroundColor === 'rgb(220, 38, 38)'",
              "getComputedStyle('#b-err').color === 'rgb(255, 255, 255)'",
            ].join('\n'),
            previewHtml:
              '<div class="panel"><button id="b-info" class="pill">Info</button></div><div class="panel peligro"><button id="b-err" class="pill">Borrar</button></div>',
            referenceSolution: [
              '.panel {',
              '  --tono: rgb(2, 132, 199);',
              '}',
              '',
              '.panel.peligro {',
              '  --tono: rgb(220, 38, 38);',
              '}',
              '',
              '.pill {',
              '  background-color: var(--tono);',
              '  color: rgb(255, 255, 255);',
              '}',
            ].join('\n'),
            mustContain: ['--tono:', 'var(--tono)'],
            mustNotContain: ['#b-info', '#b-err', '.peligro .pill'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.panel',
                  property: '--tono',
                  valueRegex: '(#0284c7|rgb\\(\\s*2[\\s,]+132[\\s,]+199\\s*\\))',
                },
                {
                  selector: '.panel.peligro',
                  property: '--tono',
                  valueRegex: '(#dc2626|rgb\\(\\s*220[\\s,]+38[\\s,]+38\\s*\\))',
                },
                {
                  selector: '.pill',
                  property: 'background-color',
                  valueIncludes: 'var(--tono)',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Temas claro y oscuro sincronizados (color-scheme, @media (prefers-color-scheme), función light-dark())',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 180,
      content: {
        context:
          'Un modo oscuro mal implementado deja barras de desplazamiento blancas brillantes o controles nativos ilegibles junto a un fondo oscuro, o exige duplicar cientos de líneas CSS. Combinar tokens semánticos, `color-scheme` y `light-dark()` mantiene la interfaz coherente y fácil de alternar manualmente o según el sistema operativo.',
        theory: [
          'Un sistema de temas claro/oscuro robusto se construye en tres capas:\n1. **Propiedad `color-scheme`**: declarar `:root { color-scheme: light dark; }` informa al navegador que la página soporta ambos esquemas, adaptando automáticamente barras de desplazamiento, checkboxes, fondos de formulario y el color de lienzo por defecto. Para forzar un tema específico en un bloque (o en todo `:root` al pulsar un interruptor) se asigna `color-scheme: dark;` o `color-scheme: light;`.\n2. **Tokens semánticos + `@media (prefers-color-scheme: dark)`**: en lugar de nombrar variables `--blanco` o `--negro`, se nombran por intención (`--superficie`, `--texto`, `--borde`). Dentro de `@media (prefers-color-scheme: dark) { :root { --superficie: #0f172a; --texto: #f8fafc; } }` se reasignan automáticamente cuando el sistema operativo está en modo oscuro.\n3. **Función moderna `light-dark(valorClaro, valorOscuro)`**: disponible una vez declarado `color-scheme: light dark;` (o `light` / `dark`), permite declarar ambos valores en una sola línea: `--superficie: light-dark(#ffffff, #0f172a);`. El navegador resuelve dinámicamente el primer valor si `color-scheme` efectivo es claro, o el segundo si es oscuro.',
        ].join('\n\n'),
        comparison: [
          '- **Usar `light-dark()` sin declarar `color-scheme`**: si el elemento o `:root` no tiene `color-scheme: light dark` (o `dark`/`light`), `light-dark()` siempre devuelve el valor claro y nunca cambia.',
          '- **Invertir colores puros (`#ffffff` ↔ `#000000`) sin ajustar elevación ni contraste**: el negro puro `#000` con texto `#fff` genera halo visual; en modo oscuro suele preferirse gris pizarra profundo (`#0b1120` / `#0f172a`) y texto ligeramente suavizado (`#f1f5f9`).',
          '- **Olvidar que el selector manual debe vencer o convivir con la media query**: si un usuario fuerza `[data-theme="light"]`, esa regla debe fijar `color-scheme: light;` y los tokens correspondientes para respetar su elección manual.',
        ].join('\n'),
        instructions:
          'Sincronizar los controles nativos del navegador mediante color-scheme, adaptar tokens semánticos con @media (prefers-color-scheme: dark) o atributos explícitos y simplificar pares claro/oscuro con la función CSS moderna light-dark().',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#oscuro').backgroundColor === 'rgb(15, 23, 42)'",
        previewHtml:
          '<section id="claro" class="zona" data-theme="light">Claro</section><section id="oscuro" class="zona" data-theme="dark">Oscuro</section>',
        examples: [
          {
            id: 'css-u3-l4-example-1',
            title: 'Pares semánticos con light-dark() y color-scheme',
            explanation:
              'Declara `--fondo` y `--tinta` una sola vez usando `light-dark()` y conmuta cada bloque con `color-scheme`.',
            code: [
              '.zona {',
              '  color-scheme: light dark;',
              '  --fondo: light-dark(rgb(248, 250, 252), rgb(15, 23, 42));',
              '  --tinta: light-dark(rgb(15, 23, 42), rgb(248, 250, 252));',
              '  background-color: var(--fondo);',
              '  color: var(--tinta);',
              '}',
              '',
              '.zona[data-theme="light"] {',
              '  color-scheme: light;',
              '}',
              '',
              '.zona[data-theme="dark"] {',
              '  color-scheme: dark;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#claro').backgroundColor === 'rgb(248, 250, 252)'",
              "getComputedStyle('#claro').color === 'rgb(15, 23, 42)'",
              "getComputedStyle('#oscuro').backgroundColor === 'rgb(15, 23, 42)'",
              "getComputedStyle('#oscuro').color === 'rgb(248, 250, 252)'",
            ].join('\n'),
            previewHtml:
              '<section id="claro" class="zona" data-theme="light">Claro</section><section id="oscuro" class="zona" data-theme="dark">Oscuro</section>',
          },
          {
            id: 'css-u3-l4-example-2',
            title: 'Media query @media (prefers-color-scheme: dark) con tokens',
            explanation:
              'Redefine tokens en `:root` automáticamente según la preferencia del sistema operativo.',
            code: [
              ':root {',
              '  color-scheme: light dark;',
              '  --ui-bg: rgb(255, 255, 255);',
              '  --ui-fg: rgb(30, 41, 59);',
              '}',
              '',
              '@media (prefers-color-scheme: dark) {',
              '  :root {',
              '    --ui-bg: rgb(17, 24, 39);',
              '    --ui-fg: rgb(243, 244, 246);',
              '  }',
              '}',
              '',
              '.pantalla {',
              '  background-color: var(--ui-bg);',
              '  color: var(--ui-fg);',
              '}',
            ].join('\n'),
            expectedOutput: "mediaRuleExists('(prefers-color-scheme: dark)') === true",
            previewHtml: '<main id="app" class="pantalla">Contenido</main>',
          },
        ],
        exercises: [
          {
            id: 'css-u3-l4-ex1',
            title: 'Activar color-scheme dual en la raíz',
            prompt:
              'Sobre `<input id="campo" type="text" placeholder="Buscar">`, configura `:root` para indicar soporte dual de esquema claro y oscuro (`color-scheme: light dark;`).',
            hint: 'Escribe `color-scheme: light dark;` dentro de `:root`.',
            initialCode: [':root {', '  /* Declara soporte claro y oscuro */', '}'].join('\n'),
            expectedOutput: "getComputedStyle(document.documentElement).colorScheme === 'light dark'",
            previewHtml: '<input id="campo" type="text" placeholder="Buscar">',
            referenceSolution: [':root {', '  color-scheme: light dark;', '}'].join('\n'),
            mustContain: [':root', 'color-scheme: light dark'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: ':root',
                  property: 'color-scheme',
                  valueIncludes: 'light dark',
                },
              ],
            },
          },
          {
            id: 'css-u3-l4-ex2',
            title: 'Estilizar tarjeta adaptable con light-dark()',
            prompt:
              'Sobre `<div id="card-l" class="card" style="color-scheme: light;">A</div><div id="card-d" class="card" style="color-scheme: dark;">B</div>`, estiliza `.card` usando `light-dark()` para que `background-color` sea `rgb(255, 255, 255)` en claro y `rgb(15, 23, 42)` en oscuro, y `color` sea `rgb(15, 23, 42)` en claro y `rgb(241, 245, 249)` en oscuro.',
            hint: '`background-color: light-dark(rgb(255, 255, 255), rgb(15, 23, 42));`.',
            initialCode: ['.card {', '  /* background-color y color usando light-dark() */', '}'].join('\n'),
            expectedOutput: [
              "getComputedStyle('#card-l').backgroundColor === 'rgb(255, 255, 255)'",
              "getComputedStyle('#card-l').color === 'rgb(15, 23, 42)'",
              "getComputedStyle('#card-d').backgroundColor === 'rgb(15, 23, 42)'",
              "getComputedStyle('#card-d').color === 'rgb(241, 245, 249)'",
            ].join('\n'),
            previewHtml:
              '<div id="card-l" class="card" style="color-scheme: light;">A</div><div id="card-d" class="card" style="color-scheme: dark;">B</div>',
            referenceSolution: [
              '.card {',
              '  background-color: light-dark(rgb(255, 255, 255), rgb(15, 23, 42));',
              '  color: light-dark(rgb(15, 23, 42), rgb(241, 245, 249));',
              '}',
            ].join('\n'),
            mustContain: ['light-dark('],
            mustNotContain: ['#card-l', '#card-d'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.card',
                  property: 'background-color',
                  valueIncludes: 'light-dark(',
                },
                {
                  selector: '.card',
                  property: 'color',
                  valueIncludes: 'light-dark(',
                },
              ],
            },
          },
          {
            id: 'css-u3-l4-ex3',
            title: 'Corregir light-dark() bloqueado por falta de color-scheme',
            prompt:
              'Sobre `<section id="preview" class="vista" data-modo="oscuro">Vista previa</section>`, la regla `.vista[data-modo="oscuro"]` olvidó establecer `color-scheme: dark;` y `light-dark()` sigue mostrando blanco. Corrígela para que resuelva a fondo `rgb(30, 41, 59)` y texto `rgb(248, 250, 252)`.',
            hint: 'Añade `color-scheme: dark;` dentro de `.vista[data-modo="oscuro"]`.',
            initialCode: [
              '.vista {',
              '  color-scheme: light;',
              '  background-color: light-dark(rgb(255, 255, 255), rgb(30, 41, 59));',
              '  color: light-dark(rgb(15, 23, 42), rgb(248, 250, 252));',
              '}',
              '',
              '.vista[data-modo="oscuro"] {',
              '  /* Falta activar el esquema oscuro aquí */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#preview').colorScheme === 'dark'",
              "getComputedStyle('#preview').backgroundColor === 'rgb(30, 41, 59)'",
              "getComputedStyle('#preview').color === 'rgb(248, 250, 252)'",
            ].join('\n'),
            previewHtml: '<section id="preview" class="vista" data-modo="oscuro">Vista previa</section>',
            referenceSolution: [
              '.vista {',
              '  color-scheme: light;',
              '  background-color: light-dark(rgb(255, 255, 255), rgb(30, 41, 59));',
              '  color: light-dark(rgb(15, 23, 42), rgb(248, 250, 252));',
              '}',
              '',
              '.vista[data-modo="oscuro"] {',
              '  color-scheme: dark;',
              '}',
            ].join('\n'),
            mustContain: ['color-scheme: dark'],
            mustNotContain: ['background-color: rgb(30'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.vista[data-modo=',
                  property: 'color-scheme',
                  valueIncludes: 'dark',
                },
              ],
            },
          },
          {
            id: 'css-u3-l4-ex4',
            title: 'Sistema dual sincronizado con tokens, @media (prefers-color-scheme: dark) y selector manual',
            prompt:
              'Sobre `<div id="tema-auto" class="superficie">Auto</div><div id="tema-forzado" class="superficie" data-theme="dark">Oscuro</div>`, declara en `:root` `color-scheme: light dark; --bg: rgb(255, 255, 255); --fg: rgb(15, 23, 42); --borde: rgb(203, 213, 225);`. Añade `@media (prefers-color-scheme: dark)` redefiniendo esos tokens en `:root` (`rgb(15, 23, 42)`, `rgb(248, 250, 252)`, `rgb(51, 65, 85)`), añade `[data-theme="dark"]` con `color-scheme: dark` y los mismos valores oscuros, y estiliza `.superficie` consumiendo los tres tokens.',
            hint: 'Usa `border: 1px solid var(--borde);` dentro de `.superficie`.',
            initialCode: [
              ':root {',
              '  /* color-scheme y tokens claros */',
              '}',
              '',
              '@media (prefers-color-scheme: dark) {',
              '  /* Redefinición automática en :root */',
              '}',
              '',
              '[data-theme="dark"] {',
              '  /* Redefinición manual y color-scheme: dark */',
              '}',
              '',
              '.superficie {',
              '  /* background-color, color y border usando var() */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "mediaRuleExists('(prefers-color-scheme: dark)') === true",
              "getComputedStyle('#tema-forzado').backgroundColor === 'rgb(15, 23, 42)'",
              "getComputedStyle('#tema-forzado').color === 'rgb(248, 250, 252)'",
              "getComputedStyle('#tema-forzado').borderTopColor === 'rgb(51, 65, 85)'",
            ].join('\n'),
            previewHtml:
              '<div id="tema-auto" class="superficie">Auto</div><div id="tema-forzado" class="superficie" data-theme="dark">Oscuro</div>',
            referenceSolution: [
              ':root {',
              '  color-scheme: light dark;',
              '  --bg: rgb(255, 255, 255);',
              '  --fg: rgb(15, 23, 42);',
              '  --borde: rgb(203, 213, 225);',
              '}',
              '',
              '@media (prefers-color-scheme: dark) {',
              '  :root {',
              '    --bg: rgb(15, 23, 42);',
              '    --fg: rgb(248, 250, 252);',
              '    --borde: rgb(51, 65, 85);',
              '  }',
              '}',
              '',
              '[data-theme="dark"] {',
              '  color-scheme: dark;',
              '  --bg: rgb(15, 23, 42);',
              '  --fg: rgb(248, 250, 252);',
              '  --borde: rgb(51, 65, 85);',
              '}',
              '',
              '.superficie {',
              '  background-color: var(--bg);',
              '  color: var(--fg);',
              '  border: 1px solid var(--borde);',
              '}',
            ].join('\n'),
            mustContain: [
              'color-scheme: light dark',
              '@media (prefers-color-scheme: dark)',
              '[data-theme="dark"]',
              'var(--bg)',
              'var(--fg)',
              'var(--borde)',
            ],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: ':root',
                  property: 'color-scheme',
                  valueIncludes: 'light dark',
                },
                {
                  media: 'prefers-color-scheme: dark',
                  selector: ':root',
                  property: '--bg',
                  valueIncludes: 'rgb(15, 23, 42)',
                },
                {
                  selector: '[data-theme=',
                  property: 'color-scheme',
                  valueIncludes: 'dark',
                },
                {
                  selector: '.superficie',
                  property: 'background-color',
                  valueIncludes: 'var(--bg)',
                },
                {
                  selector: '.superficie',
                  property: 'color',
                  valueIncludes: 'var(--fg)',
                },
                {
                  selector: '.superficie',
                  property: 'border',
                  valueIncludes: 'var(--borde)',
                },
              ],
            },
          },
        ],
      },
    },
  ],
  exam: {
    title: 'Examen de la Unidad 3: Color, tipografía y temas visuales',
    description:
      'Evalúa tu dominio de modelos de color modernos, contraste WCAG, tipografía web, tokens CSS en :root y temas claro/oscuro con color-scheme y light-dark().',
    passingScore: 70,
    xpReward: 250,
    theoryQuestions: [
      {
        id: 'css-u3-q1',
        prompt:
          '¿Cuál es la diferencia práctica entre `background-color: rgb(15 23 42 / 0.4);` y `opacity: 0.4;` en una tarjeta con texto?',
        options: [
          '`opacity: 0.4` vuelve semitransparente tanto el fondo como el texto y los hijos; el canal alfa afecta únicamente al fondo.',
          'Son exactamente equivalentes en el navegador.',
          '`rgb(... / 0.4)` atenúa también el texto del elemento.',
          '`opacity` solo funciona en bordes.',
        ],
        correctIndex: 0,
        explanation:
          '`opacity` crea un grupo de composición semitransparente para toda la caja y sus descendientes, mientras el canal alfa aplica solo a la propiedad de color donde aparece.',
      },
      {
        id: 'css-u3-q2',
        prompt: '¿Qué ventaja principal ofrece `oklch()` frente a `hsl()` al construir paletas de interfaz?',
        options: [
          'Funciona sin comas ni paréntesis.',
          'Solo admite tonos grises.',
          'Mantiene uniforme la luminosidad percibida al cambiar el matiz, evitando que un amarillo parezca mucho más brillante que un azul con el mismo porcentaje.',
          'Aumenta automáticamente el tamaño de fuente.',
        ],
        correctIndex: 2,
        explanation:
          '`oklch()` está diseñado en un espacio perceptual uniforme donde el primer componente (`L`) corresponde al brillo real percibido por el ojo humano.',
      },
      {
        id: 'css-u3-q3',
        prompt:
          '¿Por qué conviene declarar `line-height: 1.5;` (sin unidad) en `body` en lugar de `line-height: 24px;`?',
        options: [
          'Porque `line-height` en `px` es inválido en CSS3.',
          'Porque los elementos hijos heredan el factor `1.5` y lo multiplican por su propio `font-size`, evitando que encabezados grandes queden aplastados en `24px`.',
          'Porque reduce a la mitad el ancho del documento.',
          'Porque activa `text-wrap: balance`.',
        ],
        correctIndex: 1,
        explanation:
          'Con valores con unidad fija (`24px`) o relativa (`1.5em`), se hereda el valor ya calculado en píxeles; sin unidad se hereda la proporción.',
      },
      {
        id: 'css-u3-q4',
        prompt:
          'Si `--color-borde` no está definida en el elemento ni en sus ancestros, ¿qué produce `border-color: var(--color-borde, #94a3b8);`?',
        options: [
          'Ignora toda la regla por variable faltante.',
          'Pinta el borde de negro puro.',
          'Lanza un error de sintaxis CSS.',
          'Aplica el valor de respaldo `#94a3b8`.',
        ],
        correctIndex: 3,
        explanation:
          'El segundo parámetro de `var(--nombre, respaldo)` actúa como valor alternativo cuando la propiedad personalizada no está definida.',
      },
      {
        id: 'css-u3-q5',
        prompt:
          '¿Qué propiedad debe estar configurada para que la función `light-dark(#fff, #111)` alterne entre ambos colores?',
        options: [
          'text-wrap',
          'color-scheme (por ejemplo light dark, light o dark)',
          'font-weight',
          'box-sizing',
        ],
        correctIndex: 1,
        explanation:
          '`light-dark()` consulta el esquema de color efectivo resuelto por `color-scheme` en el elemento o heredado desde `:root`.',
      },
      {
        id: 'css-u3-q6',
        prompt: '¿Para qué tipo de contenido está pensado `text-wrap: balance`?',
        options: [
          'Tablas financieras de 500 filas.',
          'Código fuente en `<pre>`.',
          'Titulares y textos breves (habitualmente hasta ~6 líneas) para equilibrar la longitud de cada renglón y evitar palabras huérfanas.',
          'Listas horizontales de imágenes.',
        ],
        correctIndex: 2,
        explanation:
          '`text-wrap: balance` calcula particiones armónicas en títulos cortos sin penalizar el rendimiento de bloques extensos.',
      },
    ],
    practicalTasks: [
      {
        id: 'css-u3-p1',
        title: 'Tokens de lectura tipográfica y contraste en :root',
        prompt:
          'Sobre `<article id="post" class="articulo"><h1 id="tit" style="font-size: 32px;">Guía</h1><p id="cuerpo" style="font-size: 16px;">Texto</p></article>`, declara en `:root` `--bg-doc: rgb(255 255 255);` y `--fg-doc: rgb(15 23 42);`, aplícalos a `.articulo` junto con `line-height: 1.6`, y da a `.articulo h1` `line-height: 1.2`, `font-weight: 700` y `text-wrap: balance`.',
        hint: '`32 × 1.2 = 38.4` y `16 × 1.6 = 25.6`.',
        initialCode: [
          ':root {',
          '  /* Tokens --bg-doc y --fg-doc */',
          '}',
          '',
          '.articulo {',
          '  /* Usa los tokens y line-height 1.6 */',
          '}',
          '',
          '.articulo h1 {',
          '  /* line-height 1.2, peso 700 y balance */',
          '}',
        ].join('\n'),
        expectedOutput: [
          "getComputedStyle('#post').backgroundColor === 'rgb(255, 255, 255)'",
          "getComputedStyle('#post').color === 'rgb(15, 23, 42)'",
          "parseFloat(getComputedStyle('#cuerpo').lineHeight) === 25.6",
          "parseFloat(getComputedStyle('#tit').lineHeight) === 38.4",
          "getComputedStyle('#tit').textWrap === 'balance'",
        ].join('\n'),
        previewHtml:
          '<article id="post" class="articulo"><h1 id="tit" style="font-size: 32px;">Guía</h1><p id="cuerpo" style="font-size: 16px;">Texto</p></article>',
        referenceSolution: [
          ':root {',
          '  --bg-doc: rgb(255 255 255);',
          '  --fg-doc: rgb(15 23 42);',
          '}',
          '',
          '.articulo {',
          '  background-color: var(--bg-doc);',
          '  color: var(--fg-doc);',
          '  line-height: 1.6;',
          '}',
          '',
          '.articulo h1 {',
          '  line-height: 1.2;',
          '  font-weight: 700;',
          '  text-wrap: balance;',
          '}',
        ].join('\n'),
        mustContain: [':root', 'var(--bg-doc)', 'var(--fg-doc)', 'text-wrap: balance'],
        mustNotContain: ['25.6px', '38.4px'],
        hiddenValidation: {
          cssChecks: [
            {
              selector: ':root',
              property: '--bg-doc',
              valueIncludes: 'rgb(255 255 255)',
            },
            {
              selector: ':root',
              property: '--fg-doc',
              valueIncludes: 'rgb(15 23 42)',
            },
            {
              selector: '.articulo',
              property: 'background-color',
              valueIncludes: 'var(--bg-doc)',
            },
            {
              selector: '.articulo',
              property: 'color',
              valueIncludes: 'var(--fg-doc)',
            },
            {
              selector: '.articulo',
              property: 'line-height',
              valueIncludes: '1.6',
            },
            {
              selector: '.articulo h1',
              property: 'line-height',
              valueIncludes: '1.2',
            },
            {
              selector: '.articulo h1',
              property: 'font-weight',
              valueIncludes: '700',
            },
            {
              selector: '.articulo h1',
              property: 'text-wrap',
              valueIncludes: 'balance',
            },
          ],
        },
      },
      {
        id: 'css-u3-p2',
        title: 'Botón translúcido con oklch() y canal alfa',
        prompt:
          'Sobre `<div class="barra"><button id="b-alerta" class="aviso-btn">Revisar</button></div>`, estiliza `.aviso-btn` con `background-color: rgb(239 68 68 / 0.15)`, `color: oklch(40% 0.16 25)` y `border: 1px solid oklch(55% 0.18 25)`, manteniendo `opacity: 1`.',
        hint: 'Usa espacios y `/` dentro de `rgb(...)`.',
        initialCode: ['.aviso-btn {', '  /* Canal alfa en rgb y colores oklch */', '}'].join('\n'),
        expectedOutput: [
          "getComputedStyle('#b-alerta').backgroundColor === 'rgba(239, 68, 68, 0.15)'",
          "getComputedStyle('#b-alerta').opacity === '1'",
          "cssRuleValue('.aviso-btn', 'color').includes('oklch') === true",
        ].join('\n'),
        previewHtml: '<div class="barra"><button id="b-alerta" class="aviso-btn">Revisar</button></div>',
        referenceSolution: [
          '.aviso-btn {',
          '  background-color: rgb(239 68 68 / 0.15);',
          '  color: oklch(40% 0.16 25);',
          '  border: 1px solid oklch(55% 0.18 25);',
          '}',
        ].join('\n'),
        mustContain: ['rgb(239 68 68 / 0.15)', 'oklch('],
        mustNotContain: ['opacity:'],
        hiddenValidation: {
          cssChecks: [
            {
              selector: '.aviso-btn',
              property: 'background-color',
              valueIncludes: 'rgb(239 68 68 / 0.15)',
            },
            {
              selector: '.aviso-btn',
              property: 'color',
              valueRegex: 'oklch\\(40%\\s*0\\.16\\s+25\\)',
            },
            {
              selector: '.aviso-btn',
              property: 'border',
              valueRegex: '1px.*solid.*oklch\\(55%\\s*0\\.18\\s+25\\)',
            },
          ],
        },
      },
      {
        id: 'css-u3-p3',
        title: 'Tarjeta dual con light-dark() y tokens locales',
        prompt:
          'Sobre `<section id="caja-c" class="panel" data-mode="light">Claro</section><section id="caja-o" class="panel" data-mode="dark">Oscuro</section>`, configura `.panel` con `color-scheme: light dark`, `--panel-bg: light-dark(rgb(241, 245, 249), rgb(30, 41, 59))`, `--panel-fg: light-dark(rgb(15, 23, 42), rgb(248, 250, 252))` y aplícalos a `background-color` y `color`. Añade reglas para `[data-mode="light"]` (`color-scheme: light`) y `[data-mode="dark"]` (`color-scheme: dark`).',
        hint: 'Cambia únicamente `color-scheme` en `[data-mode="light"]` y `[data-mode="dark"]`.',
        initialCode: '/* Configura .panel con light-dark() y los atributos data-mode */\n',
        expectedOutput: [
          "getComputedStyle('#caja-c').backgroundColor === 'rgb(241, 245, 249)'",
          "getComputedStyle('#caja-c').color === 'rgb(15, 23, 42)'",
          "getComputedStyle('#caja-o').backgroundColor === 'rgb(30, 41, 59)'",
          "getComputedStyle('#caja-o').color === 'rgb(248, 250, 252)'",
        ].join('\n'),
        previewHtml:
          '<section id="caja-c" class="panel" data-mode="light">Claro</section><section id="caja-o" class="panel" data-mode="dark">Oscuro</section>',
        referenceSolution: [
          '.panel {',
          '  color-scheme: light dark;',
          '  --panel-bg: light-dark(rgb(241, 245, 249), rgb(30, 41, 59));',
          '  --panel-fg: light-dark(rgb(15, 23, 42), rgb(248, 250, 252));',
          '  background-color: var(--panel-bg);',
          '  color: var(--panel-fg);',
          '}',
          '',
          '[data-mode="light"] {',
          '  color-scheme: light;',
          '}',
          '',
          '[data-mode="dark"] {',
          '  color-scheme: dark;',
          '}',
        ].join('\n'),
        mustContain: ['light-dark(', 'color-scheme: light', 'color-scheme: dark'],
        mustNotContain: ['#caja-c', '#caja-o'],
        hiddenValidation: {
          cssChecks: [
            {
              selector: '.panel',
              property: 'color-scheme',
              valueIncludes: 'light dark',
            },
            {
              selector: '.panel',
              property: '--panel-bg',
              valueIncludes: 'light-dark(',
            },
            {
              selector: '.panel',
              property: '--panel-fg',
              valueIncludes: 'light-dark(',
            },
            {
              selector: '.panel',
              property: 'background-color',
              valueIncludes: 'var(--panel-bg)',
            },
            {
              selector: '.panel',
              property: 'color',
              valueIncludes: 'var(--panel-fg)',
            },
            {
              selector: '[data-mode=',
              property: 'color-scheme',
              valueIncludes: 'dark',
            },
          ],
        },
      },
    ],
  },
};
