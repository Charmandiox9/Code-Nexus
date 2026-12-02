import { io } from "socket.io-client";
import { NextRequest, NextResponse } from "next/server";
import { getCurriculum, validateWebSession } from "@/lib/backend";
import { languages } from "@/lib/catalog";
import { readSession, SESSION_COOKIE } from "@/lib/session";
import { appUrl } from "@/lib/app-url";
import { getLessonExamples } from "@/lib/lesson-examples";

export const runtime = "nodejs";
export const maxDuration = 110;

type ExecutionResultPayload = {
  status?: string;
  stdout?: string;
  stderr?: string;
  executionTimeMs?: number;
  correct?: boolean | null;
  feedback?: string;
  exerciseId?: string;
  passedExercises?: string[];
  totalExercises?: number;
  lessonCompleted?: boolean;
  examPassed?: boolean;
  passedPracticals?: string[];
  totalPracticals?: number;
};

type ExecuteEmitPayload = {
  code: string;
  language: string;
  lessonId?: string;
  exerciseId?: string;
  examId?: string;
  taskId?: string;
  timeZone?: string;
};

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
    code?: unknown;
    language?: unknown;
    lessonId?: unknown;
    exampleId?: unknown;
    exerciseId?: unknown;
    examId?: unknown;
    taskId?: unknown;
    timeZone?: unknown;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "La solicitud no contiene JSON válido." }, { status: 400 });
  }

  if (!body || typeof body.language !== "string") {
    return NextResponse.json({ message: "Revisa el código y vuelve a intentarlo." }, { status: 400 });
  }
  if (!languages.some((language) => language.slug === body.language)) {
    return NextResponse.json({ message: "Ese lenguaje no está disponible." }, { status: 400 });
  }

  const isExample = body.exampleId !== undefined;
  const isExamPractical = body.examId !== undefined || body.taskId !== undefined;

  if (isExample && isExamPractical) {
    return NextResponse.json({ message: "La solicitud combina parámetros incompatibles." }, { status: 400 });
  }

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

    const concepts = await getCurriculum(body.language);
    let emitPayload: ExecuteEmitPayload;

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
        };
      } else {
        emitPayload = {
          code: body.code as string,
          language: body.language,
          lessonId: lesson.id,
          ...(typeof body.exerciseId === "string" ? { exerciseId: body.exerciseId } : {}),
          ...(typeof body.timeZone === "string" ? { timeZone: body.timeZone } : {}),
        };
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
        resolve(response);
      };
      const timeout = setTimeout(
        () => finish(NextResponse.json({ message: "La ejecución está tardando demasiado. Prueba de nuevo." }, { status: 504 })),
        105_000,
      );

      socket.once("connect", () => socket.emit("executeCode", emitPayload));
      socket.once("executionResult", (result: ExecutionResultPayload) => {
        finish(NextResponse.json(result));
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
