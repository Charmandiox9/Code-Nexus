import { LessonType } from '@prisma/client';
import type {
  ExamPracticalTaskSeed,
  ExamTheoryQuestionSeed,
  HiddenValidation,
  LessonSeed,
  SectionSeed,
} from '../types';

export interface UnitLessonSpec {
  title: string;
  previousTitles?: string[];
  topic: string;
  theory: string;
  template: string;
  inputs: [string, string, string, string];
  outputs: [string, string, string, string];
  hint: string;
  exercises?: [UnitExerciseSpec, UnitExerciseSpec, UnitExerciseSpec, UnitExerciseSpec];
}

export interface UnitExerciseSpec {
  title: string;
  prompt: string;
  hint: string;
  initialCode: string;
  expectedOutput: string;
  referenceSolution: string;
  mustContain?: string[];
  mustNotContain?: string[];
  hiddenValidation?: HiddenValidation;
}

export interface UnitQuestionSpec {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface UnitSpec {
  number: number;
  lessonXpRewards: number[];
  examXpReward: number;
  slug: string;
  previousSlugs: string[];
  title: string;
  description: string;
  lessons: UnitLessonSpec[];
  questions: UnitQuestionSpec[];
  practicalCount?: number;
  examPracticalTasks?: ExamPracticalTaskSeed[];
}

function makeLesson(unit: number, index: number, spec: UnitLessonSpec, xpReward: number): LessonSeed {
  const programs = spec.inputs.map((input) => spec.template.replaceAll('__INPUT__', input));
  const exercises = spec.exercises
    ? spec.exercises.map((exercise, exerciseIndex) => ({
        ...exercise,
        id: `ts-u${unit}-l${index + 1}-ex${exerciseIndex + 1}`,
      }))
    : programs.map((referenceSolution, exerciseIndex) => ({
        id: `ts-u${unit}-l${index + 1}-ex${exerciseIndex + 1}`,
        title: ['Aplicación guiada', 'Segundo caso', 'Variación y límite', 'Mini integrador'][exerciseIndex],
        prompt: `Completa el caso de ${spec.topic} para la entrada mostrada en el código y conserva el contrato de tipos.`,
        hint: spec.hint,
        initialCode: spec.template.replaceAll('__INPUT__', '____'),
        expectedOutput: spec.outputs[exerciseIndex],
        referenceSolution,
      }));

  return {
    title: spec.title,
    previousTitle: spec.previousTitles?.[0],
    previousTitles: spec.previousTitles,
    type: index === 0 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED,
    xpReward,
    content: {
      context: `En un proyecto TypeScript, ${spec.topic} ayuda a expresar decisiones y datos de forma verificable antes de ejecutar JavaScript.`,
      theory: spec.theory,
      comparison: `Comprueba qué garantiza el sistema de tipos y qué validación necesita ocurrir en tiempo de ejecución. ${spec.hint}`,
      instructions: exercises[0].prompt,
      initialCode: exercises[0].initialCode,
      expectedOutput: exercises[0].expectedOutput,
      examples: programs.slice(0, 2).map((code, exampleIndex) => ({
        id: `ts-u${unit}-l${index + 1}-example-${exampleIndex + 1}`,
        title: exampleIndex === 0 ? `Uso de ${spec.topic}` : `Variación de ${spec.topic}`,
        explanation: `Ejemplo ejecutable que aplica ${spec.topic} con una entrada distinta.`,
        code,
        expectedOutput: spec.outputs[exampleIndex],
      })),
      exercises,
    },
  };
}

function makeQuestions(unit: number, specs: UnitQuestionSpec[]): ExamTheoryQuestionSeed[] {
  return specs.map((spec, index) => ({
    id: `ts-u${unit}-concept-${index + 1}`,
    prompt: spec.prompt,
    options: (() => {
      const correct = spec.options[spec.correctIndex];
      const distractors = spec.options.filter((_, optionIndex) => optionIndex !== spec.correctIndex);
      const correctIndex = (index + unit - 1) % spec.options.length;
      distractors.splice(correctIndex, 0, correct);
      return distractors;
    })(),
    correctIndex: (index + unit - 1) % spec.options.length,
    explanation: spec.explanation,
  }));
}

function makePractical(unit: number, lesson: LessonSeed, exerciseIndex: number): ExamPracticalTaskSeed {
  const exercise = lesson.content.exercises![exerciseIndex];
  return {
    ...exercise,
    id: `ts-u${unit}-exam-practica-${exerciseIndex + 1}`,
    title: ['Resolver un caso integrado', 'Aplicar una variación', 'Comprobar un límite', 'Completar el reto de unidad'][exerciseIndex],
  };
}

export function buildTypescriptUnit(spec: UnitSpec): SectionSeed {
  const lessons = spec.lessons.map((lesson, index) =>
    makeLesson(spec.number, index, lesson, spec.lessonXpRewards[index]),
  );
  const practicalIndexes = [0, 1, 2, 3].slice(0, spec.practicalCount ?? 4);
  return {
    concept: {
      slug: spec.slug,
      previousSlugs: spec.previousSlugs,
      title: spec.title,
      description: spec.description,
      orderIndex: spec.number,
    },
    lessons,
    exam: {
      title: `Examen · ${spec.title}`,
      description: `Evalúa conceptos y práctica ejecutable de ${spec.title}. Aprobarlo otorga XP y desbloquea la unidad siguiente.`,
      passingScore: 70,
      xpReward: spec.examXpReward,
      theoryQuestions: makeQuestions(spec.number, spec.questions),
      practicalTasks:
        spec.examPracticalTasks ??
        practicalIndexes.map((exerciseIndex) =>
          makePractical(spec.number, lessons[lessons.length - 1], exerciseIndex),
        ),
    },
  };
}
