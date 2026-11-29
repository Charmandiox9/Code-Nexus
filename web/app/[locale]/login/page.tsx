import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteHeader } from "@/app/components/site-header";
import { getProfile } from "@/lib/backend";
import { readSession } from "@/lib/session";
import { isLocale, localizedPath, messages, type Locale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ signin?: string }> };

export default async function LoginPage({ params, searchParams }: Props) {
  const [{ locale: rawLocale }, { signin }, session] = await Promise.all([params, searchParams, readSession()]);
  if (!isLocale(rawLocale)) redirect("/es/login");
  const locale: Locale = rawLocale;
  const t = messages(locale);
  let username: string | null = null;
  if (session.userId && session.token) {
    try {
      const profile = await getProfile(session.userId, session.token);
      username = profile.user?.username ?? null;
    } catch { /* Keep the sign-in actions available if the stored session is stale. */ }
    if (username) redirect(localizedPath(locale, "/perfil"));
  }

  return <>
    <SiteHeader locale={locale} />
    <main className="page-shell simple-page">
      <section className="login-card">
        <span className="brand-mark" aria-hidden="true">cn</span>
        <p className="eyebrow">{t.loginEyebrow}</p>
        <h1>{t.loginTitle}</h1>
        <p>{t.loginDescription}</p>
        {signin && <div className="notice" role="status">{signin === "google-setup" ? t.googleSetup : signin === "google-failed" ? t.loginFailed : signin === "setup" || signin === "not-configured" ? t.githubSetup : t.loginFailed}</div>}
        <div className="login-providers">
          <a className="provider-button provider-github" href={`/api/auth/github?locale=${locale}`}><span aria-hidden="true">⌘</span> {t.github}</a>
          <a className="provider-button" href={`/api/auth/google?locale=${locale}`}><span aria-hidden="true">G</span> {t.google}</a>
        </div>
        <Link className="back-to-course" href={localizedPath(locale)}> {t.exploreWithoutLogin}</Link>
      </section>
    </main>
  </>;
}
