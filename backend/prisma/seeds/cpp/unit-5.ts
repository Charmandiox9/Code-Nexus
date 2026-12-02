import type { SectionSeed } from '../types';
import { buildCppUnit, type LegacySection } from './build-unit';
export const buildUnit5 = (legacy: LegacySection[]): SectionSeed => buildCppUnit(5, legacy);
