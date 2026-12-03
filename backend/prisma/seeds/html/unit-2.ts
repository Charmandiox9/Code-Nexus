import type { SectionSeed } from '../types';

export const unit2 = {
  "concept": {
    "slug": "estructura-y-listas",
    "title": "Estructura semántica y listas",
    "description": "Valida el dominio de listas ordenadas, desordenadas y de descripción, anidamiento válido, regiones semánticas de página (header, nav, main, article, section, aside, footer) y semántica textual especializada.",
    "orderIndex": 2
  },
  "lessons": [
    {
      "title": "Listas ordenadas, desordenadas y de descripción",
      "type": "EXERCISE_GUIDED",
      "xpReward": 120,
      "content": {
        "context": "Desde los enlaces de una barra de navegación hasta los pasos de una receta o un glosario de términos técnicos, las listas comunican cuántos elementos hay en un grupo y si siguen un orden obligatorio, permitiendo a los lectores de pantalla anunciar \"lista de 4 elementos\" al entrar en ellas.",
        "theory": "HTML5 proporciona tres estructuras semánticas de lista: 1. Lista desordenada (<ul>): agrupa elementos donde el orden de aparición es intercambiable (ingredientes, características, menús). Sus hijos directos deben ser únicamente elementos <li> (list item). 2. Lista ordenada (<ol>): indica una secuencia estricta o ranking (pasos de instalación, podio, instrucciones). Admite atributos útiles como start=\"5\" (número inicial) o reversed (cuenta regresiva). Sus hijos directos también deben ser <li>. 3. Lista de descripción (<dl>): asocia términos (<dt>) con una o varias descripciones o definiciones (<dd>). Es ideal para glosarios, fichas de metadatos (clave/valor) y preguntas frecuentes compactas. Cuando necesitas una lista anidada (sublista), la regla de oro de HTML5 es colocar el <ul> o <ol> hijo dentro de un <li> padre, nunca directamente entre dos <li> como hermano suelto.",
        "comparison": "- Anidar <ul> directamente dentro de <ul> sin <li> envolvente: produce HTML inválido; la sublista debe ser hija del <li> al que pertenece. - Simular viñetas con <p>• Elemento</p>: pierde el conteo automático y la navegación por listas de las tecnologías de asistencia. - Usar <dl> solo para sangrar texto: <dl> exige pares semánticos <dt> y <dd>; si solo quieres margen visual, usa CSS.",
        "instructions": "Representar colecciones de elementos con el tipo de lista adecuado (<ul> cuando el orden no altera el significado, <ol> cuando la secuencia importa y <dl> para pares término-descripción) y construir listas anidadas válidas según HTML5.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u2-l1-example-1",
            "title": "Lista ordenada anidada con sublista desordenada",
            "explanation": "Pasos numerados de despliegue donde el paso 2 incluye dos verificaciones previas en una sublista válida.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Protocolo de Despliegue</title>\n</head>\n<body>\n  <h1>Lista de verificación</h1>\n  <ol>\n    <li>Respaldar la base de datos.</li>\n    <li>Ejecutar comprobaciones previas:\n      <ul>\n        <li>Validar enlaces rotos</li>\n        <li>Revisar credenciales de acceso</li>\n      </ul>\n    </li>\n    <li>Publicar versión estable.</li>\n  </ol>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: ol > li(3) | ol > li[1] > ul > li(2) (anidamiento válido sin hijos huérfanos)",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u2-l1-example-2",
            "title": "Lista de descripción para especificaciones técnicas",
            "explanation": "Uso de <dl>, <dt> y <dd> para presentar una ficha técnica de servidor sin recurrir a tablas innecesarias.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Ficha de Servidor</title>\n</head>\n<body>\n  <h1>Especificaciones</h1>\n  <dl>\n    <dt>Protocolo</dt>\n    <dd>HTTP/2 sobre TLS 1.3</dd>\n    <dt>Puerto</dt>\n    <dd>443</dd>\n  </dl>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: dl=1 | dt=2 (\"Protocolo\", \"Puerto\") | dd=2 (\"HTTP/2 sobre TLS 1.3\", \"443\")",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u2-l1-ex1",
            "title": "Lista desordenada de herramientas",
            "prompt": "Crea una lista desordenada <ul> con los tres elementos siguientes: Editor de código, Navegador moderno y Lector de pantalla.",
            "hint": "Envuelve los tres <li>...</li> dentro de <ul>...</ul>.",
            "initialCode": "<h2>Herramientas recomendadas</h2>\n<!-- Crea la lista desordenada aquí -->",
            "expectedOutput": "DOM verificado: ul=1 | ul > li=3 (\"Editor de código\", \"Navegador moderno\", \"Lector de pantalla\")",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><h2>Herramientas recomendadas</h2><ul><li>Editor de código</li><li>Navegador moderno</li><li>Lector de pantalla</li></ul></body></html>",
            "mustContain": [
              "<ul>",
              "<li>Navegador moderno</li>",
              "<li>Lector de pantalla</li>",
              "</ul>"
            ],
            "mustNotContain": [
              "<ol>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "ul",
                  "minCount": 1
                },
                {
                  "selector": "ul > li",
                  "minCount": 3
                }
              ]
            }
          },
          {
            "id": "html-u2-l1-ex2",
            "title": "Pasos ordenados con inicio personalizado",
            "prompt": "Crea una lista ordenada <ol> que comience en el número 4 (start=\"4\") y contenga dos pasos: Verificar contraste y Publicar página.",
            "hint": "Usa <ol start=\"4\"> y añade dos <li> dentro.",
            "initialCode": "<h2>Fase final</h2>\n<!-- Agrega aquí la lista ordenada iniciando en 4 -->",
            "expectedOutput": "DOM verificado: ol[start=\"4\"] | ol > li=2 (\"Verificar contraste\", \"Publicar página\")",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><h2>Fase final</h2><ol start=\"4\"><li>Verificar contraste</li><li>Publicar página</li></ol></body></html>",
            "mustContain": [
              "<ol start=\"4\">",
              "<li>Verificar contraste</li>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "ol[start=\"4\"]",
                  "minCount": 1
                },
                {
                  "selector": "ol[start=\"4\"] > li",
                  "minCount": 2
                }
              ]
            }
          },
          {
            "id": "html-u2-l1-ex3",
            "title": "Corregir sublista mal anidada",
            "prompt": "El siguiente fragmento colocó un <ul> como hijo directo de <ol>, lo cual es inválido en HTML5. Muévelo dentro del primer <li> (Preparar entorno) para que el árbol DOM sea válido.",
            "hint": "Quita </li> de la línea <li>Preparar entorno</li> y colócalo justo después de </ul>.",
            "initialCode": "<ol>\n  <li>Preparar entorno</li>\n  <ul>\n    <li>Instalar dependencias</li>\n    <li>Crear archivo base</li>\n  </ul>\n  <li>Ejecutar pruebas</li>\n</ol>",
            "expectedOutput": "DOM verificado: ol > li=2 | ol > li[0] > ul > li=2 | 0 ul hijos directos de ol",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<ol>\n  <li>Preparar entorno\n    <ul>\n      <li>Instalar dependencias</li>\n      <li>Crear archivo base</li>\n    </ul>\n  </li>\n  <li>Ejecutar pruebas</li>\n</ol>",
            "mustContain": [
              "<ol>",
              "<li>Preparar entorno",
              "<ul>",
              "</ul>",
              "</li>",
              "<li>Ejecutar pruebas</li>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "ol > li",
                  "minCount": 2,
                  "maxCount": 2
                },
                {
                  "selector": "ol > li > ul > li",
                  "minCount": 2
                },
                {
                  "selector": "ol > ul",
                  "maxCount": 0
                }
              ]
            }
          },
          {
            "id": "html-u2-l1-ex4",
            "title": "Glosario con lista de descripción",
            "prompt": "Crea un <h2>Glosario Web</h2> seguido de una lista de descripción <dl> con dos entradas: término DOM con definición Representación en árbol del documento HTML., y término URL con definición Dirección única de un recurso en la web.",
            "hint": "Dentro de <dl>, coloca cada <dt> seguido inmediatamente de su <dd>.",
            "initialCode": "<h2>Glosario Web</h2>\n<!-- Construye la lista de descripción dl aquí -->",
            "expectedOutput": "DOM verificado: h2=\"Glosario Web\" | dl=1 | dt=2 (\"DOM\", \"URL\") | dd=2",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<h2>Glosario Web</h2>\n<dl>\n  <dt>DOM</dt>\n  <dd>Representación en árbol del documento HTML.</dd>\n  <dt>URL</dt>\n  <dd>Dirección única de un recurso en la web.</dd>\n</dl>",
            "mustContain": [
              "<dl>",
              "<dt>DOM</dt>",
              "<dt>URL</dt>",
              "</dl>"
            ],
            "mustNotContain": [
              "<ul>",
              "<ol>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "dl",
                  "minCount": 1
                },
                {
                  "selector": "dl > dt",
                  "minCount": 2
                },
                {
                  "selector": "dl > dd",
                  "minCount": 2
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Regiones semánticas de página",
      "type": "EXERCISE_GUIDED",
      "xpReward": 140,
      "content": {
        "context": "Un navegador o lector de pantalla no puede distinguir un <div class=\"cabecera\"> de un <div class=\"pie\">. Las etiquetas semánticas crean puntos de referencia automáticos (landmarks) que permiten saltar directo al contenido principal o a la navegación sin recorrer docenas de elementos.",
        "theory": "HTML5 define elementos de sección y hito para organizar la arquitectura de una página: - <header>: cabecera introductoria de la página (logotipo, título de sitio) o de un <article>/<section>. - <nav>: bloque de enlaces de navegación principal o secundaria (no todo enlace suelto necesita <nav>, resérvalo para grupos de navegación importantes). - <main>: contiene el contenido central y único de esa página (excluye barras repetidas, logos globales y pies). Solo debe haber un <main> visible por documento, y nunca dentro de <article>, <aside>, <footer>, <header> o <nav>. - <section>: agrupación temática de contenido que normalmente lleva su propio encabezado (<h2>, <h3>). No es un reemplazo de <div> para diseño puro. - <article>: unidad autocontenida y redistribuible de forma independiente (una noticia, una entrada de blog, una tarjeta de comentario o ficha completa). - <aside>: contenido tangencial o complementario al principal (barra lateral de enlaces relacionados, glosario lateral, nota de contexto). - <footer>: pie de página o de sección (datos de autoría, enlaces legales, fecha de actualización).",
        "comparison": "- Usar múltiples <main> visibles en la misma página: confunde la tecla de salto directo al contenido principal. - Envolver <main> dentro de <section> o <article>: <main> es la región primaria superior de contenido, no un subbloque de un artículo. - Usar <section> sin encabezado solo para aplicar un color de fondo: para simples envoltorios visuales sin significado semántico, <div> sigue siendo la etiqueta correcta.",
        "instructions": "Sustituir contenedores genéricos (<div>) por regiones semánticas HTML5 (<header>, <nav>, <main>, <article>, <section>, <aside> y <footer>) comprendiendo el alcance y las restricciones de cada región.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u2-l2-example-1",
            "title": "Arquitectura completa de artículo editorial",
            "explanation": "Página de revista digital usando <header>, <nav>, <main>, <article>, <aside> y <footer>.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Revista de Ingeniería</title>\n</head>\n<body>\n  <header>\n    <p>Revista de Ingeniería</p>\n    <nav aria-label=\"Navegación principal\">\n      <ul>\n        <li><a href=\"/\">Inicio</a></li>\n        <li><a href=\"/archivo.html\">Archivo</a></li>\n      </ul>\n    </nav>\n  </header>\n  <main>\n    <article>\n      <h1>Diseño de sistemas resilientes</h1>\n      <p>La redundancia controlada reduce interrupciones críticas.</p>\n    </article>\n    <aside>\n      <h2>Lecturas relacionadas</h2>\n      <p>Consulta la guía de monitoreo continuo.</p>\n    </aside>\n  </main>\n  <footer>\n    <p>Edición abierta 2026.</p>\n  </footer>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: header=1 | nav=1 | main=1 | main > article=1 | main > aside=1 | footer=1",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u2-l2-example-2",
            "title": "Secciones temáticas dentro de <main>",
            "explanation": "División clara de una página informativa mediante <section> con encabezados propios.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Programa del Encuentro</title>\n</head>\n<body>\n  <main>\n    <h1>Encuentro de Accesibilidad</h1>\n    <section>\n      <h2>Charlas de mañana</h2>\n      <p>Semántica HTML y navegación por teclado.</p>\n    </section>\n    <section>\n      <h2>Talleres de tarde</h2>\n      <p>Auditoría práctica de formularios.</p>\n    </section>\n  </main>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: main=1 | main > h1=\"Encuentro de Accesibilidad\" | main > section=2 (ambas con h2 y p)",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u2-l2-ex1",
            "title": "Migrar <div> a cabecera y navegación",
            "prompt": "Transforma este bloque reemplazando el <div id=\"cabecera\"> por <header> y el <div id=\"menu\"> por <nav>. Conserva intactos el párrafo y la lista de enlaces.",
            "hint": "Cambia ambas etiquetas de apertura y cierre <div> por <header> y <nav> respectivamente.",
            "initialCode": "<div id=\"cabecera\">\n  <p>Biblioteca Digital</p>\n  <div id=\"menu\">\n    <ul>\n      <li><a href=\"catalogo.html\">Catálogo</a></li>\n      <li><a href=\"ayuda.html\">Ayuda</a></li>\n    </ul>\n  </div>\n</div>",
            "expectedOutput": "DOM verificado: header=1 | header > nav=1 | nav > ul > li=2 | div=0",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><meta charset=\"UTF-8\"><title>Biblioteca Digital</title></head><body><header id=\"cabecera\"><p>Biblioteca Digital</p><nav id=\"menu\"><ul><li><a href=\"catalogo.html\">Catálogo</a></li><li><a href=\"ayuda.html\">Ayuda</a></li></ul></nav></header></body></html>",
            "mustContain": [
              "<header id=\"cabecera\">",
              "<nav id=\"menu\">",
              "<ul>",
              "</nav>",
              "</header>"
            ],
            "mustNotContain": [
              "<div"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "header",
                  "minCount": 1
                },
                {
                  "selector": "header > nav",
                  "minCount": 1
                },
                {
                  "selector": "nav > ul > li",
                  "minCount": 2
                },
                {
                  "selector": "div",
                  "maxCount": 0
                }
              ]
            }
          },
          {
            "id": "html-u2-l2-ex2",
            "title": "Contenido principal y barra complementaria",
            "prompt": "Envuelve el artículo y la nota lateral dentro de <main>. El contenido principal de la noticia debe ir en <article> y la nota lateral en <aside>.",
            "hint": "Coloca <h1> y su <p> dentro de <article>, y <h2> con su <p> dentro de <aside>, ambos dentro de <main>.",
            "initialCode": "<!-- Envuelve con main, article y aside -->\n<h1>Apertura del observatorio</h1>\n<p>El recinto abrirá sus puertas este viernes.</p>\n<h2>Horario de visitas</h2>\n<p>De 18:00 a 22:00 con entrada libre.</p>",
            "expectedOutput": "DOM verificado: main=1 | main > article > h1=\"Apertura del observatorio\" | main > aside > h2=\"Horario de visitas\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<main><article><h1>Apertura del observatorio</h1><p>El recinto abrirá sus puertas este viernes.</p></article><aside><h2>Horario de visitas</h2><p>De 18:00 a 22:00 con entrada libre.</p></aside></main>",
            "mustContain": [
              "<main>",
              "<article>",
              "</article>",
              "<aside>",
              "</aside>",
              "</main>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "main",
                  "minCount": 1
                },
                {
                  "selector": "main > article",
                  "minCount": 1
                },
                {
                  "selector": "main > aside",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u2-l2-ex3",
            "title": "Corregir <main> anidado ilegalmente",
            "prompt": "Este documento metió <main> dentro de <article> y dejó <footer> dentro de <main>. Corrige la estructura para que <header>, <main> y <footer> sean hermanos directos, y <article> viva dentro de <main>.",
            "hint": "Saca <main> hacia afuera para que envuelva a <article>, y mueve <footer> después de </main>.",
            "initialCode": "<header><p>Diario Local</p></header>\n<article>\n  <main>\n    <h1>Ruta ciclista ampliada</h1>\n    <p>Se suman doce kilómetros de carril protegido.</p>\n    <footer><p>Publicado hoy.</p></footer>\n  </main>\n</article>",
            "expectedOutput": "DOM verificado: header=1 | main=1 (hermano de header y footer) | main > article > h1=\"Ruta ciclista ampliada\" | footer=1 fuera de main",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<header><p>Diario Local</p></header>\n<main>\n  <article>\n    <h1>Ruta ciclista ampliada</h1>\n    <p>Se suman doce kilómetros de carril protegido.</p>\n  </article>\n</main>\n<footer><p>Publicado hoy.</p></footer>",
            "mustContain": [
              "<header>",
              "<main>",
              "<article>",
              "</article>",
              "</main>",
              "<footer>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "body > header",
                  "minCount": 1
                },
                {
                  "selector": "body > main",
                  "minCount": 1
                },
                {
                  "selector": "main > article",
                  "minCount": 1
                },
                {
                  "selector": "body > footer",
                  "minCount": 1
                },
                {
                  "selector": "article main",
                  "maxCount": 0
                },
                {
                  "selector": "main footer",
                  "maxCount": 0
                }
              ]
            }
          },
          {
            "id": "html-u2-l2-ex4",
            "title": "Maqueta semántica completa de página de curso",
            "prompt": "Construye la estructura semántica de una página de taller: <header> con <p>Aula Abierta</p> y <nav><ul><li><a href=\"#temario\">Temario</a></li></ul></nav>; <main> con <h1>Taller de Tipografía</h1>, dos <section> (<section id=\"temario\"><h2>Módulos</h2><p>Jerarquía y legibilidad.</p></section> y <section><h2>Inscripción</h2><p>Cupo de 20 plazas.</p></section>) y un <aside><h2>Requisitos</h2><p>No requiere experiencia previa.</p></aside>; finalmente un <footer><p>Contacto: aula@ejemplo.org</p></footer>.",
            "hint": "Mantén <header>, <main> y <footer> al mismo nivel dentro del documento, con <section> y <aside> dentro de <main>.",
            "initialCode": "<!-- Construye la estructura semántica completa aquí -->",
            "expectedOutput": "DOM verificado: header=1 | nav=1 | main=1 | main > section=2 | section#temario presente | main > aside=1 | footer=1",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head><title>Taller de Tipografía</title></head><body><header><p>Aula Abierta</p><nav><ul><li><a href=\"#temario\">Temario</a></li></ul></nav></header><main><h1>Taller de Tipografía</h1><section id=\"temario\"><h2>Módulos</h2><p>Jerarquía y legibilidad.</p></section><section><h2>Inscripción</h2><p>Cupo de 20 plazas.</p></section><aside><h2>Requisitos</h2><p>No requiere experiencia previa.</p></aside></main><footer><p>Contacto: aula@ejemplo.org</p></footer></body></html>",
            "mustContain": [
              "<header>",
              "<nav>",
              "<main>",
              "<section id=\"temario\">",
              "<aside>",
              "<footer>"
            ],
            "mustNotContain": [
              "<div"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "header",
                  "minCount": 1
                },
                {
                  "selector": "nav",
                  "minCount": 1
                },
                {
                  "selector": "main",
                  "minCount": 1
                },
                {
                  "selector": "main > section",
                  "minCount": 2
                },
                {
                  "selector": "section#temario",
                  "minCount": 1
                },
                {
                  "selector": "main > aside",
                  "minCount": 1
                },
                {
                  "selector": "footer",
                  "minCount": 1
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Citas, código, fechas y abreviaturas",
      "type": "EXERCISE_GUIDED",
      "xpReward": 140,
      "content": {
        "context": "La documentación técnica, los artículos periodísticos y las bitácoras de producto mezclan fechas, siglas, citas bibliográficas y comandos de terminal. Marcarlos con las etiquetas exactas permite que buscadores interpreten fechas ISO reales, que el código conserve su indentación y que cualquier usuario descubra el significado de una sigla.",
        "theory": "HTML5 aporta etiquetas precisas para enriquecer texto especializado: - Citas: <blockquote> representa una cita extensa en bloque (opcionalmente con atributo cite=\"https://...\" para la URL fuente), <q> representa una cita breve en línea (el navegador añade comillas automáticamente) y <cite> identifica el título de una obra (libro, artículo, estándar), no el nombre de una persona. - Código: <code> marca código fuente en línea o dentro de <pre> (que preserva espacios y saltos de línea literales para bloques multilínea de código). - Fechas y horas: <time datetime=\"YYYY-MM-DD\"> muestra un texto amigable para humanos (15 de mayo de 2026) mientras entrega un formato ISO-8601 exacto en datetime (2026-05-15) para procesadores. - Resaltado y siglas: <mark> destaca texto relevante en el contexto actual (por ejemplo, términos coincidentes en una búsqueda), y <abbr title=\"HyperText Markup Language\">HTML</abbr> asocia la expansión completa a una abreviatura.",
        "comparison": "- Colocar el nombre del autor dentro de <cite>: la especificación HTML5 reserva <cite> para el título de la obra citada (ej. <cite>Especificación HTML</cite>), no para la persona autora. - Usar <pre> sin <code> para código fuente: <pre> solo conserva espacios; combinar <pre><code>...</code></pre> declara que el contenido es código preformateado. - Escribir fechas ambiguas sin datetime: sin datetime=\"2026-10-03\", 03/10/2026 puede interpretarse como 3 de octubre o 10 de marzo según la región.",
        "instructions": "Aplicar elementos de semántica textual especializada para citas extensas o en línea (<blockquote>, <q>, <cite>), fragmentos de código (<code>, <pre>), fechas legibles por máquina (<time datetime=\"...\">), resaltados de contexto (<mark>) y abreviaturas expandidas (<abbr title=\"...\">).",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u2-l3-example-1",
            "title": "Cita editorial y fecha normalizada",
            "explanation": "Artículo que cita una obra técnica con <blockquote> y <cite>, y registra la fecha de publicación con <time>.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Nota Bibliográfica</title>\n</head>\n<body>\n  <article>\n    <h1>Principios de diseño universal</h1>\n    <p>Publicado el <time datetime=\"2026-04-12\">12 de abril de 2026</time>.</p>\n    <blockquote cite=\"https://www.w3.org/WAI/\">\n      <p>La web debe funcionar para todas las personas, sin importar su hardware o capacidad.</p>\n    </blockquote>\n    <p>Fuente: <cite>Guía de Accesibilidad Web</cite>.</p>\n  </article>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: time[datetime=\"2026-04-12\"]=\"12 de abril de 2026\" | blockquote[cite=\"https://www.w3.org/WAI/\"] | cite=\"Guía de Accesibilidad Web\"",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u2-l3-example-2",
            "title": "Bloque de código, sigla y término resaltado",
            "explanation": "Combinación de <pre><code>, <abbr> y <mark> en una guía de referencia rápida.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Referencia CLI</title>\n</head>\n<body>\n  <p>El formato <abbr title=\"JavaScript Object Notation\">JSON</abbr> facilita el <mark>intercambio</mark> de datos.</p>\n  <pre><code>{\n  \"estado\": \"activo\",\n  \"puerto\": 8080\n}</code></pre>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: abbr[title=\"JavaScript Object Notation\"]=\"JSON\" | mark=\"intercambio\" | pre > code multilínea preservado",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u2-l3-ex1",
            "title": "Fecha legible para humanos y máquinas",
            "prompt": "Completa el párrafo rodeando 24 de noviembre de 2026 con una etiqueta <time> cuyo atributo datetime sea 2026-11-24.",
            "hint": "Envuelve únicamente la fecha con <time datetime=\"2026-11-24\">...</time>.",
            "initialCode": "<p>Fecha límite de entrega: 24 de noviembre de 2026.</p>",
            "expectedOutput": "DOM verificado: p > time[datetime=\"2026-11-24\"]=\"24 de noviembre de 2026\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<p>Fecha límite de entrega: <time datetime=\"2026-11-24\">24 de noviembre de 2026</time>.</p>",
            "mustContain": [
              "<time datetime=\"2026-11-24\">24 de noviembre de 2026</time>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "p > time[datetime=\"2026-11-24\"]",
                  "minCount": 1,
                  "textIncludes": "24 de noviembre de 2026"
                }
              ]
            }
          },
          {
            "id": "html-u2-l3-ex2",
            "title": "Sigla expandida y comando en bloque",
            "prompt": "Crea un párrafo donde DOM esté marcado con <abbr title=\"Document Object Model\">DOM</abbr> dentro de El árbol DOM representa el documento., y debajo agrega un bloque <pre><code> con dos líneas: npm run lint y npm test.",
            "hint": "Escribe <pre><code>npm run lint seguido de salto de línea y npm test</code></pre> sin espacios sobrantes al inicio de línea.",
            "initialCode": "<!-- Agrega el párrafo con abbr y el bloque pre > code -->",
            "expectedOutput": "DOM verificado: abbr[title=\"Document Object Model\"]=\"DOM\" | pre > code contiene \"npm run lint\\nnpm test\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<p>El árbol <abbr title=\"Document Object Model\">DOM</abbr> representa el documento.</p>\n<pre><code>npm run lint\nnpm test</code></pre>",
            "mustContain": [
              "<abbr title=\"Document Object Model\">DOM</abbr>",
              "<pre><code>",
              "npm run lint",
              "npm test",
              "</code></pre>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "p > abbr[title=\"Document Object Model\"]",
                  "minCount": 1,
                  "textIncludes": "DOM"
                },
                {
                  "selector": "pre > code",
                  "minCount": 1,
                  "textIncludes": "npm run lint"
                }
              ]
            }
          },
          {
            "id": "html-u2-l3-ex3",
            "title": "Corregir cita y resaltado semántico",
            "prompt": "Reemplaza el <span class=\"amarillo\"> por <mark> para resaltar semántica, mueve el nombre de la obra Manual de Estilo fuera del párrafo de cita dentro de <cite> en el párrafo fuente, y añade cite=\"https://ejemplo.org/manual\" al <blockquote>.",
            "hint": "Deja dentro de <blockquote> un <p>La <mark>semántica</mark> mejora la comprensión del código.</p> y debajo escribe <p>Fuente: <cite>Manual de Estilo</cite>.</p>.",
            "initialCode": "<blockquote>\n  La <span class=\"amarillo\">semántica</span> mejora la comprensión del código. — Manual de Estilo\n</blockquote>",
            "expectedOutput": "DOM verificado: blockquote[cite=\"https://ejemplo.org/manual\"] > p > mark=\"semántica\" | p > cite=\"Manual de Estilo\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<blockquote cite=\"https://ejemplo.org/manual\">\n  <p>La <mark>semántica</mark> mejora la comprensión del código.</p>\n</blockquote>\n<p>Fuente: <cite>Manual de Estilo</cite>.</p>",
            "mustContain": [
              "<blockquote cite=\"https://ejemplo.org/manual\">",
              "<mark>semántica</mark>",
              "<cite>Manual de Estilo</cite>"
            ],
            "mustNotContain": [
              "<span"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "blockquote[cite=\"https://ejemplo.org/manual\"] > p > mark",
                  "minCount": 1,
                  "textIncludes": "semántica"
                },
                {
                  "selector": "p > cite",
                  "minCount": 1,
                  "textIncludes": "Manual de Estilo"
                },
                {
                  "selector": "blockquote cite",
                  "maxCount": 0
                }
              ]
            }
          },
          {
            "id": "html-u2-l3-ex4",
            "title": "Ficha técnica de actualización de software",
            "prompt": "Redacta un <article> con <h1>Nota técnica v2</h1>, un <p> con <time datetime=\"2026-09-01\">1 de septiembre de 2026</time> y <abbr title=\"Application Programming Interface\">API</abbr>, una cita <blockquote cite=\"https://ejemplo.org/rfc\"><p>El parámetro <mark>timeout</mark> pasa a ser obligatorio.</p></blockquote>, una referencia <p>Documento: <cite>Guía de Migración</cite></p> y un <pre><code>timeout=3000</code></pre>.",
            "hint": "Cuida que cada etiqueta cierre correctamente dentro de <article> y que <code> esté dentro de <pre>.",
            "initialCode": "<article>\n  <h1>Nota técnica v2</h1>\n  <!-- Completa la nota técnica aquí -->\n</article>",
            "expectedOutput": "DOM verificado: article > (h1, time[datetime=\"2026-09-01\"], abbr[title=\"Application Programming Interface\"], blockquote[cite] > p > mark=\"timeout\", cite=\"Guía de Migración\", pre > code=\"timeout=3000\")",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<article>\n  <h1>Nota técnica v2</h1>\n  <p>Publicado el <time datetime=\"2026-09-01\">1 de septiembre de 2026</time> para la <abbr title=\"Application Programming Interface\">API</abbr>.</p>\n  <blockquote cite=\"https://ejemplo.org/rfc\"><p>El parámetro <mark>timeout</mark> pasa a ser obligatorio.</p></blockquote>\n  <p>Documento: <cite>Guía de Migración</cite></p>\n  <pre><code>timeout=3000</code></pre>\n</article>",
            "mustContain": [
              "datetime=\"2026-09-01\"",
              "<abbr title=\"Application Programming Interface\">API</abbr>",
              "<blockquote cite=\"https://ejemplo.org/rfc\">",
              "<mark>timeout</mark>",
              "<cite>Guía de Migración</cite>",
              "<pre><code>timeout=3000</code></pre>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "article > h1",
                  "minCount": 1,
                  "textIncludes": "Nota técnica v2"
                },
                {
                  "selector": "article time[datetime=\"2026-09-01\"]",
                  "minCount": 1
                },
                {
                  "selector": "article abbr[title=\"Application Programming Interface\"]",
                  "minCount": 1
                },
                {
                  "selector": "article blockquote[cite=\"https://ejemplo.org/rfc\"] mark",
                  "minCount": 1,
                  "textIncludes": "timeout"
                },
                {
                  "selector": "article cite",
                  "minCount": 1,
                  "textIncludes": "Guía de Migración"
                },
                {
                  "selector": "article pre > code",
                  "minCount": 1,
                  "textIncludes": "timeout=3000"
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluación: Estructura semántica y listas",
    "description": "Valida el dominio de listas ordenadas, desordenadas y de descripción, anidamiento válido, regiones semánticas de página (header, nav, main, article, section, aside, footer) y semántica textual especializada.",
    "passingScore": 70,
    "xpReward": 220,
    "theoryQuestions": [
      {
        "id": "html-u2-q1",
        "prompt": "¿Dónde debe colocarse una sublista <ul> dentro de una lista ordenada <ol> para que el HTML sea válido?",
        "options": [
          "A: Como hija directa de <ol>, entre dos <li>.",
          "B: Antes de la etiqueta de apertura <ol>.",
          "C: Dentro del <li> al que pertenece la sublista.",
          "D: Dentro de una etiqueta <dt> adicional."
        ],
        "correctIndex": 2,
        "explanation": "Los únicos hijos permitidos dentro de <ul> y <ol> son elementos <li>; cualquier sublista debe anidarse dentro de uno de esos <li>."
      },
      {
        "id": "html-u2-q2",
        "prompt": "¿Qué combinación de etiquetas define correctamente una lista de descripción de términos y definiciones?",
        "options": [
          "A: <dl>, <dt> y <dd>",
          "B: <ul>, <dt> y <li>",
          "C: <ol>, <li> y <dd>",
          "D: <section>, <dt> y <p>"
        ],
        "correctIndex": 0,
        "explanation": "<dl> (description list) agrupa términos <dt> (description term) y sus descripciones <dd> (description details)."
      },
      {
        "id": "html-u2-q3",
        "prompt": "¿Cuál de estas afirmaciones sobre <main> es correcta en HTML5?",
        "options": [
          "A: Debe colocarse uno dentro de cada <article> de la página.",
          "B: Debe ser único (visible) por documento y contener el contenido principal excluyendo cabeceras y pies repetidos.",
          "C: Reemplaza por completo a la etiqueta <body>.",
          "D: Solo sirve para envolver menús de navegación secundarios."
        ],
        "correctIndex": 1,
        "explanation": "<main> identifica el contenido dominante y único del documento y nunca debe anidarse dentro de <header>, <footer>, <nav>, <article> o <aside>."
      },
      {
        "id": "html-u2-q4",
        "prompt": "En una página de noticias, tienes el reportaje principal y un recuadro con \"Noticias relacionadas de la semana\". ¿Qué etiquetas corresponden respectivamente?",
        "options": [
          "A: <aside> para el reportaje y <nav> para las noticias relacionadas.",
          "B: <footer> para el reportaje y <section> para las noticias relacionadas.",
          "C: <header> para el reportaje y <div> para las noticias relacionadas.",
          "D: <article> para el reportaje y <aside> para las noticias relacionadas."
        ],
        "correctIndex": 3,
        "explanation": "<article> envuelve una pieza autocontenida y distribuible, mientras que <aside> marca contenido tangencial o complementario."
      },
      {
        "id": "html-u2-q5",
        "prompt": "¿Por qué conviene escribir <time datetime=\"2026-08-19\">19 de agosto de 2026</time> en lugar de solo texto plano?",
        "options": [
          "A: Porque entrega una fecha estandarizada legible por máquina en datetime manteniendo un formato natural para las personas.",
          "B: Porque actualiza automáticamente el reloj del servidor web.",
          "C: Porque obliga al navegador a traducir la página al inglés.",
          "D: Porque sustituye al elemento <title> en <head>."
        ],
        "correctIndex": 0,
        "explanation": "El atributo datetime expone el formato ISO-8601 sin ambigüedades regionales mientras el contenido interno se muestra en el idioma del usuario."
      },
      {
        "id": "html-u2-q6",
        "prompt": "¿Qué etiqueta debe usarse dentro de <pre> para representar un bloque multilínea de código preservando espacios y semántica técnica?",
        "options": [
          "A: <cite>",
          "B: <mark>",
          "C: <code>",
          "D: <abbr>"
        ],
        "correctIndex": 2,
        "explanation": "Combinar <pre><code>...</code></pre> conserva los saltos de línea e indentación mediante <pre> e indica semánticamente que se trata de código mediante <code>."
      }
    ],
    "practicalTasks": [
      {
        "id": "html-u2-p1",
        "title": "Menú estructurado y pasos con sublista válida",
        "prompt": "Crea un <nav> con una lista <ul> de dos enlaces (inicio.html -> Inicio y guia.html -> Guía), seguido de un <main> con <h1>Instalación</h1> y una lista <ol> de dos pasos: Descargar paquete (que incluya una sublista <ul> válida con Elegir versión estable) y Ejecutar asistente.",
        "hint": "Cierra </li> después de </ul> dentro del primer paso de <ol>.",
        "initialCode": "<!-- Construye nav y main con la lista anidada válida -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><body><nav><ul><li><a href=\"inicio.html\">Inicio</a></li><li><a href=\"guia.html\">Guía</a></li></ul></nav><main><h1>Instalación</h1><ol><li>Descargar paquete<ul><li>Elegir versión estable</li></ul></li><li>Ejecutar asistente</li></ol></main></body></html>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "nav > ul > li",
              "minCount": 2
            },
            {
              "selector": "a[href=\"inicio.html\"]",
              "minCount": 1
            },
            {
              "selector": "a[href=\"guia.html\"]",
              "minCount": 1
            },
            {
              "selector": "main > h1",
              "minCount": 1,
              "textIncludes": "Instalación"
            },
            {
              "selector": "main > ol > li",
              "minCount": 2,
              "maxCount": 2
            },
            {
              "selector": "ol > li:first-child > ul > li",
              "minCount": 1,
              "textIncludes": "Elegir versión estable"
            },
            {
              "selector": "ol > ul",
              "maxCount": 0
            }
          ]
        },
        "mustContain": [
          "<nav>",
          "<ul>",
          "href=\"inicio.html\"",
          "href=\"guia.html\"",
          "<main>",
          "<ol>",
          "<li>Descargar paquete"
        ],
        "mustNotContain": []
      },
      {
        "id": "html-u2-p2",
        "title": "Maqueta editorial con artículo, barra lateral y pie",
        "prompt": "Estructura una página con <header><p>Portal de Ciencia</p></header>, <main> conteniendo un <article> (<h1>Energía solar térmica</h1><p>Aprovecha la radiación para calentar agua.</p>) y un <aside> (<h2>Dato breve</h2><p>Ideal para viviendas soleadas.</p>), y un <footer><p>Archivo público.</p></footer>.",
        "hint": "Mantén <article> y <aside> dentro de <main>, dejando <header> arriba y <footer> abajo.",
        "initialCode": "<!-- Completa las regiones semánticas aquí -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<header><p>Portal de Ciencia</p></header>\n<main>\n  <article><h1>Energía solar térmica</h1><p>Aprovecha la radiación para calentar agua.</p></article>\n  <aside><h2>Dato breve</h2><p>Ideal para viviendas soleadas.</p></aside>\n</main>\n<footer><p>Archivo público.</p></footer>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "body > header",
              "minCount": 1
            },
            {
              "selector": "body > main",
              "minCount": 1
            },
            {
              "selector": "main > article",
              "minCount": 1
            },
            {
              "selector": "main > aside",
              "minCount": 1
            },
            {
              "selector": "body > footer",
              "minCount": 1
            },
            {
              "selector": "div",
              "maxCount": 0
            }
          ]
        },
        "mustContain": [
          "<header>",
          "<main>",
          "<article>",
          "</article>",
          "<aside>",
          "</aside>",
          "</main>",
          "<footer>"
        ],
        "mustNotContain": [
          "<div"
        ]
      },
      {
        "id": "html-u2-p3",
        "title": "Registro de cita, sigla y bloque técnico",
        "prompt": "Escribe un <section> con <h2>Bitácora de Estándares</h2>, un párrafo con <time datetime=\"2026-06-15\">15 de junio de 2026</time> y <abbr title=\"World Wide Web Consortium\">W3C</abbr>, un <blockquote cite=\"https://www.w3.org/\"><p>Diseñar con <mark>accesibilidad</mark> beneficia a todos.</p></blockquote> y <pre><code>status: 200</code></pre>.",
        "hint": "Inserta <p>...</p> para el bloque con <time> y <abbr>, luego <blockquote> y al final <pre><code>.",
        "initialCode": "<section>\n  <h2>Bitácora de Estándares</h2>\n  <!-- Completa el contenido especializado -->\n</section>",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<section>\n  <h2>Bitácora de Estándares</h2>\n  <p>Publicado el <time datetime=\"2026-06-15\">15 de junio de 2026</time> por <abbr title=\"World Wide Web Consortium\">W3C</abbr>.</p>\n  <blockquote cite=\"https://www.w3.org/\"><p>Diseñar con <mark>accesibilidad</mark> beneficia a todos.</p></blockquote>\n  <pre><code>status: 200</code></pre>\n</section>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "section > h2",
              "minCount": 1,
              "textIncludes": "Bitácora de Estándares"
            },
            {
              "selector": "section time[datetime=\"2026-06-15\"]",
              "minCount": 1
            },
            {
              "selector": "section abbr[title=\"World Wide Web Consortium\"]",
              "minCount": 1
            },
            {
              "selector": "section blockquote[cite=\"https://www.w3.org/\"] mark",
              "minCount": 1,
              "textIncludes": "accesibilidad"
            },
            {
              "selector": "section pre > code",
              "minCount": 1,
              "textIncludes": "status: 200"
            }
          ]
        },
        "mustContain": [
          "datetime=\"2026-06-15\"",
          "<abbr title=\"World Wide Web Consortium\">W3C</abbr>",
          "<blockquote cite=\"https://www.w3.org/\">",
          "<mark>accesibilidad</mark>",
          "<pre><code>status: 200</code></pre>"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
