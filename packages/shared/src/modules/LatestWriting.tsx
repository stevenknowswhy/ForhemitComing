import { Eyebrow, ModuleShell } from "./ModuleShell";
import type { LatestWritingProps, ModuleBackground, ModuleSpacing } from "./types";

/**
 * Latest writing, fed by Education (D121). Deliberately a compact
 * strip — a single ruled row of links — because D124 caps the homepage
 * at three content sections: this module rides along as a divider
 * between sections rather than standing as a fourth one. (The tension
 * between D121 and D124 is flagged in the foundation report.)
 */
export function LatestWriting({
  id,
  background = "ground",
  spacing = "compact",
  props,
}: {
  id: string;
  background?: ModuleBackground;
  spacing?: ModuleSpacing;
  props: LatestWritingProps;
}) {
  return (
    <ModuleShell id={id} background={background} spacing={spacing}>
      <div
        className="flex flex-wrap items-baseline gap-x-12 gap-y-4 border-y border-line py-2"
        data-reveal
      >
        {props.eyebrow && <Eyebrow>{props.eyebrow}</Eyebrow>}
        {props.items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="group font-body text-copy font-semibold text-dsink"
          >
            <span className="underline-offset-4 group-hover:underline">
              {item.title}
            </span>
            {item.meta && (
              <span className="ml-3 text-small font-normal text-dsmuted">
                {item.meta}
              </span>
            )}
          </a>
        ))}
      </div>
    </ModuleShell>
  );
}
