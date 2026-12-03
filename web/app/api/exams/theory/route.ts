import { NextRequest, NextResponse } from "next/server";
import { appUrl } from "@/lib/app-url";
import { submitUnitExamTheory, validateWebSession } from "@/lib/backend";
import { readSession, SESSION_COOKIE } from "@/lib/session";

export const runtime = "nodejs";

type TheoryAnswerInput = {
  questionId: string;
  selectedIndex: number;
};

function isValidAnswerEntry(entry: unknown): entry is TheoryAnswerInput {
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
    return false;
  }
  const record = entry as Record<string, unknown>;
  return (
    typeof record.questionId === "string" &&
    record.questionId.length > 0 &&
    typeof record.selectedIndex === "number" &&
    Number.isInteger(record.selectedIndex) &&
    record.selectedIndex >= 0
  );
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== appUrl(request.nextUrl.origin).origin) {
    return NextResponse.json({ message: "Origen no permitido." }, { status: 403 });
  }

  const session = await readSession();
  if (!session.userId || !session.token) {
    const response = NextResponse.json(
      { message: "Inicia sesión para rendir el examen.", code: "SESSION_EXPIRED" },
      { status: 401 },
    );
    if (session.userId || session.token) {
      response.cookies.delete(SESSION_COOKIE);
    }
    return response;
  }

  let body: { examId?: unknown; answers?: unknown; locale?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "La solicitud no contiene JSON válido." }, { status: 400 });
  }

  if (
    !body ||
    typeof body.examId !== "string" ||
    body.examId.length === 0 ||
    (body.locale !== undefined && body.locale !== "es" && body.locale !== "en") ||
    !Array.isArray(body.answers) ||
    !body.answers.every(isValidAnswerEntry)
  ) {
    return NextResponse.json({ message: "Revisa las respuestas del examen e inténtalo otra vez." }, { status: 400 });
  }

  try {
    if (!(await validateWebSession(session.userId, session.token))) {
      const response = NextResponse.json(
        { message: "Tu sesión venció. Inicia sesión otra vez.", code: "SESSION_EXPIRED" },
        { status: 401 },
      );
      response.cookies.delete(SESSION_COOKIE);
      return response;
    }

    const locale = body.locale === "en" ? "en" : "es";
    const result = await submitUnitExamTheory(body.examId, body.answers, session.token, locale);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "No pudimos calificar el examen.";
    const lower = message.toLowerCase();
    if (lower.includes("desbloquear") || lower.includes("forbidden")) {
      return NextResponse.json({ message }, { status: 403 });
    }
    if (lower.includes("no encontrado") || lower.includes("not found")) {
      return NextResponse.json({ message }, { status: 400 });
    }
    return NextResponse.json({ message }, { status: 502 });
  }
}
