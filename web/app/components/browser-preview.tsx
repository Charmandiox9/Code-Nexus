"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { messages } from "@/lib/i18n";

export interface BrowserPreviewProps {
  language: "html" | "css";
  code: string;
  previewHtml?: string | null;
  locale: Locale;
  title?: string;
}

const DEFAULT_SAMPLE_HTML = `<main class="preview-sample"><h1>Una página bien estructurada</h1><p>Este contenido sirve como lienzo para tus estilos.</p><button type="button">Acción principal</button></main>`;
const BASE_STYLES = `:root{color-scheme:light;font-family:system-ui,sans-serif;color:#202522;background:#fff}*{box-sizing:border-box}body{margin:0;padding:24px;min-height:100vh}img{max-width:100%;height:auto}button,input,select,textarea{font:inherit}`;

function stripUnsafeMarkup(source: string): { markup: string; stripped: boolean } {
  let stripped = false;
  let markup = source.slice(0, 20_000);
  const before = markup;
  // Remove executable or nested browsing elements before parsing. The iframe also
  // receives no sandbox capabilities, and its CSP blocks all network resources.
  markup = markup
    .replace(/<script\b([^>]*)>[\s\S]*?<\/script\s*>/gi, (match, attributes: string) =>
      /\btype\s*=\s*(["'])application\/ld\+json\1/i.test(attributes) ? match : "",
    )
    .replace(/<script\b([^>]*)\/?\s*>/gi, (match, attributes: string) =>
      /\btype\s*=\s*(["'])application\/ld\+json\1/i.test(attributes) ? match : "",
    )
    .replace(/<(?:iframe|object|embed|base|link)\b[^>]*>(?:[\s\S]*?<\/(?:iframe|object)\s*>)?/gi, "")
    .replace(/<meta\b(?=[^>]*\bhttp-equiv\s*=\s*(["'])?refresh\1)[^>]*>/gi, "")
    .replace(/\s+on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s+(?:href|src|srcset|action|formaction|xlink:href)\s*=\s*(?:"\s*javascript\s*:[^"]*"|'\s*javascript\s*:[^']*'|javascript\s*:[^\s>]+)/gi, "")
    .replace(/javascript\s*:/gi, "");
  stripped = markup !== before;
  return { markup, stripped };
}

function escapeCssMarkup(source: string): string {
  return source.replace(/</g, "\\3C ");
}

function extractHtmlDocumentParts(source: string): { headStyles: string; bodyMarkup: string } {
  const headMatches = Array.from(source.matchAll(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/gi));
  const headStyles = headMatches
    .flatMap((headMatch) => Array.from(headMatch[1].matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)))
    .map((styleMatch) => escapeCssMarkup(styleMatch[1]))
    .join("\n");

  const bodyMatch = /<body\b[^>]*>([\s\S]*?)<\/body\s*>/i.exec(source);
  if (bodyMatch) {
    return { headStyles, bodyMarkup: bodyMatch[1] };
  }

  const strippedWrapper = source
    .replace(/<!doctype[^>]*>/gi, "")
    .replace(/<\/?html\b[^>]*>/gi, "")
    .replace(/<head\b[^>]*>[\s\S]*?<\/head\s*>/gi, "")
    .replace(/<\/?body\b[^>]*>/gi, "");

  return { headStyles, bodyMarkup: strippedWrapper };
}

export function BrowserPreview({ language, code, previewHtml, locale, title }: BrowserPreviewProps) {
  const t = messages(locale);
  const [viewport, setViewport] = useState<"mobile" | "desktop">("desktop");
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const safe = useMemo(() => {
    const codeResult = stripUnsafeMarkup(code);
    const fixtureResult = stripUnsafeMarkup(previewHtml || DEFAULT_SAMPLE_HTML);
    const htmlSource = language === "html" ? codeResult.markup : fixtureResult.markup;
    const { headStyles, bodyMarkup } = extractHtmlDocumentParts(htmlSource);
    const styles = language === "css"
      ? [headStyles, escapeCssMarkup(codeResult.markup)].filter(Boolean).join("\n")
      : headStyles;
    const parsed = typeof DOMParser === "undefined"
      ? null
      : new DOMParser().parseFromString(htmlSource, "text/html");
    const tree = parsed ? Array.from(parsed.body.querySelectorAll("*")).map((node) => node.tagName.toLowerCase()) : [];
    const cssRules = language === "css" ? Array.from(codeResult.markup.matchAll(/([^{}]+)\{[^{}]*\}/g)) : [];
    const selectors = cssRules.map((match) => match[1].trim()).filter((selector) => selector && !selector.startsWith("@"));
    return {
      html: bodyMarkup,
      styles,
      stripped: codeResult.stripped || (language === "css" && fixtureResult.stripped),
      elements: tree,
      rules: cssRules.length,
      selectors,
    };
  }, [code, language, previewHtml]);

  const srcDoc = useMemo(() => {
    const stylesheet = safe.styles ? `<style>${safe.styles}</style>` : "";
    return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src 'none'; connect-src 'none'; form-action 'none'; base-uri 'none';"><style>${BASE_STYLES}</style>${stylesheet}</head><body>${safe.html}</body></html>`;
  }, [locale, safe.html, safe.styles]);

  return (
    <section className="browser-preview-card" aria-label={title ?? t.browserPreview.title}>
      <div className="browser-preview-toolbar">
        <span className="browser-preview-title">{title ?? t.browserPreview.title}</span>
        <div className="browser-preview-controls" role="group" aria-label={t.browserPreview.title}>
          <button className="browser-preview-btn" type="button" aria-pressed={viewport === "mobile"} onClick={() => setViewport("mobile")}>{t.browserPreview.mobileViewport}</button>
          <button className="browser-preview-btn" type="button" aria-pressed={viewport === "desktop"} onClick={() => setViewport("desktop")}>{t.browserPreview.desktopViewport}</button>
          <button className="browser-preview-btn" type="button" aria-expanded={inspectorOpen} onClick={() => setInspectorOpen((open) => !open)}>{t.browserPreview.inspectorToggle}</button>
        </div>
      </div>
      {safe.stripped && <p className="browser-preview-warning" role="status">{t.browserPreview.unsafeBlocked}</p>}
      {language === "css" && <p className="browser-preview-fixture">{t.browserPreview.fixtureTitle}</p>}
      <div className="browser-preview-stage">
        <iframe
          sandbox=""
          srcDoc={srcDoc}
          title={title ?? t.browserPreview.previewLabel}
          className="browser-preview-frame"
          data-viewport={viewport}
          style={{ width: viewport === "mobile" ? "min(360px, 100%)" : "100%" }}
          referrerPolicy="no-referrer"
        />
      </div>
      {inspectorOpen && (
        <div className="browser-preview-inspector">
          <div className="browser-preview-inspector-tabs"><span>{t.browserPreview.domTab}</span>{language === "css" && <span>{t.browserPreview.stylesTab}</span>}</div>
          {safe.elements.length === 0 ? <p>{t.browserPreview.inspectorEmpty}</p> : <p>{t.browserPreview.elementsCount.replace("{count}", String(safe.elements.length))}: {safe.elements.join(" · ")}</p>}
          {language === "css" && <><p>{t.browserPreview.rulesCount.replace("{count}", String(safe.rules))}</p><p>{safe.selectors.join(" · ") || t.browserPreview.inspectorEmpty}</p></>}
        </div>
      )}
    </section>
  );
}
