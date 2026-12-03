"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { englishLanguageSummary, getLanguageCategoryLabel, languages } from "@/lib/catalog";
import { examples } from "@/lib/language-examples";
import { localizedPath, messages, type Locale } from "@/lib/i18n";
import { CodeBlock } from "./rich-content";

type Props = {
  locale: Locale;
  lessonCounts?: Record<string, number>;
  firstLessons?: Record<string, string>;
};

const BG_ICON_STYLES: CSSProperties[] = [
  { top: "10%", left: "3.5%" },
  { top: "14%", left: "92.5%" },
  { top: "45%", left: "2.5%" },
  { top: "42%", left: "94.5%" },
  { top: "76%", left: "4.5%" },
  { top: "74%", left: "92%" },
  { top: "6%", left: "51%" },
];

function LanguageDockIcon({ slug }: { slug: string }) {
  const common = {
    className: "hero-dock-icon",
    width: 16,
    height: 16,
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (slug) {
    case "python":
      return (
        <svg {...common}>
          <path d="M5.5 5V3.5a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a1.5 1.5 0 0 1-1.5 1.5H5A2 2 0 0 0 3 10v1a2 2 0 0 0 2 2h1" />
          <path d="M10.5 11v1.5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2V9.5A1.5 1.5 0 0 1 7 8h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-1" />
        </svg>
      );
    case "javascript":
      return (
        <svg {...common}>
          <path d="M5.5 3.5H4.5a1 1 0 0 0-1 1v2.2a1 1 0 0 1-.8 1 1 1 0 0 1 .8 1v2.3a1 1 0 0 0 1 1h1" />
          <path d="M10.5 3.5h1a1 1 0 0 1 1 1v2.2a1 1 0 0 0 .8 1 1 1 0 0 0-.8 1v2.3a1 1 0 0 1-1 1h-1" />
        </svg>
      );
    case "typescript":
      return (
        <svg {...common}>
          <path d="M8 2 13 4.2v3.6c0 3.1-2.1 5.4-5 6.2-2.9-.8-5-3.1-5-6.2V4.2L8 2Z" />
          <path d="M5.5 6.5h5M8 6.5v4.5" />
        </svg>
      );
    case "java":
      return (
        <svg {...common}>
          <path d="M4 7.5h6.5v3a3 3 0 0 1-3 3h-.5a3 3 0 0 1-3-3v-3Z" />
          <path d="M10.5 8.5h1.2a1.3 1.3 0 0 1 0 2.6h-1.2" />
          <path d="M6 4.8c0-.9.8-1.3.8-2.3M8.5 4.8c0-.9.8-1.3.8-2.3" />
        </svg>
      );
    case "c":
      return (
        <svg {...common}>
          <path d="M11.8 5.2A4.5 4.5 0 1 0 11.8 10.8" />
          <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "html":
      return (
        <svg {...common}>
          <rect x="6" y="7" width="32" height="30" rx="6" />
          <path d="M16 17l-5 5 5 5M28 17l5 5-5 5M24 14l-4 16" />
        </svg>
      );
    case "css":
      return (
        <svg {...common}>
          <path d="M10 8h24l-2.5 23L22 36l-9.5-5L10 8Z" />
          <path d="M16 16h12l-.6 6-5.4 2-5.4-2-.3-3" />
          <path d="M16.5 27.5 22 29.5l5.5-2" />
        </svg>
      );
    case "express-node":
      return (
        <svg {...common}>
          <path d="M3 8h4l2-3h6l2 3h4v8H3zM7 8l2 5h6l2-5M10 13v3m4-3v3" />
        </svg>
      );
    case "ciberseguridad-ctf":
      return (
        <svg {...common}>
          <path d="M8 2 13 4.2v3.6c0 3.1-2.1 5.4-5 6.2-2.9-.8-5-3.1-5-6.2V4.2L8 2Z" />
          <path d="m6 8 1.3 1.3L10 6.5" />
        </svg>
      );
    case "cpp":
      return (
        <svg {...common}>
          <path d="M4.5 5.5v5M2 8h5" />
          <path d="M11.5 5.5v5M9 8h5" />
        </svg>
      );
    case "rust":
      return (
        <svg {...common}>
          <circle cx="8" cy="8" r="3.8" />
          <circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none" />
          <path d="M8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4M3.6 3.6l1 1M11.4 11.4l1 1M12.4 3.6l-1 1M4.6 11.4l-1 1" />
        </svg>
      );
    case "html":
      return (
        <svg {...common}>
          <path d="m5.5 4.5-3 3.5 3 3.5M10.5 4.5l3 3.5-3 3.5M9 3.5l-2 9" />
        </svg>
      );
    case "css":
      return (
        <svg {...common}>
          <path d="M4 4h8l-1 8-4 2-4-2-1-8Z" />
          <path d="M6 7h4M6.5 9.5h3" />
        </svg>
      );
    case "go":
      return (
        <svg {...common}>
          <path d="M4 12h8a4 4 0 1 0-3.5-6M4 20h8a4 4 0 1 1-3.5 6M3 16h12" />
          <circle cx="27" cy="16" r="7" />
          <path d="M27 12v8M24 16h6" />
        </svg>
      );
    case "python-cientifico":
      return (
        <svg {...common}>
          <path d="M4 28h24M6 26V12M6 26l7-8 5 4 9-12" />
          <path d="M23 10h4v4" />
        </svg>
      );
    case "sql":
    default:
      return (
        <svg {...common}>
          <ellipse cx="8" cy="4.2" rx="4.8" ry="1.8" />
          <path d="M3.2 4.2v7.6c0 1 2.15 1.8 4.8 1.8s4.8-.8 4.8-1.8V4.2" />
          <path d="M3.2 8c0 1 2.15 1.8 4.8 1.8s4.8-.8 4.8-1.8" />
        </svg>
      );
  }
}

function LanguageMascot({ slug }: { slug: string }) {
  const common = {
    width: 44,
    height: 44,
    viewBox: "0 0 44 44",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (slug) {
    case "java":
      return (
        <svg {...common}>
          <path d="M11 19h17v8.5a7.5 7.5 0 0 1-7.5 7.5h-2A7.5 7.5 0 0 1 11 27.5V19Z" />
          <path d="M28 21h3.2a3.3 3.3 0 0 1 0 6.6H28" />
          <path d="M9 38h21" />
          <path d="M15.5 14c0-2.5 2-3.2 2-5.8M20.5 14c0-2.5 2-3.2 2-5.8M25 14c0-2 1.6-2.8 1.6-4.8" />
        </svg>
      );
    case "python":
      return (
        <svg {...common}>
          <rect x="6" y="6" width="32" height="32" rx="10" />
          <path d="M16 17v-3.5a3.5 3.5 0 0 1 3.5-3.5h5a3.5 3.5 0 0 1 3.5 3.5V19a3 3 0 0 1-3 3h-8a3.5 3.5 0 0 0-3.5 3.5V29a3.5 3.5 0 0 0 3.5 3.5h2" />
          <path d="M28 27v3.5a3.5 3.5 0 0 1-3.5 3.5h-5a3.5 3.5 0 0 1-3.5-3.5V25a3 3 0 0 1 3-3h8a3.5 3.5 0 0 0 3.5-3.5V15a3.5 3.5 0 0 0-3.5-3.5h-2" />
          <circle cx="19" cy="14" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="25" cy="30" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      );
    case "rust":
      return (
        <svg {...common}>
          <circle cx="22" cy="22" r="11" />
          <circle cx="22" cy="22" r="4.5" />
          <path d="M22 6v5M22 33v5M6 22h5M33 22h5M10.7 10.7l3.5 3.5M29.8 29.8l3.5 3.5M33.3 10.7l-3.5 3.5M14.2 29.8l-3.5 3.5" />
          <path d="M13 18c-2.2-1.8-2.5-4.5-1-6.5M31 18c2.2-1.8 2.5-4.5 1-6.5" />
        </svg>
      );
    case "javascript":
      return (
        <svg {...common}>
          <rect x="6" y="6" width="32" height="32" rx="8" />
          <path d="M16.5 13.5h-2a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h2" />
          <path d="M27.5 13.5h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-2" />
          <circle cx="22" cy="22" r="2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "typescript":
      return (
        <svg {...common}>
          <path d="M22 6 35 11.5v10c0 8-5.4 13.8-13 16.5C14.4 35.3 9 29.5 9 21.5v-10L22 6Z" />
          <path d="M15 17h10M20 17v12" />
          <path d="M26.5 23.5c-1.5-.8-3.3-.2-3.3 1.2 0 1.4 3.6 1.4 3.6 3 0 1.4-1.8 2.1-3.6 1.2" />
        </svg>
      );
    case "sql":
      return (
        <svg {...common}>
          <ellipse cx="22" cy="11.5" rx="12" ry="4.5" />
          <path d="M10 11.5v21c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5v-21" />
          <path d="M10 18.5c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5" />
          <path d="M10 25.5c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5" />
        </svg>
      );
    case "c":
      return (
        <svg {...common}>
          <rect x="11" y="11" width="22" height="22" rx="5" />
          <path d="M16 6v5M28 6v5M16 33v5M28 33v5M6 16h5M6 28h5M33 16h5M33 28h5" />
          <path d="M26.2 18.2a5.5 5.5 0 1 0 0 7.6" />
        </svg>
      );
    case "html":
      return (
        <svg {...common}>
          <rect x="6" y="7" width="32" height="30" rx="6" />
          <path d="M16 17l-5 5 5 5M28 17l5 5-5 5M24 14l-4 16" />
        </svg>
      );
    case "css":
      return (
        <svg {...common}>
          <path d="M10 8h24l-2.5 23L22 36l-9.5-5L10 8Z" />
          <path d="M16 16h12l-.6 6-5.4 2-5.4-2-.3-3" />
          <path d="M16.5 27.5 22 29.5l5.5-2" />
        </svg>
      );
    case "express-node":
      return (
        <svg {...common}>
          <path d="M11 8h20l2 4-2 20H13L9 28l2-20Z" />
          <path d="M17 15v9m0-4h6m0-5v9m4-9v9" />
        </svg>
      );
    case "ciberseguridad-ctf":
      return (
        <svg {...common}>
          <path d="M22 6 35 11.5v10c0 8-5.4 13.8-13 16.5C14.4 35.3 9 29.5 9 21.5v-10L22 6Z" />
          <path d="m16 22 4 4 8-9" />
        </svg>
      );
    case "cpp":
    default:
      return (
        <svg {...common}>
          <path d="M22 5 37 22 22 39 7 22 22 5Z" />
          <path d="M16.5 18v8M12.5 22h8" />
          <path d="M27.5 18v8M23.5 22h8" />
        </svg>
      );
  }
}

export function LanguageHero({ locale, lessonCounts }: Props) {
  const [index, setIndex] = useState(0);
  const es = locale === "es";
  const t = messages(locale);
  const [viewport, carousel] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (!carousel) return;
    const select = () => setIndex(carousel.selectedScrollSnap());
    select();
    carousel.on("select", select).on("reInit", select);
    return () => {
      carousel.off("select", select).off("reInit", select);
    };
  }, [carousel]);

  function move(by: number) {
    const jump = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (by < 0) carousel?.scrollPrev(jump);
    else carousel?.scrollNext(jump);
  }

  function jumpTo(position: number) {
    const jump = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    carousel?.scrollTo(position, jump);
  }

  const activeLang = languages[index] ?? languages[0];

  return (
    <section
      className="language-hero"
      aria-label={es ? "Carrusel de lenguajes" : "Language carousel"}
      style={{
        "--lang-accent-light": activeLang.color,
        "--lang-accent-dark": activeLang.accentDark,
      } as CSSProperties}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <h1 className="sr-only">{es ? "Aprende a programar con CodeNexus" : "Learn to code with CodeNexus"}</h1>

      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-ambient-glow" aria-hidden="true" />
      <div className="hero-bg-icons" aria-hidden="true">
        <svg className="hero-bg-icon" style={BG_ICON_STYLES[0]} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 4H6a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h2" />
          <path d="M16 4h2a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-2" />
        </svg>
        <svg className="hero-bg-icon" style={BG_ICON_STYLES[1]} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
        <svg className="hero-bg-icon" style={BG_ICON_STYLES[2]} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" y1="9" x2="20" y2="9" />
          <line x1="4" y1="15" x2="20" y2="15" />
          <line x1="10" y1="3" x2="8" y2="21" />
          <line x1="16" y1="3" x2="14" y2="21" />
        </svg>
        <svg className="hero-bg-icon" style={BG_ICON_STYLES[3]} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
        <svg className="hero-bg-icon" style={BG_ICON_STYLES[4]} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
        <svg className="hero-bg-icon" style={BG_ICON_STYLES[5]} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <line x1="6" y1="3" x2="6" y2="15" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M18 9a9 9 0 0 1-9 9" />
        </svg>
        <svg className="hero-bg-icon" style={BG_ICON_STYLES[6]} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 4 14 12 14 11 22 20 10 12 10 13 2" />
        </svg>
      </div>

      <div className="hero-inner">
        <div className="hero-viewport" ref={viewport}>
          <div className="hero-slides">
            {languages.map((language, position) => {
              const example = examples[language.slug as keyof typeof examples];
              const count = lessonCounts?.[language.slug] ?? 0;
              return (
                <div
                  className="hero-stage"
                  key={language.slug}
                  aria-hidden={position !== index}
                  inert={position !== index}
                >
                  <div className="hero-language-copy" aria-live="polite">
                    <h2 className="hero-headline">
                      {t.heroLine1}
                      <br />
                      {t.heroLine2}
                      <br />
                      {t.heroLine3Prefix} <em className="hero-headline-accent">{language.name}.</em>
                    </h2>
                    <p className="hero-subtitle">
                      {es ? language.summary : englishLanguageSummary(language.slug)} {t.heroBrowserPrefix}{" "}
                      <strong>{t.heroBrowserStrong}</strong>
                      {t.heroBrowserSuffix}
                    </p>
                    <div className="hero-pills">
                      <span className="hero-pill hero-pill-accent">
                        {count > 0 ? `${count} ${t.lessons.toLowerCase()}` : getLanguageCategoryLabel(language.category, locale)}
                      </span>
                      <span className="hero-pill">{t.heroPillEditor}</span>
                      <span className="hero-pill">{t.heroPillSync}</span>
                    </div>
                    <div className="hero-actions">
                      <Link className="hero-cta-pill" href={localizedPath(locale, "/aprender/" + language.slug)}>
                        {t.heroStartWith} {language.name} <span aria-hidden="true">→</span>
                      </Link>
                      <Link className="hero-syllabus-link" href={localizedPath(locale, `/aprender/${language.slug}#temario`)}>
                        {t.heroViewSyllabus} <span aria-hidden="true">↓</span>
                      </Link>
                    </div>
                  </div>

                  <div className="hero-terminal-wrap">
                    <span className="hero-lang-mascot" aria-hidden="true">
                      <LanguageMascot slug={language.slug} />
                    </span>
                    <figure className="hero-terminal hero-showcase-terminal">
                      <figcaption className="hero-terminal-bar">
                        <span className="window-dots" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span>{example.file}</span>
                      </figcaption>
                      <div className="hero-terminal-code">
                        <CodeBlock code={example.code} language={language.slug} showLineNumbers={false} />
                      </div>
                      <div className="hero-console">
                        <div className="hero-console-cmd">
                          <span className="hero-console-prompt" aria-hidden="true">$</span>
                          <span>{example.command}</span>
                        </div>
                        <div className="hero-console-out">
                          <span>{example.output}</span>
                          <span className="hero-cursor" aria-hidden="true" />
                        </div>
                      </div>
                    </figure>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hero-dock">
          <nav className="hero-languages" aria-label={es ? "Seleccionar lenguaje" : "Select language"}>
            {languages.map((item, position) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={position === index}
                style={{
                  "--lang-accent-light": item.color,
                  "--lang-accent-dark": item.accentDark,
                } as CSSProperties}
                onClick={() => jumpTo(position)}
              >
                <LanguageDockIcon slug={item.slug} />
                <span>{item.name}</span>
              </button>
            ))}
          </nav>
          <div className="hero-dock-arrows">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label={es ? "Lenguaje anterior" : "Previous language"}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label={es ? "Lenguaje siguiente" : "Next language"}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
