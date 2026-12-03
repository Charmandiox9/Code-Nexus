import { createUnit } from './factory';
export const unit7 = createUnit({ slug: 'pruebas-y-proyecto-api', title: 'Pruebas, observabilidad y proyecto API', description: 'Pruebas de integración, logs correlacionados y mini API REST.', order: 7, examXp: 350, examQuestions: 6, examTasks: 3, lessons: [
  { title: 'Pruebas automatizadas de endpoints en servidor efímero', xp: 240, focus: 'pruebas de endpoints Express' },
  { title: 'Logs JSON, X-Request-Id y endpoint health', xp: 240, focus: 'observabilidad y health check' },
  { title: 'Proyecto integrador: Mini API REST completa', xp: 280, focus: 'API REST integradora' },
] });
