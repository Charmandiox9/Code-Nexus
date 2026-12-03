import type { SectionSeed } from '../types';

export const unit6 = {
  "concept": {
    "slug": "accesibilidad-y-seo-html",
    "title": "Accesibilidad web y SEO técnico",
    "description": "Valida el dominio de navegación por teclado (skip links, tabindex), reglas de ARIA (aria-current, aria-expanded, aria-live, aria-labelledby), metadatos SEO (description, canonical, robots, og:, twitter:) y datos estructurados JSON-LD.",
    "orderIndex": 6
  },
  "lessons": [
    {
      "title": "Landmarks, salto al contenido y orden lógico de foco",
      "type": "EXERCISE_GUIDED",
      "xpReward": 190,
      "content": {
        "context": "Quien navega únicamente con la tecla Tab en un portal con 20 enlaces en la cabecera tendría que pulsar Tab 20 veces en cada página nueva para llegar al artículo. Un enlace de salto al inicio del <body> conectado al <main id=\"contenido-principal\"> resuelve este obstáculo en una sola pulsación.",
        "theory": "La navegación por teclado y lectores de pantalla se apoya en tres prácticas fundamentales: 1. Enlace de salto al contenido (skip link): es el primer elemento enfocable dentro de <body> (<a href=\"#contenido-principal\" class=\"skip-link\">Saltar al contenido principal</a>) y apunta directamente a <main id=\"contenido-principal\" tabindex=\"-1\"> (o <main id=\"contenido-principal\">). Añadir tabindex=\"-1\" al <main> garantiza que el foco de teclado entre al área principal en todos los navegadores al activar el enlace. 2. Landmarks diferenciados: cuando existen dos elementos <nav> (por ejemplo, menú superior y paginación en el pie), cada uno debe recibir un nombre distinto con aria-label (aria-label=\"Navegación principal\" y aria-label=\"Enlaces legales\") para que no aparezcan como dos regiones idénticas. 3. Gestión segura de tabindex: - tabindex=\"0\": inserta un elemento no interactivo (como un contenedor con scroll) en el orden natural del DOM. - tabindex=\"-1\": hace el elemento enfocable únicamente de forma programática o mediante anclas #id, sin aparecer en la secuencia de Tab. - Prohibido tabindex=\"1\" o valores positivos: rompen el orden visual y secuencial del documento, creando saltos caóticos para el usuario.",
        "comparison": "- Usar tabindex=\"1\", tabindex=\"2\", etc.: altera artificialmente el orden de tabulación y desorienta a quien navega por teclado; organiza siempre el HTML en el orden lógico real. - Usar un <div tabindex=\"0\"> como si fuera un <button>: un <div> con tabindex=\"0\" no responde a Enter/Espacio ni anuncia rol de botón; usa <button type=\"button\"> nativo. - Tener varios <nav> sin aria-label: el usuario escucha \"navegación\" dos veces sin saber cuál es la cabecera y cuál la paginación.",
        "instructions": "Facilitar la navegación por teclado mediante un enlace de salto al contenido (skip link), nombrar regiones repetidas (<nav aria-label=\"...\">), distinguir los usos legítimos de tabindex=\"0\" y tabindex=\"-1\" y evitar valores positivos de tabindex.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u6-l1-example-1",
            "title": "Skip link y landmarks nombrados",
            "explanation": "Cabecera con enlace de salto directo al <main> y dos <nav> diferenciados con aria-label.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Portal Documental</title>\n</head>\n<body>\n  <a href=\"#contenido-principal\" class=\"skip-link\">Saltar al contenido principal</a>\n  <header>\n    <nav aria-label=\"Navegación principal\">\n      <ul>\n        <li><a href=\"inicio.html\">Inicio</a></li>\n        <li><a href=\"manual.html\">Manual</a></li>\n      </ul>\n    </nav>\n  </header>\n  <main id=\"contenido-principal\" tabindex=\"-1\">\n    <h1>Guía de referencia</h1>\n    <p>Contenido principal accesible desde la primera pulsación.</p>\n  </main>\n  <footer>\n    <nav aria-label=\"Navegación legal\">\n      <ul>\n        <li><a href=\"privacidad.html\">Privacidad</a></li>\n      </ul>\n    </nav>\n  </footer>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: body > a:first-child[href=\"#contenido-principal\"] | nav[0][aria-label=\"Navegación principal\"] | main#contenido-principal[tabindex=\"-1\"] | nav[1][aria-label=\"Navegación legal\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u6-l1-example-2",
            "title": "Región desplazable enfocable sin tabindex positivo",
            "explanation": "Uso correcto de tabindex=\"0\" en un contenedor con scroll y botones nativos ordenados naturalmente en el DOM.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Orden de Foco</title>\n</head>\n<body>\n  <main>\n    <h1>Registro de cambios</h1>\n    <div role=\"region\" aria-label=\"Historial de versiones\" tabindex=\"0\">\n      <p>v2.1 — Mejoras en contraste y navegación por teclado.</p>\n    </div>\n    <button type=\"button\">Anterior</button>\n    <button type=\"button\">Siguiente</button>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: div[role=\"region\"][aria-label=\"Historial de versiones\"][tabindex=\"0\"] | 2 button[type=\"button\"] sin tabindex positivos",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u6-l1-ex1",
            "title": "Añadir enlace de salto al contenido",
            "prompt": "Agrega antes de <header> el enlace <a href=\"#contenido\" class=\"skip-link\">Saltar al contenido</a> y añade id=\"contenido\" y tabindex=\"-1\" a la etiqueta <main>.",
            "hint": "Coloca <a href=\"#contenido\" class=\"skip-link\">Saltar al contenido</a> en la primera línea y <main id=\"contenido\" tabindex=\"-1\">.",
            "initialCode": "<!-- Agrega aquí el skip link -->\n<header>\n  <nav aria-label=\"Menú superior\">\n    <a href=\"index.html\">Inicio</a>\n  </nav>\n</header>\n<main>\n  <h1>Artículo del día</h1>\n  <p>Lectura accesible por teclado.</p>\n</main>",
            "expectedOutput": "DOM verificado: a.skip-link[href=\"#contenido\"] antes de header | main#contenido[tabindex=\"-1\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><a href=\"#principal\" class=\"skip-link\">Ir al contenido</a><main id=\"principal\" tabindex=\"-1\"><h1>Contenido principal</h1><p>Documentación de apoyo.</p></main></body></html>",
            "mustContain": [
              "class=\"skip-link\"",
              "tabindex=\"-1\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "body > a",
                  "minCount": 1,
                  "attr": {
                    "href": "#principal",
                    "class": "skip-link"
                  }
                },
                {
                  "selector": "body > main",
                  "minCount": 1,
                  "attr": {
                    "id": "principal",
                    "tabindex": "-1"
                  }
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Contenido principal"
                },
                {
                  "selector": "main > p",
                  "minCount": 1,
                  "textIncludes": "Documentación de apoyo."
                }
              ]
            }
          },
          {
            "id": "html-u6-l1-ex2",
            "title": "Diferenciar dos regiones <nav> con aria-label",
            "prompt": "Esta página tiene dos <nav> sin nombre. Agrega aria-label=\"Navegación principal\" al <nav> dentro de <header> y aria-label=\"Navegación secundaria\" al <nav> dentro de <footer>.",
            "hint": "Agrega el atributo aria-label=\"...\" dentro de cada etiqueta de apertura <nav>.",
            "initialCode": "<header>\n  <nav>\n    <a href=\"cursos.html\">Cursos</a>\n  </nav>\n</header>\n<main>\n  <h1>Catálogo</h1>\n</main>\n<footer>\n  <nav>\n    <a href=\"contacto.html\">Contacto</a>\n  </nav>\n</footer>",
            "expectedOutput": "DOM verificado: header > nav[aria-label=\"Navegación principal\"] | footer > nav[aria-label=\"Navegación secundaria\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><header><nav aria-label=\"Navegación principal\"><ul><li><a href=\"inicio.html\">Inicio</a></li></ul></nav></header><main><h1>Portal del curso</h1></main><footer><nav aria-label=\"Navegación secundaria\"><a href=\"contacto.html\">Contacto</a></nav></footer></body></html>",
            "mustContain": [],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "header > nav",
                  "minCount": 1,
                  "attr": {
                    "aria-label": "Navegación principal"
                  }
                },
                {
                  "selector": "ul > li",
                  "minCount": 1,
                  "textIncludes": "Inicio"
                },
                {
                  "selector": "li > a",
                  "minCount": 1,
                  "attr": {
                    "href": "inicio.html"
                  }
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Portal del curso"
                },
                {
                  "selector": "footer > nav",
                  "minCount": 1,
                  "attr": {
                    "aria-label": "Navegación secundaria"
                  }
                },
                {
                  "selector": "nav > a",
                  "minCount": 1,
                  "attr": {
                    "href": "contacto.html"
                  }
                }
              ]
            }
          },
          {
            "id": "html-u6-l1-ex3",
            "title": "Eliminar tabindex positivos y falso botón en <div>",
            "prompt": "Corrige este formulario de acciones: elimina los atributos tabindex=\"2\" y tabindex=\"1\" para respetar el orden natural, y convierte el <div tabindex=\"3\" role=\"button\"> en un botón nativo <button type=\"button\">Cancelar</button>.",
            "hint": "Quita tabindex=\"2\" y tabindex=\"1\", y reescribe el <div> como <button type=\"button\">Cancelar</button>.",
            "initialCode": "<main>\n  <h1>Confirmar envío</h1>\n  <a href=\"detalle.html\" tabindex=\"2\">Ver detalle</a>\n  <button type=\"submit\" tabindex=\"1\">Enviar</button>\n  <div tabindex=\"3\" role=\"button\">Cancelar</div>\n</main>",
            "expectedOutput": "DOM verificado: 0 elementos con tabindex>0 | div=0 | button[0][type=\"submit\"]=\"Enviar\" | button[1][type=\"button\"]=\"Cancelar\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Acciones de envío</title></head><body><main><h1>Confirmar envío</h1><a href=\"detalle.html\">Ver detalle</a><button type=\"submit\">Enviar</button><button type=\"button\">Cancelar</button></main></body></html>",
            "mustContain": [
              "<a href=\"detalle.html\">Ver detalle</a>",
              "<button type=\"submit\">Enviar</button>",
              "<button type=\"button\">Cancelar</button>"
            ],
            "mustNotContain": [
              "tabindex=\"1\"",
              "tabindex=\"2\"",
              "tabindex=\"3\"",
              "<div"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "a[href=\"detalle.html\"]",
                  "minCount": 1
                },
                {
                  "selector": "button[type=\"submit\"]",
                  "minCount": 1,
                  "textIncludes": "Enviar"
                },
                {
                  "selector": "button[type=\"button\"]",
                  "minCount": 1,
                  "textIncludes": "Cancelar"
                },
                {
                  "selector": "div",
                  "maxCount": 0
                },
                {
                  "selector": "[tabindex=\"1\"]",
                  "maxCount": 0
                },
                {
                  "selector": "[tabindex=\"2\"]",
                  "maxCount": 0
                },
                {
                  "selector": "[tabindex=\"3\"]",
                  "maxCount": 0
                }
              ]
            }
          },
          {
            "id": "html-u6-l1-ex4",
            "title": "Esquema completo de landmarks con skip link y región enfocable",
            "prompt": "Construye una página con: 1) <a href=\"#principal\" class=\"skip-link\">Ir al contenido</a>; 2) <header><nav aria-label=\"Menú del sitio\"><a href=\"inicio.html\">Inicio</a></nav></header>; 3) <main id=\"principal\" tabindex=\"-1\"><h1>Documentación</h1><div role=\"region\" aria-label=\"Código de ejemplo\" tabindex=\"0\"><pre><code>hola=1</code></pre></div></main>; 4) <footer><nav aria-label=\"Enlaces del pie\"><a href=\"aviso.html\">Aviso</a></nav></footer>.",
            "hint": "Mantén <a href=\"#principal\"> antes de <header>, y pon tabindex=\"-1\" en <main> y tabindex=\"0\" en el <div> de la región desplazable.",
            "initialCode": "<!-- Construye la estructura completa de landmarks y foco aquí -->",
            "expectedOutput": "DOM verificado: skip-link -> main#principal[tabindex=\"-1\"] | 2 nav con aria-label distintos | div[role=\"region\"][tabindex=\"0\"] > pre > code",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><a href=\"#principal\" class=\"skip-link\">Ir al contenido</a><header><nav aria-label=\"Menú del sitio\"><a href=\"inicio.html\">Inicio</a></nav></header><main id=\"principal\" tabindex=\"-1\"><h1>Documentación</h1><div role=\"region\" aria-label=\"Código de ejemplo\" tabindex=\"0\"><pre><code>hola=1</code></pre></div></main><footer><nav aria-label=\"Enlaces del pie\"><a href=\"aviso.html\">Aviso</a></nav></footer></body></html>",
            "mustContain": [
              "href=\"#principal\"",
              "id=\"principal\"",
              "tabindex=\"-1\"",
              "role=\"region\"",
              "tabindex=\"0\"",
              "aria-label=\"Enlaces del pie\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "body > a",
                  "minCount": 1,
                  "attr": {
                    "href": "#principal",
                    "class": "skip-link"
                  }
                },
                {
                  "selector": "header > nav",
                  "minCount": 1,
                  "attr": {
                    "aria-label": "Menú del sitio"
                  }
                },
                {
                  "selector": "nav > a",
                  "minCount": 1,
                  "attr": {
                    "href": "inicio.html"
                  }
                },
                {
                  "selector": "body > main",
                  "minCount": 1,
                  "attr": {
                    "id": "principal",
                    "tabindex": "-1"
                  }
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Documentación"
                },
                {
                  "selector": "main > div",
                  "minCount": 1,
                  "attr": {
                    "role": "region",
                    "aria-label": "Código de ejemplo",
                    "tabindex": "0"
                  }
                },
                {
                  "selector": "footer > nav",
                  "minCount": 1,
                  "attr": {
                    "aria-label": "Enlaces del pie"
                  }
                },
                {
                  "selector": "nav > a",
                  "minCount": 1,
                  "attr": {
                    "href": "aviso.html"
                  }
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Fundamentos prácticos de ARIA",
      "type": "EXERCISE_GUIDED",
      "xpReward": 200,
      "content": {
        "context": "ARIA (Accessible Rich Internet Applications) no cambia el comportamiento visual ni de teclado de un elemento, solo informa al árbol de accesibilidad. Usarlo mal (como poner role=\"button\" en un <span> o aria-label donde ya hay HTML nativo) empeora la experiencia; usarlo bien comunica estados dinámicos como menús desplegados o alertas en vivo.",
        "theory": "La Primera Regla de ARIA establece: si existe un elemento o atributo HTML5 nativo con la semántica y comportamiento que necesitas, úsalo en lugar de recrearlo con <div> + role. Por ejemplo, <button> ya trae rol, foco y teclado integrados; <nav> ya equivale a role=\"navigation\". Cuando HTML nativo no basta para expresar un estado o relación, usamos atributos ARIA esenciales: - aria-current=\"page\": en un enlace de navegación (<a href=\"guia.html\" aria-current=\"page\">Guía</a>), indica cuál es la página activa actual. - aria-label y aria-labelledby: definen el nombre accesible. Si hay un texto visible en el DOM que sirve de título (como un <h2>), prefiere aria-labelledby=\"id-titulo\" antes que duplicar texto con aria-label. - aria-expanded=\"false\" / \"true\" + aria-controls=\"id-panel\": en un <button> disparador, comunica si un menú o acordeón controlado está contraído o desplegado. - aria-live=\"polite\" (anuncia cambios cuando el usuario termina su tarea actual) vs aria-live=\"assertive\" (interrumpe inmediatamente para errores críticos o alertas urgentes), comúnmente en un contenedor de estado como <div role=\"status\" aria-live=\"polite\">.",
        "comparison": "- Agregar role=\"navigation\" a <nav> o role=\"main\" a <main>: es redundante e innecesario en HTML5 moderno. - Sobrescribir el texto visible con un aria-label distinto: si el botón dice \"Buscar\" y pones aria-label=\"Enviar consulta\", confundes a quien usa control por voz (\"Clic en Buscar\" fallará). - Abusar de aria-live=\"assertive\" para avisos informativos: interrumpe bruscamente la lectura de pantalla; reserva assertive para alertas urgentes y usa polite para confirmaciones normales.",
        "instructions": "Aplicar correctamente la Primera Regla de ARIA (preferir HTML5 nativo antes que roles ARIA) y utilizar atributos clave de estado y etiquetado (aria-label, aria-labelledby, aria-expanded, aria-controls, aria-live=\"polite\" / \"assertive\", aria-current=\"page\").",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u6-l2-example-1",
            "title": "Navegación con página activa y botón desplegable",
            "explanation": "Barra de navegación con aria-current=\"page\" y control de menú con aria-expanded y aria-controls.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Barra con Estado ARIA</title>\n</head>\n<body>\n  <header>\n    <nav aria-label=\"Navegación principal\">\n      <ul>\n        <li><a href=\"inicio.html\">Inicio</a></li>\n        <li><a href=\"documentos.html\" aria-current=\"page\">Documentos</a></li>\n      </ul>\n    </nav>\n    <button type=\"button\" aria-expanded=\"false\" aria-controls=\"panel-filtros\">Filtros</button>\n    <section id=\"panel-filtros\" hidden>\n      <h2>Opciones de filtrado</h2>\n      <p>Fecha y categoría.</p>\n    </section>\n  </header>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: nav > ul > li > a[aria-current=\"page\"]=\"Documentos\" | button[aria-expanded=\"false\"][aria-controls=\"panel-filtros\"] -> section#panel-filtros[hidden]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u6-l2-example-2",
            "title": "Región viva aria-live y sección con aria-labelledby",
            "explanation": "Notificación de guardado no intrusiva (polite) y bloque etiquetado por referencia a su <h2>.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Notificaciones Accesibles</title>\n</head>\n<body>\n  <main>\n    <section aria-labelledby=\"titulo-estado\">\n      <h2 id=\"titulo-estado\">Estado de sincronización</h2>\n      <div role=\"status\" aria-live=\"polite\">\n        Cambios guardados hace 1 minuto.\n      </div>\n    </section>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: section[aria-labelledby=\"titulo-estado\"] > h2#titulo-estado | div[role=\"status\"][aria-live=\"polite\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u6-l2-ex1",
            "title": "Marcar página actual con aria-current=\"page\"",
            "prompt": "En el menú siguiente, el usuario se encuentra actualmente en Guía. Añade aria-current=\"page\" al enlace <a href=\"guia.html\">Guía</a>.",
            "hint": "Agrega aria-current=\"page\" dentro de <a href=\"guia.html\">.",
            "initialCode": "<nav aria-label=\"Navegación del curso\">\n  <ul>\n    <li><a href=\"inicio.html\">Inicio</a></li>\n    <li><a href=\"guia.html\">Guía</a></li>\n    <li><a href=\"ejercicios.html\">Ejercicios</a></li>\n  </ul>\n</nav>",
            "expectedOutput": "DOM verificado: a[href=\"guia.html\"][aria-current=\"page\"]=\"Guía\" | otros enlaces sin aria-current",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><nav aria-label=\"Navegación del curso\"><ul><li><a href=\"inicio.html\">Inicio</a></li><li><a href=\"guia.html\" aria-current=\"page\">Guía</a></li><li><a href=\"ejercicios.html\">Ejercicios</a></li></ul></nav></body></html>",
            "mustContain": [
              "href=\"guia.html\" aria-current=\"page\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": []
            }
          },
          {
            "id": "html-u6-l2-ex2",
            "title": "Botón de menú con aria-expanded y aria-controls",
            "prompt": "Completa el <button type=\"button\"> añadiendo aria-expanded=\"false\" y aria-controls=\"menu-opciones\" para vincularlo con <div id=\"menu-opciones\" hidden>.",
            "hint": "Añade aria-expanded=\"false\" aria-controls=\"menu-opciones\" en <button type=\"button\">.",
            "initialCode": "<button type=\"button\">Mostrar opciones</button>\n<div id=\"menu-opciones\" hidden>\n  <ul>\n    <li><a href=\"#perfil\">Perfil</a></li>\n    <li><a href=\"#salir\">Salir</a></li>\n  </ul>\n</div>",
            "expectedOutput": "DOM verificado: button[type=\"button\"][aria-expanded=\"false\"][aria-controls=\"menu-opciones\"] -> div#menu-opciones[hidden]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><button type=\"button\" aria-expanded=\"false\" aria-controls=\"menu-opciones\">Mostrar opciones</button><div id=\"menu-opciones\" hidden><p>Opciones disponibles</p></div></body></html>",
            "mustContain": [
              "aria-expanded=\"false\"",
              "aria-controls=\"menu-opciones\"",
              "id=\"menu-opciones\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "body > button",
                  "minCount": 1,
                  "attr": {
                    "type": "button",
                    "aria-expanded": "false",
                    "aria-controls": "menu-opciones"
                  }
                },
                {
                  "selector": "body > button",
                  "minCount": 1,
                  "textIncludes": "Mostrar opciones"
                },
                {
                  "selector": "body > div",
                  "minCount": 1,
                  "attr": {
                    "id": "menu-opciones",
                    "hidden": ""
                  }
                },
                {
                  "selector": "div > p",
                  "minCount": 1,
                  "textIncludes": "Opciones disponibles"
                }
              ]
            }
          },
          {
            "id": "html-u6-l2-ex3",
            "title": "Aplicar Primera Regla de ARIA y suavizar aria-live",
            "prompt": "Este fragmento viola la Primera Regla de ARIA y abusa de assertive: convierte <div role=\"navigation\" aria-label=\"Menú\"> en <nav aria-label=\"Menú\">, convierte <div role=\"button\" tabindex=\"0\">Actualizar</div> en <button type=\"button\">Actualizar</button>, y cambia aria-live=\"assertive\" por aria-live=\"polite\" en el mensaje informativo de estado.",
            "hint": "Cambia el primer <div> a <nav>, el segundo a <button type=\"button\"> sin tabindex, y ajusta assertive a polite.",
            "initialCode": "<div role=\"navigation\" aria-label=\"Menú\">\n  <a href=\"panel.html\" aria-current=\"page\">Panel</a>\n</div>\n<div role=\"button\" tabindex=\"0\">Actualizar</div>\n<div role=\"status\" aria-live=\"assertive\">Datos actualizados correctamente.</div>",
            "expectedOutput": "DOM verificado: nav[aria-label=\"Menú\"] (sin role=\"navigation\") | button[type=\"button\"]=\"Actualizar\" | div[role=\"status\"][aria-live=\"polite\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><nav aria-label=\"Menú\"><a href=\"inicio.html\">Inicio</a></nav><button type=\"button\">Actualizar</button><div role=\"status\" aria-live=\"polite\">Contenido actualizado</div></body></html>",
            "mustContain": [
              "<button type=\"button\">Actualizar</button>",
              "aria-live=\"polite\""
            ],
            "mustNotContain": [
              "role=\"navigation\"",
              "role=\"button\"",
              "aria-live=\"assertive\""
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "body > nav",
                  "minCount": 1,
                  "attr": {
                    "aria-label": "Menú"
                  }
                },
                {
                  "selector": "nav > a",
                  "minCount": 1,
                  "attr": {
                    "href": "inicio.html"
                  }
                },
                {
                  "selector": "body > button",
                  "minCount": 1,
                  "attr": {
                    "type": "button"
                  }
                },
                {
                  "selector": "body > button",
                  "minCount": 1,
                  "textIncludes": "Actualizar"
                },
                {
                  "selector": "body > div",
                  "minCount": 1,
                  "attr": {
                    "role": "status",
                    "aria-live": "polite"
                  }
                }
              ]
            }
          },
          {
            "id": "html-u6-l2-ex4",
            "title": "Barra de herramientas y panel de avisos ARIA",
            "prompt": "Construye una cabecera y sección principal: <nav aria-label=\"Secciones\"><a href=\"resumen.html\" aria-current=\"page\">Resumen</a></nav>; debajo, <section aria-labelledby=\"tit-ayuda\"><h2 id=\"tit-ayuda\">Ayuda rápida</h2><button type=\"button\" aria-expanded=\"false\" aria-controls=\"ayuda-texto\">Ver pasos</button><div id=\"ayuda-texto\" hidden><p>Pulsa Tab para avanzar.</p></div><div role=\"status\" aria-live=\"polite\">Listo para consulta.</div></section>.",
            "hint": "Revisa que tit-ayuda y ayuda-texto coincidan exactamente entre atributos aria- e id.",
            "initialCode": "<!-- Construye nav y section con atributos ARIA solicitados -->",
            "expectedOutput": "DOM verificado: nav[aria-label=\"Secciones\"] > a[aria-current=\"page\"] | section[aria-labelledby=\"tit-ayuda\"] > (h2#tit-ayuda, button[aria-expanded=\"false\"][aria-controls=\"ayuda-texto\"], div#ayuda-texto[hidden], div[role=\"status\"][aria-live=\"polite\"])",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><nav aria-label=\"Secciones\"><a href=\"resumen.html\" aria-current=\"page\">Resumen</a></nav><section aria-labelledby=\"tit-ayuda\"><h2 id=\"tit-ayuda\">Ayuda rápida</h2><button type=\"button\" aria-expanded=\"false\" aria-controls=\"ayuda-texto\">Ver pasos</button><div id=\"ayuda-texto\" hidden><p>Pulsa Tab para avanzar.</p></div><div role=\"status\" aria-live=\"polite\">Listo para consulta.</div></section></body></html>",
            "mustContain": [
              "aria-current=\"page\"",
              "aria-labelledby=\"tit-ayuda\"",
              "id=\"tit-ayuda\"",
              "aria-expanded=\"false\"",
              "aria-controls=\"ayuda-texto\"",
              "aria-live=\"polite\""
            ],
            "mustNotContain": [
              "role=\"navigation\""
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "body > nav",
                  "minCount": 1,
                  "attr": {
                    "aria-label": "Secciones"
                  }
                },
                {
                  "selector": "nav > a",
                  "minCount": 1,
                  "attr": {
                    "href": "resumen.html",
                    "aria-current": "page"
                  }
                },
                {
                  "selector": "body > section",
                  "minCount": 1,
                  "attr": {
                    "aria-labelledby": "tit-ayuda"
                  }
                },
                {
                  "selector": "section > h2",
                  "minCount": 1,
                  "attr": {
                    "id": "tit-ayuda"
                  }
                },
                {
                  "selector": "section > h2",
                  "minCount": 1,
                  "textIncludes": "Ayuda rápida"
                },
                {
                  "selector": "section > button",
                  "minCount": 1,
                  "attr": {
                    "type": "button",
                    "aria-expanded": "false",
                    "aria-controls": "ayuda-texto"
                  }
                },
                {
                  "selector": "section > button",
                  "minCount": 1,
                  "textIncludes": "Ver pasos"
                },
                {
                  "selector": "section > div",
                  "minCount": 1,
                  "attr": {
                    "id": "ayuda-texto",
                    "hidden": ""
                  }
                },
                {
                  "selector": "div > p",
                  "minCount": 1,
                  "textIncludes": "Pulsa Tab para avanzar."
                },
                {
                  "selector": "section > div",
                  "minCount": 1,
                  "attr": {
                    "role": "status",
                    "aria-live": "polite"
                  }
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Metadatos SEO esenciales, canonical y tarjetas sociales",
      "type": "EXERCISE_GUIDED",
      "xpReward": 200,
      "content": {
        "context": "Cuando compartes una URL en mensajería o redes sociales, o cuando un buscador muestra un resultado, la tarjeta de vista previa y el fragmento descriptivo provienen directamente de las etiquetas <meta> y <link> ubicadas en <head>. Sin rel=\"canonical\", la misma página accesible con parámetros de consulta puede tratarse como contenido duplicado.",
        "theory": "Dentro de <head>, el SEO técnico en HTML5 descansa en cuatro bloques claros: 1. Título y descripción: - <title>: título único y específico de la página (idealmente alrededor de 50–60 caracteres). - <meta name=\"description\" content=\"...\">: resumen claro del contenido de la página (alrededor de 140–160 caracteres) utilizado frecuentemente como extracto bajo el enlace en resultados de búsqueda. 2. URL canónica y rastreo: - <link rel=\"canonical\" href=\"https://ejemplo.org/ruta\">: indica a los buscadores cuál es la URL oficial preferida cuando existen variantes con parámetros o rutas alternativas. - <meta name=\"robots\" content=\"index, follow\"> (o noindex, nofollow en páginas privadas/internas). 3. Open Graph (property=\"og:...\"): - og:title, og:description, og:type (p. ej. \"article\" o \"website\"), og:url y og:image controlan la tarjeta enriquecida al compartir el enlace. 4. Tarjetas de Twitter/X (name=\"twitter:...\"): - twitter:card (p. ej. \"summarylargeimage\"), twitter:title y twitter:description.",
        "comparison": "- Usar name=\"og:title\" en vez de property=\"og:title\": el protocolo Open Graph utiliza el atributo property, no name (aunque Twitter Cards sí usa name=\"twitter:...\"). - Poner una URL relativa en rel=\"canonical\" o og:image: deben usar URL absolutas con protocolo completo (https://...) para evitar ambigüedades entre dominios. - Usar la misma <meta name=\"description\"> genérica en todo el sitio: cada página debe describir su propio contenido específico.",
        "instructions": "Configurar los metadatos técnicos dentro de <head> para indexación y compartición social: <title> único, <meta name=\"description\">, <link rel=\"canonical\">, <meta name=\"robots\"> y etiquetas Open Graph (og:) y Twitter/X (twitter:).",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u6-l3-example-1",
            "title": "<head> SEO completo para artículo técnico",
            "explanation": "Metadatos completos de búsqueda, canonical y tarjetas Open Graph + Twitter con URL absolutas.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Guía de Tablas Accesibles en HTML5 | CodeNexus</title>\n  <meta name=\"description\" content=\"Aprende a estructurar tablas HTML5 con caption, thead, tbody y scope para lectores de pantalla.\">\n  <meta name=\"robots\" content=\"index, follow\">\n  <link rel=\"canonical\" href=\"https://ejemplo.org/guias/tablas-accesibles\">\n  <meta property=\"og:type\" content=\"article\">\n  <meta property=\"og:title\" content=\"Guía de Tablas Accesibles en HTML5\">\n  <meta property=\"og:description\" content=\"Estructuras tabulares claras con caption, scope y headers.\">\n  <meta property=\"og:url\" content=\"https://ejemplo.org/guias/tablas-accesibles\">\n  <meta property=\"og:image\" content=\"https://ejemplo.org/img/tablas-og.png\">\n  <meta name=\"twitter:card\" content=\"summary_large_image\">\n</head>\n<body>\n  <main>\n    <h1>Guía de Tablas Accesibles en HTML5</h1>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: head > (title, meta[name=\"description\"], meta[name=\"robots\"], link[rel=\"canonical\"][href^=\"https://\"], 5 meta[property^=\"og:\"], meta[name=\"twitter:card\"])",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u6-l3-example-2",
            "title": "Página interna marcada como noindex",
            "explanation": "Configuración típica de página de resultados internos o confirmación que no debe aparecer en buscadores públicos.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Resultados de búsqueda interna</title>\n  <meta name=\"description\" content=\"Listado temporal de resultados filtrados dentro del catálogo.\">\n  <meta name=\"robots\" content=\"noindex, follow\">\n</head>\n<body>\n  <main>\n    <h1>Resultados de búsqueda</h1>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: head > (title, meta[name=\"description\"], meta[name=\"robots\"][content=\"noindex, follow\"])",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u6-l3-ex1",
            "title": "Añadir descripción SEO y URL canónica",
            "prompt": "Completa el <head> agregando <meta name=\"description\" content=\"Curso práctico de HTML5 semántico y accesible desde cero.\"> y <link rel=\"canonical\" href=\"https://ejemplo.org/curso-html\">.",
            "hint": "<meta> y <link> son etiquetas vacías que van dentro de <head>.",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Curso de HTML5 Semántico</title>\n  <!-- Agrega meta description y link canonical aquí -->\n</head>\n<body>\n  <main><h1>Curso de HTML5 Semántico</h1></main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: head > meta[name=\"description\"] + link[rel=\"canonical\"][href=\"https://ejemplo.org/curso-html\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Curso de HTML5 Semántico</title><meta name=\"description\" content=\"Curso práctico de HTML5 semántico y accesible desde cero.\"><link rel=\"canonical\" href=\"https://ejemplo.org/curso-html\"></head><body><main><h1>Curso de HTML5 Semántico</h1></main></body></html>",
            "mustContain": [
              "name=\"description\"",
              "rel=\"canonical\"",
              "href=\"https://ejemplo.org/curso-html\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "charset": "UTF-8"
                  }
                },
                {
                  "selector": "head > title",
                  "minCount": 1,
                  "textIncludes": "Curso de HTML5 Semántico"
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "name": "description",
                    "content": "Curso práctico de HTML5 semántico y accesible desde cero."
                  }
                },
                {
                  "selector": "head > link",
                  "minCount": 1,
                  "attr": {
                    "rel": "canonical",
                    "href": "https://ejemplo.org/curso-html"
                  }
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Curso de HTML5 Semántico"
                }
              ]
            }
          },
          {
            "id": "html-u6-l3-ex2",
            "title": "Tarjeta Open Graph básica",
            "prompt": "Añade dentro de <head> cuatro etiquetas Open Graph: og:type (\"website\"), og:title (\"Manual de Accesibilidad\"), og:url (\"https://ejemplo.org/accesibilidad\") y og:image (\"https://ejemplo.org/img/portada.png\").",
            "hint": "Usa el formato <meta property=\"og:clave\" content=\"valor\">.",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Manual de Accesibilidad</title>\n  <!-- Añade las 4 etiquetas meta property=\"og:*\" -->\n</head>\n<body>\n  <main><h1>Manual de Accesibilidad</h1></main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: head > meta[property=\"og:type\"] + meta[property=\"og:title\"] + meta[property=\"og:url\"] + meta[property=\"og:image\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!DOCTYPE html>\n<html><head><meta charset=\"UTF-8\"><title>Tarjeta Open Graph básica</title><meta property=\"og:image\"><meta property=\"og:type\"><meta property=\"og:title\"><meta property=\"og:url\"></head><body><p>https://ejemplo.org/img/portada.png</p></body></html>",
            "mustContain": [
              "property=\"og:type\"",
              "property=\"og:title\"",
              "property=\"og:url\"",
              "property=\"og:image\"",
              "https://ejemplo.org/img/portada.png"
            ],
            "mustNotContain": [
              "name=\"og:"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "meta[property=\"og:type\"]",
                  "minCount": 1
                },
                {
                  "selector": "meta[property=\"og:title\"]",
                  "minCount": 1
                },
                {
                  "selector": "meta[property=\"og:url\"]",
                  "minCount": 1
                },
                {
                  "selector": "meta[property=\"og:image\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u6-l3-ex3",
            "title": "Corregir og: con name y canonical relativa",
            "prompt": "Esta cabecera tiene tres fallos: canonical usa una ruta relativa, og:title usa name en lugar de property, y robots bloquea la indexación (noindex) en una página pública. Corrígelo dejando href=\"https://ejemplo.org/guia\", property=\"og:title\" y content=\"index, follow\".",
            "hint": "Cambia noindex, nofollow por index, follow, completa la URL absoluta en canonical y cambia name=\"og:title\" a property=\"og:title\".",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Guía de Formularios</title>\n  <meta name=\"robots\" content=\"noindex, nofollow\">\n  <link rel=\"canonical\" href=\"/guia\">\n  <meta name=\"og:title\" content=\"Guía de Formularios\">\n</head>\n<body>\n  <main><h1>Guía de Formularios</h1></main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: meta[name=\"robots\"][content=\"index, follow\"] | link[rel=\"canonical\"][href=\"https://ejemplo.org/guia\"] | meta[property=\"og:title\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta property=\"og:title\" content=\"index, follow\"></head><body><a class=\"org\" href=\"https://ejemplo.org/guia\"></a></body></html>",
            "mustContain": [
              "content=\"index, follow\"",
              "href=\"https://ejemplo.org/guia\"",
              "property=\"og:title\""
            ],
            "mustNotContain": [
              "noindex",
              "href=\"/guia\"",
              "name=\"og:title\""
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "meta[content=\"index, follow\"]",
                  "minCount": 1
                },
                {
                  "selector": "a[href=\"https://ejemplo.org/guia\"]",
                  "minCount": 1
                },
                {
                  "selector": "meta[property=\"og:title\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u6-l3-ex4",
            "title": "Cabecera SEO y social completa para ficha de curso",
            "prompt": "Completa el <head> para la página https://ejemplo.org/curso-aria: charset=\"UTF-8\", viewport, <title>Curso Práctico de ARIA</title>, meta description con Domina aria-label, aria-expanded y regiones vivas en HTML5., robots en index, follow, canonical hacia esa URL, og:type (\"article\"), og:title (\"Curso Práctico de ARIA\"), og:description, og:url, og:image (\"https://ejemplo.org/img/aria.png\") y meta name=\"twitter:card\" (\"summarylargeimage\").",
            "hint": "Recuerda usar property para los og: y name para description, robots y twitter:card.",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <!-- Completa aquí todos los metadatos SEO y sociales -->\n</head>\n<body>\n  <main>\n    <h1>Curso Práctico de ARIA</h1>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: head contiene title, description, robots, canonical, 5 og:*, twitter:card=\"summary_large_image\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Curso Práctico de ARIA</title><meta name=\"description\" content=\"Domina aria-label, aria-expanded y regiones vivas en HTML5.\"><meta name=\"robots\" content=\"index, follow\"><link rel=\"canonical\" href=\"https://ejemplo.org/curso-aria\"><meta property=\"og:type\" content=\"article\"><meta property=\"og:title\" content=\"Curso Práctico de ARIA\"><meta property=\"og:description\" content=\"Domina aria-label, aria-expanded y regiones vivas en HTML5.\"><meta property=\"og:url\" content=\"https://ejemplo.org/curso-aria\"><meta property=\"og:image\" content=\"https://ejemplo.org/img/aria.png\"><meta name=\"twitter:card\" content=\"summarylargeimage\"></head><body><main><h1>Curso Práctico de ARIA</h1></main></body></html>",
            "mustContain": [
              "name=\"description\"",
              "content=\"index, follow\"",
              "rel=\"canonical\"",
              "property=\"og:type\"",
              "property=\"og:title\"",
              "property=\"og:description\"",
              "property=\"og:url\"",
              "property=\"og:image\"",
              "name=\"twitter:card\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "charset": "UTF-8"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "name": "viewport",
                    "content": "width=device-width, initial-scale=1.0"
                  }
                },
                {
                  "selector": "head > title",
                  "minCount": 1,
                  "textIncludes": "Curso Práctico de ARIA"
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "name": "description",
                    "content": "Domina aria-label, aria-expanded y regiones vivas en HTML5."
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "name": "robots",
                    "content": "index, follow"
                  }
                },
                {
                  "selector": "head > link",
                  "minCount": 1,
                  "attr": {
                    "rel": "canonical",
                    "href": "https://ejemplo.org/curso-aria"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "property": "og:type",
                    "content": "article"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "property": "og:title",
                    "content": "Curso Práctico de ARIA"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "property": "og:description",
                    "content": "Domina aria-label, aria-expanded y regiones vivas en HTML5."
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "property": "og:url",
                    "content": "https://ejemplo.org/curso-aria"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "property": "og:image",
                    "content": "https://ejemplo.org/img/aria.png"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "name": "twitter:card",
                    "content": "summarylargeimage"
                  }
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Curso Práctico de ARIA"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Datos estructurados con JSON-LD",
      "type": "EXERCISE_GUIDED",
      "xpReward": 220,
      "content": {
        "context": "Un motor de búsqueda puede leer el texto de tu <h1> y <p>, pero no siempre deduce con certeza quién es el autor, cuándo se publicó el artículo o cuál es el proveedor de un curso. JSON-LD añade una ficha estructurada legible por máquina sin contaminar el HTML visible.",
        "theory": "JSON-LD (JavaScript Object Notation for Linked Data) es el formato recomendado para datos estructurados en HTML5. Se coloca dentro de <head> (o al final de <body>) usando una etiqueta <script type=\"application/ld+json\">: - Al llevar type=\"application/ld+json\", el navegador no lo ejecuta como código JavaScript; actúa exclusivamente como un bloque de datos JSON estático y seguro. - Todo objeto JSON-LD válido incluye: - \"@context\": \"https://schema.org\" - \"@type\": tipo de entidad (por ejemplo \"Article\", \"Course\", \"Organization\" o \"BreadcrumbList\"). - Propiedades específicas del tipo elegido, como \"headline\", \"datePublished\", \"inLanguage\": \"es\", \"author\" ({\"@type\": \"Person\", \"name\": \"...\"}) para Article, o \"name\", \"description\" y \"provider\" ({\"@type\": \"Organization\", \"name\": \"...\"}) para Course. Es crucial respetar la sintaxis estricta de JSON: todas las claves y textos van con comillas dobles \" y no se permiten comas finales (trailing commas) después de la última propiedad.",
        "comparison": "- Dejar una coma sobrante tras el último campo en JSON-LD: invalida el JSON.parse() completo y hace que los buscadores descarten toda la ficha estructurada. - Usar comillas simples '...' o dejar claves sin comillas: es válido en objetos JS, pero inválido en JSON estricto. - Declarar información en JSON-LD que no existe en el contenido visible de la página: infringe las guías de calidad de los buscadores; los datos estructurados deben reflejar el contenido real del documento.",
        "instructions": "Describir el significado explícito de una página para buscadores mediante bloques <script type=\"application/ld+json\"> utilizando vocabulario Schema.org (@context, @type como Article o Course) y JSON sintácticamente válido.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u6-l4-example-1",
            "title": "Datos estructurados para un Article",
            "explanation": "Artículo editorial con <time> visible en <main> y su bloque JSON-LD Article equivalente en <head>.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Semántica en Formularios</title>\n  <script type=\"application/ld+json\">\n  {\n    \"@context\": \"https://schema.org\",\n    \"@type\": \"Article\",\n    \"headline\": \"Semántica en Formularios HTML5\",\n    \"inLanguage\": \"es\",\n    \"datePublished\": \"2026-05-10\",\n    \"author\": {\n      \"@type\": \"Person\",\n      \"name\": \"Clara Méndez\"\n    }\n  }\n  </script>\n</head>\n<body>\n  <main>\n    <article>\n      <h1>Semántica en Formularios HTML5</h1>\n      <p>Por Clara Méndez · <time datetime=\"2026-05-10\">10 de mayo de 2026</time></p>\n    </article>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: script[type=\"application/ld+json\"] JSON válido | @context=\"https://schema.org\" | @type=\"Article\" | headline=\"Semántica en Formularios HTML5\" | datePublished=\"2026-05-10\"",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u6-l4-example-2",
            "title": "Datos estructurados para un Course",
            "explanation": "Ficha de curso usando Schema.org Course con proveedor Organization.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Curso de HTML5 — CodeNexus</title>\n  <script type=\"application/ld+json\">\n  {\n    \"@context\": \"https://schema.org\",\n    \"@type\": \"Course\",\n    \"name\": \"HTML5 Semántico y Accesible\",\n    \"description\": \"Recorrido completo por semántica, formularios, multimedia y SEO.\",\n    \"inLanguage\": \"es\",\n    \"provider\": {\n      \"@type\": \"Organization\",\n      \"name\": \"CodeNexus\"\n    }\n  }\n  </script>\n</head>\n<body>\n  <main>\n    <h1>HTML5 Semántico y Accesible</h1>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: script[type=\"application/ld+json\"] JSON válido | @type=\"Course\" | provider.@type=\"Organization\" | provider.name=\"CodeNexus\"",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u6-l4-ex1",
            "title": "Ficha JSON-LD mínima de Article",
            "prompt": "Completa el bloque <script type=\"application/ld+json\"> en <head> definiendo \"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"Introducción a ARIA\" y \"datePublished\": \"2026-07-01\".",
            "hint": "Separa las propiedades con coma, pero no pongas coma después de \"2026-07-01\".",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Introducción a ARIA</title>\n  <script type=\"application/ld+json\">\n  {\n    \"@context\": \"https://schema.org\"\n  }\n  </script>\n</head>\n<body>\n  <main><h1>Introducción a ARIA</h1></main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: script[type=\"application/ld+json\"] JSON.parse OK | @type=\"Article\" | headline=\"Introducción a ARIA\" | datePublished=\"2026-07-01\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Introducción a ARIA</title><script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"Introducción a ARIA\",\"datePublished\":\"2026-07-01\"}</script></head><body><main><h1>Introducción a ARIA</h1></main></body></html>",
            "mustContain": [
              "type=\"application/ld+json\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "charset": "UTF-8"
                  }
                },
                {
                  "selector": "head > title",
                  "minCount": 1,
                  "textIncludes": "Introducción a ARIA"
                },
                {
                  "selector": "head > script",
                  "minCount": 1,
                  "attr": {
                    "type": "application/ld+json"
                  }
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Introducción a ARIA"
                }
              ]
            }
          },
          {
            "id": "html-u6-l4-ex2",
            "title": "Entidad Course con provider anidado",
            "prompt": "Agrega dentro de <head> un <script type=\"application/ld+json\"> con \"@context\": \"https://schema.org\", \"@type\": \"Course\", \"name\": \"Accesibilidad Web\", \"description\": \"Fundamentos de landmarks, teclado y ARIA.\" y \"provider\": { \"@type\": \"Organization\", \"name\": \"Aula Abierta\" }.",
            "hint": "El valor de \"provider\" es un objeto { \"@type\": \"Organization\", \"name\": \"Aula Abierta\" }.",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Accesibilidad Web</title>\n  <!-- Añade aquí el bloque JSON-LD de Course -->\n</head>\n<body>\n  <main><h1>Accesibilidad Web</h1></main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: script[type=\"application/ld+json\"] JSON.parse OK | @type=\"Course\" | name=\"Accesibilidad Web\" | provider.name=\"Aula Abierta\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Accesibilidad Web</title><script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Course\",\"name\":\"Accesibilidad Web\",\"description\":\"Fundamentos de landmarks, teclado y ARIA.\",\"provider\":{\"@type\":\"Organization\",\"name\":\"Aula Abierta\"}}</script></head><body><main><h1>Accesibilidad Web</h1></main></body></html>",
            "mustContain": [
              "type=\"application/ld+json\"",
              "\"provider\"",
              "\"Aula Abierta\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "charset": "UTF-8"
                  }
                },
                {
                  "selector": "head > title",
                  "minCount": 1,
                  "textIncludes": "Accesibilidad Web"
                },
                {
                  "selector": "head > script",
                  "minCount": 1,
                  "attr": {
                    "type": "application/ld+json"
                  }
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Accesibilidad Web"
                }
              ]
            }
          },
          {
            "id": "html-u6-l4-ex3",
            "title": "Depurar JSON-LD roto por comillas y coma final",
            "prompt": "El bloque siguiente falla al analizarse: cambia type=\"text/javascript\" por type=\"application/ld+json\", reemplaza las comillas simples por dobles, rodea inLanguage con comillas dobles y elimina la coma final sobrante tras \"es\".",
            "hint": "En JSON estricto todas las claves y valores de texto usan \"...\" y nunca hay coma antes de }.",
            "initialCode": "<script type=\"text/javascript\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": 'Article',\n  \"headline\": \"Tablas Semánticas\",\n  inLanguage: \"es\",\n}\n</script>",
            "expectedOutput": "DOM verificado: script[type=\"application/ld+json\"] JSON.parse OK | @type=\"Article\" | headline=\"Tablas Semánticas\" | inLanguage=\"es\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Artículo accesible</title><script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"Tablas Semánticas\",\"inLanguage\":\"es\"}</script></head><body><main><h1>Tablas Semánticas</h1></main></body></html>",
            "mustContain": [
              "type=\"application/ld+json\""
            ],
            "mustNotContain": [
              "text/javascript",
              "'Article'"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "charset": "UTF-8"
                  }
                },
                {
                  "selector": "head > title",
                  "minCount": 1,
                  "textIncludes": "Artículo accesible"
                },
                {
                  "selector": "head > script",
                  "minCount": 1,
                  "attr": {
                    "type": "application/ld+json"
                  }
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Tablas Semánticas"
                }
              ]
            }
          },
          {
            "id": "html-u6-l4-ex4",
            "title": "Documento coherente con SEO + JSON-LD + <article>",
            "prompt": "Construye un documento HTML5 en español con: <head> que contenga UTF-8, <title>Guía de JSON-LD</title>, <meta name=\"description\" content=\"Cómo estructurar datos con Schema.org en HTML5.\">, <link rel=\"canonical\" href=\"https://ejemplo.org/json-ld\"> y <script type=\"application/ld+json\"> válido (@context: \"https://schema.org\", @type: \"Article\", headline: \"Guía de JSON-LD\", datePublished: \"2026-10-12\", author: {\"@type\": \"Person\", \"name\": \"Luis Vega\"}); y en <body> un <main><article><h1>Guía de JSON-LD</h1><p>Por Luis Vega · <time datetime=\"2026-10-12\">12 de octubre de 2026</time></p></article></main>.",
            "hint": "Comprueba que datePublished (2026-10-12) y el nombre del autor (Luis Vega) coincidan en ambos lugares.",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <!-- Completa title, description, canonical y script application/ld+json -->\n</head>\n<body>\n  <!-- Completa main > article coherente con los datos -->\n</body>\n</html>",
            "expectedOutput": "DOM verificado: title + description + canonical + script[type=\"application/ld+json\"] válido + main > article(h1, time[datetime=\"2026-10-12\"])",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Guía de JSON-LD</title><meta name=\"description\" content=\"Cómo estructurar datos con Schema.org en HTML5.\"><link rel=\"canonical\" href=\"https://ejemplo.org/json-ld\"><script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"Guía de JSON-LD\",\"datePublished\":\"2026-10-12\",\"author\":{\"@type\":\"Person\",\"name\":\"Luis Vega\"}}</script></head><body><main><article><h1>Guía de JSON-LD</h1><p>Por Luis Vega y <time datetime=\"2026-10-12\">12 de octubre de 2026</time></p></article></main></body></html>",
            "mustContain": [
              "name=\"description\"",
              "rel=\"canonical\"",
              "type=\"application/ld+json\"",
              "\"Luis Vega\"",
              "<main>",
              "<article>",
              "datetime=\"2026-10-12\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html",
                  "minCount": 1,
                  "attr": {
                    "lang": "es"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "charset": "UTF-8"
                  }
                },
                {
                  "selector": "head > title",
                  "minCount": 1,
                  "textIncludes": "Guía de JSON-LD"
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "name": "description",
                    "content": "Cómo estructurar datos con Schema.org en HTML5."
                  }
                },
                {
                  "selector": "head > link",
                  "minCount": 1,
                  "attr": {
                    "rel": "canonical",
                    "href": "https://ejemplo.org/json-ld"
                  }
                },
                {
                  "selector": "head > script",
                  "minCount": 1,
                  "attr": {
                    "type": "application/ld+json"
                  }
                },
                {
                  "selector": "article > h1",
                  "minCount": 1,
                  "textIncludes": "Guía de JSON-LD"
                },
                {
                  "selector": "article > p",
                  "minCount": 1,
                  "textIncludes": "Por Luis Vega y 12 de octubre de 2026"
                },
                {
                  "selector": "p > time",
                  "minCount": 1,
                  "attr": {
                    "datetime": "2026-10-12"
                  }
                },
                {
                  "selector": "p > time",
                  "minCount": 1,
                  "textIncludes": "12 de octubre de 2026"
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluación: Accesibilidad web y SEO técnico",
    "description": "Valida el dominio de navegación por teclado (skip links, tabindex), reglas de ARIA (aria-current, aria-expanded, aria-live, aria-labelledby), metadatos SEO (description, canonical, robots, og:, twitter:) y datos estructurados JSON-LD.",
    "passingScore": 70,
    "xpReward": 300,
    "theoryQuestions": [
      {
        "id": "html-u6-q1",
        "prompt": "¿Por qué deben evitarse los valores positivos como tabindex=\"1\" o tabindex=\"5\" en HTML5?",
        "options": [
          "A: Porque impiden enviar formularios con method=\"post\".",
          "B: Porque alteran el orden natural de lectura del DOM y desorientan a quien navega por teclado.",
          "C: Porque desactivan los metadatos <meta> dentro de <head>.",
          "D: Porque bloquean la carga de imágenes SVG."
        ],
        "correctIndex": 0,
        "explanation": "Los valores positivos fuerzan un orden artificial previo al resto del documento; basta ordenar bien el HTML y usar tabindex=\"0\" o tabindex=\"-1\" según corresponda."
      },
      {
        "id": "html-u6-q2",
        "prompt": "Según la Primera Regla de ARIA, ¿qué opción es la más correcta para crear un botón de envío?",
        "options": [
          "A: <div role=\"button\" tabindex=\"0\">Enviar</div>",
          "B: <span aria-label=\"button\">Enviar</span>",
          "C: <button type=\"submit\">Enviar</button>",
          "D: <p role=\"button\" aria-expanded=\"false\">Enviar</p>"
        ],
        "correctIndex": 0,
        "explanation": "Siempre se prefiere el elemento nativo <button>, que aporta semántica, enfoque por teclado y activación automática sin necesitar roles manuales."
      },
      {
        "id": "html-u6-q3",
        "prompt": "Para anunciar una confirmación rutinaria como \"Borrador guardado\" sin interrumpir abruptamente lo que el lector de pantalla está leyendo en ese instante, ¿qué valor debes usar?",
        "options": [
          "A: aria-live=\"assertive\"",
          "B: aria-live=\"off\"",
          "C: aria-live=\"hidden\"",
          "D: aria-live=\"polite\""
        ],
        "correctIndex": 0,
        "explanation": "aria-live=\"polite\" espera a que termine el anuncio en curso antes de leer la actualización de estado."
      },
      {
        "id": "html-u6-q4",
        "prompt": "¿Cuál es la sintaxis válida para declarar el título de una tarjeta social Open Graph en <head>?",
        "options": [
          "A: <meta property=\"og:title\" content=\"Guía de SEO\">",
          "B: <meta name=\"og:title\" content=\"Guía de SEO\">",
          "C: <link rel=\"og:title\" href=\"Guía de SEO\">",
          "D: <title property=\"og:title\">Guía de SEO</title>"
        ],
        "correctIndex": 0,
        "explanation": "El estándar Open Graph emplea el atributo property (property=\"og:...\"), a diferencia de los metadatos estándar o Twitter Cards que emplean name."
      },
      {
        "id": "html-u6-q5",
        "prompt": "¿Qué problema resuelve <link rel=\"canonical\" href=\"https://ejemplo.org/curso\"> en <head>?",
        "options": [
          "A: Oculta la página completa a los motores de búsqueda.",
          "B: Indica la URL principal oficial cuando existen variantes o parámetros duplicados apuntando al mismo contenido.",
          "C: Inserta datos JSON-LD automáticamente en el cuerpo del artículo.",
          "D: Activa el modo de pantalla completa en dispositivos móviles."
        ],
        "correctIndex": 0,
        "explanation": "rel=\"canonical\" consolida las señales SEO en una única URL absoluta de referencia evitando penalizaciones por duplicidad."
      },
      {
        "id": "html-u6-q6",
        "prompt": "¿Qué error provoca que <script type=\"application/ld+json\"> sea rechazado por los analizadores de datos estructurados?",
        "options": [
          "A: Incluir \"@context\": \"https://schema.org\".",
          "B: Colocar la etiqueta dentro de <head>.",
          "C: Dejar una coma final después de la última propiedad o usar comillas simples.",
          "D: Anidar un objeto \"provider\" con \"@type\": \"Organization\"."
        ],
        "correctIndex": 0,
        "explanation": "JSON-LD exige sintaxis JSON estricta: comillas dobles obligatorias en claves y cadenas, y cero comas finales antes de cerrar llaves o corchetes."
      }
    ],
    "practicalTasks": [
      {
        "id": "html-u6-p1",
        "title": "Cabecera accesible con skip link, aria-current y región viva",
        "prompt": "Construye una vista con: 1) <a href=\"#zona-principal\" class=\"skip-link\">Saltar al contenido</a>; 2) <header><nav aria-label=\"Navegación principal\"><a href=\"inicio.html\">Inicio</a><a href=\"faq.html\" aria-current=\"page\">Preguntas</a></nav></header>; 3) <main id=\"zona-principal\" tabindex=\"-1\"><h1>Preguntas frecuentes</h1><button type=\"button\" aria-expanded=\"false\" aria-controls=\"resp-1\">Ver respuesta</button><div id=\"resp-1\" hidden><p>Disponible todo el año.</p></div><div role=\"status\" aria-live=\"polite\">1 pregunta cargada.</div></main>.",
        "hint": "Revisa que el <main> tenga id=\"zona-principal\" y tabindex=\"-1\", y el botón controle a resp-1.",
        "initialCode": "<!-- Construye el skip link, header/nav y main con controles ARIA -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><body><a href=\"#zona-principal\" class=\"skip-link\">Saltar al contenido</a><header><nav aria-label=\"Navegación principal\"><a href=\"inicio.html\">Inicio</a><a href=\"faq.html\" aria-current=\"page\">Preguntas</a></nav></header><main id=\"zona-principal\" tabindex=\"-1\"><h1>Preguntas frecuentes</h1><button type=\"button\" aria-expanded=\"false\" aria-controls=\"resp-1\">Ver respuesta</button><div id=\"resp-1\" hidden><p>Disponible todo el año.</p></div><div role=\"status\" aria-live=\"polite\">1 pregunta cargada.</div></main></body></html>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "html",
              "minCount": 1,
              "attr": {
                "lang": "es"
              }
            },
            {
              "selector": "body > a",
              "minCount": 1,
              "attr": {
                "href": "#zona-principal",
                "class": "skip-link"
              }
            },
            {
              "selector": "header > nav",
              "minCount": 1,
              "attr": {
                "aria-label": "Navegación principal"
              }
            },
            {
              "selector": "nav > a",
              "minCount": 1,
              "attr": {
                "href": "inicio.html"
              }
            },
            {
              "selector": "nav > a",
              "minCount": 1,
              "attr": {
                "href": "faq.html",
                "aria-current": "page"
              }
            },
            {
              "selector": "body > main",
              "minCount": 1,
              "attr": {
                "id": "zona-principal",
                "tabindex": "-1"
              }
            },
            {
              "selector": "main > h1",
              "minCount": 1,
              "textIncludes": "Preguntas frecuentes"
            },
            {
              "selector": "main > button",
              "minCount": 1,
              "attr": {
                "type": "button",
                "aria-expanded": "false",
                "aria-controls": "resp-1"
              }
            },
            {
              "selector": "main > button",
              "minCount": 1,
              "textIncludes": "Ver respuesta"
            },
            {
              "selector": "main > div",
              "minCount": 1,
              "attr": {
                "id": "resp-1",
                "hidden": ""
              }
            },
            {
              "selector": "div > p",
              "minCount": 1,
              "textIncludes": "Disponible todo el año."
            },
            {
              "selector": "main > div",
              "minCount": 1,
              "attr": {
                "role": "status",
                "aria-live": "polite"
              }
            }
          ]
        },
        "mustContain": [
          "href=\"#zona-principal\"",
          "aria-current=\"page\"",
          "id=\"zona-principal\"",
          "tabindex=\"-1\"",
          "aria-expanded=\"false\"",
          "aria-controls=\"resp-1\"",
          "aria-live=\"polite\""
        ],
        "mustNotContain": [
          "tabindex=\"1\""
        ]
      },
      {
        "id": "html-u6-p2",
        "title": "<head> SEO completo y tarjetas sociales",
        "prompt": "Completa el <head> para https://ejemplo.org/cursos/html: <meta charset=\"UTF-8\">, <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">, <title>Curso de HTML5 | CodeNexus</title>, <meta name=\"description\" content=\"Aprende HTML5 semántico, accesibilidad web y SEO técnico.\">, <meta name=\"robots\" content=\"index, follow\">, <link rel=\"canonical\" href=\"https://ejemplo.org/cursos/html\">, <meta property=\"og:type\" content=\"website\">, <meta property=\"og:title\" content=\"Curso de HTML5 | CodeNexus\">, <meta property=\"og:url\" content=\"https://ejemplo.org/cursos/html\">, <meta property=\"og:image\" content=\"https://ejemplo.org/img/html-og.png\"> y <meta name=\"twitter:card\" content=\"summarylargeimage\">.",
        "hint": "No confundas property=\"og:...\" con name=\"twitter:card\".",
        "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <!-- Agrega todos los metadatos solicitados -->\n</head>\n<body>\n  <main><h1>Curso de HTML5</h1></main>\n</body>\n</html>",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Curso de HTML5 | CodeNexus</title><meta name=\"description\" content=\"Aprende HTML5 semántico, accesibilidad web y SEO técnico.\"><meta name=\"robots\" content=\"index, follow\"><link rel=\"canonical\" href=\"https://ejemplo.org/cursos/html\"><meta property=\"og:type\" content=\"website\"><meta property=\"og:title\" content=\"Curso de HTML5 | CodeNexus\"><meta property=\"og:url\" content=\"https://ejemplo.org/cursos/html\"><meta property=\"og:image\" content=\"https://ejemplo.org/img/html-og.png\"><meta name=\"twitter:card\" content=\"summarylargeimage\"></head><body><main><h1>Curso de HTML5 | CodeNexus</h1></main></body></html>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "html",
              "minCount": 1,
              "attr": {
                "lang": "es"
              }
            },
            {
              "selector": "head > meta",
              "minCount": 1,
              "attr": {
                "charset": "UTF-8"
              }
            },
            {
              "selector": "head > meta",
              "minCount": 1,
              "attr": {
                "name": "viewport",
                "content": "width=device-width, initial-scale=1.0"
              }
            },
            {
              "selector": "head > title",
              "minCount": 1,
              "textIncludes": "Curso de HTML5 | CodeNexus"
            },
            {
              "selector": "head > meta",
              "minCount": 1,
              "attr": {
                "name": "description",
                "content": "Aprende HTML5 semántico, accesibilidad web y SEO técnico."
              }
            },
            {
              "selector": "head > meta",
              "minCount": 1,
              "attr": {
                "name": "robots",
                "content": "index, follow"
              }
            },
            {
              "selector": "head > link",
              "minCount": 1,
              "attr": {
                "rel": "canonical",
                "href": "https://ejemplo.org/cursos/html"
              }
            },
            {
              "selector": "head > meta",
              "minCount": 1,
              "attr": {
                "property": "og:type",
                "content": "website"
              }
            },
            {
              "selector": "head > meta",
              "minCount": 1,
              "attr": {
                "property": "og:title",
                "content": "Curso de HTML5 | CodeNexus"
              }
            },
            {
              "selector": "head > meta",
              "minCount": 1,
              "attr": {
                "property": "og:url",
                "content": "https://ejemplo.org/cursos/html"
              }
            },
            {
              "selector": "head > meta",
              "minCount": 1,
              "attr": {
                "property": "og:image",
                "content": "https://ejemplo.org/img/html-og.png"
              }
            },
            {
              "selector": "head > meta",
              "minCount": 1,
              "attr": {
                "name": "twitter:card",
                "content": "summarylargeimage"
              }
            },
            {
              "selector": "main > h1",
              "minCount": 1,
              "textIncludes": "Curso de HTML5 | CodeNexus"
            }
          ]
        },
        "mustContain": [
          "<title>Curso de HTML5 | CodeNexus</title>",
          "name=\"description\"",
          "content=\"index, follow\"",
          "rel=\"canonical\"",
          "property=\"og:type\"",
          "property=\"og:title\"",
          "property=\"og:url\"",
          "property=\"og:image\"",
          "name=\"twitter:card\""
        ],
        "mustNotContain": [
          "name=\"og:"
        ]
      },
      {
        "id": "html-u6-p3",
        "title": "Datos estructurados JSON-LD de Course",
        "prompt": "Crea un documento con <head> que incluya UTF-8, <title>Taller de Accesibilidad</title> y un <script type=\"application/ld+json\"> válido con @context: \"https://schema.org\", @type: \"Course\", name: \"Taller de Accesibilidad\", inLanguage: \"es\", description: \"Práctica guiada de HTML5 accesible.\" y provider: {\"@type\": \"Organization\", \"name\": \"CodeNexus\"}; y en <body> un <main><h1>Taller de Accesibilidad</h1></main>.",
        "hint": "Verifica que todas las claves estén entre comillas dobles y que la última línea de cada objeto no tenga coma al final.",
        "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Taller de Accesibilidad</title>\n  <!-- Inserta aquí el script JSON-LD válido -->\n</head>\n<body>\n  <main><h1>Taller de Accesibilidad</h1></main>\n</body>\n</html>",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Taller de Accesibilidad</title><script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Course\",\"name\":\"Taller de Accesibilidad\",\"inLanguage\":\"es\",\"description\":\"Práctica guiada de HTML5 accesible.\",\"provider\":{\"@type\":\"Organization\",\"name\":\"CodeNexus\"}}</script></head><body><main><h1>Taller de Accesibilidad</h1></main></body></html>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "html",
              "minCount": 1,
              "attr": {
                "lang": "es"
              }
            },
            {
              "selector": "head > meta",
              "minCount": 1,
              "attr": {
                "charset": "UTF-8"
              }
            },
            {
              "selector": "head > title",
              "minCount": 1,
              "textIncludes": "Taller de Accesibilidad"
            },
            {
              "selector": "head > script",
              "minCount": 1,
              "attr": {
                "type": "application/ld+json"
              }
            },
            {
              "selector": "main > h1",
              "minCount": 1,
              "textIncludes": "Taller de Accesibilidad"
            }
          ]
        },
        "mustContain": [
          "type=\"application/ld+json\"",
          "\"CodeNexus\""
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
