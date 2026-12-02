import { LessonType } from '@prisma/client';
import { enrichNativeLanguageSeed } from './native-language-curriculum';
import { SeederFunction, LanguageSeed } from './types';

export const getCppSeed: SeederFunction = async (prisma) => {
  const seed: LanguageSeed = {
    slug: 'cpp',
    name: 'C++',
    version: '17',
    sections: [
      {
      concept: { slug: "phase-1-boot-sequence-core-mechanics", title: "Fundamentos de C++", description: "Muestra texto, declara valores, trabaja con cadenas y realiza operaciones básicas.", orderIndex: 1 },
      lessons: [
          {
            title: "Tu primer programa en C++",
            previousTitle: "Protocolo de Inicialización",
            
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: "Un programa C++ comienza en `main`. Para mostrar texto en la consola se usa `std::cout` junto con la biblioteca `<iostream>`.",
              instructions: "Completa el programa para que muestre `Hola, mundo`.",
              initialCode: "#include <iostream>\n\nint main() {\n  // TODO: muestra Hola, mundo con std::cout\n  \n  return 0;\n}",
              expectedOutput: "Hola, mundo"
            }
          },
          {
            title: "Usar std::cout",
            previousTitle: "Directivas y Espacios de Nombres",
            
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: "`#include <iostream>` permite usar herramientas de entrada y salida. `std::` indica que `cout` pertenece al espacio de nombres estándar.",
              instructions: "Ejecuta el ejemplo y observa el uso de `std::cout` para mostrar un mensaje.",
              initialCode: "#include <iostream>\n\nint main() {\n  std::cout << \"Hola desde C++\";\n  return 0;\n}",
              expectedOutput: "Hola desde C++"
            }
          },
          {
            title: "Declarar una variable entera",
            previousTitle: "Variables Primitivas",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "Una variable tiene un tipo y un nombre. En C++, `int` guarda números enteros; la declaración también puede darle un valor inicial.",
              instructions: "Cambia el valor inicial de `cantidad` a 3. Conserva su tipo `int` y la línea que muestra su valor con `std::cout`.",
              initialCode: "#include <iostream>\n\nint main() {\n  int cantidad = 0;  // TODO: cambia su valor a 3\n  std::cout << cantidad;\n  return 0;\n}",
              expectedOutput: "3"
            }
          },
          {
            title: "Guardar texto con std::string",
            previousTitle: "El Estándar String",
            
            type: LessonType.EXERCISE_FREE,
            xpReward: 10,
            content: {
              theory: "`std::string`, disponible al incluir `<string>`, permite guardar y trabajar con texto en C++. Se puede mostrar con `std::cout`.",
              instructions: "Crea `std::string mensaje` con el texto `Estoy aprendiendo C++` y muéstralo.",
              initialCode: "#include <iostream>\n#include <string>\n\nint main() {\n  // TODO: crea mensaje con el texto indicado\n  // TODO: muestra mensaje con std::cout\n  return 0;\n}",
              expectedOutput: "Estoy aprendiendo C++"
            }
          },
          {
            title: "Calcular con operadores",
            previousTitle: "Operadores Matemáticos",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "Los operadores `+`, `-`, `*` y `/` permiten realizar operaciones matemáticas. Cuando ambos valores son enteros, la división descarta los decimales.",
              instructions: "Calcula el total de 2 sesiones por día durante 5 días. Guarda el resultado en `total` y muéstralo.",
              initialCode: "#include <iostream>\n\nint main() {\n  int sesionesPorDia = 2;\n  int dias = 5;\n  int total = 0; // TODO: calcula sesionesPorDia * dias\n  std::cout << total;\n  return 0;\n}",
              expectedOutput: "10"
            }
          },
          {
            title: "Mostrar un mensaje en la consola",
            previousTitle: "Jefe: Prueba de Conocimiento - Conceptos Básicos",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "`std::cout` envía valores a la salida estándar. El operador `<<` inserta el texto o valor que quieres mostrar.",
              instructions: "Completa el programa para que `std::cout` muestre `Hola, C++`.",
              initialCode: "#include <iostream>\n\nint main() {\n  // Muestra Hola, C++ con std::cout\n  return 0;\n}",
              expectedOutput: "Hola, C++"
            }
          }
        ]
      },
      {
      concept: { slug: "phase-2-conditional-branches-data-flow", title: "Condiciones y bucles", description: "Toma decisiones y repite instrucciones con condicionales y bucles.", orderIndex: 2 },
      lessons: [
          {
            title: "Sentencias If/Else",
            
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: "Una sentencia `if` evalúa una condición booleana y ejecuta su bloque cuando es verdadera. `else` define la alternativa.",
              instructions: "Si `aprobado` es verdadero, muestra `Aprobado`; en caso contrario, muestra `Pendiente`.",
              initialCode: "#include <iostream>\n\nint main() {\n  bool aprobado = true;\n  // Escribe tu sentencia if/else aquí\n  return 0;\n}",
              expectedOutput: "Aprobado"
            }
          },
          {
            title: "Operadores Lógicos",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "Los operadores `&&`, `||` y `!` combinan o invierten condiciones booleanas.",
              instructions: "Comprueba que `esAdministrador` y `tienePermiso` sean verdaderos para mostrar `Puede continuar`.",
              initialCode: "#include <iostream>\n\nint main() {\n  bool esAdministrador = true;\n  bool tienePermiso = true;\n  // Comprueba ambas condiciones y muestra el mensaje\n  return 0;\n}",
              expectedOutput: "Puede continuar"
            }
          },
          {
            title: "Seleccionar una opción con switch",
            previousTitle: "La Sentencia Switch",
            
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: "`switch` compara una expresión entera con varios `case`. `break` termina un caso; `default` cubre los valores restantes.",
              instructions: "Ejecuta el ejemplo y observa qué mensaje corresponde al puerto 80.",
              initialCode: "#include <iostream>\n\nint main() {\n  int port = 80;\n  switch (port) {\n    case 80:\n      std::cout << \"HTTP Traffic\";\n      break;\n    case 443:\n      std::cout << \"HTTPS Traffic\";\n      break;\n    default:\n      std::cout << \"Unknown Port\";\n  }\n  return 0;\n}",
              expectedOutput: "HTTP Traffic"
            }
          },
          {
            title: "Repetir instrucciones con while",
            previousTitle: "Bucles While y Do-While",
            type: LessonType.EXERCISE_FREE,
            xpReward: 10,
            content: {
              theory: "Un bucle `while` ejecuta continuamente su bloque siempre que la condición se evalúe como verdadera. Un bucle `do-while` se ejecuta al menos una vez antes de verificar su condición.",
              instructions: "Completa el `while` para mostrar 3, 2, 1 y después `Listo`.",
              initialCode: "#include <iostream>\n\nint main() {\n  int count = 3;\n  // Muestra count y disminúyelo mientras sea mayor que cero\n  std::cout << \"Listo\";\n  return 0;\n}",
              expectedOutput: "321Listo"
            }
          },
          {
            title: "Bucles For",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "El bucle `for` condensa la inicialización, la verificación de condición y la iteración en una sola sentencia: `for (inicio; condición; incremento)`.",
              instructions: "Usa un bucle `for` para mostrar los valores del 1 al 5, cada uno en una línea.",
              initialCode: "#include <iostream>\n\nint main() {\n  // Recorre del 1 al 5 e imprime cada valor seguido de un salto de línea\n  return 0;\n}",
              expectedOutput: "1\n2\n3\n4\n5"
            }
          },
          {
            title: "Filtrar valores pares en un bucle",
            previousTitle: "Jefe: Descifrado de Algoritmos",
            
            type: LessonType.EXERCISE_FREE,
            xpReward: 10,
            content: {
              theory: "Combina un bucle y una condición para seleccionar los elementos que cumplen una regla.",
              instructions: "Recorre del 1 al 10 y muestra solo los números pares, sin espacios.",
              initialCode: "#include <iostream>\n\nint main() {\n  // TODO: Escribe la lógica para imprimir los números pares del 1 al 10\n  \n  return 0;\n}",
              expectedOutput: "246810"
            }
          }
        ]
      },
      {
      concept: { slug: "phase-3-data-structures-iteration", title: "Arreglos y colecciones", description: "Recorre secuencias y elige entre arreglos de tamaño fijo y vectores dinámicos.", orderIndex: 3 },
      lessons: [
          {
            title: "Consultar elementos de un arreglo",
            previousTitle: "Arreglos Estilo C",
            
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: "Un arreglo de estilo C almacena una cantidad fija de elementos del mismo tipo. Sus índices empiezan en cero y deben mantenerse entre `0` y `tamaño - 1`.",
              instructions: "Muestra el tercer valor de `serverNodes`, que está en el índice 2.",
              initialCode: "#include <iostream>\n\nint main() {\n  int serverNodes[5] = {10, 20, 30, 40, 50};\n  // Imprime el 3er nodo (valor 30)\n  \n  return 0;\n}",
              expectedOutput: "30"
            }
          },
          {
            title: "Recorrer un arreglo con for",
            previousTitle: "Iterando Arreglos",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "Un arreglo de C++ no guarda su longitud como parte del tipo. Para arreglos locales, `sizeof(arreglo) / sizeof(arreglo[0])` calcula la cantidad de elementos.",
              instructions: "Recorre `ports` hasta `size` e imprime cada puerto en una línea.",
              initialCode: "#include <iostream>\n\nint main() {\n  int ports[] = {21, 22, 80, 443};\n  int size = sizeof(ports) / sizeof(ports[0]);\n  // Recorre el arreglo e imprime cada puerto seguido de un salto de línea\n  return 0;\n}",
              expectedOutput: "21\n22\n80\n443"
            }
          },
          {
            previousTitle: "std::array",
            title: "Usar arreglos de tamaño fijo con std::array",
            
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: "`std::array<T, N>` envuelve un arreglo de tamaño fijo y ofrece métodos como `.size()` y `.front()`.",
              instructions: "Ejecuta el ejemplo y observa el tamaño del arreglo y su primer elemento.",
              initialCode: "#include <iostream>\n#include <array>\n\nint main() {\n  std::array<int, 3> keys = {101, 202, 303};\n  std::cout << keys.size() << \"-\" << keys.front();\n  return 0;\n}",
              expectedOutput: "3-101"
            }
          },
          {
            previousTitle: "std::vector",
            title: "Agregar elementos a un std::vector",
            
            type: LessonType.EXERCISE_FREE,
            xpReward: 10,
            content: {
              theory: "`std::vector` en `<vector>` es un arreglo dinámico. Se redimensiona automáticamente cuando se agregan elementos mediante `.push_back()`. Es el contenedor de secuencias por defecto en C++.",
              instructions: "Incluye `<vector>`, crea `logs`, agrega 404 y 500 con `push_back` y muestra el primer elemento.",
              initialCode: "#include <iostream>\n// TODO: Incluye vector\n\nint main() {\n  // TODO: Crea el vector logs y agrega 404 y 500\n  // TODO: Imprime el primer elemento\n  return 0;\n}",
              expectedOutput: "404"
            }
          },
          {
            previousTitle: "Bucles For Basados en Rangos",
            title: "Recorrer un vector con for basado en rangos",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "El `for` basado en rangos visita cada elemento de un contenedor sin tener que gestionar índices.",
              instructions: "Recorre `palabras` con un `for` basado en rangos e imprime cada valor en una línea.",
              initialCode: "#include <iostream>\n#include <vector>\n#include <string>\n\nint main() {\n  std::vector<std::string> palabras = {\"casa\", \"libro\"};\n  // Recorre palabras e imprime cada una en una línea\n  return 0;\n}",
              expectedOutput: "casa\nlibro"
            }
          },
          {
            title: "Crear un arreglo de tamaño dinámico",
            previousTitle: "Jefe: Prueba de Manipulación de Datos",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "`std::vector` es un contenedor secuencial que puede cambiar de tamaño. `push_back` agrega elementos al final y `size()` devuelve cuántos contiene.",
              instructions: "Crea un vector con los valores 4 y 8, agrega 12 y muestra cuántos elementos contiene.",
              initialCode: "#include <iostream>\n#include <vector>\n\nint main() {\n  std::vector<int> valores;\n  // Agrega 4, 8 y 12; muestra el tamaño\n  return 0;\n}",
              expectedOutput: "3"
            }
          }
        ]
      },
      {
      concept: { slug: "phase-4-modular-subroutines-functions", title: "Funciones", description: "Define funciones reutilizables, pasa argumentos, devuelve resultados y practica sobrecarga.", orderIndex: 4 },
      lessons: [
          {
            title: "Definir y llamar una función",
            previousTitle: "Declaración y Definición de Funciones",
            
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: "Una función agrupa instrucciones reutilizables. Su firma incluye un tipo de retorno, nombre y parámetros; `void` indica que no devuelve un valor.",
              instructions: "Define `mostrarMensaje` como función `void`, haz que muestre `Listo` y llámala desde `main`.",
              initialCode: "#include <iostream>\n\n// Define mostrarMensaje para imprimir Listo\n\nint main() {\n  // Llama a mostrarMensaje\n  return 0;\n}",
              expectedOutput: "Listo"
            }
          },
          {
            previousTitle: "Parámetros y Argumentos",
            title: "Recibir un argumento y devolver un valor",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "Las funciones aceptan entradas a través de parámetros. Cuando llamas a la función, pasas argumentos. Por defecto, los argumentos se pasan por valor (se hace una copia).",
              instructions: "Completa `sumarDiez` para que devuelva su argumento más 10.",
              initialCode: "int sumarDiez(int valor) {\n  // Devuelve valor más 10\n  return 0;\n}",
              expectedOutput: "15",
              hiddenValidation: {
                prefixCode: "#include <iostream>\n",
                sampleHarness: "\nint main() { std::cout << sumarDiez(5); return 0; }\n",
                hiddenHarness: "\nint main() { if (sumarDiez(0) != 10 || sumarDiez(-5) != 5 || sumarDiez(92) != 102) return 1; std::cout << \"OK\"; return 0; }\n",
                hiddenExpectedOutput: "OK"
              }
            }
          },
          {
            previousTitle: "Tipos de Retorno",
            title: "Devolver distintos tipos de valores",
            
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: "El tipo de retorno especifica el valor que entrega una función. Por ejemplo, `bool` representa una condición y `void` indica que no se devuelve un valor.",
              instructions: "Ejecuta el ejemplo y observa que `isSecurePort` devuelve `false` para el puerto 80, por lo que se muestra `Vulnerable`.",
              initialCode: "#include <iostream>\n\nbool isSecurePort(int port) {\n  return (port == 443 || port == 22);\n}\n\nint main() {\n  if (isSecurePort(80)) std::cout << \"Secure\";\n  else std::cout << \"Vulnerable\";\n  return 0;\n}",
              expectedOutput: "Vulnerable"
            }
          },
          {
            previousTitle: "Sobrecarga de Funciones",
            title: "Sobrecargar una función según el tipo",
            
            type: LessonType.EXERCISE_FREE,
            xpReward: 10,
            content: {
              theory: "C++ permite definir funciones con el mismo nombre si sus parámetros tienen tipos o cantidades diferentes. El compilador selecciona la versión compatible con la llamada.",
              instructions: "Define dos versiones de `mostrar`: una recibe un entero y otra una cadena. Llámalas en ese orden para mostrar `IntStr`.",
              initialCode: "#include <iostream>\n#include <string>\n\n// Define las dos sobrecargas de mostrar\n\nint main() {\n  // Llama a mostrar con un entero y una cadena\n  return 0;\n}",
              expectedOutput: "IntStr"
            }
          },
          {
            title: "Usar argumentos predeterminados",
            previousTitle: "Jefe: Lógica de Argumentos por Defecto",
            
            type: LessonType.EXERCISE_FREE,
            xpReward: 10,
            content: {
              theory: "Los parámetros pueden tener valores por defecto. Si el llamador omite el argumento, se usa el valor por defecto. Los argumentos por defecto deben ser los parámetros más a la derecha en la lista.",
              instructions: "Completa la función `connect` para que el puerto sea 80 cuando no se indique. Llama a la función solo con la dirección y muestra `192:80`.",
              initialCode: "#include <iostream>\n#include <string>\n\n// TODO: Agrega un argumento por defecto a port (= 80)\nvoid connect(std::string ip, int port) {\n  std::cout << ip << \":\" << port;\n}\n\nint main() {\n  // TODO: Llama a connect(\"192\")\n  return 0;\n}",
              expectedOutput: "192:80"
            }
          },
          {
            title: "Predecir y ejecutar llamadas con argumentos predeterminados",
            previousTitle: "Jefe: Arquitectura de Modularidad",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "Si una llamada omite un argumento, C++ usa el valor predeterminado del parámetro. Un argumento explícito reemplaza ese valor para esa llamada.",
              instructions: "Completa el programa para que muestre los resultados de `duplicar()` y `duplicar(3)`: `10 6`.",
              initialCode: "#include <iostream>\n\nint duplicar(int valor = 5) { return valor * 2; }\n\nint main() {\n  std::cout << duplicar() << \" \" << duplicar(3);\n  return 0;\n}",
              expectedOutput: "10 6"
            }
          }
        ]
      },
      {
      concept: { slug: "phase-5-memory-access-pointers-references", title: "Punteros y referencias", description: "Obtén direcciones, accede a valores y modifica datos mediante referencias y punteros.", orderIndex: 5 },
      lessons: [
          {
            previousTitle: "Direcciones de Memoria",
            title: "Obtener la dirección de una variable",
            
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: "El operador `&` obtiene la dirección de una variable. Un puntero almacena esa dirección y debe tener un tipo compatible con la variable apuntada.",
              instructions: "Guarda la dirección de `valor` en `ptr` y muestra `1` si ambos representan la misma dirección.",
              initialCode: "#include <iostream>\n\nint main() {\n  int valor = 1;\n  // Guarda &valor en un puntero y compara las direcciones\n  return 0;\n}",
              expectedOutput: "1"
            }
          },
          {
            previousTitle: "Introducción a los Punteros",
            title: "Declarar e inicializar un puntero",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "Un puntero se declara con `*` y guarda una dirección. Se puede desreferenciar con `*ptr` para acceder al valor guardado en esa dirección.",
              instructions: "Declara `ptr` para que apunte a `valor` y muestra el valor usando `*ptr`.",
              initialCode: "#include <iostream>\n\nint main() {\n  int valor = 42;\n  // Declara ptr, asígnale &valor y muestra el valor apuntado\n  return 0;\n}",
              expectedOutput: "42"
            }
          },
          {
            previousTitle: "Desreferenciando Punteros",
            title: "Modificar un valor mediante un puntero",
            
            type: LessonType.EXERCISE_FREE,
            xpReward: 10,
            content: {
              theory: "El operador `*` aplicado a un puntero accede al valor al que apunta. Asignar a `*ptr` cambia la variable original.",
              instructions: "Usa `*ptr` para cambiar `estado` a 0 y muestra el valor actualizado.",
              initialCode: "#include <iostream>\n\nint main() {\n  int estado = 1;\n  int* ptr = &estado;\n  // Cambia el valor mediante ptr\n  std::cout << estado;\n  return 0;\n}",
              expectedOutput: "0"
            }
          },
          {
            previousTitle: "Paso por Referencia",
            title: "Modificar un argumento mediante una referencia",
            
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: "Una referencia es un alias de una variable. Si una función recibe un parámetro por referencia, los cambios afectan la variable original.",
              instructions: "Ejecuta el ejemplo y observa cómo `reducirIntentos` modifica `intentos` al recibirlo por referencia.",
              initialCode: "#include <iostream>\n\nvoid reducirIntentos(int& intentos) {\n  intentos -= 1;\n}\n\nint main() {\n  int intentos = 3;\n  reducirIntentos(intentos);\n  std::cout << intentos;\n  return 0;\n}",
              expectedOutput: "2"
            }
          },
          {
            title: "Avanzar por un arreglo con un puntero",
            previousTitle: "Jefe: Aritmética de Punteros",
            
            type: LessonType.EXERCISE_FREE,
            xpReward: 10,
            content: {
              theory: "En muchas expresiones, un arreglo se convierte en un puntero a su primer elemento. La aritmética de punteros avanza según el tamaño del tipo apuntado.",
              instructions: "Usa `*(ptr + 1)` para mostrar el segundo elemento de `datos`.",
              initialCode: "#include <iostream>\n\nint main() {\n  int datos[] = {10, 20, 30};\n  int* ptr = datos;\n  // Muestra el segundo elemento usando aritmética de punteros\n  return 0;\n}",
              expectedOutput: "20"
            }
          },
          {
            title: "Liberar memoria dinámica con delete",
            previousTitle: "Jefe: Prueba de Fuga de Memoria",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "La memoria obtenida con `new` debe liberarse con `delete`. Para arreglos reservados con `new[]`, corresponde usar `delete[]`.",
              instructions: "Completa el ejemplo para mostrar el valor 7 y liberar el entero reservado con `new`.",
              initialCode: "#include <iostream>\n\nint main() {\n  int* valor = new int(7);\n  std::cout << *valor;\n  // Libera valor con delete\n  return 0;\n}",
              expectedOutput: "7"
            }
          }
        ]
      },
      {
      concept: { slug: "phase-6-object-oriented-schematics", title: "Clases y polimorfismo", description: "Modela tipos con clases, constructores, encapsulamiento, herencia y métodos virtuales.", orderIndex: 6 },
      lessons: [
          {
            previousTitle: "Clases y Objetos",
            title: "Crear una clase e instancia",
            
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: "Una clase define miembros y comportamientos. Un objeto es una instancia de esa clase con sus propios valores.",
              instructions: "Crea un objeto `Drone`, asigna 100 a su atributo `battery` y muestra el valor.",
              initialCode: "#include <iostream>\n\nclass Drone {\npublic:\n  int battery;\n};\n\nint main() {\n  // Crea el objeto y establece la batería\n  \n  return 0;\n}",
              expectedOutput: "100"
            }
          },
          {
            previousTitle: "Constructores",
            title: "Inicializar objetos con un constructor",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "Un constructor se ejecuta al crear el objeto. Puede recibir parámetros y asignar valores iniciales a los atributos.",
              instructions: "Agrega un constructor a `Server` que inicialice `uptime`. Crea una instancia con valor 99 y muestra ese atributo.",
              initialCode: "#include <iostream>\n\nclass Server {\npublic:\n  int uptime;\n  // TODO: Escribe el constructor que tome un int y lo asigne a uptime\n};\n\nint main() {\n  // TODO: Crea s1 con 99 e imprime s1.uptime\n  return 0;\n}",
              expectedOutput: "99"
            }
          },
          {
            previousTitle: "Encapsulamiento (Privado y Público)",
            title: "Controlar el acceso a atributos",
            
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: "Los miembros `private` solo se pueden usar desde la clase. Los métodos públicos pueden ofrecer operaciones controladas para leer o actualizar esos datos.",
              instructions: "Ejecuta el ejemplo y observa que `setPuntaje` y `obtenerPuntaje` permiten modificar y leer el atributo privado.",
              initialCode: "#include <iostream>\n\nclass Perfil {\nprivate:\n  int puntaje;\npublic:\n  void setPuntaje(int valor) { puntaje = valor; }\n  int obtenerPuntaje() { return puntaje; }\n};\n\nint main() {\n  Perfil perfil;\n  perfil.setPuntaje(95);\n  std::cout << perfil.obtenerPuntaje();\n  return 0;\n}",
              expectedOutput: "95"
            }
          },
          {
            previousTitle: "Herencia",
            title: "Reutilizar métodos con herencia",
            
            type: LessonType.EXERCISE_FREE,
            xpReward: 10,
            content: {
              theory: "La herencia permite que una clase derivada reutilice miembros públicos o protegidos de una clase base.",
              instructions: "Define `Animal` con `sonido()`, deriva `Gato` de `Animal` y llama al método desde un objeto `Gato`.",
              initialCode: "#include <iostream>\n\n// Define Animal con un método sonido que muestre \"Miau\"\n\n// Define Gato como clase derivada de Animal\n\nint main() {\n  // Crea un Gato y llama a sonido\n  return 0;\n}",
              expectedOutput: "Miau"
            }
          },
          {
            title: "Habilitar polimorfismo con virtual",
            previousTitle: "Jefe: Prueba de Polimorfismo",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "Una función virtual permite que una llamada a través de un puntero o referencia a la clase base invoque la implementación de la clase derivada.",
              instructions: "Declara `hablar` como virtual en la clase base para que la llamada a través de `Animal*` muestre `Miau`.",
              initialCode: "#include <iostream>\n\nclass Animal {\npublic:\n  void hablar() { std::cout << \"Sonido\"; }\n};\nclass Gato : public Animal {\npublic:\n  void hablar() { std::cout << \"Miau\"; }\n};\nint main() {\n  Gato gato;\n  Animal* animal = &gato;\n  animal->hablar();\n  return 0;\n}",
              expectedOutput: "Miau"
            }
          }
        ]
      },
      {
      concept: { slug: "phase-7-advanced-systems-stl", title: "Plantillas y biblioteca estándar", description: "Organiza datos con estructuras y contenedores, y reutiliza algoritmos con plantillas.", orderIndex: 7 },
      lessons: [
          {
            title: "Plantillas (Templates)",
            
            type: LessonType.INTRO,
            xpReward: 10,
            content: {
              theory: "Una plantilla permite escribir una función que trabaja con distintos tipos, siempre que las operaciones usadas sean válidas para esos tipos.",
              instructions: "Completa la plantilla `getMax` para devolver el mayor de sus dos argumentos y pruébala con 5 y 10.",
              initialCode: "#include <iostream>\n\n// TODO: Define template <typename T> T getMax(T a, T b)\n\nint main() {\n  // TODO: Imprime el resultado de getMax(5, 10)\n  return 0;\n}",
              expectedOutput: "10"
            }
          },
          {
            title: "Mapas y Diccionarios",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "`std::map` asocia claves con valores y mantiene sus claves ordenadas. Incluye `<map>` para usarlo.",
              instructions: "Incluye `<map>`, guarda el puntaje 95 bajo la clave `Ada` y muestra el valor asociado a esa clave.",
              initialCode: "#include <iostream>\n#include <string>\n// Incluye <map>\n\nint main() {\n  // Crea un mapa de puntajes, agrega a Ada y muestra su valor\n  return 0;\n}",
              expectedOutput: "95"
            }
          },
          {
            title: "Agrupar datos con struct",
            previousTitle: "Structs",
            
            type: LessonType.DEMO,
            xpReward: 10,
            content: {
              theory: "Un `struct` agrupa campos relacionados en un tipo. A diferencia de `class`, sus miembros son públicos de forma predeterminada.",
              instructions: "Ejecuta el ejemplo y observa cómo `Punto` agrupa las coordenadas `x` e `y`.",
              initialCode: "#include <iostream>\n\nstruct Punto {\n  int x;\n  int y;\n};\n\nint main() {\n  Punto punto{3, 4};\n  std::cout << punto.x << \" \" << punto.y;\n  return 0;\n}",
              expectedOutput: "3 4"
            }
          },
          {
            title: "Filtrar valores pares en un vector",
            previousTitle: "Jefe: Examen Final de Algoritmos",
            
            type: LessonType.EXERCISE_FREE,
            xpReward: 10,
            content: {
              theory: "Combina un bucle, una condición y `std::vector` para guardar únicamente los valores que cumplen una regla.",
              instructions: "Recorre los valores del 1 al 5, agrega los pares a `pares` y muestra cuántos quedaron.",
              initialCode: "#include <iostream>\n#include <vector>\n\nint main() {\n  std::vector<int> pares;\n  // Recorre del 1 al 5 y agrega los pares\n  // Muestra el tamaño del vector\n  return 0;\n}",
              expectedOutput: "2"
            }
          },
          {
            title: "Reservar un arreglo con unique_ptr",
            previousTitle: "Jefe: La Anulación Definitiva",
            
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 10,
            content: {
              theory: "`std::unique_ptr` administra automáticamente el recurso al que apunta. `std::make_unique<T[]>(n)` crea un arreglo dinámico cuyos elementos se liberan al salir de alcance.",
              instructions: "Crea con `std::make_unique` un arreglo de dos enteros, guarda 7 en la primera posición y muestra ese valor.",
              initialCode: "#include <iostream>\n#include <memory>\n\nint main() {\n  // Crea el arreglo dinámico y muestra su primer valor\n  return 0;\n}",
              expectedOutput: "7"
            }
          }
        ]
      }
    ]
  };
  return enrichNativeLanguageSeed(seed, 'cpp');
};
