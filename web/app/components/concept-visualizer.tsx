"use client";

import { useEffect, useMemo, useState } from "react";
import type { Language } from "@/lib/catalog";
import { messages, type Locale } from "@/lib/i18n";

type Step = 0 | 1 | 2;

type Props = {
  language: Language;
  sampleCode: string;
  expectedOutput?: string | null;
  locale: Locale;
};

function formatSnippet(code: string): string {
  const lines = code
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter((line) => line.trim().length > 0)
    .slice(0, 5)
    .map((line) => (line.length > 68 ? `${line.slice(0, 65)}...` : line));
  return lines.join("\n") || "// ...";
}

function formatOutput(expectedOutput?: string | null): string {
  const trimmed = expectedOutput?.trim();
  if (!trimmed) return "(stdout)";
  const lines = trimmed
    .split(/\r?\n/)
    .slice(0, 5)
    .map((line) => (line.length > 56 ? `${line.slice(0, 53)}...` : line));
  return lines.join("\n");
}

export function ConceptVisualizer({ language, sampleCode, expectedOutput, locale }: Props) {
  const t = messages(locale);
  const [step, setStep] = useState<Step>(0);
  const [auto, setAuto] = useState(false);

  const stepNames: readonly [string, string, string] = [t.stepCode, t.stepRuntime, t.stepOutput];
  const snippet = useMemo(() => formatSnippet(sampleCode), [sampleCode]);
  const outputPreview = useMemo(() => formatOutput(expectedOutput), [expectedOutput]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!media.matches) {
      setAuto(true);
    }
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setAuto(false);
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!auto) return;
    const timer = window.setInterval(() => {
      setStep((prev) => ((prev + 1) % 3) as Step);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [auto]);

  const fileLabel = `${locale === "es" ? "ejemplo" : "example"}.${language.extension}`;

  return (
    <section className="concept-visualizer" aria-label={t.visualizerLabel}>
      <div className="visualizer-head">
        <p className="eyebrow" style={{ marginBottom: 0 }}>{t.visualizerLabel}</p>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ color: "var(--ui-muted)", font: "600 0.75rem/1.2 var(--mono)" }}>
            {step + 1}/3 · {stepNames[step]}
          </span>
          <span className="visualizer-runtime-badge">{language.runtime}</span>
        </div>
      </div>

      <div className="visualizer-stage">
        <div className={`visualizer-node${step === 0 ? " is-active" : ""}`}>
          <span style={{ color: "var(--ui-muted)", font: "600 0.75rem/1.2 var(--mono)" }}>{fileLabel}</span>
          <pre className="visualizer-code">{snippet}</pre>
        </div>

        <div className="visualizer-connector" aria-hidden="true">→</div>

        <div className={`visualizer-node visualizer-node-runtime${step === 1 ? " is-active" : ""}`}>
          <div className="visualizer-runtime">
            <span className={`visualizer-gear${step === 1 ? " is-spinning" : ""}`} aria-hidden="true">⚙</span>
            <strong>{language.runtime}</strong>
            <span>{t.stepRuntime}</span>
          </div>
        </div>

        <div className="visualizer-connector" aria-hidden="true">→</div>

        <div className={`visualizer-node${step === 2 ? " is-active" : ""}`}>
          <span style={{ color: "var(--ui-muted)", font: "600 0.75rem/1.2 var(--mono)" }}>{t.stepOutput}</span>
          <pre className="visualizer-output">{outputPreview}</pre>
        </div>
      </div>

      <div className="visualizer-controls">
        <button
          type="button"
          className="visualizer-step-btn"
          onClick={() => {
            setAuto(false);
            setStep((prev) => ((prev + 2) % 3) as Step);
          }}
        >
          {t.prevStep}
        </button>

        <div className="visualizer-dots">
          {stepNames.map((stepName, idx) => {
            const index = idx as Step;
            return (
              <button
                key={stepName}
                type="button"
                className={`visualizer-dot${step === index ? " is-active" : ""}`}
                aria-label={stepName}
                aria-current={step === index ? "step" : undefined}
                onClick={() => {
                  setAuto(false);
                  setStep(index);
                }}
              />
            );
          })}
        </div>

        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            type="button"
            className="visualizer-step-btn"
            onClick={() => {
              setAuto(false);
              setStep((prev) => ((prev + 1) % 3) as Step);
            }}
          >
            {t.nextStep}
          </button>
          <button
            type="button"
            className="visualizer-step-btn"
            aria-pressed={auto}
            onClick={() => setAuto((prev) => !prev)}
          >
            {auto ? t.pause : t.autoPlay}
          </button>
        </div>
      </div>
    </section>
  );
}
