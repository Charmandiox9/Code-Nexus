import type { SectionSeed } from '../types';
import { buildUnit, customLesson, task, type UnitDefinition } from './unit-builder';

const bitwise = customLesson(1, 4, 'Operadores bit a bit y máscaras prácticas', 25,
  'Los operadores `&`, `|`, `^`, `~`, `<<` y `>>` operan sobre bits. Las máscaras permiten activar, consultar, alternar y limpiar banderas sin alterar los demás bits. Para evitar conversiones implícitas sorpresivas, usa tipos sin signo de ancho conocido y paréntesis alrededor de cada máscara.',
  [
    { title: 'Combinar y consultar banderas', explanation: 'Activa dos banderas y consulta una con una máscara.', code: '#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    const uint8_t A = 1u << 0, B = 1u << 2;\n    uint8_t flags = (uint8_t)(A | B);\n    printf("%u %u\\n", (unsigned)flags, (unsigned)((flags & B) != 0));\n    return 0;\n}', expectedOutput: '5 1' },
    { title: 'Alternar y limpiar bits', explanation: 'XOR alterna una bandera y AND con el complemento la limpia.', code: '#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t flags = 7u;\n    flags ^= (uint8_t)(1u << 1);\n    flags &= (uint8_t)~(1u << 0);\n    printf("%u\\n", (unsigned)flags);\n    return 0;\n}', expectedOutput: '4' },
  ],
  [
    task('c-u1-l4-ex1', 'Activar banderas con OR', 'Activa los bits 0 y 2 y muestra la máscara decimal.', 'Combina `1u << 0` y `1u << 2` con `|`.', '#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    // Construye la máscara\n    return 0;\n}', '#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t flags = (uint8_t)((1u << 0) | (1u << 2));\n    printf("%u", (unsigned)flags);\n    return 0;\n}', '5'),
    task('c-u1-l4-ex2', 'Consultar una bandera', 'Con `flags = 6`, comprueba si el bit 2 está activo e imprime 1 o 0.', 'Aplica `(flags & (1u << 2)) != 0`.', '#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t flags = 6;\n    // Consulta el bit 2\n    return 0;\n}', '#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t flags = 6;\n    printf("%d", (flags & (1u << 2)) != 0);\n    return 0;\n}', '1'),
    task('c-u1-l4-ex3', 'Alternar el bit 0', 'Alterna el bit 0 de `flags = 6` usando XOR e imprime el resultado.', 'Usa `flags ^= 1u << 0`.', '#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t flags = 6;\n    // Alterna el bit 0\n    return 0;\n}', '#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t flags = 6;\n    flags ^= (uint8_t)(1u << 0);\n    printf("%u", (unsigned)flags);\n    return 0;\n}', '7'),
    task('c-u1-l4-ex4', 'Empaquetar dos nibbles', 'Empaqueta el valor alto 9 y el bajo 5 en un byte e imprime el byte y ambos valores extraídos.', 'Desplaza el alto cuatro bits y enmascara el bajo con `0x0F`.', '#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t alto = 9, bajo = 5;\n    // Empaqueta y extrae\n    return 0;\n}', '#include <stdio.h>\n#include <stdint.h>\nint main(void) {\n    uint8_t alto = 9, bajo = 5;\n    uint8_t paquete = (uint8_t)((alto << 4) | bajo);\n    printf("%u %u %u", (unsigned)paquete, (unsigned)(paquete >> 4), (unsigned)(paquete & 0x0Fu));\n    return 0;\n}', '149 9 5'),
  ]);

const definition: UnitDefinition = {
  slug: 'fundamentos-c', previousSlug: 'c-core-protocol', title: 'Fundamentos y representación en C',
  description: 'Compila programas C11, usa tipos de ancho exacto, calcula con seguridad y manipula banderas.',
  lessons: [
    { title: 'Anatomía de un programa C11 y `printf`', xp: 15, previousTitles: ['Tu primer programa en C', 'Secuencia de Arranque: Compilador de C', 'Formatear la salida', 'Formateo de Flujo', 'Mostrar un carácter con printf', 'Diagnóstico Central'], legacy: 0 },
    { title: 'Tipos enteros exactos (`<stdint.h>`), `sizeof` y límites', xp: 20, previousTitles: ['Usar tipos de datos básicos', 'Primitivas de Datos', 'Declarar e inicializar una variable', 'Inicialización de Memoria'], legacy: 1 },
    { title: 'Operadores aritméticos, conversión de tipos y casting explícito', xp: 25, previousTitles: ['Calcular con operadores', 'ALU Aritmética'], legacy: 4 },
    { title: bitwise.title, xp: 25, previousTitles: [], custom: bitwise },
  ],
  practicalCount: 2,
  questions: [
    ['¿Qué función imprime texto en la salida estándar?', 'printf', 'malloc', 'scanf', 'sizeof'],
    ['¿Qué especificador imprime un `size_t`?', '%zu', '%d', '%s', '%p'],
    ['¿Qué ocurre con 7 / 2 si ambos operandos son int?', 'El resultado es 3', 'El resultado es 3.5', 'No compila', 'El resultado es 4'],
    ['¿Qué operador combina bits poniendo a 1 los elegidos?', '|', '&', '^', '&&'],
    ['¿Por qué se valida un límite antes de una suma con signo?', 'El desbordamiento con signo es comportamiento indefinido', 'La suma siempre devuelve cero', 'C amplía todos los enteros automáticamente', 'printf no admite enteros'],
  ],
};

export function unit1(seed: SectionSeed): SectionSeed { return buildUnit(seed, definition, 1); }
