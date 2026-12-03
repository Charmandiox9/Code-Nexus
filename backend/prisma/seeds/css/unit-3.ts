import type { SectionSeed } from '../types';

export const unit3 = {
  "concept": {
    "slug": "color-tipografia-y-temas",
    "title": "Color, tipografía y temas visuales",
    "description": "Unidad 3: Color, tipografía y temas visuales.",
    "orderIndex": 3
  },
  "lessons": [
    {
      "title": "Modelos de color (hex, rgb, hsl, oklch), opacidad y contraste legible (WCAG)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 160,
      "content": {
        "context": "Elegir un color de acento atractivo no basta si el texto blanco encima resulta ilegible o si volver semitransparente un fondo desvanece también el texto interior. Comprender los modelos perceptuales (hsl y oklch) y el canal alfa evita problemas reales de accesibilidad.",
        "theory": "CSS moderno soporta cuatro notaciones principales sin necesidad de funciones heredadas rgba()/hsla(): - Hexadecimal (#rrggbb / #rrggbbaa): compacta valores 00–ff por canal rojo, verde y azul (los dos últimos dígitos opcionales controlan transparencia, p. ej. #0f172a80). - RGB funcional (rgb(15 23 42 / 0.85)): sintaxis moderna separada por espacios con barra / para el canal alfa (0 a 1 o %). - HSL (hsl(220 90% 56% / 0.9)): separa Matiz (Hue, 0–360), Saturación (0–100%) y Luminosidad (Lightness, 0–100%), facilitando crear variantes más claras u oscuras manteniendo el mismo tono. - OKLCH (oklch(62% 0.19 250)): modelo perceptual uniforme donde la primera cifra (L, luminosidad percibida), la segunda (C, croma) y la tercera (H, matiz) mantienen el brillo percibido constante al rotar matices, ideal para paletas accesibles. Es crucial diferenciar la opacidad del canal alfa (background-color: rgb(15 23 42 / 0.2)) de la propiedad opacity: 0.2: el canal alfa solo transparenta esa propiedad de color, mientras opacity atenúa la caja entera incluyendo texto, bordes e hijos. Para legibilidad, las pautas WCAG AA exigen al menos 4.5:1 en texto normal y 3:1 en texto grande o componentes gráficos.",
        "comparison": "- Usar opacity: 0.5 para hacer translúcido un fondo: vuelve grisáceo y difícil de leer al texto hijo; usa canal alfa en background-color. - Mezclar comas con barra / en rgb(): rgb(255, 0, 0 / 0.5) es inválido; la sintaxis con / usa espacios (rgb(255 0 0 / 0.5)). - Confiar en hsl() para igualar contraste entre amarillo y azul: hsl(60 100% 50%) luce mucho más brillante que hsl(240 100% 50%); oklch() sí conserva luminosidad perceptual estable.",
        "instructions": "Representar colores y transparencias con sintaxis moderna (#rrggbb, rgb(), hsl(), oklch()), distinguir la opacidad de un canal alfa frente a opacity en toda la caja y asegurar contraste legible conforme a los criterios WCAG AA.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<div id=\"fondo\" class=\"panel-alfa\"><p id=\"txt\">Lectura nítida</p></div>",
        "examples": [
          {
            "id": "css-u3-l1-example-1",
            "title": "Canal alfa moderno en rgb() vs hsl()",
            "explanation": "HTML de laboratorio: <div id=\"fondo\" class=\"panel-alfa\"><p id=\"txt\">Lectura nítida</p></div>",
            "code": ".panel-alfa {\n  background-color: rgb(15 23 42 / 0.8);\n  color: hsl(210 40% 98%);\n}",
            "expectedOutput": "getComputedStyle('#fondo').backgroundColor === 'rgba(15, 23, 42, 0.8)'\ngetComputedStyle('#fondo').opacity === '1'\ngetComputedStyle('#txt').color === 'rgb(248, 250, 252)'",
            "previewHtml": "<div id=\"fondo\" class=\"panel-alfa\"><p id=\"txt\">Lectura nítida</p></div>"
          },
          {
            "id": "css-u3-l1-example-2",
            "title": "Paleta perceptual con oklch() y contraste alto",
            "explanation": "HTML de laboratorio: <button id=\"ok\" class=\"btn-oklch\">Confirmar</button>",
            "code": ".btn-oklch {\n  background-color: oklch(52% 0.16 150);\n  color: rgb(255 255 255);\n}",
            "expectedOutput": "getComputedStyle('#ok').backgroundColor.includes('oklch') || getComputedStyle('#ok').backgroundColor.startsWith('rgb')\ncssRuleValue('.btn-oklch', 'background-color').includes('oklch') === true\ngetComputedStyle('#ok').color === 'rgb(255, 255, 255)'",
            "previewHtml": "<button id=\"ok\" class=\"btn-oklch\">Confirmar</button>"
          }
        ],
        "exercises": [
          {
            "id": "css-u3-l1-ex1",
            "title": "Transparencia de fondo sin atenuar el texto",
            "prompt": "Sobre <div id=\"alerta\" class=\"capa\"><span id=\"msg\">Aviso</span></div>, configura .capa con background-color: rgb(37 99 235 / 0.5) y texto blanco rgb(255 255 255) sin modificar opacity.",
            "hint": "Usa espacios y barra diagonal: background-color: rgb(37 99 235 / 0.5);.",
            "initialCode": ".capa {\n  /* Fondo semitransparente con sintaxis moderna y texto blanco */\n}",
            "expectedOutput": "getComputedStyle('#alerta').backgroundColor === 'rgba(37, 99, 235, 0.5)'\ngetComputedStyle('#alerta').opacity === '1'\ngetComputedStyle('#alerta').color === 'rgb(255, 255, 255)'",
            "previewHtml": "<div id=\"alerta\" class=\"capa\"><span id=\"msg\">Aviso</span></div>",
            "referenceSolution": "#alerta { background-color: rgba(37, 99, 235, 0.5); opacity: 1; color: rgb(255, 255, 255); }",
            "mustContain": [
              "background-color:",
              "opacity:",
              "color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#alerta",
                  "property": "background-color",
                  "valueIncludes": "rgba(37, 99, 235, 0.5)"
                },
                {
                  "selector": "#alerta",
                  "property": "opacity",
                  "valueIncludes": "1"
                },
                {
                  "selector": "#alerta",
                  "property": "color",
                  "valueIncludes": "rgb(255, 255, 255)"
                }
              ]
            }
          },
          {
            "id": "css-u3-l1-ex2",
            "title": "Variantes de botón usando hsl()",
            "prompt": "Sobre <button id=\"b-suave\" class=\"suave\">Info</button><button id=\"b-fuerte\" class=\"fuerte\">Enviar</button>, da a .suave un fondo hsl(210 100% 95%) con texto hsl(210 80% 25%), y a .fuerte un fondo hsl(210 90% 45%) con texto blanco #ffffff.",
            "hint": "Escribe hsl(210 100% 95%) y hsl(210 80% 25%) en .suave, y hsl(210 90% 45%) en .fuerte.",
            "initialCode": ".suave {\n  /* Fondo claro y texto oscuro en hsl */\n}\n\n.fuerte {\n  /* Fondo intenso en hsl y texto blanco */\n}",
            "expectedOutput": "cssRuleValue('.suave', 'background-color').includes('hsl') === true\ncssRuleValue('.fuerte', 'background-color').includes('hsl') === true\ngetComputedStyle('#b-fuerte').color === 'rgb(255, 255, 255)'\ncontrastRatio(getComputedStyle('#b-suave').color, getComputedStyle('#b-suave').backgroundColor) >= 4.5",
            "previewHtml": "<button id=\"b-suave\" class=\"suave\">Info</button><button id=\"b-fuerte\" class=\"fuerte\">Enviar</button>",
            "referenceSolution": "#b-fuerte { color: rgb(255, 255, 255); }",
            "mustContain": [
              "color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#b-fuerte",
                  "property": "color",
                  "valueIncludes": "rgb(255, 255, 255)"
                }
              ]
            }
          },
          {
            "id": "css-u3-l1-ex3",
            "title": "Corregir bajo contraste y error de opacity heredada",
            "prompt": "Sobre <div id=\"tarjeta\" class=\"aviso-roto\">Texto importante</div>, la regla usa opacity: 0.2 y texto #cbd5e1 sobre fondo #f8fafc, resultando ilegible. Reemplázalo por background-color: rgb(15 23 42 / 0.9), elimina opacity y fija texto rgb(248 250 252) con contraste alto.",
            "hint": "Quita opacity: 0.2;, pon background-color: rgb(15 23 42 / 0.9); y color: rgb(248 250 252);.",
            "initialCode": ".aviso-roto {\n  background-color: #f8fafc;\n  color: #cbd5e1;\n  opacity: 0.2;\n}",
            "expectedOutput": "getComputedStyle('#tarjeta').opacity === '1'\ngetComputedStyle('#tarjeta').backgroundColor === 'rgba(15, 23, 42, 0.9)'\ngetComputedStyle('#tarjeta').color === 'rgb(248, 250, 252)'",
            "previewHtml": "<div id=\"tarjeta\" class=\"aviso-roto\">Texto importante</div>",
            "referenceSolution": "#tarjeta { opacity: 1; background-color: rgba(15, 23, 42, 0.9); color: rgb(248, 250, 252); }",
            "mustContain": [
              "opacity:",
              "background-color:",
              "color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#tarjeta",
                  "property": "opacity",
                  "valueIncludes": "1"
                },
                {
                  "selector": "#tarjeta",
                  "property": "background-color",
                  "valueIncludes": "rgba(15, 23, 42, 0.9)"
                },
                {
                  "selector": "#tarjeta",
                  "property": "color",
                  "valueIncludes": "rgb(248, 250, 252)"
                }
              ]
            }
          },
          {
            "id": "css-u3-l1-ex4",
            "title": "Insignia de estado con oklch() y borde translúcido hexadecimal",
            "prompt": "Sobre <span id=\"estado\" class=\"estado-ok\">Operativo</span>, define .estado-ok con background-color: oklch(93% 0.06 145), texto oklch(32% 0.10 145) y borde 2px solid #16653440 (hexadecimal de 8 dígitos con transparencia 40).",
            "hint": "Aplica background-color: oklch(93% 0.06 145);, color: oklch(32% 0.10 145); y border: 2px solid #16653440;.",
            "initialCode": ".estado-ok {\n  /* oklch para fondo y texto, hex de 8 dígitos para borde */\n}",
            "expectedOutput": "cssRuleValue('.estado-ok', 'background-color').includes('oklch') === true\ncssRuleValue('.estado-ok', 'color').includes('oklch') === true\ngetComputedStyle('#estado').borderTopWidth === '2px'\ncontrastRatio(getComputedStyle('#estado').color, getComputedStyle('#estado').backgroundColor) >= 4.5",
            "previewHtml": "<span id=\"estado\" class=\"estado-ok\">Operativo</span>",
            "referenceSolution": "#estado { border-top-width: 2px; }",
            "mustContain": [
              "border-top-width:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#estado",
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
      "title": "Tipografía web y ritmo vertical (font-family, font-weight, line-height, letter-spacing, text-wrap: balance)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 160,
      "content": {
        "context": "Incluso con una paleta cuidada, un artículo con interlineado apretado (1.0) o titulares con una palabra huérfana en la última línea cansa la vista. Ajustar correctamente line-height sin unidad y las propiedades tipográficas transforma la legibilidad de cualquier interfaz.",
        "theory": "La tipografía en CSS se apoya en cinco propiedades clave: - font-family: lista ordenada de fuentes separadas por coma terminada en una familia genérica (sans-serif, serif, monospace). Los nombres con espacios van entre comillas (\"Space Grotesk\", system-ui, sans-serif). - font-weight: peso numérico de 100 a 900 (400 normal, 700 negrita). - line-height: altura de línea. Se recomienda usar un número sin unidad (ej. 1.6 en cuerpo y 1.15 en titulares grandes) porque los hijos heredan el factor multiplicador y lo escalan a su propio font-size, en lugar de heredar un valor fijo en px que causaría superposición. - letter-spacing: ajuste de espaciado entre caracteres en em (por ejemplo -0.02em en titulares grandes o 0.06em en etiquetas en mayúsculas). - text-wrap: balance distribuye las líneas de títulos cortos (h1–h3) de forma simétrica para evitar palabras sueltas al final, mientras pretty evita líneas huérfanas al final de párrafos.",
        "comparison": "- Definir line-height: 24px o 1.5em en body: los <h1> de 40px heredan 24px de alto de línea y sus líneas terminan chocando entre sí; usa line-height: 1.5 sin unidad. - Usar letter-spacing negativo en texto pequeño de cuerpo: vuelve borrosa la lectura; resérvalo para titulares grandes o ajusta ligeramente en positivo para microetiquetas en mayúsculas. - Olvidar la familia genérica final en font-family: si la fuente personalizada no carga, el navegador caerá en la fuente predeterminada del sistema sin guía.",
        "instructions": "Construir pilas tipográficas seguras con respaldo de sistema, ajustar pesos, interlineado sin unidad y tracking según jerarquía visual, y equilibrar saltos de línea en titulares con text-wrap: balance o párrafos con text-wrap: pretty.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<article class=\"articulo\"><h1 id=\"h1-art\">Titular</h1><p id=\"p-art\">Cuerpo</p></article>",
        "examples": [
          {
            "id": "css-u3-l2-example-1",
            "title": "Herencia limpia de line-height sin unidad",
            "explanation": "HTML de laboratorio: <article class=\"articulo\"><h1 id=\"h1-art\">Titular</h1><p id=\"p-art\">Cuerpo</p></article>",
            "code": ".articulo {\n  font-family: \"Fira Sans\", system-ui, sans-serif;\n  line-height: 1.5;\n}\n\n#h1-art {\n  font-size: 32px;\n  font-weight: 700;\n  text-wrap: balance;\n}\n\n#p-art {\n  font-size: 16px;\n}",
            "expectedOutput": "getComputedStyle('#h1-art').lineHeight === '48px'\ngetComputedStyle('#p-art').lineHeight === '24px'\ngetComputedStyle('#h1-art').textWrap === 'balance'",
            "previewHtml": "<article class=\"articulo\"><h1 id=\"h1-art\">Titular</h1><p id=\"p-art\">Cuerpo</p></article>"
          },
          {
            "id": "css-u3-l2-example-2",
            "title": "Etiqueta en mayúsculas con letter-spacing y fuente monoespaciada",
            "explanation": "HTML de laboratorio: <span id=\"kicker\" class=\"etiqueta-mono\">v2.4.0</span>",
            "code": ".etiqueta-mono {\n  font-family: \"JetBrains Mono\", ui-monospace, monospace;\n  font-size: 14px;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}",
            "expectedOutput": "getComputedStyle('#kicker').fontWeight === '600'\ngetComputedStyle('#kicker').textTransform === 'uppercase'\ngetComputedStyle('#kicker').fontFamily.includes('monospace')",
            "previewHtml": "<span id=\"kicker\" class=\"etiqueta-mono\">v2.4.0</span>"
          }
        ],
        "exercises": [
          {
            "id": "css-u3-l2-ex1",
            "title": "Pila tipográfica segura y altura de línea legible",
            "prompt": "Sobre <p id=\"texto\" class=\"cuerpo\" style=\"font-size: 16px;\">Lectura principal del sitio.</p>, define en .cuerpo font-family: \"Fira Sans\", system-ui, sans-serif; y line-height: 1.6;.",
            "hint": "Recuerda rodear \"Fira Sans\" con comillas y escribir line-height: 1.6; sin px ni em.",
            "initialCode": ".cuerpo {\n  /* font-family y line-height sin unidad */\n}",
            "expectedOutput": "getComputedStyle('#texto').fontFamily.includes('sans-serif')\nparseFloat(getComputedStyle('#texto').lineHeight) === 25.6",
            "previewHtml": "Sobre <p id=\"texto\" class=\"cuerpo\" style=\"font-size: 16px;\">Lectura principal del sitio.</p>",
            "referenceSolution": ".cuerpo { font-family: \"Fira Sans\", system-ui, sans-serif; line-height: 1.6; }",
            "mustContain": [
              "font-family:",
              "line-height:"
            ],
            "mustNotContain": [
              "px"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".cuerpo",
                  "property": "font-family",
                  "valueIncludes": "\"Fira Sans\", system-ui, sans-serif"
                },
                {
                  "selector": ".cuerpo",
                  "property": "line-height",
                  "valueIncludes": "1.6"
                }
              ]
            }
          },
          {
            "id": "css-u3-l2-ex2",
            "title": "Titular balanceado con peso y tracking ajustado",
            "prompt": "Sobre <h1 id=\"titulo\" class=\"display\" style=\"font-size: 40px;\">Arquitectura de interfaces accesibles</h1>, estiliza .display con font-weight: 700, line-height: 1.15, letter-spacing: -0.02em y text-wrap: balance.",
            "hint": "Escribe exactamente las cuatro propiedades dentro de .display.",
            "initialCode": ".display {\n  /* Peso, interlineado, letter-spacing y text-wrap */\n}",
            "expectedOutput": "getComputedStyle('#titulo').fontWeight === '700'\nparseFloat(getComputedStyle('#titulo').lineHeight) === 46\ngetComputedStyle('#titulo').textWrap === 'balance'",
            "previewHtml": "<h1 id=\"titulo\" class=\"display\" style=\"font-size: 40px;\">Arquitectura de interfaces accesibles</h1>",
            "referenceSolution": "#titulo { font-weight: 700; text-wrap: balance; }",
            "mustContain": [
              "font-weight:",
              "text-wrap:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#titulo",
                  "property": "font-weight",
                  "valueIncludes": "700"
                },
                {
                  "selector": "#titulo",
                  "property": "text-wrap",
                  "valueIncludes": "balance"
                }
              ]
            }
          },
          {
            "id": "css-u3-l2-ex3",
            "title": "Reparar colisión vertical por line-height fijo en px",
            "prompt": "Sobre <section class=\"nota\"><h2 id=\"sub\" style=\"font-size: 30px;\">Título grande</h2><p id=\"p-nota\" style=\"font-size: 16px;\">Detalle</p></section>, .nota declara line-height: 20px;, dejando al <h2> de 30px con líneas superpuestas. Cámbialo a un factor sin unidad 1.5 para que <h2> escale a 45px y <p> a 24px.",
            "hint": "Reemplaza 20px por 1.5 sin unidad.",
            "initialCode": ".nota {\n  line-height: 20px;\n}",
            "expectedOutput": "getComputedStyle('#sub').lineHeight === '45px'\ngetComputedStyle('#p-nota').lineHeight === '24px'",
            "previewHtml": "<section class=\"nota\"><h2 id=\"sub\" style=\"font-size: 30px;\">Título grande</h2><p id=\"p-nota\" style=\"font-size: 16px;\">Detalle</p></section>",
            "referenceSolution": "#sub { line-height: 45px; }\n#p-nota { line-height: 24px; }",
            "mustContain": [
              "line-height:"
            ],
            "mustNotContain": [
              "20px"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#sub",
                  "property": "line-height",
                  "valueIncludes": "45px"
                },
                {
                  "selector": "#p-nota",
                  "property": "line-height",
                  "valueIncludes": "24px"
                }
              ]
            }
          },
          {
            "id": "css-u3-l2-ex4",
            "title": "Ritmo vertical completo entre encabezado, kicker y párrafo",
            "prompt": "Sobre <header class=\"editorial\"><span id=\"cat\" class=\"kicker\">Módulo 3</span><h2 id=\"tit\" class=\"encabezado\">Escalas tipográficas</h2><p id=\"desc\" class=\"bajada\" style=\"font-size: 16px;\">Contenido descriptivo.</p></header>, aplica a .kicker fuente monospace, font-size: 12px, letter-spacing: 0.08em y text-transform: uppercase; a .encabezado font-weight: 700, line-height: 1.2 y text-wrap: balance; y a .bajada line-height: 1.6 y text-wrap: pretty.",
            "hint": "Incluye font-family: \"JetBrains Mono\", monospace; en .kicker.",
            "initialCode": ".kicker {\n  /* monospace, 12px, letter-spacing y uppercase */\n}\n\n.encabezado {\n  /* peso 700, line-height 1.2, balance */\n}\n\n.bajada {\n  /* line-height 1.6 y text-wrap pretty */\n}",
            "expectedOutput": "getComputedStyle('#cat').fontSize === '12px'\ngetComputedStyle('#cat').textTransform === 'uppercase'\ngetComputedStyle('#tit').textWrap === 'balance'\nparseFloat(getComputedStyle('#desc').lineHeight) === 25.6\ngetComputedStyle('#desc').textWrap === 'pretty'",
            "previewHtml": "<header class=\"editorial\"><span id=\"cat\" class=\"kicker\">Módulo 3</span><h2 id=\"tit\" class=\"encabezado\">Escalas tipográficas</h2><p id=\"desc\" class=\"bajada\" style=\"font-size: 16px;\">Contenido descriptivo.</p></header>",
            "referenceSolution": "#cat { font-size: 12px; text-transform: uppercase; }\n#tit { text-wrap: balance; }\n#desc { text-wrap: pretty; }",
            "mustContain": [
              "font-size:",
              "text-transform:",
              "text-wrap:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#cat",
                  "property": "font-size",
                  "valueIncludes": "12px"
                },
                {
                  "selector": "#cat",
                  "property": "text-transform",
                  "valueIncludes": "uppercase"
                },
                {
                  "selector": "#tit",
                  "property": "text-wrap",
                  "valueIncludes": "balance"
                },
                {
                  "selector": "#desc",
                  "property": "text-wrap",
                  "valueIncludes": "pretty"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Propiedades personalizadas (--tokens en :root, var(--token, respaldo) y alcance en cascada)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 180,
      "content": {
        "context": "En un sistema de diseño real no repites #2563eb o 16px en cincuenta archivos: centralizas --color-primario y --espacio-base en :root, y permites que una tarjeta destacada o variante .peligro redefina solo el token local --acento para actualizar todo su árbol hijo.",
        "theory": "Las propiedades personalizadas (variables CSS) comienzan obligatoriamente con doble guion -- (son sensibles a mayúsculas y minúsculas, --Color ≠ --color). Se declaran dentro de cualquier selector —habitualmente :root para alcance global equivalente a <html>— y se leen mediante la función var(--nombre, valor-de-respaldo). Sus reglas esenciales en el motor de estilos son: 1. Heredan por defecto: si defines --acento: #2563eb; en .tarjeta, cualquier hijo interno puede leer var(--acento). 2. Alcance local en cascada: puedes redefinir --acento: #dc2626; dentro de .tarjeta.error sin reescribir las reglas border-color: var(--acento) ni color: var(--acento) de los hijos. 3. Respaldo seguro: var(--radio, 8px) usa 8px si --radio no está definido o es inválido en ese ámbito. 4. Composición con calc(): las variables almacenan fragmentos de valor que puedes combinar en tiempo real, por ejemplo padding: calc(var(--unidad) 2);.",
        "comparison": "- Usar variables CSS en nombres de propiedad o selectores: var(--lado): 10px; o @media (min-width: var(--bp)) no es válido en CSS estándar; var() solo sirve en valores de propiedades. - Definir --token: initial; esperando activar el respaldo: si la variable se declara vacía o inválida tras resolverse, pierde el tipo esperado; para usar el respaldo en var(--x, 12px), --x debe estar indefinida en esa rama. - Olvidar el doble guion --: escribir root { color-primario: red; } es ignorado como propiedad desconocida.",
        "instructions": "Definir design tokens globales en :root, consumirlos con var(--nombre, respaldo), sobrescribir su alcance localmente en componentes específicos sin duplicar reglas CSS y comprender que las propiedades personalizadas participan activamente en la cascada y herencia.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<button id=\"b1\" class=\"btn-token\">Acción</button>",
        "examples": [
          {
            "id": "css-u3-l3-example-1",
            "title": "Tokens globales en :root y valor de respaldo",
            "explanation": "HTML de laboratorio: <button id=\"b1\" class=\"btn-token\">Acción</button>",
            "code": ":root {\n  --color-primario: rgb(37, 99, 235);\n  --espacio-base: 8px;\n}\n\n.btn-token {\n  background-color: var(--color-primario);\n  padding: calc(var(--espacio-base) * 2);\n  border-radius: var(--radio-no-definido, 6px);\n}",
            "expectedOutput": "getComputedStyle('#b1').backgroundColor === 'rgb(37, 99, 235)'\ngetComputedStyle('#b1').paddingTop === '16px'\ngetComputedStyle('#b1').borderTopLeftRadius === '6px'",
            "previewHtml": "<button id=\"b1\" class=\"btn-token\">Acción</button>"
          },
          {
            "id": "css-u3-l3-example-2",
            "title": "Alcance local en cascada sobre un componente",
            "explanation": "HTML de laboratorio: <div class=\"caja\"><span id=\"s1\" class=\"insignia\">OK</span></div><div class=\"caja urgente\"><span id=\"s2\" class=\"insignia\">Error</span></div>",
            "code": ".caja {\n  --color-acento: rgb(22, 163, 74);\n}\n\n.caja.urgente {\n  --color-acento: rgb(220, 38, 38);\n}\n\n.insignia {\n  color: var(--color-acento);\n}",
            "expectedOutput": "getComputedStyle('#s1').color === 'rgb(22, 163, 74)'\ngetComputedStyle('#s2').color === 'rgb(220, 38, 38)'",
            "previewHtml": "<div class=\"caja\"><span id=\"s1\" class=\"insignia\">OK</span></div><div class=\"caja urgente\"><span id=\"s2\" class=\"insignia\">Error</span></div>"
          }
        ],
        "exercises": [
          {
            "id": "css-u3-l3-ex1",
            "title": "Declarar tokens en :root y aplicarlos a una tarjeta",
            "prompt": "Sobre <section id=\"panel\" class=\"card\">Contenido</section>, declara en :root --fondo-card: rgb(248, 250, 252); y --borde-card: rgb(203, 213, 225);, y aplícalos en .card mediante background-color y border: 2px solid var(--borde-card).",
            "hint": "border: 2px solid var(--borde-card);.",
            "initialCode": ":root {\n  /* Declara --fondo-card y --borde-card */\n}\n\n.card {\n  /* Usa las variables con var() */\n}",
            "expectedOutput": "getComputedStyle('#panel').backgroundColor === 'rgb(248, 250, 252)'\ngetComputedStyle('#panel').borderTopColor === 'rgb(203, 213, 225)'\ngetComputedStyle('#panel').borderTopWidth === '2px'",
            "previewHtml": "<section id=\"panel\" class=\"card\">Contenido</section>",
            "referenceSolution": "#panel { background-color: rgb(248, 250, 252); border-top-color: rgb(203, 213, 225); border-top-width: 2px; }",
            "mustContain": [
              "background-color:",
              "border-top-color:",
              "border-top-width:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#panel",
                  "property": "background-color",
                  "valueIncludes": "rgb(248, 250, 252)"
                },
                {
                  "selector": "#panel",
                  "property": "border-top-color",
                  "valueIncludes": "rgb(203, 213, 225)"
                },
                {
                  "selector": "#panel",
                  "property": "border-top-width",
                  "valueIncludes": "2px"
                }
              ]
            }
          },
          {
            "id": "css-u3-l3-ex2",
            "title": "Aplicar valor de respaldo en var() ante token ausente",
            "prompt": "Sobre <div id=\"bloque\" class=\"modulo\">Módulo</div>, :root solo define --unidad: 10px;. Estiliza .modulo usando padding: calc(var(--unidad) 2) (20px) y color: var(--texto-opcional, rgb(30, 41, 59)) sin definir --texto-opcional en :root.",
            "hint": "color: var(--texto-opcional, rgb(30, 41, 59));.",
            "initialCode": ":root {\n  --unidad: 10px;\n}\n\n.modulo {\n  /* Usa calc() con --unidad y respaldo para --texto-opcional */\n}",
            "expectedOutput": "getComputedStyle('#bloque').paddingTop === '20px'\ngetComputedStyle('#bloque').color === 'rgb(30, 41, 59)'",
            "previewHtml": "<div id=\"bloque\" class=\"modulo\">Módulo</div>",
            "referenceSolution": "#bloque { padding-top: 20px; color: rgb(30, 41, 59); }",
            "mustContain": [
              "padding-top:",
              "color:"
            ],
            "mustNotContain": [
              "--texto-opcional:"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#bloque",
                  "property": "padding-top",
                  "valueIncludes": "20px"
                },
                {
                  "selector": "#bloque",
                  "property": "color",
                  "valueIncludes": "rgb(30, 41, 59)"
                }
              ]
            }
          },
          {
            "id": "css-u3-l3-ex3",
            "title": "Reparar variable mal referenciada y sensible a mayúsculas",
            "prompt": "Sobre <button id=\"btn\" class=\"cta\">Enviar</button>, el código inicial falla porque :root define --colorBtn en camelCase pero .cta busca var(colorbtn). Corrige ambos para usar --color-btn: rgb(124, 58, 237) y aplicarlo correctamente.",
            "hint": "Asegúrate de que tanto la declaración como var(...) usen exactamente --color-btn.",
            "initialCode": ":root {\n  --colorBtn: #7c3aed;\n}\n\n.cta {\n  background-color: var(colorbtn);\n  color: #ffffff;\n}",
            "expectedOutput": "getComputedStyle('#btn').backgroundColor === 'rgb(124, 58, 237)'\ngetComputedStyle('#btn').color === 'rgb(255, 255, 255)'",
            "previewHtml": "<button id=\"btn\" class=\"cta\">Enviar</button>",
            "referenceSolution": "#btn { background-color: rgb(124, 58, 237); color: rgb(255, 255, 255); }",
            "mustContain": [
              "background-color:",
              "color:"
            ],
            "mustNotContain": [
              "var(colorbtn)"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#btn",
                  "property": "background-color",
                  "valueIncludes": "rgb(124, 58, 237)"
                },
                {
                  "selector": "#btn",
                  "property": "color",
                  "valueIncludes": "rgb(255, 255, 255)"
                }
              ]
            }
          },
          {
            "id": "css-u3-l3-ex4",
            "title": "Tematización por subárbol redefiniendo un único token",
            "prompt": "Sobre <div class=\"panel\"><button id=\"b-info\" class=\"pill\">Info</button></div><div class=\"panel peligro\"><button id=\"b-err\" class=\"pill\">Borrar</button></div>, define --tono: rgb(2, 132, 199) en .panel, sobrescribe --tono: rgb(220, 38, 38) en .panel.peligro, y escribe una sola regla .pill que use background-color: var(--tono) y color: rgb(255, 255, 255).",
            "hint": ".pill solo necesita background-color: var(--tono); color: rgb(255, 255, 255);.",
            "initialCode": ".panel {\n  /* Token base --tono */\n}\n\n.panel.peligro {\n  /* Redefinición local de --tono */\n}\n\n.pill {\n  /* Única regla de estilo para ambos botones */\n}",
            "expectedOutput": "getComputedStyle('#b-info').backgroundColor === 'rgb(2, 132, 199)'\ngetComputedStyle('#b-err').backgroundColor === 'rgb(220, 38, 38)'\ngetComputedStyle('#b-err').color === 'rgb(255, 255, 255)'",
            "previewHtml": "<div class=\"panel\"><button id=\"b-info\" class=\"pill\">Info</button></div><div class=\"panel peligro\"><button id=\"b-err\" class=\"pill\">Borrar</button></div>",
            "referenceSolution": "#b-info { background-color: rgb(2, 132, 199); }\n#b-err { background-color: rgb(220, 38, 38); color: rgb(255, 255, 255); }",
            "mustContain": [
              "background-color:",
              "color:"
            ],
            "mustNotContain": [
              ".peligro .pill"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#b-info",
                  "property": "background-color",
                  "valueIncludes": "rgb(2, 132, 199)"
                },
                {
                  "selector": "#b-err",
                  "property": "background-color",
                  "valueIncludes": "rgb(220, 38, 38)"
                },
                {
                  "selector": "#b-err",
                  "property": "color",
                  "valueIncludes": "rgb(255, 255, 255)"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Temas claro y oscuro sincronizados (color-scheme, @media (prefers-color-scheme), función light-dark())",
      "type": "EXERCISE_GUIDED",
      "xpReward": 180,
      "content": {
        "context": "Un modo oscuro mal implementado deja barras de desplazamiento blancas brillantes o controles nativos ilegibles junto a un fondo oscuro, o exige duplicar cientos de líneas CSS. Combinar tokens semánticos, color-scheme y light-dark() mantiene la interfaz coherente y fácil de alternar manualmente o según el sistema operativo.",
        "theory": "Un sistema de temas claro/oscuro robusto se construye en tres capas: 1. Propiedad color-scheme: declarar :root { color-scheme: light dark; } informa al navegador que la página soporta ambos esquemas, adaptando automáticamente barras de desplazamiento, checkboxes, fondos de formulario y el color de lienzo por defecto. Para forzar un tema específico en un bloque (o en todo :root al pulsar un interruptor) se asigna color-scheme: dark; o color-scheme: light;. 2. Tokens semánticos + @media (prefers-color-scheme: dark): en lugar de nombrar variables --blanco o --negro, se nombran por intención (--superficie, --texto, --borde). Dentro de @media (prefers-color-scheme: dark) { :root { --superficie: #0f172a; --texto: #f8fafc; } } se reasignan automáticamente cuando el sistema operativo está en modo oscuro. 3. Función moderna light-dark(valorClaro, valorOscuro): disponible una vez declarado color-scheme: light dark; (o light / dark), permite declarar ambos valores en una sola línea: --superficie: light-dark(#ffffff, #0f172a); El navegador resuelve dinámicamente el primer valor si color-scheme efectivo es claro, o el segundo si es oscuro.",
        "comparison": "- Usar light-dark() sin declarar color-scheme: si el elemento o :root no tiene color-scheme: light dark (o dark/light), light-dark() siempre devuelve el valor claro y nunca cambia. - Invertir colores puros (#ffffff ↔ #000000) sin ajustar elevación ni contraste: el negro puro #000 con texto #fff genera halo visual; en modo oscuro suele preferirse gris pizarra profundo (#0b1120 / #0f172a) y texto ligeramente suavizado (#f1f5f9). - Olvidar que el selector manual debe vencer o convivir con la media query: si un usuario fuerza [data-theme=\"light\"], esa regla debe fijar color-scheme: light; y los tokens correspondientes para respetar su elección manual.",
        "instructions": "Sincronizar los controles nativos del navegador (scrollbars, <input>, <select>) mediante color-scheme, adaptar tokens semánticos con @media (prefers-color-scheme: dark) o clases/atributos explícitos ([data-theme=\"dark\"]) y simplificar pares claro/oscuro con la función CSS moderna light-dark().",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<section id=\"claro\" class=\"zona\" data-theme=\"light\">Claro</section><section id=\"oscuro\" class=\"zona\" data-theme=\"dark\">Oscuro</section>",
        "examples": [
          {
            "id": "css-u3-l4-example-1",
            "title": "Pares semánticos con light-dark() y color-scheme",
            "explanation": "HTML de laboratorio: <section id=\"claro\" class=\"zona\" data-theme=\"light\">Claro</section><section id=\"oscuro\" class=\"zona\" data-theme=\"dark\">Oscuro</section>",
            "code": ".zona {\n  color-scheme: light dark;\n  --fondo: light-dark(rgb(248, 250, 252), rgb(15, 23, 42));\n  --tinta: light-dark(rgb(15, 23, 42), rgb(248, 250, 252));\n  background-color: var(--fondo);\n  color: var(--tinta);\n}\n\n.zona[data-theme=\"light\"] {\n  color-scheme: light;\n}\n\n.zona[data-theme=\"dark\"] {\n  color-scheme: dark;\n}",
            "expectedOutput": "getComputedStyle('#claro').backgroundColor === 'rgb(248, 250, 252)'\ngetComputedStyle('#claro').color === 'rgb(15, 23, 42)'\ngetComputedStyle('#oscuro').backgroundColor === 'rgb(15, 23, 42)'\ngetComputedStyle('#oscuro').color === 'rgb(248, 250, 252)'",
            "previewHtml": "<section id=\"claro\" class=\"zona\" data-theme=\"light\">Claro</section><section id=\"oscuro\" class=\"zona\" data-theme=\"dark\">Oscuro</section>"
          },
          {
            "id": "css-u3-l4-example-2",
            "title": "Media query @media (prefers-color-scheme: dark) con tokens",
            "explanation": "HTML de laboratorio: <main id=\"app\" class=\"pantalla\">Contenido</main>",
            "code": ":root {\n  color-scheme: light dark;\n  --ui-bg: rgb(255, 255, 255);\n  --ui-fg: rgb(30, 41, 59);\n}\n\n@media (prefers-color-scheme: dark) {\n  :root {\n    --ui-bg: rgb(17, 24, 39);\n    --ui-fg: rgb(243, 244, 246);\n  }\n}\n\n.pantalla {\n  background-color: var(--ui-bg);\n  color: var(--ui-fg);\n}",
            "expectedOutput": "mediaRuleExists('(prefers-color-scheme: dark)') === true\ngetComputedStyle('#app').backgroundColor === (prefersDark ? 'rgb(17, 24, 39)' : 'rgb(255, 255, 255)')",
            "previewHtml": "<main id=\"app\" class=\"pantalla\">Contenido</main>"
          }
        ],
        "exercises": [
          {
            "id": "css-u3-l4-ex1",
            "title": "Activar color-scheme dual en la raíz",
            "prompt": "Sobre <html id=\"raiz\"><input id=\"campo\" type=\"text\"></html>, configura :root para indicar soporte dual de esquema claro y oscuro (color-scheme: light dark;).",
            "hint": "Escribe color-scheme: light dark; dentro de :root.",
            "initialCode": ":root {\n  /* Declara soporte claro y oscuro */\n}",
            "expectedOutput": "getComputedStyle(document.documentElement).colorScheme === 'light dark'",
            "previewHtml": "Sobre <html id=\"raiz\"><input id=\"campo\" type=\"text\"></html>",
            "referenceSolution": ":root { color-scheme: light dark; }",
            "mustContain": [
              "color-scheme:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ":root",
                  "property": "color-scheme",
                  "valueIncludes": "light dark"
                }
              ]
            }
          },
          {
            "id": "css-u3-l4-ex2",
            "title": "Estilizar tarjeta adaptable con light-dark()",
            "prompt": "Sobre <div id=\"card-l\" class=\"card\" style=\"color-scheme: light;\">A</div><div id=\"card-d\" class=\"card\" style=\"color-scheme: dark;\">B</div>, estiliza .card usando light-dark() para que background-color sea rgb(255, 255, 255) en claro y rgb(15, 23, 42) en oscuro, y color sea rgb(15, 23, 42) en claro y rgb(241, 245, 249) en oscuro.",
            "hint": "background-color: light-dark(rgb(255, 255, 255), rgb(15, 23, 42));.",
            "initialCode": ".card {\n  /* background-color y color usando light-dark() */\n}",
            "expectedOutput": "getComputedStyle('#card-l').backgroundColor === 'rgb(255, 255, 255)'\ngetComputedStyle('#card-l').color === 'rgb(15, 23, 42)'\ngetComputedStyle('#card-d').backgroundColor === 'rgb(15, 23, 42)'\ngetComputedStyle('#card-d').color === 'rgb(241, 245, 249)'",
            "previewHtml": "<div id=\"card-l\" class=\"card\" style=\"color-scheme: light;\">A</div><div id=\"card-d\" class=\"card\" style=\"color-scheme: dark;\">B</div>",
            "referenceSolution": "#card-l { background-color: rgb(255, 255, 255); color: rgb(15, 23, 42); }\n#card-d { background-color: rgb(15, 23, 42); color: rgb(241, 245, 249); }",
            "mustContain": [
              "background-color:",
              "color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#card-l",
                  "property": "background-color",
                  "valueIncludes": "rgb(255, 255, 255)"
                },
                {
                  "selector": "#card-l",
                  "property": "color",
                  "valueIncludes": "rgb(15, 23, 42)"
                },
                {
                  "selector": "#card-d",
                  "property": "background-color",
                  "valueIncludes": "rgb(15, 23, 42)"
                },
                {
                  "selector": "#card-d",
                  "property": "color",
                  "valueIncludes": "rgb(241, 245, 249)"
                }
              ]
            }
          },
          {
            "id": "css-u3-l4-ex3",
            "title": "Corregir light-dark() bloqueado por falta de color-scheme",
            "prompt": "Sobre <section id=\"preview\" class=\"vista\" data-modo=\"oscuro\">Vista previa</section>, la regla .vista[data-modo=\"oscuro\"] olvidó establecer color-scheme: dark; y light-dark() sigue mostrando blanco. Corrígela para que resuelva a fondo rgb(30, 41, 59) y texto rgb(248, 250, 252).",
            "hint": "Añade color-scheme: dark; dentro de .vista[data-modo=\"oscuro\"].",
            "initialCode": ".vista {\n  color-scheme: light;\n  background-color: light-dark(rgb(255, 255, 255), rgb(30, 41, 59));\n  color: light-dark(rgb(15, 23, 42), rgb(248, 250, 252));\n}\n\n.vista[data-modo=\"oscuro\"] {\n  /* Falta activar el esquema oscuro aquí */\n}",
            "expectedOutput": "getComputedStyle('#preview').colorScheme === 'dark'\ngetComputedStyle('#preview').backgroundColor === 'rgb(30, 41, 59)'\ngetComputedStyle('#preview').color === 'rgb(248, 250, 252)'",
            "previewHtml": "<section id=\"preview\" class=\"vista\" data-modo=\"oscuro\">Vista previa</section>",
            "referenceSolution": "#preview { color-scheme: dark; background-color: rgb(30, 41, 59); color: rgb(248, 250, 252); }",
            "mustContain": [
              "color-scheme:",
              "background-color:",
              "color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#preview",
                  "property": "color-scheme",
                  "valueIncludes": "dark"
                },
                {
                  "selector": "#preview",
                  "property": "background-color",
                  "valueIncludes": "rgb(30, 41, 59)"
                },
                {
                  "selector": "#preview",
                  "property": "color",
                  "valueIncludes": "rgb(248, 250, 252)"
                }
              ]
            }
          },
          {
            "id": "css-u3-l4-ex4",
            "title": "Sistema dual sincronizado con tokens, @media (prefers-color-scheme: dark) y selector manual",
            "prompt": "Sobre <div id=\"tema-auto\" class=\"superficie\">Auto</div><div id=\"tema-forzado\" class=\"superficie\" data-theme=\"dark\">Oscuro</div>, declara en :root color-scheme: light dark; --bg: rgb(255, 255, 255); --fg: rgb(15, 23, 42); --borde: rgb(203, 213, 225);. Añade @media (prefers-color-scheme: dark) redefiniendo esos tokens en :root (rgb(15, 23, 42), rgb(248, 250, 252), rgb(51, 65, 85)), añade [data-theme=\"dark\"] con color-scheme: dark y los mismos valores oscuros, y estiliza .superficie consumiendo los tres tokens.",
            "hint": "Usa border: 1px solid var(--borde); dentro de .superficie.",
            "initialCode": ":root {\n  /* color-scheme y tokens claros */\n}\n\n@media (prefers-color-scheme: dark) {\n  /* Redefinición automática en :root */\n}\n\n[data-theme=\"dark\"] {\n  /* Redefinición manual y color-scheme: dark */\n}\n\n.superficie {\n  /* background-color, color y border usando var() */\n}",
            "expectedOutput": "mediaRuleExists('(prefers-color-scheme: dark)') === true\ngetComputedStyle('#tema-forzado').backgroundColor === 'rgb(15, 23, 42)'\ngetComputedStyle('#tema-forzado').color === 'rgb(248, 250, 252)'\ngetComputedStyle('#tema-forzado').borderTopColor === 'rgb(51, 65, 85)'",
            "previewHtml": "<div id=\"tema-auto\" class=\"superficie\">Auto</div><div id=\"tema-forzado\" class=\"superficie\" data-theme=\"dark\">Oscuro</div>",
            "referenceSolution": "#tema-forzado { background-color: rgb(15, 23, 42); color: rgb(248, 250, 252); border-top-color: rgb(51, 65, 85); }",
            "mustContain": [
              "background-color:",
              "color:",
              "border-top-color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#tema-forzado",
                  "property": "background-color",
                  "valueIncludes": "rgb(15, 23, 42)"
                },
                {
                  "selector": "#tema-forzado",
                  "property": "color",
                  "valueIncludes": "rgb(248, 250, 252)"
                },
                {
                  "selector": "#tema-forzado",
                  "property": "border-top-color",
                  "valueIncludes": "rgb(51, 65, 85)"
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluación: Color, tipografía y temas visuales",
    "description": "Examen práctico y teórico de Color, tipografía y temas visuales.",
    "passingScore": 70,
    "xpReward": 250,
    "theoryQuestions": [
      {
        "id": "css-u3-q1",
        "prompt": "¿Cuál es la diferencia práctica entre background-color: rgb(15 23 42 / 0.4); y opacity: 0.4; en una tarjeta con texto?",
        "options": [
          "A: opacity: 0.4 vuelve semitransparente tanto el fondo como el texto y los hijos; el canal alfa afecta únicamente al fondo.",
          "B: Son exactamente equivalentes en el navegador.",
          "C: rgb(... / 0.4) atenúa también el texto del elemento.",
          "D: opacity solo funciona en bordes."
        ],
        "correctIndex": 0,
        "explanation": "opacity crea un grupo de composición semitransparente para toda la caja y sus descendientes, mientras el canal alfa aplica solo a la propiedad de color donde aparece."
      },
      {
        "id": "css-u3-q2",
        "prompt": "¿Qué ventaja principal ofrece oklch() frente a hsl() al construir paletas de interfaz?",
        "options": [
          "A: Funciona sin comas ni paréntesis.",
          "B: Solo admite tonos grises.",
          "C: Mantiene uniforme la luminosidad percibida al cambiar el matiz, evitando que un amarillo parezca mucho más brillante que un azul con el mismo porcentaje.",
          "D: Aumenta automáticamente el tamaño de fuente."
        ],
        "correctIndex": 0,
        "explanation": "oklch() está diseñado en un espacio perceptual uniforme donde el primer componente (L) corresponde al brillo real percibido por el ojo humano."
      },
      {
        "id": "css-u3-q3",
        "prompt": "¿Por qué conviene declarar line-height: 1.5; (sin unidad) en body en lugar de line-height: 24px;?",
        "options": [
          "A: Porque line-height en px es inválido en CSS3.",
          "B: Porque los elementos hijos heredan el factor 1.5 y lo multiplican por su propio font-size, evitando que encabezados grandes queden aplastados en 24px.",
          "C: Porque reduce a la mitad el ancho del documento.",
          "D: Porque activa text-wrap: balance."
        ],
        "correctIndex": 0,
        "explanation": "Con valores con unidad fija (24px) o relativa (1.5em), se hereda el valor ya calculado en píxeles; sin unidad se hereda la proporción."
      },
      {
        "id": "css-u3-q4",
        "prompt": "Si --color-borde no está definida en el elemento ni en sus ancestros, ¿qué produce border-color: var(--color-borde, #94a3b8);?",
        "options": [
          "A: Ignora toda la regla por variable faltante.",
          "B: Pinta el borde de negro puro.",
          "C: Lanza un error de sintaxis CSS.",
          "D: Aplica el valor de respaldo #94a3b8."
        ],
        "correctIndex": 0,
        "explanation": "El segundo parámetro de var(--nombre, respaldo) actúa como valor alternativo cuando la propiedad personalizada no está definida."
      },
      {
        "id": "css-u3-q5",
        "prompt": "¿Qué propiedad debe estar configurada para que la función light-dark(#fff, #111) alterne entre ambos colores?",
        "options": [
          "A: text-wrap",
          "B: color-scheme (por ejemplo light dark, light o dark)",
          "C: font-weight",
          "D: box-sizing"
        ],
        "correctIndex": 0,
        "explanation": "light-dark() consulta el esquema de color efectivo resuelto por color-scheme en el elemento o heredado desde :root."
      },
      {
        "id": "css-u3-q6",
        "prompt": "¿Para qué tipo de contenido está pensado text-wrap: balance?",
        "options": [
          "A: Tablas financieras de 500 filas.",
          "B: Código fuente en <pre>.",
          "C: Titulares y textos breves (habitualmente hasta ~6 líneas) para equilibrar la longitud de cada renglón y evitar palabras huérfanas.",
          "D: Listas horizontales de imágenes."
        ],
        "correctIndex": 0,
        "explanation": "text-wrap: balance calcula particiones armónicas en títulos cortos sin penalizar el rendimiento de bloques extensos."
      }
    ],
    "practicalTasks": [
      {
        "id": "css-u3-p1",
        "title": "Tokens de lectura tipográfica y contraste en :root",
        "prompt": "Sobre <article id=\"post\" class=\"articulo\"><h1 id=\"tit\" style=\"font-size: 32px;\">Guía</h1><p id=\"cuerpo\" style=\"font-size: 16px;\">Texto</p></article>, declara en :root --bg-doc: rgb(255 255 255); y --fg-doc: rgb(15 23 42);, aplícalos a .articulo junto con line-height: 1.6, y da a h1 line-height: 1.2, font-weight: 700 y text-wrap: balance.",
        "hint": "32 × 1.2 = 38.4 y 16 × 1.6 = 25.6.",
        "initialCode": ":root {\n  /* Tokens --bg-doc y --fg-doc */\n}\n\n.articulo {\n  /* Usa los tokens y line-height 1.6 */\n}\n\n.articulo h1 {\n  /* line-height 1.2, peso 700 y balance */\n}",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "Sobre <article id=\"post\" class=\"articulo\"><h1 id=\"tit\" style=\"font-size: 32px;\">Guía</h1><p id=\"cuerpo\" style=\"font-size: 16px;\">Texto</p></article>",
        "referenceSolution": ":root { --bg-doc: rgb(255 255 255); --fg-doc: rgb(15 23 42); }\n.articulo { background-color: var(--bg-doc); color: var(--fg-doc); line-height: 1.6; }\nh1 { line-height: 1.2; font-weight: 700; text-wrap: balance; }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ":root",
              "property": "--bg-doc",
              "valueIncludes": "rgb(255 255 255)"
            },
            {
              "selector": ":root",
              "property": "--fg-doc",
              "valueIncludes": "rgb(15 23 42)"
            },
            {
              "selector": ".articulo",
              "property": "background-color",
              "valueIncludes": "var(--bg-doc)"
            },
            {
              "selector": ".articulo",
              "property": "color",
              "valueIncludes": "var(--fg-doc)"
            },
            {
              "selector": ".articulo",
              "property": "line-height",
              "valueIncludes": "1.6"
            },
            {
              "selector": "h1",
              "property": "line-height",
              "valueIncludes": "1.2"
            },
            {
              "selector": "h1",
              "property": "font-weight",
              "valueIncludes": "700"
            },
            {
              "selector": "h1",
              "property": "text-wrap",
              "valueIncludes": "balance"
            }
          ]
        },
        "mustContain": [
          "--bg-doc:",
          "--fg-doc:",
          "background-color:",
          "color:",
          "line-height:",
          "font-weight:",
          "text-wrap:"
        ],
        "mustNotContain": [
          "25.6px",
          "38.4px"
        ]
      },
      {
        "id": "css-u3-p2",
        "title": "Botón translúcido con oklch() y canal alfa",
        "prompt": "Sobre <div class=\"barra\"><button id=\"b-alerta\" class=\"aviso-btn\">Revisar</button></div>, estiliza .aviso-btn con background-color: rgb(239 68 68 / 0.15), color: oklch(40% 0.16 25) y border: 1px solid oklch(55% 0.18 25), manteniendo opacity: 1.",
        "hint": "Usa espacios y / dentro de rgb(...).",
        "initialCode": ".aviso-btn {\n  /* Canal alfa en rgb y colores oklch */\n}",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "Sobre <div class=\"barra\"><button id=\"b-alerta\" class=\"aviso-btn\">Revisar</button></div>",
        "referenceSolution": ".aviso-btn { background-color: rgb(239 68 68 / 0.15); color: oklch(40% 0.16 25); border: 1px solid oklch(55% 0.18 25); opacity: 1; }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ".aviso-btn",
              "property": "background-color",
              "valueIncludes": "rgb(239 68 68 / 0.15)"
            },
            {
              "selector": ".aviso-btn",
              "property": "color",
              "valueIncludes": "oklch(40%0.16 25)"
            },
            {
              "selector": ".aviso-btn",
              "property": "border",
              "valueIncludes": "1px solid oklch(55%0.18 25)"
            },
            {
              "selector": ".aviso-btn",
              "property": "opacity",
              "valueIncludes": "1"
            }
          ]
        },
        "mustContain": [
          "background-color:",
          "color:",
          "border:",
          "opacity:"
        ],
        "mustNotContain": []
      },
      {
        "id": "css-u3-p3",
        "title": "Tarjeta dual con light-dark() y tokens locales",
        "prompt": "Sobre <section id=\"caja-c\" class=\"panel\" data-mode=\"light\">Claro</section><section id=\"caja-o\" class=\"panel\" data-mode=\"dark\">Oscuro</section>, configura .panel con color-scheme: light dark, --panel-bg: light-dark(rgb(241, 245, 249), rgb(30, 41, 59)), --panel-fg: light-dark(rgb(15, 23, 42), rgb(248, 250, 252)) y aplícalos a background-color y color. Añade reglas para [data-mode=\"light\"] (color-scheme: light) y [data-mode=\"dark\"] (color-scheme: dark).",
        "hint": "Cambia únicamente color-scheme en [data-mode=\"light\"] y [data-mode=\"dark\"].",
        "initialCode": "/* Configura .panel con light-dark() y los atributos data-mode */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "Sobre <section id=\"caja-c\" class=\"panel\" data-mode=\"light\">Claro</section><section id=\"caja-o\" class=\"panel\" data-mode=\"dark\">Oscuro</section>",
        "referenceSolution": ".panel { color-scheme: light dark; --panel-bg: light-dark(rgb(241, 245, 249), rgb(30, 41, 59)); --panel-fg: light-dark(rgb(15, 23, 42), rgb(248, 250, 252)); background-color: var(--panel-bg); color: var(--panel-fg); }\n.panel[data-mode=\"light\"] { color-scheme: light; }\n.panel[data-mode=\"dark\"] { color-scheme: dark; }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ".panel",
              "property": "color-scheme",
              "valueIncludes": "light dark"
            },
            {
              "selector": ".panel",
              "property": "--panel-bg",
              "valueIncludes": "light-dark(rgb(241, 245, 249), rgb(30, 41, 59))"
            },
            {
              "selector": ".panel",
              "property": "--panel-fg",
              "valueIncludes": "light-dark(rgb(15, 23, 42), rgb(248, 250, 252))"
            },
            {
              "selector": ".panel",
              "property": "background-color",
              "valueIncludes": "var(--panel-bg)"
            },
            {
              "selector": ".panel",
              "property": "color",
              "valueIncludes": "var(--panel-fg)"
            },
            {
              "selector": ".panel[data-mode=\"light\"]",
              "property": "color-scheme",
              "valueIncludes": "light"
            },
            {
              "selector": ".panel[data-mode=\"dark\"]",
              "property": "color-scheme",
              "valueIncludes": "dark"
            }
          ]
        },
        "mustContain": [
          "color-scheme:",
          "--panel-bg:",
          "--panel-fg:",
          "background-color:",
          "color:"
        ],
        "mustNotContain": [
          "#caja-c",
          "#caja-o"
        ]
      }
    ]
  }
} as unknown as SectionSeed;
