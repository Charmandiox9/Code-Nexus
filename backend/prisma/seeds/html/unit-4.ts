import type { SectionSeed } from '../types';

export const unit4 = {
  "concept": {
    "slug": "formularios-modernos",
    "title": "Formularios modernos y validación nativa",
    "description": "Valida el dominio de formularios accesibles en HTML5: asociación label/id, atributo name, tipos de entrada (email, number, date, range, checkbox, radio), controles <select>/<textarea>/<datalist>, agrupación con <fieldset>/<legend>, validación declarativa y aria-describedby.",
    "orderIndex": 4
  },
  "lessons": [
    {
      "title": "Formularios, etiquetas explícitas e inputs básicos",
      "type": "EXERCISE_GUIDED",
      "xpReward": 150,
      "content": {
        "context": "Los formularios son el punto de entrada de registros, búsquedas y autenticación. Un campo que depende solo de placeholder desaparece al escribir y deja a los usuarios de lectores de pantalla sin etiqueta identificable, mientras un <button> sin type dentro de un <form> envía el formulario accidentalmente al hacer clic.",
        "theory": "Un formulario HTML inicia con <form action=\"...\" method=\"...\"> (en aplicaciones modernas o sandboxes locales puede usarse action=\"#\" o method=\"post\"/\"get\"). Todo control interactivo necesita tres piezas clave: 1. Etiqueta explícita (<label for=\"id-campo\">): su atributo for debe coincidir exactamente con el id del <input>. Al hacer clic sobre el texto de la etiqueta, el navegador enfoca automáticamente el campo, ampliando el área táctil y anunciando su nombre en tecnologías de asistencia. 2. Identificador de envío (name): el atributo name define la clave con la que viajará el dato al enviar el formulario; sin name, el valor del campo se ignora en el envío. 3. Tipos básicos de <input>: - type=\"text\": texto general de una línea. - type=\"email\": valida formato de correo y muestra teclado adaptado en móviles (@). - type=\"password\": oculta visualmente los caracteres introducidos. Para las acciones, utiliza <button> especificando siempre su atributo type: - type=\"submit\": envía el formulario (comportamiento por defecto si se omite type dentro de <form>). - type=\"button\": botón de acción neutra que no envía ni reinicia el formulario. - type=\"reset\": restablece los controles a su estado inicial (útil con precaución).",
        "comparison": "- Usar placeholder en lugar de <label>: el placeholder desaparece al teclear y no sirve como nombre accesible fiable. - Olvidar type=\"button\" en botones secundarios dentro de <form>: al pulsar un botón auxiliar sin type, el navegador lo trata como submit y recarga o envía el formulario. - Duplicar el mismo id en varios campos: rompe el vínculo for/id del <label> y hace inválido el DOM.",
        "instructions": "Construir formularios semánticos con <form>, vincular explícitamente cada campo mediante <label for=\"...\"> e id, elegir el tipo de entrada básico adecuado (text, email, password) con name, y diferenciar el comportamiento de <button type=\"submit\"> frente a type=\"button\" y type=\"reset\".",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u4-l1-example-1",
            "title": "Formulario de acceso con etiquetas explícitas",
            "explanation": "Formulario de inicio de sesión accesible con email, password y botón explícito type=\"submit\".",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Iniciar Sesión</title>\n</head>\n<body>\n  <form action=\"/login\" method=\"post\">\n    <div>\n      <label for=\"correo-login\">Correo electrónico</label>\n      <input id=\"correo-login\" name=\"correo\" type=\"email\" placeholder=\"nombre@ejemplo.org\">\n    </div>\n    <div>\n      <label for=\"clave-login\">Contraseña</label>\n      <input id=\"clave-login\" name=\"clave\" type=\"password\">\n    </div>\n    <button type=\"submit\">Entrar</button>\n  </form>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: form[method=\"post\"] | label[for=\"correo-login\"] -> input#correo-login[type=\"email\"][name=\"correo\"] | label[for=\"clave-login\"] -> input#clave-login[type=\"password\"] | button[type=\"submit\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u4-l1-example-2",
            "title": "Búsqueda con botón de envío y botón auxiliar",
            "explanation": "Uso de method=\"get\", campo type=\"text\" con name y diferenciación entre submit y button.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Buscador de Archivo</title>\n</head>\n<body>\n  <form action=\"/buscar\" method=\"get\">\n    <label for=\"termino\">Palabra clave</label>\n    <input id=\"termino\" name=\"q\" type=\"text\">\n    <button type=\"submit\">Buscar</button>\n    <button type=\"button\">Ver ayuda de sintaxis</button>\n  </form>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: form[method=\"get\"] | label[for=\"termino\"] -> input#termino[type=\"text\"][name=\"q\"] | button[type=\"submit\"] | button[type=\"button\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u4-l1-ex1",
            "title": "Vincular etiqueta e input de nombre",
            "prompt": "Completa el formulario agregando <label for=\"nombre-usuario\">Nombre completo</label>, un <input id=\"nombre-usuario\" name=\"nombre\" type=\"text\"> y un <button type=\"submit\">Guardar</button>.",
            "hint": "Asegúrate de que for=\"nombre-usuario\" en <label> sea idéntico a id=\"nombre-usuario\" en <input>.",
            "initialCode": "<form action=\"/perfil\" method=\"post\">\n  <!-- Agrega label, input y button aquí -->\n</form>",
            "expectedOutput": "DOM verificado: form > label[for=\"nombre-usuario\"] | input#nombre-usuario[name=\"nombre\"][type=\"text\"] | button[type=\"submit\"]=\"Guardar\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head></head><body><label for=\"nombre-usuario\"></label><h2 id=\"nombre-usuario\"></h2><meta name=\"nombre\"><input type=\"text\"><input type=\"submit\"><label>Nombre completo</label><label for=\"nombre-usuario\">Nombre completo</label></body></html>",
            "mustContain": [
              "<label for=\"nombre-usuario\">Nombre completo</label>",
              "id=\"nombre-usuario\"",
              "name=\"nombre\"",
              "type=\"text\"",
              "type=\"submit\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "label[for=\"nombre-usuario\"]",
                  "minCount": 1
                },
                {
                  "selector": "h2[id=\"nombre-usuario\"]",
                  "minCount": 1
                },
                {
                  "selector": "meta[name=\"nombre\"]",
                  "minCount": 1
                },
                {
                  "selector": "input[type=\"text\"]",
                  "minCount": 1
                },
                {
                  "selector": "input[type=\"submit\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u4-l1-ex2",
            "title": "Formulario de suscripción por correo",
            "prompt": "Crea un <form action=\"/boletin\" method=\"post\"> con <label for=\"email-boletin\">Correo</label>, <input id=\"email-boletin\" name=\"email\" type=\"email\" placeholder=\"tu@correo.org\">, <button type=\"submit\">Suscribirme</button> y <button type=\"reset\">Limpiar</button>.",
            "hint": "No olvides incluir name=\"email\" en el <input> y los dos <button> con type=\"submit\" y type=\"reset\".",
            "initialCode": "<form action=\"/boletin\" method=\"post\">\n  <!-- Completa el formulario de boletín -->\n</form>",
            "expectedOutput": "DOM verificado: label[for=\"email-boletin\"] -> input#email-boletin[type=\"email\"][name=\"email\"] | button[type=\"submit\"] | button[type=\"reset\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head></head><body><label for=\"email-boletin\"></label><input type=\"email\"><meta name=\"email\"><input type=\"submit\"><input type=\"reset\"></body></html>",
            "mustContain": [
              "for=\"email-boletin\"",
              "type=\"email\"",
              "name=\"email\"",
              "type=\"submit\"",
              "type=\"reset\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "label[for=\"email-boletin\"]",
                  "minCount": 1
                },
                {
                  "selector": "input[type=\"email\"]",
                  "minCount": 1
                },
                {
                  "selector": "meta[name=\"email\"]",
                  "minCount": 1
                },
                {
                  "selector": "input[type=\"submit\"]",
                  "minCount": 1
                },
                {
                  "selector": "input[type=\"reset\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u4-l1-ex3",
            "title": "Reparar formulario sin <label> ni type en botón",
            "prompt": "Repara este formulario: agrega <label for=\"clave-actual\">Contraseña actual</label> antes del input, añade name=\"clave\" al <input>, y añade type=\"button\" al botón Mostrar pista para evitar que envíe el formulario.",
            "hint": "Añade <label for=\"clave-actual\">Contraseña actual</label>, inserta name=\"clave\" en <input> y añade type=\"button\" al primer <button>.",
            "initialCode": "<form action=\"/seguridad\" method=\"post\">\n  <input id=\"clave-actual\" type=\"password\" placeholder=\"Contraseña actual\">\n  <button>Mostrar pista</button>\n  <button type=\"submit\">Actualizar</button>\n</form>",
            "expectedOutput": "DOM verificado: label[for=\"clave-actual\"] | input#clave-actual[type=\"password\"][name=\"clave\"] | button[0][type=\"button\"] | button[1][type=\"submit\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!DOCTYPE html>\n<html><head><meta charset=\"UTF-8\"><title>Reparar formulario sin <label> ni type en botón</title><meta name=\"clave\"></head><body><label for=\"clave-actual\">Contraseña actual</label>\n<button type=\"button\">Mostrar pista</button></body></html>",
            "mustContain": [
              "<label for=\"clave-actual\">Contraseña actual</label>",
              "name=\"clave\"",
              "<button type=\"button\">Mostrar pista</button>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "label[for=\"clave-actual\"]",
                  "minCount": 1
                },
                {
                  "selector": "meta[name=\"clave\"]",
                  "minCount": 1
                },
                {
                  "selector": "button[type=\"button\"]",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u4-l1-ex4",
            "title": "Registro compacto de cuenta",
            "prompt": "Dentro de <main>, crea <h1>Crear cuenta</h1> y un <form action=\"/registro\" method=\"post\"> con tres campos correctamente etiquetados: alias (id=\"reg-alias\", name=\"alias\", type=\"text\", etiqueta Alias público), correo (id=\"reg-correo\", name=\"correo\", type=\"email\", etiqueta Correo de contacto) y clave (id=\"reg-clave\", name=\"clave\", type=\"password\", etiqueta Contraseña), más un <button type=\"submit\">Registrar</button>.",
            "hint": "Envuelve cada par <label> + <input> en un <div> o <p> dentro del <form> para orden visual sin perder la relación for/id.",
            "initialCode": "<main>\n  <h1>Crear cuenta</h1>\n  <!-- Crea el formulario de registro aquí -->\n</main>",
            "expectedOutput": "DOM verificado: main > h1 | form > 3 pares label/input con id únicos y name definidos | button[type=\"submit\"]=\"Registrar\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><head></head><body><label for=\"reg-alias\"></label><label for=\"reg-correo\"></label><label for=\"reg-clave\"></label><input type=\"text\"><input type=\"email\"><input type=\"password\"><input type=\"submit\"></body></html>",
            "mustContain": [
              "for=\"reg-alias\"",
              "for=\"reg-correo\"",
              "for=\"reg-clave\"",
              "type=\"text\"",
              "type=\"email\"",
              "type=\"password\"",
              "type=\"submit\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "label[for=\"reg-alias\"]",
                  "minCount": 1
                },
                {
                  "selector": "label[for=\"reg-correo\"]",
                  "minCount": 1
                },
                {
                  "selector": "label[for=\"reg-clave\"]",
                  "minCount": 1
                },
                {
                  "selector": "input[type=\"text\"]",
                  "minCount": 1
                },
                {
                  "selector": "input[type=\"email\"]",
                  "minCount": 1
                },
                {
                  "selector": "input[type=\"password\"]",
                  "minCount": 1
                },
                {
                  "selector": "input[type=\"submit\"]",
                  "minCount": 1
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Controles tipados de entrada",
      "type": "EXERCISE_GUIDED",
      "xpReward": 160,
      "content": {
        "context": "Pedir una fecha con type=\"text\" obliga a adivinar si escribir 05/03/2026 o 2026-03-05, y olvidar compartir el atributo name en un grupo de opciones radio permite marcar varias respuestas mutuamente excluyentes a la vez.",
        "theory": "HTML5 incorpora tipos de <input> que adaptan el widget del navegador y simplifican el ingreso de datos: - type=\"number\": acepta valores numéricos y admite límites min, max y saltos step (por ejemplo, step=\"0.5\"). - type=\"date\": presenta un selector de calendario nativo y normaliza el valor interno al formato ISO YYYY-MM-DD. - type=\"range\": deslizador numérico continuo entre min y max (ideal cuando importa la aproximación visual y se muestra su etiqueta clara). - type=\"checkbox\": casilla de verificación independiente para opciones binarias o de selección múltiple (admite el atributo booleano checked para aparecer marcada al inicio). - type=\"radio\": selección única y excluyente dentro de un grupo. Todos los radios de la misma pregunta deben compartir exactamente el mismo name, pero tener distinto id (para su <label for>) y distinto value (para identificar la opción elegida al enviar). Adicionalmente, el atributo autocomplete (por ejemplo autocomplete=\"name\", autocomplete=\"email\", autocomplete=\"tel\" o autocomplete=\"postal-code\") mejora la accesibilidad cognitiva y permite al navegador rellenar datos habituales con precisión.",
        "comparison": "- Dar name distintos a botones radio de la misma pregunta: convierte el grupo excluyente en botones imposibles de desmarcar entre sí. - Usar el mismo id en todos los radio porque comparten name: rompe todos los <label for>; el name se repite en el grupo, pero el id siempre debe ser único por elemento. - Omitir value en checkbox o radio: el navegador enviará el texto genérico \"on\", perdiendo qué opción fue seleccionada.",
        "instructions": "Seleccionar controles de entrada HTML5 especializados (number, date, range, checkbox, radio), agrupar botones de radio mediante un name compartido con value distinto y activar sugerencias seguras del navegador con autocomplete.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u4-l2-example-1",
            "title": "Selección excluyente con radio y casilla checkbox",
            "explanation": "Grupo de método de envío con name compartido y casilla de aceptación con value.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Preferencias de Envío</title>\n</head>\n<body>\n  <form action=\"/pedido\" method=\"post\">\n    <p>Modalidad de entrega:</p>\n    <input id=\"envio-estandar\" name=\"modalidad\" type=\"radio\" value=\"estandar\" checked>\n    <label for=\"envio-estandar\">Estándar (3-5 días)</label>\n\n    <input id=\"envio-urgente\" name=\"modalidad\" type=\"radio\" value=\"urgente\">\n    <label for=\"envio-urgente\">Urgente (24 horas)</label>\n\n    <div>\n      <input id=\"aviso-sms\" name=\"notificaciones\" type=\"checkbox\" value=\"sms\">\n      <label for=\"aviso-sms\">Recibir aviso por SMS</label>\n    </div>\n    <button type=\"submit\">Confirmar</button>\n  </form>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: radio[name=\"modalidad\"]=2 (id únicos: envio-estandar[checked], envio-urgente) | checkbox#aviso-sms[value=\"sms\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u4-l2-example-2",
            "title": "Fecha, rango, número y autocomplete",
            "explanation": "Reserva de cita con calendario nativo, cantidad acotada y deslizador de prioridad.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Reserva de Taller</title>\n</head>\n<body>\n  <form action=\"/reserva\" method=\"post\">\n    <label for=\"titular\">Nombre completo</label>\n    <input id=\"titular\" name=\"titular\" type=\"text\" autocomplete=\"name\">\n\n    <label for=\"fecha-cita\">Fecha</label>\n    <input id=\"fecha-cita\" name=\"fecha\" type=\"date\" min=\"2026-01-01\">\n\n    <label for=\"asistentes\">Plazas</label>\n    <input id=\"asistentes\" name=\"plazas\" type=\"number\" min=\"1\" max=\"5\" step=\"1\" value=\"1\">\n\n    <label for=\"nivel-volumen\">Nivel de audio</label>\n    <input id=\"nivel-volumen\" name=\"volumen\" type=\"range\" min=\"0\" max=\"100\" step=\"10\">\n  </form>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: input#titular[autocomplete=\"name\"] | input#fecha-cita[type=\"date\"] | input#asistentes[type=\"number\"][min=\"1\"][max=\"5\"] | input#nivel-volumen[type=\"range\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u4-l2-ex1",
            "title": "Selector numérico y fecha acotados",
            "prompt": "Completa el formulario agregando un campo para edad/entradas con id=\"entradas\", name=\"entradas\", type=\"number\", min=\"1\", max=\"8\", y un campo de fecha con id=\"fecha-visita\", name=\"fecha\", type=\"date\", ambos con su <label for> correspondiente.",
            "hint": "Escribe primero <label for=\"entradas\">Entradas</label> y su <input>, y luego el de fecha-visita.",
            "initialCode": "<form action=\"/visita\" method=\"post\">\n  <!-- Agrega entradas (number) y fecha-visita (date) con sus label -->\n</form>",
            "expectedOutput": "DOM verificado: label[for=\"entradas\"] -> input#entradas[type=\"number\"][min=\"1\"][max=\"8\"] | label[for=\"fecha-visita\"] -> input#fecha-visita[type=\"date\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><form action=\"/visita\" method=\"post\"><label for=\"entradas\">Entradas</label><input id=\"entradas\" name=\"entradas\" type=\"number\" min=\"1\" max=\"8\"><label for=\"fecha-visita\">Fecha de visita</label><input id=\"fecha-visita\" name=\"fecha\" type=\"date\"></form></body></html>",
            "mustContain": [
              "for=\"entradas\"",
              "type=\"number\"",
              "min=\"1\"",
              "max=\"8\"",
              "for=\"fecha-visita\"",
              "type=\"date\""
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
                  "selector": "body > form",
                  "minCount": 1,
                  "attr": {
                    "action": "/visita",
                    "method": "post"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "entradas"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Entradas"
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "entradas",
                    "name": "entradas",
                    "type": "number",
                    "min": "1",
                    "max": "8"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "fecha-visita"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Fecha de visita"
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "fecha-visita",
                    "name": "fecha",
                    "type": "date"
                  }
                }
              ]
            }
          },
          {
            "id": "html-u4-l2-ex2",
            "title": "Grupo excluyente de radio botones",
            "prompt": "Crea tres botones radio para elegir formato de archivo bajo name=\"formato\": PDF (id=\"fmt-pdf\", value=\"pdf\", preseleccionado con checked), CSV (id=\"fmt-csv\", value=\"csv\") y JSON (id=\"fmt-json\", value=\"json\"), cada uno con su <label for> exacto.",
            "hint": "Repite name=\"formato\" en los tres <input type=\"radio\">, cambiando únicamente id y value en cada uno.",
            "initialCode": "<form action=\"/exportar\" method=\"get\">\n  <p>Elige formato:</p>\n  <!-- Agrega los 3 radio botones y sus labels -->\n</form>",
            "expectedOutput": "DOM verificado: input[type=\"radio\"][name=\"formato\"]=3 | ids distintos (fmt-pdf[checked], fmt-csv, fmt-json) | labels=3",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><form action=\"/exportar\" method=\"get\"><p>Elige formato:</p><input id=\"fmt-pdf\" name=\"formato\" type=\"radio\" value=\"pdf\" checked><label for=\"fmt-pdf\">PDF</label><input id=\"fmt-csv\" name=\"formato\" type=\"radio\" value=\"csv\"><label for=\"fmt-csv\">CSV</label><input id=\"fmt-json\" name=\"formato\" type=\"radio\" value=\"json\"><label for=\"fmt-json\">JSON</label></form></body></html>",
            "mustContain": [
              "type=\"radio\"",
              "name=\"formato\"",
              "id=\"fmt-pdf\"",
              "value=\"pdf\"",
              "checked",
              "id=\"fmt-csv\"",
              "id=\"fmt-json\""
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
                  "selector": "body > form",
                  "minCount": 1,
                  "attr": {
                    "action": "/exportar",
                    "method": "get"
                  }
                },
                {
                  "selector": "form > p",
                  "minCount": 1,
                  "textIncludes": "Elige formato:"
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "fmt-pdf",
                    "name": "formato",
                    "type": "radio",
                    "value": "pdf",
                    "checked": ""
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "fmt-pdf"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "PDF"
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "fmt-csv",
                    "name": "formato",
                    "type": "radio",
                    "value": "csv"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "fmt-csv"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "CSV"
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "fmt-json",
                    "name": "formato",
                    "type": "radio",
                    "value": "json"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "fmt-json"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "JSON"
                }
              ]
            }
          },
          {
            "id": "html-u4-l2-ex3",
            "title": "Corregir radios desconectados e id duplicado",
            "prompt": "Este grupo de radios falla por partida doble: tiene name distintos (tema1 y tema2) e id repetido (id=\"opcion\"). Corrígelo haciendo que ambos compartan name=\"tema\", asignando id=\"tema-claro\" al primero y id=\"tema-oscuro\" al segundo, actualizando el for de ambos <label>.",
            "hint": "Cambia tema1 y tema2 por tema, y diferencia id y for en tema-claro y tema-oscuro.",
            "initialCode": "<form action=\"/preferencias\" method=\"post\">\n  <input id=\"opcion\" name=\"tema1\" type=\"radio\" value=\"claro\">\n  <label for=\"opcion\">Tema claro</label>\n\n  <input id=\"opcion\" name=\"tema2\" type=\"radio\" value=\"oscuro\">\n  <label for=\"opcion\">Tema oscuro</label>\n</form>",
            "expectedOutput": "DOM verificado: radio[name=\"tema\"]=2 | id=\"tema-claro\" + label[for=\"tema-claro\"] | id=\"tema-oscuro\" + label[for=\"tema-oscuro\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><form action=\"/preferencias\" method=\"post\"><input id=\"tema-claro\" name=\"tema\" type=\"radio\" value=\"claro\"><label for=\"tema-claro\">Tema claro</label><input id=\"tema-oscuro\" name=\"tema\" type=\"radio\" value=\"oscuro\"><label for=\"tema-oscuro\">Tema oscuro</label></form></body></html>",
            "mustContain": [
              "name=\"tema\"",
              "id=\"tema-claro\"",
              "for=\"tema-claro\"",
              "id=\"tema-oscuro\"",
              "for=\"tema-oscuro\""
            ],
            "mustNotContain": [
              "id=\"opcion\"",
              "name=\"tema1\"",
              "name=\"tema2\""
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
                  "selector": "body > form",
                  "minCount": 1,
                  "attr": {
                    "action": "/preferencias",
                    "method": "post"
                  }
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "tema-claro",
                    "name": "tema",
                    "type": "radio",
                    "value": "claro"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "tema-claro"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Tema claro"
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "tema-oscuro",
                    "name": "tema",
                    "type": "radio",
                    "value": "oscuro"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "tema-oscuro"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Tema oscuro"
                }
              ]
            }
          },
          {
            "id": "html-u4-l2-ex4",
            "title": "Panel de filtros con range, checkbox y autocomplete",
            "prompt": "Construye un <form action=\"/filtro\" method=\"get\"> con: texto id=\"ciudad\" (name=\"ciudad\", autocomplete=\"address-level2\"), deslizador id=\"distancia\" (name=\"distancia\", type=\"range\", min=\"5\", max=\"50\", step=\"5\"), casilla id=\"solo-abiertos\" (name=\"abiertos\", type=\"checkbox\", value=\"si\"), y botón <button type=\"submit\">Aplicar</button>, todos con su <label for> correspondiente.",
            "hint": "Asegúrate de que cada <input> tenga su <label for=\"...\"> haciendo referencia exacta a su id.",
            "initialCode": "<form action=\"/filtro\" method=\"get\">\n  <!-- Construye los tres controles etiquetados y el botón submit -->\n</form>",
            "expectedOutput": "DOM verificado: input#ciudad[autocomplete=\"address-level2\"] | input#distancia[type=\"range\"][min=\"5\"][max=\"50\"][step=\"5\"] | input#solo-abiertos[type=\"checkbox\"][value=\"si\"] | 3 labels | button[type=\"submit\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><form action=\"/filtro\" method=\"get\"><label for=\"ciudad\">Ciudad</label><input id=\"ciudad\" name=\"ciudad\" type=\"text\" autocomplete=\"address-level2\"><label for=\"distancia\">Distancia</label><input id=\"distancia\" name=\"distancia\" type=\"range\" min=\"5\" max=\"50\" step=\"5\"><label for=\"solo-abiertos\">Solo abiertos</label><input id=\"solo-abiertos\" name=\"abiertos\" type=\"checkbox\" value=\"si\"><button type=\"submit\">Aplicar</button></form></body></html>",
            "mustContain": [
              "autocomplete=\"address-level2\"",
              "type=\"range\"",
              "min=\"5\"",
              "max=\"50\"",
              "step=\"5\"",
              "type=\"checkbox\"",
              "value=\"si\"",
              "type=\"submit\""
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
                  "selector": "body > form",
                  "minCount": 1,
                  "attr": {
                    "action": "/filtro",
                    "method": "get"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "ciudad"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Ciudad"
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "ciudad",
                    "name": "ciudad",
                    "type": "text",
                    "autocomplete": "address-level2"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "distancia"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Distancia"
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "distancia",
                    "name": "distancia",
                    "type": "range",
                    "min": "5",
                    "max": "50",
                    "step": "5"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "solo-abiertos"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Solo abiertos"
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "solo-abiertos",
                    "name": "abiertos",
                    "type": "checkbox",
                    "value": "si"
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
                  "textIncludes": "Aplicar"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Selectores, áreas de texto y sugerencias",
      "type": "EXERCISE_GUIDED",
      "xpReward": 160,
      "content": {
        "context": "No todas las respuestas caben en un <input> de una línea: un comentario extenso necesita un área multilínea redimensionable (<textarea>), una selección cerrada de país o departamento requiere <select> agrupado por categorías (<optgroup>), y un campo donde el usuario puede elegir una sugerencia o escribir una propia se resuelve limpiamente con <datalist>.",
        "theory": "Además de <input>, HTML5 ofrece tres controles fundamentales de formulario: 1. <select>: menú desplegable de opciones cerradas. Cada alternativa es un <option value=\"...\">Texto visible</option>. Cuando la lista es larga, puedes agrupar opciones relacionadas dentro de <optgroup label=\"Nombre del grupo\">. Para exigir una elección consciente inicial, suele ponerse un primer <option value=\"\">Selecciona una opción</option>. 2. <textarea>: caja de texto multilínea. A diferencia de <input>, tiene etiqueta de apertura y cierre (<textarea id=\"...\" name=\"...\" rows=\"4\" cols=\"40\"></textarea>), y su valor por defecto va entre las etiquetas (no en un atributo value). 3. <datalist>: lista de sugerencias vinculada a un <input> mediante list=\"id-datalist\". Mientras <select> obliga a elegir únicamente una opción de la lista, <datalist> propone valores frecuentes dejando libertad para escribir otro texto distinto.",
        "comparison": "- Escribir <textarea value=\"Hola\" /> como etiqueta vacía: <textarea> ignora el atributo value y requiere cierre </textarea> explícito; el texto inicial va dentro. - Confundir <select> con <datalist>: usa <select> cuando el usuario solo puede elegir opciones válidas de tu catálogo; usa <input list=\"...\"> + <datalist> cuando ofreces sugerencias abiertas. - Omitir value en <option>: si omites value, se enviará el texto visible completo en lugar de un código corto limpio (por ejemplo value=\"es\" frente a \"España\").",
        "instructions": "Capturar listas cerradas mediante <select>, <optgroup> y <option>, textos largos multilínea con <textarea> y sugerencias autocompletables no restrictivas con <datalist>.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u4-l3-example-1",
            "title": "Selector con categorías y área de comentario",
            "explanation": "Formulario de soporte técnico con <select> agrupado en <optgroup> y <textarea> dimensionado.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Soporte Técnico</title>\n</head>\n<body>\n  <form action=\"/ticket\" method=\"post\">\n    <label for=\"categoria\">Área de consulta</label>\n    <select id=\"categoria\" name=\"categoria\">\n      <option value=\"\">Selecciona un tema</option>\n      <optgroup label=\"Cuenta\">\n        <option value=\"acceso\">Acceso y contraseña</option>\n        <option value=\"perfil\">Datos de perfil</option>\n      </optgroup>\n      <optgroup label=\"Plataforma\">\n        <option value=\"editor\">Editor de código</option>\n      </optgroup>\n    </select>\n\n    <label for=\"detalle\">Descripción</label>\n    <textarea id=\"detalle\" name=\"detalle\" rows=\"4\" cols=\"40\"></textarea>\n    <button type=\"submit\">Enviar consulta</button>\n  </form>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: select#categoria > optgroup=2 + option=4 | textarea#detalle[rows=\"4\"][cols=\"40\"] | 2 labels asociados",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u4-l3-example-2",
            "title": "Sugerencias abiertas con <datalist>",
            "explanation": "Campo de lenguaje favorito que sugiere opciones comunes mediante <datalist> permitiendo valores personalizados.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Encuesta Técnica</title>\n</head>\n<body>\n  <form action=\"/encuesta\" method=\"post\">\n    <label for=\"lenguaje-fav\">Lenguaje principal</label>\n    <input id=\"lenguaje-fav\" name=\"lenguaje\" type=\"text\" list=\"lista-lenguajes\">\n    <datalist id=\"lista-lenguajes\">\n      <option value=\"HTML\"></option>\n      <option value=\"Python\"></option>\n      <option value=\"Rust\"></option>\n    </datalist>\n    <button type=\"submit\">Guardar</button>\n  </form>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: input#lenguaje-fav[list=\"lista-lenguajes\"] | datalist#lista-lenguajes > option=3",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u4-l3-ex1",
            "title": "Desplegable de países con value cortos",
            "prompt": "Crea un <label for=\"pais\">País</label> y un <select id=\"pais\" name=\"pais\"> con cuatro <option>: vacío (value=\"\", texto Elige un país), value=\"es\" (España), value=\"mx\" (México) y value=\"co\" (Colombia).",
            "hint": "Cada alternativa se escribe como <option value=\"codigo\">Nombre</option> dentro de <select>.",
            "initialCode": "<form action=\"/perfil\" method=\"post\">\n  <!-- Agrega label y select con sus 4 option -->\n</form>",
            "expectedOutput": "DOM verificado: label[for=\"pais\"] -> select#pais[name=\"pais\"] > option=4 (values: \"\", \"es\", \"mx\", \"co\")",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><label for=\"pais\">País</label><select id=\"pais\" name=\"pais\"><option value=\"\">Elige un pais</option><option value=\"es\">España</option><option value=\"mx\">México</option><option value=\"co\">Colombia</option></select></body></html>",
            "mustContain": [
              "<label for=\"pais\">",
              "<select id=\"pais\" name=\"pais\">",
              "value=\"\"",
              "value=\"es\"",
              "value=\"mx\"",
              "value=\"co\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "label",
                  "minCount": 1,
                  "attr": {
                    "for": "pais"
                  }
                },
                {
                  "selector": "select",
                  "minCount": 1,
                  "attr": {
                    "id": "pais",
                    "name": "pais"
                  }
                },
                {
                  "selector": "option",
                  "minCount": 1,
                  "attr": {
                    "value": ""
                  }
                },
                {
                  "selector": "option",
                  "minCount": 1,
                  "attr": {
                    "value": "es"
                  }
                },
                {
                  "selector": "option",
                  "minCount": 1,
                  "attr": {
                    "value": "mx"
                  }
                },
                {
                  "selector": "option",
                  "minCount": 1,
                  "attr": {
                    "value": "co"
                  }
                }
              ]
            }
          },
          {
            "id": "html-u4-l3-ex2",
            "title": "Agrupar opciones con <optgroup>",
            "prompt": "Organiza el <select id=\"curso\" name=\"curso\"> agrupando HTML (value=\"html\") y CSS (value=\"css\") dentro de <optgroup label=\"Web\">, y Python (value=\"py\") y SQL (value=\"sql\") dentro de <optgroup label=\"Datos\">.",
            "hint": "Coloca los <option> directamente dentro de cada <optgroup label=\"...\">...</optgroup>.",
            "initialCode": "<label for=\"curso\">Curso de interés</label>\n<select id=\"curso\" name=\"curso\">\n  <!-- Agrega los dos optgroup aquí -->\n</select>",
            "expectedOutput": "DOM verificado: select#curso > optgroup[label=\"Web\"](2 option) + optgroup[label=\"Datos\"](2 option)",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><label for=\"curso\">Curso de interés</label><select id=\"curso\" name=\"curso\"><optgroup label=\"Web\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></optgroup><optgroup label=\"Datos\"><option value=\"py\">Python</option><option value=\"sql\">SQL</option></optgroup></select></body></html>",
            "mustContain": [
              "<optgroup label=\"Web\">",
              "<optgroup label=\"Datos\">",
              "value=\"html\"",
              "value=\"sql\""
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
                  "selector": "body > label",
                  "minCount": 1,
                  "attr": {
                    "for": "curso"
                  }
                },
                {
                  "selector": "body > label",
                  "minCount": 1,
                  "textIncludes": "Curso de interés"
                },
                {
                  "selector": "body > select",
                  "minCount": 1,
                  "attr": {
                    "id": "curso",
                    "name": "curso"
                  }
                },
                {
                  "selector": "select > optgroup",
                  "minCount": 1,
                  "attr": {
                    "label": "Web"
                  }
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "attr": {
                    "value": "html"
                  }
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "textIncludes": "HTML"
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "attr": {
                    "value": "css"
                  }
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "textIncludes": "CSS"
                },
                {
                  "selector": "select > optgroup",
                  "minCount": 1,
                  "attr": {
                    "label": "Datos"
                  }
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "attr": {
                    "value": "py"
                  }
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "textIncludes": "Python"
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "attr": {
                    "value": "sql"
                  }
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "textIncludes": "SQL"
                }
              ]
            }
          },
          {
            "id": "html-u4-l3-ex3",
            "title": "Corregir <textarea> autocerrado y conectar <datalist>",
            "prompt": "Repara este bloque: convierte <textarea ... value=\"Sin notas\" /> en <textarea id=\"notas\" name=\"notas\" rows=\"3\">Sin notas</textarea>, y corrige el atributo list del input navegador para que apunte al id=\"navegadores\" del <datalist>.",
            "hint": "<textarea> no puede autocerrarse con /> ni usar value=; pon Sin notas entre > y </textarea>.",
            "initialCode": "<form action=\"/reporte\" method=\"post\">\n  <label for=\"navegador\">Navegador</label>\n  <input id=\"navegador\" name=\"navegador\" type=\"text\" list=\"browser\">\n  <datalist id=\"navegadores\">\n    <option value=\"Firefox\"></option>\n    <option value=\"Chrome\"></option>\n  </datalist>\n\n  <label for=\"notas\">Observaciones</label>\n  <textarea id=\"notas\" name=\"notas\" rows=\"3\" value=\"Sin notas\" />\n</form>",
            "expectedOutput": "DOM verificado: input#navegador[list=\"navegadores\"] -> datalist#navegadores | textarea#notas=\"Sin notas\" (sin atributo value)",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><form action=\"/reporte\" method=\"post\"><label for=\"navegador\">Navegador</label><input id=\"navegador\" name=\"navegador\" type=\"text\" list=\"navegadores\"><datalist id=\"navegadores\"><option value=\"Firefox\"><option value=\"Chrome\"></datalist><label for=\"notas\">Observaciones</label><textarea id=\"notas\" name=\"notas\" rows=\"3\">Sin notas</textarea></form></body></html>",
            "mustContain": [
              "list=\"navegadores\"",
              "<textarea id=\"notas\" name=\"notas\" rows=\"3\">Sin notas</textarea>"
            ],
            "mustNotContain": [
              "value=\"Sin notas\"",
              "list=\"browser\""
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
                  "selector": "body > form",
                  "minCount": 1,
                  "attr": {
                    "action": "/reporte",
                    "method": "post"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "navegador"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Navegador"
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "navegador",
                    "name": "navegador",
                    "type": "text",
                    "list": "navegadores"
                  }
                },
                {
                  "selector": "form > datalist",
                  "minCount": 1,
                  "attr": {
                    "id": "navegadores"
                  }
                },
                {
                  "selector": "datalist > option",
                  "minCount": 1,
                  "attr": {
                    "value": "Firefox"
                  }
                },
                {
                  "selector": "datalist > option",
                  "minCount": 1,
                  "attr": {
                    "value": "Chrome"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "notas"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Observaciones"
                },
                {
                  "selector": "form > textarea",
                  "minCount": 1,
                  "attr": {
                    "id": "notas",
                    "name": "notas",
                    "rows": "3"
                  }
                }
              ]
            }
          },
          {
            "id": "html-u4-l3-ex4",
            "title": "Formulario editorial de reseña",
            "prompt": "Crea un <form action=\"/resena\" method=\"post\"> con: 1) <label for=\"tipo-obra\">Formato</label> y <select id=\"tipo-obra\" name=\"tipo\"> con <optgroup label=\"Impreso\"><option value=\"libro\">Libro</option></optgroup> y <optgroup label=\"Digital\"><option value=\"ebook\">Ebook</option></optgroup>; 2) <label for=\"editorial\">Editorial</label>, <input id=\"editorial\" name=\"editorial\" type=\"text\" list=\"editoriales\"> y <datalist id=\"editoriales\"> con Alianza y Anagrama; 3) <label for=\"comentario\">Reseña</label> y <textarea id=\"comentario\" name=\"comentario\" rows=\"5\"></textarea>; 4) <button type=\"submit\">Publicar</button>.",
            "hint": "Verifica que id de <datalist> sea editoriales, idéntico al atributo list del <input>.",
            "initialCode": "<form action=\"/resena\" method=\"post\">\n  <!-- Construye select, input+datalist, textarea y submit -->\n</form>",
            "expectedOutput": "DOM verificado: select#tipo-obra(2 optgroup) | input#editorial[list=\"editoriales\"] -> datalist#editoriales(2 option) | textarea#comentario[rows=\"5\"] | 3 labels | button[type=\"submit\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><form action=\"/resena\" method=\"post\"><label for=\"tipo-obra\">Formato</label><select id=\"tipo-obra\" name=\"tipo\"><optgroup label=\"Impreso\"><option value=\"libro\">Libro</option></optgroup><optgroup label=\"Digital\"><option value=\"ebook\">Ebook</option></optgroup></select><label for=\"editorial\">Editorial</label><input id=\"editorial\" name=\"editorial\" type=\"text\" list=\"editoriales\"><datalist id=\"editoriales\"><option value=\"Alianza\"><option value=\"Anagrama\"></datalist><label for=\"comentario\">Reseña</label><textarea id=\"comentario\" name=\"comentario\" rows=\"5\"></textarea><button type=\"submit\">Publicar</button></form></body></html>",
            "mustContain": [
              "<select id=\"tipo-obra\"",
              "<optgroup label=\"Impreso\">",
              "<optgroup label=\"Digital\">",
              "list=\"editoriales\"",
              "<datalist id=\"editoriales\">",
              "<textarea id=\"comentario\"",
              "type=\"submit\""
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
                  "selector": "body > form",
                  "minCount": 1,
                  "attr": {
                    "action": "/resena",
                    "method": "post"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "tipo-obra"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Formato"
                },
                {
                  "selector": "form > select",
                  "minCount": 1,
                  "attr": {
                    "id": "tipo-obra",
                    "name": "tipo"
                  }
                },
                {
                  "selector": "select > optgroup",
                  "minCount": 1,
                  "attr": {
                    "label": "Impreso"
                  }
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "attr": {
                    "value": "libro"
                  }
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "textIncludes": "Libro"
                },
                {
                  "selector": "select > optgroup",
                  "minCount": 1,
                  "attr": {
                    "label": "Digital"
                  }
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "attr": {
                    "value": "ebook"
                  }
                },
                {
                  "selector": "optgroup > option",
                  "minCount": 1,
                  "textIncludes": "Ebook"
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "editorial"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Editorial"
                },
                {
                  "selector": "form > input",
                  "minCount": 1,
                  "attr": {
                    "id": "editorial",
                    "name": "editorial",
                    "type": "text",
                    "list": "editoriales"
                  }
                },
                {
                  "selector": "form > datalist",
                  "minCount": 1,
                  "attr": {
                    "id": "editoriales"
                  }
                },
                {
                  "selector": "datalist > option",
                  "minCount": 1,
                  "attr": {
                    "value": "Alianza"
                  }
                },
                {
                  "selector": "datalist > option",
                  "minCount": 1,
                  "attr": {
                    "value": "Anagrama"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "attr": {
                    "for": "comentario"
                  }
                },
                {
                  "selector": "form > label",
                  "minCount": 1,
                  "textIncludes": "Reseña"
                },
                {
                  "selector": "form > textarea",
                  "minCount": 1,
                  "attr": {
                    "id": "comentario",
                    "name": "comentario",
                    "rows": "5"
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
                  "textIncludes": "Publicar"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Agrupación accesible y validación declarativa",
      "type": "EXERCISE_GUIDED",
      "xpReward": 180,
      "content": {
        "context": "Un grupo de opciones como \"Dirección de envío\" o \"Método de pago\" carece de contexto si un lector de pantalla solo lee \"Calle\" o \"Tarjeta\" sin anunciar a qué bloque pertenece. Además, validar campos obligatorios y formatos directamente en HTML previene envíos vacíos incluso antes de ejecutar lógica adicional.",
        "theory": "Para estructurar y validar formularios sin complejidad innecesaria, HTML5 ofrece dos pilares: 1. Agrupación con <fieldset> y <legend>: - <fieldset> agrupa controles que forman una unidad temática (datos personales, grupo de radio o checkbox). - <legend> debe ser el primer hijo directo de <fieldset> y actúa como título accesible de todo el grupo. Cuando un usuario entra al primer campo dentro del <fieldset>, el lector de pantalla anuncia la <legend> seguida de la <label> del campo. 2. Validación declarativa nativa: - required: impide enviar el formulario si el campo está vacío (o si no se eligió una opción en un radio o <select>). - minlength / maxlength: exigen longitud mínima o máxima de caracteres en entradas de texto o contraseñas. - min / max: validan límites numéricos o de fecha. - pattern=\"...\": evalúa una expresión regular contra el valor completo del campo (por ejemplo, pattern=\"[A-Z]{3}-[0-9]{4}\" para un código). Siempre acompaña pattern con una indicación visible de formato para el usuario. 3. Texto de ayuda asociado (aria-describedby): conecta un <input> con un <p id=\"ayuda-codigo\"> o <span> explicativo (aria-describedby=\"ayuda-codigo\"), haciendo que la tecnología de asistencia lea el formato requerido tras la etiqueta del campo.",
        "comparison": "- Usar un <h3> en lugar de <legend> dentro de <fieldset>: el <h3> no se vincula automáticamente como nombre accesible del grupo en las tecnologías de asistencia. - Usar pattern sin explicar el formato esperado: el navegador solo dirá que no coincide con el formato pedido, frustrando al usuario; usa un texto visible enlazado con aria-describedby (y opcionalmente title). - Poner required en cada <checkbox> de una lista de intereses: obliga a marcar todas las casillas en vez de al menos una.",
        "instructions": "Agrupar controles relacionados con <fieldset> y <legend>, aplicar reglas nativas de validación HTML5 (required, minlength, maxlength, min, max, pattern) y asociar textos de ayuda o formato mediante aria-describedby.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u4-l4-example-1",
            "title": "Grupo de radios en <fieldset> y código con pattern",
            "explanation": "Uso combinado de <fieldset>/<legend>, validación required, pattern y ayuda vinculada con aria-describedby.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Alta de Licencia</title>\n</head>\n<body>\n  <form action=\"/alta\" method=\"post\">\n    <fieldset>\n      <legend>Tipo de modalidad</legend>\n      <input id=\"mod-individual\" name=\"modalidad\" type=\"radio\" value=\"individual\" required>\n      <label for=\"mod-individual\">Individual</label>\n      <input id=\"mod-equipo\" name=\"modalidad\" type=\"radio\" value=\"equipo\">\n      <label for=\"mod-equipo\">Equipo</label>\n    </fieldset>\n\n    <div>\n      <label for=\"codigo-inv\">Código de invitación</label>\n      <input id=\"codigo-inv\" name=\"codigo\" type=\"text\" required pattern=\"[A-Z]{3}-[0-9]{3}\" aria-describedby=\"ayuda-codigo\">\n      <p id=\"ayuda-codigo\">Formato requerido: tres letras mayúsculas, guion y tres dígitos (ej. ABC-123).</p>\n    </div>\n    <button type=\"submit\">Activar</button>\n  </form>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: fieldset > legend:first-child=\"Tipo de modalidad\" | radio[required] | input#codigo-inv[required][pattern=\"[A-Z]{3}-[0-9]{3}\"][aria-describedby=\"ayuda-codigo\"] -> p#ayuda-codigo",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u4-l4-example-2",
            "title": "Validación de longitud y límites numéricos",
            "explanation": "Formulario con minlength, maxlength, min, max y ayuda accesible.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Configuración de Acceso</title>\n</head>\n<body>\n  <form action=\"/config\" method=\"post\">\n    <fieldset>\n      <legend>Credenciales y cupo</legend>\n      <label for=\"usuario-cfg\">Alias</label>\n      <input id=\"usuario-cfg\" name=\"alias\" type=\"text\" required minlength=\"4\" maxlength=\"16\" aria-describedby=\"ayuda-alias\">\n      <p id=\"ayuda-alias\">Entre 4 y 16 caracteres.</p>\n\n      <label for=\"sesiones-cfg\">Sesiones máximas</label>\n      <input id=\"sesiones-cfg\" name=\"sesiones\" type=\"number\" required min=\"1\" max=\"10\">\n    </fieldset>\n    <button type=\"submit\">Guardar cambios</button>\n  </form>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: fieldset > legend=\"Credenciales y cupo\" | input#usuario-cfg[required][minlength=\"4\"][maxlength=\"16\"][aria-describedby=\"ayuda-alias\"] | input#sesiones-cfg[min=\"1\"][max=\"10\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u4-l4-ex1",
            "title": "Envolver grupo en <fieldset> y <legend>",
            "prompt": "Reemplaza el <div> y el <p>Preferencias de contacto</p> por un <fieldset> cuya primera etiqueta sea <legend>Preferencias de contacto</legend>, manteniendo dentro las dos casillas de verificación y sus etiquetas.",
            "hint": "Cambia <div>...</div> por <fieldset>...</fieldset> y <p>...</p> por <legend>...</legend>.",
            "initialCode": "<form action=\"/contacto\" method=\"post\">\n  <div>\n    <p>Preferencias de contacto</p>\n    <input id=\"via-email\" name=\"via\" type=\"checkbox\" value=\"email\">\n    <label for=\"via-email\">Correo electrónico</label>\n    <input id=\"via-tel\" name=\"via\" type=\"checkbox\" value=\"telefono\">\n    <label for=\"via-tel\">Teléfono</label>\n  </div>\n</form>",
            "expectedOutput": "DOM verificado: form > fieldset > legend:first-child=\"Preferencias de contacto\" | input[type=\"checkbox\"]=2 | div=0",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><form action=\"/contacto\" method=\"post\"><fieldset><legend>Preferencias de contacto</legend><input id=\"via-email\" name=\"via\" type=\"checkbox\" value=\"email\"><label for=\"via-email\">Correo electr?nico</label><input id=\"via-tel\" name=\"via\" type=\"checkbox\" value=\"telefono\"><label for=\"via-tel\">Tel?fono</label></fieldset></form></body></html>",
            "mustContain": [
              "<fieldset>",
              "<legend>Preferencias de contacto</legend>",
              "</fieldset>"
            ],
            "mustNotContain": [
              "<div>",
              "<p>Preferencias de contacto</p>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "fieldset",
                  "minCount": 1
                },
                {
                  "selector": "legend",
                  "minCount": 1
                }
              ]
            }
          },
          {
            "id": "html-u4-l4-ex2",
            "title": "Reglas de longitud y patrón con aria-describedby",
            "prompt": "En el campo #nueva-clave, añade los atributos required, minlength=\"8\", maxlength=\"32\" y aria-describedby=\"regla-clave\" para conectarlo con el párrafo de ayuda ya existente.",
            "hint": "Agrega los cuatro atributos directamente dentro de la etiqueta <input id=\"nueva-clave\" ...>.",
            "initialCode": "<form action=\"/clave\" method=\"post\">\n  <label for=\"nueva-clave\">Nueva contraseña</label>\n  <input id=\"nueva-clave\" name=\"clave\" type=\"password\">\n  <p id=\"regla-clave\">Debe tener entre 8 y 32 caracteres.</p>\n  <button type=\"submit\">Cambiar</button>\n</form>",
            "expectedOutput": "DOM verificado: input#nueva-clave[required][minlength=\"8\"][maxlength=\"32\"][aria-describedby=\"regla-clave\"] -> p#regla-clave",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><label for=\"nueva-clave\">Nueva clave</label><input id=\"nueva-clave\" type=\"password\" required minlength=\"8\" maxlength=\"32\" aria-describedby=\"regla-clave\"><p id=\"regla-clave\">Usa entre 8 y 32 caracteres.</p></body></html>",
            "mustContain": [
              "required",
              "minlength=\"8\"",
              "maxlength=\"32\"",
              "aria-describedby=\"regla-clave\""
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
                  "selector": "body > label",
                  "minCount": 1,
                  "attr": {
                    "for": "nueva-clave"
                  }
                },
                {
                  "selector": "body > label",
                  "minCount": 1,
                  "textIncludes": "Nueva clave"
                },
                {
                  "selector": "body > input",
                  "minCount": 1,
                  "attr": {
                    "id": "nueva-clave",
                    "type": "password",
                    "required": "",
                    "minlength": "8",
                    "maxlength": "32",
                    "aria-describedby": "regla-clave"
                  }
                },
                {
                  "selector": "body > p",
                  "minCount": 1,
                  "attr": {
                    "id": "regla-clave"
                  }
                },
                {
                  "selector": "body > p",
                  "minCount": 1,
                  "textIncludes": "Usa entre 8 y 32 caracteres."
                }
              ]
            }
          },
          {
            "id": "html-u4-l4-ex3",
            "title": "Corregir legend mal ubicada y validar código postal",
            "prompt": "Mueve <legend>Dirección de envío</legend> al inicio dentro de <fieldset>, haz obligatorio el campo cp (required), corrige su expresión regular a pattern=\"[0-9]{5}\" (5 dígitos exactos) y enlázalo con <p id=\"ayuda-cp\"> mediante aria-describedby=\"ayuda-cp\".",
            "hint": "Sube <legend>Dirección de envío</legend> justo debajo de <fieldset> y actualiza los atributos de #cp.",
            "initialCode": "<form action=\"/envio\" method=\"post\">\n  <fieldset>\n    <label for=\"cp\">Código postal</label>\n    <input id=\"cp\" name=\"cp\" type=\"text\" pattern=\"[a-z]+\">\n    <p id=\"ayuda-cp\">Introduce 5 dígitos numéricos.</p>\n    <legend>Dirección de envío</legend>\n  </fieldset>\n  <button type=\"submit\">Continuar</button>\n</form>",
            "expectedOutput": "DOM verificado: fieldset > legend:first-child=\"Dirección de envío\" | input#cp[required][pattern=\"[0-9]{5}\"][aria-describedby=\"ayuda-cp\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!DOCTYPE html>\n<html><head><meta charset=\"UTF-8\"><title>Corregir legend mal ubicada y validar código postal</title></head><body></body></html>",
            "mustContain": [],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": []
            }
          },
          {
            "id": "html-u4-l4-ex4",
            "title": "Formulario de inscripción validado de extremo a extremo",
            "prompt": "Crea un <form action=\"/inscripcion\" method=\"post\"> con dos <fieldset>: el primero con <legend>Datos de participante</legend>, <label for=\"doc-id\">Identificador</label>, <input id=\"doc-id\" name=\"doc\" type=\"text\" required pattern=\"[A-Z]{2}[0-9]{4}\" aria-describedby=\"fmt-doc\"> y <p id=\"fmt-doc\">Dos letras mayúsculas y cuatro números (ej. AB1234).</p>; el segundo con <legend>Asistencia</legend>, <label for=\"edad-part\">Edad</label>, <input id=\"edad-part\" name=\"edad\" type=\"number\" required min=\"16\" max=\"99\">, más <button type=\"submit\">Enviar solicitud</button>.",
            "hint": "Recuerda incluir required en ambos <input> y verificar que cada <legend> sea el primer hijo de su <fieldset>.",
            "initialCode": "<form action=\"/inscripcion\" method=\"post\">\n  <!-- Construye los dos fieldset completos y el botón submit -->\n</form>",
            "expectedOutput": "DOM verificado: fieldset=2 (cada uno con legend:first-child) | input#doc-id[required][pattern=\"[A-Z]{2}[0-9]{4}\"][aria-describedby=\"fmt-doc\"] | input#edad-part[type=\"number\"][required][min=\"16\"][max=\"99\"] | button[type=\"submit\"]",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><form><fieldset><legend>Datos de participante</legend><label for=\"codigo\">Código</label><input id=\"codigo\" pattern=\"[A-Z]{2}[0-9]{4}\" aria-describedby=\"fmt-doc\"><p id=\"fmt-doc\">Dos letras y cuatro dígitos.</p><fieldset><legend>Asistencia</legend><input type=\"number\" min=\"16\" max=\"99\"></fieldset><input type=\"submit\" value=\"Enviar\"></fieldset></form></body></html>",
            "mustContain": [
              "<legend>Datos de participante</legend>",
              "pattern=\"[A-Z]{2}[0-9]{4}\"",
              "aria-describedby=\"fmt-doc\"",
              "<legend>Asistencia</legend>",
              "min=\"16\"",
              "max=\"99\"",
              "type=\"submit\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "legend",
                  "minCount": 1
                },
                {
                  "selector": "input",
                  "minCount": 1,
                  "attr": {
                    "pattern": "[A-Z]{2}[0-9]{4}"
                  }
                },
                {
                  "selector": "input",
                  "minCount": 1,
                  "attr": {
                    "aria-describedby": "fmt-doc"
                  }
                },
                {
                  "selector": "input",
                  "minCount": 1,
                  "attr": {
                    "min": "16"
                  }
                },
                {
                  "selector": "input",
                  "minCount": 1,
                  "attr": {
                    "max": "99"
                  }
                },
                {
                  "selector": "input",
                  "minCount": 1,
                  "attr": {
                    "type": "submit"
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
    "title": "Evaluación: Formularios modernos y validación nativa",
    "description": "Valida el dominio de formularios accesibles en HTML5: asociación label/id, atributo name, tipos de entrada (email, number, date, range, checkbox, radio), controles <select>/<textarea>/<datalist>, agrupación con <fieldset>/<legend>, validación declarativa y aria-describedby.",
    "passingScore": 70,
    "xpReward": 260,
    "theoryQuestions": [
      {
        "id": "html-u4-q1",
        "prompt": "¿Por qué no debes usar el atributo placeholder como sustituto de <label> en un campo de formulario?",
        "options": [
          "A: Porque placeholder impide enviar el formulario mediante POST.",
          "B: Porque placeholder desaparece al escribir y no sustituye a una etiqueta accesible persistente asociada con for/id.",
          "C: Porque <label> solo funciona cuando el campo es type=\"password\".",
          "D: Porque placeholder borra el atributo name del control."
        ],
        "correctIndex": 0,
        "explanation": "El placeholder se oculta en cuanto el usuario comienza a teclear y no provee un nombre accesible fiable ni amplía el área clicable como <label for>."
      },
      {
        "id": "html-u4-q2",
        "prompt": "Dentro de un <form>, ¿qué ocurre si colocas <button>Ayuda</button> sin especificar el atributo type?",
        "options": [
          "A: El navegador no renderiza el botón.",
          "B: Actúa automáticamente como type=\"reset\".",
          "C: Actúa por defecto como type=\"submit\" e intenta enviar el formulario al hacer clic.",
          "D: Se convierte en un enlace <a> hacia la página principal."
        ],
        "correctIndex": 0,
        "explanation": "El tipo predeterminado de <button> dentro de <form> es submit; cualquier botón que no deba enviar el formulario debe declarar type=\"button\"."
      },
      {
        "id": "html-u4-q3",
        "prompt": "Para lograr que tres opciones type=\"radio\" sean mutuamente excluyentes (solo una seleccionable a la vez) manteniendo etiquetas accesibles individuales, ¿cómo debes configurar name e id?",
        "options": [
          "A: Todos deben compartir el mismo name, pero cada uno debe tener un id único vinculado a su <label for>.",
          "B: Todos deben tener el mismo id y distinto name.",
          "C: Ninguno debe llevar name ni value.",
          "D: Deben declararse como type=\"checkbox\" con checked."
        ],
        "correctIndex": 0,
        "explanation": "El navegador agrupa los radio por igualdad de name, mientras que id debe ser único en todo el documento para que cada <label for> apunte a su radio exacto."
      },
      {
        "id": "html-u4-q4",
        "prompt": "¿Qué diferencia funcional existe entre usar <select> y usar <input list=\"...\"> con <datalist>?",
        "options": [
          "A: <select> solo permite fechas y <datalist> solo números.",
          "B: <datalist> reemplaza la etiqueta <form> completa.",
          "C: <select> restringe la elección a las opciones listadas, mientras que <datalist> ofrece sugerencias permitiendo al usuario escribir un valor propio.",
          "D: <select> no admite etiquetas <option>."
        ],
        "correctIndex": 0,
        "explanation": "<select> impone una lista cerrada de valores; <datalist> actúa como autocompletado flexible sobre un <input>."
      },
      {
        "id": "html-u4-q5",
        "prompt": "¿Dónde se escribe el contenido inicial de un elemento <textarea> en HTML5?",
        "options": [
          "A: En el atributo value=\"...\".",
          "B: Dentro de un <option> hijo.",
          "C: En el atributo pattern=\"...\".",
          "D: Entre las etiquetas <textarea>...</textarea>."
        ],
        "correctIndex": 0,
        "explanation": "<textarea> no utiliza el atributo value; cualquier texto inicial se coloca como nodo de texto entre su etiqueta de apertura y su etiqueta de cierre."
      },
      {
        "id": "html-u4-q6",
        "prompt": "¿Cuál es la función de <legend> dentro de <fieldset> y cómo se diferencia de aria-describedby?",
        "options": [
          "A: <legend> nombra todo el grupo de controles de <fieldset> (siendo su primer hijo), mientras aria-describedby enlaza un campo individual con una descripción o instrucción adicional.",
          "B: <legend> oculta los errores de required y aria-describedby reemplaza al atributo name.",
          "C: Ambos atributos se usan exclusivamente en tablas <table>.",
          "D: <legend> solo puede colocarse dentro de <head>."
        ],
        "correctIndex": 0,
        "explanation": "<legend> provee el título accesible del conjunto dentro de <fieldset>, mientras aria-describedby asocia un mensaje complementario (como reglas de formato) a un control concreto."
      }
    ],
    "practicalTasks": [
      {
        "id": "html-u4-p1",
        "title": "Acceso con validación y botón secundario seguro",
        "prompt": "Crea un <form action=\"/acceso\" method=\"post\"> con: <label for=\"usr-email\">Correo</label>, <input id=\"usr-email\" name=\"email\" type=\"email\" required autocomplete=\"email\">, <label for=\"usr-pass\">Clave</label>, <input id=\"usr-pass\" name=\"pass\" type=\"password\" required minlength=\"8\">, <button type=\"submit\">Acceder</button> y <button type=\"button\">Recuperar clave</button>.",
        "hint": "No olvides type=\"button\" en el botón Recuperar clave para que no dispare el envío.",
        "initialCode": "<!-- Construye el formulario de acceso aquí -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><body><form action=\"/acceso\" method=\"post\"><label for=\"usr-email\">Correo</label><input id=\"usr-email\" name=\"email\" type=\"email\" required autocomplete=\"email\"><label for=\"usr-pass\">Clave</label><input id=\"usr-pass\" name=\"pass\" type=\"password\" required minlength=\"8\"><button type=\"submit\">Acceder</button><button type=\"button\">Recuperar clave</button></form></body></html>",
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
              "selector": "body > form",
              "minCount": 1,
              "attr": {
                "action": "/acceso",
                "method": "post"
              }
            },
            {
              "selector": "form > label",
              "minCount": 1,
              "attr": {
                "for": "usr-email"
              }
            },
            {
              "selector": "form > label",
              "minCount": 1,
              "textIncludes": "Correo"
            },
            {
              "selector": "form > input",
              "minCount": 1,
              "attr": {
                "id": "usr-email",
                "name": "email",
                "type": "email",
                "required": "",
                "autocomplete": "email"
              }
            },
            {
              "selector": "form > label",
              "minCount": 1,
              "attr": {
                "for": "usr-pass"
              }
            },
            {
              "selector": "form > label",
              "minCount": 1,
              "textIncludes": "Clave"
            },
            {
              "selector": "form > input",
              "minCount": 1,
              "attr": {
                "id": "usr-pass",
                "name": "pass",
                "type": "password",
                "required": "",
                "minlength": "8"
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
              "textIncludes": "Acceder"
            },
            {
              "selector": "form > button",
              "minCount": 1,
              "attr": {
                "type": "button"
              }
            },
            {
              "selector": "form > button",
              "minCount": 1,
              "textIncludes": "Recuperar clave"
            }
          ]
        },
        "mustContain": [
          "type=\"email\"",
          "autocomplete=\"email\"",
          "type=\"password\"",
          "minlength=\"8\"",
          "type=\"submit\"",
          "type=\"button\""
        ],
        "mustNotContain": []
      },
      {
        "id": "html-u4-p2",
        "title": "Grupo de plan en <fieldset> y selector categorizado",
        "prompt": "Construye un <form action=\"/suscripcion\" method=\"post\"> que contenga: un <fieldset> con <legend>Frecuencia de pago</legend> y dos radios bajo name=\"ciclo\" (id=\"ciclo-mes\", value=\"mensual\", checked y id=\"ciclo-ano\", value=\"anual\", con sus <label for>); y debajo un <label for=\"moneda\">Moneda</label> con <select id=\"moneda\" name=\"moneda\" required> que incluya <optgroup label=\"Principales\"><option value=\"eur\">EUR</option><option value=\"usd\">USD</option></optgroup>.",
        "hint": "Mantén name=\"ciclo\" idéntico en ambos radios y id distintos (ciclo-mes y ciclo-ano).",
        "initialCode": "<form action=\"/suscripcion\" method=\"post\">\n  <!-- Agrega fieldset de radios y select categorizado -->\n</form>",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><body><form action=\"/suscripcion\" method=\"post\"><fieldset><legend>Frecuencia de pago</legend><input id=\"ciclo-mes\" name=\"ciclo\" type=\"radio\" value=\"mensual\" checked><label for=\"ciclo-mes\">Mensual</label><input id=\"ciclo-ano\" name=\"ciclo\" type=\"radio\" value=\"anual\"><label for=\"ciclo-ano\">Anual</label></fieldset><label for=\"moneda\">Moneda</label><select id=\"moneda\" name=\"moneda\" required><optgroup label=\"Principales\"><option value=\"eur\">EUR</option><option value=\"usd\">USD</option></optgroup></select></form></body></html>",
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
              "selector": "body > form",
              "minCount": 1,
              "attr": {
                "action": "/suscripcion",
                "method": "post"
              }
            },
            {
              "selector": "fieldset > legend",
              "minCount": 1,
              "textIncludes": "Frecuencia de pago"
            },
            {
              "selector": "fieldset > input",
              "minCount": 1,
              "attr": {
                "id": "ciclo-mes",
                "name": "ciclo",
                "type": "radio",
                "value": "mensual",
                "checked": ""
              }
            },
            {
              "selector": "fieldset > label",
              "minCount": 1,
              "attr": {
                "for": "ciclo-mes"
              }
            },
            {
              "selector": "fieldset > label",
              "minCount": 1,
              "textIncludes": "Mensual"
            },
            {
              "selector": "fieldset > input",
              "minCount": 1,
              "attr": {
                "id": "ciclo-ano",
                "name": "ciclo",
                "type": "radio",
                "value": "anual"
              }
            },
            {
              "selector": "fieldset > label",
              "minCount": 1,
              "attr": {
                "for": "ciclo-ano"
              }
            },
            {
              "selector": "fieldset > label",
              "minCount": 1,
              "textIncludes": "Anual"
            },
            {
              "selector": "form > label",
              "minCount": 1,
              "attr": {
                "for": "moneda"
              }
            },
            {
              "selector": "form > label",
              "minCount": 1,
              "textIncludes": "Moneda"
            },
            {
              "selector": "form > select",
              "minCount": 1,
              "attr": {
                "id": "moneda",
                "name": "moneda",
                "required": ""
              }
            },
            {
              "selector": "select > optgroup",
              "minCount": 1,
              "attr": {
                "label": "Principales"
              }
            },
            {
              "selector": "optgroup > option",
              "minCount": 1,
              "attr": {
                "value": "eur"
              }
            },
            {
              "selector": "optgroup > option",
              "minCount": 1,
              "textIncludes": "EUR"
            },
            {
              "selector": "optgroup > option",
              "minCount": 1,
              "attr": {
                "value": "usd"
              }
            },
            {
              "selector": "optgroup > option",
              "minCount": 1,
              "textIncludes": "USD"
            }
          ]
        },
        "mustContain": [
          "<fieldset>",
          "<legend>Frecuencia de pago</legend>",
          "name=\"ciclo\"",
          "<select id=\"moneda\" name=\"moneda\" required>",
          "<optgroup label=\"Principales\">"
        ],
        "mustNotContain": []
      },
      {
        "id": "html-u4-p3",
        "title": "Código de ticket con pattern, datalist y textarea",
        "prompt": "Crea un <form action=\"/soporte\" method=\"post\"> con: 1) <label for=\"ref-orden\">Referencia</label>, <input id=\"ref-orden\" name=\"referencia\" type=\"text\" required pattern=\"ORD-[0-9]{4}\" aria-describedby=\"ayuda-ref\"> y <p id=\"ayuda-ref\">Usa el formato ORD-0000.</p>; 2) <label for=\"modulo\">Módulo</label>, <input id=\"modulo\" name=\"modulo\" type=\"text\" list=\"modulos\"> con <datalist id=\"modulos\"><option value=\"Pagos\"></option><option value=\"Envíos\"></option></datalist>; 3) <label for=\"mensaje\">Detalle</label> y <textarea id=\"mensaje\" name=\"mensaje\" rows=\"4\" required></textarea>; 4) <button type=\"submit\">Enviar</button>.",
        "hint": "Cierra </textarea> inmediatamente tras <textarea ...> para dejar el área vacía inicialmente.",
        "initialCode": "<form action=\"/soporte\" method=\"post\">\n  <!-- Construye el formulario completo aquí -->\n</form>",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><body><form><label for=\"ref\">Referencia</label><input id=\"ref\" pattern=\"ORD-[0-9]{4}\" aria-describedby=\"ayuda-ref\"><p id=\"ayuda-ref\">Formato ORD seguido de cuatro dígitos.</p><label for=\"mod\">Módulo</label><input id=\"mod\" list=\"modulos\"><datalist id=\"modulos\"><option value=\"HTML\"></datalist><label for=\"mensaje\">Mensaje</label><textarea id=\"mensaje\" name=\"mensaje\" rows=\"4\" required></textarea></form></body></html>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "input",
              "minCount": 1,
              "attr": {
                "pattern": "ORD-[0-9]{4}"
              }
            },
            {
              "selector": "input",
              "minCount": 1,
              "attr": {
                "aria-describedby": "ayuda-ref"
              }
            },
            {
              "selector": "input",
              "minCount": 1,
              "attr": {
                "list": "modulos"
              }
            },
            {
              "selector": "datalist",
              "minCount": 1,
              "attr": {
                "id": "modulos"
              }
            },
            {
              "selector": "textarea",
              "minCount": 1,
              "attr": {
                "id": "mensaje",
                "name": "mensaje",
                "rows": "4"
              }
            }
          ]
        },
        "mustContain": [
          "pattern=\"ORD-[0-9]{4}\"",
          "aria-describedby=\"ayuda-ref\"",
          "list=\"modulos\"",
          "<datalist id=\"modulos\">",
          "<textarea id=\"mensaje\" name=\"mensaje\" rows=\"4\" required></textarea>"
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
