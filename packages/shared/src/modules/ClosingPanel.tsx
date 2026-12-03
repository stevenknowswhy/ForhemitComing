"use client";

import { useRef } from "react";
import { useRevealObserver } from "./ModuleShell";
import type { ClosingPanelProps, ModuleBackground, ModuleSpacing } from "./types";

/**
 * The closing panel (D123): a full-bleed section carrying the page's
 * hero photograph as a FIXED background — the photograph returns
 * behind the closing, the site's one parallax (D185) — with the
 * deep-green panel over it. This is the v8 preview's .para technique:
 * the background lives on the <section> element itself (the
 * .closing-fixed-bg class in modules.css), not on an inner layer.
 * Eyebrow, headline, the one call to action as an outline button, and
 * the microcopy with the phone (D167). The photograph itself is not
 * filtered by dark mode (D8).
 */
export function ClosingPanel({
  id,
  props,
}: {
  id: string;
  background?: ModuleBackground;
  spacing?: ModuleSpacing;
  props: ClosingPanelProps;
}) {
  const ref = useRef<HTMLElement | null>(null);
  useRevealObserver(ref);
  return (
    <section
      ref={ref}
      id={id}
      data-module={id}
      className="closing-fixed-bg relative bg-deep"
      style={{ backgroundImage: `url(${props.image.src})` }}
    >
      <div className="relative mx-auto w-full max-w-page px-5 py-band sm:px-8 lg:px-12">
        <div
          className="max-w-panel rounded-token bg-deep/95 px-7 py-12 sm:px-12"
          data-reveal
        >
          <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-ondeep/70">
            {props.eyebrow}
          </p>
          <h2 className="mt-4 font-body text-section font-semibold leading-tight tracking-headline text-ondeep">
            {props.heading}
          </h2>
          <p className="mt-5 font-body text-lede leading-relaxed text-ondeepmuted">
            {props.body}
          </p>
          <div className="mt-9">
            <a
              href={props.cta.href}
              className="inline-block rounded-token border-2 border-ondeep px-7 py-3 font-body text-copy font-semibold text-ondeep transition-colors hover:bg-ondeep hover:text-deep"
            >
              {props.cta.label}
            </a>
          </div>
          <p className="mt-6 font-body text-small leading-relaxed text-ondeepmuted">
            {props.microcopy}
          </p>
        </div>
      </div>
    </section>
  );
}
