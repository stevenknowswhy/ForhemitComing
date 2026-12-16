import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * First-party sink for Content-Security-Policy-Report-Only violation
 * reports (Phase C of the CSP rewrite, scoped 2026-12-16). Browsers POST
 * here because the report-only policy in middleware.ts names this route
 * in its report-uri directive. Each report is logged as one compact
 * line so the evidence phase can be analysed from the Vercel logs:
 * which directives fire, on which pages, and for what blocked URI.
 * Nothing is stored and nothing is returned beyond a 204.
 *
 * Accepts both wire formats: the classic report-uri body
 * ({ "csp-report": { ... } }) and a Reporting API array
 * ([{ "type": "csp-violation", "body": { ... } }]).
 */

type CspReportBody = {
  "document-uri"?: string;
  "effective-directive"?: string;
  "violated-directive"?: string;
  "blocked-uri"?: string;
  documentURL?: string;
  effectiveDirective?: string;
  blockedURL?: string;
};

function compact(body: CspReportBody): Record<string, string> {
  const rawDoc = body["document-uri"] || body.documentURL || "";
  let path = rawDoc;
  try {
    path = new URL(rawDoc).pathname;
  } catch {
    // Keep the raw value if it is not a parseable URL.
  }
  return {
    kind: "csp-report",
    directive:
      body["effective-directive"] ||
      body.effectiveDirective ||
      body["violated-directive"] ||
      "",
    blocked: (body["blocked-uri"] || body.blockedURL || "").slice(0, 120),
    page: path.slice(0, 200),
  };
}

export async function POST(request: Request) {
  try {
    const text = await request.text();
    if (text.length > 32_768) {
      return new NextResponse(null, { status: 413 });
    }
    const parsed: unknown = JSON.parse(text);

    if (Array.isArray(parsed)) {
      for (const entry of parsed.slice(0, 10)) {
        const body = (entry as { body?: CspReportBody })?.body;
        if (body) console.log(JSON.stringify(compact(body)));
      }
    } else if (parsed && typeof parsed === "object") {
      const report = (parsed as { "csp-report"?: CspReportBody })[
        "csp-report"
      ];
      if (report) console.log(JSON.stringify(compact(report)));
    }
  } catch {
    // A malformed report is not an error worth surfacing to a browser.
  }
  return new NextResponse(null, { status: 204 });
}
