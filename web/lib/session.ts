import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "codenexus_session";

export type SignInProfile = { displayName: string; avatarUrl: string | null };

type SessionData = { token: string; userId: string; signInProfile?: SignInProfile | null };

function sessionKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32 || secret.startsWith("replace-with-") || secret.startsWith("change-me")) {
    throw new Error("SESSION_SECRET must contain at least 32 non-placeholder characters");
  }
  return createHash("sha256").update(secret).digest();
}

export function sealSession(value: SessionData) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", sessionKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(value)), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), ciphertext]).toString("base64url");
}

function openSession(value: string): SessionData | null {
  try {
    const packed = Buffer.from(value, "base64url");
    if (packed.length < 29) return null;
    const iv = packed.subarray(0, 12);
    const tag = packed.subarray(12, 28);
    const ciphertext = packed.subarray(28);
    const decipher = createDecipheriv("aes-256-gcm", sessionKey(), iv);
    decipher.setAuthTag(tag);
    const payload = Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");
    const session = JSON.parse(payload) as Partial<SessionData>;
    if (typeof session.token !== "string" || typeof session.userId !== "string") return null;
    const profile = session.signInProfile;
    return {
      token: session.token,
      userId: session.userId,
      signInProfile: profile && typeof profile.displayName === "string" &&
        (typeof profile.avatarUrl === "string" || profile.avatarUrl === null) ? profile : null,
    };
  } catch {
    return null;
  }
}

export async function readSession() {
  const store = await cookies();
  const value = store.get(SESSION_COOKIE)?.value;
  const session = value ? openSession(value) : null;
  return {
    token: session?.token ?? null,
    userId: session?.userId ?? null,
    signInProfile: session?.signInProfile ?? null,
  };
}
