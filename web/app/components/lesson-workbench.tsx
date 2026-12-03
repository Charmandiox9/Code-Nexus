"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { KeyboardEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { getLanguage } from "@/lib/catalog";
import { localizedPath, localizeBackendMessage, messages, type Locale } from "@/lib/i18n";
import { RichContent } from "./rich-content";
import { BrowserPreview } from "./browser-preview";
import { ExecutionArtifacts, normalizeExecutionArtifacts } from "./execution-artifacts";
import { CtfToolkitPanel, type CtfHttpProbe } from "./ctf-toolkit-panel";

type LessonLabFile = { path: string; content: string };

const PracticeEditor = dynamic(() => import("./practice-editor").then((module) => module.PracticeEditor), { ssr: false });

export type LessonExercise = {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  initialCode: string;
  expectedOutput: string;
  previewHtml?: string | null;
  labFiles?: LessonLabFile[] | null;
};

type Props = {
  language: string;
  languageName: string;
  lessonId: string;
  title: string;
  accountId?: string;
  initialCode: string;
  expectedOutput: string | null;
  previewHtml?: string | null;
  labFiles?: LessonLabFile[] | null;
  fallbackPrompt?: string | null;
  exercises?: LessonExercise[] | null;
  initialPassedExercises?: string[];
  signedIn: boolean;
  starterRevision: string;
  isDemo: boolean;
  nextHref?: string;
  nextLabel?: string;
  nextIsExam?: boolean;
  locale?: Locale;
};

export function LessonWorkbench({
  language,
  languageName,
  lessonId,
  title,
  accountId,
  initialCode,
  expectedOutput,
  previewHtml,
  labFiles,
  fallbackPrompt,
  exercises,
  initialPassedExercises,
  signedIn,
  starterRevision,
  isDemo: _isDemo,
  nextHref,
  nextLabel,
  nextIsExam = false,
  locale = "es",
}: Props) {
  const t = messages(locale);
  const router = useRouter();

  const normalizedExercises = useMemo<LessonExercise[]>(() => {
    if (exercises && exercises.length > 0) return exercises;
    return [
      {
        id: "default",
        title,
        prompt: fallbackPrompt ?? "",
        hint: "",
        initialCode,
        expectedOutput: expectedOutput ?? "",
        previewHtml,
        labFiles,
      },
    ];
  }, [exercises, title, fallbackPrompt, initialCode, expectedOutput, previewHtml, labFiles]);

  const [passedIds, setPassedIds] = useState<string[]>(() => Array.from(new Set(initialPassedExercises ?? [])));
  const [activeIndex, setActiveIndex] = useState<number>(() => {
    const initialSet = new Set(initialPassedExercises ?? []);
    const firstUnpassed = normalizedExercises.findIndex((item) => !initialSet.has(item.id));
    return firstUnpassed >= 0 ? firstUnpassed : 0;
  });
  const exerciseTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const safeIndex = Math.min(Math.max(activeIndex, 0), normalizedExercises.length - 1);
  const activeExercise = normalizedExercises[safeIndex];

  const [showHint, setShowHint] = useState(false);
  const [code, setCode] = useState(activeExercise.initialCode);
  const [hasSession, setHasSession] = useState(signedIn);
  const [draftLoaded, setDraftLoaded] = useState(false);
  const [output, setOutput] = useState<string>(t.outputPlaceholder);
  const [running, setRunning] = useState(false);
  const [resultState, setResultState] = useState<"idle" | "success" | "incorrect" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [artifacts, setArtifacts] = useState<ReturnType<typeof normalizeExecutionArtifacts>>([]);
  const [validatedFlagIds, setValidatedFlagIds] = useState<string[]>([]);

  const draftKey = `codenexus-code-draft:${accountId ?? "guest"}:${language}:${lessonId}:${activeExercise.id}:${starterRevision}`;

  useEffect(() => {
    setHasSession(signedIn);
  }, [signedIn]);

  useEffect(() => {
    if (!initialPassedExercises?.length) return;
    setPassedIds((prev) => Array.from(new Set([...prev, ...initialPassedExercises])));
  }, [initialPassedExercises]);

  useEffect(() => {
    setDraftLoaded(false);
    let nextCode = activeExercise.initialCode;
    try {
      const draft = localStorage.getItem(draftKey);
      if (draft !== null && draft.length <= 20_000) nextCode = draft;
    } catch {
      /* The editor remains usable if browser storage is unavailable. */
    }
    setCode(nextCode);
    setDraftLoaded(true);
  }, [draftKey, activeExercise.initialCode]);

  useEffect(() => {
    if (!draftLoaded) return;
    const timer = window.setTimeout(() => {
      try {
        if (code === activeExercise.initialCode) localStorage.removeItem(draftKey);
        else localStorage.setItem(draftKey, code);
      } catch {
        /* Keep the current draft in memory if storage is full. */
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [code, draftKey, draftLoaded, activeExercise.initialCode]);

  function selectExercise(index: number) {
    if (index < 0 || index >= normalizedExercises.length || index === safeIndex) return;
    const target = normalizedExercises[index];
    setActiveIndex(index);
    setShowHint(false);
    setDraftLoaded(false);
    setCode(target.initialCode);
    setOutput(t.outputPlaceholder);
    setResultState("idle");
    setFeedback("");
    setArtifacts([]);
  }

  function resetExercise() {
    try {
      localStorage.removeItem(draftKey);
    } catch {
      /* Ignore storage removal errors. */
    }
    setCode(activeExercise.initialCode);
    setOutput(t.outputPlaceholder);
    setResultState("idle");
    setFeedback("");
    setArtifacts([]);
  }

  const passedSet = useMemo(() => new Set(passedIds), [passedIds]);

  async function runCode(source = code, options?: { flagSubmission?: string; httpProbe?: CtfHttpProbe }) {
    if (running) return;
    setRunning(true);
    setResultState("idle");
    setFeedback("");
    setArtifacts([]);
    setOutput(t.sending);
    try {
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          code: source,
          language,
          lessonId,
          exerciseId: activeExercise.id,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          ...(options?.flagSubmission ? { flagSubmission: options.flagSubmission } : {}),
          ...(options?.httpProbe ? { httpProbe: options.httpProbe } : {}),
        }),
      });
      const result = await response.json();
      setArtifacts(normalizeExecutionArtifacts(result.artifacts));
      if (response.status === 401) {
        setHasSession(false);
        router.refresh();
      }
      const text =
        result.code === "SESSION_EXPIRED"
          ? t.sessionExpired
          : [result.stdout, result.stderr && localizeBackendMessage(result.stderr, locale)]
              .filter(Boolean)
              .join("\n")
              .trimEnd() || localizeBackendMessage(result.message || t.noOutput, locale);
      setOutput(text);

      const executed = response.ok && result.status === "SUCCESS";
      const success = executed && result.correct === true;
      setResultState(success ? "success" : executed && result.correct === false ? "incorrect" : "error");
      setFeedback(typeof result.feedback === "string" ? localizeBackendMessage(result.feedback, locale) : "");

      if (success) {
        if (result.flagValidated === true) {
          setValidatedFlagIds((previous) => previous.includes(activeExercise.id) ? previous : [...previous, activeExercise.id]);
        }
        const serverPassed = Array.isArray(result.passedExercises)
          ? result.passedExercises.filter((id: unknown): id is string => typeof id === "string")
          : [];
        const hadPassedAlready = passedSet.has(activeExercise.id);
        const mergedPassed = Array.from(new Set([...passedIds, activeExercise.id, ...serverPassed]));
        const progressed = !hadPassedAlready || mergedPassed.length > passedIds.length;
        setPassedIds(mergedPassed);

        if (hasSession && response.status !== 401 && (result.lessonCompleted === true || progressed)) {
          router.refresh();
        }
      }
    } catch {
      setOutput(t.connectionError);
      setResultState("error");
      setFeedback("");
    } finally {
      setRunning(false);
    }
  }

  const fileExtension = getLanguage(language)?.extension ?? language;
  const totalExercises = normalizedExercises.length;
  const completedCount = normalizedExercises.filter((item) => passedSet.has(item.id)).length;
  const progressPercent = totalExercises > 0 ? Math.round((completedCount / totalExercises) * 100) : 0;
  const allPassed = totalExercises > 0 && completedCount >= totalExercises;
  const showExpectedOutput = Boolean(exercises && exercises.length > 0) || expectedOutput !== null;

  const nextUnpassedIndex = normalizedExercises.findIndex((item, idx) => idx !== safeIndex && !passedSet.has(item.id));
  const nextExerciseIndex = safeIndex + 1 < totalExercises ? safeIndex + 1 : nextUnpassedIndex;
  const showNextExerciseButton = nextExerciseIndex !== -1 && (resultState === "success" || passedSet.has(activeExercise.id));

  const activeTabId = `lesson-exercise-tab-${lessonId}-${activeExercise.id}`;
  const activePanelId = `lesson-exercise-panel-${lessonId}-${activeExercise.id}`;

  function handleExerciseTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % normalizedExercises.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + normalizedExercises.length) % normalizedExercises.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = normalizedExercises.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    selectExercise(nextIndex);
    exerciseTabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="lesson-workbench-stack">
      <div className="exercise-progress-header">
        <span className="exercise-progress-count">
          {completedCount} / {totalExercises} {t.exercisesCompletedBadge}
        </span>
        <div
          className="progress-track"
          role="progressbar"
          aria-label={t.exercisesWord}
          aria-valuenow={completedCount}
          aria-valuemin={0}
          aria-valuemax={totalExercises}
        >
          <span style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      <div className="exercise-stepper" role="tablist" aria-label={t.exercisesWord}>
        {normalizedExercises.map((exercise, index) => {
          const isActive = index === safeIndex;
          const isPassed = passedSet.has(exercise.id);
          const tabId = `lesson-exercise-tab-${lessonId}-${exercise.id}`;
          return (
            <button
              key={exercise.id}
              ref={(element) => { exerciseTabRefs.current[index] = element; }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              aria-controls={activePanelId}
              className={`exercise-tab${isActive ? " is-active" : ""}${isPassed ? " is-passed" : ""}`}
              onClick={() => selectExercise(index)}
              onKeyDown={(event) => handleExerciseTabKeyDown(event, index)}
            >
              <span className="exercise-tab-num">{String(index + 1).padStart(2, "0")}</span>
              {isPassed && (
                <span className="exercise-tab-check" aria-hidden="true">
                  ✓
                </span>
              )}
              <span className="exercise-tab-title">{exercise.title}</span>
            </button>
          );
        })}
      </div>

      <div
        id={activePanelId}
        role="tabpanel"
        aria-labelledby={activeTabId}
        className="exercise-prompt-card"
      >
        <div className="exercise-prompt-head">
          <p className="eyebrow">
            {t.exerciseWord} {safeIndex + 1} {t.exerciseOf} {totalExercises}
          </p>
          <h3>{activeExercise.title}</h3>
        </div>
        {activeExercise.prompt.trim() !== "" && <RichContent source={activeExercise.prompt} />}
        {activeExercise.hint.trim() !== "" && (
          <div className="exercise-hint-wrap">
            <button
              type="button"
              className="exercise-hint-toggle"
              aria-expanded={showHint}
              onClick={() => setShowHint((prev) => !prev)}
            >
              {showHint ? t.hideHint : t.showHint}
            </button>
            {showHint && (
              <div className="exercise-hint-box">
                <RichContent source={activeExercise.hint} />
              </div>
            )}
          </div>
        )}
      </div>

      {language === "ciberseguridad-ctf" && (
        <CtfToolkitPanel
          locale={locale}
          exerciseTitle={activeExercise.title}
          exercisePrompt={activeExercise.prompt}
          labFiles={activeExercise.labFiles ?? labFiles}
          flagsFound={validatedFlagIds.length}
          onSubmitFlag={(flag) => void runCode(code, { flagSubmission: flag })}
          onHttpProbe={(httpProbe) => void runCode(code, { httpProbe })}
        />
      )}
      <section className="workbench" aria-label={`${t.editorName}: ${activeExercise.title}`}>
        {showExpectedOutput && (
          <div className="expected-output">
            <span>{t.expected}</span>
            <pre>{activeExercise.expectedOutput === "" ? t.emptyOutput : activeExercise.expectedOutput}</pre>
          </div>
        )}
        <div className="workbench-topbar">
          <div className="editor-file">
            <span className="file-dot" aria-hidden="true" /> {t.fileName}.{fileExtension}
          </div>
          <span className="editor-language">{languageName}</span>
          <button className="reset-editor" type="button" disabled={running} onClick={resetExercise}>
            {t.reset}
          </button>
        </div>
        <PracticeEditor
          key={`${lessonId}:${activeExercise.id}`}
          language={language}
          label={`${t.editorName}: ${activeExercise.title}`}
          value={code}
          readOnly={false}
          onChange={setCode}
          onRun={runCode}
        />
        {(language === "html" || language === "css") && (
          <BrowserPreview language={language} code={code} previewHtml={activeExercise.previewHtml} locale={locale} />
        )}
        <p className="editor-hint" id="editor-hint">
          {locale === "es"
            ? "Tab sangra · Mayús + Tab reduce sangría · Esc y luego Tab sale del editor · Ctrl o ⌘ + Enter ejecuta."
            : "Tab indents · Shift + Tab outdents · Escape then Tab leaves the editor · Ctrl or ⌘ + Enter runs."}
        </p>
        <div
          className={`terminal${resultState === "success" ? " terminal-success" : resultState === "incorrect" || resultState === "error" ? " terminal-error" : ""}`}
          aria-live="polite"
          aria-label={t.executionOutput}
        >
          <div className="terminal-heading">
            <span>{t.resultLabel}</span>
            {resultState === "success" ? (
              <strong>{t.correct}</strong>
            ) : resultState === "incorrect" ? (
              <strong>{t.incorrect}</strong>
            ) : resultState === "error" ? (
              <strong>{t.executionError}</strong>
            ) : null}
          </div>
          <pre>{output}</pre>
          {feedback && <p className="terminal-feedback">{feedback}</p>}
        </div>
        <ExecutionArtifacts artifacts={artifacts} locale={locale} />
        <div className="run-row">
          <button className="run-button" type="button" onClick={() => void runCode()} disabled={running}>
            <span aria-hidden="true">{running ? "◌" : "▶"}</span> {running ? t.running : t.run}
          </button>
          {showNextExerciseButton && (
            <button
              type="button"
              className="secondary-button"
              onClick={() => selectExercise(nextExerciseIndex)}
            >
              {t.nextExercise} →
            </button>
          )}
          <span className="save-note">{hasSession ? t.progressSaved : t.editorSignIn}</span>
          {!hasSession && (
            <Link className="small-login" href={localizedPath(locale, "/login")}>
              {t.login}
            </Link>
          )}
        </div>
      </section>

      {allPassed && (
        <div className="unlock-celebration-banner" role="status" aria-live="polite">
          <p className="unlock-celebration-title">✓ {t.lessonAllPassedTitle}</p>
          {hasSession && nextHref ? (
            <Link className="primary-button" href={nextHref}>
              {nextIsExam ? t.lessonAllPassedExam : t.lessonAllPassedNextLesson}
              {nextLabel ? `: ${nextLabel}` : ""} →
            </Link>
          ) : !hasSession ? (
            <div className="unlock-celebration-guest">
              <p>{t.guestExerciseHint}</p>
              <Link className="primary-button" href={localizedPath(locale, "/login")}>
                {t.login} →
              </Link>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
