import type { SectionSeed } from '../types';
import { buildUnit, customLesson, task, type UnitDefinition } from './unit-builder';

const rawMemory = customLesson(5, 5, 'Memoria cruda: memcpy, memmove, memset y void*', 45,
  'memcpy copia bytes entre regiones no solapadas; memmove admite solapamiento; memset escribe un byte repetido. Los tres reciben direcciones como void* y tamaños size_t. Convierte a un tipo concreto antes de leer y respeta los límites de ambos objetos.',
  [
    { title: 'Copiar arreglo con memcpy', explanation: 'Copia elementos de un arreglo a otro bloque del mismo tamaño.', code: '#include <stdio.h>\n#include <string.h>\nint main(void) { int origen[] = {2,4,6}; int copia[3] = {0}; memcpy(copia, origen, sizeof origen); printf("%d %d %d\\n", copia[0], copia[1], copia[2]); return 0; }', expectedOutput: '2 4 6' },
    { title: 'Mover bytes solapados', explanation: 'memmove permite que origen y destino se solapen.', code: '#include <stdio.h>\n#include <string.h>\nint main(void) { char texto[6] = "ABCD"; memmove(texto + 1, texto, 5); printf("%s\\n", texto); return 0; }', expectedOutput: 'AABCD' },
  ],
  [
    task('c-u5-l5-ex1', 'Copiar bytes con memcpy', 'Copia {3, 6, 9} a otro arreglo con memcpy e imprime el segundo elemento.', 'El tamaño en bytes es sizeof origen.', '#include <stdio.h>\n#include <string.h>\nint main(void) { int origen[3]={3,6,9}, destino[3]={0}; /* copia */ return 0; }', '#include <stdio.h>\n#include <string.h>\nint main(void) { int origen[3]={3,6,9}, destino[3]={0}; memcpy(destino,origen,sizeof origen); printf("%d",destino[1]); return 0; }', '6'),
    task('c-u5-l5-ex2', 'Mover una región solapada', 'Desplaza ABCD una posición a la derecha con memmove e imprime AABCD.', 'Origen y destino se solapan; usa memmove.', '#include <stdio.h>\n#include <string.h>\nint main(void) { char texto[6]="ABCD"; /* desplaza */ return 0; }', '#include <stdio.h>\n#include <string.h>\nint main(void) { char texto[6]="ABCD"; memmove(texto+1,texto,5); printf("%s",texto); return 0; }', 'AABCD'),
    task('c-u5-l5-ex3', 'Inicializar bytes con memset', 'Pon en cero los cuatro bytes de un arreglo unsigned char e imprime su suma.', 'memset recibe un tamaño en bytes.', '#include <stdio.h>\n#include <string.h>\nint main(void) { unsigned char bytes[4]={1,2,3,4}; /* limpia y suma */ return 0; }', '#include <stdio.h>\n#include <string.h>\nint main(void) { unsigned char bytes[4]={1,2,3,4}; memset(bytes,0,sizeof bytes); printf("%u",(unsigned)(bytes[0]+bytes[1]+bytes[2]+bytes[3])); return 0; }', '0'),
    task('c-u5-l5-ex4', 'Leer un objeto desde void*', 'Guarda la dirección de un int en void*, conviértelo al tipo adecuado y muestra su valor.', 'Convierte a const int* antes de desreferenciar.', '#include <stdio.h>\nint main(void) { int valor=42; void *datos=&valor; /* convierte y muestra */ return 0; }', '#include <stdio.h>\nint main(void) { int valor=42; void *datos=&valor; printf("%d",*(const int *)datos); return 0; }', '42'),
  ]);

const definition: UnitDefinition = {
  slug: 'arreglos-y-cadenas-c', previousSlug: 'c-data-blocks', title: 'Arreglos y cadenas terminadas en cero',
  description: 'Recorre arreglos con límites explícitos, manipula cadenas seguras y trabaja con memoria contigua.',
  lessons: [
    { title: 'Arreglos contiguos, decaimiento a puntero y paso explícito de longitud (size_t n)', xp: 30, previousTitles: ['Declarar y consultar un arreglo', 'Memoria Contigua', 'Recorrer un arreglo con for', 'Recorrido de Array', 'Mantener los accesos dentro del arreglo', 'Desbordamiento de Búfer'], legacy: 0 },
    { title: "Cadenas estilo C (char[], terminador nulo '\\0', ctype.h)", xp: 35, previousTitles: ['Representar texto con una cadena de C', 'Arrays Terminados en Nulo', 'Actualizar un carácter de la cadena', 'Descifrado de Código'], legacy: 1 },
    { title: 'Manipulación segura con string.h y snprintf', xp: 40, previousTitles: [], legacy: 2 },
    { title: 'Matrices bidimensionales y recorrido por filas', xp: 40, previousTitles: [], legacy: 4 },
    { title: rawMemory.title, xp: 45, previousTitles: [], custom: rawMemory },
  ],
  practicalCount: 2,
  questions: [
    ['¿Cuál es el primer índice válido de un arreglo C?', '0', '1', '-1', 'El tamaño'],
    ['¿Qué byte termina una cadena C?', 'El carácter nulo', 'El espacio', 'El salto de línea', 'EOF'],
    ['¿Qué se debe hacer para conocer el tamaño de un arreglo recibido como parámetro?', 'Pasar la longitud explícitamente', 'Usar sizeof del puntero', 'Leer hasta salir de memoria', 'Usar un índice negativo'],
    ['¿Qué función admite rangos de memoria solapados?', 'memmove', 'memcpy', 'strcpy', 'qsort'],
    ['¿Qué debe hacerse antes de leer un void*?', 'Convertirlo al tipo de puntero adecuado', 'Liberarlo', 'Sumarle uno', 'Imprimirlo como entero'],
    ['¿Qué hace memset con un arreglo de int si se usa con valor 1?', 'Repite el byte 1 en la memoria', 'Asigna el entero 1 a cada elemento', 'Duplica el arreglo', 'Lo libera'],
  ],
};

export function unit5(seed: SectionSeed): SectionSeed { return buildUnit(seed, definition, 5); }
