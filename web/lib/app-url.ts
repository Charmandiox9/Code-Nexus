export function appUrl(fallback: string) {
  return new URL(process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || fallback);
}

export function secureAppCookies(fallback: string) {
  return appUrl(fallback).protocol === "https:";
}
