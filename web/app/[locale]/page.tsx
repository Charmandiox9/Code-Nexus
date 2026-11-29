import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/app/components/site-header";
import { LanguageHero } from "@/app/components/language-hero";
import { CourseCard } from "@/app/components/course-card";
import { getCurriculum, getProfile, SessionExpiredError } from "@/lib/backend";
import { languages } from "@/lib/catalog";
import { readSession } from "@/lib/session";
import { isLocale, localizedPath, messages } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ signin?: string }> };

export default async function HomePage({ params, searchParams }: Props) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const t = messages(locale);
  const query = await searchParams;
  const session = await readSession();
  let concepts: Awaited<ReturnType<typeof getCurriculum>> = [];
  let profile: Awaited<ReturnType<typeof getProfile>> | null = null;
  let apiUnavailable = false;

  try {
    concepts = await getCurriculum();
    if (session.userId && session.token) profile = await getProfile(session.userId, session.token);
  } catch (error) {
    if (!(error instanceof SessionExpiredError)) apiUnavailable = true;
  }

  const completed = new Set(profile?.completedLessons ?? []);
  const orderedLessons = concepts.slice().sort((a, b) => a.orderIndex - b.orderIndex).flatMap((concept) => concept.lessons.slice().sort((a, b) => a.orderIndex - b.orderIndex));
  const resume = languages.map((language) => ({
    language,
    lesson: orderedLessons.find((lesson) => lesson.language?.slug === language.slug && !completed.has(lesson.id)),
  })).find((item) => item.lesson);

  return (
    <>
      <SiteHeader username={profile?.user?.username} avatarUrl={profile?.user?.avatarUrl} locale={locale} />
      <main className="page-shell">
        {apiUnavailable && <div className="notice" role="status">{t.apiError}</div>}
        {query.signin && <div className="notice" role="status">{query.signin === "setup" || query.signin === "not-configured" ? t.githubSetup : query.signin === "google-setup" ? t.googleSetup : t.loginFailed}</div>}
        <LanguageHero locale={locale} />

        {profile && resume?.lesson && <section className="home-resume" aria-label={t.resume}>
          <span className="language-mark" style={{ "--course-accent": resume.language.color } as CSSProperties}>{resume.language.mark}</span>
          <div><small>{t.continue}</small><strong>{resume.lesson.title}</strong><span>{resume.language.name}</span></div>
          <a className="primary-button" href={localizedPath(locale, `/aprender/${resume.language.slug}/${resume.lesson.id}`)}>{t.resume} <span aria-hidden="true">→</span></a>
        </section>}

        <section className="course-section" id="lenguajes" aria-labelledby="courses-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.choosePath}</p>
              <h2 id="courses-title">{t.whatLearn}</h2>
              <p className="section-description">{t.courseDescription}</p>
            </div>
            {profile && <span className="level-chip">{t.level} {profile.level}</span>}
          </div>
          <div className="course-grid">
            {languages.map((language) => {
              const lessons = concepts.flatMap((concept) => concept.lessons).filter((lesson) => lesson.language?.slug === language.slug);
              return <CourseCard key={language.slug} language={language} lessonCount={lessons.length} completeCount={lessons.filter((lesson) => completed.has(lesson.id)).length} locale={locale} />;
            })}
          </div>
        </section>
        <footer className="page-footer"><span>CodeNexus</span><span>{t.footer}</span></footer>
      </main>
    </>
  );
}
