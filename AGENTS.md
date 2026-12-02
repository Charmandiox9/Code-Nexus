# CodeNexus — Agent Guide

CodeNexus is a multi-language programming learning platform supporting eight languages: Python, JavaScript, TypeScript, Java, C, C++, Rust, and SQL. Keep every change anchored to the pointers and rules below.

## Context Pointers

Read the referenced document before editing whenever your task enters its branch:

| Document | Trigger (read when your task touches…) |
| --- | --- |
| [`design.md`](design.md) | Visual system ("Tactile Editorial Terminal"), typography/color tokens, page anatomy, `CourseShell`, layout/responsive rules, accessibility, or ES/EN UI & curriculum rules |
| [`PLAN_MEJORAS_WEB.md`](PLAN_MEJORAS_WEB.md) | Curriculum phase status (Phases 0–7), Prisma seed idempotency/safety, `.env` projection rules, or technical audit constraints |
| [`GRAPHQL_API.md`](GRAPHQL_API.md) | Backend GraphQL queries, mutations, auth headers, or schema contracts consumed by `web/` or `app/` |

## Repository Map

| Directory | Role |
| --- | --- |
| `web/` | Next.js 16 (App Router, React 19, TypeScript) learning platform |
| `backend/` | NestJS + Prisma + GraphQL API and PostgreSQL schema/seeds |
| `app/` | Flutter client application |
| `infra/` | Sandboxed code-execution worker and container infrastructure |
| `scripts/` | Local environment projection (`sync-env.ps1`) and setup scripts |

## Key Web Modules

| Path | Responsibility |
| --- | --- |
| `web/app/layout.tsx` | `next/font/google` loading, `<meta name="color-scheme">`, `restore-color-scheme` script |
| `web/app/globals.css` | Pure CSS Tactile Editorial Terminal tokens, light/dark pairs, layout & responsive rules |
| `web/lib/i18n.ts` | Strict `es`/`en` UI string catalogs exposed via `messages(locale)` |
| `web/lib/lesson-localization.ts` | Localized copy for early lessons without altering IDs, code, or outputs |
| `web/lib/catalog.ts` | Metadata, slugs, and `--lang-accent-*` definitions for all eight languages |
| `web/lib/backend.ts`, `session.ts`, `web/proxy.ts` | Backend GraphQL client, encrypted JWT session validation, locale/auth routing |
| `web/app/components/*` | `course-shell`, `course-catalog-grid`, `language-course-hero`, `reading-progress`, `concept-visualizer`, `course-navigator`, `runnable-example`, `lesson-workbench`, `unit-exam-workbench`, `locked-gate` |
| `web/app/[locale]/aprender/[language]/examen/[unitSlug]/page.tsx` | Unit exam route (`UnitExamWorkbench` or `LockedGate` when unit lessons remain incomplete) |

## Non-Negotiable Web Rules

### Stack & Pure CSS
- Use Next.js 16 App Router, React 19, TypeScript (`strict: true`), and pure CSS in `web/app/globals.css`.
- Omit Tailwind completely from `web/` dependencies, configs, and stylesheets.
- Centralize semantic palette, surface, border, terminal, and focus tokens in `web/app/globals.css` so components consume CSS variables rather than ad-hoc color values.

### Typography & Readable Scale
- Load `Space_Grotesk`, `Fira_Sans`, `JetBrains_Mono`, and `Alfa_Slab_One` via `next/font/google` in `web/app/layout.tsx`, exposing `--font-display`, `--font-sans`, `--font-mono`, and `--font-hero` (for the Home editorial hero headline).
- Enforce a minimum readable font size of `>= 12px` (`0.75rem`) across body copy, UI controls, labels, badges, and terminal metadata.

### Theme Sync & Language Accent Parity
- Maintain light/dark theme parity via `--ui-*-light` and `--ui-*-dark` token pairs in `web/app/globals.css`.
- Preserve `<meta name="color-scheme" content="light dark" suppressHydrationWarning />` and the pre-paint `restore-color-scheme` inline script in `web/app/layout.tsx` (persisting overrides in `localStorage` under `codenexus-color-scheme`).
- Parameterize per-language identity via `--lang-accent-light` and `--lang-accent-dark` resolving to `--course-accent` in active course shells, heroes, and catalog cards.

### Localization (ES/EN) & Routing
- Serve localized routes under `/[locale]/...` (`es` default, `en` secondary) while preserving legacy redirect pages (`web/app/page.tsx`, `web/app/aprender/**`).
- Keep strict key parity between `es` and `en` catalogs in `web/lib/i18n.ts`; route every visible UI string through `messages(locale)`.
- Keep localized lesson copy in `web/lib/lesson-localization.ts` while leaving lesson IDs, language keywords, code snippets, and evaluated outputs intact.

### Product Scope (Learning Only)
- Build CodeNexus strictly as a guided learning and practice platform: courses, lessons, interactive visualizer, runnable workbench, unit exams, XP, levels, and streaks.
- Absolute no-certificates rule: unit exams unlock the next unit and award XP only; zero certificates, diplomas, certification exams, or certificate routes/claims exist anywhere in UI copy, components, routes, or schemas.

### Curriculum & Progressive Unlocking
- Organize each language course into **7 progressive units** from fundamentals to advanced mastery.
- Structure each lesson with enriched theory, context, comparison/pitfalls when applicable, an interactive walkthrough (`ConceptVisualizer`), isolated runnable examples (`RunnableExample`), and **at least 4 progressive hands-on exercises** in `LessonWorkbench` (always interactive; read-only demos stay in `RunnableExample`).
- Enforce **progressive unlocking**: Unit 1 Lesson 1 is freely open (including guest mode execution without persistence); subsequent lessons unlock sequentially once all exercises in the prior lesson pass; each unit ends with a **theoretical + practical unit exam** (`/aprender/[language]/examen/[unitSlug]`, rendered via `UnitExamWorkbench`) that must be passed to unlock the next unit (historical progress from previous versions remains unlocked). Locked lessons and exams render `LockedGate` with clear unlock instructions.

### Auth, Execution & Attempt Validation
- Preserve `/api/auth/*`, `/api/execute`, `web/lib/backend.ts`, `web/lib/session.ts`, `web/proxy.ts`, and guest exploration/execution mode.
- Keep practice attempt validation (`correct`) separate from execution status (`status`) and historical completion, refreshing backend progress only after a verified correct attempt.
- Keep sandboxed reading examples (`ConceptVisualizer` and `RunnableExample` blocks) isolated from lesson completion and XP updates.

### Accessibility & Environment Conventions
- Use semantic `<a href>` links for navigation and `<button>` elements for actions, keeping `role="menu"` off site navigation; maintain `>= 44px` touch targets, `:focus-visible`, `aria-current`, `role="progressbar"`, and `prefers-reduced-motion` (full rules in [`design.md`](design.md)).
- Treat root `.env` as the single editable local env source and regenerate service files via `.\scripts\sync-env.ps1`; keep `JWT_SECRET` and OAuth secrets out of `web/.env.local` client exposure, and preserve Prisma seed idempotency (details in [`PLAN_MEJORAS_WEB.md`](PLAN_MEJORAS_WEB.md)).

## Orchestration & Verification Workflow

### Multi-Agent Execution
1. Split multi-file work into disjoint file scopes per subagent so two agents never edit the same file concurrently.
2. Audit shared contracts between rounds—CSS custom properties (`--ui-*`, `--lang-accent-*`, `--course-accent`), `i18n.ts` keys, component props, route params, and GraphQL fields—before starting dependent work.

### Pre-Completion Verification Gate
Run both TypeScript and production build checks inside `web/` after final edits and verify clean output before declaring completion:

```powershell
.\node_modules\.bin\tsc --noEmit
npm run build
```

(Or `npx tsc --noEmit` followed by `npm run build` in `web/`.) Confirm clean `tsc` and Next.js build results, strict `es`/`en` key parity in `web/lib/i18n.ts`, pure CSS without Tailwind, and zero certificate references across touched files.
