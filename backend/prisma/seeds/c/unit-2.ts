import type { SectionSeed } from '../types';
import { buildUnit, type UnitDefinition } from './unit-builder';

const definition: UnitDefinition = {
  slug: 'control-de-flujo-c', previousSlug: 'c-logic-gates', title: 'Control de flujo estructurado',
  description: 'Elige ramas con condiciones y switch, y repite operaciones con bucles bien delimitados.',
  lessons: [
    { title: 'Condicionales `if`, `else if`, `else` y expresiones relacionales/lógicas', xp: 20, previousTitles: ['Elegir qué ejecutar con if y else', 'Bifurcación Condicional'], legacy: 0 },
    { title: 'Selección múltiple `switch`, `case`, `default` y el rol crítico de `break`', xp: 25, previousTitles: ['Elegir una opción con switch', 'Matrices Switch'], legacy: 1 },
    { title: 'Bucles `for`, `while`, `do-while`, `break` y `continue`', xp: 30, previousTitles: ['Repetir mientras se cumpla una condición', 'Bucles While', 'Recorrer valores con for', 'Iteradores For', 'Controlar un bucle con break', 'Interrupciones de Bucle', 'Recorrer múltiplos con un bucle', 'Descifra el Código de Acceso'], legacy: 2 },
  ],
  practicalCount: 2,
  questions: [
    ['¿Qué valor de una condición C se interpreta como falso?', '0', 'Cualquier valor distinto de cero', 'Solo -1', 'Solo NULL'],
    ['¿Qué evita continuar a la siguiente etiqueta case?', 'break', 'continue', 'sizeof', 'default'],
    ['¿Qué bucle evalúa su condición después de ejecutar el cuerpo?', 'do-while', 'while', 'for', 'switch'],
    ['¿Qué hace continue dentro de un bucle?', 'Salta al siguiente ciclo', 'Termina el programa', 'Sale de todos los bucles', 'Reinicia main'],
    ['¿Qué sección se ejecuta cuando ningún case coincide?', 'default', 'break', 'else if', 'continue'],
  ],
};

export function unit2(seed: SectionSeed): SectionSeed { return buildUnit(seed, definition, 2); }
