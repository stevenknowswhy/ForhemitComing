"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  HeartHandshake,
  Info,
  Lock,
  Pencil,
  PiggyBank,
  Printer,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { AssessmentCta } from "../../../home/components/AssessmentCta";
import { METHODOLOGY, PREM_OPTIONS, TAB_KEYS, compactFmt } from "../constants";
import type { CalcAnswers, CalcResults } from "../engine";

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
          <span className="acc-title">{name}</span>
        </span>
        <span className="acc-right">{right}</span>
        <ChevronDown className="acc-chev" size={18} aria-hidden="true" />
      </button>
      <div className="acc-body">
        <div className="acc-inner">
          <div className="acc-pad">{children}</div>
        </div>
      </div>
    </div>
  );
}

interface ResultsViewProps {
  A: CalcAnswers;
  R: CalcResults;
  onPatch: (p: Partial<CalcAnswers>) => void;
  onEdit: () => void;
  onReset: () => void;
}

export function ResultsView({ A, R, onPatch, onEdit, onReset }: ResultsViewProps) {
  const [openAcc, setOpenAcc] = useState<Record<string, boolean>>({ a1us: true, a2us: true });
  const [tab, setTab] = useState<"us" | "trad" | "sale">("us");
  const [infoOn, setInfoOn] = useState(false);
  const tabRefs = useRef<Record<"us" | "trad" | "sale", HTMLButtonElement | null>>({
    us: null,
    trad: null,
    sale: null,
  });
  const ledgerRef = useRef<HTMLDivElement>(null);

  const toggleAcc = (id: string) => setOpenAcc((prev) => ({ ...prev, [id]: !prev[id] }));

  const jumpToStatement = (target: "us" | "trad" | "sale") => {
    setTab(target);
    ledgerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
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

  const usTotalMid = (R.us.totalLo + R.us.totalHi) / 2;
  const saleTotalMid = (R.sale.totalLo + R.sale.totalHi) / 2;
  const netDelta = usTotalMid - saleTotalMid;
  const feeSaveSaleMid = Math.max(0, (R.sale.scLo + R.sale.scHi) / 2 - (R.us.ecLo + R.us.ecHi) / 2);
  const feeSaveTradHi = Math.max(0, R.trad.ecHi - R.us.ecHi);
  const escrowAvoided = A.value * (1 + A.premium) * 0.11;

  return (
    <div id="results">
      <div className="card">
        <div className="cc-res-head">
          <div>
            <h2>Your three exit estimates</h2>
            <p className="sub">{R.sumLine}</p>
          </div>
          <div className="cc-toolbar" role="toolbar" aria-label="Calculator actions">
            <button type="button" className="cc-icon-btn" title="Edit answers" aria-label="Edit answers" onClick={onEdit}>
              <Pencil size={15} aria-hidden="true" />
              <span>Edit</span>
            </button>
            <button
              type="button"
              className={`cc-icon-btn${infoOn ? " active" : ""}`}
              title="About estimates and sources"
              aria-label="About these estimates and sources"
              aria-expanded={infoOn}
              onClick={() => setInfoOn((v) => !v)}
            >
              <Info size={15} aria-hidden="true" />
              <span>Sources</span>
            </button>
            <button
              type="button"
              className="cc-icon-btn"
              title="Print or save PDF"
              aria-label="Print estimates"
              onClick={() => typeof window !== "undefined" && window.print()}
            >
              <Printer size={15} aria-hidden="true" />
              <span>Print</span>
            </button>
            <button type="button" className="cc-icon-btn" title="Reset calculator" aria-label="Reset calculator" onClick={onReset}>
              <RotateCcw size={15} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {infoOn && (
          <div className="cc-info-drawer" role="region" aria-label="Methodology and sources">
            <div className="cc-info-head">
              <strong>Methodology, sources &amp; modeling notes</strong>
              <button type="button" className="cc-info-close" aria-label="Close methodology notes" onClick={() => setInfoOn(false)}>
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <p>{METHODOLOGY}</p>
          </div>
        )}

        <div className="cc-kpi-grid" aria-label="Key value and savings highlights">
          <div className="cc-kpi-card highlight">
            <span className="cc-kpi-ico" aria-hidden="true"><TrendingUp size={18} /></span>
            <span className="cc-kpi-lbl">
              {netDelta > 10000 ? "Est. after-tax advantage" : "Forhemit after-tax total"}
            </span>
            <strong className="cc-kpi-val">
              {netDelta > 10000 ? `+${compactFmt(netDelta)}` : R.a1UsPrice}
            </strong>
            <span className="cc-kpi-sub">
              {netDelta > 10000 ? "More kept vs. Buyer / PE (incl. 5–10 yr note)" : R.a1UsPv}
            </span>
          </div>

          <div className="cc-kpi-card">
            <span className="cc-kpi-ico" aria-hidden="true"><PiggyBank size={18} /></span>
            <span className="cc-kpi-lbl">
              {feeSaveSaleMid > 10000 ? "Deal fee savings" : "Forhemit ESOP deal costs"}
            </span>
            <strong className="cc-kpi-val">
              {feeSaveSaleMid > 10000 ? `~${compactFmt(feeSaveSaleMid)}` : R.a2UsPrice}
            </strong>
            <span className="cc-kpi-sub">
              {feeSaveSaleMid > 10000 ? (
                <>
                  Lower deal costs vs. Buyer / PE • $0 off your wire
                  {feeSaveTradHi > 10000 ? ` (save up to ${compactFmt(feeSaveTradHi)} vs. Trad.)` : ""}
                </>
              ) : (
                "Paid from ESOP financing • $0 off your wire"
              )}
            </span>
          </div>

          <div className="cc-kpi-card">
            <span className="cc-kpi-ico" aria-hidden="true"><ShieldCheck size={18} /></span>
            <span className="cc-kpi-lbl">Escrow holdback avoided</span>
            <strong className="cc-kpi-val">$0 held</strong>
            <span className="cc-kpi-sub">
              vs. {compactFmt(escrowAvoided)} (11%) locked 12–18 mo in Buyer / PE
            </span>
          </div>

          <div className="cc-kpi-card">
            <span className="cc-kpi-ico" aria-hidden="true"><Clock size={18} /></span>
            <span className="cc-kpi-lbl">Time to closing</span>
            <strong className="cc-kpi-val">~120 days</strong>
            <span className="cc-kpi-sub">vs. 6–12 mo Traditional ESOP • fixed written fee</span>
          </div>
        </div>

        <div className="cc-benefits-strip">
          <span><Lock size={14} aria-hidden="true" /> Fixed fee in writing</span>
          <span><CheckCircle2 size={14} aria-hidden="true" /> Paid from financing, not your wire</span>
          <span><Shield size={14} aria-hidden="true" /> Milestone &amp; refund protection</span>
          <span><HeartHandshake size={14} aria-hidden="true" /> Keep your team &amp; independence</span>
        </div>

        <div className={`track ${R.trackTone}`}>
          <div dangerouslySetInnerHTML={{ __html: R.trackHtml }} />
          <div className="cc-track-foot">
            <Link href="/pricing">Compare Self Guided &amp; Managed pricing →</Link>
          </div>
        </div>

        {R.buyerWins && <div className="track good" dangerouslySetInnerHTML={{ __html: R.buyerWins }} />}
        {R.costWarn && <div className="track warn" dangerouslySetInnerHTML={{ __html: R.costWarn }} />}

        <div className="track warn">
          <b className="t">Your value is your own estimate</b>
          It is not a fair-market-value determination. An ESOP&rsquo;s purchase price is set by an independent valuation engaged
          by the trustee — and by law it cannot exceed that value. If the valuation comes in lower than the number you
          entered, every ESOP figure below comes down with it.
        </div>
        {R.stateCounsel && <p className="small">{R.stateCounsel}</p>}

        <div className="pc-sec">
          <div className="pc-h pc-h-sm">Buyer / PE scenario</div>
          <p className="pc-hsub">Compare against an outside buyer at fair market value, +15% competitive premium, or +30% strategic target:</p>
          <div className="cc-scenario-bar" role="group" aria-label="Buyer or PE scenario">
            {PREM_OPTIONS.map(({ p, text, small, Icon }) => (
              <button
                key={p}
                type="button"
                aria-pressed={A.premium === p}
                className={`cc-seg-btn${A.premium === p ? " sel" : ""}`}
                onClick={() => onPatch({ premium: p })}
              >
                <Icon size={16} aria-hidden="true" />
                <span>
                  <strong>{text}</strong>
                  <small>{small}</small>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="pc-sec">
          <div className="pc-h">What the seller gets</div>
          <p className="pc-hsub">
            Your selling multiple: <b>{R.multText}</b> — fair market value on both ESOP paths. A buyer may pay a
            premium, then loses proceeds to banker fees, 11% escrow, and capital-gains tax.
          </p>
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
              <button type="button" className="see-more" onClick={() => jumpToStatement("us")}>
                View full closing statement <ArrowDown size={14} aria-hidden="true" />
              </button>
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
              <button type="button" className="see-more" onClick={() => jumpToStatement("trad")}>
                View full closing statement <ArrowDown size={14} aria-hidden="true" />
              </button>
            </Accordion>
            <Accordion id="a1sale" open={!!openAcc.a1sale} onToggle={toggleAcc} eye="Buyer / PE" name="Buyer / PE Firm"
              right={<><span className="acc-price">{R.a1SalePrice}</span><span className="acc-pv">{R.a1SalePv}</span></>}>
              <p className="pc-tag">Sell to an outside buyer, an individual or a private-equity fund</p>
              <div className="pc-sub">{R.a1SaleClose}</div>
              <ul className="pc-list dashes">
                <li>{R.a1SalePrem}</li>
                <li>11% of your price held in escrow — released within ~18 months, no interest</li>
                <li>Price adjusts at closing — working-capital true-up, debt payoff off the top</li>
                <li>Professional fees deducted from your wire — itemized below</li>
                <li>No §1042-style deferral available</li>
                <li>Everything arrives within ~18 months — no 5–10 year note</li>
              </ul>
              <button type="button" className="see-more" onClick={() => jumpToStatement("sale")}>
                View full closing statement <ArrowDown size={14} aria-hidden="true" />
              </button>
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

        <div id="closing-statements" ref={ledgerRef} className="pc-sec">
          <div className="pc-h pc-h-sm">Full closing statements</div>
          <p className="pc-hsub">Line-by-line proceeds, taxes, financing, and holdbacks across all three paths.</p>

          <div className="tabs" role="tablist" aria-label="Comparison closing statements">
            <button
              ref={(el) => { tabRefs.current.us = el; }}
              type="button" role="tab" id="calc-tab-us" aria-selected={tab === "us"} aria-controls="calc-panel-us"
              tabIndex={tab === "us" ? 0 : -1} className={`tab${tab === "us" ? " sel" : ""}`}
              onClick={() => setTab("us")} onKeyDown={(e) => onTabKeyDown(e, "us")}
            >
              <span className="tab-top"><Sparkles size={14} aria-hidden="true" /> Forhemit</span>
              <small>Fixed-fee ESOP</small>
            </button>
            <button
              ref={(el) => { tabRefs.current.trad = el; }}
              type="button" role="tab" id="calc-tab-trad" aria-selected={tab === "trad"} aria-controls="calc-panel-trad"
              tabIndex={tab === "trad" ? 0 : -1} className={`tab${tab === "trad" ? " sel" : ""}`}
              onClick={() => setTab("trad")} onKeyDown={(e) => onTabKeyDown(e, "trad")}
            >
              <span className="tab-top"><Building2 size={14} aria-hidden="true" /> Traditional</span>
              <small>Usual ESOP firms</small>
            </button>
            <button
              ref={(el) => { tabRefs.current.sale = el; }}
              type="button" role="tab" id="calc-tab-sale" aria-selected={tab === "sale"} aria-controls="calc-panel-sale"
              tabIndex={tab === "sale" ? 0 : -1} className={`tab${tab === "sale" ? " sel" : ""}`}
              onClick={() => setTab("sale")} onKeyDown={(e) => onTabKeyDown(e, "sale")}
            >
              <span className="tab-top"><Briefcase size={14} aria-hidden="true" /> Buyer / PE</span>
              <small>Outside sale</small>
            </button>
          </div>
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

        <p className="small">
          How to read these: the two ESOP statements are the same structure — what differs is the cost of running the deal and
          the clock. On both, transaction costs are paid by the company out of the financing package rather than deducted from
          your proceeds. Band answers (profit, employees, basis) are calculated at the middle of the band you picked unless
          you entered an exact EBITDA.
        </p>

        <div className="lead">
          <h3>Want this as a concrete 120-day plan, not just a number?</h3>
          <p>
            Check your Company Fit in two minutes — or review our fixed-fee Self Guided ($3,000) and Managed plans with your CPA.
          </p>
          <div className="cc-lead-actions">
            <AssessmentCta className="btn alt">Take the 2-Minute Check</AssessmentCta>
            <Link href="/pricing" className="btn ghost">View Fixed-Fee Plans</Link>
            <Link href="/pricing/one-pager" className="cc-text-link">Printable fee memo →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
