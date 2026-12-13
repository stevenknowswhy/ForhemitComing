import crypto from "node:crypto";
import http from "node:http";

const PORT = Number(process.env.PORT || 4555);
const HOST = "127.0.0.1";

function createInitialState() {
  const now = new Date().toISOString();
  return {
    users: [],
    cases: [
      {
        id: "TEST-001",
        client_name: "Acme Manufacturing",
        phase: "discovery",
      },
    ],
    clientCaseStatus: [
      {
        id: "TEST-001",
        client_name: "Acme Manufacturing",
        phase: "discovery",
        engagement_path: "managed",
        gate_1_cleared: false,
        gate_2_cleared: false,
        gate_3_cleared: false,
        gate_4_cleared: false,
        documents_ready_at: null,
        updated_at: now,
      },
    ],
    clientDocumentsNeeded: [
      {
        case_id: "TEST-001",
        title: "Last 3 years financial statements",
        due_at: null,
      },
    ],
    caseAccess: [],
    portalMessages: [],
    manualLog: [],
    magicLinks: new Map(),
    inbox: [],
    emailSeq: 0,
    msgSeq: 0,
    logSeq: 0,
  };
}

let state = createInitialState();

function json(res, status, data, extraHeaders = {}) {
  const body = data === undefined ? "" : JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json",
    ...extraHeaders,
  });
  res.end(body);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function base64url(input) {
  return Buffer.from(JSON.stringify(input)).toString("base64url");
}

function mintJwt(user) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url({ alg: "HS256", typ: "JWT" });
  const payload = base64url({
    aud: "authenticated",
    exp: now + 3600,
    iat: now,
    iss: `http://${HOST}:${PORT}/auth/v1`,
    sub: user.id,
    email: user.email,
    role: "authenticated",
    aal: "aal1",
    amr: [{ method: "otp", timestamp: now }],
    app_metadata: user.app_metadata ?? {},
    user_metadata: user.user_metadata ?? {},
  });
  return `${header}.${payload}.e2e-stub-signature`;
}

function parseBearerUser(req) {
  const auth = req.headers.authorization || "";
  const match = auth.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  const parts = match[1].split(".");
  if (parts.length !== 3) return null;
  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    if (!payload?.sub) return null;
    return state.users.find((u) => u.id === payload.sub) ?? null;
  } catch {
    return null;
  }
}

function filterRows(rows, searchParams) {
  return rows.filter((row) => {
    for (const [key, rawVal] of searchParams.entries()) {
      if (key === "select" || key === "order" || key === "limit") continue;
      if (rawVal.startsWith("eq.")) {
        const expected = rawVal.slice(3);
        if (String(row[key]) !== expected) return false;
      }
    }
    return true;
  });
}

function formatRestResponse(req, res, rows) {
  const accept = String(req.headers.accept || "");
  if (accept.includes("application/vnd.pgrst.object+json")) {
    if (rows.length !== 1) {
      return json(res, 406, {
        code: "PGRST116",
        message: `JSON object requested, multiple (or no) rows returned`,
      });
    }
    return json(res, 200, rows[0]);
  }
  return json(res, 200, rows);
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || "/", `http://${HOST}:${PORT}`);
  const { pathname, searchParams } = reqUrl;
  const method = (req.method || "GET").toUpperCase();

  try {
    // Health / Test control
    if (method === "GET" && pathname === "/__health") {
      return json(res, 200, { ok: true });
    }
    if (method === "POST" && pathname === "/__reset") {
      state = createInitialState();
      return json(res, 200, { ok: true });
    }
    if (method === "GET" && pathname === "/__inbox") {
      return json(res, 200, { emails: state.inbox });
    }

    // Resend capture endpoint
    if (method === "POST" && pathname === "/resend/emails") {
      const body = await readJson(req);
      state.emailSeq += 1;
      state.inbox.push(body);
      return json(res, 200, { id: `email_e2e_${state.emailSeq}` });
    }

    // Supabase Auth Admin endpoints
    if (method === "GET" && pathname === "/auth/v1/admin/users") {
      return json(res, 200, { users: state.users });
    }
    if (method === "POST" && pathname === "/auth/v1/admin/users") {
      const body = await readJson(req);
      const now = new Date().toISOString();
      const user = {
        id: crypto.randomUUID(),
        aud: "authenticated",
        role: "authenticated",
        email: String(body.email || "").toLowerCase(),
        email_confirmed_at: body.email_confirm ? now : null,
        confirmed_at: body.email_confirm ? now : null,
        app_metadata: {
          provider: "email",
          providers: ["email"],
          ...(body.app_metadata ?? {}),
        },
        user_metadata: body.user_metadata ?? {},
        created_at: now,
        updated_at: now,
        factors: [],
      };
      state.users.push(user);
      return json(res, 200, user);
    }
    const adminUserMatch = pathname.match(/^\/auth\/v1\/admin\/users\/([^/]+)$/);
    if (adminUserMatch) {
      const userId = adminUserMatch[1];
      const idx = state.users.findIndex((u) => u.id === userId);
      if (idx === -1) {
        return json(res, 404, { error: "not_found", msg: "User not found" });
      }
      if (method === "PUT") {
        const body = await readJson(req);
        state.users[idx] = {
          ...state.users[idx],
          ...(body.app_metadata ? { app_metadata: body.app_metadata } : {}),
          ...(body.user_metadata ? { user_metadata: body.user_metadata } : {}),
          updated_at: new Date().toISOString(),
        };
        return json(res, 200, state.users[idx]);
      }
      if (method === "DELETE") {
        state.users.splice(idx, 1);
        return json(res, 200, {});
      }
    }
    if (method === "POST" && pathname === "/auth/v1/admin/generate_link") {
      const body = await readJson(req);
      const email = String(body.email || "").toLowerCase();
      const user = state.users.find((u) => u.email === email);
      if (!user) {
        return json(res, 404, { error: "user_not_found", msg: "User not found" });
      }
      const hashedToken = crypto.randomBytes(24).toString("hex");
      state.magicLinks.set(hashedToken, {
        email: user.email,
        type: body.type || "magiclink",
        used: false,
        expiresAt: Date.now() + 3600_000,
      });
      return json(res, 200, {
        ...user,
        hashed_token: hashedToken,
        action_link: `http://${HOST}:${PORT}/auth/v1/verify?token=${hashedToken}&type=magiclink`,
      });
    }

    // Supabase Auth Public endpoints
    if (method === "POST" && pathname === "/auth/v1/verify") {
      const body = await readJson(req);
      const tokenHash = String(body.token_hash || "");
      const link = state.magicLinks.get(tokenHash);
      if (
        !link ||
        link.used ||
        link.expiresAt <= Date.now() ||
        (body.type && body.type !== link.type)
      ) {
        return json(res, 403, {
          code: "otp_expired",
          error: "access_denied",
          error_description: "Email link is invalid or has expired",
          msg: "Email link is invalid or has expired",
        });
      }
      link.used = true;
      const user = state.users.find((u) => u.email === link.email);
      if (!user) {
        return json(res, 403, {
          code: "otp_expired",
          error: "access_denied",
          msg: "User not found",
        });
      }
      const accessToken = mintJwt(user);
      const expiresAt = Math.floor(Date.now() / 1000) + 3600;
      return json(res, 200, {
        access_token: accessToken,
        token_type: "bearer",
        expires_in: 3600,
        expires_at: expiresAt,
        refresh_token: `refresh-${user.id}`,
        user,
      });
    }
    if (method === "GET" && pathname === "/auth/v1/user") {
      const user = parseBearerUser(req);
      if (!user) {
        return json(res, 401, { error: "unauthorized", msg: "Invalid token" });
      }
      return json(res, 200, user);
    }
    if (method === "POST" && pathname === "/auth/v1/logout") {
      res.writeHead(204);
      return res.end();
    }

    // PostgREST /rest/v1/* endpoints
    if (pathname.startsWith("/rest/v1/")) {
      const table = pathname.slice("/rest/v1/".length);
      const authHeader = req.headers.authorization || "";
      const isServiceRole = authHeader === "Bearer e2e-service-role-key";
      const isAnon = authHeader === "Bearer e2e-anon-key";
      const caller = isServiceRole || isAnon ? null : parseBearerUser(req);

      if (!isServiceRole && !isAnon && !caller) {
        return json(res, 401, { message: "Invalid JWT" });
      }

      if (table === "cases" && method === "GET") {
        if (!isServiceRole) return formatRestResponse(req, res, []);
        return formatRestResponse(req, res, filterRows(state.cases, searchParams));
      }

      if (table === "sync_health" && method === "GET") {
        if (!isServiceRole) return formatRestResponse(req, res, []);
        return formatRestResponse(req, res, []);
      }

      if (table === "case_access") {
        if (method === "GET") {
          if (isAnon) return formatRestResponse(req, res, []);
          let rows = filterRows(state.caseAccess, searchParams);
          if (caller) {
            rows = rows.filter((r) => r.user_id === caller.id);
          }
          return formatRestResponse(req, res, rows);
        }
        if (method === "POST") {
          if (!isServiceRole) return json(res, 403, { message: "Forbidden" });
          const body = await readJson(req);
          const row = {
            ...body,
            granted_at: new Date().toISOString(),
          };
          state.caseAccess.push(row);
          return json(res, 201, [row]);
        }
        if (method === "DELETE") {
          if (!isServiceRole) return json(res, 403, { message: "Forbidden" });
          const toDelete = new Set(filterRows(state.caseAccess, searchParams));
          state.caseAccess = state.caseAccess.filter((r) => !toDelete.has(r));
          return json(res, 200, []);
        }
      }

      if (table === "manual_log") {
        if (method === "GET") {
          if (!isServiceRole) return formatRestResponse(req, res, []);
          return formatRestResponse(
            req,
            res,
            filterRows(state.manualLog, searchParams),
          );
        }
        if (method === "POST") {
          if (!isServiceRole) return json(res, 403, { message: "Forbidden" });
          const body = await readJson(req);
          state.logSeq += 1;
          const row = {
            id: state.logSeq,
            created_at: new Date().toISOString(),
            ...body,
          };
          state.manualLog.push(row);
          return json(res, 201, [row]);
        }
      }

      if (table === "client_case_status" && method === "GET") {
        if (isAnon) return formatRestResponse(req, res, []);
        let rows = filterRows(state.clientCaseStatus, searchParams);
        if (caller) {
          const allowed = new Set(
            state.caseAccess
              .filter((a) => a.user_id === caller.id)
              .map((a) => a.case_id),
          );
          rows = rows.filter((r) => allowed.has(r.id));
        }
        return formatRestResponse(req, res, rows);
      }

      if (table === "client_documents_needed" && method === "GET") {
        if (isAnon) return formatRestResponse(req, res, []);
        let rows = filterRows(state.clientDocumentsNeeded, searchParams);
        if (caller) {
          const allowed = new Set(
            state.caseAccess
              .filter((a) => a.user_id === caller.id)
              .map((a) => a.case_id),
          );
          rows = rows.filter((r) => allowed.has(r.case_id));
        }
        return formatRestResponse(req, res, rows);
      }

      if (table === "portal_messages") {
        if (method === "GET") {
          if (isAnon) return formatRestResponse(req, res, []);
          let rows = filterRows(state.portalMessages, searchParams);
          if (caller) {
            const allowed = new Set(
              state.caseAccess
                .filter((a) => a.user_id === caller.id)
                .map((a) => a.case_id),
            );
            rows = rows.filter((r) => allowed.has(r.case_id));
          }
          return formatRestResponse(req, res, rows);
        }
        if (method === "POST") {
          const body = await readJson(req);
          if (!isServiceRole) {
            if (!caller) {
              return json(res, 401, { message: "Unauthorized" });
            }
            const hasAccess = state.caseAccess.some(
              (a) => a.user_id === caller.id && a.case_id === body.case_id,
            );
            if (!hasAccess) {
              return json(res, 403, {
                code: "42501",
                message: "new row violates row-level security policy",
              });
            }
          }
          state.msgSeq += 1;
          const row = {
            id: `msg_${state.msgSeq}`,
            created_at: new Date().toISOString(),
            ...body,
          };
          state.portalMessages.push(row);
          return formatRestResponse(req, res, [row]);
        }
      }
    }

    return json(res, 404, { error: `Unhandled stub route: ${method} ${pathname}` });
  } catch (err) {
    return json(res, 500, {
      error: err instanceof Error ? err.message : String(err),
    });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`portal-e2e-stub listening on http://${HOST}:${PORT}`);
});
