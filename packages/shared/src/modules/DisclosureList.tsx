import { Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type {
  DisclosureListProps,
  ModuleBackground,
  ModuleSpacing,
  ModuleWidth,
} from "./types";

/**
 * The numbered notes (D13 in the theme rulings, D111): fine print set
 * as a ruled, numbered list — disclosures treated as a design feature,
 * not buried. Lives on the /disclosures page; other pages link to it
 * rather than restating it. Note text is carried verbatim from its
 * source page; this module only presents it.
 */
export function DisclosureList({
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
  props: DisclosureListProps;
}) {
  return (
    <ModuleShell id={id} background={background} spacing={spacing} width={width}>
      <div data-reveal>
        {props.eyebrow && <Eyebrow>{props.eyebrow}</Eyebrow>}
        {props.heading && <SectionHeading>{props.heading}</SectionHeading>}
        {props.lede && (
          <p className="mt-5 max-w-prose font-body text-lede leading-relaxed text-bodytext">
            {props.lede}
          </p>
        )}
        <ol className="mt-12 max-w-prose list-none p-0">
          {props.notes.map((note, i) => (
            <li
              key={i}
              className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-line py-5"
            >
              <span
                aria-hidden="true"
                className="font-body text-copy font-semibold text-action"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-body text-copy leading-relaxed text-bodytext">
                {note}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </ModuleShell>
  );
}
