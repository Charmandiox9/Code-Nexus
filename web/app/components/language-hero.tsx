"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { englishLanguageSummary, languages } from "@/lib/catalog";
import { examples } from "@/lib/language-examples";
import { localizedPath, type Locale } from "@/lib/i18n";
import { CodeBlock } from "./rich-content";

export function LanguageHero({ locale }: { locale: Locale }) {
  const [index, setIndex] = useState(0);
  const es = locale === "es";
  const [viewport, carousel] = useEmblaCarousel({ loop: true });
  useEffect(() => {
    if (!carousel) return;
    const select = () => setIndex(carousel.selectedScrollSnap());
    select();
    carousel.on("select", select).on("reInit", select);
    return () => { carousel.off("select", select).off("reInit", select); };
  }, [carousel]);

  function move(by: number) {
    const jump = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (by < 0) carousel?.scrollPrev(jump);
    else carousel?.scrollNext(jump);
  }

  return (
    <section className="language-hero" aria-label={es ? "Carrusel de lenguajes" : "Language carousel"} onKeyDown={(event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }
    }}>
      <h1 className="sr-only">{es ? "Aprende a programar con CodeNexus" : "Learn to code with CodeNexus"}</h1>
      <nav className="hero-languages" aria-label={es ? "Seleccionar lenguaje" : "Select language"}>
        {languages.map((item, position) => (
          <button key={item.slug} type="button" aria-pressed={position === index} onClick={() => carousel?.scrollTo(position, window.matchMedia("(prefers-reduced-motion: reduce)").matches)}>{item.name}</button>
        ))}
      </nav>
      <div className="hero-viewport" ref={viewport}>
        <div className="hero-slides">
        {languages.map((language, position) => {
          const example = examples[language.slug as keyof typeof examples];
          return <div className="hero-stage" key={language.slug} aria-hidden={position !== index} inert={position !== index}>
        <div className="hero-language-copy" aria-live="polite">
          <p className="eyebrow">{example.focus[es ? 0 : 1]}</p>
          <h2>{language.name}</h2>
          <p>{es ? language.summary : englishLanguageSummary(language.slug)}</p>
          <Link className="primary-button" href={localizedPath(locale, "/aprender/" + language.slug)}>
            {es ? "Abrir curso" : "Open course"} <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <figure className="hero-terminal">
          <figcaption><span aria-hidden="true">›_</span> {example.file}</figcaption>
          <CodeBlock code={example.code} language={language.slug} />
          <div className="hero-output"><span aria-hidden="true">›</span> {example.output}</div>
        </figure>
      </div>;
        })}
        </div>
      </div>
      <div className="hero-controls">
        <button type="button" onClick={() => move(-1)} aria-label={es ? "Lenguaje anterior" : "Previous language"}>←</button>
        <span aria-live="polite">{languages[index].name} · {index + 1} / {languages.length}</span>
        <button type="button" onClick={() => move(1)} aria-label={es ? "Lenguaje siguiente" : "Next language"}>→</button>
      </div>
    </section>
  );
}
