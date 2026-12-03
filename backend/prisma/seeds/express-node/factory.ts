import { LessonType } from '@prisma/client';
import type { ExamPracticalTaskSeed, ExamTheoryQuestionSeed, LessonExample, LessonExerciseSeed, LessonSeed, SectionSeed } from '../types';

export interface LessonSpec { title: string; xp: number; focus: string }
export interface UnitSpec { slug: string; title: string; description: string; order: number; lessons: LessonSpec[]; examXp: number; examQuestions: number; examTasks: number }

const accents = ['Atlas', 'Brisa', 'Cobre', 'Delta'];
const outputFor = (label: string, index: number) => `${label}-${index + 1}`;

/** A self-contained local Express exercise. Every listener is ephemeral and explicitly closed. */
function expressProgram(path: string, method: string, value: string, mode: string): { code: string; output: string } {
  const body = method === 'GET' || method === 'DELETE' ? '' : `, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ value: ${JSON.stringify(value)} })`;
  const parser = method === 'GET' || method === 'DELETE' ? '' : 'app.use(express.json());\n';
  let route: string;
  let expected: string;
  if (mode === 'status') {
    route = `app.${method.toLowerCase()}(${JSON.stringify(path)}, (req, res) => res.status(${method === 'POST' ? 201 : method === 'DELETE' ? 204 : 200}).set('X-Mode', 'local').end(${method === 'DELETE' ? '' : JSON.stringify(value)}));`;
    expected = method === 'DELETE' ? '204' : `${method === 'POST' ? 201 : 200} ${value}`;
  } else if (mode === 'middleware') {
    route = `app.use((req, res, next) => { res.locals.trace = 'checked'; next(); });\napp.${method.toLowerCase()}(${JSON.stringify(path)}, (req, res) => res.json({ trace: res.locals.trace, value: ${method === 'GET' || method === 'DELETE' ? JSON.stringify(value) : 'req.body.value'} }));`;
    expected = JSON.stringify({ trace: 'checked', value });
  } else if (mode === 'validation') {
    route = `app.${method.toLowerCase()}(${JSON.stringify(path)}, (req, res) => { const value = ${method === 'GET' || method === 'DELETE' ? JSON.stringify(value) : 'req.body.value'}; if (typeof value !== 'string' || value.length < 1) return res.status(400).json({ error: 'value_required' }); res.status(${method === 'POST' ? 201 : 200}).json({ value }); });`;
    expected = JSON.stringify({ value });
  } else {
    route = `app.${method.toLowerCase()}(${JSON.stringify(path)}, (req, res) => res.json({ method: req.method, value: ${method === 'GET' || method === 'DELETE' ? JSON.stringify(value) : 'req.body.value'} }));`;
    expected = JSON.stringify({ method, value });
  }
  const responseRead = method === 'DELETE' && mode === 'status' ? 'console.log(response.status);' : mode === 'status' ? 'console.log(response.status, await response.text());' : 'console.log(JSON.stringify(await response.json()));';
  return {
    code: `const express = require('express');\nconst app = express();\n${parser}${route}\n\nasync function main() {\n  const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); });\n  try {\n    const address = server.address();\n    const response = await fetch(\`http://127.0.0.1:\${address.port}${path}\`, { method: ${JSON.stringify(method)}${body} });\n    ${responseRead}\n  } finally {\n    await new Promise((resolve) => server.close(resolve));\n    server.closeAllConnections?.();\n  }\n}\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`,
    output: expected,
  };
}

function nodeProgram(focus: string, value: string, index: number): { code: string; output: string } {
  const safe = JSON.stringify(value);
  if (focus.includes('EventEmitter')) return { code: `const { EventEmitter } = require('node:events');\nconst bus = new EventEmitter();\nconst events = [];\nbus.on('ready', (name) => events.push(name.toUpperCase()));\nbus.emit('ready', ${safe});\nconsole.log(events.join(','));`, output: value.toUpperCase() };
  if (focus.includes('Buffer') || focus.includes('streams')) return { code: `const { Readable } = require('node:stream');\nconst { pipeline } = require('node:stream/promises');\nconst { Writable } = require('node:stream');\nconst chunks = [];\nasync function main() { await pipeline(Readable.from([Buffer.from(${safe})]), new Writable({ write(chunk, _encoding, done) { chunks.push(chunk.toString()); done(); } })); console.log(chunks.join('')); }\nmain();`, output: value };
  if (focus.includes('archivos')) return { code: `const fs = require('node:fs/promises');\nconst path = require('node:path');\nasync function main() { const file = path.join(process.cwd(), 'lesson-note.txt'); await fs.writeFile(file, ${safe}, 'utf8'); console.log(await fs.readFile(file, 'utf8')); await fs.unlink(file); }\nmain();`, output: value };
  return { code: `const { createServer } = require('node:http');\nasync function main() { const server = createServer((_req, res) => { res.end(${safe}); }); const address = await new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server.address()))); try { const response = await fetch(\`http://127.0.0.1:\${address.port}/\`); console.log(await response.text()); } finally { await new Promise((resolve) => server.close(resolve)); server.closeAllConnections?.(); } }\nmain();`, output: value };
}

function repositoryProgram(value: string): { code: string; output: string } {
  const key = JSON.stringify(value.toLowerCase());
  const name = JSON.stringify(value);
  return { code: `const records = new Map();\nfunction create(slug, name) { if (records.has(slug)) return records.get(slug); const record = { slug, name }; records.set(slug, record); return { ...record }; }\nfunction findBySlug(slug) { const record = records.get(slug); return record ? { ...record } : null; }\nfunction rename(slug, name) { const current = records.get(slug); if (!current) return null; const updated = { ...current, name }; records.set(slug, updated); return { ...updated }; }\ncreate(${key}, 'borrador');\ncreate(${key}, 'duplicado');\nrename(${key}, ${name});\nconsole.log(JSON.stringify({ found: findBySlug(${key}), count: records.size }));`, output: JSON.stringify({ found: { slug: JSON.parse(key), name: value }, count: 1 }) };
}

function atomicJsonProgram(value: string): { code: string; output: string } {
  const name = JSON.stringify(value);
  return { code: `const fs = require('node:fs/promises');\nconst path = require('node:path');\nasync function main() { const target = path.join(process.cwd(), 'records.json'); const temporary = target + '.tmp'; try { const records = [{ id: 1, name: ${name} }]; await fs.writeFile(temporary, JSON.stringify(records), { encoding: 'utf8', flag: 'w' }); await fs.rename(temporary, target); const loaded = JSON.parse(await fs.readFile(target, 'utf8')); console.log(loaded[0].name); } finally { await fs.rm(temporary, { force: true }); await fs.rm(target, { force: true }); } }\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`, output: value };
}

function parameterizedQueryProgram(value: string): { code: string; output: string } {
  const email = JSON.stringify(value + "' OR '1'='1");
  return { code: `const rows = [{ id: 7, email: ${email}, role: 'editor', active: true }, { id: 8, email: 'other@example.test', role: 'admin', active: true }];\nfunction query(sqlTemplate, params) { const slots = [...sqlTemplate.matchAll(/\\$(\\d+)/g)].map((m) => Number(m[1])); if (slots.length !== params.length || slots.some((slot, i) => slot !== i + 1)) throw new Error('PARAM_COUNT_MISMATCH'); if (sqlTemplate !== 'SELECT id, role FROM users WHERE email = $1 AND active = $2') throw new Error('QUERY_NOT_ALLOWED'); const [email, active] = params; return rows.filter((row) => row.email === email && row.active === active).map(({ id, role }) => ({ id, role })); }\nconst result = query('SELECT id, role FROM users WHERE email = $1 AND active = $2', [${email}, true]);\nconsole.log(JSON.stringify({ rows: result.length, role: result[0].role }));`, output: JSON.stringify({ rows: 1, role: 'editor' }) };
}

function hardeningProgram(value: string, path: string): { code: string; output: string } {
  return { code: `const express = require('express');\nconst app = express();\napp.disable('x-powered-by');\napp.use(express.json({ limit: '1kb' }));\napp.use((req, res, next) => { res.set('X-Content-Type-Options', 'nosniff'); res.set('X-Frame-Options', 'DENY'); res.set('Referrer-Policy', 'no-referrer'); next(); });\napp.get('/safe', (_req, res, next) => next(new Error('private stack detail')));\napp.use((err, req, res, next) => { if (res.headersSent) return next(err); res.status(err.status || 500).json({ error: 'internal_error' }); });\nasync function main() { const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); }); try { const address = server.address(); const response = await fetch(\`http://127.0.0.1:\${address.port}/safe\`); const body = await response.json(); console.log([response.headers.get('x-content-type-options'), response.headers.get('x-frame-options'), response.status, body.error].join(' ')); } finally { await new Promise((resolve) => server.close(resolve)); server.closeAllConnections?.(); } }\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`, output: 'nosniff DENY 500 internal_error' };
}

function passwordHashProgram(value: string): { code: string; output: string } {
  const password = JSON.stringify(value);
  return { code: `const { randomBytes, scryptSync, timingSafeEqual } = require('node:crypto');\nfunction hashPassword(password) { const salt = randomBytes(16); const digest = scryptSync(password, salt, 32); return { salt, digest }; }\nfunction verifyPassword(password, stored) { const candidate = scryptSync(password, stored.salt, stored.digest.length); return candidate.length === stored.digest.length && timingSafeEqual(candidate, stored.digest); }\nconst stored = hashPassword(${password});\nconsole.log(verifyPassword(${password}, stored) ? 'password-valid' : 'password-invalid');`, output: 'password-valid' };
}

function jwtProgram(value: string, path: string): { code: string; output: string } {
  return { code: `const express = require('express');\nconst { createHmac, timingSafeEqual } = require('node:crypto');\nconst app = express(); const secret = 'local-test-secret'; const now = 1_800_000_000;\nconst encode = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');\nfunction sign(payload) { const head = encode({ alg: 'HS256', typ: 'JWT' }); const body = encode(payload); const input = head + '.' + body; const sig = createHmac('sha256', secret).update(input).digest('base64url'); return input + '.' + sig; }\nfunction verify(token) { const parts = token.split('.'); if (parts.length !== 3) return null; const input = parts[0] + '.' + parts[1]; const expected = createHmac('sha256', secret).update(input).digest(); const actual = Buffer.from(parts[2], 'base64url'); if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null; const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString()); return payload.exp > now ? payload : null; }\nconst token = sign({ sub: ${JSON.stringify(value)}, exp: now + 60 });\napp.get('/private', (req, res) => { const [scheme, raw] = (req.get('authorization') || '').split(' '); const claims = scheme === 'Bearer' ? verify(raw || '') : null; return claims ? res.json({ sub: claims.sub }) : res.status(401).json({ error: 'unauthorized' }); });\nasync function main() { const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); }); try { const address = server.address(); const response = await fetch(\`http://127.0.0.1:\${address.port}/private\`, { headers: { authorization: 'Bearer ' + token } }); console.log(response.status, (await response.json()).sub); } finally { await new Promise((resolve) => server.close(resolve)); server.closeAllConnections?.(); } }\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`, output: `200 ${value}` };
}

function rbacRateProgram(value: string, path: string): { code: string; output: string } {
  return { code: `const express = require('express');\nconst app = express(); const buckets = new Map(); const now = () => 1000; const max = 2; const windowMs = 5000;\nconst identities = new Map([['local-admin', { sub: ${JSON.stringify(value)}, role: 'admin' }]]);\nfunction authenticate(req, res, next) { const [scheme, token] = (req.get('authorization') || '').split(' '); const identity = scheme === 'Bearer' ? identities.get(token) : null; if (!identity) return res.status(401).json({ error: 'unauthorized' }); res.locals.auth = identity; next(); }\nfunction rateLimit(req, res, next) { const id = res.locals.auth.sub; const bucket = buckets.get(id) || { start: now(), count: 0 }; if (now() - bucket.start >= windowMs) { bucket.start = now(); bucket.count = 0; } if (bucket.count >= max) return res.status(429).set('Retry-After', '5').json({ error: 'rate_limited' }); bucket.count++; buckets.set(id, bucket); res.locals.remaining = max - bucket.count; next(); }\nfunction requireRole(role) { return (req, res, next) => res.locals.auth.role === role ? next() : res.status(403).json({ error: 'forbidden' }); }\napp.get('/admin', authenticate, rateLimit, requireRole('admin'), (req, res) => res.json({ id: res.locals.auth.sub, remaining: res.locals.remaining }));\nasync function main() { const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); }); try { const address = server.address(); const response = await fetch(\`http://127.0.0.1:\${address.port}/admin\`, { headers: { authorization: 'Bearer local-admin' } }); const body = await response.json(); console.log(response.status, body.id + ':' + body.remaining); } finally { await new Promise((resolve) => server.close(resolve)); server.closeAllConnections?.(); } }\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`, output: `200 ${value}:1` };
}

function securityProgram(value: string, index: number): { code: string; output: string } {
  const subject = JSON.stringify(value);
  return { code: `const { createHmac, timingSafeEqual } = require('node:crypto');\nconst secret = 'lesson-local-secret';\nfunction sign(payload) { return createHmac('sha256', secret).update(payload).digest(); }\nconst payload = ${subject};\nconst signature = sign(payload);\nconst candidate = Buffer.from(signature);\nconst valid = candidate.length === signature.length && timingSafeEqual(candidate, signature);\nconsole.log(valid ? 'firma-valid' : 'firma-invalid');`, output: 'firma-valid' };
}

function paginatedProgram(path: string): { code: string; output: string } {
  const code = `const express = require('express');\nconst app = express();\nconst items = [{ id: 1, category: 'red', price: 30 }, { id: 2, category: 'red', price: 10 }, { id: 3, category: 'blue', price: 5 }, { id: 4, category: 'red', price: 20 }, { id: 5, category: 'red', price: 20 }];\nconst sortable = new Set(['id', 'price']);\napp.get('/items', (req, res) => { const filtered = items.filter((item) => !req.query.category || item.category === req.query.category); const field = sortable.has(req.query.sort) ? req.query.sort : 'id'; const direction = req.query.direction === 'desc' ? -1 : 1; const sorted = [...filtered].sort((a, b) => (a[field] - b[field]) * direction || a.id - b.id); const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1); const limit = Math.min(50, Math.max(1, Number.parseInt(req.query.limit, 10) || 10)); const total = sorted.length; const offset = (page - 1) * limit; res.json({ data: sorted.slice(offset, offset + limit), meta: { page, limit, total, totalPages: Math.ceil(total / limit) } }); });\nasync function main() { const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); }); try { const address = server.address(); const response = await fetch(\`http://127.0.0.1:\${address.port}/items?category=red&sort=price&page=2&limit=2\`); console.log(JSON.stringify(await response.json())); } finally { await new Promise((resolve) => server.close(resolve)); server.closeAllConnections?.(); } }\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`;
  return { code, output: JSON.stringify({ data: [{ id: 5, category: 'red', price: 20 }, { id: 1, category: 'red', price: 30 }], meta: { page: 2, limit: 2, total: 4, totalPages: 2 } }) };
}

function routerProgram(path: string, value: string): { code: string; output: string } {
  return { code: `const express = require('express');\nconst app = express(); const router = express.Router();\nrouter.get('/items/:id', (req, res) => res.json({ api: 'v1', id: req.params.id, value: ${JSON.stringify(value)} }));\napp.use('/api/v1', router);\nasync function main() { const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); }); try { const address = server.address(); const response = await fetch(\`http://127.0.0.1:\${address.port}/api/v1/items/42\`); console.log(JSON.stringify(await response.json())); } finally { await new Promise((resolve) => server.close(resolve)); server.closeAllConnections?.(); } }\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`, output: JSON.stringify({ api: 'v1', id: '42', value }) };
}

function layersProgram(value: string): { code: string; output: string } {
  return { code: `const express = require('express');\nconst app = express(); app.use(express.json());\nconst rows = new Map();\nconst repo = { save: (row) => { rows.set(row.id, row); return { ...row }; }, find: (id) => rows.get(id) || null };\nconst service = { create: (input) => { if ([...rows.values()].some((row) => row.name === input.name)) throw Object.assign(new Error('duplicate'), { status: 409 }); return repo.save({ id: 1, name: input.name }); } };\nconst controller = { create: (req, res, next) => { try { return res.status(201).json(service.create(req.body)); } catch (error) { return next(error); } } };\nconst router = express.Router(); router.post('/items', controller.create); app.use('/api/v1', router);\napp.use((err, req, res, next) => { if (res.headersSent) return next(err); res.status(err.status || 500).json({ error: err.message }); });\nasync function main() { const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); }); try { const address = server.address(); const response = await fetch(\`http://127.0.0.1:\${address.port}/api/v1/items\`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: ${JSON.stringify(value)} }) }); console.log(response.status, (await response.json()).name); } finally { await new Promise((resolve) => server.close(resolve)); server.closeAllConnections?.(); } }\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`, output: `201 ${value}` };
}

function paramsProgram(path: string, value: string, index: number): { code: string; output: string } {
  const itemId = `item-${index + 1}`;
  return { code: `const express = require('express');\nconst app = express();\napp.get('/items/:id', (req, res) => res.json({ id: req.params.id, sort: req.query.sort, label: ${JSON.stringify(value)} }));\nasync function main() { const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); }); try { const address = server.address(); const response = await fetch(\`http://127.0.0.1:\${address.port}/items/${itemId}?sort=name\`); console.log(JSON.stringify(await response.json())); } finally { await new Promise((resolve) => server.close(resolve)); server.closeAllConnections?.(); } }\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`, output: JSON.stringify({ id: itemId, sort: 'name', label: value }) };
}

function selectiveMiddlewareProgram(value: string, index: number): { code: string; output: string } {
  const id = String(index + 1);
  return { code: `const express = require('express');\nconst app = express();\nfunction validateId(req, res, next) { if (!/^\\d+$/.test(req.params.id)) return res.status(400).json({ error: 'invalid_id' }); res.locals.recordId = Number(req.params.id); next(); }\napp.get('/items/:id', validateId, (req, res) => res.json({ id: res.locals.recordId, label: ${JSON.stringify(value)} }));\nasync function main() { const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); }); try { const address = server.address(); const response = await fetch(\`http://127.0.0.1:\${address.port}/items/${id}\`); console.log(JSON.stringify(await response.json())); } finally { await new Promise((resolve) => server.close(resolve)); server.closeAllConnections?.(); } }\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`, output: JSON.stringify({ id: Number(id), label: value }) };
}

function errorMiddlewareProgram(value: string): { code: string; output: string } {
  return { code: `const express = require('express');\nconst app = express();\napp.get('/items/:id', (req, res, next) => { Promise.resolve().then(() => { if (req.params.id === 'missing') throw Object.assign(new Error('not_found'), { status: 404 }); return { id: req.params.id, label: ${JSON.stringify(value)} }; }).then((item) => res.json(item)).catch(next); });\napp.use((err, req, res, next) => { if (res.headersSent) return next(err); res.status(err.status || 500).json({ error: err.status === 404 ? 'not_found' : 'internal_error' }); });\nasync function main() { const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); }); try { const address = server.address(); const response = await fetch(\`http://127.0.0.1:\${address.port}/items/missing\`); console.log(response.status, (await response.json()).error); } finally { await new Promise((resolve) => server.close(resolve)); server.closeAllConnections?.(); } }\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`, output: '404 not_found' };
}

function expressForLesson(unit: UnitSpec, lessonIndex: number, path: string, method: string, value: string, taskIndex: number): { code: string; output: string } {
  if (unit.order === 2 && lessonIndex === 1) return paramsProgram(path, value, taskIndex);
  if (unit.order === 2 && lessonIndex === 2) return expressProgram(path, method, value, 'status');
  if (unit.order === 2 && lessonIndex === 2) return expressProgram(path, method, value, 'status');
  if (unit.order === 3 && lessonIndex === 1) return selectiveMiddlewareProgram(value, taskIndex);
  if (unit.order === 3 && lessonIndex === 2) return errorMiddlewareProgram(value);
  if (unit.order === 4 && lessonIndex === 0) return routerProgram(path, value);
  if (unit.order === 4 && lessonIndex === 1) return layersProgram(value);
  if (unit.order === 4 && lessonIndex === 3) return paginatedProgram(path);
  if (unit.order === 6 && lessonIndex === 0) return hardeningProgram(value, path);
  if (unit.order === 6 && lessonIndex === 2) return jwtProgram(value, path);
  if (unit.order === 6 && lessonIndex === 3) return rbacRateProgram(value, path);
  if (unit.order === 7 && lessonIndex === 1) return observabilityProgram(value);
  return expressProgram(path, method, value, unit.order === 3 ? 'middleware' : unit.order === 4 ? 'validation' : 'echo');
}

function observabilityProgram(value: string): { code: string; output: string } {
  return { code: `const express = require('express');\nconst { randomBytes } = require('node:crypto');\nconst app = express(); const logs = [];\napp.use((req, res, next) => { const requestId = randomBytes(8).toString('hex'); res.set('X-Request-Id', requestId); req.requestId = requestId; logs.push({ event: 'request', requestId, method: req.method, path: req.path }); next(); });\napp.get('/health', (req, res) => res.json({ status: 'ok', requestId: req.requestId }));\nasync function main() { const server = await new Promise((resolve) => { const instance = app.listen(0, '127.0.0.1', () => resolve(instance)); }); try { const address = server.address(); const response = await fetch(\`http://127.0.0.1:\${address.port}/health\`); const body = await response.json(); console.log(JSON.stringify({ status: body.status, logEvent: logs[0].event, method: logs[0].method, requestIdLength: response.headers.get('x-request-id').length })); } finally { await new Promise((resolve) => server.close(resolve)); server.closeAllConnections?.(); } }\nmain().catch((error) => { console.error(error); process.exitCode = 1; });`, output: JSON.stringify({ status: 'ok', logEvent: 'request', method: 'GET', requestIdLength: 16 }) };
}

function testProgram(path: string, value: string, method: string): { code: string; output: string } {
  const program = expressProgram(path, method, value, 'echo');
  const withoutOutput = program.code.replace('console.log(JSON.stringify(await response.json()));', `const assert = require('node:assert/strict');\n    const result = await response.json();\n    assert.equal(result.value, ${JSON.stringify(value)});\n    assert.equal(response.status, 200);\n    console.log('prueba-ok: ' + result.value);`);
  return { code: withoutOutput, output: `prueba-ok: ${value}` };
}

function makeExample(unit: UnitSpec, lessonIndex: number, exampleIndex: number, lesson: LessonSpec): LessonExample {
  const val = outputFor(accents[(lessonIndex + exampleIndex) % accents.length], exampleIndex);
  const isNode = unit.order === 1;
  const path = `/lesson/${unit.order}/${lessonIndex + 1}/${exampleIndex + 1}`;
  const method = ['GET', 'POST', 'PUT', 'DELETE'][(lessonIndex + exampleIndex) % 4];
  const program = isNode ? nodeProgram(lesson.focus, val, exampleIndex)
    : unit.order === 5 ? [repositoryProgram(val), atomicJsonProgram(val), parameterizedQueryProgram(val)][lessonIndex]
    : unit.order === 6 ? [hardeningProgram(val, path), passwordHashProgram(val), jwtProgram(val, path), rbacRateProgram(val, path)][lessonIndex]
    : unit.order === 7 ? lessonIndex === 1 ? observabilityProgram(val) : testProgram(path, val, method)
    : expressForLesson(unit, lessonIndex, path, method, val, exampleIndex);
  return { id: `express-u${unit.order}-l${lessonIndex + 1}-example-${exampleIndex + 1}`, title: `DemostraciÃ³n ${exampleIndex + 1}: ${lesson.focus}`, explanation: `El ejemplo ejecuta una operaciÃ³n real relacionada con ${lesson.focus}; el resultado procede del valor procesado y no de una salida simulada.`, code: program.code, expectedOutput: program.output };
}

function makeExercise(unit: UnitSpec, lessonIndex: number, taskIndex: number, lesson: LessonSpec): LessonExerciseSeed {
  const val = outputFor(accents[(lessonIndex + taskIndex + unit.order) % accents.length], taskIndex);
  const isNode = unit.order === 1;
  const method = ['GET', 'POST', 'PUT', 'DELETE'][(lessonIndex + taskIndex) % 4];
  const mode = unit.order === 3 ? 'middleware' : unit.order === 4 ? 'validation' : unit.order === 6 ? 'status' : 'echo';
  const path = `/practice/${unit.order}/${lessonIndex + 1}/${taskIndex + 1}`;
  const program = isNode ? nodeProgram(lesson.focus, val, taskIndex)
    : unit.order === 5 ? [repositoryProgram(val), atomicJsonProgram(val), parameterizedQueryProgram(val)][lessonIndex]
    : unit.order === 6 ? [hardeningProgram(val, path), passwordHashProgram(val), jwtProgram(val, path), rbacRateProgram(val, path)][lessonIndex]
    : unit.order === 7 ? lessonIndex === 1 ? observabilityProgram(val) : testProgram(path, val, method)
    : expressForLesson(unit, lessonIndex, path, method, val, taskIndex);
  const initialCode = isNode
    ? `// Implementa ${lesson.focus} y procesa el valor ${JSON.stringify(val)}.`
    : unit.order === 5 && lessonIndex === 0 ? `const records = new Map();\n// Implementa create, findBySlug y rename con copias para proteger el estado.`
    : unit.order === 5 && lessonIndex === 1 ? `const fs = require('node:fs/promises');\nconst path = require('node:path');\n// Escribe records.json.tmp, renómbralo y limpia ambos archivos en finally.`
    : unit.order === 5 ? `const rows = [{ id: 1, email: ${JSON.stringify(val)} }];\n// Implementa query(sqlTemplate, params) con marcadores posicionales $1, $2.`
    : unit.order === 6 && lessonIndex === 1 ? `const { randomBytes, scryptSync, timingSafeEqual } = require('node:crypto');\n// Implementa hashPassword y verifyPassword con salt aleatoria.`
    : unit.order === 6 ? `const express = require('express');\nconst app = express();\n// Implementa ${lesson.focus}; prueba la ruta ${path} localmente.`
    : unit.order === 7 && lessonIndex === 1 ? `const express = require('express');\nconst app = express();\n// Añade X-Request-Id y GET /health.`
    : `const express = require('express');\nconst app = express();\n// Implementa ${lesson.focus}; prueba ${method} ${path} en un servidor efímero.`;
  const hint = unit.order === 5 && lessonIndex === 0 ? 'Usa Map.has antes de insertar para hacer create idempotente; devuelve copias y ordena la colección.'
    : unit.order === 5 && lessonIndex === 1 ? 'Escribe JSON al archivo temporal, renómbralo en la misma carpeta y elimina temporal y destino en finally.'
    : unit.order === 5 ? 'Conserva la plantilla SQL estática; vincula los valores en params y comprueba que los placeholders coincidan.'
    : unit.order === 6 && lessonIndex === 0 ? 'Desactiva x-powered-by, limita express.json y responde con un error genérico sin enviar err.stack.'
    : unit.order === 6 && lessonIndex === 1 ? 'Genera salt con randomBytes, deriva con scryptSync y verifica longitud antes de timingSafeEqual.'
    : unit.order === 6 && lessonIndex === 2 ? 'Firma header.payload con HMAC SHA-256, compara firmas en tiempo constante y comprueba exp antes de aceptar Bearer.'
    : unit.order === 6 && lessonIndex === 3 ? 'Mantén el contador por identidad con reloj inyectado; devuelve 429 al superar el máximo y 403 si falta el rol.'
    : unit.order === 4 && lessonIndex === 3 ? 'Filtra antes de ordenar; ordena una copia con desempate por id, limita page/limit y calcula total antes del slice.'
    : unit.order === 4 && lessonIndex === 1 ? 'Mantén req/res en controller; service depende de repo e implementa la regla de duplicados.'
    : unit.order === 2 && lessonIndex === 1 ? 'Lee el segmento dinámico desde req.params y el criterio de búsqueda desde req.query.'
    : `Implementa ${lesson.focus} en la capa señalada y verifica su resultado.`;
  return {
    id: `exp-u${unit.order}-l${lessonIndex + 1}-ex${taskIndex + 1}`,
    title: `Reto ${taskIndex + 1}: ${lesson.focus}`,
    prompt: `Implementa una operaciÃ³n ejecutable que aplique ${lesson.focus} al caso indicado y produzca exactamente ${JSON.stringify(program.output)}. Conserva el procesamiento funcional; no escribas el resultado directamente.`,
    hint,
    initialCode,
    expectedOutput: program.output,
    referenceSolution: program.code,
    mustContain: isNode
      ? [lesson.focus.includes('EventEmitter') ? 'EventEmitter' : lesson.focus.includes('Buffer') ? 'Buffer' : lesson.focus.includes('archivos') ? 'node:fs/promises' : 'node:http']
      : unit.order === 5 ? [['new Map'], ['fs.rename', 'records.json'], ['$1', 'params']][lessonIndex]
      : unit.order === 6 ? [['express.json', 'x-powered-by'], ['scryptSync', 'timingSafeEqual'], ['createHmac', 'Bearer'], ['rateLimit', 'requireRole']][lessonIndex]
      : unit.order === 4 && lessonIndex === 0 ? ['express.Router', '/api/v1']
      : unit.order === 4 && lessonIndex === 1 ? ['repo', 'service', 'controller']
      : unit.order === 4 && lessonIndex === 3 ? ['req.query', 'totalPages', '.sort(']
      : unit.order === 2 && lessonIndex === 1 ? ['req.params', 'req.query']
      : unit.order === 2 && lessonIndex === 2 ? ['res.status(', ".set('X-Mode'"]
      : unit.order === 4 && lessonIndex === 2 ? ["typeof value", 'value_required']
      : unit.order === 3 && lessonIndex === 1 ? ['res.locals', 'next()']
      : unit.order === 3 && lessonIndex === 2 ? ['next', 'internal_error']
      : unit.order === 7 && lessonIndex === 1 ? ['X-Request-Id', '/health', 'JSON.stringify']
      : ['express', "'127.0.0.1'", 'listen(0'],
    mustNotContain: ['npm install', 'https://'],
  };
}

const theoryQuestionBank: Record<number, Array<{ prompt: string; correct: string; distractors: [string, string, string]; explanation: string }>> = {
  1: [
    { prompt: 'Â¿QuÃ© modelo permite a Node atender I/O sin bloquear el hilo principal?', correct: 'Bucle de eventos y operaciones asÃ­ncronas', distractors: ['Un hilo dedicado por peticiÃ³n', 'Una espera ocupada en JavaScript', 'Un proceso nuevo por callback'], explanation: 'El event loop coordina callbacks mientras las operaciones de I/O esperan fuera del hilo JavaScript.' },
    { prompt: 'Â¿QuÃ© representa `process.argv`?', correct: 'Los argumentos de lÃ­nea de comandos', distractors: ['Los eventos del servidor HTTP', 'El contenido de stdin Ãºnicamente', 'Los mÃ³dulos instalados'], explanation: '`process.argv` expone el ejecutable, el script y sus argumentos.' },
    { prompt: 'Â¿CÃ³mo se emite un evento de una instancia `EventEmitter`?', correct: 'Con `emit(nombre, ...valores)`', distractors: ['Con `dispatch()` global', 'Con `await event()`', 'Con `process.exit()`'], explanation: '`emit` invoca listeners registrados para ese nombre.' },
    { prompt: 'Â¿QuÃ© ventaja aporta `pipeline` frente a encadenar streams manualmente?', correct: 'Propaga errores y finalizaciÃ³n de la tuberÃ­a', distractors: ['Convierte todo el flujo en JSON', 'Abre un puerto automÃ¡ticamente', 'Hace sÃ­ncrona la lectura'], explanation: '`pipeline` coordina streams y propaga errores y cierre.' },
    { prompt: 'Â¿QuÃ© modo de `fs/promises` evita reemplazar un archivo existente al crearlo?', correct: 'La bandera `wx` de escritura exclusiva', distractors: ['La opciÃ³n `append`', 'La codificaciÃ³n `binary`', 'El mÃ©todo `stat`'], explanation: '`wx` falla si el archivo ya existe.' },
    { prompt: 'Â¿QuÃ© se debe hacer con un servidor HTTP usado por una prueba?', correct: 'Escuchar en loopback con puerto 0 y cerrarlo en `finally`', distractors: ['Usar un puerto fijo y dejarlo activo', 'Escuchar en todas las interfaces', 'Pedir un puerto remoto'], explanation: 'Puerto efÃ­mero y cierre explÃ­cito aÃ­slan la prueba.' },
  ],
  2: [
    { prompt: 'Â¿QuÃ© devuelve normalmente `res.json(obj)` en Express?', correct: 'EnvÃ­a JSON y establece el tipo de contenido', distractors: ['Solo serializa sin responder', 'Cierra el proceso Node', 'Registra una ruta nueva'], explanation: '`res.json` serializa y envÃ­a la respuesta.' },
    { prompt: 'Â¿De dÃ³nde se lee `/items/:id` dentro del handler?', correct: '`req.params.id`', distractors: ['`req.query.id`', '`req.body.id` siempre', '`res.locals.id`'], explanation: 'Los segmentos nombrados de ruta estÃ¡n en `req.params`.' },
    { prompt: 'Â¿QuÃ© estado suele indicar que un recurso se creÃ³ correctamente?', correct: '201 Created', distractors: ['204 No Content con cuerpo', '302 Found', '500 Internal Server Error'], explanation: '`201` comunica creaciÃ³n satisfactoria.' },
    { prompt: 'Â¿QuÃ© middleware habilita el anÃ¡lisis de cuerpos JSON?', correct: '`express.json()` antes de la ruta', distractors: ['`express.router()`', '`res.json()` al final', '`req.parse()`'], explanation: 'El parser debe preceder al handler que consulta `req.body`.' },
    { prompt: 'Â¿QuÃ© semÃ¡ntica se espera de `PUT` en un recurso identificado?', correct: 'Reemplazar o actualizar la representaciÃ³n del recurso', distractors: ['Crear una sesiÃ³n TCP', 'Consultar sin efectos', 'Borrar toda la colecciÃ³n'], explanation: '`PUT` expresa actualizaciÃ³n/reemplazo idempotente del recurso.' },
    { prompt: 'Â¿Para quÃ© sirve `res.set(name, value)`?', correct: 'AÃ±adir una cabecera HTTP a la respuesta', distractors: ['Leer un parÃ¡metro de consulta', 'Validar el JSON de entrada', 'Registrar middleware'], explanation: '`res.set` establece cabeceras antes de enviar.' },
  ],
  3: [
    { prompt: 'Â¿CÃ³mo continÃºa un middleware Express sin responder?', correct: 'Llama `next()`', distractors: ['Devuelve `true`', 'Llama `res.next()`', 'Invoca `app.listen()`'], explanation: '`next()` cede el control al siguiente middleware.' },
    { prompt: 'Â¿DÃ³nde puede un middleware guardar contexto por peticiÃ³n para otro handler?', correct: 'En `res.locals`', distractors: ['En `process.env`', 'En `app.locals` por peticiÃ³n', 'En `req.query`'], explanation: '`res.locals` vive durante la peticiÃ³n/respuesta.' },
    { prompt: 'Â¿CÃ³mo se reconoce el manejador central de errores de Express?', correct: 'Tiene cuatro parÃ¡metros: `(err, req, res, next)`', distractors: ['Tiene un parÃ¡metro', 'Se registra con `app.error`', 'Debe ser una promesa global'], explanation: 'La firma de cuatro argumentos identifica error middleware.' },
    { prompt: 'Â¿QuÃ© hace `next(err)`?', correct: 'Transfiere el control a la cadena de errores', distractors: ['EnvÃ­a un JSON automÃ¡ticamente', 'Reinicia el servidor', 'Ignora el error'], explanation: 'Express omite handlers normales y busca error middleware.' },
    { prompt: 'Â¿QuÃ© debe evitar una respuesta de error en producciÃ³n?', correct: 'Exponer stack traces y detalles internos', distractors: ['Un cÃ³digo HTTP apropiado', 'Un identificador de peticiÃ³n', 'Un mensaje estable'], explanation: 'Los detalles internos se registran, no se revelan al cliente.' },
  ],
  4: [
    { prompt: 'Â¿QuÃ© permite `express.Router()`?', correct: 'Agrupar rutas y middleware en un router montable', distractors: ['Abrir una base de datos', 'Crear un stream de salida', 'Reemplazar el event loop'], explanation: 'Los routers encapsulan mÃ³dulos de rutas.' },
    { prompt: 'Â¿QuÃ© beneficio aporta separar servicio y repositorio?', correct: 'AÃ­sla reglas de negocio del mecanismo de persistencia', distractors: ['Hace pÃºblica la base de datos', 'Evita validar entradas', 'Elimina las pruebas'], explanation: 'Cada capa tiene una responsabilidad y contrato claro.' },
    { prompt: 'Â¿QuÃ© validaciÃ³n debe hacerse antes de usar un payload?', correct: 'Comprobar tipos, campos permitidos y rangos esperados', distractors: ['Confiar en que JSON implica validez', 'Aceptar cualquier propiedad', 'Convertir todo silenciosamente'], explanation: 'JSON solo garantiza sintaxis, no el contrato de dominio.' },
    { prompt: 'Â¿Por quÃ© ordenar antes de paginar?', correct: 'Para que las pÃ¡ginas sean deterministas entre solicitudes', distractors: ['Para reducir el tamaÃ±o de los IDs', 'Para evitar cÃ³digos de estado', 'Para convertir GET en POST'], explanation: 'Orden estable evita que elementos salten de pÃ¡gina.' },
    { prompt: 'Â¿QuÃ© evita un lÃ­mite mÃ¡ximo de tamaÃ±o de pÃ¡gina?', correct: 'Solicitudes costosas sin lÃ­mite de recursos', distractors: ['La necesidad de ordenar', 'La validaciÃ³n de IDs', 'La codificaciÃ³n UTF-8'], explanation: 'El servidor debe acotar el trabajo solicitado.' },
    { prompt: 'Â¿QuÃ© significa versionar una ruta como `/api/v1`?', correct: 'Mantener un contrato identificable para cambios de API', distractors: ['Exponer la versiÃ³n de Node', 'Habilitar HTTPS automÃ¡ticamente', 'Guardar una copia en disco'], explanation: 'El segmento permite evolucionar contratos de forma explÃ­cita.' },
  ],
  5: [
    { prompt: 'Â¿QuÃ© estructura permite buscar un registro por clave con acceso directo?', correct: '`Map`', distractors: ['Una cadena JSON', 'Un `Readable`', 'Un encabezado HTTP'], explanation: '`Map` ofrece operaciones por clave y conserva el vÃ­nculo clave-valor.' },
    { prompt: 'Â¿QuÃ© hace una escritura atÃ³mica tÃ­pica en JSON?', correct: 'Escribe un archivo temporal y luego lo renombra', distractors: ['AÃ±ade bytes al archivo mientras se lee', 'Guarda primero en una URL externa', 'Reescribe el proceso'], explanation: 'El renombrado evita dejar el destino parcialmente escrito.' },
    { prompt: 'Â¿CÃ³mo se protege un valor en una consulta SQL?', correct: 'Con parÃ¡metros enlazados, separados del texto SQL', distractors: ['ConcatenÃ¡ndolo entre comillas', 'CodificÃ¡ndolo en Base64', 'Eliminando espacios'], explanation: 'Los parÃ¡metros evitan interpretar datos como sintaxis SQL.' },
    { prompt: 'Â¿QuÃ© significa que una operaciÃ³n de creaciÃ³n sea idempotente por clave?', correct: 'Repetirla no crea duplicados inesperados', distractors: ['Siempre genera otra clave', 'Borra los registros previos', 'No devuelve resultado'], explanation: 'La clave Ãºnica permite reconocer una repeticiÃ³n.' },
    { prompt: 'Â¿Por quÃ© devolver una colecciÃ³n ordenada desde un repositorio?', correct: 'Para que resultados y pruebas sean deterministas', distractors: ['Para ocultar campos', 'Para evitar usar Map', 'Para cifrar los elementos'], explanation: 'Un orden explÃ­cito evita depender del orden accidental.' },
  ],
  6: [
    { prompt: 'Â¿QuÃ© reduce `express.json({ limit })`?', correct: 'El tamaÃ±o mÃ¡ximo de cuerpo que el parser acepta', distractors: ['El tiempo de vida de la sesiÃ³n', 'El nÃºmero de rutas', 'La longitud de respuesta'], explanation: 'Un lÃ­mite previene cuerpos excesivos.' },
    { prompt: 'Â¿QuÃ© compara `timingSafeEqual`?', correct: 'Buffers de longitud igual con comparaciÃ³n de tiempo constante', distractors: ['Dos rutas Express', 'Hashes sin decodificar cualquier longitud', 'Dos objetos JSON'], explanation: 'Se usa para comparar secretos evitando filtraciones temporales.' },
    { prompt: 'Â¿QuÃ© garantiza la firma HMAC de un token?', correct: 'Integridad verificable con un secreto compartido', distractors: ['Cifrado del contenido', 'Identidad sin clave', 'RevocaciÃ³n automÃ¡tica'], explanation: 'HMAC autentica contenido pero no lo cifra.' },
    { prompt: 'Â¿QuÃ© debe verificar un middleware Bearer antes de confiar en claims?', correct: 'Formato, firma y expiraciÃ³n', distractors: ['Solo que exista el header', 'Que el token sea JSON legible', 'Que el cliente use GET'], explanation: 'Claims sin firma vÃ¡lida no son confiables.' },
    { prompt: 'Â¿QuÃ© comprueba RBAC?', correct: 'Si el rol del actor permite la acciÃ³n solicitada', distractors: ['Si la ruta tiene un parÃ¡metro', 'Si el body es menor de 1 KB', 'Si la base estÃ¡ ordenada'], explanation: 'RBAC autoriza acciones segÃºn roles.' },
    { prompt: 'Â¿QuÃ© polÃ­tica hace determinista un limitador en memoria?', correct: 'Ventana y contador explÃ­citos por identificador', distractors: ['Temporizadores aleatorios', 'Bloquear el event loop', 'Compartir un contador global sin clave'], explanation: 'La clave, ventana y mÃ¡ximo definen el resultado reproducible.' },
  ],
  7: [
    { prompt: 'Â¿QuÃ© aporta `node:assert/strict` en una prueba de API?', correct: 'Aserciones que fallan cuando el resultado no cumple el contrato', distractors: ['Un servidor pÃºblico permanente', 'Una base SQL automÃ¡tica', 'Un reemplazo para fetch'], explanation: 'Las aserciones convierten el contrato esperado en una verificaciÃ³n ejecutable.' },
    { prompt: 'Â¿Por quÃ© usar puerto 0 en pruebas locales?', correct: 'El sistema asigna un puerto libre', distractors: ['Fuerza el puerto 80', 'Evita cerrar el listener', 'Hace pÃºblica la interfaz'], explanation: 'Puerto 0 reduce colisiones entre ejecuciones.' },
    { prompt: 'Â¿QuÃ© aporta `X-Request-Id`?', correct: 'Correlacionar logs y respuesta de una peticiÃ³n', distractors: ['Autenticar al usuario por sÃ­ solo', 'Cifrar el body', 'Indicar el puerto de escucha'], explanation: 'El ID de peticiÃ³n ayuda a rastrear una solicitud.' },
    { prompt: 'Â¿QuÃ© debe devolver `/health` en una comprobaciÃ³n simple?', correct: 'Un estado estable que indique que el proceso responde', distractors: ['Secretos del entorno', 'Un stack trace', 'Todo el contenido de la base'], explanation: 'Health checks deben ser pequeÃ±os y no revelar secretos.' },
    { prompt: 'Â¿QuÃ© debe comprobar una prueba de integraciÃ³n ademÃ¡s del body?', correct: 'Estado HTTP y cabeceras relevantes', distractors: ['El color del editor', 'El hostname externo', 'El nÃºmero de lÃ­nea del handler'], explanation: 'El contrato HTTP incluye estado y metadatos.' },
    { prompt: 'Â¿QuÃ© garantiza el cierre de servidor en `finally`?', correct: 'Limpieza incluso cuando la peticiÃ³n o una aserciÃ³n falla', distractors: ['Que la respuesta siempre sea 200', 'Que el puerto sea fijo', 'Que no existan errores'], explanation: '`finally` se ejecuta tanto en Ã©xito como en error.' },
  ],
};

function makeQuestion(unit: UnitSpec, index: number): ExamTheoryQuestionSeed {
  const item = theoryQuestionBank[unit.order][index % theoryQuestionBank[unit.order].length];
  const correctIndex = index % 4;
  const options = [...item.distractors];
  options.splice(correctIndex, 0, item.correct);
  return { id: `express-u${unit.order}-q${index + 1}`, prompt: item.prompt, options, correctIndex, explanation: item.explanation };
}

function makeExamTask(unit: UnitSpec, index: number): ExamPracticalTaskSeed {
  const lesson = unit.lessons[index % unit.lessons.length];
  const task = makeExercise(unit, index % unit.lessons.length, index % 4, lesson);
  return { id: `express-u${unit.order}-practical-${index + 1}`, title: task.title, prompt: task.prompt, hint: task.hint, initialCode: task.initialCode, expectedOutput: task.expectedOutput, referenceSolution: task.referenceSolution, mustContain: task.mustContain, mustNotContain: task.mustNotContain };
}

export function createUnit(spec: UnitSpec): SectionSeed {
  const lessons: LessonSeed[] = spec.lessons.map((lesson, lessonIndex) => ({
    title: lesson.title,
    type: lessonIndex === 0 ? LessonType.INTRO : LessonType.EXERCISE_GUIDED,
    xpReward: lesson.xp,
    content: {
      context: `Los servicios backend necesitan que ${lesson.focus} se aplique de forma verificable a entradas y respuestas concretas.`,
      theory: `## ${lesson.focus}\n\nEn Node.js y Express, ${lesson.focus} forma parte de un contrato que debe poder observarse en ejecuciÃ³n. MantÃ©n las operaciones asÃ­ncronas fuera del bloqueo del event loop, valida datos en los lÃ­mites y expresa resultados con tipos y estados HTTP explÃ­citos.\n\nEn esta lecciÃ³n implementarÃ¡s una operaciÃ³n pequeÃ±a, enviarÃ¡s una peticiÃ³n local y comprobarÃ¡s el resultado. Las referencias calculan la respuesta usando la API estudiada; nunca escuchan fuera de loopback ni conservan el servidor despuÃ©s de la prueba.`,
      comparison: 'Comprueba tipos y lÃ­mites antes de procesar entrada no confiable. Evita compartir estado mutable entre peticiones, concatenar valores en consultas, exponer detalles internos o depender del orden accidental de una colecciÃ³n.',
      instructions: `Implementa una operaciÃ³n funcional relacionada con ${lesson.focus}, ejecuta el caso del editor y conserva el resultado exacto esperado.`,
      initialCode: `// Practica: ${lesson.focus}\n// Implementa la operaciÃ³n y comprueba su resultado.`,
      examples: [makeExample(spec, lessonIndex, 0, lesson), makeExample(spec, lessonIndex, 1, lesson)],
      exercises: [0, 1, 2, 3].map((i) => makeExercise(spec, lessonIndex, i, lesson)),
    },
  }));
  return {
    concept: { slug: spec.slug, title: spec.title, description: spec.description, orderIndex: spec.order },
    lessons,
    exam: {
      title: `Examen: ${spec.title}`,
      description: `EvalÃºa conceptos y resuelve retos ejecutables de ${spec.title}.`,
      passingScore: 70,
      xpReward: spec.examXp,
      theoryQuestions: Array.from({ length: spec.examQuestions }, (_, i) => makeQuestion(spec, i)),
      practicalTasks: Array.from({ length: spec.examTasks }, (_, i) => makeExamTask(spec, i)),
    },
  };
}
