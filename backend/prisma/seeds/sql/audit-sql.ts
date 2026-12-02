import type { LessonContent, SectionSeed } from '../types';
import { getSqlSeed } from '../sql';

const allowedRelations = new Set([
  'actor', 'address', 'category', 'city', 'country', 'customer', 'film',
  'film_actor', 'film_category', 'inventory', 'language', 'payment', 'rental', 'staff', 'store',
]);
function referencedRelations(query: string): string[] {
  const relations: string[] = [];
  const stack: boolean[] = [];
  let quote: string | null = null;
  for (let i = 0; i < query.length;) {
    const char = query[i];
    if (quote) {
      if (char === quote && query[i + 1] === quote) { i += 2; continue; }
      if (char === quote) quote = null;
      i += 1;
      continue;
    }
    if (char === "'" || char === '"') { quote = char; i += 1; continue; }
    if (char === '-' && query[i + 1] === '-') {
      const end = query.indexOf('\n', i + 2);
      i = end < 0 ? query.length : end + 1;
      continue;
    }
    if (char === '(') { stack.push(false); i += 1; continue; }
    if (char === ')') { stack.pop(); i += 1; continue; }
    const word = query.slice(i).match(/^[a-z_][\w]*/i)?.[0];
    if (!word) { i += 1; continue; }
    const upper = word.toUpperCase();
    if (upper === 'SELECT' && stack.length) stack[stack.length - 1] = true;
    if ((upper === 'FROM' || upper === 'JOIN') && (!stack.length || stack[stack.length - 1])) {
      const after = query.slice(i + word.length).match(/^\s+(?:LATERAL\s+)?([a-z_][\w]*)/i)?.[1];
      if (after) relations.push(after.toLowerCase());
    }
    i += word.length;
  }
  return relations;
}
async function main() {
const seed = await getSqlSeed(null as never);
const issues: string[] = [];
const snippets: Array<{ label: string; code: string }> = [];
for (let unitIndex = 0; unitIndex < seed.sections.length; unitIndex += 1) {
  const section = seed.sections[unitIndex];
  section.lessons.forEach((lesson, lessonIndex) => {
    const content = lesson.content as LessonContent;
    (content.examples ?? []).forEach((example, index) => snippets.push({ label: `U${unitIndex + 1}-L${lessonIndex + 1}-example-${index + 1}`, code: example.code }));
    (content.exercises ?? []).forEach((exercise, index) => snippets.push({ label: `U${unitIndex + 1}-L${lessonIndex + 1}-exercise-${index + 1}`, code: exercise.referenceSolution }));
  });
  section.exam?.practicalTasks.forEach((task, index) => snippets.push({ label: `U${unitIndex + 1}-exam-${index + 1}`, code: task.referenceSolution }));
}

for (const { label, code } of snippets) {
  const uncommented = code.replace(/^\s*--.*$/gm, '').trim();
  if (!/^WITH\b|^SELECT\b/i.test(uncommented)) issues.push(`${label}: does not begin with SELECT or WITH`);
  if (/\b(?:INSERT|UPDATE|DELETE|CREATE|DROP|ALTER|TRUNCATE|EXPLAIN|BEGIN|COMMIT|ROLLBACK)\b/i.test(uncommented)) issues.push(`${label}: write/DDL/transaction statement found`);
  const ctes = new Set<string>();
  for (const match of uncommented.matchAll(/(?:\bWITH\s+(?:RECURSIVE\s+)?|,\s*)([a-z_][\w]*)\s+AS\s*\(/gi)) ctes.add(match[1].toLowerCase());
  const refs = referencedRelations(uncommented);
  for (const relation of refs) {
    if (!allowedRelations.has(relation) && !ctes.has(relation) && relation !== 'unnest') issues.push(`${label}: unknown Pagila relation ${relation}`);
  }
  if ((uncommented.match(/;/g) ?? []).length > 1) issues.push(`${label}: multiple SQL statements found`);
}

const lessonCount = seed.sections.reduce((count, section) => count + section.lessons.length, 0);
const examQuestions = seed.sections.reduce((count, section) => count + (section.exam?.theoryQuestions.length ?? 0), 0);
const examTasks = seed.sections.reduce((count, section) => count + (section.exam?.practicalTasks.length ?? 0), 0);
console.log(JSON.stringify({
  units: seed.sections.length,
  lessons: lessonCount,
  examples: snippets.filter(item => item.label.includes('example-')).length,
  exercises: snippets.filter(item => item.label.includes('exercise-')).length,
  examQuestions,
  examTasks,
  runnableSnippets: snippets.length,
  issues: issues.slice(0, 30),
  issueCount: issues.length,
}, null, 2));
if (issues.length > 0) process.exit(1);
}
void main();
