import type { SectionSeed } from '../types';
import { buildCppUnit, type LegacySection } from './build-unit';
export const buildUnit7 = (legacy: LegacySection[]): SectionSeed => buildCppUnit(7, legacy);
