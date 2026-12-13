import type { ComponentType } from "react";
import { ClosingPanel } from "./ClosingPanel";
import { Columns } from "./Columns";
import { DataTable } from "./DataTable";
import { DisclosureList } from "./DisclosureList";
import { FaqRows } from "./FaqRows";
import { FeeEstimator } from "./FeeEstimator";
import { Hero } from "./Hero";
import { LinkGroups } from "./LinkGroups";
import { LatestWriting } from "./LatestWriting";
import { NamesGrid } from "./NamesGrid";
import { PhotoTabs } from "./PhotoTabs";
import { Plans } from "./Plans";
import { PricingTabs } from "./PricingTabs";
import { Prose } from "./Prose";
import { StatsRow } from "./StatsRow";
import { Steps } from "./Steps";
import { Thoughts } from "./Thoughts";
import type { ModuleInstance, PageDefinition } from "./types";

type ModuleComponent = ComponentType<{
  id: string;
  background?: ModuleInstance["background"];
  spacing?: ModuleInstance["spacing"];
  width?: ModuleInstance["width"];
  // Each module narrows its own props; the registry is the one place a
  // cast is required, because instances are a discriminated union.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  props: any;
}>;

const REGISTRY: Record<ModuleInstance["type"], ModuleComponent> = {
  hero: Hero,
  prose: Prose,
  thoughts: Thoughts,
  statsRow: StatsRow,
  photoTabs: PhotoTabs,
  namesGrid: NamesGrid,
  latestWriting: LatestWriting,
  closingPanel: ClosingPanel,
  disclosureList: DisclosureList,
  linkGroups: LinkGroups,
  steps: Steps,
  columns: Columns,
  faqRows: FaqRows,
  dataTable: DataTable,
  plans: Plans,
  pricingTabs: PricingTabs,
  feeEstimator: FeeEstimator,
};

/**
 * Renders a page from its content file (D96, D223): instances render in
 * order; `visible: false` hides an instance without touching anything
 * else on the page (D97, gate G3).
 */
export function ModuleRenderer({ modules }: PageDefinition) {
  return (
    <>
      {modules
        .filter((m) => m.visible !== false)
        .map((m) => {
          const Component = REGISTRY[m.type];
          return (
            <Component
              key={m.id}
              id={m.id}
              background={m.background}
              spacing={m.spacing}
              width={m.width}
              props={m.props}
            />
          );
        })}
    </>
  );
}
