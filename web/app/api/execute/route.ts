import { io } from "socket.io-client";
import { NextRequest, NextResponse } from "next/server";
import { getCurriculum, validateWebSession } from "@/lib/backend";
import { languages, sandboxLanguages } from "@/lib/catalog";
import { readSession, SESSION_COOKIE } from "@/lib/session";
import { appUrl } from "@/lib/app-url";
import { getLessonExamples } from "@/lib/lesson-examples";
import { attachSandboxCookie, resolveGuestSandboxId } from "@/lib/sandbox-session";
import {
  SANDBOX_MAX_FILE_CHARS,
  type SandboxFile,
  type SandboxSqlMode,
  validateSandboxFiles,
  validateSandboxPath,
} from "@/lib/sandbox-templates";

export const runtime = "nodejs";
export const maxDuration = 110;

type ExecutionArtifactPayload = {
  filename: string;
  mimeType: "image/png";
  dataBase64: string;
};

const MAX_ARTIFACTS = 4;
const MAX_ARTIFACT_BYTES = 512 * 1024;
const MAX_ARTIFACT_BASE64_LENGTH = Math.ceil(MAX_ARTIFACT_BYTES / 3) * 4;
const MAX_EXECUTION_REQUEST_BYTES = 192 * 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const BASE64_PATTERN = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

class ExecutionRequestTooLargeError extends Error {}

async function readBoundedExecutionJson(request: NextRequest): Promise<unknown> {
  const contentLength = request.headers.get("content-length");
  if (contentLength !== null) {
    if (!/^\d+$/.test(contentLength)) throw new SyntaxError("Invalid Content-Length");
    if (Number(contentLength) > MAX_EXECUTION_REQUEST_BYTES) throw new ExecutionRequestTooLargeError();
  }

  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError("Missing request body");

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_EXECUTION_REQUEST_BYTES) {
        await reader.cancel().catch(() => undefined);
        throw new ExecutionRequestTooLargeError();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}

function sanitizeExecutionArtifacts(value: unknown): ExecutionArtifactPayload[] {
  if (!Array.isArray(value)) return [];
  const safeArtifacts: ExecutionArtifactPayload[] = [];
  for (const item of value) {
    if (safeArtifacts.length >= MAX_ARTIFACTS) break;
    if (!item || typeof item !== "object") continue;
    const artifact = item as Partial<ExecutionArtifactPayload>;
    if (artifact.mimeType !== "image/png") continue;
    if (typeof artifact.filename !== "string" || artifact.filename.length > 160) continue;
    if (!/^[A-Za-z0-9][A-Za-z0-9._/-]*\.png$/i.test(artifact.filename)) continue;
    if (artifact.filename.split("/").some((segment) => !segment || segment === "." || segment === ".." || segment.startsWith("."))) continue;
    if (
      typeof artifact.dataBase64 !== "string" ||
      artifact.dataBase64.length > MAX_ARTIFACT_BASE64_LENGTH ||
      !artifact.dataBase64.startsWith("iVBORw0KGgo") ||
      !BASE64_PATTERN.test(artifact.dataBase64)
    ) continue;
    const data = Buffer.from(artifact.dataBase64, "base64");
    if (
      data.length === 0 ||
      data.length > MAX_ARTIFACT_BYTES ||
      data.toString("base64") !== artifact.dataBase64 ||
      !data.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)
    ) continue;
    safeArtifacts.push({
      filename: artifact.filename,
      mimeType: "image/png",
      dataBase64: artifact.dataBase64,
    });
  }
  return safeArtifacts;
}

type ExecutionResultPayload = {
  status?: string;
  stdout?: string;
  stderr?: string;
  executionTimeMs?: number;
  correct?: boolean | null;
  flagValidated?: boolean;
  feedback?: string;
  exerciseId?: string;
  passedExercises?: string[];
  totalExercises?: number;
  lessonCompleted?: boolean;
  examPassed?: boolean;
  passedPracticals?: string[];
  totalPracticals?: number;
  artifacts?: unknown;
};

type ExecuteEmitPayload = {
  code: string;
  language: string;
  lessonId?: string;
  exerciseId?: string;
  examId?: string;
  taskId?: string;
  timeZone?: string;
  files?: SandboxFile[];
  entryFile?: string;
  sqlScope?: SandboxSqlMode;
  sandboxSessionId?: string;
  previewHtml?: string;
  flagSubmission?: string;
  httpProbe?: HttpProbeInput;
};

type HttpProbeInput = {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  headers?: { name: string; value: string }[];
  body?: string;
};

const HTTP_PROBE_METHODS = new Set(["GET", "POST", "PUT", "PATCH", "DELETE"]);
const HTTP_PROBE_HEADERS = new Set(["accept", "content-type", "authorization", "cookie"]);

function validateHttpProbe(value: unknown): HttpProbeInput | null {
  if (!value || typeof value !== "object") return null;
  const probe = value as Record<string, unknown>;
  if (
    typeof probe.method !== "string" || !HTTP_PROBE_METHODS.has(probe.method) ||
    typeof probe.path !== "string" || probe.path.length > 512 ||
    !/^\/(?!\/)[^\\\u0000-\u001f#]*$/.test(probe.path) ||
    probe.path.split("/").some((segment) => segment === "..") ||
    (probe.body !== undefined && (typeof probe.body !== "string" || probe.body.length > 4096 || probe.body.includes("\0")))
  ) return null;

  const headers: { name: string; value: string }[] = [];
  if (probe.headers !== undefined) {
    if (!Array.isArray(probe.headers) || probe.headers.length > 8) return null;
    for (const rawHeader of probe.headers) {
      if (!rawHeader || typeof rawHeader !== "object") return null;
      const header = rawHeader as Record<string, unknown>;
      if (
        typeof header.name !== "string" || !HTTP_PROBE_HEADERS.has(header.name.toLowerCase()) ||
        typeof header.value !== "string" || header.value.length > 512 || /[\r\n\0]/.test(header.value)
      ) return null;
      headers.push({ name: header.name.toLowerCase(), value: header.value });
    }
  }

  const safe: HttpProbeInput = {
    method: probe.method as HttpProbeInput["method"],
    path: probe.path,
    ...(headers.length ? { headers } : {}),
    ...(typeof probe.body === "string" && probe.body.length ? { body: probe.body } : {}),
  };
  if (Buffer.byteLength(JSON.stringify(safe), "utf8") > 6144) return null;
  return safe;
}

export async function POST(request: NextRequest) {
  const session = await readSession();
  if ((session.token && !session.userId) || (!session.token && session.userId)) {
    return NextResponse.json(
      { message: "La sesión no es válida. Inicia sesión otra vez.", code: "SESSION_EXPIRED" },
      { status: 401 },
    );
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== appUrl(request.nextUrl.origin).origin) {
    return NextResponse.json({ message: "Origen no permitido." }, { status: 403 });
  }

  let body: {
    mode?: unknown;
    code?: unknown;
    language?: unknown;
    lessonId?: unknown;
    exampleId?: unknown;
    exerciseId?: unknown;
    examId?: unknown;
    taskId?: unknown;
    timeZone?: unknown;
    files?: unknown;
    entryFile?: unknown;
    sqlScope?: unknown;
    previewHtml?: unknown;
    flagSubmission?: unknown;
    httpProbe?: unknown;
  };
  try {
    body = await readBoundedExecutionJson(request) as typeof body;
  } catch (error) {
    if (error instanceof ExecutionRequestTooLargeError) {
      return NextResponse.json({ message: "La solicitud supera el límite de 192 KiB." }, { status: 413 });
    }
    return NextResponse.json({ message: "La solicitud no contiene JSON válido." }, { status: 400 });
  }

  if (!body || typeof body.language !== "string") {
    return NextResponse.json({ message: "Revisa el código y vuelve a intentarlo." }, { status: 400 });
  }
  if (!languages.some((language) => language.slug === body.language)) {
    return NextResponse.json({ message: "Ese lenguaje no está disponible." }, { status: 400 });
  }

  if (body.mode !== undefined && body.mode !== "sandbox") {
    return NextResponse.json({ message: "Modo de ejecución no válido." }, { status: 400 });
  }

  const isExample = body.exampleId !== undefined;
  const isExamPractical = body.examId !== undefined || body.taskId !== undefined;
  const isSandbox = body.mode === "sandbox" || body.lessonId === "sandbox";
  if (isSandbox && !sandboxLanguages.some((language) => language.slug === body.language)) {
    return NextResponse.json(
      { message: "El laboratorio CTF está disponible desde sus lecciones, no desde el Sandbox libre." },
      { status: 400 },
    );
  }
  const hasFlagSubmission = body.flagSubmission !== undefined;
  const hasHttpProbe = body.httpProbe !== undefined;
  const flagSubmission = hasFlagSubmission && typeof body.flagSubmission === "string" &&
    /^FLAG\{[A-Za-z0-9_-]{1,64}\}$/.test(body.flagSubmission) ? body.flagSubmission : undefined;
  const httpProbe = hasHttpProbe ? validateHttpProbe(body.httpProbe) : undefined;

  if (
    (hasFlagSubmission && !flagSubmission) ||
    (hasHttpProbe && !httpProbe) ||
    ((hasFlagSubmission || hasHttpProbe) && (isExample || isSandbox))
  ) {
    return NextResponse.json({ message: "La herramienta del laboratorio contiene datos no vÃ¡lidos." }, { status: 400 });
  }

  if ((isExample && isExamPractical) || (isSandbox && (isExample || isExamPractical))) {
    return NextResponse.json({ message: "La solicitud combina parámetros incompatibles." }, { status: 400 });
  }

  let validatedFiles: SandboxFile[] | undefined;
  let validatedEntryFile: string | undefined;
  let validatedCode: string | undefined;
  let sqlScope: SandboxSqlMode | undefined;
  let previewHtml: string | undefined;

  if (isExample) {
    if (
      typeof body.exampleId !== "string" ||
      body.exampleId.length === 0 ||
      typeof body.lessonId !== "string" ||
      body.lessonId.length === 0
    ) {
      return NextResponse.json({ message: "Revisa el ejemplo solicitado y vuelve a intentarlo." }, { status: 400 });
    }
  } else if (isExamPractical) {
    if (
      typeof body.examId !== "string" ||
      body.examId.length === 0 ||
      typeof body.taskId !== "string" ||
      body.taskId.length === 0 ||
      typeof body.code !== "string" ||
      body.code.length > 20_000
    ) {
      return NextResponse.json({ message: "Revisa el código y vuelve a intentarlo." }, { status: 400 });
    }
  } else if (isSandbox) {
    if (body.previewHtml !== undefined) {
      if (typeof body.previewHtml !== "string" || body.previewHtml.length > SANDBOX_MAX_FILE_CHARS || body.previewHtml.includes("\0")) {
        return NextResponse.json({ message: "El HTML de referencia supera el límite permitido." }, { status: 400 });
      }
      previewHtml = body.previewHtml;
    }
    if (body.sqlScope !== undefined) {
      if (body.language !== "sql" || (body.sqlScope !== "pagila" && body.sqlScope !== "sandbox")) {
        return NextResponse.json({ message: "El modo SQL indicado no es válido." }, { status: 400 });
      }
      sqlScope = body.sqlScope;
    } else if (body.language === "sql") {
      sqlScope = "pagila";
    }

    if (body.files !== undefined) {
      const filesValidation = validateSandboxFiles(body.files, body.entryFile, body.language);
      if (!filesValidation.valid) {
        return NextResponse.json(
          { message: filesValidation.message, code: filesValidation.code },
          { status: 400 },
        );
      }
      validatedFiles = filesValidation.files;
      validatedEntryFile = filesValidation.entryFile;

      if (body.code !== undefined) {
        if (
          typeof body.code !== "string" ||
          body.code.length > SANDBOX_MAX_FILE_CHARS ||
          body.code.includes("\0")
        ) {
          return NextResponse.json({ message: "Revisa el código y vuelve a intentarlo." }, { status: 400 });
        }
        validatedCode = body.code;
      } else {
        validatedCode =
          validatedFiles.find((file) => file.path === validatedEntryFile)?.content ?? "";
      }
    } else {
      if (
        typeof body.code !== "string" ||
        body.code.length > SANDBOX_MAX_FILE_CHARS ||
        body.code.includes("\0")
      ) {
        return NextResponse.json({ message: "Revisa el código y vuelve a intentarlo." }, { status: 400 });
      }
      validatedCode = body.code;
      if (body.entryFile !== undefined) {
        if (typeof body.entryFile !== "string" || !validateSandboxPath(body.entryFile).valid) {
          return NextResponse.json({ message: "La ruta del archivo de entrada no es válida." }, { status: 400 });
        }
        validatedEntryFile = body.entryFile;
      }
    }
  } else if (
    typeof body.lessonId !== "string" ||
    body.lessonId.length === 0 ||
    (body.exerciseId !== undefined && (typeof body.exerciseId !== "string" || body.exerciseId.length === 0)) ||
    typeof body.code !== "string" ||
    body.code.length > 20_000
  ) {
    return NextResponse.json({ message: "Revisa el código y vuelve a intentarlo." }, { status: 400 });
  }

  try {
    if (isExamPractical) {
      if (!session.userId || !session.token) {
        return NextResponse.json(
          { message: "Inicia sesión para presentar retos prácticos de examen.", code: "SESSION_REQUIRED" },
          { status: 401 },
        );
      }
      if (!(await validateWebSession(session.userId, session.token))) {
        const response = NextResponse.json(
          { message: "Tu sesión venció. Inicia sesión otra vez.", code: "SESSION_EXPIRED" },
          { status: 401 },
        );
        response.cookies.delete(SESSION_COOKIE);
        return response;
      }
    } else if (!isExample && session.userId && session.token && !(await validateWebSession(session.userId, session.token))) {
      const response = NextResponse.json(
        { message: "Tu sesión venció. Inicia sesión otra vez.", code: "SESSION_EXPIRED" },
        { status: 401 },
      );
      response.cookies.delete(SESSION_COOKIE);
      return response;
    }

    let emitPayload: ExecuteEmitPayload;
    let sandboxSetCookieValue: string | undefined;

    if (isSandbox) {
      let sandboxSessionId: string | undefined;
      if (body.language === "sql" && sqlScope === "sandbox" && !session.userId) {
        const guestSandbox = resolveGuestSandboxId(request);
        sandboxSessionId = guestSandbox.guestId;
        sandboxSetCookieValue = guestSandbox.setCookieValue;
      }

      emitPayload = {
        code: validatedCode ?? "",
        language: body.language,
        lessonId: "sandbox",
        ...(validatedFiles ? { files: validatedFiles } : {}),
        ...(validatedEntryFile ? { entryFile: validatedEntryFile } : {}),
        ...(sqlScope ? { sqlScope } : {}),
        ...(sandboxSessionId ? { sandboxSessionId } : {}),
        ...(previewHtml ? { previewHtml } : {}),
      };
    } else {
      const concepts = await getCurriculum(body.language, "es");

      if (isExamPractical) {
        const examId = body.examId as string;
        const taskId = body.taskId as string;
        const unit = concepts.find(
          (concept) =>
            concept.exam?.id === examId &&
            concept.lessons.some((item) => item.language?.slug === body.language),
        );
        const exam = unit?.exam;
        const task = exam?.practicalTasks.find((candidate) => candidate.id === taskId);
        if (!exam || !task) {
          return NextResponse.json({ message: "No encontramos ese reto de examen." }, { status: 404 });
        }
        emitPayload = {
          code: body.code as string,
          language: body.language,
          examId: exam.id,
          taskId: task.id,
          ...(typeof body.timeZone === "string" ? { timeZone: body.timeZone } : {}),
          ...(flagSubmission ? { flagSubmission } : {}),
          ...(httpProbe ? { httpProbe } : {}),
        };
      } else {
        const matchesLesson = (item: { id: string; language?: { slug: string } | null }) =>
          item.id === body.lessonId && item.language?.slug === body.language;
        const unit = concepts.find((concept) => concept.lessons.some(matchesLesson));
        const lesson = unit?.lessons.find(matchesLesson);
        if (!lesson || !unit) {
          return NextResponse.json({ message: "No encontramos esa lección." }, { status: 404 });
        }

        if (isExample) {
          const example = getLessonExamples(body.language, lesson, unit.lessons, "es").find(
            (candidate) => candidate.id === body.exampleId,
          );
          if (!example) {
            return NextResponse.json({ message: "No encontramos ese ejemplo." }, { status: 404 });
          }
          emitPayload = {
            code: example.code,
            language: body.language,
            lessonId: "sandbox",
            ...(example.previewHtml ? { previewHtml: example.previewHtml } : {}),
          };
        } else {
          emitPayload = {
            code: body.code as string,
            language: body.language,
            lessonId: lesson.id,
            ...(typeof body.exerciseId === "string" ? { exerciseId: body.exerciseId } : {}),
            ...(typeof body.timeZone === "string" ? { timeZone: body.timeZone } : {}),
            ...(flagSubmission ? { flagSubmission } : {}),
            ...(httpProbe ? { httpProbe } : {}),
          };
        }
      }
    }

    const socketUrl = process.env.BACKEND_SOCKET_URL ?? "http://localhost:3000";
    const socket = io(socketUrl, {
      transports: ["websocket"],
      timeout: 10_000,
      reconnection: false,
      auth: !isExample && session.token ? { token: session.token } : {},
    });

    return await new Promise<NextResponse>((resolve) => {
      let settled = false;
      const finish = (response: NextResponse) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        socket.disconnect();
        attachSandboxCookie(response, sandboxSetCookieValue, request.nextUrl.origin);
        resolve(response);
      };
      const timeout = setTimeout(
        () => finish(NextResponse.json({ message: "La ejecución está tardando demasiado. Prueba de nuevo." }, { status: 504 })),
        105_000,
      );

      socket.once("connect", () => socket.emit("executeCode", emitPayload));
      socket.once("executionResult", (result: ExecutionResultPayload) => {
        finish(NextResponse.json({
          ...result,
          ...(result.artifacts === undefined ? {} : { artifacts: sanitizeExecutionArtifacts(result.artifacts) }),
        }));
      });
      socket.once("executionError", (error: { message?: string }) =>
        finish(NextResponse.json({ message: error.message ?? "No pudimos ejecutar el código." }, { status: 502 })),
      );
      socket.once("connect_error", () =>
        finish(NextResponse.json({ message: "No pudimos conectar con el entorno de práctica." }, { status: 502 })),
      );
    });
  } catch {
    return NextResponse.json(
      { message: "No pudimos guardar el avance. Comprueba la conexión y vuelve a intentarlo." },
      { status: 502 },
    );
  }
}
