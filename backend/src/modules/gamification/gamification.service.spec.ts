import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../database/prisma/prisma.service';
import { GamificationService } from './gamification.service';

function makeProfile(overrides: Record<string, unknown> = {}) {
  return {
    id: 'profile-1',
    userId: 'user-1',
    xp: 0,
    level: 1,
    crystals: 0,
    currentStreak: 0,
    bestStreak: 0,
    lastActivityAt: new Date('2026-12-02T15:00:00.000Z'),
    timeZone: 'UTC',
    completedLessons: [],
    skills: {},
    inventory: [],
    activeBoosts: [],
    titles: [],
    achievements: [],
    pets: [],
    user: { id: 'user-1', plan: 'FREE', labItems: [] },
    ...overrides,
  };
}

describe('GamificationService', () => {
  let service: GamificationService;
  let prisma: {
    $executeRaw: jest.Mock;
    user: { upsert: jest.Mock };
    gamificationProfile: {
      findUnique: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
      updateMany: jest.Mock;
      upsert: jest.Mock;
    };
    lesson: { findUnique: jest.Mock; count: jest.Mock };
    codePet: { findFirst: jest.Mock; create: jest.Mock; update: jest.Mock; findMany: jest.Mock };
    title: { findFirst: jest.Mock; create: jest.Mock };
    userTitle: { findUnique: jest.Mock; create: jest.Mock; updateMany: jest.Mock; update: jest.Mock };
    achievement: { findUnique: jest.Mock; create: jest.Mock };
    userAchievement: { findUnique: jest.Mock; create: jest.Mock };
    userDailyQuest: { findMany: jest.Mock; update: jest.Mock; create: jest.Mock; findUnique: jest.Mock };
    dailyQuest: { findMany: jest.Mock };
    storeItem: { findMany: jest.Mock; findUnique: jest.Mock };
  };

  beforeEach(async () => {
    jest.useFakeTimers();

    prisma = {
      $executeRaw: jest.fn().mockResolvedValue(1),
      user: {
        upsert: jest.fn().mockResolvedValue({ id: 'user-1' }),
      },
      gamificationProfile: {
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn().mockImplementation(async ({ data }) => ({ ...makeProfile(), ...data })),
        updateMany: jest.fn().mockResolvedValue({ count: 1 }),
        upsert: jest.fn(),
      },
      lesson: {
        findUnique: jest.fn().mockResolvedValue(null),
        count: jest.fn().mockResolvedValue(10),
      },
      codePet: {
        findFirst: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockResolvedValue({ id: 'pet-1', xp: 0, level: 1, evolutionStage: 1 }),
        update: jest.fn().mockResolvedValue({}),
        findMany: jest.fn().mockResolvedValue([]),
      },
      title: {
        findFirst: jest.fn().mockResolvedValue({ id: 'title-1' }),
        create: jest.fn().mockResolvedValue({ id: 'title-1' }),
      },
      userTitle: {
        findUnique: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockResolvedValue({}),
        updateMany: jest.fn().mockResolvedValue({ count: 0 }),
        update: jest.fn().mockResolvedValue({}),
      },
      achievement: {
        findUnique: jest.fn().mockResolvedValue({ id: 'ach-1' }),
        create: jest.fn().mockResolvedValue({ id: 'ach-1' }),
      },
      userAchievement: {
        findUnique: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockResolvedValue({}),
      },
      userDailyQuest: {
        findMany: jest.fn().mockResolvedValue([]),
        update: jest.fn().mockResolvedValue({}),
        create: jest.fn().mockResolvedValue({}),
        findUnique: jest.fn().mockResolvedValue(null),
      },
      dailyQuest: {
        findMany: jest.fn().mockResolvedValue([]),
      },
      storeItem: {
        findMany: jest.fn().mockResolvedValue([]),
        findUnique: jest.fn().mockResolvedValue(null),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GamificationService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<GamificationService>(GamificationService);
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('1) sets currentStreak=1, bestStreak=1 and saves America/Santiago on first completion at 2026-12-03T02:30:00.000Z', async () => {
    const now = new Date('2026-12-03T02:30:00.000Z'); // 2026-12-02 23:30 America/Santiago (UTC-3)
    jest.setSystemTime(now);

    prisma.gamificationProfile.findUnique.mockResolvedValue(
      makeProfile({
        currentStreak: 0,
        bestStreak: 0,
        lastActivityAt: now,
        timeZone: 'UTC',
      }),
    );

    await service.recordActivity('user-1', 'America/Santiago');

    expect(prisma.gamificationProfile.update).toHaveBeenCalledWith({
      where: { userId: 'user-1' },
      data: {
        currentStreak: 1,
        bestStreak: 1,
        lastActivityAt: now,
        timeZone: 'America/Santiago',
      },
    });
  });

  it('2) keeps currentStreak=1 on a second completion during the same local day in America/Santiago', async () => {
    const now = new Date('2026-12-03T02:30:00.000Z'); // 2026-12-02 23:30 America/Santiago
    jest.setSystemTime(now);

    prisma.gamificationProfile.findUnique.mockResolvedValue(
      makeProfile({
        currentStreak: 1,
        bestStreak: 1,
        lastActivityAt: new Date('2026-12-02T15:00:00.000Z'), // 2026-12-02 12:00 America/Santiago
        timeZone: 'America/Santiago',
      }),
    );

    await service.recordActivity('user-1', 'America/Santiago');

    expect(prisma.gamificationProfile.update).toHaveBeenCalledWith({
      where: { userId: 'user-1' },
      data: {
        currentStreak: 1,
        bestStreak: 1,
        lastActivityAt: now,
        timeZone: 'America/Santiago',
      },
    });
  });

  it('3) increments streak to 2 on the next local day right after midnight in America/Santiago', async () => {
    const now = new Date('2026-12-03T03:05:00.000Z'); // 2026-12-03 00:05 America/Santiago
    jest.setSystemTime(now);

    prisma.gamificationProfile.findUnique.mockResolvedValue(
      makeProfile({
        currentStreak: 1,
        bestStreak: 1,
        lastActivityAt: new Date('2026-12-03T02:30:00.000Z'), // 2026-12-02 23:30 America/Santiago
        timeZone: 'America/Santiago',
      }),
    );

    await service.recordActivity('user-1', 'America/Santiago');

    expect(prisma.gamificationProfile.update).toHaveBeenCalledWith({
      where: { userId: 'user-1' },
      data: {
        currentStreak: 2,
        bestStreak: 2,
        lastActivityAt: now,
        timeZone: 'America/Santiago',
      },
    });
  });

  it('4) increments streak and updates timeZone when traveling eastward to Asia/Tokyo across midnight', async () => {
    const now = new Date('2026-12-02T15:05:00.000Z'); // 2026-12-03 00:05 Asia/Tokyo (UTC+9)
    jest.setSystemTime(now);

    prisma.gamificationProfile.findUnique.mockResolvedValue(
      makeProfile({
        currentStreak: 2,
        bestStreak: 2,
        lastActivityAt: new Date('2026-12-02T14:30:00.000Z'), // 2026-12-02 23:30 Asia/Tokyo
        timeZone: 'America/Santiago',
      }),
    );

    await service.recordActivity('user-1', 'Asia/Tokyo');

    expect(prisma.gamificationProfile.update).toHaveBeenCalledWith({
      where: { userId: 'user-1' },
      data: {
        currentStreak: 3,
        bestStreak: 3,
        lastActivityAt: now,
        timeZone: 'Asia/Tokyo',
      },
    });
  });

  it('5) falls back safely to stored timeZone or UTC when given invalid timeZone Mars/Olympus', async () => {
    const now = new Date('2026-12-03T12:00:00.000Z');
    jest.setSystemTime(now);

    prisma.gamificationProfile.findUnique.mockResolvedValueOnce(
      makeProfile({
        currentStreak: 1,
        bestStreak: 1,
        lastActivityAt: new Date('2026-12-02T12:00:00.000Z'),
        timeZone: 'America/Santiago',
      }),
    );

    await expect(service.recordActivity('user-1', 'Mars/Olympus')).resolves.toBeDefined();
    expect(prisma.gamificationProfile.update).toHaveBeenLastCalledWith({
      where: { userId: 'user-1' },
      data: expect.objectContaining({
        currentStreak: 2,
        bestStreak: 2,
        timeZone: 'America/Santiago',
      }),
    });

    prisma.gamificationProfile.findUnique.mockResolvedValueOnce(
      makeProfile({
        currentStreak: 1,
        bestStreak: 1,
        lastActivityAt: new Date('2026-12-02T12:00:00.000Z'),
        timeZone: 'Mars/Olympus',
      }),
    );

    await expect(service.recordActivity('user-1', 'Mars/Olympus')).resolves.toBeDefined();
    expect(prisma.gamificationProfile.update).toHaveBeenLastCalledWith({
      where: { userId: 'user-1' },
      data: expect.objectContaining({
        currentStreak: 2,
        bestStreak: 2,
        timeZone: 'UTC',
      }),
    });
  });

  it('6) returns currentStreak=0 without mutating DB on getProfile when diffDays === 2, and resets to 1 preserving bestStreak on recordActivity', async () => {
    const now = new Date('2026-12-03T15:00:00.000Z'); // 2026-12-03 12:00 America/Santiago
    jest.setSystemTime(now);

    prisma.gamificationProfile.findUnique.mockResolvedValue(
      makeProfile({
        currentStreak: 5,
        bestStreak: 7,
        lastActivityAt: new Date('2026-12-01T15:00:00.000Z'), // 2026-12-01 12:00 America/Santiago
        timeZone: 'America/Santiago',
      }),
    );

    const profileView = await service.getProfile('user-1');
    expect(profileView.currentStreak).toBe(0);
    expect(profileView.bestStreak).toBe(7);
    expect(prisma.gamificationProfile.update).not.toHaveBeenCalled();

    await service.recordActivity('user-1', 'America/Santiago');
    expect(prisma.gamificationProfile.update).toHaveBeenCalledWith({
      where: { userId: 'user-1' },
      data: {
        currentStreak: 1,
        bestStreak: 7,
        lastActivityAt: now,
        timeZone: 'America/Santiago',
      },
    });
  });

  it('7) addXpForLesson is idempotent when lessonId is already completed and records activity once when new', async () => {
    const now = new Date('2026-12-03T02:30:00.000Z');
    jest.setSystemTime(now);

    const recordActivitySpy = jest.spyOn(service, 'recordActivity');

    prisma.gamificationProfile.findUnique.mockResolvedValueOnce(
      makeProfile({
        completedLessons: ['lesson-1'],
      }),
    );

    const alreadyDone = await service.addXpForLesson('user-1', 'lesson-1', 50, 'America/Santiago');
    expect(alreadyDone).toBe(false);
    expect(recordActivitySpy).not.toHaveBeenCalled();
    expect(prisma.gamificationProfile.updateMany).not.toHaveBeenCalled();

    prisma.gamificationProfile.findUnique.mockResolvedValue(
      makeProfile({
        completedLessons: [],
        timeZone: 'UTC',
      }),
    );
    prisma.lesson.findUnique.mockResolvedValueOnce({
      id: 'lesson-2',
      languageId: 'lang-py',
      language: { id: 'lang-py', name: 'Python' },
    });

    const newlyCompleted = await service.addXpForLesson('user-1', 'lesson-2', 50, 'America/Santiago');
    expect(newlyCompleted).toBe(true);
    expect(recordActivitySpy).toHaveBeenCalledTimes(1);
    expect(recordActivitySpy).toHaveBeenCalledWith('user-1', 'America/Santiago');
  });
});
