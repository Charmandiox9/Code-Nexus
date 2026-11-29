import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { cookies, headers } from "next/headers";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeNexus — aprende programando",
  description: "Lecciones breves y práctica de código para ocho lenguajes de programación.",
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const [requestHeaders, cookieStore] = await Promise.all([headers(), cookies()]);
  const routeLocale = requestHeaders.get("x-codenexus-locale");
  const preferredLocale = cookieStore.get("codenexus_locale")?.value;
  const locale = routeLocale === "en" || routeLocale === "es" ? routeLocale : preferredLocale === "en" ? "en" : "es";
  return (
    <html lang={locale}>
      <head>
        <meta name="color-scheme" content="light dark" suppressHydrationWarning />
        <Script id="restore-color-scheme" strategy="beforeInteractive">
          {`try{const s=localStorage.getItem("codenexus-color-scheme");if(s==="light"||s==="dark")document.querySelector('meta[name="color-scheme"]').content=s}catch{}`}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
