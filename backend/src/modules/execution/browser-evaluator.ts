import type { CssCheckRule, DomCheckRule } from '../../../prisma/seeds/types';
import * as parse5 from 'parse5';
import * as cssTree from 'css-tree';

type BrowserEvaluationInput = {
  language: 'html' | 'css';
  code: string;
  previewHtml?: string;
  domChecks?: DomCheckRule[];
  cssChecks?: CssCheckRule[];
  mustContain?: string[];
  mustNotContain?: string[];
  expectedOutput?: string;
};

type Node = {
  nodeName?: string;
  tagName?: string;
  value?: string;
  attrs?: Array<{ name: string; value: string }>;
  childNodes?: Node[];
  parentNode?: Node;
};

function nodeText(node: Node): string {
  return (node.childNodes ?? []).map((child) => child.nodeName === '#text' ? child.value ?? '' : nodeText(child)).join('');
}

function descendants(root: Node): Node[] {
  const result: Node[] = [];
  const visit = (node: Node) => {
    if (node.tagName) result.push(node);
    for (const child of node.childNodes ?? []) visit(child);
  };
  visit(root);
  return result;
}

function attr(node: Node, key: string): string | undefined {
  return node.attrs?.find((item) => item.name.toLowerCase() === key.toLowerCase())?.value;
}

function matchesSimple(node: Node, selector: string): boolean {
  let rest = selector.trim();
  if (!rest || !node.tagName) return false;
  const tag = rest.match(/^[a-zA-Z][\w-]*|^\*/)?.[0];
  if (tag && tag !== '*' && node.tagName.toLowerCase() !== tag.toLowerCase()) return false;
  if (tag) rest = rest.slice(tag.length);
  const tokens = rest.match(/#[\w-]+|\.[\w-]+|\[[^\]]+\]|:(?:first-child|last-child|nth-child\(\d+\)|not\([^)]*\))/g) ?? [];
  if (tokens.join('') !== rest) return false;
  return tokens.every((token) => {
    if (token.startsWith('#')) return attr(node, 'id') === token.slice(1);
    if (token.startsWith('.')) return (attr(node, 'class') ?? '').split(/\s+/).includes(token.slice(1));
    if (token === ':first-child' || token === ':last-child' || token.startsWith(':nth-child(')) {
      const siblings = (node.parentNode?.childNodes ?? []).filter((child) => Boolean(child.tagName));
      const position = siblings.indexOf(node) + 1;
      if (token === ':first-child') return position === 1;
      if (token === ':last-child') return position === siblings.length;
      return position === Number(token.slice(11, -1));
    }
    if (token.startsWith(':not(')) return !matchesSimple(node, token.slice(5, -1));
    const match = token.match(/^\[\s*([\w:-]+)\s*(?:=\s*["']?([^"'\]]+)["']?)?\s*\]$/);
    return Boolean(match) && (attr(node, match![1]) !== undefined) && (match![2] === undefined || attr(node, match![1]) === match![2]);
  });
}

function splitSelectorAlternatives(selector: string): string[] {
  const alternatives: string[] = [];
  let value = '';
  let bracketDepth = 0;
  let quote = '';
  let escaped = false;
  for (const char of selector) {
    if (quote) {
      value += char;
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = '';
      continue;
    }
    if ((char === '"' || char === "'") && bracketDepth > 0) { quote = char; value += char; continue; }
    if (char === '[') bracketDepth += 1;
    if (char === ']') bracketDepth = Math.max(0, bracketDepth - 1);
    if (char === ',' && bracketDepth === 0) { alternatives.push(value.trim()); value = ''; }
    else value += char;
  }
  if (value.trim()) alternatives.push(value.trim());
  return alternatives;
}

function parseSelectorParts(selector: string): { parts: string[]; combinators: Array<' ' | '>'> } {
  const parts: string[] = [];
  const combinators: Array<' ' | '>'> = [];
  let value = '';
  let pending: ' ' | '>' | null = null;
  let bracketDepth = 0;
  let quote = '';
  let escaped = false;
  const flush = () => {
    const part = value.trim();
    if (!part) return;
    if (parts.length) combinators.push(pending ?? ' ');
    parts.push(part);
    value = '';
    pending = null;
  };
  for (const char of selector) {
    if (quote) {
      value += char;
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = '';
      continue;
    }
    if ((char === '"' || char === "'") && bracketDepth > 0) { quote = char; value += char; continue; }
    if (char === '[') bracketDepth += 1;
    if (char === ']') bracketDepth = Math.max(0, bracketDepth - 1);
    if (bracketDepth === 0 && char === '>') { flush(); pending = '>'; continue; }
    if (bracketDepth === 0 && /\s/.test(char)) { flush(); if (pending === null) pending = ' '; continue; }
    value += char;
  }
  flush();
  return { parts, combinators };
}

function selectorMatches(node: Node, selector: string): boolean {
  const alternatives = splitSelectorAlternatives(selector);
  return alternatives.some((alternative) => {
    const { parts, combinators } = parseSelectorParts(alternative);
    if (!parts.length || !matchesSimple(node, parts[parts.length - 1])) return false;
    let current: Node | undefined = node;
    for (let index = parts.length - 2; index >= 0; index -= 1) {
      const comb = combinators[index]?.includes('>') ? '>' : ' ';
      current = current?.parentNode;
      if (comb === '>') {
        if (!current || !matchesSimple(current, parts[index])) return false;
      } else {
        while (current && !matchesSimple(current, parts[index])) current = current.parentNode;
        if (!current) return false;
      }
    }
    return true;
  });
}

function evaluateDomChecks(nodes: Node[], checks: DomCheckRule[]): string[] {
  const failures: string[] = [];
  for (const check of checks) {
    const found = nodes.filter((node) => selectorMatches(node, check.selector));
    const min = check.minCount ?? (check.maxCount === undefined ? 1 : 0);
    if (found.length < min) failures.push(`Se esperaba ${min} o más coincidencias para ${check.selector}; hay ${found.length}.`);
    if (check.maxCount !== undefined && found.length > check.maxCount) failures.push(`Se esperaba como máximo ${check.maxCount} coincidencias para ${check.selector}; hay ${found.length}.`);
    if (check.textIncludes && !found.some((node) => nodeText(node).includes(check.textIncludes!))) failures.push(`Falta el texto requerido en ${check.selector}.`);
    for (const [name, value] of Object.entries(check.attr ?? {})) {
      if (!found.some((node) => value === null ? attr(node, name) !== undefined : attr(node, name) === value)) failures.push(`Falta el atributo ${name} requerido en ${check.selector}.`);
    }
    for (const [name, value] of Object.entries(check.attrIncludes ?? {})) {
      if (!found.some((node) => (attr(node, name) ?? '').includes(value))) failures.push(`El atributo ${name} de ${check.selector} no contiene el valor requerido.`);
    }
  }
  return failures;
}

function hasBalancedBraces(source: string): boolean {
  let depth = 0;
  let quote = '';
  let comment = false;
  let escaped = false;
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    const next = source[index + 1];
    if (comment) {
      if (char === '*' && next === '/') { comment = false; index += 1; }
      continue;
    }
    if (quote) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = '';
      continue;
    }
    if (char === '/' && next === '*') { comment = true; index += 1; continue; }
    if (char === '"' || char === "'") { quote = char; continue; }
    if (char === '{') depth += 1;
    if (char === '}') { depth -= 1; if (depth < 0) return false; }
  }
  return depth === 0 && !quote && !comment;
}

function normalizeCssValue(source: string): string {
  return source.toLowerCase().replace(/\s*,\s*/g, ',').replace(/\s*\/\s*/g, '/');
}

function normalizeCssSelector(source: string): string {
  return source.toLowerCase().replace(/\s*([>+~,])\s*/g, '$1').trim();
}

function normalizeCssCondition(source: string): string {
  return source.toLowerCase().replace(/\s*:\s*/g, ':').replace(/\s*,\s*/g, ',').trim();
}

export async function evaluateBrowserCode(input: BrowserEvaluationInput): Promise<{
  status: 'SUCCESS' | 'ERROR'; output: string; error?: string; correct: boolean; feedback: string;
}> {
  const fail = (message: string) => ({ status: 'ERROR' as const, output: '', error: message, correct: false, feedback: message });
  const rubricFailures: string[] = [];
  const sourceWithoutComments = input.language === 'html'
    ? input.code.replace(/<!--[\s\S]*?-->/g, '')
    : input.code.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const token of input.mustContain ?? []) if (!sourceWithoutComments.includes(token)) rubricFailures.push(`Falta el contenido requerido: ${token}.`);
  for (const token of input.mustNotContain ?? []) if (sourceWithoutComments.includes(token)) rubricFailures.push(`El contenido no puede incluir: ${token}.`);

  if (input.language === 'html') {
    const document = parse5.parse(input.code) as unknown as Node;
    const nodes = descendants(document);
    const safetyFailures: string[] = [];
    for (const node of nodes) {
      if (node.tagName === 'script' && attr(node, 'type')?.toLowerCase() !== 'application/ld+json') safetyFailures.push('No se permite ejecutar etiquetas <script>.');
      for (const item of node.attrs ?? []) {
        if (/^on/i.test(item.name)) safetyFailures.push(`No se permiten eventos inline (${item.name}).`);
        if (['href', 'src', 'action', 'formaction'].includes(item.name.toLowerCase()) && /^\s*javascript\s*:/i.test(item.value)) safetyFailures.push(`No se permite una URL javascript: en ${item.name}.`);
      }
    }
    if (safetyFailures.length) return fail(safetyFailures.join(' '));
    rubricFailures.push(...evaluateDomChecks(nodes, input.domChecks ?? []));
    const output = `HTML válido: ${nodes.length} elementos detectados.`;
    return rubricFailures.length
      ? { status: 'SUCCESS', output, correct: false, feedback: rubricFailures.join(' ') }
      : { status: 'SUCCESS', output, correct: true, feedback: 'El HTML pasó las comprobaciones.' };
  }

  if (/javascript\s*:|expression\s*\(/i.test(input.code)) return fail('El CSS incluye una construcción no permitida.');
  if (!hasBalancedBraces(input.code)) return fail('Sintaxis CSS inválida: bloques sin cerrar o delimitadores desbalanceados.');
  const parseErrors: string[] = [];
  let ast: any;
  try {
    ast = cssTree.parse(input.code, { onParseError: (error: Error) => parseErrors.push(error.message) });
  } catch (error) {
    return fail(error instanceof Error ? error.message : 'Sintaxis CSS inválida.');
  }
  if (parseErrors.length) return fail(`Sintaxis CSS inválida: ${parseErrors[0]}`);
  const declarations: Array<{ property: string; value: string; selector: string; media: string; keyframes: string }> = [];
  let rules = 0;
  const walk = (node: any, context = { selector: '', media: '', keyframes: '' }) => {
    if (!node) return;
    if (node.type === 'Rule') {
      rules += 1;
      const next = { ...context, selector: cssTree.generate(node.prelude) };
      node.block?.children?.forEach((child: any) => walk(child, next));
      return;
    }
    if (node.type === 'Atrule') {
      const prelude = node.prelude ? cssTree.generate(node.prelude) : '';
      const next = { ...context,
        media: node.name.toLowerCase() === 'media' ? prelude : context.media,
        keyframes: /keyframes$/i.test(node.name) ? prelude : context.keyframes,
      };
      node.block?.children?.forEach((child: any) => walk(child, next));
      return;
    }
    if (node.type === 'Declaration') declarations.push({ property: node.property, value: cssTree.generate(node.value), ...context });
    node.children?.forEach?.((child: any) => walk(child, context));
  };
  walk(ast);
  for (const check of input.cssChecks ?? []) {
    const hit = declarations.some((item) =>
      item.property.toLowerCase() === check.property.toLowerCase() &&
      (check.selector === undefined || normalizeCssSelector(item.selector).includes(normalizeCssSelector(check.selector))) &&
      (check.valueIncludes === undefined || normalizeCssValue(item.value).includes(normalizeCssValue(check.valueIncludes))) &&
      (check.valueRegex === undefined || new RegExp(check.valueRegex, 'i').test(item.value)) &&
      (check.media === undefined || normalizeCssCondition(item.media).includes(normalizeCssCondition(check.media))) &&
      (check.keyframes === undefined || item.keyframes.toLowerCase().includes(check.keyframes.toLowerCase())),
    );
    if (!hit) rubricFailures.push(`No se encontró ${check.property} con las condiciones requeridas.`);
  }
  const output = `CSS válido: ${rules} reglas y ${declarations.length} declaraciones.`;
  return rubricFailures.length
    ? { status: 'SUCCESS', output, correct: false, feedback: rubricFailures.join(' ') }
    : { status: 'SUCCESS', output, correct: true, feedback: 'El CSS pasó las comprobaciones.' };
}
