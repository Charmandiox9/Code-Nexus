import { appUrl, secureAppCookies } from "@/lib/app-url";
import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { sealSession, SESSION_COOKIE } from "@/lib/session";

export const runtime = "nodejs";

function home(request: NextRequest, result: "google-failed" | "google-setup") {
  const locale = request.cookies.get("codenexus_locale")?.value === "en" ? "en" : "es";
  const destination = new URL(`/${locale}`, appUrl(request.nextUrl.origin));
  destination.searchParams.set("signin", result);
  const response = NextResponse.redirect(destination);
  response.cookies.set("codenexus_google_oauth_state", "", { path: "/api/auth/google/callback", maxAge: 0 });
  return response;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const expectedState = request.cookies.get("codenexus_google_oauth_state")?.value;
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = process.env.GOOGLE_OAUTH_REDIRECT_URI;
  const graphUrl = process.env.BACKEND_GRAPHQL_URL ?? "http://localhost:3000/graphql";

  if (request.nextUrl.searchParams.has("error") || !code || !state || !expectedState) return home(request, "google-failed");
  const stateBuffer = Buffer.from(state);
  const expectedBuffer = Buffer.from(expectedState);
  if (stateBuffer.length !== expectedBuffer.length || !timingSafeEqual(stateBuffer, expectedBuffer)) return home(request, "google-failed");
  if (!clientId || !clientSecret || !redirectUri || !process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
    return home(request, "google-setup");
  }

  try {
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
      cache: "no-store",
    });
    const googleTokens = await tokenResponse.json();
    if (!tokenResponse.ok || typeof googleTokens.id_token !== "string") return home(request, "google-failed");

    const response = await fetch(graphUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        query: `mutation LoginWithGoogle($input: LoginWithGoogleInput!) {
          loginWithGoogle(input: $input) { accessToken user { id } signInProfile { displayName avatarUrl } }
        }`,
        variables: { input: { idToken: googleTokens.id_token } },
      }),
      cache: "no-store",
    });
    const payload = await response.json();
    const auth = payload.data?.loginWithGoogle;
    if (!response.ok || payload.errors?.length || !auth?.accessToken || !auth?.user?.id) return home(request, "google-failed");

    const locale = request.cookies.get("codenexus_locale")?.value === "en" ? "en" : "es";
    const destination = NextResponse.redirect(new URL(`/${locale}`, appUrl(request.nextUrl.origin)));
    destination.cookies.set(SESSION_COOKIE, sealSession({ token: auth.accessToken, userId: auth.user.id, signInProfile: auth.signInProfile }), {
      httpOnly: true,
      secure: secureAppCookies(request.nextUrl.origin),
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });
    destination.cookies.set("codenexus_google_oauth_state", "", { path: "/api/auth/google/callback", maxAge: 0 });
    return destination;
  } catch {
    return home(request, "google-failed");
  }
}
