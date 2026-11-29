"use client";

import Link from "next/link";
import { useState } from "react";
import { localizedPath, messages, type Locale } from "@/lib/i18n";

type Unit = { id: string; title: string; lessons: { id: string; title: string }[] };

export function LearningSidebar({ slug, name, units, completed, active, locale }: {
  slug: string;
  name: string;
  units: Unit[];
  completed: string[];
  active?: string;
  locale: Locale;
}) {
  const t = messages(locale);
  const done = new Set(completed);
  const [search, setSearch] = useState("");
  const normalize = (value: string) => value.toLocaleLowerCase(locale).normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const query = normalize(search.trim());
  const visible = units.map((unit) => ({
    ...unit,
    matches: unit.lessons.filter((lesson) => !query || normalize(unit.title).includes(query) || normalize(lesson.title).includes(query)),
  })).filter((unit) => unit.matches.length > 0);
  return <aside className="learning-sidebar">
    <Link className="rail-course" href={localizedPath(locale, "/aprender/" + slug)}>{name} <span aria-hidden="true">↗</span></Link>
    {active && <label className="sidebar-search">
      <span className="sr-only">{t.search}</span>
      <input type="search" value={search} placeholder={t.search} onChange={(event) => setSearch(event.target.value)} />
    </label>}
    <nav aria-label={t.courseContent}>
      {visible.map((unit, index) => <details key={unit.id} open={Boolean(query) || (active ? unit.lessons.some((lesson) => lesson.id === active) : index === 0)}>
        <summary>{unit.title}<small>{unit.lessons.filter((lesson) => done.has(lesson.id)).length}/{unit.lessons.length}</small></summary>
        <ol>{unit.matches.map((lesson) => <li key={lesson.id}><Link aria-current={lesson.id === active ? "page" : undefined} href={localizedPath(locale, "/aprender/" + slug + "/" + lesson.id)}>
          <span aria-hidden="true">{done.has(lesson.id) ? "✓" : "○"}</span><span>{lesson.title}{done.has(lesson.id) && <span className="sr-only"> · {t.completedWord}</span>}</span>
        </Link></li>)}</ol>
      </details>)}
      {query && visible.length === 0 && <p className="search-empty" role="status">{t.noLessons}</p>}
    </nav>
  </aside>;
}
