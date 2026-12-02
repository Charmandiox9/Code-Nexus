import type { LanguageSeed, SeederFunction } from './types';
import { getLegacyCppSeed } from './cpp/legacy';
import { buildUnit1 } from './cpp/unit-1';
import { buildUnit2 } from './cpp/unit-2';
import { buildUnit3 } from './cpp/unit-3';
import { buildUnit4 } from './cpp/unit-4';
import { buildUnit5 } from './cpp/unit-5';
import { buildUnit6 } from './cpp/unit-6';
import { buildUnit7 } from './cpp/unit-7';

export const getCppSeed: SeederFunction = async (prisma) => {
  const legacy = await getLegacyCppSeed(prisma);
  const sections = [
    buildUnit1(legacy.sections), buildUnit2(legacy.sections), buildUnit3(legacy.sections),
    buildUnit4(legacy.sections), buildUnit5(legacy.sections), buildUnit6(legacy.sections),
    buildUnit7(legacy.sections),
  ];
  const seed: LanguageSeed = { slug:'cpp', name:'C++', version:'17', sections };
  return seed;
};
