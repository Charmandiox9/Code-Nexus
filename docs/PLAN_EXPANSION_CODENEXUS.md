# Plan Maestro de Expansión de CodeNexus (Fases 0–7)

> Documento de arquitectura de software y producto para la expansión integral de **CodeNexus**. Define el paso desde la plataforma actual de 8 lenguajes hacia un ecosistema de **14 rutas formativas**, un **Sandbox Libre multi-archivo tipo OnlineGDB con SQL acotado**, un **motor de vista previa segura en navegador** para HTML/CSS, nuevos runtimes aislados en Docker (`Go`, `Python Científico`, `Express/Node.js`) y un entorno dedicado **Terminal / Kali CTF** con toolkit integrado para **Ciberseguridad y Hacking Ético**.

---

## 1. Resumen ejecutivo y mapa de hitos

### 1.1 Estado actual verificado del repositorio

El repositorio parte de una base sólida consolidada en tres hitos recientes:

- **`877d25d` (`feat(curriculum): add expanded eight-language learning paths`)**: consolidó los **8 cursos actuales** (`python`, `javascript`, `typescript`, `java`, `c`, `cpp`, `rust`, `sql`), cada uno con **7 unidades progresivas**, **228 lecciones** totales (`456` `RunnableExample`, `912` ejercicios en `LessonWorkbench`), **344** preguntas teóricas y **152** retos prácticos de examen de unidad documentados en [`./curriculum/README.md`](./curriculum/README.md), junto con la reconciliación idempotente en `backend/prisma/seed.ts` y la validación estructural/runtime en `backend/prisma/seeds/validate-seeds.ts`.
- **`71f0f9a` (`feat(gamification): track streaks in user local timezone`)**: incorporó el campo `timeZone` en `GamificationProfile` (`backend/prisma/schema.prisma` y migración `20261202120000_add_streak_timezone`), propagación de la zona IANA desde `web/app/components/lesson-workbench.tsx` → `web/app/api/execute/route.ts` → `SubmitCodeInput` → `ExecutionService` → `LearningService.recordExercisePass` → `GamificationService.addXpForLesson` → `GamificationService.recordActivity`.
- **`eae100a` (`feat(branding): apply neon penguin platform icons`)**: aplicó la identidad visual definitiva del pingüino con auriculares neón en `web/public/brand/codenexus-icon.png`, `web/app/icon.png`, `web/app/apple-icon.png` y `app/assets/logo.png`.
- **Infraestructura de ejecución actual**:
  - `docker-compose.yml` orquesta 10 servicios (`configcheck`, `postgres`, `rabbitmq`, `backend`, `migrate`, `minio`, `python-sandbox`, `sandbox-db`, `sandbox-init`, `web` con 2 réplicas, `nginx`) separados en redes `core` y `runner` (`internal: true`).
  - `backend/workers/python-sandbox/worker.py` consume la cola `execution_jobs_queue_v2` bajo `sandboxuser` (`UID 10001`), con `cap_drop: ALL`, `read_only: true`, `/tmp` en `tmpfs` (`exec`, `128m`), `RLIMIT_AS` (`1 GiB` / `1.5 GiB` Java), `RLIMIT_NPROC = (24, 24)`, `RLIMIT_FSIZE = 16 MiB` y `MAX_OUTPUT_BYTES = 1_000_000`.
  - `.github/workflows/ci.yml` ya define los jobs `web`, `backend` y `flutter`, aunque falta añadir pruebas unitarias específicas de rachas por zona horaria (`gamification.service.spec.ts`), guardrails automáticos en CI y la validación E2E integral con el stack Docker levantado.
  - **Bloqueo operativo pendiente de cierre en Fase 0**: la validación local completa de `docker-compose.yml` en Kiri requiere rotar secretos hexadecimales únicos de >= 32 caracteres en el `.env` raíz mediante `.\scripts\sync-env.ps1` y ejecutar migraciones, seed y `validate-seeds.ts --all`.

### 1.2 Arquitectura objetivo de expansión

La expansión mantiene intactos los principios rectores de `AGENTS.md` y `design.md`:
1. **Pure CSS sin Tailwind** en `web/app/globals.css`, con paridad claro/oscuro (`--ui-*-light` / `--ui-*-dark`), tamaño mínimo `>= 12px` (`0.75rem`) y controles táctiles `>= 44 × 44 CSS px`.
2. **Evaluación exclusivamente formativa**: cero acreditaciones externas, cero documentos descargables de aprobación y cero rutas fuera de la práctica educativa; los exámenes de unidad solo desbloquean la unidad siguiente y otorgan XP.
3. **Tres ejes de crecimiento**:
   - **Eje A — Sandbox Libre (`/[locale]/sandbox`)**: entorno multi-archivo tipo OnlineGDB para práctica libre sin afectar XP ni progreso curricular, con importación segura de archivos locales y mini bases de datos SQL aisladas por usuario/sesión.
   - **Eje B — 6 nuevos cursos estructurados en 7 unidades**: `html`, `css`, `go`, `python-cientifico`, `express-node` y `ciberseguridad-ctf`, llevando la plataforma de **8 a 14 cursos**.
   - **Eje C — Estética dedicada Terminal / Kali CTF y Toolkit**: tema contextual `data-course-theme="ctf-terminal"` sobre `CourseShell` y panel de 6 herramientas educativas seguras autocontenidas en loopback/memoria.

### 1.3 Mapa de hitos y dependencias (Fases 0–7)

```mermaid
flowchart LR
    F0["Fase 0: Rachas TZ + CI + Estabilizacion Docker"] --> F1["Fase 1: Sandbox Libre Multi-archivo + SQL Aislado"]
    F0 --> F2["Fase 2: HTML y CSS en BrowserPreview"]
    F0 --> F3["Fase 3: Go 1.27.4 en Worker"]
    F1 --> F4["Fase 4: Python Cientifico y Artefactos PNG"]
    F1 --> F5["Fase 5: Express y Node.js Loopback"]
    F1 --> F6["Fase 6: Ciberseguridad CTF + Tema Kali + Toolkit"]
    F2 --> F7["Fase 7: i18n ES/EN + Auditoria + E2E + Kiri"]
    F3 --> F7
    F4 --> F7
    F5 --> F7
    F6 --> F7
```

| Fase | Nombre del hito | Entregable principal | Dependencia previa |
| --- | --- | --- | --- |
| **Fase 0** | Cierre de rachas, CI y estabilización base | `gamification.service.spec.ts`, badge de racha en header/home, `.github/workflows/ci.yml`, validación Docker 8 cursos | Estado base (`877d25d`, `71f0f9a`, `eae100a`) |
| **Fase 1** | Sandbox Libre tipo OnlineGDB | `/[locale]/sandbox`, editor multi-archivo, importación local segura, `files[]`/`entryFile` en API/worker, mini-DB SQL aislada | Fase 0 |
| **Fase 2** | Cursos de HTML y CSS en navegador | `BrowserPreview` con `<iframe sandbox>`, validador determinista DOM/CSS, cursos `html` y `css` | Fase 0 |
| **Fase 3** | Curso de Go | Tarball Go 1.27.4 en worker, `execute_go`, curso `go` (7 unidades) | Fase 0 |
| **Fase 4** | Curso de Python Científico | `pandas`/`scipy`/`matplotlib` en worker, captura segura PNG y visor inline accesible | Fase 1 |
| **Fase 5** | Curso de Express y Node.js | `express` en `NODE_PATH`, patrón efímero `127.0.0.1:0` + `fetch` + `server.close()`, curso `express-node` | Fase 1 |
| **Fase 6** | Curso de Ciberseguridad y Hacking Ético | `data-course-theme="ctf-terminal"`, Toolkit de 6 herramientas integradas, validador dual `FLAG{token}` + parcheo | Fase 1 (y patrón loopback Fase 5) |
| **Fase 7** | Localización ES/EN, Auditoría, E2E y Kiri | Paridad `es`/`en` completa, auditoría de seguridad, Playwright E2E 14 cursos + Sandbox, despliegue en Kiri | Fases 2, 3, 4, 5 y 6 |

---

## 2. Desarrollo detallado por Fases (`Fase 0` a `Fase 7`)

---

### Fase 0 — Cierre de rachas en zona horaria local, CI y estabilización base

#### Objetivo
Cerrar formalmente la lógica de rachas diarias en la zona horaria IANA local del estudiante, dotarla de pruebas unitarias exhaustivas, hacer visible el indicador de racha desde la cabecera y la página de inicio, consolidar los controles automáticos de CI y validar en Docker los 8 cursos actuales antes de iniciar las ampliaciones.

#### Alcance exacto
- **Regla de negocio confirmada para rachas**:
  1. Cualquier lección completada por primera vez de **cualquier unidad o curso** cuenta como una jornada de actividad en `GamificationService.recordActivity(userId, requestedTimeZone)` (invocada desde `GamificationService.addXpForLesson`).
  2. El día calendario se calcula con `Intl.DateTimeFormat('en-CA', { timeZone })` usando la zona horaria IANA enviada por el cliente (por ejemplo `America/Santiago`); si falta o falla `isValidTimeZone`, se usa `profile.timeZone` guardado y, en último término, `'UTC'`.
  3. Completar múltiples lecciones en el mismo día calendario local (`diffDays <= 0`) es idempotente: mantiene `currentStreak` sin duplicarlo.
  4. Completar una lección el día calendario local inmediatamente siguiente (`diffDays === 1`) incrementa `currentStreak + 1` y actualiza `bestStreak`.
  5. Omitir un día o más (`diffDays > 1`) hace que `GamificationService.getProfile` proyecte `currentStreak = 0` en lectura y que la siguiente lección completada reinicie `currentStreak = 1`.
- **Visibilidad en interfaz**: añadir un badge/indicador de racha en `SiteHeader` (`web/app/components/site-header.tsx`) y en la vista Home (`web/app/[locale]/page.tsx`) cuando exista sesión activa, manteniendo el detalle completo en `/[locale]/perfil`.
- **CI y Docker**: ampliar `.github/workflows/ci.yml` y ejecutar el primer ciclo completo de verificación Docker de los 8 cursos actuales (`python`, `javascript`, `typescript`, `java`, `c`, `cpp`, `rust`, `sql`).

#### Cambios en `web/`
- `web/app/components/site-header.tsx`:
  - Añadir prop opcional `currentStreak?: number | null`.
  - Renderizar junto al enlace de cuenta un chip `<Link href={localizedPath(locale, "/perfil")} className="header-streak-pill">` con icono SVG decorativo (`aria-hidden="true"`), valor numérico y texto accesible (`${currentStreak} ${t.streak}`), cumpliendo `>= 44px` de altura táctil y `>= 12px` (`0.75rem`) de fuente.
- `web/app/[locale]/page.tsx`:
  - Pasar `currentStreak={profile?.currentStreak ?? null}` a `<SiteHeader />`.
  - Mostrar en el bloque `.home-resume` o cabecera de `.course-section` (cuando `profile` existe) el chip compacto de racha actual (`currentStreak`) junto a `Nivel` (`profile.level`).
- `web/app/[locale]/aprender/[language]/page.tsx`, `web/app/[locale]/aprender/[language]/[lessonId]/page.tsx`, `web/app/[locale]/aprender/[language]/examen/[unitSlug]/page.tsx`:
  - Propagar `currentStreak` si el `CourseShell` muestra resumen de sesión en móvil o mantener consistencia en el perfil.
- `web/app/globals.css`:
  - Definir `.header-streak-pill` y `.home-streak-chip` usando únicamente tokens existentes (`--ui-surface`, `--ui-line`, `--ui-brand`, `--ui-notice-bg`, `--ui-notice-text`), sin valores de color ad-hoc y sin Tailwind.
- `web/lib/i18n.ts`:
  - Verificar que las claves `streak` y `streakLabel` cubren tanto el formato pluralizado corto del header como la descripción accesible completa (`es` y `en` con paridad estricta).
- `web/app/components/unit-exam-workbench.tsx`:
  - Confirmar el envío de `timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone` también en `api/execute` si aplica, manteniendo que el disparo de racha oficial ocurra al completar lección por primera vez según la regla confirmada.

#### Cambios en `backend/`
- **Nuevo archivo de pruebas**: `backend/src/modules/gamification/gamification.service.spec.ts`:
  - Casos obligatorios con `jest.useFakeTimers()` y mock de `PrismaService`:
    1. Primera lección completada en `America/Santiago` a las `2026-12-03T02:30:00.000Z` (todavía `2026-12-02` a las `23:30` hora local) → registra `currentStreak = 1`, `timeZone = "America/Santiago"`.
    2. Segunda lección en distinto curso el mismo día calendario local (`2026-12-03T18:00:00.000Z`, `15:00` local) → `currentStreak` permanece en `1` (idempotente).
    3. Lección completada al día local siguiente (`2026-12-04T03:05:00.000Z`, `00:05` local en `America/Santiago`) → incrementa a `currentStreak = 2`.
    4. Cambio de zona horaria hacia el este (`Asia/Tokyo`, UTC+9) cruzando medianoche local → evalúa correctamente `diffDays` respecto a la nueva zona IANA guardada.
    5. Zona horaria inválida (`"Mars/Olympus"`) → degrada de forma segura a la zona previamente guardada o `'UTC'` sin lanzar excepción.
    6. Omisión de un día completo (`diffDays === 2`): `getProfile()` retorna `currentStreak: 0` sin mutar BD, y `recordActivity()` posterior reinicia `currentStreak = 1` preservando `bestStreak`.
    7. Idempotencia en `addXpForLesson` cuando `completedLessons` ya contiene `lessonId` → retorna `false` y **no** vuelve a llamar `recordActivity`.
- `backend/src/modules/execution/execution.service.spec.ts` (nuevo test unitario):
  - Validar separación de `status` vs `correct`, `outputsMatch` en SQL CSV (`NULL` vs `""`), y bloqueo progresivo cuando `isLessonUnlocked` devuelve `false`.

#### Cambios en `worker.py` / `Dockerfile` / `docker-compose.yml` y `.github/workflows/ci.yml`
- `worker.py` / `Dockerfile` / `docker-compose.yml`: sin cambios estructurales nuevos en Fase 0, salvo validar que la imagen `python-sandbox` ya incluye `numpy==2.2.3` y `@types/node` (confirmado en `Dockerfile` y `requirements.txt`) y que `sandbox-init` concede `SELECT` a `codenexus_reader` en `pagila`.
- `.github/workflows/ci.yml`:
  - En job `web`: añadir paso de verificación que garantice ausencia de `tailwindcss` en `web/package.json` / `web/app/globals.css`, verificación de paridad de claves `es`/`en` en `web/lib/i18n.ts`, y escaneo de términos prohibidos de acreditación externa en `web/`, `backend/prisma/seeds/` y `docs/`.
  - En job `backend`: mantener `npx prisma generate`, `npm test -- --runInBand` (ahora incluyendo `gamification.service.spec.ts`), `npm run build` y `npx ts-node prisma/seeds/validate-seeds.ts --all --structural-only`.

#### Controles de seguridad y sandbox
- Validar que `requestedTimeZone` nunca pueda provocar errores en `Intl.DateTimeFormat` ni inyección en consultas SQL (`$executeRaw` usa template etiquetado parametrizado de Prisma).
- Verificar en local que `.env` raíz tiene los 6 secretos hexadecimales únicos de >= 32 caracteres (`POSTGRES_PASSWORD`, `RABBITMQ_DEFAULT_PASS`, `MINIO_ROOT_PASSWORD`, `SANDBOX_DB_PASSWORD`, `JWT_SECRET`, `SESSION_SECRET`) y regenerar archivos con `.\scripts\sync-env.ps1` antes de levantar Compose.

#### Dependencias entre fases
- Prerrequisito obligatorio para todas las fases (`Fase 1` a `Fase 7`), ya que valida el baseline de los 8 cursos en Docker y estabiliza el pipeline de CI.

#### Criterios de aceptación
1. `gamification.service.spec.ts` pasa al 100 % cubriendo los 7 escenarios de cambio de día, cambio de zona IANA, fallback a UTC y reinicio tras salto de día.
2. El badge de racha es visible en `SiteHeader` y Home con sesión activa, mantiene contraste AA en claro/oscuro, fuente `>= 12px` y área táctil `>= 44px`.
3. `.\scripts\sync-env.ps1` y `docker compose config --quiet` terminan con código `0`.
4. `npx ts-node prisma/seeds/validate-seeds.ts --all` ejecutado contra el contenedor `codenexus-python-worker` valida los 8 cursos actuales (`456` ejemplos, `912` ejercicios y `152` retos de examen) con `0` fallos.

#### Comandos de verificación
```powershell
.\scripts\sync-env.ps1
docker compose config --quiet
docker compose up -d --build
docker compose exec backend npx prisma db seed
docker compose exec backend npx ts-node prisma/seeds/validate-seeds.ts --all
cd backend; npm test -- --runInBand; npm run build
cd ..\web; .\node_modules\.bin\tsc --noEmit; npm run build
```

---

### Fase 1 — Sandbox Libre tipo OnlineGDB (`/[locale]/sandbox`)

#### Objetivo
Construir un entorno de programación libre multi-archivo inspirado en OnlineGDB en `/[locale]/sandbox`, utilizable tanto por invitados como por usuarios autenticados, sin alterar XP, rachas ni progreso curricular, incorporando importación segura de archivos locales y una mini base de datos SQL aislada por usuario/sesión con soporte completo de DDL/DML (`CREATE TABLE`, `INSERT`, `UPDATE`, `DELETE`, `SELECT`).

#### Alcance exacto
- **Ruta y navegación**:
  - Nueva página `web/app/[locale]/sandbox/page.tsx` y redirección legacy `web/app/sandbox/page.tsx` (actualizando `web/proxy.ts` si aplica manejo de locale).
  - Enlace directo **Sandbox** en `SiteHeader` (`primary-nav`) y acceso secundario desde Home (`LanguageHero` / banda de práctica).
- **Capacidades del editor multi-archivo (`SandboxWorkbench`)**:
  - Selector de lenguaje/runtime compatible con todos los runtimes ejecutables en servidor (inicialmente los 8 actuales y extensible automáticamente a `go`, `python-cientifico` y `express-node` en Fases 3–5).
  - Árbol lateral de archivos + pestañas de archivos abiertos, con acciones: crear archivo, renombrar, duplicar, borrar, elegir archivo principal (`entryFile`) y restablecer plantilla inicial del lenguaje.
  - **Importación de archivos locales**: botón `<input type="file" multiple>` y zona de arrastrar y soltar (*drag & drop*) en el panel de archivos.
  - **Persistencia local de sesión de trabajo**: borrador en `localStorage` bajo clave `codenexus-sandbox-draft:<accountId|guest>:<language>` (acotado al límite total del proyecto).
  - **Ejecución libre**: usa `lessonId: "sandbox"` (o flag `mode: "sandbox"`), devolviendo `stdout`, `stderr`, `status`, `executionTimeMs`, `memoryDump` (en Python single/entry) y artefactos en fases posteriores, con `correct: null` y cero escritura en `UserLessonProgress` o `GamificationProfile`.
- **Mini bases de datos SQL limitadas por usuario/sesión**:
  - Nuevo modo `sqlDialect: "sandbox-pg"` (o parámetro `sandboxDbAction: "query" | "reset"`) separado de `pagila` de solo lectura.

#### Comparativa y decisión arquitectónica: SQLite en sandbox vs esquema aislado en `sandbox-db`

| Criterio | Opción A: SQLite efímero/persistido por sesión | Opción B (Recomendada): Esquema aislado por usuario/sesión en `sandbox-db` (PostgreSQL 17) |
| --- | --- | --- |
| **Consistencia de sintaxis con el curso SQL** | Media: SQLite difiere de PostgreSQL (`SERIAL`, `ILIKE`, `RETURNING`, arrays, `JSONB`, tipos fecha). | **Alta (100 % PostgreSQL 17)**: el estudiante usa la misma sintaxis que aprende en el curso principal. |
| **Aislamiento entre usuarios y contra `pagila`** | Alto si cada sesión monta un `.sqlite` distinto en `/tmp`, pero requiere almacenar/limpiar blobs en MinIO o volumen compartido entre réplicas. | **Alto mediante DDL + roles**: cada sesión/usuario recibe un esquema dedicado `sbx_<hash16>` en una **segunda base lógica** `codenexus_sandbox` dentro de `sandbox-db` (separada físicamente de la BD `pagila`), con `REVOKE ALL` cruzado y `search_path = sbx_<hash16>`. |
| **Control de cuotas y timeouts** | `RLIMIT_FSIZE` protege tamaño en disco, pero SQLite no tiene `statement_timeout` nativo simple por consulta sin wrapper. | `SET LOCAL statement_timeout = '3000ms'`, `SET LOCAL lock_timeout = '1000ms'`, validación de cuota por esquema (`pg_total_relation_size <= 5 MB`, máx. 10 tablas, máx. 5 000 filas por tabla vía trigger/check pre-post). |
| **Persistencia entre consultas consecutivas** | En `/tmp` efímero de `worker.py` se perdería entre ejecuciones salvo persistir en MinIO. | **Persistente durante la sesión** en `codenexus_sandbox` hasta que el usuario pulse **Reiniciar base de datos** o venza el TTL de limpieza automática (24 h sin actividad vía cron/limpieza). |
| **Reinicio en 1 clic** | Borrar archivo `.sqlite`. | `DROP SCHEMA IF EXISTS sbx_<hash16> CASCADE; CREATE SCHEMA sbx_<hash16> AUTHORIZATION codenexus_sandbox_runner;` (< 15 ms). |

**Recomendación técnica adoptada**: **Opción B — Base de datos dedicada `codenexus_sandbox` en el servicio `sandbox-db` (PostgreSQL 17)** con un esquema aislado por identidad (`sbx_u_<hmac16>` para usuario autenticado o `sbx_g_<cookieTokenHmac16>` para invitado mediante cookie `HttpOnly` firmada), completamente separada de la base de datos `pagila`.
- El rol `codenexus_reader` sigue teniendo acceso exclusivo `SELECT` sobre `pagila` para las lecciones curriculares.
- Un nuevo rol `codenexus_sandbox_runner` (sin `SUPERUSER`, `NOCREATEDB`, `NOCREATEROLE`) tiene `CONNECT` únicamente sobre `codenexus_sandbox` y cero permisos sobre `pagila`.
- Cada ejecución SQL del Sandbox Libre corre en un wrapper controlado que fija `SET search_path TO sbx_<id>`, `SET statement_timeout = '3000ms'`, `SET lock_timeout = '1000ms'`, ejecuta los comandos del usuario y, antes de confirmar o como verificación previa/posterior, verifica la cuota del esquema (`<= 5 MB` y `<= 12` relaciones).
- Un botón **"Reiniciar base de datos"** en la barra del Sandbox SQL llama a `POST /api/sandbox/sql/reset` (o acción `resetSqlSandbox`) para recrear el esquema limpio en 1 clic.

#### Cambios en `web/`
- **Nuevas rutas**:
  - `web/app/[locale]/sandbox/page.tsx`: Server Component que lee sesión (`readSession()`), carga preferencias de idioma y renderiza `SiteHeader` + `SandboxWorkbench`.
  - `web/app/sandbox/page.tsx`: redirección permanente hacia `/es/sandbox` (consistente con `web/app/page.tsx`).
- **Nuevos componentes**:
  - `web/app/components/sandbox-workbench.tsx`:
    - Selector de lenguaje, selector de `entryFile`, botones `Nuevo archivo`, `Renombrar`, `Eliminar`, `Importar archivos`, `Ejecutar (Ctrl/⌘ + Enter)`, `Reiniciar proyecto` y (cuando el lenguaje es `sql`) selector de modo `Pagila (solo lectura)` vs `Mi base PostgreSQL (DDL/DML)` + botón `Reiniciar BD`.
    - Validador de importación en cliente (espejado en servidor): lista blanca de extensiones (`.py`, `.js`, `.ts`, `.java`, `.c`, `.cpp`, `.h`, `.hpp`, `.rs`, `.go`, `.sql`, `.txt`, `.json`, `.csv`, `.md`), rechazo de binarios/NUL bytes, máx. `15` archivos, máx. `20 000` caracteres por archivo, máx. `100 KB` totales.
    - Reutiliza `PracticeEditor` (`web/app/components/practice-editor.tsx`) manteniendo superficie oscura `#131110` y consolida salida `stdout` / `stderr` + tabla CSV legible para resultados SQL.
- **API Route**:
  - `web/app/api/execute/route.ts`: aceptar payload de Sandbox Libre (`mode: "sandbox"` o `lessonId: "sandbox"`, `files?: { path: string; content: string }[]`, `entryFile?: string`, `sqlMode?: "pagila" | "sandbox-db"`), validar origen, sesión opcional (invitados permitidos con cookie firmada de sesión sandbox `codenexus-sandbox-sid` para aislar su esquema SQL), límites de cantidad/tamaño de archivos y reenviar al socket `executeCode` del backend.
  - Nueva ruta `web/app/api/sandbox/sql/reset/route.ts`: invoca mutación/evento backend para ejecutar el reinicio del esquema `sbx_<id>`.
- **Navegación, estilos e i18n**:
  - `web/app/components/site-header.tsx`: añadir `<Link href={localizedPath(locale, "/sandbox")}>{t.sandboxNav}</Link>` en `.primary-nav`.
  - `web/app/[locale]/page.tsx`: añadir acceso secundario `t.openSandbox` junto a los CTAs de exploración.
  - `web/app/globals.css`: estilos puros CSS para `.sandbox-layout` (rejilla explorador de archivos + editor + consola), `.sandbox-file-tree`, `.sandbox-tabs`, `.sandbox-dropzone`, `.sandbox-sql-table`, asegurando `min-height: 44px` en botones/pestañas y `font-size >= 0.75rem` (`12px`).
  - `web/lib/i18n.ts`: añadir claves `es`/`en` (`sandboxNav`, `sandboxTitle`, `sandboxSubtitle`, `newFile`, `renameFile`, `deleteFile`, `importFiles`, `entryFileLabel`, `sqlModePagila`, `sqlModeIsolated`, `resetSandboxDb`, `sandboxFileLimitError`, `sandboxPathError`, `sandboxResetSuccess`, entre otras).

#### Cambios en `backend/`
- **DTOs y modelos GraphQL**:
  - Nuevo `SandboxFileInput` en `backend/src/modules/execution/dto/submit-code.input.ts`:
    ```ts
    @InputType()
    export class SandboxFileInput {
      @Field(() => String)
      path: string;

      @Field(() => String)
      content: string;
    }
    ```
  - Ampliar `SubmitCodeInput`:
    - `files?: SandboxFileInput[]`
    - `entryFile?: string`
    - `sqlScope?: 'pagila' | 'sandbox'`
    - `sandboxSessionId?: string` (derivado en servidor desde `userId` autenticado o token firmado de invitado, nunca confiado ciegamente desde cliente sin HMAC).
- **Gateway y Buffer WebSocket**:
  - `backend/src/modules/execution/execution.gateway.ts`: aumentar `maxHttpBufferSize` de `64 * 1024` a `192 * 1024` (192 KB) para dar cabida al payload multi-archivo de hasta 100 KB + metadatos JSON sin abrir puertas a payloads gigantes.
- **Servicio de ejecución (`backend/src/modules/execution/execution.service.ts`)**:
  - Nueva función `sanitizeSandboxFiles(files, entryFile)`:
    - Máximo `15` archivos.
    - Máximo `102_400` bytes totales (`100 KB`) y `20_000` caracteres por archivo.
    - Sanitización estricta de ruta relativa: rechazar rutas vacías, absolutas (`/` o `\`), segmentos `.` o `..`, barras invertidas, bytes nulos `\0`, rutas que empiecen por `/` o `.git`/`.env`, y validar contra regex `^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,119}$` sin `//`.
    - Lista blanca de extensiones permitidas.
    - Verificar que `entryFile` exista dentro de `files[].path`.
  - Para solicitudes con `lessonId === 'sandbox'` o sin `lessonId`/`examId`: omitir por completo consulta a Prisma sobre lecciones y cualquier escritura en `LearningService` o `GamificationService`.
  - Nuevo método `resetSandboxSqlSchema(scopeKey: string)` y endpoint GraphQL/WS dedicado (`resetSandboxSql`) que deriva deterministamente `sbx_${hmacSha256(SESSION_SECRET, scopeKey).slice(0, 16)}` y ejecuta el reinicio en `sandbox-db`.
- **Schema GraphQL**: regenerar `backend/src/schema.gql` al compilar NestJS.

#### Cambios en `worker.py` / `Dockerfile` / `docker-compose.yml`
- `backend/workers/python-sandbox/init-db/04-sandbox-isolated.sql` (nuevo script de inicialización de `sandbox-db`):
  - Crea la base de datos `codenexus_sandbox` y el rol `codenexus_sandbox_runner` con contraseña propia o dedicada (`SANDBOX_RUNNER_PASSWORD` en `.env` raíz), sin privilegios en `pagila` y sin capacidad de crear bases ni roles.
- `docker-compose.yml`:
  - Añadir variable `SANDBOX_RUNNER_PASSWORD` en `configcheck` y `python-sandbox` / `sandbox-init` (actualizando `04-sandbox-isolated.sql` o `sandbox-init` para aplicar permisos de `codenexus_sandbox` de forma idempotente incluso sobre volúmenes existentes).
  - Ajustar `tmpfs` de `python-sandbox` si hace falta (actualmente `128m` en `/tmp`, suficiente para 100 KB de código + compilados de `16 MiB`).
- `backend/workers/python-sandbox/worker.py`:
  - Nuevo helper `write_workspace_files(workspace, files)`: crea subdirectorios seguros verificando `os.path.realpath(target).startswith(os.path.realpath(workspace) + os.sep)` antes de escribir cualquier archivo, aplicando permisos `0o640` / `0o750` y `SANDBOX_UID`.
  - Actualizar `on_request` para aceptar `files` (opcional) y `entryFile` (opcional), preservando compatibilidad 100 % retroactiva con el campo `code` único de lecciones y exámenes.
  - Actualizar ejecutores para soportar modo multi-archivo cuando `files` está presente:
    - **Python**: `PYTHONPATH=workspace`, ejecuta `wrapper.py` apuntando a `entryFile` (por defecto `main.py`).
    - **JavaScript**: `node <entryFile>`.
    - **TypeScript**: `tsconfig.json` con `"rootDir": "."`, `"outDir": "./.dist"`, `"include": ["**/*.ts"]`, compila con `tsc --project .` y ejecuta `node ./.dist/<entryJs>`.
    - **C**: compila todos los `*.c` del workspace (`gcc -std=c11 -I. <lista_archivos_c> -o main.out`) y ejecuta `./main.out`.
    - **C++**: compila todos los `*.cpp` del workspace (`g++ -std=c++17 -I. <lista_archivos_cpp> -o main.out`) y ejecuta `./main.out`.
    - **Java**: compila todos los `*.java` del workspace (`javac -d . <lista_java>`) y ejecuta `java -cp . <MainClassDerivadaDeEntryFile>`.
    - **Rust**: `rustc -C codegen-units=1 -C link-arg=-fuse-ld=bfd <entryFile> -o main` (resolviendo `mod` locales en el workspace).
    - **SQL (`sqlScope == "sandbox"`)**: conecta como `codenexus_sandbox_runner` a `codenexus_sandbox`, fija `search_path` al esquema `sbx_<hash16>` (creándolo si no existe), impone `statement_timeout = 3000ms` y `lock_timeout = 1000ms`, ejecuta la sentencia y verifica que el uso total del esquema no supere `5 MB` ni `12` tablas (haciendo `ROLLBACK` o bloqueando si excede cuota).

#### Controles de seguridad y sandbox
1. **Anti-Path Traversal en doble capa**: sanitización sintáctica en frontend + `ExecutionService` + verificación canónica `realpath` dentro de `TemporaryDirectory` en `worker.py`.
2. **Aislamiento SQL total**: base de datos distinta (`codenexus_sandbox` vs `pagila`), esquemas separados por HMAC-SHA256 de `userId` o cookie firmada de invitado, bloqueo de comandos administrativos (`CREATE DATABASE`, `ALTER ROLE`, `COPY FROM PROGRAM`, `CREATE EXTENSION`, acceso a `pg_catalog` de escritura o esquemas ajenos mediante `REVOKE ALL ON SCHEMA public` y permisos exclusivos sobre `sbx_<hash>`).
3. **Sin fuga de secretos**: `SANDBOX_RUNNER_PASSWORD` vive solo en root `.env`, `sandbox-init` y `python-sandbox` (nunca en `web/.env.local`).
4. **Cero contaminación de gamificación**: `lessonId: "sandbox"` nunca dispara XP, monedas ni `recordActivity`.

#### Dependencias entre fases
- Depende de la **Fase 0** (estabilidad de Docker, secretos y CI).
- Sirve de base estructural para **Fases 4, 5 y 6** (reutilización de `files[]`, artefactos y componentes workbench).

#### Criterios de aceptación
1. Invitados y usuarios autenticados pueden acceder a `/[locale]/sandbox`, crear/renombrar/borrar archivos, importar archivos `.py`/`.js`/`.c`/`.sql` locales, elegir `entryFile` y ejecutar proyectos multi-archivo en los 8 lenguajes.
2. Un intento de importar `../../etc/passwd`, archivos > 20 KB o > 15 archivos es rechazado con mensaje claro localizado en `es`/`en`.
3. En SQL Sandbox, un usuario puede ejecutar `CREATE TABLE`, `INSERT`, `UPDATE`, `DELETE` y `SELECT` persistiendo durante su sesión, sin poder consultar `pagila` ni tablas de otro usuario, y el botón **Reiniciar base de datos** limpia su esquema en 1 clic.
4. La ejecución en `/[locale]/sandbox` no modifica XP, nivel, racha ni `UserLessonProgress`.

#### Comandos de verificación
```powershell
cd backend; npm test -- --runInBand; npm run build
cd ..\web; .\node_modules\.bin\tsc --noEmit; npm run build
docker compose up -d --build
```
*(Más pruebas automatizadas con Playwright sobre `/es/sandbox` y `/en/sandbox`, incluyendo importación multi-archivo y reset SQL).*

---

### Fase 2 — Cursos de HTML (`html`) y CSS (`css`) en navegador

#### Objetivo
Incorporar los dos primeros nuevos cursos del catálogo web —**HTML (`html`)** y **CSS (`css`)**— mediante un motor de vista previa reactiva segura en navegador (`BrowserPreview`) y validación determinista en servidor de estructura DOM y reglas/propiedades CSS, evitando sobrecargar `worker.py` y garantizando aislamiento estricto contra XSS.

#### Alcance exacto
- **Motor de vista previa en navegador (`BrowserPreview`)**:
  - Renderizado en tiempo real dentro de `<iframe sandbox="" srcDoc={safeHtmlDocument}>` (cero `allow-scripts`, cero `allow-same-origin`, cero `allow-forms`, cero `allow-popups`, cero `allow-top-navigation`).
  - CSP inyectada en `<head>` del documento `srcDoc`: `default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src 'none';` para impedir cualquier petición de red externa o ejecución de JavaScript embebido (`<script>`, `onerror=`, `javascript:`).
  - Inspector mínimo integrado debajo o al lado del viewport: árbol simplificado de nodos DOM / advertencias de etiquetas sin cerrar o atributos inválidos y resumen de estilos aplicados, además de selector de ancho de vista previa (`Móvil 360px` / `Escritorio`).
- **Estrategia de validación determinista sin `worker.py`**:
  - Los cursos `html` y `css` no necesitan contenedor Linux ni RabbitMQ para compilar código: el cliente muestra la vista previa instantánea y, al pulsar **Comprobar / Ejecutar**, envía el código a `/api/execute` → `ExecutionService`.
  - `ExecutionService` evalúa `html` y `css` de forma **síncrona y determinista en Node.js** usando librerías AST ligeras (`parse5` + `css-tree`, instaladas en `backend/package.json`), comprobando la rúbrica del ejercicio/examen mediante un nuevo tipo de validación declarativa (`domChecks` / `cssChecks`) y `mustContain` / `mustNotContain` sin ejecutar scripts no confiables.
  - De este modo se conserva la autoridad del servidor para marcar `correct: true`, otorgar XP, actualizar rachas en `recordExercisePass` y desbloquear lecciones/exámenes, sin consumir slots de `python-sandbox`.
- **Currículo completo**: 7 unidades para `html` y 7 unidades para `css`, siguiendo el estándar de `docs/curriculum/README.md` (mínimo 2 `RunnableExample` con vista previa reactiva, mínimo 4 ejercicios en `LessonWorkbench`, examen teórico + práctico por unidad).

#### Cambios en `web/`
- `web/package.json`: añadir dependencias CodeMirror oficiales `@codemirror/lang-html` y `@codemirror/lang-css` (para resaltado, cierre automático y sangría en `PracticeEditor`).
- `web/app/components/practice-editor.tsx`: registrar `html` y `css` en el mapa `grammars` con indentación de `2` espacios.
- `web/app/components/browser-preview.tsx` (nuevo componente):
  - Recibe `html: string`, `css?: string`, `locale: Locale`, `title: string`.
  - Sanitiza/envuelve en documento HTML5 con CSP restrictiva y `<iframe sandbox="" title={title} srcDoc={safeHtmlDocument}>`.
  - Incluye conmutador de viewport (`360px` / `100%`) y panel desplegable de **Inspector DOM/Estilos** generado con `DOMParser` del navegador sin inyectar scripts.
- `web/app/components/lesson-workbench.tsx` y `web/app/components/runnable-example.tsx`:
  - Cuando `language === "html"` o `language === "css"`, mostrar `BrowserPreview` en lugar de (o junto a) la consola de texto plana, manteniendo la barra de estado accesible (`aria-live="polite"`) para anunciar si la comprobación en servidor pasó o falló.
  - Para lecciones de `css`, el ejercicio incluye el `initialHtmlFixture` de solo lectura en `content` (mostrado en pestaña de referencia) para que el estudiante edite el CSS y vea el efecto inmediato sobre ese HTML.
- `web/app/components/unit-exam-workbench.tsx`: habilitar soporte de `BrowserPreview` en `practicalTasks` cuando `language` sea `html` o `css`.
- `web/lib/catalog.ts`:
  - Añadir:
    - `{ slug: "html", name: "HTML", mark: "HT", color: "#c2410c", accentDark: "#fb923c", category: "web", runtime: "browser-dom", extension: "html", summary: "Estructura documentos semánticos y formularios accesibles para la web." }`
    - `{ slug: "css", name: "CSS", mark: "CS", color: "#1d4ed8", accentDark: "#60a5fa", category: "web", runtime: "browser-css", extension: "css", summary: "Diseña interfaces adaptables con selectores, Flexbox, Grid y variables." }`
  - Añadir sus resúmenes en `englishLanguageSummary`.
- `web/app/components/language-course-hero.tsx`: añadir entradas `html` y `css` en `LANGUAGE_SYMBOLS`.
- `web/app/globals.css`: estilos Pure CSS para `.browser-preview-frame`, `.browser-preview-toolbar`, `.browser-inspector-list`, respetando tokens `--ui-*` y altura táctil `>= 44px`.
- `web/lib/i18n.ts`: claves `es`/`en` para vista previa segura, conmutador móvil/escritorio, inspector DOM/CSS y mensajes de validación de `ExecutionService`.

#### Cambios en `backend/`
- `backend/package.json`: añadir `parse5` y `css-tree` (y tipos `@types/css-tree`) para parseo seguro sin ejecución de JS en servidor.
- `backend/prisma/seeds/types.ts`: añadir campo opcional `previewHtml?: string` (fixture HTML para ejercicios de CSS) y `domChecks?: DomCheckRule[]` en `HiddenValidation` / `LessonExerciseSeed`, asegurando que `LearningService.sanitizeLessonContent` expone `previewHtml` de lectura pero **nunca** `domChecks` ni `referenceSolution`.
- `backend/src/modules/execution/execution.service.ts`:
  - Añadir `'html'` y `'css'` a `allowedLanguages`.
  - Implementar `evaluateBrowserLanguage(language, code, rubric)` ejecutado directamente en servidor (sin publicar en RabbitMQ):
    - Para **HTML**: parsea con `parse5`, serializa árbol normalizado y valida selectores/etiquetas/atributos/jerarquía/texto definidos en `hiddenValidation.domChecks` (y `mustContain`/`mustNotContain`), rechazando `<script>` o manejadores `on*` en el curso base.
    - Para **CSS**: parsea con `css-tree` sin errores de sintaxis, valida reglas, selectores, declaraciones propiedad-valor y media queries esperadas en la rúbrica, devolviendo diagnósticos claros en `stdout`/`stderr` simulados (p. ej. lista de comprobaciones DOM/CSS superadas y faltantes).
- `backend/prisma/seeds/html/` (`unit-1.ts`..`unit-7.ts` e `index.ts`) y `backend/prisma/seeds/css/` (`unit-1.ts`..`unit-7.ts` e `index.ts`):
  - Registrar en `backend/prisma/seed.ts` y `backend/prisma/seeds/validate-seeds.ts` (en `validate-seeds.ts`, `--lang=html,css` ejecutará el evaluador AST local determinista de `ExecutionService` / helper compartido sin requerir Docker).

#### Cambios en `worker.py` / `Dockerfile` / `docker-compose.yml`
- Ninguno requerido para `html` y `css`, cumpliendo explícitamente el objetivo de **no sobrecargar `worker.py`** con navegadores headless en cada ejercicio. (En Sandbox Libre de Fase 1, seleccionar `html` o `css` también renderiza mediante `BrowserPreview` directamente sin pasar por RabbitMQ).

#### Controles de seguridad y sandbox
1. **Aislamiento absoluto del `<iframe>`**: `sandbox=""` sin `allow-same-origin` ni `allow-scripts` garantiza que el HTML del usuario no puede leer cookies, `localStorage`, ni manipular el DOM padre de CodeNexus, ni ejecutar JavaScript.
2. **CSP dentro de `srcDoc`**: bloquea peticiones externas (`img`, `font`, `fetch`, `@import url(<externo>)`), evitando fugas de IP, tracking o carga de recursos remotos no confiables.
3. **Parseo sin ejecución en backend**: `parse5` y `css-tree` son parsers puros sin motor DOM vivo ni evaluación JS, eliminando vectores de SSRF o XSS en servidor.

#### Dependencias entre fases
- Depende de **Fase 0** (estabilización base y CI).
- Independiente de Fase 3, aunque converge con Fase 1 si se desea habilitar vista previa multi-archivo HTML+CSS en `/[locale]/sandbox`.

#### Criterios de aceptación
1. Ambos cursos (`html` y `css`) aparecen en Home, catálogo (filtro `Web`), `SiteHeader` y `/[locale]/aprender/html` y `/[locale]/aprender/css` con 7 unidades progresivas cada uno.
2. `BrowserPreview` actualiza el `<iframe>` reactivamente en < 300 ms sin errores de consola y bloquea `<script>` e imágenes remotas externas.
3. `ExecutionService` valida deterministamente los 4 ejercicios por lección y los retos prácticos de examen para `html` y `css`, otorgando XP y desbloqueando unidades en base de datos.
4. `validate-seeds.ts --lang=html,css` pasa al 100 % tanto estructuralmente como en evaluación determinista.

#### Comandos de verificación
```powershell
cd backend; npx ts-node prisma/seeds/validate-seeds.ts --lang=html,css; npm test -- --runInBand; npm run build
cd ..\web; .\node_modules\.bin\tsc --noEmit; npm run build
```

---

### Fase 3 — Curso de Go (`go`)

#### Objetivo
Integrar **Go (`go`)** como nuevo lenguaje compilado de sistemas y concurrencia en `worker.py`, `ExecutionService`, el catálogo web y los seeds modulares (7 unidades progresivas), instalando la distribución oficial de Go 1.27.4 en el contenedor del worker y respetando las restricciones estrictas de hilos, memoria y cero red externa.

#### Alcance exacto
- **Toolchain oficial en `python-sandbox`**: descarga e instalación del tarball oficial `go1.27.4.linux-${TARGETARCH}.tar.gz` desde `go.dev/dl/` con verificación de suma SHA-256 en build time (descartando el paquete `golang` de Debian `apt`).
- **Ejecutor `execute_go` en `worker.py`**: compilación y ejecución segura bajo `sandboxuser` aprovechando `GOMAXPROCS=1` ya configurado en `safe_env` de `worker.py`.
- **Curso completo de 7 unidades**: desde fundamentos (`fmt.Println`, variables `:=`, tipos) hasta goroutines deterministas (`sync.WaitGroup`, canales con búfer/cierre) y pruebas básicas en `main()`.

#### Cambios en `web/`
- `web/package.json`: añadir `@codemirror/lang-go` (o verificar paquete oficial CodeMirror 6 para Go) para resaltado y sangría con tabulaciones/4 espacios en `PracticeEditor`.
- `web/app/components/practice-editor.tsx`: registrar `go` en `grammars`.
- `web/lib/catalog.ts`:
  - Añadir `{ slug: "go", name: "Go", mark: "Go", color: "#007d9c", accentDark: "#38bdf8", category: "systems", runtime: "go 1.27.4", extension: "go", summary: "Escribe software concurrente, rápido y legible con tipado estático." }` + entrada en `englishLanguageSummary`.
- `web/app/components/language-course-hero.tsx`: añadir símbolos para `go` (`["func", ":=", "chan", "go", "err", "[]"]`).
- `web/lib/i18n.ts`: añadir mensajes de error traducidos de `worker.py` para `go` (`"Error: Compilador 'go' no encontrado en el contenedor."`, timeout de compilación/ejecución de Go).
- `web/app/api/execute/route.ts`: ya valida contra `languages` en `catalog.ts`, por lo que al registrar `go` en `catalog.ts` queda habilitado automáticamente en lecciones, exámenes y Sandbox Libre.

#### Cambios en `backend/`
- `backend/src/modules/execution/execution.service.ts`:
  - Añadir `'go'` a `allowedLanguages`.
  - Configurar `TIMEOUT_MS` específico para `'go'`: `45000` ms para cubrir el límite de compilación (`35 s`) más la ejecución (`8 s`) del worker.
- `backend/prisma/seeds/go/` (`unit-1.ts`..`unit-7.ts` e `index.ts`): crear las 7 unidades alineadas con [`./curriculum/go.md`](./curriculum/go.md).
- `backend/prisma/seed.ts` y `backend/prisma/seeds/validate-seeds.ts`: registrar `'go'` en `SEEDER_MAP`, `SUPPORTED_LANGUAGES` y `SEEDERS`.

#### Cambios en `worker.py` / `Dockerfile` / `docker-compose.yml`
- `backend/workers/python-sandbox/Dockerfile`:
  - Añadir argumento `ARG TARGETARCH` y bloque reproducible para descargar `go1.23.6.linux-${TARGETARCH}.tar.gz`, verificar `sha256sum`, extraer en `/usr/local/go` y exportar `ENV PATH="/usr/local/go/bin:${PATH}"`.
  - Precalentar caché estándar si aporta velocidad o permitir caché efímera en `/tmp/go-cache` (al ser `read_only: true` el rootfs, la caché en runtime **debe** apuntar a `/tmp`).
- `backend/workers/python-sandbox/worker.py`:
  - Actualizar `safe_env` en `run_limited`: mantener `"GOMAXPROCS": "1"` y añadir:
    - `"GOCACHE": "/tmp/go-cache"`
    - `"GOPATH": "/tmp/go"`
    - `"GOMODCACHE": "/tmp/go/pkg/mod"`
    - `"CGO_ENABLED": "0"`
    - `"GOPROXY": "off"`
    - `"GOSUMDB": "off"`
  - Implementar `@in_workspace def execute_go(code_str, workspace, timeout_seconds=5)` (y variante multi-archivo `files[]` con `entryFile`):
    - Escribe `go.mod` mínimo (`module codenexus.local/sandbox\n\ngo 1.23\n`) si no existe en `files`, más `main.go` (o los archivos `.go` del workspace).
    - Compila con `run_limited(["go", "build", "-o", out_path, "."], timeout=20, cwd=workspace)` (usando `address_space=DEFAULT_ADDRESS_SPACE`, o `1536 * 1024 * 1024` si `go build` requiere > 1 GiB de espacio virtual para el compilador/linker).
    - Ejecuta `[out_path]` con `run_limited([out_path], timeout=timeout_seconds, cwd=workspace)`.
    - Registrar `"go": execute_go` en el diccionario `executors` de `on_request`.

#### Controles de seguridad y sandbox
1. **`CGO_ENABLED=0`**: impide compilar/enlazar código C arbitrario o librerías nativas desde bloques `import "C"`.
2. **`GOPROXY=off` y `GOSUMDB=off`**: garantiza cero intentos de descarga de módulos externos y falla rápido ante imports de terceros no pertenecientes a `std`.
3. **Límites de proceso y memoria**: `GOMAXPROCS=1` evita desbordar `RLIMIT_NPROC=(24, 24)` durante compilación y en ejercicios con goroutines; `RLIMIT_FSIZE=16 MiB` acota el binario resultante.

#### Dependencias entre fases
- Depende de **Fase 0** (estabilización Docker y `validate-seeds.ts`).
- Puede ejecutarse en paralelo con **Fase 2** tras cerrar Fase 0 y Fase 1.

#### Criterios de aceptación
1. `kiri compose -p codenexus -f docker-compose.yml build python-sandbox` instala Go 1.27.4 oficial con verificación SHA-256 y `go version` responde dentro del contenedor.
2. `execute_go` compila y ejecuta programas Go de archivo único y multi-archivo bajo `sandboxuser` con `read_only: true` y `network internal: true`.
3. Intentar `import "C"` o `import "github.com/usuario/modulo"` falla limpiamente con error de compilación controlado, sin colgar el worker.
4. `validate-seeds.ts --lang=go` valida las 7 unidades al 100 % dentro de Docker.

#### Comandos de verificación
```powershell
docker compose build python-sandbox
docker compose up -d --build
docker compose exec backend npx prisma db seed
docker compose exec backend npx ts-node prisma/seeds/validate-seeds.ts --lang=go
cd ..\web; .\node_modules\.bin\tsc --noEmit; npm run build
```

---

### Fase 4 — Curso de Programación Científica con Python (`python-cientifico`)

#### Objetivo
Lanzar el curso **Programación Científica con Python (`python-cientifico`)** ampliando la imagen `python-sandbox` con `pandas`, `scipy` y `matplotlib` (además de `numpy` ya instalado), acotando hilos de cómputo BLAS/OMP y habilitando la captura y renderizado accesible inline de gráficos `.png` generados por el código del estudiante.

#### Alcance exacto
- **Librerías científicas**: `numpy`, `pandas`, `scipy`, `matplotlib` con backend no interactivo `Agg`.
- **Captura de artefactos gráficos**: los PNG guardados en el directorio de trabajo efímero (`plt.savefig("grafica.png")`) son recolectados por `worker.py` al finalizar la ejecución, devueltos en `ExecutionResult.artifacts` y mostrados inline en `LessonWorkbench`, `RunnableExample`, `UnitExamWorkbench` y `SandboxWorkbench`. El contrato valida PNG y no acepta SVG crudo.
- **Currículo de 7 unidades**: álgebra lineal con `numpy`, DataFrames y limpieza con `pandas`, estadística/optimización con `scipy`, visualización con `matplotlib`, y flujo científico reproducible.

#### Cambios en `web/`
- `web/lib/catalog.ts`:
  - Añadir `{ slug: "python-cientifico", name: "Python Científico", mark: "Sci", color: "#0f766e", accentDark: "#2dd4bf", category: "data", runtime: "py-data", extension: "py", summary: "Analiza datos y genera visualizaciones con NumPy, Pandas, SciPy y Matplotlib." }` + entrada en `englishLanguageSummary`.
- `web/app/components/practice-editor.tsx`: mapear `"python-cientifico"` al grammar `python` de CodeMirror (4 espacios).
- `web/app/components/language-course-hero.tsx`: símbolos `["np.", "df[]", "plt.", "∑", "μ,σ", "scipy"]`.
- `web/app/components/execution-artifacts.tsx` (nuevo componente compartido):
  - Renderiza figuras devueltas (`ExecutionArtifact[]`: `{ filename, mimeType, dataBase64, width?, height? }`).
  - **Restricción de seguridad y accesibilidad**:
    - Para `image/png`: renderiza `<img src={"data:image/png;base64," + dataBase64} alt={artifactAlt} />` con atributo `alt` descriptivo (`t.plotArtifactAlt` + nombre de archivo), dimensiones acotadas y botón de descarga opcional en `/[locale]/sandbox`.
    - El contrato actual solo permite `image/png`; SVG no se acepta como artefacto para mantener el renderizado pasivo.
- `web/app/components/lesson-workbench.tsx`, `web/app/components/runnable-example.tsx`, `web/app/components/unit-exam-workbench.tsx` y `web/app/components/sandbox-workbench.tsx`:
  - Leer `result.artifacts` de `/api/execute` y renderizar `<ExecutionArtifacts />` debajo de la consola de salida cuando existan gráficos.
- `web/app/globals.css`: estilos para `.execution-artifacts-grid`, `.artifact-card`, `.artifact-img` respetando bordes `--ui-line`, fondo blanco/neutro legible para gráficas o soporte transparente controlado, sin desbordamiento horizontal.
- `web/lib/i18n.ts`: claves `es`/`en` para gráficos generados, texto alternativo accesible y errores de tamaño/cantidad de artefactos.

#### Cambios en `backend/`
- `backend/src/modules/execution/models/execution-result.model.ts`:
  - Nuevo `@ObjectType() export class ExecutionArtifact`:
    - `filename: string`
    - `mimeType: string` (solo `"image/png"`)
    - `dataBase64: string`
  - Añadir `@Field(() => [ExecutionArtifact], { nullable: true }) artifacts?: ExecutionArtifact[];` en `ExecutionResult`.
- `backend/src/modules/execution/execution.service.ts`:
  - Añadir `'python-cientifico'` a `allowedLanguages` (y aumentar `TIMEOUT_MS` a `20000` ms por la carga inicial de `scipy`/`matplotlib`/`pandas`).
  - Reenviar `artifacts` validados desde `WorkerRunResult` hacia `ExecutionResult` (acotando máximo `4` artefactos y verificando `mimeType` permitido).
  - Para ejercicios que generan gráficas en `python-cientifico`, las rúbricas combinan:
    1. Verificación numérica determinista en `stdout` (estadísticos redondeados, forma de arrays, conteos) +
    2. Opcionalmente validación en servidor de que el archivo de salida (`plot.png`) fue generado con tamaño > 0 bytes (bandera `requireArtifact?: boolean` en `ValidationRubric`).
- `backend/prisma/seeds/python-cientifico/` (`unit-1.ts`..`unit-7.ts` e `index.ts`): implementar el currículo según [`./curriculum/python-cientifico.md`](./curriculum/python-cientifico.md), registrándolo en `seed.ts` y `validate-seeds.ts`.

#### Cambios en `worker.py` / `Dockerfile` / `docker-compose.yml`
- `backend/workers/python-sandbox/requirements.txt`:
  - Fijar versiones compatibles con `python:3.11-slim` y `numpy==2.2.3`:
    ```txt
    pika==1.3.2
    numpy==2.2.3
    pandas==2.2.3
    scipy==1.15.2
    matplotlib==3.10.1
    ```
- `backend/workers/python-sandbox/Dockerfile`:
  - Si `matplotlib`/`scipy` requieren bibliotecas del sistema para ruedas o fuentes básicas (`libfreetype6`, `libpng16-16`), añadirlas en `--no-install-recommends` y generar la caché de fuentes de Matplotlib en build time dentro de `/usr/local/share/matplotlib-cache` o permitir creación rápida en `/tmp/matplotlib`.
- `backend/workers/python-sandbox/worker.py`:
  - En `safe_env`: mantener `OPENBLAS_NUM_THREADS=1`, `OMP_NUM_THREADS=1`, `NUMEXPR_NUM_THREADS=1`, `MKL_NUM_THREADS=1`, y añadir:
    - `"MPLBACKEND": "Agg"`
  - En `execute_python_scientific`, crea `.mplconfig` dentro del workspace temporal, ajusta permisos antes de asignar propietario/grupo `10001` y la pasa como `MPLCONFIGDIR`; usa límite de memoria `1536 * 1024 * 1024` y timeout de hasta `45 s`.
    - Al finalizar la ejecución, inspeccionar el `workspace` buscando archivos `.png` regulares (no enlaces simbólicos!) creados por el script:
      - Máximo `4` archivos ordenados alfabéticamente.
      - Máximo `512 * 1024` bytes (`512 KB`) por archivo.
      - Codificar en Base64 UTF-8 y retornar en `result["artifacts"]`.
    - Limpiar archivos temporales antes de salir del `TemporaryDirectory`.
- `docker-compose.yml`:
  - Verificar `mem_limit: 2g` en `python-sandbox` (suficiente para `numpy`+`pandas`+`scipy`+`matplotlib` de 1 petición concurrente gracias a `prefetch_count=1` en `worker.py`).

#### Controles de seguridad y sandbox
1. **Cero symlinks en lectura de artefactos**: `worker.py` valida `not os.path.islink(full_path)` y `os.path.realpath(full_path).startswith(real_workspace)` antes de leer cualquier `.png`, impidiendo exfiltración de archivos del contenedor mediante `os.symlink("/etc/passwd", "evil.png")`.
2. **Límite estricto de payload**: máx. 4 imágenes × 512 KB, evitando desbordar mensajes RabbitMQ o el buffer WebSocket (`192 KB` para entrada; para salida Socket.IO backend → `api/execute`, verificar límite del cliente/servidor Socket.IO).
3. **Renderizado pasivo de imágenes**: aceptar solo PNG y usar `<img src="data:image/png;base64,<contenido>">`; nunca insertar SVG crudo en el DOM.
4. **Control de hilos**: `OPENBLAS_NUM_THREADS=1` y `OMP_NUM_THREADS=1` previenen fallos `pthread_create failed` bajo `RLIMIT_NPROC = (24, 24)`.

#### Dependencias entre fases
- Depende de **Fase 0** (worker estable) y **Fase 1** (contrato extendido de workspace/ejecución).

#### Criterios de aceptación
1. `import numpy, pandas, scipy, matplotlib` funciona sin errores de memoria, hilos ni permisos en `read_only: true`.
2. Un script con `plt.savefig("grafico.png")` devuelve `artifacts[0]` (`image/png`) y se muestra inline con `alt` accesible en `LessonWorkbench`, `RunnableExample` y `/[locale]/sandbox`.
3. Un intento de crear un symlink `plot.png -> /etc/passwd` es ignorado/bloqueado por `worker.py`.
4. `validate-seeds.ts --lang=python-cientifico` pasa al 100 % en Docker.

#### Comandos de verificación
```powershell
docker compose build python-sandbox
docker compose up -d --build
docker compose exec backend npx prisma db seed
docker compose exec backend npx ts-node prisma/seeds/validate-seeds.ts --lang=python-cientifico
cd ..\web; .\node_modules\.bin\tsc --noEmit; npm run build
```

---

### Fase 5 — Curso de Express y Node.js (`express-node`)

#### Objetivo
Añadir el curso **Express y Node.js (`express-node`)** enfocado en desarrollo backend HTTP/REST, middlewares, enrutamiento, validación de entradas y manejo de errores, preinstalando `express` en la imagen del worker y aplicando un patrón determinista de servidor efímero en loopback (`127.0.0.1:0`) con cierre garantizado.

#### Alcance exacto
- **Dependencia preinstalada**: `express` (v4.x estable o v5.x coincidente con la versión que enseña el currículo) instalado globalmente en el `Dockerfile` de `python-sandbox`, accesible vía `NODE_PATH` sin `npm install` en runtime y sin red externa.
- **Patrón determinista de lecciones y evaluación**:
  - Ninguna lección o ejercicio debe dejar un servidor escuchando indefinidamente en un puerto fijo (p. ej. `app.listen(3000)` bloquearía hasta el timeout y causaría `EADDRINUSE` o `TIMEOUT`).
  - Todo `RunnableExample`, ejercicio de `LessonWorkbench` y `practicalTask` de examen sigue el patrón estándar:
    ```js
    const express = require('express');
    const app = express();
    app.use(express.json());
    // rutas y middlewares del estudiante o ejemplo
    ```
    combinado en el harness (`hiddenValidation.sampleHarness` y `hiddenValidation.hiddenHarness`) o dentro del ejemplo completo con:
    ```js
    const server = app.listen(0, '127.0.0.1', async () => {
      try {
        const { port } = server.address();
        const res = await fetch(`http://127.0.0.1:${port}/api/items`);
        // imprimir estado y JSON determinista en stdout
      } finally {
        server.close();
        server.closeAllConnections?.();
      }
    });
    ```
  - En ejercicios iniciales donde el estudiante exporta `app` (o define rutas sobre `app`), `prefixCode` instancia `app` (o `express`) y `sampleHarness` / `hiddenHarness` levanta el servidor en puerto `0`, lanza peticiones internas `fetch` secuenciales en loopback y cierra el servidor en `finally`.

#### Cambios en `web/`
- `web/lib/catalog.ts`:
  - Añadir `{ slug: "express-node", name: "Express y Node.js", mark: "Ex", color: "#3f6212", accentDark: "#a3e635", category: "web", runtime: "node + express", extension: "js", summary: "Construye APIs HTTP, middlewares y rutas REST con Node.js y Express." }` + entrada en `englishLanguageSummary`.
- `web/app/components/practice-editor.tsx`: mapear `"express-node"` al grammar `javascript` (2 espacios).
- `web/app/components/language-course-hero.tsx`: símbolos `["app.get", "req,res", "next()", "200", "JSON", "router"]`.
- `web/lib/i18n.ts`: añadir mensajes localizados específicos si se detectan puertos bloqueados o timeouts por olvidar cerrar servidor.

#### Cambios en `backend/`
- `backend/src/modules/execution/execution.service.ts`:
  - Añadir `'express-node'` a `allowedLanguages` con `TIMEOUT_MS = 15000`.
  - Enrutar `'express-node'` hacia el ejecutor JavaScript del worker (`language: 'javascript'` o `'express-node'` dedicado con timeout de 8 s).
- `backend/prisma/seeds/express-node/` (`unit-1.ts`..`unit-7.ts` e `index.ts`):
  - Implementar las 7 unidades siguiendo [`./curriculum/express-node.md`](./curriculum/express-node.md), garantizando que el estudiante aprenda el patrón `127.0.0.1:0` + `finally { server.close(); }` en las lecciones de servidor y exporte/configure `app` limpiamente en los ejercicios evaluados por harness.
- `backend/prisma/seed.ts` y `backend/prisma/seeds/validate-seeds.ts`: registrar `'express-node'`.

#### Cambios en `worker.py` / `Dockerfile` / `docker-compose.yml`
- `backend/workers/python-sandbox/Dockerfile`:
  - En la instalación global de npm (junto a `typescript @types/node`), instalar `express@4` (y opcionalmente `zod` solo si el currículo lo usa; si el curso enseña validación pura con Node/Express, mantener únicamente `express` para mínima superficie):
    `npm install -g typescript @types/node express@4`
- `backend/workers/python-sandbox/worker.py`:
  - En `safe_env`: añadir `"NODE_PATH": "/usr/local/lib/node_modules:/usr/lib/node_modules"`.
  - Registrar `"express-node": execute_javascript` (o `execute_express` delegando en Node 20 con `timeout_seconds=8`, `NODE_OPTIONS=--v8-pool-size=1`).

#### Controles de seguridad y sandbox
1. **Loopback únicamente + red interna**: aunque el código haga `listen(0, '127.0.0.1')`, el contenedor `python-sandbox` opera en la red `runner` (`internal: true`) sin puertos expuestos al host ni salida a Internet; el socket loopback muere al terminar el proceso `node` o por `os.killpg(pid, signal.SIGKILL)` al expirar el timeout.
2. **Cero `npm install` en ejecución**: los estudiantes no pueden descargar paquetes de npm en tiempo de ejecución ni modificar `/usr/local/lib/node_modules` (`read_only: true`).
3. **Cierre garantizado**: todos los `RunnableExample` y harnesses de evaluación usan `try { await runChecks(); } finally { server.close(); server.closeAllConnections?.(); }` para terminar en < 100 ms en lugar de esperar keep-alive sockets.

#### Dependencias entre fases
- Depende de **Fase 0** y **Fase 1** (soporte multi-archivo en Sandbox Libre si el alumno prueba proyectos Express con rutas separadas en `/[locale]/sandbox`).

#### Criterios de aceptación
1. `require('express')` resuelve inmediatamente dentro del worker `python-sandbox` usando `NODE_PATH` bajo `sandboxuser`.
2. Los ejemplos y ejercicios de `express-node` responden peticiones `GET`, `POST`, `PUT`, `DELETE`, headers, query params y middlewares de error en < 500 ms sin procesos zombis.
3. Un código que olvide cerrar el servidor es terminado limpiamente por `timeout` + `killpg` en `worker.py` sin afectar ejecuciones posteriores.
4. `validate-seeds.ts --lang=express-node` pasa al 100 % en Docker.

#### Comandos de verificación
```powershell
docker compose build python-sandbox
docker compose up -d --build
docker compose exec backend npx prisma db seed
docker compose exec backend npx ts-node prisma/seeds/validate-seeds.ts --lang=express-node
cd ..\backend; npm test -- --runInBand; npm run build
cd ..\web; .\node_modules\.bin\tsc --noEmit; npm run build
```

---

### Fase 6 — Curso de Ciberseguridad y Hacking Ético (`ciberseguridad-ctf`) con estética Terminal / Kali y Toolkit integrado

#### Objetivo
Diseñar e implementar el curso insignia **Ciberseguridad y Hacking Ético (`ciberseguridad-ctf`)**, dotándolo de una estética dedicada tipo **Terminal Linux / Kali CTF** (`data-course-theme="ctf-terminal"`), un **Toolkit interactivo de 6 herramientas integradas seguras** dentro de la vista del curso y un modelo de evaluación dual que valida tanto la identificación controlada de vulnerabilidades (`FLAG{<token>}`) como su remediación defensiva segura, siempre en laboratorios autocontenidos sin red externa.

#### Alcance exacto
- **Identidad visual dedicada (`data-course-theme="ctf-terminal"`)**:
  - Aplicada en `CourseShell` (`web/app/components/course-shell.tsx`) exclusivamente cuando `language.slug === "ciberseguridad-ctf"`.
  - Paleta táctica en `web/app/globals.css` (100 % Pure CSS, cero Tailwind) con **paridad real light/dark**:
    - **Modo oscuro (`--ctf-*-dark`)**: lienzo `#090d0b`, paneles `#0f1512`, bordes `#1f3327`, texto `#d9f2e1`, acento primario verde fósforo `#39ff88` / `#22c55e`, acento secundario cian terminal `#22d3ee`, rejilla táctica sutil (`linear-gradient` CSS).
    - **Modo claro (`--ctf-*-light`)**: lienzo papel técnico frío `#f0f4f1`, paneles `#ffffff`, bordes `#c7d8cd`, texto `#0f1f17`, acento verde técnico de alto contraste `#0d7a43`, manteniendo legibilidad editorial completa y terminal siempre oscura `#0b0f0d`.
  - Tipografía `JetBrains Mono` (`--mono`) en prompts, cabeceras de misión y badges, cumpliendo siempre el mínimo `>= 12px` (`0.75rem`) y objetivos táctiles `>= 44 × 44 CSS px`.
  - Cabecera contextual táctica en portada de curso y lección: prompt `analyst@codenexus-lab:~/unidad-N$`, panel de **Objetivos de Misión**, visor de trazas y marcador de banderas `FLAG{<token>}` capturadas en la sesión/unidad.
- **Toolkit de 6 herramientas integradas seguras (`CtfToolkitPanel`)**:
  Renderizado como cajón lateral colapsable / pestaña anclada junto al `LessonWorkbench` y `UnitExamWorkbench` en rutas de `ciberseguridad-ctf` (y también reutilizable en modo laboratorio):
  1. **Inspector & Constructor HTTP Local**: permite configurar método (`GET`, `POST`, `PUT`, `DELETE`), ruta relativa (`/login`, `/api/profile?id=1`), headers (`Authorization`, `Cookie`) y cuerpo JSON, pero **no** ejecuta `fetch` desde el navegador ni hacia URLs externas: envía la petición de prueba al código/mini-app vulnerable efímera dentro del propio `worker.py` (`127.0.0.1` loopback del ejercicio) o al simulador de petición del reto, mostrando request/response crudos, status code y headers.
  2. **Decodificador / Transformador Multi-formato**: herramienta pura en cliente (TypeScript) para convertir bidireccionalmente Base64, Base64URL, Hex, URL-encode/decode, ASCII/UTF-8 y decodificar/inspeccionar las 3 partes de un **JWT** (`header`, `payload`, `signature` en Base64URL) resaltando errores comunes como `alg: none` o claims manipulables.
  3. **Analizador de Hashes & Cripto educativo**: cálculo en cliente (`Web Crypto API` / utilidades puras) de SHA-256, SHA-1, HMAC-SHA256, identificación educativa de formato MD5/SHA/bcrypt, operación XOR byte-a-byte con clave, rotación César y tabla de análisis de frecuencias de texto cifrado.
  4. **Explorador de Archivos y Logs `grep`**: visor de solo lectura sobre los archivos/logs sintéticos del ejercicio actual (provenientes de un bloque estructurado de artefactos del ejercicio o del workspace efímero `/tmp` devuelto por el worker) con buscador con resaltado y filtro tipo `grep -i`.
  5. **Cliente SQL del Laboratorio**: editor/consola enfocada para probar payloads de inyección SQL y luego compararlos con consultas parametrizadas (`?` / `$1`) contra la instancia **SQLite en memoria/efímera propia del reto CTF**, mostrando el SQL resultante compilado y las filas retornadas (nunca conectado a `pagila` ni a la base principal `codenexus`).
  6. **Validador de `FLAG{<token>}` y Parcheo Dual**: flujo de evaluación en dos fases/modos dentro del mismo reto o entre ejercicios complementarios:
     - **Paso de análisis / captura**: el estudiante envía la bandera extraída (`FLAG{<token>}`) o ejecuta su script de prueba contra la app efímera; el backend valida contra el hash/valor guardado en `hiddenValidation` sin exponer jamás la bandera real en el GraphQL enviado al navegador.
     - **Paso de remediación / parcheo**: el estudiante corrige el código vulnerable (Express/Python/SQLite) y `ExecutionService` corre **dos baterías ocultas**: (a) casos legítimos de usuario que deben seguir funcionando y (b) payloads de ataque que ahora deben ser rechazados o neutralizados.

#### Cambios en `web/`
- `web/lib/catalog.ts`:
  - Añadir `{ slug: "ciberseguridad-ctf", name: "Ciberseguridad y Hacking Ético", mark: "CTF", color: "#0d7a43", accentDark: "#39ff88", category: "systems", runtime: "ctf-lab", extension: "py", summary: "Analiza vulnerabilidades, inspecciona tráfico local y aprende a parchear sistemas en laboratorios éticos aislados." }` + entrada en `englishLanguageSummary`.
- `web/app/components/course-shell.tsx`:
  - Añadir atributo `data-course-theme={language.slug === "ciberseguridad-ctf" ? "ctf-terminal" : undefined}` en el contenedor `.course-shell`.
  - Mostrar en el sidebar del curso CTF el prompt `analyst@codenexus-lab` y contador de banderas/retos superados.
- `web/app/components/ctf-toolkit-panel.tsx` (nuevo componente cliente):
  - Implementa las 6 herramientas del Toolkit con pestañas accesibles (`role="tablist"`, teclado `ArrowLeft`/`ArrowRight`, botones `>= 44px`), estado local limpio y puente hacia `/api/execute` para las herramientas 1 (HTTP Local), 5 (SQLite Lab) y 6 (Validador `FLAG`).
- `web/app/components/lesson-workbench.tsx` y `web/app/components/unit-exam-workbench.tsx`:
  - Cuando `language === "ciberseguridad-ctf"`, acoplar `CtfToolkitPanel`, mostrar campo de entrada para `FLAG{<token>}` cuando el ejercicio requiera verificación de bandera y mostrar indicadores visuales de **Modo Explotación Ética** vs **Modo Parcheo Defensivo**.
- `web/app/components/language-course-hero.tsx`: añadir símbolos `["FLAG{}", "0x7f", "grep", "JWT", "SQLi", "chmod"]` y banner contextual de compromiso ético y aislamiento.
- `web/app/globals.css`:
  - Bloque completo `[data-course-theme="ctf-terminal"]` con pares `--ctf-*-light` / `--ctf-*-dark`, rejilla terminal sutil, estilos para `.ctf-prompt-bar`, `.ctf-mission-brief`, `.ctf-toolkit-drawer`, `.ctf-tool-tabs`, `.ctf-flag-input`, respetando `prefers-reduced-motion` y tamaño mínimo `12px`.
- `web/lib/i18n.ts`: añadir claves `es`/`en` para todas las pestañas y mensajes del Toolkit CTF, validador de flags y avisos éticos.

#### Cambios en `backend/`
- `backend/src/modules/execution/dto/submit-code.input.ts`:
  - Añadir campos opcionales:
    - `flagSubmission?: string` (para validar banderas `FLAG{<token>}` sin revelar el secreto al frontend)
    - `httpProbe?: { method: string; path: string; headers?: Record<string, string>; body?: string }` (para ejecutar una petición controlada desde el Inspector HTTP Local hacia la app efímera del ejercicio en `worker.py`).
- `backend/src/modules/execution/execution.service.ts`:
  - Añadir `'ciberseguridad-ctf'` a `allowedLanguages` (`TIMEOUT_MS = 20000`).
  - Soportar evaluación específica CTF en `evaluateRubric`:
    1. **Validación de `flagSubmission`**: compara en servidor (tiempo constante `crypto.timingSafeEqual` sobre digest SHA-256) contra `hiddenValidation.expectedFlag` / `hiddenExpectedOutput`, sin enviar nunca la bandera esperada en `Lesson` ni `UnitExam`.
    2. **Validación de `httpProbe` contra app efímera del ejercicio**: inyecta el `httpProbe` como evento de prueba JSON dentro del workspace efímero de `worker.py`, donde el harness arranca la mini-app vulnerable del ejercicio en `127.0.0.1:0`, ejecuta exactamente esa petición HTTP interna, captura status/headers/body (incluyendo si el probe logró extraer una `FLAG{<token>}` simulada) y cierra el servidor en `finally`.
    3. **Validación de Parcheo Dual**: corre primero `sampleHarness` (flujo legítimo esperado) y luego `hiddenHarness` (payloads de ataque que **no** deben obtener la bandera ni provocar error 500 no manejado), marcando `correct: true` solo si ambos pasan.
- `backend/prisma/seeds/types.ts`: extender `HiddenValidation` con campos opcionales server-only `expectedFlag?: string`, `ctfMode?: 'flag' | 'patch' | 'dual' | 'http-probe'`, `labFiles?: Record<string, string>` (archivos/logs sintéticos expuestos al Explorador de Logs del ejercicio).
- `backend/src/modules/learning/learning.service.ts`: garantizar que `expectedFlag` jamás se serializa en `sanitizeLessonContent` ni `sanitizeUnitExam`, exponiendo únicamente `labFiles` cuando correspondan al enunciado del reto.
- `backend/prisma/seeds/ciberseguridad-ctf/` (`unit-1.ts`..`unit-7.ts` e `index.ts`): implementar las 7 unidades alineadas con [`./curriculum/ciberseguridad-ctf.md`](./curriculum/ciberseguridad-ctf.md).

#### Cambios en `worker.py` / `Dockerfile` / `docker-compose.yml`
- `backend/workers/python-sandbox/Dockerfile`: verificar disponibilidad de Python 3.11 (`sqlite3`, `hashlib`, `hmac`, `http.server` en stdlib) + Node 20 + `express` ya instalados en Fase 5 (para retos web HTTP/Express vulnerables y parcheables en Node o Python Flask-less/stdlib).
- `backend/workers/python-sandbox/worker.py`:
  - Registrar `"ciberseguridad-ctf"` en `executors` (despachando a Python o Node según el runtime del ejercicio o envoltorio de laboratorio declarado por el backend, nunca aceptando flags arbitrarias del usuario sin validación en `ExecutionService`).
  - Soportar inyección segura de `labFiles` dentro del `TemporaryDirectory` (usando `write_workspace_files` de Fase 1) para que herramientas de inspección/grep y scripts Python/Node del ejercicio trabajen sobre archivos reales efímeros en `/tmp`.

#### Controles de seguridad y sandbox
1. **Cero red externa y cero SSRF**: el Inspector HTTP Local no acepta URLs con esquema/host (`http://<host>`); solo acepta rutas relativas (`/<ruta>`) que el backend/worker dirige exclusivamente contra `127.0.0.1:<puerto_efímero_del_ejercicio>`.
2. **Aislamiento de SQLite del laboratorio**: el Cliente SQL del Laboratorio opera únicamente sobre una base SQLite efímera en memoria o archivo en el `TemporaryDirectory` del reto, totalmente desconectada de `pagila`, `codenexus_sandbox` y la BD principal `codenexus`.
3. **Cero herramientas ofensivas de red**: no se instalan `nmap`, `hydra`, `sqlmap`, `metasploit` ni utilidades de raw sockets (`cap_drop: ALL` bloquea `CAP_NET_RAW`). Todo ataque simulado se ejecuta en código educativo dentro del mismo proceso/loopback del laboratorio.
4. **Secretos de banderas nunca expuestos**: `expectedFlag` se filtra en `LearningService` y solo se contrasta en `ExecutionService`.

#### Dependencias entre fases
- Depende de **Fase 1** (`write_workspace_files`, sanitización de rutas) y se apoya en el patrón loopback determinista consolidado en **Fase 5**.

#### Criterios de aceptación
1. Al entrar a `/[locale]/aprender/ciberseguridad-ctf`, `CourseShell` aplica `data-course-theme="ctf-terminal"` con contraste AA verificado tanto en modo claro como en modo oscuro.
2. Las 6 herramientas del `CtfToolkitPanel` operan sin llamadas a Internet: Decoder, Hash/Crypto, Explorador de Logs `grep`, Inspector HTTP Local en loopback, Cliente SQLite efímero y Validador `FLAG{<token>}` + Parcheo Dual.
3. Inspeccionar la respuesta GraphQL de `concepts(languageSlug: "ciberseguridad-ctf")` confirma 0 apariciones de `expectedFlag`, `hiddenValidation` o `referenceSolution`.
4. `validate-seeds.ts --lang=ciberseguridad-ctf` pasa al 100 % tanto en explotación ética controlada como en parcheo defensivo.

#### Comandos de verificación
```powershell
docker compose up -d --build
docker compose exec backend npx prisma db seed
docker compose exec backend npx ts-node prisma/seeds/validate-seeds.ts --lang=ciberseguridad-ctf
cd ..\backend; npm test -- --runInBand; npm run build
cd ..\web; .\node_modules\.bin\tsc --noEmit; npm run build
```

---

### Fase 7 — Localización ES/EN completa, Auditoría de seguridad, Tests E2E y Despliegue en Kiri

#### Objetivo
Completar la paridad idiomática español/inglés (`es` / `en`) para los 14 cursos y el Sandbox Libre, ejecutar una auditoría integral de seguridad y accesibilidad, ampliar y pasar la suite Playwright E2E y ejecutar el despliegue verificado en **Kiri**.

#### Alcance exacto
- **Localización ES/EN completa**:
  - Paridad 100 % de claves en `web/lib/i18n.ts` (incluyendo todos los mensajes nuevos de Sandbox Libre, BrowserPreview, artefactos científicos, Express y Toolkit CTF, más `backendMessages` en `localizeBackendMessage`).
  - Ampliación de `web/lib/lesson-localization.ts` para cubrir las primeras lecciones y nombres de unidades de los 6 nuevos cursos (`html`, `css`, `go`, `python-cientifico`, `express-node`, `ciberseguridad-ctf`), manteniendo intactos UUIDs, código y salidas esperadas, y conservando el aviso `t.contentPartial` en lecciones avanzadas aún no traducidas o completando la estrategia JSON localizada si se aprueba traducción íntegra.
- **Auditoría integral de seguridad y producto**:
  - Revisión de todas las superficies nuevas: path traversal en Sandbox Libre, XSS/CSP en `BrowserPreview`, symlinks y PNG en `python-cientifico`, socket cleanup en `express-node`, SSRF/flags en `ciberseguridad-ctf`, aislamiento de esquemas en `codenexus_sandbox`, y verificación de **0 referencias** a acreditaciones externas.
- **Tests E2E con Playwright (`web/tests/visual-e2e.mjs`)**:
  - Recorrido automático en desktop (`1440×900`) y móvil (`390×844`), tema claro y oscuro, idioma `es` y `en` sobre Home, `/[locale]/sandbox`, los 14 cursos, vista previa HTML/CSS, gráficos Python Científico y estética `ctf-terminal` + Toolkit.
- **Despliegue y verificación en Kiri**:
  - Actualización de secretos y volúmenes en Kiri, aplicación de `docker-compose.yml`, ejecución de migraciones, seed idempotente de los 14 cursos y validación integral `validate-seeds.ts --all`.

#### Cambios en `web/`
- `web/lib/i18n.ts`: auditoría automatizada de paridad exacta `Object.keys(copy.es)` vs `Object.keys(copy.en)` y cobertura de todos los diagnósticos de `ExecutionService` y `worker.py`.
- `web/lib/lesson-localization.ts`: agregar entradas localizadas (`en`) de unidades y primeras 5 lecciones para `html`, `css`, `go`, `python-cientifico`, `express-node` y `ciberseguridad-ctf`.
- `web/tests/visual-e2e.mjs`:
  - Añadir assertions automatizadas para:
    - Cero desbordamiento horizontal (`document.documentElement.scrollWidth <= window.innerWidth`) en `1440×900` y `390×844`.
    - Fuentes calculadas `>= 12px` y controles de navegación/acciones principales `>= 44px`.
    - Flujo completo de Sandbox Libre (`/[locale]/sandbox`): creación de archivo, importación simulada, ejecución Python/JS, consulta DDL/DML + reset en SQL Sandbox.
    - Render de `BrowserPreview` en `html`/`css` y verificación de aislamiento del `<iframe>`.
    - Render de `ExecutionArtifacts` en `python-cientifico`.
    - Activación de `data-course-theme="ctf-terminal"` y pestañas del `CtfToolkitPanel` en `ciberseguridad-ctf`.
    - Cambio de tema claro/oscuro y cambio de idioma `es`/`en` preservando ruta.
  - `/api/execute` limita el JSON entrante a `192 KiB` antes de parsearlo y responde `413` al excederlo; Nginx aplica el mismo máximo y limita la frecuencia por IP antes de enviar la solicitud a las réplicas web.

#### Cambios en `backend/`
- `backend/prisma/seeds/validate-seeds.ts`:
  - Actualizar `SUPPORTED_LANGUAGES` con los **14 slugs** (`python`, `javascript`, `typescript`, `java`, `c`, `cpp`, `rust`, `sql`, `html`, `css`, `go`, `python-cientifico`, `express-node`, `ciberseguridad-ctf`).
  - Validar que todos los cursos tengan 7 unidades, `>= 2` `RunnableExample`, `>= 4` ejercicios por lección, examen teórico + práctico por unidad y **0 coincidencias** en `PROHIBITED_WORDS_REGEX`.
- `backend/test/`: añadir pruebas de integración/e2e del gateway WebSocket (`ExecutionGateway`) verificando rechazo de `userId` suplantado, límites de buffer y ejecución invitada en Sandbox Libre.

#### Cambios en `worker.py` / `Dockerfile` / `docker-compose.yml`
- Añadir `healthcheck` o prueba de humo de arranque en `python-sandbox` (por ejemplo comprobando conexión a RabbitMQ y disponibilidad de `python3`, `node`, `tsc`, `javac`, `gcc`, `g++`, `rustc`, `go`, `psql`, `numpy`, `pandas`, `scipy`, `matplotlib`, `express`).
- Documentar y validar política de limpieza de esquemas inactivos en `codenexus_sandbox` (cron/tarea en backend o script de mantenimiento para esquemas de invitados con > 24 h sin actividad).

#### Controles de seguridad y sandbox
- Checklist de auditoría final pre-despliegue:
  1. `configcheck` pasa con 7 secretos aleatorios hexadecimales únicos (`>= 32` chars) incluyendo `SANDBOX_RUNNER_PASSWORD`.
  2. `python-sandbox` corre con `read_only: true`, `cap_drop: ALL`, `no-new-privileges: true`, `internal: true`.
  3. `nginx` sirve únicamente `web` (`:3001`), `/graphql` y `/socket.io/` (`:3000`), sin exponer `sandbox-db`, `rabbitmq` ni `postgres` hacia el exterior en producción.
  4. Escaneo automatizado de bundle `web/` confirmando que ningún secreto (`JWT_SECRET`, `SESSION_SECRET`, `GITHUB_CLIENT_SECRET`, `GOOGLE_CLIENT_SECRET`, `SANDBOX_RUNNER_PASSWORD`) aparece en artefactos de cliente.
  5. Solo Nginx publica entrada HTTP; los puertos locales de backend, PostgreSQL, RabbitMQ, MinIO y `sandbox-db` se enlazan a `127.0.0.1`, no a todas las interfaces.

#### Dependencias entre fases
- Depende de la finalización de **Fases 0, 1, 2, 3, 4, 5 y 6**.

#### Criterios de aceptación
1. `npm test -- --runInBand`, `npm run build` en `backend/`, `tsc --noEmit` y `npm run build` en `web/` y `flutter test` en `app/` pasan en verde en `.github/workflows/ci.yml`.
2. `validate-seeds.ts --all` pasa con 100 % de éxito para los 14 cursos.
3. `npm run test:e2e` en `web/` pasa en desktop/móvil, ambos temas y ambos idiomas contra el stack Compose en Kiri.
4. El stack completo (`configcheck`, `postgres`, `rabbitmq`, `migrate`, `sandbox-db`, `sandbox-init`, `python-sandbox`, `backend`, `web` × 2, `nginx`) corre saludable en Kiri (`http://localhost`).

#### Comandos de verificación y despliegue en Kiri
```powershell
.\scripts\sync-env.ps1
kiri compose -f docker-compose.yml config --quiet
kiri compose -f docker-compose.yml up -d --build
kiri compose -f docker-compose.yml ps -a
kiri compose -f docker-compose.yml exec backend npx prisma migrate status
kiri compose -f docker-compose.yml exec backend npx prisma db seed
kiri compose -f docker-compose.yml exec backend npx ts-node prisma/seeds/validate-seeds.ts --all
cd web; npm run test:e2e
```

#### Resultado verificado · 2026-12-03
- `validate-seeds.ts --all` pasó en Kiri para **14/14 cursos**, **759/759 ejemplos**, **1.516/1.516 ejercicios** y **252/252 retos prácticos de examen**. Total: **2.527/2.527 checks**, todos al 100 %.
- `web/tests/visual-e2e.mjs`: **13/13 casos** aprobados contra `http://localhost`, con las 14 rutas en ES/EN, tema claro/oscuro, desktop `1440×900`, móvil `390×844`, Sandbox, `BrowserPreview`, Toolkit CTF y respuesta `413` al exceder 192 KiB. Las capturas quedan fuera del repositorio, en `%TEMP%\codenexus-phase7-e2e`.
- Web: `tsc --noEmit` y build de producción aprobados. Backend: **7/7 suites, 46/46 tests**, build, E2E **2/2 suites, 4/4 tests** y validación estructural de las 14 rutas aprobados. Worker: **19 tests aprobados, 2 skips** porque Go y Python Científico solo están instalados en la imagen. Flutter: test aprobado; analyze completó con advertencias existentes no fatales.
- Kiri: `configcheck`, migraciones y seed idempotente terminaron con código 0; backend, las dos réplicas web, Postgres, RabbitMQ y `sandbox-db` están saludables. Nginx pasa `nginx -t`. Los puertos de backend, Postgres, RabbitMQ, MinIO y `sandbox-db` quedaron enlazados a `127.0.0.1`.
- Auditoría: se limitó el cuerpo JSON de `/api/execute` a 192 KiB antes de parsearlo y Nginx aplica el mismo máximo más rate limiting; tras recargar Nginx en Kiri, una ráfaga de 20 solicitudes produjo 7 respuestas `429`. Los puertos de servicios auxiliares no se publican en la LAN. El render del contador del Sandbox usa formato numérico ES/EN determinista para evitar discrepancias de hidratación. Los seeds SQL corregidos ahora tienen soluciones y salidas verificadas en PostgreSQL.
- OAuth: los endpoints GitHub y Google responden `307` a sus páginas oficiales de autorización. No se completó un inicio de sesión con cuentas reales ni recuperación entre dispositivos; ese recorrido aún requiere validación manual.

---

## 3. Matriz de impacto arquitectónico por capa

| Capa / Archivo clave | Fase 0 | Fase 1 (Sandbox) | Fase 2 (HTML/CSS) | Fase 3 (Go) | Fase 4 (Py Científico) | Fase 5 (Express) | Fase 6 (CTF) | Fase 7 (Cierre) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **`web/` (Rutas y Componentes)** | Badge racha en `site-header.tsx` y `[locale]/page.tsx` | `/[locale]/sandbox`, `SandboxWorkbench`, selector `entryFile`, importación local | `BrowserPreview` (`iframe sandbox`), `@codemirror/lang-html/css` | Registro en `catalog.ts`, `@codemirror/lang-go` | `ExecutionArtifacts` (PNG inline accesible) | Registro `express-node` en `catalog.ts` y `PracticeEditor` | `data-course-theme="ctf-terminal"` en `CourseShell`, `CtfToolkitPanel` (6 herramientas) | Paridad `i18n.ts`, `lesson-localization.ts`, `visual-e2e.mjs` |
| **`web/app/globals.css`** | `.header-streak-pill`, `.home-streak-chip` | `.sandbox-layout`, `.sandbox-file-tree`, `.sandbox-sql-table` | `.browser-preview-frame`, `.browser-inspector-list` | Token acento Go | `.execution-artifacts-grid`, `.artifact-card` | Token acento Express | `[data-course-theme="ctf-terminal"]` tokens light/dark y toolkit | Revisión contraste AA y responsive |
| **`web/app/api/execute/route.ts`** | Verificación TZ | Multi-archivo `files[]`, `entryFile`, `sqlScope`, `/api/sandbox/sql/reset` | Despacho `html`/`css` sin RabbitMQ | Habilitación `go` | Retorno `artifacts[]` | Habilitación `express-node` | `flagSubmission` y `httpProbe` | Validación E2E sesiones/invitados |
| **`backend/` (NestJS + GraphQL)** | `gamification.service.spec.ts`, `execution.service.spec.ts` | `SandboxFileInput`, `sanitizeSandboxFiles`, `resetSandboxSqlSchema`, `maxHttpBufferSize` 192 KB | `parse5` + `css-tree`, evaluador AST determinista | `go` en `allowedLanguages` y timeout 25 s | `ExecutionArtifact` en `ExecutionResult`, validación artefacto | `express-node` en `allowedLanguages` | Validador `expectedFlag` (constant-time), `httpProbe` y Parcheo Dual | Tests WS + regeneración `schema.gql` |
| **`backend/prisma/` (Schema y Seeds)** | Seed/validación 8 cursos | Sin escritura de progreso en Sandbox | `seeds/html/`, `seeds/css/`, `previewHtml`/`domChecks` | `seeds/go/` | `seeds/python-cientifico/` | `seeds/express-node/` | `seeds/ciberseguridad-ctf/`, `labFiles`/`expectedFlag` | `validate-seeds.ts --all` (14 cursos) |
| **`worker.py` y `Dockerfile`** | Verificación baseline | `write_workspace_files` (`realpath`), soporte multi-archivo, conexión `codenexus_sandbox` | Sin carga adicional en worker | Tarball Go 1.27.4 (`SHA-256`), `execute_go`, `CGO_ENABLED=0` | `pandas`, `scipy`, `matplotlib`, `MPLBACKEND=Agg`, captura segura de PNG | `express@4` global + `NODE_PATH` | Soporte labs Python/Node + `labFiles` en `/tmp` | Smoke check de toolchains en contenedor |
| **`docker-compose.yml` y CI** | `.github/workflows/ci.yml` + `sync-env.ps1` | `04-sandbox-isolated.sql`, `SANDBOX_RUNNER_PASSWORD` | Sin cambios de infra | Rebuild `python-sandbox` | `mem_limit: 2g` verificado | Sin red externa (`internal: true`) | Aislamiento `runner` verificado | Despliegue y verificación completa en Kiri |

---

## 4. Riesgos de seguridad y mitigaciones

| Riesgo | Vector de ataque / Fallo | Mitigación técnica obligatoria | Fase |
| --- | --- | --- | --- |
| **Path traversal al importar/enviar múltiples archivos** | Nombres como `../../app/worker.py`, rutas absolutas `/etc/passwd` o caracteres nulos `\0`. | Lista blanca estricta de caracteres/extensiones en frontend y `ExecutionService`, más comprobación canónica `os.path.realpath(dest).startswith(os.path.realpath(workspace) + os.sep)` en `worker.py`. | Fase 1 |
| **Fuga de datos o destrucción en `pagila` desde Sandbox SQL** | Usuario ejecuta `DROP TABLE film;` o consulta datos de otro usuario en el Sandbox Libre. | Base separada `codenexus_sandbox` en `sandbox-db`, rol `codenexus_sandbox_runner` sin permisos en `pagila`, esquemas `sbx_<hmac16>` aislados por HMAC-SHA256, `REVOKE ALL ON SCHEMA public`, `statement_timeout=3000ms` y cuota `5 MB` / `12` tablas. | Fase 1 |
| **XSS / Robo de sesión en cursos HTML y CSS** | Inyección de `<script>`, `onerror=`, `@import` externo o `javascript:` en el visor HTML/CSS. | `<iframe sandbox="" srcDoc={safeHtmlDocument}>` sin `allow-scripts` ni `allow-same-origin` y CSP `default-src 'none'; style-src 'unsafe-inline'; img-src data:;`; validación backend con parsers pasivos `parse5` y `css-tree`. | Fase 2 |
| **Exfiltración por symlinks (`python-cientifico`)** | Script Python crea `os.symlink('/etc/shadow', 'out.png')`. | `worker.py` rechaza `os.path.islink()` y verifica `realpath` dentro de `workspace`; los gráficos PNG se muestran vía `<img src="data:image/png;base64,<contenido>">`. SVG no se acepta como artefacto. | Fase 4 |
| **Agotamiento de procesos/hilos o memoria (DoS)** | Fork bomb, `OpenBLAS` abriendo 64 hilos, goroutines o compilaciones Rust/Go pesadas. | `RLIMIT_NPROC=(24, 24)`, `RLIMIT_AS`, `RLIMIT_FSIZE=16 MiB`, `GOMAXPROCS=1`, `OPENBLAS_NUM_THREADS=1`, `OMP_NUM_THREADS=1`, `NODE_OPTIONS=--v8-pool-size=1`, `mem_limit: 2g`, `pids_limit: 96` y `killpg(pid, SIGKILL)` por timeout. | Fases 0, 3, 4 |
| **Puertos colgados / Socket leak en Express y CTF** | Servidor `app.listen()` sin cerrar bloquea la terminación del proceso Node. | Uso obligatorio de `app.listen(0, '127.0.0.1')` + `server.close()` y `server.closeAllConnections?.()` en `finally`; respaldo por timeout y `os.killpg`. | Fases 5, 6 |
| **SSRF o abuso de red en CTF (`ciberseguridad-ctf`)** | Inspector HTTP intenta escanear red interna (`rabbitmq:15672`, `backend:3000`, metadatos cloud) o Internet. | Contenedor `python-sandbox` en red `runner` (`internal: true`), `cap_drop: ALL` (sin `NET_RAW`); `httpProbe` solo acepta rutas relativas `/<ruta>` dirigidas al proceso loopback `127.0.0.1:0` dentro del workspace efímero. | Fase 6 |
| **Filtración de soluciones o banderas `FLAG{<token>}`** | Inspección de respuestas GraphQL en navegador para leer `expectedFlag` o `hiddenHarness`. | `LearningService.sanitizeLessonContent` y `sanitizeUnitExam` eliminan `hiddenValidation`, `expectedFlag`, `referenceSolution`, `mustContain`, `mustNotContain` y `correctIndex` antes de salir por GraphQL. | Fases 2–7 |
| **Secretos débiles o expuestos en cliente** | Uso de contraseñas por defecto o variables privadas filtradas a `web/.env.local`. | Validación obligatoria en `scripts/sync-env.ps1` y servicio `configcheck` de Compose (hexadecimal aleatorio >= 32 chars, todos distintos). | Fases 0, 1, 7 |

---

## 5. Especificaciones curriculares vinculadas

Todos los cursos nuevos mantienen el estándar estricto definido en [`./curriculum/README.md`](./curriculum/README.md): **7 unidades progresivas**, teoría y contexto mínimo (`>= 220` / `>= 60` caracteres), `ConceptVisualizer`, mínimo **2 `RunnableExample`**, mínimo **4 ejercicios graduales** en `LessonWorkbench` y un **examen de unidad** teórico (`>= 5` preguntas, aprobación `>= 70%`) + práctico (`>= 2` retos, `100%`) sin acreditaciones externas ni documentos descargables de aprobación.

| Curso / Slug | Categoría | Runtime / Motor | Especificación curricular vinculada | Enfoque principal de las 7 unidades |
| --- | --- | --- | --- | --- |
| **8 cursos base** (`rust`, `python`, `javascript`, `typescript`, `java`, `c`, `cpp`, `sql`) | `web`, `systems`, `data` | `worker.py` + `Pagila` | [`./curriculum/README.md`](./curriculum/README.md) | 56 unidades, 228 lecciones, 456 ejemplos, 912 ejercicios ya especificados. |
| **HTML (`html`)** | `web` | `BrowserPreview` + `parse5` | [`./curriculum/html.md`](./curriculum/html.md) | Estructura documento, semántica HTML5, enlaces/medios, tablas, formularios accesibles, ARIA/metadatos, maquetación semántica integradora. |
| **CSS (`css`)** | `web` | `BrowserPreview` + `css-tree` | [`./curriculum/css.md`](./curriculum/css.md) | Selectores y cascada, modelo de caja, tipografía/color/unidades, Flexbox, CSS Grid, responsive/variables CSS, estados/accesibilidad/animación reducida. |
| **Go (`go`)** | `systems` | `go 1.23+` en `worker.py` | [`./curriculum/go.md`](./curriculum/go.md) | Fundamentos y tipos, control de flujo/funciones, slices/maps, structs/métodos/interfaces, manejo explícito de errores, paquetes/testing en `main`, concurrencia con goroutines y canales. |
| **Python Científico (`python-cientifico`)** | `data` | `numpy`, `pandas`, `scipy`, `matplotlib` | [`./curriculum/python-cientifico.md`](./curriculum/python-cientifico.md) | Vectorización `numpy`, broadcasting y álgebra lineal, DataFrames `pandas`, limpieza y agrupación, visualización `matplotlib` (PNG), estadística e inferencia `scipy`, pipeline reproducible de análisis. |
| **Express y Node.js (`express-node`)** | `web` | `node 20` + `express@4` loopback | [`./curriculum/express-node.md`](./curriculum/express-node.md) | Primer servidor Express, rutas/parámetros/query, middlewares y cadena `next()`, JSON/validación y CRUD en memoria, routers modulares, manejo centralizado de errores y asincronía, pruebas deterministas de API REST. |
| **Ciberseguridad y Hacking Ético (`ciberseguridad-ctf`)** | `systems` | `ctf-terminal` + Toolkit + sandbox Python/Node/SQLite | [`./curriculum/ciberseguridad-ctf.md`](./curriculum/ciberseguridad-ctf.md) | Fundamentos de seguridad y logs `grep`, codificación/JWT/cripto básica, inyección SQL y consultas parametrizadas, fallos de autenticación/autorización (IDOR), XSS/CSP y validación de entrada, seguridad en APIs Express/Python, retos integradores CTF con parcheo dual. |

---

## 6. Checklist final de entrega y verificación

- [x] **Fase 0 cerrada**: pruebas de racha, badge visible, guardrails de CI y validación runtime de los cursos base en Kiri aprobados.
- [x] **Fase 1 cerrada**: Sandbox multiarchivo, importación, ejecución invitada y autenticada, SQL aislado, persistencia/reinicio y límites de archivos verificados en Kiri.
- [x] **Fase 2 cerrada**: cursos `html` y `css` activos con `BrowserPreview` (`iframe sandbox` + CSP) y validación determinista en servidor sin sobrecargar `worker.py`; `validate-seeds.ts --lang=html,css` aprobado al 100 % y pruebas web/API en Kiri aprobadas.
- [x] **Fase 3 cerrada**: Go 1.27.4 instalado por tarball verificado con SHA-256 en `worker.py`, `execute_go` operativo, seed de 7 unidades sincronizado en Kiri y curso `go` validado al 100 % (52 ejemplos, 104 ejercicios y 16 prácticas de examen).
- [x] **Fase 4 cerrada**: `pandas`, `scipy` y `matplotlib` operativos con límites de hilos, captura segura de figuras PNG sin symlinks y curso `python-cientifico` validado al 100 % (50 ejemplos, 100 ejercicios y 16 prácticas de examen).
- [x] **Fase 5 cerrada**: `express` preinstalado vía `NODE_PATH`, patrón loopback `127.0.0.1:0` con cierre en `finally` y curso `express-node` validado al 100 % en Kiri (50 ejemplos, 100 ejercicios y 15 retos prácticos). El worker conserva `RLIMIT_AS=1 GiB` y desactiva el cage WebAssembly de V8 solo para Express.
- [x] **Fase 6 cerrada**: estética `data-course-theme="ctf-terminal"` en Pure CSS light/dark, `CtfToolkitPanel` de 6 herramientas integradas, validador de `FLAG{<token>}` sin exposición de secretos y curso `ciberseguridad-ctf` validado al 100 % en Kiri (50 ejemplos, 100 ejercicios y 15 retos prácticos).
- [x] **Fase 7 cerrada**: paridad estricta `es`/`en`, auditoría sin hallazgos críticos, `validate-seeds.ts --all` en 14 cursos, `visual-e2e.mjs` 13/13 y despliegue saludable en Kiri. El inicio OAuth real y la restauración entre dispositivos quedan como comprobación manual separada.
- [ ] **Regla de evaluación exclusivamente formativa**: `0` coincidencias del filtro de acreditaciones externas en todo el repositorio y `0` marcadores pendientes.
