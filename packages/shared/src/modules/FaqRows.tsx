import { Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type { FaqRowsProps, ModuleBackground, ModuleSpacing, ModuleWidth } from "./types";

/**
 * Questions and answers as ruled rows. Every answer is visible in the
 * rendered page — no accordion state to open, so the content reads
 * with JavaScript disabled as well (rubric §15) and answers are never
 * hidden behind an interaction.
 */
export function FaqRows({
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
  props: FaqRowsProps;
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
      <div className="mt-10 max-w-prose">
        {props.items.map((item, i) => (
          <div key={i} data-reveal className="border-t border-line py-7 first:border-t-0">
            <h3 className="font-body text-lede font-semibold leading-snug text-dsink">
              {item.question}
            </h3>
            <p className="mt-3 font-body text-copy leading-relaxed text-bodytext">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </ModuleShell>
  );
}
