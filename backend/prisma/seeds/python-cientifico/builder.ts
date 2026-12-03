import { LessonType } from '@prisma/client';
import type { ExamPracticalTaskSeed, ExamTheoryQuestionSeed, LessonSeed, SectionSeed } from '../types';

export type ExerciseSpec = {
  title: string;
  prompt: string;
  hint: string;
  initialCode: string;
  solution: string;
  expected: string;
  mustContain?: string[];
  requireArtifact?: boolean;
};

export type LessonSpec = {
  title: string;
  context: string;
  theory: string;
  comparison: string;
  xp: number;
  tasks: [ExerciseSpec, ExerciseSpec, ExerciseSpec, ExerciseSpec];
};

export type UnitSpec = {
  slug: string;
  title: string;
  description: string;
  lessons: LessonSpec[];
  theoryQuestions: ExamTheoryQuestionSeed[];
  practicalTasks: ExamPracticalTaskSeed[];
  examXp: number;
};

function lessonSeed(unit: number, lesson: number, spec: LessonSpec): LessonSeed {
  const exercises = spec.tasks.map((task, index) => ({
    id: `pysci-u${unit}-l${lesson}-ex${index + 1}`,
    title: task.title,
    prompt: task.prompt,
    hint: task.hint,
    initialCode: task.initialCode,
    expectedOutput: task.expected,
    referenceSolution: task.solution,
    ...(task.mustContain ? { mustContain: task.mustContain } : {}),
    ...(task.requireArtifact ? {
      hiddenValidation: {
        requireArtifact: true,
        hiddenHarness: 'pass',
        hiddenExpectedOutput: task.expected,
      },
    } : {}),
  }));

  return {
    title: spec.title,
    type: unit === 1 && lesson === 1 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED,
    xpReward: spec.xp,
    content: {
      context: spec.context,
      theory: spec.theory,
      comparison: spec.comparison,
      instructions: spec.tasks[0].prompt,
      initialCode: spec.tasks[0].initialCode,
      expectedOutput: spec.tasks[0].expected,
      examples: spec.tasks.slice(0, 2).map((task, index) => ({
        id: `pysci-u${unit}-l${lesson}-example-${index + 1}`,
        title: task.title,
        explanation: task.prompt,
        code: task.solution,
        expectedOutput: task.expected,
      })),
      exercises,
    },
  };
}

export function makeUnit(orderIndex: number, spec: UnitSpec): SectionSeed {
  const lessons = spec.lessons.map((lesson, index) => lessonSeed(orderIndex, index + 1, lesson));
  return {
    concept: {
      slug: spec.slug,
      title: spec.title,
      description: spec.description,
      orderIndex,
    },
    lessons,
    exam: {
      title: `Examen de la Unidad ${orderIndex}: ${spec.title}`,
      description: `Evalúa de forma práctica los conceptos de ${spec.title.toLowerCase()} y desbloquea la unidad siguiente.`,
      passingScore: 70,
      xpReward: spec.examXp,
      theoryQuestions: spec.theoryQuestions,
      practicalTasks: spec.practicalTasks,
    },
  };
}

export function question(
  unit: number,
  index: number,
  prompt: string,
  options: [string, string, string, string],
  correctIndex: number,
  explanation: string,
): ExamTheoryQuestionSeed {
  return { id: `pysci-u${unit}-q${index}`, prompt, options, correctIndex, explanation };
}

export function practical(
  unit: number,
  index: number,
  title: string,
  prompt: string,
  hint: string,
  initialCode: string,
  referenceSolution: string,
  expectedOutput: string,
  requireArtifact = false,
): ExamPracticalTaskSeed {
  return {
    id: `pysci-u${unit}-p${index}`,
    title,
    prompt,
    hint,
    initialCode,
    referenceSolution,
    expectedOutput,
    ...(requireArtifact ? {
      hiddenValidation: {
        requireArtifact: true,
        hiddenHarness: 'pass',
        hiddenExpectedOutput: expectedOutput,
      },
    } : {}),
  };
}

export function exercise(
  title: string,
  prompt: string,
  hint: string,
  initialCode: string,
  solution: string,
  expected: string,
  mustContain?: string[],
  requireArtifact = false,
): ExerciseSpec {
  return { title, prompt, hint, initialCode, solution, expected, ...(mustContain ? { mustContain } : {}), ...(requireArtifact ? { requireArtifact } : {}) };
}
