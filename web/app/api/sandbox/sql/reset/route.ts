import { io } from "socket.io-client";
import { NextRequest, NextResponse } from "next/server";
import { validateWebSession } from "@/lib/backend";
import { readSession, SESSION_COOKIE } from "@/lib/session";
import { appUrl } from "@/lib/app-url";
import { attachSandboxCookie, resolveGuestSandboxId } from "@/lib/sandbox-session";

export const runtime = "nodejs";
export const maxDuration = 30;

type SandboxResetResultPayload = {
  status?: string;
  stdout?: string;
  stderr?: string;
  feedback?: string;
  message?: string;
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

  try {
    let sandboxSessionId: string | undefined;
    let sandboxSetCookieValue: string | undefined;

    if (session.userId && session.token) {
      if (!(await validateWebSession(session.userId, session.token))) {
        const response = NextResponse.json(
          { message: "Tu sesión venció. Inicia sesión otra vez.", code: "SESSION_EXPIRED" },
          { status: 401 },
        );
        response.cookies.delete(SESSION_COOKIE);
        return response;
      }
    } else {
      const guestSandbox = resolveGuestSandboxId(request);
      sandboxSessionId = guestSandbox.guestId;
      sandboxSetCookieValue = guestSandbox.setCookieValue;
    }

    const socketUrl = process.env.BACKEND_SOCKET_URL ?? "http://localhost:3000";
    const socket = io(socketUrl, {
      transports: ["websocket"],
      timeout: 10_000,
      reconnection: false,
      auth: session.token ? { token: session.token } : {},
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
        () =>
          finish(
            NextResponse.json(
              { message: "El reinicio de la base aislada está tardando demasiado." },
              { status: 504 },
            ),
          ),
        20_000,
      );

      socket.once("connect", () =>
        socket.emit("resetSandboxSql", sandboxSessionId ? { sandboxSessionId } : {}),
      );
      socket.once("sandboxResetResult", (result: SandboxResetResultPayload) => {
        const ok = result?.status === "SUCCESS";
        finish(
          NextResponse.json(
            {
              ok,
              status: result?.status ?? "ERROR",
              stdout: result?.stdout ?? "",
              stderr: result?.stderr ?? "",
              message:
                result?.feedback ||
                result?.stderr ||
                (ok
                  ? "Base de datos del sandbox reiniciada correctamente."
                  : "No se pudo reiniciar la base de datos del sandbox."),
            },
            { status: ok ? 200 : 502 },
          ),
        );
      });
      socket.once("sandboxResetError", (error: { message?: string }) => {
        finish(
          NextResponse.json(
            { message: error?.message ?? "No pudimos reiniciar la base de datos del sandbox." },
            { status: 502 },
          ),
        );
      });
      socket.once("connect_error", () => {
        finish(
          NextResponse.json(
            { message: "No pudimos conectar con el entorno de práctica." },
            { status: 502 },
          ),
        );
      });
    });
  } catch {
    return NextResponse.json(
      { message: "No pudimos reiniciar la base de datos del sandbox." },
      { status: 502 },
    );
  }
}
