import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const routeLocale = request.nextUrl.pathname.split("/")[1];
  const locale = routeLocale === "en" || routeLocale === "es" ? routeLocale : undefined;
  if (!locale) return NextResponse.next();

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-codenexus-locale", locale);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
