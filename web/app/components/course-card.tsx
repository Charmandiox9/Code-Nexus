import Link from "next/link";
import type { CSSProperties } from "react";
import { englishLanguageSummary, type Language } from "@/lib/catalog";
import { localizedPath, messages, type Locale } from "@/lib/i18n";

type Props = {
  language: Language;
  lessonCount: number;
  completeCount: number;
  locale?: Locale;
};

export function CourseCard({ language, lessonCount, completeCount, locale = "es" }: Props) {
  const t = messages(locale);
  const percent = lessonCount ? Math.round((completeCount / lessonCount) * 100) : 0;
  return (
    <Link className="course-card" href={localizedPath(locale, `/aprender/${language.slug}`)} style={{ "--course-accent": language.color } as CSSProperties}>
      <div className="course-card-top">
        <span className="language-mark">{language.mark}</span>
        <span className="course-arrow" aria-hidden="true">↗</span>
      </div>
      <h3>{language.name}</h3>
      <p>{locale === "en" ? englishLanguageSummary(language.slug) : language.summary}</p>
      <div className="course-card-bottom">
      <span>{lessonCount ? `${completeCount} ${locale === "es" ? "de" : "of"} ${lessonCount} ${t.completed}` : t.explore}</span>
        <span className="course-percent">{lessonCount ? `${percent}%` : t.languages}</span>
      </div>
      <div className="progress-track" role="progressbar" aria-label={`${t.courseProgress}: ${language.name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <span style={{ width: `${percent}%` }} />
      </div>
    </Link>
  );
}
