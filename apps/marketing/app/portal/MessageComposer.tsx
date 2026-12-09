"use client";

// Portal message composer (Phase 2 Step 7 + B5 notification route).
// Insert-only: posts to /api/portal/messages, which uses the RLS-bound server
// Supabase client (Postgres enforces author_id = auth.uid() and
// has_case_access(case_id)) and sends an admin email alert for the
// 1-business-day reply standard.

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MessageComposer({
  caseId,
}: {
  caseId: string;
  userId?: string;
}) {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onPost() {
    const text = body.trim();
    if (!text || sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/portal/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ case_id: caseId, body: text }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      setBody("");
      router.refresh();
    } catch (e) {
      setError(
        `Your message could not be sent. ${e instanceof Error ? e.message : ""}`.trim()
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="portal-composer">
      <label htmlFor="portal-message-body" className="portal-empty">
        Write a message to the Forhemit team
      </label>
      <textarea
        id="portal-message-body"
        rows={4}
        maxLength={4000}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Type your message…"
        disabled={sending}
      />
      {error ? <p className="portal-composer-error">{error}</p> : null}
      <button type="button" onClick={onPost} disabled={sending || !body.trim()}>
        {sending ? "Sending…" : "Send message"}
      </button>
    </div>
  );
}
