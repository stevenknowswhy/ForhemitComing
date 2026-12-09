import { ModuleShell } from "./ModuleShell";
import type { ModuleBackground, ModuleSpacing, StatsRowProps } from "./types";

/**
 * Statistics row (D109): three across, ruled tops, numbers in sans 600
 * (D38) with tabular figures (D40). A four-stat row (the pricing
 * evidence set, carried from the approved draft) goes four across at
 * the wide breakpoint instead of wrapping 3+1. Every row carries its
 * dated source note (D201). An optional wide photograph (21/9, D51)
 * sits below.
 */
export function StatsRow({
  id,
  background = "ground",
  spacing,
  props,
}: {
  id: string;
  background?: ModuleBackground;
  spacing?: ModuleSpacing;
  props: StatsRowProps;
}) {
  return (
    <ModuleShell id={id} background={background} spacing={spacing}>
      <div
        className={`grid gap-10 sm:gap-8 ${
          props.stats.length === 4
            ? "sm:grid-cols-2 makena:grid-cols-4"
            : "sm:grid-cols-3"
        }`}
        data-reveal
      >
        {props.stats.map((s, i) => (
          <div key={i} className="border-t-2 border-linestrong pt-6">
            <div className="font-body text-stat font-semibold tabular-nums tracking-headline text-dsink">
              {s.value}
            </div>
            <p className="mt-3 font-body text-copy leading-relaxed text-bodytext">
              {s.label}
            </p>
          </div>
        ))}
      </div>
      {props.note && (
        <p className="mt-10 max-w-prose font-body text-small leading-relaxed text-dsmuted">
          {props.note}
        </p>
      )}
      {props.image && (
        <figure className="mt-14" data-reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={props.image.src}
            alt={props.image.alt}
            className="aspect-[21/9] w-full object-cover"
            loading="lazy"
          />
        </figure>
      )}
    </ModuleShell>
  );
}
