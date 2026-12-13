import { ChevronLink, Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type { ModuleBackground, ModuleSpacing, ModuleWidth, StepsProps } from "./types";

/**
 * Numbered steps (D127): the four steps as a Steps module titled
 * "How it works". Steps sit in ruled columns — no cards, no boxes
 * (the In Writing hairline grammar). Used on Pricing (the steps moved
 * off the homepage) and on Business Owners (the four stages).
 */
export function Steps({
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
  props: StepsProps;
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
      {/* Wide tier is makena (820px, D44ff): the breakpoint scale is
          declared in ascending order in theme.css, so makena: correctly
          overrides sm: in the compiled cascade (root fix, Group B). */}
      <div className="mt-12 grid gap-10 sm:grid-cols-2 makena:grid-cols-4 makena:gap-8">
        {props.steps.map((s, i) => (
          <div key={i} data-reveal className="border-t-2 border-linestrong pt-6">
            <p className="font-body text-stat font-semibold tabular-nums tracking-headline text-action">
              {s.label}
            </p>
            <h3 className="mt-4 font-body text-lede font-semibold leading-snug text-dsink">
              {s.title}
            </h3>
            <p className="mt-3 font-body text-copy leading-relaxed text-bodytext">{s.body}</p>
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
