import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/app/components/site-header";
import { LanguageHero } from "@/app/components/language-hero";
import { CourseCatalogGrid } from "@/app/components/course-catalog-grid";
import { LanguageLogo } from "@/app/components/language-logo";
import { getCurriculum, getLearningProgress, getProfile, SessionExpiredError } from "@/lib/backend";
import { localizeLesson } from "@/lib/lesson-localization";
import { languages } from "@/lib/catalog";
import { readSession } from "@/lib/session";
import { isLocale, localizedPath, messages } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ signin?: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : "es";
  return pageMetadata({
    locale,
    path: "/",
    title: locale === "es" ? "Aprende programación practicando" : "Learn programming by building",
    description: locale === "es"
      ? "Explora 14 cursos de programación, desarrollo web, datos y ciberseguridad con lecciones interactivas y código ejecutable."
      : "Explore 14 programming, web development, data, and cybersecurity courses with interactive lessons and runnable code.",
  });
}

export default async function HomePage({ params, searchParams }: Props) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const t = messages(locale);
  const query = await searchParams;
  const session = await readSession();
  let concepts: Awaited<ReturnType<typeof getCurriculum>> = [];
  let profile: Awaited<ReturnType<typeof getProfile>> | null = null;
  let learningProgress: Awaited<ReturnType<typeof getLearningProgress>> | null = null;
  let apiUnavailable = false;

  try {
    concepts = await getCurriculum(undefined, locale);
    if (session.userId && session.token) {
      profile = await getProfile(session.userId, session.token, session.signInProfile);
      learningProgress = await getLearningProgress(session.userId, session.token);
    }
  } catch (error) {
    if (!(error instanceof SessionExpiredError)) apiUnavailable = true;
  }

  const completed = new Set([
    ...(profile?.completedLessons ?? []),
    ...(learningProgress?.completedLessons ?? []),
  ]);
  const orderedLessons = concepts
    .slice()
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .flatMap((concept) => concept.lessons.slice().sort((a, b) => a.orderIndex - b.orderIndex));

  const lessonCounts: Record<string, number> = {};
  const firstLessons: Record<string, string> = {};
  for (const lesson of orderedLessons) {
    const slug = lesson.language?.slug;
    if (!slug) continue;
    lessonCounts[slug] = (lessonCounts[slug] ?? 0) + 1;
    if (!firstLessons[slug]) firstLessons[slug] = lesson.id;
  }

  const lessonById = new Map(orderedLessons.map((lesson) => [lesson.id, lesson]));
  const latestTouched = learningProgress?.lessonProgress
    .filter((progress) => progress.completedExercises.length > 0)
    .slice()
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
    .map((progress) => ({ progress, lesson: lessonById.get(progress.lessonId) }))
    .find((item) => item.lesson !== undefined);
  const latestTouchedLesson = latestTouched?.lesson;
  const latestTouchedLanguage = latestTouchedLesson?.language?.slug;
  const progressByLesson = new Map(
    (learningProgress?.lessonProgress ?? []).map((progress) => [progress.lessonId, progress]),
  );
  const nextUnlockedAfterLatest = latestTouchedLesson
    ? orderedLessons.slice(orderedLessons.indexOf(latestTouchedLesson) + 1).find((lesson) =>
        lesson.language?.slug === latestTouchedLanguage &&
        !completed.has(lesson.id) &&
        progressByLesson.get(lesson.id)?.status === "UNLOCKED",
      )
    : undefined;
  const latestInProgress = latestTouched?.progress.status === "UNLOCKED" &&
    latestTouchedLesson && !completed.has(latestTouchedLesson.id)
    ? latestTouchedLesson
    : latestTouched?.progress.status === "COMPLETED" && latestTouchedLesson
      ? nextUnlockedAfterLatest
      : undefined;
  const latestInProgressLanguage = latestInProgress
    ? languages.find((language) => language.slug === latestInProgress.language?.slug)
    : undefined;
  const resume = latestInProgress && latestInProgressLanguage
    ? { language: latestInProgressLanguage, lesson: latestInProgress }
    : languages
    .map((language) => ({
      language,
      lesson: orderedLessons.find((lesson) => lesson.language?.slug === language.slug && !completed.has(lesson.id)),
    }))
    .find((item) => item.lesson);

  const catalogItems = languages.map((language) => {
    const lessons = orderedLessons.filter((lesson) => lesson.language?.slug === language.slug);
    return {
      language,
      lessonCount: lessons.length,
      completeCount: lessons.filter((lesson) => completed.has(lesson.id)).length,
    };
  });

  return (
    <>
      <SiteHeader
        username={profile?.user?.username}
        avatarUrl={profile?.user?.avatarUrl}
        currentStreak={profile?.currentStreak ?? null}
        locale={locale}
      />
      <main id="main-content" tabIndex={-1} className="home-main">
        {(apiUnavailable || query.signin) && (
          <div className="page-shell home-notices">
            {apiUnavailable && <div className="notice" role="status">{t.apiError}</div>}
            {query.signin && (
              <div className="notice" role="status">
                {query.signin === "setup" || query.signin === "not-configured"
                  ? t.githubSetup
                  : query.signin === "google-setup"
                    ? t.googleSetup
                    : t.loginFailed}
              </div>
            )}
          </div>
        )}
        <LanguageHero locale={locale} lessonCounts={lessonCounts} firstLessons={firstLessons} />

        <div className="page-shell">
          {profile && resume?.lesson && (
            <section
              className="home-resume"
              aria-label={t.resume}
              style={{
                "--lang-accent-light": resume.language.color,
                "--lang-accent-dark": resume.language.accentDark,
              } as CSSProperties}
            >
              <span className="language-mark" aria-hidden="true"><LanguageLogo slug={resume.language.slug} /></span>
              <div>
                <small>{t.continue}</small>
                <strong>{localizeLesson(locale, resume.language.slug, resume.lesson, true).title}</strong>
                <span>{resume.language.name}</span>
              </div>
              <Link className="primary-button" href={localizedPath(locale, `/aprender/${resume.language.slug}/${resume.lesson.id}`)}>
                {t.resume} <span aria-hidden="true">→</span>
              </Link>
            </section>
          )}

          <section className="course-section" id="lenguajes" aria-labelledby="courses-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.choosePath}</p>
                <h2 id="courses-title">{t.whatLearn}</h2>
                <p className="section-description">{t.courseDescription}</p>
              </div>
              {profile && (
                <div className="home-meta-chips">
                  <span className="level-chip">{t.level} {profile.level}</span>
                  <span className="home-streak-chip">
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
                    <span>
                      {profile.currentStreak} {profile.currentStreak === 1 ? t.streakDaySingular : t.streakDayPlural}
                    </span>
                  </span>
                </div>
              )}
            </div>
            <CourseCatalogGrid items={catalogItems} locale={locale} signedIn={Boolean(profile)} />
          </section>

          <section className="home-sandbox-band" aria-labelledby="home-sandbox-title">
            <div>
              <p className="eyebrow">{t.sandboxHomeEyebrow}</p>
              <h2 id="home-sandbox-title">{t.sandboxHomeTitle}</h2>
              <p>{t.sandboxHomeDesc}</p>
            </div>
            <Link className="primary-button" href={localizedPath(locale, "/sandbox")}>
              {t.openSandbox} <span aria-hidden="true">→</span>
            </Link>
          </section>

          <section className="how-band" aria-labelledby="how-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.howItWorksEyebrow}</p>
                <h2 id="how-title">{t.howItWorksTitle}</h2>
              </div>
            </div>
            <div className="how-steps">
              <article className="how-step">
                <span className="how-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                  </svg>
                </span>
                <span className="how-num">01</span>
                <h3>{t.step1Title}</h3>
                <p>{t.step1Desc}</p>
              </article>
              <article className="how-step">
                <span className="how-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="6 3 20 12 6 21 6 3" />
                  </svg>
                </span>
                <span className="how-num">02</span>
                <h3>{t.step2Title}</h3>
                <p>{t.step2Desc}</p>
              </article>
              <article className="how-step">
                <span className="how-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </span>
                <span className="how-num">03</span>
                <h3>{t.step3Title}</h3>
                <p>{t.step3Desc}</p>
              </article>
            </div>
          </section>

          {!profile && (
            <aside className="guest-banner">
              <span>{t.loginSave}</span>
              <Link className="primary-button" href={localizedPath(locale, "/login")}>
                {t.login} <span aria-hidden="true">→</span>
              </Link>
            </aside>
          )}

          <footer className="page-footer"><span>CodeNexus</span><span>{t.footer}</span></footer>
        </div>
      </main>
    </>
  );
}
