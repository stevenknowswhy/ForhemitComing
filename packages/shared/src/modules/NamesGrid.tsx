import { ModuleShell } from "./ModuleShell";
import type { ModuleBackground, ModuleSpacing, NamesGridProps } from "./types";

/**
 * The company-names list (D120, D200): static ruled text in three
 * columns, captioned as examples from NCEO's Employee Ownership 150 —
 * never presented as clients or endorsements (G5).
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
          {props.names.map((name) => (
            <span
              key={name}
              className="border-t border-linelight py-2.5 font-body text-copy text-bodytext"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </ModuleShell>
  );
}
