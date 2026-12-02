import Link from "next/link";
import { localizedPath, messages, type Locale } from "@/lib/i18n";

export type LockReason = {
  kind: "lesson" | "exam" | "login";
  targetId?: string;
  targetTitle?: string;
  targetHref: string;
};

type Props = {
  locale: Locale;
  kind: "lesson" | "exam";
  title: string;
  reason: LockReason;
  courseHref: string;
  signedIn: boolean;
};

export function LockedGate({ locale, kind, title, reason, courseHref, signedIn }: Props) {
  const t = messages(locale);
  const heading = kind === "exam" ? t.lockedExamTitle : t.lockedLessonTitle;
  const description =
    reason.kind === "login" && !signedIn
      ? t.lockedGuestDesc
      : kind === "exam"
        ? t.lockedExamDesc
        : t.lockedLessonDesc;

  const primaryHref = reason.kind === "login" ? localizedPath(locale, "/login") : reason.targetHref;
  const primaryLabel =
    reason.kind === "login"
      ? `${t.login} →`
      : `${t.goToPrerequisite}${reason.targetTitle ? `: ${reason.targetTitle}` : ""} →`;

  return (
    <div className="lesson-reading-page">
      <section className="locked-gate-card" aria-labelledby="locked-gate-heading">
        <div className="locked-gate-badge" aria-hidden="true">
          🔒
        </div>
        <p className="eyebrow">{kind === "exam" ? t.unitExamLabel : t.lessons}</p>
        <h1 id="locked-gate-heading">{heading}</h1>
        <p className="locked-gate-target">{title}</p>
        <p className="locked-gate-description">
          {description}
          {reason.kind !== "login" && reason.targetTitle ? (
            <>
              {" "}
              <strong>{reason.targetTitle}</strong>.
            </>
          ) : null}
        </p>
        <div className="locked-gate-actions">
          <Link className="primary-button" href={primaryHref}>
            {primaryLabel}
          </Link>
          {reason.kind === "login" && reason.targetTitle && (
            <Link className="secondary-button" href={reason.targetHref}>
              {t.startFirstLesson}
            </Link>
          )}
          <Link className="secondary-button" href={courseHref}>
            {t.backToCourseOverview}
          </Link>
        </div>
      </section>
    </div>
  );
}
