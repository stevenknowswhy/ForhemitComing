"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLink, Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type { ModuleBackground, ModuleSpacing, PhotoTabsProps } from "./types";

/**
 * The options pattern (D108): a photograph per tab on the left (4/3,
 * D51), ruled rows on the right. Tabs work by click and arrow keys and
 * are hash-linked (D188, D235). The ruled default tab opens first
 * (D118); a matching location hash wins after hydration.
 */
export function PhotoTabs({
  id,
  background = "ground",
  spacing,
  props,
}: {
  id: string;
  background?: ModuleBackground;
  spacing?: ModuleSpacing;
  props: PhotoTabsProps;
}) {
  const [activeId, setActiveId] = useState(props.defaultTabId);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const fromHash = window.location.hash.replace("#", "");
    if (props.tabs.some((t) => t.id === fromHash)) {
      setActiveId(fromHash);
    }
    // Only on mount: the hash is a landing hint, not a subscription.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const select = useCallback((tabId: string, focus = false) => {
    setActiveId(tabId);
    try {
      window.history.replaceState(null, "", `#${tabId}`);
    } catch {
      // Hash update is an enhancement; selection still applies.
    }
    if (focus) {
      const idx = props.tabs.findIndex((t) => t.id === tabId);
      tabRefs.current[idx]?.focus();
    }
  }, [props.tabs]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (index + 1) % props.tabs.length;
    if (e.key === "ArrowLeft")
      next = (index - 1 + props.tabs.length) % props.tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = props.tabs.length - 1;
    if (next !== null) {
      e.preventDefault();
      select(props.tabs[next].id, true);
    }
  };

  const active = props.tabs.find((t) => t.id === activeId) ?? props.tabs[0];

  return (
    <ModuleShell id={id} background={background} spacing={spacing}>
      <div data-reveal>
        {props.eyebrow && <Eyebrow>{props.eyebrow}</Eyebrow>}
        {props.heading && <SectionHeading>{props.heading}</SectionHeading>}
        {props.intro && (
          <p className="mt-5 max-w-prose font-body text-lede leading-relaxed text-bodytext">
            {props.intro}
          </p>
        )}
      </div>

      <div
        role="tablist"
        aria-label={props.heading ?? "Options"}
        className="mt-12 flex flex-wrap gap-x-10 border-b border-line"
      >
        {props.tabs.map((tab, i) => {
          const selected = tab.id === active.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`${id}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${id}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`-mb-px border-b-2 pb-3 font-body text-copy font-semibold ${
                selected
                  ? "border-action text-dsink"
                  : "border-transparent text-dsmuted hover:text-dsink"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Every panel renders (inactive ones `hidden`), so each tab's
          aria-controls always resolves — the PricingTabs fix, applied
          here in Group B. */}
      {props.tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${id}-panel-${tab.id}`}
          aria-labelledby={`${id}-tab-${tab.id}`}
          hidden={tab.id !== active.id}
          className={`mt-10 items-start gap-10 makena:grid-cols-2 makena:gap-14 ${
            tab.id === active.id ? "grid" : ""
          }`}
        >
          <figure data-reveal className="relative aspect-[4/3]">
            <Image
              src={tab.image.src}
              alt={tab.image.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </figure>
          <div data-reveal>
            {tab.rows.map((row) => (
              <div key={row.term} className="border-t border-line py-5 first:border-t-0 first:pt-0">
                <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
                  {row.term}
                </p>
                <p className="mt-2 font-body text-copy leading-relaxed text-bodytext">
                  {row.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}

      {props.plansLine && (
        <p className="mt-14 max-w-prose font-body text-lede leading-relaxed text-dsink" data-reveal>
          {props.plansLine}
        </p>
      )}
      {props.plansLink && (
        <ChevronLink label={props.plansLink.label} href={props.plansLink.href} />
      )}
    </ModuleShell>
  );
}
