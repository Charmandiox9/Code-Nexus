import type { LanguageSeed, SeederFunction } from './types';
import { unit1 } from './rust/unit-1';
import { unit2 } from './rust/unit-2';
import { unit3 } from './rust/unit-3';
import { unit4 } from './rust/unit-4';
import { unit5 } from './rust/unit-5';
import { unit6 } from './rust/unit-6';
import { unit7 } from './rust/unit-7';

/** Curriculum seed assembled from the seven reviewed, modular unit definitions. */
export const getRustSeed: SeederFunction = async (_prisma) => {
  const seed: LanguageSeed = {
    slug: 'rust',
    name: 'Rust',
    version: '1.77',
    sections: [unit1, unit2, unit3, unit4, unit5, unit6, unit7],
  };
  return seed;
};
