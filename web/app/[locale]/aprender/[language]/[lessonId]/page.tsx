import { createHash } from "node:crypto";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/app/components/site-header";
import { LearningSidebar } from "@/app/components/learning-sidebar";
import { CodeBlock, RichContent } from "@/app/components/rich-content";
import { LessonOutline } from "@/app/components/lesson-outline";
import { RunnableExample } from "@/app/components/runnable-example";
import { getLessonExamples, getLessonNotes } from "@/lib/lesson-examples";
import { getUnitGuide } from "@/lib/unit-guides";
import { lessonContext } from "@/lib/lesson-context";
import { LessonWorkbench } from "@/app/components/lesson-workbench";
import { getCurriculum, getProfile, SessionExpiredError } from "@/lib/backend";
import { getLanguage } from "@/lib/catalog";
import { readSession } from "@/lib/session";
import { isLocale, localizedLessonType, localizedPath, messages, type Locale } from "@/lib/i18n";
import { localizeFirstConcept, localizeLesson } from "@/lib/lesson-localization";

type Props = { params: Promise<{ locale: string; language: string; lessonId: string }> };

export default async function LessonPage({ params }: Props) {
  const { locale: rawLocale, language: slug, lessonId } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const t = messages(locale);
  const language = getLanguage(slug);
  if (!language) notFound();
  let concepts: Awaited<ReturnType<typeof getCurriculum>>;
  try { concepts = await getCurriculum(); } catch { notFound(); }

  const sourceConcept = concepts.find((item) => item.lessons.some((lesson) => lesson.id === lessonId && lesson.language?.slug === slug));
  const sourceLesson = sourceConcept?.lessons.find((item) => item.id === lessonId && item.language?.slug === slug);
  if (!sourceLesson || !sourceConcept) notFound();
  const sourceCourseLessons = concepts
    .slice()
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .flatMap((item) => item.lessons.slice().sort((a, b) => a.orderIndex - b.orderIndex))
    .filter((item) => item.language?.slug === slug);
  const courseLessons = sourceCourseLessons.map((item) => localizeLesson(locale, slug, item));
  const lessonIndex = courseLessons.findIndex((item) => item.id === sourceLesson.id);
  const lesson = courseLessons[lessonIndex];
  const localized = new Map(courseLessons.map((entry) => [entry.id, entry]));
  const units = concepts.slice().sort((a, b) => a.orderIndex - b.orderIndex).flatMap((unit) => {
    const entries = unit.lessons.slice().sort((a, b) => a.orderIndex - b.orderIndex)
      .flatMap((entry) => localized.has(entry.id) ? [localized.get(entry.id)!] : []);
    return entries.length ? [{ ...localizeFirstConcept(locale, slug, unit), lessons: entries }] : [];
  });
  const concept = localizeFirstConcept(locale, slug, sourceConcept);
  const previousLesson = courseLessons[lessonIndex - 1];
  const nextLesson = courseLessons[lessonIndex + 1];
  const initialCode = lesson.content?.initialCode ?? "";
  const starterRevision = createHash("sha256").update(initialCode).digest("hex").slice(0, 16);
  const isDemo = lesson.type === "DEMO";
  const context = [concept.description, getUnitGuide(slug, concept.orderIndex, locale) ?? lessonContext(slug, locale)].filter(Boolean).join("\n\n");

  const session = await readSession();
  let profile: Awaited<ReturnType<typeof getProfile>> | null = null;
  let sessionExpired = false;
  if (session.userId && session.token) {
    try { profile = await getProfile(session.userId, session.token); } catch (error) { sessionExpired = error instanceof SessionExpiredError; }
  }

  const es = locale === "es";
  const examples = getLessonExamples(slug, sourceLesson, sourceConcept.lessons, locale);
  const notes = getLessonNotes(slug, sourceLesson, locale);
  const practiceTitle = isDemo ? (es ? "Demostración guiada" : "Guided demo") : (es ? "Ejercicio" : "Exercise");
  const sections = [
    { id: "concepto", title: es ? "El concepto" : "The concept" },
    ...examples.map((example) => ({ id: "ejemplo-" + example.id, title: example.title })),
    ...(notes ? [{ id: "comparacion", title: es ? "Cuándo usar cada opción" : "When to use each option" }] : []),
    { id: "practica", title: practiceTitle },
  ];
  const completed = profile?.completedLessons.includes(lesson.id);

  return (
    <>
      <SiteHeader username={profile?.user?.username} avatarUrl={profile?.user?.avatarUrl} locale={locale} />
      <main className="page-shell lesson-page reading-page">
        <div className="breadcrumbs">
          <Link href={localizedPath(locale)}>{t.languages}</Link><span aria-hidden="true">/</span>
          <Link href={localizedPath(locale, `/aprender/${slug}`)}>{language.name}</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{lesson.title}</span>
        </div>
        <div className="learning-frame reading-frame">
          <LearningSidebar slug={slug} name={language.name} units={units} completed={profile?.completedLessons ?? []} active={lesson.id} locale={locale} />
          <LessonOutline sections={sections} label={es ? "En esta lección" : "In this lesson"} />
          <div className="learning-main">
            <article className="lesson-reading reading-article">
              <header className="reading-header">
                <div className="lesson-position">
                  <span>{concept.title}</span>
                  <span>{es ? "Lección" : "Lesson"} {lessonIndex + 1} / {courseLessons.length}</span>
                </div>
                <h1>{lesson.title}</h1>
                <p className="lesson-type">{localizedLessonType(lesson.type, locale)} <span>·</span> +{lesson.xpReward} XP</p>
                <a href="#practica" className="reading-practice-link">{es ? "Ir a la práctica" : "Go to practice"} ↓</a>
              </header>
              {locale === "en" && lesson === sourceLesson && <div className="notice" role="status">{t.contentPartial}</div>}
              <section className="reading-section" id="concepto">
                <h2>{sections[0].title}</h2>
                {lesson.content?.theory && <RichContent source={lesson.content.theory} />}
                {context && <aside className="reading-tip">
                  <h3>{es ? "En esta unidad" : "In this unit"}</h3>
                  <RichContent source={context} />
                </aside>}
              </section>
              {examples.map((example, index) => (
                <section className="reading-section" key={example.id} id={"ejemplo-" + example.id}>
                  <p className="eyebrow">{es ? "Ejemplo" : "Example"} {index + 1}</p>
                  <h2>{example.title}</h2>
                  {example.explanation && <RichContent source={example.explanation} />}
                  <RunnableExample lessonId={lesson.id} exampleId={example.id} language={slug} locale={locale} expected={example.expected}>
                    <CodeBlock code={example.code} language={slug} />
                  </RunnableExample>
                </section>
              ))}
              {notes && <section className="reading-section" id="comparacion">
                <h2>{es ? "Cuándo usar cada opción" : "When to use each option"}</h2>
                <RichContent source={notes} />
              </section>}
              <section className="reading-practice" id="practica">
                <header>
                  <div><p className="eyebrow">{es ? "Hora de practicar" : "Time to practice"}</p><h2>{practiceTitle}</h2></div>
                  {completed && <span className="practice-completed">✓ {t.completedWord}</span>}
                </header>
                <RichContent source={lesson.content?.instructions ?? t.fallbackInstruction} />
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
                  signedIn={Boolean(profile) && !sessionExpired}
                  locale={locale}
                />
              </section>
            </article>
            <nav className="lesson-pagination" aria-label={t.toc}>
              {previousLesson ? <Link href={localizedPath(locale, `/aprender/${slug}/${previousLesson.id}`)}><span>{t.previous}</span><strong>{previousLesson.title}</strong></Link> : <span className="pagination-placeholder">{t.firstInPath}</span>}
              {nextLesson ? <Link className="pagination-next" href={localizedPath(locale, `/aprender/${slug}/${nextLesson.id}`)}><span>{t.next}</span><strong>{nextLesson.title}</strong></Link> : <Link className="pagination-next" href={localizedPath(locale, `/aprender/${slug}`)}><span>{t.routeComplete}</span><strong>{t.backCourse}</strong></Link>}
            </nav>
          </div>
        </div>
      </main>
    </>
  );
}
