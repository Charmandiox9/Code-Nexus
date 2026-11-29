# CodeNexus — Sistema de diseño e interfaz

> Especificación viva de la plataforma. Describe la interfaz actual y las decisiones acordadas para las próximas fases. Si la implementación y este documento difieren, actualizar ambos en el mismo cambio.

## Propósito del producto

CodeNexus es una plataforma web para aprender programación. El recorrido principal es:

**Escoger un lenguaje → escoger una lección → entender el concepto → practicar en el editor → revisar el progreso.**

Tomamos ideas de interacción de AprenderRust —unidades, índice del curso, secciones de lección y playground integrado— y las expresamos con contenido, marca y componentes propios de CodeNexus. No habrá certificados, exámenes de certificación ni recompensas asociadas a certificados.

Lenguajes soportados: Python, JavaScript, TypeScript, Java, C, C++, Rust y SQL.

## Mapa de páginas

| Ruta | Propósito | Contenido principal |
| --- | --- | --- |
| `/` | Inicio y selector de lenguaje | Introducción, opción para retomar si hay sesión, resumen de progreso y ocho tarjetas de lenguaje |
| `/aprender/[language]` | Portada del curso | Progreso, duración estimada, acceso a la próxima lección, índice de unidades, búsqueda y lista de lecciones |
| `/aprender/[language]/[lessonId]` | Lección | Breadcrumb, unidad y posición, secciones de concepto y práctica, editor, salida esperada y navegación anterior/siguiente |
| `/login` | Autenticación | Acceso con GitHub o Google y enlace para volver a explorar |
| `/perfil` | Progreso personal | Nivel, XP, racha, lecciones completas y avance por lenguaje |

La navegación principal ofrece **Inicio**, **Lenguajes** y **Mi perfil** cuando hay sesión, o **Iniciar sesión** cuando no la hay. Con sesión, el área de cuenta muestra el nombre/avatar y la acción para cerrar sesión.

### Reglas de navegación

- Cada lenguaje tiene su propia ruta de curso y lista de lecciones.
- Todas las lecciones se pueden explorar. El progreso recomienda la siguiente, sin bloquear las posteriores.
- El índice del curso salta a unidades; el buscador filtra por nombre de lección, título de unidad y descripción.
- Cada lección ofrece enlaces a la anterior, la siguiente y el curso.
- GitHub y Google crean una sesión web cifrada con el JWT del backend. Las vistas consultan el perfil solo después de validar firma, vigencia y usuario del token. Al vencer, el perfil vuelve al estado de invitado y la práctica pide volver a entrar para guardar el resultado.
- Las rutas de lectura y la ejecución permanecen disponibles como invitado. La ejecución invitada no envía `userId`, por lo que no suma XP ni modifica progreso; con sesión válida, el backend registra la actividad y el avance.
- El perfil y el progreso del curso vienen del backend. Los estados sin sesión o con backend no disponible deben explicar lo que ocurre.
- No agregar rutas de certificados ni reclamos de certificados.

## Lenguaje visual

### Paleta actual

La interfaz usa un fondo claro de tono natural, superficies blancas, texto verde oscuro y acentos verdes sobrios. El editor utiliza una superficie verde más oscura; el lima se reserva para la acción de ejecutar y señales positivas. Las tarjetas pueden usar el color característico de cada lenguaje.

| Token | Valor actual | Uso |
| --- | --- | --- |
| `--paper` | `#f4f6f3` | Fondo de página |
| `--surface` | `#ffffff` | Tarjetas y superficies |
| `--ink` | `#172729` | Texto principal |
| `--muted` | `#6a7b7a` | Texto secundario |
| `--line` | `#e1e8e4` | Divisores y bordes |
| `--green` | `#216b55` | Acciones principales y enlaces |
| `--green-dark` | `#174d3f` | Marca y superficies del editor |
| `--lime` | `#dafa74` | Ejecutar código y estado positivo |

La tabla muestra los valores claros. Los pares `--ui-*-light`/`--ui-*-dark` en `web/app/globals.css` definen sus equivalentes y los tokens activos siguen el esquema elegido.

Los colores de fondo, superficies, texto, bordes, progreso, avisos, foco y editor usan pares de tokens claros/oscuros. Mantener los colores semánticos en `web/app/globals.css` y evitar excepciones dispersas por componente.
- El tema por defecto sigue `prefers-color-scheme`. El botón alterna entre sistema y el tema opuesto; la preferencia manual se guarda en `localStorage` bajo `codenexus-color-scheme` y se refleja en `<meta name="color-scheme">`.
- El documento declara `color-scheme: light dark` antes de hidratar, y un script pequeño en el `<head>` aplica el override guardado para evitar el destello inicial. Los controles nativos y scrollbars siguen el esquema del navegador.
- El editor y la terminal forman una superficie oscura propia en ambos temas de página; sus controles nativos también usan esquema oscuro. Salida exitosa y errores conservan etiquetas e iconos, no dependen solo del color.
- La implementación está lista; la inspección visual de contraste, foco y responsive queda para la Fase 7.

### Tipografía y formas

- Tipografía sans: Aptos, Segoe UI y sans-serif del sistema.
- Código y etiquetas de datos pequeñas: SFMono-Regular, Menlo, Consolas y monospace.
- Los títulos usan interletraje compacto y saltos equilibrados; el texto de lectura conserva interlineado y ajuste cómodos.
- Radios moderados: cerca de 8–13 px en controles/tarjetas, 14–18 px en paneles principales y forma de píldora para chips.
- Bordes sutiles; reservar sombras para paneles elevados como editor, acceso y estados hover.
- Los colores de los lenguajes se usan como acentos, no como fondo de tarjetas completas.

### Distribución

- El contenido desktop tiene un ancho máximo cercano a 1180 px y márgenes laterales fluidos.
- El selector de lenguajes usa cuatro columnas en pantallas amplias y dos columnas en pantallas pequeñas.
- La página del curso usa dos columnas: índice sticky con búsqueda y unidades con lecciones.
- La lección coloca lectura y editor lado a lado en desktop; en pantallas angostas se apilan.
- Los cortes responsive actuales son 900 px, 700 px, 620 px y 390 px. Mantener fluidez entre cortes y evitar desbordamiento horizontal de la página.
- La duración se muestra como aproximación explícita de cinco minutos por lección hasta que existan datos reales.

## Especificación de vistas

### Inicio y selector de lenguaje

1. La elección de lenguaje es la acción principal.
2. Explicar que el contenido se puede leer y el código practicar desde el navegador.
3. Si la persona inició sesión y tiene lecciones pendientes, ofrecer retomar desde la próxima.
4. Mostrar los ocho lenguajes con número total y completado de lecciones.
5. Con sesión, mostrar nivel, racha, XP y total de lecciones completas.
6. Sin sesión, explicar que iniciar sesión guarda el progreso; no bloquear la exploración.

Anatomía de una tarjeta de lenguaje: marca/color, nombre, descripción corta, avance completado/total, porcentaje y barra de progreso.

### Portada del curso

1. Breadcrumb que vuelve al selector.
2. Identidad y resumen del curso, lecciones completadas/total y tiempo aproximado.
3. Enlace destacado a la siguiente lección recomendada o estado de ruta completa.
4. Aviso para iniciar sesión y sincronizar progreso cuando no hay sesión.
5. Índice sticky de unidades con búsqueda accesible y enlaces a cada sección.
6. Unidades con título, descripción, conteo de avance y lista de lecciones.
7. Lecciones con estado completada/recomendada, título y recompensa XP.

La búsqueda necesita nombre accesible, uso por teclado, actualización anunciada de resultados y un estado vacío que permita corregir la consulta.

### Vista de lección

- Mantener breadcrumb e indicar unidad y posición, por ejemplo, “Lección 3 de 18”.
- Ofrecer anclas directas a concepto y práctica.
- En pantallas amplias, mantener lectura junto al editor; apilarlos en móvil.
- Acciones del editor: ejecutar, restablecer código inicial y atajo Ctrl/⌘ + Enter.
- Si existe, mostrar la salida esperada; anunciar el resultado real en una región de estado.
- Mostrar por separado el estado de ejecución y si el intento actual es correcto; un progreso completado en el pasado no convierte en correcto un intento nuevo.
- Refrescar el progreso del backend solo tras un intento validado como correcto.
- Ofrecer navegación anterior/siguiente y vuelta al curso.

### Inicio de sesión

- Explicar qué se guarda: avance, XP, nivel y racha.
- Presentar GitHub y Google como acciones separadas.
- Mantener un enlace claro para volver a explorar sin cuenta.
- Mostrar fallas de autenticación o configuración del proveedor en la página.

### Perfil

- Mostrar nombre y avatar cuando estén disponibles.
- Resumir nivel, XP, racha actual y lecciones completadas.
- Mostrar progreso por lenguaje con enlaces directos a cursos.
- Como invitado, explicar el valor de iniciar sesión; si falla el backend, ofrecer un mensaje de recuperación.

## Reglas de interacción y accesibilidad

- No comunicar el progreso solo mediante color; acompañarlo con texto, iconos y etiquetas.
- Usar enlaces semánticos para navegación y botones para acciones. No usar roles ARIA de menú en la navegación del sitio.
- Toda acción interactiva debe tener foco de teclado visible y nombre accesible.
- Apuntar a controles táctiles de al menos 44 × 44 CSS px.
- Respetar `prefers-reduced-motion`.
- Usar `aria-current` en la página/breadcrumb actual y roles/valores de progressbar en indicadores de avance.
- Mantener rutas compartibles e historial nativo del navegador.
- Los estados de carga, vacío, sesión, éxito y error deben ser explícitos.

## Contenido e idiomas

- La interfaz admite español e inglés en rutas con locale (`/es/...`, `/en/...`); español es el valor por defecto.
- Los mensajes de interfaz se centralizan en `web/lib/i18n.ts`; el selector conserva la ruta y persiste la preferencia en una cookie.
- Las rutas previas sin locale redirigen a español. Los flujos de login con GitHub y Google conservan el locale elegido.
- Las traducciones del currículo deben añadirse como contenido localizado asociado a la misma lección; nunca duplicar lecciones ni alterar IDs, código, keywords o progreso.
- Las primeras cinco lecciones de cada lenguaje tienen títulos, teoría e instrucciones en inglés en `web/lib/lesson-localization.ts`; el código, keywords y salidas ejecutables permanecen intactos.
- Las lecciones posteriores usan español hasta que se agreguen sus traducciones; la ruta inglesa muestra un aviso explícito sobre esta cobertura parcial.
- Para sumar una etiqueta de interfaz, añadir la misma clave a los catálogos `es` y `en` de `web/lib/i18n.ts`. Para sumar una lección, añadir título, teoría e instrucciones en la posición correspondiente de `web/lib/lesson-localization.ts`; no duplicar registros ni traducir código, keywords o salida evaluada.
- La traducción no cambia código, palabras clave ni nombres de lenguajes.
- Las ocho rutas cuentan con 40 lecciones revisadas y organizadas desde fundamentos hasta temas avanzados; la validación de cada runtime queda pendiente para la Fase 7.
- Usar explicaciones directas y ejemplos cotidianos. Evitar metáforas de infiltración/ciberseguridad cuando no enseñan el concepto.
- Cada práctica ejecutable debe indicar qué cambiar, dónde hacerlo y qué salida se espera. Mantener demos de observación separadas de retos que requieren editar código.
- El backend devuelve `correct` por intento, separado de `status` de ejecución y del progreso histórico. Una salida esperada vacía no constituye una pauta suficiente; se requiere salida comparable o un harness de validación.
- Los harnesses y casos ocultos viven dentro del JSON de la lección, pero no se exponen en GraphQL ni al navegador. Se usan para probar funciones con entradas variadas; SQL compara encabezados, cantidad de filas y valores de cada celda del CSV.
- La estructura objetivo de lección es: objetivo, explicación corta, ejemplo comentado, práctica guiada, reto independiente y resumen. No mostrar secciones hasta que el currículo tenga ese contenido.

## Hoja de ruta de temas

- Temas disponibles: claro y oscuro.
- El valor inicial sigue la preferencia del sistema operativo; el selector permite volver a ese valor o fijar temporalmente el opuesto.
- La preferencia manual se guarda localmente, se sincroniza entre pestañas y se aplica antes del primer pintado.
- La revisión visual final de contraste y foco se completa en la Fase 7.

## Mapa del código

La página de lección organiza el recorrido en tres áreas: ruta del lenguaje, lectura con ejemplos ejecutables de solo lectura e índice de secciones. La práctica queda al final en una tarjeta con resultado esperado y consola. CodeMirror aporta sintaxis y sangría en los ocho lenguajes. Los ejemplos de lectura usan el sandbox sin guardar avance, mientras que la práctica mantiene la corrección y el progreso de la lección.

El inicio presenta un carrusel manual de los ocho lenguajes con navegación táctil, botones, teclado y una terminal con ejemplos propios. La paleta usa índigo para navegación y acciones, azul pizarra como base y menta para los resultados de la terminal. El curso y sus lecciones comparten un índice por unidades que identifica la lección activa y el progreso. La teoría y las consignas admiten Markdown con tablas y fragmentos de código. El perfil ofrece un acceso directo a la siguiente lección pendiente de un lenguaje ya iniciado y mantiene el desglose del avance por lenguaje.

La revisión pública de [AprenderRust](https://aprenderust.dev) incluyó el menú de la portada, lecciones de fundamentos y avanzadas, playground, progreso y acceso. La portada agrupa el temario en unidades. Las lecciones combinan un artículo con secciones, bloques de código y navegación lateral. El playground tiene un espacio dedicado y el acceso tiene su propia ruta. CodeNexus usa estos patrones con un carrusel multilenguaje y una práctica integrada en cada lección.

- Tokens globales y reglas responsive: `web/app/globals.css`
- Selector principal de lenguajes: `web/app/[locale]/page.tsx`
- Portada del curso: `web/app/[locale]/aprender/[language]/page.tsx`
- Índice/búsqueda de curso: `web/app/components/course-navigator.tsx`
- Vista de lección: `web/app/[locale]/aprender/[language]/[lessonId]/page.tsx`
- Editor de práctica: `web/app/components/lesson-workbench.tsx`
- Acceso y perfil: `web/app/[locale]/login/page.tsx`, `web/app/[locale]/perfil/page.tsx`
- Catálogo de interfaz y rutas localizadas: `web/lib/i18n.ts`
- Traducción de las primeras cinco lecciones por lenguaje: `web/lib/lesson-localization.ts`
- Nombres, acentos y resúmenes de lenguajes: `web/lib/catalog.ts`
- Seguimiento y criterios de aceptación: `PLAN_MEJORAS_WEB.md`

## Checklist de cambios de diseño

Actualizar este documento cuando cambie alguna decisión:

- [ ] Navegación, rutas o recorrido de aprendizaje
- [ ] Nuevo token, componente o comportamiento responsive
- [ ] Visibilidad de autenticación o progreso
- [ ] Validación del intento actual separada del progreso histórico
- [ ] Comportamiento de tema o idioma
- [ ] Regla de accesibilidad o estructura de contenido
