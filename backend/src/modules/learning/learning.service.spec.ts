import { ForbiddenException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma/prisma.service';
import { GamificationService } from '../gamification/gamification.service';
import { LearningService } from './learning.service';

describe('LearningService', () => {
  let service: LearningService;
  let prisma: {
    $transaction: jest.Mock;
    lesson: { findUnique: jest.Mock };
    concept: { findMany: jest.Mock };
    gamificationProfile: { findUnique: jest.Mock };
    userLessonProgress: { findMany: jest.Mock; findUnique: jest.Mock; upsert: jest.Mock };
    unitExam: { findUnique: jest.Mock };
    userUnitExamProgress: { findMany: jest.Mock; findUnique: jest.Mock; upsert: jest.Mock; updateMany: jest.Mock };
  };
  let gamification: {
    addXpForLesson: jest.Mock;
    addXpForExam: jest.Mock;
  };

  const orderedUnits = [
    {
      id: 'concept-1',
      lessons: [{ id: 'u1-l1' }, { id: 'u1-l2' }],
      exam: { id: 'exam-1' },
    },
    {
      id: 'concept-2',
      lessons: [{ id: 'u2-l1' }, { id: 'u2-l2' }],
      exam: { id: 'exam-2' },
    },
  ];

  beforeEach(async () => {
    prisma = {
      $transaction: jest.fn((callback) => callback(prisma)),
      lesson: { findUnique: jest.fn() },
      concept: { findMany: jest.fn().mockResolvedValue(orderedUnits) },
      gamificationProfile: { findUnique: jest.fn().mockResolvedValue({ completedLessons: [] }) },
      userLessonProgress: {
        findMany: jest.fn().mockResolvedValue([]),
        findUnique: jest.fn().mockResolvedValue(null),
        upsert: jest.fn().mockResolvedValue({}),
      },
      unitExam: { findUnique: jest.fn() },
      userUnitExamProgress: {
        findMany: jest.fn().mockResolvedValue([]),
        findUnique: jest.fn().mockResolvedValue(null),
        upsert: jest.fn().mockResolvedValue({}),
        updateMany: jest.fn().mockResolvedValue({ count: 0 }),
      },
    };

    gamification = {
      addXpForLesson: jest.fn().mockResolvedValue(true),
      addXpForExam: jest.fn().mockResolvedValue(100),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LearningService,
        { provide: PrismaService, useValue: prisma },
        { provide: GamificationService, useValue: gamification },
      ],
    }).compile();

    service = module.get<LearningService>(LearningService);
  });

  it('exposes only safely named synthetic lab files within aggregate limits', () => {
    const sanitize = (service as unknown as { sanitizeLabFiles: (value: unknown) => unknown }).sanitizeLabFiles.bind(service);
    expect(sanitize({ labFiles: { '../secret.txt': 'blocked' } })).toBeUndefined();
    expect(sanitize({ labFiles: Object.fromEntries(Array.from({ length: 16 }, (_, i) => [`f${i}.txt`, 'x'])) })).toBeUndefined();
    expect(sanitize({ labFiles: { 'a.txt': 'x'.repeat(20_001) } })).toBeUndefined();
    expect(sanitize({ labFiles: { 'a.txt': 'é'.repeat(20_000), 'b.txt': 'é'.repeat(20_000), 'c.txt': 'é'.repeat(20_000) } })).toBeUndefined();
  });

  describe('isLessonUnlocked', () => {
    it('always unlocks Unit 1 Lesson 1 even for guests', async () => {
      prisma.lesson.findUnique.mockResolvedValue({ id: 'u1-l1', languageId: 'lang-py', isArchived: false });

      await expect(service.isLessonUnlocked(undefined, 'u1-l1')).resolves.toBe(true);
    });

    it('blocks guests on Lesson 2', async () => {
      prisma.lesson.findUnique.mockResolvedValue({ id: 'u1-l2', languageId: 'lang-py', isArchived: false });

      await expect(service.isLessonUnlocked(undefined, 'u1-l2')).resolves.toBe(false);
    });

    it('blocks authenticated user on Lesson 2 until Lesson 1 is completed', async () => {
      prisma.lesson.findUnique.mockResolvedValue({ id: 'u1-l2', languageId: 'lang-py', isArchived: false });

      await expect(service.isLessonUnlocked('user-1', 'u1-l2')).resolves.toBe(false);

      prisma.userLessonProgress.findMany.mockResolvedValue([
        { lessonId: 'u1-l1', status: 'COMPLETED', completedExercises: ['ex-1'] },
      ]);
      await expect(service.isLessonUnlocked('user-1', 'u1-l2')).resolves.toBe(true);
    });

    it('blocks Unit 2 Lesson 1 until Unit 1 exam is passed', async () => {
      prisma.lesson.findUnique.mockResolvedValue({ id: 'u2-l1', languageId: 'lang-py', isArchived: false });
      prisma.userLessonProgress.findMany.mockResolvedValue([
        { lessonId: 'u1-l1', status: 'COMPLETED', completedExercises: ['ex-1'] },
        { lessonId: 'u1-l2', status: 'COMPLETED', completedExercises: ['ex-1'] },
      ]);

      await expect(service.isLessonUnlocked('user-1', 'u2-l1')).resolves.toBe(false);

      prisma.userUnitExamProgress.findMany.mockResolvedValue([
        {
          examId: 'exam-1',
          passed: true,
          theoryScore: 100,
          theoryPassed: true,
          passedPracticals: ['task-1'],
          attemptsCount: 1,
        },
      ]);
      await expect(service.isLessonUnlocked('user-1', 'u2-l1')).resolves.toBe(true);
    });

    it('keeps prior lessons unlocked when historical completedLessons includes a later lesson', async () => {
      prisma.lesson.findUnique.mockResolvedValue({ id: 'u1-l2', languageId: 'lang-py', isArchived: false });
      prisma.gamificationProfile.findUnique.mockResolvedValue({ completedLessons: ['u2-l1'] });

      await expect(service.isLessonUnlocked('user-1', 'u1-l2')).resolves.toBe(true);
    });
  });

  describe('recordExercisePass', () => {
    it('retries a concurrent progress write and preserves an exercise saved by the other request', async () => {
      prisma.lesson.findUnique.mockResolvedValue({
        id: 'u1-l2', xpReward: 25, content: { exercises: [{ id: 'one' }, { id: 'two' }] },
      });
      prisma.$transaction.mockRejectedValueOnce(new Prisma.PrismaClientKnownRequestError('retry', {
        code: 'P2034', clientVersion: 'test',
      }));
      prisma.userLessonProgress.findUnique.mockResolvedValue({ completedExercises: ['one'] });

      await expect(service.recordExercisePass('user-1', 'u1-l2', 'two', 'print(2)')).resolves.toEqual({
        passedExercises: ['one', 'two'], totalExercises: 2, lessonCompleted: true,
      });
      expect(prisma.$transaction).toHaveBeenCalledTimes(2);
    });

    it('tracks 4 exercises without awarding XP until the 4th exercise passes', async () => {
      prisma.lesson.findUnique.mockResolvedValue({
        id: 'u1-l2',
        xpReward: 25,
        content: {
          exercises: [{ id: 'ex-1' }, { id: 'ex-2' }, { id: 'ex-3' }, { id: 'ex-4' }],
        },
      });

      const completedSoFar: string[] = [];
      prisma.userLessonProgress.findUnique.mockImplementation(async () =>
        completedSoFar.length === 0
          ? null
          : { userId: 'user-1', lessonId: 'u1-l2', status: 'UNLOCKED', completedExercises: [...completedSoFar], completedAt: null },
      );
      prisma.userLessonProgress.upsert.mockImplementation(async ({ create }) => {
        completedSoFar.splice(0, completedSoFar.length, ...create.completedExercises);
        return {};
      });

      for (const exId of ['ex-1', 'ex-2', 'ex-3']) {
        const res = await service.recordExercisePass('user-1', 'u1-l2', exId, 'print(1)');
        expect(res.lessonCompleted).toBe(false);
        expect(res.totalExercises).toBe(4);
        expect(res.passedExercises).toEqual(completedSoFar);
      }

      expect(gamification.addXpForLesson).not.toHaveBeenCalled();

      const finalRes = await service.recordExercisePass('user-1', 'u1-l2', 'ex-4', 'print(4)');
      expect(finalRes).toEqual({
        passedExercises: ['ex-1', 'ex-2', 'ex-3', 'ex-4'],
        totalExercises: 4,
        lessonCompleted: true,
      });
      expect(prisma.userLessonProgress.upsert).toHaveBeenLastCalledWith(
        expect.objectContaining({
          update: expect.objectContaining({ status: 'COMPLETED' }),
        }),
      );
      expect(gamification.addXpForLesson).toHaveBeenCalledTimes(1);
      expect(gamification.addXpForLesson).toHaveBeenCalledWith(
        'user-1',
        'u1-l2',
        25,
        undefined,
      );
    });
  });

  describe('getConcepts, submitUnitExamTheory & recordExamPracticalPass', () => {
    it('strips correctIndex, explanation, hiddenValidation, and referenceSolution in getConcepts', async () => {
      prisma.concept.findMany.mockResolvedValue([
        {
          id: 'concept-1',
          slug: 'basics',
          title: 'Fundamentos',
          description: 'Bases',
          orderIndex: 1,
          lessons: [
            {
              id: 'u1-l1',
              title: 'Intro',
              type: 'EXERCISE_GUIDED',
              xpReward: 15,
              orderIndex: 1,
              language: { id: 'lang-py', slug: 'python', name: 'Python' },
              content: {
                instructions: 'Haz algo',
                initialCode: 'print(1)',
                expectedOutput: '1',
                hiddenValidation: { hiddenHarness: 'secret', hiddenExpectedOutput: '2', expectedFlag: 'FLAG{secret}', ctfMode: 'dual', labFiles: { 'logs/auth.log': 'synthetic log line' }, probeRequest: { method: 'GET', path: '/secret-health' } },
                exercises: [
                  {
                    id: 'ex-1',
                    title: 'E1',
                    prompt: 'P1',
                    hint: 'H1',
                    initialCode: 'a = 1',
                    expectedOutput: '1',
                    referenceSolution: 'print(1)',
                    mustContain: ['print'],
                    mustNotContain: ['eval'],
                    hiddenValidation: { hiddenHarness: 'secret', hiddenExpectedOutput: '2', expectedFlag: 'FLAG{secret}', ctfMode: 'dual', labFiles: { 'logs/auth.log': 'synthetic log line' } },
                  },
                ],
              },
            },
          ],
          exam: {
            id: 'exam-1',
            conceptId: 'concept-1',
            languageId: 'lang-py',
            title: 'Examen 1',
            description: 'Evaluación',
            passingScore: 70,
            xpReward: 100,
            theoryQuestions: [
              {
                id: 'q-1',
                prompt: '¿Qué imprime?',
                codeSnippet: 'print(2)',
                options: ['1', '2'],
                correctIndex: 1,
                explanation: 'Porque print muestra 2',
              },
            ],
            practicalTasks: [
              {
                id: 'task-1',
                title: 'Tarea 1',
                prompt: 'Imprime 3',
                hint: 'Usa print',
                initialCode: '',
                expectedOutput: '3',
                referenceSolution: 'print(3)',
                mustContain: ['print'],
                hiddenValidation: { hiddenHarness: 'secret', hiddenExpectedOutput: '3', expectedFlag: 'FLAG{exam-secret}', ctfMode: 'flag', labFiles: { 'fixtures/sample.json': '{"synthetic":true}' }, probeRequest: { method: 'GET', path: '/hidden-task-path' } },
              },
            ],
          },
        },
      ]);

      const concepts = await service.getConcepts();
      const lessonExercise = concepts[0].lessons?.[0].content?.exercises?.[0] as unknown as Record<string, unknown>;
      const question = concepts[0].exam?.theoryQuestions[0] as unknown as Record<string, unknown>;
      const task = concepts[0].exam?.practicalTasks[0] as unknown as Record<string, unknown>;

      expect(lessonExercise.hiddenValidation).toBeUndefined();
      expect(lessonExercise.referenceSolution).toBeUndefined();
      expect(lessonExercise.mustContain).toBeUndefined();
      expect(lessonExercise.labFiles).toEqual([{ path: 'logs/auth.log', content: 'synthetic log line' }]);
      expect(JSON.stringify(lessonExercise)).not.toContain('FLAG{secret}');
      expect(JSON.stringify(lessonExercise)).not.toContain('/secret-health');
      expect(question.correctIndex).toBeUndefined();
      expect(question.explanation).toBeUndefined();
      expect(task.hiddenValidation).toBeUndefined();
      expect(task.referenceSolution).toBeUndefined();
      expect(task.mustContain).toBeUndefined();
      expect(task.labFiles).toEqual([{ path: 'fixtures/sample.json', content: '{"synthetic":true}' }]);
      expect(JSON.stringify(task)).not.toContain('FLAG{exam-secret}');
      expect(JSON.stringify(task)).not.toContain('/hidden-task-path');
    });

    it('forbids submitUnitExamTheory when exam is locked', async () => {
      prisma.unitExam.findUnique.mockResolvedValue({
        id: 'exam-1',
        conceptId: 'concept-1',
        languageId: 'lang-py',
        passingScore: 70,
        xpReward: 100,
        theoryQuestions: [],
        practicalTasks: [],
      });

      await expect(
        service.submitUnitExamTheory('user-1', { examId: 'exam-1', answers: [] }),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });

    it('fails theory below passingScore without passing exam, then awards addXpForExam once when theory + practicals complete', async () => {
      const fullExam = {
        id: 'exam-1',
        conceptId: 'concept-1',
        languageId: 'lang-py',
        passingScore: 70,
        xpReward: 100,
        theoryQuestions: [
          { id: 'q-1', options: ['a', 'b'], correctIndex: 0, explanation: 'A' },
          { id: 'q-2', options: ['c', 'd'], correctIndex: 1, explanation: 'D' },
        ],
        practicalTasks: [{ id: 'task-1' }, { id: 'task-2' }],
      };
      prisma.unitExam.findUnique.mockResolvedValue(fullExam);
      prisma.userLessonProgress.findMany.mockResolvedValue([
        { lessonId: 'u1-l1', status: 'COMPLETED', completedExercises: ['ex-1'] },
        { lessonId: 'u1-l2', status: 'COMPLETED', completedExercises: ['ex-1'] },
      ]);

      // 1. Fail theory (50% < 70%)
      const failedTheory = await service.submitUnitExamTheory('user-1', {
        examId: 'exam-1',
        answers: [
          { questionId: 'q-1', selectedIndex: 0 },
          { questionId: 'q-2', selectedIndex: 0 },
        ],
      });
      expect(failedTheory.theoryScore).toBe(50);
      expect(failedTheory.theoryPassed).toBe(false);
      expect(failedTheory.examPassed).toBe(false);
      expect(failedTheory.xpAwarded).toBe(0);
      expect(prisma.userUnitExamProgress.updateMany).not.toHaveBeenCalled();
      expect(gamification.addXpForExam).not.toHaveBeenCalled();

      // 2. Pass theory (100% >= 70%), practicals not yet done
      prisma.userUnitExamProgress.findUnique.mockResolvedValue({
        userId: 'user-1',
        examId: 'exam-1',
        passed: false,
        theoryScore: 50,
        theoryPassed: false,
        passedPracticals: [],
      });
      const passedTheory = await service.submitUnitExamTheory('user-1', {
        examId: 'exam-1',
        answers: [
          { questionId: 'q-1', selectedIndex: 0 },
          { questionId: 'q-2', selectedIndex: 1 },
        ],
      });
      expect(passedTheory.theoryScore).toBe(100);
      expect(passedTheory.theoryPassed).toBe(true);
      expect(passedTheory.examPassed).toBe(false);
      expect(gamification.addXpForExam).not.toHaveBeenCalled();

      // 3. Pass first practical task -> exam still incomplete
      prisma.userUnitExamProgress.findUnique.mockResolvedValue({
        userId: 'user-1',
        examId: 'exam-1',
        passed: false,
        theoryPassed: true,
        passedPracticals: [],
      });
      const firstPractical = await service.recordExamPracticalPass('user-1', 'exam-1', 'task-1');
      expect(firstPractical).toEqual({
        passedPracticals: ['task-1'],
        totalPracticals: 2,
        examPassed: false,
      });
      expect(gamification.addXpForExam).not.toHaveBeenCalled();

      // 4. Pass second practical task -> flips passed=true and awards XP once
      prisma.userUnitExamProgress.findUnique.mockResolvedValue({
        userId: 'user-1',
        examId: 'exam-1',
        passed: false,
        theoryPassed: true,
        passedPracticals: ['task-1'],
      });
      prisma.userUnitExamProgress.updateMany.mockResolvedValueOnce({ count: 1 });
      const secondPractical = await service.recordExamPracticalPass('user-1', 'exam-1', 'task-2');
      expect(secondPractical).toEqual({
        passedPracticals: ['task-1', 'task-2'],
        totalPracticals: 2,
        examPassed: true,
      });
      expect(gamification.addXpForExam).toHaveBeenCalledTimes(1);
      expect(gamification.addXpForExam).toHaveBeenCalledWith('user-1', 100, prisma);

      // 5. Re-submitting when already passed does NOT award XP again
      prisma.userUnitExamProgress.findUnique.mockResolvedValue({
        userId: 'user-1',
        examId: 'exam-1',
        passed: true,
        theoryPassed: true,
        passedPracticals: ['task-1', 'task-2'],
      });
      prisma.userUnitExamProgress.updateMany.mockResolvedValueOnce({ count: 0 });
      await service.recordExamPracticalPass('user-1', 'exam-1', 'task-2');
      expect(gamification.addXpForExam).toHaveBeenCalledTimes(1);
    });
  });
});
