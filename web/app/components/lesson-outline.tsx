"use client";

import { useEffect, useState } from "react";

type Section = { id: string; title: string };

export function LessonOutline({ sections, label }: { sections: Section[]; label: string }) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const first = entries.find((entry) => entry.isIntersecting);
      if (first) setActive(first.target.id);
    }, { rootMargin: "0px 0px -67% 0px" });
    for (const { id } of sections) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [sections]);

  return <nav className="lesson-outline" aria-label={label}>
    <p className="eyebrow">{label}</p>
    <ol>{sections.map(({ id, title }) => <li key={id}>
      <a href={"#" + id} aria-current={id === active ? "location" : undefined} onClick={() => setActive(id)}>{title}</a>
    </li>)}</ol>
  </nav>;
}
