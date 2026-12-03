import type { SectionSeed } from '../types';

export const unit3 = {
  "concept": {
    "slug": "tablas-y-datos",
    "title": "Tablas de datos accesibles",
    "description": "Valida el dominio de tablas semánticas en HTML5: caption, th/td, regiones thead/tbody/tfoot, alcance scope, combinación de celdas (colspan/rowspan), asociación headers y contenedores desplazables accesibles.",
    "orderIndex": 3
  },
  "lessons": [
    {
      "title": "Anatomía básica de una tabla",
      "type": "EXERCISE_GUIDED",
      "xpReward": 140,
      "content": {
        "context": "Horarios de transporte, comparativas de planes, inventarios y calificaciones comparten una estructura bidimensional (filas por columnas). Si se simulan con <div> o listas sueltas, una persona usuaria de teclado o lector de pantalla pierde la relación entre cada dato y su columna correspondiente.",
        "theory": "Una tabla HTML representa información organizada en dos dimensiones (registros en filas y atributos en columnas). Su anatomía mínima se compone de cuatro elementos esenciales: 1. <table>: contenedor raíz de la tabla. 2. <caption>: título o leyenda de la tabla. Debe colocarse como primer hijo directo de <table>; permite identificar de qué trata la tabla antes de recorrer sus celdas. 3. <tr> (table row): representa una fila horizontal. 4. <th> (table header) y <td> (table data): definen las celdas de la fila. <th> marca una celda de encabezado (describe la columna o la fila), mientras <td> contiene el dato ordinario. Históricamente se usaron tablas para maquetar columnas de una página completa; en HTML5 moderno eso es un antipatrón grave: las tablas solo se usan para datos tabulares, nunca para diseño visual.",
        "comparison": "- Usar <td><strong>Nombre</strong></td> en lugar de <th>Nombre</th>: aunque se vea en negrita, los lectores de pantalla no anuncian esa celda como encabezado de columna. - Colocar <caption> fuera de <table> o usar un <h3> suelto como único título: <caption> vincula programáticamente la descripción con la tabla. - Emplear <table> para alinear un menú o una galería de tarjetas: rompe la navegación móvil y confunde a las tecnologías de asistencia.",
        "instructions": "Construir tablas de datos tabulares reales con <table>, título descriptivo <caption>, filas <tr>, encabezados de celda <th> y datos <td>, diferenciando cuándo usar una tabla y cuándo evitarla para maquetación visual.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u3-l1-example-1",
            "title": "Tabla de inventario con <caption> y <th>",
            "explanation": "Tabla simple de tres columnas con título vinculado, fila de encabezados <th> y dos filas de datos <td>.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Inventario de Sala</title>\n</head>\n<body>\n  <table>\n    <caption>Equipamiento disponible en aula 2</caption>\n    <tr>\n      <th>Equipo</th>\n      <th>Cantidad</th>\n      <th>Estado</th>\n    </tr>\n    <tr>\n      <td>Proyector</td>\n      <td>2</td>\n      <td>Operativo</td>\n    </tr>\n    <tr>\n      <td>Pizarra digital</td>\n      <td>1</td>\n      <td>Revisión</td>\n    </tr>\n  </table>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: table=1 | table > caption:first-child=\"Equipamiento disponible en aula 2\" | tr=3 | th=3 | td=6",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u3-l1-example-2",
            "title": "Tabla de horarios de atención",
            "explanation": "Comparativa directa entre días y franjas horarias con encabezados semánticos reales.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Horarios de Atención</title>\n</head>\n<body>\n  <table>\n    <caption>Horario de ventanilla</caption>\n    <tr>\n      <th>Día</th>\n      <th>Apertura</th>\n      <th>Cierre</th>\n    </tr>\n    <tr>\n      <td>Lunes a viernes</td>\n      <td>08:30</td>\n      <td>17:30</td>\n    </tr>\n    <tr>\n      <td>Sábado</td>\n      <td>09:00</td>\n      <td>13:00</td>\n    </tr>\n  </table>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: table > caption=\"Horario de ventanilla\" | tr[0] > th=3 | tr[1] > td=3 | tr[2] > td=3",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u3-l1-ex1",
            "title": "Tabla mínima de precios",
            "prompt": "Crea una tabla con <caption>Planes mensuales</caption>, una primera fila con los encabezados <th>Plan</th> y <th>Precio</th>, y una segunda fila de datos con <td>Básico</td> y <td>9 EUR</td>.",
            "hint": "Coloca <caption> primero dentro de <table>, seguido de dos <tr>.",
            "initialCode": "<table>\n  <!-- Agrega caption y dos filas aquí -->\n</table>",
            "expectedOutput": "DOM verificado: table > caption=\"Planes mensuales\" | tr=2 | th=2 (\"Plan\", \"Precio\") | td=2 (\"Básico\", \"9 EUR\")",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<table>\n  <caption>Planes mensuales</caption>\n  <tr><th>Plan</th><th>Precio</th></tr>\n  <tr><td>Básico</td><td>9 EUR</td></tr>\n</table>",
            "mustContain": [
              "<caption>Planes mensuales</caption>",
              "<th>Plan</th>",
              "<th>Precio</th>",
              "<td>Básico</td>",
              "<td>9 EUR</td>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "table > caption:first-child",
                  "minCount": 1,
                  "textIncludes": "Planes mensuales"
                },
                {
                  "selector": "table th",
                  "minCount": 2
                },
                {
                  "selector": "table td",
                  "minCount": 2
                }
              ]
            }
          },
          {
            "id": "html-u3-l1-ex2",
            "title": "Reemplazar falsos encabezados en negrita",
            "prompt": "Corrige la primera fila de la tabla cambiando los <td><strong>...</strong></td> por <th>...</th> sin alterar los textos (Ruta, Duración), y convierte el <p>Rutas de senderismo</p> superior en <caption>Rutas de senderismo</caption> dentro de <table>.",
            "hint": "Mueve el texto del título a <caption> justo después de <table> y usa <th> en lugar de <td><strong>.",
            "initialCode": "<p>Rutas de senderismo</p>\n<table>\n  <tr>\n    <td><strong>Ruta</strong></td>\n    <td><strong>Duración</strong></td>\n  </tr>\n  <tr>\n    <td>Valle Verde</td>\n    <td>2 horas</td>\n  </tr>\n</table>",
            "expectedOutput": "DOM verificado: p=0 | table > caption:first-child=\"Rutas de senderismo\" | tr[0] > th=2 | strong=0",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<table>\n  <caption>Rutas de senderismo</caption>\n  <tr>\n    <th>Ruta</th>\n    <th>Duración</th>\n  </tr>\n  <tr>\n    <td>Valle Verde</td>\n    <td>2 horas</td>\n  </tr>\n</table>",
            "mustContain": [
              "<caption>Rutas de senderismo</caption>",
              "<th>Ruta</th>",
              "<th>Duración</th>"
            ],
            "mustNotContain": [
              "<strong>",
              "<p>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "table > caption:first-child",
                  "minCount": 1,
                  "textIncludes": "Rutas de senderismo"
                },
                {
                  "selector": "table th",
                  "minCount": 2
                },
                {
                  "selector": "strong",
                  "maxCount": 0
                },
                {
                  "selector": "p",
                  "maxCount": 0
                }
              ]
            }
          },
          {
            "id": "html-u3-l1-ex3",
            "title": "Corregir posición de <caption> y fila incompleta",
            "prompt": "Esta tabla tiene el <caption> al final y la última fila tiene solo 1 celda en lugar de 2. Mueve <caption>Consumo eléctrico</caption> al inicio de <table> y añade <td>140 kWh</td> en la tercera fila para completar las dos columnas.",
            "hint": "Sube <caption>Consumo eléctrico</caption> arriba del primer <tr> y agrega <td>140 kWh</td> debajo de <td>Febrero</td>.",
            "initialCode": "<table>\n  <tr>\n    <th>Mes</th>\n    <th>Consumo</th>\n  </tr>\n  <tr>\n    <td>Enero</td>\n    <td>155 kWh</td>\n  </tr>\n  <tr>\n    <td>Febrero</td>\n  </tr>\n  <caption>Consumo eléctrico</caption>\n</table>",
            "expectedOutput": "DOM verificado: table > caption:first-child=\"Consumo eléctrico\" | tr=3 | cada tr tiene exactamente 2 celdas",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<table>\n  <caption>Consumo eléctrico</caption>\n  <tr>\n    <th>Mes</th>\n    <th>Consumo</th>\n  </tr>\n  <tr>\n    <td>Enero</td>\n    <td>155 kWh</td>\n  </tr>\n  <tr>\n    <td>Febrero</td>\n    <td>140 kWh</td>\n  </tr>\n</table>",
            "mustContain": [
              "<caption>Consumo eléctrico</caption>",
              "<td>140 kWh</td>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "table > caption:first-child",
                  "minCount": 1,
                  "textIncludes": "Consumo eléctrico"
                },
                {
                  "selector": "table td",
                  "minCount": 4
                }
              ]
            }
          },
          {
            "id": "html-u3-l1-ex4",
            "title": "Registro completo de calificaciones",
            "prompt": "Dentro de <main>, crea <h1>Evaluación del Módulo</h1> y una tabla con <caption>Notas finales del grupo A</caption>, encabezados Estudiante, Práctica, Estado, y tres filas de datos: (Lucía, 9.2, Aprobada), (Mateo, 8.5, Aprobado) y (Sofía, 9.8, Aprobada).",
            "hint": "Asegúrate de que cada una de las 4 filas (<tr>) contenga exactamente 3 celdas (<th> en la primera, <td> en las tres siguientes).",
            "initialCode": "<main>\n  <h1>Evaluación del Módulo</h1>\n  <!-- Construye aquí la tabla completa -->\n</main>",
            "expectedOutput": "DOM verificado: main > h1=\"Evaluación del Módulo\" | main > table > caption | tr=4 | th=3 | td=9",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<main>\n  <h1>Evaluación del Módulo</h1>\n  <table>\n    <caption>Notas finales del grupo A</caption>\n    <tr><th>Estudiante</th><th>Práctica</th><th>Estado</th></tr>\n    <tr><td>Lucía</td><td>9.2</td><td>Aprobada</td></tr>\n    <tr><td>Mateo</td><td>8.5</td><td>Aprobado</td></tr>\n    <tr><td>Sofía</td><td>9.8</td><td>Aprobada</td></tr>\n  </table>\n</main>",
            "mustContain": [
              "<table>",
              "<caption>Notas finales del grupo A</caption>",
              "<th>Estudiante</th>",
              "<th>Práctica</th>",
              "<th>Estado</th>",
              "<td>Lucía</td>",
              "<td>9.8</td>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "main > h1",
                  "minCount": 1,
                  "textIncludes": "Evaluación del Módulo"
                },
                {
                  "selector": "main > table > caption:first-child",
                  "minCount": 1,
                  "textIncludes": "Notas finales del grupo A"
                },
                {
                  "selector": "table th",
                  "minCount": 3
                },
                {
                  "selector": "table td",
                  "minCount": 9
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Secciones estructurales y alcance",
      "type": "EXERCISE_GUIDED",
      "xpReward": 150,
      "content": {
        "context": "Cuando una tabla supera unas pocas filas o incluye totales al pie y encabezados tanto en la parte superior como en la primera columna (tablas de doble entrada), los lectores de pantalla necesitan saber si un <th> describe una columna o una fila para anunciar correctamente cada dato al navegar.",
        "theory": "HTML5 divide el cuerpo de una tabla en tres regiones semánticas que ayudan tanto a la accesibilidad como a la impresión o desplazamiento fijo de cabeceras: 1. <thead>: agrupa la fila o filas de encabezados superiores de la tabla. 2. <tbody>: agrupa las filas principales de datos (pueden existir varios <tbody> si la tabla tiene bloques lógicos diferenciados). 3. <tfoot>: agrupa las filas de resumen, totales o promedios al cierre de la tabla. Además, todo elemento <th> debe declarar explícitamente la dirección a la que aplica mediante el atributo scope: - scope=\"col\": el encabezado describe todas las celdas debajo de él en su columna. - scope=\"row\": el encabezado describe todas las celdas a su lado en su fila (muy común en la primera columna cuando cada fila representa una entidad con nombre propio, como un producto o mes).",
        "comparison": "- Usar <td> en la primera columna cuando esa celda identifica toda la fila: si la fila trata sobre \"Sucursal Norte\", esa celda debe ser <th scope=\"row\">Sucursal Norte</th>. - Olvidar scope en tablas de doble entrada: sin scope=\"col\" y scope=\"row\", las tecnologías de asistencia pueden dudar si la intersección pertenece a fila o columna. - Poner el <tfoot> antes de <tbody> por costumbre antigua: en HTML5 moderno el orden recomendado y claro es <caption> → <thead> → <tbody> → <tfoot>.",
        "instructions": "Organizar tablas por grupos lógicos mediante <thead>, <tbody> y <tfoot>, y asociar explícitamente cada encabezado con su eje mediante scope=\"col\" y scope=\"row\".",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u3-l2-example-1",
            "title": "Tabla financiera con thead, tbody, tfoot y scope",
            "explanation": "Reporte trimestral con encabezados de columna, filas identificadas con scope=\"row\" y fila de totales en <tfoot>.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Balance Trimestral</title>\n</head>\n<body>\n  <table>\n    <caption>Gastos operativos del primer trimestre</caption>\n    <thead>\n      <tr>\n        <th scope=\"col\">Categoría</th>\n        <th scope=\"col\">Enero</th>\n        <th scope=\"col\">Febrero</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <th scope=\"row\">Infraestructura</th>\n        <td>400 EUR</td>\n        <td>420 EUR</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">Licencias</th>\n        <td>150 EUR</td>\n        <td>150 EUR</td>\n      </tr>\n    </tbody>\n    <tfoot>\n      <tr>\n        <th scope=\"row\">Total</th>\n        <td>550 EUR</td>\n        <td>570 EUR</td>\n      </tr>\n    </tfoot>\n  </table>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: thead=1 (3 th[scope=\"col\"]) | tbody=1 (2 tr con th[scope=\"row\"]) | tfoot=1 (1 tr con th[scope=\"row\"])",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u3-l2-example-2",
            "title": "Matriz de horarios con doble eje",
            "explanation": "Tabla de disponibilidad con franjas horarias como th[scope=\"row\"] y días como th[scope=\"col\"].",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Disponibilidad de Laboratorio</title>\n</head>\n<body>\n  <table>\n    <caption>Turnos de laboratorio</caption>\n    <thead>\n      <tr>\n        <th scope=\"col\">Turno</th>\n        <th scope=\"col\">Lunes</th>\n        <th scope=\"col\">Miércoles</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <th scope=\"row\">Mañana</th>\n        <td>Libre</td>\n        <td>Reservado</td>\n      </tr>\n      <tr>\n        <th scope=\"row\">Tarde</th>\n        <td>Reservado</td>\n        <td>Libre</td>\n      </tr>\n    </tbody>\n  </table>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: thead > tr > th[scope=\"col\"]=3 | tbody > tr[0..1] > th[scope=\"row\"]=2",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u3-l2-ex1",
            "title": "Añadir <thead>, <tbody> y scope=\"col\"",
            "prompt": "Envuelve la fila de encabezados dentro de <thead>, añade scope=\"col\" a sus dos <th>, y envuelve las filas de datos dentro de <tbody>.",
            "hint": "Agrega scope=\"col\" en ambos <th> dentro de <thead>, y coloca la fila de datos dentro de <tbody>.",
            "initialCode": "<table>\n  <caption>Catálogo de libros</caption>\n  <tr>\n    <th>Título</th>\n    <th>Páginas</th>\n  </tr>\n  <tr>\n    <td>Semántica Web</td>\n    <td>210</td>\n  </tr>\n</table>",
            "expectedOutput": "DOM verificado: table > caption | thead > tr > th[scope=\"col\"]=2 | tbody > tr > td=2",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<table>\n  <caption>Catálogo de libros</caption>\n  <thead>\n    <tr>\n      <th scope=\"col\">Título</th>\n      <th scope=\"col\">Páginas</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Semántica Web</td>\n      <td>210</td>\n    </tr>\n  </tbody>\n</table>",
            "mustContain": [
              "<thead>",
              "</thead>",
              "<tbody>",
              "</tbody>",
              "scope=\"col\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "table > caption:first-child",
                  "minCount": 1,
                  "textIncludes": "Catálogo de libros"
                },
                {
                  "selector": "thead th[scope=\"col\"]",
                  "minCount": 2
                },
                {
                  "selector": "tbody td",
                  "minCount": 2
                }
              ]
            }
          },
          {
            "id": "html-u3-l2-ex2",
            "title": "Identificar encabezados de fila con scope=\"row\"",
            "prompt": "En el siguiente <tbody>, convierte las celdas de nombres de ciudad (Madrid y Sevilla) en <th scope=\"row\"> y agrega scope=\"col\" a los tres <th> del <thead>.",
            "hint": "Cambia solo la primera celda de cada fila en <tbody> por <th scope=\"row\">...</th>.",
            "initialCode": "<table>\n  <caption>Temperaturas medias</caption>\n  <thead>\n    <tr>\n      <th>Ciudad</th>\n      <th>Primavera</th>\n      <th>Otoño</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Madrid</td>\n      <td>18 °C</td>\n      <td>16 °C</td>\n    </tr>\n    <tr>\n      <td>Sevilla</td>\n      <td>23 °C</td>\n      <td>21 °C</td>\n    </tr>\n  </tbody>\n</table>",
            "expectedOutput": "DOM verificado: thead th[scope=\"col\"]=3 | tbody th[scope=\"row\"]=2 (\"Madrid\", \"Sevilla\") | tbody td=4",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><table><caption>Temperaturas medias</caption><thead><tr><th scope=\"col\">Ciudad</th><th scope=\"col\">Primavera</th><th scope=\"col\">Otoño</th></tr></thead><tbody><tr><th scope=\"row\">Madrid</th><td>18 °C</td><td>16 °C</td></tr><tr><th scope=\"row\">Sevilla</th><td>23 °C</td><td>21 °C</td></tr></tbody></table></body></html>",
            "mustContain": [
              "<th scope=\"row\">Madrid</th>",
              "<th scope=\"row\">Sevilla</th>",
              "scope=\"col\""
            ],
            "mustNotContain": [
              "<td>Madrid</td>",
              "<td>Sevilla</td>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "tbody th[scope=\"row\"]",
                  "minCount": 2
                },
                {
                  "selector": "thead th[scope=\"col\"]",
                  "minCount": 3
                }
              ]
            }
          },
          {
            "id": "html-u3-l2-ex3",
            "title": "Ordenar secciones y mover totales a <tfoot>",
            "prompt": "La fila Total unidades quedó dentro de <tbody> usando <td> en su primera celda. Muévela a una sección <tfoot> después de </tbody> y cambia <td>Total unidades</td> a <th scope=\"row\">Total unidades</th>.",
            "hint": "Cierra </tbody> después de la fila Sur y abre <tfoot> para envolver la fila del total.",
            "initialCode": "<table>\n  <caption>Envíos semanales</caption>\n  <thead>\n    <tr>\n      <th scope=\"col\">Almacén</th>\n      <th scope=\"col\">Paquetes</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope=\"row\">Norte</th>\n      <td>120</td>\n    </tr>\n    <tr>\n      <th scope=\"row\">Sur</th>\n      <td>85</td>\n    </tr>\n    <tr>\n      <td>Total unidades</td>\n      <td>205</td>\n    </tr>\n  </tbody>\n</table>",
            "expectedOutput": "DOM verificado: tbody tr=2 | tfoot=1 | tfoot > tr > th[scope=\"row\"]=\"Total unidades\" + td=\"205\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<table>\n  <caption>Envíos semanales</caption>\n  <thead>\n    <tr>\n      <th scope=\"col\">Almacén</th>\n      <th scope=\"col\">Paquetes</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope=\"row\">Norte</th>\n      <td>120</td>\n    </tr>\n    <tr>\n      <th scope=\"row\">Sur</th>\n      <td>85</td>\n    </tr>\n  </tbody>\n  <tfoot>\n    <tr>\n      <th scope=\"row\">Total unidades</th>\n      <td>205</td>\n    </tr>\n  </tfoot>\n</table>",
            "mustContain": [
              "<tfoot>",
              "<th scope=\"row\">Total unidades</th>",
              "<td>205</td>",
              "</tfoot>"
            ],
            "mustNotContain": [
              "<td>Total unidades</td>"
            ],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "tbody > tr",
                  "minCount": 2,
                  "maxCount": 2
                },
                {
                  "selector": "tfoot > tr > th[scope=\"row\"]",
                  "minCount": 1,
                  "textIncludes": "Total unidades"
                },
                {
                  "selector": "tfoot > tr > td",
                  "minCount": 1,
                  "textIncludes": "205"
                }
              ]
            }
          },
          {
            "id": "html-u3-l2-ex4",
            "title": "Tabla comparativa completa con tres regiones",
            "prompt": "Crea una tabla con <caption>Resumen de inscripciones</caption>, <thead> con Taller, Cupo, Inscritos (scope=\"col\"), <tbody> con dos filas (Accesibilidad, 30, 28 y HTML Semántico, 25, 25, usando scope=\"row\" en el nombre de cada taller) y <tfoot> con Total, 55, 53 (scope=\"row\" en Total).",
            "hint": "Respeta el orden <caption> → <thead> → <tbody> → <tfoot> y recuerda usar <th scope=\"row\"> en la primera celda de cada fila de <tbody> y <tfoot>.",
            "initialCode": "<table>\n  <!-- Construye caption, thead, tbody y tfoot -->\n</table>",
            "expectedOutput": "DOM verificado: caption=1 | thead(3 th[scope=\"col\"]) | tbody(2 tr con th[scope=\"row\"]) | tfoot(1 tr con th[scope=\"row\"]=\"Total\")",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><table><caption>Resumen de inscripciones</caption><thead><tr><th scope=\"col\">Taller</th><th scope=\"col\">Cupo</th><th scope=\"col\">Inscritos</th></tr></thead><tbody><tr><th scope=\"row\">Accesibilidad</th><td>30</td><td>28</td></tr><tr><th scope=\"row\">HTML Semántico</th><td>25</td><td>25</td></tr></tbody><tfoot><tr><th scope=\"row\">Total</th><td>55</td><td>53</td></tr></tfoot></table></body></html>",
            "mustContain": [
              "<caption>Resumen de inscripciones</caption>",
              "<thead>",
              "<tbody>",
              "<tfoot>",
              "scope=\"col\"",
              "scope=\"row\"",
              "<th scope=\"row\">Total</th>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "caption",
                  "minCount": 1
                },
                {
                  "selector": "thead",
                  "minCount": 1
                },
                {
                  "selector": "tbody",
                  "minCount": 1
                },
                {
                  "selector": "tfoot",
                  "minCount": 1
                },
                {
                  "selector": "thead th[scope=\"col\"]",
                  "minCount": 3
                },
                {
                  "selector": "th[scope=\"row\"]",
                  "minCount": 3
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Celdas combinadas y tablas complejas",
      "type": "EXERCISE_GUIDED",
      "xpReward": 160,
      "content": {
        "context": "Los horarios académicos, matrices comparativas con subcategorías o presupuestos divididos por trimestre suelen agrupar varias columnas bajo un encabezado superior. Si combinas celdas sin ajustar el resto de columnas o sin indicar el grupo con headers o colgroup, la tabla se desalinea visualmente y confunde a cualquier lector de pantalla.",
        "theory": "Cuando una celda abarca varias columnas o filas se utilizan dos atributos enteros: - colspan=\"N\": la celda ocupa N columnas hacia la derecha; en esa fila habrá menos elementos <th>/<td> para que la suma total de columnas coincida. - rowspan=\"N\": la celda se extiende N filas hacia abajo; las N - 1 filas siguientes omitirán esa celda en su conteo horizontal. En tablas con dos niveles de encabezados (por ejemplo, un título que agrupa 2 subcolumnas con colspan=\"2\"), existen dos mecanismos claros de accesibilidad: 1. scope=\"colgroup\" (o scope=\"rowgroup\") acompañado idealmente de <colgroup span=\"2\"> o sobre el <th> combinado que encabeza el grupo. 2. Atributos id y headers: cada <th> recibe un id único (ej. id=\"q1\", id=\"ventas\") y cada celda <td> enumera los identificadores que la describen en headers=\"q1 ventas\". Es el método más preciso cuando la tabla es irregular. Además, para evitar que una tabla ancha rompa el ancho de pantallas pequeñas, se envuelve en un contenedor con desplazamiento horizontal accesible mediante role=\"region\", aria-labelledby (apuntando al id del <caption> o encabezado) y tabindex=\"0\" para permitir desplazamiento por teclado.",
        "comparison": "- Olvidar restar celdas en las filas afectadas por rowspan: genera celdas sobrantes que sobresalen por el borde derecho de la tabla. - Usar colspan sin mantener el mismo total lógico de columnas por fila: rompe la alineación vertical de datos. - Envolver una tabla ancha en un <div> con scroll sin tabindex=\"0\" ni etiqueta: las personas que solo navegan con teclado no pueden hacer foco para desplazarse lateralmente.",
        "instructions": "Combinar celdas horizontal y verticalmente mediante colspan y rowspan, aplicar scope=\"colgroup\" / scope=\"rowgroup\" o asociación explícita con headers/id en tablas multinivel, y envolver tablas anchas en un contenedor accesible con desplazamiento horizontal.",
        "initialCode": "<!-- Escribe tu HTML aquí -->",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>",
        "examples": [
          {
            "id": "html-u3-l3-example-1",
            "title": "Encabezados multinivel con colspan y headers",
            "explanation": "Tabla comparativa de ventas por semestre usando colspan=\"2\" y vinculación explícita id/headers.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Ventas por Región</title>\n</head>\n<body>\n  <table>\n    <caption>Resultados semestrales</caption>\n    <thead>\n      <tr>\n        <th id=\"reg\" rowspan=\"2\" scope=\"col\">Región</th>\n        <th id=\"s1\" colspan=\"2\" scope=\"colgroup\">Primer semestre</th>\n      </tr>\n      <tr>\n        <th id=\"t1\" headers=\"s1\" scope=\"col\">T1</th>\n        <th id=\"t2\" headers=\"s1\" scope=\"col\">T2</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <th id=\"norte\" scope=\"row\">Norte</th>\n        <td headers=\"norte s1 t1\">120</td>\n        <td headers=\"norte s1 t2\">145</td>\n      </tr>\n    </tbody>\n  </table>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: th#reg[rowspan=\"2\"] | th#s1[colspan=\"2\"][scope=\"colgroup\"] | td[0][headers=\"norte s1 t1\"] | td[1][headers=\"norte s1 t2\"]",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          },
          {
            "id": "html-u3-l3-example-2",
            "title": "Tabla con rowspan y contenedor accesible para scroll",
            "explanation": "Agenda semanal envuelta en región enfocable con tabindex=\"0\" y celdas combinadas verticalmente.",
            "code": "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Horario de Talleres</title>\n</head>\n<body>\n  <div role=\"region\" aria-labelledby=\"titulo-horario\" tabindex=\"0\">\n    <table>\n      <caption id=\"titulo-horario\">Agenda de talleres técnicos</caption>\n      <thead>\n        <tr>\n          <th scope=\"col\">Día</th>\n          <th scope=\"col\">Hora</th>\n          <th scope=\"col\">Sesión</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr>\n          <th scope=\"row\" rowspan=\"2\">Martes</th>\n          <td>10:00</td>\n          <td>HTML5 Semántico</td>\n        </tr>\n        <tr>\n          <td>12:00</td>\n          <td>Tablas Accesibles</td>\n        </tr>\n      </tbody>\n    </table>\n  </div>\n</body>\n</html>",
            "expectedOutput": "DOM verificado: div[role=\"region\"][aria-labelledby=\"titulo-horario\"][tabindex=\"0\"] > table > caption#titulo-horario | th[rowspan=\"2\"]=\"Martes\" | tr[1] de tbody tiene exactamente 2 td",
            "previewHtml": "<!doctype html><html lang=\"es\"><body><main><h1>Vista previa</h1><p>Ejemplo HTML</p></main></body></html>"
          }
        ],
        "exercises": [
          {
            "id": "html-u3-l3-ex1",
            "title": "Celda resumen con colspan",
            "prompt": "Completa el <tfoot> de esta tabla de 3 columnas añadiendo una fila <tr> con <th scope=\"row\" colspan=\"2\">Total general</th> y <td>340 EUR</td>.",
            "hint": "Dentro de <tfoot><tr>, coloca el <th> con colspan=\"2\" seguido de un único <td>.",
            "initialCode": "<table>\n  <caption>Gastos de viaje</caption>\n  <thead>\n    <tr>\n      <th scope=\"col\">Concepto</th>\n      <th scope=\"col\">Ciudad</th>\n      <th scope=\"col\">Importe</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope=\"row\">Tren</th>\n      <td>Valencia</td>\n      <td>120 EUR</td>\n    </tr>\n    <tr>\n      <th scope=\"row\">Hotel</th>\n      <td>Valencia</td>\n      <td>220 EUR</td>\n    </tr>\n  </tbody>\n  <tfoot>\n    <!-- Añade la fila con colspan=\"2\" aquí -->\n  </tfoot>\n</table>",
            "expectedOutput": "DOM verificado: tfoot > tr > th[scope=\"row\"][colspan=\"2\"]=\"Total general\" + td=\"340 EUR\" (suma lógica = 3 columnas)",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<table>\n  <caption>Gastos de viaje</caption>\n  <thead>\n    <tr>\n      <th scope=\"col\">Concepto</th>\n      <th scope=\"col\">Ciudad</th>\n      <th scope=\"col\">Importe</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope=\"row\">Tren</th>\n      <td>Valencia</td>\n      <td>120 EUR</td>\n    </tr>\n    <tr>\n      <th scope=\"row\">Hotel</th>\n      <td>Valencia</td>\n      <td>220 EUR</td>\n    </tr>\n  </tbody>\n  <tfoot>\n    <tr>\n      <th scope=\"row\" colspan=\"2\">Total general</th>\n      <td>340 EUR</td>\n    </tr>\n  </tfoot>\n</table>",
            "mustContain": [
              "<tfoot>",
              "colspan=\"2\"",
              "Total general",
              "<td>340 EUR</td>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "tfoot > tr > th[scope=\"row\"][colspan=\"2\"]",
                  "minCount": 1,
                  "textIncludes": "Total general"
                },
                {
                  "selector": "tfoot > tr > td",
                  "minCount": 1,
                  "textIncludes": "340 EUR"
                }
              ]
            }
          },
          {
            "id": "html-u3-l3-ex2",
            "title": "Agrupación vertical con rowspan",
            "prompt": "En esta tabla de turnos, la categoría Soporte cubre tanto las 09:00 como las 14:00. Cambia el <th> de Soporte para usar rowspan=\"2\" y elimina la celda duplicada de la segunda fila de tbody para que ambas filas alineen exactamente 3 columnas lógicas.",
            "hint": "Agrega rowspan=\"2\" al primer <th scope=\"row\">Soporte</th> y borra <th scope=\"row\">Soporte</th> de la segunda fila.",
            "initialCode": "<table>\n  <caption>Guardias de equipo</caption>\n  <thead>\n    <tr>\n      <th scope=\"col\">Área</th>\n      <th scope=\"col\">Inicio</th>\n      <th scope=\"col\">Responsable</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope=\"row\">Soporte</th>\n      <td>09:00</td>\n      <td>Elena</td>\n    </tr>\n    <tr>\n      <th scope=\"row\">Soporte</th>\n      <td>14:00</td>\n      <td>Carlos</td>\n    </tr>\n  </tbody>\n</table>",
            "expectedOutput": "DOM verificado: tbody > tr[0] > th[rowspan=\"2\"]=\"Soporte\" (3 celdas) | tbody > tr[1] tiene 2 td (\"14:00\", \"Carlos\")",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<table>\n  <caption>Guardias de equipo</caption>\n  <thead>\n    <tr>\n      <th scope=\"col\">Área</th>\n      <th scope=\"col\">Inicio</th>\n      <th scope=\"col\">Responsable</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope=\"row\" rowspan=\"2\">Soporte</th>\n      <td>09:00</td>\n      <td>Elena</td>\n    </tr>\n    <tr>\n      <td>14:00</td>\n      <td>Carlos</td>\n    </tr>\n  </tbody>\n</table>",
            "mustContain": [
              "rowspan=\"2\"",
              "<td>14:00</td>",
              "<td>Carlos</td>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "tbody th[scope=\"row\"][rowspan=\"2\"]",
                  "minCount": 1,
                  "maxCount": 1
                },
                {
                  "selector": "tbody th",
                  "maxCount": 1
                },
                {
                  "selector": "tbody td",
                  "minCount": 4
                }
              ]
            }
          },
          {
            "id": "html-u3-l3-ex3",
            "title": "Vincular tabla compleja con id y headers",
            "prompt": "Esta tabla agrupa dos columnas bajo Europa (id=\"eu\", colspan=\"2\", scope=\"colgroup\"). Completa los atributos headers en las dos celdas <td> finales para que la primera apunte a \"ana eu q1\" y la segunda a \"ana eu q2\".",
            "hint": "Añade headers=\"ana eu q1\" al <td>40</td> y headers=\"ana eu q2\" al <td>55</td>.",
            "initialCode": "<table>\n  <caption>Ventas por trimestre</caption>\n  <thead>\n    <tr>\n      <th id=\"vend\" rowspan=\"2\" scope=\"col\">Comercial</th>\n      <th id=\"eu\" colspan=\"2\" scope=\"colgroup\">Europa</th>\n    </tr>\n    <tr>\n      <th id=\"q1\" headers=\"eu\" scope=\"col\">Q1</th>\n      <th id=\"q2\" headers=\"eu\" scope=\"col\">Q2</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th id=\"ana\" scope=\"row\">Ana</th>\n      <td>40</td>\n      <td>55</td>\n    </tr>\n  </tbody>\n</table>",
            "expectedOutput": "DOM verificado: td[0][headers=\"ana eu q1\"]=\"40\" | td[1][headers=\"ana eu q2\"]=\"55\"",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<table>\n  <caption>Ventas por trimestre</caption>\n  <thead>\n    <tr>\n      <th id=\"vend\" rowspan=\"2\" scope=\"col\">Comercial</th>\n      <th id=\"eu\" colspan=\"2\" scope=\"colgroup\">Europa</th>\n    </tr>\n    <tr>\n      <th id=\"q1\" headers=\"eu\" scope=\"col\">Q1</th>\n      <th id=\"q2\" headers=\"eu\" scope=\"col\">Q2</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th id=\"ana\" scope=\"row\">Ana</th>\n      <td headers=\"ana eu q1\">40</td>\n      <td headers=\"ana eu q2\">55</td>\n    </tr>\n  </tbody>\n</table>",
            "mustContain": [
              "headers=\"ana eu q1\"",
              "headers=\"ana eu q2\""
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "td",
                  "minCount": 1,
                  "attr": {
                    "headers": "ana eu q1"
                  }
                },
                {
                  "selector": "td",
                  "minCount": 1,
                  "attr": {
                    "headers": "ana eu q2"
                  }
                }
              ]
            }
          },
          {
            "id": "html-u3-l3-ex4",
            "title": "Contenedor desplazable accesible para tabla ancha",
            "prompt": "Envuelve una tabla dentro de un <div role=\"region\" aria-labelledby=\"cap-matriz\" tabindex=\"0\">. La tabla debe tener <caption id=\"cap-matriz\">Matriz de compatibilidad</caption>, <thead> con <tr><th scope=\"col\">Navegador</th><th scope=\"col\" colspan=\"2\">Soporte de versión</th></tr> y <tbody> con <tr><th scope=\"row\">Firefox</th><td>Desktop</td><td>Móvil</td></tr>.",
            "hint": "Recuerda que tabindex=\"0\" permite navegar al contenedor con la tecla Tab para desplazarse horizontalmente con las flechas.",
            "initialCode": "<!-- Construye el contenedor region enfocable y la tabla dentro -->",
            "expectedOutput": "DOM verificado: div[role=\"region\"][aria-labelledby=\"cap-matriz\"][tabindex=\"0\"] > table > caption#cap-matriz | th[colspan=\"2\"] | tbody > tr(3 columnas lógicas)",
            "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
            "referenceSolution": "<!doctype html><html lang=\"es\"><body><div role=\"region\" aria-labelledby=\"cap-matriz\" tabindex=\"0\"><table><caption id=\"cap-matriz\">Matriz de compatibilidad</caption><thead><tr><th scope=\"col\">Navegador</th><th scope=\"col\" colspan=\"2\">Soporte de versión</th></tr></thead><tbody><tr><th scope=\"row\">Firefox</th><td>Desktop</td><td>Móvil</td></tr></tbody></table></div></body></html>",
            "mustContain": [
              "role=\"region\"",
              "aria-labelledby=\"cap-matriz\"",
              "tabindex=\"0\"",
              "id=\"cap-matriz\"",
              "colspan=\"2\"",
              "<th scope=\"row\">Firefox</th>"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "domChecks": [
                {
                  "selector": "body > div",
                  "minCount": 1,
                  "attr": {
                    "role": "region",
                    "aria-labelledby": "cap-matriz",
                    "tabindex": "0"
                  }
                },
                {
                  "selector": "table > caption",
                  "minCount": 1,
                  "attr": {
                    "id": "cap-matriz"
                  }
                },
                {
                  "selector": "table > caption",
                  "minCount": 1,
                  "textIncludes": "Matriz de compatibilidad"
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
                  "textIncludes": "Navegador"
                },
                {
                  "selector": "tr > th",
                  "minCount": 1,
                  "attr": {
                    "scope": "col",
                    "colspan": "2"
                  }
                },
                {
                  "selector": "tr > th",
                  "minCount": 1,
                  "textIncludes": "Soporte de versión"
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
                  "textIncludes": "Firefox"
                },
                {
                  "selector": "tr > td",
                  "minCount": 1,
                  "textIncludes": "Desktop"
                },
                {
                  "selector": "tr > td",
                  "minCount": 1,
                  "textIncludes": "Móvil"
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluación: Tablas de datos accesibles",
    "description": "Valida el dominio de tablas semánticas en HTML5: caption, th/td, regiones thead/tbody/tfoot, alcance scope, combinación de celdas (colspan/rowspan), asociación headers y contenedores desplazables accesibles.",
    "passingScore": 70,
    "xpReward": 240,
    "theoryQuestions": [
      {
        "id": "html-u3-q1",
        "prompt": "¿Cuál es la ubicación válida y el propósito del elemento <caption> en una tabla HTML5?",
        "options": [
          "A: Va debajo de </table> para añadir notas al pie.",
          "B: Va como primer hijo dentro de <table> y proporciona un título accesible vinculado a la tabla.",
          "C: Va dentro de <td> para resaltar cifras en negrita.",
          "D: Sustituye al atributo alt de las imágenes dentro de la tabla."
        ],
        "correctIndex": 1,
        "explanation": "<caption> debe ser el primer hijo directo de <table> para que lectores de pantalla y navegadores asocien inmediatamente el título con los datos tabulares."
      },
      {
        "id": "html-u3-q2",
        "prompt": "¿Cuándo es incorrecto emplear el elemento <table> en HTML5?",
        "options": [
          "A: Para maquetar la barra lateral y el contenido principal de una página.",
          "B: Para comparar especificaciones técnicas de tres planes de alojamiento.",
          "C: Para presentar horarios de trenes por estación y hora.",
          "D: Para mostrar calificaciones de estudiantes por asignatura."
        ],
        "correctIndex": 0,
        "explanation": "Las tablas están reservadas exclusivamente para datos tabulares bidimensionales; usarlas para maquetación visual rompe la semántica y la accesibilidad."
      },
      {
        "id": "html-u3-q3",
        "prompt": "En una tabla donde la primera columna muestra el nombre de cada sucursal (Norte, Centro, Sur) y sus columnas muestran ventas mensuales, ¿qué etiqueta y atributo deben usar las celdas con el nombre de cada sucursal?",
        "options": [
          "A: <td scope=\"row\">",
          "B: <th scope=\"col\">",
          "C: <th scope=\"row\">",
          "D: <caption scope=\"row\">"
        ],
        "correctIndex": 2,
        "explanation": "scope=\"row\" solo se aplica sobre celdas <th> para indicar que ese encabezado identifica todos los datos de su fila horizontal."
      },
      {
        "id": "html-u3-q4",
        "prompt": "Una tabla tiene 4 columnas. En una fila de <tbody>, la primera celda tiene rowspan=\"2\". ¿Cuántas celdas explícitas necesita escribirse en la fila inmediatamente siguiente para mantener el equilibrio de 4 columnas?",
        "options": [
          "A: 4 celdas.",
          "B: 2 celdas.",
          "C: 5 celdas.",
          "D: 3 celdas."
        ],
        "correctIndex": 3,
        "explanation": "La celda con rowspan=\"2\" ocupa automáticamente la primera columna de la fila siguiente, por lo que esa segunda fila solo debe declarar las 3 celdas restantes."
      },
      {
        "id": "html-u3-q5",
        "prompt": "¿Qué ventaja aporta usar id en los <th> y headers=\"...\" en los <td> dentro de una tabla con dos niveles de encabezados?",
        "options": [
          "A: Ordena alfabéticamente las filas de la tabla en el navegador.",
          "B: Permite vincular de forma inequívoca cada celda de datos con múltiples encabezados de grupo, columna y fila.",
          "C: Convierte automáticamente la tabla en un formulario editable.",
          "D: Elimina la necesidad de usar <tr> en el cuerpo de la tabla."
        ],
        "correctIndex": 1,
        "explanation": "En tablas complejas con encabezados jerárquicos, headers enumera los id exactos de todas las cabeceras que describen una celda <td>."
      },
      {
        "id": "html-u3-q6",
        "prompt": "Al envolver una tabla ancha en un <div> con desplazamiento horizontal, ¿por qué se recomienda añadir tabindex=\"0\", role=\"region\" y aria-labelledby?",
        "options": [
          "A: Para que el usuario de teclado pueda enfocar el contenedor y desplazarse lateralmente sabiendo qué tabla está inspeccionando.",
          "B: Para ocultar la tabla a los motores de búsqueda.",
          "C: Para impedir que la tabla utilice <thead> y <tfoot>.",
          "D: Para comprimir la tabla en un archivo de imagen."
        ],
        "correctIndex": 0,
        "explanation": "Un contenedor con scroll necesita tabindex=\"0\" para recibir foco de teclado y role=\"region\" + aria-labelledby para anunciarse con un nombre significativo."
      }
    ],
    "practicalTasks": [
      {
        "id": "html-u3-p1",
        "title": "Tabla presupuestaria completa",
        "prompt": "Crea una tabla con <caption>Presupuesto anual</caption>, <thead> con Partida, Asignado y Ejecutado (scope=\"col\"), <tbody> con dos filas (Materiales, 500, 460 y Logística, 300, 290, usando <th scope=\"row\"> en cada partida) y <tfoot> con Total, 800, 750 (<th scope=\"row\"> en Total).",
        "hint": "Organiza caption, thead, tbody y <tfoot> en orden secuencial dentro de <table>.",
        "initialCode": "<!-- Construye la tabla presupuestaria completa -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<table>\n  <caption>Presupuesto anual</caption>\n  <thead>\n    <tr><th scope=\"col\">Partida</th><th scope=\"col\">Asignado</th><th scope=\"col\">Ejecutado</th></tr>\n  </thead>\n  <tbody>\n    <tr><th scope=\"row\">Materiales</th><td>500</td><td>460</td></tr>\n    <tr><th scope=\"row\">Logística</th><td>300</td><td>290</td></tr>\n  </tbody>\n  <tfoot>\n    <tr><th scope=\"row\">Total</th><td>800</td><td>750</td></tr>\n  </tfoot>\n</table>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "table > caption:first-child",
              "minCount": 1,
              "textIncludes": "Presupuesto anual"
            },
            {
              "selector": "thead th[scope=\"col\"]",
              "minCount": 3
            },
            {
              "selector": "tbody th[scope=\"row\"]",
              "minCount": 2
            },
            {
              "selector": "tfoot th[scope=\"row\"]",
              "minCount": 1,
              "textIncludes": "Total"
            }
          ]
        },
        "mustContain": [
          "<caption>Presupuesto anual</caption>",
          "<thead>",
          "<tbody>",
          "<tfoot>",
          "scope=\"col\"",
          "scope=\"row\"",
          "<th scope=\"row\">Total</th>"
        ],
        "mustNotContain": []
      },
      {
        "id": "html-u3-p2",
        "title": "Matriz de horarios con rowspan y colspan",
        "prompt": "Construye una tabla con <caption>Agenda de salas</caption>, <thead> con <tr><th scope=\"col\">Sala</th><th scope=\"col\">Franja</th><th scope=\"col\">Actividad</th></tr>, y <tbody> donde la primera fila tenga <th scope=\"row\" rowspan=\"2\">Aula A</th>, <td>09:00</td>, <td>Seminario</td>, la segunda fila tenga <td>11:00</td>, <td>Debate</td>, y una tercera fila tenga <th scope=\"row\" colspan=\"2\">Cierre general</th> y <td>13:00</td>.",
        "hint": "La segunda fila de tbody lleva solo 2 <td> porque la primera columna está ocupada por el rowspan=\"2\" de Aula A.",
        "initialCode": "<table>\n  <caption>Agenda de salas</caption>\n  <!-- Completa thead y tbody -->\n</table>",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<table>\n  <caption>Agenda de salas</caption>\n  <thead>\n    <tr><th scope=\"col\">Sala</th><th scope=\"col\">Franja</th><th scope=\"col\">Actividad</th></tr>\n  </thead>\n  <tbody>\n    <tr><th scope=\"row\" rowspan=\"2\">Aula A</th><td>09:00</td><td>Seminario</td></tr>\n    <tr><td>11:00</td><td>Debate</td></tr>\n    <tr><th scope=\"row\" colspan=\"2\">Cierre general</th><td>13:00</td></tr>\n  </tbody>\n</table>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "table > caption:first-child",
              "minCount": 1,
              "textIncludes": "Agenda de salas"
            },
            {
              "selector": "thead th[scope=\"col\"]",
              "minCount": 3
            },
            {
              "selector": "tbody > tr",
              "minCount": 3
            },
            {
              "selector": "tbody th[scope=\"row\"][rowspan=\"2\"]",
              "minCount": 1
            },
            {
              "selector": "tbody th[scope=\"row\"][colspan=\"2\"]",
              "minCount": 1
            }
          ]
        },
        "mustContain": [
          "rowspan=\"2\"",
          "colspan=\"2\"",
          "<th scope=\"row\" rowspan=\"2\">Aula A</th>",
          "<th scope=\"row\" colspan=\"2\">Cierre general</th>"
        ],
        "mustNotContain": []
      },
      {
        "id": "html-u3-p3",
        "title": "Contenedor regional y encabezados headers",
        "prompt": "Envuelve una tabla en <div role=\"region\" aria-labelledby=\"cap-rep\" tabindex=\"0\">. Pon <caption id=\"cap-rep\">Comparativa regional</caption>, un <thead> con dos filas (<tr><th id=\"prod\" rowspan=\"2\" scope=\"col\">Producto</th><th id=\"amer\" colspan=\"2\" scope=\"colgroup\">América</th></tr> y <tr><th id=\"sur\" headers=\"amer\" scope=\"col\">Sur</th><th id=\"norte\" headers=\"amer\" scope=\"col\">Norte</th></tr>) y un <tbody> con <tr><th id=\"cafe\" scope=\"row\">Café</th><td headers=\"cafe amer sur\">80</td><td headers=\"cafe amer norte\">65</td></tr>.",
        "hint": "Revisa que los tres IDs en headers coincidan exactamente con id=\"cafe\", id=\"amer\", id=\"sur\" y id=\"norte\".",
        "initialCode": "<!-- Crea la región enfocable con la tabla multinivel -->",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<main><h1>Laboratorio HTML</h1><p>Contenido de referencia.</p></main>",
        "referenceSolution": "<!doctype html><html lang=\"es\"><body><div role=\"region\" aria-labelledby=\"cap-rep\" tabindex=\"0\"><table><caption id=\"cap-rep\">Comparativa regional</caption><thead><tr><th id=\"prod\" rowspan=\"2\" scope=\"col\">Producto</th><th id=\"amer\" colspan=\"2\" scope=\"colgroup\">América</th></tr><tr><th id=\"sur\" headers=\"amer\" scope=\"col\">Sur</th><th id=\"norte\" headers=\"amer\" scope=\"col\">Norte</th></tr></thead><tbody><tr><th id=\"cafe\" scope=\"row\">Café</th><td headers=\"cafe amer sur\">80</td><td headers=\"cafe amer norte\">65</td></tr></tbody></table></div></body></html>",
        "hiddenValidation": {
          "domChecks": [
            {
              "selector": "body > div",
              "minCount": 1,
              "attr": {
                "role": "region",
                "aria-labelledby": "cap-rep",
                "tabindex": "0"
              }
            },
            {
              "selector": "table > caption",
              "minCount": 1,
              "attr": {
                "id": "cap-rep"
              }
            },
            {
              "selector": "table > caption",
              "minCount": 1,
              "textIncludes": "Comparativa regional"
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "attr": {
                "id": "prod",
                "rowspan": "2",
                "scope": "col"
              }
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "textIncludes": "Producto"
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "attr": {
                "id": "amer",
                "colspan": "2",
                "scope": "colgroup"
              }
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "textIncludes": "América"
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "attr": {
                "id": "sur",
                "headers": "amer",
                "scope": "col"
              }
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "textIncludes": "Sur"
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "attr": {
                "id": "norte",
                "headers": "amer",
                "scope": "col"
              }
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "textIncludes": "Norte"
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "attr": {
                "id": "cafe",
                "scope": "row"
              }
            },
            {
              "selector": "tr > th",
              "minCount": 1,
              "textIncludes": "Café"
            },
            {
              "selector": "tr > td",
              "minCount": 1,
              "attr": {
                "headers": "cafe amer sur"
              }
            },
            {
              "selector": "tr > td",
              "minCount": 1,
              "textIncludes": "80"
            },
            {
              "selector": "tr > td",
              "minCount": 1,
              "attr": {
                "headers": "cafe amer norte"
              }
            },
            {
              "selector": "tr > td",
              "minCount": 1,
              "textIncludes": "65"
            }
          ]
        },
        "mustContain": [
          "role=\"region\"",
          "aria-labelledby=\"cap-rep\"",
          "tabindex=\"0\"",
          "id=\"cap-rep\"",
          "scope=\"colgroup\"",
          "headers=\"cafe amer sur\"",
          "headers=\"cafe amer norte\""
        ],
        "mustNotContain": []
      }
    ]
  }
} as unknown as SectionSeed;
