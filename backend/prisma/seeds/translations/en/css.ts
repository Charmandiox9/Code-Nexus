import type { CurriculumTranslationSeed } from '../types';

/** Full English display copy for the CSS curriculum; executable and grading data stays in the Spanish seed. */
export const englishTranslation: CurriculumTranslationSeed = {
  "language": {
    "name": "CSS"
  },
  "sections": {
    "fundamentos-y-cascada": {
      "title": "Fundamentals and cascade",
      "description": "Master the anatomy of CSS rules, basic selectors, combinators, attribute selectors, pseudo-classes, pseudo-elements, cascading, inheritance, specificity and :where()/:is().",
      "lessons": {
        "Reglas CSS, selectores básicos (elemento, .clase, #id) y agrupación": {
          "title": "CSS rules, basic selectors (element, .class, #id) and grouping",
          "content": {
            "theory": "A CSS style sheet is made up of **rules**. Each rule begins with a **selector** (pointing to one or more DOM nodes) followed by a **declaration block** enclosed in braces `{ ... }`. Inside the block are `propiedad: valor;` pairs separated by a colon and closed with a semicolon.\n\nThe three fundamental basic selectors are:\n- **Type selector (`elemento`)**: Matches all HTML tags of that name, for example `p { color: #1f2937; }` or `h1 { font-size: 32px; }`. It is useful for establishing consistent base styles.\n- **Class selector (`.clase`)**: Matches any element whose attribute `class` includes that token, for example `.aviso { background-color: #fef3c7; }`. It is the main architectural tool because it is reusable and combinable (`class=\"btn primario\"`).\n- **ID selector (`#id`)**: matches the only element that has that `id`, for example `#encabezado-principal`. It is best to reserve it for anchors or unique regions and avoid styling repeatable components with `#id` due to its high specificity.\n\nWhen multiple selectors share exactly the same declarations, you can **group them separated by commas** (`h1, h2, .titulo-seccion { color: #0f172a; }`). If a selector within a classic list contains a syntax error, the entire rule is invalidated in traditional browsers, so check the punctuation carefully.",
            "context": "When you layout the interface of a real application, you need to distinguish between global label styles (such as all paragraphs), reusable styles for components (such as `.tarjeta` or `.badge`), and anchor point identifiers without repeating code or overloading rules.",
            "comparison": "- **Skip dot `.` or hash `#`**: Typing `tarjeta { ... }` looks for a non-existent `<tarjeta>` tag instead of `.tarjeta`.\n- **Forget trailing `;` semicolon**: If `;` is missing between two consecutive declarations, the CSS engine discards either or both of the second lines due to a parsing error.\n- **Abuse `#id` for repeated buttons or cards**: in valid HTML `id` are unique and `#id` rules are difficult to override later.",
            "instructions": "Understand the exact anatomy of a CSS rule (selector, declaration block, property, and value), distinguish when to apply type, class, and ID selectors, and group equivalent selectors without duplicating declarations.",
            "examples": {
              "css-u1-l1-example-1": {
                "title": "Base rules for each element and reusable class",
                "explanation": "It combines a unique ID `#cabecera`, a tag `h1`, and a reusable class `.lead`."
              },
              "css-u1-l1-example-2": {
                "title": "Grouping selectors and comments",
                "explanation": "Group `h2`, `h3` and `.nota` to share color without repeating declarations and add its own background to `.nota`."
              }
            },
            "exercises": {
              "css-u1-l1-ex1": {
                "title": "Style paragraphs with type selector",
                "prompt": "Given the `<article><h2>Bitácora</h2><p>Servicio activo</p></article>` HTML, style all `p` elements to have color `rgb(51, 65, 85)` (`#334155`).",
                "hint": "Use the `p { color: #334155; }` selector without dot or hash."
              },
              "css-u1-l1-ex2": {
                "title": "Style reusable badge by class",
                "prompt": "On `<div class=\"fila\"><span class=\"etiqueta\">Estable</span><span>Normal</span></div>`, assign background `rgb(220, 252, 231)` (`#dcfce7`) and text `rgb(22, 101, 52)` (`#166534`) to `.etiqueta`.",
                "hint": "Write `background-color: #dcfce7;` and `color: #166534;` inside `.etiqueta`."
              },
              "css-u1-l1-ex3": {
                "title": "Fix ID selector and broken syntax",
                "prompt": "Given `<section id=\"banner-alerta\"><p>Mantenimiento programado</p></section>`, the initial code fails because it uses `.banner-alerta` instead of `#banner-alerta` and omits a semicolon. Fix it to apply background `rgb(254, 243, 199)` (`#fef3c7`) and text `rgb(146, 64, 14)` (`#92400e`).",
                "hint": "Change the starting point to `#` and add `;` to the end of the line `background-color: #fef3c7;`."
              },
              "css-u1-l1-ex4": {
                "title": "Heading and subheading grouping",
                "prompt": "Given `<main><h1>Módulo</h1><h2>Resumen</h2><p class=\"subtitulo\">Versión 2</p><footer id=\"pie\">Fin</footer></main>`, groups `h1, h2, .subtitulo` into a single rule with color `rgb(15, 23, 42)` (`#0f172a`) and defines `#pie` with text `rgb(100, 116, 139)` (`#64748b`).",
                "hint": "Use `h1, h2, .subtitulo { color: #0f172a; }` and `#pie { color: #64748b; }`."
              }
            }
          }
        },
        "Combinadores y selectores de atributo ( , >, +, ~, [attr=\"val\"])": {
          "title": "Attribute combinators and selectors ( , >, +, ~, [attr=\"val\"])",
          "content": {
            "theory": "**combiners** express hierarchical relationships between two simple selectors:\n- **Descending (`A B`)**: Select any `B` contained within `A`, no matter how many levels down it is.\n- **Direct child (`A > B`)**: selects only `B` whose immediate parent is `A`. Avoid leaks to nested lists or cards.\n- **Adjacent sibling (`A + B`)**: selects `B` only if it appears immediately after `A` under the same parent (for example `h2 + p` to stylize the first paragraph after a title).\n- **General siblings (`A ~ B`)**: selects all `B` that follow `A` within the same parent.\n\n**Attribute selectors** point to nodes based on their HTML attributes and values:\n- `[disabled]`: presence of the attribute, regardless of value.\n- `[type=\"submit\"]`: exact value match.\n- `[href^=\"https\"]`: The value starts with `\"https\"`.\n- `[href$=\".pdf\"]`: The value ends in `\".pdf\"`.\n- `[data-estado*=\"error\"]`: The value contains the substring `\"error\"`.",
            "context": "In forms, multi-level menus or data tables, filling each tag with redundant classes makes the HTML brittle. Using combinators (`>`, `+`) and attribute selectors (`[type=\"email\"]`, `[aria-expanded=\"true\"]`) keeps the markup clean and expressive.",
            "comparison": "- **Confusing `A B` with `A > B`**: using `.menu li` affects internal submenus; `.menu > li` restricts the style to the first level.\n- **Expect `+` to look back**: The `+` and `~` combinators only move forward to later siblings in the DOM order, never to earlier elements.\n- **Forget space distinction**: `a.activo` means a `<a>` with class `activo`, while `a .activo` (with space) looks for an element `.activo` *within* `<a>`.",
            "instructions": "Select elements based on their structural position in the DOM tree (descendants, direct children, adjacent sibling, and subsequent siblings) and based on presence or partial match of HTML attributes without adding unnecessary classes.",
            "examples": {
              "css-u1-l2-example-1": {
                "title": "Direct child vs descendant in nested lists",
                "explanation": "Differentiate the first level with `.arbol > li` versus the sublist with `.arbol ul li`."
              },
              "css-u1-l2-example-2": {
                "title": "Combinator + and attributes [href^=\"https\"]",
                "explanation": "Style only the immediate paragraph after `h2` with `h2 + p` and the safe links with `a[href^=\"https\"]`."
              }
            },
            "exercises": {
              "css-u1-l2-ex1": {
                "title": "Highlight only direct children of a bar",
                "prompt": "On `<div class=\"panel\"><p id=\"directo\">Principal</p><div class=\"caja\"><p id=\"interno\">Anidado</p></div></div>`, applies color `rgb(15, 118, 110)` (`#0f766e`) only to the direct children of `<p>` of `.panel`.",
                "hint": "Type `.panel > p { color: #0f766e; }`."
              },
              "css-u1-l2-ex2": {
                "title": "Styling input fields by type attribute",
                "prompt": "Given `<form><input id=\"nombre\" type=\"text\"><input id=\"correo\" type=\"email\"></form>`, assigns solid border of `2px` color `rgb(37, 99, 235)` (`#2563eb`) only to `<input>` with `type=\"email\"`.",
                "hint": "Use `input[type=\"email\"] { border: 2px solid #2563eb; }`."
              },
              "css-u1-l2-ex3": {
                "title": "Fix adjacent sibling selector and file suffix",
                "prompt": "Given `<h3 id=\"titulo\">Docs</h3><p id=\"p1\">Resumen</p><p id=\"p2\">Extra</p><a id=\"doc\" href=\"guia.txt\">Texto</a>`, the current code colors both paragraphs with `~` and fails to detect the link `.txt`. Change it so that only `#p1` has `color: rgb(180, 83, 9)` (`#b45309`) and links ending in `.txt` have `text-decoration: none`.",
                "hint": "Replace `~` with `+` and change `^=` to `$=\".txt\"`."
              },
              "css-u1-l2-ex4": {
                "title": "List of alerts filtered by attribute and subsequent siblings",
                "prompt": "On `<div class=\"feed\"><span class=\"marca\">Inicio</span><p id=\"a1\" data-nivel=\"critico-red\">Caída</p><p id=\"a2\" data-nivel=\"info\">OK</p></div>`, apply `background-color: rgb(254, 226, 226)` to all `<p>` subsequent siblings of `.marca` whose `data-nivel` contains `\"critico\"`, and apply `color: rgb(71, 85, 105)` to all subsequent `<p>` siblings of `.marca`.",
                "hint": "Combine `.marca ~ p` in the first rule and `.marca ~ p[data-nivel*=\"critico\"]` in the second."
              }
            }
          }
        },
        "Pseudoclases de estado/estructura y pseudoelementos (:hover, :focus-visible, :nth-child, ::before, ::after)": {
          "title": "State/structure pseudo-classes and pseudo-elements (:hover, :focus-visible, :nth-child, ::before, ::after)",
          "content": {
            "theory": "A **pseudoclass** starts with a single colon (`:`) and filters existing elements based on their interactive state or structural position:\n- **Interaction states**: `:hover` (pointer above), `:active` (during clicking/pressing) and `:focus-visible` (focus visible only when the user navigates with keyboard or assistive technology, avoiding annoying rings when clicking with the mouse).\n- **Form states**: `:disabled`, `:checked`, `:invalid`.\n- **Structural**: `:first-child`, `:last-child` and `:nth-child(even | odd | 2n+1 | 3)`. Note: `:nth-child()` counts *all* siblings in the parent before checking the preselector.\n\nA **pseudo element** starts with a double colon (`::`) and styles a specific part or creates a virtual presentation node:\n- `::before` and `::after`: insert decorative content inside the selected element (at the beginning or at the end). **They require the `content` property** (for example `content: \"→ \";` or `content: \"\";`) to render.\n- `::placeholder`: Style hint text into `<input>` or `<textarea>` fields.",
            "context": "Zebra tables, focus indicators visible only when navigating with tab, and decorative quotes or bullets allow you to provide rich and intuitive feedback while keeping the HTML markup focused on meaning.",
            "comparison": "- **Omit `content` in `::before` / `::after`**: without `content: \"\"` (even if it is an empty string), the browser does not create the pseudo-element box.\n- **Confusing `:` with `::`**: Using `:before` works for historical compatibility, but modern convention distinguishes `:` for pseudo-classes and `::` for pseudo-elements.\n- **Use `:nth-child` expecting it to filter by class**: `.item:nth-child(2)` only matches if the element with class `.item` is also the **second total child** of its parent container.",
            "instructions": "Differentiate pseudo-classes (single `:`, which react to the state or position of a real element) from pseudo-elements (double `::`, which generate virtual boxes or fragments), applying keyboard-accessible states and clean decorations without contaminating the HTML.",
            "examples": {
              "css-u1-l3-example-1": {
                "title": "Alternating rows with :nth-child(even) and border on :first-child",
                "explanation": "Highlight the first element in bold with `:first-child` and alternate background in the even indexes with `:nth-child(even)`."
              },
              "css-u1-l3-example-2": {
                "title": "Decorative prefix with ::before and accessible focus",
                "explanation": "Add a visual icon using `::before` with `content` required and a ring visible only for keyboard navigation with `:focus-visible`."
              }
            },
            "exercises": {
              "css-u1-l3-ex1": {
                "title": "Highlight the last item in the list",
                "prompt": "Given `<ul class=\"pasos\"><li id=\"p1\">Inicio</li><li id=\"p2\">Proceso</li><li id=\"p3\">Cierre</li></ul>`, apply `color: rgb(185, 28, 28)` (`#b91c1c`) only to the last `<li>` within `.pasos`.",
                "hint": "Type `.pasos li:last-child { color: #b91c1c; }`."
              },
              "css-u1-l3-ex2": {
                "title": "Add virtual tag with ::after",
                "prompt": "Given `<a id=\"enlace-ext\" class=\"externo\" href=\"#\">Documentación</a>`, add the text `\" ↗\"` in color `rgb(2, 132, 199)` (`#0284c7`) using `::after`.",
                "hint": "Includes `content: \" ↗\";` and `color: #0284c7;`."
              },
              "css-u1-l3-ex3": {
                "title": "Activate forgotten pseudo-element and fix :nth-child",
                "prompt": "Given `<ol class=\"ranking\"><li id=\"r1\">Ana</li><li id=\"r2\">Luis</li><li id=\"r3\">Sol</li></ol>`, we want the **second** element (`#r2`) to have background `rgb(254, 249, 195)` (`#fef9c3`) and for all `<li>` to show a `::before` with `content: \"• \"`. Correct the broken blade.",
                "hint": "Change `3` to `2` and add `content: \"• \";` inside `.ranking li::before`."
              },
              "css-u1-l3-ex4": {
                "title": "Interactive button with accessible focus and odd zebra table",
                "prompt": "Given `<div class=\"bloque\"><button id=\"btn-ok\" class=\"btn\">Aceptar</button><ul class=\"datos\"><li id=\"d1\">A</li><li id=\"d2\">B</li><li id=\"d3\">C</li></ul></div>`, configure `.btn:hover` with `background-color: rgb(29, 78, 216)`, `.btn:focus-visible` with `outline: 3px solid rgb(59, 130, 246)`, and `.datos li:nth-child(odd)` with `background-color: rgb(248, 250, 252)`.",
                "hint": "Declare three separate rules: `.btn:hover`, `.btn:focus-visible`, and `.datos li:nth-child(odd)`."
              }
            }
          }
        },
        "Cascada, herencia, especificidad y selectores modernos (!important, inherit, :where(), :is())": {
          "title": "Cascading, inheritance, specificity, and modern selectors (!important, inherit, :where(), :is())",
          "content": {
            "theory": "When multiple declarations point to the same property of the same element, the browser cascades in this order of priority:\n1. **Origin and Importance**: Normal declarations lose to `!important` (which should be reserved only for critical utilities or exceptional accessibility).\n2. **Specificity**: Represented as a tuple `(A, B, C)` compared from left to right: `A` count `#id`; `B` counts `.clase`, `[atributo]` and `:pseudoclases`; `C` counts `tipo` and `::pseudoelementos`. The combinators (` `, `>`, `+`, `~`) and `*` provide `(0, 0, 0)`.\n3. **Order of appearance**: if there is an exact tie for specificity, the declaration written **lowest** in the CSS wins.\n\n**Inheritance** passes certain type properties (`color`, `font-family`, `line-height`) from parents to children, but not box properties (`border`, `padding`, `margin`, `background-color`). You can force inheritance with `propiedad: inherit;` or restore the initial behavior with `initial` / `unset`.\n\nModern functional selectors simplify writing:\n- **`:is(h1, h2, .titulo)`**: Takes the **highest** specificity of its argument list.\n- **`:where(h1, h2, .titulo)`**: Has **exact `(0, 0, 0)`** specificity, ideal for base styles that are easy to override with a single subsequent class.",
            "context": "When two rules compete to style the same button or link, winning the battle based on `!important` destroys maintenance. Mastering specificity and `:where()` allows you to write easy-to-customize base libraries without selector fights.",
            "comparison": "- **Believing 11 classes beat 1 ID**: `(0, 11, 0)` always loses to `(1, 0, 0)` because the `A` column is compared first.\n- **Expect `<button>` or `<input>` to inherit `font-family` or `color` automatically**: form controls take the browser's own styles until `font: inherit; color: inherit;` is indicated.\n- **Confusing `:is()` with `:where()`**: although they accept the same list of selectors, `:is(#cabecera, p)` raises the specificity of the entire rule to `(1, 0, 0)`, while `:where(#cabecera, p)` provides `(0, 0, 0)`.",
            "instructions": "Accurately calculate the specificity weight (ID, Class/Attribute/Pseudoclass, Type/Pseudoelement), understand which properties are automatically inherited, and use `:where()` to reduce specificity to zero or `:is()` to simplify composite selectors.",
            "examples": {
              "css-u1-l4-example-1": {
                "title": "Specificity (0, 1, 0) beating :where() (0, 0, 0)",
                "explanation": "`:where(.caja p)` has zero specificity, so a single `.destacado` class cleanly overrides it."
              },
              "css-u1-l4-example-2": {
                "title": "Explicit inheritance in buttons with inherit",
                "explanation": "Forces the `<button>` elements to adopt the `color` and `font-size` of the `.tema-azul` container."
              }
            },
            "exercises": {
              "css-u1-l4-ex1": {
                "title": "Resolve tie by cascade order without !important",
                "prompt": "Given `<p id=\"estado\" class=\"alerta\">Listo</p>`, a rule `.alerta { color: #b91c1c; }` already exists at startup. Add another rule below with the same class `.alerta` (without using `!important`) so that the final color is `rgb(21, 128, 61)` (`#15803d`).",
                "hint": "Write a new rule `.alerta { color: #15803d; }` below the first one."
              },
              "css-u1-l4-ex2": {
                "title": "Force typographic inheritance in form controls",
                "prompt": "Given `<div class=\"contenedor\" style=\"color: rgb(67, 56, 202); font-size: 20px;\"><input id=\"campo\" value=\"Dato\"><button id=\"enviar\">OK</button></div>`, have `input, button` inherit both `color` and `font-size` from the container.",
                "hint": "Declare `color: inherit;` and `font-size: inherit;` in the grouped rule."
              },
              "css-u1-l4-ex3": {
                "title": "Reduce excessive specificity with :where()",
                "prompt": "Given `<article id=\"doc\"><p id=\"p-normal\">Normal</p><p id=\"p-ok\" class=\"verde\">Éxito</p></article>`, rule `#doc p` currently blocks `.verde` because it has a `#id`. Wraps `#doc p` with `:where(...)` so that `#p-ok` takes the color `rgb(22, 163, 74)` (`#16a34a`) from `.verde` without touching `.verde`.",
                "hint": "Change the first selector to `:where(#doc p)`."
              },
              "css-u1-l4-ex4": {
                "title": "Grouping with :is() and cleaning up !important",
                "prompt": "Given `<section class=\"guia\"><h2>Uno</h2><h3>Dos</h3><h3 id=\"especial\" class=\"acento\">Tres</h3></section>`, it groups headers within `.guia` using `.guia :is(h2, h3)` with color `rgb(51, 65, 85)` (`#334155`), and ensures that `.guia .acento` overwrites it with `rgb(147, 51, 234)` (`#9333ea`) without using `!important`.",
                "hint": "Remove `!important`, use `.guia :is(h2, h3)` in the first rule and `.guia .acento` in the second."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 1 Exam: Fundamentals and cascade",
        "description": "Assess your mastery of basic selectors, combinators, attributes, pseudo-classes, pseudo-elements, specificity, inheritance, and :where()/:is().",
        "theoryQuestions": {
          "css-u1-q1": {
            "prompt": "What happens if you type `tarjeta { color: red; }` when your HTML has `<div class=\"tarjeta\">Hola</div>`?",
            "options": [
              "Selects `<div>` automatically by name match.",
              "No style is applied because `tarjeta` without a dot looks for a `<tarjeta>` tag.",
              "Throws a fatal exception that stops the entire page.",
              "It only works if `<div>` also has `id=\"tarjeta\"`."
            ],
            "explanation": "Class selectors require the prefix `.` (`.tarjeta`); without prefix they act as HTML type selectors."
          },
          "css-u1-q2": {
            "prompt": "Given rule `.menu > a { color: navy; }`, which link is colored in `<nav class=\"menu\"><a id=\"a1\">Inicio</a><div><a id=\"a2\">Sub</a></div></nav>`?",
            "options": [
              "Only `#a1`, because `>` requires `.menu` to be its immediate parent.",
              "Both `#a1` and `#a2`.",
              "Only `#a2`, because it is nested in `<div>`.",
              "None, because `>` only works between siblings."
            ],
            "explanation": "The direct child combinator `>` evaluates only one level down the DOM tree; `#a2` is a grandson of `.menu`, not a direct son."
          },
          "css-u1-q3": {
            "prompt": "Why doesn't a `.etiqueta::after { color: green; }` block without any other properties display visible content?",
            "options": [
              "Because `::after` always requires `display: block`.",
              "Because `::after` only works on `<a>` tags.",
              "Because the `content` property is missing (for example `content: \" ✔\";` or `content: \"\";`).",
              "Because it must be written with a single colon (`:after`)."
            ],
            "explanation": "Without the `content` declaration, the browser does not generate the virtual box of `::before` or `::after`."
          },
          "css-u1-q4": {
            "prompt": "Which of the following selectors has the highest specificity `(A, B, C)`?",
            "options": [
              "nav ul li a.active",
              ".nav .list .item .link.active",
              ":where(#header).link",
              "#header a"
            ],
            "explanation": "`#cabecera a` has `(1, 0, 1)`; its ID column (`1`) exceeds any number of classes `(0, 5, 0)` and `:where(#cabecera)` contributes `(0, 0, 0)`."
          },
          "css-u1-q5": {
            "prompt": "What main advantage does `:focus-visible` provide over `:focus` in interactive buttons?",
            "options": [
              "Hides the focus outline even for keyboard users.",
              "Shows the visual indicator when the user navigates with a keyboard or screen reader, avoiding unnecessary highlights after a mouse click.",
              "Completely replaces `:hover`.",
              "Automatically increases text contrast."
            ],
            "explanation": "`:focus-visible` applies the browser's accessibility heuristic to display the focus ring in keyboard navigation without disturbing pointer interactions."
          },
          "css-u1-q6": {
            "prompt": "If you define `font-family: Georgia, serif; color: #1e293b;` in `body`, what keyword should you use in `button` so that it adopts exactly the same font and color of the parent context?",
            "options": [
              "car",
              "none",
              "initial",
              "inherit"
            ],
            "explanation": "Form controls have their own user agent styles; `inherit` forces them to take the computed value of their ancestor."
          }
        },
        "practicalTasks": {
          "css-u1-p1": {
            "title": "Card with attribute selector and adjacent sibling",
            "prompt": "Given `<section class=\"card\"><h3 data-estado=\"nuevo\">Alerta</h3><p id=\"desc\">Texto</p><p id=\"extra\">Nota</p></section>`, style `.card h3[data-estado=\"nuevo\"]` with `color: rgb(22, 101, 52)` and only the first adjacent paragraph (`h3 + p`) with `font-weight: 700`.",
            "hint": "Use `.card h3[data-estado=\"nuevo\"]` and `h3 + p`."
          },
          "css-u1-p2": {
            "title": "List numbered with :nth-child and ::before marker",
            "prompt": "Given `<ul class=\"logs\"><li id=\"l1\">Uno</li><li id=\"l2\">Dos</li><li id=\"l3\">Tres</li><li id=\"l4\">Cuatro</li></ul>`, prefix all `.logs li::before` with `content: \"> \"` and apply `background-color: rgb(224, 242, 254)` only to even-numbered elements (`.logs li:nth-child(even)`).",
            "hint": "Use `.logs li::before` and `.logs li:nth-child(even)`."
          },
          "css-u1-p3": {
            "title": "Clean cascade with :where() and inheritance",
            "prompt": "Given `<div id=\"app\" style=\"color: rgb(15, 23, 42);\"><div class=\"bloque\"><p id=\"p-base\">Base</p><p id=\"p-aviso\" class=\"aviso\">Aviso</p><button id=\"btn-app\">Enviar</button></div></div>`, use `:where(#app .bloque p)` with `color: rgb(71, 85, 105)`, overwrite with `.aviso` in `color: rgb(194, 65, 12)` and make `button` inherit the color of `#app` with `inherit`.",
            "hint": "Type `:where(#app .bloque p)`, `.aviso { color: #c2410c; }` and `button { color: inherit; }`."
          }
        }
      }
    },
    "modelo-de-caja-y-unidades": {
      "title": "Box, units and flow model",
      "description": "Master the four layers of the box model (content, padding, border, margin), box-sizing: border-box, margin collapse, relative units (rem, em, ch, dvh), fluid typography with clamp(), display and overflow.",
      "lessons": {
        "El modelo de caja y box-sizing: border-box (content, padding, border, margin y colapso de márgenes)": {
          "title": "The box model and box-sizing: border-box (content, padding, border, margin and margin collapse)",
          "content": {
            "theory": "Every element rendered in CSS generates a rectangular box formed from the inside out by:\n1. **`content`**: inner area where the text or children live, controlled by `width` and `height`.\n2. **`padding`**: inner padding between content and border; takes the `background-color` of the element.\n3. **`border`**: visible outline between padding and outer margin (`border: 2px solid #cbd5e1`).\n4. **`margin`**: outer transparent space that separates the box from neighboring elements.\n\nBy default, CSS applies **`box-sizing: content-box`**: if you declare `width: 200px; padding: 20px; border: 5px solid;`, the total width occupied on the screen will be `200 + 20*2 + 5*2 = 250px`. By declaring **`box-sizing: border-box`**, `width: 200px` becomes content + padding + border, keeping the box at exactly `200px` totals. It is good practice to apply it globally using `*, *::before, *::after { box-sizing: border-box; }`.\n\nIn the normal vertical flow of blocks, **margin collapse** occurs: when two consecutive paragraphs have `margin-bottom: 24px` and `margin-top: 16px`, the resulting distance between them is not `40px`, but the maximum of both: `24px`. (In Flexbox and Grid the margins never collapse.)",
            "context": "A classic problem when laying out columns of `50%` or cards of `300px` occurs when adding `padding` and `border` causes the box to grow beyond the expected width and breaks the row. Setting `box-sizing: border-box` eliminates that math friction.",
            "comparison": "- **Calculate width without considering `box-sizing`**: with `content-box`, two boxes of `width: 50%` with `padding: 16px` add up to more than `100%` and are stacked.\n- **Use negative `padding`**: CSS allows negative `margin` (for overlap), but negative `padding` is syntactically invalid and is ignored.\n- **Expect sum of vertical margins in normal flow**: between sibling blocks, `20px` + `20px` collapse to `20px`, not `40px`.",
            "instructions": "Understand the four concentric layers of every CSS box (content, padding, border, margin), calculate the actual total width under content-box vs. border-box, and predict when vertical margin collapse occurs.",
            "examples": {
              "css-u2-l1-example-1": {
                "title": "Direct comparison of content-box vs border-box",
                "explanation": "Shows how `.clasica` (`content-box`) adds `padding` and `border` up to `250px`, while `.moderna` (`border-box`) retains total `200px`."
              },
              "css-u2-l1-example-2": {
                "title": "Collapse of vertical margins in consecutive blocks",
                "explanation": "Two consecutive paragraphs with `24px` below and `16px` Given collapse to the largest (`24px`)."
              }
            },
            "exercises": {
              "css-u2-l1-ex1": {
                "title": "Set predictable size with border-box",
                "prompt": "Given `<div id=\"ficha\" class=\"tarjeta\">Ficha técnica</div>`, configure `.tarjeta` with `width: 240px`, `padding: 16px`, `border: 2px solid #0f172a` and `box-sizing: border-box` so that its total screen width is exactly `240px`.",
                "hint": "Add `box-sizing: border-box;` inside `.tarjeta`."
              },
              "css-u2-l1-ex2": {
                "title": "Apply universal border-box reset and asymmetric spacing",
                "prompt": "Given `<section id=\"aviso\" class=\"banner\">Aviso</section>`, apply `box-sizing: border-box` to `*, *::before, *::after`, and assign `.banner` a `width: 300px`, padding `12px 24px` (vertical `12px`, horizontal `24px`), border `1px solid #cbd5e1`, and `margin-bottom: 20px`.",
                "hint": "The shorthand of two values ​​is `padding: 12px 24px;`."
              },
              "css-u2-l1-ex3": {
                "title": "Debug width overflow by content-box",
                "prompt": "Given `<div class=\"marco\" style=\"width: 320px;\"><aside id=\"barra\" class=\"sidebar\">Menú</aside></div>`, `.sidebar` has `width: 100%; padding: 20px; border: 4px solid #334155;` and overflows to `368px`. Fix `.sidebar` with `box-sizing: border-box`.",
                "hint": "Change `content-box` to `border-box`."
              },
              "css-u2-l1-ex4": {
                "title": "Controlled vertical separation without unexpected collapse",
                "prompt": "Given `<div class=\"lista\"><article id=\"art1\" class=\"item\">Uno</article><article id=\"art2\" class=\"item\">Dos</article></div>`, define `box-sizing: border-box` to `.item`, `width: 280px`, `padding: 16px`, `border: 2px solid #94a3b8`, `margin-top: 10px`, and `margin-bottom: 28px`. You will see how the vertical separation between `#art1` and `#art2` collapses to `28px`.",
                "hint": "Use `box-sizing: border-box;`, `margin-top: 10px;` and `margin-bottom: 28px;`."
              }
            }
          }
        },
        "Unidades absolutas vs relativas y clamp() (px, rem, em, %, dvh, ch, tipografía fluida con clamp())": {
          "title": "Absolute vs relative units and clamp() (px, rem, em, %, dvh, ch, fluid typography with clamp())",
          "content": {
            "theory": "CSS units are divided into absolute and relative:\n- **`px` (CSS pixels)**: absolute unity with respect to the design; ideal for constant precision details such as `border-width: 1px` or `outline-offset: 2px`.\n- **`rem` (*root em*)**: relative to the `font-size` of the root element `<html>` (usually `16px`, so `1.5rem = 24px`). It is the standard for consistent font sizes and spacing that respect user preferences.\n- **`em`**: relative to the `font-size` of the element itself (or its parent when used in `font-size`). Useful for a button's `padding` to scale proportionally with its own text size.\n- **`%`**: relative to the dimension of the containing block (e.g. `width: 50%`).\n- **`ch`**: equals the width of the `\"0\"` glyph of the active font. Defining `max-width: 65ch` in paragraphs ensures comfortable lines of between 55 and 75 characters.\n- **`dvh` (*dynamic viewport height*)**: equivalent to `1%` of the current dynamic height of the *viewport*, adapting in real time when browser bars appear or hide on phones (beating `vh`).\n\nThe mathematical function **`clamp(min, ideal, max)`** delimits a fluid value between a lower and an upper limit: for example `font-size: clamp(1.25rem, 2.5vw + 0.75rem, 2.5rem);` grows smoothly with the screen width without becoming unreadable on mobile phones or gigantic on ultra-wide monitors.",
            "context": "When a user increases the browser's font size for accessibility, a fixed interface at `px` ignores their preference; and on mobiles, `100vh` is usually clipped behind the address bar. Using `rem`, `ch`, `dvh` and `clamp()` solves both problems at the root.",
            "comparison": "- **Nest `em` in multilevel lists**: if each `li` has `font-size: 0.9em`, at the third level the text shrinks exponentially (`0.9 × 0.9 × 0.9`); use `rem` to avoid cascading multiplications.\n- **Use `clamp(1rem, 3vw, 2rem)` without `rem` base in center**: A pure term in `vw` without `rem` component (such as `2vw + 1rem`) may prevent browser zoom from scaling text correctly.\n- **typing `100vh` on mobile splash screens**: may cause unwanted scrolling under the top bar of the browser; prefers `min-height: 100dvh`.",
            "instructions": "Choose the appropriate unit for each purpose (px in thin borders, rem in typography and scalable spacing, em in proportional components, ch for optimal reading width, dvh for safe moving height) and build fluid scales with clamp(min, preferred, max).",
            "examples": {
              "css-u2-l2-example-1": {
                "title": "rem vs em scale in component",
                "explanation": "`font-size: 1.25rem` takes `20px` from `:root` (`16px`) and `padding: 1em` scales proportionally to `20px`."
              },
              "css-u2-l2-example-2": {
                "title": "Bounded fluid typography with clamp()",
                "explanation": "Limits the size of `#hero` between `1.5rem` and `3rem` and limits the read width of `#lectura` to `60ch`."
              }
            },
            "exercises": {
              "css-u2-l2-ex1": {
                "title": "Convert fixed size to rem",
                "prompt": "With `html { font-size: 16px; }`, style `<h2 id=\"sub\">Capítulo</h2>` to have `font-size: 1.5rem` (`24px`) and `margin-bottom: 0.75rem` (`12px`).",
                "hint": "`1.5 × 16 = 24px` and `0.75 × 16 = 12px`."
              },
              "css-u2-l2-ex2": {
                "title": "Optimal read container in ch and height in dvh",
                "prompt": "Given `<section id=\"portada\" class=\"hero\"><p id=\"resumen\" class=\"editorial\">Texto largo de bienvenida.</p></section>`, configure `.hero` with `min-height: 100dvh` and `.editorial` with `max-width: 65ch`.",
                "hint": "Declare `min-height: 100dvh;` in `.hero` and `max-width: 65ch;` in `.editorial`."
              },
              "css-u2-l2-ex3": {
                "title": "Fix compound shrinking of em in nested lists",
                "prompt": "With `html { font-size: 16px; }`, in `<ul class=\"menu\"><li>Nivel 1<ul><li id=\"n2\">Nivel 2</li></ul></li></ul>`, the `.menu li { font-size: 0.75em; }` rule shrinks `#n2` to `9px` (`16 × 0.75 × 0.75`). Change it to `rem` so that both levels maintain exactly `14px` (`0.875rem`).",
                "hint": "Replace `0.75em` with `0.875rem`."
              },
              "css-u2-l2-ex4": {
                "title": "Fluid title with clamp() and proportional button in em",
                "prompt": "With `html { font-size: 16px; }` and in a *viewport* of `1000px`, style `<h1 id=\"titulo-fluido\">Guía</h1><button id=\"cta\" class=\"pill\">Ir</button>` by defining in `#titulo-fluido` `font-size: clamp(1.5rem, 2vw + 1rem, 2.75rem)` and in `.pill` `font-size: 1.25rem` and `padding: 0.5em 1.5em`.",
                "hint": "In `.pill`, `0.5em` of `20px` are `10px` and `1.5em` are `30px`."
              }
            }
          }
        },
        "Modos de visualización (display: block, inline, inline-block, none) y desbordamiento (overflow, text-overflow)": {
          "title": "Display modes (display: block, inline, inline-block, none) and overflow (overflow, text-overflow)",
          "content": {
            "theory": "The `display` property defines the participation role of a box in the layout flow:\n- **`block`**: starts on a new line, stretches to `100%` of the default available width and respects `width`, `height`, `padding` and `margin` on all four sides (`<div>`, `<p>`, `<section>`).\n- **`inline`**: flows within the text line without causing jumps; **ignores `width`, `height`, `margin-top` and `margin-bottom`** (`<span>`, `<a>`, `<strong>`).\n- **`inline-block`**: flows inline next to other neighboring elements, but **does respect vertical `width`, `height`, `padding` and `margin`**, useful for badges or button-links when not using Flexbox.\n- **`none`**: Removes the element completely from the render tree (it does not take up space or is accessible). To visually hide it while conserving its space, `visibility: hidden` is used.\n\nWhen the content exceeds the fixed dimensions of your box, **`overflow`** intervenes:\n- `visible` (defect): Content overhangs the edge.\n- `hidden` / `clip`: trims what is excess (`clip` also prevents programmatic scrolling).\n- `auto`: Show scrollbars only when the content actually overflows.\n\nTo truncate a line of text with an ellipsis (`...`), three coordinated declarations are required: `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`.",
            "context": "Knowing why a `<span>` ignores `width` and `margin-top` or how to truncate long file names without breaking a panel card avoids the most common visual bugs in data interfaces.",
            "comparison": "- **Try to set `width: 120px` to a `<a>` or `<span>`**: with `display: inline` the browser ignores the property; requires `inline-block` or `block`.\n- **Apply `text-overflow: ellipsis` on its own**: without `white-space: nowrap` and `overflow: hidden` the text simply breaks lines and is never truncated.\n- **Confusing `display: none` with `opacity: 0`**: `opacity: 0` continues to take up space and capture clicks; `display: none` removes the box from the flow.",
            "instructions": "Distinguish how boxes behave in the normal flow according to display (block, inline, inline-block, none) and control content that exceeds its container through overflow (hidden, auto, clip) and truncation of a line with text-overflow: ellipsis.",
            "examples": {
              "css-u2-l3-example-1": {
                "title": "inline vs inline-block with explicit dimensions",
                "explanation": "Show that `inline` ignores `width: 140px` while `inline-block` respects width and height on the same line."
              },
              "css-u2-l3-example-2": {
                "title": "Clean truncation with text-overflow: ellipsis",
                "explanation": "Combines `white-space: nowrap`, `overflow: hidden`, and `text-overflow: ellipsis` over a bounded width."
              }
            },
            "exercises": {
              "css-u2-l3-ex1": {
                "title": "Convert link to inline button with inline-block",
                "prompt": "Given `<nav><a id=\"lnk\" class=\"chip\" href=\"#\">CSS</a></nav>`, make `.chip` `inline-block` with `width: 120px` and `padding: 8px 12px`.",
                "hint": "Adds `display: inline-block;`, `width: 120px;` and `padding: 8px 12px;`."
              },
              "css-u2-l3-ex2": {
                "title": "Hide panel without residual space and activate auto scrolling",
                "prompt": "Given `<div id=\"oculto\" class=\"cerrado\">Secreto</div><div id=\"consola\" class=\"visor\">Líneas...</div>`, hide `.cerrado` from the stream with `display: none` and set `.visor` with `height: 120px` and auto vertical scrolling (`overflow-y: auto`).",
                "hint": "Use `display: none;` in `.cerrado` and `height: 120px; overflow-y: auto;` in `.visor`."
              },
              "css-u2-l3-ex3": {
                "title": "Fix broken truncation due to lack of nowrap and overflow",
                "prompt": "Given `<span id=\"usuario\" class=\"nombre-corto\">Alejandra Rodríguez Castellanos</span>`, the current rule only defines `display: block`, `width: 150px` and `text-overflow: ellipsis`, so the text wraps over multiple lines. Add the two missing properties to truncate it to a single line.",
                "hint": "Add `white-space: nowrap;` and `overflow: hidden;`."
              },
              "css-u2-l3-ex4": {
                "title": "Compact inline label bar and clipped code block",
                "prompt": "Given `<div class=\"registro\"><span id=\"tag\" class=\"badge\">LOG</span><pre id=\"salida\" class=\"codigo\">linea1\nlinea2\nlinea3</pre></div>`, style `.badge` as `inline-block` with `padding: 4px 10px` and `margin-bottom: 8px`, and style `.codigo` as `block` with `width: 260px`, `height: 80px`, `box-sizing: border-box` and `overflow: auto`.",
                "hint": "Include `box-sizing: border-box;` in `.codigo` to respect `260px` and `80px`."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 2 Exam: Box Model, Units and Flow",
        "description": "Test your understanding of the box model, box-sizing, margin collapse, relative units, and display/overflow modes.",
        "theoryQuestions": {
          "css-u2-q1": {
            "prompt": "One card has `box-sizing: content-box; width: 300px; padding: 15px; border: 5px solid black;`. What will be its total rendered width in pixels?",
            "options": [
              "300px",
              "320px",
              "340px",
              "310px"
            ],
            "explanation": "Under `content-box` content (`300`), left and right padding (`15 + 15 = 30`), and borders (`5 + 5 = 10`) are added, totaling `340px`."
          },
          "css-u2-q2": {
            "prompt": "Two consecutive sibling blocks in normal flow have `margin-bottom: 30px` in the first and `margin-top: 20px` in the second. What vertical distance separates them?",
            "options": [
              "30px",
              "50px",
              "20px",
              "10px"
            ],
            "explanation": "In normal vertical block flow, adjacent positive margins collapse to the larger of the two (`max(30, 20) = 30px`)."
          },
          "css-u2-q3": {
            "prompt": "What unit should be applied in `max-width` of an editorial article to limit the lines to ~65 characters regardless of the design?",
            "options": [
              "dvh",
              "ch",
              "%",
              "vw"
            ],
            "explanation": "`1ch` represents the width of the character `\"0\"` of the font in use, allowing optimal reading lengths to be set such as `65ch`."
          },
          "css-u2-q4": {
            "prompt": "Why doesn't `span { width: 200px; margin-top: 30px; }` produce the expected size and vertical separation?",
            "options": [
              "Because `span` only accepts units in `%`.",
              "Because `margin-top` is prohibited in HTML5.",
              "Because `span` is `display: inline` by default and ignores `width`, `height` and vertical margins.",
              "Because it requires `box-sizing: content-box`."
            ],
            "explanation": "`inline` boxes adapt to the flow of text and omit explicit dimensions and top/bottom margins; require `inline-block` or `block`."
          },
          "css-u2-q5": {
            "prompt": "In addition to `text-overflow: ellipsis`, what two properties are required to truncate a single line with an ellipsis?",
            "options": [
              "display: inline and visibility: hidden",
              "word-break: break-all and overflow: visible",
              "overflow: scroll and height: auto",
              "white-space: nowrap and overflow: hidden"
            ],
            "explanation": "`white-space: nowrap` prevents the line break and `overflow: hidden` trims the excess so that `text-overflow: ellipsis` draws `...`."
          }
        },
        "practicalTasks": {
          "css-u2-p1": {
            "title": "Stable box with border-box, rem and ch",
            "prompt": "With `html { font-size: 16px; }`, style `<article id=\"nota\" class=\"post\">Artículo breve</article>` by applying `.post` to `box-sizing: border-box`, `width: 20rem`, `max-width: 60ch`, `padding: 1.25rem`, and `border: 2px solid #cbd5e1`.",
            "hint": "`20rem = 320px` and `1.25rem = 20px` when `html` measures `16px`."
          },
          "css-u2-p2": {
            "title": "Summary card with inline-block badge and truncated title",
            "prompt": "Given `<div class=\"resumen\"><span id=\"cat\" class=\"etiqueta\">CSS</span><h3 id=\"tit\" class=\"titulo-largo\">Especificación técnica de maquetación moderna</h3></div>`, set `.etiqueta` to `inline-block` with `box-sizing: border-box`, `width: 90px`, and `padding: 4px 8px`, and `.titulo-largo` to `width: 200px`, `white-space: nowrap`, `overflow: hidden`, and `text-overflow: ellipsis`.",
            "hint": "Add `box-sizing: border-box;` to `.etiqueta` so that `padding` does not add to the width of `90px`."
          }
        }
      }
    },
    "color-tipografia-y-temas": {
      "title": "Color, typography and visual themes",
      "description": "Master modern color models (hex, rgb, hsl, oklch), WCAG contrast, web typography with unitless line-height and text-wrap, custom properties in :root, and synchronized light/dark themes with color-scheme and light-dark().",
      "lessons": {
        "Modelos de color (hex, rgb, hsl, oklch), opacidad y contraste legible (WCAG)": {
          "title": "Color models (hex, rgb, hsl, oklch), opacity and readable contrast (WCAG)",
          "content": {
            "theory": "Modern CSS supports four main notations without the need for legacy `rgba()`/`hsla()` functions:\n- **Hexadecimal (`#rrggbb` / `#rrggbbaa`)**: compacts `00`–`ff` values per red, green and blue channel (optional last two digits control transparency, e.g. `#0f172a80`).\n- **Functional RGB (`rgb(15 23 42 / 0.85)`)**: Modern space-separated syntax with slash `/` for the alpha channel (`0` to `1` or `%`).\n- **HSL (`hsl(220 90% 56% / 0.9)`)**: separates **Hue** (*Hue*, `0–360`), **Saturation** (`0–100%`) and **Lightness** (*Lightness*, `0–100%`), making it easier to create lighter or darker variants while maintaining the same tone.\n- **OKLCH (`oklch(62% 0.19 250)`)**: uniform perceptual model where the first figure (`L`, perceived lightness), the second (`C`, chroma) and the third (`H`, hue) keep the perceived brightness constant when rotating hues, ideal for accessible palettes.\n\nIt is crucial to differentiate the **opacity of the alpha channel** (`background-color: rgb(15 23 42 / 0.2)`) from the **property `opacity: 0.2`**: the alpha channel only makes that color property transparent, while `opacity` dims the entire box including text, borders and children. For readability, WCAG AA guidelines require at least **4.5:1** on regular text and **3:1** on large text or graphic components.",
            "context": "Choosing an attractive accent color is not enough if the white text Given it is illegible or if making a background semi-transparent also fades the text inside. Understanding the perceptual models (`hsl` and `oklch`) and the alpha channel avoids real accessibility problems.",
            "comparison": "- **Use `opacity: 0.5` to make a background translucent**: makes the child text grayish and difficult to read; uses alpha channel on `background-color`.\n- **Mix commas with slash `/` in `rgb()`**: `rgb(255, 0, 0 / 0.5)` is invalid; the syntax with `/` uses spaces (`rgb(255 0 0 / 0.5)`).\n- **Rely on `hsl()` to equalize contrast between yellow and blue**: `hsl(60 100% 50%)` looks much brighter than `hsl(240 100% 50%)`; `oklch()` does retain stable perceptual luminosity.",
            "instructions": "Represent colors and transparencies with modern syntax (#rrggbb, rgb(), hsl(), oklch()), distinguish the opacity of an alpha channel versus full-box opacity, and ensure readable contrast according to WCAG AA criteria.",
            "examples": {
              "css-u3-l1-example-1": {
                "title": "Modern alpha channel in rgb() vs hsl()",
                "explanation": "Use modern slash syntax `/` in `rgb()` to dim just the background without affecting the text."
              },
              "css-u3-l1-example-2": {
                "title": "Perceptual palette with oklch() and high contrast",
                "explanation": "Defines a controlled brightness green button to `oklch()` with high contrast white text."
              }
            },
            "exercises": {
              "css-u3-l1-ex1": {
                "title": "Background transparency without fading text",
                "prompt": "Given `<div id=\"alerta\" class=\"capa\"><span id=\"msg\">Aviso</span></div>`, configure `.capa` with `background-color: rgb(37 99 235 / 0.5)` and white text `rgb(255 255 255)` without modifying `opacity`.",
                "hint": "Use spaces and forward slash: `background-color: rgb(37 99 235 / 0.5);`."
              },
              "css-u3-l1-ex2": {
                "title": "Button variants using hsl()",
                "prompt": "Given `<button id=\"b-suave\" class=\"suave\">Info</button><button id=\"b-fuerte\" class=\"fuerte\">Enviar</button>`, give `.suave` a background `hsl(210 100% 95%)` with text `hsl(210 80% 25%)`, and give `.fuerte` a background `hsl(210 90% 45%)` with white text `#ffffff`.",
                "hint": "Write `hsl(210 100% 95%)` and `hsl(210 80% 25%)` to `.suave`, and `hsl(210 90% 45%)` to `.fuerte`."
              },
              "css-u3-l1-ex3": {
                "title": "Fix low contrast and legacy opacity bug",
                "prompt": "Given `<div id=\"tarjeta\" class=\"aviso-roto\">Texto importante</div>`, the rule uses `opacity: 0.2` and text `#cbd5e1` on a background `#f8fafc`, making it illegible. Replace it with `background-color: rgb(15 23 42 / 0.9)`, remove `opacity`, and set `rgb(248 250 252)` text with high contrast.",
                "hint": "Remove `opacity: 0.2;`, put `background-color: rgb(15 23 42 / 0.9);` and `color: rgb(248 250 252);`."
              },
              "css-u3-l1-ex4": {
                "title": "State badge with oklch() and hexadecimal translucent border",
                "prompt": "Given `<span id=\"estado\" class=\"estado-ok\">Operativo</span>`, define `.estado-ok` with `background-color: oklch(93% 0.06 145)`, text `oklch(32% 0.10 145)`, and border `2px solid #16653440` (8-digit hexadecimal with `40` transparency).",
                "hint": "Applies `background-color: oklch(93% 0.06 145);`, `color: oklch(32% 0.10 145);` and `border: 2px solid #16653440;`."
              }
            }
          }
        },
        "Tipografía web y ritmo vertical (font-family, font-weight, line-height, letter-spacing, text-wrap: balance)": {
          "title": "Web typography and vertical rhythm (font-family, font-weight, line-height, letter-spacing, text-wrap: balance)",
          "content": {
            "theory": "Typography in CSS relies on five key properties:\n- **`font-family`**: Comma-separated ordered list of fonts ending in a generic family (`sans-serif`, `serif`, `monospace`). Names with spaces are enclosed in quotes (`\"Space Grotesk\", system-ui, sans-serif`).\n- **`font-weight`**: Numeric weight from `100` to `900` (normal `400`, bold `700`).\n- **`line-height`**: line height. **It is recommended to use a unitless number** (e.g. `1.6` in body and `1.15` in large headlines) because children inherit the multiplying factor and scale it to their own `font-size`, rather than inheriting a fixed value in `px` which would cause overlap.\n- **`letter-spacing`**: Character spacing adjustment in `em` (for example `-0.02em` in large headlines or `0.06em` in uppercase labels).\n- **`text-wrap`**: `balance` distributes the lines of short titles (`h1`–`h3`) symmetrically to avoid single words at the end, while `pretty` avoids orphan lines at the end of paragraphs.",
            "context": "Even with a careful palette, an article with tight line spacing (`1.0`) or headlines with an orphan word in the last line is tiring to the eyes. Correctly setting `line-height` unitless and typographic properties transforms the readability of any interface.",
            "comparison": "- **Define `line-height: 24px` or `1.5em` in `body`**: the `<h1>` of `40px` inherit `24px` line height and their lines end up colliding with each other; use `line-height: 1.5` without drive.\n- **Use negative `letter-spacing` in small body text**: blurs the reading; reserve it for large headlines or adjust it slightly positive for all-caps microtags.\n- **Forget final generic family in `font-family`**: If the custom font does not load, the browser will fall to the system default font without guidance.",
            "instructions": "Build secure font stacks with system support, adjust weights, unitless line spacing and tracking according to visual hierarchy, and balance line breaks in headlines with text-wrap: balance or paragraphs with text-wrap: pretty.",
            "examples": {
              "css-u3-l2-example-1": {
                "title": "Clean unitless line-height inheritance",
                "explanation": "A `line-height: 1.5` in `.articulo` scales proportionally to both `32px` (`48px`) and `16px` (`24px`)."
              },
              "css-u3-l2-example-2": {
                "title": "Uppercase label with letter-spacing and monospaced font",
                "explanation": "Combines monospaced font, semi-bold weight, wide tracking `0.08em` and `text-transform: uppercase`."
              }
            },
            "exercises": {
              "css-u3-l2-ex1": {
                "title": "Secure font stack and readable line height",
                "prompt": "Given `<p id=\"texto\" class=\"cuerpo\" style=\"font-size: 16px;\">Lectura principal del sitio.</p>`, define in `.cuerpo` `font-family: \"Fira Sans\", system-ui, sans-serif;` and `line-height: 1.6;`.",
                "hint": "Remember to surround `\"Fira Sans\"` with quotes and write `line-height: 1.6;` without `px` or `em`."
              },
              "css-u3-l2-ex2": {
                "title": "Balanced holder with adjusted weight and tracking",
                "prompt": "Given `<h1 id=\"titulo\" class=\"display\" style=\"font-size: 40px;\">Arquitectura de interfaces accesibles</h1>`, style `.display` with `font-weight: 700`, `line-height: 1.15`, `letter-spacing: -0.02em`, and `text-wrap: balance`.",
                "hint": "Write exactly the four properties inside `.display`."
              },
              "css-u3-l2-ex3": {
                "title": "Fix vertical collision due to fixed line-height in px",
                "prompt": "Given `<section class=\"nota\"><h2 id=\"sub\" style=\"font-size: 30px;\">Título grande</h2><p id=\"p-nota\" style=\"font-size: 16px;\">Detalle</p></section>`, `.nota` declares `line-height: 20px;`, leaving `<h2>` of `30px` with overlapping lines. Change it to a unitless factor `1.5` so that `<h2>` scales to `45px` and `<p>` to `24px`.",
                "hint": "Replaces `20px` with driveless `1.5`."
              },
              "css-u3-l2-ex4": {
                "title": "Complete vertical rhythm between heading, kicker and paragraph",
                "prompt": "Given `<header class=\"editorial\"><span id=\"cat\" class=\"kicker\">Módulo 3</span><h2 id=\"tit\" class=\"encabezado\">Escalas tipográficas</h2><p id=\"desc\" class=\"bajada\" style=\"font-size: 16px;\">Contenido descriptivo.</p></header>`, apply to `.kicker` source `monospace`, `font-size: 12px`, `letter-spacing: 0.08em` and `text-transform: uppercase`; to `.encabezado` `font-weight: 700`, `line-height: 1.2` and `text-wrap: balance`; and to `.bajada` `line-height: 1.6` and `text-wrap: pretty`.",
                "hint": "Includes `font-family: \"JetBrains Mono\", monospace;` in `.kicker`."
              }
            }
          }
        },
        "Propiedades personalizadas (--tokens en :root, var(--token, respaldo) y alcance en cascada)": {
          "title": "Custom properties (--tokens in :root, var(--token, fallback), and cascading scope)",
          "content": {
            "theory": "**Custom properties** (CSS variables) are required to begin with a double dash `--` (they are case sensitive, `--Color` ≠ `--color`). They are declared inside any selector—usually `:root` for global scope equivalent to `<html>`—and read by the **`var(--nombre, valor-de-respaldo)`** function.\n\nIts essential rules in the style engine are:\n1. **Inherit by default**: If you set `--acento: #2563eb;` to `.tarjeta`, any internal child can read `var(--acento)`.\n2. **Cascaded local scope**: You can redefine `--acento: #dc2626;` within `.tarjeta.error` without rewriting the `border-color: var(--acento)` or `color: var(--acento)` rules of the children.\n3. **Safe Backup**: `var(--radio, 8px)` uses `8px` if `--radio` is undefined or invalid in that scope.\n4. **Composition with `calc()`**: Variables store fragments of value that you can combine in real time, for example `padding: calc(var(--unidad) * 2);`.",
            "context": "In a real design system you don't repeat `#2563eb` or `16px` in fifty files: you centralize `--color-primario` and `--espacio-base` in `:root`, and allow a featured card or `.peligro` variant to redefine only the local `--acento` token to update its entire child tree.",
            "comparison": "- **Use CSS variables in property names or selectors**: `var(--lado): 10px;` or `@media (min-width: var(--bp))` **not valid** in standard CSS; `var()` only works on property values.\n- **Define `--token: initial;` expecting to trigger fallback**: if the variable is declared empty or invalid after resolving, it loses the expected type; to use the fallback on `var(--x, 12px)`, `--x` must be undefined on that branch.\n- **Forget the double dash `--`**: writing `root { color-primario: red; }` is ignored as an unknown property.",
            "instructions": "Define global design tokens in :root, consume them with var(--name, fallback), override their scope locally in specific components without duplicating CSS rules, and understand that custom properties actively participate in cascading and inheritance.",
            "examples": {
              "css-u3-l3-example-1": {
                "title": "Global tokens in :root and backup value",
                "explanation": "Declare tokens in `:root`, operate with `calc()`, and apply a fallback `6px` when `--radio-no-definido` does not exist."
              },
              "css-u3-l3-example-2": {
                "title": "Cascade local scope on a component",
                "explanation": "Redefining `--color-acento` to `.caja.urgente` updates `.insignia` automatically without duplicating its rules."
              }
            },
            "exercises": {
              "css-u3-l3-ex1": {
                "title": "Declare tokens in :root and apply them to a card",
                "prompt": "Given `<section id=\"panel\" class=\"card\">Contenido</section>`, declare in `:root` `--fondo-card: rgb(248, 250, 252);` and `--borde-card: rgb(203, 213, 225);`, and apply them in `.card` using `background-color` and `border: 2px solid var(--borde-card)`.",
                "hint": "Use `background-color: var(--fondo-card);` and `border: 2px solid var(--borde-card);`."
              },
              "css-u3-l3-ex2": {
                "title": "Apply fallback value in var() for missing token",
                "prompt": "Given `<div id=\"bloque\" class=\"modulo\">Módulo</div>`, `:root` only defines `--unidad: 10px;`. Style `.modulo` using `padding: calc(var(--unidad) * 2)` (`20px`) and `color: var(--texto-opcional, rgb(30, 41, 59))` without setting `--texto-opcional` to `:root`.",
                "hint": "`color: var(--texto-opcional, rgb(30, 41, 59));`."
              },
              "css-u3-l3-ex3": {
                "title": "Fix misreferenced and case sensitive variable",
                "prompt": "Given `<button id=\"btn\" class=\"cta\">Enviar</button>`, the initial code fails because `:root` defines `--colorBtn` in camelCase but `.cta` looks for `var(colorbtn)`. Correct both to use `--color-btn: rgb(124, 58, 237)` (`#7c3aed`) and apply it correctly.",
                "hint": "Make sure that both the declaration and `var(...)` use exactly `--color-btn`."
              },
              "css-u3-l3-ex4": {
                "title": "Subtree theming by redefining a single token",
                "prompt": "Given `<div class=\"panel\"><button id=\"b-info\" class=\"pill\">Info</button></div><div class=\"panel peligro\"><button id=\"b-err\" class=\"pill\">Borrar</button></div>`, set `--tono: rgb(2, 132, 199)` to `.panel`, override `--tono: rgb(220, 38, 38)` to `.panel.peligro`, and write a single rule `.pill` that uses `background-color: var(--tono)` and `color: rgb(255, 255, 255)`.",
                "hint": "`.pill` only needs `background-color: var(--tono); color: rgb(255, 255, 255);`."
              }
            }
          }
        },
        "Temas claro y oscuro sincronizados (color-scheme, @media (prefers-color-scheme), función light-dark())": {
          "title": "Synchronized light and dark themes (color-scheme, @media (prefers-color-scheme), light-dark() function)",
          "content": {
            "theory": "A robust light/dark theme system is built on three layers:\n1. **`color-scheme` Property**: Declaring `:root { color-scheme: light dark; }` informs the browser that the page supports both schemes, automatically adapting scroll bars, checkboxes, form backgrounds and the default canvas color. To force a specific theme on a block (or on the entire `:root` by pressing a switch) assign `color-scheme: dark;` or `color-scheme: light;`.\n2. **Semantic tokens + `@media (prefers-color-scheme: dark)`**: Instead of naming variables `--blanco` or `--negro`, they are named by intent (`--superficie`, `--texto`, `--borde`). Inside `@media (prefers-color-scheme: dark) { :root { --superficie: #0f172a; --texto: #f8fafc; } }` are automatically remapped when the operating system is in dark mode.\n3. **Modern function `light-dark(valorClaro, valorOscuro)`**: available once `color-scheme: light dark;` (or `light` / `dark`) is declared, allows you to declare both values ​​on a single line: `--superficie: light-dark(#ffffff, #0f172a);`. The browser dynamically resolves the first value if effective `color-scheme` is light, or the second if it is dark.",
            "context": "A poorly implemented dark mode leaves bright white scroll bars or unreadable native controls next to a dark background, or requires duplicating hundreds of CSS lines. Combining semantic tokens, `color-scheme` and `light-dark()` keeps the interface consistent and easy to toggle manually or depending on the operating system.",
            "comparison": "- **Use `light-dark()` without declaring `color-scheme`**: If the element or `:root` does not have `color-scheme: light dark` (or `dark`/`light`), `light-dark()` always returns the clear value and never changes.\n- **Invert pure colors (`#ffffff` ↔ `#000000`) without adjusting elevation or contrast**: pure black `#000` with text `#fff` generates visual halo; In dark mode, deep slate gray (`#0b1120` / `#0f172a`) and slightly smoothed text (`#f1f5f9`) are usually preferred.\n- **Forgetting that the manual selector must defeat or coexist with the media query**: if a user forces `[data-theme=\"light\"]`, that rule must set `color-scheme: light;` and the corresponding tokens to respect their manual choice.",
            "instructions": "Synchronize native browser controls using color-scheme, adapt semantic tokens with @media (prefers-color-scheme: dark) or explicit attributes, and simplify light/dark pairs with the modern CSS function light-dark().",
            "examples": {
              "css-u3-l4-example-1": {
                "title": "Semantic pairs with light-dark() and color-scheme",
                "explanation": "Declare `--fondo` and `--tinta` only once using `light-dark()` and switch each block with `color-scheme`."
              },
              "css-u3-l4-example-2": {
                "title": "Media query @media (prefers-color-scheme: dark) with tokens",
                "explanation": "Redefines tokens in `:root` automatically based on operating system preference."
              }
            },
            "exercises": {
              "css-u3-l4-ex1": {
                "title": "Activate dual color-scheme in root",
                "prompt": "Given `<input id=\"campo\" type=\"text\" placeholder=\"Buscar\">`, configure `:root` to indicate dual light and dark scheme support (`color-scheme: light dark;`).",
                "hint": "Write `color-scheme: light dark;` inside `:root`."
              },
              "css-u3-l4-ex2": {
                "title": "Style responsive card with light-dark()",
                "prompt": "Given `<div id=\"card-l\" class=\"card\" style=\"color-scheme: light;\">A</div><div id=\"card-d\" class=\"card\" style=\"color-scheme: dark;\">B</div>`, style `.card` using `light-dark()` so that `background-color` is `rgb(255, 255, 255)` in light and `rgb(15, 23, 42)` in dark, and `color` is `rgb(15, 23, 42)` in light and `rgb(241, 245, 249)` in dark.",
                "hint": "`background-color: light-dark(rgb(255, 255, 255), rgb(15, 23, 42));`."
              },
              "css-u3-l4-ex3": {
                "title": "Fix light-dark() blocked due to lack of color-scheme",
                "prompt": "Given `<section id=\"preview\" class=\"vista\" data-modo=\"oscuro\">Vista previa</section>`, rule `.vista[data-modo=\"oscuro\"]` forgot to set `color-scheme: dark;` and `light-dark()` still shows white. Correct it so that it fully resolves `rgb(30, 41, 59)` and text `rgb(248, 250, 252)`.",
                "hint": "Add `color-scheme: dark;` inside `.vista[data-modo=\"oscuro\"]`."
              },
              "css-u3-l4-ex4": {
                "title": "Dual synchronized system with tokens, @media (prefers-color-scheme: dark) and manual selector",
                "prompt": "Given `<div id=\"tema-auto\" class=\"superficie\">Auto</div><div id=\"tema-forzado\" class=\"superficie\" data-theme=\"dark\">Oscuro</div>`, declare in `:root` `color-scheme: light dark; --bg: rgb(255, 255, 255); --fg: rgb(15, 23, 42); --borde: rgb(203, 213, 225);`. Add `@media (prefers-color-scheme: dark)` by redefining those tokens to `:root` (`rgb(15, 23, 42)`, `rgb(248, 250, 252)`, `rgb(51, 65, 85)`), add `[data-theme=\"dark\"]` with `color-scheme: dark` and the same dark values, and style `.superficie` by consuming all three tokens.",
                "hint": "Use `border: 1px solid var(--borde);` inside `.superficie`."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 3 Quiz: Color, Typography, and Visual Themes",
        "description": "Test your mastery of modern color models, WCAG contrast, web typography, CSS tokens in :root, and light/dark themes with color-scheme and light-dark().",
        "theoryQuestions": {
          "css-u3-q1": {
            "prompt": "What is the practical difference between `background-color: rgb(15 23 42 / 0.4);` and `opacity: 0.4;` on a card with text?",
            "options": [
              "`opacity: 0.4` makes the background, text and children semi-transparent; The alpha channel affects only the background.",
              "They are exactly equivalent in the browser.",
              "`rgb(... / 0.4)` also dims the element's text.",
              "`opacity` only works on edges."
            ],
            "explanation": "`opacity` creates a semi-transparent composition group for the entire box and its descendants, while the alpha channel applies only to the color property where it appears."
          },
          "css-u3-q2": {
            "prompt": "What main advantage does `oklch()` offer over `hsl()` when building interface palettes?",
            "options": [
              "It works without commas or parentheses.",
              "Only supports gray tones.",
              "It maintains the perceived luminosity uniform when changing the hue, preventing a yellow from appearing much brighter than a blue with the same percentage.",
              "Automatically increases font size."
            ],
            "explanation": "`oklch()` is designed in a uniform perceptual space where the first component (`L`) corresponds to the actual brightness perceived by the human eye."
          },
          "css-u3-q3": {
            "prompt": "Why should `line-height: 1.5;` (unitless) be declared in `body` instead of `line-height: 24px;`?",
            "options": [
              "Because `line-height` in `px` is invalid in CSS3.",
              "Because the child elements inherit the factor `1.5` and multiply it by their own `font-size`, preventing large headers from being squashed into `24px`.",
              "Because it reduces the width of the document by half.",
              "Because it activates `text-wrap: balance`."
            ],
            "explanation": "With values ​​with a fixed unit (`24px`) or relative unit (`1.5em`), the value already calculated in pixels is inherited; Without unity proportion is inherited."
          },
          "css-u3-q4": {
            "prompt": "If `--color-borde` is not defined on the element or its ancestors, what does `border-color: var(--color-borde, #94a3b8);` produce?",
            "options": [
              "Ignore the entire rule for missing variables.",
              "Paint the border pure black.",
              "Throws a CSS syntax error.",
              "Applies the fallback value `#94a3b8`."
            ],
            "explanation": "The second parameter of `var(--nombre, respaldo)` acts as an alternative value when the custom property is not defined."
          },
          "css-u3-q5": {
            "prompt": "What property must be set for the `light-dark(#fff, #111)` function to toggle between both colors?",
            "options": [
              "text-wrap",
              "color-scheme (for example light dark, light or dark)",
              "font-weight",
              "box-sizing"
            ],
            "explanation": "`light-dark()` queries the effective color scheme resolved by `color-scheme` in the element or inherited from `:root`."
          },
          "css-u3-q6": {
            "prompt": "What type of content is `text-wrap: balance` intended for?",
            "options": [
              "Financial tables of 500 rows.",
              "Source code in `<pre>`.",
              "Headlines and short texts (usually up to ~6 lines) to balance the length of each line and avoid orphan words.",
              "Horizontal lists of images."
            ],
            "explanation": "`text-wrap: balance` computes harmonic partitions on short blocks without penalizing the performance of long blocks."
          }
        },
        "practicalTasks": {
          "css-u3-p1": {
            "title": "Typographic reading and contrast tokens in :root",
            "prompt": "Given `<article id=\"post\" class=\"articulo\"><h1 id=\"tit\" style=\"font-size: 32px;\">Guía</h1><p id=\"cuerpo\" style=\"font-size: 16px;\">Texto</p></article>`, declare in `:root` `--bg-doc: rgb(255 255 255);` and `--fg-doc: rgb(15 23 42);`, apply them to `.articulo` together with `line-height: 1.6`, and give `.articulo h1` `line-height: 1.2`, `font-weight: 700` and `text-wrap: balance`.",
            "hint": "`32 × 1.2 = 38.4` and `16 × 1.6 = 25.6`."
          },
          "css-u3-p2": {
            "title": "Translucent button with oklch() and alpha channel",
            "prompt": "Given `<div class=\"barra\"><button id=\"b-alerta\" class=\"aviso-btn\">Revisar</button></div>`, style `.aviso-btn` with `background-color: rgb(239 68 68 / 0.15)`, `color: oklch(40% 0.16 25)` and `border: 1px solid oklch(55% 0.18 25)`, keeping `opacity: 1`.",
            "hint": "Use spaces and `/` inside `rgb(...)`."
          },
          "css-u3-p3": {
            "title": "Dual card with light-dark() and local tokens",
            "prompt": "Given `<section id=\"caja-c\" class=\"panel\" data-mode=\"light\">Claro</section><section id=\"caja-o\" class=\"panel\" data-mode=\"dark\">Oscuro</section>`, configure `.panel` with `color-scheme: light dark`, `--panel-bg: light-dark(rgb(241, 245, 249), rgb(30, 41, 59))`, `--panel-fg: light-dark(rgb(15, 23, 42), rgb(248, 250, 252))` and apply them to `background-color` and `color`. Add rules for `[data-mode=\"light\"]` (`color-scheme: light`) and `[data-mode=\"dark\"]` (`color-scheme: dark`).",
            "hint": "Change only `color-scheme` to `[data-mode=\"light\"]` and `[data-mode=\"dark\"]`."
          }
        }
      }
    },
    "flexbox-moderno": {
      "title": "One-dimensional layout with Flexbox",
      "description": "Master the Flexbox model: main and cross axes, alignment with justify-content and align-items, gap, flex-wrap, flex-grow/shrink/basis, align-self, order and production patterns.",
      "lessons": {
        "Contenedor flex, ejes principal/cruzado y alineación (display: flex, flex-direction, justify-content, align-items, gap)": {
          "title": "Flex container, main/cross axes and alignment (display: flex, flex-direction, justify-content, align-items, gap)",
          "content": {
            "theory": "By declaring `display: flex` in a parent element (**flex container**), its direct children become **flex items** and are arranged along two perpendicular axes:\n- **Main axis (`main axis`)**: defined by `flex-direction`: `row` (default horizontal), `column` (vertical), `row-reverse` or `column-reverse`.\n- **Cross axis (`cross axis`)**: always perpendicular to the main axis (vertical when it is `row`, horizontal when it is `column`).\n\nThe alignment properties act **on each axis, not on fixed \"horizontal/vertical\"**:\n- **`justify-content`**: Aligns and distributes free space on the **main axis** (`flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`).\n- **`align-items`**: aligns items on the **cross axis** (default `stretch`, `flex-start`, `center`, `flex-end`, `baseline`).\n- **`gap` (`row-gap` / `column-gap`)**: introduces uniform separation **between** adjacent items without adding excess space on the outer edges.",
            "context": "Aligning an icon next to text, spreading links to the ends of a header, or perfectly centering a box on the screen used to require tables or fragile manual calculations. With Flexbox you control distribution and spacing in a single dimension with few lines.",
            "comparison": "- **Assume `justify-content: center` always centers horizontally**: If you change to `flex-direction: column`, `justify-content` becomes centered **vertically** and `align-items` controls the horizontal axis.\n- **Apply `justify-content` on the children instead of the parent**: `display: flex`, `justify-content`, `align-items` and `gap` always go in the **parent container**.\n- **Use `margin-right` in each item instead of `gap`**: leave extra margin in the last item; `gap` only separates between siblings.",
            "instructions": "Activate a flex format context (display: flex), distinguish the main axis from the cross axis by changing flex-direction between row and column, and align child elements with justify-content, align-items and gap.",
            "examples": {
              "css-u4-l1-example-1": {
                "title": "Header with separate ends and vertical centering",
                "explanation": "Use `justify-content: space-between` to push both elements to the extremes and `align-items: center` to center them vertically."
              },
              "css-u4-l1-example-2": {
                "title": "Perfect centering in column",
                "explanation": "With `flex-direction: column`, `justify-content: center` centers vertically and `align-items: center` centers horizontally."
              }
            },
            "exercises": {
              "css-u4-l1-ex1": {
                "title": "Horizontal row with uniform gap separation",
                "prompt": "Given `<div id=\"fila\" class=\"acciones\"><button id=\"b1\">A</button><button id=\"b2\">B</button></div>`, configure `.acciones` as flex container in row (`row`) with `gap: 16px`.",
                "hint": "Declare `display: flex;` and `gap: 16px;` in `.acciones`."
              },
              "css-u4-l1-ex2": {
                "title": "Space-between distribution and center alignment",
                "prompt": "Given `<div id=\"toolbar\" class=\"barra\" style=\"width: 400px; height: 60px;\"><span id=\"tit\">Panel</span><button id=\"btn\">Nuevo</button></div>`, convert `.barra` to horizontal flex with `justify-content: space-between` and `align-items: center`.",
                "hint": "Add `display: flex; justify-content: space-between; align-items: center;`."
              },
              "css-u4-l1-ex3": {
                "title": "Correct interchanged axes in container in column",
                "prompt": "Given `<div id=\"stack\" class=\"pila\" style=\"width: 300px; height: 220px;\"><div id=\"item1\" style=\"width: 100px; height: 40px;\">1</div><div id=\"item2\" style=\"width: 100px; height: 40px;\">2</div></div>`, the code wants to align the elements **at the bottom vertically (bottom)** and **centered horizontally**, but applied `align-items: flex-end` and `justify-content: center` with `row` in mind. Correct both values ​​by keeping `flex-direction: column`.",
                "hint": "In `column`, `justify-content` controls up/down (`flex-end`) and `align-items` controls left/right (`center`)."
              },
              "css-u4-l1-ex4": {
                "title": "Profile card with aligned avatar and vertical list",
                "prompt": "On `<article id=\"perfil\" class=\"card-perfil\"><div id=\"avatar\" style=\"width: 48px; height: 48px;\">A</div><div id=\"info\" class=\"datos\"><strong id=\"nom\">Sara</strong><span id=\"rol\">Dev</span></div></article>`, configure `.card-perfil` as a horizontal flex with `align-items: center` and `gap: 16px`, and `.datos` as a flex on `column` with `gap: 4px`.",
                "hint": "`.card-perfil` uses `row` by default; only `.datos` needs `flex-direction: column;`."
              }
            }
          }
        },
        "Control de elementos hijos y envoltura (flex-wrap, flex-grow, flex-shrink, flex-basis, align-self, order)": {
          "title": "Controlling child elements and wrapping (flex-wrap, flex-grow, flex-shrink, flex-basis, align-self, order)",
          "content": {
            "theory": "By default, a flex container tries to fit all items on **a single line** (`flex-wrap: nowrap`), shrinking them if necessary. To allow clean line breaks **`flex-wrap: wrap`** is declared.\n\nWithin **child items**, growth and shrinkage are controlled with three properties (summarized in the **`flex: <grow> <shrink> <basis>`** shorthand):\n- **`flex-grow`**: rate at which an item absorbs excess free space (`0` by default, `1` to expand).\n- **`flex-shrink`**: Shrinkage rate if space is missing (`1` by default; using `0` prevents an icon or button from being squashed).\n- **`flex-basis`**: ideal initial size before distributing free space (`auto` by default, or e.g. `200px`). The shortcut `flex: 1` is equivalent to `flex: 1 1 0%`.\n\nAdditionally, each child can locally override the parent's cross-alignment using **`align-self`** (`flex-start`, `center`, `flex-end`, `stretch`) and alter its visual order using **`order`** (by default `0`; negative values ​​move it before and positive values ​​after). Accessibility Note: `order` only changes the visual order, **not the keyboard tab order**, so it should be used with caution.",
            "context": "In a real dashboard or label group layout, you need labels to jump to the next line when they don't fit, the main column to take up all the extra space while the sidebar keeps `240px` fixed, or a button to stand out aligned below.",
            "comparison": "- **Forget `flex-shrink: 0` on icons or buttons next to long texts**: The text pushes the button and shrinks it below its expected width.\n- **Use `order` to reorder forms or key navigation**: desynchronizes the navigation by `Tab` with what is seen on the screen.\n- **Apply `justify-self` within Flexbox**: Flexbox **ignores `justify-self`**; in the main Flexbox axis `margin-left: auto` is used to push an item to the opposite end.",
            "instructions": "Avoid overflow by enabling multiple flex lines with flex-wrap: wrap, control how items grow, shrink or depart from a base size using flex (flex-grow, flex-shrink, flex-basis), and adjust individual alignment with align-self or visual order with order without breaking accessibility.",
            "examples": {
              "css-u4-l2-example-1": {
                "title": "Fixed column with flex-shrink: 0 and flexible flex panel: 1",
                "explanation": "Keeps `#nav` at fixed `180px` (`flex: 0 0 180px`) and lets `#main` absorb the remaining space (`flex: 1`)."
              },
              "css-u4-l2-example-2": {
                "title": "Tag cloud with flex-wrap: wrap and align-self",
                "explanation": "Allows labels to wrap across multiple rows and aligns `.destacada` at the end with `align-self: flex-end`."
              }
            },
            "exercises": {
              "css-u4-l2-ex1": {
                "title": "Enable line breaks with flex-wrap: wrap",
                "prompt": "Given `<div id=\"grid-tags\" class=\"chips\" style=\"width: 250px;\"><span id=\"c1\" style=\"flex: 0 0 120px;\">Uno</span><span id=\"c2\" style=\"flex: 0 0 120px;\">Dos</span><span id=\"c3\" style=\"flex: 0 0 120px;\">Tres</span></div>`, set `.chips` as a flex container with `flex-wrap: wrap` and `gap: 10px` so that `#c3` goes to the second line.",
                "hint": "Add `flex-wrap: wrap;` and `gap: 10px;`."
              },
              "css-u4-l2-ex2": {
                "title": "Proportional distribution with flex-grow and fixed base width",
                "prompt": "On `<div class=\"fila\" style=\"width: 420px;\"><div id=\"fijo\">Fijo</div><div id=\"a\">A</div><div id=\"b\">B</div></div>`, configure `.fila` with `display: flex` and `gap: 10px`, assign `#fijo` `flex: 0 0 100px`, `#a` `flex: 1 1 0%`, and `#b` `flex: 2 1 0%`.",
                "hint": "`420 - 20 (gaps) - 100 (fijo) = 300px`, which are distributed `1/3` (`100px`) and `2/3` (`200px`)."
              },
              "css-u4-l2-ex3": {
                "title": "Prevent an icon from being crushed with flex-shrink: 0",
                "prompt": "Given `<div class=\"aviso\" style=\"display: flex; width: 240px;\"><div id=\"icono\" class=\"badge-ico\" style=\"width: 48px; height: 48px;\">!</div><p style=\"flex: 1;\">Mensaje largo que empuja al contenedor vecino en espacios reducidos</p></div>`, `#icono` shrinks below `48px` because of the text. Sets `flex-shrink: 0;` and `align-self: center;` to `.badge-ico`.",
                "hint": "Declare `flex-shrink: 0;` and `align-self: center;`."
              },
              "css-u4-l2-ex4": {
                "title": "Individual alignment and controlled visual rearrangement",
                "prompt": "Given `<div id=\"panel\" class=\"barra-item\" style=\"width: 400px; height: 100px;\"><span id=\"s1\">Primero</span><span id=\"s2\" class=\"al-final\">Destacado</span><span id=\"s3\" class=\"arriba\">Último</span></div>`, flex `.barra-item` with `align-items: center` and `gap: 12px`; move `.al-final` visually to the beginning with `order: -1`; and positions `.arriba` at the top edge with `align-self: flex-start` and pushed to the right with `margin-left: auto`.",
                "hint": "In Flexbox, `margin-left: auto` consumes all free space to the left of the item."
              }
            }
          }
        },
        "Patrones reales con Flexbox (barras de navegación responsivas, tarjetas con pie fijo abajo y grupos de botones)": {
          "title": "Real patterns with Flexbox (responsive navigation bars, fixed-bottom cards and button groups)",
          "content": {
            "theory": "Three patterns tested with pure Flexbox cover most one-dimensional needs:\n1. **Adaptive Navigation Bar**: `display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 24px;`. It allows the brand to be on the left and the menu on the right on the desktop, and for the menu to jump cleanly below when there is no space without requiring mandatory media queries.\n2. **Sticky card footer*: By converting each card to `display: flex; flex-direction: column;` and applying `margin-top: auto;` to its footer or final button, the footer always moves down to the bottom edge of the card no matter how much text neighboring cards contain.\n3. **Button Groups and Fair Actions**: Using `display: flex; flex-wrap: wrap; gap: 12px;` with `flex: 1 1 140px;` buttons causes them to share width on wide screens and move to one column on narrow screens.",
            "context": "In daily work you don't implement isolated properties, but real components: a header that doesn't overflow on mobile, a row of price cards whose \"Choose\" button always stays aligned at the bottom no matter how many lines the description has, or a consistent action bar.",
            "comparison": "- **Use `position: absolute; bottom: 0;` to set the footer of a card**: removes the button from the flow and ends up covering the text when the description grows; `flex-direction: column` + `margin-top: auto` preserves the safe stream.\n- **Use `height: 100%` on children within unequal cards without `flex-direction: column`**: the parent must be flex so that `margin-top: auto` absorbs the available vertical space.\n- **Apply `justify-content: space-between` in bars with 3 elements hoping to center the middle one**: if left and right have different widths, the center is displaced; to center an item exactly, either both sides measure the same (`flex: 1`) or CSS Grid is used.",
            "instructions": "Combine the properties of Flexbox into three interface patterns common in production: responsive navigation bars that wrap without breaking, cards of equal height with the footer aligned at the bottom using margin-top: auto, and balanced button groups with minimum width and gap.",
            "examples": {
              "css-u4-l3-example-1": {
                "title": "Cards with foot anchored to the background using margin-top: auto",
                "explanation": "Align both feet to the bottom edge regardless of the different length of the texts."
              },
              "css-u4-l3-example-2": {
                "title": "Surround navigation bar with group of links",
                "explanation": "Cleanly wraps branding and links when the container width is reduced."
              }
            },
            "exercises": {
              "css-u4-l3-ex1": {
                "title": "Equitable and Surround Button Group",
                "prompt": "Given `<div id=\"grupo\" class=\"btn-grupo\" style=\"width: 300px;\"><button id=\"g1\" class=\"btn\">Guardar</button><button id=\"g2\" class=\"btn\">Cancelar</button></div>`, flex `.btn-grupo` with `flex-wrap: wrap` and `gap: 12px`, and give `.btn` `flex: 1 1 120px;`.",
                "hint": "Use `display: flex; flex-wrap: wrap; gap: 12px;` in `.btn-grupo` and `flex: 1 1 120px;` in `.btn`."
              },
              "css-u4-l3-ex2": {
                "title": "Card with bottom button anchored by flex flow",
                "prompt": "Given `<article id=\"tarjeta\" class=\"plan\" style=\"height: 240px;\"><h3>Pro</h3><p>Acceso completo</p><button id=\"elegir\" class=\"cta\">Elegir</button></article>`, set `.plan` as a flex container in column (`padding: 16px; box-sizing: border-box;`) and set `.cta` to the bottom using `margin-top: auto`.",
                "hint": "Apply `margin-top: auto;` to `.cta`."
              },
              "css-u4-l3-ex3": {
                "title": "Fix navigation bar overflowing and sticking links",
                "prompt": "Given `<header id=\"cab\" class=\"top-nav\" style=\"width: 260px;\"><span class=\"brand\">MiSitio</span><nav id=\"menu\" class=\"menu-links\"><a id=\"l1\" style=\"width: 90px; flex-shrink: 0;\">Inicio</a><a id=\"l2\" style=\"width: 90px; flex-shrink: 0;\">Docs</a><a id=\"l3\" style=\"width: 90px; flex-shrink: 0;\">Ayuda</a></nav></header>`, the bar overflows `260px` because neither `.top-nav` nor `.menu-links` have `flex-wrap: wrap` nor `gap`. Correct both by adding `flex-wrap: wrap` and `gap: 8px` in the two rules.",
                "hint": "Add `flex-wrap: wrap;` and `gap: 8px;` to both `.top-nav` and `.menu-links`."
              },
              "css-u4-l3-ex4": {
                "title": "Comparator of two sister cards with aligned foot and group of actions",
                "prompt": "Given `<div id=\"comparador\" class=\"comparador\" style=\"width: 440px;\"><article class=\"ficha\"><h4>Básico</h4><p>Corto</p><div id=\"pie1\" class=\"acciones\"><button>Ver</button><button>Ir</button></div></article><article class=\"ficha\"><h4>Avanzado</h4><p>Texto descriptivo extendido para probar diferencia de altura</p><div id=\"pie2\" class=\"acciones\"><button>Ver</button><button>Ir</button></div></article></div>`, flex `.comparador` with `gap: 16px`, each `.ficha` `flex: 1`, `display: flex`, `flex-direction: column` and `padding: 12px`; and `.acciones` `display: flex`, `gap: 8px` and `margin-top: auto`.",
                "hint": "`.comparador`'s sister cards are stretched by default (`align-items: stretch`), so `margin-top: auto` in `.acciones` aligns both feet."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 4 Exam: One-Dimensional Layout with Flexbox",
        "description": "Evaluate your mastery of main and cross axes, flex-wrap, flex-grow/shrink/basis, align-self, order, and real interface patterns.",
        "theoryQuestions": {
          "css-u4-q1": {
            "prompt": "In a container with `display: flex; flex-direction: column;`, what property centers items **horizontally**?",
            "options": [
              "justify-content: center",
              "align-items: center",
              "flex-wrap: center",
              "justify-self: center"
            ],
            "explanation": "When `flex-direction` is `column`, the main axis is vertical (`justify-content`) and the cross axis becomes horizontal (`align-items`)."
          },
          "css-u4-q2": {
            "prompt": "What value prevents an avatar or icon within a flex row from being squashed when a neighboring text is too long?",
            "options": [
              "flex-shrink: 0",
              "flex-grow: 1",
              "flex-wrap: nowrap",
              "order: 0"
            ],
            "explanation": "By default `flex-shrink` is `1`; setting it to `0` prohibits the browser from reducing the size of the item below its defined base or width."
          },
          "css-u4-q3": {
            "prompt": "Within a horizontal flex bar (`flex-direction: row`), how do you push only the last button to the right edge, leaving the others to the left?",
            "options": [
              "justify-self: end on button",
              "align-self: flex-end on button",
              "margin-left: auto on button",
              "flex-basis: 100% on button"
            ],
            "explanation": "In Flexbox there is no `justify-self`; applying `margin-left: auto` causes the margin to absorb all the previous excess space on the main axis."
          },
          "css-u4-q4": {
            "prompt": "What precaution should you take when using the `order` property in Flexbox?",
            "options": [
              "Only supports positive numbers.",
              "It only alters the visual order on the screen but does not modify the order of the DOM or the navigation with the `Tab` key.",
              "Remove `gap` between items.",
              "Convert the container to a Grid."
            ],
            "explanation": "Visually reordering interactive controls with `order` can be confusing for keyboard users and screen readers because focus follows the order of the HTML."
          },
          "css-u4-q5": {
            "prompt": "So that the final button of several neighboring cards with different amounts of text is aligned to the background without using `position: absolute`, what combination do you apply on each card?",
            "options": [
              "display: inline-block and vertical-align: bottom",
              "flex-wrap: wrap and order: 99",
              "align-items: baseline on card",
              "display: flex; flex-direction: column; oncard&margin-top: auto; on the foot"
            ],
            "explanation": "The parent container stretches all the cards to the same height and `margin-top: auto` in column pushes each foot to the bottom edge respecting the flow."
          }
        },
        "practicalTasks": {
          "css-u4-p1": {
            "title": "Responsive header with fixed logo and link on the right",
            "prompt": "Given `<header id=\"hdr\" class=\"nav-wrap\" style=\"width: 460px;\"><div id=\"logo\" style=\"width: 80px; height: 40px;\">Logo</div><nav id=\"menu\" class=\"menu\"><a href=\"#\">Inicio</a><a href=\"#\">Guías</a></nav><button id=\"salir\">Salir</button></header>`, flex `.nav-wrap` with `flex-wrap: wrap`, `align-items: center` and `gap: 16px`; protect `#logo` with `flex-shrink: 0`; do `.menu` flex with `gap: 12px`; and push `#salir` to the far right with `margin-left: auto`.",
            "hint": "Applies `margin-left: auto;` only to `#salir`."
          },
          "css-u4-p2": {
            "title": "Row of two balanced cards with fixed buttons below",
            "prompt": "Given `<section id=\"fila\" class=\"cards\" style=\"width: 420px;\"><article id=\"c1\" class=\"card\"><h4>Plan A</h4><p>Breve</p><a id=\"btn1\" class=\"pie\">Activar</a></article><article id=\"c2\" class=\"card\"><h4>Plan B</h4><p>Descripción con múltiples líneas para diferenciar altura interna</p><a id=\"btn2\" class=\"pie\">Activar</a></article></section>`, define `.cards` as flex with `gap: 20px`; each `.card` with `flex: 1`, `display: flex`, `flex-direction: column` and `padding: 16px`; and `.pie` with `margin-top: auto` and `align-self: flex-start`.",
            "hint": "`align-self: flex-start` prevents `<a>` from stretching to the full width within a flex column."
          }
        }
      }
    },
    "css-grid-y-layouts": {
      "title": "Two-dimensional layout with CSS Grid",
      "description": "Master two-dimensional CSS Grid: hints with fr, repeat() and minmax(), positioning by lines and named areas, automatic grids with auto-fit/auto-fill, place-items/place-content, Grid + Flexbox combination and subgrid.",
      "lessons": {
        "Retículas con fr, repeat() y minmax() (display: grid, grid-template-columns, grid-template-rows, gap)": {
          "title": "Grids with fr, repeat() and minmax() (display: grid, grid-template-columns, grid-template-rows, gap)",
          "content": {
            "theory": "When you apply `display: grid` on a parent container, its direct children are automatically placed in the cells of the grid defined by:\n- **`grid-template-columns`**: specifies the width of each column (*track*). Example: `220px 1fr 2fr` creates a fixed first column of `220px`, and splits the rest of the available space into `1/3` and `2/3`.\n- **`grid-template-rows`**: Specifies the height of explicit rows (extra automatically generated rows are controlled with `grid-auto-rows`).\n- **The unit `fr` (*fraction*)**: represents a fraction of the **available free space** after discounting fixed tracks (`px`, `rem`) and `gap`. Unlike `%`, `repeat(3, 1fr)` with `gap: 20px` never overflows the container's `100%`.\n- **`repeat(cantidad, tamaño)`**: Abbreviates repeated columns, for example `repeat(4, 1fr)`.\n- **`minmax(min, max)`**: Set a range for a track, for example `grid-template-columns: minmax(180px, 260px) 1fr;`, preventing a sidebar from collapsing below `180px` or growing beyond `260px`.\n- **`gap` (`row-gap` / `column-gap`)**: separates rows and columns of the grid without touching cell margins.",
            "context": "While Flexbox shines by aligning elements one row or column at a time, a panel or gallery interface requires simultaneous alignment of rows and columns in two dimensions. CSS Grid allows you to define the entire structure from the parent container without extra surrounding containers.",
            "comparison": "- **Use `33.33%` instead of `1fr` when there is `gap`**: `repeat(3, 33.33%)` plus `gap: 16px` exceeds the `100%` of the container and causes horizontal bar; `repeat(3, 1fr)` discounts `gap` automatically.\n- **Expect `1fr` to prevent overflows of very wide content**: by default `1fr` equals `minmax(auto, 1fr)`, so a word or `<pre>` without a break can widen the column; use `minmax(0, 1fr)` when you need the column to be able to shrink completely.\n- **Confusing `grid-template-rows` with `grid-auto-rows`**: `grid-template-rows: 100px` only affects the first explicit row; If 6 items arrive in 2 columns, rows 2 and 3 will use `auto` unless you declare `grid-auto-rows: 100px`.",
            "instructions": "Define explicit two-dimensional structures of rows and columns with display: grid, distribute the available space with the fractional unit fr, avoid repetitions with repeat() and delimit flexible tracks with minmax().",
            "examples": {
              "css-u5-l1-example-1": {
                "title": "Mixed fixed + fractional reticle without overflow",
                "explanation": "Reserve `160px` for the left column, discount the `gap` and divide the rest in proportion `1fr 2fr`."
              },
              "css-u5-l1-example-2": {
                "title": "Columns with repeat(), minmax() and uniform row height",
                "explanation": "Use `minmax(0, 1fr)` to allow secure compression and `grid-auto-rows: 100px` for uniform implicit rows."
              }
            },
            "exercises": {
              "css-u5-l1-ex1": {
                "title": "Create a grid of three equal columns with repeat()",
                "prompt": "Given `<div id=\"rejilla\" class=\"tres-cols\" style=\"width: 340px;\"><div id=\"a\">1</div><div id=\"b\">2</div><div id=\"c\">3</div></div>`, define `.tres-cols` with `display: grid`, `grid-template-columns: repeat(3, 1fr)`, and `gap: 20px`.",
                "hint": "Use `grid-template-columns: repeat(3, 1fr);` and `gap: 20px;`."
              },
              "css-u5-l1-ex2": {
                "title": "Sidebar bounded with minmax() and main content 1fr",
                "prompt": "Given `<div id=\"shell\" class=\"app-grid\" style=\"width: 620px;\"><aside id=\"side\">Nav</aside><main id=\"body\">Contenido</main></div>`, configure `.app-grid` with `display: grid`, `grid-template-columns: minmax(180px, 220px) 1fr`, `grid-template-rows: 160px`, and `gap: 20px`.",
                "hint": "`grid-template-columns: minmax(180px, 220px) 1fr;`."
              },
              "css-u5-l1-ex3": {
                "title": "Repair horizontal overflow by percentages plus gap",
                "prompt": "Given `<div id=\"panel\" class=\"cuadricula\" style=\"width: 400px;\"><div id=\"i1\">Uno</div><div id=\"i2\">Dos</div><div id=\"i3\">Tres</div><div id=\"i4\">Cuatro</div></div>`, the code uses `repeat(2, 50%)` with `gap: 24px`, causing the content to exceed `400px`. Change the columns to `repeat(2, minmax(0, 1fr))` and set `grid-auto-rows: 90px`.",
                "hint": "Use `grid-template-columns: repeat(2, minmax(0, 1fr));` and add `grid-auto-rows: 90px;`."
              },
              "css-u5-l1-ex4": {
                "title": "Asymmetric Metric Dashboard with Explicit Rows and Dual Separation",
                "prompt": "Given `<section id=\"m\" class=\"metricas\" style=\"width: 520px;\"><div id=\"m1\">A</div><div id=\"m2\">B</div><div id=\"m3\">C</div><div id=\"m4\">D</div></section>`, define `.metricas` with `display: grid`, 2 columns `grid-template-columns: 1fr 2fr`, `grid-template-rows: 80px 120px`, and `gap: 16px 20px` (16px between rows and 20px between columns).",
                "hint": "The shorthand is `gap: 16px 20px;` (rows first, then columns)."
              }
            }
          }
        },
        "Posicionamiento por líneas y áreas nombradas (grid-column, grid-row, grid-template-areas, grid-area)": {
          "title": "Positioning by lines and named areas (grid-column, grid-row, grid-template-areas, grid-area)",
          "content": {
            "theory": "CSS Grid numbers the dividing lines from `1` at the leading edge (or `-1` from the trailing edge). An item can be placed explicitly using:\n- **`grid-column: 1 / 3;`** (or **`grid-column: span 2;`**): occupies from line `1` to `3` (2 columns wide). `1 / -1` spans all explicit columns end-to-end.\n- **`grid-row: 1 / span 2;`**: Starts at row line `1` and spans `2` rows down.\n\nFor complete page structures, **`grid-template-areas`** provides an extremely clear ASCII map:\n```css\n.pagina {\n  display: grid;\n  grid-template-columns: 220px 1fr;\n  grid-template-areas:\n    \"cabecera cabecera\"\n    \"barra    principal\"\n    \"pie      pie\";\n}\n```\nEach child is assigned to the corresponding area using **`grid-area: cabecera;`** (without quotes). Using a point `.` inside `grid-template-areas` intentionally leaves an empty cell. Each named area must always form a **continuous rectangle** (never \"L\" shaped).",
            "context": "In a classic app structure (full top header, left sidebar, main content and bottom footer) or in a *bento* editorial layout, certain blocks occupy two columns or two rows. Grid allows you to describe this visual map directly in CSS without altering the semantic order of the HTML.",
            "comparison": "- **Put quotes around `grid-area`**: `grid-area: \"cabecera\";` is invalid; in `grid-template-areas` the rows are enclosed in quotes, but in the child `grid-area: cabecera;` is written without quotes.\n- **Create \"L\"-shaped or non-rectangular areas**: the browser completely discards the `grid-template-areas` declaration if the same word appears forming an L or two separate blocks.\n- **Confusing `grid-column: span 2` with `grid-column: 2`**: `grid-column: 2` places the item in column 2 (1 cell), while `span 2` makes it span **2 tracks**.",
            "instructions": "Expand items across multiple columns or rows using line numbers (grid-column, grid-row, span) and design readable layouts using grid-template-areas and grid-area textual maps.",
            "examples": {
              "css-u5-l2-example-1": {
                "title": "Featured card with grid-column: span 2 and grid-row: span 2",
                "explanation": "Expands `#hero` across 2 columns and 2 rows including the `gap` in between."
              },
              "css-u5-l2-example-2": {
                "title": "Complete structure with grid-template-areas",
                "explanation": "Defines a complete application skeleton by assigning rectangular regions by name."
              }
            },
            "exercises": {
              "css-u5-l2-ex1": {
                "title": "Expand header end-to-end with 1/-1",
                "prompt": "Given `<div class=\"tablero\" style=\"display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 320px;\"><header id=\"cab\" class=\"full\">Título</header><div>1</div><div>2</div><div>3</div></div>`, make `.full` span all columns from the first line to the last with `grid-column: 1 / -1;`.",
                "hint": "Type `grid-column: 1 / -1;`."
              },
              "css-u5-l2-ex2": {
                "title": "Layout classic page using grid-template-areas",
                "prompt": "Given `<div class=\"pagina\" style=\"width: 500px;\"><header id=\"top\" class=\"hdr\">Top</header><aside id=\"lat\" class=\"nav\">Nav</aside><main id=\"cen\" class=\"main\">Main</main><footer id=\"bot\" class=\"ftr\">Pie</footer></div>`, configure `.pagina` with `display: grid`, `grid-template-columns: 150px 1fr`, `grid-template-rows: 50px 150px 40px` and `grid-template-areas` with `\"hdr hdr\"`, `\"nav main\"` and `\"ftr ftr\"`; maps each `grid-area` into `.hdr`, `.nav`, `.main` and `.ftr`.",
                "hint": "Remember that `grid-area` does not have quotes in the area name."
              },
              "css-u5-l2-ex3": {
                "title": "Fix grid-template-areas map invalid due to quotes and \"L\" shape",
                "prompt": "Given `<div id=\"wrap\" class=\"layout-roto\" style=\"width: 400px;\"><header id=\"a\">A</header><section id=\"b\">B</section><footer id=\"c\">C</footer></div>`, the current definition forms a `\"L\"` with `\"a\"` and puts quotes around `grid-area: \"a\"`. Correct it to have 2 columns `1fr 1fr`, row 1 `\"a a\"`, row 2 `\"b c\"` and `grid-area` without quotes.",
                "hint": "Change `\"a b\"` to `\"b c\"` and remove the quotes from `grid-area: a;`."
              },
              "css-u5-l2-ex4": {
                "title": "Editorial mosaic combining span in columns and rows",
                "prompt": "Given `<div class=\"mosaico\" style=\"width: 340px;\"><div id=\"p1\" class=\"dest\">Principal</div><div id=\"p2\" class=\"lado\">Lado</div><div id=\"p3\" class=\"base\">Base</div></div>`, configure `.mosaico` with `display: grid`, `grid-template-columns: repeat(3, 100px)`, `grid-auto-rows: 60px`, and `gap: 20px`. Position `.dest` in `grid-column: 1 / span 2; grid-row: 1 / span 2;`, `.lado` in `grid-column: 3; grid-row: 1 / span 2;` and `.base` in `grid-column: 2 / -1; grid-row: 3;`.",
                "hint": "In `.base` declare `grid-column: 2 / -1; grid-row: 3;`."
              }
            }
          }
        },
        "Grillas responsivas automáticas (auto-fit vs auto-fill, minmax(240px, 1fr))": {
          "title": "Automatic responsive grids (auto-fit vs auto-fill, minmax(240px, 1fr))",
          "content": {
            "theory": "By combining `repeat()` with the keywords **`auto-fill`** or **`auto-fit`** and **`minmax(min, 1fr)`**, the browser calculates how many columns of at least `min` pixels fit in the container and distributes the remaining space with `1fr`:\n```css\ngrid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));\n```\n\nThe key difference appears when **there are fewer items than possible columns** on a wide screen (for example, 2 cards in a space that could fit 4):\n- **`auto-fill`**: Keep empty tracks in the row as reserved columns; The 2 cards occupy only the left half and leave empty space on the right.\n- **`auto-fit`**: **collapses empty tracks to `0`**, allowing the 2 existing cards to expand (`1fr`) until they fill the entire available width of the row.\n\nAdditionally, wrapping the minimum with **`min(240px, 100%)`** ensures that in a mobile of `200px` or `320px` (or narrow container) the minimum never exceeds the `100%` of the container, preventing unwanted horizontal scrolling.",
            "context": "In course catalogs or product cards you want 4 columns to fit on wide monitors, 2 on tablets and 1 on phones without writing rules for each break point. `repeat(auto-fit, minmax(...))` achieves adaptive intrinsic design in a single line.",
            "comparison": "- **Write `minmax(280px, 1fr)` without `min(280px, 100%)` in narrow containers**: If the container measures `240px`, the minimum hint of `280px` overflows `40px` outward.\n- **Confusing `auto-fit` with `auto-fill` when there are few items**: If you expect fixed maximum width cards even if there are only 1 or 2 items, `auto-fit` will stretch them to `100%` while `auto-fill` will keep the grid track size.\n- **Use `auto-fit` with fixed hints without `1fr`**: `repeat(auto-fit, 200px)` does not stretch columns; growth requires `minmax(..., 1fr)`.",
            "instructions": "Create galleries and card grids that automatically adjust their number of columns according to the available space without multiple @media, differentiating auto-fit from auto-fill and avoiding overflows with min(240px, 100%).",
            "examples": {
              "css-u5-l3-example-1": {
                "title": "Fluid gallery with auto-fit expanding available items",
                "explanation": "With `auto-fit`, the two empty tracks are collapsed and the 2 cards are expanded to `290px` each."
              },
              "css-u5-l3-example-2": {
                "title": "Reticle with auto-fill preserving empty spaces",
                "explanation": "With `auto-fill`, all 4 tracks of `145px` are reserved even if only 2 elements exist."
              }
            },
            "exercises": {
              "css-u5-l3-ex1": {
                "title": "Basic fluid grid with auto-fit",
                "prompt": "Given `<div id=\"catalogo\" class=\"grid-auto\" style=\"width: 500px;\"><div id=\"c1\">A</div><div id=\"c2\">B</div></div>`, set `.grid-auto` with `display: grid`, `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` and `gap: 20px` so that both items fill the row (`240px` each).",
                "hint": "`grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));`."
              },
              "css-u5-l3-ex2": {
                "title": "Preserve column width with auto-fill when items are missing",
                "prompt": "Given `<div id=\"estante\" class=\"grid-fill\" style=\"width: 620px;\"><div id=\"e1\">Item 1</div></div>`, configure `.grid-fill` with `display: grid`, `grid-template-columns: repeat(auto-fill, minmax(140px, 1fr))`, and `gap: 20px`, leaving empty tracks reserved to the right of `#e1`.",
                "hint": "Use `repeat(auto-fill, minmax(140px, 1fr))`."
              },
              "css-u5-l3-ex3": {
                "title": "Shield grid against overflow in narrow containers with min()",
                "prompt": "Regarding `<div id=\"movil\" class=\"cards-seguras\" style=\"width: 220px;\"><div id=\"m1\">Tarjeta 1</div><div id=\"m2\">Tarjeta 2</div></div>`, the `minmax(260px, 1fr)` rule overflows the `220px` of the mobile. Wraps `260px` in `min(260px, 100%)` so that each card measures `220px` without overflowing.",
                "hint": "Replace `260px` with `min(260px, 100%)` within `minmax(...)`."
              },
              "css-u5-l3-ex4": {
                "title": "Side-by-side comparison auto-fit vs auto-fill with uniform height",
                "prompt": "Given `<div id=\"panel-a\" class=\"lista-a\" style=\"width: 500px;\"><article id=\"a1\">1</article><article id=\"a2\">2</article></div><div id=\"panel-b\" class=\"lista-b\" style=\"width: 500px;\"><article id=\"b1\">1</article><article id=\"b2\">2</article></div>`, define `.lista-a` with `display: grid`, `auto-fit`, `minmax(min(150px, 100%), 1fr)`, `grid-auto-rows: 80px` and `gap: 20px`; and `.lista-b` the same but with `auto-fill`.",
                "hint": "In `500px` there are 3 tracks of `150px` + `40px` gaps; `auto-fill` reserves 3 columns and `auto-fit` collapses the third."
              }
            }
          }
        },
        "Alineación avanzada (place-items, place-content) y combinación Grid + Flexbox (subgrid conceptual)": {
          "title": "Advanced alignment (place-items, place-content) and Grid + Flexbox combination (conceptual subgrid)",
          "content": {
            "theory": "CSS Grid distinguishes two levels of alignment with extremely concise shortcuts:\n- **`place-items: <align-items> <justify-items>`**: align each **content within its own cell**. A single value applies to both axes: `place-items: center;` centers any child horizontally and vertically within its cell (or across the entire screen if it is a one-cell grid). At the individual level, a child uses `place-self`.\n- **`place-content: <align-content> <justify-content>`**: Aligns **all grid tracks relative to the parent container** when fixed columns/rows are smaller than the container (e.g. `place-content: center;` over `grid-template-columns: 120px 120px` in a container of `600px`).\n\n**Grid + Flexbox combination**: The cleanest architecture is to use **Grid for the two-dimensional skeleton** (the page, the board or the card grid) and **Flexbox within each component** (card header, label row, button bar).\n\n**`subgrid` conceptual**: When multiple cards live on a parent grid and you want their headers, bodies, and footers to share exactly the same horizontal rows of the parent grid, the child card declares `display: grid; grid-template-rows: subgrid; grid-row: span 3;`, inheriting the parent's track lines to align internals between neighboring cards.",
            "context": "Sometimes you want to center an element within its cell, or center an entire 300x300 grid within the screen, or align titles on three neighboring cards even though one has a two-line title and another a one-line title. `place-*`, Grid + Flexbox and `subgrid` converge there.",
            "comparison": "- **Use `place-content: center` with `1fr` columns**: since `1fr` already consumes all the available width, there is no space left for `justify-content` to move the tracks; `place-content` is only noticeable when the tracks are smaller than the container.\n- **Confusing `place-items` with `place-content`**: `place-items` moves the child *inside* its cell (shrinking it from `stretch` to its contents); `place-content` moves the entire block of rows and columns into the container.\n- **Force Grid for a simple row of buttons or Flexbox for a grid of areas**: choose Grid when sending the columns/rows of the parent and Flexbox when sending the intrinsic size of the children on a single axis.",
            "instructions": "Align the items within each cell (place-items, place-self) and the set of tracks within the container (place-content), combine Grid with Flexbox and apply subgrid between neighboring cards.",
            "examples": {
              "css-u5-l4-example-1": {
                "title": "Dual centering with place-items vs place-content",
                "explanation": "`.g1` centers the son within his cell with `place-items: center`; `.g2` centers the fixed track of `100×60` on the canvas of `300×200`."
              },
              "css-u5-l4-example-2": {
                "title": "Card grid with subgrid in internal rows",
                "explanation": "Share parent container rows between neighboring cards to align headings and paragraphs."
              }
            },
            "exercises": {
              "css-u5-l4-ex1": {
                "title": "Center item on a screen with place-items: center",
                "prompt": "Given `<div id=\"lienzo\" class=\"centro\" style=\"width: 300px; height: 200px;\"><div id=\"modal\" style=\"width: 100px; height: 60px;\">Modal</div></div>`, configure `.centro` with `display: grid` and `place-items: center`.",
                "hint": "Type `display: grid; place-items: center;`."
              },
              "css-u5-l4-ex2": {
                "title": "Align entire grid to center with place-content",
                "prompt": "Given `<div id=\"tablero\" class=\"matriz\" style=\"width: 400px; height: 300px;\"><div id=\"c1\">1</div><div id=\"c2\">2</div></div>`, define `.matriz` as `display: grid` with 2 columns of `80px`, 1 row of `80px`, `gap: 20px` and center them inside the container using `place-content: center`.",
                "hint": "`grid-template-columns: repeat(2, 80px); grid-template-rows: 80px; gap: 20px; place-content: center;`."
              },
              "css-u5-l4-ex3": {
                "title": "Fix place-self vs default alignment in cell",
                "prompt": "Given `<div id=\"grid\" class=\"caja\" style=\"width: 240px; height: 120px;\"><span id=\"normal\" style=\"width: 60px; height: 40px;\">N</span><span id=\"especial\" class=\"abajo-der\" style=\"width: 60px; height: 40px;\">E</span></div>`, `.caja` has `grid-template-columns: 1fr 1fr; place-items: start;`, but `.abajo-der` mistakenly used `align-content: end` in the child. Change it to `place-self: end;` to send it to the bottom right corner of your cell.",
                "hint": "Replace `align-content: end;` with `place-self: end;`."
              },
              "css-u5-l4-ex4": {
                "title": "Hybrid layout: Two-dimensional grid with Flexbox header and subgrid",
                "prompt": "Given `<section id=\"muro\" class=\"muro\" style=\"width: 440px;\"><article class=\"card\"><header id=\"h1\" class=\"card-top\"><span>Plan A</span><span>$10</span></header><p id=\"d1\">Breve</p></article><article class=\"card\"><header id=\"h2\" class=\"card-top\"><span>Plan B extendido en dos líneas</span><span>$20</span></header><p id=\"d2\">Detalle</p></article></section>`, configure `.muro` with `display: grid`, `grid-template-columns: repeat(2, 1fr)` and `gap: 20px`; `.card` with `display: grid`, `grid-row: span 2` and `grid-template-rows: subgrid`; and `.card-top` with `display: flex`, `justify-content: space-between` and `align-items: center`.",
                "hint": "In `.card`, type `display: grid; grid-row: span 2; grid-template-rows: subgrid;`."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 5 Exam: Two-Dimensional Layout with CSS Grid",
        "description": "Evaluate your mastery of fr, repeat(), minmax(), grid-template-areas, auto-fit/auto-fill, place-items/place-content, subgrid, and Grid + Flexbox integration.",
        "theoryQuestions": {
          "css-u5-q1": {
            "prompt": "Why is `grid-template-columns: repeat(3, 1fr); gap: 20px;` preferable to `repeat(3, 33.33%); gap: 20px;`?",
            "options": [
              "Because `fr` first discounts the `gap` and fixed tracks before distributing the free space, avoiding overflows.",
              "Because `%` is not supported in CSS Grid.",
              "Because `fr` converts the container to Flexbox.",
              "Because `1fr` is always exactly equivalent to `100px`."
            ],
            "explanation": "The percentages add to the total width without subtracting the `gap`, causing horizontal overflow; `fr` distributes only the remaining space."
          },
          "css-u5-q2": {
            "prompt": "Which of the following `grid-template-areas` settings will be discarded by the browser as invalid?",
            "options": [
              "\"hdr hdr\" \"nav main\"",
              "\"hdr.\" \"nav main\"",
              "\"hdr hdr\" \"hdr main\"",
              "\"nav hdr\" \"nav main\""
            ],
            "explanation": "In `\"hdr hdr\" / \"hdr main\"`, the `hdr` area takes the shape of an \"L\"; all named areas must be strictly rectangular."
          },
          "css-u5-q3": {
            "prompt": "You have a container of `900px` with `minmax(200px, 1fr)` and only 2 cards inside. What happens when you choose `auto-fit` vs. `auto-fill`?",
            "options": [
              "`auto-fit` sets both cards to `200px` and leaves empty on the right.",
              "`auto-fill` stacks the 2 cards in a single column.",
              "Both produce exactly the same width on the cards.",
              "`auto-fit` collapses the empty tracks to `0` and stretches the 2 cards to fill the entire available width; `auto-fill` retains reserved empty tracks."
            ],
            "explanation": "The visible difference between the two arises precisely when there are excess empty columns: `auto-fit` collapses them and `auto-fill` keeps them."
          },
          "css-u5-q4": {
            "prompt": "What does typing `minmax(min(260px, 100%), 1fr)` on an automatic grid accomplish?",
            "options": [
              "Limits the maximum width of the card on desktop to `260px`.",
              "Prevents the minimum track from exceeding the `100%` of the container if it measures less than `260px` (as in narrow mobiles), avoiding horizontal scrolling.",
              "Center the cards vertically.",
              "Disable `gap` on mobile devices."
            ],
            "explanation": "When the available width drops below `260px`, `min(260px, 100%)` evaluates to `100%`, adjusting the card to the actual width of the container."
          },
          "css-u5-q5": {
            "prompt": "You have a Grid container of `500×400px` with `grid-template-columns: 100px 100px; grid-template-rows: 100px;`. Which property moves the entire block from both columns to the center of the container?",
            "options": [
              "place-items: center",
              "place-self: center",
              "place-content: center",
              "grid-auto-flow: center"
            ],
            "explanation": "`place-content` aligns the grid tracks with respect to the parent container when they are smaller than the total area."
          },
          "css-u5-q6": {
            "prompt": "What problem does `grid-template-rows: subgrid;` solve on cards placed within a parent grid?",
            "options": [
              "Allows internal sections (title, description, footer) of neighboring cards to share and exactly align the rows of the parent grid.",
              "Automatically convert cards into accessible buttons.",
              "Eliminates the need to declare `display: grid` in the parent.",
              "Forces all images to measure `100px`."
            ],
            "explanation": "`subgrid` causes the child container to adopt the parent's tracks on that axis, achieving cross-horizontal alignment between sibling components."
          }
        },
        "practicalTasks": {
          "css-u5-p1": {
            "title": "Dashboard structure with grid-template-areas",
            "prompt": "Given `<div id=\"app\" class=\"dashboard\" style=\"width: 500px;\"><header id=\"hdr\">H</header><aside id=\"menu\">M</aside><main id=\"body\">B</main><footer id=\"ftr\">F</footer></div>`, configure `.dashboard` with `display: grid`, `grid-template-columns: 140px 1fr`, `grid-template-rows: 50px 160px 40px` and areas `\"hdr hdr\"`, `\"menu body\"`, `\"ftr ftr\"`, mapping each `grid-area` to `#hdr`, `#menu`, `#body` and `#ftr`.",
            "hint": "Do not put quotes around the values ​​of `grid-area`."
          },
          "css-u5-p2": {
            "title": "Secure responsive grid with auto-fit and min()",
            "prompt": "Given `<div id=\"cards\" class=\"galeria\" style=\"width: 520px;\"><div id=\"g1\">1</div><div id=\"g2\">2</div></div>`, define `.galeria` with `display: grid`, `grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr))`, `grid-auto-rows: 90px`, and `gap: 20px`.",
            "hint": "Combine `repeat(auto-fit, minmax(min(200px, 100%), 1fr))` with `grid-auto-rows: 90px;`."
          },
          "css-u5-p3": {
            "title": "Hybrid Grid + Flexbox + place-items",
            "prompt": "Given `<div id=\"wrap\" class=\"centro\" style=\"width: 400px; height: 260px;\"><section id=\"tarjeta\" class=\"panel\" style=\"width: 280px;\"><header id=\"cab\" class=\"cab\"><span>Estado</span><span>OK</span></header><p>Detalle</p></section></div>`, centers `#tarjeta` within `.centro` with `display: grid` and `place-items: center`, and distributes `.cab` with `display: flex` and `justify-content: space-between`.",
            "hint": "`.centro` aligns with Grid and `.cab` internally distributes with Flexbox."
          }
        }
      }
    },
    "posicionamiento-responsive-y-movimiento": {
      "title": "Positioning, responsive and motion",
      "description": "Master position (relative, absolute, fixed, sticky), inset and stacking contexts with z-index; responsive design with @media mobile-first and @container; composable transitions, 2D transformations, @keyframes and prefers-reduced-motion.",
      "lessons": {
        "Esquemas de posicionamiento y apilamiento (relative, absolute, fixed, sticky, inset, z-index y stacking context)": {
          "title": "Positioning and stacking schemes (relative, absolute, fixed, sticky, inset, z-index and stacking context)",
          "content": {
            "theory": "Every element starts with `position: static` (ignore `top`, `right`, `bottom`, `left`, `inset` and `z-index`). By changing `position`, two things change: its relationship to the flow and its reference point:\n- **`relative`**: remains in the normal flow preserving its original space, but can be visually moved relative to itself and — Given all — serves as **anchor** for `absolute` children.\n- **`absolute`**: completely exits the flow (does not take up space) and is positioned with respect to the **closest positioned ancestor** (`position` other than `static`), or with respect to the initial document if there is none.\n- **`fixed`**: exits the flow and is set to the *viewport* (visible screen), unless an ancestor creates a new containing block (such as `transform` or `filter`).\n- **`sticky`**: behaves like `relative` within the flow until a threshold is reached (`top: 0;`), at which point it is stuck as long as its **parent container** is still visible on the screen.\n\nThe shorthand **`inset: 0;`** is equivalent to `top: 0; right: 0; bottom: 0; left: 0;` (ideal for full overlays).\n\nFinally, **`z-index`** only sorts siblings within the **same stacking context**. A new *stacking context* is born when an element has, for example, `position: relative/absolute` with numeric `z-index` (not `auto`), `opacity < 1`, `transform` other than `none`, or `isolation: isolate`. A son with `z-index: 9999` can never jump over a sibling context higher than that of his own father.",
            "context": "Placing a notification badge in the corner of a button, keeping a top bar stuck while the user reads a long table, or debugging why a drop-down menu with `z-index: 9999` gets stuck behind a neighboring card requires an exact understanding of positioning schemes and stacking contexts.",
            "comparison": "- **Forget `position: relative` in the parent container of a `absolute` element**: the child jumps to `<body>` and the badge ends up in the corner of the entire page instead of the card.\n- **Apply `overflow: hidden` on an ancestor of `position: sticky`**: `overflow: hidden` disables the sticky behavior of `sticky` with respect to external scrolling; use `overflow-x: clip` if you need to trim without breaking `sticky`.\n- **Fight with `z-index: 99999` without checking parents**: If the parent has `z-index: 1` and the neighboring bar has `z-index: 2`, no child of the first parent will outrank the bar.",
            "instructions": "Distinguish how relative, absolute, fixed and sticky interact with the document flow, position using inset and resolve overlaps by understanding how stacking contexts are formed with z-index.",
            "examples": {
              "css-u6-l1-example-1": {
                "title": "Pinned badge with relative + absolute and inset",
                "explanation": "`.tarjeta` acts as an anchor (`relative`), `.badge` is fixed to the upper right corner, and `.overlay` covers the entire area with `inset: 0`."
              },
              "css-u6-l1-example-2": {
                "title": "Sticky header and isolated context with isolation: isolate",
                "explanation": "Isolates the internal `z-index` indexes using `isolation: isolate` and sets the header with `position: sticky`."
              }
            },
            "exercises": {
              "css-u6-l1-ex1": {
                "title": "Pin badge to the top right corner of a button",
                "prompt": "Given `<div id=\"btn\" class=\"boton-wrap\" style=\"width: 160px; height: 50px;\">Mensajes<span id=\"dot\" class=\"contador\" style=\"width: 20px; height: 20px;\">3</span></div>`, make `.boton-wrap` `position: relative` and position `.contador` absolutely to `top: 4px` and `right: 4px`.",
                "hint": "Declare `position: relative;` in `.boton-wrap` and `position: absolute; top: 4px; right: 4px;` in `.contador`."
              },
              "css-u6-l1-ex2": {
                "title": "Full coverage with inset and sticky header",
                "prompt": "Given `<section id=\"marco\" style=\"position: relative; width: 300px; height: 200px;\"><header id=\"cab\" class=\"barra-sticky\">Barra</header><div id=\"capa\" class=\"velo\"></div></section>`, configure `.barra-sticky` with `position: sticky; top: 0; z-index: 5;` and `.velo` with `position: absolute; inset: 10px;`.",
                "hint": "Literally use `inset: 10px;` in `.velo`."
              },
              "css-u6-l1-ex3": {
                "title": "Release a menu trapped in a bottom stacking context",
                "prompt": "Given `<div class=\"escena\"><header id=\"topbar\" class=\"topbar\">Menu<div id=\"dropdown\" class=\"dropdown\">Opciones</div></header><main id=\"contenido\" class=\"contenido\">Contenido</main></div>`, `.topbar` has `z-index: 1` and `.contenido` has `z-index: 10`, so `.dropdown` (even with `z-index: 999`) is below `.contenido`. Raises the context from `.topbar` to `z-index: 20` so that `.dropdown` is Given `.contenido`.",
                "hint": "Change `z-index: 1;` to `.topbar` to `z-index: 20;`."
              },
              "css-u6-l1-ex4": {
                "title": "Accessible fixed bar and isolated card with ordered layers",
                "prompt": "Given `<button id=\"fab\" class=\"ayuda-fija\">?</button><article id=\"card\" class=\"tarjeta-capa\" style=\"width: 240px; height: 140px;\"><div id=\"fondo-capa\" class=\"fondo\"></div><h3 id=\"titulo-capa\" class=\"primer-plano\">Título</h3></article>`, set `.ayuda-fija` to the *viewport* in `bottom: 16px; right: 16px; z-index: 50;` (`position: fixed`), isolate `.tarjeta-capa` with `position: relative; isolation: isolate;`, stretch `.fondo` with `position: absolute; inset: 0; z-index: 1;`, and set `.primer-plano` with `position: relative; z-index: 2;`.",
                "hint": "`isolation: isolate;` creates a new clean stacking context without requiring an artificial `z-index` in `.tarjeta-capa`."
              }
            }
          }
        },
        "Diseño adaptable con Media Queries y Container Queries (@media, mobile-first, container-type: inline-size, @container)": {
          "title": "Responsive layout with Media Queries and Container Queries (@media, mobile-first, container-type: inline-size, @container)",
          "content": {
            "theory": "Modern responsive design combines two levels of query:\n1. **Media Queries *mobile-first* (`@media`)**: Write the base styles for small screens first (one column, compact spacing) and then add progressive enhancements with `min-width` (or `@media (width >= 48rem)` modern range syntax):\n```css\n.layout { display: grid; gap: 16px; }\n@media (min-width: 768px) {\n  .layout { grid-template-columns: 240px 1fr; }\n}\n```\n\n2. **Container Queries (`@container`)**: allow you to query the size of a **container ancestor element**, not the entire window:\n- Step 1: Convert the ancestor to a query container using **`container-type: inline-size;`** (and optionally **`container-name: tarjeta;`**).\n- Step 2: Query its internal width from the children with **`@container (min-width: 420px) { ... }`** (or `@container tarjeta (width >= 420px)`).",
            "context": "A product card can live in both the wide main area (`800px`) or within a narrow sidebar (`280px`) on the same desktop screen. A screen Media Query does not distinguish that local difference, but a Container Query does allow the card to change from vertical to horizontal depending on the actual slot where it is inserted.",
            "comparison": "- **Forget `container-type: inline-size` in parent**: Without declaring `container-type` in an ancestor, `@container` rules never match because no element is registered as a measurable container.\n- **Apply `container-type: size` unnecessarily**: `size` requires also measuring the height of the container and usually collapses the automatic height to `0px`; always use `inline-size` except in special cases of fixed height.\n- **Style the container itself within its `@container`**: a `@container` rule can only style the **descendants** of the container, never the element itself that declares `container-type` (to avoid infinite loops).",
            "instructions": "Structure mobile-first style sheets using @media (min-width: ...) to adapt the page to the viewport, and create modular components that react to the width of their parent container using container-type: inline-size and @container.",
            "examples": {
              "css-u6-l2-example-1": {
                "title": "Mobile-first layout with @media (min-width: 640px)",
                "explanation": "Start from 1 column in mobile and add the second column progressively from `640px`."
              },
              "css-u6-l2-example-2": {
                "title": "Modular card with container-type: inline-size and @container",
                "explanation": "The same class `.ficha` goes from `column` to `row` depending on the width of its container slot."
              }
            },
            "exercises": {
              "css-u6-l2-ex1": {
                "title": "mobile-first rule with @media (min-width: 768px)",
                "prompt": "Given `<div id=\"rejilla\" class=\"cols\"><div>1</div><div>2</div></div>` evaluated in a *viewport* of `1024px`, it defines `.cols` base on `display: grid; grid-template-columns: 1fr; gap: 16px;` and within `@media (min-width: 768px)` it changes to `grid-template-columns: 1fr 1fr;`.",
                "hint": "Place `.cols { grid-template-columns: 1fr 1fr; }` inside `@media (min-width: 768px) { ... }`."
              },
              "css-u6-l2-ex2": {
                "title": "Adaptive component per container with @container",
                "prompt": "Given `<div id=\"caja-p\" class=\"marco\" style=\"width: 240px;\"><div id=\"item-p\" class=\"widget\">P</div></div><div id=\"caja-g\" class=\"marco\" style=\"width: 440px;\"><div id=\"item-g\" class=\"widget\">G</div></div>`, register `.marco` with `container-type: inline-size;`, define `.widget` with `padding: 12px;` and `background-color: rgb(226, 232, 240)`, and within `@container (min-width: 360px)` change `.widget` to `padding: 24px;` and `background-color: rgb(191, 219, 254)`.",
                "hint": "`.marco` is the queried container and `.widget` is the stylized descendant."
              },
              "css-u6-l2-ex3": {
                "title": "Fix @container down for container-type: size and direct selector",
                "prompt": "Given `<div class=\"envoltura\" style=\"width: 450px;\"><article id=\"art\" class=\"nota\"><span>A</span><span>B</span></article></div>`, the current code applied `container-type: size` directly on `.nota` and tried to query itself. Move `container-type: inline-size;` to `.envoltura`, leave `.nota` in `display: flex; flex-direction: column;` and change it to `flex-direction: row` inside `@container (min-width: 400px)`.",
                "hint": "The element with `container-type: inline-size` must be `.envoltura`, not `.nota`."
              },
              "css-u6-l2-ex4": {
                "title": "Dual system: @media reticle + named @container cards",
                "prompt": "Given `<main id=\"pagina\" class=\"rejilla\" style=\"width: 900px;\"><div class=\"slot\"><article id=\"c1\" class=\"card-mod\"><span>1</span><span>2</span></article></div><div class=\"slot\"><article id=\"c2\" class=\"card-mod\"><span>1</span><span>2</span></article></div></main>`, in *viewport* `1024px` set `.rejilla` to `display: grid; grid-template-columns: 1fr; gap: 20px;` and in `@media (min-width: 768px)` it changes to `300px 1fr`. Register `.slot` with `container-type: inline-size; container-name: slot;` and have `@container slot (min-width: 400px)` change `.card-mod` from `flex-direction: column` to `flex-direction: row`.",
                "hint": "Remember to define `display: flex; flex-direction: column;` as base on `.card-mod`."
              }
            }
          }
        },
        "Transiciones suaves y transformaciones 2D (transition, cubic-bezier, transform: translate/scale/rotate, propiedades componibles)": {
          "title": "Smooth transitions and 2D transformations (transition, cubic-bezier, transform: translate/scale/rotate, composable properties)",
          "content": {
            "theory": "A **CSS transition** smoothly interpolates between the initial value and the new value of a property when the state (`:hover`, `:focus-visible`, active class) changes. It is declared in the element's **base rule** (not just `:hover`, so it also smoothes the output):\n`transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out;`\n\nAnimation performance depends on the rendering *pipeline*:\n- **Expensive (*Layout / Paint*)**: animating `width`, `height`, `top`, `left`, `margin` or `padding` triggers geometric recalculation of the entire page.\n- **Composable (*Composite-only*)**: **`transform`** (`translate(x, y)`, `scale(1.05)`, `rotate(45deg)`) and **`opacity`** operate directly on GPU without altering the flow or pushing neighbors.\n\nAdditionally, modern CSS allows transforms to be declared as **independent individual properties** (`translate: 0 -4px;`, `scale: 1.03;`, `rotate: 6deg;`) that do not override each other when inheriting or combining states.",
            "context": "A button that flips on hover feels stiff; but animating `width`, `top` or `margin` forces the browser to recalculate the entire page frame by frame causing jerks. Learning to transition `transform` and `opacity` with `cubic-bezier` curves produces smooth microinteractions at 60+ fps.",
            "comparison": "- **Use `transition: all 0.3s`**: accidentally animates unwanted properties (such as `width` or theme changes) and penalizes performance; always lists concrete properties (`transform`, `background-color`, `opacity`).\n- **Place `transition` only within `:hover`**: the element enters smoothly but returns abruptly when the cursor is removed; the `transition` property goes in the base selector.\n- **Overwrite `transform` integer when combining states**: if `.card` has `transform: rotate(2deg)` and `.card:hover` writes `transform: scale(1.05)`, you lose rotation; with individual properties (`rotate` and `scale`) are composed cleanly.",
            "instructions": "Interpolate state changes using transition, apply 2D geometric transformations (translate, scale, rotate) or modern individual properties without causing layout recalculations, and optimize performance by animating only composable properties.",
            "examples": {
              "css-u6-l3-example-1": {
                "title": "Specific transition with cubic-bezier and transform",
                "explanation": "Declare the transition in the base rule `.cta-mov` and elevate the button with `transform` to `:hover`."
              },
              "css-u6-l3-example-2": {
                "title": "Individual transformation properties (translate, rotate, scale)",
                "explanation": "Uses independent `translate`, `rotate` and `scale` to compose states without overwriting each other."
              }
            },
            "exercises": {
              "css-u6-l3-ex1": {
                "title": "Specific transition in base rule for button",
                "prompt": "On `<button id=\"b\" class=\"btn-suave\">Guardar</button>`, add in `.btn-suave` a transition of `180ms` with function `ease-out` only for `transform` and `opacity`, and define `.btn-suave:hover` with `transform: translateY(-2px);`.",
                "hint": "`transition: transform 180ms ease-out, opacity 180ms ease-out;`."
              },
              "css-u6-l3-ex2": {
                "title": "Scrolling and rotation with individual properties",
                "prompt": "Given `<div id=\"ico\" class=\"chip-mov\" style=\"width: 48px; height: 48px;\">→</div>`, define in `.chip-mov` `translate: 8px 0px;`, `rotate: 45deg;`, `scale: 1.2;` and `transition: translate 250ms cubic-bezier(0.22, 1, 0.36, 1);`.",
                "hint": "Use `translate: 8px 0; rotate: 45deg; scale: 1.2;`."
              },
              "css-u6-l3-ex3": {
                "title": "Optimize costly transition and avoid sudden jump when exiting the hover",
                "prompt": "Given `<div id=\"card\" class=\"tarjeta-mov\" style=\"position: relative;\">Tarjeta</div>`, the current code put `transition: all 0.3s` inside `:hover` and animates `top: -6px;` causing layout recalculation. Move it to the base selector `.tarjeta-mov` by animating only `transform` during `200ms ease`, and use `transform: translateY(-6px);` in `:hover`.",
                "hint": "Remove `transition` and `top: -6px` from `:hover` and declare `transition: transform 200ms ease;` in `.tarjeta-mov`."
              },
              "css-u6-l3-ex4": {
                "title": "Composable interactive card with hover and focus elevation",
                "prompt": "Given `<a id=\"enlace\" class=\"card-link\" href=\"#\">Explorar</a>`, style `.card-link` with `display: inline-block;`, `opacity: 0.9;`, `transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;`. In `.card-link:is(:hover, :focus-visible)`, apply `transform: translateY(-4px) scale(1.03);` and `opacity: 1;`.",
                "hint": "Group both states into a single selector with `.card-link:is(:hover, :focus-visible)`."
              }
            }
          }
        },
        "Animaciones con @keyframes y accesibilidad de movimiento (prefers-reduced-motion: reduce)": {
          "title": "Animations with @keyframes and motion accessibility (prefers-reduced-motion: reduce)",
          "content": {
            "theory": "A CSS animation consists of two pieces:\n1. **The `@keyframes nombre` timeline**: defines states in percentages (`0%` / `from`, `50%`, `100%` / `to`) preferably animating composable properties (`transform`, `opacity`):\n```css\n@keyframes aparecer {\n  from { opacity: 0; transform: translateY(12px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n```\n2. **Application using `animation`** on the element (`animation-name`, `animation-duration`, `animation-timing-function`, `animation-iteration-count`, `animation-fill-mode: both` or `forwards`).\n\n**Accessibility required (`prefers-reduced-motion: reduce`)**:\nAlways include a reduced motion query that disables or replaces large scrolls and continuous turns with instant or subtle opacity transitions:\n```css\n@media (prefers-reduced-motion: reduce) {\n  .animado {\n    animation-duration: 0.01ms;\n    animation-iteration-count: 1;\n    transition-duration: 0.01ms;\n  }\n}\n```\nUsing `0.01ms` and `iteration-count: 1` (instead of indiscriminate `animation: none`) allows `animationend` JS events to continue firing if the application depends on them, while eliminating all visual motion.",
            "context": "Discrete loading indicators, soft modal inputs, or progress flashes require `@keyframes` to execute without relying on a change of `:hover`. However, users with vestibular disorders configure motion reduction in their system: ignoring `@media (prefers-reduced-motion: reduce)` turns a decorative animation into an accessibility barrier.",
            "comparison": "- **Forgetting `animation-fill-mode: forwards` or `both` in input animations**: Upon completion of `aparecer`, the element abruptly returns to its original untransformed state.\n- **Animate `left` or `margin-left` inside `@keyframes`**: force *layout* recalculation on each frame; use `transform: translateX(...)`.\n- **Bypass `@media (prefers-reduced-motion: reduce)`**: Expose motion-sensitive users to infinite unsolicited animations.",
            "instructions": "Build multi-step animations and continuous loops with @keyframes and animation, and respect the system preference using @media (prefers-reduced-motion: reduce).",
            "examples": {
              "css-u6-l4-example-1": {
                "title": "Soft entry with fill-mode: both and save accessible",
                "explanation": "Use `both` to preserve the initial and final states, and reduce the duration to `0.01ms` in `prefers-reduced-motion`."
              },
              "css-u6-l4-example-2": {
                "title": "Continuous indicator alternating with accessible pause",
                "explanation": "Animate `scale` and `opacity` in alternating loop and disable it for users with reduced motion preference."
              }
            },
            "exercises": {
              "css-u6-l4-ex1": {
                "title": "Set input @keyframes with opacity",
                "prompt": "Given `<div id=\"panel\" class=\"fade-in\">Bienvenido</div>`, create `@keyframes desvanecer` from `opacity: 0` to `opacity: 1` and apply it to `.fade-in` with duration `300ms`, curve `ease` and `fill-mode: forwards`.",
                "hint": "`animation: desvanecer 300ms ease forwards;`."
              },
              "css-u6-l4-ex2": {
                "title": "Continuous magazine rotation with linear and infinite",
                "prompt": "Given `<div id=\"spin\" class=\"spinner\" style=\"width: 32px; height: 32px;\">↻</div>`, define `@keyframes girar` from `transform: rotate(0deg)` to `transform: rotate(360deg)` and apply it to `.spinner` for `1s` with `linear` and `infinite`, including `@media (prefers-reduced-motion: reduce)` that sets `animation-duration: 0.01ms; animation-iteration-count: 1;`.",
                "hint": "`animation: girar 1s linear infinite;` and within `@media (prefers-reduced-motion: reduce)` set duration and minimum iterations."
              },
              "css-u6-l4-ex3": {
                "title": "Correct animation that jumps when finished and does not respect reduced motion",
                "prompt": "Given `<div id=\"alerta\" class=\"deslizar\">Actualizado</div>`, `@keyframes subir` takes the element to `opacity: 1; transform: translateY(0);`, but because `.deslizar` omits `both` and lacks reduced motion safeguard, it fails in accessibility and retention. Add `both` to `animation` and add rule `@media (prefers-reduced-motion: reduce)` by putting `animation: none;` to `.deslizar`.",
                "hint": "Add `both` to the end of `animation: subir 350ms ease-out both;` and the media query below it."
              },
              "css-u6-l4-ex4": {
                "title": "Animated banner with safe delay (both) and global reduction",
                "prompt": "Given `<section id=\"hero\" class=\"hero-in\"><h1>Lanzamiento</h1></section>`, define `@keyframes revelar` (`0% { opacity: 0; transform: translateY(12px); } 100% { opacity: 1; transform: translateY(0); }`), apply `.hero-in` to `animation: revelar 400ms cubic-bezier(0.22, 1, 0.36, 1) 150ms both;` and add `@media (prefers-reduced-motion: reduce)` with `*, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }`.",
                "hint": "The standard shorthand order is `name duration timing-function delay fill-mode`."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 6 Exam: Positioning, responsiveness and motion",
        "description": "Evaluate your mastery of positioning schemes, stacking contexts, @media mobile-first, @container, composable transitions, @keyframes and prefers-reduced-motion.",
        "theoryQuestions": {
          "css-u6-q1": {
            "prompt": "An icon has `position: absolute; top: 0; right: 0;`. If none of your ancestors have `position` different from `static`, what will you rank against?",
            "options": [
              "Regarding its immediate parent `<div>` automatically.",
              "Regarding the initial container block (document root / viewport).",
              "It is not rendered until `z-index` is added.",
              "It remains in the normal flow as `relative`."
            ],
            "explanation": "`position: absolute` searches up for the closest positioned ancestor; if none are, anchor to the initial containing block."
          },
          "css-u6-q2": {
            "prompt": "`.panel-a` has `position: relative; z-index: 1;` and inside contains `.tooltip` with `z-index: 9999;`. Its brother `.panel-b` has `position: relative; z-index: 2;`. Which element is on top if they overlap?",
            "options": [
              "`.tooltip`, because `9999` is greater than `2`.",
              "Both are blended at 50% opacity.",
              "`.panel-b`, because `.tooltip` is enclosed within the stacking context of `.panel-a` (`z-index: 1`).",
              "It depends solely on who has higher `width`."
            ],
            "explanation": "Everything inside `z-index` is evaluated only against siblings from its own context; between parent contexts (`1` vs `2`), `2` wins."
          },
          "css-u6-q3": {
            "prompt": "What rule must be declared in the ancestor to be able to use `@container (min-width: 400px)` on a child component?",
            "options": [
              "display:container",
              "container-type: inline-size",
              "position:relative",
              "box-sizing: container-box"
            ],
            "explanation": "`container-type: inline-size` enables inline width tracking of the container so that `@container` queries from its descendants are evaluated."
          },
          "css-u6-q4": {
            "prompt": "Which pair of properties can the browser animate directly in the composite phase without recalculating the layout of neighboring elements?",
            "options": [
              "width and height",
              "margin-top and padding-left",
              "top and border-width",
              "transform and opacity"
            ],
            "explanation": "`transform` and `opacity` do not alter the geometry of the document flow and can be accelerated on GPU without triggering *reflow*."
          },
          "css-u6-q5": {
            "prompt": "What is the advantage of writing `translate: 0 -4px;` and `scale: 1.05;` separately versus combining everything in `transform`?",
            "options": [
              "Allows you to modify only one transformation in `:hover` or in auxiliary classes without overwriting or deleting the other.",
              "It also works on elements with `display: none`.",
              "Automatically disable `prefers-reduced-motion`.",
              "Completely replaces CSS Grid."
            ],
            "explanation": "The individual properties (`translate`, `rotate`, `scale`) are cascaded independently, avoiding having to repeat the entire `transform` chain."
          },
          "css-u6-q6": {
            "prompt": "Why is it good practice to include `@media (prefers-reduced-motion: reduce)` next to any animation or large transition?",
            "options": [
              "To speed up the loading of web fonts.",
              "To respect the system configuration of users sensitive to motion or with vestibular disorders, reducing or eliminating movements and turns.",
              "Because CSS prohibits `@keyframes` without that rule.",
              "To automatically switch to dark mode."
            ],
            "explanation": "Respecting `prefers-reduced-motion: reduce` avoids physical discomfort, dizziness or severe distraction in people who have requested to reduce motion on their device."
          }
        },
        "practicalTasks": {
          "css-u6-p1": {
            "title": "Card with pinned label and isolated context",
            "prompt": "Given `<article id=\"item\" class=\"producto\" style=\"width: 220px; height: 140px;\"><span id=\"tag\" class=\"nuevo\" style=\"width: 50px; height: 24px;\">Top</span><div id=\"capa\" class=\"sombra\"></div></article>`, configure `.producto` with `position: relative; isolation: isolate;`, `.nuevo` with `position: absolute; top: 8px; right: 8px; z-index: 2;`, and `.sombra` with `position: absolute; inset: 0; z-index: 1;`.",
            "hint": "`220 - 8 = 212` on the right edge of `#tag`."
          },
          "css-u6-p2": {
            "title": "Card with @container that changes to horizontal",
            "prompt": "Given `<div class=\"caja-estrecha\" style=\"width: 260px;\"><div id=\"w1\" class=\"banner\"><span>Ico</span><span>Txt</span></div></div><div class=\"caja-ancha\" style=\"width: 460px;\"><div id=\"w2\" class=\"banner\"><span>Ico</span><span>Txt</span></div></div>`, declare `container-type: inline-size;` in both envelope boxes, flex `.banner` in `column` with `gap: 12px`, and inside `@container (min-width: 380px)` change it to `flex-direction: row` and `align-items: center`.",
            "hint": "Groups `.caja-estrecha, .caja-ancha { container-type: inline-size; }`."
          },
          "css-u6-p3": {
            "title": "Animated input with @keyframes, composable hover and prefers-reduced-motion",
            "prompt": "Given `<button id=\"accion\" class=\"cta\">Continuar</button>`, create `@keyframes aparecer` (`from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); }`), apply to `.cta` `animation: aparecer 250ms ease-out both;` and `transition: transform 180ms ease-out;`, in `.cta:hover` put `transform: scale(1.04);`, and add `@media (prefers-reduced-motion: reduce)` disabling animation and transition in `.cta` (`animation: none; transition: none;`).",
            "hint": "Include `both` in `animation` and limit `transition` to `transform` only."
          }
        }
      }
    },
    "arquitectura-css-avanzada": {
      "title": "Modern CSS architecture without frameworks",
      "description": "Master @layer cascade layers, :has() relational selector, touch accessibility >= 44px, :focus-visible, forced-colors, logical properties, and building a mini pure CSS layout system.",
      "lessons": {
        "Capas de cascada @layer y selector relacional :has()": {
          "title": "Cascade layers @layer and relational selector :has()",
          "content": {
            "theory": "**cascade Layers (`@layer`)**:\nThey allow you to explicitly define the priority between entire blocks of styles **Given the individual specificity of each selector**:\n```css\n@layer reset, base, componentes, utilidades;\n```\nIn that order declared at the beginning of the file, any rule within `@layer utilidades` will automatically defeat a rule within `@layer componentes`, even if the rule in `componentes` has higher specificity (for example `#panel .btn` in `base` loses to `.oculto` in `utilidades`). Important note: **styles written outside of any `@layer` (not encapsulated) have a higher priority** than any normal `@layer`.\n\n**Relational selector `:has()` (the \"parent selector\")**:\nEvaluates whether an element contains at least one descendant or later sibling that matches the internal selector:\n- `.tarjeta:has(img)`: Select all `.tarjeta` that contain a `<img>` tag.\n- `.campo:has(input:invalid)`: Style the entire `.campo` container when its inner `<input>` fails validation.\n- `h2:has(+ p)`: Select a `<h2>` only if it is immediately followed by a `<p>`.",
            "context": "In medium-sized projects without external frameworks, maintaining order between base styles, components and utilities avoids fights over long selectors or `!important`. In turn, `:has()` allows a card to change its border if it contains an image, or a form to highlight a group when a child field is invalid, all with pure CSS without JavaScript.",
            "comparison": "- **Expect `@layer base` to defeat a rule without a layer**: In CSS cascading, declarations outside of `@layer` always defeat explicit layers (except `!important`).\n- **Declare `@layer` without initial order**: if you define `@layer componentes { ... }` and then `@layer base { ... }` without having set the order at the beginning (`@layer base, componentes;`), the last block gains the layer order.\n- **Use `:has()` expecting to nest `:has()` inside another `:has()`**: CSS prohibits `:has(:has(...))` for performance; combines simple selectors or direct descendants within a single `:has()`.",
            "instructions": "Organize scalable stylesheets by explicitly declaring precedence order using @layer to eliminate specificity conflicts, and select previous parent or sibling containers based on the state of their descendants using :has().",
            "examples": {
              "css-u7-l1-example-1": {
                "title": "Clean hierarchy with @layer base, utilities;",
                "explanation": "The `utilidades` layer overwrites `base` even though `#panel .texto` has higher specificity than `.texto-verde`."
              },
              "css-u7-l1-example-2": {
                "title": "Style parent card with :has() according to its content",
                "explanation": "Changes the border color only on `.card` cards that contain an image."
              }
            },
            "exercises": {
              "css-u7-l1-ex1": {
                "title": "Sort layers @layer base, components, utilities",
                "prompt": "Given `<div id=\"caja\" class=\"card fondo-alerta\">Aviso</div>`, declare `@layer base, componentes, utilidades;`, put `.card#caja { background-color: #f8fafc; }` in `@layer componentes` and `.fondo-alerta { background-color: rgb(254, 226, 226); }` in `@layer utilidades`.",
                "hint": "The initial order `@layer base, componentes, utilidades;` goes on the first line before the `@layer` blocks."
              },
              "css-u7-l1-ex2": {
                "title": "Highlight form container with :has(input:checked)",
                "prompt": "Given `<label id=\"op1\" class=\"opcion\"><input type=\"checkbox\" checked>Activar</label><label id=\"op2\" class=\"opcion\"><input type=\"checkbox\">Opcional</label>`, define `.opcion` with `border: 2px solid rgb(203, 213, 225);` and `.opcion:has(input:checked)` with `border-color: rgb(22, 163, 74); background-color: rgb(240, 253, 244);`.",
                "hint": "Use `.opcion:has(input:checked) { ... }`."
              },
              "css-u7-l1-ex3": {
                "title": "Fix order conflict in @layer and non-layer styles",
                "prompt": "Given `<button id=\"b\" class=\"btn btn-primario\">Enviar</button>`, someone wrote `.btn` outside of `@layer` (always beating `@layer`) and declared `@layer utilidades, componentes;` backwards. Encapsulates `.btn` inside `@layer componentes` and corrects the leading line to `@layer base, componentes, utilidades;` so that `.btn-primario` (in `utilidades`) applies background `rgb(37, 99, 235)` (`#2563eb`).",
                "hint": "Move `.btn { ... }` into `@layer componentes { ... }` and order `@layer base, componentes, utilidades;`."
              },
              "css-u7-l1-ex4": {
                "title": "Layered architecture with adaptive design via :has()",
                "prompt": "Given `<section class=\"panel\"><div id=\"g1\" class=\"bloque\"><h3 id=\"t1\">Título</h3><p>Texto</p></div><div id=\"g2\" class=\"bloque\"><h3 id=\"t2\">Sin párrafo</h3><span class=\"alerta\">Error</span></div></section>`, declare `@layer base, componentes, estados;`. In `@layer componentes`, it gives `.bloque` `border: 2px solid rgb(203, 213, 225);` and `h3:has(+ p)` `color: rgb(30, 64, 175);`. In `@layer estados`, style `.bloque:has(> .alerta)` with `border-color: rgb(220, 38, 38);`.",
                "hint": "`h3:has(+ p)` only matches `#t1` because `#t2` is followed by `<span>`, not `<p>`."
              }
            }
          }
        },
        "Estados accesibles y usabilidad táctil (:focus-visible, área mínima 44px, forced-colors y propiedades lógicas padding-inline/margin-block)": {
          "title": "Accessible states and touch usability (:focus-visible, minimum area 44px, forced-colors and padding-inline/margin-block logical properties)",
          "content": {
            "theory": "Four CSS engineering practices guarantee universal usability:\n1. **Minimum Touch Areas (`>= 44px`)**: Buttons, action links, and interactive controls must reach at least `min-width: 44px; min-height: 44px;` (or enough `padding-block` / `padding-inline` + `line-height`) to meet comfortable pointer and touch criteria.\n2. **Accessible focus compatible with high contrast**: Never use `outline: none` without replacement. Use `:focus-visible { outline: 3px solid rgb(37 99 235); outline-offset: 2px; }`. Under `@media (forced-colors: active)`, the system replaces background colors; so `outline` or `border: 2px solid transparent;` ensures that buttons still have a visible outline using system keywords like `Highlight` or `CanvasText`.\n3. **Logical properties (`inline` / `block`)**: Instead of tying styles to physical addresses (`left`, `right`, `top`, `bottom`), modern CSS expresses axes relative to the writing flow:\n- `padding-inline` / `margin-inline` (equivalent to left/right in LTR/RTL languages).\n- `padding-block` / `margin-block` (equivalent to up/down in horizontal writing).\n- `border-inline-start` (leading border that automatically adapts to right-to-left languages ​​such as Arabic or Hebrew).",
            "context": "A tiny `20×20px` link is almost impossible to click on a phone, removing `outline: none` leaves a keyboard navigator blind, and using `background-color` without `border` disappears completely under Windows' high contrast mode (`forced-colors`). Building accessible CSS by default avoids excluding users.",
            "comparison": "- **Delete the contour with `outline: none` and replace it only with `box-shadow`**: in `forced-colors: active` mode, the system deletes `box-shadow` and the user completely loses the focus indicator; always keep `outline`.\n- **Create `height: 28px` buttons in mobile navigation bars**: makes precise tapping difficult and causes wrong presses.\n- **Use `border-left` on cards translatable to RTL**: the sidebar is on the wrong side; `border-inline-start` reverses the side automatically according to `dir=\"rtl\"`.",
            "instructions": "Ensure usable interfaces with keyboard, touch screen, high-contrast modes (forced-colors: active), and different writing direction languages ​​through logical properties, supported transparent focus rings, and interactive targets of at least 44px.",
            "examples": {
              "css-u7-l2-example-1": {
                "title": "Touch button >= 44px with focus and forced-colors backing",
                "explanation": "It ensures a comfortable touch target, transparent border visible in high contrast and explicit focus contour."
              },
              "css-u7-l2-example-2": {
                "title": "Logical properties adapting to dir=\"rtl\"",
                "explanation": "The same code with `border-inline-start` paints the border on the left in LTR and automatically on the right in RTL."
              }
            },
            "exercises": {
              "css-u7-l2-ex1": {
                "title": "Ensure minimum 44px touch area on links and icons",
                "prompt": "Given `<a id=\"icono-link\" class=\"icon-btn\" href=\"#\">+</a>`, style `.icon-btn` with `display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; box-sizing: border-box;`.",
                "hint": "Add `display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px;`."
              },
              "css-u7-l2-ex2": {
                "title": "Spacing with padding-inline and margin-block logical properties",
                "prompt": "On `<aside id=\"nota\" class=\"callout\" dir=\"rtl\">Aviso</aside>`, apply `padding-inline: 20px;`, `padding-block: 12px;`, `margin-block: 16px;` and `border-inline-start: 4px solid rgb(2, 132, 199);` without using `left`/`right`/`top`/`bottom`.",
                "hint": "`border-inline-start` is automatically translated to `border-right` when `dir=\"rtl\"`."
              },
              "css-u7-l2-ex3": {
                "title": "Fix inaccessible button without focus or border in forced-colors",
                "prompt": "Given `<button id=\"cerrar\" class=\"close-btn\">×</button>`, the current CSS deleted `outline` with `none`, measures only `24×24px`, and has no transparent border for high contrast mode. Correct it by putting `min-width: 44px; min-height: 44px; border: 2px solid transparent;`, removing `outline: none`, adding `.close-btn:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }` and `@media (forced-colors: active) { .close-btn:focus-visible { outline-color: Highlight; } }`.",
                "hint": "Change fixed `width`/`height` to `min-width: 44px; min-height: 44px;` and delete `outline: none;`."
              },
              "css-u7-l2-ex4": {
                "title": "Accessible and internationalizable action bar (LTR/RTL)",
                "prompt": "Given `<nav id=\"acciones\" class=\"toolbar\" dir=\"ltr\"><a id=\"a1\" class=\"nav-item\" href=\"#\">Inicio</a><a id=\"a2\" class=\"nav-item\" href=\"#\">Perfil</a></nav>`, set `.toolbar` as flex with `gap: 12px` and `padding-block: 8px`; each `.nav-item` as `inline-flex`, `align-items: center`, `min-height: 44px`, `padding-inline: 16px`, `border: 2px solid transparent`; add `.nav-item:focus-visible` with `outline: 3px solid rgb(37, 99, 235); outline-offset: 2px;`; and `@media (forced-colors: active)` by setting `border-color: ButtonText;` to `.nav-item` and `outline-color: Highlight;` to `.nav-item:focus-visible`.",
                "hint": "`ButtonText` and `Highlight` are standard CSS system colors for `forced-colors`."
              }
            }
          }
        },
        "Proyecto integrador — Mini sistema de diseño CSS puro con tokens, Grid y temas claro/oscuro": {
          "title": "Integrator Project — Mini Pure CSS Design System with Tokens, Grid and Light/Dark Themes",
          "content": {
            "theory": "A mini layout system in pure CSS follows a structure of five coherent blocks:\n1. **Cascade order**: `@layer reset, tokens, layout, componentes, utilidades;` at the beginning of the sheet.\n2. **`reset` and `tokens` layer**: universal `box-sizing: border-box`, `color-scheme: light dark`, semantic tokens with `light-dark()` (`--bg-superficie`, `--bg-tarjeta`, `--texto-principal`, `--borde`, `--acento`) and fluid scales with `clamp()`.\n3. **`layout` Layer**: Automatic Grid grids (`repeat(auto-fit, minmax(min(240px, 100%), 1fr))`) and `@container` containers for adaptive cards.\n4. **Layer `componentes`**: Flexbox cards in column with fixed foot below (`margin-top: auto`), touch buttons `>= 44px`, `:focus-visible`, logical properties and safe transitions (`transform`, `opacity`).\n5. **`utilidades` layer and accessibility**: small auxiliary classes and safeguards `@media (prefers-reduced-motion: reduce)` + `@media (forced-colors: active)`.",
            "context": "When building your own product without depending on external libraries, the key to maintenance lies in putting all the pieces together in a clean architecture: tokens at the base, ordered cascade layers, intrinsic design with Grid/Flexbox, and accessibility guarantees built in from the beginning.",
            "comparison": "- **Mixing loose rules outside of `@layer` with layered components**: breaks the predictability of the system; every rule must live within its corresponding layer.\n- **Use repeated literal values ​​in components instead of tokens**: Prevent light/dark theme switching from working automatically.\n- **Neglecting accessibility when integrating complex components**: Forgetting `min-height: 44px`, `outline-offset` or `prefers-reduced-motion` degrades the actual system experience.",
            "instructions": "Integrate all the pillars of the course into a pure and modular CSS architecture: @layer, semantic tokens with color-scheme and light-dark(), CSS Grid auto-fit, Flexbox accessible with objectives >= 44px and prefers-reduced-motion.",
            "examples": {
              "css-u7-l3-example-1": {
                "title": "Token core, layers and dual light/dark theme",
                "explanation": "Organize reset, tokens with `light-dark()`, and components into separate layers without `!important`."
              },
              "css-u7-l3-example-2": {
                "title": "Auto-fit reticle with Flexbox cards and accessible focus",
                "explanation": "Combine layer `layout` on Grid with layer `componentes` on Flexbox, touch buttons `>= 44px` and `:focus-visible`."
              }
            },
            "exercises": {
              "css-u7-l3-ex1": {
                "title": "System foundation: layers and dual tokens with light-dark()",
                "prompt": "Given `<div id=\"l\" class=\"shell\" data-theme=\"light\">Claro</div><div id=\"d\" class=\"shell\" data-theme=\"dark\">Oscuro</div>`, declare `@layer reset, tokens, componentes;`. In `reset`, apply `box-sizing: border-box` to `*`. In `tokens`, define `:root { color-scheme: light dark; --surface: light-dark(rgb(255, 255, 255), rgb(17, 24, 39)); --ink: light-dark(rgb(17, 24, 39), rgb(243, 244, 246)); }` and `[data-theme=\"light\"]` / `[data-theme=\"dark\"]`. In `componentes`, style `.shell` using `var(--surface)` and `var(--ink)`.",
                "hint": "Change only `color-scheme` to `[data-theme=\"light\"]` and `[data-theme=\"dark\"]`."
              },
              "css-u7-l3-ex2": {
                "title": "Grid catalog with aligned flex cards and touch targets",
                "prompt": "Given `<section id=\"cat\" class=\"catalogo\" style=\"width: 500px;\"><article class=\"tarjeta\"><h3>A</h3><p>Uno</p><button id=\"bt1\" class=\"btn\">Ir</button></article><article class=\"tarjeta\"><h3>B</h3><p>Descripción extensa de prueba</p><button id=\"bt2\" class=\"btn\">Ir</button></article></section>`, in `@layer layout` configure `.catalogo` with `display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 20px;`. In `@layer componentes`, set `.tarjeta` (`display: flex; flex-direction: column; padding: 16px;`) and `.btn` (`margin-top: auto; min-width: 44px; min-height: 44px; padding-inline: 16px;`).",
                "hint": "Remember to include `min-width: 44px;` in addition to `min-height: 44px;`."
              },
              "css-u7-l3-ex3": {
                "title": "Audit and fix system with cascade leak and incomplete accessibility",
                "prompt": "Given `<div id=\"wrap\"><button id=\"b-sys\" class=\"btn-sys u-destacado\">Acción</button></div>`, encapsulate `.btn-sys` inside `@layer componentes`, declare `@layer componentes, utilidades;` above, correct `min-height` from `32px` to `44px`, add `.btn-sys:focus-visible { outline: 3px solid rgb(37, 99, 235); outline-offset: 2px; }`, and add `@media (prefers-reduced-motion: reduce) { .btn-sys { transition: none; } }`.",
                "hint": "When you move `.btn-sys` inside `@layer componentes`, `.u-destacado` in `@layer utilidades` applies its green background automatically."
              },
              "css-u7-l3-ex4": {
                "title": "Complete integrative project of the pure CSS Mini Design System",
                "prompt": "Given `<main id=\"sys\" class=\"sistema\" data-theme=\"dark\" style=\"width: 540px;\"><section class=\"grid-sys\"><article id=\"card1\" class=\"card-sys\"><span class=\"tag-nueva\">Nueva</span><h4>Módulo 1</h4><a id=\"lnk1\" class=\"cta-sys\" href=\"#\">Entrar</a></article><article id=\"card2\" class=\"card-sys\"><h4>Módulo 2</h4><a id=\"lnk2\" class=\"cta-sys\" href=\"#\">Entrar</a></article></section></main>`, implements `@layer reset, tokens, layout, componentes, utilidades;` with reset `box-sizing: border-box`, tokens with `light-dark()` and `[data-theme=\"dark\"]`, `.grid-sys` with `auto-fit` and `min(220px, 100%)`, `.card-sys` flex in column, `.card-sys:has(.tag-nueva)` with border `var(--acento)`, `.cta-sys` with `margin-top: auto`, `min-height: 44px`, `padding-inline: 16px`, `:focus-visible`, and `@media (prefers-reduced-motion: reduce)` canceling transition.",
                "hint": "Go through each of the 5 layers in order and place the media query `prefers-reduced-motion` inside `@layer componentes` or `@layer utilidades`."
              }
            }
          }
        }
      },
      "exam": {
        "title": "Unit 7 Exam: Modern CSS Architecture without Frameworks",
        "description": "Evaluate your mastery of @layer, :has() relational selector, touch accessibility >= 44px, :focus-visible, forced-colors, logical properties, and pure CSS design system integration.",
        "theoryQuestions": {
          "css-u7-q1": {
            "prompt": "Given the statement `@layer reset, base, utilidades;`, if `#cabecera .titulo` is in `@layer base` and `.destacado` is in `@layer utilidades`, which takes precedence over the same element?",
            "options": [
              "`#cabecera .titulo`, for having an ID in its selector.",
              "`.destacado`, because the order of `@layer utilidades` is Given `@layer base`, winning before comparing internal specificities.",
              "Both cancel each other and the inherited color remains.",
              "It depends on the alphabetical order of the class name."
            ],
            "explanation": "In CSS cascading, the order of layers (`@layer`) takes precedence over the individual specificity of selectors contained in different layers."
          },
          "css-u7-q2": {
            "prompt": "What happens if you write a loose rule outside of any `@layer` on a sheet that already uses `@layer base, componentes, utilidades;`?",
            "options": [
              "It has a lower priority than `@layer reset`.",
              "It is ignored by the browser due to mixed syntax.",
              "Normal rules outside of `@layer` have a higher priority than all declared layers.",
              "It is automatically merged with `@layer base`."
            ],
            "explanation": "Non-layered styles are placed at the top implicit layer of the normal cascade, overriding any standard `@layer`."
          },
          "css-u7-q3": {
            "prompt": "What does the expression `.form-grupo:has(> input:invalid)` select?",
            "options": [
              "To invalid `<input>` directly.",
              "To container `.form-grupo` only when it has a direct child `<input>` in state `:invalid`.",
              "To all the previous brothers of `.form-grupo`.",
              "To any empty form without fields."
            ],
            "explanation": "`:has()` filters the element on the left (`.form-grupo`) by checking the relational condition described within its parentheses."
          },
          "css-u7-q4": {
            "prompt": "Why is it convenient to add `border: 2px solid transparent;` to buttons that only use a background color in normal mode?",
            "options": [
              "Because it increases the CSS transition speed.",
              "Because it forces the text to center without Flexbox.",
              "Because `transparent` hides the button completely.",
              "Because in high contrast modes (`forced-colors: active`), the system replaces the background and paints that visible border delimiting the interactive area of ​​the button."
            ],
            "explanation": "Since there is a real `border` (even if it is transparent in normal mode), the system's forced color mode automatically makes it visible around the button."
          },
          "css-u7-q5": {
            "prompt": "If a page changes from `dir=\"ltr\"` to `dir=\"rtl\"`, which property automatically equals `border-left` in LTR and `border-right` in RTL?",
            "options": [
              "border-inline-start",
              "border-block-start",
              "border-inline-end",
              "border-block-end"
            ],
            "explanation": "The `inline` axis follows the flow of the text and its start (`start`) starts on the left in LTR and on the right in RTL."
          },
          "css-u7-q6": {
            "prompt": "What is the main reason to combine `@layer`, custom properties in `:root`, `light-dark()`, Grid/Flexbox and `prefers-reduced-motion` into one own system?",
            "options": [
              "Increase the weight of JavaScript required in the client.",
              "Avoid using semantic HTML.",
              "Achieve predictable, responsive, themable and accessible interfaces using exclusively native browser standards without external dependencies.",
              "Replace class selectors with inline styles `style=\"\"`."
            ],
            "explanation": "Native modern CSS covers tokens, cascading layers, intrinsic layout, themes, and accessibility without requiring external compilers or frameworks."
          }
        },
        "practicalTasks": {
          "css-u7-p1": {
            "title": "@layer layers and relational card with :has()",
            "prompt": "Given `<div class=\"lista\"><article id=\"a1\" class=\"card\"><span class=\"pin\">Fijada</span><p>Nota 1</p></article><article id=\"a2\" class=\"card\"><p>Nota 2</p></article></div>`, declare `@layer base, componentes, estados;`. In `componentes`, it gives `.card` `border: 2px solid rgb(203, 213, 225); padding-inline: 16px; padding-block: 12px;`. In `estados`, style `.card:has(.pin)` with `border-color: rgb(37, 99, 235); background-color: rgb(239, 246, 255);`.",
            "hint": "`.card:has(.pin)` goes inside `@layer estados`."
          },
          "css-u7-p2": {
            "title": "Internationalizable accessible button (>= 44px, :focus-visible, forced-colors)",
            "prompt": "Given `<div dir=\"rtl\"><button id=\"enviar\" class=\"btn-acc\">Enviar</button></div>`, set `.btn-acc` with `display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; padding-inline: 18px; border: 2px solid transparent; border-inline-start: 4px solid rgb(22, 163, 74);`, add `.btn-acc:focus-visible { outline: 3px solid rgb(37, 99, 235); outline-offset: 2px; }` and `@media (forced-colors: active) { .btn-acc { border-color: ButtonText; } .btn-acc:focus-visible { outline-color: Highlight; } }`.",
            "hint": "Write `border: 2px solid transparent;` before `border-inline-start: 4px solid rgb(22, 163, 74);`."
          },
          "css-u7-p3": {
            "title": "Mini integrator system: tokens, Grid, Flexbox and synchronized themes",
            "prompt": "Given `<section id=\"vista\" class=\"app\" data-theme=\"dark\" style=\"width: 500px;\"><div id=\"grid\" class=\"cards\"><article class=\"item\"><h4>Uno</h4><p>A</p><a id=\"link1\" class=\"btn\" href=\"#\">Ir</a></article><article class=\"item\"><h4>Dos</h4><p>Descripción más extensa</p><a id=\"link2\" class=\"btn\" href=\"#\">Ir</a></article></div></section>`, implement `@layer tokens, layout, componentes;`: in `tokens` define `:root` with `color-scheme: light dark`, `--bg`, `--card`, `--fg` using `light-dark(...)` and `[data-theme=\"dark\"] { color-scheme: dark; }`; in `layout` style `.app` and `.cards` (`auto-fit`, `min(200px, 100%)`); in `componentes` set `.item` in flex column and `.btn` with `margin-top: auto` and `min-height: 44px`.",
            "hint": "Check that `--bg`, `--card` and `--fg` use `light-dark(...)` and `[data-theme=\"dark\"]` activates `color-scheme: dark;`."
          }
        }
      }
    }
  }
};
