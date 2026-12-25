import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { COOKIE_NAME, verifyAdminSession } from "@/lib/admin-session";
import { updateSession } from "@/lib/supabase/middleware";
import { hasVerifiedMfa, needsMfaChallenge, needsMfaEnrollment } from "@/lib/supabase/mfa";

/**
 * Phase C of the CSP rewrite (scoped 2026-12-16): a strict policy sent
 * as Report-Only alongside the enforcing policy in next.config.js. It
 * mirrors the enforcing directives minus script-src 'unsafe-inline' and
 * 'unsafe-eval', so violation reports show what a strict policy would
 * actually block on real traffic (eval dependents, unexpected inline or
 * third-party scripts) before anything is enforced. Known noise: the
 * Next.js flight-data scripts are inline by design and will report as
 * blocked-uri "inline"; they are expected and filtered in analysis.
 *
 * Sent on a sample of document responses only (about 1 in 10) to keep
 * report volume manageable. Reports go to the first-party
 * /api/csp-report route, which logs them compactly.
 */
const CSP_REPORT_ONLY = [
  "default-src 'self'",
  "script-src 'self' https://js.stripe.com https://uploadthing.com https://cdn.jsdelivr.net https://static.cloudflareinsights.com https://vercel.live https://*.vercel.live https://us-assets.i.posthog.com https://www.googletagmanager.com https://connect.facebook.net",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net",
  "font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net https://frontend-cdn.perplexity.ai",
  "img-src 'self' data: https: blob:",
  "media-src 'self' https://videos.pexels.com",
  "connect-src 'self' https://api.convex.dev https://uploadthing.com wss://uploadthing.com https://earnest-dinosaur-711.convex.cloud wss://earnest-dinosaur-711.convex.cloud https://*.supabase.co wss://*.supabase.co https://vercel.live https://*.vercel.live https://us.i.posthog.com https://us-assets.i.posthog.com https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://www.facebook.com https://connect.facebook.net",
  "worker-src 'self' blob:",
  "frame-src 'self' https://js.stripe.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "report-uri /api/csp-report",
].join("; ");

function maybeAddCspReportOnly(
  request: NextRequest,
  response: NextResponse,
): NextResponse {
  const dest = request.headers.get("sec-fetch-dest");
  const accept = request.headers.get("accept") || "";
  const isDocument = dest ? dest === "document" : accept.includes("text/html");
  if (!isDocument) return response;
  if (Math.random() >= 0.1) return response;
  response.headers.set("Content-Security-Policy-Report-Only", CSP_REPORT_ONLY);
  return response;
}

const markdownRoutes: Record<string, string> = {
  '/': `# Forhemit

Founder succession through employee ownership, with ESOP structuring and post-close stewardship support.

## Navigation

- [About](/about)
- [Blog](/blog)
- [Contact](/contact)
- [FAQ](/faq)
- [Business Owners](/business-owners)
- [Brokers](/brokers)
- [Lenders](/lenders)
- [Accounting Firms](/accounting-firms)
- [Legal Practices](/legal-practices)
- [Wealth Managers](/wealth-managers)
- [Appraisers](/appraisers)

## Services

Forhemit helps business owners transition their companies to employee ownership through ESOPs (Employee Stock Ownership Plans).

[Learn more](/introduction)
`,
  '/about': `# About Forhemit

Forhemit PBC is a public benefit corporation dedicated to helping founders exit through employee ownership.
`,
  '/faq': `# Frequently Asked Questions

Find answers to common questions about ESOPs and founder succession.
`,
  '/introduction': `# Introduction to ESOPs

Learn how Employee Stock Ownership Plans work and how they can benefit your business.
`,
}

const ADMIN_LOGIN = "/admin/login";
const ADMIN_LOGOUT = "/admin/logout";

async function adminAuthResponse(
  request: NextRequest,
  supabaseUser: { app_metadata?: Record<string, unknown> } | null,
  aal: { currentLevel: string | null; nextLevel: string | null } | null
): Promise<NextResponse | null> {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/admin")) return null;
  if (pathname === ADMIN_LOGIN || pathname.startsWith(`${ADMIN_LOGOUT}`)) {
    return null;
  }

  // Dual-accept (B3 Option A): allow either a verified Supabase Auth admin
  // session (app_metadata.role === "admin") OR the existing ADMIN_TOKEN cookie.
  // Fail-closed: if neither is valid (including when ADMIN_TOKEN is unset),
  // redirect to /admin/login.
  const sbRole = supabaseUser?.app_metadata?.role;
  if (sbRole === "admin") {
    // Step 6 MFA gate: an admin who has enrolled a verified TOTP factor
    // must complete the code challenge in this session before any admin
    // page is served (employee access requires verified AAL2). /login/mfa
    // is not under /admin, so the challenge page itself can never loop
    // here. The ADMIN_TOKEN path below is unaffected.
    if (needsMfaChallenge(aal?.currentLevel, aal?.nextLevel)) {
      const url = request.nextUrl.clone();
      url.pathname = "/login/mfa";
      url.search = "";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
    // F4: an admin with no verified factor enrolled (aal1 session, aal1
    // ceiling) used to pass this gate outright. Employee access now
    // requires AAL2, so that state routes to mandatory enrollment on
    // /admin/security instead. That page is exempt from this redirect so
    // it can serve the enrollment UI itself. Missing assurance data
    // (aal null) is handled by the fail-closed check just below.
    if (
      needsMfaEnrollment(aal?.currentLevel, aal?.nextLevel) &&
      pathname !== "/admin/security"
    ) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/security";
      url.search = "";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
    // F4 remainder: when the assurance lookup itself failed (aal null),
    // the gate used to wave the session through. Fail closed instead:
    // send the admin to the challenge page, which re-reads the session
    // client-side and surfaces any real error. /admin/security stays
    // reachable so enrollment is never blocked by the failure it is
    // meant to fix. /login/mfa is not under /admin, so this cannot loop
    // with the gate. The check is on the level itself, not on the
    // lookup result being present: a result with empty levels (null
    // currentLevel) fails it too. States already routed above (challenge
    // owed, enrollment owed) never reach this line in a worse state:
    // challenge owed lands on the same page, enrollment owed was routed
    // to /admin/security first.
    if (!hasVerifiedMfa(aal?.currentLevel) && pathname !== "/admin/security") {
      const url = request.nextUrl.clone();
      url.pathname = "/login/mfa";
      url.search = "";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
    return null;
  }

  const secret = process.env.ADMIN_TOKEN;
  if (secret?.length) {
    const cookie = request.cookies.get(COOKIE_NAME)?.value;
    const ok = await verifyAdminSession(cookie, secret);
    if (ok) return null;
  }

  const url = request.nextUrl.clone();
  url.pathname = ADMIN_LOGIN;
  url.searchParams.set("next", pathname);
  return NextResponse.redirect(url);
}


/**
 * Blog unknown-slug guard (D15, ruled 2026-11-30). Unknown /blog/<slug>
 * requests 500 inside the article route before its notFound() can run
 * (PR #94 residual). This guard resolves the slug against Convex first:
 * a confirmed miss is rewritten to a path that has no route, so Next
 * serves its routing-level 404 — the site's real 404 page with a real
 * 404 status. (PR #99 first rewrote to a minimal page calling
 * notFound(); live verification showed that returns the 404 content
 * with a 200 status — a soft-404 — because the streamed shell commits
 * 200 before notFound() resolves.) Any doubt — Convex error, timeout,
 * or the post exists — falls through to the article route unchanged.
 * The three essay slugs never reach here: the next.config redirects
 * for them run before middleware.
 */
async function blogSlugGuard(
  request: NextRequest
): Promise<NextResponse | null> {
  const match = request.nextUrl.pathname.match(/^\/blog\/([^/]+)$/);
  if (!match) return null;
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!convexUrl) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${convexUrl}/api/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: "posts:getBySlug",
        args: { slug: decodeURIComponent(match[1]) },
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = (await res.json()) as { status?: string; value?: unknown };
    if (data.status === "success" && data.value === null) {
      const url = request.nextUrl.clone();
      url.pathname = "/blog-article-not-found";
      url.search = "";
      return NextResponse.rewrite(url);
    }
    return null;
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  // ── F1 host redirect (D4 cleanup, ruled 2026-11-29) — SEPARATE from the
  // D2 fee conforming pass; can be split into its own PR. The project's
  // default Vercel domain must not serve a second copy of the site:
  // permanently redirect it to the canonical domain, preserving path+query.
  if (request.headers.get("host") === "forhemit-coming.vercel.app") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = "www.forhemit.com";
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  const accept = request.headers.get('accept') || ''
  const { pathname } = request.nextUrl;

  if (accept.includes('text/markdown')) {
    const markdown = markdownRoutes[pathname]
    if (markdown) {
      return new NextResponse(markdown, {
        status: 200,
        headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
      })
    }
    return new NextResponse('Not found', { status: 404 })
  }

  // ── Wave 6 Step 5: Supabase session refresh, running ALONGSIDE the
  // ADMIN_TOKEN gate below (which is unchanged). Scoped to the paths that
  // actually read a session (portal, admin, login, their API routes, and
  // the auth callback): public marketing pages never read the session
  // server-side, so refreshing one there was a Supabase round trip on
  // every page view for nothing.
  let supabaseResponse = NextResponse.next({ request });
  let supabaseUser: { app_metadata?: Record<string, unknown> } | null = null;
  let supabaseAal: { currentLevel: string | null; nextLevel: string | null } | null =
    null;

  if (needsSession(pathname)) {
    const session = await updateSession(request);
    supabaseResponse = session.response;
    supabaseUser = session.user;
    supabaseAal = session.aal;

    // /portal/* requires a Supabase session; /admin/* dual-accepts either a
    // Supabase admin session or the existing ADMIN_TOKEN cookie (B3 Option A).
    if (
      (pathname === "/portal" || pathname.startsWith("/portal/")) &&
      !supabaseUser
    ) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.search = "";
      return NextResponse.redirect(url);
    }

    const adminRes = await adminAuthResponse(request, supabaseUser, supabaseAal);
    if (adminRes) return adminRes;
  }

  const blogRes = await blogSlugGuard(request);
  if (blogRes) return maybeAddCspReportOnly(request, blogRes);

  return maybeAddCspReportOnly(request, supabaseResponse);
}

/**
 * Paths whose pages or route handlers read the Supabase session. The
 * session refresh (and the portal/admin gates built on it) run only for
 * these; everything else passes straight through.
 */
function needsSession(pathname: string): boolean {
  return (
    pathname === "/portal" ||
    pathname.startsWith("/portal/") ||
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/login" ||
    pathname.startsWith("/login/") ||
    pathname.startsWith("/api/portal/") ||
    pathname.startsWith("/api/admin/") ||
    pathname.startsWith("/auth/")
  );
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|ingest(?:/|$)|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
