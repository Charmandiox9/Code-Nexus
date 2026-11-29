export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localizedPath(locale: Locale, path = "") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized === "/" ? "" : normalized}`;
}

const copy = {
  es: {
    home: "Inicio", languages: "Lenguajes", profile: "Mi perfil", logout: "Salir", login: "Iniciar sesión", mainNavigation: "Navegación principal", learningProgress: "Tu avance de aprendizaje", courseProgress: "Progreso del curso", unitNavigation: "Unidades del curso", themeToggle: "Cambiar tema de color",
    welcomeEyebrow: "TU ESPACIO PARA APRENDER", welcomeTitle: "¿Qué lenguaje", welcomeTitleAccent: "quieres aprender?",
    welcomeDescription: "Elige un lenguaje, recorre sus lecciones y practica cada concepto en un editor que puedes ejecutar desde el navegador.",
    explore: "Explorar lenguajes", loginSave: "Inicia sesión con GitHub o Google para guardar tu progreso.", synced: "Tu progreso está sincronizado. Puedes cambiar de ruta cuando quieras.",
    practiceSpace: "TU ESPACIO DE PRÁCTICA", streak: "días de racha", xp: "puntos de experiencia", completed: "lecciones completas", continue: "CONTINÚA DONDE QUEDASTE", resume: "Retomar lección", choosePath: "ELIGE TU CAMINO", whatLearn: "¿Qué quieres aprender?", courseDescription: "Puedes cambiar de lenguaje cuando quieras. Tu progreso se guarda al iniciar sesión.", level: "Nivel", footer: "Aprende. Practica. Avanza.",
    apiError: "No pudimos conectar con CodeNexus. Puedes explorar los cursos y volver a intentar en un momento.",
    courseError: "No pudimos cargar las lecciones. Comprueba que el backend esté activo y vuelve a intentarlo.", contentPartial: "Las traducciones al inglés cubren las primeras cinco lecciones; el resto de este curso se muestra en español.", backRoute: "Volver a mi ruta", myRoute: "Mi ruta", nextRoute: "TU SIGUIENTE RUTA", learnOne: "una idea a la vez.", coursePitch: "Lee el concepto, mira un ejemplo y pruébalo en el editor.", totalMinutes: "min en total · estimación de 5 min por lección", continueHere: "SIGUE DESDE AQUÍ", firstLesson: "PRIMERA LECCIÓN", done: "lecciones completas", continueButton: "Continuar", routeDone: "RUTA COMPLETADA", finished: "Has terminado todas las lecciones de", viewProfile: "Ver mi perfil", syncProgress: "Inicia sesión para sincronizar tu progreso entre dispositivos.", courseLogin: "Iniciar sesión", simpleToPractice: "DE LO SIMPLE A LO PRÁCTICO", coursePath: "La ruta de", noCertificates: "Sin certificados: el progreso habla por sí solo.",
    lessons: "Lecciones", toc: "Contenido de la lección", concept: "Concepto", practice: "Práctica", understand: "Entiende la idea", yourPractice: "Tu práctica", fallbackInstruction: "Escribe un pequeño programa que use lo que acabas de aprender.", backLessons: "← Todas las lecciones de", previous: "← Anterior", next: "Siguiente →", firstInPath: "Primera lección de la ruta", routeComplete: "Ruta completada", backCourse: "Volver al curso ↑",
    loginEyebrow: "TU PROGRESO, EN CUALQUIER MOMENTO", loginTitle: "Inicia sesión en CodeNexus", loginDescription: "Guarda las lecciones completadas, tus puntos y tu racha para continuar desde donde quedaste.", github: "Continuar con GitHub", google: "Continuar con Google", exploreWithoutLogin: "← Seguir explorando sin iniciar sesión", googleSetup: "Google OAuth todavía necesita configuración.", githubSetup: "GitHub OAuth todavía necesita configuración.", loginFailed: "No pudimos iniciar sesión. Inténtalo de nuevo.",
    personal: "TU ESPACIO PERSONAL", saveProgress: "Guarda tu avance", loginToSee: "Inicia sesión para ver tus lecciones completadas, nivel y racha de aprendizaje.", learningProfile: "TU PERFIL DE APRENDIZAJE", yourJourney: "Tu camino de programación, a tu ritmo.", levelLabel: "NIVEL", experience: "EXPERIENCIA", streakLabel: "RACHA ACTUAL", progressByLanguage: "Progreso por lenguaje", resumePath: "RETOMA TU CAMINO", couldNotLoad: "No pudimos cargar tu perfil", backendCheck: "Revisa que el backend esté disponible e inténtalo otra vez.", unavailable: "No pudimos cargar todos tus datos ahora. Inténtalo de nuevo en un momento.",
    editorHint: "Edita el ejemplo y ejecútalo las veces que necesites. Atajo: Ctrl + Enter.", editorName: "Editor de práctica", executionOutput: "Resultado de la ejecución", fileName: "práctica", emptyOutput: "(sin salida)", reset: "Restablecer", run: "Ejecutar código", running: "Ejecutando…", signInPractice: "Inicia sesión para practicar", progressSaved: "Tu avance se guarda", editorSignIn: "Prueba como invitado; inicia sesión para guardar tu avance.", sessionExpired: "Tu sesión venció. Vuelve a iniciar sesión para guardar el progreso.", resultLabel: "RESULTADO", expected: "RESULTADO ESPERADO", correct: "✓ Respuesta correcta", incorrect: "✗ No pasó la validación", executionError: "Error de ejecución", noOutput: "El programa terminó sin mostrar salida.", outputPlaceholder: "El resultado aparecerá aquí cuando ejecutes tu código.", sending: "Enviando tu código al entorno de práctica…", connectionError: "No pudimos conectar con el entorno de práctica. Inténtalo de nuevo.", missingRubric: "No encontramos una pauta de corrección válida para esta lección.",
    search: "Buscar una lección", noLessons: "No encontramos lecciones con", found: "lecciones encontradas", units: "unidades", courseContent: "CONTENIDO DEL CURSO", unit: "UNIDAD", nextUp: "SIGUIENTE", completedWord: "Completada",
  },
  en: {
    home: "Home", languages: "Languages", profile: "My profile", logout: "Sign out", login: "Sign in", mainNavigation: "Main navigation", learningProgress: "Your learning progress", courseProgress: "Course progress", unitNavigation: "Course units", themeToggle: "Change color theme",
    welcomeEyebrow: "YOUR PLACE TO LEARN", welcomeTitle: "Which language", welcomeTitleAccent: "do you want to learn?",
    welcomeDescription: "Choose a language, follow its lessons, and practice each concept in an editor you can run right in your browser.",
    explore: "Explore languages", loginSave: "Sign in with GitHub or Google to save your progress.", synced: "Your progress is synced. Switch learning paths whenever you like.",
    practiceSpace: "YOUR PRACTICE SPACE", streak: "day streak", xp: "experience points", completed: "lessons completed", continue: "PICK UP WHERE YOU LEFT OFF", resume: "Resume lesson", choosePath: "CHOOSE YOUR PATH", whatLearn: "What would you like to learn?", courseDescription: "Switch languages whenever you like. Sign in to save your progress.", level: "Level", footer: "Learn. Practice. Make progress.",
    apiError: "We couldn't connect to CodeNexus. You can explore courses and try again in a moment.",
    courseError: "We couldn't load the lessons. Check that the backend is running and try again.", contentPartial: "English translations cover the first five lessons; the rest of this course is shown in Spanish.", backRoute: "Back to my path", myRoute: "My path", nextRoute: "YOUR NEXT PATH", learnOne: "one idea at a time.", coursePitch: "Read the concept, see an example, and try it in the editor.", totalMinutes: "min total · about 5 min per lesson", continueHere: "PICK UP HERE", firstLesson: "FIRST LESSON", done: "lessons completed", continueButton: "Continue", routeDone: "PATH COMPLETE", finished: "You've finished every lesson in", viewProfile: "View my profile", syncProgress: "Sign in to sync your progress across devices.", courseLogin: "Sign in", simpleToPractice: "FROM BASICS TO PRACTICE", coursePath: "Learning path for", noCertificates: "No certificates: your progress speaks for itself.",
    lessons: "Lessons", toc: "Lesson contents", concept: "Concept", practice: "Practice", understand: "Understand the idea", yourPractice: "Your practice", fallbackInstruction: "Write a small program using what you just learned.", backLessons: "← All lessons in", previous: "← Previous", next: "Next →", firstInPath: "First lesson in this path", routeComplete: "Path complete", backCourse: "Back to course ↑",
    loginEyebrow: "YOUR PROGRESS, ANYTIME", loginTitle: "Sign in to CodeNexus", loginDescription: "Save completed lessons, your points, and your streak so you can pick up where you left off.", github: "Continue with GitHub", google: "Continue with Google", exploreWithoutLogin: "← Keep exploring without signing in", googleSetup: "Google OAuth still needs to be configured.", githubSetup: "GitHub OAuth still needs to be configured.", loginFailed: "We couldn't sign you in. Please try again.",
    personal: "YOUR PERSONAL SPACE", saveProgress: "Save your progress", loginToSee: "Sign in to see completed lessons, your level, and your learning streak.", learningProfile: "YOUR LEARNING PROFILE", yourJourney: "Your programming journey, at your own pace.", levelLabel: "LEVEL", experience: "EXPERIENCE", streakLabel: "CURRENT STREAK", progressByLanguage: "Progress by language", resumePath: "PICK UP YOUR PATH", couldNotLoad: "We couldn't load your profile", backendCheck: "Check that the backend is available and try again.", unavailable: "We couldn't load all your data. Please try again in a moment.",
    editorHint: "Edit the example and run it as often as you need. Shortcut: Ctrl + Enter.", editorName: "Practice editor", executionOutput: "Execution result", fileName: "practice", emptyOutput: "(empty output)", reset: "Reset", run: "Run code", running: "Running…", signInPractice: "Sign in to practice", progressSaved: "Your progress is saved", editorSignIn: "Practice as a guest; sign in to save your progress.", sessionExpired: "Your session expired. Sign in again to save your progress.", resultLabel: "RESULT", expected: "EXPECTED OUTPUT", correct: "✓ Correct answer", incorrect: "✗ Validation failed", executionError: "Execution error", noOutput: "The program finished without producing output.", outputPlaceholder: "Your output will appear here when you run your code.", sending: "Sending your code to the practice environment…", connectionError: "We couldn't connect to the practice environment. Please try again.", missingRubric: "We couldn't find a valid grading rubric for this lesson.",
    search: "Search lessons", noLessons: "No lessons found for", found: "lessons found", units: "units", courseContent: "COURSE CONTENT", unit: "UNIT", nextUp: "NEXT UP", completedWord: "Completed",
  },
} as const;

export type MessageKey = keyof typeof copy.es;
export function messages(locale: Locale) {
  return copy[locale] as Record<MessageKey, string>;
}

export function localizedLessonType(type: string, locale: Locale) {
  const labels: Record<string, string> = locale === "en"
    ? { INTRO: "introduction", DEMO: "guided example", EXERCISE_GUIDED: "guided practice", EXERCISE_FREE: "independent practice", QUIZ: "quiz" }
    : { INTRO: "introducción", DEMO: "ejemplo guiado", EXERCISE_GUIDED: "práctica guiada", EXERCISE_FREE: "práctica independiente", QUIZ: "cuestionario" };
  return labels[type] ?? type.replaceAll("_", " ").toLowerCase();
}

const backendMessages: Record<string, Record<Locale, string>> = {
  "No encontramos una pauta de corrección válida para esta lección.": { es: "No encontramos una pauta de corrección válida para esta lección.", en: "We couldn't find a valid grading rubric for this lesson." },
  "La ejecución y las pruebas de la lección fueron correctas.": { es: "La ejecución y las pruebas de la lección fueron correctas.", en: "The run and lesson checks passed." },
  "El programa terminó con un error de ejecución o compilación.": { es: "El programa terminó con un error de ejecución o compilación.", en: "The program ended with a runtime or compilation error." },
  "Esta lección todavía no tiene una pauta de corrección configurada.": { es: "Esta lección todavía no tiene una pauta de corrección configurada.", en: "This lesson does not have a grading rubric configured yet." },
  "El código se ejecutó, pero su resultado no pasó todas las comprobaciones.": { es: "El código se ejecutó, pero su resultado no pasó todas las comprobaciones.", en: "The code ran, but its output did not pass all checks." },
  "La ejecución no terminó correctamente.": { es: "La ejecución no terminó correctamente.", en: "The run did not finish successfully." },
  "Error: El código ha excedido el tiempo de ejecución (Timeout).": { es: "El código ha excedido el tiempo de ejecución.", en: "The code exceeded its execution time limit." },
  "Error interno al ejecutar el código.": { es: "Error interno al ejecutar el código.", en: "An internal error occurred while running the code." },
  "Execution timed out.": { es: "Se agotó el tiempo de ejecución.", en: "Execution timed out." },
  "Compilation/execution timed out.": { es: "Se agotó el tiempo de compilación o ejecución.", en: "Compilation or execution timed out." },
  "Compilation/Execution timed out. Rust puede tardar más en compilar la primera vez.": { es: "Se agotó el tiempo de compilación o ejecución. Rust puede tardar más la primera vez.", en: "Compilation or execution timed out. Rust may take longer to compile the first time." },
  "SQL query timed out.": { es: "La consulta SQL superó el tiempo límite.", en: "The SQL query timed out." },
  "Error: 'tsx' no encontrado en el contenedor. Contacta al soporte.": { es: "No se encontró `tsx` en el contenedor. Contacta a soporte.", en: "`tsx` was not found in the container. Contact support." },
  "Error: Compilador 'gcc' no encontrado en el contenedor.": { es: "No se encontró el compilador `gcc` en el contenedor.", en: "The `gcc` compiler was not found in the container." },
  "Error: Compilador 'g++' no encontrado en el contenedor.": { es: "No se encontró el compilador `g++` en el contenedor.", en: "The `g++` compiler was not found in the container." },
  "Error: Compilador 'rustc' no encontrado en el contenedor.": { es: "No se encontró el compilador `rustc` en el contenedor.", en: "The `rustc` compiler was not found in the container." },
  "Error: 'psql' no encontrado en el contenedor.": { es: "No se encontró `psql` en el contenedor.", en: "`psql` was not found in the container." },
};

export function localizeBackendMessage(value: string, locale: Locale) {
  return backendMessages[value]?.[locale] ?? value;
}
