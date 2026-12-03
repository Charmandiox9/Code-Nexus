import { createUnit } from './factory';
export const unit4 = createUnit({ slug: 'arquitectura-modular-rest', title: 'Arquitectura modular REST', description: 'Routers, capas, validación y paginación determinista.', order: 4, examXp: 260, examQuestions: 6, examTasks: 2, lessons: [
  { title: 'Enrutadores modulares y versionado API', xp: 180, focus: 'express.Router y versionado API' },
  { title: 'Capas de rutas, controladores, servicios y repositorios', xp: 180, focus: 'separación por capas' },
  { title: 'Validación estricta sin dependencias externas', xp: 180, focus: 'validación estricta de payloads' },
  { title: 'Filtrado, ordenamiento y paginación determinista', xp: 200, focus: 'filtrado y paginación' },
] });
