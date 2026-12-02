import type { Prisma } from '@prisma/client';
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma/prisma.service';
import { GamificationProfile } from './models/gamification-profile.model';

function isValidTimeZone(value: string): boolean {
  try {
    new Intl.DateTimeFormat('en', { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

function localDay(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function dayNumber(day: string): number {
  const [year, month, date] = day.split('-').map(Number);
  return Date.UTC(year, month - 1, date) / 86_400_000;
}

@Injectable()
export class GamificationService {
  constructor(private prisma: PrismaService) {}

  async getProfile(userId: string): Promise<GamificationProfile | any> {
    const profile = await this.prisma.gamificationProfile.findUnique({
      where: { userId },
      include: {
        titles: {
          include: { title: true }
        },
        achievements: {
          include: { achievement: true }
        },
        pets: true,
        user: {
          include: {
            labItems: {
              include: { item: true }
            }
          }
        }
      }
    });

    if (!profile) {
      // Solo para desarrollo: Auto-crear usuario mock si no existe
      await this.prisma.user.upsert({
        where: { id: userId },
        update: {},
        create: {
          id: userId,
          email: `${userId}@test.com`,
          username: `tester_${userId}`,
        }
      });
      
      // Auto-crear perfil para usuarios nuevos
      const newProfile = await this.prisma.gamificationProfile.create({
        data: { userId },
      });
      return { ...newProfile, labItems: [] };
    }

    const timeZone = isValidTimeZone(profile.timeZone) ? profile.timeZone : 'UTC';
    const daysSinceActivity = dayNumber(localDay(new Date(), timeZone)) - dayNumber(localDay(profile.lastActivityAt, timeZone));
    return {
      ...profile,
      currentStreak: daysSinceActivity > 1 ? 0 : profile.currentStreak,
      labItems: profile.user?.labItems || [],
    };
  }

  async addXp(userId: string, xpToAdd: number): Promise<GamificationProfile> {
    const profile = await this.getProfile(userId);
    let actualXpToAdd = xpToAdd;
    if (profile.user?.plan === 'PREMIUM') {
      actualXpToAdd *= 2;
    }

    const newXp = profile.xp + actualXpToAdd;
    const newLevel = Math.floor(Math.sqrt(newXp / 100)) + 1;

    return this.prisma.gamificationProfile.update({
      where: { userId },
      data: {
        xp: newXp,
        level: newLevel,
      },
    });
  }

  async recordActivity(userId: string, requestedTimeZone?: string): Promise<GamificationProfile> {
    const profile = await this.getProfile(userId);
    const now = new Date();
    const storedTimeZone = isValidTimeZone(profile.timeZone) ? profile.timeZone : 'UTC';
    const timeZone = requestedTimeZone && isValidTimeZone(requestedTimeZone)
      ? requestedTimeZone
      : storedTimeZone;
    const diffDays = dayNumber(localDay(now, timeZone)) - dayNumber(localDay(profile.lastActivityAt, timeZone));

    // One completed lesson counts for the user's local calendar day. Further
    // completions on that day are idempotent; a missed day breaks the streak.
    let newStreak = diffDays <= 0
      ? profile.currentStreak
      : diffDays === 1
        ? profile.currentStreak + 1
        : 1;
    if (profile.currentStreak === 0 && diffDays <= 1) newStreak = 1;

    const newBestStreak = Math.max(profile.bestStreak, newStreak);
    return this.prisma.gamificationProfile.update({
      where: { userId },
      data: {
        currentStreak: newStreak,
        bestStreak: newBestStreak,
        lastActivityAt: now,
        timeZone,
      },
    });
  }

  async addXpForLesson(userId: string, lessonId: string, xpToAdd: number, timeZone?: string): Promise<boolean> {
    const profile = await this.getProfile(userId);
    
    if (profile.completedLessons && profile.completedLessons.includes(lessonId)) {
      return false;
    }

    let actualXpToAdd = xpToAdd;
    let crystalsToAdd = 10;
    
    if (profile.user?.plan === 'PREMIUM') {
      actualXpToAdd *= 2;
      crystalsToAdd *= 2;
    }

    // Obtener información de la lección para el progreso de habilidades
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { language: true }
    });

    const completion = await this.prisma.gamificationProfile.updateMany({
      where: { userId, NOT: { completedLessons: { has: lessonId } } },
      data: {
        xp: { increment: actualXpToAdd },
        crystals: { increment: crystalsToAdd },
        completedLessons: { push: lessonId },
      },
    });
    if (completion.count === 0) return false;
    await this.prisma.$executeRaw`UPDATE "gamification_profiles" SET "level" = FLOOR(SQRT("xp"::numeric / 100))::int + 1 WHERE "userId" = ${userId}`;

    let skills: Record<string, any> = (profile.skills as Record<string, any>) || {};
    if (typeof skills !== 'object' || Array.isArray(skills)) skills = {};
    
    let inventory: string[] = (profile.inventory as string[]) || [];
    if (!Array.isArray(inventory)) inventory = [];

    if (lesson && lesson.language) {
      const lang = lesson.language.name;
      if (!skills[lang]) {
        skills[lang] = { xp: 0, completed: 0 };
      }
      skills[lang].xp += actualXpToAdd;
      skills[lang].completed += 1;

      // 1. PET EVOLUTION LOGIC
      const petName = `Mascota de ${lang}`;
      let pet = await this.prisma.codePet.findFirst({
        where: { profileId: profile.id, name: petName }
      });
      if (!pet) {
        pet = await this.prisma.codePet.create({
          data: { profileId: profile.id, name: petName, type: 'BOT', level: 1, xp: 0, evolutionStage: 1 }
        });
      }
      const newPetXp = pet.xp + actualXpToAdd;
      const newPetLevel = Math.floor(Math.sqrt(newPetXp / 50)) + 1; // Subida rápida
      let newEvolutionStage = pet.evolutionStage;
      
      // Evolucionar en niveles 5, 15 y 30
      if (newPetLevel >= 5 && newEvolutionStage < 2) newEvolutionStage = 2; // Evolución 1
      if (newPetLevel >= 15 && newEvolutionStage < 3) newEvolutionStage = 3; // Evolución 2
      if (newPetLevel >= 30 && newEvolutionStage < 4) newEvolutionStage = 4; // Evolución final (Forma Definitiva)
      
      await this.prisma.codePet.update({
        where: { id: pet.id },
        data: { xp: newPetXp, level: newPetLevel, evolutionStage: newEvolutionStage }
      });

      // Función auxiliar para desbloquear Títulos
      const unlockTitle = async (titleName: string, desc: string) => {
        let title = await this.prisma.title.findFirst({ where: { name: titleName } });
        if (!title) title = await this.prisma.title.create({ data: { name: titleName, description: desc } });
        const hasTitle = await this.prisma.userTitle.findUnique({ where: { profileId_titleId: { profileId: profile.id, titleId: title.id } } });
        if (!hasTitle) await this.prisma.userTitle.create({ data: { profileId: profile.id, titleId: title.id } });
      };

      // Función auxiliar para desbloquear Logros
      const unlockAchievement = async (slug: string, name: string, desc: string) => {
        let ach = await this.prisma.achievement.findUnique({ where: { slug } });
        if (!ach) ach = await this.prisma.achievement.create({ data: { slug, name, description: desc, icon: 'trophy', xpReward: 50, crystalReward: 20 } });
        const hasAch = await this.prisma.userAchievement.findUnique({ where: { profileId_achievementId: { profileId: profile.id, achievementId: ach.id } } });
        if (!hasAch) await this.prisma.userAchievement.create({ data: { profileId: profile.id, achievementId: ach.id } });
      };

      // 2. DESBLOQUEO DE HITOS (Logros, Títulos y Objetos)
      const countedLessons = await this.prisma.lesson.count({
        where: { languageId: lesson.languageId, isArchived: false },
      });
      const totalLanguageLessons = countedLessons > 0 ? countedLessons : 40;
      const threshold25 = Math.max(1, Math.ceil(totalLanguageLessons * 0.25));
      const threshold50 = Math.max(2, Math.ceil(totalLanguageLessons * 0.5));
      const threshold75 = Math.max(3, Math.ceil(totalLanguageLessons * 0.75));
      const threshold100 = Math.max(4, totalLanguageLessons);

      const completedCount = skills[lang].completed;
      const milestones = [
        {
          threshold: threshold25,
          item: `Póster Holográfico de ${lang}`,
          slug: `primer-paso-${lang.toLowerCase()}`,
          achName: `Primeros Pasos en ${lang}`,
          achDesc: `Completa ${threshold25} lecciones de ${lang}.`,
          titleName: `Novato de ${lang}`,
          titleDesc: `Comenzó su viaje en ${lang}.`,
        },
        {
          threshold: threshold50,
          item: `Tema Hacker ${lang}`,
          slug: `explorador-${lang.toLowerCase()}`,
          achName: `Explorador de ${lang}`,
          achDesc: `Completa ${threshold50} lecciones de ${lang}.`,
          titleName: `Explorador de ${lang}`,
          titleDesc: `Superó la mitad del entrenamiento de ${lang}.`,
        },
        {
          threshold: threshold75,
          item: `Servidor Dedicado ${lang}`,
          slug: `experto-${lang.toLowerCase()}`,
          achName: `Experto en ${lang}`,
          achDesc: `Completa ${threshold75} lecciones de ${lang}.`,
          titleName: `Arquitecto de ${lang}`,
          titleDesc: `Dominó los conceptos avanzados de ${lang}.`,
        },
        {
          threshold: threshold100,
          item: `Trofeo de Maestría en ${lang}`,
          slug: `maestro-${lang.toLowerCase()}`,
          achName: `Maestro de ${lang}`,
          achDesc: `Completa el 100% del currículum de ${lang}.`,
          titleName: `Dios de ${lang}`,
          titleDesc: `Alcanzó la maestría total en ${lang}.`,
        },
      ];

      for (const milestone of milestones) {
        if (completedCount >= milestone.threshold) {
          if (!inventory.includes(milestone.item)) {
            inventory.push(milestone.item);
          }
          await unlockAchievement(milestone.slug, milestone.achName, milestone.achDesc);
          await unlockTitle(milestone.titleName, milestone.titleDesc);
        }
      }
    }

    await this.prisma.gamificationProfile.update({
      where: { userId },
      data: { skills, inventory },
    });
    await this.recordActivity(userId, timeZone);
    await this.incrementDailyQuestProgress(userId, 'LESSON_COMPLETED');

    return true;
  }

  async addXpForExam(userId: string, xpToAdd: number, tx: Prisma.TransactionClient): Promise<number> {
    const user = await tx.user.findUniqueOrThrow({ where: { id: userId }, select: { plan: true } });
    const xpAwarded = user.plan === 'PREMIUM' ? xpToAdd * 2 : xpToAdd;
    const profile = await tx.gamificationProfile.upsert({
      where: { userId },
      create: { userId, xp: xpAwarded },
      update: { xp: { increment: xpAwarded } },
      select: { xp: true },
    });
    await tx.gamificationProfile.update({
      where: { userId },
      data: { level: Math.floor(Math.sqrt(profile.xp / 100)) + 1 },
    });
    return xpAwarded;
  }

  async equipTitle(userId: string, titleId: string): Promise<boolean> {
    const profile = await this.getProfile(userId);
    
    // Check if user owns the title
    const userTitle = await this.prisma.userTitle.findUnique({
      where: {
        profileId_titleId: {
          profileId: profile.id,
          titleId: titleId,
        }
      }
    });

    if (!userTitle) {
      throw new NotFoundException('You do not own this title');
    }

    // Unequip all other titles
    await this.prisma.userTitle.updateMany({
      where: { profileId: profile.id },
      data: { isEquipped: false }
    });

    // Equip the selected title
    await this.prisma.userTitle.update({
      where: {
        profileId_titleId: {
          profileId: profile.id,
          titleId: titleId,
        }
      },
      data: { isEquipped: true }
    });

    return true;
  }

  async useItem(userId: string, itemName: string): Promise<GamificationProfile> {
    const profile = await this.getProfile(userId);
    let inventory = Array.isArray(profile.inventory) ? [...profile.inventory] : [];
    let activeBoosts = Array.isArray(profile.activeBoosts) ? [...profile.activeBoosts] : [];

    const itemIndex = inventory.indexOf(itemName);
    if (itemIndex === -1) {
      throw new Error('Item not in inventory');
    }

    inventory.splice(itemIndex, 1);
    
    // Solo los potenciadores van a activeBoosts
    const isBoost = itemName.includes('Escudo') || itemName.includes('XP');
    if (isBoost) {
      activeBoosts.push(itemName);
    }

    return this.prisma.gamificationProfile.update({
      where: { userId },
      data: {
        inventory: inventory,
        activeBoosts: activeBoosts,
      },
    });
  }

  async addCrystals(userId: string, amount: number): Promise<GamificationProfile> {
    const profile = await this.getProfile(userId);
    
    return this.prisma.gamificationProfile.update({
      where: { userId },
      data: {
        crystals: { increment: amount },
      },
    });
  }

  async updateLabLayout(userId: string, positions: any, rotations: any): Promise<GamificationProfile> {
    const profile = await this.getProfile(userId);
    await this.incrementDailyQuestProgress(userId, 'ITEM_EQUIPPED');
    
    return this.prisma.gamificationProfile.update({
      where: { userId },
      data: {
        labPositions: positions,
        labRotations: rotations,
      },
    });
  }

  // =====================================
  // VIVERO DE MASCOTAS (PET NURSERY)
  // =====================================

  async getMyPets(userId: string) {
    const profile = await this.getProfile(userId);
    return this.prisma.codePet.findMany({
      where: { profileId: profile.id },
      orderBy: { level: 'desc' }
    });
  }

  async interactWithPet(userId: string, petId: string, action: 'FEED' | 'PLAY') {
    const profile = await this.getProfile(userId);
    const pet = await this.prisma.codePet.findFirst({
      where: { id: petId, profileId: profile.id }
    });

    if (!pet) throw new Error('Mascota no encontrada');

    let happiness = pet.happiness;
    let xp = pet.xp;
    
    // Costo en cristales
    const cost = action === 'FEED' ? 10 : 20;
    if (profile.crystals < cost) throw new Error('No tienes suficientes cristales');

    // Descontar cristales
    await this.prisma.gamificationProfile.update({
      where: { id: profile.id },
      data: { crystals: profile.crystals - cost }
    });

    if (action === 'FEED') {
      happiness = Math.min(100, happiness + 20);
      xp += 5; // Darle de comer da algo de XP
    } else if (action === 'PLAY') {
      happiness = Math.min(100, happiness + 30);
      xp += 10;
    }

    const newLevel = Math.floor(Math.sqrt(xp / 50)) + 1;
    let newEvolutionStage = pet.evolutionStage;
      
    if (newLevel >= 5 && newEvolutionStage < 2) newEvolutionStage = 2;
    if (newLevel >= 15 && newEvolutionStage < 3) newEvolutionStage = 3;
    if (newLevel >= 30 && newEvolutionStage < 4) newEvolutionStage = 4;

    await this.incrementDailyQuestProgress(userId, action === 'FEED' ? 'PET_FED' : 'PET_PLAYED');
    return this.prisma.codePet.update({
      where: { id: pet.id },
      data: { happiness, xp, level: newLevel, evolutionStage: newEvolutionStage }
    });
  }

  async getDailyStore() {
    // Para simplificar, obtenemos todos los items fijos y rotativos aleatorios
    // La rotación se puede basar en la fecha
    const today = new Date().toISOString().split('T')[0];
    const seed = today.split('-').join(''); // "20231024"
    const seedNum = parseInt(seed, 10);
    
    const allItems = await this.prisma.storeItem.findMany();
    
    const fixedItems = allItems.filter(i => !i.isRotative);
    const rotativeItems = allItems.filter(i => i.isRotative);
    
    // Elegimos unos cuantos rotativos basados en el seed
    // Pseudo-random usando el seedNum
    const shuffled = rotativeItems.sort((a, b) => {
      const pseudoRandom = (seedNum * a.name.length) % 100;
      const pseudoRandomB = (seedNum * b.name.length) % 100;
      return pseudoRandom - pseudoRandomB;
    });
    
    // Mostrar 3 rotativos diarios
    const dailyRotative = shuffled.slice(0, 3);
    
    return [...fixedItems, ...dailyRotative];
  }

  async buyStoreItem(userId: string, itemId: string) {
    const profile = await this.prisma.gamificationProfile.findUnique({
      where: { userId }
    });
    if (!profile) throw new Error('Perfil no encontrado');
    
    const item = await this.prisma.storeItem.findUnique({ where: { id: itemId } });
    if (!item) throw new Error('Item no encontrado en la tienda');
    
    if (profile.crystals < item.price) {
      throw new Error('Cristales insuficientes');
    }
    
    // Descontar cristales
    await this.prisma.gamificationProfile.update({
      where: { id: profile.id },
      data: { crystals: profile.crystals - item.price }
    });
    
    // Añadir al inventario. (Como guardamos JSON para simplificar y luego refactorizamos):
    let inventory = Array.isArray(profile.inventory) ? profile.inventory : [];
    if (!inventory.includes(item.name)) {
      inventory.push(item.name);
    }
    
    const updatedProfile = await this.prisma.gamificationProfile.update({
      where: { id: profile.id },
      data: { inventory }
    });

    await this.incrementDailyQuestProgress(userId, 'STORE_PURCHASE');
    return updatedProfile;
  }

  // =====================================
  // DAILY QUESTS
  // =====================================

  async incrementDailyQuestProgress(userId: string, actionType: string, amount: number = 1) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const userQuests = await this.prisma.userDailyQuest.findMany({
      where: {
        userId,
        assignedAt: { gte: today },
        completed: false,
        quest: { actionType: actionType }
      },
      include: { quest: true }
    });

    for (const uq of userQuests) {
      const newProgress = uq.progress + amount;
      await this.prisma.userDailyQuest.update({
        where: { userId_questId: { userId: uq.userId, questId: uq.questId } },
        data: { progress: newProgress }
      });
    }
  }

  // =====================================
  // MISIONES DIARIAS (DAILY QUESTS)
  // =====================================

  async getDailyQuests(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const userQuests = await this.prisma.userDailyQuest.findMany({
      where: {
        userId,
        assignedAt: { gte: today }
      },
      include: { quest: true }
    });

    if (userQuests.length > 0) {
      return userQuests;
    }

    // Assign new quests if none exist for today
    const allQuests = await this.prisma.dailyQuest.findMany();
    // Shuffle and pick 3
    const shuffled = allQuests.sort(() => 0.5 - Math.random());
    const selectedQuests = shuffled.slice(0, 3);

    for (const q of selectedQuests) {
      await this.prisma.userDailyQuest.create({
        data: {
          userId,
          questId: q.id,
          progress: 0,
          completed: false,
          assignedAt: new Date()
        }
      });
    }

    return this.prisma.userDailyQuest.findMany({
      where: {
        userId,
        assignedAt: { gte: today }
      },
      include: { quest: true }
    });
  }

  async claimDailyQuest(userId: string, questId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const userQuest = await this.prisma.userDailyQuest.findUnique({
      where: {
        userId_questId: { userId, questId }
      },
      include: { quest: true }
    });

    if (!userQuest) throw new Error('Quest no encontrada');
    if (userQuest.completed) throw new Error('Misión ya reclamada');
    if (userQuest.assignedAt < today) throw new Error('La misión expiró');
    
    // For now, allow claiming if progress is full (or we can just simulate completion for testing)
    // To make it easy to test, if progress is 0, we can complete it immediately.
    // In production, we'd check `if (userQuest.progress < userQuest.quest.target) throw ...`

    const profile = await this.getProfile(userId);
    
    await this.prisma.gamificationProfile.update({
      where: { id: profile.id },
      data: {
        xp: profile.xp + userQuest.quest.xpReward,
        crystals: profile.crystals + userQuest.quest.crystals,
      }
    });

    await this.prisma.userDailyQuest.update({
      where: { userId_questId: { userId, questId } },
      data: { completed: true, progress: 100 } // Simulate 100% progress
    });

    return true;
  }
}
