# Plan de mejoras para CodeNexus Web

## Objetivo

Convertir la web de CodeNexus en una plataforma de aprendizaje guiado para los ocho lenguajes que ya soporta (Python, JavaScript, TypeScript, Java, C, C++, Rust y SQL), inspirada en los patrones de navegación y práctica de AprenderRust. La interfaz y el contenido serán propios de CodeNexus. No se implementarán certificados.

## Estado actual observado

- La web ya está implementada con Next.js App Router y obtiene el currículo y el progreso del backend.
- Hay rutas para portada, curso y lección; la lección presenta teoría, instrucciones y un editor basado en `textarea`.
- El currículo tiene ocho lenguajes, y los seeds incluyen instrucciones, teoría, código inicial, salida esperada y algunos quizzes. El contenido visible está en español.
- Las primeras lecciones de Python usan una ambientación de “mainframe/infiltración”, que puede distraer del objetivo pedagógico para principiantes.
- No hay infraestructura de idioma de interfaz ni selector de tema. Los estilos actuales usan una paleta clara fija.
- OAuth con GitHub y Google, guardado de progreso y ejecución de código ya forman parte de la aplicación; las mejoras deben preservar esas integraciones.
- Hay configuración en `backend/.env`, `web/.env` y `app/.env`, además de plantillas por servicio. Compose carga `backend/.env`; Next y Flutter tienen necesidades de ejecución distintas.

## Dirección de experiencia

Tomar como referencia de interacción de AprenderRust: índice lateral de lecciones agrupado por unidades, progreso por unidad y curso, lecciones con secciones navegables, práctica integrada en la misma ruta, salida del compilador, pistas y navegación anterior/siguiente. Mantener estas ideas sin copiar marca, ilustraciones, textos ni diseño exacto. Omitir exámenes de certificación, páginas de certificado y recompensas vinculadas a certificados.

### Mapa de páginas

- `/`: home y selector de lenguaje. Resume la propuesta, enlaza a los ocho cursos y muestra el estado de avance cuando hay sesión.
- `/aprender/[language]`: portada del curso, progreso del lenguaje y unidades con todas sus lecciones accesibles; el avance recomienda por dónde continuar sin bloquear.
- `/aprender/[language]/[lessonId]`: detalle de lección con concepto, consigna, editor y resultado, más enlaces a la lección anterior/siguiente.
- `/login`: acceso con GitHub o Google, con opción de volver a explorar como invitado.
- `/perfil`: nivel, XP, racha y avance por lenguaje; como invitado explica qué se guarda al iniciar sesión.

La navegación principal debe enlazar Inicio, Lenguajes, Perfil o Iniciar sesión, según el estado de la sesión. No se crea una ruta de certificado.

## Fases de trabajo

### Seguimiento general

- [x] Fase 0 — alcance y configuración local.
- [x] Fase 1 — sistema visual base y navegación (implementación; inspección visual pendiente en Fase 7).
- [x] Fase 2 — rediseño editorial piloto de las primeras cinco lecciones por lenguaje (40); validación runtime en Fase 7.
- [ ] Fase 3 — contenido de las 320 lecciones rediseñado; validación en runtimes pendiente en Fase 7.
- [x] Fase 4 — español e inglés (interfaz y primeras cinco lecciones por lenguaje).
- [x] Fase 5 — tema claro y oscuro (implementación; inspección visual pendiente en Fase 7).
- [x] Fase 6 — progreso, sesión y acceso de invitado (implementación; validación integral pendiente en Fase 7).
- [ ] Fase 7 — validación manual y documentación final.

Las casillas se marcan al completar implementación o revisión de cada tarea; los recorridos integrales de aceptación quedan para la Fase 7.

### Fase 0 — Alinear alcance y preparar configuración · COMPLETADA

- [x] Definir el mapa de navegación: inicio, selector de lenguaje, curso, lección, perfil e inicio de sesión.
- [x] Fijar el alcance editorial inicial en las primeras cinco lecciones de cada uno de los ocho lenguajes.
- [x] Auditar variables por consumidor: backend, Next.js, Flutter y Compose.
- [x] Usar `.env` raíz ignorado como fuente local y proyecciones filtradas para cada servicio.
- [x] Mantener `.env.example`, documentar sincronización y excluir secretos reales del repositorio.

**Criterio de salida:** un comando/documento de inicio para Kiri y entorno local identifica qué variables requiere cada servicio, dónde se consumen y cómo se generan los archivos locales sin imprimir secretos.

#### Decisiones cerradas en la fase 0

- **Inicio:** resumen de “continuar aprendiendo”, acceso a los ocho cursos y progreso; sin certificados ni llamadas a certificación.
- **Curso:** unidades agrupadas con avance y lista lateral/persistente; las lecciones quedan navegables libremente y el progreso recomienda el siguiente paso sin bloquear el resto.
- **Lección:** contenido en secciones navegables, práctica integrada, editor/salida, pista y solución opcionales, además de anterior/siguiente.
- **Acceso:** leer y preparar código debe funcionar como invitado; iniciar sesión con GitHub o Google se usa para guardar y sincronizar el progreso. La ejecución como invitado requiere confirmar/autorización del backend durante su fase de implementación.
- **Contenido inicial:** primeras cinco lecciones por cada uno de los ocho lenguajes, en español e inglés. El código y la terminología propia de cada lenguaje no se traducen.
- **Rutas de idioma:** `/es/...` y `/en/...`, español predeterminado, conservando redirecciones desde las rutas actuales.
- **Entorno:** `.env` raíz es la única fuente editable local. Los archivos `backend/.env`, `web/.env.local` y `app/.env` son proyecciones generadas y filtradas por consumidor.

#### Auditoría y trabajo realizado

- Se añadieron `.env.example` y `scripts/sync-env.ps1`. `-MigrateExisting` reúne las variables de los archivos de servicio existentes sin mostrarlas; después, `scripts/sync-env.ps1` regenera los tres archivos de servicio.
- Se migraron los valores locales existentes a `.env` raíz, que está ignorado por Git. El archivo antiguo `web/.env` fue reemplazado por `web/.env.local` filtrado.
- Se verificó la separación de variables: Flutter recibe solo `API_URL`/`WS_URL`; Next no recibe `JWT_SECRET` ni `GITHUB_CLIENT_SECRET`; backend conserva sus credenciales de servidor; Compose recibe sus valores desde la raíz y genera URLs internas con nombres de servicio.
- Se actualizó `docker-compose.yml` para que credenciales de PostgreSQL, RabbitMQ, MinIO y la base sandbox salgan de `.env` raíz con valores locales de respaldo.
- Se documentaron los comandos de preparación, la matriz de variables y los pasos para abrir `docker-compose.yml` en Kiri y usar **Aplicar** en [README.md](README.md).
- **Cuidado con los datos:** el seed fue cambiado a reconciliación idempotente por lenguaje y título, preservando IDs y progreso. Aun así, ejecútalo solo al preparar una base nueva o publicar cambios curriculares intencionales.

#### Cómo ejecutar la preparación

Si ya existen `.env` de servicio, desde la raíz:

```powershell
.\scripts\sync-env.ps1 -MigrateExisting
```

Luego de cambiar `.env` raíz, sincronizar las proyecciones:

```powershell
.\scripts\sync-env.ps1
```

### Fase 1 — Sistema visual y navegación de aprendizaje · IMPLEMENTACIÓN COMPLETADA

- [x] Definir base visual semántica para la experiencia clara: superficies, texto, acento, bordes, tipografía, foco visible y movimiento reducido. El tema oscuro se implementa en Fase 5.
- [x] Añadir navegación principal a Inicio, Lenguajes, Perfil o Login según el estado de sesión.
- [x] Crear índice fijo de unidades en la vista de curso, con enlaces internos a cada unidad.
- [x] Añadir búsqueda de lecciones que filtra nombres y unidades y comunica la cantidad de coincidencias.
- [x] Hacer todas las lecciones accesibles y marcar visualmente el siguiente paso recomendado; no bloquear unidades posteriores.
- [x] Añadir llamada a retomar en Home para usuarios con sesión y en cada curso mostrar la próxima lección o el estado de ruta terminada.
- [x] Mostrar progreso de curso y unidad, cantidad de lecciones y duración aproximada (estimación explícita de cinco minutos por lección).
- [x] Organizar el detalle en breadcrumb, unidad, posición, secciones ancladas de concepto/práctica, editor, salida esperada y estados de ejecución.
- [x] Añadir restablecer el código, atajo Ctrl/⌘ + Enter y navegación anterior/siguiente.
- [x] Adaptar índice y listas a móvil; mantener áreas táctiles de al menos 44 px en navegación y acciones principales, y editor con desplazamiento horizontal propio.
- [x] Documentar arquitectura visual, navegación, reglas de interacción y hoja de ruta en [design.md](design.md).
- [ ] Revisar visualmente desktop y móvil en la Fase 7; no se marca como validado hasta hacer el recorrido manual.

**Criterio de salida:** se puede iniciar desde cualquier curso, seguir la ruta, reconocer la lección actual y volver al curso con el progreso visible.

### Fase 2 — Rediseño piloto de las primeras lecciones · CONTENIDO COMPLETADO

- [x] Inventariar las primeras cinco lecciones de Python, JavaScript, TypeScript, Java, C, C++, Rust y SQL.
- [x] Detectar problemas evidentes de prerrequisitos, repetición, instrucciones y narrativa en el lote inicial.
- [x] Agregar orden explícito por lección (`orderIndex`) y migración aditiva; reemplazar el borrado completo del seed por actualización/creación que conserva IDs y progreso.
- [x] Reescribir títulos, objetivos, teoría e instrucciones con una idea central por lección para los 40 registros iniciales.
- [x] Establecer progresión inicial por lenguaje: primer contacto/demo, fundamentos y prácticas graduadas, adaptadas a cada runtime.
- [x] Completar consignas, código inicial y salida esperada de las prácticas ejecutables; convertir los quizzes tempranos no soportados por la vista web en prácticas de código.
- [ ] Ejecutar y revisar cada salida en su runtime (validación integral en Fase 7); no se ejecutó el seed ni la migración en la base local.
- [ ] Añadir pistas/soluciones solo si la evaluación editorial detecta que hacen falta; la estructura actual del contenido no las modela.
- [x] Cambiar el esquema solo donde hacía falta para el orden curricular: migración aditiva y seed idempotente que conserva IDs/progreso (migración y seed aún no se ejecutan en la base del usuario).

#### Avance por lenguaje (primeras cinco lecciones)

- [x] Python — fundamentos, variables, reasignación, cálculos y cadenas.
- [x] JavaScript — consola, tipos, variables/cálculos, plantillas y comparaciones; el quiz temprano se cambió por práctica.
- [x] TypeScript — tipos, anotaciones, arreglos y objeto tipado; el quiz temprano se cambió por práctica.
- [x] Java — clase/main, salida, saltos de línea y comentarios.
- [x] C — compilación, tipos, variables, formato y operaciones.
- [x] C++ — consola, `std::cout`, variables, `std::string` y operaciones.
- [x] Rust — se reemplazaron cinco lecciones placeholder repetidas por una progresión de fundamentos.
- [x] SQL — consultas, selección de columnas, ordenamiento/límite y filtros; el quinto paso quedó como práctica SQL.

#### Hallazgos del inventario inicial

- Python tenía una asignación incompleta que producía un error de sintaxis en el código inicial de la tercera lección.
- Rust repetía texto placeholder y ejemplos casi idénticos en sus cinco primeras lecciones; las instrucciones no correspondían al código de inicio.
- JavaScript y TypeScript colocaban un quiz como quinta lección, pero GraphQL no expone sus opciones; esos pasos se reemplazaron por prácticas de código que el editor puede ejecutar.
- SQL usa un conjunto de datos concreto; se conserva su salida tabular y queda pendiente validarla contra la base de práctica en Fase 7.
- C, C++ y Java comenzaban con instrucciones y ambientación narrativa mezcladas; sus unidades iniciales se reescribieron con conceptos y tareas directas.
- El seed anterior borraba lenguajes, conceptos y lecciones. Se cambió a reconciliación por slug/título y actualización de filas para preservar IDs/progreso; los registros antiguos ya no se eliminan automáticamente. La ejecución del seed no se realizó.

**Criterio de salida editorial:** las primeras cinco lecciones por lenguaje explican el objetivo, proponen código inicial ejecutable o una consigna clara y definen la salida esperada. La revisión real de cada runtime queda registrada para la Fase 7. No se borra ni reinicia progreso existente. Este piloto fija el patrón editorial y técnico para la Fase 3.

### Fase 3 — Rediseño del currículo completo · CONTENIDO COMPLETADO; VALIDACIÓN PENDIENTE

Se rediseñaron las 320 lecciones de las ocho rutas y se armonizó el piloto de la Fase 2 para que cada lenguaje avance de forma acumulativa desde fundamentos hasta temas avanzados. Se revisaron orden, objetivos, explicaciones, ejemplos, prácticas y dependencias del runtime. La ejecución real de cada práctica queda pendiente de la validación de Fase 7.

- [x] Inventariar 320 lecciones en 8 cursos (40 por lenguaje), con unidades, orden y tipo.
- [x] Definir una progresión de prerrequisitos y objetivos por unidad, identificando duplicados, saltos y temas faltantes.
- [x] Reordenar/reagrupar unidades para construir caminos acumulativos sin bloquear navegación.
- [x] Reescribir explicaciones, instrucciones, ejemplos y prácticas de las ocho rutas con la plantilla de Fase 2.
- [ ] Revisar los retos de cada runtime, sus entradas/salidas y validación, incluyendo SQL y compilados.
- [x] Preservar IDs de lección con `previousTitle` en cada título renombrado; no se eliminaron registros del seed.
- [x] Dividir el trabajo en lotes por lenguaje y actualizar este checklist conforme se completa cada ruta.

#### Estado por ruta (40 lecciones cada una)

- [x] Python — ruta completa: 40/40 lecciones rediseñadas (5 del piloto + 35 de Fase 3).
- [x] JavaScript — ruta completa: 40/40 lecciones rediseñadas (5 del piloto + 35 de Fase 3).
- [x] TypeScript — ruta completa: 40/40 lecciones rediseñadas (5 del piloto + 35 de Fase 3).
- [x] Java — ruta completa: 40/40 lecciones rediseñadas (5 del piloto + 35 de Fase 3).
- [x] C — ruta completa: 40/40 lecciones rediseñadas (5 del piloto + 35 de Fase 3).
- [x] C++ — ruta completa: 40/40 lecciones rediseñadas (5 del piloto + 35 de Fase 3).
- [x] Rust — ruta completa: 40/40 lecciones rediseñadas (5 del piloto + 35 de Fase 3).
- [x] SQL — ruta completa: 40/40 lecciones rediseñadas (5 del piloto + 35 de Fase 3).

El piloto de la Fase 2 cubre las primeras cinco de cada ruta; las casillas anteriores registran el trabajo adicional de esta fase para completar los cursos.

#### Progresión curricular resultante

- **Python:** fundamentos → condiciones → bucles → funciones → colecciones → clases y objetos.
- **JavaScript:** fundamentos → condiciones y bucles → funciones y alcance → arreglos → objetos → alcance, `this` y prototipos → asincronía.
- **TypeScript:** tipos básicos → funciones y uniones → interfaces, clases y objetos → genéricos → enums y comprobación de tipos → promesas → módulos y tipos avanzados.
- **Java:** fundamentos → variables y tipos → condiciones → bucles → arreglos → clases y objetos → métodos.
- **C:** fundamentos → condiciones y bucles → punteros y direcciones → arreglos y cadenas → funciones → estructuras → memoria dinámica.
- **C++:** fundamentos → condiciones y bucles → arreglos y colecciones → funciones → punteros y referencias → clases y polimorfismo → plantillas y biblioteca estándar.
- **Rust:** fundamentos → ownership y préstamos → structs y traits → enums y pattern matching → errores recuperables → concurrencia.
- **SQL:** consultas básicas → orden y paginación → texto y valores `NULL` → joins → agregaciones → agrupación → subconsultas y clasificación.

**Criterio de salida:** las ocho rutas completas tienen progresión explícita, objetivos y prácticas coherentes; el progreso existente se conserva o cuenta con una migración/mapeo aprobado antes de cualquier cambio de identidad.

### Fase 4 — Internacionalización español/inglés · COMPLETADA

- [x] Centralizar mensajes de interfaz por locale, con español por defecto y fallback de rutas antiguas a español.
- [x] Traducir interfaz principal, autenticación, progreso, errores comunes, navegación básica y estados del editor.
- [x] Traducir títulos y descripciones de unidades, tipos de lección y mensajes conocidos del backend; conservar stdout y diagnósticos nativos de compiladores para facilitar la depuración.
- [x] Traducir títulos, teoría e instrucciones de las primeras cinco lecciones de los ocho lenguajes; el código, keywords y salidas ejecutables se conservan.
- [x] Añadir selector persistente y URLs `/es/...` y `/en/...`, conservando la ruta al cambiar idioma y redirigiendo rutas existentes.
- [x] Documentar el catálogo de interfaz y la estrategia para traducir más contenido sin cambiar IDs de lección ni progreso.
- [x] Avisar en inglés cuando una lección posterior a las primeras cinco todavía usa contenido en español.

**Criterio de salida:** interfaz y primeras cinco lecciones de los ocho lenguajes en español e inglés; el contenido posterior conserva español con aviso explícito. Cambiar el idioma conserva la ruta, el ID y el progreso de la lección.

### Fase 5 — Tema claro y oscuro · IMPLEMENTADA

- [x] Definir tokens para claro/oscuro en páginas, tarjetas, progreso, avisos, bordes, texto y foco.
- [x] Adaptar editor, terminal, resultados, controles de OAuth y estados de error a ambos temas.
- [x] Añadir selector de tema, preferencia inicial del sistema y persistencia local con retorno al sistema.
- [x] Aplicar la preferencia guardada antes del primer pintado y sincronizar cambios de tema entre pestañas.
- [ ] Revisar visualmente contraste, foco, estados del editor y controles responsive en ambos temas (Fase 7).

**Criterio de salida:** implementación lista; cierre visual sujeto a la revisión de contraste y responsive de la Fase 7.

### Fase 6 — Progreso y acceso · IMPLEMENTADA

- [x] Integrar inicio, cursos, lecciones y perfil con la sesión OAuth de GitHub y Google; usar el perfil verificado para mostrar progreso.
- [x] Verificar el soporte existente del backend para ejecución sin `userId`; habilitar práctica de invitado sin guardar XP ni progreso, y reservar persistencia para sesiones autenticadas.
- [x] Verificar firma, vencimiento y correspondencia de usuario del JWT antes de cargar el perfil o asociar una ejecución; limpiar la cookie al detectar una sesión vencida en una ejecución.
- [x] Mantener públicas las rutas de lectura y explicar el inicio de sesión para sincronizar el avance.
- [x] Distinguir sesión vencida de backend no disponible en perfil y recuperación de acceso; mantener visibles GitHub y Google ante una cookie antigua.
- [x] Traducir los mensajes principales de práctica invitada, acceso y guardado a español e inglés.
- [ ] Recorrer OAuth, progreso persistente y recuperación entre dispositivos manualmente en Fase 7.

**Criterio de salida:** lectura y práctica no bloquean la exploración inicial; el progreso se asocia a un JWT válido y la comprobación manual entre sesiones y dispositivos se completa en Fase 7.

### Fase 7 — Validación de extremo a extremo y entrega · AUTOMATIZACIÓN EN VERDE; VALIDACIÓN OAUTH REAL PENDIENTE

- [x] Compilar la web de producción; corregir el `<script>` inline que provocaba un error de React durante el render.
- [x] Compilar backend después de regenerar Prisma Client; corregir dos comas faltantes en el seed SQL.
- [x] Compilar sintácticamente el worker Python y el seed SQL.
- [x] Validar la sintaxis e interpolación de Compose con `docker compose config --quiet`.
- [x] Ejecutar `npm test -- --runInBand`: 4 suites y 4 pruebas pasaron después de reparar los proveedores incompletos en sus tests.
- [x] Revisar en navegador la home en español y confirmar las tarjetas de los ocho lenguajes; backend desconectado, por lo que no cargó currículo/progreso del servidor.
- [ ] Recorrer manualmente curso, lecciones, login y perfil; revisar desktop/móvil, ambos idiomas y ambos temas.
- [x] Ejecutar ejercicios correctos e incorrectos de los cursos en runtime: `validate-seeds.ts --all` aprobó 2.527 checks para los 14 cursos en Kiri.
- [ ] Confirmar OAuth y persistencia/recuperación de progreso con cuentas de GitHub y Google.
- [x] Aplicar el Compose actual desde Kiri; backend, Postgres, RabbitMQ, sandbox-db y las dos réplicas web están saludables.
- [x] Actualizar README con resultados, requisitos de Kiri, operación y limitaciones encontradas.

**Validación automatizada:** Playwright visual E2E aprobó 13/13 casos; `i18n.ts` tiene 261 claves ES/EN idénticas, el build de web/backend y los E2E del backend pasan, y `configcheck`, migraciones y seed terminaron correctamente en Kiri. Los puertos de servicios auxiliares están limitados a loopback. Los endpoints OAuth devuelven el redirect esperado a GitHub/Google, pero no se completó el flujo con una cuenta real ni se verificó recuperación entre dispositivos.

**Criterio de salida:** los flujos principales funcionan con el backend y los servicios Compose actuales; no se añade certificado.

### Correcciones derivadas de la auditoría técnica · IMPLEMENTADAS; VALIDACIÓN PENDIENTE

- [x] Proteger operaciones GraphQL de usuario con JWT y limitar modificaciones administrativas a `ADMIN_USER_IDS`.
- [x] Retirar la mutación heredada que permitía acreditar artículos arbitrarios con cristales y exigir IDs OAuth de Google configurados por entorno.
- [x] Asociar ejecuciones autenticadas al `sub` verificado del JWT y validar el token de WebSocket; limitar origen CORS y tamaño de payload.
- [x] Validar secretos obligatorios, únicos y suficientemente largos antes de iniciar servicios; retirar credenciales de respaldo conocidas.
- [x] Hacer que Compose espere migraciones antes del backend y que los workers esperen la inicialización de permisos de lectura SQL.
- [x] Aislar el worker en red interna de ejecución, limitar CPU/memoria/procesos/salida y correr programas del usuario sin privilegios.
- [x] Limitar longitud y lenguajes de código también en backend, y acotar trabajos pendientes de RabbitMQ.
- [x] Evitar duplicar XP/progreso por completar concurrentemente la misma lección.
- [x] Guardar borradores del editor localmente por usuario, curso y lección, con límite de tamaño.
- [x] Manejar sesión vencida en el editor y documentar rotación de credenciales cuando ya existen volúmenes con datos.
- [ ] Validar manualmente login, autorización, ejecución por lenguaje, persistencia, idioma/tema y arranque con Kiri durante Fase 7.

**Límite conocido:** el worker endurecido sigue ejecutando cada proceso dentro de un contenedor compartido; no equivale a una microVM o un contenedor efímero por ejecución. No exponer el servicio públicamente como sandbox hostil de producción sin una capa de aislamiento por tarea.

## Decisiones y recomendaciones

- **Alcance inicial de contenido:** cinco primeras lecciones por lenguaje; es una propuesta concreta para cubrir fundamentos comunes sin rehacer las 320 lecciones de una vez.
- **`.env`:** centralizar la fuente de configuración ayuda a evitar divergencias, pero no conviene inyectar un archivo con todos los secretos en cada servicio. La propuesta es una fuente raíz local ignorada por Git y archivos generados/filtrados por servicio. La configuración de Flutter que termine dentro del cliente debe ser pública; secretos OAuth y del backend solo permanecen en procesos de servidor.
- **REA MCP:** sirve para investigar sitios/aplicaciones y aportar evidencia sobre sus patrones. No forma parte de la app ni hace falta para implementar el plan. En esta sesión no está registrado como MCP; su repositorio describe un setup local mediante `npx rea-agents setup`, así que su instalación se evaluaría aparte y con revisión de los cambios que aplica a la configuración del agente.
- **Base de datos y currículos ES/EN:** las traducciones se almacenan como overlays JSON en `Language`, `Concept`, `Lesson` y `UnitExam`; los sidecars ingleses se mantienen en `backend/prisma/seeds/translations/en/`. `concepts(locale)` proyecta los textos visibles sin duplicar registros ni alterar IDs, código, salidas, claves de evaluación o progreso. La migración `20261203000000_add_curriculum_translations` es aditiva; se aplicó en Kiri y el seed idempotente sincronizó los 14 cursos.

## Orden recomendado

Fase 0 → Fase 1 → Fase 2 (piloto) → Fase 3 (currículo completo) → Fases 4 y 5 (pueden avanzar en paralelo una vez fijados el contenido y los tokens) → Fase 6 → Fase 7.

## Referencias

- AprenderRust: https://aprenderust.dev/
- REA: https://github.com/morluto/rea
- Vistas actuales de CodeNexus: `web/app/page.tsx`, `web/app/aprender/[language]/page.tsx`, `web/app/aprender/[language]/[lessonId]/page.tsx`
- Contenido y esquema actuales: `backend/prisma/seeds/` y `backend/prisma/schema.prisma`

## Regla de racha diaria

- Una lecciÃ³n cuenta como actividad cuando se completa por primera vez; puede pertenecer a cualquier unidad o curso.
- El dÃ­a se calcula con la zona IANA del navegador (por ejemplo, `America/Santiago`) enviada junto al intento correcto y guardada en el perfil. Si falta o no es vÃ¡lida, se usa la zona previamente guardada y, en Ãºltimo caso, UTC.
- Varias lecciones completadas en el mismo dÃ­a local cuentan como una sola jornada. Una actividad en el dÃ­a local siguiente incrementa la racha; si se omite un dÃ­a, la siguiente lecciÃ³n completada inicia una racha de un dÃ­a.
- El perfil muestra cero cuando la Ãºltima actividad quedÃ³ a mÃ¡s de un dÃ­a local, aunque la normalizaciÃ³n persistida ocurre en la siguiente lecciÃ³n completada.
