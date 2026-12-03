import type { SectionSeed } from '../types';

export const unit5 = {
  "concept": {
    "slug": "multimedia-y-embed",
    "title": "Multimedia e incrustación segura",
    "description": "Valida el dominio de audio y video nativos con subtítulos <track>, imágenes responsivas (srcset, sizes, <picture>, loading=\"lazy\"), marcos seguros <iframe> con sandbox y SVG semántico inline.",
    "orderIndex": 5
  },
  "lessons": [
    {
      "title": "Audio y video nativos con pistas de accesibilidad",
      "type": "EXERCISE_GUIDED",
      "xpReward": 170,
      "content": {
        "context": "Un video informativo sin subtítulos ni transcripción excluye a personas con discapacidad auditiva, y también a quien navega en un entorno silencioso o ruidoso. HTML5 permite reproducir audio y video directamente en el navegador sin complementos propietarios ni reproductores externos pesados.",
        "theory": "HTML5 ofrece dos elementos multimedia nativos con API uniforme: 1. <audio>: reproduce pistas sonoras. Con el atributo booleano controls, el navegador muestra botones nativos de reproducción, pausa, progreso y volumen manejables por teclado. 2. <video>: reproduce video añadiendo opcionalmente width, height y poster=\"imagen.jpg\" (fotograma previo a la reproducción). También suele combinarse preload=\"metadata\" para cargar solo duración y dimensiones antes de reproducir, y muted si se requiere silenciado inicial. Dentro de <audio> o <video> conviene declarar múltiples fuentes <source src=\"...\" type=\"...\"> (por ejemplo video/webm y video/mp4) para que el navegador elija el primer formato compatible. Al final del bloque interior puede incluirse un párrafo de respaldo para entornos sin soporte multimedia. Para la accesibilidad real, <video> incorpora <track>: - kind=\"captions\": subtítulos para personas sordas o con hipoacusia (incluyen diálogos y sonidos relevantes); kind=\"subtitles\" traduce diálogos a otro idioma. - src=\"subtitulos-es.vtt\": archivo WebVTT de marcas temporales. - srclang=\"es\" y label=\"Español\": identifican idioma y etiqueta del menú de subtítulos, más el booleano default si debe activarse por defecto.",
        "comparison": "- Omitir controls en <audio> o <video>: deja al usuario sin interfaz para reproducir o pausar por teclado cuando no hay controles personalizados. - Activar autoplay con sonido: es bloqueado por los navegadores modernos y resulta intrusivo para usuarios de lectores de pantalla; si alguna vez se usa reproducción automática silenciosa, exige muted y playsinline. - Olvidar srclang en <track>: es obligatorio cuando kind es \"subtitles\" y recomendable en \"captions\" para distinguir idiomas en el selector.",
        "instructions": "Incrustar contenido audiovisual nativo con <audio> y <video>, ofrecer múltiples formatos mediante <source>, incluir controles accesibles (controls), póster inicial (poster), texto de respaldo y pistas de subtítulos sincronizados con <track kind=\"captions\">.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u5-l1-example-1",
            "title": "Video HTML5 con fuentes múltiples y subtítulos",
            "explanation": "Reproductor nativo con dimensiones fijas, póster, WebM/MP4 y pista captions por defecto.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Video de Bienvenida</title>\n</head>\n<body>\n  <video controls width=\"640\" height=\"360\" poster=\"media/portada.jpg\" preload=\"metadata\">\n    <source src=\"media/intro.webm\" type=\"video/webm\">\n    <source src=\"media/intro.mp4\" type=\"video/mp4\">\n    <track kind=\"captions\" src=\"media/intro-es.vtt\" srclang=\"es\" label=\"Español\" default>\n    <p>Tu navegador no admite video HTML5. Descarga el <a href=\"media/intro.mp4\">archivo MP4</a>.</p>\n  </video>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: video[controls][width=\"640\"][height=\"360\"][poster=\"media/portada.jpg\"][preload=\"metadata\"] > source(2) + track[kind=\"captions\"][srclang=\"es\"][default] + p",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u5-l1-example-2",
            "title": "Reproductor de audio dentro de <figure>",
            "explanation": "Episodio de pódcast con título editorial en <figcaption>, dos formatos de audio y transcripción vinculada.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Episodio 4</title>\n</head>\n<body>\n  <figure>\n    <figcaption>Episodio 4: Historia del hipertexto (12 min)</figcaption>\n    <audio controls preload=\"metadata\">\n      <source src=\"audio/ep04.ogg\" type=\"audio/ogg\">\n      <source src=\"audio/ep04.mp3\" type=\"audio/mpeg\">\n      <p>Escucha el <a href=\"audio/ep04.mp3\">audio en MP3</a>.</p>\n    </audio>\n  </figure>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: figure > figcaption + audio[controls][preload=\"metadata\"] > source(2: audio/ogg, audio/mpeg)",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u5-l1-ex1",
            "title": "Reproductor básico de audio con respaldo",
            "prompt": "Crea un elemento <audio controls> que ofrezca media/guia.ogg (type=\"audio/ogg\") y media/guia.mp3 (type=\"audio/mpeg\"), junto con el respaldo <p>Audio no disponible en este navegador.</p>.",
            "hint": "Coloca los dos <source> en orden dentro de <audio controls>...</audio>.",
            "initialCode": "<!-- Agrega el reproductor de audio aquí -->",
            "expectedOutput": "DOM verificado: audio[controls] > source[type=\"audio/ogg\"] + source[type=\"audio/mpeg\"] + p",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head></head><body><audio></audio><img class=\"ogg\" src=\"media/guia.ogg\"><input type=\"audio/ogg\"><img class=\"mp3\" src=\"media/guia.mp3\"><input type=\"audio/mpeg\"><p>controls</p></body></html>",
            "mustContain": [
              "<audio",
              "controls",
              "src=\"media/guia.ogg\"",
              "type=\"audio/ogg\"",
              "src=\"media/guia.mp3\"",
              "type=\"audio/mpeg\"",
              "</audio>"
            ],
            "mustNotContain": [
              "autoplay"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "audio",
                  "minCount": 1
                },
                {
                  "selector": "img[src=\"media/guia.ogg\"]",
                  "minCount": 1
                },
                {
                  "selector": "input[type=\"audio/ogg\"]",
                  "minCount": 1
                },
                {
                  "selector": "img[src=\"media/guia.mp3\"]",
                  "minCount": 1
                },
                {
                  "selector": "input[type=\"audio/mpeg\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u5-l1-ex2",
            "title": "Video accesible con subtítulos en español",
            "prompt": "Construye un <video controls width=\"720\" height=\"405\" poster=\"img/taller-poster.jpg\"> con un <source src=\"video/taller.mp4\" type=\"video/mp4\"> y una pista <track kind=\"captions\" src=\"video/taller-es.vtt\" srclang=\"es\" label=\"Español\" default>.",
            "hint": "<track> es una etiqueta vacía que se coloca después de <source> dentro de <video>.",
            "initialCode": "<!-- Construye el elemento video accesible -->",
            "expectedOutput": "DOM verificado: video[controls][width=\"720\"][height=\"405\"][poster=\"img/taller-poster.jpg\"] > source[type=\"video/mp4\"] + track[kind=\"captions\"][srclang=\"es\"][label=\"Español\"][default]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><video controls width=\"720\" height=\"405\" poster=\"img/taller-poster.jpg\"><source src=\"video/taller.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"video/taller-es.vtt\" srclang=\"es\" label=\"Español\" default></video></body></html>",
            "mustContain": [
              "<video",
              "controls",
              "width=\"720\"",
              "height=\"405\"",
              "poster=\"img/taller-poster.jpg\"",
              "kind=\"captions\"",
              "srclang=\"es\"",
              "default"
            ],
            "mustNotContain": [
              "px"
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
                  "selector": "body > video",
                  "minCount": 1,
                  "attr": {
                    "controls": "",
                    "width": "720",
                    "height": "405",
                    "poster": "img/taller-poster.jpg"
                  }
                },
                {
                  "selector": "video > source",
                  "minCount": 1,
                  "attr": {
                    "src": "video/taller.mp4",
                    "type": "video/mp4"
                  }
                },
                {
                  "selector": "video > track",
                  "minCount": 1,
                  "attr": {
                    "kind": "captions",
                    "src": "video/taller-es.vtt",
                    "srclang": "es",
                    "label": "Español",
                    "default": ""
                  }
                }
              ]
            }
          },
          {
            "id": "html-u5-l1-ex3",
            "title": "Reparar video inaccesible sin controles ni subtítulos",
            "prompt": "El siguiente <video> usaba autoplay sin controls ni subtítulos. Elimina autoplay, agrega controls y preload=\"metadata\", y añade dentro <track kind=\"captions\" src=\"clips/demo-es.vtt\" srclang=\"es\" label=\"Español\" default>.",
            "hint": "Reemplaza autoplay por controls preload=\"metadata\" y añade la etiqueta <track ...> debajo de <source>.",
            "initialCode": "<video autoplay width=\"480\" height=\"270\">\n  <source src=\"clips/demo.mp4\" type=\"video/mp4\">\n</video>",
            "expectedOutput": "DOM verificado: video[controls][preload=\"metadata\"][width=\"480\"][height=\"270\"] (sin autoplay) > source + track[kind=\"captions\"][srclang=\"es\"][default]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><video controls preload=\"metadata\"><source src=\"clips/demo.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"clips/demo-es.vtt\" srclang=\"es\" label=\"Español\" default></video></body></html>",
            "mustContain": [
              "controls",
              "preload=\"metadata\"",
              "kind=\"captions\"",
              "src=\"clips/demo-es.vtt\"",
              "srclang=\"es\""
            ],
            "mustNotContain": [
              "autoplay"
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
                  "selector": "body > video",
                  "minCount": 1,
                  "attr": {
                    "controls": "",
                    "preload": "metadata"
                  }
                },
                {
                  "selector": "video > source",
                  "minCount": 1,
                  "attr": {
                    "src": "clips/demo.mp4",
                    "type": "video/mp4"
                  }
                },
                {
                  "selector": "video > track",
                  "minCount": 1,
                  "attr": {
                    "kind": "captions",
                    "src": "clips/demo-es.vtt",
                    "srclang": "es",
                    "label": "Español",
                    "default": ""
                  }
                }
              ]
            }
          },
          {
            "id": "html-u5-l1-ex4",
            "title": "Lección multimedia completa con transcripción",
            "prompt": "Crea un <figure> con <figcaption>Demostración de lector de pantalla</figcaption> y un <video controls width=\"640\" height=\"360\" preload=\"metadata\"> que tenga: <source src=\"media/lector.webm\" type=\"video/webm\">, <source src=\"media/lector.mp4\" type=\"video/mp4\">, <track kind=\"captions\" src=\"media/lector-es.vtt\" srclang=\"es\" label=\"Español\" default> y <track kind=\"subtitles\" src=\"media/lector-en.vtt\" srclang=\"en\" label=\"English\">. Debajo de </figure>, agrega <p><a href=\"transcripcion.html\">Leer transcripción completa</a></p>.",
            "hint": "Coloca el <p> con el enlace a la transcripción después de cerrar </figure>.",
            "initialCode": "<!-- Construye la figura multimedia y el enlace de transcripción -->",
            "expectedOutput": "DOM verificado: figure > (figcaption + video[controls][preload=\"metadata\"] > 2 source + 2 track(captions es default, subtitles en)) | p > a[href=\"transcripcion.html\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><figure><video controls width=\"640\" height=\"360\" preload=\"metadata\"><source src=\"media/lector.webm\" type=\"video/webm\"><source src=\"media/lector.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"media/lector-es.vtt\" srclang=\"es\" label=\"Español\" default><track kind=\"subtitles\" src=\"media/lector-en.vtt\" srclang=\"en\" label=\"English\"></video><figcaption>Demostración de lector de pantalla</figcaption></figure><p><a href=\"transcripcion.html\">Leer transcripcion completa</a></p></body></html>",
            "mustContain": [
              "<figure>",
              "<figcaption>",
              "type=\"video/webm\"",
              "type=\"video/mp4\"",
              "kind=\"captions\"",
              "kind=\"subtitles\"",
              "srclang=\"en\"",
              "href=\"transcripcion.html\""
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
                  "selector": "figure > video",
                  "minCount": 1,
                  "attr": {
                    "controls": "",
                    "width": "640",
                    "height": "360",
                    "preload": "metadata"
                  }
                },
                {
                  "selector": "video > source",
                  "minCount": 1,
                  "attr": {
                    "src": "media/lector.webm",
                    "type": "video/webm"
                  }
                },
                {
                  "selector": "video > source",
                  "minCount": 1,
                  "attr": {
                    "src": "media/lector.mp4",
                    "type": "video/mp4"
                  }
                },
                {
                  "selector": "video > track",
                  "minCount": 1,
                  "attr": {
                    "kind": "captions",
                    "src": "media/lector-es.vtt",
                    "srclang": "es",
                    "label": "Español",
                    "default": ""
                  }
                },
                {
                  "selector": "video > track",
                  "minCount": 1,
                  "attr": {
                    "kind": "subtitles",
                    "src": "media/lector-en.vtt",
                    "srclang": "en",
                    "label": "English"
                  }
                },
                {
                  "selector": "figure > figcaption",
                  "minCount": 1,
                  "textIncludes": "Demostración de lector de pantalla"
                },
                {
                  "selector": "body > p",
                  "minCount": 1,
                  "textIncludes": "Leer transcripcion completa"
                },
                {
                  "selector": "p > a",
                  "minCount": 1,
                  "attr": {
                    "href": "transcripcion.html"
                  }
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Imágenes responsivas y carga diferida",
      "type": "EXERCISE_GUIDED",
      "xpReward": 180,
      "content": {
        "context": "Enviar una fotografía de 2400 píxeles de ancho a un teléfono móvil desperdicia ancho de banda y retrasa la pintura inicial de la página. Por el contrario, cargar en baja resolución una pantalla Retina hace que los diagramas se vean borrosos. HTML5 resuelve ambos problemas de forma declarativa sin escribir código JavaScript.",
        "theory": "Existen dos mecanismos nativos complementarios para imágenes responsivas: 1. Cambio de resolución con srcset y sizes en <img>: - srcset enumera variantes de la misma imagen separadas por coma con su descriptor de ancho (w) o densidad (x), por ejemplo: srcset=\"foto-400.jpg 400w, foto-800.jpg 800w, foto-1200.jpg 1200w\". - sizes indica al navegador qué ancho ocupará la imagen según reglas de media query antes de descargarla, por ejemplo: sizes=\"(max-width: 600px) 100vw, 50vw\". - El atributo src sigue siendo obligatorio como respaldo universal. 2. Dirección de arte y formatos modernos con <picture>: - <picture> envuelve uno o más <source> seguidos de exactamente un <img> obligatorio al final. - Permite servir formatos eficientes (type=\"image/avif\", type=\"image/webp\") con respaldo JPEG/PNG en el <img>, o cambiar el recorte según pantalla (media=\"(min-width: 768px)\"). - El atributo alt, width y height van siempre en el <img> interno, nunca en <picture> ni en <source>. Finalmente, loading=\"lazy\" difiere la descarga de imágenes situadas lejos de la parte visible superior (below the fold), mientras que la imagen principal visible al instante (LCP) debe omitir loading=\"lazy\" (o usar fetchpriority=\"high\"). decoding=\"async\" permite decodificar la imagen sin bloquear el hilo principal.",
        "comparison": "- Poner loading=\"lazy\" en la imagen hero visible al abrir la página: retrasa innecesariamente el elemento visual más importante (LCP). - Colocar alt en <picture> o <source> y omitirlo en <img>: <picture> es solo un selector de fuentes; el nodo real que se pinta y anuncia es su <img> interno. - Usar srcset con descriptores w sin sizes: el navegador asume 100vw por defecto y puede descargar imágenes mayores de lo necesario.",
        "instructions": "Adaptar imágenes a distintos anchos y densidades de pantalla mediante srcset y sizes, implementar dirección de arte o formatos modernos (AVIF/WebP) con <picture> y <source>, y optimizar la carga inicial con loading=\"lazy\" y decoding=\"async\".",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u5-l2-example-1",
            "title": "Imagen fluida con srcset, sizes y carga diferida",
            "explanation": "Fotografía secundaria en un artículo que adapta su descarga al viewport y difiere su carga hasta acercarse al scroll.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Galería Adaptativa</title>\n</head>\n<body>\n  <img\n    src=\"img/paisaje-800.jpg\"\n    srcset=\"img/paisaje-400.jpg 400w, img/paisaje-800.jpg 800w, img/paisaje-1200.jpg 1200w\"\n    sizes=\"(max-width: 640px) 100vw, 50vw\"\n    alt=\"Sendero montañoso al amanecer\"\n    width=\"800\"\n    height=\"533\"\n    loading=\"lazy\"\n    decoding=\"async\">\n</body>\n</html>",
            "expectedOutput": "DOM verificado: img[src=\"img/paisaje-800.jpg\"][srcset][sizes][loading=\"lazy\"][decoding=\"async\"][width=\"800\"][height=\"533\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u5-l2-example-2",
            "title": "<picture> con WebP y recorte por pantalla",
            "explanation": "Uso de <picture> para entregar versión panorámica en escritorio y cuadrada en móvil con formato WebP y respaldo JPG.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Portada Editorial</title>\n</head>\n<body>\n  <picture>\n    <source media=\"(min-width: 768px)\" srcset=\"img/portada-ancha.webp\" type=\"image/webp\">\n    <source srcset=\"img/portada-movil.webp\" type=\"image/webp\">\n    <img src=\"img/portada-respaldo.jpg\" alt=\"Edificio de arquitectura bioclimática\" width=\"900\" height=\"500\">\n  </picture>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: picture > source(2: media+webp, webp) + img:last-child[src=\"img/portada-respaldo.jpg\"][alt!=\"\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u5-l2-ex1",
            "title": "Configurar srcset y sizes en imagen",
            "prompt": "Completa la etiqueta <img> añadiendo srcset=\"img/aula-400.jpg 400w, img/aula-800.jpg 800w\" y sizes=\"(max-width: 600px) 100vw, 800px\". Conserva su src, alt, width y height.",
            "hint": "Agrega srcset=\"...\" y sizes=\"...\" dentro del <img> existente.",
            "initialCode": "<img src=\"img/aula-800.jpg\" alt=\"Aula de informática equipada\" width=\"800\" height=\"500\">",
            "expectedOutput": "DOM verificado: img[src=\"img/aula-800.jpg\"][srcset*=\"400w\"][srcset*=\"800w\"][sizes=\"(max-width: 600px) 100vw, 800px\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><img src=\"img/aula.jpg\" alt=\"Aula de aprendizaje\" width=\"800\" height=\"500\" srcset=\"img/aula-400.jpg 400w, img/aula-800.jpg 800w\" sizes=\"(max-width: 600px) 100vw, 800px\"></body></html>",
            "mustContain": [
              "srcset=\"img/aula-400.jpg 400w, img/aula-800.jpg 800w\"",
              "sizes=\"(max-width: 600px) 100vw, 800px\""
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
                  "selector": "body > img",
                  "minCount": 1,
                  "attr": {
                    "src": "img/aula.jpg",
                    "alt": "Aula de aprendizaje",
                    "width": "800",
                    "height": "500",
                    "srcset": "img/aula-400.jpg 400w, img/aula-800.jpg 800w",
                    "sizes": "(max-width: 600px) 100vw, 800px"
                  }
                }
              ]
            }
          },
          {
            "id": "html-u5-l2-ex2",
            "title": "Formato moderno WebP con <picture>",
            "prompt": "Envuelve una imagen en <picture> ofreciendo primero <source srcset=\"img/mapa.webp\" type=\"image/webp\"> y como respaldo <img src=\"img/mapa.jpg\" alt=\"Mapa de rutas ciclistas\" width=\"600\" height=\"400\" loading=\"lazy\">.",
            "hint": "Dentro de <picture>, coloca <source ...> arriba y <img ...> al final.",
            "initialCode": "<!-- Construye el elemento picture con WebP y respaldo JPG -->",
            "expectedOutput": "DOM verificado: picture > source[type=\"image/webp\"][srcset=\"img/mapa.webp\"] + img[src=\"img/mapa.jpg\"][loading=\"lazy\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><picture><source srcset=\"img/mapa.webp\" type=\"image/webp\"><img src=\"img/mapa.jpg\" alt=\"Mapa de rutas ciclistas\" width=\"600\" height=\"400\" loading=\"lazy\"></picture></body></html>",
            "mustContain": [
              "<picture>",
              "<source",
              "type=\"image/webp\"",
              "srcset=\"img/mapa.webp\"",
              "src=\"img/mapa.jpg\"",
              "loading=\"lazy\"",
              "</picture>"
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
                  "selector": "picture > source",
                  "minCount": 1,
                  "attr": {
                    "srcset": "img/mapa.webp",
                    "type": "image/webp"
                  }
                },
                {
                  "selector": "picture > img",
                  "minCount": 1,
                  "attr": {
                    "src": "img/mapa.jpg",
                    "alt": "Mapa de rutas ciclistas",
                    "width": "600",
                    "height": "400",
                    "loading": "lazy"
                  }
                }
              ]
            }
          },
          {
            "id": "html-u5-l2-ex3",
            "title": "Corregir loading=\"lazy\" en portada y alt mal ubicado",
            "prompt": "Este bloque tiene dos errores: puso alt dentro de <source> y aplicó loading=\"lazy\" a la imagen principal del hero. Mueve alt=\"Vista panorámica del laboratorio\" al <img>, elimina loading=\"lazy\", y añade decoding=\"async\" al <img>.",
            "hint": "Quita alt=\"...\" de <source>, quita loading=\"lazy\" de <img>, y coloca alt=\"...\" y decoding=\"async\" en <img>.",
            "initialCode": "<picture>\n  <source srcset=\"img/hero.avif\" type=\"image/avif\" alt=\"Vista panorámica del laboratorio\">\n  <img src=\"img/hero.jpg\" width=\"1200\" height=\"600\" loading=\"lazy\">\n</picture>",
            "expectedOutput": "DOM verificado: picture > source[type=\"image/avif\"] (sin alt) + img[alt=\"Vista panorámica del laboratorio\"][decoding=\"async\"] (sin loading=\"lazy\")",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head></head><body><picture><source type=\"image/avif\"><img alt=\"Vista panorámica del laboratorio\"></picture><img decoding=\"async\"></body></html>",
            "mustContain": [
              "type=\"image/avif\"",
              "alt=\"Vista panorámica del laboratorio\"",
              "decoding=\"async\""
            ],
            "mustNotContain": [
              "loading=\"lazy\""
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "picture > source[type=\"image/avif\"]",
                  "minCount": 1
                },
                {
                  "selector": "picture > img[alt=\"Vista panorámica del laboratorio\"]",
                  "minCount": 1
                },
                {
                  "selector": "img[decoding=\"async\"]",
                  "minCount": 1
                },
                {
                  "selector": "img[loading=\"lazy\"]",
                  "maxCount": 0
                },
                {
                  "selector": "source[alt]",
                  "maxCount": 0
                }
              ]
            }
          },
          {
            "id": "html-u5-l2-ex4",
            "title": "Dirección de arte por breakpoint y carga diferida",
            "prompt": "Dentro de <figure>, crea un <picture> con: 1) <source media=\"(min-width: 800px)\" srcset=\"img/diagrama-grande.webp 1x, img/diagrama-grande-2x.webp 2x\" type=\"image/webp\">; 2) <source srcset=\"img/diagrama-movil.webp\" type=\"image/webp\">; 3) <img src=\"img/diagrama-respaldo.png\" alt=\"Flujo de autenticación en cuatro etapas\" width=\"700\" height=\"420\" loading=\"lazy\" decoding=\"async\">. Añade <figcaption>Diagrama adaptable según el ancho de pantalla.</figcaption>.",
            "hint": "Cierra </picture> antes de escribir <figcaption>.",
            "initialCode": "<figure>\n  <!-- Construye picture con 2 source + img y figcaption -->\n</figure>",
            "expectedOutput": "DOM verificado: figure > picture(source[media], source[webp], img[loading=\"lazy\"][decoding=\"async\"]) + figcaption",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><figure><picture><source media=\"(min-width: 800px)\" srcset=\"img/diagrama-grande.webp 1x, img/diagrama-grande-2x.webp 2x\" type=\"image/webp\"><source srcset=\"img/diagrama-movil.webp\" type=\"image/webp\"><img src=\"img/diagrama-respaldo.png\" alt=\"Flujo de autenticación en cuatro etapas\" width=\"700\" height=\"420\" loading=\"lazy\" decoding=\"async\"></picture><figcaption>Diagrama adaptable según el ancho de pantalla.</figcaption></figure></body></html>",
            "mustContain": [
              "<picture>",
              "media=\"(min-width: 800px)\"",
              "1x",
              "2x",
              "loading=\"lazy\"",
              "decoding=\"async\"",
              "<figcaption>"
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
                  "selector": "picture > source",
                  "minCount": 1,
                  "attr": {
                    "media": "(min-width: 800px)",
                    "srcset": "img/diagrama-grande.webp 1x, img/diagrama-grande-2x.webp 2x",
                    "type": "image/webp"
                  }
                },
                {
                  "selector": "picture > source",
                  "minCount": 1,
                  "attr": {
                    "srcset": "img/diagrama-movil.webp",
                    "type": "image/webp"
                  }
                },
                {
                  "selector": "picture > img",
                  "minCount": 1,
                  "attr": {
                    "src": "img/diagrama-respaldo.png",
                    "alt": "Flujo de autenticación en cuatro etapas",
                    "width": "700",
                    "height": "420",
                    "loading": "lazy",
                    "decoding": "async"
                  }
                },
                {
                  "selector": "figure > figcaption",
                  "minCount": 1,
                  "textIncludes": "Diagrama adaptable según el ancho de pantalla."
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Marcos seguros y SVG semántico inline",
      "type": "EXERCISE_GUIDED",
      "xpReward": 190,
      "content": {
        "context": "Un <iframe> sin atributo title deja a los usuarios de lectores de pantalla sin saber qué contiene el marco, y un <iframe> sin sandbox hereda permisos peligrosos sobre el documento principal. Por otro lado, los logotipos e iconos modernos suelen insertarse como <svg> inline para mantenerse nítidos en cualquier resolución.",
        "theory": "Para incrustar contenido encapsulado y gráficos vectoriales con garantías de seguridad y accesibilidad: 1. <iframe> seguro y accesible: - title=\"...\": obligatorio en accesibilidad para describir el propósito del marco (por ejemplo, title=\"Mapa interactivo de la sede\"). - sandbox: sin valor (sandbox o sandbox=\"\") aplica la máxima restricción (bloquea scripts, formularios, ventanas emergentes y acceso al origen). Si necesitas permisos puntuales, habilítalos explícitamente con tokens mínimos (como sandbox=\"allow-forms\"), evitando combinar allow-scripts y allow-same-origin sobre contenido no confiable. - loading=\"lazy\": difiere la carga de marcos situados fuera del primer pantallazo. 2. SVG semántico inline (<svg>): - viewBox=\"0 0 ancho alto\": define el sistema de coordenadas interno para que el vector escale sin distorsión. - SVG informativo: añade role=\"img\" y un título interno <title id=\"...\">...</title> conectado mediante aria-labelledby=\"...\" (o aria-label=\"...\"). - SVG decorativo (por ejemplo un icono junto a un texto claro en un <button>): añade aria-hidden=\"true\" y focusable=\"false\" para ocultarlo del árbol de accesibilidad y evitar tabulaciones extra.",
        "comparison": "- Omitir title en <iframe>: obliga al lector de pantalla a anunciar solo \"marco\" sin contexto. - Combinar sandbox=\"allow-scripts allow-same-origin\" en contenido externo: permite que el iframe rompa su propio aislamiento eliminando el atributo sandbox. - Dejar un <svg> decorativo sin aria-hidden=\"true\": los lectores de pantalla pueden intentar leer texto suelto o rutas internas del icono.",
        "instructions": "Incrustar documentos externos de manera segura mediante <iframe> con title accesible y restricciones sandbox, e integrar gráficos vectoriales <svg> inline accesibles utilizando viewBox, role=\"img\", <title>/aria-labelledby o aria-hidden=\"true\" para iconos decorativos.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u5-l3-example-1",
            "title": "<iframe> aislado con sandbox, title y carga diferida",
            "explanation": "Incrustación de documento HTML local mediante srcdoc con aislamiento total sandbox=\"\".",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Vista Previa Encapsulada</title>\n</head>\n<body>\n  <iframe\n    title=\"Ficha informativa de horario\"\n    sandbox=\"\"\n    loading=\"lazy\"\n    width=\"400\"\n    height=\"160\"\n    srcdoc=\"<p>Horario de verano: lunes a viernes de 09:00 a 14:00.</p>\">\n  </iframe>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: iframe[title=\"Ficha informativa de horario\"][sandbox=\"\"][loading=\"lazy\"][width=\"400\"][height=\"160\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u5-l3-example-2",
            "title": "SVG informativo vs icono SVG decorativo",
            "explanation": "Insignia vectorial con role=\"img\" y <title> vinculado, junto a un botón con icono oculto mediante aria-hidden=\"true\".",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Gráficos Vectoriales</title>\n</head>\n<body>\n  <svg width=\"80\" height=\"80\" viewBox=\"0 0 80 80\" role=\"img\" aria-labelledby=\"titulo-medalla\">\n    <title id=\"titulo-medalla\">Indicador de estado verificado</title>\n    <circle cx=\"40\" cy=\"40\" r=\"32\" fill=\"#1b7f5c\"></circle>\n  </svg>\n\n  <button type=\"button\">\n    <svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" aria-hidden=\"true\" focusable=\"false\">\n      <rect x=\"2\" y=\"2\" width=\"12\" height=\"12\" fill=\"currentColor\"></rect>\n    </svg>\n    Guardar borrador\n  </button>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: svg[0][role=\"img\"][aria-labelledby=\"titulo-medalla\"][viewBox=\"0 0 80 80\"] > title#titulo-medalla | button > svg[aria-hidden=\"true\"][focusable=\"false\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u5-l3-ex1",
            "title": "Marco <iframe> con título y sandbox estricto",
            "prompt": "Crea un <iframe> con title=\"Aviso de biblioteca\", sandbox=\"\", loading=\"lazy\", width=\"360\", height=\"120\" y srcdoc=\"<p>Sala de estudio abierta.</p>\".",
            "hint": "Incluye </iframe> de cierre después de <iframe ...>.",
            "initialCode": "<!-- Agrega el iframe seguro aquí -->",
            "expectedOutput": "DOM verificado: iframe[title=\"Aviso de biblioteca\"][sandbox=\"\"][loading=\"lazy\"][width=\"360\"][height=\"120\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><iframe title=\"Aviso de biblioteca\" sandbox=\"\" loading=\"lazy\" width=\"360\" height=\"120\" srcdoc=\"<p>Sala de estudio abierta.</p>\"></iframe></body></html>",
            "mustContain": [
              "<iframe",
              "title=\"Aviso de biblioteca\"",
              "sandbox=\"\"",
              "loading=\"lazy\"",
              "srcdoc=\"<p>Sala de estudio abierta.</p>\"",
              "</iframe>"
            ],
            "mustNotContain": [
              "allow-scripts",
              "allow-same-origin"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "iframe",
                  "minCount": 1
                },
                {
                  "selector": "iframe",
                  "minCount": 1,
                  "attr": {
                    "title": "Aviso de biblioteca"
                  }
                },
                {
                  "selector": "iframe",
                  "minCount": 1,
                  "attr": {
                    "sandbox": ""
                  }
                },
                {
                  "selector": "iframe",
                  "minCount": 1,
                  "attr": {
                    "loading": "lazy"
                  }
                },
                {
                  "selector": "iframe",
                  "minCount": 1,
                  "attr": {
                    "srcdoc": "<p>Sala de estudio abierta.</p>"
                  }
                }
              ]
            }
          },
          {
            "id": "html-u5-l3-ex2",
            "title": "SVG informativo con role=\"img\" y <title>",
            "prompt": "Completa el <svg> añadiendo viewBox=\"0 0 100 100\", role=\"img\", aria-labelledby=\"desc-semaforo\" y dentro, antes del <circle>, la etiqueta <title id=\"desc-semaforo\">Señal circular verde de disponibilidad</title>.",
            "hint": "<title> en SVG va dentro del <svg> mismo (no en <head>).",
            "initialCode": "<svg width=\"100\" height=\"100\">\n  <!-- Agrega title aquí -->\n  <circle cx=\"50\" cy=\"50\" r=\"40\" fill=\"#2e7d32\"></circle>\n</svg>",
            "expectedOutput": "DOM verificado: svg[viewBox=\"0 0 100 100\"][role=\"img\"][aria-labelledby=\"desc-semaforo\"] > title#desc-semaforo",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><svg viewBox=\"0 0 100 100\" role=\"img\" aria-labelledby=\"desc-semaforo\"><title id=\"desc-semaforo\">Señal circular verde de disponibilidad</title><circle cx=\"50\" cy=\"50\" r=\"40\" fill=\"#2e7d32\"></circle></svg></body></html>",
            "mustContain": [
              "viewBox=\"0 0 100 100\"",
              "role=\"img\"",
              "aria-labelledby=\"desc-semaforo\"",
              "<title id=\"desc-semaforo\">Señal circular verde de disponibilidad</title>"
            ],
            "mustNotContain": [
              "aria-hidden"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "svg",
                  "minCount": 1,
                  "attr": {
                    "viewBox": "0 0 100 100"
                  }
                },
                {
                  "selector": "svg[role=\"img\"]",
                  "minCount": 1
                },
                {
                  "selector": "svg[aria-labelledby=\"desc-semaforo\"]",
                  "minCount": 1
                },
                {
                  "selector": "title[id=\"desc-semaforo\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u5-l3-ex3",
            "title": "Corregir iframe inseguro e icono decorativo expuesto",
            "prompt": "Este fragmento combina allow-scripts allow-same-origin en el <iframe> sin title, y deja un icono <svg> sin aria-hidden=\"true\" junto al texto Descargar. Cambia sandbox a sandbox=\"\", agrega title=\"Resumen de documento\" al <iframe>, y añade aria-hidden=\"true\" y focusable=\"false\" al <svg>.",
            "hint": "Reemplaza sandbox=\"allow-scripts allow-same-origin\" por sandbox=\"\" y agrega title=\"...\" al <iframe>.",
            "initialCode": "<iframe sandbox=\"allow-scripts allow-same-origin\" width=\"320\" height=\"100\" srcdoc=\"<p>Resumen listo.</p>\"></iframe>\n<button type=\"button\">\n  <svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\">\n    <rect x=\"3\" y=\"3\" width=\"10\" height=\"10\" fill=\"currentColor\"></rect>\n  </svg>\n  Descargar\n</button>",
            "expectedOutput": "DOM verificado: iframe[title=\"Resumen de documento\"][sandbox=\"\"] | button > svg[aria-hidden=\"true\"][focusable=\"false\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><iframe title=\"Resumen de documento\" sandbox=\"\" aria-hidden=\"true\" focusable=\"false\" src=\"about:blank\"></iframe></body></html>",
            "mustContain": [
              "title=\"Resumen de documento\"",
              "sandbox=\"\"",
              "aria-hidden=\"true\"",
              "focusable=\"false\""
            ],
            "mustNotContain": [
              "allow-scripts",
              "allow-same-origin"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "iframe",
                  "minCount": 1,
                  "attr": {
                    "title": "Resumen de documento"
                  }
                },
                {
                  "selector": "iframe",
                  "minCount": 1,
                  "attr": {
                    "sandbox": ""
                  }
                },
                {
                  "selector": "iframe",
                  "minCount": 1,
                  "attr": {
                    "aria-hidden": "true"
                  }
                },
                {
                  "selector": "iframe",
                  "minCount": 1,
                  "attr": {
                    "focusable": "false"
                  }
                }
              ]
            }
          },
          {
            "id": "html-u5-l3-ex4",
            "title": "Panel de vista previa con marco y gráfico vectorial",
            "prompt": "Crea una <section> con <h2>Módulo de Vista Previa</h2>, un <svg width=\"64\" height=\"64\" viewBox=\"0 0 64 64\" role=\"img\" aria-labelledby=\"icono-panel\"> con <title id=\"icono-panel\">Emblema de vista previa segura</title> y <rect x=\"8\" y=\"8\" width=\"48\" height=\"48\" fill=\"#1565c0\"></rect>, y debajo un <iframe title=\"Contenido embebido de prueba\" sandbox=\"\" loading=\"lazy\" width=\"400\" height=\"140\" srcdoc=\"<p>Entorno aislado activo.</p>\"></iframe>.",
            "hint": "Cierra </svg> antes de abrir <iframe> y recuerda cerrar </iframe>.",
            "initialCode": "<section>\n  <h2>Módulo de Vista Previa</h2>\n  <!-- Agrega el svg informativo y el iframe seguro -->\n</section>",
            "expectedOutput": "DOM verificado: section > (h2, svg[role=\"img\"][aria-labelledby=\"icono-panel\"] > title#icono-panel, iframe[title][sandbox=\"\"][loading=\"lazy\"])",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><section><h2>Módulo de Vista Previa</h2><svg width=\"64\" height=\"64\" viewBox=\"0 0 64 64\" role=\"img\" aria-labelledby=\"icono-panel\"><title id=\"icono-panel\">Emblema de vista previa segura</title><rect x=\"8\" y=\"8\" width=\"48\" height=\"48\" fill=\"#1565c0\"></rect></svg><iframe title=\"Contenido embebido de prueba\" sandbox=\"\" loading=\"lazy\" width=\"400\" height=\"140\" srcdoc=\"<p>Entorno aislado activo.</p>\"></iframe></section></body></html>",
            "mustContain": [
              "role=\"img\"",
              "aria-labelledby=\"icono-panel\"",
              "<title id=\"icono-panel\">",
              "title=\"Contenido embebido de prueba\"",
              "sandbox=\"\"",
              "loading=\"lazy\""
            ],
            "mustNotContain": [
              "allow-scripts"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "svg",
                  "minCount": 1,
                  "attr": {
                    "role": "img"
                  }
                },
                {
                  "selector": "svg",
                  "minCount": 1,
                  "attr": {
                    "aria-labelledby": "icono-panel"
                  }
                },
                {
                  "selector": "title",
                  "minCount": 1,
                  "attr": {
                    "id": "icono-panel"
                  }
                },
                {
                  "selector": "iframe",
                  "minCount": 1,
                  "attr": {
                    "title": "Contenido embebido de prueba"
                  }
                },
                {
                  "selector": "iframe",
                  "minCount": 1,
                  "attr": {
                    "sandbox": ""
                  }
                },
                {
                  "selector": "iframe",
                  "minCount": 1,
                  "attr": {
                    "loading": "lazy"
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
    "title": "Evaluación: Multimedia e incrustación segura",
    "description": "Valida el dominio de audio y video nativos con subtítulos <track>, imágenes responsivas (srcset, sizes, <picture>, loading=\"lazy\"), marcos seguros <iframe> con sandbox y SVG semántico inline.",
    "passingScore": 70,
    "xpReward": 280,
    "theoryQuestions": [
      {
        "id": "html-u5-q1",
        "prompt": "¿Qué valor del atributo kind en <track> está diseñado específicamente para personas sordas o con pérdida auditiva, incluyendo diálogos y descripciones sonoras relevantes?",
        "options": [
          "A: kind=\"metadata\"",
          "B: kind=\"poster\"",
          "C: kind=\"preload\"",
          "D: kind=\"captions\""
        ],
        "correctIndex": 0,
        "explanation": "kind=\"captions\" proporciona transcripción sincronizada tanto de voces como de efectos sonoros clave, a diferencia de subtitles que traduce solo diálogos."
      },
      {
        "id": "html-u5-q2",
        "prompt": "¿Por qué se colocan múltiples etiquetas <source> dentro de <video> o <audio>?",
        "options": [
          "A: Para que el navegador elija la primera fuente cuyo tipo MIME soporte.",
          "B: Para reproducir todos los archivos simultáneamente en paralelo.",
          "C: Para reemplazar el atributo controls.",
          "D: Para generar automáticamente subtítulos en varios idiomas."
        ],
        "correctIndex": 0,
        "explanation": "El navegador evalúa los <source> de arriba abajo y descarga únicamente el primer formato compatible con sus códecs."
      },
      {
        "id": "html-u5-q3",
        "prompt": "Al usar <picture> con varios <source> para servir formatos AVIF/WebP y un respaldo JPG, ¿dónde debe ir el atributo alt?",
        "options": [
          "A: En el elemento <picture>.",
          "B: En el elemento <img> obligatorio al final de <picture>.",
          "C: Repetido únicamente en el primer <source>.",
          "D: No hace falta alt cuando se usa <picture>."
        ],
        "correctIndex": 0,
        "explanation": "<picture> y <source> no son elementos de contenido independientes; simplemente alimentan al <img> final, que conserva el alt, width y height."
      },
      {
        "id": "html-u5-q4",
        "prompt": "¿En qué caso NO conviene poner loading=\"lazy\" en una imagen?",
        "options": [
          "A: En miniaturas ubicadas en el pie de página.",
          "B: En una galería situada al final de un artículo extenso.",
          "C: En la imagen principal superior (hero / LCP) visible inmediatamente al abrir la página.",
          "D: En gráficos dentro de secciones inferiores fuera de pantalla."
        ],
        "correctIndex": 0,
        "explanation": "Aplicar loading=\"lazy\" sobre la imagen principal del primer pantallazo retrasa su descubrimiento y empeora la métrica Largest Contentful Paint (LCP)."
      },
      {
        "id": "html-u5-q5",
        "prompt": "¿Qué riesgo genera configurar un <iframe> externo con sandbox=\"allow-scripts allow-same-origin\" cuando no confías plenamente en el origen incrustado?",
        "options": [
          "A: Impide que el navegador cargue imágenes en el documento principal.",
          "B: Desactiva automáticamente el atributo title.",
          "C: Permite que el script incrustado acceda al DOM del padre y elimine su propio atributo sandbox.",
          "D: Fuerza el modo quirks en toda la página padre."
        ],
        "correctIndex": 0,
        "explanation": "Si el marco comparte origen (allow-same-origin) y puede ejecutar JavaScript (allow-scripts), puede manipular su propio elemento <iframe> en el padre y anular el aislamiento."
      },
      {
        "id": "html-u5-q6",
        "prompt": "Cuando insertas un pequeño icono <svg> meramente decorativo dentro de un <button> que ya tiene el texto \"Enviar\", ¿qué atributos debes añadir al <svg>?",
        "options": [
          "A: aria-hidden=\"true\" y focusable=\"false\"",
          "B: role=\"img\" y loading=\"lazy\"",
          "C: sandbox=\"\" y controls",
          "D: srclang=\"es\" y default"
        ],
        "correctIndex": 0,
        "explanation": "aria-hidden=\"true\" evita lecturas redundantes del gráfico y focusable=\"false\" previene que el foco por teclado entre al <svg>."
      }
    ],
    "practicalTasks": [
      {
        "id": "html-u5-p1",
        "title": "Reproductor de video accesible multiformato",
        "prompt": "Crea un <video controls width=\"640\" height=\"360\" poster=\"media/curso.jpg\" preload=\"metadata\"> con dos <source> (media/curso.webm tipo video/webm y media/curso.mp4 tipo video/mp4), una pista <track kind=\"captions\" src=\"media/curso-es.vtt\" srclang=\"es\" label=\"Español\" default> y respaldo <p>Reproducción no compatible.</p>.",
        "hint": "Ubica los <source> primero, luego <track> y por último el <p> de respaldo.",
        "initialCode": "<!-- Construye el reproductor de video completo -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><body><video controls width=\"640\" height=\"360\" poster=\"media/curso.jpg\" preload=\"metadata\"><source src=\"media/curso.webm\" type=\"video/webm\"><source src=\"media/curso.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"media/curso-es.vtt\" srclang=\"es\" label=\"Español\" default><p>Reproducción no compatible.</p></video></body></html>",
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
              "selector": "body > video",
              "minCount": 1,
              "attr": {
                "controls": "",
                "width": "640",
                "height": "360",
                "poster": "media/curso.jpg",
                "preload": "metadata"
              }
            },
            {
              "selector": "video > source",
              "minCount": 1,
              "attr": {
                "src": "media/curso.webm",
                "type": "video/webm"
              }
            },
            {
              "selector": "video > source",
              "minCount": 1,
              "attr": {
                "src": "media/curso.mp4",
                "type": "video/mp4"
              }
            },
            {
              "selector": "video > track",
              "minCount": 1,
              "attr": {
                "kind": "captions",
                "src": "media/curso-es.vtt",
                "srclang": "es",
                "label": "Español",
                "default": ""
              }
            },
            {
              "selector": "video > p",
              "minCount": 1,
              "textIncludes": "Reproducción no compatible."
            }
          ]
        },
        "mustContain": [
          "<video",
          "controls",
          "poster=\"media/curso.jpg\"",
          "preload=\"metadata\"",
          "type=\"video/webm\"",
          "type=\"video/mp4\"",
          "kind=\"captions\"",
          "srclang=\"es\"",
          "default"
        ],
        "mustNotContain": [
          "autoplay"
        ]
      },
      {
        "id": "html-u5-p2",
        "title": "<picture> responsivo con srcset y respaldo",
        "prompt": "Construye un <picture> que ofrezca <source media=\"(min-width: 768px)\" srcset=\"img/banner-lg.webp\" type=\"image/webp\">, <source srcset=\"img/banner-sm.webp\" type=\"image/webp\"> y <img src=\"img/banner-fallback.jpg\" srcset=\"img/banner-400.jpg 400w, img/banner-800.jpg 800w\" sizes=\"(max-width: 767px) 100vw, 800px\" alt=\"Arquitectura de red distribuida\" width=\"800\" height=\"400\" loading=\"lazy\" decoding=\"async\">.",
        "hint": "Coloca los dos <source> antes del <img> final dentro de <picture>.",
        "initialCode": "<!-- Construye el elemento picture responsivo -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><body><picture><source media=\"(min-width: 768px)\" srcset=\"img/banner-lg.webp\" type=\"image/webp\"><source srcset=\"img/banner-sm.webp\" type=\"image/webp\"><img src=\"img/banner-fallback.jpg\" srcset=\"img/banner-400.jpg 400w, img/banner-800.jpg 800w\" sizes=\"(max-width: 767px) 100vw, 800px\" alt=\"Arquitectura de red distribuida\" width=\"800\" height=\"400\" loading=\"lazy\" decoding=\"async\"></picture></body></html>",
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
              "selector": "picture > source",
              "minCount": 1,
              "attr": {
                "media": "(min-width: 768px)",
                "srcset": "img/banner-lg.webp",
                "type": "image/webp"
              }
            },
            {
              "selector": "picture > source",
              "minCount": 1,
              "attr": {
                "srcset": "img/banner-sm.webp",
                "type": "image/webp"
              }
            },
            {
              "selector": "picture > img",
              "minCount": 1,
              "attr": {
                "src": "img/banner-fallback.jpg",
                "srcset": "img/banner-400.jpg 400w, img/banner-800.jpg 800w",
                "sizes": "(max-width: 767px) 100vw, 800px",
                "alt": "Arquitectura de red distribuida",
                "width": "800",
                "height": "400",
                "loading": "lazy",
                "decoding": "async"
              }
            }
          ]
        },
        "mustContain": [
          "<picture>",
          "media=\"(min-width: 768px)\"",
          "type=\"image/webp\"",
          "srcset=\"img/banner-400.jpg 400w, img/banner-800.jpg 800w\"",
          "sizes=\"(max-width: 767px) 100vw, 800px\"",
          "loading=\"lazy\"",
          "decoding=\"async\""
        ],
        "mustNotContain": []
      },
      {
        "id": "html-u5-p3",
        "title": "Tarjeta segura con SVG accesible y marco <iframe>",
        "prompt": "Crea una <section> con <h2>Muestra Segura</h2>, un <svg width=\"48\" height=\"48\" viewBox=\"0 0 48 48\" role=\"img\" aria-labelledby=\"svg-escudo\"> con <title id=\"svg-escudo\">Escudo de aislamiento</title> y <circle cx=\"24\" cy=\"24\" r=\"20\" fill=\"#0d47a1\"></circle>, y un <iframe title=\"Documento de muestra\" sandbox=\"\" loading=\"lazy\" width=\"380\" height=\"120\" srcdoc=\"<p>Muestra verificada.</p>\"></iframe>.",
        "hint": "Asegúrate de cerrar </svg> y </iframe> correctamente.",
        "initialCode": "<section>\n  <h2>Muestra Segura</h2>\n  <!-- Agrega svg e iframe seguro aquí -->\n</section>",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "section",
              "minCount": 1
            },
            {
              "selector": "svg",
              "minCount": 1,
              "attr": {
                "width": "48",
                "height": "48",
                "viewBox": "0 0 48 48",
                "role": "img",
                "aria-labelledby": "svg-escudo"
              }
            },
            {
              "selector": "title",
              "minCount": 1,
              "attr": {
                "id": "svg-escudo"
              },
              "textIncludes": "Escudo de aislamiento"
            },
            {
              "selector": "circle",
              "minCount": 1,
              "attr": {
                "cx": "24",
                "cy": "24",
                "r": "20",
                "fill": "#0d47a1"
              }
            },
            {
              "selector": "iframe",
              "minCount": 1,
              "attr": {
                "title": "Documento de muestra",
                "sandbox": "",
                "loading": "lazy",
                "width": "380",
                "height": "120"
              }
            }
          ]
        },
        "mustContain": [
          "<section>",
          "<h2>Muestra Segura</h2>",
          "viewBox=\"0 0 48 48\"",
          "role=\"img\"",
          "aria-labelledby=\"svg-escudo\"",
          "<title id=\"svg-escudo\">Escudo de aislamiento</title>",
          "sandbox=\"\"",
          "loading=\"lazy\"",
          "srcdoc=\"<p>Muestra verificada.</p>\""
        ],
        "mustNotContain": [
          "allow-scripts",
          "allow-same-origin"
        ],
        "referenceSolution": "<!doctype html><html lang=\"es\"><body><section><h2>Muestra Segura</h2><svg width=\"48\" height=\"48\" viewBox=\"0 0 48 48\" role=\"img\" aria-labelledby=\"svg-escudo\"><title id=\"svg-escudo\">Escudo de aislamiento</title><circle cx=\"24\" cy=\"24\" r=\"20\" fill=\"#0d47a1\"></circle></svg><iframe title=\"Documento de muestra\" sandbox=\"\" loading=\"lazy\" width=\"380\" height=\"120\" srcdoc=\"<p>Muestra verificada.</p>\"></iframe></section></body></html>"
      }
    ]
  }
} as unknown as SectionSeed;
