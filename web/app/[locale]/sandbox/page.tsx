import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/app/components/site-header";
import { SandboxWorkbench } from "@/app/components/sandbox-workbench";
import { getProfile } from "@/lib/backend";
import { sandboxLanguages } from "@/lib/catalog";
import { isLocale, localizedPath, messages } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { readSession } from "@/lib/session";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "es";
  const t = messages(locale);
  return pageMetadata({
    locale,
    path: "/sandbox",
    title: t.sandboxTitle,
    description: t.sandboxSubtitle,
  });
}

export default async function SandboxPage({ params, searchParams }: Props) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const t = messages(locale);
  const query = await searchParams;
  const session = await readSession();

  let profile: Awaited<ReturnType<typeof getProfile>> | null = null;
  if (session.userId && session.token) {
    try {
      profile = await getProfile(session.userId, session.token, session.signInProfile);
    } catch {
      /* Sandbox stays usable for guests or when profile refresh is unavailable. */
    }
  }

  const initialLanguage =
    query.lang && sandboxLanguages.some((lang) => lang.slug === query.lang) ? query.lang : "python";

  return (
    <>
      <SiteHeader
        username={profile?.user?.username}
        avatarUrl={profile?.user?.avatarUrl}
        currentStreak={profile?.currentStreak ?? null}
        locale={locale}
      />
      <main id="main-content" tabIndex={-1} className="page-shell">
        <nav className="breadcrumbs" aria-label={t.mainNavigation}>
          <Link href={localizedPath(locale)}>{t.home}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{t.sandboxNav}</span>
        </nav>
        <SandboxWorkbench
          locale={locale}
          accountId={profile?.user?.id}
          initialLanguage={initialLanguage}
        />
      </main>
    </>
  );
}
