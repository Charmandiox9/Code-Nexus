import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { CodeBlock, RichContent } from "@/app/components/rich-content";
import { examples, exampleWalkthroughs } from "@/lib/language-examples";
import { CourseNavigator } from "@/app/components/course-navigator";
import { SiteHeader } from "@/app/components/site-header";
import { getCurriculum, getProfile, SessionExpiredError } from "@/lib/backend";
import { englishLanguageSummary, getLanguage } from "@/lib/catalog";
import { readSession } from "@/lib/session";
import { isLocale, localizedPath, messages, type Locale } from "@/lib/i18n";
import { localizeFirstConcept, localizeLesson } from "@/lib/lesson-localization";

type Props = { params: Promise<{ locale: string; language: string }> };

export default async function CoursePage({ params }: Props) {
  const { locale: rawLocale, language: slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const t = messages(locale);
  const language = getLanguage(slug);
  if (!language) notFound();

  let concepts: Awaited<ReturnType<typeof getCurriculum>>;
  try {
    concepts = await getCurriculum();
  } catch {
    return <main className="page-shell"><div className="notice">{t.courseError}</div><Link className="text-link" href={localizedPath(locale)}>{t.backRoute}</Link></main>;
  }

  const sourceCourseConcepts = concepts
    .map((concept) => ({ ...concept, lessons: concept.lessons.filter((lesson) => lesson.language?.slug === slug).sort((a, b) => a.orderIndex - b.orderIndex) }))
    .filter((concept) => concept.lessons.length > 0)
    .sort((a, b) => a.orderIndex - b.orderIndex);
  const sourceLessons = sourceCourseConcepts.flatMap((concept) => concept.lessons);
  const lessons = sourceLessons.map((lesson) => localizeLesson(locale, slug, lesson));
  const localizedLessons = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const courseConcepts = sourceCourseConcepts.map((concept) => ({
    ...localizeFirstConcept(locale, slug, concept),
    lessons: concept.lessons.map((lesson) => localizedLessons.get(lesson.id) ?? lesson),
  }));
  const session = await readSession();
  let profile: Awaited<ReturnType<typeof getProfile>> | null = null;
  let sessionExpired = false;
  let profileUnavailable = false;
  if (session.userId && session.token) {
    try { profile = await getProfile(session.userId, session.token); } catch (error) {
      sessionExpired = error instanceof SessionExpiredError;
      profileUnavailable = !sessionExpired;
    }
  }
  const completed = new Set(profile?.completedLessons ?? []);
  const nextLesson = lessons.find((lesson) => !completed.has(lesson.id));
  const exampleKey = slug as keyof typeof examples;
  const example = examples[exampleKey];
  const doneCount = lessons.filter((lesson) => completed.has(lesson.id)).length;

  return (
    <>
      <SiteHeader username={profile?.user?.username} avatarUrl={profile?.user?.avatarUrl} locale={locale} />
      <main className="page-shell course-page">
        <div className="breadcrumbs"><Link href={localizedPath(locale)}>{t.myRoute}</Link><span aria-hidden="true">/</span><span>{language.name}</span></div>
        <section className="course-intro" style={{ "--course-accent": language.color } as CSSProperties}>
          <span className="language-mark large-mark">{language.mark}</span>
          <div className="course-intro-copy">
            <p className="eyebrow">{t.nextRoute}</p>
            <h1>{locale === "es" ? `Aprende ${language.name}, ${t.learnOne}` : `Learn ${language.name}, ${t.learnOne}`}</h1>
            <p>{locale === "es" ? language.summary : englishLanguageSummary(slug)} {t.coursePitch}</p>
            <span className="course-duration">≈ {lessons.length * 5} {t.totalMinutes}</span>
          </div>
          <div className="course-progress-card">
            <strong>{doneCount}<span> / {lessons.length}</span></strong>
            <span>{t.completed}</span>
            <div className="progress-track"><span style={{ width: `${lessons.length ? (doneCount / lessons.length) * 100 : 0}%` }} /></div>
          </div>
        </section>

        {locale === "en" && <div className="notice" role="status">{t.contentPartial}</div>}
        {profileUnavailable && <div className="notice" role="status">{t.unavailable}</div>}

        {nextLesson ? <div className="continue-callout"><span className="continue-icon" aria-hidden="true">→</span><div><small>{doneCount ? t.continueHere : t.firstLesson}</small><strong>{nextLesson.title}</strong></div><Link href={localizedPath(locale, `/aprender/${slug}/${nextLesson.id}`)}>{t.continueButton} <span aria-hidden="true">→</span></Link></div> : lessons.length > 0 ? <div className="continue-callout course-finished"><span className="continue-icon" aria-hidden="true">✓</span><div><small>{t.routeDone}</small><strong>{t.finished} {language.name}.</strong></div><Link href={localizedPath(locale, "/perfil")}>{t.viewProfile} <span aria-hidden="true">→</span></Link></div> : null}
        {!profile && (!session.userId || sessionExpired) && <div className="signin-callout"><span>{t.syncProgress}</span><Link href={localizedPath(locale, "/login")}>{t.courseLogin} <span aria-hidden="true">→</span></Link></div>}

        <section className="path-section" aria-labelledby="path-title">
          <div className="section-heading compact-heading">
            <div><p className="eyebrow">{t.simpleToPractice}</p><h2 id="path-title">{t.coursePath} {language.name}</h2></div>
          </div>
          <CourseNavigator
            languageSlug={slug}
            languageName={language.name}
            locale={locale}
            units={courseConcepts.map((concept) => ({ ...concept, slug: concept.slug || concept.id }))}
            completedLessons={[...completed]}
            nextLessonId={nextLesson?.id}
          />
        </section>
        {example && <section className="course-worked-example">
          <div><h2>{locale === "es" ? "Un ejemplo explicado" : "A worked example"}</h2>
          <RichContent source={exampleWalkthroughs[exampleKey][locale === "es" ? 0 : 1]} /></div>
          <figure className="hero-terminal"><figcaption>{example.file}</figcaption>
          <CodeBlock code={example.code} language={slug} /><div className="hero-output">{example.output}</div></figure>
        </section>}
        <footer className="page-footer"><span>CodeNexus</span><span>{t.noCertificates}</span></footer>
      </main>
    </>
  );
}
