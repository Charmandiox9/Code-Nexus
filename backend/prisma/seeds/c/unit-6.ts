import type { SectionSeed } from '../types';
import { buildUnit, type UnitDefinition } from './unit-builder';

const definition: UnitDefinition = {
  slug: 'estructuras-y-tipos-c', previousSlug: 'c-complex-constructs', title: 'Estructuras, uniones y enumeraciones',
  description: 'Modela registros con estructuras, accede a ellos por puntero y expresa variantes con enum y union.',
  lessons: [
    { title: 'struct, typedef e inicialización designada', xp: 35, previousTitles: ['Agrupar campos con struct', 'Esquemas Personalizados (Structs)', 'Crear un alias de tipo con typedef', 'Alias de Tipos', 'Guardar estructuras en un arreglo', 'Array de Esquemas'], legacy: 0 },
    { title: 'Punteros a struct, operador flecha y paso por const struct*', xp: 40, previousTitles: ['Acceder a campos mediante un puntero', 'Punteros a Structs', 'Actualizar una estructura desde una función', 'Actualización de Base de Datos'], legacy: 2 },
    { title: 'enum con etiquetas legibles y union etiquetada', xp: 45, previousTitles: [], legacy: 3 },
  ],
  practicalCount: 3,
  questions: [
    ['¿Qué operador accede a un miembro de una estructura por valor?', '.', '->', '*', '&'],
    ['¿Qué operador abrevia (*p).campo?', '->', '.', '::', '.*'],
    ['¿Qué aporta typedef?', 'Un alias para un tipo', 'Reserva memoria dinámica', 'Convierte struct en puntero', 'Cierra un archivo'],
    ['¿Qué patrón permite saber qué miembro de una union está activo?', 'Un enum tag separado', 'sizeof únicamente', 'Un puntero void sin tipo', 'Una variable static'],
    ['¿Qué garantiza pasar const struct* a una función lectora?', 'La función no modifica el objeto a través de ese puntero', 'El struct se copia siempre', 'El puntero no puede ser NULL', 'El objeto pasa al heap'],
  ],
};

export function unit6(seed: SectionSeed): SectionSeed { return buildUnit(seed, definition, 6); }
