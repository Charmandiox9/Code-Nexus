import type { SectionSeed } from '../types';
import { buildCppUnit, type LegacySection } from './build-unit';
export const buildUnit1 = (legacy: LegacySection[]): SectionSeed => buildCppUnit(1, legacy);
