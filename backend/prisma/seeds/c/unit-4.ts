import type { SectionSeed } from '../types';
import { buildUnit, customLesson, task, type UnitDefinition } from './unit-builder';

const callbacks = customLesson(4, 4, 'Punteros a función, callbacks y `qsort` básico', 40,
  'Un puntero a función guarda la dirección de una función compatible con su firma. Los callbacks permiten pasar ese comportamiento como argumento. `qsort` recibe un comparador que devuelve un entero negativo, cero o positivo; su callback compara dos elementos mediante `const void*`.',
  [
    { title: 'Invocar una función por puntero', explanation: 'El tipo del puntero coincide con la firma de la función.', code: '#include <stdio.h>\nint sumar(int a, int b) { return a + b; }\nint main(void) {\n    int (*operar)(int, int) = sumar;\n    printf("%d\\n", operar(4, 5));\n    return 0;\n}', expectedOutput: '9' },
    { title: 'Ordenar con qsort', explanation: 'El comparador ordena enteros ascendentes sin conversiones no portables.', code: '#include <stdio.h>\n#include <stdlib.h>\nint comparar(const void *a, const void *b) {\n    int x = *(const int *)a, y = *(const int *)b;\n    return (x > y) - (x < y);\n}\nint main(void) {\n    int datos[] = {7, 2, 5};\n    qsort(datos, 3, sizeof datos[0], comparar);\n    printf("%d %d %d\\n", datos[0], datos[1], datos[2]);\n    return 0;\n}', expectedOutput: '2 5 7' },
  ],
  [
    task('c-u4-l4-ex1', 'Usar un callback de suma', 'Guarda `sumar` en un puntero a función y calcula 3 + 4.', 'Declara el puntero con retorno y parámetros int.', '#include <stdio.h>\nint sumar(int a, int b) { return a + b; }\nint main(void) {\n    // Declara y usa el puntero\n    return 0;\n}', '#include <stdio.h>\nint sumar(int a, int b) { return a + b; }\nint main(void) {\n    int (*fn)(int, int) = sumar;\n    printf("%d", fn(3, 4));\n    return 0;\n}', '7'),
    task('c-u4-l4-ex2', 'Seleccionar una operación', 'Usa un callback para multiplicar 6 por 7 e imprime 42.', 'La firma del callback devuelve int y acepta dos int.', '#include <stdio.h>\nint multiplicar(int a, int b) { return a * b; }\nint main(void) {\n    // Usa un puntero compatible\n    return 0;\n}', '#include <stdio.h>\nint multiplicar(int a, int b) { return a * b; }\nint main(void) {\n    int (*operar)(int, int) = multiplicar;\n    printf("%d", operar(6, 7));\n    return 0;\n}', '42'),
    task('c-u4-l4-ex3', 'Ordenar con qsort', 'Ordena `{9, 1, 4}` de menor a mayor y muestra los tres valores.', 'El comparador devuelve `(x > y) - (x < y)`.', '#include <stdio.h>\n#include <stdlib.h>\nint comparar(const void *a, const void *b) {\n    // Compara los enteros apuntados\n    return 0;\n}\nint main(void) {\n    int datos[] = {9, 1, 4};\n    // Llama qsort\n    return 0;\n}', '#include <stdio.h>\n#include <stdlib.h>\nint comparar(const void *a, const void *b) {\n    int x = *(const int *)a, y = *(const int *)b;\n    return (x > y) - (x < y);\n}\nint main(void) {\n    int datos[] = {9, 1, 4};\n    qsort(datos, 3, sizeof datos[0], comparar);\n    printf("%d %d %d", datos[0], datos[1], datos[2]);\n    return 0;\n}', '1 4 9'),
    task('c-u4-l4-ex4', 'Combinar filtro callback y orden', 'Ordena `{8, 3, 6}` con qsort y muestra el menor valor.', 'Reutiliza el comparador seguro y consulta el índice 0.', '#include <stdio.h>\n#include <stdlib.h>\nint comparar(const void *a, const void *b) {\n    int x = *(const int *)a, y = *(const int *)b;\n    return (x > y) - (x < y);\n}\nint main(void) {\n    int datos[] = {8, 3, 6};\n    // Ordena y muestra el mínimo\n    return 0;\n}', '#include <stdio.h>\n#include <stdlib.h>\nint comparar(const void *a, const void *b) {\n    int x = *(const int *)a, y = *(const int *)b;\n    return (x > y) - (x < y);\n}\nint main(void) {\n    int datos[] = {8, 3, 6};\n    qsort(datos, 3, sizeof datos[0], comparar);\n    printf("%d", datos[0]);\n    return 0;\n}', '3'),
  ]);

const definition: UnitDefinition = {
  slug: 'punteros-en-c', previousSlug: 'c-memory-pointers', title: 'Punteros y aritmética de direcciones',
  description: 'Lee direcciones de forma segura, modifica valores mediante punteros y usa callbacks tipados.',
  lessons: [
    { title: 'Direcciones de memoria (`&`), punteros (`*`) y puntero nulo seguro (`NULL`)', xp: 30, previousTitles: ['Guardar una dirección en un puntero', 'La Matriz de Memoria', 'Leer el valor apuntado', 'Protocolos de Desreferenciación', 'Comprobar un puntero nulo', 'El Vector Nulo', 'Desreferenciar un puntero', 'Suma de Comprobación de Memoria'], legacy: 0 },
    { title: 'Paso por puntero para modificar valores y devolver múltiples resultados', xp: 35, previousTitles: ['Modificar una variable a través de un puntero', 'Mutación de Puntero', 'Intercambiar valores con punteros', 'Intercambio de Direcciones', 'Modificar un valor mediante un puntero', 'Paso por Referencia'], legacy: 2 },
    { title: 'Calificador `const` en punteros y aritmética de punteros', xp: 35, previousTitles: ['Relacionar arreglos y punteros', 'Aritmética de Punteros'], legacy: 3 },
    { title: callbacks.title, xp: 40, previousTitles: [], custom: callbacks },
  ],
  practicalCount: 2,
  questions: [
    ['¿Qué expresión obtiene la dirección de una variable `x`?', '&x', '*x', 'x->', 'sizeof x'],
    ['¿Qué debe comprobarse antes de desreferenciar un puntero posiblemente nulo?', 'Que no sea NULL', 'Que sea mayor que cero', 'Que apunte a una función', 'Que tenga tipo void'],
    ['¿Qué permite modificar la variable del llamador desde una función?', 'Pasar su dirección y escribir a través del puntero', 'Pasarla por valor', 'Declarar otra local', 'Imprimirla'],
    ['¿Qué significa `const int *p`?', 'No modificar el int a través de p', 'No cambiar nunca p', 'p siempre es NULL', 'p apunta solo a memoria dinámica'],
    ['¿Qué tipo de retorno espera el comparador de qsort?', 'int', 'void*', 'size_t', 'double'],
  ],
};

export function unit4(seed: SectionSeed): SectionSeed { return buildUnit(seed, definition, 4); }
