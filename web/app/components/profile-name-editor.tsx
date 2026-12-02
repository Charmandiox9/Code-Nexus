"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  displayName: string | null;
  providerName: string;
  label: string;
  help: string;
  saveLabel: string;
  providerLabel: string;
  savedLabel: string;
  errorLabel: string;
};

export function ProfileNameEditor({
  displayName,
  providerName,
  label,
  help,
  saveLabel,
  providerLabel,
  savedLabel,
  errorLabel,
}: Props) {
  const router = useRouter();
  const [value, setValue] = useState(displayName ?? providerName);
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const [busy, setBusy] = useState(false);

  async function save(nextName: string | null) {
    setBusy(true);
    setStatus("idle");
    try {
      const response = await fetch("/api/profile/display-name", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ displayName: nextName }),
      });
      if (!response.ok) throw new Error("save failed");
      setValue(nextName ?? providerName);
      setStatus("saved");
      router.refresh();
    } catch {
      setStatus("error");
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = value.trim();
    if (name && name.length <= 50) void save(name);
  }

  return (
    <section className="profile-name-editor" aria-label={label}>
      <form className="profile-name-form" onSubmit={onSubmit}>
        <label className="profile-name-label" htmlFor="profile-display-name">{label}</label>
        <p className="profile-name-help" id="profile-name-help">{help}</p>
        <input
          className="profile-name-input"
          id="profile-display-name"
          name="displayName"
          aria-describedby="profile-name-help"
          required
          value={value}
          maxLength={50}
          autoComplete="nickname"
          onChange={(event) => { setValue(event.target.value); setStatus("idle"); }}
          disabled={busy}
        />
        <div className="profile-name-actions">
          <button className="primary-button" type="submit" disabled={busy || !value.trim() || value.trim().length > 50}>
            {saveLabel}
          </button>
          <button className="secondary-button" type="button" disabled={busy} onClick={() => void save(null)}>
            {providerLabel}
          </button>
        </div>
        <p className="profile-name-status" role="status" aria-live="polite">
          {status === "saved" ? savedLabel : status === "error" ? errorLabel : ""}
        </p>
      </form>
    </section>
  );
}
