import type { CurriculumTranslationSeed } from '../../types';

type TaskCopy = { title: string; prompt: string; hint: string };
type LessonSpec = { source: string; title: string; theory: string; ids: string[]; tasks: TaskCopy[]; context: string; comparison: string };
const task = (title: string, prompt: string, hint: string): TaskCopy => ({ title, prompt, hint });
const standard = (source: string, title: string, theory: string, ids: string[], tasks: TaskCopy[], context: string, comparison: string): LessonSpec => ({ source, title, theory, ids, tasks, context, comparison });

const taskBanks: Record<string, TaskCopy[]> = {
  fundamentals: [
    task('Declare and print', 'Declare an integer and display its value with `printf`.', 'Use `%d`, the format specifier for `int`.'),
    task('Format a status line', 'Print a label followed by a variable.', 'Pass arguments in the same order as the format specifiers.'),
    task('Calculate a rectangle', 'Multiply the width and height and display the area.', 'Use `%d` for the integer result.'),
    task('Print a character', 'Store and display a character with its matching format specifier.', 'Use `%c` for a `char` value.'),
  ],
  control: [
    task('Choose a branch', 'Display Approved when the score is at least 60; otherwise display Retry.', 'Check the boundary value as well.'),
    task('Combine rules', 'Allow access only when the account is active and the level is at least 3.', 'Use `&&` to require both conditions.'),
    task('Select with switch', 'Map code 2 to Edit and any other code to Unknown.', 'Include `default` and `break`.'),
    task('Count with while', 'Display 3, 2, and 1 with a `while` loop.', 'Decrement the counter on each iteration.'),
  ],
  functions: [
    task('Return a result', 'Define a function that doubles an integer, then call it.', 'Return the result instead of printing inside the function.'),
    task('Pass by value', 'Show that changing a parameter does not change the caller variable.', 'The parameter is a copy.'),
    task('Modify via pointer', 'Write a function that changes the caller value to 12.', 'Pass its address and dereference the parameter.'),
    task('Calculate factorial', 'Use a function to calculate 5 factorial.', 'Multiply the integers from 2 through `n`.'),
  ],
  pointers: [
    task('Read through a pointer', 'Display the value referenced by an initialized pointer.', 'Get the address with `&` and dereference it with `*`.'),
    task('Modify through a pointer', 'Change a value to 20 through its pointer.', 'Assign the new value with `*p`.'),
    task('Swap two values', 'Write a function that swaps two integers using pointers.', 'Use a temporary variable and dereference both parameters.'),
    task('Check for null', 'Check a pointer before reading its target value.', 'Compare it with `NULL` first.'),
  ],
  arrays: [
    task('Read an array element', 'Display the third element of an `int` array.', 'The third element is at index 2.'),
    task('Walk a string', 'Display a string’s length using a loop.', 'Stop at the null terminator.'),
    task('Sum an array', 'Add every array value and display the total.', 'Initialize the accumulator before the loop.'),
    task('Update one character', 'Change the first character and display the resulting string.', 'Write to the array at index zero.'),
  ],
  structs: [
    task('Access a struct', 'Define `Point` and display its `x` field.', 'Use the dot operator with a structure value.'),
    task('Use a typedef alias', 'Create a structure alias and initialize its fields.', 'Place the alias after the structure body.'),
    task('Access through pointer', 'Read a structure field through a pointer.', 'Use `->` to access the member.'),
    task('Update via helper', 'Write a function that adds 5 to a structure field.', 'Pass a pointer to the structure.'),
  ],
  memory: [
    task('Allocate one integer', 'Allocate an `int`, store 42, display it, and free the block.', 'Check the result of `malloc` before dereferencing it.'),
    task('Allocate a zeroed array', 'Use `calloc` for three integers and display their sum.', '`calloc` initializes allocated bytes to zero.'),
    task('Resize a block', 'Allocate two integers, grow the block to three, and store 9 in the new slot.', 'Save the result of `realloc` in a temporary pointer.'),
    task('Release after use', 'Allocate a value, display it, and then release the allocation.', 'Call `free` once, after the final access.'),
  ],
};

const bitwiseTasks = [
  task('Set flags with OR', 'Set bits 0 and 2 and display the mask in decimal.', 'Combine `1u << 0` and `1u << 2` with `|`.'),
  task('Check a flag', 'With `flags = 6`, check whether bit 2 is set and print 1 or 0.', 'Apply `(flags & (1u << 2)) != 0`.'),
  task('Toggle bit 0', 'Toggle bit 0 of `flags = 6` with XOR and display the result.', 'Use `flags ^= 1u << 0`.'),
  task('Pack two nibbles', 'Pack high value 9 and low value 5 into one byte; display the byte and both extracted values.', 'Shift the high nibble by four bits and mask the low nibble with `0x0F`.'),
];
const macroTasks = [
  task('Define a constant', 'Define `LIMIT` as 6, use it for an array size, and display the limit.', 'Define an object-like macro before `main`.'),
  task('Create a maximum macro', 'Define `MAXIMUM(a, b)` and use it with 4 and 9 to print 9.', 'Parenthesize each parameter and the complete expression.'),
  task('Protect macro precedence', 'Implement `SQUARE(x)` so `SQUARE(2 + 3)` produces 25.', 'Write `((x) * (x))` and group the whole expansion.'),
  task('Apply an include guard', 'Create an `#ifndef` guard for `API_VERSION` and print its value, 2.', 'Use the `#ifndef`, `#define`, and `#endif` sequence.'),
];
const callbackTasks = [
  task('Use a sum callback', 'Store `sum` in a function pointer and calculate 3 + 4.', 'Declare the pointer with an `int` return type and two `int` parameters.'),
  task('Select an operation', 'Use a callback to multiply 6 by 7 and print 42.', 'The callback returns `int` and accepts two `int` values.'),
  task('Sort with qsort', 'Sort `{9, 1, 4}` in ascending order and display all three values.', 'The comparator returns `(x > y) - (x < y)`.'),
  task('Combine callback and sorting', 'Sort `{8, 3, 6}` with `qsort` and display the smallest value.', 'Reuse the safe comparator and read index 0.'),
];
const rawMemoryTasks = [
  task('Copy bytes with `memcpy`', 'Copy `{3, 6, 9}` to another array with `memcpy` and display the second element.', 'The byte count is `sizeof` the source.'),
  task('Move an overlapping region', 'Move `ABCD` one position to the right with `memmove` and display `AABCD`.', 'The source and destination overlap; use `memmove`.'),
  task('Initialize bytes with `memset`', 'Set all four bytes of an `unsigned char` array to zero and display their sum.', '`memset` takes a size in bytes.'),
  task('Read an object through void*', 'Store an integer address in `void*`, convert it back, and display the integer.', 'Convert to `const int*` before dereferencing.'),
];
const stackTasks = [
  task('Pop from a stack', 'Remove the last item from `{4, 8, 12}` and display the LIFO value.', 'The top points just past the last element.'),
  task('Serve a FIFO queue', 'Remove and display the first item from queue `{5, 7, 9}`.', 'Advance the front from index zero.'),
  task('Iterative binary search', 'Search for 7 in the sorted array and display its index with a binary search loop.', 'After comparing the middle element, update the left or right bound.'),
  task('Search with `bsearch`', 'Use `bsearch` to find 4 in a sorted array and display the matching value.', 'The comparator receives pointers to two `int` elements and returns an integer with the comparison sign.'),
];
const fileTasks = [
  task('Write and read with fgets', 'Save the line `ready` in a file, then read and display it.', 'Check `fopen` and close the stream before reopening it.'),
  task('Formatted file output', 'Write value 12 as the record `id=12`, then read it back.', 'Use `fprintf` to format and `fgets` to read.'),
  task('Read values and sum', 'Write 3, 4, and 5 as lines, reopen the file, and display their sum.', 'Check `fopen`, read with `fgets`, and convert each line with `atoi`.'),
  task('Append without losing records', 'Write alpha, append beta, and count the two lines when reading the file.', 'Reopen in append mode `a` so the existing file is preserved.'),
];

const lessons: LessonSpec[] = [
  standard('Anatomía de un programa C11 y `printf`', 'Anatomy of a C11 program and `printf`', 'A C program begins execution in `main`. Include `<stdio.h>` to use `printf`, which writes formatted text to standard output. A format string uses conversion specifiers that must match the types of the arguments that follow it.', ['tu-primer-programa-en-c-practica-1','tu-primer-programa-en-c-practica-2','tu-primer-programa-en-c-practica-3','tu-primer-programa-en-c-practica-4'], taskBanks.fundamentals, 'This lesson introduces the C program entry point, the standard I/O header, and formatted output.', 'Match each `printf` conversion specifier with its argument type; a mismatch can cause incorrect output or undefined behavior.'),
  standard('Tipos enteros exactos (`<stdint.h>`), `sizeof` y límites', 'Exact-width integer types (`<stdint.h>`), `sizeof`, and limits', 'The `<stdint.h>` header defines integer types such as `int32_t` and `uint8_t` when the implementation provides them. `sizeof` reports an object or type size in bytes and returns `size_t`; use `%zu` to print that value. The `<limits.h>` header exposes bounds for standard integer types.', ['usar-tipos-de-datos-b-sicos-practica-1','usar-tipos-de-datos-b-sicos-practica-2','usar-tipos-de-datos-b-sicos-practica-3','usar-tipos-de-datos-b-sicos-practica-4'], taskBanks.fundamentals, 'This lesson compares integer types, their storage sizes, and representable limits.', 'Use the format specifier that matches each value, and avoid assuming that an integer type has a particular size.'),
  standard('Operadores aritméticos, conversión de tipos y casting explícito', 'Arithmetic operators, type conversion, and explicit casts', 'The arithmetic operators `+`, `-`, `*`, and `/` calculate numeric results. When both operands are integers, division discards the fractional part. Convert an operand to a floating-point type before division when a fractional result is needed; explicit casts make that conversion visible.', ['calcular-con-operadores-practica-1','calcular-con-operadores-practica-2','calcular-con-operadores-practica-3','calcular-con-operadores-practica-4'], taskBanks.fundamentals, 'This lesson practices arithmetic expressions and how operand types affect their results.', 'Integer division truncates toward zero; converting only the final integer result cannot restore a discarded fraction.'),
  { source:'Operadores bit a bit y máscaras prácticas', title:'Bitwise operators and practical masks', theory:'The operators `&`, `|`, `^`, `~`, `<<`, and `>>` operate on individual bits. Masks can set, test, toggle, or clear flags while preserving other bits. Use unsigned fixed-width types and parenthesize masks to make the intended operations clear.', ids:['c-u1-l4-ex1','c-u1-l4-ex2','c-u1-l4-ex3','c-u1-l4-ex4'], tasks:bitwiseTasks, context:'This lesson applies bitwise operators to flags and compact values.', comparison:'Logical operators such as `&&` operate on truth values; bitwise operators operate on each bit of an integer.' },
  standard('Condicionales `if`, `else if`, `else` y expresiones relacionales/lógicas', 'Conditionals with `if`, `else if`, `else`, and relational/logical expressions', 'An `if` statement runs a branch when its condition is nonzero; zero is false in C and every nonzero value is true. Use `else if` for additional alternatives and `else` for the fallback. Relational operators compare values, while `&&` and `||` combine conditions.', ['elegir-qu-ejecutar-con-if-y-else-practica-1','elegir-qu-ejecutar-con-if-y-else-practica-2','elegir-qu-ejecutar-con-if-y-else-practica-3','elegir-qu-ejecutar-con-if-y-else-practica-4'], taskBanks.control, 'This lesson uses conditional branches to select behavior from input values and combined rules.', 'Use `&&` when both requirements must hold and `||` when either one is sufficient.'),
  standard('Selección múltiple `switch`, `case`, `default` y el rol crítico de `break`', 'Multiway selection with `switch`, `case`, `default`, and the critical role of `break`', 'A `switch` selects a branch by matching an integer expression to a `case` label. C continues into later labels unless a statement such as `break` ends the switch. Use `default` for values that match no case, and keep each branch explicit.', ['elegir-una-opci-n-con-switch-practica-1','elegir-una-opci-n-con-switch-practica-2','elegir-una-opci-n-con-switch-practica-3','elegir-una-opci-n-con-switch-practica-4'], taskBanks.control, 'This lesson maps discrete values to branches and handles unmatched values.', 'Unlike `break`, `continue` applies to loops; it does not exit a `switch` statement.'),
  standard('Bucles `for`, `while`, `do-while`, `break` y `continue`', '`for`, `while`, and `do-while` loops with `break` and `continue`', 'A `for` or `while` loop checks its condition before each iteration. A `do-while` loop checks after the body, so it executes at least once. `break` exits the nearest loop, while `continue` skips the rest of the current iteration. Update loop state so the stopping condition can eventually be reached.', ['repetir-mientras-se-cumpla-una-condici-n-practica-1','repetir-mientras-se-cumpla-una-condici-n-practica-2','repetir-mientras-se-cumpla-una-condici-n-practica-3','repetir-mientras-se-cumpla-una-condici-n-practica-4'], taskBanks.control, 'This lesson chooses loop forms and controls repetition with conditions and jump statements.', 'Use `while` when the number of iterations is not known in advance; use `for` when initialization, condition, and update form one clear sequence.'),
  standard('Declaración, prototipos y definición de funciones', 'Function declarations, prototypes, and definitions', 'A function prototype declares a return type, name, and parameter types before a call. The definition supplies the function body, and its signature must match the prototype. Arguments are passed by value, so a function receives copies unless it is given a pointer to caller-owned data.', ['definir-y-llamar-una-funci-n-practica-1','definir-y-llamar-una-funci-n-practica-2','definir-y-llamar-una-funci-n-practica-3','definir-y-llamar-una-funci-n-practica-4'], taskBanks.functions, 'This lesson organizes reusable operations into functions and makes their signatures explicit.', 'A non-`void` function returns a value of its declared type; printing a value is not a substitute for returning it.'),
  standard('Alcance local, variables `static` persistentes y duración de almacenamiento', 'Local scope, persistent `static` variables, and storage duration', 'A local variable is visible only within its block and normally exists for that call. A block-scope `static` variable keeps its value between calls and exists for the program lifetime. Scope controls where a name can be used; storage duration controls how long its object exists.', ['usar-datos-locales-en-una-funci-n-practica-1','usar-datos-locales-en-una-funci-n-practica-2','usar-datos-locales-en-una-funci-n-practica-3','usar-datos-locales-en-una-funci-n-practica-4'], taskBanks.functions, 'This lesson distinguishes local names from the lifetime of the objects they refer to.', 'An automatic local ends with its block; a `static` local persists without becoming globally visible.'),
  standard('Recursividad en pila de llamadas', 'Recursion and the call stack', 'A recursive function calls itself on a smaller or simpler problem. A base case must return without another recursive call; otherwise recursion continues until the call stack is exhausted. Each call has its own parameters and automatic local variables.', ['calcular-factorial-con-una-funci-n-practica-1','calcular-factorial-con-una-funci-n-practica-2','calcular-factorial-con-una-funci-n-practica-3','calcular-factorial-con-una-funci-n-practica-4'], taskBanks.functions, 'This lesson traces how recursive calls build and unwind the call stack.', 'A recursive solution needs both a terminating base case and progress toward that case.'),
  { source:'Preprocesador, `#define`, macros seguras y guardas `#ifndef`', title:'The preprocessor, `#define`, safe macros, and `#ifndef` guards', theory:'The preprocessor handles directives before C compilation. `#define` creates object-like or function-like macros; parenthesize each macro parameter and the complete replacement expression to preserve precedence. An `#ifndef` / `#define` / `#endif` sequence prevents repeated inclusion of a header.', ids:['c-u3-l4-ex1','c-u3-l4-ex2','c-u3-l4-ex3','c-u3-l4-ex4'], tasks:macroTasks, context:'This lesson defines preprocessor constants and function-like macros, then protects definitions with an include guard.', comparison:'A macro performs textual substitution before compilation; a typed function provides normal argument evaluation and type checking.' },
  standard('Direcciones de memoria (`&`), punteros (`*`) y puntero nulo seguro (`NULL`)', 'Memory addresses (`&`), pointers (`*`), and safe null pointers (`NULL`)', 'The address-of operator `&` obtains an object address, and a pointer stores that address. Unary `*` dereferences a pointer to access its target. Check that a pointer is not `NULL` before dereferencing it; a null pointer does not designate a usable object.', ['guardar-una-direcci-n-en-un-puntero-practica-1','guardar-una-direcci-n-en-un-puntero-practica-2','guardar-una-direcci-n-en-un-puntero-practica-3','guardar-una-direcci-n-en-un-puntero-practica-4'], taskBanks.pointers, 'This lesson follows values from objects to their addresses and back through pointers.', 'A pointer stores an address; `&` obtains one and `*` accesses the object at that address.'),
  standard('Paso por puntero para modificar valores y devolver múltiples resultados', 'Passing pointers to modify values and return multiple results', 'C passes all arguments by value, including pointer arguments. Passing an object address lets a function modify that object by dereferencing the pointer. Multiple output pointers can return several results; each must point to valid writable storage.', ['modificar-una-variable-a-trav-s-de-un-puntero-practica-1','modificar-una-variable-a-trav-s-de-un-puntero-practica-2','modificar-una-variable-a-trav-s-de-un-puntero-practica-3','modificar-una-variable-a-trav-s-de-un-puntero-practica-4'], taskBanks.pointers, 'This lesson uses pointer parameters to let a function update caller-owned objects.', 'Passing a value gives the function a copy; passing its address gives the function indirect access to the original.'),
  standard('Calificador `const` en punteros y aritmética de punteros', 'The `const` qualifier on pointers and pointer arithmetic', 'With `const int *p`, the pointed-to integer cannot be changed through `p`, though the pointer can move. Pointer arithmetic advances by elements of the pointed-to type. Keep the result within one array object or one position past its end; never dereference the one-past pointer.', ['comprobar-un-puntero-nulo-practica-1','comprobar-un-puntero-nulo-practica-2','comprobar-un-puntero-nulo-practica-3','comprobar-un-puntero-nulo-practica-4'], taskBanks.pointers, 'This lesson reads through qualified pointers and traverses contiguous elements safely.', '`const int *` protects the pointed-to value; `int *const` protects the pointer from reassignment.'),
  { source:'Punteros a función, callbacks y `qsort` básico', title:'Function pointers, callbacks, and basic `qsort`', theory:'A function pointer stores the address of a function with a compatible return type and parameter list. A callback passes that behavior to another function. `qsort` uses a comparator receiving two element addresses; it returns a negative number, zero, or a positive number to describe their ordering.', ids:['c-u4-l4-ex1','c-u4-l4-ex2','c-u4-l4-ex3','c-u4-l4-ex4'], tasks:callbackTasks, context:'This lesson passes behavior through function pointers and sorts values with the standard C library.', comparison:'The comparator describes ordering through its return sign; returning a raw subtraction can overflow, so compare with relational expressions instead.' },
  standard('Arreglos contiguos, decaimiento a puntero y paso explícito de longitud (size_t n)', 'Contiguous arrays, array-to-pointer conversion, and explicit length (`size_t n`)', 'Array elements occupy contiguous memory, and an array expression usually converts to a pointer to its first element. Passing an array to a function does not pass its length, so provide the element count explicitly, commonly as `size_t`. Check indices against that count before access.', ['declarar-y-consultar-un-arreglo-practica-1','declarar-y-consultar-un-arreglo-practica-2','declarar-y-consultar-un-arreglo-practica-3','declarar-y-consultar-un-arreglo-practica-4'], taskBanks.arrays, 'This lesson traverses arrays and passes their lengths explicitly to functions.', 'Inside a function parameter, `int values[]` is adjusted to `int *values`; `sizeof` there reports the pointer size, not the original array size.'),
  standard("Cadenas estilo C (char[], terminador nulo '\\0', ctype.h)", "C-style strings (`char[]`, the null terminator `\\0`, and `ctype.h`)", 'A C string is a character array whose content ends at its first null character, `\\0`. Leave room for that terminator as well as visible characters. Functions in `ctype.h` classify or convert characters; pass `EOF` or a value representable as `unsigned char` to them.', ['representar-texto-con-una-cadena-de-c-practica-1','representar-texto-con-una-cadena-de-c-practica-2','representar-texto-con-una-cadena-de-c-practica-3','representar-texto-con-una-cadena-de-c-practica-4'], taskBanks.arrays, 'This lesson represents text with null-terminated character arrays and processes their characters.', 'A C string requires a terminating null byte; a character array without it is not safe to pass to string functions.'),
  standard('Manipulación segura con string.h y snprintf', 'Safe string handling with `string.h` and `snprintf`', '`string.h` functions operate on null-terminated arrays, so destination buffers must have room for the result and its terminator. `snprintf` limits writes to the supplied capacity and null-terminates when that capacity is nonzero. Check its return value to detect truncation.', ['recorrer-un-arreglo-con-for-practica-1','recorrer-un-arreglo-con-for-practica-2','recorrer-un-arreglo-con-for-practica-3','recorrer-un-arreglo-con-for-practica-4'], taskBanks.arrays, 'This lesson formats and manipulates strings while keeping destination capacities explicit.', 'Use bounded output operations and check whether the formatted result fit; an unbounded copy can write beyond its destination.'),
  standard('Matrices bidimensionales y recorrido por filas', 'Two-dimensional arrays and row-by-row traversal', 'A two-dimensional C array is an array of arrays stored contiguously in row-major order. The column count is part of the array type used by a function parameter, while the row count can be passed separately. Nested loops can visit each element by row and then column.', ['mantener-los-accesos-dentro-del-arreglo-practica-1','mantener-los-accesos-dentro-del-arreglo-practica-2','mantener-los-accesos-dentro-del-arreglo-practica-3','mantener-los-accesos-dentro-del-arreglo-practica-4'], taskBanks.arrays, 'This lesson accesses matrix values using row and column indices.', 'C does not automatically check array bounds; keep both loop indices below their dimension sizes.'),
  { source:'Memoria cruda: memcpy, memmove, memset y void*', title:'Raw memory: `memcpy`, `memmove`, `memset`, and `void*`', theory:'A `void*` holds an object address without describing its type; convert it to the appropriate object pointer before accessing the value. `memcpy` copies non-overlapping regions, while `memmove` supports overlap. `memset` repeats a byte value and does not assign an integer value to each array element.', ids:['c-u5-l5-ex1','c-u5-l5-ex2','c-u5-l5-ex3','c-u5-l5-ex4'], tasks:rawMemoryTasks, context:'This lesson copies, moves, and initializes byte regions and safely interprets an untyped pointer.', comparison:'Use `memcpy` for disjoint ranges and `memmove` when they overlap; use typed assignments when setting array elements to integer values.' },
  standard('struct, typedef e inicialización designada', '`struct`, `typedef`, and designated initialization', 'A `struct` groups related fields, which may have different types, into one object. `typedef` can give a type a convenient alias. Designated initializers name fields explicitly, making each value-to-field relationship clear.', ['agrupar-campos-con-struct-practica-1','agrupar-campos-con-struct-practica-2','agrupar-campos-con-struct-practica-3','agrupar-campos-con-struct-practica-4'], taskBanks.structs, 'This lesson models related values with custom structure types and initializes their fields.', 'Use `.` for a structure value and `->` for a pointer to a structure.'),
  standard('Punteros a struct, operador flecha y paso por const struct*', 'Pointers to `struct`, the arrow operator, and `const struct*` parameters', 'Use `.` to access a field through a structure object and `->` through a pointer; `p->field` is equivalent to `(*p).field`. A `const struct*` lets a function read the object without modifying its fields through that pointer.', ['acceder-a-campos-mediante-un-puntero-practica-1','acceder-a-campos-mediante-un-puntero-practica-2','acceder-a-campos-mediante-un-puntero-practica-3','acceder-a-campos-mediante-un-puntero-practica-4'], taskBanks.structs, 'This lesson passes structures by address to access or update their fields.', 'A pointer avoids copying a structure; adding `const` communicates that a reader will not modify it.'),
  standard('enum con etiquetas legibles y union etiquetada', '`enum` labels and tagged unions', 'An `enum` gives meaningful names to a finite set of integer states. A `union` lets members share storage, so only one member value is active at a time. Pair a union with a separate enum tag and check the tag before reading its corresponding member.', ['guardar-estructuras-en-un-arreglo-practica-1','guardar-estructuras-en-un-arreglo-practica-2','guardar-estructuras-en-un-arreglo-practica-3','guardar-estructuras-en-un-arreglo-practica-4'], taskBanks.structs, 'This lesson represents a choice of related data with a readable tag and a union payload.', 'A union does not record which member is active; the tag and the union must be updated together.'),
  standard('malloc, calloc y free sin fugas ni punteros colgantes', '`malloc`, `calloc`, and `free` without leaks or dangling pointers', '`malloc` allocates uninitialized bytes; `calloc` allocates an array and zero-initializes its bytes. Check allocation results before using them, and release each successful allocation exactly once with `free`. Do not access a block after it has been freed.', ['reservar-memoria-con-malloc-practica-1','reservar-memoria-con-malloc-practica-2','reservar-memoria-con-malloc-practica-3','reservar-memoria-con-malloc-practica-4'], taskBanks.memory, 'This lesson allocates, initializes, uses, and releases dynamic storage.', 'Freeing too early creates an invalid access; forgetting to free a no-longer-needed block leaks memory.'),
  standard('Arreglos dinámicos redimensionables con realloc seguro', 'Resizable dynamic arrays with safe `realloc`', '`realloc` changes an allocated block size and may move the block. On failure it returns `NULL` and leaves the original allocation valid, so store the result in a temporary pointer before replacing the original. Access only elements within the new capacity and free the final block once.', ['cambiar-el-tama-o-de-un-bloque-con-realloc-practica-1','cambiar-el-tama-o-de-un-bloque-con-realloc-practica-2','cambiar-el-tama-o-de-un-bloque-con-realloc-practica-3','cambiar-el-tama-o-de-un-bloque-con-realloc-practica-4'], taskBanks.memory, 'This lesson grows allocated arrays while preserving the original pointer if resizing fails.', 'Assigning `realloc` directly to the only pointer can lose the original allocation when the call fails.'),
  standard('Listas enlazadas dinámicas', 'Dynamic linked lists', 'A singly linked list consists of nodes containing a value and a pointer to the next node. The head identifies the first node and a null link marks the end. Before freeing a node, save its next pointer so traversal can continue safely.', ['liberar-memoria-despu-s-de-usarla-practica-1','liberar-memoria-despu-s-de-usarla-practica-2','liberar-memoria-despu-s-de-usarla-practica-3','liberar-memoria-despu-s-de-usarla-practica-4'], taskBanks.memory, 'This lesson connects dynamically allocated nodes and traverses the resulting list.', 'A list node owns its own allocation; unlinking or freeing nodes requires keeping the remaining chain reachable.'),
  { source:'Pilas LIFO, colas circulares FIFO y búsqueda binaria (bsearch)', title:'LIFO stacks, FIFO circular queues, and binary search (`bsearch`)', theory:'A stack follows last-in, first-out order; a queue follows first-in, first-out order. A circular queue reuses array slots by wrapping its indices. Binary search requires sorted data, and `bsearch` needs a comparator consistent with that order.', ids:['c-u7-l4-ex1','c-u7-l4-ex2','c-u7-l4-ex3','c-u7-l4-ex4'], tasks:stackTasks, context:'This lesson models stack and queue operations and searches sorted arrays efficiently.', comparison:'A stack removes the most recently added item; a queue removes the earliest item. Binary search is only valid when the array is sorted.' },
  { source:'Manejo de archivos con FILE*: fopen, fgets, fprintf y fclose', title:'File handling with `FILE*`: `fopen`, `fgets`, `fprintf`, and `fclose`', theory:"`fopen` opens a file and returns a `FILE*`, or `NULL` if opening fails. `fprintf` writes formatted text; `fgets` reads at most the buffer size minus one and appends a null terminator. Check each open and close every valid stream with `fclose`.", ids:['c-u7-l5-ex1','c-u7-l5-ex2','c-u7-l5-ex3','c-u7-l5-ex4'], tasks:fileTasks, context:'This lesson writes and reads records through C file streams in the isolated workspace.', comparison:'`fgets` reads a bounded line into a character array; `fprintf` writes formatted output to a stream.' },
];

const unitInfo: Record<string, { title: string; description: string }> = {
  'fundamentos-c': { title:'C fundamentals and representation', description:'Compile C11 programs, use fixed-width types, calculate safely, and manipulate flags.' },
  'control-de-flujo-c': { title:'Structured control flow', description:'Choose branches with conditions and switch, then repeat work with well-bounded loops.' },
  'funciones-y-alcance-c': { title:'Functions, scope, and the preprocessor', description:'Declare reusable functions, understand scope and recursion, and organize constants with the preprocessor.' },
  'punteros-en-c': { title:'Pointers and address arithmetic', description:'Read addresses safely, modify values through pointers, and use typed callbacks.' },
  'arreglos-y-cadenas-c': { title:'Arrays and null-terminated strings', description:'Traverse arrays within explicit bounds, handle strings safely, and work with contiguous memory.' },
  'estructuras-y-tipos-c': { title:'Structures, unions, and enumerations', description:'Model records with structures, access them through pointers, and represent variants with enum and union.' },
  'memoria-dinamica-c': { title:'Dynamic memory and linked structures', description:'Allocate and release memory safely, manage linked structures, stacks, queues, and temporary files.' },
};

const questionBanks: Record<string, Array<{ prompt:string; options:string[]; explanation:string }>> = {
  'fundamentos-c': [
    { prompt:'Which function writes text to standard output?', options:['`printf`','`malloc`','`scanf`','`sizeof`'], explanation:'`printf` writes formatted output to the standard output stream.' },
    { prompt:'Which format specifier prints a `size_t` value?', options:['`%zu`','`%d`','`%s`','`%p`'], explanation:'The `%zu` conversion specifier matches the unsigned integer type `size_t`.' },
    { prompt:'What is the result of `7 / 2` when both operands are `int`?', options:['The result is 3','The result is 3.5','It does not compile','The result is 4'], explanation:'Integer division discards the fractional part.' },
    { prompt:'Which operator combines bits by setting selected bits to 1?', options:['`|`','`&`','`^`','`&&`'], explanation:'Bitwise OR sets a result bit when either corresponding operand bit is set.' },
    { prompt:'Why check a boundary before a signed addition?', options:['Signed overflow is undefined behavior','The sum always returns zero','C automatically widens every integer','`printf` does not accept integers'], explanation:'Signed integer overflow is undefined behavior in C.' },
  ],
  'control-de-flujo-c': [
    { prompt:'Which value is interpreted as false in a C condition?', options:['`0`','Any nonzero value','Only `-1`','Only `NULL`'], explanation:'Zero is false; every nonzero scalar value is true in a C condition.' },
    { prompt:'What prevents execution from continuing at the next `case` label?', options:['`break`','`continue`','`sizeof`','`default`'], explanation:'`break` exits the switch statement.' },
    { prompt:'Which loop checks its condition after executing the body?', options:['`do-while`','`while`','`for`','`switch`'], explanation:'A `do-while` loop evaluates its condition after its body.' },
    { prompt:'What does `continue` do inside a loop?', options:['Skips to the next iteration','Ends the program','Exits every loop','Restarts `main`'], explanation:'`continue` skips the remaining body of the current iteration.' },
    { prompt:'Which branch runs when no `case` matches?', options:['`default`','`break`','`else if`','`continue`'], explanation:'The `default` label handles unmatched switch values.' },
  ],
  'funciones-y-alcance-c': [
    { prompt:'What should appear before a call when the function definition comes later?', options:['A prototype','A `case` label','A null pointer','A union block'], explanation:'A prototype declares the function signature before the call.' },
    { prompt:'What does a local `static` variable retain between calls?', options:['Its value','The previous stack address','The contents of `stdin`','The parameter value'], explanation:'A block-scope static object retains its stored value for the program lifetime.' },
    { prompt:'What is a necessary base condition in a recursive function?', options:['A branch that ends the recursive calls','A global pointer','An infinite loop','A variadic macro'], explanation:'The base case stops recursion for a simplest input.' },
    { prompt:'Which directive begins an include guard?', options:['`#ifndef`','`#include_next`','Always `#pragma once`','`#define_if`'], explanation:'`#ifndef` tests whether the guard macro is not yet defined.' },
    { prompt:'Why should macro parameters be parenthesized?', options:['To preserve precedence of substituted expressions','To allocate memory','To convert them to types','To avoid the linker'], explanation:'Parentheses keep substituted arguments from changing the surrounding expression precedence.' },
  ],
  'punteros-en-c': [
    { prompt:'Which expression obtains the address of variable `x`?', options:['`&x`','`*x`','`x->`','`sizeof x`'], explanation:'The address-of operator `&` produces the address of an object.' },
    { prompt:'What should be checked before dereferencing a possibly null pointer?', options:['That it is not `NULL`','That it is greater than zero','That it points to a function','That it has type `void`'], explanation:'A null pointer does not designate an object and cannot be safely dereferenced.' },
    { prompt:'How can a function modify the caller’s variable?', options:['Pass its address and write through the pointer','Pass it by value','Declare another local','Print it'], explanation:'A pointer parameter can refer to the caller’s object.' },
    { prompt:'What does `const int *p` mean?', options:['The `int` cannot be modified through `p`','`p` can never change','`p` is always `NULL`','`p` points only to dynamic memory'], explanation:'The pointed-to integer is const-qualified through this pointer.' },
    { prompt:'What return type does a `qsort` comparator use?', options:['`int`','`void*`','`size_t`','`double`'], explanation:'The comparator returns a negative, zero, or positive `int`.' },
  ],
  'arreglos-y-cadenas-c': [
    { prompt:'What is the first valid index of a C array?', options:['`0`','`1`','`-1`','The array size'], explanation:'C array indexing starts at zero.' },
    { prompt:'Which byte terminates a C string?', options:['The null character','A space','A newline','`EOF`'], explanation:'The null character `\\0` marks the end of a C string.' },
    { prompt:'How should a function learn the size of an array passed as a parameter?', options:['Pass the length explicitly','Use `sizeof` on the pointer','Read until leaving memory','Use a negative index'], explanation:'An array parameter is adjusted to a pointer, so its original length is not available from `sizeof`.' },
    { prompt:'Which function supports overlapping memory ranges?', options:['`memmove`','`memcpy`','`strcpy`','`qsort`'], explanation:'`memmove` safely handles overlap between its source and destination ranges.' },
    { prompt:'What must happen before reading through a `void*`?', options:['Convert it to the appropriate pointer type','Free it','Increment it','Print it as an integer'], explanation:'A `void*` must be converted to a suitable object pointer before dereferencing.' },
    { prompt:'What does `memset` do to an `int` array when given the value 1?', options:['Repeats byte 1 throughout the memory','Assigns integer 1 to every element','Duplicates the array','Frees it'], explanation:'`memset` repeats a byte value; it does not set each integer element to 1.' },
  ],
  'estructuras-y-tipos-c': [
    { prompt:'Which operator accesses a structure member through a value?', options:['`.`','`->`','`*`','`&`'], explanation:'The dot operator accesses a member through a structure object.' },
    { prompt:'Which operator abbreviates `(*p).field`?', options:['`->`','`.`','`::`','`.*`'], explanation:'The arrow operator accesses a member through a structure pointer.' },
    { prompt:'What does `typedef` provide?', options:['An alias for a type','Dynamic memory allocation','A structure-to-pointer conversion','A file close operation'], explanation:'`typedef` introduces an alias for an existing type.' },
    { prompt:'What identifies the active member of a union?', options:['A separate enum tag','Only `sizeof`','An untyped `void` pointer','A static variable'], explanation:'A separate tag records which union member currently represents the value.' },
    { prompt:'What does passing `const struct*` to a reader guarantee?', options:['The function cannot modify the object through that pointer','The structure is always copied','The pointer cannot be `NULL`','The object moves to the heap'], explanation:'The const-qualified pointer prevents modification through that access path.' },
  ],
  'memoria-dinamica-c': [
    { prompt:'Which functions are declared in `<stdlib.h>`?', options:['`malloc` and `free`','`printf` and `fprintf`','`memcpy` and `memmove`','`sizeof` and `NULL`'], explanation:'The standard dynamic allocation functions are declared by `<stdlib.h>`.' },
    { prompt:'What does `realloc` return when it cannot grow a block?', options:['`NULL`, while leaving the original block valid','Always a dangling pointer','The previous size','Zero bytes'], explanation:'On failure, `realloc` returns `NULL` and does not free the original block.' },
    { prompt:'What should be saved before freeing each list node?', options:['The pointer to the next node','The address of `main`','The value of `stdin`','The result of `sizeof`'], explanation:'Save the next-node pointer before freeing the current node.' },
    { prompt:'Which structure removes the most recently inserted item first?', options:['A LIFO stack','A FIFO queue','A circular array','A sorted list'], explanation:'A LIFO stack removes its newest item first.' },
    { prompt:'What condition does `bsearch` require?', options:['The array is sorted according to the comparator','The elements are strings','The key must be present','The array length must be a power of two'], explanation:'Binary search is valid only when the array order matches the comparator.' },
    { prompt:'Which function opens a file stream?', options:['`fopen`','`fgets`','`fprintf`','`fclose`'], explanation:'`fopen` opens a file and returns its stream pointer.' },
    { prompt:'What should be done when finished with a valid `FILE*`?', options:['Call `fclose`','Call `free` on the `FILE*`','Leave it open','Use `bsearch`'], explanation:'Close an opened stream with `fclose`.' },
  ],
};

const lessonsByUnit: Record<string, LessonSpec[]> = {
  'fundamentos-c': lessons.slice(0,4),
  'control-de-flujo-c': lessons.slice(4,7),
  'funciones-y-alcance-c': lessons.slice(7,11),
  'punteros-en-c': lessons.slice(11,15),
  'arreglos-y-cadenas-c': lessons.slice(15,20),
  'estructuras-y-tipos-c': lessons.slice(20,23),
  'memoria-dinamica-c': lessons.slice(23,28),
};

function makeItemCopies(spec: LessonSpec) {
  const examples: Record<string, { title: string; explanation: string }> = {};
  const exercises: Record<string, { title: string; prompt: string; hint: string }> = {};
  const exampleIds = spec.ids[0].startsWith('c-u')
    ? [spec.ids[0].replace(/-ex1$/, '-example-1'), spec.ids[0].replace(/-ex1$/, '-example-2')]
    : ['ejemplo-1', 'ejemplo-2'];
  spec.tasks.slice(0, 2).forEach((item, index) => {
    examples[exampleIds[index]] = { title: item.title, explanation: item.prompt };
  });
  const customExamples: Record<string, Array<{id:string;title:string;explanation:string}>> = {
    'c-u1-l4-ex1': [
      {id:'c-u1-l4-example-1',title:'Combine and test flags',explanation:'Set two flags and test one with a bit mask.'},
      {id:'c-u1-l4-example-2',title:'Toggle and clear bits',explanation:'XOR toggles a flag, while AND with the complement clears it.'},
    ],
    'c-u3-l4-ex1': [
      {id:'c-u3-l4-example-1',title:'Parenthesized macro',explanation:'The macro duplicates its argument without changing expression precedence.'},
      {id:'c-u3-l4-example-2',title:'Capacity macro and include guard',explanation:'A preprocessor constant sets the capacity of a fixed-size array.'},
    ],
    'c-u4-l4-ex1': [
      {id:'c-u4-l4-example-1',title:'Call a function through a pointer',explanation:'The function pointer type matches the function signature.'},
      {id:'c-u4-l4-example-2',title:'Sort with `qsort`',explanation:'The comparator sorts integers in ascending order without nonportable conversions.'},
    ],
    'c-u5-l5-ex1': [
      {id:'c-u5-l5-example-1',title:'Copy an array with `memcpy`',explanation:'Copy elements from one array into another block of the same size.'},
      {id:'c-u5-l5-example-2',title:'Move overlapping bytes',explanation:'`memmove` allows the source and destination regions to overlap.'},
    ],
    'c-u7-l4-ex1': [
      {id:'c-u7-l4-example-1',title:'Stack and circular queue',explanation:'Use a bounded array to simulate LIFO and FIFO removals.'},
      {id:'c-u7-l4-example-2',title:'Binary search with `bsearch`',explanation:'The comparator interprets both `void*` arguments as `const int*`.'},
      {id:'c-u7-l4-example-3',title:'Iterative binary search',explanation:'Each comparison discards half of the search range.'},
    ],
    'c-u7-l5-ex1': [
      {id:'c-u7-l5-example-1',title:'Write and read a line',explanation:'Open the file for writing, save a record, close it, then reopen it and read with `fgets`.'},
      {id:'c-u7-l5-example-2',title:'Append and count lines',explanation:'Append mode `a` adds a line, and a `fgets` loop reads each record.'},
    ],
  };
  if (customExamples[spec.ids[0]]) {
    customExamples[spec.ids[0]].forEach(({id,title,explanation}) => { examples[id] = {title,explanation}; });
  }
  if (spec.source === 'Pilas LIFO, colas circulares FIFO y búsqueda binaria (bsearch)') {
    examples['c-u7-l4-example-3'] = {
      title: 'Iterative binary search',
      explanation: 'Each comparison discards half of the remaining search range.',
    };
  }
  spec.tasks.forEach((item, index) => {
    const id = spec.ids[index];
    exercises[id] = item;
  });
  return { examples, exercises };
}

const examTitles: Record<string, string> = {
  'fundamentos-c':'Unit 1 exam: C fundamentals and representation',
  'control-de-flujo-c':'Unit 2 exam: Structured control flow',
  'funciones-y-alcance-c':'Unit 3 exam: Functions, scope, and the preprocessor',
  'punteros-en-c':'Unit 4 exam: Pointers and address arithmetic',
  'arreglos-y-cadenas-c':'Unit 5 exam: Arrays and null-terminated strings',
  'estructuras-y-tipos-c':'Unit 6 exam: Structures, unions, and enumerations',
  'memoria-dinamica-c':'Unit 7 exam: Dynamic memory and linked structures',
};
const examPracticalIds: Record<string, string[]> = {
  'fundamentos-c':['c-u1-exam-practica-1','c-u1-exam-practica-2'],
  'control-de-flujo-c':['c-u2-exam-practica-1','c-u2-exam-practica-2'],
  'funciones-y-alcance-c':['c-u3-exam-practica-1','c-u3-exam-practica-2'],
  'punteros-en-c':['c-u4-exam-practica-1','c-u4-exam-practica-2'],
  'arreglos-y-cadenas-c':['c-u5-exam-practica-1','c-u5-exam-practica-2'],
  'estructuras-y-tipos-c':['c-u6-exam-practica-1','c-u6-exam-practica-2','c-u6-exam-practica-3'],
  'memoria-dinamica-c':['c-u7-exam-practica-1','c-u7-exam-practica-2','c-u7-exam-practica-3'],
};

const examTasks: Record<string, TaskCopy> = {
  'c-u1-exam-practica-1': task('Integrated challenge 1', 'Declare an integer and display its value with `printf`.', 'Use `%d`, the format specifier for `int`.'),
  'c-u1-exam-practica-2': task('Integrated challenge 2', 'Print a label followed by a variable.', 'Pass arguments in the same order as the format specifiers.'),
  'c-u2-exam-practica-1': task('Integrated challenge 1', 'Display Approved when the score is at least 60; otherwise display Retry.', 'Test the boundary value too.'),
  'c-u2-exam-practica-2': task('Integrated challenge 2', 'Allow access only when the account is active and the level is at least 3.', 'Use `&&` to require both conditions.'),
  'c-u3-exam-practica-1': task('Integrated challenge 1', 'Define a function that doubles an integer, then call it.', 'Return the result from the function instead of printing inside it.'),
  'c-u3-exam-practica-2': task('Integrated challenge 2', 'Show that changing a parameter does not change the caller’s variable.', 'The parameter is a copy.'),
  'c-u4-exam-practica-1': task('Integrated challenge 1', 'Display the value referenced by an initialized pointer.', 'Get the address with `&` and dereference it with `*`.'),
  'c-u4-exam-practica-2': task('Integrated challenge 2', 'Change a value to 20 through its pointer.', 'Assign the new value with `*p`.'),
  'c-u5-exam-practica-1': task('Integrated challenge 1', 'Display the third element of an `int` array.', 'The third element is at index 2.'),
  'c-u5-exam-practica-2': task('Integrated challenge 2', 'Display a string’s length with a loop.', 'Stop at the null terminator.'),
  'c-u6-exam-practica-1': task('Integrated challenge 1', 'Define `Point` and display its `x` field.', 'Use the dot operator with a structure value.'),
  'c-u6-exam-practica-2': task('Integrated challenge 2', 'Create a structure alias and initialize its fields.', 'Place the alias after the structure body.'),
  'c-u6-exam-practica-3': task('Integrated challenge 3', 'Read a structure field through a pointer.', 'Use `->` to access the member.'),
  'c-u7-exam-practica-1': task('Integrated challenge 1', 'Allocate an `int`, store 42, display it, and free the block.', 'Check the result of `malloc` before dereferencing it.'),
  'c-u7-exam-practica-2': task('Integrated challenge 2', 'Use `calloc` for three integers and display their sum.', '`calloc` initializes allocated bytes to zero.'),
  'c-u7-exam-practica-3': task('Integrated challenge 3', 'Allocate two integers, grow the block to three, and store 9 in the new slot.', 'Save the result of `realloc` in a temporary pointer.'),
};

export const englishTranslation: CurriculumTranslationSeed = {
  language: { name: 'C' },
  sections: Object.fromEntries(Object.entries(unitInfo).map(([slug, unit]) => {
    const unitLessons = lessonsByUnit[slug];
    const lessonCopy = Object.fromEntries(unitLessons.map((spec) => {
      const { examples, exercises } = makeItemCopies(spec);
      return [spec.source, { title: spec.title, content: {
        theory: spec.theory,
        context: spec.context,
        comparison: spec.comparison,
        instructions: spec.tasks[0].prompt,
        examples,
        exercises,
      } }];
    }));
    const questionIds = Array.from({ length: questionBanks[slug].length }, (_, index) => `c-u${Object.keys(unitInfo).indexOf(slug) + 1}-q${index + 1}`);
    const unitNumber = Object.keys(unitInfo).indexOf(slug) + 1;
    const theoryQuestions = Object.fromEntries(questionBanks[slug].map((question, index) => {
      const [correct, ...wrong] = question.options;
      wrong.splice((unitNumber * 3 + index) % 4, 0, correct);
      return [questionIds[index], { ...question, options: wrong }];
    }));
    const practicalTasks = Object.fromEntries(examPracticalIds[slug].map((id) => [id, examTasks[id]]));
    return [slug, { title:unit.title, description:unit.description, lessons:lessonCopy, exam: {
      title:examTitles[slug],
      description:`Apply the unit’s concepts in theory and executable practice. Passing awards XP and unlocks the next unit.`,
      theoryQuestions,
      practicalTasks,
    } }];
  })),
};
