"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AssessmentCta } from "../../home/components/AssessmentCta";
import {
  DEFAULT_ANSWERS,
  STATES,
  capNoteText,
  computeAll,
  fmt,
  multLiveText,
  stateNote,
  type CalcAnswers,
} from "./engine";
import "./cost-calculator.css";

const GATE_NAMES = ["Value & profit", "People", "Structure", "State", "Basis"];

const TAB_KEYS: readonly ("us" | "trad" | "sale")[] = ["us", "trad", "sale"];

const EBITDA_OPTIONS = [
  { v: 0, label: "not yet profitable", text: "Not profitable yet" },
  { v: 500000, label: "under $1M", text: "Under $1M" },
  { v: 2000000, label: "$1M – $3M", text: "$1M – $3M" },
  { v: 4000000, label: "$3M – $5M", text: "$3M – $5M" },
  { v: 7500000, label: "$5M – $10M", text: "$5M – $10M" },
  { v: 12500000, label: "$10M – $15M", text: "$10M – $15M" },
  { v: 18000000, label: "over $15M", text: "Over $15M" },
];

const EMP_OPTIONS = [
  { v: 15, label: "under 20", text: "Under 20" },
  { v: 35, label: "20 – 50", text: "20 – 50" },
  { v: 75, label: "50 – 100", text: "50 – 100" },
  { v: 175, label: "100 – 250", text: "100 – 250" },
  { v: 300, label: "250+", text: "250+" },
];

const IND_OPTIONS = [
  { a: 0, label: "general", text: "General" },
  { a: 1.2, label: "healthcare", text: "Healthcare" },
  { a: 0.3, label: "retail", text: "Retail" },
  { a: -0.1, label: "manufacturing", text: "Manufacturing" },
  { a: -0.3, label: "business services", text: "Business services" },
  { a: -0.5, label: "distribution", text: "Distribution" },
  { a: -1.5, label: "construction & trades", text: "Construction & trades" },
  { a: -2.1, label: "technology", text: "Technology" },
];

const BASIS_OPTIONS = [
  { v: 0, label: "$0", text: "$0 — I built it from scratch" },
  { v: 250000, label: "around $250K", text: "Around $250K" },
  { v: 1000000, label: "around $1M", text: "Around $1M" },
  { v: 0, label: "$0 (not sure)", text: "Not sure — use $0" },
];

const PREM_OPTIONS = [
  { p: 0, text: "Financial buyer", small: "Fair market value — no premium" },
  { p: 0.15, text: "Competitive buyer", small: "+15% for control & synergies" },
  { p: 0.3, text: "Strategic buyer", small: "+30% — a must-have target" },
];

function Chevron() {
  return (
    <svg className="dd-chev" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Tick() {
  return (
    <span className="tick">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M2.5 8.5l3.5 3.5 7-8" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

interface DDProps {
  value: string;
  options: { v: string; label: string; text: string }[];
  ariaLabel: string;
  sheetTitle: string;
  onPick: (v: string, label: string) => void;
}

function Dropdown({ value, options, ariaLabel, sheetTitle, onPick }: DDProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [open]);

  const selIdx = Math.max(0, options.findIndex((o) => o.v === value));

  const openDD = () => {
    setActive(selIdx);
    setOpen(true);
  };

  const pick = (i: number) => {
    onPick(options[i].v, options[i].label);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openDD();
      setActive((a) => (e.key === "ArrowDown" ? Math.min(a + 1, options.length - 1) : Math.max(a - 1, 0)));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) openDD();
      else pick(active);
    } else if (e.key === "Escape") {
      setOpen(false);
    } else if (open && e.key.length === 1) {
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (hit >= 0) setActive(hit);
    }
  };

  const activeOptId = open ? `${listboxId}-opt-${active}` : undefined;

  return (
    <div className={`dd${open ? " open" : ""}`} ref={ref}>
      <button
        type="button"
        className="dd-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={activeOptId}
        onClick={() => (open ? setOpen(false) : openDD())}
        onKeyDown={onKey}
      >
        <span className="dd-val">{options[selIdx]?.text}</span>
        <Chevron />
      </button>
      <div className="dd-backdrop" onClick={() => setOpen(false)} />
      <div id={listboxId} className="dd-pop" role="listbox" aria-label={ariaLabel}>
        <div className="dd-sheet-title">{sheetTitle}</div>
        {options.map((o, i) => (
          <div
            key={o.v + o.label}
            id={`${listboxId}-opt-${i}`}
            className={`dd-opt${i === selIdx ? " sel" : ""}${i === active ? " act" : ""}`}
            role="option"
            aria-selected={i === selIdx}
            onClick={() => pick(i)}
          >
            <span>{o.text}</span>
            <Tick />
          </div>
        ))}
      </div>
    </div>
  );
}

function Accordion({
  id, open, onToggle, hot, eye, name, right, children,
}: {
  id: string; open: boolean; onToggle: (id: string) => void; hot?: boolean;
  eye: string; name: string; right: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <div className={`acc${hot ? " hot" : ""}${open ? " open" : ""}`}>
      <button type="button" className="acc-head" aria-expanded={open} onClick={() => onToggle(id)}>
        <span className="acc-name">
          <span className="acc-eye">{eye}</span>
          {name}
        </span>
        <span className="acc-right">{right}</span>
        <svg className="acc-chev" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="acc-body">
        <div className="acc-inner">
          <div className="acc-pad">{children}</div>
        </div>
      </div>
    </div>
  );
}

const METHODOLOGY = `An estimate from published ranges — not a valuation, a feasibility study, a closing statement for a specific transaction, or tax advice. Sources: NCEO, Why Selling to an ESOP Costs Less Than Selling to Another Buyer (2026) and its cost comparison table; SRS Acquiom deal-terms studies (escrow medians); practitioner closing-cost guides for lender and escrow-agent fees. Our fees are the published Forhemit fees: Self Guided $3,000 one-time; Managed fixed by QofE-normalised TTM EBITDA tier — $75,000 ($3M to under $5M), $100,000 ($5M to under $10M), $125,000 ($10M through $15M) — paid at roadmap gates by the operating company, never from seller proceeds. Partners are paid directly, on a written estimate you approve first. Traditional ESOP costs are the same published NCEO ranges, with legal shown combined ($50–150K), as traditional firms quote it, plus an ESOP consultant at $50–200K for design, coordination and implementation (Shortlister's ESOP consultant fee survey); advisors who work on a success fee instead charge about 2% of the price (NCEO), which is shown on that statement but not double-counted. From 2028, SECURE 2.0 extends a limited §1042 election to S-corporation sellers (up to 10% of the sale). Tax estimates: federal long-term capital gains at the top rate (20%) plus the 3.8% net investment income tax; state at the top marginal rate for the state selected (Tax Foundation, State Individual Income Tax Rates and Brackets, 2026 — Washington's capital-gains tax and Missouri's capital-gains exemption applied); gain = value minus the basis entered; amounts taxed as they are received, under the installment method. On the buyer path, the seller's closing costs are netted into the amount realized and the resulting tax is spread proportionally as payments are received — a simplification of the gross-profit-ratio calculation. Local taxes excluded. A planning estimate at top rates — not tax advice. Seller-note interest is estimated at 6–8% cash interest, interest-only over 7 years, taxed at the top ordinary rates (federal 37% plus the 3.8% net investment income tax, plus state). Buyer / PE pricing follows the buyer scenario picked on the results page — a financial buyer at fair market value (no premium), a competitive buyer at +15%, or a strategic buyer at +30% (public-company control premiums have historically averaged 25–40%) — because an ESOP trustee may pay no more than fair market value while a buyer may pay more; the buyer path's implied multiple is shown on its statement. Typical selling multiples rise with company value — the warning thresholds (about 5× under $5M, 6× at $5–10M, 7× at $10–15M, 8× at $15–25M, 9× above $25M) are rounded from GF Data's size tiers (≈5.5× at $1–5M, 5.6× at $5–10M, 5.9–6.7× at $10–25M; IBBA medians run lower). The industry selector shifts the threshold by the difference between GF Data's published sector average and its ≈7.3× all-deal average (healthcare ≈8.5×, retail ≈7.6×, manufacturing ≈7.2×, business services ≈7.0×, distribution ≈6.8×, technology ≈5.2×); construction & trades (−1.5×) is derived from DealStats sector medians — the one cross-source figure. Above the typical range the calculator warns but never blocks. Where §1042 is elected, the cost of funding the reinvestment of the note portion (a QRP bridge / monetization loan) is modeled as a range — 3–8% of the note portion, upfront cost plus net carry, labeled a heuristic rather than a quote — and deducted from the ESOP total. State §1042 conformity follows a 51-jurisdiction audit (November 2026; state statutes plus Tax Foundation, Sikich and CBIZ conformity tables): because §1042 gain never enters federal AGI, the deferral carries into every jurisdiction that starts from a federal figure and has no §1042 addback — and Alabama, Arkansas and New Jersey adopt it expressly or by a general nonrecognition clause. California is held out of this estimate pending written confirmation of its conformity from tax counsel, so California tax is charged. Washington's capital-gains tax should likewise not reach elected gain under its statutory definition, though its revenue department has issued no §1042 guidance. Only Pennsylvania and Mississippi tax the gain despite a federal election — and Mississippi separately excludes all gain on Mississippi-corporation stock held over a year, which the calculator applies when you say the company is a Mississippi corporation; otherwise its Mississippi charge fits out-of-state stock. Like the federal treatment, state §1042 treatment should be confirmed by your own tax counsel before you rely on it. Present values discount the seller note at 12%. Headline totals in the summary accordions are rounded to the nearest $10,000; the statements themselves show exact modeled dollars.`;

export function CostCalculatorClient() {
  const [A, setA] = useState<CalcAnswers>(DEFAULT_ANSWERS);
  const [step, setStep] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [exactText, setExactText] = useState("");
  const [band, setBand] = useState({ v: 2000000, label: "$1M – $3M" });
  const [openAcc, setOpenAcc] = useState<Record<string, boolean>>({ a1us: true, a2us: true });
  const [tab, setTab] = useState<"us" | "trad" | "sale">("us");
  const [infoOn, setInfoOn] = useState(false);
  const tabRefs = useRef<Record<"us" | "trad" | "sale", HTMLButtonElement | null>>({
    us: null,
    trad: null,
    sale: null,
  });

  const R = useMemo(() => computeAll(A), [A]);
  const capNote = capNoteText(A);
  const sNote = stateNote(A);

  const patch = (p: Partial<CalcAnswers>) => setA((prev) => ({ ...prev, ...p }));
  const toggleAcc = (id: string) => setOpenAcc((prev) => ({ ...prev, [id]: !prev[id] }));

  const goStep = (n: number) => {
    setStep(n);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chipVal = (n: number): string => {
    if (n === 1) return fmt(A.value) + " · profit " + A.ebitdaLabel;
    if (n === 2) return A.empLabel + " employees";
    if (n === 3) return A.entity === "C" ? (A.s1042 ? "C-corp · §1042 elected" : "C-corp · no §1042") : "S-corp";
    if (n === 4) return A.state + (A.state === "Mississippi" && A.msCorp ? " · MS corporation" : "");
    return "basis " + A.basisLabel;
  };

  const finish = () => {
    setShowResults(true);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, current: "us" | "trad" | "sale") => {
    const idx = TAB_KEYS.indexOf(current);
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % TAB_KEYS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + TAB_KEYS.length) % TAB_KEYS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = TAB_KEYS.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      const nextKey = TAB_KEYS[nextIdx];
      setTab(nextKey);
      tabRefs.current[nextKey]?.focus();
    }
  };

  return (
    <div className="cost-calc">
      <div className="kicker">The ESOP cost calculator</div>
      <h1>See what you&rsquo;d actually keep — after tax — three different ways.</h1>
      <p className="stand">
        Five steps, about 60 seconds, no email required. Answer a few questions about your company and see three
        closing statements — selling to your employees through us, a traditional ESOP, or a sale to a buyer or PE
        firm — each with the price, how it reaches you, every cost, the taxes, and what is held back. Your answers
        stay in this browser.
      </p>

      {!showResults && (
        <div className="card" id="wizard">
          <div className="pstep">Gate {step} of 5 · {GATE_NAMES[step - 1]}</div>
          <div className="pbar"><i style={{ width: (step / 5) * 100 + "%" }} /></div>
          <div className="gates">
            {GATE_NAMES.map((g, i) => (
              <div key={g} className={`gate${i + 1 < step ? " done" : ""}${i + 1 === step ? " now" : ""}`}>
                <i />
                <span>{g}</span>
              </div>
            ))}
          </div>
          <div className="chips">
            {[1, 2, 3, 4].filter((n) => n < step).map((n) => (
              <button key={n} type="button" className="chip" onClick={() => goStep(n)}>
                <b>Gate {n}</b>&nbsp;{chipVal(n)}
              </button>
            ))}
          </div>

          {step === 1 && (
            <div className="step on">
              <div className="q">What might your company sell for?</div>
              <p className="qh">A buyer&rsquo;s-eye estimate is fine — this is a planning tool, not a valuation.</p>
              <div className="bigval">{fmt(A.value)}</div>
              <input
                type="range" min={500000} max={30000000} step={250000} value={A.value}
                aria-label="Estimated company value"
                onChange={(e) => patch({ value: +e.target.value })}
              />
              <div className="q q-sub">And your annual profit (EBITDA)?</div>
              <p className="qh">Profit before interest, tax, depreciation and amortisation, adjusted for one-offs and above-market owner pay. Pick the closest band — we use the middle of it.</p>
              <Dropdown
                value={String(band.v)}
                options={EBITDA_OPTIONS.map((o) => ({ v: String(o.v), label: o.label, text: o.text }))}
                ariaLabel="Annual profit (EBITDA)"
                sheetTitle="Annual profit (EBITDA)"
                onPick={(v, label) => {
                  setExactText("");
                  setBand({ v: +v, label });
                  patch({ ebitda: +v, ebitdaLabel: label, ebitdaExact: false });
                }}
              />
              <input
                type="number" min={0} step={10000} inputMode="numeric" value={exactText}
                placeholder="Or type your exact EBITDA — e.g. 1750000 (optional)"
                aria-label="Exact EBITDA (optional)"
                className="exact-input"
                onChange={(e) => {
                  setExactText(e.target.value);
                  const v = parseFloat(e.target.value);
                  if (v > 0) patch({ ebitda: v, ebitdaExact: true, ebitdaLabel: "exactly " + fmt(v) });
                  else patch({ ebitdaExact: false, ebitda: band.v, ebitdaLabel: band.label });
                }}
              />
              <div className="frontstats">
                <div className="frow">
                  <span>Your selling multiple</span>
                  <b><span className="big">{multLiveText(A)}</span></b>
                </div>
              </div>
              {capNote && <p className="qh qh-warn">{capNote}</p>}
              <p className="qh qh-tight">Live — it moves as you drag the slider. Typical multiples rise with size (about 5× under $5M in value to 9× above $25M) and shift by industry, below. Above the typical range you&rsquo;ll see a warning — never a block.</p>
              <div className="q q-sub">What industry are you in?</div>
              <p className="qh">Multiples are sector-driven, so this adjusts the typical range (GF Data sector multiples). General is the all-industry average.</p>
              <div className="pills">
                {IND_OPTIONS.map((o) => (
                  <button key={o.label} type="button" className={`pill${A.indLabel === o.label ? " sel" : ""}`}
                    onClick={() => patch({ indAdj: o.a, indLabel: o.label })}>
                    {o.text}
                  </button>
                ))}
              </div>
              <div className="navrow"><button type="button" className="btn" onClick={() => goStep(2)}>Continue</button></div>
            </div>
          )}

          {step === 2 && (
            <div className="step on">
              <div className="q">How many employees do you have?</div>
              <p className="qh">Verifiable US employees — it&rsquo;s one of the gates for an ESOP to work well.</p>
              <div className="pills">
                {EMP_OPTIONS.map((o) => (
                  <button key={o.label} type="button" className={`pill${A.empLabel === o.label ? " sel" : ""}`}
                    onClick={() => { patch({ employees: o.v, empLabel: o.label }); setTimeout(() => goStep(3), 220); }}>
                    {o.text}
                  </button>
                ))}
              </div>
              <div className="navrow"><button type="button" className="btn ghost" onClick={() => goStep(1)}>Back</button></div>
            </div>
          )}

          {step === 3 && (
            <div className="step on">
              <div className="q">How is the company taxed?</div>
              <p className="qh">It changes the tax treatment of the sale — and one of the ESOP&rsquo;s biggest advantages only exists for one of these.</p>
              <div className="pills two">
                <button type="button" className={`pill${A.entity === "C" ? " sel" : ""}`} onClick={() => patch({ entity: "C" })}>
                  C corporation<small>Taxed at the company level</small>
                </button>
                <button type="button" className={`pill${A.entity === "S" ? " sel" : ""}`} onClick={() => patch({ entity: "S" })}>
                  S corporation<small>Profits pass through to the owners</small>
                </button>
              </div>
              {A.entity === "C" && (
                <div>
                  <div className="q q-sub">Planning to use &sect;1042?</div>
                  <p className="qh">C-corps selling to an ESOP can defer the federal tax by reinvesting the proceeds in qualified replacement property. State treatment varies — most states follow the federal deferral and a few don&rsquo;t; the next step shows yours.</p>
                  <div className="pills two">
                    <button type="button" className={`pill${A.s1042 ? " sel" : ""}`} onClick={() => patch({ s1042: true })}>
                      Yes — elect &amp; reinvest<small>Federal tax deferred</small>
                    </button>
                    <button type="button" className={`pill${!A.s1042 ? " sel" : ""}`} onClick={() => patch({ s1042: false })}>
                      No<small>Federal tax due as I&rsquo;m paid</small>
                    </button>
                  </div>
                </div>
              )}
              <div className="navrow">
                <button type="button" className="btn ghost" onClick={() => goStep(2)}>Back</button>
                <button type="button" className="btn" onClick={() => goStep(4)}>Continue</button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="step on">
              <div className="q">Which state is the company in?</div>
              <p className="qh">State tax is part of your bill — and some states subsidise employee-ownership transitions.</p>
              <Dropdown
                value={A.state}
                options={STATES.map((s) => ({ v: s, label: s, text: s }))}
                ariaLabel="State"
                sheetTitle="Which state is the company in?"
                onPick={(v) => patch({ state: v })}
              />
              {sNote && <p className={`statenote${sNote.warn ? " warn" : ""}`}>{sNote.text}</p>}
              {A.state === "Mississippi" && (
                <div>
                  <div className="q q-sm">Is the company incorporated in Mississippi?</div>
                  <p className="qh">Mississippi excludes all gain on Mississippi-corporation stock held over a year — if that&rsquo;s you, there is no Mississippi tax on the sale at all.</p>
                  <div className="pills two">
                    <button type="button" className={`pill${A.msCorp ? " sel" : ""}`} onClick={() => patch({ msCorp: true })}>Yes — a Mississippi corporation</button>
                    <button type="button" className={`pill${!A.msCorp ? " sel" : ""}`} onClick={() => patch({ msCorp: false })}>No — incorporated elsewhere</button>
                  </div>
                </div>
              )}
              <div className="navrow">
                <button type="button" className="btn ghost" onClick={() => goStep(3)}>Back</button>
                <button type="button" className="btn" onClick={() => goStep(5)}>Continue</button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="step on">
              <div className="q">What&rsquo;s your tax basis in the company?</div>
              <p className="qh">Roughly what you&rsquo;ve put in and already paid tax on. The taxable gain is the value minus your basis. Many founders who built from scratch have a low basis — $0 is the conservative pick.</p>
              <div className="pills">
                {BASIS_OPTIONS.map((o) => (
                  <button key={o.label} type="button" className={`pill${A.basisLabel === o.label ? " sel" : ""}`}
                    onClick={() => { patch({ basis: o.v, basisLabel: o.label }); setTimeout(finish, 220); }}>
                    {o.text}
                  </button>
                ))}
              </div>
              <div className="navrow"><button type="button" className="btn ghost" onClick={() => goStep(4)}>Back</button></div>
            </div>
          )}
        </div>
      )}

      {showResults && (
        <div id="results">
          <div className="card">
            <h2>Your three estimates</h2>
            <p className="sub">{R.sumLine}</p>
            <div className={`info${infoOn ? " on" : ""}`}>
              <button
                type="button"
                className="info-btn"
                aria-expanded={infoOn}
                aria-label="About these estimates and sources"
                onClick={() => setInfoOn((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setInfoOn(false);
                }}
              >
                <span className="info-ico" aria-hidden="true">i</span>About these estimates &amp; sources
              </button>
              <div className="info-tip">{METHODOLOGY}</div>
            </div>
            <div className="navrow navrow-tight">
              <button type="button" className="btn ghost" onClick={() => { setShowResults(false); goStep(1); }}>Edit answers</button>
            </div>

            <p className="small small-accent">All five gates clear — your exit snapshot is complete, and every figure below is built from your answers.</p>
            <div className={`track ${R.trackTone}`} dangerouslySetInnerHTML={{ __html: R.trackHtml }} />

            <div className="track warn">
              <b className="t">Your value is your own estimate</b>
              It is not a fair-market-value determination. An ESOP&rsquo;s purchase price is set by an independent valuation engaged by the trustee — and by law it cannot exceed that value. If the valuation comes in lower than the number you entered, every ESOP figure below comes down with it.
            </div>
            {R.costWarn && <div className="track warn" dangerouslySetInnerHTML={{ __html: R.costWarn }} />}
            {R.stateCounsel && <p className="small">{R.stateCounsel}</p>}
            {R.buyerWins && <div className="track good" dangerouslySetInnerHTML={{ __html: R.buyerWins }} />}

            <div className="pc-sec">
              <div className="pc-h pc-h-sm">Buyer / PE scenario</div>
              <p className="pc-hsub">What an outside buyer pays over fair market value depends on who shows up. Pick the buyer to model on the Buyer / PE path — the statements update.</p>
              <div className="pills">
                {PREM_OPTIONS.map((o) => (
                  <button key={o.p} type="button" className={`pill${A.premium === o.p ? " sel" : ""}`} onClick={() => patch({ premium: o.p })}>
                    {o.text}<small>{o.small}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="pc-sec">
              <div className="pc-h">What the seller gets</div>
              <p className="pc-hsub">Your selling multiple: <b>{R.multText}</b> — that is fair market value, and it is the price on both ESOP paths: by law an ESOP cannot pay more. A buyer can pay a premium for control and synergies, so that path starts higher — then gives some of it back in fees, escrow and tax. Tap a row to see the rest.</p>
              <div className="relstrip">
                <div className="relrow"><span>Forhemit ESOP</span><div className="relbar"><i style={{ width: R.relWidths.us + "%" }} /></div></div>
                <div className="relrow"><span>Traditional ESOP</span><div className="relbar tan"><i style={{ width: R.relWidths.trad + "%" }} /></div></div>
                <div className="relrow"><span>Buyer / PE</span><div className="relbar sale"><i style={{ width: R.relWidths.sale + "%" }} /></div></div>
              </div>
              <div className="acc-group">
                <Accordion id="a1us" hot open={!!openAcc.a1us} onToggle={toggleAcc} eye="Us" name="Forhemit ESOP"
                  right={<><span className="acc-price">{R.a1UsPrice}</span><span className="acc-pv">{R.a1UsPv}</span></>}>
                  <p className="pc-tag">Sell to your employees — we run the deal for a fixed, published fee</p>
                  <div className="pc-sub">{R.a1UsClose}</div>
                  <ul className="pc-list checks">
                    <li>Priced at independent fair market value — the legal maximum an ESOP can pay</li>
                    <li>Seller note for the rest — paid over 5–10 years, with interest</li>
                    <li>No escrow, no holdback</li>
                    <li>{R.a1UsFee}</li>
                    {R.a1UsCap && <li>{R.a1UsCap}</li>}
                    <li>~120 days from Documents-Ready, against a published definition</li>
                    <li>§1042 tax-deferred treatment may be available to qualifying sellers</li>
                  </ul>
                  <button type="button" className="see-more" onClick={() => setTab("us")}>See more</button>
                </Accordion>
                <Accordion id="a1trad" open={!!openAcc.a1trad} onToggle={toggleAcc} eye="Traditional" name="Traditional ESOP"
                  right={<><span className="acc-price">{R.a1TradPrice}</span><span className="acc-pv">{R.a1TradPv}</span></>}>
                  <p className="pc-tag">Sell to your employees — the established firms run the deal</p>
                  <div className="pc-sub">{R.a1TradClose}</div>
                  <ul className="pc-list checks">
                    <li>Priced at independent fair market value — the legal maximum an ESOP can pay</li>
                    <li>Seller note for the rest — paid over 5–10 years, with interest</li>
                    <li>No escrow, no holdback</li>
                    <li>No published fee — every engagement priced by negotiation</li>
                    <li>Typically 6–12 months, and no milestone guarantee</li>
                    {R.a1TradCap && <li>{R.a1TradCap}</li>}
                    <li>§1042 tax-deferred treatment may be available to qualifying sellers</li>
                  </ul>
                  <button type="button" className="see-more" onClick={() => setTab("trad")}>See more</button>
                </Accordion>
                <Accordion id="a1sale" open={!!openAcc.a1sale} onToggle={toggleAcc} eye="Buyer / PE" name="Buyer / PE Firm"
                  right={<><span className="acc-price">{R.a1SalePrice}</span><span className="acc-pv">{R.a1SalePv}</span></>}>
                  <p className="pc-tag">Sell to an outside buyer, an individual or a private-equity fund</p>
                  <div className="pc-sub">{R.a1SaleClose}</div>
                  <ul className="pc-list dashes">
                    <li>{R.a1SalePrem}</li>
                    <li>11% of your price held in escrow — released within ~18 months, no interest</li>
                    <li>Price adjusts at closing — working-capital true-up, debt payoff off the top</li>
                    <li>Professional fees deducted from your wire — itemised below</li>
                    <li>No §1042-style deferral available</li>
                    <li>Everything arrives within ~18 months — no 5–10 year note</li>
                  </ul>
                  <button type="button" className="see-more" onClick={() => setTab("sale")}>See more</button>
                </Accordion>
              </div>
            </div>

            <div className="pc-sec">
              <div className="pc-h">What the company pays</div>
              <div className="acc-group">
                <Accordion id="a2us" hot open={!!openAcc.a2us} onToggle={toggleAcc} eye="Us" name="Forhemit ESOP"
                  right={<><span className="acc-price">{R.a2UsPrice}</span><span className="acc-tag green">✓ Paid by the company at closing</span></>}>
                  <div className="pc-lines" dangerouslySetInnerHTML={{ __html: R.a2UsListHtml }} />
                  <p className="pc-foot">Paid by the company out of the closing financing — never deducted from your price. Your own counsel &amp; §1042 advisor are yours personally; no published range exists, so they aren&rsquo;t estimated.</p>
                </Accordion>
                <Accordion id="a2trad" open={!!openAcc.a2trad} onToggle={toggleAcc} eye="Traditional" name="Traditional ESOP"
                  right={<><span className="acc-price">{R.a2TradPrice}</span><span className="acc-tag green">Paid by the company at closing</span></>}>
                  <div className="pc-lines" dangerouslySetInnerHTML={{ __html: R.a2TradListHtml }} />
                  <p className="pc-foot">The company pays here too — out of the same financing package as your closing cash, so these costs compete with the cash that reaches you. Every fee negotiated; none published, none capped.</p>
                </Accordion>
                <Accordion id="a2sale" open={!!openAcc.a2sale} onToggle={toggleAcc} eye="Buyer / PE" name="Buyer / PE Firm"
                  right={<><span className="acc-price">{R.a2SalePrice}</span><span className="acc-tag red">Paid by You</span></>}>
                  <div className="pc-lines" dangerouslySetInnerHTML={{ __html: R.a2SaleListHtml }} />
                  <p className="pc-foot">There is no financing package in a sale — the company pays none of the deal costs, and the professional fees come off your wire instead.</p>
                </Accordion>
              </div>
            </div>

            <div className="tabs" role="tablist" aria-label="Comparison closing statements">
              <button
                ref={(el) => { tabRefs.current.us = el; }}
                type="button"
                role="tab"
                id="calc-tab-us"
                aria-selected={tab === "us"}
                aria-controls="calc-panel-us"
                tabIndex={tab === "us" ? 0 : -1}
                className={`tab${tab === "us" ? " sel" : ""}`}
                onClick={() => setTab("us")}
                onKeyDown={(e) => onTabKeyDown(e, "us")}
              >
                Us<small>Forhemit ESOP</small>
              </button>
              <button
                ref={(el) => { tabRefs.current.trad = el; }}
                type="button"
                role="tab"
                id="calc-tab-trad"
                aria-selected={tab === "trad"}
                aria-controls="calc-panel-trad"
                tabIndex={tab === "trad" ? 0 : -1}
                className={`tab${tab === "trad" ? " sel" : ""}`}
                onClick={() => setTab("trad")}
                onKeyDown={(e) => onTabKeyDown(e, "trad")}
              >
                Traditional ESOP<small>The usual firms</small>
              </button>
              <button
                ref={(el) => { tabRefs.current.sale = el; }}
                type="button"
                role="tab"
                id="calc-tab-sale"
                aria-selected={tab === "sale"}
                aria-controls="calc-panel-sale"
                tabIndex={tab === "sale" ? 0 : -1}
                className={`tab${tab === "sale" ? " sel" : ""}`}
                onClick={() => setTab("sale")}
                onKeyDown={(e) => onTabKeyDown(e, "sale")}
              >
                Buyer / PE Firm<small>Individual or fund</small>
              </button>
            </div>

            {tab === "us" && (
              <div id="calc-panel-us" role="tabpanel" aria-labelledby="calc-tab-us" className="panel on">
                <div className="vscard win">
                  <div className="vl">Sell to your employees — through Forhemit</div>
                  <div className="walk" dangerouslySetInnerHTML={{ __html: R.us.walkHtml }} />
                  <div className="vl vl-spaced">Cash in your bank at closing — before tax</div>
                  <div className="vb">{R.us.netText}</div>
                  <p>{R.us.netNote}</p>
                  <p><b>About that note:</b> it is subordinated to the bank loan and unsecured, and it is paid out of the company&rsquo;s future cash flow — if the company stumbles, the note waits. It is real value, but it is not cash, and it is not guaranteed.</p>
                  <div className="walk" dangerouslySetInnerHTML={{ __html: R.us.taxWalkHtml }} />
                  <div className="vl vl-spaced">Cash after estimated tax — at closing</div>
                  <div className="vb">{R.us.afterText}</div>
                  <p>{R.us.taxNote}</p>
                  <div className="walk" dangerouslySetInnerHTML={{ __html: R.us.noteWalkHtml }} />
                  <div className="vl vl-spaced">Total you receive — closing cash + the note, after tax</div>
                  <div className="vb">{R.us.totalText}</div>
                  <p>{R.us.totalNote}</p>
                  <div className="clock" dangerouslySetInnerHTML={{ __html: R.clockHtml }} />
                </div>
              </div>
            )}

            {tab === "trad" && (
              <div id="calc-panel-trad" role="tabpanel" aria-labelledby="calc-tab-trad" className="panel on">
                <div className="vscard">
                  <div className="vl">Sell to your employees — a traditional ESOP</div>
                  <div className="walk" dangerouslySetInnerHTML={{ __html: R.trad.walkHtml }} />
                  <div className="vl vl-spaced">Cash in your bank at closing — before tax</div>
                  <div className="vb">{R.trad.netText}</div>
                  <p>{R.trad.netNote}</p>
                  <p><b>About that note:</b> it is subordinated to the bank loan and unsecured, and it is paid out of the company&rsquo;s future cash flow — if the company stumbles, the note waits. It is real value, but it is not cash, and it is not guaranteed.</p>
                  <div className="walk" dangerouslySetInnerHTML={{ __html: R.trad.taxWalkHtml }} />
                  <div className="vl vl-spaced">Cash after estimated tax — at closing</div>
                  <div className="vb">{R.trad.afterText}</div>
                  <p>{R.trad.taxNote}</p>
                  <div className="walk" dangerouslySetInnerHTML={{ __html: R.trad.noteWalkHtml }} />
                  <div className="vl vl-spaced">Total you receive — closing cash + the note, after tax</div>
                  <div className="vb">{R.trad.totalText}</div>
                  <p>{R.trad.totalNote}</p>
                  <p className="vs-note-spaced"><b>The traditional route:</b> the same ESOP structure and the same tax treatment — what differs is how the deal is run. No traditional firm publishes its fee or a timeline; engagements are priced by negotiation and typically run 6–12 months, and there is no milestone guarantee. The cost of running the deal is uncapped — every fee is negotiated and none is published — and because the company pays those costs out of the same financing package, they compete with the cash that reaches you.</p>
                </div>
              </div>
            )}

            {tab === "sale" && (
              <div id="calc-panel-sale" role="tabpanel" aria-labelledby="calc-tab-sale" className="panel on">
                <div className="vscard">
                  <div className="vl">Sell to an individual buyer or a PE firm</div>
                  <div className="walk" dangerouslySetInnerHTML={{ __html: R.sale.walkHtml }} />
                  <div className="vl vl-spaced">Cash in your bank at closing — before tax</div>
                  <div className="vb">{R.sale.netText}</div>
                  <p>{R.sale.saleNote}</p>
                  <div className="walk" dangerouslySetInnerHTML={{ __html: R.sale.taxWalkHtml }} />
                  <div className="vl vl-spaced">Cash after estimated tax — at closing</div>
                  <div className="vb">{R.sale.afterText}</div>
                  <p>{R.sale.taxNote}</p>
                  <div className="walk" dangerouslySetInnerHTML={{ __html: R.sale.escWalkHtml }} />
                  <div className="vl vl-spaced">Total you receive — closing cash + the escrow, after tax</div>
                  <div className="vb">{R.sale.totalText}</div>
                  <p>{R.sale.totalNote}</p>
                </div>
              </div>
            )}

            <p className="small">How to read these: the two ESOP statements are the same structure — what differs is the cost of running the deal and the clock. On both, the transaction costs are paid by the company out of the financing package: real costs, but not deducted from your price the way a broker&rsquo;s fee is deducted from sale proceeds. On the buyer / PE statement every cost comes off your wire, and the escrow is money you have earned but cannot touch for 12–18 months. Published all-in estimates: ESOP transaction costs run 2–4% of price for most deals (NCEO; RBC puts larger deals at $250K–$750K+); third-party seller-side costs run 4–9% of price (NCEO) — a single deal rarely lands at the top of every range at once. NCEO&rsquo;s own legal figures conflict (its fee table says $40–75K at $10–25M value; its summary says $100–200K) — we model the table. Band answers (profit, employees, basis) are calculated at the middle of the band you picked — unless you typed an exact EBITDA, which is used as given.</p>

            <div className="lead">
              <h3>Want this as a plan, not just a number?</h3>
              <p>Check your Company Fit — the 2-Minute Check is the first gate of the same 120-day roadmap these estimates are built on.</p>
              <div className="navrow">
                <AssessmentCta className="btn alt">Take the 2-Minute Check</AssessmentCta>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
