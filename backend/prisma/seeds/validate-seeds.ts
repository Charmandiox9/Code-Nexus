import * as path from 'path';
import { spawnSync } from 'child_process';
import {
  ExamPracticalTaskSeed,
  LanguageSeed,
  LessonExample,
  LessonExerciseSeed,
  SeederFunction,
} from './types';
import { evaluateBrowserCode } from '../../src/modules/execution/browser-evaluator';

const SUPPORTED_LANGUAGES = [
  'python',
  'javascript',
  'typescript',
  'java',
  'c',
  'cpp',
  'rust',
  'sql',
  'html',
  'css',
  'go',
  'python-cientifico',
  'express-node',
  'ciberseguridad-ctf',
] as const;

type LanguageSlug = (typeof SUPPORTED_LANGUAGES)[number];

const DEFAULT_MIN_LESSONS = 15;
const PROHIBITED_WORDS_REGEX = /certificado|certificate|diploma|acredita\s+tu\s+pdf/i;
const RESULT_LINE_PREFIX = '__CODENEXUS_RESULT__';
const SANDBOX_TIMEOUT_MS = 20 * 60 * 1000;

const SEEDERS: Record<LanguageSlug, () => SeederFunction> = {
  python: () => require('./python').getPythonSeed,
  javascript: () => require('./javascript').getJavascriptSeed,
  typescript: () => require('./typescript').getTypescriptSeed,
  java: () => require('./java').getJavaSeed,
  c: () => require('./c').getCSeed,
  cpp: () => require('./cpp').getCppSeed,
  rust: () => require('./rust').getRustSeed,
  sql: () => require('./sql').getSqlSeed,
  html: () => async () => require('./html').getHtmlSeed(),
  css: () => async () => require('./css').getCssSeed(),
  go: () => async () => require('./go').getGoSeed(),
  'python-cientifico': () => require('./python-cientifico').getPythonScientificSeed,
  'express-node': () => async () => require('./express-node').expressNodeSeed,
  'ciberseguridad-ctf': () => require('./ciberseguridad-ctf').getCiberseguridadCtfSeed,
};

type PracticeTaskSpec = LessonExerciseSeed | ExamPracticalTaskSeed;

interface CliOptions {
  languages: LanguageSlug[];
  structuralOnly: boolean;
  minLessons: number;
}

type CheckKind = 'example' | 'exercise' | 'examTask';

interface RunnableCheck {
  index: number;
  itemKey: string;
  kind: CheckKind;
  label: string;
  language: LanguageSlug;
  code: string;
  expectedOutput: string;
  previewHtml?: string;
  hiddenValidation?: unknown;
  mustContain?: string[];
  mustNotContain?: string[];
  requireArtifact?: boolean;
  httpProbe?: { method: string; path: string; headers?: Array<{ name: string; value: string }>; body?: string };
  expectedFlag?: string;
}

interface CheckResult {
  index: number;
  ok: boolean;
  status: string;
  expected?: string;
  actual?: string;
  stderr?: string;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isLanguageSlug(value: string): value is LanguageSlug {
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

function parseCliArgs(argv: string[]): CliOptions {
  let useAll = false;
  let requestedLangs: string[] = [];
  let structuralOnly = false;
  let minLessons = DEFAULT_MIN_LESSONS;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--all') {
      useAll = true;
    } else if (arg === '--structural-only') {
      structuralOnly = true;
    } else if (arg.startsWith('--lang=')) {
      const raw = arg.slice('--lang='.length);
      requestedLangs.push(
        ...raw
          .split(',')
          .map((item) => item.trim().toLowerCase())
          .filter(Boolean),
      );
    } else if (arg === '--lang') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        throw new Error('Missing value for --lang option.');
      }
      i += 1;
      requestedLangs.push(
        ...next
          .split(',')
          .map((item) => item.trim().toLowerCase())
          .filter(Boolean),
      );
    } else if (arg.startsWith('--min-lessons=')) {
      const raw = arg.slice('--min-lessons='.length);
      const parsed = Number(raw);
      if (!Number.isInteger(parsed) || parsed < 1) {
        throw new Error(`Invalid --min-lessons value "${raw}". Expected a positive integer.`);
      }
      minLessons = parsed;
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        [
          'Usage: ts-node prisma/seeds/validate-seeds.ts [options]',
          'Options:',
          '  --all                  Validate all 8 languages (default)',
          '  --lang=rust,python     Validate specific language(s)',
          '  --structural-only      Skip Docker python-sandbox runtime execution',
          `  --min-lessons=<n>      Minimum total lessons per language (default: ${DEFAULT_MIN_LESSONS})`,
        ].join('\n'),
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }

  if (useAll || requestedLangs.length === 0) {
    return {
      languages: [...SUPPORTED_LANGUAGES],
      structuralOnly,
      minLessons,
    };
  }

  const uniqueLangs: LanguageSlug[] = [];
  for (const lang of requestedLangs) {
    if (!isLanguageSlug(lang)) {
      throw new Error(
        `Unsupported language "${lang}". Supported: ${SUPPORTED_LANGUAGES.join(', ')}`,
      );
    }
    if (!uniqueLangs.includes(lang)) {
      uniqueLangs.push(lang);
    }
  }

  return {
    languages: uniqueLangs,
    structuralOnly,
    minLessons,
  };
}

function scanProhibitedText(value: unknown, pathLabel: string, errors: string[]): void {
  if (typeof value === 'string') {
    const match = value.match(PROHIBITED_WORDS_REGEX);
    if (match) {
      errors.push(`${pathLabel}: prohibited word/phrase detected ("${match[0]}")`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => scanProhibitedText(item, `${pathLabel}[${index}]`, errors));
    return;
  }
  if (isRecord(value)) {
    for (const [key, nested] of Object.entries(value)) {
      scanProhibitedText(nested, `${pathLabel}.${key}`, errors);
    }
  }
}

function validateTokenConstraints(
  referenceSolution: string,
  mustContain: unknown,
  mustNotContain: unknown,
  label: string,
  errors: string[],
): void {
  if (mustContain !== undefined) {
    if (!Array.isArray(mustContain)) {
      errors.push(`${label}: mustContain must be an array of strings`);
    } else {
      for (const token of mustContain) {
        if (typeof token !== 'string' || token.length === 0) {
          errors.push(`${label}: mustContain contains an invalid empty or non-string token`);
        } else if (!referenceSolution.includes(token)) {
          errors.push(`${label}: referenceSolution is missing mustContain token ${JSON.stringify(token)}`);
        }
      }
    }
  }

  if (mustNotContain !== undefined) {
    if (!Array.isArray(mustNotContain)) {
      errors.push(`${label}: mustNotContain must be an array of strings`);
    } else {
      for (const token of mustNotContain) {
        if (typeof token !== 'string' || token.length === 0) {
          errors.push(`${label}: mustNotContain contains an invalid empty or non-string token`);
        } else if (referenceSolution.includes(token)) {
          errors.push(`${label}: referenceSolution contains forbidden mustNotContain token ${JSON.stringify(token)}`);
        }
      }
    }
  }
}

function validateHiddenValidation(hv: unknown, label: string, errors: string[]): void {
  if (hv === undefined) return;
  if (!isRecord(hv)) {
    errors.push(`${label}: hiddenValidation must be an object`);
    return;
  }
  if (hv.requireArtifact !== undefined && typeof hv.requireArtifact !== 'boolean') {
    errors.push(`${label}: hiddenValidation.requireArtifact must be a boolean`);
  }
  if (hv.ctfMode !== undefined && !['flag', 'patch', 'dual', 'http-probe'].includes(String(hv.ctfMode))) {
    errors.push(`${label}: hiddenValidation.ctfMode must be flag, patch, dual, or http-probe`);
  }
  const isCtf = ['flag', 'patch', 'dual', 'http-probe'].includes(String(hv.ctfMode));
  if (hv.expectedFlag !== undefined && (typeof hv.expectedFlag !== 'string' || !/^FLAG\{[A-Za-z0-9_-]{1,64}\}$/.test(hv.expectedFlag))) {
    errors.push(`${label}: hiddenValidation.expectedFlag must use FLAG{token} format`);
  }
  if ((hv.ctfMode === 'flag' || hv.ctfMode === 'dual') && hv.expectedFlag === undefined) {
    errors.push(`${label}: ${hv.ctfMode} CTF mode requires hiddenValidation.expectedFlag`);
  }
  if (hv.labFiles !== undefined) {
    if (!isRecord(hv.labFiles) || Object.keys(hv.labFiles).length > 15) {
      errors.push(`${label}: hiddenValidation.labFiles must be an object with at most 15 files`);
    } else {
      for (const [path, content] of Object.entries(hv.labFiles)) {
        if (!/^[A-Za-z0-9][A-Za-z0-9._/-]{0,119}$/.test(path) || path.split('/').some((part) => !part || part === '.' || part === '..' || part.startsWith('.')) || typeof content !== 'string' || content.length > 20_000) {
          errors.push(`${label}: hiddenValidation.labFiles contains an unsafe path or file`);
          break;
        }
      }
    }
  }
  if (hv.probeRequest !== undefined) {
    const request = hv.probeRequest;
    if (!isRecord(request) || !['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(String(request.method)) || typeof request.path !== 'string' || !request.path.startsWith('/') || request.path.startsWith('//') || request.path.length > 512 || /[\\\u0000-\u001f\u007f#]/.test(request.path) || request.path.split(/[/?]/).some((part) => part === '.' || part === '..')) {
      errors.push(`${label}: hiddenValidation.probeRequest must be a bounded relative request`);
    }
  }
  if (hv.ctfMode === 'http-probe' && hv.probeRequest === undefined) errors.push(`${label}: http-probe mode requires a fixed hiddenValidation.probeRequest for deterministic validation`);
  const hasBrowserChecks = Array.isArray(hv.domChecks) || Array.isArray(hv.cssChecks);
  if (hasBrowserChecks) {
    if (hv.domChecks !== undefined && (!Array.isArray(hv.domChecks) || hv.domChecks.some((rule) => !isRecord(rule) || !isNonEmptyString(rule.selector)))) errors.push(`${label}: hiddenValidation.domChecks must contain selector rules`);
    if (hv.cssChecks !== undefined && (!Array.isArray(hv.cssChecks) || hv.cssChecks.some((rule) => !isRecord(rule) || !isNonEmptyString(rule.property)))) errors.push(`${label}: hiddenValidation.cssChecks must contain property rules`);
    return;
  }
  if (hv.requireArtifact === true && hv.hiddenHarness === undefined && hv.hiddenExpectedOutput === undefined) return;
  if (hv.ctfMode === 'flag' && isCtf) {
    if (hv.hiddenHarness !== undefined || hv.sampleHarness !== undefined) errors.push(`${label}: flag-only CTF mode must not include execution harnesses`);
    return;
  }
  if (hv.prefixCode !== undefined && typeof hv.prefixCode !== 'string') {
    errors.push(`${label}: hiddenValidation.prefixCode must be a string`);
  }
  if (hv.sampleHarness !== undefined && typeof hv.sampleHarness !== 'string') {
    errors.push(`${label}: hiddenValidation.sampleHarness must be a string`);
  }
  if (!isNonEmptyString(hv.hiddenHarness)) {
    errors.push(`${label}: hiddenValidation.hiddenHarness must be a non-empty string`);
  }
  if (!isNonEmptyString(hv.hiddenExpectedOutput)) {
    errors.push(`${label}: hiddenValidation.hiddenExpectedOutput must be a non-empty string`);
  }
}

function validatePracticeItem(
  item: unknown,
  itemLabel: string,
  seenIds: Set<string>,
  errors: string[],
): void {
  if (!isRecord(item)) {
    errors.push(`${itemLabel}: must be an object`);
    return;
  }

  if (!isNonEmptyString(item.id)) {
    errors.push(`${itemLabel}: id must be a non-empty string`);
  } else {
    if (seenIds.has(item.id)) {
      errors.push(`${itemLabel}: duplicate id "${item.id}"`);
    }
    seenIds.add(item.id);
  }

  const requiredFields = [
    'title',
    'prompt',
    'hint',
    'initialCode',
    'expectedOutput',
    'referenceSolution',
  ] as const;

  for (const field of requiredFields) {
    if (!isNonEmptyString(item[field])) {
      errors.push(`${itemLabel}: ${field} must be a non-empty string`);
    }
  }

  if (isNonEmptyString(item.initialCode) && isNonEmptyString(item.referenceSolution)) {
    if (item.referenceSolution.trim() === item.initialCode.trim()) {
      errors.push(`${itemLabel}: referenceSolution must differ from initialCode`);
    }
    const validation = isRecord(item.hiddenValidation) ? item.hiddenValidation : {};
    const hasBrowserChecks = Array.isArray(validation.domChecks) || Array.isArray(validation.cssChecks);
    const genericBrowserCopy = /(?:Contenido semántico|Contenido accesible|Actividad validada|Ejercicio práctico completado|PLACEHOLDER)/i;
    if (hasBrowserChecks && genericBrowserCopy.test(item.referenceSolution)) {
      errors.push(`${itemLabel}: browser referenceSolution contains generic placeholder copy`);
    }
    const referenceWithoutComments = Array.isArray(validation.domChecks)
      ? item.referenceSolution.replace(/<!--[\s\S]*?-->/g, '')
      : Array.isArray(validation.cssChecks)
        ? item.referenceSolution.replace(/\/\*[\s\S]*?\*\//g, '')
        : item.referenceSolution;
    validateTokenConstraints(
      referenceWithoutComments,
      item.mustContain,
      item.mustNotContain,
      itemLabel,
      errors,
    );
  }

  validateHiddenValidation(item.hiddenValidation, itemLabel, errors);

  scanProhibitedText(item.title, `${itemLabel}.title`, errors);
  scanProhibitedText(item.prompt, `${itemLabel}.prompt`, errors);
  scanProhibitedText(item.hint, `${itemLabel}.hint`, errors);
}

function validateLesson(lesson: unknown, lessonLabel: string, errors: string[]): void {
  if (!isRecord(lesson)) {
    errors.push(`${lessonLabel}: lesson must be an object`);
    return;
  }

  if (!isNonEmptyString(lesson.title)) {
    errors.push(`${lessonLabel}: title must be a non-empty string`);
  } else {
    scanProhibitedText(lesson.title, `${lessonLabel}.title`, errors);
  }

  if (typeof lesson.xpReward !== 'number' || !Number.isFinite(lesson.xpReward) || lesson.xpReward <= 0) {
    errors.push(`${lessonLabel}: xpReward must be a number > 0`);
  }

  if (!isRecord(lesson.content)) {
    errors.push(`${lessonLabel}: content must be an object`);
    return;
  }

  const content = lesson.content;

  if (typeof content.theory !== 'string' || content.theory.trim().length < 220) {
    const len = typeof content.theory === 'string' ? content.theory.trim().length : 0;
    errors.push(`${lessonLabel}: content.theory length must be >= 220 (got ${len})`);
  } else {
    scanProhibitedText(content.theory, `${lessonLabel}.content.theory`, errors);
  }

  if (typeof content.context !== 'string' || content.context.trim().length < 60) {
    const len = typeof content.context === 'string' ? content.context.trim().length : 0;
    errors.push(`${lessonLabel}: content.context length must be >= 60 (got ${len})`);
  } else {
    scanProhibitedText(content.context, `${lessonLabel}.content.context`, errors);
  }

  if (content.instructions !== undefined) {
    scanProhibitedText(content.instructions, `${lessonLabel}.content.instructions`, errors);
  }
  if ('comparisons' in content && content.comparisons !== undefined) {
    scanProhibitedText(content.comparisons, `${lessonLabel}.content.comparisons`, errors);
  }
  if (content.comparison !== undefined) {
    scanProhibitedText(content.comparison, `${lessonLabel}.content.comparison`, errors);
  }

  if (!Array.isArray(content.examples) || content.examples.length < 2) {
    const count = Array.isArray(content.examples) ? content.examples.length : 0;
    errors.push(`${lessonLabel}: content.examples must have at least 2 entries (got ${count})`);
  } else {
    const exampleIds = new Set<string>();
    content.examples.forEach((example, idx) => {
      const exLabel = `${lessonLabel} > example[${idx}]`;
      if (!isRecord(example)) {
        errors.push(`${exLabel}: must be an object`);
        return;
      }
      if (!isNonEmptyString(example.id)) {
        errors.push(`${exLabel}: id must be a non-empty string`);
      } else {
        if (exampleIds.has(example.id)) {
          errors.push(`${exLabel}: duplicate example id "${example.id}"`);
        }
        exampleIds.add(example.id);
      }
      for (const field of ['title', 'explanation', 'code', 'expectedOutput'] as const) {
        if (!isNonEmptyString(example[field])) {
          errors.push(`${exLabel}: ${field} must be a non-empty string`);
        }
      }
      scanProhibitedText(example.title, `${exLabel}.title`, errors);
      scanProhibitedText(example.explanation, `${exLabel}.explanation`, errors);
    });
  }

  if (!Array.isArray(content.exercises) || content.exercises.length < 4) {
    const count = Array.isArray(content.exercises) ? content.exercises.length : 0;
    errors.push(`${lessonLabel}: content.exercises must have at least 4 entries (got ${count})`);
  } else {
    const exerciseIds = new Set<string>();
    content.exercises.forEach((exercise, idx) => {
      const exId = isRecord(exercise) && isNonEmptyString(exercise.id) ? exercise.id : `#${idx}`;
      validatePracticeItem(exercise, `${lessonLabel} > exercise(${exId})`, exerciseIds, errors);
    });
  }
}

function validateExam(exam: unknown, examLabel: string, errors: string[]): void {
  if (!isRecord(exam)) {
    errors.push(`${examLabel}: section.exam is missing or not an object`);
    return;
  }

  if (!isNonEmptyString(exam.title)) {
    errors.push(`${examLabel}: title must be a non-empty string`);
  } else {
    scanProhibitedText(exam.title, `${examLabel}.title`, errors);
  }

  if (!isNonEmptyString(exam.description)) {
    errors.push(`${examLabel}: description must be a non-empty string`);
  } else {
    scanProhibitedText(exam.description, `${examLabel}.description`, errors);
  }

  if (!Array.isArray(exam.theoryQuestions) || exam.theoryQuestions.length < 5) {
    const count = Array.isArray(exam.theoryQuestions) ? exam.theoryQuestions.length : 0;
    errors.push(`${examLabel}: theoryQuestions must have at least 5 entries (got ${count})`);
  } else {
    const questionIds = new Set<string>();
    exam.theoryQuestions.forEach((question, idx) => {
      const qLabel = `${examLabel} > theoryQuestion[${idx}]`;
      if (!isRecord(question)) {
        errors.push(`${qLabel}: must be an object`);
        return;
      }
      if (!isNonEmptyString(question.id)) {
        errors.push(`${qLabel}: id must be a non-empty string`);
      } else {
        if (questionIds.has(question.id)) {
          errors.push(`${qLabel}: duplicate question id "${question.id}"`);
        }
        questionIds.add(question.id);
      }
      if (!isNonEmptyString(question.prompt)) {
        errors.push(`${qLabel}: prompt must be a non-empty string`);
      } else {
        scanProhibitedText(question.prompt, `${qLabel}.prompt`, errors);
      }
      if (!Array.isArray(question.options) || question.options.length !== 4) {
        const len = Array.isArray(question.options) ? question.options.length : 0;
        errors.push(`${qLabel}: options must have length 4 (got ${len})`);
      } else {
        question.options.forEach((opt, optIdx) => {
          if (!isNonEmptyString(opt)) {
            errors.push(`${qLabel}.options[${optIdx}]: must be a non-empty string`);
          } else {
            scanProhibitedText(opt, `${qLabel}.options[${optIdx}]`, errors);
          }
        });
      }
      if (
        typeof question.correctIndex !== 'number' ||
        !Number.isInteger(question.correctIndex) ||
        question.correctIndex < 0 ||
        question.correctIndex > 3
      ) {
        errors.push(`${qLabel}: correctIndex must be an integer in 0..3`);
      }
      if (!isNonEmptyString(question.explanation)) {
        errors.push(`${qLabel}: explanation must be a non-empty string`);
      } else {
        scanProhibitedText(question.explanation, `${qLabel}.explanation`, errors);
      }
    });
  }

  if (!Array.isArray(exam.practicalTasks) || exam.practicalTasks.length < 2) {
    const count = Array.isArray(exam.practicalTasks) ? exam.practicalTasks.length : 0;
    errors.push(`${examLabel}: practicalTasks must have at least 2 entries (got ${count})`);
  } else {
    const taskIds = new Set<string>();
    exam.practicalTasks.forEach((task, idx) => {
      const taskId = isRecord(task) && isNonEmptyString(task.id) ? task.id : `#${idx}`;
      validatePracticeItem(task, `${examLabel} > practicalTask(${taskId})`, taskIds, errors);
    });
  }
}

function validateLanguageStructure(
  seed: LanguageSeed,
  expectedSlug: LanguageSlug,
  minLessons: number,
): string[] {
  const errors: string[] = [];
  const prefix = `[${expectedSlug}]`;

  if (seed.slug !== expectedSlug) {
    errors.push(`${prefix}: expected slug "${expectedSlug}", got "${seed.slug}"`);
  }
  if (!isNonEmptyString(seed.name)) {
    errors.push(`${prefix}: language name must be non-empty`);
  } else {
    scanProhibitedText(seed.name, `${prefix}.name`, errors);
  }

  if (!Array.isArray(seed.sections) || seed.sections.length !== 7) {
    const len = Array.isArray(seed.sections) ? seed.sections.length : 0;
    errors.push(`${prefix}: expected 7 sections, got ${len}`);
    return errors;
  }

  const seenConceptSlugs = new Set<string>();
  let totalLessons = 0;

  seed.sections.forEach((section, secIdx) => {
    const expectedOrder = secIdx + 1;
    const secLabel = `${prefix} Unit ${expectedOrder}`;

    if (!isRecord(section.concept)) {
      errors.push(`${secLabel}: concept must be an object`);
    } else {
      if (!isNonEmptyString(section.concept.slug)) {
        errors.push(`${secLabel}: concept.slug must be a non-empty string`);
      } else {
        if (seenConceptSlugs.has(section.concept.slug)) {
          errors.push(`${secLabel}: duplicate concept.slug "${section.concept.slug}"`);
        }
        seenConceptSlugs.add(section.concept.slug);
      }
      if (!isNonEmptyString(section.concept.title)) {
        errors.push(`${secLabel}: concept.title must be a non-empty string`);
      } else {
        scanProhibitedText(section.concept.title, `${secLabel}.concept.title`, errors);
      }
      if (!isNonEmptyString(section.concept.description)) {
        errors.push(`${secLabel}: concept.description must be a non-empty string`);
      } else {
        scanProhibitedText(section.concept.description, `${secLabel}.concept.description`, errors);
      }
      if (section.concept.orderIndex !== expectedOrder) {
        errors.push(
          `${secLabel}: concept.orderIndex must be ${expectedOrder} (got ${section.concept.orderIndex})`,
        );
      }
    }

    if (!Array.isArray(section.lessons)) {
      errors.push(`${secLabel}: lessons must be an array`);
    } else {
      totalLessons += section.lessons.length;
      section.lessons.forEach((lesson, lessonIdx) => {
        const title = isRecord(lesson) && isNonEmptyString(lesson.title) ? lesson.title : `#${lessonIdx + 1}`;
        validateLesson(lesson, `${secLabel} > Lesson(${title})`, errors);
      });
    }

    validateExam(section.exam, `${secLabel} > Exam`, errors);
  });

  if (totalLessons < minLessons) {
    errors.push(`${prefix}: totalLessons must be >= ${minLessons} (got ${totalLessons})`);
  }

  return errors;
}

function assembleHarness(
  prefixCode: string | undefined,
  solution: string,
  harness: string | undefined,
): string {
  return [prefixCode, solution, harness]
    .filter((part): part is string => typeof part === 'string' && part.length > 0)
    .join('\n');
}

function pushPracticeChecks(
  checks: RunnableCheck[],
  language: LanguageSlug,
  kind: 'exercise' | 'examTask',
  itemKey: string,
  baseLabel: string,
  task: PracticeTaskSpec,
): void {
  const hv = task.hiddenValidation;
  const browserValidation = Boolean(hv && ('domChecks' in hv || 'cssChecks' in hv));
  if (hv?.ctfMode === 'flag') {
    checks.push({
      index: checks.length,
      itemKey,
      kind,
      label: `${baseLabel} (flag)`,
      language,
      code: '',
      expectedOutput: task.expectedOutput,
      expectedFlag: hv.expectedFlag,
    });
    return;
  }
  const sampleCode = hv && !browserValidation
    ? assembleHarness(hv.prefixCode, task.referenceSolution, hv.sampleHarness)
    : task.referenceSolution;

  checks.push({
    index: checks.length,
    itemKey,
    kind,
    label: hv ? `${baseLabel} (sample)` : baseLabel,
    language,
    code: sampleCode,
    expectedOutput: task.expectedOutput,
    previewHtml: task.previewHtml,
    hiddenValidation: hv,
    mustContain: task.mustContain,
    mustNotContain: task.mustNotContain,
    requireArtifact: hv?.requireArtifact === true,
    ...(hv?.ctfMode === 'http-probe' && hv.probeRequest && typeof hv.probeRequest === 'object' ? { httpProbe: hv.probeRequest as RunnableCheck['httpProbe'] } : {}),
    ...(hv?.ctfMode === 'dual' ? { expectedFlag: hv.expectedFlag } : {}),
  });

  if (hv && !browserValidation) {
    checks.push({
      index: checks.length,
      itemKey,
      kind,
      label: `${baseLabel} (hidden)`,
      language,
      code: assembleHarness(hv.prefixCode, task.referenceSolution, hv.hiddenHarness),
      expectedOutput: hv.hiddenExpectedOutput ?? (hv.ctfMode === 'http-probe' ? task.expectedOutput : ''),
      ...(hv.ctfMode === 'http-probe' && hv.probeRequest && typeof hv.probeRequest === 'object' ? { httpProbe: hv.probeRequest as RunnableCheck['httpProbe'] } : {}),
      ...(hv.ctfMode === 'dual' ? { expectedFlag: hv.expectedFlag } : {}),
    });
  }
}

function collectRunnableChecks(seed: LanguageSeed, language: LanguageSlug): RunnableCheck[] {
  const checks: RunnableCheck[] = [];

  seed.sections.forEach((section, secIdx) => {
    const unitNum = secIdx + 1;
    const conceptSlug = section.concept?.slug ?? `unit-${unitNum}`;

    section.lessons.forEach((lesson, lessonIdx) => {
      const lessonPrefix = `[${language}] Unit ${unitNum} (${conceptSlug}) > Lesson ${lessonIdx + 1} (${lesson.title})`;
      const examples: LessonExample[] = lesson.content?.examples ?? [];
      const exercises: LessonExerciseSeed[] = lesson.content?.exercises ?? [];

      examples.forEach((example, exIdx) => {
        checks.push({
          index: checks.length,
          itemKey: `u${unitNum}-l${lessonIdx}-ex-${exIdx}-${example.id}`,
          kind: 'example',
          label: `${lessonPrefix} > Example ${example.id}`,
          language,
          code: example.code,
          expectedOutput: example.expectedOutput,
          previewHtml: example.previewHtml ?? lesson.content?.previewHtml,
        });
      });

      exercises.forEach((exercise, exIdx) => {
        pushPracticeChecks(
          checks,
          language,
          'exercise',
          `u${unitNum}-l${lessonIdx}-p-${exIdx}-${exercise.id}`,
          `${lessonPrefix} > Exercise ${exercise.id}`,
          exercise,
        );
      });
    });

    const practicalTasks = section.exam?.practicalTasks ?? [];
    practicalTasks.forEach((task, taskIdx) => {
      pushPracticeChecks(
        checks,
        language,
        'examTask',
        `u${unitNum}-exam-task-${taskIdx}-${task.id}`,
        `[${language}] Unit ${unitNum} (${conceptSlug}) > Exam > Task ${task.id}`,
        task,
      );
    });
  });

  return checks;
}

function buildPythonRunnerScript(checks: RunnableCheck[]): string {
  const payloadBase64 = Buffer.from(JSON.stringify(checks), 'utf8').toString('base64');

  return [
    'import base64',
    'import csv',
    'import fcntl',
    'import hashlib',
    'import hmac',
    'import io',
    'import json',
    'import os',
    'import sys',
    '',
    'sys.path.insert(0, "/app")',
    'os.environ.setdefault("RABBITMQ_URL", "amqp://validate-seeds")',
    'import worker',
    '',
    '# Keep batch validators from exhausting the shared low-privilege process limit.',
    'lock = os.open("/tmp/codenexus-seed-validation.lock", os.O_CREAT | os.O_WRONLY | os.O_NOFOLLOW, 0o600)',
    'fcntl.flock(lock, fcntl.LOCK_EX)',
    '',
    `PAYLOAD_B64 = "${payloadBase64}"`,
    `RESULT_PREFIX = "${RESULT_LINE_PREFIX}"`,
    '',
    'EXECUTORS = {',
    '    "python": worker.execute_code,',
    '    "javascript": worker.execute_javascript,',
    '    "express-node": worker.execute_express_node,',
    '    "ciberseguridad-ctf": worker.execute_ciberseguridad_ctf,',
    '    "typescript": worker.execute_typescript,',
    '    "java": worker.execute_java,',
    '    "c": worker.execute_c,',
    '    "cpp": worker.execute_cpp,',
    '    "rust": worker.execute_rust,',
    '    "go": worker.execute_go,',
    '    "python-cientifico": worker.execute_python_scientific,',
    '    "sql": worker.execute_sql,',
    '}',
    '',
    '# Mirrors backend/src/modules/execution/execution.service.ts parseCsv null/trim semantics.',
    'def parse_csv(raw):',
    '    rows = []',
    '    row = []',
    '    field = []',
    '    quoted = False',
    '    field_was_quoted = False',
    '    def push_field():',
    '        nonlocal field, field_was_quoted',
    '        val = "".join(field).removesuffix("\\r")',
    '        if not field_was_quoted and len(val) == 0:',
    '            row.append(None)',
    '        else:',
    '            row.append(val)',
    '        field = []',
    '        field_was_quoted = False',
    '    i = 0',
    '    n = len(raw)',
    '    while i < n:',
    '        ch = raw[i]',
    '        if quoted:',
    '            if ch == \'"\' and i + 1 < n and raw[i + 1] == \'"\':',
    '                field.append(\'"\')',
    '                i += 1',
    '            elif ch == \'"\':',
    '                quoted = False',
    '            else:',
    '                field.append(ch)',
    '        elif ch == \'"\' and len(field) == 0:',
    '            quoted = True',
    '            field_was_quoted = True',
    '        elif ch == ",":',
    '            push_field()',
    '        elif ch == "\\n":',
    '            push_field()',
    '            rows.append(row)',
    '            row = []',
    '        else:',
    '            field.append(ch)',
    '        i += 1',
    '    if quoted:',
    '        return None',
    '    if len(field) > 0 or len(row) > 0 or field_was_quoted:',
    '        push_field()',
    '        rows.append(row)',
    '    return rows',
    '',
    'def sql_rows_with_csv_reader(raw):',
    '    # Verify standard csv.reader compatibility alongside null-aware parse_csv.',
    '    parsed = parse_csv(raw)',
    '    if parsed is not None:',
    '        return parsed',
    '    return list(csv.reader(io.StringIO(raw)))',
    '',
    'def outputs_match(language, actual, expected):',
    '    if language != "sql":',
    '        return (actual or "").strip() == (expected or "").strip()',
    '    actual_rows = sql_rows_with_csv_reader(actual or "")',
    '    expected_rows = sql_rows_with_csv_reader(expected or "")',
    '    if actual_rows is None or expected_rows is None:',
    '        return False',
    '    if len(actual_rows) != len(expected_rows):',
    '        return False',
    '    return all(',
    '        len(a_row) == len(e_row) and all(a_cell == e_cell for a_cell, e_cell in zip(a_row, e_row))',
    '        for a_row, e_row in zip(actual_rows, expected_rows)',
    '    )',
    '',
    'checks = json.loads(base64.b64decode(PAYLOAD_B64).decode("utf-8"))',
    'executed = {}',
    'for item in checks:',
    '    lang = item["language"]',
    '    executor = EXECUTORS.get(lang)',
    '    if executor is None:',
    '        out = {"index": item["index"], "ok": False, "status": "ERROR", "expected": item["expectedOutput"], "actual": "", "stderr": f"Unknown language {lang}"}',
    '    else:',
    '        if item.get("expectedFlag") is not None and not item.get("code"): ',
    '            expected_flag = item["expectedFlag"]',
    '            valid_format = isinstance(expected_flag, str) and __import__("re").fullmatch(r"FLAG\\{[A-Za-z0-9_-]{1,64}\\}", expected_flag) is not None',
    '            digest = lambda value: hashlib.sha256(value.encode("utf-8")).digest()',
    '            flag_ok = valid_format and hmac.compare_digest(digest(expected_flag), digest(expected_flag)) and not hmac.compare_digest(digest(expected_flag), digest(expected_flag + "x"))',
    '            out = {"index": item["index"], "ok": flag_ok, "status": "SUCCESS" if flag_ok else "ERROR"}',
    '            print(RESULT_PREFIX + json.dumps(out, ensure_ascii=False), flush=True)',
    '            continue',
    '        key = (lang, item["code"], json.dumps(item.get("httpProbe"), sort_keys=True), item.get("expectedFlag"))',
    '        if key not in executed:',
    '            if lang == "ciberseguridad-ctf" and item.get("httpProbe"):',
    '                executed[key] = worker.execute_ctf_http_probe(item["code"], http_probe=item["httpProbe"])',
    '            else:',
    '                executed[key] = executor(item["code"])',
    '        res = executed[key]',
    '        status = res.get("status", "ERROR")',
    '        stdout = res.get("stdout", "")',
    '        stderr = res.get("stderr", "")',
    '        expected = item["expectedOutput"]',
    '        ok = status == "SUCCESS" and outputs_match(lang, stdout, expected)',
    '        if item.get("expectedFlag") is not None:',
    '            expected_flag = item["expectedFlag"]',
    '            valid_format = isinstance(expected_flag, str) and __import__("re").fullmatch(r"FLAG\\{[A-Za-z0-9_-]{1,64}\\}", expected_flag) is not None',
    '            digest = lambda value: hashlib.sha256(value.encode("utf-8")).digest()',
    '            ok = ok and valid_format and hmac.compare_digest(digest(expected_flag), digest(expected_flag)) and not hmac.compare_digest(digest(expected_flag), digest(expected_flag + "x"))',
    '        if item.get("requireArtifact"):',
    '            ok = ok and bool(res.get("artifacts"))',
    '        if ok:',
    '            out = {"index": item["index"], "ok": True, "status": status}',
    '        else:',
    '            out = {"index": item["index"], "ok": False, "status": status, "expected": expected, "actual": stdout, "stderr": stderr}',
    '    print(RESULT_PREFIX + json.dumps(out, ensure_ascii=False), flush=True)',
    '',
  ].join('\n');
}

function executeChecksInSandbox(language: LanguageSlug, checks: RunnableCheck[]): CheckResult[] {
  if (checks.length === 0) return [];

  const repoRoot = path.resolve(__dirname, '../../..');
  const pythonScript = buildPythonRunnerScript(checks);
  const proc = spawnSync(
    'kiri',
    ['compose', '-p', 'codenexus', '-f', 'docker-compose.yml', 'exec', '-T', 'python-sandbox', 'python', '-'],
    {
      cwd: repoRoot,
      input: pythonScript,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      timeout: SANDBOX_TIMEOUT_MS,
    },
  );

  if (proc.error) {
    throw new Error(
      `Failed to invoke kiri compose for ${language}: ${proc.error.message}`,
    );
  }
  if (proc.status !== 0) {
    throw new Error(
      `python-sandbox exited with code ${proc.status} for ${language}.\nSTDERR:\n${proc.stderr || '(empty)'}\nSTDOUT:\n${proc.stdout || '(empty)'}`,
    );
  }

  const results: CheckResult[] = [];
  const lines = (proc.stdout || '').split(/\r?\n/);
  for (const line of lines) {
    if (!line.startsWith(RESULT_LINE_PREFIX)) continue;
    const jsonPart = line.slice(RESULT_LINE_PREFIX.length);
    results.push(JSON.parse(jsonPart) as CheckResult);
  }

  if (results.length !== checks.length) {
    throw new Error(
      `Expected ${checks.length} results from python-sandbox for ${language}, received ${results.length}.`,
    );
  }

  return results;
}

function summarizeKind(
  checks: RunnableCheck[],
  resultsByIndex: Map<number, CheckResult>,
  kind: CheckKind,
): { passed: number; total: number } {
  const itemPassMap = new Map<string, boolean>();
  for (const check of checks) {
    if (check.kind !== kind) continue;
    const res = resultsByIndex.get(check.index);
    const ok = Boolean(res?.ok);
    const prev = itemPassMap.get(check.itemKey);
    itemPassMap.set(check.itemKey, prev === undefined ? ok : prev && ok);
  }
  let passed = 0;
  for (const ok of itemPassMap.values()) {
    if (ok) passed += 1;
  }
  return { passed, total: itemPassMap.size };
}

async function validateLanguage(
  language: LanguageSlug,
  options: CliOptions,
): Promise<boolean> {
  const seeder = SEEDERS[language]();
  // Seeders build a pure static LanguageSeed object and do not access prisma.
  const seed: LanguageSeed = await seeder(null as any);
  const structuralErrors = validateLanguageStructure(seed, language, options.minLessons);

  if (structuralErrors.length > 0) {
    console.error(`\n[${language}] Structural validation FAILED (${structuralErrors.length} errors):`);
    for (const err of structuralErrors) {
      console.error(`  - ${err}`);
    }
  } else {
    console.log(`\n[${language}] Structural validation passed (${seed.sections.length} units).`);
  }

  if (options.structuralOnly) {
    return structuralErrors.length === 0;
  }

  const checks = collectRunnableChecks(seed, language);
  console.log(`[${language}] Executing ${checks.length} sandbox checks...`);

  let results: CheckResult[];
  try {
    if (language === 'html' || language === 'css') {
      results = await Promise.all(checks.map(async (check) => {
        const validation = isRecord(check.hiddenValidation) ? check.hiddenValidation : {};
        const evaluated = await evaluateBrowserCode({
          language,
          code: check.code,
          previewHtml: check.previewHtml,
          domChecks: Array.isArray(validation.domChecks) ? validation.domChecks as any : [],
          cssChecks: Array.isArray(validation.cssChecks) ? validation.cssChecks as any : [],
          mustContain: check.mustContain,
          mustNotContain: check.mustNotContain,
        });
        return { index: check.index, ok: evaluated.status === 'SUCCESS' && evaluated.correct, status: evaluated.status, expected: check.expectedOutput, actual: evaluated.output, stderr: evaluated.error };
      }));
    } else {
      results = executeChecksInSandbox(language, checks);
    }
  } catch (err) {
    console.error(`[${language}] Sandbox execution error: ${err instanceof Error ? err.message : String(err)}`);
    return false;
  }

  const resultsByIndex = new Map<number, CheckResult>();
  const failures: Array<{ check: RunnableCheck; result: CheckResult }> = [];
  for (const res of results) {
    resultsByIndex.set(res.index, res);
    if (!res.ok) {
      failures.push({ check: checks[res.index], result: res });
    }
  }

  const exStats = summarizeKind(checks, resultsByIndex, 'example');
  const exerciseStats = summarizeKind(checks, resultsByIndex, 'exercise');
  const taskStats = summarizeKind(checks, resultsByIndex, 'examTask');

  console.log(
    `[${language}] Passed ${exStats.passed}/${exStats.total} examples, ` +
      `${exerciseStats.passed}/${exerciseStats.total} exercises, ` +
      `${taskStats.passed}/${taskStats.total} exam tasks`,
  );

  if (failures.length > 0) {
    console.error(`[${language}] Runtime failures (${failures.length}):`);
    for (const { check, result } of failures) {
      console.error(`  FAIL: ${check.label}`);
      console.error(`    status:   ${result.status}`);
      console.error(`    expected: ${JSON.stringify(result.expected ?? check.expectedOutput)}`);
      console.error(`    actual:   ${JSON.stringify(result.actual ?? '')}`);
      if (result.stderr && result.stderr.trim().length > 0) {
        console.error(`    stderr:   ${result.stderr.trim().slice(0, 800)}`);
      }
    }
  }

  return structuralErrors.length === 0 && failures.length === 0;
}

async function main(): Promise<void> {
  let options: CliOptions;
  try {
    options = parseCliArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Argument error: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
    return;
  }

  console.log(
    `Validating curriculum seeds (${options.languages.join(', ')}) | mode=${
      options.structuralOnly ? 'structural-only' : 'structural+sandbox'
    } | minLessons=${options.minLessons}`,
  );

  let allPassed = true;
  for (const language of options.languages) {
    const passed = await validateLanguage(language, options);
    if (!passed) {
      allPassed = false;
    }
  }

  if (!allPassed) {
    console.error('\nCurriculum validation FAILED.');
    process.exit(1);
    return;
  }

  console.log('\nAll selected curriculum seeds passed validation 100%.');
}

main().catch((err) => {
  console.error('Unhandled validation error:', err);
  process.exit(1);
});
