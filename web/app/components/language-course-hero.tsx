import Link from "next/link";
import { englishLanguageSummary, getLanguageCategoryLabel, type Language } from "@/lib/catalog";
import { messages, type Locale } from "@/lib/i18n";

type Props = {
  language: Language;
  locale: Locale;
  lessonCount: number;
  doneCount: number;
  examCount?: number;
  nextLessonHref?: string;
  isFinished?: boolean;
};

const GLYPH_SLOTS = [
  { left: "74%", top: "14%", delay: "0s" },
  { left: "85%", top: "24%", delay: "0.9s" },
  { left: "77%", top: "48%", delay: "1.7s" },
  { left: "86%", top: "66%", delay: "2.4s" },
  { left: "68%", top: "78%", delay: "3.1s" },
  { left: "81%", top: "84%", delay: "1.3s" },
] as const;

const LANGUAGE_SYMBOLS: Record<string, readonly [string, string, string, string, string, string]> = {
  python: ["def", "[]", 'f""', "in", "#", "::"],
  javascript: ["async", "=>", "{}", "===", "[]", "//"],
  typescript: ["type", "<>", "?:", "=>", "as", "//"],
  java: ["class", "{}", "new", "void", "::", "//"],
  c: ["*ptr", "&x", "#inc", "->", "[]", "0x"],
  cpp: ["std::", "<T>", "&", "->", "{}", "//"],
  rust: ["fn", "&mut", "->", "Ok()", "impl", "::"],
  sql: ["SELECT", "AS", "FROM", "*", "WHERE", "JOIN"],
  html: ["<main>", "<h1>", "alt", "<form>", "<nav>", "<footer>"],
  css: [".class", "display", "grid", "@media", "clamp()", ":focus"],
  go: ["func", ":=", "chan", "go", "err", "[]"],
  "python-cientifico": ["np.array", "DataFrame", "SciPy", "plt.plot", "mean", "seed"],
  "express-node": ["app.get", "req", "res", "next()", "middleware", "HTTP"],
  "ciberseguridad-ctf": ["FLAG{}", "sha256", "grep", "SQL", "HTTP", "patch"],
};

const FALLBACK_SYMBOLS: readonly [string, string, string, string, string, string] = ["{}", "fn", "=>", "[]", "01", "//"];

export function LanguageCourseHero({ language, locale, lessonCount, doneCount, examCount, nextLessonHref, isFinished = false }: Props) {
  const t = messages(locale);
  const es = locale === "es";
  const percent = lessonCount > 0 ? Math.round((doneCount / lessonCount) * 100) : 0;
  const symbols = LANGUAGE_SYMBOLS[language.slug] ?? FALLBACK_SYMBOLS;
  const floatingGlyphs = GLYPH_SLOTS.map((slot, index) => ({
    ...slot,
    symbol: symbols[index],
  }));

  return (
    <section className="course-hero" data-language={language.slug} aria-labelledby="course-hero-title">
      <div className="course-hero-grid" aria-hidden="true" />
      <div className="course-hero-glyphs" aria-hidden="true">
        {floatingGlyphs.map((glyph) => (
          <span
            key={glyph.symbol}
            className="floating-glyph"
            style={{ left: glyph.left, top: glyph.top, animationDelay: glyph.delay }}
          >
            {glyph.symbol}
          </span>
        ))}
      </div>

      <div className="course-hero-inner">
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          {getLanguageCategoryLabel(language.category, locale)} · {language.runtime}
        </p>

        <h1 id="course-hero-title" className="course-hero-title">
          {language.slug === "ciberseguridad-ctf" ? t.ctfHeroPrefix : es ? "Aprende " : "Learn "}
          <span className="course-hero-accent">{language.name}</span>
          {language.slug === "ciberseguridad-ctf" ? t.ctfHeroSuffix : es ? " desde cero" : " from scratch"}
        </h1>

        <p className="course-hero-desc">
          {es ? language.summary : englishLanguageSummary(language.slug)} {t.coursePitch}
        </p>

        <div className="hero-facts">
          <span>{t.freeCourse}</span>
          <span>{lessonCount} {t.lessons.toLowerCase()}</span>
          {examCount !== undefined && examCount > 0 && (
            <span>{examCount} {t.unitExamsSummary}</span>
          )}
          <span>≈ {lessonCount * 5} min</span>
          <span>{t.inBrowserEditor}</span>
        </div>

        <div className="course-hero-actions">
          <Link className="primary-button" href={nextLessonHref ?? "#temario"}>
            {doneCount > 0 && !isFinished ? t.continueCourse : t.startFirstLesson} <span aria-hidden="true">→</span>
          </Link>
          <a className="secondary-button" href="#temario">
            {t.viewSyllabus}
          </a>
          <div
            className="course-progress-pill"
            role="progressbar"
            aria-label={`${t.courseProgress}: ${language.name}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <span>{doneCount}/{lessonCount} {t.completed}</span>
            <span>({percent}%)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
