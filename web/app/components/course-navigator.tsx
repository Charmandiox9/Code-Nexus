"use client";

import { LearningSidebar } from "./learning-sidebar";
import Link from "next/link";
import { useMemo, useState } from "react";
import { localizedPath, messages, type Locale } from "@/lib/i18n";

type NavigatorLesson = { id: string; title: string; xpReward: number };
type NavigatorUnit = { id: string; slug: string; title: string; description: string; lessons: NavigatorLesson[] };

type Props = {
  languageSlug: string;
  languageName: string;
  locale?: Locale;
  units: NavigatorUnit[];
  completedLessons: string[];
  nextLessonId?: string;
};

function normalize(value: string, locale: Locale) {
  return value.toLocaleLowerCase(locale).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function CourseNavigator({ languageSlug, languageName, units, completedLessons, nextLessonId, locale = "es" }: Props) {
  const t = messages(locale);
  const [search, setSearch] = useState("");
  const completed = useMemo(() => new Set(completedLessons), [completedLessons]);
  const query = normalize(search.trim(), locale);
  const visibleUnits = units.map((unit) => {
    const matchesUnit = normalize(`${unit.title} ${unit.description}`, locale).includes(query);
    return {
      ...unit,
      lessons: unit.lessons.filter((lesson) => !query || matchesUnit || normalize(lesson.title, locale).includes(query)),
    };
  }).filter((unit) => unit.lessons.length > 0);
  const matches = visibleUnits.reduce((total, unit) => total + unit.lessons.length, 0);

  return (
    <div className="course-navigator">
      <LearningSidebar slug={languageSlug} name={languageName} units={visibleUnits} completed={completedLessons} locale={locale} />
      <div className="course-units">
        <label className="lesson-search"><span className="sr-only">{t.search}</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t.search} /></label>
        <p className="search-result-count" role="status">{query ? `${matches} ${t.found}` : `${units.reduce((total, unit) => total + unit.lessons.length, 0)} ${t.lessons.toLowerCase()} ${locale === "es" ? "en" : "in"} ${units.length} ${t.units}`}</p>
        {visibleUnits.map((unit) => {
          const doneCount = unit.lessons.filter((lesson) => completed.has(lesson.id)).length;
          return <section className="course-unit" id={`unidad-${unit.slug}`} aria-labelledby={`titulo-${unit.slug}`} key={unit.id}>
            <div className="course-unit-heading"><div><p className="eyebrow">{t.unit} {String(units.findIndex((item) => item.id === unit.id) + 1).padStart(2, "0")}</p><h3 id={`titulo-${unit.slug}`}>{unit.title}</h3><p>{unit.description}</p></div><span className="unit-progress">{doneCount}/{unit.lessons.length}</span></div>
            <ol className="unit-lessons">{unit.lessons.map((lesson) => {
              const done = completed.has(lesson.id);
              const current = lesson.id === nextLessonId;
              return <li key={lesson.id}><Link className={`unit-lesson${done ? " is-complete" : current ? " is-current" : ""}`} href={localizedPath(locale, `/aprender/${languageSlug}/${lesson.id}`)}>
                <span className="unit-lesson-status" aria-hidden="true">{done ? "✓" : current ? "→" : "○"}</span>
                <span className="unit-lesson-title">{lesson.title}{current && <small> {t.nextUp}</small>}</span>
                <span className="unit-lesson-reward">{done ? t.completedWord : `+${lesson.xpReward} XP`}</span>
                <span className="unit-lesson-arrow" aria-hidden="true">↗</span>
              </Link></li>;
            })}</ol>
          </section>;
        })}
      </div>
    </div>
  );
}
