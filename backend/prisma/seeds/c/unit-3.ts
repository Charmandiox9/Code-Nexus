import type { SectionSeed } from '../types';
import { buildUnit, customLesson, task, type UnitDefinition } from './unit-builder';

const preprocessor = customLesson(3, 4, 'Preprocesador, `#define`, macros seguras y guardas `#ifndef`', 30,
  'El preprocesador ejecuta directivas antes de compilar C. `#define` crea macros de objeto o función; las macros con parámetros deben parentetizar cada parámetro y el resultado para evitar errores de precedencia. `#ifndef`/`#define`/`#endif` forman guardas de inclusión para cabeceras.',
  [
    { title: 'Macro con paréntesis', explanation: 'La macro duplica el argumento sin cambiar el orden de una expresión.', code: '#include <stdio.h>\n#define DOBLE(x) ((x) * 2)\nint main(void) {\n    printf("%d\\n", DOBLE(3 + 1));\n    return 0;\n}', expectedOutput: '8' },
    { title: 'Macro de capacidad y guardas', explanation: 'Una constante del preprocesador establece el límite de un arreglo fijo.', code: '#include <stdio.h>\n#ifndef CAPACIDAD\n#define CAPACIDAD 4\n#endif\nint main(void) {\n    int datos[CAPACIDAD] = {1, 2, 3, 4};\n    printf("%d %d\\n", CAPACIDAD, datos[CAPACIDAD - 1]);\n    return 0;\n}', expectedOutput: '4 4' },
  ],
  [
    task('c-u3-l4-ex1', 'Definir una constante', 'Define `LIMITE` como 6, úsalo para dimensionar un arreglo y muestra el límite.', 'Usa una macro de objeto antes de main.', '#include <stdio.h>\n// Define LIMITE\nint main(void) {\n    int datos[LIMITE] = {0};\n    printf("%d", LIMITE + datos[0]);\n    return 0;\n}', '#include <stdio.h>\n#define LIMITE 6\nint main(void) {\n    int datos[LIMITE] = {0};\n    printf("%d", LIMITE + datos[0]);\n    return 0;\n}', '6'),
    task('c-u3-l4-ex2', 'Crear una macro de máximo', 'Define `MAXIMO(a,b)` y úsala con 4 y 9 para imprimir 9.', 'Parentetiza parámetros y expresión completa.', '#include <stdio.h>\n#define MAXIMO(a, b) /* completa la macro */\nint main(void) {\n    printf("%d", MAXIMO(4, 9));\n    return 0;\n}', '#include <stdio.h>\n#define MAXIMO(a, b) (((a) > (b)) ? (a) : (b))\nint main(void) {\n    printf("%d", MAXIMO(4, 9));\n    return 0;\n}', '9'),
    task('c-u3-l4-ex3', 'Proteger una macro de precedencia', 'Implementa `CUADRADO(x)` de modo que `CUADRADO(2 + 3)` produzca 25.', 'Escribe `((x) * (x))` y agrupa la expansión completa.', '#include <stdio.h>\n#define CUADRADO(x) /* completa la macro */\nint main(void) {\n    printf("%d", CUADRADO(2 + 3));\n    return 0;\n}', '#include <stdio.h>\n#define CUADRADO(x) ((x) * (x))\nint main(void) {\n    printf("%d", CUADRADO(2 + 3));\n    return 0;\n}', '25'),
    task('c-u3-l4-ex4', 'Aplicar una guarda de inclusión', 'Crea una macro `VERSION_API` protegida con `#ifndef`; imprime su valor 2.', 'La secuencia es `#ifndef`, `#define`, `#endif`.', '#include <stdio.h>\n// Añade la guarda y define VERSION_API como 2\nint main(void) {\n    printf("%d", VERSION_API);\n    return 0;\n}', '#include <stdio.h>\n#ifndef VERSION_API\n#define VERSION_API 2\n#endif\nint main(void) {\n    printf("%d", VERSION_API);\n    return 0;\n}', '2'),
  ]);

const definition: UnitDefinition = {
  slug: 'funciones-y-alcance-c', previousSlug: 'c-modular-functions', title: 'Funciones, alcance y preprocesador',
  description: 'Declara funciones reutilizables, comprende alcance y recursividad, y organiza constantes con el preprocesador.',
  lessons: [
    { title: 'Declaración, prototipos y definición de funciones', xp: 25, previousTitles: ['Definir y llamar una función', 'Definiciones de Subrutina', 'Devolver un resultado desde una función', 'Cargas Útiles de Retorno', 'Pasar argumentos por valor', 'Paso por Valor'], legacy: 0 },
    { title: 'Alcance local, variables `static` persistentes y duración de almacenamiento', xp: 30, previousTitles: ['Usar datos locales en una función', 'Análisis de la Pila de Llamadas'], legacy: 4 },
    { title: 'Recursividad en pila de llamadas', xp: 35, previousTitles: ['Calcular factorial con una función', 'Subrutina de Suma de Comprobación'], legacy: 5 },
    { title: preprocessor.title, xp: 30, previousTitles: [], custom: preprocessor },
  ],
  practicalCount: 2,
  questions: [
    ['¿Qué debe preceder a una llamada si la definición aparece después?', 'Un prototipo', 'Una etiqueta case', 'Un puntero nulo', 'Un bloque union'],
    ['¿Qué conserva una variable local static entre llamadas?', 'Su valor', 'La dirección de la pila anterior', 'El contenido de stdin', 'El valor del parámetro'],
    ['¿Cuál es una condición base necesaria en una función recursiva?', 'Una rama que termina las llamadas', 'Un puntero global', 'Un bucle infinito', 'Una macro variádica'],
    ['¿Qué directiva empieza una guarda de inclusión?', '#ifndef', '#include_next', '#pragma once siempre', '#define_if'],
    ['¿Por qué deben parentetizarse parámetros en una macro?', 'Para preservar la precedencia de las expresiones sustituidas', 'Para reservar memoria', 'Para convertirlos en tipos', 'Para evitar el enlazador'],
  ],
};

export function unit3(seed: SectionSeed): SectionSeed { return buildUnit(seed, definition, 3); }
