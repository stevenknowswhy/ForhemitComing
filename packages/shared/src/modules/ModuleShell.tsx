"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { ModuleBackground, ModuleSpacing, ModuleWidth } from "./types";

/**
 * The shell every module renders inside (D98–D100). It owns the module's
 * vertical rhythm and background so neighbours never set margins and
 * deleting an instance touches nothing else (D107). It also runs the
 * fade-rise reveal observer for the module's [data-reveal] elements
 * (D183–D184), staggered within the module.
 */

const BG_CLASS: Record<ModuleBackground, string> = {
  ground: "bg-ground",
  band: "bg-band",
  deep: "bg-deep",
  photo: "bg-deep",
};

const SPACING_CLASS: Record<ModuleSpacing, string> = {
  // Half the ruled 180px section gap on each side (D45): two adjacent
  // section modules meet at exactly one full gap.
  section: "py-[calc(var(--spacing-section)/2)]",
  band: "py-[var(--spacing-band)]",
  compact: "py-10",
  none: "",
};

/**
 * The reveal observer, shared by ModuleShell and the full-bleed modules
 * (Hero, ClosingPanel) that render their own section element: every
 * [data-reveal] descendant rises in when it enters the reveal zone.
 */
export function useRevealObserver(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const targets = root.querySelectorAll<HTMLElement>("[data-reveal]");
    if (targets.length === 0) return;
    if (typeof IntersectionObserver === "undefined") {
      targets.forEach((t) => t.classList.add("is-revealed"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px 40px 0px", threshold: 0.01 }
    );
    targets.forEach((t, i) => {
      // Stagger within the module group (D183).
      t.style.transitionDelay = `${Math.min(i, 5) * 45}ms`;
      // Belt and braces: a target already inside the reveal zone at
      // mount is revealed immediately rather than waiting on the
      // observer's first frame — above-the-fold content (the hero)
      // must never sit invisible behind a throttled frame.
      const r = t.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
        t.classList.add("is-revealed");
      } else {
        observer.observe(t);
      }
    });
    return () => observer.disconnect();
  }, [ref]);
}

export interface ModuleShellProps {
  id: string;
  background?: ModuleBackground;
  spacing?: ModuleSpacing;
  width?: ModuleWidth;
  children: ReactNode;
}

export function ModuleShell({
  id,
  background = "ground",
  spacing,
  width = "page",
  children,
}: ModuleShellProps) {
  const ref = useRef<HTMLElement | null>(null);
  const resolvedSpacing: ModuleSpacing =
    spacing ?? (background === "band" || background === "deep" ? "band" : "section");

  useRevealObserver(ref);

  return (
    <section
      ref={ref}
      id={id}
      data-module={id}
      className={`${BG_CLASS[background]} ${SPACING_CLASS[resolvedSpacing]}`}
    >
      <div
        className={`mx-auto w-full px-5 sm:px-8 lg:px-12 ${
          width === "prose" ? "max-w-prose" : "max-w-page"
        }`}
      >
        {children}
      </div>
    </section>
  );
}

/** Shared eyebrow style (D37): 13px, 700, .15em tracking, deep companion. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
      {children}
    </p>
  );
}

/** Shared section heading (D31–D34): 600 weight, -0.02em, ~46px. */
export function SectionHeading({
  children,
  align = "left",
}: {
  children: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <h2
      className={`mt-4 font-body text-section font-semibold leading-tight tracking-headline text-dsink ${
        align === "center" ? "text-center" : ""
      }`}
    >
      {children}
    </h2>
  );
}

/** The text-and-chevron link that closes a section (Makena grammar). */
export function ChevronLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="group mt-8 inline-flex items-center gap-3 font-body text-copy font-semibold text-action"
    >
      <span className="underline-offset-4 group-hover:underline">{label}</span>
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 items-center justify-center border border-action text-action transition-colors group-hover:bg-actionbg group-hover:text-onaction"
      >
        ›
      </span>
    </a>
  );
}
