import { PrismaClient, LessonType } from '@prisma/client';

export interface ConceptSeed {
  slug: string;
  /** Legacy concept slugs used to reconcile renamed units without losing progress. */
  previousSlugs?: string[];
  title: string;
  description: string;
  orderIndex: number;
}

export interface DomCheckRule {
  selector: string;
  minCount?: number;
  maxCount?: number;
  textIncludes?: string;
  /** A null value checks for the attribute's presence. */
  attr?: Record<string, string | null>;
  attrIncludes?: Record<string, string>;
}

export interface CssCheckRule {
  selector?: string;
  property: string;
  valueIncludes?: string;
  valueRegex?: string;
  media?: string;
  keyframes?: string;
  atRule?: string;
  atRulePrelude?: string;
}

export interface HiddenValidation {
  prefixCode?: string;
  sampleHarness?: string;
  hiddenHarness?: string;
  hiddenExpectedOutput?: string;
  domChecks?: DomCheckRule[];
  cssChecks?: CssCheckRule[];
  /** Require a worker-generated PNG artifact before an exercise is marked correct. */
  requireArtifact?: boolean;
  /** Server-only CTF grading mode. */
  ctfMode?: 'flag' | 'patch' | 'dual' | 'http-probe';
  /** Server-only expected flag; never serialized into GraphQL. */
  expectedFlag?: string;
  /** Synthetic lab files safe to make available to the learner. */
  labFiles?: Record<string, string>;
  /** Server-only bounded request used by deterministic http-probe grading. */
  probeRequest?: {
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    path: string;
    headers?: Array<{ name: string; value: string }>;
    body?: string;
  };
}

export interface LessonExample {
  id: string;
  title: string;
  explanation: string;
  code: string;
  expectedOutput: string;
  previewHtml?: string;
}

export interface LessonExerciseSeed {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  initialCode: string;
  expectedOutput: string;
  previewHtml?: string;
  referenceSolution: string;
  mustContain?: string[];
  mustNotContain?: string[];
  /** Server-only harness. GraphQL deliberately does not expose this field. */
  hiddenValidation?: HiddenValidation;
}

export interface LessonContent {
  theory?: string; // Optional for missions
  context?: string;
  comparison?: string;
  instructions: string;
  initialCode: string;
  expectedOutput?: string; // For execution validation
  previewHtml?: string;
  /** Server-only harness. GraphQL deliberately does not expose this field. */
  hiddenValidation?: HiddenValidation;
  examples?: LessonExample[];
  exercises?: LessonExerciseSeed[];
  quizOptions?: string[]; // For quiz missions
  correctOptionIndex?: number; // Index of the correct answer
}

export interface LessonSeed {
  title: string;
  /** Existing title used to update the same lesson row without losing its ID/progress. */
  previousTitle?: string;
  /** Additional legacy titles used to reconcile renamed lessons safely. */
  previousTitles?: string[];
  type: LessonType;
  xpReward: number;
  content: LessonContent;
}

export interface ExamTheoryQuestionSeed {
  id: string;
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamPracticalTaskSeed {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  initialCode: string;
  expectedOutput: string;
  previewHtml?: string;
  referenceSolution: string;
  mustContain?: string[];
  mustNotContain?: string[];
  /** Server-only harness. GraphQL deliberately does not expose this field. */
  hiddenValidation?: HiddenValidation;
}

export interface UnitExamSeed {
  title: string;
  description: string;
  passingScore?: number;
  xpReward?: number;
  theoryQuestions: ExamTheoryQuestionSeed[];
  practicalTasks: ExamPracticalTaskSeed[];
}

export interface SectionSeed {
  concept: ConceptSeed;
  lessons: LessonSeed[]; // Lessons and missions for this concept
  exam?: UnitExamSeed;
}

export interface LanguageSeed {
  slug: string;
  name: string;
  version: string;
  sections: SectionSeed[];
}

/** Presentation-only English curriculum copy. Keys use stable seed slugs and item IDs. */
export interface CurriculumTranslationSeed {
  language?: { name?: string };
  sections: Record<string, ConceptTranslationSeed>;
}

export interface ConceptTranslationSeed {
  title?: string;
  description?: string;
  lessons?: Record<string, LessonTranslationSeed>;
  exam?: UnitExamTranslationSeed;
}

export interface LessonTranslationSeed {
  title?: string;
  content?: {
    theory?: string;
    context?: string;
    comparison?: string;
    instructions?: string;
    examples?: Record<string, { title?: string; explanation?: string }>;
    exercises?: Record<string, { title?: string; prompt?: string; hint?: string }>;
  };
}

export interface UnitExamTranslationSeed {
  title?: string;
  description?: string;
  theoryQuestions?: Record<string, { prompt?: string; options?: string[]; explanation?: string }>;
  practicalTasks?: Record<string, { title?: string; prompt?: string; hint?: string }>;
}

export type SeederFunction = (prisma: PrismaClient) => Promise<LanguageSeed>;
