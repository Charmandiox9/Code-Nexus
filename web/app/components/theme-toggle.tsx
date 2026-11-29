"use client";

import { useEffect } from "react";

const storageKey = "codenexus-color-scheme";

function colorSchemeMeta() {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
}

function applyStoredPreference(value: string | null) {
  const meta = colorSchemeMeta();
  if (meta) meta.content = value === "light" || value === "dark" ? value : "light dark";
}

export function ThemeToggle({ label }: { label: string }) {
  useEffect(() => {
    const syncFromAnotherTab = (event: StorageEvent) => {
      if (event.key === storageKey) applyStoredPreference(event.newValue);
    };
    window.addEventListener("storage", syncFromAnotherTab);
    return () => window.removeEventListener("storage", syncFromAnotherTab);
  }, []);

  function toggleTheme() {
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const meta = colorSchemeMeta();
    let stored: string | null = null;
    try { stored = localStorage.getItem(storageKey); } catch { /* The visual change still works without persistence. */ }
    const renderedDark = stored === "dark" || (stored !== "light" && (meta?.content === "dark" || (meta?.content !== "light" && systemPrefersDark)));
    const target = renderedDark ? "light" : "dark";
    const targetMatchesSystem = (target === "dark") === systemPrefersDark;
    if (targetMatchesSystem) {
      try { localStorage.removeItem(storageKey); } catch { /* Keep the in-page override even if storage is blocked. */ }
      if (meta) meta.content = "light dark";
    } else {
      try { localStorage.setItem(storageKey, target); } catch { /* Keep the in-page override even if storage is blocked. */ }
      if (meta) meta.content = target;
    }
  }

  return (
    <button className="theme-toggle" type="button" aria-label={label} title={label} onClick={toggleTheme}>
      <span className="theme-toggle-sun" aria-hidden="true">☼</span>
      <span className="theme-toggle-moon" aria-hidden="true">☾</span>
    </button>
  );
}
