"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { localizedPath, messages, type Locale } from "@/lib/i18n";

type Unit = { id: string; title: string; lessons: { id: string; title: string }[] };

function normalize(value: string, locale: Locale) {
  return value.toLocaleLowerCase(locale).normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function LearningSidebar({
  slug,
  name,
  units,
  completed,
  active,
  locale = "es",
}: {
  slug: string;
  name: string;
  units: Unit[];
  completed: string[];
  active?: string;
  locale?: Locale;
}) {
  const t = messages(locale);
  const done = useMemo(() => new Set(completed), [completed]);
  const [search, setSearch] = useState("");
  const query = normalize(search.trim(), locale);

  const visible = useMemo(() => {
    return units
      .map((unit) => ({
        ...unit,
        matches: unit.lessons.filter(
          (lesson) => !query || normalize(unit.title, locale).includes(query) || normalize(lesson.title, locale).includes(query),
        ),
      }))
      .filter((unit) => unit.matches.length > 0);
  }, [units, query, locale]);

  return (
    <aside className="learning-sidebar" aria-label={t.courseContent}>
      <Link className="rail-course" href={localizedPath(locale, `/aprender/${slug}`)}>
        <span>{name}</span>
        <span aria-hidden="true">↗</span>
      </Link>
      {active && (
        <label className="sidebar-search">
          <span className="sr-only">{t.search}</span>
          <input
            type="search"
            value={search}
            placeholder={t.search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      )}
      <nav aria-label={t.unitNavigation}>
        {visible.map((unit, index) => (
          <details
            key={unit.id}
            open={Boolean(query) || (active ? unit.lessons.some((lesson) => lesson.id === active) : index === 0)}
          >
            <summary>
              <span>{unit.title}</span>
              <small>{unit.lessons.filter((lesson) => done.has(lesson.id)).length}/{unit.lessons.length}</small>
            </summary>
            <ol>
              {unit.matches.map((lesson) => (
                <li key={lesson.id}>
                  <Link
                    aria-current={lesson.id === active ? "page" : undefined}
                    href={localizedPath(locale, `/aprender/${slug}/${lesson.id}`)}
                  >
                    <span aria-hidden="true">{done.has(lesson.id) ? "✓" : "○"}</span>
                    <span>
                      {lesson.title}
                      {done.has(lesson.id) && <span className="sr-only"> · {t.completedWord}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </details>
        ))}
        {query && visible.length === 0 && (
          <p className="search-empty" role="status">
            {t.noLessons} &ldquo;{search.trim()}&rdquo;
          </p>
        )}
      </nav>
    </aside>
  );
}
