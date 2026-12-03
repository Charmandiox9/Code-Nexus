import { LessonType } from '@prisma/client';
import type { SectionSeed } from '../types';

export const unit1: SectionSeed = {
  concept: {
    slug: 'fundamentos-y-cascada',
    title: 'Fundamentos y cascada',
    description:
      'Domina la anatomía de las reglas CSS, los selectores básicos, combinadores, selectores de atributo, pseudoclases, pseudoelementos, cascada, herencia, especificidad y :where()/:is().',
    orderIndex: 1,
  },
  lessons: [
    {
      title: 'Reglas CSS, selectores básicos (elemento, .clase, #id) y agrupación',
      type: LessonType.INTRO,
      xpReward: 100,
      content: {
        context:
          'Cuando maquetas la interfaz de una aplicación real, necesitas distinguir entre estilos globales de etiqueta (como todos los párrafos), estilos reutilizables para componentes (como `.tarjeta` o `.badge`) e identificadores puntuales de anclaje sin repetir código ni sobrecargar las reglas.',
        theory: [
          'Una hoja de estilos CSS se compone de **reglas**. Cada regla empieza con un **selector** (que apunta a uno o varios nodos del DOM) seguido de un **bloque de declaraciones** encerrado entre llaves `{ ... }`. Dentro del bloque van pares `propiedad: valor;` separados por dos puntos y cerrados con punto y coma.',
          'Los tres selectores básicos fundamentales son:\n- **Selector de tipo (`elemento`)**: coincide con todas las etiquetas HTML de ese nombre, por ejemplo `p { color: #1f2937; }` o `h1 { font-size: 32px; }`. Es útil para establecer estilos base coherentes.\n- **Selector de clase (`.clase`)**: coincide con cualquier elemento cuyo atributo `class` incluya ese token, por ejemplo `.aviso { background-color: #fef3c7; }`. Es la herramienta principal de arquitectura porque es reutilizable y combinable (`class="btn primario"`).\n- **Selector de identificador (`#id`)**: coincide con el único elemento que tenga ese `id`, por ejemplo `#encabezado-principal`. Conviene reservarlo para anclas o regiones únicas y evitar estilizar componentes repetibles con `#id` por su alta especificidad.',
          'Cuando varios selectores comparten exactamente las mismas declaraciones, puedes **agruparlos separados por comas** (`h1, h2, .titulo-seccion { color: #0f172a; }`). Si un selector dentro de una lista clásica contiene un error sintáctico, la regla completa se invalida en navegadores tradicionales, por lo que conviene verificar la puntuación cuidadosamente.',
        ].join('\n\n'),
        comparison: [
          '- **Omitir el punto `.` o la almohadilla `#`**: escribir `tarjeta { ... }` busca una etiqueta `<tarjeta>` inexistente en lugar de `.tarjeta`.',
          '- **Olvidar el punto y coma `;` final**: si falta `;` entre dos declaraciones seguidas, el motor CSS descarta la segunda línea o ambas por error de análisis.',
          '- **Abusar de `#id` para botones o tarjetas repetidas**: en HTML válido los `id` son únicos y las reglas `#id` son difíciles de sobrescribir después.',
        ].join('\n'),
        instructions:
          'Comprender la anatomía exacta de una regla CSS (selector, bloque de declaraciones, propiedad y valor), distinguir cuándo aplicar selectores de tipo, clase e identificador y agrupar selectores equivalentes sin duplicar declaraciones.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#cabecera').backgroundColor === 'rgb(15, 23, 42)'",
        previewHtml:
          '<header id="cabecera"><h1>Panel</h1><p class="lead">Estado operativo</p><p>Detalle técnico</p></header>',
        examples: [
          {
            id: 'css-u1-l1-example-1',
            title: 'Reglas base por etiqueta y clase reutilizable',
            explanation:
              'Combina un identificador único `#cabecera`, una etiqueta `h1` y una clase reutilizable `.lead`.',
            code: [
              '#cabecera {',
              '  background-color: rgb(15, 23, 42);',
              '}',
              '',
              'h1 {',
              '  color: rgb(248, 250, 252);',
              '}',
              '',
              '.lead {',
              '  color: rgb(56, 189, 248);',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#cabecera').backgroundColor === 'rgb(15, 23, 42)'",
              "getComputedStyle('h1').color === 'rgb(248, 250, 252)'",
              "getComputedStyle('.lead').color === 'rgb(56, 189, 248)'",
            ].join('\n'),
            previewHtml:
              '<header id="cabecera"><h1>Panel</h1><p class="lead">Estado operativo</p><p>Detalle técnico</p></header>',
          },
          {
            id: 'css-u1-l1-example-2',
            title: 'Agrupación de selectores y comentarios',
            explanation:
              'Agrupa `h2`, `h3` y `.nota` para compartir color sin repetir declaraciones y añade un fondo propio a `.nota`.',
            code: [
              '/* Agrupación para compartir color de texto uniforme */',
              'h2,',
              'h3,',
              '.nota {',
              '  color: rgb(30, 41, 59);',
              '  font-style: normal;',
              '}',
              '',
              '.nota {',
              '  background-color: rgb(226, 232, 240);',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('h2').color === 'rgb(30, 41, 59)'",
              "getComputedStyle('h3').color === 'rgb(30, 41, 59)'",
              "getComputedStyle('.nota').backgroundColor === 'rgb(226, 232, 240)'",
            ].join('\n'),
            previewHtml: '<h2>Métricas</h2><h3>Activas</h3><p class="nota">Actualizado</p>',
          },
        ],
        exercises: [
          {
            id: 'css-u1-l1-ex1',
            title: 'Pintar párrafos con selector de tipo',
            prompt:
              'Sobre el HTML `<article><h2>Bitácora</h2><p>Servicio activo</p></article>`, estiliza todos los elementos `p` para que tengan color `rgb(51, 65, 85)` (`#334155`).',
            hint: 'Usa el selector `p { color: #334155; }` sin punto ni almohadilla.',
            initialCode: '/* Estiliza la etiqueta p */\n',
            expectedOutput: "getComputedStyle('p').color === 'rgb(51, 65, 85)'",
            previewHtml: '<article><h2>Bitácora</h2><p>Servicio activo</p></article>',
            referenceSolution: 'p {\n  color: #334155;\n}',
            mustContain: ['p', 'color:'],
            mustNotContain: ['.p', '#p'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: 'p',
                  property: 'color',
                  valueRegex: '(#334155|rgb\\(\\s*51[\\s,]+65[\\s,]+85\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u1-l1-ex2',
            title: 'Estilizar insignia reutilizable por clase',
            prompt:
              'Sobre `<div class="fila"><span class="etiqueta">Estable</span><span>Normal</span></div>`, asigna a `.etiqueta` fondo `rgb(220, 252, 231)` (`#dcfce7`) y texto `rgb(22, 101, 52)` (`#166534`).',
            hint: 'Escribe `background-color: #dcfce7;` y `color: #166534;` dentro de `.etiqueta`.',
            initialCode: ['.etiqueta {', '  /* Define background-color y color */', '}'].join('\n'),
            expectedOutput: [
              "getComputedStyle('.etiqueta').backgroundColor === 'rgb(220, 252, 231)'",
              "getComputedStyle('.etiqueta').color === 'rgb(22, 101, 52)'",
            ].join('\n'),
            previewHtml:
              '<div class="fila"><span class="etiqueta">Estable</span> <span>Normal</span></div>',
            referenceSolution: [
              '.etiqueta {',
              '  background-color: #dcfce7;',
              '  color: #166534;',
              '}',
            ].join('\n'),
            mustContain: ['.etiqueta', 'background-color:', 'color:'],
            mustNotContain: ['span {'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.etiqueta',
                  property: 'background-color',
                  valueRegex: '(#dcfce7|rgb\\(\\s*220[\\s,]+252[\\s,]+231\\s*\\))',
                },
                {
                  selector: '.etiqueta',
                  property: 'color',
                  valueRegex: '(#166534|rgb\\(\\s*22[\\s,]+101[\\s,]+52\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u1-l1-ex3',
            title: 'Corregir selector de identificador y sintaxis rota',
            prompt:
              'Sobre `<section id="banner-alerta"><p>Mantenimiento programado</p></section>`, el código inicial falla porque usa `.banner-alerta` en vez de `#banner-alerta` y omite un punto y coma. Corrígelo para aplicar fondo `rgb(254, 243, 199)` (`#fef3c7`) y texto `rgb(146, 64, 14)` (`#92400e`).',
            hint: 'Cambia el punto inicial por `#` y agrega `;` al final de la línea `background-color: #fef3c7;`.',
            initialCode: [
              '.banner-alerta {',
              '  background-color: #fef3c7',
              '  color: #92400e;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#banner-alerta').backgroundColor === 'rgb(254, 243, 199)'",
              "getComputedStyle('#banner-alerta').color === 'rgb(146, 64, 14)'",
            ].join('\n'),
            previewHtml: '<section id="banner-alerta"><p>Mantenimiento programado</p></section>',
            referenceSolution: [
              '#banner-alerta {',
              '  background-color: #fef3c7;',
              '  color: #92400e;',
              '}',
            ].join('\n'),
            mustContain: ['#banner-alerta', ';'],
            mustNotContain: ['.banner-alerta'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '#banner-alerta',
                  property: 'background-color',
                  valueRegex: '(#fef3c7|rgb\\(\\s*254[\\s,]+243[\\s,]+199\\s*\\))',
                },
                {
                  selector: '#banner-alerta',
                  property: 'color',
                  valueRegex: '(#92400e|rgb\\(\\s*146[\\s,]+64[\\s,]+14\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u1-l1-ex4',
            title: 'Agrupación de encabezados y subtítulo',
            prompt:
              'Sobre `<main><h1>Módulo</h1><h2>Resumen</h2><p class="subtitulo">Versión 2</p><footer id="pie">Fin</footer></main>`, agrupa `h1, h2, .subtitulo` en una sola regla con color `rgb(15, 23, 42)` (`#0f172a`) y define `#pie` con texto `rgb(100, 116, 139)` (`#64748b`).',
            hint: 'Usa `h1, h2, .subtitulo { color: #0f172a; }` y `#pie { color: #64748b; }`.',
            initialCode: [
              '/* Agrupa h1, h2 y .subtitulo aquí */',
              '',
              '#pie {',
              '  /* Color para el pie */',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('h1').color === 'rgb(15, 23, 42)'",
              "getComputedStyle('h2').color === 'rgb(15, 23, 42)'",
              "getComputedStyle('.subtitulo').color === 'rgb(15, 23, 42)'",
              "getComputedStyle('#pie').color === 'rgb(100, 116, 139)'",
            ].join('\n'),
            previewHtml:
              '<main><h1>Módulo</h1><h2>Resumen</h2><p class="subtitulo">Versión 2</p><footer id="pie">Fin</footer></main>',
            referenceSolution: [
              'h1,',
              'h2,',
              '.subtitulo {',
              '  color: #0f172a;',
              '}',
              '',
              '#pie {',
              '  color: #64748b;',
              '}',
            ].join('\n'),
            mustContain: ['h1', 'h2', '.subtitulo', '#pie', ','],
            mustNotContain: [],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: 'h1',
                  property: 'color',
                  valueRegex: '(#0f172a|rgb\\(\\s*15[\\s,]+23[\\s,]+42\\s*\\))',
                },
                {
                  selector: 'h2',
                  property: 'color',
                  valueRegex: '(#0f172a|rgb\\(\\s*15[\\s,]+23[\\s,]+42\\s*\\))',
                },
                {
                  selector: '.subtitulo',
                  property: 'color',
                  valueRegex: '(#0f172a|rgb\\(\\s*15[\\s,]+23[\\s,]+42\\s*\\))',
                },
                {
                  selector: '#pie',
                  property: 'color',
                  valueRegex: '(#64748b|rgb\\(\\s*100[\\s,]+116[\\s,]+139\\s*\\))',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Combinadores y selectores de atributo ( , >, +, ~, [attr="val"])',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 120,
      content: {
        context:
          'En formularios, menús multinivel o tablas de datos, llenar cada etiqueta con clases redundantes vuelve frágil el HTML. Usar combinadores (`>`, `+`) y selectores de atributo (`[type="email"]`, `[aria-expanded="true"]`) mantiene el marcado limpio y expresivo.',
        theory: [
          'Los **combinadores** expresan relaciones jerárquicas entre dos selectores simples:\n- **Descendiente (`A B`)**: selecciona cualquier `B` contenido dentro de `A`, sin importar cuántos niveles abajo esté.\n- **Hijo directo (`A > B`)**: selecciona únicamente los `B` cuyo padre inmediato es `A`. Evita filtraciones hacia listas o tarjetas anidadas.\n- **Hermano adyacente (`A + B`)**: selecciona a `B` solo si aparece inmediatamente después de `A` bajo el mismo padre (por ejemplo `h2 + p` para estilizar el primer párrafo tras un título).\n- **Hermanos generales (`A ~ B`)**: selecciona a todos los `B` que siguen a `A` dentro del mismo padre.',
          'Los **selectores de atributo** apuntan a nodos según sus atributos HTML y valores:\n- `[disabled]`: presencia del atributo, sin importar valor.\n- `[type="submit"]`: coincidencia exacta del valor.\n- `[href^="https"]`: el valor empieza con `"https"`.\n- `[href$=".pdf"]`: el valor termina en `".pdf"`.\n- `[data-estado*="error"]`: el valor contiene la subcadena `"error"`.',
        ].join('\n\n'),
        comparison: [
          '- **Confundir `A B` con `A > B`**: usar `.menu li` afecta submenús internos; `.menu > li` restringe el estilo al primer nivel.',
          '- **Esperar que `+` mire hacia atrás**: los combinadores `+` y `~` solo avanzan hacia hermanos posteriores en el orden del DOM, nunca hacia elementos anteriores.',
          '- **Olvidar la distinción de espacios**: `a.activo` significa un `<a>` con clase `activo`, mientras `a .activo` (con espacio) busca un elemento `.activo` *dentro* de `<a>`.',
        ].join('\n'),
        instructions:
          'Seleccionar elementos según su posición estructural en el árbol DOM (descendientes, hijos directos, hermano adyacente y hermanos posteriores) y según presencia o coincidencia parcial de atributos HTML sin añadir clases innecesarias.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#nivel1').color === 'rgb(30, 64, 175)'",
        previewHtml:
          '<ul class="arbol"><li id="nivel1">Raíz<ul><li id="nivel2">Subnodo</li></ul></li></ul>',
        examples: [
          {
            id: 'css-u1-l2-example-1',
            title: 'Hijo directo vs descendiente en listas anidadas',
            explanation:
              'Diferencia el primer nivel con `.arbol > li` frente a la sublista con `.arbol ul li`.',
            code: [
              '.arbol > li {',
              '  color: rgb(30, 64, 175);',
              '}',
              '',
              '.arbol ul li {',
              '  color: rgb(100, 116, 139);',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#nivel1').color === 'rgb(30, 64, 175)'",
              "getComputedStyle('#nivel2').color === 'rgb(100, 116, 139)'",
            ].join('\n'),
            previewHtml:
              '<ul class="arbol"><li id="nivel1">Raíz<ul><li id="nivel2">Subnodo</li></ul></li></ul>',
          },
          {
            id: 'css-u1-l2-example-2',
            title: 'Combinador + y atributos [href^="https"]',
            explanation:
              'Estiliza solo el párrafo inmediato tras `h2` con `h2 + p` y los enlaces seguros con `a[href^="https"]`.',
            code: [
              'h2 + p {',
              '  font-weight: 700;',
              '}',
              '',
              'a[href^="https"] {',
              '  color: rgb(4, 120, 87);',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#intro').fontWeight === '700'",
              "getComputedStyle('#cuerpo').fontWeight === '400'",
              "getComputedStyle('#ext').color === 'rgb(4, 120, 87)'",
            ].join('\n'),
            previewHtml:
              '<h2>Sección</h2><p id="intro">Primero</p><p id="cuerpo">Segundo</p><a id="ext" href="https://example.com">Web</a>',
          },
        ],
        exercises: [
          {
            id: 'css-u1-l2-ex1',
            title: 'Resaltar solo hijos directos de una barra',
            prompt:
              'Sobre `<div class="panel"><p id="directo">Principal</p><div class="caja"><p id="interno">Anidado</p></div></div>`, aplica color `rgb(15, 118, 110)` (`#0f766e`) únicamente a los `<p>` hijos directos de `.panel`.',
            hint: 'Escribe `.panel > p { color: #0f766e; }`.',
            initialCode: '/* Selecciona solo los p hijos directos de .panel */\n',
            expectedOutput: [
              "getComputedStyle('#directo').color === 'rgb(15, 118, 110)'",
              "getComputedStyle('#interno').color !== 'rgb(15, 118, 110)'",
            ].join('\n'),
            previewHtml:
              '<div class="panel"><p id="directo">Principal</p><div class="caja"><p id="interno">Anidado</p></div></div>',
            referenceSolution: '.panel > p {\n  color: #0f766e;\n}',
            mustContain: ['.panel', '>', 'p'],
            mustNotContain: ['#directo'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.panel > p',
                  property: 'color',
                  valueRegex: '(#0f766e|rgb\\(\\s*15[\\s,]+118[\\s,]+110\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u1-l2-ex2',
            title: 'Estilizar campos de entrada por atributo type',
            prompt:
              'Sobre `<form><input id="nombre" type="text"><input id="correo" type="email"></form>`, asigna borde sólido de `2px` color `rgb(37, 99, 235)` (`#2563eb`) solo al `<input>` con `type="email"`.',
            hint: 'Usa `input[type="email"] { border: 2px solid #2563eb; }`.',
            initialCode: '/* Estiliza únicamente input[type="email"] */\n',
            expectedOutput: [
              "getComputedStyle('#correo').borderTopWidth === '2px'",
              "getComputedStyle('#correo').borderTopColor === 'rgb(37, 99, 235)'",
              "getComputedStyle('#nombre').borderTopColor !== 'rgb(37, 99, 235)'",
            ].join('\n'),
            previewHtml:
              '<form><input id="nombre" type="text" placeholder="Nombre"> <input id="correo" type="email" placeholder="Correo"></form>',
            referenceSolution: 'input[type="email"] {\n  border: 2px solid #2563eb;\n}',
            mustContain: ['input[type=', 'email', 'border'],
            mustNotContain: ['#correo'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: 'input[type=',
                  property: 'border',
                  valueRegex: '2px.*solid.*(#2563eb|rgb\\(\\s*37[\\s,]+99[\\s,]+235\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u1-l2-ex3',
            title: 'Reparar selector de hermano adyacente y sufijo de archivo',
            prompt:
              'Sobre `<h3 id="titulo">Docs</h3><p id="p1">Resumen</p><p id="p2">Extra</p><a id="doc" href="guia.txt">Texto</a>`, el código actual tiñe ambos párrafos con `~` y falla en detectar el enlace `.txt`. Cámbialo para que solo `#p1` tenga `color: rgb(180, 83, 9)` (`#b45309`) y los enlaces terminados en `.txt` tengan `text-decoration: none`.',
            hint: 'Reemplaza `~` por `+` y cambia `^=` por `$=".txt"`.',
            initialCode: [
              'h3 ~ p {',
              '  color: #b45309;',
              '}',
              '',
              'a[href^="txt"] {',
              '  text-decoration: none;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#p1').color === 'rgb(180, 83, 9)'",
              "getComputedStyle('#p2').color !== 'rgb(180, 83, 9)'",
              "getComputedStyle('#doc').textDecorationLine === 'none'",
            ].join('\n'),
            previewHtml:
              '<h3 id="titulo">Docs</h3><p id="p1">Resumen</p><p id="p2">Extra</p><a id="doc" href="guia.txt">Texto</a>',
            referenceSolution: [
              'h3 + p {',
              '  color: #b45309;',
              '}',
              '',
              'a[href$=".txt"] {',
              '  text-decoration: none;',
              '}',
            ].join('\n'),
            mustContain: ['h3 + p', '.txt'],
            mustNotContain: ['~', 'href^="txt"'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: 'h3 + p',
                  property: 'color',
                  valueRegex: '(#b45309|rgb\\(\\s*180[\\s,]+83[\\s,]+9\\s*\\))',
                },
                {
                  selector: 'a[href$=',
                  property: 'text-decoration',
                  valueIncludes: 'none',
                },
              ],
            },
          },
          {
            id: 'css-u1-l2-ex4',
            title: 'Lista de alertas filtradas por atributo y hermanos posteriores',
            prompt:
              'Sobre `<div class="feed"><span class="marca">Inicio</span><p id="a1" data-nivel="critico-red">Caída</p><p id="a2" data-nivel="info">OK</p></div>`, aplica `background-color: rgb(254, 226, 226)` a todo `<p>` hermano posterior de `.marca` cuyo `data-nivel` contenga `"critico"`, y aplica `color: rgb(71, 85, 105)` a todos los `<p>` hermanos posteriores de `.marca`.',
            hint: 'Combina `.marca ~ p` en la primera regla y `.marca ~ p[data-nivel*="critico"]` en la segunda.',
            initialCode: [
              '/* Todos los p posteriores a .marca */',
              '',
              '/* Solo los p posteriores cuyo data-nivel contenga "critico" */',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#a1').color === 'rgb(71, 85, 105)'",
              "getComputedStyle('#a2').color === 'rgb(71, 85, 105)'",
              "getComputedStyle('#a1').backgroundColor === 'rgb(254, 226, 226)'",
              "getComputedStyle('#a2').backgroundColor !== 'rgb(254, 226, 226)'",
            ].join('\n'),
            previewHtml:
              '<div class="feed"><span class="marca">Inicio</span><p id="a1" data-nivel="critico-red">Caída</p><p id="a2" data-nivel="info">OK</p></div>',
            referenceSolution: [
              '.marca ~ p {',
              '  color: rgb(71, 85, 105);',
              '}',
              '',
              '.marca ~ p[data-nivel*="critico"] {',
              '  background-color: rgb(254, 226, 226);',
              '}',
            ].join('\n'),
            mustContain: ['.marca ~ p', 'data-nivel*='],
            mustNotContain: ['#a1', '#a2'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.marca ~ p',
                  property: 'color',
                  valueRegex: '(#475569|rgb\\(\\s*71[\\s,]+85[\\s,]+105\\s*\\))',
                },
                {
                  selector: 'data-nivel*=',
                  property: 'background-color',
                  valueRegex: '(#fee2e2|rgb\\(\\s*254[\\s,]+226[\\s,]+226\\s*\\))',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title:
        'Pseudoclases de estado/estructura y pseudoelementos (:hover, :focus-visible, :nth-child, ::before, ::after)',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 140,
      content: {
        context:
          'Las tablas cebra, los indicadores de foco visibles solo al navegar con tabulador y las comillas o viñetas decorativas permiten ofrecer retroalimentación rica e intuitiva manteniendo el marcado HTML enfocado en el significado.',
        theory: [
          'Una **pseudoclase** comienza con un solo dos puntos (`:`) y filtra elementos existentes según su estado interactivo o su posición estructural:\n- **Estados de interacción**: `:hover` (puntero encima), `:active` (durante el clic/pulsación) y `:focus-visible` (foco visible únicamente cuando el usuario navega con teclado o tecnología de asistencia, evitando anillos molestos al hacer clic con ratón).\n- **Estados de formulario**: `:disabled`, `:checked`, `:invalid`.\n- **Estructurales**: `:first-child`, `:last-child` y `:nth-child(even | odd | 2n+1 | 3)`. Nota: `:nth-child()` cuenta *todos* los hermanos en el padre antes de verificar el selector previo.',
          'Un **pseudoelemento** comienza con doble dos puntos (`::`) y estiliza una parte específica o crea un nodo virtual de presentación:\n- `::before` y `::after`: insertan contenido decorativo dentro del elemento seleccionado (al principio o al final). **Requieren obligatoriamente la propiedad `content`** (por ejemplo `content: "→ ";` o `content: "";`) para renderizarse.\n- `::placeholder`: estiliza el texto de sugerencia en campos `<input>` o `<textarea>`.',
        ].join('\n\n'),
        comparison: [
          '- **Omitir `content` en `::before` / `::after`**: sin `content: ""` (aunque sea cadena vacía), el navegador no crea la caja del pseudoelemento.',
          '- **Confundir `:` con `::`**: usar `:before` funciona por compatibilidad histórica, pero la convención moderna distingue `:` para pseudoclases y `::` para pseudoelementos.',
          '- **Usar `:nth-child` esperando que filtre por clase**: `.item:nth-child(2)` solo coincide si el elemento con clase `.item` es además el **segundo hijo total** de su contenedor padre.',
        ].join('\n'),
        instructions:
          'Diferenciar las pseudoclases (un solo `:`, que reaccionan al estado o posición de un elemento real) de los pseudoelementos (doble `::`, que generan cajas o fragmentos virtuales), aplicando estados accesibles de teclado y decoraciones limpias sin contaminar el HTML.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#i1').fontWeight === '700'",
        previewHtml:
          '<ul class="lista"><li id="i1">Uno</li><li id="i2">Dos</li><li id="i3">Tres</li><li id="i4">Cuatro</li></ul>',
        examples: [
          {
            id: 'css-u1-l3-example-1',
            title: 'Filas alternadas con :nth-child(even) y borde en :first-child',
            explanation:
              'Resalta en negrita el primer elemento con `:first-child` y alterna fondo en los índices pares con `:nth-child(even)`.',
            code: [
              '.lista li:first-child {',
              '  font-weight: 700;',
              '}',
              '',
              '.lista li:nth-child(even) {',
              '  background-color: rgb(241, 245, 249);',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#i1').fontWeight === '700'",
              "getComputedStyle('#i2').backgroundColor === 'rgb(241, 245, 249)'",
              "getComputedStyle('#i3').backgroundColor !== 'rgb(241, 245, 249)'",
              "getComputedStyle('#i4').backgroundColor === 'rgb(241, 245, 249)'",
            ].join('\n'),
            previewHtml:
              '<ul class="lista"><li id="i1">Uno</li><li id="i2">Dos</li><li id="i3">Tres</li><li id="i4">Cuatro</li></ul>',
          },
          {
            id: 'css-u1-l3-example-2',
            title: 'Prefijo decorativo con ::before y foco accesible',
            explanation:
              'Añade un icono visual mediante `::before` con `content` obligatorio y un anillo visible solo para navegación por teclado con `:focus-visible`.',
            code: [
              '.btn:focus-visible {',
              '  outline: 3px solid rgb(37, 99, 235);',
              '  outline-offset: 2px;',
              '}',
              '',
              '.btn::before {',
              '  content: "✓ ";',
              '  color: rgb(22, 163, 74);',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#accion', '::before').content === '\"✓ \"'",
              "getComputedStyle('#accion', '::before').color === 'rgb(22, 163, 74)'",
            ].join('\n'),
            previewHtml: '<button id="accion" class="btn">Guardar</button>',
          },
        ],
        exercises: [
          {
            id: 'css-u1-l3-ex1',
            title: 'Resaltar el último elemento de la lista',
            prompt:
              'Sobre `<ul class="pasos"><li id="p1">Inicio</li><li id="p2">Proceso</li><li id="p3">Cierre</li></ul>`, aplica `color: rgb(185, 28, 28)` (`#b91c1c`) únicamente al último `<li>` dentro de `.pasos`.',
            hint: 'Escribe `.pasos li:last-child { color: #b91c1c; }`.',
            initialCode: '/* Estiliza el último li de .pasos */\n',
            expectedOutput: [
              "getComputedStyle('#p3').color === 'rgb(185, 28, 28)'",
              "getComputedStyle('#p1').color !== 'rgb(185, 28, 28)'",
            ].join('\n'),
            previewHtml:
              '<ul class="pasos"><li id="p1">Inicio</li><li id="p2">Proceso</li><li id="p3">Cierre</li></ul>',
            referenceSolution: '.pasos li:last-child {\n  color: #b91c1c;\n}',
            mustContain: [':last-child'],
            mustNotContain: ['#p3'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: ':last-child',
                  property: 'color',
                  valueRegex: '(#b91c1c|rgb\\(\\s*185[\\s,]+28[\\s,]+28\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u1-l3-ex2',
            title: 'Añadir etiqueta virtual con ::after',
            prompt:
              'Sobre `<a id="enlace-ext" class="externo" href="#">Documentación</a>`, agrega mediante `::after` el texto `" ↗"` en color `rgb(2, 132, 199)` (`#0284c7`).',
            hint: 'Incluye `content: " ↗";` y `color: #0284c7;`.',
            initialCode: ['.externo::after {', '  /* Define content y color */', '}'].join('\n'),
            expectedOutput: [
              "getComputedStyle('#enlace-ext', '::after').content === '\" ↗\"'",
              "getComputedStyle('#enlace-ext', '::after').color === 'rgb(2, 132, 199)'",
            ].join('\n'),
            previewHtml: '<a id="enlace-ext" class="externo" href="#">Documentación</a>',
            referenceSolution: [
              '.externo::after {',
              '  content: " ↗";',
              '  color: #0284c7;',
              '}',
            ].join('\n'),
            mustContain: ['::after', 'content:', '↗'],
            mustNotContain: ['#enlace-ext'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.externo::after',
                  property: 'content',
                  valueIncludes: '↗',
                },
                {
                  selector: '.externo::after',
                  property: 'color',
                  valueRegex: '(#0284c7|rgb\\(\\s*2[\\s,]+132[\\s,]+199\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u1-l3-ex3',
            title: 'Activar pseudoelemento olvidado y corregir :nth-child',
            prompt:
              'Sobre `<ol class="ranking"><li id="r1">Ana</li><li id="r2">Luis</li><li id="r3">Sol</li></ol>`, queremos que el **segundo** elemento (`#r2`) tenga fondo `rgb(254, 249, 195)` (`#fef9c3`) y que todos los `<li>` muestren un `::before` con `content: "• "`. Corrige la hoja rota.',
            hint: 'Cambia `3` por `2` y añade `content: "• ";` dentro de `.ranking li::before`.',
            initialCode: [
              '.ranking li:nth-child(3) {',
              '  background-color: #fef9c3;',
              '}',
              '',
              '.ranking li::before {',
              '  color: #ca8a04;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#r2').backgroundColor === 'rgb(254, 249, 195)'",
              "getComputedStyle('#r3').backgroundColor !== 'rgb(254, 249, 195)'",
              "getComputedStyle('#r1', '::before').content === '\"• \"'",
            ].join('\n'),
            previewHtml:
              '<ol class="ranking"><li id="r1">Ana</li><li id="r2">Luis</li><li id="r3">Sol</li></ol>',
            referenceSolution: [
              '.ranking li:nth-child(2) {',
              '  background-color: #fef9c3;',
              '}',
              '',
              '.ranking li::before {',
              '  content: "• ";',
              '  color: #ca8a04;',
              '}',
            ].join('\n'),
            mustContain: [':nth-child(2)', 'content:'],
            mustNotContain: [':nth-child(3)'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: ':nth-child(2)',
                  property: 'background-color',
                  valueRegex: '(#fef9c3|rgb\\(\\s*254[\\s,]+249[\\s,]+195\\s*\\))',
                },
                {
                  selector: '::before',
                  property: 'content',
                  valueIncludes: '•',
                },
              ],
            },
          },
          {
            id: 'css-u1-l3-ex4',
            title: 'Botón interactivo con foco accesible y tabla cebra impar',
            prompt:
              'Sobre `<div class="bloque"><button id="btn-ok" class="btn">Aceptar</button><ul class="datos"><li id="d1">A</li><li id="d2">B</li><li id="d3">C</li></ul></div>`, configura `.btn:hover` con `background-color: rgb(29, 78, 216)`, `.btn:focus-visible` con `outline: 3px solid rgb(59, 130, 246)`, y `.datos li:nth-child(odd)` con `background-color: rgb(248, 250, 252)`.',
            hint: 'Declara tres reglas separadas: `.btn:hover`, `.btn:focus-visible` y `.datos li:nth-child(odd)`.',
            initialCode: [
              '/* Reglas de hover y focus-visible para .btn */',
              '',
              '/* Cebra impar para .datos li */',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#d1').backgroundColor === 'rgb(248, 250, 252)'",
              "getComputedStyle('#d2').backgroundColor !== 'rgb(248, 250, 252)'",
              "getComputedStyle('#d3').backgroundColor === 'rgb(248, 250, 252)'",
              "ruleExists('.btn:hover', 'background-color') === true",
              "ruleExists('.btn:focus-visible', 'outline-width') === true",
            ].join('\n'),
            previewHtml:
              '<div class="bloque"><button id="btn-ok" class="btn">Aceptar</button><ul class="datos"><li id="d1">A</li><li id="d2">B</li><li id="d3">C</li></ul></div>',
            referenceSolution: [
              '.btn:hover {',
              '  background-color: rgb(29, 78, 216);',
              '}',
              '',
              '.btn:focus-visible {',
              '  outline: 3px solid rgb(59, 130, 246);',
              '}',
              '',
              '.datos li:nth-child(odd) {',
              '  background-color: rgb(248, 250, 252);',
              '}',
            ].join('\n'),
            mustContain: ['.btn:hover', '.btn:focus-visible', ':nth-child(odd)'],
            mustNotContain: ['outline: none'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.btn:hover',
                  property: 'background-color',
                  valueRegex: '(#1d4ed8|rgb\\(\\s*29[\\s,]+78[\\s,]+216\\s*\\))',
                },
                {
                  selector: '.btn:focus-visible',
                  property: 'outline',
                  valueRegex: '3px.*solid.*(#3b82f6|rgb\\(\\s*59[\\s,]+130[\\s,]+246\\s*\\))',
                },
                {
                  selector: ':nth-child(odd)',
                  property: 'background-color',
                  valueRegex: '(#f8fafc|rgb\\(\\s*248[\\s,]+250[\\s,]+252\\s*\\))',
                },
              ],
            },
          },
        ],
      },
    },
    {
      title: 'Cascada, herencia, especificidad y selectores modernos (!important, inherit, :where(), :is())',
      type: LessonType.EXERCISE_GUIDED,
      xpReward: 160,
      content: {
        context:
          'Cuando dos reglas compiten por estilizar el mismo botón o enlace, ganar la batalla a base de `!important` destruye el mantenimiento. Dominar la especificidad y `:where()` permite escribir bibliotecas base fáciles de personalizar sin peleas de selectores.',
        theory: [
          'Cuando múltiples declaraciones apuntan a la misma propiedad de un mismo elemento, el navegador aplica la **cascada** en este orden de prioridad:\n1. **Origen e importancia**: las declaraciones normales pierden frente a `!important` (que debe reservarse solo para utilidades críticas o accesibilidad excepcional).\n2. **Especificidad**: se representa como una tupla `(A, B, C)` comparada de izquierda a derecha: `A` cuenta `#id`; `B` cuenta `.clase`, `[atributo]` y `:pseudoclases`; `C` cuenta `tipo` y `::pseudoelementos`. Los combinadores (` `, `>`, `+`, `~`) y `*` aportan `(0, 0, 0)`.\n3. **Orden de aparición**: ante empate exacto de especificidad, gana la declaración escrita **más abajo** en el CSS.',
          'La **herencia** transmite ciertas propiedades tipográficas (`color`, `font-family`, `line-height`) de padres a hijos, pero no propiedades de caja (`border`, `padding`, `margin`, `background-color`). Puedes forzar la herencia con `propiedad: inherit;` o restaurar el comportamiento inicial con `initial` / `unset`.',
          'Los selectores funcionales modernos simplifican la escritura:\n- **`:is(h1, h2, .titulo)`**: toma la especificidad **más alta** de su lista de argumentos.\n- **`:where(h1, h2, .titulo)`**: tiene especificidad **exacta `(0, 0, 0)`**, ideal para estilos base fáciles de sobrescribir con una sola clase posterior.',
        ].join('\n\n'),
        comparison: [
          '- **Creer que 11 clases vencen a 1 ID**: `(0, 11, 0)` siempre pierde frente a `(1, 0, 0)` porque la columna `A` se compara primero.',
          '- **Esperar que `<button>` o `<input>` hereden `font-family` o `color` automáticamente**: los controles de formulario toman estilos propios del navegador hasta indicar `font: inherit; color: inherit;`.',
          '- **Confundir `:is()` con `:where()`**: aunque aceptan la misma lista de selectores, `:is(#cabecera, p)` eleva la especificidad de toda la regla a `(1, 0, 0)`, mientras `:where(#cabecera, p)` aporta `(0, 0, 0)`.',
        ].join('\n'),
        instructions:
          'Calcular con precisión el peso de especificidad (ID, Clase/Atributo/Pseudoclase, Tipo/Pseudoelemento), entender qué propiedades se heredan automáticamente y emplear `:where()` para reducir especificidad a cero o `:is()` para simplificar selectores compuestos.',
        initialCode: '/* Escribe CSS aquí */\n',
        expectedOutput: "getComputedStyle('#texto').color === 'rgb(37, 99, 235)'",
        previewHtml: '<section class="caja"><p id="texto" class="destacado">Contenido</p></section>',
        examples: [
          {
            id: 'css-u1-l4-example-1',
            title: 'Especificidad (0, 1, 0) venciendo a :where() (0, 0, 0)',
            explanation:
              '`:where(.caja p)` tiene especificidad cero, por lo que una sola clase `.destacado` la sobrescribe limpiamente.',
            code: [
              ':where(.caja p) {',
              '  color: rgb(100, 116, 139);',
              '}',
              '',
              '.destacado {',
              '  color: rgb(37, 99, 235);',
              '}',
            ].join('\n'),
            expectedOutput: "getComputedStyle('#texto').color === 'rgb(37, 99, 235)'",
            previewHtml: '<section class="caja"><p id="texto" class="destacado">Contenido</p></section>',
          },
          {
            id: 'css-u1-l4-example-2',
            title: 'Herencia explícita en botones con inherit',
            explanation:
              'Fuerza a los elementos `<button>` a adoptar el `color` y `font-size` del contenedor `.tema-azul`.',
            code: [
              '.tema-azul {',
              '  color: rgb(30, 58, 138);',
              '  font-size: 18px;',
              '}',
              '',
              'button {',
              '  color: inherit;',
              '  font-size: inherit;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#b-hereda').color === 'rgb(30, 58, 138)'",
              "getComputedStyle('#b-hereda').fontSize === '18px'",
            ].join('\n'),
            previewHtml: '<div class="tema-azul"><button id="b-hereda">Enviar</button></div>',
          },
        ],
        exercises: [
          {
            id: 'css-u1-l4-ex1',
            title: 'Resolver empate por orden de cascada sin !important',
            prompt:
              'Sobre `<p id="estado" class="alerta">Listo</p>`, ya existe una regla `.alerta { color: #b91c1c; }` al inicio. Añade debajo otra regla con la misma clase `.alerta` (sin usar `!important`) para que el color final sea `rgb(21, 128, 61)` (`#15803d`).',
            hint: 'Escribe una nueva regla `.alerta { color: #15803d; }` debajo de la primera.',
            initialCode: [
              '.alerta {',
              '  color: #b91c1c;',
              '}',
              '',
              '/* Sobrescribe .alerta por orden de cascada */',
            ].join('\n'),
            expectedOutput: "getComputedStyle('#estado').color === 'rgb(21, 128, 61)'",
            previewHtml: '<p id="estado" class="alerta">Listo</p>',
            referenceSolution: [
              '.alerta {',
              '  color: #b91c1c;',
              '}',
              '',
              '.alerta {',
              '  color: #15803d;',
              '}',
            ].join('\n'),
            mustContain: ['.alerta', '#15803d'],
            mustNotContain: ['!important', '#estado'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.alerta',
                  property: 'color',
                  valueRegex: '(#15803d|rgb\\(\\s*21[\\s,]+128[\\s,]+61\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u1-l4-ex2',
            title: 'Forzar herencia tipográfica en controles de formulario',
            prompt:
              'Sobre `<div class="contenedor" style="color: rgb(67, 56, 202); font-size: 20px;"><input id="campo" value="Dato"><button id="enviar">OK</button></div>`, haz que `input, button` hereden tanto `color` como `font-size` del contenedor.',
            hint: 'Declara `color: inherit;` y `font-size: inherit;` en la regla agrupada.',
            initialCode: ['input,', 'button {', '  /* Hereda color y font-size */', '}'].join('\n'),
            expectedOutput: [
              "getComputedStyle('#campo').color === 'rgb(67, 56, 202)'",
              "getComputedStyle('#campo').fontSize === '20px'",
              "getComputedStyle('#enviar').color === 'rgb(67, 56, 202)'",
              "getComputedStyle('#enviar').fontSize === '20px'",
            ].join('\n'),
            previewHtml:
              '<div class="contenedor" style="color: rgb(67, 56, 202); font-size: 20px;"><input id="campo" value="Dato"> <button id="enviar">OK</button></div>',
            referenceSolution: [
              'input,',
              'button {',
              '  color: inherit;',
              '  font-size: inherit;',
              '}',
            ].join('\n'),
            mustContain: ['inherit'],
            mustNotContain: ['rgb(', '20px'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: 'input',
                  property: 'color',
                  valueIncludes: 'inherit',
                },
                {
                  selector: 'button',
                  property: 'color',
                  valueIncludes: 'inherit',
                },
                {
                  selector: 'input',
                  property: 'font-size',
                  valueIncludes: 'inherit',
                },
                {
                  selector: 'button',
                  property: 'font-size',
                  valueIncludes: 'inherit',
                },
              ],
            },
          },
          {
            id: 'css-u1-l4-ex3',
            title: 'Reducir especificidad excesiva con :where()',
            prompt:
              'Sobre `<article id="doc"><p id="p-normal">Normal</p><p id="p-ok" class="verde">Éxito</p></article>`, la regla `#doc p` bloquea actualmente a `.verde` porque tiene un `#id`. Envuelve `#doc p` con `:where(...)` para que `#p-ok` tome el color `rgb(22, 163, 74)` (`#16a34a`) de `.verde` sin tocar `.verde`.',
            hint: 'Cambia el primer selector a `:where(#doc p)`.',
            initialCode: [
              '#doc p {',
              '  color: #475569;',
              '}',
              '',
              '.verde {',
              '  color: #16a34a;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('#p-normal').color === 'rgb(71, 85, 105)'",
              "getComputedStyle('#p-ok').color === 'rgb(22, 163, 74)'",
            ].join('\n'),
            previewHtml:
              '<article id="doc"><p id="p-normal">Normal</p><p id="p-ok" class="verde">Éxito</p></article>',
            referenceSolution: [
              ':where(#doc p) {',
              '  color: #475569;',
              '}',
              '',
              '.verde {',
              '  color: #16a34a;',
              '}',
            ].join('\n'),
            mustContain: [':where(#doc p)'],
            mustNotContain: ['!important'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: ':where(#doc p)',
                  property: 'color',
                  valueRegex: '(#475569|rgb\\(\\s*71[\\s,]+85[\\s,]+105\\s*\\))',
                },
                {
                  selector: '.verde',
                  property: 'color',
                  valueRegex: '(#16a34a|rgb\\(\\s*22[\\s,]+163[\\s,]+74\\s*\\))',
                },
              ],
            },
          },
          {
            id: 'css-u1-l4-ex4',
            title: 'Agrupación con :is() y limpieza de !important',
            prompt:
              'Sobre `<section class="guia"><h2>Uno</h2><h3>Dos</h3><h3 id="especial" class="acento">Tres</h3></section>`, agrupa los encabezados dentro de `.guia` usando `.guia :is(h2, h3)` con color `rgb(51, 65, 85)` (`#334155`), y garantiza que `.guia .acento` lo sobrescriba con `rgb(147, 51, 234)` (`#9333ea`) sin usar `!important`.',
            hint: 'Quita `!important`, usa `.guia :is(h2, h3)` en la primera regla y `.guia .acento` en la segunda.',
            initialCode: [
              '.guia h2,',
              '.guia h3 {',
              '  color: #334155 !important;',
              '}',
              '',
              '.acento {',
              '  color: #9333ea;',
              '}',
            ].join('\n'),
            expectedOutput: [
              "getComputedStyle('h2').color === 'rgb(51, 65, 85)'",
              "getComputedStyle('#especial').color === 'rgb(147, 51, 234)'",
            ].join('\n'),
            previewHtml:
              '<section class="guia"><h2>Uno</h2><h3>Dos</h3><h3 id="especial" class="acento">Tres</h3></section>',
            referenceSolution: [
              '.guia :is(h2, h3) {',
              '  color: #334155;',
              '}',
              '',
              '.guia .acento {',
              '  color: #9333ea;',
              '}',
            ].join('\n'),
            mustContain: ['.guia :is(h2, h3)', '.guia .acento'],
            mustNotContain: ['!important'],
            hiddenValidation: {
              cssChecks: [
                {
                  selector: '.guia :is(h2, h3)',
                  property: 'color',
                  valueRegex: '(#334155|rgb\\(\\s*51[\\s,]+65[\\s,]+85\\s*\\))',
                },
                {
                  selector: '.guia .acento',
                  property: 'color',
                  valueRegex: '(#9333ea|rgb\\(\\s*147[\\s,]+51[\\s,]+234\\s*\\))',
                },
              ],
            },
          },
        ],
      },
    },
  ],
  exam: {
    title: 'Examen de la Unidad 1: Fundamentos y cascada',
    description:
      'Evalúa tu dominio de selectores básicos, combinadores, atributos, pseudoclases, pseudoelementos, especificidad, herencia y :where()/:is().',
    passingScore: 70,
    xpReward: 200,
    theoryQuestions: [
      {
        id: 'css-u1-q1',
        prompt:
          '¿Qué ocurre si escribes `tarjeta { color: red; }` cuando tu HTML tiene `<div class="tarjeta">Hola</div>`?',
        options: [
          'Selecciona el `<div>` automáticamente por coincidencia de nombre.',
          'No aplica estilo alguno porque `tarjeta` sin punto busca una etiqueta `<tarjeta>`.',
          'Lanza una excepción fatal que detiene toda la página.',
          'Solo funciona si el `<div>` tiene también `id="tarjeta"`.',
        ],
        correctIndex: 1,
        explanation:
          'Los selectores de clase requieren obligatoriamente el prefijo `.` (`.tarjeta`); sin prefijo actúan como selectores de tipo HTML.',
      },
      {
        id: 'css-u1-q2',
        prompt:
          'Dada la regla `.menu > a { color: navy; }`, ¿cuál enlace queda coloreado en `<nav class="menu"><a id="a1">Inicio</a><div><a id="a2">Sub</a></div></nav>`?',
        options: [
          'Únicamente `#a1`, porque `>` exige que `.menu` sea su padre inmediato.',
          'Ambos `#a1` y `#a2`.',
          'Únicamente `#a2`, por estar anidado en `<div>`.',
          'Ninguno, porque `>` solo funciona entre hermanos.',
        ],
        correctIndex: 0,
        explanation:
          'El combinador hijo directo `>` evalúa solo un nivel hacia abajo en el árbol DOM; `#a2` es nieto de `.menu`, no hijo directo.',
      },
      {
        id: 'css-u1-q3',
        prompt:
          '¿Por qué un bloque `.etiqueta::after { color: green; }` sin ninguna otra propiedad no muestra contenido visible?',
        options: [
          'Porque `::after` exige siempre `display: block`.',
          'Porque `::after` solo funciona en etiquetas `<a>`.',
          'Porque falta la propiedad `content` (por ejemplo `content: " ✔";` o `content: "";`).',
          'Porque debe escribirse con un solo dos puntos (`:after`).',
        ],
        correctIndex: 2,
        explanation:
          'Sin la declaración `content`, el navegador no genera la caja virtual de `::before` o `::after`.',
      },
      {
        id: 'css-u1-q4',
        prompt: '¿Cuál de los siguientes selectores posee la mayor especificidad `(A, B, C)`?',
        options: [
          'nav ul li a.activo',
          '.nav .lista .item .link.activo',
          ':where(#cabecera) .link',
          '#cabecera a',
        ],
        correctIndex: 3,
        explanation:
          '`#cabecera a` tiene `(1, 0, 1)`; su columna de ID (`1`) supera a cualquier cantidad de clases `(0, 5, 0)` y `:where(#cabecera)` aporta `(0, 0, 0)`.',
      },
      {
        id: 'css-u1-q5',
        prompt: '¿Qué ventaja principal aporta `:focus-visible` frente a `:focus` en botones interactivos?',
        options: [
          'Oculta el contorno de foco incluso para usuarios de teclado.',
          'Muestra el indicador visual cuando el usuario navega con teclado o lector de pantalla, evitando resaltados innecesarios tras un clic con ratón.',
          'Reemplaza por completo a `:hover`.',
          'Aumenta automáticamente el contraste de texto.',
        ],
        correctIndex: 1,
        explanation:
          '`:focus-visible` aplica la heurística de accesibilidad del navegador para exhibir el anillo de foco en navegación por teclado sin molestar en interacciones de puntero.',
      },
      {
        id: 'css-u1-q6',
        prompt:
          'Si defines `font-family: Georgia, serif; color: #1e293b;` en `body`, ¿qué palabra clave debes usar en `button` para que adopte exactamente la misma tipografía y color del contexto padre?',
        options: ['auto', 'none', 'initial', 'inherit'],
        correctIndex: 3,
        explanation:
          'Los controles de formulario tienen estilos de agente de usuario propios; `inherit` fuerza que tomen el valor computado de su ancestro.',
      },
    ],
    practicalTasks: [
      {
        id: 'css-u1-p1',
        title: 'Tarjeta con selector de atributo y hermano adyacente',
        prompt:
          'Sobre `<section class="card"><h3 data-estado="nuevo">Alerta</h3><p id="desc">Texto</p><p id="extra">Nota</p></section>`, estiliza `.card h3[data-estado="nuevo"]` con `color: rgb(22, 101, 52)` y únicamente el primer párrafo adyacente (`h3 + p`) con `font-weight: 700`.',
        hint: 'Usa `.card h3[data-estado="nuevo"]` y `h3 + p`.',
        initialCode: '/* Completa los selectores de atributo y hermano adyacente */\n',
        expectedOutput: [
          "getComputedStyle('h3').color === 'rgb(22, 101, 52)'",
          "getComputedStyle('#desc').fontWeight === '700'",
          "getComputedStyle('#extra').fontWeight === '400'",
        ].join('\n'),
        previewHtml:
          '<section class="card"><h3 data-estado="nuevo">Alerta</h3><p id="desc">Texto</p><p id="extra">Nota</p></section>',
        referenceSolution: [
          '.card h3[data-estado="nuevo"] {',
          '  color: rgb(22, 101, 52);',
          '}',
          '',
          'h3 + p {',
          '  font-weight: 700;',
          '}',
        ].join('\n'),
        mustContain: ['[data-estado=', 'h3 + p'],
        mustNotContain: ['#desc', '#extra'],
        hiddenValidation: {
          cssChecks: [
            {
              selector: 'h3[data-estado=',
              property: 'color',
              valueRegex: '(#166534|rgb\\(\\s*22[\\s,]+101[\\s,]+52\\s*\\))',
            },
            {
              selector: 'h3 + p',
              property: 'font-weight',
              valueRegex: '(700|bold)',
            },
          ],
        },
      },
      {
        id: 'css-u1-p2',
        title: 'Lista numerada con :nth-child y marcador ::before',
        prompt:
          'Sobre `<ul class="logs"><li id="l1">Uno</li><li id="l2">Dos</li><li id="l3">Tres</li><li id="l4">Cuatro</li></ul>`, agrega a todos los `.logs li::before` el prefijo `content: "> "` y aplica `background-color: rgb(224, 242, 254)` únicamente a los elementos pares (`.logs li:nth-child(even)`).',
        hint: 'Usa `.logs li::before` y `.logs li:nth-child(even)`.',
        initialCode: '/* Prefijo ::before y fondo par */\n',
        expectedOutput: [
          "getComputedStyle('#l1', '::before').content === '\"> \"'",
          "getComputedStyle('#l2').backgroundColor === 'rgb(224, 242, 254)'",
          "getComputedStyle('#l3').backgroundColor !== 'rgb(224, 242, 254)'",
          "getComputedStyle('#l4').backgroundColor === 'rgb(224, 242, 254)'",
        ].join('\n'),
        previewHtml:
          '<ul class="logs"><li id="l1">Uno</li><li id="l2">Dos</li><li id="l3">Tres</li><li id="l4">Cuatro</li></ul>',
        referenceSolution: [
          '.logs li::before {',
          '  content: "> ";',
          '}',
          '',
          '.logs li:nth-child(even) {',
          '  background-color: rgb(224, 242, 254);',
          '}',
        ].join('\n'),
        mustContain: ['::before', 'content:', ':nth-child(even)'],
        mustNotContain: ['#l2', '#l4'],
        hiddenValidation: {
          cssChecks: [
            {
              selector: '::before',
              property: 'content',
              valueIncludes: '>',
            },
            {
              selector: ':nth-child(even)',
              property: 'background-color',
              valueRegex: '(#e0f2fe|rgb\\(\\s*224[\\s,]+242[\\s,]+254\\s*\\))',
            },
          ],
        },
      },
      {
        id: 'css-u1-p3',
        title: 'Cascada limpia con :where() y herencia',
        prompt:
          'Sobre `<div id="app" style="color: rgb(15, 23, 42);"><div class="bloque"><p id="p-base">Base</p><p id="p-aviso" class="aviso">Aviso</p><button id="btn-app">Enviar</button></div></div>`, usa `:where(#app .bloque p)` con `color: rgb(71, 85, 105)`, sobrescribe con `.aviso` en `color: rgb(194, 65, 12)` y haz que `button` herede el color de `#app` con `inherit`.',
        hint: 'Escribe `:where(#app .bloque p)`, `.aviso { color: #c2410c; }` y `button { color: inherit; }`.',
        initialCode: '/* Regla base con :where(), clase .aviso y herencia en button */\n',
        expectedOutput: [
          "getComputedStyle('#p-base').color === 'rgb(71, 85, 105)'",
          "getComputedStyle('#p-aviso').color === 'rgb(194, 65, 12)'",
          "getComputedStyle('#btn-app').color === 'rgb(15, 23, 42)'",
        ].join('\n'),
        previewHtml:
          '<div id="app" style="color: rgb(15, 23, 42);"><div class="bloque"><p id="p-base">Base</p><p id="p-aviso" class="aviso">Aviso</p><button id="btn-app">Enviar</button></div></div>',
        referenceSolution: [
          ':where(#app .bloque p) {',
          '  color: rgb(71, 85, 105);',
          '}',
          '',
          '.aviso {',
          '  color: rgb(194, 65, 12);',
          '}',
          '',
          'button {',
          '  color: inherit;',
          '}',
        ].join('\n'),
        mustContain: [':where(', '.aviso', 'inherit'],
        mustNotContain: ['!important'],
        hiddenValidation: {
          cssChecks: [
            {
              selector: ':where(#app .bloque p)',
              property: 'color',
              valueRegex: '(#475569|rgb\\(\\s*71[\\s,]+85[\\s,]+105\\s*\\))',
            },
            {
              selector: '.aviso',
              property: 'color',
              valueRegex: '(#c2410c|rgb\\(\\s*194[\\s,]+65[\\s,]+12\\s*\\))',
            },
            {
              selector: 'button',
              property: 'color',
              valueIncludes: 'inherit',
            },
          ],
        },
      },
    ],
  },
};
