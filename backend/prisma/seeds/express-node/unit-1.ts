import { createUnit } from './factory';
export const unit1 = createUnit({ slug: 'fundamentos-node-backend', title: 'Fundamentos de Node.js en backend', description: 'Event loop, streams, archivos y HTTP nativo.', order: 1, examXp: 200, examQuestions: 6, examTasks: 2, lessons: [
  { title: 'Arquitectura asíncrona de Node 20, process y EventEmitter', xp: 100, focus: 'process y EventEmitter' },
  { title: 'Buffers y streams en memoria con pipeline', xp: 120, focus: 'Buffer y streams' },
  { title: 'Sistema de archivos asíncrono con rutas relativas', xp: 120, focus: 'archivos asíncronos' },
  { title: 'Servidor HTTP nativo y prueba loopback controlada', xp: 140, focus: 'servidor HTTP local' },
] });
