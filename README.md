<div align="center">
  <h1>🌌 CodeNexus</h1>
  <p><strong>A Gamified Learning Platform & Interactive Execution Environment</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white" alt="Flutter" />
    <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS" />
    <img src="https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white" alt="GraphQL" />
    <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
    <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
  </p>
</div>

---

## 📖 Overview

**CodeNexus** is a next-generation platform designed to revolutionize the way users learn programming. By blending a **Matrix/Cyberpunk aesthetic** with advanced gamification mechanics, users embark on missions to master multiple languages including `Python`, `JavaScript`, `TypeScript`, `Java`, `C++`, `Rust`, and `SQL`.

Beyond traditional learning, CodeNexus offers an **AI-powered Mentor** that deeply analyzes AST syntax and runtime errors, and an isolated **interactive 3D execution laboratory** powered by Docker and RabbitMQ.

## 🏗️ Architecture

This repository is structured as a **Monorepo**, housing both the client-side application and the server-side infrastructure.

```mermaid
graph TD;
    Client[📱 Flutter App] -->|GraphQL Queries/Mutations| Backend[⚙️ NestJS Server];
    Client -->|WebSockets| Backend;
    Backend -->|Prisma ORM| DB[(PostgreSQL)];
    Backend -->|Tasks| Queue[🐇 RabbitMQ];
    Queue -->|Executes Code| Sandbox[🐳 Python/JS Sandbox Workers];
```

### 📂 Directory Structure

| Directory | Description |
|-----------|-------------|
| 📱 `app/` | The cross-platform client built with **Flutter** (Dart). Implements a highly customized UI, 3D Canvas integration, and Riverpod for state management. |
| ⚙️ `backend/` | The core API built with **NestJS** (TypeScript). Exposes a Code-First GraphQL schema, integrates with Prisma, and manages RabbitMQ for execution workers. |
| 🐳 `backend/workers/` | Isolated Docker containers that safely execute user-submitted code in sandboxed environments (e.g., Python, Node, GCC). |

## 🚀 Getting Started

### Desktop edition (Rust)

The native desktop client lives in [`desktop/`](./desktop/README.md). Run `cargo run --locked` from that directory to explore the local sample mode, then connect your account to the existing GraphQL backend. This first desktop version includes learning missions, a code editor with remote execution, mentor hints, profile, pets, and the daily store.

### Prerequisites

Ensure you have the following installed on your machine:
*   [Flutter SDK](https://flutter.dev/docs/get-started/install) (`^3.12.0`)
*   [Node.js](https://nodejs.org/) (`v18+`)
*   Kiri desktop for the Compose stack (PostgreSQL, RabbitMQ, MinIO and execution worker)

### Local environment configuration

The repository uses the root `.env` as the local source of truth. It is ignored by Git. If you already have service `.env` files, migrate their values once; the script writes only the variables each tool needs:

```powershell
scripts\sync-env.ps1 -MigrateExisting
```

For a fresh clone with no local environment files, first run `Copy-Item .env.example .env`. Replace the six secret placeholders with different random hexadecimal values of at least 32 characters. In PowerShell, generate each value with:

```powershell
[Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

The six required values are `POSTGRES_PASSWORD`, `RABBITMQ_DEFAULT_PASS`, `MINIO_ROOT_PASSWORD`, `SANDBOX_DB_PASSWORD`, `JWT_SECRET` and `SESSION_SECRET`. Then run `scripts\sync-env.ps1`; it rejects placeholders, weak values and reused secrets without printing them.

If `.env` already exists, run `scripts\sync-env.ps1` after changing it. The script never prints variable values. It generates `backend/.env`, `web/.env.local` and `app/.env`; the legacy `web/.env` is archived as `web/.env.legacy.local` after migration. Never commit `.env` or put server secrets in Flutter configuration.

The environment sync script builds the local `DATABASE_URL` and `RABBITMQ_URL` from the root service credentials. Compose overrides them with internal service hostnames; the web container receives only the filtered `web/.env.local` projection, not the root secrets file.

| Variables | Consumer | Scope |
| --- | --- | --- |
| `POSTGRES_*`, `RABBITMQ_DEFAULT_*`, `MINIO_ROOT_*`, `SANDBOX_DB_PASSWORD`, `CORS_ORIGIN` | Kiri/Compose | Local infrastructure configuration |
| `JWT_SECRET`, `ADMIN_USER_IDS`, `GOOGLE_MOBILE_CLIENT_ID`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | NestJS backend | Server-side; never expose to Flutter or browser code |
| `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_GITHUB_CLIENT_ID` | Next.js/browser | Public values; `NEXT_PUBLIC_*` is bundled for browser use |
| `SESSION_SECRET`, `GOOGLE_CLIENT_SECRET`, OAuth redirect URIs, `BACKEND_*`, `GOOGLE_CLIENT_ID` | Next.js server / OAuth | Server-side values; do not rename these with `NEXT_PUBLIC_` |
| `APP_API_URL`, `APP_WS_URL` | Flutter | Public service URLs; the generated `app/.env` contains only `API_URL` and `WS_URL` |

`GOOGLE_CLIENT_ID` is intentionally shared between the backend and Next.js for the same Google web OAuth application. `GITHUB_CLIENT_SECRET`, `JWT_SECRET`, and `SESSION_SECRET` remain in their respective server projections only.

### 1️⃣ Backend Setup (NestJS)

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Start the complete web stack from Kiri:

1. Open **Compose** in Kiri and choose the repository's `docker-compose.yml`.
2. Confirm the root `.env` has six unique secrets and run `scripts\sync-env.ps1` to update `backend/.env` and `web/.env.local`.
3. Select **Aplicar**. Compose checks the secret configuration, builds the backend, web and worker, starts the databases and RabbitMQ, applies Prisma migrations, and then starts the API and web app.
4. Wait for both `web` replicas to become healthy and `nginx` to start, then open http://localhost. GraphQL is at http://localhost:3000/graphql for local development.

Run the current Compose file from Kiri with `kiri compose -f docker-compose.yml up -d --build`. Nginx binds to local port 80 and balances requests across two Next.js replicas on the private Compose network. Next.js still listens on port 3001 inside each container. The API remains available on port 3000 for existing clients. Nginx also forwards `/graphql` and `/socket.io/` to the backend.

Set `NEXT_PUBLIC_APP_URL` and OAuth callback URLs to the public origin that users open. In local Compose this is `http://localhost`. For deployment, serve the public origin over HTTPS and use that same origin in those variables. The two web replicas share the same environment and session secret. To inspect startup, run `kiri compose -f docker-compose.yml ps -a` and `kiri compose -f docker-compose.yml logs nginx web`.

If a stateful service already has a Kiri volume created with older credentials, changing `.env` alone does not rotate credentials stored by that service. Rotate PostgreSQL with `ALTER ROLE nexus WITH PASSWORD 'NEW_POSTGRES_PASSWORD';`, RabbitMQ with `rabbitmqctl change_password nexus NEW_RABBITMQ_PASSWORD`, and the sandbox database with `ALTER ROLE sandbox WITH PASSWORD 'NEW_SANDBOX_DB_PASSWORD';` before changing those values in `.env`. Preserve the database volumes; use the service's own administrative flow for MinIO credentials.

On a brand-new database, seed the learning content once from `backend` after Compose is up:
```bash
npx prisma db seed
```

Compose runs migrations automatically. The seed reconciles curriculum rows by language and lesson title; run it only when preparing a new database or intentionally publishing curriculum changes, so normal restarts do not rewrite course content.

To publish updated lessons to an existing local Kiri stack, run these commands from the repository root. The seed updates lesson content in place and keeps the IDs used by progress records.

```powershell
kiri compose -f docker-compose.yml up -d --build
kiri compose -f docker-compose.yml exec backend npx prisma db seed
```

#### Local validation status

The current working tree was validated on November 28, 2026: `web` production build, backend Prisma generation and Nest build, Python worker syntax compilation, SQL seed TypeScript compilation, Compose configuration parsing, and all four backend Jest suites passed. The browser loaded the Spanish home and listed all eight languages. End-to-end lesson execution, mobile layout, theme/locale switching, OAuth, and persistence still need a running stack and configured provider credentials. The local environment check currently rejects the existing `POSTGRES_PASSWORD`; rotate existing volume credentials before replacing secrets and applying the current Compose file in Kiri.

For backend development outside Compose, start the local NestJS server after the supporting services are healthy:
```bash
npm run start:dev
```
*The GraphQL Playground is enabled only outside production at http://localhost:3000/graphql.*

### 2️⃣ Frontend Setup (Flutter)

Navigate to the app directory:

```bash
cd app
flutter pub get
```

Configure your environment variables by copying the example file:
```bash
cp app/.env.example app/.env
```

Then edit `app/.env` with the correct values for your environment:
```env
# ✅ Android Emulator (default)
API_URL=http://10.0.2.2:3000/graphql
WS_URL=http://10.0.2.2:3000

# ✅ iOS Simulator
# API_URL=http://127.0.0.1:3000/graphql
# WS_URL=http://127.0.0.1:3000

# ✅ Physical Device on same WiFi network
# API_URL=http://192.168.1.X:3000/graphql
# WS_URL=http://192.168.1.X:3000
```

> **Note:** The `.env` file is gitignored for security. Never commit your actual secrets. Use `.env.example` as a reference.

Run the application:
```bash
flutter run
```

### Web edition (Next.js)

The web platform is a separate **Next.js 16 + TypeScript** app in `web/`, designed for desktop and mobile browsers (Node.js 20.9 or newer). It uses the existing NestJS GraphQL API and PostgreSQL data for the Python, JavaScript, TypeScript, Java, C, C++, Rust, and SQL courses. It includes topic paths, guided lessons, an executable practice editor, Google and GitHub sign-in, and saved progress. There is no certificate flow.

To run it locally:

1. Create a GitHub OAuth App with callback URL `http://localhost/api/auth/github/callback` and a Google OAuth Web application with redirect URI `http://localhost/api/auth/google/callback`.
2. Put provider credentials in the root `.env`: GitHub client ID/secret and redirect URI; Google web client ID/secret and redirect URI. `GOOGLE_CLIENT_ID` must match the configured web client ID. Set `NEXT_PUBLIC_GITHUB_CLIENT_ID` to the GitHub client ID and make `SESSION_SECRET` a random value of at least 32 characters.
3. Run `scripts\sync-env.ps1` to project the relevant variables into `backend/.env` and `web/.env.local`. Provider secrets stay on server processes and are not copied to Flutter.
4. For containerized web, use the `web` service started by Kiri. For local Next.js development on port 3001, leave the databases and backend running and set `$env:APP_URL = "http://localhost:3001"` in the PowerShell session before running `npm run dev` from `web`. Use the Compose URL on port 80 to sign in with the OAuth callbacks configured above.

For deployment, set the matching GitHub and Google redirect URIs, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_GITHUB_CLIENT_ID`, `GITHUB_OAUTH_REDIRECT_URI`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_OAUTH_REDIRECT_URI`, `SESSION_SECRET`, `BACKEND_GRAPHQL_URL`, and `BACKEND_SOCKET_URL`. Deploy Next.js with its Node.js server runtime enabled because OAuth and code execution use Route Handlers.

## ✨ Key Features

*   **🌐 Multi-Language Support**: Learn and execute Python, JS, TS, Java, C++, Rust, and SQL directly in the app.
*   **🤖 AI Mentor Nexus**: Advanced heuristic and LLM-based analysis of code submissions. It doesn't just match strings; it understands tokens and syntax to guide the user without revealing the answer.
*   **🎮 RPG Gamification**: Earn XP, level up, collect Crystals, maintain Streaks, unlock Titles, and nurture virtual "CodePets".
*   **🧪 3D Sandbox Lab**: An immersive physical laboratory where users interact with 3D nodes representing code modules, capable of persistent positioning and real-time execution feedback.
*   **🛡️ Secure Execution**: All user code is executed in ephemeral, isolated Docker containers orchestrated via RabbitMQ to prevent system compromise.

## 📚 Documentation

*   [GraphQL API Documentation](./GRAPHQL_API.md) - Detailed guide to available Queries and Mutations.
*   [Learning Fundamentals](./fundamentos.md) - The theoretical structure of the CodeNexus curriculum.

## 🛡️ License & Copyright

CodeNexus is a proprietary platform. All rights reserved.
