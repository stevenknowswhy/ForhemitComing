import {
  Award,
  Briefcase,
  Building,
  Building2,
  Coins,
  Cpu,
  DollarSign,
  Factory,
  HardHat,
  HeartPulse,
  HelpCircle,
  MapPin,
  Receipt,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { fmt, managedFee } from "./engine";

export const GATE_STEPS = [
  { label: "Value", Icon: DollarSign },
  { label: "People", Icon: Users },
  { label: "Structure", Icon: Building2 },
  { label: "State", Icon: MapPin },
  { label: "Basis", Icon: Receipt },
] as const;

export const VALUE_PRESETS = [
  { v: 3000000, label: "$3M" },
  { v: 6000000, label: "$6M" },
  { v: 10000000, label: "$10M" },
  { v: 15000000, label: "$15M" },
  { v: 25000000, label: "$25M" },
] as const;

export const TAB_KEYS: readonly ("us" | "trad" | "sale")[] = ["us", "trad", "sale"];

export const EBITDA_OPTIONS = [
  { v: 0, label: "not yet profitable", text: "Not profitable yet" },
  { v: 500000, label: "under $1M", text: "Under $1M" },
  { v: 2000000, label: "$1M – $3M", text: "$1M – $3M" },
  { v: 4000000, label: "$3M – $5M", text: "$3M – $5M" },
  { v: 7500000, label: "$5M – $10M", text: "$5M – $10M" },
  { v: 12500000, label: "$10M – $15M", text: "$10M – $15M" },
  { v: 18000000, label: "over $15M", text: "Over $15M" },
];

export const EMP_OPTIONS = [
  { v: 15, label: "under 20", text: "Under 20" },
  { v: 35, label: "20 – 50", text: "20 – 50" },
  { v: 75, label: "50 – 100", text: "50 – 100" },
  { v: 175, label: "100 – 250", text: "100 – 250" },
  { v: 300, label: "250+", text: "250+" },
];

export const IND_OPTIONS = [
  { a: 0, label: "general", text: "General", Icon: Briefcase },
  { a: 1.2, label: "healthcare", text: "Healthcare", Icon: HeartPulse },
  { a: 0.3, label: "retail", text: "Retail", Icon: ShoppingBag },
  { a: -0.1, label: "manufacturing", text: "Manufacturing", Icon: Factory },
  { a: -0.3, label: "business services", text: "Business services", Icon: Building },
  { a: -0.5, label: "distribution", text: "Distribution", Icon: Truck },
  { a: -1.5, label: "construction & trades", text: "Construction & trades", Icon: HardHat },
  { a: -2.1, label: "technology", text: "Technology", Icon: Cpu },
];

export const BASIS_OPTIONS = [
  { v: 0, label: "$0", text: "$0 — built from scratch", hint: "Most founders", Icon: Sparkles },
  { v: 250000, label: "around $250K", text: "Around $250K", hint: "Modest basis", Icon: Coins },
  { v: 1000000, label: "around $1M", text: "Around $1M", hint: "Higher invested capital", Icon: Wallet },
  { v: 0, label: "$0 (not sure)", text: "Not sure — use $0", hint: "Conservative default", Icon: HelpCircle },
];

export const PREM_OPTIONS = [
  { p: 0, text: "Financial buyer", small: "FMV • +0%", Icon: Briefcase },
  { p: 0.15, text: "Competitive buyer", small: "+15% synergy", Icon: TrendingUp },
  { p: 0.3, text: "Strategic buyer", small: "+30% target", Icon: Award },
];

export function compactFmt(n: number): string {
  const abs = Math.abs(n);
  const sign = n < 0 ? "−" : "";
  if (abs >= 1_000_000) {
    const m = abs / 1_000_000;
    return sign + "$" + (m >= 10 ? m.toFixed(1).replace(/\.0$/, "") : m.toFixed(2).replace(/\.?0+$/, "")) + "M";
  }
  if (abs >= 10_000) {
    return sign + "$" + Math.round(abs / 1_000).toLocaleString("en-US") + "K";
  }
  return fmt(n);
}

export function previewTrackLabel(ebitda: number): string {
  if (ebitda <= 0) return "Exploratory estimate";
  const fee = managedFee(ebitda);
  if (fee === null) return "Self Guided — $3,000 fixed";
  if (fee === -1) return "Managed — Custom quote ($125K+ floor)";
  return `Managed — ${fmt(fee)} fixed`;
}

export const METHODOLOGY = `An estimate from published ranges — not a valuation, a feasibility study, a closing statement for a specific transaction, or tax advice. Sources: NCEO, Why Selling to an ESOP Costs Less Than Selling to Another Buyer (2026) and its cost comparison table; SRS Acquiom deal-terms studies (escrow medians); practitioner closing-cost guides for lender and escrow-agent fees. Our fees are the published Forhemit fees: Self Guided $3,000 one-time; Managed fixed by QofE-normalised TTM EBITDA tier — $75,000 ($3M to under $5M), $100,000 ($5M to under $10M), $125,000 ($10M through $15M) — paid at roadmap gates by the operating company, never from seller proceeds. Partners are paid directly, on a written estimate you approve first. Traditional ESOP costs are the same published NCEO ranges, with legal shown combined ($50–150K), as traditional firms quote it, plus an ESOP consultant at $50–200K for design, coordination and implementation (Shortlister's ESOP consultant fee survey); advisors who work on a success fee instead charge about 2% of the price (NCEO), which is shown on that statement but not double-counted. From 2028, SECURE 2.0 extends a limited §1042 election to S-corporation sellers (up to 10% of the sale). Tax estimates: federal long-term capital gains at the top rate (20%) plus the 3.8% net investment income tax; state at the top marginal rate for the state selected (Tax Foundation, State Individual Income Tax Rates and Brackets, 2026 — Washington's capital-gains tax and Missouri's capital-gains exemption applied); gain = value minus the basis entered; amounts taxed as they are received, under the installment method. On the buyer path, the seller's closing costs are netted into the amount realized and the resulting tax is spread proportionally as payments are received — a simplification of the gross-profit-ratio calculation. Local taxes excluded. A planning estimate at top rates — not tax advice. Seller-note interest is estimated at 6–8% cash interest, interest-only over 7 years, taxed at the top ordinary rates (federal 37% plus the 3.8% net investment income tax, plus state). Buyer / PE pricing follows the buyer scenario picked on the results page — a financial buyer at fair market value (no premium), a competitive buyer at +15%, or a strategic buyer at +30% (public-company control premiums have historically averaged 25–40%) — because an ESOP trustee may pay no more than fair market value while a buyer may pay more; the buyer path's implied multiple is shown on its statement. Typical selling multiples rise with company value — the warning thresholds (about 5× under $5M, 6× at $5–10M, 7× at $10–15M, 8× at $15–25M, 9× above $25M) are rounded from GF Data's size tiers (≈5.5× at $1–5M, 5.6× at $5–10M, 5.9–6.7× at $10–25M; IBBA medians run lower). The industry selector shifts the threshold by the difference between GF Data's published sector average and its ≈7.3× all-deal average (healthcare ≈8.5×, retail ≈7.6×, manufacturing ≈7.2×, business services ≈7.0×, distribution ≈6.8×, technology ≈5.2×); construction & trades (−1.5×) is derived from DealStats sector medians — the one cross-source figure. Above the typical range the calculator warns but never blocks. Where §1042 is elected, the cost of funding the reinvestment of the note portion (a QRP bridge / monetization loan) is modeled as a range — 3–8% of the note portion, upfront cost plus net carry, labeled a heuristic rather than a quote — and deducted from the ESOP total. State §1042 conformity follows a 51-jurisdiction audit (November 2026; state statutes plus Tax Foundation, Sikich and CBIZ conformity tables): because §1042 gain never enters federal AGI, the deferral carries into every jurisdiction that starts from a federal figure and has no §1042 addback — and Alabama, Arkansas and New Jersey adopt it expressly or by a general nonrecognition clause. California is held out of this estimate pending written confirmation of its conformity from tax counsel, so California tax is charged. Washington's capital-gains tax should likewise not reach elected gain under its statutory definition, though its revenue department has issued no §1042 guidance. Only Pennsylvania and Mississippi tax the gain despite a federal election — and Mississippi separately excludes all gain on Mississippi-corporation stock held over a year, which the calculator applies when you say the company is a Mississippi corporation; otherwise its Mississippi charge fits out-of-state stock. Like the federal treatment, state §1042 treatment should be confirmed by your own tax counsel before you rely on it. Present values discount the seller note at 12%. Headline totals in the summary accordions are rounded to the nearest $10,000; the statements themselves show exact modeled dollars.`;
