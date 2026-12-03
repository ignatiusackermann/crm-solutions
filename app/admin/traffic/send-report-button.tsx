"use client";

import { useState } from "react";

export function SendReportButton() {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  async function send() {
    setBusy(true);
    setNote("");
    try {
      const r = await fetch("/api/stats/report", { method: "POST" });
      const d = (await r.json()) as { ok: boolean; error?: string };
      setNote(d.ok ? "Sent. Check your inbox." : d.error || "The report could not be sent.");
    } catch {
      setNote("The report could not be sent.");
    }
    setBusy(false);
  }
  return (
    <p className="stats-note">
      <button type="button" className="button button-primary" onClick={send} disabled={busy}>
        {busy ? "Sending…" : "Email me this report now"}
      </button>{" "}
      <span role="status">{note}</span>
    </p>
  );
}
