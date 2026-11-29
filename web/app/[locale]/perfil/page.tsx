import Link from "next/link";
import { SiteHeader } from "@/app/components/site-header";
import { getCurriculum, getProfile, SessionExpiredError } from "@/lib/backend";
import { localizeLesson } from "@/lib/lesson-localization";
import { languages } from "@/lib/catalog";
import { readSession } from "@/lib/session";
import { isLocale, localizedPath, messages, type Locale } from "@/lib/i18n";

export default async function ProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const locale: Locale = rawLocale;
  const t = messages(locale);
  const session = await readSession();
  let profile: Awaited<ReturnType<typeof getProfile>> | null = null;
  let concepts: Awaited<ReturnType<typeof getCurriculum>> = [];
  let unavailable = false;
  if (session.userId && session.token) {
    try { profile = await getProfile(session.userId, session.token); } catch (error) { unavailable = !(error instanceof SessionExpiredError); }
    try { concepts = await getCurriculum(); } catch { unavailable = true; }
  }
  const completed = new Set(profile?.completedLessons ?? []);
  const allLessons = concepts.flatMap((concept) => concept.lessons);
  const orderedLessons = concepts.slice().sort((a, b) => a.orderIndex - b.orderIndex)
    .flatMap((unit) => unit.lessons.slice().sort((a, b) => a.orderIndex - b.orderIndex));
  const startedLanguages = new Set(orderedLessons.filter((lesson) => completed.has(lesson.id)).map((lesson) => lesson.language?.slug));
  const resume = orderedLessons.find((lesson) => !completed.has(lesson.id) && startedLanguages.has(lesson.language?.slug))
    ?? orderedLessons.find((lesson) => !completed.has(lesson.id));
  const resumeSlug = resume?.language?.slug;
  const resumeTitle = resume && resumeSlug
    ? localizeLesson(locale, resumeSlug, resume).title
    : undefined;
  const completedCount = allLessons.filter((lesson) => completed.has(lesson.id)).length;
  return <>
    <SiteHeader username={profile?.user?.username} avatarUrl={profile?.user?.avatarUrl} locale={locale} />
    <main className="page-shell profile-page">
      <div className="breadcrumbs"><Link href={localizedPath(locale)}>{t.home}</Link><span aria-hidden="true">/</span><span aria-current="page">{t.profile}</span></div>
      {!profile && !unavailable ? <section className="profile-empty"><p className="eyebrow">{t.personal}</p><h1>{t.saveProgress}</h1><p>{t.loginToSee}</p><Link className="primary-button" href={localizedPath(locale, "/login")}>{t.login} <span aria-hidden="true">→</span></Link></section> : profile ? <>
        <section className="profile-heading">
          {profile.user?.avatarUrl ? <img className="profile-avatar" src={profile.user.avatarUrl} alt="" /> : <span className="profile-avatar avatar-fallback" aria-hidden="true">{(profile.user?.username ?? "C").slice(0, 1).toUpperCase()}</span>}
          <div><p className="eyebrow">{t.learningProfile}</p><h1>{profile.user?.username ?? (locale === "es" ? "Estudiante" : "Learner")}</h1><p>{t.yourJourney}</p></div>
        </section>
        {unavailable && <div className="notice" role="status">{t.unavailable}</div>}
        <section className="profile-stats" aria-label={t.learningProfile}>
          <article><span>{t.levelLabel}</span><strong>{profile.level}</strong></article><article><span>{t.experience}</span><strong>{profile.xp} XP</strong></article><article><span>{t.streakLabel}</span><strong>{profile.currentStreak} {t.streak.split(" ")[0]}</strong></article><article><span>{t.lessons.toUpperCase()}</span><strong>{completedCount}<small> / {allLessons.length}</small></strong></article>
        </section>
        {resume?.language && <section className="profile-resume">
          <div><p className="eyebrow">{t.resumePath} · {resume.language.name ?? resume.language.slug}</p><h2>{resumeTitle}</h2></div>
          <Link className="primary-button" href={localizedPath(locale, "/aprender/" + resume.language.slug + "/" + resume.id)}>{t.resume} <span aria-hidden="true">→</span></Link>
        </section>}
        <section className="profile-courses"><div className="section-heading"><div><p className="eyebrow">{t.resumePath}</p><h2>{t.progressByLanguage}</h2></div></div><div className="profile-course-list">{languages.map((language) => {
          const lessons = allLessons.filter((lesson) => lesson.language?.slug === language.slug);
          const done = lessons.filter((lesson) => completed.has(lesson.id)).length;
          const percent = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
          return <Link href={localizedPath(locale, `/aprender/${language.slug}`)} className="profile-course" key={language.slug}><span className="language-mark">{language.mark}</span><span className="profile-course-title"><strong>{language.name}</strong><span>{done} {locale === "es" ? "de" : "of"} {lessons.length} {t.lessons.toLowerCase()}</span></span><span className="profile-course-track progress-track" role="progressbar" aria-label={`${t.courseProgress}: ${language.name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><span style={{ width: `${percent}%` }} /></span><span className="course-percent">{percent}%</span><span aria-hidden="true">→</span></Link>;
        })}</div></section>
      </> : <section className="profile-empty"><p className="eyebrow">{t.profile}</p><h1>{t.couldNotLoad}</h1><p>{t.backendCheck}</p><Link className="primary-button" href={localizedPath(locale, "/login")}>{t.login}</Link></section>}
      <footer className="page-footer"><span>CodeNexus</span><span>{t.synced}</span></footer>
    </main>
  </>;
}
