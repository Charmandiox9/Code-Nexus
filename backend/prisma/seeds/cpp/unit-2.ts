import type { SectionSeed } from '../types';
import { buildCppUnit, type LegacySection } from './build-unit';
export const buildUnit2 = (legacy: LegacySection[]): SectionSeed => buildCppUnit(2, legacy);
