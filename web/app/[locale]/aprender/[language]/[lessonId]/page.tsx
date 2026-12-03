import { createHash } from "node:crypto";
import Link from "next/link";
import { cache } from "react";
import { notFound } from "next/navigation";
import { ConceptVisualizer } from "@/app/components/concept-visualizer";
import { LanguageLogo } from "@/app/components/language-logo";
import { CourseShell } from "@/app/components/course-shell";
import { CodeBlock, RichContent } from "@/app/components/rich-content";
import { LessonOutline } from "@/app/components/lesson-outline";
import { LockedGate } from "@/app/components/locked-gate";
import { ReadingProgress } from "@/app/components/reading-progress";
import { RunnableExample } from "@/app/components/runnable-example";
import { getLessonExamples, getLessonNotes } from "@/lib/lesson-examples";
import { getUnitGuide } from "@/lib/unit-guides";
import { lessonContext } from "@/lib/lesson-context";
import { LessonWorkbench } from "@/app/components/lesson-workbench";
import {
  getCurriculum,
  getLearningProgress,
  getProfile,
  SessionExpiredError,
  type LearningProgress,
} from "@/lib/backend";
import { getLanguage } from "@/lib/catalog";
import { readSession } from "@/lib/session";
import { isLocale, localizedLessonType, localizedPath, messages, type Locale } from "@/lib/i18n";
import { localizeFirstConcept, localizeLesson } from "@/lib/lesson-localization";
import { computeCourseProgression, toUnitExamSlug } from "@/lib/progression";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; language: string; lessonId: string }> };
const loadCourse = cache((languageSlug: string, locale: Locale) => getCurriculum(languageSlug, locale));

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale, language: slug, lessonId } = await params;
  if (!isLocale(rawLocale)) return {};
  const language = getLanguage(slug);
  if (!language) return {};
  try {
    const concepts = await loadCourse(slug, rawLocale);
    const lesson = concepts.flatMap((concept) => concept.lessons).find((item) => item.id === lessonId && item.language?.slug === slug);
    if (!lesson) return {};
    const ordered = concepts.slice().sort((a, b) => a.orderIndex - b.orderIndex)
      .flatMap((concept) => concept.lessons.slice().sort((a, b) => a.orderIndex - b.orderIndex))
      .filter((item) => item.language?.slug === slug);
    const firstFree = ordered[0]?.id === lessonId;
    const localized = localizeLesson(rawLocale, slug, lesson, true);
    return pageMetadata({
      locale: rawLocale,
      path: `/aprender/${slug}/${lessonId}`,
      title: `${localized.title} — ${language.name}`,
      description: rawLocale === "es"
        ? `Aprende ${localized.title} en el curso de ${language.name} con una explicación y práctica interactiva.`
        : `Learn ${localized.title} in the ${language.name} course with a clear explanation and interactive practice.`,
      index: firstFree,
    });
  } catch {
    return {};
  }
}

export default async function LessonPage({ params }: Props) {
  const { locale: rawLocale, language: slug, lessonId } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const t = messages(locale);
  const language = getLanguage(slug);
  if (!language) notFound();
  let concepts: Awaited<ReturnType<typeof getCurriculum>>;
  try { concepts = await loadCourse(slug, locale); } catch { notFound(); }

  const sourceConcept = concepts.find((item) => item.lessons.some((lesson) => lesson.id === lessonId && lesson.language?.slug === slug));
  const sourceLesson = sourceConcept?.lessons.find((item) => item.id === lessonId && item.language?.slug === slug);
  if (!sourceLesson || !sourceConcept) notFound();
  const sourceCourseLessons = concepts
    .slice()
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .flatMap((item) => item.lessons.slice().sort((a, b) => a.orderIndex - b.orderIndex))
    .filter((item) => item.language?.slug === slug);
  const courseLessons = sourceCourseLessons.map((item) => localizeLesson(locale, slug, item, true));
  const lessonIndex = courseLessons.findIndex((item) => item.id === sourceLesson.id);
  const lesson = courseLessons[lessonIndex];
  const localized = new Map(courseLessons.map((entry) => [entry.id, entry]));
  const units = concepts
    .slice()
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .flatMap((unit) => {
      const entries = unit.lessons
        .slice()
        .sort((a, b) => a.orderIndex - b.orderIndex)
        .flatMap((entry) => (localized.has(entry.id) ? [localized.get(entry.id)!] : []));
      return entries.length
        ? [{ ...localizeFirstConcept(locale, slug, unit, true), slug: unit.slug || unit.id, lessons: entries }]
        : [];
    });
  const concept = localizeFirstConcept(locale, slug, sourceConcept, true);
  const previousLesson = courseLessons[lessonIndex - 1];
  const initialCode = lesson.content?.initialCode ?? "";
  const starterRevision = createHash("sha256").update(initialCode).digest("hex").slice(0, 16);
  const isDemo = lesson.type === "DEMO";
  const fallbackContext = [concept.description, getUnitGuide(slug, concept.orderIndex, locale) ?? lessonContext(slug, locale)].filter(Boolean).join("\n\n");
  const unitContext = lesson.content?.context?.trim() ? lesson.content.context : fallbackContext;

  const session = await readSession();
  let profile: Awaited<ReturnType<typeof getProfile>> | null = null;
  let learningProgress: Awaited<ReturnType<typeof getLearningProgress>> | null = null;
  let sessionExpired = false;
  if (session.userId && session.token) {
    const [profileRes, progressRes] = await Promise.allSettled([
      getProfile(session.userId, session.token, session.signInProfile),
      getLearningProgress(session.userId, session.token),
    ]);
    if (profileRes.status === "fulfilled") {
      profile = profileRes.value;
    } else if (profileRes.reason instanceof SessionExpiredError) {
      sessionExpired = true;
    }
    if (progressRes.status === "fulfilled") {
      learningProgress = progressRes.value;
    } else if (progressRes.reason instanceof SessionExpiredError) {
      sessionExpired = true;
    }
  }

  const signedIn = Boolean(profile) && !sessionExpired;
  const effectiveProgress: LearningProgress | null =
    learningProgress ??
    (profile ? { completedLessons: profile.completedLessons, lessonProgress: [], examProgress: [] } : null);
  const progression = computeCourseProgression(slug, locale, units, effectiveProgress, signedIn);

  const isUnlocked = progression.unlockedLessonIds.has(lesson.id);
  const lockReason = progression.getLessonLockReason(lesson.id);

  const unitIndex = units.findIndex((unit) => unit.id === sourceConcept.id);
  const currentUnit = unitIndex >= 0 ? units[unitIndex] : undefined;
  const lessonIdxInUnit = currentUnit ? currentUnit.lessons.findIndex((item) => item.id === lesson.id) : -1;
  const nextLessonInUnit =
    currentUnit && lessonIdxInUnit >= 0 && lessonIdxInUnit + 1 < currentUnit.lessons.length
      ? currentUnit.lessons[lessonIdxInUnit + 1]
      : undefined;
  const nextUnitFirstLesson =
    unitIndex >= 0 && unitIndex + 1 < units.length ? units[unitIndex + 1]?.lessons[0] : undefined;

  let nextHref: string | undefined;
  let nextLabel: string | undefined;
  let nextIsExam = false;
  let nextLocked = false;

  if (nextLessonInUnit) {
    nextHref = localizedPath(locale, `/aprender/${slug}/${nextLessonInUnit.id}`);
    nextLabel = nextLessonInUnit.title;
    nextLocked = !progression.unlockedLessonIds.has(nextLessonInUnit.id);
  } else if (currentUnit?.exam) {
    nextHref = localizedPath(
      locale,
      `/aprender/${slug}/examen/${toUnitExamSlug(slug, currentUnit.slug || currentUnit.id)}`,
    );
    nextLabel = currentUnit.exam.title;
    nextIsExam = true;
    nextLocked = !progression.unlockedExamIds.has(currentUnit.exam.id);
  } else if (nextUnitFirstLesson) {
    nextHref = localizedPath(locale, `/aprender/${slug}/${nextUnitFirstLesson.id}`);
    nextLabel = nextUnitFirstLesson.title;
    nextLocked = !progression.unlockedLessonIds.has(nextUnitFirstLesson.id);
  }

  const es = locale === "es";
  const contentExamples = lesson.content?.examples?.length
    ? lesson.content.examples.map((item) => ({
        id: item.id,
        title: item.title,
        explanation: item.explanation,
        code: item.code,
        expected: item.expectedOutput,
        previewHtml: item.previewHtml,
      }))
    : null;
  const examples = contentExamples ?? getLessonExamples(slug, sourceLesson, sourceConcept.lessons, locale);
  const notes = getLessonNotes(slug, sourceLesson, locale);
  const comparisonContent = lesson.content?.comparison?.trim() ? lesson.content.comparison : notes;
  const practiceTitle = isDemo ? (es ? "Demostración guiada" : "Guided demo") : (es ? "Ejercicio" : "Exercise");
  const sections = [
    { id: "concepto", title: es ? "El concepto" : "The concept" },
    ...examples.map((example) => ({ id: "ejemplo-" + example.id, title: example.title })),
    ...(comparisonContent ? [{ id: "comparacion", title: t.comparisonHeading }] : []),
    { id: "practica", title: practiceTitle },
  ];
  const completed = progression.completedLessonIds.has(lesson.id);
  const courseHref = localizedPath(locale, `/aprender/${slug}`);
  const shellUnits = units.map((unit) => ({
    id: unit.id,
    slug: unit.slug,
    title: unit.title,
    lessons: unit.lessons.map((item) => ({
      id: item.id,
      title: item.title,
      xpReward: item.xpReward,
      exerciseCount: item.content?.exercises?.length ?? 1,
    })),
    exam: unit.exam
      ? { id: unit.exam.id, title: unit.exam.title, xpReward: unit.exam.xpReward }
      : null,
  }));

  return (
    <CourseShell
      language={language}
      locale={locale}
      units={shellUnits}
      completedLessons={[...progression.completedLessonIds]}
      unlockedLessonIds={[...progression.unlockedLessonIds]}
      passedExercisesByLesson={progression.passedExercisesByLesson}
      unlockedExamIds={[...progression.unlockedExamIds]}
      passedExamIds={[...progression.passedExamIds]}
      activeLessonId={lesson.id}
      nextLessonId={progression.nextTarget?.kind === "lesson" ? progression.nextTarget.id : undefined}
      username={profile?.user?.username}
      avatarUrl={profile?.user?.avatarUrl}
    >
      <ReadingProgress targetId="main-content" label={es ? "Progreso de lectura" : "Reading progress"} />
      {!isUnlocked ? (
        <>
          <div className="lesson-reading-page" style={{ paddingBottom: 0 }}>
            <div className="breadcrumbs">
              <Link href={localizedPath(locale)}>{t.languages}</Link><span aria-hidden="true">/</span>
              <Link href={courseHref}>{language.name}</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{lesson.title}</span>
            </div>
          </div>
          <LockedGate
            locale={locale}
            kind="lesson"
            title={lesson.title}
            reason={lockReason ?? { kind: "login", targetHref: localizedPath(locale, "/login") }}
            courseHref={courseHref}
            signedIn={signedIn}
          />
        </>
      ) : (
        <div className="lesson-reading-page">
          <div className="breadcrumbs">
            <Link href={localizedPath(locale)}>{t.languages}</Link><span aria-hidden="true">/</span>
            <Link href={courseHref}>{language.name}</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{lesson.title}</span>
          </div>

          <div className="lesson-reading-grid">
            <div className="learning-main">
              <article className="lesson-article">
                <header className="reading-header">
                  <div className="lesson-kicker">
                    <span className="language-mark" aria-hidden="true"><LanguageLogo slug={language.slug} /></span>
                    <span>{es ? "Lección" : "Lesson"} {lessonIndex + 1} / {courseLessons.length}</span>
                    <span>·</span>
                    <span>{concept.title}</span>
                  </div>
                  <h1>{lesson.title}</h1>
                  <div className="lesson-meta">
                    <span>{t.readingTime}</span>
                    <span>·</span>
                    <span>{localizedLessonType(lesson.type, locale)}</span>
                    <span>·</span>
                    <span>+{lesson.xpReward} XP</span>
                    {completed && <span className="practice-completed">✓ {t.completedWord}</span>}
                  </div>
                  <a href="#practica" className="reading-practice-link">{t.quickJump} ↓</a>
                </header>

                {locale === "en" && (lesson === sourceLesson || Boolean(lesson.content?.exercises?.length)) && (
                  <div className="notice" role="status">{t.contentPartial}</div>
                )}

                <ConceptVisualizer
                  language={language}
                  sampleCode={examples[0]?.code || initialCode}
                  expectedOutput={examples[0]?.expected ?? lesson.content?.expectedOutput}
                  locale={locale}
                />

                <section className="reading-section" id="concepto">
                  <h2>{sections[0].title}</h2>
                  {lesson.content?.theory && <RichContent source={lesson.content.theory} />}
                  {unitContext && (
                    <aside className="reading-tip">
                      <h3>{t.contextHeading}</h3>
                      <RichContent source={unitContext} />
                    </aside>
                  )}
                </section>

                {examples.map((example, index) => (
                  <section className="reading-section" key={example.id} id={"ejemplo-" + example.id}>
                    <p className="eyebrow">{es ? "Ejemplo" : "Example"} {index + 1}</p>
                    <h2>{example.title}</h2>
                    {example.explanation && <RichContent source={example.explanation} />}
                    <RunnableExample lessonId={lesson.id} exampleId={example.id} language={slug} locale={locale} expected={example.expected} code={example.code} previewHtml={example.previewHtml}>
                      <CodeBlock code={example.code} language={slug} />
                    </RunnableExample>
                  </section>
                ))}

                {comparisonContent && (
                  <section className="reading-section" id="comparacion">
                    <h2>{t.comparisonHeading}</h2>
                    <RichContent source={comparisonContent} />
                  </section>
                )}

                <section className="reading-practice" id="practica">
                  <header>
                    <div>
                      <p className="eyebrow">{es ? "Hora de practicar" : "Time to practice"}</p>
                      <h2>{practiceTitle}</h2>
                    </div>
                    {completed && <span className="practice-completed">✓ {t.completedWord}</span>}
                  </header>
                  <LessonWorkbench
                    key={lesson.id + ":" + starterRevision + ":" + (profile?.user?.id ?? "guest")}
                    language={slug}
                    languageName={language.name}
                    lessonId={lesson.id}
                    accountId={profile?.user?.id ?? undefined}
                    title={lesson.title}
                    initialCode={initialCode}
                    starterRevision={starterRevision}
                    isDemo={isDemo}
                    expectedOutput={lesson.content?.expectedOutput ?? null}
                    previewHtml={lesson.content?.previewHtml ?? null}
                    labFiles={lesson.content?.labFiles}
                    exercises={lesson.content?.exercises}
                    initialPassedExercises={progression.passedExercisesByLesson[lesson.id] ?? []}
                    fallbackPrompt={lesson.content?.instructions ?? t.fallbackInstruction}
                    nextHref={nextHref}
                    nextLabel={nextLabel}
                    nextIsExam={nextIsExam}
                    signedIn={signedIn}
                    locale={locale}
                  />
                </section>
              </article>

              <nav className="lesson-pagination" aria-label={t.toc}>
                {previousLesson ? (
                  <Link href={localizedPath(locale, `/aprender/${slug}/${previousLesson.id}`)}>
                    <span>{t.previous}</span>
                    <strong>{previousLesson.title}</strong>
                  </Link>
                ) : (
                  <span className="pagination-placeholder">{t.firstInPath}</span>
                )}
                {nextHref && nextLabel ? (
                  <Link className="pagination-next" href={nextHref}>
                    <span>{nextIsExam ? t.unitExamLabel : t.next}</span>
                    <strong>{nextLabel}</strong>
                    {nextLocked && (
                      <span
                        className="pagination-lock-hint"
                        style={{ fontSize: "0.75rem", color: "var(--ui-muted)" }}
                      >
                        {t.lessonLockedNotice}
                      </span>
                    )}
                  </Link>
                ) : (
                  <Link className="pagination-next" href={courseHref}>
                    <span>{t.routeComplete}</span>
                    <strong>{t.backCourse}</strong>
                  </Link>
                )}
              </nav>
            </div>

            <LessonOutline sections={sections} label={es ? "En esta lección" : "In this lesson"} />
          </div>
        </div>
      )}
    </CourseShell>
  );
}
