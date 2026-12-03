import type { SectionSeed } from '../types';

export const unit7 = {
  "concept": {
    "slug": "html-interactivo-y-arquitectura",
    "title": "HTML moderno, interacción nativa y arquitectura",
    "description": "Valida el dominio integrador de HTML5 moderno: <details>/<summary> con name, <dialog> con <form method=\"dialog\">, <template>, data-, hidden vs inert, optimización en <head> (preload, defer, async, fetchpriority, prevención de CLS) y arquitectura documental completa.",
    "orderIndex": 7
  },
  "lessons": [
    {
      "title": "Acordeones y modales nativos sin JS complejo",
      "type": "EXERCISE_GUIDED",
      "xpReward": 210,
      "content": {
        "context": "Durante años, crear unas preguntas frecuentes desplegables o un cuadro de confirmación exigía docenas de líneas de JavaScript y gestión manual de aria-expanded o teclas Escape. HTML5 moderno resuelve acordeones nativos con <details> y ventanas de diálogo con <dialog>, aportando soporte de teclado y accesibilidad de serie.",
        "theory": "HTML5 ofrece dos patrones interactivos nativos sin dependencias externas: 1. Acordeones y revelación progresiva (<details> y <summary>): - <details> envuelve el contenido desplegable. Si incluye el atributo booleano open, aparece expandido al cargar; sin open, inicia contraído. - <summary> debe ser el primer hijo directo de <details> y actúa como botón nativo accesible (responde a clic, Enter y Espacio, anunciando automáticamente su estado expandido o contraído). - Acordeones exclusivos (name): si varios <details> comparten el mismo atributo name=\"faq\", el navegador permite que solo uno permanezca abierto a la vez sin escribir JavaScript. 2. Cuadros de diálogo nativos (<dialog>): - <dialog> representa un modal o ventana de diálogo (con open visible inicialmente en modo no modal, o abierto como modal en aplicaciones interactivas). - Debe recibir un nombre accesible mediante aria-labelledby apuntando a su encabezado interno (<h2>). - Dentro de <dialog>, un <form method=\"dialog\"> permite que un <button type=\"submit\"> o <button value=\"cerrar\"> cierre nativamente el diálogo sin enviar peticiones HTTP.",
        "comparison": "- Colocar <summary> al final de <details> o envolverlo en un <div>: <summary> debe ser el primer hijo directo de <details> para funcionar como disparador nativo. - Usar open=\"false\" en <details> o <dialog>: open es un atributo booleano; su mera presencia en el HTML mantiene abierto el elemento aunque su valor sea \"false\". Para que inicie cerrado, omite el atributo open. - Crear un modal con un <div class=\"modal\"> sin <dialog>: pierde el rol de diálogo nativo, la gestión del foco y el cierre integrado con <form method=\"dialog\">.",
        "instructions": "Construir paneles desplegables y acordeones exclusivos de forma declarativa con <details>, <summary>, open y el atributo name de agrupación, y estructurar cuadros de diálogo nativos accesibles mediante <dialog> (open, aria-labelledby, <form method=\"dialog\">).",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u7-l1-example-1",
            "title": "Acordeón exclusivo con <details name>",
            "explanation": "Tres preguntas frecuentes agrupadas bajo name=\"faq\", con la primera abierta por defecto mediante open.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Preguntas Frecuentes</title>\n</head>\n<body>\n  <main>\n    <h1>Ayuda rápida</h1>\n    <details name=\"faq\" open>\n      <summary>¿Necesito instalar herramientas?</summary>\n      <p>No, todas las prácticas se ejecutan en el navegador.</p>\n    </details>\n    <details name=\"faq\">\n      <summary>¿Cómo guardo mi progreso?</summary>\n      <p>Completa los cuatro ejercicios de cada lección para avanzar.</p>\n    </details>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: details[name=\"faq\"]=2 | details[0][open] > summary:first-child | details[1] sin open > summary:first-child",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u7-l1-example-2",
            "title": "Cuadro <dialog> con <form method=\"dialog\">",
            "explanation": "Diálogo de confirmación accesible con aria-labelledby y botón de cierre declarativo.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Confirmación Nativa</title>\n</head>\n<body>\n  <dialog open aria-labelledby=\"titulo-aviso\">\n    <h2 id=\"titulo-aviso\">Cambios guardados</h2>\n    <p>Tu configuración de idioma se actualizó correctamente.</p>\n    <form method=\"dialog\">\n      <button type=\"submit\" value=\"aceptar\">Entendido</button>\n    </form>\n  </dialog>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: dialog[open][aria-labelledby=\"titulo-aviso\"] > (h2#titulo-aviso, p, form[method=\"dialog\"] > button[type=\"submit\"])",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u7-l1-ex1",
            "title": "Panel desplegable básico con <details>",
            "prompt": "Crea un elemento <details open> cuyo <summary> diga Ver requisitos técnicos y contenga un párrafo <p>Navegador moderno actualizado con soporte HTML5.</p>.",
            "hint": "Pon <summary>...</summary> justo después de <details open> y antes del <p>.",
            "initialCode": "<!-- Agrega el bloque details abierto inicialmente -->",
            "expectedOutput": "DOM verificado: details[open] > summary:first-child=\"Ver requisitos técnicos\" + p=\"Navegador moderno actualizado con soporte HTML5.\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><details open><summary>Ver requisitos técnicos</summary><p>Navegador moderno actualizado con soporte HTML5.</p></details></body></html>",
            "mustContain": [
              "<details open>",
              "<summary>Ver requisitos técnicos</summary>",
              "<p>Navegador moderno actualizado con soporte HTML5.</p>",
              "</details>"
            ],
            "mustNotContain": [
              "open=\"false\""
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "details",
                  "minCount": 1
                },
                {
                  "selector": "summary",
                  "minCount": 1
                },
                {
                  "selector": "p",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u7-l1-ex2",
            "title": "Acordeón exclusivo con atributo name",
            "prompt": "Construye tres bloques <details> para un temario bajo name=\"modulos\": Módulo 1: Estructura (abierto con open, párrafo Documentos y jerarquía.), Módulo 2: Tablas (cerrado, párrafo Datos bidimensionales.) y Módulo 3: Formularios (cerrado, párrafo Controles y validación.).",
            "hint": "Repite name=\"modulos\" en los tres <details>, agregando open únicamente en el primero.",
            "initialCode": "<section>\n  <h2>Temario</h2>\n  <!-- Agrega los 3 details con name=\"modulos\" -->\n</section>",
            "expectedOutput": "DOM verificado: details[name=\"modulos\"]=3 | exactamente 1 con [open] (el primero) | cada details con summary:first-child",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><section><h2>Temario</h2><details name=\"modulos\" open><summary>Módulo 1: Estructura</summary><p>Documentos y jerarquía.</p></details><details name=\"modulos\"><summary>Módulo 2: Tablas</summary><p>Datos bidimensionales.</p></details><details name=\"modulos\"><summary>Módulo 3: Formularios</summary><p>Controles y validación.</p></details></section></body></html>",
            "mustContain": [
              "name=\"modulos\"",
              "<details name=\"modulos\" open>",
              "<summary>Módulo 1: Estructura</summary>",
              "<summary>Módulo 2: Tablas</summary>",
              "<summary>Módulo 3: Formularios</summary>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "section > h2",
                  "minCount": 1,
                  "textIncludes": "Temario"
                },
                {
                  "selector": "section > details[name=\"modulos\"][open]",
                  "minCount": 1
                },
                {
                  "selector": "details > summary",
                  "minCount": 1,
                  "textIncludes": "Módulo 1: Estructura"
                },
                {
                  "selector": "details > p",
                  "minCount": 1,
                  "textIncludes": "Documentos y jerarquía."
                },
                {
                  "selector": "section > details[name=\"modulos\"]",
                  "minCount": 3
                },
                {
                  "selector": "details > summary",
                  "minCount": 1,
                  "textIncludes": "Módulo 2: Tablas"
                },
                {
                  "selector": "details > p",
                  "minCount": 1,
                  "textIncludes": "Datos bidimensionales."
                },
                {
                  "selector": "details > summary",
                  "minCount": 1,
                  "textIncludes": "Módulo 3: Formularios"
                },
                {
                  "selector": "details > p",
                  "minCount": 1,
                  "textIncludes": "Controles y validación."
                }
              ]
            }
          },
          {
            "id": "html-u7-l1-ex3",
            "title": "Corregir open=\"false\" y <summary> mal ubicado",
            "prompt": "Este código tiene tres errores: el <details> usa open=\"false\" (que lo mantiene abierto) y dejó <summary> al final; además el <dialog> no tiene aria-labelledby ni method=\"dialog\" en su <form>. Quita open=\"false\" de <details>, sube <summary> como primer hijo, añade aria-labelledby=\"tit-modal\" al <dialog> y agrega method=\"dialog\" al <form>.",
            "hint": "Recuerda que los atributos booleanos como open se quitan por completo para representar falso.",
            "initialCode": "<details open=\"false\">\n  <p>Contenido secundario oculto al inicio.</p>\n  <summary>Mostrar nota</summary>\n</details>\n\n<dialog open>\n  <h2 id=\"tit-modal\">Aviso de sesión</h2>\n  <form>\n    <button type=\"submit\">Cerrar</button>\n  </form>\n</dialog>",
            "expectedOutput": "DOM verificado: details (sin atributo open) > summary:first-child + p | dialog[open][aria-labelledby=\"tit-modal\"] > h2#tit-modal + form[method=\"dialog\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Detalles y diálogo</title></head><body><details><summary>Mostrar nota</summary><p>Contenido secundario oculto al inicio.</p></details><dialog open aria-labelledby=\"tit-modal\"><h2 id=\"tit-modal\">Aviso de sesión</h2><form method=\"dialog\"><button type=\"submit\">Cerrar</button></form></dialog></body></html>",
            "mustContain": [
              "<details>",
              "<summary>Mostrar nota</summary>",
              "aria-labelledby=\"tit-modal\"",
              "method=\"dialog\""
            ],
            "mustNotContain": [
              "open=\"false\""
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "details",
                  "minCount": 1
                },
                {
                  "selector": "details > summary",
                  "minCount": 1
                },
                {
                  "selector": "dialog[open][aria-labelledby=\"tit-modal\"]",
                  "minCount": 1
                },
                {
                  "selector": "form[method=\"dialog\"]",
                  "minCount": 1
                },
                {
                  "selector": "details[open=\"false\"]",
                  "maxCount": 0
                }
              ]
            }
          },
          {
            "id": "html-u7-l1-ex4",
            "title": "Centro de ayuda con acordeón y diálogo de confirmación",
            "prompt": "Dentro de <main>, añade <h1>Soporte</h1>, un acordeón de dos <details name=\"ayuda\"> (Horario con open y <p>Lunes a viernes.</p>, y Contacto cerrado con <p>soporte@ejemplo.org</p>), y un <dialog open aria-labelledby=\"tit-dlg\"><h2 id=\"tit-dlg\">Estado del servicio</h2><p>Todos los sistemas operativos.</p><form method=\"dialog\"><button type=\"submit\">Aceptar</button></form></dialog>.",
            "hint": "Cada <details> debe iniciar inmediatamente con <summary>...</summary>.",
            "initialCode": "<main>\n  <h1>Soporte</h1>\n  <!-- Construye los dos details y el dialog aquí -->\n</main>",
            "expectedOutput": "DOM verificado: main > details[name=\"ayuda\"](2: 1 open, 1 cerrado) + dialog[open][aria-labelledby=\"tit-dlg\"] > (h2#tit-dlg, p, form[method=\"dialog\"] > button[type=\"submit\"])",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><main><h1>Soporte</h1><details name=\"ayuda\" open><summary>Horario</summary><p>Lunes a viernes.</p></details><details name=\"ayuda\"><summary>Contacto</summary><p>soporte@ejemplo.org</p></details><dialog open aria-labelledby=\"tit-dlg\"><h2 id=\"tit-dlg\">Estado del servicio</h2><p>Todos los sistemas operativos.</p><form method=\"dialog\"><button type=\"submit\">Aceptar</button></form></dialog></main></body></html>",
            "mustContain": [
              "name=\"ayuda\"",
              "<dialog open aria-labelledby=\"tit-dlg\">",
              "id=\"tit-dlg\"",
              "method=\"dialog\""
            ],
            "mustNotContain": [
              "open=\"false\""
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Soporte"
                },
                {
                  "selector": "main > details",
                  "minCount": 1,
                  "attr": {
                    "name": "ayuda",
                    "open": ""
                  }
                },
                {
                  "selector": "details > summary",
                  "minCount": 1,
                  "textIncludes": "Horario"
                },
                {
                  "selector": "details > p",
                  "minCount": 1,
                  "textIncludes": "Lunes a viernes."
                },
                {
                  "selector": "main > details",
                  "minCount": 1,
                  "attr": {
                    "name": "ayuda"
                  }
                },
                {
                  "selector": "details > summary",
                  "minCount": 1,
                  "textIncludes": "Contacto"
                },
                {
                  "selector": "details > p",
                  "minCount": 1,
                  "textIncludes": "soporte@ejemplo.org"
                },
                {
                  "selector": "main > dialog",
                  "minCount": 1,
                  "attr": {
                    "open": "",
                    "aria-labelledby": "tit-dlg"
                  }
                },
                {
                  "selector": "dialog > h2",
                  "minCount": 1,
                  "attr": {
                    "id": "tit-dlg"
                  }
                },
                {
                  "selector": "dialog > h2",
                  "minCount": 1,
                  "textIncludes": "Estado del servicio"
                },
                {
                  "selector": "dialog > p",
                  "minCount": 1,
                  "textIncludes": "Todos los sistemas operativos."
                },
                {
                  "selector": "dialog > form",
                  "minCount": 1,
                  "attr": {
                    "method": "dialog"
                  }
                },
                {
                  "selector": "form > button",
                  "minCount": 1,
                  "attr": {
                    "type": "submit"
                  }
                },
                {
                  "selector": "form > button",
                  "minCount": 1,
                  "textIncludes": "Aceptar"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Fragmentos reutilizables y atributos de datos",
      "type": "EXERCISE_GUIDED",
      "xpReward": 220,
      "content": {
        "context": "Cuando una aplicación genera filas de tabla, tarjetas o notificaciones repetidas, incrustar HTML dentro de cadenas concatenadas es propenso a errores. <template> permite guardar el fragmento HTML válido en el propio documento sin renderizarlo hasta que se necesite, mientras data- guarda identificadores limpios y inert bloquea fondos detrás de un modal.",
        "theory": "HTML5 moderno incluye herramientas declarativas esenciales para arquitectura de interfaces: 1. <template id=\"...\">: contiene fragmentos de HTML que el navegador parsea y valida, pero no renderiza ni muestra en la página ni descarga sus recursos multimedia hasta ser clonados. Es el molde oficial para contenido repetitivo y Web Components. 2. Atributos de datos personalizados (data-): permiten adjuntar metadatos propios del dominio sobre cualquier elemento HTML sin inventar atributos no estándar ni contaminar clases CSS (por ejemplo, data-curso-id=\"html-101\" o data-estado=\"activo\"). Los nombres tras data- deben ir en minúsculas sin espacios ni letras mayúsculas. 3. hidden frente a inert: - hidden: oculta el elemento tanto visualmente como del árbol de accesibilidad (como display: none). En HTML moderno también existe hidden=\"until-found\", que permite que la búsqueda del navegador (Ctrl+F) encuentre texto y revele la sección. - inert: atributo booleano que mantiene visible el bloque, pero lo vuelve completamente no interactivo (ignora clics, foco de Tab y lectores de pantalla). Es clave para deshabilitar el fondo de la página (<main inert>) mientras un diálogo modal permanece abierto encima.",
        "comparison": "- Usar atributos inventados como curso-id=\"42\" en lugar de data-curso-id=\"42\": produce HTML no estándar que puede colisionar con futuras propiedades de HTML; usa siempre el prefijo data-. - Escribir mayúsculas en data- (data-userId): en HTML los nombres de atributos son insensibles a mayúsculas, por lo que dataset convierte guiones a camelCase; escribe siempre data-user-id en kebab-case. - Confundir hidden con inert: hidden hace desaparecer el bloque de pantalla; inert lo deja visible pero inaccesible al ratón, teclado y tecnologías de asistencia (ideal para un fondo bloqueado tras un modal).",
        "instructions": "Definir plantillas HTML inertes con <template>, almacenar metadatos propios de la aplicación mediante atributos data- válidos y distinguir el ocultamiento visual/semántico (hidden) de la desactivación interactiva de subárboles (inert).",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u7-l2-example-1",
            "title": "Plantilla <template> con atributos data-*",
            "explanation": "Molde reutilizable para tarjetas de lección con metadatos data-* en minúsculas.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Plantilla de Tarjeta</title>\n</head>\n<body>\n  <ul id=\"lista-lecciones\">\n    <li data-unidad=\"1\" data-nivel=\"basico\">Anatomía HTML5</li>\n  </ul>\n\n  <template id=\"tpl-leccion\">\n    <li data-unidad=\"\" data-nivel=\"\">\n      <h3></h3>\n      <p></p>\n    </li>\n  </template>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: ul#lista-lecciones > li[data-unidad=\"1\"][data-nivel=\"basico\"] | template#tpl-leccion presente y oculto del flujo visible",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><ul id=\"lista-lecciones\"><li data-unidad=\"1\" data-nivel=\"basico\">Anatomía HTML5</li></ul></body></html>"
          },
          {
            "id": "html-u7-l2-example-2",
            "title": "Uso de inert en el fondo junto a <dialog open> y hidden",
            "explanation": "Diálogo activo sobre un <main inert> para impedir navegación hacia el fondo, más un bloque auxiliar oculto con hidden.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Estados hidden e inert</title>\n</head>\n<body>\n  <main inert>\n    <h1>Panel principal</h1>\n    <button type=\"button\">Acción bloqueada mientras el aviso esté abierto</button>\n    <p id=\"nota-oculta\" hidden>Detalle oculto hasta activarse.</p>\n  </main>\n\n  <dialog open aria-labelledby=\"dlg-titulo\">\n    <h2 id=\"dlg-titulo\">Confirmar cierre</h2>\n    <form method=\"dialog\">\n      <button type=\"submit\">Aceptar</button>\n    </form>\n  </dialog>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: main[inert] > (h1, button, p#nota-oculta[hidden]) | dialog[open][aria-labelledby=\"dlg-titulo\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main inert><h1>Panel principal</h1></main><dialog open><h2>Confirmar cierre</h2></dialog></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u7-l2-ex1",
            "title": "Añadir atributos data-* en kebab-case",
            "prompt": "Añade a cada <li> de la lista los atributos data-codigo y data-duracion-min: el primero con \"html-1\" y \"12\", y el segundo con \"html-2\" y \"15\".",
            "hint": "Escribe <li data-codigo=\"html-1\" data-duracion-min=\"12\">...</li> en el primero y de forma análoga en el segundo.",
            "initialCode": "<ul>\n  <li>Anatomía de documento</li>\n  <li>Jerarquía de encabezados</li>\n</ul>",
            "expectedOutput": "DOM verificado: li[0][data-codigo=\"html-1\"][data-duracion-min=\"12\"] | li[1][data-codigo=\"html-2\"][data-duracion-min=\"15\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<ul>\n  <li data-codigo=\"html-1\" data-duracion-min=\"12\">Anatomía de documento</li>\n  <li data-codigo=\"html-2\" data-duracion-min=\"15\">Jerarquía de encabezados</li>\n</ul>",
            "mustContain": [
              "data-codigo=\"html-1\"",
              "data-duracion-min=\"12\"",
              "data-codigo=\"html-2\"",
              "data-duracion-min=\"15\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "ul > li[data-codigo=\"html-1\"][data-duracion-min=\"12\"]",
                  "minCount": 1,
                  "textIncludes": "Anatomía de documento"
                },
                {
                  "selector": "ul > li[data-codigo=\"html-2\"][data-duracion-min=\"15\"]",
                  "minCount": 1,
                  "textIncludes": "Jerarquía de encabezados"
                }
              ]
            }
          },
          {
            "id": "html-u7-l2-ex2",
            "title": "Definir plantilla reutilizable <template>",
            "prompt": "Crea una etiqueta <template id=\"tpl-alerta\"> que contenga un <div role=\"status\" aria-live=\"polite\" data-tipo=\"info\"><p>Mensaje de plantilla</p></div>.",
            "hint": "Recuerda que el contenido de <template> lleva HTML estándar válido dentro de <template id=\"tpl-alerta\">...</template>.",
            "initialCode": "<!-- Define el template reutilizable aquí -->",
            "expectedOutput": "DOM verificado: template#tpl-alerta con fragmento interno div[role=\"status\"][aria-live=\"polite\"][data-tipo=\"info\"] > p=\"Mensaje de plantilla\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<template id=\"tpl-alerta\"><div role=\"status\" aria-live=\"polite\" data-tipo=\"info\"><p>Mensaje de plantilla</p></div></template>",
            "mustContain": [
              "<template id=\"tpl-alerta\">",
              "role=\"status\"",
              "aria-live=\"polite\"",
              "data-tipo=\"info\"",
              "<p>Mensaje de plantilla</p>",
              "</template>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "template#tpl-alerta",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u7-l2-ex3",
            "title": "Corregir atributos inventados y diferenciar hidden de inert",
            "prompt": "Repara este bloque: 1) cambia itemId=\"99\" por data-item-id=\"99\" en el <article>; 2) el <main> tiene hidden por error cuando debería permanecer visible pero bloqueado detrás del <dialog open>: cambia hidden por inert en <main>; 3) añade hidden al <p id=\"ayuda-extra\"> que sí debe permanecer oculto.",
            "hint": "Reemplaza <main hidden> por <main inert>, itemId=\"99\" por data-item-id=\"99\" y agrega hidden en <p id=\"ayuda-extra\" hidden>.",
            "initialCode": "<main hidden>\n  <article itemId=\"99\">\n    <h1>Producto destacado</h1>\n    <p id=\"ayuda-extra\">Especificaciones extendidas ocultas.</p>\n  </article>\n</main>\n<dialog open aria-labelledby=\"tit-compra\">\n  <h2 id=\"tit-compra\">Resumen</h2>\n  <form method=\"dialog\"><button type=\"submit\">Cerrar</button></form>\n</dialog>",
            "expectedOutput": "DOM verificado: main[inert] > article[data-item-id=\"99\"] > p#ayuda-extra[hidden] | dialog[open]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Producto destacado</title></head><body><main inert><article data-item-id=\"99\"><h1>Producto destacado</h1><p id=\"ayuda-extra\" hidden>Especificaciones extendidas ocultas.</p></article></main><dialog open aria-labelledby=\"tit-compra\"><h2 id=\"tit-compra\">Resumen</h2><form method=\"dialog\"><button type=\"submit\">Cerrar</button></form></dialog></body></html>",
            "mustContain": [
              "<main inert>",
              "data-item-id=\"99\"",
              "id=\"ayuda-extra\" hidden",
              "<dialog open"
            ],
            "mustNotContain": [
              "itemId=\"99\"",
              "<main hidden>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "main[inert] > article[data-item-id=\"99\"]",
                  "minCount": 1
                },
                {
                  "selector": "p#ayuda-extra[hidden]",
                  "minCount": 1
                },
                {
                  "selector": "dialog[open]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u7-l2-ex4",
            "title": "Arquitectura combinada de plantilla, data-* y estado inert",
            "prompt": "Construye una página con: 1) <main inert><article data-curso=\"html\" data-unidad=\"7\"><h1>Arquitectura</h1><section id=\"panel-avanzado\" hidden><h2>Detalles ocultos</h2></section></article></main>; 2) <template id=\"tpl-tarjeta\"><article data-curso=\"\"><h2 class=\"titulo\"></h2></article></template>; 3) <dialog open aria-labelledby=\"dlg-bienvenida\"><h2 id=\"dlg-bienvenida\">Aviso</h2><form method=\"dialog\"><button type=\"submit\">Continuar</button></form></dialog>.",
            "hint": "Asegúrate de que main, template y dialog sean hermanos directos en el documento.",
            "initialCode": "<!-- Construye main[inert], template y dialog[open] -->",
            "expectedOutput": "DOM verificado: main[inert] > article[data-curso=\"html\"][data-unidad=\"7\"] > section#panel-avanzado[hidden] | template#tpl-tarjeta | dialog[open][aria-labelledby=\"dlg-bienvenida\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<main inert><article data-curso=\"html\" data-unidad=\"7\"><h1>Arquitectura</h1><section id=\"panel-avanzado\" hidden><h2>Detalles ocultos</h2></section></article></main>\n<template id=\"tpl-tarjeta\"><article data-curso=\"\"><h2 class=\"titulo\"></h2></article></template>\n<dialog open aria-labelledby=\"dlg-bienvenida\"><h2 id=\"dlg-bienvenida\">Aviso</h2><form method=\"dialog\"><button type=\"submit\">Continuar</button></form></dialog>",
            "mustContain": [
              "<main inert>",
              "data-curso=\"html\"",
              "data-unidad=\"7\"",
              "id=\"panel-avanzado\" hidden",
              "<template id=\"tpl-tarjeta\">",
              "aria-labelledby=\"dlg-bienvenida\"",
              "method=\"dialog\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "main[inert] > article[data-curso=\"html\"][data-unidad=\"7\"]",
                  "minCount": 1
                },
                {
                  "selector": "article > h1",
                  "minCount": 1,
                  "textIncludes": "Arquitectura"
                },
                {
                  "selector": "article > section#panel-avanzado[hidden] > h2",
                  "minCount": 1,
                  "textIncludes": "Detalles ocultos"
                },
                {
                  "selector": "template#tpl-tarjeta",
                  "minCount": 1
                },
                {
                  "selector": "dialog[open][aria-labelledby=\"dlg-bienvenida\"] > h2#dlg-bienvenida",
                  "minCount": 1,
                  "textIncludes": "Aviso"
                },
                {
                  "selector": "dialog > form[method=\"dialog\"] > button[type=\"submit\"]",
                  "minCount": 1,
                  "textIncludes": "Continuar"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Rendimiento en el HTML del documento",
      "type": "EXERCISE_GUIDED",
      "xpReward": 230,
      "content": {
        "context": "Incluso el mejor CSS o servidor falla si el propio documento HTML bloquea el renderizado poniendo un <script> síncrono en <head>, olvida width y height en imágenes generando saltos visuales (CLS), o esconde la tipografía e imagen principal hasta el final de la cascada de carga.",
        "theory": "Las decisiones directamente en el marcado HTML determinan la velocidad percibida (Core Web Vitals): 1. Carga no bloqueante de scripts (defer vs async): - <script src=\"app.js\"> (sin atributos en <head>): detiene el análisis HTML mientras descarga y ejecuta el archivo, retrasando la pintura inicial. - <script src=\"app.js\" defer>: descarga en paralelo sin pausar el HTML y espera a que el DOM termine de parsearse, ejecutándose en orden secuencial antes de DOMContentLoaded. Es la opción recomendada para scripts de aplicación. - <script src=\"analitica.js\" async>: descarga en paralelo pero se ejecuta en cuanto termina de descargarse, sin garantizar orden relativo entre varios scripts; útil solo para scripts independientes (p. ej. telemetría aislada). 2. Sugerencias tempranas de recursos (rel=\"preload\" y fetchpriority): - <link rel=\"preload\" href=\"tipografia.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>: indica al navegador en <head> que descargue con alta prioridad un recurso crítico descubierto tarde. El atributo as (font, image, style) es obligatorio para asignar prioridad correcta; las fuentes requieren además crossorigin. - fetchpriority=\"high\": en la imagen hero principal (junto con evitar loading=\"lazy\"), acelera el Largest Contentful Paint (LCP). 3. Prevención de Cumulative Layout Shift (CLS): - Toda imagen (<img>) y marco (<iframe> / <video>) debe declarar width y height enteros para que el navegador reserve exactamente su relación de aspecto antes de que llegue el archivo binario.",
        "comparison": "- Usar <link rel=\"preload\"> sin el atributo as: el navegador puede descargar el recurso dos veces o ignorar la prioridad adecuada. - Usar async para dos scripts donde el segundo depende del primero: como async ejecuta en orden de llegada por red, produce fallos intermitentes de carrera; usa defer. - Poner loading=\"lazy\" + fetchpriority=\"high\" en la misma imagen: son instrucciones contradictorias para el navegador.",
        "instructions": "Optimizar el orden de carga en <head> y el documento mediante rel=\"preload\", distinguir el impacto de <script defer> frente a async sobre el parseo HTML, priorizar el recurso principal con fetchpriority=\"high\" y prevenir cambios de diseño (CLS) declarando dimensiones explícitas.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u7-l3-example-1",
            "title": "<head> optimizado con preload, defer y async",
            "explanation": "Declaración no bloqueante en <head> evaluada por estructura DOM en el entorno sandbox sin descargas externas.",
            "code": "<!doctype html><html lang=\"es\"><head><link rel=\"preload\" href=\"assets/brand.woff2\" as=\"font\" type=\"font/woff2\" crossorigin><meta name=\"description\" content=\"Interfaz preparada para cargar recursos de forma segura.\"></head><body><main><h1>Rendimiento seguro</h1><p>La vista de lección bloquea JavaScript; los recursos se muestran como metadatos y el código ejecutable permanece deshabilitado.</p><a href=\"assets/app.js\">Revisar el recurso de aplicación (no ejecutado)</a></main></body></html>",
            "expectedOutput": "Vista previa HTML segura: preload de fuente y descripción disponibles; los scripts ejecutables permanecen bloqueados por la política del navegador.",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u7-l3-example-2",
            "title": "Imagen LCP priorizada vs imagen inferior diferida sin CLS",
            "explanation": "Contraste entre imagen superior con fetchpriority=\"high\" e imagen inferior con loading=\"lazy\", ambas con width y height.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Prevención de CLS y LCP</title>\n</head>\n<body>\n  <main>\n    <h1>Portada</h1>\n    <img src=\"img/portada.webp\" alt=\"Laboratorio de arquitectura web\" width=\"1200\" height=\"600\" fetchpriority=\"high\" decoding=\"async\">\n    <section>\n      <h2>Galería inferior</h2>\n      <img src=\"img/detalle.webp\" alt=\"Esquema de nodos\" width=\"600\" height=\"400\" loading=\"lazy\" decoding=\"async\">\n    </section>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: img[0][width=\"1200\"][height=\"600\"][fetchpriority=\"high\"] (sin loading=\"lazy\") | img[1][width=\"600\"][height=\"400\"][loading=\"lazy\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u7-l3-ex1",
            "title": "Precargar tipografía crítica en <head>",
            "prompt": "Añade dentro de <head> la precarga de recursos/texto.woff2 usando rel=\"preload\", as=\"font\", type=\"font/woff2\" y crossorigin.",
            "hint": "Las precargas de fuentes requieren siempre as=\"font\" y el atributo crossorigin.",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Precarga de Fuente</title>\n  <!-- Añade el link preload aquí -->\n</head>\n<body>\n  <main><h1>Tipografía lista</h1></main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: head > link[rel=\"preload\"][href=\"recursos/texto.woff2\"][as=\"font\"][type=\"font/woff2\"][crossorigin]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Precarga de Fuente</title><link rel=\"preload\" href=\"recursos/texto.woff2\" as=\"font\" type=\"font/woff2\" crossorigin></head><body><main><h1>Tipografía lista</h1></main></body></html>",
            "mustContain": [
              "rel=\"preload\"",
              "href=\"recursos/texto.woff2\"",
              "as=\"font\"",
              "type=\"font/woff2\"",
              "crossorigin"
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
                  "textIncludes": "Precarga de Fuente"
                },
                {
                  "selector": "head > link",
                  "minCount": 1,
                  "attr": {
                    "rel": "preload",
                    "href": "recursos/texto.woff2",
                    "as": "font",
                    "type": "font/woff2",
                    "crossorigin": ""
                  }
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Tipografía lista"
                }
              ]
            }
          },
          {
            "id": "html-u7-l3-ex2",
            "title": "Evitar bloqueo de parseo con defer y async",
            "prompt": "En el <head>, precarga de forma segura los tres recursos del ejercicio con <link rel=\"preload\" as=\"script\">: nucleo.js, interfaz.js y telemetria.js. Este entorno bloquea etiquetas <script> ejecutables, por lo que practica la declaración de recursos sin ejecutarlos.",
            "hint": "Usa tres elementos <link rel=\"preload\" as=\"script\" href=\"...\"> dentro de <head>, uno por archivo. No añadas etiquetas <script>.",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Carga de Scripts</title>\n  <script src=\"js/nucleo.js\"></script>\n  <script src=\"js/interfaz.js\"></script>\n  <script src=\"js/telemetria.js\"></script>\n</head>\n<body>\n  <main><h1>Aplicación</h1></main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: 3 recursos script precargados y ninguna etiqueta script ejecutable.",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Recursos de la aplicación</title><link rel=\"preload\" as=\"script\" href=\"js/nucleo.js\"><link rel=\"preload\" as=\"script\" href=\"js/interfaz.js\"><link rel=\"preload\" as=\"script\" href=\"js/telemetria.js\"></head><body><main><h1>Aplicación</h1></main></body></html>",
            "mustContain": [
              "rel=\"preload\" as=\"script\" href=\"js/nucleo.js\"",
              "rel=\"preload\" as=\"script\" href=\"js/interfaz.js\"",
              "rel=\"preload\" as=\"script\" href=\"js/telemetria.js\""
            ],
            "mustNotContain": [
              "<script"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "head > link[rel=\"preload\"][as=\"script\"][href=\"js/nucleo.js\"]",
                  "minCount": 1
                },
                {
                  "selector": "head > link[rel=\"preload\"][as=\"script\"][href=\"js/interfaz.js\"]",
                  "minCount": 1
                },
                {
                  "selector": "head > link[rel=\"preload\"][as=\"script\"][href=\"js/telemetria.js\"]",
                  "minCount": 1
                },
                {
                  "selector": "script",
                  "maxCount": 0
                }
              ]
            }
          },
          {
            "id": "html-u7-l3-ex3",
            "title": "Corregir imagen LCP sin dimensiones y contradicción de carga",
            "prompt": "La imagen principal del encabezado (img/hero.webp) tiene loading=\"lazy\" por error y le faltan sus dimensiones intrínsecas (width=\"960\", height=\"540\"). Reemplaza loading=\"lazy\" por fetchpriority=\"high\" y agrega width=\"960\" y height=\"540\".",
            "hint": "Borra loading=\"lazy\" y agrega width=\"960\" height=\"540\" fetchpriority=\"high\" en <img>.",
            "initialCode": "<main>\n  <h1>Portal de Noticias</h1>\n  <img src=\"img/hero.webp\" alt=\"Redacción central del diario\" loading=\"lazy\">\n</main>",
            "expectedOutput": "DOM verificado: img[src=\"img/hero.webp\"][width=\"960\"][height=\"540\"][fetchpriority=\"high\"] (sin loading=\"lazy\")",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<main>\n  <h1>Portal de Noticias</h1>\n  <img src=\"img/hero.webp\" alt=\"Redacción central del diario\" width=\"960\" height=\"540\" fetchpriority=\"high\">\n</main>",
            "mustContain": [
              "width=\"960\"",
              "height=\"540\"",
              "fetchpriority=\"high\""
            ],
            "mustNotContain": [
              "loading=\"lazy\""
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Portal de Noticias"
                },
                {
                  "selector": "main > img[src=\"img/hero.webp\"][alt=\"Redacción central del diario\"][width=\"960\"][height=\"540\"][fetchpriority=\"high\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u7-l3-ex4",
            "title": "Cabecera y portada completas orientadas a Core Web Vitals",
            "prompt": "Construye un documento HTML5 con <head> que contenga UTF-8, viewport, <title>Rendimiento Web</title>, <link rel=\"preload\" href=\"assets/portada.webp\" as=\"image\">, <link rel=\"preload\" href=\"assets/sans.woff2\" as=\"font\" type=\"font/woff2\" crossorigin> y <link rel=\"preload\" href=\"assets/ui.js\" as=\"script\">. En <body>, añade <main><h1>Rendimiento Web</h1><img src=\"assets/portada.webp\" alt=\"Gráfica de velocidad\" width=\"1000\" height=\"500\" fetchpriority=\"high\"><img src=\"assets/anexo.webp\" alt=\"Comparativa secundaria\" width=\"600\" height=\"300\" loading=\"lazy\" decoding=\"async\"></main>.",
            "hint": "Revisa que el primer <img> NO tenga loading=\"lazy\" y el segundo sí lo incluya junto a decoding=\"async\".",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <!-- Agrega title y los tres link preload -->\n</head>\n<body>\n  <!-- Agrega main con h1 y ambas imágenes optimizadas -->\n</body>\n</html>",
            "expectedOutput": "DOM verificado: head(3 link[rel=\"preload\"]) | main > (h1, img[0][fetchpriority=\"high\"][width=\"1000\"][height=\"500\"], img[1][loading=\"lazy\"][decoding=\"async\"][width=\"600\"][height=\"300\"])",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Rendimiento Web</title><link rel=\"preload\" href=\"assets/portada.webp\" as=\"image\"><link rel=\"preload\" href=\"assets/sans.woff2\" as=\"font\" type=\"font/woff2\" crossorigin><link rel=\"preload\" href=\"assets/ui.js\" as=\"script\"></head><body><main><h1>Rendimiento Web</h1><img src=\"assets/portada.webp\" alt=\"Gráfica de velocidad\" width=\"1000\" height=\"500\" fetchpriority=\"high\"><img src=\"assets/anexo.webp\" alt=\"Comparativa secundaria\" width=\"600\" height=\"300\" loading=\"lazy\" decoding=\"async\"></main></body></html>",
            "mustContain": [
              "as=\"image\"",
              "as=\"font\"",
              "as=\"script\"",
              "crossorigin",
              "fetchpriority=\"high\"",
              "loading=\"lazy\"",
              "decoding=\"async\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html[lang=\"es\"]",
                  "minCount": 1
                },
                {
                  "selector": "head > meta[charset=\"UTF-8\"]",
                  "minCount": 1
                },
                {
                  "selector": "head > meta[name=\"viewport\"]",
                  "minCount": 1,
                  "attrIncludes": {
                    "content": "width=device-width"
                  }
                },
                {
                  "selector": "head > title",
                  "minCount": 1,
                  "textIncludes": "Rendimiento Web"
                },
                {
                  "selector": "head > link[rel=\"preload\"][href=\"assets/portada.webp\"][as=\"image\"]",
                  "minCount": 1
                },
                {
                  "selector": "head > link[rel=\"preload\"][href=\"assets/sans.woff2\"][as=\"font\"][type=\"font/woff2\"][crossorigin]",
                  "minCount": 1
                },
                {
                  "selector": "head > link[rel=\"preload\"][href=\"assets/ui.js\"][as=\"script\"]",
                  "minCount": 1
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Rendimiento Web"
                },
                {
                  "selector": "main > img[src=\"assets/portada.webp\"][alt=\"Gráfica de velocidad\"][width=\"1000\"][height=\"500\"][fetchpriority=\"high\"]",
                  "minCount": 1
                },
                {
                  "selector": "main > img[src=\"assets/anexo.webp\"][alt=\"Comparativa secundaria\"][width=\"600\"][height=\"300\"][loading=\"lazy\"][decoding=\"async\"]",
                  "minCount": 1
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Proyecto integrador — Landing documental semántica, accesible y optimizada para SEO",
      "type": "EXERCISE_GUIDED",
      "xpReward": 260,
      "content": {
        "context": "En proyectos reales de ingeniería web, estas piezas nunca viven aisladas: una página de documentación o lanzamiento de producto exige que el <head>, las regiones de página, las tablas, los formularios y los controles nativos trabajen juntos en armonía sin conflictos de id, jerarquía ni accesibilidad.",
        "theory": "Al diseñar una landing documental o página de producto completa desde cero, conviene seguir un orden arquitectónico en cuatro capas verificables: 1. Capa de metadatos y rendimiento (<head>): <!DOCTYPE html>, lang=\"es\", charset=\"UTF-8\", viewport, <title>, <meta name=\"description\">, <link rel=\"canonical\">, etiquetas og:, <link rel=\"preload\"> si aplica, y datos estructurados <script type=\"application/ld+json\"> válidos. 2. Capa de orientación y navegación (<body> inicial): enlace skip link (<a href=\"#contenido\" class=\"skip-link\">), <header> con marca y <nav aria-label=\"Navegación principal\"> marcando la ruta activa con aria-current=\"page\". 3. Capa de contenido principal (<main id=\"contenido\" tabindex=\"-1\">): un único <h1>, secciones temáticas <section> con <h2> continuos, figuras (<figure> + <figcaption>), tabla accesible (<caption>, <thead>, <tbody>, scope), acordeón declarativo (<details name>), y un formulario de contacto/registro (<fieldset>, <legend>, <label for>, validación nativa y aria-describedby). 4. Capa de cierre (<footer>): información editorial y <nav aria-label=\"Navegación legal\"> diferenciada.",
        "comparison": "- Repetir id entre el formulario, la tabla y los landmarks: cada id (contenido, temario, correo) debe ser estrictamente único en todo el documento. - Romper la secuencia de encabezados (h1 → h3) al juntar varias secciones: mantén siempre <h1> en la portada principal y <h2> para cada <section> de primer nivel. - Incluir datos en JSON-LD que contradicen el <h1> o <title>: asegúrate de que el título y descripción visibles coincidan con los metadatos de <head>.",
        "instructions": "Integrar en una arquitectura documental completa todas las capas del curso: <head> técnico con SEO, Open Graph, JSON-LD y preload; navegación accesible con skip link y landmarks nombrados; contenido semántico con figuras, tabla de especificaciones, acordeón <details>, formulario validado y pie estructural.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u7-l4-example-1",
            "title": "Cabecera SEO + JSON-LD + Landmark de entrada",
            "explanation": "Primera mitad arquitectónica de una landing documental lista para producción.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Atlas de Diseño Accesible</title>\n  <meta name=\"description\" content=\"Guía práctica de patrones semánticos HTML5 para equipos de producto.\">\n  <link rel=\"canonical\" href=\"https://ejemplo.org/atlas-accesible\">\n  <meta property=\"og:type\" content=\"website\">\n  <meta property=\"og:title\" content=\"Atlas de Diseño Accesible\">\n  <script type=\"application/ld+json\">\n  {\n    \"@context\": \"https://schema.org\",\n    \"@type\": \"Course\",\n    \"name\": \"Atlas de Diseño Accesible\",\n    \"inLanguage\": \"es\",\n    \"provider\": {\n      \"@type\": \"Organization\",\n      \"name\": \"CodeNexus\"\n    }\n  }\n  </script>\n</head>\n<body>\n  <a href=\"#contenido\" class=\"skip-link\">Saltar al contenido</a>\n  <header>\n    <nav aria-label=\"Navegación principal\">\n      <ul>\n        <li><a href=\"index.html\" aria-current=\"page\">Inicio</a></li>\n        <li><a href=\"#registro\">Registro</a></li>\n      </ul>\n    </nav>\n  </header>\n  <main id=\"contenido\" tabindex=\"-1\">\n    <h1>Atlas de Diseño Accesible</h1>\n    <p>Publicado el <time datetime=\"2026-11-05\">5 de noviembre de 2026</time>.</p>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: head(SEO + og:* + JSON-LD Course válido) | body > (skip-link, header > nav[aria-label], main#contenido[tabindex=\"-1\"] > h1 + time[datetime])",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u7-l4-example-2",
            "title": "Núcleo funcional con tabla, acordeón y formulario",
            "explanation": "Segunda mitad arquitectónica integrando tabla con scope, <details name> y formulario en <fieldset>.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Módulos y Registro</title>\n</head>\n<body>\n  <main>\n    <section aria-labelledby=\"tit-plan\">\n      <h2 id=\"tit-plan\">Plan de sesiones</h2>\n      <table>\n        <caption>Sesiones abiertas</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\">Bloque</th>\n            <th scope=\"col\">Duración</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <th scope=\"row\">Semántica</th>\n            <td>45 min</td>\n          </tr>\n        </tbody>\n      </table>\n    </section>\n\n    <section aria-labelledby=\"tit-faq\">\n      <h2 id=\"tit-faq\">Preguntas frecuentes</h2>\n      <details name=\"faq-landing\" open>\n        <summary>¿Es gratuito el acceso inicial?</summary>\n        <p>Sí, la primera unidad es abierta sin registro.</p>\n      </details>\n    </section>\n\n    <section aria-labelledby=\"tit-reg\">\n      <h2 id=\"tit-reg\">Solicitar información</h2>\n      <form action=\"/consulta\" method=\"post\">\n        <fieldset>\n          <legend>Contacto</legend>\n          <label for=\"email-contacto\">Correo</label>\n          <input id=\"email-contacto\" name=\"email\" type=\"email\" required autocomplete=\"email\">\n        </fieldset>\n        <button type=\"submit\">Enviar</button>\n      </form>\n    </section>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: 3 section[aria-labelledby] | table(caption+thead+tbody+scope) | details[name=\"faq-landing\"][open] | form > fieldset > legend + label/input[required]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u7-l4-ex1",
            "title": "Capa <head> unificada de la landing",
            "prompt": "Completa el <head> del proyecto Guía HTML5 Pro (https://ejemplo.org/guia-html5) con: <meta name=\"description\" content=\"Especificación práctica de HTML5 accesible y SEO.\">, <link rel=\"canonical\" href=\"https://ejemplo.org/guia-html5\">, <meta property=\"og:title\" content=\"Guía HTML5 Pro\"> y un <script type=\"application/ld+json\"> válido con @context: \"https://schema.org\", @type: \"Article\" y headline: \"Guía HTML5 Pro\".",
            "hint": "Revisa que el JSON-LD no tenga comas finales después de \"Guía HTML5 Pro\".",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Guía HTML5 Pro</title>\n  <!-- Añade description, canonical, og:title y script JSON-LD -->\n</head>\n<body>\n  <main><h1>Guía HTML5 Pro</h1></main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: head > (meta[name=\"description\"], link[rel=\"canonical\"], meta[property=\"og:title\"], script[type=\"application/ld+json\"] JSON válido)",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Guía HTML5 Pro</title><meta name=\"description\" content=\"Especificación práctica de HTML5 accesible y SEO.\"><link rel=\"canonical\" href=\"https://ejemplo.org/guia-html5\"><meta property=\"og:title\" content=\"Guía HTML5 Pro\"><script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"Guía HTML5 Pro\"}</script></head><body><main><h1>Guía HTML5 Pro</h1></main></body></html>",
            "mustContain": [
              "name=\"description\"",
              "rel=\"canonical\"",
              "property=\"og:title\"",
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
                  "textIncludes": "Guía HTML5 Pro"
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "name": "description",
                    "content": "Especificación práctica de HTML5 accesible y SEO."
                  }
                },
                {
                  "selector": "head > link",
                  "minCount": 1,
                  "attr": {
                    "rel": "canonical",
                    "href": "https://ejemplo.org/guia-html5"
                  }
                },
                {
                  "selector": "head > meta",
                  "minCount": 1,
                  "attr": {
                    "property": "og:title",
                    "content": "Guía HTML5 Pro"
                  }
                },
                {
                  "selector": "head > script[type=\"application/ld+json\"]",
                  "minCount": 1,
                  "textIncludes": "Guía HTML5 Pro"
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Guía HTML5 Pro"
                }
              ]
            }
          },
          {
            "id": "html-u7-l4-ex2",
            "title": "Cabecera con skip link, portada LCP e ilustración",
            "prompt": "Completa el cuerpo de la landing con: <a href=\"#contenido-landing\" class=\"skip-link\">Saltar al contenido</a>, <header><nav aria-label=\"Navegación principal\"><a href=\"index.html\" aria-current=\"page\">Portada</a><a href=\"#temario\">Temario</a></nav></header>, y <main id=\"contenido-landing\" tabindex=\"-1\"><h1>Arquitectura HTML5</h1><figure><img src=\"img/portada.webp\" alt=\"Estructura semántica de página web\" width=\"900\" height=\"450\" fetchpriority=\"high\"><figcaption>Mapa visual de regiones HTML5.</figcaption></figure></main>.",
            "hint": "Mantén <figure> dentro de <main id=\"contenido-landing\" tabindex=\"-1\">.",
            "initialCode": "<!-- Construye skip link, header/nav y main con figure -->",
            "expectedOutput": "DOM verificado: a.skip-link[href=\"#contenido-landing\"] | header > nav[aria-label] > a[aria-current=\"page\"] | main#contenido-landing[tabindex=\"-1\"] > figure > img[fetchpriority=\"high\"][width=\"900\"][height=\"450\"] + figcaption",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><a href=\"#contenido-landing\" class=\"skip-link\">Saltar al contenido</a><header><nav aria-label=\"Navegación principal\"><a href=\"index.html\" aria-current=\"page\">Portada</a><a href=\"#temario\">Temario</a></nav></header><main id=\"contenido-landing\" tabindex=\"-1\"><h1>Arquitectura HTML5</h1><figure><img src=\"img/portada.webp\" alt=\"Estructura semántica de página web\" width=\"900\" height=\"450\" fetchpriority=\"high\"><figcaption>Mapa visual de regiones HTML5.</figcaption></figure></main></body></html>",
            "mustContain": [
              "href=\"#contenido-landing\"",
              "aria-current=\"page\"",
              "id=\"contenido-landing\"",
              "tabindex=\"-1\"",
              "fetchpriority=\"high\"",
              "<figcaption>"
            ],
            "mustNotContain": [
              "loading=\"lazy\""
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "body > a",
                  "minCount": 1,
                  "attr": {
                    "href": "#contenido-landing",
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
                    "href": "index.html",
                    "aria-current": "page"
                  }
                },
                {
                  "selector": "nav > a",
                  "minCount": 1,
                  "attr": {
                    "href": "#temario"
                  }
                },
                {
                  "selector": "body > main",
                  "minCount": 1,
                  "attr": {
                    "id": "contenido-landing",
                    "tabindex": "-1"
                  }
                },
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Arquitectura HTML5"
                },
                {
                  "selector": "figure > img",
                  "minCount": 1,
                  "attr": {
                    "src": "img/portada.webp",
                    "alt": "Estructura semántica de página web",
                    "width": "900",
                    "height": "450",
                    "fetchpriority": "high"
                  }
                },
                {
                  "selector": "figure > figcaption",
                  "minCount": 1,
                  "textIncludes": "Mapa visual de regiones HTML5."
                }
              ]
            }
          },
          {
            "id": "html-u7-l4-ex3",
            "title": "Integrar tabla accesible y acordeón FAQ sin errores",
            "prompt": "Corrige los 4 fallos en este bloque de landing: 1) mueve <summary>¿Incluye ejemplos?</summary> como primer hijo de <details name=\"faq\">; 2) añade scope=\"col\" a los <th> del <thead> y cambia <td>Básico</td> por <th scope=\"row\">Básico</th>; 3) añade rel=\"noopener noreferrer\" al enlace externo con target=\"_blank\".",
            "hint": "Sube <summary>...</summary> justo debajo de <details name=\"faq\" open>.",
            "initialCode": "<section id=\"temario\">\n  <h2>Planes y dudas</h2>\n  <table>\n    <caption>Comparativa de acceso</caption>\n    <thead>\n      <tr>\n        <th>Nivel</th>\n        <th>Incluye</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td>Básico</td>\n        <td>25 lecciones</td>\n      </tr>\n    </tbody>\n  </table>\n  <details name=\"faq\" open>\n    <p>Sí, 50 ejemplos verificables.</p>\n    <summary>¿Incluye ejemplos?</summary>\n  </details>\n  <p><a href=\"https://html.spec.whatwg.org/\" target=\"_blank\">Consultar especificación</a></p>\n</section>",
            "expectedOutput": "DOM verificado: th[scope=\"col\"]=2 | th[scope=\"row\"]=\"Básico\" | details > summary:first-child | a[target=\"_blank\"][rel=\"noopener noreferrer\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><section id=\"temario\"><h2>Planes y dudas</h2><table><caption>Comparativa de acceso</caption><thead><tr><th scope=\"col\">Nivel</th><th scope=\"col\">Incluye</th></tr></thead><tbody><tr><th scope=\"row\">Básico</th><td>25 lecciones</td></tr></tbody></table><details name=\"faq\" open><summary>¿Incluye ejemplos?</summary><p>Sí, 50 ejemplos verificables.</p></details><p><a href=\"https://html.spec.whatwg.org/\" target=\"_blank\" rel=\"noopener noreferrer\">Consultar especificación</a></p></section></body></html>",
            "mustContain": [
              "scope=\"col\"",
              "<th scope=\"row\">Básico</th>",
              "rel=\"noopener noreferrer\""
            ],
            "mustNotContain": [
              "<td>Básico</td>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "th[scope=\"col\"]",
                  "minCount": 2
                },
                {
                  "selector": "th[scope=\"row\"]",
                  "minCount": 1,
                  "textIncludes": "Básico"
                },
                {
                  "selector": "details[name=\"faq\"] > summary:first-child",
                  "minCount": 1,
                  "textIncludes": "¿Incluye ejemplos?"
                },
                {
                  "selector": "a[target=\"_blank\"][rel=\"noopener noreferrer\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u7-l4-ex4",
            "title": "Proyecto final completo de landing documental",
            "prompt": "Construye el documento HTML5 completo (<!DOCTYPE html>, <html lang=\"es\">) para Manual de Semántica Web (https://ejemplo.org/manual): 1) <head> con UTF-8, viewport, <title>Manual de Semántica Web</title>, <meta name=\"description\" content=\"Guía práctica de HTML5 accesible.\">, <link rel=\"canonical\" href=\"https://ejemplo.org/manual\"> y <script type=\"application/ld+json\"> válido (@context: \"https://schema.org\", @type: \"Course\", name: \"Manual de Semántica Web\"); 2) <a href=\"#main-doc\" class=\"skip-link\">Ir al contenido</a>; 3) <header><nav aria-label=\"Principal\"><a href=\"index.html\" aria-current=\"page\">Inicio</a></nav></header>; 4) <main id=\"main-doc\" tabindex=\"-1\"><h1>Manual de Semántica Web</h1><section><h2>Resumen</h2><table><caption>Unidades</caption><thead><tr><th scope=\"col\">Unidad</th><th scope=\"col\">Tema</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>Fundamentos</td></tr></tbody></table></section><section><h2>Dudas</h2><details name=\"dudas\" open><summary>¿Es abierto?</summary><p>Sí, acceso libre.</p></details></section><section><h2>Boletín</h2><form action=\"/alta\" method=\"post\"><fieldset><legend>Suscripción</legend><label for=\"mail-doc\">Correo</label><input id=\"mail-doc\" name=\"correo\" type=\"email\" required autocomplete=\"email\"></fieldset><button type=\"submit\">Suscribir</button></form></section></main>; 5) <footer><nav aria-label=\"Legal\"><a href=\"privacidad.html\">Privacidad</a></nav></footer>.",
            "hint": "Construye por bloques ordenados (head → skip-link → header → main con 3 section → footer) cuidando que no se repita ningún id.",
            "initialCode": "<!-- Construye la landing documental completa aquí -->",
            "expectedOutput": "DOM verificado: doctype=html | html[lang=\"es\"] | head(SEO+JSON-LD Course válido) | skip-link -> main#main-doc[tabindex=\"-1\"] | 2 nav[aria-label] | table(caption+scope) | details[name=\"dudas\"][open] | form > fieldset > legend + label/input[required] | footer",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!DOCTYPE html><html lang=\"es\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><link rel=\"canonical\" href=\"https://ejemplo.org/manual\"><title>Manual de Semántica Web</title><meta name=\"description\" content=\"Guía práctica de HTML5 accesible.\"><script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Course\",\"name\":\"Manual de Semántica Web\"}</script></head><body><a href=\"#main-doc\" class=\"skip-link\">Ir al contenido</a><header><nav aria-label=\"Principal\"><a href=\"index.html\" aria-current=\"page\">Inicio</a></nav></header><main id=\"main-doc\" tabindex=\"-1\"><h1>Manual de Semántica Web</h1><section><h2>Resumen</h2><table><caption>Unidades</caption><thead><tr><th scope=\"col\">Unidad</th><th scope=\"col\">Tema</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>Fundamentos</td></tr></tbody></table></section><section><h2>Dudas</h2><details name=\"dudas\" open><summary>¿Es abierto?</summary><p>Sí, acceso libre.</p></details></section><section><h2>Boletín</h2><form action=\"/alta\" method=\"post\"><fieldset><legend>Suscripción</legend><label for=\"mail-doc\">Correo</label><input id=\"mail-doc\" name=\"correo\" type=\"email\" required autocomplete=\"email\"></fieldset><button type=\"submit\">Suscribir</button></form></section></main><footer><nav aria-label=\"Legal\"><a href=\"privacidad.html\">Privacidad</a></nav></footer></body></html>",
            "mustContain": [
              "<!DOCTYPE html>",
              "lang=\"es\"",
              "rel=\"canonical\"",
              "type=\"application/ld+json\"",
              "href=\"#main-doc\"",
              "aria-current=\"page\"",
              "<caption>Unidades</caption>",
              "scope=\"col\"",
              "scope=\"row\"",
              "<details name=\"dudas\" open>",
              "<fieldset>",
              "<legend>Suscripción</legend>",
              "for=\"mail-doc\"",
              "aria-label=\"Legal\""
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
                  "selector": "link",
                  "minCount": 1,
                  "attr": {
                    "rel": "canonical"
                  }
                },
                {
                  "selector": "script",
                  "minCount": 1,
                  "attr": {
                    "type": "application/ld+json"
                  }
                },
                {
                  "selector": "a",
                  "minCount": 1,
                  "attr": {
                    "href": "#main-doc"
                  }
                },
                {
                  "selector": "nav a",
                  "minCount": 1,
                  "attr": {
                    "aria-current": "page"
                  }
                },
                {
                  "selector": "caption",
                  "minCount": 1
                },
                {
                  "selector": "th",
                  "minCount": 1,
                  "attr": {
                    "scope": "col"
                  }
                },
                {
                  "selector": "th",
                  "minCount": 1,
                  "attr": {
                    "scope": "row"
                  }
                },
                {
                  "selector": "details",
                  "minCount": 1,
                  "attr": {
                    "name": "dudas"
                  }
                },
                {
                  "selector": "fieldset",
                  "minCount": 1
                },
                {
                  "selector": "legend",
                  "minCount": 1
                },
                {
                  "selector": "label",
                  "minCount": 1,
                  "attr": {
                    "for": "mail-doc"
                  }
                },
                {
                  "selector": "nav",
                  "minCount": 1,
                  "attr": {
                    "aria-label": "Legal"
                  }
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluación: HTML moderno, interacción nativa y arquitectura",
    "description": "Valida el dominio integrador de HTML5 moderno: <details>/<summary> con name, <dialog> con <form method=\"dialog\">, <template>, data-, hidden vs inert, optimización en <head> (preload, defer, async, fetchpriority, prevención de CLS) y arquitectura documental completa.",
    "passingScore": 70,
    "xpReward": 350,
    "theoryQuestions": [
      {
        "id": "html-u7-q1",
        "prompt": "¿Cómo logras en HTML5 moderno que varios elementos <details> funcionen como un acordeón exclusivo (solo uno abierto a la vez) sin escribir JavaScript?",
        "options": [
          "A: Asignando el mismo atributo name a todos los <details> del grupo.",
          "B: Poniendo open=\"false\" en cada <details>.",
          "C: Envolviendo los <details> dentro de un <template>.",
          "D: Añadiendo defer en el <summary>."
        ],
        "correctIndex": 0,
        "explanation": "Cuando varios elementos <details> comparten el mismo atributo name, el navegador cierra automáticamente el abierto al expandir otro del grupo."
      },
      {
        "id": "html-u7-q2",
        "prompt": "Si escribes <details open=\"false\">, ¿en qué estado se renderiza inicialmente el elemento?",
        "options": [
          "A: Cerrado, porque su valor es \"false\".",
          "B: Abierto, porque open es un atributo booleano y su sola presencia activa el estado abierto.",
          "C: Oculto completamente como si tuviera hidden.",
          "D: Deshabilitado como si tuviera inert."
        ],
        "correctIndex": 1,
        "explanation": "En HTML5 los atributos booleanos (open, required, disabled, hidden, inert) son verdaderos por el mero hecho de estar presentes; para desactivarlos deben omitirse del elemento."
      },
      {
        "id": "html-u7-q3",
        "prompt": "Mientras un <dialog> modal está abierto, quieres que el <main> de fondo siga viéndose en pantalla pero no pueda recibir foco de teclado, clics ni lectura por tecnologías de asistencia. ¿Qué atributo debes aplicar a <main>?",
        "options": [
          "A: hidden",
          "B: preload",
          "C: inert",
          "D: defer"
        ],
        "correctIndex": 2,
        "explanation": "inert desactiva la interactividad, el foco y la exposición accesible manteniendo el contenido visible; hidden lo ocultaría completamente de pantalla."
      },
      {
        "id": "html-u7-q4",
        "prompt": "¿Cuál es la forma estándar válida de almacenar un identificador personalizado de producto en un <article> HTML5?",
        "options": [
          "A: <article productId=\"405\">",
          "B: <article alt=\"405\">",
          "C: <article scope=\"405\">",
          "D: <article data-product-id=\"405\">"
        ],
        "correctIndex": 3,
        "explanation": "Todo atributo personalizado debe iniciar con el prefijo data- seguido de caracteres en minúsculas separados por guiones."
      },
      {
        "id": "html-u7-q5",
        "prompt": "Tienes dos scripts en <head>: base.js y componentes.js, donde componentes.js depende de que base.js se haya ejecutado antes y ambos manipulan el DOM. ¿Qué atributo debes usar en ambos?",
        "options": [
          "A: defer, porque descarga en paralelo, respeta el orden de aparición y ejecuta tras parsear el HTML.",
          "B: async, porque ejecuta inmediatamente al terminar de bajar aunque no siga orden.",
          "C: loading=\"lazy\", para retrasar los scripts al hacer scroll.",
          "D: type=\"application/ld+json\" en ambos archivos."
        ],
        "correctIndex": 0,
        "explanation": "defer preserva el orden secuencial de los scripts y espera a que el árbol DOM esté completamente construido sin bloquear el parseo HTML."
      },
      {
        "id": "html-u7-q6",
        "prompt": "¿Qué combinación en <img> previene saltos visuales (CLS) y prioriza correctamente la imagen principal superior (LCP)?",
        "options": [
          "A: Omitir width/height y añadir loading=\"lazy\".",
          "B: Declarar width y height enteros junto con fetchpriority=\"high\" sin loading=\"lazy\".",
          "C: Poner sandbox=\"\" en la etiqueta <img>.",
          "D: Colocar la imagen dentro de <template>."
        ],
        "correctIndex": 1,
        "explanation": "width y height permiten reservar el espacio exacto antes de cargar la imagen (CLS = 0), mientras fetchpriority=\"high\" sin loading=\"lazy\" acelera su descarga temprana."
      }
    ],
    "practicalTasks": [
      {
        "id": "html-u7-p1",
        "title": "Acordeón exclusivo, plantilla y diálogo nativo",
        "prompt": "Construye una vista con: 1) <main inert> que incluya dos <details name=\"guia\"> (Paso 1 con open y <p>Leer teoría.</p>, y Paso 2 cerrado con <p>Resolver práctica.</p>); 2) <template id=\"tpl-nota\"><p data-origen=\"sistema\">Nota reutilizable</p></template>; 3) <dialog open aria-labelledby=\"tit-fin\"><h2 id=\"tit-fin\">Unidad completada</h2><form method=\"dialog\"><button type=\"submit\">Cerrar</button></form></dialog>.",
        "hint": "Coloca <template> y <dialog> fuera de <main inert> para que el diálogo siga siendo interactivo.",
        "initialCode": "<!-- Integra main[inert] con details, template y dialog -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><body><main inert><details name=\"guia\" open><summary>Paso 1</summary><p>Leer teoría.</p></details><details name=\"guia\"><summary>Paso 2</summary><p>Resolver práctica.</p></details></main><template id=\"tpl-nota\"><p data-origen=\"sistema\">Nota reutilizable</p></template><dialog open aria-labelledby=\"tit-fin\"><h2 id=\"tit-fin\">Unidad completada</h2><form method=\"dialog\"><button type=\"submit\">Cerrar</button></form></dialog></body></html>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "body > main",
              "minCount": 1,
              "attr": {
                "inert": ""
              }
            },
            {
              "selector": "main > details",
              "minCount": 1,
              "attr": {
                "name": "guia",
                "open": ""
              }
            },
            {
              "selector": "details > summary",
              "minCount": 1,
              "textIncludes": "Paso 1"
            },
            {
              "selector": "details > p",
              "minCount": 1,
              "textIncludes": "Leer teoría."
            },
            {
              "selector": "main > details",
              "minCount": 1,
              "attr": {
                "name": "guia"
              }
            },
            {
              "selector": "details > summary",
              "minCount": 1,
              "textIncludes": "Paso 2"
            },
            {
              "selector": "details > p",
              "minCount": 1,
              "textIncludes": "Resolver práctica."
            },
            {
              "selector": "body > template",
              "minCount": 1,
              "attr": {
                "id": "tpl-nota"
              }
            },
            {
              "selector": "body > dialog",
              "minCount": 1,
              "attr": {
                "open": "",
                "aria-labelledby": "tit-fin"
              }
            },
            {
              "selector": "dialog > h2",
              "minCount": 1,
              "attr": {
                "id": "tit-fin"
              }
            },
            {
              "selector": "dialog > h2",
              "minCount": 1,
              "textIncludes": "Unidad completada"
            },
            {
              "selector": "dialog > form",
              "minCount": 1,
              "attr": {
                "method": "dialog"
              }
            },
            {
              "selector": "form > button",
              "minCount": 1,
              "attr": {
                "type": "submit"
              }
            },
            {
              "selector": "form > button",
              "minCount": 1,
              "textIncludes": "Cerrar"
            }
          ]
        },
        "mustContain": [
          "<main inert>",
          "name=\"guia\"",
          "<template id=\"tpl-nota\">",
          "data-origen=\"sistema\"",
          "aria-labelledby=\"tit-fin\"",
          "method=\"dialog\""
        ],
        "mustNotContain": [
          "open=\"false\""
        ]
      },
      {
        "id": "html-u7-p2",
        "title": "<head> de alto rendimiento con SEO y JSON-LD",
        "prompt": "Crea un documento con <head> que contenga: UTF-8, viewport, <title>Arquitectura HTML5</title>, <meta name=\"description\" content=\"Buenas prácticas de rendimiento y estructura HTML5.\">, <link rel=\"canonical\" href=\"https://ejemplo.org/arquitectura\">, <link rel=\"preload\" href=\"assets/fuente.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>, <link rel=\"preload\" href=\"assets/app.js\" as=\"script\">, <script type=\"application/ld+json\"> válido (@context: \"https://schema.org\", @type: \"Article\", headline: \"Arquitectura HTML5\"), y en <body> un <main><h1>Arquitectura HTML5</h1><img src=\"assets/portada.webp\" alt=\"Esquema general\" width=\"1200\" height=\"630\" fetchpriority=\"high\"></main>.",
        "hint": "Revisa que el <link rel=\"preload\"> de fuente incluya type=\"font/woff2\" y crossorigin.",
        "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <!-- Configura SEO, preload y JSON-LD -->\n</head>\n<body>\n  <!-- Agrega main con h1 e imagen LCP optimizada -->\n</body>\n</html>",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Arquitectura HTML5</title><meta name=\"description\" content=\"Buenas prácticas de rendimiento y estructura HTML5.\"><link rel=\"canonical\" href=\"https://ejemplo.org/arquitectura\"><link rel=\"preload\" href=\"assets/fuente.woff2\" as=\"font\" type=\"font/woff2\" crossorigin><link rel=\"preload\" href=\"assets/app.js\" as=\"script\"><script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"Arquitectura HTML5\"}</script></head><body><main><h1>Arquitectura HTML5</h1><img src=\"assets/portada.webp\" alt=\"Esquema general\" width=\"1200\" height=\"630\" fetchpriority=\"high\"></main></body></html>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "html[lang=\"es\"]",
              "minCount": 1
            },
            {
              "selector": "head > meta[charset=\"UTF-8\"]",
              "minCount": 1
            },
            {
              "selector": "head > meta[name=\"viewport\"]",
              "minCount": 1,
              "attrIncludes": {
                "content": "width=device-width"
              }
            },
            {
              "selector": "head > title",
              "minCount": 1,
              "textIncludes": "Arquitectura HTML5"
            },
            {
              "selector": "head > meta[name=\"description\"]",
              "minCount": 1,
              "attr": {
                "content": "Buenas prácticas de rendimiento y estructura HTML5."
              }
            },
            {
              "selector": "head > link[rel=\"canonical\"][href=\"https://ejemplo.org/arquitectura\"]",
              "minCount": 1
            },
            {
              "selector": "head > link[rel=\"preload\"][href=\"assets/fuente.woff2\"][as=\"font\"][type=\"font/woff2\"][crossorigin]",
              "minCount": 1
            },
            {
              "selector": "head > link[rel=\"preload\"][href=\"assets/app.js\"][as=\"script\"]",
              "minCount": 1
            },
            {
              "selector": "head > script[type=\"application/ld+json\"]",
              "minCount": 1,
              "textIncludes": "Arquitectura HTML5"
            },
            {
              "selector": "main > h1",
              "minCount": 1,
              "textIncludes": "Arquitectura HTML5"
            },
            {
              "selector": "main > img[src=\"assets/portada.webp\"][alt=\"Esquema general\"][width=\"1200\"][height=\"630\"][fetchpriority=\"high\"]",
              "minCount": 1
            }
          ]
        },
        "mustContain": [
          "rel=\"canonical\"",
          "rel=\"preload\"",
          "as=\"font\"",
          "crossorigin",
          "type=\"application/ld+json\"",
          "fetchpriority=\"high\"",
          "width=\"1200\"",
          "height=\"630\""
        ],
        "mustNotContain": [
          "loading=\"lazy\""
        ]
      },
      {
        "id": "html-u7-p3",
        "title": "Auditoría integral de página documental",
        "prompt": "Completa una página accesible con: <a href=\"#doc-principal\" class=\"skip-link\">Saltar al contenido</a>, <header><nav aria-label=\"Navegación principal\"><a href=\"index.html\" aria-current=\"page\">Documentación</a></nav></header>, <main id=\"doc-principal\" tabindex=\"-1\"><h1>Documentación de API</h1><table><caption>Endpoints</caption><thead><tr><th scope=\"col\">Ruta</th><th scope=\"col\">Método</th></tr></thead><tbody><tr><th scope=\"row\">/cursos</th><td>GET</td></tr></tbody></table><form action=\"/feedback\" method=\"post\"><fieldset><legend>Valoración</legend><label for=\"nota-fb\">Comentario</label><textarea id=\"nota-fb\" name=\"comentario\" rows=\"3\" required></textarea></fieldset><button type=\"submit\">Enviar</button></form></main>, y <footer><nav aria-label=\"Pie legal\"><a href=\"terminos.html\">Términos</a></nav></footer>.",
        "hint": "Respeta los nombres exactos de cada id (doc-principal, nota-fb) y sus referencias (#doc-principal, for=\"nota-fb\").",
        "initialCode": "<!-- Construye la página documental completa con skip link, landmarks, tabla y formulario -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><body><a href=\"#doc-principal\" class=\"skip-link\">Saltar al contenido</a><header><nav aria-label=\"Navegación principal\"><a href=\"index.html\" aria-current=\"page\">Documentación</a></nav></header><main id=\"doc-principal\" tabindex=\"-1\"><h1>Documentación de API</h1><table><caption>Endpoints</caption><thead><tr><th scope=\"col\">Ruta</th><th scope=\"col\">Método</th></tr></thead><tbody><tr><th scope=\"row\">/cursos</th><td>GET</td></tr></tbody></table><form action=\"/feedback\" method=\"post\"><fieldset><legend>Valoración</legend><label for=\"nota-fb\">Comentario</label><textarea id=\"nota-fb\" name=\"comentario\" rows=\"3\" required></textarea></fieldset><button type=\"submit\">Enviar</button></form></main><footer><nav aria-label=\"Pie legal\"><a href=\"terminos.html\">Términos</a></nav></footer></body></html>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "body > a",
              "minCount": 1,
              "attr": {
                "href": "#doc-principal",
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
                "href": "index.html",
                "aria-current": "page"
              }
            },
            {
              "selector": "body > main",
              "minCount": 1,
              "attr": {
                "id": "doc-principal",
                "tabindex": "-1"
              }
            },
            {
              "selector": "main > h1",
              "minCount": 1,
              "textIncludes": "Documentación de API"
            },
            {
              "selector": "table > caption",
              "minCount": 1,
              "textIncludes": "Endpoints"
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "attr": {
                "scope": "col"
              }
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "textIncludes": "Ruta"
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "attr": {
                "scope": "col"
              }
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "textIncludes": "Método"
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "attr": {
                "scope": "row"
              }
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "textIncludes": "/cursos"
            },
            {
              "selector": "tr > td",
              "minCount": 1,
              "textIncludes": "GET"
            },
            {
              "selector": "main > form",
              "minCount": 1,
              "attr": {
                "action": "/feedback",
                "method": "post"
              }
            },
            {
              "selector": "fieldset > legend",
              "minCount": 1,
              "textIncludes": "Valoración"
            },
            {
              "selector": "fieldset > label",
              "minCount": 1,
              "attr": {
                "for": "nota-fb"
              }
            },
            {
              "selector": "fieldset > label",
              "minCount": 1,
              "textIncludes": "Comentario"
            },
            {
              "selector": "fieldset > textarea",
              "minCount": 1,
              "attr": {
                "id": "nota-fb",
                "name": "comentario",
                "rows": "3",
                "required": ""
              }
            },
            {
              "selector": "form > button",
              "minCount": 1,
              "attr": {
                "type": "submit"
              }
            },
            {
              "selector": "form > button",
              "minCount": 1,
              "textIncludes": "Enviar"
            },
            {
              "selector": "footer > nav",
              "minCount": 1,
              "attr": {
                "aria-label": "Pie legal"
              }
            },
            {
              "selector": "nav > a",
              "minCount": 1,
              "attr": {
                "href": "terminos.html"
              }
            }
          ]
        },
        "mustContain": [
          "href=\"#doc-principal\"",
          "aria-current=\"page\"",
          "id=\"doc-principal\"",
          "tabindex=\"-1\"",
          "<caption>Endpoints</caption>",
          "scope=\"col\"",
          "scope=\"row\"",
          "<fieldset>",
          "for=\"nota-fb\"",
          "aria-label=\"Pie legal\""
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
