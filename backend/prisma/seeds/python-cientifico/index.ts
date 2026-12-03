import type { LanguageSeed, SeederFunction } from '../types';
import { unit1 } from './unit-1';
import { unit2 } from './unit-2';
import { unit3 } from './unit-3';
import { unit4 } from './unit-4';
import { unit5 } from './unit-5';
import { unit6 } from './unit-6';
import { unit7 } from './unit-7';

export const getPythonScientificSeed: SeederFunction = async (): Promise<LanguageSeed> => ({
  slug: 'python-cientifico',
  name: 'Programación Científica con Python',
  version: '3.11 + NumPy 2 / Pandas / SciPy / Matplotlib',
  sections: [unit1, unit2, unit3, unit4, unit5, unit6, unit7],
});
