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
  if (!apiKey) return;

  const to =
    process.env.AGENT_EMAIL?.trim() ||
    process.env.GMAIL_FORWARD_TARGET?.trim() ||
    "contact@forhemit.com";

  try {
    await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Forhemit Portal <deals@forhemit.com>",
        to: [to],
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
  } catch {
    // Fire-and-forget: never fail the client's saved message if email fails.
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
