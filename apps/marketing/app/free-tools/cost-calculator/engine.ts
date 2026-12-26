/**
 * ESOP cost calculator engine — a faithful TypeScript port of the reviewed
 * v6.15/v7 calculator build (CALCULATOR-2026-11-25.html), verified against
 * the original across an 18-case input matrix (golden test, 2026-11-30).
 *
 * The ONLY intentional deviation from the original build is the California
 * §1042 hold (ruled 2026-11-30): California is NOT counted as a §1042-
 * conforming state in this estimate — its state tax is charged — and the
 * copy asserting California conformity is removed, pending written
 * confirmation from tax counsel. Federal treatment is unchanged.
 */

export interface CalcAnswers {
  value: number;
  ebitda: number;
  ebitdaLabel: string;
  ebitdaExact: boolean;
  employees: number;
  empLabel: string;
  basis: number;
  basisLabel: string;
  entity: "C" | "S";
  s1042: boolean;
  state: string;
  premium: number;
  indAdj: number;
  indLabel: string;
  msCorp: boolean;
}

export const DEFAULT_ANSWERS: CalcAnswers = {
  value: 6000000,
  ebitda: 2000000,
  ebitdaLabel: "$1M – $3M",
  ebitdaExact: false,
  employees: 35,
  empLabel: "20 – 50",
  basis: 0,
  basisLabel: "$0",
  entity: "C",
  s1042: true,
  state: "California",
  premium: 0.15,
  indAdj: 0,
  indLabel: "general",
  msCorp: false,
};

// Top marginal state rate on the gain (Tax Foundation, State Individual Income Tax Rates and Brackets, 2026).
// Missouri exempts capital gains (0). Washington has no income tax but a capital-gains tax — handled in stateTaxOn.
export const STATE_TAX: Record<string, number> = { "Alabama": 0.05, "Alaska": 0, "Arizona": 0.025, "Arkansas": 0.039, "California": 0.133, "Colorado": 0.044, "Connecticut": 0.0699, "Delaware": 0.066, "District of Columbia": 0.1075, "Florida": 0, "Georgia": 0.0519, "Hawaii": 0.11, "Idaho": 0.053, "Illinois": 0.0495, "Indiana": 0.0295, "Iowa": 0.038, "Kansas": 0.0558, "Kentucky": 0.035, "Louisiana": 0.03, "Maine": 0.0715, "Maryland": 0.065, "Massachusetts": 0.09, "Michigan": 0.0425, "Minnesota": 0.0985, "Mississippi": 0.04, "Missouri": 0, "Montana": 0.0565, "Nebraska": 0.0455, "Nevada": 0, "New Hampshire": 0, "New Jersey": 0.1075, "New Mexico": 0.059, "New York": 0.109, "North Carolina": 0.0399, "North Dakota": 0.025, "Ohio": 0.0275, "Oklahoma": 0.045, "Oregon": 0.099, "Pennsylvania": 0.0307, "Rhode Island": 0.0599, "South Carolina": 0.06, "South Dakota": 0, "Tennessee": 0, "Texas": 0, "Utah": 0.045, "Vermont": 0.0875, "Virginia": 0.0575, "Washington": 0, "West Virginia": 0.0482, "Wisconsin": 0.0765, "Wyoming": 0 };

export const STATES = ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"];

function pct(x: number): string {
  return (x * 100).toFixed(2).replace(/\.?0+$/, "") + "%";
}

export function stateTaxOn(A: CalcAnswers, rec: number): number {
  const st = A.state;
  if (st === "Washington") {
    let t = 0;
    if (rec > 278000) t += 0.07 * (Math.min(rec, 1000000) - 278000);
    if (rec > 1000000) t += 0.09 * (rec - 1000000);
    return t;
  }
  return (STATE_TAX[st] || 0) * rec;
}

export function stateLabel(A: CalcAnswers): string {
  const st = A.state;
  if (st === "Washington") return "Washington — capital-gains tax (7%/9% over the $278K deduction)";
  const r = STATE_TAX[st] || 0;
  if (st === "Missouri") return "Missouri — capital gains exempt";
  return r > 0 ? st + " — top rate " + pct(r) : st + " — no state income tax";
}

export function interestTaxOn(A: CalcAnswers, amt: number): number {
  const st = A.state;
  const sr = st === "Washington" ? 0 : st === "Missouri" ? 0.047 : STATE_TAX[st] || 0;
  return amt * (0.37 + 0.038 + sr);
}

// The California §1042 hold as an explicit flag (hold ruled 2026-11-30; buyer-wins banner
// suppression added 2026-12-08 on Stefano's ruling from the staging panel — ChatGPT's option:
// suppress, never reword around a placeholder input). California is deliberately absent from
// STATE_1042 below while this is true. LIFTING THE HOLD = add "California": true to STATE_1042
// AND set this flag to false, in the same change: the banner suppression in computeAll keys
// off this flag, so it cannot outlive the hold.
export const CA_1042_HELD = true;

export function ca1042Held(A: CalcAnswers): boolean {
  return CA_1042_HELD && A.state === "California" && A.entity === "C" && A.s1042;
}

// States that conform to §1042 for C-corp ESOP sales (state tax deferred like the federal).
// Source: 51-jurisdiction audit, Nov 2026: §1042 gain never enters federal AGI, so deferral flows
// through every federal-AGI/FTI starting-point state with no §1042 addback; AL, AR and NJ adopt
// it expressly or by nonrecognition clause; WA's capital-gains tax does not disregard §1042, so
// elected gain stays out of its base (statutory inference — no WA DOR guidance). Only PA and MS
// do not conform. CALIFORNIA IS HELD OUT of this set (ruled 2026-11-30): the audit reads CA as
// conforming (RTC §18042), but the treatment is not released publicly until tax counsel confirms
// it in writing — so this estimate charges California tax like a non-conforming state.
export const STATE_1042: Record<string, boolean> = { "Alabama": true, "Arizona": true, "Arkansas": true, "Colorado": true, "Connecticut": true, "Delaware": true, "District of Columbia": true, "Georgia": true, "Hawaii": true, "Idaho": true, "Illinois": true, "Indiana": true, "Iowa": true, "Kansas": true, "Kentucky": true, "Louisiana": true, "Maine": true, "Maryland": true, "Massachusetts": true, "Michigan": true, "Minnesota": true, "Missouri": true, "Montana": true, "Nebraska": true, "New Jersey": true, "New Mexico": true, "New York": true, "North Carolina": true, "North Dakota": true, "Ohio": true, "Oklahoma": true, "Oregon": true, "Rhode Island": true, "South Carolina": true, "Utah": true, "Vermont": true, "Virginia": true, "Washington": true, "West Virginia": true, "Wisconsin": true };

export function stateDefers1042(A: CalcAnswers): boolean {
  return !!STATE_1042[A.state];
}

// Mississippi excludes ALL gain on Mississippi-corporation stock held over a year (Miss. Code
// §27-7-9(f)(10)) — not a deferral but an exclusion, and it applies on any sale path.
export function stateExcludesGain(A: CalcAnswers): boolean {
  return A.state === "Mississippi" && A.msCorp;
}

export function fmt(n: number): string {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export function managedFee(e: number): number | null {
  if (e < 3000000) return null;
  if (e < 5000000) return 75000;
  if (e <= 10000000) return 100000;
  if (e <= 15000000) return 125000;
  return -1; // above published tiers
}

function wsec(t: string): string {
  return "<div class='wsec'>" + t + "</div>";
}
function wline(label: string, amt: string): string {
  return "<div class='wline'><span>" + label + "</span><span>" + amt + "</span></div>";
}
function wmut(label: string, note: string): string {
  return "<div class='wline muted'><span>" + label + "</span><span>" + note + "</span></div>";
}
function wsub(label: string, amt: string): string {
  return "<div class='wline sub'><span>" + label + "</span><span>" + amt + "</span></div>";
}
function rng(lo: number, hi: number): string {
  return fmt(lo) + " – " + fmt(hi);
}
function rngEq(lo: number, hi: number): string {
  return lo === hi ? fmt(lo) : rng(lo, hi);
}
function rngR(lo: number, hi: number): string {
  const a = Math.round(lo / 10000) * 10000, b = Math.round(hi / 10000) * 10000;
  return a === b ? fmt(a) : fmt(a) + " – " + fmt(b);
}
function drng(lo: number, hi: number): string {
  return "−" + fmt(lo) + " – " + fmt(hi);
}

// Third-party seller cost bands (NCEO 2026 cost table; SRS Acquiom for escrows)
function successBand(v: number): [number, number] {
  if (v < 5000000) return [0.06, 0.12];
  if (v <= 25000000) return [0.05, 0.08];
  return [0.04, 0.06];
}
function saleLegal(v: number): [number, number] {
  return v <= 25000000 ? [40000, 75000] : [75000, 200000];
}
function saleAcct(v: number): [number, number] {
  return v <= 25000000 ? [25000, 50000] : [50000, 150000];
}
function agentFee(v: number): [number, number] {
  return v < 10000000 ? [2500, 15000] : [10000, 40000];
}

export interface CostLine {
  label: string;
  lo: number;
  hi: number;
  single?: boolean;
}

export interface EsopResult {
  walkHtml: string;
  netText: string;
  netNote: string;
  taxWalkHtml: string;
  afterText: string;
  taxNote: string;
  noteWalkHtml: string;
  totalText: string;
  totalNote: string;
  afterLo: number;
  afterHi: number;
  totalLo: number;
  totalHi: number;
  pvLo: number;
  pvHi: number;
  ecLo: number;
  ecHi: number;
  costs: CostLine[];
  capBinds: boolean;
  capCashHi: number;
}

export function buildEsop(A: CalcAnswers, model: "us" | "trad", ourFee: number, ourLabel: string): EsopResult {
  const value = A.value, ebitda = A.ebitda;
  let cashLo = value * 0.3, cashHi = value * 0.4, capBinds = false;
  if (ebitda > 0 && 2.5 * ebitda < cashHi) {
    cashHi = Math.min(cashHi, 2.5 * ebitda);
    cashLo = Math.min(cashLo, 2.5 * ebitda);
    capBinds = true;
  }
  const noteLo = value - cashHi, noteHi = value - cashLo;
  const origLo = 0.0025 * cashLo, origHi = 0.01 * cashHi;
  const costs: CostLine[] =
    model === "us"
      ? [
          { label: ourLabel, lo: ourFee, hi: ourFee, single: true },
          { label: "ESOP & plan legal counsel", lo: 25000, hi: 50000 },
          { label: "Independent ESOP trustee (incl. trustee's counsel)", lo: 25000, hi: 70000 },
          { label: "Independent valuation", lo: 20000, hi: 50000 },
          { label: "Feasibility study", lo: 25000, hi: 60000 },
          { label: "Lender's counsel", lo: 25000, hi: 50000 },
          { label: "Lender origination fee (0.25–1% of the loan)", lo: origLo, hi: origHi },
        ]
      : [
          { label: "ESOP consultant — design, coordination & implementation", lo: 50000, hi: 200000 },
          { label: "Legal — plan, corporate & lender's counsel, combined", lo: 50000, hi: 150000 },
          { label: "Independent ESOP trustee (incl. trustee's counsel)", lo: 25000, hi: 70000 },
          { label: "Independent valuation", lo: 20000, hi: 50000 },
          { label: "Feasibility study", lo: 25000, hi: 60000 },
          { label: "Lender origination fee (0.25–1% of the loan)", lo: origLo, hi: origHi },
        ];
  let ecLo = 0, ecHi = 0, ew = "";
  ew += wsec("The price — and how it reaches you");
  ew += wline("Purchase price — 100% of stock, at independent valuation", fmt(value));
  ew += wline("Cash to you at closing (senior financing)", rngEq(cashLo, cashHi));
  if (capBinds) ew += wmut("Lending capacity cap", "senior lenders typically fund up to ~2.5× EBITDA — at your multiple, the lending cap, not the percentage, sets the cash");
  ew += wline("Seller note — subordinated, paid over 5–10 years", rngEq(noteLo, noteHi));
  ew += wline("Escrow / holdback", "$0 — usually none in an ESOP sale");
  ew += wmut("How it’s funded", "senior loan + seller note + company cash — the financing package covers the cash payment, the transaction costs, and any debt payoff");
  ew += wsec("Paid from closing funds");
  ew += wmut("Payoff of existing company debt", "per payoff letters — repaid or refinanced at closing; the amount is your balance sheet's, so it isn't estimated here");
  ew += wsec("Transaction costs — paid by the company, not deducted from your price");
  costs.forEach(function (r) {
    ecLo += r.lo;
    ecHi += r.hi;
    ew += wline(r.label, r.single ? "−" + fmt(r.lo) : drng(r.lo, r.hi));
  });
  ew += wsub("Total transaction costs (company-paid)", rng(ecLo, ecHi));
  if (model === "trad") ew += wmut("If the advisor works on a success fee instead", "~2% of the price (NCEO) — not added here, to avoid double-counting the consultant line");
  ew += wsec("Your own costs");
  ew += wmut("Your own counsel & tax / §1042 advisor", "you pay these personally — no published range exists, so they aren't estimated here");
  ew += wsec("After closing — running costs (company-paid)");
  ew += wline("Annual valuation, plan administration & trustee", "−" + fmt(15000) + " – " + fmt(35000) + " /yr");
  const payrollEst = A.employees * 60000, prinYr = value / 20, cap404 = 0.25 * payrollEst;
  if (A.employees > 0 && prinYr > cap404)
    ew += wmut(
      "Preliminary deductible-contribution screening",
      "a rough screen only: deductible ESOP contributions are capped at roughly 25% of eligible payroll (IRC §404), and pay above the §401(a)(17) compensation limit doesn't count. At ~" +
        A.employees +
        " employees and $60K average pay, eligible payroll is ≈" +
        fmt(payrollEst) +
        ", so the cap is ≈" +
        fmt(cap404) +
        " a year — against ≈" +
        fmt(prinYr) +
        " a year of principal on a 20-year internal loan. If the cap binds, the loan runs longer or the price comes down; a feasibility study with real payroll settles it"
    );
  const netText = rngEq(cashLo, cashHi);
  let netNote =
    A.entity === "C"
      ? "Plus the seller note above — the rest of your price, paid over 5–10 years with interest. §1042 tax-deferred treatment may be available to qualifying sellers — full deferral requires reinvesting the proceeds, including the note portion, into qualified replacement property. A third-party sale offers no equivalent."
      : "Plus the seller note above — the rest of your price, paid over 5–10 years with interest. A 100% ESOP-owned S-corp pays no federal income tax on the ESOP's share of earnings — the saving compounds every year after close.";
  if (A.entity === "C" && A.s1042 && stateDefers1042(A)) netNote += " " + A.state + " conforms to §1042 — the " + A.state + " tax is deferred too, while the replacement property is held.";
  if (A.entity === "C" && A.s1042 && A.state === "California") netNote += " California's §1042 conformity is not counted in this estimate — its tax is charged below while the treatment awaits written confirmation from tax counsel.";
  if (A.entity === "C" && A.s1042 && !stateDefers1042(A) && A.state === "Pennsylvania") netNote += " Pennsylvania does not conform to §1042 — its state tax is still due as the money is received, even with the federal election.";
  if (A.entity === "C" && A.s1042 && A.state === "Mississippi" && !stateExcludesGain(A)) netNote += " Mississippi does not conform to §1042 — its state tax is still due as the money is received, even with the federal election. (Were the company a Mississippi corporation, Mississippi would exclude the gain entirely.)";
  if (A.entity === "C" && A.s1042 && stateExcludesGain(A)) netNote += " Mississippi excludes gain on Mississippi-corporation stock entirely (§27-7-9(f)(10)) — no Mississippi tax on the sale proceeds themselves; only the note's interest is taxed.";
  if (A.state === "California" && A.entity === "S") netNote += " California still taxes S-corp income at 1.5%.";

  const gain = Math.max(value - A.basis, 0), ratio = value > 0 ? gain / value : 0;
  const defer1042 = A.entity === "C" && A.s1042;
  const stDef = defer1042 && stateDefers1042(A);
  function fedOn(rec: number): number {
    return defer1042 ? 0 : 0.238 * rec;
  }
  function stOn(rec: number): number {
    return stDef || stateExcludesGain(A) ? 0 : stateTaxOn(A, rec);
  }
  interface Scenario {
    cash: number; note: number; cFed: number; cSt: number; closeNet: number;
    interest: number; pTax: number; nTax: number; noteNet: number;
    qrpLo: number; qrpHi: number; blockLo: number; blockHi: number;
    totalLo: number; totalHi: number; pvLo: number; pvHi: number;
  }
  function scenario(cash: number, rate: number): Scenario {
    const note = value - cash;
    const cFed = fedOn(cash * ratio), cSt = stOn(cash * ratio);
    const closeNet = cash - cFed - cSt;
    const interest = note * rate * 7;
    const pTax = fedOn(note * ratio) + stOn(note * ratio);
    const iTax = interestTaxOn(A, interest);
    const noteNet = note + interest - pTax - iTax;
    const qrpLo = defer1042 ? note * 0.03 : 0, qrpHi = defer1042 ? note * 0.08 : 0;
    const ann = (1 - Math.pow(1.12, -7)) / 0.12;
    const pvBase = closeNet + ((interest - iTax) / 7) * ann + (note - pTax) * Math.pow(1.12, -7);
    return {
      cash: cash, note: note, cFed: cFed, cSt: cSt, closeNet: closeNet, interest: interest,
      pTax: pTax, nTax: pTax + iTax, noteNet: noteNet, qrpLo: qrpLo, qrpHi: qrpHi,
      blockLo: noteNet - qrpHi, blockHi: noteNet - qrpLo,
      totalLo: closeNet + noteNet - qrpHi, totalHi: closeNet + noteNet - qrpLo,
      pvLo: pvBase - qrpHi, pvHi: pvBase - qrpLo,
    };
  }
  const sA = scenario(cashLo, 0.06), sB = scenario(cashHi, 0.08);
  function sRange(f: (s: Scenario) => number): [number, number] {
    const a = f(sA), b = f(sB);
    return [Math.min(a, b), Math.max(a, b)];
  }
  let tw = wsec("Estimated taxes on the closing cash");
  tw += defer1042 ? wline("Federal — §1042 elected & reinvested", "$0 — deferred") : wline("Federal — capital gains + NIIT (23.8%)", drng(sA.cFed, sB.cFed));
  tw += stDef
    ? wline("State — " + A.state + " conforms to §1042", "$0 — deferred")
    : stateExcludesGain(A)
      ? wline("State — Mississippi — gain on Mississippi-corporation stock excluded (§27-7-9(f)(10))", "$0 — excluded")
      : wline("State — " + stateLabel(A), sA.cSt === 0 && sB.cSt === 0 ? "$0" : drng(sA.cSt, sB.cSt));
  const cTaxR = sRange(function (s) { return s.cFed + s.cSt; });
  tw += wsub("Estimated tax on the closing cash", rngEq(cTaxR[0], cTaxR[1]));
  const afterText = rngEq(sA.closeNet, sB.closeNet);
  const pTaxR = sRange(function (s) { return s.pTax; });
  const taxNote =
    "Taxed as the money is received (installment method), on a gain of " +
    fmt(gain) +
    " — value minus your basis of " +
    fmt(A.basis) +
    ". The seller note carries roughly " +
    rngEq(pTaxR[0], pTaxR[1]) +
    " more tax as it is paid over 5–10 years" +
    (defer1042 ? "; the federal share stays deferred under §1042 while the replacement property is held" + (stDef ? ", and the " + A.state + " share too" : "") : "") +
    ". Interest on the note is taxed as ordinary income (including the 3.8% NIIT) — it is estimated in the add-back below.";

  const intR = sRange(function (s) { return s.interest; }),
    nTaxR = sRange(function (s) { return s.nTax; }),
    blockR: [number, number] = [Math.min(sA.blockLo, sB.blockLo), Math.max(sA.blockHi, sB.blockHi)],
    qrpR: [number, number] = [Math.min(sA.qrpLo, sB.qrpLo), Math.max(sA.qrpHi, sB.qrpHi)];
  let nw = wsec("Adding back the seller note");
  nw += wline("Seller note principal", "+" + rngEq(noteLo, noteHi));
  nw += wline("Interest on the note — 6–8%, interest-only, 7 years", "+" + rng(intR[0], intR[1]));
  nw += wline("Estimated tax on the note and its interest", drng(nTaxR[0], nTaxR[1]));
  if (defer1042) {
    nw += wline("Cost of funding the §1042 reinvestment (QRP bridge, est.)", drng(qrpR[0], qrpR[1]));
    nw += wmut("Why this line exists", "§1042 requires reinvesting the full proceeds within 12 months — but the note portion has not arrived yet, so sellers bridge it with a loan against the replacement property. Modeled as a range — 3–8% of the note portion, upfront cost plus net carry on the monetization loan. It is a heuristic planning figure, not a quote: the floating-rate-note route runs a negative carry (Alpha Architect's QRP survey), and your lender's terms decide the real number");
  }
  nw += wsub("The note, after interest and tax" + (defer1042 ? " and the §1042 bridge" : ""), rngEq(blockR[0], blockR[1]));
  const totR: [number, number] = [Math.min(sA.totalLo, sB.totalLo), Math.max(sA.totalHi, sB.totalHi)],
    pvR: [number, number] = [Math.min(sA.pvLo, sB.pvLo), Math.max(sA.pvHi, sB.pvHi)];
  const totalText = rngEq(totR[0], totR[1]);
  const totalNote =
    "Everything you receive across the whole deal, after estimated tax — the closing cash above plus the note as it pays out over 5–10 years. That headline is the nominal sum; in today's dollars, with the note discounted at 12%, it is ≈ " +
    rngEq(pvR[0], pvR[1]) +
    ". Interest assumes a conventional seller note at 6–8% cash interest, interest-only over 7 years (Menke and ESOP Association norms); fully priced notes can add warrants on top, which aren't counted here. The note is still paid from the company's future cash flow — see the risk note above.";
  return {
    walkHtml: ew, netText: netText, netNote: netNote, taxWalkHtml: tw, afterText: afterText,
    taxNote: taxNote, noteWalkHtml: nw, totalText: totalText, totalNote: totalNote,
    afterLo: sA.closeNet, afterHi: sB.closeNet, totalLo: totR[0], totalHi: totR[1],
    pvLo: pvR[0], pvHi: pvR[1], ecLo: ecLo, ecHi: ecHi, costs: costs, capBinds: capBinds, capCashHi: cashHi,
  };
}

export interface SaleResult {
  walkHtml: string;
  netText: string;
  saleNote: string;
  taxWalkHtml: string;
  afterText: string;
  taxNote: string;
  escWalkHtml: string;
  totalText: string;
  totalNote: string;
  afterLo: number;
  afterHi: number;
  totalLo: number;
  totalHi: number;
  pvLo: number;
  pvHi: number;
  scLo: number;
  scHi: number;
  lines: CostLine[];
}

export function buildSale(A: CalcAnswers): SaleResult {
  const value = A.value;
  const sb = successBand(value), sl = saleLegal(value), sa = saleAcct(value), ag = agentFee(value);
  const prem = A.premium;
  const price = value * (1 + prem);
  const priceLo = price, priceHi = price;
  const premName = prem === 0 ? "a financial buyer" : prem === 0.15 ? "a competitive buyer" : "a strategic buyer";
  const feeLo = priceLo * sb[0], feeHi = priceHi * sb[1];
  const qoeIn = value >= 5000000;
  const saleLines: CostLine[] = [
    { label: "Broker / banker success fee", lo: feeLo, hi: feeHi },
    { label: "Your legal counsel", lo: sl[0], hi: sl[1] },
    { label: "Accounting & tax advisory", lo: sa[0], hi: sa[1] },
    { label: "Escrow & paying agent", lo: ag[0], hi: ag[1] },
  ];
  if (qoeIn) saleLines.push({ label: "Sell-side quality of earnings", lo: 25000, hi: 100000 });
  const scLo = feeLo + sl[0] + sa[0] + ag[0] + (qoeIn ? 25000 : 0),
    scHi = feeHi + sl[1] + sa[1] + ag[1] + (qoeIn ? 100000 : 0);
  const escLo = priceLo * 0.11, escHi = priceHi * 0.11;
  let sw = "";
  sw += wsec("The price — and what adjusts it");
  sw += wline(
    prem === 0
      ? "Headline price — fair market value (financial-buyer scenario)"
      : "Headline price — fair market value plus a buyer premium (" + premName + ", +" + Math.round(prem * 100) + "%)",
    fmt(price)
  );
  sw += wmut("Why a buyer can pay more", "control, synergies and competition between bidders. The scenario buttons above set the premium: a financial buyer pays fair market value, a competitive buyer +15%, a strategic buyer +30% (public-deal control premiums have historically run 25–40%). An ESOP cannot pay any of this: by law its trustee may pay no more than independent fair market value, and buyer-specific synergies are excluded from an ESOP valuation");
  if (A.ebitda > 0) sw += wline("Implied multiple at that price", "≈ " + (price / A.ebitda).toFixed(1) + "× EBITDA — vs " + (value / A.ebitda).toFixed(1) + "× at fair market value");
  sw += wmut("Working-capital adjustment vs peg", "dollar-for-dollar against a trailing-12-month target — set by your closing balance sheet, not estimated here");
  sw += wmut("Payoff of existing debt & debt-like items", "per payoff letters — deducted from your proceeds; the amount is your balance sheet's, so it isn't estimated here");
  sw += wsec("Your closing costs — deducted from your proceeds");
  sw += wline("Broker / banker success fee (" + Math.round(sb[0] * 100) + "–" + Math.round(sb[1] * 100) + "% of the price)", drng(feeLo, feeHi));
  sw += wline("Your legal counsel", drng(sl[0], sl[1]));
  sw += wline("Accounting & tax advisory", drng(sa[0], sa[1]));
  sw += wline("Escrow & paying agent", drng(ag[0], ag[1]));
  if (qoeIn) sw += wline("Sell-side quality of earnings (standard above $5M)", drng(25000, 100000));
  sw += wsub("Total closing costs (yours)", rng(scLo, scHi));
  if (!qoeIn) sw += wmut("Sell-side quality of earnings, if commissioned", "$25,000 – $100,000 — not in the total below $5M value");
  sw += wmut("Tail D&O insurance, if required", "200–300% of your current annual premium — deal-specific, not in the total");
  sw += wsec("Held back at closing — earned, but not yet yours to spend");
  sw += wline("Indemnity escrow (median 10% — released in 12–18 months)", "−" + fmt(price * 0.1));
  sw += wline("Working-capital escrow (~1% — released on the post-closing true-up)", "−" + fmt(price * 0.01));
  const netText = rng(priceLo - scHi - escHi, priceHi - scLo - escLo);
  const saleNote =
    "Plus " +
    fmt(escLo) +
    " of your price held back — the working-capital escrow (" +
    fmt(price * 0.01) +
    ") is released on the post-closing true-up, typically within 60–120 days; the indemnity escrow (" +
    fmt(price * 0.1) +
    ") over 12–18 months if no claims are made. Capital gains are generally due in the year of sale on cash received at closing, with escrowed funds taxed upon release under installment-sale rules (unless you elect out)" +
    (stateExcludesGain(A) ? "; Mississippi excludes the gain on Mississippi-corporation stock, so no Mississippi tax applies to this sale." : "; state taxes also apply.");

  const gainLo = Math.max(priceLo - A.basis, 0), gainHi = Math.max(priceHi - A.basis, 0);
  const ratioLo = priceLo > 0 ? gainLo / priceLo : 0, ratioHi = priceHi > 0 ? gainHi / priceHi : 0;
  const wireLo = priceLo - scHi - escHi, wireHi = priceHi - scLo - escLo;
  const sRecLo = wireLo * ratioLo, sRecHi = wireHi * ratioHi;
  const sFedLo = 0.238 * sRecLo, sFedHi = 0.238 * sRecHi;
  const sStLo = stateExcludesGain(A) ? 0 : stateTaxOn(A, sRecLo), sStHi = stateExcludesGain(A) ? 0 : stateTaxOn(A, sRecHi);
  const sTaxLo = sFedLo + sStLo, sTaxHi = sFedHi + sStHi;
  let swt = wsec("Estimated taxes on the closing cash");
  swt += wline("Federal — capital gains + NIIT (23.8%)", drng(sFedLo, sFedHi));
  swt += wline("State — " + stateLabel(A), sStLo === 0 && sStHi === 0 ? "$0" : drng(sStLo, sStHi));
  swt += wsub("Estimated tax on the closing cash", rngEq(sTaxLo, sTaxHi));
  const afterText = rngEq(wireLo - sTaxLo, wireHi - sTaxHi);
  const escTaxLo = 0.238 * escLo * ratioLo + (stateExcludesGain(A) ? 0 : stateTaxOn(A, escLo * ratioLo));
  const escTaxHi = 0.238 * escHi * ratioHi + (stateExcludesGain(A) ? 0 : stateTaxOn(A, escHi * ratioHi));
  const taxNote =
    "On a gain of " +
    fmt(gainLo) +
    " — price minus your basis of " +
    fmt(A.basis) +
    ". The escrow carries roughly " +
    rngEq(escTaxLo, escTaxHi) +
    " more tax, due as it is released. Estimated at top rates; your actual bill depends on your full tax picture.";

  let xw = wsec("Adding back the escrow");
  xw += wline("Escrow released — if no claims are made", "+" + fmt(escLo));
  xw += wline("Estimated tax on the release", "−" + rng(escTaxLo, escTaxHi));
  xw += wsub("The escrow, after tax", rngEq(escLo - escTaxLo, escHi - escTaxHi));
  const totalLo = wireLo - sTaxLo + (escLo - escTaxLo), totalHi = wireHi - sTaxHi + (escHi - escTaxHi);
  const escDisc = Math.pow(1.12, -1.25);
  const pvLo = wireLo - sTaxLo + (escLo - escTaxLo) * escDisc, pvHi = wireHi - sTaxHi + (escHi - escTaxHi) * escDisc;
  const totalText = rngEq(totalLo, totalHi);
  const totalNote =
    "Everything you receive across the whole deal, after estimated tax — the closing cash above plus the escrow when it releases, so all of it arrives within about 18 months. Unlike the seller note, the escrow pays no interest. In today's dollars, with the escrow discounted at 12% over its roughly 15-month average wait, the total is ≈ " +
    rngEq(pvLo, pvHi) +
    ".";
  return {
    walkHtml: sw, netText: netText, saleNote: saleNote, taxWalkHtml: swt, afterText: afterText,
    taxNote: taxNote, escWalkHtml: xw, totalText: totalText, totalNote: totalNote,
    afterLo: wireLo - sTaxLo, afterHi: wireHi - sTaxHi, totalLo: totalLo, totalHi: totalHi,
    pvLo: pvLo, pvHi: pvHi, scLo: scLo, scHi: scHi, lines: saleLines,
  };
}

export interface CalcResults {
  trackTone: "good" | "warn";
  trackHtml: string;
  sumLine: string;
  stateCounsel: string | null;
  us: EsopResult;
  trad: EsopResult;
  sale: SaleResult;
  multText: string;
  a1UsPrice: string; a1TradPrice: string; a1SalePrice: string;
  a1UsPv: string; a1TradPv: string; a1SalePv: string;
  a1UsClose: string; a1TradClose: string; a1SaleClose: string;
  a1UsFee: string;
  a1SalePrem: string;
  a1UsCap: string | null; a1TradCap: string | null;
  a2UsPrice: string; a2TradPrice: string; a2SalePrice: string;
  a2UsListHtml: string; a2TradListHtml: string; a2SaleListHtml: string;
  relWidths: { us: number; trad: number; sale: number };
  buyerWins: string | null;
  costWarn: string | null;
  clockHtml: string;
}

function pcLines(lines: CostLine[]): string {
  return lines
    .map(function (r) {
      return "<div class='pc-line'><span>" + r.label + "</span><b>" + (r.single ? fmt(r.lo) : rng(r.lo, r.hi)) + "</b></div>";
    })
    .join("");
}

export function computeAll(A: CalcAnswers): CalcResults {
  const fee = managedFee(A.ebitda);
  const gates: string[] = [];
  if (A.employees < 20) gates.push("below the 20-employee gate");
  if (A.ebitda <= 0) gates.push("not yet profitable on a normalised basis");
  let trackTone: "good" | "warn", trackHtml: string, ourFee: number, ourLabel: string;
  if (gates.length) {
    trackTone = "warn";
    trackHtml =
      "<b class='t'>Not yet a fit — and we’d rather say so now</b>Your numbers are " +
      gates.join(" and ") +
      ". An ESOP may still be right later, or an employee ownership trust may fit today. The estimates below are shown so you can see the full picture either way. These are Forhemit’s screening criteria, not a legal eligibility test.";
    ourFee = 3000;
    ourLabel = "Forhemit — Self Guided (when you qualify)";
  } else if (fee === null) {
    trackTone = "good";
    trackHtml =
      "<b class='t'>Your track: Self Guided — $3,000</b>You qualify for the Self Guided Transition Service: the 120-day roadmap, partner introductions, and closing coordination, with a full refund before the roadmap and 14 days after. Managed opens at $3M EBITDA. Your full $3,000 is credited toward Custom or Managed if you move up within 12 months.";
    ourFee = 3000;
    ourLabel = "Forhemit — Self Guided";
  } else if (fee === -1) {
    trackTone = "good";
    trackHtml =
      "<b class='t'>Your track: Managed — above the published tiers</b>Your EBITDA is above the $15M top published tier. Talk to us and we’ll quote in writing before anything is signed — the estimate below uses the top tier as a floor.";
    ourFee = 125000;
    ourLabel = "Forhemit — Managed (top published tier, as a floor)";
  } else {
    trackTone = "good";
    trackHtml =
      "<b class='t'>Your track: Managed — " +
      fmt(fee) +
      " fixed</b>You qualify for Managed: a dedicated lead runs your transition, the fee is fixed by your EBITDA tier and paid at roadmap gates by the operating company — never a percentage, never from your proceeds. If a Forhemit-controlled milestone slips more than 10 business days, you receive a $3,000 credit per milestone.";
    ourFee = fee;
    ourLabel = "Forhemit — Managed (fixed, by tier)";
  }
  const mult = A.ebitda > 0 ? " · " + (A.value / A.ebitda).toFixed(1) + "× " + (A.ebitdaExact ? "your exact EBITDA" : "the middle of your profit band") : "";
  const sumLine =
    "For a " +
    fmt(A.value) +
    " company" +
    mult +
    " · profit " +
    A.ebitdaLabel +
    " · " +
    A.empLabel +
    " employees · " +
    A.state +
    " · " +
    (A.entity === "C" ? "C corporation" : "S corporation") +
    " · basis " +
    A.basisLabel +
    ". Three estimates, each built the way a closing statement is built — price first, then how it is paid, then the costs, the taxes, and what is held back.";
  let stateCounsel: string | null = null;
  if (A.entity === "C" && A.s1042) {
    let stTxt: string;
    if (stateExcludesGain(A)) stTxt = "Mississippi treatment: the gain on Mississippi-corporation stock is excluded entirely (§27-7-9(f)(10)) — no state tax on the proceeds in the estimates below.";
    else if (stateDefers1042(A)) stTxt = A.state + " §1042 treatment: deferred, like the federal tax, while the replacement property is held.";
    else if (A.state === "California") stTxt = "California §1042 treatment: not counted in this estimate — California tax is charged in the estimates below. The audit reads California as conforming (RTC §18042), but the treatment is held out until tax counsel confirms it in writing.";
    else if (A.state === "Pennsylvania" || A.state === "Mississippi") stTxt = A.state + " §1042 treatment: " + A.state + " does not conform — its state tax is charged in the estimates below even with the federal election.";
    else stTxt = A.state + " §1042 treatment: no state income tax applies to the gain.";
    stateCounsel = stTxt + " State treatment follows a November 2026 51-jurisdiction audit — confirm it with your own tax counsel before relying on it.";
  }
  const us = buildEsop(A, "us", ourFee, ourLabel);
  const trad = buildEsop(A, "trad", 0, "");
  const sale = buildSale(A);
  const clockHtml = "<b>Your clock:</b> ~120 days from Documents-Ready — the day your document checklist is complete, against a published definition with a 10-business-day review window. The market’s typical timeline is 6–12 months.";
  const multText = A.ebitda > 0 ? "≈ " + (A.value / A.ebitda).toFixed(1) + "× EBITDA" : "—";
  const totMid = function (b: { totalLo: number; totalHi: number }): number {
      return (b.totalLo + b.totalHi) / 2;
    },
    pvMid = function (b: { pvLo: number; pvHi: number }): number {
      return (b.pvLo + b.pvHi) / 2;
    };
  const maxTot = Math.max(totMid(us), totMid(trad), totMid(sale));
  let buyerWins: string | null = null;
  if (!ca1042Held(A) && pvMid(sale) > pvMid(us) + 10000) {
    buyerWins =
      "<b class='t'>On these numbers, a buyer may pay you more — in today's dollars</b>The buyer path's present value (≈ " +
      rngR(sale.pvLo, sale.pvHi) +
      ") edges ahead of the ESOP's (≈ " +
      rngR(us.pvLo, us.pvHi) +
      "), because the ESOP total arrives over 5–10 years while the buyer's money is nearly all yours within about 18 months. The ESOP's larger headline is real money — it is simply slower money. Timing, certainty, and what happens to your people are the real trade-offs, and they are yours to weigh.";
  }
  function capText(b: EsopResult): string | null {
    if (!b.capBinds) return null;
    const cp = (b.capCashHi / A.value) * 100, np = 100 - cp;
    return "Lending cap applied — senior debt is capped at ~2.5× EBITDA, so the higher-cash scenario runs " + cp.toFixed(1) + "% cash / " + np.toFixed(1) + "% note, not 40% / 60%";
  }
  const maxLo = Math.max(us.ecLo, trad.ecLo, sale.scLo),
    allLo = Math.min(us.ecLo, trad.ecLo, sale.scLo),
    allHi = Math.max(us.ecHi, trad.ecHi, sale.scHi);
  let costWarn: string | null = null;
  if (A.value > 0 && maxLo > 0.15 * A.value) {
    costWarn =
      "<b class='t'>A note on size — deal costs loom large at this value</b>The fixed costs of any transaction (legal, valuation, trustee, advisory) run roughly " +
      Math.round((allLo / A.value) * 100) +
      "–" +
      Math.round((allHi / A.value) * 100) +
      "% of a " +
      fmt(A.value) +
      " price across these paths. Below roughly $1–2M in value, fixed costs consume an outsized share of any deal — a feasibility conversation should come before any of these paths.";
  }
  return {
    trackTone: trackTone,
    trackHtml: trackHtml,
    sumLine: sumLine,
    stateCounsel: stateCounsel,
    us: us,
    trad: trad,
    sale: sale,
    multText: multText,
    a1UsPrice: rngR(us.totalLo, us.totalHi),
    a1TradPrice: rngR(trad.totalLo, trad.totalHi),
    a1SalePrice: rngR(sale.totalLo, sale.totalHi),
    a1UsPv: "≈ " + rngR(us.pvLo, us.pvHi) + " in today's dollars",
    a1TradPv: "≈ " + rngR(trad.pvLo, trad.pvHi) + " in today's dollars",
    a1SalePv: "≈ " + rngR(sale.pvLo, sale.pvHi) + " in today's dollars",
    a1UsClose: rngR(us.afterLo, us.afterHi) + " at closing",
    a1TradClose: rngR(trad.afterLo, trad.afterHi) + " at closing",
    a1SaleClose: rngR(sale.afterLo, sale.afterHi) + " at closing",
    a1UsFee: "Forhemit fee " + fmt(ourFee) + " — fixed and published",
    a1SalePrem:
      A.premium === 0
        ? "Priced at fair market value — the financial-buyer scenario (no premium)"
        : "Priced above fair market value — " + (A.premium === 0.15 ? "a competitive buyer (+15%" : "a strategic buyer (+30%") + " for control and synergies)",
    a1UsCap: capText(us),
    a1TradCap: capText(trad),
    a2UsPrice: rngR(us.ecLo, us.ecHi),
    a2TradPrice: rngR(trad.ecLo, trad.ecHi),
    a2SalePrice: rngR(sale.scLo, sale.scHi),
    a2UsListHtml:
      pcLines(us.costs) +
      "<div class='pc-line'><span>Plus the acquisition itself — new company debt (senior loan + your note + financed transaction costs)</span><b>" +
      rng(A.value + us.ecLo, A.value + us.ecHi) +
      "</b></div>",
    a2TradListHtml:
      pcLines(trad.costs) +
      "<div class='pc-line'><span>Plus the acquisition itself — new company debt (senior loan + your note + financed transaction costs)</span><b>" +
      rng(A.value + trad.ecLo, A.value + trad.ecHi) +
      "</b></div>",
    a2SaleListHtml:
      "<div class='pc-line'><span>Deal costs paid by the company</span><b>$0</b></div>" +
      "<div class='pc-you'>You pay these yourself, deducted from your wire:</div>" +
      pcLines(sale.lines),
    relWidths: { us: (totMid(us) / maxTot) * 100, trad: (totMid(trad) / maxTot) * 100, sale: (totMid(sale) / maxTot) * 100 },
    buyerWins: buyerWins,
    costWarn: costWarn,
    clockHtml: clockHtml,
  };
}

/** Step-1 live multiple warning (warns, never blocks). */
export function capMultiple(A: CalcAnswers): number {
  const v = A.value;
  let base: number;
  if (v < 5000000) base = 5;
  else if (v <= 10000000) base = 6;
  else if (v <= 15000000) base = 7;
  else if (v <= 25000000) base = 8;
  else base = 9;
  return Math.max(2, base + (A.indAdj || 0));
}

export function capNoteText(A: CalcAnswers): string | null {
  if (A.ebitda > 0 && A.value / A.ebitda > capMultiple(A)) {
    return (
      "Heads up: that's ≈" +
      (A.value / A.ebitda).toFixed(1) +
      "× EBITDA — above the ~" +
      capMultiple(A).toFixed(1) +
      "× range buyers typically pay for a company this size" +
      (A.indLabel && A.indLabel !== "general" ? " in " + A.indLabel : "") +
      " (GF Data / IBBA). Nothing is blocked — the statements run on your numbers — but an appraiser or a buyer may not follow you there."
    );
  }
  return null;
}

export function multLiveText(A: CalcAnswers): string {
  return A.ebitda > 0 ? "≈ " + (A.value / A.ebitda).toFixed(1) + "× EBITDA" : "— pick a profit band";
}

/** Step-4 state note (mirrors the original updateStateNote, plus the CA hold line). */
export function stateNote(A: CalcAnswers): { text: string; warn: boolean } | null {
  let t = "", warn = false;
  if (A.entity === "C" && A.s1042) {
    if (A.state === "Pennsylvania") {
      t = "Pennsylvania doesn't follow the federal §1042 deferral — your estimate will show Pennsylvania tax still due as you're paid.";
      warn = true;
    } else if (A.state === "Mississippi" && !A.msCorp) {
      t = "Mississippi doesn't follow the federal §1042 deferral — your estimate will show Mississippi tax still due as you're paid, unless the exclusion below applies.";
      warn = true;
    } else if (A.state === "Mississippi" && A.msCorp) {
      t = "Mississippi excludes gain on Mississippi-corporation stock entirely — no Mississippi tax on the sale itself.";
    } else if (A.state === "California") {
      t = "California's §1042 conformity isn't counted in this estimate — it will show California tax still due as you're paid, while the treatment awaits written confirmation from tax counsel.";
      warn = true;
    } else if (A.state === "Washington") {
      t = "Washington's §1042 deferral follows from its capital-gains statute — its revenue department hasn't issued guidance yet, so treat this one as well-supported but unconfirmed.";
    } else if (STATE_TAX[A.state] === 0) {
      t = A.state + " has no state income tax on the gain.";
    } else if (stateDefers1042(A)) {
      t = A.state + " recognizes the §1042 deferral — its state tax defers along with the federal tax while you hold replacement property.";
    }
  }
  return t ? { text: t, warn: warn } : null;
}
