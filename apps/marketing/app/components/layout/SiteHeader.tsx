"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeModeToggle } from "@forhemit/shared/design-system";
import { Wordmark } from "./Wordmark";

/**
 * The one header (D225, gate G4), implementing the ruled chrome:
 * monogram + wordmark (D63); Home · Plans ▾ · Education ▾ · About
 * (D56) with the ruled dropdown contents (D57–D58); the phone as plain
 * text beside the pills (D60); Client Login + Contact pills (D59); the
 * Light/Dark toggle pill beside them (D2–D3). Over the homepage hero it
 * sits on the green tint (D61); on other pages it is a solid deep-green
 * bar (D62). It is never sticky (D55). Mobile gets the deep-green panel
 * with accordion groups (D64). App surfaces keep their own chrome
 * (D69, D216) and chrome-free routes keep their patterns.
 */
const CHROME_FREE_ROUTES = new Set([
  "/coming-soon",
  "/pricing/one-pager",
  "/maintenance",
]);

const CHROME_FREE_PREFIXES = [
  "/admin",
  "/portal",
  "/login",
  "/auth",
  "/pay",
  "/payment",
];

const PLANS_LINKS = [
  { href: "/pricing", label: "Self Guided — $3,000" },
  { href: "/pricing", label: "Managed — from $75,000" },
  { href: "/pricing", label: "Compare the plans" },
];

const EDUCATION_LINKS = [
  { href: "/education/start-here", label: "For owners" },
  { href: "/education/for-professionals", label: "For professionals" },
  { href: "/education", label: "For practitioners" },
];

const LINK_CLASS =
  "font-body text-copy font-semibold text-white/85 transition-colors hover:text-white";

function NavLink({
  href,
  pathname,
  children,
}: {
  href: string;
  pathname: string;
  children: React.ReactNode;
}) {
  const active = pathname === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${LINK_CLASS} ${active ? "underline decoration-2 underline-offset-8" : ""}`}
    >
      {children}
    </Link>
  );
}

function NavDropdown({
  label,
  links,
}: {
  label: string;
  links: { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onFocus={() => setOpen(true)}
        className={LINK_CLASS}
      >
        {label} <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3">
          <div className="divide-y divide-ondeep/10 border border-linestrong bg-deep py-2 shadow-xl">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-5 py-3 text-center font-body text-copy text-white/85 transition-colors hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileGroup({
  label,
  links,
  open,
  onToggle,
  onNavigate,
}: {
  label: string;
  links: { href: string; label: string }[];
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  return (
    <div className="border-t border-ondeep/15">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-center justify-between py-4 font-body text-copy font-semibold text-white"
      >
        {label} <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      {open &&
        links.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            onClick={onNavigate}
            className="block py-2.5 pl-4 font-body text-copy text-white/80"
          >
            {l.label}
          </Link>
        ))}
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  if (!pathname) {
    return null;
  }
  if (
    CHROME_FREE_ROUTES.has(pathname) ||
    CHROME_FREE_PREFIXES.some((p) => pathname.startsWith(p))
  ) {
    return null;
  }

  const overHero = pathname === "/";

  return (
    <header
      data-chrome="site-header"
      className={overHero ? "absolute inset-x-0 top-0 z-50" : "relative z-50"}
    >
      <div className={overHero ? "bg-headertint backdrop-blur-sm" : "bg-deep"}>
        <div className="mx-auto flex w-full max-w-page items-center gap-8 px-5 py-4 sm:px-8 lg:px-12">
          <Link href="/" aria-label="Forhemit — home" className="text-white">
            <Wordmark />
          </Link>

          <nav aria-label="Main" className="ml-auto hidden items-center gap-8 lg:flex">
            <NavLink href="/" pathname={pathname}>
              Home
            </NavLink>
            <NavDropdown label="Plans" links={PLANS_LINKS} />
            <NavDropdown label="Education" links={EDUCATION_LINKS} />
            <NavLink href="/about" pathname={pathname}>
              About
            </NavLink>
          </nav>

          <div className="ml-auto hidden items-center gap-5 lg:flex lg:ml-0">
            <a
              href="tel:+15104054330"
              className="font-body text-copy font-semibold text-white/85 hover:text-white"
            >
              (510) 405-4330
            </a>
            <Link
              href="/login"
              className="rounded-full border border-white/60 px-4 py-1.5 font-body text-small font-semibold text-white transition-colors hover:bg-white hover:text-deep"
            >
              Client Login
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/60 px-4 py-1.5 font-body text-small font-semibold text-white transition-colors hover:bg-white hover:text-deep"
            >
              Contact
            </Link>
            <ThemeModeToggle />
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label="Menu"
            onClick={() => setMobileOpen((o) => !o)}
            className="ml-auto font-body text-copy font-semibold text-white lg:hidden"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="bg-deep px-5 pb-8 pt-2 sm:px-8 lg:hidden">
          <nav aria-label="Mobile">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block py-4 font-body text-copy font-semibold text-white"
            >
              Home
            </Link>
            <MobileGroup
              label="Plans"
              links={PLANS_LINKS}
              open={openGroup === "plans"}
              onToggle={() => setOpenGroup(openGroup === "plans" ? null : "plans")}
              onNavigate={() => setMobileOpen(false)}
            />
            <MobileGroup
              label="Education"
              links={EDUCATION_LINKS}
              open={openGroup === "education"}
              onToggle={() =>
                setOpenGroup(openGroup === "education" ? null : "education")
              }
              onNavigate={() => setMobileOpen(false)}
            />
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block border-t border-ondeep/15 py-4 font-body text-copy font-semibold text-white"
            >
              About
            </Link>
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href="/login"
              className="rounded-full border border-white/60 px-4 py-1.5 font-body text-small font-semibold text-white"
            >
              Client Login
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/60 px-4 py-1.5 font-body text-small font-semibold text-white"
            >
              Contact
            </Link>
            <a
              href="tel:+15104054330"
              className="font-body text-copy font-semibold text-white"
            >
              (510) 405-4330
            </a>
            <ThemeModeToggle />
          </div>
        </div>
      )}
    </header>
  );
}
