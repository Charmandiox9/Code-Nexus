import Link from "next/link";
import type { CSSProperties } from "react";
import { englishLanguageSummary, getLanguageCategoryLabel, type Language } from "@/lib/catalog";
import { localizedPath, messages, type Locale } from "@/lib/i18n";
import { LanguageLogo } from "./language-logo";

type Props = {
  language: Language;
  lessonCount: number;
  completeCount: number;
  locale?: Locale;
};

export function CourseCard({ language, lessonCount, completeCount, locale = "es" }: Props) {
  const t = messages(locale);
  const percent = lessonCount ? Math.round((completeCount / lessonCount) * 100) : 0;
  const isComplete = lessonCount > 0 && completeCount >= lessonCount;
  const filledCells = Math.round((percent / 100) * 12);
  const filled = "█".repeat(filledCells);
  const empty = "░".repeat(12 - filledCells);

  return (
    <Link
      className="course-card"
      href={localizedPath(locale, `/aprender/${language.slug}`)}
      style={{
        "--lang-accent-light": language.color,
        "--lang-accent-dark": language.accentDark,
      } as CSSProperties}
    >
      <div className="course-card-top">
        <span className="language-mark" aria-hidden="true"><LanguageLogo slug={language.slug} /></span>
        <span className="course-category-tag">{getLanguageCategoryLabel(language.category, locale)}</span>
        <span className="course-arrow" aria-hidden="true">↗</span>
      </div>
      <h3>{language.name}</h3>
      <p>{locale === "en" ? englishLanguageSummary(language.slug) : language.summary}</p>
      {lessonCount > 0 && (
        <div className="course-ascii-bar" aria-hidden="true">
          <span>[<span className="ascii-filled">{filled}</span><span className="ascii-empty">{empty}</span>]</span>
          <span>{percent}%</span>
        </div>
      )}
      <div className="course-card-bottom">
        <span>{lessonCount ? `${completeCount} ${locale === "es" ? "de" : "of"} ${lessonCount} ${t.completed}` : t.explore}</span>
        <span className="course-percent">{lessonCount ? `${percent}%` : t.languages}</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label={`${t.courseProgress}: ${language.name}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <span style={{ width: `${percent}%` }} />
      </div>
      <div className="course-card-cta">
        <span>{isComplete ? t.finishedBadge : completeCount > 0 ? t.continueCourse : t.startCourse}</span>
        <span aria-hidden="true">{isComplete ? "✓" : "→"}</span>
      </div>
    </Link>
  );
}
