// @vitest-environment node
// Route tests for POST /api/portal/messages (B5 RLS insert + SLA email alert).

import { afterEach, describe, expect, it, vi } from "vitest";

const mockCreateClient = vi.fn();

vi.mock("@/lib/supabase/server", () => ({
  createClient: () => mockCreateClient(),
}));

import { POST } from "./route";

const ORIG_RESEND = process.env.RESEND_API_KEY;
const ORIG_AGENT = process.env.AGENT_EMAIL;

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetAllMocks();
  if (ORIG_RESEND === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = ORIG_RESEND;
  if (ORIG_AGENT === undefined) delete process.env.AGENT_EMAIL;
  else process.env.AGENT_EMAIL = ORIG_AGENT;
});

describe("POST /api/portal/messages", () => {
  it("returns 503 when Supabase is unconfigured", async () => {
    mockCreateClient.mockResolvedValue(null);
    const res = await POST(
      new Request("https://app.test/api/portal/messages", {
        method: "POST",
        body: JSON.stringify({ case_id: "TEST-001", body: "Hello" }),
      })
    );
    expect(res.status).toBe(503);
  });

  it("returns 401 when no user session is active", async () => {
    mockCreateClient.mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    });
    const res = await POST(
      new Request("https://app.test/api/portal/messages", {
        method: "POST",
        body: JSON.stringify({ case_id: "TEST-001", body: "Hello" }),
      })
    );
    expect(res.status).toBe(401);
  });

  it("inserts with author_role='client' and fires Resend alert without body leak", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.AGENT_EMAIL = "owner@forhemit.com";

    const insertMock = vi.fn().mockResolvedValue({ error: null });
    mockCreateClient.mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: { id: "user-123", email: "client@acme.test" } },
        }),
      },
      from: vi.fn().mockReturnValue({ insert: insertMock }),
    });

    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ id: "email-1" }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const res = await POST(
      new Request("https://app.test/api/portal/messages", {
        method: "POST",
        body: JSON.stringify({
          case_id: "TEST-001",
          body: "Confidential EBITDA question",
        }),
      })
    );
    expect(res.status).toBe(201);
    expect(insertMock).toHaveBeenCalledWith({
      case_id: "TEST-001",
      author_id: "user-123",
      author_role: "client",
      body: "Confidential EBITDA question",
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toBe("https://api.resend.com/emails");
    const emailPayload = JSON.parse(String(init.body));
    expect(emailPayload.to).toEqual([
      "owner@forhemit.com",
      "stefano.stokes@forhemit.com",
      "ah-yeon-94103@muse.ai",
    ]);
    expect(emailPayload.text).not.toContain("Confidential EBITDA question");
    expect(emailPayload.text).toContain("/admin/messages");
  });

  it("logs a rejected Resend send instead of swallowing it, and still returns 201", async () => {
    process.env.RESEND_API_KEY = "<redacted>";
    process.env.AGENT_EMAIL = "owner@forhemit.com";

    const insertMock = vi.fn().mockResolvedValue({ error: null });
    mockCreateClient.mockResolvedValue({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: { id: "user-123", email: "client@acme.test" } },
        }),
      },
      from: vi.fn().mockReturnValue({ insert: insertMock }),
    });

    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ message: "API key is invalid" }), {
        status: 401,
      })
    );
    vi.stubGlobal("fetch", fetchMock);
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await POST(
      new Request("https://app.test/api/portal/messages", {
        method: "POST",
        body: JSON.stringify({ case_id: "TEST-001", body: "Hello again" }),
      })
    );

    // The client's message is saved regardless — the alert stays
    // fire-and-forget — but the failure is now on the record.
    expect(res.status).toBe(201);
    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(String(errorSpy.mock.calls[0][0])).toContain("HTTP 401");
    expect(String(errorSpy.mock.calls[0][0])).toContain("TEST-001");
    errorSpy.mockRestore();
  });
});
