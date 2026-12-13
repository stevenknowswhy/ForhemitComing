"use client";

import { useState } from "react";
import { Eyebrow, ModuleShell, SectionHeading } from "./ModuleShell";
import type {
  FeeEstimatorProps,
  ModuleBackground,
  ModuleSpacing,
  ModuleWidth,
} from "./types";

const EBITDA_PRESETS = [3, 5, 8, 12] as const;
const MULTIPLES = [4, 5, 6] as const;
const ILLUSTRATIVE_BANKER_RATE = 0.04;

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatMillions(millions: number): string {
  return Number.isInteger(millions) ? `$${millions}M` : `$${millions.toFixed(1)}M`;
}

function getTierInfo(ebitdaMillions: number) {
  if (ebitdaMillions < 5) {
    return {
      tier: 1,
      rangeLabel: "EBITDA under $5M",
      totalFee: 75_000,
    };
  }
  if (ebitdaMillions < 10) {
    return {
      tier: 2,
      rangeLabel: "EBITDA $5M to under $10M",
      totalFee: 100_000,
    };
  }
  return {
    tier: 3,
    rangeLabel: "EBITDA $10M and above",
    totalFee: 125_000,
  };
}

/**
 * Interactive Managed fee & milestone estimator, backed by the same
 * tier boundaries (under $5M / $5M–<$10M / $10M+) and 20/15/15/50
 * milestone split used in Forhemit's fee schedule.
 */
export function FeeEstimator({
  id,
  background = "band",
  spacing,
  width,
  props,
}: {
  id: string;
  background?: ModuleBackground;
  spacing?: ModuleSpacing;
  width?: ModuleWidth;
  props: FeeEstimatorProps;
}) {
  const [ebitdaMillions, setEbitdaMillions] = useState<number>(
    props.defaultEbitdaMillions ?? 5
  );
  const [multiple, setMultiple] = useState<number>(5);

  const tierInfo = getTierInfo(ebitdaMillions);
  const retainer = Math.round(tierInfo.totalFee * 0.2);
  const gate1 = Math.round(tierInfo.totalFee * 0.15);
  const gate2 = Math.round(tierInfo.totalFee * 0.15);
  const closing = Math.round(tierInfo.totalFee * 0.5);

  const illustrativeEv = ebitdaMillions * 1_000_000 * multiple;
  const illustrativeBankerFee = Math.round(illustrativeEv * ILLUSTRATIVE_BANKER_RATE);
  const illustrativeDifference = Math.max(0, illustrativeBankerFee - tierInfo.totalFee);

  const milestones = [
    {
      step: "1 • Signing",
      title: "Engagement retainer",
      pct: "20%",
      amount: retainer,
      note: "Refunded in full if the deal stops at a gate or we decline.",
    },
    {
      step: "2 • Gate 1",
      title: "Trustee adequacy letter",
      pct: "15%",
      amount: gate1,
      note: "Due only after the independent trustee issues valuation adequacy.",
    },
    {
      step: "3 • Gate 2",
      title: "Lender commitment",
      pct: "15%",
      amount: gate2,
      note: "Due only after the financing commitment is issued.",
    },
    {
      step: "4 • Closing",
      title: "Success balance",
      pct: "50%",
      amount: closing,
      note: "Half of our fee is payable only at an actual closing.",
      highlight: true,
    },
  ];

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

      {/* Controls */}
      <div
        data-reveal
        className="mt-10 rounded-xl border border-line bg-surface p-5 shadow-sm sm:p-7"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <label
              htmlFor={`${id}-ebitda-slider`}
              className="block font-body text-small font-semibold text-dsmuted"
            >
              Adjusted LTM EBITDA
            </label>
            <p className="mt-1 font-body text-[clamp(2rem,3.5vw,2.75rem)] font-semibold leading-none tracking-headline tabular-nums text-dsink">
              {formatMillions(ebitdaMillions)}
            </p>
          </div>

          <div
            role="group"
            aria-label="Quick EBITDA presets"
            className="flex flex-wrap gap-2"
          >
            {EBITDA_PRESETS.map((preset) => {
              const active = ebitdaMillions === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setEbitdaMillions(preset)}
                  aria-pressed={active}
                  className={`min-h-[44px] rounded-lg px-4 py-2 font-body text-small font-semibold transition-colors ${
                    active
                      ? "bg-actionbg text-onaction"
                      : "border border-line bg-ground text-bodytext hover:border-linestrong hover:text-dsink"
                  }`}
                >
                  {formatMillions(preset)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5">
          <input
            id={`${id}-ebitda-slider`}
            type="range"
            min={1}
            max={15}
            step={0.5}
            value={ebitdaMillions}
            onChange={(e) => setEbitdaMillions(parseFloat(e.target.value))}
            aria-valuetext={`${formatMillions(ebitdaMillions)} adjusted LTM EBITDA`}
            className="h-2.5 w-full cursor-pointer accent-action"
          />
          <div className="mt-2 flex justify-between font-body text-caption tabular-nums text-dsmuted">
            <span>$1M</span>
            <span>$5M tier shift</span>
            <span>$10M tier shift</span>
            <span>$15M+</span>
          </div>
        </div>
      </div>

      {/* 2-panel output */}
      <div data-reveal className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: Fixed Forhemit fee + milestone schedule */}
        <div className="rounded-xl border border-line bg-surface p-6 shadow-sm sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-linelight pb-5">
            <div>
              <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
                Tier {tierInfo.tier} • {tierInfo.rangeLabel}
              </p>
              <h3 className="mt-2 font-body text-lede font-semibold text-dsink">
                Your fixed Forhemit Managed fee
              </h3>
            </div>
            <p className="font-body text-[clamp(2rem,3.5vw,2.75rem)] font-semibold leading-none tracking-headline tabular-nums text-dsink">
              {formatCurrency(tierInfo.totalFee)}
            </p>
          </div>

          {/* 4-segment proportional gate bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between font-body text-caption font-semibold text-dsmuted">
              <span>Milestone payment split (fixed in writing at signing)</span>
              <span className="tabular-nums">20% / 15% / 15% / 50%</span>
            </div>
            <div
              aria-hidden="true"
              className="mt-2.5 flex h-3 w-full gap-0.5 overflow-hidden rounded-full bg-band"
            >
              <div className="w-[20%] bg-action/45" />
              <div className="w-[15%] bg-action/65" />
              <div className="w-[15%] bg-action/80" />
              <div className="w-[50%] bg-actionbg" />
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {milestones.map((m) => (
              <div
                key={m.title}
                className={`rounded-lg border p-4 ${
                  m.highlight
                    ? "border-action/40 bg-band/65"
                    : "border-linelight bg-ground/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-body text-caption font-bold uppercase tracking-wider text-action">
                    {m.step}
                  </span>
                  <span className="rounded-full bg-band px-2.5 py-0.5 font-body text-caption font-semibold tabular-nums text-dsink">
                    {m.pct}
                  </span>
                </div>
                <p className="mt-2 font-body text-copy font-semibold text-dsink">
                  {m.title}
                </p>
                <p className="mt-1 font-body text-subhead font-semibold tabular-nums text-dsink">
                  {formatCurrency(m.amount)}
                </p>
                <p className="mt-1.5 font-body text-small leading-snug text-bodytext">
                  {m.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Illustrative comparison vs traditional M&A */}
        <div className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 shadow-sm sm:p-8 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
                Illustrative comparison
              </p>
              <div
                role="group"
                aria-label="Illustrative valuation multiple"
                className="flex items-center gap-1.5"
              >
                {MULTIPLES.map((m) => {
                  const active = multiple === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMultiple(m)}
                      aria-pressed={active}
                      className={`min-h-[36px] min-w-[44px] rounded-md px-2.5 py-1 font-body text-caption font-semibold transition-colors ${
                        active
                          ? "bg-actionbg text-onaction"
                          : "border border-line bg-ground text-bodytext hover:border-linestrong"
                      }`}
                    >
                      {m}×
                    </button>
                  );
                })}
              </div>
            </div>

            <h3 className="mt-3 font-body text-lede font-semibold leading-snug text-dsink">
              Fixed fee vs. percentage-of-price M&amp;A fee
            </h3>

            <dl className="mt-5 divide-y divide-linelight border-t border-linelight font-body text-small">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-bodytext">
                  Illustrative value ({multiple}× {formatMillions(ebitdaMillions)})
                </dt>
                <dd className="shrink-0 font-semibold tabular-nums text-dsink">
                  {formatMillions(ebitdaMillions * multiple)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-bodytext">Typical M&amp;A banker fee (4% est.)</dt>
                <dd className="shrink-0 font-semibold tabular-nums text-dsink">
                  {formatCurrency(illustrativeBankerFee)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-bodytext">Forhemit fixed Managed fee</dt>
                <dd className="shrink-0 font-semibold tabular-nums text-action">
                  {formatCurrency(tierInfo.totalFee)}
                </dd>
              </div>
            </dl>

            <div className="mt-5 rounded-lg border border-action/25 bg-band/75 p-4">
              <p className="font-body text-caption font-bold uppercase tracking-wider text-action">
                Illustrative advisory fee difference
              </p>
              <p className="mt-1 font-body text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-tight tracking-headline tabular-nums text-dsink">
                ~{formatCurrency(illustrativeDifference)}
              </p>
            </div>

            {props.disclaimer && (
              <p className="mt-4 font-body text-caption leading-relaxed text-dsmuted">
                {props.disclaimer}
              </p>
            )}
          </div>

          {(props.calculatorLink || props.onePagerLink) && (
            <div className="mt-6 flex flex-col gap-2.5 border-t border-linelight pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              {props.calculatorLink && (
                <a
                  href={props.calculatorLink.href}
                  className="inline-flex min-h-[44px] items-center font-body text-small font-semibold text-action underline-offset-4 hover:underline"
                >
                  {props.calculatorLink.label} →
                </a>
              )}
              {props.onePagerLink && (
                <a
                  href={props.onePagerLink.href}
                  className="inline-flex min-h-[44px] items-center font-body text-small font-semibold text-dsink underline-offset-4 hover:underline"
                >
                  {props.onePagerLink.label} →
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </ModuleShell>
  );
}
