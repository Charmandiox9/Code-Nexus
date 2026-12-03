import { createUnit } from './factory';
export const unit6 = createUnit({ slug: 'seguridad-y-autenticacion-express', title: 'Seguridad y autenticación en Express', description: 'Límites defensivos, contraseñas, tokens, roles y rate limiting.', order: 6, examXp: 300, examQuestions: 6, examTasks: 2, lessons: [
  { title: 'Cabeceras defensivas, límites de body y errores seguros', xp: 220, focus: 'límites de body y respuestas seguras' },
  { title: 'Hashing de contraseñas con node:crypto', xp: 220, focus: 'hashing seguro con scrypt' },
  { title: 'Tokens firmados HMAC y middleware Bearer', xp: 240, focus: 'tokens HMAC y Bearer' },
  { title: 'Autorización RBAC y rate limiting determinista', xp: 240, focus: 'autorización RBAC y rate limiting' },
] });
