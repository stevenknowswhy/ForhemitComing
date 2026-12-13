// Client portal message post endpoint (B5 SLA alert).
// Uses the RLS-bound server Supabase client (signed-in client's session —
// never the service-role key) so Postgres RLS enforces has_case_access(case_id),
// author_id = auth.uid(), and author_role = 'client'. After a successful insert,
// sends a best-effort email alert via Resend so Forhemit never misses the
// 1-business-day reply standard.

import { createClient } from "@/lib/supabase/server";

const RESEND_API_URL = "https://api.resend.com/emails";

async function notifyAdminNewPortalMessage(params: {
  caseId: string;
  senderEmail: string | null;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Was a silent return until 2026-12-09: a missing key and a rejected
    // send were indistinguishable from success. Log every failure path.
    console.error(
      "[portal-messages] alert skipped: RESEND_API_KEY is not set in this environment"
    );
    return;
  }

  // Recipients (ruled by Stefano 2026-12-09): the configured agent
  // address PLUS Stefano and Muse's mailbox on every alert, so all
  // three keep a record of the conversation — Muse can answer at once
  // when the answer is certain, or flag the thread for Stefano when it
  // is his to answer. Before this, the alert went only to
  // agent@email.forhemit.com, a mailbox nobody reads, so delivered
  // alerts were effectively invisible.
  const primary =
    process.env.AGENT_EMAIL?.trim() ||
    process.env.GMAIL_FORWARD_TARGET?.trim() ||
    "contact@forhemit.com";
  const to = [
    ...new Set([
      primary,
      "stefano.stokes@forhemit.com",
      "ah-yeon-94103@muse.ai",
    ]),
  ];

  try {
    const resendApiUrl = process.env.RESEND_API_URL?.trim() || RESEND_API_URL;
    const res = await fetch(resendApiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // The production RESEND_API_KEY is authorized to send from
        // email.forhemit.com only — sending from the root domain earned a
        // Resend 403 ("This API key is not authorized to send emails from
        // forhemit.com", captured live 2026-12-09). Keep this From on the
        // subdomain unless the key is replaced with a root-domain one.
        from: "Forhemit Portal <deals@email.forhemit.com>",
        to,
        subject: `New client portal message — Case ${params.caseId}`,
        text: [
          `A client posted a new message in the Forhemit portal for case ${params.caseId}.`,
          params.senderEmail ? `Sender: ${params.senderEmail}` : null,
          "",
          "For confidentiality, message contents are not included in email.",
          "Read and reply within one business day at:",
          "https://www.forhemit.com/admin/messages",
        ]
          .filter((line) => line !== null)
          .join("\n"),
      }),
    });
    if (!res.ok) {
      // A rejected send (bad/restricted API key, unverified domain, …)
      // resolves normally — fetch only throws on network errors — so
      // without this check the failure is invisible everywhere: no email,
      // no Resend log entry, no server log. (Found live 2026-12-09: the
      // alert for a real client message never reached Resend and nothing
      // anywhere recorded why.)
      const detail = await res.text().catch(() => "");
      console.error(
        `[portal-messages] alert send failed: Resend HTTP ${res.status} for case ${params.caseId} to ${to.join(", ")}: ${detail.slice(0, 500)}`
      );
    }
  } catch (err) {
    // Fire-and-forget: never fail the client's saved message if email
    // fails — but log it, so the failure is diagnosable after the fact.
    console.error(
      `[portal-messages] alert send threw for case ${params.caseId} to ${to.join(", ")}:`,
      err
    );
  }
}

export async function POST(request: Request) {
  const supabase = await createClient();
  if (!supabase) {
    return Response.json(
      { error: "Supabase is not configured in this environment." },
      { status: 503 }
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const caseId =
    typeof (payload as { case_id?: unknown })?.case_id === "string"
      ? (payload as { case_id: string }).case_id.trim()
      : "";
  const body =
    typeof (payload as { body?: unknown })?.body === "string"
      ? (payload as { body: string }).body.trim()
      : "";

  if (!caseId) {
    return Response.json({ error: "Missing case_id" }, { status: 400 });
  }
  if (!body || body.length > 4000) {
    return Response.json(
      { error: "Message must be between 1 and 4,000 characters." },
      { status: 400 }
    );
  }

  const { error: insertError } = await supabase.from("portal_messages").insert({
    case_id: caseId,
    author_id: user.id,
    author_role: "client",
    body,
  });

  if (insertError) {
    return Response.json({ error: insertError.message }, { status: 403 });
  }

  await notifyAdminNewPortalMessage({
    caseId,
    senderEmail: user.email ?? null,
  });

  return Response.json({ ok: true }, { status: 201 });
}
