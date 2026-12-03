import type { SectionSeed } from '../types';

export const unit7 = {
  "concept": {
    "slug": "arquitectura-css-avanzada",
    "title": "Arquitectura CSS moderna sin frameworks",
    "description": "Unidad 7: Arquitectura CSS moderna sin frameworks.",
    "orderIndex": 7
  },
  "lessons": [
    {
      "title": "Capas de cascada @layer y selector relacional :has()",
      "type": "EXERCISE_GUIDED",
      "xpReward": 250,
      "content": {
        "context": "En proyectos medianos sin frameworks externos, mantener orden entre estilos base, componentes y utilidades evita las peleas de selectores largos o !important. A su vez, :has() permite que una tarjeta cambie su borde si contiene una imagen, o que un formulario resalte un grupo cuando un campo hijo es inválido, todo con CSS puro sin JavaScript.",
        "theory": "Capas de cascada (@layer): Permiten definir explícitamente la prioridad entre bloques enteros de estilos por encima de la especificidad individual de cada selector: css @layer reset, base, componentes, utilidades; En ese orden declarado al inicio del archivo, cualquier regla dentro de @layer utilidades vencerá automáticamente a una regla dentro de @layer componentes, incluso si la regla en componentes tiene mayor especificidad (por ejemplo #panel .btn en base pierde frente a .oculto en utilidades). Nota importante: los estilos escritos fuera de cualquier @layer (no encapsulados) tienen mayor prioridad que cualquier @layer normal. Selector relacional :has() (el \"selector de padre\"): Evalúa si un elemento contiene al menos un descendiente o hermano posterior que coincida con el selector interno: - .tarjeta:has(img): selecciona toda .tarjeta que contenga una etiqueta <img>. - .campo:has(input:invalid): estiliza el contenedor .campo completo cuando su <input> interior falla validación. - h2:has(+ p): selecciona un <h2> solo si va seguido inmediatamente por un <p>.",
        "comparison": "- Esperar que @layer base venza a una regla sin capa: en la cascada CSS, las declaraciones fuera de @layer siempre superan a las capas explícitas (salvo !important). - Declarar @layer sin orden inicial: si defines @layer componentes { ... } y luego @layer base { ... } sin haber fijado el orden al principio (@layer base, componentes;), el último bloque gana el orden de capas. - Usar :has() esperando anidar :has() dentro de otro :has(): CSS prohíbe :has(:has(...)) por rendimiento; combina selectores simples o descendientes directos dentro de un único :has().",
        "instructions": "Organizar hojas de estilo escalables declarando explícitamente el orden de precedencia mediante @layer para eliminar conflictos de especificidad, y seleccionar contenedores padres o hermanos previos según el estado de sus descendientes utilizando el selector relacional :has().",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<section id=\"panel\"><p id=\"msg\" class=\"texto texto-verde\">Estado</p></section>",
        "examples": [
          {
            "id": "css-u7-l1-example-1",
            "title": "Jerarquía limpia con @layer base, utilidades;",
            "explanation": "HTML de laboratorio: <section id=\"panel\"><p id=\"msg\" class=\"texto texto-verde\">Estado</p></section>",
            "code": "@layer base, utilidades;\n\n@layer base {\n  #panel .texto {\n    color: rgb(100, 116, 139);\n  }\n}\n\n@layer utilidades {\n  .texto-verde {\n    color: rgb(22, 163, 74);\n  }\n}",
            "expectedOutput": "getComputedStyle('#msg').color === 'rgb(22, 163, 74)'",
            "previewHtml": "<section id=\"panel\"><p id=\"msg\" class=\"texto texto-verde\">Estado</p></section>"
          },
          {
            "id": "css-u7-l1-example-2",
            "title": "Estilizar tarjeta padre con :has() según su contenido",
            "explanation": "HTML de laboratorio: <article id=\"c-img\" class=\"card\"><img src=\"a.png\" alt=\"\"><p>Con foto</p></article><article id=\"c-txt\" class=\"card\"><p>Solo texto</p></article>",
            "code": ".card {\n  border: 2px solid rgb(203, 213, 225);\n}\n\n.card:has(img) {\n  border-color: rgb(37, 99, 235);\n}",
            "expectedOutput": "getComputedStyle('#c-img').borderTopColor === 'rgb(37, 99, 235)'\ngetComputedStyle('#c-txt').borderTopColor === 'rgb(203, 213, 225)'",
            "previewHtml": "<article id=\"c-img\" class=\"card\"><img src=\"a.png\" alt=\"\"><p>Con foto</p></article><article id=\"c-txt\" class=\"card\"><p>Solo texto</p></article>"
          }
        ],
        "exercises": [
          {
            "id": "css-u7-l1-ex1",
            "title": "Ordenar capas @layer base, componentes, utilidades",
            "prompt": "Sobre <div id=\"caja\" class=\"card fondo-alerta\">Aviso</div>, declara @layer base, componentes, utilidades;, pon .card#caja { background-color: #f8fafc; } en @layer componentes y .fondo-alerta { background-color: rgb(254, 226, 226); } en @layer utilidades.",
            "hint": "El orden inicial @layer base, componentes, utilidades; va en la primera línea antes de los bloques @layer.",
            "initialCode": "/* Declara orden de capas, @layer componentes y @layer utilidades */",
            "expectedOutput": "getComputedStyle('#caja').backgroundColor === 'rgb(254, 226, 226)'",
            "previewHtml": "<div id=\"caja\" class=\"card fondo-alerta\">Aviso</div>",
            "referenceSolution": "#caja { background-color: rgb(254, 226, 226); }",
            "mustContain": [
              "background-color:"
            ],
            "mustNotContain": [
              "!important"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#caja",
                  "property": "background-color",
                  "valueIncludes": "rgb(254, 226, 226)"
                }
              ]
            }
          },
          {
            "id": "css-u7-l1-ex2",
            "title": "Resaltar contenedor de formulario con :has(input:checked)",
            "prompt": "Sobre <label id=\"op1\" class=\"opcion\"><input type=\"checkbox\" checked>Activar</label><label id=\"op2\" class=\"opcion\"><input type=\"checkbox\">Opcional</label>, define .opcion con border: 2px solid rgb(203, 213, 225); y .opcion:has(input:checked) con border-color: rgb(22, 163, 74); background-color: rgb(240, 253, 244);.",
            "hint": "Usa .opcion:has(input:checked) { ... }.",
            "initialCode": ".opcion {\n  /* Borde base */\n}\n\n/* Regla :has(input:checked) */",
            "expectedOutput": "getComputedStyle('#op1').borderTopColor === 'rgb(22, 163, 74)'\ngetComputedStyle('#op1').backgroundColor === 'rgb(240, 253, 244)'\ngetComputedStyle('#op2').borderTopColor === 'rgb(203, 213, 225)'",
            "previewHtml": "<label id=\"op1\" class=\"opcion\"><input type=\"checkbox\" checked>Activar</label><label id=\"op2\" class=\"opcion\"><input type=\"checkbox\">Opcional</label>",
            "referenceSolution": "#op1 { border-top-color: rgb(22, 163, 74); background-color: rgb(240, 253, 244); }\n#op2 { border-top-color: rgb(203, 213, 225); }",
            "mustContain": [
              "border-top-color:",
              "background-color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#op1",
                  "property": "border-top-color",
                  "valueIncludes": "rgb(22, 163, 74)"
                },
                {
                  "selector": "#op1",
                  "property": "background-color",
                  "valueIncludes": "rgb(240, 253, 244)"
                },
                {
                  "selector": "#op2",
                  "property": "border-top-color",
                  "valueIncludes": "rgb(203, 213, 225)"
                }
              ]
            }
          },
          {
            "id": "css-u7-l1-ex3",
            "title": "Corregir conflicto de orden en @layer y estilos sin capa",
            "prompt": "Sobre <button id=\"b\" class=\"btn btn-primario\">Enviar</button>, alguien escribió .btn fuera de @layer (ganando siempre a @layer) y declaró @layer utilidades, componentes; al revés. Encapsula .btn dentro de @layer componentes y corrige la línea inicial a @layer base, componentes, utilidades; para que .btn-primario (en utilidades) aplique fondo rgb(37, 99, 235).",
            "hint": "Mueve .btn { ... } dentro de @layer componentes { ... } y ordena @layer base, componentes, utilidades;.",
            "initialCode": "@layer utilidades, componentes;\n\n.btn {\n  background-color: #e2e8f0;\n}\n\n@layer utilidades {\n  .btn-primario {\n    background-color: #2563eb;\n  }\n}",
            "expectedOutput": "getComputedStyle('#b').backgroundColor === 'rgb(37, 99, 235)'",
            "previewHtml": "<button id=\"b\" class=\"btn btn-primario\">Enviar</button>",
            "referenceSolution": "#b { background-color: rgb(37, 99, 235); }",
            "mustContain": [
              "background-color:"
            ],
            "mustNotContain": [
              "@layer utilidades, componentes"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#b",
                  "property": "background-color",
                  "valueIncludes": "rgb(37, 99, 235)"
                }
              ]
            }
          },
          {
            "id": "css-u7-l1-ex4",
            "title": "Arquitectura por capas con diseño adaptativo vía :has()",
            "prompt": "Sobre <section class=\"panel\"><div id=\"g1\" class=\"bloque\"><h3 id=\"t1\">Título</h3><p>Texto</p></div><div id=\"g2\" class=\"bloque\"><h3 id=\"t2\">Sin párrafo</h3><span class=\"alerta\">Error</span></div></section>, declara @layer base, componentes, estados;. En @layer componentes, da a .bloque border: 2px solid rgb(203, 213, 225); y a h3:has(+ p) color: rgb(30, 64, 175);. En @layer estados, estiliza .bloque:has(> .alerta) con border-color: rgb(220, 38, 38);.",
            "hint": "h3:has(+ p) solo coincide con #t1 porque #t2 va seguido de <span>, no de <p>.",
            "initialCode": "/* @layer base, componentes, estados; */\n/* @layer componentes: .bloque y h3:has(+ p) */\n/* @layer estados: .bloque:has(> .alerta) */",
            "expectedOutput": "getComputedStyle('#t1').color === 'rgb(30, 64, 175)'\ngetComputedStyle('#t2').color !== 'rgb(30, 64, 175)'\ngetComputedStyle('#g1').borderTopColor === 'rgb(203, 213, 225)'\ngetComputedStyle('#g2').borderTopColor === 'rgb(220, 38, 38)'",
            "previewHtml": "<section class=\"panel\"><div id=\"g1\" class=\"bloque\"><h3 id=\"t1\">Título</h3><p>Texto</p></div><div id=\"g2\" class=\"bloque\"><h3 id=\"t2\">Sin párrafo</h3><span class=\"alerta\">Error</span></div></section>",
            "referenceSolution": "#t1 { color: rgb(30, 64, 175); }\n#g1 { border-top-color: rgb(203, 213, 225); }\n#g2 { border-top-color: rgb(220, 38, 38); }",
            "mustContain": [
              "color:",
              "border-top-color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#t1",
                  "property": "color",
                  "valueIncludes": "rgb(30, 64, 175)"
                },
                {
                  "selector": "#g1",
                  "property": "border-top-color",
                  "valueIncludes": "rgb(203, 213, 225)"
                },
                {
                  "selector": "#g2",
                  "property": "border-top-color",
                  "valueIncludes": "rgb(220, 38, 38)"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Estados accesibles y usabilidad táctil (:focus-visible, área mínima 44px, forced-colors y propiedades lógicas padding-inline/margin-block)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 250,
      "content": {
        "context": "Un enlace diminuto de 20×20px es casi imposible de pulsar en un teléfono, quitar outline: none deja a ciegas a quien navega con teclado y usar background-color sin border desaparece por completo bajo el modo de alto contraste de Windows (forced-colors). Construir CSS accesible por defecto evita excluir usuarios.",
        "theory": "Cuatro prácticas de ingeniería CSS garantizan usabilidad universal: 1. Áreas táctiles mínimas (>= 44px): botones, enlaces de acción y controles interactivos deben alcanzar al menos min-width: 44px; min-height: 44px; (o suficiente padding-block / padding-inline + line-height) para cumplir criterios cómodos de puntero y tacto. 2. Foco accesible compatible con alto contraste: nunca uses outline: none sin reemplazo. Emplea :focus-visible { outline: 3px solid rgb(37 99 235); outline-offset: 2px; }. Bajo @media (forced-colors: active), el sistema reemplaza colores de fondo; por eso outline o border: 2px solid transparent; aseguran que los botones sigan teniendo contorno visible usando palabras clave del sistema como Highlight o CanvasText. 3. Propiedades lógicas (inline / block): en lugar de atar estilos a direcciones físicas (left, right, top, bottom), CSS moderno expresa ejes relativos al flujo de escritura: - padding-inline / margin-inline (equivalente a izquierda/derecha en idiomas LTR/RTL). - padding-block / margin-block (equivalente a arriba/abajo en escritura horizontal). - border-inline-start (borde inicial que se adapta automáticamente a idiomas de derecha a izquierda como árabe o hebreo).",
        "comparison": "- Eliminar el contorno con outline: none y sustituirlo solo por box-shadow: en modo forced-colors: active, el sistema elimina box-shadow y el usuario pierde completamente el indicador de foco; mantén siempre outline (aunque sea outline: 2px solid transparent en reposo o outline: 3px solid en :focus-visible). - Crear botones de height: 28px en barras de navegación móviles: dificulta el toque preciso y provoca pulsaciones erróneas. - Usar border-left en tarjetas traducibles a RTL: la barra lateral queda del lado equivocado; border-inline-start invierte el lado automáticamente según dir=\"rtl\".",
        "instructions": "Garantizar interfaces utilizables con teclado, pantalla táctil, modos de alto contraste del sistema (forced-colors: active) e idiomas de distinta dirección de escritura mediante propiedades lógicas (inline/block), anillos de foco transparentes compatibles y objetivos interactivos de al menos 44px.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<button id=\"b-acc\" class=\"btn-accesible\">✕</button>",
        "examples": [
          {
            "id": "css-u7-l2-example-1",
            "title": "Botón táctil >= 44px con foco y respaldo forced-colors",
            "explanation": "HTML de laboratorio: <button id=\"b-acc\" class=\"btn-accesible\">✕</button>",
            "code": ".btn-accesible {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 44px;\n  min-height: 44px;\n  padding-inline: 12px;\n  border: 2px solid transparent;\n}\n\n.btn-accesible:focus-visible {\n  outline: 3px solid rgb(37, 99, 235);\n  outline-offset: 2px;\n}\n\n@media (forced-colors: active) {\n  .btn-accesible:focus-visible {\n    outline-color: Highlight;\n  }\n}",
            "expectedOutput": "getBoundingClientRect('#b-acc').width >= 44\ngetBoundingClientRect('#b-acc').height >= 44\nruleExists('.btn-accesible:focus-visible', 'outline-offset') === true\nmediaRuleExists('(forced-colors: active)') === true",
            "previewHtml": "<button id=\"b-acc\" class=\"btn-accesible\">✕</button>"
          },
          {
            "id": "css-u7-l2-example-2",
            "title": "Propiedades lógicas adaptándose a dir=\"rtl\"",
            "explanation": "HTML de laboratorio: <blockquote id=\"q-ltr\" class=\"cita\" dir=\"ltr\">Texto</blockquote><blockquote id=\"q-rtl\" class=\"cita\" dir=\"rtl\">نص</blockquote>",
            "code": ".cita {\n  margin-block: 16px;\n  padding-inline-start: 16px;\n  border-inline-start: 4px solid rgb(37, 99, 235);\n}",
            "expectedOutput": "getComputedStyle('#q-ltr').borderLeftWidth === '4px'\ngetComputedStyle('#q-ltr').borderRightWidth === '0px'\ngetComputedStyle('#q-rtl').borderRightWidth === '4px'\ngetComputedStyle('#q-rtl').borderLeftWidth === '0px'",
            "previewHtml": "<blockquote id=\"q-ltr\" class=\"cita\" dir=\"ltr\">Texto</blockquote><blockquote id=\"q-rtl\" class=\"cita\" dir=\"rtl\">نص</blockquote>"
          }
        ],
        "exercises": [
          {
            "id": "css-u7-l2-ex1",
            "title": "Garantizar área táctil mínima de 44px en enlaces e iconos",
            "prompt": "Sobre <a id=\"icono-link\" class=\"icon-btn\" href=\"#\">+</a>, estiliza .icon-btn con display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; box-sizing: border-box;.",
            "hint": "Añade display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px;.",
            "initialCode": ".icon-btn {\n  /* Garantiza objetivo táctil mínimo 44x44px */\n}",
            "expectedOutput": "getBoundingClientRect('#icono-link').width >= 44\ngetBoundingClientRect('#icono-link').height >= 44\ngetComputedStyle('#icono-link').display === 'inline-flex'",
            "previewHtml": "<a id=\"icono-link\" class=\"icon-btn\" href=\"#\">+</a>",
            "referenceSolution": "#icono-link { display: inline-flex; }",
            "mustContain": [
              "display:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#icono-link",
                  "property": "display",
                  "valueIncludes": "inline-flex"
                }
              ]
            }
          },
          {
            "id": "css-u7-l2-ex2",
            "title": "Espaciado con propiedades lógicas padding-inline y margin-block",
            "prompt": "Sobre <aside id=\"nota\" class=\"callout\" dir=\"rtl\">Aviso</aside>, aplica padding-inline: 20px;, padding-block: 12px;, margin-block: 16px; y border-inline-start: 4px solid rgb(2, 132, 199); sin usar left/right/top/bottom.",
            "hint": "border-inline-start se traduce automáticamente a border-right cuando dir=\"rtl\".",
            "initialCode": ".callout {\n  /* Usa únicamente propiedades lógicas */\n}",
            "expectedOutput": "getComputedStyle('#nota').paddingLeft === '20px'\ngetComputedStyle('#nota').paddingTop === '12px'\ngetComputedStyle('#nota').marginTop === '16px'\ngetComputedStyle('#nota').borderRightWidth === '4px'",
            "previewHtml": "<aside id=\"nota\" class=\"callout\" dir=\"rtl\">Aviso</aside>",
            "referenceSolution": "#nota { padding-left: 20px; padding-top: 12px; margin-top: 16px; border-right-width: 4px; }",
            "mustContain": [
              "padding-left:",
              "padding-top:",
              "margin-top:",
              "border-right-width:"
            ],
            "mustNotContain": [
              "border-left"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#nota",
                  "property": "padding-left",
                  "valueIncludes": "20px"
                },
                {
                  "selector": "#nota",
                  "property": "padding-top",
                  "valueIncludes": "12px"
                },
                {
                  "selector": "#nota",
                  "property": "margin-top",
                  "valueIncludes": "16px"
                },
                {
                  "selector": "#nota",
                  "property": "border-right-width",
                  "valueIncludes": "4px"
                }
              ]
            }
          },
          {
            "id": "css-u7-l2-ex3",
            "title": "Reparar botón inaccesible sin foco ni borde en forced-colors",
            "prompt": "Sobre <button id=\"cerrar\" class=\"close-btn\">×</button>, el CSS actual borró outline con none, mide solo 24×24px y no tiene borde transparente para modo de alto contraste. Corrígelo poniendo min-width: 44px; min-height: 44px; border: 2px solid transparent;, quitando outline: none, añadiendo .close-btn:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; } y @media (forced-colors: active) { .close-btn:focus-visible { outline-color: Highlight; } }.",
            "hint": "Cambia width/height fijos por min-width: 44px; min-height: 44px; y borra outline: none;.",
            "initialCode": ".close-btn {\n  width: 24px;\n  height: 24px;\n  outline: none;\n  background-color: #e2e8f0;\n}",
            "expectedOutput": "getBoundingClientRect('#cerrar').width >= 44\ngetBoundingClientRect('#cerrar').height >= 44\ngetComputedStyle('#cerrar').borderTopWidth === '2px'\nruleExists('.close-btn:focus-visible', 'outline-offset') === true\nmediaRuleExists('(forced-colors: active)') === true",
            "previewHtml": "<button id=\"cerrar\" class=\"close-btn\">×</button>",
            "referenceSolution": "#cerrar { border-top-width: 2px; }",
            "mustContain": [
              "border-top-width:"
            ],
            "mustNotContain": [
              "outline: none"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#cerrar",
                  "property": "border-top-width",
                  "valueIncludes": "2px"
                }
              ]
            }
          },
          {
            "id": "css-u7-l2-ex4",
            "title": "Barra de acciones accesible e internacionalizable (LTR/RTL)",
            "prompt": "Sobre <nav id=\"acciones\" class=\"toolbar\" dir=\"ltr\"><a id=\"a1\" class=\"nav-item\" href=\"#\">Inicio</a><a id=\"a2\" class=\"nav-item\" href=\"#\">Perfil</a></nav>, configura .toolbar como flex con gap: 12px y padding-block: 8px; cada .nav-item como inline-flex, align-items: center, min-height: 44px, padding-inline: 16px, border: 2px solid transparent; añade .nav-item:focus-visible con outline: 3px solid rgb(37, 99, 235); outline-offset: 2px;; y @media (forced-colors: active) ajustando border-color: ButtonText; en .nav-item y outline-color: Highlight; en .nav-item:focus-visible.",
            "hint": "ButtonText y Highlight son colores del sistema CSS estándar para forced-colors.",
            "initialCode": ".toolbar { /* flex, gap 12px, padding-block 8px */ }\n.nav-item { /* inline-flex, min-height 44px, padding-inline 16px, border transparent */ }\n.nav-item:focus-visible { /* outline y outline-offset */ }\n/* @media (forced-colors: active) */",
            "expectedOutput": "getComputedStyle('#acciones').display === 'flex'\ngetComputedStyle('#acciones').paddingTop === '8px'\ngetBoundingClientRect('#a1').height >= 44\ngetComputedStyle('#a1').paddingLeft === '16px'\nmediaRuleExists('(forced-colors: active)') === true",
            "previewHtml": "<nav id=\"acciones\" class=\"toolbar\" dir=\"ltr\"><a id=\"a1\" class=\"nav-item\" href=\"#\">Inicio</a><a id=\"a2\" class=\"nav-item\" href=\"#\">Perfil</a></nav>",
            "referenceSolution": "#acciones { display: flex; padding-top: 8px; }\n#a1 { padding-left: 16px; }",
            "mustContain": [
              "display:",
              "padding-top:",
              "padding-left:"
            ],
            "mustNotContain": [
              "outline: none"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#acciones",
                  "property": "display",
                  "valueIncludes": "flex"
                },
                {
                  "selector": "#acciones",
                  "property": "padding-top",
                  "valueIncludes": "8px"
                },
                {
                  "selector": "#a1",
                  "property": "padding-left",
                  "valueIncludes": "16px"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Proyecto integrador — Mini sistema de diseño CSS puro con tokens, Grid y temas claro/oscuro",
      "type": "EXERCISE_GUIDED",
      "xpReward": 300,
      "content": {
        "context": "Al construir un producto propio sin depender de librerías externas, la clave del mantenimiento radica en unir todas las piezas en una arquitectura limpia: tokens en la base, capas ordenadas de cascada, diseño intrínseco con Grid/Flexbox y garantías de accesibilidad integradas desde el inicio.",
        "theory": "Un mini sistema de diseño en CSS puro sigue una estructura de cinco bloques coherentes: 1. Orden de cascada: @layer reset, tokens, layout, componentes, utilidades; al comienzo de la hoja. 2. Capa reset y tokens: box-sizing: border-box universal, color-scheme: light dark, tokens semánticos con light-dark() (--bg-superficie, --bg-tarjeta, --texto-principal, --borde, --acento) y escalas fluidas con clamp(). 3. Capa layout: retículas Grid automáticas (repeat(auto-fit, minmax(min(240px, 100%), 1fr))) y contenedores @container para tarjetas adaptables. 4. Capa componentes: tarjetas Flexbox en columna con pie fijo abajo (margin-top: auto), botones táctiles >= 44px, :focus-visible, propiedades lógicas y transiciones seguras (transform, opacity). 5. Capa utilidades y accesibilidad: clases auxiliares pequeñas y salvaguarda @media (prefers-reduced-motion: reduce) + @media (forced-colors: active).",
        "comparison": "- Mezclar reglas sueltas fuera de @layer con componentes en capas: rompe la previsibilidad del sistema; toda regla debe vivir dentro de su capa correspondiente. - Usar valores literales repetidos en componentes en vez de tokens: impide que el cambio de tema claro/oscuro funcione automáticamente. - Descuidar la accesibilidad al integrar componentes complejos: olvidar min-height: 44px, outline-offset o prefers-reduced-motion degrada la experiencia real del sistema.",
        "instructions": "Integrar en una arquitectura CSS pura y modular todos los pilares del curso: capas de cascada @layer, tokens semánticos en :root con color-scheme y light-dark(), retícula adaptable con CSS Grid y @container, componentes Flexbox accesibles con objetivos >= 44px y movimiento respetuoso con prefers-reduced-motion.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<div id=\"app-claro\" class=\"superficie\" data-theme=\"light\"><article class=\"tarjeta\"><h3 class=\"titulo\">Módulo</h3><button id=\"b-c\" class=\"btn\">Abrir</button></article></div><div id=\"app-oscuro\" class=\"superficie\" data-theme=\"dark\"><article class=\"tarjeta\"><h3 class=\"titulo\">Módulo</h3><button id=\"b-o\" class=\"btn\">Abrir</button></article></div>",
        "examples": [
          {
            "id": "css-u7-l3-example-1",
            "title": "Núcleo de tokens, capas y tema dual claro/oscuro",
            "explanation": "HTML de laboratorio: <div id=\"app-claro\" class=\"superficie\" data-theme=\"light\"><article class=\"tarjeta\"><h3 class=\"titulo\">Módulo</h3><button id=\"b-c\" class=\"btn\">Abrir</button></article></div><div id=\"app-oscuro\" class=\"superficie\" data-theme=\"dark\"><article class=\"tarjeta\"><h3 class=\"titulo\">Módulo</h3><button id=\"b-o\" class=\"btn\">Abrir</button></article></div>",
            "code": "@layer reset, tokens, componentes;\n\n@layer reset {\n  *, *::before, *::after { box-sizing: border-box; }\n}\n\n@layer tokens {\n  :root {\n    color-scheme: light dark;\n    --bg: light-dark(rgb(248, 250, 252), rgb(15, 23, 42));\n    --fg: light-dark(rgb(15, 23, 42), rgb(248, 250, 252));\n    --acento: light-dark(rgb(37, 99, 235), rgb(96, 165, 250));\n  }\n  [data-theme=\"light\"] { color-scheme: light; }\n  [data-theme=\"dark\"] { color-scheme: dark; }\n}\n\n@layer componentes {\n  .superficie { background-color: var(--bg); color: var(--fg); padding: 16px; }\n  .btn {\n    min-height: 44px;\n    padding-inline: 16px;\n    background-color: var(--acento);\n    color: rgb(255, 255, 255);\n  }\n}",
            "expectedOutput": "getComputedStyle('#app-claro').backgroundColor === 'rgb(248, 250, 252)'\ngetComputedStyle('#app-oscuro').backgroundColor === 'rgb(15, 23, 42)'\ngetBoundingClientRect('#b-c').height >= 44",
            "previewHtml": "<div id=\"app-claro\" class=\"superficie\" data-theme=\"light\"><article class=\"tarjeta\"><h3 class=\"titulo\">Módulo</h3><button id=\"b-c\" class=\"btn\">Abrir</button></article></div><div id=\"app-oscuro\" class=\"superficie\" data-theme=\"dark\"><article class=\"tarjeta\"><h3 class=\"titulo\">Módulo</h3><button id=\"b-o\" class=\"btn\">Abrir</button></article></div>"
          },
          {
            "id": "css-u7-l3-example-2",
            "title": "Retícula auto-fit con tarjetas Flexbox y foco accesible",
            "explanation": "HTML de laboratorio: <section id=\"grid\" class=\"grid-cards\" style=\"width: 520px;\"><article id=\"t1\" class=\"card\"><h4>A</h4><p>Corto</p><a id=\"a1\" class=\"accion\" href=\"#\">Ver</a></article><article id=\"t2\" class=\"card\"><h4>B</h4><p>Texto más largo en varias líneas</p><a id=\"a2\" class=\"accion\" href=\"#\">Ver</a></article></section>",
            "code": "@layer layout, componentes;\n\n@layer layout {\n  .grid-cards {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));\n    gap: 20px;\n  }\n}\n\n@layer componentes {\n  .card {\n    display: flex;\n    flex-direction: column;\n    padding: 16px;\n    border: 1px solid rgb(203, 213, 225);\n  }\n  .accion {\n    margin-top: auto;\n    display: inline-flex;\n    align-items: center;\n    min-height: 44px;\n    padding-inline: 14px;\n  }\n  .accion:focus-visible {\n    outline: 3px solid rgb(37, 99, 235);\n    outline-offset: 2px;\n  }\n}",
            "expectedOutput": "getComputedStyle('#grid').display === 'grid'\ngetBoundingClientRect('#t1').width === 250\nMath.round(getBoundingClientRect('#a1').bottom) === Math.round(getBoundingClientRect('#a2').bottom)\ngetBoundingClientRect('#a1').height >= 44",
            "previewHtml": "<section id=\"grid\" class=\"grid-cards\" style=\"width: 520px;\"><article id=\"t1\" class=\"card\"><h4>A</h4><p>Corto</p><a id=\"a1\" class=\"accion\" href=\"#\">Ver</a></article><article id=\"t2\" class=\"card\"><h4>B</h4><p>Texto más largo en varias líneas</p><a id=\"a2\" class=\"accion\" href=\"#\">Ver</a></article></section>"
          }
        ],
        "exercises": [
          {
            "id": "css-u7-l3-ex1",
            "title": "Base del sistema: capas y tokens duales con light-dark()",
            "prompt": "Sobre <div id=\"l\" class=\"shell\" data-theme=\"light\">Claro</div><div id=\"d\" class=\"shell\" data-theme=\"dark\">Oscuro</div>, declara @layer reset, tokens, componentes;. En reset, aplica box-sizing: border-box a . En tokens, define :root { color-scheme: light dark; --surface: light-dark(rgb(255, 255, 255), rgb(17, 24, 39)); --ink: light-dark(rgb(17, 24, 39), rgb(243, 244, 246)); } y [data-theme=\"light\"] / [data-theme=\"dark\"]. En componentes, estiliza .shell usando var(--surface) y var(--ink).",
            "hint": "Cambia únicamente color-scheme en [data-theme=\"light\"] y [data-theme=\"dark\"].",
            "initialCode": "/* @layer reset, tokens, componentes; */",
            "expectedOutput": "getComputedStyle('#l').boxSizing === 'border-box'\ngetComputedStyle('#l').backgroundColor === 'rgb(255, 255, 255)'\ngetComputedStyle('#d').backgroundColor === 'rgb(17, 24, 39)'\ngetComputedStyle('#d').color === 'rgb(243, 244, 246)'",
            "previewHtml": "<div id=\"l\" class=\"shell\" data-theme=\"light\">Claro</div><div id=\"d\" class=\"shell\" data-theme=\"dark\">Oscuro</div>",
            "referenceSolution": "#l { box-sizing: border-box; background-color: rgb(255, 255, 255); }\n#d { background-color: rgb(17, 24, 39); color: rgb(243, 244, 246); }",
            "mustContain": [
              "box-sizing:",
              "background-color:",
              "color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#l",
                  "property": "box-sizing",
                  "valueIncludes": "border-box"
                },
                {
                  "selector": "#l",
                  "property": "background-color",
                  "valueIncludes": "rgb(255, 255, 255)"
                },
                {
                  "selector": "#d",
                  "property": "background-color",
                  "valueIncludes": "rgb(17, 24, 39)"
                },
                {
                  "selector": "#d",
                  "property": "color",
                  "valueIncludes": "rgb(243, 244, 246)"
                }
              ]
            }
          },
          {
            "id": "css-u7-l3-ex2",
            "title": "Catálogo Grid con tarjetas flex alineadas y objetivos táctiles",
            "prompt": "Sobre <section id=\"cat\" class=\"catalogo\" style=\"width: 500px;\"><article class=\"tarjeta\"><h3>A</h3><p>Uno</p><button id=\"bt1\" class=\"btn\">Ir</button></article><article class=\"tarjeta\"><h3>B</h3><p>Descripción extensa de prueba</p><button id=\"bt2\" class=\"btn\">Ir</button></article></section>, en @layer layout configura .catalogo con display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 20px;. En @layer componentes, configura .tarjeta (display: flex; flex-direction: column; padding: 16px;) y .btn (margin-top: auto; min-width: 44px; min-height: 44px; padding-inline: 16px;).",
            "hint": "Recuerda incluir min-width: 44px; además de min-height: 44px;.",
            "initialCode": "@layer layout, componentes;\n\n/* Completa @layer layout y @layer componentes */",
            "expectedOutput": "getComputedStyle('#cat').display === 'grid'\ngetBoundingClientRect('#bt1').height >= 44\ngetBoundingClientRect('#bt1').width >= 44\nMath.round(getBoundingClientRect('#bt1').bottom) === Math.round(getBoundingClientRect('#bt2').bottom)",
            "previewHtml": "<section id=\"cat\" class=\"catalogo\" style=\"width: 500px;\"><article class=\"tarjeta\"><h3>A</h3><p>Uno</p><button id=\"bt1\" class=\"btn\">Ir</button></article><article class=\"tarjeta\"><h3>B</h3><p>Descripción extensa de prueba</p><button id=\"bt2\" class=\"btn\">Ir</button></article></section>",
            "referenceSolution": "#cat { display: grid; }",
            "mustContain": [
              "display:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#cat",
                  "property": "display",
                  "valueIncludes": "grid"
                }
              ]
            }
          },
          {
            "id": "css-u7-l3-ex3",
            "title": "Auditar y corregir sistema con fuga de cascada y accesibilidad incompleta",
            "prompt": "Sobre <div id=\"wrap\"><button id=\"b-sys\" class=\"btn-sys u-destacado\">Acción</button></div>, encapsula .btn-sys dentro de @layer componentes, declara @layer componentes, utilidades; arriba, corrige min-height de 32px a 44px, añade .btn-sys:focus-visible { outline: 3px solid rgb(37, 99, 235); outline-offset: 2px; } y añade @media (prefers-reduced-motion: reduce) { .btn-sys { transition: none; } }.",
            "hint": "Al mover .btn-sys dentro de @layer componentes, .u-destacado en @layer utilidades aplica su fondo verde automáticamente.",
            "initialCode": ".btn-sys {\n  min-height: 32px;\n  background-color: #cbd5e1;\n  transition: transform 200ms ease;\n}\n\n@layer utilidades {\n  .u-destacado {\n    background-color: #16a34a;\n  }\n}",
            "expectedOutput": "getComputedStyle('#b-sys').backgroundColor === 'rgb(22, 163, 74)'\ngetBoundingClientRect('#b-sys').height >= 44\nruleExists('.btn-sys:focus-visible', 'outline-offset') === true\nmediaRuleExists('(prefers-reduced-motion: reduce)') === true",
            "previewHtml": "<div id=\"wrap\"><button id=\"b-sys\" class=\"btn-sys u-destacado\">Acción</button></div>",
            "referenceSolution": "#b-sys { background-color: rgb(22, 163, 74); }",
            "mustContain": [
              "background-color:"
            ],
            "mustNotContain": [
              "32px"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#b-sys",
                  "property": "background-color",
                  "valueIncludes": "rgb(22, 163, 74)"
                }
              ]
            }
          },
          {
            "id": "css-u7-l3-ex4",
            "title": "Proyecto integrador completo del Mini Sistema de Diseño CSS puro",
            "prompt": "Sobre <main id=\"sys\" class=\"sistema\" data-theme=\"dark\" style=\"width: 540px;\"><section class=\"grid-sys\"><article id=\"card1\" class=\"card-sys\"><span class=\"tag-nueva\">Nueva</span><h4>Módulo 1</h4><a id=\"lnk1\" class=\"cta-sys\" href=\"#\">Entrar</a></article><article id=\"card2\" class=\"card-sys\"><h4>Módulo 2</h4><a id=\"lnk2\" class=\"cta-sys\" href=\"#\">Entrar</a></article></section></main>, implementa @layer reset, tokens, layout, componentes, utilidades;:",
            "hint": "Revisa cada una de las 5 capas en orden y coloca la media query prefers-reduced-motion dentro de @layer componentes o @layer utilidades.",
            "initialCode": "/* Mini sistema de diseño completo en CSS puro */",
            "expectedOutput": "getComputedStyle('#sys').backgroundColor === 'rgb(15, 23, 42)'\ngetComputedStyle('#card1').backgroundColor === 'rgb(30, 41, 59)'\ngetComputedStyle('#card1').borderTopColor === 'rgb(37, 99, 235)'\ngetComputedStyle('#card2').borderTopColor === 'rgba(0, 0, 0, 0)'\ngetBoundingClientRect('#lnk1').height >= 44\nMath.round(getBoundingClientRect('#lnk1').bottom) === Math.round(getBoundingClientRect('#lnk2').bottom)\nmediaRuleExists('(prefers-reduced-motion: reduce)') === true",
            "previewHtml": "<main id=\"sys\" class=\"sistema\" data-theme=\"dark\" style=\"width: 540px;\"><section class=\"grid-sys\"><article id=\"card1\" class=\"card-sys\"><span class=\"tag-nueva\">Nueva</span><h4>Módulo 1</h4><a id=\"lnk1\" class=\"cta-sys\" href=\"#\">Entrar</a></article><article id=\"card2\" class=\"card-sys\"><h4>Módulo 2</h4><a id=\"lnk2\" class=\"cta-sys\" href=\"#\">Entrar</a></article></section></main>",
            "referenceSolution": "#sys { background-color: rgb(15, 23, 42); }\n#card1 { background-color: rgb(30, 41, 59); border-top-color: rgb(37, 99, 235); }\n#card2 { border-top-color: rgba(0, 0, 0, 0); }",
            "mustContain": [
              "background-color:",
              "border-top-color:"
            ],
            "mustNotContain": [
              "!important"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#sys",
                  "property": "background-color",
                  "valueIncludes": "rgb(15, 23, 42)"
                },
                {
                  "selector": "#card1",
                  "property": "background-color",
                  "valueIncludes": "rgb(30, 41, 59)"
                },
                {
                  "selector": "#card1",
                  "property": "border-top-color",
                  "valueIncludes": "rgb(37, 99, 235)"
                },
                {
                  "selector": "#card2",
                  "property": "border-top-color",
                  "valueIncludes": "rgba(0, 0, 0, 0)"
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluación: Arquitectura CSS moderna sin frameworks",
    "description": "Examen práctico y teórico de Arquitectura CSS moderna sin frameworks.",
    "passingScore": 70,
    "xpReward": 350,
    "theoryQuestions": [
      {
        "id": "css-u7-q1",
        "prompt": "Dada la declaración @layer reset, base, utilidades;, si #cabecera .titulo está en @layer base y .destacado está en @layer utilidades, ¿cuál prevalece sobre el mismo elemento?",
        "options": [
          "A: #cabecera .titulo, por tener un ID en su selector.",
          "B: .destacado, porque el orden de @layer utilidades está por encima de @layer base, ganando antes de comparar especificidades internas.",
          "C: Ambos se cancelan y queda el color heredado.",
          "D: Depende del orden alfabético del nombre de la clase."
        ],
        "correctIndex": 0,
        "explanation": "En la cascada CSS, el orden de capas (@layer) tiene prioridad sobre la especificidad individual de los selectores contenidos en distintas capas."
      },
      {
        "id": "css-u7-q2",
        "prompt": "¿Qué sucede si escribes una regla suelta fuera de cualquier @layer en una hoja que ya utiliza @layer base, componentes, utilidades;?",
        "options": [
          "A: Tiene menor prioridad que @layer reset.",
          "B: Es ignorada por el navegador por sintaxis mixta.",
          "C: Las reglas normales fuera de @layer tienen mayor prioridad que todas las capas declaradas.",
          "D: Se fusiona automáticamente con @layer base."
        ],
        "correctIndex": 0,
        "explanation": "Los estilos no encapsulados en capas se sitúan en la capa implícita superior de la cascada normal, venciendo a cualquier @layer estándar."
      },
      {
        "id": "css-u7-q3",
        "prompt": "¿Qué selecciona la expresión .form-grupo:has(> input:invalid)?",
        "options": [
          "A: Al <input> inválido directamente.",
          "B: Al contenedor .form-grupo únicamente cuando tiene un hijo directo <input> en estado :invalid.",
          "C: A todos los hermanos anteriores de .form-grupo.",
          "D: A cualquier formulario vacío sin campos."
        ],
        "correctIndex": 0,
        "explanation": ":has() filtra al elemento de la izquierda (.form-grupo) comprobando la condición relacional descrita dentro de sus paréntesis."
      },
      {
        "id": "css-u7-q4",
        "prompt": "¿Por qué conviene añadir border: 2px solid transparent; en botones que en modo normal solo usan color de fondo?",
        "options": [
          "A: Porque aumenta la velocidad de transición CSS.",
          "B: Porque obliga al texto a centrarse sin Flexbox.",
          "C: Porque transparent oculta el botón completamente.",
          "D: Porque en modos de alto contraste (forced-colors: active), el sistema sustituye el fondo y pinta ese borde visible delimitando el área interactiva del botón."
        ],
        "correctIndex": 0,
        "explanation": "Al existir un border real (aunque sea transparente en modo normal), el modo de colores forzados del sistema lo vuelve visible automáticamente alrededor del botón."
      },
      {
        "id": "css-u7-q5",
        "prompt": "Si una página cambia de dir=\"ltr\" a dir=\"rtl\", ¿qué propiedad equivale automáticamente a border-left en LTR y a border-right en RTL?",
        "options": [
          "A: border-inline-start",
          "B: border-block-start",
          "C: border-inline-end",
          "D: border-block-end"
        ],
        "correctIndex": 0,
        "explanation": "El eje inline sigue el flujo del texto y su inicio (start) comienza a la izquierda en LTR y a la derecha en RTL."
      },
      {
        "id": "css-u7-q6",
        "prompt": "¿Cuál es la razón principal para combinar @layer, propiedades personalizadas en :root, light-dark(), Grid/Flexbox y prefers-reduced-motion en un sistema propio?",
        "options": [
          "A: Aumentar el peso de JavaScript necesario en cliente.",
          "B: Evitar el uso de HTML semántico.",
          "C: Lograr interfaces predecibles, responsivas, tematizables y accesibles usando exclusivamente estándares nativos del navegador sin dependencias externas.",
          "D: Reemplazar los selectores de clase por estilos en línea style=\"\"."
        ],
        "correctIndex": 0,
        "explanation": "CSS moderno nativo cubre tokens, capas de cascada, diseño intrínseco, temas y accesibilidad sin necesitar compiladores ni frameworks externos."
      }
    ],
    "practicalTasks": [
      {
        "id": "css-u7-p1",
        "title": "Capas @layer y tarjeta relacional con :has()",
        "prompt": "Sobre <div class=\"lista\"><article id=\"a1\" class=\"card\"><span class=\"pin\">Fijada</span><p>Nota 1</p></article><article id=\"a2\" class=\"card\"><p>Nota 2</p></article></div>, declara @layer base, componentes, estados;. En componentes, da a .card border: 2px solid rgb(203, 213, 225); padding-inline: 16px; padding-block: 12px;. En estados, estiliza .card:has(.pin) con border-color: rgb(37, 99, 235); background-color: rgb(239, 246, 255);.",
        "hint": ".card:has(.pin) va dentro de @layer estados.",
        "initialCode": "/* @layer base, componentes, estados y reglas */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<div class=\"lista\"><article id=\"a1\" class=\"card\"><span class=\"pin\">Fijada</span><p>Nota 1</p></article><article id=\"a2\" class=\"card\"><p>Nota 2</p></article></div>",
        "referenceSolution": ".card:has(.pin) { padding-inline: 16px; }\n.card:has(.pin) { padding-block: 12px; }\n@layer base, componentes, estados;",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ".card:has(.pin)",
              "property": "padding-inline",
              "valueIncludes": "16px"
            },
            {
              "selector": ".card:has(.pin)",
              "property": "padding-block",
              "valueIncludes": "12px"
            }
          ]
        },
        "mustContain": [
          "@layer base, componentes, estados",
          ".card:has(.pin)",
          "padding-inline: 16px",
          "padding-block: 12px"
        ],
        "mustNotContain": []
      },
      {
        "id": "css-u7-p2",
        "title": "Botón accesible internacionalizable (>= 44px, :focus-visible, forced-colors)",
        "prompt": "Sobre <div dir=\"rtl\"><button id=\"enviar\" class=\"btn-acc\">Enviar</button></div>, configura .btn-acc con display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; padding-inline: 18px; border: 2px solid transparent; border-inline-start: 4px solid rgb(22, 163, 74);, añade .btn-acc:focus-visible { outline: 3px solid rgb(37, 99, 235); outline-offset: 2px; } y @media (forced-colors: active) { .btn-acc { border-color: ButtonText; } .btn-acc:focus-visible { outline-color: Highlight; } }.",
        "hint": "Escribe border: 2px solid transparent; antes de border-inline-start: 4px solid rgb(22, 163, 74);.",
        "initialCode": "/* Botón táctil, lógico, foco visible y forced-colors */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "Sobre <div dir=\"rtl\"><button id=\"enviar\" class=\"btn-acc\">Enviar</button></div>",
        "referenceSolution": ".btn-acc { display:inline-flex; align-items:center; justify-content:center; min-width:44px; min-height:44px; padding-inline:18px; border:2px solid transparent; border-inline-start:4px solid rgb(22, 163, 74) } .btn-acc:focus-visible { outline:3px solid rgb(37, 99, 235); outline-offset:2px } @media (forced-colors:active) { .btn-acc { border-color:ButtonText } .btn-acc:focus-visible { outline-color:Highlight } }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ".btn-acc",
              "property": "display",
              "valueIncludes": "inline-flex"
            },
            {
              "selector": ".btn-acc",
              "property": "align-items",
              "valueIncludes": "center"
            },
            {
              "selector": ".btn-acc",
              "property": "justify-content",
              "valueIncludes": "center"
            },
            {
              "selector": ".btn-acc",
              "property": "min-width",
              "valueIncludes": "44px"
            },
            {
              "selector": ".btn-acc",
              "property": "min-height",
              "valueIncludes": "44px"
            },
            {
              "selector": ".btn-acc",
              "property": "padding-inline",
              "valueIncludes": "18px"
            },
            {
              "selector": ".btn-acc",
              "property": "border",
              "valueIncludes": "2px solid transparent"
            },
            {
              "selector": ".btn-acc",
              "property": "border-inline-start",
              "valueIncludes": "4px solid rgb(22,163,74)"
            },
            {
              "selector": ".btn-acc:focus-visible",
              "property": "outline",
              "valueIncludes": "3px solid rgb(37,99,235)"
            },
            {
              "selector": ".btn-acc:focus-visible",
              "property": "outline-offset",
              "valueIncludes": "2px"
            },
            {
              "selector": ".btn-acc",
              "property": "border-color",
              "valueIncludes": "ButtonText",
              "media": "(forced-colors:active)"
            },
            {
              "selector": ".btn-acc:focus-visible",
              "property": "outline-color",
              "valueIncludes": "Highlight",
              "media": "(forced-colors:active)"
            }
          ]
        },
        "mustContain": [
          "display:",
          "align-items:",
          "justify-content:",
          "min-width:",
          "min-height:",
          "padding-inline:",
          "border:",
          "border-inline-start:",
          "outline:",
          "outline-offset:",
          "border-color:",
          "outline-color:"
        ],
        "mustNotContain": [
          "outline: none"
        ]
      },
      {
        "id": "css-u7-p3",
        "title": "Mini sistema integrador: tokens, Grid, Flexbox y temas sincronizados",
        "prompt": "Sobre <section id=\"vista\" class=\"app\" data-theme=\"dark\" style=\"width: 500px;\"><div id=\"grid\" class=\"cards\"><article class=\"item\"><h4>Uno</h4><p>A</p><a id=\"link1\" class=\"btn\" href=\"#\">Ir</a></article><article class=\"item\"><h4>Dos</h4><p>Descripción más extensa</p><a id=\"link2\" class=\"btn\" href=\"#\">Ir</a></article></div></section>, implementa @layer tokens, layout, componentes;:",
        "hint": "Comprueba que --bg, --card y --fg usen light-dark(...) y [data-theme=\"dark\"] active color-scheme: dark;.",
        "initialCode": "/* Sistema completo en @layer tokens, layout, componentes */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "Sobre <section id=\"vista\" class=\"app\" data-theme=\"dark\" style=\"width: 500px;\"><div id=\"grid\" class=\"cards\"><article class=\"item\"><h4>Uno</h4><p>A</p><a id=\"link1\" class=\"btn\" href=\"#\">Ir</a></article><article class=\"item\"><h4>Dos</h4><p>Descripción más extensa</p><a id=\"link2\" class=\"btn\" href=\"#\">Ir</a></article></div></section>",
        "referenceSolution": "@layer tokens, layout, componentes; :root { color-scheme:light dark; --surface:light-dark(rgb(255,255,255), rgb(17,24,39)); --ink:light-dark(rgb(17,24,39), rgb(243,244,246)) } .app { color-scheme:light dark } .cards { display:grid; grid-template-columns:repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap:20px } .item { display:flex; flex-direction:column; padding:16px; background:var(--surface); color:var(--ink) } .btn { margin-top:auto; min-height:44px; min-width:44px }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ":root",
              "property": "color-scheme",
              "valueIncludes": "light dark"
            },
            {
              "selector": ":root",
              "property": "--surface",
              "valueIncludes": "light-dark(rgb(255,255,255), rgb(17,24,39))"
            },
            {
              "selector": ":root",
              "property": "--ink",
              "valueIncludes": "light-dark(rgb(17,24,39), rgb(243,244,246)) "
            },
            {
              "selector": ".app",
              "property": "color-scheme",
              "valueIncludes": "light dark"
            },
            {
              "selector": ".cards",
              "property": "display",
              "valueIncludes": "grid"
            },
            {
              "selector": ".cards",
              "property": "grid-template-columns",
              "valueIncludes": "repeat(auto-fit,minmax(min(200px,100%),1fr))"
            },
            {
              "selector": ".cards",
              "property": "gap",
              "valueIncludes": "20px"
            },
            {
              "selector": ".item",
              "property": "display",
              "valueIncludes": "flex"
            },
            {
              "selector": ".item",
              "property": "flex-direction",
              "valueIncludes": "column"
            },
            {
              "selector": ".item",
              "property": "padding",
              "valueIncludes": "16px"
            },
            {
              "selector": ".item",
              "property": "background",
              "valueIncludes": "var(--surface)"
            },
            {
              "selector": ".item",
              "property": "color",
              "valueIncludes": "var(--ink)"
            },
            {
              "selector": ".btn",
              "property": "margin-top",
              "valueIncludes": "auto"
            },
            {
              "selector": ".btn",
              "property": "min-height",
              "valueIncludes": "44px"
            },
            {
              "selector": ".btn",
              "property": "min-width",
              "valueIncludes": "44px"
            }
          ]
        },
        "mustContain": [
          "color-scheme:",
          "--surface:",
          "--ink:",
          "display:",
          "grid-template-columns:",
          "gap:",
          "flex-direction:",
          "padding:",
          "background:",
          "color:",
          "margin-top:",
          "min-height:",
          "min-width:"
        ],
        "mustNotContain": [
          "!important"
        ]
      }
    ]
  }
} as unknown as SectionSeed;
