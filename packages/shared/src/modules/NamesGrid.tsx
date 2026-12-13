import { ModuleShell } from "./ModuleShell";
import type { ModuleBackground, ModuleSpacing, NamesGridProps } from "./types";

/**
 * The company-names list (D120, D200): static ruled text or linked company
 * names in three columns, captioned as examples from NCEO's Employee
 * Ownership 150 — never presented as clients or endorsements (G5).
 */
export function NamesGrid({
  id,
  background = "ground",
  spacing,
  props,
}: {
  id: string;
  background?: ModuleBackground;
  spacing?: ModuleSpacing;
  props: NamesGridProps;
}) {
  return (
    <ModuleShell id={id} background={background} spacing={spacing}>
      <div data-reveal>
        {props.heading && (
          <p className="max-w-prose font-body text-lede font-semibold leading-snug text-dsink">
            {props.heading}
          </p>
        )}
        <p className="mt-4 max-w-prose font-body text-copy leading-relaxed text-bodytext">
          {props.caption}
        </p>
        <div className="mt-10 grid max-w-names grid-cols-2 gap-x-10 md:grid-cols-3">
          {props.names.map((item) => {
            if (typeof item === "string") {
              return (
                <span
                  key={item}
                  className="border-t border-linelight py-2.5 font-body text-copy text-bodytext"
                >
                  {item}
                </span>
              );
            }

            return (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[44px] items-center justify-between gap-2 border-t border-linelight py-2.5 font-body text-copy text-bodytext transition-colors hover:text-action"
              >
                <span className="underline-offset-4 group-hover:underline">
                  {item.name}
                </span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-small text-dsmuted transition-colors group-hover:text-action"
                >
                  ↗
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </ModuleShell>
  );
}
