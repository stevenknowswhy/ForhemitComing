import { Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type { ModuleBackground, ModuleSpacing, ModuleWidth, PlansProps } from "./types";

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="mt-0.5 h-5 w-5 shrink-0 text-action"
    >
      <path
        d="M16.25 5.625L8.125 13.75L4.375 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Executive pricing comparison cards for Self Guided and Managed plans.
 * Places the plan identity, audience fit, price, primary CTA, deliverables,
 * and guarantee cleanly inside elevated cards with a bottom transparency bar.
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
          <p className="mt-5 font-body text-lede leading-relaxed text-bodytext">
            {props.lede}
          </p>
        )}
      </div>

      <div className="mt-10 grid items-stretch gap-6 sm:gap-8 makena:grid-cols-2">
        {props.plans.map((plan) => {
          const isHighlighted = Boolean(plan.highlighted);
          const secondary = plan.secondaryLink ?? plan.link;

          return (
            <article
              key={plan.name}
              data-reveal
              className={`relative flex flex-col rounded-xl bg-surface p-6 sm:p-8 lg:p-10 ${
                isHighlighted
                  ? "border-2 border-action shadow-md"
                  : "border border-line shadow-sm"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
                  {plan.name}
                </p>
                {plan.badge && (
                  <span className="rounded-full bg-actionbg px-3 py-1 font-body text-caption font-semibold text-onaction">
                    {plan.badge}
                  </span>
                )}
              </div>

              {plan.audience && (
                <p className="mt-2.5 font-body text-small font-medium text-dsmuted">
                  {plan.audience}
                </p>
              )}

              <p className="mt-3 font-body text-[19px] font-medium leading-snug text-dsink sm:text-lede">
                {plan.tagline}
              </p>

              <div className="mt-6">
                <p className="font-body text-[clamp(2.25rem,4vw,3.125rem)] font-semibold leading-none tracking-headline tabular-nums text-dsink">
                  {plan.price}
                </p>
                {plan.priceSublabel && (
                  <p className="mt-2 font-body text-small font-medium text-action">
                    {plan.priceSublabel}
                  </p>
                )}
              </div>

              {plan.tiers && (
                <div className="mt-5 divide-y divide-linelight rounded-lg border border-linelight bg-band/60 px-4">
                  {plan.tiers.map((t) => (
                    <div
                      key={t.label}
                      className="flex items-center justify-between gap-4 py-2.5 font-body text-small"
                    >
                      <span className="text-bodytext">{t.label}</span>
                      <span className="shrink-0 font-semibold tabular-nums text-dsink">
                        {t.price}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <a
                  href={plan.cta.href}
                  className={`flex min-h-[48px] w-full items-center justify-center rounded-lg px-6 py-3.5 text-center font-body text-copy font-semibold transition-all ${
                    isHighlighted
                      ? "bg-actionbg text-onaction hover:opacity-92"
                      : "border-2 border-action bg-transparent text-action hover:bg-actionbg hover:text-onaction"
                  }`}
                >
                  {plan.cta.label}
                </a>
                {secondary && (
                  <p className="mt-3 text-center font-body text-small">
                    <a
                      href={secondary.href}
                      className="font-semibold text-action underline-offset-4 hover:underline"
                    >
                      {secondary.label}
                    </a>
                  </p>
                )}
              </div>

              {plan.priceNote && (
                <p className="mt-5 font-body text-small leading-relaxed text-bodytext">
                  {plan.priceNote}
                </p>
              )}

              <h3 className="mt-6 border-t border-linelight pt-6 font-body text-small font-bold uppercase tracking-wider text-dsink">
                {plan.includesHeading}
              </h3>
              <ul className="mt-4 space-y-3.5">
                {plan.includes.map((item) => {
                  const [head, rest] = item.split(" — ");
                  return (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-body text-copy leading-relaxed text-bodytext"
                    >
                      <CheckIcon />
                      <span>
                        <span className="font-semibold text-dsink">{head}</span>
                        {rest ? <> — {rest}</> : null}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {plan.paragraphs?.map((p, j) => (
                <p
                  key={j}
                  className="mt-4 font-body text-small leading-relaxed text-bodytext"
                >
                  {p}
                </p>
              ))}

              {plan.notes?.map((n) => (
                <p
                  key={n.label}
                  className="mt-3 font-body text-small leading-relaxed text-bodytext"
                >
                  <strong className="font-semibold text-dsink">{n.label}</strong> {n.text}
                </p>
              ))}

              {(plan.guarantee || plan.footnote) && (
                <div className="mt-auto pt-6">
                  <div className="rounded-lg bg-band/55 px-4 py-3.5 font-body text-small leading-relaxed text-bodytext">
                    {plan.guarantee && <p>{plan.guarantee}</p>}
                    {plan.footnote && (
                      <p className={plan.guarantee ? "mt-2 text-dsmuted" : "text-dsmuted"}>
                        {plan.footnote}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {props.transparencyItems && props.transparencyItems.length > 0 && (
        <div
          data-reveal
          className="mt-8 grid gap-6 rounded-xl border border-line bg-band/50 p-6 sm:p-8 makena:grid-cols-2"
        >
          {props.transparencyItems.map((item) => (
            <div key={item.label}>
              <p className="font-body text-copy font-semibold text-dsink">{item.label}</p>
              <p className="mt-2 font-body text-small leading-relaxed text-bodytext">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      )}

      {props.link && (
        <p className="mt-10 max-w-prose font-body text-copy leading-relaxed text-bodytext" data-reveal>
          <a href={props.link.href} className="font-semibold text-action underline-offset-4 hover:underline">
            {props.link.label}
          </a>
        </p>
      )}
    </ModuleShell>
  );
}
