import { ChevronLink, Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type { ColumnsProps, ModuleBackground, ModuleSpacing, ModuleWidth } from "./types";

/**
 * Ruled prose columns (D150): a heading, an optional lede, and a row
 * of titled prose columns divided by hairlines — the "Leave on your
 * own terms" three columns on About, the stakeholder groups on
 * Business Owners, the topic cards on Press (as open columns, never
 * cards, per the In Writing grammar).
 */
export function Columns({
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
  props: ColumnsProps;
}) {
  return (
    <ModuleShell id={id} background={background} spacing={spacing} width={width}>
      <div data-reveal className="max-w-prose">
        {props.eyebrow && <Eyebrow>{props.eyebrow}</Eyebrow>}
        {props.heading && <SectionHeading>{props.heading}</SectionHeading>}
        {props.lede && (
          <p className="mt-6 font-body text-lede leading-relaxed text-bodytext">
            {props.lede}
          </p>
        )}
      </div>
      {/* Wide tier is makena — see the cascade note in Steps. */}
      <div
        className={`mt-12 grid gap-10 sm:grid-cols-2 makena:gap-8 ${
          props.columns.length === 2 ? "" : "makena:grid-cols-3"
        }`}
      >
        {props.columns.map((c, i) => (
          <div key={i} data-reveal className="border-t border-line pt-6">
            {c.eyebrow && <Eyebrow>{c.eyebrow}</Eyebrow>}
            <h3
              className={`${
                c.eyebrow ? "mt-3 " : ""
              }font-body text-lede font-semibold leading-snug text-dsink`}
            >
              {c.title}
            </h3>
            <p className="mt-3 font-body text-copy leading-relaxed text-bodytext">{c.body}</p>
            {c.link && <ChevronLink label={c.link.label} href={c.link.href} />}
          </div>
        ))}
      </div>
      {props.link && (
        <div data-reveal>
          <ChevronLink label={props.link.label} href={props.link.href} />
        </div>
      )}
    </ModuleShell>
  );
}
