"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LearningSidebar } from "./learning-sidebar";
import { localizedPath, messages, type Locale } from "@/lib/i18n";
import { toUnitExamSlug } from "@/lib/progression";

type NavigatorLesson = {
  id: string;
  title: string;
  xpReward: number;
  exerciseCount?: number;
};
type NavigatorUnit = {
  id: string;
  slug: string;
  title: string;
  description: string;
  lessons: NavigatorLesson[];
  exam?: { id: string; title: string; xpReward: number } | null;
};

type Props = {
  languageSlug: string;
  languageName: string;
  locale?: Locale;
  units: NavigatorUnit[];
  completedLessons: string[];
  unlockedLessonIds?: string[];
  passedExercisesByLesson?: Record<string, string[]>;
  unlockedExamIds?: string[];
  passedExamIds?: string[];
  nextLessonId?: string;
  showSidebar?: boolean;
};

function normalize(value: string, locale: Locale) {
  return value.toLocaleLowerCase(locale).normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function CourseNavigator({
  languageSlug,
  languageName,
  units,
  completedLessons,
  unlockedLessonIds,
  passedExercisesByLesson,
  unlockedExamIds,
  passedExamIds,
  nextLessonId,
  locale = "es",
  showSidebar = false,
}: Props) {
  const t = messages(locale);
  const [search, setSearch] = useState("");
  const completed = useMemo(() => new Set(completedLessons), [completedLessons]);
  const unlockedLessons = useMemo(
    () => (unlockedLessonIds ? new Set(unlockedLessonIds) : null),
    [unlockedLessonIds],
  );
  const unlockedExams = useMemo(
    () => (unlockedExamIds ? new Set(unlockedExamIds) : null),
    [unlockedExamIds],
  );
  const passedExams = useMemo(() => new Set(passedExamIds ?? []), [passedExamIds]);
  const query = normalize(search.trim(), locale);

  const visibleUnits = useMemo(() => {
    return units
      .map((unit, origIdx) => {
        const examText = unit.exam ? `${t.unitExamLabel} ${unit.exam.title}` : "";
        const matchesUnit = query
          ? normalize(`${unit.title} ${unit.description} ${examText}`, locale).includes(query)
          : true;
        const lessons =
          query && !matchesUnit
            ? unit.lessons.filter((lesson) => normalize(lesson.title, locale).includes(query))
            : unit.lessons;
        return { ...unit, origIdx, lessons };
      })
      .filter((unit) => unit.lessons.length > 0);
  }, [units, query, locale, t.unitExamLabel]);

  const totalLessons = useMemo(() => units.reduce((total, unit) => total + unit.lessons.length, 0), [units]);
  const matches = visibleUnits.reduce((total, unit) => total + unit.lessons.length, 0);

  const unitsList = (
    <div className="course-units">
      <label className="lesson-search">
        <span className="sr-only">{t.search}</span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t.search}
        />
      </label>
      <p className="search-result-count" role="status">
        {query
          ? `${matches} ${t.found}`
          : `${totalLessons} ${t.lessons.toLowerCase()} ${locale === "es" ? "en" : "in"} ${units.length} ${t.units}`}
      </p>
      {visibleUnits.map((unit) => {
        const doneCount = unit.lessons.filter((lesson) => completed.has(lesson.id)).length;
        const exam = unit.exam;
        const examPassed = exam ? passedExams.has(exam.id) : false;
        const examUnlocked = exam
          ? !unlockedExams || unlockedExams.has(exam.id) || examPassed
          : false;

        return (
          <section
            className="course-unit"
            id={`unidad-${unit.slug}`}
            aria-labelledby={`titulo-${unit.slug}`}
            key={unit.id}
          >
            <div className="course-unit-heading">
              <div>
                <p className="eyebrow">{t.unit} {String(unit.origIdx + 1).padStart(2, "0")}</p>
                <h3 id={`titulo-${unit.slug}`}>{unit.title}</h3>
                <p>{unit.description}</p>
              </div>
              <span className="unit-progress">{doneCount}/{unit.lessons.length}</span>
            </div>
            <ol className="unit-lessons">
              {unit.lessons.map((lesson) => {
                const done = completed.has(lesson.id);
                const unlocked = !unlockedLessons || unlockedLessons.has(lesson.id) || done;
                const current = lesson.id === nextLessonId;
                const exCount = lesson.exerciseCount ?? 0;
                const passedExCount = passedExercisesByLesson?.[lesson.id]?.length ?? 0;

                return (
                  <li key={lesson.id}>
                    <Link
                      className={`unit-lesson${done ? " is-complete" : current ? " is-current" : ""}${!unlocked ? " is-locked" : ""}`}
                      href={localizedPath(locale, `/aprender/${languageSlug}/${lesson.id}`)}
                    >
                      <span className="unit-lesson-status" aria-hidden="true">
                        {done ? "✓" : !unlocked ? "🔒" : current ? "→" : "○"}
                      </span>
                      <span className="unit-lesson-title">
                        {lesson.title}
                        {current && <small> {t.nextUp}</small>}
                        {exCount > 1 && (
                          <span className="unit-lesson-ex-badge" style={{ marginLeft: "0.5rem" }}>
                            {unlocked && !done && passedExCount > 0
                              ? `${passedExCount}/${exCount}`
                              : `${exCount} ${t.exercisesWord}`}
                          </span>
                        )}
                        {!unlocked && <span className="sr-only"> · {t.lessonLockedNotice}</span>}
                      </span>
                      <span className="unit-lesson-reward">
                        {done ? t.completedWord : `+${lesson.xpReward} XP`}
                      </span>
                      <span className="unit-lesson-arrow" aria-hidden="true">↗</span>
                    </Link>
                  </li>
                );
              })}
              {exam && (
                <li>
                  <Link
                    className={`unit-exam-row${examPassed ? " is-complete" : examUnlocked ? " is-unlocked" : " is-locked"}`}
                    href={localizedPath(
                      locale,
                      `/aprender/${languageSlug}/examen/${toUnitExamSlug(languageSlug, unit.slug)}`,
                    )}
                  >
                    <span className="unit-lesson-status" aria-hidden="true">
                      {examPassed ? "✓" : !examUnlocked ? "🔒" : "★"}
                    </span>
                    <span className="unit-lesson-title">
                      <span className="unit-exam-tag">{t.unitExamLabel}</span>{" "}
                      {exam.title}
                      <span className="sr-only">
                        {" · "}
                        {examPassed
                          ? t.examPassedStatus
                          : examUnlocked
                            ? t.examUnlockedStatus
                            : t.examLockedStatus}
                      </span>
                    </span>
                    <span className="unit-lesson-reward">
                      {examPassed ? t.examPassedStatus : `+${exam.xpReward} XP`}
                    </span>
                    <span className="unit-lesson-arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              )}
            </ol>
          </section>
        );
      })}
      {query && visibleUnits.length === 0 && (
        <p className="search-empty" role="status">
          {t.noLessons} &ldquo;{search.trim()}&rdquo;
        </p>
      )}
    </div>
  );

  if (!showSidebar) {
    return unitsList;
  }

  return (
    <div className="course-navigator">
      <LearningSidebar
        slug={languageSlug}
        name={languageName}
        units={visibleUnits}
        completed={completedLessons}
        locale={locale}
      />
      {unitsList}
    </div>
  );
}
