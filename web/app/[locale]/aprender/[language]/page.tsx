import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock, RichContent } from "@/app/components/rich-content";
import { examples, exampleWalkthroughs } from "@/lib/language-examples";
import { CourseNavigator } from "@/app/components/course-navigator";
import { CourseShell } from "@/app/components/course-shell";
import { LanguageCourseHero } from "@/app/components/language-course-hero";
import {
  getCurriculum,
  getLearningProgress,
  getProfile,
  SessionExpiredError,
  type LearningProgress,
} from "@/lib/backend";
import { getLanguage } from "@/lib/catalog";
import { readSession } from "@/lib/session";
import { isLocale, localizedPath, messages, type Locale } from "@/lib/i18n";
import { localizeFirstConcept, localizeLesson } from "@/lib/lesson-localization";
import { computeCourseProgression } from "@/lib/progression";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; language: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale, language: slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const language = getLanguage(slug);
  if (!language) return {};
  const name = language.name;
  return pageMetadata({
    locale: rawLocale,
    path: `/aprender/${slug}`,
    title: rawLocale === "es" ? `Curso de ${name}: aprende con práctica` : `${name} course: learn by practicing`,
    description: rawLocale === "es"
      ? `Aprende ${name} paso a paso con conceptos claros, ejemplos ejecutables y ejercicios interactivos.`
      : `Learn ${name} step by step with clear concepts, runnable examples, and interactive exercises.`,
  });
}

export default async function CoursePage({ params }: Props) {
  const { locale: rawLocale, language: slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const t = messages(locale);
  const language = getLanguage(slug);
  if (!language) notFound();

  let concepts: Awaited<ReturnType<typeof getCurriculum>>;
  try {
    concepts = await getCurriculum(slug, locale);
  } catch {
    return (
      <main id="main-content" tabIndex={-1} className="page-shell">
        <div className="notice">{t.courseError}</div>
        <Link className="text-link" href={localizedPath(locale)}>{t.backRoute}</Link>
      </main>
    );
  }

  const sourceCourseConcepts = concepts
    .map((concept) => ({ ...concept, lessons: concept.lessons.filter((lesson) => lesson.language?.slug === slug).sort((a, b) => a.orderIndex - b.orderIndex) }))
    .filter((concept) => concept.lessons.length > 0)
    .sort((a, b) => a.orderIndex - b.orderIndex);
  const sourceLessons = sourceCourseConcepts.flatMap((concept) => concept.lessons);
  const lessons = sourceLessons.map((lesson) => localizeLesson(locale, slug, lesson, true));
  const localizedLessons = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const courseConcepts = sourceCourseConcepts.map((concept) => ({
    ...localizeFirstConcept(locale, slug, concept, true),
    slug: concept.slug || concept.id,
    lessons: concept.lessons.map((lesson) => localizedLessons.get(lesson.id) ?? lesson),
  }));
  const session = await readSession();
  let profile: Awaited<ReturnType<typeof getProfile>> | null = null;
  let learningProgress: Awaited<ReturnType<typeof getLearningProgress>> | null = null;
  let sessionExpired = false;
  let profileUnavailable = false;
  if (session.userId && session.token) {
    const [profileRes, progressRes] = await Promise.allSettled([
      getProfile(session.userId, session.token, session.signInProfile),
      getLearningProgress(session.userId, session.token),
    ]);
    if (profileRes.status === "fulfilled") {
      profile = profileRes.value;
    } else if (profileRes.reason instanceof SessionExpiredError) {
      sessionExpired = true;
    } else {
      profileUnavailable = true;
    }
    if (progressRes.status === "fulfilled") {
      learningProgress = progressRes.value;
    } else if (progressRes.reason instanceof SessionExpiredError) {
      sessionExpired = true;
    } else if (profile) {
      profileUnavailable = true;
    }
  }
  const signedIn = Boolean(profile) && !sessionExpired;
  const effectiveProgress: LearningProgress | null =
    learningProgress ??
    (profile ? { completedLessons: profile.completedLessons, lessonProgress: [], examProgress: [] } : null);
  const progression = computeCourseProgression(slug, locale, courseConcepts, effectiveProgress, signedIn);

  const completed = progression.completedLessonIds;
  const nextTarget = progression.nextTarget;
  const nextLessonId = nextTarget?.kind === "lesson" ? nextTarget.id : undefined;
  const exampleKey = slug as keyof typeof examples;
  const example = examples[exampleKey];
  const doneCount = lessons.filter((lesson) => completed.has(lesson.id)).length;
  const examCount = courseConcepts.filter((concept) => Boolean(concept.exam)).length;
  const isFinished = lessons.length > 0 && !nextTarget;
  const showGuestCallout = !profile && (!session.userId || sessionExpired);
  const hasCallouts = locale === "en" || profileUnavailable || Boolean(nextTarget) || isFinished || showGuestCallout;
  const navigatorUnits = courseConcepts.map((concept) => ({
    ...concept,
    slug: concept.slug || concept.id,
    lessons: concept.lessons.map((lesson) => ({
      ...lesson,
      exerciseCount: lesson.content?.exercises?.length ?? 1,
    })),
    exam: concept.exam
      ? { id: concept.exam.id, title: concept.exam.title, xpReward: concept.exam.xpReward }
      : null,
  }));
  const steps = [
    { num: "01", icon: "§", title: t.step1Title, desc: t.step1Desc },
    { num: "02", icon: "▶", title: t.step2Title, desc: t.step2Desc },
    { num: "03", icon: "</>", title: t.step3Title, desc: t.step3Desc },
  ];

  return (
    <CourseShell
      language={language}
      locale={locale}
      units={navigatorUnits}
      completedLessons={[...completed]}
      unlockedLessonIds={[...progression.unlockedLessonIds]}
      passedExercisesByLesson={progression.passedExercisesByLesson}
      unlockedExamIds={[...progression.unlockedExamIds]}
      passedExamIds={[...progression.passedExamIds]}
      nextLessonId={nextLessonId}
      username={profile?.user?.username}
      avatarUrl={profile?.user?.avatarUrl}
    >
      <LanguageCourseHero
        language={language}
        locale={locale}
        lessonCount={lessons.length}
        doneCount={doneCount}
        examCount={examCount}
        nextLessonHref={nextTarget?.href}
        isFinished={isFinished}
      />

      {hasCallouts && (
        <div className="course-syllabus-wrap">
          {locale === "en" && <div className="notice" role="status">{t.contentPartial}</div>}
          {profileUnavailable && <div className="notice" role="status">{t.unavailable}</div>}

          {nextTarget ? (
            <div className="continue-callout">
              <span className="continue-icon" aria-hidden="true">
                {nextTarget.kind === "exam" ? "★" : "→"}
              </span>
              <div>
                <small>
                  {nextTarget.kind === "exam"
                    ? t.unitExamLabel
                    : doneCount
                      ? t.continueHere
                      : t.firstLesson}
                </small>
                <strong>{nextTarget.title}</strong>
              </div>
              <Link href={nextTarget.href}>
                {t.continueButton} <span aria-hidden="true">→</span>
              </Link>
            </div>
          ) : isFinished ? (
            <div className="continue-callout course-finished">
              <span className="continue-icon" aria-hidden="true">✓</span>
              <div>
                <small>{t.routeDone}</small>
                <strong>{t.finished} {language.name}.</strong>
              </div>
              <Link href={localizedPath(locale, "/perfil")}>
                {t.viewProfile} <span aria-hidden="true">→</span>
              </Link>
            </div>
          ) : null}

          {showGuestCallout && (
            <div className="signin-callout">
              <span>{t.syncProgress}</span>
              <Link href={localizedPath(locale, "/login")}>
                {t.courseLogin} <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>
      )}

      <section className="course-band" id="como-funciona" aria-labelledby="how-it-works-title">
        <div className="course-band-inner">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.howItWorksEyebrow}</p>
              <h2 id="how-it-works-title">{t.howItWorksTitle}</h2>
            </div>
          </div>

          <div className="how-steps">
            {steps.map((step) => (
              <article className="how-step" key={step.num}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span className="how-icon" aria-hidden="true">{step.icon}</span>
                  <span className="how-num">{step.num}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>

          {example && (
            <div className="course-worked-example" style={{ marginTop: "2rem" }}>
              <div>
                <h3>{locale === "es" ? "Un ejemplo explicado" : "A worked example"}</h3>
                <RichContent source={exampleWalkthroughs[exampleKey][locale === "es" ? 0 : 1]} />
              </div>
              <figure className="hero-terminal">
                <figcaption className="hero-terminal-bar">
                  <span>{example.file}</span>
                  <span className="hero-runtime-badge">{language.runtime}</span>
                </figcaption>
                <CodeBlock code={example.code} language={slug} />
                <div className="hero-output">{example.output}</div>
              </figure>
            </div>
          )}
        </div>
      </section>

      <section className="course-syllabus-wrap" id="temario" aria-labelledby="path-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t.simpleToPractice}</p>
            <h2 id="path-title">{`${t.coursePath} ${language.name}`}</h2>
          </div>
        </div>
        <CourseNavigator
          languageSlug={slug}
          languageName={language.name}
          locale={locale}
          units={navigatorUnits}
          completedLessons={[...completed]}
          unlockedLessonIds={[...progression.unlockedLessonIds]}
          passedExercisesByLesson={progression.passedExercisesByLesson}
          unlockedExamIds={[...progression.unlockedExamIds]}
          passedExamIds={[...progression.passedExamIds]}
          nextLessonId={nextLessonId}
          showSidebar={false}
        />
      </section>

      <div className="course-syllabus-wrap">
        <footer className="page-footer">
          <span>CodeNexus</span>
        </footer>
      </div>
    </CourseShell>
  );
}
