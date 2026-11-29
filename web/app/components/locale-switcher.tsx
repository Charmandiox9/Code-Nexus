"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localizedPath, type Locale } from "@/lib/i18n";

export function LocaleSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const destinationLocale = locale === "es" ? "en" : "es";
  const pathWithoutLocale = pathname.replace(/^\/(es|en)(?=\/|$)/, "");
  return <Link className="locale-switch" href={localizedPath(destinationLocale, pathWithoutLocale)} onClick={() => { document.cookie = `codenexus_locale=${destinationLocale}; Path=/; Max-Age=31536000; SameSite=Lax`; }} aria-label={locale === "es" ? "Switch to English" : "Cambiar a español"}>{destinationLocale.toUpperCase()}</Link>;
}
