import { NextRequest, NextResponse } from "next/server";
import { updateDisplayName } from "@/lib/backend";
import { readSession } from "@/lib/session";
import { appUrl } from "@/lib/app-url";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const session = await readSession();
  if (!session.userId || !session.token) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== appUrl(request.nextUrl.origin).origin) {
    return NextResponse.json({ error: "invalid_origin" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }
  const displayName = (body as { displayName?: unknown }).displayName;
  if (displayName !== null && (typeof displayName !== "string" || !displayName.trim() || displayName.trim().length > 50)) {
    return NextResponse.json({ error: "invalid_name" }, { status: 400 });
  }

  try {
    const user = await updateDisplayName(session.userId, displayName === null ? null : displayName.trim(), session.token);
    return NextResponse.json({ displayName: user.displayName });
  } catch {
    return NextResponse.json({ error: "save_failed" }, { status: 502 });
  }
}
