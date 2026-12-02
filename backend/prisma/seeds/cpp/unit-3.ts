import type { SectionSeed } from '../types';
import { buildCppUnit, type LegacySection } from './build-unit';
export const buildUnit3 = (legacy: LegacySection[]): SectionSeed => buildCppUnit(3, legacy);
