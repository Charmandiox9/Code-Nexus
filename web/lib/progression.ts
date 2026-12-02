import type { Concept, LearningProgress, UnitExamProgress } from "./backend";
import { localizedPath, type Locale } from "./i18n";

export type LockReason = {
  kind: "lesson" | "exam" | "login";
  targetId?: string;
  targetTitle?: string;
  targetHref: string;
};

export type CourseTarget = {
  kind: "lesson" | "exam";
  id: string;
  title: string;
  href: string;
  unitTitle: string;
};

export type CourseProgression = {
  orderedUnits: Concept[];
  completedLessonIds: Set<string>;
  unlockedLessonIds: Set<string>;
  passedExercisesByLesson: Record<string, string[]>;
  unlockedExamIds: Set<string>;
  passedExamIds: Set<string>;
  examProgressById: Record<string, UnitExamProgress>;
  nextTarget: CourseTarget | null;
  getLessonLockReason: (lessonId: string) => LockReason | null;
  getExamLockReason: (examId: string) => LockReason | null;
};

export function toUnitExamSlug(languageSlug: string, conceptSlug: string): string {
  const prefix = `${languageSlug}-`;
  return conceptSlug.startsWith(prefix) ? conceptSlug.slice(prefix.length) : conceptSlug;
}

export function matchesUnitExamSlug(languageSlug: string, conceptSlug: string, paramSlug: string): boolean {
  return conceptSlug === paramSlug || toUnitExamSlug(languageSlug, conceptSlug) === paramSlug;
}

/** Computes sequential course progression and lock state matching backend LearningService rules. */
export function computeCourseProgression(
  languageSlug: string,
  locale: Locale,
  units: Concept[],
  progress: LearningProgress | null,
  signedIn: boolean,
): CourseProgression {
  const orderedUnits: Concept[] = units
    .slice()
    .sort((a, b) => a.orderIndex - b.orderIndex || a.id.localeCompare(b.id))
    .map((unit) => ({
      ...unit,
      lessons: unit.lessons
        .filter((lesson) => !lesson.language?.slug || lesson.language.slug === languageSlug)
        .slice()
        .sort((a, b) => a.orderIndex - b.orderIndex || a.id.localeCompare(b.id)),
    }))
    .filter((unit) => unit.lessons.length > 0);

  const passedExercisesByLesson: Record<string, string[]> = {};
  const lessonStatusById = new Map<string, string>();
  for (const entry of progress?.lessonProgress ?? []) {
    passedExercisesByLesson[entry.lessonId] = entry.completedExercises.slice();
    lessonStatusById.set(entry.lessonId, entry.status);
  }

  const examProgressById: Record<string, UnitExamProgress> = {};
  for (const entry of progress?.examProgress ?? []) {
    examProgressById[entry.examId] = entry;
  }

  const completedLessonIds = new Set<string>(progress?.completedLessons ?? []);
  for (const unit of orderedUnits) {
    for (const lesson of unit.lessons) {
      const passed = passedExercisesByLesson[lesson.id] ?? [];
      const requiredCount = lesson.content?.exercises?.length || 1;
      if (passed.length >= requiredCount && lessonStatusById.get(lesson.id) === "COMPLETED") {
        completedLessonIds.add(lesson.id);
      }
    }
  }

  const passedExamIds = new Set<string>(
    (progress?.examProgress ?? []).filter((exam) => exam.passed).map((exam) => exam.examId),
  );

  const unlockedLessonIds = new Set<string>();
  const unlockedExamIds = new Set<string>();
  const lessonLocations = new Map<string, { unitIndex: number; lessonIndex: number }>();
  const examLocations = new Map<string, number>();

  for (let u = 0; u < orderedUnits.length; u += 1) {
    const unit = orderedUnits[u];
    for (let i = 0; i < unit.lessons.length; i += 1) {
      lessonLocations.set(unit.lessons[i].id, { unitIndex: u, lessonIndex: i });
    }
    if (unit.exam) {
      examLocations.set(unit.exam.id, u);
    }
  }

  if (!signedIn) {
    const firstLesson = orderedUnits[0]?.lessons[0];
    if (firstLesson) {
      unlockedLessonIds.add(firstLesson.id);
    }
  } else {
    const hasLaterCompletionFromUnit = (fromUnitIndex: number, includeCurrentExam: boolean): boolean => {
      for (let u = fromUnitIndex; u < orderedUnits.length; u += 1) {
        const candidate = orderedUnits[u];
        if ((u > fromUnitIndex || includeCurrentExam) && candidate.exam && passedExamIds.has(candidate.exam.id)) {
          return true;
        }
        if (u > fromUnitIndex && candidate.lessons.some((lesson) => completedLessonIds.has(lesson.id))) {
          return true;
        }
      }
      return false;
    };

    for (let u = 0; u < orderedUnits.length; u += 1) {
      const unit = orderedUnits[u];

      for (let i = 0; i < unit.lessons.length; i += 1) {
        const lesson = unit.lessons[i];
        const prevUnit = u > 0 ? orderedUnits[u - 1] : null;
        const unlocked =
          (u === 0 && i === 0) ||
          completedLessonIds.has(lesson.id) ||
          unit.lessons.slice(i + 1).some((later) => completedLessonIds.has(later.id)) ||
          hasLaterCompletionFromUnit(u, true) ||
          (i > 0 && completedLessonIds.has(unit.lessons[i - 1].id)) ||
          (i === 0 &&
            prevUnit !== null &&
            (prevUnit.exam
              ? passedExamIds.has(prevUnit.exam.id)
              : prevUnit.lessons.every((prevLesson) => completedLessonIds.has(prevLesson.id))));

        if (unlocked) {
          unlockedLessonIds.add(lesson.id);
        }
      }

      if (unit.exam) {
        const examUnlocked =
          passedExamIds.has(unit.exam.id) ||
          hasLaterCompletionFromUnit(u, false) ||
          (unit.lessons.length > 0 && unit.lessons.every((lesson) => completedLessonIds.has(lesson.id)));

        if (examUnlocked) {
          unlockedExamIds.add(unit.exam.id);
        }
      }
    }
  }

  const lessonHref = (lessonId: string) => localizedPath(locale, `/aprender/${languageSlug}/${lessonId}`);
  const examHref = (unit: Concept) =>
    localizedPath(locale, `/aprender/${languageSlug}/examen/${toUnitExamSlug(languageSlug, unit.slug)}`);
  const loginHref = localizedPath(locale, "/login");

  let nextTarget: CourseTarget | null = null;
  for (const unit of orderedUnits) {
    for (const lesson of unit.lessons) {
      if (!completedLessonIds.has(lesson.id)) {
        nextTarget = {
          kind: "lesson",
          id: lesson.id,
          title: lesson.title,
          href: lessonHref(lesson.id),
          unitTitle: unit.title,
        };
        break;
      }
    }
    if (nextTarget) break;

    if (unit.exam && !passedExamIds.has(unit.exam.id)) {
      nextTarget = {
        kind: "exam",
        id: unit.exam.id,
        title: unit.exam.title,
        href: examHref(unit),
        unitTitle: unit.title,
      };
      break;
    }
  }

  const getLessonLockReason = (lessonId: string): LockReason | null => {
    if (unlockedLessonIds.has(lessonId)) return null;
    const location = lessonLocations.get(lessonId);
    if (!location) return null;

    if (!signedIn) {
      const firstLesson = orderedUnits[0]?.lessons[0];
      return {
        kind: "login",
        targetId: firstLesson?.id,
        targetTitle: firstLesson?.id === lessonId ? undefined : firstLesson?.title,
        targetHref: firstLesson ? lessonHref(firstLesson.id) : loginHref,
      };
    }

    const { unitIndex, lessonIndex } = location;
    if (lessonIndex > 0) {
      const prevLesson = orderedUnits[unitIndex].lessons[lessonIndex - 1];
      return {
        kind: "lesson",
        targetId: prevLesson.id,
        targetTitle: prevLesson.title,
        targetHref: lessonHref(prevLesson.id),
      };
    }

    const prevUnit = orderedUnits[unitIndex - 1];
    if (!prevUnit) return null;

    if (prevUnit.exam) {
      return {
        kind: "exam",
        targetId: prevUnit.exam.id,
        targetTitle: prevUnit.exam.title,
        targetHref: examHref(prevUnit),
      };
    }

    const prereqLesson =
      prevUnit.lessons.find((lesson) => !completedLessonIds.has(lesson.id)) ??
      prevUnit.lessons[prevUnit.lessons.length - 1];
    return {
      kind: "lesson",
      targetId: prereqLesson.id,
      targetTitle: prereqLesson.title,
      targetHref: lessonHref(prereqLesson.id),
    };
  };

  const getExamLockReason = (examId: string): LockReason | null => {
    if (unlockedExamIds.has(examId)) return null;
    const unitIndex = examLocations.get(examId);
    if (unitIndex === undefined) return null;

    if (!signedIn) {
      const firstLesson = orderedUnits[0]?.lessons[0];
      return {
        kind: "login",
        targetId: firstLesson?.id,
        targetTitle: firstLesson?.title,
        targetHref: firstLesson ? lessonHref(firstLesson.id) : loginHref,
      };
    }

    const unit = orderedUnits[unitIndex];
    const prereqLesson =
      unit.lessons.find((lesson) => !completedLessonIds.has(lesson.id)) ?? unit.lessons[0];
    return {
      kind: "lesson",
      targetId: prereqLesson.id,
      targetTitle: prereqLesson.title,
      targetHref: lessonHref(prereqLesson.id),
    };
  };

  return {
    orderedUnits,
    completedLessonIds,
    unlockedLessonIds,
    passedExercisesByLesson,
    unlockedExamIds,
    passedExamIds,
    examProgressById,
    nextTarget,
    getLessonLockReason,
    getExamLockReason,
  };
}
