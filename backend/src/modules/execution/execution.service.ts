import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SubmitCodeInput } from './dto/submit-code.input';
import { ExecutionResult } from './models/execution-result.model';
import { firstValueFrom } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { GamificationService } from '../gamification/gamification.service';
import { PrismaService } from '../../database/prisma/prisma.service';

type HiddenValidation = {
  prefixCode?: string;
  sampleHarness?: string;
  hiddenHarness: string;
  hiddenExpectedOutput: string;
};

function parseCsv(raw: string): (string | null)[][] | null {
  const rows: (string | null)[][] = [];
  let row: (string | null)[] = [];
  let field = '';
  let quoted = false;
  let fieldWasQuoted = false;

  const pushField = () => {
    row.push(!fieldWasQuoted && field.length === 0 ? null : field.replace(/\r$/, ''));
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
  if (field.length > 0 || row.length > 0) {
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
  ) {}

  async executeCode(input: SubmitCodeInput): Promise<ExecutionResult> {
    const allowedLanguages = new Set(['c', 'cpp', 'java', 'javascript', 'python', 'rust', 'sql', 'typescript']);
    if (!input || typeof input.code !== 'string' || input.code.length > 20_000 || !allowedLanguages.has(input.language)) {
      return {
        stdout: '', stderr: 'La solicitud supera los límites o usa un lenguaje no disponible.',
        status: 'ERROR', executionTimeMs: 0, correct: false,
      };
    }
    this.logger.log(`Enviando código a ejecutar en ${input.language}...`);

    const startedAt = Date.now();
    let totalExecutionTimeMs = 0;
    try {
      const lesson = input.lessonId && input.lessonId !== 'sandbox'
        ? await this.prisma.lesson.findUnique({
            where: { id: input.lessonId },
            select: { content: true, language: { select: { slug: true } } },
          })
        : null;
      const hasLesson = Boolean(input.lessonId && input.lessonId !== 'sandbox');
      const lessonContent = lesson?.content && typeof lesson.content === 'object'
        ? (lesson.content as Record<string, unknown>)
        : null;
      const expectedOutput = lessonContent && typeof lessonContent.expectedOutput === 'string'
        ? lessonContent.expectedOutput
        : undefined;
      const hiddenValidation = readHiddenValidation(lesson?.content);

      if (hasLesson && (!lesson || lesson.language.slug !== input.language)) {
        return {
          stdout: '',
          stderr: '',
          status: 'ERROR',
          executionTimeMs: 0,
          correct: false,
          feedback: 'No encontramos una pauta de corrección válida para esta lección.',
        };
      }

      // Timeout extendido: Rust y C++ necesitan tiempo de compilación
      // python/js: ~5s, typescript: ~15s, java: ~20s, c++: ~30s, rust: ~90s
      const TIMEOUT_MS = input.language === 'rust' ? 90000 : input.language === 'cpp' ? 35000 : input.language === 'java' ? 25000 : 15000;
      const run = async (code: string) => {
        const runStartedAt = Date.now();
        const result = await firstValueFrom(
          this.client.send('execute_code', { ...input, code }).pipe(timeout(TIMEOUT_MS)),
        );
        totalExecutionTimeMs += Math.max(result.executionTimeMs ?? 0, Date.now() - runStartedAt);
        return result;
      };
      const sampleCode = hiddenValidation
        ? assembleHarness(hiddenValidation.prefixCode, input.code, hiddenValidation.sampleHarness)
        : input.code;
      const result = await run(sampleCode);
      
      let memoryDump = '';
      if (result.memory_trace && result.memory_trace.length > 0) {
        const lastStep = result.memory_trace[result.memory_trace.length - 1];
        const formattedLocals = Object.keys(lastStep.locals).map(key => ({
          name: key,
          type: typeof lastStep.locals[key] === 'number' ? 'number' : 'str',
          value: String(lastStep.locals[key])
        }));
        memoryDump = JSON.stringify(formattedLocals);
      }
      
      let correct: boolean | null = null;
      let feedback: string | undefined;
      if (hasLesson) {
        const hasUsableRubric = expectedOutput !== undefined &&
          (expectedOutput.length > 0 || hiddenValidation !== null);
        correct = result.status === 'SUCCESS' && hasUsableRubric &&
          outputsMatch(input.language, result.stdout ?? '', expectedOutput ?? '');

        if (correct && hiddenValidation) {
          const hiddenResult = await run(
            assembleHarness(hiddenValidation.prefixCode, input.code, hiddenValidation.hiddenHarness),
          );
          correct = hiddenResult.status === 'SUCCESS' &&
            outputsMatch(input.language, hiddenResult.stdout ?? '', hiddenValidation.hiddenExpectedOutput);
        }

        feedback = correct
          ? 'La ejecución y las pruebas de la lección fueron correctas.'
          : result.status !== 'SUCCESS'
            ? 'El programa terminó con un error de ejecución o compilación.'
          : !hasUsableRubric
              ? 'Esta lección todavía no tiene una pauta de corrección configurada.'
              : 'El código se ejecutó, pero su resultado no pasó todas las comprobaciones.';
      }

      if (correct && input.userId && input.lessonId) {
        const xpAdded = await this.gamificationService.addXpForLesson(input.userId, input.lessonId, 10);
        if (xpAdded) {
          this.logger.log(`Se añadieron 10 XP al usuario ${input.userId} por la lección ${input.lessonId}`);
        } else {
          this.logger.log(`Usuario ${input.userId} ya había completado la lección ${input.lessonId}, no recibe XP extra`);
        }
      }

      return {
        ...result,
        executionTimeMs: totalExecutionTimeMs,
        memoryDump,
        correct,
        feedback,
      };
    } catch (error) {
      this.logger.error(`Error ejecutando código: ${error.message}`);
      const timedOut = error.name === 'TimeoutError';
      return {
        stdout: '',
        stderr: timedOut ? 'Error: El código ha excedido el tiempo de ejecución (Timeout).' : 'Error interno al ejecutar el código.',
        status: timedOut ? 'TIMEOUT' : 'ERROR',
        executionTimeMs: Date.now() - startedAt,
        correct: input.lessonId && input.lessonId !== 'sandbox' ? false : null,
        feedback: input.lessonId && input.lessonId !== 'sandbox'
          ? 'La ejecución no terminó correctamente.'
          : undefined,
      };
    }
  }
}
