// /admin/messages (B5) — Admin inbox & reply surface for public.portal_messages.
// Complements the Wave 6 client portal (/portal) so client messages never go
// unseen and Forhemit replies land directly in the case thread.

import Link from "next/link";
import { sbGet, supabaseConfigured } from "../../lib/supabase";
import type { CaseAccessRow, PortalMessage } from "../../../portal/lib/types";
import { listAuthUsers } from "../client-access/lib/auth-admin";
import ReplyForm from "./ReplyForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Portal messages",
  description: "Read and reply to client portal message threads",
};

interface CaseLite {
  id: string;
  client_name: string;
  phase: string;
}

interface CaseThread {
  caseId: string;
  clientName: string;
  phase: string;
  viewers: string[];
  messages: PortalMessage[];
  awaitingReply: boolean;
  lastActivityAt: string | null;
}

const PT = "America/Los_Angeles";

function formatWhen(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: PT,
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

async function loadThreads(): Promise<{
  threads: CaseThread[];
  emailByUserId: Map<string, string>;
}> {
  const [cases, messages, access, users] = await Promise.all([
    sbGet<CaseLite[]>("cases?select=id,client_name,phase&order=id"),
    sbGet<PortalMessage[]>(
      "portal_messages?select=id,case_id,author_id,author_role,body,created_at&order=created_at.asc"
    ),
    sbGet<CaseAccessRow[]>(
      "case_access?select=user_id,case_id,access,granted_at,granted_by"
    ),
    listAuthUsers().catch(() => []),
  ]);

  const emailByUserId = new Map(users.map((u) => [u.id, u.email ?? u.id]));
  const messagesByCase = new Map<string, PortalMessage[]>();
  for (const m of messages) {
    const list = messagesByCase.get(m.case_id) ?? [];
    list.push(m);
    messagesByCase.set(m.case_id, list);
  }

  const viewersByCase = new Map<string, string[]>();
  for (const a of access) {
    const list = viewersByCase.get(a.case_id) ?? [];
    list.push(emailByUserId.get(a.user_id) ?? a.user_id);
    viewersByCase.set(a.case_id, list);
  }

  // Include every case that either has messages OR has granted portal access.
  const threads: CaseThread[] = [];
  for (const c of cases) {
    const caseMessages = messagesByCase.get(c.id) ?? [];
    const viewers = viewersByCase.get(c.id) ?? [];
    if (caseMessages.length === 0 && viewers.length === 0) continue;
    const latest = caseMessages[caseMessages.length - 1] ?? null;
    threads.push({
      caseId: c.id,
      clientName: c.client_name,
      phase: c.phase,
      viewers,
      messages: caseMessages,
      awaitingReply: latest?.author_role === "client",
      lastActivityAt: latest?.created_at ?? null,
    });
  }

  // Sort: awaiting reply first, then newest activity first.
  threads.sort((a, b) => {
    if (a.awaitingReply !== b.awaitingReply) return a.awaitingReply ? -1 : 1;
    if (a.lastActivityAt && b.lastActivityAt) {
      return a.lastActivityAt < b.lastActivityAt ? 1 : -1;
    }
    if (a.lastActivityAt) return -1;
    if (b.lastActivityAt) return 1;
    return a.caseId.localeCompare(b.caseId);
  });

  return { threads, emailByUserId };
}

export default async function AdminMessagesPage() {
  if (!supabaseConfigured()) {
    return (
      <section>
        <h1 className="text-2xl font-semibold">Portal messages</h1>
        <p className="mt-2 text-sm text-slate-600">
          Supabase is not configured on the server, so portal threads cannot be
          loaded yet.
        </p>
      </section>
    );
  }

  let threads: CaseThread[] = [];
  let emailByUserId = new Map<string, string>();
  let loadError: string | null = null;
  try {
    ({ threads, emailByUserId } = await loadThreads());
  } catch (e) {
    loadError = e instanceof Error ? e.message : String(e);
  }

  const awaitingCount = threads.filter((t) => t.awaitingReply).length;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-2xl font-semibold">Portal messages</h1>
          <p className="mt-1 text-sm text-slate-600">
            Client portal threads (1-business-day reply standard).{" "}
            {awaitingCount > 0 ? (
              <strong className="text-amber-800">
                {awaitingCount} awaiting reply.
              </strong>
            ) : (
              "All threads answered."
            )}
          </p>
        </div>
        <Link
          href="/admin/client-access"
          className="text-sm font-medium text-[#0E1C2F] underline"
        >
          Manage client access →
        </Link>
      </div>

      {loadError ? (
        <div
          role="alert"
          className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
        >
          <p className="font-medium">Could not load portal threads.</p>
          <p className="mt-1 opacity-90">{loadError}</p>
          <p className="mt-2 text-xs">
            If Phase 2 migrations have not been applied yet, apply{" "}
            <code>supabase/005_phase2_auth.sql</code> and{" "}
            <code>supabase/006_client_safe_views.sql</code> in the Supabase SQL
            editor first.
          </p>
        </div>
      ) : threads.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600">
          No active client portal threads yet. Once a client is granted access
          on{" "}
          <Link href="/admin/client-access" className="underline">
            Client access
          </Link>
          , their case thread will appear here.
        </div>
      ) : (
        <div className="space-y-6">
          {threads.map((t) => (
            <article
              key={t.caseId}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-xs"
            >
              <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    {t.clientName}{" "}
                    <span className="font-normal text-slate-500">
                      ({t.caseId})
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500">
                    Phase: {t.phase}
                    {t.viewers.length > 0
                      ? ` · Portal viewers: ${t.viewers.join(", ")}`
                      : ""}
                  </p>
                </div>
                {t.awaitingReply ? (
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900">
                    Awaiting reply
                  </span>
                ) : t.messages.length > 0 ? (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    Replied
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-500">
                    No messages yet
                  </span>
                )}
              </header>

              {t.messages.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {t.messages.map((m) => {
                    const isAdmin = m.author_role === "admin";
                    const author =
                      emailByUserId.get(m.author_id) ??
                      (isAdmin ? "Forhemit" : "Client");
                    return (
                      <li
                        key={m.id}
                        className={`rounded-md border p-3 text-sm ${
                          isAdmin
                            ? "border-slate-200 bg-slate-50"
                            : "border-amber-200 bg-amber-50/40"
                        }`}
                      >
                        <p className="text-xs text-slate-500">
                          <strong className="text-slate-800">
                            {isAdmin ? `Forhemit (${author})` : author}
                          </strong>{" "}
                          · {formatWhen(m.created_at)}
                        </p>
                        <p className="mt-1 whitespace-pre-wrap text-slate-900">
                          {m.body}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-slate-500">
                  No messages yet. You can start the thread below.
                </p>
              )}

              <ReplyForm caseId={t.caseId} />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
