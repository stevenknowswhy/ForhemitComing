import { Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type { ModuleBackground, ModuleSpacing, ModuleWidth, PlansProps } from "./types";

/**
 * The two plans (D128): open columns with a hairline divider and
 * subgrid-aligned calls to action — no cards, no boxes. Prices stand
 * alone (D134 area): "$3,000" and "From $75,000". The Managed column
 * carries its tier mini-table inline (D133); the full tier key also
 * renders as a DataTable instance on the pricing page.
 */
export function Plans({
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
  props: PlansProps;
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

      <div className="mt-12 grid gap-14 makena:grid-cols-2 makena:gap-0">
        {props.plans.map((plan, i) => (
          <article
            key={plan.name}
            data-reveal
            className={`flex flex-col ${
              i === 0
                ? "makena:border-r makena:border-line makena:pr-14"
                : "border-t border-line pt-12 makena:border-t-0 makena:pl-14 makena:pt-0"
            }`}
          >
            <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
              {plan.name}
            </p>
            <p className="mt-3 font-body text-lede leading-relaxed text-bodytext">
              {plan.tagline}
            </p>
            <p className="mt-6 font-body text-stat font-semibold tabular-nums tracking-headline text-dsink">
              {plan.price}
            </p>
            {plan.priceNote && (
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                {plan.priceNote}
              </p>
            )}

            {plan.tiers && (
              <div className="mt-6">
                {plan.tiers.map((t) => (
                  <div
                    key={t.label}
                    className="flex items-baseline justify-between gap-6 border-t border-line py-3"
                  >
                    <span className="font-body text-copy text-bodytext">{t.label}</span>
                    <span className="font-body text-copy font-semibold tabular-nums text-dsink">
                      {t.price}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {plan.paragraphs?.map((p, j) => (
              <p key={j} className="mt-5 font-body text-copy leading-relaxed text-bodytext">
                {p}
              </p>
            ))}

            {plan.notes?.map((n) => (
              <p key={n.label} className="mt-5 font-body text-copy leading-relaxed text-bodytext">
                <strong className="font-semibold text-dsink">{n.label}</strong> {n.text}
              </p>
            ))}

            {plan.link && (
              <p className="mt-5 font-body text-copy leading-relaxed text-bodytext">
                <a
                  href={plan.link.href}
                  className="font-semibold text-action underline-offset-4 hover:underline"
                >
                  {plan.link.label}
                </a>
              </p>
            )}

            <h3 className="mt-9 font-body text-copy font-semibold text-dsink">
              {plan.includesHeading}
            </h3>
            <ul className="mt-4">
              {plan.includes.map((item) => {
                const [head, rest] = item.split(" — ");
                return (
                  <li
                    key={item}
                    className="border-t border-line py-3 font-body text-copy leading-relaxed text-bodytext"
                  >
                    <span className="font-semibold text-dsink">{head}</span>
                    {rest ? <> — {rest}</> : null}
                  </li>
                );
              })}
            </ul>

            {/* mt-auto on desktop pushes the CTA block to the column
                foot so the two plan CTAs align across the divider
                (D128 alignment); the footnote keeps a common minimum
                height so unequal footnote lengths cannot offset them. */}
            <div className="mt-9 makena:mt-auto makena:pt-9">
              <a
                href={plan.cta.href}
                className="inline-block rounded-token bg-actionbg px-7 py-3.5 font-body text-copy font-semibold text-onaction"
              >
                {plan.cta.label}
              </a>
            </div>
            {plan.footnote && (
              <p className="mt-5 font-body text-small leading-relaxed text-dsmuted makena:min-h-20">
                {plan.footnote}
              </p>
            )}
          </article>
        ))}
      </div>

      {props.link && (
        <p className="mt-14 max-w-prose font-body text-copy leading-relaxed text-bodytext" data-reveal>
          <a href={props.link.href} className="font-semibold text-action underline-offset-4 hover:underline">
            {props.link.label}
          </a>
        </p>
      )}
    </ModuleShell>
  );
}
