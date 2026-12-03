import type { SectionSeed } from '../types';

export const unit1 = {
  "concept": {
    "slug": "fundamentos-html",
    "title": "Fundamentos de HTML5",
    "description": "Valida el dominio de la anatomía documental HTML5 (<!DOCTYPE html>, lang, head, body), jerarquía de encabezados, énfasis semántico, enlaces seguros e imágenes accesibles con <figure>.",
    "orderIndex": 1
  },
  "lessons": [
    {
      "title": "Anatomía de un documento HTML5",
      "type": "INTRO",
      "xpReward": 100,
      "content": {
        "context": "Cada página web, desde una ficha de producto hasta un panel editorial o una documentación técnica, parte del mismo esqueleto raíz. Si omites el <!DOCTYPE html> o la codificación UTF-8, el navegador entra en modo de compatibilidad antiguo (quirks mode) o corrompe tildes y caracteres especiales como ñ y á.",
        "theory": "Un documento HTML5 se organiza como un árbol jerárquico de elementos anidados. Todo inicia con la declaración <!DOCTYPE html> en la primera línea, que no es una etiqueta sino una instrucción para indicar al navegador que procese el archivo en modo estándar HTML5. Debajo se encuentra el elemento raíz <html lang=\"es\">, que envuelve todo el documento. El atributo lang declara el idioma principal del contenido (por ejemplo, \"es\" para español o \"en\" para inglés), lo cual permite a los lectores de pantalla seleccionar la pronunciación adecuada y ayuda a los motores de búsqueda a indexar el idioma correcto. Dentro de <html> viven exactamente dos hijos directos: 1. <head>: contiene metadatos no visibles directamente en el lienzo de la página. Destacan <meta charset=\"UTF-8\"> (soporte universal de acentos, eñes y símbolos), <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> (escala correcta en dispositivos móviles) y <title> (texto de la pestaña del navegador y título principal en marcadores y resultados de búsqueda). 2. <body>: contiene todo el contenido visible e interactivo del documento (textos, encabezados, enlaces, imágenes y controles).",
        "comparison": "- Omitir <!DOCTYPE html>: activa el quirks mode del navegador y altera el cálculo de cajas y diseño en CSS. - Colocar texto visible dentro de <head>: <head> es solo para metadatos (<meta>, <title>, <link>); el contenido de usuario debe vivir dentro de <body>. - Olvidar lang en <html>: los lectores de pantalla leen textos en español con fonética inglesa si el sistema operativo del usuario está en inglés. - Poner <meta charset=\"UTF-8\"> al final del <head>: debe ir en las primeras líneas de <head> (dentro de los primeros 1024 bytes) para evitar reanálisis del documento.",
        "instructions": "Comprender la estructura mínima obligatoria de un documento HTML5 válido (<!DOCTYPE html>, <html>, <head>, <meta charset=\"UTF-8\">, <title> y <body>) y la función que cumple cada sección al ser interpretada por el navegador y las tecnologías de asistencia.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u1-l1-example-1",
            "title": "Esqueleto completo HTML5 en español",
            "explanation": "Estructura base válida con <!DOCTYPE html>, idioma declarado, metadatos esenciales y un párrafo visible.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Bitácora de Arquitectura Web</title>\n</head>\n<body>\n  <p>Documento HTML5 configurado en español con codificación UTF-8.</p>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: doctype=html | html[lang=\"es\"] | meta[charset=\"UTF-8\"] | meta[name=\"viewport\"] | title=\"Bitácora de Arquitectura Web\"\nRender visible en body: Documento HTML5 configurado en español con codificación UTF-8.",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u1-l1-example-2",
            "title": "Comentarios HTML y preservación de tildes",
            "explanation": "Los comentarios <!-- ... --> documentan el código fuente sin aparecer en el contenido visible del navegador.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Catálogo Técnico — Año 2026</title>\n</head>\n<body>\n  <!-- Nota interna: revisar sección de guías -->\n  <p>Guía rápida de configuración: ñ, á, é, í, ó, ú.</p>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: title=\"Catálogo Técnico — Año 2026\" | comentario ignorado en vista | 1 párrafo en body\nRender visible en body: Guía rápida de configuración: ñ, á, é, í, ó, ú.",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u1-l1-ex1",
            "title": "Esqueleto mínimo de página informativa",
            "prompt": "Completa el documento HTML5 para que tenga idioma español (lang=\"es\"), codificación UTF-8, el título Portal de Lectura y un párrafo <p> dentro del cuerpo con el texto Bienvenido al portal.",
            "hint": "Rellena lang=\"es\", escribe Portal de Lectura dentro de <title> y añade <p>Bienvenido al portal</p> dentro de <body>.",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title></title>\n</head>\n<body>\n  <!-- Agrega el párrafo aquí -->\n</body>\n</html>",
            "expectedOutput": "DOM verificado: html[lang=\"es\"] | meta[charset=\"UTF-8\"] | title=\"Portal de Lectura\" | body > p=\"Bienvenido al portal\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!DOCTYPE html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Portal de Lectura</title></head><body><p>Bienvenido al portal</p></body></html>",
            "mustContain": [
              "<!DOCTYPE html>",
              "lang=\"es\"",
              "<meta charset=\"UTF-8\">",
              "<title>Portal de Lectura</title>",
              "<p>Bienvenido al portal</p>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html[lang=\"es\"]",
                  "minCount": 1
                },
                {
                  "selector": "meta[charset=\"UTF-8\"]",
                  "minCount": 1
                },
                {
                  "selector": "head > title",
                  "minCount": 1,
                  "textIncludes": "Portal de Lectura"
                },
                {
                  "selector": "body > p",
                  "minCount": 1,
                  "textIncludes": "Bienvenido al portal"
                }
              ]
            }
          },
          {
            "id": "html-u1-l1-ex2",
            "title": "Configuración móvil con meta viewport",
            "prompt": "Crea un documento HTML5 en español con título Manual de Campo, codificación UTF-8, etiqueta <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> y un párrafo que diga Lectura adaptada a pantalla.",
            "hint": "Escribe <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> debajo de <meta charset=\"UTF-8\">.",
            "initialCode": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <!-- Añade aquí el meta viewport y el title -->\n</head>\n<body>\n  <p>Lectura adaptada a pantalla</p>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: html[lang=\"es\"] | meta[name=\"viewport\"][content=\"width=device-width, initial-scale=1.0\"] | title=\"Manual de Campo\" | p=\"Lectura adaptada a pantalla\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Manual de Campo</title></head><body><p>Lectura adaptada a pantalla</p></body></html>",
            "mustContain": [
              "name=\"viewport\"",
              "width=device-width, initial-scale=1.0",
              "<title>Manual de Campo</title>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html[lang=\"es\"]",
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
                  "textIncludes": "Manual de Campo"
                },
                {
                  "selector": "body > p",
                  "minCount": 1,
                  "textIncludes": "Lectura adaptada a pantalla"
                }
              ]
            }
          },
          {
            "id": "html-u1-l1-ex3",
            "title": "Reparar documento con metadatos mal ubicados",
            "prompt": "El siguiente documento omitió <!DOCTYPE html>, tiene el idioma en inglés (en), colocó <title> dentro de <body> y dejó un <p> dentro de <head>. Corrige la estructura para que el idioma sea \"es\", el título Ficha Técnica viva en <head> y el párrafo Estado operativo viva en <body>.",
            "hint": "Agrega <!DOCTYPE html> arriba del todo, cambia lang=\"en\" a lang=\"es\", mueve <title> a <head> y mueve <p> a <body>.",
            "initialCode": "<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <p>Estado operativo</p>\n</head>\n<body>\n  <title>Ficha Técnica</title>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: doctype=html | html[lang=\"es\"] | head > title=\"Ficha Técnica\" | head p=0 | body > p=\"Estado operativo\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!DOCTYPE html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Ficha Técnica</title></head><body><p>Estado operativo</p></body></html>",
            "mustContain": [
              "<!DOCTYPE html>",
              "lang=\"es\"",
              "<p>Estado operativo</p>"
            ],
            "mustNotContain": [
              "lang=\"en\""
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "html[lang=\"es\"]",
                  "minCount": 1
                },
                {
                  "selector": "head > title",
                  "minCount": 1,
                  "textIncludes": "Ficha Técnica"
                },
                {
                  "selector": "head p",
                  "maxCount": 0
                },
                {
                  "selector": "body title",
                  "maxCount": 0
                },
                {
                  "selector": "body > p",
                  "minCount": 1,
                  "textIncludes": "Estado operativo"
                }
              ]
            }
          },
          {
            "id": "html-u1-l1-ex4",
            "title": "Documento bilingüe documentado con comentario",
            "prompt": "Construye un documento HTML5 en español (lang=\"es\") con UTF-8, viewport, título Glosario Técnico, un comentario HTML <!-- Término base --> en <body> y dos párrafos: <p>Concepto principal: arquitectura limpia.</p> y <p lang=\"en\">Design pattern</p>.",
            "hint": "Puedes usar lang=\"en\" directamente sobre una etiqueta <p> para indicar un cambio de idioma puntual dentro de una página en español.",
            "initialCode": "<!-- Completa el documento HTML5 completo aquí -->",
            "expectedOutput": "DOM verificado: doctype=html | html[lang=\"es\"] | head(charset+viewport+title=\"Glosario Técnico\") | body > p[0]=\"Concepto principal: arquitectura limpia.\" | body > p[1][lang=\"en\"]=\"Design pattern\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Glosario Técnico</title></head><body><!-- Término base --><p>Concepto principal: arquitectura limpia.</p><p lang=\"en\">Design pattern</p></body></html>",
            "mustContain": [
              "<html lang=\"es\">",
              "charset=\"UTF-8\"",
              "name=\"viewport\"",
              "lang=\"en\""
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
                  "selector": "head > meta[name=\"viewport\"]",
                  "minCount": 1,
                  "attrIncludes": {
                    "content": "width=device-width"
                  }
                },
                {
                  "selector": "head > title",
                  "minCount": 1,
                  "textIncludes": "Glosario Técnico"
                },
                {
                  "selector": "body > p",
                  "minCount": 1,
                  "textIncludes": "Concepto principal: arquitectura limpia."
                },
                {
                  "selector": "body > p",
                  "minCount": 1,
                  "attr": {
                    "lang": "en"
                  }
                },
                {
                  "selector": "body > p",
                  "minCount": 1,
                  "textIncludes": "Design pattern"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Jerarquía de encabezados, párrafos y énfasis semántico",
      "type": "EXERCISE_GUIDED",
      "xpReward": 100,
      "content": {
        "context": "Las personas usuarias de lectores de pantalla navegan una página extensa saltando entre encabezados igual que quien hojea un índice. Si usas un <h4> solo porque el texto \"se ve del tamaño que querías\" después de un <h1>, rompes el mapa mental del documento.",
        "theory": "HTML ofrece seis niveles de encabezado, desde <h1> (el más importante) hasta <h6> (el más específico). Una página bien estructurada sigue estas reglas: - Debe existir un <h1> principal que resuma el tema central del documento. - No se deben saltar niveles al descender: después de <h1> va <h2>, y dentro de un <h2> va <h3> (no <h4> directo). Al cerrar una subsección sí puedes volver a otro <h2>. Para el texto corrido utilizamos <p> (párrafo). Dentro de un párrafo o frase, distinguimos dos marcas de énfasis semántico: - <strong>: señala importancia grave, urgencia o relevancia fuerte (no es un simple \"negrita visual\" como <b>). - <em>: indica énfasis de entonación o contraste que cambia el sentido de la lectura (distinto de <i>, que solo representa voz alternativa o término técnico sin énfasis). Finalmente, <br> inserta un salto de línea significativo (como en una dirección postal o verso, nunca para crear márgenes entre párrafos), mientras que <hr> representa un cambio temático o transición entre bloques dentro de una sección.",
        "comparison": "- Elegir encabezados por tamaño visual: el tamaño lo define CSS; HTML define la jerarquía lógica (h1 → h2 → h3). - Separar párrafos con <br><br>: impide que los navegadores y lectores de pantalla identifiquen párrafos independientes; usa dos <p> distintos. - Usar <b> e <i> cuando quieres resaltar importancia o énfasis: prefiere <strong> y <em> cuando aportan significado al mensaje.",
        "instructions": "Estructurar textos mediante encabezados jerárquicos (<h1> a <h6>) sin saltar niveles, agrupar ideas en párrafos (<p>) y diferenciar el énfasis semántico (<strong>, <em>) y las rupturas temáticas o de línea (<hr>, <br>).",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u1-l2-example-1",
            "title": "Árbol jerárquico h1 → h2 → h3",
            "explanation": "Un artículo técnico ordenado en niveles continuos para que el índice del documento sea navegable.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Guía de Respaldo</title>\n</head>\n<body>\n  <h1>Manual de Copias de Seguridad</h1>\n  <h2>1. Estrategia diaria</h2>\n  <p>Ejecuta la copia automática antes del cierre operativo.</p>\n  <h3>1.1 Verificación</h3>\n  <p>Comprueba el registro de integridad cada mañana.</p>\n  <h2>2. Almacenamiento externo</h2>\n  <p>Conserva una réplica cifrada fuera de la sede.</p>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: h1=1 | h2=2 | h3=1 (jerarquía continua 1->2->3->2) | p=3\nEncabezados: [H1] Manual de Copias de Seguridad -> [H2] 1. Estrategia diaria -> [H3] 1.1 Verificación -> [H2] 2. Almacenamiento externo",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u1-l2-example-2",
            "title": "Énfasis semántico, cambio temático y dirección",
            "explanation": "Uso correcto de <strong>, <em>, <hr> y <br> en una ficha de aviso.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Aviso de Mantenimiento</title>\n</head>\n<body>\n  <h1>Ventana de Mantenimiento</h1>\n  <p><strong>Importante:</strong> el servicio permanecerá en modo <em>solo lectura</em> durante 20 minutos.</p>\n  <hr>\n  <h2>Contacto de soporte</h2>\n  <p>Av. Central 450, Piso 3<br>Ciudad de México</p>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: h1=1 | h2=1 | strong=\"Importante:\" | em=\"solo lectura\" | hr=1 | br=1",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u1-l2-ex1",
            "title": "Encabezados en secuencia correcta",
            "prompt": "Crea la estructura de un boletín con <h1> Boletín de Seguridad, un <h2> Actualizaciones seguido de <p>Parche aplicado en servidores.</p>, y un <h3> Detalles técnicos seguido de <p>Sin reinicios requeridos.</p>.",
            "hint": "Sigue el orden <h1>, <h2>, <p>, <h3>, <p> sin saltar ningún nivel numérico.",
            "initialCode": "<h1>Boletín de Seguridad</h1>\n<!-- Añade h2, p, h3 y p aquí -->",
            "expectedOutput": "DOM verificado: h1=\"Boletín de Seguridad\" | h2=\"Actualizaciones\" | p[0]=\"Parche aplicado en servidores.\" | h3=\"Detalles técnicos\" | p[1]=\"Sin reinicios requeridos.\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<h1>Boletín de Seguridad</h1>\n<h2>Actualizaciones</h2>\n<p>Parche aplicado en servidores.</p>\n<h3>Detalles técnicos</h3>\n<p>Sin reinicios requeridos.</p>",
            "mustContain": [
              "<h1>Boletín de Seguridad</h1>",
              "<h2>Actualizaciones</h2>",
              "<h3>Detalles técnicos</h3>"
            ],
            "mustNotContain": [
              "<h4>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "h1",
                  "minCount": 1,
                  "textIncludes": "Boletín de Seguridad"
                },
                {
                  "selector": "h2",
                  "minCount": 1,
                  "textIncludes": "Actualizaciones"
                },
                {
                  "selector": "h3",
                  "minCount": 1,
                  "textIncludes": "Detalles técnicos"
                },
                {
                  "selector": "p",
                  "minCount": 2
                },
                {
                  "selector": "p",
                  "minCount": 1,
                  "textIncludes": "Parche aplicado en servidores."
                },
                {
                  "selector": "p",
                  "minCount": 1,
                  "textIncludes": "Sin reinicios requeridos."
                }
              ]
            }
          },
          {
            "id": "html-u1-l2-ex2",
            "title": "Énfasis e importancia en aviso",
            "prompt": "Redacta un único párrafo <p> que contenga el texto Atención: dentro de <strong>, seguido de confirma y la palabra ahora dentro de <em>, terminando con tu horario de entrega.",
            "hint": "Escribe <p><strong>Atención:</strong> confirma <em>ahora</em> tu horario de entrega.</p>.",
            "initialCode": "<p><!-- Completa el texto con strong y em --></p>",
            "expectedOutput": "DOM verificado: p=1 | p > strong=\"Atención:\" | p > em=\"ahora\" | texto=\"Atención: confirma ahora tu horario de entrega.\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<p><strong>Atención:</strong> confirma <em>ahora</em> tu horario de entrega.</p>",
            "mustContain": [
              "<strong>Atención:</strong>",
              "<em>ahora</em>"
            ],
            "mustNotContain": [
              "<b>",
              "<i>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "p",
                  "minCount": 1,
                  "maxCount": 1,
                  "textIncludes": "Atención: confirma ahora tu horario de entrega."
                },
                {
                  "selector": "p > strong",
                  "minCount": 1,
                  "textIncludes": "Atención:"
                },
                {
                  "selector": "p > em",
                  "minCount": 1,
                  "textIncludes": "ahora"
                }
              ]
            }
          },
          {
            "id": "html-u1-l2-ex3",
            "title": "Corregir saltos de nivel y <br> abusivos",
            "prompt": "Corrige este fragmento: convierte el <h4> en <h2> para respetar la jerarquía tras <h1>, reemplaza el <br><br> por dos etiquetas <p> separadas y añade un <hr> antes del <h2>.",
            "hint": "Separa las dos frases en <p>Primera mejora de velocidad.</p> y <p>Corrección en el buscador.</p>, pon <hr> debajo y cambia <h4> por <h2>.",
            "initialCode": "<h1>Notas de Versión</h1>\n<p>Primera mejora de velocidad.<br><br>Corrección en el buscador.</p>\n<h4>Compatibilidad</h4>\n<p>Disponible en navegadores modernos.</p>",
            "expectedOutput": "DOM verificado: h1=1 | h2=\"Compatibilidad\" | h4=0 | br=0 | hr=1 | p=3",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<h1>Notas de Versión</h1>\n<p>Primera mejora de velocidad.</p>\n<p>Corrección en el buscador.</p>\n<hr>\n<h2>Compatibilidad</h2>\n<p>Disponible en navegadores modernos.</p>",
            "mustContain": [
              "<h1>Notas de Versión</h1>",
              "<p>Primera mejora de velocidad.</p>",
              "<p>Corrección en el buscador.</p>",
              "<hr>",
              "<h2>Compatibilidad</h2>"
            ],
            "mustNotContain": [
              "<h4>",
              "<br>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "h1",
                  "minCount": 1,
                  "textIncludes": "Notas de Versión"
                },
                {
                  "selector": "h2",
                  "minCount": 1,
                  "textIncludes": "Compatibilidad"
                },
                {
                  "selector": "p",
                  "minCount": 3
                },
                {
                  "selector": "br",
                  "maxCount": 0
                },
                {
                  "selector": "h4",
                  "maxCount": 0
                },
                {
                  "selector": "hr",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u1-l2-ex4",
            "title": "Ficha postal y cambio temático",
            "prompt": "Construye el cuerpo de una ficha con <h1> Sede Central, un párrafo <p> con Horario: seguido de <strong>09:00 a 18:00</strong>, un <hr>, un <h2> Dirección postal y un <p> con Calle Roble 12 seguido de <br> y 28001 Madrid.",
            "hint": "Usa <br> solo entre las dos líneas de la dirección dentro del segundo <p>.",
            "initialCode": "<!-- Construye la ficha completa con h1, p, hr, h2 y p con br -->",
            "expectedOutput": "DOM verificado: h1=\"Sede Central\" | p[0] > strong=\"09:00 a 18:00\" | hr=1 | h2=\"Dirección postal\" | p[1] con 1 br (\"Calle Roble 12\" / \"28001 Madrid\")",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<h1>Sede Central</h1>\n<p>Horario: <strong>09:00 a 18:00</strong></p>\n<hr>\n<h2>Dirección postal</h2>\n<p>Calle Roble 12<br>28001 Madrid</p>",
            "mustContain": [
              "<h1>Sede Central</h1>",
              "<strong>09:00 a 18:00</strong>",
              "<hr>",
              "<h2>Dirección postal</h2>",
              "<br>"
            ],
            "mustNotContain": [
              "<b>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "h1",
                  "minCount": 1,
                  "textIncludes": "Sede Central"
                },
                {
                  "selector": "p > strong",
                  "minCount": 1,
                  "textIncludes": "09:00 a 18:00"
                },
                {
                  "selector": "hr",
                  "minCount": 1,
                  "maxCount": 1
                },
                {
                  "selector": "h2",
                  "minCount": 1,
                  "textIncludes": "Dirección postal"
                },
                {
                  "selector": "p > br",
                  "minCount": 1,
                  "maxCount": 1
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Enlaces, navegación relativa y anclas",
      "type": "EXERCISE_GUIDED",
      "xpReward": 110,
      "content": {
        "context": "Los enlaces conectan páginas, saltan a secciones largas y activan acciones como enviar un correo (mailto:). Sin embargo, textos genéricos como \"Haz clic aquí\" desorientan a usuarios de lectores de pantalla que listan los enlaces fuera de contexto, y abrir pestañas externas sin rel=\"noopener noreferrer\" expone brechas históricas de seguridad y rendimiento.",
        "theory": "El elemento <a> (ancla) convierte su contenido en un hipervínculo mediante el atributo href (Hypertext Reference). Existen cuatro patrones principales de href: 1. Ruta absoluta: incluye protocolo y dominio completos (https://ejemplo.org/guia). 2. Ruta relativa: apunta a un recurso dentro del mismo sitio (productos.html, ./docs/manual.html, ../index.html). 3. Ancla interna (fragmento): empieza con # y apunta al atributo id de un elemento en la misma página (<a href=\"#contacto\">Ir a contacto</a> hacia <h2 id=\"contacto\">). 4. Esquemas de acción: mailto:soporte@ejemplo.org o tel:+34910000000. Cuando un enlace externo abre una nueva pestaña con target=\"_blank\", debes incluir rel=\"noopener noreferrer\". Esto evita que la página de destino manipule window.opener y protege la privacidad de la URL de origen. Además, el texto del enlace debe describir su destino por sí solo (por ejemplo, Leer guía de instalación en lugar de Aquí).",
        "comparison": "- Texto vacío o ambiguo (\"Haz clic aquí\", \"Ver más\"): impide saber adónde lleva el enlace cuando se navega por lista de vínculos. - Usar target=\"_blank\" sin rel=\"noopener noreferrer\": permite interferencia de proceso y fugas de origen en navegadores antiguos. - Olvidar el # en anclas internas: href=\"resumen\" busca un archivo llamado resumen, mientras que href=\"#resumen\" salta al elemento con id=\"resumen\".",
        "instructions": "Crear hipervínculos claros y seguros con <a> y href, distinguir entre rutas absolutas, relativas y fragmentos internos (#id), aplicar rel=\"noopener noreferrer\" cuando se usa target=\"_blank\" y redactar textos de enlace descriptivos.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u1-l3-example-1",
            "title": "Navegación relativa y ancla interna",
            "explanation": "Combinación de enlaces relativos entre páginas del sitio y salto directo a una sección con id.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Documentación de Producto</title>\n</head>\n<body>\n  <p>\n    <a href=\"./instalacion.html\">Guía de instalación</a> |\n    <a href=\"#preguntas\">Ir a preguntas frecuentes</a>\n  </p>\n  <h2 id=\"preguntas\">Preguntas frecuentes</h2>\n  <p>Consulta los requisitos mínimos antes de comenzar.</p>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: a[0][href=\"./instalacion.html\"]=\"Guía de instalación\" | a[1][href=\"#preguntas\"]=\"Ir a preguntas frecuentes\" | h2#preguntas presente",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u1-l3-example-2",
            "title": "Enlace externo seguro y correo electrónico",
            "explanation": "Uso correcto de target=\"_blank\" acompañado de rel=\"noopener noreferrer\" y enlace mailto:.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Recursos Externos</title>\n</head>\n<body>\n  <p>\n    Consulta la <a href=\"https://developer.mozilla.org/es/\" target=\"_blank\" rel=\"noopener noreferrer\">documentación oficial de MDN</a>.\n  </p>\n  <p>\n    ¿Necesitas ayuda? Escribe a <a href=\"mailto:ayuda@ejemplo.org\">ayuda@ejemplo.org</a>.\n  </p>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: a[0][target=\"_blank\"][rel=\"noopener noreferrer\"] | a[1][href=\"mailto:ayuda@ejemplo.org\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u1-l3-ex1",
            "title": "Enlace relativo a catálogo",
            "prompt": "Crea un enlace que apunte a la ruta relativa catalogo/libros.html y muestre el texto Explorar catálogo de libros.",
            "hint": "Usa <a href=\"catalogo/libros.html\">Explorar catálogo de libros</a>.",
            "initialCode": "<p><!-- Agrega el enlace relativo aquí --></p>",
            "expectedOutput": "DOM verificado: a[href=\"catalogo/libros.html\"]=\"Explorar catálogo de libros\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<p><a href=\"catalogo/libros.html\">Explorar catálogo de libros</a></p>",
            "mustContain": [
              "href=\"catalogo/libros.html\"",
              "Explorar catálogo de libros",
              "</a>"
            ],
            "mustNotContain": [
              "target=\"_blank\""
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "p > a[href=\"catalogo/libros.html\"]",
                  "minCount": 1,
                  "textIncludes": "Explorar catálogo de libros"
                }
              ]
            }
          },
          {
            "id": "html-u1-l3-ex2",
            "title": "Salto interno hacia sección con id",
            "prompt": "Añade al párrafo inicial un enlace con href=\"#tarifas\" y texto Consultar tarifas actuales, y coloca el atributo id=\"tarifas\" en el <h2> correspondiente.",
            "hint": "Recuerda usar #tarifas en href y tarifas (sin #) en id.",
            "initialCode": "<p><!-- Enlace ancla hacia #tarifas --></p>\n<h2>Tarifas vigentes</h2>\n<p>Plan mensual sin permanencia.</p>",
            "expectedOutput": "DOM verificado: a[href=\"#tarifas\"]=\"Consultar tarifas actuales\" | h2#tarifas=\"Tarifas vigentes\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><p><a href=\"#tarifas\">Consultar tarifas actuales</a></p><h2 id=\"tarifas\">Tarifas vigentes</h2><p>Plan mensual sin permanencia.</p></body></html>",
            "mustContain": [
              "href=\"#tarifas\"",
              "Consultar tarifas actuales",
              "id=\"tarifas\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "a[href=\"#tarifas\"]",
                  "minCount": 1
                },
                {
                  "selector": "h2[id=\"tarifas\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u1-l3-ex3",
            "title": "Blindar enlace externo y corregir texto ambiguo",
            "prompt": "El enlace siguiente usa target=\"_blank\" sin rel de seguridad y tiene el texto genérico Haz clic aquí. Agrega rel=\"noopener noreferrer\" y cambia el texto del enlace a Ver estándar HTML5 en W3C.",
            "hint": "Añade rel=\"noopener noreferrer\" dentro de la etiqueta de apertura <a ...> y reemplaza el texto interior.",
            "initialCode": "<p>Consulta el documento oficial: <a href=\"https://html.spec.whatwg.org/\" target=\"_blank\">Haz clic aquí</a>.</p>",
            "expectedOutput": "DOM verificado: a[href=\"https://html.spec.whatwg.org/\"][target=\"_blank\"][rel=\"noopener noreferrer\"]=\"Ver estándar HTML5 en W3C\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<p>Consulta el documento oficial: <a href=\"https://html.spec.whatwg.org/\" target=\"_blank\" rel=\"noopener noreferrer\">Ver estándar HTML5 en W3C</a>.</p>",
            "mustContain": [
              "target=\"_blank\"",
              "rel=\"noopener noreferrer\"",
              "Ver estándar HTML5 en W3C"
            ],
            "mustNotContain": [
              "Haz clic aquí"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "a[href=\"https://html.spec.whatwg.org/\"][target=\"_blank\"][rel=\"noopener noreferrer\"]",
                  "minCount": 1,
                  "textIncludes": "Ver estándar HTML5 en W3C"
                }
              ]
            }
          },
          {
            "id": "html-u1-l3-ex4",
            "title": "Barra de enlaces mixta con mailto: y regreso arriba",
            "prompt": "Crea una página con <h1 id=\"inicio\">Centro de Ayuda</h1>, un párrafo con un enlace de correo <a href=\"mailto:soporte@ejemplo.org\">Escribir a soporte</a>, un enlace externo a https://ejemplo.org/estado en pestaña nueva segura con el texto Estado del servicio, y un párrafo final con <a href=\"#inicio\">Volver arriba</a>.",
            "hint": "Usa dos <p> o separa los enlaces claramente; asegúrate de incluir target=\"_blank\" y rel=\"noopener noreferrer\" en el enlace a https://ejemplo.org/estado.",
            "initialCode": "<h1 id=\"inicio\">Centro de Ayuda</h1>\n<!-- Completa los enlaces solicitados -->",
            "expectedOutput": "DOM verificado: h1#inicio | a[href=\"mailto:soporte@ejemplo.org\"] | a[href=\"https://ejemplo.org/estado\"][target=\"_blank\"][rel=\"noopener noreferrer\"] | a[href=\"#inicio\"]=\"Volver arriba\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<h1 id=\"inicio\">Centro de Ayuda</h1>\n<p><a href=\"mailto:soporte@ejemplo.org\">Escribir a soporte</a> | <a href=\"https://ejemplo.org/estado\" target=\"_blank\" rel=\"noopener noreferrer\">Estado del servicio</a></p>\n<p><a href=\"#inicio\">Volver arriba</a></p>",
            "mustContain": [
              "id=\"inicio\"",
              "mailto:soporte@ejemplo.org",
              "https://ejemplo.org/estado",
              "rel=\"noopener noreferrer\"",
              "href=\"#inicio\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "h1#inicio",
                  "minCount": 1
                },
                {
                  "selector": "a[href=\"mailto:soporte@ejemplo.org\"]",
                  "minCount": 1
                },
                {
                  "selector": "a[href=\"https://ejemplo.org/estado\"][target=\"_blank\"][rel=\"noopener noreferrer\"]",
                  "minCount": 1,
                  "textIncludes": "Estado del servicio"
                },
                {
                  "selector": "a[href=\"#inicio\"]",
                  "minCount": 1,
                  "textIncludes": "Volver arriba"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Imágenes accesibles y figuras",
      "type": "EXERCISE_GUIDED",
      "xpReward": 120,
      "content": {
        "context": "Una imagen sin atributo alt obliga a los lectores de pantalla a leer en voz alta la ruta del archivo (img4029final.png), y una imagen sin dimensiones declaradas provoca que el texto debajo \"salte\" bruscamente cuando termina de cargarse.",
        "theory": "La etiqueta vacía <img> incrusta una imagen mediante src (ruta al recurso) y exige el atributo alt (texto alternativo). Existen dos casos claros para alt: 1. Imagen informativa: alt describe la información que aporta la imagen en ese contexto (por ejemplo, alt=\"Gráfica de ventas crecientes entre enero y abril\"). No empieces con \"Imagen de...\" o \"Foto de...\", porque el lector de pantalla ya anuncia que es una imagen. 2. Imagen puramente decorativa: si el gráfico no aporta información nueva (un separador ornamental o un icono redundante junto al texto), escribe alt=\"\" (cadena vacía explícita). Así las tecnologías de asistencia la omiten limpiamente; omitir por completo el atributo alt es un error de accesibilidad. Siempre que conozcas sus dimensiones, incluye los atributos enteros width y height (sin px), de modo que el navegador reserve la relación de aspecto antes de descargar la imagen. Cuando la imagen forme parte del contenido editorial con un título o leyenda explicativa, envuélvela en <figure> acompañada de <figcaption>.",
        "comparison": "- Omitir alt en una imagen decorativa: no es equivalente a alt=\"\"; si falta el atributo, el lector de pantalla anuncia el archivo. - Repetir exactamente el figcaption dentro del alt: hace que el usuario escuche dos veces el mismo texto; alt describe qué muestra la imagen y figcaption aporta contexto o título editorial. - Escribir width=\"300px\": en HTML los atributos dimensionales de <img> llevan solo el número entero (width=\"300\").",
        "instructions": "Insertar imágenes correctamente mediante <img>, redactar atributos alt significativos frente a imágenes decorativas (alt=\"\"), declarar width y height intrínsecos para evitar saltos de diseño y asociar ilustraciones con su pie descriptivo usando <figure> y <figcaption>.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u1-l4-example-1",
            "title": "Figura ilustrada con dimensiones y leyenda",
            "explanation": "Imagen informativa dentro de <figure> con dimensiones explícitas y un <figcaption> complementario.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Arquitectura en Capas</title>\n</head>\n<body>\n  <figure>\n    <img src=\"assets/capas-red.svg\" alt=\"Diagrama de tres capas: presentación, lógica y datos\" width=\"640\" height=\"360\">\n    <figcaption>Figura 1. Separación de responsabilidades en la arquitectura web.</figcaption>\n  </figure>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: figure=1 | figure > img[width=\"640\"][height=\"360\"][alt!=\"\"] | figure > figcaption=\"Figura 1. Separación de responsabilidades en la arquitectura web.\"",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u1-l4-example-2",
            "title": "Imagen informativa vs imagen decorativa",
            "explanation": "Contraste entre un logotipo descriptivo y un adorno visual silenciado con alt=\"\".",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Cabecera Editorial</title>\n</head>\n<body>\n  <img src=\"assets/separador-onda.svg\" alt=\"\" width=\"400\" height=\"24\">\n  <p>\n    <img src=\"assets/escudo-biblioteca.png\" alt=\"Biblioteca Municipal de Valencia\" width=\"48\" height=\"48\">\n    Catálogo abierto al público.\n  </p>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: img[0][alt=\"\"] (decorativa) | img[1][alt=\"Biblioteca Municipal de Valencia\"] (informativa)",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u1-l4-ex1",
            "title": "Imagen informativa con dimensiones",
            "prompt": "Inserta una imagen que apunte a img/mapa-metro.png, con texto alternativo Plano esquemático de las cuatro líneas de metro, ancho 800 y alto 500.",
            "hint": "Escribe <img src=\"img/mapa-metro.png\" alt=\"...\" width=\"800\" height=\"500\">.",
            "initialCode": "<!-- Agrega la etiqueta img aquí -->",
            "expectedOutput": "DOM verificado: img[src=\"img/mapa-metro.png\"][alt=\"Plano esquemático de las cuatro líneas de metro\"][width=\"800\"][height=\"500\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head></head><body><img class=\"png\" src=\"img/mapa-metro.png\" alt=\"Plano esquemático de las cuatro líneas de metro\" width=\"800\" height=\"500\"></body></html>",
            "mustContain": [
              "<img",
              "src=\"img/mapa-metro.png\"",
              "alt=\"Plano esquemático de las cuatro líneas de metro\"",
              "width=\"800\"",
              "height=\"500\""
            ],
            "mustNotContain": [
              "px"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "img",
                  "minCount": 1
                },
                {
                  "selector": "img[src=\"img/mapa-metro.png\"]",
                  "minCount": 1
                },
                {
                  "selector": "img[alt=\"Plano esquemático de las cuatro líneas de metro\"]",
                  "minCount": 1
                },
                {
                  "selector": "img[width=\"800\"]",
                  "minCount": 1
                },
                {
                  "selector": "img[height=\"500\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u1-l4-ex2",
            "title": "Silenciar gráfico ornamental",
            "prompt": "En el siguiente bloque, la primera imagen (img/borde-floral.svg) es puramente decorativa y la segunda (img/telescopio.jpg) muestra un telescopio refractor sobre trípode. Corrige ambos atributos alt según corresponda.",
            "hint": "Añade alt=\"\" a la primera imagen y reemplaza el alt de la segunda por Telescopio refractor sobre trípode.",
            "initialCode": "<img src=\"img/borde-floral.svg\" width=\"320\" height=\"20\">\n<img src=\"img/telescopio.jpg\" alt=\"Foto de img/telescopio.jpg\" width=\"480\" height=\"320\">",
            "expectedOutput": "DOM verificado: img[0][alt=\"\"] | img[1][alt=\"Telescopio refractor sobre trípode\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<img src=\"img/borde-floral.svg\" alt=\"\" width=\"320\" height=\"20\">\n<img src=\"img/telescopio.jpg\" alt=\"Telescopio refractor sobre trípode\" width=\"480\" height=\"320\">",
            "mustContain": [
              "alt=\"\"",
              "Telescopio refractor sobre trípode"
            ],
            "mustNotContain": [
              "Foto de"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "img[src=\"img/borde-floral.svg\"]",
                  "minCount": 1,
                  "attr": {
                    "alt": ""
                  }
                },
                {
                  "selector": "img[src=\"img/telescopio.jpg\"][alt=\"Telescopio refractor sobre trípode\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u1-l4-ex3",
            "title": "Corregir figura y dimensiones con unidad inválida",
            "prompt": "Repara este bloque: coloca el <figcaption> dentro de <figure>, quita px de width y height, y añade un alt no vacío (Esquema del ciclo del agua).",
            "hint": "Mueve <figcaption>...</figcaption> justo antes de </figure> y elimina px de los atributos numéricos.",
            "initialCode": "<figure>\n  <img src=\"img/ciclo-agua.png\" width=\"500px\" height=\"300px\">\n</figure>\n<figcaption>Proceso de evaporación y precipitación.</figcaption>",
            "expectedOutput": "DOM verificado: figure > img[width=\"500\"][height=\"300\"][alt=\"Esquema del ciclo del agua\"] | figure > figcaption=\"Proceso de evaporación y precipitación.\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><figure><img src=\"img/ciclo-agua.png\" alt=\"Esquema del ciclo del agua\" width=\"500\" height=\"300\"><figcaption>Proceso de evaporación y precipitación.</figcaption></figure></body></html>",
            "mustContain": [
              "<figure>",
              "alt=\"Esquema del ciclo del agua\"",
              "width=\"500\"",
              "height=\"300\"",
              "<figcaption>"
            ],
            "mustNotContain": [
              "500px",
              "300px"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "figure",
                  "minCount": 1
                },
                {
                  "selector": "figure > img[alt=\"Esquema del ciclo del agua\"][width=\"500\"][height=\"300\"]",
                  "minCount": 1
                },
                {
                  "selector": "figure > figcaption",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u1-l4-ex4",
            "title": "Galería breve de figuras complementarias",
            "prompt": "Crea una sección encabezada por <h1>Laboratorio de Óptica</h1>, un <p>Comparativa de lentes convergentes y divergentes.</p> y dos <figure>: la primera con img/lente-convexa.svg (width=\"300\", height=\"180\", alt=\"Rayos de luz convergiendo en un punto focal\") y leyenda Lente biconvexa; la segunda con img/lente-concava.svg (width=\"300\", height=\"180\", alt=\"Rayos de luz separándose tras atravesar la lente\") y leyenda Lente bicóncava.",
            "hint": "Cada <figure> agrupa su propio <img> y su propio <figcaption> justo debajo.",
            "initialCode": "<h1>Laboratorio de Óptica</h1>\n<p>Comparativa de lentes convergentes y divergentes.</p>\n<!-- Añade las dos figuras aquí -->",
            "expectedOutput": "DOM verificado: h1=1 | p=1 | figure=2 | cada figure contiene 1 img(width=300,height=180,alt!=figcaption) y 1 figcaption",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><section><h1>Laboratorio de Óptica</h1><p>Comparativa de lentes convergentes y divergentes.</p><figure><img src=\"img/lente-convexa.svg\" width=\"300\" height=\"180\" alt=\"Rayos de luz convergiendo en un punto focal\"><figcaption>Lente biconvexa</figcaption></figure><figure><img src=\"img/lente-concava.svg\" width=\"300\" height=\"180\" alt=\"Rayos de luz separándose tras atravesar la lente\"><figcaption>Lente bicóncava</figcaption></figure></section></body></html>",
            "mustContain": [
              "<figure>",
              "img/lente-convexa.svg",
              "img/lente-concava.svg",
              "<figcaption>Lente biconvexa</figcaption>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "figure",
                  "minCount": 2
                },
                {
                  "selector": "figure > img",
                  "minCount": 2
                },
                {
                  "selector": "figure > figcaption",
                  "minCount": 2
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluación: Fundamentos de HTML5",
    "description": "Valida el dominio de la anatomía documental HTML5 (<!DOCTYPE html>, lang, head, body), jerarquía de encabezados, énfasis semántico, enlaces seguros e imágenes accesibles con <figure>.",
    "passingScore": 70,
    "xpReward": 200,
    "theoryQuestions": [
      {
        "id": "html-u1-q1",
        "prompt": "¿Qué función cumple <!DOCTYPE html> en la primera línea de un archivo HTML5?",
        "options": [
          "A: Define el idioma principal del texto para los lectores de pantalla.",
          "B: Activa el modo estándar HTML5 en el navegador y evita el quirks mode.",
          "C: Importa automáticamente hojas de estilo CSS por defecto desde la red.",
          "D: Declara la codificación de caracteres UTF-8 del documento."
        ],
        "correctIndex": 1,
        "explanation": "<!DOCTYPE html> instruye al navegador para interpretar el documento conforme al estándar HTML5 en lugar de usar reglas heredadas de compatibilidad (quirks mode)."
      },
      {
        "id": "html-u1-q2",
        "prompt": "¿Cuál de estas etiquetas pertenece correctamente dentro de <head> y NO muestra contenido dentro del área principal de lectura?",
        "options": [
          "A: <h1>Título principal</h1>",
          "B: <p>Resumen introductorio</p>",
          "C: <title>Documentación Oficial</title>",
          "D: <figcaption>Pie de ilustración</figcaption>"
        ],
        "correctIndex": 2,
        "explanation": "<title> define el título de la pestaña y los marcadores del navegador y debe residir en <head>; los encabezados, párrafos y leyendas visibles van en <body>."
      },
      {
        "id": "html-u1-q3",
        "prompt": "Si el título principal de una página es <h1>Guía de Viaje</h1> y su primera subsección es <h2>Transporte</h2>, ¿qué nivel debe usarse para un subtema directo dentro de Transporte?",
        "options": [
          "A: <h3>",
          "B: <h4>",
          "C: <h5>",
          "D: Otro <h1>"
        ],
        "correctIndex": 0,
        "explanation": "La jerarquía accesible avanza de uno en uno (h1 → h2 → h3) sin saltar niveles para mantener navegable el esquema del documento."
      },
      {
        "id": "html-u1-q4",
        "prompt": "¿Cuál es la diferencia semántica entre <strong> y <em> en HTML5?",
        "options": [
          "A: <strong> solo funciona dentro de <h1>, mientras que <em> solo funciona en <p>.",
          "B: <em> equivale a un salto de línea y <strong> a una línea horizontal.",
          "C: No existe diferencia semántica; ambos son alias de <span>.",
          "D: <strong> indica importancia o urgencia fuerte, mientras que <em> marca énfasis de entonación que matiza el sentido de la frase."
        ],
        "correctIndex": 3,
        "explanation": "<strong> comunica relevancia grave o urgencia y <em> resalta un término dentro de la lectura; ambos aportan significado más allá del estilo visual."
      },
      {
        "id": "html-u1-q5",
        "prompt": "Al usar <a href=\"https://externo.org\" target=\"_blank\">, ¿qué atributo debes añadir por seguridad y privacidad?",
        "options": [
          "A: alt=\"ventana nueva\"",
          "B: rel=\"noopener noreferrer\"",
          "C: charset=\"UTF-8\"",
          "D: lang=\"es\""
        ],
        "correctIndex": 1,
        "explanation": "rel=\"noopener noreferrer\" bloquea el acceso a window.opener y evita enviar la cabecera Referer hacia el sitio externo."
      },
      {
        "id": "html-u1-q6",
        "prompt": "¿Cómo debes configurar una etiqueta <img> puramente decorativa que no aporta información nueva al lector?",
        "options": [
          "A: Omitir por completo el atributo alt.",
          "B: Escribir alt=\"imagen decorativa\".",
          "C: Escribir alt=\"\" (cadena vacía explícita).",
          "D: Poner la ruta del archivo dentro de alt."
        ],
        "correctIndex": 2,
        "explanation": "alt=\"\" indica explícitamente a los lectores de pantalla que omitan la imagen; omitir el atributo alt hace que anuncien el nombre del archivo."
      }
    ],
    "practicalTasks": [
      {
        "id": "html-u1-p1",
        "title": "Documento editorial completo",
        "prompt": "Construye un documento HTML5 completo en español (lang=\"es\") con UTF-8, viewport, título Crónica Urbana, un <h1> Crónica Urbana, un <h2> Introducción y un párrafo <p> con el texto Lectura matinal sobre movilidad. donde la palabra movilidad vaya dentro de <em>.",
        "hint": "Reúne la estructura base de U1-L01 y los encabezados/énfasis de U1-L02.",
        "initialCode": "<!-- Escribe el documento HTML5 completo aquí -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Crónica Urbana</title></head><body><main><h1>Crónica Urbana</h1><h2>Introducción</h2><p>Lectura matinal sobre <em>movilidad</em>.</p></main></body></html>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "html[lang=\"es\"]",
              "minCount": 1
            },
            {
              "selector": "meta[charset=\"UTF-8\"]",
              "minCount": 1
            },
            {
              "selector": "meta[name=\"viewport\"]",
              "minCount": 1
            },
            {
              "selector": "title",
              "minCount": 1
            },
            {
              "selector": "h1",
              "minCount": 1
            },
            {
              "selector": "h2",
              "minCount": 1
            },
            {
              "selector": "em",
              "minCount": 1
            }
          ]
        },
        "mustContain": [
          "lang=\"es\"",
          "charset=\"UTF-8\"",
          "name=\"viewport\"",
          "<em>movilidad</em>"
        ],
        "mustNotContain": [
          "<i>"
        ]
      },
      {
        "id": "html-u1-p2",
        "title": "Índice navegable con ancla y recurso externo seguro",
        "prompt": "Añade un párrafo inicial con dos enlaces: un ancla <a href=\"#resumen\">Saltar al resumen</a> y un enlace externo a https://ejemplo.org/datos que abra en pestaña nueva de forma segura (target=\"_blank\" y rel=\"noopener noreferrer\") con texto Fuente abierta de datos. Debajo, agrega <h2 id=\"resumen\">Resumen anual</h2> y <p>Informe disponible para consulta.</p>.",
        "hint": "Verifica que id=\"resumen\" esté en <h2> y que rel=\"noopener noreferrer\" esté junto a target=\"_blank\".",
        "initialCode": "<!-- Agrega la navegación y la sección #resumen -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<p><a href=\"#resumen\">Saltar al resumen</a> | <a href=\"https://ejemplo.org/datos\" target=\"_blank\" rel=\"noopener noreferrer\">Fuente abierta de datos</a></p>\n<h2 id=\"resumen\">Resumen anual</h2>\n<p>Informe disponible para consulta.</p>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "p > a[href=\"#resumen\"]",
              "minCount": 1,
              "textIncludes": "Saltar al resumen"
            },
            {
              "selector": "p > a[href=\"https://ejemplo.org/datos\"][target=\"_blank\"][rel=\"noopener noreferrer\"]",
              "minCount": 1,
              "textIncludes": "Fuente abierta de datos"
            },
            {
              "selector": "h2#resumen",
              "minCount": 1,
              "textIncludes": "Resumen anual"
            }
          ]
        },
        "mustContain": [
          "href=\"#resumen\"",
          "https://ejemplo.org/datos",
          "target=\"_blank\"",
          "rel=\"noopener noreferrer\"",
          "id=\"resumen\""
        ],
        "mustNotContain": []
      },
      {
        "id": "html-u1-p3",
        "title": "Ilustración científica accesible",
        "prompt": "Crea un <figure> que contenga una imagen src=\"img/prisma.svg\" con alt=\"Haz de luz blanca descomponiéndose en siete colores\", width=\"420\" y height=\"240\", acompañada de <figcaption>Dispersión cromática en un prisma de vidrio.</figcaption>, más una línea separadora <hr> debajo de la figura.",
        "hint": "Cierra </figure> antes de colocar <hr>.",
        "initialCode": "<!-- Construye la figura accesible y el separador temático -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<figure><img src=\"img/prisma.svg\" alt=\"Haz de luz blanca descomponiéndose en siete colores\" width=\"420\" height=\"240\"><figcaption>Dispersión cromática en un prisma de vidrio.</figcaption></figure>\n<hr>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "figure > img",
              "minCount": 1,
              "attr": {
                "src": "img/prisma.svg",
                "alt": "Haz de luz blanca descomponiéndose en siete colores",
                "width": "420",
                "height": "240"
              }
            },
            {
              "selector": "figure > figcaption",
              "minCount": 1,
              "textIncludes": "Dispersión cromática en un prisma de vidrio."
            },
            {
              "selector": "hr",
              "minCount": 1
            },
            {
              "selector": "figure hr",
              "maxCount": 0
            }
          ]
        },
        "mustContain": [
          "<figure>",
          "src=\"img/prisma.svg\"",
          "width=\"420\"",
          "height=\"240\"",
          "<hr>"
        ],
        "mustNotContain": [
          "px"
        ]
      }
    ]
  }
} as unknown as SectionSeed;
