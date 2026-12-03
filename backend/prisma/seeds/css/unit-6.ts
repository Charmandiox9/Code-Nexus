import type { SectionSeed } from '../types';

export const unit6 = {
  "concept": {
    "slug": "posicionamiento-responsive-y-movimiento",
    "title": "Posicionamiento, responsive y movimiento",
    "description": "Unidad 6: Posicionamiento, responsive y movimiento.",
    "orderIndex": 6
  },
  "lessons": [
    {
      "title": "Esquemas de posicionamiento y apilamiento (relative, absolute, fixed, sticky, inset, z-index y stacking context)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 220,
      "content": {
        "context": "Colocar una insignia de notificación en la esquina de un botón, mantener una barra superior pegada mientras el usuario lee una tabla larga o depurar por qué un menú desplegable con z-index: 9999 queda atrapado detrás de una tarjeta vecina exige entender exactamente los esquemas de posicionamiento y contextos de apilamiento.",
        "theory": "Todo elemento comienza con position: static (ignora top, right, bottom, left, inset y z-index). Al cambiar position, cambian dos cosas: su relación con el flujo y su punto de referencia: - relative: permanece en el flujo normal conservando su espacio original, pero puede desplazarse visualmente respecto a sí mismo y —sobre todo— sirve como ancla para hijos absolute. - absolute: sale completamente del flujo (no ocupa espacio) y se posiciona respecto al ancestro posicionado más cercano (position distinto de static), o respecto al documento inicial si no hay ninguno. - fixed: sale del flujo y se fija respecto al viewport (pantalla visible), salvo si un ancestro crea un bloque contenedor nuevo (como transform o filter). - sticky: se comporta como relative dentro del flujo hasta alcanzar un umbral (top: 0;), momento en el que queda pegado mientras su contenedor padre siga visible en pantalla. El shorthand inset: 0; equivale a top: 0; right: 0; bottom: 0; left: 0; (ideal para superposiciones completas). Finalmente, z-index solo ordena hermanos dentro del mismo contexto de apilamiento. Un nuevo stacking context nace cuando un elemento tiene, por ejemplo, position: relative/absolute con z-index numérico (no auto), opacity < 1, transform distinto de none, o isolation: isolate. Un hijo con z-index: 9999 jamás puede saltar por encima de un contexto hermano superior al de su propio padre.",
        "comparison": "- Olvidar position: relative en el contenedor padre de un elemento absolute: el hijo salta hasta <body> y la insignia termina en la esquina de toda la página en vez de la tarjeta. - Aplicar overflow: hidden en un ancestro de position: sticky: overflow: hidden desactiva el comportamiento pegajoso de sticky respecto al desplazamiento externo; usa overflow-x: clip si necesitas recortar sin romper sticky. - Pelear con z-index: 99999 sin revisar los padres: si el padre tiene z-index: 1 y la barra vecina tiene z-index: 2, ningún hijo del primer padre superará a la barra.",
        "instructions": "Distinguir cómo interactúan con el flujo del documento relative, absolute, fixed y sticky, posicionar mediante la propiedad lógica/resumida inset y resolver superposiciones comprendiendo cómo se forman los contextos de apilamiento (stacking contexts) con z-index.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<div id=\"card\" class=\"tarjeta\" style=\"width: 200px; height: 120px;\"><span id=\"badge\" class=\"badge\">Nuevo</span><div id=\"velo\" class=\"overlay\"></div></div>",
        "examples": [
          {
            "id": "css-u6-l1-example-1",
            "title": "Insignia anclada con relative + absolute e inset",
            "explanation": "HTML de laboratorio: <div id=\"card\" class=\"tarjeta\" style=\"width: 200px; height: 120px;\"><span id=\"badge\" class=\"badge\">Nuevo</span><div id=\"velo\" class=\"overlay\"></div></div>",
            "code": ".tarjeta {\n  position: relative;\n}\n\n.badge {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  z-index: 2;\n}\n\n.overlay {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n}",
            "expectedOutput": "getComputedStyle('#card').position === 'relative'\ngetComputedStyle('#badge').position === 'absolute'\ngetBoundingClientRect('#badge').top === 10\ngetBoundingClientRect('#badge').right === 190\ngetBoundingClientRect('#velo').width === 200\ngetBoundingClientRect('#velo').height === 120",
            "previewHtml": "<div id=\"card\" class=\"tarjeta\" style=\"width: 200px; height: 120px;\"><span id=\"badge\" class=\"badge\">Nuevo</span><div id=\"velo\" class=\"overlay\"></div></div>"
          },
          {
            "id": "css-u6-l1-example-2",
            "title": "Cabecera sticky y contexto aislado con isolation: isolate",
            "explanation": "HTML de laboratorio: <section id=\"sec\" class=\"seccion\"><h2 id=\"tit\" class=\"fijo\">Índice</h2><p>Contenido</p></section>",
            "code": ".seccion {\n  isolation: isolate;\n}\n\n.fijo {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}",
            "expectedOutput": "getComputedStyle('#sec').isolation === 'isolate'\ngetComputedStyle('#tit').position === 'sticky'\ngetComputedStyle('#tit').top === '0px'\ngetComputedStyle('#tit').zIndex === '10'",
            "previewHtml": "<section id=\"sec\" class=\"seccion\"><h2 id=\"tit\" class=\"fijo\">Índice</h2><p>Contenido</p></section>"
          }
        ],
        "exercises": [
          {
            "id": "css-u6-l1-ex1",
            "title": "Anclar insignia en la esquina superior derecha de un botón",
            "prompt": "Sobre <div id=\"btn\" class=\"boton-wrap\" style=\"width: 160px; height: 50px;\">Mensajes<span id=\"dot\" class=\"contador\" style=\"width: 20px; height: 20px;\">3</span></div>, haz .boton-wrap position: relative y posiciona .contador de forma absoluta a top: 4px y right: 4px.",
            "hint": "Declara position: relative; en .boton-wrap y position: absolute; top: 4px; right: 4px; en .contador.",
            "initialCode": ".boton-wrap {\n  /* Ancestro posicionado */\n}\n\n.contador {\n  /* Posición absoluta en esquina superior derecha */\n}",
            "expectedOutput": "getComputedStyle('#btn').position === 'relative'\ngetComputedStyle('#dot').position === 'absolute'\ngetBoundingClientRect('#dot').top === 4\ngetBoundingClientRect('#dot').right === 156",
            "previewHtml": "<div id=\"btn\" class=\"boton-wrap\" style=\"width: 160px; height: 50px;\">Mensajes<span id=\"dot\" class=\"contador\" style=\"width: 20px; height: 20px;\">3</span></div>",
            "referenceSolution": "#btn { position: relative; }\n#dot { position: absolute; }",
            "mustContain": [
              "position:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#btn",
                  "property": "position",
                  "valueIncludes": "relative"
                },
                {
                  "selector": "#dot",
                  "property": "position",
                  "valueIncludes": "absolute"
                }
              ]
            }
          },
          {
            "id": "css-u6-l1-ex2",
            "title": "Cobertura completa con inset y encabezado sticky",
            "prompt": "Sobre <section id=\"marco\" style=\"position: relative; width: 300px; height: 200px;\"><header id=\"cab\" class=\"barra-sticky\">Barra</header><div id=\"capa\" class=\"velo\"></div></section>, configura .barra-sticky con position: sticky; top: 0; z-index: 5; y .velo con position: absolute; inset: 10px;.",
            "hint": "Usa literalmente inset: 10px; en .velo.",
            "initialCode": ".barra-sticky { /* sticky en top 0 con z-index 5 */ }\n.velo { /* absolute con inset 10px */ }",
            "expectedOutput": "getComputedStyle('#cab').position === 'sticky'\ngetComputedStyle('#cab').top === '0px'\ngetComputedStyle('#cab').zIndex === '5'\ngetBoundingClientRect('#capa').width === 280\ngetBoundingClientRect('#capa').height === 180",
            "previewHtml": "<section id=\"marco\" style=\"position: relative; width: 300px; height: 200px;\"><header id=\"cab\" class=\"barra-sticky\">Barra</header><div id=\"capa\" class=\"velo\"></div></section>",
            "referenceSolution": "#cab { position: sticky; top: 0px; z-index: 5; }",
            "mustContain": [
              "position:",
              "top:",
              "z-index:"
            ],
            "mustNotContain": [
              "top: 10px",
              "left: 10px"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#cab",
                  "property": "position",
                  "valueIncludes": "sticky"
                },
                {
                  "selector": "#cab",
                  "property": "top",
                  "valueIncludes": "0px"
                },
                {
                  "selector": "#cab",
                  "property": "z-index",
                  "valueIncludes": "5"
                }
              ]
            }
          },
          {
            "id": "css-u6-l1-ex3",
            "title": "Liberar un menú atrapado en un contexto de apilamiento inferior",
            "prompt": "Sobre <div class=\"escena\"><header id=\"topbar\" class=\"topbar\">Menu<div id=\"dropdown\" class=\"dropdown\">Opciones</div></header><main id=\"contenido\" class=\"contenido\">Contenido</main></div>, .topbar tiene z-index: 1 y .contenido tiene z-index: 10, por lo que .dropdown (aun con z-index: 999) queda debajo de .contenido. Eleva el contexto de .topbar a z-index: 20 para que .dropdown quede por encima de .contenido.",
            "hint": "Cambia z-index: 1; en .topbar por z-index: 20;.",
            "initialCode": ".topbar {\n  position: relative;\n  z-index: 1;\n}\n\n.dropdown {\n  position: absolute;\n  top: 20px;\n  left: 0;\n  z-index: 999;\n}\n\n.contenido {\n  position: relative;\n  z-index: 10;\n}",
            "expectedOutput": "Number(getComputedStyle('#topbar').zIndex) > Number(getComputedStyle('#contenido').zIndex)\ngetComputedStyle('#topbar').zIndex === '20'",
            "previewHtml": "<div class=\"escena\"><header id=\"topbar\" class=\"topbar\">Menu<div id=\"dropdown\" class=\"dropdown\">Opciones</div></header><main id=\"contenido\" class=\"contenido\">Contenido</main></div>",
            "referenceSolution": "#topbar { z-index: 20; }",
            "mustContain": [
              "z-index:"
            ],
            "mustNotContain": [
              "!important"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#topbar",
                  "property": "z-index",
                  "valueIncludes": "20"
                }
              ]
            }
          },
          {
            "id": "css-u6-l1-ex4",
            "title": "Barra fija accesible y tarjeta aislada con capas ordenadas",
            "prompt": "Sobre <button id=\"fab\" class=\"ayuda-fija\">?</button><article id=\"card\" class=\"tarjeta-capa\" style=\"width: 240px; height: 140px;\"><div id=\"fondo-capa\" class=\"fondo\"></div><h3 id=\"titulo-capa\" class=\"primer-plano\">Título</h3></article>, fija .ayuda-fija al viewport en bottom: 16px; right: 16px; z-index: 50; (position: fixed), aísla .tarjeta-capa con position: relative; isolation: isolate;, estira .fondo con position: absolute; inset: 0; z-index: 1; y coloca .primer-plano con position: relative; z-index: 2;.",
            "hint": "isolation: isolate; crea un nuevo contexto de apilamiento limpio sin necesitar un z-index artificial en .tarjeta-capa.",
            "initialCode": ".ayuda-fija { /* fixed bottom 16px, right 16px, z-index 50 */ }\n.tarjeta-capa { /* relative e isolation: isolate */ }\n.fondo { /* absolute, inset 0, z-index 1 */ }\n.primer-plano { /* relative, z-index 2 */ }",
            "expectedOutput": "getComputedStyle('#fab').position === 'fixed'\ngetComputedStyle('#fab').bottom === '16px'\ngetComputedStyle('#card').isolation === 'isolate'\ngetBoundingClientRect('#fondo-capa').width === 240\nNumber(getComputedStyle('#titulo-capa').zIndex) > Number(getComputedStyle('#fondo-capa').zIndex)",
            "previewHtml": "<button id=\"fab\" class=\"ayuda-fija\">?</button><article id=\"card\" class=\"tarjeta-capa\" style=\"width: 240px; height: 140px;\"><div id=\"fondo-capa\" class=\"fondo\"></div><h3 id=\"titulo-capa\" class=\"primer-plano\">Título</h3></article>",
            "referenceSolution": "#fab { position: fixed; bottom: 16px; }\n#card { isolation: isolate; }",
            "mustContain": [
              "position:",
              "bottom:",
              "isolation:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#fab",
                  "property": "position",
                  "valueIncludes": "fixed"
                },
                {
                  "selector": "#fab",
                  "property": "bottom",
                  "valueIncludes": "16px"
                },
                {
                  "selector": "#card",
                  "property": "isolation",
                  "valueIncludes": "isolate"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Diseño adaptable con Media Queries y Container Queries (@media, mobile-first, container-type: inline-size, @container)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 240,
      "content": {
        "context": "Una tarjeta de producto puede vivir tanto en el área principal ancha (800px) como dentro de una barra lateral estrecha (280px) en la misma pantalla de escritorio. Una Media Query de pantalla no distingue esa diferencia local, pero una Container Query sí permite que la tarjeta cambie de vertical a horizontal según el hueco real donde se inserta.",
        "theory": "El diseño adaptable moderno combina dos niveles de consulta: 1. Media Queries mobile-first (@media): se escriben primero los estilos base para pantallas pequeñas (una columna, espaciado compacto) y luego se añaden mejoras progresivas con min-width (o sintaxis de rango moderna @media (width >= 48rem)): css .layout { display: grid; gap: 16px; } @media (min-width: 768px) { .layout { grid-template-columns: 240px 1fr; } } 2. Container Queries (@container): permiten consultar el tamaño de un elemento ancestro contenedor, no de toda la ventana: - Paso 1: convertir al ancestro en contenedor de consulta mediante container-type: inline-size; (y opcionalmente container-name: tarjeta;). - Paso 2: consultar su ancho interno desde los hijos con @container (min-width: 420px) { ... } (o @container tarjeta (width >= 420px)).",
        "comparison": "- Olvidar container-type: inline-size en el padre: sin declarar container-type en un ancestro, las reglas @container nunca coinciden porque ningún elemento está registrado como contenedor medible. - Aplicar container-type: size innecesariamente: size exige medir también la altura del contenedor y suele colapsar la altura automática a 0px; usa siempre inline-size salvo casos especiales de altura fija. - Estilizar el propio contenedor dentro de su @container: una regla @container solo puede estilizar a los descendientes del contenedor, nunca al propio elemento que declara container-type (para evitar bucles infinitos).",
        "instructions": "Estructurar hojas de estilo con enfoque mobile-first usando @media (min-width: ...) para adaptar la página al viewport, y crear componentes verdaderamente modulares que reaccionan al ancho de su propio contenedor padre mediante container-type: inline-size y @container.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<div class=\"slot-estrecho\" style=\"width: 260px;\"><article id=\"card-s\" class=\"ficha\"><div>Img</div><div>Txt</div></article></div><div class=\"slot-ancho\" style=\"width: 480px;\"><article id=\"card-w\" class=\"ficha\"><div>Img</div><div>Txt</div></article></div>",
        "examples": [
          {
            "id": "css-u6-l2-example-2",
            "title": "Tarjeta modular con container-type: inline-size y @container",
            "explanation": "HTML de laboratorio: <div class=\"slot-estrecho\" style=\"width: 260px;\"><article id=\"card-s\" class=\"ficha\"><div>Img</div><div>Txt</div></article></div><div class=\"slot-ancho\" style=\"width: 480px;\"><article id=\"card-w\" class=\"ficha\"><div>Img</div><div>Txt</div></article></div>",
            "code": ".slot-estrecho,\n.slot-ancho {\n  container-type: inline-size;\n}\n\n.ficha {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n@container (min-width: 380px) {\n  .ficha {\n    flex-direction: row;\n    align-items: center;\n  }\n}",
            "expectedOutput": "getComputedStyle('#card-s').flexDirection === 'column'\ngetComputedStyle('#card-w').flexDirection === 'row'",
            "previewHtml": "<div class=\"slot-estrecho\" style=\"width: 260px;\"><article id=\"card-s\" class=\"ficha\"><div>Img</div><div>Txt</div></article></div><div class=\"slot-ancho\" style=\"width: 480px;\"><article id=\"card-w\" class=\"ficha\"><div>Img</div><div>Txt</div></article></div>"
          },
          {
            "id": "css-u6-l02-example-2",
            "title": "Ejemplo aplicado 2",
            "explanation": "Prueba un patrón pequeño y observa su representación en el navegador.",
            "code": ".preview-card { color: #1f2937; border-radius: 12px; padding: 1rem; }",
            "expectedOutput": "Resultado visible en la vista previa.",
            "previewHtml": "<main><article class=\"preview-card\"><h1>Tarjeta</h1><p>Resumen del ejemplo.</p></article></main>"
          }
        ],
        "exercises": [
          {
            "id": "css-u6-l2-ex2",
            "title": "Componente adaptable por contenedor con @container",
            "prompt": "Sobre <div id=\"caja-p\" class=\"marco\" style=\"width: 240px;\"><div id=\"item-p\" class=\"widget\">P</div></div><div id=\"caja-g\" class=\"marco\" style=\"width: 440px;\"><div id=\"item-g\" class=\"widget\">G</div></div>, registra .marco con container-type: inline-size;, define .widget con padding: 12px; y background-color: rgb(226, 232, 240), y dentro de @container (min-width: 360px) cambia .widget a padding: 24px; y background-color: rgb(191, 219, 254).",
            "hint": ".marco es el contenedor consultado y .widget el descendiente estilizado.",
            "initialCode": ".marco { /* container-type */ }\n.widget { /* base 12px y gris */ }\n/* @container (min-width: 360px) */",
            "expectedOutput": "getComputedStyle('#item-p').paddingTop === '12px'\ngetComputedStyle('#item-p').backgroundColor === 'rgb(226, 232, 240)'\ngetComputedStyle('#item-g').paddingTop === '24px'\ngetComputedStyle('#item-g').backgroundColor === 'rgb(191, 219, 254)'",
            "previewHtml": "<div id=\"caja-p\" class=\"marco\" style=\"width: 240px;\"><div id=\"item-p\" class=\"widget\">P</div></div><div id=\"caja-g\" class=\"marco\" style=\"width: 440px;\"><div id=\"item-g\" class=\"widget\">G</div></div>",
            "referenceSolution": "#item-p { padding-top: 12px; background-color: rgb(226, 232, 240); }\n#item-g { padding-top: 24px; background-color: rgb(191, 219, 254); }",
            "mustContain": [
              "padding-top:",
              "background-color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#item-p",
                  "property": "padding-top",
                  "valueIncludes": "12px"
                },
                {
                  "selector": "#item-p",
                  "property": "background-color",
                  "valueIncludes": "rgb(226, 232, 240)"
                },
                {
                  "selector": "#item-g",
                  "property": "padding-top",
                  "valueIncludes": "24px"
                },
                {
                  "selector": "#item-g",
                  "property": "background-color",
                  "valueIncludes": "rgb(191, 219, 254)"
                }
              ]
            }
          },
          {
            "id": "css-u6-l2-ex3",
            "title": "Reparar @container inactivo por container-type: size y selector directo",
            "prompt": "Sobre <div class=\"envoltura\" style=\"width: 450px;\"><article id=\"art\" class=\"nota\"><span>A</span><span>B</span></article></div>, el código actual aplicó container-type: size directamente sobre .nota e intentó consultarse a sí mismo (@container no puede estilizar al propio contenedor ni size deja altura fluida). Mueve container-type: inline-size; a .envoltura, deja .nota en display: flex; flex-direction: column; y cámbialo a flex-direction: row dentro de @container (min-width: 400px).",
            "hint": "El elemento con container-type: inline-size debe ser .envoltura, no .nota.",
            "initialCode": ".nota {\n  container-type: size;\n  display: flex;\n  flex-direction: column;\n}\n\n@container (min-width: 400px) {\n  .nota {\n    flex-direction: row;\n  }\n}",
            "expectedOutput": "getComputedStyle('#art').flexDirection === 'row'\ngetBoundingClientRect('#art').height > 0",
            "previewHtml": "<div class=\"envoltura\" style=\"width: 450px;\"><article id=\"art\" class=\"nota\"><span>A</span><span>B</span></article></div>",
            "referenceSolution": "#art { flex-direction: row; }",
            "mustContain": [
              "flex-direction:"
            ],
            "mustNotContain": [
              "container-type: size"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#art",
                  "property": "flex-direction",
                  "valueIncludes": "row"
                }
              ]
            }
          },
          {
            "id": "css-u6-l2-ex4",
            "title": "Sistema dual: retícula @media + tarjetas @container nombrado",
            "prompt": "Sobre <main id=\"pagina\" class=\"rejilla\" style=\"width: 900px;\"><div class=\"slot\"><article id=\"c1\" class=\"card-mod\"><span>1</span><span>2</span></article></div><div class=\"slot\"><article id=\"c2\" class=\"card-mod\"><span>1</span><span>2</span></article></div></main>, en viewport 1024px configura .rejilla en display: grid; grid-template-columns: 1fr; gap: 20px; y en @media (min-width: 768px) pasa a 300px 1fr. Registra .slot con container-type: inline-size; container-name: slot; y haz que @container slot (min-width: 400px) cambie .card-mod de flex-direction: column a flex-direction: row.",
            "hint": "Recuerda definir display: flex; flex-direction: column; como base en .card-mod.",
            "initialCode": ".rejilla { /* base 1fr + @media 768px a 300px 1fr */ }\n.slot { /* container-type y container-name: slot */ }\n.card-mod { /* flex column base */ }\n/* @container slot (min-width: 400px) */",
            "expectedOutput": "getComputedStyle('#c1').flexDirection === 'column'\ngetComputedStyle('#c2').flexDirection === 'row'\nmediaRuleExists('(min-width: 768px)') === true",
            "previewHtml": "<main id=\"pagina\" class=\"rejilla\" style=\"width: 900px;\"><div class=\"slot\"><article id=\"c1\" class=\"card-mod\"><span>1</span><span>2</span></article></div><div class=\"slot\"><article id=\"c2\" class=\"card-mod\"><span>1</span><span>2</span></article></div></main>",
            "referenceSolution": "#c1 { flex-direction: column; }\n#c2 { flex-direction: row; }",
            "mustContain": [
              "flex-direction:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#c1",
                  "property": "flex-direction",
                  "valueIncludes": "column"
                },
                {
                  "selector": "#c2",
                  "property": "flex-direction",
                  "valueIncludes": "row"
                }
              ]
            }
          },
          {
            "id": "css-u6-l02-ex4",
            "title": "Práctica guiada 4",
            "prompt": "Aplica el concepto de la lección al fragmento del laboratorio.",
            "hint": "Usa la estructura o selector que acabas de estudiar.",
            "initialCode": "/* Completa la regla */",
            "expectedOutput": "El ejercicio cumple las comprobaciones del laboratorio.",
            "previewHtml": "<main><article class=\"preview-card\"><h1>Vista previa</h1><p>Contenido del laboratorio.</p></article></main>",
            "referenceSolution": ".preview-card { display:grid; grid-template-columns:1fr; gap:1rem } @media (min-width: 768px) { .preview-card { grid-template-columns:1fr 1fr } }",
            "mustContain": [
              "display:",
              "grid-template-columns:",
              "gap:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".preview-card",
                  "property": "display",
                  "valueIncludes": "grid"
                },
                {
                  "selector": ".preview-card",
                  "property": "grid-template-columns",
                  "valueIncludes": "1fr"
                },
                {
                  "selector": ".preview-card",
                  "property": "gap",
                  "valueIncludes": "1rem"
                },
                {
                  "selector": ".preview-card",
                  "property": "grid-template-columns",
                  "valueIncludes": "1fr 1fr",
                  "media": "(min-width:768px)"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Transiciones suaves y transformaciones 2D (transition, cubic-bezier, transform: translate/scale/rotate, propiedades componibles)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 240,
      "content": {
        "context": "Un botón que cambia de golpe al pasar el cursor se siente rígido; pero animar width, top o margin obliga al navegador a recalcular toda la página cuadro a cuadro causando tirones. Aprender a transicionar transform y opacity con curvas cubic-bezier produce microinteracciones fluidas a 60+ fps.",
        "theory": "Una transición CSS interpola suavemente entre el valor inicial y el nuevo valor de una propiedad cuando cambia el estado (:hover, :focus-visible, clase activa). Se declara en la regla base del elemento (no solo en :hover, para que también suavice la salida): transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out; El rendimiento de las animaciones depende del pipeline de renderizado: - Costosas (Layout / Paint): animar width, height, top, left, margin o padding dispara recálculo geométrico de toda la página. - Componibles (Composite-only): transform (translate(x, y), scale(1.05), rotate(45deg)) y opacity operan directamente en GPU sin alterar el flujo ni empujar vecinos. Además, CSS moderno permite declarar transformaciones como propiedades individuales independientes (translate: 0 -4px;, scale: 1.03;, rotate: 6deg;) que no se sobrescriben entre sí al heredar o combinar estados.",
        "comparison": "- Usar transition: all 0.3s: anima accidentalmente propiedades no deseadas (como width o cambios de tema) y penaliza rendimiento; enumera siempre las propiedades concretas (transform, background-color, opacity). - Colocar transition únicamente dentro de :hover: el elemento entra suave pero vuelve bruscamente al quitar el cursor; la propiedad transition va en el selector base. - Sobrescribir transform entero al combinar estados: si .card tiene transform: rotate(2deg) y .card:hover escribe transform: scale(1.05), pierde la rotación; con propiedades individuales (rotate y scale) se componen limpiamente.",
        "instructions": "Interpolar cambios de estado de forma fluida mediante transition (property, duration, timing-function, delay), aplicar transformaciones geométricas 2D (translate, scale, rotate) o propiedades individuales modernas sin provocar recalculos de layout, y optimizar el rendimiento animando solo propiedades componibles.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<button id=\"btn\" class=\"cta-mov\">Enviar</button>",
        "examples": [
          {
            "id": "css-u6-l3-example-1",
            "title": "Transición específica con cubic-bezier y transform",
            "explanation": "HTML de laboratorio: <button id=\"btn\" class=\"cta-mov\">Enviar</button>",
            "code": ".cta-mov {\n  transition-property: transform, background-color;\n  transition-duration: 200ms;\n  transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.cta-mov:hover {\n  transform: translateY(-3px) scale(1.02);\n}",
            "expectedOutput": "getComputedStyle('#btn').transitionProperty === 'transform, background-color'\ngetComputedStyle('#btn').transitionDuration === '0.2s'\nruleExists('.cta-mov:hover', 'transform') === true",
            "previewHtml": "<button id=\"btn\" class=\"cta-mov\">Enviar</button>"
          },
          {
            "id": "css-u6-l3-example-2",
            "title": "Propiedades de transformación individuales (translate, rotate, scale)",
            "explanation": "HTML de laboratorio: <div id=\"icono\" class=\"badge-2d\" style=\"width: 40px; height: 40px;\">★</div>",
            "code": ".badge-2d {\n  translate: 12px -4px;\n  rotate: 15deg;\n  scale: 1.1;\n  transition: translate 180ms ease-out, rotate 180ms ease-out;\n}",
            "expectedOutput": "getComputedStyle('#icono').translate === '12px -4px'\ngetComputedStyle('#icono').rotate === '15deg'\ngetComputedStyle('#icono').scale === '1.1'",
            "previewHtml": "<div id=\"icono\" class=\"badge-2d\" style=\"width: 40px; height: 40px;\">★</div>"
          }
        ],
        "exercises": [
          {
            "id": "css-u6-l3-ex1",
            "title": "Transición específica en regla base para botón",
            "prompt": "Sobre <button id=\"b\" class=\"btn-suave\">Guardar</button>, añade en .btn-suave una transición de 180ms con función ease-out únicamente para transform y opacity, y define .btn-suave:hover con transform: translateY(-2px);.",
            "hint": "transition: transform 180ms ease-out, opacity 180ms ease-out;.",
            "initialCode": ".btn-suave {\n  /* Transición explícita de transform y opacity */\n}\n\n.btn-suave:hover {\n  /* Elevación de -2px en Y */\n}",
            "expectedOutput": "getComputedStyle('#b').transitionProperty === 'transform, opacity'\ngetComputedStyle('#b').transitionDuration === '0.18s'\nruleExists('.btn-suave:hover', 'transform') === true",
            "previewHtml": "<button id=\"b\" class=\"btn-suave\">Guardar</button>",
            "referenceSolution": "#b { transition-property: transform, opacity; transition-duration: 0.18s; }",
            "mustContain": [
              "transition-property:",
              "transition-duration:"
            ],
            "mustNotContain": [
              "all"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#b",
                  "property": "transition-property",
                  "valueIncludes": "transform, opacity"
                },
                {
                  "selector": "#b",
                  "property": "transition-duration",
                  "valueIncludes": "0.18s"
                }
              ]
            }
          },
          {
            "id": "css-u6-l3-ex2",
            "title": "Desplazamiento y rotación con propiedades individuales",
            "prompt": "Sobre <div id=\"ico\" class=\"chip-mov\" style=\"width: 48px; height: 48px;\">→</div>, define en .chip-mov translate: 8px 0px;, rotate: 45deg;, scale: 1.2; y transition: translate 250ms cubic-bezier(0.22, 1, 0.36, 1);.",
            "hint": "Usa translate: 8px 0; rotate: 45deg; scale: 1.2;.",
            "initialCode": ".chip-mov {\n  /* translate, rotate, scale y transition con cubic-bezier */\n}",
            "expectedOutput": "getComputedStyle('#ico').translate.startsWith('8px')\ngetComputedStyle('#ico').rotate === '45deg'\ngetComputedStyle('#ico').scale === '1.2'\ngetComputedStyle('#ico').transitionDuration === '0.25s'",
            "previewHtml": "<div id=\"ico\" class=\"chip-mov\" style=\"width: 48px; height: 48px;\">→</div>",
            "referenceSolution": "#ico { rotate: 45deg; scale: 1.2; transition-duration: 0.25s; }",
            "mustContain": [
              "rotate:",
              "scale:",
              "transition-duration:"
            ],
            "mustNotContain": [
              "transform:"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#ico",
                  "property": "rotate",
                  "valueIncludes": "45deg"
                },
                {
                  "selector": "#ico",
                  "property": "scale",
                  "valueIncludes": "1.2"
                },
                {
                  "selector": "#ico",
                  "property": "transition-duration",
                  "valueIncludes": "0.25s"
                }
              ]
            }
          },
          {
            "id": "css-u6-l3-ex3",
            "title": "Optimizar transición costosa y evitar salto brusco al salir del hover",
            "prompt": "Sobre <div id=\"card\" class=\"tarjeta-mov\" style=\"position: relative;\">Tarjeta</div>, el código actual puso transition: all 0.3s dentro de :hover y anima top: -6px; provocando recalculo de layout. Muévelo al selector base .tarjeta-mov animando solo transform durante 200ms ease, y usa transform: translateY(-6px); en :hover.",
            "hint": "Quita transition y top: -6px de :hover y declara transition: transform 200ms ease; en .tarjeta-mov.",
            "initialCode": ".tarjeta-mov {\n  position: relative;\n  top: 0;\n}\n\n.tarjeta-mov:hover {\n  top: -6px;\n  transition: all 0.3s;\n}",
            "expectedOutput": "getComputedStyle('#card').transitionProperty === 'transform'\ngetComputedStyle('#card').transitionDuration === '0.2s'\nruleExists('.tarjeta-mov:hover', 'transform') === true",
            "previewHtml": "<div id=\"card\" class=\"tarjeta-mov\" style=\"position: relative;\">Tarjeta</div>",
            "referenceSolution": "#card { transition-property: transform; transition-duration: 0.2s; }",
            "mustContain": [
              "transition-property:",
              "transition-duration:"
            ],
            "mustNotContain": [
              "all",
              "top: -6px"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#card",
                  "property": "transition-property",
                  "valueIncludes": "transform"
                },
                {
                  "selector": "#card",
                  "property": "transition-duration",
                  "valueIncludes": "0.2s"
                }
              ]
            }
          },
          {
            "id": "css-u6-l3-ex4",
            "title": "Tarjeta interactiva componible con elevación en hover y foco",
            "prompt": "Sobre <a id=\"enlace\" class=\"card-link\" href=\"#\">Explorar</a>, estiliza .card-link con display: inline-block;, opacity: 0.9;, transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;. En .card-link:is(:hover, :focus-visible), aplica transform: translateY(-4px) scale(1.03); y opacity: 1;.",
            "hint": "Agrupa ambos estados en un solo selector con .card-link:is(:hover, :focus-visible).",
            "initialCode": ".card-link {\n  /* inline-block, opacity 0.9 y transition específica */\n}\n\n/* :is(:hover, :focus-visible) con transform y opacity 1 */",
            "expectedOutput": "getComputedStyle('#enlace').display === 'inline-block'\ngetComputedStyle('#enlace').opacity === '0.9'\ngetComputedStyle('#enlace').transitionProperty === 'transform, opacity'\nruleExists('.card-link:is(:hover, :focus-visible)', 'transform') === true",
            "previewHtml": "<a id=\"enlace\" class=\"card-link\" href=\"#\">Explorar</a>",
            "referenceSolution": "#enlace { display: inline-block; opacity: 0.9; transition-property: transform, opacity; }",
            "mustContain": [
              "display:",
              "opacity:",
              "transition-property:"
            ],
            "mustNotContain": [
              "all"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#enlace",
                  "property": "display",
                  "valueIncludes": "inline-block"
                },
                {
                  "selector": "#enlace",
                  "property": "opacity",
                  "valueIncludes": "0.9"
                },
                {
                  "selector": "#enlace",
                  "property": "transition-property",
                  "valueIncludes": "transform, opacity"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Animaciones con @keyframes y accesibilidad de movimiento (prefers-reduced-motion: reduce)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 240,
      "content": {
        "context": "Indicadores de carga discretos, entradas suaves de modales o destellos de progreso requieren @keyframes para ejecutarse sin depender de un cambio de :hover. Sin embargo, usuarios con trastornos vestibulares configuran en su sistema la reducción de movimiento: ignorar @media (prefers-reduced-motion: reduce) convierte una animación decorativa en una barrera de accesibilidad.",
        "theory": "Una animación CSS consta de dos piezas: 1. La línea de tiempo @keyframes nombre: define estados en porcentajes (0% / from, 50%, 100% / to) animando preferiblemente propiedades componibles (transform, opacity): css @keyframes aparecer { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } } 2. La aplicación mediante animation en el elemento: - animation-name: aparecer; - animation-duration: 300ms; - animation-timing-function: ease-out; - animation-iteration-count: 1; (o infinite en indicadores continuos) - animation-fill-mode: both; (forwards conserva el estado final to; both además aplica from durante cualquier animation-delay). Accesibilidad obligatoria (prefers-reduced-motion: reduce): Siempre incluye una consulta de movimiento reducido que desactive o sustituya desplazamientos amplios y giros continuos por transiciones instantáneas o sutiles de opacidad: css @media (prefers-reduced-motion: reduce) { .animado { animation-duration: 0.01ms; animation-iteration-count: 1; transition-duration: 0.01ms; } } Usar 0.01ms y iteration-count: 1 (en lugar de animation: none indiscriminado) permite que eventos JS animationend sigan disparándose si la aplicación depende de ellos, mientras elimina todo movimiento visual.",
        "comparison": "- Olvidar animation-fill-mode: forwards o both en animaciones de entrada: al terminar aparecer, el elemento vuelve bruscamente a su estado original sin transformar. - Animar left o margin-left dentro de @keyframes: fuerza recalculo de layout en cada fotograma; usa transform: translateX(...). - Omitir @media (prefers-reduced-motion: reduce): expone a usuarios sensibles al movimiento a animaciones infinitas no solicitadas.",
        "instructions": "Construir animaciones multipaso y ciclos continuos con @keyframes y animation (name, duration, timing-function, iteration-count, fill-mode), y respetar obligatoriamente la preferencia del sistema operativo mediante @media (prefers-reduced-motion: reduce) para prevenir mareos o fatiga vestibular.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<div id=\"toast\" class=\"notificacion\">Guardado</div>",
        "examples": [
          {
            "id": "css-u6-l4-example-1",
            "title": "Entrada suave con fill-mode: both y salvaguarda accesible",
            "explanation": "HTML de laboratorio: <div id=\"toast\" class=\"notificacion\">Guardado</div>",
            "code": "@keyframes entrar {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n.notificacion {\n  animation: entrar 280ms ease-out both;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .notificacion {\n    animation-duration: 0.01ms;\n  }\n}",
            "expectedOutput": "getComputedStyle('#toast').animationName === 'entrar'\ngetComputedStyle('#toast').animationFillMode === 'both'\nmediaRuleExists('(prefers-reduced-motion: reduce)') === true",
            "previewHtml": "<div id=\"toast\" class=\"notificacion\">Guardado</div>"
          },
          {
            "id": "css-u6-l4-example-2",
            "title": "Indicador continuo alternado con pausa accesible",
            "explanation": "HTML de laboratorio: <span id=\"pulso\" class=\"indicador\">●</span>",
            "code": "@keyframes latido {\n  0% { transform: scale(1); opacity: 0.7; }\n  100% { transform: scale(1.2); opacity: 1; }\n}\n\n.indicador {\n  display: inline-block;\n  animation: latido 900ms ease-in-out infinite alternate;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .indicador {\n    animation: none;\n  }\n}",
            "expectedOutput": "getComputedStyle('#pulso').animationName === (prefersReducedMotion ? 'none' : 'latido')\ngetComputedStyle('#pulso').animationDirection === (prefersReducedMotion ? 'normal' : 'alternate')",
            "previewHtml": "<span id=\"pulso\" class=\"indicador\">●</span>"
          }
        ],
        "exercises": [
          {
            "id": "css-u6-l4-ex1",
            "title": "Definir @keyframes de entrada con opacidad",
            "prompt": "Sobre <div id=\"panel\" class=\"fade-in\">Bienvenido</div>, crea @keyframes desvanecer desde opacity: 0 hasta opacity: 1 y aplícalo a .fade-in con duración 300ms, curva ease y fill-mode: forwards.",
            "hint": "animation: desvanecer 300ms ease forwards;.",
            "initialCode": "/* @keyframes desvanecer */\n\n.fade-in {\n  /* animation con forwards */\n}",
            "expectedOutput": "getComputedStyle('#panel').animationName === 'desvanecer'\ngetComputedStyle('#panel').animationDuration === '0.3s'\ngetComputedStyle('#panel').animationFillMode === 'forwards'",
            "previewHtml": "<div id=\"panel\" class=\"fade-in\">Bienvenido</div>",
            "referenceSolution": "#panel { animation-name: desvanecer; animation-duration: 0.3s; animation-fill-mode: forwards; }",
            "mustContain": [
              "animation-name:",
              "animation-duration:",
              "animation-fill-mode:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#panel",
                  "property": "animation-name",
                  "valueIncludes": "desvanecer"
                },
                {
                  "selector": "#panel",
                  "property": "animation-duration",
                  "valueIncludes": "0.3s"
                },
                {
                  "selector": "#panel",
                  "property": "animation-fill-mode",
                  "valueIncludes": "forwards"
                }
              ]
            }
          },
          {
            "id": "css-u6-l4-ex2",
            "title": "Rotación continua de cargador con linear e infinite",
            "prompt": "Sobre <div id=\"spin\" class=\"spinner\" style=\"width: 32px; height: 32px;\">↻</div>, define @keyframes girar desde transform: rotate(0deg) hasta transform: rotate(360deg) y aplícalo a .spinner durante 1s con linear e infinite, incluyendo @media (prefers-reduced-motion: reduce) que establezca animation-duration: 0.01ms; animation-iteration-count: 1;.",
            "hint": "animation: girar 1s linear infinite; y dentro de @media (prefers-reduced-motion: reduce) fija duración e iteraciones mínimas.",
            "initialCode": "/* @keyframes girar */\n\n.spinner {\n  /* animation continua linear */\n}\n\n/* Salvaguarda prefers-reduced-motion */",
            "expectedOutput": "getComputedStyle('#spin').animationName === 'girar'\ngetComputedStyle('#spin').animationTimingFunction === 'linear'\ngetComputedStyle('#spin').animationIterationCount === (prefersReducedMotion ? '1' : 'infinite')\nmediaRuleExists('(prefers-reduced-motion: reduce)') === true",
            "previewHtml": "<div id=\"spin\" class=\"spinner\" style=\"width: 32px; height: 32px;\">↻</div>",
            "referenceSolution": "#spin { animation-name: girar; animation-timing-function: linear; }",
            "mustContain": [
              "animation-name:",
              "animation-timing-function:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#spin",
                  "property": "animation-name",
                  "valueIncludes": "girar"
                },
                {
                  "selector": "#spin",
                  "property": "animation-timing-function",
                  "valueIncludes": "linear"
                }
              ]
            }
          },
          {
            "id": "css-u6-l4-ex3",
            "title": "Corregir animación que salta al terminar y no respeta movimiento reducido",
            "prompt": "Sobre <div id=\"alerta\" class=\"deslizar\">Actualizado</div>, @keyframes subir lleva el elemento a opacity: 1; transform: translateY(0);, pero como .deslizar omite both (o forwards) y carece de salvaguarda de movimiento reducido, falla en accesibilidad y retención. Añade both en animation y agrega la regla @media (prefers-reduced-motion: reduce) poniendo animation: none; en .deslizar.",
            "hint": "Agrega both al final de animation: subir 350ms ease-out both; y la media query debajo.",
            "initialCode": "@keyframes subir {\n  from { opacity: 0; transform: translateY(16px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.deslizar {\n  animation: subir 350ms ease-out;\n}",
            "expectedOutput": "getComputedStyle('#alerta').animationFillMode === (prefersReducedMotion ? 'none' : 'both')\nmediaRuleExists('(prefers-reduced-motion: reduce)') === true",
            "previewHtml": "<div id=\"alerta\" class=\"deslizar\">Actualizado</div>",
            "referenceSolution": "@media (prefers-reduced-motion:reduce){elemento{animation:none}}",
            "mustContain": [
              "animation:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "elemento",
                  "property": "animation",
                  "valueIncludes": "none",
                  "media": "(prefers-reduced-motion:reduce)"
                }
              ]
            }
          },
          {
            "id": "css-u6-l4-ex4",
            "title": "Banner animado con retardo seguro (both) y reducción global",
            "prompt": "Sobre <section id=\"hero\" class=\"hero-in\"><h1>Lanzamiento</h1></section>, define @keyframes revelar (0% { opacity: 0; transform: translateY(12px); } 100% { opacity: 1; transform: translateY(0); }), aplica a .hero-in animation: revelar 400ms cubic-bezier(0.22, 1, 0.36, 1) 150ms both; y añade @media (prefers-reduced-motion: reduce) con , ::before, ::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }.",
            "hint": "El orden estándar del shorthand es name duration timing-function delay fill-mode.",
            "initialCode": "/* @keyframes revelar */\n\n.hero-in {\n  /* animation con 150ms de delay y fill-mode both */\n}\n\n/* Política global prefers-reduced-motion */",
            "expectedOutput": "getComputedStyle('#hero').animationName === 'revelar'\ngetComputedStyle('#hero').animationDelay === '0.15s'\ngetComputedStyle('#hero').animationFillMode === 'both'\nmediaRuleExists('(prefers-reduced-motion: reduce)') === true",
            "previewHtml": "<section id=\"hero\" class=\"hero-in\"><h1>Lanzamiento</h1></section>",
            "referenceSolution": "#hero { animation-name: revelar; animation-delay: 0.15s; animation-fill-mode: both; }",
            "mustContain": [
              "animation-name:",
              "animation-delay:",
              "animation-fill-mode:"
            ],
            "mustNotContain": [
              "left:",
              "margin-top:"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#hero",
                  "property": "animation-name",
                  "valueIncludes": "revelar"
                },
                {
                  "selector": "#hero",
                  "property": "animation-delay",
                  "valueIncludes": "0.15s"
                },
                {
                  "selector": "#hero",
                  "property": "animation-fill-mode",
                  "valueIncludes": "both"
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluación: Posicionamiento, responsive y movimiento",
    "description": "Examen práctico y teórico de Posicionamiento, responsive y movimiento.",
    "passingScore": 70,
    "xpReward": 300,
    "theoryQuestions": [
      {
        "id": "css-u6-q1",
        "prompt": "Un icono tiene position: absolute; top: 0; right: 0;. Si ninguno de sus ancestros tiene position distinto de static, ¿respecto a qué se posicionará?",
        "options": [
          "A: Respecto a su padre inmediato <div> automáticamente.",
          "B: Respecto al bloque contenedor inicial (raíz del documento / viewport).",
          "C: No se renderiza hasta añadir z-index.",
          "D: Permanece en el flujo normal como relative."
        ],
        "correctIndex": 0,
        "explanation": "position: absolute busca hacia arriba el ancestro posicionado más cercano; si ninguno lo es, ancla al bloque contenedor inicial."
      },
      {
        "id": "css-u6-q2",
        "prompt": ".panel-a tiene position: relative; z-index: 1; y dentro contiene .tooltip con z-index: 9999;. Su hermano .panel-b tiene position: relative; z-index: 2;. ¿Qué elemento queda arriba si se solapan?",
        "options": [
          "A: .tooltip, porque 9999 es mayor que 2.",
          "B: Ambos se mezclan al 50% de opacidad.",
          "C: .panel-b, porque .tooltip está encerrado dentro del contexto de apilamiento de .panel-a (z-index: 1).",
          "D: Depende únicamente de quién tenga mayor width."
        ],
        "correctIndex": 0,
        "explanation": "Todo z-index interior se evalúa únicamente frente a hermanos de su propio contexto; entre contextos padre (1 vs 2), gana 2."
      },
      {
        "id": "css-u6-q3",
        "prompt": "¿Qué regla debe declararse en el ancestro para poder usar @container (min-width: 400px) sobre un componente hijo?",
        "options": [
          "A: display: container",
          "B: container-type: inline-size",
          "C: position: relative",
          "D: box-sizing: container-box"
        ],
        "correctIndex": 0,
        "explanation": "container-type: inline-size habilita el seguimiento de ancho en línea del contenedor para que las consultas @container de sus descendientes se evalúen."
      },
      {
        "id": "css-u6-q4",
        "prompt": "¿Qué par de propiedades puede animar el navegador directamente en fase de composición (composite) sin recalcular el diseño (layout) de elementos vecinos?",
        "options": [
          "A: width y height",
          "B: margin-top y padding-left",
          "C: top y border-width",
          "D: transform y opacity"
        ],
        "correctIndex": 0,
        "explanation": "transform y opacity no alteran la geometría del flujo del documento y pueden acelerarse en GPU sin disparar reflow."
      },
      {
        "id": "css-u6-q5",
        "prompt": "¿Qué ventaja aporta escribir translate: 0 -4px; y scale: 1.05; por separado frente a combinar todo en transform?",
        "options": [
          "A: Permite modificar solo una transformación en :hover o en clases auxiliares sin sobrescribir ni borrar la otra.",
          "B: Funciona también en elementos con display: none.",
          "C: Desactiva automáticamente prefers-reduced-motion.",
          "D: Sustituye por completo a CSS Grid."
        ],
        "correctIndex": 0,
        "explanation": "Las propiedades individuales (translate, rotate, scale) son independientes en cascada, evitando tener que repetir toda la cadena de transform."
      },
      {
        "id": "css-u6-q6",
        "prompt": "¿Por qué es buena práctica incluir @media (prefers-reduced-motion: reduce) junto a cualquier animación o transición amplia?",
        "options": [
          "A: Para acelerar la carga de fuentes web.",
          "B: Para respetar la configuración del sistema de usuarios sensibles al movimiento o con trastornos vestibulares, reduciendo o eliminando desplazamientos y giros.",
          "C: Porque CSS prohíbe @keyframes sin esa regla.",
          "D: Para cambiar automáticamente al modo oscuro."
        ],
        "correctIndex": 0,
        "explanation": "Respetar prefers-reduced-motion: reduce evita incomodidad física, mareos o distracción severa en personas que han solicitado reducir movimiento en su dispositivo."
      }
    ],
    "practicalTasks": [
      {
        "id": "css-u6-p1",
        "title": "Tarjeta con etiqueta anclada y contexto aislado",
        "prompt": "Sobre <article id=\"item\" class=\"producto\" style=\"width: 220px; height: 140px;\"><span id=\"tag\" class=\"nuevo\" style=\"width: 50px; height: 24px;\">Top</span><div id=\"capa\" class=\"sombra\"></div></article>, configura .producto con position: relative; isolation: isolate;, .nuevo con position: absolute; top: 8px; right: 8px; z-index: 2;, y .sombra con position: absolute; inset: 0; z-index: 1;.",
        "hint": "220 - 8 = 212 en el borde derecho de #tag.",
        "initialCode": "/* Configura .producto, .nuevo y .sombra */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "Sobre <article id=\"item\" class=\"producto\" style=\"width: 220px; height: 140px;\"><span id=\"tag\" class=\"nuevo\" style=\"width: 50px; height: 24px;\">Top</span><div id=\"capa\" class=\"sombra\"></div></article>",
        "referenceSolution": ".producto { position:relative; isolation:isolate } .nuevo { position:absolute; top:8px; right:8px; z-index:2 } .sombra { position:absolute; inset:0; z-index:1 }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ".producto",
              "property": "position",
              "valueIncludes": "relative"
            },
            {
              "selector": ".producto",
              "property": "isolation",
              "valueIncludes": "isolate"
            },
            {
              "selector": ".nuevo",
              "property": "position",
              "valueIncludes": "absolute"
            },
            {
              "selector": ".nuevo",
              "property": "top",
              "valueIncludes": "8px"
            },
            {
              "selector": ".nuevo",
              "property": "right",
              "valueIncludes": "8px"
            },
            {
              "selector": ".nuevo",
              "property": "z-index",
              "valueIncludes": "2"
            },
            {
              "selector": ".sombra",
              "property": "position",
              "valueIncludes": "absolute"
            },
            {
              "selector": ".sombra",
              "property": "inset",
              "valueIncludes": "0"
            },
            {
              "selector": ".sombra",
              "property": "z-index",
              "valueIncludes": "1"
            }
          ]
        },
        "mustContain": [
          "position:",
          "isolation:",
          "top:",
          "right:",
          "z-index:",
          "inset:"
        ],
        "mustNotContain": []
      },
      {
        "id": "css-u6-p2",
        "title": "Tarjeta con @container que cambia a horizontal",
        "prompt": "Sobre <div class=\"caja-estrecha\" style=\"width: 260px;\"><div id=\"w1\" class=\"banner\"><span>Ico</span><span>Txt</span></div></div><div class=\"caja-ancha\" style=\"width: 460px;\"><div id=\"w2\" class=\"banner\"><span>Ico</span><span>Txt</span></div></div>, declara container-type: inline-size; en ambas cajas envolventes, haz .banner flex en column con gap: 12px, y dentro de @container (min-width: 380px) cámbialo a flex-direction: row y align-items: center.",
        "hint": "Agrupa .caja-estrecha, .caja-ancha { container-type: inline-size; }.",
        "initialCode": "/* Contenedores, .banner base y @container */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "Sobre <div class=\"caja-estrecha\" style=\"width: 260px;\"><div id=\"w1\" class=\"banner\"><span>Ico</span><span>Txt</span></div></div><div class=\"caja-ancha\" style=\"width: 460px;\"><div id=\"w2\" class=\"banner\"><span>Ico</span><span>Txt</span></div></div>",
        "referenceSolution": ".caja-estrecha, .caja-ancha { container-type:inline-size } .banner { display:flex; flex-direction:column; gap:12px } @container (min-width:380px) { .banner { flex-direction:row; align-items:center } }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ".caja-estrecha,.caja-ancha",
              "property": "container-type",
              "valueIncludes": "inline-size"
            },
            {
              "selector": ".banner",
              "property": "display",
              "valueIncludes": "flex"
            },
            {
              "selector": ".banner",
              "property": "flex-direction",
              "valueIncludes": "column"
            },
            {
              "selector": ".banner",
              "property": "gap",
              "valueIncludes": "12px"
            },
            {
              "selector": ".banner",
              "property": "flex-direction",
              "valueIncludes": "row"
            },
            {
              "selector": ".banner",
              "property": "align-items",
              "valueIncludes": "center"
            }
          ]
        },
        "mustContain": [
          "container-type:",
          "display:",
          "flex-direction:",
          "gap:",
          "align-items:"
        ],
        "mustNotContain": [
          "@media"
        ]
      },
      {
        "id": "css-u6-p3",
        "title": "Entrada animada con @keyframes, hover componible y prefers-reduced-motion",
        "prompt": "Sobre <button id=\"accion\" class=\"cta\">Continuar</button>, crea @keyframes aparecer (from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); }), aplica a .cta animation: aparecer 250ms ease-out both; y transition: transform 180ms ease-out;, en .cta:hover pon transform: scale(1.04);, y agrega @media (prefers-reduced-motion: reduce) desactivando animación y transición en .cta (animation: none; transition: none;).",
        "hint": "Incluye both en animation y limita transition únicamente a transform.",
        "initialCode": "/* @keyframes aparecer, .cta, .cta:hover y prefers-reduced-motion */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<button id=\"accion\" class=\"cta\">Continuar</button>",
        "referenceSolution": "@media (prefers-reduced-motion:reduce){from{transition:transform 180ms ease-out}}@keyframes aparecer{from{opacity:0}to{opacity:1}}",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": "from",
              "property": "transition",
              "valueIncludes": "transform 180ms ease-out",
              "media": "(prefers-reduced-motion:reduce)"
            },
            {
              "selector": "from",
              "property": "opacity",
              "valueIncludes": "0",
              "keyframes": "aparecer"
            },
            {
              "selector": "to",
              "property": "opacity",
              "valueIncludes": "1",
              "keyframes": "aparecer"
            }
          ]
        },
        "mustContain": [
          "transition:",
          "opacity:"
        ],
        "mustNotContain": [
          "all"
        ]
      }
    ]
  }
} as unknown as SectionSeed;
