import { appUrl, secureAppCookies } from "@/lib/app-url";
import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { sealSession, SESSION_COOKIE } from "@/lib/session";

export const runtime = "nodejs";

function home(request: NextRequest, result: "failed" | "setup") {
  const locale = request.cookies.get("codenexus_locale")?.value === "en" ? "en" : "es";
  const destination = new URL(`/${locale}`, appUrl(request.nextUrl.origin));
  destination.searchParams.set("signin", result);
  const response = NextResponse.redirect(destination);
  response.cookies.set("codenexus_oauth_state", "", { path: "/api/auth/github/callback", maxAge: 0 });
  return response;
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const expectedState = request.cookies.get("codenexus_oauth_state")?.value;
  const redirectUri = process.env.GITHUB_OAUTH_REDIRECT_URI;
  const graphUrl = process.env.BACKEND_GRAPHQL_URL;

  if (request.nextUrl.searchParams.has("error") || !code || !state || !expectedState) return home(request, "failed");
  const stateBuffer = Buffer.from(state);
  const expectedBuffer = Buffer.from(expectedState);
  if (stateBuffer.length !== expectedBuffer.length || !timingSafeEqual(stateBuffer, expectedBuffer)) return home(request, "failed");
  if (!redirectUri || !graphUrl || !process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) return home(request, "setup");

  try {
    const response = await fetch(graphUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        query: `mutation LoginWithGitHub($input: LoginWithGitHubInput!) {
          loginWithGitHub(input: $input) { accessToken user { id } signInProfile { displayName avatarUrl } }
        }`,
        variables: { input: { code, redirectUri } },
      }),
      cache: "no-store",
    });
    const payload = await response.json();
    const auth = payload.data?.loginWithGitHub;
    if (!response.ok || payload.errors?.length || !auth?.accessToken || !auth?.user?.id) return home(request, "failed");

    const locale = request.cookies.get("codenexus_locale")?.value === "en" ? "en" : "es";
    const destination = NextResponse.redirect(new URL(`/${locale}`, appUrl(request.nextUrl.origin)));
    const cookieOptions = {
      httpOnly: true,
      secure: secureAppCookies(request.nextUrl.origin),
      sameSite: "lax" as const,
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    };
    destination.cookies.set(SESSION_COOKIE, sealSession({ token: auth.accessToken, userId: auth.user.id, signInProfile: auth.signInProfile }), cookieOptions);
    destination.cookies.set("codenexus_oauth_state", "", { path: "/api/auth/github/callback", maxAge: 0 });
    return destination;
  } catch {
    return home(request, "failed");
  }
}
