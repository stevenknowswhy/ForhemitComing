"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  DollarSign,
  FileSpreadsheet,
  Landmark,
  Lock,
  MapPin,
  Pencil,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  BASIS_OPTIONS,
  EBITDA_OPTIONS,
  EMP_OPTIONS,
  GATE_STEPS,
  IND_OPTIONS,
  VALUE_PRESETS,
  previewTrackLabel,
} from "./constants";
import { ResultsView } from "./components/ResultsView";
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

interface DDProps {
  value: string;
  options: { v: string; label: string; text: string }[];
  ariaLabel: string;
  sheetTitle: string;
  icon?: React.ReactNode;
  onPick: (v: string, label: string) => void;
}

function Dropdown({ value, options, ariaLabel, sheetTitle, icon, onPick }: DDProps) {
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

  return (
    <div className={`dd${open ? " open" : ""}`} ref={ref}>
      <button
        type="button"
        className="dd-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={open ? `${listboxId}-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openDD())}
        onKeyDown={onKey}
      >
        <span className="dd-val-wrap">
          {icon && <span className="dd-lead-ico" aria-hidden="true">{icon}</span>}
          <span className="dd-val">{options[selIdx]?.text}</span>
        </span>
        <ChevronDown className="dd-chev" size={18} aria-hidden="true" />
      </button>
      <div className="dd-backdrop" onClick={() => setOpen(false)} />
      <div id={listboxId} className="dd-pop" role="listbox" aria-label={ariaLabel} tabIndex={0}>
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
            <Check className="tick" size={16} aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CostCalculatorClient() {
  const [A, setA] = useState<CalcAnswers>(DEFAULT_ANSWERS);
  const [step, setStep] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [exactText, setExactText] = useState("");
  const [band, setBand] = useState({ v: 2000000, label: "$1M – $3M" });

  const R = useMemo(() => computeAll(A), [A]);
  const capNote = capNoteText(A);
  const sNote = stateNote(A);

  const patch = (p: Partial<CalcAnswers>) => setA((prev) => ({ ...prev, ...p }));

  const goStep = (n: number) => {
    setStep(n);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetAll = () => {
    setA(DEFAULT_ANSWERS);
    setExactText("");
    setBand({ v: 2000000, label: "$1M – $3M" });
    setShowResults(false);
    goStep(1);
  };

  const chipVal = (n: number): string => {
    if (n === 1) return fmt(A.value) + " · " + A.ebitdaLabel;
    if (n === 2) return A.empLabel + " team";
    if (n === 3) return A.entity === "C" ? (A.s1042 ? "C-corp · §1042" : "C-corp") : "S-corp";
    if (n === 4) return A.state + (A.state === "Mississippi" && A.msCorp ? " · MS corp" : "");
    return "basis " + A.basisLabel;
  };

  const finish = () => {
    setShowResults(true);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`cost-calc${showResults ? " results-wide" : ""}`}>
      <div className="kicker">The ESOP cost calculator</div>
      <h1>See what you&rsquo;d actually keep — after tax — three different ways.</h1>
      <p className="stand">
        Compare selling to your employees with Forhemit, a traditional ESOP, or an outside Buyer / PE firm — with
        closing cash, fees, taxes, and holdbacks side by side.
      </p>
      <div className="cc-trust-row">
        <span><Clock size={15} aria-hidden="true" /> ~60 seconds</span>
        <span><Lock size={15} aria-hidden="true" /> Private in your browser</span>
        <span><CheckCircle2 size={15} aria-hidden="true" /> No email required</span>
      </div>

      {!showResults && (
        <div className="card" id="wizard">
          <div className="pstep">Gate {step} of 5 · {GATE_STEPS[step - 1].label}</div>
          <div className="pbar"><i style={{ width: (step / 5) * 100 + "%" }} /></div>

          <div className="gates">
            {GATE_STEPS.map((g, i) => {
              const num = i + 1;
              const isDone = num < step;
              const isNow = num === step;
              const StepIcon = g.Icon;
              return (
                <button
                  key={g.label}
                  type="button"
                  disabled={!isDone}
                  onClick={() => isDone && goStep(num)}
                  aria-current={isNow ? "step" : undefined}
                  aria-label={isDone ? `Edit Gate ${num}: ${g.label}` : `Gate ${num}: ${g.label}`}
                  className={`gate${isDone ? " done" : ""}${isNow ? " now" : ""}`}
                >
                  <span className="gate-dot" aria-hidden="true">
                    {isDone ? <Check size={14} strokeWidth={2.5} /> : <StepIcon size={14} strokeWidth={2} />}
                  </span>
                  <span className="gate-lbl">{g.label}</span>
                </button>
              );
            })}
          </div>

          {step > 1 && (
            <div className="chips">
              {[1, 2, 3, 4].filter((n) => n < step).map((n) => (
                <button key={n} type="button" className="chip" onClick={() => goStep(n)}>
                  <b>Gate {n}</b>&nbsp;{chipVal(n)}
                  <Pencil size={12} aria-hidden="true" className="chip-edit" />
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="step on">
              <div className="q">What might your company sell for?</div>
              <p className="qh">A buyer&rsquo;s-eye estimate is fine — this is a planning tool, not a valuation.</p>

              <div className="cc-val-row">
                <div className="bigval">{fmt(A.value)}</div>
                <div className="cc-presets" role="group" aria-label="Quick company value presets">
                  {VALUE_PRESETS.map((p) => (
                    <button
                      key={p.v}
                      type="button"
                      className={`cc-preset${A.value === p.v ? " sel" : ""}`}
                      onClick={() => patch({ value: p.v })}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="range" min={500000} max={30000000} step={250000} value={A.value}
                aria-label="Estimated company value"
                onChange={(e) => patch({ value: +e.target.value })}
              />
              <div className="cc-range-ticks" aria-hidden="true">
                <span>$500K</span>
                <span>$10M</span>
                <span>$20M</span>
                <span>$30M</span>
              </div>

              <div className="q q-sub">And your annual profit (EBITDA)?</div>
              <p className="qh">
                Profit before interest, tax, depreciation and amortization, adjusted for one-offs and above-market owner pay.
              </p>
              <div className="cc-ebitda-grid">
                <Dropdown
                  value={String(band.v)}
                  options={EBITDA_OPTIONS.map((o) => ({ v: String(o.v), label: o.label, text: o.text }))}
                  ariaLabel="Annual profit (EBITDA)"
                  sheetTitle="Annual profit (EBITDA)"
                  icon={<DollarSign size={16} />}
                  onPick={(v, label) => {
                    setExactText("");
                    setBand({ v: +v, label });
                    patch({ ebitda: +v, ebitdaLabel: label, ebitdaExact: false });
                  }}
                />
                <input
                  type="number" min={0} step={10000} inputMode="numeric" value={exactText}
                  placeholder="Or exact EBITDA — e.g. 1750000"
                  aria-label="Exact EBITDA (optional)"
                  className="exact-input"
                  onChange={(e) => {
                    setExactText(e.target.value);
                    const v = parseFloat(e.target.value);
                    if (v > 0) patch({ ebitda: v, ebitdaExact: true, ebitdaLabel: "exactly " + fmt(v) });
                    else patch({ ebitdaExact: false, ebitda: band.v, ebitdaLabel: band.label });
                  }}
                />
              </div>

              <div className="frontstats">
                <div className="frow">
                  <span>Your selling multiple</span>
                  <b><span className="big">{multLiveText(A)}</span></b>
                </div>
                <div className="frow">
                  <span>Estimated Forhemit track</span>
                  <b>{previewTrackLabel(A.ebitda)}</b>
                </div>
              </div>
              {capNote && (
                <p className="qh qh-warn">
                  <AlertTriangle size={16} aria-hidden="true" />
                  <span>{capNote}</span>
                </p>
              )}

              <div className="q q-sub">What industry are you in?</div>
              <p className="qh">Adjusts the typical selling-multiple benchmark (GF Data sector multiples).</p>
              <div className="cc-icon-grid four">
                {IND_OPTIONS.map(({ a, label, text, Icon }) => (
                  <button
                    key={label}
                    type="button"
                    className={`cc-tile${A.indLabel === label ? " sel" : ""}`}
                    onClick={() => patch({ indAdj: a, indLabel: label })}
                  >
                    <span className="cc-tile-ico" aria-hidden="true"><Icon size={18} /></span>
                    <span className="cc-tile-lbl">{text}</span>
                  </button>
                ))}
              </div>
              <div className="navrow">
                <button type="button" className="btn" onClick={() => goStep(2)}>
                  Continue <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="step on">
              <div className="q">How many employees do you have?</div>
              <p className="qh">Verifiable US employees — one of the core sizing gates for a successful ESOP.</p>
              <div className="cc-icon-grid three">
                {EMP_OPTIONS.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    className={`cc-tile${A.empLabel === o.label ? " sel" : ""}`}
                    onClick={() => patch({ employees: o.v, empLabel: o.label })}
                  >
                    <span className="cc-tile-ico" aria-hidden="true"><Users size={18} /></span>
                    <span className="cc-tile-lbl">{o.text}</span>
                    <span className="cc-tile-sub">employees</span>
                  </button>
                ))}
              </div>
              <div className="navrow">
                <button type="button" className="btn ghost" onClick={() => goStep(1)}>
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </button>
                <button type="button" className="btn" onClick={() => goStep(3)}>
                  Continue <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="step on">
              <div className="q">How is the company taxed?</div>
              <p className="qh">Determines whether federal §1042 tax deferral or 100% S-corp tax exemption applies.</p>
              <div className="cc-icon-grid two">
                <button type="button" className={`cc-tile left${A.entity === "C" ? " sel" : ""}`} onClick={() => patch({ entity: "C" })}>
                  <span className="cc-tile-ico" aria-hidden="true"><Landmark size={20} /></span>
                  <span className="cc-tile-lbl">C corporation</span>
                  <span className="cc-tile-sub">Taxed at company level • eligible for §1042 rollover</span>
                </button>
                <button type="button" className={`cc-tile left${A.entity === "S" ? " sel" : ""}`} onClick={() => patch({ entity: "S" })}>
                  <span className="cc-tile-ico" aria-hidden="true"><FileSpreadsheet size={20} /></span>
                  <span className="cc-tile-lbl">S corporation</span>
                  <span className="cc-tile-sub">Pass-through income • ESOP share pays 0% federal tax post-close</span>
                </button>
              </div>

              {A.entity === "C" && (
                <div>
                  <div className="q q-sub">Planning to elect §1042 tax deferral?</div>
                  <p className="qh">
                    C-corp sellers can defer federal capital-gains tax by reinvesting proceeds into qualified replacement property.
                  </p>
                  <div className="cc-icon-grid two">
                    <button type="button" className={`cc-tile left${A.s1042 ? " sel" : ""}`} onClick={() => patch({ s1042: true })}>
                      <span className="cc-tile-ico" aria-hidden="true"><ShieldCheck size={20} /></span>
                      <span className="cc-tile-lbl">Yes — elect &amp; reinvest</span>
                      <span className="cc-tile-sub">Federal capital gains tax deferred</span>
                    </button>
                    <button type="button" className={`cc-tile left${!A.s1042 ? " sel" : ""}`} onClick={() => patch({ s1042: false })}>
                      <span className="cc-tile-ico" aria-hidden="true"><CalendarClock size={20} /></span>
                      <span className="cc-tile-lbl">No deferral</span>
                      <span className="cc-tile-sub">Pay federal tax as proceeds arrive</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="navrow">
                <button type="button" className="btn ghost" onClick={() => goStep(2)}>
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </button>
                <button type="button" className="btn" onClick={() => goStep(4)}>
                  Continue <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="step on">
              <div className="q">Which state is the company in?</div>
              <p className="qh">State tax affects net proceeds — and many states subsidize or conform to employee-ownership deferrals.</p>
              <Dropdown
                value={A.state}
                options={STATES.map((s) => ({ v: s, label: s, text: s }))}
                ariaLabel="State"
                sheetTitle="Which state is the company in?"
                icon={<MapPin size={16} />}
                onPick={(v) => patch({ state: v })}
              />
              {sNote && (
                <p className={`statenote${sNote.warn ? " warn" : ""}`}>
                  {sNote.warn ? <AlertTriangle size={16} aria-hidden="true" /> : <CheckCircle2 size={16} aria-hidden="true" />}
                  <span>{sNote.text}</span>
                </p>
              )}
              {A.state === "Mississippi" && (
                <div>
                  <div className="q q-sm">Is the company incorporated in Mississippi?</div>
                  <p className="qh">Mississippi excludes gain on Mississippi-corporation stock held over a year.</p>
                  <div className="cc-icon-grid two">
                    <button type="button" className={`cc-tile left${A.msCorp ? " sel" : ""}`} onClick={() => patch({ msCorp: true })}>
                      <span className="cc-tile-lbl">Yes — Mississippi corporation</span>
                    </button>
                    <button type="button" className={`cc-tile left${!A.msCorp ? " sel" : ""}`} onClick={() => patch({ msCorp: false })}>
                      <span className="cc-tile-lbl">No — incorporated elsewhere</span>
                    </button>
                  </div>
                </div>
              )}
              <div className="navrow">
                <button type="button" className="btn ghost" onClick={() => goStep(3)}>
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </button>
                <button type="button" className="btn" onClick={() => goStep(5)}>
                  Continue <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="step on">
              <div className="q">What&rsquo;s your tax basis in the company?</div>
              <p className="qh">
                Roughly what you&rsquo;ve invested and already paid tax on. Taxable gain equals sale price minus basis.
              </p>
              <div className="cc-icon-grid two">
                {BASIS_OPTIONS.map(({ v, label, text, hint, Icon }) => (
                  <button
                    key={label}
                    type="button"
                    className={`cc-tile left${A.basisLabel === label ? " sel" : ""}`}
                    onClick={() => patch({ basis: v, basisLabel: label })}
                  >
                    <span className="cc-tile-ico" aria-hidden="true"><Icon size={18} /></span>
                    <span className="cc-tile-lbl">{text}</span>
                    <span className="cc-tile-sub">{hint}</span>
                  </button>
                ))}
              </div>
              <div className="navrow">
                <button type="button" className="btn ghost" onClick={() => goStep(4)}>
                  <ArrowLeft size={16} aria-hidden="true" /> Back
                </button>
                <button type="button" className="btn" onClick={finish}>
                  See My 3 Exit Estimates <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {showResults && (
        <ResultsView
          A={A}
          R={R}
          onPatch={patch}
          onEdit={() => { setShowResults(false); goStep(1); }}
          onReset={resetAll}
        />
      )}
    </div>
  );
}
