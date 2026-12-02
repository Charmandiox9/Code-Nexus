import type { LanguageSeed, LessonExample, SeederFunction, UnitExamSeed } from './types';
import { LessonType } from '@prisma/client';
import { practical, question } from './curriculum';

export const getJavascriptSeed: SeederFunction = async () => {
  const seed: LanguageSeed = {
    slug: 'javascript',
    name: 'JavaScript',
    version: '20.20',
    sections: [
      {
        concept: {
          slug: 'basics',
          title: 'Primeros pasos con JavaScript',
          description: 'Muestra información, guarda valores y usa datos básicos para resolver pequeños problemas.',
          orderIndex: 1,
        },
        lessons: [
          {
            title: 'Mostrar un mensaje',
            previousTitle: 'Protocolo de Inicialización',
            type: LessonType.INTRO,
            xpReward: 50,
            content: {
              theory: 'JavaScript puede mostrar texto en la consola con `console.log()`. El código se ejecuta de arriba hacia abajo, empezando por la primera instrucción.',
              instructions: 'Añade una llamada a `console.log()` que muestre `Hola, mundo` en la consola.',
              initialCode: '// TODO: Muestra Hola, mundo en la consola\n',
              expectedOutput: 'Hola, mundo'
            }
          },
          {
            title: 'Reconocer algunos tipos básicos',
            previousTitle: 'Nodos Primitivos',
            type: LessonType.DEMO,
            xpReward: 50,
            content: {
              theory: 'Los valores de JavaScript tienen tipos. Una cadena representa texto, un número representa una cantidad y un booleano representa `true` o `false`. `typeof` permite consultar algunos de esos tipos.',
              instructions: 'Ejecuta el código y compara el tipo de `nombre` con el de `edad`. El último valor ya es un booleano.',
              initialCode: 'const nombre = "Ada";\nconst edad = 30;\nconst estaAprendiendo = true;\nconsole.log(typeof nombre, typeof edad, estaAprendiendo);',
              expectedOutput: 'string number true'
            }
          },
          {
            title: 'Calcular con variables',
            previousTitle: 'Reasignación de Memoria',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 100,
            content: {
              theory: 'Puedes usar variables dentro de operaciones. `const` sirve cuando no vas a reasignar ese nombre; `let` permite asignarle otro valor más adelante.',
              instructions: 'Hay 2 sesiones por día durante 5 días. Completa el cálculo y guarda el resultado en `total` para que la consola muestre 10.',
              initialCode: 'const sesionesPorDia = 2;\nconst dias = 5;\nlet total = 0; // TODO: multiplica sesionesPorDia por dias\nconsole.log(total);',
              expectedOutput: '10'
            }
          },
          {
            title: 'Insertar valores en un texto',
            previousTitle: 'Interpolación de Cadenas',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Una plantilla literal usa comillas invertidas y permite insertar expresiones con `${...}`. Esto ayuda a combinar texto y valores sin concatenar muchas cadenas.',
              instructions: 'Completa `saludo` con una plantilla literal para que muestre `Hola, Ada`. Usa el valor de `nombre` dentro del mensaje.',
              initialCode: 'const nombre = "Ada";\nconst saludo = ""; // TODO: crea una plantilla literal\nconsole.log(saludo);',
              expectedOutput: 'Hola, Ada'
            }
          },
          {
            title: 'Comparar valores',
            previousTitle: 'El Fallo de la Variable',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 200,
            content: {
              theory: 'Los operadores de comparación producen un booleano. Por ejemplo, `edad >= 18` es `true` si la edad es 18 o más y `false` en caso contrario.',
              instructions: 'Completa la comparación para que `esMayor` indique si `edad` es al menos 18. El resultado esperado es `true`.',
              initialCode: 'const edad = 20;\nconst esMayor = false; // TODO: compara edad con 18\nconsole.log(esMayor);',
              expectedOutput: 'true'
            }
          },
          {
            title: 'Reconocer los tipos primitivos',
            previousTitle: 'Cortafuegos de la Matriz Principal',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 200,
            content: {
              theory: 'JavaScript tiene siete tipos primitivos, entre ellos `string`, `number`, `boolean` y `undefined`. Los objetos son un tipo de referencia, no un tipo primitivo.',
              instructions: 'Usa `typeof` para comprobar el tipo de `perfil` y muestra el resultado esperado: `object`.',
              initialCode: 'const perfil = { nombre: "Ada" };\n// Usa typeof para mostrar el tipo de perfil\n',
              expectedOutput: 'object'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'control-flow',
          title: 'Condiciones y bucles',
          description: 'Elige qué código ejecutar y repite instrucciones con condicionales, `switch` y bucles.',
          orderIndex: 2,
        },
        lessons: [
          {
            previousTitle: 'Rutas de Ramificación',
            title: 'Tomar decisiones con if',
            type: LessonType.INTRO,
            xpReward: 50,
            content: {
              theory: '`if` ejecuta un bloque cuando una condición es verdadera. Una comparación con `===` comprueba el valor y también su tipo.',
              instructions: 'Completa el `if` para mostrar `Código válido` cuando `codigo` sea exactamente el número 42.',
              initialCode: 'const codigo = 42;\n// Comprueba codigo con === y muestra el mensaje\n',
              expectedOutput: 'Código válido'
            }
          },
          {
            previousTitle: 'El Cuadro de Distribución',
            title: 'Elegir entre opciones con switch',
            type: LessonType.DEMO,
            xpReward: 50,
            content: {
              theory: '`switch` compara una expresión con varios casos. `break` evita que la ejecución continúe en los casos siguientes; `default` cubre los valores restantes.',
              instructions: 'Ejecuta el ejemplo y observa qué caso corresponde al valor `"B"`.',
              initialCode: 'const opcion = "B";\nswitch (opcion) {\n  case "A": console.log("Opción A"); break;\n  case "B": console.log("Opción B"); break;\n  default: console.log("Otra opción");\n}',
              expectedOutput: 'Opción B'
            }
          },
          {
            previousTitle: 'Ciclos de Bucle',
            title: 'Repetir instrucciones con for',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 100,
            content: {
              theory: 'Un bucle `for` reúne inicialización, condición y actualización. Se usa cuando el recorrido depende de un contador o una secuencia de valores.',
              instructions: 'Escribe un `for` que recorra del 1 al 3 y muestre `Paso 1`, `Paso 2` y `Paso 3`.',
              initialCode: '// Recorre del 1 al 3 e imprime "Paso " seguido del número\n',
              expectedOutput: 'Paso 1\nPaso 2\nPaso 3'
            }
          },
          {
            previousTitle: 'Evitar el Bucle Infinito',
            title: 'Repetir mientras una condición sea verdadera',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: '`while` repite su bloque mientras la condición sea verdadera. Actualiza la variable de control dentro del bloque para que la condición llegue a ser falsa.',
              instructions: 'Usa `while` para mostrar los valores de `contador` desde 3 hasta 1 y disminúyelo en cada iteración.',
              initialCode: 'let contador = 3;\n// Repite mientras contador sea mayor que cero\n',
              expectedOutput: '3\n2\n1'
            }
          },
          {
            previousTitle: 'Omisión de Seguridad',
            title: 'Combinar condiciones y paridad',
            type: LessonType.EXERCISE_FREE,
            xpReward: 200,
            content: {
              theory: 'El operador resto `%` permite saber si un número es par: el resto de dividirlo por 2 es cero. Combina la comprobación con `if/else` dentro de un bucle.',
              instructions: 'Recorre los números del 1 al 5. Muestra `par` para los divisibles por 2 y `impar` para los demás.',
              initialCode: '// Recorre del 1 al 5 y clasifica cada número\n',
              expectedOutput: 'impar\npar\nimpar\npar\nimpar'
            }
          },
          {
            previousTitle: 'Cuestionario de Puerta Lógica',
            title: 'Salir de un bucle con break',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 200,
            content: {
              theory: '`break` termina inmediatamente el bucle más cercano. `continue`, en cambio, omite el resto de la iteración y sigue con la siguiente.',
              instructions: 'Agrega `break` para detener el recorrido cuando `numero` llegue a 3. La salida debe mostrar solo 1 y 2.',
              initialCode: 'for (let numero = 1; numero <= 5; numero++) {\n  // Detén el bucle cuando numero sea 3\n  console.log(numero);\n}\n',
              expectedOutput: '1\n2'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'functions',
          title: 'Funciones y alcance',
          description: 'Define funciones, recibe parámetros, devuelve resultados y comprende cómo funciona el alcance léxico.',
          orderIndex: 3,
        },
        lessons: [
          {
            previousTitle: 'Subrutinas',
            title: 'Definir y llamar una función',
            type: LessonType.INTRO,
            xpReward: 50,
            content: {
              theory: 'Una función se define una vez y se ejecuta cuando se la llama. Puede devolver un valor con `return` para que el resto del programa lo use.',
              instructions: 'Define `obtenerSaludo` para devolver `Hola`. Llama a la función y muestra el valor devuelto.',
              initialCode: '// Define obtenerSaludo y devuelve "Hola"\n\n// Llama a la función e imprime el resultado\n',
              expectedOutput: 'Hola'
            }
          },
          {
            previousTitle: 'Sintaxis de Flecha',
            title: 'Escribir una función flecha',
            type: LessonType.DEMO,
            xpReward: 50,
            content: {
              theory: 'Una función flecha usa `=>`. Si su cuerpo es una expresión sin llaves, devuelve ese resultado de forma implícita.',
              instructions: 'Ejecuta la función flecha `sumar` con los valores 4 y 5.',
              initialCode: 'const sumar = (a, b) => a + b;\nconsole.log(sumar(4, 5));',
              expectedOutput: '9'
            }
          },
          {
            previousTitle: 'Infiltración de Ámbito',
            title: 'Leer una variable del ámbito externo',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 100,
            content: {
              theory: 'El alcance léxico permite que una función lea variables definidas en el ámbito donde se creó, incluidas las del ámbito exterior.',
              instructions: 'Completa `obtenerIdioma` para devolver la constante `idioma`. Llama a la función y muestra el resultado.',
              initialCode: 'const idioma = "español";\n// Define obtenerIdioma para devolver idioma\n\n// Llama e imprime el resultado\n',
              expectedOutput: 'español'
            }
          },
          {
            previousTitle: 'Parámetros por Defecto',
            title: 'Asignar un valor por defecto a un parámetro',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Un parámetro puede tener un valor predeterminado. JavaScript lo usa cuando la llamada no proporciona un argumento o proporciona `undefined`.',
              instructions: 'Define `saludar(nombre = "equipo")` para mostrar el saludo y llámala sin argumentos.',
              initialCode: '// Define saludar con el valor predeterminado "equipo"\n\n// Llama a saludar sin argumentos\n',
              expectedOutput: 'Hola, equipo'
            }
          },
          {
            previousTitle: 'Cifrado de Protocolo',
            title: 'Resolver un problema con recursión',
            type: LessonType.EXERCISE_FREE,
            xpReward: 200,
            content: {
              theory: 'Una función recursiva se llama a sí misma. Debe tener un caso base que detenga las llamadas y un paso que acerque el problema a ese caso.',
              instructions: 'Implementa `cuentaAtras(n)` con un caso base y muestra los números desde 3 hasta 1.',
              initialCode: '// Define cuentaAtras(n) con caso base y llamada recursiva\n\n// Llama a cuentaAtras(3)\n',
              expectedOutput: '3\n2\n1'
            }
          },
          {
            previousTitle: 'Anulación de Subrutina',
            title: 'Devolver un valor desde una función flecha',
            type: LessonType.EXERCISE_FREE,
            xpReward: 200,
            content: {
              theory: 'Cuando una función flecha usa llaves, necesita `return` para devolver un valor. Sin llaves puede usar retorno implícito.',
              instructions: 'Corrige `sumar` para que devuelva la suma de sus parámetros y muestra el resultado.',
              initialCode: 'const sumar = (a, b) => { return a + b; };',
              expectedOutput: '30',
              hiddenValidation: {
                sampleHarness: '\nconsole.log(sumar(10, 20));',
                hiddenHarness: '\nif (sumar(0, 0) !== 0 || sumar(-4, 9) !== 5 || sumar(100, 250) !== 350) throw new Error("hidden check failed");\nconsole.log("OK");',
                hiddenExpectedOutput: 'OK'
              }
            }
          }
        ]
      },
      {
        concept: {
          slug: 'arrays',
          title: 'Arreglos y colecciones',
          description: 'Recorre, transforma, filtra y resume colecciones con métodos de arreglos.',
          orderIndex: 4,
        },
        lessons: [
          {
            previousTitle: 'Bloques de Memoria',
            title: 'Crear y consultar un arreglo',
            type: LessonType.INTRO,
            xpReward: 50,
            content: {
              theory: 'Un arreglo guarda valores en orden. Sus índices empiezan en cero, así que el segundo elemento está en la posición `1`.',
              instructions: 'Crea `frutas` con manzana, pera y uva, y muestra el segundo elemento.',
              initialCode: '// Crea el arreglo frutas\n\n// Muestra el segundo elemento\n',
              expectedOutput: 'pera'
            }
          },
          {
            previousTitle: 'Iteración de Arreglos',
            title: 'Recorrer un arreglo con forEach',
            type: LessonType.DEMO,
            xpReward: 50,
            content: {
              theory: '`.forEach()` ejecuta una función para cada elemento de un arreglo. El parámetro de esa función recibe el elemento actual.',
              instructions: 'Ejecuta el ejemplo y observa cómo `fruta` toma cada valor del arreglo.',
              initialCode: 'const frutas = ["manzana", "pera", "uva"];\nfrutas.forEach(fruta => console.log(fruta));',
              expectedOutput: 'manzana\npera\nuva'
            }
          },
          {
            previousTitle: 'Mapear la Red',
            title: 'Transformar elementos con map',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 100,
            content: {
              theory: '`.map()` produce un arreglo nuevo con el resultado de aplicar una transformación a cada elemento del original.',
              instructions: 'Duplica cada número de `valores` con `.map()` y muestra el arreglo resultante separado por espacios.',
              initialCode: 'const valores = [1, 2, 3];\n// Transforma cada valor y guarda el resultado\nconst duplicados = [];\nconsole.log(duplicados.join(" "));',
              expectedOutput: '2 4 6'
            }
          },
          {
            previousTitle: 'Filtrar el Ruido',
            title: 'Seleccionar elementos con filter',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: '`.filter()` crea un arreglo con los elementos que cumplen una condición. No modifica el arreglo original.',
              instructions: 'Selecciona con `.filter()` las tareas completadas (`hecha: true`) y muestra sus nombres separados por espacios.',
              initialCode: 'const tareas = [\n  { nombre: "leer", hecha: true },\n  { nombre: "practicar", hecha: false },\n  { nombre: "repasar", hecha: true }\n];\n// Filtra las tareas hechas, extrae sus nombres y muestra el resultado\n',
              expectedOutput: 'leer repasar'
            }
          },
          {
            previousTitle: 'Reducir la Carga Útil',
            title: 'Acumular valores con reduce',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: '`.reduce()` recorre un arreglo y actualiza un acumulador hasta producir un solo resultado. Un valor inicial hace explícito el estado del acumulador.',
              instructions: 'Suma los precios del arreglo usando `.reduce()` y muestra el total.',
              initialCode: 'const precios = [10, 20, 30, 40];\n// Suma los precios con reduce y muestra el total\n',
              expectedOutput: '100'
            }
          },
          {
            previousTitle: 'Anomalía de Ordenamiento de Arreglos',
            title: 'Ordenar números con sort',
            type: LessonType.EXERCISE_FREE,
            xpReward: 200,
            content: {
              theory: '`.sort()` modifica el arreglo. Para números, proporciona una comparación como `(a, b) => a - b` para obtener un orden numérico ascendente.',
              instructions: 'Ordena `numeros` de menor a mayor con `.sort()` y muestra los valores separados por espacios.',
              initialCode: 'const numeros = [100, 2, 45, 9];\n// Ordena numéricamente y muestra los valores\n',
              expectedOutput: '2 9 45 100'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'objects',
          title: 'Objetos y propiedades',
          description: 'Agrupa datos y comportamientos relacionados con objetos, métodos, desestructuración y propagación.',
          orderIndex: 5,
        },
        lessons: [
          {
            previousTitle: 'Estructuras de Datos',
            title: 'Crear un objeto con propiedades',
            type: LessonType.INTRO,
            xpReward: 50,
            content: {
              theory: 'Un objeto agrupa propiedades bajo nombres. Se puede leer cada valor con la notación de punto, como `persona.nombre`.',
              instructions: 'Crea `persona` con las propiedades `nombre` (Ada) y `ciudad` (Londres), y muestra su nombre.',
              initialCode: '// Crea el objeto persona y muestra su nombre\n',
              expectedOutput: 'Ada'
            }
          },
          {
            previousTitle: 'Invocaciones de Métodos',
            title: 'Definir métodos que usan this',
            type: LessonType.DEMO,
            xpReward: 50,
            content: {
              theory: 'Un método es una función guardada como propiedad de un objeto. Dentro de un método llamado desde el objeto, `this` permite acceder a sus otras propiedades.',
              instructions: 'Ejecuta `presentar()` y observa cómo usa `this.nombre` para formar el mensaje.',
              initialCode: 'const persona = {\n  nombre: "Ada",\n  presentar() { console.log(`Hola, soy ${this.nombre}`); }\n};\npersona.presentar();',
              expectedOutput: 'Hola, soy Ada'
            }
          },
          {
            previousTitle: 'Acceso por Desestructuración',
            title: 'Extraer propiedades con desestructuración',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 100,
            content: {
              theory: 'La desestructuración permite asignar propiedades de un objeto a variables con el mismo nombre en una sola declaración.',
              instructions: 'Extrae `nombre` y `rol` de `usuario` con desestructuración y muéstralos separados por un espacio.',
              initialCode: 'const usuario = { nombre: "Ada", rol: "estudiante", activo: true };\n// Extrae nombre y rol\n// Muestra ambos valores\n',
              expectedOutput: 'Ada estudiante'
            }
          },
          {
            previousTitle: 'Operador de Propagación',
            title: 'Combinar objetos con spread',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'En un objeto, `...otroObjeto` copia sus propiedades. Si dos objetos tienen la misma clave, prevalece el valor que aparece al final.',
              instructions: 'Combina las preferencias predeterminadas con las del usuario. Muestra el tema final, que debe ser `oscuro`.',
              initialCode: 'const predeterminadas = { tema: "claro", idioma: "es" };\nconst usuario = { tema: "oscuro" };\n// Combina ambos objetos en preferencias\n\n// Muestra preferencias.tema\n',
              expectedOutput: 'dark'
            }
          },
          {
            previousTitle: 'Cuestionario de Mutación de Objetos',
            title: 'Actualizar una propiedad de un objeto',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 200,
            content: {
              theory: '`const` impide reasignar la variable, pero no vuelve inmutables las propiedades del objeto al que apunta.',
              instructions: 'Cambia el estado de `tarea` a `completa` y muestra la propiedad actualizada.',
              initialCode: 'const tarea = { estado: "pendiente" };\n// Actualiza estado y muestra su valor\n',
              expectedOutput: 'completa'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'advanced',
          title: 'Alcance, this y prototipos',
          description: 'Comprende contextos de ejecución, clausuras, declaraciones de función y la cadena de prototipos.',
          orderIndex: 6,
        },
        lessons: [
          {
            previousTitle: 'Contexto de Ejecución',
            title: 'Seguir el orden de ejecución',
            type: LessonType.INTRO,
            xpReward: 50,
            content: {
              theory: 'JavaScript ejecuta instrucciones en orden. Al llamar una función, ejecuta su cuerpo antes de continuar con la instrucción que sigue a la llamada.',
              instructions: 'Completa el ejemplo para mostrar inicio, ejecutar `mostrarPaso()` y después mostrar fin.',
              initialCode: '// Muestra "Inicio"\nfunction mostrarPaso() {\n  // Muestra "Dentro de la función"\n}\n// Llama a mostrarPaso\n// Muestra "Fin"\n',
              expectedOutput: 'Inicio\nDentro de la función\nFin'
            }
          },
          {
            previousTitle: 'Clausuras (Closures)',
            title: 'Conservar estado con una clausura',
            type: LessonType.DEMO,
            xpReward: 50,
            content: {
              theory: 'Una clausura se forma cuando una función conserva acceso a las variables del ámbito en el que fue creada, incluso después de que termine la función exterior.',
              instructions: 'Ejecuta el contador dos veces y observa cómo la función interna conserva el valor de `cuenta`.',
              initialCode: 'function createCounter() {\n let count = 0;\n return () => { count++; console.log(count); };\n}\nconst counter = createCounter();\ncounter();\ncounter();',
              expectedOutput: '1\n2'
            }
          },
          {
            previousTitle: 'Mecánicas de Hoisting',
            title: 'Llamar una declaración de función antes',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 100,
            content: {
              theory: 'Las declaraciones de función pueden llamarse antes de su posición en el archivo porque JavaScript las registra antes de ejecutar el código del ámbito.',
              instructions: 'Llama a `mostrarMensaje()` antes de su definición y haz que muestre `Función disponible`.',
              initialCode: '// Llama a mostrarMensaje aquí\n\nfunction mostrarMensaje() {\n  // Muestra "Función disponible"\n}\n',
              expectedOutput: 'Función disponible'
            }
          },
          {
            previousTitle: 'La Palabra Clave \'this\'',
            title: 'Vincular el valor de this',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'En una función de objeto, el valor de `this` depende de cómo se invoca. `.bind(objeto)` crea una función que conserva el objeto como `this`.',
              instructions: 'Vincula `obtenerNombre` con `persona` usando `.bind()` y muestra el nombre devuelto.',
              initialCode: 'const persona = {\n  nombre: "Ada",\n  obtenerNombre() { return this.nombre; }\n};\nconst obtenerNombre = persona.obtenerNombre;\n// Vincula obtenerNombre con persona\nconsole.log(obtenerNombre());',
              expectedOutput: 'Ada'
            }
          },
          {
            previousTitle: 'Prototipos',
            title: 'Consultar propiedades en la cadena de prototipos',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: 'Cuando un objeto no tiene una propiedad, JavaScript la busca en su prototipo y continúa por la cadena. Así funcionan métodos compartidos como `toUpperCase()` en cadenas.',
              instructions: 'Ejecuta el ejemplo y observa cómo una cadena usa el método heredado `toUpperCase()`.',
              initialCode: 'const palabra = "javascript";\nconsole.log(palabra.toUpperCase());',
              expectedOutput: 'JAVASCRIPT'
            }
          },
          {
            previousTitle: 'Trampa del Closure',
            title: 'Usar alcance de bloque en un bucle',
            type: LessonType.EXERCISE_FREE,
            xpReward: 200,
            content: {
              theory: '`let` crea una variable limitada al bloque del bucle. Cada iteración puede conservar su propio valor cuando se usa dentro de una función.',
              instructions: 'Cambia el contador a `let` y registra cada valor dentro del bucle.',
              initialCode: 'for (var i = 0; i < 3; i++) {\n  console.log(i);\n}',
              expectedOutput: '0\n1\n2'
            }
          }
        ]
      },
      {
        concept: {
          slug: 'async',
          title: 'JavaScript asíncrono',
          description: 'Usa el event loop, promesas y `async/await` para coordinar tareas que terminan más tarde.',
          orderIndex: 7,
        },
        lessons: [
          {
            previousTitle: 'El Bucle de Eventos (Event Loop)',
            title: 'Observar el orden del event loop',
            type: LessonType.INTRO,
            xpReward: 50,
            content: {
              theory: 'Las tareas síncronas se ejecutan antes que los callbacks de `setTimeout`, incluso cuando el retraso es cero. El event loop coordina cuándo se procesa cada callback.',
              instructions: 'Completa el ejemplo para programar `C` con `setTimeout` entre las impresiones de `A` y `B`.',
              initialCode: '// Muestra "A"\n// Programa una impresión de "C" con setTimeout(..., 0)\n// Muestra "B"\n',
              expectedOutput: 'A\nB\nC'
            }
          },
          {
            previousTitle: 'Cadenas de Promesas',
            title: 'Encadenar transformaciones con then',
            type: LessonType.DEMO,
            xpReward: 50,
            content: {
              theory: 'Una promesa representa un resultado que estará disponible más adelante. `.then()` recibe el valor resuelto y puede devolver otro valor para el siguiente paso.',
              instructions: 'Ejecuta la cadena y sigue cómo el valor inicial 10 se transforma en 20 y luego en el mensaje final.',
              initialCode: 'Promise.resolve(10)\n  .then(valor => valor * 2)\n  .then(valor => console.log(valor));',
              expectedOutput: '20'
            }
          },
          {
            previousTitle: 'Sintaxis Async/Await',
            title: 'Esperar una promesa con async y await',
            type: LessonType.EXERCISE_GUIDED,
            xpReward: 100,
            content: {
              theory: '`async` permite usar `await` dentro de una función. `await` pausa esa función hasta que la promesa se resuelve y entrega su resultado.',
              instructions: 'Completa `obtenerDato` para esperar la promesa y mostrar el texto resuelto.',
              initialCode: '// Define obtenerDato como función async\n// Espera Promise.resolve("Dato listo") y muestra el resultado\n// Llama a obtenerDato()\n',
              expectedOutput: 'Dato listo'
            }
          },
          {
            previousTitle: 'Manejo de Errores',
            title: 'Capturar errores con try y catch',
            type: LessonType.EXERCISE_FREE,
            xpReward: 100,
            content: {
              theory: '`try...catch` permite ejecutar código que puede fallar y responder al error. El objeto capturado expone su mensaje mediante `.message`.',
              instructions: 'Lanza un error con el mensaje `No se pudo cargar` y captura el error para mostrar su mensaje.',
              initialCode: 'try {\n  // Lanza un error\n} catch (error) {\n  // Muestra el mensaje del error\n}',
              expectedOutput: 'No se pudo cargar'
            }
          },
          {
            previousTitle: 'La Brecha Asíncrona',
            title: 'Esperar varias promesas con Promise.all',
            type: LessonType.EXERCISE_FREE,
            xpReward: 200,
            content: {
              theory: '`Promise.all()` recibe varias promesas y devuelve una promesa que se resuelve cuando todas terminan. El resultado conserva el orden de entrada.',
              instructions: 'Espera `primera` y `segunda` con `Promise.all()` y muestra los valores unidos por un espacio.',
              initialCode: 'const primera = Promise.resolve("Hola");\nconst segunda = Promise.resolve("mundo");\n// Espera ambas promesas y muestra los resultados unidos\n',
              expectedOutput: 'Hola mundo'
            }
          }
        ]
      }
    ]
  };
  return completeJavascriptCourse(seed);
};

function completeJavascriptCourse(seed: LanguageSeed) {
  seed.sections.forEach((section, unitIndex) => {
    section.lessons.forEach((lesson, lessonIndex) => {
      const c = lesson.content;
      c.context = c.context ?? `En ${section.concept.title.toLowerCase()}, ${lesson.title.toLowerCase()} ayuda a construir programas que se pueden leer y mantener. Practica primero el caso concreto y luego generaliza el patrón.`;
      c.comparison = c.comparison ?? 'Compara el valor esperado con el tipo y el flujo que producen tus expresiones. Evita depender de conversiones implícitas; valida los datos en el punto donde entran.';
      c.theory = (c.theory ?? '') + ' Contexto: identifica qué dato entra, qué transformación ocurre y qué resultado observable confirma el comportamiento. Error frecuente: resolver solo el ejemplo visible sin considerar valores límite o tipos inesperados.';
      c.examples = javascriptExamples(unitIndex, lessonIndex);
      c.exercises = javascriptPractice(unitIndex, lessonIndex, c.examples);
    });
    section.exam = section.exam ?? javascriptExam(unitIndex);
  });
  return seed;
}

function javascriptExamples(unit: number, lesson: number): LessonExample[] {
  const examples = [
    [
      ['Mostrar una salida', 'Una llamada a console.log deja visible el texto que produce el programa.', 'console.log("Hola, mundo");', 'Hola, mundo'],
      ['Consultar un tipo', 'typeof permite verificar qué tipo primitivo representa un valor.', 'const edad = 30;\nconsole.log(typeof edad);', 'number'],
      ['Calcular un total', 'Las expresiones numéricas pueden combinarse antes de mostrar el resultado.', 'const sesiones = 2;\nconst dias = 5;\nconsole.log(sesiones * dias);', '10'],
      ['Interpolar valores', 'Una plantilla literal inserta expresiones en una cadena sin concatenaciones manuales.', 'const nombre = "Ada";\nconsole.log(`Hola, ${nombre}`);', 'Hola, Ada'],
    ],
    [
      ['Elegir una rama', 'if ejecuta solo la rama cuya condición corresponde al valor actual.', 'const edad = 20;\nif (edad >= 18) console.log("adulto"); else console.log("menor");', 'adulto'],
      ['Seleccionar un caso', 'switch compara el valor con cada etiqueta y break evita continuar en el caso siguiente.', 'const codigo = "B";\nswitch (codigo) { case "A": console.log("A"); break; case "B": console.log("B"); break; default: console.log("otro"); }', 'B'],
      ['Contar con for', 'El contador avanza una vez por iteración y el límite evita una vuelta adicional.', 'for (let paso = 1; paso <= 3; paso++) console.log(paso);', '1\n2\n3'],
      ['Repetir con while', 'La variable de control cambia dentro del bucle hasta dejar de cumplir la condición.', 'let restante = 2;\nwhile (restante > 0) { console.log(restante); restante--; }', '2\n1'],
    ],
    [
      ['Devolver un cálculo', 'return entrega el resultado a la llamada, que puede decidir cómo mostrarlo.', 'function doble(n) { return n * 2; }\nconsole.log(doble(6));', '12'],
      ['Usar una flecha', 'Una función flecha de expresión devuelve automáticamente el valor de su expresión.', 'const sumar = (a, b) => a + b;\nconsole.log(sumar(4, 5));', '9'],
      ['Conservar estado', 'La función interna mantiene acceso al contador del ámbito donde fue creada.', 'function crear() { let n = 0; return () => ++n; }\nconst siguiente = crear();\nconsole.log(siguiente(), siguiente());', '1 2'],
      ['Aplicar un valor por defecto', 'El parámetro predeterminado se usa cuando no se entrega un argumento.', 'function saludar(nombre = "equipo") { return `Hola, ${nombre}`; }\nconsole.log(saludar());', 'Hola, equipo'],
    ],
    [
      ['Leer por índice', 'Los arreglos comienzan en cero, por lo que el segundo valor ocupa el índice uno.', 'const frutas = ["manzana", "pera", "uva"];\nconsole.log(frutas[1]);', 'pera'],
      ['Transformar con map', 'map produce un arreglo nuevo con la transformación aplicada a cada elemento.', 'const valores = [2, 3, 4];\nconsole.log(valores.map(n => n * 2).join(" "));', '4 6 8'],
      ['Seleccionar con filter', 'filter conserva los elementos cuyo predicado devuelve un valor verdadero.', 'const valores = [1, 2, 3, 4];\nconsole.log(valores.filter(n => n % 2 === 0).join(" "));', '2 4'],
      ['Acumular con reduce', 'reduce actualiza un acumulador hasta devolver un único resultado.', 'const minutos = [15, 20, 25];\nconsole.log(minutos.reduce((total, n) => total + n, 0));', '60'],
    ],
    [
      ['Leer una propiedad', 'La notación de punto obtiene una propiedad nombrada del objeto.', 'const usuario = { nombre: "Ada", ciudad: "Lima" };\nconsole.log(usuario.ciudad);', 'Lima'],
      ['Desestructurar propiedades', 'La desestructuración crea variables locales a partir de claves del objeto.', 'const punto = { x: 4, y: 7 };\nconst { x, y } = punto;\nconsole.log(x + y);', '11'],
      ['Combinar preferencias', 'Las propiedades propagadas después sobrescriben claves duplicadas.', 'const base = { tema: "claro", idioma: "es" };\nconst final = { ...base, tema: "oscuro" };\nconsole.log(final.tema, final.idioma);', 'oscuro es'],
      ['Llamar un método', 'Al llamar un método a través del objeto, this permite leer el estado de ese receptor.', 'const perfil = { nombre: "Ada", presentar() { return `Soy ${this.nombre}`; } };\nconsole.log(perfil.presentar());', 'Soy Ada'],
    ],
    [
      ['Retener una clausura', 'La función devuelta sigue accediendo a la variable local después de terminar la función exterior.', 'function crear() { let cuenta = 0; return () => ++cuenta; }\nconst siguiente = crear();\nconsole.log(siguiente(), siguiente());', '1 2'],
      ['Invocar una declaración', 'Las declaraciones de función están disponibles en su ámbito antes de su línea.', 'mostrar();\nfunction mostrar() { console.log("listo"); }', 'listo'],
      ['Fijar this con bind', 'bind crea una función que conserva el objeto indicado como this.', 'const usuario = { nombre: "Lin", leer() { return this.nombre; } };\nconst leer = usuario.leer.bind(usuario);\nconsole.log(leer());', 'Lin'],
      ['Usar un método heredado', 'Los arreglos reciben métodos desde su prototipo, como includes.', 'const permisos = ["leer", "editar"];\nconsole.log(permisos.includes("editar"));', 'true'],
    ],
    [
      ['Encadenar promesas', 'then transforma el valor resuelto y pasa el resultado al siguiente paso.', 'Promise.resolve(10).then(n => n * 2).then(console.log);', '20'],
      ['Esperar un valor', 'await pausa la función async hasta que la promesa se resuelve.', 'async function leer() { const dato = await Promise.resolve("listo"); console.log(dato); }\nleer();', 'listo'],
      ['Esperar varias promesas', 'Promise.all resuelve con un arreglo en el orden de entrada.', 'Promise.all([Promise.resolve("uno"), Promise.resolve("dos")]).then(valores => console.log(valores.join(" ")));', 'uno dos'],
      ['Capturar un rechazo', 'Una excepción producida al esperar una promesa se puede manejar con try y catch.', 'async function leer() { try { await Promise.reject(new Error("sin red")); } catch (error) { console.log(error.message); } }\nleer();', 'sin red'],
    ],
  ];
  const start = lesson % 4;
  return [0, 1].map((offset) => {
    const item = examples[unit][(start + offset) % examples[unit].length];
    return { id: `js-u${unit + 1}-l${lesson + 1}-example-${offset + 1}`, title: item[0], explanation: item[1], code: item[2], expectedOutput: item[3] };
  });
}

function javascriptExam(unit: number): UnitExamSeed {
  const topics: [string, string, [string, string, string], string][][] = [
    [
      ['¿Qué devuelve `typeof "Ada"`?', 'string', ['number', 'object', 'boolean'], 'Una cadena literal tiene tipo string.'],
      ['¿Qué declara un nombre que no se reasignará?', 'const', ['let', 'var', 'return'], 'const declara un enlace que no puede reasignarse.'],
      ['¿Cómo se inserta una expresión en una plantilla literal?', 'Con `${expresion}` entre comillas invertidas', ['Con `+{expresion}` entre comillas simples', 'Con `#{expresion}` entre comillas dobles', 'Sin delimitadores'], 'Las llaves con signo de dólar evalúan la expresión.'],
      ['¿Qué produce `7 % 2`?', '1', ['3', '3.5', '0'], 'El operador resto devuelve el sobrante de la división.'],
      ['¿Qué compara `===`?', 'Valor y tipo sin conversión implícita', ['Solo el tipo', 'Asigna el valor derecho', 'Compara nombres de variables'], 'La igualdad estricta evita coerción de tipos.'],
    ],
    [
      ['¿Cuándo se ejecuta `else`?', 'Cuando la condición de `if` es falsa', ['Antes de evaluar if', 'En cada vuelta', 'Solo si hay un error'], 'else cubre el caso en que la condición no se cumple.'],
      ['¿Para qué sirve `break` en un case?', 'Evita caer en los casos siguientes', ['Reinicia el switch', 'Declara una variable', 'Convierte el caso en función'], 'Sin break, la ejecución puede continuar en los casos posteriores.'],
      ['¿Cuándo se ejecuta la actualización de un `for`?', 'Después del cuerpo de cada iteración', ['Antes de inicializar el contador', 'Solo cuando la condición es falsa', 'Antes del cuerpo'], 'La tercera expresión del for se ejecuta al final de cada vuelta.'],
      ['¿Qué necesita cambiar un `while` para terminar normalmente?', 'El estado que hace falsa su condición', ['El nombre de la variable', 'La salida de consola', 'El tipo del bloque'], 'Si la condición nunca cambia, el bucle puede no terminar.'],
      ['¿Cómo se comprueba si `n` es par?', '`n % 2 === 0`', ['`n / 2 === 0`', '`n % 2 === 1`', '`n === 2`'], 'Los pares dejan resto cero al dividirse por dos.'],
    ],
    [
      ['¿Qué hace `return`?', 'Entrega un valor a quien llamó la función', ['Imprime siempre el valor', 'Repite el cuerpo', 'Declara un parámetro'], 'return devuelve el resultado y termina la llamada actual.'],
      ['¿Cuál es una función flecha válida?', '`(a, b) => a + b`', ['`(a, b) -> a + b`', '`function => a + b`', '`a + b ->`'], 'La flecha separa parámetros y cuerpo.'],
      ['¿Qué permite el alcance léxico?', 'Leer nombres de los ámbitos donde se definió la función', ['Hacer global cada variable', 'Leer solo parámetros', 'Elegir el ámbito según quién llama'], 'El lugar de definición determina los ámbitos externos accesibles.'],
      ['¿Cuándo se usa el valor por defecto de un parámetro?', 'Si se omite el argumento o vale undefined', ['Si el argumento vale cero', 'Si el argumento es cadena vacía', 'En cada llamada'], 'El valor predeterminado cubre ausencia y undefined.'],
      ['¿Qué necesita una función recursiva para detenerse?', 'Un caso base', ['Un bucle for', 'Un parámetro por defecto', 'Una promesa'], 'El caso base termina las llamadas recursivas.'],
    ],
    [
      ['¿Cuál es el índice del primer elemento de un arreglo?', '0', ['1', '-1', 'Depende del elemento'], 'Los índices de arreglos comienzan en cero.'],
      ['¿Qué produce `map`?', 'Un arreglo con una transformación por elemento', ['El primer elemento coincidente', 'Un acumulado único', 'Un arreglo ordenado'], 'map conserva una salida por cada elemento de entrada.'],
      ['¿Qué hace `filter`?', 'Conserva los elementos que pasan una prueba', ['Modifica cada elemento', 'Suma todos los valores', 'Invierte el arreglo'], 'filter selecciona elementos según un predicado.'],
      ['¿Qué representa el valor inicial de `reduce`?', 'El estado inicial del acumulador', ['El último índice', 'El criterio de orden', 'El primer elemento filtrado'], 'El acumulador inicial hace explícito el estado de partida.'],
      ['¿Cómo ordenar números de menor a mayor?', '`numeros.sort((a, b) => a - b)`', ['`numeros.sort()`', '`numeros.reverse()`', '`numeros.map(a => a - b)`'], 'El comparador evita el orden lexicográfico predeterminado.'],
    ],
    [
      ['¿Qué lee `persona.nombre`?', 'La propiedad nombre del objeto persona', ['La variable global nombre', 'El segundo elemento', 'Un método de String'], 'La notación de punto accede a una propiedad.'],
      ['En `obj.metodo()`, ¿a qué suele referir `this`?', 'Al objeto antes del punto', ['Al primer argumento', 'Al ámbito global siempre', 'A la función constructora'], 'Una llamada de método vincula this al receptor.'],
      ['¿Qué hace `const { ciudad } = punto`?', 'Extrae la propiedad ciudad a una variable local', ['Elimina ciudad del objeto', 'Renombra punto', 'Crea un arreglo'], 'La desestructuración extrae una propiedad con su nombre.'],
      ['¿Qué valor prevalece en `{ ...base, ...usuario }` si ambos tienen tema?', 'El valor de usuario', ['El valor de base', 'Ambos valores en un arreglo', 'Se produce un error'], 'Las propiedades posteriores sobrescriben las anteriores.'],
      ['¿const vuelve inmutables las propiedades de un objeto?', 'No; impide reasignar el enlace, no mutar el objeto', ['Sí, siempre lo congela', 'Solo permite cambiar números', 'Impide leer propiedades'], 'const fija el enlace, no congela el objeto referido.'],
    ],
    [
      ['¿Qué conserva una clausura?', 'Acceso a variables del ámbito donde se creó', ['La salida de consola', 'La última promesa', 'El texto fuente'], 'Una clausura retiene acceso a su entorno léxico.'],
      ['¿Qué permite una declaración de función por hoisting?', 'Invocarla antes en el mismo ámbito', ['Inicializar cualquier variable', 'Mover todo el código al final', 'Hacer global una flecha'], 'Las declaraciones de función se procesan antes de ejecutar el ámbito.'],
      ['¿Qué hace `bind(persona)`?', 'Devuelve una función con `this` fijado a persona', ['Llama a la función inmediatamente', 'Copia las propiedades', 'La convierte en promesa'], 'bind fija el receptor para llamadas posteriores.'],
      ['¿Dónde busca JavaScript una propiedad ausente?', 'En la cadena de prototipos', ['Solo en variables globales', 'En el último arreglo', 'En la función llamadora'], 'La búsqueda continúa por el prototipo del objeto.'],
      ['¿Qué diferencia clave tiene `let` frente a `var`?', 'let tiene alcance de bloque', ['var no puede reasignarse', 'let convierte a texto', 'var crea una clausura por vuelta'], 'let limita el nombre al bloque, incluido el bloque del bucle.'],
    ],
    [
      ['¿Qué orden se observa entre logs síncronos y un timeout cero?', 'Los logs síncronos ocurren antes del callback', ['El callback ocurre primero', 'Orden alfabético', 'Depende del texto'], 'El callback se procesa después del trabajo síncrono actual.'],
      ['¿Qué puede devolver un callback de `.then()`?', 'Un valor o una promesa para el siguiente paso', ['Solo undefined', 'Solo un arreglo', 'Siempre una excepción'], 'La cadena adopta el valor o la promesa devueltos.'],
      ['¿Dentro de qué función se puede usar `await`?', 'Una función marcada async', ['Cualquier callback', 'Solo un constructor', 'Solo then'], 'async habilita await dentro de esa función.'],
      ['¿Qué maneja el bloque catch?', 'Una excepción lanzada durante try', ['Toda salida de consola', 'Errores de sintaxis al cargar', 'El valor de finally'], 'catch recibe excepciones ocurridas durante try.'],
      ['¿Qué orden tienen los resultados de Promise.all?', 'El orden de entrada de las promesas', ['El orden de resolución', 'Orden alfabético', 'Un objeto por nombre'], 'El arreglo resuelto mantiene el orden de entrada.'],
    ],
  ];
  const title = ['Fundamentos de valores y expresiones', 'Decisiones y repetición', 'Funciones y alcance', 'Transformación de arreglos', 'Modelado con objetos', 'Alcance y prototipos', 'Promesas y asincronía'][unit];
  return {
    title: `Evaluación: ${title}`,
    description: `Comprueba los conceptos de ${title.toLowerCase()} con preguntas de aplicación y dos problemas ejecutables.`,
    theoryQuestions: topics[unit].map(([prompt, correct, wrong, explanation], index) =>
      question(`js-u${unit + 1}-q${index + 1}`, prompt, correct, wrong, explanation),
    ),
    practicalTasks: javascriptPractice(unit, 0, javascriptExamples(unit, 0)).slice(0, 2),
  };
}

function javascriptPractice(unit: number, lesson: number, examples: LessonExample[]) {
  const banks = [
    [['Format a profile', 'Build the label from the provided fields.', 'Use a template literal.', 'const name = "Ada";\nconst role = "dev";\nconsole.log(__ANSWER__);', '`${name}: ${role}`', 'Ada: dev'], ['Count characters', 'Show the length of the course name.', 'Read the string length property.', 'const course = "JavaScript";\nconsole.log(__ANSWER__);', 'course.length', '10'], ['Normalize a name', 'Show the name in uppercase.', 'Use the string method.', 'const name = "nora";\nconsole.log(__ANSWER__);', 'name.toUpperCase()', 'NORA'], ['Select a value safely', 'Show the fallback when the nickname is empty.', 'Use the logical OR operator.', 'const nickname = "";\nconsole.log(__ANSWER__);', 'nickname || "guest"', 'guest']],
    [['Classify a score', 'Print pass when score is at least 60.', 'Use an if/else expression.', 'const score = 72;\nconsole.log(__ANSWER__);', 'score >= 60 ? "pass" : "retry"', 'pass'], ['Sum a range', 'Add values from one through four.', 'Accumulate in a loop.', 'let total = 0;\nfor (let n = 1; n <= 4; n++) total += n;\nconsole.log(__ANSWER__);', 'total', '10'], ['Filter active users', 'Count active records.', 'Use filter and length.', 'const users = [{active:true},{active:false},{active:true}];\nconsole.log(__ANSWER__);', 'users.filter(user => user.active).length', '2'], ['Handle default', 'Use 5 when limit is nullish.', 'Use nullish coalescing.', 'const limit = null;\nconsole.log(__ANSWER__);', 'limit ?? 5', '5']],
    [['Transform an array', 'Double each value.', 'Use map.', 'const values = [2, 3];\nconsole.log(__ANSWER__);', 'values.map(n => n * 2).join(",")', '4,6'], ['Reduce a total', 'Sum the values.', 'Use reduce with an initial value.', 'const values = [3, 4, 5];\nconsole.log(__ANSWER__);', 'values.reduce((sum, n) => sum + n, 0)', '12'], ['Find a record', 'Find the item with id 2 and show its label.', 'Use find.', 'const items = [{id:1,label:"a"},{id:2,label:"b"}];\nconsole.log(__ANSWER__);', 'items.find(item => item.id === 2).label', 'b'], ['Destructure a field', 'Extract and show the city.', 'Use object destructuring.', 'const point = {city:"Lima",x:4};\nconst {city} = point;\nconsole.log(__ANSWER__);', 'city', 'Lima']],
    [['Model a class', 'Create a labeled task.', 'Use a constructor and instance method.', 'class Task { constructor(name) { this.name = name; } label() { return `task:${this.name}`; } }\nconsole.log(__ANSWER__);', 'new Task("build").label()', 'task:build'], ['Validate JSON', 'Parse the text and show its port.', 'Use JSON.parse.', `const raw = '{"port":8080}';\nconsole.log(__ANSWER__);`, 'JSON.parse(raw).port', '8080'], ['Catch a failure', 'Catch the thrown message.', 'Use try/catch.', 'let message = "";\ntry { throw new Error("offline"); } catch (error) { message = error.message; }\nconsole.log(__ANSWER__);', 'message', 'offline'], ['Wait for a value', 'Resolve and print the value.', 'Use async/await.', 'async function run() { const value = __ANSWER__; console.log(value); }\nrun();', 'await Promise.resolve("ready")', 'ready']],
    [['Choose a branch', 'Print the shipping label for the given subtotal.', 'Use if/else with the 50 threshold.', 'const subtotal = 64;\nlet envio;\nif (subtotal >= 50) envio = "gratis"; else envio = "pago";\nconsole.log(__ANSWER__);', 'envio', 'gratis'], ['Select a command', 'Translate the command code to its label.', 'Use a switch with a default branch.', 'const codigo = "R";\nlet etiqueta;\nswitch (codigo) { case "R": etiqueta = "reiniciar"; break; case "P": etiqueta = "pausar"; break; default: etiqueta = "desconocido"; }\nconsole.log(__ANSWER__);', 'etiqueta', 'reiniciar'], ['Count completed steps', 'Count values that meet the completion threshold.', 'Loop through the array and increment a counter.', 'const porcentajes = [100, 40, 80, 100];\nlet terminados = 0;\nfor (const porcentaje of porcentajes) if (porcentaje === 100) terminados++;\nconsole.log(__ANSWER__);', 'terminados', '2'], ['Check access conditions', 'Show whether the account can enter.', 'Both conditions must be true.', 'const activa = true;\nconst intentos = 2;\nconsole.log(__ANSWER__);', 'activa && intentos < 3', 'true']],
    [['Return a calculation', 'Compute the rectangle area through a reusable function.', 'Accept width and height, then return their product.', 'function area(ancho, alto) { return __ANSWER__; }\nconsole.log(area(4, 3));', 'ancho * alto', '12'], ['Use an arrow function', 'Convert minutes to seconds.', 'Return minutes multiplied by 60.', 'const aSegundos = minutos => __ANSWER__;\nconsole.log(aSegundos(2));', 'minutos * 60', '120'], ['Use a default parameter', 'Create a greeting when no name is supplied.', 'Give nombre a default value of "equipo".', 'function saludar(nombre = "equipo") { return __ANSWER__; }\nconsole.log(saludar());', '`Hola, ${nombre}`', 'Hola, equipo'], ['Preserve private state', 'Call the returned counter twice and show both values.', 'The inner function closes over cuenta.', 'function crearContador() { let cuenta = 0; return () => ++cuenta; }\nconst siguiente = crearContador();\nconsole.log(__ANSWER__);', '`${siguiente()} ${siguiente()}`', '1 2']],
    [['Read an indexed item', 'Show the first task in the queue.', 'Array indexes start at zero.', 'const cola = ["compilar", "probar", "publicar"];\nconsole.log(__ANSWER__);', 'cola[0]', 'compilar'], ['Transform with map', 'Convert each price to cents.', 'Map each dollar amount to amount times 100.', 'const precios = [2, 5, 8];\nconsole.log(__ANSWER__);', 'precios.map(precio => precio * 100).join(" ")', '200 500 800'], ['Filter records', 'Show the names of available rooms.', 'Keep only records whose disponible value is true.', 'const salas = [{nombre:"Norte",disponible:false},{nombre:"Sur",disponible:true}];\nconsole.log(__ANSWER__);', 'salas.filter(sala => sala.disponible).map(sala => sala.nombre).join(" ")', 'Sur'], ['Reduce to a total', 'Add the durations of the sessions.', 'Start the accumulator at zero.', 'const duraciones = [15, 20, 25];\nconsole.log(__ANSWER__);', 'duraciones.reduce((total, minutos) => total + minutos, 0)', '60']],
    [['Read a property', 'Show the user city.', 'Use dot notation on the object.', 'const usuario = { nombre: "Ada", ciudad: "Londres" };\nconsole.log(__ANSWER__);', 'usuario.ciudad', 'Londres'], ['Destructure fields', 'Show the product name and stock.', 'Extract both named properties.', 'const producto = { nombre: "libro", stock: 6 };\nconst { nombre, stock } = producto;\nconsole.log(__ANSWER__);', '`${nombre} ${stock}`', 'libro 6'], ['Merge configuration', 'Override the default theme while retaining language.', 'Put the user preferences after defaults in the spread.', 'const base = { tema: "claro", idioma: "es" };\nconst personal = { tema: "oscuro" };\nconst config = { ...base, ...personal };\nconsole.log(__ANSWER__);', '`${config.tema} ${config.idioma}`', 'oscuro es'], ['Update object state', 'Mark the task done and show its new status.', 'A const object can have its properties changed.', 'const tarea = { estado: "pendiente" };\ntarea.estado = "hecha";\nconsole.log(__ANSWER__);', 'tarea.estado', 'hecha']],
    [['Use lexical scope', 'Read the configured language inside a function.', 'The function can access a variable in its outer scope.', 'const idioma = "es";\nfunction leerIdioma() { return idioma; }\nconsole.log(__ANSWER__);', 'leerIdioma()', 'es'], ['Use this with a method', 'Build the account label using its own id.', 'Call the method through the account object.', 'const cuenta = { id: 27, etiqueta() { return `cuenta-${this.id}`; } };\nconsole.log(__ANSWER__);', 'cuenta.etiqueta()', 'cuenta-27'], ['Resolve a prototype method', 'Use the inherited array method to test membership.', 'includes is available through the array prototype.', 'const permisos = ["leer", "editar"];\nconsole.log(__ANSWER__);', 'permisos.includes("editar")', 'true'], ['Stop a loop at a boundary', 'Print values before the sentinel 4.', 'Break before printing the sentinel.', 'let salida = [];\nfor (let n = 1; n <= 6; n++) { if (n === 4) break; salida.push(n); }\nconsole.log(__ANSWER__);', 'salida.join(" ")', '1 2 3']],
    [['Chain a promise', 'Apply two transformations to the resolved value.', 'Double 6, then add 1.', 'Promise.resolve(6).then(valor => __ANSWER__).then(console.log);', 'valor * 2 + 1', '13'], ['Await two results', 'Print both resolved labels in their original order.', 'Use Promise.all and join the result array.', 'async function ejecutar() { const valores = await Promise.all([Promise.resolve("inicio"), Promise.resolve("fin")]); console.log(__ANSWER__); }\nejecutar();', 'valores.join(" ")', 'inicio fin'], ['Catch a rejected promise', 'Show the message from a rejected promise.', 'Await inside try and read error.message in catch.', 'async function ejecutar() { try { await Promise.reject(new Error("sin red")); } catch (error) { console.log(__ANSWER__); } }\nejecutar();', 'error.message', 'sin red'], ['Schedule a callback', 'Print synchronous output before the scheduled callback.', 'setTimeout with zero delay still runs after current synchronous statements.', 'setTimeout(() => console.log("tarde"), 0);\nconsole.log(__ANSWER__);', '"ahora"', 'ahora']],
  ];
  const bankByUnit = [0, 1, 5, 2, 3, 5, 6];
  const row = banks[bankByUnit[unit] ?? 0];
  const start = (lesson % 2) * 2;
  const unitPractice = row.slice(start, start + 2).map((item, i) => practical(
    `js-u${unit + 1}-l${lesson + 1}-p${i + 3}`,
    item[0], item[1], item[2], item[3], item[4], item[5],
  ));
  const lessonPractice = examples.map((example, index) => practical(
    `js-u${unit + 1}-l${lesson + 1}-p${index + 1}`,
    `Aplicar: ${example.title}`,
    `Escribe un programa que ${example.explanation.charAt(0).toLowerCase()}${example.explanation.slice(1)}`,
    'Reproduce el comportamiento con JavaScript y deja la salida visible en consola.',
    '// Escribe aquí el programa que resuelve la tarea.\n__ANSWER__',
    example.code,
    example.expectedOutput,
  ));
  return [...lessonPractice, ...unitPractice];
}
