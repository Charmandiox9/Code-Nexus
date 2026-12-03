import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit4: SectionSeed = {
  concept: {
    slug: 'flexbox-moderno',
    title: 'Maquetación unidimensional con Flexbox',
    description:
      'Domina el modelo Flexbox: ejes principal y cruzado, alineación con justify-content y align-items, gap, flex-wrap, flex-grow/shrink/basis, align-self, order y patrones de producción.',
    orderIndex: 4,
  },
  lessons: [
    {
      title: 'Contenedor flex, ejes principal/cruzado y alineación (display: flex, flex-direction, justify-content, align-items, gap)',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 180,
      content: {
        context:
          'Alinear un icono junto a un texto, repartir enlaces a los extremos de una cabecera o centrar perfectamente un cuadro en pantalla solía requerir tablas o cálculos manuales frágiles. Con Flexbox controlas distribución y espaciado en una sola dimensión con pocas líneas.',
        theory: [
          'Al declarar `display: flex` en un elemento padre (**contenedor flex**), sus hijos directos se convierten en **ítems flex** y pasan a disponerse a lo largo de dos ejes perpendiculares:\n- **Eje principal (`main axis`)**: definido por `flex-direction`: `row` (por defecto, horizontal), `column` (vertical), `row-reverse` o `column-reverse`.\n- **Eje cruzado (`cross axis`)**: siempre perpendicular al eje principal (vertical cuando es `row`, horizontal cuando es `column`).',
          'Las propiedades de alineación actúan **sobre cada eje, no sobre "horizontal/vertical" fijos**:\n- **`justify-content`**: alinea y distribuye espacio libre en el **eje principal** (`flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`).\n- **`align-items`**: alinea los ítems en el **eje cruzado** (`stretch` por defecto, `flex-start`, `center`, `flex-end`, `baseline`).\n- **`gap` (`row-gap` / `column-gap`)**: introduce separación uniforme **entre** ítems adyacentes sin agregar espacio sobrante en los bordes exteriores.',
        ].join('\n\n'),
        comparison: [
          '- **Suponer que `justify-content: center` siempre centra horizontalmente**: si cambias a `flex-direction: column`, `justify-content` pasa a centrar **verticalmente** y `align-items` pasa a controlar el eje horizontal.',
          '- **Aplicar `justify-content` sobre los hijos en lugar del padre**: `display: flex`, `justify-content`, `align-items` y `gap` van siempre en el **contenedor padre**.',
          '- **Usar `margin-right` en cada ítem en lugar de `gap`**: deja un margen sobrante en el último elemento; `gap` solo separa entre hermanos.',
        ].join('\n'),
        instructions:
          'Activar un contexto de formato flex (display: flex), distinguir el eje principal del eje cruzado al cambiar flex-direction entre row y column, y alinear elementos hijos con justify-content, align-items y gap.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#hdr').display === 'flex'",
        previewHtml: '<header id="hdr" class="barra"><span id="logo">Nexus</span><button id="login">Entrar</button></header>',
        examples: [
          {
            id: 'css-u4-l1-example-1',
            title: 'Cabecera con extremos separados y centrado vertical',
            explanation:
              'Usa `justify-content: space-between` para empujar ambos elementos a los extremos y `align-items: center` para centrarlos verticalmente.',
            code: [
              '.barra {',
              '  display: flex;',
              '  justify-content: space-between;',
              '  align-items: center;',
              '  height: 64px;',
              '  gap: 16px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#hdr').display === 'flex'",
              "getComputedStyle('#hdr').justifyContent === 'space-between'",
              "getComputedStyle('#hdr').alignItems === 'center'",
              "getBoundingClientRect('#logo').left < getBoundingClientRect('#login').left",
            ].join('\n'),
            previewHtml:
              '<header id="hdr" class="barra"><span id="logo">Nexus</span><button id="login">Entrar</button></header>',
          },
          {
            id: 'css-u4-l1-example-2',
            title: 'Centrado perfecto en columna',
            explanation:
              'Con `flex-direction: column`, `justify-content: center` centra verticalmente y `align-items: center` centra horizontalmente.',
            code: [
              '.caja-centro {',
              '  display: flex;',
              '  flex-direction: column;',
              '  justify-content: center;',
              '  align-items: center;',
              '  width: 300px;',
              '  height: 200px;',
              '  gap: 12px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#centro').flexDirection === 'column'",
              "getComputedStyle('#centro').justifyContent === 'center'",
              "getComputedStyle('#centro').alignItems === 'center'",
            ].join('\n'),
            previewHtml: '<div id="centro" class="caja-centro"><p id="msg">Listo</p></div>',
          },
        ],
        exercises: [
          {
            id: 'css-u4-l1-ex1',
            title: 'Fila horizontal con separación uniforme gap',
            prompt:
              'Sobre `<div id="fila" class="acciones"><button id="b1">A</button><button id="b2">B</button></div>`, configura `.acciones` como contenedor flex en fila (`row`) con `gap: 16px`.',
            hint: 'Declara `display: flex;` y `gap: 16px;` en `.acciones`.',
            initialCode: ['.acciones {', '  /* display y gap */', '}'].join('\n'),
            expectedOutput: [
              "getComputedStyle('#fila').display === 'flex'",
              "getComputedStyle('#fila').flexDirection === 'row'",
              "getComputedStyle('#fila').gap === '16px'",
              "Math.round(getBoundingClientRect('#b2').left - getBoundingClientRect('#b1').right) === 16",
            ].join('\n'),
            previewHtml:
              '<div id="fila" class="acciones"><button id="b1">A</button><button id="b2">B</button></div>',
            referenceSolution: ['.acciones {', '  display: flex;', '  gap: 16px;', '}'].join('\n'),
            mustContain: ['display: flex', 'gap: 16px'],
            mustNotContain: ['margin-right', 'margin-left'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.acciones',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.acciones',
                  property: 'gap',
                  valueIncludes: '16px',
                },
              ],
            },
          },
          {
            id: 'css-u4-l1-ex2',
            title: 'Distribución space-between y alineación center',
            prompt:
              'Sobre `<div id="toolbar" class="barra" style="width: 400px; height: 60px;"><span id="tit">Panel</span><button id="btn">Nuevo</button></div>`, convierte `.barra` en flex horizontal con `justify-content: space-between` y `align-items: center`.',
            hint: 'Añade `display: flex; justify-content: space-between; align-items: center;`.',
            initialCode: ['.barra {', '  /* flex, justify-content y align-items */', '}'].join('\n'),
            expectedOutput: [
              "getComputedStyle('#toolbar').display === 'flex'",
              "getComputedStyle('#toolbar').justifyContent === 'space-between'",
              "getComputedStyle('#toolbar').alignItems === 'center'",
            ].join('\n'),
            previewHtml:
              '<div id="toolbar" class="barra" style="width: 400px; height: 60px;"><span id="tit">Panel</span><button id="btn">Nuevo</button></div>',
            referenceSolution: [
              '.barra {',
              '  display: flex;',
              '  justify-content: space-between;',
              '  align-items: center;',
              '}',
            ].join('\n'),
            mustContain: ['display: flex', 'justify-content: space-between', 'align-items: center'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.barra',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.barra',
                  property: 'justify-content',
                  valueIncludes: 'space-between',
                },
                {
                  selector: '.barra',
                  property: 'align-items',
                  valueIncludes: 'center',
                },
              ],
            },
          },
          {
            id: 'css-u4-l1-ex3',
            title: 'Corregir ejes intercambiados en contenedor en columna',
            prompt:
              'Sobre `<div id="stack" class="pila" style="width: 300px; height: 220px;"><div id="item1" style="width: 100px; height: 40px;">1</div><div id="item2" style="width: 100px; height: 40px;">2</div></div>`, el código quiere alinear los elementos **al final vertical (abajo)** y **centrados horizontalmente**, pero aplicó `align-items: flex-end` y `justify-content: center` pensando en `row`. Corrige ambos valores manteniendo `flex-direction: column`.',
            hint: 'En `column`, `justify-content` controla arriba/abajo (`flex-end`) y `align-items` controla izquierda/derecha (`center`).',
            initialCode: [
              '.pila {',
              '  display: flex;',
              '  flex-direction: column;',
              '  justify-content: center;',
              '  align-items: flex-end;',
              '  gap: 8px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#stack').flexDirection === 'column'",
              "getComputedStyle('#stack').justifyContent === 'flex-end'",
              "getComputedStyle('#stack').alignItems === 'center'",
            ].join('\n'),
            previewHtml:
              '<div id="stack" class="pila" style="width: 300px; height: 220px;"><div id="item1" style="width: 100px; height: 40px;">1</div><div id="item2" style="width: 100px; height: 40px;">2</div></div>',
            referenceSolution: [
              '.pila {',
              '  display: flex;',
              '  flex-direction: column;',
              '  justify-content: flex-end;',
              '  align-items: center;',
              '  gap: 8px;',
              '}',
            ].join('\n'),
            mustContain: ['flex-direction: column', 'justify-content: flex-end', 'align-items: center'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.pila',
                  property: 'flex-direction',
                  valueIncludes: 'column',
                },
                {
                  selector: '.pila',
                  property: 'justify-content',
                  valueIncludes: 'flex-end',
                },
                {
                  selector: '.pila',
                  property: 'align-items',
                  valueIncludes: 'center',
                },
              ],
            },
          },
          {
            id: 'css-u4-l1-ex4',
            title: 'Tarjeta de perfil con avatar alineado y lista vertical',
            prompt:
              'Sobre `<article id="perfil" class="card-perfil"><div id="avatar" style="width: 48px; height: 48px;">A</div><div id="info" class="datos"><strong id="nom">Sara</strong><span id="rol">Dev</span></div></article>`, configura `.card-perfil` como flex horizontal con `align-items: center` y `gap: 16px`, y `.datos` como flex en `column` con `gap: 4px`.',
            hint: '`.card-perfil` usa `row` por defecto; solo `.datos` necesita `flex-direction: column;`.',
            initialCode: [
              '.card-perfil {',
              '  /* Flex horizontal centrado verticalmente con gap 16px */',
              '}',
              '',
              '.datos {',
              '  /* Flex vertical con gap 4px */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#perfil').display === 'flex'",
              "getComputedStyle('#perfil').alignItems === 'center'",
              "getComputedStyle('#perfil').gap === '16px'",
              "getComputedStyle('#info').display === 'flex'",
              "getComputedStyle('#info').flexDirection === 'column'",
              "getComputedStyle('#info').gap === '4px'",
            ].join('\n'),
            previewHtml:
              '<article id="perfil" class="card-perfil"><div id="avatar" style="width: 48px; height: 48px; background: #cbd5e1;">A</div><div id="info" class="datos"><strong id="nom">Sara</strong><span id="rol">Dev</span></div></article>',
            referenceSolution: [
              '.card-perfil {',
              '  display: flex;',
              '  align-items: center;',
              '  gap: 16px;',
              '}',
              '',
              '.datos {',
              '  display: flex;',
              '  flex-direction: column;',
              '  gap: 4px;',
              '}',
            ].join('\n'),
            mustContain: ['display: flex', 'flex-direction: column', '16px', '4px'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.card-perfil',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.card-perfil',
                  property: 'align-items',
                  valueIncludes: 'center',
                },
                {
                  selector: '.card-perfil',
                  property: 'gap',
                  valueIncludes: '16px',
                },
                {
                  selector: '.datos',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.datos',
                  property: 'flex-direction',
                  valueIncludes: 'column',
                },
                {
                  selector: '.datos',
                  property: 'gap',
                  valueIncludes: '4px',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Control de elementos hijos y envoltura (flex-wrap, flex-grow, flex-shrink, flex-basis, align-self, order)',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 180,
      content: {
        context:
          'En un diseño real de tablero o grupo de etiquetas, necesitas que las etiquetas salten a la línea siguiente cuando no caben, que la columna principal absorba todo el espacio sobrante mientras la barra lateral conserva `240px` fijos, o que un botón destaque alineado abajo.',
        theory: [
          'Por defecto, un contenedor flex intenta meter todos los ítems en **una sola línea** (`flex-wrap: nowrap`), encogiéndolos si hace falta. Para permitir saltos de línea limpios se declara **`flex-wrap: wrap`**.',
          'Dentro de los **ítems hijos**, el crecimiento y encogimiento se controlan con tres propiedades (resumidas en el shorthand **`flex: <grow> <shrink> <basis>`**):\n- **`flex-grow`**: proporción en que un ítem absorbe espacio libre sobrante (`0` por defecto, `1` para expandirse).\n- **`flex-shrink`**: proporción en que se encoge si falta espacio (`1` por defecto; usar `0` impide que un icono o botón se aplaste).\n- **`flex-basis`**: tamaño inicial ideal antes de repartir espacio libre (`auto` por defecto, o p. ej. `200px`). El atajo `flex: 1` equivale a `flex: 1 1 0%`.',
          'Además, cada hijo puede anular localmente la alineación cruzada del padre mediante **`align-self`** (`flex-start`, `center`, `flex-end`, `stretch`) y alterar su orden visual mediante **`order`** (por defecto `0`; valores negativos lo mueven antes y positivos después). Nota de accesibilidad: `order` solo cambia el orden visual, **no el orden de tabulación del teclado**, por lo que debe usarse con cautela.',
        ].join('\n\n'),
        comparison: [
          '- **Olvidar `flex-shrink: 0` en iconos o botones junto a textos largos**: el texto empuja al botón y lo encoge por debajo de su ancho esperado.',
          '- **Usar `order` para reordenar formularios o navegación clave**: desincroniza la navegación por `Tab` respecto a lo que se ve en pantalla.',
          '- **Aplicar `justify-self` dentro de Flexbox**: Flexbox **ignora `justify-self`**; en el eje principal de Flexbox se usa `margin-left: auto` para empujar un ítem al extremo opuesto.',
        ].join('\n'),
        instructions:
          'Evitar desbordamientos habilitando múltiples líneas flex con flex-wrap: wrap, controlar cómo crecen, se encogen o parten de un tamaño base los ítems mediante flex (flex-grow, flex-shrink, flex-basis), y ajustar alineación individual con align-self u orden visual con order sin romper la accesibilidad.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getBoundingClientRect('#nav').width === 180",
        previewHtml:
          '<div id="layout" class="split" style="width: 500px;"><aside id="nav">Nav</aside><main id="main">Contenido</main></div>',
        examples: [
          {
            id: 'css-u4-l2-example-1',
            title: 'Columna fija con flex-shrink: 0 y panel flexible flex: 1',
            explanation:
              'Mantiene `#nav` en `180px` fijos (`flex: 0 0 180px`) y deja que `#main` absorba el espacio restante (`flex: 1`).',
            code: [
              '.split {',
              '  display: flex;',
              '  gap: 20px;',
              '}',
              '',
              '#nav {',
              '  flex: 0 0 180px;',
              '}',
              '',
              '#main {',
              '  flex: 1;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#nav').width === 180",
              "getBoundingClientRect('#main').width === 300",
            ].join('\n'),
            previewHtml:
              '<div id="layout" class="split" style="width: 500px;"><aside id="nav">Nav</aside><main id="main">Contenido</main></div>',
          },
          {
            id: 'css-u4-l2-example-2',
            title: 'Nube de etiquetas con flex-wrap: wrap y align-self',
            explanation:
              'Permite que las etiquetas envuelvan en múltiples filas y alinea `.destacada` al final con `align-self: flex-end`.',
            code: [
              '.tags {',
              '  display: flex;',
              '  flex-wrap: wrap;',
              '  align-items: flex-start;',
              '  gap: 10px;',
              '}',
              '',
              '.destacada {',
              '  align-self: flex-end;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#nube').flexWrap === 'wrap'",
              "getComputedStyle('#t3').alignSelf === 'flex-end'",
              "getBoundingClientRect('#t3').top > getBoundingClientRect('.tag').top",
            ].join('\n'),
            previewHtml:
              '<div id="nube" class="tags" style="width: 240px; height: 140px;"><span class="tag" style="width: 100px;">HTML</span><span class="tag" style="width: 100px;">CSS</span><span id="t3" class="tag destacada" style="width: 100px;">Grid</span></div>',
          },
        ],
        exercises: [
          {
            id: 'css-u4-l2-ex1',
            title: 'Activar salto de línea con flex-wrap: wrap',
            prompt:
              'Sobre `<div id="grid-tags" class="chips" style="width: 250px;"><span id="c1" style="flex: 0 0 120px;">Uno</span><span id="c2" style="flex: 0 0 120px;">Dos</span><span id="c3" style="flex: 0 0 120px;">Tres</span></div>`, configura `.chips` como contenedor flex con `flex-wrap: wrap` y `gap: 10px` para que `#c3` pase a la segunda línea.',
            hint: 'Añade `flex-wrap: wrap;` y `gap: 10px;`.',
            initialCode: ['.chips {', '  display: flex;', '  /* Habilita wrap y gap */', '}'].join('\n'),
            expectedOutput: [
              "getComputedStyle('#grid-tags').flexWrap === 'wrap'",
              "getBoundingClientRect('#c3').top > getBoundingClientRect('#c1').top",
            ].join('\n'),
            previewHtml:
              '<div id="grid-tags" class="chips" style="width: 250px;"><span id="c1" style="flex: 0 0 120px;">Uno</span><span id="c2" style="flex: 0 0 120px;">Dos</span><span id="c3" style="flex: 0 0 120px;">Tres</span></div>',
            referenceSolution: [
              '.chips {',
              '  display: flex;',
              '  flex-wrap: wrap;',
              '  gap: 10px;',
              '}',
            ].join('\n'),
            mustContain: ['flex-wrap: wrap', 'gap: 10px'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.chips',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.chips',
                  property: 'flex-wrap',
                  valueIncludes: 'wrap',
                },
                {
                  selector: '.chips',
                  property: 'gap',
                  valueIncludes: '10px',
                },
              ],
            },
          },
          {
            id: 'css-u4-l2-ex2',
            title: 'Reparto proporcional con flex-grow y ancho base fijo',
            prompt:
              'Sobre `<div class="fila" style="width: 420px;"><div id="fijo">Fijo</div><div id="a">A</div><div id="b">B</div></div>`, configura `.fila` con `display: flex` y `gap: 10px`, asigna a `#fijo` `flex: 0 0 100px`, a `#a` `flex: 1 1 0%` y a `#b` `flex: 2 1 0%`.',
            hint: '`420 - 20 (gaps) - 100 (fijo) = 300px`, que se reparten `1/3` (`100px`) y `2/3` (`200px`).',
            initialCode: [
              '.fila {',
              '  /* display flex y gap 10px */',
              '}',
              '',
              '#fijo { /* 100px fijos */ }',
              '#a { /* factor 1 */ }',
              '#b { /* factor 2 */ }',
            ].join('\n'),
            expectedOutput: [
              "getBoundingClientRect('#fijo').width === 100",
              "getBoundingClientRect('#a').width === 100",
              "getBoundingClientRect('#b').width === 200",
            ].join('\n'),
            previewHtml:
              '<div class="fila" style="width: 420px;"><div id="fijo">Fijo</div><div id="a">A</div><div id="b">B</div></div>',
            referenceSolution: [
              '.fila {',
              '  display: flex;',
              '  gap: 10px;',
              '}',
              '',
              '#fijo { flex: 0 0 100px; }',
              '#a { flex: 1 1 0%; }',
              '#b { flex: 2 1 0%; }',
            ].join('\n'),
            mustContain: ['flex: 0 0 100px', 'flex: 1', 'flex: 2'],
            mustNotContain: ['width: 100px', 'width: 200px'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.fila',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.fila',
                  property: 'gap',
                  valueIncludes: '10px',
                },
                {
                  selector: '#fijo',
                  property: 'flex',
                  valueIncludes: '0 0 100px',
                },
                {
                  selector: '#a',
                  property: 'flex',
                  valueRegex: '^1(\\s+1\\s+0%)?$',
                },
                {
                  selector: '#b',
                  property: 'flex',
                  valueRegex: '^2(\\s+1\\s+0%)?$',
                },
              ],
            },
          },
          {
            id: 'css-u4-l2-ex3',
            title: 'Impedir que un icono se aplaste con flex-shrink: 0',
            prompt:
              'Sobre `<div class="aviso" style="display: flex; width: 240px;"><div id="icono" class="badge-ico" style="width: 48px; height: 48px;">!</div><p style="flex: 1;">Mensaje largo que empuja al contenedor vecino en espacios reducidos</p></div>`, `#icono` se encoge por debajo de `48px` debido al texto. Fija `flex-shrink: 0;` y `align-self: center;` en `.badge-ico`.',
            hint: 'Declara `flex-shrink: 0;` y `align-self: center;`.',
            initialCode: [
              '.badge-ico {',
              '  width: 48px;',
              '  height: 48px;',
              '  /* Evita encogimiento y centra verticalmente este ítem */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#icono').flexShrink === '0'",
              "getComputedStyle('#icono').alignSelf === 'center'",
              "getBoundingClientRect('#icono').width === 48",
            ].join('\n'),
            previewHtml:
              '<div class="aviso" style="display: flex; width: 240px;"><div id="icono" class="badge-ico" style="width: 48px; height: 48px; background: #e2e8f0;">!</div><p style="flex: 1;">Mensaje largo que empuja al contenedor vecino en espacios reducidos</p></div>',
            referenceSolution: [
              '.badge-ico {',
              '  width: 48px;',
              '  height: 48px;',
              '  flex-shrink: 0;',
              '  align-self: center;',
              '}',
            ].join('\n'),
            mustContain: ['flex-shrink: 0', 'align-self: center'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.badge-ico',
                  property: 'flex-shrink',
                  valueIncludes: '0',
                },
                {
                  selector: '.badge-ico',
                  property: 'align-self',
                  valueIncludes: 'center',
                },
              ],
            },
          },
          {
            id: 'css-u4-l2-ex4',
            title: 'Alineación individual y reordenamiento visual controlado',
            prompt:
              'Sobre `<div id="panel" class="barra-item" style="width: 400px; height: 100px;"><span id="s1">Primero</span><span id="s2" class="al-final">Destacado</span><span id="s3" class="arriba">Último</span></div>`, haz `.barra-item` flex con `align-items: center` y `gap: 12px`; mueve `.al-final` visualmente al principio con `order: -1`; y posiciona `.arriba` en el borde superior con `align-self: flex-start` y empujado a la derecha con `margin-left: auto`.',
            hint: 'En Flexbox, `margin-left: auto` consume todo el espacio libre a la izquierda del ítem.',
            initialCode: [
              '.barra-item {',
              '  /* flex, align-items center, gap 12px */',
              '}',
              '',
              '.al-final {',
              '  /* order -1 */',
              '}',
              '',
              '.arriba {',
              '  /* align-self flex-start y margin-left auto */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#s2').order === '-1'",
              "getComputedStyle('#s3').alignSelf === 'flex-start'",
              "getBoundingClientRect('#s2').left < getBoundingClientRect('#s1').left",
              "getBoundingClientRect('#s3').right === getBoundingClientRect('#panel').right",
            ].join('\n'),
            previewHtml:
              '<div id="panel" class="barra-item" style="width: 400px; height: 100px;"><span id="s1">Primero</span><span id="s2" class="al-final">Destacado</span><span id="s3" class="arriba">Último</span></div>',
            referenceSolution: [
              '.barra-item {',
              '  display: flex;',
              '  align-items: center;',
              '  gap: 12px;',
              '}',
              '',
              '.al-final {',
              '  order: -1;',
              '}',
              '',
              '.arriba {',
              '  align-self: flex-start;',
              '  margin-left: auto;',
              '}',
            ].join('\n'),
            mustContain: ['order: -1', 'align-self: flex-start', 'margin-left: auto'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.barra-item',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.barra-item',
                  property: 'align-items',
                  valueIncludes: 'center',
                },
                {
                  selector: '.al-final',
                  property: 'order',
                  valueIncludes: '-1',
                },
                {
                  selector: '.arriba',
                  property: 'align-self',
                  valueIncludes: 'flex-start',
                },
                {
                  selector: '.arriba',
                  property: 'margin-left',
                  valueIncludes: 'auto',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Patrones reales con Flexbox (barras de navegación responsivas, tarjetas con pie fijo abajo y grupos de botones)',
      type: LessonType.EXERCISE_FREE,
      xpReward: 200,
      content: {
        context:
          'En el trabajo diario no implementas propiedades aisladas, sino componentes reales: una cabecera que no se desborda en móvil, una fila de tarjetas de precios cuyo botón "Elegir" siempre queda alineado abajo sin importar cuántas líneas tenga la descripción, o una barra de acciones consistente.',
        theory: [
          'Tres patrones probados con Flexbox puro cubren la mayoría de necesidades unidimensionales:\n1. **Barra de navegación adaptable**: `display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 24px;`. Permite que la marca quede a la izquierda y el menú a la derecha en escritorio, y que el menú salte limpiamente debajo cuando falta espacio sin necesitar media queries obligatorias.\n2. **Tarjeta con pie anclado abajo (*sticky card footer*)**: convirtiendo cada tarjeta en `display: flex; flex-direction: column;` y aplicando `margin-top: auto;` en su pie o botón final, el pie siempre baja hasta el borde inferior de la tarjeta sin importar cuánto texto contengan las tarjetas vecinas.\n3. **Grupos de botones y acciones equitativas**: usar `display: flex; flex-wrap: wrap; gap: 12px;` con botones de `flex: 1 1 140px;` hace que compartan el ancho en pantallas amplias y pasen a una columna en pantallas estrechas.',
        ].join('\n\n'),
        comparison: [
          '- **Usar `position: absolute; bottom: 0;` para fijar el pie de una tarjeta**: saca el botón del flujo y termina tapando el texto cuando la descripción crece; `flex-direction: column` + `margin-top: auto` conserva el flujo seguro.',
          '- **Usar `height: 100%` en hijos dentro de tarjetas desiguales sin `flex-direction: column`**: el padre debe ser flex para que `margin-top: auto` absorba el espacio vertical disponible.',
          '- **Aplicar `justify-content: space-between` en barras con 3 elementos esperando centrar el del medio**: si izquierda y derecha tienen distintos anchos, el centro queda desplazado; para centrar un ítem exactamente, o ambos lados miden lo mismo (`flex: 1`) o se usa CSS Grid.',
        ].join('\n'),
        instructions:
          'Combinar las propiedades de Flexbox en tres patrones de interfaz frecuentes en producción: barras de navegación responsivas que envuelven sin romperse, tarjetas de igual altura con el pie alineado abajo mediante margin-top: auto, y grupos de botones equilibrados con ancho mínimo y gap.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#f1').marginTop !== '0px'",
        previewHtml:
          '<div class="fila-cards" style="display: flex; gap: 16px;"><article class="card" style="width: 180px;"><h3>A</h3><p>Corto</p><footer id="f1" class="card-pie">Ir</footer></article><article class="card" style="width: 180px;"><h3>B</h3><p>Texto mucho más largo que ocupa varias líneas extra</p><footer id="f2" class="card-pie">Ir</footer></article></div>',
        examples: [
          {
            id: 'css-u4-l3-example-1',
            title: 'Tarjetas con pie anclado al fondo mediante margin-top: auto',
            explanation:
              'Alinea ambos pies al borde inferior sin importar la longitud distinta de los textos.',
            code: [
              '.card {',
              '  display: flex;',
              '  flex-direction: column;',
              '  padding: 16px;',
              '  border: 1px solid rgb(203, 213, 225);',
              '}',
              '',
              '.card-pie {',
              '  margin-top: auto;',
              '  padding-top: 12px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "Math.round(getBoundingClientRect('#f1').bottom) === Math.round(getBoundingClientRect('#f2').bottom)",
              "getComputedStyle('#f1').marginTop !== '0px'",
            ].join('\n'),
            previewHtml:
              '<div class="fila-cards" style="display: flex; gap: 16px;"><article class="card" style="width: 180px;"><h3>A</h3><p>Corto</p><footer id="f1" class="card-pie">Ir</footer></article><article class="card" style="width: 180px;"><h3>B</h3><p>Texto mucho más largo que ocupa varias líneas extra</p><footer id="f2" class="card-pie">Ir</footer></article></div>',
          },
          {
            id: 'css-u4-l3-example-2',
            title: 'Barra de navegación envolvente con grupo de enlaces',
            explanation:
              'Envuelve limpiamente la marca y los enlaces cuando el ancho del contenedor se reduce.',
            code: [
              '.nav {',
              '  display: flex;',
              '  flex-wrap: wrap;',
              '  justify-content: space-between;',
              '  align-items: center;',
              '  gap: 12px 24px;',
              '}',
              '',
              '.enlaces {',
              '  display: flex;',
              '  flex-wrap: wrap;',
              '  gap: 16px;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#navbar').display === 'flex'",
              "getComputedStyle('#navbar').flexWrap === 'wrap'",
              "getComputedStyle('#links').display === 'flex'",
              "getComputedStyle('#links').gap === '16px'",
            ].join('\n'),
            previewHtml:
              '<nav id="navbar" class="nav" style="width: 480px;"><a class="marca">CodeNexus</a><div id="links" class="enlaces"><a href="#">Cursos</a><a href="#">Guías</a><a href="#">Perfil</a></div></nav>',
          },
        ],
        exercises: [
          {
            id: 'css-u4-l3-ex1',
            title: 'Grupo de botones equitativos y envolventes',
            prompt:
              'Sobre `<div id="grupo" class="btn-grupo" style="width: 300px;"><button id="g1" class="btn">Guardar</button><button id="g2" class="btn">Cancelar</button></div>`, haz `.btn-grupo` flex con `flex-wrap: wrap` y `gap: 12px`, y da a `.btn` `flex: 1 1 120px;`.',
            hint: 'Usa `display: flex; flex-wrap: wrap; gap: 12px;` en `.btn-grupo` y `flex: 1 1 120px;` en `.btn`.',
            initialCode: [
              '.btn-grupo {',
              '  /* display, flex-wrap y gap */',
              '}',
              '',
              '.btn {',
              '  /* flex shorthand */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#grupo').display === 'flex'",
              "getComputedStyle('#grupo').flexWrap === 'wrap'",
              "getBoundingClientRect('#g1').width === getBoundingClientRect('#g2').width",
            ].join('\n'),
            previewHtml:
              '<div id="grupo" class="btn-grupo" style="width: 300px;"><button id="g1" class="btn">Guardar</button><button id="g2" class="btn">Cancelar</button></div>',
            referenceSolution: [
              '.btn-grupo {',
              '  display: flex;',
              '  flex-wrap: wrap;',
              '  gap: 12px;',
              '}',
              '',
              '.btn {',
              '  flex: 1 1 120px;',
              '}',
            ].join('\n'),
            mustContain: ['flex-wrap: wrap', 'gap: 12px', 'flex: 1 1 120px'],
            mustNotContain: ['50%'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.btn-grupo',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.btn-grupo',
                  property: 'flex-wrap',
                  valueIncludes: 'wrap',
                },
                {
                  selector: '.btn-grupo',
                  property: 'gap',
                  valueIncludes: '12px',
                },
                {
                  selector: '.btn',
                  property: 'flex',
                  valueIncludes: '1 1 120px',
                },
              ],
            },
          },
          {
            id: 'css-u4-l3-ex2',
            title: 'Tarjeta con botón inferior anclado por flujo flex',
            prompt:
              'Sobre `<article id="tarjeta" class="plan" style="height: 240px;"><h3>Pro</h3><p>Acceso completo</p><button id="elegir" class="cta">Elegir</button></article>`, configura `.plan` como contenedor flex en columna (`padding: 16px; box-sizing: border-box;`) y fija `.cta` en la parte inferior mediante `margin-top: auto`.',
            hint: 'Aplica `margin-top: auto;` a `.cta`.',
            initialCode: [
              '.plan {',
              '  /* flex en columna, padding 16px y border-box */',
              '}',
              '',
              '.cta {',
              '  /* Empujar al borde inferior */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#tarjeta').display === 'flex'",
              "getComputedStyle('#tarjeta').flexDirection === 'column'",
              "Math.round(getBoundingClientRect('#elegir').bottom) === Math.round(getBoundingClientRect('#tarjeta').bottom - 16)",
            ].join('\n'),
            previewHtml:
              '<article id="tarjeta" class="plan" style="height: 240px; border: 1px solid #cbd5e1;"><h3>Pro</h3><p>Acceso completo</p><button id="elegir" class="cta">Elegir</button></article>',
            referenceSolution: [
              '.plan {',
              '  display: flex;',
              '  flex-direction: column;',
              '  padding: 16px;',
              '  box-sizing: border-box;',
              '}',
              '',
              '.cta {',
              '  margin-top: auto;',
              '}',
            ].join('\n'),
            mustContain: ['flex-direction: column', 'margin-top: auto'],
            mustNotContain: ['position: absolute'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.plan',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.plan',
                  property: 'flex-direction',
                  valueIncludes: 'column',
                },
                {
                  selector: '.plan',
                  property: 'box-sizing',
                  valueIncludes: 'border-box',
                },
                {
                  selector: '.cta',
                  property: 'margin-top',
                  valueIncludes: 'auto',
                },
              ],
            },
          },
          {
            id: 'css-u4-l3-ex3',
            title: 'Reparar barra de navegación que desborda y pega enlaces',
            prompt:
              'Sobre `<header id="cab" class="top-nav" style="width: 260px;"><span class="brand">MiSitio</span><nav id="menu" class="menu-links"><a id="l1" style="width: 90px; flex-shrink: 0;">Inicio</a><a id="l2" style="width: 90px; flex-shrink: 0;">Docs</a><a id="l3" style="width: 90px; flex-shrink: 0;">Ayuda</a></nav></header>`, la barra desborda los `260px` porque ni `.top-nav` ni `.menu-links` tienen `flex-wrap: wrap` ni `gap`. Corrige ambas agregando `flex-wrap: wrap` y `gap: 8px` en las dos reglas.',
            hint: 'Añade `flex-wrap: wrap;` y `gap: 8px;` tanto en `.top-nav` como en `.menu-links`.',
            initialCode: [
              '.top-nav {',
              '  display: flex;',
              '  justify-content: space-between;',
              '  align-items: center;',
              '}',
              '',
              '.menu-links {',
              '  display: flex;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#cab').flexWrap === 'wrap'",
              "getComputedStyle('#menu').flexWrap === 'wrap'",
              "getComputedStyle('#menu').gap === '8px'",
              "getBoundingClientRect('#l3').top > getBoundingClientRect('#l1').top",
            ].join('\n'),
            previewHtml:
              '<header id="cab" class="top-nav" style="width: 260px;"><span class="brand">MiSitio</span><nav id="menu" class="menu-links"><a id="l1" style="width: 90px; flex-shrink: 0;">Inicio</a><a id="l2" style="width: 90px; flex-shrink: 0;">Docs</a><a id="l3" style="width: 90px; flex-shrink: 0;">Ayuda</a></nav></header>',
            referenceSolution: [
              '.top-nav {',
              '  display: flex;',
              '  flex-wrap: wrap;',
              '  justify-content: space-between;',
              '  align-items: center;',
              '  gap: 8px;',
              '}',
              '',
              '.menu-links {',
              '  display: flex;',
              '  flex-wrap: wrap;',
              '  gap: 8px;',
              '}',
            ].join('\n'),
            mustContain: ['flex-wrap: wrap', 'gap: 8px'],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.top-nav',
                  property: 'flex-wrap',
                  valueIncludes: 'wrap',
                },
                {
                  selector: '.top-nav',
                  property: 'gap',
                  valueIncludes: '8px',
                },
                {
                  selector: '.menu-links',
                  property: 'flex-wrap',
                  valueIncludes: 'wrap',
                },
                {
                  selector: '.menu-links',
                  property: 'gap',
                  valueIncludes: '8px',
                },
              ],
            },
          },
          {
            id: 'css-u4-l3-ex4',
            title: 'Comparador de dos tarjetas hermanas con pie alineado y grupo de acciones',
            prompt:
              'Sobre `<div id="comparador" class="comparador" style="width: 440px;"><article class="ficha"><h4>Básico</h4><p>Corto</p><div id="pie1" class="acciones"><button>Ver</button><button>Ir</button></div></article><article class="ficha"><h4>Avanzado</h4><p>Texto descriptivo extendido para probar diferencia de altura</p><div id="pie2" class="acciones"><button>Ver</button><button>Ir</button></div></article></div>`, haz `.comparador` flex con `gap: 16px`, cada `.ficha` `flex: 1`, `display: flex`, `flex-direction: column` y `padding: 12px`; y `.acciones` `display: flex`, `gap: 8px` y `margin-top: auto`.',
            hint: 'Las tarjetas hermanas de `.comparador` se estiran por defecto (`align-items: stretch`), por lo que `margin-top: auto` en `.acciones` alinea ambos pies.',
            initialCode: [
              '.comparador { /* flex y gap 16px */ }',
              '.ficha { /* flex 1, columna, padding 12px */ }',
              '.acciones { /* flex, gap 8px y margin-top auto */ }',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#comparador').display === 'flex'",
              "Math.round(getBoundingClientRect('#pie1').bottom) === Math.round(getBoundingClientRect('#pie2').bottom)",
              "getComputedStyle('#pie1').display === 'flex'",
              "getComputedStyle('#pie1').gap === '8px'",
            ].join('\n'),
            previewHtml:
              '<div id="comparador" class="comparador" style="width: 440px;"><article class="ficha" style="border: 1px solid #cbd5e1;"><h4>Básico</h4><p>Corto</p><div id="pie1" class="acciones"><button>Ver</button><button>Ir</button></div></article><article class="ficha" style="border: 1px solid #cbd5e1;"><h4>Avanzado</h4><p>Texto descriptivo extendido para probar diferencia de altura</p><div id="pie2" class="acciones"><button>Ver</button><button>Ir</button></div></article></div>',
            referenceSolution: [
              '.comparador {',
              '  display: flex;',
              '  gap: 16px;',
              '}',
              '',
              '.ficha {',
              '  flex: 1;',
              '  display: flex;',
              '  flex-direction: column;',
              '  padding: 12px;',
              '}',
              '',
              '.acciones {',
              '  display: flex;',
              '  gap: 8px;',
              '  margin-top: auto;',
              '}',
            ].join('\n'),
            mustContain: ['flex: 1', 'flex-direction: column', 'margin-top: auto', 'gap: 8px'],
            mustNotContain: ['#pie1', '#pie2'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.comparador',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.comparador',
                  property: 'gap',
                  valueIncludes: '16px',
                },
                {
                  selector: '.ficha',
                  property: 'flex',
                  valueIncludes: '1',
                },
                {
                  selector: '.ficha',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.ficha',
                  property: 'flex-direction',
                  valueIncludes: 'column',
                },
                {
                  selector: '.acciones',
                  property: 'display',
                  valueIncludes: 'flex',
                },
                {
                  selector: '.acciones',
                  property: 'gap',
                  valueIncludes: '8px',
                },
                {
                  selector: '.acciones',
                  property: 'margin-top',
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
    title: 'Examen de la Unidad 4: Maquetación unidimensional con Flexbox',
    description:
      'Evalúa tu dominio de ejes principal y cruzado, flex-wrap, flex-grow/shrink/basis, align-self, order y patrones reales de interfaz.',
    passingScore: 70,
    xpReward: 250,
    theoryQuestions: [
      {
        id: 'css-u4-q1',
        prompt:
          'En un contenedor con `display: flex; flex-direction: column;`, ¿qué propiedad centra los ítems **horizontalmente**?',
        options: ['justify-content: center', 'align-items: center', 'flex-wrap: center', 'justify-self: center'],
        correctIndex: 1,
        explanation:
          'Cuando `flex-direction` es `column`, el eje principal es vertical (`justify-content`) y el eje cruzado pasa a ser horizontal (`align-items`).',
      },
      {
        id: 'css-u4-q2',
        prompt:
          '¿Qué valor evita que un avatar o icono dentro de una fila flex se aplaste cuando un texto vecino es demasiado largo?',
        options: ['flex-shrink: 0', 'flex-grow: 1', 'flex-wrap: nowrap', 'order: 0'],
        correctIndex: 0,
        explanation:
          'Por defecto `flex-shrink` vale `1`; fijarlo en `0` prohíbe al navegador reducir el tamaño del ítem por debajo de su base o ancho definido.',
      },
      {
        id: 'css-u4-q3',
        prompt:
          'Dentro de una barra flex horizontal (`flex-direction: row`), ¿cómo empujas únicamente el último botón hacia el borde derecho dejando los demás a la izquierda?',
        options: [
          'justify-self: end en el botón',
          'align-self: flex-end en el botón',
          'margin-left: auto en el botón',
          'flex-basis: 100% en el botón',
        ],
        correctIndex: 2,
        explanation:
          'En Flexbox no existe `justify-self`; aplicar `margin-left: auto` hace que el margen absorba todo el espacio sobrante previo en el eje principal.',
      },
      {
        id: 'css-u4-q4',
        prompt: '¿Qué precaución debes tener al usar la propiedad `order` en Flexbox?',
        options: [
          'Solo admite números positivos.',
          'Altera únicamente el orden visual en pantalla pero no modifica el orden del DOM ni la navegación con tecla `Tab`.',
          'Elimina `gap` entre los ítems.',
          'Convierte el contenedor en Grid.',
        ],
        correctIndex: 1,
        explanation:
          'Reordenar visualmente controles interactivos con `order` puede desorientar a usuarios de teclado y lectores de pantalla porque el foco sigue el orden del HTML.',
      },
      {
        id: 'css-u4-q5',
        prompt:
          'Para que el botón final de varias tarjetas vecinas de distinta cantidad de texto quede alineado al fondo sin usar `position: absolute`, ¿qué combinación aplicas en cada tarjeta?',
        options: [
          'display: inline-block y vertical-align: bottom',
          'flex-wrap: wrap y order: 99',
          'align-items: baseline en la tarjeta',
          'display: flex; flex-direction: column; en la tarjeta y margin-top: auto; en el pie',
        ],
        correctIndex: 3,
        explanation:
          'El contenedor padre estira todas las tarjetas al mismo alto y `margin-top: auto` en columna empuja cada pie hasta el borde inferior respetando el flujo.',
      },
    ],
    practicalTasks: [
      {
        id: 'css-u4-p1',
        title: 'Cabecera responsiva con logo fijo y enlace a la derecha',
        prompt:
          'Sobre `<header id="hdr" class="nav-wrap" style="width: 460px;"><div id="logo" style="width: 80px; height: 40px;">Logo</div><nav id="menu" class="menu"><a href="#">Inicio</a><a href="#">Guías</a></nav><button id="salir">Salir</button></header>`, haz `.nav-wrap` flex con `flex-wrap: wrap`, `align-items: center` y `gap: 16px`; protege `#logo` con `flex-shrink: 0`; haz `.menu` flex con `gap: 12px`; y empuja `#salir` al extremo derecho con `margin-left: auto`.',
        hint: 'Aplica `margin-left: auto;` únicamente a `#salir`.',
        initialCode: '/* Configura .nav-wrap, #logo, .menu y #salir */\n',
        expectedOutput: [
          "getComputedStyle('#hdr').display === 'flex'",
          "getComputedStyle('#hdr').flexWrap === 'wrap'",
          "getComputedStyle('#logo').flexShrink === '0'",
          "getComputedStyle('#menu').display === 'flex'",
          "getBoundingClientRect('#salir').right === getBoundingClientRect('#hdr').right",
        ].join('\n'),
        previewHtml:
          '<header id="hdr" class="nav-wrap" style="width: 460px;"><div id="logo" style="width: 80px; height: 40px; background: #e2e8f0;">Logo</div><nav id="menu" class="menu"><a href="#">Inicio</a><a href="#">Guías</a></nav><button id="salir">Salir</button></header>',
        referenceSolution: [
          '.nav-wrap {',
          '  display: flex;',
          '  flex-wrap: wrap;',
          '  align-items: center;',
          '  gap: 16px;',
          '}',
          '',
          '#logo {',
          '  flex-shrink: 0;',
          '}',
          '',
          '.menu {',
          '  display: flex;',
          '  gap: 12px;',
          '}',
          '',
          '#salir {',
          '  margin-left: auto;',
          '}',
        ].join('\n'),
        mustContain: ['display: flex', 'flex-wrap: wrap', 'flex-shrink: 0', 'margin-left: auto'],
        mustNotContain: ['position: absolute'],
        hiddenValidation: {
          cssChecks: [
            {
              selector: '.nav-wrap',
              property: 'display',
              valueIncludes: 'flex',
            },
            {
              selector: '.nav-wrap',
              property: 'flex-wrap',
              valueIncludes: 'wrap',
            },
            {
              selector: '#logo',
              property: 'flex-shrink',
              valueIncludes: '0',
            },
            {
              selector: '.menu',
              property: 'display',
              valueIncludes: 'flex',
            },
            {
              selector: '#salir',
              property: 'margin-left',
              valueIncludes: 'auto',
            },
          ],
        },
      },
      {
        id: 'css-u4-p2',
        title: 'Fila de dos tarjetas equilibradas con botones fijos abajo',
        prompt:
          'Sobre `<section id="fila" class="cards" style="width: 420px;"><article id="c1" class="card"><h4>Plan A</h4><p>Breve</p><a id="btn1" class="pie">Activar</a></article><article id="c2" class="card"><h4>Plan B</h4><p>Descripción con múltiples líneas para diferenciar altura interna</p><a id="btn2" class="pie">Activar</a></article></section>`, define `.cards` como flex con `gap: 20px`; cada `.card` con `flex: 1`, `display: flex`, `flex-direction: column` y `padding: 16px`; y `.pie` con `margin-top: auto` y `align-self: flex-start`.',
        hint: '`align-self: flex-start` evita que `<a>` se estire a todo lo ancho dentro de una columna flex.',
        initialCode: '/* Configura .cards, .card y .pie */\n',
        expectedOutput: [
          "getComputedStyle('#fila').display === 'flex'",
          "getComputedStyle('#c1').flexDirection === 'column'",
          "Math.round(getBoundingClientRect('#btn1').bottom) === Math.round(getBoundingClientRect('#btn2').bottom)",
          "getComputedStyle('#btn1').alignSelf === 'flex-start'",
        ].join('\n'),
        previewHtml:
          '<section id="fila" class="cards" style="width: 420px;"><article id="c1" class="card" style="border: 1px solid #cbd5e1;"><h4>Plan A</h4><p>Breve</p><a id="btn1" class="pie" href="#">Activar</a></article><article id="c2" class="card" style="border: 1px solid #cbd5e1;"><h4>Plan B</h4><p>Descripción con múltiples líneas para diferenciar altura interna</p><a id="btn2" class="pie" href="#">Activar</a></article></section>',
        referenceSolution: [
          '.cards {',
          '  display: flex;',
          '  gap: 20px;',
          '}',
          '',
          '.card {',
          '  flex: 1;',
          '  display: flex;',
          '  flex-direction: column;',
          '  padding: 16px;',
          '}',
          '',
          '.pie {',
          '  margin-top: auto;',
          '  align-self: flex-start;',
          '}',
        ].join('\n'),
        mustContain: ['flex: 1', 'flex-direction: column', 'margin-top: auto', 'align-self: flex-start'],
        mustNotContain: [],
        hiddenValidation: {
          cssChecks: [
            {
              selector: '.cards',
              property: 'display',
              valueIncludes: 'flex',
            },
            {
              selector: '.cards',
              property: 'gap',
              valueIncludes: '20px',
            },
            {
              selector: '.card',
              property: 'flex',
              valueIncludes: '1',
            },
            {
              selector: '.card',
              property: 'flex-direction',
              valueIncludes: 'column',
            },
            {
              selector: '.pie',
              property: 'margin-top',
              valueIncludes: 'auto',
            },
            {
              selector: '.pie',
              property: 'align-self',
              valueIncludes: 'flex-start',
            },
          ],
        },
      },
    ],
  },
};
