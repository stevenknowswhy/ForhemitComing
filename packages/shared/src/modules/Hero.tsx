"use client";

import { useRef } from "react";
import { useRevealObserver } from "./ModuleShell";
import type { HeroProps, ModuleBackground, ModuleSpacing } from "./types";

/**
 * Full-bleed photograph hero (D83–D91): headline + one subline, text
 * bottom-left over a vignette (D88), ~94svh tall (D50). The homepage
 * hero carries the one primary button (D83); heroes without a cta prop
 * render none (pricing, D86). Photographs are unchanged by dark mode
 * (D8) — no theme filter is applied here.
 */
export function Hero({
  id,
  props,
}: {
  id: string;
  background?: ModuleBackground;
  spacing?: ModuleSpacing;
  props: HeroProps;
}) {
  const ref = useRef<HTMLElement | null>(null);
  useRevealObserver(ref);
  return (
    <section ref={ref} id={id} data-module={id} className="relative bg-band">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={props.image.src}
        alt={props.image.alt}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/25 to-transparent"
      />
      <div className="relative mx-auto flex min-h-hero w-full max-w-page flex-col justify-end px-5 pb-16 pt-40 sm:px-8 lg:px-12">
        <div data-reveal className="max-w-prose">
          <h1 className="hero-headline font-body text-hero font-semibold leading-none tracking-headline text-white">
            {props.headline}
          </h1>
          <p className="mt-6 font-body text-lede leading-relaxed text-white/85">
            {props.subline}
          </p>
          {props.cta && (
            <div className="mt-10">
              <a
                href={props.cta.href}
                className="inline-block rounded-token bg-actionbg px-7 py-3.5 font-body text-copy font-semibold text-onaction"
              >
                {props.cta.label}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
