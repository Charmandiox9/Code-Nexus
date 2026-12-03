import { LessonType } from '@prisma/client';
import type { SectionSeed, LessonSeed, HiddenValidation } from '../types';

export interface CtfLesson {
  title: string; xp: number; objective: string; theory: string; comparison: string;
  examples: [{ code: string; output: string }, { code: string; output: string }];
  exercises: [{ solution: string; output: string }, { solution: string; output: string }, { solution: string; output: string }, { solution: string; output: string }];
  flag?: string; mode?: 'flag' | 'patch' | 'dual' | 'http-probe'; files?: Record<string, string>;
  probeRequest?: { method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'; path: string; headers?: { name: string; value: string }[]; body?: string };
  probeServer?: string;
  probeInitialCode?: string;
}

const names = ['Calentamiento guiado', 'Aplicación directa', 'Caso límite y depuración', 'Mini-integrador defensivo'];
function hidden(l: CtfLesson, expectedOutput = ''): HiddenValidation | undefined {
  if (!l.flag && !l.mode && !l.files && !l.probeRequest) return undefined;
  const mode = l.mode ?? 'patch';
  const validation: HiddenValidation = {
    expectedFlag: mode === 'flag' || mode === 'dual' ? l.flag : undefined,
    ctfMode: mode,
    labFiles: l.files,
    probeRequest: l.probeRequest,
  };
  if (mode === 'flag') return validation;
  if (mode === 'http-probe') {
    validation.sampleHarness = '# La respuesta se valida mediante la petición fija del laboratorio.';
    validation.hiddenHarness = '# La respuesta se valida mediante la petición fija del laboratorio.';
    validation.hiddenExpectedOutput = expectedOutput;
    return validation;
  }
  const expected = JSON.stringify(expectedOutput);
  validation.prefixCode = [
    'import io as _ctf_io',
    '_ctf_capture = _ctf_io.StringIO()',
    '_ctf_real_print = print',
    'def print(*args, **kwargs):',
    '    kwargs.pop("file", None)',
    '    _ctf_real_print(*args, file=_ctf_capture, **kwargs)',
  ].join('\n');
  validation.sampleHarness = [
    `_ctf_actual = _ctf_capture.getvalue().replace("\\r\\n", "\\n").rstrip("\\n")`,
    `assert _ctf_actual == ${expected}, "muestra no coincide con la salida esperada"`,
    '_ctf_real_print(_ctf_actual)',
  ].join('\n');
  validation.hiddenHarness = [
    `_ctf_actual = _ctf_capture.getvalue().replace("\\r\\n", "\\n").rstrip("\\n")`,
    `assert _ctf_actual == ${expected}, "caso de validación no coincide"`,
    '_ctf_real_print(_ctf_actual)',
  ].join('\n');
  validation.hiddenExpectedOutput = expectedOutput;
  return validation;
}

export function makeLesson(unit: number, index: number, l: CtfLesson): LessonSeed {
  const id = `ctf-u${unit}-l${String(index).padStart(2, '0')}`;
  const ex = l.exercises.map(({ solution, output }, i) => {
    const isProbeTask = !!l.probeServer && i === 3;
    const isFlagTask = l.mode === 'flag' && i === 3;
    const taskSolution = isProbeTask ? l.probeServer! : solution;
    const taskOutput = isProbeTask ? '{"status": 200, "headers": {"content-type": "application/json"}, "body": "{\\"status\\":\\"offline\\"}"}' : output;
    const exerciseId = `${id}-ex${i + 1}`;
    return {
      id: exerciseId, title: names[i],
      prompt: isFlagTask
        ? `${l.objective} Envía la bandera encontrada en el artefacto usando el formulario de bandera del reto. No la escribas en el código ni en una salida impresa.`
        : `${l.objective} ${isProbeTask ? 'Completa el servidor local del laboratorio para responder a la solicitud fija de prueba.' : 'Completa el programa para que procese los datos sintéticos y produzca la salida indicada.'} No uses hosts configurables ni datos externos.`,
      hint: 'Usa las funciones de la biblioteca estándar y valida la entrada antes de confiar en ella.',
      initialCode: isProbeTask ? (l.probeInitialCode ?? '# Completa el manejador HTTP local; conserva la ruta relativa /health.\n') : isFlagTask ? '# Envía la bandera usando el formulario dedicado del reto.\n' : '# Completa el análisis del artefacto sintético\n', expectedOutput: isFlagTask ? 'La bandera se envía en el formulario del reto.' : taskOutput,
      referenceSolution: isFlagTask ? 'print("La bandera se envía en el formulario del reto.")' : taskSolution,
      mustContain: isProbeTask ? ['CNX_HTTP_PORT:', 'HTTPServer'] : isFlagTask ? undefined : ['print('],
      hiddenValidation: i === 3 ? hidden({ ...l, mode: l.mode ?? 'patch' }, taskOutput) : undefined,
    };
  });
  return {
    title: l.title, type: index === 1 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED,
    xpReward: l.xp,
    content: {
      context: `Laboratorio cerrado de la unidad ${unit}. Todos los artefactos son ficticios, locales y descartables; no se realizan conexiones ni acciones sobre sistemas reales.`,
      theory: `${l.objective}\n\n${l.theory}\n\nAlcance: trabaja solo con datos sintéticos provistos por el ejercicio. Documenta el hallazgo y valida una mitigación antes de cerrar el análisis.`,
      comparison: l.comparison,
      instructions: `${l.objective} ${l.mode === 'flag' ? 'Envía la bandera encontrada mediante el formulario dedicado del reto; no la incluyas en código ni salida.' : 'Analiza el caso con Python 3.11 y verifica el comportamiento seguro.'}`,
      initialCode: l.probeInitialCode ?? l.probeServer ?? '# Laboratorio local, determinista y sin red\nprint("ANALISIS_LOCAL")',
      expectedOutput: l.probeServer ? '{"status": 200, "headers": {"content-type": "application/json"}, "body": "{\\"status\\":\\"offline\\"}"}' : 'ANALISIS_LOCAL',
      hiddenValidation: l.mode === 'flag' || l.mode === 'http-probe' ? hidden(l, l.probeServer ? '{"status": 200, "headers": {"content-type": "application/json"}, "body": "{\\"status\\":\\"offline\\"}"}' : 'ANALISIS_LOCAL') : undefined,
      examples: l.examples.map(({ code, output }, i) => ({
        id: `${id}-ejemplo-${i + 1}`, title: i === 0 ? 'Inspección del caso controlado' : 'Verificación de la mitigación',
        explanation: i === 0 ? 'El primer ejemplo analiza un artefacto ficticio con una operación reproducible.' : 'El segundo ejemplo valida una condición defensiva con datos locales.',
        code, expectedOutput: output,
      })),
      exercises: ex,
    },
  };
}

export function makeUnit(order: number, slug: string, title: string, description: string, xp: number, lessons: CtfLesson[], examXp: number, practicals: number): SectionSeed {
  const theoryQuestions = Array.from({ length: 6 }, (_, i) => ({
    id: `ctf-u${order}-q${i + 1}`, prompt: `${lessons[i % lessons.length].objective} ¿Cuál es la decisión más segura dentro de un laboratorio autorizado?`,
    options: ['Validar entradas, limitar alcance y verificar la mitigación en datos sintéticos.', 'Probar el mismo caso contra cualquier servicio disponible.', 'Desactivar controles para que la prueba termine antes.', 'Guardar secretos de prueba en el código del cliente.'],
    correctIndex: 0, explanation: 'El alcance autorizado, la validación y la mitigación comprobada mantienen la práctica controlada y reproducible.',
  }));
  const practicalTasks = Array.from({ length: practicals }, (_, i) => ({
    id: `ctf-u${order}-p${i + 1}`, title: `Verificación defensiva ${i + 1}`,
    prompt: `Aplica el principio de ${lessons[i % lessons.length].title} a una entrada sintética; muestra un resultado derivado por código y rechaza el caso inválido.`,
    hint: 'Implementa una función pequeña, valida límites y genera la salida a partir de los datos.',
    initialCode: 'entrada = "laboratorio"\n# valida y procesa la entrada\n',
    expectedOutput: 'ACEPTADA: laboratorio',
    referenceSolution: 'entrada = "laboratorio"\nif entrada.isascii() and entrada.isalnum():\n    print("ACEPTADA:", entrada)\nelse:\n    print("RECHAZADA")',
    mustContain: ['if ', 'print('],
    hiddenValidation: undefined,
  }));
  return {
    concept: { slug, title, description, orderIndex: order }, lessons: lessons.map((l, i) => makeLesson(order, i + 1, l)),
    exam: { title: `Examen: ${title}`, description: `Evaluación teórica y práctica en laboratorio offline sobre ${title}.`, passingScore: 70, xpReward: examXp, theoryQuestions, practicalTasks },
  };
}
