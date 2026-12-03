import type { Metadata } from "next";
import { appUrl } from "@/lib/app-url";
import type { Locale } from "@/lib/i18n";

const SITE_NAME = "CodeNexus";

export function publicSiteUrl(): URL | null {
  try {
    const url = appUrl("http://localhost");
    const hostname = url.hostname.replace(/\.$/, "");
    const publicHostname = hostname.includes(".") && !/^\d+(?:\.\d+){3}$/.test(hostname)
      && !/\.(?:localhost|local|internal)$/i.test(hostname);
    if (url.protocol !== "https:" || !publicHostname) return null;
    return new URL(url.origin);
  } catch {
    return null;
  }
}

export function localizedAlternates(path: string, locale: Locale) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const publicUrl = publicSiteUrl();
  if (!publicUrl) return {};
  const route = (lang: Locale) => `${publicUrl.origin}/${lang}${clean === "/" ? "" : clean}`;
  return {
    canonical: route(locale),
    languages: { es: route("es"), en: route("en"), "x-default": route("es") },
  };
}

export function pageMetadata(input: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  index?: boolean;
}): Metadata {
  const { locale, path, title, description } = input;
  const publicUrl = publicSiteUrl();
  return {
    title,
    description,
    alternates: localizedAlternates(path, locale),
    robots: input.index === false || !publicUrl ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: locale === "es" ? "es_CL" : "en_US",
      title,
      description,
      ...(publicUrl ? {
        url: new URL(`/${locale}${path === "/" ? "" : path}`, publicUrl).toString(),
        alternateLocale: [locale === "es" ? "en_US" : "es_CL"],
      } : {}),
      ...(publicUrl ? { images: [{ url: "/brand/codenexus-icon.png", width: 1247, height: 1261, alt: "CodeNexus" }] } : {}),
    },
    twitter: {
      card: publicUrl ? "summary_large_image" : "summary",
      title,
      description,
      ...(publicUrl ? { images: ["/brand/codenexus-icon.png"] } : {}),
    },
  };
}

export function localizedUrl(locale: Locale, path: string) {
  const publicUrl = publicSiteUrl();
  return publicUrl ? new URL(`/${locale}${path === "/" ? "" : path}`, publicUrl).toString() : null;
}
