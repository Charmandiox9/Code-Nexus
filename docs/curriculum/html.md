# Curso de HTML — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Lenguaje** | HTML (`slug`: `html`) |
| **Estándar objetivo** | HTML5 Living Standard (semántica nativa, accesibilidad WAI-ARIA, formularios declarativos y SEO técnico) |
| **Estructura curricular** | 7 unidades progresivas · 25 lecciones · 50 ejemplos ejecutables · 100 ejercicios prácticos · 7 exámenes de unidad (42 preguntas teóricas y 21 retos prácticos integradores) |
| **XP total estimado** | 4 200 XP en lecciones + 1 850 XP en exámenes de unidad (6 050 XP totales) |
| **Público objetivo** | Estudiantes desde cero absoluto hasta dominio sólido de arquitectura documental HTML5, accesibilidad y SEO |
| **Modelo de ejecución** | Renderizado y validación DOM en navegador dentro de `<iframe>` con atributo `sandbox` estricto (Fase 2 de expansión, sin scripts arbitrarios externos ni llamadas de red) |
| **Propósito de evaluación** | Validar dominio práctico y teórico mediante evaluación formativa, otorgar XP y desbloquear la siguiente unidad de aprendizaje |

### Visión pedagógica

El curso de HTML de CodeNexus enseña a diseñar **documentos web estructurados, accesibles y comprensibles tanto por personas como por navegadores, lectores de pantalla y motores de búsqueda**, superando el uso indiscriminado de `<div>` y `<span>` sin significado:

1. **Semántica primero, presentación después**: cada etiqueta HTML comunica una intención estructural (`<h1>`, `<main>`, `<nav>`, `<article>`, `<button>`, `<table>`). Antes de pensar en estilos visuales, el estudiante aprende a modelar la jerarquía de información con precisión.
2. **Accesibilidad integrada desde el día uno**: atributos como `lang`, `alt`, `<label for>`, `scope`, `<fieldset>`, `track kind="captions"`, `tabindex` seguro y ARIA práctico forman parte integral de cada unidad, nunca como un añadido opcional al final.
3. **Evaluación determinista en `<iframe>` con `sandbox` estricto**: todo código del curso se renderiza en un entorno de navegador aislado que parsea el árbol DOM resultante y verifica la presencia exacta de elementos, relaciones padre-hijo, atributos requeridos y contenido textual, sin depender de scripts externos ni peticiones de red.
4. **Práctica escalonada en cuatro niveles reales**: cada lección culmina con cuatro ejercicios únicos dentro de `LessonWorkbench` que avanzan gradualmente desde un calentamiento guiado (`Nivel 1/4`) hasta un mini-integrador accesible (`Nivel 4/4`), reforzados por visualizaciones en cuatro pasos (`ConceptVisualizer`) y dos ejemplos aislados (`RunnableExample`).
5. **Cierre por unidad mediante dominio comprobable**: cada unidad finaliza con un examen teórico-práctico único que consolida las lecciones previas y desbloquea la unidad siguiente al superarse con al menos 70 %.

---

## 2. Mapa de progresión, desbloqueo y entorno de ejecución

### Reglas de progresión y desbloqueo

- **Acceso inicial**: la lección `U1-L01` (*Anatomía de un documento HTML5*) permanece abierta por defecto, incluso en modo invitado (sin persistencia de XP).
- **Desbloqueo secuencial de lecciones**: una lección `U<N>-L<M>` se desbloquea cuando el estudiante completa correctamente los 4 ejercicios prácticos de la lección inmediatamente anterior.
- **Desbloqueo del examen de unidad**: el examen `Examen de la Unidad <N>` (`/aprender/html/examen/<unitSlug>`) se habilita al completar todas las lecciones de esa unidad.
- **Desbloqueo entre unidades**: aprobar el examen de la Unidad `N` (`passingScore: 70`) otorga su recompensa de XP y desbloquea la primera lección de la Unidad `N + 1`.

### Entorno de ejecución y validación DOM (`<iframe>` sandbox)

En la Fase 2 de expansión de CodeNexus, el código HTML del estudiante se inyecta en un documento controlado dentro de un `<iframe>` configurado con `sandbox` restrictivo (sin ejecución de scripts remotos, sin acceso al `window` padre y sin peticiones externas de red). El evaluador analiza el HTML mediante el parser DOM estándar del navegador (`DOMParser` / `iframe.contentDocument`) y comprueba:

- **Estructura y jerarquía**: etiquetas de apertura/cierre válidas, anidamiento correcto (por ejemplo, `<li>` dentro de `<ul>`/`<ol>`, `<caption>` como primer hijo de `<table>`, `<figcaption>` dentro de `<figure>`).
- **Atributos críticos**: presencia y valores exactos en `lang`, `charset`, `alt`, `rel`, `for`/`id`, `name`, `scope`, `sandbox`, `viewBox`, `aria-*` o `type="application/ld+json"`.
- **Contenido y determinismo**: texto visible normalizado y ausencia de etiquetas obsoletas o patrones inseguros (`target="_blank"` sin `rel="noopener noreferrer"`, valores positivos en `tabindex`, etc.).

### Tabla de unidades (`Concept`)

| Orden | Slug de unidad | Título de unidad | Lecciones | XP lecciones | XP examen |
| --- | --- | --- | --- | --- | --- |
| 1 | `fundamentos-html` | Fundamentos de HTML5 | 4 (`U1-L01` a `U1-L04`) | 430 | 200 |
| 2 | `estructura-y-listas` | Estructura semántica y listas | 3 (`U2-L01` a `U2-L03`) | 400 | 220 |
| 3 | `tablas-y-datos` | Tablas de datos accesibles | 3 (`U3-L01` a `U3-L03`) | 450 | 240 |
| 4 | `formularios-modernos` | Formularios modernos y validación nativa | 4 (`U4-L01` a `U4-L04`) | 650 | 260 |
| 5 | `multimedia-y-embed` | Multimedia e incrustación segura | 3 (`U5-L01` a `U5-L03`) | 540 | 280 |
| 6 | `accesibilidad-y-seo-html` | Accesibilidad web y SEO técnico | 4 (`U6-L01` a `U6-L04`) | 810 | 300 |
| 7 | `html-interactivo-y-arquitectura` | HTML moderno, interacción nativa y arquitectura | 4 (`U7-L01` a `U7-L04`) | 920 | 350 |

### Mapa completo de lecciones (25 lecciones)

| Código | Título | Unidad | XP | Prerequisito |
| --- | --- | --- | --- | --- |
| `U1-L01` | Anatomía de un documento HTML5 | `fundamentos-html` | 100 | Ninguno |
| `U1-L02` | Jerarquía de encabezados, párrafos y énfasis semántico | `fundamentos-html` | 100 | `U1-L01` |
| `U1-L03` | Enlaces, navegación relativa y anclas | `fundamentos-html` | 110 | `U1-L02` |
| `U1-L04` | Imágenes accesibles y figuras | `fundamentos-html` | 120 | `U1-L03` |
| `U2-L01` | Listas ordenadas, desordenadas y de descripción | `estructura-y-listas` | 120 | `U1-L04` (+ Examen U1) |
| `U2-L02` | Regiones semánticas de página | `estructura-y-listas` | 140 | `U2-L01` |
| `U2-L03` | Citas, código, fechas y abreviaturas | `estructura-y-listas` | 140 | `U2-L02` |
| `U3-L01` | Anatomía básica de una tabla | `tablas-y-datos` | 140 | `U2-L03` (+ Examen U2) |
| `U3-L02` | Secciones estructurales y alcance | `tablas-y-datos` | 150 | `U3-L01` |
| `U3-L03` | Celdas combinadas y tablas complejas | `tablas-y-datos` | 160 | `U3-L02` |
| `U4-L01` | Formularios, etiquetas explícitas e inputs básicos | `formularios-modernos` | 150 | `U3-L03` (+ Examen U3) |
| `U4-L02` | Controles tipados de entrada | `formularios-modernos` | 160 | `U4-L01` |
| `U4-L03` | Selectores, áreas de texto y sugerencias | `formularios-modernos` | 160 | `U4-L02` |
| `U4-L04` | Agrupación accesible y validación declarativa | `formularios-modernos` | 180 | `U4-L03` |
| `U5-L01` | Audio y video nativos con pistas de accesibilidad | `multimedia-y-embed` | 170 | `U4-L04` (+ Examen U4) |
| `U5-L02` | Imágenes responsivas y carga diferida | `multimedia-y-embed` | 180 | `U5-L01` |
| `U5-L03` | Marcos seguros y SVG semántico inline | `multimedia-y-embed` | 190 | `U5-L02` |
| `U6-L01` | Landmarks, salto al contenido y orden lógico de foco | `accesibilidad-y-seo-html` | 190 | `U5-L03` (+ Examen U5) |
| `U6-L02` | Fundamentos prácticos de ARIA | `accesibilidad-y-seo-html` | 200 | `U6-L01` |
| `U6-L03` | Metadatos SEO esenciales, canonical y tarjetas sociales | `accesibilidad-y-seo-html` | 200 | `U6-L02` |
| `U6-L04` | Datos estructurados con JSON-LD | `accesibilidad-y-seo-html` | 220 | `U6-L03` |
| `U7-L01` | Acordeones y modales nativos sin JS complejo | `html-interactivo-y-arquitectura` | 210 | `U6-L04` (+ Examen U6) |
| `U7-L02` | Fragmentos reutilizables y atributos de datos | `html-interactivo-y-arquitectura` | 220 | `U7-L01` |
| `U7-L03` | Rendimiento en el HTML del documento | `html-interactivo-y-arquitectura` | 230 | `U7-L02` |
| `U7-L04` | Proyecto integrador — Landing documental semántica, accesible y optimizada para SEO | `html-interactivo-y-arquitectura` | 260 | `U7-L03` |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Fundamentos de HTML5 (`fundamentos-html`)

#### Lección U1-L01: Anatomía de un documento HTML5

- **Código**: `U1-L01`
- **Título**: Anatomía de un documento HTML5
- **xpReward**: 100
- **Duración estimada**: 12 min
- **Prerequisito**: Ninguno (lección inicial abierta)

##### Objetivo pedagógico
Comprender la estructura mínima obligatoria de un documento HTML5 válido (`<!DOCTYPE html>`, `<html>`, `<head>`, `<meta charset="UTF-8">`, `<title>` y `<body>`) y la función que cumple cada sección al ser interpretada por el navegador y las tecnologías de asistencia.

##### Contexto práctico
Cada página web, desde una ficha de producto hasta un panel editorial o una documentación técnica, parte del mismo esqueleto raíz. Si omites el `<!DOCTYPE html>` o la codificación `UTF-8`, el navegador entra en modo de compatibilidad antiguo (*quirks mode*) o corrompe tildes y caracteres especiales como `ñ` y `á`.

##### Teoría detallada
Un documento HTML5 se organiza como un árbol jerárquico de elementos anidados. Todo inicia con la declaración **`<!DOCTYPE html>`** en la primera línea, que no es una etiqueta sino una instrucción para indicar al navegador que procese el archivo en **modo estándar HTML5**.

Debajo se encuentra el elemento raíz **`<html lang="es">`**, que envuelve todo el documento. El atributo `lang` declara el idioma principal del contenido (por ejemplo, `"es"` para español o `"en"` para inglés), lo cual permite a los lectores de pantalla seleccionar la pronunciación adecuada y ayuda a los motores de búsqueda a indexar el idioma correcto.

Dentro de `<html>` viven exactamente dos hijos directos:
1. **`<head>`**: contiene **metadatos no visibles** directamente en el lienzo de la página. Destacan **`<meta charset="UTF-8">`** (soporte universal de acentos, eñes y símbolos), **`<meta name="viewport" content="width=device-width, initial-scale=1.0">`** (escala correcta en dispositivos móviles) y **`<title>`** (texto de la pestaña del navegador y título principal en marcadores y resultados de búsqueda).
2. **`<body>`**: contiene **todo el contenido visible e interactivo** del documento (textos, encabezados, enlaces, imágenes y controles).

##### Comparación / Errores comunes (`comparison`)
- **Omitir `<!DOCTYPE html>`**: activa el *quirks mode* del navegador y altera el cálculo de cajas y diseño en CSS.
- **Colocar texto visible dentro de `<head>`**: `<head>` es solo para metadatos (`<meta>`, `<title>`, `<link>`); el contenido de usuario debe vivir dentro de `<body>`.
- **Olvidar `lang` en `<html>`**: los lectores de pantalla leen textos en español con fonética inglesa si el sistema operativo del usuario está en inglés.
- **Poner `<meta charset="UTF-8">` al final del `<head>`**: debe ir en las primeras líneas de `<head>` (dentro de los primeros 1024 bytes) para evitar reanálisis del documento.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Declaración de estándar**: el parser lee `<!DOCTYPE html>` y activa el modo estándar HTML5 sin ambigüedades históricas.
2. **Raíz e idioma**: `<html lang="es">` crea el nodo raíz del árbol DOM y fija el idioma base del documento.
3. **Cabecera de metadatos**: `<head>` registra `charset="UTF-8"`, `viewport` y el texto de `<title>` sin renderizarlos en el área principal.
4. **Cuerpo renderizable**: `<body>` aloja los nodos visibles que se pintan dentro del viewport del `<iframe>`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u1-l1-example-1`) — Esqueleto completo HTML5 en español**
Estructura base válida con `<!DOCTYPE html>`, idioma declarado, metadatos esenciales y un párrafo visible.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bitácora de Arquitectura Web</title>
</head>
<body>
  <p>Documento HTML5 configurado en español con codificación UTF-8.</p>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: doctype=html | html[lang="es"] | meta[charset="UTF-8"] | meta[name="viewport"] | title="Bitácora de Arquitectura Web"
Render visible en body: Documento HTML5 configurado en español con codificación UTF-8.
```

**Ejemplo 2 (`html-u1-l1-example-2`) — Comentarios HTML y preservación de tildes**
Los comentarios `<!-- ... -->` documentan el código fuente sin aparecer en el contenido visible del navegador.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Catálogo Técnico — Año 2026</title>
</head>
<body>
  <!-- Nota interna: revisar sección de guías -->
  <p>Guía rápida de configuración: ñ, á, é, í, ó, ú.</p>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: title="Catálogo Técnico — Año 2026" | comentario ignorado en vista | 1 párrafo en body
Render visible en body: Guía rápida de configuración: ñ, á, é, í, ó, ú.
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u1-l1-ex1` — Esqueleto mínimo de página informativa**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Declarar `<!DOCTYPE html>`, `<html lang="es">`, `<head>`, `<title>` y `<body>` en el orden correcto.
   - **Enunciado**: Completa el documento HTML5 para que tenga idioma español (`lang="es"`), codificación `UTF-8`, el título `Portal de Lectura` y un párrafo `<p>` dentro del cuerpo con el texto `Bienvenido al portal`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="">
<head>
  <meta charset="UTF-8">
  <title></title>
</head>
<body>
  <!-- Agrega el párrafo aquí -->
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: html[lang="es"] | meta[charset="UTF-8"] | title="Portal de Lectura" | body > p="Bienvenido al portal"
```
   - **Validación**: `mustContain`: `["<!DOCTYPE html>", "lang=\"es\"", "<meta charset=\"UTF-8\">", "<title>Portal de Lectura</title>", "<p>Bienvenido al portal</p>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `<title>` esté dentro de `<head>` y `<p>` dentro de `<body>`.
   - **hint**: Rellena `lang="es"`, escribe `Portal de Lectura` dentro de `<title>` y añade `<p>Bienvenido al portal</p>` dentro de `<body>`.

2. **`html-u1-l1-ex2` — Configuración móvil con meta viewport**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Incorporar la etiqueta `<meta name="viewport">` en `<head>` junto con `<title>` y cuerpo semántico.
   - **Enunciado**: Crea un documento HTML5 en español con título `Manual de Campo`, codificación `UTF-8`, etiqueta `<meta name="viewport" content="width=device-width, initial-scale=1.0">` y un párrafo que diga `Lectura adaptada a pantalla`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <!-- Añade aquí el meta viewport y el title -->
</head>
<body>
  <p>Lectura adaptada a pantalla</p>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: html[lang="es"] | meta[name="viewport"][content="width=device-width, initial-scale=1.0"] | title="Manual de Campo" | p="Lectura adaptada a pantalla"
```
   - **Validación**: `mustContain`: `["name=\"viewport\"", "width=device-width, initial-scale=1.0", "<title>Manual de Campo</title>"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma que el `<meta name="viewport">` sea hijo directo de `<head>`.
   - **hint**: Escribe `<meta name="viewport" content="width=device-width, initial-scale=1.0">` debajo de `<meta charset="UTF-8">`.

3. **`html-u1-l1-ex3` — Reparar documento con metadatos mal ubicados**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar y corregir errores estructurales entre `<head>`, `<body>` y la ausencia de `<!DOCTYPE html>`.
   - **Enunciado**: El siguiente documento omitió `<!DOCTYPE html>`, tiene el idioma en inglés (`en`), colocó `<title>` dentro de `<body>` y dejó un `<p>` dentro de `<head>`. Corrige la estructura para que el idioma sea `"es"`, el título `Ficha Técnica` viva en `<head>` y el párrafo `Estado operativo` viva en `<body>`.
   - **initialCode**:
```html
<html lang="en">
<head>
  <meta charset="UTF-8">
  <p>Estado operativo</p>
</head>
<body>
  <title>Ficha Técnica</title>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: doctype=html | html[lang="es"] | head > title="Ficha Técnica" | head p=0 | body > p="Estado operativo"
```
   - **Validación**: `mustContain`: `["<!DOCTYPE html>", "lang=\"es\"", "<title>Ficha Técnica</title>", "<p>Estado operativo</p>"]` | `mustNotContain`: `["lang=\"en\""]` | `hiddenValidation`: comprueba que `<head>` no contenga `<p>` y `<body>` no contenga `<title>`.
   - **hint**: Agrega `<!DOCTYPE html>` arriba del todo, cambia `lang="en"` a `lang="es"`, mueve `<title>` a `<head>` y mueve `<p>` a `<body>`.

4. **`html-u1-l1-ex4` — Documento bilingüe documentado con comentario**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar raíz HTML5 completa, metadatos, comentario interno y atributo `lang` local en un elemento hijo.
   - **Enunciado**: Construye un documento HTML5 en español (`lang="es"`) con `UTF-8`, `viewport`, título `Glosario Técnico`, un comentario HTML `<!-- Término base -->` en `<body>` y dos párrafos: `<p>Concepto principal: arquitectura limpia.</p>` y `<p lang="en">Design pattern</p>`.
   - **initialCode**:
```html
<!-- Completa el documento HTML5 completo aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: doctype=html | html[lang="es"] | head(charset+viewport+title="Glosario Técnico") | body > p[0]="Concepto principal: arquitectura limpia." | body > p[1][lang="en"]="Design pattern"
```
   - **Validación**: `mustContain`: `["<!DOCTYPE html>", "<html lang=\"es\">", "charset=\"UTF-8\"", "name=\"viewport\"", "<title>Glosario Técnico</title>", "<!--", "lang=\"en\""]` | `mustNotContain`: `[]` | `hiddenValidation`: valida presencia de exactamente 2 `<p>` en `<body>` y atributo `lang="en"` en el segundo.
   - **hint**: Puedes usar `lang="en"` directamente sobre una etiqueta `<p>` para indicar un cambio de idioma puntual dentro de una página en español.

---

#### Lección U1-L02: Jerarquía de encabezados, párrafos y énfasis semántico

- **Código**: `U1-L02`
- **Título**: Jerarquía de encabezados, párrafos y énfasis semántico
- **xpReward**: 100
- **Duración estimada**: 13 min
- **Prerequisito**: `U1-L01`

##### Objetivo pedagógico
Estructurar textos mediante encabezados jerárquicos (`<h1>` a `<h6>`) sin saltar niveles, agrupar ideas en párrafos (`<p>`) y diferenciar el énfasis semántico (`<strong>`, `<em>`) y las rupturas temáticas o de línea (`<hr>`, `<br>`).

##### Contexto práctico
Las personas usuarias de lectores de pantalla navegan una página extensa saltando entre encabezados igual que quien hojea un índice. Si usas un `<h4>` solo porque el texto "se ve del tamaño que querías" después de un `<h1>`, rompes el mapa mental del documento.

##### Teoría detallada
HTML ofrece seis niveles de encabezado, desde **`<h1>`** (el más importante) hasta **`<h6>`** (el más específico). Una página bien estructurada sigue estas reglas:
- Debe existir un **`<h1>`** principal que resuma el tema central del documento.
- No se deben **saltar niveles** al descender: después de `<h1>` va `<h2>`, y dentro de un `<h2>` va `<h3>` (no `<h4>` directo). Al cerrar una subsección sí puedes volver a otro `<h2>`.

Para el texto corrido utilizamos **`<p>`** (párrafo). Dentro de un párrafo o frase, distinguimos dos marcas de énfasis semántico:
- **`<strong>`**: señala **importancia grave, urgencia o relevancia fuerte** (no es un simple "negrita visual" como `<b>`).
- **`<em>`**: indica **énfasis de entonación o contraste** que cambia el sentido de la lectura (distinto de `<i>`, que solo representa voz alternativa o término técnico sin énfasis).

Finalmente, **`<br>`** inserta un salto de línea significativo (como en una dirección postal o verso, nunca para crear márgenes entre párrafos), mientras que **`<hr>`** representa un **cambio temático** o transición entre bloques dentro de una sección.

##### Comparación / Errores comunes (`comparison`)
- **Elegir encabezados por tamaño visual**: el tamaño lo define CSS; HTML define la jerarquía lógica (`h1` → `h2` → `h3`).
- **Separar párrafos con `<br><br>`**: impide que los navegadores y lectores de pantalla identifiquen párrafos independientes; usa dos `<p>` distintos.
- **Usar `<b>` e `<i>` cuando quieres resaltar importancia o énfasis**: prefiere `<strong>` y `<em>` cuando aportan significado al mensaje.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Nodo raíz temático (`<h1>`)**: establece el tema general de la vista en el índice de accesibilidad.
2. **Subdivisiones (`<h2>` y `<h3>`)**: crean ramas subordinadas sin huecos numéricos (`1 → 2 → 3`).
3. **Unidades de lectura (`<p>`)**: encapsulan cada bloque narrativo con espaciado semántico propio.
4. **Acentos internos (`<strong>` / `<em>`)**: marcan importancia crítica o entonación dentro del flujo inline sin cortar el párrafo.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u1-l2-example-1`) — Árbol jerárquico `h1` → `h2` → `h3`**
Un artículo técnico ordenado en niveles continuos para que el índice del documento sea navegable.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Guía de Respaldo</title>
</head>
<body>
  <h1>Manual de Copias de Seguridad</h1>
  <h2>1. Estrategia diaria</h2>
  <p>Ejecuta la copia automática antes del cierre operativo.</p>
  <h3>1.1 Verificación</h3>
  <p>Comprueba el registro de integridad cada mañana.</p>
  <h2>2. Almacenamiento externo</h2>
  <p>Conserva una réplica cifrada fuera de la sede.</p>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: h1=1 | h2=2 | h3=1 (jerarquía continua 1->2->3->2) | p=3
Encabezados: [H1] Manual de Copias de Seguridad -> [H2] 1. Estrategia diaria -> [H3] 1.1 Verificación -> [H2] 2. Almacenamiento externo
```

**Ejemplo 2 (`html-u1-l2-example-2`) — Énfasis semántico, cambio temático y dirección**
Uso correcto de `<strong>`, `<em>`, `<hr>` y `<br>` en una ficha de aviso.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Aviso de Mantenimiento</title>
</head>
<body>
  <h1>Ventana de Mantenimiento</h1>
  <p><strong>Importante:</strong> el servicio permanecerá en modo <em>solo lectura</em> durante 20 minutos.</p>
  <hr>
  <h2>Contacto de soporte</h2>
  <p>Av. Central 450, Piso 3<br>Ciudad de México</p>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: h1=1 | h2=1 | strong="Importante:" | em="solo lectura" | hr=1 | br=1
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u1-l2-ex1` — Encabezados en secuencia correcta**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir una jerarquía continua `<h1>`, `<h2>`, `<h3>` con párrafos asociados.
   - **Enunciado**: Crea la estructura de un boletín con `<h1>` `Boletín de Seguridad`, un `<h2>` `Actualizaciones` seguido de `<p>Parche aplicado en servidores.</p>`, y un `<h3>` `Detalles técnicos` seguido de `<p>Sin reinicios requeridos.</p>`.
   - **initialCode**:
```html
<h1>Boletín de Seguridad</h1>
<!-- Añade h2, p, h3 y p aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: h1="Boletín de Seguridad" | h2="Actualizaciones" | p[0]="Parche aplicado en servidores." | h3="Detalles técnicos" | p[1]="Sin reinicios requeridos."
```
   - **Validación**: `mustContain`: `["<h1>Boletín de Seguridad</h1>", "<h2>Actualizaciones</h2>", "<h3>Detalles técnicos</h3>"]` | `mustNotContain`: `["<h4>"]` | `hiddenValidation`: verifica orden secuencial `h1 -> h2 -> p -> h3 -> p`.
   - **hint**: Sigue el orden `<h1>`, `<h2>`, `<p>`, `<h3>`, `<p>` sin saltar ningún nivel numérico.

2. **`html-u1-l2-ex2` — Énfasis e importancia en aviso**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Distinguir `<strong>` (urgencia/importancia) de `<em>` (énfasis de entonación) dentro de `<p>`.
   - **Enunciado**: Redacta un único párrafo `<p>` que contenga el texto `Atención:` dentro de `<strong>`, seguido de ` confirma ` y la palabra `ahora` dentro de `<em>`, terminando con ` tu horario de entrega.`.
   - **initialCode**:
```html
<p><!-- Completa el texto con strong y em --></p>
```
   - **expectedOutput**:
```text
DOM verificado: p=1 | p > strong="Atención:" | p > em="ahora" | texto="Atención: confirma ahora tu horario de entrega."
```
   - **Validación**: `mustContain`: `["<strong>Atención:</strong>", "<em>ahora</em>"]` | `mustNotContain`: `["<b>", "<i>"]` | `hiddenValidation`: confirma que el texto completo normalizado del párrafo coincida exactamente.
   - **hint**: Escribe `<p><strong>Atención:</strong> confirma <em>ahora</em> tu horario de entrega.</p>`.

3. **`html-u1-l2-ex3` — Corregir saltos de nivel y `<br>` abusivos**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Refactorizar encabezados rotos (`h1` → `h4`) y reemplazar dobles `<br>` por párrafos reales.
   - **Enunciado**: Corrige este fragmento: convierte el `<h4>` en `<h2>` para respetar la jerarquía tras `<h1>`, reemplaza el `<br><br>` por dos etiquetas `<p>` separadas y añade un `<hr>` antes del `<h2>`.
   - **initialCode**:
```html
<h1>Notas de Versión</h1>
<p>Primera mejora de velocidad.<br><br>Corrección en el buscador.</p>
<h4>Compatibilidad</h4>
<p>Disponible en navegadores modernos.</p>
```
   - **expectedOutput**:
```text
DOM verificado: h1=1 | h2="Compatibilidad" | h4=0 | br=0 | hr=1 | p=3
```
   - **Validación**: `mustContain`: `["<h1>Notas de Versión</h1>", "<hr>", "<h2>Compatibilidad</h2>"]` | `mustNotContain`: `["<h4>", "<br>"]` | `hiddenValidation`: verifica tres `<p>` independientes y cero `<br>`.
   - **hint**: Separa las dos frases en `<p>Primera mejora de velocidad.</p>` y `<p>Corrección en el buscador.</p>`, pon `<hr>` debajo y cambia `<h4>` por `<h2>`.

4. **`html-u1-l2-ex4` — Ficha postal y cambio temático**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar jerarquía `h1`/`h2`, énfasis `<strong>`, separador `<hr>` y salto de línea legítimo `<br>` en una dirección postal.
   - **Enunciado**: Construye el cuerpo de una ficha con `<h1>` `Sede Central`, un párrafo `<p>` con `Horario: ` seguido de `<strong>09:00 a 18:00</strong>`, un `<hr>`, un `<h2>` `Dirección postal` y un `<p>` con `Calle Roble 12` seguido de `<br>` y `28001 Madrid`.
   - **initialCode**:
```html
<!-- Construye la ficha completa con h1, p, hr, h2 y p con br -->
```
   - **expectedOutput**:
```text
DOM verificado: h1="Sede Central" | p[0] > strong="09:00 a 18:00" | hr=1 | h2="Dirección postal" | p[1] con 1 br ("Calle Roble 12" / "28001 Madrid")
```
   - **Validación**: `mustContain`: `["<h1>Sede Central</h1>", "<strong>09:00 a 18:00</strong>", "<hr>", "<h2>Dirección postal</h2>", "<br>"]` | `mustNotContain`: `["<b>"]` | `hiddenValidation`: valida presencia de exactamente 1 `<hr>`, 1 `<br>` dentro del segundo `<p>` y jerarquía `h1 -> h2`.
   - **hint**: Usa `<br>` solo entre las dos líneas de la dirección dentro del segundo `<p>`.

---

#### Lección U1-L03: Enlaces, navegación relativa y anclas

- **Código**: `U1-L03`
- **Título**: Enlaces, navegación relativa y anclas
- **xpReward**: 110
- **Duración estimada**: 14 min
- **Prerequisito**: `U1-L02`

##### Objetivo pedagógico
Crear hipervínculos claros y seguros con `<a>` y `href`, distinguir entre rutas absolutas, relativas y fragmentos internos (`#id`), aplicar `rel="noopener noreferrer"` cuando se usa `target="_blank"` y redactar textos de enlace descriptivos.

##### Contexto práctico
Los enlaces conectan páginas, saltan a secciones largas y activan acciones como enviar un correo (`mailto:`). Sin embargo, textos genéricos como "Haz clic aquí" desorientan a usuarios de lectores de pantalla que listan los enlaces fuera de contexto, y abrir pestañas externas sin `rel="noopener noreferrer"` expone brechas históricas de seguridad y rendimiento.

##### Teoría detallada
El elemento **`<a>`** (ancla) convierte su contenido en un hipervínculo mediante el atributo **`href`** (*Hypertext Reference*). Existen cuatro patrones principales de `href`:
1. **Ruta absoluta**: incluye protocolo y dominio completos (`https://ejemplo.org/guia`).
2. **Ruta relativa**: apunta a un recurso dentro del mismo sitio (`productos.html`, `./docs/manual.html`, `../index.html`).
3. **Ancla interna (fragmento)**: empieza con `#` y apunta al atributo `id` de un elemento en la misma página (`<a href="#contacto">Ir a contacto</a>` hacia `<h2 id="contacto">`).
4. **Esquemas de acción**: `mailto:soporte@ejemplo.org` o `tel:+34910000000`.

Cuando un enlace externo abre una nueva pestaña con **`target="_blank"`**, debes incluir **`rel="noopener noreferrer"`**. Esto evita que la página de destino manipule `window.opener` y protege la privacidad de la URL de origen. Además, el **texto del enlace** debe describir su destino por sí solo (por ejemplo, `Leer guía de instalación` en lugar de `Aquí`).

##### Comparación / Errores comunes (`comparison`)
- **Texto vacío o ambiguo ("Haz clic aquí", "Ver más")**: impide saber adónde lleva el enlace cuando se navega por lista de vínculos.
- **Usar `target="_blank"` sin `rel="noopener noreferrer"`**: permite interferencia de proceso y fugas de origen en navegadores antiguos.
- **Olvidar el `#` en anclas internas**: `href="resumen"` busca un archivo llamado `resumen`, mientras que `href="#resumen"` salta al elemento con `id="resumen"`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Lectura de `href`**: el navegador clasifica el destino como URL absoluta, ruta relativa o identificador `#id`.
2. **Resolución de ruta**: si empieza por `#`, busca un nodo con ese `id` dentro del mismo DOM; si es relativa, la combina con la ruta base.
3. **Política de contexto**: ante `target="_blank"`, verifica `rel="noopener noreferrer"` para aislar el nuevo contexto de navegación.
4. **Etiqueta accesible**: calcula el nombre accesible del enlace a partir de su texto interno descriptivo.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u1-l3-example-1`) — Navegación relativa y ancla interna**
Combinación de enlaces relativos entre páginas del sitio y salto directo a una sección con `id`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Documentación de Producto</title>
</head>
<body>
  <p>
    <a href="./instalacion.html">Guía de instalación</a> |
    <a href="#preguntas">Ir a preguntas frecuentes</a>
  </p>
  <h2 id="preguntas">Preguntas frecuentes</h2>
  <p>Consulta los requisitos mínimos antes de comenzar.</p>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: a[0][href="./instalacion.html"]="Guía de instalación" | a[1][href="#preguntas"]="Ir a preguntas frecuentes" | h2#preguntas presente
```

**Ejemplo 2 (`html-u1-l3-example-2`) — Enlace externo seguro y correo electrónico**
Uso correcto de `target="_blank"` acompañado de `rel="noopener noreferrer"` y enlace `mailto:`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Recursos Externos</title>
</head>
<body>
  <p>
    Consulta la <a href="https://developer.mozilla.org/es/" target="_blank" rel="noopener noreferrer">documentación oficial de MDN</a>.
  </p>
  <p>
    ¿Necesitas ayuda? Escribe a <a href="mailto:ayuda@ejemplo.org">ayuda@ejemplo.org</a>.
  </p>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: a[0][target="_blank"][rel="noopener noreferrer"] | a[1][href="mailto:ayuda@ejemplo.org"]
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u1-l3-ex1` — Enlace relativo a catálogo**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Crear un enlace `<a>` con ruta relativa y texto descriptivo.
   - **Enunciado**: Crea un enlace que apunte a la ruta relativa `catalogo/libros.html` y muestre el texto `Explorar catálogo de libros`.
   - **initialCode**:
```html
<p><!-- Agrega el enlace relativo aquí --></p>
```
   - **expectedOutput**:
```text
DOM verificado: a[href="catalogo/libros.html"]="Explorar catálogo de libros"
```
   - **Validación**: `mustContain`: `["href=\"catalogo/libros.html\"", "Explorar catálogo de libros", "</a>"]` | `mustNotContain`: `["target=\"_blank\""]` | `hiddenValidation`: verifica que el enlace esté dentro de `<p>` y tenga `href` relativo exacto.
   - **hint**: Usa `<a href="catalogo/libros.html">Explorar catálogo de libros</a>`.

2. **`html-u1-l3-ex2` — Salto interno hacia sección con `id`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Conectar un enlace `#ancla` con un encabezado que posee el atributo `id` correspondiente.
   - **Enunciado**: Añade al párrafo inicial un enlace con `href="#tarifas"` y texto `Consultar tarifas actuales`, y coloca el atributo `id="tarifas"` en el `<h2>` correspondiente.
   - **initialCode**:
```html
<p><!-- Enlace ancla hacia #tarifas --></p>
<h2>Tarifas vigentes</h2>
<p>Plan mensual sin permanencia.</p>
```
   - **expectedOutput**:
```text
DOM verificado: a[href="#tarifas"]="Consultar tarifas actuales" | h2#tarifas="Tarifas vigentes"
```
   - **Validación**: `mustContain`: `["href=\"#tarifas\"", "Consultar tarifas actuales", "id=\"tarifas\""]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba que el `id` del `<h2>` coincida exactamente con el fragmento del `href` sin `#`.
   - **hint**: Recuerda usar `#tarifas` en `href` y `tarifas` (sin `#`) en `id`.

3. **`html-u1-l3-ex3` — Blindar enlace externo y corregir texto ambiguo**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Asegurar `target="_blank"` con `rel="noopener noreferrer"` y reemplazar textos no accesibles.
   - **Enunciado**: El enlace siguiente usa `target="_blank"` sin `rel` de seguridad y tiene el texto genérico `Haz clic aquí`. Agrega `rel="noopener noreferrer"` y cambia el texto del enlace a `Ver estándar HTML5 en W3C`.
   - **initialCode**:
```html
<p>Consulta el documento oficial: <a href="https://html.spec.whatwg.org/" target="_blank">Haz clic aquí</a>.</p>
```
   - **expectedOutput**:
```text
DOM verificado: a[href="https://html.spec.whatwg.org/"][target="_blank"][rel="noopener noreferrer"]="Ver estándar HTML5 en W3C"
```
   - **Validación**: `mustContain`: `["target=\"_blank\"", "rel=\"noopener noreferrer\"", "Ver estándar HTML5 en W3C"]` | `mustNotContain`: `["Haz clic aquí"]` | `hiddenValidation`: verifica que `rel` contenga tanto `noopener` como `noreferrer`.
   - **hint**: Añade `rel="noopener noreferrer"` dentro de la etiqueta de apertura `<a ...>` y reemplaza el texto interior.

4. **`html-u1-l3-ex4` — Barra de enlaces mixta con `mailto:` y regreso arriba**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar ancla de inicio (`#inicio`), correo (`mailto:`) y enlace externo seguro en una misma página.
   - **Enunciado**: Crea una página con `<h1 id="inicio">Centro de Ayuda</h1>`, un párrafo con un enlace de correo `<a href="mailto:soporte@ejemplo.org">Escribir a soporte</a>`, un enlace externo a `https://ejemplo.org/estado` en pestaña nueva segura con el texto `Estado del servicio`, y un párrafo final con `<a href="#inicio">Volver arriba</a>`.
   - **initialCode**:
```html
<h1 id="inicio">Centro de Ayuda</h1>
<!-- Completa los enlaces solicitados -->
```
   - **expectedOutput**:
```text
DOM verificado: h1#inicio | a[href="mailto:soporte@ejemplo.org"] | a[href="https://ejemplo.org/estado"][target="_blank"][rel="noopener noreferrer"] | a[href="#inicio"]="Volver arriba"
```
   - **Validación**: `mustContain`: `["id=\"inicio\"", "mailto:soporte@ejemplo.org", "https://ejemplo.org/estado", "rel=\"noopener noreferrer\"", "href=\"#inicio\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica los 3 enlaces y la coincidencia de `#inicio`.
   - **hint**: Usa dos `<p>` o separa los enlaces claramente; asegúrate de incluir `target="_blank"` y `rel="noopener noreferrer"` en el enlace a `https://ejemplo.org/estado`.

---

#### Lección U1-L04: Imágenes accesibles y figuras

- **Código**: `U1-L04`
- **Título**: Imágenes accesibles y figuras
- **xpReward**: 120
- **Duración estimada**: 14 min
- **Prerequisito**: `U1-L03`

##### Objetivo pedagógico
Insertar imágenes correctamente mediante `<img>`, redactar atributos `alt` significativos frente a imágenes decorativas (`alt=""`), declarar `width` y `height` intrínsecos para evitar saltos de diseño y asociar ilustraciones con su pie descriptivo usando `<figure>` y `<figcaption>`.

##### Contexto práctico
Una imagen sin atributo `alt` obliga a los lectores de pantalla a leer en voz alta la ruta del archivo (`img_4029_final.png`), y una imagen sin dimensiones declaradas provoca que el texto debajo "salte" bruscamente cuando termina de cargarse.

##### Teoría detallada
La etiqueta vacía **`<img>`** incrusta una imagen mediante **`src`** (ruta al recurso) y exige el atributo **`alt`** (texto alternativo). Existen dos casos claros para `alt`:
1. **Imagen informativa**: `alt` describe la información que aporta la imagen en ese contexto (por ejemplo, `alt="Gráfica de ventas crecientes entre enero y abril"`). No empieces con "Imagen de..." o "Foto de...", porque el lector de pantalla ya anuncia que es una imagen.
2. **Imagen puramente decorativa**: si el gráfico no aporta información nueva (un separador ornamental o un icono redundante junto al texto), escribe **`alt=""`** (cadena vacía explícita). Así las tecnologías de asistencia la omiten limpiamente; omitir por completo el atributo `alt` es un error de accesibilidad.

Siempre que conozcas sus dimensiones, incluye los atributos enteros **`width`** y **`height`** (sin `px`), de modo que el navegador reserve la relación de aspecto antes de descargar la imagen. Cuando la imagen forme parte del contenido editorial con un título o leyenda explicativa, envuélvela en **`<figure>`** acompañada de **`<figcaption>`**.

##### Comparación / Errores comunes (`comparison`)
- **Omitir `alt` en una imagen decorativa**: no es equivalente a `alt=""`; si falta el atributo, el lector de pantalla anuncia el archivo.
- **Repetir exactamente el `figcaption` dentro del `alt`**: hace que el usuario escuche dos veces el mismo texto; `alt` describe qué muestra la imagen y `figcaption` aporta contexto o título editorial.
- **Escribir `width="300px"`**: en HTML los atributos dimensionales de `<img>` llevan solo el número entero (`width="300"`).

##### Visualización interactiva (`ConceptVisualizer`)
1. **Reserva de espacio**: el navegador lee `width` y `height` y calcula la proporción antes de pintar píxeles.
2. **Evaluación de `alt`**: si `alt` tiene texto, expone el nodo como gráfico con nombre accesible; si `alt=""`, lo oculta del árbol de accesibilidad.
3. **Agrupación editorial**: `<figure>` crea un contenedor autónomo referenciable desde el texto principal.
4. **Leyenda asociada**: `<figcaption>` vincula semánticamente la nota explicativa con la imagen contenida en `<figure>`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u1-l4-example-1`) — Figura ilustrada con dimensiones y leyenda**
Imagen informativa dentro de `<figure>` con dimensiones explícitas y un `<figcaption>` complementario.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Arquitectura en Capas</title>
</head>
<body>
  <figure>
    <img src="assets/capas-red.svg" alt="Diagrama de tres capas: presentación, lógica y datos" width="640" height="360">
    <figcaption>Figura 1. Separación de responsabilidades en la arquitectura web.</figcaption>
  </figure>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: figure=1 | figure > img[width="640"][height="360"][alt!=""] | figure > figcaption="Figura 1. Separación de responsabilidades en la arquitectura web."
```

**Ejemplo 2 (`html-u1-l4-example-2`) — Imagen informativa vs imagen decorativa**
Contraste entre un logotipo descriptivo y un adorno visual silenciado con `alt=""`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Cabecera Editorial</title>
</head>
<body>
  <img src="assets/separador-onda.svg" alt="" width="400" height="24">
  <p>
    <img src="assets/escudo-biblioteca.png" alt="Biblioteca Municipal de Valencia" width="48" height="48">
    Catálogo abierto al público.
  </p>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: img[0][alt=""] (decorativa) | img[1][alt="Biblioteca Municipal de Valencia"] (informativa)
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u1-l4-ex1` — Imagen informativa con dimensiones**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `<img>` con `src`, `alt` descriptivo y atributos enteros `width` y `height`.
   - **Enunciado**: Inserta una imagen que apunte a `img/mapa-metro.png`, con texto alternativo `Plano esquemático de las cuatro líneas de metro`, ancho `800` y alto `500`.
   - **initialCode**:
```html
<!-- Agrega la etiqueta img aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: img[src="img/mapa-metro.png"][alt="Plano esquemático de las cuatro líneas de metro"][width="800"][height="500"]
```
   - **Validación**: `mustContain`: `["<img", "src=\"img/mapa-metro.png\"", "alt=\"Plano esquemático de las cuatro líneas de metro\"", "width=\"800\"", "height=\"500\""]` | `mustNotContain`: `["px"]` | `hiddenValidation`: verifica que `width` y `height` sean enteros sin unidades.
   - **hint**: Escribe `<img src="img/mapa-metro.png" alt="..." width="800" height="500">`.

2. **`html-u1-l4-ex2` — Silenciar gráfico ornamental**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aplicar `alt=""` en imágenes decorativas y mantener `alt` descriptivo en imágenes de contenido.
   - **Enunciado**: En el siguiente bloque, la primera imagen (`img/borde-floral.svg`) es puramente decorativa y la segunda (`img/telescopio.jpg`) muestra un telescopio refractor sobre trípode. Corrige ambos atributos `alt` según corresponda.
   - **initialCode**:
```html
<img src="img/borde-floral.svg" width="320" height="20">
<img src="img/telescopio.jpg" alt="Foto de img/telescopio.jpg" width="480" height="320">
```
   - **expectedOutput**:
```text
DOM verificado: img[0][alt=""] | img[1][alt="Telescopio refractor sobre trípode"]
```
   - **Validación**: `mustContain`: `["alt=\"\"", "Telescopio refractor sobre trípode"]` | `mustNotContain`: `["Foto de"]` | `hiddenValidation`: comprueba que la primera imagen tenga `alt=""` explícito y la segunda no empiece por "Foto de".
   - **hint**: Añade `alt=""` a la primera imagen y reemplaza el `alt` de la segunda por `Telescopio refractor sobre trípode`.

3. **`html-u1-l4-ex3` — Corregir figura y dimensiones con unidad inválida**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el anidamiento de `<figcaption>` (debe ir dentro de `<figure>`) y limpiar unidades `px` en atributos HTML.
   - **Enunciado**: Repara este bloque: coloca el `<figcaption>` dentro de `<figure>`, quita `px` de `width` y `height`, y añade un `alt` no vacío (`Esquema del ciclo del agua`).
   - **initialCode**:
```html
<figure>
  <img src="img/ciclo-agua.png" width="500px" height="300px">
</figure>
<figcaption>Proceso de evaporación y precipitación.</figcaption>
```
   - **expectedOutput**:
```text
DOM verificado: figure > img[width="500"][height="300"][alt="Esquema del ciclo del agua"] | figure > figcaption="Proceso de evaporación y precipitación."
```
   - **Validación**: `mustContain`: `["<figure>", "alt=\"Esquema del ciclo del agua\"", "width=\"500\"", "height=\"300\"", "<figcaption>"]` | `mustNotContain`: `["500px", "300px"]` | `hiddenValidation`: verifica que `<figcaption>` sea hijo directo de `<figure>`.
   - **hint**: Mueve `<figcaption>...</figcaption>` justo antes de `</figure>` y elimina `px` de los atributos numéricos.

4. **`html-u1-l4-ex4` — Galería breve de figuras complementarias**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar encabezado, párrafo introductorio y dos `<figure>` independientes con `alt` y `figcaption` no redundantes.
   - **Enunciado**: Crea una sección encabezada por `<h1>Laboratorio de Óptica</h1>`, un `<p>Comparativa de lentes convergentes y divergentes.</p>` y dos `<figure>`: la primera con `img/lente-convexa.svg` (`width="300"`, `height="180"`, `alt="Rayos de luz convergiendo en un punto focal"`) y leyenda `Lente biconvexa`; la segunda con `img/lente-concava.svg` (`width="300"`, `height="180"`, `alt="Rayos de luz separándose tras atravesar la lente"`) y leyenda `Lente bicóncava`.
   - **initialCode**:
```html
<h1>Laboratorio de Óptica</h1>
<p>Comparativa de lentes convergentes y divergentes.</p>
<!-- Añade las dos figuras aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: h1=1 | p=1 | figure=2 | cada figure contiene 1 img(width=300,height=180,alt!=figcaption) y 1 figcaption
```
   - **Validación**: `mustContain`: `["<figure>", "img/lente-convexa.svg", "img/lente-concava.svg", "<figcaption>Lente biconvexa</figcaption>", "<figcaption>Lente bicóncava</figcaption>"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma exactamente 2 `<figure>`, 2 `<img>` y 2 `<figcaption>`.
   - **hint**: Cada `<figure>` agrupa su propio `<img>` y su propio `<figcaption>` justo debajo.

---

#### Examen de la Unidad 1: Fundamentos de HTML5

- **Título**: Evaluación: Fundamentos de HTML5
- **Descripción**: Valida el dominio de la anatomía documental HTML5 (`<!DOCTYPE html>`, `lang`, `head`, `body`), jerarquía de encabezados, énfasis semántico, enlaces seguros e imágenes accesibles con `<figure>`.
- **passingScore**: 70
- **xpReward**: 200
- **Prerequisito**: `U1-L04`

##### Parte 1 — Teoría (6 preguntas)

1. **`html-u1-q1`** *(Tema: Declaración DOCTYPE y modo estándar)*
   - **Enunciado**: ¿Qué función cumple `<!DOCTYPE html>` en la primera línea de un archivo HTML5?
   - **Opciones**:
     - `A`: Define el idioma principal del texto para los lectores de pantalla.
     - `B`: Activa el modo estándar HTML5 en el navegador y evita el *quirks mode*.
     - `C`: Importa automáticamente hojas de estilo CSS por defecto desde la red.
     - `D`: Declara la codificación de caracteres `UTF-8` del documento.
   - **Respuesta correcta**: `B`
   - **Explicación**: `<!DOCTYPE html>` instruye al navegador para interpretar el documento conforme al estándar HTML5 en lugar de usar reglas heredadas de compatibilidad (*quirks mode*).

2. **`html-u1-q2`** *(Tema: Metadatos en `<head>`)*
   - **Enunciado**: ¿Cuál de estas etiquetas pertenece correctamente dentro de `<head>` y NO muestra contenido dentro del área principal de lectura?
   - **Opciones**:
     - `A`: `<h1>Título principal</h1>`
     - `B`: `<p>Resumen introductorio</p>`
     - `C`: `<title>Documentación Oficial</title>`
     - `D`: `<figcaption>Pie de ilustración</figcaption>`
   - **Respuesta correcta**: `C`
   - **Explicación**: `<title>` define el título de la pestaña y los marcadores del navegador y debe residir en `<head>`; los encabezados, párrafos y leyendas visibles van en `<body>`.

3. **`html-u1-q3`** *(Tema: Jerarquía de encabezados)*
   - **Enunciado**: Si el título principal de una página es `<h1>Guía de Viaje</h1>` y su primera subsección es `<h2>Transporte</h2>`, ¿qué nivel debe usarse para un subtema directo dentro de `Transporte`?
   - **Opciones**:
     - `A`: `<h3>`
     - `B`: `<h4>`
     - `C`: `<h5>`
     - `D`: Otro `<h1>`
   - **Respuesta correcta**: `A`
   - **Explicación**: La jerarquía accesible avanza de uno en uno (`h1` → `h2` → `h3`) sin saltar niveles para mantener navegable el esquema del documento.

4. **`html-u1-q4`** *(Tema: Énfasis semántico)*
   - **Enunciado**: ¿Cuál es la diferencia semántica entre `<strong>` y `<em>` en HTML5?
   - **Opciones**:
     - `A`: `<strong>` solo funciona dentro de `<h1>`, mientras que `<em>` solo funciona en `<p>`.
     - `B`: `<em>` equivale a un salto de línea y `<strong>` a una línea horizontal.
     - `C`: No existe diferencia semántica; ambos son alias de `<span>`.
     - `D`: `<strong>` indica importancia o urgencia fuerte, mientras que `<em>` marca énfasis de entonación que matiza el sentido de la frase.
   - **Respuesta correcta**: `D`
   - **Explicación**: `<strong>` comunica relevancia grave o urgencia y `<em>` resalta un término dentro de la lectura; ambos aportan significado más allá del estilo visual.

5. **`html-u1-q5`** *(Tema: Seguridad en enlaces externos)*
   - **Enunciado**: Al usar `<a href="https://externo.org" target="_blank">`, ¿qué atributo debes añadir por seguridad y privacidad?
   - **Opciones**:
     - `A`: `alt="ventana nueva"`
     - `B`: `rel="noopener noreferrer"`
     - `C`: `charset="UTF-8"`
     - `D`: `lang="es"`
   - **Respuesta correcta**: `B`
   - **Explicación**: `rel="noopener noreferrer"` bloquea el acceso a `window.opener` y evita enviar la cabecera `Referer` hacia el sitio externo.

6. **`html-u1-q6`** *(Tema: Imágenes decorativas)*
   - **Enunciado**: ¿Cómo debes configurar una etiqueta `<img>` puramente decorativa que no aporta información nueva al lector?
   - **Opciones**:
     - `A`: Omitir por completo el atributo `alt`.
     - `B`: Escribir `alt="imagen decorativa"`.
     - `C`: Escribir `alt=""` (cadena vacía explícita).
     - `D`: Poner la ruta del archivo dentro de `alt`.
   - **Respuesta correcta**: `C`
   - **Explicación**: `alt=""` indica explícitamente a los lectores de pantalla que omitan la imagen; omitir el atributo `alt` hace que anuncien el nombre del archivo.

##### Parte 2 — Práctica (3 retos integradores)

1. **`html-u1-p1` — Documento editorial completo**
   - **Enunciado**: Construye un documento HTML5 completo en español (`lang="es"`) con `UTF-8`, `viewport`, título `Crónica Urbana`, un `<h1>` `Crónica Urbana`, un `<h2>` `Introducción` y un párrafo `<p>` con el texto `Lectura matinal sobre movilidad.` donde la palabra `movilidad` vaya dentro de `<em>`.
   - **initialCode**:
```html
<!-- Escribe el documento HTML5 completo aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: doctype=html | html[lang="es"] | head(charset+viewport+title="Crónica Urbana") | body > h1="Crónica Urbana" | h2="Introducción" | p > em="movilidad"
```
   - **Validación**: `mustContain`: `["<!DOCTYPE html>", "lang=\"es\"", "charset=\"UTF-8\"", "name=\"viewport\"", "<title>Crónica Urbana</title>", "<h1>Crónica Urbana</h1>", "<h2>Introducción</h2>", "<em>movilidad</em>"]` | `mustNotContain`: `["<i>"]` | `hiddenValidation`: verifica orden y jerarquía `h1 -> h2 -> p`.
   - **hint**: Reúne la estructura base de `U1-L01` y los encabezados/énfasis de `U1-L02`.

2. **`html-u1-p2` — Índice navegable con ancla y recurso externo seguro**
   - **Enunciado**: Añade un párrafo inicial con dos enlaces: un ancla `<a href="#resumen">Saltar al resumen</a>` y un enlace externo a `https://ejemplo.org/datos` que abra en pestaña nueva de forma segura (`target="_blank"` y `rel="noopener noreferrer"`) con texto `Fuente abierta de datos`. Debajo, agrega `<h2 id="resumen">Resumen anual</h2>` y `<p>Informe disponible para consulta.</p>`.
   - **initialCode**:
```html
<!-- Agrega la navegación y la sección #resumen -->
```
   - **expectedOutput**:
```text
DOM verificado: a[href="#resumen"]="Saltar al resumen" | a[href="https://ejemplo.org/datos"][target="_blank"][rel="noopener noreferrer"]="Fuente abierta de datos" | h2#resumen="Resumen anual"
```
   - **Validación**: `mustContain`: `["href=\"#resumen\"", "https://ejemplo.org/datos", "target=\"_blank\"", "rel=\"noopener noreferrer\"", "id=\"resumen\""]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma que el ancla apunte a `h2#resumen` y el enlace externo sea seguro.
   - **hint**: Verifica que `id="resumen"` esté en `<h2>` y que `rel="noopener noreferrer"` esté junto a `target="_blank"`.

3. **`html-u1-p3` — Ilustración científica accesible**
   - **Enunciado**: Crea un `<figure>` que contenga una imagen `src="img/prisma.svg"` con `alt="Haz de luz blanca descomponiéndose en siete colores"`, `width="420"` y `height="240"`, acompañada de `<figcaption>Dispersión cromática en un prisma de vidrio.</figcaption>`, más una línea separadora `<hr>` debajo de la figura.
   - **initialCode**:
```html
<!-- Construye la figura accesible y el separador temático -->
```
   - **expectedOutput**:
```text
DOM verificado: figure > img[src="img/prisma.svg"][width="420"][height="240"][alt!=""] | figure > figcaption | hr=1 debajo de figure
```
   - **Validación**: `mustContain`: `["<figure>", "src=\"img/prisma.svg\"", "alt=\"Haz de luz blanca descomponiéndose en siete colores\"", "width=\"420\"", "height=\"240\"", "<figcaption>Dispersión cromática en un prisma de vidrio.</figcaption>", "<hr>"]` | `mustNotContain`: `["px"]` | `hiddenValidation`: verifica que `<hr>` esté fuera de `<figure>` y `<figcaption>` dentro.
   - **hint**: Cierra `</figure>` antes de colocar `<hr>`.

---

### Unidad 2: Estructura semántica y listas (`estructura-y-listas`)

#### Lección U2-L01: Listas ordenadas, desordenadas y de descripción

- **Código**: `U2-L01`
- **Título**: Listas ordenadas, desordenadas y de descripción
- **xpReward**: 120
- **Duración estimada**: 14 min
- **Prerequisito**: `U1-L04` (+ Examen U1)

##### Objetivo pedagógico
Representar colecciones de elementos con el tipo de lista adecuado (`<ul>` cuando el orden no altera el significado, `<ol>` cuando la secuencia importa y `<dl>` para pares término-descripción) y construir listas anidadas válidas según HTML5.

##### Contexto práctico
Desde los enlaces de una barra de navegación hasta los pasos de una receta o un glosario de términos técnicos, las listas comunican cuántos elementos hay en un grupo y si siguen un orden obligatorio, permitiendo a los lectores de pantalla anunciar "lista de 4 elementos" al entrar en ellas.

##### Teoría detallada
HTML5 proporciona tres estructuras semánticas de lista:
1. **Lista desordenada (`<ul>`)**: agrupa elementos donde el orden de aparición es intercambiable (ingredientes, características, menús). Sus hijos directos deben ser únicamente elementos **`<li>`** (*list item*).
2. **Lista ordenada (`<ol>`)**: indica una secuencia estricta o ranking (pasos de instalación, podio, instrucciones). Admite atributos útiles como `start="5"` (número inicial) o `reversed` (cuenta regresiva). Sus hijos directos también deben ser **`<li>`**.
3. **Lista de descripción (`<dl>`)**: asocia términos (**`<dt>`**) con una o varias descripciones o definiciones (**`<dd>`**). Es ideal para glosarios, fichas de metadatos (clave/valor) y preguntas frecuentes compactas.

Cuando necesitas una **lista anidada** (sublista), la regla de oro de HTML5 es colocar el `<ul>` o `<ol>` hijo **dentro de un `<li>` padre**, nunca directamente entre dos `<li>` como hermano suelto.

##### Comparación / Errores comunes (`comparison`)
- **Anidar `<ul>` directamente dentro de `<ul>` sin `<li>` envolvente**: produce HTML inválido; la sublista debe ser hija del `<li>` al que pertenece.
- **Simular viñetas con `<p>• Elemento</p>`**: pierde el conteo automático y la navegación por listas de las tecnologías de asistencia.
- **Usar `<dl>` solo para sangrar texto**: `<dl>` exige pares semánticos `<dt>` y `<dd>`; si solo quieres margen visual, usa CSS.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Selección semántica**: `<ul>` para conjuntos sin orden, `<ol>` para secuencias numeradas y `<dl>` para pares término-valor.
2. **Validación de hijos directos**: el parser verifica que `<ul>`/`<ol>` contengan solo `<li>` y `<dl>` contenga `<dt>`/`<dd>`.
3. **Anidamiento válido**: una sublista entra dentro de un `<li>` existente, creando un segundo nivel en el árbol de accesibilidad.
4. **Lectura asistida**: el navegador expone el total de ítems del nivel actual y la profundidad de cada subnivel.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u2-l1-example-1`) — Lista ordenada anidada con sublista desordenada**
Pasos numerados de despliegue donde el paso 2 incluye dos verificaciones previas en una sublista válida.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Protocolo de Despliegue</title>
</head>
<body>
  <h1>Lista de verificación</h1>
  <ol>
    <li>Respaldar la base de datos.</li>
    <li>Ejecutar comprobaciones previas:
      <ul>
        <li>Validar enlaces rotos</li>
        <li>Revisar credenciales de acceso</li>
      </ul>
    </li>
    <li>Publicar versión estable.</li>
  </ol>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: ol > li(3) | ol > li[1] > ul > li(2) (anidamiento válido sin hijos huérfanos)
```

**Ejemplo 2 (`html-u2-l1-example-2`) — Lista de descripción para especificaciones técnicas**
Uso de `<dl>`, `<dt>` y `<dd>` para presentar una ficha técnica de servidor sin recurrir a tablas innecesarias.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ficha de Servidor</title>
</head>
<body>
  <h1>Especificaciones</h1>
  <dl>
    <dt>Protocolo</dt>
    <dd>HTTP/2 sobre TLS 1.3</dd>
    <dt>Puerto</dt>
    <dd>443</dd>
  </dl>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: dl=1 | dt=2 ("Protocolo", "Puerto") | dd=2 ("HTTP/2 sobre TLS 1.3", "443")
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u2-l1-ex1` — Lista desordenada de herramientas**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Construir una lista `<ul>` válida con tres elementos `<li>`.
   - **Enunciado**: Crea una lista desordenada `<ul>` con los tres elementos siguientes: `Editor de código`, `Navegador moderno` y `Lector de pantalla`.
   - **initialCode**:
```html
<h2>Herramientas recomendadas</h2>
<!-- Crea la lista desordenada aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: ul=1 | ul > li=3 ("Editor de código", "Navegador moderno", "Lector de pantalla")
```
   - **Validación**: `mustContain`: `["<ul>", "<li>Editor de código</li>", "<li>Navegador moderno</li>", "<li>Lector de pantalla</li>", "</ul>"]` | `mustNotContain`: `["<ol>"]` | `hiddenValidation`: verifica que los 3 `<li>` sean hijos directos de `<ul>`.
   - **hint**: Envuelve los tres `<li>...</li>` dentro de `<ul>...</ul>`.

2. **`html-u2-l1-ex2` — Pasos ordenados con inicio personalizado**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aplicar `<ol start="...">` para continuar una secuencia numerada desde un paso específico.
   - **Enunciado**: Crea una lista ordenada `<ol>` que comience en el número `4` (`start="4"`) y contenga dos pasos: `Verificar contraste` y `Publicar página`.
   - **initialCode**:
```html
<h2>Fase final</h2>
<!-- Agrega aquí la lista ordenada iniciando en 4 -->
```
   - **expectedOutput**:
```text
DOM verificado: ol[start="4"] | ol > li=2 ("Verificar contraste", "Publicar página")
```
   - **Validación**: `mustContain`: `["<ol start=\"4\">", "<li>Verificar contraste</li>", "<li>Publicar página</li>"]` | `mustNotContain`: `[]` | `hiddenValidation`: valida el atributo `start="4"` y exactamente 2 `<li>`.
   - **hint**: Usa `<ol start="4">` y añade dos `<li>` dentro.

3. **`html-u2-l1-ex3` — Corregir sublista mal anidada**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Reparar una lista anidada inválida moviendo la sublista dentro del `<li>` correspondiente.
   - **Enunciado**: El siguiente fragmento colocó un `<ul>` como hijo directo de `<ol>`, lo cual es inválido en HTML5. Muévelo dentro del primer `<li>` (`Preparar entorno`) para que el árbol DOM sea válido.
   - **initialCode**:
```html
<ol>
  <li>Preparar entorno</li>
  <ul>
    <li>Instalar dependencias</li>
    <li>Crear archivo base</li>
  </ul>
  <li>Ejecutar pruebas</li>
</ol>
```
   - **expectedOutput**:
```text
DOM verificado: ol > li=2 | ol > li[0] > ul > li=2 | 0 ul hijos directos de ol
```
   - **Validación**: `mustContain`: `["<ol>", "<li>Preparar entorno", "<ul>", "</ul>", "</li>", "<li>Ejecutar pruebas</li>"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba que todos los hijos directos de `<ol>` sean `<li>` y `<ul>` viva dentro de `ol > li:first-child`.
   - **hint**: Quita `</li>` de la línea `<li>Preparar entorno</li>` y colócalo justo después de `</ul>`.

4. **`html-u2-l1-ex4` — Glosario con lista de descripción**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Estructurar pares término-definición mediante `<dl>`, `<dt>` y `<dd>` combinados con un encabezado.
   - **Enunciado**: Crea un `<h2>Glosario Web</h2>` seguido de una lista de descripción `<dl>` con dos entradas: término `DOM` con definición `Representación en árbol del documento HTML.`, y término `URL` con definición `Dirección única de un recurso en la web.`.
   - **initialCode**:
```html
<h2>Glosario Web</h2>
<!-- Construye la lista de descripción dl aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: h2="Glosario Web" | dl=1 | dt=2 ("DOM", "URL") | dd=2
```
   - **Validación**: `mustContain`: `["<dl>", "<dt>DOM</dt>", "<dd>Representación en árbol del documento HTML.</dd>", "<dt>URL</dt>", "<dd>Dirección única de un recurso en la web.</dd>", "</dl>"]` | `mustNotContain`: `["<ul>", "<ol>"]` | `hiddenValidation`: verifica orden `dt -> dd -> dt -> dd` dentro de `<dl>`.
   - **hint**: Dentro de `<dl>`, coloca cada `<dt>` seguido inmediatamente de su `<dd>`.

---

#### Lección U2-L02: Regiones semánticas de página

- **Código**: `U2-L02`
- **Título**: Regiones semánticas de página
- **xpReward**: 140
- **Duración estimada**: 15 min
- **Prerequisito**: `U2-L01`

##### Objetivo pedagógico
Sustituir contenedores genéricos (`<div>`) por regiones semánticas HTML5 (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>` y `<footer>`) comprendiendo el alcance y las restricciones de cada región.

##### Contexto práctico
Un navegador o lector de pantalla no puede distinguir un `<div class="cabecera">` de un `<div class="pie">`. Las etiquetas semánticas crean puntos de referencia automáticos (*landmarks*) que permiten saltar directo al contenido principal o a la navegación sin recorrer docenas de elementos.

##### Teoría detallada
HTML5 define elementos de sección y hito para organizar la arquitectura de una página:
- **`<header>`**: cabecera introductoria de la página (logotipo, título de sitio) o de un `<article>`/`<section>`.
- **`<nav>`**: bloque de **enlaces de navegación principal o secundaria** (no todo enlace suelto necesita `<nav>`, resérvalo para grupos de navegación importantes).
- **`<main>`**: contiene el **contenido central y único** de esa página (excluye barras repetidas, logos globales y pies). Solo debe haber **un `<main>` visible** por documento, y nunca dentro de `<article>`, `<aside>`, `<footer>`, `<header>` o `<nav>`.
- **`<section>`**: agrupación temática de contenido que normalmente lleva su propio encabezado (`<h2>`, `<h3>`). No es un reemplazo de `<div>` para diseño puro.
- **`<article>`**: unidad **autocontenida y redistribuible** de forma independiente (una noticia, una entrada de blog, una tarjeta de comentario o ficha completa).
- **`<aside>`**: contenido **tangencial o complementario** al principal (barra lateral de enlaces relacionados, glosario lateral, nota de contexto).
- **`<footer>`**: pie de página o de sección (datos de autoría, enlaces legales, fecha de actualización).

##### Comparación / Errores comunes (`comparison`)
- **Usar múltiples `<main>` visibles en la misma página**: confunde la tecla de salto directo al contenido principal.
- **Envolver `<main>` dentro de `<section>` o `<article>`**: `<main>` es la región primaria superior de contenido, no un subbloque de un artículo.
- **Usar `<section>` sin encabezado solo para aplicar un color de fondo**: para simples envoltorios visuales sin significado semántico, `<div>` sigue siendo la etiqueta correcta.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Cabecera y navegación (`<header>` + `<nav>`)**: anuncian la identidad del sitio y el menú principal en el mapa de regiones.
2. **Contenido único (`<main>`)**: concentra la lectura central con `<article>` o `<section>` encabezadas.
3. **Contenido relacionado (`<aside>`)**: marca información secundaria sin mezclarla con el hilo principal.
4. **Cierre documental (`<footer>`)**: agrupa avisos editoriales y enlaces de cierre al final del flujo.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u2-l2-example-1`) — Arquitectura completa de artículo editorial**
Página de revista digital usando `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>` y `<footer>`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Revista de Ingeniería</title>
</head>
<body>
  <header>
    <p>Revista de Ingeniería</p>
    <nav aria-label="Navegación principal">
      <ul>
        <li><a href="/">Inicio</a></li>
        <li><a href="/archivo.html">Archivo</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <article>
      <h1>Diseño de sistemas resilientes</h1>
      <p>La redundancia controlada reduce interrupciones críticas.</p>
    </article>
    <aside>
      <h2>Lecturas relacionadas</h2>
      <p>Consulta la guía de monitoreo continuo.</p>
    </aside>
  </main>
  <footer>
    <p>Edición abierta 2026.</p>
  </footer>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: header=1 | nav=1 | main=1 | main > article=1 | main > aside=1 | footer=1
```

**Ejemplo 2 (`html-u2-l2-example-2`) — Secciones temáticas dentro de `<main>`**
División clara de una página informativa mediante `<section>` con encabezados propios.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Programa del Encuentro</title>
</head>
<body>
  <main>
    <h1>Encuentro de Accesibilidad</h1>
    <section>
      <h2>Charlas de mañana</h2>
      <p>Semántica HTML y navegación por teclado.</p>
    </section>
    <section>
      <h2>Talleres de tarde</h2>
      <p>Auditoría práctica de formularios.</p>
    </section>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: main=1 | main > h1="Encuentro de Accesibilidad" | main > section=2 (ambas con h2 y p)
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u2-l2-ex1` — Migrar `<div>` a cabecera y navegación**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Reemplazar contenedores genéricos de cabecera y menú por `<header>` y `<nav>`.
   - **Enunciado**: Transforma este bloque reemplazando el `<div id="cabecera">` por `<header>` y el `<div id="menu">` por `<nav>`. Conserva intactos el párrafo y la lista de enlaces.
   - **initialCode**:
```html
<div id="cabecera">
  <p>Biblioteca Digital</p>
  <div id="menu">
    <ul>
      <li><a href="catalogo.html">Catálogo</a></li>
      <li><a href="ayuda.html">Ayuda</a></li>
    </ul>
  </div>
</div>
```
   - **expectedOutput**:
```text
DOM verificado: header=1 | header > nav=1 | nav > ul > li=2 | div=0
```
   - **Validación**: `mustContain`: `["<header>", "<nav>", "</nav>", "</header>"]` | `mustNotContain`: `["<div"]` | `hiddenValidation`: verifica que `<nav>` esté dentro de `<header>` y no queden `<div>`.
   - **hint**: Cambia ambas etiquetas de apertura y cierre `<div>` por `<header>` y `<nav>` respectivamente.

2. **`html-u2-l2-ex2` — Contenido principal y barra complementaria**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Delimitar el contenido único con `<main>` y una entrada independiente con `<article>` junto a `<aside>`.
   - **Enunciado**: Envuelve el artículo y la nota lateral dentro de `<main>`. El contenido principal de la noticia debe ir en `<article>` y la nota lateral en `<aside>`.
   - **initialCode**:
```html
<!-- Envuelve con main, article y aside -->
<h1>Apertura del observatorio</h1>
<p>El recinto abrirá sus puertas este viernes.</p>
<h2>Horario de visitas</h2>
<p>De 18:00 a 22:00 con entrada libre.</p>
```
   - **expectedOutput**:
```text
DOM verificado: main=1 | main > article > h1="Apertura del observatorio" | main > aside > h2="Horario de visitas"
```
   - **Validación**: `mustContain`: `["<main>", "<article>", "</article>", "<aside>", "</aside>", "</main>"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba que exista un único `<main>` que contenga a `<article>` y `<aside>`.
   - **hint**: Coloca `<h1>` y su `<p>` dentro de `<article>`, y `<h2>` con su `<p>` dentro de `<aside>`, ambos dentro de `<main>`.

3. **`html-u2-l2-ex3` — Corregir `<main>` anidado ilegalmente**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Identificar errores de jerarquía entre `<main>`, `<header>`, `<article>` y `<footer>`.
   - **Enunciado**: Este documento metió `<main>` dentro de `<article>` y dejó `<footer>` dentro de `<main>`. Corrige la estructura para que `<header>`, `<main>` y `<footer>` sean hermanos directos, y `<article>` viva dentro de `<main>`.
   - **initialCode**:
```html
<header><p>Diario Local</p></header>
<article>
  <main>
    <h1>Ruta ciclista ampliada</h1>
    <p>Se suman doce kilómetros de carril protegido.</p>
    <footer><p>Publicado hoy.</p></footer>
  </main>
</article>
```
   - **expectedOutput**:
```text
DOM verificado: header=1 | main=1 (hermano de header y footer) | main > article > h1="Ruta ciclista ampliada" | footer=1 fuera de main
```
   - **Validación**: `mustContain`: `["<header>", "<main>", "<article>", "</article>", "</main>", "<footer>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `<main>` no sea descendiente de `<article>` y `<footer>` no sea descendiente de `<main>`.
   - **hint**: Saca `<main>` hacia afuera para que envuelva a `<article>`, y mueve `<footer>` después de `</main>`.

4. **`html-u2-l2-ex4` — Maqueta semántica completa de página de curso**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `<header>`, `<nav>`, `<main>`, `<section>` (x2), `<aside>` y `<footer>` en un diseño coherente.
   - **Enunciado**: Construye la estructura semántica de una página de taller: `<header>` con `<p>Aula Abierta</p>` y `<nav><ul><li><a href="#temario">Temario</a></li></ul></nav>`; `<main>` con `<h1>Taller de Tipografía</h1>`, dos `<section>` (`<section id="temario"><h2>Módulos</h2><p>Jerarquía y legibilidad.</p></section>` y `<section><h2>Inscripción</h2><p>Cupo de 20 plazas.</p></section>`) y un `<aside><h2>Requisitos</h2><p>No requiere experiencia previa.</p></aside>`; finalmente un `<footer><p>Contacto: aula@ejemplo.org</p></footer>`.
   - **initialCode**:
```html
<!-- Construye la estructura semántica completa aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: header=1 | nav=1 | main=1 | main > section=2 | section#temario presente | main > aside=1 | footer=1
```
   - **Validación**: `mustContain`: `["<header>", "<nav>", "<main>", "<section id=\"temario\">", "<aside>", "<footer>"]` | `mustNotContain`: `["<div"]` | `hiddenValidation`: verifica presencia y relación correcta de las 7 regiones semánticas sin `<div>`.
   - **hint**: Mantén `<header>`, `<main>` y `<footer>` al mismo nivel dentro del documento, con `<section>` y `<aside>` dentro de `<main>`.

---

#### Lección U2-L03: Citas, código, fechas y abreviaturas

- **Código**: `U2-L03`
- **Título**: Citas, código, fechas y abreviaturas
- **xpReward**: 140
- **Duración estimada**: 14 min
- **Prerequisito**: `U2-L02`

##### Objetivo pedagógico
Aplicar elementos de semántica textual especializada para citas extensas o en línea (`<blockquote>`, `<q>`, `<cite>`), fragmentos de código (`<code>`, `<pre>`), fechas legibles por máquina (`<time datetime="...">`), resaltados de contexto (`<mark>`) y abreviaturas expandidas (`<abbr title="...">`).

##### Contexto práctico
La documentación técnica, los artículos periodísticos y las bitácoras de producto mezclan fechas, siglas, citas bibliográficas y comandos de terminal. Marcarlos con las etiquetas exactas permite que buscadores interpreten fechas ISO reales, que el código conserve su indentación y que cualquier usuario descubra el significado de una sigla.

##### Teoría detallada
HTML5 aporta etiquetas precisas para enriquecer texto especializado:
- **Citas**: **`<blockquote>`** representa una cita extensa en bloque (opcionalmente con atributo `cite="https://..."` para la URL fuente), **`<q>`** representa una cita breve en línea (el navegador añade comillas automáticamente) y **`<cite>`** identifica el **título de una obra** (libro, artículo, estándar), no el nombre de una persona.
- **Código**: **`<code>`** marca código fuente en línea o dentro de **`<pre>`** (que preserva espacios y saltos de línea literales para bloques multilínea de código).
- **Fechas y horas**: **`<time datetime="YYYY-MM-DD">`** muestra un texto amigable para humanos (`15 de mayo de 2026`) mientras entrega un formato ISO-8601 exacto en `datetime` (`2026-05-15`) para procesadores.
- **Resaltado y siglas**: **`<mark>`** destaca texto relevante en el contexto actual (por ejemplo, términos coincidentes en una búsqueda), y **`<abbr title="HyperText Markup Language">HTML</abbr>`** asocia la expansión completa a una abreviatura.

##### Comparación / Errores comunes (`comparison`)
- **Colocar el nombre del autor dentro de `<cite>`**: la especificación HTML5 reserva `<cite>` para el título de la obra citada (ej. `<cite>Especificación HTML</cite>`), no para la persona autora.
- **Usar `<pre>` sin `<code>` para código fuente**: `<pre>` solo conserva espacios; combinar `<pre><code>...</code></pre>` declara que el contenido es código preformateado.
- **Escribir fechas ambiguas sin `datetime`**: sin `datetime="2026-10-03"`, `03/10/2026` puede interpretarse como 3 de octubre o 10 de marzo según la región.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Bloque citado (`<blockquote>` + `<cite>`)**: separa la cita textual y referencia el título de la obra fuente.
2. **Preformateo técnico (`<pre><code>`)**: preserva espacios en blanco y saltos de línea sin colapsarlos.
3. **Normalización temporal (`<time datetime>`)**: expone texto humano en pantalla y cadena ISO-8601 en el atributo DOM.
4. **Expansión y foco (`<abbr>` + `<mark>`)**: adjunta la definición completa en `title` y resalta coincidencias activas.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u2-l3-example-1`) — Cita editorial y fecha normalizada**
Artículo que cita una obra técnica con `<blockquote>` y `<cite>`, y registra la fecha de publicación con `<time>`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Nota Bibliográfica</title>
</head>
<body>
  <article>
    <h1>Principios de diseño universal</h1>
    <p>Publicado el <time datetime="2026-04-12">12 de abril de 2026</time>.</p>
    <blockquote cite="https://www.w3.org/WAI/">
      <p>La web debe funcionar para todas las personas, sin importar su hardware o capacidad.</p>
    </blockquote>
    <p>Fuente: <cite>Guía de Accesibilidad Web</cite>.</p>
  </article>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: time[datetime="2026-04-12"]="12 de abril de 2026" | blockquote[cite="https://www.w3.org/WAI/"] | cite="Guía de Accesibilidad Web"
```

**Ejemplo 2 (`html-u2-l3-example-2`) — Bloque de código, sigla y término resaltado**
Combinación de `<pre><code>`, `<abbr>` y `<mark>` en una guía de referencia rápida.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Referencia CLI</title>
</head>
<body>
  <p>El formato <abbr title="JavaScript Object Notation">JSON</abbr> facilita el <mark>intercambio</mark> de datos.</p>
  <pre><code>{
  "estado": "activo",
  "puerto": 8080
}</code></pre>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: abbr[title="JavaScript Object Notation"]="JSON" | mark="intercambio" | pre > code multilínea preservado
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u2-l3-ex1` — Fecha legible para humanos y máquinas**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar `<time datetime="...">` con formato ISO-8601 correcto.
   - **Enunciado**: Completa el párrafo rodeando `24 de noviembre de 2026` con una etiqueta `<time>` cuyo atributo `datetime` sea `2026-11-24`.
   - **initialCode**:
```html
<p>Fecha límite de entrega: 24 de noviembre de 2026.</p>
```
   - **expectedOutput**:
```text
DOM verificado: p > time[datetime="2026-11-24"]="24 de noviembre de 2026"
```
   - **Validación**: `mustContain`: `["<time datetime=\"2026-11-24\">24 de noviembre de 2026</time>"]` | `mustNotContain`: `[]` | `hiddenValidation`: valida atributo ISO `2026-11-24` exacto en `<time>`.
   - **hint**: Envuelve únicamente la fecha con `<time datetime="2026-11-24">...</time>`.

2. **`html-u2-l3-ex2` — Sigla expandida y comando en bloque**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Definir una abreviatura con `<abbr title="...">` y un bloque de código con `<pre><code>`.
   - **Enunciado**: Crea un párrafo donde `DOM` esté marcado con `<abbr title="Document Object Model">DOM</abbr>` dentro de `El árbol DOM representa el documento.`, y debajo agrega un bloque `<pre><code>` con dos líneas: `npm run lint` y `npm test`.
   - **initialCode**:
```html
<!-- Agrega el párrafo con abbr y el bloque pre > code -->
```
   - **expectedOutput**:
```text
DOM verificado: abbr[title="Document Object Model"]="DOM" | pre > code contiene "npm run lint\nnpm test"
```
   - **Validación**: `mustContain`: `["<abbr title=\"Document Object Model\">DOM</abbr>", "<pre><code>", "npm run lint", "npm test", "</code></pre>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `<code>` sea hijo directo de `<pre>`.
   - **hint**: Escribe `<pre><code>npm run lint` seguido de salto de línea y `npm test</code></pre>` sin espacios sobrantes al inicio de línea.

3. **`html-u2-l3-ex3` — Corregir cita y resaltado semántico**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Usar `<blockquote>` con `<p>` y `<cite>` para el título de la obra, y reemplazar `<span>` por `<mark>`.
   - **Enunciado**: Reemplaza el `<span class="amarillo">` por `<mark>` para resaltar `semántica`, mueve el nombre de la obra `Manual de Estilo` fuera del párrafo de cita dentro de `<cite>` en el párrafo fuente, y añade `cite="https://ejemplo.org/manual"` al `<blockquote>`.
   - **initialCode**:
```html
<blockquote>
  La <span class="amarillo">semántica</span> mejora la comprensión del código. — Manual de Estilo
</blockquote>
```
   - **expectedOutput**:
```text
DOM verificado: blockquote[cite="https://ejemplo.org/manual"] > p > mark="semántica" | p > cite="Manual de Estilo"
```
   - **Validación**: `mustContain`: `["<blockquote cite=\"https://ejemplo.org/manual\">", "<mark>semántica</mark>", "<cite>Manual de Estilo</cite>"]` | `mustNotContain`: `["<span"]` | `hiddenValidation`: verifica `<mark>` dentro de `<blockquote>` y `<cite>` fuera de la cita textual.
   - **hint**: Deja dentro de `<blockquote>` un `<p>La <mark>semántica</mark> mejora la comprensión del código.</p>` y debajo escribe `<p>Fuente: <cite>Manual de Estilo</cite>.</p>`.

4. **`html-u2-l3-ex4` — Ficha técnica de actualización de software**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `<article>`, `<time>`, `<abbr>`, `<mark>`, `<blockquote>`, `<cite>` y `<pre><code>` en una nota técnica.
   - **Enunciado**: Redacta un `<article>` con `<h1>Nota técnica v2</h1>`, un `<p>` con `<time datetime="2026-09-01">1 de septiembre de 2026</time>` y `<abbr title="Application Programming Interface">API</abbr>`, una cita `<blockquote cite="https://ejemplo.org/rfc"><p>El parámetro <mark>timeout</mark> pasa a ser obligatorio.</p></blockquote>`, una referencia `<p>Documento: <cite>Guía de Migración</cite></p>` y un `<pre><code>timeout=3000</code></pre>`.
   - **initialCode**:
```html
<article>
  <h1>Nota técnica v2</h1>
  <!-- Completa la nota técnica aquí -->
</article>
```
   - **expectedOutput**:
```text
DOM verificado: article > (h1, time[datetime="2026-09-01"], abbr[title="Application Programming Interface"], blockquote[cite] > p > mark="timeout", cite="Guía de Migración", pre > code="timeout=3000")
```
   - **Validación**: `mustContain`: `["datetime=\"2026-09-01\"", "<abbr title=\"Application Programming Interface\">API</abbr>", "<blockquote cite=\"https://ejemplo.org/rfc\">", "<mark>timeout</mark>", "<cite>Guía de Migración</cite>", "<pre><code>timeout=3000</code></pre>"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma todos los nodos semánticos dentro de `<article>`.
   - **hint**: Cuida que cada etiqueta cierre correctamente dentro de `<article>` y que `<code>` esté dentro de `<pre>`.

---

#### Examen de la Unidad 2: Estructura semántica y listas

- **Título**: Evaluación: Estructura semántica y listas
- **Descripción**: Valida el dominio de listas ordenadas, desordenadas y de descripción, anidamiento válido, regiones semánticas de página (`header`, `nav`, `main`, `article`, `section`, `aside`, `footer`) y semántica textual especializada.
- **passingScore**: 70
- **xpReward**: 220
- **Prerequisito**: `U2-L03`

##### Parte 1 — Teoría (6 preguntas)

1. **`html-u2-q1`** *(Tema: Anidamiento válido de listas)*
   - **Enunciado**: ¿Dónde debe colocarse una sublista `<ul>` dentro de una lista ordenada `<ol>` para que el HTML sea válido?
   - **Opciones**:
     - `A`: Como hija directa de `<ol>`, entre dos `<li>`.
     - `B`: Antes de la etiqueta de apertura `<ol>`.
     - `C`: Dentro del `<li>` al que pertenece la sublista.
     - `D`: Dentro de una etiqueta `<dt>` adicional.
   - **Respuesta correcta**: `C`
   - **Explicación**: Los únicos hijos permitidos dentro de `<ul>` y `<ol>` son elementos `<li>`; cualquier sublista debe anidarse dentro de uno de esos `<li>`.

2. **`html-u2-q2`** *(Tema: Listas de descripción)*
   - **Enunciado**: ¿Qué combinación de etiquetas define correctamente una lista de descripción de términos y definiciones?
   - **Opciones**:
     - `A`: `<dl>`, `<dt>` y `<dd>`
     - `B`: `<ul>`, `<dt>` y `<li>`
     - `C`: `<ol>`, `<li>` y `<dd>`
     - `D`: `<section>`, `<dt>` y `<p>`
   - **Respuesta correcta**: `A`
   - **Explicación**: `<dl>` (*description list*) agrupa términos `<dt>` (*description term*) y sus descripciones `<dd>` (*description details*).

3. **`html-u2-q3`** *(Tema: Reglas del elemento `<main>`)*
   - **Enunciado**: ¿Cuál de estas afirmaciones sobre `<main>` es correcta en HTML5?
   - **Opciones**:
     - `A`: Debe colocarse uno dentro de cada `<article>` de la página.
     - `B`: Debe ser único (visible) por documento y contener el contenido principal excluyendo cabeceras y pies repetidos.
     - `C`: Reemplaza por completo a la etiqueta `<body>`.
     - `D`: Solo sirve para envolver menús de navegación secundarios.
   - **Respuesta correcta**: `B`
   - **Explicación**: `<main>` identifica el contenido dominante y único del documento y nunca debe anidarse dentro de `<header>`, `<footer>`, `<nav>`, `<article>` o `<aside>`.

4. **`html-u2-q4`** *(Tema: Diferencia entre `<article>` y `<aside>`)*
   - **Enunciado**: En una página de noticias, tienes el reportaje principal y un recuadro con "Noticias relacionadas de la semana". ¿Qué etiquetas corresponden respectivamente?
   - **Opciones**:
     - `A`: `<aside>` para el reportaje y `<nav>` para las noticias relacionadas.
     - `B`: `<footer>` para el reportaje y `<section>` para las noticias relacionadas.
     - `C`: `<header>` para el reportaje y `<div>` para las noticias relacionadas.
     - `D`: `<article>` para el reportaje y `<aside>` para las noticias relacionadas.
   - **Respuesta correcta**: `D`
   - **Explicación**: `<article>` envuelve una pieza autocontenida y distribuible, mientras que `<aside>` marca contenido tangencial o complementario.

5. **`html-u2-q5`** *(Tema: Semántica de `<time>`)*
   - **Enunciado**: ¿Por qué conviene escribir `<time datetime="2026-08-19">19 de agosto de 2026</time>` en lugar de solo texto plano?
   - **Opciones**:
     - `A`: Porque entrega una fecha estandarizada legible por máquina en `datetime` manteniendo un formato natural para las personas.
     - `B`: Porque actualiza automáticamente el reloj del servidor web.
     - `C`: Porque obliga al navegador a traducir la página al inglés.
     - `D`: Porque sustituye al elemento `<title>` en `<head>`.
   - **Respuesta correcta**: `A`
   - **Explicación**: El atributo `datetime` expone el formato ISO-8601 sin ambigüedades regionales mientras el contenido interno se muestra en el idioma del usuario.

6. **`html-u2-q6`** *(Tema: Citas y código preformateado)*
   - **Enunciado**: ¿Qué etiqueta debe usarse dentro de `<pre>` para representar un bloque multilínea de código preservando espacios y semántica técnica?
   - **Opciones**:
     - `A`: `<cite>`
     - `B`: `<mark>`
     - `C`: `<code>`
     - `D`: `<abbr>`
   - **Respuesta correcta**: `C`
   - **Explicación**: Combinar `<pre><code>...</code></pre>` conserva los saltos de línea e indentación mediante `<pre>` e indica semánticamente que se trata de código mediante `<code>`.

##### Parte 2 — Práctica (3 retos integradores)

1. **`html-u2-p1` — Menú estructurado y pasos con sublista válida**
   - **Enunciado**: Crea un `<nav>` con una lista `<ul>` de dos enlaces (`inicio.html` -> `Inicio` y `guia.html` -> `Guía`), seguido de un `<main>` con `<h1>Instalación</h1>` y una lista `<ol>` de dos pasos: `Descargar paquete` (que incluya una sublista `<ul>` válida con `Elegir versión estable`) y `Ejecutar asistente`.
   - **initialCode**:
```html
<!-- Construye nav y main con la lista anidada válida -->
```
   - **expectedOutput**:
```text
DOM verificado: nav > ul > li=2 | main > h1="Instalación" | main > ol > li=2 | ol > li[0] > ul > li="Elegir versión estable"
```
   - **Validación**: `mustContain`: `["<nav>", "<ul>", "href=\"inicio.html\"", "href=\"guia.html\"", "<main>", "<ol>", "<li>Descargar paquete"]` | `mustNotContain`: `[]` | `hiddenValidation`: valida que la sublista `<ul>` sea hija de `ol > li:first-child`.
   - **hint**: Cierra `</li>` después de `</ul>` dentro del primer paso de `<ol>`.

2. **`html-u2-p2` — Maqueta editorial con artículo, barra lateral y pie**
   - **Enunciado**: Estructura una página con `<header><p>Portal de Ciencia</p></header>`, `<main>` conteniendo un `<article>` (`<h1>Energía solar térmica</h1><p>Aprovecha la radiación para calentar agua.</p>`) y un `<aside>` (`<h2>Dato breve</h2><p>Ideal para viviendas soleadas.</p>`), y un `<footer><p>Archivo público.</p></footer>`.
   - **initialCode**:
```html
<!-- Completa las regiones semánticas aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: header=1 | main=1 | main > article=1 | main > aside=1 | footer=1
```
   - **Validación**: `mustContain`: `["<header>", "<main>", "<article>", "</article>", "<aside>", "</aside>", "</main>", "<footer>"]` | `mustNotContain`: `["<div"]` | `hiddenValidation`: confirma que `header`, `main` y `footer` son hermanos y no hay `<div>`.
   - **hint**: Mantén `<article>` y `<aside>` dentro de `<main>`, dejando `<header>` arriba y `<footer>` abajo.

3. **`html-u2-p3` — Registro de cita, sigla y bloque técnico**
   - **Enunciado**: Escribe un `<section>` con `<h2>Bitácora de Estándares</h2>`, un párrafo con `<time datetime="2026-06-15">15 de junio de 2026</time>` y `<abbr title="World Wide Web Consortium">W3C</abbr>`, un `<blockquote cite="https://www.w3.org/"><p>Diseñar con <mark>accesibilidad</mark> beneficia a todos.</p></blockquote>` y `<pre><code>status: 200</code></pre>`.
   - **initialCode**:
```html
<section>
  <h2>Bitácora de Estándares</h2>
  <!-- Completa el contenido especializado -->
</section>
```
   - **expectedOutput**:
```text
DOM verificado: section > (h2, time[datetime="2026-06-15"], abbr[title="World Wide Web Consortium"], blockquote[cite] > p > mark="accesibilidad", pre > code="status: 200")
```
   - **Validación**: `mustContain`: `["datetime=\"2026-06-15\"", "<abbr title=\"World Wide Web Consortium\">W3C</abbr>", "<blockquote cite=\"https://www.w3.org/\">", "<mark>accesibilidad</mark>", "<pre><code>status: 200</code></pre>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que todas las etiquetas solicitadas vivan dentro de `<section>`.
   - **hint**: Inserta `<p>...</p>` para el bloque con `<time>` y `<abbr>`, luego `<blockquote>` y al final `<pre><code>`.

---

### Unidad 3: Tablas de datos accesibles (`tablas-y-datos`)

#### Lección U3-L01: Anatomía básica de una tabla

- **Código**: `U3-L01`
- **Título**: Anatomía básica de una tabla
- **xpReward**: 140
- **Duración estimada**: 14 min
- **Prerequisito**: `U2-L03` (+ Examen U2)

##### Objetivo pedagógico
Construir tablas de datos tabulares reales con `<table>`, título descriptivo `<caption>`, filas `<tr>`, encabezados de celda `<th>` y datos `<td>`, diferenciando cuándo usar una tabla y cuándo evitarla para maquetación visual.

##### Contexto práctico
Horarios de transporte, comparativas de planes, inventarios y calificaciones comparten una estructura bidimensional (filas por columnas). Si se simulan con `<div>` o listas sueltas, una persona usuaria de teclado o lector de pantalla pierde la relación entre cada dato y su columna correspondiente.

##### Teoría detallada
Una tabla HTML representa información organizada en **dos dimensiones** (registros en filas y atributos en columnas). Su anatomía mínima se compone de cuatro elementos esenciales:
1. **`<table>`**: contenedor raíz de la tabla.
2. **`<caption>`**: título o leyenda de la tabla. Debe colocarse como **primer hijo directo** de `<table>`; permite identificar de qué trata la tabla antes de recorrer sus celdas.
3. **`<tr>`** (*table row*): representa una fila horizontal.
4. **`<th>`** (*table header*) y **`<td>`** (*table data*): definen las celdas de la fila. `<th>` marca una **celda de encabezado** (describe la columna o la fila), mientras `<td>` contiene el **dato ordinario**.

Históricamente se usaron tablas para maquetar columnas de una página completa; en HTML5 moderno eso es un antipatrón grave: **las tablas solo se usan para datos tabulares**, nunca para diseño visual.

##### Comparación / Errores comunes (`comparison`)
- **Usar `<td><strong>Nombre</strong></td>` en lugar de `<th>Nombre</th>`**: aunque se vea en negrita, los lectores de pantalla no anuncian esa celda como encabezado de columna.
- **Colocar `<caption>` fuera de `<table>` o usar un `<h3>` suelto como único título**: `<caption>` vincula programáticamente la descripción con la tabla.
- **Emplear `<table>` para alinear un menú o una galería de tarjetas**: rompe la navegación móvil y confunde a las tecnologías de asistencia.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Apertura (`<table>`)**: declara una matriz bidimensional en el árbol de accesibilidad.
2. **Título vinculado (`<caption>`)**: anuncia el propósito de la tabla al primer foco sobre ella.
3. **Encabezados (`<tr>` + `<th>`)**: define los nombres de cada columna para asociarlos a las celdas inferiores.
4. **Celdas de datos (`<tr>` + `<td>`)**: cada celda hereda el contexto de su columna al desplazarse por la matriz.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u3-l1-example-1`) — Tabla de inventario con `<caption>` y `<th>`**
Tabla simple de tres columnas con título vinculado, fila de encabezados `<th>` y dos filas de datos `<td>`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Inventario de Sala</title>
</head>
<body>
  <table>
    <caption>Equipamiento disponible en aula 2</caption>
    <tr>
      <th>Equipo</th>
      <th>Cantidad</th>
      <th>Estado</th>
    </tr>
    <tr>
      <td>Proyector</td>
      <td>2</td>
      <td>Operativo</td>
    </tr>
    <tr>
      <td>Pizarra digital</td>
      <td>1</td>
      <td>Revisión</td>
    </tr>
  </table>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: table=1 | table > caption:first-child="Equipamiento disponible en aula 2" | tr=3 | th=3 | td=6
```

**Ejemplo 2 (`html-u3-l1-example-2`) — Tabla de horarios de atención**
Comparativa directa entre días y franjas horarias con encabezados semánticos reales.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Horarios de Atención</title>
</head>
<body>
  <table>
    <caption>Horario de ventanilla</caption>
    <tr>
      <th>Día</th>
      <th>Apertura</th>
      <th>Cierre</th>
    </tr>
    <tr>
      <td>Lunes a viernes</td>
      <td>08:30</td>
      <td>17:30</td>
    </tr>
    <tr>
      <td>Sábado</td>
      <td>09:00</td>
      <td>13:00</td>
    </tr>
  </table>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: table > caption="Horario de ventanilla" | tr[0] > th=3 | tr[1] > td=3 | tr[2] > td=3
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u3-l1-ex1` — Tabla mínima de precios**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Construir una tabla básica con `<caption>`, `<tr>`, `<th>` y `<td>`.
   - **Enunciado**: Crea una tabla con `<caption>Planes mensuales</caption>`, una primera fila con los encabezados `<th>Plan</th>` y `<th>Precio</th>`, y una segunda fila de datos con `<td>Básico</td>` y `<td>9 EUR</td>`.
   - **initialCode**:
```html
<table>
  <!-- Agrega caption y dos filas aquí -->
</table>
```
   - **expectedOutput**:
```text
DOM verificado: table > caption="Planes mensuales" | tr=2 | th=2 ("Plan", "Precio") | td=2 ("Básico", "9 EUR")
```
   - **Validación**: `mustContain`: `["<caption>Planes mensuales</caption>", "<th>Plan</th>", "<th>Precio</th>", "<td>Básico</td>", "<td>9 EUR</td>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `<caption>` sea el primer hijo de `<table>` y haya 2 `<tr>`.
   - **hint**: Coloca `<caption>` primero dentro de `<table>`, seguido de dos `<tr>`.

2. **`html-u3-l1-ex2` — Reemplazar falsos encabezados en negrita**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Sustituir celdas `<td><strong>` usadas como cabecera por verdaderos elementos `<th>`.
   - **Enunciado**: Corrige la primera fila de la tabla cambiando los `<td><strong>...</strong></td>` por `<th>...</th>` sin alterar los textos (`Ruta`, `Duración`), y agrega `<p>`? No, convierte el `<p>Rutas de senderismo</p>` superior en `<caption>Rutas de senderismo</caption>` dentro de `<table>`.
   - **initialCode**:
```html
<p>Rutas de senderismo</p>
<table>
  <tr>
    <td><strong>Ruta</strong></td>
    <td><strong>Duración</strong></td>
  </tr>
  <tr>
    <td>Valle Verde</td>
    <td>2 horas</td>
  </tr>
</table>
```
   - **expectedOutput**:
```text
DOM verificado: p=0 | table > caption:first-child="Rutas de senderismo" | tr[0] > th=2 | strong=0
```
   - **Validación**: `mustContain`: `["<caption>Rutas de senderismo</caption>", "<th>Ruta</th>", "<th>Duración</th>"]` | `mustNotContain`: `["<strong>", "<p>"]` | `hiddenValidation`: comprueba `caption` dentro de `table` y 2 `<th>` en la primera fila.
   - **hint**: Mueve el texto del título a `<caption>` justo después de `<table>` y usa `<th>` en lugar de `<td><strong>`.

3. **`html-u3-l1-ex3` — Corregir posición de `<caption>` y fila incompleta**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar errores estructurales de ubicación de `<caption>` y equilibrio de columnas por fila.
   - **Enunciado**: Esta tabla tiene el `<caption>` al final y la última fila tiene solo 1 celda en lugar de 2. Mueve `<caption>Consumo eléctrico</caption>` al inicio de `<table>` y añade `<td>140 kWh</td>` en la tercera fila para completar las dos columnas.
   - **initialCode**:
```html
<table>
  <tr>
    <th>Mes</th>
    <th>Consumo</th>
  </tr>
  <tr>
    <td>Enero</td>
    <td>155 kWh</td>
  </tr>
  <tr>
    <td>Febrero</td>
  </tr>
  <caption>Consumo eléctrico</caption>
</table>
```
   - **expectedOutput**:
```text
DOM verificado: table > caption:first-child="Consumo eléctrico" | tr=3 | cada tr tiene exactamente 2 celdas
```
   - **Validación**: `mustContain`: `["<caption>Consumo eléctrico</caption>", "<td>140 kWh</td>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `caption` sea el primer hijo de `<table>` y todas las filas tengan 2 celdas.
   - **hint**: Sube `<caption>Consumo eléctrico</caption>` arriba del primer `<tr>` y agrega `<td>140 kWh</td>` debajo de `<td>Febrero</td>`.

4. **`html-u3-l1-ex4` — Registro completo de calificaciones**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Construir una tabla de 3 columnas y 4 filas dentro de `<main>` con encabezado de sección y `<caption>` complementario.
   - **Enunciado**: Dentro de `<main>`, crea `<h1>Evaluación del Módulo</h1>` y una tabla con `<caption>Notas finales del grupo A</caption>`, encabezados `Estudiante`, `Práctica`, `Estado`, y tres filas de datos: (`Lucía`, `9.2`, `Aprobada`), (`Mateo`, `8.5`, `Aprobado`) y (`Sofía`, `9.8`, `Aprobada`).
   - **initialCode**:
```html
<main>
  <h1>Evaluación del Módulo</h1>
  <!-- Construye aquí la tabla completa -->
</main>
```
   - **expectedOutput**:
```text
DOM verificado: main > h1="Evaluación del Módulo" | main > table > caption | tr=4 | th=3 | td=9
```
   - **Validación**: `mustContain`: `["<table>", "<caption>Notas finales del grupo A</caption>", "<th>Estudiante</th>", "<th>Práctica</th>", "<th>Estado</th>", "<td>Lucía</td>", "<td>9.8</td>"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma 4 `<tr>` (1 cabecera + 3 datos) y exactamente 3 celdas por fila.
   - **hint**: Asegúrate de que cada una de las 4 filas (`<tr>`) contenga exactamente 3 celdas (`<th>` en la primera, `<td>` en las tres siguientes).

---

#### Lección U3-L02: Secciones estructurales y alcance

- **Código**: `U3-L02`
- **Título**: Secciones estructurales y alcance
- **xpReward**: 150
- **Duración estimada**: 15 min
- **Prerequisito**: `U3-L01`

##### Objetivo pedagógico
Organizar tablas por grupos lógicos mediante `<thead>`, `<tbody>` y `<tfoot>`, y asociar explícitamente cada encabezado con su eje mediante `scope="col"` y `scope="row"`.

##### Contexto práctico
Cuando una tabla supera unas pocas filas o incluye totales al pie y encabezados tanto en la parte superior como en la primera columna (tablas de doble entrada), los lectores de pantalla necesitan saber si un `<th>` describe una **columna** o una **fila** para anunciar correctamente cada dato al navegar.

##### Teoría detallada
HTML5 divide el cuerpo de una tabla en tres regiones semánticas que ayudan tanto a la accesibilidad como a la impresión o desplazamiento fijo de cabeceras:
1. **`<thead>`**: agrupa la fila o filas de encabezados superiores de la tabla.
2. **`<tbody>`**: agrupa las filas principales de datos (pueden existir varios `<tbody>` si la tabla tiene bloques lógicos diferenciados).
3. **`<tfoot>`**: agrupa las filas de resumen, totales o promedios al cierre de la tabla.

Además, todo elemento `<th>` debe declarar explícitamente la dirección a la que aplica mediante el atributo **`scope`**:
- **`scope="col"`**: el encabezado describe todas las celdas debajo de él en su **columna**.
- **`scope="row"`**: el encabezado describe todas las celdas a su lado en su **fila** (muy común en la primera columna cuando cada fila representa una entidad con nombre propio, como un producto o mes).

##### Comparación / Errores comunes (`comparison`)
- **Usar `<td>` en la primera columna cuando esa celda identifica toda la fila**: si la fila trata sobre "Sucursal Norte", esa celda debe ser `<th scope="row">Sucursal Norte</th>`.
- **Olvidar `scope` en tablas de doble entrada**: sin `scope="col"` y `scope="row"`, las tecnologías de asistencia pueden dudar si la intersección pertenece a fila o columna.
- **Poner el `<tfoot>` antes de `<tbody>` por costumbre antigua**: en HTML5 moderno el orden recomendado y claro es `<caption>` → `<thead>` → `<tbody>` → `<tfoot>`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Cabecera de tabla (`<thead>`)**: registra los encabezados de columna con `scope="col"`.
2. **Cuerpo de datos (`<tbody>`)**: contiene registros donde la primera celda puede ser `<th scope="row">`.
3. **Intersección de lectura**: al situarse en un `<td>`, el lector anuncia primero el `th[scope="row"]` y el `th[scope="col"]` asociados.
4. **Resumen final (`<tfoot>`)**: cierra la tabla con totales manteniendo el mismo número de columnas.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u3-l2-example-1`) — Tabla financiera con `thead`, `tbody`, `tfoot` y `scope`**
Reporte trimestral con encabezados de columna, filas identificadas con `scope="row"` y fila de totales en `<tfoot>`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Balance Trimestral</title>
</head>
<body>
  <table>
    <caption>Gastos operativos del primer trimestre</caption>
    <thead>
      <tr>
        <th scope="col">Categoría</th>
        <th scope="col">Enero</th>
        <th scope="col">Febrero</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Infraestructura</th>
        <td>400 EUR</td>
        <td>420 EUR</td>
      </tr>
      <tr>
        <th scope="row">Licencias</th>
        <td>150 EUR</td>
        <td>150 EUR</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <th scope="row">Total</th>
        <td>550 EUR</td>
        <td>570 EUR</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: thead=1 (3 th[scope="col"]) | tbody=1 (2 tr con th[scope="row"]) | tfoot=1 (1 tr con th[scope="row"])
```

**Ejemplo 2 (`html-u3-l2-example-2`) — Matriz de horarios con doble eje**
Tabla de disponibilidad con franjas horarias como `th[scope="row"]` y días como `th[scope="col"]`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Disponibilidad de Laboratorio</title>
</head>
<body>
  <table>
    <caption>Turnos de laboratorio</caption>
    <thead>
      <tr>
        <th scope="col">Turno</th>
        <th scope="col">Lunes</th>
        <th scope="col">Miércoles</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Mañana</th>
        <td>Libre</td>
        <td>Reservado</td>
      </tr>
      <tr>
        <th scope="row">Tarde</th>
        <td>Reservado</td>
        <td>Libre</td>
      </tr>
    </tbody>
  </table>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: thead > tr > th[scope="col"]=3 | tbody > tr[0..1] > th[scope="row"]=2
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u3-l2-ex1` — Añadir `<thead>`, `<tbody>` y `scope="col"`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Separar la fila de cabeceras en `<thead>` con `scope="col"` y los datos en `<tbody>`.
   - **Enunciado**: Envuelve la fila de encabezados dentro de `<thead>`, añade `scope="col"` a sus dos `<th>`, y envuelve las filas de datos dentro de `<tbody>`.
   - **initialCode**:
```html
<table>
  <caption>Catálogo de libros</caption>
  <tr>
    <th>Título</th>
    <th>Páginas</th>
  </tr>
  <tr>
    <td>Semántica Web</td>
    <td>210</td>
  </tr>
</table>
```
   - **expectedOutput**:
```text
DOM verificado: table > caption | thead > tr > th[scope="col"]=2 | tbody > tr > td=2
```
   - **Validación**: `mustContain`: `["<thead>", "</thead>", "<tbody>", "</tbody>", "scope=\"col\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica exactamente 2 `th[scope="col"]` en `thead` y 1 `tr` en `tbody`.
   - **hint**: Agrega `scope="col"` en ambos `<th>` dentro de `<thead>`, y coloca la fila de datos dentro de `<tbody>`.

2. **`html-u3-l2-ex2` — Identificar encabezados de fila con `scope="row"`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Convertir la primera celda descriptiva de cada fila en `<th scope="row">`.
   - **Enunciado**: En el siguiente `<tbody>`, convierte las celdas de nombres de ciudad (`Madrid` y `Sevilla`) en `<th scope="row">` y agrega `scope="col"` a los tres `<th>` del `<thead>`.
   - **initialCode**:
```html
<table>
  <caption>Temperaturas medias</caption>
  <thead>
    <tr>
      <th>Ciudad</th>
      <th>Primavera</th>
      <th>Otoño</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Madrid</td>
      <td>18 °C</td>
      <td>16 °C</td>
    </tr>
    <tr>
      <td>Sevilla</td>
      <td>23 °C</td>
      <td>21 °C</td>
    </tr>
  </tbody>
</table>
```
   - **expectedOutput**:
```text
DOM verificado: thead th[scope="col"]=3 | tbody th[scope="row"]=2 ("Madrid", "Sevilla") | tbody td=4
```
   - **Validación**: `mustContain`: `["<th scope=\"row\">Madrid</th>", "<th scope=\"row\">Sevilla</th>", "scope=\"col\""]` | `mustNotContain`: `["<td>Madrid</td>", "<td>Sevilla</td>"]` | `hiddenValidation`: comprueba 3 `th[scope="col"]` y 2 `th[scope="row"]`.
   - **hint**: Cambia solo la primera celda de cada fila en `<tbody>` por `<th scope="row">...</th>`.

3. **`html-u3-l2-ex3` — Ordenar secciones y mover totales a `<tfoot>`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Reubicar una fila de resumen mezclada en `<tbody>` hacia `<tfoot>` manteniendo `scope="row"`.
   - **Enunciado**: La fila `Total unidades` quedó dentro de `<tbody>` usando `<td>` en su primera celda. Muévela a una sección `<tfoot>` después de `</tbody>` y cambia `<td>Total unidades</td>` a `<th scope="row">Total unidades</th>`.
   - **initialCode**:
```html
<table>
  <caption>Envíos semanales</caption>
  <thead>
    <tr>
      <th scope="col">Almacén</th>
      <th scope="col">Paquetes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Norte</th>
      <td>120</td>
    </tr>
    <tr>
      <th scope="row">Sur</th>
      <td>85</td>
    </tr>
    <tr>
      <td>Total unidades</td>
      <td>205</td>
    </tr>
  </tbody>
</table>
```
   - **expectedOutput**:
```text
DOM verificado: tbody tr=2 | tfoot=1 | tfoot > tr > th[scope="row"]="Total unidades" + td="205"
```
   - **Validación**: `mustContain`: `["<tfoot>", "<th scope=\"row\">Total unidades</th>", "<td>205</td>", "</tfoot>"]` | `mustNotContain`: `["<td>Total unidades</td>"]` | `hiddenValidation`: verifica que `tbody` tenga 2 filas y `tfoot` tenga 1 fila tras `tbody`.
   - **hint**: Cierra `</tbody>` después de la fila `Sur` y abre `<tfoot>` para envolver la fila del total.

4. **`html-u3-l2-ex4` — Tabla comparativa completa con tres regiones**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Construir de cero una tabla accesible con `caption`, `thead`, `tbody`, `tfoot` y atributos `scope` en ambos ejes.
   - **Enunciado**: Crea una tabla con `<caption>Resumen de inscripciones</caption>`, `<thead>` con `Taller`, `Cupo`, `Inscritos` (`scope="col"`), `<tbody>` con dos filas (`Accesibilidad`, `30`, `28` y `HTML Semántico`, `25`, `25`, usando `scope="row"` en el nombre de cada taller) y `<tfoot>` con `Total`, `55`, `53` (`scope="row"` en `Total`).
   - **initialCode**:
```html
<table>
  <!-- Construye caption, thead, tbody y tfoot -->
</table>
```
   - **expectedOutput**:
```text
DOM verificado: caption=1 | thead(3 th[scope="col"]) | tbody(2 tr con th[scope="row"]) | tfoot(1 tr con th[scope="row"]="Total")
```
   - **Validación**: `mustContain`: `["<caption>Resumen de inscripciones</caption>", "<thead>", "<tbody>", "<tfoot>", "scope=\"col\"", "scope=\"row\"", "<th scope=\"row\">Total</th>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica conteo exacto de `th[scope="col"]=3`, `th[scope="row"]=3` y `td=6`.
   - **hint**: Respeta el orden `<caption>` → `<thead>` → `<tbody>` → `<tfoot>` y recuerda usar `<th scope="row">` en la primera celda de cada fila de `<tbody>` y `<tfoot>`.

---

#### Lección U3-L03: Celdas combinadas y tablas complejas

- **Código**: `U3-L03`
- **Título**: Celdas combinadas y tablas complejas
- **xpReward**: 160
- **Duración estimada**: 16 min
- **Prerequisito**: `U3-L02`

##### Objetivo pedagógico
Combinar celdas horizontal y verticalmente mediante `colspan` y `rowspan`, aplicar `scope="colgroup"` / `scope="rowgroup"` o asociación explícita con `headers`/`id` en tablas multinivel, y envolver tablas anchas en un contenedor accesible con desplazamiento horizontal.

##### Contexto práctico
Los horarios académicos, matrices comparativas con subcategorías o presupuestos divididos por trimestre suelen agrupar varias columnas bajo un encabezado superior. Si combinas celdas sin ajustar el resto de columnas o sin indicar el grupo con `headers` o `colgroup`, la tabla se desalinea visualmente y confunde a cualquier lector de pantalla.

##### Teoría detallada
Cuando una celda abarca varias columnas o filas se utilizan dos atributos enteros:
- **`colspan="N"`**: la celda ocupa `N` columnas hacia la derecha; en esa fila habrá menos elementos `<th>`/`<td>` para que la suma total de columnas coincida.
- **`rowspan="N"`**: la celda se extiende `N` filas hacia abajo; las `N - 1` filas siguientes omitirán esa celda en su conteo horizontal.

En tablas con **dos niveles de encabezados** (por ejemplo, un título que agrupa 2 subcolumnas con `colspan="2"`), existen dos mecanismos claros de accesibilidad:
1. **`scope="colgroup"`** (o `scope="rowgroup"`) acompañado idealmente de `<colgroup span="2">` o sobre el `<th>` combinado que encabeza el grupo.
2. **Atributos `id` y `headers`**: cada `<th>` recibe un `id` único (ej. `id="q1"`, `id="ventas"`) y cada celda `<td>` enumera los identificadores que la describen en `headers="q1 ventas"`. Es el método más preciso cuando la tabla es irregular.

Además, para evitar que una tabla ancha rompa el ancho de pantallas pequeñas, se envuelve en un contenedor con desplazamiento horizontal accesible mediante **`role="region"`**, **`aria-labelledby`** (apuntando al `id` del `<caption>` o encabezado) y **`tabindex="0"`** para permitir desplazamiento por teclado.

##### Comparación / Errores comunes (`comparison`)
- **Olvidar restar celdas en las filas afectadas por `rowspan`**: genera celdas sobrantes que sobresalen por el borde derecho de la tabla.
- **Usar `colspan` sin mantener el mismo total lógico de columnas por fila**: rompe la alineación vertical de datos.
- **Envolver una tabla ancha en un `<div>` con scroll sin `tabindex="0"` ni etiqueta**: las personas que solo navegan con teclado no pueden hacer foco para desplazarse lateralmente.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Expansión horizontal (`colspan`)**: una celda ocupa 2 espacios en la fila 1, cubriendo 2 subcolumnas de la fila 2.
2. **Expansión vertical (`rowspan`)**: la celda de la fila A ocupa espacio en la fila B, reduciendo en 1 las celdas necesarias en B.
3. **Vínculo explícito (`id` + `headers`)**: cada `<td>` apunta directamente a los `id` de su cabecera superior y lateral.
4. **Contenedor desplazable (`role="region"` + `tabindex="0"`)**: permite scroll lateral por teclado manteniendo el contexto del título.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u3-l3-example-1`) — Encabezados multinivel con `colspan` y `headers`**
Tabla comparativa de ventas por semestre usando `colspan="2"` y vinculación explícita `id`/`headers`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ventas por Región</title>
</head>
<body>
  <table>
    <caption>Resultados semestrales</caption>
    <thead>
      <tr>
        <th id="reg" rowspan="2" scope="col">Región</th>
        <th id="s1" colspan="2" scope="colgroup">Primer semestre</th>
      </tr>
      <tr>
        <th id="t1" headers="s1" scope="col">T1</th>
        <th id="t2" headers="s1" scope="col">T2</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th id="norte" scope="row">Norte</th>
        <td headers="norte s1 t1">120</td>
        <td headers="norte s1 t2">145</td>
      </tr>
    </tbody>
  </table>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: th#reg[rowspan="2"] | th#s1[colspan="2"][scope="colgroup"] | td[0][headers="norte s1 t1"] | td[1][headers="norte s1 t2"]
```

**Ejemplo 2 (`html-u3-l3-example-2`) — Tabla con `rowspan` y contenedor accesible para scroll**
Agenda semanal envuelta en región enfocable con `tabindex="0"` y celdas combinadas verticalmente.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Horario de Talleres</title>
</head>
<body>
  <div role="region" aria-labelledby="titulo-horario" tabindex="0">
    <table>
      <caption id="titulo-horario">Agenda de talleres técnicos</caption>
      <thead>
        <tr>
          <th scope="col">Día</th>
          <th scope="col">Hora</th>
          <th scope="col">Sesión</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row" rowspan="2">Martes</th>
          <td>10:00</td>
          <td>HTML5 Semántico</td>
        </tr>
        <tr>
          <td>12:00</td>
          <td>Tablas Accesibles</td>
        </tr>
      </tbody>
    </table>
  </div>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: div[role="region"][aria-labelledby="titulo-horario"][tabindex="0"] > table > caption#titulo-horario | th[rowspan="2"]="Martes" | tr[1] de tbody tiene exactamente 2 td
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u3-l3-ex1` — Celda resumen con `colspan`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Combinar columnas en una fila de cabecera o pie usando `colspan` manteniendo el ancho total.
   - **Enunciado**: Completa el `<tfoot>` de esta tabla de 3 columnas añadiendo una fila `<tr>` con `<th scope="row" colspan="2">Total general</th>` y `<td>340 EUR</td>`.
   - **initialCode**:
```html
<table>
  <caption>Gastos de viaje</caption>
  <thead>
    <tr>
      <th scope="col">Concepto</th>
      <th scope="col">Ciudad</th>
      <th scope="col">Importe</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Tren</th>
      <td>Valencia</td>
      <td>120 EUR</td>
    </tr>
    <tr>
      <th scope="row">Hotel</th>
      <td>Valencia</td>
      <td>220 EUR</td>
    </tr>
  </tbody>
  <tfoot>
    <!-- Añade la fila con colspan="2" aquí -->
  </tfoot>
</table>
```
   - **expectedOutput**:
```text
DOM verificado: tfoot > tr > th[scope="row"][colspan="2"]="Total general" + td="340 EUR" (suma lógica = 3 columnas)
```
   - **Validación**: `mustContain`: `["<tfoot>", "colspan=\"2\"", "Total general", "<td>340 EUR</td>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que la fila en `tfoot` tenga 2 celdas cuya suma de columnas (`2 + 1`) sea `3`.
   - **hint**: Dentro de `<tfoot><tr>`, coloca el `<th>` con `colspan="2"` seguido de un único `<td>`.

2. **`html-u3-l3-ex2` — Agrupación vertical con `rowspan`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aplicar `rowspan="2"` y ajustar el número de celdas en la fila siguiente.
   - **Enunciado**: En esta tabla de turnos, la categoría `Soporte` cubre tanto las `09:00` como las `14:00`. Cambia el `<th>` de `Soporte` para usar `rowspan="2"` y elimina la celda duplicada de la segunda fila de `tbody` para que ambas filas alineen exactamente 3 columnas lógicas.
   - **initialCode**:
```html
<table>
  <caption>Guardias de equipo</caption>
  <thead>
    <tr>
      <th scope="col">Área</th>
      <th scope="col">Inicio</th>
      <th scope="col">Responsable</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Soporte</th>
      <td>09:00</td>
      <td>Elena</td>
    </tr>
    <tr>
      <th scope="row">Soporte</th>
      <td>14:00</td>
      <td>Carlos</td>
    </tr>
  </tbody>
</table>
```
   - **expectedOutput**:
```text
DOM verificado: tbody > tr[0] > th[rowspan="2"]="Soporte" (3 celdas) | tbody > tr[1] tiene 2 td ("14:00", "Carlos")
```
   - **Validación**: `mustContain`: `["rowspan=\"2\"", "<td>14:00</td>", "<td>Carlos</td>"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma que `Soporte` aparezca una sola vez con `rowspan="2"` y la segunda fila de `tbody` tenga 2 celdas.
   - **hint**: Agrega `rowspan="2"` al primer `<th scope="row">Soporte</th>` y borra `<th scope="row">Soporte</th>` de la segunda fila.

3. **`html-u3-l3-ex3` — Vincular tabla compleja con `id` y `headers`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Conectar celdas de una tabla de dos niveles de encabezado usando `id` y `headers`.
   - **Enunciado**: Esta tabla agrupa dos columnas bajo `Europa` (`id="eu"`, `colspan="2"`, `scope="colgroup"`). Completa los atributos `headers` en las dos celdas `<td>` finales para que la primera apunte a `"ana eu q1"` y la segunda a `"ana eu q2"`.
   - **initialCode**:
```html
<table>
  <caption>Ventas por trimestre</caption>
  <thead>
    <tr>
      <th id="vend" rowspan="2" scope="col">Comercial</th>
      <th id="eu" colspan="2" scope="colgroup">Europa</th>
    </tr>
    <tr>
      <th id="q1" headers="eu" scope="col">Q1</th>
      <th id="q2" headers="eu" scope="col">Q2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th id="ana" scope="row">Ana</th>
      <td>40</td>
      <td>55</td>
    </tr>
  </tbody>
</table>
```
   - **expectedOutput**:
```text
DOM verificado: td[0][headers="ana eu q1"]="40" | td[1][headers="ana eu q2"]="55"
```
   - **Validación**: `mustContain`: `["headers=\"ana eu q1\"", "headers=\"ana eu q2\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que ambos `<td>` tengan exactamente las cadenas de `headers` solicitadas.
   - **hint**: Añade `headers="ana eu q1"` al `<td>40</td>` y `headers="ana eu q2"` al `<td>55</td>`.

4. **`html-u3-l3-ex4` — Contenedor desplazable accesible para tabla ancha**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar región enfocable (`role="region"`, `aria-labelledby`, `tabindex="0"`) con `caption` identificado y `colspan`.
   - **Enunciado**: Envuelve una tabla dentro de un `<div role="region" aria-labelledby="cap-matriz" tabindex="0">`. La tabla debe tener `<caption id="cap-matriz">Matriz de compatibilidad</caption>`, `<thead>` con `<tr><th scope="col">Navegador</th><th scope="col" colspan="2">Soporte de versión</th></tr>` y `<tbody>` con `<tr><th scope="row">Firefox</th><td>Desktop</td><td>Móvil</td></tr>`.
   - **initialCode**:
```html
<!-- Construye el contenedor region enfocable y la tabla dentro -->
```
   - **expectedOutput**:
```text
DOM verificado: div[role="region"][aria-labelledby="cap-matriz"][tabindex="0"] > table > caption#cap-matriz | th[colspan="2"] | tbody > tr(3 columnas lógicas)
```
   - **Validación**: `mustContain`: `["role=\"region\"", "aria-labelledby=\"cap-matriz\"", "tabindex=\"0\"", "id=\"cap-matriz\"", "colspan=\"2\"", "<th scope=\"row\">Firefox</th>"]` | `mustNotContain`: `[]` | `hiddenValidation`: valida la coincidencia exacta entre `aria-labelledby` y el `id` del `<caption>`.
   - **hint**: Recuerda que `tabindex="0"` permite navegar al contenedor con la tecla Tab para desplazarse horizontalmente con las flechas.

---

#### Examen de la Unidad 3: Tablas de datos accesibles

- **Título**: Evaluación: Tablas de datos accesibles
- **Descripción**: Valida el dominio de tablas semánticas en HTML5: `caption`, `th`/`td`, regiones `thead`/`tbody`/`tfoot`, alcance `scope`, combinación de celdas (`colspan`/`rowspan`), asociación `headers` y contenedores desplazables accesibles.
- **passingScore**: 70
- **xpReward**: 240
- **Prerequisito**: `U3-L03`

##### Parte 1 — Teoría (6 preguntas)

1. **`html-u3-q1`** *(Tema: Posición y propósito de `<caption>`)*
   - **Enunciado**: ¿Cuál es la ubicación válida y el propósito del elemento `<caption>` en una tabla HTML5?
   - **Opciones**:
     - `A`: Va debajo de `</table>` para añadir notas al pie.
     - `B`: Va como primer hijo dentro de `<table>` y proporciona un título accesible vinculado a la tabla.
     - `C`: Va dentro de `<td>` para resaltar cifras en negrita.
     - `D`: Sustituye al atributo `alt` de las imágenes dentro de la tabla.
   - **Respuesta correcta**: `B`
   - **Explicación**: `<caption>` debe ser el primer hijo directo de `<table>` para que lectores de pantalla y navegadores asocien inmediatamente el título con los datos tabulares.

2. **`html-u3-q2`** *(Tema: Uso legítimo de tablas)*
   - **Enunciado**: ¿Cuándo es incorrecto emplear el elemento `<table>` en HTML5?
   - **Opciones**:
     - `A`: Para maquetar la barra lateral y el contenido principal de una página.
     - `B`: Para comparar especificaciones técnicas de tres planes de alojamiento.
     - `C`: Para presentar horarios de trenes por estación y hora.
     - `D`: Para mostrar calificaciones de estudiantes por asignatura.
   - **Respuesta correcta**: `A`
   - **Explicación**: Las tablas están reservadas exclusivamente para datos tabulares bidimensionales; usarlas para maquetación visual rompe la semántica y la accesibilidad.

3. **`html-u3-q3`** *(Tema: Atributo `scope`)*
   - **Enunciado**: En una tabla donde la primera columna muestra el nombre de cada sucursal (`Norte`, `Centro`, `Sur`) y sus columnas muestran ventas mensuales, ¿qué etiqueta y atributo deben usar las celdas con el nombre de cada sucursal?
   - **Opciones**:
     - `A`: `<td scope="row">`
     - `B`: `<th scope="col">`
     - `C`: `<th scope="row">`
     - `D`: `<caption scope="row">`
   - **Respuesta correcta**: `C`
   - **Explicación**: `scope="row"` solo se aplica sobre celdas `<th>` para indicar que ese encabezado identifica todos los datos de su fila horizontal.

4. **`html-u3-q4`** *(Tema: Conteo de celdas con `rowspan`)*
   - **Enunciado**: Una tabla tiene 4 columnas. En una fila de `<tbody>`, la primera celda tiene `rowspan="2"`. ¿Cuántas celdas explícitas necesita escribirse en la fila inmediatamente siguiente para mantener el equilibrio de 4 columnas?
   - **Opciones**:
     - `A`: 4 celdas.
     - `B`: 2 celdas.
     - `C`: 5 celdas.
     - `D`: 3 celdas.
   - **Respuesta correcta**: `D`
   - **Explicación**: La celda con `rowspan="2"` ocupa automáticamente la primera columna de la fila siguiente, por lo que esa segunda fila solo debe declarar las 3 celdas restantes.

5. **`html-u3-q5`** *(Tema: Asociación `id` y `headers`)*
   - **Enunciado**: ¿Qué ventaja aporta usar `id` en los `<th>` y `headers="..."` en los `<td>` dentro de una tabla con dos niveles de encabezados?
   - **Opciones**:
     - `A`: Ordena alfabéticamente las filas de la tabla en el navegador.
     - `B`: Permite vincular de forma inequívoca cada celda de datos con múltiples encabezados de grupo, columna y fila.
     - `C`: Convierte automáticamente la tabla en un formulario editable.
     - `D`: Elimina la necesidad de usar `<tr>` en el cuerpo de la tabla.
   - **Respuesta correcta**: `B`
   - **Explicación**: En tablas complejas con encabezados jerárquicos, `headers` enumera los `id` exactos de todas las cabeceras que describen una celda `<td>`.

6. **`html-u3-q6`** *(Tema: Desplazamiento horizontal accesible)*
   - **Enunciado**: Al envolver una tabla ancha en un `<div>` con desplazamiento horizontal, ¿por qué se recomienda añadir `tabindex="0"`, `role="region"` y `aria-labelledby`?
   - **Opciones**:
     - `A`: Para que el usuario de teclado pueda enfocar el contenedor y desplazarse lateralmente sabiendo qué tabla está inspeccionando.
     - `B`: Para ocultar la tabla a los motores de búsqueda.
     - `C`: Para impedir que la tabla utilice `<thead>` y `<tfoot>`.
     - `D`: Para comprimir la tabla en un archivo de imagen.
   - **Respuesta correcta**: `A`
   - **Explicación**: Un contenedor con scroll necesita `tabindex="0"` para recibir foco de teclado y `role="region"` + `aria-labelledby` para anunciarse con un nombre significativo.

##### Parte 2 — Práctica (3 retos integradores)

1. **`html-u3-p1` — Tabla presupuestaria completa**
   - **Enunciado**: Crea una tabla con `<caption>Presupuesto anual</caption>`, `<thead>` con `Partida`, `Asignado` y `Ejecutado` (`scope="col"`), `<tbody>` con dos filas (`Materiales`, `500`, `460` y `Logística`, `300`, `290`, usando `<th scope="row">` en cada partida) y `<tfoot>` con `Total`, `800`, `750` (`<th scope="row">` en `Total`).
   - **initialCode**:
```html
<!-- Construye la tabla presupuestaria completa -->
```
   - **expectedOutput**:
```text
DOM verificado: caption="Presupuesto anual" | thead(3 th[scope="col"]) | tbody(2 tr, cada una con th[scope="row"]) | tfoot(1 tr con th[scope="row"]="Total")
```
   - **Validación**: `mustContain`: `["<caption>Presupuesto anual</caption>", "<thead>", "<tbody>", "<tfoot>", "scope=\"col\"", "scope=\"row\"", "<th scope=\"row\">Total</th>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica el equilibrio de 3 columnas en todas las filas de `thead`, `tbody` y `<tfoot>`.
   - **hint**: Organiza `caption`, `thead`, `tbody` y `<tfoot>` en orden secuencial dentro de `<table>`.

2. **`html-u3-p2` — Matriz de horarios con `rowspan` y `colspan`**
   - **Enunciado**: Construye una tabla con `<caption>Agenda de salas</caption>`, `<thead>` con `<tr><th scope="col">Sala</th><th scope="col">Franja</th><th scope="col">Actividad</th></tr>`, y `<tbody>` donde la primera fila tenga `<th scope="row" rowspan="2">Aula A</th>`, `<td>09:00</td>`, `<td>Seminario</td>`, la segunda fila tenga `<td>11:00</td>`, `<td>Debate</td>`, y una tercera fila tenga `<th scope="row" colspan="2">Cierre general</th>` y `<td>13:00</td>`.
   - **initialCode**:
```html
<table>
  <caption>Agenda de salas</caption>
  <!-- Completa thead y tbody -->
</table>
```
   - **expectedOutput**:
```text
DOM verificado: thead tr(3 th) | tbody tr[0] th[rowspan="2"]="Aula A" | tbody tr[1] tiene 2 td | tbody tr[2] th[colspan="2"]="Cierre general" + 1 td
```
   - **Validación**: `mustContain`: `["rowspan=\"2\"", "colspan=\"2\"", "<th scope=\"row\" rowspan=\"2\">Aula A</th>", "<th scope=\"row\" colspan=\"2\">Cierre general</th>"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma 3 filas en `tbody` todas cuadrando a 3 columnas lógicas.
   - **hint**: La segunda fila de `tbody` lleva solo 2 `<td>` porque la primera columna está ocupada por el `rowspan="2"` de `Aula A`.

3. **`html-u3-p3` — Contenedor regional y encabezados `headers`**
   - **Enunciado**: Envuelve una tabla en `<div role="region" aria-labelledby="cap-rep" tabindex="0">`. Pon `<caption id="cap-rep">Comparativa regional</caption>`, un `<thead>` con dos filas (`<tr><th id="prod" rowspan="2" scope="col">Producto</th><th id="amer" colspan="2" scope="colgroup">América</th></tr>` y `<tr><th id="sur" headers="amer" scope="col">Sur</th><th id="norte" headers="amer" scope="col">Norte</th></tr>`) y un `<tbody>` con `<tr><th id="cafe" scope="row">Café</th><td headers="cafe amer sur">80</td><td headers="cafe amer norte">65</td></tr>`.
   - **initialCode**:
```html
<!-- Crea la región enfocable con la tabla multinivel -->
```
   - **expectedOutput**:
```text
DOM verificado: div[role="region"][aria-labelledby="cap-rep"][tabindex="0"] > table > caption#cap-rep | td[0][headers="cafe amer sur"] | td[1][headers="cafe amer norte"]
```
   - **Validación**: `mustContain`: `["role=\"region\"", "aria-labelledby=\"cap-rep\"", "tabindex=\"0\"", "id=\"cap-rep\"", "scope=\"colgroup\"", "headers=\"cafe amer sur\"", "headers=\"cafe amer norte\""]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba correspondencia exacta de `id` y `headers`.
   - **hint**: Revisa que los tres IDs en `headers` coincidan exactamente con `id="cafe"`, `id="amer"`, `id="sur"` y `id="norte"`.

---

### Unidad 4: Formularios modernos y validación nativa (`formularios-modernos`)

#### Lección U4-L01: Formularios, etiquetas explícitas e inputs básicos

- **Código**: `U4-L01`
- **Título**: Formularios, etiquetas explícitas e inputs básicos
- **xpReward**: 150
- **Duración estimada**: 14 min
- **Prerequisito**: `U3-L03` (+ Examen U3)

##### Objetivo pedagógico
Construir formularios semánticos con `<form>`, vincular explícitamente cada campo mediante `<label for="...">` e `id`, elegir el tipo de entrada básico adecuado (`text`, `email`, `password`) con `name`, y diferenciar el comportamiento de `<button type="submit">` frente a `type="button"` y `type="reset"`.

##### Contexto práctico
Los formularios son el punto de entrada de registros, búsquedas y autenticación. Un campo que depende solo de `placeholder` desaparece al escribir y deja a los usuarios de lectores de pantalla sin etiqueta identificable, mientras un `<button>` sin `type` dentro de un `<form>` envía el formulario accidentalmente al hacer clic.

##### Teoría detallada
Un formulario HTML inicia con **`<form action="..." method="...">`** (en aplicaciones modernas o sandboxes locales puede usarse `action="#"` o `method="post"`/`"get"`). Todo control interactivo necesita tres piezas clave:
1. **Etiqueta explícita (`<label for="id-campo">`)**: su atributo `for` debe coincidir exactamente con el `id` del `<input>`. Al hacer clic sobre el texto de la etiqueta, el navegador enfoca automáticamente el campo, ampliando el área táctil y anunciando su nombre en tecnologías de asistencia.
2. **Identificador de envío (`name`)**: el atributo `name` define la clave con la que viajará el dato al enviar el formulario; sin `name`, el valor del campo se ignora en el envío.
3. **Tipos básicos de `<input>`**:
   - **`type="text"`**: texto general de una línea.
   - **`type="email"`**: valida formato de correo y muestra teclado adaptado en móviles (`@`).
   - **`type="password"`**: oculta visualmente los caracteres introducidos.

Para las acciones, utiliza **`<button>`** especificando siempre su atributo **`type`**:
- **`type="submit"`**: envía el formulario (comportamiento por defecto si se omite `type` dentro de `<form>`).
- **`type="button"`**: botón de acción neutra que no envía ni reinicia el formulario.
- **`type="reset"`**: restablece los controles a su estado inicial (útil con precaución).

##### Comparación / Errores comunes (`comparison`)
- **Usar `placeholder` en lugar de `<label>`**: el `placeholder` desaparece al teclear y no sirve como nombre accesible fiable.
- **Olvidar `type="button"` en botones secundarios dentro de `<form>`**: al pulsar un botón auxiliar sin `type`, el navegador lo trata como `submit` y recarga o envía el formulario.
- **Duplicar el mismo `id` en varios campos**: rompe el vínculo `for`/`id` del `<label>` y hace inválido el DOM.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Contenedor de envío (`<form>`)**: agrupa controles bajo una acción y método definidos.
2. **Enlace `for` ↔ `id`**: el navegador conecta `<label for="correo">` con `<input id="correo">`, ampliando el clic y la lectura asistida.
3. **Serialización por `name`**: cada control con `name` aporta un par `clave=valor` al paquete del formulario.
4. **Control de acción (`<button type>`)**: decide si el clic dispara envío (`submit`), reinicio (`reset`) o acción neutra (`button`).

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u4-l1-example-1`) — Formulario de acceso con etiquetas explícitas**
Formulario de inicio de sesión accesible con `email`, `password` y botón explícito `type="submit"`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Iniciar Sesión</title>
</head>
<body>
  <form action="/login" method="post">
    <div>
      <label for="correo-login">Correo electrónico</label>
      <input id="correo-login" name="correo" type="email" placeholder="nombre@ejemplo.org">
    </div>
    <div>
      <label for="clave-login">Contraseña</label>
      <input id="clave-login" name="clave" type="password">
    </div>
    <button type="submit">Entrar</button>
  </form>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: form[method="post"] | label[for="correo-login"] -> input#correo-login[type="email"][name="correo"] | label[for="clave-login"] -> input#clave-login[type="password"] | button[type="submit"]
```

**Ejemplo 2 (`html-u4-l1-example-2`) — Búsqueda con botón de envío y botón auxiliar**
Uso de `method="get"`, campo `type="text"` con `name` y diferenciación entre `submit` y `button`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Buscador de Archivo</title>
</head>
<body>
  <form action="/buscar" method="get">
    <label for="termino">Palabra clave</label>
    <input id="termino" name="q" type="text">
    <button type="submit">Buscar</button>
    <button type="button">Ver ayuda de sintaxis</button>
  </form>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: form[method="get"] | label[for="termino"] -> input#termino[type="text"][name="q"] | button[type="submit"] | button[type="button"]
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u4-l1-ex1` — Vincular etiqueta e input de nombre**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Conectar `<label for>` con `<input id>` y asignar `type="text"` y `name`.
   - **Enunciado**: Completa el formulario agregando `<label for="nombre-usuario">Nombre completo</label>`, un `<input id="nombre-usuario" name="nombre" type="text">` y un `<button type="submit">Guardar</button>`.
   - **initialCode**:
```html
<form action="/perfil" method="post">
  <!-- Agrega label, input y button aquí -->
</form>
```
   - **expectedOutput**:
```text
DOM verificado: form > label[for="nombre-usuario"] | input#nombre-usuario[name="nombre"][type="text"] | button[type="submit"]="Guardar"
```
   - **Validación**: `mustContain`: `["<label for=\"nombre-usuario\">Nombre completo</label>", "id=\"nombre-usuario\"", "name=\"nombre\"", "type=\"text\"", "type=\"submit\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica coincidencia exacta entre `label[for]` e `input[id]`.
   - **hint**: Asegúrate de que `for="nombre-usuario"` en `<label>` sea idéntico a `id="nombre-usuario"` en `<input>`.

2. **`html-u4-l1-ex2` — Formulario de suscripción por correo**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar `type="email"` y diferenciar `type="submit"` de `type="reset"`.
   - **Enunciado**: Crea un `<form action="/boletin" method="post">` con `<label for="email-boletin">Correo</label>`, `<input id="email-boletin" name="email" type="email" placeholder="tu@correo.org">`, `<button type="submit">Suscribirme</button>` y `<button type="reset">Limpiar</button>`.
   - **initialCode**:
```html
<form action="/boletin" method="post">
  <!-- Completa el formulario de boletín -->
</form>
```
   - **expectedOutput**:
```text
DOM verificado: label[for="email-boletin"] -> input#email-boletin[type="email"][name="email"] | button[type="submit"] | button[type="reset"]
```
   - **Validación**: `mustContain`: `["for=\"email-boletin\"", "type=\"email\"", "name=\"email\"", "type=\"submit\"", "type=\"reset\""]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma los dos botones con tipos explícitos `submit` y `reset`.
   - **hint**: No olvides incluir `name="email"` en el `<input>` y los dos `<button>` con `type="submit"` y `type="reset"`.

3. **`html-u4-l1-ex3` — Reparar formulario sin `<label>` ni `type` en botón**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un formulario que usa solo `placeholder`, carece de `name` y tiene un botón auxiliar peligroso sin `type="button"`.
   - **Enunciado**: Repara este formulario: agrega `<label for="clave-actual">Contraseña actual</label>` antes del input, añade `name="clave"` al `<input>`, y añade `type="button"` al botón `Mostrar pista` para evitar que envíe el formulario.
   - **initialCode**:
```html
<form action="/seguridad" method="post">
  <input id="clave-actual" type="password" placeholder="Contraseña actual">
  <button>Mostrar pista</button>
  <button type="submit">Actualizar</button>
</form>
```
   - **expectedOutput**:
```text
DOM verificado: label[for="clave-actual"] | input#clave-actual[type="password"][name="clave"] | button[0][type="button"] | button[1][type="submit"]
```
   - **Validación**: `mustContain`: `["<label for=\"clave-actual\">Contraseña actual</label>", "name=\"clave\"", "<button type=\"button\">Mostrar pista</button>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que ambos botones tengan atributo `type` explícito y el input tenga `name="clave"`.
   - **hint**: Añade `<label for="clave-actual">Contraseña actual</label>`, inserta `name="clave"` en `<input>` y añade `type="button"` al primer `<button>`.

4. **`html-u4-l1-ex4` — Registro compacto de cuenta**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar campos `text`, `email` y `password` con `label`/`id`/`name` únicos y acciones claras dentro de `<main>`.
   - **Enunciado**: Dentro de `<main>`, crea `<h1>Crear cuenta</h1>` y un `<form action="/registro" method="post">` con tres campos correctamente etiquetados: `alias` (`id="reg-alias"`, `name="alias"`, `type="text"`, etiqueta `Alias público`), `correo` (`id="reg-correo"`, `name="correo"`, `type="email"`, etiqueta `Correo de contacto`) y `clave` (`id="reg-clave"`, `name="clave"`, `type="password"`, etiqueta `Contraseña`), más un `<button type="submit">Registrar</button>`.
   - **initialCode**:
```html
<main>
  <h1>Crear cuenta</h1>
  <!-- Crea el formulario de registro aquí -->
</main>
```
   - **expectedOutput**:
```text
DOM verificado: main > h1 | form > 3 pares label/input con id únicos y name definidos | button[type="submit"]="Registrar"
```
   - **Validación**: `mustContain`: `["for=\"reg-alias\"", "for=\"reg-correo\"", "for=\"reg-clave\"", "type=\"text\"", "type=\"email\"", "type=\"password\"", "type=\"submit\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica 3 `<label>` emparejados con 3 `<input>` de `id` único y 1 `<button type="submit">`.
   - **hint**: Envuelve cada par `<label>` + `<input>` en un `<div>` o `<p>` dentro del `<form>` para orden visual sin perder la relación `for`/`id`.

---

#### Lección U4-L02: Controles tipados de entrada

- **Código**: `U4-L02`
- **Título**: Controles tipados de entrada
- **xpReward**: 160
- **Duración estimada**: 15 min
- **Prerequisito**: `U4-L01`

##### Objetivo pedagógico
Seleccionar controles de entrada HTML5 especializados (`number`, `date`, `range`, `checkbox`, `radio`), agrupar botones de radio mediante un `name` compartido con `value` distinto y activar sugerencias seguras del navegador con `autocomplete`.

##### Contexto práctico
Pedir una fecha con `type="text"` obliga a adivinar si escribir `05/03/2026` o `2026-03-05`, y olvidar compartir el atributo `name` en un grupo de opciones `radio` permite marcar varias respuestas mutuamente excluyentes a la vez.

##### Teoría detallada
HTML5 incorpora tipos de `<input>` que adaptan el widget del navegador y simplifican el ingreso de datos:
- **`type="number"`**: acepta valores numéricos y admite límites `min`, `max` y saltos `step` (por ejemplo, `step="0.5"`).
- **`type="date"`**: presenta un selector de calendario nativo y normaliza el valor interno al formato ISO `YYYY-MM-DD`.
- **`type="range"`**: deslizador numérico continuo entre `min` y `max` (ideal cuando importa la aproximación visual y se muestra su etiqueta clara).
- **`type="checkbox"`**: casilla de verificación independiente para opciones binarias o de selección múltiple (admite el atributo booleano `checked` para aparecer marcada al inicio).
- **`type="radio"`**: selección **única y excluyente** dentro de un grupo. Todos los radios de la misma pregunta **deben compartir exactamente el mismo `name`**, pero tener distinto **`id`** (para su `<label for>`) y distinto **`value`** (para identificar la opción elegida al enviar).

Adicionalmente, el atributo **`autocomplete`** (por ejemplo `autocomplete="name"`, `autocomplete="email"`, `autocomplete="tel"` o `autocomplete="postal-code"`) mejora la accesibilidad cognitiva y permite al navegador rellenar datos habituales con precisión.

##### Comparación / Errores comunes (`comparison`)
- **Dar `name` distintos a botones `radio` de la misma pregunta**: convierte el grupo excluyente en botones imposibles de desmarcar entre sí.
- **Usar el mismo `id` en todos los `radio` porque comparten `name`**: rompe todos los `<label for>`; el `name` se repite en el grupo, pero el `id` siempre debe ser único por elemento.
- **Omitir `value` en `checkbox` o `radio`**: el navegador enviará el texto genérico `"on"`, perdiendo qué opción fue seleccionada.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Selector numérico/calendario (`number` / `date` / `range`)**: restringe el rango (`min`, `max`, `step`) de forma nativa.
2. **Casilla múltiple (`checkbox`)**: cada casilla opera de manera independiente con su `name` y `value`.
3. **Grupo excluyente (`radio`)**: compartir `name="envio"` enlaza las opciones en un único conjunto lógico mientras `id` distingue cada `<label>`.
4. **Autocompletado (`autocomplete`)**: expone la intención semántica del campo al gestor del navegador.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u4-l2-example-1`) — Selección excluyente con `radio` y casilla `checkbox`**
Grupo de método de envío con `name` compartido y casilla de aceptación con `value`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Preferencias de Envío</title>
</head>
<body>
  <form action="/pedido" method="post">
    <p>Modalidad de entrega:</p>
    <input id="envio-estandar" name="modalidad" type="radio" value="estandar" checked>
    <label for="envio-estandar">Estándar (3-5 días)</label>

    <input id="envio-urgente" name="modalidad" type="radio" value="urgente">
    <label for="envio-urgente">Urgente (24 horas)</label>

    <div>
      <input id="aviso-sms" name="notificaciones" type="checkbox" value="sms">
      <label for="aviso-sms">Recibir aviso por SMS</label>
    </div>
    <button type="submit">Confirmar</button>
  </form>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: radio[name="modalidad"]=2 (id únicos: envio-estandar[checked], envio-urgente) | checkbox#aviso-sms[value="sms"]
```

**Ejemplo 2 (`html-u4-l2-example-2`) — Fecha, rango, número y `autocomplete`**
Reserva de cita con calendario nativo, cantidad acotada y deslizador de prioridad.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Reserva de Taller</title>
</head>
<body>
  <form action="/reserva" method="post">
    <label for="titular">Nombre completo</label>
    <input id="titular" name="titular" type="text" autocomplete="name">

    <label for="fecha-cita">Fecha</label>
    <input id="fecha-cita" name="fecha" type="date" min="2026-01-01">

    <label for="asistentes">Plazas</label>
    <input id="asistentes" name="plazas" type="number" min="1" max="5" step="1" value="1">

    <label for="nivel-volumen">Nivel de audio</label>
    <input id="nivel-volumen" name="volumen" type="range" min="0" max="100" step="10">
  </form>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: input#titular[autocomplete="name"] | input#fecha-cita[type="date"] | input#asistentes[type="number"][min="1"][max="5"] | input#nivel-volumen[type="range"]
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u4-l2-ex1` — Selector numérico y fecha acotados**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Configurar `type="number"` con `min`/`max` y `type="date"`.
   - **Enunciado**: Completa el formulario agregando un campo para edad/entradas con `id="entradas"`, `name="entradas"`, `type="number"`, `min="1"`, `max="8"`, y un campo de fecha con `id="fecha-visita"`, `name="fecha"`, `type="date"`, ambos con su `<label for>` correspondiente.
   - **initialCode**:
```html
<form action="/visita" method="post">
  <!-- Agrega entradas (number) y fecha-visita (date) con sus label -->
</form>
```
   - **expectedOutput**:
```text
DOM verificado: label[for="entradas"] -> input#entradas[type="number"][min="1"][max="8"] | label[for="fecha-visita"] -> input#fecha-visita[type="date"]
```
   - **Validación**: `mustContain`: `["for=\"entradas\"", "type=\"number\"", "min=\"1\"", "max=\"8\"", "for=\"fecha-visita\"", "type=\"date\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica los dos pares `label`/`input` y atributos `name` no vacíos.
   - **hint**: Escribe primero `<label for="entradas">Entradas</label>` y su `<input>`, y luego el de `fecha-visita`.

2. **`html-u4-l2-ex2` — Grupo excluyente de radio botones**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Agrupar tres opciones `type="radio"` bajo el mismo `name` con `id` y `value` distintos.
   - **Enunciado**: Crea tres botones `radio` para elegir formato de archivo bajo `name="formato"`: `PDF` (`id="fmt-pdf"`, `value="pdf"`, preseleccionado con `checked`), `CSV` (`id="fmt-csv"`, `value="csv"`) y `JSON` (`id="fmt-json"`, `value="json"`), cada uno con su `<label for>` exacto.
   - **initialCode**:
```html
<form action="/exportar" method="get">
  <p>Elige formato:</p>
  <!-- Agrega los 3 radio botones y sus labels -->
</form>
```
   - **expectedOutput**:
```text
DOM verificado: input[type="radio"][name="formato"]=3 | ids distintos (fmt-pdf[checked], fmt-csv, fmt-json) | labels=3
```
   - **Validación**: `mustContain`: `["type=\"radio\"", "name=\"formato\"", "id=\"fmt-pdf\"", "value=\"pdf\"", "checked", "id=\"fmt-csv\"", "id=\"fmt-json\""]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba que los 3 radios compartan `name="formato"` y tengan `id` y `value` únicos.
   - **hint**: Repite `name="formato"` en los tres `<input type="radio">`, cambiando únicamente `id` y `value` en cada uno.

3. **`html-u4-l2-ex3` — Corregir radios desconectados e `id` duplicado**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar `name` diferentes en un grupo radio y reparar `id` repetidos.
   - **Enunciado**: Este grupo de radios falla por partida doble: tiene `name` distintos (`tema1` y `tema2`) e `id` repetido (`id="opcion"`). Corrígelo haciendo que ambos compartan `name="tema"`, asignando `id="tema-claro"` al primero y `id="tema-oscuro"` al segundo, actualizando el `for` de ambos `<label>`.
   - **initialCode**:
```html
<form action="/preferencias" method="post">
  <input id="opcion" name="tema1" type="radio" value="claro">
  <label for="opcion">Tema claro</label>

  <input id="opcion" name="tema2" type="radio" value="oscuro">
  <label for="opcion">Tema oscuro</label>
</form>
```
   - **expectedOutput**:
```text
DOM verificado: radio[name="tema"]=2 | id="tema-claro" + label[for="tema-claro"] | id="tema-oscuro" + label[for="tema-oscuro"]
```
   - **Validación**: `mustContain`: `["name=\"tema\"", "id=\"tema-claro\"", "for=\"tema-claro\"", "id=\"tema-oscuro\"", "for=\"tema-oscuro\""]` | `mustNotContain`: `["id=\"opcion\"", "name=\"tema1\"", "name=\"tema2\""]` | `hiddenValidation`: confirma unicidad de todos los `id` y `name="tema"` compartido.
   - **hint**: Cambia `tema1` y `tema2` por `tema`, y diferencia `id` y `for` en `tema-claro` y `tema-oscuro`.

4. **`html-u4-l2-ex4` — Panel de filtros con `range`, `checkbox` y `autocomplete`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar entrada textual con `autocomplete`, deslizador `range`, casilla `checkbox` y radios en un mismo formulario.
   - **Enunciado**: Construye un `<form action="/filtro" method="get">` con: texto `id="ciudad"` (`name="ciudad"`, `autocomplete="address-level2"`), deslizador `id="distancia"` (`name="distancia"`, `type="range"`, `min="5"`, `max="50"`, `step="5"`), casilla `id="solo-abiertos"` (`name="abiertos"`, `type="checkbox"`, `value="si"`), y botón `<button type="submit">Aplicar</button>`, todos con su `<label for>` correspondiente.
   - **initialCode**:
```html
<form action="/filtro" method="get">
  <!-- Construye los tres controles etiquetados y el botón submit -->
</form>
```
   - **expectedOutput**:
```text
DOM verificado: input#ciudad[autocomplete="address-level2"] | input#distancia[type="range"][min="5"][max="50"][step="5"] | input#solo-abiertos[type="checkbox"][value="si"] | 3 labels | button[type="submit"]
```
   - **Validación**: `mustContain`: `["autocomplete=\"address-level2\"", "type=\"range\"", "min=\"5\"", "max=\"50\"", "step=\"5\"", "type=\"checkbox\"", "value=\"si\"", "type=\"submit\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica 3 `<label>` conectados a sus respectivos `id`.
   - **hint**: Asegúrate de que cada `<input>` tenga su `<label for="...">` haciendo referencia exacta a su `id`.

---

#### Lección U4-L03: Selectores, áreas de texto y sugerencias

- **Código**: `U4-L03`
- **Título**: Selectores, áreas de texto y sugerencias
- **xpReward**: 160
- **Duración estimada**: 14 min
- **Prerequisito**: `U4-L02`

##### Objetivo pedagógico
Capturar listas cerradas mediante `<select>`, `<optgroup>` y `<option>`, textos largos multilínea con `<textarea>` y sugerencias autocompletables no restrictivas con `<datalist>`.

##### Contexto práctico
No todas las respuestas caben en un `<input>` de una línea: un comentario extenso necesita un área multilínea redimensionable (`<textarea>`), una selección cerrada de país o departamento requiere `<select>` agrupado por categorías (`<optgroup>`), y un campo donde el usuario puede elegir una sugerencia o escribir una propia se resuelve limpiamente con `<datalist>`.

##### Teoría detallada
Además de `<input>`, HTML5 ofrece tres controles fundamentales de formulario:
1. **`<select>`**: menú desplegable de opciones cerradas. Cada alternativa es un **`<option value="...">Texto visible</option>`**. Cuando la lista es larga, puedes agrupar opciones relacionadas dentro de **`<optgroup label="Nombre del grupo">`**. Para exigir una elección consciente inicial, suele ponerse un primer `<option value="">Selecciona una opción</option>`.
2. **`<textarea>`**: caja de texto multilínea. A diferencia de `<input>`, **tiene etiqueta de apertura y cierre** (`<textarea id="..." name="..." rows="4" cols="40"></textarea>`), y su valor por defecto va entre las etiquetas (no en un atributo `value`).
3. **`<datalist>`**: lista de sugerencias vinculada a un `<input>` mediante **`list="id-datalist"`**. Mientras `<select>` obliga a elegir únicamente una opción de la lista, `<datalist>` propone valores frecuentes dejando libertad para escribir otro texto distinto.

##### Comparación / Errores comunes (`comparison`)
- **Escribir `<textarea value="Hola" />` como etiqueta vacía**: `<textarea>` ignora el atributo `value` y requiere cierre `</textarea>` explícito; el texto inicial va dentro.
- **Confundir `<select>` con `<datalist>`**: usa `<select>` cuando el usuario solo puede elegir opciones válidas de tu catálogo; usa `<input list="...">` + `<datalist>` cuando ofreces sugerencias abiertas.
- **Omitir `value` en `<option>`**: si omites `value`, se enviará el texto visible completo en lugar de un código corto limpio (por ejemplo `value="es"` frente a `"España"`).

##### Visualización interactiva (`ConceptVisualizer`)
1. **Desplegable agrupado (`<select>` + `<optgroup>`)**: organiza opciones en categorías no seleccionables (`label`) y opciones con `value`.
2. **Entrada multilínea (`<textarea>`)**: abre un área dimensionada por `rows`/`cols` asociada a su `<label for>`.
3. **Vínculo `list` ↔ `datalist`**: `<input list="ciudades">` consulta los `<option>` de `<datalist id="ciudades">` sin restringir escritura libre.
4. **Lectura de valores**: al enviar, `<select>` entrega el `value` del `<option>` activo y `<textarea>` entrega el texto completo contenido.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u4-l3-example-1`) — Selector con categorías y área de comentario**
Formulario de soporte técnico con `<select>` agrupado en `<optgroup>` y `<textarea>` dimensionado.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Soporte Técnico</title>
</head>
<body>
  <form action="/ticket" method="post">
    <label for="categoria">Área de consulta</label>
    <select id="categoria" name="categoria">
      <option value="">Selecciona un tema</option>
      <optgroup label="Cuenta">
        <option value="acceso">Acceso y contraseña</option>
        <option value="perfil">Datos de perfil</option>
      </optgroup>
      <optgroup label="Plataforma">
        <option value="editor">Editor de código</option>
      </optgroup>
    </select>

    <label for="detalle">Descripción</label>
    <textarea id="detalle" name="detalle" rows="4" cols="40"></textarea>
    <button type="submit">Enviar consulta</button>
  </form>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: select#categoria > optgroup=2 + option=4 | textarea#detalle[rows="4"][cols="40"] | 2 labels asociados
```

**Ejemplo 2 (`html-u4-l3-example-2`) — Sugerencias abiertas con `<datalist>`**
Campo de lenguaje favorito que sugiere opciones comunes mediante `<datalist>` permitiendo valores personalizados.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Encuesta Técnica</title>
</head>
<body>
  <form action="/encuesta" method="post">
    <label for="lenguaje-fav">Lenguaje principal</label>
    <input id="lenguaje-fav" name="lenguaje" type="text" list="lista-lenguajes">
    <datalist id="lista-lenguajes">
      <option value="HTML"></option>
      <option value="Python"></option>
      <option value="Rust"></option>
    </datalist>
    <button type="submit">Guardar</button>
  </form>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: input#lenguaje-fav[list="lista-lenguajes"] | datalist#lista-lenguajes > option=3
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u4-l3-ex1` — Desplegable de países con `value` cortos**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Crear un `<select>` etiquetado con `<option value="...">` y una opción vacía inicial.
   - **Enunciado**: Crea un `<label for="pais">País</label>` y un `<select id="pais" name="pais">` con cuatro `<option>`: vacío (`value=""`, texto `Elige un país`), `value="es"` (`España`), `value="mx"` (`México`) y `value="co"` (`Colombia`).
   - **initialCode**:
```html
<form action="/perfil" method="post">
  <!-- Agrega label y select con sus 4 option -->
</form>
```
   - **expectedOutput**:
```text
DOM verificado: label[for="pais"] -> select#pais[name="pais"] > option=4 (values: "", "es", "mx", "co")
```
   - **Validación**: `mustContain`: `["<label for=\"pais\">", "<select id=\"pais\" name=\"pais\">", "value=\"\"", "value=\"es\"", "value=\"mx\"", "value=\"co\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica exactamente 4 `<option>` dentro de `<select>`.
   - **hint**: Cada alternativa se escribe como `<option value="codigo">Nombre</option>` dentro de `<select>`.

2. **`html-u4-l3-ex2` — Agrupar opciones con `<optgroup>`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Organizar un `<select>` en dos grupos temáticos con `<optgroup label="...">`.
   - **Enunciado**: Organiza el `<select id="curso" name="curso">` agrupando `HTML` (`value="html"`) y `CSS` (`value="css"`) dentro de `<optgroup label="Web">`, y `Python` (`value="py"`) y `SQL` (`value="sql"`) dentro de `<optgroup label="Datos">`.
   - **initialCode**:
```html
<label for="curso">Curso de interés</label>
<select id="curso" name="curso">
  <!-- Agrega los dos optgroup aquí -->
</select>
```
   - **expectedOutput**:
```text
DOM verificado: select#curso > optgroup[label="Web"](2 option) + optgroup[label="Datos"](2 option)
```
   - **Validación**: `mustContain`: `["<optgroup label=\"Web\">", "<optgroup label=\"Datos\">", "value=\"html\"", "value=\"sql\""]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma exactamente 2 `<optgroup>` y 2 `<option>` dentro de cada uno.
   - **hint**: Coloca los `<option>` directamente dentro de cada `<optgroup label="...">...</optgroup>`.

3. **`html-u4-l3-ex3` — Corregir `<textarea>` autocerrado y conectar `<datalist>`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el cierre inválido de `<textarea>` con atributo `value` y enlazar `input[list]` con `datalist[id]`.
   - **Enunciado**: Repara este bloque: convierte `<textarea ... value="Sin notas" />` en `<textarea id="notas" name="notas" rows="3">Sin notas</textarea>`, y corrige el atributo `list` del input `navegador` para que apunte al `id="navegadores"` del `<datalist>`.
   - **initialCode**:
```html
<form action="/reporte" method="post">
  <label for="navegador">Navegador</label>
  <input id="navegador" name="navegador" type="text" list="browser">
  <datalist id="navegadores">
    <option value="Firefox"></option>
    <option value="Chrome"></option>
  </datalist>

  <label for="notas">Observaciones</label>
  <textarea id="notas" name="notas" rows="3" value="Sin notas" />
</form>
```
   - **expectedOutput**:
```text
DOM verificado: input#navegador[list="navegadores"] -> datalist#navegadores | textarea#notas="Sin notas" (sin atributo value)
```
   - **Validación**: `mustContain`: `["list=\"navegadores\"", "<textarea id=\"notas\" name=\"notas\" rows=\"3\">Sin notas</textarea>"]` | `mustNotContain`: `["value=\"Sin notas\"", "list=\"browser\""]` | `hiddenValidation`: comprueba texto interior `"Sin notas"` en `<textarea>` y coincidencia `list` ↔ `datalist.id`.
   - **hint**: `<textarea>` no puede autocerrarse con `/>` ni usar `value=`; pon `Sin notas` entre `>` y `</textarea>`.

4. **`html-u4-l3-ex4` — Formulario editorial de reseña**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `<select>` con `<optgroup>`, `<input list>` + `<datalist>` y `<textarea>` en un formulario completo.
   - **Enunciado**: Crea un `<form action="/resena" method="post">` con: 1) `<label for="tipo-obra">Formato</label>` y `<select id="tipo-obra" name="tipo">` con `<optgroup label="Impreso"><option value="libro">Libro</option></optgroup>` y `<optgroup label="Digital"><option value="ebook">Ebook</option></optgroup>`; 2) `<label for="editorial">Editorial</label>`, `<input id="editorial" name="editorial" type="text" list="editoriales">` y `<datalist id="editoriales">` con `Alianza` y `Anagrama`; 3) `<label for="comentario">Reseña</label>` y `<textarea id="comentario" name="comentario" rows="5"></textarea>`; 4) `<button type="submit">Publicar</button>`.
   - **initialCode**:
```html
<form action="/resena" method="post">
  <!-- Construye select, input+datalist, textarea y submit -->
</form>
```
   - **expectedOutput**:
```text
DOM verificado: select#tipo-obra(2 optgroup) | input#editorial[list="editoriales"] -> datalist#editoriales(2 option) | textarea#comentario[rows="5"] | 3 labels | button[type="submit"]
```
   - **Validación**: `mustContain`: `["<select id=\"tipo-obra\"", "<optgroup label=\"Impreso\">", "<optgroup label=\"Digital\">", "list=\"editoriales\"", "<datalist id=\"editoriales\">", "<textarea id=\"comentario\"", "type=\"submit\""]` | `mustNotContain`: `[]` | `hiddenValidation`: valida presencia de los 3 controles etiquetados y el botón de envío.
   - **hint**: Verifica que `id` de `<datalist>` sea `editoriales`, idéntico al atributo `list` del `<input>`.

---

#### Lección U4-L04: Agrupación accesible y validación declarativa

- **Código**: `U4-L04`
- **Título**: Agrupación accesible y validación declarativa
- **xpReward**: 180
- **Duración estimada**: 16 min
- **Prerequisito**: `U4-L03`

##### Objetivo pedagógico
Agrupar controles relacionados con `<fieldset>` y `<legend>`, aplicar reglas nativas de validación HTML5 (`required`, `minlength`, `maxlength`, `min`, `max`, `pattern`) y asociar textos de ayuda o formato mediante `aria-describedby`.

##### Contexto práctico
Un grupo de opciones como "Dirección de envío" o "Método de pago" carece de contexto si un lector de pantalla solo lee "Calle" o "Tarjeta" sin anunciar a qué bloque pertenece. Además, validar campos obligatorios y formatos directamente en HTML previene envíos vacíos incluso antes de ejecutar lógica adicional.

##### Teoría detallada
Para estructurar y validar formularios sin complejidad innecesaria, HTML5 ofrece dos pilares:
1. **Agrupación con `<fieldset>` y `<legend>`**:
   - **`<fieldset>`** agrupa controles que forman una unidad temática (datos personales, grupo de `radio` o `checkbox`).
   - **`<legend>`** debe ser el **primer hijo directo** de `<fieldset>` y actúa como título accesible de todo el grupo. Cuando un usuario entra al primer campo dentro del `<fieldset>`, el lector de pantalla anuncia la `<legend>` seguida de la `<label>` del campo.
2. **Validación declarativa nativa**:
   - **`required`**: impide enviar el formulario si el campo está vacío (o si no se eligió una opción en un `radio` o `<select>`).
   - **`minlength` / `maxlength`**: exigen longitud mínima o máxima de caracteres en entradas de texto o contraseñas.
   - **`min` / `max`**: validan límites numéricos o de fecha.
   - **`pattern="..."`**: evalúa una expresión regular contra el valor completo del campo (por ejemplo, `pattern="[A-Z]{3}-[0-9]{4}"` para un código). Siempre acompaña `pattern` con una indicación visible de formato para el usuario.
3. **Texto de ayuda asociado (`aria-describedby`)**: conecta un `<input>` con un `<p id="ayuda-codigo">` o `<span>` explicativo (`aria-describedby="ayuda-codigo"`), haciendo que la tecnología de asistencia lea el formato requerido tras la etiqueta del campo.

##### Comparación / Errores comunes (`comparison`)
- **Usar un `<h3>` en lugar de `<legend>` dentro de `<fieldset>`**: el `<h3>` no se vincula automáticamente como nombre accesible del grupo en las tecnologías de asistencia.
- **Usar `pattern` sin explicar el formato esperado**: el navegador solo dirá que no coincide con el formato pedido, frustrando al usuario; usa un texto visible enlazado con `aria-describedby` (y opcionalmente `title`).
- **Poner `required` en cada `<checkbox>` de una lista de intereses**: obliga a marcar *todas* las casillas en vez de al menos una.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Agrupación (`<fieldset>` + `<legend>`)**: crea un contexto compartido para todos los controles contenidos.
2. **Texto de soporte (`aria-describedby`)**: enlaza el `<input>` con las instrucciones de formato ubicadas debajo.
3. **Evaluación nativa de restricciones**: al pulsar `submit`, el navegador verifica `required`, `minlength`, `min`/`max` y `pattern`.
4. **Bloqueo o envío**: si alguna regla falla, el foco se mueve al primer campo inválido con mensaje nativo; si todas pasan, el formulario se envía.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u4-l4-example-1`) — Grupo de radios en `<fieldset>` y código con `pattern`**
Uso combinado de `<fieldset>`/`<legend>`, validación `required`, `pattern` y ayuda vinculada con `aria-describedby`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Alta de Licencia</title>
</head>
<body>
  <form action="/alta" method="post">
    <fieldset>
      <legend>Tipo de modalidad</legend>
      <input id="mod-individual" name="modalidad" type="radio" value="individual" required>
      <label for="mod-individual">Individual</label>
      <input id="mod-equipo" name="modalidad" type="radio" value="equipo">
      <label for="mod-equipo">Equipo</label>
    </fieldset>

    <div>
      <label for="codigo-inv">Código de invitación</label>
      <input id="codigo-inv" name="codigo" type="text" required pattern="[A-Z]{3}-[0-9]{3}" aria-describedby="ayuda-codigo">
      <p id="ayuda-codigo">Formato requerido: tres letras mayúsculas, guion y tres dígitos (ej. ABC-123).</p>
    </div>
    <button type="submit">Activar</button>
  </form>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: fieldset > legend:first-child="Tipo de modalidad" | radio[required] | input#codigo-inv[required][pattern="[A-Z]{3}-[0-9]{3}"][aria-describedby="ayuda-codigo"] -> p#ayuda-codigo
```

**Ejemplo 2 (`html-u4-l4-example-2`) — Validación de longitud y límites numéricos**
Formulario con `minlength`, `maxlength`, `min`, `max` y ayuda accesible.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Configuración de Acceso</title>
</head>
<body>
  <form action="/config" method="post">
    <fieldset>
      <legend>Credenciales y cupo</legend>
      <label for="usuario-cfg">Alias</label>
      <input id="usuario-cfg" name="alias" type="text" required minlength="4" maxlength="16" aria-describedby="ayuda-alias">
      <p id="ayuda-alias">Entre 4 y 16 caracteres.</p>

      <label for="sesiones-cfg">Sesiones máximas</label>
      <input id="sesiones-cfg" name="sesiones" type="number" required min="1" max="10">
    </fieldset>
    <button type="submit">Guardar cambios</button>
  </form>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: fieldset > legend="Credenciales y cupo" | input#usuario-cfg[required][minlength="4"][maxlength="16"][aria-describedby="ayuda-alias"] | input#sesiones-cfg[min="1"][max="10"]
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u4-l4-ex1` — Envolver grupo en `<fieldset>` y `<legend>`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Agrupar un conjunto de controles relacionados con `<fieldset>` y su `<legend>` como primer hijo.
   - **Enunciado**: Reemplaza el `<div>` y el `<p>Preferencias de contacto</p>` por un `<fieldset>` cuya primera etiqueta sea `<legend>Preferencias de contacto</legend>`, manteniendo dentro las dos casillas de verificación y sus etiquetas.
   - **initialCode**:
```html
<form action="/contacto" method="post">
  <div>
    <p>Preferencias de contacto</p>
    <input id="via-email" name="via" type="checkbox" value="email">
    <label for="via-email">Correo electrónico</label>
    <input id="via-tel" name="via" type="checkbox" value="telefono">
    <label for="via-tel">Teléfono</label>
  </div>
</form>
```
   - **expectedOutput**:
```text
DOM verificado: form > fieldset > legend:first-child="Preferencias de contacto" | input[type="checkbox"]=2 | div=0
```
   - **Validación**: `mustContain`: `["<fieldset>", "<legend>Preferencias de contacto</legend>", "</fieldset>"]` | `mustNotContain`: `["<div>", "<p>Preferencias de contacto</p>"]` | `hiddenValidation`: verifica que `<legend>` sea el primer hijo de `<fieldset>`.
   - **hint**: Cambia `<div>...</div>` por `<fieldset>...</fieldset>` y `<p>...</p>` por `<legend>...</legend>`.

2. **`html-u4-l4-ex2` — Reglas de longitud y patrón con `aria-describedby`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `required`, `minlength` y `aria-describedby` en un campo de contraseña.
   - **Enunciado**: En el campo `#nueva-clave`, añade los atributos `required`, `minlength="8"`, `maxlength="32"` y `aria-describedby="regla-clave"` para conectarlo con el párrafo de ayuda ya existente.
   - **initialCode**:
```html
<form action="/clave" method="post">
  <label for="nueva-clave">Nueva contraseña</label>
  <input id="nueva-clave" name="clave" type="password">
  <p id="regla-clave">Debe tener entre 8 y 32 caracteres.</p>
  <button type="submit">Cambiar</button>
</form>
```
   - **expectedOutput**:
```text
DOM verificado: input#nueva-clave[required][minlength="8"][maxlength="32"][aria-describedby="regla-clave"] -> p#regla-clave
```
   - **Validación**: `mustContain`: `["required", "minlength=\"8\"", "maxlength=\"32\"", "aria-describedby=\"regla-clave\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el valor de `aria-describedby` coincida con `id="regla-clave"`.
   - **hint**: Agrega los cuatro atributos directamente dentro de la etiqueta `<input id="nueva-clave" ...>`.

3. **`html-u4-l4-ex3` — Corregir `legend` mal ubicada y validar código postal**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Mover `<legend>` como primer hijo de `<fieldset>` y corregir un `pattern` de 5 dígitos.
   - **Enunciado**: Mueve `<legend>Dirección de envío</legend>` al inicio dentro de `<fieldset>`, haz obligatorio el campo `cp` (`required`), corrige su expresión regular a `pattern="[0-9]{5}"` (5 dígitos exactos) y enlázalo con `<p id="ayuda-cp">` mediante `aria-describedby="ayuda-cp"`.
   - **initialCode**:
```html
<form action="/envio" method="post">
  <fieldset>
    <label for="cp">Código postal</label>
    <input id="cp" name="cp" type="text" pattern="[a-z]+">
    <p id="ayuda-cp">Introduce 5 dígitos numéricos.</p>
    <legend>Dirección de envío</legend>
  </fieldset>
  <button type="submit">Continuar</button>
</form>
```
   - **expectedOutput**:
```text
DOM verificado: fieldset > legend:first-child="Dirección de envío" | input#cp[required][pattern="[0-9]{5}"][aria-describedby="ayuda-cp"]
```
   - **Validación**: `mustContain`: `["<legend>Dirección de envío</legend>", "required", "pattern=\"[0-9]{5}\"", "aria-describedby=\"ayuda-cp\""]` | `mustNotContain`: `["pattern=\"[a-z]+\""]` | `hiddenValidation`: verifica que `legend` sea el primer hijo dentro de `fieldset`.
   - **hint**: Sube `<legend>Dirección de envío</legend>` justo debajo de `<fieldset>` y actualiza los atributos de `#cp`.

4. **`html-u4-l4-ex4` — Formulario de inscripción validado de extremo a extremo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Construir un formulario completo con dos `<fieldset>`, validación nativa múltiple (`required`, `min`, `max`, `pattern`) y `aria-describedby`.
   - **Enunciado**: Crea un `<form action="/inscripcion" method="post">` con dos `<fieldset>`: el primero con `<legend>Datos de participante</legend>`, `<label for="doc-id">Identificador</label>`, `<input id="doc-id" name="doc" type="text" required pattern="[A-Z]{2}[0-9]{4}" aria-describedby="fmt-doc">` y `<p id="fmt-doc">Dos letras mayúsculas y cuatro números (ej. AB1234).</p>`; el segundo con `<legend>Asistencia</legend>`, `<label for="edad-part">Edad</label>`, `<input id="edad-part" name="edad" type="number" required min="16" max="99">`, más `<button type="submit">Enviar solicitud</button>`.
   - **initialCode**:
```html
<form action="/inscripcion" method="post">
  <!-- Construye los dos fieldset completos y el botón submit -->
</form>
```
   - **expectedOutput**:
```text
DOM verificado: fieldset=2 (cada uno con legend:first-child) | input#doc-id[required][pattern="[A-Z]{2}[0-9]{4}"][aria-describedby="fmt-doc"] | input#edad-part[type="number"][required][min="16"][max="99"] | button[type="submit"]
```
   - **Validación**: `mustContain`: `["<legend>Datos de participante</legend>", "pattern=\"[A-Z]{2}[0-9]{4}\"", "aria-describedby=\"fmt-doc\"", "<legend>Asistencia</legend>", "min=\"16\"", "max=\"99\"", "type=\"submit\""]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma 2 `fieldset` cada uno con `legend` primero, y todos los atributos de validación.
   - **hint**: Recuerda incluir `required` en ambos `<input>` y verificar que cada `<legend>` sea el primer hijo de su `<fieldset>`.

---

#### Examen de la Unidad 4: Formularios modernos y validación nativa

- **Título**: Evaluación: Formularios modernos y validación nativa
- **Descripción**: Valida el dominio de formularios accesibles en HTML5: asociación `label`/`id`, atributo `name`, tipos de entrada (`email`, `number`, `date`, `range`, `checkbox`, `radio`), controles `<select>`/`<textarea>`/`<datalist>`, agrupación con `<fieldset>`/`<legend>`, validación declarativa y `aria-describedby`.
- **passingScore**: 70
- **xpReward**: 260
- **Prerequisito**: `U4-L04`

##### Parte 1 — Teoría (6 preguntas)

1. **`html-u4-q1`** *(Tema: Vínculo `label` y `placeholder`)*
   - **Enunciado**: ¿Por qué no debes usar el atributo `placeholder` como sustituto de `<label>` en un campo de formulario?
   - **Opciones**:
     - `A`: Porque `placeholder` impide enviar el formulario mediante `POST`.
     - `B`: Porque `placeholder` desaparece al escribir y no sustituye a una etiqueta accesible persistente asociada con `for`/`id`.
     - `C`: Porque `<label>` solo funciona cuando el campo es `type="password"`.
     - `D`: Porque `placeholder` borra el atributo `name` del control.
   - **Respuesta correcta**: `B`
   - **Explicación**: El `placeholder` se oculta en cuanto el usuario comienza a teclear y no provee un nombre accesible fiable ni amplía el área clicable como `<label for>`.

2. **`html-u4-q2`** *(Tema: Comportamiento por defecto de `<button>`)*
   - **Enunciado**: Dentro de un `<form>`, ¿qué ocurre si colocas `<button>Ayuda</button>` sin especificar el atributo `type`?
   - **Opciones**:
     - `A`: El navegador no renderiza el botón.
     - `B`: Actúa automáticamente como `type="reset"`.
     - `C`: Actúa por defecto como `type="submit"` e intenta enviar el formulario al hacer clic.
     - `D`: Se convierte en un enlace `<a>` hacia la página principal.
   - **Respuesta correcta**: `C`
   - **Explicación**: El tipo predeterminado de `<button>` dentro de `<form>` es `submit`; cualquier botón que no deba enviar el formulario debe declarar `type="button"`.

3. **`html-u4-q3`** *(Tema: Agrupación de botones `radio`)*
   - **Enunciado**: Para lograr que tres opciones `type="radio"` sean mutuamente excluyentes (solo una seleccionable a la vez) manteniendo etiquetas accesibles individuales, ¿cómo debes configurar `name` e `id`?
   - **Opciones**:
     - `A`: Todos deben compartir el mismo `name`, pero cada uno debe tener un `id` único vinculado a su `<label for>`.
     - `B`: Todos deben tener el mismo `id` y distinto `name`.
     - `C`: Ninguno debe llevar `name` ni `value`.
     - `D`: Deben declararse como `type="checkbox"` con `checked`.
   - **Respuesta correcta**: `A`
   - **Explicación**: El navegador agrupa los `radio` por igualdad de `name`, mientras que `id` debe ser único en todo el documento para que cada `<label for>` apunte a su radio exacto.

4. **`html-u4-q4`** *(Tema: `<select>` frente a `<datalist>`)*
   - **Enunciado**: ¿Qué diferencia funcional existe entre usar `<select>` y usar `<input list="...">` con `<datalist>`?
   - **Opciones**:
     - `A`: `<select>` solo permite fechas y `<datalist>` solo números.
     - `B`: `<datalist>` reemplaza la etiqueta `<form>` completa.
     - `C`: `<select>` restringe la elección a las opciones listadas, mientras que `<datalist>` ofrece sugerencias permitiendo al usuario escribir un valor propio.
     - `D`: `<select>` no admite etiquetas `<option>`.
   - **Respuesta correcta**: `C`
   - **Explicación**: `<select>` impone una lista cerrada de valores; `<datalist>` actúa como autocompletado flexible sobre un `<input>`.

5. **`html-u4-q5`** *(Tema: Valor inicial en `<textarea>`)*
   - **Enunciado**: ¿Dónde se escribe el contenido inicial de un elemento `<textarea>` en HTML5?
   - **Opciones**:
     - `A`: En el atributo `value="..."`.
     - `B`: Dentro de un `<option>` hijo.
     - `C`: En el atributo `pattern="..."`.
     - `D`: Entre las etiquetas `<textarea>...</textarea>`.
   - **Respuesta correcta**: `D`
   - **Explicación**: `<textarea>` no utiliza el atributo `value`; cualquier texto inicial se coloca como nodo de texto entre su etiqueta de apertura y su etiqueta de cierre.

6. **`html-u4-q6`** *(Tema: `<fieldset>`, `<legend>` y `aria-describedby`)*
   - **Enunciado**: ¿Cuál es la función de `<legend>` dentro de `<fieldset>` y cómo se diferencia de `aria-describedby`?
   - **Opciones**:
     - `A`: `<legend>` nombra todo el grupo de controles de `<fieldset>` (siendo su primer hijo), mientras `aria-describedby` enlaza un campo individual con una descripción o instrucción adicional.
     - `B`: `<legend>` oculta los errores de `required` y `aria-describedby` reemplaza al atributo `name`.
     - `C`: Ambos atributos se usan exclusivamente en tablas `<table>`.
     - `D`: `<legend>` solo puede colocarse dentro de `<head>`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `<legend>` provee el título accesible del conjunto dentro de `<fieldset>`, mientras `aria-describedby` asocia un mensaje complementario (como reglas de formato) a un control concreto.

##### Parte 2 — Práctica (3 retos integradores)

1. **`html-u4-p1` — Acceso con validación y botón secundario seguro**
   - **Enunciado**: Crea un `<form action="/acceso" method="post">` con: `<label for="usr-email">Correo</label>`, `<input id="usr-email" name="email" type="email" required autocomplete="email">`, `<label for="usr-pass">Clave</label>`, `<input id="usr-pass" name="pass" type="password" required minlength="8">`, `<button type="submit">Acceder</button>` y `<button type="button">Recuperar clave</button>`.
   - **initialCode**:
```html
<!-- Construye el formulario de acceso aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: input#usr-email[type="email"][required][autocomplete="email"] | input#usr-pass[type="password"][required][minlength="8"] | 2 labels | button[type="submit"] + button[type="button"]
```
   - **Validación**: `mustContain`: `["type=\"email\"", "autocomplete=\"email\"", "type=\"password\"", "minlength=\"8\"", "type=\"submit\"", "type=\"button\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que ambos inputs tengan `required` y su `<label for>` correspondiente.
   - **hint**: No olvides `type="button"` en el botón `Recuperar clave` para que no dispare el envío.

2. **`html-u4-p2` — Grupo de plan en `<fieldset>` y selector categorizado**
   - **Enunciado**: Construye un `<form action="/suscripcion" method="post">` que contenga: un `<fieldset>` con `<legend>Frecuencia de pago</legend>` y dos radios bajo `name="ciclo"` (`id="ciclo-mes"`, `value="mensual"`, `checked` y `id="ciclo-ano"`, `value="anual"`, con sus `<label for>`); y debajo un `<label for="moneda">Moneda</label>` con `<select id="moneda" name="moneda" required>` que incluya `<optgroup label="Principales"><option value="eur">EUR</option><option value="usd">USD</option></optgroup>`.
   - **initialCode**:
```html
<form action="/suscripcion" method="post">
  <!-- Agrega fieldset de radios y select categorizado -->
</form>
```
   - **expectedOutput**:
```text
DOM verificado: fieldset > legend:first-child="Frecuencia de pago" | radio[name="ciclo"]=2 | select#moneda[required] > optgroup[label="Principales"] > option=2
```
   - **Validación**: `mustContain`: `["<fieldset>", "<legend>Frecuencia de pago</legend>", "name=\"ciclo\"", "<select id=\"moneda\" name=\"moneda\" required>", "<optgroup label=\"Principales\">"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba `legend` primero en `fieldset`, 2 radios con `id` distintos y 2 opciones en `optgroup`.
   - **hint**: Mantén `name="ciclo"` idéntico en ambos radios y `id` distintos (`ciclo-mes` y `ciclo-ano`).

3. **`html-u4-p3` — Código de ticket con `pattern`, `datalist` y `textarea`**
   - **Enunciado**: Crea un `<form action="/soporte" method="post">` con: 1) `<label for="ref-orden">Referencia</label>`, `<input id="ref-orden" name="referencia" type="text" required pattern="ORD-[0-9]{4}" aria-describedby="ayuda-ref">` y `<p id="ayuda-ref">Usa el formato ORD-0000.</p>`; 2) `<label for="modulo">Módulo</label>`, `<input id="modulo" name="modulo" type="text" list="modulos">` con `<datalist id="modulos"><option value="Pagos"></option><option value="Envíos"></option></datalist>`; 3) `<label for="mensaje">Detalle</label>` y `<textarea id="mensaje" name="mensaje" rows="4" required></textarea>`; 4) `<button type="submit">Enviar</button>`.
   - **initialCode**:
```html
<form action="/soporte" method="post">
  <!-- Construye el formulario completo aquí -->
</form>
```
   - **expectedOutput**:
```text
DOM verificado: input#ref-orden[required][pattern="ORD-[0-9]{4}"][aria-describedby="ayuda-ref"] | input#modulo[list="modulos"] -> datalist#modulos(2) | textarea#mensaje[rows="4"][required] | button[type="submit"]
```
   - **Validación**: `mustContain`: `["pattern=\"ORD-[0-9]{4}\"", "aria-describedby=\"ayuda-ref\"", "list=\"modulos\"", "<datalist id=\"modulos\">", "<textarea id=\"mensaje\" name=\"mensaje\" rows=\"4\" required></textarea>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica los 3 controles etiquetados y todos los atributos de validación.
   - **hint**: Cierra `</textarea>` inmediatamente tras `<textarea ...>` para dejar el área vacía inicialmente.

---

### Unidad 5: Multimedia e incrustación segura (`multimedia-y-embed`)

#### Lección U5-L01: Audio y video nativos con pistas de accesibilidad

- **Código**: `U5-L01`
- **Título**: Audio y video nativos con pistas de accesibilidad
- **xpReward**: 170
- **Duración estimada**: 14 min
- **Prerequisito**: `U4-L04` (+ Examen U4)

##### Objetivo pedagógico
Incrustar contenido audiovisual nativo con `<audio>` y `<video>`, ofrecer múltiples formatos mediante `<source>`, incluir controles accesibles (`controls`), póster inicial (`poster`), texto de respaldo y pistas de subtítulos sincronizados con `<track kind="captions">`.

##### Contexto práctico
Un video informativo sin subtítulos ni transcripción excluye a personas con discapacidad auditiva, y también a quien navega en un entorno silencioso o ruidoso. HTML5 permite reproducir audio y video directamente en el navegador sin complementos propietarios ni reproductores externos pesados.

##### Teoría detallada
HTML5 ofrece dos elementos multimedia nativos con API uniforme:
1. **`<audio>`**: reproduce pistas sonoras. Con el atributo booleano **`controls`**, el navegador muestra botones nativos de reproducción, pausa, progreso y volumen manejables por teclado.
2. **`<video>`**: reproduce video añadiendo opcionalmente **`width`**, **`height`** y **`poster="imagen.jpg"`** (fotograma previo a la reproducción). También suele combinarse **`preload="metadata"`** para cargar solo duración y dimensiones antes de reproducir, y **`muted`** si se requiere silenciado inicial.

Dentro de `<audio>` o `<video>` conviene declarar múltiples fuentes **`<source src="..." type="...">`** (por ejemplo `video/webm` y `video/mp4`) para que el navegador elija el primer formato compatible. Al final del bloque interior puede incluirse un párrafo de respaldo para entornos sin soporte multimedia.

Para la accesibilidad real, `<video>` incorpora **`<track>`**:
- **`kind="captions"`**: subtítulos para personas sordas o con hipoacusia (incluyen diálogos y sonidos relevantes); **`kind="subtitles"`** traduce diálogos a otro idioma.
- **`src="subtitulos-es.vtt"`**: archivo WebVTT de marcas temporales.
- **`srclang="es"`** y **`label="Español"`**: identifican idioma y etiqueta del menú de subtítulos, más el booleano **`default`** si debe activarse por defecto.

##### Comparación / Errores comunes (`comparison`)
- **Omitir `controls` en `<audio>` o `<video>`**: deja al usuario sin interfaz para reproducir o pausar por teclado cuando no hay controles personalizados.
- **Activar `autoplay` con sonido**: es bloqueado por los navegadores modernos y resulta intrusivo para usuarios de lectores de pantalla; si alguna vez se usa reproducción automática silenciosa, exige `muted` y `playsinline`.
- **Olvidar `srclang` en `<track>`**: es obligatorio cuando `kind` es `"subtitles"` y recomendable en `"captions"` para distinguir idiomas en el selector.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Contenedor multimedia (`<video controls poster>`)**: reserva espacio con `width`/`height` y muestra la imagen previa.
2. **Negociación de códec (`<source>`)**: el navegador evalúa de arriba abajo cada `type` MIME y selecciona el primero soportado.
3. **Pista accesible (`<track kind="captions">`)**: vincula el archivo `.vtt` con idioma (`srclang`) y título (`label`).
4. **Respaldo textual**: si el medio no puede reproducirse, se expone el enlace o mensaje alternativo interno.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u5-l1-example-1`) — Video HTML5 con fuentes múltiples y subtítulos**
Reproductor nativo con dimensiones fijas, póster, WebM/MP4 y pista `captions` por defecto.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Video de Bienvenida</title>
</head>
<body>
  <video controls width="640" height="360" poster="media/portada.jpg" preload="metadata">
    <source src="media/intro.webm" type="video/webm">
    <source src="media/intro.mp4" type="video/mp4">
    <track kind="captions" src="media/intro-es.vtt" srclang="es" label="Español" default>
    <p>Tu navegador no admite video HTML5. Descarga el <a href="media/intro.mp4">archivo MP4</a>.</p>
  </video>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: video[controls][width="640"][height="360"][poster="media/portada.jpg"][preload="metadata"] > source(2) + track[kind="captions"][srclang="es"][default] + p
```

**Ejemplo 2 (`html-u5-l1-example-2`) — Reproductor de audio dentro de `<figure>`**
Episodio de pódcast con título editorial en `<figcaption>`, dos formatos de audio y transcripción vinculada.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Episodio 4</title>
</head>
<body>
  <figure>
    <figcaption>Episodio 4: Historia del hipertexto (12 min)</figcaption>
    <audio controls preload="metadata">
      <source src="audio/ep04.ogg" type="audio/ogg">
      <source src="audio/ep04.mp3" type="audio/mpeg">
      <p>Escucha el <a href="audio/ep04.mp3">audio en MP3</a>.</p>
    </audio>
  </figure>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: figure > figcaption + audio[controls][preload="metadata"] > source(2: audio/ogg, audio/mpeg)
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u5-l1-ex1` — Reproductor básico de audio con respaldo**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Declarar `<audio controls>` con dos `<source>` y texto alternativo.
   - **Enunciado**: Crea un elemento `<audio controls>` que ofrezca `media/guia.ogg` (`type="audio/ogg"`) y `media/guia.mp3` (`type="audio/mpeg"`), junto con el respaldo `<p>Audio no disponible en este navegador.</p>`.
   - **initialCode**:
```html
<!-- Agrega el reproductor de audio aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: audio[controls] > source[type="audio/ogg"] + source[type="audio/mpeg"] + p
```
   - **Validación**: `mustContain`: `["<audio", "controls", "src=\"media/guia.ogg\"", "type=\"audio/ogg\"", "src=\"media/guia.mp3\"", "type=\"audio/mpeg\"", "</audio>"]` | `mustNotContain`: `["autoplay"]` | `hiddenValidation`: verifica exactamente 2 `<source>` y 1 `<p>` dentro de `<audio controls>`.
   - **hint**: Coloca los dos `<source>` en orden dentro de `<audio controls>...</audio>`.

2. **`html-u5-l1-ex2` — Video accesible con subtítulos en español**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Configurar `<video>` con `controls`, `width`, `height`, `poster` y `<track kind="captions">`.
   - **Enunciado**: Construye un `<video controls width="720" height="405" poster="img/taller-poster.jpg">` con un `<source src="video/taller.mp4" type="video/mp4">` y una pista `<track kind="captions" src="video/taller-es.vtt" srclang="es" label="Español" default>`.
   - **initialCode**:
```html
<!-- Construye el elemento video accesible -->
```
   - **expectedOutput**:
```text
DOM verificado: video[controls][width="720"][height="405"][poster="img/taller-poster.jpg"] > source[type="video/mp4"] + track[kind="captions"][srclang="es"][label="Español"][default]
```
   - **Validación**: `mustContain`: `["<video", "controls", "width=\"720\"", "height=\"405\"", "poster=\"img/taller-poster.jpg\"", "kind=\"captions\"", "srclang=\"es\"", "label=\"Español\"", "default"]` | `mustNotContain`: `["px"]` | `hiddenValidation`: comprueba el `<track>` con todos sus atributos dentro de `<video>`.
   - **hint**: `<track>` es una etiqueta vacía que se coloca después de `<source>` dentro de `<video>`.

3. **`html-u5-l1-ex3` — Reparar video inaccesible sin controles ni subtítulos**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir reproducción automática intrusiva sin controles y agregar `<track kind="captions">` más `preload="metadata"`.
   - **Enunciado**: El siguiente `<video>` usaba `autoplay` sin `controls` ni subtítulos. Elimina `autoplay`, agrega `controls` y `preload="metadata"`, y añade dentro `<track kind="captions" src="clips/demo-es.vtt" srclang="es" label="Español" default>`.
   - **initialCode**:
```html
<video autoplay width="480" height="270">
  <source src="clips/demo.mp4" type="video/mp4">
</video>
```
   - **expectedOutput**:
```text
DOM verificado: video[controls][preload="metadata"][width="480"][height="270"] (sin autoplay) > source + track[kind="captions"][srclang="es"][default]
```
   - **Validación**: `mustContain`: `["controls", "preload=\"metadata\"", "kind=\"captions\"", "src=\"clips/demo-es.vtt\"", "srclang=\"es\""]` | `mustNotContain`: `["autoplay"]` | `hiddenValidation`: verifica ausencia de `autoplay` y presencia de `controls` + `<track>`.
   - **hint**: Reemplaza `autoplay` por `controls preload="metadata"` y añade la etiqueta `<track ...>` debajo de `<source>`.

4. **`html-u5-l1-ex4` — Lección multimedia completa con transcripción**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `<figure>`, `<figcaption>`, `<video>` multiformato con dos `<track>` (`captions` en español y `subtitles` en inglés) y un enlace a la transcripción.
   - **Enunciado**: Crea un `<figure>` con `<figcaption>Demostración de lector de pantalla</figcaption>` y un `<video controls width="640" height="360" preload="metadata">` que tenga: `<source src="media/lector.webm" type="video/webm">`, `<source src="media/lector.mp4" type="video/mp4">`, `<track kind="captions" src="media/lector-es.vtt" srclang="es" label="Español" default>` y `<track kind="subtitles" src="media/lector-en.vtt" srclang="en" label="English">`. Debajo de `</figure>`, agrega `<p><a href="transcripcion.html">Leer transcripción completa</a></p>`.
   - **initialCode**:
```html
<!-- Construye la figura multimedia y el enlace de transcripción -->
```
   - **expectedOutput**:
```text
DOM verificado: figure > (figcaption + video[controls][preload="metadata"] > 2 source + 2 track(captions es default, subtitles en)) | p > a[href="transcripcion.html"]
```
   - **Validación**: `mustContain`: `["<figure>", "<figcaption>", "type=\"video/webm\"", "type=\"video/mp4\"", "kind=\"captions\"", "kind=\"subtitles\"", "srclang=\"en\"", "href=\"transcripcion.html\""]` | `mustNotContain`: `[]` | `hiddenValidation`: valida 2 `<source>` y 2 `<track>` dentro de `<video>`, y el `<p>` fuera de `<figure>`.
   - **hint**: Coloca el `<p>` con el enlace a la transcripción después de cerrar `</figure>`.

---

#### Lección U5-L02: Imágenes responsivas y carga diferida

- **Código**: `U5-L02`
- **Título**: Imágenes responsivas y carga diferida
- **xpReward**: 180
- **Duración estimada**: 15 min
- **Prerequisito**: `U5-L01`

##### Objetivo pedagógico
Adaptar imágenes a distintos anchos y densidades de pantalla mediante `srcset` y `sizes`, implementar dirección de arte o formatos modernos (AVIF/WebP) con `<picture>` y `<source>`, y optimizar la carga inicial con `loading="lazy"` y `decoding="async"`.

##### Contexto práctico
Enviar una fotografía de 2400 píxeles de ancho a un teléfono móvil desperdicia ancho de banda y retrasa la pintura inicial de la página. Por el contrario, cargar en baja resolución una pantalla Retina hace que los diagramas se vean borrosos. HTML5 resuelve ambos problemas de forma declarativa sin escribir código JavaScript.

##### Teoría detallada
Existen dos mecanismos nativos complementarios para imágenes responsivas:
1. **Cambio de resolución con `srcset` y `sizes` en `<img>`**:
   - **`srcset`** enumera variantes de la misma imagen separadas por coma con su descriptor de ancho (`w`) o densidad (`x`), por ejemplo: `srcset="foto-400.jpg 400w, foto-800.jpg 800w, foto-1200.jpg 1200w"`.
   - **`sizes`** indica al navegador qué ancho ocupará la imagen según reglas de media query antes de descargarla, por ejemplo: `sizes="(max-width: 600px) 100vw, 50vw"`.
   - El atributo **`src`** sigue siendo obligatorio como respaldo universal.
2. **Dirección de arte y formatos modernos con `<picture>`**:
   - `<picture>` envuelve uno o más **`<source>`** seguidos de **exactamente un `<img>` obligatorio al final**.
   - Permite servir formatos eficientes (**`type="image/avif"`**, **`type="image/webp"`**) con respaldo JPEG/PNG en el `<img>`, o cambiar el recorte según pantalla (**`media="(min-width: 768px)"`**).
   - El atributo **`alt`**, **`width`** y **`height`** van siempre en el `<img>` interno, nunca en `<picture>` ni en `<source>`.

Finalmente, **`loading="lazy"`** difiere la descarga de imágenes situadas lejos de la parte visible superior (*below the fold*), mientras que la imagen principal visible al instante (LCP) debe omitir `loading="lazy"` (o usar `fetchpriority="high"`). **`decoding="async"`** permite decodificar la imagen sin bloquear el hilo principal.

##### Comparación / Errores comunes (`comparison`)
- **Poner `loading="lazy"` en la imagen hero visible al abrir la página**: retrasa innecesariamente el elemento visual más importante (LCP).
- **Colocar `alt` en `<picture>` o `<source>` y omitirlo en `<img>`**: `<picture>` es solo un selector de fuentes; el nodo real que se pinta y anuncia es su `<img>` interno.
- **Usar `srcset` con descriptores `w` sin `sizes`**: el navegador asume `100vw` por defecto y puede descargar imágenes mayores de lo necesario.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Evaluación de `<picture>`**: el navegador recorre cada `<source>` comprobando `media` y soporte de `type` (`avif`/`webp`).
2. **Cálculo de `sizes`**: evalúa la condición de ancho de viewport para conocer el tamaño renderizado esperado.
3. **Selección en `srcset`**: multiplica ese ancho por la densidad de píxeles del dispositivo y elige la variante óptima.
4. **Política de carga**: aplica `loading="lazy"` para diferir imágenes inferiores o descarga inmediata para la portada.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u5-l2-example-1`) — Imagen fluida con `srcset`, `sizes` y carga diferida**
Fotografía secundaria en un artículo que adapta su descarga al viewport y difiere su carga hasta acercarse al scroll.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Galería Adaptativa</title>
</head>
<body>
  <img
    src="img/paisaje-800.jpg"
    srcset="img/paisaje-400.jpg 400w, img/paisaje-800.jpg 800w, img/paisaje-1200.jpg 1200w"
    sizes="(max-width: 640px) 100vw, 50vw"
    alt="Sendero montañoso al amanecer"
    width="800"
    height="533"
    loading="lazy"
    decoding="async">
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: img[src="img/paisaje-800.jpg"][srcset][sizes][loading="lazy"][decoding="async"][width="800"][height="533"]
```

**Ejemplo 2 (`html-u5-l2-example-2`) — `<picture>` con WebP y recorte por pantalla**
Uso de `<picture>` para entregar versión panorámica en escritorio y cuadrada en móvil con formato WebP y respaldo JPG.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Portada Editorial</title>
</head>
<body>
  <picture>
    <source media="(min-width: 768px)" srcset="img/portada-ancha.webp" type="image/webp">
    <source srcset="img/portada-movil.webp" type="image/webp">
    <img src="img/portada-respaldo.jpg" alt="Edificio de arquitectura bioclimática" width="900" height="500">
  </picture>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: picture > source(2: media+webp, webp) + img:last-child[src="img/portada-respaldo.jpg"][alt!=""]
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u5-l2-ex1` — Configurar `srcset` y `sizes` en imagen**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Declarar múltiples anchos (`w`) en `srcset` acompañados de `sizes`.
   - **Enunciado**: Completa la etiqueta `<img>` añadiendo `srcset="img/aula-400.jpg 400w, img/aula-800.jpg 800w"` y `sizes="(max-width: 600px) 100vw, 800px"`. Conserva su `src`, `alt`, `width` y `height`.
   - **initialCode**:
```html
<img src="img/aula-800.jpg" alt="Aula de informática equipada" width="800" height="500">
```
   - **expectedOutput**:
```text
DOM verificado: img[src="img/aula-800.jpg"][srcset*="400w"][srcset*="800w"][sizes="(max-width: 600px) 100vw, 800px"]
```
   - **Validación**: `mustContain`: `["srcset=\"img/aula-400.jpg 400w, img/aula-800.jpg 800w\"", "sizes=\"(max-width: 600px) 100vw, 800px\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica sintaxis válida de descriptores `w` y atributo `sizes`.
   - **hint**: Agrega `srcset="..."` y `sizes="..."` dentro del `<img>` existente.

2. **`html-u5-l2-ex2` — Formato moderno WebP con `<picture>`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Implementar entrega progresiva WebP/JPEG mediante `<picture>`, `<source type="image/webp">` e `<img>`.
   - **Enunciado**: Envuelve una imagen en `<picture>` ofreciendo primero `<source srcset="img/mapa.webp" type="image/webp">` y como respaldo `<img src="img/mapa.jpg" alt="Mapa de rutas ciclistas" width="600" height="400" loading="lazy">`.
   - **initialCode**:
```html
<!-- Construye el elemento picture con WebP y respaldo JPG -->
```
   - **expectedOutput**:
```text
DOM verificado: picture > source[type="image/webp"][srcset="img/mapa.webp"] + img[src="img/mapa.jpg"][loading="lazy"]
```
   - **Validación**: `mustContain`: `["<picture>", "<source", "type=\"image/webp\"", "srcset=\"img/mapa.webp\"", "src=\"img/mapa.jpg\"", "loading=\"lazy\"", "</picture>"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba que `<source>` preceda a `<img>` dentro de `<picture>`.
   - **hint**: Dentro de `<picture>`, coloca `<source ...>` arriba y `<img ...>` al final.

3. **`html-u5-l2-ex3` — Corregir `loading="lazy"` en portada y `alt` mal ubicado**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Eliminar `loading="lazy"` de la imagen hero superior y mover `alt` desde `<source>` hacia el `<img>` final.
   - **Enunciado**: Este bloque tiene dos errores: puso `alt` dentro de `<source>` y aplicó `loading="lazy"` a la imagen principal del hero. Mueve `alt="Vista panorámica del laboratorio"` al `<img>`, elimina `loading="lazy"`, y añade `decoding="async"` al `<img>`.
   - **initialCode**:
```html
<picture>
  <source srcset="img/hero.avif" type="image/avif" alt="Vista panorámica del laboratorio">
  <img src="img/hero.jpg" width="1200" height="600" loading="lazy">
</picture>
```
   - **expectedOutput**:
```text
DOM verificado: picture > source[type="image/avif"] (sin alt) + img[alt="Vista panorámica del laboratorio"][decoding="async"] (sin loading="lazy")
```
   - **Validación**: `mustContain`: `["type=\"image/avif\"", "alt=\"Vista panorámica del laboratorio\"", "decoding=\"async\""]` | `mustNotContain`: `["loading=\"lazy\""]` | `hiddenValidation`: confirma que `alt` esté en `<img>` y no en `<source>`.
   - **hint**: Quita `alt="..."` de `<source>`, quita `loading="lazy"` de `<img>`, y coloca `alt="..."` y `decoding="async"` en `<img>`.

4. **`html-u5-l2-ex4` — Dirección de arte por breakpoint y carga diferida**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `<figure>`, `<picture>` con `media` + `srcset` de densidad (`1x, 2x`), `<img>` diferida y `<figcaption>`.
   - **Enunciado**: Dentro de `<figure>`, crea un `<picture>` con: 1) `<source media="(min-width: 800px)" srcset="img/diagrama-grande.webp 1x, img/diagrama-grande-2x.webp 2x" type="image/webp">`; 2) `<source srcset="img/diagrama-movil.webp" type="image/webp">`; 3) `<img src="img/diagrama-respaldo.png" alt="Flujo de autenticación en cuatro etapas" width="700" height="420" loading="lazy" decoding="async">`. Añade `<figcaption>Diagrama adaptable según el ancho de pantalla.</figcaption>`.
   - **initialCode**:
```html
<figure>
  <!-- Construye picture con 2 source + img y figcaption -->
</figure>
```
   - **expectedOutput**:
```text
DOM verificado: figure > picture(source[media], source[webp], img[loading="lazy"][decoding="async"]) + figcaption
```
   - **Validación**: `mustContain`: `["<picture>", "media=\"(min-width: 800px)\"", "1x", "2x", "loading=\"lazy\"", "decoding=\"async\"", "<figcaption>"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica 2 `<source>` y 1 `<img>` dentro de `<picture>` seguido de `<figcaption>` en `<figure>`.
   - **hint**: Cierra `</picture>` antes de escribir `<figcaption>`.

---

#### Lección U5-L03: Marcos seguros y SVG semántico inline

- **Código**: `U5-L03`
- **Título**: Marcos seguros y SVG semántico inline
- **xpReward**: 190
- **Duración estimada**: 16 min
- **Prerequisito**: `U5-L02`

##### Objetivo pedagógico
Incrustar documentos externos de manera segura mediante `<iframe>` con `title` accesible y restricciones `sandbox`, e integrar gráficos vectoriales `<svg>` inline accesibles utilizando `viewBox`, `role="img"`, `<title>`/`aria-labelledby` o `aria-hidden="true"` para iconos decorativos.

##### Contexto práctico
Un `<iframe>` sin atributo `title` deja a los usuarios de lectores de pantalla sin saber qué contiene el marco, y un `<iframe>` sin `sandbox` hereda permisos peligrosos sobre el documento principal. Por otro lado, los logotipos e iconos modernos suelen insertarse como `<svg>` inline para mantenerse nítidos en cualquier resolución.

##### Teoría detallada
Para incrustar contenido encapsulado y gráficos vectoriales con garantías de seguridad y accesibilidad:
1. **`<iframe>` seguro y accesible**:
   - **`title="..."`**: obligatorio en accesibilidad para describir el propósito del marco (por ejemplo, `title="Mapa interactivo de la sede"`).
   - **`sandbox`**: sin valor (`sandbox` o `sandbox=""`) aplica la **máxima restricción** (bloquea scripts, formularios, ventanas emergentes y acceso al origen). Si necesitas permisos puntuales, habilítalos explícitamente con tokens mínimos (como `sandbox="allow-forms"`), evitando combinar `allow-scripts` y `allow-same-origin` sobre contenido no confiable.
   - **`loading="lazy"`**: difiere la carga de marcos situados fuera del primer pantallazo.
2. **SVG semántico inline (`<svg>`)**:
   - **`viewBox="0 0 ancho alto"`**: define el sistema de coordenadas interno para que el vector escale sin distorsión.
   - **SVG informativo**: añade **`role="img"`** y un título interno **`<title id="...">...</title>`** conectado mediante **`aria-labelledby="..."`** (o `aria-label="..."`).
   - **SVG decorativo** (por ejemplo un icono junto a un texto claro en un `<button>`): añade **`aria-hidden="true"`** y **`focusable="false"`** para ocultarlo del árbol de accesibilidad y evitar tabulaciones extra.

##### Comparación / Errores comunes (`comparison`)
- **Omitir `title` en `<iframe>`**: obliga al lector de pantalla a anunciar solo "marco" sin contexto.
- **Combinar `sandbox="allow-scripts allow-same-origin"` en contenido externo**: permite que el iframe rompa su propio aislamiento eliminando el atributo `sandbox`.
- **Dejar un `<svg>` decorativo sin `aria-hidden="true"`**: los lectores de pantalla pueden intentar leer texto suelto o rutas internas del icono.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Aislamiento de `<iframe>`**: el atributo `sandbox` desactiva por defecto scripts, formularios y navegación superior.
2. **Etiquetado del marco**: `title` expone el nombre del `<iframe>` en el árbol de accesibilidad.
3. **Escalado vectorial (`viewBox`)**: `<svg>` ajusta su lienzo interno (`0 0 100 100`) a `width`/`height` sin pixelado.
4. **Decisión de accesibilidad SVG**: informativo (`role="img"` + `<title>`/`aria-labelledby`) frente a decorativo (`aria-hidden="true"`).

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u5-l3-example-1`) — `<iframe>` aislado con `sandbox`, `title` y carga diferida**
Incrustación de documento HTML local mediante `srcdoc` con aislamiento total `sandbox=""`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Vista Previa Encapsulada</title>
</head>
<body>
  <iframe
    title="Ficha informativa de horario"
    sandbox=""
    loading="lazy"
    width="400"
    height="160"
    srcdoc="<p>Horario de verano: lunes a viernes de 09:00 a 14:00.</p>">
  </iframe>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: iframe[title="Ficha informativa de horario"][sandbox=""][loading="lazy"][width="400"][height="160"]
```

**Ejemplo 2 (`html-u5-l3-example-2`) — SVG informativo vs icono SVG decorativo**
Insignia vectorial con `role="img"` y `<title>` vinculado, junto a un botón con icono oculto mediante `aria-hidden="true"`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Gráficos Vectoriales</title>
</head>
<body>
  <svg width="80" height="80" viewBox="0 0 80 80" role="img" aria-labelledby="titulo-medalla">
    <title id="titulo-medalla">Indicador de estado verificado</title>
    <circle cx="40" cy="40" r="32" fill="#1b7f5c"></circle>
  </svg>

  <button type="button">
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="12" height="12" fill="currentColor"></rect>
    </svg>
    Guardar borrador
  </button>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: svg[0][role="img"][aria-labelledby="titulo-medalla"][viewBox="0 0 80 80"] > title#titulo-medalla | button > svg[aria-hidden="true"][focusable="false"]
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u5-l3-ex1` — Marco `<iframe>` con título y sandbox estricto**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Configurar `<iframe>` con `title`, `sandbox=""`, `loading="lazy"` y `srcdoc`.
   - **Enunciado**: Crea un `<iframe>` con `title="Aviso de biblioteca"`, `sandbox=""`, `loading="lazy"`, `width="360"`, `height="120"` y `srcdoc="<p>Sala de estudio abierta.</p>"`.
   - **initialCode**:
```html
<!-- Agrega el iframe seguro aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: iframe[title="Aviso de biblioteca"][sandbox=""][loading="lazy"][width="360"][height="120"]
```
   - **Validación**: `mustContain`: `["<iframe", "title=\"Aviso de biblioteca\"", "sandbox=\"\"", "loading=\"lazy\"", "srcdoc=\"<p>Sala de estudio abierta.</p>\"", "</iframe>"]` | `mustNotContain`: `["allow-scripts", "allow-same-origin"]` | `hiddenValidation`: verifica presencia de `title` no vacío y `sandbox=""`.
   - **hint**: Incluye `</iframe>` de cierre después de `<iframe ...>`.

2. **`html-u5-l3-ex2` — SVG informativo con `role="img"` y `<title>`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Hacer accesible un `<svg>` de contenido mediante `viewBox`, `role="img"`, `<title id>` y `aria-labelledby`.
   - **Enunciado**: Completa el `<svg>` añadiendo `viewBox="0 0 100 100"`, `role="img"`, `aria-labelledby="desc-semaforo"` y dentro, antes del `<circle>`, la etiqueta `<title id="desc-semaforo">Señal circular verde de disponibilidad</title>`.
   - **initialCode**:
```html
<svg width="100" height="100">
  <!-- Agrega title aquí -->
  <circle cx="50" cy="50" r="40" fill="#2e7d32"></circle>
</svg>
```
   - **expectedOutput**:
```text
DOM verificado: svg[viewBox="0 0 100 100"][role="img"][aria-labelledby="desc-semaforo"] > title#desc-semaforo
```
   - **Validación**: `mustContain`: `["viewBox=\"0 0 100 100\"", "role=\"img\"", "aria-labelledby=\"desc-semaforo\"", "<title id=\"desc-semaforo\">Señal circular verde de disponibilidad</title>"]` | `mustNotContain`: `["aria-hidden"]` | `hiddenValidation`: verifica que `<title>` sea el primer hijo de `<svg>` y su `id` coincida con `aria-labelledby`.
   - **hint**: `<title>` en SVG va dentro del `<svg>` mismo (no en `<head>`).

3. **`html-u5-l3-ex3` — Corregir `iframe` inseguro e icono decorativo expuesto**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Eliminar permisos peligrosos de `sandbox`, añadir `title` al marco y silenciar un `<svg>` decorativo dentro de un botón.
   - **Enunciado**: Este fragmento combina `allow-scripts allow-same-origin` en el `<iframe>` sin `title`, y deja un icono `<svg>` sin `aria-hidden="true"` junto al texto `Descargar`. Cambia `sandbox` a `sandbox=""`, agrega `title="Resumen de documento"` al `<iframe>`, y añade `aria-hidden="true"` y `focusable="false"` al `<svg>`.
   - **initialCode**:
```html
<iframe sandbox="allow-scripts allow-same-origin" width="320" height="100" srcdoc="<p>Resumen listo.</p>"></iframe>
<button type="button">
  <svg width="16" height="16" viewBox="0 0 16 16">
    <rect x="3" y="3" width="10" height="10" fill="currentColor"></rect>
  </svg>
  Descargar
</button>
```
   - **expectedOutput**:
```text
DOM verificado: iframe[title="Resumen de documento"][sandbox=""] | button > svg[aria-hidden="true"][focusable="false"]
```
   - **Validación**: `mustContain`: `["title=\"Resumen de documento\"", "sandbox=\"\"", "aria-hidden=\"true\"", "focusable=\"false\""]` | `mustNotContain`: `["allow-scripts", "allow-same-origin"]` | `hiddenValidation`: verifica que el `<iframe>` tenga `title` y `sandbox=""` y el `<svg>` tenga `aria-hidden="true"`.
   - **hint**: Reemplaza `sandbox="allow-scripts allow-same-origin"` por `sandbox=""` y agrega `title="..."` al `<iframe>`.

4. **`html-u5-l3-ex4` — Panel de vista previa con marco y gráfico vectorial**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `<section>`, `<svg>` informativo con `<title>`, y `<iframe>` con `sandbox`, `title` y `loading="lazy"`.
   - **Enunciado**: Crea una `<section>` con `<h2>Módulo de Vista Previa</h2>`, un `<svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-labelledby="icono-panel">` con `<title id="icono-panel">Emblema de vista previa segura</title>` y `<rect x="8" y="8" width="48" height="48" fill="#1565c0"></rect>`, y debajo un `<iframe title="Contenido embebido de prueba" sandbox="" loading="lazy" width="400" height="140" srcdoc="<p>Entorno aislado activo.</p>"></iframe>`.
   - **initialCode**:
```html
<section>
  <h2>Módulo de Vista Previa</h2>
  <!-- Agrega el svg informativo y el iframe seguro -->
</section>
```
   - **expectedOutput**:
```text
DOM verificado: section > (h2, svg[role="img"][aria-labelledby="icono-panel"] > title#icono-panel, iframe[title][sandbox=""][loading="lazy"])
```
   - **Validación**: `mustContain`: `["role=\"img\"", "aria-labelledby=\"icono-panel\"", "<title id=\"icono-panel\">", "title=\"Contenido embebido de prueba\"", "sandbox=\"\"", "loading=\"lazy\""]` | `mustNotContain`: `["allow-scripts"]` | `hiddenValidation`: comprueba ambos elementos dentro de `<section>` con atributos completos.
   - **hint**: Cierra `</svg>` antes de abrir `<iframe>` y recuerda cerrar `</iframe>`.

---

#### Examen de la Unidad 5: Multimedia e incrustación segura

- **Título**: Evaluación: Multimedia e incrustación segura
- **Descripción**: Valida el dominio de audio y video nativos con subtítulos `<track>`, imágenes responsivas (`srcset`, `sizes`, `<picture>`, `loading="lazy"`), marcos seguros `<iframe>` con `sandbox` y SVG semántico inline.
- **passingScore**: 70
- **xpReward**: 280
- **Prerequisito**: `U5-L03`

##### Parte 1 — Teoría (6 preguntas)

1. **`html-u5-q1`** *(Tema: Subtítulos accesibles en `<video>`)*
   - **Enunciado**: ¿Qué valor del atributo `kind` en `<track>` está diseñado específicamente para personas sordas o con pérdida auditiva, incluyendo diálogos y descripciones sonoras relevantes?
   - **Opciones**:
     - `A`: `kind="metadata"`
     - `B`: `kind="poster"`
     - `C`: `kind="preload"`
     - `D`: `kind="captions"`
   - **Respuesta correcta**: `D`
   - **Explicación**: `kind="captions"` proporciona transcripción sincronizada tanto de voces como de efectos sonoros clave, a diferencia de `subtitles` que traduce solo diálogos.

2. **`html-u5-q2`** *(Tema: Variantes de formato en multimedia)*
   - **Enunciado**: ¿Por qué se colocan múltiples etiquetas `<source>` dentro de `<video>` o `<audio>`?
   - **Opciones**:
     - `A`: Para que el navegador elija la primera fuente cuyo tipo MIME soporte.
     - `B`: Para reproducir todos los archivos simultáneamente en paralelo.
     - `C`: Para reemplazar el atributo `controls`.
     - `D`: Para generar automáticamente subtítulos en varios idiomas.
   - **Respuesta correcta**: `A`
   - **Explicación**: El navegador evalúa los `<source>` de arriba abajo y descarga únicamente el primer formato compatible con sus códecs.

3. **`html-u5-q3`** *(Tema: `alt` dentro de `<picture>`)*
   - **Enunciado**: Al usar `<picture>` con varios `<source>` para servir formatos AVIF/WebP y un respaldo JPG, ¿dónde debe ir el atributo `alt`?
   - **Opciones**:
     - `A`: En el elemento `<picture>`.
     - `B`: En el elemento `<img>` obligatorio al final de `<picture>`.
     - `C`: Repetido únicamente en el primer `<source>`.
     - `D`: No hace falta `alt` cuando se usa `<picture>`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `<picture>` y `<source>` no son elementos de contenido independientes; simplemente alimentan al `<img>` final, que conserva el `alt`, `width` y `height`.

4. **`html-u5-q4`** *(Tema: Carga diferida `loading="lazy"`)*
   - **Enunciado**: ¿En qué caso NO conviene poner `loading="lazy"` en una imagen?
   - **Opciones**:
     - `A`: En miniaturas ubicadas en el pie de página.
     - `B`: En una galería situada al final de un artículo extenso.
     - `C`: En la imagen principal superior (hero / LCP) visible inmediatamente al abrir la página.
     - `D`: En gráficos dentro de secciones inferiores fuera de pantalla.
   - **Respuesta correcta**: `C`
   - **Explicación**: Aplicar `loading="lazy"` sobre la imagen principal del primer pantallazo retrasa su descubrimiento y empeora la métrica *Largest Contentful Paint* (LCP).

5. **`html-u5-q5`** *(Tema: Seguridad en `<iframe>`)*
   - **Enunciado**: ¿Qué riesgo genera configurar un `<iframe>` externo con `sandbox="allow-scripts allow-same-origin"` cuando no confías plenamente en el origen incrustado?
   - **Opciones**:
     - `A`: Impide que el navegador cargue imágenes en el documento principal.
     - `B`: Desactiva automáticamente el atributo `title`.
     - `C`: Permite que el script incrustado acceda al DOM del padre y elimine su propio atributo `sandbox`.
     - `D`: Fuerza el modo *quirks* en toda la página padre.
   - **Respuesta correcta**: `C`
   - **Explicación**: Si el marco comparte origen (`allow-same-origin`) y puede ejecutar JavaScript (`allow-scripts`), puede manipular su propio elemento `<iframe>` en el padre y anular el aislamiento.

6. **`html-u5-q6`** *(Tema: SVG decorativo vs informativo)*
   - **Enunciado**: Cuando insertas un pequeño icono `<svg>` meramente decorativo dentro de un `<button>` que ya tiene el texto `"Enviar"`, ¿qué atributos debes añadir al `<svg>`?
   - **Opciones**:
     - `A`: `aria-hidden="true"` y `focusable="false"`
     - `B`: `role="img"` y `loading="lazy"`
     - `C`: `sandbox=""` y `controls`
     - `D`: `srclang="es"` y `default`
   - **Respuesta correcta**: `A`
   - **Explicación**: `aria-hidden="true"` evita lecturas redundantes del gráfico y `focusable="false"` previene que el foco por teclado entre al `<svg>`.

##### Parte 2 — Práctica (3 retos integradores)

1. **`html-u5-p1` — Reproductor de video accesible multiformato**
   - **Enunciado**: Crea un `<video controls width="640" height="360" poster="media/curso.jpg" preload="metadata">` con dos `<source>` (`media/curso.webm` tipo `video/webm` y `media/curso.mp4` tipo `video/mp4`), una pista `<track kind="captions" src="media/curso-es.vtt" srclang="es" label="Español" default>` y respaldo `<p>Reproducción no compatible.</p>`.
   - **initialCode**:
```html
<!-- Construye el reproductor de video completo -->
```
   - **expectedOutput**:
```text
DOM verificado: video[controls][width="640"][height="360"][poster="media/curso.jpg"][preload="metadata"] > source(2) + track[kind="captions"][srclang="es"][default] + p
```
   - **Validación**: `mustContain`: `["<video", "controls", "poster=\"media/curso.jpg\"", "preload=\"metadata\"", "type=\"video/webm\"", "type=\"video/mp4\"", "kind=\"captions\"", "srclang=\"es\"", "default"]` | `mustNotContain`: `["autoplay"]` | `hiddenValidation`: verifica que `<track>` y ambos `<source>` estén dentro de `<video>`.
   - **hint**: Ubica los `<source>` primero, luego `<track>` y por último el `<p>` de respaldo.

2. **`html-u5-p2` — `<picture>` responsivo con `srcset` y respaldo**
   - **Enunciado**: Construye un `<picture>` que ofrezca `<source media="(min-width: 768px)" srcset="img/banner-lg.webp" type="image/webp">`, `<source srcset="img/banner-sm.webp" type="image/webp">` y `<img src="img/banner-fallback.jpg" srcset="img/banner-400.jpg 400w, img/banner-800.jpg 800w" sizes="(max-width: 767px) 100vw, 800px" alt="Arquitectura de red distribuida" width="800" height="400" loading="lazy" decoding="async">`.
   - **initialCode**:
```html
<!-- Construye el elemento picture responsivo -->
```
   - **expectedOutput**:
```text
DOM verificado: picture > source(2) + img[srcset][sizes][alt!=""] [loading="lazy"][decoding="async"]
```
   - **Validación**: `mustContain`: `["<picture>", "media=\"(min-width: 768px)\"", "type=\"image/webp\"", "srcset=\"img/banner-400.jpg 400w, img/banner-800.jpg 800w\"", "sizes=\"(max-width: 767px) 100vw, 800px\"", "loading=\"lazy\"", "decoding=\"async\""]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba que `alt`, `width`, `height` y `loading` vivan en `<img>`.
   - **hint**: Coloca los dos `<source>` antes del `<img>` final dentro de `<picture>`.

3. **`html-u5-p3` — Tarjeta segura con SVG accesible y marco `<iframe>`**
   - **Enunciado**: Crea una `<section>` con `<h2>Muestra Segura</h2>`, un `<svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-labelledby="svg-escudo">` con `<title id="svg-escudo">Escudo de aislamiento</title>` y `<circle cx="24" cy="24" r="20" fill="#0d47a1"></circle>`, y un `<iframe title="Documento de muestra" sandbox="" loading="lazy" width="380" height="120" srcdoc="<p>Muestra verificada.</p>"></iframe>`.
   - **initialCode**:
```html
<section>
  <h2>Muestra Segura</h2>
  <!-- Agrega svg e iframe seguro aquí -->
</section>
```
   - **expectedOutput**:
```text
DOM verificado: section > (h2, svg[role="img"][aria-labelledby="svg-escudo"] > title#svg-escudo, iframe[title="Documento de muestra"][sandbox=""][loading="lazy"])
```
   - **Validación**: `mustContain`: `["role=\"img\"", "aria-labelledby=\"svg-escudo\"", "<title id=\"svg-escudo\">", "title=\"Documento de muestra\"", "sandbox=\"\"", "loading=\"lazy\"", "srcdoc=\"<p>Muestra verificada.</p>\""]` | `mustNotContain`: `["allow-scripts", "allow-same-origin"]` | `hiddenValidation`: verifica ambos elementos dentro de `<section>`.
   - **hint**: Asegúrate de cerrar `</svg>` y `</iframe>` correctamente.

---

### Unidad 6: Accesibilidad web y SEO técnico (`accesibilidad-y-seo-html`)

#### Lección U6-L01: Landmarks, salto al contenido y orden lógico de foco

- **Código**: `U6-L01`
- **Título**: Landmarks, salto al contenido y orden lógico de foco
- **xpReward**: 190
- **Duración estimada**: 15 min
- **Prerequisito**: `U5-L03` (+ Examen U5)

##### Objetivo pedagógico
Facilitar la navegación por teclado mediante un enlace de salto al contenido (*skip link*), nombrar regiones repetidas (`<nav aria-label="...">`), distinguir los usos legítimos de `tabindex="0"` y `tabindex="-1"` y evitar valores positivos de `tabindex`.

##### Contexto práctico
Quien navega únicamente con la tecla Tab en un portal con 20 enlaces en la cabecera tendría que pulsar Tab 20 veces en cada página nueva para llegar al artículo. Un enlace de salto al inicio del `<body>` conectado al `<main id="contenido-principal">` resuelve este obstáculo en una sola pulsación.

##### Teoría detallada
La navegación por teclado y lectores de pantalla se apoya en tres prácticas fundamentales:
1. **Enlace de salto al contenido (*skip link*)**: es el **primer elemento enfocable** dentro de `<body>` (`<a href="#contenido-principal" class="skip-link">Saltar al contenido principal</a>`) y apunta directamente a `<main id="contenido-principal" tabindex="-1">` (o `<main id="contenido-principal">`). Añadir `tabindex="-1"` al `<main>` garantiza que el foco de teclado entre al área principal en todos los navegadores al activar el enlace.
2. **Landmarks diferenciados**: cuando existen dos elementos `<nav>` (por ejemplo, menú superior y paginación en el pie), cada uno debe recibir un nombre distinto con **`aria-label`** (`aria-label="Navegación principal"` y `aria-label="Enlaces legales"`) para que no aparezcan como dos regiones idénticas.
3. **Gestión segura de `tabindex`**:
   - **`tabindex="0"`**: inserta un elemento no interactivo (como un contenedor con scroll) en el **orden natural del DOM**.
   - **`tabindex="-1"`**: hace el elemento enfocable únicamente de forma programática o mediante anclas `#id`, sin aparecer en la secuencia de Tab.
   - **Prohibido `tabindex="1"` o valores positivos**: rompen el orden visual y secuencial del documento, creando saltos caóticos para el usuario.

##### Comparación / Errores comunes (`comparison`)
- **Usar `tabindex="1"`, `tabindex="2"`, etc.**: altera artificialmente el orden de tabulación y desorienta a quien navega por teclado; organiza siempre el HTML en el orden lógico real.
- **Usar un `<div tabindex="0">` como si fuera un `<button>`**: un `<div>` con `tabindex="0"` no responde a Enter/Espacio ni anuncia rol de botón; usa `<button type="button">` nativo.
- **Tener varios `<nav>` sin `aria-label`**: el usuario escucha "navegación" dos veces sin saber cuál es la cabecera y cuál la paginación.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Primer Tab (`skip-link`)**: el foco cae en `<a href="#contenido">` al inicio del `<body>`.
2. **Activación con Enter**: salta directamente sobre toda la cabecera hacia `<main id="contenido" tabindex="-1">`.
3. **Mapa de landmarks**: `<nav aria-label="...">`, `<main>` y `<footer>` se listan con nombres únicos en el árbol de regiones.
4. **Orden natural (`tabindex="0"`)**: el flujo de tabulación sigue estrictamente el orden del árbol DOM de arriba hacia abajo.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u6-l1-example-1`) — Skip link y landmarks nombrados**
Cabecera con enlace de salto directo al `<main>` y dos `<nav>` diferenciados con `aria-label`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Portal Documental</title>
</head>
<body>
  <a href="#contenido-principal" class="skip-link">Saltar al contenido principal</a>
  <header>
    <nav aria-label="Navegación principal">
      <ul>
        <li><a href="inicio.html">Inicio</a></li>
        <li><a href="manual.html">Manual</a></li>
      </ul>
    </nav>
  </header>
  <main id="contenido-principal" tabindex="-1">
    <h1>Guía de referencia</h1>
    <p>Contenido principal accesible desde la primera pulsación.</p>
  </main>
  <footer>
    <nav aria-label="Navegación legal">
      <ul>
        <li><a href="privacidad.html">Privacidad</a></li>
      </ul>
    </nav>
  </footer>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: body > a:first-child[href="#contenido-principal"] | nav[0][aria-label="Navegación principal"] | main#contenido-principal[tabindex="-1"] | nav[1][aria-label="Navegación legal"]
```

**Ejemplo 2 (`html-u6-l1-example-2`) — Región desplazable enfocable sin `tabindex` positivo**
Uso correcto de `tabindex="0"` en un contenedor con scroll y botones nativos ordenados naturalmente en el DOM.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Orden de Foco</title>
</head>
<body>
  <main>
    <h1>Registro de cambios</h1>
    <div role="region" aria-label="Historial de versiones" tabindex="0">
      <p>v2.1 — Mejoras en contraste y navegación por teclado.</p>
    </div>
    <button type="button">Anterior</button>
    <button type="button">Siguiente</button>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: div[role="region"][aria-label="Historial de versiones"][tabindex="0"] | 2 button[type="button"] sin tabindex positivos
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u6-l1-ex1` — Añadir enlace de salto al contenido**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Implementar el patrón *skip link* al inicio de `<body>` conectado a `<main>`.
   - **Enunciado**: Agrega antes de `<header>` el enlace `<a href="#contenido" class="skip-link">Saltar al contenido</a>` y añade `id="contenido"` y `tabindex="-1"` a la etiqueta `<main>`.
   - **initialCode**:
```html
<!-- Agrega aquí el skip link -->
<header>
  <nav aria-label="Menú superior">
    <a href="index.html">Inicio</a>
  </nav>
</header>
<main>
  <h1>Artículo del día</h1>
  <p>Lectura accesible por teclado.</p>
</main>
```
   - **expectedOutput**:
```text
DOM verificado: a.skip-link[href="#contenido"] antes de header | main#contenido[tabindex="-1"]
```
   - **Validación**: `mustContain`: `["href=\"#contenido\"", "class=\"skip-link\"", "id=\"contenido\"", "tabindex=\"-1\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el enlace sea anterior a `<header>` y apunte a `#contenido` en `<main>`.
   - **hint**: Coloca `<a href="#contenido" class="skip-link">Saltar al contenido</a>` en la primera línea y `<main id="contenido" tabindex="-1">`.

2. **`html-u6-l1-ex2` — Diferenciar dos regiones `<nav>` con `aria-label`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Nombrar landmarks duplicados para evitar ambigüedad en tecnologías de asistencia.
   - **Enunciado**: Esta página tiene dos `<nav>` sin nombre. Agrega `aria-label="Navegación principal"` al `<nav>` dentro de `<header>` y `aria-label="Navegación secundaria"` al `<nav>` dentro de `<footer>`.
   - **initialCode**:
```html
<header>
  <nav>
    <a href="cursos.html">Cursos</a>
  </nav>
</header>
<main>
  <h1>Catálogo</h1>
</main>
<footer>
  <nav>
    <a href="contacto.html">Contacto</a>
  </nav>
</footer>
```
   - **expectedOutput**:
```text
DOM verificado: header > nav[aria-label="Navegación principal"] | footer > nav[aria-label="Navegación secundaria"]
```
   - **Validación**: `mustContain`: `["aria-label=\"Navegación principal\"", "aria-label=\"Navegación secundaria\""]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma que cada `<nav>` tenga su `aria-label` exacto.
   - **hint**: Agrega el atributo `aria-label="..."` dentro de cada etiqueta de apertura `<nav>`.

3. **`html-u6-l1-ex3` — Eliminar `tabindex` positivos y falso botón en `<div>`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Restaurar el orden natural del DOM quitando `tabindex="2"`/`"1"` y reemplazar un `<div>` clicable por `<button type="button">`.
   - **Enunciado**: Corrige este formulario de acciones: elimina los atributos `tabindex="2"` y `tabindex="1"` para respetar el orden natural, y convierte el `<div tabindex="3" role="button">` en un botón nativo `<button type="button">Cancelar</button>`.
   - **initialCode**:
```html
<main>
  <h1>Confirmar envío</h1>
  <a href="detalle.html" tabindex="2">Ver detalle</a>
  <button type="submit" tabindex="1">Enviar</button>
  <div tabindex="3" role="button">Cancelar</div>
</main>
```
   - **expectedOutput**:
```text
DOM verificado: 0 elementos con tabindex>0 | div=0 | button[0][type="submit"]="Enviar" | button[1][type="button"]="Cancelar"
```
   - **Validación**: `mustContain`: `["<a href=\"detalle.html\">Ver detalle</a>", "<button type=\"submit\">Enviar</button>", "<button type=\"button\">Cancelar</button>"]` | `mustNotContain`: `["tabindex=\"1\"", "tabindex=\"2\"", "tabindex=\"3\"", "<div"]` | `hiddenValidation`: comprueba cero valores positivos en `tabindex` y conversión real a `<button>`.
   - **hint**: Quita `tabindex="2"` y `tabindex="1"`, y reescribe el `<div>` como `<button type="button">Cancelar</button>`.

4. **`html-u6-l1-ex4` — Esquema completo de landmarks con skip link y región enfocable**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar *skip link*, `<header>`/`<nav aria-label>`, `<main id tabindex="-1">`, región con `tabindex="0"` y `<footer>`/`<nav aria-label>`.
   - **Enunciado**: Construye una página con: 1) `<a href="#principal" class="skip-link">Ir al contenido</a>`; 2) `<header><nav aria-label="Menú del sitio"><a href="inicio.html">Inicio</a></nav></header>`; 3) `<main id="principal" tabindex="-1"><h1>Documentación</h1><div role="region" aria-label="Código de ejemplo" tabindex="0"><pre><code>hola=1</code></pre></div></main>`; 4) `<footer><nav aria-label="Enlaces del pie"><a href="aviso.html">Aviso</a></nav></footer>`.
   - **initialCode**:
```html
<!-- Construye la estructura completa de landmarks y foco aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: skip-link -> main#principal[tabindex="-1"] | 2 nav con aria-label distintos | div[role="region"][tabindex="0"] > pre > code
```
   - **Validación**: `mustContain`: `["href=\"#principal\"", "aria-label=\"Menú del sitio\"", "id=\"principal\"", "tabindex=\"-1\"", "role=\"region\"", "tabindex=\"0\"", "aria-label=\"Enlaces del pie\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que no existan `tabindex` positivos y que todos los landmarks estén nombrados.
   - **hint**: Mantén `<a href="#principal">` antes de `<header>`, y pon `tabindex="-1"` en `<main>` y `tabindex="0"` en el `<div>` de la región desplazable.

---

#### Lección U6-L02: Fundamentos prácticos de ARIA

- **Código**: `U6-L02`
- **Título**: Fundamentos prácticos de ARIA
- **xpReward**: 200
- **Duración estimada**: 16 min
- **Prerequisito**: `U6-L01`

##### Objetivo pedagógico
Aplicar correctamente la **Primera Regla de ARIA** (preferir HTML5 nativo antes que roles ARIA) y utilizar atributos clave de estado y etiquetado (`aria-label`, `aria-labelledby`, `aria-expanded`, `aria-controls`, `aria-live="polite"` / `"assertive"`, `aria-current="page"`).

##### Contexto práctico
ARIA (*Accessible Rich Internet Applications*) no cambia el comportamiento visual ni de teclado de un elemento, solo informa al árbol de accesibilidad. Usarlo mal (como poner `role="button"` en un `<span>` o `aria-label` donde ya hay HTML nativo) empeora la experiencia; usarlo bien comunica estados dinámicos como menús desplegados o alertas en vivo.

##### Teoría detallada
La **Primera Regla de ARIA** establece: *si existe un elemento o atributo HTML5 nativo con la semántica y comportamiento que necesitas, úsalo en lugar de recrearlo con `<div>` + `role`*. Por ejemplo, `<button>` ya trae rol, foco y teclado integrados; `<nav>` ya equivale a `role="navigation"`.

Cuando HTML nativo no basta para expresar un estado o relación, usamos atributos ARIA esenciales:
- **`aria-current="page"`**: en un enlace de navegación (`<a href="guia.html" aria-current="page">Guía</a>`), indica cuál es la página activa actual.
- **`aria-label`** y **`aria-labelledby`**: definen el nombre accesible. Si hay un texto visible en el DOM que sirve de título (como un `<h2>`), prefiere **`aria-labelledby="id-titulo"`** antes que duplicar texto con `aria-label`.
- **`aria-expanded="false"` / `"true"`** + **`aria-controls="id-panel"`**: en un `<button>` disparador, comunica si un menú o acordeón controlado está contraído o desplegado.
- **`aria-live="polite"`** (anuncia cambios cuando el usuario termina su tarea actual) vs **`aria-live="assertive"`** (interrumpe inmediatamente para errores críticos o alertas urgentes), comúnmente en un contenedor de estado como `<div role="status" aria-live="polite">`.

##### Comparación / Errores comunes (`comparison`)
- **Agregar `role="navigation"` a `<nav>` o `role="main"` a `<main>`**: es redundante e innecesario en HTML5 moderno.
- **Sobrescribir el texto visible con un `aria-label` distinto**: si el botón dice "Buscar" y pones `aria-label="Enviar consulta"`, confundes a quien usa control por voz ("Clic en Buscar" fallará).
- **Abusar de `aria-live="assertive"` para avisos informativos**: interrumpe bruscamente la lectura de pantalla; reserva `assertive` para alertas urgentes y usa `polite` para confirmaciones normales.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Filtro Primera Regla**: ¿existe etiqueta HTML5 nativa (`<button>`, `<nav>`, `<main>`)? Si sí, se usa sin `role` redundante.
2. **Página activa (`aria-current="page"`)**: marca dentro de `<nav>` el enlace coincidente con la vista actual.
3. **Estado de control (`aria-expanded` + `aria-controls`)**: vincula el botón disparador con el `id` del panel desplegable.
4. **Región viva (`aria-live`)**: encola avisos de estado (`polite`) o alertas críticas (`assertive`) en el lector de pantalla.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u6-l2-example-1`) — Navegación con página activa y botón desplegable**
Barra de navegación con `aria-current="page"` y control de menú con `aria-expanded` y `aria-controls`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Barra con Estado ARIA</title>
</head>
<body>
  <header>
    <nav aria-label="Navegación principal">
      <ul>
        <li><a href="inicio.html">Inicio</a></li>
        <li><a href="documentos.html" aria-current="page">Documentos</a></li>
      </ul>
    </nav>
    <button type="button" aria-expanded="false" aria-controls="panel-filtros">Filtros</button>
    <section id="panel-filtros" hidden>
      <h2>Opciones de filtrado</h2>
      <p>Fecha y categoría.</p>
    </section>
  </header>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: nav > ul > li > a[aria-current="page"]="Documentos" | button[aria-expanded="false"][aria-controls="panel-filtros"] -> section#panel-filtros[hidden]
```

**Ejemplo 2 (`html-u6-l2-example-2`) — Región viva `aria-live` y sección con `aria-labelledby`**
Notificación de guardado no intrusiva (`polite`) y bloque etiquetado por referencia a su `<h2>`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Notificaciones Accesibles</title>
</head>
<body>
  <main>
    <section aria-labelledby="titulo-estado">
      <h2 id="titulo-estado">Estado de sincronización</h2>
      <div role="status" aria-live="polite">
        Cambios guardados hace 1 minuto.
      </div>
    </section>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: section[aria-labelledby="titulo-estado"] > h2#titulo-estado | div[role="status"][aria-live="polite"]
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u6-l2-ex1` — Marcar página actual con `aria-current="page"`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Señalar el enlace activo en `<nav>` usando `aria-current="page"`.
   - **Enunciado**: En el menú siguiente, el usuario se encuentra actualmente en `Guía`. Añade `aria-current="page"` al enlace `<a href="guia.html">Guía</a>`.
   - **initialCode**:
```html
<nav aria-label="Navegación del curso">
  <ul>
    <li><a href="inicio.html">Inicio</a></li>
    <li><a href="guia.html">Guía</a></li>
    <li><a href="ejercicios.html">Ejercicios</a></li>
  </ul>
</nav>
```
   - **expectedOutput**:
```text
DOM verificado: a[href="guia.html"][aria-current="page"]="Guía" | otros enlaces sin aria-current
```
   - **Validación**: `mustContain`: `["href=\"guia.html\" aria-current=\"page\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que únicamente el enlace `guia.html` tenga `aria-current="page"`.
   - **hint**: Agrega `aria-current="page"` dentro de `<a href="guia.html">`.

2. **`html-u6-l2-ex2` — Botón de menú con `aria-expanded` y `aria-controls`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Exponer estado contraído y vínculo de control entre un `<button>` y su panel `id`.
   - **Enunciado**: Completa el `<button type="button">` añadiendo `aria-expanded="false"` y `aria-controls="menu-opciones"` para vincularlo con `<div id="menu-opciones" hidden>`.
   - **initialCode**:
```html
<button type="button">Mostrar opciones</button>
<div id="menu-opciones" hidden>
  <ul>
    <li><a href="#perfil">Perfil</a></li>
    <li><a href="#salir">Salir</a></li>
  </ul>
</div>
```
   - **expectedOutput**:
```text
DOM verificado: button[type="button"][aria-expanded="false"][aria-controls="menu-opciones"] -> div#menu-opciones[hidden]
```
   - **Validación**: `mustContain`: `["aria-expanded=\"false\"", "aria-controls=\"menu-opciones\"", "id=\"menu-opciones\""]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma coincidencia exacta entre `aria-controls` y el `id` del panel.
   - **hint**: Añade `aria-expanded="false" aria-controls="menu-opciones"` en `<button type="button">`.

3. **`html-u6-l2-ex3` — Aplicar Primera Regla de ARIA y suavizar `aria-live`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Reemplazar `<div>` con `role="button"`/`role="navigation"` por HTML5 nativo y corregir `aria-live="assertive"` innecesario.
   - **Enunciado**: Este fragmento viola la Primera Regla de ARIA y abusa de `assertive`: convierte `<div role="navigation" aria-label="Menú">` en `<nav aria-label="Menú">`, convierte `<div role="button" tabindex="0">Actualizar</div>` en `<button type="button">Actualizar</button>`, y cambia `aria-live="assertive"` por `aria-live="polite"` en el mensaje informativo de estado.
   - **initialCode**:
```html
<div role="navigation" aria-label="Menú">
  <a href="panel.html" aria-current="page">Panel</a>
</div>
<div role="button" tabindex="0">Actualizar</div>
<div role="status" aria-live="assertive">Datos actualizados correctamente.</div>
```
   - **expectedOutput**:
```text
DOM verificado: nav[aria-label="Menú"] (sin role="navigation") | button[type="button"]="Actualizar" | div[role="status"][aria-live="polite"]
```
   - **Validación**: `mustContain`: `["<nav aria-label=\"Menú\">", "<button type=\"button\">Actualizar</button>", "aria-live=\"polite\""]` | `mustNotContain`: `["role=\"navigation\"", "role=\"button\"", "aria-live=\"assertive\""]` | `hiddenValidation`: verifica uso de etiquetas nativas y `aria-live="polite"`.
   - **hint**: Cambia el primer `<div>` a `<nav>`, el segundo a `<button type="button">` sin `tabindex`, y ajusta `assertive` a `polite`.

4. **`html-u6-l2-ex4` — Barra de herramientas y panel de avisos ARIA**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `<nav aria-label>` con `aria-current`, `<section aria-labelledby>`, botón con `aria-expanded`/`aria-controls` y región `aria-live="polite"`.
   - **Enunciado**: Construye una cabecera y sección principal: `<nav aria-label="Secciones"><a href="resumen.html" aria-current="page">Resumen</a></nav>`; debajo, `<section aria-labelledby="tit-ayuda"><h2 id="tit-ayuda">Ayuda rápida</h2><button type="button" aria-expanded="false" aria-controls="ayuda-texto">Ver pasos</button><div id="ayuda-texto" hidden><p>Pulsa Tab para avanzar.</p></div><div role="status" aria-live="polite">Listo para consulta.</div></section>`.
   - **initialCode**:
```html
<!-- Construye nav y section con atributos ARIA solicitados -->
```
   - **expectedOutput**:
```text
DOM verificado: nav[aria-label="Secciones"] > a[aria-current="page"] | section[aria-labelledby="tit-ayuda"] > (h2#tit-ayuda, button[aria-expanded="false"][aria-controls="ayuda-texto"], div#ayuda-texto[hidden], div[role="status"][aria-live="polite"])
```
   - **Validación**: `mustContain`: `["aria-current=\"page\"", "aria-labelledby=\"tit-ayuda\"", "id=\"tit-ayuda\"", "aria-expanded=\"false\"", "aria-controls=\"ayuda-texto\"", "aria-live=\"polite\""]` | `mustNotContain`: `["role=\"navigation\""]` | `hiddenValidation`: valida todas las referencias por `id` y ausencia de roles redundantes.
   - **hint**: Revisa que `tit-ayuda` y `ayuda-texto` coincidan exactamente entre atributos `aria-*` e `id`.

---

#### Lección U6-L03: Metadatos SEO esenciales, canonical y tarjetas sociales

- **Código**: `U6-L03`
- **Título**: Metadatos SEO esenciales, canonical y tarjetas sociales
- **xpReward**: 200
- **Duración estimada**: 15 min
- **Prerequisito**: `U6-L02`

##### Objetivo pedagógico
Configurar los metadatos técnicos dentro de `<head>` para indexación y compartición social: `<title>` único, `<meta name="description">`, `<link rel="canonical">`, `<meta name="robots">` y etiquetas Open Graph (`og:*`) y Twitter/X (`twitter:*`).

##### Contexto práctico
Cuando compartes una URL en mensajería o redes sociales, o cuando un buscador muestra un resultado, la tarjeta de vista previa y el fragmento descriptivo provienen directamente de las etiquetas `<meta>` y `<link>` ubicadas en `<head>`. Sin `rel="canonical"`, la misma página accesible con parámetros de consulta puede tratarse como contenido duplicado.

##### Teoría detallada
Dentro de `<head>`, el SEO técnico en HTML5 descansa en cuatro bloques claros:
1. **Título y descripción**:
   - **`<title>`**: título único y específico de la página (idealmente alrededor de 50–60 caracteres).
   - **`<meta name="description" content="...">`**: resumen claro del contenido de la página (alrededor de 140–160 caracteres) utilizado frecuentemente como extracto bajo el enlace en resultados de búsqueda.
2. **URL canónica y rastreo**:
   - **`<link rel="canonical" href="https://ejemplo.org/ruta">`**: indica a los buscadores cuál es la URL oficial preferida cuando existen variantes con parámetros o rutas alternativas.
   - **`<meta name="robots" content="index, follow">`** (o `noindex, nofollow` en páginas privadas/internas).
3. **Open Graph (`property="og:..."`)**:
   - **`og:title`**, **`og:description`**, **`og:type`** (p. ej. `"article"` o `"website"`), **`og:url`** y **`og:image`** controlan la tarjeta enriquecida al compartir el enlace.
4. **Tarjetas de Twitter/X (`name="twitter:..."`)**:
   - **`twitter:card`** (p. ej. `"summary_large_image"`), **`twitter:title`** y **`twitter:description`**.

##### Comparación / Errores comunes (`comparison`)
- **Usar `name="og:title"` en vez de `property="og:title"`**: el protocolo Open Graph utiliza el atributo `property`, no `name` (aunque Twitter Cards sí usa `name="twitter:..."`).
- **Poner una URL relativa en `rel="canonical"` o `og:image`**: deben usar URL absolutas con protocolo completo (`https://...`) para evitar ambigüedades entre dominios.
- **Usar la misma `<meta name="description">` genérica en todo el sitio**: cada página debe describir su propio contenido específico.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Cabecera de búsqueda (`<title>` + `meta[name="description"]`)**: conforma el titular y extracto en buscadores.
2. **Consolidación (`link[rel="canonical"]`)**: unifica señales de indexación hacia una única URL absoluta oficial.
3. **Directiva de rastreo (`meta[name="robots"]`)**: autoriza o bloquea indexación (`index`/`noindex`).
4. **Tarjetas sociales (`property="og:*"` + `name="twitter:*"`)**: empaquetan título, descripción, tipo e imagen absoluta para vistas previas.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u6-l3-example-1`) — `<head>` SEO completo para artículo técnico**
Metadatos completos de búsqueda, canonical y tarjetas Open Graph + Twitter con URL absolutas.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Guía de Tablas Accesibles en HTML5 | CodeNexus</title>
  <meta name="description" content="Aprende a estructurar tablas HTML5 con caption, thead, tbody y scope para lectores de pantalla.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://ejemplo.org/guias/tablas-accesibles">
  <meta property="og:type" content="article">
  <meta property="og:title" content="Guía de Tablas Accesibles en HTML5">
  <meta property="og:description" content="Estructuras tabulares claras con caption, scope y headers.">
  <meta property="og:url" content="https://ejemplo.org/guias/tablas-accesibles">
  <meta property="og:image" content="https://ejemplo.org/img/tablas-og.png">
  <meta name="twitter:card" content="summary_large_image">
</head>
<body>
  <main>
    <h1>Guía de Tablas Accesibles en HTML5</h1>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: head > (title, meta[name="description"], meta[name="robots"], link[rel="canonical"][href^="https://"], 5 meta[property^="og:"], meta[name="twitter:card"])
```

**Ejemplo 2 (`html-u6-l3-example-2`) — Página interna marcada como `noindex`**
Configuración típica de página de resultados internos o confirmación que no debe aparecer en buscadores públicos.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Resultados de búsqueda interna</title>
  <meta name="description" content="Listado temporal de resultados filtrados dentro del catálogo.">
  <meta name="robots" content="noindex, follow">
</head>
<body>
  <main>
    <h1>Resultados de búsqueda</h1>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: head > (title, meta[name="description"], meta[name="robots"][content="noindex, follow"])
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u6-l3-ex1` — Añadir descripción SEO y URL canónica**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Configurar `<meta name="description">` y `<link rel="canonical">` en `<head>`.
   - **Enunciado**: Completa el `<head>` agregando `<meta name="description" content="Curso práctico de HTML5 semántico y accesible desde cero.">` y `<link rel="canonical" href="https://ejemplo.org/curso-html">`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Curso de HTML5 Semántico</title>
  <!-- Agrega meta description y link canonical aquí -->
</head>
<body>
  <main><h1>Curso de HTML5 Semántico</h1></main>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: head > meta[name="description"] + link[rel="canonical"][href="https://ejemplo.org/curso-html"]
```
   - **Validación**: `mustContain`: `["name=\"description\"", "rel=\"canonical\"", "href=\"https://ejemplo.org/curso-html\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que ambos elementos estén dentro de `<head>`.
   - **hint**: `<meta>` y `<link>` son etiquetas vacías que van dentro de `<head>`.

2. **`html-u6-l3-ex2` — Tarjeta Open Graph básica**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Declarar etiquetas `og:*` usando el atributo `property` con URLs absolutas.
   - **Enunciado**: Añade dentro de `<head>` cuatro etiquetas Open Graph: `og:type` (`"website"`), `og:title` (`"Manual de Accesibilidad"`), `og:url` (`"https://ejemplo.org/accesibilidad"`) y `og:image` (`"https://ejemplo.org/img/portada.png"`).
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Manual de Accesibilidad</title>
  <!-- Añade las 4 etiquetas meta property="og:*" -->
</head>
<body>
  <main><h1>Manual de Accesibilidad</h1></main>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: head > meta[property="og:type"] + meta[property="og:title"] + meta[property="og:url"] + meta[property="og:image"]
```
   - **Validación**: `mustContain`: `["property=\"og:type\"", "property=\"og:title\"", "property=\"og:url\"", "property=\"og:image\"", "https://ejemplo.org/img/portada.png"]` | `mustNotContain`: `["name=\"og:"]` | `hiddenValidation`: verifica el uso de `property` (no `name`) y URLs absolutas `https://`.
   - **hint**: Usa el formato `<meta property="og:clave" content="valor">`.

3. **`html-u6-l3-ex3` — Corregir `og:` con `name` y `canonical` relativa**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar errores frecuentes de metadatos SEO (`name="og:*"` en lugar de `property`, canonical relativa y `noindex` accidental).
   - **Enunciado**: Esta cabecera tiene tres fallos: `canonical` usa una ruta relativa, `og:title` usa `name` en lugar de `property`, y `robots` bloquea la indexación (`noindex`) en una página pública. Corrígelo dejando `href="https://ejemplo.org/guia"`, `property="og:title"` y `content="index, follow"`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Guía de Formularios</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="canonical" href="/guia">
  <meta name="og:title" content="Guía de Formularios">
</head>
<body>
  <main><h1>Guía de Formularios</h1></main>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: meta[name="robots"][content="index, follow"] | link[rel="canonical"][href="https://ejemplo.org/guia"] | meta[property="og:title"]
```
   - **Validación**: `mustContain`: `["content=\"index, follow\"", "href=\"https://ejemplo.org/guia\"", "property=\"og:title\""]` | `mustNotContain`: `["noindex", "href=\"/guia\"", "name=\"og:title\""]` | `hiddenValidation`: verifica corrección de los tres metadatos en `<head>`.
   - **hint**: Cambia `noindex, nofollow` por `index, follow`, completa la URL absoluta en `canonical` y cambia `name="og:title"` a `property="og:title"`.

4. **`html-u6-l3-ex4` — Cabecera SEO y social completa para ficha de curso**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `charset`, `viewport`, `title`, `description`, `robots`, `canonical`, `og:*` y `twitter:card` en un documento completo.
   - **Enunciado**: Completa el `<head>` para la página `https://ejemplo.org/curso-aria`: `charset="UTF-8"`, `viewport`, `<title>Curso Práctico de ARIA</title>`, `meta description` con `Domina aria-label, aria-expanded y regiones vivas en HTML5.`, `robots` en `index, follow`, `canonical` hacia esa URL, `og:type` (`"article"`), `og:title` (`"Curso Práctico de ARIA"`), `og:description`, `og:url`, `og:image` (`"https://ejemplo.org/img/aria.png"`) y `meta name="twitter:card"` (`"summary_large_image"`).
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Completa aquí todos los metadatos SEO y sociales -->
</head>
<body>
  <main>
    <h1>Curso Práctico de ARIA</h1>
  </main>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: head contiene title, description, robots, canonical, 5 og:*, twitter:card="summary_large_image"
```
   - **Validación**: `mustContain`: `["<title>Curso Práctico de ARIA</title>", "name=\"description\"", "content=\"index, follow\"", "rel=\"canonical\"", "property=\"og:type\"", "property=\"og:title\"", "property=\"og:description\"", "property=\"og:url\"", "property=\"og:image\"", "name=\"twitter:card\""]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma todos los metadatos requeridos en `<head>` con URLs `https://`.
   - **hint**: Recuerda usar `property` para los `og:*` y `name` para `description`, `robots` y `twitter:card`.

---

#### Lección U6-L04: Datos estructurados con JSON-LD

- **Código**: `U6-L04`
- **Título**: Datos estructurados con JSON-LD
- **xpReward**: 220
- **Duración estimada**: 16 min
- **Prerequisito**: `U6-L03`

##### Objetivo pedagógico
Describir el significado explícito de una página para buscadores mediante bloques `<script type="application/ld+json">` utilizando vocabulario Schema.org (`@context`, `@type` como `Article` o `Course`) y JSON sintácticamente válido.

##### Contexto práctico
Un motor de búsqueda puede leer el texto de tu `<h1>` y `<p>`, pero no siempre deduce con certeza quién es el autor, cuándo se publicó el artículo o cuál es el proveedor de un curso. JSON-LD añade una ficha estructurada legible por máquina sin contaminar el HTML visible.

##### Teoría detallada
**JSON-LD** (*JavaScript Object Notation for Linked Data*) es el formato recomendado para datos estructurados en HTML5. Se coloca dentro de `<head>` (o al final de `<body>`) usando una etiqueta **`<script type="application/ld+json">`**:
- Al llevar `type="application/ld+json"`, el navegador **no lo ejecuta como código JavaScript**; actúa exclusivamente como un bloque de datos JSON estático y seguro.
- Todo objeto JSON-LD válido incluye:
  - **`"@context": "https://schema.org"`**
  - **`"@type"`**: tipo de entidad (por ejemplo `"Article"`, `"Course"`, `"Organization"` o `"BreadcrumbList"`).
  - Propiedades específicas del tipo elegido, como `"headline"`, `"datePublished"`, `"inLanguage": "es"`, `"author"` (`{"@type": "Person", "name": "..."}`) para `Article`, o `"name"`, `"description"` y `"provider"` (`{"@type": "Organization", "name": "..."}`) para `Course`.

Es crucial respetar la **sintaxis estricta de JSON**: todas las claves y textos van con **comillas dobles `"`** y **no se permiten comas finales** (*trailing commas*) después de la última propiedad.

##### Comparación / Errores comunes (`comparison`)
- **Dejar una coma sobrante tras el último campo en JSON-LD**: invalida el `JSON.parse()` completo y hace que los buscadores descarten toda la ficha estructurada.
- **Usar comillas simples `'...'` o dejar claves sin comillas**: es válido en objetos JS, pero inválido en JSON estricto.
- **Declarar información en JSON-LD que no existe en el contenido visible de la página**: infringe las guías de calidad de los buscadores; los datos estructurados deben reflejar el contenido real del documento.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Aislamiento de tipo (`type="application/ld+json"`)**: el parser trata el contenido como datos inertes, nunca como código ejecutable.
2. **Validación sintáctica JSON**: comprueba comillas dobles estrictas y ausencia de comas finales.
3. **Resolución de esquema (`@context` + `@type`)**: mapea las propiedades (`headline`, `name`, `provider`) al vocabulario Schema.org.
4. **Correspondencia visible**: verifica coherencia entre los campos JSON-LD y los encabezados/fechas visibles en `<main>`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u6-l4-example-1`) — Datos estructurados para un `Article`**
Artículo editorial con `<time>` visible en `<main>` y su bloque JSON-LD `Article` equivalente en `<head>`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Semántica en Formularios</title>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Semántica en Formularios HTML5",
    "inLanguage": "es",
    "datePublished": "2026-05-10",
    "author": {
      "@type": "Person",
      "name": "Clara Méndez"
    }
  }
  </script>
</head>
<body>
  <main>
    <article>
      <h1>Semántica en Formularios HTML5</h1>
      <p>Por Clara Méndez · <time datetime="2026-05-10">10 de mayo de 2026</time></p>
    </article>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: script[type="application/ld+json"] JSON válido | @context="https://schema.org" | @type="Article" | headline="Semántica en Formularios HTML5" | datePublished="2026-05-10"
```

**Ejemplo 2 (`html-u6-l4-example-2`) — Datos estructurados para un `Course`**
Ficha de curso usando Schema.org `Course` con proveedor `Organization`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Curso de HTML5 — CodeNexus</title>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "HTML5 Semántico y Accesible",
    "description": "Recorrido completo por semántica, formularios, multimedia y SEO.",
    "inLanguage": "es",
    "provider": {
      "@type": "Organization",
      "name": "CodeNexus"
    }
  }
  </script>
</head>
<body>
  <main>
    <h1>HTML5 Semántico y Accesible</h1>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: script[type="application/ld+json"] JSON válido | @type="Course" | provider.@type="Organization" | provider.name="CodeNexus"
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u6-l4-ex1` — Ficha JSON-LD mínima de `Article`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir un bloque `<script type="application/ld+json">` sintácticamente válido con `@context`, `@type`, `headline` y `datePublished`.
   - **Enunciado**: Completa el bloque `<script type="application/ld+json">` en `<head>` definiendo `"@context": "https://schema.org"`, `"@type": "Article"`, `"headline": "Introducción a ARIA"` y `"datePublished": "2026-07-01"`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Introducción a ARIA</title>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org"
  }
  </script>
</head>
<body>
  <main><h1>Introducción a ARIA</h1></main>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: script[type="application/ld+json"] JSON.parse OK | @type="Article" | headline="Introducción a ARIA" | datePublished="2026-07-01"
```
   - **Validación**: `mustContain`: `["type=\"application/ld+json\"", "\"@context\": \"https://schema.org\"", "\"@type\": \"Article\"", "\"headline\": \"Introducción a ARIA\"", "\"datePublished\": \"2026-07-01\""]` | `mustNotContain`: `[]` | `hiddenValidation`: valida que `JSON.parse()` del contenido de `<script>` sea exitoso sin errores de sintaxis.
   - **hint**: Separa las propiedades con coma, pero no pongas coma después de `"2026-07-01"`.

2. **`html-u6-l4-ex2` — Entidad `Course` con `provider` anidado**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Modelar objetos anidados en Schema.org JSON-LD (`Course` → `provider` `Organization`).
   - **Enunciado**: Agrega dentro de `<head>` un `<script type="application/ld+json">` con `"@context": "https://schema.org"`, `"@type": "Course"`, `"name": "Accesibilidad Web"`, `"description": "Fundamentos de landmarks, teclado y ARIA."` y `"provider": { "@type": "Organization", "name": "Aula Abierta" }`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Accesibilidad Web</title>
  <!-- Añade aquí el bloque JSON-LD de Course -->
</head>
<body>
  <main><h1>Accesibilidad Web</h1></main>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: script[type="application/ld+json"] JSON.parse OK | @type="Course" | name="Accesibilidad Web" | provider.name="Aula Abierta"
```
   - **Validación**: `mustContain`: `["type=\"application/ld+json\"", "\"@type\": \"Course\"", "\"name\": \"Accesibilidad Web\"", "\"provider\"", "\"@type\": \"Organization\"", "\"Aula Abierta\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica objeto JSON válido y presencia de `provider.@type === "Organization"`.
   - **hint**: El valor de `"provider"` es un objeto `{ "@type": "Organization", "name": "Aula Abierta" }`.

3. **`html-u6-l4-ex3` — Depurar JSON-LD roto por comillas y coma final**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar errores comunes de sintaxis JSON dentro de `application/ld+json` (comillas simples, clave sin comillas, coma final y `type` incorrecto).
   - **Enunciado**: El bloque siguiente falla al analizarse: cambia `type="text/javascript"` por `type="application/ld+json"`, reemplaza las comillas simples por dobles, rodea `inLanguage` con comillas dobles y elimina la coma final sobrante tras `"es"`.
   - **initialCode**:
```html
<script type="text/javascript">
{
  "@context": "https://schema.org",
  "@type": 'Article',
  "headline": "Tablas Semánticas",
  inLanguage: "es",
}
</script>
```
   - **expectedOutput**:
```text
DOM verificado: script[type="application/ld+json"] JSON.parse OK | @type="Article" | headline="Tablas Semánticas" | inLanguage="es"
```
   - **Validación**: `mustContain`: `["type=\"application/ld+json\"", "\"@type\": \"Article\"", "\"inLanguage\": \"es\""]` | `mustNotContain`: `["text/javascript", "'Article'"]` | `hiddenValidation`: confirma que `JSON.parse()` funcione sin lanzar error.
   - **hint**: En JSON estricto todas las claves y valores de texto usan `"..."` y nunca hay coma antes de `}`.

4. **`html-u6-l4-ex4` — Documento coherente con SEO + JSON-LD + `<article>`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `<meta description>`, `canonical`, bloque JSON-LD `Article` y contenido `<main><article>` coherente entre sí.
   - **Enunciado**: Construye un documento HTML5 en español con: `<head>` que contenga `UTF-8`, `<title>Guía de JSON-LD</title>`, `<meta name="description" content="Cómo estructurar datos con Schema.org en HTML5.">`, `<link rel="canonical" href="https://ejemplo.org/json-ld">` y `<script type="application/ld+json">` válido (`@context`: `"https://schema.org"`, `@type`: `"Article"`, `headline`: `"Guía de JSON-LD"`, `datePublished`: `"2026-10-12"`, `author`: `{"@type": "Person", "name": "Luis Vega"}`); y en `<body>` un `<main><article><h1>Guía de JSON-LD</h1><p>Por Luis Vega · <time datetime="2026-10-12">12 de octubre de 2026</time></p></article></main>`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <!-- Completa title, description, canonical y script application/ld+json -->
</head>
<body>
  <!-- Completa main > article coherente con los datos -->
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: title + description + canonical + script[type="application/ld+json"] válido + main > article(h1, time[datetime="2026-10-12"])
```
   - **Validación**: `mustContain`: `["name=\"description\"", "rel=\"canonical\"", "type=\"application/ld+json\"", "\"@type\": \"Article\"", "\"Luis Vega\"", "<main>", "<article>", "datetime=\"2026-10-12\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica JSON-LD parseable y coincidencia de fecha/autor/título entre JSON-LD y `<article>`.
   - **hint**: Comprueba que `datePublished` (`2026-10-12`) y el nombre del autor (`Luis Vega`) coincidan en ambos lugares.

---

#### Examen de la Unidad 6: Accesibilidad web y SEO técnico

- **Título**: Evaluación: Accesibilidad web y SEO técnico
- **Descripción**: Valida el dominio de navegación por teclado (*skip links*, `tabindex`), reglas de ARIA (`aria-current`, `aria-expanded`, `aria-live`, `aria-labelledby`), metadatos SEO (`description`, `canonical`, `robots`, `og:*`, `twitter:*`) y datos estructurados JSON-LD.
- **passingScore**: 70
- **xpReward**: 300
- **Prerequisito**: `U6-L04`

##### Parte 1 — Teoría (6 preguntas)

1. **`html-u6-q1`** *(Tema: Valores de `tabindex`)*
   - **Enunciado**: ¿Por qué deben evitarse los valores positivos como `tabindex="1"` o `tabindex="5"` en HTML5?
   - **Opciones**:
     - `A`: Porque impiden enviar formularios con `method="post"`.
     - `B`: Porque alteran el orden natural de lectura del DOM y desorientan a quien navega por teclado.
     - `C`: Porque desactivan los metadatos `<meta>` dentro de `<head>`.
     - `D`: Porque bloquean la carga de imágenes SVG.
   - **Respuesta correcta**: `B`
   - **Explicación**: Los valores positivos fuerzan un orden artificial previo al resto del documento; basta ordenar bien el HTML y usar `tabindex="0"` o `tabindex="-1"` según corresponda.

2. **`html-u6-q2`** *(Tema: Primera Regla de ARIA)*
   - **Enunciado**: Según la Primera Regla de ARIA, ¿qué opción es la más correcta para crear un botón de envío?
   - **Opciones**:
     - `A`: `<div role="button" tabindex="0">Enviar</div>`
     - `B`: `<span aria-label="button">Enviar</span>`
     - `C`: `<button type="submit">Enviar</button>`
     - `D`: `<p role="button" aria-expanded="false">Enviar</p>`
   - **Respuesta correcta**: `C`
   - **Explicación**: Siempre se prefiere el elemento nativo `<button>`, que aporta semántica, enfoque por teclado y activación automática sin necesitar roles manuales.

3. **`html-u6-q3`** *(Tema: Diferencia en `aria-live`)*
   - **Enunciado**: Para anunciar una confirmación rutinaria como `"Borrador guardado"` sin interrumpir abruptamente lo que el lector de pantalla está leyendo en ese instante, ¿qué valor debes usar?
   - **Opciones**:
     - `A`: `aria-live="assertive"`
     - `B`: `aria-live="off"`
     - `C`: `aria-live="hidden"`
     - `D`: `aria-live="polite"`
   - **Respuesta correcta**: `D`
   - **Explicación**: `aria-live="polite"` espera a que termine el anuncio en curso antes de leer la actualización de estado.

4. **`html-u6-q4`** *(Tema: Atributo en Open Graph)*
   - **Enunciado**: ¿Cuál es la sintaxis válida para declarar el título de una tarjeta social Open Graph en `<head>`?
   - **Opciones**:
     - `A`: `<meta property="og:title" content="Guía de SEO">`
     - `B`: `<meta name="og:title" content="Guía de SEO">`
     - `C`: `<link rel="og:title" href="Guía de SEO">`
     - `D`: `<title property="og:title">Guía de SEO</title>`
   - **Respuesta correcta**: `A`
   - **Explicación**: El estándar Open Graph emplea el atributo `property` (`property="og:..."`), a diferencia de los metadatos estándar o Twitter Cards que emplean `name`.

5. **`html-u6-q5`** *(Tema: Propósito de `rel="canonical"`)*
   - **Enunciado**: ¿Qué problema resuelve `<link rel="canonical" href="https://ejemplo.org/curso">` en `<head>`?
   - **Opciones**:
     - `A`: Oculta la página completa a los motores de búsqueda.
     - `B`: Indica la URL principal oficial cuando existen variantes o parámetros duplicados apuntando al mismo contenido.
     - `C`: Inserta datos JSON-LD automáticamente en el cuerpo del artículo.
     - `D`: Activa el modo de pantalla completa en dispositivos móviles.
   - **Respuesta correcta**: `B`
   - **Explicación**: `rel="canonical"` consolida las señales SEO en una única URL absoluta de referencia evitando penalizaciones por duplicidad.

6. **`html-u6-q6`** *(Tema: Sintaxis de JSON-LD)*
   - **Enunciado**: ¿Qué error provoca que `<script type="application/ld+json">` sea rechazado por los analizadores de datos estructurados?
   - **Opciones**:
     - `A`: Incluir `"@context": "https://schema.org"`.
     - `B`: Colocar la etiqueta dentro de `<head>`.
     - `C`: Dejar una coma final después de la última propiedad o usar comillas simples.
     - `D`: Anidar un objeto `"provider"` con `"@type": "Organization"`.
   - **Respuesta correcta**: `C`
   - **Explicación**: JSON-LD exige sintaxis JSON estricta: comillas dobles obligatorias en claves y cadenas, y cero comas finales antes de cerrar llaves o corchetes.

##### Parte 2 — Práctica (3 retos integradores)

1. **`html-u6-p1` — Cabecera accesible con skip link, `aria-current` y región viva**
   - **Enunciado**: Construye una vista con: 1) `<a href="#zona-principal" class="skip-link">Saltar al contenido</a>`; 2) `<header><nav aria-label="Navegación principal"><a href="inicio.html">Inicio</a><a href="faq.html" aria-current="page">Preguntas</a></nav></header>`; 3) `<main id="zona-principal" tabindex="-1"><h1>Preguntas frecuentes</h1><button type="button" aria-expanded="false" aria-controls="resp-1">Ver respuesta</button><div id="resp-1" hidden><p>Disponible todo el año.</p></div><div role="status" aria-live="polite">1 pregunta cargada.</div></main>`.
   - **initialCode**:
```html
<!-- Construye el skip link, header/nav y main con controles ARIA -->
```
   - **expectedOutput**:
```text
DOM verificado: a.skip-link[href="#zona-principal"] | nav[aria-label] > a[aria-current="page"] | main#zona-principal[tabindex="-1"] | button[aria-expanded="false"][aria-controls="resp-1"] | div[role="status"][aria-live="polite"]
```
   - **Validación**: `mustContain`: `["href=\"#zona-principal\"", "aria-current=\"page\"", "id=\"zona-principal\"", "tabindex=\"-1\"", "aria-expanded=\"false\"", "aria-controls=\"resp-1\"", "aria-live=\"polite\""]` | `mustNotContain`: `["tabindex=\"1\""]` | `hiddenValidation`: verifica correspondencia de IDs `#zona-principal` y `#resp-1`.
   - **hint**: Revisa que el `<main>` tenga `id="zona-principal"` y `tabindex="-1"`, y el botón controle a `resp-1`.

2. **`html-u6-p2` — `<head>` SEO completo y tarjetas sociales**
   - **Enunciado**: Completa el `<head>` para `https://ejemplo.org/cursos/html`: `<meta charset="UTF-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, `<title>Curso de HTML5 | CodeNexus</title>`, `<meta name="description" content="Aprende HTML5 semántico, accesibilidad web y SEO técnico.">`, `<meta name="robots" content="index, follow">`, `<link rel="canonical" href="https://ejemplo.org/cursos/html">`, `<meta property="og:type" content="website">`, `<meta property="og:title" content="Curso de HTML5 | CodeNexus">`, `<meta property="og:url" content="https://ejemplo.org/cursos/html">`, `<meta property="og:image" content="https://ejemplo.org/img/html-og.png">` y `<meta name="twitter:card" content="summary_large_image">`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <!-- Agrega todos los metadatos solicitados -->
</head>
<body>
  <main><h1>Curso de HTML5</h1></main>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: head completo con title, description, robots="index, follow", canonical, 4 og:* (property) y twitter:card
```
   - **Validación**: `mustContain`: `["<title>Curso de HTML5 | CodeNexus</title>", "name=\"description\"", "content=\"index, follow\"", "rel=\"canonical\"", "property=\"og:type\"", "property=\"og:title\"", "property=\"og:url\"", "property=\"og:image\"", "name=\"twitter:card\""]` | `mustNotContain`: `["name=\"og:"]` | `hiddenValidation`: confirma URLs absolutas `https://` y uso de `property` en Open Graph.
   - **hint**: No confundas `property="og:..."` con `name="twitter:card"`.

3. **`html-u6-p3` — Datos estructurados JSON-LD de `Course`**
   - **Enunciado**: Crea un documento con `<head>` que incluya `UTF-8`, `<title>Taller de Accesibilidad</title>` y un `<script type="application/ld+json">` válido con `@context`: `"https://schema.org"`, `@type`: `"Course"`, `name`: `"Taller de Accesibilidad"`, `inLanguage`: `"es"`, `description`: `"Práctica guiada de HTML5 accesible."` y `provider`: `{"@type": "Organization", "name": "CodeNexus"}`; y en `<body>` un `<main><h1>Taller de Accesibilidad</h1></main>`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Taller de Accesibilidad</title>
  <!-- Inserta aquí el script JSON-LD válido -->
</head>
<body>
  <main><h1>Taller de Accesibilidad</h1></main>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: script[type="application/ld+json"] JSON.parse OK | @type="Course" | provider.name="CodeNexus" | main > h1="Taller de Accesibilidad"
```
   - **Validación**: `mustContain`: `["type=\"application/ld+json\"", "\"@context\": \"https://schema.org\"", "\"@type\": \"Course\"", "\"name\": \"Taller de Accesibilidad\"", "\"inLanguage\": \"es\"", "\"@type\": \"Organization\"", "\"CodeNexus\""]` | `mustNotContain`: `[]` | `hiddenValidation`: ejecuta validación estricta de sintaxis JSON sobre el contenido del `<script>`.
   - **hint**: Verifica que todas las claves estén entre comillas dobles y que la última línea de cada objeto no tenga coma al final.

---

### Unidad 7: HTML moderno, interacción nativa y arquitectura (`html-interactivo-y-arquitectura`)

#### Lección U7-L01: Acordeones y modales nativos sin JS complejo

- **Código**: `U7-L01`
- **Título**: Acordeones y modales nativos sin JS complejo
- **xpReward**: 210
- **Duración estimada**: 15 min
- **Prerequisito**: `U6-L04` (+ Examen U6)

##### Objetivo pedagógico
Construir paneles desplegables y acordeones exclusivos de forma declarativa con `<details>`, `<summary>`, `open` y el atributo `name` de agrupación, y estructurar cuadros de diálogo nativos accesibles mediante `<dialog>` (`open`, `aria-labelledby`, `<form method="dialog">`).

##### Contexto práctico
Durante años, crear unas preguntas frecuentes desplegables o un cuadro de confirmación exigía docenas de líneas de JavaScript y gestión manual de `aria-expanded` o teclas Escape. HTML5 moderno resuelve acordeones nativos con `<details>` y ventanas de diálogo con `<dialog>`, aportando soporte de teclado y accesibilidad de serie.

##### Teoría detallada
HTML5 ofrece dos patrones interactivos nativos sin dependencias externas:
1. **Acordeones y revelación progresiva (`<details>` y `<summary>`)**:
   - **`<details>`** envuelve el contenido desplegable. Si incluye el atributo booleano **`open`**, aparece expandido al cargar; sin `open`, inicia contraído.
   - **`<summary>`** debe ser el **primer hijo directo** de `<details>` y actúa como botón nativo accesible (responde a clic, Enter y Espacio, anunciando automáticamente su estado expandido o contraído).
   - **Acordeones exclusivos (`name`)**: si varios `<details>` comparten el mismo atributo **`name="faq"`**, el navegador permite que solo uno permanezca abierto a la vez sin escribir JavaScript.
2. **Cuadros de diálogo nativos (`<dialog>`)**:
   - **`<dialog>`** representa un modal o ventana de diálogo (con `open` visible inicialmente en modo no modal, o abierto como modal en aplicaciones interactivas).
   - Debe recibir un nombre accesible mediante **`aria-labelledby`** apuntando a su encabezado interno (`<h2>`).
   - Dentro de `<dialog>`, un **`<form method="dialog">`** permite que un `<button type="submit">` o `<button value="cerrar">` cierre nativamente el diálogo sin enviar peticiones HTTP.

##### Comparación / Errores comunes (`comparison`)
- **Colocar `<summary>` al final de `<details>` o envolverlo en un `<div>`**: `<summary>` debe ser el primer hijo directo de `<details>` para funcionar como disparador nativo.
- **Usar `open="false"` en `<details>` o `<dialog>`**: `open` es un **atributo booleano**; su mera presencia en el HTML mantiene abierto el elemento aunque su valor sea `"false"`. Para que inicie cerrado, omite el atributo `open`.
- **Crear un modal con un `<div class="modal">` sin `<dialog>`**: pierde el rol de diálogo nativo, la gestión del foco y el cierre integrado con `<form method="dialog">`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Disparador nativo (`<summary>`)**: el primer hijo de `<details>` recibe foco de teclado y alterna automáticamente el atributo `open`.
2. **Exclusividad declarativa (`name`)**: al abrir un `<details name="grupo">`, el navegador retira `open` de sus hermanos con el mismo `name`.
3. **Diálogo etiquetado (`<dialog aria-labelledby>`)**: expone el rol de diálogo y su título asociado al árbol de accesibilidad.
4. **Cierre nativo (`<form method="dialog">`)**: pulsar el botón interno cierra el `<dialog>` y devuelve el resultado sin recargar la página.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u7-l1-example-1`) — Acordeón exclusivo con `<details name>`**
Tres preguntas frecuentes agrupadas bajo `name="faq"`, con la primera abierta por defecto mediante `open`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Preguntas Frecuentes</title>
</head>
<body>
  <main>
    <h1>Ayuda rápida</h1>
    <details name="faq" open>
      <summary>¿Necesito instalar herramientas?</summary>
      <p>No, todas las prácticas se ejecutan en el navegador.</p>
    </details>
    <details name="faq">
      <summary>¿Cómo guardo mi progreso?</summary>
      <p>Completa los cuatro ejercicios de cada lección para avanzar.</p>
    </details>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: details[name="faq"]=2 | details[0][open] > summary:first-child | details[1] sin open > summary:first-child
```

**Ejemplo 2 (`html-u7-l1-example-2`) — Cuadro `<dialog>` con `<form method="dialog">`**
Diálogo de confirmación accesible con `aria-labelledby` y botón de cierre declarativo.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Confirmación Nativa</title>
</head>
<body>
  <dialog open aria-labelledby="titulo-aviso">
    <h2 id="titulo-aviso">Cambios guardados</h2>
    <p>Tu configuración de idioma se actualizó correctamente.</p>
    <form method="dialog">
      <button type="submit" value="aceptar">Entendido</button>
    </form>
  </dialog>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: dialog[open][aria-labelledby="titulo-aviso"] > (h2#titulo-aviso, p, form[method="dialog"] > button[type="submit"])
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u7-l1-ex1` — Panel desplegable básico con `<details>`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Construir un bloque `<details>` con `<summary>` como primer hijo y atributo `open`.
   - **Enunciado**: Crea un elemento `<details open>` cuyo `<summary>` diga `Ver requisitos técnicos` y contenga un párrafo `<p>Navegador moderno actualizado con soporte HTML5.</p>`.
   - **initialCode**:
```html
<!-- Agrega el bloque details abierto inicialmente -->
```
   - **expectedOutput**:
```text
DOM verificado: details[open] > summary:first-child="Ver requisitos técnicos" + p="Navegador moderno actualizado con soporte HTML5."
```
   - **Validación**: `mustContain`: `["<details open>", "<summary>Ver requisitos técnicos</summary>", "<p>Navegador moderno actualizado con soporte HTML5.</p>", "</details>"]` | `mustNotContain`: `["open=\"false\""]` | `hiddenValidation`: verifica que `<summary>` sea el primer hijo directo de `<details>`.
   - **hint**: Pon `<summary>...</summary>` justo después de `<details open>` y antes del `<p>`.

2. **`html-u7-l1-ex2` — Acordeón exclusivo con atributo `name`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Vincular múltiples `<details>` mediante `name="..."` para comportamiento de acordeón exclusivo.
   - **Enunciado**: Construye tres bloques `<details>` para un temario bajo `name="modulos"`: `Módulo 1: Estructura` (abierto con `open`, párrafo `Documentos y jerarquía.`), `Módulo 2: Tablas` (cerrado, párrafo `Datos bidimensionales.`) y `Módulo 3: Formularios` (cerrado, párrafo `Controles y validación.`).
   - **initialCode**:
```html
<section>
  <h2>Temario</h2>
  <!-- Agrega los 3 details con name="modulos" -->
</section>
```
   - **expectedOutput**:
```text
DOM verificado: details[name="modulos"]=3 | exactamente 1 con [open] (el primero) | cada details con summary:first-child
```
   - **Validación**: `mustContain`: `["name=\"modulos\"", "<details name=\"modulos\" open>", "<summary>Módulo 1: Estructura</summary>", "<summary>Módulo 2: Tablas</summary>", "<summary>Módulo 3: Formularios</summary>"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma 3 `<details>` con `name="modulos"` y solo el primero con `open`.
   - **hint**: Repite `name="modulos"` en los tres `<details>`, agregando `open` únicamente en el primero.

3. **`html-u7-l1-ex3` — Corregir `open="false"` y `<summary>` mal ubicado**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Eliminar el error booleano `open="false"` y mover `<summary>` al inicio de `<details>`, además de corregir un `<dialog>` sin `method="dialog"`.
   - **Enunciado**: Este código tiene tres errores: el `<details>` usa `open="false"` (que lo mantiene abierto) y dejó `<summary>` al final; además el `<dialog>` no tiene `aria-labelledby` ni `method="dialog"` en su `<form>`. Quita `open="false"` de `<details>`, sube `<summary>` como primer hijo, añade `aria-labelledby="tit-modal"` al `<dialog>` y agrega `method="dialog"` al `<form>`.
   - **initialCode**:
```html
<details open="false">
  <p>Contenido secundario oculto al inicio.</p>
  <summary>Mostrar nota</summary>
</details>

<dialog open>
  <h2 id="tit-modal">Aviso de sesión</h2>
  <form>
    <button type="submit">Cerrar</button>
  </form>
</dialog>
```
   - **expectedOutput**:
```text
DOM verificado: details (sin atributo open) > summary:first-child + p | dialog[open][aria-labelledby="tit-modal"] > h2#tit-modal + form[method="dialog"]
```
   - **Validación**: `mustContain`: `["<details>", "<summary>Mostrar nota</summary>", "aria-labelledby=\"tit-modal\"", "method=\"dialog\""]` | `mustNotContain`: `["open=\"false\""]` | `hiddenValidation`: verifica que `<details>` no tenga atributo `open` y `<summary>` sea su primer hijo.
   - **hint**: Recuerda que los atributos booleanos como `open` se quitan por completo para representar falso.

4. **`html-u7-l1-ex4` — Centro de ayuda con acordeón y diálogo de confirmación**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar `<main>`, acordeón exclusivo `<details name="ayuda">` y `<dialog>` etiquetado con cierre `<form method="dialog">`.
   - **Enunciado**: Dentro de `<main>`, añade `<h1>Soporte</h1>`, un acordeón de dos `<details name="ayuda">` (`Horario` con `open` y `<p>Lunes a viernes.</p>`, y `Contacto` cerrado con `<p>soporte@ejemplo.org</p>`), y un `<dialog open aria-labelledby="tit-dlg"><h2 id="tit-dlg">Estado del servicio</h2><p>Todos los sistemas operativos.</p><form method="dialog"><button type="submit">Aceptar</button></form></dialog>`.
   - **initialCode**:
```html
<main>
  <h1>Soporte</h1>
  <!-- Construye los dos details y el dialog aquí -->
</main>
```
   - **expectedOutput**:
```text
DOM verificado: main > details[name="ayuda"](2: 1 open, 1 cerrado) + dialog[open][aria-labelledby="tit-dlg"] > (h2#tit-dlg, p, form[method="dialog"] > button[type="submit"])
```
   - **Validación**: `mustContain`: `["name=\"ayuda\"", "<dialog open aria-labelledby=\"tit-dlg\">", "id=\"tit-dlg\"", "method=\"dialog\""]` | `mustNotContain`: `["open=\"false\""]` | `hiddenValidation`: verifica 2 `<details>` con `name="ayuda"` y 1 `<dialog>` accesible completo.
   - **hint**: Cada `<details>` debe iniciar inmediatamente con `<summary>...</summary>`.

---

#### Lección U7-L02: Fragmentos reutilizables y atributos de datos

- **Código**: `U7-L02`
- **Título**: Fragmentos reutilizables y atributos de datos
- **xpReward**: 220
- **Duración estimada**: 15 min
- **Prerequisito**: `U7-L01`

##### Objetivo pedagógico
Definir plantillas HTML inertes con `<template>`, almacenar metadatos propios de la aplicación mediante atributos `data-*` válidos y distinguir el ocultamiento visual/semántico (`hidden`) de la desactivación interactiva de subárboles (`inert`).

##### Contexto práctico
Cuando una aplicación genera filas de tabla, tarjetas o notificaciones repetidas, incrustar HTML dentro de cadenas concatenadas es propenso a errores. `<template>` permite guardar el fragmento HTML válido en el propio documento sin renderizarlo hasta que se necesite, mientras `data-*` guarda identificadores limpios y `inert` bloquea fondos detrás de un modal.

##### Teoría detallada
HTML5 moderno incluye herramientas declarativas esenciales para arquitectura de interfaces:
1. **`<template id="...">`**: contiene fragmentos de HTML que el navegador **parsea y valida**, pero **no renderiza ni muestra** en la página ni descarga sus recursos multimedia hasta ser clonados. Es el molde oficial para contenido repetitivo y Web Components.
2. **Atributos de datos personalizados (`data-*`)**: permiten adjuntar metadatos propios del dominio sobre cualquier elemento HTML sin inventar atributos no estándar ni contaminar clases CSS (por ejemplo, `data-curso-id="html-101"` o `data-estado="activo"`). Los nombres tras `data-` deben ir en **minúsculas** sin espacios ni letras mayúsculas.
3. **`hidden` frente a `inert`**:
   - **`hidden`**: oculta el elemento tanto visualmente como del árbol de accesibilidad (como `display: none`). En HTML moderno también existe `hidden="until-found"`, que permite que la búsqueda del navegador (`Ctrl+F`) encuentre texto y revele la sección.
   - **`inert`**: atributo booleano que mantiene visible el bloque, pero lo vuelve **completamente no interactivo** (ignora clics, foco de Tab y lectores de pantalla). Es clave para deshabilitar el fondo de la página (`<main inert>`) mientras un diálogo modal permanece abierto encima.

##### Comparación / Errores comunes (`comparison`)
- **Usar atributos inventados como `curso-id="42"` en lugar de `data-curso-id="42"`**: produce HTML no estándar que puede colisionar con futuras propiedades de HTML; usa siempre el prefijo `data-`.
- **Escribir mayúsculas en `data-*` (`data-userId`)**: en HTML los nombres de atributos son insensibles a mayúsculas, por lo que `dataset` convierte guiones a *camelCase*; escribe siempre `data-user-id` en kebab-case.
- **Confundir `hidden` con `inert`**: `hidden` hace desaparecer el bloque de pantalla; `inert` lo deja visible pero inaccesible al ratón, teclado y tecnologías de asistencia (ideal para un fondo bloqueado tras un modal).

##### Visualización interactiva (`ConceptVisualizer`)
1. **Molde inerte (`<template>`)**: el parser valida las etiquetas internas pero las mantiene fuera del flujo visible (`content` fragment).
2. **Metadatos limpios (`data-*`)**: cada nodo expone pares clave-valor de negocio sin alterar la semántica ni el diseño.
3. **Ocultamiento total (`hidden`)**: retira el bloque de la vista y del árbol de accesibilidad.
4. **Bloqueo interactivo (`inert`)**: mantiene la región visible en pantalla pero bloquea foco Tab, clics y lectura asistida mientras un modal está activo.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u7-l2-example-1`) — Plantilla `<template>` con atributos `data-*`**
Molde reutilizable para tarjetas de lección con metadatos `data-*` en minúsculas.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Plantilla de Tarjeta</title>
</head>
<body>
  <ul id="lista-lecciones">
    <li data-unidad="1" data-nivel="basico">Anatomía HTML5</li>
  </ul>

  <template id="tpl-leccion">
    <li data-unidad="" data-nivel="">
      <h3></h3>
      <p></p>
    </li>
  </template>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: ul#lista-lecciones > li[data-unidad="1"][data-nivel="basico"] | template#tpl-leccion presente y oculto del flujo visible
```

**Ejemplo 2 (`html-u7-l2-example-2`) — Uso de `inert` en el fondo junto a `<dialog open>` y `hidden`**
Diálogo activo sobre un `<main inert>` para impedir navegación hacia el fondo, más un bloque auxiliar oculto con `hidden`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Estados hidden e inert</title>
</head>
<body>
  <main inert>
    <h1>Panel principal</h1>
    <button type="button">Acción bloqueada mientras el aviso esté abierto</button>
    <p id="nota-oculta" hidden>Detalle oculto hasta activarse.</p>
  </main>

  <dialog open aria-labelledby="dlg-titulo">
    <h2 id="dlg-titulo">Confirmar cierre</h2>
    <form method="dialog">
      <button type="submit">Aceptar</button>
    </form>
  </dialog>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: main[inert] > (h1, button, p#nota-oculta[hidden]) | dialog[open][aria-labelledby="dlg-titulo"]
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u7-l2-ex1` — Añadir atributos `data-*` en kebab-case**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Adjuntar metadatos válidos `data-*` en elementos de lista HTML5.
   - **Enunciado**: Añade a cada `<li>` de la lista los atributos `data-codigo` y `data-duracion-min`: el primero con `"html-1"` y `"12"`, y el segundo con `"html-2"` y `"15"`.
   - **initialCode**:
```html
<ul>
  <li>Anatomía de documento</li>
  <li>Jerarquía de encabezados</li>
</ul>
```
   - **expectedOutput**:
```text
DOM verificado: li[0][data-codigo="html-1"][data-duracion-min="12"] | li[1][data-codigo="html-2"][data-duracion-min="15"]
```
   - **Validación**: `mustContain`: `["data-codigo=\"html-1\"", "data-duracion-min=\"12\"", "data-codigo=\"html-2\"", "data-duracion-min=\"15\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que ambos `<li>` tengan ambos atributos `data-*` exactos.
   - **hint**: Escribe `<li data-codigo="html-1" data-duracion-min="12">...</li>` en el primero y de forma análoga en el segundo.

2. **`html-u7-l2-ex2` — Definir plantilla reutilizable `<template>`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Estructurar un fragmento HTML5 inerte dentro de `<template id="...">`.
   - **Enunciado**: Crea una etiqueta `<template id="tpl-alerta">` que contenga un `<div role="status" aria-live="polite" data-tipo="info"><p>Mensaje de plantilla</p></div>`.
   - **initialCode**:
```html
<!-- Define el template reutilizable aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: template#tpl-alerta con fragmento interno div[role="status"][aria-live="polite"][data-tipo="info"] > p="Mensaje de plantilla"
```
   - **Validación**: `mustContain`: `["<template id=\"tpl-alerta\">", "role=\"status\"", "aria-live=\"polite\"", "data-tipo=\"info\"", "<p>Mensaje de plantilla</p>", "</template>"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el `DocumentFragment` interno del `<template>` con la estructura solicitada.
   - **hint**: Recuerda que el contenido de `<template>` lleva HTML estándar válido dentro de `<template id="tpl-alerta">...</template>`.

3. **`html-u7-l2-ex3` — Corregir atributos inventados y diferenciar `hidden` de `inert`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Migrar atributos no estándar a `data-*` en minúsculas y elegir `inert` para el fondo visible bajo un modal.
   - **Enunciado**: Repara este bloque: 1) cambia `itemId="99"` por `data-item-id="99"` en el `<article>`; 2) el `<main>` tiene `hidden` por error cuando debería permanecer visible pero bloqueado detrás del `<dialog open>`: cambia `hidden` por `inert` en `<main>`; 3) añade `hidden` al `<p id="ayuda-extra">` que sí debe permanecer oculto.
   - **initialCode**:
```html
<main hidden>
  <article itemId="99">
    <h1>Producto destacado</h1>
    <p id="ayuda-extra">Especificaciones extendidas ocultas.</p>
  </article>
</main>
<dialog open aria-labelledby="tit-compra">
  <h2 id="tit-compra">Resumen</h2>
  <form method="dialog"><button type="submit">Cerrar</button></form>
</dialog>
```
   - **expectedOutput**:
```text
DOM verificado: main[inert] > article[data-item-id="99"] > p#ayuda-extra[hidden] | dialog[open]
```
   - **Validación**: `mustContain`: `["<main inert>", "data-item-id=\"99\"", "id=\"ayuda-extra\" hidden"]` | `mustNotContain`: `["<main hidden>", "itemId="]` | `hiddenValidation`: verifica `inert` en `<main>`, `data-item-id="99"` en `<article>` y `hidden` en `#ayuda-extra`.
   - **hint**: Reemplaza `<main hidden>` por `<main inert>`, `itemId="99"` por `data-item-id="99"` y agrega `hidden` en `<p id="ayuda-extra" hidden>`.

4. **`html-u7-l2-ex4` — Arquitectura combinada de plantilla, `data-*` y estado `inert`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `<main inert>`, `<article data-*>`, `<section hidden>`, `<template id>` y `<dialog open>`.
   - **Enunciado**: Construye una página con: 1) `<main inert><article data-curso="html" data-unidad="7"><h1>Arquitectura</h1><section id="panel-avanzado" hidden><h2>Detalles ocultos</h2></section></article></main>`; 2) `<template id="tpl-tarjeta"><article data-curso=""><h2 class="titulo"></h2></article></template>`; 3) `<dialog open aria-labelledby="dlg-bienvenida"><h2 id="dlg-bienvenida">Aviso</h2><form method="dialog"><button type="submit">Continuar</button></form></dialog>`.
   - **initialCode**:
```html
<!-- Construye main[inert], template y dialog[open] -->
```
   - **expectedOutput**:
```text
DOM verificado: main[inert] > article[data-curso="html"][data-unidad="7"] > section#panel-avanzado[hidden] | template#tpl-tarjeta | dialog[open][aria-labelledby="dlg-bienvenida"]
```
   - **Validación**: `mustContain`: `["<main inert>", "data-curso=\"html\"", "data-unidad=\"7\"", "id=\"panel-avanzado\" hidden", "<template id=\"tpl-tarjeta\">", "aria-labelledby=\"dlg-bienvenida\"", "method=\"dialog\""]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba los tres bloques raíz (`main`, `template`, `dialog`) con todos sus atributos.
   - **hint**: Asegúrate de que `main`, `template` y `dialog` sean hermanos directos en el documento.

---

#### Lección U7-L03: Rendimiento en el HTML del documento

- **Código**: `U7-L03`
- **Título**: Rendimiento en el HTML del documento
- **xpReward**: 230
- **Duración estimada**: 16 min
- **Prerequisito**: `U7-L02`

##### Objetivo pedagógico
Optimizar el orden de carga en `<head>` y el documento mediante `rel="preload"`, distinguir el impacto de `<script defer>` frente a `async` sobre el parseo HTML, priorizar el recurso principal con `fetchpriority="high"` y prevenir cambios de diseño (*CLS*) declarando dimensiones explícitas.

##### Contexto práctico
Incluso el mejor CSS o servidor falla si el propio documento HTML bloquea el renderizado poniendo un `<script>` síncrono en `<head>`, olvida `width` y `height` en imágenes generando saltos visuales (CLS), o esconde la tipografía e imagen principal hasta el final de la cascada de carga.

##### Teoría detallada
Las decisiones directamente en el marcado HTML determinan la velocidad percibida (*Core Web Vitals*):
1. **Carga no bloqueante de scripts (`defer` vs `async`)**:
   - **`<script src="app.js">`** (sin atributos en `<head>`): **detiene** el análisis HTML mientras descarga y ejecuta el archivo, retrasando la pintura inicial.
   - **`<script src="app.js" defer>`**: descarga en paralelo sin pausar el HTML y **espera a que el DOM termine de parsearse**, ejecutándose en orden secuencial antes de `DOMContentLoaded`. Es la opción recomendada para scripts de aplicación.
   - **`<script src="analitica.js" async>`**: descarga en paralelo pero se ejecuta **en cuanto termina de descargarse**, sin garantizar orden relativo entre varios scripts; útil solo para scripts independientes (p. ej. telemetría aislada).
2. **Sugerencias tempranas de recursos (`rel="preload"` y `fetchpriority`)**:
   - **`<link rel="preload" href="tipografia.woff2" as="font" type="font/woff2" crossorigin>`**: indica al navegador en `<head>` que descargue con alta prioridad un recurso crítico descubierto tarde. El atributo **`as`** (`font`, `image`, `style`) es obligatorio para asignar prioridad correcta; las fuentes requieren además **`crossorigin`**.
   - **`fetchpriority="high"`**: en la imagen hero principal (junto con evitar `loading="lazy"`), acelera el *Largest Contentful Paint* (LCP).
3. **Prevención de *Cumulative Layout Shift* (CLS)**:
   - Toda imagen (`<img>`) y marco (`<iframe>` / `<video>`) debe declarar **`width`** y **`height`** enteros para que el navegador reserve exactamente su relación de aspecto antes de que llegue el archivo binario.

##### Comparación / Errores comunes (`comparison`)
- **Usar `<link rel="preload">` sin el atributo `as`**: el navegador puede descargar el recurso dos veces o ignorar la prioridad adecuada.
- **Usar `async` para dos scripts donde el segundo depende del primero**: como `async` ejecuta en orden de llegada por red, produce fallos intermitentes de carrera; usa `defer`.
- **Poner `loading="lazy"` + `fetchpriority="high"` en la misma imagen**: son instrucciones contradictorias para el navegador.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Parser HTML en `<head>`**: lee `meta`, `title`, hojas de estilo y pistas `rel="preload"`.
2. **Cola paralela (`defer` vs `async`)**: `defer` descarga en segundo plano sin frenar el parseo y aguarda el DOM completo en orden; `async` interrumpe al terminar de bajar.
3. **Priorización LCP (`fetchpriority="high"`)**: promueve la imagen principal visible sin `loading="lazy"`.
4. **Reserva de geometría (`width` + `height`)**: fija la caja del elemento desde el HTML evitando saltos visuales (CLS = 0).

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u7-l3-example-1`) — `<head>` optimizado con `preload`, `defer` y `async`**
Declaración no bloqueante en `<head>` evaluada por estructura DOM en el entorno sandbox sin descargas externas.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Documento Optimizado</title>
  <link rel="preload" href="assets/fuente-principal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/estilos.css">
  <script src="assets/app.js" defer></script>
  <script src="assets/metricas.js" async></script>
</head>
<body>
  <main>
    <h1>Arquitectura rápida</h1>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: head > link[rel="preload"][as="font"][type="font/woff2"][crossorigin] + script[src="assets/app.js"][defer] + script[src="assets/metricas.js"][async]
```

**Ejemplo 2 (`html-u7-l3-example-2`) — Imagen LCP priorizada vs imagen inferior diferida sin CLS**
Contraste entre imagen superior con `fetchpriority="high"` e imagen inferior con `loading="lazy"`, ambas con `width` y `height`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Prevención de CLS y LCP</title>
</head>
<body>
  <main>
    <h1>Portada</h1>
    <img src="img/portada.webp" alt="Laboratorio de arquitectura web" width="1200" height="600" fetchpriority="high" decoding="async">
    <section>
      <h2>Galería inferior</h2>
      <img src="img/detalle.webp" alt="Esquema de nodos" width="600" height="400" loading="lazy" decoding="async">
    </section>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: img[0][width="1200"][height="600"][fetchpriority="high"] (sin loading="lazy") | img[1][width="600"][height="400"][loading="lazy"]
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u7-l3-ex1` — Precargar tipografía crítica en `<head>`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Configurar `<link rel="preload">` con `as`, `type` y `crossorigin` para fuentes.
   - **Enunciado**: Añade dentro de `<head>` la precarga de `recursos/texto.woff2` usando `rel="preload"`, `as="font"`, `type="font/woff2"` y `crossorigin`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Precarga de Fuente</title>
  <!-- Añade el link preload aquí -->
</head>
<body>
  <main><h1>Tipografía lista</h1></main>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: head > link[rel="preload"][href="recursos/texto.woff2"][as="font"][type="font/woff2"][crossorigin]
```
   - **Validación**: `mustContain`: `["rel=\"preload\"", "href=\"recursos/texto.woff2\"", "as=\"font\"", "type=\"font/woff2\"", "crossorigin"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `<link>` viva dentro de `<head>` con todos los atributos solicitados.
   - **hint**: Las precargas de fuentes requieren siempre `as="font"` y el atributo `crossorigin`.

2. **`html-u7-l3-ex2` — Evitar bloqueo de parseo con `defer` y `async`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Elegir `defer` para scripts ordenados de aplicación y `async` para telemetría independiente.
   - **Enunciado**: En el `<head>`, añade `defer` a los scripts dependientes del DOM (`nucleo.js` e `interfaz.js`) para mantener su orden de ejecución sin bloquear el HTML, y añade `async` al script independiente `telemetria.js`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Carga de Scripts</title>
  <script src="js/nucleo.js"></script>
  <script src="js/interfaz.js"></script>
  <script src="js/telemetria.js"></script>
</head>
<body>
  <main><h1>Aplicación</h1></main>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: script[src="js/nucleo.js"][defer] | script[src="js/interfaz.js"][defer] | script[src="js/telemetria.js"][async]
```
   - **Validación**: `mustContain`: `["src=\"js/nucleo.js\" defer", "src=\"js/interfaz.js\" defer", "src=\"js/telemetria.js\" async"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `nucleo.js` e `interfaz.js` usen `defer` y `telemetria.js` use `async`.
   - **hint**: No pongas `async` en `nucleo.js` ni en `interfaz.js` porque dependen entre sí y necesitan ejecutarse en orden con `defer`.

3. **`html-u7-l3-ex3` — Corregir imagen LCP sin dimensiones y contradicción de carga**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Eliminar `loading="lazy"` de la imagen hero, agregar `fetchpriority="high"` y fijar `width`/`height` para prevenir CLS.
   - **Enunciado**: La imagen principal del encabezado (`img/hero.webp`) tiene `loading="lazy"` por error y le faltan sus dimensiones intrínsecas (`width="960"`, `height="540"`). Reemplaza `loading="lazy"` por `fetchpriority="high"` y agrega `width="960"` y `height="540"`.
   - **initialCode**:
```html
<main>
  <h1>Portal de Noticias</h1>
  <img src="img/hero.webp" alt="Redacción central del diario" loading="lazy">
</main>
```
   - **expectedOutput**:
```text
DOM verificado: img[src="img/hero.webp"][width="960"][height="540"][fetchpriority="high"] (sin loading="lazy")
```
   - **Validación**: `mustContain`: `["width=\"960\"", "height=\"540\"", "fetchpriority=\"high\""]` | `mustNotContain`: `["loading=\"lazy\""]` | `hiddenValidation`: verifica ausencia de `loading="lazy"` y presencia de `width`, `height` y `fetchpriority="high"`.
   - **hint**: Borra `loading="lazy"` y agrega `width="960" height="540" fetchpriority="high"` en `<img>`.

4. **`html-u7-l3-ex4` — Cabecera y portada completas orientadas a Core Web Vitals**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `preload` de imagen LCP y fuente, `script[defer]`, imagen hero con `fetchpriority="high"` y segunda imagen diferida con dimensiones completas.
   - **Enunciado**: Construye un documento HTML5 con `<head>` que contenga `UTF-8`, `viewport`, `<title>Rendimiento Web</title>`, `<link rel="preload" href="assets/portada.webp" as="image">`, `<link rel="preload" href="assets/sans.woff2" as="font" type="font/woff2" crossorigin>` y `<script src="assets/ui.js" defer></script>`. En `<body>`, añade `<main><h1>Rendimiento Web</h1><img src="assets/portada.webp" alt="Gráfica de velocidad" width="1000" height="500" fetchpriority="high"><img src="assets/anexo.webp" alt="Comparativa secundaria" width="600" height="300" loading="lazy" decoding="async"></main>`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Agrega title, dos link preload y script defer -->
</head>
<body>
  <!-- Agrega main con h1 y ambas imágenes optimizadas -->
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: head(2 link[rel="preload"] + script[defer]) | main > (h1, img[0][fetchpriority="high"][width="1000"][height="500"], img[1][loading="lazy"][decoding="async"][width="600"][height="300"])
```
   - **Validación**: `mustContain`: `["as=\"image\"", "as=\"font\"", "crossorigin", "defer", "fetchpriority=\"high\"", "loading=\"lazy\"", "decoding=\"async\""]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma ambas imágenes con dimensiones y prioridades distintas en `<main>`.
   - **hint**: Revisa que el primer `<img>` NO tenga `loading="lazy"` y el segundo sí lo incluya junto a `decoding="async"`.

---

#### Lección U7-L04: Proyecto integrador — Landing documental semántica, accesible y optimizada para SEO

- **Código**: `U7-L04`
- **Título**: Proyecto integrador — Landing documental semántica, accesible y optimizada para SEO
- **xpReward**: 260
- **Duración estimada**: 18 min
- **Prerequisito**: `U7-L03`

##### Objetivo pedagógico
Integrar en una arquitectura documental completa todas las capas del curso: `<head>` técnico con SEO, Open Graph, JSON-LD y `preload`; navegación accesible con *skip link* y landmarks nombrados; contenido semántico con figuras, tabla de especificaciones, acordeón `<details>`, formulario validado y pie estructural.

##### Contexto práctico
En proyectos reales de ingeniería web, estas piezas nunca viven aisladas: una página de documentación o lanzamiento de producto exige que el `<head>`, las regiones de página, las tablas, los formularios y los controles nativos trabajen juntos en armonía sin conflictos de `id`, jerarquía ni accesibilidad.

##### Teoría detallada
Al diseñar una *landing* documental o página de producto completa desde cero, conviene seguir un orden arquitectónico en cuatro capas verificables:
1. **Capa de metadatos y rendimiento (`<head>`)**: `<!DOCTYPE html>`, `lang="es"`, `charset="UTF-8"`, `viewport`, `<title>`, `<meta name="description">`, `<link rel="canonical">`, etiquetas `og:*`, `<link rel="preload">` si aplica, y datos estructurados `<script type="application/ld+json">` válidos.
2. **Capa de orientación y navegación (`<body>` inicial)**: enlace *skip link* (`<a href="#contenido" class="skip-link">`), `<header>` con marca y `<nav aria-label="Navegación principal">` marcando la ruta activa con `aria-current="page"`.
3. **Capa de contenido principal (`<main id="contenido" tabindex="-1">`)**: un único `<h1>`, secciones temáticas `<section>` con `<h2>` continuos, figuras (`<figure>` + `<figcaption>`), tabla accesible (`<caption>`, `<thead>`, `<tbody>`, `scope`), acordeón declarativo (`<details name>`), y un formulario de contacto/registro (`<fieldset>`, `<legend>`, `<label for>`, validación nativa y `aria-describedby`).
4. **Capa de cierre (`<footer>`)**: información editorial y `<nav aria-label="Navegación legal">` diferenciada.

##### Comparación / Errores comunes (`comparison`)
- **Repetir `id` entre el formulario, la tabla y los landmarks**: cada `id` (`contenido`, `temario`, `correo`) debe ser estrictamente único en todo el documento.
- **Romper la secuencia de encabezados (`h1` → `h3`) al juntar varias secciones**: mantén siempre `<h1>` en la portada principal y `<h2>` para cada `<section>` de primer nivel.
- **Incluir datos en JSON-LD que contradicen el `<h1>` o `<title>`**: asegúrate de que el título y descripción visibles coincidan con los metadatos de `<head>`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Cabecera técnica (`<head>`)**: registra SEO, Open Graph, JSON-LD y sugerencias de precarga antes del renderizado.
2. **Entrada accesible (`skip-link` + `<header>`)**: habilita salto inmediato al `<main id tabindex="-1">` y distingue `<nav>`.
3. **Núcleo estructurado (`<main>`)**: articula secciones `<h2>`, `<figure>`, `<table>`, `<details>` y `<form>` validado con IDs únicos.
4. **Cierre y verificación (`<footer>`)**: cierra el árbol documental con navegación secundaria nombrada y cero errores de jerarquía.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`html-u7-l4-example-1`) — Cabecera SEO + JSON-LD + Landmark de entrada**
Primera mitad arquitectónica de una landing documental lista para producción.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Atlas de Diseño Accesible</title>
  <meta name="description" content="Guía práctica de patrones semánticos HTML5 para equipos de producto.">
  <link rel="canonical" href="https://ejemplo.org/atlas-accesible">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Atlas de Diseño Accesible">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "Atlas de Diseño Accesible",
    "inLanguage": "es",
    "provider": {
      "@type": "Organization",
      "name": "CodeNexus"
    }
  }
  </script>
</head>
<body>
  <a href="#contenido" class="skip-link">Saltar al contenido</a>
  <header>
    <nav aria-label="Navegación principal">
      <ul>
        <li><a href="index.html" aria-current="page">Inicio</a></li>
        <li><a href="#registro">Registro</a></li>
      </ul>
    </nav>
  </header>
  <main id="contenido" tabindex="-1">
    <h1>Atlas de Diseño Accesible</h1>
    <p>Publicado el <time datetime="2026-11-05">5 de noviembre de 2026</time>.</p>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: head(SEO + og:* + JSON-LD Course válido) | body > (skip-link, header > nav[aria-label], main#contenido[tabindex="-1"] > h1 + time[datetime])
```

**Ejemplo 2 (`html-u7-l4-example-2`) — Núcleo funcional con tabla, acordeón y formulario**
Segunda mitad arquitectónica integrando tabla con `scope`, `<details name>` y formulario en `<fieldset>`.
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Módulos y Registro</title>
</head>
<body>
  <main>
    <section aria-labelledby="tit-plan">
      <h2 id="tit-plan">Plan de sesiones</h2>
      <table>
        <caption>Sesiones abiertas</caption>
        <thead>
          <tr>
            <th scope="col">Bloque</th>
            <th scope="col">Duración</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Semántica</th>
            <td>45 min</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section aria-labelledby="tit-faq">
      <h2 id="tit-faq">Preguntas frecuentes</h2>
      <details name="faq-landing" open>
        <summary>¿Es gratuito el acceso inicial?</summary>
        <p>Sí, la primera unidad es abierta sin registro.</p>
      </details>
    </section>

    <section aria-labelledby="tit-reg">
      <h2 id="tit-reg">Solicitar información</h2>
      <form action="/consulta" method="post">
        <fieldset>
          <legend>Contacto</legend>
          <label for="email-contacto">Correo</label>
          <input id="email-contacto" name="email" type="email" required autocomplete="email">
        </fieldset>
        <button type="submit">Enviar</button>
      </form>
    </section>
  </main>
</body>
</html>
```
`expectedOutput`:
```text
DOM verificado: 3 section[aria-labelledby] | table(caption+thead+tbody+scope) | details[name="faq-landing"][open] | form > fieldset > legend + label/input[required]
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`html-u7-l4-ex1` — Capa `<head>` unificada de la landing**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Configurar simultáneamente `charset`, `viewport`, `title`, `description`, `canonical`, `og:title` y JSON-LD válido.
   - **Enunciado**: Completa el `<head>` del proyecto `Guía HTML5 Pro` (`https://ejemplo.org/guia-html5`) con: `<meta name="description" content="Especificación práctica de HTML5 accesible y SEO.">`, `<link rel="canonical" href="https://ejemplo.org/guia-html5">`, `<meta property="og:title" content="Guía HTML5 Pro">` y un `<script type="application/ld+json">` válido con `@context`: `"https://schema.org"`, `@type`: `"Article"` y `headline`: `"Guía HTML5 Pro"`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Guía HTML5 Pro</title>
  <!-- Añade description, canonical, og:title y script JSON-LD -->
</head>
<body>
  <main><h1>Guía HTML5 Pro</h1></main>
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: head > (meta[name="description"], link[rel="canonical"], meta[property="og:title"], script[type="application/ld+json"] JSON válido)
```
   - **Validación**: `mustContain`: `["name=\"description\"", "rel=\"canonical\"", "property=\"og:title\"", "type=\"application/ld+json\"", "\"@type\": \"Article\"", "\"Guía HTML5 Pro\""]` | `mustNotContain`: `[]` | `hiddenValidation`: valida sintaxis JSON del bloque JSON-LD y presencia de todos los metadatos.
   - **hint**: Revisa que el JSON-LD no tenga comas finales después de `"Guía HTML5 Pro"`.

2. **`html-u7-l4-ex2` — Cabecera con skip link, portada LCP e ilustración**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Unir *skip link*, `<header>`/`<nav aria-label>`, `<main id tabindex="-1">`, imagen hero con `fetchpriority="high"` y `<figure>`.
   - **Enunciado**: Completa el cuerpo de la landing con: `<a href="#contenido-landing" class="skip-link">Saltar al contenido</a>`, `<header><nav aria-label="Navegación principal"><a href="index.html" aria-current="page">Portada</a><a href="#temario">Temario</a></nav></header>`, y `<main id="contenido-landing" tabindex="-1"><h1>Arquitectura HTML5</h1><figure><img src="img/portada.webp" alt="Estructura semántica de página web" width="900" height="450" fetchpriority="high"><figcaption>Mapa visual de regiones HTML5.</figcaption></figure></main>`.
   - **initialCode**:
```html
<!-- Construye skip link, header/nav y main con figure -->
```
   - **expectedOutput**:
```text
DOM verificado: a.skip-link[href="#contenido-landing"] | header > nav[aria-label] > a[aria-current="page"] | main#contenido-landing[tabindex="-1"] > figure > img[fetchpriority="high"][width="900"][height="450"] + figcaption
```
   - **Validación**: `mustContain`: `["href=\"#contenido-landing\"", "aria-label=\"Navegación principal\"", "aria-current=\"page\"", "id=\"contenido-landing\"", "tabindex=\"-1\"", "fetchpriority=\"high\"", "<figcaption>"]` | `mustNotContain`: `["loading=\"lazy\""]` | `hiddenValidation`: verifica que la imagen hero no use `loading="lazy"` y el skip link apunte al `<main>`.
   - **hint**: Mantén `<figure>` dentro de `<main id="contenido-landing" tabindex="-1">`.

3. **`html-u7-l4-ex3` — Integrar tabla accesible y acordeón FAQ sin errores**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Auditar y corregir errores combinados de tabla (`caption`, `scope`), acordeón (`details` + `summary`) y enlaces externos (`rel`).
   - **Enunciado**: Corrige los 4 fallos en este bloque de landing: 1) mueve `<summary>¿Incluye ejemplos?</summary>` como primer hijo de `<details name="faq">`; 2) añade `scope="col"` a los `<th>` del `<thead>` y cambia `<td>Básico</td>` por `<th scope="row">Básico</th>`; 3) añade `rel="noopener noreferrer"` al enlace externo con `target="_blank"`.
   - **initialCode**:
```html
<section id="temario">
  <h2>Planes y dudas</h2>
  <table>
    <caption>Comparativa de acceso</caption>
    <thead>
      <tr>
        <th>Nivel</th>
        <th>Incluye</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Básico</td>
        <td>25 lecciones</td>
      </tr>
    </tbody>
  </table>
  <details name="faq" open>
    <p>Sí, 50 ejemplos verificables.</p>
    <summary>¿Incluye ejemplos?</summary>
  </details>
  <p><a href="https://html.spec.whatwg.org/" target="_blank">Consultar especificación</a></p>
</section>
```
   - **expectedOutput**:
```text
DOM verificado: th[scope="col"]=2 | th[scope="row"]="Básico" | details > summary:first-child | a[target="_blank"][rel="noopener noreferrer"]
```
   - **Validación**: `mustContain`: `["scope=\"col\"", "<th scope=\"row\">Básico</th>", "rel=\"noopener noreferrer\""]` | `mustNotContain`: `["<td>Básico</td>"]` | `hiddenValidation`: verifica que `<summary>` sea primer hijo de `<details>` y que ambos `<th>` de `<thead>` tengan `scope="col"`.
   - **hint**: Sube `<summary>...</summary>` justo debajo de `<details name="faq" open>`.

4. **`html-u7-l4-ex4` — Proyecto final completo de landing documental**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Ensamblar un documento HTML5 completo y válido de principio a fin uniendo SEO, JSON-LD, landmarks, tabla, acordeón, formulario validado y pie de página.
   - **Enunciado**: Construye el documento HTML5 completo (`<!DOCTYPE html>`, `<html lang="es">`) para `Manual de Semántica Web` (`https://ejemplo.org/manual`): 1) `<head>` con `UTF-8`, `viewport`, `<title>Manual de Semántica Web</title>`, `<meta name="description" content="Guía práctica de HTML5 accesible.">`, `<link rel="canonical" href="https://ejemplo.org/manual">` y `<script type="application/ld+json">` válido (`@context`: `"https://schema.org"`, `@type`: `"Course"`, `name`: `"Manual de Semántica Web"`); 2) `<a href="#main-doc" class="skip-link">Ir al contenido</a>`; 3) `<header><nav aria-label="Principal"><a href="index.html" aria-current="page">Inicio</a></nav></header>`; 4) `<main id="main-doc" tabindex="-1"><h1>Manual de Semántica Web</h1><section><h2>Resumen</h2><table><caption>Unidades</caption><thead><tr><th scope="col">Unidad</th><th scope="col">Tema</th></tr></thead><tbody><tr><th scope="row">1</th><td>Fundamentos</td></tr></tbody></table></section><section><h2>Dudas</h2><details name="dudas" open><summary>¿Es abierto?</summary><p>Sí, acceso libre.</p></details></section><section><h2>Boletín</h2><form action="/alta" method="post"><fieldset><legend>Suscripción</legend><label for="mail-doc">Correo</label><input id="mail-doc" name="correo" type="email" required autocomplete="email"></fieldset><button type="submit">Suscribir</button></form></section></main>`; 5) `<footer><nav aria-label="Legal"><a href="privacidad.html">Privacidad</a></nav></footer>`.
   - **initialCode**:
```html
<!-- Construye la landing documental completa aquí -->
```
   - **expectedOutput**:
```text
DOM verificado: doctype=html | html[lang="es"] | head(SEO+JSON-LD Course válido) | skip-link -> main#main-doc[tabindex="-1"] | 2 nav[aria-label] | table(caption+scope) | details[name="dudas"][open] | form > fieldset > legend + label/input[required] | footer
```
   - **Validación**: `mustContain`: `["<!DOCTYPE html>", "lang=\"es\"", "rel=\"canonical\"", "type=\"application/ld+json\"", "href=\"#main-doc\"", "aria-current=\"page\"", "<caption>Unidades</caption>", "scope=\"col\"", "scope=\"row\"", "<details name=\"dudas\" open>", "<fieldset>", "<legend>Suscripción</legend>", "for=\"mail-doc\"", "aria-label=\"Legal\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica documento HTML5 completo, JSON-LD parseable y cero IDs duplicados.
   - **hint**: Construye por bloques ordenados (`head` → `skip-link` → `header` → `main` con 3 `section` → `footer`) cuidando que no se repita ningún `id`.

---

#### Examen de la Unidad 7: HTML moderno, interacción nativa y arquitectura

- **Título**: Evaluación: HTML moderno, interacción nativa y arquitectura
- **Descripción**: Valida el dominio integrador de HTML5 moderno: `<details>`/`<summary>` con `name`, `<dialog>` con `<form method="dialog">`, `<template>`, `data-*`, `hidden` vs `inert`, optimización en `<head>` (`preload`, `defer`, `async`, `fetchpriority`, prevención de CLS) y arquitectura documental completa.
- **passingScore**: 70
- **xpReward**: 350
- **Prerequisito**: `U7-L04`

##### Parte 1 — Teoría (6 preguntas)

1. **`html-u7-q1`** *(Tema: Acordeones exclusivos nativos)*
   - **Enunciado**: ¿Cómo logras en HTML5 moderno que varios elementos `<details>` funcionen como un acordeón exclusivo (solo uno abierto a la vez) sin escribir JavaScript?
   - **Opciones**:
     - `A`: Asignando el mismo atributo `name` a todos los `<details>` del grupo.
     - `B`: Poniendo `open="false"` en cada `<details>`.
     - `C`: Envolviendo los `<details>` dentro de un `<template>`.
     - `D`: Añadiendo `defer` en el `<summary>`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Cuando varios elementos `<details>` comparten el mismo atributo `name`, el navegador cierra automáticamente el abierto al expandir otro del grupo.

2. **`html-u7-q2`** *(Tema: Atributo booleano `open`)*
   - **Enunciado**: Si escribes `<details open="false">`, ¿en qué estado se renderiza inicialmente el elemento?
   - **Opciones**:
     - `A`: Cerrado, porque su valor es `"false"`.
     - `B`: Abierto, porque `open` es un atributo booleano y su sola presencia activa el estado abierto.
     - `C`: Oculto completamente como si tuviera `hidden`.
     - `D`: Deshabilitado como si tuviera `inert`.
   - **Respuesta correcta**: `B`
   - **Explicación**: En HTML5 los atributos booleanos (`open`, `required`, `disabled`, `hidden`, `inert`) son verdaderos por el mero hecho de estar presentes; para desactivarlos deben omitirse del elemento.

3. **`html-u7-q3`** *(Tema: Diferencia entre `hidden` e `inert`)*
   - **Enunciado**: Mientras un `<dialog>` modal está abierto, quieres que el `<main>` de fondo siga viéndose en pantalla pero no pueda recibir foco de teclado, clics ni lectura por tecnologías de asistencia. ¿Qué atributo debes aplicar a `<main>`?
   - **Opciones**:
     - `A`: `hidden`
     - `B`: `preload`
     - `C`: `inert`
     - `D`: `defer`
   - **Respuesta correcta**: `C`
   - **Explicación**: `inert` desactiva la interactividad, el foco y la exposición accesible manteniendo el contenido visible; `hidden` lo ocultaría completamente de pantalla.

4. **`html-u7-q4`** *(Tema: Reglas de nombres en `data-*`)*
   - **Enunciado**: ¿Cuál es la forma estándar válida de almacenar un identificador personalizado de producto en un `<article>` HTML5?
   - **Opciones**:
     - `A`: `<article productId="405">`
     - `B`: `<article alt="405">`
     - `C`: `<article scope="405">`
     - `D`: `<article data-product-id="405">`
   - **Respuesta correcta**: `D`
   - **Explicación**: Todo atributo personalizado debe iniciar con el prefijo `data-` seguido de caracteres en minúsculas separados por guiones.

5. **`html-u7-q5`** *(Tema: `defer` frente a `async`)*
   - **Enunciado**: Tienes dos scripts en `<head>`: `base.js` y `componentes.js`, donde `componentes.js` depende de que `base.js` se haya ejecutado antes y ambos manipulan el DOM. ¿Qué atributo debes usar en ambos?
   - **Opciones**:
     - `A`: `defer`, porque descarga en paralelo, respeta el orden de aparición y ejecuta tras parsear el HTML.
     - `B`: `async`, porque ejecuta inmediatamente al terminar de bajar aunque no siga orden.
     - `C`: `loading="lazy"`, para retrasar los scripts al hacer scroll.
     - `D`: `type="application/ld+json"` en ambos archivos.
   - **Respuesta correcta**: `A`
   - **Explicación**: `defer` preserva el orden secuencial de los scripts y espera a que el árbol DOM esté completamente construido sin bloquear el parseo HTML.

6. **`html-u7-q6`** *(Tema: Prevención de CLS y prioridad LCP)*
   - **Enunciado**: ¿Qué combinación en `<img>` previene saltos visuales (*CLS*) y prioriza correctamente la imagen principal superior (*LCP*)?
   - **Opciones**:
     - `A`: Omitir `width`/`height` y añadir `loading="lazy"`.
     - `B`: Declarar `width` y `height` enteros junto con `fetchpriority="high"` sin `loading="lazy"`.
     - `C`: Poner `sandbox=""` en la etiqueta `<img>`.
     - `D`: Colocar la imagen dentro de `<template>`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `width` y `height` permiten reservar el espacio exacto antes de cargar la imagen (CLS = 0), mientras `fetchpriority="high"` sin `loading="lazy"` acelera su descarga temprana.

##### Parte 2 — Práctica (3 retos integradores)

1. **`html-u7-p1` — Acordeón exclusivo, plantilla y diálogo nativo**
   - **Enunciado**: Construye una vista con: 1) `<main inert>` que incluya dos `<details name="guia">` (`Paso 1` con `open` y `<p>Leer teoría.</p>`, y `Paso 2` cerrado con `<p>Resolver práctica.</p>`); 2) `<template id="tpl-nota"><p data-origen="sistema">Nota reutilizable</p></template>`; 3) `<dialog open aria-labelledby="tit-fin"><h2 id="tit-fin">Unidad completada</h2><form method="dialog"><button type="submit">Cerrar</button></form></dialog>`.
   - **initialCode**:
```html
<!-- Integra main[inert] con details, template y dialog -->
```
   - **expectedOutput**:
```text
DOM verificado: main[inert] > details[name="guia"](2: 1 open, 1 cerrado) | template#tpl-nota > p[data-origen="sistema"] | dialog[open][aria-labelledby="tit-fin"] > form[method="dialog"]
```
   - **Validación**: `mustContain`: `["<main inert>", "name=\"guia\"", "<template id=\"tpl-nota\">", "data-origen=\"sistema\"", "aria-labelledby=\"tit-fin\"", "method=\"dialog\""]` | `mustNotContain`: `["open=\"false\""]` | `hiddenValidation`: verifica que ambos `<details>` tengan `<summary>` como primer hijo y `<main>` tenga `inert`.
   - **hint**: Coloca `<template>` y `<dialog>` fuera de `<main inert>` para que el diálogo siga siendo interactivo.

2. **`html-u7-p2` — `<head>` de alto rendimiento con SEO y JSON-LD**
   - **Enunciado**: Crea un documento con `<head>` que contenga: `UTF-8`, `viewport`, `<title>Arquitectura HTML5</title>`, `<meta name="description" content="Buenas prácticas de rendimiento y estructura HTML5.">`, `<link rel="canonical" href="https://ejemplo.org/arquitectura">`, `<link rel="preload" href="assets/fuente.woff2" as="font" type="font/woff2" crossorigin>`, `<script src="assets/app.js" defer></script>`, `<script type="application/ld+json">` válido (`@context`: `"https://schema.org"`, `@type`: `"Article"`, `headline`: `"Arquitectura HTML5"`), y en `<body>` un `<main><h1>Arquitectura HTML5</h1><img src="assets/portada.webp" alt="Esquema general" width="1200" height="630" fetchpriority="high"></main>`.
   - **initialCode**:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <!-- Configura SEO, preload, defer y JSON-LD -->
</head>
<body>
  <!-- Agrega main con h1 e imagen LCP optimizada -->
</body>
</html>
```
   - **expectedOutput**:
```text
DOM verificado: head(description, canonical, preload[as="font"][crossorigin], script[defer], JSON-LD Article válido) | main > img[width="1200"][height="630"][fetchpriority="high"]
```
   - **Validación**: `mustContain`: `["rel=\"canonical\"", "rel=\"preload\"", "as=\"font\"", "crossorigin", "defer", "type=\"application/ld+json\"", "fetchpriority=\"high\"", "width=\"1200\"", "height=\"630\""]` | `mustNotContain`: `["loading=\"lazy\""]` | `hiddenValidation`: comprueba validez JSON-LD y ausencia de `loading="lazy"` en la imagen hero.
   - **hint**: Revisa que el `<link rel="preload">` de fuente incluya `type="font/woff2"` y `crossorigin`.

3. **`html-u7-p3` — Auditoría integral de página documental**
   - **Enunciado**: Completa una página accesible con: `<a href="#doc-principal" class="skip-link">Saltar al contenido</a>`, `<header><nav aria-label="Navegación principal"><a href="index.html" aria-current="page">Documentación</a></nav></header>`, `<main id="doc-principal" tabindex="-1"><h1>Documentación de API</h1><table><caption>Endpoints</caption><thead><tr><th scope="col">Ruta</th><th scope="col">Método</th></tr></thead><tbody><tr><th scope="row">/cursos</th><td>GET</td></tr></tbody></table><form action="/feedback" method="post"><fieldset><legend>Valoración</legend><label for="nota-fb">Comentario</label><textarea id="nota-fb" name="comentario" rows="3" required></textarea></fieldset><button type="submit">Enviar</button></form></main>`, y `<footer><nav aria-label="Pie legal"><a href="terminos.html">Términos</a></nav></footer>`.
   - **initialCode**:
```html
<!-- Construye la página documental completa con skip link, landmarks, tabla y formulario -->
```
   - **expectedOutput**:
```text
DOM verificado: skip-link -> main#doc-principal[tabindex="-1"] | 2 nav[aria-label] | table(caption+scope) | form > fieldset > legend + label/textarea[required] | footer
```
   - **Validación**: `mustContain`: `["href=\"#doc-principal\"", "aria-label=\"Navegación principal\"", "aria-current=\"page\"", "id=\"doc-principal\"", "tabindex=\"-1\"", "<caption>Endpoints</caption>", "scope=\"col\"", "scope=\"row\"", "<fieldset>", "<legend>Valoración</legend>", "for=\"nota-fb\"", "aria-label=\"Pie legal\""]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica integridad estructural completa y unicidad de todos los `id`.
   - **hint**: Respeta los nombres exactos de cada `id` (`doc-principal`, `nota-fb`) y sus referencias (`#doc-principal`, `for="nota-fb"`).

---

## 4. Checklist de compatibilidad de entorno y validación

### Límites y garantías del entorno de ejecución (`<iframe>` con `sandbox` estricto)

- [x] **Renderizado y evaluación aislada en navegador**: todo código HTML5 de ejemplos (`RunnableExample`), ejercicios (`LessonWorkbench`) y retos prácticos de examen (`UnitExamWorkbench`) se ejecuta y analiza dentro de un `<iframe>` configurado con `sandbox` estricto (Fase 2 de expansión de CodeNexus), sin permisos de navegación superior ni acceso al DOM del entorno anfitrión.
- [x] **Cero scripts ejecutables arbitrarios ni llamadas de red**: ningún ejemplo o ejercicio requiere JavaScript ejecutable externo, `fetch`, `XMLHttpRequest` ni cargas desde CDNs remotos. Los bloques `<script type="application/ld+json">` de `U6-L04` y `U7-L04` contienen únicamente datos JSON inertes, y los `<script defer>` / `<script async>` de `U7-L03` evalúan atributos declarativos del árbol DOM en `<head>` sin ejecutar código remoto.
- [x] **Validación determinista sobre el árbol DOM**: cada `expectedOutput` y `hiddenValidation` comprueba la estructura real parseada por el navegador (`DOMParser` / `iframe.contentDocument`), verificando orden de nodos (`caption:first-child`, `legend:first-child`, `summary:first-child`), relaciones (`label[for]` ↔ `input[id]`, `aria-labelledby` ↔ `id`, `aria-controls` ↔ `id`, `headers` ↔ `th[id]`), atributos críticos (`lang`, `charset`, `alt`, `rel="noopener noreferrer"`, `scope`, `sandbox`, `role`, `aria-*`) y sintaxis JSON estricta en JSON-LD.
- [x] **Totales curriculares exactos**: **7 unidades progresivas**, **25 lecciones**, **50 ejemplos ejecutables** (`2` por lección), **100 ejercicios prácticos únicos** (`4` por lección, `html-u<N>-l<M>-ex1`..`ex4`, niveles `1/4` a `4/4`) y **7 exámenes de unidad** (`42` preguntas teóricas únicas con respuestas equilibradas entre `A`, `B`, `C` y `D`, y `21` retos prácticos integradores), sumando exactamente **4 200 XP en lecciones + 1 850 XP en exámenes = 6 050 XP totales**.
- [x] **Evaluación formativa sin acreditaciones externas**: los 7 exámenes (`html-u1` a `html-u7`, `passingScore: 70`) tienen como único propósito validar el dominio práctico y teórico mediante evaluación formativa, otorgar XP y desbloquear la unidad siguiente.
- [x] **Sin marcadores pendientes ni abreviaciones**: todas las unidades 1 a 7, sus 25 lecciones y sus 7 exámenes están desarrollados de forma íntegra y autocontenida en español.
