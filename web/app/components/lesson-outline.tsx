"use client";

import { useEffect, useState } from "react";

type Section = { id: string; title: string };

function getScrollRoot(): Element | null {
  const scrollContainer = document.getElementById("main-content");
  if (!scrollContainer) return null;
  const { overflowY } = getComputedStyle(scrollContainer);
  const isScrollable =
    (overflowY === "auto" || overflowY === "scroll") &&
    scrollContainer.scrollHeight > scrollContainer.clientHeight + 1;
  return isScrollable ? scrollContainer : null;
}

export function LessonOutline({ sections, label }: { sections: Section[]; label: string }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    let observer: IntersectionObserver | null = null;
    let currentRoot: Element | null | undefined = undefined;

    const bindObserver = () => {
      const nextRoot = getScrollRoot();
      if (observer && nextRoot === currentRoot) return;
      observer?.disconnect();
      currentRoot = nextRoot;
      observer = new IntersectionObserver(
        (entries) => {
          const first = entries.find((entry) => entry.isIntersecting);
          if (first) setActive(first.target.id);
        },
        { root: nextRoot, rootMargin: "0px 0px -67% 0px" },
      );
      for (const { id } of sections) {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      }
    };

    bindObserver();
    window.addEventListener("resize", bindObserver, { passive: true });
    return () => {
      window.removeEventListener("resize", bindObserver);
      observer?.disconnect();
    };
  }, [sections]);

  return (
    <nav className="lesson-outline" aria-label={label}>
      <p className="eyebrow">{label}</p>
      <ol>
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === active ? "location" : undefined} onClick={() => setActive(id)}>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
