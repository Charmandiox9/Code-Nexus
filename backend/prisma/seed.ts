import { PrismaClient } from '@prisma/client';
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
import { seedDailyQuests } from './seeds/quests';
import { seedRewards } from './seeds/rewards';
import { getStoreSeed } from './seeds/store';
import { LanguageSeed } from './seeds/types';

dotenv.config();
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Sincronizando el currículo de CodeNexus...');

  // Reconciliar contenido por slug/título para conservar IDs y el progreso asociado.
  // El seed no borra cursos: los retiros/fusiones requieren una migración explícita.

  const seeders = [
    getPythonSeed,
    getJavascriptSeed,
    getTypescriptSeed,
    getRustSeed,
    getCSeed,
    getCppSeed,
    getJavaSeed,
    getSqlSeed,
  ];

  for (const seeder of seeders) {
    try {
      const langData: LanguageSeed = await seeder(prisma);
      console.log(`\n🚀 Poblando lenguaje: ${langData.name}...`);

      // 1. Crear o actualizar lenguaje por slug estable.
      const language = await prisma.language.upsert({
        where: { slug: langData.slug },
        update: { name: langData.name, version: langData.version },
        create: { slug: langData.slug, name: langData.name, version: langData.version },
      });

      let totalLessons = 0;

      // 2. Iterar por cada sección (Concepto)
      for (const section of langData.sections) {
        const conceptSlug = `${langData.slug}-${section.concept.slug}`;
        // 2. Crear o actualizar concepto por slug estable.
        const concept = await prisma.concept.upsert({
          where: { slug: conceptSlug },
          update: {
            title: section.concept.title,
            description: section.concept.description,
            orderIndex: section.concept.orderIndex,
          },
          create: {
            slug: conceptSlug,
            title: section.concept.title,
            description: section.concept.description,
            orderIndex: section.concept.orderIndex,
          },
        });

        // 3. Actualizar lecciones existentes conservando su ID, o crear las nuevas.
        for (const [lessonIndex, lesson] of section.lessons.entries()) {
          const previousInCurrentConcept = lesson.previousTitle
            ? await prisma.lesson.findFirst({ where: { languageId: language.id, conceptId: concept.id, title: lesson.previousTitle } })
            : null;
          const previousTitleMatch = previousInCurrentConcept ?? (lesson.previousTitle
            ? await prisma.lesson.findFirst({ where: { languageId: language.id, title: lesson.previousTitle } })
            : null);
          const inCurrentConcept = previousTitleMatch ?? await prisma.lesson.findFirst({
            where: { languageId: language.id, conceptId: concept.id, title: lesson.title },
          });
          const current = inCurrentConcept ?? await prisma.lesson.findFirst({
            where: { languageId: language.id, title: lesson.title },
          });
          const data = {
            conceptId: concept.id,
            languageId: language.id,
            title: lesson.title,
            type: lesson.type,
            xpReward: lesson.xpReward,
            orderIndex: lessonIndex + 1,
            // Prisma expects a valid JSON input
            content: lesson.content as any,
          };
          if (current) await prisma.lesson.update({ where: { id: current.id }, data });
          else await prisma.lesson.create({ data });
          totalLessons++;
        }
      }
      console.log(`✅ ${langData.name} completado. Total de lecciones/misiones: ${totalLessons}`);
    } catch (e) {
      console.error(`⚠️ Error al ejecutar un seeder o puede que aún no esté implementado:`, e);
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
