import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { LocaleDocumentLanguage } from "@/app/components/locale-document-language";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale === "en"
    ? { title: "CodeNexus — learn by coding", description: "Short lessons and hands-on coding practice across twelve programming languages." }
    : { title: "CodeNexus — aprende programando", description: "Lecciones breves y práctica de código para doce lenguajes de programación." };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LocaleDocumentLanguage locale={locale as Locale}>{children}</LocaleDocumentLanguage>;
}
