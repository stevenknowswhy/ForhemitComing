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

  if (props.variant === "editorial") {
    return (
      <section ref={ref} id={id} data-module={id} className="relative bg-deep">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={props.image.src}
          alt={props.image.alt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-deep/92 via-deep/60 to-deep/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep/85 via-deep/55 to-transparent"
        />
        <div className="relative mx-auto flex min-h-[60svh] w-full max-w-page flex-col justify-end px-5 pb-12 pt-28 sm:min-h-[66svh] sm:px-8 sm:pb-16 sm:pt-32 makena:min-h-[72svh] lg:px-12">
          <div data-reveal className="max-w-prose">
            {props.eyebrow && (
              <p className="mb-4 text-eyebrow font-bold uppercase tracking-eyebrow text-ondeepmuted">
                {props.eyebrow}
              </p>
            )}
            <h1 className="font-body text-[clamp(2.125rem,4.8vw,3.875rem)] font-semibold leading-[1.08] tracking-headline text-white">
              {props.headline}
            </h1>
            <p className="mt-5 max-w-2xl font-body text-[17px] leading-relaxed text-white/90 sm:text-lede">
              {props.subline}
            </p>
            {(props.cta || props.secondaryCta) && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {props.cta && (
                  <a
                    href={props.cta.href}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-actionbg px-7 py-3.5 font-body text-copy font-semibold text-onaction transition-opacity hover:opacity-92 sm:w-auto"
                  >
                    {props.cta.label}
                  </a>
                )}
                {props.secondaryCta && (
                  <a
                    href={props.secondaryCta.href}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg border border-white/65 bg-deep/45 px-7 py-3.5 font-body text-copy font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15 sm:w-auto"
                  >
                    {props.secondaryCta.label}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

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
