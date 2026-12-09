import { describe, expect, it } from "vitest";
import {
  CA_1042_HELD,
  DEFAULT_ANSWERS,
  STATE_1042,
  ca1042Held,
  capMultiple,
  capNoteText,
  computeAll,
  managedFee,
  multLiveText,
  stateDefers1042,
  stateExcludesGain,
  stateNote,
  stateTaxOn,
  type CalcAnswers,
} from "../engine";

function makeAnswers(overrides: Partial<CalcAnswers>): CalcAnswers {
  return { ...DEFAULT_ANSWERS, ...overrides };
}

describe("cost-calculator engine regression baseline", () => {
  it("keeps the California §1042 hold active (Block 1 / G8)", () => {
    expect(CA_1042_HELD).toBe(true);
    expect(STATE_1042["California"]).toBeUndefined();
    expect(ca1042Held(DEFAULT_ANSWERS)).toBe(true);
    expect(stateDefers1042(DEFAULT_ANSWERS)).toBe(false);

    const res = computeAll(DEFAULT_ANSWERS);
    expect(res.buyerWins).toBeNull();
    expect(res.stateCounsel).toContain("California §1042 treatment: not counted in this estimate");
    expect(res.us.taxWalkHtml).toContain("California — top rate 13.3%");
    expect(res.us.afterLo).toBeGreaterThan(0);
    expect(res.us.afterHi).toBeGreaterThan(res.us.afterLo);
    expect(res.trackTone).toBe("good");
    expect(res.trackHtml).toContain("Self Guided — $3,000");

    const note = stateNote(DEFAULT_ANSWERS);
    expect(note?.warn).toBe(true);
    expect(note?.text).toContain("California's §1042 conformity isn't counted");
  });

  it("computes Pennsylvania (non-conforming) C-corp §1042 identically", () => {
    const a = makeAnswers({ state: "Pennsylvania", value: 10000000, ebitda: 4000000, ebitdaLabel: "$3M – $5M" });
    expect(stateDefers1042(a)).toBe(false);
    const res = computeAll(a);
    expect(res.trackTone).toBe("good");
    expect(res.trackHtml).toContain("Managed — $75,000 fixed");
    expect(res.a1UsFee).toBe("Forhemit fee $75,000 — fixed and published");
    expect(res.us.taxWalkHtml).toContain("Federal — §1042 elected & reinvested");
    expect(res.us.taxWalkHtml).toContain("Pennsylvania — top rate 3.07%");
    expect(res.stateCounsel).toContain("Pennsylvania does not conform");
    const note = stateNote(a);
    expect(note?.warn).toBe(true);
  });

  it("computes Texas (0% state tax) identically", () => {
    const a = makeAnswers({ state: "Texas", value: 12000000, ebitda: 7500000, ebitdaLabel: "$5M – $10M" });
    expect(stateTaxOn(a, 1000000)).toBe(0);
    const res = computeAll(a);
    expect(res.a1UsFee).toBe("Forhemit fee $100,000 — fixed and published");
    expect(res.us.taxWalkHtml).toContain("$0");
    expect(res.sale.taxWalkHtml).toContain("Texas — no state income tax");
    const note = stateNote(a);
    expect(note?.warn).toBe(false);
    expect(note?.text).toContain("no state income tax");
  });

  it("computes New York (conforming §1042) and strategic buyer PV comparison", () => {
    const a = makeAnswers({
      state: "New York",
      value: 15000000,
      ebitda: 12500000,
      ebitdaLabel: "$10M – $15M",
      premium: 0.3,
    });
    expect(stateDefers1042(a)).toBe(true);
    const res = computeAll(a);
    expect(res.a1UsFee).toBe("Forhemit fee $125,000 — fixed and published");
    expect(res.us.taxWalkHtml).toContain("State — New York conforms to §1042");
    expect(res.us.afterLo).toBe(4500000);
    expect(res.us.afterHi).toBe(6000000);
    expect(res.sale.walkHtml).toContain("strategic buyer, +30%");
    expect(res.relWidths.us).toBeGreaterThan(0);
    expect(res.relWidths.sale).toBeGreaterThan(0);
  });

  it("distinguishes Mississippi in-state corporation exclusion vs out-of-state stock", () => {
    const msOut = makeAnswers({ state: "Mississippi", msCorp: false });
    const msIn = makeAnswers({ state: "Mississippi", msCorp: true });
    expect(stateExcludesGain(msOut)).toBe(false);
    expect(stateExcludesGain(msIn)).toBe(true);

    const resOut = computeAll(msOut);
    const resIn = computeAll(msIn);
    expect(resIn.us.afterLo).toBeGreaterThan(resOut.us.afterLo);
    expect(resIn.sale.afterLo).toBeGreaterThan(resOut.sale.afterLo);
    expect(resIn.us.taxWalkHtml).toContain("excluded (§27-7-9(f)(10))");
    expect(resOut.stateCounsel).toContain("Mississippi does not conform");
  });

  it("computes S-corporation path and Washington tiered capital-gains tax", () => {
    const sCorp = makeAnswers({ entity: "S", state: "Washington", value: 6000000, basis: 1000000, basisLabel: "around $1M" });
    expect(ca1042Held(sCorp)).toBe(false);
    // WA tax on $1,500,000 gain: 7% on (1M - 278K) + 9% on 500K
    const expectedWaTax = 0.07 * (1000000 - 278000) + 0.09 * 500000;
    expect(stateTaxOn(sCorp, 1500000)).toBeCloseTo(expectedWaTax, 2);

    const res = computeAll(sCorp);
    expect(res.stateCounsel).toBeNull();
    expect(res.us.taxWalkHtml).toContain("Federal — capital gains + NIIT (23.8%)");
    expect(res.us.netNote).toContain("100% ESOP-owned S-corp");
  });

  it("handles exact EBITDA, lending cap, below-gate screening, and size warnings", () => {
    expect(managedFee(2000000)).toBeNull();
    expect(managedFee(3000000)).toBe(75000);
    expect(managedFee(5000000)).toBe(100000);
    expect(managedFee(10000000)).toBe(100000);
    expect(managedFee(12500000)).toBe(125000);
    expect(managedFee(18000000)).toBe(-1);

    const exact = makeAnswers({
      value: 10000000,
      ebitda: 1000000,
      ebitdaExact: true,
      ebitdaLabel: "exactly $1,000,000",
    });
    const resExact = computeAll(exact);
    expect(resExact.sumLine).toContain("10.0× your exact EBITDA");
    expect(resExact.us.capBinds).toBe(true);
    expect(resExact.us.capCashHi).toBe(2500000);
    expect(resExact.a1UsCap).toContain("25.0% cash / 75.0% note");
    expect(capMultiple(exact)).toBe(6);
    expect(capNoteText(exact)).toContain("10.0× EBITDA");
    expect(multLiveText(exact)).toBe("≈ 10.0× EBITDA");

    const small = makeAnswers({ value: 1000000, ebitda: 500000, employees: 15, empLabel: "under 20" });
    const resSmall = computeAll(small);
    expect(resSmall.trackTone).toBe("warn");
    expect(resSmall.trackHtml).toContain("below the 20-employee gate");
    expect(resSmall.costWarn).toContain("deal costs loom large at this value");
  });

  it("locks exact numeric outputs for the default California snapshot", () => {
    const res = computeAll(DEFAULT_ANSWERS);
    expect({
      a1UsPrice: res.a1UsPrice,
      a1TradPrice: res.a1TradPrice,
      a1SalePrice: res.a1SalePrice,
      a2UsPrice: res.a2UsPrice,
      a2TradPrice: res.a2TradPrice,
      a2SalePrice: res.a2SalePrice,
    }).toEqual({
      a1UsPrice: "$5,680,000 – $6,020,000",
      a1TradPrice: "$5,680,000 – $6,020,000",
      a1SalePrice: "$3,840,000 – $4,060,000",
      a2UsPrice: "$130,000 – $310,000",
      a2TradPrice: "$170,000 – $550,000",
      a2SalePrice: "$440,000 – $790,000",
    });
  });
});
