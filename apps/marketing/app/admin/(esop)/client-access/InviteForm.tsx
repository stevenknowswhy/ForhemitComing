"use client";

// Invite form for /admin/client-access (Phase 2 Step 8). One person + one
// case per submission (D2 A: repeat per viewer). Mirrors the admin login
// form's action-result pattern.

import { useState } from "react";
import { inviteClientAction, type InviteClientResult } from "./actions";

export interface InviteCaseOption {
  id: string;
  client_name: string;
}

export default function InviteForm({ cases }: { cases: InviteCaseOption[] }) {
  const [result, setResult] = useState<InviteClientResult | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(formData: FormData) {
    setPending(true);
    setResult(null);
    try {
      setResult(await inviteClientAction(formData));
    } finally {
      setPending(false);
    }
  }

  return (
    <form action={onSubmit} className="flex max-w-xl flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        Client email
        <input
          type="email"
          name="email"
          required
          placeholder="founder@example.com"
          className="min-h-[44px] rounded-md border border-black/20 px-3 text-sm text-black"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Case
        <select
          name="case_id"
          required
          defaultValue={cases[0]?.id ?? ""}
          className="min-h-[44px] rounded-md border border-black/20 px-3 text-sm text-black"
        >
          {cases.map((c) => (
            <option key={c.id} value={c.id}>
              {c.client_name} ({c.id})
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        disabled={pending || cases.length === 0}
        className="min-h-[44px] rounded-md bg-black px-4 text-sm font-medium text-white disabled:opacity-50"
      >
        {pending ? "Sending invite…" : "Send invite & grant access"}
      </button>
      {result ? (
        <p
          className={`text-sm ${result.ok ? "text-green-800" : "text-red-700"}`}
          role="status"
        >
          {result.ok ? result.message : result.error}
        </p>
      ) : null}
      <p className="text-xs opacity-70">
        One invite covers one person and one case. Repeat for each additional
        viewer (spouse, CPA, attorney) — each gets their own login, and
        removing one viewer never affects the others.
      </p>
    </form>
  );
}
