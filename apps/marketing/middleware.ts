import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { COOKIE_NAME, verifyAdminSession } from "@/lib/admin-session";
import { updateSession } from "@/lib/supabase/middleware";
import { needsMfaChallenge } from "@/lib/supabase/mfa";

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

const PREVIEW_COOKIE = "forhemit_preview";
const PREVIEW_COOKIE_VALUE = "granted";

function isGateDisabled(): boolean {
  return true;
}

function isPublicPath(pathname: string): boolean {
  if (pathname.startsWith("/_next/")) return true;
  if (pathname === "/favicon.ico") return true;
  if (pathname === "/robots.txt" || pathname === "/sitemap.xml") return true;
  if (pathname === "/manifest.webmanifest") return true;
  if (pathname.startsWith("/icon")) return true;
  if (pathname.startsWith("/api/")) return true;
  if (pathname === "/coming-soon") return true;
  if (/\.(ico|png|jpg|jpeg|svg|gif|webp|txt|xml|webmanifest|woff2?)$/i.test(pathname)) {
    return true;
  }
  return false;
}

function hasPreviewAccess(request: NextRequest): boolean {
  return request.cookies.get(PREVIEW_COOKIE)?.value === PREVIEW_COOKIE_VALUE;
}

/** Dev / Playwright: allow `?preview=true` without a cookie (ignored in production). */
function hasDevPreviewBypass(request: NextRequest): boolean {
  if (process.env.NODE_ENV !== "development") return false;
  return request.nextUrl.searchParams.get("preview") === "true";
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
    // page is served. Sessions without an enrolled factor (aal1/aal1)
    // and the ADMIN_TOKEN path below are unaffected. /login/mfa is not
    // under /admin, so the challenge page itself can never loop here.
    if (needsMfaChallenge(aal?.currentLevel, aal?.nextLevel)) {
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
  // ADMIN_TOKEN gate below (which is unchanged). The refreshed-cookie
  // response is what the pass-through branches at the bottom return.
  const {
    response: supabaseResponse,
    user: supabaseUser,
    aal: supabaseAal,
  } = await updateSession(request);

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

  const blogRes = await blogSlugGuard(request);
  if (blogRes) return blogRes;

  if (isGateDisabled()) {
    return supabaseResponse;
  }

  if (isPublicPath(pathname)) {
    return supabaseResponse;
  }

  if (hasPreviewAccess(request) || hasDevPreviewBypass(request)) {
    return supabaseResponse;
  }

  const url = request.nextUrl.clone();
  url.pathname = "/coming-soon";
  const search = request.nextUrl.search;
  if (pathname !== "/" || search) {
    const nextPath = `${pathname}${search}`;
    url.searchParams.set("next", nextPath);
  } else {
    url.search = "";
  }
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|ingest(?:/|$)|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
