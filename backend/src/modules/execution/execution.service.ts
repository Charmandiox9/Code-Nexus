import { Injectable, Inject, Logger } from '@nestjs/common';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { ClientProxy } from '@nestjs/microservices';
import { SubmitCodeInput } from './dto/submit-code.input';
import { ExecutionArtifact, ExecutionResult } from './models/execution-result.model';
import { firstValueFrom } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { GamificationService } from '../gamification/gamification.service';
import { PrismaService } from '../../database/prisma/prisma.service';
import { LearningService } from '../learning/learning.service';
import { evaluateBrowserCode } from './browser-evaluator';

type HiddenValidation = {
  prefixCode?: string;
  sampleHarness?: string;
  hiddenHarness: string;
  hiddenExpectedOutput: string;
  domChecks?: import('../../../prisma/seeds/types').DomCheckRule[];
  cssChecks?: import('../../../prisma/seeds/types').CssCheckRule[];
  requireArtifact?: boolean;
  ctfMode?: 'flag' | 'patch' | 'dual' | 'http-probe';
  expectedFlag?: string;
  labFiles?: Record<string, string>;
  probeRequest?: NonNullable<SubmitCodeInput['httpProbe']>;
} | {
  prefixCode?: string;
  sampleHarness?: string;
  hiddenHarness?: string;
  hiddenExpectedOutput?: string;
  domChecks?: import('../../../prisma/seeds/types').DomCheckRule[];
  cssChecks?: import('../../../prisma/seeds/types').CssCheckRule[];
  requireArtifact?: boolean;
  ctfMode?: 'flag' | 'patch' | 'dual' | 'http-probe';
  expectedFlag?: string;
  labFiles?: Record<string, string>;
  probeRequest?: NonNullable<SubmitCodeInput['httpProbe']>;
};

type ValidationRubric = {
  expectedOutput?: string;
  mustContain: string[];
  mustNotContain: string[];
  hiddenValidation: HiddenValidation | null;
  previewHtml?: string;
  domChecks: import('../../../prisma/seeds/types').DomCheckRule[];
  cssChecks: import('../../../prisma/seeds/types').CssCheckRule[];
  requireArtifact: boolean;
};

type WorkerRunResult = {
  stdout: string;
  stderr: string;
  status: string;
  executionTimeMs?: number;
  memory_trace?: Array<{ locals?: Record<string, unknown> }>;
  artifacts?: Array<{ filename: string; mimeType: string; dataBase64: string }>;
};

export type SandboxFilePayload = {
  path: string;
  content: string;
};

type SandboxWorkerPayload = {
  language: string;
  code: string;
  files?: SandboxFilePayload[];
  entryFile?: string;
  sqlScope?: 'sandbox';
  sandboxSchema?: string;
  sandboxAction?: 'query' | 'reset';
};

export const SANDBOX_MAX_FILES = 15;
export const SANDBOX_MAX_FILE_CHARS = 20_000;
export const SANDBOX_MAX_TOTAL_BYTES = 102_400;
export const SANDBOX_ALLOWED_EXTENSIONS = new Set([
  '.py',
  '.js',
  '.ts',
  '.java',
  '.c',
  '.cpp',
  '.h',
  '.hpp',
  '.rs',
  '.go',
  '.sql',
  '.txt',
  '.json',
  '.csv',
  '.md',
  '.html',
  '.css',
]);
export const SANDBOX_ENTRY_EXTENSIONS: Record<string, string[]> = {
  python: ['.py'],
  'python-cientifico': ['.py'],
  javascript: ['.js'],
  typescript: ['.ts'],
  java: ['.java'],
  c: ['.c'],
  cpp: ['.cpp'],
  rust: ['.rs'],
  go: ['.go'],
  sql: ['.sql'],
  html: ['.html'],
  css: ['.css'],
  'express-node': ['.js', '.mjs', '.cjs'],
  'ciberseguridad-ctf': ['.py'],
};

const SANDBOX_PATH_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,119}$/;
const SANDBOX_SESSION_PATTERN = /^[a-f0-9]{16,64}$/;
const FLAG_PATTERN = /^FLAG\{[A-Za-z0-9_-]{1,64}\}$/;
const HTTP_PROBE_METHODS = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);
const HTTP_PROBE_HEADERS = new Set(['accept', 'content-type', 'authorization', 'cookie']);

export function getExecutionTimeoutMs(language: string): number {
  const timeouts: Record<string, number> = {
    rust: 90000,
    'python-cientifico': 45000,
    go: 45000,
    cpp: 35000,
    java: 25000,
    'express-node': 25000,
    'ciberseguridad-ctf': 25000,
  };
  return timeouts[language] ?? 15000;
}

export function sanitizeHttpProbe(value: unknown):
  | { ok: true; probe: NonNullable<SubmitCodeInput['httpProbe']> }
  | { ok: false; error: string } {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { ok: false, error: 'La solicitud HTTP del laboratorio no es válida.' };
  }
  const probe = value as Record<string, unknown>;
  if (Object.keys(probe).some((key) => !['method', 'path', 'headers', 'body'].includes(key))) {
    return { ok: false, error: 'El probe no admite host, URL ni destino configurable.' };
  }
  const method = typeof probe.method === 'string' ? probe.method.toUpperCase() : '';
  const path = probe.path;
  let decodedPath = '';
  try { decodedPath = typeof path === 'string' ? decodeURIComponent(path) : ''; } catch { decodedPath = ''; }
  if (!HTTP_PROBE_METHODS.has(method) || typeof path !== 'string' || path.length > 512 || !path.startsWith('/') || path.startsWith('//') || /[\\\u0000-\u001f\u007f#]/.test(path) || /^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(path) || /%(?:25|2f|5c)/i.test(path) || decodedPath.split(/[/?]/).some((part) => part === '..' || part === '.') || /[\\\u0000-\u001f\u007f#]/.test(decodedPath)) {
    return { ok: false, error: 'El método o la ruta del probe no está permitido.' };
  }
  if (probe.headers !== undefined && !Array.isArray(probe.headers)) {
    return { ok: false, error: 'Los encabezados del probe no son válidos.' };
  }
  const headers: Array<{ name: string; value: string }> = [];
  for (const raw of (probe.headers ?? []) as unknown[]) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, error: 'Los encabezados del probe no son válidos.' };
    const header = raw as Record<string, unknown>;
    const name = typeof header.name === 'string' ? header.name.toLowerCase() : '';
    if (!HTTP_PROBE_HEADERS.has(name) || typeof header.value !== 'string' || header.value.length > 512 || /[\r\n\u0000]/.test(header.value) || headers.some((item) => item.name === name) || headers.length >= 8) {
      return { ok: false, error: 'El probe contiene un encabezado no permitido.' };
    }
    headers.push({ name, value: header.value });
  }
  const body = probe.body;
  if (body !== undefined && (typeof body !== 'string' || Buffer.byteLength(body, 'utf8') > 4096)) {
    return { ok: false, error: 'El cuerpo del probe supera el límite permitido.' };
  }
  const totalBytes = Buffer.byteLength(path, 'utf8') + headers.reduce((sum, header) => sum + Buffer.byteLength(header.name + header.value, 'utf8'), 0) + Buffer.byteLength(typeof body === 'string' ? body : '', 'utf8');
  if (totalBytes > 6144) return { ok: false, error: 'La solicitud HTTP supera el límite permitido.' };
  return { ok: true, probe: { method, path, headers, ...(body !== undefined ? { body } : {}) } };
}

function matchesFlagSubmission(submission: unknown, expected: unknown): boolean {
  if (typeof submission !== 'string' || typeof expected !== 'string' || !FLAG_PATTERN.test(submission) || !FLAG_PATTERN.test(expected)) return false;
  const submittedDigest = createHash('sha256').update(submission, 'utf8').digest();
  const expectedDigest = createHash('sha256').update(expected, 'utf8').digest();
  return timingSafeEqual(submittedDigest, expectedDigest);
}

export function sanitizeSandboxFiles(
  files: Array<{ path: string; content: string }>,
  entryFile: string | undefined,
  language: string,
):
  | { ok: true; files: SandboxFilePayload[]; entryFile: string; entryContent: string }
  | { ok: false; error: string } {
  if (!Array.isArray(files) || files.length < 1 || files.length > SANDBOX_MAX_FILES) {
    return {
      ok: false,
      error: `El proyecto debe incluir entre 1 y ${SANDBOX_MAX_FILES} archivos.`,
    };
  }

  const seenPaths = new Set<string>();
  const sanitized: SandboxFilePayload[] = [];
  let totalBytes = 0;

  for (const file of files) {
    if (!file || typeof file.path !== 'string' || typeof file.content !== 'string') {
      return { ok: false, error: 'Cada archivo debe incluir ruta y contenido válidos.' };
    }

    const { path, content } = file;
    if (
      path.length === 0 ||
      path.length > 120 ||
      path.includes('\\') ||
      path.includes('//') ||
      path.includes('\0') ||
      !SANDBOX_PATH_PATTERN.test(path)
    ) {
      return { ok: false, error: `Ruta de archivo inválida: ${path || '(vacía)'}` };
    }

    const segments = path.split('/');
    if (segments.some((segment) => segment === '' || segment === '.' || segment === '..' || segment.startsWith('.'))) {
      return { ok: false, error: `Ruta de archivo no permitida: ${path}` };
    }

    const baseName = segments[segments.length - 1];
    const dotIndex = baseName.lastIndexOf('.');
    const ext = dotIndex > 0 ? baseName.slice(dotIndex).toLowerCase() : '';
    if (!ext || !SANDBOX_ALLOWED_EXTENSIONS.has(ext)) {
      return { ok: false, error: `Extensión de archivo no permitida en: ${path}` };
    }

    const normalizedPath = path.toLowerCase();
    if (seenPaths.has(normalizedPath)) {
      return { ok: false, error: `Archivo duplicado en el proyecto: ${path}` };
    }
    seenPaths.add(normalizedPath);

    if (content.includes('\0') || content.length > SANDBOX_MAX_FILE_CHARS) {
      return {
        ok: false,
        error: `El contenido de ${path} supera los límites permitidos (${SANDBOX_MAX_FILE_CHARS} caracteres).`,
      };
    }

    totalBytes += Buffer.byteLength(content, 'utf8');
    if (totalBytes > SANDBOX_MAX_TOTAL_BYTES) {
      return {
        ok: false,
        error: `El tamaño total del proyecto supera el máximo permitido (${SANDBOX_MAX_TOTAL_BYTES} bytes).`,
      };
    }

    sanitized.push({ path, content });
  }

  if (typeof entryFile !== 'string' || entryFile.length === 0) {
    return { ok: false, error: 'Debes indicar un archivo de entrada válido.' };
  }

  const entry = sanitized.find((file) => file.path === entryFile);
  if (!entry) {
    return { ok: false, error: `El archivo de entrada "${entryFile}" no existe en el proyecto.` };
  }

  const allowedEntryExtensions = SANDBOX_ENTRY_EXTENSIONS[language] ?? [];
  const entryDotIndex = entry.path.lastIndexOf('.');
  const entryExtension = entryDotIndex >= 0 ? entry.path.slice(entryDotIndex).toLowerCase() : '';
  if (!allowedEntryExtensions.includes(entryExtension)) {
    return {
      ok: false,
      error: `El archivo de entrada "${entryFile}" no coincide con el lenguaje ${language}.`,
    };
  }

  return {
    ok: true,
    files: sanitized,
    entryFile: entry.path,
    entryContent: entry.content,
  };
}

export function deriveSandboxSchema(
  scopeKey: string,
  secret = process.env.SANDBOX_SCHEMA_SECRET || process.env.JWT_SECRET || 'codenexus-dev-sandbox',
): string {
  const hex = createHmac('sha256', secret).update(scopeKey).digest('hex').slice(0, 16);
  return `sbx_${hex}`;
}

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
  if (Array.isArray(value.domChecks) || Array.isArray(value.cssChecks) || value.requireArtifact === true || value.ctfMode !== undefined || value.expectedFlag !== undefined || value.labFiles !== undefined || value.probeRequest !== undefined) {
    return {
      prefixCode: typeof value.prefixCode === 'string' ? value.prefixCode : undefined,
      sampleHarness: typeof value.sampleHarness === 'string' ? value.sampleHarness : undefined,
      hiddenHarness: typeof value.hiddenHarness === 'string' ? value.hiddenHarness : undefined,
      hiddenExpectedOutput: typeof value.hiddenExpectedOutput === 'string' ? value.hiddenExpectedOutput : undefined,
      ...(Array.isArray(value.domChecks) ? { domChecks: value.domChecks as import('../../../prisma/seeds/types').DomCheckRule[] } : {}),
      ...(Array.isArray(value.cssChecks) ? { cssChecks: value.cssChecks as import('../../../prisma/seeds/types').CssCheckRule[] } : {}),
      ...(value.requireArtifact === true ? { requireArtifact: true } : {}),
      ...(['flag', 'patch', 'dual', 'http-probe'].includes(String(value.ctfMode)) ? { ctfMode: value.ctfMode as HiddenValidation['ctfMode'] } : {}),
      ...(typeof value.expectedFlag === 'string' ? { expectedFlag: value.expectedFlag } : {}),
      ...(value.labFiles && typeof value.labFiles === 'object' && !Array.isArray(value.labFiles) ? { labFiles: value.labFiles as Record<string, string> } : {}),
      ...(value.probeRequest && typeof value.probeRequest === 'object' ? { probeRequest: value.probeRequest as NonNullable<SubmitCodeInput['httpProbe']> } : {}),
    };
  }
  if (typeof value.hiddenHarness !== 'string' || typeof value.hiddenExpectedOutput !== 'string') return null;
  return {
    prefixCode: typeof value.prefixCode === 'string' ? value.prefixCode : undefined,
    sampleHarness: typeof value.sampleHarness === 'string' ? value.sampleHarness : undefined,
    hiddenHarness: value.hiddenHarness,
    hiddenExpectedOutput: value.hiddenExpectedOutput,
    ...(value.requireArtifact === true ? { requireArtifact: true } : {}),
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
    const hiddenValidation = readHiddenValidation(record);
    return {
      expectedOutput: typeof record.expectedOutput === 'string' ? record.expectedOutput : undefined,
      mustContain: this.readStringArray(record.mustContain),
      mustNotContain: this.readStringArray(record.mustNotContain),
      hiddenValidation,
      previewHtml: typeof record.previewHtml === 'string' ? record.previewHtml : undefined,
      domChecks: hiddenValidation?.domChecks ?? [],
      cssChecks: hiddenValidation?.cssChecks ?? [],
      requireArtifact: hiddenValidation?.requireArtifact === true,
    };
  }

  private validateArtifacts(raw: unknown): ExecutionArtifact[] {
    if (raw === undefined) return [];
    if (!Array.isArray(raw) || raw.length > 4) throw new Error('Invalid execution artifact list');
    const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    return raw.map((item) => {
      const artifact = this.asRecord(item);
      if (!artifact) throw new Error('Invalid execution artifact');
      const { filename, mimeType, dataBase64 } = artifact;
      if (
        typeof filename !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}\.png$/i.test(filename) ||
        mimeType !== 'image/png' || typeof dataBase64 !== 'string' ||
        !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(dataBase64)
      ) throw new Error('Invalid execution artifact metadata');
      const bytes = Buffer.from(dataBase64, 'base64');
      if (
        bytes.length === 0 || bytes.length > 512 * 1024 ||
        bytes.toString('base64') !== dataBase64 ||
        !bytes.subarray(0, pngSignature.length).equals(pngSignature)
      ) throw new Error('Invalid execution artifact payload');
      return { filename, mimeType: 'image/png', dataBase64 };
    });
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
      rubric: lessonContent ? this.toValidationRubric(lessonContent) : { mustContain: [], mustNotContain: [], hiddenValidation: null, domChecks: [], cssChecks: [], requireArtifact: false },
    };
  }

  private async evaluateRubric(
    input: SubmitCodeInput,
    rubric: ValidationRubric,
    run: (code: string, httpProbe?: NonNullable<SubmitCodeInput['httpProbe']>) => Promise<WorkerRunResult>,
  ): Promise<{ result: WorkerRunResult; memoryDump: string; correct: boolean; feedback: string }> {
    const ctfMode = rubric.hiddenValidation?.ctfMode;
    const needsFlag = ctfMode === 'flag' || ctfMode === 'dual';
    if (input.flagSubmission !== undefined && !needsFlag) {
      return { result: { stdout: '', stderr: 'Este reto no acepta banderas.', status: 'ERROR' }, memoryDump: '', correct: false, feedback: 'Este reto no acepta una bandera.' };
    }
    if (input.httpProbe !== undefined && ctfMode !== 'http-probe') {
      return { result: { stdout: '', stderr: 'Este reto no admite solicitudes HTTP de laboratorio.', status: 'ERROR' }, memoryDump: '', correct: false, feedback: 'Este reto no utiliza el inspector HTTP.' };
    }
    const flagCorrect = needsFlag && matchesFlagSubmission(input.flagSubmission, rubric.hiddenValidation?.expectedFlag);
    if (needsFlag && !flagCorrect) {
      return {
        result: { stdout: '', stderr: '', status: 'SUCCESS' },
        memoryDump: '',
        correct: false,
        feedback: 'La bandera no coincide con el formato o el valor esperado.',
      };
    }
    if (ctfMode === 'flag') {
      return {
        result: { stdout: 'Bandera validada.', stderr: '', status: 'SUCCESS' },
        memoryDump: '',
        correct: true,
        feedback: 'Bandera validada correctamente.',
      };
    }
    if (ctfMode === 'http-probe' && !input.httpProbe && !rubric.hiddenValidation?.probeRequest) {
      return { result: { stdout: '', stderr: 'Envía una solicitud HTTP relativa para probar el laboratorio.', status: 'ERROR' }, memoryDump: '', correct: false, feedback: 'Configura una solicitud HTTP permitida para el laboratorio.' };
    }
    if (input.language === 'html' || input.language === 'css') {
      const validation = rubric.hiddenValidation;
      const evaluated = await evaluateBrowserCode({
        language: input.language,
        code: input.code,
        previewHtml: rubric.previewHtml,
        domChecks: rubric.domChecks,
        cssChecks: rubric.cssChecks,
        mustContain: rubric.mustContain,
        mustNotContain: rubric.mustNotContain,
      });
      const configured = rubric.domChecks.length > 0 || rubric.cssChecks.length > 0 || rubric.mustContain.length > 0 || rubric.mustNotContain.length > 0;
      return {
        result: { stdout: evaluated.output, stderr: evaluated.error ?? '', status: evaluated.status },
        memoryDump: '',
        correct: evaluated.status === 'SUCCESS' ? evaluated.correct && configured : false,
        feedback: evaluated.status === 'SUCCESS' && !configured ? 'Esta práctica todavía no tiene comprobaciones configuradas.' : evaluated.feedback,
      };
    }
    const sampleCode = rubric.hiddenValidation
      ? assembleHarness(rubric.hiddenValidation.prefixCode, input.code, rubric.hiddenValidation.sampleHarness)
      : input.code;
    const result = await run(sampleCode, ctfMode === 'http-probe' ? (input.httpProbe ?? rubric.hiddenValidation?.probeRequest) : undefined);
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

    if (rubric.requireArtifact && (!result.artifacts || result.artifacts.length === 0)) {
      return {
        result,
        memoryDump,
        correct: false,
        feedback: 'El código produjo la salida esperada, pero no generó la imagen requerida.',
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
        ctfMode === 'http-probe' ? rubric.hiddenValidation.probeRequest : undefined,
      );
      const hiddenOk =
        hiddenResult.status === 'SUCCESS' &&
        outputsMatch(input.language, hiddenResult.stdout ?? '', rubric.hiddenValidation.hiddenExpectedOutput ?? '');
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
      feedback: flagCorrect ? 'Bandera y parche validados correctamente.' : 'La ejecución y las pruebas fueron correctas.',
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

    const examRubric = this.toValidationRubric(task);
    const evaluation = await this.evaluateRubric(input, examRubric, run);
    const flagValidated = ['flag', 'dual'].includes(examRubric.hiddenValidation?.ctfMode ?? '')
      ? matchesFlagSubmission(input.flagSubmission, examRubric.hiddenValidation?.expectedFlag)
      : undefined;
    const flagMetadata = flagValidated === undefined ? {} : { flagValidated };
    if (!evaluation.correct) {
      return {
        stdout: evaluation.result.stdout,
        stderr: evaluation.result.stderr,
        status: evaluation.result.status,
        executionTimeMs: getTotalTimeMs(),
        memoryDump: evaluation.memoryDump,
        correct: false,
        feedback: evaluation.feedback,
        artifacts: evaluation.result.artifacts,
        ...flagMetadata,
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
      artifacts: evaluation.result.artifacts,
      ...flagMetadata,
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
    const flagValidated = ['flag', 'dual'].includes(resolved.rubric.hiddenValidation?.ctfMode ?? '')
      ? matchesFlagSubmission(input.flagSubmission, resolved.rubric.hiddenValidation?.expectedFlag)
      : undefined;
    const flagMetadata = flagValidated === undefined ? {} : { flagValidated };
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
        artifacts: evaluation.result.artifacts,
        ...flagMetadata,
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
        artifacts: evaluation.result.artifacts,
        ...flagMetadata,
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
      artifacts: evaluation.result.artifacts,
      ...flagMetadata,
    };
  }

  private resolveSandboxScopeKey(userId?: string, sandboxSessionId?: string): string | null {
    if (userId) return `user:${userId}`;
    if (typeof sandboxSessionId === 'string' && SANDBOX_SESSION_PATTERN.test(sandboxSessionId)) {
      return `guest:${sandboxSessionId}`;
    }
    return null;
  }

  async resetSandboxSql(params: { userId?: string; sandboxSessionId?: string }): Promise<ExecutionResult> {
    const scopeKey = this.resolveSandboxScopeKey(params.userId, params.sandboxSessionId);
    if (!scopeKey) {
      return {
        stdout: '',
        stderr: 'No se pudo identificar tu sesión aislada de SQL.',
        status: 'ERROR',
        executionTimeMs: 0,
        correct: null,
        feedback: 'No se pudo reiniciar la base de datos del sandbox.',
      };
    }

    const sandboxSchema = deriveSandboxSchema(scopeKey);
    const startedAt = Date.now();

    try {
      const result = await firstValueFrom(
        this.client
          .send<WorkerRunResult>('execute_code', {
            language: 'sql',
            code: '',
            sqlScope: 'sandbox',
            sandboxSchema,
            sandboxAction: 'reset',
          })
          .pipe(timeout(15000)),
      );
      const executionTimeMs = Math.max(result.executionTimeMs ?? 0, Date.now() - startedAt);
      return {
        stdout: result.stdout,
        stderr: result.stderr,
        status: result.status,
        executionTimeMs,
        correct: null,
        feedback:
          result.status === 'SUCCESS'
            ? 'Base de datos del sandbox reiniciada correctamente.'
            : 'No se pudo reiniciar la base de datos del sandbox.',
      };
    } catch (error) {
      this.logger.error(`Error reiniciando sandbox SQL: ${error.message}`);
      const timedOut = error.name === 'TimeoutError';
      return {
        stdout: '',
        stderr: timedOut
          ? 'Error: El reinicio del sandbox ha excedido el tiempo límite.'
          : 'Error interno al reiniciar la base de datos del sandbox.',
        status: timedOut ? 'TIMEOUT' : 'ERROR',
        executionTimeMs: Date.now() - startedAt,
        correct: null,
        feedback: 'No se pudo reiniciar la base de datos del sandbox.',
      };
    }
  }

  async executeCode(input: SubmitCodeInput): Promise<ExecutionResult> {
    const allowedLanguages = new Set(['c', 'cpp', 'go', 'html', 'css', 'java', 'javascript', 'express-node', 'ciberseguridad-ctf', 'python', 'python-cientifico', 'rust', 'sql', 'typescript']);
    const hasFiles = Array.isArray(input?.files) && input.files.length > 0;
    const validSingleCode =
      typeof input?.code === 'string' && input.code.length <= SANDBOX_MAX_FILE_CHARS && !input.code.includes('\0');

    if (!input || !allowedLanguages.has(input.language) || (!hasFiles && !validSingleCode)) {
      return {
        stdout: '',
        stderr: 'La solicitud supera los límites o usa un lenguaje no disponible.',
        status: 'ERROR',
        executionTimeMs: 0,
        correct: false,
      };
    }

    if (input.httpProbe !== undefined) {
      const probe = sanitizeHttpProbe(input.httpProbe);
      if (!probe.ok) return this.errorResult(probe.error);
      if (!input.lessonId && !input.examId && !input.taskId) return this.errorResult('Las solicitudes HTTP solo están disponibles en retos CTF calificados.');
      input = { ...input, httpProbe: probe.probe };
    }
    if (input.flagSubmission !== undefined && (!input.lessonId && !input.examId && !input.taskId)) {
      return this.errorResult('Las banderas solo se validan dentro de un reto calificado.');
    }

    const isGraded = Boolean(input.examId || input.taskId || (input.lessonId && input.lessonId !== 'sandbox'));
    if (isGraded && (hasFiles || input.sqlScope === 'sandbox')) {
      return this.errorResult(
        'El modo multi-archivo o SQL editable solo está disponible en el Sandbox libre.',
        'El modo multi-archivo o SQL editable solo está disponible en el Sandbox libre.',
      );
    }

    this.logger.log(`Enviando código a ejecutar en ${input.language}...`);

    const startedAt = Date.now();
    let totalExecutionTimeMs = 0;

    try {
      if (
        (input.language === 'html' || input.language === 'css') &&
        !input.examId &&
        !input.taskId &&
        (!input.lessonId || input.lessonId === 'sandbox')
      ) {
        let browserCode = input.code;
        let previewHtml = input.previewHtml;
        if (hasFiles) {
          const check = sanitizeSandboxFiles(input.files!, input.entryFile, input.language);
          if (!check.ok) return { stdout: '', stderr: check.error, status: 'ERROR', executionTimeMs: 0, correct: null };
          browserCode = check.entryContent;
          if (!previewHtml && input.language === 'css') {
            previewHtml = check.files.find((file) => file.path.toLowerCase().endsWith('.html'))?.content;
          }
        }
        const evaluated = await evaluateBrowserCode({ language: input.language, code: browserCode, previewHtml });
        return { stdout: evaluated.output, stderr: evaluated.error ?? '', status: evaluated.status, executionTimeMs: Date.now() - startedAt, correct: null, feedback: evaluated.feedback };
      }
      // Timeout extendido: Rust y C++ necesitan tiempo de compilación
      // python/js: ~5s, typescript: ~15s, java: ~20s, c++: ~30s, rust: ~90s
      const TIMEOUT_MS = getExecutionTimeoutMs(input.language);
      const run = async (code: string, httpProbe?: NonNullable<SubmitCodeInput['httpProbe']>): Promise<WorkerRunResult> => {
        const runStartedAt = Date.now();
        const result = await firstValueFrom(
          this.client.send<WorkerRunResult>('execute_code', { ...input, code, ...(httpProbe ? { httpProbe } : {}) }).pipe(timeout(TIMEOUT_MS)),
        );
        totalExecutionTimeMs += Math.max(result.executionTimeMs ?? 0, Date.now() - runStartedAt);
        result.artifacts = this.validateArtifacts(result.artifacts);
        return result;
      };
      const getTotalTimeMs = () => totalExecutionTimeMs;

      if (input.examId || input.taskId) {
        return await this.executeExamPractical(input, run, getTotalTimeMs);
      }

      if (input.lessonId && input.lessonId !== 'sandbox') {
        return await this.executeLessonExercise(input, run, getTotalTimeMs);
      }

      const workerPayload: SandboxWorkerPayload = {
        language: input.language,
        code: input.code,
      };

      if (hasFiles) {
        const check = sanitizeSandboxFiles(input.files!, input.entryFile, input.language);
        if (!check.ok) {
          return {
            stdout: '',
            stderr: check.error,
            status: 'ERROR',
            executionTimeMs: 0,
            correct: null,
          };
        }
        workerPayload.files = check.files;
        workerPayload.entryFile = check.entryFile;
        workerPayload.code = check.entryContent;
      }

      if (input.language === 'sql' && input.sqlScope === 'sandbox') {
        const scopeKey = this.resolveSandboxScopeKey(input.userId, input.sandboxSessionId);
        if (!scopeKey) {
          return {
            stdout: '',
            stderr: 'No se pudo identificar tu sesión aislada de SQL.',
            status: 'ERROR',
            executionTimeMs: 0,
            correct: null,
          };
        }
        workerPayload.sqlScope = 'sandbox';
        workerPayload.sandboxSchema = deriveSandboxSchema(scopeKey);
        workerPayload.sandboxAction = 'query';
      }

      const runStartedAt = Date.now();
      const result = await firstValueFrom(
        this.client.send<WorkerRunResult>('execute_code', workerPayload).pipe(timeout(TIMEOUT_MS)),
      );
      totalExecutionTimeMs += Math.max(result.executionTimeMs ?? 0, Date.now() - runStartedAt);
      const artifacts = this.validateArtifacts(result.artifacts);

      return {
        stdout: result.stdout,
        stderr: result.stderr,
        status: result.status,
        executionTimeMs: totalExecutionTimeMs,
        memoryDump: this.extractMemoryDump(result),
        correct: null,
        feedback: undefined,
        artifacts: artifacts.length > 0 ? artifacts : undefined,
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
