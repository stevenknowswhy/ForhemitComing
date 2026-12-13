/**
 * The module system (D95–D112, D222–D223). A page is an ordered list of
 * module instances in a content file; every instance carries a stable id
 * (D104), typed props (D103), and a `visible` flag (D97). Modules own
 * their spacing and background (D98–D99) and read tokens only (D112).
 */

export type ModuleBackground = "ground" | "band" | "deep" | "photo";
export type ModuleSpacing = "section" | "band" | "compact" | "none";
export type ModuleWidth = "page" | "prose";

export interface ImageProp {
  src: string;
  alt: string;
  /**
   * Focal point for the object-cover crop. Default (centre) suits
   * landscape scenes; "top" keeps a portrait subject's head in frame
   * when a portrait image is cropped into a landscape frame.
   */
  focal?: "top";
}

export interface LinkProp {
  label: string;
  href: string;
}

export interface HeroProps {
  image: ImageProp;
  headline: string;
  subline: string;
  /** The one primary action (D83). Optional: pricing heroes have none (D86). */
  cta?: LinkProp;
  eyebrow?: string;
  secondaryCta?: LinkProp;
  variant?: "default" | "editorial";
}

export interface ThoughtProp {
  lead: string;
  body: string;
}

export interface ProseProps {
  eyebrow?: string;
  heading?: string;
  /** Centre the heading — permitted on band sections only (D52). */
  align?: "left" | "center";
  lede?: string;
  paragraphs?: string[];
  /** Bold lead-in + paragraph pairs (the owner's-thoughts pattern, D39/D114). */
  thoughts?: ThoughtProp[];
  /** Optional framed photograph, 60/40 split, text leads (D47, D177). */
  image?: ImageProp;
  link?: LinkProp;
}

export interface ThoughtRowProp extends ThoughtProp {
  /** Framed photograph opposite the text (Stefano's ruling, 2026-12-03). */
  image: ImageProp;
}

export interface ThoughtsProps {
  eyebrow?: string;
  heading?: string;
  /** One row per thought, photo side alternating row by row. */
  thoughts: ThoughtRowProp[];
  link?: LinkProp;
}

export interface StatProp {
  value: string;
  label: string;
}

export interface StatsRowProps {
  stats: StatProp[];
  /** Dated source note — every statistic carries its source (D201). */
  note?: string;
  /** Optional wide photograph below the row (aspect 21/9, D51). */
  image?: ImageProp;
}

export interface PhotoTabProp {
  id: string;
  label: string;
  image: ImageProp;
  rows: { term: string; text: string }[];
}

export interface PhotoTabsProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  tabs: PhotoTabProp[];
  /** Which tab is open first (D118). */
  defaultTabId: string;
  plansLine?: string;
  plansLink?: LinkProp;
}

export type NameItemProp = string | { name: string; href: string };

export interface NamesGridProps {
  heading?: string;
  /** Caption stating these are examples, never endorsements (D200). */
  caption: string;
  names: NameItemProp[];
}

export interface LatestWritingProps {
  eyebrow?: string;
  items: { title: string; href: string; meta?: string }[];
}

export interface DisclosureListProps {
  eyebrow?: string;
  heading?: string;
  lede?: string;
  /** The numbered notes, in order, carried verbatim from their source. */
  notes: string[];
}

export interface LinkGroupProp {
  heading: string;
  links: LinkProp[];
}

export interface LinkGroupsProps {
  eyebrow?: string;
  heading?: string;
  lede?: string;
  groups: LinkGroupProp[];
}

export interface ClosingPanelProps {
  eyebrow: string;
  heading: string;
  body: string;
  cta: LinkProp;
  microcopy: string;
  image: ImageProp;
}

export interface StepProp {
  /** Display label — a number ("01") or a phase ("Month 1"). */
  label: string;
  title: string;
  body: string;
}

export interface StepsProps {
  eyebrow?: string;
  heading?: string;
  lede?: string;
  steps: StepProp[];
  link?: LinkProp;
}

export interface ColumnProp {
  eyebrow?: string;
  title: string;
  body: string;
  link?: LinkProp;
}

export interface ColumnsProps {
  eyebrow?: string;
  heading?: string;
  lede?: string;
  columns: ColumnProp[];
  link?: LinkProp;
}

export interface FaqProp {
  question: string;
  answer: string;
}

export interface FaqRowsProps {
  eyebrow?: string;
  heading?: string;
  lede?: string;
  items: FaqProp[];
}

export interface DataTableProps {
  eyebrow?: string;
  heading?: string;
  lede?: string;
  columns: string[];
  rows: string[][];
  note?: string;
  /** Paragraphs rendered after the table (e.g. an upgrade-credit line). */
  paragraphs?: string[];
}

export interface PlanProp {
  name: string;
  tagline: string;
  /** The price, standing alone (D134 area): "$3,000" / "From $75,000". */
  price: string;
  priceSublabel?: string;
  priceNote?: string;
  badge?: string;
  audience?: string;
  highlighted?: boolean;
  /** Tier mini-table rows inside the plan (D133 boundaries). */
  tiers?: { label: string; price: string }[];
  /** Labelled notes, e.g. "Money-back guarantee:" + its text. */
  notes?: { label: string; text: string }[];
  paragraphs?: string[];
  includesHeading: string;
  includes: string[];
  cta: LinkProp;
  secondaryLink?: LinkProp;
  guarantee?: string;
  footnote?: string;
  /** Optional in-page link after the notes (the draft's "See all payment rules"). */
  link?: LinkProp;
}

export interface PlansProps {
  eyebrow?: string;
  heading?: string;
  lede?: string;
  plans: PlanProp[];
  transparencyItems?: { label: string; text: string }[];
  link?: LinkProp;
}

export interface FeeEstimatorProps {
  eyebrow?: string;
  heading?: string;
  lede?: string;
  defaultEbitdaMillions?: number;
  disclaimer?: string;
  calculatorLink?: LinkProp;
  onePagerLink?: LinkProp;
}

/** One labelled rule row inside the pricing failsafe panel. */
export interface RuleProp {
  marker: string;
  title: string;
  body: string;
}

export interface FeeColumnProp {
  title: string;
  intro: string;
  /** tip: one of the standing jargon tooltips (D196), as in the approved draft. */
  items: { label: string; tag?: string; tip?: string }[];
}

export interface PricingTabProp {
  id: string;
  label: string;
  heading: string;
  lede?: string;
  /** Failsafe panel: the four payment milestones, in order. */
  milestones?: StepProp[];
  /** Failsafe panel: the stop rules. */
  rules?: RuleProp[];
  /** Fee-picture panel: the two fee lists, side by side. */
  feeColumns?: FeeColumnProp[];
  /** Compare panel: rows of label / Self Guided / Managed. */
  compareColumns?: [string, string, string];
  compareRows?: { label: string; selfGuided: string; managed: string }[];
  paragraphs?: string[];
  link?: LinkProp;
}

export interface PricingTabsProps {
  eyebrow?: string;
  heading?: string;
  tabs: PricingTabProp[];
  defaultTabId: string;
}

interface ModuleBase {
  id: string;
  visible?: boolean;
  background?: ModuleBackground;
  spacing?: ModuleSpacing;
  width?: ModuleWidth;
}

export type ModuleInstance =
  | (ModuleBase & { type: "hero"; props: HeroProps })
  | (ModuleBase & { type: "prose"; props: ProseProps })
  | (ModuleBase & { type: "thoughts"; props: ThoughtsProps })
  | (ModuleBase & { type: "statsRow"; props: StatsRowProps })
  | (ModuleBase & { type: "photoTabs"; props: PhotoTabsProps })
  | (ModuleBase & { type: "namesGrid"; props: NamesGridProps })
  | (ModuleBase & { type: "latestWriting"; props: LatestWritingProps })
  | (ModuleBase & { type: "closingPanel"; props: ClosingPanelProps })
  | (ModuleBase & { type: "disclosureList"; props: DisclosureListProps })
  | (ModuleBase & { type: "linkGroups"; props: LinkGroupsProps })
  | (ModuleBase & { type: "steps"; props: StepsProps })
  | (ModuleBase & { type: "columns"; props: ColumnsProps })
  | (ModuleBase & { type: "faqRows"; props: FaqRowsProps })
  | (ModuleBase & { type: "dataTable"; props: DataTableProps })
  | (ModuleBase & { type: "plans"; props: PlansProps })
  | (ModuleBase & { type: "pricingTabs"; props: PricingTabsProps })
  | (ModuleBase & { type: "feeEstimator"; props: FeeEstimatorProps });

export type ModuleType = ModuleInstance["type"];

export interface PageDefinition {
  modules: ModuleInstance[];
}
