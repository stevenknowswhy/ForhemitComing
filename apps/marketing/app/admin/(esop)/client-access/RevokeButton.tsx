"use client";

import { useState, useTransition } from "react";
import { revokeClientAccessAction } from "./actions";

export default function RevokeButton({
  userId,
  caseId,
  email,
}: {
  userId: string;
  caseId: string;
  email: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function onConfirm() {
    setError(null);
    const fd = new FormData();
    fd.set("user_id", userId);
    fd.set("case_id", caseId);
    fd.set("email", email);
    startTransition(async () => {
      const res = await revokeClientAccessAction(fd);
      if (!res.ok) {
        setError(res.error);
        setConfirming(false);
      }
    });
  }

  if (confirming) {
    return (
      <div className="inline-flex items-center gap-2">
        <button
          type="button"
          disabled={isPending}
          onClick={onConfirm}
          className="rounded border border-red-700 bg-red-700 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-800 disabled:opacity-50"
        >
          {isPending ? "Revoking…" : "Confirm revoke"}
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={() => setConfirming(false)}
          className="rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="rounded border border-red-300 bg-white px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
      >
        Revoke
      </button>
      {error ? (
        <span className="text-xs text-red-700" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}
