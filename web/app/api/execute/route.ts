import { io } from "socket.io-client";
import { NextRequest, NextResponse } from "next/server";
import { getCurriculum, validateWebSession } from "@/lib/backend";
import { languages } from "@/lib/catalog";
import { readSession } from "@/lib/session";
import { appUrl } from "@/lib/app-url";
import { getLessonExamples } from "@/lib/lesson-examples";

export const runtime = "nodejs";
export const maxDuration = 110;

export async function POST(request: NextRequest) {
  const session = await readSession();
  if ((session.token && !session.userId) || (!session.token && session.userId)) return NextResponse.json({ message: "La sesión no es válida. Inicia sesión otra vez.", code: "SESSION_EXPIRED" }, { status: 401 });

  const origin = request.headers.get("origin");
  if (origin && origin !== appUrl(request.nextUrl.origin).origin) return NextResponse.json({ message: "Origen no permitido." }, { status: 403 });

  let body: { code?: unknown; language?: unknown; lessonId?: unknown; exampleId?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ message: "La solicitud no contiene JSON válido." }, { status: 400 }); }
  if (!body || typeof body.language !== "string" || typeof body.lessonId !== "string" ||
    (body.exampleId !== undefined && typeof body.exampleId !== "string") ||
    (body.exampleId === undefined && (typeof body.code !== "string" || body.code.length > 20_000))) {
    return NextResponse.json({ message: "Revisa el código y vuelve a intentarlo." }, { status: 400 });
  }
  if (!languages.some((language) => language.slug === body.language)) return NextResponse.json({ message: "Ese lenguaje no está disponible." }, { status: 400 });
  const isExample = body.exampleId !== undefined;

  try {
    if (!isExample && session.userId && session.token && !(await validateWebSession(session.userId, session.token))) {
      const response = NextResponse.json({ message: "Tu sesión venció. Inicia sesión otra vez.", code: "SESSION_EXPIRED" }, { status: 401 });
      response.cookies.delete("codenexus_session");
      return response;
    }
    const concepts = await getCurriculum();
    const matchesLesson = (item: { id: string; language?: { slug: string } | null }) =>
      item.id === body.lessonId && item.language?.slug === body.language;
    const unit = concepts.find((concept) => concept.lessons.some(matchesLesson));
    const lesson = unit?.lessons.find(matchesLesson);
    if (!lesson || !unit) return NextResponse.json({ message: "No encontramos esa lección." }, { status: 404 });
    const code = isExample
      ? getLessonExamples(body.language, lesson, unit.lessons, "es").find((example) => example.id === body.exampleId)?.code
      : body.code;
    if (typeof code !== "string") return NextResponse.json({ message: "No encontramos ese ejemplo." }, { status: 404 });

    const socketUrl = process.env.BACKEND_SOCKET_URL ?? "http://localhost:3000";
    const socket = io(socketUrl, {
      transports: ["websocket"],
      timeout: 10_000,
      reconnection: false,
      auth: !isExample && session.token ? { token: session.token } : {},
    });
    return await new Promise<NextResponse>((resolve) => {
      let settled = false;
      const timeout = setTimeout(() => finish(NextResponse.json({ message: "La ejecución está tardando demasiado. Prueba de nuevo." }, { status: 504 })), 105_000);
      const finish = (response: NextResponse) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        socket.disconnect();
        resolve(response);
      };

      socket.once("connect", () => socket.emit("executeCode", {
        code,
        language: body.language,
        lessonId: isExample ? "sandbox" : lesson.id,
      }));
      socket.once("executionResult", (result: { status?: string; stdout?: string; stderr?: string; executionTimeMs?: number; correct?: boolean | null; feedback?: string }) => {
        finish(NextResponse.json(result));
      });
      socket.once("executionError", (error: { message?: string }) => finish(NextResponse.json({ message: error.message ?? "No pudimos ejecutar el código." }, { status: 502 })));
      socket.once("connect_error", () => finish(NextResponse.json({ message: "No pudimos conectar con el entorno de práctica." }, { status: 502 })));
    });
  } catch {
    return NextResponse.json({ message: "No pudimos guardar el avance. Comprueba la conexión y vuelve a intentarlo." }, { status: 502 });
  }
}
