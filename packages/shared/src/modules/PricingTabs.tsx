"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLink, Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type {
  ModuleBackground,
  ModuleSpacing,
  ModuleWidth,
  PricingTabProp,
  PricingTabsProps,
} from "./types";

/**
 * Touch- and keyboard-friendly glossary item used in the Full Fee Picture tab.
 * Clicking or tapping toggles an inline explanation panel directly below the
 * item row so definitions never clip or overflow on mobile viewports.
 */
function FeeGlossaryItem({
  tipId,
  label,
  tag,
  tip,
}: {
  tipId: string;
  label: string;
  tag?: string;
  tip: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <li className="border-t border-linelight py-3.5 first:border-t-0">
      <div className="flex items-baseline justify-between gap-4 font-body text-copy text-bodytext">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={tipId}
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex min-h-[36px] items-center gap-2 text-left font-medium text-dsink underline decoration-action/50 decoration-dotted underline-offset-4 hover:decoration-action"
        >
          <span>{label}</span>
          <span
            aria-hidden="true"
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-band text-[12px] font-bold text-action"
          >
            {open ? "−" : "?"}
          </span>
        </button>
        {tag && (
          <span className="shrink-0 rounded-full bg-band px-2.5 py-0.5 text-caption font-semibold text-dsmuted">
            {tag}
          </span>
        )}
      </div>
      {open && (
        <p
          id={tipId}
          className="mt-2.5 rounded-lg bg-band/70 px-3.5 py-2.5 font-body text-small leading-relaxed text-bodytext"
        >
          {tip}
        </p>
      )}
    </li>
  );
}

/**
 * The pricing detail tabs (D129): holds the no-close failsafe, the full fee
 * picture, and the plan comparison. Tabs work by click and arrow keys and are
 * hash-linked (#failsafe, #fee-picture, #compare). Every panel renders in the
 * DOM (inactive panels are `hidden`), so each tab's aria-controls resolves.
 */
export function PricingTabs({
  id,
  background = "ground",
  spacing,
  width,
  props,
}: {
  id: string;
  background?: ModuleBackground;
  spacing?: ModuleSpacing;
  width?: ModuleWidth;
  props: PricingTabsProps;
}) {
  const [activeId, setActiveId] = useState(props.defaultTabId);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = useCallback(
    (tabId: string, focus = false) => {
      setActiveId(tabId);
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${tabId}`);
      }
      if (focus) {
        const idx = props.tabs.findIndex((t) => t.id === tabId);
        tabRefs.current[idx]?.focus();
      }
    },
    [props.tabs]
  );

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.slice(1);
      if (!props.tabs.some((t) => t.id === hash)) return;
      setActiveId(hash);
      document.getElementById(id)?.scrollIntoView();
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [id, props.tabs]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (index + 1) % props.tabs.length;
    if (e.key === "ArrowLeft") next = (index - 1 + props.tabs.length) % props.tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = props.tabs.length - 1;
    if (next !== null) {
      e.preventDefault();
      select(props.tabs[next].id, true);
    }
  };

  const active = props.tabs.find((t) => t.id === activeId) ?? props.tabs[0];

  return (
    <ModuleShell id={id} background={background} spacing={spacing} width={width}>
      <div data-reveal className="max-w-prose">
        {props.eyebrow && <Eyebrow>{props.eyebrow}</Eyebrow>}
        {props.heading && <SectionHeading>{props.heading}</SectionHeading>}
      </div>

      <div
        role="tablist"
        aria-label={props.heading ?? "Pricing details"}
        className="mt-10 flex flex-wrap gap-2 border-b border-line pb-4"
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
              className={`min-h-[44px] rounded-lg px-4 py-2 font-body text-small font-semibold transition-colors sm:text-copy ${
                selected
                  ? "bg-actionbg text-onaction"
                  : "border border-line bg-surface text-bodytext hover:border-linestrong hover:text-dsink"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {props.tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${id}-panel-${tab.id}`}
          aria-labelledby={`${id}-tab-${tab.id}`}
          hidden={tab.id !== active.id}
          className="mt-8"
        >
          <Panel moduleId={id} tab={tab} />
        </div>
      ))}
    </ModuleShell>
  );
}

function Panel({ moduleId, tab }: { moduleId: string; tab: PricingTabProp }) {
  return (
    <div>
      <h3 className="max-w-prose font-body text-subhead font-semibold leading-snug text-dsink">
        {tab.heading}
      </h3>
      {tab.lede && (
        <p className="mt-3 max-w-prose font-body text-copy leading-relaxed text-bodytext">
          {tab.lede}
        </p>
      )}

      {tab.milestones && (
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 makena:grid-cols-4">
          {tab.milestones.map((m, i) => (
            <li
              key={i}
              className="rounded-xl border border-line bg-surface p-5 shadow-sm"
            >
              <p className="font-body text-lede font-semibold tabular-nums text-action">
                {m.label}
              </p>
              <p className="mt-2 font-body text-copy font-semibold text-dsink">{m.title}</p>
              <p className="mt-2 font-body text-small leading-relaxed text-bodytext">{m.body}</p>
            </li>
          ))}
        </ol>
      )}

      {tab.rules && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {tab.rules.map((r, i) => {
            const isProtection = r.marker === "✓";
            return (
              <div
                key={i}
                className={`rounded-xl border p-5 ${
                  isProtection
                    ? "border-action/30 bg-band/60"
                    : "border-line bg-surface"
                }`}
              >
                <p className="font-body text-copy font-semibold text-dsink">
                  <span aria-hidden="true" className="mr-2.5 text-action">
                    {r.marker}
                  </span>
                  {r.title}
                </p>
                <p className="mt-2 font-body text-small leading-relaxed text-bodytext">
                  {r.body}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {tab.feeColumns && (
        <div className="mt-8 grid gap-6 makena:grid-cols-2">
          {tab.feeColumns.map((col, colIndex) => (
            <div
              key={col.title}
              className="rounded-xl border border-line bg-surface p-5 shadow-sm sm:p-7"
            >
              <h4 className="font-body text-lede font-semibold leading-snug text-dsink">
                {col.title}
              </h4>
              <p className="mt-2 font-body text-small leading-relaxed text-bodytext">
                {col.intro}
              </p>
              <ul className="mt-5">
                {col.items.map((item, itemIndex) =>
                  item.tip ? (
                    <FeeGlossaryItem
                      key={item.label}
                      tipId={`${moduleId}-${tab.id}-tip-${colIndex}-${itemIndex}`}
                      label={item.label}
                      tag={item.tag}
                      tip={item.tip}
                    />
                  ) : (
                    <li
                      key={item.label}
                      className="flex items-baseline justify-between gap-4 border-t border-linelight py-3.5 font-body text-copy text-bodytext first:border-t-0"
                    >
                      <span>{item.label}</span>
                      {item.tag && (
                        <span className="shrink-0 rounded-full bg-band px-2.5 py-0.5 text-caption font-semibold text-dsmuted">
                          {item.tag}
                        </span>
                      )}
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>
      )}

      {tab.compareRows && tab.compareColumns && (
        <>
          {/* Desktop table */}
          <div className="mt-8 hidden overflow-hidden rounded-xl border border-line bg-surface shadow-sm makena:block">
            <table className="w-full border-collapse font-body text-copy">
              <thead>
                <tr className="bg-band/70">
                  {tab.compareColumns.map((c, i) => (
                    <th
                      key={i}
                      scope="col"
                      className={`border-b border-line px-6 py-4 text-left font-semibold text-dsink ${
                        i === 2 ? "bg-band" : ""
                      }`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tab.compareRows.map((row) => (
                  <tr key={row.label} className="border-b border-linelight last:border-b-0">
                    <th
                      scope="row"
                      className="px-6 py-4 text-left font-semibold text-dsink"
                    >
                      {row.label}
                    </th>
                    <td className="px-6 py-4 leading-relaxed text-bodytext">
                      {row.selfGuided}
                    </td>
                    <td className="bg-band/35 px-6 py-4 font-medium leading-relaxed text-dsink">
                      {row.managed}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked comparison cards (zero horizontal scroll) */}
          <div className="mt-6 space-y-4 makena:hidden">
            {tab.compareRows.map((row) => (
              <div
                key={row.label}
                className="rounded-xl border border-line bg-surface p-4 shadow-sm"
              >
                <p className="font-body text-copy font-semibold text-dsink">
                  {row.label}
                </p>
                <dl className="mt-3 space-y-2.5 border-t border-linelight pt-3 font-body text-small">
                  <div>
                    <dt className="text-caption font-bold uppercase tracking-wider text-dsmuted">
                      {tab.compareColumns?.[1] ?? "Self Guided"}
                    </dt>
                    <dd className="mt-0.5 text-bodytext">{row.selfGuided}</dd>
                  </div>
                  <div className="rounded-lg bg-band/55 p-2.5">
                    <dt className="text-caption font-bold uppercase tracking-wider text-action">
                      {tab.compareColumns?.[2] ?? "Managed"}
                    </dt>
                    <dd className="mt-0.5 font-medium text-dsink">{row.managed}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </>
      )}

      {tab.paragraphs?.map((p, i) => (
        <p key={i} className="mt-6 max-w-prose font-body text-copy leading-relaxed text-bodytext">
          {p}
        </p>
      ))}
      {tab.link && <ChevronLink label={tab.link.label} href={tab.link.href} />}
    </div>
  );
}
