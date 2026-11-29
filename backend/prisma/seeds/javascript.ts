import { SeederFunction } from './types';
import { LessonType } from '@prisma/client';

export const getJavascriptSeed: SeederFunction = async (prisma) => {
  return {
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
};
