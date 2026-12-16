// @vitest-environment node
// Route tests for POST /api/csp-report (CSP Report-Only evidence sink).

import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "./route";

afterEach(() => {
  vi.restoreAllMocks();
});

function reportRequest(body: unknown): Request {
  return new Request("https://www.forhemit.com/api/csp-report", {
    method: "POST",
    headers: { "Content-Type": "application/csp-report" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("POST /api/csp-report", () => {
  it("accepts a classic report-uri body and logs it compactly", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const res = await POST(
      reportRequest({
        "csp-report": {
          "document-uri": "https://www.forhemit.com/pricing?x=1",
          "effective-directive": "script-src",
          "blocked-uri": "eval",
        },
      }),
    );
    expect(res.status).toBe(204);
    expect(log).toHaveBeenCalledTimes(1);
    const line = JSON.parse(log.mock.calls[0][0] as string) as Record<
      string,
      string
    >;
    expect(line).toEqual({
      kind: "csp-report",
      directive: "script-src",
      blocked: "eval",
      page: "/pricing",
    });
  });

  it("accepts a Reporting API array body", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const res = await POST(
      reportRequest([
        {
          type: "csp-violation",
          body: {
            documentURL: "https://www.forhemit.com/blog/some-post",
            effectiveDirective: "script-src-elem",
            blockedURL: "inline",
          },
        },
      ]),
    );
    expect(res.status).toBe(204);
    expect(log).toHaveBeenCalledTimes(1);
    const line = JSON.parse(log.mock.calls[0][0] as string) as Record<
      string,
      string
    >;
    expect(line.directive).toBe("script-src-elem");
    expect(line.page).toBe("/blog/some-post");
  });

  it("returns 204 and logs nothing for a malformed body", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const res = await POST(reportRequest("not json"));
    expect(res.status).toBe(204);
    expect(log).not.toHaveBeenCalled();
  });

  it("rejects an oversized body", async () => {
    const res = await POST(reportRequest("x".repeat(40_000)));
    expect(res.status).toBe(413);
  });
});
