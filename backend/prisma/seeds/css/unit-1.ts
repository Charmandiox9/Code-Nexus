import type { SectionSeed } from '../types';

export const unit1 = {
  "concept": {
    "slug": "fundamentos-y-cascada",
    "title": "Fundamentos y cascada",
    "description": "Unidad 1: Fundamentos y cascada.",
    "orderIndex": 1
  },
  "lessons": [
    {
      "title": "Reglas CSS, selectores básicos (elemento, .clase, #id) y agrupación",
      "type": "INTRO",
      "xpReward": 100,
      "content": {
        "context": "Cuando maquetas la interfaz de una aplicación real, necesitas distinguir entre estilos globales de etiqueta (como todos los párrafos), estilos reutilizables para componentes (como .tarjeta o .badge) e identificadores puntuales de anclaje sin repetir código ni sobrecargar las reglas.",
        "theory": "Una hoja de estilos CSS se compone de reglas. Cada regla empieza con un selector (que apunta a uno o varios nodos del DOM) seguido de un bloque de declaraciones encerrado entre llaves { ... }. Dentro del bloque van pares propiedad: valor; separados por dos puntos y cerrados con punto y coma. Los tres selectores básicos fundamentales son: - Selector de tipo (elemento): coincide con todas las etiquetas HTML de ese nombre, por ejemplo p { color: #1f2937; } o h1 { font-size: 32px; }. Es útil para establecer estilos base coherentes. - Selector de clase (.clase): coincide con cualquier elemento cuyo atributo class incluya ese token, por ejemplo .aviso { background-color: #fef3c7; }. Es la herramienta principal de arquitectura porque es reutilizable y combinable (class=\"btn primario\"). - Selector de identificador (#id): coincide con el único elemento que tenga ese id, por ejemplo #encabezado-principal. Conviene reservarlo para anclas o regiones únicas y evitar estilizar componentes repetibles con #id por su alta especificidad. Cuando varios selectores comparten exactamente las mismas declaraciones, puedes agruparlos separados por comas (h1, h2, .titulo-seccion { color: #0f172a; }). Si un selector dentro de una lista clásica contiene un error sintáctico, la regla completa se invalida en navegadores tradicionales, por lo que conviene verificar la puntuación cuidadosamente.",
        "comparison": "- Omitir el punto . o la almohadilla #: escribir tarjeta { ... } busca una etiqueta <tarjeta> inexistente en lugar de .tarjeta. - Olvidar el punto y coma ; final: si falta ; entre dos declaraciones seguidas, el motor CSS descarta la segunda línea o ambas por error de análisis. - Abusar de #id para botones o tarjetas repetidas: en HTML válido los id son únicos y las reglas #id son difíciles de sobrescribir después.",
        "instructions": "Comprender la anatomía exacta de una regla CSS (selector, bloque de declaraciones, propiedad y valor), distinguir cuándo aplicar selectores de tipo, clase e identificador y agrupar selectores equivalentes sin duplicar declaraciones.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<header id=\"cabecera\"><h1>Panel</h1><p class=\"lead\">Estado operativo</p><p>Detalle técnico</p></header>",
        "examples": [
          {
            "id": "css-u1-l1-example-1",
            "title": "Reglas base por etiqueta y clase reutilizable",
            "explanation": "HTML de laboratorio: <header id=\"cabecera\"><h1>Panel</h1><p class=\"lead\">Estado operativo</p><p>Detalle técnico</p></header>",
            "code": "#cabecera {\n  background-color: rgb(15, 23, 42);\n}\n\nh1 {\n  color: rgb(248, 250, 252);\n}\n\n.lead {\n  color: rgb(56, 189, 248);\n}",
            "expectedOutput": "getComputedStyle('#cabecera').backgroundColor === 'rgb(15, 23, 42)'\ngetComputedStyle('h1').color === 'rgb(248, 250, 252)'\ngetComputedStyle('.lead').color === 'rgb(56, 189, 248)'",
            "previewHtml": "<header id=\"cabecera\"><h1>Panel</h1><p class=\"lead\">Estado operativo</p><p>Detalle técnico</p></header>"
          },
          {
            "id": "css-u1-l1-example-2",
            "title": "Agrupación de selectores y comentarios",
            "explanation": "HTML de laboratorio: <h2>Métricas</h2><h3>Activas</h3><p class=\"nota\">Actualizado</p>",
            "code": "/* Agrupación para compartir tipografía de color uniforme */\nh2,\nh3,\n.nota {\n  color: rgb(30, 41, 59);\n  font-style: normal;\n}\n\n.nota {\n  background-color: rgb(226, 232, 240);\n}",
            "expectedOutput": "getComputedStyle('h2').color === 'rgb(30, 41, 59)'\ngetComputedStyle('h3').color === 'rgb(30, 41, 59)'\ngetComputedStyle('.nota').backgroundColor === 'rgb(226, 232, 240)'",
            "previewHtml": "<h2>Métricas</h2><h3>Activas</h3><p class=\"nota\">Actualizado</p>"
          }
        ],
        "exercises": [
          {
            "id": "css-u1-l1-ex1",
            "title": "Pintar párrafos con selector de tipo",
            "prompt": "Sobre el HTML <article><h2>Bitácora</h2><p>Servicio activo</p></article>, estiliza todos los elementos p para que tengan color rgb(51, 65, 85) (#334155).",
            "hint": "Usa el selector p { color: #334155; } sin punto ni almohadilla.",
            "initialCode": "/* Estiliza la etiqueta p */",
            "expectedOutput": "getComputedStyle('p').color === 'rgb(51, 65, 85)'",
            "previewHtml": "<article><h2>Bitácora</h2><p>Servicio activo</p></article>",
            "referenceSolution": "p { color: rgb(51, 65, 85); }",
            "mustContain": [
              "color:"
            ],
            "mustNotContain": [
              ".p",
              "#p"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "p",
                  "property": "color",
                  "valueIncludes": "rgb(51, 65, 85)"
                }
              ]
            }
          },
          {
            "id": "css-u1-l1-ex2",
            "title": "Estilizar insignia reutilizable por clase",
            "prompt": "Sobre <div class=\"fila\"><span class=\"etiqueta\">Estable</span><span>Normal</span></div>, asigna a .etiqueta fondo rgb(220, 252, 231) (#dcfce7) y texto rgb(22, 101, 52) (#166534).",
            "hint": "Escribe background-color: #dcfce7; y color: #166534; dentro de .etiqueta.",
            "initialCode": ".etiqueta {\n  /* Define background-color y color */\n}",
            "expectedOutput": "getComputedStyle('.etiqueta').backgroundColor === 'rgb(220, 252, 231)'\ngetComputedStyle('.etiqueta').color === 'rgb(22, 101, 52)'",
            "previewHtml": "<div class=\"fila\"><span class=\"etiqueta\">Estable</span><span>Normal</span></div>",
            "referenceSolution": ".etiqueta { background-color: rgb(220, 252, 231); color: rgb(22, 101, 52); }",
            "mustContain": [
              "background-color:",
              "color:"
            ],
            "mustNotContain": [
              "span {"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": ".etiqueta",
                  "property": "background-color",
                  "valueIncludes": "rgb(220, 252, 231)"
                },
                {
                  "selector": ".etiqueta",
                  "property": "color",
                  "valueIncludes": "rgb(22, 101, 52)"
                }
              ]
            }
          },
          {
            "id": "css-u1-l1-ex3",
            "title": "Corregir selector de identificador y sintaxis rota",
            "prompt": "Sobre <section id=\"banner-alerta\"><p>Mantenimiento programado</p></section>, el código inicial falla porque usa .banner-alerta en vez de #banner-alerta y omite un punto y coma. Corrígelo para aplicar fondo rgb(254, 243, 199) y texto rgb(146, 64, 14).",
            "hint": "Cambia el punto inicial por # y agrega ; al final de la línea background-color: #fef3c7;.",
            "initialCode": ".banner-alerta {\n  background-color: #fef3c7\n  color: #92400e;\n}",
            "expectedOutput": "getComputedStyle('#banner-alerta').backgroundColor === 'rgb(254, 243, 199)'\ngetComputedStyle('#banner-alerta').color === 'rgb(146, 64, 14)'",
            "previewHtml": "<section id=\"banner-alerta\"><p>Mantenimiento programado</p></section>",
            "referenceSolution": "#banner-alerta { background-color: rgb(254, 243, 199); color: rgb(146, 64, 14); }",
            "mustContain": [
              "background-color:",
              "color:"
            ],
            "mustNotContain": [
              ".banner-alerta"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#banner-alerta",
                  "property": "background-color",
                  "valueIncludes": "rgb(254, 243, 199)"
                },
                {
                  "selector": "#banner-alerta",
                  "property": "color",
                  "valueIncludes": "rgb(146, 64, 14)"
                }
              ]
            }
          },
          {
            "id": "css-u1-l1-ex4",
            "title": "Agrupación de encabezados y subtítulo",
            "prompt": "Sobre <main><h1>Módulo</h1><h2>Resumen</h2><p class=\"subtitulo\">Versión 2</p><footer id=\"pie\">Fin</footer></main>, agrupa h1, h2, .subtitulo en una sola regla con color rgb(15, 23, 42) y define #pie con texto rgb(100, 116, 139).",
            "hint": "Usa h1, h2, .subtitulo { color: #0f172a; } y #pie { color: #64748b; }.",
            "initialCode": "/* Agrupa h1, h2 y .subtitulo aquí */\n\n#pie {\n  /* Color para el pie */\n}",
            "expectedOutput": "getComputedStyle('h1').color === 'rgb(15, 23, 42)'\ngetComputedStyle('h2').color === 'rgb(15, 23, 42)'\ngetComputedStyle('.subtitulo').color === 'rgb(15, 23, 42)'\ngetComputedStyle('#pie').color === 'rgb(100, 116, 139)'",
            "previewHtml": "<main><h1>Módulo</h1><h2>Resumen</h2><p class=\"subtitulo\">Versión 2</p><footer id=\"pie\">Fin</footer></main>",
            "referenceSolution": "h1 { color: rgb(15, 23, 42); }\nh2 { color: rgb(15, 23, 42); }\n.subtitulo { color: rgb(15, 23, 42); }\n#pie { color: rgb(100, 116, 139); }",
            "mustContain": [
              "color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "h1",
                  "property": "color",
                  "valueIncludes": "rgb(15, 23, 42)"
                },
                {
                  "selector": "h2",
                  "property": "color",
                  "valueIncludes": "rgb(15, 23, 42)"
                },
                {
                  "selector": ".subtitulo",
                  "property": "color",
                  "valueIncludes": "rgb(15, 23, 42)"
                },
                {
                  "selector": "#pie",
                  "property": "color",
                  "valueIncludes": "rgb(100, 116, 139)"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Combinadores y selectores de atributo ( , >, +, ~, [attr=\"val\"])",
      "type": "EXERCISE_GUIDED",
      "xpReward": 120,
      "content": {
        "context": "En formularios, menús multinivel o tablas de datos, llenar cada etiqueta con clases redundantes vuelve frágil el HTML. Usar combinadores (>, +) y selectores de atributo ([type=\"email\"], [aria-expanded=\"true\"]) mantiene el marcado limpio y expresivo.",
        "theory": "Los combinadores expresan relaciones jerárquicas entre dos selectores simples: - Descendiente (A B): selecciona cualquier B contenido dentro de A, sin importar cuántos niveles abajo esté. - Hijo directo (A > B): selecciona únicamente los B cuyo padre inmediato es A. Evita filtraciones hacia listas o tarjetas anidadas. - Hermano adyacente (A + B): selecciona a B solo si aparece inmediatamente después de A bajo el mismo padre (por ejemplo h2 + p para estilizar el primer párrafo tras un título). - Hermanos generales (A ~ B): selecciona a todos los B que siguen a A dentro del mismo padre. Los selectores de atributo apuntan a nodos según sus atributos HTML y valores: - [disabled]: presencia del atributo, sin importar valor. - [type=\"submit\"]: coincidencia exacta del valor. - [href^=\"https\"]: el valor empieza con \"https\". - [href$=\".pdf\"]: el valor termina en \".pdf\". - [data-estado=\"error\"]: el valor contiene la subcadena \"error\".",
        "comparison": "- Confundir A B con A > B: usar .menu li afecta submenús internos; .menu > li restringe el estilo al primer nivel. - Esperar que + mire hacia atrás: los combinadores + y ~ solo avanzan hacia hermanos posteriores en el orden del DOM, nunca hacia elementos anteriores. - Olvidar la distinción de espacios: a.activo significa un <a> con clase activo, mientras a .activo (con espacio) busca un elemento .activo dentro de <a>.",
        "instructions": "Seleccionar elementos según su posición estructural en el árbol DOM (descendientes, hijos directos, hermano adyacente y hermanos posteriores) y según presencia o coincidencia parcial de atributos HTML sin añadir clases innecesarias.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<ul class=\"arbol\"><li id=\"nivel1\">Raíz<ul><li id=\"nivel2\">Subnodo</li></ul></li></ul>",
        "examples": [
          {
            "id": "css-u1-l2-example-1",
            "title": "Hijo directo vs descendiente en listas anidadas",
            "explanation": "HTML de laboratorio: <ul class=\"arbol\"><li id=\"nivel1\">Raíz<ul><li id=\"nivel2\">Subnodo</li></ul></li></ul>",
            "code": ".arbol > li {\n  color: rgb(30, 64, 175);\n}\n\n.arbol ul li {\n  color: rgb(100, 116, 139);\n}",
            "expectedOutput": "getComputedStyle('#nivel1').color === 'rgb(30, 64, 175)'\ngetComputedStyle('#nivel2').color === 'rgb(100, 116, 139)'",
            "previewHtml": "<ul class=\"arbol\"><li id=\"nivel1\">Raíz<ul><li id=\"nivel2\">Subnodo</li></ul></li></ul>"
          },
          {
            "id": "css-u1-l2-example-2",
            "title": "Combinador + y atributos [href^=\"https\"]",
            "explanation": "HTML de laboratorio: <h2>Sección</h2><p id=\"intro\">Primero</p><p id=\"cuerpo\">Segundo</p><a id=\"ext\" href=\"https://example.com\">Web</a>",
            "code": "h2 + p {\n  font-weight: 700;\n}\n\na[href^=\"https\"] {\n  color: rgb(4, 120, 87);\n}",
            "expectedOutput": "getComputedStyle('#intro').fontWeight === '700'\ngetComputedStyle('#cuerpo').fontWeight === '400'\ngetComputedStyle('#ext').color === 'rgb(4, 120, 87)'",
            "previewHtml": "<h2>Sección</h2><p id=\"intro\">Primero</p><p id=\"cuerpo\">Segundo</p><a id=\"ext\" href=\"https://example.com\">Web</a>"
          }
        ],
        "exercises": [
          {
            "id": "css-u1-l2-ex1",
            "title": "Resaltar solo hijos directos de una barra",
            "prompt": "Sobre <div class=\"panel\"><p id=\"directo\">Principal</p><div class=\"caja\"><p id=\"interno\">Anidado</p></div></div>, aplica color rgb(15, 118, 110) únicamente a los <p> hijos directos de .panel.",
            "hint": "Escribe .panel > p { color: #0f766e; }.",
            "initialCode": "/* Selecciona solo los p hijos directos de .panel */",
            "expectedOutput": "getComputedStyle('#directo').color === 'rgb(15, 118, 110)'\ngetComputedStyle('#interno').color !== 'rgb(15, 118, 110)'",
            "previewHtml": "<div class=\"panel\"><p id=\"directo\">Principal</p><div class=\"caja\"><p id=\"interno\">Anidado</p></div></div>",
            "referenceSolution": "#directo { color: rgb(15, 118, 110); }",
            "mustContain": [
              "color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#directo",
                  "property": "color",
                  "valueIncludes": "rgb(15, 118, 110)"
                }
              ]
            }
          },
          {
            "id": "css-u1-l2-ex2",
            "title": "Estilizar campos de entrada por atributo type",
            "prompt": "Sobre <form><input id=\"nombre\" type=\"text\"><input id=\"correo\" type=\"email\"></form>, asigna borde sólido de 2px color rgb(37, 99, 235) (#2563eb) solo al <input> con type=\"email\".",
            "hint": "Usa input[type=\"email\"] { border: 2px solid #2563eb; }.",
            "initialCode": "/* Estiliza únicamente input[type=\"email\"] */",
            "expectedOutput": "getComputedStyle('#correo').borderTopWidth === '2px'\ngetComputedStyle('#correo').borderTopColor === 'rgb(37, 99, 235)'\ngetComputedStyle('#nombre').borderTopColor !== 'rgb(37, 99, 235)'",
            "previewHtml": "<form><input id=\"nombre\" type=\"text\"><input id=\"correo\" type=\"email\"></form>",
            "referenceSolution": "#correo { border-top-width: 2px; border-top-color: rgb(37, 99, 235); }",
            "mustContain": [
              "border-top-width:",
              "border-top-color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#correo",
                  "property": "border-top-width",
                  "valueIncludes": "2px"
                },
                {
                  "selector": "#correo",
                  "property": "border-top-color",
                  "valueIncludes": "rgb(37, 99, 235)"
                }
              ]
            }
          },
          {
            "id": "css-u1-l2-ex3",
            "title": "Reparar selector de hermano adyacente y sufijo de archivo",
            "prompt": "Sobre <h3 id=\"titulo\">Docs</h3><p id=\"p1\">Resumen</p><p id=\"p2\">Extra</p><a id=\"doc\" href=\"guia.txt\">Texto</a>, el código actual tiñe ambos párrafos con ~ y falla en detectar el enlace .txt. Cámbialo para que solo #p1 tenga color: rgb(180, 83, 9) y los enlaces terminados en .txt tengan text-decoration-line: none.",
            "hint": "Reemplaza ~ por + y cambia ^= por $=\".txt\".",
            "initialCode": "h3 ~ p {\n  color: #b45309;\n}\n\na[href^=\"txt\"] {\n  text-decoration: none;\n}",
            "expectedOutput": "getComputedStyle('#p1').color === 'rgb(180, 83, 9)'\ngetComputedStyle('#p2').color !== 'rgb(180, 83, 9)'\ngetComputedStyle('#doc').textDecorationLine === 'none'",
            "previewHtml": "<h3 id=\"titulo\">Docs</h3><p id=\"p1\">Resumen</p><p id=\"p2\">Extra</p><a id=\"doc\" href=\"guia.txt\">Texto</a>",
            "referenceSolution": "#p1 { color: rgb(180, 83, 9); }\n#doc { text-decoration-line: none; }",
            "mustContain": [
              "color:",
              "text-decoration-line:"
            ],
            "mustNotContain": [
              "~"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#p1",
                  "property": "color",
                  "valueIncludes": "rgb(180, 83, 9)"
                },
                {
                  "selector": "#doc",
                  "property": "text-decoration-line",
                  "valueIncludes": "none"
                }
              ]
            }
          },
          {
            "id": "css-u1-l2-ex4",
            "title": "Lista de alertas filtradas por atributo y hermanos posteriores",
            "prompt": "Sobre <div class=\"feed\"><span class=\"marca\">Inicio</span><p id=\"a1\" data-nivel=\"critico-red\">Caída</p><p id=\"a2\" data-nivel=\"info\">OK</p></div>, aplica background-color: rgb(254, 226, 226) a todo <p> hermano posterior de .marca cuyo data-nivel contenga \"critico\", y aplica color: rgb(71, 85, 105) a todos los <p> hermanos posteriores de .marca.",
            "hint": "Combina .marca ~ p en la primera regla y .marca ~ p[data-nivel=\"critico\"] en la segunda.",
            "initialCode": "/* Todos los p posteriores a .marca */\n\n/* Solo los p posteriores cuyo data-nivel contenga \"critico\" */",
            "expectedOutput": "getComputedStyle('#a1').color === 'rgb(71, 85, 105)'\ngetComputedStyle('#a2').color === 'rgb(71, 85, 105)'\ngetComputedStyle('#a1').backgroundColor === 'rgb(254, 226, 226)'\ngetComputedStyle('#a2').backgroundColor !== 'rgb(254, 226, 226)'",
            "previewHtml": "<div class=\"feed\"><span class=\"marca\">Inicio</span><p id=\"a1\" data-nivel=\"critico-red\">Caída</p><p id=\"a2\" data-nivel=\"info\">OK</p></div>",
            "referenceSolution": "#a1 { color: rgb(71, 85, 105); background-color: rgb(254, 226, 226); }\n#a2 { color: rgb(71, 85, 105); }",
            "mustContain": [
              "color:",
              "background-color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#a1",
                  "property": "color",
                  "valueIncludes": "rgb(71, 85, 105)"
                },
                {
                  "selector": "#a2",
                  "property": "color",
                  "valueIncludes": "rgb(71, 85, 105)"
                },
                {
                  "selector": "#a1",
                  "property": "background-color",
                  "valueIncludes": "rgb(254, 226, 226)"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Pseudoclases de estado/estructura y pseudoelementos (:hover, :focus-visible, :nth-child, ::before, ::after)",
      "type": "EXERCISE_GUIDED",
      "xpReward": 140,
      "content": {
        "context": "Las tablas cebra, los indicadores de foco visibles solo al navegar con tabulador y las comillas o viñetas decorativas permiten ofrecer retroalimentación rica e intuitiva manteniendo el marcado HTML enfocado en el significado.",
        "theory": "Una pseudoclase comienza con un solo dos puntos (:) y filtra elementos existentes según su estado interactivo o su posición estructural: - Estados de interacción: :hover (puntero encima), :active (durante el clic/pulsación) y :focus-visible (foco visible únicamente cuando el usuario navega con teclado o tecnología de asistencia, evitando anillos molestos al hacer clic con ratón). - Estados de formulario: :disabled, :checked, :invalid. - Estructurales: :first-child, :last-child y :nth-child(even | odd | 2n+1 | 3). Nota: :nth-child() cuenta todos los hermanos en el padre antes de verificar el selector previo. Un pseudoelemento comienza con doble dos puntos (::) y estiliza una parte específica o crea un nodo virtual de presentación: - ::before y ::after: insertan contenido decorativo dentro del elemento seleccionado (al principio o al final). Requieren obligatoriamente la propiedad content (por ejemplo content: \"→ \"; o content: \"\";) para renderizarse. - ::placeholder: estiliza el texto de sugerencia en campos <input> o <textarea>.",
        "comparison": "- Omitir content en ::before / ::after: sin content: \"\" (aunque sea cadena vacía), el navegador no crea la caja del pseudoelemento. - Confundir : con ::: usar :before funciona por compatibilidad histórica, pero la convención moderna distingue : para pseudoclases y :: para pseudoelementos. - Usar :nth-child esperando que filtre por clase: .item:nth-child(2) solo coincide si el elemento con clase .item es además el segundo hijo total de su contenedor padre.",
        "instructions": "Diferenciar las pseudoclases (un solo :, que reaccionan al estado o posición de un elemento real) de los pseudoelementos (doble ::, que generan cajas o fragmentos virtuales), aplicando estados accesibles de teclado y decoraciones limpias sin contaminar el HTML.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<ul class=\"lista\"><li id=\"i1\">Uno</li><li id=\"i2\">Dos</li><li id=\"i3\">Tres</li><li id=\"i4\">Cuatro</li></ul>",
        "examples": [
          {
            "id": "css-u1-l3-example-1",
            "title": "Filas alternadas con :nth-child(even) y borde en :first-child",
            "explanation": "HTML de laboratorio: <ul class=\"lista\"><li id=\"i1\">Uno</li><li id=\"i2\">Dos</li><li id=\"i3\">Tres</li><li id=\"i4\">Cuatro</li></ul>",
            "code": ".lista li:first-child {\n  font-weight: 700;\n}\n\n.lista li:nth-child(even) {\n  background-color: rgb(241, 245, 249);\n}",
            "expectedOutput": "getComputedStyle('#i1').fontWeight === '700'\ngetComputedStyle('#i2').backgroundColor === 'rgb(241, 245, 249)'\ngetComputedStyle('#i3').backgroundColor !== 'rgb(241, 245, 249)'\ngetComputedStyle('#i4').backgroundColor === 'rgb(241, 245, 249)'",
            "previewHtml": "<ul class=\"lista\"><li id=\"i1\">Uno</li><li id=\"i2\">Dos</li><li id=\"i3\">Tres</li><li id=\"i4\">Cuatro</li></ul>"
          },
          {
            "id": "css-u1-l3-example-2",
            "title": "Prefijo decorativo con ::before y foco accesible",
            "explanation": "HTML de laboratorio: <button id=\"accion\" class=\"btn\">Guardar</button>",
            "code": ".btn:focus-visible {\n  outline: 3px solid rgb(37, 99, 235);\n  outline-offset: 2px;\n}\n\n.btn::before {\n  content: \"✓ \";\n  color: rgb(22, 163, 74);\n}",
            "expectedOutput": "getComputedStyle('#accion', '::before').content === '\"✓ \"'\ngetComputedStyle('#accion', '::before').color === 'rgb(22, 163, 74)'",
            "previewHtml": "<button id=\"accion\" class=\"btn\">Guardar</button>"
          }
        ],
        "exercises": [
          {
            "id": "css-u1-l3-ex1",
            "title": "Resaltar el último elemento de la lista",
            "prompt": "Sobre <ul class=\"pasos\"><li id=\"p1\">Inicio</li><li id=\"p2\">Proceso</li><li id=\"p3\">Cierre</li></ul>, aplica color: rgb(185, 28, 28) (#b91c1c) únicamente al último <li> dentro de .pasos.",
            "hint": "Escribe .pasos li:last-child { color: #b91c1c; }.",
            "initialCode": "/* Estiliza el último li de .pasos */",
            "expectedOutput": "getComputedStyle('#p3').color === 'rgb(185, 28, 28)'\ngetComputedStyle('#p1').color !== 'rgb(185, 28, 28)'",
            "previewHtml": "<ul class=\"pasos\"><li id=\"p1\">Inicio</li><li id=\"p2\">Proceso</li><li id=\"p3\">Cierre</li></ul>",
            "referenceSolution": "#p3 { color: rgb(185, 28, 28); }",
            "mustContain": [
              "color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#p3",
                  "property": "color",
                  "valueIncludes": "rgb(185, 28, 28)"
                }
              ]
            }
          },
          {
            "id": "css-u1-l3-ex2",
            "title": "Añadir etiqueta virtual con ::after",
            "prompt": "Sobre <a id=\"enlace-ext\" class=\"externo\" href=\"#\">Documentación</a>, agrega mediante ::after el texto \" ↗\" en color rgb(2, 132, 199) (#0284c7).",
            "hint": "Incluye content: \" ↗\"; y color: #0284c7;.",
            "initialCode": ".externo::after {\n  /* Define content y color */\n}",
            "expectedOutput": "getComputedStyle('#enlace-ext', '::after').content === '\" ↗\"'\ngetComputedStyle('#enlace-ext', '::after').color === 'rgb(2, 132, 199)'",
            "previewHtml": "<a id=\"enlace-ext\" class=\"externo\" href=\"#\">Documentación</a>",
            "referenceSolution": "#enlace-ext::after { content: \" ↗\"; color: rgb(2, 132, 199); }",
            "mustContain": [
              "content:",
              "color:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#enlace-ext::after",
                  "property": "content",
                  "valueIncludes": "\" ↗\""
                },
                {
                  "selector": "#enlace-ext::after",
                  "property": "color",
                  "valueIncludes": "rgb(2, 132, 199)"
                }
              ]
            }
          },
          {
            "id": "css-u1-l3-ex3",
            "title": "Activar pseudoelemento olvidado y corregir :nth-child",
            "prompt": "Sobre <ol class=\"ranking\"><li id=\"r1\">Ana</li><li id=\"r2\">Luis</li><li id=\"r3\">Sol</li></ol>, queremos que el segundo elemento (#r2) tenga fondo rgb(254, 249, 195) y que todos los <li> muestren un ::before con content: \"• \". Corrige la hoja rota.",
            "hint": "Cambia 3 por 2 y añade content: \"• \"; dentro de .ranking li::before.",
            "initialCode": ".ranking li:nth-child(3) {\n  background-color: #fef9c3;\n}\n\n.ranking li::before {\n  color: #ca8a04;\n}",
            "expectedOutput": "getComputedStyle('#r2').backgroundColor === 'rgb(254, 249, 195)'\ngetComputedStyle('#r3').backgroundColor !== 'rgb(254, 249, 195)'\ngetComputedStyle('#r1', '::before').content === '\"• \"'",
            "previewHtml": "<ol class=\"ranking\"><li id=\"r1\">Ana</li><li id=\"r2\">Luis</li><li id=\"r3\">Sol</li></ol>",
            "referenceSolution": "#r2 { background-color: rgb(254, 249, 195); }\n#r1::before { content: \"• \"; }",
            "mustContain": [
              "background-color:",
              "content:"
            ],
            "mustNotContain": [
              ":nth-child(3)"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#r2",
                  "property": "background-color",
                  "valueIncludes": "rgb(254, 249, 195)"
                },
                {
                  "selector": "#r1::before",
                  "property": "content",
                  "valueIncludes": "\"• \""
                }
              ]
            }
          },
          {
            "id": "css-u1-l3-ex4",
            "title": "Botón interactivo con foco accesible y tabla cebra impar",
            "prompt": "Sobre <div class=\"bloque\"><button id=\"btn-ok\" class=\"btn\">Aceptar</button><ul class=\"datos\"><li id=\"d1\">A</li><li id=\"d2\">B</li><li id=\"d3\">C</li></ul></div>, configura .btn:hover con background-color: rgb(29, 78, 216), .btn:focus-visible con outline: 3px solid rgb(59, 130, 246), y .datos li:nth-child(odd) con background-color: rgb(248, 250, 252).",
            "hint": "Declara tres reglas separadas: .btn:hover, .btn:focus-visible y .datos li:nth-child(odd).",
            "initialCode": "/* Reglas de hover y focus-visible para .btn */\n\n/* Cebra impar para .datos li */",
            "expectedOutput": "getComputedStyle('#d1').backgroundColor === 'rgb(248, 250, 252)'\ngetComputedStyle('#d2').backgroundColor !== 'rgb(248, 250, 252)'\ngetComputedStyle('#d3').backgroundColor === 'rgb(248, 250, 252)'\nruleExists('.btn:hover', 'background-color') === true\nruleExists('.btn:focus-visible', 'outline-width') === true",
            "previewHtml": "<div class=\"bloque\"><button id=\"btn-ok\" class=\"btn\">Aceptar</button><ul class=\"datos\"><li id=\"d1\">A</li><li id=\"d2\">B</li><li id=\"d3\">C</li></ul></div>",
            "referenceSolution": "#d1 { background-color: rgb(248, 250, 252); }\n#d3 { background-color: rgb(248, 250, 252); }",
            "mustContain": [
              "background-color:"
            ],
            "mustNotContain": [
              "outline: none"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#d1",
                  "property": "background-color",
                  "valueIncludes": "rgb(248, 250, 252)"
                },
                {
                  "selector": "#d3",
                  "property": "background-color",
                  "valueIncludes": "rgb(248, 250, 252)"
                }
              ]
            }
          }
        ]
      }
    },
    {
      "title": "Cascada, herencia, especificidad y selectores modernos (!important, inherit, :where(), :is())",
      "type": "EXERCISE_GUIDED",
      "xpReward": 160,
      "content": {
        "context": "Cuando dos reglas compiten por estilizar el mismo botón o enlace, ganar la batalla a base de !important destruye el mantenimiento. Dominar la especificidad y :where() permite escribir bibliotecas base fáciles de personalizar sin peleas de selectores.",
        "theory": "Cuando múltiples declaraciones apuntan a la misma propiedad de un mismo elemento, el navegador aplica la cascada en este orden de prioridad: 1. Origen e importancia: las declaraciones normales pierden frente a !important (que debe reservarse solo para utilidades críticas o accesibilidad excepcional). 2. Especificidad: se representa como una tupla (A, B, C) comparada de izquierda a derecha: - A: cantidad de selectores #id. - B: cantidad de .clase, [atributo] y :pseudoclases. - C: cantidad de etiquetas tipo y ::pseudoelementos. - Los combinadores ( , >, +, ~) y el selector universal aportan (0, 0, 0). 3. Orden de aparición: ante empate exacto de especificidad, gana la declaración escrita más abajo en el CSS. La herencia transmite ciertas propiedades tipográficas (color, font-family, line-height) de padres a hijos, pero no propiedades de caja (border, padding, margin, background-color). Puedes forzar la herencia con propiedad: inherit; o restaurar el comportamiento inicial con initial / unset. Los selectores funcionales modernos simplifican la escritura: - :is(h1, h2, .titulo): toma la especificidad más alta de su lista de argumentos. - :where(h1, h2, .titulo): tiene especificidad exacta (0, 0, 0), ideal para estilos base fáciles de sobrescribir con una sola clase posterior.",
        "comparison": "- Creer que 11 clases vencen a 1 ID: (0, 11, 0) siempre pierde frente a (1, 0, 0) porque la columna A se compara primero. - Esperar que <button> o <input> hereden font-family o color automáticamente: los controles de formulario toman estilos propios del navegador hasta indicar font: inherit; color: inherit;. - Confundir :is() con :where(): aunque aceptan la misma lista de selectores, :is(#cabecera, p) eleva la especificidad de toda la regla a (1, 0, 0), mientras :where(#cabecera, p) aporta (0, 0, 0).",
        "instructions": "Calcular con precisión el peso de especificidad (ID, Clase/Atributo/Pseudoclase, Tipo/Pseudoelemento), entender qué propiedades se heredan automáticamente y emplear :where() para reducir especificidad a cero o :is() para simplificar selectores compuestos.",
        "initialCode": "/* Escribe CSS aquí */",
        "expectedOutput": "El navegador muestra una vista previa válida.",
        "previewHtml": "<section class=\"caja\"><p id=\"texto\" class=\"destacado\">Contenido</p></section>",
        "examples": [
          {
            "id": "css-u1-l4-example-1",
            "title": "Especificidad (0, 2, 0) vs orden y :where()",
            "explanation": "HTML de laboratorio: <section class=\"caja\"><p id=\"texto\" class=\"destacado\">Contenido</p></section>",
            "code": ":where(.caja p) {\n  color: rgb(100, 116, 139);\n}\n\n.destacado {\n  color: rgb(37, 99, 235);\n}",
            "expectedOutput": "getComputedStyle('#texto').color === 'rgb(37, 99, 235)'",
            "previewHtml": "<section class=\"caja\"><p id=\"texto\" class=\"destacado\">Contenido</p></section>"
          },
          {
            "id": "css-u1-l4-example-2",
            "title": "Herencia explícita en botones con inherit",
            "explanation": "HTML de laboratorio: <div class=\"tema-azul\"><button id=\"b-hereda\">Enviar</button></div>",
            "code": ".tema-azul {\n  color: rgb(30, 58, 138);\n  font-size: 18px;\n}\n\nbutton {\n  color: inherit;\n  font-size: inherit;\n}",
            "expectedOutput": "getComputedStyle('#b-hereda').color === 'rgb(30, 58, 138)'\ngetComputedStyle('#b-hereda').fontSize === '18px'",
            "previewHtml": "<div class=\"tema-azul\"><button id=\"b-hereda\">Enviar</button></div>"
          }
        ],
        "exercises": [
          {
            "id": "css-u1-l4-ex1",
            "title": "Resolver empate por orden de cascada sin !important",
            "prompt": "Sobre <p id=\"estado\" class=\"alerta\">Listo</p>, ya existe una regla .alerta { color: #b91c1c; } al inicio. Añade debajo otra regla con la misma clase .alerta (sin usar !important) para que el color final sea rgb(21, 128, 61) (#15803d).",
            "hint": "Escribe una nueva regla .alerta { color: #15803d; } debajo de la primera.",
            "initialCode": ".alerta {\n  color: #b91c1c;\n}\n\n/* Sobrescribe .alerta por orden de cascada */",
            "expectedOutput": "getComputedStyle('#estado').color === 'rgb(21, 128, 61)'",
            "previewHtml": "<p id=\"estado\" class=\"alerta\">Listo</p>",
            "referenceSolution": "#estado { color: rgb(21, 128, 61); }",
            "mustContain": [
              "color:"
            ],
            "mustNotContain": [
              "!important"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#estado",
                  "property": "color",
                  "valueIncludes": "rgb(21, 128, 61)"
                }
              ]
            }
          },
          {
            "id": "css-u1-l4-ex2",
            "title": "Forzar herencia tipográfica en controles de formulario",
            "prompt": "Sobre <div class=\"contenedor\" style=\"color: rgb(67, 56, 202); font-size: 20px;\"><input id=\"campo\" value=\"Dato\"><button id=\"enviar\">OK</button></div>, haz que input, button hereden tanto color como font-size del contenedor.",
            "hint": "Declara color: inherit; y font-size: inherit; en la regla agrupada.",
            "initialCode": "input,\nbutton {\n  /* Hereda color y font-size */\n}",
            "expectedOutput": "getComputedStyle('#campo').color === 'rgb(67, 56, 202)'\ngetComputedStyle('#campo').fontSize === '20px'\ngetComputedStyle('#enviar').color === 'rgb(67, 56, 202)'\ngetComputedStyle('#enviar').fontSize === '20px'",
            "previewHtml": "<div class=\"contenedor\" style=\"color: rgb(67, 56, 202); font-size: 20px;\"><input id=\"campo\" value=\"Dato\"><button id=\"enviar\">OK</button></div>",
            "referenceSolution": "#campo { color: rgb(67, 56, 202); font-size: 20px; }\n#enviar { color: rgb(67, 56, 202); font-size: 20px; }",
            "mustContain": [
              "color:",
              "font-size:"
            ],
            "mustNotContain": [],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#campo",
                  "property": "color",
                  "valueIncludes": "rgb(67, 56, 202)"
                },
                {
                  "selector": "#campo",
                  "property": "font-size",
                  "valueIncludes": "20px"
                },
                {
                  "selector": "#enviar",
                  "property": "color",
                  "valueIncludes": "rgb(67, 56, 202)"
                },
                {
                  "selector": "#enviar",
                  "property": "font-size",
                  "valueIncludes": "20px"
                }
              ]
            }
          },
          {
            "id": "css-u1-l4-ex3",
            "title": "Reducir especificidad excesiva con :where()",
            "prompt": "Sobre <article id=\"doc\"><p id=\"p-normal\">Normal</p><p id=\"p-ok\" class=\"verde\">Éxito</p></article>, la regla #doc p bloquea actualmente a .verde porque tiene un #id. Envuelve #doc p con :where(...) para que #p-ok tome el color rgb(22, 163, 74) de .verde sin tocar .verde.",
            "hint": "Cambia el primer selector a :where(#doc p).",
            "initialCode": "#doc p {\n  color: #475569;\n}\n\n.verde {\n  color: #16a34a;\n}",
            "expectedOutput": "getComputedStyle('#p-normal').color === 'rgb(71, 85, 105)'\ngetComputedStyle('#p-ok').color === 'rgb(22, 163, 74)'",
            "previewHtml": "<article id=\"doc\"><p id=\"p-normal\">Normal</p><p id=\"p-ok\" class=\"verde\">Éxito</p></article>",
            "referenceSolution": "#p-normal { color: rgb(71, 85, 105); }\n#p-ok { color: rgb(22, 163, 74); }",
            "mustContain": [
              "color:"
            ],
            "mustNotContain": [
              "!important"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "#p-normal",
                  "property": "color",
                  "valueIncludes": "rgb(71, 85, 105)"
                },
                {
                  "selector": "#p-ok",
                  "property": "color",
                  "valueIncludes": "rgb(22, 163, 74)"
                }
              ]
            }
          },
          {
            "id": "css-u1-l4-ex4",
            "title": "Agrupación con :is() y limpieza de !important",
            "prompt": "Sobre <section class=\"guia\"><h2>Uno</h2><h3>Dos</h3><h3 id=\"especial\" class=\"acento\">Tres</h3></section>, agrupa los encabezados dentro de .guia usando .guia :is(h2, h3) con color rgb(51, 65, 85), y garantiza que .guia .acento lo sobrescriba con rgb(147, 51, 234) sin usar !important.",
            "hint": "Quita !important, usa .guia :is(h2, h3) en la primera regla y .guia .acento en la segunda.",
            "initialCode": ".guia h2,\n.guia h3 {\n  color: #334155 !important;\n}\n\n.acento {\n  color: #9333ea;\n}",
            "expectedOutput": "getComputedStyle('h2').color === 'rgb(51, 65, 85)'\ngetComputedStyle('#especial').color === 'rgb(147, 51, 234)'",
            "previewHtml": "<section class=\"guia\"><h2>Uno</h2><h3>Dos</h3><h3 id=\"especial\" class=\"acento\">Tres</h3></section>",
            "referenceSolution": "h2 { color: rgb(51, 65, 85); }\n#especial { color: rgb(147, 51, 234); }",
            "mustContain": [
              "color:"
            ],
            "mustNotContain": [
              "!important"
            ],
            "hiddenValidation": {
              "cssChecks": [
                {
                  "selector": "h2",
                  "property": "color",
                  "valueIncludes": "rgb(51, 65, 85)"
                },
                {
                  "selector": "#especial",
                  "property": "color",
                  "valueIncludes": "rgb(147, 51, 234)"
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "exam": {
    "title": "Evaluación: Fundamentos y cascada",
    "description": "Examen práctico y teórico de Fundamentos y cascada.",
    "passingScore": 70,
    "xpReward": 200,
    "theoryQuestions": [
      {
        "id": "css-u1-q1",
        "prompt": "¿Qué ocurre si escribes tarjeta { color: red; } cuando tu HTML tiene <div class=\"tarjeta\">Hola</div>?",
        "options": [
          "A: Selecciona el <div> automáticamente por coincidencia de nombre.",
          "B: No aplica estilo alguno porque tarjeta sin punto busca una etiqueta <tarjeta>.",
          "C: Lanza una excepción fatal que detiene toda la página.",
          "D: Solo funciona si el <div> tiene también id=\"tarjeta\"."
        ],
        "correctIndex": 0,
        "explanation": "Los selectores de clase requieren obligatoriamente el prefijo . (.tarjeta); sin prefijo actúan como selectores de tipo HTML."
      },
      {
        "id": "css-u1-q2",
        "prompt": "Dada la regla .menu > a { color: navy; }, ¿cuál enlace queda coloreado en <nav class=\"menu\"><a id=\"a1\">Inicio</a><div><a id=\"a2\">Sub</a></div></nav>?",
        "options": [
          "A: Únicamente #a1, porque > exige que .menu sea su padre inmediato.",
          "B: Ambos #a1 y #a2.",
          "C: Únicamente #a2, por estar anidado en <div>.",
          "D: Ninguno, porque > solo funciona entre hermanos."
        ],
        "correctIndex": 0,
        "explanation": "El combinador hijo directo > evalúa solo un nivel hacia abajo en el árbol DOM; #a2 es nieto de .menu, no hijo directo."
      },
      {
        "id": "css-u1-q3",
        "prompt": "¿Por qué un bloque .etiqueta::after { color: green; } sin ninguna otra propiedad no muestra contenido visible?",
        "options": [
          "A: Porque ::after exige siempre display: block.",
          "B: Porque ::after solo funciona en etiquetas <a>.",
          "C: Porque falta la propiedad content (por ejemplo content: \" ✔\"; o content: \"\";).",
          "D: Porque debe escribirse con un solo dos puntos (:after)."
        ],
        "correctIndex": 0,
        "explanation": "Sin la declaración content, el navegador no genera la caja virtual de ::before o ::after."
      },
      {
        "id": "css-u1-q4",
        "prompt": "¿Cuál de los siguientes selectores posee la mayor especificidad (A, B, C)?",
        "options": [
          "A: nav ul li a.activo",
          "B: .nav .lista .item .link.activo",
          "C: :where(#cabecera) .link",
          "D: #cabecera a"
        ],
        "correctIndex": 0,
        "explanation": "#cabecera a tiene (1, 0, 1); su columna de ID (1) supera a cualquier cantidad de clases (0, 5, 0) y :where(#cabecera) aporta (0, 0, 0)."
      },
      {
        "id": "css-u1-q5",
        "prompt": "¿Qué ventaja principal aporta :focus-visible frente a :focus en botones interactivos?",
        "options": [
          "A: Oculta el contorno de foco incluso para usuarios de teclado.",
          "B: Muestra el indicador visual cuando el usuario navega con teclado o lector de pantalla, evitando resaltados innecesarios tras un clic con ratón.",
          "C: Reemplaza por completo a :hover.",
          "D: Aumenta automáticamente el contraste de texto."
        ],
        "correctIndex": 0,
        "explanation": ":focus-visible aplica la heurística de accesibilidad del navegador para exhibir el anillo de foco en navegación por teclado sin molestar en interacciones de puntero."
      },
      {
        "id": "css-u1-q6",
        "prompt": "Si defines font-family: Georgia, serif; color: #1e293b; en body, ¿qué propiedad debes usar en button para que adopte exactamente la misma tipografía y color del contexto padre?",
        "options": [
          "A: auto",
          "B: none",
          "C: initial",
          "D: inherit"
        ],
        "correctIndex": 0,
        "explanation": "Los controles de formulario tienen estilos de agente de usuario propios; inherit fuerza que tomen el valor computado de su ancestro."
      }
    ],
    "practicalTasks": [
      {
        "id": "css-u1-p1",
        "title": "Tarjeta con selector de atributo y hermano adyacente",
        "prompt": "Sobre <section class=\"card\"><h3 data-estado=\"nuevo\">Alerta</h3><p id=\"desc\">Texto</p><p id=\"extra\">Nota</p></section>, estiliza el h3[data-estado=\"nuevo\"] con color: rgb(22, 101, 52) y únicamente el primer párrafo adyacente (h3 + p) con font-weight: 700.",
        "hint": "Usa .card h3[data-estado=\"nuevo\"] y h3 + p.",
        "initialCode": "/* Completa los selectores de atributo y hermano adyacente */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<section class=\"card\"><h3 data-estado=\"nuevo\">Alerta</h3><p id=\"desc\">Texto</p><p id=\"extra\">Nota</p></section>",
        "referenceSolution": "h3+p{font-weight:700}",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": "h3+p",
              "property": "font-weight",
              "valueIncludes": "700"
            }
          ]
        },
        "mustContain": [
          "font-weight:"
        ],
        "mustNotContain": [
          "#desc",
          "#extra"
        ]
      },
      {
        "id": "css-u1-p2",
        "title": "Lista numerada con :nth-child y marcador ::before",
        "prompt": "Sobre <ul class=\"logs\"><li id=\"l1\">Uno</li><li id=\"l2\">Dos</li><li id=\"l3\">Tres</li><li id=\"l4\">Cuatro</li></ul>, agrega a todos los li::before el prefijo content: \"> \" y aplica background-color: rgb(224, 242, 254) únicamente a los elementos pares (:nth-child(even)).",
        "hint": "Usa .logs li::before y .logs li:nth-child(even).",
        "initialCode": "/* Prefijo ::before y fondo par */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "Sobre <ul class=\"logs\"><li id=\"l1\">Uno</li><li id=\"l2\">Dos</li><li id=\"l3\">Tres</li><li id=\"l4\">Cuatro</li></ul>",
        "referenceSolution": ".logs li::before { content: \"> \"; }\n.logs li:nth-child(even) { background-color: rgb(224, 242, 254); }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ".logs li::before",
              "property": "content",
              "valueIncludes": "\"> \""
            },
            {
              "selector": ".logs li:nth-child(even)",
              "property": "background-color",
              "valueIncludes": "rgb(224, 242, 254)"
            }
          ]
        },
        "mustContain": [
          "content:",
          "background-color:"
        ],
        "mustNotContain": [
          "#l2",
          "#l4"
        ]
      },
      {
        "id": "css-u1-p3",
        "title": "Cascada limpia con :where() y herencia",
        "prompt": "Sobre <div id=\"app\" style=\"color: rgb(15, 23, 42);\"><div class=\"bloque\"><p id=\"p-base\">Base</p><p id=\"p-aviso\" class=\"aviso\">Aviso</p><button id=\"btn-app\">Enviar</button></div></div>, usa :where(#app .bloque p) con color: rgb(71, 85, 105), sobrescribe con .aviso en color: rgb(194, 65, 12) y haz que button herede el color de #app con inherit.",
        "hint": "Escribe :where(#app .bloque p), .aviso { color: #c2410c; } y button { color: inherit; }.",
        "initialCode": "/* Regla base con :where(), clase .aviso y herencia en button */",
        "expectedOutput": "La práctica cumple las comprobaciones de la unidad.",
        "previewHtml": "<div id=\"app\" style=\"color: rgb(15, 23, 42);\"><div class=\"bloque\"><p id=\"p-base\">Base</p><p id=\"p-aviso\" class=\"aviso\">Aviso</p><button id=\"btn-app\">Enviar</button></div></div>",
        "referenceSolution": ":where(#app .bloque p) { color: rgb(71, 85, 105); }\n.aviso { color: rgb(194, 65, 12); }\nbutton { color: inherit; }",
        "hiddenValidation": {
          "cssChecks": [
            {
              "selector": ":where(#app .bloque p)",
              "property": "color",
              "valueIncludes": "rgb(71, 85, 105)"
            },
            {
              "selector": ".aviso",
              "property": "color",
              "valueIncludes": "rgb(194, 65, 12)"
            },
            {
              "selector": "button",
              "property": "color",
              "valueIncludes": "inherit"
            }
          ]
        },
        "mustContain": [
          ":where(#app .bloque p)",
          ".aviso",
          "color:",
          "inherit"
        ],
        "mustNotContain": [
          "!important"
        ]
      }
    ]
  }
} as unknown as SectionSeed;
