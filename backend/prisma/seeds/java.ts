import type { LanguageSeed, SeederFunction } from './types';
import { unit1 } from './java/unit-1';
import { unit2 } from './java/unit-2';
import { unit3 } from './java/unit-3';
import { unit4 } from './java/unit-4';
import { unit5 } from './java/unit-5';
import { unit6 } from './java/unit-6';
import { unit7 } from './java/unit-7';

export const getJavaSeed: SeederFunction = async () => {
  const seed: LanguageSeed = {
    slug: 'java',
    name: 'Java',
    version: '21',
    sections: [unit1, unit2, unit3, unit4, unit5, unit6, unit7],
  };
  return seed;
};
