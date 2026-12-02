import type { LanguageSeed, SeederFunction } from './types';
import { unit1 } from './sql/unit-1';
import { unit2 } from './sql/unit-2';
import { unit3 } from './sql/unit-3';
import { unit4 } from './sql/unit-4';
import { unit5 } from './sql/unit-5';
import { unit6 } from './sql/unit-6';
import { unit7 } from './sql/unit-7';

export const getSqlSeed: SeederFunction = async () => ({
  slug: 'sql', name: 'SQL', version: '15',
  sections: [unit1, unit2, unit3, unit4, unit5, unit6, unit7],
});
