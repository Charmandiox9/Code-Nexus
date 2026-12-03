import { Prisma, PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import * as dotenv from 'dotenv';
import { getPythonSeed } from './seeds/python';
import { getJavascriptSeed } from './seeds/javascript';
import { getTypescriptSeed } from './seeds/typescript';
import { getRustSeed } from './seeds/rust';
import { getCSeed } from './seeds/c';
import { getCppSeed } from './seeds/cpp';
import { getJavaSeed } from './seeds/java';
import { getSqlSeed } from './seeds/sql';
import { getHtmlSeed } from './seeds/html';
import { getCssSeed } from './seeds/css';
import { getGoSeed } from './seeds/go';
import { getPythonScientificSeed } from './seeds/python-cientifico';
import { seedDailyQuests } from './seeds/quests';
import { seedRewards } from './seeds/rewards';
import { getStoreSeed } from './seeds/store';
import {
  ConceptSeed,
  HiddenValidation,
  LanguageSeed,
  CurriculumTranslationSeed,
  LessonContent,
  LessonSeed,
  SeederFunction,
} from './seeds/types';

dotenv.config();
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const SEEDER_MAP: Record<string, SeederFunction> = {
  python: getPythonSeed,
  javascript: getJavascriptSeed,
  typescript: getTypescriptSeed,
  rust: getRustSeed,
  c: getCSeed,
  cpp: getCppSeed,
  java: getJavaSeed,
  sql: getSqlSeed,
  html: async () => getHtmlSeed(),
  css: async () => getCssSeed(),
  go: async () => getGoSeed(),
  'python-cientifico': getPythonScientificSeed,
  'express-node': async () => require('./seeds/express-node').expressNodeSeed,
  'ciberseguridad-ctf': async () => require('./seeds/ciberseguridad-ctf').getCiberseguridadCtfSeed(),
};

function loadEnglishTranslation(slug: string): CurriculumTranslationSeed | undefined {
  try {
    const loaded = require(`./seeds/translations/en/${slug}`) as {
      englishTranslation?: CurriculumTranslationSeed;
    };
    return loaded.englishTranslation;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'MODULE_NOT_FOUND') return undefined;
    throw error;
  }
}

type PracticalItemWithSolution = {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  initialCode: string;
  expectedOutput: string;
  previewHtml?: string;
  referenceSolution: string;
  mustContain?: string[];
  mustNotContain?: string[];
  hiddenValidation?: HiddenValidation;
};

function cloneHiddenValidation(
  hiddenValidation?: HiddenValidation,
): HiddenValidation | undefined {
  if (!hiddenValidation) return undefined;
  return {
    ...(hiddenValidation.prefixCode !== undefined
      ? { prefixCode: hiddenValidation.prefixCode }
      : {}),
    ...(hiddenValidation.sampleHarness !== undefined
      ? { sampleHarness: hiddenValidation.sampleHarness }
      : {}),
    ...(hiddenValidation.hiddenHarness !== undefined ? { hiddenHarness: hiddenValidation.hiddenHarness } : {}),
    ...(hiddenValidation.hiddenExpectedOutput !== undefined ? { hiddenExpectedOutput: hiddenValidation.hiddenExpectedOutput } : {}),
    ...(hiddenValidation.domChecks ? { domChecks: hiddenValidation.domChecks.map((check) => ({ ...check, attr: check.attr ? { ...check.attr } : undefined, attrIncludes: check.attrIncludes ? { ...check.attrIncludes } : undefined })) } : {}),
    ...(hiddenValidation.cssChecks ? { cssChecks: hiddenValidation.cssChecks.map((check) => ({ ...check })) } : {}),
    ...(hiddenValidation.requireArtifact !== undefined ? { requireArtifact: hiddenValidation.requireArtifact } : {}),
    ...(hiddenValidation.ctfMode !== undefined ? { ctfMode: hiddenValidation.ctfMode } : {}),
    ...(hiddenValidation.expectedFlag !== undefined ? { expectedFlag: hiddenValidation.expectedFlag } : {}),
    ...(hiddenValidation.labFiles !== undefined ? { labFiles: { ...hiddenValidation.labFiles } } : {}),
    ...(hiddenValidation.probeRequest !== undefined ? { probeRequest: { ...hiddenValidation.probeRequest, headers: hiddenValidation.probeRequest.headers?.map((header) => ({ ...header })) } } : {}),
  };
}

function sanitizePracticalItem<T extends PracticalItemWithSolution>(
  item: T,
): Omit<T, 'referenceSolution'> {
  const {
    referenceSolution: _stripped,
    hiddenValidation,
    mustContain,
    mustNotContain,
    ...rest
  } = item;

  return {
    ...rest,
    ...(mustContain !== undefined ? { mustContain: [...mustContain] } : {}),
    ...(mustNotContain !== undefined ? { mustNotContain: [...mustNotContain] } : {}),
    ...(hiddenValidation !== undefined
      ? { hiddenValidation: cloneHiddenValidation(hiddenValidation) }
      : {}),
  } as Omit<T, 'referenceSolution'>;
}

function sanitizeLessonContent(content: LessonContent): Record<string, unknown> {
  const rawExercises = content.exercises ?? [];
  const exercises =
    content.exercises !== undefined
      ? rawExercises.map((exercise) => sanitizePracticalItem(exercise))
      : undefined;
  const examples = content.examples?.map((example) => ({ ...example }));
  const quizOptions = content.quizOptions ? [...content.quizOptions] : undefined;

  const firstExercise = exercises && exercises.length > 0 ? exercises[0] : undefined;
  const firstRawExercise =
    rawExercises.length > 0 ? rawExercises[0] : undefined;

  const hiddenValidation = firstRawExercise
    ? cloneHiddenValidation(content.hiddenValidation ?? firstRawExercise.hiddenValidation)
    : cloneHiddenValidation(content.hiddenValidation);

  return {
    ...(content.theory !== undefined ? { theory: content.theory } : {}),
    ...(content.context !== undefined ? { context: content.context } : {}),
    ...(content.comparison !== undefined ? { comparison: content.comparison } : {}),
    ...(content.previewHtml !== undefined ? { previewHtml: content.previewHtml } : {}),
    instructions: firstExercise
      ? content.instructions || firstExercise.prompt
      : content.instructions,
    initialCode: firstExercise ? firstExercise.initialCode : content.initialCode,
    ...(firstExercise
      ? { expectedOutput: firstExercise.expectedOutput }
      : content.expectedOutput !== undefined
        ? { expectedOutput: content.expectedOutput }
        : {}),
    ...(hiddenValidation !== undefined ? { hiddenValidation } : {}),
    ...(examples !== undefined ? { examples } : {}),
    ...(exercises !== undefined ? { exercises } : {}),
    ...(quizOptions !== undefined ? { quizOptions } : {}),
    ...(content.correctOptionIndex !== undefined
      ? { correctOptionIndex: content.correctOptionIndex }
      : {}),
  };
}

async function findExistingConcept(
  languageSlug: string,
  concept: ConceptSeed,
  activeConceptIds: string[],
) {
  const excludeFilter =
    activeConceptIds.length > 0 ? { id: { notIn: activeConceptIds } } : {};
  const targetSlug = `${languageSlug}-${concept.slug}`;

  const current = await prisma.concept.findFirst({
    where: { slug: targetSlug, ...excludeFilter },
  });
  if (current) return current;

  if (concept.previousSlugs?.length) {
    const candidates = Array.from(
      new Set([
        ...concept.previousSlugs.map((s) => `${languageSlug}-${s}`),
        ...concept.previousSlugs,
      ]),
    );
    return prisma.concept.findFirst({
      where: {
        slug: { in: candidates },
        ...excludeFilter,
      },
      orderBy: { orderIndex: 'asc' },
    });
  }

  return null;
}

async function findExistingLesson(
  languageId: string,
  conceptId: string,
  lesson: LessonSeed,
  activeLessonIds: string[],
) {
  const excludeFilter =
    activeLessonIds.length > 0 ? { id: { notIn: activeLessonIds } } : {};
  const previousTitles = Array.from(
    new Set(
      [lesson.previousTitle, ...(lesson.previousTitles ?? [])].filter(
        (title): title is string => Boolean(title),
      ),
    ),
  );

  const inCurrentConcept = await prisma.lesson.findFirst({
    where: { languageId, conceptId, title: lesson.title, ...excludeFilter },
  });
  if (inCurrentConcept) return inCurrentConcept;

  if (previousTitles.length > 0) {
    const previousInCurrentConcept = await prisma.lesson.findFirst({
      where: {
        languageId,
        conceptId,
        title: { in: previousTitles },
        ...excludeFilter,
      },
    });
    if (previousInCurrentConcept) return previousInCurrentConcept;

    const previousInLanguage = await prisma.lesson.findFirst({
      where: {
        languageId,
        title: { in: previousTitles },
        ...excludeFilter,
      },
    });
    if (previousInLanguage) return previousInLanguage;
  }

  return prisma.lesson.findFirst({
    where: { languageId, title: lesson.title, ...excludeFilter },
  });
}

async function main() {
  console.log('🌱 Sincronizando el currículo de CodeNexus...');

  // Reconciliar contenido por slug/título para conservar IDs y el progreso asociado.
  // Las lecciones y conceptos obsoletos se archivan (isArchived: true) sin borrar progreso.
  const requestedLangs = (process.env.SEED_LANGS ?? '')
    .split(',')
    .map((slug) => slug.trim().toLowerCase())
    .filter(Boolean);

  const selectedSeeders: Array<[string, SeederFunction]> =
    requestedLangs.length > 0
      ? requestedLangs.map((slug) => {
          const seeder = SEEDER_MAP[slug];
          if (!seeder) {
            throw new Error(`Unknown SEED_LANGS slug: "${slug}"`);
          }
          return [slug, seeder];
        })
      : Object.entries(SEEDER_MAP);

  for (const [slug, seeder] of selectedSeeders) {
    try {
      const langData: LanguageSeed = await seeder(prisma);
      const englishTranslation = loadEnglishTranslation(langData.slug);
      console.log(`\n🚀 Poblando lenguaje: ${langData.name}...`);

      // 1. Crear o actualizar lenguaje por slug estable.
      const language = await prisma.language.upsert({
        where: { slug: langData.slug },
        update: {
          name: langData.name,
          version: langData.version,
          ...(englishTranslation?.language ? { translations: { en: englishTranslation.language } as Prisma.InputJsonValue } : {}),
        },
        create: {
          slug: langData.slug,
          name: langData.name,
          version: langData.version,
          ...(englishTranslation?.language ? { translations: { en: englishTranslation.language } as Prisma.InputJsonValue } : {}),
        },
      });

      let totalLessons = 0;
      const activeConceptIds: string[] = [];
      const activeLessonIds: string[] = [];

      // 2. Iterar por cada sección (Concepto)
      for (const section of langData.sections) {
        const sectionTranslation = englishTranslation?.sections[section.concept.slug];
        const targetSlug = `${langData.slug}-${section.concept.slug}`;
        const existingConcept = await findExistingConcept(
          langData.slug,
          section.concept,
          activeConceptIds,
        );

        let concept;
        if (existingConcept) {
          const canUpdateSlug =
            existingConcept.slug === targetSlug ||
            (await prisma.concept.findUnique({ where: { slug: targetSlug } })) === null;

          concept = await prisma.concept.update({
            where: { id: existingConcept.id },
            data: {
              ...(canUpdateSlug ? { slug: targetSlug } : {}),
              title: section.concept.title,
              description: section.concept.description,
              ...(sectionTranslation ? { translations: { en: { title: sectionTranslation.title, description: sectionTranslation.description } } as Prisma.InputJsonValue } : {}),
              orderIndex: section.concept.orderIndex,
              isArchived: false,
            },
          });
        } else {
          concept = await prisma.concept.create({
            data: {
              slug: targetSlug,
              title: section.concept.title,
              description: section.concept.description,
              ...(sectionTranslation ? { translations: { en: { title: sectionTranslation.title, description: sectionTranslation.description } } as Prisma.InputJsonValue } : {}),
              orderIndex: section.concept.orderIndex,
              isArchived: false,
            },
          });
        }
        activeConceptIds.push(concept.id);

        // 3. Actualizar lecciones existentes conservando su ID, o crear las nuevas.
        for (const [lessonIndex, lesson] of section.lessons.entries()) {
          const current = await findExistingLesson(
            language.id,
            concept.id,
            lesson,
            activeLessonIds,
          );
          const sanitizedContent = sanitizeLessonContent(lesson.content);
          const lessonTranslation = sectionTranslation?.lessons?.[lesson.title];
          const data = {
            conceptId: concept.id,
            languageId: language.id,
            title: lesson.title,
            type: lesson.type,
            xpReward: lesson.xpReward,
            orderIndex: lessonIndex + 1,
            isArchived: false,
            content: sanitizedContent as Prisma.InputJsonValue,
            ...(lessonTranslation ? { translations: { en: lessonTranslation } as unknown as Prisma.InputJsonValue } : {}),
          };

          const savedLesson = current
            ? await prisma.lesson.update({ where: { id: current.id }, data })
            : await prisma.lesson.create({ data });

          activeLessonIds.push(savedLesson.id);
          totalLessons++;
        }

        // 4. Sincronizar el examen de unidad si la sección define uno.
        if (section.exam) {
          const sanitizedTasks = section.exam.practicalTasks.map((task) =>
            sanitizePracticalItem(task),
          );
          const sanitizedTheory = section.exam.theoryQuestions.map((question) => ({
            ...question,
            options: [...question.options],
          }));
          const examTranslation = sectionTranslation?.exam;

          await prisma.unitExam.upsert({
            where: { conceptId: concept.id },
            update: {
              languageId: language.id,
              title: section.exam.title,
              description: section.exam.description,
              passingScore: section.exam.passingScore ?? 70,
              xpReward: section.exam.xpReward ?? 100,
              theoryQuestions: sanitizedTheory as unknown as Prisma.InputJsonValue,
              practicalTasks: sanitizedTasks as unknown as Prisma.InputJsonValue,
              ...(examTranslation ? { translations: { en: examTranslation } as unknown as Prisma.InputJsonValue } : {}),
            },
            create: {
              conceptId: concept.id,
              languageId: language.id,
              title: section.exam.title,
              description: section.exam.description,
              passingScore: section.exam.passingScore ?? 70,
              xpReward: section.exam.xpReward ?? 100,
              theoryQuestions: sanitizedTheory as unknown as Prisma.InputJsonValue,
              practicalTasks: sanitizedTasks as unknown as Prisma.InputJsonValue,
              ...(examTranslation ? { translations: { en: examTranslation } as unknown as Prisma.InputJsonValue } : {}),
            },
          });
        }
      }

      // 5. Archivar suavemente lecciones y conceptos obsoletos sin borrar progreso.
      await prisma.lesson.updateMany({
        where: {
          languageId: language.id,
          id: { notIn: activeLessonIds },
        },
        data: { isArchived: true },
      });

      await prisma.concept.updateMany({
        where: {
          slug: { startsWith: `${langData.slug}-` },
          id: { notIn: activeConceptIds },
        },
        data: { isArchived: true },
      });

      console.log(`✅ ${langData.name} completado. Total de lecciones/misiones: ${totalLessons}`);
    } catch (e) {
      console.error(`❌ Error al ejecutar el seeder de "${slug}":`, e);
      process.exitCode = 1;
      throw e;
    }
  }

  // Ejecutar el poblador de Misiones Diarias
  await seedDailyQuests(prisma);

  // Ejecutar el poblador de Recompensas (Logros y Títulos)
  await seedRewards(prisma);

  // Ejecutar el poblador de la Tienda
  await getStoreSeed(prisma);

  console.log('\n✨ Sincronización del currículo completada.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
