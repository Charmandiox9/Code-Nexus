import type { SectionSeed } from '../types';

export const unit2 = {
  "concept": {
    "slug": "modelo-de-caja-y-unidades",
    "title": "Modelo de caja, unidades y flujo",
    "description": "Unidad 2: Modelo de caja, unidades y flujo.",
    "orderIndex": 2
  },
  "lessons": [
    {
      "title": "El modelo de caja y box-sizing: border-box (content, padding, border, margin y colapso de márgenes)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 140,
      "content": {
        "context": "Un clásico problema al maquetar columnas de 50% o tarjetas de 300px ocurre cuando añadir padding y border hace que la caja crezca más allá del ancho esperado y rompa la fila. Configurar box-sizing: border-box elimina esa fricción matemática.",
        "theory": "Todo elemento renderizado en CSS genera una caja rectangular formada de adentro hacia afuera por: 1. content: área interior donde viven el texto o hijos, controlada por width y height. 2. padding: relleno interno entre el contenido y el borde; toma el background-color del elemento. 3. border: contorno visible entre relleno y margen exterior (border: 2px solid #cbd5e1). 4. margin: espacio transparente exterior que separa la caja de elementos vecinos. Por defecto, CSS aplica box-sizing: content-box: si declaras width: 200px; padding: 20px; border: 5px solid;, el ancho total ocupado en pantalla será 200 + 202 + 52 = 250px. Al declarar box-sizing: border-box, width: 200px pasa a incluir contenido + relleno + borde, manteniendo la caja en exactamente 200px totales. Es buena práctica aplicarlo globalmente mediante , ::before, ::after { box-sizing: border-box; }. En el flujo vertical normal de bloques ocurre el colapso de márgenes: cuando dos párrafos consecutivos tienen margin-bottom: 24px y margin-top: 16px, la distancia resultante entre ambos no es 40px, sino el máximo de ambos: 24px. (En Flexbox y Grid los márgenes nunca colapsan).",
        "comparison": "- Calcular ancho sin considerar box-sizing: con content-box, dos cajas de width: 50% con padding: 16px suman más del 100% y se apilan. - Usar padding negativo: CSS permite margin negativo (para solapar), pero padding negativo es sintácticamente inválido y se ignora. - Esperar suma de márgenes verticales en flujo normal: entre bloques hermanos, 20px + 20px colapsan a 20px, no 40px.",
        "instructions": "Comprender las cuatro capas concéntricas de toda caja CSS (content, padding, border, margin), calcular el ancho total real bajo content-box frente a border-box y predecir cuándo ocurre el colapso de márgenes verticales.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<div id=\"c1\" class=\"caja clasica\">A</div><div id=\"c2\" class=\"caja moderna\">B</div>",
        "examples": [
          {
            "id": "css-u2-l1-example-1",
            "title": "Comparación directa de content-box vs border-box",
            "explanation": "HTML de laboratorio: <div id=\"c1\" class=\"caja clasica\">A</div><div id=\"c2\" class=\"caja moderna\">B</div>",
            "code": ".caja {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid rgb(51, 65, 85);\n}\n\n.clasica {\n  box-sizing: content-box;\n}\n\n.moderna {\n  box-sizing: border-box;\n}",
            "expectedOutput": "getBoundingClientRect('#c1').width === 250\ngetBoundingClientRect('#c2').width === 200",
            "previewHtml": "<div id=\"c1\" class=\"caja clasica\">A</div><div id=\"c2\" class=\"caja moderna\">B</div>"
          },
          {
            "id": "css-u2-l1-example-2",
            "title": "Colapso de márgenes verticales en bloques consecutivos",
            "explanation": "HTML de laboratorio: <div class=\"flujo\"><p id=\"b1\">Primero</p><p id=\"b2\">Segundo</p></div>",
            "code": ".flujo p {\n  margin: 0;\n  line-height: 20px;\n}\n\n#b1 {\n  margin-bottom: 24px;\n}\n\n#b2 {\n  margin-top: 16px;\n}",
            "expectedOutput": "Math.round(getBoundingClientRect('#b2').top - getBoundingClientRect('#b1').bottom) === 24",
            "previewHtml": "<div class=\"flujo\"><p id=\"b1\">Primero</p><p id=\"b2\">Segundo</p></div>"
          }
        ],
        "exercises": [
          {
            "id": "css-u2-l1-ex1",
            "title": "Fijar tamaño predecible con border-box",
            "prompt": "Sobre <div id=\"ficha\" class=\"tarjeta\">Ficha técnica</div>, configura .tarjeta con width: 240px, padding: 16px, border: 2px solid #0f172a y box-sizing: border-box para que su ancho total en pantalla sea exactamente 240px.",
            "hint": "Añade box-sizing: border-box; dentro de .tarjeta.",
            "initialCode": ".tarjeta {\n  width: 240px;\n  padding: 16px;\n  border: 2px solid #0f172a;\n  /* Añade box-sizing */\n}",
            "expectedOutput": "getComputedStyle('#ficha').boxSizing === 'border-box'\ngetBoundingClientRect('#ficha').width === 240",
            "previewHtml": "<div id=\"ficha\" class=\"tarjeta\">Ficha técnica</div>",
            "referenceSolution": "#ficha { box-sizing: border-box; }",
            "mustContain": [
              "box-sizing:"
            ],
            "mustNotContain": [
              "content-box"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#ficha",
                  "property": "box-sizing",
                  "valueIncludes": "border-box"
                }
              ]
            }
          },
          {
            "id": "css-u2-l1-ex2",
            "title": "Aplicar reinicio universal border-box y espaciado asimétrico",
            "prompt": "Sobre <section id=\"aviso\" class=\"banner\">Aviso</section>, aplica box-sizing: border-box a , ::before, ::after, y asigna a .banner un width: 300px, relleno 12px 24px (vertical 12px, horizontal 24px), borde 1px solid #cbd5e1 y margin-bottom: 20px.",
            "hint": "El shorthand de dos valores es padding: 12px 24px;.",
            "initialCode": "/* Reinicio global de box-sizing */\n\n.banner {\n  /* width, padding, border y margin-bottom */\n}",
            "expectedOutput": "getComputedStyle('#aviso').boxSizing === 'border-box'\ngetComputedStyle('#aviso').paddingTop === '12px'\ngetComputedStyle('#aviso').paddingLeft === '24px'\ngetComputedStyle('#aviso').marginBottom === '20px'\ngetBoundingClientRect('#aviso').width === 300",
            "previewHtml": "<section id=\"aviso\" class=\"banner\">Aviso</section>",
            "referenceSolution": "#aviso { box-sizing: border-box; padding-top: 12px; padding-left: 24px; margin-bottom: 20px; }",
            "mustContain": [
              "box-sizing:",
              "padding-top:",
              "padding-left:",
              "margin-bottom:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#aviso",
                  "property": "box-sizing",
                  "valueIncludes": "border-box"
                },
                {
                  "selector": "#aviso",
                  "property": "padding-top",
                  "valueIncludes": "12px"
                },
                {
                  "selector": "#aviso",
                  "property": "padding-left",
                  "valueIncludes": "24px"
                },
                {
                  "selector": "#aviso",
                  "property": "margin-bottom",
                  "valueIncludes": "20px"
                }
              ]
            }
          },
          {
            "id": "css-u2-l1-ex3",
            "title": "Depurar desbordamiento de ancho por content-box",
            "prompt": "Sobre <div class=\"marco\" style=\"width: 320px;\"><aside id=\"barra\" class=\"sidebar\">Menú</aside></div>, .sidebar tiene width: 100%; padding: 20px; border: 4px solid #334155; y desborda a 368px. Corrige .sidebar con box-sizing: border-box y elimina el padding negativo inválido de margin.",
            "hint": "Cambia content-box por border-box.",
            "initialCode": ".sidebar {\n  width: 100%;\n  padding: 20px;\n  border: 4px solid #334155;\n  box-sizing: content-box;\n  margin-top: 12px;\n}",
            "expectedOutput": "getComputedStyle('#barra').boxSizing === 'border-box'\ngetBoundingClientRect('#barra').width === 320",
            "previewHtml": "<div class=\"marco\" style=\"width: 320px;\"><aside id=\"barra\" class=\"sidebar\">Menú</aside></div>",
            "referenceSolution": "#barra { box-sizing: border-box; }",
            "mustContain": [
              "box-sizing:"
            ],
            "mustNotContain": [
              "content-box"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#barra",
                  "property": "box-sizing",
                  "valueIncludes": "border-box"
                }
              ]
            }
          },
          {
            "id": "css-u2-l1-ex4",
            "title": "Separación vertical controlada sin colapso inesperado",
            "prompt": "Sobre <div class=\"lista\"><article id=\"art1\" class=\"item\">Uno</article><article id=\"art2\" class=\"item\">Dos</article></div>, define box-sizing: border-box en .item, width: 280px, padding: 16px, border: 2px solid #94a3b8, margin-top: 10px y margin-bottom: 28px. Comprobarás cómo la separación vertical entre #art1 y #art2 colapsa a 28px.",
            "hint": "margin: 10px 0 28px 0; o margin-top: 10px; margin-bottom: 28px; junto con box-sizing: border-box;.",
            "initialCode": ".item {\n  /* Configura todas las propiedades del modelo de caja */\n}",
            "expectedOutput": "getBoundingClientRect('#art1').width === 280\ngetComputedStyle('#art1').paddingTop === '16px'\ngetComputedStyle('#art1').borderTopWidth === '2px'\nMath.round(getBoundingClientRect('#art2').top - getBoundingClientRect('#art1').bottom) === 28",
            "previewHtml": "<div class=\"lista\"><article id=\"art1\" class=\"item\">Uno</article><article id=\"art2\" class=\"item\">Dos</article></div>",
            "referenceSolution": "#art1 { padding-top: 16px; border-top-width: 2px; }",
            "mustContain": [
              "padding-top:",
              "border-top-width:"
            ],
            "mustNotContain": [
              "#art2"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#art1",
                  "property": "padding-top",
                  "valueIncludes": "16px"
                },
                {
                  "selector": "#art1",
                  "property": "border-top-width",
                  "valueIncludes": "2px"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Unidades absolutas vs relativas y clamp() (px, rem, em, %, dvh, ch, tipografía fluida con clamp())",
      "type": "EXERCISE_GUIDED",
      "xpReward": 160,
      "content": {
        "context": "Cuando un usuario aumenta el tamaño de fuente del navegador por accesibilidad, una interfaz fija en px ignora su preferencia; y en móviles, 100vh suele quedar recortado detrás de la barra de direcciones. Usar rem, ch, dvh y clamp() resuelve ambos problemas de raíz.",
        "theory": "Las unidades CSS se dividen en absolutas y relativas: - px (píxeles CSS): unidad absoluta respecto al diseño; ideal para detalles de precisión constante como border-width: 1px o outline-offset: 2px. - rem (root em): relativa al font-size del elemento raíz <html> (habitualmente 16px, por lo que 1.5rem = 24px). Es el estándar para tamaños de fuente y espaciados consistentes que respetan las preferencias del usuario. - em: relativa al font-size del propio elemento (o su padre cuando se usa en font-size). Útil para que el padding de un botón escale proporcionalmente con su propio tamaño de texto. - %: relativa a la dimensión del bloque contenedor (p. ej. width: 50%). - ch: equivale al ancho del glifo \"0\" de la fuente activa. Definir max-width: 65ch en párrafos asegura líneas cómodas de entre 55 y 75 caracteres. - dvh (dynamic viewport height): equivale al 1% del alto dinámico actual del viewport, adaptándose en tiempo real cuando aparecen o se ocultan barras de navegador en teléfonos (superando a vh). La función matemática clamp(min, ideal, max) acota un valor fluido entre un límite inferior y uno superior: por ejemplo font-size: clamp(1.25rem, 2.5vw + 0.75rem, 2.5rem); crece suavemente con el ancho de pantalla sin volverse ilegible en móviles ni gigantesco en monitores ultraanchos.",
        "comparison": "- Anidar em en listas multinivel: si cada li tiene font-size: 0.9em, al tercer nivel el texto se encoge exponencialmente (0.9 × 0.9 × 0.9); usa rem para evitar multiplicaciones en cascada. - Usar clamp(1rem, 3vw, 2rem) sin base rem en el centro: un término puro en vw sin componente rem (como 2vw + 1rem) puede impedir que el zoom del navegador escale el texto correctamente. - Escribir 100vh en pantallas de bienvenida móviles: puede provocar scroll no deseado bajo la barra superior del navegador; prefiere min-height: 100dvh.",
        "instructions": "Elegir la unidad adecuada para cada propósito (px en bordes finos, rem en tipografía y espaciado escalable, em en componentes proporcionales a su fuente, ch para ancho de lectura óptimo, dvh para altura móvil segura) y construir escalas fluidas con clamp(mín, preferido, máx).",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<html style=\"font-size: 16px;\"><div id=\"caja\" class=\"alerta\">Texto</div></html>",
        "examples": [
          {
            "id": "css-u2-l2-example-1",
            "title": "Escala rem vs em en componente",
            "explanation": "HTML de laboratorio: <html style=\"font-size: 16px;\"><div id=\"caja\" class=\"alerta\">Texto</div></html>",
            "code": ".alerta {\n  font-size: 1.25rem;\n  padding: 1em;\n}",
            "expectedOutput": "getComputedStyle('#caja').fontSize === '20px'\ngetComputedStyle('#caja').paddingTop === '20px'",
            "previewHtml": "<html style=\"font-size: 16px;\"><div id=\"caja\" class=\"alerta\">Texto</div></html>"
          },
          {
            "id": "css-u2-l2-example-2",
            "title": "Tipografía fluida acotada con clamp()",
            "explanation": "HTML de laboratorio: <h1 id=\"hero\">Diseño fluido</h1><p id=\"lectura\">Párrafo editorial de longitud controlada.</p>",
            "code": "#hero {\n  font-size: clamp(1.5rem, 2vw + 1rem, 3rem);\n}\n\n#lectura {\n  max-width: 60ch;\n}",
            "expectedOutput": "parseFloat(getComputedStyle('#hero').fontSize) >= 24\nparseFloat(getComputedStyle('#hero').fontSize) <= 48\ngetComputedStyle('#lectura').maxWidth === '60ch' || parseFloat(getComputedStyle('#lectura').maxWidth) > 0",
            "previewHtml": "<h1 id=\"hero\">Diseño fluido</h1><p id=\"lectura\">Párrafo editorial de longitud controlada.</p>"
          }
        ],
        "exercises": [
          {
            "id": "css-u2-l2-ex1",
            "title": "Convertir tamaño fijo a rem",
            "prompt": "Con html { font-size: 16px; }, estiliza <h2 id=\"sub\">Capítulo</h2> para que tenga font-size: 1.5rem (24px) y margin-bottom: 0.75rem (12px).",
            "hint": "1.5 × 16 = 24px y 0.75 × 16 = 12px.",
            "initialCode": "html {\n  font-size: 16px;\n}\n\nh2 {\n  /* Usa rem para font-size y margin-bottom */\n}",
            "expectedOutput": "getComputedStyle('#sub').fontSize === '24px'\ngetComputedStyle('#sub').marginBottom === '12px'",
            "previewHtml": "<main><article class=\"preview-card\"><h1>Vista previa</h1><p>Contenido del laboratorio.</p></article></main>",
            "referenceSolution": "#sub { font-size: 24px; margin-bottom: 12px; }",
            "mustContain": [
              "font-size:",
              "margin-bottom:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#sub",
                  "property": "font-size",
                  "valueIncludes": "24px"
                },
                {
                  "selector": "#sub",
                  "property": "margin-bottom",
                  "valueIncludes": "12px"
                }
              ]
            }
          },
          {
            "id": "css-u2-l2-ex2",
            "title": "Contenedor de lectura óptimo en ch y altura en dvh",
            "prompt": "Sobre <section id=\"portada\" class=\"hero\"><p id=\"resumen\" class=\"editorial\">Texto largo de bienvenida.</p></section>, configura .hero con min-height: 100dvh y .editorial con max-width: 65ch.",
            "hint": "Declara min-height: 100dvh; en .hero y max-width: 65ch; en .editorial.",
            "initialCode": ".hero {\n  /* Altura mínima en dvh */\n}\n\n.editorial {\n  /* Ancho máximo en ch */\n}",
            "expectedOutput": "getComputedStyle('#portada').minHeight.endsWith('px') && parseFloat(getComputedStyle('#portada').minHeight) > 0\ncssRuleValue('.hero', 'min-height') === '100dvh'\ncssRuleValue('.editorial', 'max-width') === '65ch'",
            "previewHtml": "Sobre <section id=\"portada\" class=\"hero\"><p id=\"resumen\" class=\"editorial\">Texto largo de bienvenida.</p></section>",
            "referenceSolution": ".hero { min-height: 100dvh; }\n.editorial { max-width: 65ch; }",
            "mustContain": [
              "min-height:",
              "max-width:"
            ],
            "mustNotContain": [
              "100vh"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".hero",
                  "property": "min-height",
                  "valueIncludes": "100dvh"
                },
                {
                  "selector": ".editorial",
                  "property": "max-width",
                  "valueIncludes": "65ch"
                }
              ]
            }
          },
          {
            "id": "css-u2-l2-ex3",
            "title": "Corregir encogimiento compuesto de em en listas anidadas",
            "prompt": "Con html { font-size: 16px; }, en <ul class=\"menu\"><li>Nivel 1<ul><li id=\"n2\">Nivel 2</li></ul></li></ul>, la regla .menu li { font-size: 0.75em; } encoge #n2 a 9px (16 × 0.75 × 0.75). Cámbiala a rem para que ambos niveles mantengan exactamente 14px (0.875rem).",
            "hint": "Reemplaza 0.75em por 0.875rem.",
            "initialCode": "html {\n  font-size: 16px;\n}\n\n.menu li {\n  font-size: 0.75em;\n}",
            "expectedOutput": "getComputedStyle('#n2').fontSize === '14px'",
            "previewHtml": "<ul class=\"menu\"><li>Nivel 1<ul><li id=\"n2\">Nivel 2</li></ul></li></ul>",
            "referenceSolution": "#n2 { font-size: 14px; }",
            "mustContain": [
              "font-size:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#n2",
                  "property": "font-size",
                  "valueIncludes": "14px"
                }
              ]
            }
          },
          {
            "id": "css-u2-l2-ex4",
            "title": "Título fluido con clamp() y botón proporcional en em",
            "prompt": "Con html { font-size: 16px; } y en un viewport de 1000px, estiliza <h1 id=\"titulo-fluido\">Guía</h1><button id=\"cta\" class=\"pill\">Ir</button> definiendo en #titulo-fluido font-size: clamp(1.5rem, 2vw + 1rem, 2.75rem) y en .pill font-size: 1.25rem y padding: 0.5em 1.5em.",
            "hint": "En .pill, 0.5em de 20px son 10px y 1.5em son 30px.",
            "initialCode": "html {\n  font-size: 16px;\n}\n\n#titulo-fluido {\n  /* clamp fluido */\n}\n\n.pill {\n  /* font-size en rem y padding proporcional en em */\n}",
            "expectedOutput": "getComputedStyle('#titulo-fluido').fontSize === '36px'\ngetComputedStyle('#cta').fontSize === '20px'\ngetComputedStyle('#cta').paddingTop === '10px'\ngetComputedStyle('#cta').paddingLeft === '30px'",
            "previewHtml": "<main><article class=\"preview-card\"><h1>Vista previa</h1><p>Contenido del laboratorio.</p></article></main>",
            "referenceSolution": "#titulo-fluido { font-size: 36px; }\n#cta { font-size: 20px; padding-top: 10px; padding-left: 30px; }",
            "mustContain": [
              "font-size:",
              "padding-top:",
              "padding-left:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#titulo-fluido",
                  "property": "font-size",
                  "valueIncludes": "36px"
                },
                {
                  "selector": "#cta",
                  "property": "font-size",
                  "valueIncludes": "20px"
                },
                {
                  "selector": "#cta",
                  "property": "padding-top",
                  "valueIncludes": "10px"
                },
                {
                  "selector": "#cta",
                  "property": "padding-left",
                  "valueIncludes": "30px"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Modos de visualización (display: block, inline, inline-block, none) y desbordamiento (overflow, text-overflow)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 160,
      "content": {
        "context": "Saber por qué un <span> ignora width y margin-top o cómo truncar nombres largos de archivos sin romper la tarjeta de un panel evita los bugs visuales más frecuentes en interfaces de datos.",
        "theory": "La propiedad display define el rol de participación de una caja en el flujo de maquetación: - block: inicia en una nueva línea, se estira al 100% del ancho disponible por defecto y respeta width, height, padding y margin en los cuatro lados (<div>, <p>, <section>). - inline: fluye dentro de la línea de texto sin provocar saltos; ignora width, height, margin-top y margin-bottom (<span>, <a>, <strong>). - inline-block: fluye en línea junto a otros elementos vecinos, pero sí respeta width, height, padding y margin verticales, útil para insignias o enlaces-botón cuando no se usa Flexbox. - none: retira el elemento completamente del árbol de renderizado (no ocupa espacio ni es accesible). Para ocultarlo visualmente conservando su espacio se usa visibility: hidden. Cuando el contenido supera las dimensiones fijas de su caja, interviene overflow: - visible (defecto): el contenido sobresale del borde. - hidden / clip: recorta lo que excede (clip además impide el desplazamiento programático). - auto: muestra barras de desplazamiento solo cuando el contenido realmente desborda. Para truncar una línea de texto con puntos suspensivos (...), se requieren tres declaraciones coordinadas: white-space: nowrap; overflow: hidden; text-overflow: ellipsis;.",
        "comparison": "- Intentar fijar width: 120px en un <a> o <span>: con display: inline el navegador ignora la propiedad; requiere inline-block o block. - Aplicar text-overflow: ellipsis por sí solo: sin white-space: nowrap y overflow: hidden el texto simplemente salta de línea y nunca se trunca. - Confundir display: none con opacity: 0: opacity: 0 sigue ocupando espacio y capturando clics; display: none elimina la caja del flujo.",
        "instructions": "Distinguir cómo se comportan las cajas en el flujo normal según display (block, inline, inline-block, none) y controlar contenido que excede su contenedor mediante overflow (hidden, auto, clip) y truncado de una línea con text-overflow: ellipsis.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<span id=\"s1\" class=\"en-linea\">A</span><span id=\"s2\" class=\"bloque-linea\">B</span>",
        "examples": [
          {
            "id": "css-u2-l3-example-1",
            "title": "inline vs inline-block con dimensiones explícitas",
            "explanation": "HTML de laboratorio: <span id=\"s1\" class=\"en-linea\">A</span><span id=\"s2\" class=\"bloque-linea\">B</span>",
            "code": ".en-linea {\n  display: inline;\n  width: 140px;\n}\n\n.bloque-linea {\n  display: inline-block;\n  width: 140px;\n  height: 40px;\n}",
            "expectedOutput": "getComputedStyle('#s1').display === 'inline'\ngetBoundingClientRect('#s1').width < 140\ngetComputedStyle('#s2').display === 'inline-block'\ngetBoundingClientRect('#s2').width === 140\ngetBoundingClientRect('#s2').height === 40",
            "previewHtml": "<span id=\"s1\" class=\"en-linea\">A</span><span id=\"s2\" class=\"bloque-linea\">B</span>"
          },
          {
            "id": "css-u2-l3-example-2",
            "title": "Truncado limpio con text-overflow: ellipsis",
            "explanation": "HTML de laboratorio: <p id=\"ruta\" class=\"truncar\">/var/log/sistema/produccion/archivo-muy-largo.log</p>",
            "code": ".truncar {\n  width: 180px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}",
            "expectedOutput": "getComputedStyle('#ruta').overflow === 'hidden'\ngetComputedStyle('#ruta').textOverflow === 'ellipsis'\ngetComputedStyle('#ruta').whiteSpace === 'nowrap'\ngetBoundingClientRect('#ruta').width === 180",
            "previewHtml": "<p id=\"ruta\" class=\"truncar\">/var/log/sistema/produccion/archivo-muy-largo.log</p>"
          }
        ],
        "exercises": [
          {
            "id": "css-u2-l3-ex1",
            "title": "Convertir enlace en botón de línea con inline-block",
            "prompt": "Sobre <nav><a id=\"lnk\" class=\"chip\" href=\"#\">CSS</a></nav>, haz que .chip sea inline-block con width: 120px y padding: 8px 12px.",
            "hint": "Agrega display: inline-block;, width: 120px; y padding: 8px 12px;.",
            "initialCode": ".chip {\n  box-sizing: border-box;\n  /* display, width y padding */\n}",
            "expectedOutput": "getComputedStyle('#lnk').display === 'inline-block'\ngetBoundingClientRect('#lnk').width === 120",
            "previewHtml": "<nav><a id=\"lnk\" class=\"chip\" href=\"#\">CSS</a></nav>",
            "referenceSolution": "#lnk { display: inline-block; }",
            "mustContain": [
              "display:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#lnk",
                  "property": "display",
                  "valueIncludes": "inline-block"
                }
              ]
            }
          },
          {
            "id": "css-u2-l3-ex2",
            "title": "Ocultar panel sin espacio residual y activar desplazamiento automático",
            "prompt": "Sobre <div id=\"oculto\" class=\"cerrado\">Secreto</div><div id=\"consola\" class=\"visor\">Líneas...</div>, oculta .cerrado del flujo con display: none y configura .visor con height: 120px y desplazamiento vertical automático (overflow-y: auto).",
            "hint": "Usa display: none; en .cerrado y height: 120px; overflow-y: auto; en .visor.",
            "initialCode": ".cerrado {\n  /* Oculta completamente */\n}\n\n.visor {\n  /* Altura fija y overflow-y */\n}",
            "expectedOutput": "getComputedStyle('#oculto').display === 'none'\ngetBoundingClientRect('#oculto').height === 0\ngetComputedStyle('#consola').overflowY === 'auto'\ngetComputedStyle('#consola').height === '120px'",
            "previewHtml": "<div id=\"oculto\" class=\"cerrado\">Secreto</div><div id=\"consola\" class=\"visor\">Líneas...</div>",
            "referenceSolution": "#oculto { display: none; }\n#consola { overflow-y: auto; height: 120px; }",
            "mustContain": [
              "display:",
              "overflow-y:",
              "height:"
            ],
            "mustNotContain": [
              "visibility: hidden"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#oculto",
                  "property": "display",
                  "valueIncludes": "none"
                },
                {
                  "selector": "#consola",
                  "property": "overflow-y",
                  "valueIncludes": "auto"
                },
                {
                  "selector": "#consola",
                  "property": "height",
                  "valueIncludes": "120px"
                }
              ]
            }
          },
          {
            "id": "css-u2-l3-ex3",
            "title": "Reparar truncado roto por falta de nowrap y overflow",
            "prompt": "Sobre <span id=\"usuario\" class=\"nombre-corto\">Alejandra Rodríguez Castellanos</span>, la regla actual solo define display: block, width: 150px y text-overflow: ellipsis, por lo que el texto envuelve en varias líneas. Añade las dos propiedades faltantes para truncarlo en una sola línea.",
            "hint": "Agrega white-space: nowrap; y overflow: hidden;.",
            "initialCode": ".nombre-corto {\n  display: block;\n  width: 150px;\n  text-overflow: ellipsis;\n}",
            "expectedOutput": "getComputedStyle('#usuario').whiteSpace === 'nowrap'\ngetComputedStyle('#usuario').overflow === 'hidden'\ngetComputedStyle('#usuario').textOverflow === 'ellipsis'",
            "previewHtml": "<span id=\"usuario\" class=\"nombre-corto\">Alejandra Rodríguez Castellanos</span>",
            "referenceSolution": "#usuario { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
            "mustContain": [
              "white-space:",
              "overflow:",
              "text-overflow:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#usuario",
                  "property": "white-space",
                  "valueIncludes": "nowrap"
                },
                {
                  "selector": "#usuario",
                  "property": "overflow",
                  "valueIncludes": "hidden"
                },
                {
                  "selector": "#usuario",
                  "property": "text-overflow",
                  "valueIncludes": "ellipsis"
                }
              ]
            }
          },
          {
            "id": "css-u2-l3-ex4",
            "title": "Barra compacta de etiquetas en línea y bloque de código recortado",
            "prompt": "Sobre <div class=\"registro\"><span id=\"tag\" class=\"badge\">LOG</span><pre id=\"salida\" class=\"codigo\">linea1\\nlinea2\\nlinea3</pre></div>, estiliza .badge como inline-block con padding: 4px 10px y margin-bottom: 8px, y estiliza .codigo como block con width: 260px, height: 80px, box-sizing: border-box y overflow: auto.",
            "hint": "Incluye box-sizing: border-box; en .codigo para respetar los 260px y 80px.",
            "initialCode": ".badge {\n  /* inline-block, padding y margin-bottom */\n}\n\n.codigo {\n  /* block, dimensiones, border-box y overflow */\n}",
            "expectedOutput": "getComputedStyle('#tag').display === 'inline-block'\ngetComputedStyle('#tag').marginBottom === '8px'\ngetComputedStyle('#salida').display === 'block'\ngetComputedStyle('#salida').overflow === 'auto'\ngetBoundingClientRect('#salida').width === 260\ngetBoundingClientRect('#salida').height === 80",
            "previewHtml": "<div class=\"registro\"><span id=\"tag\" class=\"badge\">LOG</span><pre id=\"salida\" class=\"codigo\">linea1\\nlinea2\\nlinea3</pre></div>",
            "referenceSolution": "#tag { display: inline-block; margin-bottom: 8px; }\n#salida { display: block; overflow: auto; }",
            "mustContain": [
              "display:",
              "margin-bottom:",
              "overflow:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#tag",
                  "property": "display",
                  "valueIncludes": "inline-block"
                },
                {
                  "selector": "#tag",
                  "property": "margin-bottom",
                  "valueIncludes": "8px"
                },
                {
                  "selector": "#salida",
                  "property": "display",
                  "valueIncludes": "block"
                },
                {
                  "selector": "#salida",
                  "property": "overflow",
                  "valueIncludes": "auto"
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluación: Modelo de caja, unidades y flujo",
    "description": "Examen práctico y teórico de Modelo de caja, unidades y flujo.",
    "passingScore": 70,
    "xpReward": 200,
    "theoryQuestions": [
      {
        "id": "css-u2-q1",
        "prompt": "Una tarjeta tiene box-sizing: content-box; width: 300px; padding: 15px; border: 5px solid black;. ¿Cuál será su ancho total renderizado en píxeles?",
        "options": [
          "A: 300px",
          "B: 320px",
          "C: 340px",
          "D: 310px"
        ],
        "correctIndex": 0,
        "explanation": "Bajo content-box se suman contenido (300), relleno izquierdo y derecho (15 + 15 = 30) y bordes (5 + 5 = 10), totalizando 340px."
      },
      {
        "id": "css-u2-q2",
        "prompt": "Dos bloques hermanos consecutivos en flujo normal tienen margin-bottom: 30px en el primero y margin-top: 20px en el segundo. ¿Qué distancia vertical los separa?",
        "options": [
          "A: 30px",
          "B: 50px",
          "C: 20px",
          "D: 10px"
        ],
        "correctIndex": 0,
        "explanation": "En flujo vertical normal de bloques, los márgenes positivos adyacentes colapsan al mayor de ambos (max(30, 20) = 30px)."
      },
      {
        "id": "css-u2-q3",
        "prompt": "¿Qué unidad conviene aplicar en max-width de un artículo editorial para limitar las líneas a ~65 caracteres independientemente del diseño?",
        "options": [
          "A: dvh",
          "B: ch",
          "C: %",
          "D: vw"
        ],
        "correctIndex": 0,
        "explanation": "1ch representa el ancho del carácter \"0\" de la fuente en uso, permitiendo fijar longitudes óptimas de lectura como 65ch."
      },
      {
        "id": "css-u2-q4",
        "prompt": "¿Por qué span { width: 200px; margin-top: 30px; } no produce el tamaño ni separación vertical esperados?",
        "options": [
          "A: Porque span solo acepta unidades en %.",
          "B: Porque margin-top está prohibido en HTML5.",
          "C: Porque span es display: inline por defecto e ignora width, height y márgenes verticales.",
          "D: Porque requiere box-sizing: content-box."
        ],
        "correctIndex": 0,
        "explanation": "Las cajas inline se adaptan al flujo de texto y omiten dimensiones explícitas y márgenes superiores/inferiores; requieren inline-block o block."
      },
      {
        "id": "css-u2-q5",
        "prompt": "Además de text-overflow: ellipsis, ¿qué dos propiedades son indispensables para truncar una sola línea con puntos suspensivos?",
        "options": [
          "A: display: inline y visibility: hidden",
          "B: word-break: break-all y overflow: visible",
          "C: overflow: scroll y height: auto",
          "D: white-space: nowrap y overflow: hidden"
        ],
        "correctIndex": 0,
        "explanation": "white-space: nowrap impide el salto de línea y overflow: hidden recorta el excedente para que text-overflow: ellipsis dibuje ...."
      }
    ],
    "practicalTasks": [
      {
        "id": "css-u2-p1",
        "title": "Caja estable con border-box, rem y ch",
        "prompt": "Con html { font-size: 16px; }, estiliza <article id=\"nota\" class=\"post\">Artículo breve</article> aplicando box-sizing: border-box, width: 20rem, max-width: 60ch, padding: 1.25rem y border: 2px solid #cbd5e1.",
        "hint": "20rem = 320px y 1.25rem = 20px cuando html mide 16px.",
        "initialCode": "html {\n  font-size: 16px;\n}\n\n.post {\n  /* Completa caja en rem y ch con border-box */\n}",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><article class=\"preview-card\"><h1>Vista previa</h1><p>Contenido del laboratorio.</p></article></main>",
        "referenceSolution": "html{box-sizing:border-box}",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": "html",
              "property": "box-sizing",
              "valueIncludes": "border-box"
            }
          ]
        },
        "mustContain": [
          "box-sizing:"
        ],
        "mustNotContain": [
          "320px",
          "20px"
        ]
      },
      {
        "id": "css-u2-p2",
        "title": "Tarjeta de resumen con insignia inline-block y título truncado",
        "prompt": "Sobre <div class=\"resumen\"><span id=\"cat\" class=\"etiqueta\">CSS</span><h3 id=\"tit\" class=\"titulo-largo\">Especificación técnica de maquetación moderna</h3></div>, configura .etiqueta como inline-block con width: 90px y padding: 4px 8px, y .titulo-largo con width: 200px, white-space: nowrap, overflow: hidden y text-overflow: ellipsis.",
        "hint": "Añade box-sizing: border-box; en .etiqueta para que padding no sume al ancho de 90px.",
        "initialCode": "/* Configura .etiqueta y .titulo-largo */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "Sobre <div class=\"resumen\"><span id=\"cat\" class=\"etiqueta\">CSS</span><h3 id=\"tit\" class=\"titulo-largo\">Especificación técnica de maquetación moderna</h3></div>",
        "referenceSolution": ".etiqueta { display: inline-block; width: 90px; padding: 4px 8px; }\n.titulo-largo { width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ".etiqueta",
              "property": "display",
              "valueIncludes": "inline-block"
            },
            {
              "selector": ".etiqueta",
              "property": "width",
              "valueIncludes": "90px"
            },
            {
              "selector": ".etiqueta",
              "property": "padding",
              "valueIncludes": "4px 8px"
            },
            {
              "selector": ".titulo-largo",
              "property": "width",
              "valueIncludes": "200px"
            },
            {
              "selector": ".titulo-largo",
              "property": "white-space",
              "valueIncludes": "nowrap"
            },
            {
              "selector": ".titulo-largo",
              "property": "overflow",
              "valueIncludes": "hidden"
            },
            {
              "selector": ".titulo-largo",
              "property": "text-overflow",
              "valueIncludes": "ellipsis"
            }
          ]
        },
        "mustContain": [
          "display:",
          "width:",
          "padding:",
          "white-space:",
          "overflow:",
          "text-overflow:"
        ],
        "mustNotContain": [
          "#cat",
          "#tit"
        ]
      }
    ]
  }
} as unknown as SectionSeed;
