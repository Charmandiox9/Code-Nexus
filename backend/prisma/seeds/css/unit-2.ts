import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit2: SectionSeed = {
  concept: {
    slug: 'modelo-de-caja-y-unidades',
    title: 'Modelo de caja, unidades y flujo',
    description:
      'Domina las cuatro capas del modelo de caja (content, padding, border, margin), box-sizing: border-box, colapso de márgenes, unidades relativas (rem, em, ch, dvh), tipografía fluida con clamp(), display y overflow.',
    orderIndex: 2,
  },
  lessons: [
    {
      title:
        'El modelo de caja y box-sizing: border-box (content, padding, border, margin y colapso de márgenes)',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 140,
      content: {
        context:
          'Un clásico problema al maquetar columnas de `50%` o tarjetas de `300px` ocurre cuando añadir `padding` y `border` hace que la caja crezca más allá del ancho esperado y rompa la fila. Configurar `box-sizing: border-box` elimina esa fricción matemática.',
        theory: [
          'Todo elemento renderizado en CSS genera una caja rectangular formada de adentro hacia afuera por:\n1. **`content`**: área interior donde viven el texto o hijos, controlada por `width` y `height`.\n2. **`padding`**: relleno interno entre el contenido y el borde; toma el `background-color` del elemento.\n3. **`border`**: contorno visible entre relleno y margen exterior (`border: 2px solid #cbd5e1`).\n4. **`margin`**: espacio transparente exterior que separa la caja de elementos vecinos.',
          'Por defecto, CSS aplica **`box-sizing: content-box`**: si declaras `width: 200px; padding: 20px; border: 5px solid;`, el ancho total ocupado en pantalla será `200 + 20*2 + 5*2 = 250px`. Al declarar **`box-sizing: border-box`**, `width: 200px` pasa a incluir contenido + relleno + borde, manteniendo la caja en exactamente `200px` totales. Es buena práctica aplicarlo globalmente mediante `*, *::before, *::after { box-sizing: border-box; }`.',
          'En el flujo vertical normal de bloques ocurre el **colapso de márgenes**: cuando dos párrafos consecutivos tienen `margin-bottom: 24px` y `margin-top: 16px`, la distancia resultante entre ambos no es `40px`, sino el máximo de ambos: `24px`. (En Flexbox y Grid los márgenes nunca colapsan).',
        ].join('\n\n'),
        comparison: [
          '- **Calcular ancho sin considerar `box-sizing`**: con `content-box`, dos cajas de `width: 50%` con `padding: 16px` suman más del `100%` y se apilan.',
          '- **Usar `padding` negativo**: CSS permite `margin` negativo (para solapar), pero `padding` negativo es sintácticamente inválido y se ignora.',
          '- **Esperar suma de márgenes verticales en flujo normal**: entre bloques hermanos, `20px` + `20px` colapsan a `20px`, no `40px`.',
        ].join('\n'),
        instructions:
          'Comprender las cuatro capas concéntricas de toda caja CSS (content, padding, border, margin), calcular el ancho total real bajo content-box frente a border-box y predecir cuándo ocurre el colapso de márgenes verticales.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#c2').boxSizing === 'border-box'",
        previewHtml: '<div id="c1" class="caja clasica">A</div><div id="c2" class="caja moderna">B</div>',
        examples: [
          {
            id: 'css-u2-l1-example-1',
            title: 'Comparación directa de content-box vs border-box',
            explanation:
              'Muestra cómo `.clasica` (`content-box`) suma `padding` y `border` hasta `250px`, mientras `.moderna` (`border-box`) conserva `200px` totales.',
            code: [
              '.caja {',
              '  width: 200px;',
              '  padding: 20px;',
              '  border: 5px solid rgb(51, 65, 85);',
              '}',
              '',
              '.clasica {',
              '  box-sizing: content-box;',
              '}',
              '',
              '.moderna {',
              '  box-sizing: border-box;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#c1').width === 250",
              "getBoundingClientRect('#c2').width === 200",
            ].join('\n'),
            previewHtml:
              '<div id="c1" class="caja clasica">A</div><div id="c2" class="caja moderna">B</div>',
          },
          {
            id: 'css-u2-l1-example-2',
            title: 'Colapso de márgenes verticales en bloques consecutivos',
            explanation:
              'Dos párrafos consecutivos con `24px` abajo y `16px` arriba colapsan al mayor (`24px`).',
            code: [
              '.flujo p {',
              '  margin: 0;',
              '  line-height: 20px;',
              '}',
              '',
              '#b1 {',
              '  margin-bottom: 24px;',
              '}',
              '',
              '#b2 {',
              '  margin-top: 16px;',
              '}',
            ].join('\n'),
            expectedOutput:
              "Math.round(getBoundingClientRect('#b2').top - getBoundingClientRect('#b1').bottom) === 24",
            previewHtml: '<div class="flujo"><p id="b1">Primero</p><p id="b2">Segundo</p></div>',
          },
        ],
        exercises: [
          {
            id: 'css-u2-l1-ex1',
            title: 'Fijar tamaño predecible con border-box',
            prompt:
              'Sobre `<div id="ficha" class="tarjeta">Ficha técnica</div>`, configura `.tarjeta` con `width: 240px`, `padding: 16px`, `border: 2px solid #0f172a` y `box-sizing: border-box` para que su ancho total en pantalla sea exactamente `240px`.',
            hint: 'Añade `box-sizing: border-box;` dentro de `.tarjeta`.',
            initialCode: [
              '.tarjeta {',
              '  width: 240px;',
              '  padding: 16px;',
              '  border: 2px solid #0f172a;',
              '  /* Añade box-sizing */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#ficha').boxSizing === 'border-box'",
              "getBoundingClientRect('#ficha').width === 240",
            ].join('\n'),
            previewHtml: '<div id="ficha" class="tarjeta">Ficha técnica</div>',
            referenceSolution: [
              '.tarjeta {',
              '  width: 240px;',
              '  padding: 16px;',
              '  border: 2px solid #0f172a;',
              '  box-sizing: border-box;',
              '}',
            ].join('\n'),
            mustContain: ['box-sizing: border-box'],
            mustNotContain: ['content-box'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.tarjeta',
                  property: 'box-sizing',
                  valueIncludes: 'border-box',
                },
                {
                  selector: '.tarjeta',
                  property: 'width',
                  valueIncludes: '240px',
                },
              ],
            },
          },
          {
            id: 'css-u2-l1-ex2',
            title: 'Aplicar reinicio universal border-box y espaciado asimétrico',
            prompt:
              'Sobre `<section id="aviso" class="banner">Aviso</section>`, aplica `box-sizing: border-box` a `*, *::before, *::after`, y asigna a `.banner` un `width: 300px`, relleno `12px 24px` (vertical `12px`, horizontal `24px`), borde `1px solid #cbd5e1` y `margin-bottom: 20px`.',
            hint: 'El shorthand de dos valores es `padding: 12px 24px;`.',
            initialCode: [
              '/* Reinicio global de box-sizing */',
              '',
              '.banner {',
              '  /* width, padding, border y margin-bottom */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#aviso').boxSizing === 'border-box'",
              "getComputedStyle('#aviso').paddingTop === '12px'",
              "getComputedStyle('#aviso').paddingLeft === '24px'",
              "getComputedStyle('#aviso').marginBottom === '20px'",
              "getBoundingClientRect('#aviso').width === 300",
            ].join('\n'),
            previewHtml: '<section id="aviso" class="banner">Aviso</section>',
            referenceSolution: [
              '*,',
              '*::before,',
              '*::after {',
              '  box-sizing: border-box;',
              '}',
              '',
              '.banner {',
              '  width: 300px;',
              '  padding: 12px 24px;',
              '  border: 1px solid #cbd5e1;',
              '  margin-bottom: 20px;',
              '}',
            ].join('\n'),
            mustContain: ['border-box', 'padding:', 'margin-bottom:'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '*',
                  property: 'box-sizing',
                  valueIncludes: 'border-box',
                },
                {
                  selector: '.banner',
                  property: 'width',
                  valueIncludes: '300px',
                },
                {
                  selector: '.banner',
                  property: 'padding',
                  valueRegex: '12px\\s+24px',
                },
                {
                  selector: '.banner',
                  property: 'margin-bottom',
                  valueIncludes: '20px',
                },
              ],
            },
          },
          {
            id: 'css-u2-l1-ex3',
            title: 'Depurar desbordamiento de ancho por content-box',
            prompt:
              'Sobre `<div class="marco" style="width: 320px;"><aside id="barra" class="sidebar">Menú</aside></div>`, `.sidebar` tiene `width: 100%; padding: 20px; border: 4px solid #334155;` y desborda a `368px`. Corrige `.sidebar` con `box-sizing: border-box`.',
            hint: 'Cambia `content-box` por `border-box`.',
            initialCode: [
              '.sidebar {',
              '  width: 100%;',
              '  padding: 20px;',
              '  border: 4px solid #334155;',
              '  box-sizing: content-box;',
              '  margin-top: 12px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#barra').boxSizing === 'border-box'",
              "getBoundingClientRect('#barra').width === 320",
            ].join('\n'),
            previewHtml:
              '<div class="marco" style="width: 320px;"><aside id="barra" class="sidebar">Menú</aside></div>',
            referenceSolution: [
              '.sidebar {',
              '  width: 100%;',
              '  padding: 20px;',
              '  border: 4px solid #334155;',
              '  box-sizing: border-box;',
              '  margin-top: 12px;',
              '}',
            ].join('\n'),
            mustContain: ['box-sizing: border-box'],
            mustNotContain: ['content-box'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.sidebar',
                  property: 'box-sizing',
                  valueIncludes: 'border-box',
                },
              ],
            },
          },
          {
            id: 'css-u2-l1-ex4',
            title: 'Separación vertical controlada sin colapso inesperado',
            prompt:
              'Sobre `<div class="lista"><article id="art1" class="item">Uno</article><article id="art2" class="item">Dos</article></div>`, define `box-sizing: border-box` en `.item`, `width: 280px`, `padding: 16px`, `border: 2px solid #94a3b8`, `margin-top: 10px` y `margin-bottom: 28px`. Comprobarás cómo la separación vertical entre `#art1` y `#art2` colapsa a `28px`.',
            hint: 'Usa `box-sizing: border-box;`, `margin-top: 10px;` y `margin-bottom: 28px;`.',
            initialCode: [
              '.item {',
              '  /* Configura todas las propiedades del modelo de caja */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#art1').width === 280",
              "getComputedStyle('#art1').paddingTop === '16px'",
              "getComputedStyle('#art1').borderTopWidth === '2px'",
              "Math.round(getBoundingClientRect('#art2').top - getBoundingClientRect('#art1').bottom) === 28",
            ].join('\n'),
            previewHtml:
              '<div class="lista"><article id="art1" class="item">Uno</article><article id="art2" class="item">Dos</article></div>',
            referenceSolution: [
              '.item {',
              '  box-sizing: border-box;',
              '  width: 280px;',
              '  padding: 16px;',
              '  border: 2px solid #94a3b8;',
              '  margin-top: 10px;',
              '  margin-bottom: 28px;',
              '}',
            ].join('\n'),
            mustContain: ['box-sizing: border-box', 'margin-top:', 'margin-bottom:'],
            mustNotContain: ['#art1', '#art2'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.item',
                  property: 'box-sizing',
                  valueIncludes: 'border-box',
                },
                {
                  selector: '.item',
                  property: 'width',
                  valueIncludes: '280px',
                },
                {
                  selector: '.item',
                  property: 'padding',
                  valueIncludes: '16px',
                },
                {
                  selector: '.item',
                  property: 'margin-top',
                  valueIncludes: '10px',
                },
                {
                  selector: '.item',
                  property: 'margin-bottom',
                  valueIncludes: '28px',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title:
        'Unidades absolutas vs relativas y clamp() (px, rem, em, %, dvh, ch, tipografía fluida con clamp())',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 160,
      content: {
        context:
          'Cuando un usuario aumenta el tamaño de fuente del navegador por accesibilidad, una interfaz fija en `px` ignora su preferencia; y en móviles, `100vh` suele quedar recortado detrás de la barra de direcciones. Usar `rem`, `ch`, `dvh` y `clamp()` resuelve ambos problemas de raíz.',
        theory: [
          'Las unidades CSS se dividen en absolutas y relativas:\n- **`px` (píxeles CSS)**: unidad absoluta respecto al diseño; ideal para detalles de precisión constante como `border-width: 1px` o `outline-offset: 2px`.\n- **`rem` (*root em*)**: relativa al `font-size` del elemento raíz `<html>` (habitualmente `16px`, por lo que `1.5rem = 24px`). Es el estándar para tamaños de fuente y espaciados consistentes que respetan las preferencias del usuario.\n- **`em`**: relativa al `font-size` del propio elemento (o su padre cuando se usa en `font-size`). Útil para que el `padding` de un botón escale proporcionalmente con su propio tamaño de texto.\n- **`%`**: relativa a la dimensión del bloque contenedor (p. ej. `width: 50%`).\n- **`ch`**: equivale al ancho del glifo `"0"` de la fuente activa. Definir `max-width: 65ch` en párrafos asegura líneas cómodas de entre 55 y 75 caracteres.\n- **`dvh` (*dynamic viewport height*)**: equivale al `1%` del alto dinámico actual del *viewport*, adaptándose en tiempo real cuando aparecen o se ocultan barras de navegador en teléfonos (superando a `vh`).',
          'La función matemática **`clamp(min, ideal, max)`** acota un valor fluido entre un límite inferior y uno superior: por ejemplo `font-size: clamp(1.25rem, 2.5vw + 0.75rem, 2.5rem);` crece suavemente con el ancho de pantalla sin volverse ilegible en móviles ni gigantesco en monitores ultraanchos.',
        ].join('\n\n'),
        comparison: [
          '- **Anidar `em` en listas multinivel**: si cada `li` tiene `font-size: 0.9em`, al tercer nivel el texto se encoge exponencialmente (`0.9 × 0.9 × 0.9`); usa `rem` para evitar multiplicaciones en cascada.',
          '- **Usar `clamp(1rem, 3vw, 2rem)` sin base `rem` en el centro**: un término puro en `vw` sin componente `rem` (como `2vw + 1rem`) puede impedir que el zoom del navegador escale el texto correctamente.',
          '- **Escribir `100vh` en pantallas de bienvenida móviles**: puede provocar scroll no deseado bajo la barra superior del navegador; prefiere `min-height: 100dvh`.',
        ].join('\n'),
        instructions:
          'Elegir la unidad adecuada para cada propósito (px en bordes finos, rem en tipografía y espaciado escalable, em en componentes proporcionales, ch para ancho de lectura óptimo, dvh para altura móvil segura) y construir escalas fluidas con clamp(mín, preferido, máx).',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#caja').fontSize === '20px'",
        previewHtml: '<div id="caja" class="alerta">Texto</div>',
        examples: [
          {
            id: 'css-u2-l2-example-1',
            title: 'Escala rem vs em en componente',
            explanation:
              '`font-size: 1.25rem` toma `20px` desde `:root` (`16px`) y `padding: 1em` escala proporcionalmente a `20px`.',
            code: [
              '.alerta {',
              '  font-size: 1.25rem;',
              '  padding: 1em;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#caja').fontSize === '20px'",
              "getComputedStyle('#caja').paddingTop === '20px'",
            ].join('\n'),
            previewHtml: '<div id="caja" class="alerta">Texto</div>',
          },
          {
            id: 'css-u2-l2-example-2',
            title: 'Tipografía fluida acotada con clamp()',
            explanation:
              'Acota el tamaño de `#hero` entre `1.5rem` y `3rem` y limita el ancho de lectura de `#lectura` a `60ch`.',
            code: [
              '#hero {',
              '  font-size: clamp(1.5rem, 2vw + 1rem, 3rem);',
              '}',
              '',
              '#lectura {',
              '  max-width: 60ch;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "parseFloat(getComputedStyle('#hero').fontSize) >= 24",
              "parseFloat(getComputedStyle('#hero').fontSize) <= 48",
              "getComputedStyle('#lectura').maxWidth === '60ch' || parseFloat(getComputedStyle('#lectura').maxWidth) > 0",
            ].join('\n'),
            previewHtml:
              '<h1 id="hero">Diseño fluido</h1><p id="lectura">Párrafo editorial de longitud controlada.</p>',
          },
        ],
        exercises: [
          {
            id: 'css-u2-l2-ex1',
            title: 'Convertir tamaño fijo a rem',
            prompt:
              'Con `html { font-size: 16px; }`, estiliza `<h2 id="sub">Capítulo</h2>` para que tenga `font-size: 1.5rem` (`24px`) y `margin-bottom: 0.75rem` (`12px`).',
            hint: '`1.5 × 16 = 24px` y `0.75 × 16 = 12px`.',
            initialCode: [
              'html {',
              '  font-size: 16px;',
              '}',
              '',
              'h2 {',
              '  /* Usa rem para font-size y margin-bottom */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#sub').fontSize === '24px'",
              "getComputedStyle('#sub').marginBottom === '12px'",
            ].join('\n'),
            previewHtml: '<h2 id="sub">Capítulo</h2>',
            referenceSolution: [
              'html {',
              '  font-size: 16px;',
              '}',
              '',
              'h2 {',
              '  font-size: 1.5rem;',
              '  margin-bottom: 0.75rem;',
              '}',
            ].join('\n'),
            mustContain: ['1.5rem', '0.75rem'],
            mustNotContain: ['24px', '12px'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: 'h2',
                  property: 'font-size',
                  valueIncludes: '1.5rem',
                },
                {
                  selector: 'h2',
                  property: 'margin-bottom',
                  valueIncludes: '0.75rem',
                },
              ],
            },
          },
          {
            id: 'css-u2-l2-ex2',
            title: 'Contenedor de lectura óptimo en ch y altura en dvh',
            prompt:
              'Sobre `<section id="portada" class="hero"><p id="resumen" class="editorial">Texto largo de bienvenida.</p></section>`, configura `.hero` con `min-height: 100dvh` y `.editorial` con `max-width: 65ch`.',
            hint: 'Declara `min-height: 100dvh;` en `.hero` y `max-width: 65ch;` en `.editorial`.',
            initialCode: [
              '.hero {',
              '  /* Altura mínima en dvh */',
              '}',
              '',
              '.editorial {',
              '  /* Ancho máximo en ch */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "cssRuleValue('.hero', 'min-height') === '100dvh'",
              "cssRuleValue('.editorial', 'max-width') === '65ch'",
            ].join('\n'),
            previewHtml:
              '<section id="portada" class="hero"><p id="resumen" class="editorial">Texto largo de bienvenida para comprobar el ancho máximo de lectura en caracteres.</p></section>',
            referenceSolution: [
              '.hero {',
              '  min-height: 100dvh;',
              '}',
              '',
              '.editorial {',
              '  max-width: 65ch;',
              '}',
            ].join('\n'),
            mustContain: ['100dvh', '65ch'],
            mustNotContain: ['100vh'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.hero',
                  property: 'min-height',
                  valueIncludes: '100dvh',
                },
                {
                  selector: '.editorial',
                  property: 'max-width',
                  valueIncludes: '65ch',
                },
              ],
            },
          },
          {
            id: 'css-u2-l2-ex3',
            title: 'Corregir encogimiento compuesto de em en listas anidadas',
            prompt:
              'Con `html { font-size: 16px; }`, en `<ul class="menu"><li>Nivel 1<ul><li id="n2">Nivel 2</li></ul></li></ul>`, la regla `.menu li { font-size: 0.75em; }` encoge `#n2` a `9px` (`16 × 0.75 × 0.75`). Cámbiala a `rem` para que ambos niveles mantengan exactamente `14px` (`0.875rem`).',
            hint: 'Reemplaza `0.75em` por `0.875rem`.',
            initialCode: [
              'html {',
              '  font-size: 16px;',
              '}',
              '',
              '.menu li {',
              '  font-size: 0.75em;',
              '}',
            ].join('\n'),
            expectedOutput: "getComputedStyle('#n2').fontSize === '14px'",
            previewHtml:
              '<ul class="menu"><li>Nivel 1<ul><li id="n2">Nivel 2</li></ul></li></ul>',
            referenceSolution: [
              'html {',
              '  font-size: 16px;',
              '}',
              '',
              '.menu li {',
              '  font-size: 0.875rem;',
              '}',
            ].join('\n'),
            mustContain: ['0.875rem'],
            mustNotContain: ['0.75em'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.menu li',
                  property: 'font-size',
                  valueIncludes: '0.875rem',
                },
              ],
            },
          },
          {
            id: 'css-u2-l2-ex4',
            title: 'Título fluido con clamp() y botón proporcional en em',
            prompt:
              'Con `html { font-size: 16px; }` y en un *viewport* de `1000px`, estiliza `<h1 id="titulo-fluido">Guía</h1><button id="cta" class="pill">Ir</button>` definiendo en `#titulo-fluido` `font-size: clamp(1.5rem, 2vw + 1rem, 2.75rem)` y en `.pill` `font-size: 1.25rem` y `padding: 0.5em 1.5em`.',
            hint: 'En `.pill`, `0.5em` de `20px` son `10px` y `1.5em` son `30px`.',
            initialCode: [
              'html {',
              '  font-size: 16px;',
              '}',
              '',
              '#titulo-fluido {',
              '  /* clamp fluido */',
              '}',
              '',
              '.pill {',
              '  /* font-size en rem y padding proporcional en em */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#titulo-fluido').fontSize === '36px'",
              "getComputedStyle('#cta').fontSize === '20px'",
              "getComputedStyle('#cta').paddingTop === '10px'",
              "getComputedStyle('#cta').paddingLeft === '30px'",
            ].join('\n'),
            previewHtml: '<h1 id="titulo-fluido">Guía</h1><button id="cta" class="pill">Ir</button>',
            referenceSolution: [
              'html {',
              '  font-size: 16px;',
              '}',
              '',
              '#titulo-fluido {',
              '  font-size: clamp(1.5rem, 2vw + 1rem, 2.75rem);',
              '}',
              '',
              '.pill {',
              '  font-size: 1.25rem;',
              '  padding: 0.5em 1.5em;',
              '}',
            ].join('\n'),
            mustContain: ['clamp(', 'vw', 'rem', 'em'],
            mustNotContain: ['36px', '10px', '30px'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '#titulo-fluido',
                  property: 'font-size',
                  valueRegex: 'clamp\\(.*1\\.5rem.*2vw.*1rem.*2\\.75rem',
                },
                {
                  selector: '.pill',
                  property: 'font-size',
                  valueIncludes: '1.25rem',
                },
                {
                  selector: '.pill',
                  property: 'padding',
                  valueRegex: '0\\.5em\\s+1\\.5em',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Modos de visualización (display: block, inline, inline-block, none) y desbordamiento (overflow, text-overflow)',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 160,
      content: {
        context:
          'Saber por qué un `<span>` ignora `width` y `margin-top` o cómo truncar nombres largos de archivos sin romper la tarjeta de un panel evita los bugs visuales más frecuentes en interfaces de datos.',
        theory: [
          'La propiedad `display` define el rol de participación de una caja en el flujo de maquetación:\n- **`block`**: inicia en una nueva línea, se estira al `100%` del ancho disponible por defecto y respeta `width`, `height`, `padding` y `margin` en los cuatro lados (`<div>`, `<p>`, `<section>`).\n- **`inline`**: fluye dentro de la línea de texto sin provocar saltos; **ignora `width`, `height`, `margin-top` y `margin-bottom`** (`<span>`, `<a>`, `<strong>`).\n- **`inline-block`**: fluye en línea junto a otros elementos vecinos, pero **sí respeta `width`, `height`, `padding` y `margin` verticales**, útil para insignias o enlaces-botón cuando no se usa Flexbox.\n- **`none`**: retira el elemento completamente del árbol de renderizado (no ocupa espacio ni es accesible). Para ocultarlo visualmente conservando su espacio se usa `visibility: hidden`.',
          'Cuando el contenido supera las dimensiones fijas de su caja, interviene **`overflow`**:\n- `visible` (defecto): el contenido sobresale del borde.\n- `hidden` / `clip`: recorta lo que excede (`clip` además impide el desplazamiento programático).\n- `auto`: muestra barras de desplazamiento solo cuando el contenido realmente desborda.',
          'Para truncar una línea de texto con puntos suspensivos (`...`), se requieren tres declaraciones coordinadas: `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`.',
        ].join('\n\n'),
        comparison: [
          '- **Intentar fijar `width: 120px` en un `<a>` o `<span>`**: con `display: inline` el navegador ignora la propiedad; requiere `inline-block` o `block`.',
          '- **Aplicar `text-overflow: ellipsis` por sí solo**: sin `white-space: nowrap` y `overflow: hidden` el texto simplemente salta de línea y nunca se trunca.',
          '- **Confundir `display: none` con `opacity: 0`**: `opacity: 0` sigue ocupando espacio y capturando clics; `display: none` elimina la caja del flujo.',
        ].join('\n'),
        instructions:
          'Distinguir cómo se comportan las cajas en el flujo normal según display (block, inline, inline-block, none) y controlar contenido que excede su contenedor mediante overflow (hidden, auto, clip) y truncado de una línea con text-overflow: ellipsis.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#s2').display === 'inline-block'",
        previewHtml: '<span id="s1" class="en-linea">A</span><span id="s2" class="bloque-linea">B</span>',
        examples: [
          {
            id: 'css-u2-l3-example-1',
            title: 'inline vs inline-block con dimensiones explícitas',
            explanation:
              'Demuestra que `inline` ignora `width: 140px` mientras `inline-block` respeta ancho y alto en la misma línea.',
            code: [
              '.en-linea {',
              '  display: inline;',
              '  width: 140px;',
              '}',
              '',
              '.bloque-linea {',
              '  display: inline-block;',
              '  width: 140px;',
              '  height: 40px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#s1').display === 'inline'",
              "getBoundingClientRect('#s1').width < 140",
              "getComputedStyle('#s2').display === 'inline-block'",
              "getBoundingClientRect('#s2').width === 140",
              "getBoundingClientRect('#s2').height === 40",
            ].join('\n'),
            previewHtml:
              '<span id="s1" class="en-linea">A</span><span id="s2" class="bloque-linea">B</span>',
          },
          {
            id: 'css-u2-l3-example-2',
            title: 'Truncado limpio con text-overflow: ellipsis',
            explanation:
              'Combina `white-space: nowrap`, `overflow: hidden` y `text-overflow: ellipsis` sobre un ancho acotado.',
            code: [
              '.truncar {',
              '  width: 180px;',
              '  white-space: nowrap;',
              '  overflow: hidden;',
              '  text-overflow: ellipsis;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#ruta').overflow === 'hidden'",
              "getComputedStyle('#ruta').textOverflow === 'ellipsis'",
              "getComputedStyle('#ruta').whiteSpace === 'nowrap'",
              "getBoundingClientRect('#ruta').width === 180",
            ].join('\n'),
            previewHtml:
              '<p id="ruta" class="truncar">/var/log/sistema/produccion/archivo-muy-largo.log</p>',
          },
        ],
        exercises: [
          {
            id: 'css-u2-l3-ex1',
            title: 'Convertir enlace en botón de línea con inline-block',
            prompt:
              'Sobre `<nav><a id="lnk" class="chip" href="#">CSS</a></nav>`, haz que `.chip` sea `inline-block` con `width: 120px` y `padding: 8px 12px`.',
            hint: 'Agrega `display: inline-block;`, `width: 120px;` y `padding: 8px 12px;`.',
            initialCode: [
              '.chip {',
              '  box-sizing: border-box;',
              '  /* display, width y padding */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#lnk').display === 'inline-block'",
              "getBoundingClientRect('#lnk').width === 120",
            ].join('\n'),
            previewHtml: '<nav><a id="lnk" class="chip" href="#">CSS</a></nav>',
            referenceSolution: [
              '.chip {',
              '  box-sizing: border-box;',
              '  display: inline-block;',
              '  width: 120px;',
              '  padding: 8px 12px;',
              '}',
            ].join('\n'),
            mustContain: ['display: inline-block', 'width: 120px'],
            mustNotContain: ['#lnk'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.chip',
                  property: 'display',
                  valueIncludes: 'inline-block',
                },
                {
                  selector: '.chip',
                  property: 'width',
                  valueIncludes: '120px',
                },
              ],
            },
          },
          {
            id: 'css-u2-l3-ex2',
            title: 'Ocultar panel sin espacio residual y activar desplazamiento automático',
            prompt:
              'Sobre `<div id="oculto" class="cerrado">Secreto</div><div id="consola" class="visor">Líneas...</div>`, oculta `.cerrado` del flujo con `display: none` y configura `.visor` con `height: 120px` y desplazamiento vertical automático (`overflow-y: auto`).',
            hint: 'Usa `display: none;` en `.cerrado` y `height: 120px; overflow-y: auto;` en `.visor`.',
            initialCode: [
              '.cerrado {',
              '  /* Oculta completamente */',
              '}',
              '',
              '.visor {',
              '  /* Altura fija y overflow-y */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#oculto').display === 'none'",
              "getBoundingClientRect('#oculto').height === 0",
              "getComputedStyle('#consola').overflowY === 'auto'",
              "getComputedStyle('#consola').height === '120px'",
            ].join('\n'),
            previewHtml:
              '<div id="oculto" class="cerrado">Secreto</div><div id="consola" class="visor">Línea 1<br>Línea 2<br>Línea 3<br>Línea 4<br>Línea 5<br>Línea 6<br>Línea 7</div>',
            referenceSolution: [
              '.cerrado {',
              '  display: none;',
              '}',
              '',
              '.visor {',
              '  height: 120px;',
              '  overflow-y: auto;',
              '}',
            ].join('\n'),
            mustContain: ['display: none', 'overflow-y: auto'],
            mustNotContain: ['visibility: hidden'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.cerrado',
                  property: 'display',
                  valueIncludes: 'none',
                },
                {
                  selector: '.visor',
                  property: 'height',
                  valueIncludes: '120px',
                },
                {
                  selector: '.visor',
                  property: 'overflow-y',
                  valueIncludes: 'auto',
                },
              ],
            },
          },
          {
            id: 'css-u2-l3-ex3',
            title: 'Reparar truncado roto por falta de nowrap y overflow',
            prompt:
              'Sobre `<span id="usuario" class="nombre-corto">Alejandra Rodríguez Castellanos</span>`, la regla actual solo define `display: block`, `width: 150px` y `text-overflow: ellipsis`, por lo que el texto envuelve en varias líneas. Añade las dos propiedades faltantes para truncarlo en una sola línea.',
            hint: 'Agrega `white-space: nowrap;` y `overflow: hidden;`.',
            initialCode: [
              '.nombre-corto {',
              '  display: block;',
              '  width: 150px;',
              '  text-overflow: ellipsis;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#usuario').whiteSpace === 'nowrap'",
              "getComputedStyle('#usuario').overflow === 'hidden'",
              "getComputedStyle('#usuario').textOverflow === 'ellipsis'",
            ].join('\n'),
            previewHtml: '<span id="usuario" class="nombre-corto">Alejandra Rodríguez Castellanos</span>',
            referenceSolution: [
              '.nombre-corto {',
              '  display: block;',
              '  width: 150px;',
              '  white-space: nowrap;',
              '  overflow: hidden;',
              '  text-overflow: ellipsis;',
              '}',
            ].join('\n'),
            mustContain: ['white-space: nowrap', 'overflow: hidden', 'text-overflow: ellipsis'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.nombre-corto',
                  property: 'white-space',
                  valueIncludes: 'nowrap',
                },
                {
                  selector: '.nombre-corto',
                  property: 'overflow',
                  valueIncludes: 'hidden',
                },
                {
                  selector: '.nombre-corto',
                  property: 'text-overflow',
                  valueIncludes: 'ellipsis',
                },
              ],
            },
          },
          {
            id: 'css-u2-l3-ex4',
            title: 'Barra compacta de etiquetas en línea y bloque de código recortado',
            prompt:
              'Sobre `<div class="registro"><span id="tag" class="badge">LOG</span><pre id="salida" class="codigo">linea1\nlinea2\nlinea3</pre></div>`, estiliza `.badge` como `inline-block` con `padding: 4px 10px` y `margin-bottom: 8px`, y estiliza `.codigo` como `block` con `width: 260px`, `height: 80px`, `box-sizing: border-box` y `overflow: auto`.',
            hint: 'Incluye `box-sizing: border-box;` en `.codigo` para respetar los `260px` y `80px`.',
            initialCode: [
              '.badge {',
              '  /* inline-block, padding y margin-bottom */',
              '}',
              '',
              '.codigo {',
              '  /* block, dimensiones, border-box y overflow */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#tag').display === 'inline-block'",
              "getComputedStyle('#tag').marginBottom === '8px'",
              "getComputedStyle('#salida').display === 'block'",
              "getComputedStyle('#salida').overflow === 'auto'",
              "getBoundingClientRect('#salida').width === 260",
              "getBoundingClientRect('#salida').height === 80",
            ].join('\n'),
            previewHtml:
              '<div class="registro"><span id="tag" class="badge">LOG</span><pre id="salida" class="codigo">linea1\nlinea2\nlinea3\nlinea4\nlinea5</pre></div>',
            referenceSolution: [
              '.badge {',
              '  display: inline-block;',
              '  padding: 4px 10px;',
              '  margin-bottom: 8px;',
              '}',
              '',
              '.codigo {',
              '  display: block;',
              '  width: 260px;',
              '  height: 80px;',
              '  box-sizing: border-box;',
              '  overflow: auto;',
              '}',
            ].join('\n'),
            mustContain: ['display: inline-block', 'display: block', 'overflow: auto'],
            mustNotContain: ['#tag', '#salida'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.badge',
                  property: 'display',
                  valueIncludes: 'inline-block',
                },
                {
                  selector: '.badge',
                  property: 'margin-bottom',
                  valueIncludes: '8px',
                },
                {
                  selector: '.codigo',
                  property: 'display',
                  valueIncludes: 'block',
                },
                {
                  selector: '.codigo',
                  property: 'width',
                  valueIncludes: '260px',
                },
                {
                  selector: '.codigo',
                  property: 'height',
                  valueIncludes: '80px',
                },
                {
                  selector: '.codigo',
                  property: 'box-sizing',
                  valueIncludes: 'border-box',
                },
                {
                  selector: '.codigo',
                  property: 'overflow',
                  valueIncludes: 'auto',
                },
              ],
            },
          },
        ],
      },
    },
  ],
  exam: {
    title: 'Examen de la Unidad 2: Modelo de caja, unidades y flujo',
    description:
      'Evalúa tu comprensión del modelo de caja, box-sizing, colapso de márgenes, unidades relativas y modos display/overflow.',
    passingScore: 70,
    xpReward: 200,
    theoryQuestions: [
      {
        id: 'css-u2-q1',
        prompt:
          'Una tarjeta tiene `box-sizing: content-box; width: 300px; padding: 15px; border: 5px solid black;`. ¿Cuál será su ancho total renderizado en píxeles?',
        options: ['300px', '320px', '340px', '310px'],
        correctIndex: 2,
        explanation:
          'Bajo `content-box` se suman contenido (`300`), relleno izquierdo y derecho (`15 + 15 = 30`) y bordes (`5 + 5 = 10`), totalizando `340px`.',
      },
      {
        id: 'css-u2-q2',
        prompt:
          'Dos bloques hermanos consecutivos en flujo normal tienen `margin-bottom: 30px` en el primero y `margin-top: 20px` en el segundo. ¿Qué distancia vertical los separa?',
        options: ['30px', '50px', '20px', '10px'],
        correctIndex: 0,
        explanation:
          'En flujo vertical normal de bloques, los márgenes positivos adyacentes colapsan al mayor de ambos (`max(30, 20) = 30px`).',
      },
      {
        id: 'css-u2-q3',
        prompt:
          '¿Qué unidad conviene aplicar en `max-width` de un artículo editorial para limitar las líneas a ~65 caracteres independientemente del diseño?',
        options: ['dvh', 'ch', '%', 'vw'],
        correctIndex: 1,
        explanation:
          '`1ch` representa el ancho del carácter `"0"` de la fuente en uso, permitiendo fijar longitudes óptimas de lectura como `65ch`.',
      },
      {
        id: 'css-u2-q4',
        prompt:
          '¿Por qué `span { width: 200px; margin-top: 30px; }` no produce el tamaño ni separación vertical esperados?',
        options: [
          'Porque `span` solo acepta unidades en `%`.',
          'Porque `margin-top` está prohibido en HTML5.',
          'Porque `span` es `display: inline` por defecto e ignora `width`, `height` y márgenes verticales.',
          'Porque requiere `box-sizing: content-box`.',
        ],
        correctIndex: 2,
        explanation:
          'Las cajas `inline` se adaptan al flujo de texto y omiten dimensiones explícitas y márgenes superiores/inferiores; requieren `inline-block` o `block`.',
      },
      {
        id: 'css-u2-q5',
        prompt:
          'Además de `text-overflow: ellipsis`, ¿qué dos propiedades son indispensables para truncar una sola línea con puntos suspensivos?',
        options: [
          'display: inline y visibility: hidden',
          'word-break: break-all y overflow: visible',
          'overflow: scroll y height: auto',
          'white-space: nowrap y overflow: hidden',
        ],
        correctIndex: 3,
        explanation:
          '`white-space: nowrap` impide el salto de línea y `overflow: hidden` recorta el excedente para que `text-overflow: ellipsis` dibuje `...`.',
      },
    ],
    practicalTasks: [
      {
        id: 'css-u2-p1',
        title: 'Caja estable con border-box, rem y ch',
        prompt:
          'Con `html { font-size: 16px; }`, estiliza `<article id="nota" class="post">Artículo breve</article>` aplicando a `.post` `box-sizing: border-box`, `width: 20rem`, `max-width: 60ch`, `padding: 1.25rem` y `border: 2px solid #cbd5e1`.',
        hint: '`20rem = 320px` y `1.25rem = 20px` cuando `html` mide `16px`.',
        initialCode: ['html {', '  font-size: 16px;', '}', '', '.post {', '  /* Completa caja en rem y ch con border-box */', '}'].join('\n'),
        expectedOutput: [
          "getComputedStyle('#nota').boxSizing === 'border-box'",
          "getComputedStyle('#nota').paddingTop === '20px'",
          "getBoundingClientRect('#nota').width === 320",
        ].join('\n'),
        previewHtml: '<article id="nota" class="post">Artículo breve</article>',
        referenceSolution: [
          'html {',
          '  font-size: 16px;',
          '}',
          '',
          '.post {',
          '  box-sizing: border-box;',
          '  width: 20rem;',
          '  max-width: 60ch;',
          '  padding: 1.25rem;',
          '  border: 2px solid #cbd5e1;',
          '}',
        ].join('\n'),
        mustContain: ['box-sizing: border-box', '20rem', '60ch', '1.25rem'],
        mustNotContain: ['320px', '20px'],
        hiddenValidation: {
          cssChecks: [
            {
              selector: '.post',
              property: 'box-sizing',
              valueIncludes: 'border-box',
            },
            {
              selector: '.post',
              property: 'width',
              valueIncludes: '20rem',
            },
            {
              selector: '.post',
              property: 'max-width',
              valueIncludes: '60ch',
            },
            {
              selector: '.post',
              property: 'padding',
              valueIncludes: '1.25rem',
            },
          ],
        },
      },
      {
        id: 'css-u2-p2',
        title: 'Tarjeta de resumen con insignia inline-block y título truncado',
        prompt:
          'Sobre `<div class="resumen"><span id="cat" class="etiqueta">CSS</span><h3 id="tit" class="titulo-largo">Especificación técnica de maquetación moderna</h3></div>`, configura `.etiqueta` como `inline-block` con `box-sizing: border-box`, `width: 90px` y `padding: 4px 8px`, y `.titulo-largo` con `width: 200px`, `white-space: nowrap`, `overflow: hidden` y `text-overflow: ellipsis`.',
        hint: 'Añade `box-sizing: border-box;` en `.etiqueta` para que `padding` no sume al ancho de `90px`.',
        initialCode: '/* Configura .etiqueta y .titulo-largo */\n',
        expectedOutput: [
          "getComputedStyle('#cat').display === 'inline-block'",
          "getBoundingClientRect('#cat').width === 90",
          "getComputedStyle('#tit').whiteSpace === 'nowrap'",
          "getComputedStyle('#tit').overflow === 'hidden'",
          "getComputedStyle('#tit').textOverflow === 'ellipsis'",
          "getBoundingClientRect('#tit').width === 200",
        ].join('\n'),
        previewHtml:
          '<div class="resumen"><span id="cat" class="etiqueta">CSS</span><h3 id="tit" class="titulo-largo">Especificación técnica de maquetación moderna</h3></div>',
        referenceSolution: [
          '.etiqueta {',
          '  box-sizing: border-box;',
          '  display: inline-block;',
          '  width: 90px;',
          '  padding: 4px 8px;',
          '}',
          '',
          '.titulo-largo {',
          '  width: 200px;',
          '  white-space: nowrap;',
          '  overflow: hidden;',
          '  text-overflow: ellipsis;',
          '}',
        ].join('\n'),
        mustContain: ['inline-block', 'white-space: nowrap', 'overflow: hidden', 'text-overflow: ellipsis'],
        mustNotContain: ['#cat', '#tit'],
        hiddenValidation: {
          cssChecks: [
            {
              selector: '.etiqueta',
              property: 'display',
              valueIncludes: 'inline-block',
            },
            {
              selector: '.etiqueta',
              property: 'width',
              valueIncludes: '90px',
            },
            {
              selector: '.titulo-largo',
              property: 'width',
              valueIncludes: '200px',
            },
            {
              selector: '.titulo-largo',
              property: 'white-space',
              valueIncludes: 'nowrap',
            },
            {
              selector: '.titulo-largo',
              property: 'overflow',
              valueIncludes: 'hidden',
            },
            {
              selector: '.titulo-largo',
              property: 'text-overflow',
              valueIncludes: 'ellipsis',
            },
          ],
        },
      },
    ],
  },
};
