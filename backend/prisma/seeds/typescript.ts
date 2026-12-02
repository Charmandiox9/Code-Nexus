import type { LanguageSeed, SeederFunction } from './types';
import { unit1 } from './typescript/unit-1';
import { unit2 } from './typescript/unit-2';
import { unit3 } from './typescript/unit-3';
import { unit4 } from './typescript/unit-4';
import { unit5 } from './typescript/unit-5';
import { unit6 } from './typescript/unit-6';
import { unit7 } from './typescript/unit-7';

export const getTypescriptSeed: SeederFunction = async () => {
  const seed: LanguageSeed = {
    slug: 'typescript',
    name: 'TypeScript',
    version: '7.0',
    sections: [unit1, unit2, unit3, unit4, unit5, unit6, unit7],
  };
  return seed;
};
