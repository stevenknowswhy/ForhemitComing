// /admin/client-access (Phase 2 Step 8) — invite clients to the portal and
// see who currently has access. Lives inside the (esop) admin chrome; the
// /admin middleware (ADMIN_TOKEN session) gates it like every admin page.
// All reads are server-side via the service-role admin lib; auth-user
// emails come from the Auth Admin API (case_access stores user ids only).

import { sbGet, supabaseConfigured } from "../../lib/supabase";
import type { CaseAccessRow } from "../../../portal/lib/types";
import { listAuthUsers } from "./lib/auth-admin";
import InviteForm, { type InviteCaseOption } from "./InviteForm";
import RevokeButton from "./RevokeButton";

export const dynamic = "force-dynamic";

interface CaseLite extends InviteCaseOption {
  phase: string;
}

interface GrantRow extends CaseAccessRow {
  email: string;
  clientName: string;
}

async function loadData(): Promise<{
  cases: CaseLite[];
  grants: GrantRow[];
}> {
  const [cases, access, users] = await Promise.all([
    sbGet<CaseLite[]>("cases?select=id,client_name,phase&order=id"),
    sbGet<CaseAccessRow[]>(
      "case_access?select=user_id,case_id,access,granted_at,granted_by&order=granted_at.desc"
    ),
    listAuthUsers().catch(() => []),
  ]);
  const emailById = new Map(users.map((u) => [u.id, u.email ?? u.id]));
  const nameByCase = new Map(cases.map((c) => [c.id, c.client_name]));
  const grants = access.map((a) => ({
    ...a,
    email: emailById.get(a.user_id) ?? a.user_id,
    clientName: nameByCase.get(a.case_id) ?? a.case_id,
  }));
  return { cases, grants };
}

export default async function ClientAccessPage() {
  if (!supabaseConfigured()) {
    return (
      <main style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>
          Client access
        </h1>
        <p className="text-sm opacity-75">
          Supabase is not configured on the server, so invites cannot be sent
          from here yet.
        </p>
      </main>
    );
  }

  let cases: CaseLite[] = [];
  let grants: GrantRow[] = [];
  let loadError: string | null = null;
  try {
    ({ cases, grants } = await loadData());
  } catch (e) {
    loadError = e instanceof Error ? e.message : String(e);
  }

  return (
    <main style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>
        Client access
      </h1>
      <p className="text-sm opacity-75" style={{ marginBottom: 20 }}>
        Invite a client to their portal (Step 8). The invite email signs them
        in with a magic link; their portal shows only the case you pick.
        Stage 4→5 only — no self-serve sign-up exists.
      </p>

      {loadError ? (
        <p className="text-sm text-red-700" role="alert">
          Could not load cases/access: {loadError}
        </p>
      ) : (
        <>
          <InviteForm cases={cases} />

          <h2
            style={{ fontSize: 17, fontWeight: 600, margin: "32px 0 10px" }}
          >
            Current portal access
          </h2>
          {grants.length === 0 ? (
            <p className="text-sm opacity-75">No client access granted yet.</p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table
                className="text-sm"
                style={{ borderCollapse: "collapse", minWidth: 560 }}
              >
                <thead>
                  <tr>
                    {["Viewer", "Case", "Access", "Granted", "Actions"].map((h) => (
                      <th
                        key={h}
                        style={{
                          textAlign: "left",
                          padding: "6px 12px 6px 0",
                          borderBottom: "1px solid rgba(0,0,0,0.15)",
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {grants.map((g) => (
                    <tr key={`${g.user_id}-${g.case_id}`}>
                      <td style={{ padding: "6px 12px 6px 0" }}>{g.email}</td>
                      <td style={{ padding: "6px 12px 6px 0" }}>
                        {g.clientName} ({g.case_id})
                      </td>
                      <td style={{ padding: "6px 12px 6px 0" }}>{g.access}</td>
                      <td style={{ padding: "6px 12px 6px 0" }}>
                        {new Date(g.granted_at).toLocaleDateString("en-US", {
                          timeZone: "America/Los_Angeles",
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </td>
                      <td style={{ padding: "6px 0" }}>
                        <RevokeButton
                          userId={g.user_id}
                          caseId={g.case_id}
                          email={g.email}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </main>
  );
}
