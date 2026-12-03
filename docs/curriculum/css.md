# Curso de CSS — Especificación Curricular Completa

## 1. Ficha del curso y visión pedagógica

| Campo | Especificación |
| --- | --- |
| **Lenguaje** | CSS (`slug`: `css`) |
| **Estándar objetivo** | CSS3 / CSS Moderno nativo (Cascada, Selectores Nivel 4, Box Model, Custom Properties, Flexbox, Grid, `@container`, `@layer`, `:has()`, `light-dark()`; sin Tailwind ni frameworks externos) |
| **Estructura curricular** | 7 unidades progresivas · 25 lecciones · 50 ejemplos ejecutables · 100 ejercicios prácticos · 7 exámenes de unidad (40 preguntas teóricas y 19 retos prácticos integradores) |
| **XP total estimado** | 4 800 XP en lecciones + 1 850 XP en exámenes de unidad (6 650 XP totales) |
| **Público objetivo** | Estudiantes desde nivel inicial hasta dominio sólido de maquetación y arquitectura CSS moderna sin dependencias |
| **Modelo de ejecución** | Laboratorio aislado en `<iframe>` `sandbox` (Fase 2): aplica el CSS del estudiante sobre un fragmento HTML fijo de laboratorio y evalúa reglas CSS y estilos computados deterministas (`getComputedStyle`, `getBoundingClientRect` y consultas de propiedades resueltas) |
| **Propósito de evaluación** | Evaluación formativa para validar dominio práctico y teórico, otorgar XP y desbloquear la siguiente unidad de aprendizaje |

### Visión pedagógica

El curso de CSS de CodeNexus enseña **CSS puro y moderno desde los fundamentos del motor de estilos hasta la arquitectura de un sistema de diseño propio**, evitando dependencias externas, hacks obsoletos (`float` para maquetar, prefijos propietarios innecesarios o abusos de `!important`) y memorización ciega de propiedades aisladas:

1. **Modelo mental del navegador antes que ensayo y error**: cada lección explica cómo el navegador resuelve selectores, especificidad, herencia, cajas, ejes de alineación y contextos de apilamiento, conectando cada propiedad con su efecto observable en el árbol DOM computado.
2. **Progresión de diseño intrínseco y accesible**: se priorizan `box-sizing: border-box`, unidades relativas (`rem`, `ch`, `dvh`), funciones fluidas (`clamp()`), propiedades lógicas (`padding-inline`, `margin-block`), contraste legible, estados `:focus-visible`, áreas táctiles mínimas de `44px` y respeto a `prefers-reduced-motion`.
3. **Práctica escalonada en el laboratorio `<iframe>` `sandbox`**: cada lección ofrece una visualización interactiva paso a paso (`ConceptVisualizer`), dos ejemplos ejecutables aislados (`RunnableExample`) y cuatro ejercicios prácticos progresivos (`LessonWorkbench`) que van desde un calentamiento guiado (`1/4`) hasta un mini-integrador (`4/4`) sobre HTML fijo y aserciones `getComputedStyle` deterministas.
4. **Cierre evaluativo por unidad**: cada unidad culmina con un examen único teórico-práctico (`UnitExamWorkbench`) orientado exclusivamente a consolidar el aprendizaje, sumar XP y habilitar la unidad siguiente (sin acreditaciones externas).

---

## 2. Mapa de progresión, desbloqueo y entorno de ejecución

### Reglas de progresión y desbloqueo

- **Acceso inicial**: la lección `U1-L01` (*Reglas CSS, selectores básicos (`elemento`, `.clase`, `#id`) y agrupación*) permanece abierta por defecto, incluso en modo invitado (sin persistencia de XP).
- **Desbloqueo secuencial de lecciones**: una lección `U<N>-L<M>` se desbloquea cuando el estudiante supera los 4 ejercicios prácticos de la lección inmediatamente anterior.
- **Desbloqueo del examen de unidad**: el examen `Examen de la Unidad <N>` (`/aprender/css/examen/<unitSlug>`) se habilita al completar todas las lecciones de esa unidad.
- **Desbloqueo entre unidades**: aprobar el examen de la Unidad `N` (`passingScore: 70`) otorga su recompensa de XP y desbloquea la primera lección de la Unidad `N + 1`. Los exámenes existen únicamente como evaluación formativa para validar dominio y progreso dentro de CodeNexus.

### Entorno de ejecución en `<iframe>` `sandbox` (Fase 2)

Cada `RunnableExample`, ejercicio de `LessonWorkbench` y reto práctico de `UnitExamWorkbench` ejecuta el código CSS escrito por el estudiante dentro de un `<iframe>` con atributo `sandbox` aislado del documento principal:

1. **Fragmento HTML fijo de laboratorio**: el evaluador inyecta una estructura HTML semántica conocida (por ejemplo, tarjetas, barras de navegación, grillas o formularios de prueba) junto con una hoja de estilos base mínima y la hoja de estilos `<style>` generada por el estudiante.
2. **Inspección computada determinista**: una vez renderizado el `<iframe>` con un ancho de *viewport* controlado (por ejemplo `1024px` o `375px` para pruebas responsivas), el verificador ejecuta aserciones mediante `window.getComputedStyle(elemento)`, `elemento.getBoundingClientRect()` y análisis del texto CSS (`mustContain` / `mustNotContain`).
3. **Cero frameworks externos**: el entorno no carga Tailwind, Bootstrap ni hojas de estilos remotas; todas las soluciones emplean CSS estándar nativo.

### Tabla de unidades (`Concept`)

| Orden | Slug de unidad | Título de unidad | Lecciones | XP en lecciones | XP en examen |
| --- | --- | --- | --- | --- | --- |
| 1 | `fundamentos-y-cascada` | Fundamentos y cascada | 4 | 520 | 200 |
| 2 | `modelo-de-caja-y-unidades` | Modelo de caja, unidades y flujo | 3 | 460 | 200 |
| 3 | `color-tipografia-y-temas` | Color, tipografía y temas visuales | 4 | 680 | 250 |
| 4 | `flexbox-moderno` | Maquetación unidimensional con Flexbox | 3 | 560 | 250 |
| 5 | `css-grid-y-layouts` | Maquetación bidimensional con CSS Grid | 4 | 840 | 300 |
| 6 | `posicionamiento-responsive-y-movimiento` | Posicionamiento, responsive y movimiento | 4 | 940 | 300 |
| 7 | `arquitectura-css-avanzada` | Arquitectura CSS moderna sin frameworks | 3 | 800 | 350 |

### Mapa completo de lecciones (25 lecciones)

| Código | Título | Unidad | XP | Prerequisito |
| --- | --- | --- | --- | --- |
| `U1-L01` | Reglas CSS, selectores básicos (`elemento`, `.clase`, `#id`) y agrupación | `fundamentos-y-cascada` | 100 | Ninguno |
| `U1-L02` | Combinadores y selectores de atributo (` `, `>`, `+`, `~`, `[attr="val"]`) | `fundamentos-y-cascada` | 120 | `U1-L01` |
| `U1-L03` | Pseudoclases de estado/estructura y pseudoelementos (`:hover`, `:focus-visible`, `:nth-child`, `::before`, `::after`) | `fundamentos-y-cascada` | 140 | `U1-L02` |
| `U1-L04` | Cascada, herencia, especificidad y selectores modernos (`!important`, `inherit`, `:where()`, `:is()`) | `fundamentos-y-cascada` | 160 | `U1-L03` |
| `U2-L01` | El modelo de caja y `box-sizing: border-box` (`content`, `padding`, `border`, `margin` y colapso de márgenes) | `modelo-de-caja-y-unidades` | 140 | `U1-L04` (+ Examen U1) |
| `U2-L02` | Unidades absolutas vs relativas y `clamp()` (`px`, `rem`, `em`, `%`, `dvh`, `ch`, tipografía fluida con `clamp()`) | `modelo-de-caja-y-unidades` | 160 | `U2-L01` |
| `U2-L03` | Modos de visualización (`display: block`, `inline`, `inline-block`, `none`) y desbordamiento (`overflow`, `text-overflow`) | `modelo-de-caja-y-unidades` | 160 | `U2-L02` |
| `U3-L01` | Modelos de color (`hex`, `rgb`, `hsl`, `oklch`), opacidad y contraste legible (WCAG) | `color-tipografia-y-temas` | 160 | `U2-L03` (+ Examen U2) |
| `U3-L02` | Tipografía web y ritmo vertical (`font-family`, `font-weight`, `line-height`, `letter-spacing`, `text-wrap: balance`) | `color-tipografia-y-temas` | 160 | `U3-L01` |
| `U3-L03` | Propiedades personalizadas (`--tokens` en `:root`, `var(--token, respaldo)` y alcance en cascada) | `color-tipografia-y-temas` | 180 | `U3-L02` |
| `U3-L04` | Temas claro y oscuro sincronizados (`color-scheme`, `@media (prefers-color-scheme)`, función `light-dark()`) | `color-tipografia-y-temas` | 180 | `U3-L03` |
| `U4-L01` | Contenedor flex, ejes principal/cruzado y alineación (`display: flex`, `flex-direction`, `justify-content`, `align-items`, `gap`) | `flexbox-moderno` | 180 | `U3-L04` (+ Examen U3) |
| `U4-L02` | Control de elementos hijos y envoltura (`flex-wrap`, `flex-grow`, `flex-shrink`, `flex-basis`, `align-self`, `order`) | `flexbox-moderno` | 180 | `U4-L01` |
| `U4-L03` | Patrones reales con Flexbox (barras de navegación responsivas, tarjetas con pie fijo abajo y grupos de botones) | `flexbox-moderno` | 200 | `U4-L02` |
| `U5-L01` | Retículas con `fr`, `repeat()` y `minmax()` (`display: grid`, `grid-template-columns`, `grid-template-rows`, `gap`) | `css-grid-y-layouts` | 200 | `U4-L03` (+ Examen U4) |
| `U5-L02` | Posicionamiento por líneas y áreas nombradas (`grid-column`, `grid-row`, `grid-template-areas`, `grid-area`) | `css-grid-y-layouts` | 200 | `U5-L01` |
| `U5-L03` | Grillas responsivas automáticas (`auto-fit` vs `auto-fill`, `minmax(240px, 1fr)`) | `css-grid-y-layouts` | 220 | `U5-L02` |
| `U5-L04` | Alineación avanzada (`place-items`, `place-content`) y combinación Grid + Flexbox (`subgrid` conceptual) | `css-grid-y-layouts` | 220 | `U5-L03` |
| `U6-L01` | Esquemas de posicionamiento y apilamiento (`relative`, `absolute`, `fixed`, `sticky`, `inset`, `z-index` y *stacking context*) | `posicionamiento-responsive-y-movimiento` | 220 | `U5-L04` (+ Examen U5) |
| `U6-L02` | Diseño adaptable con Media Queries y Container Queries (`@media`, mobile-first, `container-type: inline-size`, `@container`) | `posicionamiento-responsive-y-movimiento` | 240 | `U6-L01` |
| `U6-L03` | Transiciones suaves y transformaciones 2D (`transition`, `cubic-bezier`, `transform: translate/scale/rotate`, propiedades componibles) | `posicionamiento-responsive-y-movimiento` | 240 | `U6-L02` |
| `U6-L04` | Animaciones con `@keyframes` y accesibilidad de movimiento (`prefers-reduced-motion: reduce`) | `posicionamiento-responsive-y-movimiento` | 240 | `U6-L03` |
| `U7-L01` | Capas de cascada `@layer` y selector relacional `:has()` | `arquitectura-css-avanzada` | 250 | `U6-L04` (+ Examen U6) |
| `U7-L02` | Estados accesibles y usabilidad táctil (`:focus-visible`, área mínima `44px`, `forced-colors` y propiedades lógicas `padding-inline`/`margin-block`) | `arquitectura-css-avanzada` | 250 | `U7-L01` |
| `U7-L03` | Proyecto integrador — Mini sistema de diseño CSS puro con tokens, Grid y temas claro/oscuro | `arquitectura-css-avanzada` | 300 | `U7-L02` |

---

## 3. Desarrollo por unidades (Unidades 1 a 7)

### Unidad 1: Fundamentos y cascada (`fundamentos-y-cascada`)

#### Lección U1-L01: Reglas CSS, selectores básicos (`elemento`, `.clase`, `#id`) y agrupación

- **Código**: `U1-L01`
- **Título**: Reglas CSS, selectores básicos (`elemento`, `.clase`, `#id`) y agrupación
- **xpReward**: 100
- **Duración estimada**: 12 min
- **Prerequisito**: Ninguno (lección inicial abierta)

##### Objetivo pedagógico
Comprender la anatomía exacta de una regla CSS (selector, bloque de declaraciones, propiedad y valor), distinguir cuándo aplicar selectores de tipo, clase e identificador y agrupar selectores equivalentes sin duplicar declaraciones.

##### Contexto práctico
Cuando maquetas la interfaz de una aplicación real, necesitas distinguir entre estilos globales de etiqueta (como todos los párrafos), estilos reutilizables para componentes (como `.tarjeta` o `.badge`) e identificadores puntuales de anclaje sin repetir código ni sobrecargar las reglas.

##### Teoría detallada
Una hoja de estilos CSS se compone de **reglas**. Cada regla empieza con un **selector** (que apunta a uno o varios nodos del DOM) seguido de un **bloque de declaraciones** encerrado entre llaves `{ ... }`. Dentro del bloque van pares `propiedad: valor;` separados por dos puntos y cerrados con punto y coma.

Los tres selectores básicos fundamentales son:
- **Selector de tipo (`elemento`)**: coincide con todas las etiquetas HTML de ese nombre, por ejemplo `p { color: #1f2937; }` o `h1 { font-size: 32px; }`. Es útil para establecer estilos base coherentes.
- **Selector de clase (`.clase`)**: coincide con cualquier elemento cuyo atributo `class` incluya ese token, por ejemplo `.aviso { background-color: #fef3c7; }`. Es la herramienta principal de arquitectura porque es reutilizable y combinable (`class="btn primario"`).
- **Selector de identificador (`#id`)**: coincide con el único elemento que tenga ese `id`, por ejemplo `#encabezado-principal`. Conviene reservarlo para anclas o regiones únicas y evitar estilizar componentes repetibles con `#id` por su alta especificidad.

Cuando varios selectores comparten exactamente las mismas declaraciones, puedes **agruparlos separados por comas** (`h1, h2, .titulo-seccion { color: #0f172a; }`). Si un selector dentro de una lista clásica contiene un error sintáctico, la regla completa se invalida en navegadores tradicionales, por lo que conviene verificar la puntuación cuidadosamente.

##### Comparación / Errores comunes (`comparison`)
- **Omitir el punto `.` o la almohadilla `#`**: escribir `tarjeta { ... }` busca una etiqueta `<tarjeta>` inexistente en lugar de `.tarjeta`.
- **Olvidar el punto y coma `;` final**: si falta `;` entre dos declaraciones seguidas, el motor CSS descarta la segunda línea o ambas por error de análisis.
- **Abusar de `#id` para botones o tarjetas repetidas**: en HTML válido los `id` son únicos y las reglas `#id` son difíciles de sobrescribir después.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Análisis léxico de la regla**: el motor CSS separa el selector `.alerta` del bloque `{ border-left: 4px solid #dc2626; padding: 12px; }`.
2. **Coincidencia por tipo**: `p` recorre el DOM y marca cada nodo `<p>` para recibir `line-height: 1.6`.
3. **Coincidencia por clase e ID**: `.destacado` selecciona múltiples nodos con `class="destacado"`, mientras `#resumen` apunta únicamente al nodo con `id="resumen"`.
4. **Agrupación de selectores**: `h1, h2, .subtitulo` comparte un único bloque en memoria sin duplicar propiedades.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u1-l1-example-1`) — Reglas base por etiqueta y clase reutilizable**
HTML de laboratorio: `<header id="cabecera"><h1>Panel</h1><p class="lead">Estado operativo</p><p>Detalle técnico</p></header>`
```css
#cabecera {
  background-color: rgb(15, 23, 42);
}

h1 {
  color: rgb(248, 250, 252);
}

.lead {
  color: rgb(56, 189, 248);
}
```
`expectedOutput`:
```text
getComputedStyle('#cabecera').backgroundColor === 'rgb(15, 23, 42)'
getComputedStyle('h1').color === 'rgb(248, 250, 252)'
getComputedStyle('.lead').color === 'rgb(56, 189, 248)'
```

**Ejemplo 2 (`css-u1-l1-example-2`) — Agrupación de selectores y comentarios**
HTML de laboratorio: `<h2>Métricas</h2><h3>Activas</h3><p class="nota">Actualizado</p>`
```css
/* Agrupación para compartir tipografía de color uniforme */
h2,
h3,
.nota {
  color: rgb(30, 41, 59);
  font-style: normal;
}

.nota {
  background-color: rgb(226, 232, 240);
}
```
`expectedOutput`:
```text
getComputedStyle('h2').color === 'rgb(30, 41, 59)'
getComputedStyle('h3').color === 'rgb(30, 41, 59)'
getComputedStyle('.nota').backgroundColor === 'rgb(226, 232, 240)'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u1-l1-ex1` — Pintar párrafos con selector de tipo**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir una regla válida con selector de etiqueta y declaración `color`.
   - **Enunciado**: Sobre el HTML `<article><h2>Bitácora</h2><p>Servicio activo</p></article>`, estiliza todos los elementos `p` para que tengan color `rgb(51, 65, 85)` (`#334155`).
   - **initialCode**:
```css
/* Estiliza la etiqueta p */
```
   - **expectedOutput**:
```text
getComputedStyle('p').color === 'rgb(51, 65, 85)'
```
   - **Validación**: `mustContain`: `["p", "color:"]` | `mustNotContain`: `[".p", "#p"]` | `hiddenValidation`: comprueba en `iframe` que `getComputedStyle(doc.querySelector('p')).color === 'rgb(51, 65, 85)'`.
   - **hint**: Usa el selector `p { color: #334155; }` sin punto ni almohadilla.

2. **`css-u1-l1-ex2` — Estilizar insignia reutilizable por clase**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aplicar propiedades visuales mediante selector de clase `.etiqueta`.
   - **Enunciado**: Sobre `<div class="fila"><span class="etiqueta">Estable</span><span>Normal</span></div>`, asigna a `.etiqueta` fondo `rgb(220, 252, 231)` (`#dcfce7`) y texto `rgb(22, 101, 52)` (`#166534`).
   - **initialCode**:
```css
.etiqueta {
  /* Define background-color y color */
}
```
   - **expectedOutput**:
```text
getComputedStyle('.etiqueta').backgroundColor === 'rgb(220, 252, 231)'
getComputedStyle('.etiqueta').color === 'rgb(22, 101, 52)'
```
   - **Validación**: `mustContain`: `[".etiqueta", "background-color:", "color:"]` | `mustNotContain`: `["span {"]` | `hiddenValidation`: verifica que el segundo `<span>` sin clase conserve el estilo heredado por defecto.
   - **hint**: Escribe `background-color: #dcfce7;` y `color: #166534;` dentro de `.etiqueta`.

3. **`css-u1-l1-ex3` — Corregir selector de identificador y sintaxis rota**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Depurar errores de sintaxis (`;` faltante y selector sin `#`) en una regla `#banner-alerta`.
   - **Enunciado**: Sobre `<section id="banner-alerta"><p>Mantenimiento programado</p></section>`, el código inicial falla porque usa `.banner-alerta` en vez de `#banner-alerta` y omite un punto y coma. Corrígelo para aplicar fondo `rgb(254, 243, 199)` y texto `rgb(146, 64, 14)`.
   - **initialCode**:
```css
.banner-alerta {
  background-color: #fef3c7
  color: #92400e;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#banner-alerta').backgroundColor === 'rgb(254, 243, 199)'
getComputedStyle('#banner-alerta').color === 'rgb(146, 64, 14)'
```
   - **Validación**: `mustContain`: `["#banner-alerta", ";"]` | `mustNotContain`: `[".banner-alerta"]` | `hiddenValidation`: comprueba ambos estilos computados sobre `#banner-alerta`.
   - **hint**: Cambia el punto inicial por `#` y agrega `;` al final de la línea `background-color: #fef3c7;`.

4. **`css-u1-l1-ex4` — Agrupación de encabezados y subtítulo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Agrupar selectores mixtos (`h1`, `h2`, `.subtitulo`) y complementar con una regla individual `#pie`.
   - **Enunciado**: Sobre `<main><h1>Módulo</h1><h2>Resumen</h2><p class="subtitulo">Versión 2</p><footer id="pie">Fin</footer></main>`, agrupa `h1, h2, .subtitulo` en una sola regla con color `rgb(15, 23, 42)` y define `#pie` con texto `rgb(100, 116, 139)`.
   - **initialCode**:
```css
/* Agrupa h1, h2 y .subtitulo aquí */

#pie {
  /* Color para el pie */
}
```
   - **expectedOutput**:
```text
getComputedStyle('h1').color === 'rgb(15, 23, 42)'
getComputedStyle('h2').color === 'rgb(15, 23, 42)'
getComputedStyle('.subtitulo').color === 'rgb(15, 23, 42)'
getComputedStyle('#pie').color === 'rgb(100, 116, 139)'
```
   - **Validación**: `mustContain`: `["h1", "h2", ".subtitulo", "#pie", ","]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que los cuatro nodos coincidan con los colores computados exactos y que la hoja use agrupación con coma.
   - **hint**: Usa `h1, h2, .subtitulo { color: #0f172a; }` y `#pie { color: #64748b; }`.

---

#### Lección U1-L02: Combinadores y selectores de atributo (` `, `>`, `+`, `~`, `[attr="val"]`)

- **Código**: `U1-L02`
- **Título**: Combinadores y selectores de atributo (` `, `>`, `+`, `~`, `[attr="val"]`)
- **xpReward**: 120
- **Duración estimada**: 14 min
- **Prerequisito**: `U1-L01`

##### Objetivo pedagógico
Seleccionar elementos según su posición estructural en el árbol DOM (descendientes, hijos directos, hermano adyacente y hermanos posteriores) y según presencia o coincidencia parcial de atributos HTML sin añadir clases innecesarias.

##### Contexto práctico
En formularios, menús multinivel o tablas de datos, llenar cada etiqueta con clases redundantes vuelve frágil el HTML. Usar combinadores (`>`, `+`) y selectores de atributo (`[type="email"]`, `[aria-expanded="true"]`) mantiene el marcado limpio y expresivo.

##### Teoría detallada
Los **combinadores** expresan relaciones jerárquicas entre dos selectores simples:
- **Descendiente (`A B`)**: selecciona cualquier `B` contenido dentro de `A`, sin importar cuántos niveles abajo esté.
- **Hijo directo (`A > B`)**: selecciona únicamente los `B` cuyo padre inmediato es `A`. Evita filtraciones hacia listas o tarjetas anidadas.
- **Hermano adyacente (`A + B`)**: selecciona a `B` solo si aparece inmediatamente después de `A` bajo el mismo padre (por ejemplo `h2 + p` para estilizar el primer párrafo tras un título).
- **Hermanos generales (`A ~ B`)**: selecciona a todos los `B` que siguen a `A` dentro del mismo padre.

Los **selectores de atributo** apuntan a nodos según sus atributos HTML y valores:
- `[disabled]`: presencia del atributo, sin importar valor.
- `[type="submit"]`: coincidencia exacta del valor.
- `[href^="https"]`: el valor empieza con `"https"`.
- `[href$=".pdf"]`: el valor termina en `".pdf"`.
- `[data-estado*="error"]`: el valor contiene la subcadena `"error"`.

##### Comparación / Errores comunes (`comparison`)
- **Confundir `A B` con `A > B`**: usar `.menu li` afecta submenús internos; `.menu > li` restringe el estilo al primer nivel.
- **Esperar que `+` mire hacia atrás**: los combinadores `+` y `~` solo avanzan hacia hermanos posteriores en el orden del DOM, nunca hacia elementos anteriores.
- **Olvidar la distinción de espacios**: `a.activo` significa un `<a>` con clase `activo`, mientras `a .activo` (con espacio) busca un elemento `.activo` *dentro* de `<a>`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Descendiente (`nav a`)**: el navegador sube por todos los ancestros de cada `<a>` hasta comprobar si alguno es `<nav>`.
2. **Hijo directo (`ul.principal > li`)**: marca solo los `<li>` de nivel 1 e ignora los `<li>` de una sublista anidada.
3. **Hermano adyacente (`label + input`)**: verifica el hermano inmediatamente previo; si coincide con `label`, aplica el estilo al `input`.
4. **Atributo (`[data-rol="admin"]`)**: lee el mapa de atributos del nodo sin necesitar una clase adicional.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u1-l2-example-1`) — Hijo directo vs descendiente en listas anidadas**
HTML de laboratorio: `<ul class="arbol"><li id="nivel1">Raíz<ul><li id="nivel2">Subnodo</li></ul></li></ul>`
```css
.arbol > li {
  color: rgb(30, 64, 175);
}

.arbol ul li {
  color: rgb(100, 116, 139);
}
```
`expectedOutput`:
```text
getComputedStyle('#nivel1').color === 'rgb(30, 64, 175)'
getComputedStyle('#nivel2').color === 'rgb(100, 116, 139)'
```

**Ejemplo 2 (`css-u1-l2-example-2`) — Combinador `+` y atributos `[href^="https"]`**
HTML de laboratorio: `<h2>Sección</h2><p id="intro">Primero</p><p id="cuerpo">Segundo</p><a id="ext" href="https://example.com">Web</a>`
```css
h2 + p {
  font-weight: 700;
}

a[href^="https"] {
  color: rgb(4, 120, 87);
}
```
`expectedOutput`:
```text
getComputedStyle('#intro').fontWeight === '700'
getComputedStyle('#cuerpo').fontWeight === '400'
getComputedStyle('#ext').color === 'rgb(4, 120, 87)'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u1-l2-ex1` — Resaltar solo hijos directos de una barra**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar el combinador `>` para aislar elementos de primer nivel frente a anidados.
   - **Enunciado**: Sobre `<div class="panel"><p id="directo">Principal</p><div class="caja"><p id="interno">Anidado</p></div></div>`, aplica color `rgb(15, 118, 110)` únicamente a los `<p>` hijos directos de `.panel`.
   - **initialCode**:
```css
/* Selecciona solo los p hijos directos de .panel */
```
   - **expectedOutput**:
```text
getComputedStyle('#directo').color === 'rgb(15, 118, 110)'
getComputedStyle('#interno').color !== 'rgb(15, 118, 110)'
```
   - **Validación**: `mustContain`: `[".panel", ">", "p"]` | `mustNotContain`: `["#directo"]` | `hiddenValidation`: verifica que `#directo` reciba el color y `#interno` quede sin modificar.
   - **hint**: Escribe `.panel > p { color: #0f766e; }`.

2. **`css-u1-l2-ex2` — Estilizar campos de entrada por atributo `type`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar selector de etiqueta con atributo exacto `[type="email"]`.
   - **Enunciado**: Sobre `<form><input id="nombre" type="text"><input id="correo" type="email"></form>`, asigna borde sólido de `2px` color `rgb(37, 99, 235)` (`#2563eb`) solo al `<input>` con `type="email"`.
   - **initialCode**:
```css
/* Estiliza únicamente input[type="email"] */
```
   - **expectedOutput**:
```text
getComputedStyle('#correo').borderTopWidth === '2px'
getComputedStyle('#correo').borderTopColor === 'rgb(37, 99, 235)'
getComputedStyle('#nombre').borderTopColor !== 'rgb(37, 99, 235)'
```
   - **Validación**: `mustContain`: `["input[type=\"email\"]", "border:"]` | `mustNotContain`: `["#correo"]` | `hiddenValidation`: comprueba el borde en `#correo` y que `#nombre` no cambie.
   - **hint**: Usa `input[type="email"] { border: 2px solid #2563eb; }`.

3. **`css-u1-l2-ex3` — Reparar selector de hermano adyacente y sufijo de archivo**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diferenciar `~` de `+` y usar el operador de sufijo `$=`.
   - **Enunciado**: Sobre `<h3 id="titulo">Docs</h3><p id="p1">Resumen</p><p id="p2">Extra</p><a id="doc" href="guia.txt">Texto</a>`, el código actual tiñe ambos párrafos con `~` y falla en detectar el enlace `.txt`. Cámbialo para que solo `#p1` tenga `color: rgb(180, 83, 9)` y los enlaces terminados en `.txt` tengan `text-decoration-line: none`.
   - **initialCode**:
```css
h3 ~ p {
  color: #b45309;
}

a[href^="txt"] {
  text-decoration: none;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#p1').color === 'rgb(180, 83, 9)'
getComputedStyle('#p2').color !== 'rgb(180, 83, 9)'
getComputedStyle('#doc').textDecorationLine === 'none'
```
   - **Validación**: `mustContain`: `["h3 + p", "[href$=\".txt\"]"]` | `mustNotContain`: `["~"]` | `hiddenValidation`: verifica `#p1`, `#p2` y `#doc` en el `iframe`.
   - **hint**: Reemplaza `~` por `+` y cambia `^=` por `$=".txt"`.

4. **`css-u1-l2-ex4` — Lista de alertas filtradas por atributo y hermanos posteriores**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar combinador `~` con selector de atributo parcial `*=` en un flujo real.
   - **Enunciado**: Sobre `<div class="feed"><span class="marca">Inicio</span><p id="a1" data-nivel="critico-red">Caída</p><p id="a2" data-nivel="info">OK</p></div>`, aplica `background-color: rgb(254, 226, 226)` a todo `<p>` hermano posterior de `.marca` cuyo `data-nivel` contenga `"critico"`, y aplica `color: rgb(71, 85, 105)` a todos los `<p>` hermanos posteriores de `.marca`.
   - **initialCode**:
```css
/* Todos los p posteriores a .marca */

/* Solo los p posteriores cuyo data-nivel contenga "critico" */
```
   - **expectedOutput**:
```text
getComputedStyle('#a1').color === 'rgb(71, 85, 105)'
getComputedStyle('#a2').color === 'rgb(71, 85, 105)'
getComputedStyle('#a1').backgroundColor === 'rgb(254, 226, 226)'
getComputedStyle('#a2').backgroundColor !== 'rgb(254, 226, 226)'
```
   - **Validación**: `mustContain`: `[".marca ~ p", "[data-nivel*=\"critico\"]"]` | `mustNotContain`: `["#a1", "#a2"]` | `hiddenValidation`: comprueba los estilos diferenciados entre `#a1` y `#a2`.
   - **hint**: Combina `.marca ~ p` en la primera regla y `.marca ~ p[data-nivel*="critico"]` en la segunda.

---

#### Lección U1-L03: Pseudoclases de estado/estructura y pseudoelementos (`:hover`, `:focus-visible`, `:nth-child`, `::before`, `::after`)

- **Código**: `U1-L03`
- **Título**: Pseudoclases de estado/estructura y pseudoelementos (`:hover`, `:focus-visible`, `:nth-child`, `::before`, `::after`)
- **xpReward**: 140
- **Duración estimada**: 15 min
- **Prerequisito**: `U1-L02`

##### Objetivo pedagógico
Diferenciar las pseudoclases (un solo `:`, que reaccionan al estado o posición de un elemento real) de los pseudoelementos (doble `::`, que generan cajas o fragmentos virtuales), aplicando estados accesibles de teclado y decoraciones limpias sin contaminar el HTML.

##### Contexto práctico
Las tablas cebra, los indicadores de foco visibles solo al navegar con tabulador y las comillas o viñetas decorativas permiten ofrecer retroalimentación rica e intuitiva manteniendo el marcado HTML enfocado en el significado.

##### Teoría detallada
Una **pseudoclase** comienza con un solo dos puntos (`:`) y filtra elementos existentes según su estado interactivo o su posición estructural:
- **Estados de interacción**: `:hover` (puntero encima), `:active` (durante el clic/pulsación) y `:focus-visible` (foco visible únicamente cuando el usuario navega con teclado o tecnología de asistencia, evitando anillos molestos al hacer clic con ratón).
- **Estados de formulario**: `:disabled`, `:checked`, `:invalid`.
- **Estructurales**: `:first-child`, `:last-child` y `:nth-child(even | odd | 2n+1 | 3)`. Nota: `:nth-child()` cuenta *todos* los hermanos en el padre antes de verificar el selector previo.

Un **pseudoelemento** comienza con doble dos puntos (`::`) y estiliza una parte específica o crea un nodo virtual de presentación:
- `::before` y `::after`: insertan contenido decorativo dentro del elemento seleccionado (al principio o al final). **Requieren obligatoriamente la propiedad `content`** (por ejemplo `content: "→ ";` o `content: "";`) para renderizarse.
- `::placeholder`: estiliza el texto de sugerencia en campos `<input>` o `<textarea>`.

##### Comparación / Errores comunes (`comparison`)
- **Omitir `content` en `::before` / `::after`**: sin `content: ""` (aunque sea cadena vacía), el navegador no crea la caja del pseudoelemento.
- **Confundir `:` con `::`**: usar `:before` funciona por compatibilidad histórica, pero la convención moderna distingue `:` para pseudoclases y `::` para pseudoelementos.
- **Usar `:nth-child` esperando que filtre por clase**: `.item:nth-child(2)` solo coincide si el elemento con clase `.item` es además el **segundo hijo total** de su contenedor padre.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Estado `:hover` / `:focus-visible`**: el botón mantiene su regla base en reposo y activa `outline: 3px solid #2563eb` únicamente al recibir foco de teclado.
2. **Evaluación de `:nth-child(even)`**: el motor numera los hijos `1, 2, 3, 4` del contenedor y aplica el fondo alternado a los índices pares `2` y `4`.
3. **Inserción de `::before`**: el navegador genera una caja inline virtual antes del texto del elemento cuando detecta `content: "• "`.
4. **Inserción de `::after`**: agrega una etiqueta visual posterior sin alterar `textContent` del nodo DOM real.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u1-l3-example-1`) — Filas alternadas con `:nth-child(even)` y borde en `:first-child`**
HTML de laboratorio: `<ul class="lista"><li id="i1">Uno</li><li id="i2">Dos</li><li id="i3">Tres</li><li id="i4">Cuatro</li></ul>`
```css
.lista li:first-child {
  font-weight: 700;
}

.lista li:nth-child(even) {
  background-color: rgb(241, 245, 249);
}
```
`expectedOutput`:
```text
getComputedStyle('#i1').fontWeight === '700'
getComputedStyle('#i2').backgroundColor === 'rgb(241, 245, 249)'
getComputedStyle('#i3').backgroundColor !== 'rgb(241, 245, 249)'
getComputedStyle('#i4').backgroundColor === 'rgb(241, 245, 249)'
```

**Ejemplo 2 (`css-u1-l3-example-2`) — Prefijo decorativo con `::before` y foco accesible**
HTML de laboratorio: `<button id="accion" class="btn">Guardar</button>`
```css
.btn:focus-visible {
  outline: 3px solid rgb(37, 99, 235);
  outline-offset: 2px;
}

.btn::before {
  content: "✓ ";
  color: rgb(22, 163, 74);
}
```
`expectedOutput`:
```text
getComputedStyle('#accion', '::before').content === '"✓ "'
getComputedStyle('#accion', '::before').color === 'rgb(22, 163, 74)'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u1-l3-ex1` — Resaltar el último elemento de la lista**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Utilizar la pseudoclase estructural `:last-child`.
   - **Enunciado**: Sobre `<ul class="pasos"><li id="p1">Inicio</li><li id="p2">Proceso</li><li id="p3">Cierre</li></ul>`, aplica `color: rgb(185, 28, 28)` (`#b91c1c`) únicamente al último `<li>` dentro de `.pasos`.
   - **initialCode**:
```css
/* Estiliza el último li de .pasos */
```
   - **expectedOutput**:
```text
getComputedStyle('#p3').color === 'rgb(185, 28, 28)'
getComputedStyle('#p1').color !== 'rgb(185, 28, 28)'
```
   - **Validación**: `mustContain`: `[":last-child"]` | `mustNotContain`: `["#p3"]` | `hiddenValidation`: verifica que `#p3` tenga el color y `#p1`/`#p2` no.
   - **hint**: Escribe `.pasos li:last-child { color: #b91c1c; }`.

2. **`css-u1-l3-ex2` — Añadir etiqueta virtual con `::after`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Crear un pseudoelemento `::after` con `content` no vacío y color propio.
   - **Enunciado**: Sobre `<a id="enlace-ext" class="externo" href="#">Documentación</a>`, agrega mediante `::after` el texto `" ↗"` en color `rgb(2, 132, 199)` (`#0284c7`).
   - **initialCode**:
```css
.externo::after {
  /* Define content y color */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#enlace-ext', '::after').content === '" ↗"'
getComputedStyle('#enlace-ext', '::after').color === 'rgb(2, 132, 199)'
```
   - **Validación**: `mustContain`: `["::after", "content:", "↗"]` | `mustNotContain`: `["#enlace-ext"]` | `hiddenValidation`: inspecciona `getComputedStyle(el, '::after')` para verificar `content` y `color`.
   - **hint**: Incluye `content: " ↗";` y `color: #0284c7;`.

3. **`css-u1-l3-ex3` — Activar pseudoelemento olvidado y corregir `:nth-child`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar la ausencia de `content` en `::before` y un índice erróneo en `:nth-child`.
   - **Enunciado**: Sobre `<ol class="ranking"><li id="r1">Ana</li><li id="r2">Luis</li><li id="r3">Sol</li></ol>`, queremos que el **segundo** elemento (`#r2`) tenga fondo `rgb(254, 249, 195)` y que todos los `<li>` muestren un `::before` con `content: "• "`. Corrige la hoja rota.
   - **initialCode**:
```css
.ranking li:nth-child(3) {
  background-color: #fef9c3;
}

.ranking li::before {
  color: #ca8a04;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#r2').backgroundColor === 'rgb(254, 249, 195)'
getComputedStyle('#r3').backgroundColor !== 'rgb(254, 249, 195)'
getComputedStyle('#r1', '::before').content === '"• "'
```
   - **Validación**: `mustContain`: `[":nth-child(2)", "content:"]` | `mustNotContain`: `[":nth-child(3)"]` | `hiddenValidation`: verifica fondo de `#r2` y existencia del pseudoelemento en los tres elementos.
   - **hint**: Cambia `3` por `2` y añade `content: "• ";` dentro de `.ranking li::before`.

4. **`css-u1-l3-ex4` — Botón interactivo con foco accesible y tabla cebra impar**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `:focus-visible`, `:hover` y `:nth-child(odd)` en un mismo componente de interfaz.
   - **Enunciado**: Sobre `<div class="bloque"><button id="btn-ok" class="btn">Aceptar</button><ul class="datos"><li id="d1">A</li><li id="d2">B</li><li id="d3">C</li></ul></div>`, configura `.btn:hover` con `background-color: rgb(29, 78, 216)`, `.btn:focus-visible` con `outline: 3px solid rgb(59, 130, 246)`, y `.datos li:nth-child(odd)` con `background-color: rgb(248, 250, 252)`.
   - **initialCode**:
```css
/* Reglas de hover y focus-visible para .btn */

/* Cebra impar para .datos li */
```
   - **expectedOutput**:
```text
getComputedStyle('#d1').backgroundColor === 'rgb(248, 250, 252)'
getComputedStyle('#d2').backgroundColor !== 'rgb(248, 250, 252)'
getComputedStyle('#d3').backgroundColor === 'rgb(248, 250, 252)'
ruleExists('.btn:hover', 'background-color') === true
ruleExists('.btn:focus-visible', 'outline-width') === true
```
   - **Validación**: `mustContain`: `[".btn:hover", ".btn:focus-visible", ":nth-child(odd)"]` | `mustNotContain`: `["outline: none"]` | `hiddenValidation`: comprueba el estilo computado de `#d1..#d3` y la presencia de reglas `:hover` y `:focus-visible` válidas en `document.styleSheets`.
   - **hint**: Declara tres reglas separadas: `.btn:hover`, `.btn:focus-visible` y `.datos li:nth-child(odd)`.

---

#### Lección U1-L04: Cascada, herencia, especificidad y selectores modernos (`!important`, `inherit`, `:where()`, `:is()`)

- **Código**: `U1-L04`
- **Título**: Cascada, herencia, especificidad y selectores modernos (`!important`, `inherit`, `:where()`, `:is()`)
- **xpReward**: 160
- **Duración estimada**: 16 min
- **Prerequisito**: `U1-L03`

##### Objetivo pedagógico
Calcular con precisión el peso de especificidad `(ID, Clase/Atributo/Pseudoclase, Tipo/Pseudoelemento)`, entender qué propiedades se heredan automáticamente y emplear `:where()` para reducir especificidad a cero o `:is()` para simplificar selectores compuestos.

##### Contexto práctico
Cuando dos reglas compiten por estilizar el mismo botón o enlace, ganar la batalla a base de `!important` destruye el mantenimiento. Dominar la especificidad y `:where()` permite escribir bibliotecas base fáciles de personalizar sin peleas de selectores.

##### Teoría detallada
Cuando múltiples declaraciones apuntan a la misma propiedad de un mismo elemento, el navegador aplica la **cascada** en este orden de prioridad:
1. **Origen e importancia**: las declaraciones normales pierden frente a `!important` (que debe reservarse solo para utilidades críticas o accesibilidad excepcional).
2. **Especificidad**: se representa como una tupla `(A, B, C)` comparada de izquierda a derecha:
   - `A`: cantidad de selectores `#id`.
   - `B`: cantidad de `.clase`, `[atributo]` y `:pseudoclases`.
   - `C`: cantidad de etiquetas `tipo` y `::pseudoelementos`.
   - Los combinadores (` `, `>`, `+`, `~`) y el selector universal `*` aportan `(0, 0, 0)`.
3. **Orden de aparición**: ante empate exacto de especificidad, gana la declaración escrita **más abajo** en el CSS.

La **herencia** transmite ciertas propiedades tipográficas (`color`, `font-family`, `line-height`) de padres a hijos, pero no propiedades de caja (`border`, `padding`, `margin`, `background-color`). Puedes forzar la herencia con `propiedad: inherit;` o restaurar el comportamiento inicial con `initial` / `unset`.

Los selectores funcionales modernos simplifican la escritura:
- **`:is(h1, h2, .titulo)`**: toma la especificidad **más alta** de su lista de argumentos.
- **`:where(h1, h2, .titulo)`**: tiene especificidad **exacta `(0, 0, 0)`**, ideal para estilos base fáciles de sobrescribir con una sola clase posterior.

##### Comparación / Errores comunes (`comparison`)
- **Creer que 11 clases vencen a 1 ID**: `(0, 11, 0)` siempre pierde frente a `(1, 0, 0)` porque la columna `A` se compara primero.
- **Esperar que `<button>` o `<input>` hereden `font-family` o `color` automáticamente**: los controles de formulario toman estilos propios del navegador hasta indicar `font: inherit; color: inherit;`.
- **Confundir `:is()` con `:where()`**: aunque aceptan la misma lista de selectores, `:is(#cabecera, p)` eleva la especificidad de toda la regla a `(1, 0, 0)`, mientras `:where(#cabecera, p)` aporta `(0, 0, 0)`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Comparación `(A, B, C)`**: `#nav .link` `(1, 1, 0)` vence a `header nav ul li a.link` `(0, 1, 5)` por tener un ID en columna `A`.
2. **Empate por orden**: dos reglas `.tarjeta` `(0, 1, 0)` resuelven aplicando la segunda regla escrita más abajo.
3. **Herencia explícita**: `button { color: inherit; }` adopta el color del padre `.tarjeta` en lugar del negro predeterminado del navegador.
4. **Reducción con `:where()`**: `:where(.articulo p)` obtiene `(0, 0, 0)` y cede limpiamente ante `.destacado` `(0, 1, 0)`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u1-l4-example-1`) — Especificidad `(0, 2, 0)` vs orden y `:where()`**
HTML de laboratorio: `<section class="caja"><p id="texto" class="destacado">Contenido</p></section>`
```css
:where(.caja p) {
  color: rgb(100, 116, 139);
}

.destacado {
  color: rgb(37, 99, 235);
}
```
`expectedOutput`:
```text
getComputedStyle('#texto').color === 'rgb(37, 99, 235)'
```

**Ejemplo 2 (`css-u1-l4-example-2`) — Herencia explícita en botones con `inherit`**
HTML de laboratorio: `<div class="tema-azul"><button id="b-hereda">Enviar</button></div>`
```css
.tema-azul {
  color: rgb(30, 58, 138);
  font-size: 18px;
}

button {
  color: inherit;
  font-size: inherit;
}
```
`expectedOutput`:
```text
getComputedStyle('#b-hereda').color === 'rgb(30, 58, 138)'
getComputedStyle('#b-hereda').fontSize === '18px'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u1-l4-ex1` — Resolver empate por orden de cascada sin `!important`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Aplicar el principio de orden de aparición ante igual especificidad.
   - **Enunciado**: Sobre `<p id="estado" class="alerta">Listo</p>`, ya existe una regla `.alerta { color: #b91c1c; }` al inicio. Añade debajo otra regla con la misma clase `.alerta` (sin usar `!important`) para que el color final sea `rgb(21, 128, 61)` (`#15803d`).
   - **initialCode**:
```css
.alerta {
  color: #b91c1c;
}

/* Sobrescribe .alerta por orden de cascada */
```
   - **expectedOutput**:
```text
getComputedStyle('#estado').color === 'rgb(21, 128, 61)'
```
   - **Validación**: `mustContain`: `[".alerta", "#15803d"]` | `mustNotContain`: `["!important", "#estado"]` | `hiddenValidation`: comprueba el color final y la ausencia de `!important`.
   - **hint**: Escribe una nueva regla `.alerta { color: #15803d; }` debajo de la primera.

2. **`css-u1-l4-ex2` — Forzar herencia tipográfica en controles de formulario**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar la palabra clave `inherit` en elementos que no heredan estilos por defecto.
   - **Enunciado**: Sobre `<div class="contenedor" style="color: rgb(67, 56, 202); font-size: 20px;"><input id="campo" value="Dato"><button id="enviar">OK</button></div>`, haz que `input, button` hereden tanto `color` como `font-size` del contenedor.
   - **initialCode**:
```css
input,
button {
  /* Hereda color y font-size */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#campo').color === 'rgb(67, 56, 202)'
getComputedStyle('#campo').fontSize === '20px'
getComputedStyle('#enviar').color === 'rgb(67, 56, 202)'
getComputedStyle('#enviar').fontSize === '20px'
```
   - **Validación**: `mustContain`: `["inherit"]` | `mustNotContain`: `["rgb(", "20px"]` | `hiddenValidation`: verifica herencia real sin copiar los valores manualmente.
   - **hint**: Declara `color: inherit;` y `font-size: inherit;` en la regla agrupada.

3. **`css-u1-l4-ex3` — Reducir especificidad excesiva con `:where()`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Usar `:where()` para permitir que una sola clase utilitaria sobrescriba una regla base compuesta.
   - **Enunciado**: Sobre `<article id="doc"><p id="p-normal">Normal</p><p id="p-ok" class="verde">Éxito</p></article>`, la regla `#doc p` bloquea actualmente a `.verde` porque tiene un `#id`. Envuelve `#doc p` con `:where(...)` para que `#p-ok` tome el color `rgb(22, 163, 74)` de `.verde` sin tocar `.verde`.
   - **initialCode**:
```css
#doc p {
  color: #475569;
}

.verde {
  color: #16a34a;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#p-normal').color === 'rgb(71, 85, 105)'
getComputedStyle('#p-ok').color === 'rgb(22, 163, 74)'
```
   - **Validación**: `mustContain`: `[":where(#doc p)"]` | `mustNotContain`: `["!important"]` | `hiddenValidation`: comprueba ambos párrafos y mantiene `.verde` con especificidad `(0, 1, 0)`.
   - **hint**: Cambia el primer selector a `:where(#doc p)`.

4. **`css-u1-l4-ex4` — Agrupación con `:is()` y limpieza de `!important`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `:is()` con especificidad controlada y retirar `!important` innecesario.
   - **Enunciado**: Sobre `<section class="guia"><h2>Uno</h2><h3>Dos</h3><h3 id="especial" class="acento">Tres</h3></section>`, agrupa los encabezados dentro de `.guia` usando `.guia :is(h2, h3)` con color `rgb(51, 65, 85)`, y garantiza que `.guia .acento` lo sobrescriba con `rgb(147, 51, 234)` sin usar `!important`.
   - **initialCode**:
```css
.guia h2,
.guia h3 {
  color: #334155 !important;
}

.acento {
  color: #9333ea;
}
```
   - **expectedOutput**:
```text
getComputedStyle('h2').color === 'rgb(51, 65, 85)'
getComputedStyle('#especial').color === 'rgb(147, 51, 234)'
```
   - **Validación**: `mustContain`: `[".guia :is(h2, h3)", ".guia .acento"]` | `mustNotContain`: `["!important"]` | `hiddenValidation`: verifica especificidad `(0, 2, 0)` en `.guia .acento` venciendo a `(0, 1, 1)` de `.guia :is(h2, h3)`.
   - **hint**: Quita `!important`, usa `.guia :is(h2, h3)` en la primera regla y `.guia .acento` en la segunda.

---

#### Examen de la Unidad 1: Fundamentos y cascada

- **Código**: `EXAM-U1`
- **Título**: Examen de la Unidad 1: Fundamentos y cascada
- **passingScore**: 70
- **xpReward**: 200
- **Prerequisito**: `U1-L04`

##### Parte 1 — Teoría (6 preguntas únicas)

1. **`css-u1-q1`** *(Tema: Selectores básicos y sintaxis)*
   - **Enunciado**: ¿Qué ocurre si escribes `tarjeta { color: red; }` cuando tu HTML tiene `<div class="tarjeta">Hola</div>`?
   - **Opciones**:
     - `A`: Selecciona el `<div>` automáticamente por coincidencia de nombre.
     - `B`: No aplica estilo alguno porque `tarjeta` sin punto busca una etiqueta `<tarjeta>`.
     - `C`: Lanza una excepción fatal que detiene toda la página.
     - `D`: Solo funciona si el `<div>` tiene también `id="tarjeta"`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Los selectores de clase requieren obligatoriamente el prefijo `.` (`.tarjeta`); sin prefijo actúan como selectores de tipo HTML.

2. **`css-u1-q2`** *(Tema: Combinadores `>` vs ` `)*
   - **Enunciado**: Dada la regla `.menu > a { color: navy; }`, ¿cuál enlace queda coloreado en `<nav class="menu"><a id="a1">Inicio</a><div><a id="a2">Sub</a></div></nav>`?
   - **Opciones**:
     - `A`: Únicamente `#a1`, porque `>` exige que `.menu` sea su padre inmediato.
     - `B`: Ambos `#a1` y `#a2`.
     - `C`: Únicamente `#a2`, por estar anidado en `<div>`.
     - `D`: Ninguno, porque `>` solo funciona entre hermanos.
   - **Respuesta correcta**: `A`
   - **Explicación**: El combinador hijo directo `>` evalúa solo un nivel hacia abajo en el árbol DOM; `#a2` es nieto de `.menu`, no hijo directo.

3. **`css-u1-q3`** *(Tema: Pseudoclases vs pseudoelementos)*
   - **Enunciado**: ¿Por qué un bloque `.etiqueta::after { color: green; }` sin ninguna otra propiedad no muestra contenido visible?
   - **Opciones**:
     - `A`: Porque `::after` exige siempre `display: block`.
     - `B`: Porque `::after` solo funciona en etiquetas `<a>`.
     - `C`: Porque falta la propiedad `content` (por ejemplo `content: " ✔";` o `content: "";`).
     - `D`: Porque debe escribirse con un solo dos puntos (`:after`).
   - **Respuesta correcta**: `C`
   - **Explicación**: Sin la declaración `content`, el navegador no genera la caja virtual de `::before` o `::after`.

4. **`css-u1-q4`** *(Tema: Cálculo de especificidad)*
   - **Enunciado**: ¿Cuál de los siguientes selectores posee la mayor especificidad `(A, B, C)`?
   - **Opciones**:
     - `A`: `nav ul li a.activo`
     - `B`: `.nav .lista .item .link.activo`
     - `C`: `:where(#cabecera) .link`
     - `D`: `#cabecera a`
   - **Respuesta correcta**: `D`
   - **Explicación**: `#cabecera a` tiene `(1, 0, 1)`; su columna de ID (`1`) supera a cualquier cantidad de clases `(0, 5, 0)` y `:where(#cabecera)` aporta `(0, 0, 0)`.

5. **`css-u1-q5`** *(Tema: `:focus-visible`)*
   - **Enunciado**: ¿Qué ventaja principal aporta `:focus-visible` frente a `:focus` en botones interactivos?
   - **Opciones**:
     - `A`: Oculta el contorno de foco incluso para usuarios de teclado.
     - `B`: Muestra el indicador visual cuando el usuario navega con teclado o lector de pantalla, evitando resaltados innecesarios tras un clic con ratón.
     - `C`: Reemplaza por completo a `:hover`.
     - `D`: Aumenta automáticamente el contraste de texto.
   - **Respuesta correcta**: `B`
   - **Explicación**: `:focus-visible` aplica la heurística de accesibilidad del navegador para exhibir el anillo de foco en navegación por teclado sin molestar en interacciones de puntero.

6. **`css-u1-q6`** *(Tema: Herencia en formularios)*
   - **Enunciado**: Si defines `font-family: Georgia, serif; color: #1e293b;` en `body`, ¿qué propiedad debes usar en `button` para que adopte exactamente la misma tipografía y color del contexto padre?
   - **Opciones**:
     - `A`: `auto`
     - `B`: `none`
     - `C`: `initial`
     - `D`: `inherit`
   - **Respuesta correcta**: `D`
   - **Explicación**: Los controles de formulario tienen estilos de agente de usuario propios; `inherit` fuerza que tomen el valor computado de su ancestro.

##### Parte 2 — Práctica (3 retos integradores)

1. **`css-u1-p1` — Tarjeta con selector de atributo y hermano adyacente**
   - **Enunciado**: Sobre `<section class="card"><h3 data-estado="nuevo">Alerta</h3><p id="desc">Texto</p><p id="extra">Nota</p></section>`, estiliza el `h3[data-estado="nuevo"]` con `color: rgb(22, 101, 52)` y únicamente el primer párrafo adyacente (`h3 + p`) con `font-weight: 700`.
   - **initialCode**:
```css
/* Completa los selectores de atributo y hermano adyacente */
```
   - **expectedOutput**:
```text
getComputedStyle('h3').color === 'rgb(22, 101, 52)'
getComputedStyle('#desc').fontWeight === '700'
getComputedStyle('#extra').fontWeight === '400'
```
   - **Validación**: `mustContain`: `["[data-estado=\"nuevo\"]", "h3 + p"]` | `mustNotContain`: `["#desc", "#extra"]` | `hiddenValidation`: verifica ambos párrafos y el encabezado.
   - **hint**: Usa `.card h3[data-estado="nuevo"]` y `h3 + p`.

2. **`css-u1-p2` — Lista numerada con `:nth-child` y marcador `::before`**
   - **Enunciado**: Sobre `<ul class="logs"><li id="l1">Uno</li><li id="l2">Dos</li><li id="l3">Tres</li><li id="l4">Cuatro</li></ul>`, agrega a todos los `li::before` el prefijo `content: "> "` y aplica `background-color: rgb(224, 242, 254)` únicamente a los elementos pares (`:nth-child(even)`).
   - **initialCode**:
```css
/* Prefijo ::before y fondo par */
```
   - **expectedOutput**:
```text
getComputedStyle('#l1', '::before').content === '"> "'
getComputedStyle('#l2').backgroundColor === 'rgb(224, 242, 254)'
getComputedStyle('#l3').backgroundColor !== 'rgb(224, 242, 254)'
getComputedStyle('#l4').backgroundColor === 'rgb(224, 242, 254)'
```
   - **Validación**: `mustContain`: `["::before", "content:", ":nth-child(even)"]` | `mustNotContain`: `["#l2", "#l4"]` | `hiddenValidation`: valida pseudoelementos y filas pares.
   - **hint**: Usa `.logs li::before` y `.logs li:nth-child(even)`.

3. **`css-u1-p3` — Cascada limpia con `:where()` y herencia**
   - **Enunciado**: Sobre `<div id="app" style="color: rgb(15, 23, 42);"><div class="bloque"><p id="p-base">Base</p><p id="p-aviso" class="aviso">Aviso</p><button id="btn-app">Enviar</button></div></div>`, usa `:where(#app .bloque p)` con `color: rgb(71, 85, 105)`, sobrescribe con `.aviso` en `color: rgb(194, 65, 12)` y haz que `button` herede el color de `#app` con `inherit`.
   - **initialCode**:
```css
/* Regla base con :where(), clase .aviso y herencia en button */
```
   - **expectedOutput**:
```text
getComputedStyle('#p-base').color === 'rgb(71, 85, 105)'
getComputedStyle('#p-aviso').color === 'rgb(194, 65, 12)'
getComputedStyle('#btn-app').color === 'rgb(15, 23, 42)'
```
   - **Validación**: `mustContain`: `[":where(", ".aviso", "inherit"]` | `mustNotContain`: `["!important"]` | `hiddenValidation`: verifica especificidad cero de `:where()` y herencia en `#btn-app`.
   - **hint**: Escribe `:where(#app .bloque p)`, `.aviso { color: #c2410c; }` y `button { color: inherit; }`.

---

### Unidad 2: Modelo de caja, unidades y flujo (`modelo-de-caja-y-unidades`)

#### Lección U2-L01: El modelo de caja y `box-sizing: border-box` (`content`, `padding`, `border`, `margin` y colapso de márgenes)

- **Código**: `U2-L01`
- **Título**: El modelo de caja y `box-sizing: border-box` (`content`, `padding`, `border`, `margin` y colapso de márgenes)
- **xpReward**: 140
- **Duración estimada**: 14 min
- **Prerequisito**: `U1-L04` (+ Examen U1)

##### Objetivo pedagógico
Comprender las cuatro capas concéntricas de toda caja CSS (`content`, `padding`, `border`, `margin`), calcular el ancho total real bajo `content-box` frente a `border-box` y predecir cuándo ocurre el colapso de márgenes verticales.

##### Contexto práctico
Un clásico problema al maquetar columnas de `50%` o tarjetas de `300px` ocurre cuando añadir `padding` y `border` hace que la caja crezca más allá del ancho esperado y rompa la fila. Configurar `box-sizing: border-box` elimina esa fricción matemática.

##### Teoría detallada
Todo elemento renderizado en CSS genera una caja rectangular formada de adentro hacia afuera por:
1. **`content`**: área interior donde viven el texto o hijos, controlada por `width` y `height`.
2. **`padding`**: relleno interno entre el contenido y el borde; toma el `background-color` del elemento.
3. **`border`**: contorno visible entre relleno y margen exterior (`border: 2px solid #cbd5e1`).
4. **`margin`**: espacio transparente exterior que separa la caja de elementos vecinos.

Por defecto, CSS aplica **`box-sizing: content-box`**: si declaras `width: 200px; padding: 20px; border: 5px solid;`, el ancho total ocupado en pantalla será `200 + 20*2 + 5*2 = 250px`. Al declarar **`box-sizing: border-box`**, `width: 200px` pasa a incluir contenido + relleno + borde, manteniendo la caja en exactamente `200px` totales. Es buena práctica aplicarlo globalmente mediante `*, *::before, *::after { box-sizing: border-box; }`.

En el flujo vertical normal de bloques ocurre el **colapso de márgenes**: cuando dos párrafos consecutivos tienen `margin-bottom: 24px` y `margin-top: 16px`, la distancia resultante entre ambos no es `40px`, sino el máximo de ambos: `24px`. (En Flexbox y Grid los márgenes nunca colapsan).

##### Comparación / Errores comunes (`comparison`)
- **Calcular ancho sin considerar `box-sizing`**: con `content-box`, dos cajas de `width: 50%` con `padding: 16px` suman más del `100%` y se apilan.
- **Usar `padding` negativo**: CSS permite `margin` negativo (para solapar), pero `padding` negativo es sintácticamente inválido y se ignora.
- **Esperar suma de márgenes verticales en flujo normal**: entre bloques hermanos, `20px` + `20px` colapsan a `20px`, no `40px`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Capas de la caja**: se dibujan cuatro anillos concéntricos: `content` (azul), `padding` (verde), `border` (ámbar) y `margin` (naranja).
2. **Modo `content-box`**: `width: 200px` fija solo el núcleo azul; sumar `padding: 16px` y `border: 4px` expande el ancho exterior a `240px`.
3. **Modo `border-box`**: `width: 200px` fija el borde exterior; `padding: 16px` y `border: 4px` encogen automáticamente el núcleo interior a `160px`.
4. **Colapso vertical**: dos bloques apilados con `margin-bottom: 20px` y `margin-top: 12px` fusionan sus zonas naranjas manteniendo `20px`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u2-l1-example-1`) — Comparación directa de `content-box` vs `border-box`**
HTML de laboratorio: `<div id="c1" class="caja clasica">A</div><div id="c2" class="caja moderna">B</div>`
```css
.caja {
  width: 200px;
  padding: 20px;
  border: 5px solid rgb(51, 65, 85);
}

.clasica {
  box-sizing: content-box;
}

.moderna {
  box-sizing: border-box;
}
```
`expectedOutput`:
```text
getBoundingClientRect('#c1').width === 250
getBoundingClientRect('#c2').width === 200
```

**Ejemplo 2 (`css-u2-l1-example-2`) — Colapso de márgenes verticales en bloques consecutivos**
HTML de laboratorio: `<div class="flujo"><p id="b1">Primero</p><p id="b2">Segundo</p></div>`
```css
.flujo p {
  margin: 0;
  line-height: 20px;
}

#b1 {
  margin-bottom: 24px;
}

#b2 {
  margin-top: 16px;
}
```
`expectedOutput`:
```text
Math.round(getBoundingClientRect('#b2').top - getBoundingClientRect('#b1').bottom) === 24
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u2-l1-ex1` — Fijar tamaño predecible con `border-box`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Aplicar `box-sizing: border-box` junto con `padding` y `border`.
   - **Enunciado**: Sobre `<div id="ficha" class="tarjeta">Ficha técnica</div>`, configura `.tarjeta` con `width: 240px`, `padding: 16px`, `border: 2px solid #0f172a` y `box-sizing: border-box` para que su ancho total en pantalla sea exactamente `240px`.
   - **initialCode**:
```css
.tarjeta {
  width: 240px;
  padding: 16px;
  border: 2px solid #0f172a;
  /* Añade box-sizing */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#ficha').boxSizing === 'border-box'
getBoundingClientRect('#ficha').width === 240
```
   - **Validación**: `mustContain`: `["box-sizing: border-box"]` | `mustNotContain`: `["content-box"]` | `hiddenValidation`: verifica `boxSizing` y ancho exacto `240`.
   - **hint**: Añade `box-sizing: border-box;` dentro de `.tarjeta`.

2. **`css-u2-l1-ex2` — Aplicar reinicio universal `border-box` y espaciado asimétrico**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Configurar `box-sizing: border-box` global y usar shorthands de `padding` y `margin`.
   - **Enunciado**: Sobre `<section id="aviso" class="banner">Aviso</section>`, aplica `box-sizing: border-box` a `*, *::before, *::after`, y asigna a `.banner` un `width: 300px`, relleno `12px 24px` (vertical `12px`, horizontal `24px`), borde `1px solid #cbd5e1` y `margin-bottom: 20px`.
   - **initialCode**:
```css
/* Reinicio global de box-sizing */

.banner {
  /* width, padding, border y margin-bottom */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#aviso').boxSizing === 'border-box'
getComputedStyle('#aviso').paddingTop === '12px'
getComputedStyle('#aviso').paddingLeft === '24px'
getComputedStyle('#aviso').marginBottom === '20px'
getBoundingClientRect('#aviso').width === 300
```
   - **Validación**: `mustContain`: `["border-box", "padding:", "margin-bottom:"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el relleno simétrico vertical/horizontal y el ancho total `300`.
   - **hint**: El shorthand de dos valores es `padding: 12px 24px;`.

3. **`css-u2-l1-ex3` — Depurar desbordamiento de ancho por `content-box`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Identificar por qué una barra lateral supera el ancho de su contenedor y corregir el cálculo de caja.
   - **Enunciado**: Sobre `<div class="marco" style="width: 320px;"><aside id="barra" class="sidebar">Menú</aside></div>`, `.sidebar` tiene `width: 100%; padding: 20px; border: 4px solid #334155;` y desborda a `368px`. Corrige `.sidebar` con `box-sizing: border-box` y elimina el `padding` negativo inválido de `margin`.
   - **initialCode**:
```css
.sidebar {
  width: 100%;
  padding: 20px;
  border: 4px solid #334155;
  box-sizing: content-box;
  margin-top: 12px;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#barra').boxSizing === 'border-box'
getBoundingClientRect('#barra').width === 320
```
   - **Validación**: `mustContain`: `["box-sizing: border-box"]` | `mustNotContain`: `["content-box"]` | `hiddenValidation`: comprueba que el ancho computado coincida exactamente con `320px`.
   - **hint**: Cambia `content-box` por `border-box`.

4. **`css-u2-l1-ex4` — Separación vertical controlada sin colapso inesperado**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Controlar el espaciado entre cajas consecutivas comprendiendo el colapso de márgenes y las cuatro capas del modelo de caja.
   - **Enunciado**: Sobre `<div class="lista"><article id="art1" class="item">Uno</article><article id="art2" class="item">Dos</article></div>`, define `box-sizing: border-box` en `.item`, `width: 280px`, `padding: 16px`, `border: 2px solid #94a3b8`, `margin-top: 10px` y `margin-bottom: 28px`. Comprobarás cómo la separación vertical entre `#art1` y `#art2` colapsa a `28px`.
   - **initialCode**:
```css
.item {
  /* Configura todas las propiedades del modelo de caja */
}
```
   - **expectedOutput**:
```text
getBoundingClientRect('#art1').width === 280
getComputedStyle('#art1').paddingTop === '16px'
getComputedStyle('#art1').borderTopWidth === '2px'
Math.round(getBoundingClientRect('#art2').top - getBoundingClientRect('#art1').bottom) === 28
```
   - **Validación**: `mustContain`: `["box-sizing: border-box", "margin-top:", "margin-bottom:"]` | `mustNotContain`: `["#art1", "#art2"]` | `hiddenValidation`: comprueba ancho `280` y colapso real de `28px` entre ambos artículos.
   - **hint**: `margin: 10px 0 28px 0;` o `margin-top: 10px; margin-bottom: 28px;` junto con `box-sizing: border-box;`.

---

#### Lección U2-L02: Unidades absolutas vs relativas y `clamp()` (`px`, `rem`, `em`, `%`, `dvh`, `ch`, tipografía fluida con `clamp()`)

- **Código**: `U2-L02`
- **Título**: Unidades absolutas vs relativas y `clamp()` (`px`, `rem`, `em`, `%`, `dvh`, `ch`, tipografía fluida con `clamp()`)
- **xpReward**: 160
- **Duración estimada**: 15 min
- **Prerequisito**: `U2-L01`

##### Objetivo pedagógico
Elegir la unidad adecuada para cada propósito (`px` en bordes finos, `rem` en tipografía y espaciado escalable, `em` en componentes proporcionales a su fuente, `ch` para ancho de lectura óptimo, `dvh` para altura móvil segura) y construir escalas fluidas con `clamp(mín, preferido, máx)`.

##### Contexto práctico
Cuando un usuario aumenta el tamaño de fuente del navegador por accesibilidad, una interfaz fija en `px` ignora su preferencia; y en móviles, `100vh` suele quedar recortado detrás de la barra de direcciones. Usar `rem`, `ch`, `dvh` y `clamp()` resuelve ambos problemas de raíz.

##### Teoría detallada
Las unidades CSS se dividen en absolutas y relativas:
- **`px` (píxeles CSS)**: unidad absoluta respecto al diseño; ideal para detalles de precisión constante como `border-width: 1px` o `outline-offset: 2px`.
- **`rem` (*root em*)**: relativa al `font-size` del elemento raíz `<html>` (habitualmente `16px`, por lo que `1.5rem = 24px`). Es el estándar para tamaños de fuente y espaciados consistentes que respetan las preferencias del usuario.
- **`em`**: relativa al `font-size` del propio elemento (o su padre cuando se usa en `font-size`). Útil para que el `padding` de un botón escale proporcionalmente con su propio tamaño de texto.
- **`%`**: relativa a la dimensión del bloque contenedor (p. ej. `width: 50%`).
- **`ch`**: equivale al ancho del glifo `"0"` de la fuente activa. Definir `max-width: 65ch` en párrafos asegura líneas cómodas de entre 55 y 75 caracteres.
- **`dvh` (*dynamic viewport height*)**: equivale al `1%` del alto dinámico actual del *viewport*, adaptándose en tiempo real cuando aparecen o se ocultan barras de navegador en teléfonos (superando a `vh`).

La función matemática **`clamp(min, ideal, max)`** acota un valor fluido entre un límite inferior y uno superior: por ejemplo `font-size: clamp(1.25rem, 2.5vw + 0.75rem, 2.5rem);` crece suavemente con el ancho de pantalla sin volverse ilegible en móviles ni gigantesco en monitores ultraanchos.

##### Comparación / Errores comunes (`comparison`)
- **Anidar `em` en listas multinivel**: si cada `li` tiene `font-size: 0.9em`, al tercer nivel el texto se encoge exponencialmente (`0.9 × 0.9 × 0.9`); usa `rem` para evitar multiplicaciones en cascada.
- **Usar `clamp(1rem, 3vw, 2rem)` sin base `rem` en el centro**: un término puro en `vw` sin componente `rem` (como `2vw + 1rem`) puede impedir que el zoom del navegador escale el texto correctamente.
- **Escribir `100vh` en pantallas de bienvenida móviles**: puede provocar scroll no deseado bajo la barra superior del navegador; prefiere `min-height: 100dvh`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Raíz `rem`**: cambiar `html { font-size: 16px }` a `20px` actualiza proporcionalmente todos los `1.5rem` (`24px` → `30px`) en un solo punto.
2. **Escala local `em`**: un botón con `font-size: 20px` y `padding: 0.5em 1em` resuelve automáticamente `10px` vertical y `20px` horizontal.
3. **Medida de lectura `ch`**: un bloque con `max-width: 60ch` ajusta su ancho según el ancho del carácter `"0"` de la tipografía elegida.
4. **Curva `clamp(16px, 4vw, 32px)`**: a `320px` (`4vw = 12.8px`) se clava en `16px`; a `600px` (`24px`) fluye en `24px`; a `1200px` (`48px`) se detiene en `32px`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u2-l2-example-1`) — Escala `rem` vs `em` en componente**
HTML de laboratorio: `<html style="font-size: 16px;"><div id="caja" class="alerta">Texto</div></html>`
```css
.alerta {
  font-size: 1.25rem;
  padding: 1em;
}
```
`expectedOutput`:
```text
getComputedStyle('#caja').fontSize === '20px'
getComputedStyle('#caja').paddingTop === '20px'
```

**Ejemplo 2 (`css-u2-l2-example-2`) — Tipografía fluida acotada con `clamp()`**
HTML de laboratorio: `<h1 id="hero">Diseño fluido</h1><p id="lectura">Párrafo editorial de longitud controlada.</p>`
```css
#hero {
  font-size: clamp(1.5rem, 2vw + 1rem, 3rem);
}

#lectura {
  max-width: 60ch;
}
```
`expectedOutput`:
```text
parseFloat(getComputedStyle('#hero').fontSize) >= 24
parseFloat(getComputedStyle('#hero').fontSize) <= 48
getComputedStyle('#lectura').maxWidth === '60ch' || parseFloat(getComputedStyle('#lectura').maxWidth) > 0
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u2-l2-ex1` — Convertir tamaño fijo a `rem`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Expresar tipografía y espaciado en `rem` con base `16px`.
   - **Enunciado**: Con `html { font-size: 16px; }`, estiliza `<h2 id="sub">Capítulo</h2>` para que tenga `font-size: 1.5rem` (`24px`) y `margin-bottom: 0.75rem` (`12px`).
   - **initialCode**:
```css
html {
  font-size: 16px;
}

h2 {
  /* Usa rem para font-size y margin-bottom */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#sub').fontSize === '24px'
getComputedStyle('#sub').marginBottom === '12px'
```
   - **Validación**: `mustContain`: `["1.5rem", "0.75rem"]` | `mustNotContain`: `["24px", "12px"]` | `hiddenValidation`: verifica valores computados en píxeles desde unidades `rem`.
   - **hint**: `1.5 × 16 = 24px` y `0.75 × 16 = 12px`.

2. **`css-u2-l2-ex2` — Contenedor de lectura óptimo en `ch` y altura en `dvh`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `ch` para legibilidad de línea y `dvh` para altura de pantalla segura.
   - **Enunciado**: Sobre `<section id="portada" class="hero"><p id="resumen" class="editorial">Texto largo de bienvenida.</p></section>`, configura `.hero` con `min-height: 100dvh` y `.editorial` con `max-width: 65ch`.
   - **initialCode**:
```css
.hero {
  /* Altura mínima en dvh */
}

.editorial {
  /* Ancho máximo en ch */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#portada').minHeight.endsWith('px') && parseFloat(getComputedStyle('#portada').minHeight) > 0
cssRuleValue('.hero', 'min-height') === '100dvh'
cssRuleValue('.editorial', 'max-width') === '65ch'
```
   - **Validación**: `mustContain`: `["100dvh", "65ch"]` | `mustNotContain`: `["100vh"]` | `hiddenValidation`: comprueba el uso literal de `100dvh` y `65ch` y su resolución en el `iframe`.
   - **hint**: Declara `min-height: 100dvh;` en `.hero` y `max-width: 65ch;` en `.editorial`.

3. **`css-u2-l2-ex3` — Corregir encogimiento compuesto de `em` en listas anidadas**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Identificar el efecto multiplicativo de `em` en jerarquías anidadas y migrar a `rem`.
   - **Enunciado**: Con `html { font-size: 16px; }`, en `<ul class="menu"><li>Nivel 1<ul><li id="n2">Nivel 2</li></ul></li></ul>`, la regla `.menu li { font-size: 0.75em; }` encoge `#n2` a `9px` (`16 × 0.75 × 0.75`). Cámbiala a `rem` para que ambos niveles mantengan exactamente `14px` (`0.875rem`).
   - **initialCode**:
```css
html {
  font-size: 16px;
}

.menu li {
  font-size: 0.75em;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#n2').fontSize === '14px'
```
   - **Validación**: `mustContain`: `["0.875rem"]` | `mustNotContain`: `["em"]` | `hiddenValidation`: verifica que el segundo nivel computa `14px` exactos sin multiplicación.
   - **hint**: Reemplaza `0.75em` por `0.875rem`.

4. **`css-u2-l2-ex4` — Título fluido con `clamp()` y botón proporcional en `em`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `clamp()` con base `rem` en encabezados y `em` en botones reutilizables.
   - **Enunciado**: Con `html { font-size: 16px; }` y en un *viewport* de `1000px`, estiliza `<h1 id="titulo-fluido">Guía</h1><button id="cta" class="pill">Ir</button>` definiendo en `#titulo-fluido` `font-size: clamp(1.5rem, 2vw + 1rem, 2.75rem)` y en `.pill` `font-size: 1.25rem` y `padding: 0.5em 1.5em`.
   - **initialCode**:
```css
html {
  font-size: 16px;
}

#titulo-fluido {
  /* clamp fluido */
}

.pill {
  /* font-size en rem y padding proporcional en em */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#titulo-fluido').fontSize === '36px'
getComputedStyle('#cta').fontSize === '20px'
getComputedStyle('#cta').paddingTop === '10px'
getComputedStyle('#cta').paddingLeft === '30px'
```
   - **Validación**: `mustContain`: `["clamp(", "vw", "rem", "em"]` | `mustNotContain`: `["36px", "10px", "30px"]` | `hiddenValidation`: a `1000px` de ancho, `2vw + 1rem = 20 + 16 = 36px` dentro del rango `[24px, 44px]`; `.pill` resuelve `20px` y `10px 30px`.
   - **hint**: En `.pill`, `0.5em` de `20px` son `10px` y `1.5em` son `30px`.

---

#### Lección U2-L03: Modos de visualización (`display: block`, `inline`, `inline-block`, `none`) y desbordamiento (`overflow`, `text-overflow`)

- **Código**: `U2-L03`
- **Título**: Modos de visualización (`display: block`, `inline`, `inline-block`, `none`) y desbordamiento (`overflow`, `text-overflow`)
- **xpReward**: 160
- **Duración estimada**: 14 min
- **Prerequisito**: `U2-L02`

##### Objetivo pedagógico
Distinguir cómo se comportan las cajas en el flujo normal según `display` (`block`, `inline`, `inline-block`, `none`) y controlar contenido que excede su contenedor mediante `overflow` (`hidden`, `auto`, `clip`) y truncado de una línea con `text-overflow: ellipsis`.

##### Contexto práctico
Saber por qué un `<span>` ignora `width` y `margin-top` o cómo truncar nombres largos de archivos sin romper la tarjeta de un panel evita los bugs visuales más frecuentes en interfaces de datos.

##### Teoría detallada
La propiedad `display` define el rol de participación de una caja en el flujo de maquetación:
- **`block`**: inicia en una nueva línea, se estira al `100%` del ancho disponible por defecto y respeta `width`, `height`, `padding` y `margin` en los cuatro lados (`<div>`, `<p>`, `<section>`).
- **`inline`**: fluye dentro de la línea de texto sin provocar saltos; **ignora `width`, `height`, `margin-top` y `margin-bottom`** (`<span>`, `<a>`, `<strong>`).
- **`inline-block`**: fluye en línea junto a otros elementos vecinos, pero **sí respeta `width`, `height`, `padding` y `margin` verticales**, útil para insignias o enlaces-botón cuando no se usa Flexbox.
- **`none`**: retira el elemento completamente del árbol de renderizado (no ocupa espacio ni es accesible). Para ocultarlo visualmente conservando su espacio se usa `visibility: hidden`.

Cuando el contenido supera las dimensiones fijas de su caja, interviene **`overflow`**:
- `visible` (defecto): el contenido sobresale del borde.
- `hidden` / `clip`: recorta lo que excede (`clip` además impide el desplazamiento programático).
- `auto`: muestra barras de desplazamiento solo cuando el contenido realmente desborda.

Para truncar una línea de texto con puntos suspensivos (`...`), se requieren tres declaraciones coordinadas: `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`.

##### Comparación / Errores comunes (`comparison`)
- **Intentar fijar `width: 120px` en un `<a>` o `<span>`**: con `display: inline` el navegador ignora la propiedad; requiere `inline-block` o `block`.
- **Aplicar `text-overflow: ellipsis` por sí solo**: sin `white-space: nowrap` y `overflow: hidden` el texto simplemente salta de línea y nunca se trunca.
- **Confundir `display: none` con `opacity: 0`**: `opacity: 0` sigue ocupando espacio y capturando clics; `display: none` elimina la caja del flujo.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Caja `block`**: ocupa todo el ancho de fila y empuja al siguiente elemento abajo.
2. **Caja `inline`**: dos `<span>` comparten la misma línea horizontal ignorando `width: 150px`.
3. **Caja `inline-block`**: dos `<a>` permanecen lado a lado pero aplican `width: 140px` y `padding-block: 12px`.
4. **Recorte `ellipsis`**: al activarse `white-space: nowrap`, `overflow: hidden` y `text-overflow: ellipsis`, el texto largo se corta en el límite de `180px` mostrando `...`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u2-l3-example-1`) — `inline` vs `inline-block` con dimensiones explícitas**
HTML de laboratorio: `<span id="s1" class="en-linea">A</span><span id="s2" class="bloque-linea">B</span>`
```css
.en-linea {
  display: inline;
  width: 140px;
}

.bloque-linea {
  display: inline-block;
  width: 140px;
  height: 40px;
}
```
`expectedOutput`:
```text
getComputedStyle('#s1').display === 'inline'
getBoundingClientRect('#s1').width < 140
getComputedStyle('#s2').display === 'inline-block'
getBoundingClientRect('#s2').width === 140
getBoundingClientRect('#s2').height === 40
```

**Ejemplo 2 (`css-u2-l3-example-2`) — Truncado limpio con `text-overflow: ellipsis`**
HTML de laboratorio: `<p id="ruta" class="truncar">/var/log/sistema/produccion/archivo-muy-largo.log</p>`
```css
.truncar {
  width: 180px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
```
`expectedOutput`:
```text
getComputedStyle('#ruta').overflow === 'hidden'
getComputedStyle('#ruta').textOverflow === 'ellipsis'
getComputedStyle('#ruta').whiteSpace === 'nowrap'
getBoundingClientRect('#ruta').width === 180
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u2-l3-ex1` — Convertir enlace en botón de línea con `inline-block`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Habilitar dimensiones explícitas en un elemento `inline` mediante `display: inline-block`.
   - **Enunciado**: Sobre `<nav><a id="lnk" class="chip" href="#">CSS</a></nav>`, haz que `.chip` sea `inline-block` con `width: 120px` y `padding: 8px 12px`.
   - **initialCode**:
```css
.chip {
  box-sizing: border-box;
  /* display, width y padding */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#lnk').display === 'inline-block'
getBoundingClientRect('#lnk').width === 120
```
   - **Validación**: `mustContain`: `["display: inline-block", "width: 120px"]` | `mustNotContain`: `["#lnk"]` | `hiddenValidation`: verifica el tipo `display` y el ancho real `120`.
   - **hint**: Agrega `display: inline-block;`, `width: 120px;` y `padding: 8px 12px;`.

2. **`css-u2-l3-ex2` — Ocultar panel sin espacio residual y activar desplazamiento automático**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Diferenciar `display: none` de otros modos y configurar `overflow-y: auto`.
   - **Enunciado**: Sobre `<div id="oculto" class="cerrado">Secreto</div><div id="consola" class="visor">Líneas...</div>`, oculta `.cerrado` del flujo con `display: none` y configura `.visor` con `height: 120px` y desplazamiento vertical automático (`overflow-y: auto`).
   - **initialCode**:
```css
.cerrado {
  /* Oculta completamente */
}

.visor {
  /* Altura fija y overflow-y */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#oculto').display === 'none'
getBoundingClientRect('#oculto').height === 0
getComputedStyle('#consola').overflowY === 'auto'
getComputedStyle('#consola').height === '120px'
```
   - **Validación**: `mustContain`: `["display: none", "overflow-y: auto"]` | `mustNotContain`: `["visibility: hidden"]` | `hiddenValidation`: verifica que `#oculto` no ocupe espacio (`height === 0`) y `#consola` use `auto`.
   - **hint**: Usa `display: none;` en `.cerrado` y `height: 120px; overflow-y: auto;` en `.visor`.

3. **`css-u2-l3-ex3` — Reparar truncado roto por falta de `nowrap` y `overflow`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Completar las tres propiedades dependientes para que `text-overflow: ellipsis` surta efecto.
   - **Enunciado**: Sobre `<span id="usuario" class="nombre-corto">Alejandra Rodríguez Castellanos</span>`, la regla actual solo define `display: block`, `width: 150px` y `text-overflow: ellipsis`, por lo que el texto envuelve en varias líneas. Añade las dos propiedades faltantes para truncarlo en una sola línea.
   - **initialCode**:
```css
.nombre-corto {
  display: block;
  width: 150px;
  text-overflow: ellipsis;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#usuario').whiteSpace === 'nowrap'
getComputedStyle('#usuario').overflow === 'hidden'
getComputedStyle('#usuario').textOverflow === 'ellipsis'
```
   - **Validación**: `mustContain`: `["white-space: nowrap", "overflow: hidden", "text-overflow: ellipsis"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica la tríada completa sobre `#usuario`.
   - **hint**: Agrega `white-space: nowrap;` y `overflow: hidden;`.

4. **`css-u2-l3-ex4` — Barra compacta de etiquetas en línea y bloque de código recortado**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Coordinar `block`, `inline-block` y `overflow: auto` en un componente de registro técnico.
   - **Enunciado**: Sobre `<div class="registro"><span id="tag" class="badge">LOG</span><pre id="salida" class="codigo">linea1\nlinea2\nlinea3</pre></div>`, estiliza `.badge` como `inline-block` con `padding: 4px 10px` y `margin-bottom: 8px`, y estiliza `.codigo` como `block` con `width: 260px`, `height: 80px`, `box-sizing: border-box` y `overflow: auto`.
   - **initialCode**:
```css
.badge {
  /* inline-block, padding y margin-bottom */
}

.codigo {
  /* block, dimensiones, border-box y overflow */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#tag').display === 'inline-block'
getComputedStyle('#tag').marginBottom === '8px'
getComputedStyle('#salida').display === 'block'
getComputedStyle('#salida').overflow === 'auto'
getBoundingClientRect('#salida').width === 260
getBoundingClientRect('#salida').height === 80
```
   - **Validación**: `mustContain`: `["display: inline-block", "display: block", "overflow: auto"]` | `mustNotContain`: `["#tag", "#salida"]` | `hiddenValidation`: comprueba dimensiones exactas, modos `display` y desbordamiento controlado.
   - **hint**: Incluye `box-sizing: border-box;` en `.codigo` para respetar los `260px` y `80px`.

---

#### Examen de la Unidad 2: Modelo de caja, unidades y flujo

- **Código**: `EXAM-U2`
- **Título**: Examen de la Unidad 2: Modelo de caja, unidades y flujo
- **passingScore**: 70
- **xpReward**: 200
- **Prerequisito**: `U2-L03`

##### Parte 1 — Teoría (5 preguntas únicas)

1. **`css-u2-q1`** *(Tema: `box-sizing`)*
   - **Enunciado**: Una tarjeta tiene `box-sizing: content-box; width: 300px; padding: 15px; border: 5px solid black;`. ¿Cuál será su ancho total renderizado en píxeles?
   - **Opciones**:
     - `A`: `300px`
     - `B`: `320px`
     - `C`: `340px`
     - `D`: `310px`
   - **Respuesta correcta**: `C`
   - **Explicación**: Bajo `content-box` se suman contenido (`300`), relleno izquierdo y derecho (`15 + 15 = 30`) y bordes (`5 + 5 = 10`), totalizando `340px`.

2. **`css-u2-q2`** *(Tema: Colapso de márgenes)*
   - **Enunciado**: Dos bloques hermanos consecutivos en flujo normal tienen `margin-bottom: 30px` en el primero y `margin-top: 20px` en el segundo. ¿Qué distancia vertical los separa?
   - **Opciones**:
     - `A`: `30px`
     - `B`: `50px`
     - `C`: `20px`
     - `D`: `10px`
   - **Respuesta correcta**: `A`
   - **Explicación**: En flujo vertical normal de bloques, los márgenes positivos adyacentes colapsan al mayor de ambos (`max(30, 20) = 30px`).

3. **`css-u2-q3`** *(Tema: Unidades `rem`, `ch`, `dvh`)*
   - **Enunciado**: ¿Qué unidad conviene aplicar en `max-width` de un artículo editorial para limitar las líneas a ~65 caracteres independientemente del diseño?
   - **Opciones**:
     - `A`: `dvh`
     - `B`: `ch`
     - `C`: `%`
     - `D`: `vw`
   - **Respuesta correcta**: `B`
   - **Explicación**: `1ch` representa el ancho del carácter `"0"` de la fuente en uso, permitiendo fijar longitudes óptimas de lectura como `65ch`.

4. **`css-u2-q4`** *(Tema: `display: inline` vs `inline-block`)*
   - **Enunciado**: ¿Por qué `span { width: 200px; margin-top: 30px; }` no produce el tamaño ni separación vertical esperados?
   - **Opciones**:
     - `A`: Porque `span` solo acepta unidades en `%`.
     - `B`: Porque `margin-top` está prohibido en HTML5.
     - `C`: Porque `span` es `display: inline` por defecto e ignora `width`, `height` y márgenes verticales.
     - `D`: Porque requiere `box-sizing: content-box`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Las cajas `inline` se adaptan al flujo de texto y omiten dimensiones explícitas y márgenes superiores/inferiores; requieren `inline-block` o `block`.

5. **`css-u2-q5`** *(Tema: Truncado de texto)*
   - **Enunciado**: Además de `text-overflow: ellipsis`, ¿qué dos propiedades son indispensables para truncar una sola línea con puntos suspensivos?
   - **Opciones**:
     - `A`: `display: inline` y `visibility: hidden`
     - `B`: `word-break: break-all` y `overflow: visible`
     - `C`: `overflow: scroll` y `height: auto`
     - `D`: `white-space: nowrap` y `overflow: hidden`
   - **Respuesta correcta**: `D`
   - **Explicación**: `white-space: nowrap` impide el salto de línea y `overflow: hidden` recorta el excedente para que `text-overflow: ellipsis` dibuje `...`.

##### Parte 2 — Práctica (2 retos integradores)

1. **`css-u2-p1` — Caja estable con `border-box`, `rem` y `ch`**
   - **Enunciado**: Con `html { font-size: 16px; }`, estiliza `<article id="nota" class="post">Artículo breve</article>` aplicando `box-sizing: border-box`, `width: 20rem`, `max-width: 60ch`, `padding: 1.25rem` y `border: 2px solid #cbd5e1`.
   - **initialCode**:
```css
html {
  font-size: 16px;
}

.post {
  /* Completa caja en rem y ch con border-box */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#nota').boxSizing === 'border-box'
getComputedStyle('#nota').paddingTop === '20px'
getBoundingClientRect('#nota').width === 320
```
   - **Validación**: `mustContain`: `["box-sizing: border-box", "20rem", "60ch", "1.25rem"]` | `mustNotContain`: `["320px", "20px"]` | `hiddenValidation`: comprueba ancho `320px` y relleno `20px` calculados desde `rem`.
   - **hint**: `20rem = 320px` y `1.25rem = 20px` cuando `html` mide `16px`.

2. **`css-u2-p2` — Tarjeta de resumen con insignia `inline-block` y título truncado**
   - **Enunciado**: Sobre `<div class="resumen"><span id="cat" class="etiqueta">CSS</span><h3 id="tit" class="titulo-largo">Especificación técnica de maquetación moderna</h3></div>`, configura `.etiqueta` como `inline-block` con `width: 90px` y `padding: 4px 8px`, y `.titulo-largo` con `width: 200px`, `white-space: nowrap`, `overflow: hidden` y `text-overflow: ellipsis`.
   - **initialCode**:
```css
/* Configura .etiqueta y .titulo-largo */
```
   - **expectedOutput**:
```text
getComputedStyle('#cat').display === 'inline-block'
getBoundingClientRect('#cat').width === 90
getComputedStyle('#tit').whiteSpace === 'nowrap'
getComputedStyle('#tit').overflow === 'hidden'
getComputedStyle('#tit').textOverflow === 'ellipsis'
getBoundingClientRect('#tit').width === 200
```
   - **Validación**: `mustContain`: `["inline-block", "white-space: nowrap", "overflow: hidden", "text-overflow: ellipsis"]` | `mustNotContain`: `["#cat", "#tit"]` | `hiddenValidation`: verifica que `.etiqueta` respete `90px` (recuerda `border-box`) y `.titulo-largo` trunque en `200px`.
   - **hint**: Añade `box-sizing: border-box;` en `.etiqueta` para que `padding` no sume al ancho de `90px`.

---

### Unidad 3: Color, tipografía y temas visuales (`color-tipografia-y-temas`)

#### Lección U3-L01: Modelos de color (`hex`, `rgb`, `hsl`, `oklch`), opacidad y contraste legible (WCAG)

- **Código**: `U3-L01`
- **Título**: Modelos de color (`hex`, `rgb`, `hsl`, `oklch`), opacidad y contraste legible (WCAG)
- **xpReward**: 160
- **Duración estimada**: 14 min
- **Prerequisito**: `U2-L03` (+ Examen U2)

##### Objetivo pedagógico
Representar colores y transparencias con sintaxis moderna (`#rrggbb`, `rgb()`, `hsl()`, `oklch()`), distinguir la opacidad de un canal alfa frente a `opacity` en toda la caja y asegurar contraste legible conforme a los criterios WCAG AA.

##### Contexto práctico
Elegir un color de acento atractivo no basta si el texto blanco encima resulta ilegible o si volver semitransparente un fondo desvanece también el texto interior. Comprender los modelos perceptuales (`hsl` y `oklch`) y el canal alfa evita problemas reales de accesibilidad.

##### Teoría detallada
CSS moderno soporta cuatro notaciones principales sin necesidad de funciones heredadas `rgba()`/`hsla()`:
- **Hexadecimal (`#rrggbb` / `#rrggbbaa`)**: compacta valores `00`–`ff` por canal rojo, verde y azul (los dos últimos dígitos opcionales controlan transparencia, p. ej. `#0f172a80`).
- **RGB funcional (`rgb(15 23 42 / 0.85)`)**: sintaxis moderna separada por espacios con barra `/` para el canal alfa (`0` a `1` o `%`).
- **HSL (`hsl(220 90% 56% / 0.9)`)**: separa **Matiz** (*Hue*, `0–360`), **Saturación** (`0–100%`) y **Luminosidad** (*Lightness*, `0–100%`), facilitando crear variantes más claras u oscuras manteniendo el mismo tono.
- **OKLCH (`oklch(62% 0.19 250)`)**: modelo perceptual uniforme donde la primera cifra (`L`, luminosidad percibida), la segunda (`C`, croma) y la tercera (`H`, matiz) mantienen el brillo percibido constante al rotar matices, ideal para paletas accesibles.

Es crucial diferenciar la **opacidad del canal alfa** (`background-color: rgb(15 23 42 / 0.2)`) de la **propiedad `opacity: 0.2`**: el canal alfa solo transparenta esa propiedad de color, mientras `opacity` atenúa la caja entera incluyendo texto, bordes e hijos. Para legibilidad, las pautas WCAG AA exigen al menos **4.5:1** en texto normal y **3:1** en texto grande o componentes gráficos.

##### Comparación / Errores comunes (`comparison`)
- **Usar `opacity: 0.5` para hacer translúcido un fondo**: vuelve grisáceo y difícil de leer al texto hijo; usa canal alfa en `background-color`.
- **Mezclar comas con barra `/` en `rgb()`**: `rgb(255, 0, 0 / 0.5)` es inválido; la sintaxis con `/` usa espacios (`rgb(255 0 0 / 0.5)`).
- **Confiar en `hsl()` para igualar contraste entre amarillo y azul**: `hsl(60 100% 50%)` luce mucho más brillante que `hsl(240 100% 50%)`; `oklch()` sí conserva luminosidad perceptual estable.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Descomposición `rgb(37 99 235)`**: combina tres canales de luz aditiva para producir azul primario.
2. **Rueda `hsl(H S% L%)`**: fija `H = 217` y desplaza `L` de `30%` a `85%` generando escalas oscuras y claras del mismo azul.
3. **Canal alfa vs `opacity`**: el panel izquierdo usa `background-color: rgb(37 99 235 / 0.25)` manteniendo texto opaco al `100%`; el panel derecho usa `opacity: 0.25` desvaneciendo también el texto.
4. **Uniformidad `oklch(55% 0.18 H)`**: rotar el ángulo `H` entre verde (`145`), azul (`250`) y púrpura (`300`) conserva un contraste equivalente sobre fondo blanco.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u3-l1-example-1`) — Canal alfa moderno en `rgb()` vs `hsl()`**
HTML de laboratorio: `<div id="fondo" class="panel-alfa"><p id="txt">Lectura nítida</p></div>`
```css
.panel-alfa {
  background-color: rgb(15 23 42 / 0.8);
  color: hsl(210 40% 98%);
}
```
`expectedOutput`:
```text
getComputedStyle('#fondo').backgroundColor === 'rgba(15, 23, 42, 0.8)'
getComputedStyle('#fondo').opacity === '1'
getComputedStyle('#txt').color === 'rgb(248, 250, 252)'
```

**Ejemplo 2 (`css-u3-l1-example-2`) — Paleta perceptual con `oklch()` y contraste alto**
HTML de laboratorio: `<button id="ok" class="btn-oklch">Confirmar</button>`
```css
.btn-oklch {
  background-color: oklch(52% 0.16 150);
  color: rgb(255 255 255);
}
```
`expectedOutput`:
```text
getComputedStyle('#ok').backgroundColor.includes('oklch') || getComputedStyle('#ok').backgroundColor.startsWith('rgb')
cssRuleValue('.btn-oklch', 'background-color').includes('oklch') === true
getComputedStyle('#ok').color === 'rgb(255, 255, 255)'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u3-l1-ex1` — Transparencia de fondo sin atenuar el texto**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Aplicar sintaxis moderna con canal alfa en `background-color` manteniendo `opacity: 1`.
   - **Enunciado**: Sobre `<div id="alerta" class="capa"><span id="msg">Aviso</span></div>`, configura `.capa` con `background-color: rgb(37 99 235 / 0.5)` y texto blanco `rgb(255 255 255)` sin modificar `opacity`.
   - **initialCode**:
```css
.capa {
  /* Fondo semitransparente con sintaxis moderna y texto blanco */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#alerta').backgroundColor === 'rgba(37, 99, 235, 0.5)'
getComputedStyle('#alerta').opacity === '1'
getComputedStyle('#alerta').color === 'rgb(255, 255, 255)'
```
   - **Validación**: `mustContain`: `["rgb(37 99 235 / 0.5)"]` | `mustNotContain`: `["opacity:", "rgba("]` | `hiddenValidation`: comprueba el canal alfa resuelto y que `opacity` permanezca en `1`.
   - **hint**: Usa espacios y barra diagonal: `background-color: rgb(37 99 235 / 0.5);`.

2. **`css-u3-l1-ex2` — Variantes de botón usando `hsl()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Controlar claridad y contraste mediante `hsl()`.
   - **Enunciado**: Sobre `<button id="b-suave" class="suave">Info</button><button id="b-fuerte" class="fuerte">Enviar</button>`, da a `.suave` un fondo `hsl(210 100% 95%)` con texto `hsl(210 80% 25%)`, y a `.fuerte` un fondo `hsl(210 90% 45%)` con texto blanco `#ffffff`.
   - **initialCode**:
```css
.suave {
  /* Fondo claro y texto oscuro en hsl */
}

.fuerte {
  /* Fondo intenso en hsl y texto blanco */
}
```
   - **expectedOutput**:
```text
cssRuleValue('.suave', 'background-color').includes('hsl') === true
cssRuleValue('.fuerte', 'background-color').includes('hsl') === true
getComputedStyle('#b-fuerte').color === 'rgb(255, 255, 255)'
contrastRatio(getComputedStyle('#b-suave').color, getComputedStyle('#b-suave').backgroundColor) >= 4.5
```
   - **Validación**: `mustContain`: `["hsl("]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que ambos botones cumplan contraste WCAG AA (`>= 4.5`).
   - **hint**: Escribe `hsl(210 100% 95%)` y `hsl(210 80% 25%)` en `.suave`, y `hsl(210 90% 45%)` en `.fuerte`.

3. **`css-u3-l1-ex3` — Corregir bajo contraste y error de `opacity` heredada**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar una combinación ilegible y reemplazar `opacity` global por canal alfa en fondo.
   - **Enunciado**: Sobre `<div id="tarjeta" class="aviso-roto">Texto importante</div>`, la regla usa `opacity: 0.2` y texto `#cbd5e1` sobre fondo `#f8fafc`, resultando ilegible. Reemplázalo por `background-color: rgb(15 23 42 / 0.9)`, elimina `opacity` y fija texto `rgb(248 250 252)` con contraste alto.
   - **initialCode**:
```css
.aviso-roto {
  background-color: #f8fafc;
  color: #cbd5e1;
  opacity: 0.2;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#tarjeta').opacity === '1'
getComputedStyle('#tarjeta').backgroundColor === 'rgba(15, 23, 42, 0.9)'
getComputedStyle('#tarjeta').color === 'rgb(248, 250, 252)'
```
   - **Validación**: `mustContain`: `["rgb(15 23 42 / 0.9)", "rgb(248 250 252)"]` | `mustNotContain`: `["opacity:"]` | `hiddenValidation`: comprueba legibilidad y eliminación de `opacity`.
   - **hint**: Quita `opacity: 0.2;`, pon `background-color: rgb(15 23 42 / 0.9);` y `color: rgb(248 250 252);`.

4. **`css-u3-l1-ex4` — Insignia de estado con `oklch()` y borde translúcido hexadecimal**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `oklch()` perceptual, canal alfa en hexadecimal de 8 dígitos y verificación de contraste.
   - **Enunciado**: Sobre `<span id="estado" class="estado-ok">Operativo</span>`, define `.estado-ok` con `background-color: oklch(93% 0.06 145)`, texto `oklch(32% 0.10 145)` y borde `2px solid #16653440` (hexadecimal de 8 dígitos con transparencia `40`).
   - **initialCode**:
```css
.estado-ok {
  /* oklch para fondo y texto, hex de 8 dígitos para borde */
}
```
   - **expectedOutput**:
```text
cssRuleValue('.estado-ok', 'background-color').includes('oklch') === true
cssRuleValue('.estado-ok', 'color').includes('oklch') === true
getComputedStyle('#estado').borderTopWidth === '2px'
contrastRatio(getComputedStyle('#estado').color, getComputedStyle('#estado').backgroundColor) >= 4.5
```
   - **Validación**: `mustContain`: `["oklch(", "#16653440"]` | `mustNotContain`: `[]` | `hiddenValidation`: confirma colores `oklch`, borde con alfa hex y relación de contraste `>= 4.5`.
   - **hint**: Aplica `background-color: oklch(93% 0.06 145);`, `color: oklch(32% 0.10 145);` y `border: 2px solid #16653440;`.

---

#### Lección U3-L02: Tipografía web y ritmo vertical (`font-family`, `font-weight`, `line-height`, `letter-spacing`, `text-wrap: balance`)

- **Código**: `U3-L02`
- **Título**: Tipografía web y ritmo vertical (`font-family`, `font-weight`, `line-height`, `letter-spacing`, `text-wrap: balance`)
- **xpReward**: 160
- **Duración estimada**: 14 min
- **Prerequisito**: `U3-L01`

##### Objetivo pedagógico
Construir pilas tipográficas seguras con respaldo de sistema, ajustar pesos, interlineado sin unidad y *tracking* según jerarquía visual, y equilibrar saltos de línea en titulares con `text-wrap: balance` o párrafos con `text-wrap: pretty`.

##### Contexto práctico
Incluso con una paleta cuidada, un artículo con interlineado apretado (`1.0`) o titulares con una palabra huérfana en la última línea cansa la vista. Ajustar correctamente `line-height` sin unidad y las propiedades tipográficas transforma la legibilidad de cualquier interfaz.

##### Teoría detallada
La tipografía en CSS se apoya en cinco propiedades clave:
- **`font-family`**: lista ordenada de fuentes separadas por coma terminada en una familia genérica (`sans-serif`, `serif`, `monospace`). Los nombres con espacios van entre comillas (`"Space Grotesk", system-ui, sans-serif`).
- **`font-weight`**: peso numérico de `100` a `900` (`400` normal, `700` negrita).
- **`line-height`**: altura de línea. **Se recomienda usar un número sin unidad** (ej. `1.6` en cuerpo y `1.15` en titulares grandes) porque los hijos heredan el factor multiplicador y lo escalan a su propio `font-size`, en lugar de heredar un valor fijo en `px` que causaría superposición.
- **`letter-spacing`**: ajuste de espaciado entre caracteres en `em` (por ejemplo `-0.02em` en titulares grandes o `0.06em` en etiquetas en mayúsculas).
- **`text-wrap`**: `balance` distribuye las líneas de títulos cortos (`h1`–`h3`) de forma simétrica para evitar palabras sueltas al final, mientras `pretty` evita líneas huérfanas al final de párrafos.

##### Comparación / Errores comunes (`comparison`)
- **Definir `line-height: 24px` o `1.5em` en `body`**: los `<h1>` de `40px` heredan `24px` de alto de línea y sus líneas terminan chocando entre sí; usa `line-height: 1.5` sin unidad.
- **Usar `letter-spacing` negativo en texto pequeño de cuerpo**: vuelve borrosa la lectura; resérvalo para titulares grandes o ajusta ligeramente en positivo para microetiquetas en mayúsculas.
- **Olvidar la familia genérica final en `font-family`**: si la fuente personalizada no carga, el navegador caerá en la fuente predeterminada del sistema sin guía.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Pila `font-family`**: el navegador intenta cargar la fuente 1; si no existe, salta a la fuente 2 (`system-ui`) y finalmente a `sans-serif`.
2. **`line-height: 1.6` sin unidad**: sobre `16px` computa `25.6px`; sobre `32px` dentro de un hijo computa `51.2px` sin colisiones.
3. **`letter-spacing` en contexto**: `-0.02em` compacta un titular grande; `0.08em` da aire a una etiqueta `uppercase`.
4. **`text-wrap: balance`**: redistribuye un título de 5 palabras de `(4 + 1)` líneas a `(3 + 2)` líneas equilibradas.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u3-l2-example-1`) — Herencia limpia de `line-height` sin unidad**
HTML de laboratorio: `<article class="articulo"><h1 id="h1-art">Titular</h1><p id="p-art">Cuerpo</p></article>`
```css
.articulo {
  font-family: "Fira Sans", system-ui, sans-serif;
  line-height: 1.5;
}

#h1-art {
  font-size: 32px;
  font-weight: 700;
  text-wrap: balance;
}

#p-art {
  font-size: 16px;
}
```
`expectedOutput`:
```text
getComputedStyle('#h1-art').lineHeight === '48px'
getComputedStyle('#p-art').lineHeight === '24px'
getComputedStyle('#h1-art').textWrap === 'balance'
```

**Ejemplo 2 (`css-u3-l2-example-2`) — Etiqueta en mayúsculas con `letter-spacing` y fuente monoespaciada**
HTML de laboratorio: `<span id="kicker" class="etiqueta-mono">v2.4.0</span>`
```css
.etiqueta-mono {
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
```
`expectedOutput`:
```text
getComputedStyle('#kicker').fontWeight === '600'
getComputedStyle('#kicker').textTransform === 'uppercase'
getComputedStyle('#kicker').fontFamily.includes('monospace')
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u3-l2-ex1` — Pila tipográfica segura y altura de línea legible**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Configurar `font-family` con respaldo genérico y `line-height` sin unidad.
   - **Enunciado**: Sobre `<p id="texto" class="cuerpo" style="font-size: 16px;">Lectura principal del sitio.</p>`, define en `.cuerpo` `font-family: "Fira Sans", system-ui, sans-serif;` y `line-height: 1.6;`.
   - **initialCode**:
```css
.cuerpo {
  /* font-family y line-height sin unidad */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#texto').fontFamily.includes('sans-serif')
parseFloat(getComputedStyle('#texto').lineHeight) === 25.6
```
   - **Validación**: `mustContain`: `["sans-serif", "line-height: 1.6"]` | `mustNotContain`: `["px"]` | `hiddenValidation`: verifica la resolución exacta de `1.6 × 16 = 25.6px`.
   - **hint**: Recuerda rodear `"Fira Sans"` con comillas y escribir `line-height: 1.6;` sin `px` ni `em`.

2. **`css-u3-l2-ex2` — Titular balanceado con peso y tracking ajustado**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aplicar `font-weight`, `letter-spacing`, `line-height` compacto y `text-wrap: balance` a encabezados.
   - **Enunciado**: Sobre `<h1 id="titulo" class="display" style="font-size: 40px;">Arquitectura de interfaces accesibles</h1>`, estiliza `.display` con `font-weight: 700`, `line-height: 1.15`, `letter-spacing: -0.02em` y `text-wrap: balance`.
   - **initialCode**:
```css
.display {
  /* Peso, interlineado, letter-spacing y text-wrap */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#titulo').fontWeight === '700'
parseFloat(getComputedStyle('#titulo').lineHeight) === 46
getComputedStyle('#titulo').textWrap === 'balance'
```
   - **Validación**: `mustContain`: `["font-weight: 700", "line-height: 1.15", "letter-spacing: -0.02em", "text-wrap: balance"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba `40 × 1.15 = 46px` y `textWrap`.
   - **hint**: Escribe exactamente las cuatro propiedades dentro de `.display`.

3. **`css-u3-l2-ex3` — Reparar colisión vertical por `line-height` fijo en `px`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar cómo `line-height` fijo en `px` heredado aplasta títulos grandes hijos.
   - **Enunciado**: Sobre `<section class="nota"><h2 id="sub" style="font-size: 30px;">Título grande</h2><p id="p-nota" style="font-size: 16px;">Detalle</p></section>`, `.nota` declara `line-height: 20px;`, dejando al `<h2>` de `30px` con líneas superpuestas. Cámbialo a un factor sin unidad `1.5` para que `<h2>` escale a `45px` y `<p>` a `24px`.
   - **initialCode**:
```css
.nota {
  line-height: 20px;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#sub').lineHeight === '45px'
getComputedStyle('#p-nota').lineHeight === '24px'
```
   - **Validación**: `mustContain`: `["line-height: 1.5"]` | `mustNotContain`: `["20px"]` | `hiddenValidation`: verifica el escalado proporcional independiente en ambos hijos.
   - **hint**: Reemplaza `20px` por `1.5` sin unidad.

4. **`css-u3-l2-ex4` — Ritmo vertical completo entre encabezado, kicker y párrafo**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar tipografía monoespaciada, balanceo de titular y longitud cómoda en un bloque editorial.
   - **Enunciado**: Sobre `<header class="editorial"><span id="cat" class="kicker">Módulo 3</span><h2 id="tit" class="encabezado">Escalas tipográficas</h2><p id="desc" class="bajada" style="font-size: 16px;">Contenido descriptivo.</p></header>`, aplica a `.kicker` fuente `monospace`, `font-size: 12px`, `letter-spacing: 0.08em` y `text-transform: uppercase`; a `.encabezado` `font-weight: 700`, `line-height: 1.2` y `text-wrap: balance`; y a `.bajada` `line-height: 1.6` y `text-wrap: pretty`.
   - **initialCode**:
```css
.kicker {
  /* monospace, 12px, letter-spacing y uppercase */
}

.encabezado {
  /* peso 700, line-height 1.2, balance */
}

.bajada {
  /* line-height 1.6 y text-wrap pretty */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#cat').fontSize === '12px'
getComputedStyle('#cat').textTransform === 'uppercase'
getComputedStyle('#tit').textWrap === 'balance'
parseFloat(getComputedStyle('#desc').lineHeight) === 25.6
getComputedStyle('#desc').textWrap === 'pretty'
```
   - **Validación**: `mustContain`: `["monospace", "text-wrap: balance", "text-wrap: pretty"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba todas las propiedades tipográficas y su herencia en los tres nodos.
   - **hint**: Incluye `font-family: "JetBrains Mono", monospace;` en `.kicker`.

---

#### Lección U3-L03: Propiedades personalizadas (`--tokens` en `:root`, `var(--token, respaldo)` y alcance en cascada)

- **Código**: `U3-L03`
- **Título**: Propiedades personalizadas (`--tokens` en `:root`, `var(--token, respaldo)` y alcance en cascada)
- **xpReward**: 180
- **Duración estimada**: 15 min
- **Prerequisito**: `U3-L02`

##### Objetivo pedagógico
Definir *design tokens* globales en `:root`, consumirlos con `var(--nombre, respaldo)`, sobrescribir su alcance localmente en componentes específicos sin duplicar reglas CSS y comprender que las propiedades personalizadas participan activamente en la cascada y herencia.

##### Contexto práctico
En un sistema de diseño real no repites `#2563eb` o `16px` en cincuenta archivos: centralizas `--color-primario` y `--espacio-base` en `:root`, y permites que una tarjeta destacada o variante `.peligro` redefina solo el token local `--acento` para actualizar todo su árbol hijo.

##### Teoría detallada
Las **propiedades personalizadas** (variables CSS) comienzan obligatoriamente con doble guion `--` (son sensibles a mayúsculas y minúsculas, `--Color` ≠ `--color`). Se declaran dentro de cualquier selector —habitualmente `:root` para alcance global equivalente a `<html>`— y se leen mediante la función **`var(--nombre, valor-de-respaldo)`**.

Sus reglas esenciales en el motor de estilos son:
1. **Heredan por defecto**: si defines `--acento: #2563eb;` en `.tarjeta`, cualquier hijo interno puede leer `var(--acento)`.
2. **Alcance local en cascada**: puedes redefinir `--acento: #dc2626;` dentro de `.tarjeta.error` sin reescribir las reglas `border-color: var(--acento)` ni `color: var(--acento)` de los hijos.
3. **Respaldo seguro**: `var(--radio, 8px)` usa `8px` si `--radio` no está definido o es inválido en ese ámbito.
4. **Composición con `calc()`**: las variables almacenan fragmentos de valor que puedes combinar en tiempo real, por ejemplo `padding: calc(var(--unidad) * 2);`.

##### Comparación / Errores comunes (`comparison`)
- **Usar variables CSS en nombres de propiedad o selectores**: `var(--lado): 10px;` o `@media (min-width: var(--bp))` **no es válido** en CSS estándar; `var()` solo sirve en valores de propiedades.
- **Definir `--token: initial;` esperando activar el respaldo**: si la variable se declara vacía o inválida tras resolverse, pierde el tipo esperado; para usar el respaldo en `var(--x, 12px)`, `--x` debe estar indefinida en esa rama.
- **Olvidar el doble guion `--`**: escribir `root { color-primario: red; }` es ignorado como propiedad desconocida.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Declaración en `:root`**: `--superficie: #ffffff` y `--acento: #2563eb` quedan disponibles en todo el documento.
2. **Lectura con `var()` y respaldo**: `.btn` lee `var(--acento, #0f172a)`; si existe en `:root`, toma `#2563eb`, si falta toma `#0f172a`.
3. **Sobrescritura local**: `.zona-alerta { --acento: #b91c1c; }` cambia el token solo dentro de ese subárbol DOM.
4. **Reacción automática**: los botones e iconos internos siguen usando `background: var(--acento)` pero pintan rojo dentro de `.zona-alerta` y azul fuera de ella.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u3-l3-example-1`) — Tokens globales en `:root` y valor de respaldo**
HTML de laboratorio: `<button id="b1" class="btn-token">Acción</button>`
```css
:root {
  --color-primario: rgb(37, 99, 235);
  --espacio-base: 8px;
}

.btn-token {
  background-color: var(--color-primario);
  padding: calc(var(--espacio-base) * 2);
  border-radius: var(--radio-no-definido, 6px);
}
```
`expectedOutput`:
```text
getComputedStyle('#b1').backgroundColor === 'rgb(37, 99, 235)'
getComputedStyle('#b1').paddingTop === '16px'
getComputedStyle('#b1').borderTopLeftRadius === '6px'
```

**Ejemplo 2 (`css-u3-l3-example-2`) — Alcance local en cascada sobre un componente**
HTML de laboratorio: `<div class="caja"><span id="s1" class="insignia">OK</span></div><div class="caja urgente"><span id="s2" class="insignia">Error</span></div>`
```css
.caja {
  --color-acento: rgb(22, 163, 74);
}

.caja.urgente {
  --color-acento: rgb(220, 38, 38);
}

.insignia {
  color: var(--color-acento);
}
```
`expectedOutput`:
```text
getComputedStyle('#s1').color === 'rgb(22, 163, 74)'
getComputedStyle('#s2').color === 'rgb(220, 38, 38)'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u3-l3-ex1` — Declarar tokens en `:root` y aplicarlos a una tarjeta**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Definir variables en `:root` y leerlas con `var()`.
   - **Enunciado**: Sobre `<section id="panel" class="card">Contenido</section>`, declara en `:root` `--fondo-card: rgb(248, 250, 252);` y `--borde-card: rgb(203, 213, 225);`, y aplícalos en `.card` mediante `background-color` y `border: 2px solid var(--borde-card)`.
   - **initialCode**:
```css
:root {
  /* Declara --fondo-card y --borde-card */
}

.card {
  /* Usa las variables con var() */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#panel').backgroundColor === 'rgb(248, 250, 252)'
getComputedStyle('#panel').borderTopColor === 'rgb(203, 213, 225)'
getComputedStyle('#panel').borderTopWidth === '2px'
```
   - **Validación**: `mustContain`: `[":root", "--fondo-card", "--borde-card", "var("]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba los tokens en `:root` y la resolución en `#panel`.
   - **hint**: `border: 2px solid var(--borde-card);`.

2. **`css-u3-l3-ex2` — Aplicar valor de respaldo en `var()` ante token ausente**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Usar el segundo argumento de `var(--token, respaldo)` y operar con `calc()`.
   - **Enunciado**: Sobre `<div id="bloque" class="modulo">Módulo</div>`, `:root` solo define `--unidad: 10px;`. Estiliza `.modulo` usando `padding: calc(var(--unidad) * 2)` (`20px`) y `color: var(--texto-opcional, rgb(30, 41, 59))` sin definir `--texto-opcional` en `:root`.
   - **initialCode**:
```css
:root {
  --unidad: 10px;
}

.modulo {
  /* Usa calc() con --unidad y respaldo para --texto-opcional */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#bloque').paddingTop === '20px'
getComputedStyle('#bloque').color === 'rgb(30, 41, 59)'
```
   - **Validación**: `mustContain`: `["calc(", "var(--unidad)", "var(--texto-opcional,"]` | `mustNotContain`: `["--texto-opcional:"]` | `hiddenValidation`: verifica cálculo y activación del respaldo.
   - **hint**: `color: var(--texto-opcional, rgb(30, 41, 59));`.

3. **`css-u3-l3-ex3` — Reparar variable mal referenciada y sensible a mayúsculas**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir errores frecuentes en nombres de tokens (mayúsculas/minúsculas y falta de `--` dentro de `var()`).
   - **Enunciado**: Sobre `<button id="btn" class="cta">Enviar</button>`, el código inicial falla porque `:root` define `--colorBtn` en camelCase pero `.cta` busca `var(colorbtn)`. Corrige ambos para usar `--color-btn: rgb(124, 58, 237)` y aplicarlo correctamente.
   - **initialCode**:
```css
:root {
  --colorBtn: #7c3aed;
}

.cta {
  background-color: var(colorbtn);
  color: #ffffff;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#btn').backgroundColor === 'rgb(124, 58, 237)'
getComputedStyle('#btn').color === 'rgb(255, 255, 255)'
```
   - **Validación**: `mustContain`: `["--color-btn", "var(--color-btn)"]` | `mustNotContain`: `["var(colorbtn)"]` | `hiddenValidation`: verifica la resolución exacta del fondo morado.
   - **hint**: Asegúrate de que tanto la declaración como `var(...)` usen exactamente `--color-btn`.

4. **`css-u3-l3-ex4` — Tematización por subárbol redefiniendo un único token**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Aprovechar la cascada de propiedades personalizadas para tematizar variantes de un mismo componente sin duplicar selectores hijos.
   - **Enunciado**: Sobre `<div class="panel"><button id="b-info" class="pill">Info</button></div><div class="panel peligro"><button id="b-err" class="pill">Borrar</button></div>`, define `--tono: rgb(2, 132, 199)` en `.panel`, sobrescribe `--tono: rgb(220, 38, 38)` en `.panel.peligro`, y escribe una sola regla `.pill` que use `background-color: var(--tono)` y `color: rgb(255, 255, 255)`.
   - **initialCode**:
```css
.panel {
  /* Token base --tono */
}

.panel.peligro {
  /* Redefinición local de --tono */
}

.pill {
  /* Única regla de estilo para ambos botones */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#b-info').backgroundColor === 'rgb(2, 132, 199)'
getComputedStyle('#b-err').backgroundColor === 'rgb(220, 38, 38)'
getComputedStyle('#b-err').color === 'rgb(255, 255, 255)'
```
   - **Validación**: `mustContain`: `["--tono:", "var(--tono)"]` | `mustNotContain`: `["#b-info", "#b-err", ".peligro .pill"]` | `hiddenValidation`: verifica que `.pill` no se duplique y reaccione al ámbito local de `--tono`.
   - **hint**: `.pill` solo necesita `background-color: var(--tono); color: rgb(255, 255, 255);`.

---

#### Lección U3-L04: Temas claro y oscuro sincronizados (`color-scheme`, `@media (prefers-color-scheme)`, función `light-dark()`)

- **Código**: `U3-L04`
- **Título**: Temas claro y oscuro sincronizados (`color-scheme`, `@media (prefers-color-scheme)`, función `light-dark()`)
- **xpReward**: 180
- **Duración estimada**: 16 min
- **Prerequisito**: `U3-L03`

##### Objetivo pedagógico
Sincronizar los controles nativos del navegador (`scrollbars`, `<input>`, `<select>`) mediante `color-scheme`, adaptar tokens semánticos con `@media (prefers-color-scheme: dark)` o clases/atributos explícitos (`[data-theme="dark"]`) y simplificar pares claro/oscuro con la función CSS moderna `light-dark()`.

##### Contexto práctico
Un modo oscuro mal implementado deja barras de desplazamiento blancas brillantes o controles nativos ilegibles junto a un fondo oscuro, o exige duplicar cientos de líneas CSS. Combinar tokens semánticos, `color-scheme` y `light-dark()` mantiene la interfaz coherente y fácil de alternar manualmente o según el sistema operativo.

##### Teoría detallada
Un sistema de temas claro/oscuro robusto se construye en tres capas:
1. **Propiedad `color-scheme`**: declarar `:root { color-scheme: light dark; }` informa al navegador que la página soporta ambos esquemas, adaptando automáticamente barras de desplazamiento, checkboxes, fondos de formulario y el color de lienzo por defecto. Para forzar un tema específico en un bloque (o en todo `:root` al pulsar un interruptor) se asigna `color-scheme: dark;` o `color-scheme: light;`.
2. **Tokens semánticos + `@media (prefers-color-scheme: dark)`**: en lugar de nombrar variables `--blanco` o `--negro`, se nombran por intención (`--superficie`, `--texto`, `--borde`). Dentro de `@media (prefers-color-scheme: dark) { :root { --superficie: #0f172a; --texto: #f8fafc; } }` se reasignan automáticamente cuando el sistema operativo está en modo oscuro.
3. **Función moderna `light-dark(valorClaro, valorOscuro)`**: disponible una vez declarado `color-scheme: light dark;` (o `light` / `dark`), permite declarar ambos valores en una sola línea:
   `--superficie: light-dark(#ffffff, #0f172a);`
   El navegador resuelve dinámicamente el primer valor si `color-scheme` efectivo es claro, o el segundo si es oscuro.

##### Comparación / Errores comunes (`comparison`)
- **Usar `light-dark()` sin declarar `color-scheme`**: si el elemento o `:root` no tiene `color-scheme: light dark` (o `dark`/`light`), `light-dark()` siempre devuelve el valor claro y nunca cambia.
- **Invertir colores puros (`#ffffff` ↔ `#000000`) sin ajustar elevación ni contraste**: el negro puro `#000` con texto `#fff` genera halo visual; en modo oscuro suele preferirse gris pizarra profundo (`#0b1120` / `#0f172a`) y texto ligeramente suavizado (`#f1f5f9`).
- **Olvidar que el selector manual debe vencer o convivir con la media query**: si un usuario fuerza `[data-theme="light"]`, esa regla debe fijar `color-scheme: light;` y los tokens correspondientes para respetar su elección manual.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Declaración `color-scheme: light dark`**: habilita que controles nativos y `light-dark()` respondan al modo activo.
2. **Evaluación en modo claro**: `light-dark(#f8fafc, #0f172a)` selecciona el argumento 1 (`#f8fafc`) y el texto toma `#0f172a`.
3. **Cambio a `color-scheme: dark`**: sin tocar ninguna regla de componente, la misma línea `light-dark(...)` resuelve el argumento 2 (`#0f172a`) y el texto pasa a `#f8fafc`.
4. **Anulación puntual por contenedor**: `.vista-previa[data-theme="dark"] { color-scheme: dark; }` renderiza una tarjeta oscura dentro de una página clara.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u3-l4-example-1`) — Pares semánticos con `light-dark()` y `color-scheme`**
HTML de laboratorio: `<section id="claro" class="zona" data-theme="light">Claro</section><section id="oscuro" class="zona" data-theme="dark">Oscuro</section>`
```css
.zona {
  color-scheme: light dark;
  --fondo: light-dark(rgb(248, 250, 252), rgb(15, 23, 42));
  --tinta: light-dark(rgb(15, 23, 42), rgb(248, 250, 252));
  background-color: var(--fondo);
  color: var(--tinta);
}

.zona[data-theme="light"] {
  color-scheme: light;
}

.zona[data-theme="dark"] {
  color-scheme: dark;
}
```
`expectedOutput`:
```text
getComputedStyle('#claro').backgroundColor === 'rgb(248, 250, 252)'
getComputedStyle('#claro').color === 'rgb(15, 23, 42)'
getComputedStyle('#oscuro').backgroundColor === 'rgb(15, 23, 42)'
getComputedStyle('#oscuro').color === 'rgb(248, 250, 252)'
```

**Ejemplo 2 (`css-u3-l4-example-2`) — Media query `@media (prefers-color-scheme: dark)` con tokens**
HTML de laboratorio: `<main id="app" class="pantalla">Contenido</main>`
```css
:root {
  color-scheme: light dark;
  --ui-bg: rgb(255, 255, 255);
  --ui-fg: rgb(30, 41, 59);
}

@media (prefers-color-scheme: dark) {
  :root {
    --ui-bg: rgb(17, 24, 39);
    --ui-fg: rgb(243, 244, 246);
  }
}

.pantalla {
  background-color: var(--ui-bg);
  color: var(--ui-fg);
}
```
`expectedOutput`:
```text
mediaRuleExists('(prefers-color-scheme: dark)') === true
getComputedStyle('#app').backgroundColor === (prefersDark ? 'rgb(17, 24, 39)' : 'rgb(255, 255, 255)')
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u3-l4-ex1` — Activar `color-scheme` dual en la raíz**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Declarar `color-scheme: light dark` en `:root`.
   - **Enunciado**: Sobre `<html id="raiz"><input id="campo" type="text"></html>`, configura `:root` para indicar soporte dual de esquema claro y oscuro (`color-scheme: light dark;`).
   - **initialCode**:
```css
:root {
  /* Declara soporte claro y oscuro */
}
```
   - **expectedOutput**:
```text
getComputedStyle(document.documentElement).colorScheme === 'light dark'
```
   - **Validación**: `mustContain`: `[":root", "color-scheme: light dark"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica la propiedad computada `colorScheme` en el elemento raíz.
   - **hint**: Escribe `color-scheme: light dark;` dentro de `:root`.

2. **`css-u3-l4-ex2` — Estilizar tarjeta adaptable con `light-dark()`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Emplear `light-dark()` para resolver fondo y color de texto en una sola regla de componente.
   - **Enunciado**: Sobre `<div id="card-l" class="card" style="color-scheme: light;">A</div><div id="card-d" class="card" style="color-scheme: dark;">B</div>`, estiliza `.card` usando `light-dark()` para que `background-color` sea `rgb(255, 255, 255)` en claro y `rgb(15, 23, 42)` en oscuro, y `color` sea `rgb(15, 23, 42)` en claro y `rgb(241, 245, 249)` en oscuro.
   - **initialCode**:
```css
.card {
  /* background-color y color usando light-dark() */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#card-l').backgroundColor === 'rgb(255, 255, 255)'
getComputedStyle('#card-l').color === 'rgb(15, 23, 42)'
getComputedStyle('#card-d').backgroundColor === 'rgb(15, 23, 42)'
getComputedStyle('#card-d').color === 'rgb(241, 245, 249)'
```
   - **Validación**: `mustContain`: `["light-dark("]` | `mustNotContain`: `["#card-l", "#card-d"]` | `hiddenValidation`: verifica ambas instancias en claro y oscuro desde la misma regla `.card`.
   - **hint**: `background-color: light-dark(rgb(255, 255, 255), rgb(15, 23, 42));`.

3. **`css-u3-l4-ex3` — Corregir `light-dark()` bloqueado por falta de `color-scheme`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Detectar por qué `light-dark()` no cambia a oscuro en un contenedor con `[data-modo="oscuro"]`.
   - **Enunciado**: Sobre `<section id="preview" class="vista" data-modo="oscuro">Vista previa</section>`, la regla `.vista[data-modo="oscuro"]` olvidó establecer `color-scheme: dark;` y `light-dark()` sigue mostrando blanco. Corrígela para que resuelva a fondo `rgb(30, 41, 59)` y texto `rgb(248, 250, 252)`.
   - **initialCode**:
```css
.vista {
  color-scheme: light;
  background-color: light-dark(rgb(255, 255, 255), rgb(30, 41, 59));
  color: light-dark(rgb(15, 23, 42), rgb(248, 250, 252));
}

.vista[data-modo="oscuro"] {
  /* Falta activar el esquema oscuro aquí */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#preview').colorScheme === 'dark'
getComputedStyle('#preview').backgroundColor === 'rgb(30, 41, 59)'
getComputedStyle('#preview').color === 'rgb(248, 250, 252)'
```
   - **Validación**: `mustContain`: `["color-scheme: dark"]` | `mustNotContain`: `["background-color: rgb(30"]` | `hiddenValidation`: comprueba que `.vista[data-modo="oscuro"]` solo cambie `color-scheme`.
   - **hint**: Añade `color-scheme: dark;` dentro de `.vista[data-modo="oscuro"]`.

4. **`css-u3-l4-ex4` — Sistema dual sincronizado con tokens, `@media (prefers-color-scheme: dark)` y selector manual**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `:root`, `@media (prefers-color-scheme: dark)` y anulación manual `[data-theme="dark"]` usando tokens semánticos.
   - **Enunciado**: Sobre `<div id="tema-auto" class="superficie">Auto</div><div id="tema-forzado" class="superficie" data-theme="dark">Oscuro</div>`, declara en `:root` `color-scheme: light dark; --bg: rgb(255, 255, 255); --fg: rgb(15, 23, 42); --borde: rgb(203, 213, 225);`. Añade `@media (prefers-color-scheme: dark)` redefiniendo esos tokens en `:root` (`rgb(15, 23, 42)`, `rgb(248, 250, 252)`, `rgb(51, 65, 85)`), añade `[data-theme="dark"]` con `color-scheme: dark` y los mismos valores oscuros, y estiliza `.superficie` consumiendo los tres tokens.
   - **initialCode**:
```css
:root {
  /* color-scheme y tokens claros */
}

@media (prefers-color-scheme: dark) {
  /* Redefinición automática en :root */
}

[data-theme="dark"] {
  /* Redefinición manual y color-scheme: dark */
}

.superficie {
  /* background-color, color y border usando var() */
}
```
   - **expectedOutput**:
```text
mediaRuleExists('(prefers-color-scheme: dark)') === true
getComputedStyle('#tema-forzado').backgroundColor === 'rgb(15, 23, 42)'
getComputedStyle('#tema-forzado').color === 'rgb(248, 250, 252)'
getComputedStyle('#tema-forzado').borderTopColor === 'rgb(51, 65, 85)'
```
   - **Validación**: `mustContain`: `["color-scheme: light dark", "@media (prefers-color-scheme: dark)", "[data-theme=\"dark\"]", "var(--bg)", "var(--fg)", "var(--borde)"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica regla `@media`, tema forzado y consumo exclusivo vía tokens en `.superficie`.
   - **hint**: Usa `border: 1px solid var(--borde);` dentro de `.superficie`.

---

#### Examen de la Unidad 3: Color, tipografía y temas visuales

- **Código**: `EXAM-U3`
- **Título**: Examen de la Unidad 3: Color, tipografía y temas visuales
- **passingScore**: 70
- **xpReward**: 250
- **Prerequisito**: `U3-L04`

##### Parte 1 — Teoría (6 preguntas únicas)

1. **`css-u3-q1`** *(Tema: Canal alfa vs `opacity`)*
   - **Enunciado**: ¿Cuál es la diferencia práctica entre `background-color: rgb(15 23 42 / 0.4);` y `opacity: 0.4;` en una tarjeta con texto?
   - **Opciones**:
     - `A`: `opacity: 0.4` vuelve semitransparente tanto el fondo como el texto y los hijos; el canal alfa afecta únicamente al fondo.
     - `B`: Son exactamente equivalentes en el navegador.
     - `C`: `rgb(... / 0.4)` atenúa también el texto del elemento.
     - `D`: `opacity` solo funciona en bordes.
   - **Respuesta correcta**: `A`
   - **Explicación**: `opacity` crea un grupo de composición semitransparente para toda la caja y sus descendientes, mientras el canal alfa aplica solo a la propiedad de color donde aparece.

2. **`css-u3-q2`** *(Tema: `oklch()`)*
   - **Enunciado**: ¿Qué ventaja principal ofrece `oklch()` frente a `hsl()` al construir paletas de interfaz?
   - **Opciones**:
     - `A`: Funciona sin comas ni paréntesis.
     - `B`: Solo admite tonos grises.
     - `C`: Mantiene uniforme la luminosidad percibida al cambiar el matiz, evitando que un amarillo parezca mucho más brillante que un azul con el mismo porcentaje.
     - `D`: Aumenta automáticamente el tamaño de fuente.
   - **Respuesta correcta**: `C`
   - **Explicación**: `oklch()` está diseñado en un espacio perceptual uniforme donde el primer componente (`L`) corresponde al brillo real percibido por el ojo humano.

3. **`css-u3-q3`** *(Tema: `line-height` sin unidad)*
   - **Enunciado**: ¿Por qué conviene declarar `line-height: 1.5;` (sin unidad) en `body` en lugar de `line-height: 24px;`?
   - **Opciones**:
     - `A`: Porque `line-height` en `px` es inválido en CSS3.
     - `B`: Porque los elementos hijos heredan el factor `1.5` y lo multiplican por su propio `font-size`, evitando que encabezados grandes queden aplastados en `24px`.
     - `C`: Porque reduce a la mitad el ancho del documento.
     - `D`: Porque activa `text-wrap: balance`.
   - **Respuesta correcta**: `B`
   - **Explicación**: Con valores con unidad fija (`24px`) o relativa (`1.5em`), se hereda el valor ya calculado en píxeles; sin unidad se hereda la proporción.

4. **`css-u3-q4`** *(Tema: Propiedades personalizadas)*
   - **Enunciado**: Si `--color-borde` no está definida en el elemento ni en sus ancestros, ¿qué produce `border-color: var(--color-borde, #94a3b8);`?
   - **Opciones**:
     - `A`: Ignora toda la regla por variable faltante.
     - `B`: Pinta el borde de negro puro.
     - `C`: Lanza un error de sintaxis CSS.
     - `D`: Aplica el valor de respaldo `#94a3b8`.
   - **Respuesta correcta**: `D`
   - **Explicación**: El segundo parámetro de `var(--nombre, respaldo)` actúa como valor alternativo cuando la propiedad personalizada no está definida.

5. **`css-u3-q5`** *(Tema: Requisito de `light-dark()`)*
   - **Enunciado**: ¿Qué propiedad debe estar configurada para que la función `light-dark(#fff, #111)` alterne entre ambos colores?
   - **Opciones**:
     - `A`: `text-wrap`
     - `B`: `color-scheme` (por ejemplo `light dark`, `light` o `dark`)
     - `C`: `font-weight`
     - `D`: `box-sizing`
   - **Respuesta correcta**: `B`
   - **Explicación**: `light-dark()` consulta el esquema de color efectivo resuelto por `color-scheme` en el elemento o heredado desde `:root`.

6. **`css-u3-q6`** *(Tema: `text-wrap: balance`)*
   - **Enunciado**: ¿Para qué tipo de contenido está pensado `text-wrap: balance`?
   - **Opciones**:
     - `A`: Tablas financieras de 500 filas.
     - `B`: Código fuente en `<pre>`.
     - `C`: Titulares y textos breves (habitualmente hasta ~6 líneas) para equilibrar la longitud de cada renglón y evitar palabras huérfanas.
     - `D`: Listas horizontales de imágenes.
   - **Respuesta correcta**: `C`
   - **Explicación**: `text-wrap: balance` calcula particiones armónicas en títulos cortos sin penalizar el rendimiento de bloques extensos.

##### Parte 2 — Práctica (3 retos integradores)

1. **`css-u3-p1` — Tokens de lectura tipográfica y contraste en `:root`**
   - **Enunciado**: Sobre `<article id="post" class="articulo"><h1 id="tit" style="font-size: 32px;">Guía</h1><p id="cuerpo" style="font-size: 16px;">Texto</p></article>`, declara en `:root` `--bg-doc: rgb(255 255 255);` y `--fg-doc: rgb(15 23 42);`, aplícalos a `.articulo` junto con `line-height: 1.6`, y da a `h1` `line-height: 1.2`, `font-weight: 700` y `text-wrap: balance`.
   - **initialCode**:
```css
:root {
  /* Tokens --bg-doc y --fg-doc */
}

.articulo {
  /* Usa los tokens y line-height 1.6 */
}

.articulo h1 {
  /* line-height 1.2, peso 700 y balance */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#post').backgroundColor === 'rgb(255, 255, 255)'
getComputedStyle('#post').color === 'rgb(15, 23, 42)'
parseFloat(getComputedStyle('#cuerpo').lineHeight) === 25.6
parseFloat(getComputedStyle('#tit').lineHeight) === 38.4
getComputedStyle('#tit').textWrap === 'balance'
```
   - **Validación**: `mustContain`: `[":root", "var(--bg-doc)", "var(--fg-doc)", "text-wrap: balance"]` | `mustNotContain`: `["25.6px", "38.4px"]` | `hiddenValidation`: verifica contraste, tokens y cálculo proporcional de `line-height`.
   - **hint**: `32 × 1.2 = 38.4` y `16 × 1.6 = 25.6`.

2. **`css-u3-p2` — Botón translúcido con `oklch()` y canal alfa**
   - **Enunciado**: Sobre `<div class="barra"><button id="b-alerta" class="aviso-btn">Revisar</button></div>`, estiliza `.aviso-btn` con `background-color: rgb(239 68 68 / 0.15)`, `color: oklch(40% 0.16 25)` y `border: 1px solid oklch(55% 0.18 25)`, manteniendo `opacity: 1`.
   - **initialCode**:
```css
.aviso-btn {
  /* Canal alfa en rgb y colores oklch */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#b-alerta').backgroundColor === 'rgba(239, 68, 68, 0.15)'
getComputedStyle('#b-alerta').opacity === '1'
cssRuleValue('.aviso-btn', 'color').includes('oklch') === true
```
   - **Validación**: `mustContain`: `["rgb(239 68 68 / 0.15)", "oklch("]` | `mustNotContain`: `["opacity:"]` | `hiddenValidation`: comprueba el fondo translúcido moderno y la presencia de `oklch`.
   - **hint**: Usa espacios y `/` dentro de `rgb(...)`.

3. **`css-u3-p3` — Tarjeta dual con `light-dark()` y tokens locales**
   - **Enunciado**: Sobre `<section id="caja-c" class="panel" data-mode="light">Claro</section><section id="caja-o" class="panel" data-mode="dark">Oscuro</section>`, configura `.panel` con `color-scheme: light dark`, `--panel-bg: light-dark(rgb(241, 245, 249), rgb(30, 41, 59))`, `--panel-fg: light-dark(rgb(15, 23, 42), rgb(248, 250, 252))` y aplícalos a `background-color` y `color`. Añade reglas para `[data-mode="light"]` (`color-scheme: light`) y `[data-mode="dark"]` (`color-scheme: dark`).
   - **initialCode**:
```css
/* Configura .panel con light-dark() y los atributos data-mode */
```
   - **expectedOutput**:
```text
getComputedStyle('#caja-c').backgroundColor === 'rgb(241, 245, 249)'
getComputedStyle('#caja-c').color === 'rgb(15, 23, 42)'
getComputedStyle('#caja-o').backgroundColor === 'rgb(30, 41, 59)'
getComputedStyle('#caja-o').color === 'rgb(248, 250, 252)'
```
   - **Validación**: `mustContain`: `["light-dark(", "color-scheme: light", "color-scheme: dark"]` | `mustNotContain`: `["#caja-c", "#caja-o"]` | `hiddenValidation`: verifica que ambos modos resuelvan desde los mismos tokens `light-dark()`.
   - **hint**: Cambia únicamente `color-scheme` en `[data-mode="light"]` y `[data-mode="dark"]`.

---

### Unidad 4: Maquetación unidimensional con Flexbox (`flexbox-moderno`)

#### Lección U4-L01: Contenedor flex, ejes principal/cruzado y alineación (`display: flex`, `flex-direction`, `justify-content`, `align-items`, `gap`)

- **Código**: `U4-L01`
- **Título**: Contenedor flex, ejes principal/cruzado y alineación (`display: flex`, `flex-direction`, `justify-content`, `align-items`, `gap`)
- **xpReward**: 180
- **Duración estimada**: 15 min
- **Prerequisito**: `U3-L04` (+ Examen U3)

##### Objetivo pedagógico
Activar un contexto de formato flex (`display: flex`), distinguir el eje principal (*main axis*) del eje cruzado (*cross axis*) al cambiar `flex-direction` entre `row` y `column`, y alinear elementos hijos con `justify-content`, `align-items` y `gap`.

##### Contexto práctico
Alinear un icono junto a un texto, repartir enlaces a los extremos de una cabecera o centrar perfectamente un cuadro en pantalla solía requerir tablas o cálculos manuales frágiles. Con Flexbox controlas distribución y espaciado en una sola dimensión con pocas líneas.

##### Teoría detallada
Al declarar `display: flex` en un elemento padre (**contenedor flex**), sus hijos directos se convierten en **ítems flex** y pasan a disponerse a lo largo de dos ejes perpendiculares:
- **Eje principal (`main axis`)**: definido por `flex-direction`:
  - `row` (por defecto): horizontal de izquierda a derecha (según dirección de escritura).
  - `column`: vertical de arriba hacia abajo.
  - `row-reverse` / `column-reverse`: invierten el sentido del eje principal.
- **Eje cruzado (`cross axis`)**: siempre perpendicular al eje principal (vertical cuando es `row`, horizontal cuando es `column`).

Las propiedades de alineación actúan **sobre cada eje, no sobre "horizontal/vertical" fijos**:
- **`justify-content`**: alinea y distribuye espacio libre en el **eje principal** (`flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`).
- **`align-items`**: alinea los ítems en el **eje cruzado** (`stretch` por defecto, `flex-start`, `center`, `flex-end`, `baseline`).
- **`gap` (`row-gap` / `column-gap`)**: introduce separación uniforme **entre** ítems adyacentes sin agregar espacio sobrante en los bordes exteriores.

##### Comparación / Errores comunes (`comparison`)
- **Suponer que `justify-content: center` siempre centra horizontalmente**: si cambias a `flex-direction: column`, `justify-content` pasa a centrar **verticalmente** y `align-items` pasa a controlar el eje horizontal.
- **Aplicar `justify-content` sobre los hijos en lugar del padre**: `display: flex`, `justify-content`, `align-items` y `gap` van siempre en el **contenedor padre**.
- **Usar `margin-right` en cada ítem en lugar de `gap`**: deja un margen sobrante en el último elemento; `gap` solo separa entre hermanos.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Contexto `row`**: el eje principal corre horizontalmente (`→`) y el eje cruzado verticalmente (`↓`); tres ítems se colocan en fila.
2. **Distribución `justify-content: space-between`**: empuja el primer ítem al inicio, el último al final y reparte el hueco entre ellos.
3. **Alineación `align-items: center`**: desliza verticalmente los ítems de distintas alturas hasta alinear sus centros sobre la línea media.
4. **Giro a `flex-direction: column`**: el eje principal rota `90°` hacia abajo (`↓`), por lo que ahora `justify-content` distribuye en vertical y `align-items` en horizontal.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u4-l1-example-1`) — Cabecera con extremos separados y centrado vertical**
HTML de laboratorio: `<header id="hdr" class="barra"><span id="logo">Nexus</span><button id="login">Entrar</button></header>`
```css
.barra {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
  gap: 16px;
}
```
`expectedOutput`:
```text
getComputedStyle('#hdr').display === 'flex'
getComputedStyle('#hdr').justifyContent === 'space-between'
getComputedStyle('#hdr').alignItems === 'center'
getBoundingClientRect('#logo').left < getBoundingClientRect('#login').left
```

**Ejemplo 2 (`css-u4-l1-example-2`) — Centrado perfecto en columna**
HTML de laboratorio: `<div id="centro" class="caja-centro"><p id="msg">Listo</p></div>`
```css
.caja-centro {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 300px;
  height: 200px;
  gap: 12px;
}
```
`expectedOutput`:
```text
getComputedStyle('#centro').flexDirection === 'column'
getComputedStyle('#centro').justifyContent === 'center'
getComputedStyle('#centro').alignItems === 'center'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u4-l1-ex1` — Fila horizontal con separación uniforme `gap`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Activar `display: flex` y separar ítems mediante `gap`.
   - **Enunciado**: Sobre `<div id="fila" class="acciones"><button id="b1">A</button><button id="b2">B</button></div>`, configura `.acciones` como contenedor flex en fila (`row`) con `gap: 16px`.
   - **initialCode**:
```css
.acciones {
  /* display y gap */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#fila').display === 'flex'
getComputedStyle('#fila').flexDirection === 'row'
getComputedStyle('#fila').gap === '16px'
Math.round(getBoundingClientRect('#b2').left - getBoundingClientRect('#b1').right) === 16
```
   - **Validación**: `mustContain`: `["display: flex", "gap: 16px"]` | `mustNotContain`: `["margin-right", "margin-left"]` | `hiddenValidation`: verifica la separación exacta de `16px` generada por `gap`.
   - **hint**: Declara `display: flex;` y `gap: 16px;` en `.acciones`.

2. **`css-u4-l1-ex2` — Distribución `space-between` y alineación `center`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `justify-content` y `align-items` en una barra de herramientas.
   - **Enunciado**: Sobre `<div id="toolbar" class="barra" style="width: 400px; height: 60px;"><span id="tit">Panel</span><button id="btn">Nuevo</button></div>`, convierte `.barra` en flex horizontal con `justify-content: space-between` y `align-items: center`.
   - **initialCode**:
```css
.barra {
  /* flex, justify-content y align-items */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#toolbar').display === 'flex'
getComputedStyle('#toolbar').justifyContent === 'space-between'
getComputedStyle('#toolbar').alignItems === 'center'
getBoundingClientRect('#btn').right === getBoundingClientRect('#toolbar').right
```
   - **Validación**: `mustContain`: `["display: flex", "justify-content: space-between", "align-items: center"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba el pegado a ambos extremos y centrado vertical.
   - **hint**: Añade `display: flex; justify-content: space-between; align-items: center;`.

3. **`css-u4-l1-ex3` — Corregir ejes intercambiados en contenedor en columna**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Entender la rotación de ejes cuando `flex-direction: column` está activo.
   - **Enunciado**: Sobre `<div id="stack" class="pila" style="width: 300px; height: 220px;"><div id="item1" style="width: 100px; height: 40px;">1</div><div id="item2" style="width: 100px; height: 40px;">2</div></div>`, el código quiere alinear los elementos **al final vertical (abajo)** y **centrados horizontalmente**, pero aplicó `align-items: flex-end` y `justify-content: center` pensando en `row`. Corrige ambos valores manteniendo `flex-direction: column`.
   - **initialCode**:
```css
.pila {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-end;
  gap: 8px;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#stack').flexDirection === 'column'
getComputedStyle('#stack').justifyContent === 'flex-end'
getComputedStyle('#stack').alignItems === 'center'
```
   - **Validación**: `mustContain`: `["flex-direction: column", "justify-content: flex-end", "align-items: center"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica la alineación en eje principal vertical y cruzado horizontal.
   - **hint**: En `column`, `justify-content` controla arriba/abajo (`flex-end`) y `align-items` controla izquierda/derecha (`center`).

4. **`css-u4-l1-ex4` — Tarjeta de perfil con avatar alineado y lista vertical**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Anidar un contenedor flex horizontal con un contenedor flex vertical interno.
   - **Enunciado**: Sobre `<article id="perfil" class="card-perfil"><div id="avatar" style="width: 48px; height: 48px;">A</div><div id="info" class="datos"><strong id="nom">Sara</strong><span id="rol">Dev</span></div></article>`, configura `.card-perfil` como flex horizontal con `align-items: center` y `gap: 16px`, y `.datos` como flex en `column` con `gap: 4px`.
   - **initialCode**:
```css
.card-perfil {
  /* Flex horizontal centrado verticalmente con gap 16px */
}

.datos {
  /* Flex vertical con gap 4px */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#perfil').display === 'flex'
getComputedStyle('#perfil').alignItems === 'center'
getComputedStyle('#perfil').gap === '16px'
getComputedStyle('#info').display === 'flex'
getComputedStyle('#info').flexDirection === 'column'
getComputedStyle('#info').gap === '4px'
```
   - **Validación**: `mustContain`: `["display: flex", "flex-direction: column", "16px", "4px"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica ambos contextos flex anidados y su separación por `gap`.
   - **hint**: `.card-perfil` usa `row` por defecto; solo `.datos` necesita `flex-direction: column;`.

---

#### Lección U4-L02: Control de elementos hijos y envoltura (`flex-wrap`, `flex-grow`, `flex-shrink`, `flex-basis`, `align-self`, `order`)

- **Código**: `U4-L02`
- **Título**: Control de elementos hijos y envoltura (`flex-wrap`, `flex-grow`, `flex-shrink`, `flex-basis`, `align-self`, `order`)
- **xpReward**: 180
- **Duración estimada**: 16 min
- **Prerequisito**: `U4-L01`

##### Objetivo pedagógico
Evitar desbordamientos habilitando múltiples líneas flex con `flex-wrap: wrap`, controlar cómo crecen, se encogen o parten de un tamaño base los ítems mediante `flex` (`flex-grow`, `flex-shrink`, `flex-basis`), y ajustar alineación individual con `align-self` u orden visual con `order` sin romper la accesibilidad.

##### Contexto práctico
En un diseño real de tablero o grupo de etiquetas, necesitas que las etiquetas salten a la línea siguiente cuando no caben, que la columna principal absorba todo el espacio sobrante mientras la barra lateral conserva `240px` fijos, o que un botón destaque alineado abajo.

##### Teoría detallada
Por defecto, un contenedor flex intenta meter todos los ítems en **una sola línea** (`flex-wrap: nowrap`), encogiéndolos si hace falta. Para permitir saltos de línea limpios se declara **`flex-wrap: wrap`**.

Dentro de los **ítems hijos**, el crecimiento y encogimiento se controlan con tres propiedades (resumidas en el shorthand **`flex: <grow> <shrink> <basis>`**):
- **`flex-grow`**: proporción en que un ítem absorbe espacio libre sobrante (`0` por defecto, `1` para expandirse).
- **`flex-shrink`**: proporción en que se encoge si falta espacio (`1` por defecto; usar `0` impide que un icono o botón se aplaste).
- **`flex-basis`**: tamaño inicial ideal antes de repartir espacio libre (`auto` por defecto, o p. ej. `200px`). El atajo `flex: 1` equivale a `flex: 1 1 0%`.

Además, cada hijo puede anular localmente la alineación cruzada del padre mediante **`align-self`** (`flex-start`, `center`, `flex-end`, `stretch`) y alterar su orden visual mediante **`order`** (por defecto `0`; valores negativos lo mueven antes y positivos después). Nota de accesibilidad: `order` solo cambia el orden visual, **no el orden de tabulación del teclado**, por lo que debe usarse con cautela.

##### Comparación / Errores comunes (`comparison`)
- **Olvidar `flex-shrink: 0` en iconos o botones junto a textos largos**: el texto empuja al botón y lo encoge por debajo de su ancho esperado.
- **Usar `order` para reordenar formularios o navegación clave**: desincroniza la navegación por `Tab` respecto a lo que se ve en pantalla.
- **Aplicar `justify-self` dentro de Flexbox**: Flexbox **ignora `justify-self`**; en el eje principal de Flexbox se usa `margin-left: auto` para empujar un ítem al extremo opuesto.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Envoltura `flex-wrap: wrap`**: al superar el ancho del contenedor, el cuarto bloque salta ordenadamente a la segunda fila manteniendo `gap`.
2. **Reparto `flex-grow`**: dos ítems con `flex-grow: 1` y `flex-grow: 2` dividen `300px` de espacio sobrante en `100px` y `200px` respectivamente.
3. **Protección `flex-shrink: 0`**: una barra lateral de `200px` con `flex-shrink: 0` mantiene su anchura intacta mientras el contenido vecino se comprime.
4. **Excepción `align-self: flex-end`**: dentro de una fila alineada arriba, únicamente el último hijo desciende al borde inferior.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u4-l2-example-1`) — Columna fija con `flex-shrink: 0` y panel flexible `flex: 1`**
HTML de laboratorio: `<div id="layout" class="split" style="width: 500px;"><aside id="nav">Nav</aside><main id="main">Contenido</main></div>`
```css
.split {
  display: flex;
  gap: 20px;
}

#nav {
  flex: 0 0 180px;
}

#main {
  flex: 1;
}
```
`expectedOutput`:
```text
getBoundingClientRect('#nav').width === 180
getBoundingClientRect('#main').width === 300
```

**Ejemplo 2 (`css-u4-l2-example-2`) — Nube de etiquetas con `flex-wrap: wrap` y `align-self`**
HTML de laboratorio: `<div id="nube" class="tags" style="width: 240px; height: 140px;"><span class="tag" style="width: 100px;">HTML</span><span class="tag" style="width: 100px;">CSS</span><span id="t3" class="tag destacada" style="width: 100px;">Grid</span></div>`
```css
.tags {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 10px;
}

.destacada {
  align-self: flex-end;
}
```
`expectedOutput`:
```text
getComputedStyle('#nube').flexWrap === 'wrap'
getComputedStyle('#t3').alignSelf === 'flex-end'
getBoundingClientRect('#t3').top > getBoundingClientRect('.tag').top
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u4-l2-ex1` — Activar salto de línea con `flex-wrap: wrap`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Permitir múltiples filas flex sin comprimir hijos.
   - **Enunciado**: Sobre `<div id="grid-tags" class="chips" style="width: 250px;"><span id="c1" style="flex: 0 0 120px;">Uno</span><span id="c2" style="flex: 0 0 120px;">Dos</span><span id="c3" style="flex: 0 0 120px;">Tres</span></div>`, configura `.chips` como contenedor flex con `flex-wrap: wrap` y `gap: 10px` para que `#c3` pase a la segunda línea.
   - **initialCode**:
```css
.chips {
  display: flex;
  /* Habilita wrap y gap */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#grid-tags').flexWrap === 'wrap'
getBoundingClientRect('#c3').top > getBoundingClientRect('#c1').top
```
   - **Validación**: `mustContain`: `["flex-wrap: wrap", "gap: 10px"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `#c3` baje a la segunda fila.
   - **hint**: Añade `flex-wrap: wrap;` y `gap: 10px;`.

2. **`css-u4-l2-ex2` — Reparto proporcional con `flex-grow` y ancho base fijo**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `flex: 0 0 <px>` con `flex-grow: 1` y `flex-grow: 2`.
   - **Enunciado**: Sobre `<div class="fila" style="width: 420px;"><div id="fijo">Fijo</div><div id="a">A</div><div id="b">B</div></div>`, configura `.fila` con `display: flex` y `gap: 10px`, asigna a `#fijo` `flex: 0 0 100px`, a `#a` `flex: 1 1 0%` y a `#b` `flex: 2 1 0%`.
   - **initialCode**:
```css
.fila {
  /* display flex y gap 10px */
}

#fijo { /* 100px fijos */ }
#a { /* factor 1 */ }
#b { /* factor 2 */ }
```
   - **expectedOutput**:
```text
getBoundingClientRect('#fijo').width === 100
getBoundingClientRect('#a').width === 100
getBoundingClientRect('#b').width === 200
```
   - **Validación**: `mustContain`: `["flex: 0 0 100px", "flex: 1", "flex: 2"]` | `mustNotContain`: `["width: 100px", "width: 200px"]` | `hiddenValidation`: comprueba el reparto `100 / 100 / 200` tras descontar `gap: 10px × 2 = 20px`.
   - **hint**: `420 - 20 (gaps) - 100 (fijo) = 300px`, que se reparten `1/3` (`100px`) y `2/3` (`200px`).

3. **`css-u4-l2-ex3` — Impedir que un icono se aplaste con `flex-shrink: 0`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar aplastamiento en ítems flex y proteger su tamaño con `flex-shrink: 0`.
   - **Enunciado**: Sobre `<div class="aviso" style="display: flex; width: 240px;"><div id="icono" class="badge-ico" style="width: 48px; height: 48px;">!</div><p style="flex: 1;">Mensaje largo que empuja al contenedor vecino en espacios reducidos</p></div>`, `#icono` se encoge por debajo de `48px` debido al texto. Fija `flex-shrink: 0;` y `align-self: center;` en `.badge-ico`.
   - **initialCode**:
```css
.badge-ico {
  width: 48px;
  height: 48px;
  /* Evita encogimiento y centra verticalmente este ítem */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#icono').flexShrink === '0'
getComputedStyle('#icono').alignSelf === 'center'
getBoundingClientRect('#icono').width === 48
```
   - **Validación**: `mustContain`: `["flex-shrink: 0", "align-self: center"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que el ancho permanezca intacto en `48px`.
   - **hint**: Declara `flex-shrink: 0;` y `align-self: center;`.

4. **`css-u4-l2-ex4` — Alineación individual y reordenamiento visual controlado**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Coordinar `align-self`, `order` y `margin-left: auto` dentro de una barra flex.
   - **Enunciado**: Sobre `<div id="panel" class="barra-item" style="width: 400px; height: 100px;"><span id="s1">Primero</span><span id="s2" class="al-final">Destacado</span><span id="s3" class="arriba">Último</span></div>`, haz `.barra-item` flex con `align-items: center` y `gap: 12px`; mueve `.al-final` visualmente al principio con `order: -1`; y posiciona `.arriba` en el borde superior con `align-self: flex-start` y empujado a la derecha con `margin-left: auto`.
   - **initialCode**:
```css
.barra-item {
  /* flex, align-items center, gap 12px */
}

.al-final {
  /* order -1 */
}

.arriba {
  /* align-self flex-start y margin-left auto */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#s2').order === '-1'
getComputedStyle('#s3').alignSelf === 'flex-start'
getBoundingClientRect('#s2').left < getBoundingClientRect('#s1').left
getBoundingClientRect('#s3').right === getBoundingClientRect('#panel').right
```
   - **Validación**: `mustContain`: `["order: -1", "align-self: flex-start", "margin-left: auto"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica orden visual (`#s2` antes que `#s1`) y alineación superior derecha de `#s3`.
   - **hint**: En Flexbox, `margin-left: auto` consume todo el espacio libre a la izquierda del ítem.

---

#### Lección U4-L03: Patrones reales con Flexbox (barras de navegación responsivas, tarjetas con pie fijo abajo y grupos de botones)

- **Código**: `U4-L03`
- **Título**: Patrones reales con Flexbox (barras de navegación responsivas, tarjetas con pie fijo abajo y grupos de botones)
- **xpReward**: 200
- **Duración estimada**: 16 min
- **Prerequisito**: `U4-L02`

##### Objetivo pedagógico
Combinar las propiedades de Flexbox en tres patrones de interfaz frecuentes en producción: barras de navegación responsivas que envuelven sin romperse, tarjetas de igual altura con el pie alineado abajo mediante `margin-top: auto`, y grupos de botones equilibrados con ancho mínimo y `gap`.

##### Contexto práctico
En el trabajo diario no implementas propiedades aisladas, sino componentes reales: una cabecera que no se desborda en móvil, una fila de tarjetas de precios cuyo botón "Elegir" siempre queda alineado abajo sin importar cuántas líneas tenga la descripción, o una barra de acciones consistente.

##### Teoría detallada
Tres patrones probados con Flexbox puro cubren la mayoría de necesidades unidimensionales:
1. **Barra de navegación adaptable**:
   `display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 24px;`
   Permite que la marca quede a la izquierda y el menú a la derecha en escritorio, y que el menú salte limpiamente debajo cuando falta espacio sin necesitar media queries obligatorias.
2. **Tarjeta con pie anclado abajo (*sticky card footer*)**:
   Convirtiendo cada tarjeta en **`display: flex; flex-direction: column;`** y aplicando **`margin-top: auto;`** en su pie o botón final (o `flex: 1` en el cuerpo central), el pie siempre baja hasta el borde inferior de la tarjeta sin importar cuánto texto contengan las tarjetas vecinas.
3. **Grupos de botones y acciones equitativas**:
   Usar `display: flex; flex-wrap: wrap; gap: 12px;` con botones de `flex: 1 1 140px;` hace que compartan el ancho en pantallas amplias y pasen a una columna en pantallas estrechas.

##### Comparación / Errores comunes (`comparison`)
- **Usar `position: absolute; bottom: 0;` para fijar el pie de una tarjeta**: saca el botón del flujo y termina tapando el texto cuando la descripción crece; `flex-direction: column` + `margin-top: auto` conserva el flujo seguro.
- **Usar `height: 100%` en hijos dentro de tarjetas desiguales sin `flex-direction: column`**: el padre debe ser flex para que `margin-top: auto` absorba el espacio vertical disponible.
- **Aplicar `justify-content: space-between` en barras con 3 elementos esperando centrar el del medio**: si izquierda y derecha tienen distintos anchos, el centro queda desplazado; para centrar un ítem exactamente, o ambos lados miden lo mismo (`flex: 1`) o se usa CSS Grid.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Navegación envolvente**: en `640px` marca y enlaces comparten fila; al estrechar a `320px`, `flex-wrap: wrap` baja los enlaces manteniendo alineación limpia.
2. **Tarjetas de distinta altura de texto**: el padre externo estira ambas tarjetas por defecto (`align-items: stretch`).
3. **Empuje vertical `margin-top: auto`**: dentro de la tarjeta corta en columna, el margen automático superior absorbe todo el hueco entre descripción y botón.
4. **Resultado alineado**: los botones de cierre de todas las tarjetas quedan exactamente a la misma coordenada `bottom`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u4-l3-example-1`) — Tarjetas con pie anclado al fondo mediante `margin-top: auto`**
HTML de laboratorio: `<div class="fila-cards" style="display: flex; gap: 16px;"><article class="card" style="width: 180px;"><h3>A</h3><p>Corto</p><footer id="f1" class="card-pie">Ir</footer></article><article class="card" style="width: 180px;"><h3>B</h3><p>Texto mucho más largo que ocupa varias líneas extra</p><footer id="f2" class="card-pie">Ir</footer></article></div>`
```css
.card {
  display: flex;
  flex-direction: column;
  padding: 16px;
  border: 1px solid rgb(203, 213, 225);
}

.card-pie {
  margin-top: auto;
  padding-top: 12px;
}
```
`expectedOutput`:
```text
Math.round(getBoundingClientRect('#f1').bottom) === Math.round(getBoundingClientRect('#f2').bottom)
getComputedStyle('#f1').marginTop !== '0px'
```

**Ejemplo 2 (`css-u4-l3-example-2`) — Barra de navegación envolvente con grupo de enlaces**
HTML de laboratorio: `<nav id="navbar" class="nav" style="width: 480px;"><a class="marca">CodeNexus</a><div id="links" class="enlaces"><a href="#">Cursos</a><a href="#">Guías</a><a href="#">Perfil</a></div></nav>`
```css
.nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px 24px;
}

.enlaces {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
```
`expectedOutput`:
```text
getComputedStyle('#navbar').display === 'flex'
getComputedStyle('#navbar').flexWrap === 'wrap'
getComputedStyle('#links').display === 'flex'
getComputedStyle('#links').gap === '16px'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u4-l3-ex1` — Grupo de botones equitativos y envolventes**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Construir un grupo de botones fluido con `flex-wrap` y `flex: 1 1 120px`.
   - **Enunciado**: Sobre `<div id="grupo" class="btn-grupo" style="width: 300px;"><button id="g1" class="btn">Guardar</button><button id="g2" class="btn">Cancelar</button></div>`, haz `.btn-grupo` flex con `flex-wrap: wrap` y `gap: 12px`, y da a `.btn` `flex: 1 1 120px;`.
   - **initialCode**:
```css
.btn-grupo {
  /* display, flex-wrap y gap */
}

.btn {
  /* flex shorthand */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#grupo').display === 'flex'
getComputedStyle('#grupo').flexWrap === 'wrap'
getBoundingClientRect('#g1').width === getBoundingClientRect('#g2').width
```
   - **Validación**: `mustContain`: `["flex-wrap: wrap", "gap: 12px", "flex: 1 1 120px"]` | `mustNotContain`: `["50%"]` | `hiddenValidation`: verifica igualdad dinámica de ancho entre `#g1` y `#g2`.
   - **hint**: Usa `display: flex; flex-wrap: wrap; gap: 12px;` en `.btn-grupo` y `flex: 1 1 120px;` en `.btn`.

2. **`css-u4-l3-ex2` — Tarjeta con botón inferior anclado por flujo flex**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aplicar el patrón `flex-direction: column` + `margin-top: auto`.
   - **Enunciado**: Sobre `<article id="tarjeta" class="plan" style="height: 240px;"><h3>Pro</h3><p>Acceso completo</p><button id="elegir" class="cta">Elegir</button></article>`, configura `.plan` como contenedor flex en columna (`padding: 16px; box-sizing: border-box;`) y fija `.cta` en la parte inferior mediante `margin-top: auto`.
   - **initialCode**:
```css
.plan {
  /* flex en columna, padding 16px y border-box */
}

.cta {
  /* Empujar al borde inferior */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#tarjeta').display === 'flex'
getComputedStyle('#tarjeta').flexDirection === 'column'
Math.round(getBoundingClientRect('#elegir').bottom) === Math.round(getBoundingClientRect('#tarjeta').bottom - 16)
```
   - **Validación**: `mustContain`: `["flex-direction: column", "margin-top: auto"]` | `mustNotContain`: `["position: absolute"]` | `hiddenValidation`: comprueba el anclaje inferior real dentro del relleno `16px`.
   - **hint**: Aplica `margin-top: auto;` a `.cta`.

3. **`css-u4-l3-ex3` — Reparar barra de navegación que desborda y pega enlaces**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un patrón de cabecera sin envoltura ni `gap` en sus enlaces.
   - **Enunciado**: Sobre `<header id="cab" class="top-nav" style="width: 260px;"><span class="brand">MiSitio</span><nav id="menu" class="menu-links"><a id="l1" style="width: 90px; flex-shrink: 0;">Inicio</a><a id="l2" style="width: 90px; flex-shrink: 0;">Docs</a><a id="l3" style="width: 90px; flex-shrink: 0;">Ayuda</a></nav></header>`, la barra desborda los `260px` porque ni `.top-nav` ni `.menu-links` tienen `flex-wrap: wrap` ni `gap`. Corrige ambas agregando `flex-wrap: wrap` y `gap: 8px` en las dos reglas.
   - **initialCode**:
```css
.top-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.menu-links {
  display: flex;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#cab').flexWrap === 'wrap'
getComputedStyle('#menu').flexWrap === 'wrap'
getComputedStyle('#menu').gap === '8px'
getBoundingClientRect('#l3').top > getBoundingClientRect('#l1').top
```
   - **Validación**: `mustContain`: `["flex-wrap: wrap", "gap: 8px"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `#l3` salte a la siguiente línea sin desbordar los `260px`.
   - **hint**: Añade `flex-wrap: wrap;` y `gap: 8px;` tanto en `.top-nav` como en `.menu-links`.

4. **`css-u4-l3-ex4` — Comparador de dos tarjetas hermanas con pie alineado y grupo de acciones**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar fila de tarjetas estiradas, pie fijo abajo en cada tarjeta y fila de botones interna.
   - **Enunciado**: Sobre `<div id="comparador" class="comparador" style="width: 440px;"><article class="ficha"><h4>Básico</h4><p>Corto</p><div id="pie1" class="acciones"><button>Ver</button><button>Ir</button></div></article><article class="ficha"><h4>Avanzado</h4><p>Texto descriptivo extendido para probar diferencia de altura</p><div id="pie2" class="acciones"><button>Ver</button><button>Ir</button></div></article></div>`, haz `.comparador` flex con `gap: 16px`, cada `.ficha` `flex: 1`, `display: flex`, `flex-direction: column` y `padding: 12px`; y `.acciones` `display: flex`, `gap: 8px` y `margin-top: auto`.
   - **initialCode**:
```css
.comparador { /* flex y gap 16px */ }
.ficha { /* flex 1, columna, padding 12px */ }
.acciones { /* flex, gap 8px y margin-top auto */ }
```
   - **expectedOutput**:
```text
getComputedStyle('#comparador').display === 'flex'
Math.round(getBoundingClientRect('#pie1').bottom) === Math.round(getBoundingClientRect('#pie2').bottom)
getComputedStyle('#pie1').display === 'flex'
getComputedStyle('#pie1').gap === '8px'
```
   - **Validación**: `mustContain`: `["flex: 1", "flex-direction: column", "margin-top: auto", "gap: 8px"]` | `mustNotContain`: `["#pie1", "#pie2"]` | `hiddenValidation`: verifica igual altura de tarjetas y alineación inferior idéntica en `#pie1` y `#pie2`.
   - **hint**: Las tarjetas hermanas de `.comparador` se estiran por defecto (`align-items: stretch`), por lo que `margin-top: auto` en `.acciones` alinea ambos pies.

---

#### Examen de la Unidad 4: Maquetación unidimensional con Flexbox

- **Código**: `EXAM-U4`
- **Título**: Examen de la Unidad 4: Maquetación unidimensional con Flexbox
- **passingScore**: 70
- **xpReward**: 250
- **Prerequisito**: `U4-L03`

##### Parte 1 — Teoría (5 preguntas únicas)

1. **`css-u4-q1`** *(Tema: Ejes al usar `flex-direction: column`)*
   - **Enunciado**: En un contenedor con `display: flex; flex-direction: column;`, ¿qué propiedad centra los ítems **horizontalmente**?
   - **Opciones**:
     - `A`: `justify-content: center`
     - `B`: `align-items: center`
     - `C`: `flex-wrap: center`
     - `D`: `justify-self: center`
   - **Respuesta correcta**: `B`
   - **Explicación**: Cuando `flex-direction` es `column`, el eje principal es vertical (`justify-content`) y el eje cruzado pasa a ser horizontal (`align-items`).

2. **`css-u4-q2`** *(Tema: Protección de tamaño con `flex-shrink`)*
   - **Enunciado**: ¿Qué valor evita que un avatar o icono dentro de una fila flex se aplaste cuando un texto vecino es demasiado largo?
   - **Opciones**:
     - `A`: `flex-shrink: 0`
     - `B`: `flex-grow: 1`
     - `C`: `flex-wrap: nowrap`
     - `D`: `order: 0`
   - **Respuesta correcta**: `A`
   - **Explicación**: Por defecto `flex-shrink` vale `1`; fijarlo en `0` prohíbe al navegador reducir el tamaño del ítem por debajo de su base o ancho definido.

3. **`css-u4-q3`** *(Tema: Empujar ítems en Flexbox)*
   - **Enunciado**: Dentro de una barra flex horizontal (`flex-direction: row`), ¿cómo empujas únicamente el último botón hacia el borde derecho dejando los demás a la izquierda?
   - **Opciones**:
     - `A`: `justify-self: end` en el botón
     - `B`: `align-self: flex-end` en el botón
     - `C`: `margin-left: auto` en el botón
     - `D`: `flex-basis: 100%` en el botón
   - **Respuesta correcta**: `C`
   - **Explicación**: En Flexbox no existe `justify-self`; aplicar `margin-left: auto` hace que el margen absorba todo el espacio sobrante previo en el eje principal.

4. **`css-u4-q4`** *(Tema: Accesibilidad y `order`)*
   - **Enunciado**: ¿Qué precaución debes tener al usar la propiedad `order` en Flexbox?
   - **Opciones**:
     - `A`: Solo admite números positivos.
     - `B`: Altera únicamente el orden visual en pantalla pero no modifica el orden del DOM ni la navegación con tecla `Tab`.
     - `C`: Elimina `gap` entre los ítems.
     - `D`: Convierte el contenedor en Grid.
   - **Respuesta correcta**: `B`
   - **Explicación**: Reordenar visualmente controles interactivos con `order` puede desorientar a usuarios de teclado y lectores de pantalla porque el foco sigue el orden del HTML.

5. **`css-u4-q5`** *(Tema: Patrón de pie fijo en tarjetas)*
   - **Enunciado**: Para que el botón final de varias tarjetas vecinas de distinta cantidad de texto quede alineado al fondo sin usar `position: absolute`, ¿qué combinación aplicas en cada tarjeta?
   - **Opciones**:
     - `A`: `display: inline-block` y `vertical-align: bottom`
     - `B`: `flex-wrap: wrap` y `order: 99`
     - `C`: `align-items: baseline` en la tarjeta
     - `D`: `display: flex; flex-direction: column;` en la tarjeta y `margin-top: auto;` en el pie
   - **Respuesta correcta**: `D`
   - **Explicación**: El contenedor padre estira todas las tarjetas al mismo alto y `margin-top: auto` en columna empuja cada pie hasta el borde inferior respetando el flujo.

##### Parte 2 — Práctica (2 retos integradores)

1. **`css-u4-p1` — Cabecera responsiva con logo fijo y enlace a la derecha**
   - **Enunciado**: Sobre `<header id="hdr" class="nav-wrap" style="width: 460px;"><div id="logo" style="width: 80px; height: 40px;">Logo</div><nav id="menu" class="menu"><a href="#">Inicio</a><a href="#">Guías</a></nav><button id="salir">Salir</button></header>`, haz `.nav-wrap` flex con `flex-wrap: wrap`, `align-items: center` y `gap: 16px`; protege `#logo` con `flex-shrink: 0`; haz `.menu` flex con `gap: 12px`; y empuja `#salir` al extremo derecho con `margin-left: auto`.
   - **initialCode**:
```css
/* Configura .nav-wrap, #logo, .menu y #salir */
```
   - **expectedOutput**:
```text
getComputedStyle('#hdr').display === 'flex'
getComputedStyle('#hdr').flexWrap === 'wrap'
getComputedStyle('#logo').flexShrink === '0'
getComputedStyle('#menu').display === 'flex'
getBoundingClientRect('#salir').right === getBoundingClientRect('#hdr').right
```
   - **Validación**: `mustContain`: `["display: flex", "flex-wrap: wrap", "flex-shrink: 0", "margin-left: auto"]` | `mustNotContain`: `["position: absolute"]` | `hiddenValidation`: verifica flujo flex, protección de `#logo` y empuje de `#salir`.
   - **hint**: Aplica `margin-left: auto;` únicamente a `#salir`.

2. **`css-u4-p2` — Fila de dos tarjetas equilibradas con botones fijos abajo**
   - **Enunciado**: Sobre `<section id="fila" class="cards" style="width: 420px;"><article id="c1" class="card"><h4>Plan A</h4><p>Breve</p><a id="btn1" class="pie">Activar</a></article><article id="c2" class="card"><h4>Plan B</h4><p>Descripción con múltiples líneas para diferenciar altura interna</p><a id="btn2" class="pie">Activar</a></article></section>`, define `.cards` como flex con `gap: 20px`; cada `.card` con `flex: 1`, `display: flex`, `flex-direction: column` y `padding: 16px`; y `.pie` con `margin-top: auto` y `align-self: flex-start`.
   - **initialCode**:
```css
/* Configura .cards, .card y .pie */
```
   - **expectedOutput**:
```text
getComputedStyle('#fila').display === 'flex'
getComputedStyle('#c1').flexDirection === 'column'
Math.round(getBoundingClientRect('#btn1').bottom) === Math.round(getBoundingClientRect('#btn2').bottom)
getComputedStyle('#btn1').alignSelf === 'flex-start'
```
   - **Validación**: `mustContain`: `["flex: 1", "flex-direction: column", "margin-top: auto", "align-self: flex-start"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica igualdad de ancho de tarjetas y alineación exacta de ambos enlaces `.pie`.
   - **hint**: `align-self: flex-start` evita que `<a>` se estire a todo lo ancho dentro de una columna flex.

---

### Unidad 5: Maquetación bidimensional con CSS Grid (`css-grid-y-layouts`)

#### Lección U5-L01: Retículas con `fr`, `repeat()` y `minmax()` (`display: grid`, `grid-template-columns`, `grid-template-rows`, `gap`)

- **Código**: `U5-L01`
- **Título**: Retículas con `fr`, `repeat()` y `minmax()` (`display: grid`, `grid-template-columns`, `grid-template-rows`, `gap`)
- **xpReward**: 200
- **Duración estimada**: 15 min
- **Prerequisito**: `U4-L03` (+ Examen U4)

##### Objetivo pedagógico
Definir estructuras bidimensionales explícitas de filas y columnas con `display: grid`, repartir el espacio disponible con la unidad fraccional `fr`, evitar repeticiones mediante `repeat()` y acotar pistas flexibles con `minmax()`.

##### Contexto práctico
Mientras Flexbox brilla alineando elementos en una fila o una columna a la vez, una interfaz de panel o galería exige alinear simultáneamente filas y columnas en dos dimensiones. CSS Grid permite definir toda la estructura desde el contenedor padre sin contenedores envolventes extra.

##### Teoría detallada
Al aplicar `display: grid` en un contenedor padre, sus hijos directos se colocan automáticamente en las celdas de la retícula definida por:
- **`grid-template-columns`**: especifica el ancho de cada columna (*track*). Ejemplo: `220px 1fr 2fr` crea una primera columna fija de `220px`, y divide el resto del espacio disponible en `1/3` y `2/3`.
- **`grid-template-rows`**: especifica la altura de las filas explícitas (las filas extra generadas automáticamente se controlan con `grid-auto-rows`).
- **La unidad `fr` (*fraction*)**: representa una fracción del **espacio libre disponible** después de descontar pistas fijas (`px`, `rem`) y `gap`. A diferencia de `%`, `repeat(3, 1fr)` con `gap: 20px` nunca desborda el `100%` del contenedor.
- **`repeat(cantidad, tamaño)`**: abrevia columnas repetidas, por ejemplo `repeat(4, 1fr)`.
- **`minmax(min, max)`**: fija un rango para una pista, por ejemplo `grid-template-columns: minmax(180px, 260px) 1fr;`, impidiendo que una barra lateral colapse por debajo de `180px` o crezca más allá de `260px`.
- **`gap` (`row-gap` / `column-gap`)**: separa filas y columnas de la retícula sin tocar márgenes de las celdas.

##### Comparación / Errores comunes (`comparison`)
- **Usar `33.33%` en lugar de `1fr` cuando hay `gap`**: `repeat(3, 33.33%)` más `gap: 16px` excede el `100%` del contenedor y provoca barra horizontal; `repeat(3, 1fr)` descuenta el `gap` automáticamente.
- **Esperar que `1fr` impida desbordamientos de contenido muy ancho**: por defecto `1fr` equivale a `minmax(auto, 1fr)`, por lo que una palabra o `<pre>` sin salto puede ensanchar la columna; usa `minmax(0, 1fr)` cuando necesites que la columna pueda encoger por completo.
- **Confundir `grid-template-rows` con `grid-auto-rows`**: `grid-template-rows: 100px` solo afecta a la primera fila explícita; si llegan 6 ítems en 2 columnas, las filas 2 y 3 usarán `auto` salvo que declares `grid-auto-rows: 100px`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Descuento de `gap` y pistas fijas**: en un contenedor de `600px` con `gap: 20px` y `160px 1fr 1fr`, el motor resta `160px` y `40px` (`2 × gap`), dejando `400px` libres.
2. **Reparto `fr`**: los `400px` restantes se dividen en `1fr` (`200px`) y `1fr` (`200px`).
3. **Abreviatura `repeat(3, 1fr)`**: genera tres pistas idénticas sin repetir tokens.
4. **Acotado `minmax(150px, 220px)`**: al encoger la pantalla, la columna baja hasta `150px` y se detiene; al ampliarla, crece hasta `220px`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u5-l1-example-1`) — Retícula mixta fija + fraccional sin desbordamiento**
HTML de laboratorio: `<div id="grid" class="layout" style="width: 500px;"><aside id="col1">Menú</aside><main id="col2">Principal</main><aside id="col3">Detalle</aside></div>`
```css
.layout {
  display: grid;
  grid-template-columns: 160px 1fr 2fr;
  gap: 20px;
}
```
`expectedOutput`:
```text
getComputedStyle('#grid').display === 'grid'
getBoundingClientRect('#col1').width === 160
getBoundingClientRect('#col2').width === 100
getBoundingClientRect('#col3').width === 200
```

**Ejemplo 2 (`css-u5-l1-example-2`) — Columnas con `repeat()`, `minmax()` y altura uniforme de filas**
HTML de laboratorio: `<section id="galeria" class="tablero" style="width: 640px;"><div>1</div><div>2</div><div>3</div><div>4</div></section>`
```css
.tablero {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 100px;
  gap: 20px 16px;
}
```
`expectedOutput`:
```text
getComputedStyle('#galeria').display === 'grid'
getComputedStyle('#galeria').rowGap === '20px'
getComputedStyle('#galeria').columnGap === '16px'
getBoundingClientRect('#galeria > div').height === 100
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u5-l1-ex1` — Crear retícula de tres columnas iguales con `repeat()`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Configurar `display: grid`, `repeat(3, 1fr)` y `gap`.
   - **Enunciado**: Sobre `<div id="rejilla" class="tres-cols" style="width: 340px;"><div id="a">1</div><div id="b">2</div><div id="c">3</div></div>`, define `.tres-cols` con `display: grid`, `grid-template-columns: repeat(3, 1fr)` y `gap: 20px`.
   - **initialCode**:
```css
.tres-cols {
  /* display, grid-template-columns y gap */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#rejilla').display === 'grid'
getBoundingClientRect('#a').width === 100
getBoundingClientRect('#b').width === 100
getBoundingClientRect('#c').width === 100
```
   - **Validación**: `mustContain`: `["display: grid", "repeat(3, 1fr)", "gap: 20px"]` | `mustNotContain`: `["100px"]` | `hiddenValidation`: `340 - 40 (2 gaps) = 300 / 3 = 100px` por columna.
   - **hint**: Usa `grid-template-columns: repeat(3, 1fr);` y `gap: 20px;`.

2. **`css-u5-l1-ex2` — Barra lateral acotada con `minmax()` y contenido principal `1fr`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar `minmax()` con `fr` y `grid-template-rows`.
   - **Enunciado**: Sobre `<div id="shell" class="app-grid" style="width: 620px;"><aside id="side">Nav</aside><main id="body">Contenido</main></div>`, configura `.app-grid` con `display: grid`, `grid-template-columns: minmax(180px, 220px) 1fr`, `grid-template-rows: 160px` y `gap: 20px`.
   - **initialCode**:
```css
.app-grid {
  /* Configura columnas con minmax(), fila de 160px y gap */
}
```
   - **expectedOutput**:
```text
getBoundingClientRect('#side').width === 220
getBoundingClientRect('#body').width === 380
getBoundingClientRect('#side').height === 160
```
   - **Validación**: `mustContain`: `["minmax(180px, 220px)", "1fr", "grid-template-rows: 160px"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica ancho máximo resuelto (`220px`), `380px` restante y altura `160px`.
   - **hint**: `grid-template-columns: minmax(180px, 220px) 1fr;`.

3. **`css-u5-l1-ex3` — Reparar desbordamiento horizontal por porcentajes más `gap`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Reemplazar pistas en `%` incompatibles con `gap` por unidades `fr` seguras con `minmax(0, 1fr)`.
   - **Enunciado**: Sobre `<div id="panel" class="cuadricula" style="width: 400px;"><div id="i1">Uno</div><div id="i2">Dos</div><div id="i3">Tres</div><div id="i4">Cuatro</div></div>`, el código usa `repeat(2, 50%)` con `gap: 24px`, haciendo que el contenido exceda los `400px` (`scrollWidth > 400`). Cambia las columnas a `repeat(2, minmax(0, 1fr))` y fija `grid-auto-rows: 90px`.
   - **initialCode**:
```css
.cuadricula {
  display: grid;
  grid-template-columns: repeat(2, 50%);
  gap: 24px;
}
```
   - **expectedOutput**:
```text
document.querySelector('#panel').scrollWidth <= 400
getBoundingClientRect('#i1').width === 188
getBoundingClientRect('#i3').height === 90
```
   - **Validación**: `mustContain`: `["minmax(0, 1fr)", "grid-auto-rows: 90px"]` | `mustNotContain`: `["50%"]` | `hiddenValidation`: verifica ausencia de desbordamiento y altura de segunda fila automática.
   - **hint**: Usa `grid-template-columns: repeat(2, minmax(0, 1fr));` y añade `grid-auto-rows: 90px;`.

4. **`css-u5-l1-ex4` — Tablero asimétrico de métricas con filas explícitas y separación dual**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Controlar pistas mixtas, alturas explícitas y `row-gap`/`column-gap` diferenciados.
   - **Enunciado**: Sobre `<section id="m" class="metricas" style="width: 520px;"><div id="m1">A</div><div id="m2">B</div><div id="m3">C</div><div id="m4">D</div></section>`, define `.metricas` con `display: grid`, `grid-template-columns: 120px 1fr 2fr`... ajusta a 2 columnas `1fr 2fr`, `grid-template-rows: 80px 120px`, `row-gap: 16px` y `column-gap: 20px`.
   - **initialCode**:
```css
.metricas {
  /* 2 columnas (1fr 2fr), 2 filas (80px 120px) y gaps diferenciados */
}
```
   - **expectedOutput**:
```text
getBoundingClientRect('#m1').width === 166 || Math.round(getBoundingClientRect('#m1').width) === 167
Math.round(getBoundingClientRect('#m2').width) === 333
getBoundingClientRect('#m1').height === 80
getBoundingClientRect('#m3').height === 120
getComputedStyle('#m').rowGap === '16px'
getComputedStyle('#m').columnGap === '20px'
```
   - **Validación**: `mustContain`: `["grid-template-columns: 1fr 2fr", "grid-template-rows: 80px 120px", "gap:"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba proporciones `1:2`, alturas de fila `80px`/`120px` y `gap: 16px 20px`.
   - **hint**: El shorthand es `gap: 16px 20px;` (primero filas, luego columnas) o bien `row-gap` y `column-gap`.

---

#### Lección U5-L02: Posicionamiento por líneas y áreas nombradas (`grid-column`, `grid-row`, `grid-template-areas`, `grid-area`)

- **Código**: `U5-L02`
- **Título**: Posicionamiento por líneas y áreas nombradas (`grid-column`, `grid-row`, `grid-template-areas`, `grid-area`)
- **xpReward**: 200
- **Duración estimada**: 16 min
- **Prerequisito**: `U5-L01`

##### Objetivo pedagógico
Expandir ítems a lo largo de múltiples columnas o filas mediante números de línea (`grid-column`, `grid-row`, palabra clave `span`) y diseñar maquetaciones legibles a simple vista mediante mapas textuales `grid-template-areas` y `grid-area`.

##### Contexto práctico
En una estructura clásica de aplicación (cabecera superior completa, barra lateral izquierda, contenido principal y pie inferior) o en un diseño editorial tipo *bento*, ciertos bloques ocupan dos columnas o dos filas. Grid permite describir ese mapa visual directamente en CSS sin alterar el orden semántico del HTML.

##### Teoría detallada
CSS Grid numera las líneas divisorias desde `1` en el borde inicial (o `-1` desde el borde final). Un ítem puede colocarse explícitamente usando:
- **`grid-column: 1 / 3;`** (o **`grid-column: span 2;`**): ocupa desde la línea `1` hasta la `3` (2 columnas de ancho). `1 / -1` abarca todas las columnas explícitas de extremo a extremo.
- **`grid-row: 1 / span 2;`**: comienza en la línea de fila `1` y abarca `2` filas hacia abajo.

Para estructuras de página completas, **`grid-template-areas`** ofrece un mapa ASCII sumamente claro:
```css
.pagina {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "cabecera cabecera"
    "barra    principal"
    "pie      pie";
}
```
Cada hijo se asigna al área correspondiente mediante **`grid-area: cabecera;`** (sin comillas). Usar un punto `.` dentro de `grid-template-areas` deja una celda vacía intencionalmente. Cada área nombrada debe formar siempre un **rectángulo continuo** (nunca en forma de "L").

##### Comparación / Errores comunes (`comparison`)
- **Poner comillas en `grid-area`**: `grid-area: "cabecera";` es inválido; en `grid-template-areas` las filas van entre comillas, pero en el hijo se escribe `grid-area: cabecera;` sin comillas.
- **Crear áreas en forma de "L" o no rectangulares**: el navegador descarta por completo la declaración `grid-template-areas` si una misma palabra aparece formando una L o dos bloques separados.
- **Confundir `grid-column: span 2` con `grid-column: 2`**: `grid-column: 2` coloca el ítem en la columna 2 (1 celda), mientras `span 2` hace que abarque **2 pistas**.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Numeración de líneas**: una retícula de 3 columnas muestra líneas verticales `1, 2, 3, 4` (y negativas `-4, -3, -2, -1`).
2. **Expansión `grid-column: 1 / -1`**: el encabezado se estira desde la línea `1` hasta la última línea `-1` sin importar cuántas columnas tenga la grilla.
3. **Mapa `grid-template-areas`**: cada cadena de texto dibuja visualmente las filas y celdas ocupadas por `"hdr hdr"`, `"nav main"` y `"ftr ftr"`.
4. **Celda vacía `.`**: colocar `.` reserva un hueco en blanco sin insertar `<div>` vacíos en el HTML.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u5-l2-example-1`) — Tarjeta destacada con `grid-column: span 2` y `grid-row: span 2`**
HTML de laboratorio: `<div id="bento" class="bento" style="width: 340px;"><div id="hero">Hero</div><div id="b2">2</div><div id="b3">3</div></div>`
```css
.bento {
  display: grid;
  grid-template-columns: repeat(3, 100px);
  grid-auto-rows: 80px;
  gap: 20px;
}

#hero {
  grid-column: span 2;
  grid-row: span 2;
}
```
`expectedOutput`:
```text
getBoundingClientRect('#hero').width === 220
getBoundingClientRect('#hero').height === 180
```

**Ejemplo 2 (`css-u5-l2-example-2`) — Estructura completa con `grid-template-areas`**
HTML de laboratorio: `<div id="app" class="shell" style="width: 600px;"><header id="h">H</header><aside id="s">S</aside><main id="m">M</main><footer id="f">F</footer></div>`
```css
.shell {
  display: grid;
  grid-template-columns: 180px 1fr;
  grid-template-rows: 60px 200px 50px;
  grid-template-areas:
    "hdr hdr"
    "nav main"
    "ftr ftr";
}

#h { grid-area: hdr; }
#s { grid-area: nav; }
#m { grid-area: main; }
#f { grid-area: ftr; }
```
`expectedOutput`:
```text
getBoundingClientRect('#h').width === 600
getBoundingClientRect('#s').width === 180
getBoundingClientRect('#m').width === 420
getBoundingClientRect('#f').width === 600
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u5-l2-ex1` — Expandir encabezado de extremo a extremo con `1 / -1`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Usar líneas negativa y positiva (`1 / -1`) en `grid-column`.
   - **Enunciado**: Sobre `<div class="tablero" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 320px;"><header id="cab" class="full">Título</header><div>1</div><div>2</div><div>3</div></div>`, haz que `.full` abarque todas las columnas desde la primera línea hasta la última con `grid-column: 1 / -1;`.
   - **initialCode**:
```css
.full {
  /* Abarca de la línea 1 a la -1 */
}
```
   - **expectedOutput**:
```text
getBoundingClientRect('#cab').width === 320
```
   - **Validación**: `mustContain`: `["grid-column: 1 / -1"]` | `mustNotContain`: `["width: 100%"]` | `hiddenValidation`: verifica que `#cab` ocupe los `320px` completos y empuje los tres ítems a la fila 2.
   - **hint**: Escribe `grid-column: 1 / -1;`.

2. **`css-u5-l2-ex2` — Maquetar página clásica mediante `grid-template-areas`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Definir áreas nombradas en el padre y enlazarlas con `grid-area`.
   - **Enunciado**: Sobre `<div class="pagina" style="width: 500px;"><header id="top" class="hdr">Top</header><aside id="lat" class="nav">Nav</aside><main id="cen" class="main">Main</main><footer id="bot" class="ftr">Pie</footer></div>`, configura `.pagina` con `display: grid`, `grid-template-columns: 150px 1fr`, `grid-template-rows: 50px 150px 40px` y `grid-template-areas` con `"hdr hdr"`, `"nav main"` y `"ftr ftr"`; asigna cada `grid-area` en `.hdr`, `.nav`, `.main` y `.ftr`.
   - **initialCode**:
```css
.pagina {
  /* grid, columnas, filas y areas */
}

/* Asigna grid-area a .hdr, .nav, .main y .ftr */
```
   - **expectedOutput**:
```text
getBoundingClientRect('#top').width === 500
getBoundingClientRect('#lat').width === 150
getBoundingClientRect('#cen').width === 350
getBoundingClientRect('#bot').width === 500
```
   - **Validación**: `mustContain`: `["grid-template-areas:", "grid-area:"]` | `mustNotContain`: `["\"hdr\";"]` | `hiddenValidation`: comprueba anchos y orden vertical de las 4 regiones.
   - **hint**: Recuerda que `grid-area` no lleva comillas en el nombre del área.

3. **`css-u5-l2-ex3` — Reparar mapa `grid-template-areas` inválido por comillas y forma en "L"**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar reglas descartadas por áreas no rectangulares o comillas erróneas en `grid-area`.
   - **Enunciado**: Sobre `<div id="wrap" class="layout-roto" style="width: 400px;"><header id="a">A</header><section id="b">B</section><footer id="c">C</footer></div>`, la definición actual forma una `"L"` con `"a"` y pone comillas en `grid-area: "a"`. Corrígela para tener 2 columnas `1fr 1fr`, fila 1 `"a a"`, fila 2 `"b c"` y `grid-area` sin comillas.
   - **initialCode**:
```css
.layout-roto {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 60px 80px;
  grid-template-areas:
    "a a"
    "a b";
}

#a { grid-area: "a"; }
#b { grid-area: b; }
#c { grid-area: c; }
```
   - **expectedOutput**:
```text
getBoundingClientRect('#a').width === 400
getBoundingClientRect('#b').width === 200
getBoundingClientRect('#c').width === 200
```
   - **Validación**: `mustContain`: `["\"a a\"", "\"b c\"", "grid-area: a"]` | `mustNotContain`: `["\"a\";", "\"a b\""]` | `hiddenValidation`: verifica que el área `a` sea rectangular (`400px`) y `b`/`c` compartan la segunda fila (`200px` cada uno).
   - **hint**: Cambia `"a b"` por `"b c"` y quita las comillas de `grid-area: a;`.

4. **`css-u5-l2-ex4` — Mosaico editorial combinando `span` en columnas y filas con hueco vacío `.`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar celdas vacías con `.` en `grid-template-areas` o posicionamiento explícito `grid-column` / `grid-row` en un mosaico asimétrico.
   - **Enunciado**: Sobre `<div class="mosaico" style="width: 340px;"><div id="p1" class="dest">Principal</div><div id="p2" class="lado">Lado</div><div id="p3" class="base">Base</div></div>`, configura `.mosaico` con `display: grid`, `grid-template-columns: repeat(3, 100px)`, `grid-auto-rows: 60px` y `gap: 20px`. Posiciona `.dest` ocupando 2 columnas y 2 filas (`grid-column: 1 / span 2; grid-row: 1 / span 2;`), `.lado` en columna `3` y filas `1 / span 2`, y `.base` en `grid-column: 2 / -1;` en fila `3` (dejando libre la primera celda de la fila 3).
   - **initialCode**:
```css
.mosaico { /* grid 3x100px, filas 60px, gap 20px */ }
.dest { /* col 1 span 2, row 1 span 2 */ }
.lado { /* col 3, row 1 span 2 */ }
.base { /* col 2 / -1, row 3 */ }
```
   - **expectedOutput**:
```text
getBoundingClientRect('#p1').width === 220
getBoundingClientRect('#p1').height === 140
getBoundingClientRect('#p2').width === 100
getBoundingClientRect('#p2').height === 140
getBoundingClientRect('#p3').width === 220
getBoundingClientRect('#p3').left > getBoundingClientRect('#p1').left
```
   - **Validación**: `mustContain`: `["grid-column:", "grid-row:", "span 2"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica medidas exactas incluyendo gaps (`100+20+100 = 220`, `60+20+60 = 140`) y el desplazamiento horizontal de `#p3` a columna 2.
   - **hint**: En `.base` declara `grid-column: 2 / -1; grid-row: 3;`.

---

#### Lección U5-L03: Grillas responsivas automáticas (`auto-fit` vs `auto-fill`, `minmax(240px, 1fr)`)

- **Código**: `U5-L03`
- **Título**: Grillas responsivas automáticas (`auto-fit` vs `auto-fill`, `minmax(240px, 1fr)`)
- **xpReward**: 220
- **Duración estimada**: 16 min
- **Prerequisito**: `U5-L02`

##### Objetivo pedagógico
Crear galerías y cuadrículas de tarjetas que ajustan automáticamente su número de columnas según el espacio disponible sin necesidad de múltiples `@media`, diferenciando el comportamiento de `auto-fit` frente a `auto-fill` y evitando desbordamientos en pantallas estrechas con `min(240px, 100%)`.

##### Contexto práctico
En catálogos de cursos o tarjetas de productos quieres que quepan 4 columnas en monitores amplios, 2 en tabletas y 1 en teléfonos sin escribir reglas por cada punto de quiebre. `repeat(auto-fit, minmax(...))` logra diseño intrínseco adaptable en una sola línea.

##### Teoría detallada
Al combinar `repeat()` con las palabras clave **`auto-fill`** o **`auto-fit`** y **`minmax(min, 1fr)`**, el navegador calcula cuántas columnas de al menos `min` píxeles caben en el contenedor y reparte el espacio restante con `1fr`:
```css
grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
```
La diferencia clave aparece cuando **hay menos ítems que columnas posibles** en una pantalla ancha (por ejemplo, 2 tarjetas en un espacio donde cabrían 4):
- **`auto-fill`**: conserva las pistas vacías de la fila como columnas reservadas; las 2 tarjetas ocupan solo la mitad izquierda y dejan hueco vacío a la derecha.
- **`auto-fit`**: **colapsa a `0` las pistas vacías**, permitiendo que las 2 tarjetas existentes se expandan (`1fr`) hasta llenar todo el ancho disponible de la fila.

Además, envolver el mínimo con **`min(240px, 100%)`** garantiza que en un móvil de `200px` o `320px` (o contenedor angosto) el mínimo nunca supere al `100%` del contenedor, previniendo scroll horizontal indeseado.

##### Comparación / Errores comunes (`comparison`)
- **Escribir `minmax(280px, 1fr)` sin `min(280px, 100%)` en contenedores estrechos**: si el contenedor mide `240px`, la pista mínima de `280px` desborda `40px` hacia afuera.
- **Confundir `auto-fit` con `auto-fill` cuando hay pocos ítems**: si esperas tarjetas de ancho máximo fijo aunque solo haya 1 ó 2 elementos, `auto-fit` las estirará al `100%` mientras `auto-fill` mantendrá el tamaño de pista de grilla.
- **Usar `auto-fit` con pistas fijas sin `1fr`**: `repeat(auto-fit, 200px)` no estira las columnas; el crecimiento requiere `minmax(..., 1fr)`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Cálculo de columnas con `minmax(200px, 1fr)`**: en un ancho de `660px` (`gap: 20px`) caben exactamente 3 pistas de `200px` (`200+20+200+20+200 = 640px`).
2. **Contracción a 2 columnas**: al reducir a `460px`, solo caben 2 pistas, que crecen a `220px` cada una.
3. **`auto-fill` con solo 2 tarjetas en `900px`**: crea 4 pistas, coloca tarjetas en las 2 primeras y deja 2 pistas vacías al final.
4. **`auto-fit` con solo 2 tarjetas en `900px`**: colapsa las pistas 3 y 4 a `0px` y expande las 2 tarjetas a ~`440px` cada una.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u5-l3-example-1`) — Galería fluida con `auto-fit` expandiendo ítems disponibles**
HTML de laboratorio: `<div id="fit" class="galeria-fit" style="width: 600px;"><div id="f1">1</div><div id="f2">2</div></div>`
```css
.galeria-fit {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 20px;
}
```
`expectedOutput`:
```text
getBoundingClientRect('#f1').width === 290
getBoundingClientRect('#f2').width === 290
```

**Ejemplo 2 (`css-u5-l3-example-2`) — Retícula con `auto-fill` preservando huecos vacíos**
HTML de laboratorio: `<div id="fill" class="galeria-fill" style="width: 640px;"><div id="l1">1</div><div id="l2">2</div></div>`
```css
.galeria-fill {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 20px;
}
```
`expectedOutput`:
```text
getBoundingClientRect('#l1').width === 145
getBoundingClientRect('#l2').width === 145
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u5-l3-ex1` — Cuadrícula fluida básica con `auto-fit`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir el patrón `repeat(auto-fit, minmax(200px, 1fr))`.
   - **Enunciado**: Sobre `<div id="catalogo" class="grid-auto" style="width: 500px;"><div id="c1">A</div><div id="c2">B</div></div>`, configura `.grid-auto` con `display: grid`, `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` y `gap: 20px` para que ambos ítems llenen la fila (`240px` cada uno).
   - **initialCode**:
```css
.grid-auto {
  /* grid con auto-fit y minmax(200px, 1fr) */
}
```
   - **expectedOutput**:
```text
getBoundingClientRect('#c1').width === 240
getBoundingClientRect('#c2').width === 240
```
   - **Validación**: `mustContain`: `["auto-fit", "minmax(200px, 1fr)", "gap: 20px"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica la expansión completa de las 2 tarjetas a `240px`.
   - **hint**: `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));`.

2. **`css-u5-l3-ex2` — Preservar ancho de columna con `auto-fill` cuando faltan ítems**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Elegir `auto-fill` para evitar estiramiento desproporcionado en filas incompletas.
   - **Enunciado**: Sobre `<div id="estante" class="grid-fill" style="width: 620px;"><div id="e1">Item 1</div></div>`, configura `.grid-fill` con `display: grid`, `grid-template-columns: repeat(auto-fill, minmax(140px, 1fr))` y `gap: 20px`, dejando pistas vacías reservadas a la derecha de `#e1`.
   - **initialCode**:
```css
.grid-fill {
  /* grid con auto-fill y minmax(140px, 1fr) */
}
```
   - **expectedOutput**:
```text
getBoundingClientRect('#e1').width === 140
```
   - **Validación**: `mustContain`: `["auto-fill", "minmax(140px, 1fr)"]` | `mustNotContain`: `["auto-fit"]` | `hiddenValidation`: en `620px` caben `4 × 140 + 3 × 20 = 620`, por lo que `#e1` mide exactamente `140px` sin estirarse a `620px`.
   - **hint**: Usa `repeat(auto-fill, minmax(140px, 1fr))`.

3. **`css-u5-l3-ex3` — Blindar grilla contra desbordamiento en contenedores estrechos con `min()`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Prevenir scroll horizontal usando `minmax(min(260px, 100%), 1fr)`.
   - **Enunciado**: Sobre `<div id="movil" class="cards-seguras" style="width: 220px;"><div id="m1">Tarjeta 1</div><div id="m2">Tarjeta 2</div></div>`, la regla `minmax(260px, 1fr)` desborda los `220px` del móvil (`scrollWidth > 220`). Envuelve `260px` en `min(260px, 100%)` para que cada tarjeta mida `220px` sin desbordar.
   - **initialCode**:
```css
.cards-seguras {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}
```
   - **expectedOutput**:
```text
document.querySelector('#movil').scrollWidth <= 220
getBoundingClientRect('#m1').width === 220
getBoundingClientRect('#m2').top > getBoundingClientRect('#m1').bottom
```
   - **Validación**: `mustContain`: `["min(260px, 100%)"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que no haya desbordamiento horizontal en `220px`.
   - **hint**: Sustituye `260px` por `min(260px, 100%)` dentro de `minmax(...)`.

4. **`css-u5-l3-ex4` — Comparativa lado a lado `auto-fit` vs `auto-fill` con tarjeta destacada**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Aplicar `auto-fit` con seguridad móvil (`min()`) y controlar filas automáticas uniformes.
   - **Enunciado**: Sobre `<div id="panel-a" class="lista-a" style="width: 500px;"><article id="a1">1</article><article id="a2">2</article></div><div id="panel-b" class="lista-b" style="width: 500px;"><article id="b1">1</article><article id="b2">2</article></div>`, define `.lista-a` con `auto-fit`, `minmax(min(150px, 100%), 1fr)`, `grid-auto-rows: 80px` y `gap: 20px`; y `.lista-b` igual pero con `auto-fill`.
   - **initialCode**:
```css
.lista-a { /* auto-fit + min(150px, 100%) + auto-rows 80px */ }
.lista-b { /* auto-fill + min(150px, 100%) + auto-rows 80px */ }
```
   - **expectedOutput**:
```text
getBoundingClientRect('#a1').width === 240
getBoundingClientRect('#b1').width === 153 || Math.round(getBoundingClientRect('#b1').width) === 153
getBoundingClientRect('#a1').height === 80
getBoundingClientRect('#b1').height === 80
```
   - **Validación**: `mustContain`: `["auto-fit", "auto-fill", "min(150px, 100%)", "grid-auto-rows: 80px"]` | `mustNotContain`: `[]` | `hiddenValidation`: demuestra la diferencia matemática entre `240px` (`auto-fit` en 2 ítems) y `~153px` (`auto-fill` reservando 3 columnas).
   - **hint**: En `500px` caben 3 pistas de `150px` + `40px` de gaps; `auto-fill` reserva 3 columnas y `auto-fit` colapsa la tercera.

---

#### Lección U5-L04: Alineación avanzada (`place-items`, `place-content`) y combinación Grid + Flexbox (`subgrid` conceptual)

- **Código**: `U5-L04`
- **Título**: Alineación avanzada (`place-items`, `place-content`) y combinación Grid + Flexbox (`subgrid` conceptual)
- **xpReward**: 220
- **Duración estimada**: 16 min
- **Prerequisito**: `U5-L03`

##### Objetivo pedagógico
Alinear tanto los ítems dentro de cada celda (`place-items`, `place-self`) como el conjunto completo de pistas dentro de un contenedor más grande (`place-content`), combinar Grid para el marco bidimensional con Flexbox para los detalles internos y comprender cuándo `subgrid` alinea subelementos entre tarjetas vecinas.

##### Contexto práctico
A veces quieres centrar un elemento dentro de su celda o centrar toda una retícula de 300×300 dentro de la pantalla, o alinear títulos de tres tarjetas vecinas aunque una tenga un título de dos líneas y otra de una línea. Ahí convergen `place-*`, Grid + Flexbox y `subgrid`.

##### Teoría detallada
CSS Grid distingue dos niveles de alineación con atajos sumamente concisos:
- **`place-items: <align-items> <justify-items>`**: alinea cada **contenido dentro de su propia celda**. Un solo valor aplica a ambos ejes: `place-items: center;` centra horizontal y verticalmente cualquier hijo dentro de su celda (o en toda la pantalla si es una grilla de una celda). A nivel individual, un hijo usa `place-self`.
- **`place-content: <align-content> <justify-content>`**: alinea **todas las pistas de la retícula respecto al contenedor padre** cuando las columnas/filas fijas miden menos que el contenedor (por ejemplo, `place-content: center;` sobre `grid-template-columns: 120px 120px` en un contenedor de `600px`).

**Combinación Grid + Flexbox**: la arquitectura más limpia consiste en usar **Grid para el esqueleto bidimensional** (la página, el tablero o la grilla de tarjetas) y **Flexbox dentro de cada componente** (cabecera de tarjeta, fila de etiquetas, barra de botones).

**`subgrid` conceptual**: cuando varias tarjetas viven en una grilla padre y quieres que sus encabezados, cuerpos y pies compartan exactamente las mismas filas horizontales de la grilla padre, la tarjeta hija declara `display: grid; grid-template-rows: subgrid; grid-row: span 3;`, heredando las líneas de pista del padre para alinear partes internas entre tarjetas vecinas.

##### Comparación / Errores comunes (`comparison`)
- **Usar `place-content: center` con columnas `1fr`**: como `1fr` ya consume todo el ancho disponible, no sobra espacio para que `justify-content` mueva las pistas; `place-content` solo se nota cuando las pistas son menores que el contenedor.
- **Confundir `place-items` con `place-content`**: `place-items` mueve al hijo *dentro* de su celda (encogiéndolo de `stretch` a su contenido); `place-content` mueve el bloque entero de filas y columnas dentro del contenedor.
- **Forzar Grid para una simple fila de botones o Flexbox para una retícula de áreas**: elige Grid cuando manden las columnas/filas del padre y Flexbox cuando mande el tamaño intrínseco de los hijos en un solo eje.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Centrado `place-items: center`**: dentro de celdas de `200×120px`, cada caja interna de `60×40px` se posiciona en el centro exacto de su celda.
2. **Centrado `place-content: center`**: en un lienzo de `500×300px`, dos pistas fijas de `100×80px` se agrupan juntas en el centro del lienzo.
3. **Sinergia Grid + Flexbox**: el contenedor `.tablero` (`display: grid`) ordena las tarjetas en 2D, mientras `.card-header` (`display: flex; justify-content: space-between;`) alinea título y botón interno.
4. **Concepto `subgrid`**: tres tarjetas vecinas con `grid-row: span 3` y `grid-template-rows: subgrid` alinean horizontalmente sus títulos, párrafos y botones aunque varíe la longitud del texto.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u5-l4-example-1`) — Centrado dual con `place-items` vs `place-content`**
HTML de laboratorio: `<div id="c-items" class="g1" style="width: 300px; height: 200px;"><span id="x1" style="width: 60px; height: 40px;">X</span></div><div id="c-content" class="g2" style="width: 300px; height: 200px;"><span id="x2">Y</span></div>`
```css
.g1 {
  display: grid;
  place-items: center;
}

.g2 {
  display: grid;
  grid-template-columns: 100px;
  grid-template-rows: 60px;
  place-content: center;
}
```
`expectedOutput`:
```text
getComputedStyle('#c-items').placeItems === 'center' || getComputedStyle('#c-items').alignItems === 'center'
getBoundingClientRect('#x1').left === 120
getBoundingClientRect('#x2').width === 100
getBoundingClientRect('#x2').left === 100
```

**Ejemplo 2 (`css-u5-l4-example-2`) — Grid de tarjetas con `subgrid` en filas internas**
HTML de laboratorio: `<div id="grilla" class="catalogo" style="width: 420px;"><article class="tarjeta"><h3 id="t1">Corto</h3><p id="p1">Info</p></article><article class="tarjeta"><h3 id="t2">Título en dos líneas</h3><p id="p2">Info</p></article></div>`
```css
.catalogo {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.tarjeta {
  display: grid;
  grid-row: span 2;
  grid-template-rows: subgrid;
}
```
`expectedOutput`:
```text
getComputedStyle('.tarjeta').gridTemplateRows !== 'none'
Math.round(getBoundingClientRect('#p1').top) === Math.round(getBoundingClientRect('#p2').top)
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u5-l4-ex1` — Centrar elemento en una pantalla con `place-items: center`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Centrar horizontal y verticalmente un componente con dos líneas de CSS Grid.
   - **Enunciado**: Sobre `<div id="lienzo" class="centro" style="width: 300px; height: 200px;"><div id="modal" style="width: 100px; height: 60px;">Modal</div></div>`, configura `.centro` con `display: grid` y `place-items: center`.
   - **initialCode**:
```css
.centro {
  /* Centrado bidimensional */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#lienzo').display === 'grid'
getBoundingClientRect('#modal').left === 100
getBoundingClientRect('#modal').top === 70
```
   - **Validación**: `mustContain`: `["display: grid", "place-items: center"]` | `mustNotContain`: `["margin: auto"]` | `hiddenValidation`: verifica centrado exacto en `x=100` (`(300-100)/2`) e `y=70` (`(200-60)/2`).
   - **hint**: Escribe `display: grid; place-items: center;`.

2. **`css-u5-l4-ex2` — Alinear la retícula completa al centro con `place-content`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Diferenciar `place-content` sobre pistas fijas frente a `place-items`.
   - **Enunciado**: Sobre `<div id="tablero" class="matriz" style="width: 400px; height: 300px;"><div id="c1">1</div><div id="c2">2</div></div>`, define `.matriz` como `display: grid` con 2 columnas de `80px`, 1 fila de `80px`, `gap: 20px` (ancho total de pistas `180px`) y céntralas dentro del contenedor de `400×300` usando `place-content: center`.
   - **initialCode**:
```css
.matriz {
  /* 2 columnas de 80px, fila 80px, gap 20px y place-content */
}
```
   - **expectedOutput**:
```text
getBoundingClientRect('#c1').left === 110
getBoundingClientRect('#c1').top === 110
getBoundingClientRect('#c2').width === 80
```
   - **Validación**: `mustContain`: `["place-content: center", "80px"]` | `mustNotContain`: `["place-items"]` | `hiddenValidation`: verifica coordenada `left = (400-180)/2 = 110` y `top = (300-80)/2 = 110`.
   - **hint**: `grid-template-columns: repeat(2, 80px); grid-template-rows: 80px; gap: 20px; place-content: center;`.

3. **`css-u5-l4-ex3` — Corregir `place-self` vs alineación por defecto en celda**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Combinar `place-items` en el padre con una excepción individual mediante `place-self`.
   - **Enunciado**: Sobre `<div id="grid" class="caja" style="width: 240px; height: 120px;"><span id="normal" style="width: 60px; height: 40px;">N</span><span id="especial" class="abajo-der" style="width: 60px; height: 40px;">E</span></div>`, `.caja` tiene `grid-template-columns: 1fr 1fr; place-items: start;`, pero `.abajo-der` usó erróneamente `align-content: end` en el hijo. Cámbialo por `place-self: end;` para enviarlo a la esquina inferior derecha de su celda.
   - **initialCode**:
```css
.caja {
  display: grid;
  grid-template-columns: 1fr 1fr;
  place-items: start;
}

.abajo-der {
  align-content: end;
}
```
   - **expectedOutput**:
```text
getBoundingClientRect('#normal').top === 0
getBoundingClientRect('#normal').left === 0
getBoundingClientRect('#especial').right === 240
getBoundingClientRect('#especial').bottom === 120
```
   - **Validación**: `mustContain`: `["place-self: end"]` | `mustNotContain`: `["align-content:"]` | `hiddenValidation`: verifica la posición exacta de `#especial` en `(240, 120)` mientras `#normal` sigue en `(0, 0)`.
   - **hint**: Reemplaza `align-content: end;` por `place-self: end;`.

4. **`css-u5-l4-ex4` — Layout híbrido: Grid bidimensional con cabecera Flexbox y `subgrid`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar CSS Grid (`subgrid`) para alinear secciones entre tarjetas y Flexbox para alinear internamente los controles de cabecera.
   - **Enunciado**: Sobre `<section id="muro" class="muro" style="width: 440px;"><article class="card"><header id="h1" class="card-top"><span>Plan A</span><span>$10</span></header><p id="d1">Breve</p></article><article class="card"><header id="h2" class="card-top"><span>Plan B extendido en dos líneas</span><span>$20</span></header><p id="d2">Detalle</p></article></section>`, configura `.muro` con `display: grid`, `grid-template-columns: repeat(2, 1fr)` y `gap: 20px`; `.card` con `display: grid`, `grid-row: span 2` y `grid-template-rows: subgrid`; y `.card-top` con `display: flex`, `justify-content: space-between` y `align-items: center`.
   - **initialCode**:
```css
.muro { /* grid de 2 columnas iguales con gap 20px */ }
.card { /* subgrid de 2 filas */ }
.card-top { /* flex con extremos separados y centrado vertical */ }
```
   - **expectedOutput**:
```text
getComputedStyle('#muro').display === 'grid'
getComputedStyle('#h1').display === 'flex'
getComputedStyle('#h1').justifyContent === 'space-between'
Math.round(getBoundingClientRect('#d1').top) === Math.round(getBoundingClientRect('#d2').top)
```
   - **Validación**: `mustContain`: `["display: grid", "subgrid", "display: flex", "justify-content: space-between"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que ambos párrafos `#d1` y `#d2` inicien exactamente a la misma coordenada vertical gracias a `subgrid`.
   - **hint**: En `.card`, escribe `display: grid; grid-row: span 2; grid-template-rows: subgrid;`.

---

#### Examen de la Unidad 5: Maquetación bidimensional con CSS Grid

- **Código**: `EXAM-U5`
- **Título**: Examen de la Unidad 5: Maquetación bidimensional con CSS Grid
- **passingScore**: 70
- **xpReward**: 300
- **Prerequisito**: `U5-L04`

##### Parte 1 — Teoría (6 preguntas únicas)

1. **`css-u5-q1`** *(Tema: `fr` vs `%` con `gap`)*
   - **Enunciado**: ¿Por qué `grid-template-columns: repeat(3, 1fr); gap: 20px;` es preferible a `repeat(3, 33.33%); gap: 20px;`?
   - **Opciones**:
     - `A`: Porque `fr` descuenta primero los `gap` y pistas fijas antes de repartir el espacio libre, evitando desbordamientos.
     - `B`: Porque `%` no está soportado en CSS Grid.
     - `C`: Porque `fr` convierte el contenedor en Flexbox.
     - `D`: Porque `1fr` siempre equivale exactamente a `100px`.
   - **Respuesta correcta**: `A`
   - **Explicación**: Los porcentajes suman respecto al ancho total sin restar los `gap`, causando desbordamiento horizontal; `fr` reparte únicamente el espacio restante.

2. **`css-u5-q2`** *(Tema: `grid-template-areas`)*
   - **Enunciado**: ¿Cuál de las siguientes configuraciones de `grid-template-areas` será descartada por el navegador por inválida?
   - **Opciones**:
     - `A`: `"hdr hdr" "nav main"`
     - `B`: `"hdr ." "nav main"`
     - `C`: `"hdr hdr" "hdr main"`
     - `D`: `"nav hdr" "nav main"`
   - **Respuesta correcta**: `C`
   - **Explicación**: En `"hdr hdr" / "hdr main"`, el área `hdr` adopta forma de "L"; todas las áreas nombradas deben ser estrictamente rectangulares.

3. **`css-u5-q3`** *(Tema: `auto-fit` vs `auto-fill`)*
   - **Enunciado**: Tienes un contenedor de `900px` con `minmax(200px, 1fr)` y únicamente 2 tarjetas dentro. ¿Qué sucede al elegir `auto-fit` frente a `auto-fill`?
   - **Opciones**:
     - `A`: `auto-fit` fija ambas tarjetas a `200px` y deja vacío a la derecha.
     - `B`: `auto-fill` apila las 2 tarjetas en una sola columna.
     - `C`: Ambos producen exactamente la misma anchura en las tarjetas.
     - `D`: `auto-fit` colapsa las pistas vacías a `0` y estira las 2 tarjetas para llenar todo el ancho disponible; `auto-fill` conserva las pistas vacías reservadas.
   - **Respuesta correcta**: `D`
   - **Explicación**: La diferencia visible entre ambos surge precisamente cuando sobran columnas vacías: `auto-fit` las colapsa y `auto-fill` las mantiene.

4. **`css-u5-q4`** *(Tema: Desbordamiento en `minmax()`)*
   - **Enunciado**: ¿Qué logra escribir `minmax(min(260px, 100%), 1fr)` en una retícula automática?
   - **Opciones**:
     - `A`: Limita a `260px` el ancho máximo de la tarjeta en escritorio.
     - `B`: Impide que la pista mínima supere el `100%` del contenedor si este mide menos de `260px` (como en móviles estrechos), evitando scroll horizontal.
     - `C`: Centra las tarjetas verticalmente.
     - `D`: Desactiva el `gap` en dispositivos móviles.
   - **Respuesta correcta**: `B`
   - **Explicación**: Cuando el ancho disponible baja de `260px`, `min(260px, 100%)` evalúa a `100%`, ajustando la tarjeta al ancho real del contenedor.

5. **`css-u5-q5`** *(Tema: `place-items` vs `place-content`)*
   - **Enunciado**: Tienes un contenedor Grid de `500×400px` con `grid-template-columns: 100px 100px; grid-template-rows: 100px;`. ¿Qué propiedad mueve el bloque entero de ambas columnas al centro del contenedor?
   - **Opciones**:
     - `A`: `place-items: center`
     - `B`: `place-self: center`
     - `C`: `place-content: center`
     - `D`: `grid-auto-flow: center`
   - **Respuesta correcta**: `C`
   - **Explicación**: `place-content` alinea las pistas de la grilla respecto al contenedor padre cuando estas son más pequeñas que el área total.

6. **`css-u5-q6`** *(Tema: `subgrid`)*
   - **Enunciado**: ¿Qué problema resuelve `grid-template-rows: subgrid;` en tarjetas colocadas dentro de una cuadrícula padre?
   - **Opciones**:
     - `A`: Permite que las secciones internas (título, descripción, pie) de tarjetas vecinas compartan y alineen exactamente las filas de la retícula padre.
     - `B`: Convierte automáticamente las tarjetas en botones accesibles.
     - `C`: Elimina la necesidad de declarar `display: grid` en el padre.
     - `D`: Fuerza a todas las imágenes a medir `100px`.
   - **Respuesta correcta**: `A`
   - **Explicación**: `subgrid` hace que el contenedor hijo adopte las pistas del padre en ese eje, logrando alineación horizontal transversal entre componentes hermanos.

##### Parte 2 — Práctica (3 retos integradores)

1. **`css-u5-p1` — Estructura de panel con `grid-template-areas`**
   - **Enunciado**: Sobre `<div id="app" class="dashboard" style="width: 500px;"><header id="hdr">H</header><aside id="menu">M</aside><main id="body">B</main><footer id="ftr">F</footer></div>`, configura `.dashboard` con `display: grid`, `grid-template-columns: 140px 1fr`, `grid-template-rows: 50px 160px 40px` y áreas `"hdr hdr"`, `"menu body"`, `"ftr ftr"`, asignando cada `grid-area` a `#hdr`, `#menu`, `#body` y `#ftr`.
   - **initialCode**:
```css
/* Configura .dashboard y las áreas nombradas */
```
   - **expectedOutput**:
```text
getBoundingClientRect('#hdr').width === 500
getBoundingClientRect('#menu').width === 140
getBoundingClientRect('#body').width === 360
getBoundingClientRect('#ftr').height === 40
```
   - **Validación**: `mustContain`: `["grid-template-areas:", "grid-area:"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica geometría y orden vertical exacto.
   - **hint**: No pongas comillas en los valores de `grid-area`.

2. **`css-u5-p2` — Cuadrícula responsiva segura con `auto-fit` y `min()`**
   - **Enunciado**: Sobre `<div id="cards" class="galeria" style="width: 520px;"><div id="g1">1</div><div id="g2">2</div></div>`, define `.galeria` con `display: grid`, `grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr))`, `grid-auto-rows: 90px` y `gap: 20px`.
   - **initialCode**:
```css
.galeria {
  /* auto-fit seguro con min() */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#cards').display === 'grid'
getBoundingClientRect('#g1').width === 250
getBoundingClientRect('#g2').width === 250
getBoundingClientRect('#g1').height === 90
```
   - **Validación**: `mustContain`: `["auto-fit", "minmax(min(200px, 100%), 1fr)", "grid-auto-rows: 90px"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica expansión de 2 tarjetas en `520px` (`(520-20)/2 = 250px`) y altura `90px`.
   - **hint**: Combina `repeat(auto-fit, minmax(min(200px, 100%), 1fr))` con `grid-auto-rows: 90px;`.

3. **`css-u5-p3` — Híbrido Grid + Flexbox + `place-items`**
   - **Enunciado**: Sobre `<div id="wrap" class="centro" style="width: 400px; height: 260px;"><section id="tarjeta" class="panel" style="width: 280px;"><header id="cab" class="cab"><span>Estado</span><span>OK</span></header><p>Detalle</p></section></div>`, centra `#tarjeta` dentro de `.centro` con `display: grid` y `place-items: center`, y distribuye `.cab` con `display: flex` y `justify-content: space-between`.
   - **initialCode**:
```css
.centro { /* Grid centrado */ }
.cab { /* Flexbox distribuido */ }
```
   - **expectedOutput**:
```text
getComputedStyle('#wrap').display === 'grid'
getBoundingClientRect('#tarjeta').left === 60
getComputedStyle('#cab').display === 'flex'
getComputedStyle('#cab').justifyContent === 'space-between'
```
   - **Validación**: `mustContain`: `["display: grid", "place-items: center", "display: flex", "justify-content: space-between"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica centrado horizontal `(400-280)/2 = 60` y cabecera flex interna.
   - **hint**: `.centro` alinea con Grid y `.cab` reparte internamente con Flexbox.

---

### Unidad 6: Posicionamiento, responsive y movimiento (`posicionamiento-responsive-y-movimiento`)

#### Lección U6-L01: Esquemas de posicionamiento y apilamiento (`relative`, `absolute`, `fixed`, `sticky`, `inset`, `z-index` y *stacking context*)

- **Código**: `U6-L01`
- **Título**: Esquemas de posicionamiento y apilamiento (`relative`, `absolute`, `fixed`, `sticky`, `inset`, `z-index` y *stacking context*)
- **xpReward**: 220
- **Duración estimada**: 16 min
- **Prerequisito**: `U5-L04` (+ Examen U5)

##### Objetivo pedagógico
Distinguir cómo interactúan con el flujo del documento `relative`, `absolute`, `fixed` y `sticky`, posicionar mediante la propiedad lógica/resumida `inset` y resolver superposiciones comprendiendo cómo se forman los contextos de apilamiento (*stacking contexts*) con `z-index`.

##### Contexto práctico
Colocar una insignia de notificación en la esquina de un botón, mantener una barra superior pegada mientras el usuario lee una tabla larga o depurar por qué un menú desplegable con `z-index: 9999` queda atrapado detrás de una tarjeta vecina exige entender exactamente los esquemas de posicionamiento y contextos de apilamiento.

##### Teoría detallada
Todo elemento comienza con `position: static` (ignora `top`, `right`, `bottom`, `left`, `inset` y `z-index`). Al cambiar `position`, cambian dos cosas: su relación con el flujo y su punto de referencia:
- **`relative`**: permanece en el flujo normal conservando su espacio original, pero puede desplazarse visualmente respecto a sí mismo y —sobre todo— sirve como **ancla** para hijos `absolute`.
- **`absolute`**: sale completamente del flujo (no ocupa espacio) y se posiciona respecto al **ancestro posicionado más cercano** (`position` distinto de `static`), o respecto al documento inicial si no hay ninguno.
- **`fixed`**: sale del flujo y se fija respecto al *viewport* (pantalla visible), salvo si un ancestro crea un bloque contenedor nuevo (como `transform` o `filter`).
- **`sticky`**: se comporta como `relative` dentro del flujo hasta alcanzar un umbral (`top: 0;`), momento en el que queda pegado mientras su **contenedor padre** siga visible en pantalla.

El shorthand **`inset: 0;`** equivale a `top: 0; right: 0; bottom: 0; left: 0;` (ideal para superposiciones completas).

Finalmente, **`z-index`** solo ordena hermanos dentro del **mismo contexto de apilamiento**. Un nuevo *stacking context* nace cuando un elemento tiene, por ejemplo, `position: relative/absolute` con `z-index` numérico (no `auto`), `opacity < 1`, `transform` distinto de `none`, o `isolation: isolate`. Un hijo con `z-index: 9999` jamás puede saltar por encima de un contexto hermano superior al de su propio padre.

##### Comparación / Errores comunes (`comparison`)
- **Olvidar `position: relative` en el contenedor padre de un elemento `absolute`**: el hijo salta hasta `<body>` y la insignia termina en la esquina de toda la página en vez de la tarjeta.
- **Aplicar `overflow: hidden` en un ancestro de `position: sticky`**: `overflow: hidden` desactiva el comportamiento pegajoso de `sticky` respecto al desplazamiento externo; usa `overflow-x: clip` si necesitas recortar sin romper `sticky`.
- **Pelear con `z-index: 99999` sin revisar los padres**: si el padre tiene `z-index: 1` y la barra vecina tiene `z-index: 2`, ningún hijo del primer padre superará a la barra.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Ancla `relative` + hijo `absolute`**: la tarjeta declara `position: relative`; su insignia `.badge` con `position: absolute; top: 8px; right: 8px;` se clava en la esquina superior derecha de la tarjeta.
2. **Despliegue `inset: 0`**: cubre exactamente las cuatro esquinas del ancestro posicionado sin necesitar `width: 100%; height: 100%`.
3. **Umbral `sticky`**: al hacer scroll, la cabecera de tabla con `position: sticky; top: 0;` acompaña al usuario hasta llegar al borde inferior de su contenedor padre.
4. **Atrapado en *stacking context***: un hijo con `z-index: 999` dentro de `.capa-1` (`z-index: 1`) queda debajo de `.capa-2` (`z-index: 2`) porque compiten `.capa-1` vs `.capa-2`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u6-l1-example-1`) — Insignia anclada con `relative` + `absolute` e `inset`**
HTML de laboratorio: `<div id="card" class="tarjeta" style="width: 200px; height: 120px;"><span id="badge" class="badge">Nuevo</span><div id="velo" class="overlay"></div></div>`
```css
.tarjeta {
  position: relative;
}

.badge {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
}

.overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
}
```
`expectedOutput`:
```text
getComputedStyle('#card').position === 'relative'
getComputedStyle('#badge').position === 'absolute'
getBoundingClientRect('#badge').top === 10
getBoundingClientRect('#badge').right === 190
getBoundingClientRect('#velo').width === 200
getBoundingClientRect('#velo').height === 120
```

**Ejemplo 2 (`css-u6-l1-example-2`) — Cabecera `sticky` y contexto aislado con `isolation: isolate`**
HTML de laboratorio: `<section id="sec" class="seccion"><h2 id="tit" class="fijo">Índice</h2><p>Contenido</p></section>`
```css
.seccion {
  isolation: isolate;
}

.fijo {
  position: sticky;
  top: 0;
  z-index: 10;
}
```
`expectedOutput`:
```text
getComputedStyle('#sec').isolation === 'isolate'
getComputedStyle('#tit').position === 'sticky'
getComputedStyle('#tit').top === '0px'
getComputedStyle('#tit').zIndex === '10'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u6-l1-ex1` — Anclar insignia en la esquina superior derecha de un botón**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Combinar `position: relative` en el padre con `position: absolute` en el hijo.
   - **Enunciado**: Sobre `<div id="btn" class="boton-wrap" style="width: 160px; height: 50px;">Mensajes<span id="dot" class="contador" style="width: 20px; height: 20px;">3</span></div>`, haz `.boton-wrap` `position: relative` y posiciona `.contador` de forma absoluta a `top: 4px` y `right: 4px`.
   - **initialCode**:
```css
.boton-wrap {
  /* Ancestro posicionado */
}

.contador {
  /* Posición absoluta en esquina superior derecha */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#btn').position === 'relative'
getComputedStyle('#dot').position === 'absolute'
getBoundingClientRect('#dot').top === 4
getBoundingClientRect('#dot').right === 156
```
   - **Validación**: `mustContain`: `["position: relative", "position: absolute", "top: 4px", "right: 4px"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica que `.contador` quede anclado dentro del botón (`160 - 4 = 156`).
   - **hint**: Declara `position: relative;` en `.boton-wrap` y `position: absolute; top: 4px; right: 4px;` en `.contador`.

2. **`css-u6-l1-ex2` — Cobertura completa con `inset` y encabezado `sticky`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Utilizar el atajo `inset` y `position: sticky`.
   - **Enunciado**: Sobre `<section id="marco" style="position: relative; width: 300px; height: 200px;"><header id="cab" class="barra-sticky">Barra</header><div id="capa" class="velo"></div></section>`, configura `.barra-sticky` con `position: sticky; top: 0; z-index: 5;` y `.velo` con `position: absolute; inset: 10px;`.
   - **initialCode**:
```css
.barra-sticky { /* sticky en top 0 con z-index 5 */ }
.velo { /* absolute con inset 10px */ }
```
   - **expectedOutput**:
```text
getComputedStyle('#cab').position === 'sticky'
getComputedStyle('#cab').top === '0px'
getComputedStyle('#cab').zIndex === '5'
getBoundingClientRect('#capa').width === 280
getBoundingClientRect('#capa').height === 180
```
   - **Validación**: `mustContain`: `["position: sticky", "inset: 10px", "z-index: 5"]` | `mustNotContain`: `["top: 10px", "left: 10px"]` | `hiddenValidation`: `inset: 10px` deja `10px` de cada borde (`300 - 20 = 280`, `200 - 20 = 180`).
   - **hint**: Usa literalmente `inset: 10px;` en `.velo`.

3. **`css-u6-l1-ex3` — Liberar un menú atrapado en un contexto de apilamiento inferior**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar un conflicto de *stacking context* entre contenedores hermanos.
   - **Enunciado**: Sobre `<div class="escena"><header id="topbar" class="topbar">Menu<div id="dropdown" class="dropdown">Opciones</div></header><main id="contenido" class="contenido">Contenido</main></div>`, `.topbar` tiene `z-index: 1` y `.contenido` tiene `z-index: 10`, por lo que `.dropdown` (aun con `z-index: 999`) queda debajo de `.contenido`. Eleva el contexto de `.topbar` a `z-index: 20` para que `.dropdown` quede por encima de `.contenido`.
   - **initialCode**:
```css
.topbar {
  position: relative;
  z-index: 1;
}

.dropdown {
  position: absolute;
  top: 20px;
  left: 0;
  z-index: 999;
}

.contenido {
  position: relative;
  z-index: 10;
}
```
   - **expectedOutput**:
```text
Number(getComputedStyle('#topbar').zIndex) > Number(getComputedStyle('#contenido').zIndex)
getComputedStyle('#topbar').zIndex === '20'
```
   - **Validación**: `mustContain`: `["z-index: 20"]` | `mustNotContain`: `["!important"]` | `hiddenValidation`: verifica que el contexto padre `.topbar` supere el `z-index` de `.contenido`.
   - **hint**: Cambia `z-index: 1;` en `.topbar` por `z-index: 20;`.

4. **`css-u6-l1-ex4` — Barra fija accesible y tarjeta aislada con capas ordenadas**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `fixed`, `isolation: isolate`, `relative`/`absolute` e `inset` en una escena completa.
   - **Enunciado**: Sobre `<button id="fab" class="ayuda-fija">?</button><article id="card" class="tarjeta-capa" style="width: 240px; height: 140px;"><div id="fondo-capa" class="fondo"></div><h3 id="titulo-capa" class="primer-plano">Título</h3></article>`, fija `.ayuda-fija` al *viewport* en `bottom: 16px; right: 16px; z-index: 50;` (`position: fixed`), aísla `.tarjeta-capa` con `position: relative; isolation: isolate;`, estira `.fondo` con `position: absolute; inset: 0; z-index: 1;` y coloca `.primer-plano` con `position: relative; z-index: 2;`.
   - **initialCode**:
```css
.ayuda-fija { /* fixed bottom 16px, right 16px, z-index 50 */ }
.tarjeta-capa { /* relative e isolation: isolate */ }
.fondo { /* absolute, inset 0, z-index 1 */ }
.primer-plano { /* relative, z-index 2 */ }
```
   - **expectedOutput**:
```text
getComputedStyle('#fab').position === 'fixed'
getComputedStyle('#fab').bottom === '16px'
getComputedStyle('#card').isolation === 'isolate'
getBoundingClientRect('#fondo-capa').width === 240
Number(getComputedStyle('#titulo-capa').zIndex) > Number(getComputedStyle('#fondo-capa').zIndex)
```
   - **Validación**: `mustContain`: `["position: fixed", "isolation: isolate", "inset: 0"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica capas aisladas y posicionamiento fijo en *viewport*.
   - **hint**: `isolation: isolate;` crea un nuevo contexto de apilamiento limpio sin necesitar un `z-index` artificial en `.tarjeta-capa`.

---

#### Lección U6-L02: Diseño adaptable con Media Queries y Container Queries (`@media`, mobile-first, `container-type: inline-size`, `@container`)

- **Código**: `U6-L02`
- **Título**: Diseño adaptable con Media Queries y Container Queries (`@media`, mobile-first, `container-type: inline-size`, `@container`)
- **xpReward**: 240
- **Duración estimada**: 16 min
- **Prerequisito**: `U6-L01`

##### Objetivo pedagógico
Estructurar hojas de estilo con enfoque *mobile-first* usando `@media (min-width: ...)` para adaptar la página al *viewport*, y crear componentes verdaderamente modulares que reaccionan al ancho de su propio contenedor padre mediante `container-type: inline-size` y `@container`.

##### Contexto práctico
Una tarjeta de producto puede vivir tanto en el área principal ancha (`800px`) como dentro de una barra lateral estrecha (`280px`) en la misma pantalla de escritorio. Una Media Query de pantalla no distingue esa diferencia local, pero una Container Query sí permite que la tarjeta cambie de vertical a horizontal según el hueco real donde se inserta.

##### Teoría detallada
El diseño adaptable moderno combina dos niveles de consulta:
1. **Media Queries *mobile-first* (`@media`)**: se escriben primero los estilos base para pantallas pequeñas (una columna, espaciado compacto) y luego se añaden mejoras progresivas con `min-width` (o sintaxis de rango moderna `@media (width >= 48rem)`):
```css
.layout { display: grid; gap: 16px; }
@media (min-width: 768px) {
  .layout { grid-template-columns: 240px 1fr; }
}
```
2. **Container Queries (`@container`)**: permiten consultar el tamaño de un **elemento ancestro contenedor**, no de toda la ventana:
   - Paso 1: convertir al ancestro en contenedor de consulta mediante **`container-type: inline-size;`** (y opcionalmente **`container-name: tarjeta;`**).
   - Paso 2: consultar su ancho interno desde los hijos con **`@container (min-width: 420px) { ... }`** (o `@container tarjeta (width >= 420px)`).

##### Comparación / Errores comunes (`comparison`)
- **Olvidar `container-type: inline-size` en el padre**: sin declarar `container-type` en un ancestro, las reglas `@container` nunca coinciden porque ningún elemento está registrado como contenedor medible.
- **Aplicar `container-type: size` innecesariamente**: `size` exige medir también la altura del contenedor y suele colapsar la altura automática a `0px`; usa siempre `inline-size` salvo casos especiales de altura fija.
- **Estilizar el propio contenedor dentro de su `@container`**: una regla `@container` solo puede estilizar a los **descendientes** del contenedor, nunca al propio elemento que declara `container-type` (para evitar bucles infinitos).

##### Visualización interactiva (`ConceptVisualizer`)
1. **Enfoque *mobile-first***: a `375px` rige la regla base (1 columna); al cruzar `768px`, `@media (min-width: 768px)` activa 2 columnas.
2. **Registro `container-type: inline-size`**: el contenedor `.slot-tarjeta` marca un límite de tamaño en su eje horizontal.
3. **Instancia en barra lateral (`260px`)**: `@container (min-width: 400px)` no coincide; `.ficha` permanece apilada verticalmente.
4. **Instancia en área principal (`520px`)**: la **misma** clase `.ficha` detecta que su padre supera `400px` y cambia automáticamente a `flex-direction: row`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u6-l2-example-1`) — Layout *mobile-first* con `@media (min-width: 640px)`**
HTML de laboratorio: `<section id="grid-resp" class="resp"><div>A</div><div>B</div></section>`
```css
.resp {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 640px) {
  .resp {
    grid-template-columns: 1fr 1fr;
  }
}
```
`expectedOutput`:
```text
mediaRuleExists('(min-width: 640px)') === true
getComputedStyle('#grid-resp').display === 'grid'
/* En viewport >= 640px resuelve 2 columnas iguales */
```

**Ejemplo 2 (`css-u6-l2-example-2`) — Tarjeta modular con `container-type: inline-size` y `@container`**
HTML de laboratorio: `<div class="slot-estrecho" style="width: 260px;"><article id="card-s" class="ficha"><div>Img</div><div>Txt</div></article></div><div class="slot-ancho" style="width: 480px;"><article id="card-w" class="ficha"><div>Img</div><div>Txt</div></article></div>`
```css
.slot-estrecho,
.slot-ancho {
  container-type: inline-size;
}

.ficha {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@container (min-width: 380px) {
  .ficha {
    flex-direction: row;
    align-items: center;
  }
}
```
`expectedOutput`:
```text
getComputedStyle('#card-s').flexDirection === 'column'
getComputedStyle('#card-w').flexDirection === 'row'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u6-l2-ex1` — Regla *mobile-first* con `@media (min-width: 768px)`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Escribir una Media Query progresiva manteniendo estilos base móviles.
   - **Enunciado**: Sobre `<div id="rejilla" class="cols"><div>1</div><div>2</div></div>` evaluado en un *viewport* de `1024px`, define `.cols` base en `display: grid; grid-template-columns: 1fr; gap: 16px;` y dentro de `@media (min-width: 768px)` cambia a `grid-template-columns: 1fr 1fr;`.
   - **initialCode**:
```css
.cols {
  /* Base móvil de 1 columna */
}

/* Media query desde 768px a 2 columnas */
```
   - **expectedOutput**:
```text
mediaRuleExists('(min-width: 768px)') === true
getComputedStyle('#rejilla').gridTemplateColumns.split(' ').length === 2
```
   - **Validación**: `mustContain`: `["@media (min-width: 768px)", "1fr 1fr"]` | `mustNotContain`: `["max-width"]` | `hiddenValidation`: verifica regla *mobile-first* y dos columnas activas en `1024px`.
   - **hint**: Coloca `.cols { grid-template-columns: 1fr 1fr; }` dentro de `@media (min-width: 768px) { ... }`.

2. **`css-u6-l2-ex2` — Componente adaptable por contenedor con `@container`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Registrar `container-type: inline-size` y aplicar `@container`.
   - **Enunciado**: Sobre `<div id="caja-p" class="marco" style="width: 240px;"><div id="item-p" class="widget">P</div></div><div id="caja-g" class="marco" style="width: 440px;"><div id="item-g" class="widget">G</div></div>`, registra `.marco` con `container-type: inline-size;`, define `.widget` con `padding: 12px;` y `background-color: rgb(226, 232, 240)`, y dentro de `@container (min-width: 360px)` cambia `.widget` a `padding: 24px;` y `background-color: rgb(191, 219, 254)`.
   - **initialCode**:
```css
.marco { /* container-type */ }
.widget { /* base 12px y gris */ }
/* @container (min-width: 360px) */
```
   - **expectedOutput**:
```text
getComputedStyle('#item-p').paddingTop === '12px'
getComputedStyle('#item-p').backgroundColor === 'rgb(226, 232, 240)'
getComputedStyle('#item-g').paddingTop === '24px'
getComputedStyle('#item-g').backgroundColor === 'rgb(191, 219, 254)'
```
   - **Validación**: `mustContain`: `["container-type: inline-size", "@container (min-width: 360px)"]` | `mustNotContain`: `["#item-p", "#item-g"]` | `hiddenValidation`: comprueba adaptación independiente simultánea en la misma pantalla.
   - **hint**: `.marco` es el contenedor consultado y `.widget` el descendiente estilizado.

3. **`css-u6-l2-ex3` — Reparar `@container` inactivo por `container-type: size` y selector directo**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir el colapso vertical de `container-type: size` y la ausencia de contenedor padre separado.
   - **Enunciado**: Sobre `<div class="envoltura" style="width: 450px;"><article id="art" class="nota"><span>A</span><span>B</span></article></div>`, el código actual aplicó `container-type: size` directamente sobre `.nota` e intentó consultarse a sí mismo (`@container` no puede estilizar al propio contenedor ni `size` deja altura fluida). Mueve `container-type: inline-size;` a `.envoltura`, deja `.nota` en `display: flex; flex-direction: column;` y cámbialo a `flex-direction: row` dentro de `@container (min-width: 400px)`.
   - **initialCode**:
```css
.nota {
  container-type: size;
  display: flex;
  flex-direction: column;
}

@container (min-width: 400px) {
  .nota {
    flex-direction: row;
  }
}
```
   - **expectedOutput**:
```text
getComputedStyle('#art').flexDirection === 'row'
getBoundingClientRect('#art').height > 0
```
   - **Validación**: `mustContain`: `[".envoltura", "container-type: inline-size", "@container (min-width: 400px)"]` | `mustNotContain`: `["container-type: size"]` | `hiddenValidation`: verifica altura no colapsada y activación de `flex-direction: row`.
   - **hint**: El elemento con `container-type: inline-size` debe ser `.envoltura`, no `.nota`.

4. **`css-u6-l2-ex4` — Sistema dual: retícula `@media` + tarjetas `@container` nombrado**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar Media Query de página con Container Query nombrado (`container-name`) en un mismo diseño.
   - **Enunciado**: Sobre `<main id="pagina" class="rejilla" style="width: 900px;"><div class="slot"><article id="c1" class="card-mod"><span>1</span><span>2</span></article></div><div class="slot"><article id="c2" class="card-mod"><span>1</span><span>2</span></article></div></main>`, en *viewport* `1024px` configura `.rejilla` en `display: grid; grid-template-columns: 1fr; gap: 20px;` y en `@media (min-width: 768px)` pasa a `300px 1fr`. Registra `.slot` con `container-type: inline-size; container-name: slot;` y haz que `@container slot (min-width: 400px)` cambie `.card-mod` de `flex-direction: column` a `flex-direction: row`.
   - **initialCode**:
```css
.rejilla { /* base 1fr + @media 768px a 300px 1fr */ }
.slot { /* container-type y container-name: slot */ }
.card-mod { /* flex column base */ }
/* @container slot (min-width: 400px) */
```
   - **expectedOutput**:
```text
getComputedStyle('#c1').flexDirection === 'column'
getComputedStyle('#c2').flexDirection === 'row'
mediaRuleExists('(min-width: 768px)') === true
```
   - **Validación**: `mustContain`: `["@media (min-width: 768px)", "container-name: slot", "@container slot (min-width: 400px)"]` | `mustNotContain`: `["#c1", "#c2"]` | `hiddenValidation`: en la columna izquierda de `300px` `#c1` queda en `column`, mientras en la derecha (`580px`) `#c2` cambia automáticamente a `row`.
   - **hint**: Recuerda definir `display: flex; flex-direction: column;` como base en `.card-mod`.

---

#### Lección U6-L03: Transiciones suaves y transformaciones 2D (`transition`, `cubic-bezier`, `transform: translate/scale/rotate`, propiedades componibles)

- **Código**: `U6-L03`
- **Título**: Transiciones suaves y transformaciones 2D (`transition`, `cubic-bezier`, `transform: translate/scale/rotate`, propiedades componibles)
- **xpReward**: 240
- **Duración estimada**: 16 min
- **Prerequisito**: `U6-L02`

##### Objetivo pedagógico
Interpolar cambios de estado de forma fluida mediante `transition` (`property`, `duration`, `timing-function`, `delay`), aplicar transformaciones geométricas 2D (`translate`, `scale`, `rotate`) o propiedades individuales modernas sin provocar recalculos de *layout*, y optimizar el rendimiento animando solo propiedades componibles.

##### Contexto práctico
Un botón que cambia de golpe al pasar el cursor se siente rígido; pero animar `width`, `top` o `margin` obliga al navegador a recalcular toda la página cuadro a cuadro causando tirones. Aprender a transicionar `transform` y `opacity` con curvas `cubic-bezier` produce microinteracciones fluidas a 60+ fps.

##### Teoría detallada
Una **transición CSS** interpola suavemente entre el valor inicial y el nuevo valor de una propiedad cuando cambia el estado (`:hover`, `:focus-visible`, clase activa). Se declara en la **regla base** del elemento (no solo en `:hover`, para que también suavice la salida):
`transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease-out;`

El rendimiento de las animaciones depende del *pipeline* de renderizado:
- **Costosas (*Layout / Paint*)**: animar `width`, `height`, `top`, `left`, `margin` o `padding` dispara recálculo geométrico de toda la página.
- **Componibles (*Composite-only*)**: **`transform`** (`translate(x, y)`, `scale(1.05)`, `rotate(45deg)`) y **`opacity`** operan directamente en GPU sin alterar el flujo ni empujar vecinos.

Además, CSS moderno permite declarar transformaciones como **propiedades individuales independientes** (`translate: 0 -4px;`, `scale: 1.03;`, `rotate: 6deg;`) que no se sobrescriben entre sí al heredar o combinar estados.

##### Comparación / Errores comunes (`comparison`)
- **Usar `transition: all 0.3s`**: anima accidentalmente propiedades no deseadas (como `width` o cambios de tema) y penaliza rendimiento; enumera siempre las propiedades concretas (`transform`, `background-color`, `opacity`).
- **Colocar `transition` únicamente dentro de `:hover`**: el elemento entra suave pero vuelve bruscamente al quitar el cursor; la propiedad `transition` va en el selector base.
- **Sobrescribir `transform` entero al combinar estados**: si `.card` tiene `transform: rotate(2deg)` y `.card:hover` escribe `transform: scale(1.05)`, pierde la rotación; con propiedades individuales (`rotate` y `scale`) se componen limpiamente.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Regla base vs estado `:hover`**: la declaración `transition` reside en `.btn` permitiendo ida y vuelta suaves.
2. **Curvas temporales**: `linear` avanza a velocidad constante; `ease-out` / `cubic-bezier(0.22, 1, 0.36, 1)` arranca ágil y desacelera con precisión táctil.
3. **Transformación sin desplazamiento de vecinos**: `translateY(-4px)` eleva la tarjeta visualmente manteniendo intacto su espacio en el flujo.
4. **Composición con propiedades individuales**: `translate: 0 -4px` y `scale: 1.02` actúan en paralelo sin borrarse mutuamente.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u6-l3-example-1`) — Transición específica con `cubic-bezier` y `transform`**
HTML de laboratorio: `<button id="btn" class="cta-mov">Enviar</button>`
```css
.cta-mov {
  transition-property: transform, background-color;
  transition-duration: 200ms;
  transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
}

.cta-mov:hover {
  transform: translateY(-3px) scale(1.02);
}
```
`expectedOutput`:
```text
getComputedStyle('#btn').transitionProperty === 'transform, background-color'
getComputedStyle('#btn').transitionDuration === '0.2s'
ruleExists('.cta-mov:hover', 'transform') === true
```

**Ejemplo 2 (`css-u6-l3-example-2`) — Propiedades de transformación individuales (`translate`, `rotate`, `scale`)**
HTML de laboratorio: `<div id="icono" class="badge-2d" style="width: 40px; height: 40px;">★</div>`
```css
.badge-2d {
  translate: 12px -4px;
  rotate: 15deg;
  scale: 1.1;
  transition: translate 180ms ease-out, rotate 180ms ease-out;
}
```
`expectedOutput`:
```text
getComputedStyle('#icono').translate === '12px -4px'
getComputedStyle('#icono').rotate === '15deg'
getComputedStyle('#icono').scale === '1.1'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u6-l3-ex1` — Transición específica en regla base para botón**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Configurar `transition` explícita sobre propiedades seguras sin usar `all`.
   - **Enunciado**: Sobre `<button id="b" class="btn-suave">Guardar</button>`, añade en `.btn-suave` una transición de `180ms` con función `ease-out` únicamente para `transform` y `opacity`, y define `.btn-suave:hover` con `transform: translateY(-2px);`.
   - **initialCode**:
```css
.btn-suave {
  /* Transición explícita de transform y opacity */
}

.btn-suave:hover {
  /* Elevación de -2px en Y */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#b').transitionProperty === 'transform, opacity'
getComputedStyle('#b').transitionDuration === '0.18s'
ruleExists('.btn-suave:hover', 'transform') === true
```
   - **Validación**: `mustContain`: `["transition:", "transform", "opacity", "180ms", "ease-out", "translateY(-2px)"]` | `mustNotContain`: `["all"]` | `hiddenValidation`: verifica lista explícita de propiedades y regla `:hover`.
   - **hint**: `transition: transform 180ms ease-out, opacity 180ms ease-out;`.

2. **`css-u6-l3-ex2` — Desplazamiento y rotación con propiedades individuales**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Aplicar `translate`, `rotate` y `scale` independientes junto con `cubic-bezier`.
   - **Enunciado**: Sobre `<div id="ico" class="chip-mov" style="width: 48px; height: 48px;">→</div>`, define en `.chip-mov` `translate: 8px 0px;`, `rotate: 45deg;`, `scale: 1.2;` y `transition: translate 250ms cubic-bezier(0.22, 1, 0.36, 1);`.
   - **initialCode**:
```css
.chip-mov {
  /* translate, rotate, scale y transition con cubic-bezier */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#ico').translate.startsWith('8px')
getComputedStyle('#ico').rotate === '45deg'
getComputedStyle('#ico').scale === '1.2'
getComputedStyle('#ico').transitionDuration === '0.25s'
```
   - **Validación**: `mustContain`: `["translate:", "rotate: 45deg", "scale: 1.2", "cubic-bezier("]` | `mustNotContain`: `["transform:"]` | `hiddenValidation`: verifica propiedades individuales de transformación 2D.
   - **hint**: Usa `translate: 8px 0; rotate: 45deg; scale: 1.2;`.

3. **`css-u6-l3-ex3` — Optimizar transición costosa y evitar salto brusco al salir del hover**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Mover `transition` al selector base y sustituir `top` + `all` por `transform`.
   - **Enunciado**: Sobre `<div id="card" class="tarjeta-mov" style="position: relative;">Tarjeta</div>`, el código actual puso `transition: all 0.3s` dentro de `:hover` y anima `top: -6px;` provocando recalculo de layout. Muévelo al selector base `.tarjeta-mov` animando solo `transform` durante `200ms ease`, y usa `transform: translateY(-6px);` en `:hover`.
   - **initialCode**:
```css
.tarjeta-mov {
  position: relative;
  top: 0;
}

.tarjeta-mov:hover {
  top: -6px;
  transition: all 0.3s;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#card').transitionProperty === 'transform'
getComputedStyle('#card').transitionDuration === '0.2s'
ruleExists('.tarjeta-mov:hover', 'transform') === true
```
   - **Validación**: `mustContain`: `["transition: transform 200ms ease", "translateY(-6px)"]` | `mustNotContain`: `["all", "top: -6px"]` | `hiddenValidation`: verifica que la transición viva en la regla base y use solo `transform`.
   - **hint**: Quita `transition` y `top: -6px` de `:hover` y declara `transition: transform 200ms ease;` en `.tarjeta-mov`.

4. **`css-u6-l3-ex4` — Tarjeta interactiva componible con elevación en hover y foco**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Aplicar la misma transición fluida tanto a `:hover` como a `:focus-visible` usando `transform` y `opacity`.
   - **Enunciado**: Sobre `<a id="enlace" class="card-link" href="#">Explorar</a>`, estiliza `.card-link` con `display: inline-block;`, `opacity: 0.9;`, `transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;`. En `.card-link:is(:hover, :focus-visible)`, aplica `transform: translateY(-4px) scale(1.03);` y `opacity: 1;`.
   - **initialCode**:
```css
.card-link {
  /* inline-block, opacity 0.9 y transition específica */
}

/* :is(:hover, :focus-visible) con transform y opacity 1 */
```
   - **expectedOutput**:
```text
getComputedStyle('#enlace').display === 'inline-block'
getComputedStyle('#enlace').opacity === '0.9'
getComputedStyle('#enlace').transitionProperty === 'transform, opacity'
ruleExists('.card-link:is(:hover, :focus-visible)', 'transform') === true
```
   - **Validación**: `mustContain`: `[":is(:hover, :focus-visible)", "translateY(-4px)", "scale(1.03)", "cubic-bezier("]` | `mustNotContain`: `["all"]` | `hiddenValidation`: verifica agrupación accesible de hover y foco con transición componible.
   - **hint**: Agrupa ambos estados en un solo selector con `.card-link:is(:hover, :focus-visible)`.

---

#### Lección U6-L04: Animaciones con `@keyframes` y accesibilidad de movimiento (`prefers-reduced-motion: reduce`)

- **Código**: `U6-L04`
- **Título**: Animaciones con `@keyframes` y accesibilidad de movimiento (`prefers-reduced-motion: reduce`)
- **xpReward**: 240
- **Duración estimada**: 16 min
- **Prerequisito**: `U6-L03`

##### Objetivo pedagógico
Construir animaciones multipaso y ciclos continuos con `@keyframes` y `animation` (`name`, `duration`, `timing-function`, `iteration-count`, `fill-mode`), y respetar obligatoriamente la preferencia del sistema operativo mediante `@media (prefers-reduced-motion: reduce)` para prevenir mareos o fatiga vestibular.

##### Contexto práctico
Indicadores de carga discretos, entradas suaves de modales o destellos de progreso requieren `@keyframes` para ejecutarse sin depender de un cambio de `:hover`. Sin embargo, usuarios con trastornos vestibulares configuran en su sistema la reducción de movimiento: ignorar `@media (prefers-reduced-motion: reduce)` convierte una animación decorativa en una barrera de accesibilidad.

##### Teoría detallada
Una animación CSS consta de dos piezas:
1. **La línea de tiempo `@keyframes nombre`**: define estados en porcentajes (`0%` / `from`, `50%`, `100%` / `to`) animando preferiblemente propiedades componibles (`transform`, `opacity`):
```css
@keyframes aparecer {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
```
2. **La aplicación mediante `animation`** en el elemento:
   - `animation-name: aparecer;`
   - `animation-duration: 300ms;`
   - `animation-timing-function: ease-out;`
   - `animation-iteration-count: 1;` (o `infinite` en indicadores continuos)
   - `animation-fill-mode: both;` (`forwards` conserva el estado final `to`; `both` además aplica `from` durante cualquier `animation-delay`).

**Accesibilidad obligatoria (`prefers-reduced-motion: reduce`)**:
Siempre incluye una consulta de movimiento reducido que desactive o sustituya desplazamientos amplios y giros continuos por transiciones instantáneas o sutiles de opacidad:
```css
@media (prefers-reduced-motion: reduce) {
  .animado {
    animation-duration: 0.01ms;
    animation-iteration-count: 1;
    transition-duration: 0.01ms;
  }
}
```
Usar `0.01ms` y `iteration-count: 1` (en lugar de `animation: none` indiscriminado) permite que eventos JS `animationend` sigan disparándose si la aplicación depende de ellos, mientras elimina todo movimiento visual.

##### Comparación / Errores comunes (`comparison`)
- **Olvidar `animation-fill-mode: forwards` o `both` en animaciones de entrada**: al terminar `aparecer`, el elemento vuelve bruscamente a su estado original sin transformar.
- **Animar `left` o `margin-left` dentro de `@keyframes`**: fuerza recalculo de *layout* en cada fotograma; usa `transform: translateX(...)`.
- **Omitir `@media (prefers-reduced-motion: reduce)`**: expone a usuarios sensibles al movimiento a animaciones infinitas no solicitadas.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Fotogramas clave (`0%` → `50%` → `100%`)**: el motor interpola `opacity` y `transform` a lo largo de la duración definida.
2. **Efecto de `fill-mode: forwards`**: al finalizar el último fotograma (`100%`), la caja retiene `opacity: 1` en lugar de saltar atrás.
3. **Ciclo `infinite` + `alternate`**: un punto indicador pulsa suavemente entre `scale(1)` y `scale(1.15)` ida y vuelta.
4. **Activación de `prefers-reduced-motion: reduce`**: la media query sobrescribe `animation-duration` a `0.01ms` deteniendo el desplazamiento sin romper el estado final visible.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u6-l4-example-1`) — Entrada suave con `fill-mode: both` y salvaguarda accesible**
HTML de laboratorio: `<div id="toast" class="notificacion">Guardado</div>`
```css
@keyframes entrar {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.notificacion {
  animation: entrar 280ms ease-out both;
}

@media (prefers-reduced-motion: reduce) {
  .notificacion {
    animation-duration: 0.01ms;
  }
}
```
`expectedOutput`:
```text
getComputedStyle('#toast').animationName === 'entrar'
getComputedStyle('#toast').animationFillMode === 'both'
mediaRuleExists('(prefers-reduced-motion: reduce)') === true
```

**Ejemplo 2 (`css-u6-l4-example-2`) — Indicador continuo alternado con pausa accesible**
HTML de laboratorio: `<span id="pulso" class="indicador">●</span>`
```css
@keyframes latido {
  0% { transform: scale(1); opacity: 0.7; }
  100% { transform: scale(1.2); opacity: 1; }
}

.indicador {
  display: inline-block;
  animation: latido 900ms ease-in-out infinite alternate;
}

@media (prefers-reduced-motion: reduce) {
  .indicador {
    animation: none;
  }
}
```
`expectedOutput`:
```text
getComputedStyle('#pulso').animationName === (prefersReducedMotion ? 'none' : 'latido')
getComputedStyle('#pulso').animationDirection === (prefersReducedMotion ? 'normal' : 'alternate')
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u6-l4-ex1` — Definir `@keyframes` de entrada con opacidad**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Crear un bloque `@keyframes` y asociarlo con `animation` y `forwards`.
   - **Enunciado**: Sobre `<div id="panel" class="fade-in">Bienvenido</div>`, crea `@keyframes desvanecer` desde `opacity: 0` hasta `opacity: 1` y aplícalo a `.fade-in` con duración `300ms`, curva `ease` y `fill-mode: forwards`.
   - **initialCode**:
```css
/* @keyframes desvanecer */

.fade-in {
  /* animation con forwards */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#panel').animationName === 'desvanecer'
getComputedStyle('#panel').animationDuration === '0.3s'
getComputedStyle('#panel').animationFillMode === 'forwards'
```
   - **Validación**: `mustContain`: `["@keyframes desvanecer", "forwards", "300ms"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica nombre, duración y retención final `forwards`.
   - **hint**: `animation: desvanecer 300ms ease forwards;`.

2. **`css-u6-l4-ex2` — Rotación continua de cargador con `linear` e `infinite`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Configurar animaciones continuas uniformes usando `transform: rotate()`.
   - **Enunciado**: Sobre `<div id="spin" class="spinner" style="width: 32px; height: 32px;">↻</div>`, define `@keyframes girar` desde `transform: rotate(0deg)` hasta `transform: rotate(360deg)` y aplícalo a `.spinner` durante `1s` con `linear` e `infinite`, incluyendo `@media (prefers-reduced-motion: reduce)` que establezca `animation-duration: 0.01ms; animation-iteration-count: 1;`.
   - **initialCode**:
```css
/* @keyframes girar */

.spinner {
  /* animation continua linear */
}

/* Salvaguarda prefers-reduced-motion */
```
   - **expectedOutput**:
```text
getComputedStyle('#spin').animationName === 'girar'
getComputedStyle('#spin').animationTimingFunction === 'linear'
getComputedStyle('#spin').animationIterationCount === (prefersReducedMotion ? '1' : 'infinite')
mediaRuleExists('(prefers-reduced-motion: reduce)') === true
```
   - **Validación**: `mustContain`: `["@keyframes girar", "rotate(360deg)", "linear", "infinite", "@media (prefers-reduced-motion: reduce)"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica rotación continua y reducción accesible de movimiento.
   - **hint**: `animation: girar 1s linear infinite;` y dentro de `@media (prefers-reduced-motion: reduce)` fija duración e iteraciones mínimas.

3. **`css-u6-l4-ex3` — Corregir animación que salta al terminar y no respeta movimiento reducido**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar la pérdida del estado final (`fill-mode`) y añadir `@media (prefers-reduced-motion: reduce)`.
   - **Enunciado**: Sobre `<div id="alerta" class="deslizar">Actualizado</div>`, `@keyframes subir` lleva el elemento a `opacity: 1; transform: translateY(0);`, pero como `.deslizar` omite `both` (o `forwards`) y carece de salvaguarda de movimiento reducido, falla en accesibilidad y retención. Añade `both` en `animation` y agrega la regla `@media (prefers-reduced-motion: reduce)` poniendo `animation: none;` en `.deslizar`.
   - **initialCode**:
```css
@keyframes subir {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

.deslizar {
  animation: subir 350ms ease-out;
}
```
   - **expectedOutput**:
```text
getComputedStyle('#alerta').animationFillMode === (prefersReducedMotion ? 'none' : 'both')
mediaRuleExists('(prefers-reduced-motion: reduce)') === true
```
   - **Validación**: `mustContain`: `["both", "@media (prefers-reduced-motion: reduce)", "animation: none"]` | `mustNotContain`: `[]` | `hiddenValidation`: comprueba retención de estado final y regla media de accesibilidad.
   - **hint**: Agrega `both` al final de `animation: subir 350ms ease-out both;` y la media query debajo.

4. **`css-u6-l4-ex4` — Banner animado con retardo seguro (`both`) y reducción global**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Coordinar `animation-delay` con `fill-mode: both` y política de reducción accesible.
   - **Enunciado**: Sobre `<section id="hero" class="hero-in"><h1>Lanzamiento</h1></section>`, define `@keyframes revelar` (`0% { opacity: 0; transform: translateY(12px); } 100% { opacity: 1; transform: translateY(0); }`), aplica a `.hero-in` `animation: revelar 400ms cubic-bezier(0.22, 1, 0.36, 1) 150ms both;` y añade `@media (prefers-reduced-motion: reduce)` con `*, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }`.
   - **initialCode**:
```css
/* @keyframes revelar */

.hero-in {
  /* animation con 150ms de delay y fill-mode both */
}

/* Política global prefers-reduced-motion */
```
   - **expectedOutput**:
```text
getComputedStyle('#hero').animationName === 'revelar'
getComputedStyle('#hero').animationDelay === '0.15s'
getComputedStyle('#hero').animationFillMode === 'both'
mediaRuleExists('(prefers-reduced-motion: reduce)') === true
```
   - **Validación**: `mustContain`: `["@keyframes revelar", "150ms", "both", "@media (prefers-reduced-motion: reduce)"]` | `mustNotContain`: `["left:", "margin-top:"]` | `hiddenValidation`: verifica retardo, `both` y protección global de accesibilidad vestibular.
   - **hint**: El orden estándar del shorthand es `name duration timing-function delay fill-mode`.

---

#### Examen de la Unidad 6: Posicionamiento, responsive y movimiento

- **Código**: `EXAM-U6`
- **Título**: Examen de la Unidad 6: Posicionamiento, responsive y movimiento
- **passingScore**: 70
- **xpReward**: 300
- **Prerequisito**: `U6-L04`

##### Parte 1 — Teoría (6 preguntas únicas)

1. **`css-u6-q1`** *(Tema: Posicionamiento `absolute` y referencia)*
   - **Enunciado**: Un icono tiene `position: absolute; top: 0; right: 0;`. Si ninguno de sus ancestros tiene `position` distinto de `static`, ¿respecto a qué se posicionará?
   - **Opciones**:
     - `A`: Respecto a su padre inmediato `<div>` automáticamente.
     - `B`: Respecto al bloque contenedor inicial (raíz del documento / *viewport*).
     - `C`: No se renderiza hasta añadir `z-index`.
     - `D`: Permanece en el flujo normal como `relative`.
   - **Respuesta correcta**: `B`
   - **Explicación**: `position: absolute` busca hacia arriba el ancestro posicionado más cercano; si ninguno lo es, ancla al bloque contenedor inicial.

2. **`css-u6-q2`** *(Tema: Contextos de apilamiento)*
   - **Enunciado**: `.panel-a` tiene `position: relative; z-index: 1;` y dentro contiene `.tooltip` con `z-index: 9999;`. Su hermano `.panel-b` tiene `position: relative; z-index: 2;`. ¿Qué elemento queda arriba si se solapan?
   - **Opciones**:
     - `A`: `.tooltip`, porque `9999` es mayor que `2`.
     - `B`: Ambos se mezclan al 50% de opacidad.
     - `C`: `.panel-b`, porque `.tooltip` está encerrado dentro del contexto de apilamiento de `.panel-a` (`z-index: 1`).
     - `D`: Depende únicamente de quién tenga mayor `width`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Todo `z-index` interior se evalúa únicamente frente a hermanos de su propio contexto; entre contextos padre (`1` vs `2`), gana `2`.

3. **`css-u6-q3`** *(Tema: Requisitos de `@container`)*
   - **Enunciado**: ¿Qué regla debe declararse en el ancestro para poder usar `@container (min-width: 400px)` sobre un componente hijo?
   - **Opciones**:
     - `A`: `display: container`
     - `B`: `container-type: inline-size`
     - `C`: `position: relative`
     - `D`: `box-sizing: container-box`
   - **Respuesta correcta**: `B`
   - **Explicación**: `container-type: inline-size` habilita el seguimiento de ancho en línea del contenedor para que las consultas `@container` de sus descendientes se evalúen.

4. **`css-u6-q4`** *(Tema: Rendimiento en transiciones)*
   - **Enunciado**: ¿Qué par de propiedades puede animar el navegador directamente en fase de composición (*composite*) sin recalcular el diseño (*layout*) de elementos vecinos?
   - **Opciones**:
     - `A`: `width` y `height`
     - `B`: `margin-top` y `padding-left`
     - `C`: `top` y `border-width`
     - `D`: `transform` y `opacity`
   - **Respuesta correcta**: `D`
   - **Explicación**: `transform` y `opacity` no alteran la geometría del flujo del documento y pueden acelerarse en GPU sin disparar *reflow*.

5. **`css-u6-q5`** *(Tema: Propiedades individuales de transformación)*
   - **Enunciado**: ¿Qué ventaja aporta escribir `translate: 0 -4px;` y `scale: 1.05;` por separado frente a combinar todo en `transform`?
   - **Opciones**:
     - `A`: Permite modificar solo una transformación en `:hover` o en clases auxiliares sin sobrescribir ni borrar la otra.
     - `B`: Funciona también en elementos con `display: none`.
     - `C`: Desactiva automáticamente `prefers-reduced-motion`.
     - `D`: Sustituye por completo a CSS Grid.
   - **Respuesta correcta**: `A`
   - **Explicación**: Las propiedades individuales (`translate`, `rotate`, `scale`) son independientes en cascada, evitando tener que repetir toda la cadena de `transform`.

6. **`css-u6-q6`** *(Tema: Accesibilidad de `@keyframes`)*
   - **Enunciado**: ¿Por qué es buena práctica incluir `@media (prefers-reduced-motion: reduce)` junto a cualquier animación o transición amplia?
   - **Opciones**:
     - `A`: Para acelerar la carga de fuentes web.
     - `B`: Para respetar la configuración del sistema de usuarios sensibles al movimiento o con trastornos vestibulares, reduciendo o eliminando desplazamientos y giros.
     - `C`: Porque CSS prohíbe `@keyframes` sin esa regla.
     - `D`: Para cambiar automáticamente al modo oscuro.
   - **Respuesta correcta**: `B`
   - **Explicación**: Respetar `prefers-reduced-motion: reduce` evita incomodidad física, mareos o distracción severa en personas que han solicitado reducir movimiento en su dispositivo.

##### Parte 2 — Práctica (3 retos integradores)

1. **`css-u6-p1` — Tarjeta con etiqueta anclada y contexto aislado**
   - **Enunciado**: Sobre `<article id="item" class="producto" style="width: 220px; height: 140px;"><span id="tag" class="nuevo" style="width: 50px; height: 24px;">Top</span><div id="capa" class="sombra"></div></article>`, configura `.producto` con `position: relative; isolation: isolate;`, `.nuevo` con `position: absolute; top: 8px; right: 8px; z-index: 2;`, y `.sombra` con `position: absolute; inset: 0; z-index: 1;`.
   - **initialCode**:
```css
/* Configura .producto, .nuevo y .sombra */
```
   - **expectedOutput**:
```text
getComputedStyle('#item').isolation === 'isolate'
getBoundingClientRect('#tag').top === 8
getBoundingClientRect('#tag').right === 212
getBoundingClientRect('#capa').width === 220
Number(getComputedStyle('#tag').zIndex) > Number(getComputedStyle('#capa').zIndex)
```
   - **Validación**: `mustContain`: `["position: relative", "isolation: isolate", "position: absolute", "inset: 0"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica anclaje absoluto, cobertura `inset` y orden de capas.
   - **hint**: `220 - 8 = 212` en el borde derecho de `#tag`.

2. **`css-u6-p2` — Tarjeta con `@container` que cambia a horizontal**
   - **Enunciado**: Sobre `<div class="caja-estrecha" style="width: 260px;"><div id="w1" class="banner"><span>Ico</span><span>Txt</span></div></div><div class="caja-ancha" style="width: 460px;"><div id="w2" class="banner"><span>Ico</span><span>Txt</span></div></div>`, declara `container-type: inline-size;` en ambas cajas envolventes, haz `.banner` flex en `column` con `gap: 12px`, y dentro de `@container (min-width: 380px)` cámbialo a `flex-direction: row` y `align-items: center`.
   - **initialCode**:
```css
/* Contenedores, .banner base y @container */
```
   - **expectedOutput**:
```text
getComputedStyle('#w1').flexDirection === 'column'
getComputedStyle('#w2').flexDirection === 'row'
getComputedStyle('#w2').alignItems === 'center'
```
   - **Validación**: `mustContain`: `["container-type: inline-size", "@container (min-width: 380px)", "flex-direction: row"]` | `mustNotContain`: `["@media"]` | `hiddenValidation`: comprueba comportamiento simultáneo distinto según el contenedor padre.
   - **hint**: Agrupa `.caja-estrecha, .caja-ancha { container-type: inline-size; }`.

3. **`css-u6-p3` — Entrada animada con `@keyframes`, hover componible y `prefers-reduced-motion`**
   - **Enunciado**: Sobre `<button id="accion" class="cta">Continuar</button>`, crea `@keyframes aparecer` (`from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); }`), aplica a `.cta` `animation: aparecer 250ms ease-out both;` y `transition: transform 180ms ease-out;`, en `.cta:hover` pon `transform: scale(1.04);`, y agrega `@media (prefers-reduced-motion: reduce)` desactivando animación y transición en `.cta` (`animation: none; transition: none;`).
   - **initialCode**:
```css
/* @keyframes aparecer, .cta, .cta:hover y prefers-reduced-motion */
```
   - **expectedOutput**:
```text
getComputedStyle('#accion').animationName === (prefersReducedMotion ? 'none' : 'aparecer')
getComputedStyle('#accion').transitionProperty === (prefersReducedMotion ? 'none' : 'transform')
ruleExists('.cta:hover', 'transform') === true
mediaRuleExists('(prefers-reduced-motion: reduce)') === true
```
   - **Validación**: `mustContain`: `["@keyframes aparecer", "both", "transition: transform", "scale(1.04)", "@media (prefers-reduced-motion: reduce)"]` | `mustNotContain`: `["all"]` | `hiddenValidation`: comprueba retención inicial/final, transición componible y salvaguarda accesible.
   - **hint**: Incluye `both` en `animation` y limita `transition` únicamente a `transform`.

---

### Unidad 7: Arquitectura CSS moderna sin frameworks (`arquitectura-css-avanzada`)

#### Lección U7-L01: Capas de cascada `@layer` y selector relacional `:has()`

- **Código**: `U7-L01`
- **Título**: Capas de cascada `@layer` y selector relacional `:has()`
- **xpReward**: 250
- **Duración estimada**: 16 min
- **Prerequisito**: `U6-L04` (+ Examen U6)

##### Objetivo pedagógico
Organizar hojas de estilo escalables declarando explícitamente el orden de precedencia mediante `@layer` para eliminar conflictos de especificidad, y seleccionar contenedores padres o hermanos previos según el estado de sus descendientes utilizando el selector relacional `:has()`.

##### Contexto práctico
En proyectos medianos sin frameworks externos, mantener orden entre estilos base, componentes y utilidades evita las peleas de selectores largos o `!important`. A su vez, `:has()` permite que una tarjeta cambie su borde si contiene una imagen, o que un formulario resalte un grupo cuando un campo hijo es inválido, todo con CSS puro sin JavaScript.

##### Teoría detallada
**Capas de cascada (`@layer`)**:
Permiten definir explícitamente la prioridad entre bloques enteros de estilos **por encima de la especificidad individual de cada selector**:
```css
@layer reset, base, componentes, utilidades;
```
En ese orden declarado al inicio del archivo, cualquier regla dentro de `@layer utilidades` vencerá automáticamente a una regla dentro de `@layer componentes`, incluso si la regla en `componentes` tiene mayor especificidad (por ejemplo `#panel .btn` en `base` pierde frente a `.oculto` en `utilidades`). Nota importante: **los estilos escritos fuera de cualquier `@layer` (no encapsulados) tienen mayor prioridad** que cualquier `@layer` normal.

**Selector relacional `:has()` (el "selector de padre")**:
Evalúa si un elemento contiene al menos un descendiente o hermano posterior que coincida con el selector interno:
- `.tarjeta:has(img)`: selecciona toda `.tarjeta` que contenga una etiqueta `<img>`.
- `.campo:has(input:invalid)`: estiliza el contenedor `.campo` completo cuando su `<input>` interior falla validación.
- `h2:has(+ p)`: selecciona un `<h2>` solo si va seguido inmediatamente por un `<p>`.

##### Comparación / Errores comunes (`comparison`)
- **Esperar que `@layer base` venza a una regla sin capa**: en la cascada CSS, las declaraciones fuera de `@layer` siempre superan a las capas explícitas (salvo `!important`).
- **Declarar `@layer` sin orden inicial**: si defines `@layer componentes { ... }` y luego `@layer base { ... }` sin haber fijado el orden al principio (`@layer base, componentes;`), el último bloque gana el orden de capas.
- **Usar `:has()` esperando anidar `:has()` dentro de otro `:has()`**: CSS prohíbe `:has(:has(...))` por rendimiento; combina selectores simples o descendientes directos dentro de un único `:has()`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Declaración de orden `@layer reset, base, utilidades;`**: establece una jerarquía de tres pisos donde `utilidades` domina a `base` y `reset`.
2. **Inversión controlada de especificidad**: `#app .titulo` dentro de `@layer base` cede frente a `.texto-rojo` dentro de `@layer utilidades`.
3. **Evaluación hacia arriba con `:has()`**: el motor detecta `<input type="checkbox" checked>` dentro de `.fila-tarea` y aplica fondo verde al padre `.fila-tarea`.
4. **Combinación con combinador hermano**: `.grupo:has(> .badge-error)` resalta únicamente los grupos que tienen un hijo directo de error.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u7-l1-example-1`) — Jerarquía limpia con `@layer base, utilidades;`**
HTML de laboratorio: `<section id="panel"><p id="msg" class="texto texto-verde">Estado</p></section>`
```css
@layer base, utilidades;

@layer base {
  #panel .texto {
    color: rgb(100, 116, 139);
  }
}

@layer utilidades {
  .texto-verde {
    color: rgb(22, 163, 74);
  }
}
```
`expectedOutput`:
```text
getComputedStyle('#msg').color === 'rgb(22, 163, 74)'
```

**Ejemplo 2 (`css-u7-l1-example-2`) — Estilizar tarjeta padre con `:has()` según su contenido**
HTML de laboratorio: `<article id="c-img" class="card"><img src="a.png" alt=""><p>Con foto</p></article><article id="c-txt" class="card"><p>Solo texto</p></article>`
```css
.card {
  border: 2px solid rgb(203, 213, 225);
}

.card:has(img) {
  border-color: rgb(37, 99, 235);
}
```
`expectedOutput`:
```text
getComputedStyle('#c-img').borderTopColor === 'rgb(37, 99, 235)'
getComputedStyle('#c-txt').borderTopColor === 'rgb(203, 213, 225)'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u7-l1-ex1` — Ordenar capas `@layer base, componentes, utilidades`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Declarar el orden de capas para que una clase utilitaria sobrescriba a un selector más específico de componente.
   - **Enunciado**: Sobre `<div id="caja" class="card fondo-alerta">Aviso</div>`, declara `@layer base, componentes, utilidades;`, pon `.card#caja { background-color: #f8fafc; }` en `@layer componentes` y `.fondo-alerta { background-color: rgb(254, 226, 226); }` en `@layer utilidades`.
   - **initialCode**:
```css
/* Declara orden de capas, @layer componentes y @layer utilidades */
```
   - **expectedOutput**:
```text
getComputedStyle('#caja').backgroundColor === 'rgb(254, 226, 226)'
```
   - **Validación**: `mustContain`: `["@layer base, componentes, utilidades", "@layer componentes", "@layer utilidades"]` | `mustNotContain`: `["!important"]` | `hiddenValidation`: comprueba que `.fondo-alerta` venza a `.card#caja` por jerarquía de capa.
   - **hint**: El orden inicial `@layer base, componentes, utilidades;` va en la primera línea antes de los bloques `@layer`.

2. **`css-u7-l1-ex2` — Resaltar contenedor de formulario con `:has(input:checked)`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Seleccionar un ancestro en función del estado de un hijo interactivo con `:has()`.
   - **Enunciado**: Sobre `<label id="op1" class="opcion"><input type="checkbox" checked>Activar</label><label id="op2" class="opcion"><input type="checkbox">Opcional</label>`, define `.opcion` con `border: 2px solid rgb(203, 213, 225);` y `.opcion:has(input:checked)` con `border-color: rgb(22, 163, 74); background-color: rgb(240, 253, 244);`.
   - **initialCode**:
```css
.opcion {
  /* Borde base */
}

/* Regla :has(input:checked) */
```
   - **expectedOutput**:
```text
getComputedStyle('#op1').borderTopColor === 'rgb(22, 163, 74)'
getComputedStyle('#op1').backgroundColor === 'rgb(240, 253, 244)'
getComputedStyle('#op2').borderTopColor === 'rgb(203, 213, 225)'
```
   - **Validación**: `mustContain`: `[".opcion:has(input:checked)"]` | `mustNotContain`: `["#op1", "#op2"]` | `hiddenValidation`: verifica cambio visual únicamente en la etiqueta cuyo checkbox está marcado.
   - **hint**: Usa `.opcion:has(input:checked) { ... }`.

3. **`css-u7-l1-ex3` — Corregir conflicto de orden en `@layer` y estilos sin capa**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Diagnosticar por qué una regla fuera de capa o declarada al revés anula una capa superior.
   - **Enunciado**: Sobre `<button id="b" class="btn btn-primario">Enviar</button>`, alguien escribió `.btn` fuera de `@layer` (ganando siempre a `@layer`) y declaró `@layer utilidades, componentes;` al revés. Encapsula `.btn` dentro de `@layer componentes` y corrige la línea inicial a `@layer base, componentes, utilidades;` para que `.btn-primario` (en `utilidades`) aplique fondo `rgb(37, 99, 235)`.
   - **initialCode**:
```css
@layer utilidades, componentes;

.btn {
  background-color: #e2e8f0;
}

@layer utilidades {
  .btn-primario {
    background-color: #2563eb;
  }
}
```
   - **expectedOutput**:
```text
getComputedStyle('#b').backgroundColor === 'rgb(37, 99, 235)'
```
   - **Validación**: `mustContain`: `["@layer base, componentes, utilidades", "@layer componentes"]` | `mustNotContain`: `["@layer utilidades, componentes"]` | `hiddenValidation`: verifica que todas las reglas pertenezcan a capas ordenadas y venza `.btn-primario`.
   - **hint**: Mueve `.btn { ... }` dentro de `@layer componentes { ... }` y ordena `@layer base, componentes, utilidades;`.

4. **`css-u7-l1-ex4` — Arquitectura por capas con diseño adaptativo vía `:has()`**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Combinar `@layer` con `:has(> .alerta)` y `:has(+ p)` en una retícula de tarjetas.
   - **Enunciado**: Sobre `<section class="panel"><div id="g1" class="bloque"><h3 id="t1">Título</h3><p>Texto</p></div><div id="g2" class="bloque"><h3 id="t2">Sin párrafo</h3><span class="alerta">Error</span></div></section>`, declara `@layer base, componentes, estados;`. En `@layer componentes`, da a `.bloque` `border: 2px solid rgb(203, 213, 225);` y a `h3:has(+ p)` `color: rgb(30, 64, 175);`. En `@layer estados`, estiliza `.bloque:has(> .alerta)` con `border-color: rgb(220, 38, 38);`.
   - **initialCode**:
```css
/* @layer base, componentes, estados; */
/* @layer componentes: .bloque y h3:has(+ p) */
/* @layer estados: .bloque:has(> .alerta) */
```
   - **expectedOutput**:
```text
getComputedStyle('#t1').color === 'rgb(30, 64, 175)'
getComputedStyle('#t2').color !== 'rgb(30, 64, 175)'
getComputedStyle('#g1').borderTopColor === 'rgb(203, 213, 225)'
getComputedStyle('#g2').borderTopColor === 'rgb(220, 38, 38)'
```
   - **Validación**: `mustContain`: `["@layer base, componentes, estados", "h3:has(+ p)", ".bloque:has(> .alerta)"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica detección de hermano posterior en `h3` y de hijo directo `.alerta` en `.bloque`.
   - **hint**: `h3:has(+ p)` solo coincide con `#t1` porque `#t2` va seguido de `<span>`, no de `<p>`.

---

#### Lección U7-L02: Estados accesibles y usabilidad táctil (`:focus-visible`, área mínima `44px`, `forced-colors` y propiedades lógicas `padding-inline`/`margin-block`)

- **Código**: `U7-L02`
- **Título**: Estados accesibles y usabilidad táctil (`:focus-visible`, área mínima `44px`, `forced-colors` y propiedades lógicas `padding-inline`/`margin-block`)
- **xpReward**: 250
- **Duración estimada**: 16 min
- **Prerequisito**: `U7-L01`

##### Objetivo pedagógico
Garantizar interfaces utilizables con teclado, pantalla táctil, modos de alto contraste del sistema (`forced-colors: active`) e idiomas de distinta dirección de escritura mediante propiedades lógicas (`inline`/`block`), anillos de foco transparentes compatibles y objetivos interactivos de al menos `44px`.

##### Contexto práctico
Un enlace diminuto de `20×20px` es casi imposible de pulsar en un teléfono, quitar `outline: none` deja a ciegas a quien navega con teclado y usar `background-color` sin `border` desaparece por completo bajo el modo de alto contraste de Windows (`forced-colors`). Construir CSS accesible por defecto evita excluir usuarios.

##### Teoría detallada
Cuatro prácticas de ingeniería CSS garantizan usabilidad universal:
1. **Áreas táctiles mínimas (`>= 44px`)**: botones, enlaces de acción y controles interactivos deben alcanzar al menos `min-width: 44px; min-height: 44px;` (o suficiente `padding-block` / `padding-inline` + `line-height`) para cumplir criterios cómodos de puntero y tacto.
2. **Foco accesible compatible con alto contraste**: nunca uses `outline: none` sin reemplazo. Emplea `:focus-visible { outline: 3px solid rgb(37 99 235); outline-offset: 2px; }`. Bajo `@media (forced-colors: active)`, el sistema reemplaza colores de fondo; por eso `outline` o `border: 2px solid transparent;` aseguran que los botones sigan teniendo contorno visible usando palabras clave del sistema como `Highlight` o `CanvasText`.
3. **Propiedades lógicas (`inline` / `block`)**: en lugar de atar estilos a direcciones físicas (`left`, `right`, `top`, `bottom`), CSS moderno expresa ejes relativos al flujo de escritura:
   - `padding-inline` / `margin-inline` (equivalente a izquierda/derecha en idiomas LTR/RTL).
   - `padding-block` / `margin-block` (equivalente a arriba/abajo en escritura horizontal).
   - `border-inline-start` (borde inicial que se adapta automáticamente a idiomas de derecha a izquierda como árabe o hebreo).

##### Comparación / Errores comunes (`comparison`)
- **Eliminar el contorno con `outline: none` y sustituirlo solo por `box-shadow`**: en modo `forced-colors: active`, el sistema elimina `box-shadow` y el usuario pierde completamente el indicador de foco; mantén siempre `outline` (aunque sea `outline: 2px solid transparent` en reposo o `outline: 3px solid` en `:focus-visible`).
- **Crear botones de `height: 28px` en barras de navegación móviles**: dificulta el toque preciso y provoca pulsaciones erróneas.
- **Usar `border-left` en tarjetas traducibles a RTL**: la barra lateral queda del lado equivocado; `border-inline-start` invierte el lado automáticamente según `dir="rtl"`.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Objetivo táctil `44×44px`**: un botón con `min-width: 44px; min-height: 44px; display: inline-flex; align-items: center; justify-content: center;` supera la zona mínima de impacto táctil.
2. **Anillo `:focus-visible`**: separa `2px` el contorno respecto al borde con `outline-offset: 2px` para no tapar el botón.
3. **Propiedades lógicas en `dir="rtl"`**: al cambiar el atributo HTML a `dir="rtl"`, `border-inline-start` y `padding-inline-start` saltan automáticamente del borde izquierdo al derecho.
4. **Modo `forced-colors: active`**: los fondos personalizados se neutralizan al color del sistema (`Canvas`), pero el `border` y `outline` conservan límites claros con `Highlight`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u7-l2-example-1`) — Botón táctil `>= 44px` con foco y respaldo `forced-colors`**
HTML de laboratorio: `<button id="b-acc" class="btn-accesible">✕</button>`
```css
.btn-accesible {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding-inline: 12px;
  border: 2px solid transparent;
}

.btn-accesible:focus-visible {
  outline: 3px solid rgb(37, 99, 235);
  outline-offset: 2px;
}

@media (forced-colors: active) {
  .btn-accesible:focus-visible {
    outline-color: Highlight;
  }
}
```
`expectedOutput`:
```text
getBoundingClientRect('#b-acc').width >= 44
getBoundingClientRect('#b-acc').height >= 44
ruleExists('.btn-accesible:focus-visible', 'outline-offset') === true
mediaRuleExists('(forced-colors: active)') === true
```

**Ejemplo 2 (`css-u7-l2-example-2`) — Propiedades lógicas adaptándose a `dir="rtl"`**
HTML de laboratorio: `<blockquote id="q-ltr" class="cita" dir="ltr">Texto</blockquote><blockquote id="q-rtl" class="cita" dir="rtl">نص</blockquote>`
```css
.cita {
  margin-block: 16px;
  padding-inline-start: 16px;
  border-inline-start: 4px solid rgb(37, 99, 235);
}
```
`expectedOutput`:
```text
getComputedStyle('#q-ltr').borderLeftWidth === '4px'
getComputedStyle('#q-ltr').borderRightWidth === '0px'
getComputedStyle('#q-rtl').borderRightWidth === '4px'
getComputedStyle('#q-rtl').borderLeftWidth === '0px'
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u7-l2-ex1` — Garantizar área táctil mínima de `44px` en enlaces e iconos**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Asegurar dimensiones mínimas accesibles con `inline-flex`, `min-width` y `min-height`.
   - **Enunciado**: Sobre `<a id="icono-link" class="icon-btn" href="#">+</a>`, estiliza `.icon-btn` con `display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; box-sizing: border-box;`.
   - **initialCode**:
```css
.icon-btn {
  /* Garantiza objetivo táctil mínimo 44x44px */
}
```
   - **expectedOutput**:
```text
getBoundingClientRect('#icono-link').width >= 44
getBoundingClientRect('#icono-link').height >= 44
getComputedStyle('#icono-link').display === 'inline-flex'
```
   - **Validación**: `mustContain`: `["min-width: 44px", "min-height: 44px", "inline-flex"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica dimensiones computadas iguales o mayores a `44×44px`.
   - **hint**: Añade `display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px;`.

2. **`css-u7-l2-ex2` — Espaciado con propiedades lógicas `padding-inline` y `margin-block`**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Sustituir propiedades físicas por equivalentes lógicos independientes de dirección de escritura.
   - **Enunciado**: Sobre `<aside id="nota" class="callout" dir="rtl">Aviso</aside>`, aplica `padding-inline: 20px;`, `padding-block: 12px;`, `margin-block: 16px;` y `border-inline-start: 4px solid rgb(2, 132, 199);` sin usar `left`/`right`/`top`/`bottom`.
   - **initialCode**:
```css
.callout {
  /* Usa únicamente propiedades lógicas */
}
```
   - **expectedOutput**:
```text
getComputedStyle('#nota').paddingLeft === '20px'
getComputedStyle('#nota').paddingTop === '12px'
getComputedStyle('#nota').marginTop === '16px'
getComputedStyle('#nota').borderRightWidth === '4px'
```
   - **Validación**: `mustContain`: `["padding-inline: 20px", "padding-block: 12px", "margin-block: 16px", "border-inline-start:"]` | `mustNotContain`: `["padding-left", "padding-top", "margin-top", "border-left", "border-right"]` | `hiddenValidation`: comprueba adaptación real a `dir="rtl"` pintando el borde en el lado derecho.
   - **hint**: `border-inline-start` se traduce automáticamente a `border-right` cuando `dir="rtl"`.

3. **`css-u7-l2-ex3` — Reparar botón inaccesible sin foco ni borde en `forced-colors`**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Eliminar `outline: none`, elevar el botón a `44px` y añadir soporte para `:focus-visible` y `@media (forced-colors: active)`.
   - **Enunciado**: Sobre `<button id="cerrar" class="close-btn">×</button>`, el CSS actual borró `outline` con `none`, mide solo `24×24px` y no tiene borde transparente para modo de alto contraste. Corrígelo poniendo `min-width: 44px; min-height: 44px; border: 2px solid transparent;`, quitando `outline: none`, añadiendo `.close-btn:focus-visible { outline: 3px solid #1d4ed8; outline-offset: 2px; }` y `@media (forced-colors: active) { .close-btn:focus-visible { outline-color: Highlight; } }`.
   - **initialCode**:
```css
.close-btn {
  width: 24px;
  height: 24px;
  outline: none;
  background-color: #e2e8f0;
}
```
   - **expectedOutput**:
```text
getBoundingClientRect('#cerrar').width >= 44
getBoundingClientRect('#cerrar').height >= 44
getComputedStyle('#cerrar').borderTopWidth === '2px'
ruleExists('.close-btn:focus-visible', 'outline-offset') === true
mediaRuleExists('(forced-colors: active)') === true
```
   - **Validación**: `mustContain`: `["min-width: 44px", "min-height: 44px", ":focus-visible", "forced-colors: active", "Highlight"]` | `mustNotContain`: `["outline: none"]` | `hiddenValidation`: verifica tamaño táctil, borde base, foco visible y regla de alto contraste.
   - **hint**: Cambia `width`/`height` fijos por `min-width: 44px; min-height: 44px;` y borra `outline: none;`.

4. **`css-u7-l2-ex4` — Barra de acciones accesible e internacionalizable (LTR/RTL)**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Integrar propiedades lógicas, área táctil `>= 44px`, `:focus-visible` y `forced-colors` en una barra real.
   - **Enunciado**: Sobre `<nav id="acciones" class="toolbar" dir="ltr"><a id="a1" class="nav-item" href="#">Inicio</a><a id="a2" class="nav-item" href="#">Perfil</a></nav>`, configura `.toolbar` como flex con `gap: 12px` y `padding-block: 8px`; cada `.nav-item` como `inline-flex`, `align-items: center`, `min-height: 44px`, `padding-inline: 16px`, `border: 2px solid transparent`; añade `.nav-item:focus-visible` con `outline: 3px solid rgb(37, 99, 235); outline-offset: 2px;`; y `@media (forced-colors: active)` ajustando `border-color: ButtonText;` en `.nav-item` y `outline-color: Highlight;` en `.nav-item:focus-visible`.
   - **initialCode**:
```css
.toolbar { /* flex, gap 12px, padding-block 8px */ }
.nav-item { /* inline-flex, min-height 44px, padding-inline 16px, border transparent */ }
.nav-item:focus-visible { /* outline y outline-offset */ }
/* @media (forced-colors: active) */
```
   - **expectedOutput**:
```text
getComputedStyle('#acciones').display === 'flex'
getComputedStyle('#acciones').paddingTop === '8px'
getBoundingClientRect('#a1').height >= 44
getComputedStyle('#a1').paddingLeft === '16px'
mediaRuleExists('(forced-colors: active)') === true
```
   - **Validación**: `mustContain`: `["padding-block: 8px", "padding-inline: 16px", "min-height: 44px", ":focus-visible", "@media (forced-colors: active)", "ButtonText"]` | `mustNotContain`: `["outline: none"]` | `hiddenValidation`: verifica toda la cadena de accesibilidad táctil, foco y alto contraste.
   - **hint**: `ButtonText` y `Highlight` son colores del sistema CSS estándar para `forced-colors`.

---

#### Lección U7-L03: Proyecto integrador — Mini sistema de diseño CSS puro con tokens, Grid y temas claro/oscuro

- **Código**: `U7-L03`
- **Título**: Proyecto integrador — Mini sistema de diseño CSS puro con tokens, Grid y temas claro/oscuro
- **xpReward**: 300
- **Duración estimada**: 20 min
- **Prerequisito**: `U7-L02`

##### Objetivo pedagógico
Integrar en una arquitectura CSS pura y modular todos los pilares del curso: capas de cascada `@layer`, tokens semánticos en `:root` con `color-scheme` y `light-dark()`, retícula adaptable con CSS Grid y `@container`, componentes Flexbox accesibles con objetivos `>= 44px` y movimiento respetuoso con `prefers-reduced-motion`.

##### Contexto práctico
Al construir un producto propio sin depender de librerías externas, la clave del mantenimiento radica en unir todas las piezas en una arquitectura limpia: tokens en la base, capas ordenadas de cascada, diseño intrínseco con Grid/Flexbox y garantías de accesibilidad integradas desde el inicio.

##### Teoría detallada
Un mini sistema de diseño en CSS puro sigue una estructura de cinco bloques coherentes:
1. **Orden de cascada**: `@layer reset, tokens, layout, componentes, utilidades;` al comienzo de la hoja.
2. **Capa `reset` y `tokens`**: `box-sizing: border-box` universal, `color-scheme: light dark`, tokens semánticos con `light-dark()` (`--bg-superficie`, `--bg-tarjeta`, `--texto-principal`, `--borde`, `--acento`) y escalas fluidas con `clamp()`.
3. **Capa `layout`**: retículas Grid automáticas (`repeat(auto-fit, minmax(min(240px, 100%), 1fr))`) y contenedores `@container` para tarjetas adaptables.
4. **Capa `componentes`**: tarjetas Flexbox en columna con pie fijo abajo (`margin-top: auto`), botones táctiles `>= 44px`, `:focus-visible`, propiedades lógicas y transiciones seguras (`transform`, `opacity`).
5. **Capa `utilidades` y accesibilidad**: clases auxiliares pequeñas y salvaguarda `@media (prefers-reduced-motion: reduce)` + `@media (forced-colors: active)`.

##### Comparación / Errores comunes (`comparison`)
- **Mezclar reglas sueltas fuera de `@layer` con componentes en capas**: rompe la previsibilidad del sistema; toda regla debe vivir dentro de su capa correspondiente.
- **Usar valores literales repetidos en componentes en vez de tokens**: impide que el cambio de tema claro/oscuro funcione automáticamente.
- **Descuidar la accesibilidad al integrar componentes complejos**: olvidar `min-height: 44px`, `outline-offset` o `prefers-reduced-motion` degrada la experiencia real del sistema.

##### Visualización interactiva (`ConceptVisualizer`)
1. **Esqueleto de 5 capas**: `@layer reset, tokens, layout, componentes, utilidades;` ordena la precedencia de abajo hacia arriba sin usar `!important`.
2. **Resolución de tokens**: `:root` habilita `color-scheme: light dark` y `light-dark()` alimenta simultáneamente colores de superficie, texto y borde.
3. **Maquetación en dos niveles**: el padre `.catalogo` organiza columnas en 2D con `auto-fit` y cada `.card` alinea internamente su contenido en columna Flexbox con `margin-top: auto`.
4. **Barrera de calidad**: cada botón pasa `>= 44px`, `:focus-visible`, `forced-colors` y `prefers-reduced-motion: reduce`.

##### Ejemplos ejecutables (`RunnableExample`)

**Ejemplo 1 (`css-u7-l3-example-1`) — Núcleo de tokens, capas y tema dual claro/oscuro**
HTML de laboratorio: `<div id="app-claro" class="superficie" data-theme="light"><article class="tarjeta"><h3 class="titulo">Módulo</h3><button id="b-c" class="btn">Abrir</button></article></div><div id="app-oscuro" class="superficie" data-theme="dark"><article class="tarjeta"><h3 class="titulo">Módulo</h3><button id="b-o" class="btn">Abrir</button></article></div>`
```css
@layer reset, tokens, componentes;

@layer reset {
  *, *::before, *::after { box-sizing: border-box; }
}

@layer tokens {
  :root {
    color-scheme: light dark;
    --bg: light-dark(rgb(248, 250, 252), rgb(15, 23, 42));
    --fg: light-dark(rgb(15, 23, 42), rgb(248, 250, 252));
    --acento: light-dark(rgb(37, 99, 235), rgb(96, 165, 250));
  }
  [data-theme="light"] { color-scheme: light; }
  [data-theme="dark"] { color-scheme: dark; }
}

@layer componentes {
  .superficie { background-color: var(--bg); color: var(--fg); padding: 16px; }
  .btn {
    min-height: 44px;
    padding-inline: 16px;
    background-color: var(--acento);
    color: rgb(255, 255, 255);
  }
}
```
`expectedOutput`:
```text
getComputedStyle('#app-claro').backgroundColor === 'rgb(248, 250, 252)'
getComputedStyle('#app-oscuro').backgroundColor === 'rgb(15, 23, 42)'
getBoundingClientRect('#b-c').height >= 44
```

**Ejemplo 2 (`css-u7-l3-example-2`) — Retícula `auto-fit` con tarjetas Flexbox y foco accesible**
HTML de laboratorio: `<section id="grid" class="grid-cards" style="width: 520px;"><article id="t1" class="card"><h4>A</h4><p>Corto</p><a id="a1" class="accion" href="#">Ver</a></article><article id="t2" class="card"><h4>B</h4><p>Texto más largo en varias líneas</p><a id="a2" class="accion" href="#">Ver</a></article></section>`
```css
@layer layout, componentes;

@layer layout {
  .grid-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
    gap: 20px;
  }
}

@layer componentes {
  .card {
    display: flex;
    flex-direction: column;
    padding: 16px;
    border: 1px solid rgb(203, 213, 225);
  }
  .accion {
    margin-top: auto;
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding-inline: 14px;
  }
  .accion:focus-visible {
    outline: 3px solid rgb(37, 99, 235);
    outline-offset: 2px;
  }
}
```
`expectedOutput`:
```text
getComputedStyle('#grid').display === 'grid'
getBoundingClientRect('#t1').width === 250
Math.round(getBoundingClientRect('#a1').bottom) === Math.round(getBoundingClientRect('#a2').bottom)
getBoundingClientRect('#a1').height >= 44
```

##### Ejercicios prácticos (`LessonWorkbench`)

1. **`css-u7-l3-ex1` — Base del sistema: capas y tokens duales con `light-dark()`**
   - **Dificultad**: `Nivel 1/4 — Calentamiento guiado`
   - **Habilidad evaluada**: Configurar `@layer` iniciales y tokens `light-dark()` sincronizados con `color-scheme`.
   - **Enunciado**: Sobre `<div id="l" class="shell" data-theme="light">Claro</div><div id="d" class="shell" data-theme="dark">Oscuro</div>`, declara `@layer reset, tokens, componentes;`. En `reset`, aplica `box-sizing: border-box` a `*`. En `tokens`, define `:root { color-scheme: light dark; --surface: light-dark(rgb(255, 255, 255), rgb(17, 24, 39)); --ink: light-dark(rgb(17, 24, 39), rgb(243, 244, 246)); }` y `[data-theme="light"]` / `[data-theme="dark"]`. En `componentes`, estiliza `.shell` usando `var(--surface)` y `var(--ink)`.
   - **initialCode**:
```css
/* @layer reset, tokens, componentes; */
```
   - **expectedOutput**:
```text
getComputedStyle('#l').boxSizing === 'border-box'
getComputedStyle('#l').backgroundColor === 'rgb(255, 255, 255)'
getComputedStyle('#d').backgroundColor === 'rgb(17, 24, 39)'
getComputedStyle('#d').color === 'rgb(243, 244, 246)'
```
   - **Validación**: `mustContain`: `["@layer reset, tokens, componentes", "light-dark(", "color-scheme: light dark", "var(--surface)", "var(--ink)"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica capas, `border-box` y cambio dual por token.
   - **hint**: Cambia únicamente `color-scheme` en `[data-theme="light"]` y `[data-theme="dark"]`.

2. **`css-u7-l3-ex2` — Catálogo Grid con tarjetas flex alineadas y objetivos táctiles**
   - **Dificultad**: `Nivel 2/4 — Aplicación directa`
   - **Habilidad evaluada**: Combinar capa `layout` con Grid fluido y capa `componentes` con Flexbox + accesibilidad `>= 44px`.
   - **Enunciado**: Sobre `<section id="cat" class="catalogo" style="width: 500px;"><article class="tarjeta"><h3>A</h3><p>Uno</p><button id="bt1" class="btn">Ir</button></article><article class="tarjeta"><h3>B</h3><p>Descripción extensa de prueba</p><button id="bt2" class="btn">Ir</button></article></section>`, en `@layer layout` configura `.catalogo` con `display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 20px;`. En `@layer componentes`, configura `.tarjeta` (`display: flex; flex-direction: column; padding: 16px;`) y `.btn` (`margin-top: auto; min-width: 44px; min-height: 44px; padding-inline: 16px;`).
   - **initialCode**:
```css
@layer layout, componentes;

/* Completa @layer layout y @layer componentes */
```
   - **expectedOutput**:
```text
getComputedStyle('#cat').display === 'grid'
getBoundingClientRect('#bt1').height >= 44
getBoundingClientRect('#bt1').width >= 44
Math.round(getBoundingClientRect('#bt1').bottom) === Math.round(getBoundingClientRect('#bt2').bottom)
```
   - **Validación**: `mustContain`: `["@layer layout, componentes", "auto-fit", "min(200px, 100%)", "margin-top: auto", "min-height: 44px"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica cuadrícula, botones alineados al fondo y área táctil mínima.
   - **hint**: Recuerda incluir `min-width: 44px;` además de `min-height: 44px;`.

3. **`css-u7-l3-ex3` — Auditar y corregir sistema con fuga de cascada y accesibilidad incompleta**
   - **Dificultad**: `Nivel 3/4 — Variación, caso límite o depuración`
   - **Habilidad evaluada**: Corregir un sistema donde una regla fuera de `@layer` bloquea a utilidades, falta `prefers-reduced-motion` y un botón viola `44px`.
   - **Enunciado**: Sobre `<div id="wrap"><button id="b-sys" class="btn-sys u-destacado">Acción</button></div>`, encapsula `.btn-sys` dentro de `@layer componentes`, declara `@layer componentes, utilidades;` arriba, corrige `min-height` de `32px` a `44px`, añade `.btn-sys:focus-visible { outline: 3px solid rgb(37, 99, 235); outline-offset: 2px; }` y añade `@media (prefers-reduced-motion: reduce) { .btn-sys { transition: none; } }`.
   - **initialCode**:
```css
.btn-sys {
  min-height: 32px;
  background-color: #cbd5e1;
  transition: transform 200ms ease;
}

@layer utilidades {
  .u-destacado {
    background-color: #16a34a;
  }
}
```
   - **expectedOutput**:
```text
getComputedStyle('#b-sys').backgroundColor === 'rgb(22, 163, 74)'
getBoundingClientRect('#b-sys').height >= 44
ruleExists('.btn-sys:focus-visible', 'outline-offset') === true
mediaRuleExists('(prefers-reduced-motion: reduce)') === true
```
   - **Validación**: `mustContain`: `["@layer componentes, utilidades", "@layer componentes", "min-height: 44px", ":focus-visible", "@media (prefers-reduced-motion: reduce)"]` | `mustNotContain`: `["32px"]` | `hiddenValidation`: comprueba victoria de `utilidades` sobre `componentes`, altura `>= 44px` y reglas accesibles.
   - **hint**: Al mover `.btn-sys` dentro de `@layer componentes`, `.u-destacado` en `@layer utilidades` aplica su fondo verde automáticamente.

4. **`css-u7-l3-ex4` — Proyecto integrador completo del Mini Sistema de Diseño CSS puro**
   - **Dificultad**: `Nivel 4/4 — Mini-integrador accesible`
   - **Habilidad evaluada**: Ensamblar un sistema completo con `@layer`, tokens duales, Grid `auto-fit`, `:has()`, propiedades lógicas, foco, áreas táctiles `>= 44px` y reducción de movimiento.
   - **Enunciado**: Sobre `<main id="sys" class="sistema" data-theme="dark" style="width: 540px;"><section class="grid-sys"><article id="card1" class="card-sys"><span class="tag-nueva">Nueva</span><h4>Módulo 1</h4><a id="lnk1" class="cta-sys" href="#">Entrar</a></article><article id="card2" class="card-sys"><h4>Módulo 2</h4><a id="lnk2" class="cta-sys" href="#">Entrar</a></article></section></main>`, implementa `@layer reset, tokens, layout, componentes, utilidades;`:
     - `reset`: `*, *::before, *::after { box-sizing: border-box; }`
     - `tokens`: `:root` con `color-scheme: light dark`, `--bg-app: light-dark(rgb(248, 250, 252), rgb(15, 23, 42))`, `--bg-card: light-dark(rgb(255, 255, 255), rgb(30, 41, 59))`, `--fg-app: light-dark(rgb(15, 23, 42), rgb(248, 250, 252))`, `--acento: rgb(37, 99, 235)`, más `[data-theme="dark"] { color-scheme: dark; }`.
     - `layout`: `.sistema` (`background-color: var(--bg-app); color: var(--fg-app); padding-inline: 20px; padding-block: 20px;`) y `.grid-sys` (`display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 20px;`).
     - `componentes`: `.card-sys` (`display: flex; flex-direction: column; padding: 16px; background-color: var(--bg-card); border: 2px solid transparent;`), `.card-sys:has(.tag-nueva)` (`border-color: var(--acento);`), `.cta-sys` (`margin-top: auto; display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; padding-inline: 16px; transition: transform 180ms ease;`), `.cta-sys:focus-visible` (`outline: 3px solid var(--acento); outline-offset: 2px;`).
     - Añade `@media (prefers-reduced-motion: reduce)` anulando transición en `.cta-sys`.
   - **initialCode**:
```css
/* Mini sistema de diseño completo en CSS puro */
```
   - **expectedOutput**:
```text
getComputedStyle('#sys').backgroundColor === 'rgb(15, 23, 42)'
getComputedStyle('#card1').backgroundColor === 'rgb(30, 41, 59)'
getComputedStyle('#card1').borderTopColor === 'rgb(37, 99, 235)'
getComputedStyle('#card2').borderTopColor === 'rgba(0, 0, 0, 0)'
getBoundingClientRect('#lnk1').height >= 44
Math.round(getBoundingClientRect('#lnk1').bottom) === Math.round(getBoundingClientRect('#lnk2').bottom)
mediaRuleExists('(prefers-reduced-motion: reduce)') === true
```
   - **Validación**: `mustContain`: `["@layer reset, tokens, layout, componentes, utilidades", "light-dark(", "auto-fit", ":has(.tag-nueva)", "margin-top: auto", "min-height: 44px", "padding-inline:", ":focus-visible", "@media (prefers-reduced-motion: reduce)"]` | `mustNotContain`: `["!important"]` | `hiddenValidation`: audita la integración completa en `iframe` (tema oscuro, borde relacional `:has()`, retícula 2 columnas de `240px`, botones `>= 44px` alineados al fondo y accesibilidad).
   - **hint**: Revisa cada una de las 5 capas en orden y coloca la media query `prefers-reduced-motion` dentro de `@layer componentes` o `@layer utilidades`.

---

#### Examen de la Unidad 7: Arquitectura CSS moderna sin frameworks

- **Código**: `EXAM-U7`
- **Título**: Examen de la Unidad 7: Arquitectura CSS moderna sin frameworks
- **passingScore**: 70
- **xpReward**: 350
- **Prerequisito**: `U7-L03`

##### Parte 1 — Teoría (6 preguntas únicas)

1. **`css-u7-q1`** *(Tema: Precedencia en `@layer`)*
   - **Enunciado**: Dada la declaración `@layer reset, base, utilidades;`, si `#cabecera .titulo` está en `@layer base` y `.destacado` está en `@layer utilidades`, ¿cuál prevalece sobre el mismo elemento?
   - **Opciones**:
     - `A`: `#cabecera .titulo`, por tener un ID en su selector.
     - `B`: `.destacado`, porque el orden de `@layer utilidades` está por encima de `@layer base`, ganando antes de comparar especificidades internas.
     - `C`: Ambos se cancelan y queda el color heredado.
     - `D`: Depende del orden alfabético del nombre de la clase.
   - **Respuesta correcta**: `B`
   - **Explicación**: En la cascada CSS, el orden de capas (`@layer`) tiene prioridad sobre la especificidad individual de los selectores contenidos en distintas capas.

2. **`css-u7-q2`** *(Tema: Estilos fuera de `@layer`)*
   - **Enunciado**: ¿Qué sucede si escribes una regla suelta fuera de cualquier `@layer` en una hoja que ya utiliza `@layer base, componentes, utilidades;`?
   - **Opciones**:
     - `A`: Tiene menor prioridad que `@layer reset`.
     - `B`: Es ignorada por el navegador por sintaxis mixta.
     - `C`: Las reglas normales fuera de `@layer` tienen **mayor prioridad** que todas las capas declaradas.
     - `D`: Se fusiona automáticamente con `@layer base`.
   - **Respuesta correcta**: `C`
   - **Explicación**: Los estilos no encapsulados en capas se sitúan en la capa implícita superior de la cascada normal, venciendo a cualquier `@layer` estándar.

3. **`css-u7-q3`** *(Tema: Selector `:has()`)*
   - **Enunciado**: ¿Qué selecciona la expresión `.form-grupo:has(> input:invalid)`?
   - **Opciones**:
     - `A`: Al `<input>` inválido directamente.
     - `B`: Al contenedor `.form-grupo` únicamente cuando tiene un hijo directo `<input>` en estado `:invalid`.
     - `C`: A todos los hermanos anteriores de `.form-grupo`.
     - `D`: A cualquier formulario vacío sin campos.
   - **Respuesta correcta**: `B`
   - **Explicación**: `:has()` filtra al elemento de la izquierda (`.form-grupo`) comprobando la condición relacional descrita dentro de sus paréntesis.

4. **`css-u7-q4`** *(Tema: Usabilidad táctil y `forced-colors`)*
   - **Enunciado**: ¿Por qué conviene añadir `border: 2px solid transparent;` en botones que en modo normal solo usan color de fondo?
   - **Opciones**:
     - `A`: Porque aumenta la velocidad de transición CSS.
     - `B`: Porque obliga al texto a centrarse sin Flexbox.
     - `C`: Porque `transparent` oculta el botón completamente.
     - `D`: Porque en modos de alto contraste (`forced-colors: active`), el sistema sustituye el fondo y pinta ese borde visible delimitando el área interactiva del botón.
   - **Respuesta correcta**: `D`
   - **Explicación**: Al existir un `border` real (aunque sea transparente en modo normal), el modo de colores forzados del sistema lo vuelve visible automáticamente alrededor del botón.

5. **`css-u7-q5`** *(Tema: Propiedades lógicas)*
   - **Enunciado**: Si una página cambia de `dir="ltr"` a `dir="rtl"`, ¿qué propiedad equivale automáticamente a `border-left` en LTR y a `border-right` en RTL?
   - **Opciones**:
     - `A`: `border-inline-start`
     - `B`: `border-block-start`
     - `C`: `border-inline-end`
     - `D`: `border-block-end`
   - **Respuesta correcta**: `A`
   - **Explicación**: El eje `inline` sigue el flujo del texto y su inicio (`start`) comienza a la izquierda en LTR y a la derecha en RTL.

6. **`css-u7-q6`** *(Tema: Arquitectura CSS sin frameworks)*
   - **Enunciado**: ¿Cuál es la razón principal para combinar `@layer`, propiedades personalizadas en `:root`, `light-dark()`, Grid/Flexbox y `prefers-reduced-motion` en un sistema propio?
   - **Opciones**:
     - `A`: Aumentar el peso de JavaScript necesario en cliente.
     - `B`: Evitar el uso de HTML semántico.
     - `C`: Lograr interfaces predecibles, responsivas, tematizables y accesibles usando exclusivamente estándares nativos del navegador sin dependencias externas.
     - `D`: Reemplazar los selectores de clase por estilos en línea `style=""`.
   - **Respuesta correcta**: `C`
   - **Explicación**: CSS moderno nativo cubre tokens, capas de cascada, diseño intrínseco, temas y accesibilidad sin necesitar compiladores ni frameworks externos.

##### Parte 2 — Práctica (3 retos integradores)

1. **`css-u7-p1` — Capas `@layer` y tarjeta relacional con `:has()`**
   - **Enunciado**: Sobre `<div class="lista"><article id="a1" class="card"><span class="pin">Fijada</span><p>Nota 1</p></article><article id="a2" class="card"><p>Nota 2</p></article></div>`, declara `@layer base, componentes, estados;`. En `componentes`, da a `.card` `border: 2px solid rgb(203, 213, 225); padding-inline: 16px; padding-block: 12px;`. En `estados`, estiliza `.card:has(.pin)` con `border-color: rgb(37, 99, 235); background-color: rgb(239, 246, 255);`.
   - **initialCode**:
```css
/* @layer base, componentes, estados y reglas */
```
   - **expectedOutput**:
```text
getComputedStyle('#a1').borderTopColor === 'rgb(37, 99, 235)'
getComputedStyle('#a1').backgroundColor === 'rgb(239, 246, 255)'
getComputedStyle('#a2').borderTopColor === 'rgb(203, 213, 225)'
getComputedStyle('#a1').paddingLeft === '16px'
getComputedStyle('#a1').paddingTop === '12px'
```
   - **Validación**: `mustContain`: `["@layer base, componentes, estados", ".card:has(.pin)", "padding-inline: 16px", "padding-block: 12px"]` | `mustNotContain`: `[]` | `hiddenValidation`: verifica capas, propiedades lógicas y selección relacional en `#a1`.
   - **hint**: `.card:has(.pin)` va dentro de `@layer estados`.

2. **`css-u7-p2` — Botón accesible internacionalizable (`>= 44px`, `:focus-visible`, `forced-colors`)**
   - **Enunciado**: Sobre `<div dir="rtl"><button id="enviar" class="btn-acc">Enviar</button></div>`, configura `.btn-acc` con `display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; padding-inline: 18px; border: 2px solid transparent; border-inline-start: 4px solid rgb(22, 163, 74);`, añade `.btn-acc:focus-visible { outline: 3px solid rgb(37, 99, 235); outline-offset: 2px; }` y `@media (forced-colors: active) { .btn-acc { border-color: ButtonText; } .btn-acc:focus-visible { outline-color: Highlight; } }`.
   - **initialCode**:
```css
/* Botón táctil, lógico, foco visible y forced-colors */
```
   - **expectedOutput**:
```text
getBoundingClientRect('#enviar').width >= 44
getBoundingClientRect('#enviar').height >= 44
getComputedStyle('#enviar').borderRightWidth === '4px'
ruleExists('.btn-acc:focus-visible', 'outline-offset') === true
mediaRuleExists('(forced-colors: active)') === true
```
   - **Validación**: `mustContain`: `["min-width: 44px", "min-height: 44px", "border-inline-start:", ":focus-visible", "@media (forced-colors: active)"]` | `mustNotContain`: `["outline: none"]` | `hiddenValidation`: comprueba dimensiones `>= 44px`, borde lógico derecho en `rtl` y reglas accesibles.
   - **hint**: Escribe `border: 2px solid transparent;` antes de `border-inline-start: 4px solid rgb(22, 163, 74);`.

3. **`css-u7-p3` — Mini sistema integrador: tokens, Grid, Flexbox y temas sincronizados**
   - **Enunciado**: Sobre `<section id="vista" class="app" data-theme="dark" style="width: 500px;"><div id="grid" class="cards"><article class="item"><h4>Uno</h4><p>A</p><a id="link1" class="btn" href="#">Ir</a></article><article class="item"><h4>Dos</h4><p>Descripción más extensa</p><a id="link2" class="btn" href="#">Ir</a></article></div></section>`, implementa `@layer tokens, layout, componentes;`:
     - `tokens`: `:root { color-scheme: light dark; --bg: light-dark(rgb(255, 255, 255), rgb(15, 23, 42)); --card: light-dark(rgb(241, 245, 249), rgb(30, 41, 59)); --fg: light-dark(rgb(15, 23, 42), rgb(248, 250, 252)); }` y `[data-theme="dark"] { color-scheme: dark; }`.
     - `layout`: `.app` (`background-color: var(--bg); color: var(--fg); padding-inline: 16px; padding-block: 16px;`) y `.cards` (`display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 16px;`).
     - `componentes`: `.item` (`display: flex; flex-direction: column; background-color: var(--card); padding: 14px;`) y `.btn` (`margin-top: auto; display: inline-flex; align-items: center; min-height: 44px;`).
   - **initialCode**:
```css
/* Sistema completo en @layer tokens, layout, componentes */
```
   - **expectedOutput**:
```text
getComputedStyle('#vista').backgroundColor === 'rgb(15, 23, 42)'
getComputedStyle('.item').backgroundColor === 'rgb(30, 41, 59)'
getComputedStyle('#grid').display === 'grid'
getBoundingClientRect('#link1').height >= 44
Math.round(getBoundingClientRect('#link1').bottom) === Math.round(getBoundingClientRect('#link2').bottom)
```
   - **Validación**: `mustContain`: `["@layer tokens, layout, componentes", "light-dark(", "auto-fit", "margin-top: auto", "min-height: 44px"]` | `mustNotContain`: `["!important"]` | `hiddenValidation`: verifica integración real de capas, tema oscuro resuelto, retícula y accesibilidad.
   - **hint**: Comprueba que `--bg`, `--card` y `--fg` usen `light-dark(...)` y `[data-theme="dark"]` active `color-scheme: dark;`.

---

## 4. Checklist de compatibilidad de entorno y validación

### Garantías del laboratorio CSS puro en `<iframe>` `sandbox` (Fase 2)

- [x] **Aislamiento en `<iframe>` `sandbox`**: cada `RunnableExample`, ejercicio de `LessonWorkbench` y reto práctico de `UnitExamWorkbench` inyecta únicamente el fragmento HTML fijo del laboratorio y la hoja `<style>` generada con el CSS del estudiante dentro de un `<iframe>` aislado sin acceso al DOM anfitrión ni red externa.
- [x] **Cero Tailwind ni frameworks externos**: el 100 % de las explicaciones, ejemplos y soluciones emplea CSS3 / CSS Moderno estándar nativo (`:where()`, `:is()`, `clamp()`, `oklch()`, `light-dark()`, Flexbox, CSS Grid, `subgrid`, `@container`, `@layer`, `:has()`, propiedades lógicas y media queries de accesibilidad).
- [x] **Validación determinista sobre estilos computados**: todas las aserciones de salida (`expectedOutput`) se verifican de manera objetiva y reproducible con `window.getComputedStyle()`, `getBoundingClientRect()`, `document.styleSheets` (`ruleExists`, `mediaRuleExists`, `cssRuleValue`) y comprobaciones de contraste WCAG, evitando validaciones subjetivas de píxel en captura de imagen.
- [x] **Control de *viewport* y preferencias simuladas**: los retos de diseño adaptable (`clamp()`, `@media`, `@container`) y accesibilidad (`prefers-color-scheme`, `prefers-reduced-motion`, `forced-colors`) se evalúan en un *viewport* de ancho conocido dentro del `<iframe>` sandbox y con soporte explícito para simular preferencias de usuario o atributos `[data-theme]` / `dir="rtl"`.
- [x] **Accesibilidad integrada como criterio evaluable**: se validan objetivamente objetivos táctiles mínimos (`>= 44px`), presencia de `:focus-visible` sin `outline: none` huérfano, relación de contraste `>= 4.5:1`, bordes visibles para `forced-colors: active` y reglas `prefers-reduced-motion: reduce`.
- [x] **Totales curriculares exactos y verificados**: **7 unidades progresivas**, **25 lecciones**, **50 ejemplos ejecutables** (`2` por lección), **100 ejercicios prácticos únicos** (`4` por lección con IDs `css-u<N>-l<M>-ex1`..`ex4` y progresión `1/4`..`4/4`), y **7 exámenes de unidad únicos** (`40` preguntas teóricas `css-u<N>-q*` con respuestas equilibradas entre `A`, `B`, `C`, `D`, y `19` retos prácticos integradores `css-u<N>-p*`), sumando exactamente **4 800 XP en lecciones + 1 850 XP en exámenes = 6 650 XP totales**.
- [x] **Propósito exclusivamente formativo**: los 7 exámenes de unidad validan dominio práctico y teórico, otorgan XP y desbloquean la siguiente unidad sin emitir acreditaciones externas.
