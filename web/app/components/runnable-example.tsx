"use client";

import { useState, type ReactNode } from "react";
import { localizeBackendMessage, messages, type Locale } from "@/lib/i18n";
import { BrowserPreview } from "./browser-preview";
import { ExecutionArtifacts, normalizeExecutionArtifacts } from "./execution-artifacts";

export function RunnableExample({ children, lessonId, exampleId, language, locale, expected, code, previewHtml }: {
  children: ReactNode;
  lessonId: string;
  exampleId: string;
  language: string;
  locale: Locale;
  expected?: string;
  code?: string;
  previewHtml?: string | null;
}) {
  const t = messages(locale);
  const es = locale === "es";
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{ output: string; error: boolean; artifacts: ReturnType<typeof normalizeExecutionArtifacts> }>();

  async function run() {
    if (running) return;
    setRunning(true);
    setResult(undefined);
    try {
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lessonId, exampleId, language }),
      });
      const data = await response.json();
      const error = !response.ok || data.status !== "SUCCESS";
      const diagnostic = data.stderr || data.message;
      const output = [data.stdout, diagnostic && localizeBackendMessage(diagnostic, locale)].filter(Boolean).join("\n").trimEnd();
      setResult({
        output: output || (error ? t.executionError : t.noOutput),
        error,
        artifacts: normalizeExecutionArtifacts(data.artifacts),
      });
    } catch {
      setResult({ output: t.connectionError, error: true, artifacts: [] });
    } finally {
      setRunning(false);
    }
  }

  return <div className="runnable-example">
    {children}
    {(language === "html" || language === "css") && code !== undefined && (
      <BrowserPreview language={language} code={code} previewHtml={previewHtml} locale={locale} />
    )}
    <div className="example-actions">
      <span>{es ? "Solo lectura" : "Read only"}</span>
      <button type="button" onClick={run} disabled={running}>
        {running ? t.running : (
          <>
            <span aria-hidden="true">▶</span> {es ? "Ejecutar ejemplo" : "Run example"}
          </>
        )}
      </button>
    </div>
    <div aria-live="polite" aria-busy={running}>
      {result && <pre className={result.error ? "example-result is-error" : "example-result"}>{result.output}</pre>}
    </div>
    {result && <ExecutionArtifacts artifacts={result.artifacts} locale={locale} />}
    {expected && <details className="example-expected">
      <summary>{es ? "Consultar salida esperada" : "Check expected output"}</summary>
      <pre>{expected}</pre>
    </details>}
  </div>;
}
