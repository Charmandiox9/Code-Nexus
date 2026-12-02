"use client";

import { useEffect, useState } from "react";

type Props = {
  targetId?: string;
  label?: string;
};

export function ReadingProgress({ targetId = "main-content", label = "Progreso de lectura" }: Props) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const update = () => {
      const target = document.getElementById(targetId);
      if (target && target.scrollHeight > target.clientHeight + 1) {
        const scrollable = target.scrollHeight - target.clientHeight;
        const next = scrollable > 0 ? Math.min(100, Math.max(0, (target.scrollTop / scrollable) * 100)) : 0;
        setPercent(Math.round(next * 10) / 10);
        return;
      }

      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const next = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      setPercent(Math.round(next * 10) / 10);
    };

    update();
    const target = document.getElementById(targetId);
    target?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      target?.removeEventListener("scroll", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetId]);

  return (
    <div
      className="reading-progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
    >
      <div className="reading-progress-fill" style={{ width: `${percent}%` }} />
    </div>
  );
}
