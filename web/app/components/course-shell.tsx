"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Language } from "@/lib/catalog";
import { localizedPath, messages, type Locale } from "@/lib/i18n";
import { toUnitExamSlug } from "@/lib/progression";
import { LocaleSwitcher } from "@/app/components/locale-switcher";
import { ThemeToggle } from "@/app/components/theme-toggle";
import { LanguageLogo } from "@/app/components/language-logo";

export type CourseShellUnit = {
  id: string;
  slug?: string;
  title: string;
  lessons: { id: string; title: string; xpReward: number; exerciseCount?: number }[];
  exam?: { id: string; title: string; xpReward: number } | null;
};

export type CourseShellProps = {
  language: Language;
  locale: Locale;
  units: CourseShellUnit[];
  completedLessons: string[];
  unlockedLessonIds?: string[];
  passedExercisesByLesson?: Record<string, string[]>;
  unlockedExamIds?: string[];
  passedExamIds?: string[];
  activeLessonId?: string;
  activeExamId?: string;
  nextLessonId?: string;
  username?: string | null;
  avatarUrl?: string | null;
  children: ReactNode;
};

const ASCII_CELLS = 14;

function normalizeText(value: string, locale: Locale) {
  return value.toLocaleLowerCase(locale).normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function CourseShell({
  language,
  locale,
  units,
  completedLessons,
  unlockedLessonIds,
  passedExercisesByLesson,
  unlockedExamIds,
  passedExamIds,
  activeLessonId,
  activeExamId,
  nextLessonId,
  username,
  avatarUrl,
  children,
}: CourseShellProps) {
  const t = messages(locale);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const completedSet = useMemo(() => new Set(completedLessons), [completedLessons]);
  const unlockedSet = useMemo(
    () => (unlockedLessonIds ? new Set(unlockedLessonIds) : null),
    [unlockedLessonIds],
  );
  const unlockedExamSet = useMemo(
    () => (unlockedExamIds ? new Set(unlockedExamIds) : null),
    [unlockedExamIds],
  );
  const passedExamSet = useMemo(() => new Set(passedExamIds ?? []), [passedExamIds]);

  const { totalCount, doneCount } = useMemo(() => {
    let total = 0;
    let done = 0;
    for (const unit of units) {
      total += unit.lessons.length;
      for (const lesson of unit.lessons) {
        if (completedSet.has(lesson.id)) done += 1;
      }
    }
    return { totalCount: total, doneCount: done };
  }, [units, completedSet]);

  const percent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const filledCells = totalCount > 0 ? Math.round((percent / 100) * ASCII_CELLS) : 0;
  const filled = "█".repeat(filledCells);
  const empty = "░".repeat(ASCII_CELLS - filledCells);

  const query = normalizeText(search.trim(), locale);

  const visibleUnits = useMemo(() => {
    return units
      .map((unit, origIdx) => {
        const unitMatches = query ? normalizeText(unit.title, locale).includes(query) : true;
        const examMatches =
          query && unit.exam
            ? normalizeText(`${t.unitExamLabel} ${unit.exam.title}`, locale).includes(query)
            : false;
        const lessons =
          query && !unitMatches && !examMatches
            ? unit.lessons.filter((lesson) => normalizeText(lesson.title, locale).includes(query))
            : unit.lessons;
        return { unit, origIdx, lessons, showExam: Boolean(unit.exam) && (!query || unitMatches || examMatches) };
      })
      .filter((entry) => entry.lessons.length > 0 || entry.showExam);
  }, [units, query, locale, t.unitExamLabel]);

  const courseHref = localizedPath(locale, `/aprender/${language.slug}`);

  return (
    <div
      className="course-shell"
      data-course-theme={language.slug === "ciberseguridad-ctf" ? "ctf-terminal" : undefined}
      style={
        {
          "--lang-accent-light": language.color,
          "--lang-accent-dark": language.accentDark,
        } as CSSProperties
      }
    >
      <header className="course-mobile-bar">
        <Link className="sidebar-wordmark" href={courseHref}>
          <span className="language-mark" aria-hidden="true"><LanguageLogo slug={language.slug} /></span>
          <span>{language.name}</span>
        </Link>
        <div className="sidebar-tools">
          <ThemeToggle label={t.themeToggle} />
          <button
            type="button"
            className="quiet-button"
            style={{ minWidth: "44px", padding: "0 0.75rem" }}
            aria-controls="course-sidebar"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span aria-hidden="true">☰</span>
          </button>
        </div>
      </header>

      <div
        className={`course-drawer-backdrop${menuOpen ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      <aside
        id="course-sidebar"
        className={`course-sidebar${menuOpen ? " is-open" : ""}`}
        aria-label={t.courseContent}
      >
        <div className="sidebar-top">
          <Link className="sidebar-back" href={localizedPath(locale)} onClick={() => setMenuOpen(false)}>
            ← {t.backHome}
          </Link>
          <div className="sidebar-tools">
            <ThemeToggle label={t.themeToggle} />
            <LocaleSwitcher locale={locale} />
          </div>
        </div>

        <div className="sidebar-account">
          <Link className="sidebar-wordmark" href={courseHref} onClick={() => setMenuOpen(false)}>
            <span className="language-mark" aria-hidden="true"><LanguageLogo slug={language.slug} /></span>
            <span>{language.name}</span>
          </Link>
          {username ? (
            <Link
              className="account-link"
              href={localizedPath(locale, "/perfil")}
              aria-label={`${t.profile}: ${username}`}
              title={username}
              onClick={() => setMenuOpen(false)}
            >
              {avatarUrl ? (
                <img className="avatar" src={avatarUrl} alt="" />
              ) : (
                <span className="avatar avatar-fallback" aria-hidden="true">
                  {username.slice(0, 1).toUpperCase()}
                </span>
              )}
              <span className="sidebar-user-name">{username}</span>
            </Link>
          ) : (
            <Link
              className="small-login"
              href={localizedPath(locale, "/login")}
              onClick={() => setMenuOpen(false)}
            >
              {t.login}
            </Link>
          )}
        </div>

        <div className="sidebar-progress-card">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.5rem",
              fontSize: "0.75rem",
              fontWeight: 700,
              fontFamily: "var(--mono)",
              color: "var(--ui-muted)",
            }}
          >
            <span>{t.courseProgressLabel}</span>
            <span>{doneCount}/{totalCount}</span>
          </div>
          <div className="ascii-bar" aria-hidden="true">
            <span>[<span className="ascii-filled">{filled}</span><span className="ascii-empty">{empty}</span>]</span>
            <span>{percent}%</span>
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
        </div>

        <div className="sidebar-search-box" role="search">
          <span className="sidebar-search-prompt" aria-hidden="true">&gt;</span>
          <label className="sr-only" htmlFor="sidebar-lesson-search">
            {t.search}
          </label>
          <input
            id="sidebar-lesson-search"
            type="search"
            value={search}
            placeholder={t.searchSidebarPlaceholder}
            onChange={(event) => setSearch(event.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        <nav className="sidebar-tree" aria-label={t.unitNavigation}>
          {visibleUnits.map(({ unit, origIdx, lessons, showExam }) => {
            const unitNum = String(origIdx + 1).padStart(2, "0");
            const unitDone = unit.lessons.filter((lesson) => completedSet.has(lesson.id)).length;
            const hasActiveLesson = activeLessonId
              ? unit.lessons.some((lesson) => lesson.id === activeLessonId)
              : false;
            const hasActiveExam = activeExamId ? unit.exam?.id === activeExamId : false;
            const isOpen =
              Boolean(query) ||
              hasActiveLesson ||
              hasActiveExam ||
              (!activeLessonId && !activeExamId && origIdx === 0);

            const exam = unit.exam;
            const examPassed = exam ? passedExamSet.has(exam.id) : false;
            const examUnlocked = exam
              ? !unlockedExamSet || unlockedExamSet.has(exam.id) || examPassed
              : false;
            const examActive = exam ? exam.id === activeExamId : false;

            return (
              <details className="sidebar-unit" key={unit.id} open={isOpen}>
                <summary className="sidebar-unit-header">
                  <span>
                    <span className="sidebar-unit-num">{unitNum}</span>
                    {unit.title}
                  </span>
                  <span className="sidebar-unit-dots" aria-label={`${unitDone}/${unit.lessons.length}`}>
                    {unitDone}/{unit.lessons.length}
                  </span>
                </summary>
                <ol style={{ listStyle: "none", margin: 0, padding: "0.25rem 0" }}>
                  {lessons.map((lesson) => {
                    const isDone = completedSet.has(lesson.id);
                    const isUnlocked = !unlockedSet || unlockedSet.has(lesson.id) || isDone;
                    const isActive = lesson.id === activeLessonId;
                    const isCurrent = activeLessonId ? isActive : lesson.id === nextLessonId;
                    const passedCount = passedExercisesByLesson?.[lesson.id]?.length ?? 0;
                    const exCount = lesson.exerciseCount ?? 0;

                    return (
                      <li key={lesson.id}>
                        <Link
                          className={`sidebar-lesson${isDone ? " is-complete" : ""}${isCurrent ? " is-current" : ""}${!isUnlocked ? " is-locked" : ""}`}
                          href={localizedPath(locale, `/aprender/${language.slug}/${lesson.id}`)}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => setMenuOpen(false)}
                        >
                          <span className="sidebar-lesson-status" aria-hidden="true">
                            {isDone ? "✓" : !isUnlocked ? "🔒" : isActive || isCurrent ? "→" : "·"}
                          </span>
                          <span>
                            {lesson.title}
                            {isDone && <span className="sr-only"> · {t.completedWord}</span>}
                            {!isUnlocked && <span className="sr-only"> · {t.lessonLockedNotice}</span>}
                          </span>
                          {!isDone && exCount > 1 && isUnlocked && (
                            <span className="sidebar-lesson-ex">
                              {passedCount}/{exCount}
                            </span>
                          )}
                          <span className="sidebar-lesson-xp">+{lesson.xpReward}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
                {exam && showExam && (
                  <Link
                    className={`sidebar-exam-link${examPassed ? " is-complete" : ""}${examActive ? " is-current" : ""}${!examUnlocked ? " is-locked" : ""}`}
                    href={localizedPath(
                      locale,
                      `/aprender/${language.slug}/examen/${toUnitExamSlug(language.slug, unit.slug ?? unit.id)}`,
                    )}
                    aria-current={examActive ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="sidebar-lesson-status" aria-hidden="true">
                      {examPassed ? "✓" : !examUnlocked ? "🔒" : "★"}
                    </span>
                    <span>
                      {t.unitExamLabel}
                      {examPassed && <span className="sr-only"> · {t.examPassedStatus}</span>}
                      {!examUnlocked && <span className="sr-only"> · {t.examLockedStatus}</span>}
                    </span>
                    <span className="sidebar-lesson-xp">+{exam.xpReward}</span>
                  </Link>
                )}
              </details>
            );
          })}
          {query && visibleUnits.length === 0 && (
            <p className="search-empty" role="status">
              {t.noLessons} &ldquo;{search.trim()}&rdquo;
            </p>
          )}
        </nav>
      </aside>

      <main id="main-content" tabIndex={-1} className="course-main">
        {children}
      </main>
    </div>
  );
}
