import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SubmitCodeInput } from './dto/submit-code.input';
import { ExecutionResult } from './models/execution-result.model';
import { firstValueFrom } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { GamificationService } from '../gamification/gamification.service';
import { PrismaService } from '../../database/prisma/prisma.service';
import { LearningService } from '../learning/learning.service';

type HiddenValidation = {
  prefixCode?: string;
  sampleHarness?: string;
  hiddenHarness: string;
  hiddenExpectedOutput: string;
};

type ValidationRubric = {
  expectedOutput?: string;
  mustContain: string[];
  mustNotContain: string[];
  hiddenValidation: HiddenValidation | null;
};

type WorkerRunResult = {
  stdout: string;
  stderr: string;
  status: string;
  executionTimeMs?: number;
  memory_trace?: Array<{ locals?: Record<string, unknown> }>;
};

function parseCsv(raw: string): (string | null)[][] | null {
  const rows: (string | null)[][] = [];
  let row: (string | null)[] = [];
  let field = '';
  let quoted = false;
  let fieldWasQuoted = false;

  const pushField = () => {
    const value = field.replace(/\r$/, '');
    row.push(!fieldWasQuoted && value.length === 0 ? null : value);
    field = '';
    fieldWasQuoted = false;
  };

  for (let index = 0; index < raw.length; index += 1) {
    const character = raw[index];
    if (quoted) {
      if (character === '"' && raw[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"' && field.length === 0) {
      quoted = true;
      fieldWasQuoted = true;
    } else if (character === ',') {
      pushField();
    } else if (character === '\n') {
      pushField();
      rows.push(row);
      row = [];
    } else {
      field += character;
    }
  }

  if (quoted) return null;
  if (field.length > 0 || row.length > 0 || fieldWasQuoted) {
    pushField();
    rows.push(row);
  }
  return rows;
}

function outputsMatch(language: string, actual: string, expected: string): boolean {
  if (language !== 'sql') return actual.trim() === expected.trim();

  const actualRows = parseCsv(actual);
  const expectedRows = parseCsv(expected);
  return Boolean(
    actualRows &&
      expectedRows &&
      actualRows.length === expectedRows.length &&
      actualRows.every(
        (row, rowIndex) =>
          row.length === expectedRows[rowIndex].length &&
          row.every((cell, columnIndex) => cell === expectedRows[rowIndex][columnIndex]),
      ),
  );
}

function readHiddenValidation(content: unknown): HiddenValidation | null {
  if (!content || typeof content !== 'object' || !('hiddenValidation' in content)) return null;
  const validation = (content as { hiddenValidation?: unknown }).hiddenValidation;
  if (!validation || typeof validation !== 'object') return null;

  const value = validation as Record<string, unknown>;
  if (typeof value.hiddenHarness !== 'string' || typeof value.hiddenExpectedOutput !== 'string') return null;
  return {
    prefixCode: typeof value.prefixCode === 'string' ? value.prefixCode : undefined,
    sampleHarness: typeof value.sampleHarness === 'string' ? value.sampleHarness : undefined,
    hiddenHarness: value.hiddenHarness,
    hiddenExpectedOutput: value.hiddenExpectedOutput,
  };
}

function assembleHarness(prefix: string | undefined, solution: string, harness: string | undefined): string {
  return [prefix, solution, harness].filter((part) => part !== undefined && part.length > 0).join('\n');
}

@Injectable()
export class ExecutionService {
  private readonly logger = new Logger(ExecutionService.name);

  constructor(
    @Inject('EXECUTION_QUEUE') private client: ClientProxy,
    private readonly gamificationService: GamificationService,
    private readonly prisma: PrismaService,
    private readonly learningService: LearningService,
  ) {}

  private errorResult(feedback: string, stderr = ''): ExecutionResult {
    return {
      stdout: '',
      stderr,
      status: 'ERROR',
      executionTimeMs: 0,
      correct: false,
      feedback,
    };
  }

  private asRecord(value: unknown): Record<string, unknown> | null {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    return value as Record<string, unknown>;
  }

  private readStringArray(value: unknown): string[] {
    return Array.isArray(value)
      ? value.filter((item): item is string => typeof item === 'string' && item.length > 0)
      : [];
  }

  private toValidationRubric(record: Record<string, unknown>): ValidationRubric {
    return {
      expectedOutput: typeof record.expectedOutput === 'string' ? record.expectedOutput : undefined,
      mustContain: this.readStringArray(record.mustContain),
      mustNotContain: this.readStringArray(record.mustNotContain),
      hiddenValidation: readHiddenValidation(record),
    };
  }

  private extractMemoryDump(result: WorkerRunResult): string {
    if (!result.memory_trace || result.memory_trace.length === 0) return '';
    const lastStep = result.memory_trace[result.memory_trace.length - 1];
    const locals = lastStep?.locals;
    if (!locals) return '';
    const formattedLocals = Object.keys(locals).map((key) => ({
      name: key,
      type: typeof locals[key] === 'number' ? 'number' : 'str',
      value: String(locals[key]),
    }));
    return JSON.stringify(formattedLocals);
  }

  private resolveLessonExercise(
    content: unknown,
    exerciseId?: string,
  ): { exerciseId: string; totalExercises: number; rubric: ValidationRubric } | null {
    const lessonContent = this.asRecord(content);
    const rawExercises = Array.isArray(lessonContent?.exercises)
      ? lessonContent.exercises
          .map((item) => this.asRecord(item))
          .filter((item): item is Record<string, unknown> => item !== null)
      : [];

    if (rawExercises.length > 0) {
      const target = exerciseId
        ? rawExercises.find((ex) => ex.id === exerciseId)
        : rawExercises[0];
      if (!target) return null;
      return {
        exerciseId: typeof target.id === 'string' && target.id.length > 0 ? target.id : 'default',
        totalExercises: rawExercises.length,
        rubric: this.toValidationRubric(target),
      };
    }

    if (exerciseId && exerciseId !== 'default') {
      return null;
    }

    return {
      exerciseId: 'default',
      totalExercises: 1,
      rubric: lessonContent ? this.toValidationRubric(lessonContent) : { mustContain: [], mustNotContain: [], hiddenValidation: null },
    };
  }

  private async evaluateRubric(
    input: SubmitCodeInput,
    rubric: ValidationRubric,
    run: (code: string) => Promise<WorkerRunResult>,
  ): Promise<{ result: WorkerRunResult; memoryDump: string; correct: boolean; feedback: string }> {
    const sampleCode = rubric.hiddenValidation
      ? assembleHarness(rubric.hiddenValidation.prefixCode, input.code, rubric.hiddenValidation.sampleHarness)
      : input.code;
    const result = await run(sampleCode);
    const memoryDump = this.extractMemoryDump(result);

    const hasUsableRubric =
      rubric.expectedOutput !== undefined &&
      (rubric.expectedOutput.length > 0 || rubric.hiddenValidation !== null);

    if (result.status !== 'SUCCESS') {
      return {
        result,
        memoryDump,
        correct: false,
        feedback: 'El programa terminó con un error de ejecución o compilación.',
      };
    }

    if (!hasUsableRubric) {
      return {
        result,
        memoryDump,
        correct: false,
        feedback: 'Esta lección todavía no tiene una pauta de corrección configurada.',
      };
    }

    if (!outputsMatch(input.language, result.stdout ?? '', rubric.expectedOutput ?? '')) {
      return {
        result,
        memoryDump,
        correct: false,
        feedback: 'El código se ejecutó, pero su resultado no pasó todas las comprobaciones.',
      };
    }

    const missingTokens = rubric.mustContain.filter((token) => !input.code.includes(token));
    if (missingTokens.length > 0) {
      return {
        result,
        memoryDump,
        correct: false,
        feedback: `La salida coincide, pero el ejercicio requiere usar: ${missingTokens.join(', ')}.`,
      };
    }

    const forbiddenTokens = rubric.mustNotContain.filter((token) => input.code.includes(token));
    if (forbiddenTokens.length > 0) {
      return {
        result,
        memoryDump,
        correct: false,
        feedback: `La salida coincide, pero el ejercicio prohíbe usar: ${forbiddenTokens.join(', ')}.`,
      };
    }

    if (rubric.hiddenValidation) {
      const hiddenResult = await run(
        assembleHarness(rubric.hiddenValidation.prefixCode, input.code, rubric.hiddenValidation.hiddenHarness),
      );
      const hiddenOk =
        hiddenResult.status === 'SUCCESS' &&
        outputsMatch(input.language, hiddenResult.stdout ?? '', rubric.hiddenValidation.hiddenExpectedOutput);
      if (!hiddenOk) {
        return {
          result,
          memoryDump,
          correct: false,
          feedback: 'El código pasó el caso de ejemplo, pero falló en las pruebas ocultas.',
        };
      }
    }

    return {
      result,
      memoryDump,
      correct: true,
      feedback: 'La ejecución y las pruebas fueron correctas.',
    };
  }

  private async executeExamPractical(
    input: SubmitCodeInput,
    run: (code: string) => Promise<WorkerRunResult>,
    getTotalTimeMs: () => number,
  ): Promise<ExecutionResult> {
    if (!input.examId || !input.taskId || !input.userId) {
      return this.errorResult('Inicia sesión para presentar retos prácticos de examen.');
    }

    const unlocked = await this.learningService.isExamUnlocked(input.userId, input.examId);
    if (!unlocked) {
      return this.errorResult('Completa todas las lecciones de la unidad antes de rendir este examen.');
    }

    const exam = await this.prisma.unitExam.findUnique({
      where: { id: input.examId },
      include: { language: { select: { slug: true } } },
    });
    if (!exam || exam.language.slug !== input.language) {
      return this.errorResult('No encontramos una pauta de corrección válida para este reto de examen.');
    }

    const tasks = Array.isArray(exam.practicalTasks)
      ? exam.practicalTasks
          .map((item) => this.asRecord(item))
          .filter((item): item is Record<string, unknown> => item !== null)
      : [];
    const task = tasks.find((t) => t.id === input.taskId);
    if (!task) {
      return this.errorResult('No encontramos una pauta de corrección válida para este reto de examen.');
    }

    const evaluation = await this.evaluateRubric(input, this.toValidationRubric(task), run);
    if (!evaluation.correct) {
      return {
        stdout: evaluation.result.stdout,
        stderr: evaluation.result.stderr,
        status: evaluation.result.status,
        executionTimeMs: getTotalTimeMs(),
        memoryDump: evaluation.memoryDump,
        correct: false,
        feedback: evaluation.feedback,
      };
    }

    const examProgress = await this.learningService.recordExamPracticalPass(input.userId, exam.id, input.taskId);
    return {
      stdout: evaluation.result.stdout,
      stderr: evaluation.result.stderr,
      status: evaluation.result.status,
      executionTimeMs: getTotalTimeMs(),
      memoryDump: evaluation.memoryDump,
      correct: true,
      feedback: examProgress.examPassed
        ? 'Reto práctico correcto. ¡Has aprobado el examen de unidad!'
        : 'Reto práctico del examen superado correctamente.',
      passedPracticals: examProgress.passedPracticals,
      totalPracticals: examProgress.totalPracticals,
      examPassed: examProgress.examPassed,
    };
  }

  private async executeLessonExercise(
    input: SubmitCodeInput,
    run: (code: string) => Promise<WorkerRunResult>,
    getTotalTimeMs: () => number,
  ): Promise<ExecutionResult> {
    const lessonId = input.lessonId!;
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      select: { id: true, isArchived: true, content: true, language: { select: { slug: true } } },
    });
    if (!lesson || lesson.isArchived || lesson.language.slug !== input.language) {
      return this.errorResult('No encontramos una pauta de corrección válida para esta lección.');
    }

    const unlocked = await this.learningService.isLessonUnlocked(input.userId, lessonId);
    if (!unlocked) {
      return this.errorResult(
        input.userId
          ? 'Completa todos los ejercicios de la lección anterior para desbloquear esta práctica.'
          : 'Inicia sesión y completa la lección anterior para desbloquear esta práctica.',
      );
    }

    const resolved = this.resolveLessonExercise(lesson.content, input.exerciseId);
    if (!resolved) {
      return this.errorResult('No encontramos una pauta de corrección válida para este ejercicio.');
    }

    const evaluation = await this.evaluateRubric(input, resolved.rubric, run);
    if (!evaluation.correct) {
      return {
        stdout: evaluation.result.stdout,
        stderr: evaluation.result.stderr,
        status: evaluation.result.status,
        executionTimeMs: getTotalTimeMs(),
        memoryDump: evaluation.memoryDump,
        correct: false,
        feedback: evaluation.feedback,
        exerciseId: resolved.exerciseId,
        totalExercises: resolved.totalExercises,
      };
    }

    if (input.userId) {
      const progress = await this.learningService.recordExercisePass(
        input.userId,
        lessonId,
        resolved.exerciseId,
        input.code,
        input.timeZone,
      );
      return {
        stdout: evaluation.result.stdout,
        stderr: evaluation.result.stderr,
        status: evaluation.result.status,
        executionTimeMs: getTotalTimeMs(),
        memoryDump: evaluation.memoryDump,
        correct: true,
        feedback: 'La ejecución y las pruebas de la lección fueron correctas.',
        exerciseId: resolved.exerciseId,
        passedExercises: progress.passedExercises,
        totalExercises: progress.totalExercises,
        lessonCompleted: progress.lessonCompleted,
      };
    }

    return {
      stdout: evaluation.result.stdout,
      stderr: evaluation.result.stderr,
      status: evaluation.result.status,
      executionTimeMs: getTotalTimeMs(),
      memoryDump: evaluation.memoryDump,
      correct: true,
      feedback: 'La ejecución y las pruebas de la lección fueron correctas.',
      exerciseId: resolved.exerciseId,
      totalExercises: resolved.totalExercises,
    };
  }

  async executeCode(input: SubmitCodeInput): Promise<ExecutionResult> {
    const allowedLanguages = new Set(['c', 'cpp', 'java', 'javascript', 'python', 'rust', 'sql', 'typescript']);
    if (!input || typeof input.code !== 'string' || input.code.length > 20_000 || !allowedLanguages.has(input.language)) {
      return {
        stdout: '',
        stderr: 'La solicitud supera los límites o usa un lenguaje no disponible.',
        status: 'ERROR',
        executionTimeMs: 0,
        correct: false,
      };
    }
    this.logger.log(`Enviando código a ejecutar en ${input.language}...`);

    const startedAt = Date.now();
    let totalExecutionTimeMs = 0;
    const isGraded = Boolean(input.examId || input.taskId || (input.lessonId && input.lessonId !== 'sandbox'));

    try {
      // Timeout extendido: Rust y C++ necesitan tiempo de compilación
      // python/js: ~5s, typescript: ~15s, java: ~20s, c++: ~30s, rust: ~90s
      const TIMEOUT_MS =
        input.language === 'rust' ? 90000 : input.language === 'cpp' ? 35000 : input.language === 'java' ? 25000 : 15000;
      const run = async (code: string): Promise<WorkerRunResult> => {
        const runStartedAt = Date.now();
        const result = await firstValueFrom(
          this.client.send<WorkerRunResult>('execute_code', { ...input, code }).pipe(timeout(TIMEOUT_MS)),
        );
        totalExecutionTimeMs += Math.max(result.executionTimeMs ?? 0, Date.now() - runStartedAt);
        return result;
      };
      const getTotalTimeMs = () => totalExecutionTimeMs;

      if (input.examId || input.taskId) {
        return await this.executeExamPractical(input, run, getTotalTimeMs);
      }

      if (input.lessonId && input.lessonId !== 'sandbox') {
        return await this.executeLessonExercise(input, run, getTotalTimeMs);
      }

      const result = await run(input.code);
      return {
        stdout: result.stdout,
        stderr: result.stderr,
        status: result.status,
        executionTimeMs: totalExecutionTimeMs,
        memoryDump: this.extractMemoryDump(result),
        correct: null,
        feedback: undefined,
      };
    } catch (error) {
      this.logger.error(`Error ejecutando código: ${error.message}`);
      const timedOut = error.name === 'TimeoutError';
      return {
        stdout: '',
        stderr: timedOut
          ? 'Error: El código ha excedido el tiempo de ejecución (Timeout).'
          : 'Error interno al ejecutar el código.',
        status: timedOut ? 'TIMEOUT' : 'ERROR',
        executionTimeMs: Date.now() - startedAt,
        correct: isGraded ? false : null,
        feedback: isGraded ? 'La ejecución no terminó correctamente.' : undefined,
      };
    }
  }
}
