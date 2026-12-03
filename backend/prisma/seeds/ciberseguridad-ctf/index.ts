import type { LanguageSeed } from '../types';
import { unit1 } from './unit-1';
import { unit2 } from './unit-2';
import { unit3 } from './unit-3';
import { unit4 } from './unit-4';
import { unit5 } from './unit-5';
import { unit6 } from './unit-6';
import { unit7 } from './unit-7';

export const ciberseguridadCtfSeed: LanguageSeed = {
  slug: 'ciberseguridad-ctf',
  name: 'Ciberseguridad y Hacking Ético',
  version: 'ctf-offline-python-1',
  sections: [unit1, unit2, unit3, unit4, unit5, unit6, unit7],
};

export function getCiberseguridadCtfSeed(): LanguageSeed {
  return ciberseguridadCtfSeed;
}
