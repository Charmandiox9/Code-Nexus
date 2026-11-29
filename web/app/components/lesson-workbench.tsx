"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { localizedPath, localizeBackendMessage, messages, type Locale } from "@/lib/i18n";

const PracticeEditor = dynamic(() => import("./practice-editor").then((module) => module.PracticeEditor), { ssr: false });

type Props = {
  language: string;
  languageName: string;
  lessonId: string;
  title: string;
  accountId?: string;
  initialCode: string;
  expectedOutput: string | null;
  signedIn: boolean;
  starterRevision: string;
  isDemo: boolean;
  locale?: Locale;
};

export function LessonWorkbench({ language, languageName, lessonId, title, initialCode, expectedOutput, signedIn, accountId, starterRevision, isDemo, locale = "es" }: Props) {
  const t = messages(locale);
  const router = useRouter();
  const [code, setCode] = useState(initialCode);
  const [hasSession, setHasSession] = useState(signedIn);
  const [draftLoaded, setDraftLoaded] = useState(false);
  const [output, setOutput] = useState(t.outputPlaceholder);
  const [running, setRunning] = useState(false);
  const [resultState, setResultState] = useState<"idle" | "success" | "incorrect" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const draftKey = `codenexus-code-draft:${accountId ?? "guest"}:${language}:${lessonId}:${starterRevision}`;

  useEffect(() => setHasSession(signedIn), [signedIn]);

  useEffect(() => {
    setDraftLoaded(false);
    setCode(initialCode);
    try {
      const draft = localStorage.getItem(draftKey);
      if (!isDemo && draft !== null && draft.length <= 20_000) setCode(draft);
    } catch { /* The editor remains usable if browser storage is unavailable. */ }
    setDraftLoaded(true);
  }, [draftKey, initialCode, isDemo]);

  useEffect(() => {
    if (!draftLoaded || isDemo) return;
    const timer = window.setTimeout(() => {
      try {
        if (code === initialCode) localStorage.removeItem(draftKey);
        else localStorage.setItem(draftKey, code);
      } catch { /* Keep the current draft in memory if storage is full. */ }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [code, draftKey, draftLoaded, initialCode, isDemo]);

  async function runCode(source = code) {
    if (running) return;
    setRunning(true);
    setResultState("idle");
    setFeedback("");
    setOutput(t.sending);
    try {
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: source, language, lessonId }),
      });
      const result = await response.json();
      if (response.status === 401) {
        setHasSession(false);
        router.refresh();
      }
      const text = result.code === "SESSION_EXPIRED"
        ? t.sessionExpired
        : [result.stdout, result.stderr && localizeBackendMessage(result.stderr, locale)].filter(Boolean).join("\n").trimEnd() || localizeBackendMessage(result.message || t.noOutput, locale);
      setOutput(text);
      const executed = response.ok && result.status === "SUCCESS";
      const success = executed && result.correct === true;
      setResultState(success ? "success" : executed && result.correct === false ? "incorrect" : "error");
      setFeedback(typeof result.feedback === "string" ? localizeBackendMessage(result.feedback, locale) : "");
      if (success) router.refresh();
    } catch {
      setOutput(t.connectionError);
      setResultState("error");
      setFeedback("");
    } finally {
      setRunning(false);
    }
  }

  return (
    <section className="workbench" aria-label={`${t.editorName}: ${title}`}>
      {expectedOutput !== null && <div className="expected-output"><span>{t.expected}</span><pre>{expectedOutput === "" ? t.emptyOutput : expectedOutput}</pre></div>}
      <div className="workbench-topbar">
        <div className="editor-file"><span className="file-dot" aria-hidden="true" /> {t.fileName}.{language === "python" ? "py" : language === "javascript" ? "js" : language === "typescript" ? "ts" : language === "java" ? "java" : language === "cpp" ? "cpp" : language === "c" ? "c" : language === "rust" ? "rs" : "sql"}</div>
        <span className="editor-language">{languageName}</span>
        {!isDemo && <button className="reset-editor" type="button" disabled={running} onClick={() => { setCode(initialCode); setOutput(t.outputPlaceholder); setResultState("idle"); setFeedback(""); }}>{t.reset}</button>}
      </div>
      <PracticeEditor language={language} label={t.editorName + ": " + title} value={code} readOnly={isDemo} onChange={setCode} onRun={runCode} />
      <p className="editor-hint" id="editor-hint">{isDemo
        ? (locale === "es" ? "Demostración de solo lectura. Ejecuta con Ctrl o ⌘ + Enter." : "Read-only demo. Run with Ctrl or ⌘ + Enter.")
        : (locale === "es" ? "Tab sangra · Mayús + Tab reduce sangría · Esc y luego Tab sale del editor · Ctrl o ⌘ + Enter ejecuta." : "Tab indents · Shift + Tab outdents · Escape then Tab leaves the editor · Ctrl or ⌘ + Enter runs.")}</p>
      <div className={`terminal${resultState === "success" ? " terminal-success" : resultState === "incorrect" || resultState === "error" ? " terminal-error" : ""}`} aria-live="polite" aria-label={t.executionOutput}>
        <div className="terminal-heading"><span>{t.resultLabel}</span>{resultState === "success" ? <strong>{t.correct}</strong> : resultState === "incorrect" ? <strong>{t.incorrect}</strong> : resultState === "error" ? <strong>{t.executionError}</strong> : null}</div>
        <pre>{output}</pre>
        {feedback && <p className="terminal-feedback">{feedback}</p>}
      </div>
      <div className="run-row">
        <button className="run-button" type="button" onClick={() => void runCode()} disabled={running}>
          <span aria-hidden="true">{running ? "◌" : "▶"}</span> {running ? t.running : t.run}
        </button>
        <span className="save-note">{hasSession ? t.progressSaved : t.editorSignIn}</span>
        {!hasSession && <a className="small-login" href={localizedPath(locale, "/login")}>{t.login}</a>}
      </div>
    </section>
  );
}
