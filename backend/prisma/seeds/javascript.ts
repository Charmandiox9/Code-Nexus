import type { LanguageSeed, SeederFunction } from './types';
import { unit1 } from './javascript/unit-1';
import { unit2 } from './javascript/unit-2';
import { unit3 } from './javascript/unit-3';
import { unit4 } from './javascript/unit-4';
import { unit5 } from './javascript/unit-5';
import { unit6 } from './javascript/unit-6';
import { unit7 } from './javascript/unit-7';
export const getJavascriptSeed: SeederFunction = async (): Promise<LanguageSeed> => ({slug:'javascript',name:'JavaScript',version:'20.20',sections:[unit1,unit2,unit3,unit4,unit5,unit6,unit7]});
