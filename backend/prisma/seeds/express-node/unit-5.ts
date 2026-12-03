import { createUnit } from './factory';
export const unit5 = createUnit({ slug: 'persistencia-y-datos', title: 'Persistencia y manejo de datos', description: 'Repositorios CRUD, JSON atómico y consultas parametrizadas.', order: 5, examXp: 280, examQuestions: 5, examTasks: 2, lessons: [
  { title: 'Repositorio CRUD idempotente en memoria con Map', xp: 200, focus: 'repositorio CRUD con Map' },
  { title: 'Persistencia JSON segura en workspace temporal', xp: 200, focus: 'persistencia segura en archivos' },
  { title: 'Persistencia relacional y consultas parametrizadas', xp: 220, focus: 'consultas parametrizadas seguras' },
] });
