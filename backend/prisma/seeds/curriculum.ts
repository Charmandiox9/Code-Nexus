import type { ExamTheoryQuestionSeed, LessonExerciseSeed } from './types';

export function practical(
  id: string,
  title: string,
  prompt: string,
  hint: string,
  sourceWithSlot: string,
  solution: string,
  expectedOutput: string,
): LessonExerciseSeed {
  if (!sourceWithSlot.includes('__ANSWER__')) {
    throw new Error(`Missing answer slot in practice item ${id}`);
  }
  return {
    id,
    title,
    prompt,
    hint,
    initialCode: sourceWithSlot.replaceAll('__ANSWER__', '____'),
    expectedOutput,
    referenceSolution: sourceWithSlot.replaceAll('__ANSWER__', solution),
  };
}

export function question(
  id: string,
  prompt: string,
  correct: string,
  wrong: [string, string, string],
  explanation: string,
  codeSnippet?: string,
): ExamTheoryQuestionSeed {
  const options = [...wrong];
  let hash = 2166136261;
  for (const char of `${id}:${prompt}`) hash = Math.imul(hash ^ char.codePointAt(0)!, 16777619);
  const correctIndex = (hash >>> 0) % (wrong.length + 1);
  options.splice(correctIndex, 0, correct);
  return { id, prompt, options, correctIndex, explanation, codeSnippet };
}
