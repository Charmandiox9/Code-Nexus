import { appUrl, secureAppCookies } from "@/lib/app-url";
import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const redirectUri = process.env.GOOGLE_OAUTH_REDIRECT_URI;
  if (!clientId || !redirectUri) {
    const locale = request.nextUrl.searchParams.get("locale") === "en" ? "en" : "es";
    return NextResponse.redirect(new URL(`/${locale}?signin=google-setup`, appUrl(request.nextUrl.origin)));
  }

  const state = randomBytes(32).toString("hex");
  const requestedLocale = request.nextUrl.searchParams.get("locale");
  const locale = requestedLocale === "en" ? "en" : "es";
  const authorizeUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("response_type", "code");
  authorizeUrl.searchParams.set("scope", "openid email profile");
  authorizeUrl.searchParams.set("state", state);
  authorizeUrl.searchParams.set("prompt", "select_account");

  const response = NextResponse.redirect(authorizeUrl);
  response.cookies.set("codenexus_google_oauth_state", state, {
    httpOnly: true,
    secure: secureAppCookies(request.nextUrl.origin),
    sameSite: "lax",
    path: "/api/auth/google/callback",
    maxAge: 600,
  });
  response.cookies.set("codenexus_locale", locale, { httpOnly: false, secure: secureAppCookies(request.nextUrl.origin), sameSite: "lax", path: "/", maxAge: 365 * 24 * 60 * 60 });
  return response;
}
