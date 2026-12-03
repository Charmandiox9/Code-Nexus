import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma/prisma.service';
import { GamificationService } from '../gamification/gamification.service';
import { SubmitUnitExamTheoryInput } from './dto/submit-unit-exam-theory.input';
import { Concept } from './models/concept.model';
import { LearningProgress } from './models/learning-progress.model';
import {
  LessonContent,
  LessonExampleModel,
  LessonExerciseModel,
} from './models/lesson.model';
import {
  UnitExam,
  UnitExamPracticalTaskModel,
  UnitExamQuestionFeedback,
  UnitExamQuestionModel,
  UnitExamTheoryResult,
} from './models/unit-exam.model';

interface RawTheoryQuestion {
  id: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface OrderedLanguageUnit {
  id: string;
  lessons: Array<{ id: string }>;
  exam: { id: string } | null;
}

@Injectable()
export class LearningService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly gamificationService: GamificationService,
  ) {}

  private async updateProgress<T>(update: (tx: Prisma.TransactionClient) => Promise<T>): Promise<T> {
    for (let attempt = 1; ; attempt += 1) {
      try {
        return await this.prisma.$transaction(update, { isolationLevel: 'Serializable' });
      } catch (error) {
        if (!(error instanceof Prisma.PrismaClientKnownRequestError) ||
            (error.code !== 'P2034' && error.code !== 'P2002') || attempt >= 5) {
          throw error;
        }
      }
    }
  }

  private asRecord(value: unknown): Record<string, unknown> | null {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      return null;
    }
    return value as Record<string, unknown>;
  }

  private asString(value: unknown, fallback = ''): string {
    return typeof value === 'string' ? value : fallback;
  }

  private asOptionalString(value: unknown): string | undefined {
    return typeof value === 'string' ? value : undefined;
  }

  private asStringArray(value: unknown): string[] {
    if (!Array.isArray(value)) {
      return [];
    }
    return value.filter((item): item is string => typeof item === 'string');
  }

  private sanitizeLabFiles(hiddenValidation: unknown): Array<{ path: string; content: string }> | undefined {
    const validation = this.asRecord(hiddenValidation);
    const files = this.asRecord(validation?.labFiles);
    if (!files) return undefined;
    const entries = Object.entries(files);
    if (entries.length > 15) return undefined;
    const safe: Array<{ path: string; content: string }> = [];
    let totalBytes = 0;
    for (const [path, content] of entries) {
      if (
        !/^[A-Za-z0-9][A-Za-z0-9._/-]{0,119}$/.test(path) ||
        path.split('/').some((part) => !part || part === '.' || part === '..' || part.startsWith('.')) ||
        typeof content !== 'string' || content.length > 20_000
      ) return undefined;
      totalBytes += Buffer.byteLength(content, 'utf8');
      if (totalBytes > 100 * 1024) return undefined;
      safe.push({ path, content });
    }
    return safe;
  }

  private localeTranslation(value: unknown, locale: string): Record<string, unknown> | null {
    if (locale !== 'en') return null;
    return this.asRecord(this.asRecord(value)?.[locale]);
  }

  private sanitizeLessonContent(rawContent: unknown, locale = 'es', translations?: unknown): LessonContent | undefined {
    const raw = this.asRecord(rawContent);
    if (!raw) {
      return undefined;
    }

    const copy = this.localeTranslation(translations, locale);
    const localizedContent = this.asRecord(copy?.content);
    const localizedRaw: Record<string, unknown> = { ...raw };
    for (const key of ['theory', 'context', 'comparison', 'instructions'] as const) {
      if (typeof localizedContent?.[key] === 'string') localizedRaw[key] = localizedContent[key];
    }
    for (const collection of ['examples', 'exercises'] as const) {
      const translatedItems = this.asRecord(localizedContent?.[collection]);
      if (!Array.isArray(raw[collection]) || !translatedItems) continue;
      localizedRaw[collection] = (raw[collection] as unknown[]).map((item) => {
        const source = this.asRecord(item);
        const translated = source ? this.asRecord(translatedItems[this.asString(source.id)]) : null;
        return source && translated ? { ...source, ...translated } : item;
      });
    }

    const examples: LessonExampleModel[] | undefined = Array.isArray(localizedRaw.examples)
      ? localizedRaw.examples
          .map((item) => this.asRecord(item))
          .filter((item): item is Record<string, unknown> => item !== null)
          .map((item) => ({
            id: this.asString(item.id),
            title: this.asString(item.title),
            explanation: this.asString(item.explanation),
            code: this.asString(item.code),
            expectedOutput: this.asString(item.expectedOutput),
            previewHtml: this.asOptionalString(item.previewHtml),
          }))
      : undefined;

    // Deliberately strip hiddenValidation, referenceSolution, mustContain, mustNotContain, correctOptionIndex
    const exercises: LessonExerciseModel[] | undefined = Array.isArray(localizedRaw.exercises)
      ? localizedRaw.exercises
          .map((item) => this.asRecord(item))
          .filter((item): item is Record<string, unknown> => item !== null)
          .map((item) => ({
            id: this.asString(item.id),
            title: this.asString(item.title),
            prompt: this.asString(item.prompt),
            hint: this.asString(item.hint),
            initialCode: this.asString(item.initialCode),
            expectedOutput: this.asString(item.expectedOutput),
            previewHtml: this.asOptionalString(item.previewHtml),
            labFiles: this.sanitizeLabFiles(item.hiddenValidation),
          }))
      : undefined;

    return {
      instructions: this.asOptionalString(localizedRaw.instructions),
      initialCode: this.asOptionalString(raw.initialCode),
      expectedOutput: this.asOptionalString(raw.expectedOutput),
      previewHtml: this.asOptionalString(raw.previewHtml),
      labFiles: this.sanitizeLabFiles(raw.hiddenValidation),
      theory: this.asOptionalString(localizedRaw.theory),
      context: this.asOptionalString(localizedRaw.context),
      comparison: this.asOptionalString(localizedRaw.comparison),
      examples,
      exercises,
    };
  }

  private sanitizeUnitExam(rawExam: {
    id: string;
    conceptId: string;
    title: string;
    description: string;
    passingScore: number;
    xpReward: number;
    theoryQuestions: Prisma.JsonValue;
    practicalTasks: Prisma.JsonValue;
    translations?: Prisma.JsonValue;
  } | null, locale = 'es'): UnitExam | null {
    if (!rawExam) {
      return null;
    }

    // Deliberately strip correctIndex and explanation
    const examTranslation = this.localeTranslation(rawExam.translations, locale);
    const translatedQuestions = this.asRecord(examTranslation?.theoryQuestions);
    const theoryQuestions: UnitExamQuestionModel[] = Array.isArray(rawExam.theoryQuestions)
      ? rawExam.theoryQuestions
          .map((item) => this.asRecord(item))
          .filter((item): item is Record<string, unknown> => item !== null)
          .map((item) => {
            const translated = this.asRecord(translatedQuestions?.[this.asString(item.id)]);
            return ({
            id: this.asString(item.id),
            prompt: this.asString(translated?.prompt, this.asString(item.prompt)),
            codeSnippet: this.asOptionalString(item.codeSnippet) ?? null,
            options: this.asStringArray(translated?.options ?? item.options),
          });})
      : [];

    // Deliberately strip hiddenValidation, referenceSolution, mustContain, mustNotContain
    const translatedTasks = this.asRecord(examTranslation?.practicalTasks);
    const practicalTasks: UnitExamPracticalTaskModel[] = Array.isArray(rawExam.practicalTasks)
      ? rawExam.practicalTasks
          .map((item) => this.asRecord(item))
          .filter((item): item is Record<string, unknown> => item !== null)
          .map((item) => {
            const translated = this.asRecord(translatedTasks?.[this.asString(item.id)]);
            return ({
            id: this.asString(item.id),
            title: this.asString(translated?.title, this.asString(item.title)),
            prompt: this.asString(translated?.prompt, this.asString(item.prompt)),
            hint: this.asString(translated?.hint, this.asString(item.hint)),
            initialCode: this.asString(item.initialCode),
            expectedOutput: this.asString(item.expectedOutput),
            previewHtml: this.asOptionalString(item.previewHtml),
            labFiles: this.sanitizeLabFiles(item.hiddenValidation),
          });})
      : [];

    return {
      id: rawExam.id,
      conceptId: rawExam.conceptId,
      title: this.asString(examTranslation?.title, rawExam.title),
      description: this.asString(examTranslation?.description, rawExam.description),
      passingScore: rawExam.passingScore,
      xpReward: rawExam.xpReward,
      theoryQuestions,
      practicalTasks,
    };
  }

  private extractIds(items: unknown): string[] {
    if (!Array.isArray(items)) {
      return [];
    }
    return items
      .map((item) => this.asRecord(item))
      .map((item) => (item ? this.asString(item.id) : ''))
      .filter((id) => id.length > 0);
  }

  private parseTheoryQuestionsForGrading(rawQuestions: Prisma.JsonValue): RawTheoryQuestion[] {
    if (!Array.isArray(rawQuestions)) {
      return [];
    }
    return rawQuestions
      .map((item) => this.asRecord(item))
      .filter((item): item is Record<string, unknown> => item !== null)
      .map((item) => ({
        id: this.asString(item.id),
        options: this.asStringArray(item.options),
        correctIndex: typeof item.correctIndex === 'number' ? item.correctIndex : -1,
        explanation: this.asString(item.explanation),
      }))
      .filter((q) => q.id.length > 0);
  }

  private async getOrderedLanguageUnits(languageId: string): Promise<OrderedLanguageUnit[]> {
    return this.prisma.concept.findMany({
      where: {
        isArchived: false,
        lessons: { some: { languageId, isArchived: false } },
      },
      orderBy: { orderIndex: 'asc' },
      select: {
        id: true,
        lessons: {
          where: { languageId, isArchived: false },
          orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }],
          select: { id: true },
        },
        exam: {
          select: { id: true },
        },
      },
    });
  }

  async getConcepts(languageSlug?: string, locale = 'es'): Promise<Concept[]> {
    const activeLesson = { isArchived: false, ...(languageSlug ? { language: { slug: languageSlug } } : {}) };
    const concepts = await this.prisma.concept.findMany({
      where: { isArchived: false, ...(languageSlug ? { lessons: { some: activeLesson } } : {}) },
      orderBy: { orderIndex: 'asc' },
      include: {
        lessons: {
          where: activeLesson,
          orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }],
          include: { language: true },
        },
        exam: true,
      },
    });

    return concepts.map((concept) => ({
      id: concept.id,
      slug: concept.slug,
      title: this.asString(this.localeTranslation(concept.translations, locale)?.title, concept.title),
      description: this.asString(this.localeTranslation(concept.translations, locale)?.description, concept.description),
      orderIndex: concept.orderIndex,
      lessons: concept.lessons.map((lesson) => ({
        id: lesson.id,
        title: this.asString(this.localeTranslation(lesson.translations, locale)?.title, lesson.title),
        type: lesson.type,
        xpReward: lesson.xpReward,
        orderIndex: lesson.orderIndex,
        content: this.sanitizeLessonContent(lesson.content, locale, lesson.translations),
        language: lesson.language
          ? {
              id: lesson.language.id,
              slug: lesson.language.slug,
              name: this.asString(this.localeTranslation(lesson.language.translations, locale)?.name, lesson.language.name),
            }
          : undefined,
      })),
      exam: this.sanitizeUnitExam(concept.exam, locale),
    }));
  }

  getRequiredExerciseIds(lessonContent: unknown): string[] {
    const raw = this.asRecord(lessonContent);
    const ids = raw ? this.extractIds(raw.exercises) : [];
    return ids.length > 0 ? ids : ['default'];
  }

  async getLearningProgress(userId: string): Promise<LearningProgress> {
    const [profile, lessonProgress, examProgress] = await Promise.all([
      this.prisma.gamificationProfile.findUnique({
        where: { userId },
        select: { completedLessons: true },
      }),
      this.prisma.userLessonProgress.findMany({
        where: { userId },
        select: { lessonId: true, status: true, completedExercises: true, updatedAt: true },
      }),
      this.prisma.userUnitExamProgress.findMany({
        where: { userId },
        select: {
          examId: true,
          passed: true,
          theoryScore: true,
          theoryPassed: true,
          passedPracticals: true,
          attemptsCount: true,
        },
      }),
    ]);

    const completedFromProgress = lessonProgress
      .filter((p) => p.status === 'COMPLETED')
      .map((p) => p.lessonId);

    const completedLessons = Array.from(
      new Set([...(profile?.completedLessons ?? []), ...completedFromProgress]),
    );

    return {
      completedLessons,
      lessonProgress: lessonProgress.map((p) => ({
        lessonId: p.lessonId,
        status: p.status,
        completedExercises: p.completedExercises,
        updatedAt: p.updatedAt,
      })),
      examProgress: examProgress.map((e) => ({
        examId: e.examId,
        passed: e.passed,
        theoryScore: e.theoryScore,
        theoryPassed: e.theoryPassed,
        passedPracticals: e.passedPracticals,
        attemptsCount: e.attemptsCount,
      })),
    };
  }

  async isLessonUnlocked(userId: string | undefined, lessonId: string): Promise<boolean> {
    const targetLesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      select: { id: true, languageId: true, isArchived: true },
    });
    if (!targetLesson || targetLesson.isArchived) {
      return false;
    }

    const units = await this.getOrderedLanguageUnits(targetLesson.languageId);
    let unitIdx = -1;
    let lessonIdx = -1;
    for (let u = 0; u < units.length; u++) {
      const idx = units[u].lessons.findIndex((l) => l.id === lessonId);
      if (idx !== -1) {
        unitIdx = u;
        lessonIdx = idx;
        break;
      }
    }

    if (unitIdx === -1 || lessonIdx === -1) {
      return false;
    }

    if (unitIdx === 0 && lessonIdx === 0) {
      return true;
    }

    if (!userId) {
      return false;
    }

    const progress = await this.getLearningProgress(userId);
    const completedSet = new Set(progress.completedLessons);
    const passedExamSet = new Set(
      progress.examProgress.filter((e) => e.passed).map((e) => e.examId),
    );

    if (completedSet.has(lessonId)) {
      return true;
    }

    // Backward compatibility: unlock if any later lesson or unit exam (>= unitIdx) is completed/passed
    if (units[unitIdx].lessons.slice(lessonIdx + 1).some((l) => completedSet.has(l.id))) {
      return true;
    }
    for (let u = unitIdx; u < units.length; u++) {
      if (units[u].exam && passedExamSet.has(units[u].exam!.id)) {
        return true;
      }
      if (u > unitIdx && units[u].lessons.some((l) => completedSet.has(l.id))) {
        return true;
      }
    }

    if (lessonIdx > 0) {
      return completedSet.has(units[unitIdx].lessons[lessonIdx - 1].id);
    }

    const prevUnit = units[unitIdx - 1];
    if (prevUnit.exam) {
      return passedExamSet.has(prevUnit.exam.id);
    }
    return prevUnit.lessons.every((l) => completedSet.has(l.id));
  }

  async isExamUnlocked(userId: string | undefined, examId: string): Promise<boolean> {
    if (!userId) {
      return false;
    }

    const exam = await this.prisma.unitExam.findUnique({
      where: { id: examId },
      select: { id: true, conceptId: true, languageId: true },
    });
    if (!exam) {
      return false;
    }

    const units = await this.getOrderedLanguageUnits(exam.languageId);
    const unitIdx = units.findIndex((u) => u.exam?.id === examId);
    if (unitIdx === -1) {
      return false;
    }

    const progress = await this.getLearningProgress(userId);
    const completedSet = new Set(progress.completedLessons);
    const passedExamSet = new Set(
      progress.examProgress.filter((e) => e.passed).map((e) => e.examId),
    );

    if (passedExamSet.has(examId)) {
      return true;
    }

    // Backward compatibility: unlock if any later unit's lesson or exam is completed/passed
    for (let u = unitIdx + 1; u < units.length; u++) {
      if (units[u].exam && passedExamSet.has(units[u].exam!.id)) {
        return true;
      }
      if (units[u].lessons.some((l) => completedSet.has(l.id))) {
        return true;
      }
    }

    const currentUnit = units[unitIdx];
    return (
      currentUnit.lessons.length > 0 &&
      currentUnit.lessons.every((l) => completedSet.has(l.id))
    );
  }

  async recordExercisePass(
    userId: string,
    lessonId: string,
    exerciseId: string,
    code: string,
    timeZone?: string,
  ): Promise<{ passedExercises: string[]; totalExercises: number; lessonCompleted: boolean }> {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      select: { id: true, xpReward: true, content: true },
    });
    if (!lesson) {
      throw new NotFoundException('Lección no encontrada');
    }

    const requiredIds = this.getRequiredExerciseIds(lesson.content);
    const result = await this.updateProgress(async (tx) => {
      const existing = await tx.userLessonProgress.findUnique({
        where: { userId_lessonId: { userId, lessonId } },
      });

      const passedExercises = Array.from(
        new Set([...(existing?.completedExercises ?? []), exerciseId]),
      );
      const allDone = requiredIds.every((id) => passedExercises.includes(id));
      const newStatus =
        allDone || existing?.status === 'COMPLETED' ? 'COMPLETED' : 'UNLOCKED';

      await tx.userLessonProgress.upsert({
        where: { userId_lessonId: { userId, lessonId } },
        create: {
          userId,
          lessonId,
          status: newStatus,
          completedExercises: passedExercises,
          codeSnippet: code,
          ...(allDone ? { completedAt: new Date() } : {}),
        },
        update: {
          status: newStatus,
          completedExercises: passedExercises,
          codeSnippet: code,
          ...(allDone && !existing?.completedAt ? { completedAt: new Date() } : {}),
        },
      });

      return { passedExercises, totalExercises: requiredIds.length, lessonCompleted: allDone };
    });

    if (result.lessonCompleted) {
      await this.gamificationService.addXpForLesson(userId, lessonId, lesson.xpReward, timeZone);
    }

    return result;
  }

  async recordExamPracticalPass(
    userId: string,
    examId: string,
    taskId: string,
  ): Promise<{ passedPracticals: string[]; totalPracticals: number; examPassed: boolean }> {
    const exam = await this.prisma.unitExam.findUnique({
      where: { id: examId },
      select: { id: true, languageId: true, xpReward: true, practicalTasks: true },
    });
    if (!exam) {
      throw new NotFoundException('Examen de unidad no encontrado');
    }

    const taskIds = this.extractIds(exam.practicalTasks);
    return this.updateProgress(async (tx) => {
      const existing = await tx.userUnitExamProgress.findUnique({
        where: { userId_examId: { userId, examId } },
      });

      const passedPracticals = Array.from(
        new Set([...(existing?.passedPracticals ?? []), taskId]),
      );
      const allPracticalsDone =
        taskIds.length > 0 && taskIds.every((id) => passedPracticals.includes(id));
      const theoryPassed = Boolean(existing?.theoryPassed);
      const shouldBePassed = theoryPassed && allPracticalsDone;

      await tx.userUnitExamProgress.upsert({
        where: { userId_examId: { userId, examId } },
        create: {
          userId,
          examId,
          passedPracticals,
        },
        update: {
          passedPracticals,
        },
      });

      if (shouldBePassed) {
        const flip = await tx.userUnitExamProgress.updateMany({
          where: { userId, examId, passed: false },
          data: { passed: true, passedAt: new Date() },
        });
        if (flip.count > 0) {
          await this.gamificationService.addXpForExam(
            userId,
            exam.xpReward,
            tx,
          );
        }
      }

      return {
        passedPracticals,
        totalPracticals: taskIds.length,
        examPassed: Boolean(existing?.passed) || shouldBePassed,
      };
    });
  }

  async submitUnitExamTheory(
    userId: string,
    input: SubmitUnitExamTheoryInput,
  ): Promise<UnitExamTheoryResult> {
    const exam = await this.prisma.unitExam.findUnique({
      where: { id: input.examId },
    });
    if (!exam) {
      throw new NotFoundException('Examen de unidad no encontrado');
    }

    const unlocked = await this.isExamUnlocked(userId, exam.id);
    if (!unlocked) {
      throw new ForbiddenException(
        'Completa todas las lecciones de la unidad para desbloquear el examen',
      );
    }

    const questions = this.parseTheoryQuestionsForGrading(exam.theoryQuestions);
    const practicalIds = this.extractIds(exam.practicalTasks);

    const answerMap = new Map<string, number>();
    for (const answer of input.answers) {
      answerMap.set(answer.questionId, answer.selectedIndex);
    }

    let correctCount = 0;
    const examTranslation = this.localeTranslation(exam.translations, input.locale === 'en' ? 'en' : 'es');
    const translatedQuestions = this.asRecord(examTranslation?.theoryQuestions);
    const questionResults: UnitExamQuestionFeedback[] = questions.map((q) => {
      const selectedIndex = answerMap.get(q.id) ?? -1;
      const correct = selectedIndex === q.correctIndex;
      if (correct) {
        correctCount += 1;
      }
      return {
        questionId: q.id,
        correct,
        selectedIndex,
        correctIndex: q.correctIndex,
        explanation: this.asString(this.asRecord(translatedQuestions?.[q.id])?.explanation, q.explanation),
      };
    });

    const theoryScore =
      questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
    const passedThisAttempt = theoryScore >= exam.passingScore;

    return this.updateProgress(async (tx) => {
      const existing = await tx.userUnitExamProgress.findUnique({
        where: { userId_examId: { userId, examId: exam.id } },
      });

      const effectiveTheoryPassed =
        Boolean(existing?.theoryPassed) || passedThisAttempt;
      const bestScore = Math.max(existing?.theoryScore ?? 0, theoryScore);
      const passedPracticals = existing?.passedPracticals ?? [];
      const allPracticalsDone =
        practicalIds.length > 0 &&
        practicalIds.every((id) => passedPracticals.includes(id));
      const shouldPassExam = effectiveTheoryPassed && allPracticalsDone;

      const theoryAnswers: Prisma.InputJsonValue = Object.fromEntries(answerMap);

      await tx.userUnitExamProgress.upsert({
        where: { userId_examId: { userId, examId: exam.id } },
        create: {
          userId,
          examId: exam.id,
          theoryScore: bestScore,
          theoryPassed: effectiveTheoryPassed,
          theoryAnswers,
          attemptsCount: 1,
        },
        update: {
          theoryScore: bestScore,
          theoryPassed: effectiveTheoryPassed,
          theoryAnswers,
          attemptsCount: { increment: 1 },
        },
      });

      let xpAwarded = 0;
      if (shouldPassExam) {
        const flip = await tx.userUnitExamProgress.updateMany({
          where: { userId, examId: exam.id, passed: false },
          data: { passed: true, passedAt: new Date() },
        });
        if (flip.count > 0) {
          xpAwarded = await this.gamificationService.addXpForExam(
            userId,
            exam.xpReward,
            tx,
          );
        }
      }

      return {
        examId: exam.id,
        theoryScore,
        passingScore: exam.passingScore,
        theoryPassed: effectiveTheoryPassed,
        examPassed: Boolean(existing?.passed) || shouldPassExam,
        xpAwarded,
        questionResults,
      };
    });
  }
}
