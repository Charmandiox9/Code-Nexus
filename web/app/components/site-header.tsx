import type { CSSProperties } from "react";
import Link from "next/link";
import { languages } from "@/lib/catalog";
import { localizedPath, messages, type Locale } from "@/lib/i18n";
import { LocaleSwitcher } from "@/app/components/locale-switcher";
import { ThemeToggle } from "@/app/components/theme-toggle";

type Props = { username?: string | null; avatarUrl?: string | null; locale?: Locale };

export function SiteHeader({ username, avatarUrl, locale = "es" }: Props) {
  const t = messages(locale);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href={localizedPath(locale)} aria-label={`CodeNexus, ${t.home}`}>
          <span className="brand-mark" aria-hidden="true">cn</span>
          <span>CodeNexus</span>
        </Link>
        <nav className="primary-nav" aria-label={t.mainNavigation}>
          <Link href={localizedPath(locale)}>{t.home}</Link>
          <details className="courses-dropdown">
            <summary>{t.coursesMenu}</summary>
            <div className="courses-dropdown-panel">
              {languages.map((lang) => (
                <Link
                  key={lang.slug}
                  href={localizedPath(locale, `/aprender/${lang.slug}`)}
                  className="courses-dropdown-item"
                  style={
                    {
                      "--lang-accent-light": lang.color,
                      "--lang-accent-dark": lang.accentDark,
                    } as CSSProperties
                  }
                >
                  <span className="lang-dot" aria-hidden="true" />
                  <span>{lang.name}</span>
                  <span
                    className="language-mark"
                    aria-hidden="true"
                    style={{ marginLeft: "auto" }}
                  >
                    {lang.mark}
                  </span>
                </Link>
              ))}
            </div>
          </details>
          {username && <Link href={localizedPath(locale, "/perfil")}>{t.profile}</Link>}
        </nav>
        <div className="header-account">
          {username ? (
            <>
              <Link className="account-link" href={localizedPath(locale, "/perfil")} aria-label={`${t.profile}: ${username}`}>
                {avatarUrl ? (
                  <img className="avatar" src={avatarUrl} alt="" />
                ) : (
                  <span className="avatar avatar-fallback" aria-hidden="true">
                    {username.slice(0, 1).toUpperCase()}
                  </span>
                )}
                <span className="user-name">{username}</span>
              </Link>
              <form action="/api/auth/logout" method="post">
                <button className="quiet-button" type="submit">{t.logout}</button>
              </form>
            </>
          ) : (
            <Link className="header-login-pill" href={localizedPath(locale, "/login")}>{t.login}</Link>
          )}
        </div>
        <ThemeToggle label={t.themeToggle} />
        <LocaleSwitcher locale={locale} />
      </div>
    </header>
  );
}
