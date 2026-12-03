# CodeNexus — Sistema de diseño e interfaz

> Especificación viva de la plataforma. Describe el sistema visual **Tactile Editorial Terminal**, la arquitectura de navegación y las reglas vigentes. Si la implementación y este documento difieren, actualizar ambos en el mismo cambio.

## Propósito del producto

CodeNexus es una plataforma web para aprender programación. El recorrido principal es:

**Escoger un lenguaje → escoger una lección → entender el concepto → visualizar el flujo → practicar en el editor → revisar el progreso.**

Tomamos ideas de interacción de AprenderRust —unidades, índice persistente del curso, secciones de lección y playground integrado— y las expresamos con el sistema **Tactile Editorial Terminal**, contenido y componentes propios de CodeNexus. No existen certificados, diplomas, exámenes de certificación, rutas de certificado ni recompensas asociadas a certificados: los exámenes de unidad solo validan el aprendizaje para desbloquear la siguiente unidad y otorgar XP.

Cursos soportados: Python, JavaScript, TypeScript, Java, C, C++, Rust, SQL, HTML, CSS, Go, Python Científico, Express/Node y Ciberseguridad CTF. Las marcas usan iconos SVG de cada tecnología en lugar de abreviaturas, con nombre visible junto a cada icono.

## Mapa de páginas

| Ruta | Propósito | Contenido principal |
| --- | --- | --- |
| `/` | Inicio y selector de lenguaje | Hero editorial a ancho completo con terminal de comando/salida y dock inferior de lenguajes, banner para retomar con sesión, catálogo filtrable con barras ASCII, chips de nivel y racha actual, banda de acceso al Sandbox libre, banda de 3 pasos y aviso de invitado |
| `/sandbox` | Sandbox libre multi-lenguaje | `SandboxWorkbench` con selector de los 13 lenguajes generales; los laboratorios CTF se ejecutan únicamente desde las lecciones del curso, árbol multi-archivo con importación/renombrado/duplicación, selector de archivo de entrada, editor CodeMirror por pestañas, modos SQL (Pagila de solo lectura y esquema aislado editable) y consola/tabla CSV |
| `/aprender/[language]` | Portada del curso | `CourseShell` con sidebar persistente + `LanguageCourseHero`, avisos contextuales, flujo de 3 pasos con ejemplo resuelto y temario `#temario` de 7 unidades con filas de examen |
| `/aprender/[language]/[lessonId]` | Lección | `CourseShell` + `ReadingProgress`, breadcrumb y posición, `ConceptVisualizer`, columna de lectura de `760px` + `LessonOutline` sticky, `RunnableExample`, `LessonWorkbench` multi-ejercicio (o `LockedGate` si está bloqueada) y paginación |
| `/aprender/[language]/examen/[unitSlug]` | Examen de unidad | `CourseShell` con `UnitExamWorkbench` (preguntas teóricas de opción múltiple + retos prácticos ejecutables) o `LockedGate` cuando la unidad aún no está desbloqueada |
| `/login` | Autenticación | Tarjeta dividida con lista de beneficios, acceso separado con GitHub o Google y enlace para explorar como invitado |
| `/perfil` | Progreso personal | Banner de identidad con barra de nivel XP y progreso global ASCII, 4 KPIs, tarjeta destacada para retomar y tarjetas por lenguaje |

Las rutas localizadas viven bajo `/[locale]/...` (`es` predeterminado y `en` secundario), conservando redirecciones desde las rutas sin locale (`/` y `/aprender/**`). La cabecera flotante en píldora (`SiteHeader`) ofrece **Inicio**, **Cursos**, **Sandbox**, **Mi perfil** cuando hay sesión (o píldora de **Iniciar sesión** cuando no la hay) y selectores circulares de tema e idioma. Con sesión, el área de cuenta muestra una píldora de racha actual enlazada al perfil, el nombre/avatar y la acción para cerrar sesión.

### Reglas de navegación y sesión

- Cada lenguaje tiene su propia ruta de curso organizada en **7 unidades progresivas** desde fundamentos hasta dominio avanzado, y lista de lecciones y exámenes dentro de `CourseShell`.
- **Desbloqueo progresivo:** La lección 1 de la Unidad 1 es libre y ejecutable incluso en modo invitado (sin persistencia en backend). Las lecciones siguientes se desbloquean secuencialmente al aprobar todos los ejercicios de la lección anterior; cada unidad termina con un **examen teórico + práctico** (`/aprender/[language]/examen/[unitSlug]`) cuya aprobación desbloquea la siguiente unidad. El progreso histórico acumulado en versiones anteriores permanece desbloqueado.
- Las rutas de lecciones o exámenes aún bloqueados siguen siendo accesibles por enlace para mostrar `LockedGate` con la explicación del requisito pendiente y enlace directo al siguiente paso disponible.
- El filtro del sidebar y el índice del curso saltan a unidades y filtran por nombre de lección, título de unidad y descripción.
- Cada lección ofrece enlaces a la anterior, la siguiente (o examen de cierre de unidad, indicando si está bloqueado) y la portada del curso.
- GitHub y Google crean una sesión web cifrada con el JWT del backend. La cabecera, la barra lateral y el perfil muestran el nombre personalizado de la cuenta o el del proveedor activo. El avatar corresponde a la sesión activa. El perfil permite guardar un nombre y volver al del proveedor de la sesión. El progreso se vincula a la cuenta compartida. Las vistas consultan el perfil después de validar firma, vigencia y usuario del token. Al vencer, el perfil vuelve al estado de invitado y la práctica pide volver a entrar para guardar el resultado.
- Las rutas de lectura abiertas y la ejecución permanecen disponibles como invitado. La ejecución invitada no envía `userId`, por lo que no suma XP ni modifica progreso; con sesión válida, el backend registra la actividad, los ejercicios aprobados, los exámenes y el avance.
- El perfil y el progreso del curso vienen del backend. Los estados sin sesión o con backend no disponible deben explicar claramente lo que ocurre.
- **Regla absoluta sin certificados:** No agregar certificados, diplomas, exámenes de certificación ni reclamos de certificados en ninguna vista; los exámenes de unidad desbloquean la siguiente unidad y otorgan XP únicamente.

## Sistema visual: Tactile Editorial Terminal

La identidad visual combina **papel cálido editorial** en modo claro con **carbón profundo** en modo oscuro, unificados por una terminal oscura constante y un acento de marca turquesa/menta de alto contraste, complementado por el acento propio de cada lenguaje.

El icono de CodeNexus usa el pingüino programador con auriculares neón proporcionado para la plataforma. La web lo sirve desde `web/public/brand/codenexus-icon.png`; la app Flutter genera sus iconos de plataforma y PWA desde `app/assets/logo.png`. El acento turquesa/menta de la interfaz y los acentos por lenguaje permanecen como tokens independientes del cian y violeta del icono.

### Paleta y tokens de color

| Token / rol | Claro (`--ui-*-light`) | Oscuro (`--ui-*-dark`) | Uso |
| --- | --- | --- | --- |
| Fondo de página | `#f6f4ef` | `#0e0d0c` | Lienzo base de papel cálido / carbón |
| Acento de marca | `#0f766e` | `#38d9a9` | Acciones principales, foco, enlaces activos y progreso global |
| Superficie de terminal y editor | `#131110` | `#131110` | Consola, bloques de salida, `LessonWorkbench` y consola del `ConceptVisualizer` |
| Acento por lenguaje | `--lang-accent-light` | `--lang-accent-dark` | Se resuelve dinámicamente a `--course-accent` en tarjetas, carrusel, `CourseShell` y `LanguageCourseHero` |

Los pares `--ui-*-light` / `--ui-*-dark` en `web/app/globals.css` definen todas las superficies, textos, divisores, bordes, avisos, estados de éxito/error, barras de progreso y foco. Mantener los colores semánticos exclusivamente en `web/app/globals.css` y evitar excepciones dispersas por componente.

- El tema por defecto sigue `prefers-color-scheme`. El selector alterna entre preferencia del sistema y el tema opuesto; la preferencia manual se guarda en `localStorage` bajo `codenexus-color-scheme`, se sincroniza entre pestañas y se refleja en `<meta name="color-scheme" content="light dark" suppressHydrationWarning />`.
- El documento declara `color-scheme: light dark` antes de hidratar, y el script inline `restore-color-scheme` en `web/app/layout.tsx` aplica la preferencia guardada antes del primer pintado para evitar destellos.
- El editor y la terminal conservan la superficie oscura `#131110` en ambos temas de página; sus controles nativos y scrollbars usan esquema oscuro.
- Salida exitosa, errores y estados de avance conservan etiquetas e iconos explícitos, sin depender nunca solo del color.
- Los acentos por lenguaje (`--course-accent`) se usan en bordes, insignias, indicadores activos y subrayados táctiles, nunca para teñir el fondo completo de tarjetas de texto denso.

### Tipografía y escala legible

- **Titular editorial del Hero:** `Alfa Slab One` (`--font-hero` → `--hero`), cargada vía `next/font/google` en `web/app/layout.tsx` para el titular principal de `LanguageHero` en inicio.
- **Display y títulos:** `Space Grotesk` (`--font-display`), cargada vía `next/font/google` en `web/app/layout.tsx`. Interletraje compacto y saltos equilibrados.
- **Cuerpo e interfaz:** `Fira Sans` (`--font-sans`), cargada vía `next/font/google`. Interlineado cómodo y medida legible para teoría editorial.
- **Código, terminal y metadatos ASCII:** `JetBrains Mono` (`--font-mono`), cargada vía `next/font/google` para editor, bloques ejecutables, indicadores `[████░░]`, prompt `>` y numeración `01..N`.
- **Escala mínima legible:** Todo texto de interfaz, etiqueta, insignia, metadato o consola mantiene un tamaño mínimo `>= 12px` (`0.75rem`).
- **Geometría táctil:** Bordes definidos y limpios, radios moderados en tarjetas y controles, forma de píldora para la cabecera flotante (`SiteHeader`), botones primarios del hero y chips de metadatos, y sombras reservadas para paneles elevados (cabecera flotante, editor, drawer, tarjeta dividida de acceso y estados hover).
- **CSS puro:** Toda la estilización vive en `web/app/globals.css` con CSS puro; no se usa Tailwind.

### Distribución y `CourseShell`

- **Páginas independientes (`/`, `/login`, `/perfil`):** En `/` el `LanguageHero` corre a ancho completo (*full-bleed*) bajo el `SiteHeader` flotante en píldora y continúa con `.page-shell` centrado; `/login` y `/perfil` usan el contenedor desktop centrado con márgenes laterales fluidos y rejillas adaptables.
- **`CourseShell` (`/aprender/[language]/*`):**
  - En desktop (`>= 1024px`, `lg`), usa una rejilla de dos columnas `300px 1fr`: barra lateral persistente de `300px` con desplazamiento independiente y área principal de contenido.
  - En pantallas menores (`< 1024px`), muestra una barra superior móvil fija/compacta con disparador accesible y un panel deslizable (*slide-over drawer*).
  - **Contenido del sidebar:** enlace de regreso al inicio (`/`), wordmark del lenguaje con `--course-accent`, selectores rápidos de tema e idioma (`es`/`en`), widget ASCII de avance (`[████░░]`) con porcentaje y conteo, filtro tipo terminal con prefijo `>` para buscar lecciones, y árbol numerado de unidades y lecciones (`01..N`) con estado activo/completado/recomendado.
- **Columna de lección:** Lectura principal acotada a `760px` de ancho máximo junto a un índice lateral derecho sticky (`LessonOutline`) en desktop; en móvil se apilan verticalmente.
- **Integridad responsive:** Evitar desbordamiento horizontal de página en cualquier corte; el código largo y la consola desplazan horizontalmente dentro de su propio contenedor.
- **Duración estimada:** Se muestra como aproximación explícita de cinco minutos por lección hasta que existan mediciones reales.

## Especificación de vistas

### Inicio y selector de lenguaje (`/`)

1. **Hero editorial (`LanguageHero`):** Lienzo a ancho completo con rejilla arquitectónica y brillo ambiental sutil en ambos temas (claro/oscuro), titular en `Alfa Slab One`, CTA a la primera lección del lenguaje activo, explicación del recorrido en tres pasos, terminal oscura y dock con cinco opciones visibles y navegación por botones, teclado y gestos táctiles para los catorce cursos.
2. **Banner de retomar sesión:** Si hay sesión activa y lecciones pendientes, ofrece acceso directo a la próxima lección recomendada junto al resumen de nivel, racha, XP y lecciones completadas.
3. **Catálogo filtrable (`course-catalog-grid`):** Permite filtrar los cursos por categoría (`Todos`, `Web`, `Sistemas`, `Datos`, `En curso`). Cuando hay sesión activa, la cabecera de la sección muestra los chips de nivel y racha actual (`.home-meta-chips`). Anatomía de cada tarjeta: marca y acento del lenguaje, nombre, descripción corta, barra ASCII de progreso, conteo completado/total y porcentaje.
4. **Banda de Sandbox libre (`.home-sandbox-band`):** Invita a abrir `/sandbox` para experimentar con proyectos multi-archivo en los 13 lenguajes generales o consultar SQL sin modificar el progreso ni XP. Los laboratorios de ciberseguridad CTF forman parte de las lecciones y no se ofrecen en el Sandbox libre.
5. **Banda "Cómo funciona" (3 pasos):** Explica el ciclo completo —elegir lenguaje, comprender con visualizador y practicar en el editor— sin menciones ni promesas de certificados.
6. **Banner de invitado:** Sin sesión, explica que iniciar sesión sincroniza el progreso, manteniendo abierta la exploración y ejecución inmediata.

### Sandbox libre (`/sandbox`)

1. **Cabecera y selector de lenguaje:** Permite cambiar entre los 13 lenguajes disponibles en el Sandbox mediante un selector nativo agrupado por categoría, con selección compartible en `?lang=` y acento dinámico `--course-accent`. Los laboratorios CTF se abren desde sus lecciones.
2. **Espacio de trabajo multi-archivo (`SandboxWorkbench`):** Barra lateral de archivos (`.sandbox-sidebar`) con creación, renombrado, duplicación, eliminación, selección de archivo de entrada e importación por selector o arrastrar y soltar.
3. **Modos SQL:** En SQL permite alternar entre la base de datos de muestra **Pagila (solo lectura)** y un **esquema aislado editable** por sesión o cuenta, con botón para reiniciar la base aislada y alternancia entre vista de tabla y salida CSV/texto.
4. **Aislamiento de progreso:** Las ejecuciones en `/sandbox` nunca otorgan XP ni modifican lecciones o exámenes completados.

### Portada del curso (`/aprender/[language]`)

Envuelta en `CourseShell`:

1. **`LanguageCourseHero`:** Fondo con rejilla editorial sutil y glifos SVG flotantes, identidad del lenguaje, chips de datos clave (cantidad de lecciones, duración estimada a ~5 min/lección, enfoque práctico; sin chips de certificación) y CTAs principales (iniciar/continuar la próxima lección o saltar a `#temario`).
2. **Avisos contextuales:** Recordatorio para sincronizar progreso cuando se navega como invitado, y aviso explícito de cobertura parcial cuando el locale es `en` y existen lecciones posteriores a las cinco iniciales en español.
3. **Flujo de 3 pasos y ejemplo resuelto:** Muestra cómo se combinan teoría, visualizador y consola antes de entrar al temario.
4. **Navegador `#temario`:** 7 unidades numeradas y progresivas con título, descripción, conteo de avance, lista de lecciones (estado completada/actual/bloqueada, píldora de cantidad de ejercicios y recompensa XP) y fila de **examen de unidad** al cierre de cada unidad. Las lecciones y exámenes bloqueados siguen siendo enlaces enfocables que abren `LockedGate` para indicar cómo desbloquearlos.

El filtro del sidebar y el buscador del curso requieren nombre accesible, uso completo por teclado, actualización anunciada de resultados y un estado vacío que permita limpiar o corregir la consulta.

### Vista de lección (`/aprender/[language]/[lessonId]`)

Envuelta en `CourseShell`:

1. **`ReadingProgress`:** Barra superior fina vinculada al desplazamiento de lectura (`role="progressbar"`).
2. **Cabecera y navegación contextual:** Breadcrumb (`aria-current="page"` en la lección actual), nombre de unidad y posición (por ejemplo, “Lección 3 de 40”). Si la lección aún está bloqueada, la vista muestra **`LockedGate`** en lugar del editor con el motivo de bloqueo y acceso directo a la lección o examen requerido.
3. **`ConceptVisualizer`:** Recorrido interactivo en 3 pasos (**Código → Runtime → Salida**) que ilustra paso a paso cómo se transforma el código en resultado.
4. **Artículo y `LessonOutline`:** Columna de lectura de `760px` máximo con teoría enriquecida (objetivo, contexto, comparativas y errores comunes cuando aplican, tablas, bloques de código y ejemplos ejecutables aislados en `RunnableExample` que no alteran el avance) acompañada por un `LessonOutline` sticky a la derecha con anclas a las secciones de concepto y a `#practica`.
5. **`LessonWorkbench`:** Práctica progresiva con **al menos 4 ejercicios interactivos** por lección (siempre editables y ejecutables; las demos de solo lectura permanecen en `RunnableExample`), editor CodeMirror con resaltado y sangría para los catorce cursos, salida esperada cuando aplica y consola terminal `#131110`. Los ejercicios científicos pueden mostrar PNG validados devueltos por el worker.
   - Stepper de ejercicios con barra de progreso, estado aprobado/activo por ejercicio y botón de pista opcional desplegable.
   - Acciones: ejecutar, restablecer código inicial y atajo `Ctrl/⌘ + Enter`.
   - Anunciar el resultado de ejecución en una región de estado accesible.
   - Mostrar por separado el `status` de ejecución y si el intento actual es `correct`; un progreso completado en el pasado nunca marca como correcto un intento nuevo fallido.
   - Refrescar el progreso del backend únicamente tras un intento validado como `correct`, y mostrar un banner de desbloqueo al aprobar todos los ejercicios de la lección.
6. **Paginación:** Enlaces claros a lección anterior, siguiente lección (o examen de cierre de unidad, con nota de bloqueo cuando corresponde) y regreso a la portada del curso.

### Examen de unidad (`/aprender/[language]/examen/[unitSlug]`)

Envuelta en `CourseShell`:

1. **Control de acceso (`LockedGate`):** Si aún quedan lecciones de la unidad sin aprobar, muestra `LockedGate` con enlace al siguiente paso pendiente.
2. **`UnitExamWorkbench`:** Evaluación integradora al final de cada unidad con dos partes:
   - **Banner de puntaje y estado:** Resume el puntaje de la parte teórica, la cantidad de retos prácticos resueltos y el estado del examen (aprobado o pendiente), sin emitir certificados ni diplomas.
   - **Pestañas de examen (`Teoría` y `Práctica`):** Preguntas teóricas de opción múltiple con retroalimentación y explicación por pregunta tras evaluar, más retos prácticos ejecutables en CodeMirror con consola terminal.
   - Al aprobar la parte teórica y la práctica, el examen otorga XP y desbloquea la siguiente unidad del curso.

### Inicio de sesión (`/login`)

- Diseño en tarjeta dividida (*split card*): bloque informativo con la lista de beneficios reales (guardar avance, XP, nivel y racha; sin certificados) y bloque de acceso con GitHub y Google como botones separados.
- Mantener un enlace claro para volver a explorar como invitado sin cuenta.
- Mostrar fallas de autenticación o configuración del proveedor dentro de la propia página y conservar el `locale` elegido durante todo el flujo OAuth.

### Perfil (`/perfil`)

- **Banner de identidad:** Nombre y avatar cuando estén disponibles, barra de XP del nivel actual e indicador global de progreso ASCII.
- **4 tarjetas KPI:** Nivel, XP total, racha actual y lecciones completadas.
- **Tarjeta destacada para retomar:** Acceso directo a la siguiente lección pendiente del lenguaje con actividad más reciente.
- **Progreso por lenguaje:** Rejilla de 2 columnas con tarjetas ordenadas por actividad reciente y enlace directo a cada curso.
- **Estados explícitos:** Como invitado, explicar qué se sincroniza al iniciar sesión; si el backend falla o la sesión caducó, mostrar un mensaje claro de recuperación.

## Reglas de interacción y accesibilidad

- No comunicar el progreso ni los resultados solo mediante color; acompañarlos siempre con texto, iconos o barras ASCII/etiquetas.
- Usar enlaces semánticos (`<a href>`) para navegación y botones (`<button>`) para acciones. No usar roles ARIA de menú (`role="menu"`) en la navegación del sitio.
- Toda acción interactiva debe tener foco de teclado visible (`:focus-visible`) y nombre accesible.
- Apuntar a controles táctiles de al menos `44 × 44 CSS px`.
- Respetar `prefers-reduced-motion` en carrusel, `ReadingProgress`, glifos flotantes, drawer y transiciones.
- Usar `aria-current` en la página/lección/breadcrumb actual y `role="progressbar"` con atributos `aria-valuenow`/`aria-valuemax` en indicadores de avance.
- Mantener rutas compartibles e historial nativo del navegador.
- Los estados de carga, vacío, sesión, éxito y error deben ser explícitos.

## Contenido e idiomas

- La interfaz admite español e inglés en rutas con locale (`/es/...`, `/en/...`); español es el valor por defecto.
- Los mensajes de interfaz se centralizan en `web/lib/i18n.ts` con paridad estricta de claves entre `es` y `en`; el selector conserva la ruta y persiste la preferencia en una cookie.
- Las rutas previas sin locale (`/` y `/aprender/**`) redirigen a español. Los flujos de login con GitHub y Google conservan el locale elegido.
- Las traducciones del currículo se guardan como overlays JSON por locale en `Language`, `Concept`, `Lesson` y `UnitExam`; los sidecars de semillas viven en `backend/prisma/seeds/translations/en/`. La consulta GraphQL `concepts(locale: "es" | "en")` proyecta esos textos sobre las mismas filas, sin duplicar cursos o lecciones ni alterar IDs, código, keywords, salidas, claves de evaluación o progreso.
- Las rutas localizadas solicitan el currículo al backend con el locale activo. `web/lib/lesson-localization.ts` queda como fallback para consumidores sin locale del backend; las copias web no deben reemplazar traducciones ya resueltas por el servidor.
- La ruta inglesa muestra un aviso cuando una lección o sus prácticas contienen material en español. El código y las salidas ejecutables se conservan al cambiar de idioma.
- Para sumar una etiqueta de interfaz, añadir la misma clave a los catálogos `es` y `en` de `web/lib/i18n.ts`. Para traducir una lección, añadir sus campos visibles —incluidos ejemplos, ejercicios y examen de unidad— al sidecar del curso en `backend/prisma/seeds/translations/en/`, usando los slugs, títulos fuente e IDs de ítems existentes.
- La traducción no cambia código, palabras clave ni nombres de lenguajes.
- Cada uno de los doce cursos se estructura en **7 unidades progresivas** desde fundamentos hasta dominio avanzado; la validación integral de cada runtime se completa en la Fase 7.
- Usar explicaciones directas y ejemplos cotidianos. Evitar metáforas de infiltración/ciberseguridad cuando no enseñan el concepto.
- Cada lección incluye teoría enriquecida, contexto, comparativa/errores comunes cuando aplican, recorrido en `ConceptVisualizer`, ejemplos ejecutables en `RunnableExample` y **al menos 4 ejercicios progresivos interactivos** en `LessonWorkbench`. Cada práctica ejecutable debe indicar qué cambiar, dónde hacerlo y qué salida se espera; las demos de solo lectura viven en `RunnableExample` y no sustituyen los retos interactivos de `LessonWorkbench`.
- Cada unidad culmina con un examen teórico + práctico (`/aprender/[language]/examen/[unitSlug]`) que desbloquea la siguiente unidad y otorga XP sin emitir certificados ni diplomas.
- El backend devuelve `correct` por intento, separado de `status` de ejecución y del progreso histórico. Una salida esperada vacía no constituye una pauta suficiente; se requiere salida comparable o un harness de validación.
- Los harnesses y casos ocultos viven dentro del JSON de la lección o examen, sin exponerse en GraphQL ni al navegador. Se usan para probar funciones con entradas variadas; SQL compara encabezados, cantidad de filas y valores de cada celda del CSV.
- La estructura de lección es: objetivo, teoría enriquecida con contexto y comparativas/errores comunes cuando aplican, ejemplo comentado (`RunnableExample`), recorrido visual (`ConceptVisualizer`), práctica guiada progresiva de al menos 4 ejercicios (`LessonWorkbench`) y resumen. No mostrar secciones vacías hasta que el currículo tenga ese contenido.

## Mapa del código

La arquitectura web separa tokens y layout puro CSS en `web/app/globals.css`, resolución de rutas e idioma en `web/proxy.ts` y `web/lib/i18n.ts`, y vistas modulares sin dependencias de Tailwind. El inicio combina un carrusel interactivo de lenguajes con `CourseCatalogGrid`. Las rutas de curso, lección y examen comparten `CourseShell` (`300px` sidebar desktop + drawer móvil con filtro terminal y árbol de unidades, lecciones y exámenes). La portada del curso abre con `LanguageCourseHero`, cada lección integra `ReadingProgress`, `ConceptVisualizer`, artículo con `RunnableExample` y `LessonOutline` sticky, y `LessonWorkbench` multi-ejercicio (o `LockedGate`), y cada cierre de unidad ofrece `UnitExamWorkbench` en `/aprender/[language]/examen/[unitSlug]`.

- Guía operativa para agentes: `AGENTS.md`
- Fuente raíz y fuentes/meta/script pre-pintado de tema: `web/app/layout.tsx`
- Tokens globales **Tactile Editorial Terminal**, layout `CourseShell` y responsive: `web/app/globals.css`
- Inicio y selector de lenguajes: `web/app/[locale]/page.tsx`
- Sandbox libre multi-lenguaje y SQL: `web/app/[locale]/sandbox/page.tsx`, `web/app/components/sandbox-workbench.tsx`
- Catálogo filtrable de cursos: `web/app/components/course-catalog-grid.tsx`
- Portada del curso: `web/app/[locale]/aprender/[language]/page.tsx`
- Shell persistente de curso, lección y examen (sidebar + drawer móvil): `web/app/components/course-shell.tsx`
- Hero de portada de curso: `web/app/components/language-course-hero.tsx`
- Índice/búsqueda de curso: `web/app/components/course-navigator.tsx`
- Vista de lección: `web/app/[locale]/aprender/[language]/[lessonId]/page.tsx`
- Vista de examen de unidad: `web/app/[locale]/aprender/[language]/examen/[unitSlug]/page.tsx`
- Barra de progreso de lectura: `web/app/components/reading-progress.tsx`
- Visualizador interactivo de 3 pasos: `web/app/components/concept-visualizer.tsx`
- Ejemplos ejecutables aislados en artículo: `web/app/components/runnable-example.tsx`
- Vista previa sandboxed HTML/CSS (`<iframe sandbox="" srcDoc>`): `web/app/components/browser-preview.tsx`
- Toolkit educativo del curso CTF (decodificador, hashes, registros sintéticos, SQLite en memoria, inspector HTTP por worker y envío de bandera): `web/app/components/ctf-toolkit-panel.tsx`
- Editor de práctica multi-ejercicio y consola: `web/app/components/lesson-workbench.tsx`
- Workbench de examen teórico + práctico de unidad: `web/app/components/unit-exam-workbench.tsx`
- Puerta de bloqueo progresivo para lecciones y exámenes: `web/app/components/locked-gate.tsx`
- Acceso y perfil: `web/app/[locale]/login/page.tsx`, `web/app/[locale]/perfil/page.tsx`
- Catálogo de interfaz y rutas localizadas: `web/lib/i18n.ts`
- Traducción de las primeras cinco lecciones por lenguaje: `web/lib/lesson-localization.ts`
- Nombres, acentos (`--lang-accent-*`) y resúmenes de lenguajes: `web/lib/catalog.ts`

### Tema de laboratorio CTF

El curso `ciberseguridad-ctf` activa `data-course-theme="ctf-terminal"` en `CourseShell`. Conserva el sistema de color global y cambia sus tokens de superficie, borde, texto y acento para un terminal verde legible en tema claro y oscuro. El toolkit usa pestañas accesibles con navegación de teclado y controles de al menos 44 px; los fixtures que presenta son sintéticos. Las consultas SQLite se ejecutan en el worker Python contra una base nueva `:memory:` y el inspector HTTP solo se comunica con el servidor efímero del mismo worker mediante la API de CodeNexus.
- Seguimiento de fases y criterios de aceptación: `PLAN_MEJORAS_WEB.md`

## Checklist de cambios de diseño

Actualizar este documento y `AGENTS.md` cuando cambie alguna decisión:

- [ ] Navegación, rutas o recorrido de aprendizaje
- [ ] Nuevo token, componente o comportamiento responsive
- [ ] Visibilidad de autenticación o progreso
- [ ] Validación del intento actual separada del progreso histórico
- [ ] Comportamiento de tema o idioma
- [ ] Regla de accesibilidad o estructura de contenido

### BrowserPreview para HTML y CSS

Los cursos HTML y CSS usan el evaluador determinista de DOM/hoja de estilos y una vista previa en `<iframe sandbox="" srcDoc>` sin permisos de scripts. El documento del iframe aplica una Content Security Policy restrictiva; el contenido activo y los manejadores inline se eliminan antes de renderizar. En CSS, el fragmento HTML de laboratorio se muestra como fixture de solo lectura. Los acentos de curso son HTML `#c2410c` / `#fb923c` y CSS `#1d4ed8` / `#60a5fa`.
