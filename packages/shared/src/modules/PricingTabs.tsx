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
 * The pricing detail tabs (D129): the restyled tab bar holds the
 * no-close failsafe, the full fee picture, and the plan comparison.
 * Tabs work by click and arrow keys and are hash-linked (D188, D235):
 * selecting a tab writes its id to the URL hash, and landing on (or
 * linking to) /pricing#<tab-id> opens that tab and scrolls the module
 * into view. Every panel renders in the DOM (inactive panels are
 * `hidden`), so each tab's aria-controls always resolves.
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

  // Hash-linking (D188): a #<tab-id> hash — on landing or via an
  // in-page link such as the Managed column's "See all payment rules"
  // (#failsafe) — opens that tab and brings the module into view.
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

      {props.tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${id}-panel-${tab.id}`}
          aria-labelledby={`${id}-tab-${tab.id}`}
          hidden={tab.id !== active.id}
          className="mt-10"
        >
          <Panel tab={tab} />
        </div>
      ))}
    </ModuleShell>
  );
}

function Panel({ tab }: { tab: PricingTabProp }) {
  return (
    <div>
      <h3 className="max-w-prose font-body text-lede font-semibold leading-snug text-dsink">
        {tab.heading}
      </h3>
      {tab.lede && (
        <p className="mt-4 max-w-prose font-body text-copy leading-relaxed text-bodytext">
          {tab.lede}
        </p>
      )}

      {tab.milestones && (
        <ol className="mt-10 grid gap-10 sm:grid-cols-2 makena:grid-cols-4 makena:gap-8">
          {tab.milestones.map((m, i) => (
            <li key={i} className="border-t-2 border-linestrong pt-5">
              <p className="font-body text-lede font-semibold tabular-nums text-action">
                {m.label}
              </p>
              <p className="mt-2 font-body text-copy font-semibold text-dsink">{m.title}</p>
              <p className="mt-2 font-body text-copy leading-relaxed text-bodytext">{m.body}</p>
            </li>
          ))}
        </ol>
      )}

      {tab.rules && (
        <div className="mt-12 grid gap-10 sm:grid-cols-2 makena:gap-8">
          {tab.rules.map((r, i) => (
            <div key={i} className="border-t border-line pt-5">
              <p className="font-body text-copy font-semibold text-dsink">
                <span aria-hidden="true" className="mr-3 text-action">
                  {r.marker}
                </span>
                {r.title}
              </p>
              <p className="mt-2 font-body text-copy leading-relaxed text-bodytext">{r.body}</p>
            </div>
          ))}
        </div>
      )}

      {tab.feeColumns && (
        <div className="mt-10 grid gap-12 makena:grid-cols-2 makena:gap-0">
          {tab.feeColumns.map((col, i) => (
            <div
              key={col.title}
              className={
                i === 0
                  ? "makena:border-r makena:border-line makena:pr-12"
                  : "makena:pl-12"
              }
            >
              <h4 className="font-body text-lede font-semibold leading-snug text-dsink">
                {col.title}
              </h4>
              <p className="mt-3 font-body text-copy leading-relaxed text-bodytext">
                {col.intro}
              </p>
              <ul className="mt-5">
                {col.items.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-baseline justify-between gap-6 border-t border-line py-3 font-body text-copy text-bodytext"
                  >
                    {item.tip ? (
                      <span className="fee-tip" tabIndex={0} data-tip={item.tip}>
                        {item.label}
                      </span>
                    ) : (
                      <span>{item.label}</span>
                    )}
                    {item.tag && (
                      <span className="shrink-0 text-small font-semibold text-dsmuted">
                        {item.tag}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {tab.compareRows && tab.compareColumns && (
        <div className="mt-10 overflow-x-auto">
          <table className="w-full border-collapse font-body text-copy">
            <thead>
              <tr>
                {tab.compareColumns.map((c, i) => (
                  <th
                    key={i}
                    scope="col"
                    className="border-b-2 border-linestrong py-3 pr-4 text-left font-semibold text-dsink"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tab.compareRows.map((row) => (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className="border-b border-line py-4 pr-4 text-left font-semibold text-dsink"
                  >
                    {row.label}
                  </th>
                  <td className="border-b border-line py-4 pr-4 leading-relaxed text-bodytext">
                    {row.selfGuided}
                  </td>
                  <td className="border-b border-line py-4 leading-relaxed text-bodytext">
                    {row.managed}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab.paragraphs?.map((p, i) => (
        <p key={i} className="mt-8 max-w-prose font-body text-copy leading-relaxed text-bodytext">
          {p}
        </p>
      ))}
      {tab.link && <ChevronLink label={tab.link.label} href={tab.link.href} />}
    </div>
  );
}
