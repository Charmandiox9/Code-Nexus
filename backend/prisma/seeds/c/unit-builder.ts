import { LessonType } from '@prisma/client';
import type { ExamTheoryQuestionSeed, LessonExerciseSeed, LessonSeed, SectionSeed } from '../types';

export interface UnitDefinition {
  slug: string;
  previousSlug: string;
  title: string;
  description: string;
  lessons: Array<{
    title: string;
    xp: number;
    previousTitles: string[];
    legacy?: number;
    custom?: LessonSeed;
  }>;
  questions: Array<[string, string, string, string, string]>;
  practicalCount: number;
}

const practiceText: Record<string, [string, string, string]> = {
  'Declare and print': ['Declarar e imprimir', 'Declara un entero y muestra su valor con printf.', 'Usa el especificador %d, que corresponde a int.'],
  'Format a status line': ['Formatear una línea de estado', 'Imprime una etiqueta seguida por una variable.', 'Pasa los argumentos en el mismo orden que los especificadores de formato.'],
  'Calculate a rectangle': ['Calcular el área de un rectángulo', 'Multiplica ancho y alto y muestra el área.', 'Usa %d para el resultado entero.'],
  'Print a character': ['Mostrar un carácter', 'Guarda y muestra un carácter con su especificador de formato.', 'Usa %c para char.'],
  'Choose a branch': ['Elegir una rama', 'Muestra Aprobado si el puntaje es al menos 60; en otro caso, Reintentar.', 'Prueba también el valor límite.'],
  'Combine rules': ['Combinar condiciones', 'Permite el acceso solo si la cuenta está activa y el nivel es al menos 3.', 'Usa && para exigir que ambas condiciones se cumplan.'],
  'Select with switch': ['Seleccionar con switch', 'Asocia el código 2 con Editar y cualquier otro código con Desconocido.', 'Incluye default y break.'],
  'Count with while': ['Contar con while', 'Muestra 3, 2 y 1 con un bucle while.', 'Decrementa el contador en cada vuelta.'],
  'Read through a pointer': ['Leer a través de un puntero', 'Muestra el valor al que apunta un puntero inicializado.', 'Obtén la dirección con & y desreferencia con *.'],
  'Modify through a pointer': ['Modificar a través de un puntero', 'Cambia un valor a 20 mediante su puntero.', 'Asigna el nuevo valor con *p.'],
  'Swap two values': ['Intercambiar dos valores', 'Escribe una función que intercambie dos enteros mediante punteros.', 'Usa una variable temporal y desreferencia ambos parámetros.'],
  'Check for null': ['Comprobar un puntero nulo', 'Verifica el puntero antes de leer el valor apuntado.', 'Compáralo con NULL primero.'],
  'Read an array element': ['Leer un elemento del arreglo', 'Muestra el tercer elemento de un arreglo de int.', 'El tercer elemento está en el índice 2.'],
  'Walk a string': ['Recorrer una cadena', 'Muestra la longitud de la cadena con un bucle.', 'Detente al llegar al terminador nulo.'],
  'Sum an array': ['Sumar los elementos de un arreglo', 'Suma todos los valores del arreglo y muestra el total.', 'Inicializa el acumulador antes del bucle.'],
  'Update one character': ['Cambiar un carácter', 'Cambia el primer carácter y muestra la cadena resultante.', 'Escribe dentro del arreglo en el índice cero.'],
  'Return a result': ['Devolver un resultado', 'Define una función que duplique un entero y llámala.', 'Devuelve el resultado desde la función en vez de imprimirlo allí.'],
  'Pass by value': ['Pasar por valor', 'Muestra que cambiar un parámetro no cambia la variable del llamador.', 'El parámetro es una copia.'],
  'Modify via pointer': ['Modificar mediante un puntero', 'Escribe una función que cambie a 12 el valor del llamador.', 'Pasa su dirección y desreferencia el parámetro.'],
  'Calculate factorial': ['Calcular factorial', 'Usa una función para calcular el factorial de 5.', 'Multiplica los enteros desde 2 hasta n.'],
  'Access a struct': ['Acceder a una estructura', 'Define Point y muestra el campo x.', 'Usa el operador punto con una estructura por valor.'],
  'Use a typedef alias': ['Usar un alias typedef', 'Crea un alias para una estructura e inicializa sus campos.', 'Coloca el alias después del cuerpo de la estructura.'],
  'Access through pointer': ['Acceder a través de un puntero', 'Lee un campo de una estructura mediante un puntero.', 'Usa -> para acceder al miembro.'],
  'Update via helper': ['Actualizar con una función auxiliar', 'Escribe una función que sume 5 a un campo de la estructura.', 'Pasa un puntero a la estructura.'],
  'Allocate one integer': ['Reservar un entero', 'Reserva un int, guarda 42, muéstralo y libera el bloque.', 'Comprueba el resultado de malloc antes de desreferenciarlo.'],
  'Allocate zeroed array': ['Reservar un arreglo inicializado', 'Usa calloc para tres enteros y muestra su suma.', 'calloc inicializa a cero los bytes reservados.'],
  'Resize a block': ['Redimensionar un bloque', 'Reserva dos enteros, amplía a tres y guarda 9 en la nueva posición.', 'Guarda el resultado de realloc en un puntero temporal.'],
  'Release after use': ['Liberar después de usar', 'Reserva un valor, muéstralo y libera la asignación.', 'Llama free una sola vez, después del último acceso.'],
};

function localizeLesson(lesson: LessonSeed): void {
  const replacements = new Map<string, [string, string, string]>();
  for (const exercise of lesson.content.exercises ?? []) {
    const replacement = practiceText[exercise.title];
    if (!replacement) continue;
    replacements.set(exercise.title, replacement);
    [exercise.title, exercise.prompt, exercise.hint] = replacement;
  }
  for (const example of lesson.content.examples ?? []) {
    const replacement = replacements.get(example.title);
    if (replacement) [example.title, example.explanation] = [replacement[0], replacement[1]];
  }
}

export function task(
  id: string,
  title: string,
  prompt: string,
  hint: string,
  initialCode: string,
  referenceSolution: string,
  expectedOutput: string,
): LessonExerciseSeed {
  return { id, title, prompt, hint, initialCode, referenceSolution, expectedOutput };
}

export function customLesson(
  unit: number,
  lesson: number,
  title: string,
  xp: number,
  theory: string,
  examples: Array<{ title: string; explanation: string; code: string; expectedOutput: string }>,
  exercises: LessonExerciseSeed[],
  previousTitles: string[] = [],
): LessonSeed {
  return {
    title,
    previousTitles,
    type: lesson === 1 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED,
    xpReward: xp,
    content: {
      context: `En esta práctica de C11 aplicarás ${title.toLowerCase()} en programas deterministas y seguros para el sandbox.`,
      theory,
      comparison: 'Comprueba los límites antes de acceder a memoria y libera o cierra cada recurso que el programa adquiere.',
      instructions: exercises[0].prompt,
      initialCode: exercises[0].initialCode,
      expectedOutput: exercises[0].expectedOutput,
      examples: examples.map((example, index) => ({ id: `c-u${unit}-l${lesson}-example-${index + 1}`, ...example })),
      exercises,
    },
  };
}

function makeQuestion(unit: number, index: number, [prompt, correct, wrong1, wrong2, wrong3]: string[]): ExamTheoryQuestionSeed {
  const correctIndex = (unit * 3 + index) % 4;
  const options = [wrong1, wrong2, wrong3];
  options.splice(correctIndex, 0, correct);
  return { id: `c-u${unit}-q${index + 1}`, prompt, options, correctIndex, explanation: `La respuesta correcta es ${correct}: aplica las reglas de C11 y verifica tipos, límites y vida útil de los objetos.` };
}

export function buildUnit(base: SectionSeed, definition: UnitDefinition, unitNumber: number): SectionSeed {
  const lessons = definition.lessons.map((spec, index) => {
    const lesson = spec.custom ?? base.lessons[spec.legacy ?? -1];
    if (!lesson) throw new Error(`Missing C lesson for U${unitNumber}-L${index + 1}: ${spec.title}`);
    return {
      ...lesson,
      title: spec.title,
      previousTitle: spec.previousTitles[0],
      previousTitles: spec.previousTitles,
      xpReward: spec.xp,
      content: { ...lesson.content },
    };
  });
  lessons.forEach(localizeLesson);
  const practicalTasks = lessons
    .flatMap((lesson) => lesson.content.exercises ?? [])
    .slice(0, definition.practicalCount)
    .map((exercise, index) => ({
      ...exercise,
      id: `c-u${unitNumber}-exam-practica-${index + 1}`,
      title: `Reto integrador ${index + 1}`,
    }));
  return {
    concept: {
      slug: definition.slug,
      previousSlugs: [definition.previousSlug],
      title: definition.title,
      description: definition.description,
      orderIndex: unitNumber,
    },
    lessons,
    exam: {
      title: `Examen de la Unidad ${unitNumber}: ${definition.title}`,
      description: `Evalúa teoría y práctica de ${definition.title}. Aprobarlo otorga XP y desbloquea la unidad siguiente.`,
      passingScore: 70,
      xpReward: 60,
      theoryQuestions: definition.questions.map((item, index) => makeQuestion(unitNumber, index, item)),
      practicalTasks,
    },
  };
}
