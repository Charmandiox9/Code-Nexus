import type { LanguageSeed, SeederFunction } from './types';
import { getLegacyCSeed } from './c/legacy';
import { unit1 } from './c/unit-1';
import { unit2 } from './c/unit-2';
import { unit3 } from './c/unit-3';
import { unit4 } from './c/unit-4';
import { unit5 } from './c/unit-5';
import { unit6 } from './c/unit-6';
import { unit7 } from './c/unit-7';

/** Assemble the reviewed seven-unit C11 curriculum while preserving legacy lesson rows. */
export const getCSeed: SeederFunction = async (prisma): Promise<LanguageSeed> => {
  const legacy = await getLegacyCSeed(prisma);
  const sections = [
    unit1(legacy.sections[0]),
    unit2(legacy.sections[1]),
    unit3(legacy.sections[4]),
    unit4(legacy.sections[2]),
    unit5(legacy.sections[3]),
    unit6(legacy.sections[5]),
    unit7(legacy.sections[6]),
  ];
  return { slug: 'c', name: 'C', version: '11', sections };
};
