import { messages, type Locale } from "@/lib/i18n";

export type ExecutionArtifact = {
  filename: string;
  mimeType: "image/png";
  dataBase64: string;
};

const MAX_ARTIFACTS = 4;
const MAX_BASE64_LENGTH = Math.ceil((512 * 1024) / 3) * 4;
const PNG_BASE64_PREFIX = "iVBORw0KGgo";
const BASE64_PATTERN = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

function isSafeArtifact(value: unknown): value is ExecutionArtifact {
  if (!value || typeof value !== "object") return false;
  const artifact = value as Partial<ExecutionArtifact>;
  if (artifact.mimeType !== "image/png") return false;
  if (typeof artifact.filename !== "string" || artifact.filename.length > 160) return false;
  if (!/^[A-Za-z0-9][A-Za-z0-9._/-]*\.png$/i.test(artifact.filename)) return false;
  if (artifact.filename.split("/").some((segment) => !segment || segment === "." || segment === ".." || segment.startsWith("."))) return false;
  if (typeof artifact.dataBase64 !== "string" || artifact.dataBase64.length > MAX_BASE64_LENGTH) return false;
  return artifact.dataBase64.startsWith(PNG_BASE64_PREFIX) && BASE64_PATTERN.test(artifact.dataBase64);
}

export function normalizeExecutionArtifacts(value: unknown): ExecutionArtifact[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isSafeArtifact).slice(0, MAX_ARTIFACTS);
}

export function ExecutionArtifacts({ artifacts, locale }: { artifacts: unknown; locale: Locale }) {
  const safeArtifacts = normalizeExecutionArtifacts(artifacts);
  if (!safeArtifacts.length) return null;

  const t = messages(locale);
  return (
    <section className="execution-artifacts" aria-label={t.executionArtifactsLabel}>
      {safeArtifacts.map((artifact) => (
        <figure className="execution-artifact-card" key={`${artifact.filename}:${artifact.dataBase64.length}`}>
          <img
            className="execution-artifact-image"
            src={`data:image/png;base64,${artifact.dataBase64}`}
            alt={`${t.plotArtifactAlt}: ${artifact.filename}`}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="execution-artifact-caption">
            {t.plotArtifactCaption.replace("{filename}", artifact.filename)}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
