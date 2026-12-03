"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent,
} from "react";
import { getLanguage, getLanguageCategoryLabel, sandboxLanguages } from "@/lib/catalog";
import { localizeBackendMessage, messages, type Locale } from "@/lib/i18n";
import { BrowserPreview } from "./browser-preview";
import { ExecutionArtifacts, normalizeExecutionArtifacts } from "./execution-artifacts";
import {
  editorLanguageForFile,
  executableExtensionsForLanguage,
  getFileExtension,
  getSandboxTemplate,
  isExecutableEntryFile,
  SANDBOX_MAX_FILE_CHARS,
  SANDBOX_MAX_FILES,
  SANDBOX_MAX_TOTAL_BYTES,
  type SandboxFile,
  type SandboxSqlMode,
  validateSandboxFiles,
  validateSandboxPath,
} from "@/lib/sandbox-templates";

const PracticeEditor = dynamic(
  () => import("./practice-editor").then((module) => module.PracticeEditor),
  { ssr: false },
);

type Props = {
  locale?: Locale;
  accountId?: string;
  initialLanguage?: string;
};

type ProjectSnapshot = {
  files: SandboxFile[];
  entryFile: string;
  openTabs: string[];
  activeFile: string;
};

type SqlDraftPayload = {
  sqlMode?: SandboxSqlMode;
  modes?: Partial<Record<SandboxSqlMode, ProjectSnapshot>>;
};

type ParsedSqlTable = {
  headers: string[];
  rows: string[][];
};

const utf8Encoder = new TextEncoder();
const sandboxLanguageCategories = ["web", "systems", "data"] as const;

function computeTotalBytes(files: SandboxFile[]): number {
  return files.reduce((sum, file) => sum + utf8Encoder.encode(file.content).length, 0);
}

function formatKilobytes(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function formatSandboxNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "en" ? "en-US" : "es-CL").format(value);
}

function draftKeyFor(accountId: string | undefined, language: string): string {
  return `codenexus-sandbox-draft:${accountId ?? "guest"}:${language}`;
}

function normalizeSnapshot(
  candidate: Partial<ProjectSnapshot> | undefined,
  language: string,
  sqlMode: SandboxSqlMode,
): ProjectSnapshot {
  const fallbackTemplate = getSandboxTemplate(language, sqlMode);
  if (candidate && Array.isArray(candidate.files)) {
    const validation = validateSandboxFiles(candidate.files, candidate.entryFile, language);
    if (validation.valid) {
      const filePaths = new Set(validation.files.map((file) => file.path));
      const openTabs = Array.isArray(candidate.openTabs)
        ? candidate.openTabs.filter((tab): tab is string => typeof tab === "string" && filePaths.has(tab))
        : [];
      const activeFile =
        typeof candidate.activeFile === "string" && filePaths.has(candidate.activeFile)
          ? candidate.activeFile
          : validation.entryFile;
      if (!openTabs.includes(activeFile)) {
        openTabs.unshift(activeFile);
      }
      return {
        files: validation.files,
        entryFile: validation.entryFile,
        openTabs: openTabs.length > 0 ? openTabs : [validation.entryFile],
        activeFile,
      };
    }
  }
  return {
    files: fallbackTemplate.files,
    entryFile: fallbackTemplate.entryFile,
    openTabs: fallbackTemplate.files.map((file) => file.path),
    activeFile: fallbackTemplate.entryFile,
  };
}

function loadDraftForLanguage(
  language: string,
  accountId: string | undefined,
  requestedSqlMode?: SandboxSqlMode,
): { snapshot: ProjectSnapshot; sqlMode: SandboxSqlMode } {
  const defaultSqlMode: SandboxSqlMode = requestedSqlMode ?? "pagila";
  try {
    const raw = localStorage.getItem(draftKeyFor(accountId, language));
    if (!raw) {
      return {
        snapshot: normalizeSnapshot(undefined, language, defaultSqlMode),
        sqlMode: defaultSqlMode,
      };
    }
    const parsed = JSON.parse(raw) as Partial<ProjectSnapshot> & SqlDraftPayload;
    if (language === "sql" && parsed && typeof parsed === "object" && parsed.modes) {
      const mode: SandboxSqlMode =
        requestedSqlMode ?? (parsed.sqlMode === "sandbox" ? "sandbox" : "pagila");
      return {
        snapshot: normalizeSnapshot(parsed.modes[mode], "sql", mode),
        sqlMode: mode,
      };
    }
    const sqlMode =
      language === "sql"
        ? requestedSqlMode ?? (parsed.sqlMode === "sandbox" ? "sandbox" : "pagila")
        : defaultSqlMode;
    return {
      snapshot: normalizeSnapshot(parsed, language, sqlMode),
      sqlMode,
    };
  } catch {
    return {
      snapshot: normalizeSnapshot(undefined, language, defaultSqlMode),
      sqlMode: defaultSqlMode,
    };
  }
}

function buildDuplicatePath(sourcePath: string, existingFiles: SandboxFile[]): string {
  const existingKeys = new Set(existingFiles.map((file) => file.path.toLowerCase()));
  const slashIndex = sourcePath.lastIndexOf("/");
  const dir = slashIndex >= 0 ? sourcePath.slice(0, slashIndex + 1) : "";
  const fileName = slashIndex >= 0 ? sourcePath.slice(slashIndex + 1) : sourcePath;
  const dotIndex = fileName.lastIndexOf(".");
  const stem = dotIndex > 0 ? fileName.slice(0, dotIndex) : fileName;
  const ext = dotIndex > 0 ? fileName.slice(dotIndex) : "";

  let index = 1;
  while (index < 100) {
    const suffix = index === 1 ? "_copy" : `_copy_${index}`;
    const candidate = `${dir}${stem}${suffix}${ext}`;
    if (!existingKeys.has(candidate.toLowerCase()) && candidate.length <= 120) {
      return candidate;
    }
    index += 1;
  }
  return `${dir}${stem}_${Date.now()}${ext}`.slice(0, 120);
}

function parseCsvRecords(input: string): string[][] {
  const records: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    if (inQuotes) {
      if (ch === '"') {
        if (input[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r") {
      if (input[i + 1] === "\n") i += 1;
      row.push(field);
      records.push(row);
      row = [];
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      records.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    records.push(row);
  }

  return records.filter((item) => !(item.length === 1 && item[0].trim() === ""));
}

const PSQL_STATUS_PATTERN =
  /^(CREATE|INSERT|UPDATE|DELETE|DROP|ALTER|TRUNCATE|BEGIN|COMMIT|ROLLBACK|SET|DO|GRANT|REVOKE)\b/i;

function parseSqlCsvOutput(raw: string): ParsedSqlTable | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const records = parseCsvRecords(trimmed);
  if (records.length === 0) return null;

  const lastCols = records[records.length - 1].length;
  if (lastCols === 0) return null;

  let startIndex = records.length - 1;
  while (startIndex > 0 && records[startIndex - 1].length === lastCols) {
    startIndex -= 1;
  }

  const block = records.slice(startIndex);
  if (lastCols === 1) {
    if (block.length < 2) return null;
    if (PSQL_STATUS_PATTERN.test(block[0][0].trim())) return null;
  }

  const [headers, ...rows] = block;
  if (!headers || headers.every((cell) => cell.trim() === "")) return null;
  return { headers, rows };
}

export function SandboxWorkbench({
  locale = "es",
  accountId,
  initialLanguage = "python",
}: Props) {
  const t = messages(locale);
  const resolvedInitialLanguage = sandboxLanguages.some((lang) => lang.slug === initialLanguage)
    ? initialLanguage
    : "python";

  const initialTemplate = useMemo(
    () => getSandboxTemplate(resolvedInitialLanguage, "pagila"),
    [resolvedInitialLanguage],
  );

  const [language, setLanguage] = useState<string>(resolvedInitialLanguage);
  const [sqlMode, setSqlMode] = useState<SandboxSqlMode>("pagila");
  const [files, setFiles] = useState<SandboxFile[]>(initialTemplate.files);
  const [entryFile, setEntryFile] = useState<string>(initialTemplate.entryFile);
  const [openTabs, setOpenTabs] = useState<string[]>(
    initialTemplate.files.map((file) => file.path),
  );
  const [activeFile, setActiveFile] = useState<string>(initialTemplate.entryFile);
  const [draftLoaded, setDraftLoaded] = useState<boolean>(false);

  const [creatingFile, setCreatingFile] = useState<boolean>(false);
  const [newFileName, setNewFileName] = useState<string>("");
  const [renamingPath, setRenamingPath] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState<string>("");
  const [isDragOver, setIsDragOver] = useState<boolean>(false);

  const [errorBanner, setErrorBanner] = useState<string>("");
  const [statusBanner, setStatusBanner] = useState<string>("");

  const [running, setRunning] = useState<boolean>(false);
  const [output, setOutput] = useState<string>(t.outputPlaceholder);
  const [resultState, setResultState] = useState<"idle" | "success" | "error">("idle");
  const [executionTimeMs, setExecutionTimeMs] = useState<number | null>(null);
  const [artifacts, setArtifacts] = useState<ReturnType<typeof normalizeExecutionArtifacts>>([]);

  const [confirmingSqlReset, setConfirmingSqlReset] = useState<boolean>(false);
  const [resettingDb, setResettingDb] = useState<boolean>(false);
  const [sqlOutputView, setSqlOutputView] = useState<"table" | "raw">("table");

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dragDepthRef = useRef<number>(0);

  const activeLanguageMeta = getLanguage(language) ?? sandboxLanguages[0];
  const currentFile = files.find((file) => file.path === activeFile) ?? files[0];
  const totalBytes = useMemo(() => computeTotalBytes(files), [files]);

  const executableFiles = useMemo(() => {
    const matches = files.filter((file) => isExecutableEntryFile(file.path, language));
    return matches.length > 0 ? matches : files;
  }, [files, language]);

  const parsedSqlTable = useMemo(() => {
    if (language !== "sql" || resultState !== "success") return null;
    return parseSqlCsvOutput(output);
  }, [language, output, resultState]);

  const applySnapshot = useCallback((snapshot: ProjectSnapshot) => {
    setFiles(snapshot.files);
    setEntryFile(snapshot.entryFile);
    setOpenTabs(snapshot.openTabs);
    setActiveFile(snapshot.activeFile);
    setCreatingFile(false);
    setNewFileName("");
    setRenamingPath(null);
    setRenameValue("");
  }, []);

  useEffect(() => {
    setDraftLoaded(false);
    const loaded = loadDraftForLanguage(language, accountId);
    setSqlMode(loaded.sqlMode);
    applySnapshot(loaded.snapshot);
    setOutput(t.outputPlaceholder);
    setResultState("idle");
    setExecutionTimeMs(null);
    setArtifacts([]);
    setErrorBanner("");
    setStatusBanner("");
    setConfirmingSqlReset(false);
    setDraftLoaded(true);
  }, [accountId, applySnapshot, language, t.outputPlaceholder]);

  useEffect(() => {
    if (!draftLoaded) return;
    const timer = window.setTimeout(() => {
      try {
        const key = draftKeyFor(accountId, language);
        const snapshot: ProjectSnapshot = { files, entryFile, openTabs, activeFile };
        if (language === "sql") {
          let existingPayload: SqlDraftPayload = {};
          const rawExisting = localStorage.getItem(key);
          if (rawExisting) {
            try {
              const parsed = JSON.parse(rawExisting) as SqlDraftPayload;
              if (parsed && typeof parsed === "object" && parsed.modes) {
                existingPayload = parsed;
              }
            } catch {
              existingPayload = {};
            }
          }
          const nextPayload: SqlDraftPayload = {
            sqlMode,
            modes: {
              ...existingPayload.modes,
              [sqlMode]: snapshot,
            },
          };
          localStorage.setItem(key, JSON.stringify(nextPayload));
        } else {
          localStorage.setItem(key, JSON.stringify(snapshot));
        }
      } catch {
        /* Keep active edits in memory if browser storage is unavailable. */
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [accountId, activeFile, draftLoaded, entryFile, files, language, openTabs, sqlMode]);

  function handleLanguageSelect(nextLanguage: string) {
    if (!sandboxLanguages.some((lang) => lang.slug === nextLanguage)) return;
    if (nextLanguage === language) return;
    setLanguage(nextLanguage);
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("lang", nextLanguage);
    window.history.replaceState(
      window.history.state,
      "",
      `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`,
    );
  }

  function handleSqlModeSwitch(nextMode: SandboxSqlMode) {
    if (language !== "sql" || nextMode === sqlMode) return;
    try {
      const key = draftKeyFor(accountId, "sql");
      const rawExisting = localStorage.getItem(key);
      let existingPayload: SqlDraftPayload = {};
      if (rawExisting) {
        try {
          existingPayload = JSON.parse(rawExisting) as SqlDraftPayload;
        } catch {
          existingPayload = {};
        }
      }
      const saved: SqlDraftPayload = {
        sqlMode: nextMode,
        modes: {
          ...(existingPayload.modes ?? {}),
          [sqlMode]: { files, entryFile, openTabs, activeFile },
        },
      };
      localStorage.setItem(key, JSON.stringify(saved));
    } catch {
      /* Ignore storage write issues before switching mode. */
    }

    const loaded = loadDraftForLanguage("sql", accountId, nextMode);
    setSqlMode(nextMode);
    applySnapshot(loaded.snapshot);
    setConfirmingSqlReset(false);
    setErrorBanner("");
    setStatusBanner("");
    setOutput(t.outputPlaceholder);
    setResultState("idle");
    setExecutionTimeMs(null);
  }

  function handleResetProject() {
    const freshTemplate = getSandboxTemplate(language, sqlMode);
    const freshSnapshot: ProjectSnapshot = {
      files: freshTemplate.files,
      entryFile: freshTemplate.entryFile,
      openTabs: freshTemplate.files.map((file) => file.path),
      activeFile: freshTemplate.entryFile,
    };
    try {
      const key = draftKeyFor(accountId, language);
      if (language === "sql") {
        const rawExisting = localStorage.getItem(key);
        let existingPayload: SqlDraftPayload = {};
        if (rawExisting) {
          try {
            existingPayload = JSON.parse(rawExisting) as SqlDraftPayload;
          } catch {
            existingPayload = {};
          }
        }
        localStorage.setItem(
          key,
          JSON.stringify({
            sqlMode,
            modes: {
              ...(existingPayload.modes ?? {}),
              [sqlMode]: freshSnapshot,
            },
          }),
        );
      } else {
        localStorage.removeItem(key);
      }
    } catch {
      /* Ignore storage removal errors. */
    }
    applySnapshot(freshSnapshot);
    setOutput(t.outputPlaceholder);
    setResultState("idle");
    setExecutionTimeMs(null);
    setArtifacts([]);
    setErrorBanner("");
    setStatusBanner("");
  }

  function openFileInEditor(path: string) {
    setActiveFile(path);
    setOpenTabs((prev) => (prev.includes(path) ? prev : [...prev, path]));
    setErrorBanner("");
  }

  function closeTab(path: string) {
    if (openTabs.length <= 1) return;
    const nextTabs = openTabs.filter((tab) => tab !== path);
    setOpenTabs(nextTabs);
    if (activeFile === path) {
      setActiveFile(nextTabs[nextTabs.length - 1] ?? files[0].path);
    }
  }

  function handleCodeChange(nextContent: string) {
    if (!currentFile) return;
    if (nextContent.length > SANDBOX_MAX_FILE_CHARS) {
      setErrorBanner(t.sandboxFileLimitError);
      return;
    }
    const nextFiles = files.map((file) =>
      file.path === currentFile.path ? { ...file, content: nextContent } : file,
    );
    if (computeTotalBytes(nextFiles) > SANDBOX_MAX_TOTAL_BYTES) {
      setErrorBanner(t.sandboxFileLimitError);
      return;
    }
    setErrorBanner("");
    setFiles(nextFiles);
  }

  function handleCreateFileSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = newFileName.trim();
    if (files.length >= SANDBOX_MAX_FILES) {
      setErrorBanner(t.sandboxFileLimitError);
      return;
    }
    const pathValidation = validateSandboxPath(trimmed);
    if (!pathValidation.valid) {
      setErrorBanner(`${t.sandboxPathError} (${pathValidation.message})`);
      return;
    }
    if (files.some((file) => file.path.toLowerCase() === trimmed.toLowerCase())) {
      setErrorBanner(t.sandboxDuplicateError);
      return;
    }

    const nextFiles = [...files, { path: trimmed, content: "" }];
    setFiles(nextFiles);
    setOpenTabs((prev) => [...prev, trimmed]);
    setActiveFile(trimmed);
    if (!isExecutableEntryFile(entryFile, language) && isExecutableEntryFile(trimmed, language)) {
      setEntryFile(trimmed);
    }
    setCreatingFile(false);
    setNewFileName("");
    setErrorBanner("");
  }

  function startRename(path: string) {
    setRenamingPath(path);
    setRenameValue(path);
    setCreatingFile(false);
    setErrorBanner("");
  }

  function handleRenameSubmit(event: React.FormEvent, originalPath: string) {
    event.preventDefault();
    const trimmed = renameValue.trim();
    if (trimmed === originalPath) {
      setRenamingPath(null);
      return;
    }
    const pathValidation = validateSandboxPath(trimmed);
    if (!pathValidation.valid) {
      setErrorBanner(`${t.sandboxPathError} (${pathValidation.message})`);
      return;
    }
    if (
      files.some(
        (file) =>
          file.path !== originalPath && file.path.toLowerCase() === trimmed.toLowerCase(),
      )
    ) {
      setErrorBanner(t.sandboxDuplicateError);
      return;
    }

    const nextFiles = files.map((file) =>
      file.path === originalPath ? { ...file, path: trimmed } : file,
    );
    setFiles(nextFiles);
    setOpenTabs((prev) => prev.map((tab) => (tab === originalPath ? trimmed : tab)));
    if (activeFile === originalPath) {
      setActiveFile(trimmed);
    }
    if (entryFile === originalPath) {
      if (isExecutableEntryFile(trimmed, language)) {
        setEntryFile(trimmed);
      } else {
        const nextExec = nextFiles.find((file) => isExecutableEntryFile(file.path, language));
        setEntryFile(nextExec ? nextExec.path : trimmed);
      }
    }
    setRenamingPath(null);
    setRenameValue("");
    setErrorBanner("");
  }

  function handleDuplicateFile(source: SandboxFile) {
    if (files.length >= SANDBOX_MAX_FILES) {
      setErrorBanner(t.sandboxFileLimitError);
      return;
    }
    const duplicatePath = buildDuplicatePath(source.path, files);
    const pathValidation = validateSandboxPath(duplicatePath);
    if (!pathValidation.valid) {
      setErrorBanner(t.sandboxPathError);
      return;
    }
    const nextFile: SandboxFile = { path: duplicatePath, content: source.content };
    const sourceIndex = files.findIndex((file) => file.path === source.path);
    const nextFiles = [...files];
    nextFiles.splice(sourceIndex + 1, 0, nextFile);

    if (computeTotalBytes(nextFiles) > SANDBOX_MAX_TOTAL_BYTES) {
      setErrorBanner(t.sandboxFileLimitError);
      return;
    }

    setFiles(nextFiles);
    setOpenTabs((prev) => [...prev, duplicatePath]);
    setActiveFile(duplicatePath);
    setErrorBanner("");
  }

  function handleDeleteFile(targetPath: string) {
    if (files.length <= 1) return;
    const nextFiles = files.filter((file) => file.path !== targetPath);
    const nextTabs = openTabs.filter((tab) => tab !== targetPath);
    const fallbackFile = nextTabs[nextTabs.length - 1] ?? nextFiles[0].path;

    setFiles(nextFiles);
    setOpenTabs(nextTabs.length > 0 ? nextTabs : [nextFiles[0].path]);
    if (activeFile === targetPath) {
      setActiveFile(fallbackFile);
    }
    if (entryFile === targetPath) {
      const nextExec = nextFiles.find((file) => isExecutableEntryFile(file.path, language));
      setEntryFile(nextExec ? nextExec.path : nextFiles[0].path);
    }
    if (renamingPath === targetPath) {
      setRenamingPath(null);
    }
    setErrorBanner("");
  }

  async function importFileList(fileList: FileList | File[]) {
    const incoming = Array.from(fileList);
    if (incoming.length === 0) return;

    let workingFiles = [...files];
    let workingBytes = computeTotalBytes(workingFiles);
    const newlyAddedPaths: string[] = [];
    const errors: string[] = [];
    const textDecoder = new TextDecoder("utf-8", { fatal: true });

    for (const file of incoming) {
      const candidatePath = file.name.trim();
      const pathValidation = validateSandboxPath(candidatePath);
      if (!pathValidation.valid) {
        errors.push(`${candidatePath || "archivo"}: ${t.sandboxPathError}`);
        continue;
      }

      if (workingFiles.length >= SANDBOX_MAX_FILES) {
        errors.push(`${candidatePath}: ${t.sandboxFileLimitError}`);
        continue;
      }

      if (workingFiles.some((item) => item.path.toLowerCase() === candidatePath.toLowerCase())) {
        errors.push(`${candidatePath}: ${t.sandboxDuplicateError}`);
        continue;
      }

      let rawBuffer: ArrayBuffer;
      try {
        rawBuffer = await file.arrayBuffer();
      } catch {
        errors.push(`${candidatePath}: ${t.sandboxBinaryError}`);
        continue;
      }

      const bytes = new Uint8Array(rawBuffer);
      if (bytes.includes(0)) {
        errors.push(`${candidatePath}: ${t.sandboxBinaryError}`);
        continue;
      }

      let decodedText: string;
      try {
        decodedText = textDecoder.decode(bytes);
      } catch {
        errors.push(`${candidatePath}: ${t.sandboxBinaryError}`);
        continue;
      }

      if (decodedText.length > SANDBOX_MAX_FILE_CHARS) {
        errors.push(`${candidatePath}: ${t.sandboxFileLimitError}`);
        continue;
      }

      if (workingBytes + bytes.length > SANDBOX_MAX_TOTAL_BYTES) {
        errors.push(`${candidatePath}: ${t.sandboxFileLimitError}`);
        continue;
      }

      workingFiles = [...workingFiles, { path: candidatePath, content: decodedText }];
      workingBytes += bytes.length;
      newlyAddedPaths.push(candidatePath);
    }

    if (newlyAddedPaths.length > 0) {
      setFiles(workingFiles);
      setOpenTabs((prev) => Array.from(new Set([...prev, ...newlyAddedPaths])));
      setActiveFile(newlyAddedPaths[newlyAddedPaths.length - 1]);
      if (!isExecutableEntryFile(entryFile, language)) {
        const executable = workingFiles.find((file) => isExecutableEntryFile(file.path, language));
        if (executable) setEntryFile(executable.path);
      }
    }

    if (errors.length > 0) {
      setErrorBanner(errors.join(" · "));
    } else {
      setErrorBanner("");
    }
  }

  function handleDragEnter(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    dragDepthRef.current += 1;
    setIsDragOver(true);
  }

  function handleDragOver(event: DragEvent<HTMLElement>) {
    event.preventDefault();
  }

  function handleDragLeave(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) {
      setIsDragOver(false);
    }
  }

  function handleDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    dragDepthRef.current = 0;
    setIsDragOver(false);
    if (event.dataTransfer.files?.length) {
      void importFileList(event.dataTransfer.files);
    }
  }

  async function runSandbox(overrideContent?: string) {
    if (running) return;
    const filesToSend =
      overrideContent !== undefined && currentFile
        ? files.map((file) =>
            file.path === currentFile.path ? { ...file, content: overrideContent } : file,
          )
        : files;

    const validation = validateSandboxFiles(filesToSend, entryFile, language);
    if (!validation.valid) {
      setErrorBanner(validation.message);
      return;
    }

    setRunning(true);
    setErrorBanner("");
    setStatusBanner("");
    setResultState("idle");
    setExecutionTimeMs(null);
    setArtifacts([]);
    setOutput(t.sending);

    try {
      const entryContent =
        validation.files.find((file) => file.path === validation.entryFile)?.content ?? "";
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          mode: "sandbox",
          language,
          code: entryContent,
          files: validation.files,
          entryFile: validation.entryFile,
          ...(language === "css" ? {
            previewHtml: validation.files.find((file) => getFileExtension(file.path) === ".html")?.content,
          } : {}),
          ...(language === "sql" ? { sqlScope: sqlMode } : {}),
        }),
      });
      const result = (await response.json()) as {
        code?: string;
        status?: string;
        stdout?: string;
        stderr?: string;
        message?: string;
        executionTimeMs?: number;
        artifacts?: unknown;
      };

      setArtifacts(normalizeExecutionArtifacts(result.artifacts));
      const formatted =
        result.code === "SESSION_EXPIRED"
          ? t.sessionExpired
          : [result.stdout, result.stderr && localizeBackendMessage(result.stderr, locale)]
              .filter(Boolean)
              .join("\n")
              .trimEnd() || localizeBackendMessage(result.message || t.noOutput, locale);

      setOutput(formatted);
      setExecutionTimeMs(typeof result.executionTimeMs === "number" ? result.executionTimeMs : null);
      const succeeded = response.ok && result.status === "SUCCESS";
      setResultState(succeeded ? "success" : "error");
      if (succeeded && language === "sql") {
        setSqlOutputView("table");
      }
    } catch {
      setOutput(t.connectionError);
      setResultState("error");
    } finally {
      setRunning(false);
    }
  }

  async function resetSandboxDatabase() {
    if (resettingDb) return;
    setResettingDb(true);
    setErrorBanner("");
    setStatusBanner("");

    try {
      const response = await fetch("/api/sandbox/sql/reset", { method: "POST" });
      const payload = (await response.json()) as {
        ok?: boolean;
        status?: string;
        message?: string;
        feedback?: string;
        stderr?: string;
        code?: string;
      };
      if (!response.ok || payload.ok === false || (payload.status && payload.status !== "SUCCESS")) {
        const rawError =
          payload.message || payload.feedback || payload.stderr || t.sandboxResetError;
        setErrorBanner(
          payload.code === "SESSION_EXPIRED"
            ? t.sessionExpired
            : localizeBackendMessage(rawError, locale),
        );
      } else {
        setStatusBanner(t.sandboxResetSuccess);
        setConfirmingSqlReset(false);
      }
    } catch {
      setErrorBanner(t.sandboxResetError);
    } finally {
      setResettingDb(false);
    }
  }

  const pageAccentStyle = {
    "--lang-accent-light": activeLanguageMeta.color,
    "--lang-accent-dark": activeLanguageMeta.accentDark,
  } as CSSProperties;

  const allowedEntryHint = executableExtensionsForLanguage(language).join(", ");

  return (
    <div className="sandbox-page" style={pageAccentStyle}>
      <header className="sandbox-header">
        <p className="eyebrow">{t.sandboxNav}</p>
        <h1>{t.sandboxTitle}</h1>
        <p>{t.sandboxSubtitle}</p>
        <p className="notice">{t.sandboxNoXpNote}</p>
      </header>

      <div className="sandbox-language-picker">
        <label htmlFor="sandbox-language-select">{t.languages}</label>
        <select
          id="sandbox-language-select"
          className="sandbox-select sandbox-language-select"
          value={language}
          onChange={(event) => handleLanguageSelect(event.target.value)}
        >
          {sandboxLanguageCategories.map((category) => (
            <optgroup key={category} label={getLanguageCategoryLabel(category, locale)}>
              {sandboxLanguages
                .filter((lang) => lang.category === category)
                .map((lang) => (
                  <option key={lang.slug} value={lang.slug}>
                    {lang.name}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </div>

      {language === "sql" && (
        <div className="sandbox-sql-bar">
          <div className="sandbox-toolbar-group">
            <span>{t.sqlModeLabel}</span>
            <div className="sandbox-mode-switch" role="group" aria-label={t.sqlModeLabel}>
              <button
                type="button"
                className={`sandbox-mode-btn${sqlMode === "pagila" ? " is-active" : ""}`}
                aria-pressed={sqlMode === "pagila"}
                onClick={() => handleSqlModeSwitch("pagila")}
              >
                {t.sqlModePagila}
              </button>
              <button
                type="button"
                className={`sandbox-mode-btn${sqlMode === "sandbox" ? " is-active" : ""}`}
                aria-pressed={sqlMode === "sandbox"}
                onClick={() => handleSqlModeSwitch("sandbox")}
              >
                {t.sqlModeIsolated}
              </button>
            </div>
          </div>

          {sqlMode === "sandbox" && (
            <div className="sandbox-toolbar-group">
              {!confirmingSqlReset ? (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setConfirmingSqlReset(true)}
                  disabled={resettingDb}
                >
                  {t.resetSandboxDb}
                </button>
              ) : (
                <>
                  <span>{t.resetSandboxDbConfirm}</span>
                  <button
                    type="button"
                    className="primary-button"
                    onClick={() => void resetSandboxDatabase()}
                    disabled={resettingDb}
                  >
                    {resettingDb ? t.resettingSandboxDb : t.resetSandboxDb}
                  </button>
                  <button
                    type="button"
                    className="quiet-button"
                    onClick={() => setConfirmingSqlReset(false)}
                    disabled={resettingDb}
                  >
                    {t.cancel}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {errorBanner && (
        <div className="sandbox-error-banner" role="alert">
          {errorBanner}
        </div>
      )}

      {statusBanner && (
        <div className="sandbox-status-banner" role="status">
          {statusBanner}
        </div>
      )}

      <div className="sandbox-layout">
        <aside
          className={`sandbox-sidebar${isDragOver ? " is-dragover" : ""}`}
          aria-label={t.sandboxFilesHeading}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="sandbox-sidebar-head">
            <h2>{t.sandboxFilesHeading}</h2>
            <span className="sandbox-quota">
              {files.length}/{SANDBOX_MAX_FILES} · {formatKilobytes(totalBytes)} / 100 KB
            </span>
          </div>

          <div className="sandbox-toolbar-group">
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setCreatingFile((prev) => !prev);
                setRenamingPath(null);
                setErrorBanner("");
              }}
              disabled={files.length >= SANDBOX_MAX_FILES}
            >
              {t.newFile}
            </button>
            <button
              type="button"
              className="quiet-button"
              onClick={() => fileInputRef.current?.click()}
            >
              {t.importFiles}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              hidden
              onChange={(event) => {
                if (event.target.files?.length) {
                  void importFileList(event.target.files);
                }
                event.target.value = "";
              }}
            />
          </div>

          {creatingFile && (
            <form className="sandbox-inline-form" onSubmit={handleCreateFileSubmit}>
              <input
                type="text"
                value={newFileName}
                onChange={(event) => setNewFileName(event.target.value)}
                placeholder={t.newFilePlaceholder}
                aria-label={t.newFilePlaceholder}
                autoFocus
              />
              <button type="submit" className="primary-button">
                {t.createFile}
              </button>
              <button
                type="button"
                className="quiet-button"
                onClick={() => {
                  setCreatingFile(false);
                  setNewFileName("");
                }}
              >
                {t.cancel}
              </button>
            </form>
          )}

          <ul className="sandbox-file-list">
            {files.map((file) => {
              const isActive = currentFile?.path === file.path;
              const isEntry = file.path === entryFile;
              const isRenaming = renamingPath === file.path;

              return (
                <li
                  key={file.path}
                  className={`sandbox-file-row${isActive ? " is-active" : ""}`}
                >
                  {isRenaming ? (
                    <form
                      className="sandbox-inline-form"
                      onSubmit={(event) => handleRenameSubmit(event, file.path)}
                    >
                      <input
                        type="text"
                        value={renameValue}
                        onChange={(event) => setRenameValue(event.target.value)}
                        aria-label={t.renameFile}
                        autoFocus
                      />
                      <button type="submit" className="primary-button">
                        {t.save}
                      </button>
                      <button
                        type="button"
                        className="quiet-button"
                        onClick={() => {
                          setRenamingPath(null);
                          setRenameValue("");
                        }}
                      >
                        {t.cancel}
                      </button>
                    </form>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="sandbox-file-btn"
                        aria-current={isActive ? "true" : undefined}
                        onClick={() => openFileInEditor(file.path)}
                      >
                        <span>{file.path}</span>
                        {isEntry && (
                          <span className="sandbox-entry-badge">{t.entryBadge}</span>
                        )}
                      </button>
                      <div className="sandbox-file-actions">
                        <button
                          type="button"
                          className="quiet-button"
                          onClick={() => startRename(file.path)}
                        >
                          {t.renameFile}
                        </button>
                        <button
                          type="button"
                          className="quiet-button"
                          onClick={() => handleDuplicateFile(file)}
                          disabled={files.length >= SANDBOX_MAX_FILES}
                        >
                          {t.duplicateFile}
                        </button>
                        <button
                          type="button"
                          className="quiet-button"
                          onClick={() => handleDeleteFile(file.path)}
                          disabled={files.length <= 1}
                        >
                          {t.deleteFile}
                        </button>
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="sandbox-dropzone">
            <p>{t.sandboxDropHint}</p>
          </div>
        </aside>

        <div className="sandbox-main">
          <div className="sandbox-toolbar">
            <div className="sandbox-toolbar-group">
              <label htmlFor="sandbox-entry-select">{t.entryFileLabel}</label>
              <select
                id="sandbox-entry-select"
                className="sandbox-select"
                value={entryFile}
                onChange={(event) => {
                  const selected = event.target.value;
                  if (!isExecutableEntryFile(selected, language)) {
                    setErrorBanner(`${t.sandboxPathError} (${allowedEntryHint})`);
                    return;
                  }
                  setErrorBanner("");
                  setEntryFile(selected);
                }}
              >
                {executableFiles.map((file) => (
                  <option key={file.path} value={file.path}>
                    {file.path}
                  </option>
                ))}
              </select>
            </div>

            <div className="sandbox-toolbar-group">
              <span className="editor-language">
                {t.sandboxRuntimeLabel}: {activeLanguageMeta.runtime}
              </span>
              <button
                type="button"
                className="quiet-button"
                onClick={handleResetProject}
                disabled={running}
              >
                {t.resetProject}
              </button>
            </div>
          </div>

          <div className="sandbox-tabs" role="tablist" aria-label={t.sandboxFilesHeading}>
            {openTabs.map((tabPath) => {
              const isSelected = currentFile?.path === tabPath;
              return (
                <div
                  key={tabPath}
                  className={`sandbox-tab${isSelected ? " is-active" : ""}`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFile(tabPath)}
                  >
                    {tabPath}
                  </button>
                  {openTabs.length > 1 && (
                    <button
                      type="button"
                      className="quiet-button"
                      aria-label={`${t.closeTabLabel}: ${tabPath}`}
                      onClick={() => closeTab(tabPath)}
                    >
                      ×
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <section
            className="workbench sandbox-editor-wrap"
            aria-label={`${t.editorName}: ${currentFile?.path ?? entryFile}`}
          >
            <div className="workbench-topbar">
              <div className="editor-file">
                <span className="file-dot" aria-hidden="true" />
                <span>{currentFile?.path ?? entryFile}</span>
              </div>
              <span className="editor-language">
                {formatSandboxNumber(currentFile?.content.length ?? 0, locale)} /{" "}
                {formatSandboxNumber(SANDBOX_MAX_FILE_CHARS, locale)} ·{" "}
                {getFileExtension(currentFile?.path ?? entryFile) || activeLanguageMeta.extension}
              </span>
            </div>

            {currentFile && (
              <PracticeEditor
                key={`${language}:${currentFile.path}`}
                language={editorLanguageForFile(currentFile.path, language)}
                label={`${t.editorName}: ${currentFile.path}`}
                value={currentFile.content}
                readOnly={false}
                onChange={handleCodeChange}
                onRun={(latestValue) => void runSandbox(latestValue)}
              />
            )}

            <p className="editor-hint" id="editor-hint">
              {t.editorHint}
            </p>

            <div className="run-row">
              <button
                type="button"
                className="run-button"
                onClick={() => void runSandbox()}
                disabled={running}
              >
                <span aria-hidden="true">{running ? "◌" : "▶"}</span>{" "}
                {running ? t.running : t.run}
              </button>
            </div>
          </section>

          {(language === "html" || language === "css") && (() => {
            const previewFile = language === "html"
              ? (currentFile && getFileExtension(currentFile.path) === ".html" ? currentFile : undefined)
                ?? files.find((file) => file.path === entryFile && getFileExtension(file.path) === ".html")
                ?? files.find((file) => getFileExtension(file.path) === ".html")
              : (currentFile && getFileExtension(currentFile.path) === ".css" ? currentFile : undefined)
                ?? files.find((file) => file.path === entryFile && getFileExtension(file.path) === ".css")
                ?? files.find((file) => getFileExtension(file.path) === ".css");
            const fixture = language === "css"
              ? ((currentFile && getFileExtension(currentFile.path) === ".html" ? currentFile : undefined)
                ?? files.find((file) => getFileExtension(file.path) === ".html"))?.content
              : undefined;
            return previewFile ? (
              <BrowserPreview language={language} code={previewFile.content} previewHtml={fixture} locale={locale} />
            ) : null;
          })()}

          <div className="sandbox-console-wrap">
            <div
              className={`terminal${
                resultState === "success"
                  ? " terminal-success"
                  : resultState === "error"
                    ? " terminal-error"
                    : ""
              }`}
              aria-live="polite"
              aria-label={t.executionOutput}
            >
              <div className="terminal-heading">
                <span>{t.resultLabel}</span>
                {executionTimeMs !== null && <span>{executionTimeMs} ms</span>}
                {parsedSqlTable && (
                  <div className="sandbox-output-toggle">
                    <button
                      type="button"
                      className={`sandbox-mode-btn${sqlOutputView === "table" ? " is-active" : ""}`}
                      aria-pressed={sqlOutputView === "table"}
                      onClick={() => setSqlOutputView("table")}
                    >
                      {t.sandboxSqlTableView}
                    </button>
                    <button
                      type="button"
                      className={`sandbox-mode-btn${sqlOutputView === "raw" ? " is-active" : ""}`}
                      aria-pressed={sqlOutputView === "raw"}
                      onClick={() => setSqlOutputView("raw")}
                    >
                      {t.sandboxSqlRawView}
                    </button>
                  </div>
                )}
              </div>

              {parsedSqlTable && sqlOutputView === "table" ? (
                <div className="sandbox-sql-table-wrap">
                  <table className="sandbox-sql-table">
                    <thead>
                      <tr>
                        {parsedSqlTable.headers.map((header, idx) => (
                          <th key={`${header}-${idx}`}>{header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {parsedSqlTable.rows.map((row, rowIdx) => (
                        <tr key={rowIdx}>
                          {parsedSqlTable.headers.map((_, colIdx) => (
                            <td key={colIdx}>{row[colIdx] ?? ""}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <pre>{output}</pre>
              )}
            </div>
            <ExecutionArtifacts artifacts={artifacts} locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
