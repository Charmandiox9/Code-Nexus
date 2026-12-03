import { createUnit } from './factory';
export const unit3 = createUnit({ slug: 'middlewares-y-errores', title: 'Middlewares y manejo de errores', description: 'Cadena de middleware, contexto y errores centralizados.', order: 3, examXp: 240, examQuestions: 5, examTasks: 2, lessons: [
  { title: 'Anatomía de middleware y trazabilidad', xp: 160, focus: 'middleware secuencial y trazabilidad' },
  { title: 'Middleware selectivo, validación y res.locals', xp: 160, focus: 'middleware selectivo y res.locals' },
  { title: 'Manejador centralizado y errores HTTP en handlers async', xp: 180, focus: 'manejo centralizado de errores' },
] });
