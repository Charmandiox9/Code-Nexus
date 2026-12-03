import { createUnit } from './factory';
export const unit2 = createUnit({ slug: 'primeros-pasos-express', title: 'Primeros pasos con Express', description: 'Rutas REST, parámetros, estados y JSON.', order: 2, examXp: 220, examQuestions: 6, examTasks: 2, lessons: [
  { title: 'Aplicación Express y métodos HTTP con respuesta JSON', xp: 140, focus: 'rutas Express y JSON' },
  { title: 'Parámetros de ruta y consulta', xp: 140, focus: 'req.params y req.query' },
  { title: 'Estados HTTP semánticos y cabeceras', xp: 150, focus: 'estados HTTP y cabeceras' },
  { title: 'Cuerpos JSON y contratos REST', xp: 150, focus: 'express.json y contratos REST' },
] });
