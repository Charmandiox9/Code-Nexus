import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Alfa_Slab_One, Fira_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { publicSiteUrl } from "@/lib/seo";
import { cookies, headers } from "next/headers";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const alfaSlabOne = Alfa_Slab_One({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-hero",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: publicSiteUrl(),
  title: { default: "CodeNexus — aprende programando", template: "%s | CodeNexus" },
  description: "Lecciones breves y práctica de código para ocho lenguajes de programación.",
  applicationName: "CodeNexus",
  icons: { icon: "/brand/codenexus-icon.png", apple: "/brand/codenexus-icon.png" },
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const [requestHeaders, cookieStore] = await Promise.all([headers(), cookies()]);
  const routeLocale = requestHeaders.get("x-codenexus-locale");
  const preferredLocale = cookieStore.get("codenexus_locale")?.value;
  const locale = routeLocale === "en" || routeLocale === "es" ? routeLocale : preferredLocale === "en" ? "en" : "es";
  return (
    <html lang={locale} className={`${spaceGrotesk.variable} ${firaSans.variable} ${jetbrainsMono.variable} ${alfaSlabOne.variable}`}>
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
