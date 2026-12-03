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

export interface NamesGridProps {
  heading?: string;
  /** Caption stating these are examples, never endorsements (D200). */
  caption: string;
  names: string[];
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
  | (ModuleBase & { type: "linkGroups"; props: LinkGroupsProps });

export type ModuleType = ModuleInstance["type"];

export interface PageDefinition {
  modules: ModuleInstance[];
}
