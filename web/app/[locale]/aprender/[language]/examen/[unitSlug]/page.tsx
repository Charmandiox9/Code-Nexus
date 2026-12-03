import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseShell } from "@/app/components/course-shell";
import { LockedGate } from "@/app/components/locked-gate";
import { LanguageLogo } from "@/app/components/language-logo";
import { UnitExamWorkbench } from "@/app/components/unit-exam-workbench";
import {
  getCurriculum,
  getLearningProgress,
  getProfile,
  SessionExpiredError,
  type LearningProgress,
} from "@/lib/backend";
import { getLanguage } from "@/lib/catalog";
import { isLocale, localizedPath, messages, type Locale } from "@/lib/i18n";
import { localizeFirstConcept, localizeLesson } from "@/lib/lesson-localization";
import { computeCourseProgression, matchesUnitExamSlug } from "@/lib/progression";
import { readSession } from "@/lib/session";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; language: string; unitSlug: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale: rawLocale, language: slug, unitSlug } = await params;
  if (!isLocale(rawLocale)) return {};
  const language = getLanguage(slug);
  if (!language) return {};
  const unitName = unitSlug.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  return pageMetadata({
    locale: rawLocale,
    path: `/aprender/${slug}/examen/${unitSlug}`,
    title: rawLocale === "es" ? `Examen de unidad: ${unitName} — ${language.name}` : `${unitName} unit exam — ${language.name}`,
    description: rawLocale === "es"
      ? `Evalúa lo aprendido en la unidad ${unitName} del curso de ${language.name}.`
      : `Review what you learned in unit ${unitName} of the ${language.name} course.`,
    index: false,
  });
}

export default async function UnitExamPage({ params }: Props) {
  const { locale: rawLocale, language: slug, unitSlug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const t = messages(locale);
  const language = getLanguage(slug);
  if (!language) notFound();

  let concepts: Awaited<ReturnType<typeof getCurriculum>>;
  try {
    concepts = await getCurriculum(slug, locale);
  } catch {
    notFound();
  }

  const sourceUnits = concepts
    .slice()
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .map((unit) => ({
      ...unit,
      slug: unit.slug || unit.id,
      lessons: unit.lessons
        .filter((lesson) => lesson.language?.slug === slug)
        .sort((a, b) => a.orderIndex - b.orderIndex),
    }))
    .filter((unit) => unit.lessons.length > 0);

  const units = sourceUnits.map((unit) => ({
    ...localizeFirstConcept(locale, slug, unit, true),
    lessons: unit.lessons.map((lesson) => localizeLesson(locale, slug, lesson, true)),
  }));

  const unitIndex = units.findIndex(
    (unit) => Boolean(unit.exam) && matchesUnitExamSlug(slug, unit.slug, unitSlug),
  );
  if (unitIndex === -1) notFound();
  const unit = units[unitIndex];
  const exam = unit.exam;
  if (!exam) notFound();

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

  const isUnlocked = progression.unlockedExamIds.has(exam.id);
  const isPassed = progression.passedExamIds.has(exam.id);
  const lockReason = progression.getExamLockReason(exam.id);
  const initialProgress = progression.examProgressById[exam.id] ?? null;

  const nextUnit = units[unitIndex + 1];
  const nextUnitFirstLesson = nextUnit?.lessons[0];
  const nextUnitHref = nextUnitFirstLesson
    ? localizedPath(locale, `/aprender/${slug}/${nextUnitFirstLesson.id}`)
    : undefined;
  const nextUnitTitle = nextUnit?.title;
  const courseHref = localizedPath(locale, `/aprender/${slug}`);

  const shellUnits = units.map((item) => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
    lessons: item.lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      xpReward: lesson.xpReward,
      exerciseCount: lesson.content?.exercises?.length ?? 1,
    })),
    exam: item.exam
      ? { id: item.exam.id, title: item.exam.title, xpReward: item.exam.xpReward }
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
      activeExamId={exam.id}
      nextLessonId={progression.nextTarget?.kind === "lesson" ? progression.nextTarget.id : undefined}
      username={profile?.user?.username}
      avatarUrl={profile?.user?.avatarUrl}
    >
      <div className="lesson-reading-page">
        <div className="breadcrumbs">
          <Link href={localizedPath(locale)}>{t.languages}</Link>
          <span aria-hidden="true">/</span>
          <Link href={courseHref}>{language.name}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{t.unitExamLabel}: {unit.title}</span>
        </div>

        <div className="learning-main">
          <header className="reading-header" style={{ paddingBottom: "0.75rem" }}>
            <div className="lesson-kicker">
              <span className="language-mark" aria-hidden="true"><LanguageLogo slug={language.slug} /></span>
              <span>{t.unit} {String(unitIndex + 1).padStart(2, "0")}</span>
              <span>·</span>
              <span>{t.unitExamLabel}</span>
            </div>
            <div className="lesson-meta">
              <span>{unit.title}</span>
              <span>·</span>
              <span>+{exam.xpReward} XP</span>
              {isPassed && <span className="practice-completed">✓ {t.examPassedStatus}</span>}
            </div>
          </header>

          {!isUnlocked ? (
            <LockedGate
              locale={locale}
              kind="exam"
              title={exam.title}
              reason={lockReason ?? { kind: "login", targetHref: localizedPath(locale, "/login") }}
              courseHref={courseHref}
              signedIn={signedIn}
            />
          ) : (
            <UnitExamWorkbench
              language={slug}
              languageName={language.name}
              locale={locale}
              unitTitle={unit.title}
              exam={exam}
              accountId={profile?.user?.id ?? "guest"}
              initialProgress={initialProgress}
              nextUnitHref={nextUnitHref}
              nextUnitTitle={nextUnitTitle}
              courseHref={courseHref}
            />
          )}
        </div>
      </div>
    </CourseShell>
  );
}
