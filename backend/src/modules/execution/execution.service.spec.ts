import { Test, TestingModule } from '@nestjs/testing';
import { of } from 'rxjs';
import { PrismaService } from '../../database/prisma/prisma.service';
import { GamificationService } from '../gamification/gamification.service';
import { LearningService } from '../learning/learning.service';
import {
  ExecutionService,
  SANDBOX_MAX_FILE_CHARS,
  SANDBOX_MAX_FILES,
  SANDBOX_MAX_TOTAL_BYTES,
  deriveSandboxSchema,
  sanitizeSandboxFiles,
} from './execution.service';
import { evaluateBrowserCode } from './browser-evaluator';

describe('ExecutionService', () => {
  describe('browser evaluator', () => {
    it('validates HTML structure and blocks executable markup', async () => {
      const valid = await evaluateBrowserCode({
        language: 'html',
        code: '<main><h1>Hola</h1><a href="/curso">Curso</a></main>',
        domChecks: [{ selector: 'main > h1', textIncludes: 'Hola' }, { selector: 'a', attr: { href: '/curso' } }],
      });
      expect(valid.status).toBe('SUCCESS');
      expect(valid.correct).toBe(true);
      const positional = await evaluateBrowserCode({
        language: 'html',
        code: '<details><summary>Resumen</summary><p>Texto</p></details><ul><li>A</li><li class="current">B</li></ul><a rel="noopener noreferrer" aria-label="Más, ayuda">Enlace</a>',
        domChecks: [{ selector: 'details > summary:first-child', textIncludes: 'Resumen' }, { selector: 'li:nth-child(2).current', textIncludes: 'B' }, { selector: 'a[rel="noopener noreferrer"][aria-label="Más, ayuda"]' }],
      });
      expect(positional.correct).toBe(true);
      const incomplete = await evaluateBrowserCode({ language: 'html', code: '<main></main>', domChecks: [{ selector: 'h1' }] });
      expect(incomplete.status).toBe('SUCCESS');
      expect(incomplete.correct).toBe(false);
      expect((await evaluateBrowserCode({ language: 'html', code: '<script>alert(1)</script>' })).status).toBe('ERROR');
      expect((await evaluateBrowserCode({ language: 'html', code: '<img onclick="x()">' })).status).toBe('ERROR');
      expect((await evaluateBrowserCode({ language: 'html', code: '<script type="application/ld+json">{"@type":"Thing"}</script>' })).status).toBe('SUCCESS');
      const commentCannotSatisfyRubric = await evaluateBrowserCode({
        language: 'html',
        code: '<!-- <h1>Required heading</h1> --><main></main>',
        mustContain: ['<h1>Required heading</h1>'],
        domChecks: [{ selector: 'h1', textIncludes: 'Required heading' }],
      });
      expect(commentCannotSatisfyRubric.correct).toBe(false);
    });

    it('validates CSS rule declarations and reports parse errors', async () => {
      const valid = await evaluateBrowserCode({
        language: 'css',
        code: ':root { --brand: teal; } .card { display: grid; } @media (max-width: 600px) { .card { display: block; } }',
        cssChecks: [
          { selector: ':root', property: '--brand', valueIncludes: 'teal' },
          { selector: '.card', property: 'display', valueIncludes: 'block', media: 'max-width' },
        ],
      });
      expect(valid.status).toBe('SUCCESS');
      expect(valid.correct).toBe(true);
      const normalizedSelector = await evaluateBrowserCode({
        language: 'css',
        code: 'h3+p { color: red; } @media (prefers-color-scheme: dark) { .card { display: grid; } }',
        cssChecks: [{ selector: 'h3 + p', property: 'color', valueIncludes: 'red' }, { selector: '.card', property: 'display', valueIncludes: 'grid', media: 'prefers-color-scheme: dark' }],
      });
      expect(normalizedSelector.correct).toBe(true);
      const normalizedColor = await evaluateBrowserCode({
        language: 'css',
        code: 'p { color: rgb(51, 65, 85); }',
        cssChecks: [{ selector: 'p', property: 'color', valueIncludes: 'rgb(51, 65, 85)' }],
      });
      expect(normalizedColor.correct).toBe(true);
      expect((await evaluateBrowserCode({ language: 'css', code: '.card { color: red' })).status).toBe('ERROR');
    });
  });

  let service: ExecutionService;
  let client: { send: jest.Mock };
  let prisma: {
    lesson: { findUnique: jest.Mock };
    unitExam: { findUnique: jest.Mock };
  };
  let learningService: {
    isLessonUnlocked: jest.Mock;
    recordExercisePass: jest.Mock;
    isExamUnlocked: jest.Mock;
    recordExamPracticalPass: jest.Mock;
  };
  let gamificationService: {
    addXpForLesson: jest.Mock;
  };

  beforeEach(async () => {
    client = {
      send: jest.fn(),
    };
    prisma = {
      lesson: { findUnique: jest.fn() },
      unitExam: { findUnique: jest.fn() },
    };
    learningService = {
      isLessonUnlocked: jest.fn().mockResolvedValue(true),
      recordExercisePass: jest.fn().mockResolvedValue({
        passedExercises: ['ex-1'],
        totalExercises: 1,
        lessonCompleted: true,
      }),
      isExamUnlocked: jest.fn().mockResolvedValue(true),
      recordExamPracticalPass: jest.fn().mockResolvedValue({
        passedPracticals: ['task-1'],
        totalPracticals: 1,
        examPassed: true,
      }),
    };
    gamificationService = {
      addXpForLesson: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExecutionService,
        { provide: 'EXECUTION_QUEUE', useValue: client },
        { provide: GamificationService, useValue: gamificationService },
        { provide: PrismaService, useValue: prisma },
        { provide: LearningService, useValue: learningService },
      ],
    }).compile();

    service = module.get<ExecutionService>(ExecutionService);
  });

  it('keeps status=SUCCESS and correct=false separate when lesson output mismatches', async () => {
    prisma.lesson.findUnique.mockResolvedValue({
      id: 'lesson-1',
      isArchived: false,
      language: { slug: 'python' },
      content: {
        exercises: [{ id: 'ex-1', expectedOutput: '42', mustContain: [], mustNotContain: [] }],
      },
    });
    client.send.mockReturnValue(
      of({ stdout: '41\n', stderr: '', status: 'SUCCESS', executionTimeMs: 12 }),
    );

    const result = await service.executeCode({
      code: 'print(41)',
      language: 'python',
      lessonId: 'lesson-1',
      exerciseId: 'ex-1',
      userId: 'user-1',
    });

    expect(result.status).toBe('SUCCESS');
    expect(result.correct).toBe(false);
    expect(learningService.recordExercisePass).not.toHaveBeenCalled();
  });

  it('does not treat SQL quoted empty string "" as unquoted SQL NULL in outputsMatch', async () => {
    prisma.lesson.findUnique.mockResolvedValue({
      id: 'sql-lesson-1',
      isArchived: false,
      language: { slug: 'sql' },
      content: {
        exercises: [{ id: 'ex-1', expectedOutput: 'id,note\n1,\n', mustContain: [], mustNotContain: [] }],
      },
    });

    client.send.mockReturnValueOnce(
      of({ stdout: 'id,note\n1,""\n', stderr: '', status: 'SUCCESS', executionTimeMs: 8 }),
    );

    const mismatch = await service.executeCode({
      code: "SELECT 1 AS id, '' AS note;",
      language: 'sql',
      lessonId: 'sql-lesson-1',
      exerciseId: 'ex-1',
      userId: 'user-1',
    });

    expect(mismatch.status).toBe('SUCCESS');
    expect(mismatch.correct).toBe(false);

    client.send.mockReturnValueOnce(
      of({ stdout: 'id,note\n1,\n', stderr: '', status: 'SUCCESS', executionTimeMs: 8 }),
    );

    const match = await service.executeCode({
      code: 'SELECT 1 AS id, NULL AS note;',
      language: 'sql',
      lessonId: 'sql-lesson-1',
      exerciseId: 'ex-1',
      userId: 'user-1',
    });

    expect(match.status).toBe('SUCCESS');
    expect(match.correct).toBe(true);
  });

  it('rejects locked lesson before invoking RabbitMQ worker', async () => {
    prisma.lesson.findUnique.mockResolvedValue({
      id: 'lesson-2',
      isArchived: false,
      language: { slug: 'python' },
      content: { expectedOutput: 'hi' },
    });
    learningService.isLessonUnlocked.mockResolvedValue(false);

    const result = await service.executeCode({
      code: 'print("hi")',
      language: 'python',
      lessonId: 'lesson-2',
      userId: 'user-1',
    });

    expect(result.status).toBe('ERROR');
    expect(result.correct).toBe(false);
    expect(client.send).not.toHaveBeenCalled();
  });

  it('evaluates free HTML and CSS sandbox requests without sending them to the worker', async () => {
    const htmlResult = await service.executeCode({
      code: '<main><h1>Sandbox HTML</h1></main>',
      language: 'html',
      lessonId: 'sandbox',
    });
    const cssResult = await service.executeCode({
      code: '.card { color: teal; }',
      language: 'css',
      lessonId: 'sandbox',
      previewHtml: '<main class="card">Sandbox CSS</main>',
    });

    expect(htmlResult.status).toBe('SUCCESS');
    expect(htmlResult.correct).toBeNull();
    expect(cssResult.status).toBe('SUCCESS');
    expect(cssResult.correct).toBeNull();
    expect(client.send).not.toHaveBeenCalled();
    expect(prisma.lesson.findUnique).not.toHaveBeenCalled();
    expect(learningService.recordExercisePass).not.toHaveBeenCalled();
    expect(gamificationService.addXpForLesson).not.toHaveBeenCalled();
  });

  it('returns bounded PNG artifacts from the free scientific sandbox', async () => {
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).toString('base64');
    client.send.mockReturnValueOnce(of({
      stdout: 'media=0.5\n', stderr: '', status: 'SUCCESS', executionTimeMs: 18,
      artifacts: [{ filename: 'plot.png', mimeType: 'image/png', dataBase64: png }],
    }));

    const result = await service.executeCode({
      code: 'print("media=0.5")', language: 'python-cientifico', lessonId: 'sandbox',
    });

    expect(result.status).toBe('SUCCESS');
    expect(result.correct).toBeNull();
    expect(result.artifacts).toEqual([{ filename: 'plot.png', mimeType: 'image/png', dataBase64: png }]);
    expect(client.send).toHaveBeenCalledWith('execute_code', expect.objectContaining({ language: 'python-cientifico' }));

    client.send.mockReturnValueOnce(of({
      stdout: '', stderr: '', status: 'SUCCESS', executionTimeMs: 4,
      artifacts: [{ filename: 'active.svg', mimeType: 'image/svg+xml', dataBase64: 'PHN2Zz4=' }],
    }));
    const rejected = await service.executeCode({ code: 'print("x")', language: 'python-cientifico', lessonId: 'sandbox' });
    expect(rejected.status).toBe('ERROR');
    expect(rejected.artifacts).toBeUndefined();
  });

  it('does not pass a graded plotting exercise when its required artifact is missing', async () => {
    prisma.lesson.findUnique.mockResolvedValue({
      id: 'pysci-lesson-1', isArchived: false, language: { slug: 'python-cientifico' },
      content: {
        exercises: [{ id: 'pysci-plot', expectedOutput: 'plot-created', mustContain: [], mustNotContain: [], hiddenValidation: { requireArtifact: true } }],
      },
    });
    client.send.mockReturnValueOnce(of({ stdout: 'plot-created\n', stderr: '', status: 'SUCCESS', executionTimeMs: 14 }));

    const result = await service.executeCode({
      code: 'save_plot()', language: 'python-cientifico', lessonId: 'pysci-lesson-1', exerciseId: 'pysci-plot', userId: 'user-1',
    });

    expect(result.status).toBe('SUCCESS');
    expect(result.correct).toBe(false);
    expect(result.feedback).toContain('no generó la imagen');
    expect(learningService.recordExercisePass).not.toHaveBeenCalled();
  });

  it('executes free sandbox multi-file and SQL editable payloads without touching Prisma/Learning/Gamification or leaking sandboxSessionId', async () => {
    client.send.mockReturnValueOnce(
      of({ stdout: 'hello from pkg\n', stderr: '', status: 'SUCCESS', executionTimeMs: 15 }),
    );

    const multiResult = await service.executeCode({
      code: '',
      language: 'python',
      lessonId: 'sandbox',
      entryFile: 'main.py',
      files: [
        { path: 'main.py', content: 'from pkg.helper import greet\nprint(greet())' },
        { path: 'pkg/helper.py', content: 'def greet():\n    return "hello from pkg"' },
      ],
    });

    expect(multiResult.status).toBe('SUCCESS');
    expect(multiResult.correct).toBeNull();
    expect(client.send).toHaveBeenLastCalledWith('execute_code', {
      language: 'python',
      code: 'from pkg.helper import greet\nprint(greet())',
      entryFile: 'main.py',
      files: [
        { path: 'main.py', content: 'from pkg.helper import greet\nprint(greet())' },
        { path: 'pkg/helper.py', content: 'def greet():\n    return "hello from pkg"' },
      ],
    });

    const guestSessionId = '0123456789abcdef0123456789abcdef';
    client.send.mockReturnValueOnce(
      of({ stdout: 'ok\n', stderr: '', status: 'SUCCESS', executionTimeMs: 9 }),
    );

    const sqlResult = await service.executeCode({
      code: 'CREATE TABLE notes(id INT);',
      language: 'sql',
      lessonId: 'sandbox',
      sqlScope: 'sandbox',
      sandboxSessionId: guestSessionId,
    });

    expect(sqlResult.status).toBe('SUCCESS');
    expect(sqlResult.correct).toBeNull();

    const [, sqlPayload] = client.send.mock.calls[1];
    expect(sqlPayload.sqlScope).toBe('sandbox');
    expect(sqlPayload.sandboxAction).toBe('query');
    expect(sqlPayload.sandboxSchema).toMatch(/^sbx_[a-f0-9]{16}$/);
    expect(sqlPayload).not.toHaveProperty('sandboxSessionId');

    expect(prisma.lesson.findUnique).not.toHaveBeenCalled();
    expect(prisma.unitExam.findUnique).not.toHaveBeenCalled();
    expect(learningService.isLessonUnlocked).not.toHaveBeenCalled();
    expect(learningService.recordExercisePass).not.toHaveBeenCalled();
    expect(gamificationService.addXpForLesson).not.toHaveBeenCalled();
  });

  it('rejects multi-file or sqlScope=sandbox on graded lessons before calling worker', async () => {
    const result = await service.executeCode({
      code: 'SELECT 1;',
      language: 'sql',
      lessonId: 'lesson-1',
      sqlScope: 'sandbox',
      userId: 'user-1',
    });

    expect(result.status).toBe('ERROR');
    expect(result.correct).toBe(false);
    expect(result.feedback).toBe('El modo multi-archivo o SQL editable solo está disponible en el Sandbox libre.');
    expect(client.send).not.toHaveBeenCalled();
  });

  it('grades HTML lessons synchronously and records progress only after DOM checks pass', async () => {
    prisma.lesson.findUnique.mockResolvedValue({
      id: 'html-lesson', isArchived: false, language: { slug: 'html' },
      content: { exercises: [{ id: 'dom-1', previewHtml: '<main></main>', hiddenValidation: { domChecks: [{ selector: 'main > h1', textIncludes: 'Hola' }] } }] },
    });
    const result = await service.executeCode({ code: '<main><h1>Hola</h1></main>', language: 'html', lessonId: 'html-lesson', exerciseId: 'dom-1', userId: 'user-1' });
    expect(result.status).toBe('SUCCESS');
    expect(result.correct).toBe(true);
    expect(client.send).not.toHaveBeenCalled();
    expect(learningService.recordExercisePass).toHaveBeenCalled();
  });

  describe('sanitizeSandboxFiles', () => {
    it('accepts valid multi-file projects', () => {
      const check = sanitizeSandboxFiles(
        [
          { path: 'main.py', content: 'print(1)' },
          { path: 'lib/math_utils.py', content: 'def add(a, b): return a + b' },
          { path: 'data/sample.csv', content: 'a,b\n1,2\n' },
        ],
        'main.py',
        'python',
      );

      expect(check.ok).toBe(true);
      if (check.ok) {
        expect(check.entryFile).toBe('main.py');
        expect(check.entryContent).toBe('print(1)');
        expect(check.files).toHaveLength(3);
      }
    });

    it('rejects path traversal, absolute paths, backslashes, dotfiles, and NUL bytes', () => {
      const badPaths = ['../etc/passwd', '/etc/passwd', 'a\\b.py', '.env', 'dir/.env', 'a//b.py', 'bad\0.py'];
      for (const path of badPaths) {
        const res = sanitizeSandboxFiles([{ path, content: 'x' }], path, 'python');
        expect(res.ok).toBe(false);
      }

      const nulContent = sanitizeSandboxFiles(
        [{ path: 'main.py', content: 'print("a\0b")' }],
        'main.py',
        'python',
      );
      expect(nulContent.ok).toBe(false);
    });

    it('rejects >15 files, >20k chars, >100KB total, disallowed extensions, and missing/mismatched entryFile', () => {
      const tooMany = Array.from({ length: SANDBOX_MAX_FILES + 1 }, (_, i) => ({
        path: `f${i}.py`,
        content: 'pass',
      }));
      expect(sanitizeSandboxFiles(tooMany, 'f0.py', 'python').ok).toBe(false);

      const tooLongFile = sanitizeSandboxFiles(
        [{ path: 'main.py', content: 'a'.repeat(SANDBOX_MAX_FILE_CHARS + 1) }],
        'main.py',
        'python',
      );
      expect(tooLongFile.ok).toBe(false);

      const overTotalBytes = Array.from({ length: 6 }, (_, i) => ({
        path: `f${i}.py`,
        content: 'x'.repeat(18_000), // 6 * 18,000 = 108,000 > 102,400
      }));
      expect(overTotalBytes.reduce((acc, f) => acc + f.content.length, 0)).toBeGreaterThan(
        SANDBOX_MAX_TOTAL_BYTES,
      );
      expect(sanitizeSandboxFiles(overTotalBytes, 'f0.py', 'python').ok).toBe(false);

      expect(
        sanitizeSandboxFiles([{ path: 'run.sh', content: 'echo hi' }], 'run.sh', 'python').ok,
      ).toBe(false);

      expect(
        sanitizeSandboxFiles([{ path: 'main.py', content: 'pass' }], undefined, 'python').ok,
      ).toBe(false);

      expect(
        sanitizeSandboxFiles([{ path: 'main.py', content: 'pass' }], 'other.py', 'python').ok,
      ).toBe(false);

      expect(
        sanitizeSandboxFiles([{ path: 'notes.txt', content: 'hi' }], 'notes.txt', 'python').ok,
      ).toBe(false);
    });
  });

  describe('resetSandboxSql', () => {
    it('dispatches sandboxAction=reset with deterministic HMAC sandboxSchema', async () => {
      client.send.mockReturnValue(
        of({ stdout: '', stderr: '', status: 'SUCCESS', executionTimeMs: 25 }),
      );

      const result = await service.resetSandboxSql({ userId: 'user-1' });
      const expectedSchema = deriveSandboxSchema('user:user-1');

      expect(expectedSchema).toMatch(/^sbx_[a-f0-9]{16}$/);
      expect(client.send).toHaveBeenCalledWith('execute_code', {
        language: 'sql',
        code: '',
        sqlScope: 'sandbox',
        sandboxSchema: expectedSchema,
        sandboxAction: 'reset',
      });
      expect(result.status).toBe('SUCCESS');
      expect(result.correct).toBeNull();
    });

    it('rejects invalid or missing sandbox session without calling worker', async () => {
      const result = await service.resetSandboxSql({ sandboxSessionId: 'invalid-session' });

      expect(result.status).toBe('ERROR');
      expect(result.correct).toBeNull();
      expect(client.send).not.toHaveBeenCalled();
    });
  });
});
