# 🔌 CodeNexus GraphQL API Reference

Welcome to the CodeNexus API Documentation. Our API is built with **NestJS**, following a **Code-First GraphQL** approach. 

> **Endpoint:** `http://localhost:3000/graphql`  
> **Playground:** Available in development mode at the same URL.

---

## 📑 Table of Contents

1. [Authentication & Authorization](#-authentication--authorization)
2. [User Management (Queries & Mutations)](#-user-management)
3. [Gamification & Economy](#-gamification--economy)
4. [Learning & Code Execution](#-learning--code-execution)
5. [Social Features](#-social-features)
6. [Types Overview](#-types-overview)

---

## 🔐 Authentication & Authorization

All protected routes require a JWT token passed in the HTTP Headers:
`Authorization: Bearer <your_jwt_token>`

### Mutations

#### `login`
Authenticates a user and returns a JWT token.
```graphql
mutation {
  login(input: { email: "user@example.com", password: "securepassword" }) {
    accessToken
    user {
      id
      username
      plan
    }
  }
}
```

#### `loginWithGoogle`
Authenticates or registers a user using a Google OAuth ID Token.
*   **Input**: `LoginWithGoogleInput { idToken: String! }`
*   **Returns**: `AuthResponse!`

Google and GitHub OAuth responses also expose `signInProfile { displayName, avatarUrl }` from the active provider. Web sessions use these fields for display and continue to identify the account by `user.id`.

---

## 👤 User Management

### Queries

#### `users`
Retrieves a list of all registered users.
*   **Returns**: `[User!]!`

### Mutations

#### `createUser`
Registers a new user on the platform.
*   **Input**: `CreateUserInput { username, email, password }`
*   **Returns**: `User!`

#### `updateUser`
Updates an existing user's profile information. `displayName` is a nullable preference for the visible name; passing `null` clears it and restores the active OAuth provider name in the web profile.
*   **Input**: `UpdateUserInput { id, username?, displayName?, avatarUrl? }`
*   **Returns**: `User!`

#### `upgradeToPremium`
Simulates a checkout flow and upgrades a user's plan to `PREMIUM`, unlocking advanced languages and features.
*   **Parameters**: `userId: String!`
*   **Returns**: `User!`

---

## 🎮 Gamification & Economy

CodeNexus heavily relies on RPG elements. These endpoints manage the user's progression.

### Queries

#### `gamificationProfile(userId: String!)`
Fetches a user's complete gamification state, including XP, Crystals, Streaks, Inventory, and Pets.
*   **Returns**: `GamificationProfile!`

#### `getLeaderboard(language: String, userId: String!)`
Fetches the global or language-specific leaderboard.
*   **Returns**: `[JSON!]!`

### Mutations

#### `addXp(userId: String!, xp: Int!)`
Grants XP to a user. Internally handles leveling up and stat recalculation.
*   **Returns**: `GamificationProfile!`

#### `addCrystals(amount: Int!, userId: String!)` / `addCrystalsToUsername`
Mints new Crystals (in-game currency) for a user.
*   **Returns**: `GamificationProfile!`

#### `spendCrystals(amount: Int!, itemName: String!, userId: String!)`
Deducts crystals in exchange for store items.
*   **Returns**: `GamificationProfile!`

#### `useItem(itemName: String!, userId: String!)`
Consumes an item from the inventory (e.g., "XP Boost", "Streak Freeze").
*   **Returns**: `GamificationProfile!`

---

## 🧠 Learning & Code Execution

Endpoints responsible for delivering content and validating user code.

### Queries

#### `concepts`
Retrieves active units and their lessons and exams. Pass an optional `languageSlug: String` to retrieve a single course, and `locale: String` (`es` by default, or `en`) to select curriculum copy. English overlays localize display text while preserving lesson/exercise IDs, executable code, expected outputs, grading keys and progress. An exam includes public theory questions and practical prompts. HTML/CSS examples, exercises and exam tasks may include the public `previewHtml` fixture used by the isolated browser preview. CTF lessons and practical tasks may expose synthetic `labFiles { path content }`; expected flags, probe requests, hidden harnesses and reference solutions are never returned.
*   **Returns**: `[Concept!]!`

#### `learningProgress`
Returns completed lesson IDs, passed exercises by lesson, and theory and practical progress by exam for the authenticated account.
*   **Input**: `userId: String!`
*   **Returns**: `LearningProgress!`

#### `getMentorHint` & `getProMentorAnalysis`
Invokes the **AI Mentor Nexus**. `getProMentorAnalysis` provides an in-depth AST and Token-based breakdown of syntax errors without revealing the direct answer.
*   **Parameters**: `code: String!`, `errorMessage: String!`, `task: String!`, `userId: String!`
*   **Returns**: `String!` (Markdown formatted explanation).

### Mutations

#### `submitUnitExamTheory`
Grades the selected answers for an unlocked unit exam. Passing both theory and all practical tasks awards XP and unlocks the next unit.
*   **Input**: `SubmitUnitExamTheoryInput { examId, answers: [{ questionId, selectedIndex }], locale? }` (`locale` defaults to `es`; `en` localizes post-submit explanations).
*   **Returns**: `UnitExamTheoryResult!`

#### `submitCode`
The core execution interaction. Sends source code (or multi-file sandbox projects) to the execution service. HTML and CSS are parsed and graded synchronously with deterministic DOM/CSS rules; they do not enter the language worker queue.
```graphql
mutation {
  submitCode(input: {
    code: "print('Hello Matrix')"
    language: "python"
    lessonId: "uuid-lesson-123"
    # Optional fields for lessons/exams/sandbox:
    # exerciseId: "ex-1"
    # examId: "exam-1"
    # taskId: "task-1"
    # timeZone: "America/Santiago"
    # files: [{ path: "main.py", content: "import helper\nprint(helper.greet())" }, { path: "helper.py", content: "def greet(): return 'hi'" }]
    # entryFile: "main.py"
    # sqlScope: "sandbox"
    # sandboxSessionId: "guest-session-uuid"
    # previewHtml: "<main><h1>Reference fixture</h1></main>" (CSS sandbox only)
    # flagSubmission: "FLAG{...}" (CTF graded submissions only)
    # httpProbe: { method: GET, path: "/health", headers: [{ name: "accept", value: "application/json" }] }
  }) {
    status
    stdout
    stderr
    executionTimeMs
    correct
    flagValidated
    feedback
    artifacts {
      filename
      mimeType
      dataBase64
    }
  }
}
```
*   **Optional Sandbox / Practice Input Fields (`SubmitCodeInput`)**:
    *   `files`: `[SandboxFileInput!]` (`{ path: String!, content: String! }`) for multi-file sandbox runs.
    *   `entryFile`: `String` identifying the entry file inside `files`.
    *   `sqlScope`: `String` (pass `"sandbox"` when running SQL in the isolated editable sandbox schema; omit for read-only Pagila or lesson runs).
    *   `sandboxSessionId`: `String` identifying a guest sandbox session when isolating SQL without an authenticated user.
    *   `timeZone`: `String` (IANA timezone, e.g. `"America/Santiago"`) used for daily streak calculation on verified practice/exam runs.
    *   `previewHtml`: `String` (optional read-only HTML fixture for CSS evaluation in the free sandbox; graded tasks use their server-stored fixture).
    *   `flagSubmission`: `String` (CTF flag candidate; checked server-side without revealing the expected flag).
    *   `httpProbe`: `HttpProbeInput` with a fixed method, relative path, allowlisted headers and bounded body. It cannot specify a host, URL, port, or external target; the worker sends it only to the exercise server on its own loopback interface.
        *   Shape: `{ method: GET | POST | PUT | PATCH | DELETE, path: String!, headers?: [{ name: String!, value: String! }], body?: String }`.
*   **Note**: Multi-file `files` and `sqlScope: "sandbox"` are rejected on graded `lessonId`/`examId` submissions.
*   **HTML/CSS validation**: `html` rejects executable scripts (except JSON-LD), inline event handlers and `javascript:` URLs. `css` rejects unsafe constructs and syntax errors. Graded tasks use server-side DOM/CSS checks; free runs return `correct: null` and do not affect learning progress or XP.
*   **Express and Node.js**: `express-node` uses the JavaScript grammar and a preinstalled Express runtime. Exercise servers bind to `127.0.0.1` on an ephemeral port and are stopped after each bounded probe.
*   **CTF labs**: `ciberseguridad-ctf` uses synthetic offline fixtures and a Python sandbox. Its toolkit performs local decoding/hashing/log filtering, runs SQLite in a fresh `:memory:` database, and sends HTTP probes through the worker. No browser request targets loopback, and hidden grading data is not part of GraphQL content.
*   **Go and Python Científico**: `go` uses the pinned Go toolchain with module downloads disabled. `python-cientifico` runs NumPy, Pandas, SciPy and Matplotlib with bounded resources.
*   **Execution artifacts**: `ExecutionResult.artifacts` contains at most four validated PNGs (`filename`, `mimeType: "image/png"`, `dataBase64`), each at most 512 KiB; SVG is rejected.
*   **Returns**: `ExecutionResult!`

#### `resetSandboxSql`
Resets (drops and recreates) the isolated editable SQL sandbox schema for the authenticated user. Protected by `JwtAuthGuard`. (Guest sandbox sessions dispatch `resetSandboxSql` via the execution WebSocket gateway with `{ sandboxSessionId }`.)
```graphql
mutation {
  resetSandboxSql {
    status
    stdout
    stderr
    feedback
  }
}
```
*   **Returns**: `ExecutionResult!`

---

## 🌐 Social Features

### Queries

*   `getFriends(userId: String!)`: Returns a user's friends list.
*   `getFriendActivityFeed(userId: String!)`: Returns recent achievements and level-ups from friends.

### Mutations

*   `sendFriendRequest(targetUsername: String!, userId: String!)`: Dispatches a friend request.
*   `acceptFriendRequest(friendId: String!, userId: String!)`: Accepts a pending request.

---

## 📦 Types Overview

*   **`User`**: Base identity (ID, Email, Username, Plan Type).
*   **`GamificationProfile`**: RPG Stats (XP, Level, Crystals, Streaks).
*   **`Concept` / `Lesson`**: Educational entities containing theory, instructions, and expected outputs.
*   **`ExecutionResult`**: The output from the Docker sandboxes, with an optional list of bounded PNG artifacts.
*   **`CodePet`**: Virtual companions that evolve as the user learns specific languages.
