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

describe('ExecutionService', () => {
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
