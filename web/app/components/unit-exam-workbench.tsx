"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { getLanguage } from "@/lib/catalog";
import { localizeBackendMessage, messages, type Locale } from "@/lib/i18n";
import { CodeBlock, RichContent } from "./rich-content";
import { BrowserPreview } from "./browser-preview";
import { ExecutionArtifacts, normalizeExecutionArtifacts } from "./execution-artifacts";
import { CtfToolkitPanel, type CtfHttpProbe } from "./ctf-toolkit-panel";

type LessonLabFile = { path: string; content: string };

function InlineExamText({ source }: { source: string }) {
  return source.split(/(`[^`]+`)/g).map((part, index) =>
    index % 2 ? <code key={index}>{part.slice(1, -1)}</code> : part,
  );
}

const PracticeEditor = dynamic(() => import("./practice-editor").then((module) => module.PracticeEditor), { ssr: false });

export type UnitExamQuestion = {
  id: string;
  prompt: string;
  codeSnippet?: string | null;
  options: string[];
};

export type UnitExamPracticalTask = {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  initialCode: string;
  expectedOutput: string;
  previewHtml?: string | null;
  labFiles?: LessonLabFile[] | null;
};

export type UnitExam = {
  id: string;
  conceptId: string;
  title: string;
  description: string;
  passingScore: number;
  xpReward: number;
  theoryQuestions: UnitExamQuestion[];
  practicalTasks: UnitExamPracticalTask[];
};

export type UnitExamProgress = {
  examId: string;
  passed: boolean;
  theoryScore: number;
  theoryPassed: boolean;
  passedPracticals: string[];
  attemptsCount: number;
};

export type UnitExamTheoryResult = {
  examId: string;
  theoryScore: number;
  passingScore: number;
  theoryPassed: boolean;
  examPassed: boolean;
  xpAwarded: number;
  questionResults: {
    questionId: string;
    correct: boolean;
    selectedIndex: number;
    correctIndex: number;
    explanation: string;
  }[];
};

type Props = {
  language: string;
  languageName: string;
  locale: Locale;
  unitTitle: string;
  exam: UnitExam;
  accountId: string;
  initialProgress: UnitExamProgress | null;
  nextUnitHref?: string;
  nextUnitTitle?: string;
  courseHref: string;
};

export function UnitExamWorkbench({
  language,
  languageName,
  locale,
  unitTitle,
  exam,
  accountId,
  initialProgress,
  nextUnitHref,
  nextUnitTitle,
  courseHref,
}: Props) {
  const t = messages(locale);
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"theory" | "practical">("theory");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [theorySubmitting, setTheorySubmitting] = useState(false);
  const [theoryError, setTheoryError] = useState("");
  const [theoryResult, setTheoryResult] = useState<UnitExamTheoryResult | null>(null);
  const [theoryPassed, setTheoryPassed] = useState<boolean>(initialProgress?.theoryPassed ?? false);
  const [bestTheoryScore, setBestTheoryScore] = useState<number>(initialProgress?.theoryScore ?? 0);

  const [activeTaskIndex, setActiveTaskIndex] = useState<number>(0);
  const [passedPracticals, setPassedPracticals] = useState<string[]>(initialProgress?.passedPracticals ?? []);
  const [examPassed, setExamPassed] = useState<boolean>(initialProgress?.passed ?? false);

  const safeTaskIndex =
    exam.practicalTasks.length > 0 ? Math.min(Math.max(activeTaskIndex, 0), exam.practicalTasks.length - 1) : 0;
  const activeTask = exam.practicalTasks[safeTaskIndex] ?? null;

  const [code, setCode] = useState(activeTask?.initialCode ?? "");
  const [draftLoaded, setDraftLoaded] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<string>(t.outputPlaceholder);
  const [resultState, setResultState] = useState<"idle" | "success" | "incorrect" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [artifacts, setArtifacts] = useState<ReturnType<typeof normalizeExecutionArtifacts>>([]);
  const [validatedFlagIds, setValidatedFlagIds] = useState<string[]>([]);

  const draftKey = activeTask ? `codenexus-exam-draft:${accountId}:${exam.id}:${activeTask.id}` : "";

  useEffect(() => {
    if (!initialProgress) return;
    setTheoryPassed((prev) => prev || initialProgress.theoryPassed);
    setBestTheoryScore((prev) => Math.max(prev, initialProgress.theoryScore));
    setPassedPracticals((prev) => Array.from(new Set([...prev, ...initialProgress.passedPracticals])));
    setExamPassed((prev) => prev || initialProgress.passed);
  }, [initialProgress]);

  useEffect(() => {
    if (!activeTask) return;
    setDraftLoaded(false);
    let nextCode = activeTask.initialCode;
    try {
      const draft = localStorage.getItem(draftKey);
      if (draft !== null && draft.length <= 20_000) nextCode = draft;
    } catch {
      /* The editor remains usable if browser storage is unavailable. */
    }
    setCode(nextCode);
    setDraftLoaded(true);
  }, [draftKey, activeTask]);

  useEffect(() => {
    if (!draftLoaded || !activeTask || !draftKey) return;
    const timer = window.setTimeout(() => {
      try {
        if (code === activeTask.initialCode) localStorage.removeItem(draftKey);
        else localStorage.setItem(draftKey, code);
      } catch {
        /* Keep the current draft in memory if storage is full. */
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [code, draftKey, draftLoaded, activeTask]);

  const passedPracticalsSet = useMemo(() => new Set(passedPracticals), [passedPracticals]);
  const passedPracticalsCount = exam.practicalTasks.filter((task) => passedPracticalsSet.has(task.id)).length;
  const allPracticalsPassed = exam.practicalTasks.length > 0 && passedPracticalsCount >= exam.practicalTasks.length;

  function selectAnswer(questionId: string, optionIndex: number) {
    if (theoryResult) return;
    setTheoryError("");
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  }

  async function submitTheory(event: FormEvent) {
    event.preventDefault();
    if (theorySubmitting) return;

    const allAnswered = exam.theoryQuestions.every((q) => typeof answers[q.id] === "number");
    if (!allAnswered) {
      setTheoryError(t.unansweredQuestionsNotice);
      return;
    }

    setTheorySubmitting(true);
    setTheoryError("");
    try {
      const formattedAnswers = exam.theoryQuestions.map((q) => ({
        questionId: q.id,
        selectedIndex: answers[q.id],
      }));
      const response = await fetch("/api/exams/theory", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ examId: exam.id, answers: formattedAnswers, locale }),
      });
      const payload = await response.json();

      if (response.status === 401) {
        setTheoryError(t.sessionExpired);
        router.refresh();
        return;
      }
      if (!response.ok) {
        setTheoryError(
          typeof payload.message === "string" ? localizeBackendMessage(payload.message, locale) : t.connectionError,
        );
        return;
      }

      const result = payload as UnitExamTheoryResult;
      setTheoryResult(result);
      setBestTheoryScore((prev) => Math.max(prev, result.theoryScore));
      if (result.theoryPassed) setTheoryPassed(true);
      if (result.examPassed) setExamPassed(true);
      if (result.theoryPassed || result.examPassed) {
        router.refresh();
      }
    } catch {
      setTheoryError(t.connectionError);
    } finally {
      setTheorySubmitting(false);
    }
  }

  function retryTheory() {
    setTheoryResult(null);
    setTheoryError("");
    setAnswers({});
  }

  function selectTask(index: number) {
    if (index < 0 || index >= exam.practicalTasks.length || index === safeTaskIndex) return;
    const nextTask = exam.practicalTasks[index];
    setActiveTaskIndex(index);
    setShowHint(false);
    setDraftLoaded(false);
    setCode(nextTask.initialCode);
    setOutput(t.outputPlaceholder);
    setResultState("idle");
    setFeedback("");
    setArtifacts([]);
  }

  function resetTaskEditor() {
    if (!activeTask) return;
    try {
      if (draftKey) localStorage.removeItem(draftKey);
    } catch {
      /* Ignore storage removal errors. */
    }
    setCode(activeTask.initialCode);
    setOutput(t.outputPlaceholder);
    setResultState("idle");
    setFeedback("");
    setArtifacts([]);
  }

  async function runPractical(source = code, options?: { flagSubmission?: string; httpProbe?: CtfHttpProbe }) {
    if (!activeTask || running) return;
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
          examId: exam.id,
          taskId: activeTask.id,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          ...(options?.flagSubmission ? { flagSubmission: options.flagSubmission } : {}),
          ...(options?.httpProbe ? { httpProbe: options.httpProbe } : {}),
        }),
      });
      const result = await response.json();
      setArtifacts(normalizeExecutionArtifacts(result.artifacts));
      if (response.status === 401) {
        setOutput(t.sessionExpired);
        setResultState("error");
        setFeedback("");
        router.refresh();
        return;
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
          setValidatedFlagIds((previous) => previous.includes(activeTask.id) ? previous : [...previous, activeTask.id]);
        }
        const serverPassed = Array.isArray(result.passedPracticals)
          ? result.passedPracticals.filter((id: unknown): id is string => typeof id === "string")
          : [];
        setPassedPracticals((prev) => Array.from(new Set([...prev, activeTask.id, ...serverPassed])));
        if (result.examPassed === true) {
          setExamPassed(true);
        }
        router.refresh();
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
  const nextUnpassedTaskIndex = exam.practicalTasks.findIndex(
    (task, idx) => idx !== safeTaskIndex && !passedPracticalsSet.has(task.id),
  );
  const nextTaskIndex = safeTaskIndex + 1 < exam.practicalTasks.length ? safeTaskIndex + 1 : nextUnpassedTaskIndex;
  const showNextTaskButton =
    Boolean(activeTask) && nextTaskIndex !== -1 && (resultState === "success" || (activeTask ? passedPracticalsSet.has(activeTask.id) : false));

  return (
    <div className="unit-exam-workbench">
      <section className="exam-score-banner" aria-label={exam.title}>
        <div className="exam-score-head">
          <div>
            <p className="eyebrow">
              {t.unitExamLabel} · {unitTitle}
            </p>
            <h1>{exam.title}</h1>
            <p className="exam-description">{exam.description}</p>
          </div>
          <div className="exam-score-badges">
            <span className="level-chip">+{exam.xpReward} XP</span>
            {examPassed && <span className="practice-completed">✓ {t.completedWord}</span>}
          </div>
        </div>
        <div className="exam-score-metrics">
          <div className="exam-metric">
            <span>{t.theoryScoreLabel}</span>
            <strong>
              {bestTheoryScore}% / {exam.passingScore}% {theoryPassed ? "✓" : ""}
            </strong>
          </div>
          <div className="exam-metric">
            <span>{t.practicalTasksProgress}</span>
            <strong>
              {passedPracticalsCount} / {exam.practicalTasks.length} {allPracticalsPassed ? "✓" : ""}
            </strong>
          </div>
        </div>
      </section>

      {examPassed && (
        <div className="unlock-celebration-banner" role="status" aria-live="polite">
          <div>
            <p className="unlock-celebration-title">✓ {t.examPassedBannerTitle}</p>
            <p className="unlock-celebration-desc">{t.examPassedBannerDesc}</p>
          </div>
          <Link className="primary-button" href={nextUnitHref ?? courseHref}>
            {nextUnitHref
              ? `${t.unlockNextUnitCta}${nextUnitTitle ? `: ${nextUnitTitle}` : ""} →`
              : t.backToCourseOverview}
          </Link>
        </div>
      )}

      <div className="exam-tabs" role="tablist" aria-label={t.unitExamLabel}>
        <button
          id={`exam-tab-theory-${exam.id}`}
          type="button"
          role="tab"
          aria-selected={activeTab === "theory"}
          aria-controls={`exam-panel-theory-${exam.id}`}
          className={`exam-tab${activeTab === "theory" ? " is-active" : ""}${theoryPassed ? " is-passed" : ""}`}
          onClick={() => setActiveTab("theory")}
        >
          <span>{t.examTheoryTab}</span>
          {theoryPassed && <span aria-hidden="true">✓</span>}
        </button>
        <button
          id={`exam-tab-practical-${exam.id}`}
          type="button"
          role="tab"
          aria-selected={activeTab === "practical"}
          aria-controls={`exam-panel-practical-${exam.id}`}
          className={`exam-tab${activeTab === "practical" ? " is-active" : ""}${allPracticalsPassed ? " is-passed" : ""}`}
          onClick={() => setActiveTab("practical")}
        >
          <span>{t.examPracticalTab}</span>
          {allPracticalsPassed && <span aria-hidden="true">✓</span>}
        </button>
      </div>

      {activeTab === "theory" && (
        <section
          id={`exam-panel-theory-${exam.id}`}
          role="tabpanel"
          aria-labelledby={`exam-tab-theory-${exam.id}`}
          className="exam-theory-panel"
        >
          <p className="exam-theory-intro">
            {t.examTheoryIntro}{" "}
            <strong>
              {t.theoryScoreLabel}: {exam.passingScore}%
            </strong>
          </p>

          <form onSubmit={(event) => void submitTheory(event)} className="exam-theory-form">
            {exam.theoryQuestions.map((question, qIndex) => {
              const selected = answers[question.id];
              const qResult = theoryResult?.questionResults.find((item) => item.questionId === question.id);

              return (
                <fieldset className="exam-question-card" key={question.id}>
                  <legend className="exam-question-prompt">
                    {qIndex + 1}. <InlineExamText source={question.prompt} />
                  </legend>

                  {question.codeSnippet && (
                    <div className="hero-terminal exam-question-code">
                      <CodeBlock code={question.codeSnippet} language={language} showLineNumbers={false} />
                    </div>
                  )}

                  <div className="exam-options-list">
                    {question.options.map((option, optionIdx) => {
                      const isSelected = qResult ? qResult.selectedIndex === optionIdx : selected === optionIdx;
                      const isCorrectOption = Boolean(qResult && qResult.correctIndex === optionIdx);
                      const isWrongSelection = Boolean(qResult && !qResult.correct && qResult.selectedIndex === optionIdx);

                      const optionClasses = [
                        "exam-option-label",
                        isSelected ? "is-selected" : "",
                        isCorrectOption ? "is-correct" : "",
                        isWrongSelection ? "is-wrong" : "",
                      ]
                        .filter(Boolean)
                        .join(" ");

                      return (
                        <label className={optionClasses} key={`${question.id}-${optionIdx}`}>
                          <input
                            type="radio"
                            name={`exam-question-${question.id}`}
                            value={optionIdx}
                            checked={isSelected}
                            disabled={Boolean(theoryResult)}
                            onChange={() => selectAnswer(question.id, optionIdx)}
                          />
                          <span className="exam-option-text"><InlineExamText source={option} /></span>
                          {isCorrectOption && (
                            <span className="exam-option-mark" aria-hidden="true">
                              ✓
                            </span>
                          )}
                          {isWrongSelection && (
                            <span className="exam-option-mark" aria-hidden="true">
                              ✗
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>

                  {qResult?.explanation && (
                    <p className="exam-explanation">
                      <strong>{qResult.correct ? "✓" : "✗"}</strong> <InlineExamText source={qResult.explanation} />
                    </p>
                  )}
                </fieldset>
              );
            })}

            {theoryError && (
              <div className="notice" role="alert">
                {theoryError}
              </div>
            )}

            {theoryResult && (
              <div
                className={`exam-theory-feedback${theoryResult.theoryPassed ? " is-passed" : " is-failed"}`}
                role="status"
                aria-live="polite"
              >
                <strong>
                  {theoryResult.theoryScore}% / {theoryResult.passingScore}%
                </strong>
                <p>{theoryResult.theoryPassed ? t.theoryPassedMsg : t.theoryFailedMsg}</p>
              </div>
            )}

            <div className="exam-theory-actions">
              {!theoryResult ? (
                <button type="submit" className="primary-button" disabled={theorySubmitting || exam.theoryQuestions.length === 0}>
                  {theorySubmitting ? t.submittingTheory : t.submitTheoryExam}
                </button>
              ) : (
                <>
                  <button type="button" className="secondary-button" onClick={retryTheory}>
                    {t.retryTheoryExam}
                  </button>
                  {theoryResult.theoryPassed && exam.practicalTasks.length > 0 && !allPracticalsPassed && (
                    <button type="button" className="primary-button" onClick={() => setActiveTab("practical")}>
                      {t.examPracticalTab} →
                    </button>
                  )}
                </>
              )}
            </div>
          </form>
        </section>
      )}

      {activeTab === "practical" && (
        <section
          id={`exam-panel-practical-${exam.id}`}
          role="tabpanel"
          aria-labelledby={`exam-tab-practical-${exam.id}`}
          className="exam-practical-panel"
        >
          {activeTask ? (
            <div className="lesson-workbench-stack">
              <div className="exercise-stepper" role="tablist" aria-label={t.examPracticalTab}>
                {exam.practicalTasks.map((task, index) => {
                  const isActive = index === safeTaskIndex;
                  const isPassed = passedPracticalsSet.has(task.id);
                  return (
                    <button
                      key={task.id}
                      id={`exam-task-tab-${exam.id}-${task.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`exam-task-panel-${exam.id}-${activeTask.id}`}
                      className={`exercise-tab${isActive ? " is-active" : ""}${isPassed ? " is-passed" : ""}`}
                      onClick={() => selectTask(index)}
                    >
                      <span className="exercise-tab-num">{String(index + 1).padStart(2, "0")}</span>
                      {isPassed && (
                        <span className="exercise-tab-check" aria-hidden="true">
                          ✓
                        </span>
                      )}
                      <span className="exercise-tab-title">{task.title}</span>
                    </button>
                  );
                })}
              </div>

              <div
                id={`exam-task-panel-${exam.id}-${activeTask.id}`}
                role="tabpanel"
                aria-labelledby={`exam-task-tab-${exam.id}-${activeTask.id}`}
                className="exercise-prompt-card"
              >
                <div className="exercise-prompt-head">
                  <p className="eyebrow">
                    {t.exerciseWord} {safeTaskIndex + 1} {t.exerciseOf} {exam.practicalTasks.length}
                  </p>
                  <h3>{activeTask.title}</h3>
                </div>
                {activeTask.prompt.trim() !== "" && <RichContent source={activeTask.prompt} />}
                {activeTask.hint.trim() !== "" && (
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
                        <RichContent source={activeTask.hint} />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {language === "ciberseguridad-ctf" && (
                <CtfToolkitPanel
                  locale={locale}
                  labFiles={activeTask.labFiles}
                  flagsFound={validatedFlagIds.length}
                  onSubmitFlag={(flag) => void runPractical(code, { flagSubmission: flag })}
                  onHttpProbe={(httpProbe) => void runPractical(code, { httpProbe })}
                />
              )}
              <section className="workbench" aria-label={`${t.editorName}: ${activeTask.title}`}>
                <div className="expected-output">
                  <span>{t.expected}</span>
                  <pre>{activeTask.expectedOutput === "" ? t.emptyOutput : activeTask.expectedOutput}</pre>
                </div>
                <div className="workbench-topbar">
                  <div className="editor-file">
                    <span className="file-dot" aria-hidden="true" /> {t.fileName}.{fileExtension}
                  </div>
                  <span className="editor-language">{languageName}</span>
                  <button className="reset-editor" type="button" disabled={running} onClick={resetTaskEditor}>
                    {t.reset}
                  </button>
                </div>
                <PracticeEditor
                  key={`${exam.id}:${activeTask.id}`}
                  language={language}
                  label={`${t.editorName}: ${activeTask.title}`}
                  value={code}
                  readOnly={false}
                  onChange={setCode}
                  onRun={runPractical}
                />
                {(language === "html" || language === "css") && (
                  <BrowserPreview language={language} code={code} previewHtml={activeTask.previewHtml} locale={locale} />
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
                  <button className="run-button" type="button" onClick={() => void runPractical()} disabled={running}>
                    <span aria-hidden="true">{running ? "◌" : "▶"}</span> {running ? t.running : t.run}
                  </button>
                  {showNextTaskButton && (
                    <button type="button" className="secondary-button" onClick={() => selectTask(nextTaskIndex)}>
                      {t.nextExercise} →
                    </button>
                  )}
                  <span className="save-note">{t.progressSaved}</span>
                </div>
              </section>
            </div>
          ) : null}
        </section>
      )}
    </div>
  );
}
