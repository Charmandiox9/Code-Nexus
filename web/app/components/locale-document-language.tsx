"use client";

import { useEffect, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";

export function LocaleDocumentLanguage({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  return children;
}
