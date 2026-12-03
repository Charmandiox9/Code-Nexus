import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteHeader } from "@/app/components/site-header";
import { BrandIdentity } from "@/app/components/brand-identity";
import { getProfile } from "@/lib/backend";
import { readSession } from "@/lib/session";
import { isLocale, localizedPath, messages, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ signin?: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "es";
  return pageMetadata({
    locale,
    path: "/login",
    title: locale === "es" ? "Iniciar sesión" : "Sign in",
    description: locale === "es"
      ? "Inicia sesión para guardar tu avance de aprendizaje y continuar desde cualquier dispositivo."
      : "Sign in to save your learning progress and pick up from any device.",
    index: false,
  });
}

export default async function LoginPage({ params, searchParams }: Props) {
  const [{ locale: rawLocale }, { signin }, session] = await Promise.all([params, searchParams, readSession()]);
  if (!isLocale(rawLocale)) redirect("/es/login");
  const locale: Locale = rawLocale;
  const t = messages(locale);
  let username: string | null = null;

  if (session.userId && session.token) {
    try {
      const profile = await getProfile(session.userId, session.token, session.signInProfile);
      username = profile.user?.username ?? null;
    } catch { /* Keep the sign-in actions available if the stored session is stale. */ }
    if (username) redirect(localizedPath(locale, "/perfil"));
  }

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content" tabIndex={-1} className="page-shell simple-page">
        <div className="login-split">
          <section className="login-benefits" aria-labelledby="login-title">
            <p className="eyebrow">{t.loginEyebrow}</p>
            <h1 id="login-title" style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.35rem)", letterSpacing: "-0.03em" }}>
              {t.loginTitle}
            </h1>
            <p style={{ margin: 0, color: "var(--ui-muted)", lineHeight: 1.7 }}>{t.loginDescription}</p>
            <div className="login-benefit-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: "var(--ui-brand-text)", marginTop: "2px" }} aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{t.loginBenefit1}</span>
            </div>
            <div className="login-benefit-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: "var(--ui-brand-text)", marginTop: "2px" }} aria-hidden="true">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              <span>{t.loginBenefit2}</span>
            </div>
            <div className="login-benefit-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: "var(--ui-brand-text)", marginTop: "2px" }} aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
              <span>{t.loginBenefit3}</span>
            </div>
          </section>

          <section className="login-card" aria-label={t.login}>
            <BrandIdentity className="brand-identity-login" />
            {signin && (
              <div className="notice" role="status">
                {signin === "google-setup"
                  ? t.googleSetup
                  : signin === "google-failed"
                    ? t.loginFailed
                    : signin === "setup" || signin === "not-configured"
                      ? t.githubSetup
                      : t.loginFailed}
              </div>
            )}
            <div className="login-providers">
              <a className="provider-button provider-github" href={`/api/auth/github?locale=${locale}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1-.02-1.96-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                {t.github}
              </a>
              <a className="provider-button" href={`/api/auth/google?locale=${locale}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.88Z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3.01c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24Z" />
                  <path fill="#FBBC05" d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4.01-3.1Z" />
                  <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.27 6.62l4.01 3.1c.95-2.84 3.6-4.95 6.72-4.95Z" />
                </svg>
                {t.google}
              </a>
            </div>
            <Link className="back-to-course" href={localizedPath(locale)}>
              {t.exploreWithoutLogin}
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
