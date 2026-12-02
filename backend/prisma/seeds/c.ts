import { PrismaClient, LessonType } from '@prisma/client';
import { enrichNativeLanguageSeed } from './native-language-curriculum';
import { SeederFunction, LanguageSeed } from './types';

export const getCSeed: SeederFunction = async (prisma: PrismaClient): Promise<LanguageSeed> => {
  const seed: LanguageSeed = {
    slug: "c",
    name: "C",
    version: "11",
    sections: [
      {
        concept: {
          slug: "c-core-protocol",
          title: "Fundamentos de C",
          description: "Compila un primer programa, declara variables, muestra valores y realiza cálculos.",
          orderIndex: 1
        },
        lessons: [
          {
            title: "Tu primer programa en C",
            previousTitle: "Secuencia de Arranque: Compilador de C",
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: "C es un lenguaje compilado: el código se traduce antes de ejecutarse. Un programa sencillo comienza en `main`; `printf()` muestra texto en la salida estándar.",
              instructions: "Completa el programa para que `printf` muestre `Hola, mundo`.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  // TODO: usa printf para mostrar Hola, mundo\n  \n  return 0;\n}",
              expectedOutput: "Hola, mundo"
            }
          },
          {
            title: "Usar tipos de datos básicos",
            previousTitle: "Primitivas de Datos",
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: "En C, cada variable tiene un tipo declarado. `int` representa enteros, `float` valores decimales y `char` un carácter. `printf` usa especificadores como `%d`, `%.2f` y `%c` para mostrarlos.",
              instructions: "Ejecuta el ejemplo y relaciona cada especificador (`%d`, `%.2f`, `%c`) con el valor que aparece en la salida.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int edad = 12;\n  float altura = 1.5f;\n  char inicial = 'A';\n  printf(\"Edad: %d, altura: %.1f, inicial: %c\", edad, altura, inicial);\n  return 0;\n}",
              expectedOutput: "Edad: 12, altura: 1.5, inicial: A"
            }
          },
          {
            title: "Declarar e inicializar una variable",
            previousTitle: "Inicialización de Memoria",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: "Una declaración indica el tipo y el nombre de una variable. Al inicializarla, le das un valor desde el comienzo, por ejemplo: `int intentos = 3;`.",
              instructions: "Declara `intentos`, asígnale el valor 3 y muéstralo con `printf` usando `%d`.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  // TODO: declara intentos y asígnale 3\n  // TODO: muestra intentos con printf\n  \n  return 0;\n}",
              expectedOutput: "3"
            }
          },
          {
            title: "Formatear la salida",
            previousTitle: "Formateo de Flujo",
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: "`printf` permite combinar texto y variables. `%d` se reemplaza por un entero y `%s` por una cadena terminada en `\\0`.",
              instructions: "Completa `printf` para mostrar `Sector: 7, estado: activo`, usando `sector` para el número y `%s` para el texto.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int sector = 7;\n  char estado[] = \"activo\";\n  // TODO: combina sector y estado con printf\n  \n  return 0;\n}",
              expectedOutput: "Sector: 7, estado: activo"
            }
          },
          {
            title: "Calcular con operadores",
            previousTitle: "ALU Aritmética",
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: "Los operadores `+`, `-`, `*` y `/` realizan suma, resta, multiplicación y división. El resultado se puede guardar en otra variable.",
              instructions: "Calcula `(base * multiplier) + bonus`, guarda el valor en `total` y muéstralo con `%d`.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int base = 100, multiplier = 4, bonus = 50;\n  // TODO: Calcula e imprime el resultado de (base * multiplier) + bonus\n  \n  return 0;\n}",
              expectedOutput: "450"
            }
          },
          {
            title: "Mostrar un carácter con printf",
            previousTitle: "Diagnóstico Central",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 50,
            content: {
              theory: "`%c` es el especificador de `printf` para un carácter. Debe corresponder al tipo del argumento que se muestra.",
              instructions: "Completa la llamada a `printf` para mostrar la inicial `A` usando `%c`.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  char inicial = 'A';\n  // Muestra inicial con el especificador adecuado\n  return 0;\n}",
              expectedOutput: "A"
            }
          }
        ]
      },
      {
        concept: {
          slug: "c-logic-gates",
          title: "Condiciones y bucles",
          description: "Controla el flujo con `if`, `switch`, `while`, `for`, `break` y `continue`.",
          orderIndex: 2
        },
        lessons: [
          {
            title: "Elegir qué ejecutar con if y else",
            previousTitle: "Bifurcación Condicional",
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: "`if` ejecuta un bloque cuando su condición es verdadera. `else` permite definir qué ocurre cuando es falsa.",
              instructions: "Completa el condicional: muestra `Alert` cuando `breach` valga 1 y `Secure` en caso contrario.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int breach = 1;\n  // TODO: Escribe el condicional if/else para imprimir 'Alert' o 'Secure'\n  \n  return 0;\n}",
              expectedOutput: "Alert"
            }
          },
          {
            title: "Elegir una opción con switch",
            previousTitle: "Matrices Switch",
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: "`switch` compara una expresión entera con varios `case`. `break` termina el caso para evitar continuar en el siguiente.",
              instructions: "Ejecuta el ejemplo y localiza el caso que corresponde a `opCode` igual a 2.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int opCode = 2;\n  switch(opCode) {\n    case 1: printf(\"Init\"); break;\n    case 2: printf(\"Execute\"); break;\n    default: printf(\"Halt\");\n  }\n  return 0;\n}",
              expectedOutput: "Execute"
            }
          },
          {
            title: "Repetir mientras se cumpla una condición",
            previousTitle: "Bucles While",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: "`while` repite su bloque mientras la condición sea distinta de cero. Cambia la variable de control dentro del bloque para que termine.",
              instructions: "Completa el `while` para mostrar `countdown` desde 3 hasta 1 y decrementar el contador en cada vuelta.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int countdown = 3;\n  // TODO: Escribe un bucle while aquí para imprimir y decrementar 'countdown'\n  \n  return 0;\n}",
              expectedOutput: "321"
            }
          },
          {
            title: "Recorrer valores con for",
            previousTitle: "Iteradores For",
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: "`for` reúne la inicialización, la condición y la actualización del contador. Es útil cuando el recorrido tiene un inicio y un final conocidos.",
              instructions: "Usa `for` para mostrar 2, 4 y 6 separados por espacios.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  // TODO: Escribe tu bucle for para imprimir '2 4 6 '\n  \n  return 0;\n}",
              expectedOutput: "2 4 6 "
            }
          },
          {
            title: "Controlar un bucle con break",
            previousTitle: "Interrupciones de Bucle",
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: "`break` termina inmediatamente el bucle más cercano. `continue` omite el resto de la iteración y pasa a la siguiente.",
              instructions: "Recorre del 1 al 5. Muestra cada número y termina el bucle cuando llegue a 4.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  // TODO: Haz un bucle del 1 al 5, imprime el número, y usa break si es 4\n  \n  return 0;\n}",
              expectedOutput: "1234"
            }
          },
          {
            title: "Recorrer múltiplos con un bucle",
            previousTitle: "Descifra el Código de Acceso",
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: "Un bucle puede actualizar el contador por más de uno en cada iteración. Esto permite recorrer múltiplos sin calcular cada valor por separado.",
              instructions: "Usa un bucle para mostrar los múltiplos de 3 desde 3 hasta 15, sin espacios entre ellos.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  // Recorre los múltiplos de 3 e imprímelos\n  return 0;\n}",
              expectedOutput: "3691215"
            }
          }
        ]
      },
      {
        concept: {
          slug: "c-memory-pointers",
          title: "Punteros y direcciones",
          description: "Obtén direcciones, lee y modifica valores mediante punteros y practica el paso de direcciones a funciones.",
          orderIndex: 3
        },
        lessons: [
          {
            previousTitle: "La Matriz de Memoria",
            title: "Guardar una dirección en un puntero",
            type: LessonType.INTRO,
            xpReward: 15,
            content: {
              theory: "El operador `&` obtiene la dirección de una variable. Un puntero almacena una dirección compatible con el tipo al que apunta.",
              instructions: "Declara `ptr` como puntero a `int` y asígnale la dirección de `valor`. Muestra `Enlazado` cuando apunte a esa variable.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int valor = 101;\n  // Declara ptr y asígnale la dirección de valor\n  printf(\"Enlazado\");\n  return 0;\n}",
              expectedOutput: "Enlazado"
            }
          },
          {
            previousTitle: "Protocolos de Desreferenciación",
            title: "Leer el valor apuntado",
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: "El operador `*` aplicado a un puntero accede al valor almacenado en la dirección que contiene.",
              instructions: "Ejecuta el ejemplo y compara el puntero `ptr` con el valor que se obtiene al desreferenciarlo.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int node = 99;\n  int *ptr = &node;\n  printf(\"Value: %d\", *ptr);\n  return 0;\n}",
              expectedOutput: "Value: 99"
            }
          },
          {
            previousTitle: "Mutación de Puntero",
            title: "Modificar una variable a través de un puntero",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: "Asignar a `*p` cambia la variable a la que apunta `p`. La variable original conserva el nuevo valor.",
              instructions: "Resta 50 a `shield` a través de `p` y muestra el valor actualizado.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int shield = 100;\n  int *p = &shield;\n  // TODO: Disminuye 'shield' en 50 desreferenciando el puntero 'p'\n  \n  printf(\"%d\", shield);\n  return 0;\n}",
              expectedOutput: "50"
            }
          },
          {
            previousTitle: "El Vector Nulo",
            title: "Comprobar un puntero nulo",
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: "`NULL` representa un puntero que no apunta a un objeto válido. Comprueba el puntero antes de desreferenciarlo.",
              instructions: "Inicializa `ptr` como `NULL` y muestra `Nulo` si no apunta a un valor.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  // Declara ptr como puntero nulo y compruébalo\n  return 0;\n}",
              expectedOutput: "Nulo"
            }
          },
          {
            title: "Desreferenciar un puntero",
            previousTitle: "Suma de Comprobación de Memoria",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 40,
            content: {
              theory: "`*ptr` lee o modifica el valor apuntado por `ptr`; `&valor` obtiene una dirección. El mismo símbolo `*` se usa en declaraciones de punteros y al desreferenciarlos.",
              instructions: "Usa `*ptr` para mostrar el valor de `dato` a través del puntero.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int dato = 42;\n  int *ptr = &dato;\n  // Muestra el valor usando ptr\n  return 0;\n}",
              expectedOutput: "42"
            }
          },
          {
            title: "Intercambiar valores con punteros",
            previousTitle: "Intercambio de Direcciones",
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: "Los punteros permiten modificar valores originales desde sus direcciones. Una variable temporal ayuda a intercambiar dos valores sin perder ninguno.",
              instructions: "Intercambia los valores de `a` y `b` usando `pa` y `pb`, y muestra primero `a` y luego `b`.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int a = 10, b = 20;\n  int *pa = &a, *pb = &b;\n  int temp;\n  // TODO: Intercambia los valores de 'a' y 'b' usando los punteros 'pa' y 'pb'\n  \n  printf(\"%d %d\", a, b);\n  return 0;\n}",
              expectedOutput: "20 10"
            }
          }
        ]
      },
      {
        concept: {
          slug: "c-data-blocks",
          title: "Arreglos y cadenas",
          description: "Guarda secuencias de elementos del mismo tipo, recórrelas y trabaja con cadenas terminadas en nulo.",
          orderIndex: 4
        },
        lessons: [
          {
            previousTitle: "Memoria Contigua",
            title: "Declarar y consultar un arreglo",
            type: LessonType.INTRO,
            xpReward: 15,
            content: {
              theory: "Un arreglo contiene varios valores del mismo tipo y sus índices empiezan en cero. El segundo elemento se consulta con el índice `1`.",
              instructions: "Declara `valores` con 1, 2 y 3, y muestra el segundo elemento.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  // Declara el arreglo e imprime su segundo elemento\n  return 0;\n}",
              expectedOutput: "2"
            }
          },
          {
            previousTitle: "Arrays Terminados en Nulo",
            title: "Representar texto con una cadena de C",
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: "Una cadena de C es un arreglo de caracteres que termina con `\\0`. El especificador `%s` muestra sus caracteres hasta ese terminador.",
              instructions: "Ejecuta el ejemplo y observa cómo el arreglo de caracteres se muestra como texto.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  char signal[] = {'S', 'O', 'S', '\\0'};\n  printf(\"Signal: %s\", signal);\n  return 0;\n}",
              expectedOutput: "Signal: SOS"
            }
          },
          {
            previousTitle: "Recorrido de Array",
            title: "Recorrer un arreglo con for",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: "Un bucle `for` permite visitar cada índice de un arreglo. Si conoces su tamaño, la condición puede comprobar que el índice siga dentro de sus límites.",
              instructions: "Recorre todos los elementos de `data` e imprímelos juntos, sin espacios.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int data[] = {4, 8, 15, 16, 23, 42};\n  // TODO: Escribe el bucle for aquí para imprimir todos los elementos\n  \n  return 0;\n}",
              expectedOutput: "4815162342"
            }
          },
          {
            previousTitle: "Aritmética de Punteros",
            title: "Relacionar arreglos y punteros",
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: "En una expresión, el nombre de un arreglo puede convertirse en un puntero a su primer elemento. `*(arr + i)` accede al elemento de índice `i`.",
              instructions: "Usa aritmética de punteros para mostrar el tercer elemento de `arr`.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int arr[] = {100, 200, 300, 400};\n  // TODO: Imprime el 3er elemento de 'arr' usando aritmética de punteros\n  \n  return 0;\n}",
              expectedOutput: "300"
            }
          },
          {
            title: "Mantener los accesos dentro del arreglo",
            previousTitle: "Desbordamiento de Búfer",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 40,
            content: {
              theory: "C no comprueba automáticamente que un índice esté dentro del arreglo. Comprueba el tamaño antes de leer o escribir elementos.",
              instructions: "Completa la condición del bucle para mostrar los tres elementos sin acceder fuera del arreglo.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  int valores[] = {4, 8, 12};\n  int cantidad = 3;\n  for (int i = 0; i < 0; i++) {\n    printf(\"%d \", valores[i]);\n  }\n  return 0;\n}",
              expectedOutput: "4 8 12 "
            }
          },
          {
            title: "Actualizar un carácter de la cadena",
            previousTitle: "Descifrado de Código",
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: "Los arreglos de caracteres modificables permiten cambiar un carácter específico usando su índice. La cadena debe conservar el terminador nulo.",
              instructions: "Cambia el carácter del índice 2 en `texto` por `R` para que se muestre `CERO`.",
              initialCode: "#include <stdio.h>\n\nint main() {\n  char texto[] = \"CEAO\";\n  // Actualiza el carácter del índice 2\n  printf(\"%s\", texto);\n  return 0;\n}",
              expectedOutput: "CERO"
            }
          }
        ]
      },
      {
        concept: {
          slug: "c-modular-functions",
          title: "Funciones",
          description: "Declara funciones, devuelve resultados, pasa argumentos y usa punteros para modificar datos del llamador.",
          orderIndex: 5
        },
        lessons: [
          {
            previousTitle: "Definiciones de Subrutina",
            title: "Definir y llamar una función",
            type: LessonType.INTRO,
            xpReward: 15,
            content: {
              theory: "Una función agrupa instrucciones para reutilizarlas. Su declaración indica el tipo de retorno, nombre y parámetros; una función `void` no devuelve un valor.",
              instructions: "Llama a `mostrarMensaje` desde `main` para que aparezca `Hola`.",
              initialCode: "#include <stdio.h>\n\nvoid mostrarMensaje() {\n  printf(\"Hola\");\n}\n\nint main() {\n  // Llama a mostrarMensaje\n  return 0;\n}",
              expectedOutput: "Hola"
            }
          },
          {
            previousTitle: "Cargas Útiles de Retorno",
            title: "Devolver un resultado desde una función",
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: "Una función con tipo de retorno distinto de `void` entrega su resultado con `return`. El código que la llama puede guardar ese valor en una variable.",
              instructions: "Ejecuta el ejemplo y verifica que `calculateCoreTemp(40)` devuelve 95, valor que se muestra con `printf`.",
              initialCode: "#include <stdio.h>\n\nint calculateCoreTemp(int base) {\n  return base * 2 + 15;\n}\n\nint main() {\n  int temp = calculateCoreTemp(40);\n  printf(\"Temp: %d\", temp);\n  return 0;\n}",
              expectedOutput: "Temp: 95"
            }
          },
          {
            previousTitle: "Paso por Valor",
            title: "Pasar argumentos por valor",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: "C pasa argumentos por valor: la función recibe una copia del argumento. El valor original permanece igual si se modifica la copia.",
              instructions: "Crea una función 'addTen(int x)' que devuelva x + 10. Llámala con 5 e imprime el resultado.",
              initialCode: "#include <stdio.h>\n\n// TODO: Define la función addTen(int x) aquí\n\nint main() {\n  // TODO: Llama a addTen(5) e imprime el resultado\n  \n  return 0;\n}",
              expectedOutput: "15"
            }
          },
          {
            previousTitle: "Paso por Referencia",
            title: "Modificar un valor mediante un puntero",
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: "C no tiene parámetros por referencia. Una función puede modificar una variable del llamador si recibe un puntero a ella.",
              instructions: "Completa 'upgradeLevel' para sumar 1 al objetivo del puntero a entero. Pásale la dirección de 'level'.",
              initialCode: "#include <stdio.h>\n\nvoid upgradeLevel(int *lvlPtr) {\n  // TODO: Incrementa el valor en la dirección lvlPtr en 1\n  \n}\n\nint main() {\n  int level = 5;\n  // TODO: Llama a upgradeLevel pasándole la dirección de 'level'\n  \n  printf(\"%d\", level);\n  return 0;\n}",
              expectedOutput: "6"
            }
          },
          {
            title: "Usar datos locales en una función",
            previousTitle: "Análisis de la Pila de Llamadas",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 40,
            content: {
              theory: "Cada llamada a una función tiene sus propios parámetros y variables locales. Al terminar la llamada, el control vuelve al punto que la invocó.",
              instructions: "Completa `doble` para calcular un valor local y devolverlo a `main`.",
              initialCode: "#include <stdio.h>\n\nint doble(int numero) {\n  int resultado = 0;\n  // Calcula el doble\n  return resultado;\n}\n\nint main() {\n  printf(\"%d\", doble(6));\n  return 0;\n}",
              expectedOutput: "12"
            }
          },
          {
            title: "Calcular factorial con una función",
            previousTitle: "Subrutina de Suma de Comprobación",
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: "El factorial de un entero no negativo es el producto de los valores desde 1 hasta ese número. Por convención, `0!` es 1. Una función puede calcularlo con un bucle.",
              instructions: "Implementa `factorial` para que calcule el factorial de cualquier entero no negativo. La llamada de ejemplo muestra 120.",
              initialCode: "int factorial(int n) {\n  // Calcula y devuelve el factorial de n\n  return 1;\n}",
              expectedOutput: "120",
              hiddenValidation: {
                prefixCode: "#include <stdio.h>\n",
                sampleHarness: "\nint main() { printf(\"%d\", factorial(5)); return 0; }\n",
                hiddenHarness: "\nint main() { if (factorial(0) != 1 || factorial(1) != 1 || factorial(6) != 720 || factorial(7) != 5040) return 1; printf(\"OK\"); return 0; }\n",
                hiddenExpectedOutput: "OK"
              }
            }
          }
        ]
      },
      {
        concept: {
          slug: "c-complex-constructs",
          title: "Estructuras",
          description: "Define tipos de datos propios para agrupar y acceder a valores relacionados.",
          orderIndex: 6
        },
        lessons: [
          {
            previousTitle: "Esquemas Personalizados (Structs)",
            title: "Agrupar campos con struct",
            type: LessonType.INTRO,
            xpReward: 15,
            content: {
              theory: "`struct` define un tipo que agrupa campos relacionados. Cada instancia contiene sus propios valores para esos campos.",
              instructions: "Crea un `Drone`, asigna 1 a `id` y 99.5 a `battery`, y muestra ambos campos.",
              initialCode: "#include <stdio.h>\n\nstruct Drone {\n  int id;\n  float battery;\n};\n\nint main() {\n  // TODO: Crea una instancia de Drone, establece id=1, battery=99.5, e imprime\n  \n  return 0;\n}",
              expectedOutput: "1 99.50"
            }
          },
          {
            previousTitle: "Alias de Tipos",
            title: "Crear un alias de tipo con typedef",
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: "`typedef` crea un nombre alternativo para un tipo. Se usa con frecuencia para declarar structs sin repetir `struct` cada vez.",
              instructions: "Ejecuta el ejemplo y observa cómo se declara una variable `Vector2D` usando el alias.",
              initialCode: "#include <stdio.h>\n\ntypedef struct {\n  int x;\n  int y;\n} Vector2D;\n\nint main() {\n  Vector2D v1 = {10, 20};\n  printf(\"X:%d Y:%d\", v1.x, v1.y);\n  return 0;\n}",
              expectedOutput: "X:10 Y:20"
            }
          },
          {
            previousTitle: "Punteros a Structs",
            title: "Acceder a campos mediante un puntero",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: "El operador `->` accede a un campo de una estructura a través de un puntero. Equivale a desreferenciar y luego usar el operador punto.",
              instructions: "Dado un puntero 'p' a un struct User, usa '->' para establecer su 'accessLevel' a 5. Imprímelo.",
              initialCode: "#include <stdio.h>\n\ntypedef struct {\n  int accessLevel;\n} User;\n\nint main() {\n  User u;\n  User *p = &u;\n  // TODO: Establece accessLevel a 5 usando el puntero 'p' (p->)\n  \n  printf(\"%d\", u.accessLevel);\n  return 0;\n}",
              expectedOutput: "5"
            }
          },
          {
            previousTitle: "Array de Esquemas",
            title: "Guardar estructuras en un arreglo",
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: "Un arreglo puede contener varias instancias del mismo `struct`. Cada elemento se consulta con un índice y sus campos con el operador punto.",
              instructions: "Crea un array de dos structs 'Node'. Establece el 'active' del primer nodo a 1 y el del segundo a 0. Imprímelos.",
              initialCode: "#include <stdio.h>\n\ntypedef struct {\n  int active;\n} Node;\n\nint main() {\n  // TODO: Crea un array de 2 Nodes, inicializa 'active' a 1 y 0 respectivamente, e imprime\n  \n  return 0;\n}",
              expectedOutput: "1 0"
            }
          },
          {
            title: "Actualizar una estructura desde una función",
            previousTitle: "Actualización de Base de Datos",
            type: LessonType.EXERCISE_FREE,
            xpReward: 50,
            content: {
              theory: "Una función puede recibir un puntero a un `struct` para actualizar sus campos. El operador `->` permite acceder a esos campos.",
              instructions: "Escribe una función 'updateStatus(Sector *s)' que establezca el 'status' del Sector en 9. Llámala desde main.",
              initialCode: "#include <stdio.h>\n\ntypedef struct {\n  int id;\n  int status;\n} Sector;\n\n// TODO: Escribe la función updateStatus(Sector *s)\n\nint main() {\n  Sector sec = {7, 0};\n  // TODO: Llama a updateStatus pasándole la dirección de sec e imprime el nuevo status\n  \n  return 0;\n}",
              expectedOutput: "9"
            }
          }
        ]
      },
      {
        concept: {
          slug: "c-dynamic-memory",
          title: "Memoria dinámica",
          description: "Solicita, inicializa, redimensiona y libera memoria dinámica con `malloc`, `calloc`, `realloc` y `free`.",
          orderIndex: 7
        },
        lessons: [
          {
            previousTitle: "Asignación del Montículo (Heap)",
            title: "Reservar memoria con malloc",
            type: LessonType.INTRO,
            xpReward: 15,
            content: {
              theory: "`malloc` solicita una cantidad de bytes en tiempo de ejecución y devuelve un puntero. Comprueba que no sea `NULL` antes de usarlo y libera el bloque con `free`.",
              instructions: "Asigna un entero en el montículo usando malloc. Establece su valor a 77, imprímelo y retorna.",
              initialCode: "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  // TODO: Asigna un int usando malloc, establece el valor a 77, e imprímelo\n  \n  return 0;\n}",
              expectedOutput: "77"
            }
          },
          {
            previousTitle: "Asignación Puesta a Cero",
            title: "Inicializar memoria con calloc",
            type: LessonType.DEMO,
            xpReward: 15,
            content: {
              theory: "`calloc(cantidad, tamaño)` reserva espacio para varios elementos y pone todos sus bytes en cero.",
              instructions: "Ejecuta el ejemplo y observa que cada entero reservado comienza con valor cero.",
              initialCode: "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int *arr = calloc(3, sizeof(int));\n  printf(\"%d %d %d\", arr[0], arr[1], arr[2]);\n  free(arr);\n  return 0;\n}",
              expectedOutput: "0 0 0"
            }
          },
          {
            previousTitle: "Desasignación de Memoria",
            title: "Liberar un bloque con free",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 20,
            content: {
              theory: "Cada bloque reservado con `malloc` o `calloc` debe liberarse con `free` cuando ya no se necesita.",
              instructions: "Asigna un puntero a carácter 'secret' con malloc(1). Libéralo después. Imprime 'Freed'.",
              initialCode: "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  char *secret = malloc(1);\n  // TODO: Libera la memoria asignada a 'secret'\n  \n  printf(\"Freed\");\n  return 0;\n}",
              expectedOutput: "Freed"
            }
          },
          {
            previousTitle: "Redimensionamiento Dinámico",
            title: "Cambiar el tamaño de un bloque con realloc",
            type: LessonType.EXERCISE_FREE,
            xpReward: 25,
            content: {
              theory: "`realloc` cambia el tamaño de un bloque previamente reservado y conserva los datos que caben en el nuevo tamaño. Guarda el resultado antes de continuar trabajando con el bloque.",
              instructions: "Redimensiona 'block' para contener 2 enteros en lugar de 1. Establece el segundo entero a 88 e imprímelo.",
              initialCode: "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int *block = malloc(sizeof(int));\n  block[0] = 44;\n  // TODO: Usa realloc para redimensionar 'block' a contener 2 enteros y establece block[1] a 88\n  \n  printf(\"%d\", block[1]);\n  return 0;\n}",
              expectedOutput: "88"
            }
          },
          {
            title: "Liberar memoria después de usarla",
            previousTitle: "Fuga de Memoria",
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 50,
            content: {
              theory: "Una fuga de memoria ocurre cuando el programa pierde acceso a un bloque reservado sin liberarlo. Usa `free` una vez que termines con el puntero.",
              instructions: "Completa el programa para liberar el entero reservado antes de terminar.",
              initialCode: "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int *valor = malloc(sizeof(int));\n  if (valor == NULL) return 1;\n  *valor = 7;\n  // Libera la memoria\n  printf(\"Liberado\");\n  return 0;\n}",
              expectedOutput: "Liberado"
            }
          }
        ]
      }
    ]
  };
  return enrichNativeLanguageSeed(seed, 'c');
};
