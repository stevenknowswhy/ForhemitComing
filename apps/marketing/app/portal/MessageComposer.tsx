"use client";

// Portal message composer (Phase 2 Step 7, RULED D3 A). Insert-only: the
// client can post to their own case thread; there is deliberately no edit
// or delete UI. The insert runs through the RLS-bound browser client, so
// Postgres enforces author_id = auth.uid() and has_case_access(case_id) —
// this component cannot post as anyone else or to any other case.

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function MessageComposer({
  caseId,
  userId,
}: {
  caseId: string;
  userId: string;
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
      const supabase = createClient();
      if (!supabase) {
        throw new Error("Supabase is not configured in this environment.");
      }
      const { error: insertError } = await supabase
        .from("portal_messages")
        .insert({
          case_id: caseId,
          author_id: userId,
          // The portal is the client surface; admin replies are written
          // from the admin side with author_role 'admin'.
          author_role: "client",
          body: text,
        });
      if (insertError) throw new Error(insertError.message);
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
