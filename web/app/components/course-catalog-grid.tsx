"use client";

import { useState } from "react";
import type { Language } from "@/lib/catalog";
import { messages, type Locale } from "@/lib/i18n";
import { CourseCard } from "./course-card";

export type CourseProgressItem = {
  language: Language;
  lessonCount: number;
  completeCount: number;
};

type Props = {
  items: CourseProgressItem[];
  locale: Locale;
  signedIn: boolean;
};

type CatalogFilter = "all" | "web" | "systems" | "data" | "started";

export function CourseCatalogGrid({ items, locale, signedIn }: Props) {
  const t = messages(locale);
  const [filter, setFilter] = useState<CatalogFilter>("all");

  const hasStarted = signedIn && items.some((item) => item.completeCount > 0 && item.completeCount < item.lessonCount);

  const filterOptions: { key: CatalogFilter; label: string }[] = [
    { key: "all", label: t.filterAll },
    { key: "web", label: t.filterWeb },
    { key: "systems", label: t.filterSystems },
    { key: "data", label: t.filterData },
    ...(hasStarted ? [{ key: "started" as const, label: t.filterStarted }] : []),
  ];

  const activeFilter = filter === "started" && !hasStarted ? "all" : filter;

  const filteredItems = items.filter((item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "started") return item.completeCount > 0 && item.completeCount < item.lessonCount;
    return item.language.category === activeFilter;
  });

  return (
    <>
      <div className="catalog-filters" role="group" aria-label={t.languages}>
        {filterOptions.map((option) => (
          <button
            key={option.key}
            type="button"
            className="catalog-filter-btn"
            aria-pressed={activeFilter === option.key}
            onClick={() => setFilter(option.key)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {filteredItems.length > 0 ? (
        <div className="course-grid">
          {filteredItems.map((item) => (
            <CourseCard
              key={item.language.slug}
              language={item.language}
              lessonCount={item.lessonCount}
              completeCount={item.completeCount}
              locale={locale}
            />
          ))}
        </div>
      ) : (
        <p className="catalog-empty" role="status">{t.noMatchingCourses}</p>
      )}
    </>
  );
}
