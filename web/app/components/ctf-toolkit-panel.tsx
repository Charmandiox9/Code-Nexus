"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { messages, type Locale } from "@/lib/i18n";

type LessonLabFile = { path: string; content: string };

export type CtfHttpProbe = {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  headers?: { name: string; value: string }[];
  body?: string;
};

type Props = {
  locale: Locale;
  exerciseTitle?: string;
  exercisePrompt?: string;
  labFiles?: LessonLabFile[] | null;
  onSubmitFlag: (flag: string) => void;
  onHttpProbe: (probe: CtfHttpProbe) => void;
  flagsFound?: number;
};

type ToolTab = "decode" | "hash" | "logs" | "sqlite" | "http" | "flag";
type DecodeFormat = "base64" | "base64url" | "hex" | "ascii" | "url" | "jwt" | "utf8";

function recommendTool(title: string, prompt: string, files: LessonLabFile[] | null | undefined): ToolTab {
  const visibleTask = `${title} ${prompt}`.toLocaleLowerCase();
  const filePaths = (files ?? []).map((file) => file.path.toLocaleLowerCase());
  if (/\b(sqlite|sqlite3|sql|database|query|tabla|base de datos|consulta)\b/.test(visibleTask) || filePaths.some((path) => /\.(sqlite|sqlite3|db)$/i.test(path))) return "sqlite";
  if (/\b(http|request|response|endpoint|header|server|api|ruta|petici[oó]n|cabecera|servidor)\b/.test(visibleTask)) return "http";
  if (/\b(log|logs|logging|registro|registros|access log|auth)\b/.test(visibleTask) || filePaths.some((path) => /\.(log|txt|json|csv)$/i.test(path))) return "logs";
  if (/\b(hash|sha-?\d+|digest|checksum|hmac|huella)\b/.test(visibleTask)) return "hash";
  if (/\b(decode|decoder|base64|hex|ascii|jwt|url.?encode|decodifica|decodificar|codificad[oa])\b/.test(visibleTask)) return "decode";
  if (/\b(flag|bandera|submit|validar|validate|enviar)\b/.test(visibleTask)) return "flag";
  return filePaths.some((path) => /\.(log|txt|json|csv)$/i.test(path)) ? "logs" : "decode";
}

function decodeUtf8(bytes: Uint8Array) {
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

function decodeBase64(value: string, urlSafe: boolean) {
  const normalized = urlSafe
    ? value.replace(/-/g, "+").replace(/_/g, "/")
    : value;
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return decodeUtf8(Uint8Array.from(binary, (character) => character.charCodeAt(0)));
}

function encodeSqlForPython(sql: string) {
  const bytes = new TextEncoder().encode(sql);
  let binary = "";
  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
  }
  return btoa(binary);
}

function sqliteRunner(sql: string) {
  const payload = encodeSqlForPython(sql);
  return [
    "import base64, sqlite3",
    'connection = sqlite3.connect(":memory:")',
    "connection.row_factory = sqlite3.Row",
    "denied_actions = {sqlite3.SQLITE_ATTACH, sqlite3.SQLITE_DETACH}",
    "def authorize(action, arg1, arg2, database, trigger):",
    "    if action in denied_actions:",
    "        return sqlite3.SQLITE_DENY",
    "    if action == sqlite3.SQLITE_FUNCTION and (arg2 or '').lower() in {'load_extension', 'readfile', 'writefile'}:",
    "        return sqlite3.SQLITE_DENY",
    "    return sqlite3.SQLITE_OK",
    "connection.set_authorizer(authorize)",
    "ticks = [0]",
    "def limit_steps():",
    "    ticks[0] += 1000",
    "    return 1 if ticks[0] > 100000 else 0",
    "connection.set_progress_handler(limit_steps, 1000)",
    `script = base64.b64decode("${payload}").decode("utf-8")`,
    "try:",
    "    cursor = connection.cursor()",
    "    pending = ''",
    "    for character in script:",
    "        pending += character",
    "        if character == ';' and sqlite3.complete_statement(pending):",
    "            statement = pending.strip()",
    "            pending = ''",
    "            if statement:",
    "                cursor.execute(statement)",
    "                if cursor.description:",
    "                    for row in cursor.fetchall():",
    "                        print(' | '.join('NULL' if value is None else str(value) for value in row))",
    "    if pending.strip():",
    "        cursor.execute(pending)",
    "        if cursor.description:",
    "            for row in cursor.fetchall():",
    "                print(' | '.join('NULL' if value is None else str(value) for value in row))",
    "except Exception as error:",
    "    print(f'{type(error).__name__}: {error}')",
    "finally:",
    "    connection.close()",
  ].join("\n");
}

export function CtfToolkitPanel({ locale, exerciseTitle = "", exercisePrompt = "", labFiles, onSubmitFlag, onHttpProbe, flagsFound = 0 }: Props) {
  const t = messages(locale).ctfToolkit;
  const recommendedTab = recommendTool(exerciseTitle, exercisePrompt, labFiles);
  const [activeTab, setActiveTab] = useState<ToolTab>(recommendedTab);
  const [showAllTools, setShowAllTools] = useState(false);
  const [decodeFormat, setDecodeFormat] = useState<DecodeFormat>("base64");
  const [decodeInput, setDecodeInput] = useState("");
  const [decodeOutput, setDecodeOutput] = useState("");
  const [decodeError, setDecodeError] = useState("");
  const [hashInput, setHashInput] = useState("");
  const [hashAlgorithm, setHashAlgorithm] = useState("SHA-256");
  const [hashKey, setHashKey] = useState("");
  const [hashOutput, setHashOutput] = useState("");
  const [hashError, setHashError] = useState("");
  const [selectedLog, setSelectedLog] = useState("");
  const [logFilter, setLogFilter] = useState("");
  const [sql, setSql] = useState("CREATE TABLE events (id INTEGER, note TEXT);\nINSERT INTO events VALUES (1, 'sample');\nSELECT * FROM events;");
  const [sqlOutput, setSqlOutput] = useState("");
  const [sqlBusy, setSqlBusy] = useState(false);
  const [httpMethod, setHttpMethod] = useState<CtfHttpProbe["method"]>("GET");
  const [httpPath, setHttpPath] = useState("/");
  const [httpHeaders, setHttpHeaders] = useState("");
  const [httpBody, setHttpBody] = useState("");
  const [flag, setFlag] = useState("");
  const [toolError, setToolError] = useState("");

  const logs = useMemo(() => (labFiles ?? []).filter((file) => /\.(log|txt|json|csv)$/i.test(file.path)), [labFiles]);
  const currentLog = logs.find((file) => file.path === selectedLog) ?? logs[0];
  const filteredLines = useMemo(() => {
    const lines = currentLog?.content.split(/\r?\n/) ?? [];
    const query = logFilter.trim().toLocaleLowerCase(locale);
    return lines.filter((line) => !query || line.toLocaleLowerCase(locale).includes(query)).slice(0, 500);
  }, [currentLog, logFilter, locale]);

  useEffect(() => {
    setActiveTab(recommendedTab);
    setShowAllTools(false);
  }, [recommendedTab, exerciseTitle, exercisePrompt]);

  function decodeValue(event: FormEvent) {
    event.preventDefault();
    setDecodeError("");
    try {
      let result: string;
      if (decodeFormat === "base64") result = decodeBase64(decodeInput.trim(), false);
      else if (decodeFormat === "base64url") result = decodeBase64(decodeInput.trim(), true);
      else if (decodeFormat === "hex") {
        const compact = decodeInput.replace(/\s+/g, "");
        if (!/^(?:[\da-f]{2})*$/i.test(compact)) throw new Error("invalid hex");
        result = decodeUtf8(Uint8Array.from(compact.match(/.{2}/g) ?? [], (byte) => parseInt(byte, 16)));
      } else if (decodeFormat === "ascii") {
        const codes = decodeInput.trim().split(/[\s,]+/).filter(Boolean).map(Number);
        if (!codes.length || codes.some((code) => !Number.isInteger(code) || code < 0 || code > 127)) throw new Error("invalid ASCII");
        result = String.fromCharCode(...codes);
      } else if (decodeFormat === "url") result = decodeURIComponent(decodeInput.replace(/\+/g, "%20"));
      else if (decodeFormat === "jwt") {
        const payload = decodeInput.trim().split(".")[1];
        if (!payload) throw new Error("invalid JWT");
        result = JSON.stringify(JSON.parse(decodeBase64(payload, true)), null, 2);
      } else result = decodeInput;
      setDecodeOutput(result);
    } catch {
      setDecodeOutput("");
      setDecodeError(t.decodingError);
    }
  }

  async function calculateHash(event: FormEvent) {
    event.preventDefault();
    setHashError("");
    try {
      const data = new TextEncoder().encode(hashInput);
      const digest = hashAlgorithm === "HMAC-SHA-256"
        ? await crypto.subtle.sign("HMAC", await crypto.subtle.importKey("raw", new TextEncoder().encode(hashKey), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]), data)
        : await crypto.subtle.digest(hashAlgorithm, data);
      setHashOutput(Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join(""));
    } catch {
      setHashOutput("");
      setHashError(t.hashError);
    }
  }

  async function runSql(event: FormEvent) {
    event.preventDefault();
    setToolError("");
    setSqlBusy(true);
    setSqlOutput("");
    try {
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ mode: "sandbox", language: "python", lessonId: "sandbox", code: sqliteRunner(sql.slice(0, 4000)) }),
      });
      const payload = await response.json();
      if (!response.ok || payload.status !== "SUCCESS") throw new Error(payload.message || payload.stderr || t.toolkitError);
      setSqlOutput(String(payload.stdout ?? "").slice(0, 8000));
    } catch (error) {
      setToolError(error instanceof Error ? error.message : t.toolkitError);
    } finally {
      setSqlBusy(false);
    }
  }

  function submitProbe(event: FormEvent) {
    event.preventDefault();
    setToolError("");
    if (!/^\/(?!\/)[^\\\u0000-\u001f#]{0,511}$/.test(httpPath) || httpPath.split("/").some((part) => part === "..")) {
      setToolError(t.toolkitError);
      return;
    }
    let headers: { name: string; value: string }[];
    try {
      headers = httpHeaders.split(/\r?\n/).filter(Boolean).map((line) => {
        const separator = line.indexOf(":");
        if (separator < 1) throw new Error(t.toolkitError);
        return { name: line.slice(0, separator).trim(), value: line.slice(separator + 1).trim() };
      });
    } catch {
      setToolError(t.toolkitError);
      return;
    }
    if (headers.length > 8 || headers.some((header) => !/^(accept|content-type|authorization|cookie)$/i.test(header.name) || header.value.length > 512) || httpBody.length > 4096) {
      setToolError(t.toolkitError);
      return;
    }
    onHttpProbe({ method: httpMethod, path: httpPath, ...(headers.length ? { headers } : {}), ...(httpBody ? { body: httpBody } : {}) });
  }

  function submitFlag(event: FormEvent) {
    event.preventDefault();
    onSubmitFlag(flag.trim());
  }

  const tabs: { id: ToolTab; label: string }[] = [
    { id: "decode", label: t.decoderTab }, { id: "hash", label: t.hashTab }, { id: "logs", label: t.logsTab },
    { id: "sqlite", label: t.sqliteTab }, { id: "http", label: t.httpTab }, { id: "flag", label: t.flagTab },
  ];
  const visibleTabs = tabs.filter((tab) => showAllTools || tab.id === recommendedTab);
  const decodeFormats: { value: DecodeFormat; label: string }[] = [
    { value: "base64", label: t.decoderBase64 }, { value: "base64url", label: t.decoderBase64Url },
    { value: "hex", label: t.decoderHex }, { value: "ascii", label: t.decoderAscii }, { value: "url", label: t.decoderUrl }, { value: "jwt", label: t.decoderJwt }, { value: "utf8", label: t.decoderUtf8 },
  ];

  return (
    <section className="ctf-toolkit" aria-labelledby="ctf-toolkit-title">
      <header className="ctf-toolkit-heading">
        <span className="ctf-prompt" aria-hidden="true">$</span>
        <h3 id="ctf-toolkit-title">{t.title}</h3>
        <span className="ctf-toolkit-status">{flagsFound} {t.flagsFoundLabel} · {labFiles?.length ?? 0} {t.labFilesLabel}</span>
      </header>
      <p className="ctf-muted ctf-recommended-label">{t.recommendedLabel}</p>
      <div className="ctf-toolkit-tabs" role="tablist" aria-label={t.title}>
        {visibleTabs.map((tab) => (
          <button key={tab.id} id={`ctf-tab-${tab.id}`} type="button" role="tab" aria-selected={activeTab === tab.id} aria-controls={`ctf-panel-${tab.id}`} tabIndex={activeTab === tab.id ? 0 : -1} onClick={() => setActiveTab(tab.id)} onKeyDown={(event) => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            const currentIndex = visibleTabs.findIndex((item) => item.id === tab.id);
            const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? visibleTabs.length - 1 : (currentIndex + (event.key === "ArrowRight" ? 1 : visibleTabs.length - 1)) % visibleTabs.length;
            const nextTab = visibleTabs[nextIndex];
            setActiveTab(nextTab.id);
            event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role='tab']")[nextIndex]?.focus();
          }}>
            {tab.label}
          </button>
        ))}
      </div>
      <button className="ctf-toolkit-toggle" type="button" aria-expanded={showAllTools} onClick={() => {
        if (showAllTools) setActiveTab(recommendedTab);
        setShowAllTools((visible) => !visible);
      }}>
        {showAllTools ? t.hideOtherTools : t.showAllTools}
      </button>
      <div className="ctf-toolkit-body">
        {activeTab === "decode" && <section id="ctf-panel-decode" role="tabpanel" aria-labelledby="ctf-tab-decode">
          <form className="ctf-tool-form" onSubmit={decodeValue}>
            <label>{t.formatLabel}<select value={decodeFormat} onChange={(event) => setDecodeFormat(event.target.value as DecodeFormat)}>{decodeFormats.map((format) => <option key={format.value} value={format.value}>{format.label}</option>)}</select></label>
            <label>{t.inputLabel}<textarea value={decodeInput} onChange={(event) => setDecodeInput(event.target.value)} rows={3} maxLength={8192} /></label>
            <button className="ctf-action" type="submit">{t.decodeAction}</button>
          </form>
          {decodeError && <p className="ctf-error" role="alert">{decodeError}</p>}
          {decodeOutput && <pre className="ctf-output" aria-label={t.decodeOutput}>{decodeOutput}</pre>}
        </section>}
        {activeTab === "hash" && <section id="ctf-panel-hash" role="tabpanel" aria-labelledby="ctf-tab-hash">
          <form className="ctf-tool-form" onSubmit={(event) => void calculateHash(event)}>
            <label>{t.hashAlgorithm}<select value={hashAlgorithm} onChange={(event) => setHashAlgorithm(event.target.value)}>{["SHA-1", "SHA-256", "SHA-384", "SHA-512", "HMAC-SHA-256"].map((algorithm) => <option key={algorithm}>{algorithm}</option>)}</select></label>
            {hashAlgorithm === "HMAC-SHA-256" && <label>{t.hmacKey}<input value={hashKey} onChange={(event) => setHashKey(event.target.value)} maxLength={512} /></label>}
            <label>{t.inputLabel}<textarea value={hashInput} onChange={(event) => setHashInput(event.target.value)} rows={3} maxLength={8192} /></label>
            <button className="ctf-action" type="submit">{t.hashAction}</button>
          </form>
          {hashError && <p className="ctf-error" role="alert">{hashError}</p>}
          {hashOutput && <pre className="ctf-output" aria-label={t.hashAlgorithm}>{hashOutput}</pre>}
        </section>}
        {activeTab === "logs" && <section id="ctf-panel-logs" role="tabpanel" aria-labelledby="ctf-tab-logs">
          {logs.length > 0 ? <>
            <label className="ctf-field">{t.logFileLabel}<select value={currentLog?.path ?? ""} onChange={(event) => setSelectedLog(event.target.value)}>{logs.map((file) => <option key={file.path} value={file.path}>{file.path}</option>)}</select></label>
            <label className="ctf-field">{t.searchLabel}<input value={logFilter} onChange={(event) => setLogFilter(event.target.value)} maxLength={200} /></label>
            <pre className="ctf-log-output" aria-live="polite">{filteredLines.length ? filteredLines.join("\n") : t.noMatches}</pre>
          </> : <p className="ctf-muted">{t.noMatches}</p>}
        </section>}
        {activeTab === "sqlite" && <section id="ctf-panel-sqlite" role="tabpanel" aria-labelledby="ctf-tab-sqlite">
          <form className="ctf-tool-form" onSubmit={(event) => void runSql(event)}>
            <label>{t.sqlLabel}<textarea value={sql} onChange={(event) => setSql(event.target.value)} rows={8} maxLength={4000} spellCheck={false} /></label>
            <p className="ctf-muted">{t.sqlHint}</p>
            <button className="ctf-action" type="submit" disabled={sqlBusy}>{sqlBusy ? t.runningSql : t.sqlRun}</button>
          </form>
          {toolError && <p className="ctf-error" role="alert">{toolError}</p>}
          {sqlOutput && <pre className="ctf-output" aria-label={t.sqlOutput}>{sqlOutput}</pre>}
        </section>}
        {activeTab === "http" && <section id="ctf-panel-http" role="tabpanel" aria-labelledby="ctf-tab-http">
          <form className="ctf-tool-form" onSubmit={submitProbe}>
            <label>{t.methodLabel}<select value={httpMethod} onChange={(event) => setHttpMethod(event.target.value as CtfHttpProbe["method"])}>{["GET", "POST", "PUT", "PATCH", "DELETE"].map((method) => <option key={method}>{method}</option>)}</select></label>
            <label>{t.pathLabel}<input value={httpPath} onChange={(event) => setHttpPath(event.target.value)} maxLength={512} required /></label>
            <label>{t.headersLabel}<textarea value={httpHeaders} onChange={(event) => setHttpHeaders(event.target.value)} rows={2} maxLength={5000} /></label>
            <label>{t.bodyLabel}<textarea value={httpBody} onChange={(event) => setHttpBody(event.target.value)} rows={2} maxLength={4096} /></label>
            <p className="ctf-muted">{t.probeHint}</p>
            <button className="ctf-action" type="submit">{t.probeAction}</button>
          </form>
          {toolError && <p className="ctf-error" role="alert">{toolError}</p>}
        </section>}
        {activeTab === "flag" && <section id="ctf-panel-flag" role="tabpanel" aria-labelledby="ctf-tab-flag">
          <form className="ctf-tool-form" onSubmit={submitFlag}>
            <label>{t.flagLabel}<input value={flag} onChange={(event) => setFlag(event.target.value)} placeholder={t.flagPlaceholder} maxLength={72} pattern="FLAG\{[A-Za-z0-9_-]{1,64}\}" required /></label>
            <p className="ctf-muted">{t.flagHint}</p>
            <button className="ctf-action" type="submit">{t.flagAction}</button>
          </form>
        </section>}
      </div>
    </section>
  );
}
