import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";
import { secureAppCookies } from "@/lib/app-url";

export const SANDBOX_SESSION_COOKIE = "codenexus_sandbox_sid";
const GUEST_ID_REGEX = /^[a-f0-9]{32}$/;

type SandboxSessionPayload = {
  guestId: string;
};

function sandboxSessionKey(): Buffer {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32 || secret.startsWith("replace-with-") || secret.startsWith("change-me")) {
    throw new Error("SESSION_SECRET must contain at least 32 non-placeholder characters");
  }
  return createHash("sha256").update(secret).digest();
}

function sealGuestSandboxId(guestId: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", sandboxSessionKey(), iv);
  const payload: SandboxSessionPayload = { guestId };
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(payload)), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), ciphertext]).toString("base64url");
}

function openGuestSandboxId(value: string): string | null {
  try {
    const packed = Buffer.from(value, "base64url");
    if (packed.length < 29) return null;
    const iv = packed.subarray(0, 12);
    const tag = packed.subarray(12, 28);
    const ciphertext = packed.subarray(28);
    const decipher = createDecipheriv("aes-256-gcm", sandboxSessionKey(), iv);
    decipher.setAuthTag(tag);
    const payload = Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");
    const parsed = JSON.parse(payload) as Partial<SandboxSessionPayload>;
    if (typeof parsed.guestId !== "string" || !GUEST_ID_REGEX.test(parsed.guestId)) {
      return null;
    }
    return parsed.guestId;
  } catch {
    return null;
  }
}

export function resolveGuestSandboxId(request: NextRequest): { guestId: string; setCookieValue?: string } {
  const existingCookie = request.cookies.get(SANDBOX_SESSION_COOKIE)?.value;
  if (existingCookie) {
    const guestId = openGuestSandboxId(existingCookie);
    if (guestId) {
      return { guestId };
    }
  }
  const guestId = randomBytes(16).toString("hex");
  const setCookieValue = sealGuestSandboxId(guestId);
  return { guestId, setCookieValue };
}

export function attachSandboxCookie(
  response: NextResponse,
  setCookieValue?: string,
  origin?: string,
): NextResponse {
  if (!setCookieValue) return response;
  response.cookies.set(SANDBOX_SESSION_COOKIE, setCookieValue, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 604_800,
    secure: origin ? secureAppCookies(origin) : false,
  });
  return response;
}
