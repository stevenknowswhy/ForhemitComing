"use client";

import { useState, useTransition } from "react";
import { replyToPortalMessageAction } from "./actions";

export default function ReplyForm({ caseId }: { caseId: string }) {
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [isPending, startTransition] = useTransition();

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = body.trim();
    if (!trimmed || isPending) return;
    setError(null);
    setSent(false);

    const fd = new FormData();
    fd.set("case_id", caseId);
    fd.set("body", trimmed);

    startTransition(async () => {
      const res = await replyToPortalMessageAction(fd);
      if (res.ok) {
        setBody("");
        setSent(true);
      } else {
        setError(res.error);
      }
    });
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 space-y-2 border-t border-slate-200 pt-4">
      <label
        htmlFor={`reply-${caseId}`}
        className="block text-xs font-medium text-slate-600"
      >
        Reply as Forhemit (visible immediately in client portal)
      </label>
      <textarea
        id={`reply-${caseId}`}
        rows={3}
        maxLength={4000}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Write a reply to the client…"
        disabled={isPending}
        className="w-full rounded-md border border-slate-300 bg-white p-2.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
      />
      {error ? (
        <p className="text-xs text-red-700" role="alert">
          {error}
        </p>
      ) : null}
      {sent ? (
        <p className="text-xs text-slate-600" role="status">
          Reply posted to thread.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isPending || !body.trim()}
        className="rounded-md bg-[#0E1C2F] px-4 py-2 text-xs font-medium text-white hover:bg-[#192f4d] disabled:opacity-50"
      >
        {isPending ? "Sending…" : "Send reply"}
      </button>
    </form>
  );
}
