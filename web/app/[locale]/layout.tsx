import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { isLocale, messages, type Locale } from "@/lib/i18n";
import { LocaleDocumentLanguage } from "@/app/components/locale-document-language";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale === "en"
    ? { title: "CodeNexus — learn by coding", description: "Short lessons and hands-on practice across 14 programming, web, and data courses." }
    : { title: "CodeNexus — aprende programando", description: "Lecciones breves y práctica en 14 cursos de programación, web y datos." };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = messages(locale as Locale);
  return (
    <LocaleDocumentLanguage locale={locale as Locale}>
      <a className="skip-link" href="#main-content">{t.skipToMainContent}</a>
      {children}
    </LocaleDocumentLanguage>
  );
}
