import { appUrl, secureAppCookies } from "@/lib/app-url";
import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const clientId = process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID;
  const redirectUri = process.env.GITHUB_OAUTH_REDIRECT_URI;
  if (!clientId || !redirectUri) {
    const locale = request.nextUrl.searchParams.get("locale") === "en" ? "en" : "es";
    return NextResponse.redirect(new URL(`/${locale}?signin=not-configured`, appUrl(request.nextUrl.origin)));
  }

  const state = randomBytes(32).toString("hex");
  const requestedLocale = request.nextUrl.searchParams.get("locale");
  const locale = requestedLocale === "en" ? "en" : "es";
  const authorizeUrl = new URL("https://github.com/login/oauth/authorize");
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("scope", "read:user user:email");
  authorizeUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authorizeUrl);
  response.cookies.set("codenexus_oauth_state", state, {
    httpOnly: true,
    secure: secureAppCookies(request.nextUrl.origin),
    sameSite: "lax",
    path: "/api/auth/github/callback",
    maxAge: 600,
  });
  response.cookies.set("codenexus_locale", locale, { httpOnly: false, secure: secureAppCookies(request.nextUrl.origin), sameSite: "lax", path: "/", maxAge: 365 * 24 * 60 * 60 });
  return response;
}
