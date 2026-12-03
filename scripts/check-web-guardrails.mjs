import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");

const FORBIDDEN_ACCREDITATION_RE =
  /certificado|certificate|diploma|certificaci[oó]n|acredita\s+tu\s+pdf/i;

const TEXT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".css",
  ".md",
  ".mdx",
  ".json",
  ".txt",
  ".html",
]);

function skipCommentOrString(source, index) {
  const ch = source[index];
  const next = source[index + 1];

  if (ch === "/" && next === "/") {
    let i = index + 2;
    while (i < source.length && source[i] !== "\n") i += 1;
    return i;
  }
  if (ch === "/" && next === "*") {
    let i = index + 2;
    while (i < source.length - 1 && !(source[i] === "*" && source[i + 1] === "/")) i += 1;
    return Math.min(i + 2, source.length);
  }
  if (ch === '"' || ch === "'" || ch === "`") {
    let i = index + 1;
    while (i < source.length) {
      if (source[i] === "\\") {
        i += 2;
        continue;
      }
      if (source[i] === ch) {
        return i + 1;
      }
      i += 1;
    }
    return source.length;
  }
  return -1;
}

function findMatchingBrace(source, openBraceIndex) {
  let depth = 0;
  let i = openBraceIndex;
  while (i < source.length) {
    const skipped = skipCommentOrString(source, i);
    if (skipped !== -1) {
      i = skipped;
      continue;
    }
    if (source[i] === "{") depth += 1;
    else if (source[i] === "}") {
      depth -= 1;
      if (depth === 0) return i;
    }
    i += 1;
  }
  throw new Error("Unbalanced braces while parsing i18n copy object.");
}

function extractObjectKeys(objectBody) {
  const keys = [];
  const duplicates = [];
  const seen = new Set();
  let depth = 0;
  let i = 0;
  let expectingKey = true;

  while (i < objectBody.length) {
    const ch = objectBody[i];

    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    const skipped = skipCommentOrString(objectBody, i);
    if (skipped !== -1) {
      if (depth === 0 && expectingKey && (ch === '"' || ch === "'")) {
        const rawKey = objectBody.slice(i + 1, skipped - 1);
        let j = skipped;
        while (j < objectBody.length && /\s/.test(objectBody[j])) j += 1;
        if (objectBody[j] === ":") {
          if (seen.has(rawKey)) duplicates.push(rawKey);
          seen.add(rawKey);
          keys.push(rawKey);
          expectingKey = false;
          i = j + 1;
          continue;
        }
      }
      i = skipped;
      continue;
    }

    if (depth === 0 && expectingKey && /[A-Za-z_$]/.test(ch)) {
      const match = /^[A-Za-z_$][A-Za-z0-9_$]*/.exec(objectBody.slice(i));
      if (match) {
        let j = i + match[0].length;
        while (j < objectBody.length && /\s/.test(objectBody[j])) j += 1;
        if (objectBody[j] === ":") {
          const key = match[0];
          if (seen.has(key)) duplicates.push(key);
          seen.add(key);
          keys.push(key);
          expectingKey = false;
          i = j + 1;
          continue;
        }
      }
    }

    if (ch === "{" || ch === "[" || ch === "(") {
      depth += 1;
    } else if (ch === "}" || ch === "]" || ch === ")") {
      depth = Math.max(0, depth - 1);
    } else if (ch === "," && depth === 0) {
      expectingKey = true;
    }

    i += 1;
  }

  return { keys, duplicates };
}

function checkNoTailwind(failures) {
  const pkgPath = path.join(repoRoot, "web", "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  for (const field of ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"]) {
    const deps = pkg[field];
    if (!deps || typeof deps !== "object") continue;
    for (const depName of Object.keys(deps)) {
      if (depName === "tailwindcss" || depName.startsWith("@tailwindcss/")) {
        failures.push(`Tailwind CSS dependency forbidden in web/package.json (${field}.${depName}).`);
      }
    }
  }

  const globalsPath = path.join(repoRoot, "web", "app", "globals.css");
  const globalsCss = fs.readFileSync(globalsPath, "utf8");
  if (/@tailwind\b/i.test(globalsCss) || /@import\s+["']tailwindcss/i.test(globalsCss)) {
    failures.push("Tailwind directive or import found in web/app/globals.css.");
  }
}

function checkI18nParity(failures) {
  const i18nPath = path.join(repoRoot, "web", "lib", "i18n.ts");
  const source = fs.readFileSync(i18nPath, "utf8");
  const copyMatch = /\bconst\s+copy\s*=\s*\{/.exec(source);
  if (!copyMatch) {
    failures.push("Could not find `const copy = {` in web/lib/i18n.ts.");
    return null;
  }

  const copyOpenIdx = copyMatch.index + copyMatch[0].length - 1;
  const copyCloseIdx = findMatchingBrace(source, copyOpenIdx);
  const copyBody = source.slice(copyOpenIdx + 1, copyCloseIdx);

  const localeKeys = {};
  for (const locale of ["es", "en"]) {
    const locRegex = new RegExp(`(?:^|[,\\s])${locale}\\s*:\\s*\\{`, "m");
    const locMatch = locRegex.exec(copyBody);
    if (!locMatch) {
      failures.push(`Could not find '${locale}: {' inside copy in web/lib/i18n.ts.`);
      return null;
    }
    const locOpenIdx = locMatch.index + locMatch[0].length - 1;
    const locCloseIdx = findMatchingBrace(copyBody, locOpenIdx);
    const locBody = copyBody.slice(locOpenIdx + 1, locCloseIdx);
    const parsed = extractObjectKeys(locBody);
    if (parsed.duplicates.length > 0) {
      failures.push(`Duplicate i18n keys in '${locale}': ${parsed.duplicates.join(", ")}`);
    }
    localeKeys[locale] = parsed.keys;
  }

  const esSet = new Set(localeKeys.es);
  const enSet = new Set(localeKeys.en);
  const missingInEn = localeKeys.es.filter((k) => !enSet.has(k));
  const missingInEs = localeKeys.en.filter((k) => !esSet.has(k));

  if (missingInEn.length > 0) {
    failures.push(`web/lib/i18n.ts keys missing in 'en': ${missingInEn.join(", ")}`);
  }
  if (missingInEs.length > 0) {
    failures.push(`web/lib/i18n.ts keys missing in 'es': ${missingInEs.join(", ")}`);
  }
  if (localeKeys.es.length === 0) {
    failures.push("No i18n keys extracted from web/lib/i18n.ts.");
  }
  return localeKeys.es.length;
}

function collectFilesRecursively(dirPath, out = []) {
  if (!fs.existsSync(dirPath)) return out;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === ".git") continue;
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      collectFilesRecursively(fullPath, out);
    } else if (entry.isFile() && TEXT_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      out.push(fullPath);
    }
  }
  return out;
}

function checkNoForbiddenAccreditationTerms(failures) {
  const scanDirs = [
    path.join(repoRoot, "web", "app"),
    path.join(repoRoot, "web", "lib"),
    path.join(repoRoot, "backend", "prisma", "seeds"),
    path.join(repoRoot, "docs"),
  ];
  const validatorPath = path.resolve(repoRoot, "backend", "prisma", "seeds", "validate-seeds.ts");

  for (const dir of scanDirs) {
    for (const filePath of collectFilesRecursively(dir)) {
      if (path.resolve(filePath) === validatorPath) continue;
      const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
      lines.forEach((line, idx) => {
        if (FORBIDDEN_ACCREDITATION_RE.test(line)) {
          const rel = path.relative(repoRoot, filePath).replace(/\\/g, "/");
          failures.push(`Forbidden accreditation term in ${rel}:${idx + 1}`);
        }
      });
    }
  }
}

function main() {
  const failures = [];
  checkNoTailwind(failures);
  const keyCount = checkI18nParity(failures);
  checkNoForbiddenAccreditationTerms(failures);

  if (failures.length > 0) {
    console.error("Web guardrails check failed:");
    for (const err of failures) {
      console.error(` - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `Web guardrails passed: pure CSS (no Tailwind), i18n es/en parity (${keyCount} keys), zero accreditation terms.`
  );
}

main();
