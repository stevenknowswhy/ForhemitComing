// Client portal (Phase 2 Step 7) — summary-first, read-only status +
// messaging (RULED D3 A). Every read goes through the RLS-bound server
// client as the signed-in user; there is no service-role access here.
//
// Blocks (only what was ruled, detail behind the click of the case picker):
//   1. Where things stand — current phase in plain words
//   2. The four gates — cleared/pending, RULED D5 A names, day underneath
//   3. Documents still needed from you — client_documents_needed (D4 A)
//   4. Next call — only when the case data carries one (never invented)
//   5. Messages — portal_messages thread, read + post, 1-business-day
//      reply standard stated on the block
// Not in Phase 2: uploads, payments, Self Guided surface.

import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  getCaseStatus,
  getDocumentsNeeded,
  getMessages,
  getMyCaseAccess,
} from "./lib/queries";
import { GATE_DEFS, type ClientCaseStatus } from "./lib/types";
import MessageComposer from "./MessageComposer";

export const dynamic = "force-dynamic";

const PT = "America/Los_Angeles";

function formatWhen(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: PT,
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

function formatWhenShort(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: PT,
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

/** Phase arrives from the client-safe view; humanize separators defensively. */
function plainPhase(phase: string): string {
  const cleaned = phase.replace(/[_-]+/g, " ").trim();
  return cleaned ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1) : phase;
}

export default async function PortalPage({
  searchParams,
}: {
  searchParams: Promise<{ case?: string }>;
}) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  const access = await getMyCaseAccess(supabase, user.id);

  if (access.length === 0) {
    return (
      <main>
        <h1 className="portal-h1">Your portal</h1>
        <section className="portal-card">
          <h2>Where things stand</h2>
          <p className="portal-empty">
            No case is linked to your account yet. When your transition
            reaches the stage where portal access opens, we will link your
            case here and let you know. If you think a case should already
            be linked, reply to any email from us or call us and we will
            sort it out.
          </p>
        </section>
      </main>
    );
  }

  const { case: requested } = await searchParams;
  const selected =
    access.find((a) => a.case_id === requested) ?? access[0]!;
  const caseId = selected.case_id;

  const [status, documents, messages] = await Promise.all([
    getCaseStatus(supabase, caseId),
    getDocumentsNeeded(supabase, caseId),
    getMessages(supabase, caseId),
  ]);

  // Picker labels: prefer the client name from each case's status row.
  let pickerLabels = new Map<string, string>();
  if (access.length > 1) {
    const statuses = await Promise.all(
      access.map((a) => getCaseStatus(supabase, a.case_id))
    );
    pickerLabels = new Map(
      statuses
        .filter((s): s is ClientCaseStatus => s !== null)
        .map((s) => [s.case_id, s.client_name])
    );
  }

  return (
    <main>
      <h1 className="portal-h1">
        {status ? status.client_name : "Your transition"}
      </h1>
      <p className="portal-sub">Here is where things stand.</p>

      {access.length > 1 ? (
        <nav className="portal-picker" aria-label="Your cases">
          {access.map((a) => (
            <Link
              key={a.case_id}
              href={`/portal?case=${encodeURIComponent(a.case_id)}`}
              aria-current={a.case_id === caseId ? "true" : undefined}
            >
              {pickerLabels.get(a.case_id) ?? a.case_id}
            </Link>
          ))}
        </nav>
      ) : null}

      {/* 1 — Where things stand */}
      <section className="portal-card">
        <h2>Where things stand</h2>
        {status ? (
          <>
            <p className="portal-phase">{plainPhase(status.phase)}</p>
            {status.next_step ? (
              <p className="portal-next-step">{status.next_step}</p>
            ) : null}
          </>
        ) : (
          <p className="portal-empty">
            Your case status is not available yet. Check back soon — or send
            us a message below and we will update you.
          </p>
        )}
      </section>

      {/* 2 — The four gates (RULED D5 A names) */}
      {status ? (
        <section className="portal-card">
          <h2>Your path to closing</h2>
          <ul className="portal-gates">
            {GATE_DEFS.map((g) => {
              const cleared = status[g.key] === "cleared";
              return (
                <li
                  key={g.key}
                  className={`portal-gate${cleared ? " is-cleared" : ""}`}
                >
                  <span className="portal-gate-dot" aria-hidden="true">
                    {cleared ? "✓" : ""}
                  </span>
                  <div>
                    <p className="portal-gate-name">{g.name}</p>
                    <p className="portal-gate-meta">
                      {g.gate} · {g.day} · {cleared ? "Cleared" : "Pending"}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {/* 3 — Documents still needed from you (D4 A: client-actionable only) */}
      <section className="portal-card">
        <h2>Documents still needed from you</h2>
        {documents.length > 0 ? (
          <ul className="portal-docs">
            {documents.map((d, i) => (
              <li key={`${d.case_id}-${i}`}>{d.title}</li>
            ))}
          </ul>
        ) : (
          <p className="portal-empty">
            Nothing right now — we have everything we need from you.
          </p>
        )}
      </section>

      {/* 4 — Next call (only when present in the case data) */}
      {status?.next_call_at ? (
        <section className="portal-card">
          <h2>Next call</h2>
          <p className="portal-call-when">{formatWhen(status.next_call_at)}</p>
          {status.next_call_label ? (
            <p className="portal-call-label">{status.next_call_label}</p>
          ) : null}
        </section>
      ) : null}

      {/* 5 — Messages (D3 A; 1-business-day reply standard stated) */}
      <section className="portal-card">
        <h2>Messages</h2>
        {messages.length > 0 ? (
          <ul className="portal-thread">
            {messages.map((m) => {
              const mine = m.author_id === user.id;
              const who = mine
                ? "You"
                : m.author_role === "admin"
                  ? "Forhemit"
                  : "Case viewer";
              return (
                <li
                  key={m.id}
                  className={`portal-msg${mine ? " is-mine" : ""}`}
                >
                  <p className="portal-msg-meta">
                    {who} · {formatWhenShort(m.created_at)}
                  </p>
                  <p className="portal-msg-body">{m.body}</p>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="portal-empty">
            No messages yet. Send the first one below.
          </p>
        )}
        <MessageComposer caseId={caseId} userId={user.id} />
        <p className="portal-reply-standard">
          We reply within one business day.
        </p>
      </section>
    </main>
  );
}
