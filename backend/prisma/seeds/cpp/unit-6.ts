import type { SectionSeed } from '../types';
import { buildCppUnit, type LegacySection } from './build-unit';
export const buildUnit6 = (legacy: LegacySection[]): SectionSeed => buildCppUnit(6, legacy);
