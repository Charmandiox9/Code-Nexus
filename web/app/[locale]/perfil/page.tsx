import Link from "next/link";
import type { CSSProperties } from "react";
import { SiteHeader } from "@/app/components/site-header";
import { ProfileNameEditor } from "@/app/components/profile-name-editor";
import { LanguageLogo } from "@/app/components/language-logo";
import {
  getCurriculum,
  getLearningProgress,
  getProfile,
  SessionExpiredError,
  type LearningProgress,
} from "@/lib/backend";
import { localizeFirstConcept, localizeLesson } from "@/lib/lesson-localization";
import { languages } from "@/lib/catalog";
import { computeCourseProgression } from "@/lib/progression";
import { readSession } from "@/lib/session";
import { isLocale, localizedPath, messages, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = messages(locale);
  return pageMetadata({ locale, path: "/perfil", title: t.profile, description: t.loginToSee, index: false });
}

export default async function ProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const locale: Locale = rawLocale;
  const t = messages(locale);
  const session = await readSession();
  let profile: Awaited<ReturnType<typeof getProfile>> | null = null;
  let learningProgress: Awaited<ReturnType<typeof getLearningProgress>> | null = null;
  let concepts: Awaited<ReturnType<typeof getCurriculum>> = [];
  let unavailable = false;
  let sessionExpired = false;

  if (session.userId && session.token) {
    const [profileRes, curriculumRes, progressRes] = await Promise.allSettled([
      getProfile(session.userId, session.token, session.signInProfile),
      getCurriculum(undefined, locale),
      getLearningProgress(session.userId, session.token),
    ]);

    if (profileRes.status === "fulfilled") {
      profile = profileRes.value;
    } else {
      sessionExpired = profileRes.reason instanceof SessionExpiredError;
      if (!sessionExpired) unavailable = true;
    }

    if (curriculumRes.status === "fulfilled") {
      concepts = curriculumRes.value;
    } else {
      unavailable = true;
    }

    if (progressRes.status === "fulfilled") {
      learningProgress = progressRes.value;
    } else if (progressRes.reason instanceof SessionExpiredError) {
      sessionExpired = true;
    } else if (profile) {
      unavailable = true;
    }
  }

  const signedIn = Boolean(profile) && !sessionExpired;
  const completed = new Set([
    ...(profile?.completedLessons ?? []),
    ...(learningProgress?.completedLessons ?? []),
  ]);
  const effectiveProgress: LearningProgress | null = profile
    ? {
        completedLessons: [...completed],
        lessonProgress: learningProgress?.lessonProgress ?? [],
        examProgress: learningProgress?.examProgress ?? [],
      }
    : null;

  const allLessons = concepts.flatMap((concept) => concept.lessons);
  const completedCount = allLessons.filter((lesson) => completed.has(lesson.id)).length;
  const globalPercent = allLessons.length ? Math.round((completedCount / allLessons.length) * 100) : 0;
  const globalFilled = Math.round((globalPercent / 100) * 16);
  const filledAscii = "█".repeat(globalFilled);
  const emptyAscii = "░".repeat(16 - globalFilled);

  const courseRows = languages
    .map((language) => {
      const languageUnits = concepts
        .slice()
        .sort((a, b) => a.orderIndex - b.orderIndex)
        .map((unit) => ({
          ...localizeFirstConcept(locale, language.slug, unit, true),
          slug: unit.slug || unit.id,
          lessons: unit.lessons
            .filter((lesson) => lesson.language?.slug === language.slug)
            .sort((a, b) => a.orderIndex - b.orderIndex)
            .map((lesson) => localizeLesson(locale, language.slug, lesson, true)),
        }))
        .filter((unit) => unit.lessons.length > 0);

      const progression = computeCourseProgression(
        language.slug,
        locale,
        languageUnits,
        effectiveProgress,
        signedIn,
      );

      const lessons = languageUnits.flatMap((unit) => unit.lessons);
      const total = lessons.length;
      const done = lessons.filter((lesson) => progression.completedLessonIds.has(lesson.id)).length;
      const totalExams = languageUnits.filter((unit) => Boolean(unit.exam)).length;
      const passedExams = languageUnits.filter(
        (unit) => unit.exam && progression.passedExamIds.has(unit.exam.id),
      ).length;
      const percent = total ? Math.round((done / total) * 100) : 0;
      const hasStarted = done > 0 || passedExams > 0;
      const isDone = total > 0 && done >= total && passedExams >= totalExams;
      const isStarted = hasStarted && !isDone;
      const rank = isStarted ? 0 : isDone ? 1 : 2;
      const nextTarget = progression.nextTarget;
      const href = nextTarget?.href ?? localizedPath(locale, `/aprender/${language.slug}`);

      return {
        language,
        total,
        done,
        totalExams,
        passedExams,
        percent,
        isStarted,
        isDone,
        rank,
        nextTarget,
        href,
      };
    })
    .sort((a, b) => a.rank - b.rank);

  const resumeCourse =
    courseRows.find((row) => row.isStarted && row.nextTarget) ??
    courseRows.find((row) => Boolean(row.nextTarget));

  return (
    <>
      <SiteHeader
        username={profile?.user?.username}
        avatarUrl={profile?.user?.avatarUrl}
        currentStreak={profile?.currentStreak ?? null}
        locale={locale}
      />
      <main id="main-content" tabIndex={-1} className="page-shell profile-page">
        <div className="breadcrumbs">
          <Link href={localizedPath(locale)}>{t.home}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{t.profile}</span>
        </div>

        {!profile && !unavailable ? (
          <section className="profile-empty">
            <p className="eyebrow">{t.personal}</p>
            <h1>{t.saveProgress}</h1>
            <p>{t.loginToSee}</p>
            <Link className="primary-button" href={localizedPath(locale, "/login")}>
              {t.login} <span aria-hidden="true">→</span>
            </Link>
          </section>
        ) : profile ? (
          <>
            <section className="profile-banner">
              <div className="profile-identity">
                {profile.user?.avatarUrl ? (
                  <img className="profile-avatar" src={profile.user.avatarUrl} alt="" />
                ) : (
                  <span className="profile-avatar avatar-fallback" aria-hidden="true">
                    {(profile.user?.username ?? "C").slice(0, 1).toUpperCase()}
                  </span>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p className="eyebrow">{t.learningProfile}</p>
                  <h1 style={{ marginBottom: "0.25rem" }}>
                    {profile.user?.username ?? (locale === "es" ? "Estudiante" : "Learner")}
                  </h1>
                  <p style={{ marginBottom: 0, color: "var(--ui-muted)" }}>{t.yourJourney}</p>
                </div>
                <span className="level-chip">{t.level} {profile.level}</span>
              </div>
              <div className="profile-level-bar">
                <div className="profile-global-ascii" aria-hidden="true">
                  <span>{t.overallProgress}:</span>
                  <span>[<span className="ascii-filled">{filledAscii}</span><span className="ascii-empty">{emptyAscii}</span>]</span>
                  <span>{globalPercent}%</span>
                </div>
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-label={t.overallProgress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={globalPercent}
                >
                  <span style={{ width: `${globalPercent}%` }} />
                </div>
              </div>
            </section>

            {profile.user && session.userId && session.token && (
              <ProfileNameEditor
                displayName={profile.user.displayName ?? null}
                providerName={profile.user.defaultDisplayName ?? profile.user.username}
                label={t.profileNameLabel}
                help={t.profileNameHelp}
                saveLabel={t.saveProfileName}
                providerLabel={t.useProviderName}
                savedLabel={t.profileNameSaved}
                errorLabel={t.profileNameError}
              />
            )}

            {unavailable && <div className="notice" role="status">{t.unavailable}</div>}

            <section className="profile-stats" aria-label={t.learningProfile}>
              <article className="profile-stat-card">
                <span>{t.levelLabel}</span>
                <strong>{profile.level}</strong>
              </article>
              <article className="profile-stat-card">
                <span>{t.experience}</span>
                <strong>{profile.xp} XP</strong>
              </article>
              <article className="profile-stat-card">
                <span>{t.streakLabel}</span>
                <strong>{profile.currentStreak} {locale === "es" ? (profile.currentStreak === 1 ? "día" : "días") : (profile.currentStreak === 1 ? "day" : "days")}</strong>
              </article>
              <article className="profile-stat-card">
                <span>{t.lessons.toUpperCase()}</span>
                <strong>{completedCount}<small> / {allLessons.length}</small></strong>
              </article>
            </section>

            {resumeCourse?.nextTarget && (
              <section
                className="profile-resume"
                style={{
                  "--lang-accent-light": resumeCourse.language.color,
                  "--lang-accent-dark": resumeCourse.language.accentDark,
                } as CSSProperties}
              >
                <div>
                  <p className="eyebrow">
                    {t.resumePath} · {resumeCourse.language.name}
                    {resumeCourse.nextTarget.kind === "exam" ? ` · ${t.unitExamLabel}` : ""}
                  </p>
                  <h2>{resumeCourse.nextTarget.title}</h2>
                </div>
                <Link className="primary-button" href={resumeCourse.nextTarget.href}>
                  {t.resume} <span aria-hidden="true">→</span>
                </Link>
              </section>
            )}

            <section className="profile-courses">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{t.resumePath}</p>
                  <h2>{t.progressByLanguage}</h2>
                </div>
              </div>
              <div className="profile-course-grid">
                {courseRows.map(({ language, total, done, totalExams, passedExams, percent, isStarted, isDone, href }) => {
                  const statusLabel = isDone ? t.finishedBadge : isStarted ? t.inProgress : t.notStarted;
                  return (
                    <Link
                      key={language.slug}
                      href={href}
                      className="profile-course-card"
                      style={{
                        "--lang-accent-light": language.color,
                        "--lang-accent-dark": language.accentDark,
                      } as CSSProperties}
                    >
                      <div className="profile-course-top">
                        <span className="language-mark" aria-hidden="true"><LanguageLogo slug={language.slug} /></span>
                        <span className="profile-status-pill">{statusLabel}</span>
                      </div>
                      <strong style={{ color: "var(--ui-heading)", fontFamily: "var(--display)", fontSize: "1.0625rem" }}>
                        {language.name}
                      </strong>
                      <div className="profile-course-meta">
                        <span>{done} {locale === "es" ? "de" : "of"} {total} {t.lessons.toLowerCase()}</span>
                        <span className="course-percent">{percent}%</span>
                      </div>
                      {totalExams > 0 && (
                        <div className="profile-course-meta">
                          <span>{t.unitExamsSummary}</span>
                          <span>{passedExams}/{totalExams}</span>
                        </div>
                      )}
                      <div
                        className="progress-track"
                        role="progressbar"
                        aria-label={`${t.courseProgress}: ${language.name}`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={percent}
                      >
                        <span style={{ width: `${percent}%` }} />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          </>
        ) : (
          <section className="profile-empty">
            <p className="eyebrow">{t.profile}</p>
            <h1>{t.couldNotLoad}</h1>
            <p>{t.backendCheck}</p>
            <Link className="primary-button" href={localizedPath(locale, "/login")}>{t.login}</Link>
          </section>
        )}

        <footer className="page-footer"><span>CodeNexus</span><span>{t.synced}</span></footer>
      </main>
    </>
  );
}
