import type { CSSProperties } from "react";
import Link from "next/link";
import { languages } from "@/lib/catalog";
import { localizedPath, messages, type Locale } from "@/lib/i18n";
import { LocaleSwitcher } from "@/app/components/locale-switcher";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { BrandIdentity } from "@/app/components/brand-identity";
import { LanguageLogo } from "@/app/components/language-logo";

type Props = { username?: string | null; avatarUrl?: string | null; currentStreak?: number | null; locale?: Locale };

export function SiteHeader({ username, avatarUrl, currentStreak, locale = "es" }: Props) {
  const t = messages(locale);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href={localizedPath(locale)} aria-label={`CodeNexus, ${t.home}`}>
          <BrandIdentity />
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
                    <LanguageLogo slug={lang.slug} />
                  </span>
                </Link>
              ))}
            </div>
          </details>
          <Link href={localizedPath(locale, "/sandbox")}>{t.sandboxNav}</Link>
          {username && <Link href={localizedPath(locale, "/perfil")}>{t.profile}</Link>}
        </nav>
        <div className="header-account">
          {username ? (
            <>
              {typeof currentStreak === "number" && (
                <Link
                  className={`header-streak-pill${currentStreak > 0 ? " is-active" : ""}`}
                  href={localizedPath(locale, "/perfil")}
                  aria-label={`${t.streakHeaderAria}: ${currentStreak} ${currentStreak === 1 ? t.streakDaySingular : t.streakDayPlural}`}
                  title={`${t.streakHeaderAria}: ${currentStreak} ${currentStreak === 1 ? t.streakDaySingular : t.streakDayPlural}`}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                  <span>{currentStreak}</span>
                  <span className="header-streak-label">
                    {currentStreak === 1 ? t.streakDaySingular : t.streakDayPlural}
                  </span>
                </Link>
              )}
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
