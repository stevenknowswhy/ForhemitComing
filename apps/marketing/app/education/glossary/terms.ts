/*
 * Glossary terms — transcribed verbatim from the ruled draft
 * (~/workspace/forhemit-overhaul/education/pages/glossary/DRAFT.md,
 * RULED 2026-12-02, panel rulings applied). Do not rewrite definitions
 * here; the glossary is the single source of truth for definitions
 * set-wide (P16), and changes land in the draft first.
 *
 * The draft names no lesson per term, so no `lesson` links are set:
 * the page-structure note in the draft points to a Blueprint mapping
 * that does not exist in the dossier. Add links only from a ruled
 * mapping, and only to Phase A routes.
 */

export interface GlossaryTerm {
  name: string;
  slug: string;
  definition: string;
  confusion?: string;
  lesson?: { href: string; label: string };
  forhemitTerm?: boolean;
}

export interface GlossaryGroup {
  id: string;
  heading: string;
  source?: string;
  terms: GlossaryTerm[];
}

export const GLOSSARY_GROUPS: GlossaryGroup[] = [
  {
    id: "group-a",
    heading: "Group A — The plan and the people",
    source:
      "IRC §4975(e)(7)–(8); ERISA §§3(21), 402–404; IRS, Employee Stock Ownership Plans (ESOPs).",
    terms: [
      {
        name: "ESOP (Employee Stock Ownership Plan)",
        slug: "esop-employee-stock-ownership-plan",
        definition:
          "An ESOP is a retirement plan that buys company stock and holds it in a trust, so employees build an ownership stake over time without paying for it. Shares are allocated to individual accounts over time.",
        confusion:
          "a stock-option plan or an employee stock purchase plan — in those, employees buy shares themselves.",
      },
      {
        name: "ESOP trust",
        slug: "esop-trust",
        definition:
          "The legal trust that holds company stock for ESOP participants. The trustee holds and votes the shares; participants own account balances in the trust, not shares directly.",
      },
      {
        name: "ERISA",
        slug: "erisa",
        definition:
          "The Employee Retirement Income Security Act of 1974, the federal law governing retirement plans, including ESOP fiduciary duties, reporting, and participant protections, enforced mainly by the Department of Labor and the IRS.",
      },
      {
        name: "Qualified plan",
        slug: "qualified-plan",
        definition:
          "A retirement plan meeting Internal Revenue Code §401(a) requirements, earning tax-advantaged status. An ESOP must be a qualified stock bonus plan, alone or combined with a money purchase plan.",
      },
      {
        name: "Participant",
        slug: "participant",
        definition:
          "An employee who has met the plan’s eligibility rules and has an ESOP account. Participation is by employment under the plan document — never by buying in.",
      },
      {
        name: "Allocation",
        slug: "allocation",
        definition:
          "The crediting of shares or value to participants’ individual accounts, usually in proportion to eligible pay, as shares are released from the suspense account or contributed by the company.",
        confusion:
          "vesting — allocation puts value in your account; vesting decides how much you keep if you leave.",
      },
      {
        name: "Vesting",
        slug: "vesting",
        definition:
          "The process by which a participant earns a non-forfeitable right to their account balance over years of service, under the schedule in the plan document. Unvested value is forfeited on departure.",
      },
      {
        name: "Forfeiture",
        slug: "forfeiture",
        definition:
          "The unvested portion of a departing participant’s account that stays in the plan and is reallocated or used as the plan document directs.",
      },
      {
        name: "Distribution",
        slug: "distribution",
        definition:
          "Payment of a participant’s vested balance, generally after retirement, death, disability, or leaving the company, on the timing rules in IRC §409(o) and the plan document.",
      },
      {
        name: "Put option",
        slug: "put-option",
        definition:
          "A participant’s right, on receiving non-traded company shares in a distribution, to require the company to buy them back at fair market value during two 60-day windows. IRC §409(h).",
        confusion:
          "a stock-market put option — this is a statutory buy-back right, not a traded contract.",
      },
    ],
  },
  {
    id: "group-b",
    heading: "Group B — Value and fiduciary duty",
    source:
      "ERISA §3(18) (29 U.S.C. §1002(18)), §408(e); IRC §401(a)(28)(C); 26 CFR §54.4975-11(d)(5).",
    terms: [
      {
        name: "Fair market value (FMV)",
        slug: "fair-market-value-fmv",
        definition:
          "The price at which company stock would change hands between a willing buyer and willing seller, neither compelled and both reasonably informed. The maximum an ESOP may pay, and the basis for annual account values.",
      },
      {
        name: "Adequate consideration",
        slug: "adequate-consideration",
        definition:
          "The legal standard for an ESOP stock purchase: fair market value determined in good faith by the trustee, following a prudent investigation. An independent appraisal alone does not by itself establish good faith.",
      },
      {
        name: "Trustee",
        slug: "trustee",
        definition:
          "The fiduciary who holds ESOP trust assets, votes the shares, and must decide — independently of the seller — whether the price and terms are fair to participants.",
        confusion:
          "the board — the trustee represents participants as shareholder; the board still runs the company.",
      },
      {
        name: "Internal / external trustee",
        slug: "internal-external-trustee",
        definition:
          "An internal trustee is a company insider or committee; an external trustee is an independent third-party firm. Large or seller-financed transactions typically use an external trustee.",
      },
      {
        name: "Fiduciary",
        slug: "fiduciary",
        definition:
          "A person who must act solely in participants’ interest, with the care of a prudent expert, under ERISA. Trustees are fiduciaries; so are others who exercise discretion over plan assets or administration.",
      },
      {
        name: "Independent appraiser",
        slug: "independent-appraiser",
        definition:
          "A qualified valuation professional with no interest in the transaction, engaged by the trustee to determine fair market value. Required for ESOP purchases of non-traded stock, and for annual valuations thereafter.",
      },
      {
        name: "Department of Labor (DOL)",
        slug: "department-of-labor-dol",
        definition:
          "The federal agency overseeing ERISA fiduciary conduct, including ESOP transactions and valuations, through its Employee Benefits Security Administration. The IRS separately oversees plan qualification and taxes.",
      },
      {
        name: "Procedural prudence",
        slug: "procedural-prudence",
        definition:
          "The fiduciary discipline of reaching a decision through a documented, careful process — independent advice, real negotiation, records kept — because courts and the DOL judge the process, not just the outcome.",
      },
    ],
  },
  {
    id: "group-c",
    heading: "Group C — How a leveraged sale is financed",
    source:
      "IRC §4975(d)(3); SBA SOP 50 10 (ESOP loan treatment); Canonical Pack v1 (money model, labelled as model).",
    terms: [
      {
        name: "Leveraged ESOP",
        slug: "leveraged-esop",
        definition:
          "An ESOP that borrows money to buy company stock, usually from the selling owner. Company contributions to the plan service the debt, and shares are released to accounts as it is repaid.",
      },
      {
        name: "Exempt loan",
        slug: "exempt-loan",
        definition:
          "A loan to a leveraged ESOP that is exempt from prohibited-transaction rules because it is primarily for participants’ benefit, bears a reasonable rate, and is secured only by qualifying employer securities. IRC §4975(d)(3).",
      },
      {
        name: "Suspense account",
        slug: "suspense-account",
        definition:
          "The account inside the ESOP trust holding shares bought with the exempt loan and not yet allocated. Shares sit in suspense as loan collateral until released.",
      },
      {
        name: "Share release",
        slug: "share-release",
        definition:
          "The movement of shares from the suspense account into participants’ accounts as the ESOP loan is repaid, under the release formula in the loan and plan documents.",
      },
      {
        name: "Senior debt",
        slug: "senior-debt",
        definition:
          "Bank debt ranking first for repayment, ahead of seller notes and other subordinated debt. Dedicated ESOP lending groups at banks provide it for many transactions.",
      },
      {
        name: "Seller note",
        slug: "seller-note",
        definition:
          "Subordinated debt owed to the selling owner for the portion of the price not paid in cash at closing, repaid by the company over time, typically with interest.",
        confusion:
          "senior debt — the seller note is usually repaid after the bank and carries more risk.",
      },
      {
        name: "Subordination",
        slug: "subordination",
        definition:
          "An agreement that one debt is repaid after another. Seller notes are commonly subordinated to senior bank debt, so the bank is paid first if cash is short.",
      },
      {
        name: "Mezzanine debt",
        slug: "mezzanine-debt",
        definition:
          "Financing between senior debt and equity: subordinated, higher-interest, sometimes with warrants. Specialist lenders provide it in some ESOP capital stacks when senior debt alone is not enough.",
      },
      {
        name: "DSCR (debt service coverage ratio)",
        slug: "dscr-debt-service-coverage-ratio",
        definition:
          "A lender’s measure of whether company cash flow covers scheduled debt payments, calculated as available cash flow divided by debt service. Lenders size ESOP loans against it.",
      },
      {
        name: "SBA 7(a) loan",
        slug: "sba-7a-loan",
        definition:
          "A loan made by a private lender and partly guaranteed by the U.S. Small Business Administration. Its programme rules expressly accommodate certain ESOP transitions, mainly for smaller transactions.",
      },
    ],
  },
  {
    id: "group-d",
    heading: "Group D — Taxes and structure",
    source:
      "IRC §§1042, 409(p), 401(a)(28)(B); 26 CFR §1.409(p)-1. State treatment of a §1042 election varies by state — check yours with your own tax adviser.",
    terms: [
      {
        name: "Section 1042",
        slug: "section-1042",
        definition:
          "The rule letting a C-corporation owner who sells at least 30% of the company to an ESOP, after holding the shares at least three years, defer capital-gains tax by reinvesting in qualified replacement property.",
        confusion:
          "“tax-free” — §1042 defers the gain; it does not eliminate it.",
      },
      {
        name: "Qualified replacement property (QRP)",
        slug: "qualified-replacement-property-qrp",
        definition:
          "Securities of U.S. operating corporations bought with §1042 sale proceeds inside the statutory window — beginning three months before and ending twelve months after the sale — so the seller’s gain stays deferred.",
      },
      {
        name: "S-corporation ESOP shield",
        slug: "s-corporation-esop-shield",
        definition:
          "In an S corporation, the ESOP’s share of company income is exempt from federal income tax, so a 100% ESOP-owned S corporation generally owes no federal income tax on its earnings.",
        confusion:
          "a blanket exemption — it covers only the ESOP’s share, at federal level. State treatment of a §1042 election varies by state — check yours with your own tax adviser.",
      },
      {
        name: "Section 409(p)",
        slug: "section-409p",
        definition:
          "The anti-abuse rule for S-corporation ESOPs. It bars allocations to disqualified persons in a nonallocation year and is tested annually, counting synthetic equity.",
      },
      {
        name: "Disqualified person (§409(p))",
        slug: "disqualified-person-409p",
        definition:
          "A person deemed to own at least 10% of an S-corporation ESOP’s shares, or at least 20% together with family members, under §409(p)’s deemed-ownership rules.",
      },
      {
        name: "Synthetic equity",
        slug: "synthetic-equity",
        definition:
          "Rights that mimic stock ownership without holding ESOP shares — options, warrants, stock appreciation rights, phantom stock, and certain deferred compensation — counted in the §409(p) anti-abuse tests.",
      },
      {
        name: "Nonallocation year",
        slug: "nonallocation-year",
        definition:
          "A plan year in which disqualified persons together own at least 50% of an S corporation’s shares, counting deemed-owned shares and synthetic equity. Allocations to disqualified persons are then prohibited.",
      },
    ],
  },
  {
    id: "group-e",
    heading: "Group E — Life after the close",
    source:
      "IRC §§401(a)(28)(B), 409(h), 409(o); ERISA §407/§409(l) pass-through voting concepts as summarised in NCEO explainers (secondary; statute governs).",
    terms: [
      {
        name: "Diversification (ESOP)",
        slug: "diversification-esop",
        definition:
          "The right of a participant aged 55 with at least ten years of participation to move part of their account out of company stock: up to 25% in each of five election years, 50% in the sixth.",
      },
      {
        name: "Repurchase obligation",
        slug: "repurchase-obligation",
        definition:
          "The company’s ongoing duty to buy back shares from participants who receive stock distributions, at fair market value. It grows as the company grows and must be forecast and funded.",
      },
      {
        name: "Pass-through voting",
        slug: "pass-through-voting",
        definition:
          "Participants direct the trustee how to vote allocated shares only on specified major events, such as a sale, merger, or liquidation. On ordinary matters, the trustee votes the shares.",
        confusion:
          "co-op voting — pass-through is event-limited; it is not one-member-one-vote governance.",
      },
    ],
  },
  {
    id: "group-f",
    heading: "Group F — Other forms of employee ownership",
    source:
      "IRC §§1381–1388 (Subchapter T), §1382, §1388, §1042(b); Democracy at Work Institute worker-cooperative definition (secondary).",
    terms: [
      {
        name: "Worker cooperative (worker co-op)",
        slug: "worker-cooperative-worker-co-op",
        definition:
          "A business owned and democratically controlled by its worker-members, usually one member, one vote, with earnings allocated on the basis of patronage. Members typically buy a modest membership share.",
        confusion:
          "an ESOP — a co-op is direct membership ownership; an ESOP is retirement-plan ownership through a trust.",
      },
      {
        name: "Patronage",
        slug: "patronage",
        definition:
          "A member’s use of the cooperative — for worker co-ops, usually labour contributed, such as hours worked. Surplus is allocated to members in proportion to patronage, not capital invested.",
      },
      {
        name: "Patronage dividend",
        slug: "patronage-dividend",
        definition:
          "The share of a cooperative’s surplus allocated to a member based on patronage. Under Subchapter T the co-op may deduct qualified allocations, and members report them as income.",
        confusion:
          "a corporate dividend — a patronage dividend follows work or use, not share count.",
      },
      {
        name: "Subchapter T",
        slug: "subchapter-t",
        definition:
          "The Internal Revenue Code sections (§§1381–1388) taxing cooperatives and their patrons, allowing single-level taxation of patronage earnings when its democratic-control, allocation, and timing rules are met.",
      },
      {
        name: "Employee Ownership Trust (EOT)",
        slug: "employee-ownership-trust-eot",
        definition:
          "A purpose trust holding company shares collectively for employees, with no individual accounts. Common in the UK; in the U.S. it rests on state trust law, with no federal EOT statute.",
        confusion:
          "an ESOP — an EOT has no retirement accounts, no ERISA plan, and no §1042 election.",
      },
      {
        name: "Management buyout (MBO)",
        slug: "management-buyout-mbo",
        definition:
          "A purchase of the company by its existing managers, who own shares directly. Ownership concentrates in a small leadership group rather than spreading across all employees through a plan.",
      },
    ],
  },
  {
    id: "group-g",
    heading:
      "Group G — Deal process and Forhemit terms (Forhemit terms — source: Canonical Pack v1 only; labelled so readers do not mistake them for statutory terms)",
    source:
      "Canonical Pack v1; QofE as used in transaction practice (no statutory definition).",
    terms: [
      {
        name: "Feasibility",
        slug: "feasibility",
        definition:
          "The early study of whether an ESOP can work for a specific company — value, cash flow, headcount, debt capacity, and owner goals — before transaction documents are drafted.",
      },
      {
        name: "Quality of Earnings (QofE)",
        slug: "quality-of-earnings-qofe",
        definition:
          "A financial diligence review testing whether reported earnings are accurate, recurring, and properly adjusted. Forhemit’s Managed fee tiers use QofE-normalised earnings.",
      },
      {
        name: "EBITDA / TTM",
        slug: "ebitda-ttm",
        definition:
          "Earnings before interest, taxes, depreciation, and amortisation; TTM means the trailing twelve months. Forhemit tiers its Managed fee by QofE-normalised TTM EBITDA.",
      },
      {
        name: "Documents-Ready",
        slug: "documents-ready",
        definition:
          "The state in which the complete document set for a transition is assembled and verified. Forhemit’s 120-day timeline is counted from Documents-Ready, not from the first conversation.",
        forhemitTerm: true,
      },
      {
        name: "Gate",
        slug: "gate",
        definition:
          "A checkpoint on Forhemit’s roadmap where defined evidence must clear before the next milestone fee is due or work proceeds. If a deal dies at a gate, no further milestone is owed.",
        forhemitTerm: true,
      },
      {
        name: "Self Guided Transition Service",
        slug: "self-guided-transition-service",
        definition:
          "Forhemit’s $3,000 one-time guided self-paced transition service, credited in full toward a Managed engagement if the company upgrades.",
        forhemitTerm: true,
      },
      {
        name: "Managed (Forhemit)",
        slug: "managed-forhemit",
        definition:
          "Forhemit’s coordinated transition service: $75,000 / $100,000 / $125,000 by EBITDA tier, paid by the operating company in four gate-tied milestones, never from seller proceeds.",
        forhemitTerm: true,
      },
      {
        name: "Annual Stewardship Fee",
        slug: "annual-stewardship-fee",
        definition:
          "Forhemit’s post-close service fee of 2.5% of EBITDA per year for 12–24 months, Managed clients only, charged separately from the transition fee.",
        forhemitTerm: true,
      },
      {
        name: "Meridian Fabrication",
        slug: "meridian-fabrication",
        definition:
          "The fictional company used throughout ESOP Education: $18M revenue, $3.6M EBITDA, 64 employees, founder aged 62. Fictional — used so numbers stay consistent across lessons.",
        forhemitTerm: true,
      },
    ],
  },
];
