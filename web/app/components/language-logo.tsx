import type { SimpleIcon } from "simple-icons";
import {
  siC,
  siCplusplus,
  siCss,
  siGo,
  siHtml5,
  siJavascript,
  siKalilinux,
  siNodedotjs,
  siOpenjdk,
  siPython,
  siRust,
  siScipy,
  siTypescript,
} from "simple-icons";

type Props = { slug: string; className?: string };

const logos: Record<string, SimpleIcon> = {
  python: siPython,
  javascript: siJavascript,
  typescript: siTypescript,
  java: siOpenjdk,
  c: siC,
  cpp: siCplusplus,
  rust: siRust,
  html: siHtml5,
  css: siCss,
  go: siGo,
  "python-cientifico": siScipy,
  "express-node": siNodedotjs,
  "ciberseguridad-ctf": siKalilinux,
};

export function LanguageLogo({ slug, className }: Props) {
  const icon = logos[slug];
  const classes = className ? `language-logo ${className}` : "language-logo";
  if (icon) {
    return (
      <svg
        className={classes}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path d={icon.path} />
      </svg>
    );
  }

  if (slug === "sql") {
    return (
      <svg className={classes} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <ellipse cx="12" cy="5" rx="8" ry="3" stroke="currentColor" strokeWidth="2" />
        <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg className={classes} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 2.5 20 6v5.6c0 5-3.4 8.4-8 9.9-4.6-1.5-8-4.9-8-9.9V6l8-3.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="m8.5 12 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
